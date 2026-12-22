import { NextResponse } from 'next/server';
import { toLocale } from '../../crownx-waitlist/copy';
import { copyFor, toGame } from '../../crownx-waitlist/games';
import { sendConfirmationEmail, waitlistRpc } from '../../crownx-waitlist/server';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type JoinResult = { status: string; token?: string; send?: boolean };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ code: 'bad_request' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const locale = toLocale(body.locale);
  const game = toGame(body.game);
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

  // The consent text comes from our own copy, never from the client, so the
  // stored record shows exactly what the visitor agreed to.
  const result = await waitlistRpc<JoinResult>('join_game_waitlist', {
    p_game: game,
    p_email: email,
    p_locale: locale,
    p_source: source || null,
    p_consent_text: copyFor(game, locale).consent,
  });

  if (!result) {
    return NextResponse.json({ code: 'server' }, { status: 502 });
  }
  if (result.status !== 'ok') {
    return NextResponse.json({ code: result.status }, { status: 400 });
  }

  if (!result.send || !result.token) {
    return NextResponse.json({ success: true, state: 'already' });
  }

  const sent = await sendConfirmationEmail(email, locale, result.token, game);
  if (!sent) {
    return NextResponse.json({ code: 'email_failed' }, { status: 502 });
  }
  return NextResponse.json({ success: true, state: 'sent' });
}
