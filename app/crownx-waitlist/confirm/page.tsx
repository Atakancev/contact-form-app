import type { Metadata } from 'next';
import StatusPage from '../StatusPage';
import { toLocale } from '../copy';
import { pagesFor, toGame } from '../games';
import { isToken, waitlistRpc } from '../server';

export const metadata: Metadata = { title: 'Waitlist', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Confirm({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const locale = toLocale(sp.l);
  const game = toGame(sp.g);
  const p = pagesFor(game, locale);
  const ok = isToken(sp.t) && (await waitlistRpc<string>('confirm_crownx_waitlist', { p_token: sp.t })) === 'ok';
  return (
    <StatusPage locale={locale} game={game} title={ok ? p.confirmedTitle : p.invalidTitle} body={ok ? p.confirmedBody : p.invalidBody} back={p.back} />
  );
}
