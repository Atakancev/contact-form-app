import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: 'Trade Road Online: Terms of Use / Nutzungsbedingungen / Kullanım Koşulları',
  description: 'Terms of Use for Trade Road Online: account, fair play, trade and theft between players, chat, liability and contact.',
};

const shared = { app: 'Trade Road Online', privacy: '/trade-road-privacy-policy', ios: true, virtualItems: true, community: true, ai: true } as const;

export default function TradeRoadTermsOfUse() {
  return (
    <TermsPage
      versions={[
        { ...shared, lang: 'en', updated: 'December 30, 2026',
          about: 'Trade Road Online is an online fantasy role-playing game with hunting, trade, caravans and companies. It needs an internet connection and an account.',
          age: 'You must be at least 13 years old. In the EU/EEA you must be at least 16 or have the consent of a parent or guardian.',
          extra: [{ title: 'Risk in the game', body: ['Players can rob each other’s caravans, and fusing equipment can damage or destroy it. Both are part of the game. The Auto Hunt built into the game is allowed; bots and scripts from outside are not.'] }] },
        { ...shared, lang: 'de', updated: '30. Dezember 2026',
          about: 'Trade Road Online ist ein Online-Fantasy-Rollenspiel mit Jagd, Handel, Karawanen und Kompanien. Es braucht eine Internetverbindung und ein Konto.',
          age: 'Du musst mindestens 13 Jahre alt sein. In der EU und im EWR musst du mindestens 16 sein oder die Zustimmung eines Elternteils oder Sorgeberechtigten haben.',
          extra: [{ title: 'Risiko im Spiel', body: ['Spieler können die Karawanen anderer überfallen, und beim Verschmelzen kann Ausrüstung beschädigt oder zerstört werden. Beides gehört zum Spiel. Die eingebaute automatische Jagd ist erlaubt, Bots und Skripte von außen sind es nicht.'] }] },
        { ...shared, lang: 'tr', updated: '30 Aralık 2026',
          about: 'Trade Road Online; avlanma, ticaret, kervan ve şirketlerin olduğu çevrim içi bir fantastik rol yapma oyunudur. İnternet bağlantısı ve hesap gerektirir.',
          age: 'En az 13 yaşında olmalısın. AB/AEA ülkelerinde en az 16 yaşında olmalı ya da ebeveyninin veya velinin onayını almalısın.',
          extra: [{ title: 'Oyundaki risk', body: ['Oyuncular birbirlerinin kervanlarını soyabilir, ekipman birleştirirken eşyan hasar görebilir veya yok olabilir. İkisi de oyunun parçasıdır. Oyunun kendi otomatik avı serbesttir; dışarıdan bot ve betik kullanmak yasaktır.'] }] },
      ]}
    />
  );
}
