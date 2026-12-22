import type { ReactNode } from 'react';
import { WaitlistLocale } from './copy';
import { BrandFonts, brandVars } from '../_gamepage/brand';
import s from './waitlist.module.css';
import { GAMES, GameId, gamePath } from './games';

export default function StatusPage({ locale, game = 'crownx', title, body, back, children }: {
  locale: WaitlistLocale; game?: GameId; title: string; body: string; back: string; children?: ReactNode;
}) {
  return (
    <main lang={locale} data-brand={game} style={brandVars(game)} className={`${s.page} min-h-screen bg-[#0f0f0f] px-5 py-16 text-white`}>
      <BrandFonts slug={game} />
      <div className="mx-auto max-w-xl">
        <p className={`${s.eyebrow} text-sm uppercase tracking-wider text-amber-400`}>{GAMES[game].name}</p>
        <h1 className={`${s.title} mt-3 text-3xl leading-tight sm:text-4xl`}>{title}</h1>
        <p className="mt-4 text-lg text-zinc-300">{body}</p>
        {children}
        <p className="mt-10 text-sm">
          <a className="text-amber-300 underline" href={gamePath(game, locale)}>{back}</a>
        </p>
      </div>
    </main>
  );
}
