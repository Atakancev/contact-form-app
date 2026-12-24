import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "IslandX Privacy Policy | CK Labs",
  description: "How IslandX (formerly ChatCity) uses and protects your data: account, profile, chat, AI features, fair play checks, purchases, retention and deletion.",
};

// The same text as the English privacy policy in the app: change both together.
const sections = [
  {
    title: "Who operates IslandX",
    paragraphs: [
      "CK Labs operates IslandX. For privacy questions, access, correction or deletion requests, contact info@ck-labs.de. You can also delete your account directly in Profile → Account & privacy.",
    ],
  },
  {
    title: "Data used by the app",
    paragraphs: [
      "Account data includes your email address, authentication identifiers and login information. Your profile includes a display name, chosen character and optional profile photo. Age is stored privately. Your selected gender can appear on your public profile; choosing Prefer not to say keeps it hidden.",
      "We process room activity and position within the virtual city, chat messages, friendships, private messages, gifts, diamond balances, room rentals, photos, support tickets, feature requests, votes, safety reports and block/mute preferences to provide these features.",
      "Technical information such as IP addresses, request times and service logs may be processed by the hosting services for delivery, security and troubleshooting. Virtual city position is game activity, not your device’s GPS location.",
      "Support tickets, feature requests and bug reports also include the topic you choose, the type of device you play on, your app language and any screenshots you attach.",
      "When you play an expedition, we turn a random ID that the app creates on your device, and your network address, into scrambled codes (hashes). We use these codes only to recognise when one person plays with several accounts, so that rewards and levels stay fair. We do not store the ID or the network address itself for this, and we delete the codes after 30 days.",
      "When you buy diamonds, Apple or Google processes the payment. We never receive your card details. The app gives the store your account’s random ID so that the diamonds reach the right account. We receive and store the product, transaction number, time and refund status, linked to your account.",
    ],
  },
  {
    title: "What other users can see",
    paragraphs: [
      "Your display name, character, profile photo and selected gender are visible to other users. Gender is hidden when you choose Prefer not to say.",
      "Room chats are visible to people with access to that room. Shared city photos and feature requests can be visible to other signed-in users. Feature requests show their creator and aggregate votes; other voters’ identities are not shown by the voting interface. Private messages are visible to their participants.",
      "Support tickets, follow-up messages and private profile details are not part of the public feature board.",
      "Bug reports are public like feature requests: once checked, their title, text and attached screenshots can be visible to other signed-in users together with your name and profile photo. Screenshots attached to a feature request can be visible too. Screenshots in support tickets and follow-up messages stay between you and our team. Remove personal information from a screenshot before you attach it.",
    ],
  },
  {
    title: "Why data is processed",
    paragraphs: [
      "We use account and activity data to provide the service you request, deliver messages and game features, respond to support requests, and keep the community safe. Where applicable, processing relies on providing the requested service, legitimate interests in security and service operation, consent for optional activities, or legal obligations. You may stop optional activities, change your profile or request deletion. Device photo access is used when you choose to upload a photo.",
    ],
  },
  {
    title: "Service providers and AI features",
    paragraphs: [
      "Supabase provides authentication, database and photo storage services; Cloudflare R2 stores uploaded profile photos; server hosting delivers realtime room activity.",
      "Translation and AI resident features may send the relevant conversation text and context to configured AI providers, including Google Gemini, OpenAI or OpenRouter and its selected model provider. Do not include passwords or sensitive personal information in chat or translation requests. These services may process information outside your country under their own applicable service terms and data protection arrangements.",
      "Our support helper is an AI. When you send a support ticket, feature request, bug report or follow-up message, its text and screenshots are sent to OpenAI to answer you, ask short questions, summarize the request for our team and check public posts against the Community Rules. Related account information is included: your diamond balance, private room rental, chat pauses, avatar order status and recent game notifications. Do not include passwords or sensitive personal information there either. You can ask for a person at any time; new messages in that request are then no longer sent to the AI.",
    ],
  },
  {
    title: "Retention and account deletion",
    paragraphs: [
      "Account-linked data is kept while needed to operate your account and the features you use. Delete account in your profile permanently removes the account, associated messages, uploaded photos, owned game data, requests and votes from the app’s active systems.",
      "Backups, delivery caches and service logs may persist according to the hosting providers’ retention settings and are not a way to restore your deleted account. Records that must be retained under applicable law may be retained for that purpose. Copies that others independently saved cannot be removed from their devices by account deletion.",
      "If you delete your account, we remove the link between your account and your diamond purchases but keep the purchase record, so that a purchase cannot be used twice.",
    ],
  },
  {
    title: "Your controls and rights",
    paragraphs: [
      "You can change your public profile, choose what you share, block or mute users, report content, and delete your account. Contact info@ck-labs.de to request access, correction, portability, restriction or objection where these rights apply. You may withdraw consent for an optional activity without affecting processing that already occurred. You may complain to your local data protection authority.",
    ],
  },
  {
    title: "Age and safety",
    paragraphs: [
      "IslandX is intended for users aged 13 or older, subject to a higher minimum age or parental consent requirement where local law requires it. Do not share personal contact details, identity documents or financial information. Parents or guardians can contact info@ck-labs.de about an underage account.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update this policy when the app or its data handling changes. The current policy is available in the app. Contact CK Labs at info@ck-labs.de for questions.",
    ],
  },
];

export default function ChatCityPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">IslandX</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Privacy Policy</h1>
          <p className="text-zinc-500 text-sm">Last updated December 25, 2026</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-1">
        <p className="text-zinc-400 text-sm leading-relaxed px-6 mb-6">
          This Privacy Policy explains how IslandX (formerly ChatCity) handles information when you use the app.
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

        <div className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">Contact</h2>
          <p className="text-zinc-400 text-sm mb-4">For privacy questions, account requests, or support, contact CK Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">
            info@ck-labs.de
          </a>
        </div>

        <div className="flex flex-wrap gap-4 px-6 pt-8 text-sm">
          <a href="/chatcity-terms-of-use" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Terms of Use</a>
          <a href="/chatcity-support" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">IslandX Support</a>
          <a href="/" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Contact form</a>
        </div>
      </div>
    </main>
  );
}
