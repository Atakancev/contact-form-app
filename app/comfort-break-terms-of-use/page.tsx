import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: 'Comfort Break: Terms of Use / Nutzungsbedingungen / Kullanım Koşulları',
  description: 'Terms of Use for Comfort Break (Pinkelpause, İhtiyaç Molası): saved game, purchases, withdrawal, optional videos, liability and contact.',
};

const shared = { privacy: '/comfort-break-privacy-policy', ios: true, virtualItems: true, ads: true } as const;

export default function ComfortBreakTermsOfUse() {
  return (
    <TermsPage
      versions={[
        { ...shared, app: 'Comfort Break', lang: 'en', updated: 'December 29, 2026',
          about: 'Comfort Break (in German Pinkelpause, in Turkish İhtiyaç Molası) is a free game about running motorway services. It works offline and has no account. Money, loans and shares in the game are invented.',
          age: 'The game is for players aged 13 and over. If the law where you live sets a higher minimum age, that age applies.',
          purchases: { items: 'golden eggs, packs and "No videos"' },
          extra: [{ title: 'Your saved game', body: ['Your saved game is stored only on your phone. If you delete the app or lose the phone and have no backup of it, we cannot restore your progress or golden eggs, because we do not have a copy. "No videos" can be restored through your Apple or Google account.'] }] },
        { ...shared, app: 'Pinkelpause', lang: 'de', updated: '29. Dezember 2026',
          about: 'Pinkelpause (englisch Comfort Break, türkisch İhtiyaç Molası) ist ein kostenloses Spiel über eine Raststätte. Es läuft offline und hat kein Konto. Geld, Kredite und Aktien im Spiel sind erfunden.',
          age: 'Das Spiel ist für Spielerinnen und Spieler ab 13 Jahren. Gilt in deinem Land ein höheres Mindestalter, ist dieses maßgeblich.',
          purchases: { items: 'goldene Eier, Pakete und „Ohne Videos“' },
          extra: [{ title: 'Dein Spielstand', body: ['Dein Spielstand liegt nur auf deinem Handy. Wenn du die App löschst oder das Handy verlierst und keine Sicherung davon hast, können wir Fortschritt und goldene Eier nicht wiederherstellen, weil wir keine Kopie haben. „Ohne Videos“ lässt sich über dein Apple- oder Google-Konto wiederherstellen.'] }] },
        { ...shared, app: 'İhtiyaç Molası', lang: 'tr', updated: '29 Aralık 2026',
          about: 'İhtiyaç Molası (İngilizcesi Comfort Break, Almancası Pinkelpause), dinlenme tesisi işlettiğin ücretsiz bir oyundur. İnternetsiz oynanır, hesap istemez. Oyundaki para, kredi ve hisseler hayal ürünüdür.',
          age: 'Oyun 13 yaş ve üzeri içindir. Yaşadığın ülkede daha yüksek bir yaş sınırı varsa o geçerlidir.',
          purchases: { items: 'altın yumurta, paketler ve “Videosuz”' },
          extra: [{ title: 'Oyun kaydın', body: ['Oyun kaydın yalnızca telefonunda durur. Oyunu siler ya da telefonunu kaybedersen ve yedeğin yoksa ilerlemeni ve altın yumurtalarını geri getiremeyiz, çünkü bizde kopyası yok. “Videosuz” ise Apple veya Google hesabın üzerinden geri yüklenebilir.'] }] },
      ]}
    />
  );
}
