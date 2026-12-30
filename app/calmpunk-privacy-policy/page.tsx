import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'CALMPUNK Privacy Policy',
  description: 'What CALMPUNK stores on your device and on our server, what the board and the cloud save keep, and how to delete your data.',
};

const link = 'text-indigo-400 underline underline-offset-4 hover:text-indigo-300';

const sections: [string, ReactNode][] = [
  ['Who provides the game', <p key="a">CALMPUNK is provided by Atakan Cevik, trading as CK-Labs, Germany. CK-Labs is the controller of the data described here. For privacy questions, write to info@ck-labs.de.</p>],
  ['The short version', <p key="a">You do not need to sign up, and we do not ask for your name, e-mail address or location. There are no ads, no tracking for advertising and no cookies. The game keeps your progress on your device. The phone apps also keep a copy of your progress in the cloud, under a random player number. Play time and a few steps in the game (for example &quot;reached chapter 2&quot;) help us to improve the game. You can delete everything inside the game at any time.</p>],
  ['On your device', <p key="a">The game keeps your settings, where you are on the road and in the story, your taxi, the last lines that were said, your postcards, and whether you have seen a hint or an offer. Your device&apos;s own backup (iCloud, Google) may include this data. The postcards and the last lines stay only on your device and are gone when you delete the data of the website or the app.</p>],
  ['Your save in the cloud', <><p key="a">So that a lost phone or a deleted app does not cost you your progress, the phone app keeps a copy of the game&apos;s save on our server: settings, place on the road, story, taxi and points. The copy is stored with a random player number and a short player code. The server keeps one backup a day for the last 7 days.</p><p>On an iPhone the key to your player number is kept in your Keychain, on Android in your phone&apos;s own backup, so that the game finds your save again after a reinstall. On the website the cloud save happens only if you tap &quot;Keep my progress safe&quot;. The cloud save is kept until you delete it.</p></>],
  ['How the game is used', <><p key="a">With your player number we store, for each day, how long and how often you played, the game version, whether the game runs on iOS, Android or in a browser, and when you first reached certain parts of the game, for example the second chapter or the offer.</p><p>We use this to improve the game. We do not use it for advertising. The basis is our legitimate interest in understanding how the game is played (Art. 6(1)(f) GDPR). You can object by writing to info@ck-labs.de. Play time is deleted after 400 days; the rest is deleted with your account.</p></>],
  ['When something breaks', <p key="a">If the game runs into an error, it sends us the place in the program where it happened, the error message, the version and the kind of system. It does not send your player number with it. We delete these reports after 90 days.</p>],
  ['Deleting your data', <><p key="a">Settings, &quot;Your save&quot;, &quot;Delete my data&quot; removes everything at once, on your device and on our server. You can also write to info@ck-labs.de with your player code.</p><p>Cloudflare keeps safety copies of the whole database. These are deleted after at most 30 days.</p></>],
  ['The board', <p key="a">If you join the board, we store on our server: the name you choose, a random number and a random key for your player (the key only as a check sum), your kilometres, the money you earned in the taxi, your best shift, and the time of the last update. Everybody can see the name and the numbers, so please do not use your real name. &quot;Leave the board&quot; in the game deletes all of it at once. The numbers of a single week are deleted after about three weeks.</p>],
  ['Your internet address', <p key="a">We do not store your internet address with your save. When you join the board, we keep a short check sum of your address for about a day, so that nobody can fill the board with false players. The game and the board are hosted by Cloudflare, Inc. Like every host, Cloudflare sees your address when your device loads something, and it can keep technical logs for a few days.</p>],
  ['In the taxi', <p key="a">In the taxi the game asks our server whether there are new passengers. The request contains nothing about you and nothing about how you play.</p>],
  ['Purchases', <p key="a">The full trip is bought through the Apple App Store or Google Play. Apple or Google handle the payment; we never see your payment details. We learn only from the store on your device that the full trip belongs to you. We do not run a server of our own for purchases.</p>],
  ['Who receives data', <><p key="a">We use these service providers:</p><ul className="list-disc space-y-2 pl-5"><li>Cloudflare, Inc. (hosting, the cloud save, the board and the taxi passengers)</li></ul><p>The stores (Apple, Google) learn about a purchase only as they already do for every app. We do not use advertising networks, analytics companies or RevenueCat in CALMPUNK.</p></>],
  ['Children', <p key="a">We do not ask for your age, name or e-mail address. If you believe that a child has sent us data, or you want data of a child deleted, write to info@ck-labs.de and include the player code, and we will delete it.</p>],
  ['Your rights', <p key="a">You may ask for access to your data, for correction, deletion, restriction and a copy of it, and you may object to processing. Write to info@ck-labs.de and include your player code so that we can find your data. People in the EEA may also contact their local data protection authority.</p>],
  ['Changes', <p key="a">We update this page when the game&apos;s data practices change. The date at the top shows the latest revision.</p>],
];

export default function CalmpunkPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            <span className="text-xs font-medium tracking-wide text-indigo-400">CALMPUNK</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-zinc-500">Last updated December 30, 2026</p>
          <p className="mt-2 text-sm text-zinc-500">Support: <a href="/calmpunk-support" className={link}>CALMPUNK support</a></p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl space-y-1 px-4 py-12">
        {sections.map(([title, body], i) => (
          <section key={title} className="rounded-xl p-6 transition hover:bg-white/[0.03]">
            <div className="flex gap-4">
              <span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, '0')}</span>
              <div><h2 className="mb-3 font-semibold text-white">{title}</h2><div className="space-y-3 text-sm leading-relaxed text-zinc-400">{body}</div></div>
            </div>
          </section>
        ))}
        <section className="mt-8 rounded-xl border border-white/10 bg-[#111111] p-6">
          <h2 className="mb-3 font-semibold text-white">Contact</h2>
          <p className="mb-4 text-sm leading-relaxed text-zinc-400">For privacy questions or requests, contact CK-Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500">info@ck-labs.de</a>
        </section>
      </div>
    </main>
  );
}
