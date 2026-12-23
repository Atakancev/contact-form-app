import type { Metadata } from 'next';
import { after } from 'next/server';
import StatusPage from '../StatusPage';
import { toLocale } from '../copy';
import { pagesFor, toGame } from '../games';
import { Confirmed, isToken, notifyOwner, waitlistRpc } from '../server';

export const metadata: Metadata = { title: 'Waitlist', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Confirm({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const locale = toLocale(sp.l);
  const game = toGame(sp.g);
  const p = pagesFor(game, locale);
  const token = isToken(sp.t) ? sp.t : null;
  const result = token ? await waitlistRpc<Confirmed>('confirm_game_waitlist', { p_token: token }) : null;
  const ok = result?.status === 'ok';
  // After the response, so a slow or failed notification never affects the visitor.
  if (token && result?.first) after(() => notifyOwner(result, token).catch((err) => console.error('crownx-waitlist: owner notification failed', err)));
  return (
    <StatusPage locale={locale} game={game} title={ok ? p.confirmedTitle : p.invalidTitle} body={ok ? p.confirmedBody : p.invalidBody} back={p.back} />
  );
}
