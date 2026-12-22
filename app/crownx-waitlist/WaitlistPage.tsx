import type { Metadata } from 'next';
import WaitlistForm from './WaitlistForm';
import { WAITLIST_LOCALES, WaitlistLocale } from './copy';
import { GAMES, GameId, copyFor, gamePath } from './games';

const SITE = 'https://kurzai.com';
const OG_LOCALE: Record<WaitlistLocale, string> = { en: 'en_US', de: 'de_DE', tr: 'tr_TR' };
const LANG_NAMES: Record<WaitlistLocale, string> = { en: 'English', de: 'Deutsch', tr: 'Türkçe' };

export function waitlistMetadata(locale: WaitlistLocale, game: GameId = 'crownx'): Metadata {
  const t = copyFor(game, locale);
  const waitlistPath = (l: WaitlistLocale) => gamePath(game, l);
  const url = `${SITE}${waitlistPath(locale)}`;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE}${waitlistPath('en')}`,
        de: `${SITE}${waitlistPath('de')}`,
        tr: `${SITE}${waitlistPath('tr')}`,
        'x-default': `${SITE}${waitlistPath('en')}`,
      },
    },
    openGraph: { title: t.metaTitle, description: t.metaDescription, url, type: 'website', siteName: 'CK Labs', locale: OG_LOCALE[locale],
      images: [{ url: `${SITE}/games/${game}/og.jpg`, width: 1200, height: 630, alt: GAMES[game].name }] },
    twitter: { card: 'summary_large_image', title: t.metaTitle, description: t.metaDescription, images: [`${SITE}/games/${game}/og.jpg`] },
  };
}

export default function WaitlistPage({ locale, game = 'crownx' }: { locale: WaitlistLocale; game?: GameId }) {
  const t = copyFor(game, locale);
  const g = GAMES[game];
  const waitlistPath = (l: WaitlistLocale) => gamePath(game, l);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: t.metaTitle,
    description: t.metaDescription,
    url: `${SITE}${waitlistPath(locale)}`,
    inLanguage: locale,
    primaryImageOfPage: `${SITE}/games/${game}/og.jpg`,
    about: { '@type': game === 'countfit-online' ? 'MobileApplication' : 'VideoGame', name: g.name, url: `https://www.atakancevik.com/${game}` },
    publisher: { '@type': 'Organization', '@id': 'https://www.ck-labs.de/#organization', name: 'CK Labs', url: 'https://www.ck-labs.de' },
  };
  return (
    <main lang={locale} className="min-h-screen bg-[#0f0f0f] px-5 py-12 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-xl">
        <nav aria-label="Languages" className="mb-10 text-sm text-zinc-500">
          {WAITLIST_LOCALES.map((l, i) => (
            <span key={l}>
              {i > 0 && ' · '}
              {l === locale ? (
                <span className="text-zinc-300">{LANG_NAMES[l]}</span>
              ) : (
                <a href={waitlistPath(l)} hrefLang={l} className="hover:text-zinc-300">
                  {LANG_NAMES[l]}
                </a>
              )}
            </span>
          ))}
        </nav>
        <p className="text-sm font-medium uppercase tracking-wider text-amber-400">{t.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{t.title}</h1>
        <p className="mt-5 text-lg text-zinc-300">{t.lead}</p>
        <ul className="mt-6 space-y-2 text-zinc-300">
          {t.points.map((p) => (
            <li key={p} className="flex gap-3">
              <span aria-hidden className="text-amber-400">{game === 'crownx' ? '♛' : '•'}</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#151515] p-6">
          <WaitlistForm locale={locale} game={game} />
        </div>
        {g.androidUrl && (
          <p className="mt-8 text-sm text-zinc-400">
            {t.androidNow}{' '}
            <a className="text-amber-300 underline" href={g.androidUrl} rel="noopener noreferrer">
              {t.androidLink}
            </a>
          </p>
        )}
        {g.updatesUrl && (
          <p className="mt-2 text-sm text-zinc-400">
            <a className="text-amber-300 underline" href={g.updatesUrl}>
              {t.updatesLink}
            </a>
          </p>
        )}
      </div>
    </main>
  );
}
