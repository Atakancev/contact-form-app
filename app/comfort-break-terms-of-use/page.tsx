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
        { ...shared, app: 'Comfort Break', lang: 'en', updated: 'December 30, 2026',
          about: 'Comfort Break (in German Pinkelpause, in Turkish İhtiyaç Molası) is a free game about running motorway services. It can be played offline and needs no sign-up. When there is a connection, the game creates an anonymous player account to back up your saved game. Money, loans and shares in the game are invented.',
          age: 'The game is for players aged 13 and over. If the law where you live sets a higher minimum age, that age applies.',
          purchases: { items: 'golden eggs, packs and "No videos"' },
          extra: [{ title: 'Your saved game', body: ['Your saved game is on your phone. When there is a connection, the game also keeps a copy on our server, with daily backups for up to seven days. The copy can be a little older than the game on your phone, and without a connection there is none. If you change phones, take your saved game with you using the code in the settings. Keep that code to yourself: anyone who has it can use your saved game. If you delete your data in the settings, the saved game, its backups and your golden eggs are gone for good. "No videos" can be restored through your Apple or Google account.'] }] },
        { ...shared, app: 'Pinkelpause', lang: 'de', updated: '30. Dezember 2026',
          about: 'Pinkelpause (englisch Comfort Break, türkisch İhtiyaç Molası) ist ein kostenloses Spiel über eine Raststätte. Es läuft auch offline und braucht keine Anmeldung. Mit Internetverbindung legt das Spiel ein anonymes Spielerkonto an, um deinen Spielstand zu sichern. Geld, Kredite und Aktien im Spiel sind erfunden.',
          age: 'Das Spiel ist für Spielerinnen und Spieler ab 13 Jahren. Gilt in deinem Land ein höheres Mindestalter, ist dieses maßgeblich.',
          purchases: { items: 'goldene Eier, Pakete und „Ohne Videos“' },
          extra: [{ title: 'Dein Spielstand', body: ['Dein Spielstand liegt auf deinem Handy. Mit Internetverbindung legt das Spiel zusätzlich eine Kopie auf unserem Server ab, dazu tägliche Sicherungen für bis zu sieben Tage. Die Kopie kann etwas älter sein als der Stand auf dem Handy, und ohne Verbindung gibt es keine. Beim Wechsel auf ein neues Handy nimmst du den Spielstand mit dem Code aus den Einstellungen mit. Gib diesen Code nicht weiter: Wer ihn hat, kann deinen Spielstand nutzen. Löschst du in den Einstellungen deine Daten, sind Spielstand, Sicherungen und goldene Eier endgültig weg. „Ohne Videos“ lässt sich über dein Apple- oder Google-Konto wiederherstellen.'] }] },
        { ...shared, app: 'İhtiyaç Molası', lang: 'tr', updated: '30 Aralık 2026',
          about: 'İhtiyaç Molası (İngilizcesi Comfort Break, Almancası Pinkelpause), dinlenme tesisi işlettiğin ücretsiz bir oyundur. İnternetsiz de oynanır ve üyelik istemez. İnternet varken oyun, kaydını yedeklemek için anonim bir oyuncu hesabı açar. Oyundaki para, kredi ve hisseler hayal ürünüdür.',
          age: 'Oyun 13 yaş ve üzeri içindir. Yaşadığın ülkede daha yüksek bir yaş sınırı varsa o geçerlidir.',
          purchases: { items: 'altın yumurta, paketler ve “Videosuz”' },
          extra: [{ title: 'Oyun kaydın', body: ['Oyun kaydın telefonunda durur. İnternet varken oyun sunucumuzda da bir kopya ve en fazla yedi günlük yedek tutar. Bu kopya telefonundakinden biraz eski olabilir; bağlantı yoksa kopya da olmaz. Telefon değiştirirken kaydını ayarlardaki kodla taşıyabilirsin. Kodu kimseyle paylaşma: Kodu bilen kaydını kullanabilir. Ayarlardan verilerini silersen kaydın, yedeklerin ve altın yumurtaların kalıcı olarak silinir. “Videosuz” ise Apple veya Google hesabın üzerinden geri yüklenebilir.'] }] },
      ]}
    />
  );
}
