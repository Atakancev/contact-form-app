import type { Metadata } from 'next';
import { PrivacyCore } from '../legal-core';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'CrownX Privacy Policy',
  description: 'How CrownX, the online strategy game by CK-Labs, handles account, gameplay, chat and purchase data.',
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';
const Mail = ({ subject }: { subject?: string }) => (
  <a href={`mailto:info@ck-labs.de${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`} className={link}>
    info@ck-labs.de
  </a>
);
const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="space-y-2">
    {items.map((item, i) => (
      <li key={i} className="flex gap-3">
        <span className="mt-0.5 text-amber-400">—</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const sections: { title: string; content: ReactNode }[] = [
  {
    title: 'Controller',
    content: (
      <p>
        CrownX is an online strategy game provided by Atakan Cevik, trading as CK-Labs, Prämonstratenserstraße 80,
        51069 Köln, Germany (see <a href="/impressum" className={link}>Impressum</a>). CK-Labs is the controller
        for the processing described here. For privacy questions or requests, contact <Mail />.
      </p>
    ),
  },
  {
    title: 'Information we process',
    content: (
      <>
        <p className="mb-3">When you play CrownX, we process the information needed to run the game:</p>
        <List
          items={[
            'Account data: a unique account identifier and sign-in data. If you sign in with email, Apple or Google, the related email address and provider identifier are processed by Supabase Auth. Guest accounts use an anonymous identifier. We never receive your Apple or Google password.',
            'Player profile: your ruler/player name, avatar or crest, kingdom name, language, country and level.',
            'Gameplay data: your kingdom, territory, buildings, troops, resources, research, battles, attacks, alliances, rankings, rewards, in-game currency and the history of game actions needed to keep the game fair and consistent.',
            'Communication: messages you send in global, regional, alliance or private chat, together with your player name and timestamp, plus reports you file about other players.',
            'Purchase data: if you buy items, the store transaction ID, product, price, currency, date and purchase status. Payment details (card or bank data) are handled by Apple or Google; we never receive them.',
            'Technical data: IP address, device type, operating system, app version, language, time zone, session and request logs, crash and error information, and anti-cheat signals such as unusual action frequency.',
            'Support data: your name, email address, account ID and the content of your message when you contact us.',
          ]}
        />
      </>
    ),
  },
  {
    title: 'Purposes and legal bases',
    content: (
      <List
        items={[
          <>Providing the game, your account, saving progress, multiplayer features, chat, rankings and purchases — performance of our contract with you (Art. 6(1)(b) GDPR).</>,
          <>Security, fraud and cheat prevention, moderation of chat and player names, enforcing the Terms of Use, and fixing errors — our legitimate interest in a safe and fair game (Art. 6(1)(f) GDPR).</>,
          <>Keeping purchase and accounting records and responding to authorities — legal obligations (Art. 6(1)(c) GDPR), e.g. German tax retention rules.</>,
          <>Optional push notifications — your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time in your device settings.</>,
        ]}
      />
    ),
  },
  {
    title: 'What other players can see',
    content: (
      <p>
        CrownX is a multiplayer game. Your player name, avatar, kingdom, level, alliance, country, rankings,
        battle results and chat messages in public or alliance channels are visible to other players. Do not
        share personal information (such as your real name, address or phone number) in your player name or
        in chat.
      </p>
    ),
  },
  {
    title: 'Service providers and transfers',
    content: (
      <>
        <p className="mb-3">We use processors that act on our instructions under data processing agreements:</p>
        <List
          items={[
            <>
              <strong className="text-zinc-200">Supabase</strong> — authentication, database, realtime and storage
              backend for accounts and game data, hosted in the EU (<a href="https://supabase.com/privacy" className={link}>privacy</a>).
            </>,
            <>
              <strong className="text-zinc-200">Apple App Store and Google Play</strong> — app distribution, in-app
              purchases and push notifications; they process payment data as independent controllers (
              <a href="https://www.apple.com/legal/privacy/" className={link}>Apple</a>,{' '}
              <a href="https://policies.google.com/privacy" className={link}>Google</a>).
            </>,
            <>
              <strong className="text-zinc-200">Vercel, Cloudflare Turnstile and Resend</strong> — this website, bot
              protection for the support form, and delivery of support emails (
              <a href="https://vercel.com/legal/privacy-policy" className={link}>Vercel</a>,{' '}
              <a href="https://www.cloudflare.com/privacypolicy/" className={link}>Cloudflare</a>,{' '}
              <a href="https://resend.com/legal/privacy-policy" className={link}>Resend</a>).
            </>,
          ]}
        />
        <p className="mt-3">
          Some providers are based in the United States. Where data leaves the EU/EEA, transfers rely on the
          EU–U.S. Data Privacy Framework and/or the EU Standard Contractual Clauses. We do not sell your personal
          data and do not share it for third-party advertising. We may disclose data where required by law or
          necessary to protect players, CrownX or our rights.
        </p>
      </>
    ),
  },
  {
    title: 'Device storage',
    content: (
      <p>
        The app stores your session token, settings and cached game data on your device so you stay signed in
        and the game loads quickly. This storage is strictly necessary to provide the service you requested
        (§ 25(2) TDDDG). CrownX does not use tracking cookies or cross-app tracking.
      </p>
    ),
  },
  {
    title: 'Retention and account deletion',
    content: (
      <>
        <p className="mb-3">
          We keep account and game data for as long as your account exists. Server logs are kept for a short
          period (generally up to 90 days) unless needed to investigate abuse. Purchase records are kept for up
          to 10 years where required by tax and commercial law. Chat messages may be kept longer if they are part
          of a moderation report.
        </p>
        <p>
          You can delete your account in the app settings where available, or by emailing{' '}
          <Mail subject="CrownX account deletion" /> with your player name and account ID. When an account is
          deleted, its profile, kingdom, chat messages and personal data are deleted or anonymised within 30 days.
          Shared game history (for example past battle results or alliance logs) may remain with your account
          identifier removed. Guest accounts that are uninstalled cannot be recovered.
        </p>
      </>
    ),
  },
  {
    title: 'Your rights',
    content: (
      <p>
        Under the GDPR you have the right to access, rectification, erasure, restriction of processing, data
        portability, and to object to processing based on legitimate interests (Art. 15–21 GDPR), and to withdraw
        consent at any time with effect for the future. Contact <Mail /> to exercise these rights. You also have
        the right to lodge a complaint with a supervisory authority, for example the Landesbeauftragte für
        Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), or the authority where you live.
      </p>
    ),
  },
  {
    title: 'Children',
    content: (
      <p>
        CrownX is not directed at children under 13, and players in the EU/EEA must be at least 16 or have the
        consent of a parent or guardian. If you believe a child has provided us personal data without permission,
        contact us and we will delete it.
      </p>
    ),
  },
  {
    title: 'Security',
    content: (
      <p>
        Data is transmitted over encrypted connections (TLS) and protected by access controls and row-level
        security in the database. No system is fully secure; if a breach affects your rights, we will inform
        you and the authorities as required by law.
      </p>
    ),
  },
  {
    title: 'Changes to this policy',
    content: (
      <p>
        We may update this policy when CrownX or our providers change. We will notify you in the app of material
        changes. The date below shows the current version.
      </p>
    ),
  },
];

export default function CrownXPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="text-xs font-medium tracking-wide text-amber-400">CrownX</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-zinc-500">Last updated December 25, 2026</p>
          <p className="mt-2 text-sm text-zinc-500">
            See also the <a href="/crownx-terms-of-use" className={link}>CrownX Terms of Use</a>.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-2xl space-y-1 px-4 py-12">
        {sections.map((section, index) => (
          <section key={section.title} className="rounded-xl p-6 transition hover:bg-white/[0.03]">
            <div className="flex gap-4">
              <span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="mb-3 font-semibold text-white">{section.title}</h2>
                <div className="text-sm leading-relaxed text-zinc-400">{section.content}</div>
              </div>
            </div>
          </section>
        ))}

        <PrivacyCore lang="en" />

        <section className="mt-8 rounded-xl border border-white/10 bg-[#111111] p-6">
          <h2 className="mb-3 font-semibold text-white">Contact</h2>
          <p className="mb-4 text-sm leading-relaxed text-zinc-400">For privacy questions or requests, contact CrownX support.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-[#111111] transition hover:bg-amber-400">info@ck-labs.de</a>
        </section>
      </div>
    </main>
  );
}
