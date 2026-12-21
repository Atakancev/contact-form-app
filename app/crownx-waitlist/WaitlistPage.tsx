import type { Metadata } from 'next';
import WaitlistForm from './WaitlistForm';
import { COPY, PLAY_CLOSED_TEST_URL, WAITLIST_LOCALES, WaitlistLocale, waitlistPath } from './copy';

const SITE = 'https://kurzai.com';
const LANG_NAMES: Record<WaitlistLocale, string> = { en: 'English', de: 'Deutsch', tr: 'Türkçe' };
const UPDATES_HOST = 'https://www.ck-labs.de';

export function waitlistMetadata(locale: WaitlistLocale): Metadata {
  const t = COPY[locale];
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
    openGraph: { title: t.metaTitle, description: t.metaDescription, url, type: 'website', locale },
  };
}

export default function WaitlistPage({ locale }: { locale: WaitlistLocale }) {
  const t = COPY[locale];
  return (
    <main lang={locale} className="min-h-screen bg-[#0f0f0f] px-5 py-12 text-white">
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
              <span aria-hidden className="text-amber-400">♛</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#151515] p-6">
          <WaitlistForm locale={locale} />
        </div>
        <p className="mt-8 text-sm text-zinc-400">
          {t.androidNow}{' '}
          <a className="text-amber-300 underline" href={PLAY_CLOSED_TEST_URL} rel="noopener noreferrer">
            {t.androidLink}
          </a>
        </p>
        <p className="mt-2 text-sm text-zinc-400">
          <a className="text-amber-300 underline" href={`${UPDATES_HOST}/updates/index.html`}>
            {t.updatesLink}
          </a>
        </p>
      </div>
    </main>
  );
}
