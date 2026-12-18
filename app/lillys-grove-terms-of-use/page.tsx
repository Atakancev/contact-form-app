import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Lilly's Grove Terms of Use",
  description: "Terms for using Lilly's Grove, a cozy garden game by CK-Labs.",
};

const link = 'text-emerald-400 underline underline-offset-4 hover:text-emerald-300';
const sections: [string, string][] = [
  ['About the game', "Lilly's Grove is a garden game provided by Atakan Cevik, trading as CK-Labs, Germany. These terms cover your use of the app. Apple App Store or Google Play terms also apply to your download."],
  ['Playing and saving', 'You may play offline. Your garden is saved on your device. Online garden backup, friend visits and garden transfer require an internet connection and may be unavailable from time to time. Keep a transfer code private; it can move your garden to another device and expires after 24 hours.'],
  ['Your garden and shared content', 'You may choose a garden name and write a short stall sign. Do not use these fields to impersonate someone, infringe another person’s rights, or share private information. If you use friend features, other players may see your garden name, level and shared garden.'],
  ['Fair use', 'Do not interfere with the game or its service, attempt unauthorized access, exploit errors, or use automated tools to disrupt the online features. Contact us to report a problem.'],
  ['Game content', "The app, characters, artwork, music and software are owned by CK-Labs or its licensors. You may use the app for personal, non-commercial entertainment in line with these terms and the rules of the store where you downloaded it."],
  ['Availability and changes', 'We may update the game, change features, or temporarily suspend online services for maintenance or security. Local play remains available where the installed version supports it. We will use reasonable efforts to announce material changes to these terms.'],
  ['Liability and mandatory rights', 'Nothing in these terms limits liability where applicable law does not allow it to be limited, or removes consumer rights that apply to you.'],
  ['Contact', 'For questions about these terms, email info@ck-labs.de.'],
];

export default function LillysGroveTermsOfUse() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /><span className="text-xs font-medium tracking-wide text-emerald-400">Lilly&apos;s Grove</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Terms of Use</h1>
          <p className="text-sm text-zinc-500">Last updated December 18, 2026</p>
          <p className="mt-2 text-sm text-zinc-500">See also the <a href="/lillys-grove-privacy-policy" className={link}>Privacy Policy</a>.</p>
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
      </div>
    </main>
  );
}
