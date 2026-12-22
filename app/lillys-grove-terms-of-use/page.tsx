import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: "Lilly's Grove Terms of Use",
  description: "Terms of Use for Lilly's Grove, the cozy garden game by CK Labs: using the game, your rights, limits and contact.",
};

const link = 'text-emerald-400 underline underline-offset-4 hover:text-emerald-300';
const sections: [string, ReactNode][] = [
  ["About the game", <><p>{"Lilly's Grove is a garden game provided by Atakan Cevik, trading as CK-Labs, Germany. These terms cover your use of the app. By playing the game you agree to them. Apple App Store or Google Play terms also apply to your download and to your purchases."}</p></>],
  ["Who can play", <><p>{"The game is for players aged 13 and over. If you are not yet an adult, you need a parent's or guardian's permission to make purchases."}</p></>],
  ["Playing and saving", <><p>{"The game works offline. Your garden is saved on your device and, when you are online, on our server under an anonymous account that the game creates for you. There is no sign-up and no password."}</p><p>{"Because the account is anonymous, we cannot restore it for you once the game has been removed and there is no device backup. To change devices, take your garden along with a transfer code (Friends, \"Play on another device\"). A transfer code works once, for one day. Do not give your transfer code to anyone."}</p></>],
  ["Your garden and your friends", <><p>{"You may choose a garden name and write a short stall sign. Friends you add with a garden code can see your garden, its name, the stall sign and your level. Do not write anything insulting, hateful, sexual or unlawful there, and do not include personal or contact information about yourself or others. We may remove such content."}</p><p>{"In the village post you can share ideas, report bugs and write comments. Every player can read them, together with your garden name and level; ideas only once we have approved them. The same rules apply there, and we do not tolerate abusive content or harassment. With the flag you can report a post or hide everything from a gardener. When several players report a post, it is hidden until we have looked at it. We may remove posts and block or delete accounts that break these rules. We may build ideas you share into the game without payment."}</p></>],
  ["Gems and purchases", <><ul className="list-disc space-y-2 pl-5"><li>{"Gems, coins and all other items in the game are game items. They have no money value, cannot be paid out and cannot be transferred. You receive a right to use them in the game."}</li><li>{"Purchases are handled by the Apple App Store or Google Play, and their payment and refund rules apply. Ask the store for a refund."}</li><li>{"Gems you buy are delivered at once. By buying, you ask for immediate delivery and accept that your right to withdraw ends with it, as far as the law allows."}</li><li>{"\"No videos\" and the starter basket are kept for good and can be brought back with \"Bring back earlier purchases\" in the gem shop. Gems that were used up cannot be brought back."}</li><li>{"If you delete your data, the gems in that garden are gone."}</li></ul></>],
  ["Reward videos", <><p>{"The game shows video ads from third parties only when you choose to watch one for a reward. The advertisers are responsible for what they show."}</p></>],
  ["Fair use", <><p>{"Do not interfere with the game or the server, attempt unauthorized access, exploit errors, use altered saves or automated tools, or fake purchases. If you do, we may block or delete the account. Contact us to report a problem."}</p></>],
  ["Game content", <><p>{"The app, characters, artwork, music and software are owned by CK-Labs or its licensors. You may use the app for personal, non-commercial entertainment in line with these terms and the rules of the store where you downloaded it. You may not copy, change, reverse engineer or resell it, except where the law expressly allows it."}</p></>],
  ["Availability and changes", <><p>{"We may update the game, change its features, prices and content, and fix mistakes. The game or its online features may be unavailable from time to time for maintenance or technical reasons. We may end the online features or the game; where possible we announce that in the game at least 30 days before. We will update these terms if the game's features materially change. You may stop playing at any time and delete your data in the game under Pause, Help and privacy."}</p></>],
  ["Liability and mandatory rights", <><p>{"We are fully liable for intent and gross negligence, for injury to life, body and health, and under product liability law. For slight negligence we are liable only when an essential duty was breached, and then only for the foreseeable, typical damage. Nothing in these terms limits liability where applicable law does not allow it to be limited, or removes consumer rights that apply to you."}</p></>],
  ["Law and disputes", <><p>{"German law applies. Mandatory consumer protection rules of the country you live in stay in force. If one rule in these terms is invalid, the others still apply. We are neither obliged nor willing to take part in proceedings before a consumer arbitration board."}</p></>],
  ["Contact", <><p>{"For questions about these terms, email info@ck-labs.de."}</p></>],
];

export default function LillysGroveTermsOfUse() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /><span className="text-xs font-medium tracking-wide text-emerald-400">Lilly&apos;s Grove</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Terms of Use</h1>
          <p className="text-sm text-zinc-500">Last updated December 22, 2026</p>
          <p className="mt-2 text-sm text-zinc-500">See also the <a href="/lillys-grove-privacy-policy" className={link}>Privacy Policy</a>.</p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl space-y-1 px-4 py-12">
        {sections.map(([title, body], i) => (
          <section key={title} className="rounded-xl p-6 transition hover:bg-white/[0.03]">
            <div className="flex gap-4">
              <span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, '0')}</span>
              <div><h2 className="mb-3 font-semibold text-white">{title}</h2><div className="space-y-3 text-sm leading-relaxed text-zinc-400">{body}</div></div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
