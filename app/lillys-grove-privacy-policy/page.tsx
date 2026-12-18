import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Lilly's Grove Privacy Policy",
  description: "How Lilly's Grove stores your garden and handles data used for online sharing.",
};

const link = 'text-emerald-400 underline underline-offset-4 hover:text-emerald-300';

const sections: [string, string][] = [
  ['Who provides the game', "Lilly's Grove is provided by Atakan Cevik, trading as CK-Labs, Germany. For privacy questions, write to info@ck-labs.de."],
  ['What stays on your device', "Your garden, progress, settings and audio preferences are saved on your device. The game can be played offline. If you uninstall the app without transferring your garden, the local save may be lost."],
  ['Online garden features', "When an internet connection is available, the game may create and use an anonymous game account so your garden can be backed up and shared. The server stores a random account identifier, a garden code, garden name and level, a hashed session token, and the saved garden data. Garden data includes your progress and choices, such as crops, buildings, decorations and text you add to the garden or stall sign. The game does not ask for your name, email address, or a social-media account to use these features."],
  ['Friends and sharing', "If you use garden codes, visits, watering or garden transfer, the server also stores friend relationships, watering dates, small gift notices and time-limited transfer-code hashes. A player you add as a friend can see your garden code, garden name, level and the garden you choose to share. Transfer codes expire after 24 hours. Do not put personal information in your garden name or stall sign."],
  ['Service provider and technical data', "The online API and database run on Cloudflare Workers and Cloudflare D1. Your device sends the requests needed for account creation, saving, visits and other online features. Cloudflare may process network and request data, including an IP address and request time, to deliver and protect the service under its own privacy terms. We do not use advertising or analytics SDKs in the game."],
  ['Why we use data', 'We use game data to save and restore your garden, provide friend features, prevent conflicting saves, secure the service, and respond to support requests. The game does not sell personal data or use it for targeted advertising.'],
  ['How long data is kept and deletion', "Local data remains on your device until you remove it or uninstall the game. Online account and garden data remain while the account is active. You can ask us to delete your online garden account by writing to info@ck-labs.de and including your garden code; we will use it to identify the account. Data needed to resolve a security or legal issue may be retained for that purpose."],
  ['Children and your rights', 'The game does not request account contact details from players. If you have a question or a privacy request, contact info@ck-labs.de. If you are in the EEA, you may also contact your local data protection authority.'],
  ['Changes', 'We will update this page when the game’s data practices change. The date below shows the latest revision.'],
];

export default function LillysGrovePrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium tracking-wide text-emerald-400">Lilly&apos;s Grove</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-zinc-500">Last updated December 18, 2026</p>
          <p className="mt-2 text-sm text-zinc-500">See also the <a href="/lillys-grove-terms-of-use" className={link}>Terms of Use</a>.</p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl space-y-1 px-4 py-12">
        {sections.map(([title, body], i) => (
          <section key={title} className="rounded-xl p-6 transition hover:bg-white/[0.03]">
            <div className="flex gap-4">
              <span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, '0')}</span>
              <div><h2 className="mb-3 font-semibold text-white">{title}</h2><p className="text-sm leading-relaxed text-zinc-400">{body}</p></div>
            </div>
          </section>
        ))}
        <section className="mt-8 rounded-xl border border-white/10 bg-[#111111] p-6">
          <h2 className="mb-3 font-semibold text-white">Contact</h2>
          <p className="mb-4 text-sm leading-relaxed text-zinc-400">For privacy questions or requests, contact CK-Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-[#111111] transition hover:bg-emerald-400">info@ck-labs.de</a>
        </section>
      </div>
    </main>
  );
}
