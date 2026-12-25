import { NextResponse } from 'next/server';
import { deliver } from '../../crownx-waitlist/server';

// Electronic withdrawal function, § 356a BGB: receives the declaration and confirms receipt by email
// with its content, date and time.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = clean(body?.name, 200);
  const email = clean(body?.email, 254);
  const contract = clean(body?.contract, 1000);
  if (!name || !contract || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email)) {
    return NextResponse.json({ code: 'fields' }, { status: 400 });
  }

  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: process.env.TURNSTILE_SECRET_KEY, response: clean(body?.turnstileToken, 4000) }),
  }).then((r) => r.json()).catch(() => ({ success: false }));
  if (!verify.success) return NextResponse.json({ code: 'captcha' }, { status: 400 });

  const now = new Date();
  const at = `${new Intl.DateTimeFormat('de-DE', { dateStyle: 'long', timeStyle: 'medium', timeZone: 'Europe/Berlin' }).format(now)} (Europe/Berlin)`;
  const rows: [string, string][] = [
    ['Erklärung / Declaration', 'Hiermit widerrufe ich den unten genannten Vertrag. / I hereby withdraw from the contract named below.'],
    ['Name', name],
    ['E-Mail', email],
    ['Vertrag / Contract', contract],
    ['Eingang / Received', at],
  ];
  const table = `<table cellpadding="0" cellspacing="0">${rows.map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#6b7386;vertical-align:top">${esc(k)}</td><td style="padding:6px 0">${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`;
  const plain = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const wrap = (title: string, inner: string) => `<!doctype html><html lang="de"><body style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1a1d24;line-height:1.5"><h1 style="font-size:20px">${title}</h1>${inner}</body></html>`;
  const id = crypto.randomUUID();
  const from = 'CK Labs <info@ck-labs.de>';

  const owner = process.env.WAITLIST_NOTIFY_EMAIL;
  const received = !!owner && await deliver({
    to: owner, from, subject: 'Widerruf eingegangen / Withdrawal received',
    html: wrap('Widerruf eingegangen', table), text: plain, headers: {}, idempotencyKey: `widerruf-owner-${id}`,
  });
  if (!received) {
    console.error('widerruf: declaration could not be delivered');
    return NextResponse.json({ code: 'failed' }, { status: 502 });
  }

  const de = 'Wir haben deine Widerrufserklärung erhalten. Diese E-Mail bestätigt Inhalt sowie Datum und Uhrzeit des Eingangs. Ob ein Widerrufsrecht besteht, prüfen wir und melden uns bei dir.';
  const enText = 'We have received your declaration of withdrawal. This email confirms its content and the date and time of receipt. We will check whether a right of withdrawal exists and get back to you.';
  const imprint = 'CK Labs · https://kurzai.com/impressum · info@ck-labs.de';
  const confirmed = await deliver({
    to: email, from, subject: 'Eingangsbestätigung deines Widerrufs / Your withdrawal was received',
    html: wrap('Eingangsbestätigung / Confirmation of receipt', `<p>${de}</p><p>${enText}</p>${table}<p style="font-size:13px;color:#6b7386">${imprint}</p>`),
    text: `${de}\n\n${enText}\n\n${plain}\n\n${imprint}`, headers: {}, idempotencyKey: `widerruf-copy-${id}`,
  });
  return NextResponse.json({ at, confirmed });
}
