import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CrownX Terms of Use | CK Labs',
  description: 'Terms of Use for CrownX, the medieval online strategy game by CK Labs: account, fair play, chat, purchases and contact.',
};

const sections: [string, string][] = [
  ['1. About these terms', 'These Terms of Use govern your use of CrownX ("CrownX", "the game"), an online multiplayer strategy game provided by Atakan Cevik, trading as CK-Labs, Prämonstratenserstraße 80, 51069 Köln, Germany (contact: info@ck-labs.de). By creating an account or playing CrownX you agree to these terms and acknowledge the Privacy Policy. If you do not agree, do not use the game. The terms of Apple\'s App Store or Google Play also apply to your download and purchases.'],
  ['2. Eligibility and account', 'You must be at least 13 years old, and in the EU/EEA at least 16 or have the consent of a parent or guardian. You may play as a guest or sign in with email, Apple or Google. Keep your login secure; you are responsible for activity under your account. Guest progress may be lost if you uninstall the app or change devices without linking an account. Accounts are personal: buying, selling, sharing or trading accounts is not allowed.'],
  ['3. The game and virtual items', 'CrownX includes kingdoms, territory, troops, resources, alliances, battles, rankings and in-game currency ("virtual items"). Virtual items have no real-world monetary value, cannot be exchanged for money, and are licensed to you — not sold — for personal, non-commercial use within the game. Game balance, items, events and rules may change over time to keep the game fair and enjoyable. Losing troops, resources or territory to other players is part of normal gameplay and is not a loss we compensate.'],
  ['4. Purchases', 'You can buy virtual items or other content with real money through the App Store or Google Play. Prices are shown in the store before you buy, including applicable VAT. Payment, billing and refund requests are handled by Apple or Google under their policies. By purchasing digital content that is delivered immediately, you request immediate delivery and acknowledge that your statutory right of withdrawal ends once delivery begins, to the extent permitted by law. Your statutory warranty rights remain unaffected. Purchased items may be removed if a purchase is refunded, charged back or obtained fraudulently.'],
  ['5. Fair play', 'Do not use cheats, bots, automation, macros, modified clients, exploits or bugs; do not manipulate rankings or battles through multiple accounts ("multi-accounting") or by feeding resources between your own accounts; do not buy or sell accounts, resources or virtual items outside the game (real-money trading); do not attack, overload, reverse engineer or try to access our servers or other players\' data without authorization. Report bugs to us instead of exploiting them.'],
  ['6. Community conduct', 'Player names, kingdom and alliance names, and chat messages must not be unlawful, hateful, discriminatory, harassing, threatening, sexual, violent towards real people, spam or advertising, or impersonate others or staff. Do not share personal information of yourself or others. You remain responsible for what you post; you grant us a non-exclusive, worldwide, royalty-free licence to host, display and process this content as needed to operate the game. Other players can see public and alliance chat. You can report players and content in the game or at info@ck-labs.de.'],
  ['7. Moderation and enforcement', 'To protect players and the game we may remove or rename content, mute chat, reset or remove virtual items gained unfairly, or temporarily or permanently suspend accounts for violations of these terms, considering the severity and frequency of the violation. Where required by the EU Digital Services Act, we will inform you of the reasons for a decision affecting you, and you can contest it by replying to us at info@ck-labs.de.'],
  ['8. Intellectual property', 'CrownX, including its software, artwork, characters, names, logos, music and game design, belongs to CK-Labs or its licensors. You receive a limited, revocable, non-transferable licence to use the app for personal entertainment in accordance with these terms. You may share screenshots and videos of gameplay for non-commercial purposes as long as you do not imply endorsement by CK-Labs.'],
  ['9. Availability and changes', 'CrownX is an online game and requires an internet connection. We aim for reliable service but cannot guarantee uninterrupted availability; maintenance, updates or outages may occur. We may change, add or remove features, servers or events. We may discontinue CrownX; if we do, we will give at least 30 days\' notice in the game where reasonably possible. We will announce material changes to these terms in the game in advance; if you continue playing after they take effect, the updated terms apply, and where required we will ask for your acceptance.'],
  ['10. Ending your account', 'You can stop playing at any time and delete your account in the app settings where available or by emailing info@ck-labs.de. Deleting your account permanently removes your progress and virtual items, which cannot be restored or refunded except where required by law. We may terminate accounts for serious or repeated violations, security reasons or legal requirements.'],
  ['11. Liability', 'Nothing in these terms limits liability where this is not permitted by law, in particular for intent, gross negligence, injury to life, body or health, under the Product Liability Act, or under mandatory consumer rights. For slight negligence we are only liable for breach of essential contractual obligations (obligations whose fulfilment is essential to the proper performance of the contract and on which you may regularly rely), limited to the typical, foreseeable damage. Otherwise, liability for slight negligence is excluded.'],
  ['12. Governing law and disputes', 'These terms are governed by German law, excluding the UN Convention on Contracts for the International Sale of Goods. If you are a consumer, mandatory consumer protection provisions and courts of your country of residence remain available to you. We are neither obliged nor willing to take part in dispute resolution proceedings before a consumer arbitration board. If a provision of these terms is invalid, the remaining provisions stay in effect.'],
  ['13. Contact', 'Questions about these terms: info@ck-labs.de. Provider details are in the Impressum at ck-labs.de/impressum.'],
];

export default function CrownXTermsOfUse() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="text-xs font-medium tracking-wide text-amber-400">CrownX</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Terms of Use</h1>
          <p className="text-sm text-zinc-500">Last updated December 9, 2026</p>
          <p className="mt-2 text-sm text-zinc-500">
            See also the{' '}
            <a href="/crownx-privacy-policy" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">CrownX Privacy Policy</a>.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl space-y-1 px-4 py-12">
        {sections.map(([title, body], i) => (
          <section key={title} className="rounded-xl p-6 transition hover:bg-white/[0.03]">
            <div className="flex gap-4">
              <span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="mb-3 font-semibold text-white">{title}</h2>
                <p className="text-sm leading-relaxed text-zinc-400">{body}</p>
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
