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
  alreadyBody: string;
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
    successTitle: 'Check your inbox.',
    successBody: 'We sent you an email. Click the link in it to confirm your spot on the CrownX waitlist. If you don’t see it, check your spam folder.',
    alreadyBody: 'This address is already on the CrownX waitlist, or we sent a confirmation link a few minutes ago. Check your inbox and spam folder.',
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
    successTitle: 'Schau in dein Postfach.',
    successBody: 'Wir haben dir eine E-Mail geschickt. Klick auf den Link darin, um deinen Platz auf der CrownX-Warteliste zu bestätigen. Nichts gekommen? Schau im Spam-Ordner nach.',
    alreadyBody: 'Diese Adresse steht schon auf der CrownX-Warteliste, oder wir haben dir vor ein paar Minuten einen Bestätigungslink geschickt. Schau in dein Postfach und in den Spam-Ordner.',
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
    successTitle: 'Gelen kutunu kontrol et.',
    successBody: 'Sana bir e-posta gönderdik. CrownX bekleme listesindeki yerini onaylamak için içindeki bağlantıya tıkla. Göremiyorsan spam klasörüne bak.',
    alreadyBody: 'Bu adres zaten CrownX bekleme listesinde ya da birkaç dakika önce bir onay bağlantısı gönderdik. Gelen kutunu ve spam klasörünü kontrol et.',
    invalidEmail: 'Lütfen geçerli bir e-posta adresi gir.',
    needConsent: 'Sana e-posta gönderebilmemiz için lütfen kutucuğu işaretle.',
    needCaptcha: 'Lütfen insan doğrulamasını tamamla.',
    genericError: 'Bir sorun oluştu. Lütfen tekrar dene.',
    androidNow: 'Android kullanıyorsun ve beklemek istemiyor musun?',
    androidLink: 'Google Play kapalı testine katıl',
    updatesLink: 'CrownX rehberlerini ve haberlerini oku',
  },
};

type MailCopy = {
  subject: string; preheader: string; heading: string; body: string; button: string; ignore: string;
  unsubscribe: string; footer: string; imprint: string; privacy: string;
};

export const MAIL: Record<WaitlistLocale, MailCopy> = {
  en: {
    subject: 'Confirm your spot on the CrownX waitlist',
    preheader: 'One click and you are on the list.',
    heading: 'One click to join the CrownX waitlist',
    body: 'Thanks for signing up. Please confirm your email address so we can tell you when CrownX opens to more players and when test access is available.',
    button: 'Confirm my email',
    ignore: 'If you did not sign up, just ignore this email. You will not be added.',
    unsubscribe: 'Unsubscribe',
    footer: 'CK Labs', imprint: 'Imprint', privacy: 'Privacy',
  },
  de: {
    subject: 'Bestätige deinen Platz auf der CrownX-Warteliste',
    preheader: 'Ein Klick, und du stehst auf der Liste.',
    heading: 'Ein Klick zur CrownX-Warteliste',
    body: 'Danke für deine Anmeldung. Bitte bestätige deine E-Mail-Adresse, damit wir dir Bescheid geben dürfen, sobald CrownX für mehr Spieler öffnet und Testzugänge verfügbar sind.',
    button: 'E-Mail-Adresse bestätigen',
    ignore: 'Du hast dich nicht angemeldet? Dann ignoriere diese E-Mail einfach. Du wirst nicht eingetragen.',
    unsubscribe: 'Abmelden',
    footer: 'CK Labs', imprint: 'Impressum', privacy: 'Datenschutz',
  },
  tr: {
    subject: 'CrownX bekleme listesindeki yerini onayla',
    preheader: 'Tek tıkla listedesin.',
    heading: 'CrownX bekleme listesine tek tıkla katıl',
    body: 'Kaydolduğun için teşekkürler. CrownX daha fazla oyuncuya açıldığında ve test erişimi olduğunda sana haber verebilmemiz için lütfen e-posta adresini onayla.',
    button: 'E-postamı onayla',
    ignore: 'Kaydolmadıysan bu e-postayı yok say. Listeye eklenmeyeceksin.',
    unsubscribe: 'Abonelikten çık',
    footer: 'CK Labs', imprint: 'Künye', privacy: 'Gizlilik',
  },
};

type PageCopy = { confirmedTitle: string; confirmedBody: string; invalidTitle: string; invalidBody: string;
  unsubTitle: string; unsubBody: string; unsubButton: string; unsubDoneTitle: string; unsubDoneBody: string; back: string };

export const PAGES: Record<WaitlistLocale, PageCopy> = {
  en: {
    confirmedTitle: 'You are on the CrownX waitlist.', confirmedBody: 'Thanks for confirming. We will email you when CrownX opens to more players.',
    invalidTitle: 'This link no longer works.', invalidBody: 'It may have expired or already been used to unsubscribe. You can sign up again on the waitlist page.',
    unsubTitle: 'Leave the CrownX waitlist?', unsubBody: 'We will stop emailing you about CrownX.', unsubButton: 'Unsubscribe',
    unsubDoneTitle: 'You have been unsubscribed.', unsubDoneBody: 'We will not email you about CrownX again. You can rejoin any time.', back: 'Back to the CrownX waitlist',
  },
  de: {
    confirmedTitle: 'Du stehst auf der CrownX-Warteliste.', confirmedBody: 'Danke für die Bestätigung. Wir schreiben dir, sobald CrownX für mehr Spieler öffnet.',
    invalidTitle: 'Dieser Link funktioniert nicht mehr.', invalidBody: 'Er ist vielleicht abgelaufen oder wurde schon zum Abmelden benutzt. Du kannst dich auf der Wartelisten-Seite neu eintragen.',
    unsubTitle: 'Von der CrownX-Warteliste abmelden?', unsubBody: 'Wir schicken dir dann keine E-Mails mehr zu CrownX.', unsubButton: 'Abmelden',
    unsubDoneTitle: 'Du bist abgemeldet.', unsubDoneBody: 'Wir schreiben dir nicht mehr zu CrownX. Du kannst dich jederzeit wieder eintragen.', back: 'Zurück zur CrownX-Warteliste',
  },
  tr: {
    confirmedTitle: 'CrownX bekleme listesindesin.', confirmedBody: 'Onayladığın için teşekkürler. CrownX daha fazla oyuncuya açıldığında sana e-posta göndereceğiz.',
    invalidTitle: 'Bu bağlantı artık çalışmıyor.', invalidBody: 'Süresi dolmuş ya da abonelikten çıkmak için kullanılmış olabilir. Bekleme listesi sayfasından tekrar kaydolabilirsin.',
    unsubTitle: 'CrownX bekleme listesinden çıkmak mı istiyorsun?', unsubBody: 'Sana CrownX hakkında e-posta göndermeyi bırakacağız.', unsubButton: 'Abonelikten çık',
    unsubDoneTitle: 'Abonelikten çıktın.', unsubDoneBody: 'Sana CrownX hakkında bir daha e-posta göndermeyeceğiz. İstediğin zaman tekrar katılabilirsin.', back: 'CrownX bekleme listesine dön',
  },
};

export function toLocale(v: unknown): WaitlistLocale {
  return WAITLIST_LOCALES.includes(v as WaitlistLocale) ? (v as WaitlistLocale) : 'en';
}
