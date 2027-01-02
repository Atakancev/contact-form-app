import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

// Goes to app/isas-bakery-terms-of-use/page.tsx in the website project (kurzai.com/isas-bakery-terms-of-use).
export const metadata: Metadata = {
  title: "Isa's Bakery: Terms of Use / Nutzungsbedingungen",
  description: "Terms of Use for Isa's Bakery: saved game, golden crumbs and purchases, right of withdrawal, liability and contact. English and German.",
};

const shared = { app: "Isa's Bakery", privacy: '/isas-bakery-privacy-policy', ios: true, virtualItems: true } as const;

export default function IsasBakeryTermsOfUse() {
  return (
    <TermsPage
      versions={[
        { ...shared, lang: 'en', updated: 'January 2, 2027',
          about: "Isa's Bakery is a free game about running a bakery. It can be played offline and needs no sign-up. When there is a connection, the game creates an anonymous player account to back up your saved game. Money, loans and bills in the game are invented. There are optional purchases. Everything that makes the bakery grow can also be earned by playing.",
          purchases: { items: 'golden crumbs (the second currency of the game) and parcels for your bakery' },
          age: 'The game is for players aged 13 and over. If the law where you live sets a higher minimum age, that age applies.',
          extra: [{ title: 'Your saved game', body: ['Your saved game is on your phone. When there is a connection, the game also keeps a copy on our server, with daily backups for up to seven days. The copy can be a little older than the game on your phone, and without a connection there is none. If you change phones, take your saved game with you using the code in the settings. Keep that code to yourself: anyone who has it can use your saved game. If you delete your data in the settings, the saved game and its backups are gone for good.'] },
            { title: 'Golden crumbs and parcels', body: [
              'Nothing you buy renews by itself: there are no subscriptions. There are no random boxes either: you see what is inside before you pay. The shop opens only when our server can check receipts with Apple or Google. As long as it is closed, nothing can be bought.',
              'Golden crumbs, the Cat\u2019s Nest and the Bread Bag at the Door are used up in the game and can be bought again. The Bread Bag contains 200 golden crumbs at once and 30 baskets with 30 each, one a day. A day you miss is not lost. A parcel can be bought once per bakery.',
              'What you bought belongs to your saved game. It stays when you start a new game, and it moves to a new phone with your saved game. If you delete your data, or lose a saved game that has no copy on our server, golden crumbs cannot be brought back. For a parcel, "Bring back earlier purchases" in the shop then returns only its decoration for the street, not the crumbs and the cash from it.',
            ] }] },
        { ...shared, lang: 'de', updated: '2. Januar 2027',
          about: 'Isa’s Bakery ist ein kostenloses Spiel über eine Bäckerei. Es läuft auch offline und braucht keine Anmeldung. Mit Internetverbindung legt das Spiel ein anonymes Spielerkonto an, um deinen Spielstand zu sichern. Geld, Kredite und Rechnungen im Spiel sind erfunden. Es gibt freiwillige Käufe. Alles, was die Bäckerei wachsen lässt, kannst du dir auch erspielen.',
          purchases: { items: 'Goldkrümel (die zweite Währung im Spiel) und Pakete für deine Bäckerei' },
          age: 'Das Spiel ist für Spielerinnen und Spieler ab 13 Jahren. Gilt in deinem Land ein höheres Mindestalter, ist dieses maßgeblich.',
          extra: [{ title: 'Dein Spielstand', body: ['Dein Spielstand liegt auf deinem Handy. Mit Internetverbindung legt das Spiel zusätzlich eine Kopie auf unserem Server ab, dazu tägliche Sicherungen für bis zu sieben Tage. Die Kopie kann etwas älter sein als der Stand auf dem Handy, und ohne Verbindung gibt es keine. Beim Wechsel auf ein neues Handy nimmst du den Spielstand mit dem Code aus den Einstellungen mit. Gib diesen Code nicht weiter: Wer ihn hat, kann deinen Spielstand nutzen. Löschst du in den Einstellungen deine Daten, sind Spielstand und Sicherungen endgültig weg.'] },
            { title: 'Goldkrümel und Pakete', body: [
              'Nichts, was du kaufst, verlängert sich von selbst: Es gibt keine Abos. Es gibt auch keine Zufallskisten: Was drin ist, siehst du vor dem Bezahlen. Der Laden öffnet nur, wenn unser Server Belege bei Apple oder Google prüfen kann. Solange er zu ist, kann nichts gekauft werden.',
              'Goldkrümel, das Katzennest und die Brötchentüte an der Tür werden im Spiel verbraucht und lassen sich erneut kaufen. In der Brötchentüte sind 200 Goldkrümel sofort und 30 Körbe mit je 30, jeden Tag einer. Ein verpasster Tag geht nicht verloren. Ein Paket gibt es einmal pro Bäckerei.',
              'Was du gekauft hast, gehört zu deinem Spielstand. Es bleibt, wenn du ein neues Spiel anfängst, und zieht mit dem Spielstand auf ein neues Handy um. Löschst du deine Daten oder geht ein Spielstand verloren, von dem es keine Kopie auf unserem Server gibt, lassen sich Goldkrümel nicht zurückholen. Bei einem Paket bringt „Frühere Käufe zurückholen“ im Laden dann nur das Dekostück für die Straße zurück, nicht die Krümel und das Geld daraus.',
            ] }] },
      ]}
    />
  );
}
