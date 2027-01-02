import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PrivacyCore } from '../legal-core';

// Goes to app/isas-bakery-privacy-policy/page.tsx in the website project (kurzai.com/isas-bakery-privacy-policy).
// When the game gets ads or anything between players, this page changes first.
export const metadata: Metadata = {
  title: "Isa's Bakery: Privacy Policy / Datenschutz",
  description: "What Isa's Bakery stores on your phone and on its server, how purchases work, and how to delete your data.",
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';
type Part = [string, ReactNode];

const en: Part[] = [
  ['Who provides the game', <p key="a">Isa&apos;s Bakery is provided by Atakan Cevik, trading as CK-Labs, Germany, who is the controller of the data described here. Questions: info@ck-labs.de.</p>],
  ['The short version', <p key="a">There is nothing to sign up for. The game creates a random player number so that your progress is safe. It never asks for your name, e-mail address, contacts or photos. There are no ads. Purchases are optional and run through Apple or Google.</p>],
  ['Data on your phone', <p key="a">Your saved game, your settings and the key to your player account are kept on your phone. Your phone&apos;s own backup (iCloud, Google) may include them. On an iPhone the key stays in the Keychain, so your progress comes back if you delete the game and install it again.</p>],
  ['Data on our server', <p key="a">When there is a connection, the game sends our server a random player number and a short player code, your saved game and up to seven daily backups of it, so that nothing is lost if your phone breaks. The saved game includes names and texts you choose in the game, such as the name of your bakery. We also record how long and how often the game is played each day, which points in the game were reached, the version, and the system (iOS, Android or browser). We use this to see how the game is used and to improve it, not for advertising. If the game crashes, it sends the place in the code, the error message, the version and the system, without your player number.</p>],
  ['Purchases', <p key="a">You pay through the Apple App Store or Google Play. We never see your name or your payment details. After a purchase, the game sends the store&apos;s purchase number to our server, which checks it with Apple or Google before you get what you bought. We then store the receipt number, the product, the time, whether it was a test purchase, and your player number. Receipt numbers are also part of your saved game. We also record when the shop is first opened, a price first tapped and something first bought.</p>],
  ['How long we keep it, and deleting it', <p key="a">Play time is deleted after 400 days and crash reports after 90 days. Everything else goes with your account: use &quot;Delete my data&quot; in the settings, or e-mail info@ck-labs.de with your player code. Of a purchase, the receipt number, the product and the time remain after that, without your player number, so that no purchase is delivered twice and for as long as the law requires. Deleting only the app does not delete the saved game on the server. Deleted data may remain in the database&apos;s recovery copies for up to 30 days.</p>],
  ['Legal basis and recipients', <p key="a">Saved game and purchases: contract (Art. 6(1)(b) GDPR). Keeping receipts: legal duties (Art. 6(1)(c) GDPR) and our legitimate interest in preventing misuse (Art. 6(1)(f) GDPR). Play time, points reached and crash reports: our legitimate interest in improving the game and fixing faults (Art. 6(1)(f) GDPR), to which you can object. Recipients are Cloudflare, which runs our server on our behalf, and, when you buy something, Apple or Google. Cloudflare processes your IP address when you connect; we do not store it in the game&apos;s database.</p>],
  ['Children', <p key="a">The game is for players aged 13 and over and is not directed at children.</p>],
];

const de: Part[] = [
  ['Wer das Spiel anbietet', <p key="a">Isa’s Bakery wird von Atakan Cevik (CK-Labs, Deutschland) angeboten, der auch für die hier beschriebenen Daten verantwortlich ist. Fragen an: info@ck-labs.de.</p>],
  ['Kurz gesagt', <p key="a">Du musst dich nicht anmelden. Das Spiel legt eine zufällige Spielernummer an, damit dein Spielstand sicher ist. Es fragt nie nach Name, E-Mail, Kontakten oder Fotos. Es gibt keine Werbung. Käufe sind freiwillig und laufen über Apple oder Google.</p>],
  ['Daten auf deinem Handy', <p key="a">Spielstand, Einstellungen und der Schlüssel zu deinem Spielerkonto liegen auf deinem Handy. Die Sicherung des Handys (iCloud, Google) kann sie enthalten. Auf dem iPhone bleibt der Schlüssel im Schlüsselbund: Wer das Spiel löscht und neu installiert, bekommt so seinen Spielstand zurück.</p>],
  ['Daten auf unserem Server', <p key="a">Mit Internetverbindung schickt das Spiel an unseren Server: eine zufällige Spielernummer und einen kurzen Spielercode, deinen Spielstand und bis zu sieben tägliche Sicherungen davon. So geht nichts verloren, wenn das Handy kaputtgeht. Zum Spielstand gehören Namen und Texte, die du im Spiel wählst, zum Beispiel der Name deiner Bäckerei. Außerdem speichern wir, wie lange und wie oft an einem Tag gespielt wurde, welche Stellen im Spiel erreicht wurden, die Version und das System (iOS, Android oder Browser). Daran sehen wir, wie das Spiel genutzt wird, und verbessern es. Für Werbung verwenden wir das nicht. Stürzt das Spiel ab, werden die Stelle im Code, die Fehlermeldung, die Version und das System gesendet, ohne Spielernummer.</p>],
  ['Käufe', <p key="a">Du bezahlst über den Apple App Store oder Google Play. Deinen Namen und deine Zahlungsdaten sehen wir nie. Nach einem Kauf schickt das Spiel die Kaufnummer des Stores an unseren Server. Der prüft sie bei Apple oder Google, erst dann bekommst du das Gekaufte. Danach speichern wir die Belegnummer, das Produkt, die Zeit, ob es ein Testkauf war, und deine Spielernummer. Belegnummern stehen auch in deinem Spielstand. Außerdem halten wir fest, wann zum ersten Mal der Laden geöffnet, ein Preis angetippt und etwas gekauft wurde.</p>],
  ['Speicherdauer und Löschen', <p key="a">Spielzeiten löschen wir nach 400 Tagen, Absturzberichte nach 90 Tagen. Alles andere verschwindet mit deinem Konto: in den Einstellungen unter „Mein Spielstand, meine Daten“ oder per E-Mail mit deinem Spielercode an info@ck-labs.de. Von einem Kauf bleiben danach Belegnummer, Produkt und Zeit ohne deine Spielernummer, damit kein Kauf doppelt ausgeliefert wird und solange das Gesetz es verlangt. Nur die App zu löschen, löscht den Spielstand auf dem Server nicht. In den Wiederherstellungskopien der Datenbank können gelöschte Daten noch bis zu 30 Tage liegen.</p>],
  ['Rechtsgrundlage und Empfänger', <p key="a">Spielstand und Käufe: Vertrag (Art. 6 Abs. 1 lit. b DSGVO). Aufbewahrung der Belege: gesetzliche Pflichten (Art. 6 Abs. 1 lit. c DSGVO) und unser berechtigtes Interesse, Missbrauch zu verhindern (Art. 6 Abs. 1 lit. f DSGVO). Spielzeiten, erreichte Stellen und Absturzberichte: unser berechtigtes Interesse, das Spiel zu verbessern und Fehler zu beheben (Art. 6 Abs. 1 lit. f DSGVO); dem kannst du widersprechen. Empfänger sind Cloudflare, das unseren Server in unserem Auftrag betreibt, und bei einem Kauf Apple oder Google. Cloudflare verarbeitet beim Verbinden deine IP-Adresse; in der Datenbank des Spiels speichern wir sie nicht.</p>],
  ['Kinder', <p key="a">Das Spiel ist ab 13 Jahren gedacht und richtet sich nicht an Kinder.</p>],
];

function Policy({ lang, title, date, parts }: { lang: 'en' | 'de'; title: string; date: string; parts: Part[] }) {
  return (
    <section lang={lang} id={lang} className="py-8">
      <h2 className="px-6 text-2xl font-bold tracking-tight">{title}</h2>
      <p className="mt-2 px-6 text-sm text-zinc-500">{date}</p>
      {parts.map(([heading, body]) => (
        <div key={heading} className="px-6 py-4">
          <h3 className="mb-2 font-semibold text-white">{heading}</h3>
          <div className="text-sm leading-relaxed text-zinc-400">{body}</div>
        </div>
      ))}
      <div className="px-6 py-4"><PrivacyCore lang={lang} /></div>
    </section>
  );
}

export default function IsasBakeryPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Isa&apos;s Bakery</h1>
          <p className="text-sm"><a href="#en" className={link}>English</a> · <a href="#de" className={link}>Deutsch</a></p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl divide-y divide-white/10 px-4 py-4">
        <Policy lang="en" title="Privacy Policy" date="Last updated January 2, 2027" parts={en} />
        <Policy lang="de" title="Datenschutzerklärung" date="Stand: 2. Januar 2027" parts={de} />
      </div>
    </main>
  );
}
