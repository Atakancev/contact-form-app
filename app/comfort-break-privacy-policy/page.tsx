import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PrivacyCore } from '../legal-core';

export const metadata: Metadata = {
  title: 'Comfort Break: Privacy Policy / Datenschutz / Gizlilik',
  description: 'What Comfort Break (Pinkelpause, İhtiyaç Molası) stores on your phone and on its server, and how optional videos and purchases work.',
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';
const google = <a href="https://policies.google.com/technologies/partner-sites" className={link}>policies.google.com/technologies/partner-sites</a>;
type Part = [string, ReactNode];

const tr: Part[] = [
  ['Oyunu kim sunuyor', <p key="a">İhtiyaç Molası&apos;nı Atakan Cevik (CK-Labs, Almanya) sunar ve burada anlatılan verilerden sorumludur. Soruların için: info@ck-labs.de.</p>],
  ['Kısaca', <p key="a">Üye olman gerekmez. Oyun, kaydını koruyan rastgele bir oyuncu numarası kullanır ve adını, e-postanı, rehberini veya fotoğraflarını istemez. İsteğe bağlı satın alımlar ve yalnızca sen istersen oynayan videolar vardır.</p>],
  ['Telefonunda duran veriler', <p key="a">Oyun kaydın, ayarların, satın alımların fiş numaraları ve oyuncu hesabının anahtarı telefonunda durur. Telefonunun kendi yedeği (iCloud, Google) bunları içerebilir. iPhone&apos;da hesap anahtarı Anahtar Zinciri&apos;nde kalır; böylece oyunu silip yeniden yüklersen kaydın geri gelir.</p>],
  ['Sunucumuzdaki veriler', <p key="a">İnternet varken oyun şunları sunucumuza gönderir: rastgele bir oyuncu numarası ve kısa bir oyuncu kodu, oyun kaydın (satın alımların fiş numaralarıyla birlikte) ve son yedi güne kadar günlük yedekleri. Böylece telefonun bozulsa da kaydın kaybolmaz. Ayrıca her gün ne kadar ve kaç kez oynandığını, oyunun hangi aşamalarına gelindiğini, oyun sürümünü ve sistemi (iOS, Android veya tarayıcı) kaydederiz; bununla oyunun nasıl kullanıldığını görür ve onu geliştiririz. Bu bilgiler reklam için kullanılmaz. Oyun çökerse hatanın koddaki yeri, hata mesajı, sürüm ve sistem gönderilir; oyuncu numarası gönderilmez.</p>],
  ['Saklama ve silme', <p key="a">Oynama süreleri 400 gün, çökme raporları 90 gün sonra silinir. Diğer her şey hesabınla birlikte silinir: ayarlarda &quot;Verilerimi sil&quot; veya oyuncu kodunla info@ck-labs.de adresine bir e-posta yeter. Oyunu yalnızca telefondan kaldırmak sunucudaki kaydı silmez. Veritabanının kurtarma kopyalarında silinen veriler en fazla 30 gün daha durabilir.</p>],
  ['Satın alımlar', <p key="a">Ödemeyi Apple App Store veya Google Play alır. Ödeme bilgilerini görmeyiz. Sunucumuz, satın alımın gerçek olup olmadığını Apple’a veya Google’a sorar; fiş numarasını, ürünü ve zamanı oyuncu numaranla birlikte saklar.</p>],
  ['Videolar (reklam)', <p key="a">Reklam yalnızca sen bir video hediyesine dokununca oynar. Videoları Google AdMob sağlar. Beklemeyesin diye oyun bir videoyu önceden yükler; Google daha o anda cihaz kimliklerini, IP adresini ve ondan çıkan yaklaşık konumu, kullanım ve tanılama verilerini işleyebilir. Yasanın gerektirdiği yerde oyun ilk videoyu yüklemeden önce iznini sorar; kararını ayarlardaki &quot;Reklam izinleri&quot; ile değiştirebilirsin. &quot;Videosuz&quot; satın alanlarda video yüklenmez. Ayrıntılar: {google}.</p>],
  ['Hukuki dayanak ve alıcılar', <p key="a">Oyun kaydı ve satın alımlar: sözleşme (GDPR m. 6/1-b). Oynama süreleri, aşamalar ve çökme raporları: oyunu geliştirme ve hatasız tutma yönündeki meşru menfaatimiz (GDPR m. 6/1-f); buna itiraz edebilirsin. Reklam: iznin (GDPR m. 6/1-a). Alıcılar Apple, Google ve sunucumuzu bizim adımıza işleten Cloudflare&apos;dir. Cloudflare bağlantı sırasında IP adresini işler; biz onu oyunun veritabanına kaydetmeyiz.</p>],
  ['Çocuklar', <p key="a">Oyun 13 yaş ve üzeri içindir, çocuklara yönelik değildir.</p>],
];

const de: Part[] = [
  ['Wer das Spiel anbietet', <p key="a">Pinkelpause wird von Atakan Cevik (CK-Labs, Deutschland) angeboten, der auch für die hier beschriebenen Daten verantwortlich ist. Fragen an: info@ck-labs.de.</p>],
  ['Kurz gesagt', <p key="a">Du musst dich nicht anmelden. Das Spiel legt eine zufällige Spielernummer an, damit dein Spielstand sicher ist. Es fragt nie nach Name, E-Mail, Kontakten oder Fotos. Es gibt freiwillige Käufe und Videos, die nur laufen, wenn du sie antippst.</p>],
  ['Daten auf deinem Handy', <p key="a">Spielstand, Einstellungen, die Belegnummern deiner Käufe und der Schlüssel zu deinem Spielerkonto liegen auf deinem Handy. Die Sicherung des Handys (iCloud, Google) kann sie enthalten. Auf dem iPhone bleibt der Schlüssel im Schlüsselbund: Wer das Spiel löscht und neu installiert, bekommt so seinen Spielstand zurück.</p>],
  ['Daten auf unserem Server', <p key="a">Mit Internetverbindung schickt das Spiel an unseren Server: eine zufällige Spielernummer und einen kurzen Spielercode, deinen Spielstand (samt den Belegnummern deiner Käufe) und bis zu sieben tägliche Sicherungen davon. So geht nichts verloren, wenn das Handy kaputtgeht. Außerdem speichern wir, wie lange und wie oft an einem Tag gespielt wurde, welche Stellen im Spiel erreicht wurden, die Version und das System (iOS, Android oder Browser). Daran sehen wir, wie das Spiel genutzt wird, und verbessern es. Für Werbung verwenden wir das nicht. Stürzt das Spiel ab, werden die Stelle im Code, die Fehlermeldung, die Version und das System gesendet, ohne Spielernummer.</p>],
  ['Speicherdauer und Löschen', <p key="a">Spielzeiten löschen wir nach 400 Tagen, Absturzberichte nach 90 Tagen. Alles andere verschwindet mit deinem Konto: in den Einstellungen unter &quot;Meine Daten löschen&quot; oder per E-Mail mit deinem Spielercode an info@ck-labs.de. Nur die App zu löschen, löscht den Spielstand auf dem Server nicht. In den Wiederherstellungskopien der Datenbank können gelöschte Daten noch bis zu 30 Tage liegen.</p>],
  ['Käufe', <p key="a">Bezahlt wird über den Apple App Store oder Google Play. Deine Zahlungsdaten sehen wir nicht. Unser Server fragt bei Apple oder Google nach, ob ein Kauf echt ist, und speichert Belegnummer, Artikel und Zeitpunkt zu deiner Spielernummer.</p>],
  ['Videos (Werbung)', <p key="a">Werbung läuft nur, wenn du ein Videogeschenk antippst. Die Videos kommen von Google AdMob. Damit du nicht warten musst, lädt das Spiel eins im Voraus. Schon dabei kann Google Gerätekennungen, die IP-Adresse und den daraus abgeleiteten ungefähren Standort sowie Nutzungs- und Diagnosedaten verarbeiten. Wo das Gesetz es verlangt, fragt das Spiel vor dem ersten Laden nach deiner Einwilligung. In den Einstellungen kannst du sie unter &quot;Werbe-Einwilligung&quot; ändern. Wer &quot;Ohne Videos&quot; gekauft hat, bekommt keine Videos mehr geladen. Mehr dazu: {google}.</p>],
  ['Rechtsgrundlage und Empfänger', <p key="a">Spielstand und Käufe: Vertrag (Art. 6 Abs. 1 lit. b DSGVO). Spielzeiten, erreichte Stellen und Absturzberichte: unser berechtigtes Interesse, das Spiel zu verbessern und Fehler zu beheben (Art. 6 Abs. 1 lit. f DSGVO); dem kannst du widersprechen. Werbung: deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Empfänger sind Apple, Google und Cloudflare, das unseren Server in unserem Auftrag betreibt. Cloudflare verarbeitet beim Verbinden deine IP-Adresse; in der Datenbank des Spiels speichern wir sie nicht.</p>],
  ['Kinder', <p key="a">Das Spiel ist ab 13 Jahren gedacht und richtet sich nicht an Kinder.</p>],
];

const en: Part[] = [
  ['Who provides the game', <p key="a">Comfort Break is provided by Atakan Cevik, trading as CK-Labs, Germany, who is the controller of the data described here. Questions: info@ck-labs.de.</p>],
  ['The short version', <p key="a">There is nothing to sign up for. The game creates a random player number so that your progress is safe. It never asks for your name, e-mail address, contacts or photos. There are optional purchases, and videos that play only when you ask for one.</p>],
  ['Data on your phone', <p key="a">Your saved game, your settings, the receipt numbers of purchases and the key to your player account are kept on your phone. Your phone&apos;s own backup (iCloud, Google) may include them. On an iPhone the key stays in the Keychain, so your progress comes back if you delete the game and install it again.</p>],
  ['Data on our server', <p key="a">When there is a connection, the game sends our server a random player number and a short player code, your saved game (including the receipt numbers of purchases) and up to seven daily backups of it, so that nothing is lost if your phone breaks. We also record how long and how often the game is played each day, which points in the game were reached, the version, and the system (iOS, Android or browser). We use this to see how the game is used and to improve it, not for advertising. If the game crashes, it sends the place in the code, the error message, the version and the system, without your player number.</p>],
  ['How long we keep it, and deleting it', <p key="a">Play time is deleted after 400 days and crash reports after 90 days. Everything else goes with your account: use &quot;Delete my data&quot; in the settings, or e-mail info@ck-labs.de with your player code. Deleting only the app does not delete the saved game on the server. Deleted data may remain in the database&apos;s recovery copies for up to 30 days.</p>],
  ['Purchases', <p key="a">Purchases are paid through the Apple App Store or Google Play. We never see your payment details. Our server asks Apple or Google whether a purchase is genuine and stores its receipt number, the item and the time with your player number.</p>],
  ['Videos (ads)', <p key="a">An ad plays only when you tap a video present. The videos come from Google AdMob. The game loads one in advance so that you don&apos;t have to wait. From that moment, Google may process device identifiers, your IP address and the approximate location derived from it, and usage and diagnostic data. Where the law requires it, the game asks for your consent before it loads the first one, and you can change your choice in the settings under &quot;Advert consent&quot;. Once you have bought &quot;No videos&quot;, no videos are loaded. Details: {google}.</p>],
  ['Legal basis and recipients', <p key="a">Saved game and purchases: contract (Art. 6(1)(b) GDPR). Play time, points reached and crash reports: our legitimate interest in improving the game and fixing faults (Art. 6(1)(f) GDPR), to which you can object. Ads: your consent (Art. 6(1)(a) GDPR). The recipients are Apple, Google and Cloudflare, which runs our server on our behalf. Cloudflare processes your IP address when you connect; we do not store it in the game&apos;s database.</p>],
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
        <Policy lang="en" title="Privacy Policy" date="Last updated December 31, 2026" parts={en} />
        <Policy lang="de" title="Datenschutzerklärung" date="Stand: 31. Dezember 2026" parts={de} />
        <Policy lang="tr" title="Gizlilik Politikası" date="Son güncelleme: 31 Aralık 2026" parts={tr} />
      </div>
    </main>
  );
}
