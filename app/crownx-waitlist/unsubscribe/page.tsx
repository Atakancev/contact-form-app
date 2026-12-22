import type { Metadata } from 'next';
import StatusPage from '../StatusPage';
import { toLocale } from '../copy';
import { pagesFor, toGame } from '../games';
import { isToken } from '../server';

export const metadata: Metadata = { title: 'Waitlist', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

// Unsubscribing needs a button press (POST), so link scanners in mail clients can't unsubscribe people.
export default async function Unsubscribe({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const locale = toLocale(sp.l);
  const game = toGame(sp.g);
  const p = pagesFor(game, locale);
  if (sp.done === '1') return <StatusPage locale={locale} game={game} title={p.unsubDoneTitle} body={p.unsubDoneBody} back={p.back} />;
  if (!isToken(sp.t)) return <StatusPage locale={locale} game={game} title={p.invalidTitle} body={p.invalidBody} back={p.back} />;
  return (
    <StatusPage locale={locale} game={game} title={p.unsubTitle} body={p.unsubBody} back={p.back}>
      <form method="post" action="/api/crownx-waitlist/unsubscribe" className="mt-8">
        <input type="hidden" name="t" value={sp.t} />
        <input type="hidden" name="l" value={locale} />
        <input type="hidden" name="g" value={game} />
        <button type="submit" className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-black hover:bg-amber-400">{p.unsubButton}</button>
      </form>
    </StatusPage>
  );
}
