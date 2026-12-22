import type { Metadata } from 'next';
import ContactForm from '../ContactForm';

export const metadata: Metadata = {
  title: 'TycoonX Support: Account, Purchase & Safety Help',
  description:
    'Get help with TycoonX: account, purchases, refunds, security, moderation or gameplay. Send a message or open the terms, privacy policy and community standards.',
};

export default function TycoonXSupport() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-3xl mx-auto px-4 pt-12">
        <div className="rounded-xl border border-white/10 bg-[#111111] p-5">
          <p className="text-xs uppercase tracking-widest text-zinc-500 mb-2">TycoonX · CK-Labs</p>
          <h1 className="text-xl font-semibold text-white mb-2">TycoonX Support & Legal</h1>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">
            For account, purchase, security, privacy, moderation, community-safety, or gameplay issues, use the form below or email cevikdev@gmail.com. Dedicated account-deletion and security-reporting pages are also available below.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="/tyconx-terms-of-service" className="text-sm text-indigo-400 hover:text-indigo-300 transition">Terms of Service</a>
            <a href="/tyconx-purchase-refund-policy" className="text-sm text-indigo-400 hover:text-indigo-300 transition">Purchases & Refunds</a>
            <a href="/tyconx-privacy-policy" className="text-sm text-indigo-400 hover:text-indigo-300 transition">Privacy Policy</a>
            <a href="/tycoonx-community-standards" className="text-sm text-indigo-400 hover:text-indigo-300 transition">Community Standards</a>
            <a href="/tycoonx-delete-account" className="text-sm text-indigo-400 hover:text-indigo-300 transition">Delete Account</a>
            <a href="/tycoonx-security" className="text-sm text-indigo-400 hover:text-indigo-300 transition">Security & Vulnerability Reporting</a>
            <a href="/tycoonx-eula" className="text-sm text-indigo-400 hover:text-indigo-300 transition">Apple Custom EULA</a>
            <a href="/tycoonx-impressum" className="text-sm text-indigo-400 hover:text-indigo-300 transition">Impressum / Legal Notice</a>
            <a href="/tycoonx-legal" className="text-sm text-indigo-400 hover:text-indigo-300 transition">Legal Languages</a>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#111111] p-5 mt-4">
          <h2 className="text-lg font-semibold text-white mb-2">EU Digital Services Act contact points</h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-3">
            For TycoonX intermediary or community-service matters covered by the EU Digital Services Act, recipients of the service can contact CK-Labs through the Support form below or directly by email at cevikdev@gmail.com. These communications can receive human review and do not rely solely on automated tools.
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed mb-3">
            The contact point for Member State authorities, the European Commission, and the European Board for Digital Services is cevikdev@gmail.com. Authority communications are accepted in German and English. CK-Labs may verify the identity, legal basis, and scope of an authority request before disclosing protected information.
          </p>
          <p className="text-zinc-500 text-xs leading-relaxed">
            This general DSA contact point does not replace any specific illegal-content notice, statement-of-reasons, emergency, complaint, or redress process required by applicable law.
          </p>
        </div>
      </div>
      <ContactForm initialProject="TycoonX" />
    </main>
  );
}
