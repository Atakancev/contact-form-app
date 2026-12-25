import { PrivacyCore } from '../legal-core';
import { profileVisibilitySections } from "../tycoonx-legal/profile-visibility-privacy";

const sections = [
  {
    title: 'Information We Process',
    body: [
      'Account and profile data such as supported sign-in identifiers, email address, display name, avatar, language, time zone, settings, your date of birth if you enter it, and account lifecycle events.',
      'Gameplay and economy data needed to operate the persistent TycoonX world, including progression, inventory, virtual currency and Diamond balances, companies, production, market activity, housing, jobs, contracts, loans, stocks, transactions, and VIP entitlement state.',
      'Purchase and entitlement data such as payment platform, product identifier, transaction identifiers, signed transaction or receipt information, purchase/activation/expiry status, refund/revocation/chargeback status, and delivery, restore, migration, or correction history. We generally do not receive your full payment-card number from platform stores or payment processors.',
      'Security and fraud data such as login/session records, IP address, device/platform information made available to the Service, app version, diagnostics, suspicious access patterns, invalid purchase validations, exploit indicators, anti-abuse signals, and moderation/security logs.',
      'Communications and community content such as public or private chats, reports, profile/company content, support tickets, contact-form submissions, bug reports, appeals, attachments, timestamps, sender/recipient identifiers, and moderation status.',
      'Usage and analytics information such as feature usage, sessions, retention, performance, interaction events, and aggregated economy/balancing metrics.',
    ],
  },
  {
    title: 'Sources of Data',
    body: [
      'We receive data directly from you when you create or use an account, play TycoonX, contact Support, submit community content, or change settings. We also receive limited information from services you choose or use with TycoonX, including supported authentication providers and Apple, Google, Xsolla, or another authorized payment provider when they send purchase, entitlement, refund, revocation, fraud, or transaction-status information.',
      'Payment providers may process payment-card, bank, billing-address, tax-location, or other payment details independently under their own privacy notices. CK-Labs generally receives the transaction and entitlement information needed to deliver and reconcile TycoonX purchases rather than the full payment instrument details.',
    ],
  },
  {
    title: 'Why We Process Information',
    body: [
      'We process information to create and secure accounts, operate and synchronize TycoonX, deliver and restore valid purchases, prevent duplicate delivery and fraud, detect cheating or exploits, investigate incidents, correct invalid game state, provide support, moderate community features, enforce the Terms and Community Standards, diagnose technical problems, improve the Service, send operational/legal notices, and comply with legal obligations. We also use AI services to moderate community content, answer support requests, power the in-game assistant, translate text on request and write in-game news, and we show optional rewarded ads.',
    ],
  },
  {
    title: 'Legal Bases',
    body: [
      'Where the GDPR or similar law applies, we rely on the legal basis appropriate to the specific processing: performance of a contract for gameplay, account access, purchase delivery and support; legitimate interests for security, anti-fraud, game integrity, diagnostics, proportionate community moderation and legal defense where those interests are not overridden; legal obligations for required recordkeeping and authority requests; and consent where the law requires it for optional processing, such as personalised advertising and storing or reading information on your device for advertising where Section 25 of the German TDDDG or similar ePrivacy rules require consent.',
      'Merely using TycoonX is not treated as consent to processing that legally requires consent. Where consent is required, we ask for it separately and it can be withdrawn for future processing.',
    ],
  },
  {
    title: 'Data Needed to Provide TycoonX',
    body: [
      'Some information is necessary to perform the TycoonX contract or process a purchase. For example, an account identifier is needed to maintain persistent game state, and valid transaction or entitlement information is needed to deliver, restore, refund, revoke, or reconcile paid content correctly. If required information is not provided or cannot be verified, we may be unable to create or authenticate an account, deliver a purchase, restore an entitlement, or provide the affected feature.',
      'Optional information or processing that is not necessary for the core Service is handled separately where required, including consent controls where applicable.',
    ],
  },
  {
    title: 'How We Share Information',
    body: [
      'We do not sell personal data. We may share only what is reasonably necessary with service providers supporting hosting, databases, authentication, storage, analytics, diagnostics, moderation, communications, notifications or security; platform/payment partners such as Apple, Google, Xsolla or other authorized providers for purchase validation, restoration, refunds, revocations, fraud and disputes; other players where you intentionally use public/social game features; authorities where legally required; and parties involved in a lawful business transfer.',
      'Apple, Google, Xsolla, banks, card networks, or other payment participants may act as independent controllers for parts of their own payment, fraud, tax, account, or platform processing. Their own privacy notices and legal obligations apply to that independent processing. TycoonX currently uses infrastructure such as Supabase for parts of its backend, and service providers are subject to applicable contractual and legal safeguards.',
      'Where platform rules require it, third parties with whom CK-Labs shares user data must provide the same or an equivalent level of protection for the data they receive from CK-Labs as described in this Policy and required by the applicable platform rules.',
      "Third-party AI services are not exempt from these rules. The AI services TycoonX uses, and the data they receive, are described in the AI Services section below.",
    ],
  },
  {
    title: 'AI Services',
    body: [
      "TycoonX uses third-party AI services for the features below. When a feature runs, we send the provider the text or image it needs and the minimum context it needs, such as a player ID or display name, the language, and the game records relevant to the request. We do not send your email address, password or payment details to AI providers.",
      "Community moderation (OpenAI): chat messages, display names, profile text, books, letters, posts, artwork and reports you send or publish are checked for spam, scams, harassment, hate speech, sexual content, violence and other content prohibited by the Terms and Community Standards.",
      "Support Center (OpenAI): your ticket messages and attachments, and the account and game records needed to answer the question, are used to draft or send replies from the TycoonX AI and to prepare cases for staff.",
      "In-game assistant (OpenAI): the questions you ask the assistant and the game information needed to answer them.",
      "Translation (OpenAI, Google Gemini, DeepL, and OpenRouter as a routing service for these models): the text you ask TycoonX to translate. A request may be sent to more than one of these providers so the fastest answer can be used.",
      "In-game news and events (OpenAI): public chat messages, public posts, display names and public game activity are used to write in-game news issues and to help judge event entries. News issues can mention display names and quote public messages.",
      "Role applications (OpenAI): your answers in the AI interview when you apply for a community role.",
      "Replies from the TycoonX AI in the Support Center, answers from the in-game assistant, and in-game news issues are generated by AI.",
      "We use these providers' business API services. Under those terms the providers process the data on our behalf, may not use it to train their models, and may keep it only for a limited period for abuse monitoring or as required by law. The providers may process the data in the United States.",
      "We rely on performance of the contract for features you use on request (translation, the assistant and support) and on our legitimate interests for moderation, safety and in-game news. Moderation is a condition of using community features; translation and the assistant are optional. You can object to processing based on legitimate interests.",
      "AI results can automatically hide, hold or archive individual pieces of content. Account restrictions and bans, court and officer rulings, and refund or compensation decisions are not made by AI alone. If you think content was removed by mistake, contact TycoonX Support or use the in-app appeal, and a person will review it.",
      "Before you first use a feature that sends your content to an AI service, TycoonX explains this and asks you to allow it. If you do not allow it, the game keeps working, but features that need these checks (such as chat, posts, artwork, books, letters, translation and the assistant) stay off until you allow them. You can change this at any time under Profile → AI safety checks. This choice controls whether you use these features; for the processing itself we rely on the legal bases described here.",
    ],
  },
  {
    title: 'Advertising',
    body: [
      "TycoonX shows optional rewarded ads, for example when you choose to watch an ad to receive energy. Ads are shown only when you choose to watch one. We use Google AdMob (Google Ireland Limited in the EEA and Switzerland, Google LLC elsewhere), which acts as an independent controller for its own advertising processing under the Google Privacy Policy.",
      "When an ad is requested, Google may receive your IP address, device type, operating system, app version, language, approximate location derived from the IP address, ad requests, impressions, clicks, completed views and reward events, your consent choices, and the device advertising identifier (IDFA on iOS, Advertising ID on Android) where your settings and choices allow it.",
      "In the EEA, the United Kingdom and Switzerland, TycoonX shows Google's consent message before any ad is requested. Ads are personalised only if you agree. If you do not agree, Google may show non-personalised or limited ads, which still use device and technical data to deliver ads, limit how often an ad is shown, prevent fraud and measure performance. On iOS, your advertising identifier is used only if you allow tracking in Apple's tracking prompt. If you told us you are under 16, TycoonX requests only non-personalised ads suitable for teens, does not show Apple's tracking prompt and does not offer the option to watch an ad for energy.",
      "You can change your choice at any time in TycoonX under Profile, Ad privacy choices (where shown for your region), on iOS under Settings, Privacy & Security, Tracking, and on Android under Settings, Privacy, Ads. Withdrawing consent does not affect earlier processing. Declining personalised ads does not remove the option to watch rewarded ads. If you do not give the consent Google needs to show any ad, TycoonX does not offer the option to watch an ad for energy. You can still get energy in other ways.",
    ],
  },
  {
    title: 'Public and Private Community Content',
    body: [
      'Content you intentionally make public in TycoonX may be displayed to other users as part of the Service. Where the TycoonX Terms and Community Standards permit public user-generated content to be featured for TycoonX community or promotional purposes, CK-Labs will use an appropriate legal basis and respect the context in which it was shared, applicable settings, third-party rights, and mandatory law. If consent is required for a particular promotional use, CK-Labs will request it separately.',
      'Private direct messages, private support communications, and non-public reports are processed as needed to provide, secure, moderate, support, investigate, or legally protect the Service. They are not made public or used for public promotional purposes merely because CK-Labs must process them for those operational purposes.',
      'Moderation or legal-review access to private communications is limited to circumstances where the processing is reasonably necessary and lawful, for example responding to a report, protecting users, investigating abuse or fraud, complying with law, or establishing or defending legal claims.',
    ],
  },
  {
    title: 'International Transfers',
    body: [
      'TycoonX and some providers may process information outside your country of residence. Where the GDPR or similar transfer restrictions apply, we use an appropriate legal transfer mechanism where required, such as an adequacy decision, Standard Contractual Clauses, or another recognized safeguard. International transfers are not based merely on a statement that use of TycoonX equals consent. This includes the AI and advertising providers described above, which may process data in the United States; for these transfers we rely on the EU-U.S. Data Privacy Framework where the provider is certified under it, and otherwise on Standard Contractual Clauses.',
      'Where applicable law gives you a right to information about the safeguards used for an international transfer, you may contact TycoonX Support to request further information or an available copy of the relevant safeguards, subject to lawful redactions and third-party confidentiality requirements.',
    ],
  },
  {
    title: 'Data Retention',
    body: [
      'We keep personal data only for as long as reasonably necessary for its purpose and for additional periods required or permitted by law. Active account/game data may be retained while the account is active; support records for reasonable follow-up and dispute periods; purchase, refund, entitlement, restore, accounting and tax records for legally required, contract-performance, fraud-prevention, or dispute-related periods; and security, anti-fraud, exploit, moderation and audit records for a reasonable period needed to protect the Service, investigate incidents or defend claims.',
      'Private communications are not retained indefinitely merely because they were once reviewed for moderation. Any longer retention must have a separate lawful need such as an active dispute, safety investigation, legal claim, or legal obligation. Backups may remain for a limited backup lifecycle before deletion or overwrite. Anonymized or genuinely aggregated data may be retained where it no longer identifies a person. AI providers keep request data only for the limited period allowed under their business API terms, usually for abuse monitoring, unless law requires longer.',
    ],
  },
  {
    title: 'Your Privacy Rights',
    body: [
      'Depending on applicable law, you may have rights to access, correct, delete, restrict, object, receive certain data in a portable format, withdraw consent where processing is consent-based, and lodge a complaint with a competent data-protection authority.',
      'You can request account deletion through TycoonX where available or contact TycoonX Support. We may need to verify your identity. Certain records may still be retained where required or permitted for legal, tax, accounting, contract-performance, fraud-prevention, security, dispute-resolution, entitlement-restoration, or legal-claims purposes.',
    ],
  },
  {
    title: 'Account Deletion and Paid Entitlements',
    body: [
      'Deleting your TycoonX account is separate from requesting a payment refund. Account deletion may permanently remove account-linked gameplay progress, Diamonds, consumable value, inventory, social data, and other profile state. It does not automatically create a right to cash redemption or a refund.',
      'Deleting the TycoonX account does not necessarily erase or invalidate a separate Apple, Google, Xsolla, or other payment-provider transaction record. Where a valid Lifetime VIP or other non-consumable/restorable entitlement remains associated with the purchaser under platform rules, provider records, the contract, or mandatory law, CK-Labs may retain the minimum transaction and entitlement evidence reasonably necessary to verify and restore that entitlement.',
      'A later restore may require reasonable proof that the same purchaser controls the relevant platform or payment account. Restoring a paid entitlement does not recreate deleted gameplay progress, consumed Diamonds, inventory, history, or transferred assets unless applicable law requires otherwise. Refund rights remain governed by the payment provider process and mandatory law.',
    ],
  },
  {
    title: 'Children and Age-Related Controls',
    body: [
      'TycoonX is not directed to children below the minimum age permitted for independent use in the user’s jurisdiction. Where parental consent is legally required, the Service should not be used without the required authorization. If we learn that personal data was collected from a child in circumstances that do not satisfy applicable law, we may restrict the account and delete information as required.',
      'CK-Labs may process limited age, age-range, parental-authorization, or platform age-control information where reasonably necessary to comply with law, apply age-appropriate social-feature restrictions, satisfy App Store or Google Play requirements, or protect minors. TycoonX may restrict or disable community features for certain age groups even where the underlying game remains available.',
      "If you enter your date of birth, we use it to apply age rules: players under 13 cannot use TycoonX, and for players under 16 we turn off personalised ads and the advertising tracking prompt. You choose whether other players can see your age. AI moderation of community content is based on our legitimate interests in keeping the community safe (section 3) for all players, including players under 16; it does not depend on a minor's consent.",
    ],
  },
  {
    title: 'Security',
    body: [
      'We use technical and organizational measures designed to protect TycoonX data, such as access controls, authentication controls, encrypted network transport where applicable, monitoring, rate limiting, purchase validation, audit logging, backups, and other safeguards appropriate to the Service.',
      'No online service can guarantee absolute security. If you believe your account has been compromised or discover a security vulnerability, contact TycoonX Support promptly. This does not reduce CK-Labs obligations for security measures required by applicable law.',
    ],
  },
  {
    title: 'Automated Security and Moderation',
    body: [
      'TycoonX may use automated rules, signals, or systems to identify suspicious activity, spam, fraud, abusive content, exploit patterns, invalid purchases, or other conduct that may threaten users or the Service. Automated signals may lead to review, temporary restrictions, moderation, or investigation. Community content is also checked by AI moderation as described in the AI Services section.',
      'Where applicable law restricts solely automated decisions that produce legal or similarly significant effects, CK-Labs will apply the required safeguards, including human involvement or review where the law requires it. Rights concerning such decisions remain unaffected.',
      "If an automated rule restricts or bans your account, for example because of suspected multiple accounts, you can contact TycoonX Support to have a person review the decision, explain your side and contest it.",
    ],
  },
  {
    title: 'Third-Party Links and Services',
    body: [
      'TycoonX may link to or interoperate with third-party services. Those third parties may process information under their own privacy policies. CK-Labs is not responsible for independent third-party privacy practices except to the extent applicable law makes CK-Labs responsible.',
    ],
  },
  {
    title: 'Changes to This Policy',
    body: [
      'We may update this Policy to reflect changes to TycoonX, data practices, providers, security measures, community features, or legal requirements. We will update the Last updated date and provide additional notice where required. If a change requires consent, we will request that consent rather than treating continued use alone as consent.',
    ],
  },
  profileVisibilitySections.en,
];

export default function TycoonXPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">TycoonX · CK-Labs</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Privacy Policy</h1>
          <p className="text-zinc-500 text-sm">Last updated December 25, 2026</p>
          <p className="text-zinc-400 text-sm leading-relaxed mt-6">
            This Privacy Policy explains how Atakan Cevik, trading as CK-Labs and operating TycoonX, processes personal data when you use the TycoonX mobile or web applications, websites, support services, community features, and related online services.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12 space-y-2">
        {sections.map((section, i) => (
          <section key={section.title} className="rounded-xl p-6 hover:bg-white/[0.03] transition">
            <div className="flex gap-4">
              <span className="text-xs text-zinc-600 font-mono mt-1 w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-white font-semibold mb-3">{section.title}</h2>
                <div className="space-y-3 text-zinc-400 text-sm leading-relaxed">
                  {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </div>
            </div>
          </section>
        ))}

        <PrivacyCore lang="en" automated="Automated rules can restrict or ban an account, as described above. You can contact us, explain your side, contest the decision and have a person review it (Art. 22 GDPR)." />

        <section className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">Controller & contact</h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-3">
            For the personal-data processing described in this Privacy Policy, the controller is <strong className="text-zinc-200">Atakan Cevik, trading as CK-Labs</strong>, Prämonstratenserstraße 80, 51069 Köln, Germany.
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">
            For privacy requests, account deletion, security reports, purchase-related privacy questions, moderation-data questions, economy-integrity investigation questions, or other data-protection concerns, use TycoonX Support or email us. Apple, Google, Xsolla, and other providers may separately act as independent controllers for their own processing where described in this Policy.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="/tyconx-support" className="inline-flex bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">TycoonX Support</a>
            <a href="mailto:cevikdev@gmail.com" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">cevikdev@gmail.com</a>
            <a href="/tycoonx-impressum" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Impressum / Legal Notice</a>
            <a href="/tyconx-terms-of-service" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Terms of Service</a>
            <a href="/tycoonx-community-standards" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Community Standards</a>
          </div>
        </section>
      </div>
    </main>
  );
}
