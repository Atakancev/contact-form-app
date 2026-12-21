import type { Metadata } from 'next';
import StatusPage from '../StatusPage';
import { PAGES, toLocale } from '../copy';
import { isToken, waitlistRpc } from '../server';

export const metadata: Metadata = { title: 'CrownX waitlist', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Confirm({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const locale = toLocale(sp.l);
  const p = PAGES[locale];
  const ok = isToken(sp.t) && (await waitlistRpc<string>('confirm_crownx_waitlist', { p_token: sp.t })) === 'ok';
  return (
    <StatusPage locale={locale} title={ok ? p.confirmedTitle : p.invalidTitle} body={ok ? p.confirmedBody : p.invalidBody} back={p.back} />
  );
}
