import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PrivacyCore } from '../legal-core';

// Goes to app/isas-bakery-privacy-policy/page.tsx in the website project (kurzai.com/isas-bakery-privacy-policy).
// When the game gets ads, purchases or anything between players, this page changes first.
export const metadata: Metadata = {
  title: "Isa's Bakery: Privacy Policy / Datenschutz",
  description: "What Isa's Bakery stores on your phone and on its server, and how to delete it.",
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';
type Part = [string, ReactNode];

const en: Part[] = [
  ['Who provides the game', <p key="a">Isa&apos;s Bakery is provided by Atakan Cevik, trading as CK-Labs, Germany, who is the controller of the data described here. Questions: info@ck-labs.de.</p>],
  ['The short version', <p key="a">There is nothing to sign up for. The game creates a random player number so that your progress is safe. It never asks for your name, e-mail address, contacts or photos. There are no ads and no purchases.</p>],
  ['Data on your phone', <p key="a">Your saved game, your settings and the key to your player account are kept on your phone. Your phone&apos;s own backup (iCloud, Google) may include them. On an iPhone the key stays in the Keychain, so your progress comes back if you delete the game and install it again.</p>],
  ['Data on our server', <p key="a">When there is a connection, the game sends our server a random player number and a short player code, your saved game and up to seven daily backups of it, so that nothing is lost if your phone breaks. The saved game includes names and texts you choose in the game, such as the name of your bakery. We also record how long and how often the game is played each day, which points in the game were reached, the version, and the system (iOS, Android or browser). We use this to see how the game is used and to improve it, not for advertising. If the game crashes, it sends the place in the code, the error message, the version and the system, without your player number.</p>],
  ['How long we keep it, and deleting it', <p key="a">Play time is deleted after 400 days and crash reports after 90 days. Everything else goes with your account: use &quot;Delete my data&quot; in the settings, or e-mail info@ck-labs.de with your player code. Deleting only the app does not delete the saved game on the server. Deleted data may remain in the database&apos;s recovery copies for up to 30 days.</p>],
  ['Legal basis and recipients', <p key="a">Saved game: contract (Art. 6(1)(b) GDPR). Play time, points reached and crash reports: our legitimate interest in improving the game and fixing faults (Art. 6(1)(f) GDPR), to which you can object. The recipient is Cloudflare, which runs our server on our behalf. Cloudflare processes your IP address when you connect; we do not store it in the game&apos;s database.</p>],
  ['Children', <p key="a">The game is for players aged 13 and over and is not directed at children.</p>],
];

const de: Part[] = [
  ['Wer das Spiel anbietet', <p key="a">Isa’s Bakery wird von Atakan Cevik (CK-Labs, Deutschland) angeboten, der auch für die hier beschriebenen Daten verantwortlich ist. Fragen an: info@ck-labs.de.</p>],
  ['Kurz gesagt', <p key="a">Du musst dich nicht anmelden. Das Spiel legt eine zufällige Spielernummer an, damit dein Spielstand sicher ist. Es fragt nie nach Name, E-Mail, Kontakten oder Fotos. Es gibt keine Werbung und keine Käufe.</p>],
  ['Daten auf deinem Handy', <p key="a">Spielstand, Einstellungen und der Schlüssel zu deinem Spielerkonto liegen auf deinem Handy. Die Sicherung des Handys (iCloud, Google) kann sie enthalten. Auf dem iPhone bleibt der Schlüssel im Schlüsselbund: Wer das Spiel löscht und neu installiert, bekommt so seinen Spielstand zurück.</p>],
  ['Daten auf unserem Server', <p key="a">Mit Internetverbindung schickt das Spiel an unseren Server: eine zufällige Spielernummer und einen kurzen Spielercode, deinen Spielstand und bis zu sieben tägliche Sicherungen davon. So geht nichts verloren, wenn das Handy kaputtgeht. Zum Spielstand gehören Namen und Texte, die du im Spiel wählst, zum Beispiel der Name deiner Bäckerei. Außerdem speichern wir, wie lange und wie oft an einem Tag gespielt wurde, welche Stellen im Spiel erreicht wurden, die Version und das System (iOS, Android oder Browser). Daran sehen wir, wie das Spiel genutzt wird, und verbessern es. Für Werbung verwenden wir das nicht. Stürzt das Spiel ab, werden die Stelle im Code, die Fehlermeldung, die Version und das System gesendet, ohne Spielernummer.</p>],
  ['Speicherdauer und Löschen', <p key="a">Spielzeiten löschen wir nach 400 Tagen, Absturzberichte nach 90 Tagen. Alles andere verschwindet mit deinem Konto: in den Einstellungen unter &quot;Delete my data&quot; oder per E-Mail mit deinem Spielercode an info@ck-labs.de. Nur die App zu löschen, löscht den Spielstand auf dem Server nicht. In den Wiederherstellungskopien der Datenbank können gelöschte Daten noch bis zu 30 Tage liegen.</p>],
  ['Rechtsgrundlage und Empfänger', <p key="a">Spielstand: Vertrag (Art. 6 Abs. 1 lit. b DSGVO). Spielzeiten, erreichte Stellen und Absturzberichte: unser berechtigtes Interesse, das Spiel zu verbessern und Fehler zu beheben (Art. 6 Abs. 1 lit. f DSGVO); dem kannst du widersprechen. Empfänger ist Cloudflare, das unseren Server in unserem Auftrag betreibt. Cloudflare verarbeitet beim Verbinden deine IP-Adresse; in der Datenbank des Spiels speichern wir sie nicht.</p>],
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
