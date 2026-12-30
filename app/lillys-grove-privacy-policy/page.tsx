import type { Metadata } from 'next';
import { PrivacyCore } from '../legal-core';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: "Lilly's Grove Privacy Policy",
  description: "What Lilly's Grove stores on your device and on our server, how purchases and reward videos work, and how to delete your data.",
};

const link = 'text-emerald-400 underline underline-offset-4 hover:text-emerald-300';

const sections: [string, ReactNode][] = [
  ["Who provides the game", <><p>{"Lilly's Grove is provided by Atakan Cevik, trading as CK-Labs, Germany. CK-Labs is the controller of the data described here. For privacy questions, write to info@ck-labs.de."}</p></>],
  ["The short version", <><p>{"Lilly's Grove is a garden game for players aged 13 and over. There is no sign-up and no password, and the game never asks for your name, e-mail address, location or contacts. It sees a photo only when you choose one yourself to add to a message or a bug report. The game makes an anonymous account so that your garden is saved online and you can visit friends. It sells optional in-app purchases and shows optional reward videos. You can delete your account and all of its data inside the game at any time."}</p></>],
  ["Data stored on your device", <><p>{"Your garden, progress, garden name, stall sign, settings and audio preferences are stored on your device, together with backup copies of your garden, so the game works offline. Your device's operating system may include this app data in its own backups (iCloud, Google) according to the backup settings on that device."}</p></>],
  ["Data stored on our server", <><p>{"When the game first starts, it creates an anonymous account. The server stores:"}</p><ul className="list-disc space-y-2 pl-5"><li><strong className="text-zinc-200">{"Account."}</strong>{" A random account identifier, a 6-character garden code, and a checksum of a secret key that stays on your device."}</li><li><strong className="text-zinc-200">{"Your garden."}</strong>{" The saved garden, including the garden name, the words on the stall sign, your level and progress, and the time of the last upload. Up to 5 earlier copies are kept as backups so a garden can be recovered."}</li><li><strong className="text-zinc-200">{"Friends."}</strong>{" Which gardens you added as friends, who watered whom on which day, and greetings waiting to be opened. A friend can see your garden name, level, your garden and when you last played."}</li><li><strong className="text-zinc-200">{"Transfer codes."}</strong>{" A checksum of a one-time code, valid for 24 hours, when you move your garden to another device."}</li><li><strong className="text-zinc-200">{"Messages to support."}</strong>{" What you write to us through the village post, the pictures you add, your rating, the game version and the kind of device (iOS, Android or browser). Only you and our team can see this."}</li><li><strong className="text-zinc-200">{"Ideas, bug reports, comments and votes."}</strong>{" Bugs and comments are public, and ideas are once we have approved them: every player can then see the text, your garden name and your level. Pictures on a bug report are seen only by our team. We also store what you reported and whom you hid."}</li><li><strong className="text-zinc-200">{"Play time."}</strong>{" On which days the game was opened, how often and for how long, with the game version and the kind of system (iOS or Android). This is connected to your anonymous account and shows us how many people play, how many come back and where the game needs to get better."}</li><li><strong className="text-zinc-200">{"First steps."}</strong>{" When you got to certain points for the first time: in the first garden days (your first harvest or first sale, for example) and in the gem shop (opened it, tapped a price, bought something). This is connected to your anonymous account and shows us where players get stuck."}</li><li><strong className="text-zinc-200">{"Purchases."}</strong>{" The store's receipt number and the product you bought."}</li></ul><p>{"The server runs on Cloudflare Workers and Cloudflare D1. Cloudflare processes network and request data such as your IP address and the request time to deliver the service and protect it from abuse. We do not store IP addresses in our database."}</p></>],
  ["Purchases", <><p>{"Purchases are paid through the Apple App Store or Google Play. We never see your payment details. The game sends the receipt to our server, which checks it with Apple or Google before the purchase is delivered. Once a purchase is confirmed, the game also reports it to RevenueCat, which shows us our sales: the store's receipt, the product and price, a random identifier that is not your garden code, and technical details of the app and device. Without a purchase nothing is sent there."}</p></>],
  ["Reward videos (ads)", <><p>{"The game shows a video ad only when you choose to watch one for a reward. So that one is ready, it loads the next video in advance, from the second garden day on. The videos are provided by Google AdMob. To show them, Google may process device identifiers such as the advertising ID, your IP address, and usage and diagnostic data. Where the law requires it, the game asks for your consent before any ad is loaded, and you can change your choice at any time in the game under Pause, Help and privacy, Ad choices. If you buy \"No videos\", the game shows no ads and does not start the ad software. See "}<a href="https://policies.google.com/technologies/partner-sites" className={link}>{"How Google uses data"}</a>{"."}</p><p>{"Apart from your garden's progress and the play time and first steps in section 04, we do not record what you do in the game. We use no outside analytics service for this, do not follow you across other apps or websites, and do not sell personal data."}</p></>],
  ["Why we use this data", <><ul className="list-disc space-y-2 pl-5"><li>{"Account, online save, friends, messages to support, ideas, bug reports and purchases: to provide the game you asked for (Art. 6(1)(b) GDPR)."}</li><li>{"Ads: your consent (Art. 6(1)(a) GDPR)."}</li><li>{"Protection against abuse and fraud: our legitimate interest in a safe service (Art. 6(1)(f) GDPR)."}</li><li>{"Play time and first steps: our legitimate interest in knowing how the game is played and making it better (Art. 6(1)(f) GDPR)."}</li><li>{"Sales overview: our legitimate interest in knowing what is sold (Art. 6(1)(f) GDPR)."}</li><li>{"Purchase receipts: legal duties to keep records (Art. 6(1)(c) GDPR)."}</li></ul></>],
  ["Who receives data", <><ul className="list-disc space-y-2 pl-5"><li>{"Cloudflare, Inc. (server and database)"}</li><li>{"Apple and Google (purchases)"}</li><li>{"RevenueCat, Inc. (sales overview, only after a purchase)"}</li><li>{"Google AdMob (reward videos)"}</li></ul><p>{"These providers may process data in the United States, under the EU-US Data Privacy Framework or the EU's standard contractual clauses."}</p></>],
  ["Contacting CK-Labs", <><p>{"Messages you send inside the game are stored on our server, as described in section 04. If you e-mail info@ck-labs.de, CK-Labs receives the information in your message and uses it to reply to your request. The e-mail provider may also process the message to deliver it."}</p></>],
  ["Retention and deletion", <><p>{"Your account, garden, backups, first steps, friends, messages, ideas, bug reports and comments are kept until you delete them. Play time is deleted after 400 days."}</p><p>{"To delete everything at once, open the game and go to Pause, Help and privacy, Delete my data. This removes the account, the garden, every backup, play time, first steps, the friend list, waterings, waiting greetings, transfer codes and everything you sent through the village post from the server, and every copy of the garden from your device. It needs an internet connection and cannot be undone."}</p><p>{"If you can no longer open the game, write to info@ck-labs.de with the subject \"Delete my data\" and your garden code. We ask one short question to make sure the garden is yours and delete within 30 days."}</p><p>{"Purchase receipts (receipt number and product) are kept for as long as the law requires and so that no purchase is delivered twice. After deletion they are no longer connected to any garden; the copy at RevenueCat never was. Data held by Apple, Google and Google AdMob is managed in your account with them."}</p></>],
  ["Your rights", <><p>{"You may ask for access to your data, for correction, deletion, restriction and a copy of it, you may object to processing, and you may withdraw a consent at any time. Write to info@ck-labs.de and include your garden code so we can find your garden. People in the EEA may also contact their local data protection authority."}</p></>],
  ["Children", <><p>{"Lilly's Grove is for players aged 13 and over, or the age at which you may consent yourself in your country. We do not knowingly collect data from younger children. A parent or guardian who believes their child has used the game can write to info@ck-labs.de, and we will delete the data."}</p></>],
  ["Earlier builds", <><p>{"Version 1.0.0 build 5 was an offline build without an account, online save, friends, ads or purchases. This policy covers later versions. A garden from that build stays on the device and is uploaded to the anonymous account once a later version is installed."}</p></>],
  ["Changes", <><p>{"We update this page when the game's data practices change. The date at the top shows the latest revision. We announce important changes in the game."}</p></>],
];

export default function LillysGrovePrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium tracking-wide text-emerald-400">Lilly&apos;s Grove</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-zinc-500">Last updated December 31, 2026</p>
          <p className="mt-2 text-sm text-zinc-500">See also the <a href="/lillys-grove-terms-of-use" className={link}>Terms of Use</a>.</p>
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
        <PrivacyCore lang="en" />
        <section className="mt-8 rounded-xl border border-white/10 bg-[#111111] p-6">
          <h2 className="mb-3 font-semibold text-white">Contact</h2>
          <p className="mb-4 text-sm leading-relaxed text-zinc-400">For privacy questions or requests, contact CK-Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-[#111111] transition hover:bg-emerald-400">info@ck-labs.de</a>
        </section>
      </div>
    </main>
  );
}
