export type WaitlistLocale = 'en' | 'de' | 'tr';

export const WAITLIST_LOCALES: WaitlistLocale[] = ['en', 'de', 'tr'];

export const PLAY_CLOSED_TEST_URL = 'https://play.google.com/apps/testing/com.cklabs.crownx';

export function waitlistPath(locale: WaitlistLocale) {
  return locale === 'en' ? '/crownx-waitlist' : `/crownx-waitlist/${locale}`;
}

type Copy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  points: string[];
  emailLabel: string;
  emailPlaceholder: string;
  consent: string;
  privacyLink: string;
  submit: string;
  sending: string;
  successTitle: string;
  successBody: string;
  invalidEmail: string;
  needConsent: string;
  needCaptcha: string;
  genericError: string;
  androidNow: string;
  androidLink: string;
  updatesLink: string;
};

export const COPY: Record<WaitlistLocale, Copy> = {
  en: {
    metaTitle: 'Join the CrownX waitlist – medieval kingdom strategy game',
    metaDescription:
      'CrownX is a medieval kingdom strategy game about building your town, raiding on the world map and growing with your guild. Join the waitlist to hear when it opens.',
    eyebrow: 'CrownX · Waitlist',
    title: 'Build a kingdom. Grow it with your guild.',
    lead:
      'CrownX is a medieval strategy game where you upgrade your town, plan raids on the world map and work with a guild on shared goals. Leave your email and we will tell you when CrownX opens to more players.',
    points: [
      'Guild Help shortens upgrade and research timers for every member.',
      'Royal Road progress fills a weekly guild chest with gold and gems.',
      'Relics on the world map give the whole guild a bonus.',
    ],
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    consent:
      'I agree that CK-Labs may email me about the CrownX launch and test access. I can unsubscribe at any time.',
    privacyLink: 'Privacy policy',
    submit: 'Join the waitlist',
    sending: 'Joining…',
    successTitle: 'You are on the list.',
    successBody: 'We will email you when CrownX opens to more players. Nothing else is needed for now.',
    invalidEmail: 'Please enter a valid email address.',
    needConsent: 'Please tick the box so we are allowed to email you.',
    needCaptcha: 'Please complete the human check.',
    genericError: 'Something went wrong. Please try again.',
    androidNow: 'On Android and can’t wait?',
    androidLink: 'Join the Google Play closed test',
    updatesLink: 'Read CrownX guides and updates',
  },
  de: {
    metaTitle: 'CrownX-Warteliste – Strategiespiel mit mittelalterlichem Königreich',
    metaDescription:
      'CrownX ist ein mittelalterliches Strategiespiel: Stadt ausbauen, auf der Weltkarte plündern und mit deiner Gilde wachsen. Trag dich ein und erfahre, wann es losgeht.',
    eyebrow: 'CrownX · Warteliste',
    title: 'Bau ein Königreich auf. Wachse mit deiner Gilde.',
    lead:
      'CrownX ist ein mittelalterliches Strategiespiel: Du baust deine Stadt aus, planst Raubzüge auf der Weltkarte und verfolgst mit deiner Gilde gemeinsame Ziele. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald CrownX für mehr Spieler öffnet.',
    points: [
      'Gildenhilfe verkürzt Bau- und Forschungstimer für alle Mitglieder.',
      'Fortschritt auf der Königsstraße füllt jede Woche eine Gildentruhe mit Gold und Edelsteinen.',
      'Reliquien auf der Weltkarte geben der ganzen Gilde einen Bonus.',
    ],
    emailLabel: 'E-Mail-Adresse',
    emailPlaceholder: 'du@beispiel.de',
    consent:
      'Ich bin einverstanden, dass CK-Labs mir E-Mails zum Start von CrownX und zum Testzugang schickt. Ich kann mich jederzeit abmelden.',
    privacyLink: 'Datenschutzerklärung',
    submit: 'Auf die Warteliste',
    sending: 'Wird eingetragen…',
    successTitle: 'Du stehst auf der Liste.',
    successBody: 'Wir schreiben dir, sobald CrownX für mehr Spieler öffnet. Mehr musst du gerade nicht tun.',
    invalidEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
    needConsent: 'Bitte setz das Häkchen, damit wir dir schreiben dürfen.',
    needCaptcha: 'Bitte schließ die Sicherheitsprüfung ab.',
    genericError: 'Etwas ist schiefgelaufen. Bitte versuch es noch einmal.',
    androidNow: 'Du nutzt Android und willst nicht warten?',
    androidLink: 'Am geschlossenen Test auf Google Play teilnehmen',
    updatesLink: 'CrownX-Guides und Neuigkeiten lesen',
  },
  tr: {
    metaTitle: 'CrownX bekleme listesi – ortaçağ krallık strateji oyunu',
    metaDescription:
      'CrownX bir ortaçağ strateji oyunu: kasabanı geliştir, dünya haritasında yağma yap ve loncanla büyü. Bekleme listesine katıl, oyun açıldığında haber verelim.',
    eyebrow: 'CrownX · Bekleme listesi',
    title: 'Krallığını kur. Loncanla birlikte büyüt.',
    lead:
      'CrownX bir ortaçağ strateji oyunu: kasabanı geliştirir, dünya haritasında yağma planlar ve loncanla ortak hedefler için çalışırsın. E-posta adresini bırak, CrownX daha fazla oyuncuya açıldığında sana haber verelim.',
    points: [
      'Lonca Yardımı tüm üyelerin yükseltme ve araştırma sürelerini kısaltır.',
      'Kraliyet Yolu ilerlemen her hafta loncanın altın ve elmas sandığını doldurur.',
      'Dünya haritasındaki emanetler tüm loncaya bonus verir.',
    ],
    emailLabel: 'E-posta adresi',
    emailPlaceholder: 'sen@ornek.com',
    consent:
      'CK-Labs’in bana CrownX’in çıkışı ve test erişimi hakkında e-posta göndermesini kabul ediyorum. İstediğim zaman abonelikten çıkabilirim.',
    privacyLink: 'Gizlilik politikası',
    submit: 'Bekleme listesine katıl',
    sending: 'Ekleniyor…',
    successTitle: 'Listedesin.',
    successBody: 'CrownX daha fazla oyuncuya açıldığında sana e-posta göndereceğiz. Şimdilik başka bir şey yapmana gerek yok.',
    invalidEmail: 'Lütfen geçerli bir e-posta adresi gir.',
    needConsent: 'Sana e-posta gönderebilmemiz için lütfen kutucuğu işaretle.',
    needCaptcha: 'Lütfen insan doğrulamasını tamamla.',
    genericError: 'Bir sorun oluştu. Lütfen tekrar dene.',
    androidNow: 'Android kullanıyorsun ve beklemek istemiyor musun?',
    androidLink: 'Google Play kapalı testine katıl',
    updatesLink: 'CrownX rehberlerini ve haberlerini oku',
  },
};
