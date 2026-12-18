import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Lilly's Grove Privacy Policy",
  description: "How the child-focused version of Lilly's Grove protects privacy and keeps game data on your device.",
};

const link = 'text-emerald-400 underline underline-offset-4 hover:text-emerald-300';

const sections: [string, string][] = [
  ['Who provides the game', "Lilly's Grove is provided by Atakan Cevik, trading as CK-Labs, Germany. For privacy questions, write to info@ck-labs.de."],
  ['The child-focused game', "In the child-focused release (version 1.0.0, build 5 and later), Lilly's Grove is a single-player game. It does not create an online account or send your garden, garden name, stall sign, progress or settings to CK-Labs. Friends, garden visits, cloud saves and garden transfers are turned off. There are no ads, analytics or in-app purchases."],
  ['Data stored on your device', 'Your garden, progress, garden name, stall sign, settings and audio preferences are stored locally on your device so the game can work offline. If you uninstall the game or erase its local data, your garden may be lost. Your device operating system may include app data in backups according to the backup settings on that device; those backups are managed by the platform and are not sent to a Lilly’s Grove game account.'],
  ['Earlier limited test builds', 'Earlier Lilly’s Grove test builds (1.0.0, builds 1–4) included optional online garden features. When those features were used, the service stored a random account identifier, garden code, garden name and level, hashed session token, saved garden data, friend relationships, watering dates, gift notices and time-limited transfer-code hashes. A friend could see the garden shared with them. The service ran on Cloudflare Workers and Cloudflare D1; Cloudflare could process network and request data such as IP address and request time to deliver and protect those test features. This online functionality is disabled in build 5 and later.'],
  ['Contacting CK-Labs', 'If you or a parent or guardian emails info@ck-labs.de, CK-Labs will receive the information included in that message and use it to reply to the request. The email provider may also process the message to deliver it.'],
  ['Children and privacy questions', 'The child-focused game does not ask children to create an account or provide contact details, and it does not transmit game data. Parents or guardians can contact info@ck-labs.de with privacy questions. People in the EEA may also contact their local data protection authority.'],
  ['Retention and deletion', 'In the child-focused build, game data stays in the app’s local storage until it is removed from the device or the app is uninstalled, subject to the device platform’s backup settings. CK-Labs does not have a child-focused game account or garden save to delete. Earlier limited test builds stored online data while the account was active; requests to delete one of those test accounts can be sent to info@ck-labs.de with its garden code.'],
  ['Your choices', 'You can play the child-focused game offline. You can remove local game data by uninstalling the app or using the device’s app-data controls. You can ask a parent or guardian to contact us if you need help.'],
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
