import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PrivacyCore } from '../legal-core';

export const metadata: Metadata = {
  title: 'Trade Road Online: Privacy Policy / Datenschutz / Gizlilik',
  description: 'Which data Trade Road Online stores for your account and hero, what other players see, and how chat checks work.',
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';
type Part = [string, ReactNode];

const tr: Part[] = [
  ['Oyunu kim sunuyor', <p key="a">Trade Road Online&apos;ı Atakan Cevik (CK-Labs, Almanya) sunar ve burada anlatılan verilerden sorumludur. Soruların için: info@ck-labs.de.</p>],
  ['Kısaca', <p key="a">E-posta adresi ve şifreyle bir hesap açman gerekir. Dünya ortak olduğu için kahramanın bizim sunucumuzda durur. Oyunda şu anda reklam, reklam takibi ve gerçek parayla satın alma yoktur. Verilerini satmayız.</p>],
  ['Hesap', <p key="a">E-posta adresini, bir hesap numarasını, kayıt ve giriş zamanlarını saklarız. Şifren yalnızca korunmuş (hash) hâlde saklanır; biz okuyamayız.</p>],
  ['Oyunun', <p key="a">Karakter adını, görünümünü, seviyeni, becerilerini, ekipmanını, altınını, evcil hayvanlarını, görevlerini, avlarını, yolculuklarını, kervanlarını, ticaretini, şirketini, arkadaşlarını ve en son ne zaman çevrim içi olduğunu saklarız. Oyunun doğru ve adil işlemesi için gereken işlem geçmişi de buna dahildir.</p>],
  ['Diğer oyuncular ne görür', <p key="a">Karakter adın, görünümün, seviyen, sıralaman, şirketin, çevrim içi durumun, görüş alanındaysan ortak yoldaki konumun, pazar ilanların ve satışların, ayrıca sohbete, yorumlara ve şirket metinlerine yazdıkların. Oralarda gerçek adını ve özel bilgilerini paylaşma.</p>],
  ['Sohbet denetimi ve oyun haberleri (yapay zekâ)', <p key="a">Sohbet mesajları, yorumlar, adlar ve şirket metinleri cinsel içerik, küfür ve nefret söylemi için otomatik denetlenir. Bunun için metin ABD&apos;deki <a href="https://openai.com/policies/privacy-policy/" className={link}>OpenAI</a> şirketine gönderilir. Bir mesaj şikâyet edilirse o mesaj ve çevresindeki bazı mesajlar da incelenir. Sonuçta metin silinebilir, ad değiştirilebilir ya da sohbetin bir süre durdurulabilir; bize yazarsan kararı bir insan yeniden inceler. Oyundaki günlük haberler de OpenAI ile, karakter adları içerebilen oyun istatistiklerinden yazılır. E-posta adresini göndermeyiz.</p>],
  ['Teknik veriler', <p key="a">Oyun bağlanırken sunucularımız IP adresini, zamanı ve cihaz ya da uygulama bilgisini kısa ömürlü kayıtlarda işler. Bu, oyunun güvenli çalışmasını sağlar.</p>],
  ['Telefonunda duran veriler', <p key="a">Oyun; giriş bilgini, ayarlarını ve indirilen oyun içeriğini telefonunda saklar. Rehberini, fotoğraflarını, kameranı veya konumunu istemez.</p>],
  ['Hizmet sağlayıcılar', <p key="a">Veritabanı ve giriş: <a href="https://supabase.com/privacy" className={link}>Supabase</a> (sunucular İrlanda&apos;da). Oyun sunucusu: <a href="https://www.hetzner.com/legal/privacy-policy" className={link}>Hetzner</a> (Almanya). OpenAI yukarıda anlatıldığı gibi metinleri denetler ve haberleri yazar. Uygulamayı Apple ve Google dağıtır. AB dışına veri aktarımı, AB-ABD Veri Gizliliği Çerçevesi&apos;ne veya AB standart sözleşme maddelerine dayanır.</p>],
  ['Hukuki dayanak', <p key="a">Hesap ve oyun: sözleşme (GDPR m. 6/1-b). Güvenlik, adil oyun ve metin denetimi: güvenli bir oyundaki meşru menfaatimiz (GDPR m. 6/1-f).</p>],
  ['Saklama süresi ve silme', <p key="a">Hesap ve oyun verilerini hesabın var olduğu sürece saklarız. Silmek için hesabının e-posta adresinden info@ck-labs.de adresine karakter adınla yaz. Verileri 30 gün içinde siler veya anonimleştiririz. Kural ihlali kayıtları, kanıt olarak gerekliyse daha uzun kalabilir.</p>],
  ['Çocuklar', <p key="a">Oyun 13 yaş ve üzeri içindir. AB/AEA ülkelerinde 16 yaşından küçükler için ebeveyn veya veli onayı gerekir.</p>],
];

const de: Part[] = [
  ['Wer das Spiel anbietet', <p key="a">Trade Road Online wird von Atakan Cevik (CK-Labs, Deutschland) angeboten, der auch für die hier beschriebenen Daten verantwortlich ist. Fragen an: info@ck-labs.de.</p>],
  ['Kurz gesagt', <p key="a">Du brauchst ein Konto mit E-Mail-Adresse und Passwort. Dein Held liegt auf unserem Server, weil alle dieselbe Welt teilen. Im Spiel gibt es derzeit keine Werbung, kein Werbe-Tracking und keine Käufe mit echtem Geld. Wir verkaufen deine Daten nicht.</p>],
  ['Konto', <p key="a">Wir speichern deine E-Mail-Adresse, eine Kontonummer sowie die Zeitpunkte von Registrierung und Anmeldung. Dein Passwort wird nur geschützt (gehasht) gespeichert; wir können es nicht lesen.</p>],
  ['Dein Spiel', <p key="a">Wir speichern Figurenname, Aussehen, Stufe, Fähigkeiten, Ausrüstung, Gold, Begleiter, Aufgaben, Jagden, Reisen, Karawanen, Handel, Kompanie, Freunde und wann du zuletzt online warst. Dazu kommt ein Verlauf deiner Aktionen, den wir für ein korrektes und faires Spiel brauchen.</p>],
  ['Was andere Spieler sehen', <p key="a">Figurenname, Aussehen, Stufe, Ranglisten, Kompanie, Online-Status, deine Position auf der gemeinsamen Straße, wenn du in Sichtweite bist, Marktangebote und Verkäufe sowie alles, was du in Chat, Kommentaren und Kompanietexten schreibst. Nenne dort weder deinen echten Namen noch private Angaben.</p>],
  ['Chat-Prüfung und Spielnachrichten (KI)', <p key="a">Chatnachrichten, Kommentare, Namen und Kompanietexte werden automatisch auf sexuelle Inhalte, Beleidigungen und Hass geprüft. Dafür geht der Text an <a href="https://openai.com/policies/privacy-policy/" className={link}>OpenAI</a> in den USA. Meldet jemand eine Nachricht, werden sie und einige Nachrichten davor und danach ebenfalls geprüft. Die Folge kann ein gelöschter Text, ein geänderter Name oder eine Chatpause sein; schreib uns, dann sieht sich ein Mensch den Fall noch einmal an. Auch die täglichen Nachrichten im Spiel entstehen mit OpenAI, aus Spielstatistiken, die Figurennamen enthalten können. Deine E-Mail-Adresse geben wir nicht weiter.</p>],
  ['Technische Daten', <p key="a">Bei der Verbindung verarbeiten unsere Server IP-Adresse, Zeitpunkt sowie Geräte- oder App-Angaben in kurzlebigen Protokollen, damit das Spiel sicher läuft.</p>],
  ['Daten auf deinem Handy', <p key="a">Das Spiel speichert Anmeldung, Einstellungen und geladene Spielinhalte auf deinem Handy. Es fragt nicht nach Kontakten, Fotos, Kamera oder Standort.</p>],
  ['Dienstleister', <p key="a"><a href="https://supabase.com/privacy" className={link}>Supabase</a> betreibt Datenbank und Anmeldung (Server in Irland). <a href="https://www.hetzner.com/legal/privacy-policy" className={link}>Hetzner</a> betreibt den Spielserver (Deutschland). OpenAI prüft Texte und schreibt die Nachrichten, wie oben beschrieben. Apple und Google liefern die App aus. Verlassen Daten die EU, geschieht das auf Grundlage des EU-U.S. Data Privacy Framework oder der EU-Standardvertragsklauseln.</p>],
  ['Rechtsgrundlage', <p key="a">Konto und Spiel: Vertrag (Art. 6 Abs. 1 lit. b DSGVO). Sicherheit, Fairness und Textprüfung: unser berechtigtes Interesse an einem sicheren Spiel (Art. 6 Abs. 1 lit. f DSGVO).</p>],
  ['Speicherdauer und Löschung', <p key="a">Wir speichern Konto- und Spieldaten, solange dein Konto besteht. Zum Löschen schreib von der E-Mail-Adresse deines Kontos an info@ck-labs.de und nenne deine Figur. Wir löschen oder anonymisieren die Daten innerhalb von 30 Tagen. Nachweise über Regelverstöße können länger bleiben, wenn wir sie als Beweis brauchen.</p>],
  ['Kinder', <p key="a">Das Spiel ist ab 13 Jahren. In der EU und im EWR brauchen Spieler unter 16 die Zustimmung eines Elternteils oder Sorgeberechtigten.</p>],
];

const en: Part[] = [
  ['Who provides the game', <p key="a">Trade Road Online is provided by Atakan Cevik, trading as CK-Labs, Germany, who is the controller of the data described here. Questions: info@ck-labs.de.</p>],
  ['The short version', <p key="a">You need an account with an email address and a password. Your hero lives on our server, because the world is shared. There are no ads, no ad tracking and no purchases for real money in the game at present. We do not sell your data.</p>],
  ['Account', <p key="a">We store your email address, an account number, and the times you signed up and signed in. Your password is stored only in protected (hashed) form; we cannot read it.</p>],
  ['Your game', <p key="a">We store your character name, look, level, skills, equipment, gold, pets, quests, hunts, journeys, caravans, trades, company, friends and when you were last online, plus a history of actions that we need to keep the game correct and fair.</p>],
  ['What other players see', <p key="a">Your character name, look, level, rankings, company, online status, your position on the shared road when you are in view, market offers and sales, and what you write in chat, comments and company texts. Do not use your real name or share private details there.</p>],
  ['Chat checks and game news (AI)', <p key="a">Chat messages, comments, names and company texts are checked automatically for sexual content, insults and hate. For this, the text is sent to <a href="https://openai.com/policies/privacy-policy/" className={link}>OpenAI</a> in the USA. If a player reports a message, that message and some messages around it are checked too. The result can be a removed text, a changed name or a chat pause; email us and a person will look at it again. The daily in-game news is also written with OpenAI, from game statistics that can include character names. We do not send your email address.</p>],
  ['Technical data', <p key="a">When the game connects, our servers process your IP address, the time, and device or app information in short-lived logs. This keeps the game running and secure.</p>],
  ['Data on your phone', <p key="a">The game stores your sign-in, settings and downloaded game content on your phone. It does not ask for your contacts, photos, camera or location.</p>],
  ['Service providers', <p key="a"><a href="https://supabase.com/privacy" className={link}>Supabase</a> runs the database and sign-in (servers in Ireland). <a href="https://www.hetzner.com/legal/privacy-policy" className={link}>Hetzner</a> runs the game server (Germany). OpenAI checks texts and writes the news, as described above. Apple and Google deliver the app. Where data leaves the EU, this is based on the EU–U.S. Data Privacy Framework or the EU standard contractual clauses.</p>],
  ['Legal basis', <p key="a">Account and game: contract (Art. 6(1)(b) GDPR). Security, fair play and checking texts: our legitimate interest in a safe game (Art. 6(1)(f) GDPR).</p>],
  ['How long we keep data, and deletion', <p key="a">We keep account and game data as long as your account exists. To delete it, write to info@ck-labs.de from your account’s email address and name your character. We delete or anonymise the data within 30 days. Records of rule violations can be kept longer where we need them as evidence.</p>],
  ['Children', <p key="a">The game is for players aged 13 and over. In the EU/EEA, players under 16 need the consent of a parent or guardian.</p>],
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

export default function TradeRoadPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Trade Road Online</h1>
          <p className="text-sm"><a href="#en" className={link}>English</a> · <a href="#de" className={link}>Deutsch</a> · <a href="#tr" className={link}>Türkçe</a></p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl divide-y divide-white/10 px-4 py-4">
        <Policy lang="en" title="Privacy Policy" date="Last updated December 30, 2026" parts={en} />
        <Policy lang="de" title="Datenschutzerklärung" date="Stand: 30. Dezember 2026" parts={de} />
        <Policy lang="tr" title="Gizlilik Politikası" date="Son güncelleme: 30 Aralık 2026" parts={tr} />
      </div>
    </main>
  );
}
