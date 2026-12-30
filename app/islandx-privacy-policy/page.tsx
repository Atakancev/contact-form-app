import type { Metadata } from 'next';
import { PrivacyCore } from '../legal-core';

export const metadata: Metadata = {
  title: "IslandX Privacy Policy | CK Labs",
  description: "How IslandX uses and protects your data: account, profile, chat, AI features, fair play checks, purchases, retention and deletion.",
};

// The same text as the English privacy policy in the app: change both together.
const sections = [
  {
    title: "Who operates IslandX",
    paragraphs: [
      "CK Labs operates IslandX. For privacy questions, access, correction or deletion requests, contact info@ck-labs.de. You can also delete your account directly in Profile → Account & privacy.",
      "CK Labs is the business name of Atakan Çevik, Prämonstratenserstraße 80, 51069 Köln, Germany, and is responsible for your data.",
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
      "If you look around without an account, we create a temporary visitor account and delete it after about 14 days. The app stores your sign-in and settings on your device so that it works.",
      "When you join, we ask for your month and year of birth. We only save your age. We also save which version of our rules you agreed to and when.",
      "If the app runs into an error, it sends us an anonymous report: the error, the place in the code, the app version and whether it is iPhone, Android or web. It contains no account or device identifier and is deleted 90 days after the error last occurred.",
      "We count on which days and for how many minutes you play, and when you first reach places such as a room or a shop. This is linked to your account. We use it only to improve the game, never for advertising. We delete play time after 400 days and the rest with your account. The legal basis is our legitimate interest (Art. 6(1)(f) GDPR). You can object at any time.",
    ],
  },
  {
    title: "What other users can see",
    paragraphs: [
      "Your display name, character, profile photo and selected gender are visible to other users. Gender is hidden when you choose Prefer not to say.",
      "Room chats are visible to people with access to that room. Shared city photos and feature requests can be visible to other signed-in users. Feature requests show their creator and aggregate votes; other voters’ identities are not shown by the voting interface. Private messages are visible to their participants.",
      "Support tickets, follow-up messages and private profile details are not part of the public feature board.",
      "Bug reports are public like feature requests: once checked, their title, text and attached screenshots can be visible to other signed-in users together with your name and profile photo. Screenshots attached to a feature request can be visible too. Screenshots in support tickets and follow-up messages stay between you and our team. Remove personal information from a screenshot before you attach it.",
      "The city news in the app is written by an AI. Its daily gossip story can mention your display name and what you wrote in public rooms. Published stories stay in the app; you can ask us to remove your name.",
    ],
  },
  {
    title: "Why data is processed",
    paragraphs: [
      "We use account and activity data to provide the service you request, deliver messages and game features, respond to support requests, and keep the community safe. Where applicable, processing relies on providing the requested service, legitimate interests in security and service operation, consent for optional activities, or legal obligations. You may stop optional activities, change your profile or request deletion. Device photo access is used when you choose to upload a photo.",
      "In the EU, the legal bases are: our contract with you for your account, the game, chat and purchases (Art. 6(1)(b) GDPR); our legitimate interests in safety, moderation, fair play and the city news (Art. 6(1)(f)); legal duties such as tax records (Art. 6(1)(c)); and your consent for optional features (Art. 6(1)(a)).",
    ],
  },
  {
    title: "Service providers and AI features",
    paragraphs: [
      "Supabase provides authentication, database and photo storage services; Cloudflare R2 stores uploaded profile photos; server hosting delivers realtime room activity.",
      "Translation and AI resident features may send the relevant conversation text and context to configured AI providers, including Google Gemini, OpenAI or OpenRouter and its selected model provider. Do not include passwords or sensitive personal information in chat or translation requests. These services may process information outside your country under their own applicable service terms and data protection arrangements.",
      "Our support helper is an AI. When you send a support ticket, feature request, bug report or follow-up message, its text and screenshots are sent to OpenAI to answer you, ask short questions, summarize the request for our team and check public posts against the Community Rules. Related account information is included: your diamond balance, private room rental, chat pauses, avatar order status and recent game notifications. Do not include passwords or sensitive personal information there either. You can ask for a person at any time; new messages in that request are then no longer sent to the AI.",
      "To keep the city safe, room and expedition chat, nicknames, profile photos, photo captions and comments are sent to OpenAI and checked automatically. Content can then be hidden, replaced or removed, and chat can be paused. You can ask us for a review by a person. Recent public room chat with display names is also sent to OpenAI to write the city news. Hetzner runs our realtime server. Apple and Google handle purchases under their own responsibility. RevenueCat manages diamond and VIP purchases for us: it receives your account’s random ID, basic device details and the purchase data, and reports payments, renewals and refunds to us. When data is processed outside the EU, we rely on the safeguards the law provides, such as the EU-U.S. Data Privacy Framework or standard contractual clauses. We do not sell your data, show third-party ads or track you across other apps.",
      "Photos you share in the city feed are checked in the same way. We ask for your agreement to the AI features when you join. If you no longer agree, you can delete your account at any time.",
      "Plunk delivers our account emails, such as the code for a new password. For this it receives your email address and the content of the email.",
      "If you allow notifications, we store a push address for your phone, together with its type and language, linked to your account. Google Firebase delivers the notifications, on iPhone through Apple. They only say that something new has arrived and contain no names or message text. You can turn them off in your phone’s settings at any time. The address is deleted with your account.",
      "If you sign in with Google or Apple, that service tells us who you are: it sends us an ID and your email address, and Google also sends your name and profile picture. With Apple you can hide your email address.",
    ],
  },
  {
    title: "Retention and account deletion",
    paragraphs: [
      "Account-linked data is kept while needed to operate your account and the features you use. Delete account in your profile permanently removes the account, associated messages, uploaded photos, owned game data, requests and votes from the app’s active systems.",
      "Backups, delivery caches and service logs may persist according to the hosting providers’ retention settings and are not a way to restore your deleted account. Records that must be retained under applicable law may be retained for that purpose. Copies that others independently saved cannot be removed from their devices by account deletion.",
      "If you delete your account, we remove the link between your account and your diamond purchases but keep the purchase record, so that a purchase cannot be used twice.",
      "We keep purchase records as long as tax and commercial law requires. Copies of removed content and reports are kept so that we can handle complaints and repeated violations, and are deleted with your account.",
    ],
  },
  {
    title: "Your controls and rights",
    paragraphs: [
      "You can change your public profile, choose what you share, block or mute users, report content, and delete your account. Contact info@ck-labs.de to request access, correction, portability, restriction or objection where these rights apply. You may withdraw consent for an optional activity without affecting processing that already occurred. You may complain to your local data protection authority.",
      "You can object at any time to processing based on our legitimate interests. The data protection authority responsible for us is the LDI NRW in Düsseldorf, Germany.",
    ],
  },
  {
    title: "Age and safety",
    paragraphs: [
      "IslandX is for people aged 16 or older. A higher minimum age applies where local law requires it. Do not share personal contact details, identity documents or financial information. Parents or guardians can contact info@ck-labs.de about an underage account.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update this policy when the app or its data handling changes. The current policy is available in the app. Contact CK Labs at info@ck-labs.de for questions.",
    ],
  },
];

export default function IslandXPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">IslandX</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Privacy Policy</h1>
          <p className="text-zinc-500 text-sm">Last updated December 30, 2026</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-1">
        <p className="text-zinc-400 text-sm leading-relaxed px-6 mb-6">
          This Privacy Policy explains how IslandX handles information when you use the app.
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

        <PrivacyCore
          lang="en"
          automated="Automatic checks can hide or remove content and pause your chat, as described above. You can contact us, explain your side, contest the decision and have a person review it."
        />

        <div className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">Contact</h2>
          <p className="text-zinc-400 text-sm mb-4">For privacy questions, account requests, or support, contact CK Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">
            info@ck-labs.de
          </a>
        </div>

        <div className="flex flex-wrap gap-4 px-6 pt-8 text-sm">
          <a href="/islandx-terms-of-use" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Terms of Use</a>
          <a href="/islandx-child-safety" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Child Safety</a>
          <a href="/impressum" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Impressum</a>
          <a href="/islandx-support" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">IslandX Support</a>
          <a href="/" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Contact form</a>
        </div>
      </div>
    </main>
  );
}
