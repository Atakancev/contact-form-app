import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Lilly's Grove Terms of Use",
  description: "Terms for using Lilly's Grove, a cozy garden game by CK-Labs.",
};

const link = 'text-emerald-400 underline underline-offset-4 hover:text-emerald-300';
const sections: [string, string][] = [
  ['About the game', "Lilly's Grove is a garden game provided by Atakan Cevik, trading as CK-Labs, Germany. These terms cover your use of the app. Apple App Store or Google Play terms also apply to your download."],
  ['Playing and saving', 'The child-focused release is a single-player game that works offline. Your garden is saved on your device. Online garden backup, friend visits and garden transfers are turned off in this release. Earlier limited test builds may have included online features.'],
  ['Your garden', 'You may choose a garden name and write a short stall sign. These remain in your local game save in the child-focused release. Please do not include personal or contact information in them.'],
  ['Fair use', 'Do not interfere with the game, attempt unauthorized access, exploit errors, or use automated tools to disrupt the game. Contact us to report a problem.'],
  ['Game content', "The app, characters, artwork, music and software are owned by CK-Labs or its licensors. You may use the app for personal, non-commercial entertainment in line with these terms and the rules of the store where you downloaded it."],
  ['Children and caregivers', 'The game is designed for children and does not include player-to-player communication or online sharing in the child-focused release. Parents and guardians can contact CK-Labs with questions about the game or these terms.'],
  ['Availability and changes', 'We may update the game or change its features. The game may be unavailable from time to time for maintenance or technical reasons. We will update these terms if the game’s features materially change.'],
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
