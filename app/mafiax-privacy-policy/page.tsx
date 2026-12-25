import type { Metadata } from 'next';
import { A, LegalPage } from '../legal-ui';
import { PolicySections, PrivacyCore, type Sec } from '../legal-core';

export const metadata: Metadata = {
  title: 'MafiaX Privacy Policy',
  description: 'What data the mobile game MafiaX uses for accounts, gameplay, chat, translation, ads and purchases, who receives it, and how to use your rights.',
  alternates: { canonical: 'https://kurzai.com/mafiax-privacy-policy' },
};

// The app bundles the same texts (ios-native/MafiaXx/Legal in mafiax-flutter): change both together.
const en: Sec[] = [
  { title: 'The short version', body: ['MafiaX is an online game for adults (18+). We need account and game data to run it. Other players see your profile and what you write. We never see your card or bank details, and we do not sell your data. You can delete your account in the app.'] },
  { title: 'What data we process', body: ['Depending on what you use:'], list: [
    'Account: your user number and, if you sign in with Apple or Google, the identifier, email address and name that service gives us.',
    'Profile: player name, picture, biography, country and language.',
    'Game: progress, statistics, inventory, money, fights, trades, rankings, organisation, rewards and when you were last active.',
    'Messages: chats, private messages, reports and support requests with the time they were sent.',
    'Purchases: product, store, transaction number, status and end date of a subscription.',
    'Technical data: IP address, a country derived from it, device type, operating system, app version, push token, error and security logs.',
    'Protection against abuse: a device identifier (from Apple, or as a scrambled code on Android), signs of a manipulated device, and bans and mutes with their reasons.',
  ] },
  { title: 'Camera and photos', body: ['The app uses the camera or your photos only when you choose a profile picture. It sends us only the picture you pick.'] },
  { title: 'What other players see', body: ['Your name, picture, biography, country, level, statistics, organisation, rankings, whether you are online or banned, and what you write in public or group chats. Private messages are visible to the people in the conversation. Do not publish private information.'] },
  { title: 'Messages, moderation and bans', body: [
    'Messages are stored on our servers and are not end-to-end encrypted. Authorised members of our team look at them only where necessary: after a report, on concrete suspicion of abuse or fraud, or where the law requires it.',
    'If an account breaks the rules, we can ban it and the device it used. You can object at info@ck-labs.de; a person then reviews the decision.',
  ] },
  { title: 'Translation of messages', body: ['When messages are translated, their text is sent to an AI provider: Google Gemini, and as a replacement OpenRouter or OpenAI. These providers may process the text in the USA. Translations can be wrong.'] },
  { title: 'Reward videos (ads)', body: [
    'You can watch videos from Google AdMob for a reward in the game. This is optional. To provide them, Google may process device and advertising identifiers, your IP address, approximate location derived from it, interactions with the ad and diagnostic data.',
    'App versions after 2.0.9 contact Google for this only when you tap a video offer. Where the law requires it, a form from Google first asks for your consent and saves your choice on your device. Once you have decided, the app may load the next video in advance according to your choice. You can change your choice at any time with "Change ad consent" in the hospital and above the privacy policy in your profile. Older versions may load a video when you open the hospital; please update the app.',
    'You can also limit advertising identifiers in the settings of your device. More: policies.google.com/technologies/partner-sites.',
  ] },
  { title: 'Purchases', body: ['Diamonds and VIP are paid through the Apple App Store or Google Play. RevenueCat helps us check and deliver purchases; it receives your user number and the purchase data from the store. Subscriptions are managed in your store account. Deleting your MafiaX account does not cancel them.'] },
  { title: 'Who receives data', body: ['These providers receive only what their task needs:'], list: [
    'Supabase: accounts, database, files and server functions, hosted in the EU',
    'Google: sign-in, push messages (Firebase Cloud Messaging), reward videos, translation, Play Store',
    'Apple: sign-in, push messages, App Store',
    'RevenueCat: purchases',
    'OpenRouter and OpenAI: replacement for translations',
    'ipapi.co: country lookup from your IP address',
    'Authorities and courts: only if the law requires or allows it',
  ] },
  { title: 'How long we keep data', body: [
    'Account, profile and game data: as long as your account exists. After you delete the account, they are deleted or made anonymous, unless one of the following reasons applies.',
    'Messages and reports: as long as they are needed for the conversation, moderation or a dispute. Logs: only as long as security and troubleshooting require. Ban records: as long as they are needed to enforce the ban. Purchase and tax records: for the periods set by law, up to ten years. Backups are overwritten on their normal schedule.',
  ] },
  { title: 'Delete your account', body: ['Use the delete function in the app settings. If you can no longer open the app, write to info@ck-labs.de with your player name. This cannot be undone. Cancel a running subscription in your store account first.'] },
  { title: 'Only for adults', body: ['MafiaX is not for people under 18. If we learn that a minor has an account, we close it and delete the data.'] },
  { title: 'Security and changes', body: ['Data is sent over encrypted connections, and access is limited. No online service is completely secure. If a breach puts your rights at high risk, we inform you as the law requires. We update this page when the game changes how it handles data, and announce important changes in the app.'] },
];

const de: Sec[] = [
  { title: 'Das Wichtigste in Kürze', body: ['MafiaX ist ein Online-Spiel für Erwachsene (ab 18). Für den Betrieb brauchen wir Konto- und Spieldaten. Andere Spieler sehen dein Profil und was du schreibst. Deine Karten- oder Bankdaten sehen wir nie, und wir verkaufen deine Daten nicht. Dein Konto kannst du in der App löschen.'] },
  { title: 'Welche Daten wir verarbeiten', body: ['Je nachdem, was du nutzt:'], list: [
    'Konto: deine Nutzernummer und, wenn du dich mit Apple oder Google anmeldest, die Kennung, die E-Mail-Adresse und der Name, die uns dieser Dienst übermittelt.',
    'Profil: Spielername, Bild, Biografie, Land und Sprache.',
    'Spiel: Fortschritt, Statistiken, Inventar, Spielgeld, Kämpfe, Handel, Ranglisten, Organisation, Belohnungen und wann du zuletzt aktiv warst.',
    'Nachrichten: Chats, private Nachrichten, Meldungen und Supportanfragen mit Sendezeit.',
    'Käufe: Produkt, Store, Transaktionsnummer, Status und Enddatum eines Abos.',
    'Technische Daten: IP-Adresse, daraus abgeleitetes Land, Gerätetyp, Betriebssystem, App-Version, Push-Token, Fehler- und Sicherheitsprotokolle.',
    'Schutz vor Missbrauch: eine Gerätekennung (von Apple oder unter Android als verschlüsselter Code), Hinweise auf ein manipuliertes Gerät sowie Sperren und Stummschaltungen mit Begründung.',
  ] },
  { title: 'Kamera und Fotos', body: ['Die App nutzt Kamera oder Fotos nur, wenn du ein Profilbild auswählst. Sie sendet uns nur das gewählte Bild.'] },
  { title: 'Was andere Spieler sehen', body: ['Name, Bild, Biografie, Land, Level, Statistiken, Organisation, Ranglisten, ob du online oder gesperrt bist, und was du in öffentlichen oder Gruppenchats schreibst. Private Nachrichten sehen die Beteiligten des Gesprächs. Veröffentliche keine privaten Informationen.'] },
  { title: 'Nachrichten, Moderation und Sperren', body: [
    'Nachrichten liegen auf unseren Servern und sind nicht Ende-zu-Ende-verschlüsselt. Befugte Mitglieder unseres Teams sehen sie nur an, wenn es nötig ist: nach einer Meldung, bei konkretem Verdacht auf Missbrauch oder Betrug oder wenn das Gesetz es verlangt.',
    'Verstößt ein Konto gegen die Regeln, können wir es und das verwendete Gerät sperren. Du kannst unter info@ck-labs.de widersprechen; dann prüft ein Mensch die Entscheidung.',
  ] },
  { title: 'Übersetzung von Nachrichten', body: ['Wird eine Nachricht übersetzt, geht ihr Text an einen KI-Anbieter: Google Gemini, ersatzweise OpenRouter oder OpenAI. Diese Anbieter können den Text in den USA verarbeiten. Übersetzungen können falsch sein.'] },
  { title: 'Belohnungsvideos (Werbung)', body: [
    'Du kannst Videos von Google AdMob ansehen und erhältst dafür eine Belohnung im Spiel. Das ist freiwillig. Dafür kann Google Geräte- und Werbekennungen, deine IP-Adresse, den daraus abgeleiteten ungefähren Standort, deinen Umgang mit der Anzeige und Diagnosedaten verarbeiten.',
    'App-Versionen nach 2.0.9 nehmen dafür erst Kontakt zu Google auf, wenn du auf ein Videoangebot tippst. Wo das Gesetz es verlangt, fragt zuerst ein Formular von Google nach deiner Einwilligung und speichert deine Auswahl auf deinem Gerät. Hast du dich entschieden, kann die App das nächste Video entsprechend deiner Auswahl im Voraus laden. Du kannst deine Auswahl jederzeit ändern: mit „Werbe-Einwilligung ändern“ im Krankenhaus und über der Datenschutzerklärung in deinem Profil. Ältere Versionen können ein Video laden, wenn du das Krankenhaus öffnest; bitte aktualisiere die App.',
    'Werbekennungen kannst du auch in den Einstellungen deines Geräts einschränken. Mehr: policies.google.com/technologies/partner-sites.',
  ] },
  { title: 'Käufe', body: ['Diamanten und VIP bezahlst du über den Apple App Store oder Google Play. RevenueCat hilft uns, Käufe zu prüfen und bereitzustellen, und erhält dafür deine Nutzernummer und die Kaufdaten des Stores. Abos verwaltest du in deinem Store-Konto. Das Löschen deines MafiaX-Kontos kündigt sie nicht.'] },
  { title: 'Wer Daten erhält', body: ['Diese Anbieter erhalten nur, was sie für ihre Aufgabe brauchen:'], list: [
    'Supabase: Konten, Datenbank, Dateien und Serverfunktionen, gehostet in der EU',
    'Google: Anmeldung, Push-Nachrichten (Firebase Cloud Messaging), Belohnungsvideos, Übersetzung, Play Store',
    'Apple: Anmeldung, Push-Nachrichten, App Store',
    'RevenueCat: Käufe',
    'OpenRouter und OpenAI: Ersatz für Übersetzungen',
    'ipapi.co: Ermittlung des Landes aus deiner IP-Adresse',
    'Behörden und Gerichte: nur wenn das Gesetz es verlangt oder erlaubt',
  ] },
  { title: 'Wie lange wir Daten speichern', body: [
    'Konto-, Profil- und Spieldaten: solange dein Konto besteht. Nach dem Löschen des Kontos werden sie gelöscht oder anonymisiert, soweit keiner der folgenden Gründe entgegensteht.',
    'Nachrichten und Meldungen: solange sie für das Gespräch, die Moderation oder einen Streitfall nötig sind. Protokolle: nur solange Sicherheit und Fehlersuche es erfordern. Sperrdaten: solange sie zur Durchsetzung der Sperre nötig sind. Kauf- und Steuerunterlagen: für die gesetzlichen Fristen, bis zu zehn Jahre. Sicherungskopien werden im üblichen Rhythmus überschrieben.',
  ] },
  { title: 'Konto löschen', body: ['Nutze die Löschfunktion in den Einstellungen der App. Kommst du nicht mehr in die App, schreib an info@ck-labs.de und nenne deinen Spielernamen. Das Löschen lässt sich nicht rückgängig machen. Kündige ein laufendes Abo vorher in deinem Store-Konto.'] },
  { title: 'Nur für Erwachsene', body: ['MafiaX ist nicht für Personen unter 18 Jahren. Erfahren wir, dass eine minderjährige Person ein Konto hat, schließen wir es und löschen die Daten.'] },
  { title: 'Sicherheit und Änderungen', body: ['Daten werden verschlüsselt übertragen, und der Zugriff ist beschränkt. Kein Online-Dienst ist völlig sicher. Führt eine Datenpanne zu einem hohen Risiko für deine Rechte, informieren wir dich, wie es das Gesetz verlangt. Wir passen diese Seite an, wenn sich der Umgang des Spiels mit Daten ändert, und weisen in der App auf wichtige Änderungen hin.'] },
];

const tr: Sec[] = [
  { title: 'Kısaca', body: ['MafiaX yetişkinler (18+) için çevrimiçi bir oyundur. Oyunu çalıştırmak için hesap ve oyun verilerine ihtiyacımız var. Diğer oyuncular profilini ve yazdıklarını görür. Kart veya banka bilgilerini hiçbir zaman görmeyiz ve verilerini satmayız. Hesabını uygulamadan silebilirsin.'] },
  { title: 'Hangi verileri işliyoruz', body: ['Kullandığın özelliklere göre:'], list: [
    'Hesap: kullanıcı numaran ve Apple veya Google ile giriş yaparsan bu hizmetin bize ilettiği kimlik, e-posta adresi ve ad.',
    'Profil: oyuncu adı, resim, biyografi, ülke ve dil.',
    'Oyun: ilerleme, istatistikler, envanter, oyun parası, dövüşler, takaslar, sıralamalar, organizasyon, ödüller ve son aktif olduğun zaman.',
    'Mesajlar: sohbetler, özel mesajlar, şikâyetler ve destek talepleri ile gönderilme zamanları.',
    'Satın almalar: ürün, mağaza, işlem numarası, durum ve aboneliğin bitiş tarihi.',
    'Teknik veriler: IP adresi, bundan çıkarılan ülke, cihaz türü, işletim sistemi, uygulama sürümü, bildirim kodu, hata ve güvenlik kayıtları.',
    'Kötüye kullanıma karşı koruma: bir cihaz kimliği (Apple’dan veya Android’de karıştırılmış kod olarak), değiştirilmiş cihaz belirtileri ile gerekçeleriyle birlikte yasaklar ve susturmalar.',
  ] },
  { title: 'Kamera ve fotoğraflar', body: ['Uygulama kamerayı veya fotoğraflarını yalnızca profil resmi seçtiğinde kullanır. Bize yalnızca seçtiğin resmi gönderir.'] },
  { title: 'Diğer oyuncular ne görür', body: ['Adın, resmin, biyografin, ülken, seviyen, istatistiklerin, organizasyonun, sıralamaların, çevrimiçi veya yasaklı olup olmadığın ve herkese açık sohbetlerde ya da grup sohbetlerinde yazdıkların. Özel mesajları konuşmadaki kişiler görür. Özel bilgilerini paylaşma.'] },
  { title: 'Mesajlar, denetim ve yasaklar', body: [
    'Mesajlar sunucularımızda saklanır ve uçtan uca şifreli değildir. Ekibimizin yetkili üyeleri bunlara yalnızca gerektiğinde bakar: bir şikâyetten sonra, somut kötüye kullanım veya dolandırıcılık şüphesinde ya da yasa gerektirdiğinde.',
    'Bir hesap kuralları ihlal ederse hesabı ve kullandığı cihazı yasaklayabiliriz. info@ck-labs.de adresine yazarak itiraz edebilirsin; kararı bir insan yeniden inceler.',
  ] },
  { title: 'Mesajların çevirisi', body: ['Mesajlar çevrilirken metinleri bir yapay zekâ sağlayıcısına gönderilir: Google Gemini, yedek olarak OpenRouter veya OpenAI. Bu sağlayıcılar metni ABD’de işleyebilir. Çeviriler hatalı olabilir.'] },
  { title: 'Ödüllü videolar (reklam)', body: [
    'Oyun içi ödül için Google AdMob videoları izleyebilirsin. Bu isteğe bağlıdır. Google bunun için cihaz ve reklam kimliklerini, IP adresini, bundan çıkarılan yaklaşık konumu, reklamla etkileşimlerini ve tanılama verilerini işleyebilir.',
    '2.0.9 sonrasındaki uygulama sürümleri bunun için Google ile ancak bir video teklifine dokunduğunda bağlantı kurar. Yasa gerektiriyorsa önce Google’ın bir formu iznini sorar ve seçimini cihazında saklar. Kararını verdikten sonra uygulama, seçimine uygun olarak sonraki videoyu önceden yükleyebilir. Seçimini hastanede ve profilindeki gizlilik politikasının üstünde bulunan “Reklam iznini değiştir” ile istediğin zaman değiştirebilirsin. Eski sürümler hastaneyi açtığında bir video yükleyebilir; lütfen uygulamayı güncelle.',
    'Reklam kimliklerini cihazının ayarlarından da sınırlayabilirsin. Daha fazla bilgi: policies.google.com/technologies/partner-sites.',
  ] },
  { title: 'Satın almalar', body: ['Elmaslar ve VIP, Apple App Store veya Google Play üzerinden ödenir. RevenueCat satın almaları doğrulamamıza ve teslim etmemize yardımcı olur; bunun için kullanıcı numaranı ve mağazanın satın alma verilerini alır. Abonelikleri mağaza hesabından yönetirsin. MafiaX hesabını silmek aboneliği iptal etmez.'] },
  { title: 'Verileri kim alır', body: ['Bu sağlayıcılar yalnızca görevleri için gerekeni alır:'], list: [
    'Supabase: hesaplar, veritabanı, dosyalar ve sunucu işlevleri; AB’de barındırılır',
    'Google: giriş, bildirimler (Firebase Cloud Messaging), ödüllü videolar, çeviri, Play Store',
    'Apple: giriş, bildirimler, App Store',
    'RevenueCat: satın almalar',
    'OpenRouter ve OpenAI: çeviri için yedek',
    'ipapi.co: IP adresinden ülke belirleme',
    'Resmî makamlar ve mahkemeler: yalnızca yasa gerektiriyor veya izin veriyorsa',
  ] },
  { title: 'Verileri ne kadar saklıyoruz', body: [
    'Hesap, profil ve oyun verileri: hesabın var olduğu sürece. Hesabını sildikten sonra, aşağıdaki nedenlerden biri yoksa silinir veya anonim hâle getirilir.',
    'Mesajlar ve şikâyetler: konuşma, denetim veya bir uyuşmazlık için gerekli olduğu sürece. Kayıtlar: yalnızca güvenlik ve hata giderme gerektirdiği sürece. Yasak kayıtları: yasağın uygulanması için gerekli olduğu sürece. Satın alma ve vergi kayıtları: yasal süreler boyunca, en fazla on yıl. Yedekler olağan takvimine göre üzerine yazılarak silinir.',
  ] },
  { title: 'Hesabını silme', body: ['Uygulama ayarlarındaki silme işlevini kullan. Uygulamaya artık giremiyorsan oyuncu adınla info@ck-labs.de adresine yaz. Bu işlem geri alınamaz. Devam eden aboneliğini önce mağaza hesabından iptal et.'] },
  { title: 'Yalnızca yetişkinler için', body: ['MafiaX 18 yaşından küçükler için değildir. Bir çocuğun veya gencin hesabı olduğunu öğrenirsek hesabı kapatır ve verileri sileriz.'] },
  { title: 'Güvenlik ve değişiklikler', body: ['Veriler şifreli bağlantılarla iletilir ve erişim sınırlıdır. Hiçbir çevrimiçi hizmet tamamen güvenli değildir. Bir veri ihlali hakların için yüksek risk oluşturursa seni yasanın gerektirdiği şekilde bilgilendiririz. Oyunun verileri kullanma şekli değişirse bu sayfayı güncelleriz ve önemli değişiklikleri uygulamada duyururuz.'] },
];

const versions = [
  { lang: 'en', name: 'English', title: 'Privacy Policy', sections: en,
    automated: 'If a device is banned, new accounts on it are blocked automatically. You can write to info@ck-labs.de, explain your side, contest the decision and have a person review it (Art. 22 GDPR).',
    bases: [
    'Account, game, chat, translation, purchases and support: to provide the game you asked for (Art. 6(1)(b) GDPR).',
    'Reward videos and access to advertising identifiers: your consent, where the law requires it (Art. 6(1)(a) GDPR, § 25(1) TDDDG).',
    'Push messages, camera and photos: your permission, which you can withdraw in the device settings (Art. 6(1)(a) GDPR).',
    'Security, moderation, protection against fraud and multiple accounts, and defence against claims: our legitimate interest in a safe and fair game (Art. 6(1)(f) GDPR).',
    'Purchase and tax records, and requests from authorities: legal duties (Art. 6(1)(c) GDPR).',
  ] },
  { lang: 'de', name: 'Deutsch', title: 'Datenschutzerklärung', sections: de,
    automated: 'Ist ein Gerät gesperrt, werden neue Konten darauf automatisch gesperrt. Du kannst an info@ck-labs.de schreiben, deinen Standpunkt erklären, die Entscheidung anfechten und von einem Menschen prüfen lassen (Art. 22 DSGVO).',
    bases: [
    'Konto, Spiel, Chat, Übersetzung, Käufe und Support: um dir das gewünschte Spiel bereitzustellen (Art. 6 Abs. 1 lit. b DSGVO).',
    'Belohnungsvideos und Zugriff auf Werbekennungen: deine Einwilligung, wo das Gesetz sie verlangt (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).',
    'Push-Nachrichten, Kamera und Fotos: deine Erlaubnis, die du in den Geräteeinstellungen widerrufen kannst (Art. 6 Abs. 1 lit. a DSGVO).',
    'Sicherheit, Moderation, Schutz vor Betrug und Mehrfachkonten sowie Abwehr von Ansprüchen: unser berechtigtes Interesse an einem sicheren und fairen Spiel (Art. 6 Abs. 1 lit. f DSGVO).',
    'Kauf- und Steuerunterlagen sowie Anfragen von Behörden: gesetzliche Pflichten (Art. 6 Abs. 1 lit. c DSGVO).',
  ] },
  { lang: 'tr', name: 'Türkçe', title: 'Gizlilik Politikası', sections: tr,
    automated: 'Bir cihaz yasaklıysa o cihazdaki yeni hesaplar otomatik olarak engellenir. info@ck-labs.de adresine yazıp görüşünü açıklayabilir, karara itiraz edebilir ve kararın bir insan tarafından incelenmesini isteyebilirsin (GDPR m. 22).',
    bases: [
    'Hesap, oyun, sohbet, çeviri, satın almalar ve destek: istediğin oyunu sunmak için (GDPR Madde 6(1)(b)).',
    'Ödüllü videolar ve reklam kimliklerine erişim: yasanın gerektirdiği yerlerde iznin (GDPR Madde 6(1)(a), TDDDG § 25(1)).',
    'Bildirimler, kamera ve fotoğraflar: cihaz ayarlarından geri alabileceğin iznin (GDPR Madde 6(1)(a)).',
    'Güvenlik, denetim, dolandırıcılığa ve çoklu hesaplara karşı koruma ile taleplere karşı savunma: güvenli ve adil bir oyundaki meşru menfaatimiz (GDPR Madde 6(1)(f)).',
    'Satın alma ve vergi kayıtları ile resmî makamların talepleri: yasal yükümlülükler (GDPR Madde 6(1)(c)).',
  ] },
] as const;

export default function MafiaXPrivacyPolicy() {
  return (
    <LegalPage
      badge="MafiaX"
      title={versions.map((v) => v.title).join(' / ')}
      updated="December 25, 2026"
      intro={<><A href="/mafiax-terms-of-use">Terms of Use</A> · <A href="/impressum">Impressum</A> · <A href="/mafiax-support">Support</A>{versions.map((v) => <span key={v.lang}> · <A href={`#${v.lang}`}>{v.name}</A></span>)}</>}
    >
      {versions.map((v) => (
        <div key={v.lang} id={v.lang} lang={v.lang} className="scroll-mt-6 space-y-6">
          <p className="pt-4 text-2xl font-bold">{v.title}</p>
          <PolicySections sections={v.sections} />
          <PrivacyCore lang={v.lang} bases={[...v.bases]} automated={v.automated} />
        </div>
      ))}
    </LegalPage>
  );
}
