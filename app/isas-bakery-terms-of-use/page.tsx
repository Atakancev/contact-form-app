import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

// Goes to app/isas-bakery-terms-of-use/page.tsx in the website project (kurzai.com/isas-bakery-terms-of-use).
export const metadata: Metadata = {
  title: "Isa's Bakery: Terms of Use / Nutzungsbedingungen",
  description: "Terms of Use for Isa's Bakery: saved game, liability and contact. English and German.",
};

const shared = { app: "Isa's Bakery", privacy: '/isas-bakery-privacy-policy', ios: true } as const;

export default function IsasBakeryTermsOfUse() {
  return (
    <TermsPage
      versions={[
        { ...shared, lang: 'en', updated: 'January 2, 2027',
          about: "Isa's Bakery is a free game about running a bakery. It can be played offline and needs no sign-up. When there is a connection, the game creates an anonymous player account to back up your saved game. Money, loans and bills in the game are invented. Nothing is sold in the game.",
          age: 'The game is for players aged 13 and over. If the law where you live sets a higher minimum age, that age applies.',
          extra: [{ title: 'Your saved game', body: ['Your saved game is on your phone. When there is a connection, the game also keeps a copy on our server, with daily backups for up to seven days. The copy can be a little older than the game on your phone, and without a connection there is none. If you change phones, take your saved game with you using the code in the settings. Keep that code to yourself: anyone who has it can use your saved game. If you delete your data in the settings, the saved game and its backups are gone for good.'] }] },
        { ...shared, lang: 'de', updated: '2. Januar 2027',
          about: 'Isa’s Bakery ist ein kostenloses Spiel über eine Bäckerei. Es läuft auch offline und braucht keine Anmeldung. Mit Internetverbindung legt das Spiel ein anonymes Spielerkonto an, um deinen Spielstand zu sichern. Geld, Kredite und Rechnungen im Spiel sind erfunden. Im Spiel wird nichts verkauft.',
          age: 'Das Spiel ist für Spielerinnen und Spieler ab 13 Jahren. Gilt in deinem Land ein höheres Mindestalter, ist dieses maßgeblich.',
          extra: [{ title: 'Dein Spielstand', body: ['Dein Spielstand liegt auf deinem Handy. Mit Internetverbindung legt das Spiel zusätzlich eine Kopie auf unserem Server ab, dazu tägliche Sicherungen für bis zu sieben Tage. Die Kopie kann etwas älter sein als der Stand auf dem Handy, und ohne Verbindung gibt es keine. Beim Wechsel auf ein neues Handy nimmst du den Spielstand mit dem Code aus den Einstellungen mit. Gib diesen Code nicht weiter: Wer ihn hat, kann deinen Spielstand nutzen. Löschst du in den Einstellungen deine Daten, sind Spielstand und Sicherungen endgültig weg.'] }] },
      ]}
    />
  );
}
