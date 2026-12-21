import { Resend } from 'resend';
import { MAIL, WaitlistLocale } from './copy';

export const SITE_URL = 'https://kurzai.com';
const DEFAULT_FROM = 'CrownX <waitlist@ck-labs.de>';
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

export function confirmUrl(token: string, locale: WaitlistLocale) {
  return `${SITE_URL}/crownx-waitlist/confirm?t=${token}&l=${locale}`;
}

export function unsubscribeUrl(token: string, locale: WaitlistLocale) {
  return `${SITE_URL}/crownx-waitlist/unsubscribe?t=${token}&l=${locale}`;
}

const e = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function sendConfirmationEmail(email: string, locale: WaitlistLocale, token: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('crownx-waitlist: RESEND_API_KEY missing');
    return false;
  }
  const m = MAIL[locale];
  const confirm = confirmUrl(token, locale);
  const unsub = unsubscribeUrl(token, locale);
  const html = `<!doctype html><html lang="${locale}"><body style="margin:0;background:#0b0d12;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#eef1f7">
<span style="display:none;max-height:0;overflow:hidden">${e(m.preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b0d12;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#141821;border:1px solid #262b38;border-radius:18px">
<tr><td style="padding:32px 32px 8px"><img src="${SITE_URL}/updates/assets/crownx-icon.png" width="56" height="56" alt="CrownX" style="border-radius:14px;display:block"></td></tr>
<tr><td style="padding:8px 32px 0"><h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;color:#ffffff">${e(m.heading)}</h1>
<p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:#c9d0dd">${e(m.body)}</p>
<a href="${confirm}" style="display:inline-block;background:#f5c451;color:#1a1204;font-weight:700;font-size:16px;text-decoration:none;padding:14px 24px;border-radius:12px">${e(m.button)}</a>
<p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#8a93a6">${e(m.ignore)}</p></td></tr>
<tr><td style="padding:24px 32px 28px;font-size:12px;line-height:1.6;color:#6b7386">${e(m.footer)}<br><a href="${unsub}" style="color:#8a93a6">${e(m.unsubscribe)}</a></td></tr>
</table></td></tr></table></body></html>`;
  const text = `${m.heading}\n\n${m.body}\n\n${m.button}: ${confirm}\n\n${m.ignore}\n\n${m.unsubscribe}: ${unsub}\n${m.footer}`;

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: process.env.CROWNX_WAITLIST_FROM || DEFAULT_FROM,
    to: email,
    replyTo: REPLY_TO,
    subject: m.subject,
    html,
    text,
    headers: {
      'List-Unsubscribe': `<${SITE_URL}/api/crownx-waitlist/unsubscribe?t=${token}&l=${locale}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  });
  if (error) {
    console.error('crownx-waitlist: confirmation email failed', error.name, error.message);
    return false;
  }
  return true;
}
