import type { Metadata } from 'next';
import { PrivacyCore } from '../legal-core';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'WarX Privacy Policy',
  description: 'What the mobile game WarX saves about you, why, how long we keep it, and how to delete your account.',
  alternates: { canonical: 'https://kurzai.com/warx-privacy-policy' },
};

const link = 'text-indigo-400 underline underline-offset-4 hover:text-indigo-300';
const list = 'list-disc space-y-2 pl-5';
const B = ({ children }: { children: ReactNode }) => <strong className="text-zinc-200">{children}</strong>;
const Mail = () => <a href="mailto:info@ck-labs.de" className={link}>info@ck-labs.de</a>;

const sections: [string, ReactNode][] = [
  ['Who is responsible', <p key="p">WarX is provided by Atakan Çevik, trading as CK Labs, Germany. CK Labs is the controller of the data described here. Our full address is in the <a href="/impressum" className={link}>legal notice</a>. For privacy questions, write to <Mail />.</p>],
  ['The short version', <p key="p">WarX is an online war game for players aged 13 and over. You can play as a guest, without an email address. The game does not read your GPS position, contacts or photos. This version shows no ads and sells nothing for real money. You can delete your account inside the game at any time.</p>],
  ['What we save', <ul key="u" className={list}>
    <li><B>Account.</B> A random account number, your commander name and look, and your country. If you save your account with an email address, also that address and your password in encoded form (a hash).</li>
    <li><B>Your game.</B> Your base, troops, Money, Supplies, Fuel, score, medals, squad, votes, attacks, captured cities, and when you were last active.</li>
    <li><B>What you write.</B> Chat messages, Dispatches and squad texts, with your name, your country and the time.</li>
    <li><B>Sign-ins.</B> A random number that the app creates on your phone (install id) and your IP address. We save both only as a scrambled code, together with the country, the platform and the app version. This shows us when one person plays with many accounts.</li>
    <li><B>Reports and penalties.</B> Reports you send or that are made about you, with a copy of the reported text, and bans, mutes and appeals.</li>
    <li><B>Crash reports.</B> When the app fails, it sends the error, the screen, the platform and the app version. We save them without your name or account number.</li>
    <li><B>Technical logs.</B> Our servers and providers may log connections, including the IP address, to keep the service safe and working.</li>
  </ul>],
  ['Your country', <p key="p">We use your IP address to find your country, so that you can start on the right side of the map. We do not save a more exact place.</p>],
  ['What other players see', <p key="p">Your commander name and look, country, score, medals, squad, attacks and captured cities, and what you write, can be seen by other players. Please do not write private information in the chat. Other players never see your email address.</p>],
  ['What stays on your device', <p key="p">Your sign-in, your settings, the install id and game actions that still wait for a connection are saved on your device. Without them the game does not work.</p>],
  ['Why we use this data', <ul key="u" className={list}>
    <li>Account, game and texts: to provide the game you asked for (Art. 6(1)(b) GDPR).</li>
    <li>Sign-ins, reports, penalties, crash reports and technical logs: our legitimate interest in a fair, safe and working game (Art. 6(1)(f) GDPR).</li>
  </ul>],
  ['Who receives data', <div key="d" className="space-y-3"><ul className={list}>
    <li>Supabase, Inc. (accounts and database)</li>
    <li>Hetzner Online GmbH, Germany (game server)</li>
  </ul><p>They work for us and may use the data only to run the service. If a provider processes data outside the EU, this happens under the EU rules for such transfers, for example the standard contractual clauses. We do not sell your data. The connection between the app and our servers is encrypted.</p></div>],
  ['How long we keep it', <ul key="u" className={list}>
    <li>Account and game: until you delete the account.</li>
    <li>Chat, Dispatches and sign-ins: 30 days.</li>
    <li>Technical receipts of game actions: 7 days.</li>
    <li>Reports: 180 days after they are closed.</li>
    <li>The history of the war (captured cities and medals) and our log of decisions about players: permanently. After an account is deleted, the history no longer shows who the player was.</li>
    <li>Technical logs and database backups: only as long as we need them for safety and repair.</li>
  </ul>],
  ['Delete your account', <div key="d" className="space-y-3">
    <p>In the game: open your profile, go to <B>Account</B>, and tap <B>Delete my account</B>. Your account, base, troops and texts are removed at once. This cannot be undone.</p>
    <p>If you cannot open the game, write to <Mail /> with your commander name and country. We may ask a question to check that the account is yours.</p>
    <p>After that, a few things remain: the history of the war without your name, copies of texts that were reported (180 days after the report is closed), a short note in our log if we made a decision about your account, and backups until they are deleted.</p>
  </div>],
  ['Your rights', <p key="p">You can ask us for a copy of your data, and to correct, delete or restrict it. You can object to its use, and you can take your data with you. Write to <Mail />. You can also complain to a data protection authority, for example the one where you live.</p>],
  ['Children', <p key="p">WarX is for players aged 13 and over. If you think a younger child has an account, write to <Mail /> and we will delete it.</p>],
  ['Changes', <p key="p">We update this page when the game changes what it saves, for example before we add ads or purchases. The date at the top shows the last change.</p>],
];

export default function WarXPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-widest text-zinc-500">WarX</p>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-zinc-500">Last updated December 25, 2026</p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl space-y-1 px-4 py-12">
        {sections.map(([title, body], i) => (
          <section key={title} id={title === 'Delete your account' ? 'delete' : undefined} className="rounded-xl p-6">
            <div className="flex gap-4">
              <span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="mb-3 font-semibold text-white">{title}</h2>
                <div className="text-sm leading-relaxed text-zinc-400">{body}</div>
              </div>
            </div>
          </section>
        ))}
        <PrivacyCore lang="en" />
        <p className="px-6 pt-6 text-sm text-zinc-500">See also the <a href="/warx-terms-of-use" className={link}>Terms of Use</a>.</p>
      </div>
    </main>
  );
}
