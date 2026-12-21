import { NextResponse } from 'next/server';
import { toLocale } from '../../../crownx-waitlist/copy';
import { isToken, SITE_URL, waitlistRpc } from '../../../crownx-waitlist/server';

// Handles the button on the unsubscribe page and one-click List-Unsubscribe POSTs from mail clients.
export async function POST(request: Request) {
  const url = new URL(request.url);
  const form = await request.formData().catch(() => null);
  const token = (form?.get('t') as string | null) ?? url.searchParams.get('t');
  const locale = toLocale((form?.get('l') as string | null) ?? url.searchParams.get('l'));
  if (isToken(token)) await waitlistRpc<string>('unsubscribe_crownx_waitlist', { p_token: token });
  return NextResponse.redirect(`${SITE_URL}/crownx-waitlist/unsubscribe?done=1&l=${locale}`, 303);
}
