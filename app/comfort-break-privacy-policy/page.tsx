import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PrivacyCore } from '../legal-core';

export const metadata: Metadata = {
  title: 'Comfort Break: Privacy Policy / Datenschutz / Gizlilik',
  description: 'What Comfort Break (Pinkelpause, İhtiyaç Molası) stores on your phone, and how optional videos and purchases work.',
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';
const google = <a href="https://policies.google.com/technologies/partner-sites" className={link}>policies.google.com/technologies/partner-sites</a>;
type Part = [string, ReactNode];

const tr: Part[] = [
  ['Oyunu kim sunuyor', <p key="a">İhtiyaç Molası&apos;nı Atakan Cevik (CK-Labs, Almanya) sunar ve burada anlatılan verilerden sorumludur. Soruların için: info@ck-labs.de.</p>],
  ['Kısaca', <p key="a">Kayıt yok, hesap yok, kendi sunucumuz yok. Oyun adını, e-postanı, rehberini veya fotoğraflarını istemez. İsteğe bağlı satın alımlar ve yalnızca sen istersen oynayan videolar vardır.</p>],
  ['Telefonunda duran veriler', <p key="a">Oyun kaydın, ayarların ve satın alımların fiş numaraları yalnızca telefonunda durur. Telefonunun kendi yedeği (iCloud, Google) bunları içerebilir. Hepsini silmek için oyunu telefonundan kaldır.</p>],
  ['Satın alımlar', <p key="a">Ödemeyi Apple App Store veya Google Play alır. Ödeme bilgilerini görmeyiz.</p>],
  ['Videolar (reklam)', <p key="a">Reklam yalnızca sen bir video hediyesine dokununca oynar. Videoları Google AdMob sağlar. Beklemeyesin diye oyun bir videoyu önceden yükler; Google daha o anda cihaz kimliklerini, IP adresini ve ondan çıkan yaklaşık konumu, kullanım ve tanılama verilerini işleyebilir. Yasanın gerektirdiği yerde oyun ilk videoyu yüklemeden önce iznini sorar; kararını ayarlardaki &quot;Reklam izinleri&quot; ile değiştirebilirsin. &quot;Videosuz&quot; satın alanlarda video yüklenmez. Ayrıntılar: {google}.</p>],
  ['Hukuki dayanak ve alıcılar', <p key="a">Satın alımlar: sözleşme (GDPR m. 6/1-b). Reklam: iznin (GDPR m. 6/1-a). Alıcılar Apple ve Google&apos;dır.</p>],
  ['Çocuklar', <p key="a">Oyun 13 yaş ve üzeri içindir, çocuklara yönelik değildir.</p>],
];

const de: Part[] = [
  ['Wer das Spiel anbietet', <p key="a">Pinkelpause wird von Atakan Cevik (CK-Labs, Deutschland) angeboten, der auch für die hier beschriebenen Daten verantwortlich ist. Fragen an: info@ck-labs.de.</p>],
  ['Kurz gesagt', <p key="a">Keine Anmeldung, kein Konto, kein eigener Server. Das Spiel fragt nie nach Name, E-Mail, Kontakten oder Fotos. Es gibt freiwillige Käufe und Videos, die nur laufen, wenn du sie antippst.</p>],
  ['Daten auf deinem Handy', <p key="a">Spielstand, Einstellungen und die Belegnummern deiner Käufe liegen nur auf deinem Handy. Die Sicherung des Handys (iCloud, Google) kann sie enthalten. Wer alles löschen will, löscht die App.</p>],
  ['Käufe', <p key="a">Bezahlt wird über den Apple App Store oder Google Play. Deine Zahlungsdaten sehen wir nicht.</p>],
  ['Videos (Werbung)', <p key="a">Werbung läuft nur, wenn du ein Videogeschenk antippst. Die Videos kommen von Google AdMob. Damit du nicht warten musst, lädt das Spiel eins im Voraus. Schon dabei kann Google Gerätekennungen, die IP-Adresse und den daraus abgeleiteten ungefähren Standort sowie Nutzungs- und Diagnosedaten verarbeiten. Wo das Gesetz es verlangt, fragt das Spiel vor dem ersten Laden nach deiner Einwilligung. In den Einstellungen kannst du sie unter &quot;Werbe-Einwilligung&quot; ändern. Wer &quot;Ohne Videos&quot; gekauft hat, bekommt keine Videos mehr geladen. Mehr dazu: {google}.</p>],
  ['Rechtsgrundlage und Empfänger', <p key="a">Käufe: Vertrag (Art. 6 Abs. 1 lit. b DSGVO). Werbung: deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Empfänger sind Apple und Google.</p>],
  ['Kinder', <p key="a">Das Spiel ist ab 13 Jahren gedacht und richtet sich nicht an Kinder.</p>],
];

const en: Part[] = [
  ['Who provides the game', <p key="a">Comfort Break is provided by Atakan Cevik, trading as CK-Labs, Germany, who is the controller of the data described here. Questions: info@ck-labs.de.</p>],
  ['The short version', <p key="a">No sign-up, no account, no server of our own. The game never asks for your name, e-mail address, contacts or photos. There are optional purchases, and videos that play only when you ask for one.</p>],
  ['Data on your phone', <p key="a">Your saved game, your settings and the receipt numbers of purchases stay on your phone. Your phone&apos;s own backup (iCloud, Google) may include them. To delete everything, delete the app.</p>],
  ['Purchases', <p key="a">Purchases are paid through the Apple App Store or Google Play. We never see your payment details.</p>],
  ['Videos (ads)', <p key="a">An ad plays only when you tap a video present. The videos come from Google AdMob. The game loads one in advance so that you don&apos;t have to wait. From that moment, Google may process device identifiers, your IP address and the approximate location derived from it, and usage and diagnostic data. Where the law requires it, the game asks for your consent before it loads the first one, and you can change your choice in the settings under &quot;Advert consent&quot;. Once you have bought &quot;No videos&quot;, no videos are loaded. Details: {google}.</p>],
  ['Legal basis and recipients', <p key="a">Purchases: contract (Art. 6(1)(b) GDPR). Ads: your consent (Art. 6(1)(a) GDPR). The recipients are Apple and Google.</p>],
  ['Children', <p key="a">The game is for players aged 13 and over and is not directed at children.</p>],
];

function Policy({ lang, title, date, parts }: { lang: 'en' | 'de' | 'tr'; title: string; date: string; parts: Part[] }) {
  return (
    <section lang={lang} id={lang} className="py-8">
      <h2 className="px-6 text-2xl font-bold tracking-tight">{title}</h2>
      <p className="mt-2 px-6 text-sm text-zinc-500">{date}</p>
      {parts.map(([heading, body]) => (
        <div key={heading} className="px-6 py-4">
          <h3 className="mb-2 font-semibold text-white">{heading}</h3>
          <div className="text-sm leading-relaxed text-zinc-400">{body}</div>
        </div>
      ))}
      <div className="px-6 py-4"><PrivacyCore lang={lang} /></div>
    </section>
  );
}

export default function ComfortBreakPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Comfort Break · Pinkelpause · İhtiyaç Molası</h1>
          <p className="text-sm"><a href="#en" className={link}>English</a> · <a href="#de" className={link}>Deutsch</a> · <a href="#tr" className={link}>Türkçe</a></p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl divide-y divide-white/10 px-4 py-4">
        <Policy lang="en" title="Privacy Policy" date="Last updated December 29, 2026" parts={en} />
        <Policy lang="de" title="Datenschutzerklärung" date="Stand: 29. Dezember 2026" parts={de} />
        <Policy lang="tr" title="Gizlilik Politikası" date="Son güncelleme: 29 Aralık 2026" parts={tr} />
      </div>
    </main>
  );
}
