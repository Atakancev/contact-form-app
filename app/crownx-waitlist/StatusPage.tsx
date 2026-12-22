import type { ReactNode } from 'react';
import { WaitlistLocale } from './copy';
import { GAMES, GameId, gamePath } from './games';

export default function StatusPage({ locale, game = 'crownx', title, body, back, children }: {
  locale: WaitlistLocale; game?: GameId; title: string; body: string; back: string; children?: ReactNode;
}) {
  return (
    <main lang={locale} className="min-h-screen bg-[#0f0f0f] px-5 py-16 text-white">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-medium uppercase tracking-wider text-amber-400">{GAMES[game].name}</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-lg text-zinc-300">{body}</p>
        {children}
        <p className="mt-10 text-sm">
          <a className="text-amber-300 underline" href={gamePath(game, locale)}>{back}</a>
        </p>
      </div>
    </main>
  );
}
