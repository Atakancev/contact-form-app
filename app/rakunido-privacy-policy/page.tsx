import type { Metadata } from 'next';
import { PrivacyCore, type Lang } from '../legal-core';

export const metadata: Metadata = {
  title: 'Rakunido: Datenschutz / Privacy Policy / Gizlilik',
  description: 'Was Rakunido speichert, wer es sehen kann, wann die KI etwas bekommt und wie du alles löschst.',
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';
type Policy = { lang: Lang; title: string; date: string; bases: string[]; parts: [string, string[]][] };

// Every sentence follows the app's code (backend/convex and the page "Privatsphäre"). Change both together.
const POLICIES: Policy[] = [
  { lang: 'de', title: "Datenschutzerklärung", date: "Stand: 30. Dezember 2026",
    bases: [
      "Konto, Gruppen und alles, was du dort nutzt: Vertrag (Art. 6 Abs. 1 lit. b DSGVO)",
      "KI: deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)",
      "Schutz vor Missbrauch und Angaben zu Menschen ohne App: berechtigtes Interesse an einer sicheren App und einer gemeinsamen Organisation (Art. 6 Abs. 1 lit. f DSGVO)",
    ],
    parts: [
      ["Kurz gesagt", [
        "Keine Werbung, kein Tracking, kein Passwort. „Nur ich“ siehst nur du, Gruppen sehen nur ihre Mitglieder. Die KI ist am Anfang aus. Wir verkaufen keine Daten.",
      ]],
      ["Dein Konto", [
        "Für ein Konto brauchst du nur einen Namen, er muss nicht echt sein. Dazu speichern wir dein gewähltes Gesicht, deine Einstellungen, deine Zeitzone, wann du zuletzt da warst und welche Geräte angemeldet sind. Von deinem geheimen Schlüssel und den Anmeldungen speichern wir nur Fingerabdrücke (Hashwerte).",
        "Wenn du möchtest, kannst du eine E-Mail-Adresse hinterlegen, um wieder in dein Konto zu kommen. Wir speichern dauerhaft nur einen Fingerabdruck davon. Den Code verschickt der Dienst Plunk. Plunk bewahrt den Text der E-Mail 90 Tage auf, deine Adresse länger.",
      ]],
      ["Was du einträgst", [
        "Aufgaben, Einkaufslisten, Ausgaben, Zettel, Nachrichten, Fotos, Pläne, Umfragen, Punkte und das Hausbuch gehören zu einer Gruppe. Alle Mitglieder dieser Gruppe können sie sehen. Was unter „Nur ich“ steht, siehst nur du. Verliehenes sehen nur du und die Person, um die es geht.",
        "PayPal-Name und IBAN sind freiwillig. Mitglieder deiner Gruppen können sie sehen, damit sie dir Geld schicken können.",
        "Gruppen können auch Menschen ohne App eintragen, zum Beispiel ein Kind oder die Oma. Dann speichern wir den Namen und was für sie eingetragen wird. Diese Angaben kommen von den Mitgliedern der Gruppe.",
      ]],
      ["Kontoauszug", [
        "Einen Kontoauszug liest die App direkt auf deinem Gerät. Die Datei wird nicht hochgeladen. Wir speichern nur die Buchungen, die du als Ausgabe auswählst, gelernte Zuordnungen (zum Beispiel „Supermarkt gehört zur WG“) und Fingerabdrücke, damit nichts doppelt erscheint.",
      ]],
      ["Kalender von außen", [
        "Verbindest du einen Kalender von Apple, Google oder Outlook, ruft unser Server den Link regelmäßig ab und speichert Titel, Zeit und Ort der Termine für deine Gruppe. Private Termine erscheinen nur als „Privat“. Notizen und Gäste speichern wir nicht. Trennst du den Kalender, verschwinden Link und Termine.",
      ]],
      ["Künstliche Intelligenz", [
        "Die KI ist aus, bis du sie einschaltest. In Gruppen muss sie auch für die Gruppe erlaubt sein. Dann schicken wir den Text, um den es geht, an OpenAI in den USA. Bekannte Namen, IBAN, Telefonnummern, Adressen und E-Mail-Adressen werden vorher automatisch ersetzt. Das kann in Einzelfällen nicht alles erkennen. Fotos, die du lesen lässt, gehen unverändert hin. Beim Kontoauszug schicken wir nur gekürzte Zeilen mit unklaren Händlernamen.",
        "Außerdem erhält OpenAI eine verschlüsselte Kennung, um Missbrauch zu erkennen. OpenAI nutzt die Daten nicht zum Training, kann sie aber bis zu 30 Tage aufbewahren. Du kannst die KI jederzeit unter „Ich“, „Privatsphäre“ ausschalten.",
      ]],
      ["Kamera und Fotos", [
        "Die App greift nur auf Kamera oder Fotos zu, wenn du selbst ein Bild aufnimmst oder auswählst.",
      ]],
      ["Wo die Daten liegen", [
        "Die Daten liegen beim Dienst Convex auf Servern in Irland (EU). Beim Verbinden wird technisch auch deine IP-Adresse verarbeitet. Dienstleister sind Convex (Datenbank und Dateien), OpenAI (nur mit eingeschalteter KI) und Plunk (nur für Codes per E-Mail).",
      ]],
      ["Wie lange wir Daten behalten", [
        "Deine Daten bleiben, solange du dein Konto hast. Gelöschte Aufgaben, Ausgaben und Verliehenes liegen noch 30 Tage im Papierkorb. Hinweise löschen wir nach 60 Tagen, alte Gespräche mit Waschbert nach etwa 90 Tagen, sobald du ihm wieder schreibst. Geräte, die 400 Tage nicht benutzt wurden, melden wir ab.",
        "Dein Konto löschst du in der App unter „Ich“, „Privatsphäre“, „Konto löschen“. Damit verschwindet alles aus „Nur ich“. In Gruppen bleiben gemeinsame Ausgaben und Zettel ohne deinen Namen, damit die Abrechnung der anderen stimmt. Was andere selbst über dich geschrieben haben, bleibt. Vorher kannst du dort alles herunterladen.",
      ]],
      ["Kinder", [
        "Rakunido ist für Personen ab 16 Jahren. Jüngere brauchen die Zustimmung der Eltern oder Sorgeberechtigten.",
      ]],
    ] },
  { lang: 'en', title: "Privacy Policy", date: "Last updated December 30, 2026",
    bases: [
      "Account, groups and everything you use there: contract (Art. 6(1)(b) GDPR)",
      "AI: your consent (Art. 6(1)(a) GDPR)",
      "Protection against abuse and data about people without the app: legitimate interest in a secure app and in organising a household together (Art. 6(1)(f) GDPR)",
    ],
    parts: [
      ["The short version", [
        "No ads, no tracking, no password. Only you see “Nur ich” (only me), and groups are seen only by their members. AI is off at first. We do not sell data. The app is in German, so we give the German names of its buttons here.",
      ]],
      ["Your account", [
        "An account needs only a name, and it does not have to be your real one. We also store the face you choose, your settings, your time zone, when you were last here and which devices are signed in. We keep only fingerprints (hashes) of your secret key and your sign-ins.",
        "If you like, you can save an email address to get back into your account. We permanently keep only a fingerprint of it. The code is sent by the service Plunk. Plunk keeps the text of the email for 90 days and your address for longer.",
      ]],
      ["What you enter", [
        "Chores, shopping lists, expenses, notes, messages, photos, plans, polls, points and the house book belong to a group. All members of that group can see them. Only you see what is under “Nur ich”. Things you have lent are seen only by you and the person concerned.",
        "Your PayPal name and IBAN are optional. Members of your groups can see them so that they can send you money.",
        "Groups can also add people who do not have the app, for example a child or a grandmother. We then store the name and what is entered for them. This information comes from the members of the group.",
      ]],
      ["Bank statements", [
        "The app reads a bank statement directly on your device. The file is not uploaded. We store only the bookings you choose as expenses, learned rules (such as “supermarket belongs to the flat”) and fingerprints, so that nothing appears twice.",
      ]],
      ["Calendars from outside", [
        "If you connect a calendar from Apple, Google or Outlook, our server fetches the link regularly and stores the title, time and place of the events for your group. Private events appear only as “Privat”. We do not store notes or guests. When you disconnect the calendar, the link and its events are removed.",
      ]],
      ["Artificial intelligence", [
        "AI is off until you switch it on. In groups it must also be allowed for the group. We then send the text concerned to OpenAI in the USA. Known names, IBANs, phone numbers, addresses and email addresses are replaced automatically first. In some cases this may not catch everything. Photos that you ask it to read are sent unchanged. For bank statements we send only shortened lines with unclear merchant names.",
        "OpenAI also receives an encrypted identifier to detect abuse. OpenAI does not use the data for training but may keep it for up to 30 days. You can switch AI off at any time under “Ich”, “Privatsphäre”.",
      ]],
      ["Camera and photos", [
        "The app uses your camera or photos only when you take or choose a picture yourself.",
      ]],
      ["Where the data is", [
        "The data is stored with the service Convex on servers in Ireland (EU). Your IP address is technically processed when you connect. Our service providers are Convex (database and files), OpenAI (only with AI switched on) and Plunk (only for codes by email).",
      ]],
      ["How long we keep data", [
        "Your data stays as long as you have your account. Deleted chores, expenses and loans stay in the bin for 30 days. We delete notices after 60 days, and old talks with Waschbert after about 90 days, once you write to him again. Devices that have not been used for 400 days are signed out.",
        "You delete your account in the app under “Ich”, “Privatsphäre”, “Konto löschen”. Everything in “Nur ich” is then removed. In groups, shared expenses and notes stay without your name, so that the others’ accounts remain correct. What others wrote about you themselves stays. You can download everything there first.",
      ]],
      ["Children", [
        "Rakunido is for people aged 16 and over. Younger people need the consent of a parent or guardian.",
      ]],
    ] },
  { lang: 'tr', title: "Gizlilik Politikası", date: "Son güncelleme: 30 Aralık 2026",
    bases: [
      "Hesap, gruplar ve orada kullandığın her şey: sözleşme (GDPR m. 6/1-b)",
      "Yapay zekâ: iznin (GDPR m. 6/1-a)",
      "Kötüye kullanıma karşı koruma ve uygulaması olmayan kişilerin bilgileri: güvenli bir uygulama ve ortak ev düzeni konusundaki meşru menfaat (GDPR m. 6/1-f)",
    ],
    parts: [
      ["Kısaca", [
        "Reklam yok, takip yok, şifre yok. “Nur ich” (yalnızca ben) bölümünü yalnızca sen, grupları yalnızca üyeleri görür. Yapay zekâ başlangıçta kapalıdır. Veri satmayız. Uygulama Almanca olduğu için düğmelerin Almanca adlarını yazıyoruz.",
      ]],
      ["Hesabın", [
        "Hesap için yalnızca bir ad gerekir, gerçek adın olması şart değildir. Ayrıca seçtiğin yüzü, ayarlarını, saat dilimini, en son ne zaman geldiğini ve hangi cihazların bağlı olduğunu saklarız. Gizli anahtarının ve oturumlarının yalnızca parmak izini (hash) tutarız.",
        "İstersen hesabına dönebilmek için bir e-posta adresi kaydedebilirsin. Kalıcı olarak yalnızca parmak izini saklarız. Kodu Plunk hizmeti gönderir. Plunk e-postanın metnini 90 gün, adresini daha uzun süre saklar.",
      ]],
      ["Girdiğin bilgiler", [
        "Ev işleri, alışveriş listeleri, masraflar, notlar, mesajlar, fotoğraflar, planlar, anketler, puanlar ve ev defteri bir gruba aittir. O grubun bütün üyeleri bunları görebilir. “Nur ich” altındakileri yalnızca sen görürsün. Ödünç verdiklerini yalnızca sen ve ilgili kişi görür.",
        "PayPal adın ve IBAN’ın isteğe bağlıdır. Sana para gönderebilmeleri için gruplarının üyeleri bunları görebilir.",
        "Gruplar uygulaması olmayan kişileri de ekleyebilir, örneğin bir çocuğu veya büyükanneyi. O zaman adı ve onun için girilenleri saklarız. Bu bilgiler grubun üyelerinden gelir.",
      ]],
      ["Hesap özeti", [
        "Uygulama banka hesap özetini doğrudan cihazında okur. Dosya yüklenmez. Yalnızca masraf olarak seçtiğin işlemleri, öğrenilen kuralları (örneğin “market eve ait”) ve hiçbir şey iki kez görünmesin diye parmak izlerini saklarız.",
      ]],
      ["Dış takvimler", [
        "Apple, Google veya Outlook takvimi bağlarsan sunucumuz bağlantıyı düzenli olarak okur; etkinliklerin başlığını, saatini ve yerini grubun için saklar. Özel etkinlikler yalnızca “Privat” olarak görünür. Notları ve davetlileri saklamayız. Takvimi ayırınca bağlantı ve etkinlikler silinir.",
      ]],
      ["Yapay zekâ", [
        "Sen açana kadar yapay zekâ kapalıdır. Gruplarda ayrıca grup için de izin verilmiş olmalıdır. O zaman ilgili metni ABD’deki OpenAI’ye göndeririz. Bilinen adlar, IBAN, telefon numaraları, adresler ve e-posta adresleri önceden otomatik olarak değiştirilir. Bu yöntem bazen her şeyi yakalayamayabilir. Okutmak istediğin fotoğraflar olduğu gibi gönderilir. Hesap özetinde yalnızca satıcısı belirsiz satırların kısaltılmış metnini göndeririz.",
        "OpenAI ayrıca kötüye kullanımı fark etmek için şifrelenmiş bir kimlik alır. OpenAI verileri eğitim için kullanmaz ama 30 güne kadar saklayabilir. Yapay zekâyı “Ich”, “Privatsphäre” altından her zaman kapatabilirsin.",
      ]],
      ["Kamera ve fotoğraflar", [
        "Uygulama kamerana veya fotoğraflarına yalnızca sen bir resim çektiğinde ya da seçtiğinde erişir.",
      ]],
      ["Veriler nerede", [
        "Veriler Convex hizmetinde, İrlanda’daki (AB) sunucularda durur. Bağlanırken teknik olarak IP adresin de işlenir. Hizmet sağlayıcılarımız Convex (veritabanı ve dosyalar), OpenAI (yalnızca yapay zekâ açıksa) ve Plunk’tır (yalnızca e-posta kodları için).",
      ]],
      ["Ne kadar saklarız", [
        "Verilerin hesabın olduğu sürece kalır. Silinen işler, masraflar ve ödünçler 30 gün çöp kutusunda durur. Bildirimleri 60 gün sonra, Waschbert ile eski konuşmaları yaklaşık 90 gün sonra, ona yeniden yazdığında sileriz. 400 gün kullanılmayan cihazların oturumunu kapatırız.",
        "Hesabını uygulamada “Ich”, “Privatsphäre”, “Konto löschen” altından silersin. “Nur ich” içindeki her şey silinir. Gruplarda ortak masraflar ve notlar adın olmadan kalır; böylece diğerlerinin hesabı doğru kalır. Başkalarının senin hakkında yazdıkları kalır. Önce aynı yerden her şeyi indirebilirsin.",
      ]],
      ["Çocuklar", [
        "Rakunido 16 yaş ve üzeri içindir. Daha küçüklerin veli veya vasi izni gerekir.",
      ]],
    ] },
];

export default function RakunidoPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Rakunido</h1>
          <p className="text-sm"><a href="#de" className={link}>Deutsch</a> · <a href="#en" className={link}>English</a> · <a href="#tr" className={link}>Türkçe</a></p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl divide-y divide-white/10 px-4 py-4">
        {POLICIES.map((p) => (
          <section key={p.lang} lang={p.lang} id={p.lang} className="py-8">
            <h2 className="px-6 text-2xl font-bold tracking-tight">{p.title}</h2>
            <p className="mt-2 px-6 text-sm text-zinc-500">{p.date}</p>
            {p.parts.map(([heading, body]) => (
              <div key={heading} className="px-6 py-4">
                <h3 className="mb-2 font-semibold text-white">{heading}</h3>
                <div className="space-y-3 text-sm leading-relaxed text-zinc-400">{body.map((t) => <p key={t}>{t}</p>)}</div>
              </div>
            ))}
            <div className="px-6 py-4"><PrivacyCore lang={p.lang} bases={p.bases} /></div>
          </section>
        ))}
      </div>
    </main>
  );
}
