import type { Metadata } from 'next';
import { TermsPage, type Sec } from '../legal-core';

export const metadata: Metadata = {
  title: 'MafiaX Terms of Use | CK Labs',
  description: 'Terms of Use for MafiaX (18+) in English, German and Turkish: fictional crime game, Diamonds and VIP, simulated crypto and stocks, chat rules, moderation, liability and contact.',
};

// The app bundles the same texts (ios-native/MafiaXx/Legal in mafiax-flutter): change both together.
const en: Sec[] = [
  { title: 'A fictional crime game', body: [
    'MafiaX is fiction for adults. Crimes, violence, weapons and organisations in the game are invented and meant as entertainment. We do not approve of or encourage real crime. Similarities with real people or groups are not intended.',
    'You may not use the game to plan, prepare, offer or glorify real unlawful acts, or to threaten real people.',
  ] },
  { title: 'No real money, no real crypto', body: [
    'The crypto exchange, stocks, the Daily Chart and similar features are simulations with in-game values only. You cannot win or cash out money, crypto-assets or anything of real value. Names such as "Bitcoin" only label a game item. Success in the game says nothing about success in real investing, and nothing in the game is investment advice.',
    'Where Diamonds can be used for a random reward, the chances are shown before you use them.',
  ] },
  { title: 'Diamonds and VIP', body: [
    'Diamonds are premium in-game currency. They can only be used inside MafiaX for the functions shown with their price. VIP is a subscription with the benefits shown before purchase. Neither can be transferred, resold or paid out.',
  ] },
  { title: 'Messages in the game', body: [
    'Chats and private messages are stored on our servers and are not end-to-end encrypted. Authorised members of our team may look at them where this is necessary: after a report, on concrete suspicion of abuse or fraud, or where the law requires it. Do not send anything confidential.',
  ] },
];

const de: Sec[] = [
  { title: 'Ein erfundenes Krimispiel', body: [
    'MafiaX ist Fiktion für Erwachsene. Verbrechen, Gewalt, Waffen und Organisationen im Spiel sind erfunden und dienen der Unterhaltung. Wir billigen oder fördern keine echten Straftaten. Ähnlichkeiten mit echten Personen oder Gruppen sind nicht beabsichtigt.',
    'Du darfst das Spiel nicht nutzen, um echte Straftaten zu planen, vorzubereiten, anzubieten oder zu verherrlichen oder echte Menschen zu bedrohen.',
  ] },
  { title: 'Kein echtes Geld, keine echten Kryptowerte', body: [
    'Kryptobörse, Aktien, die Tägliche Belohnungstabelle und ähnliche Funktionen sind Simulationen, in denen es nur um Spielwerte geht. Du kannst weder Geld noch Kryptowerte noch sonst etwas von echtem Wert gewinnen oder auszahlen lassen. Namen wie „Bitcoin“ bezeichnen nur einen Spielgegenstand. Erfolg im Spiel sagt nichts über Erfolg bei echten Geldanlagen aus, und nichts im Spiel ist eine Anlageberatung.',
    'Wo du Diamanten für eine zufällige Belohnung einsetzen kannst, siehst du die Chancen vorher.',
  ] },
  { title: 'Diamanten und VIP', body: [
    'Diamanten sind eine Premium-Spielwährung. Du kannst sie nur in MafiaX für die Funktionen einsetzen, bei denen ihr Preis angezeigt wird. VIP ist ein Abo mit den vor dem Kauf angezeigten Vorteilen. Beides kannst du nicht übertragen, weiterverkaufen oder dir auszahlen lassen.',
  ] },
  { title: 'Nachrichten im Spiel', body: [
    'Chats und private Nachrichten liegen auf unseren Servern und sind nicht Ende-zu-Ende-verschlüsselt. Befugte Mitglieder unseres Teams dürfen sie ansehen, wenn es nötig ist: nach einer Meldung, bei konkretem Verdacht auf Missbrauch oder Betrug oder wenn das Gesetz es verlangt. Sende nichts Vertrauliches.',
  ] },
];

const tr: Sec[] = [
  { title: 'Kurgusal bir suç oyunu', body: [
    'MafiaX yetişkinler için bir kurgudur. Oyundaki suçlar, şiddet, silahlar ve örgütler hayal ürünüdür ve eğlence amaçlıdır. Gerçek suçları onaylamıyor ve teşvik etmiyoruz. Gerçek kişi veya gruplarla benzerlik amaçlanmamıştır.',
    'Oyunu gerçek suçları planlamak, hazırlamak, teklif etmek veya övmek ya da gerçek kişileri tehdit etmek için kullanamazsın.',
  ] },
  { title: 'Gerçek para ve gerçek kripto yok', body: [
    'Kripto borsası, hisseler, Günlük Ödül Tablosu ve benzeri özellikler yalnızca oyun içi değerlerle çalışan simülasyonlardır. Para, kripto varlık veya gerçek değeri olan başka bir şey kazanamaz ya da çekemezsin. “Bitcoin” gibi adlar yalnızca bir oyun öğesini gösterir. Oyundaki başarı gerçek yatırımda başarı anlamına gelmez ve oyundaki hiçbir şey yatırım tavsiyesi değildir.',
    'Elmaslarla rastgele bir ödül alınabilen yerlerde olasılıklar önceden gösterilir.',
  ] },
  { title: 'Elmaslar ve VIP', body: [
    'Elmaslar oyunun özel para birimidir. Yalnızca MafiaX içinde, fiyatı elmasla gösterilen işlevler için kullanılabilir. VIP, avantajları satın almadan önce gösterilen bir aboneliktir. İkisi de devredilemez, yeniden satılamaz veya paraya çevrilemez.',
  ] },
  { title: 'Oyundaki mesajlar', body: [
    'Sohbetler ve özel mesajlar sunucularımızda saklanır ve uçtan uca şifreli değildir. Ekibimizin yetkili üyeleri bunlara yalnızca gerektiğinde bakabilir: bir şikâyetten sonra, somut kötüye kullanım veya dolandırıcılık şüphesinde ya da yasa gerektirdiğinde. Gizli bilgi gönderme.',
  ] },
];

const shared = { app: 'MafiaX', privacy: '/mafiax-privacy-policy', adultsOnly: true, ios: true, virtualItems: true, community: true, ai: true, ads: true } as const;

export default function MafiaXTermsOfUse() {
  return (
    <TermsPage
      versions={[
        { ...shared, lang: 'en', updated: 'December 25, 2026', extra: en,
          about: 'MafiaX is an online multiplayer game about a fictional underworld, for iOS and Android. The basic game is free.',
          age: 'MafiaX is only for people aged 18 and over. By creating an account you confirm that you are at least 18. We close accounts of younger players when we learn about them.',
          purchases: { items: 'Diamonds and a VIP subscription', subscription: true } },
        { ...shared, lang: 'de', updated: '25. Dezember 2026', extra: de,
          about: 'MafiaX ist ein Online-Mehrspielerspiel über eine erfundene Unterwelt für iOS und Android. Das Grundspiel ist kostenlos.',
          age: 'MafiaX ist nur für Personen ab 18 Jahren. Mit dem Anlegen eines Kontos bestätigst du, dass du mindestens 18 bist. Erfahren wir von Konten jüngerer Spieler, schließen wir sie.',
          purchases: { items: 'Diamanten und ein VIP-Abo', subscription: true } },
        { ...shared, lang: 'tr', updated: '25 Aralık 2026', extra: tr,
          about: 'MafiaX, kurgusal bir yeraltı dünyasını konu alan, iOS ve Android için çevrimiçi çok oyunculu bir oyundur. Temel oyun ücretsizdir.',
          age: 'MafiaX yalnızca 18 yaş ve üzeri içindir. Hesap açarak en az 18 yaşında olduğunu onaylarsın. Daha küçük oyuncuların hesaplarını öğrendiğimizde kapatırız.',
          purchases: { items: 'elmaslar ve VIP aboneliği', subscription: true } },
      ]}
    />
  );
}
