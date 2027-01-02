import type { Metadata } from 'next';

// Goes to app/isas-bakery-delete-account/page.tsx in the website project (kurzai.com/isas-bakery-delete-account).
// Google Play shows this page as the account deletion link. Keep it in line with the
// privacy policy ("How long we keep it, and deleting it") and with server/src/forget.ts.
export const metadata: Metadata = {
  title: "Isa's Bakery: Delete your account / Konto löschen",
  description: "How to delete your Isa's Bakery player account and its data, in the game or by e-mail, and what is kept.",
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';
type Part = [string, string[]];

const en: Part[] = [
  ['Your account in the game', ['You never signed up, but the game did it for you: it created a player account with a random number and a short player code, so that your bakery is not lost. This page explains how to delete it.']],
  ['Delete it in the game', ['Open the phone in the game, then Settings, then “My save and my data”, then “Delete my data”. Hold the button until it is done. You need an internet connection. The account is deleted right away, on every phone that uses it, and cannot be brought back.']],
  ['Delete it without the game', ['Write to info@ck-labs.de with the subject “Delete my Isa’s Bakery account” and add your player code. You find it in the game under Settings, “My save and my data”. If you no longer have the code, write anyway and tell us what you remember, such as the name of your bakery. We may ask a question to check that the account is yours. We delete it within one month at the latest.']],
  ['What is deleted', ['Your player number and player code, your saved game and its daily backups, including the names and texts you chose, your play times, the points you reached in the game, and our log of support work on your account.']],
  ['What is kept', [
    'Of a purchase, the receipt number, the product and the time remain, without your player number, so that no purchase is delivered twice and for as long as the law requires.',
    'Crash reports contain no player number. They are deleted after 90 days.',
    'Deleted data may remain in the database’s recovery copies for up to 30 days.',
  ]],
  ['Good to know', ['Deleting only the app does not delete the saved game on our server. Golden Crumbs you bought are gone with the account and cannot be brought back. Of a parcel you bought, only the decoration for the street can be fetched again in the shop.']],
  ['Delete only some of your data', ['You can also keep your bakery and ask us to delete certain data, such as your play times. Write to info@ck-labs.de with your player code and tell us what should go.']],
];

const de: Part[] = [
  ['Dein Konto im Spiel', ['Angemeldet hast du dich nie, das hat das Spiel für dich erledigt: Es hat ein Spielerkonto mit einer zufälligen Nummer und einem kurzen Spielercode angelegt, damit deine Bäckerei nicht verloren geht. Hier steht, wie du es wieder loswirst.']],
  ['Im Spiel löschen', ['Öffne im Spiel das Handy, dann Einstellungen, „Mein Spielstand, meine Daten“ und „Meine Daten löschen“. Halte den Knopf gedrückt, bis es erledigt ist. Dafür brauchst du Internet. Das Konto ist sofort gelöscht, auf jedem Handy, das es benutzt, und lässt sich nicht zurückholen.']],
  ['Ohne das Spiel löschen', ['Schreib an info@ck-labs.de mit dem Betreff „Isa’s Bakery: Konto löschen“ und gib deinen Spielercode an. Er steht im Spiel in den Einstellungen unter „Mein Spielstand, meine Daten“. Du hast den Code nicht mehr? Schreib trotzdem und erzähl uns, was du noch weißt, zum Beispiel den Namen deiner Bäckerei. Vielleicht fragen wir nach, um sicher zu sein, dass das Konto dir gehört. Gelöscht wird spätestens innerhalb eines Monats.']],
  ['Was gelöscht wird', ['Spielernummer und Spielercode, dein Spielstand und seine täglichen Sicherungen samt den Namen und Texten, die du gewählt hast, deine Spielzeiten, die erreichten Stellen im Spiel und unser Protokoll, was der Support an deinem Konto gemacht hat.']],
  ['Was bleibt', [
    'Von einem Kauf bleiben Belegnummer, Produkt und Zeit, ohne deine Spielernummer, damit kein Kauf doppelt ausgeliefert wird und solange das Gesetz es verlangt.',
    'Absturzberichte enthalten keine Spielernummer. Sie werden nach 90 Tagen gelöscht.',
    'In den Wiederherstellungskopien der Datenbank können gelöschte Daten noch bis zu 30 Tage liegen.',
  ]],
  ['Gut zu wissen', ['Wer nur die App löscht, löscht den Spielstand auf unserem Server nicht mit. Gekaufte Goldkrümel verschwinden mit dem Konto und lassen sich nicht zurückholen. Von einem gekauften Paket kannst du im Laden nur das Dekostück für die Straße noch einmal holen.']],
  ['Nur einen Teil löschen', ['Du kannst deine Bäckerei auch behalten und nur bestimmte Daten löschen lassen, zum Beispiel deine Spielzeiten. Schreib mit deinem Spielercode an info@ck-labs.de, was weg soll.']],
];

function Guide({ lang, title, date, intro, parts }: { lang: 'en' | 'de'; title: string; date: string; intro: string; parts: Part[] }) {
  return (
    <section lang={lang} id={lang} className="py-8">
      <h2 className="px-6 text-2xl font-bold tracking-tight">{title}</h2>
      <p className="mt-2 px-6 text-sm text-zinc-500">{date}</p>
      <p className="px-6 pt-4 text-sm leading-relaxed text-zinc-400">{intro}</p>
      {parts.map(([heading, texts]) => (
        <div key={heading} className="px-6 py-4">
          <h3 className="mb-2 font-semibold text-white">{heading}</h3>
          <div className="space-y-3 text-sm leading-relaxed text-zinc-400">
            {texts.map((text) => <p key={text}>{text}</p>)}
          </div>
        </div>
      ))}
    </section>
  );
}

export default function IsasBakeryDeleteAccount() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Isa&apos;s Bakery</h1>
          <p className="text-sm"><a href="#en" className={link}>English</a> · <a href="#de" className={link}>Deutsch</a></p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl divide-y divide-white/10 px-4 py-4">
        <Guide lang="en" title="Delete your account" date="Last updated January 2, 2027" intro="This page is for the game Isa’s Bakery, published by CK-Labs (Atakan Cevik, Germany)." parts={en} />
        <Guide lang="de" title="Konto löschen" date="Stand: 2. Januar 2027" intro="Diese Seite gehört zum Spiel Isa’s Bakery von CK-Labs (Atakan Cevik, Deutschland)." parts={de} />
        <p className="flex flex-wrap gap-4 px-6 py-8 text-sm">
          <a href="mailto:info@ck-labs.de" className={link}>info@ck-labs.de</a>
          <a href="/isas-bakery-privacy-policy" className={link}>Privacy Policy / Datenschutz</a>
          <a href="/isas-bakery-terms-of-use" className={link}>Terms of Use / Nutzungsbedingungen</a>
          <a href="/isas-bakery-support" className={link}>Support</a>
          <a href="/impressum" className={link}>Impressum</a>
        </p>
      </div>
    </main>
  );
}
