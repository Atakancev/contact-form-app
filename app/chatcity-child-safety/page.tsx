import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "IslandX Child Safety Standards | CK Labs",
  description: "How IslandX (formerly ChatCity) prevents child sexual abuse and exploitation, how to report it, and who to contact.",
};

// The same text as the child safety page in the app: change both together.
const sections = [
  {
    title: "Zero tolerance",
    paragraphs: [
      "IslandX bans every form of child sexual abuse and exploitation. This includes sexual content involving minors, grooming, sextortion, trafficking and any attempt to sexualise a child, in chats, names, photos, comments and private messages.",
    ],
  },
  {
    title: "How we protect players",
    paragraphs: [
      "You must be 16 or older to play. Private messages only work between friends. Room chats, names, profile photos and shared photos are checked automatically.",
    ],
  },
  {
    title: "How to report",
    paragraphs: [
      "Use the report button on a profile, message, photo or comment. You can also write to info@ck-labs.de. If a child is in danger, call the police first.",
    ],
  },
  {
    title: "What we do",
    paragraphs: [
      "We remove such content as soon as we know about it, close the account and report it to the responsible authorities as the law requires. Contact for child safety: Atakan Çevik, info@ck-labs.de.",
    ],
  },
];

export default function ChatCityChildSafety() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">IslandX</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Child Safety Standards</h1>
          <p className="text-zinc-500 text-sm">Last updated December 29, 2026</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-1">
        <p className="text-zinc-400 text-sm leading-relaxed px-6 mb-6">
          These standards apply to IslandX (formerly ChatCity), published by CK Labs.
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
          <p className="text-zinc-400 text-sm mb-4">For child safety reports and questions, contact CK Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">
            info@ck-labs.de
          </a>
        </div>

        <div className="flex flex-wrap gap-4 px-6 pt-8 text-sm">
          <a href="/chatcity-privacy-policy" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Privacy Policy</a>
          <a href="/chatcity-terms-of-use" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Terms of Use</a>
          <a href="/impressum" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Impressum</a>
          <a href="/chatcity-support" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">IslandX Support</a>
          <a href="/" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Contact form</a>
        </div>
      </div>
    </main>
  );
}
