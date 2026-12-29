import { Resend } from 'resend';
import { WaitlistLocale } from './copy';
import { GAMES, GameId, mailFor, nameFor } from './games';

export const SITE_URL = 'https://kurzai.com';
const FROM_EMAIL = 'waitlist@ck-labs.de';
const REPLY_TO = 'info@ck-labs.de';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isToken = (t: unknown): t is string => typeof t === 'string' && UUID.test(t);

/** Calls a secret-gated waitlist function in the CrownX Supabase project. */
export async function waitlistRpc<T>(fn: string, args: Record<string, unknown>): Promise<T | null> {
  const url = process.env.CROWNX_SUPABASE_URL;
  const key = process.env.CROWNX_SUPABASE_PUBLISHABLE_KEY;
  const secret = process.env.CROWNX_WAITLIST_SECRET;
  if (!url || !key || !secret) {
    console.error('crownx-waitlist: Supabase env vars missing');
    return null;
  }
  const res = await fetch(`${url}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_secret: secret, ...args }),
    cache: 'no-store',
  });
  if (!res.ok) {
    console.error(`crownx-waitlist: rpc ${fn} failed`, res.status, await res.text().catch(() => ''));
    return null;
  }
  return (await res.json()) as T;
}

export function confirmUrl(token: string, locale: WaitlistLocale, game: GameId = 'crownx') {
  return `${SITE_URL}/crownx-waitlist/confirm?t=${token}&l=${locale}${game === 'crownx' ? '' : `&g=${game}`}`;
}

export function unsubscribeUrl(token: string, locale: WaitlistLocale, game: GameId = 'crownx') {
  return `${SITE_URL}/crownx-waitlist/unsubscribe?t=${token}&l=${locale}${game === 'crownx' ? '' : `&g=${game}`}`;
}

const e = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function sendConfirmationEmail(email: string, locale: WaitlistLocale, token: string, game: GameId = 'crownx'): Promise<boolean> {
  const m = mailFor(game, locale);
  const g = GAMES[game];
  const confirm = confirmUrl(token, locale, game);
  const unsub = unsubscribeUrl(token, locale, game);
  const gq = game === 'crownx' ? '' : `&g=${game}`;
  const html = `<!doctype html><html lang="${locale}"><body style="margin:0;background:#0b0d12;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#eef1f7">
<span style="display:none;max-height:0;overflow:hidden">${e(m.preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b0d12;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#141821;border:1px solid #262b38;border-radius:18px">
<tr><td style="padding:32px 32px 8px"><img src="${SITE_URL}${g.icon}" width="56" height="56" alt="${e(nameFor(game, locale))}" style="border-radius:14px;display:block"></td></tr>
<tr><td style="padding:8px 32px 0"><h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;color:#ffffff">${e(m.heading)}</h1>
<p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:#c9d0dd">${e(m.body)}</p>
<a href="${confirm}" style="display:inline-block;background:#f5c451;color:#1a1204;font-weight:700;font-size:16px;text-decoration:none;padding:14px 24px;border-radius:12px">${e(m.button)}</a>
<p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#8a93a6">${e(m.ignore)}</p></td></tr>
<tr><td style="padding:24px 32px 28px;font-size:12px;line-height:1.6;color:#6b7386">${e(m.footer)} · <a href="${SITE_URL}/impressum" style="color:#8a93a6">${e(m.imprint)}</a> · <a href="${SITE_URL}/datenschutz#crownx-waitlist" style="color:#8a93a6">${e(m.privacy)}</a> · <a href="${unsub}" style="color:#8a93a6">${e(m.unsubscribe)}</a></td></tr>
</table></td></tr></table></body></html>`;
  const text = `${m.heading}\n\n${m.body}\n\n${m.button}: ${confirm}\n\n${m.ignore}\n\n${m.unsubscribe}: ${unsub}\n${m.footer} · ${m.imprint}: ${SITE_URL}/impressum`;

  const from = (game === 'crownx' && process.env.CROWNX_WAITLIST_FROM) || `${g.name.replace(/[^\w .-]/g, '')} <${FROM_EMAIL}>`;
  const unsubHeaders = {
    'List-Unsubscribe': `<${SITE_URL}/api/crownx-waitlist/unsubscribe?t=${token}&l=${locale}${gq}>`,
    'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
  };
  return deliver({ to: email, from, subject: m.subject, html, text, headers: unsubHeaders, idempotencyKey: `crownx-confirm-${token}-${Math.floor(Date.now() / 600000)}` });
}

export type Confirmed = { status: string; first?: boolean; email?: string; game?: string; locale?: string; source?: string | null; total?: number };

/** Tells the site owner about a newly confirmed signup. The address lives in WAITLIST_NOTIFY_EMAIL, not in this public repo. */
export async function notifyOwner(c: Confirmed, token: string): Promise<void> {
  const to = process.env.WAITLIST_NOTIFY_EMAIL;
  if (!to || !c.first || !c.email) return;
  const name = GAMES[c.game as GameId]?.name ?? c.game ?? 'Unknown';
  const rows: [string, string][] = [
    ['Game', name],
    ['Email', c.email],
    ['Language', (c.locale ?? '').toUpperCase()],
    ['Came from', c.source || 'direct'],
    [`Total on the ${name} waitlist`, String(c.total ?? '?')],
  ];
  const html = `<!doctype html><html lang="en"><body style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1a1d24">
<h1 style="font-size:20px">New ${e(name)} waitlist signup</h1>
<table cellpadding="0" cellspacing="0">${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#6b7386">${e(k)}</td><td style="padding:4px 0"><strong>${e(v)}</strong></td></tr>`).join('')}</table>
<p style="font-size:13px;color:#6b7386">They clicked the confirmation link, so the address is confirmed.</p></body></html>`;
  const ok = await deliver({
    to,
    from: `Waitlist <${FROM_EMAIL}>`,
    subject: `New ${name} waitlist signup (${c.total ?? '?'} total)`,
    html,
    text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    headers: {},
    idempotencyKey: `waitlist-notify-${token}-${Math.floor(Date.now() / 600000)}`,
  });
  if (!ok) console.error('crownx-waitlist: owner notification failed');
}

/** Plunk first when its key is configured, Resend as fallback (or the other way round). */
export async function deliver(mail: Mail): Promise<boolean> {
  const providers = process.env.PLUNK_SECRET_KEY ? [sendWithPlunk, sendWithResend] : [sendWithResend, sendWithPlunk];
  for (const send of providers) {
    if (await send(mail)) return true;
  }
  return false;
}

type Mail = { to: string; from: string; subject: string; html: string; text: string; headers: Record<string, string>; idempotencyKey: string };

function parseFrom(from: string) {
  const m = from.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  return m ? { name: m[1] || undefined, email: m[2] } : { email: from.trim() };
}

async function sendWithResend(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const { error } = await new Resend(key).emails.send({
    from: mail.from, to: mail.to, replyTo: REPLY_TO, subject: mail.subject, html: mail.html, text: mail.text, headers: mail.headers,
  });
  if (error) {
    console.error('crownx-waitlist: Resend failed', error.name, error.message);
    return false;
  }
  return true;
}

async function sendWithPlunk(mail: Mail): Promise<boolean> {
  const key = process.env.PLUNK_SECRET_KEY;
  if (!key) return false;
  const res = await fetch('https://next-api.useplunk.com/v1/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': mail.idempotencyKey,
    },
    body: JSON.stringify({
      to: mail.to, from: parseFrom(mail.from), reply: REPLY_TO, subject: mail.subject, body: mail.html,
      headers: mail.headers, subscribed: false,
    }),
  });
  if (!res.ok) {
    console.error('crownx-waitlist: Plunk failed', res.status, (await res.text().catch(() => '')).slice(0, 300));
    return false;
  }
  return true;
}
