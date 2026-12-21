import { NextResponse } from 'next/server';
import { COPY, WAITLIST_LOCALES, WaitlistLocale } from '../../crownx-waitlist/copy';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ code: 'bad_request' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const locale: WaitlistLocale = WAITLIST_LOCALES.includes(body.locale) ? body.locale : 'en';
  const source = typeof body.source === 'string' ? body.source.slice(0, 200) : '';

  if (!email || email.length > 254 || !emailRegex.test(email)) {
    return NextResponse.json({ code: 'invalid_email' }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ code: 'consent_required' }, { status: 400 });
  }

  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: process.env.TURNSTILE_SECRET_KEY, response: body.turnstileToken }),
  });
  const verifyData = await verify.json().catch(() => ({ success: false }));
  if (!verifyData.success) {
    return NextResponse.json({ code: 'captcha' }, { status: 400 });
  }

  const url = process.env.CROWNX_SUPABASE_URL;
  const key = process.env.CROWNX_SUPABASE_PUBLISHABLE_KEY;
  const secret = process.env.CROWNX_WAITLIST_SECRET;
  if (!url || !key || !secret) {
    return NextResponse.json({ code: 'not_configured' }, { status: 500 });
  }

  // The consent text is taken from our own copy, never from the client, so the
  // stored record shows exactly what the visitor agreed to.
  const res = await fetch(`${url}/rest/v1/rpc/join_crownx_waitlist`, {
    method: 'POST',
    headers: { apikey: key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      p_secret: secret,
      p_email: email,
      p_locale: locale,
      p_source: source || null,
      p_consent_text: COPY[locale].consent,
    }),
  });
  const result = await res.json().catch(() => null);

  if (!res.ok) {
    return NextResponse.json({ code: 'server' }, { status: 502 });
  }
  if (result !== 'ok') {
    return NextResponse.json({ code: result ?? 'server' }, { status: 400 });
  }
  return NextResponse.json({ success: true });
}
