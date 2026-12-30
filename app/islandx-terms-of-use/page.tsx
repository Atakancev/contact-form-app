import type { Metadata } from 'next';
import { TermsSupplement } from '../legal-core';

export const metadata: Metadata = {
  title: "IslandX Terms of Use | CK Labs",
  description: "Terms of Use for IslandX: accounts, Community Rules, your content, diamonds and refunds, moderation, AI features, liability and law.",
};

// The same text as the English terms of use in the app: change both together.
const sections = [
  {
    title: "Using IslandX",
    paragraphs: [
      "These terms govern IslandX, operated by CK Labs. By checking the onboarding agreement and tapping Accept & enter, you agree to these terms and the Community Rules and acknowledge the Privacy Policy. Read the Privacy Policy for information about personal data. Contact info@ck-labs.de for support.",
      "CK Labs is the business name of Atakan Çevik, Prämonstratenserstraße 80, 51069 Köln, Germany.",
    ],
  },
  {
    title: "Accounts and eligibility",
    paragraphs: [
      "You must be at least 16 and meet any higher minimum age that applies in your location. Provide accurate account information, keep login credentials secret and use your own account. Do not impersonate another person or evade a suspension. You are responsible for activity you authorize through your account.",
    ],
  },
  {
    title: "Community Rules",
    paragraphs: [
      "Be respectful. Harassment, threats, bullying, hate speech, sexual or exploitative content, scams, spam, impersonation and unlawful content are prohibited. Do not share someone’s private information, passwords, payment details or identity documents. Do not ask other users for money or pressure them to contact you elsewhere.",
      "These rules apply to names, profile photos, messages, shared photos, support submissions and feature requests.",
    ],
  },
  {
    title: "Your content",
    paragraphs: [
      "You retain rights you have in content you submit. Submit only content you have permission to use. You allow CK Labs and its service providers to store, process and display that content as needed to deliver the features you choose and moderate the service.",
      "Public features may show your display name and photo with your content. This permission does not transfer ownership of your content.",
      "You are responsible for what you post. If you culpably violate other people’s rights and they make claims against us because of it, you must compensate us for the resulting damage as provided by law.",
    ],
  },
  {
    title: "Moderation and reporting",
    paragraphs: [
      "Use the in-app report, block and mute controls if content or another user causes concern. You may also contact info@ck-labs.de.",
      "CK Labs may remove content, restrict features, suspend or terminate accounts that violate these terms or applicable law. Contact support if you believe a moderation decision was incorrect.",
      "Moderation does not guarantee every message or user is safe.",
      "Automatic checks can also hide, replace or remove content and pause your chat. Where the law requires it, we tell you why. If you disagree, write to us and a person will review the decision.",
    ],
  },
  {
    title: "Virtual items and payments",
    paragraphs: [
      "Diamonds, gifts and room rentals are virtual app features, not currency or investments, and have no promised cash redemption value.",
      "Prices, durations and any payment conditions must be shown before a transaction. Store billing, refunds and cancellation rules apply to purchases through Apple or Google, together with applicable consumer rights.",
      "Deleting an account does not itself cancel a store subscription or request a refund; manage any subscription with the store.",
      "If the store refunds a purchase, we take the diamonds back. If you have already spent them, the missing amount is deducted from diamonds you receive later.",
      "You receive a personal right to use diamonds and other virtual items in the app; you do not own them. Diamonds are delivered immediately. By buying them you ask for this and accept that, where the law allows, your right of withdrawal ends once they are delivered. We may remove diamonds and items gained through cheating, bugs or fraud. Your legal rights if something you bought does not work are unaffected.",
      "You can also buy VIP through Apple or Google. A subscription renews for the same period at the price shown until you cancel it in your store account, at least 24 hours before the period ends. After you cancel, VIP stays until the paid time is over. A VIP pass ends by itself. If the store refunds VIP, we take back the time that is left.",
    ],
  },
  {
    title: "Feature requests and AI",
    paragraphs: [
      "Votes help the team understand interest and do not promise that a feature will be implemented. Translations and AI resident responses can be inaccurate or inappropriate; do not rely on them for professional advice or share sensitive information with them.",
    ],
  },
  {
    title: "Availability and fair use",
    paragraphs: [
      "Features can change or be unavailable during maintenance or technical problems. Do not exploit bugs, automate abuse, attempt unauthorized access or interfere with other users or the service. Nothing in these terms excludes mandatory consumer rights or liabilities that cannot lawfully be excluded.",
      "Cheats, bots, modified apps, several accounts used to gain extra rewards, and buying or selling accounts or diamonds outside the app are not allowed. We do not promise that IslandX is always available or free of errors.",
    ],
  },
  {
    title: "Leaving the service",
    paragraphs: [
      "You can sign out at any time or permanently delete your account from Profile → Account & privacy. Deletion removes associated content and owned app data from active systems and cannot be undone. See the Privacy Policy for retention details.",
      "We may end your access with 30 days’ notice, or immediately if you seriously or repeatedly break these terms. If we close IslandX, we announce it in the app at least 30 days before, where reasonably possible.",
    ],
  },
  {
    title: "Updates and contact",
    paragraphs: [
      "The current terms are available in the app. Material changes should be communicated before they apply where required. Questions and complaints can be sent to CK Labs at info@ck-labs.de.",
      "If we change these terms in an important way, we tell you in the app and ask for your agreement where the law requires it. If one part of these terms is invalid, the rest still applies.",
    ],
  },
  {
    title: "Liability",
    paragraphs: [
      "We are fully liable for intent and gross negligence, for injury to life, body or health, under product liability law, and wherever the law does not allow a limit. For slight negligence we are liable only if we breach an essential duty, meaning a duty that makes the contract possible in the first place and on which you may rely. In that case our liability is limited to the damage that is typical and foreseeable. Otherwise our liability for slight negligence is excluded. We are not responsible for what other users say or do, or for deals you make with them, unless the law makes us responsible.",
    ],
  },
  {
    title: "Law and disputes",
    paragraphs: [
      "German law applies, without the UN Convention on Contracts for the International Sale of Goods. If you are a consumer, the mandatory consumer protection of the country where you live still applies, and you can use the courts there. We are neither willing nor obliged to take part in dispute resolution before a consumer arbitration board.",
    ],
  },
];

export default function IslandXTermsOfUse() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">IslandX</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Terms of Use</h1>
          <p className="text-zinc-500 text-sm">Last updated December 30, 2026</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-1">
        <p className="text-zinc-400 text-sm leading-relaxed px-6 mb-6">
          These are the terms for using IslandX.
        </p>

        {sections.map((section, index) => (
          <div key={section.title} className="group rounded-xl p-6 hover:bg-white/[0.03] transition">
            <div className="flex gap-4">
              <span className="text-xs text-zinc-600 font-mono mt-1 w-5 shrink-0">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-white font-semibold mb-3">{section.title}</h2>
                <div className="text-zinc-400 text-sm leading-relaxed space-y-3">
                  {section.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Only what the app text above does not cover, so that no rule appears twice. */}
        <TermsSupplement
          cfg={{
            app: 'IslandX', lang: 'en', updated: '', privacy: '/islandx-privacy-policy', age: '',
            about: 'IslandX is an online community and game with rooms, chat and virtual items.',
            ios: true, community: true, purchases: { items: 'diamonds and other digital content shown in the app' },
          }}
          only={['Purchases and right of withdrawal', 'Reports, moderation and complaints', 'Apple App Store']}
        />

        <div className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">Contact</h2>
          <p className="text-zinc-400 text-sm mb-4">For questions about these terms or support, contact CK Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">
            info@ck-labs.de
          </a>
        </div>

        <div className="flex flex-wrap gap-4 px-6 pt-8 text-sm">
          <a href="/islandx-privacy-policy" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Privacy Policy</a>
          <a href="/islandx-child-safety" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Child Safety</a>
          <a href="/impressum" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Impressum</a>
          <a href="/islandx-support" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">IslandX Support</a>
          <a href="/" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Contact form</a>
        </div>
      </div>
    </main>
  );
}
