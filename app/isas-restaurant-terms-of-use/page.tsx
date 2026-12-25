import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: "Isa's Restaurant (Lilly's Restaurant): Terms of Use / Nutzungsbedingungen",
  description: "Terms of Use for Isa's Restaurant (also called Lilly's Restaurant): account, purchases and club, withdrawal, ads, liability and contact. English and German.",
};

const shared = { app: "Isa's Restaurant", privacy: '/isas-restaurant-privacy-policy', ios: true, virtualItems: true, community: true, ads: true } as const;

export default function IsasRestaurantTermsOfUse() {
  return (
    <TermsPage
      versions={[
        { ...shared, lang: 'en', updated: 'December 25, 2026',
          about: "Isa's Restaurant (also called Lilly's Restaurant) is a free restaurant game that can be played without signing in.",
          age: 'The game is for players aged 13 and over. If the law where you live sets a higher minimum age, that age applies.',
          purchases: { items: 'in-game products, "No videos" and club membership', subscription: true },
          extra: [{ title: 'Your restaurant account', body: ['The account is anonymous. If the game is removed and there is no backup or restaurant code, we may be unable to restore your progress. Do not use a restaurant name that insults others or reveals personal information; we may change such names.'] }] },
        { ...shared, lang: 'de', updated: '25. Dezember 2026',
          about: 'Isa’s Restaurant (auch Lilly’s Restaurant) ist ein kostenloses Restaurantspiel, das ohne Anmeldung gespielt werden kann.',
          age: 'Das Spiel ist für Spielerinnen und Spieler ab 13 Jahren. Gilt in deinem Land ein höheres Mindestalter, ist dieses maßgeblich.',
          purchases: { items: 'Spielprodukte, „Keine Videos“ und die Mitgliedschaft im Club', subscription: true },
          extra: [{ title: 'Dein Restaurantkonto', body: ['Das Konto ist anonym. Wird das Spiel gelöscht und gibt es weder Sicherung noch Restaurantcode, können wir deinen Fortschritt womöglich nicht wiederherstellen. Wähle keinen Namen, der andere beleidigt oder persönliche Angaben enthält; solche Namen dürfen wir ändern.'] }] },
      ]}
    />
  );
}
