'use client';

import { useEffect, useState, type FormEvent } from 'react';

const SUPABASE_URL = 'https://jydohszafqdmwinradzo.supabase.co';
const SUPABASE_KEY = 'sb_publishable_VT_rUL2LjC_PcbMUwz_KAg_uhgp9Da1'; // public publishable key

const T = {
  en: {
    other: 'Türkçe',
    title: 'Delete your CrownX account',
    intro: 'Sign in with your CrownX email and password to permanently delete your account. This deletes:',
    items: ['your account (email and sign-in)', 'your kingdom, army, items and cloud save', 'your player name, guild membership and battle reports'],
    keep: 'Deletion is immediate and cannot be undone. Limited records (such as security logs and purchase records required by law) are kept only as described in the Privacy Policy.',
    email: 'Email',
    pass: 'Password',
    sure: 'I understand my account and kingdom will be erased forever.',
    btn: 'Delete my account',
    inapp: 'You can also delete your account inside the game: tap your portrait (top left) → Delete account.',
    guest: 'Playing as a guest without email? Contact support with your player name and we will delete it for you.',
    busy: 'Deleting…',
    done: 'Your account has been deleted.',
    bad: 'Wrong email or password.',
    fail: 'Could not delete. Please try again.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    support: 'Support',
  },
  tr: {
    other: 'English',
    title: 'CrownX hesabını sil',
    intro: 'Hesabını kalıcı olarak silmek için CrownX e-posta ve şifrenle giriş yap. Silinecekler:',
    items: ['hesabın (e-posta ve giriş bilgileri)', 'krallığın, ordun, eşyaların ve bulut kaydın', 'oyuncu adın, lonca üyeliğin ve savaş raporların'],
    keep: 'Silme işlemi hemen yapılır ve geri alınamaz. Yalnızca kanunen gereken sınırlı kayıtlar (güvenlik kayıtları, satın alma kayıtları gibi) Gizlilik Politikası’nda belirtildiği kadar saklanır.',
    email: 'E-posta',
    pass: 'Şifre',
    sure: 'Hesabımın ve krallığımın sonsuza dek silineceğini anlıyorum.',
    btn: 'Hesabımı sil',
    inapp: 'Hesabını oyunun içinden de silebilirsin: sol üstteki portrene dokun → Hesabı sil.',
    guest: 'E-postasız misafir olarak mı oynuyorsun? Oyuncu adınla destek ekibine yaz, hesabını biz silelim.',
    busy: 'Siliniyor…',
    done: 'Hesabın silindi.',
    bad: 'E-posta veya şifre yanlış.',
    fail: 'Silinemedi. Lütfen tekrar dene.',
    privacy: 'Gizlilik Politikası',
    terms: 'Kullanım Koşulları',
    support: 'Destek',
  },
};

type Lang = keyof typeof T;
type Status = { key: 'busy' | 'done' | 'bad' | 'fail'; ok?: boolean } | null;

const inputClass =
  'w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition text-base';
const link = 'text-amber-400 hover:text-amber-300 transition';

export default function DeleteAccount() {
  const [lang, setLang] = useState<Lang>('en');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sure, setSure] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const t = T[lang];

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('lang') || navigator.language || 'en';
    if (q.startsWith('tr')) setLang('tr');
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!sure) return;
    setStatus({ key: 'busy' });
    try {
      const auth = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      if (!auth.ok) return setStatus({ key: 'bad' });
      const { access_token } = await auth.json();

      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/delete_account`, {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' },
        body: '{}',
      });
      const data = res.ok ? await res.json().catch(() => null) : null;
      if (!data || data.ok !== true) return setStatus({ key: 'fail' });
      setPassword('');
      setStatus({ key: 'done', ok: true });
    } catch {
      setStatus({ key: 'fail' });
    }
  };

  const done = status?.key === 'done';
  const busy = status?.key === 'busy';

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="mb-6 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="text-xs font-medium tracking-wide text-amber-400">CrownX · CK-Labs</span>
          </div>
          <button type="button" onClick={() => setLang(lang === 'en' ? 'tr' : 'en')} className={`text-sm ${link}`}>
            {t.other}
          </button>
        </div>

        <h1 className="mb-4 text-3xl font-bold tracking-tight">{t.title}</h1>

        <section className="mb-6 rounded-xl border border-white/10 bg-[#111111] p-6 text-sm leading-relaxed text-zinc-400">
          <p className="mb-3">{t.intro}</p>
          <ul className="mb-4 space-y-2">
            {t.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-amber-400">—</span>
                <span className="text-zinc-300">{item}</span>
              </li>
            ))}
          </ul>
          <p>{t.keep}</p>
        </section>

        {done ? (
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-6 font-semibold text-emerald-300">{t.done}</div>
        ) : (
          <form onSubmit={submit} className="space-y-4 rounded-xl border border-white/10 bg-[#111111] p-6">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-300">{t.email}</label>
              <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="pass" className="mb-1.5 block text-sm font-medium text-zinc-300">{t.pass}</label>
              <input id="pass" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
            </div>
            <label className="flex items-start gap-3 text-sm text-zinc-300">
              <input type="checkbox" required checked={sure} onChange={(e) => setSure(e.target.checked)} className="mt-1 accent-red-500" />
              <span>{t.sure}</span>
            </label>
            <button
              type="submit"
              disabled={busy || !sure}
              className="w-full rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-500 disabled:bg-red-900 disabled:text-red-300"
            >
              {busy ? t.busy : t.btn}
            </button>
            {status && !busy && <p className="text-center text-sm font-medium text-red-400">{t[status.key]}</p>}
          </form>
        )}

        <div className="mt-6 space-y-2 text-sm leading-relaxed text-zinc-500">
          <p>{t.inapp}</p>
          <p>{t.guest}</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          <a href="/crownx-privacy-policy" className={link}>{t.privacy}</a>
          <a href="/crownx-terms-of-use" className={link}>{t.terms}</a>
          <a href="/crownx-support" className={link}>{t.support}</a>
          <a href="mailto:info@ck-labs.de" className={link}>info@ck-labs.de</a>
        </div>
      </div>
    </main>
  );
}
