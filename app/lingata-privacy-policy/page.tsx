import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Lingata Privacy Policy | CK Labs",
  description: "How Lingata processes the text you enter for translation, what information is used, and how to contact CK Labs about privacy.",
};

const sections = [
  {
    title: 'Information You Provide',
    content: 'When you use Lingata, you may enter words, phrases, or other text for translation. You may also provide information when you contact support, such as your name, email address, and the contents of your message.',
  },
  {
    title: 'Translation Processing',
    content: 'Text you submit for translation is processed to provide the translation you request. Depending on the translation feature and provider configured in the app, that text may be transmitted to a third-party translation service. The provider may process technical request data under its own privacy terms. Avoid submitting passwords, financial details, health information, or other sensitive personal information for translation.',
  },
  {
    title: 'How Information Is Used',
    content: 'Information is used to provide translation features, respond to support requests, maintain and secure the app, and address misuse or technical problems. We do not use translation text to identify you unless you include identifying information in that text.',
  },
  {
    title: 'Storage and Retention',
    content: 'Translation history and preferences may be stored on your device to support app features. Support messages are handled by our support systems and retained as needed to respond, maintain service records, and meet legal obligations. Third-party providers determine their own retention practices for information they process.',
  },
  {
    title: 'Sharing and Service Providers',
    content: 'We share information with service providers only as needed to operate the app, deliver requested translations, protect the service, or respond to you. We do not sell your personal information. Providers may process information according to their own terms and privacy notices.',
  },
  {
    title: 'Your Choices and Privacy Requests',
    content: 'You can choose what text to submit and can remove locally stored app data by clearing the app data or uninstalling the app, subject to your device backup settings. You may contact us to ask about access, correction, or deletion of information associated with a support request. We may need to verify your identity before responding.',
  },
  {
    title: "Children's Privacy",
    content: 'Lingata is not directed to children under 13. If you believe a child has provided personal information through the app or support form, contact us so we can review the request.',
  },
  {
    title: 'Changes to This Policy',
    content: 'We may update this policy as the app and its services change. The current version and its effective date will be published on this page.',
  },
];

export default function LingataPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">Lingata Translate</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Privacy Policy</h1>
          <p className="text-zinc-500 text-sm">Last updated September 30, 2026</p>
        </div>
      </div>
      <div className="max-w-2xl mx-auto px-4 py-12 space-y-1">
        <p className="text-zinc-400 text-sm leading-relaxed px-6 mb-6">This policy explains how Lingata Translate handles information when you use the app.</p>
        {sections.map((section, index) => (
          <section key={section.title} className="group rounded-xl p-6 hover:bg-white/[0.03] transition">
            <div className="flex gap-4">
              <span className="text-xs text-zinc-600 font-mono mt-1 w-5 shrink-0">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-white font-semibold mb-3">{section.title}</h2>
                <p className="text-zinc-400 text-sm leading-relaxed">{section.content}</p>
              </div>
            </div>
          </section>
        ))}
        <div className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">Contact</h2>
          <p className="text-zinc-400 text-sm mb-4">For privacy questions or requests, contact CK-Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">info@ck-labs.de</a>
        </div>
        <div className="flex gap-4 px-6 pt-8 text-sm">
          <a href="/lingata-support" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Lingata Translate Support</a>
          <a href="/" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Contact form</a>
        </div>
      </div>
    </main>
  );
}
