'use client';

import { useState, FormEvent } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import { WaitlistLocale } from './copy';
import { GAMES, GameId, copyFor } from './games';

const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

export default function WaitlistForm({ locale, game = 'crownx' }: { locale: WaitlistLocale; game?: GameId }) {
  const t = copyFor(game, locale);
  const androidUrl = GAMES[game].androidUrl;
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<'' | 'sent' | 'already'>('');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!isValidEmail(email)) return setError(t.invalidEmail);
    if (!consent) return setError(t.needConsent);
    if (!token) return setError(t.needCaptcha);

    setLoading(true);
    try {
      const source = new URLSearchParams(window.location.search).get('src') ?? '';
      const res = await fetch('/api/crownx-waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), consent, locale, game, source, turnstileToken: token }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setDone(data.state === 'already' ? 'already' : 'sent');
        const w = window as unknown as { gtag?: (...args: unknown[]) => void };
        w.gtag?.('event', 'generate_lead', { game, locale });
      } else if (data.code === 'invalid_email') {
        setError(t.invalidEmail);
      } else if (data.code === 'captcha') {
        setError(t.needCaptcha);
      } else {
        setError(t.genericError);
      }
    } catch {
      setError(t.genericError);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6" role="status">
        <h2 className="text-xl font-semibold text-amber-200">{t.successTitle}</h2>
        <p className="mt-2 text-zinc-300">{done === 'already' ? t.alreadyBody : t.successBody}</p>
        {androidUrl && (
          <p className="mt-4 text-sm text-zinc-400">
            {t.androidNow}{' '}
            <a className="text-amber-300 underline" href={androidUrl} rel="noopener noreferrer">
              {t.androidLink}
            </a>
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <label className="block">
        <span className="mb-1 block text-sm text-zinc-400">{t.emailLabel}</span>
        <input
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.emailPlaceholder}
          className="w-full rounded-lg border border-white/10 bg-[#1a1a1a] px-4 py-3 text-base text-white placeholder-zinc-600 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
      </label>
      <label className="flex items-start gap-3 text-sm text-zinc-300">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-amber-400"
        />
        <span>
          {t.consent}{' '}
          <a className="text-amber-300 underline" href="/datenschutz#crownx-waitlist">
            {t.privacyLink}
          </a>
        </span>
      </label>
      <Turnstile siteKey="0x4AAAAAACxrQEHugGkQcOI6" onSuccess={setToken} onExpire={() => setToken('')} />
      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-400 disabled:opacity-60"
      >
        {loading ? t.sending : t.submit}
      </button>
    </form>
  );
}
