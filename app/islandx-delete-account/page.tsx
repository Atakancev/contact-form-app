import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Delete your IslandX account | CK Labs",
  description: "How to delete your IslandX account and your data, and what is kept.",
};

// Google Play shows this page as the account deletion link. Keep it in line with
// section 6 of the IslandX privacy policy.
const sections = [
  {
    title: "Delete it in the app",
    paragraphs: [
      "Open IslandX and sign in. Go to your profile, then Account & privacy, then Delete account, and confirm. Your account is deleted right away and cannot be restored.",
    ],
  },
  {
    title: "Delete it without the app",
    paragraphs: [
      "Write to info@ck-labs.de from the email address of your IslandX account, with the subject \"Delete my IslandX account\". We may ask a question to check that the account is yours. We delete it within one month at the latest.",
    ],
  },
  {
    title: "What is deleted",
    paragraphs: [
      "Your account and email address, your profile, messages, friendships, uploaded photos, game items, diamonds, support tickets, feature requests and votes.",
    ],
  },
  {
    title: "What is kept",
    paragraphs: [
      "Records of diamond purchases stay without a link to your account, for as long as tax and commercial law requires and so that a purchase cannot be used twice.",
      "Backups and service logs can remain for a limited time with our hosting providers. Copies that other people saved themselves cannot be removed.",
    ],
  },
  {
    title: "Delete only some of your data",
    paragraphs: [
      "You can also keep your account and ask us to delete certain data, such as photos or messages. Write to info@ck-labs.de and tell us what should be deleted.",
    ],
  },
];

export default function IslandXDeleteAccount() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">IslandX</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Delete your account</h1>
          <p className="text-zinc-500 text-sm">Last updated December 29, 2026</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-1">
        <p className="text-zinc-400 text-sm leading-relaxed px-6 mb-6">
          This page is for the game IslandX, published by CK Labs.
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
          <p className="text-zinc-400 text-sm mb-4">To have your account or data deleted, contact CK Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">
            info@ck-labs.de
          </a>
        </div>

        <div className="flex flex-wrap gap-4 px-6 pt-8 text-sm">
          <a href="/islandx-privacy-policy" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Privacy Policy</a>
          <a href="/islandx-terms-of-use" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Terms of Use</a>
          <a href="/impressum" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Impressum</a>
          <a href="/islandx-support" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">IslandX Support</a>
          <a href="/" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Contact form</a>
        </div>
      </div>
    </main>
  );
}
