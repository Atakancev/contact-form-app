import type { Metadata } from 'next';
import { PrivacyCore } from '../legal-core';

export const metadata: Metadata = {
  title: "Isa's Restaurant Privacy Policy / Datenschutzerklärung",
  description: "What Isa's Restaurant stores on your phone and on our server, how purchases and reward videos work, and how to delete your data.",
};

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';

// The same text as /privacy on the game server (server/src/legal.ts in the game's project).
const en: [string, string][] = [
  [
    "The short version",
    "<p>Isa's Restaurant can be played without signing in. We do not ask for a name, e-mail address or phone number. There are optional purchases and optional reward videos. How long the game is played we count ourselves, without another company's analytics service.</p>"
  ],
  [
    "Who is responsible",
    "<p><strong>Atakan Cevik, trading as CK-Labs</strong><br>Prämonstratenserstr. 80<br>51069 Köln<br>Germany<br><a href=\"mailto:info@ck-labs.de\">info@ck-labs.de</a></p>"
  ],
  [
    "What data we process",
    "<ul>\n<li><strong>Anonymous account.</strong> The first time the game starts with internet, it makes a random id and a short restaurant code.</li>\n<li><strong>Your restaurant.</strong> The saved game with the name you give your restaurant, and up to seven earlier copies as a backup. Please don't choose a name that identifies you if you would rather not be recognised.</li>\n<li><strong>Friends.</strong> Who you are friends with through the restaurant code, and which ready-made greetings you leave in each other's guest book. Friends see your restaurant's name, level, rating and looks.</li>\n<li><strong>Letters to support.</strong> What you write to us through the mailbox in the game, the pictures you add, your stars for the answer, the game version and the kind of device (iOS, Android or browser). Only you and our team can see this.</li>\n<li><strong>Ideas, bug reports, comments and votes.</strong> Bug reports and comments are public, and ideas are once we have approved them: every player can then see the text, your restaurant's name and your level. Pictures on a bug report are seen only by our team. We also store what you reported and whom you hid.</li>\n<li><strong>Technical data.</strong> On every connection our host, Cloudflare, processes your IP address to deliver the request and to stop abuse. We store no IP addresses in our database.</li>\n<li><strong>Errors.</strong> When something breaks in the game, it tells us what broke and where in the program, with the game version and the kind of device. We do not record whose restaurant it was.</li>\n<li><strong>Play time.</strong> The game counts how long and how often it is played each day and which parts were reached for the first time (such as the first guest or the first visit to the shop). We store this with your random id, the game version and the kind of device, to see how the game is used and where players get stuck. We do not use it for advertising or share it for that.</li>\n<li><strong>Purchases.</strong> You pay Apple or Google; we never see payment details. We receive the receipt number and the product, and check the purchase with the store. For a membership we also ask now and then until when it is paid, and we ask the store whether a purchase was refunded. Once a purchase is confirmed, the game also reports it to RevenueCat, which shows us our sales: the receipt, the product and price, a random id that has nothing to do with your restaurant code, and technical details of the app and device. If you buy nothing, nothing is sent there.</li>\n</ul>"
  ],
  [
    "Reward videos (ads)",
    "<p>A video plays only when you tap one for a reward. It comes from Google AdMob. So that one is ready, the game loads the next one in advance. For that, Google may process device identifiers (such as the advertising id), your IP address and usage details. Where the law asks for it, the game asks for your consent first; you can change it at any time under Settings, \"Ad choices\". If you buy \"No videos\" or are a member of the club you get no ads, and the ad kit is not started. More: <a href=\"https://policies.google.com/technologies/partner-sites\">How Google uses data</a>.</p>"
  ],
  [
    "What for, and on which legal basis",
    "<p>Account, backup, friends, mailbox and purchases: to provide the game (Art. 6(1)(b) GDPR). Ads: your consent (Art. 6(1)(a) GDPR). Purchase receipts: legal duties to keep records (Art. 6(1)(c) GDPR). Protection against abuse, also on the boards in the mailbox, error reports, play time and the overview of our sales: our legitimate interest (Art. 6(1)(f) GDPR).</p>"
  ],
  [
    "Who receives data",
    "<p>Cloudflare, Inc. (server and database), Apple and Google (purchases), RevenueCat, Inc. (sales overview, only after a purchase) and Google AdMob (reward videos). Data may be processed in the United States as well, under the EU-US Data Privacy Framework or the EU's standard contractual clauses. We do not sell data.</p>"
  ],
  [
    "How long",
    "<p>Until you delete it: in the game under Settings, \"Delete my data\", or in one of the ways on <a href=\"https://lillys-restaurant.chatcity-assets-abc4a316.workers.dev/delete\">Delete your data</a>. Play time is deleted after 400 days at the latest. Purchase receipts (receipt number and product) are kept for as long as the law requires and so that no purchase is paid out twice; after deletion they are no longer connected to any restaurant; the copy at RevenueCat never was.</p>"
  ],
  [
    "Your rights",
    "<p>You may ask for access, correction, deletion, restriction and a copy of your data, object to processing, and withdraw a consent at any time. Write to <a href=\"mailto:info@ck-labs.de\">info@ck-labs.de</a> and give your restaurant code. You may also complain to a data protection authority.</p>"
  ],
  [
    "Children",
    "<p>The game is for players aged 13 and over (or the age at which you may consent yourself in your country). We do not knowingly collect data from younger children. Parents who believe their child has used the game, please write to us; we will delete the data.</p>"
  ]
];

const de: [string, string][] = [
  [
    "Kurz gesagt",
    "<p>Isa's Restaurant lässt sich ohne Anmeldung spielen. Wir fragen nicht nach Name, E-Mail oder Telefonnummer. Es gibt freiwillige Käufe und freiwillige Belohnungsvideos. Wie lange gespielt wird, zählen wir selbst, ohne Analyse-Dienst eines anderen Anbieters.</p>"
  ],
  [
    "Wer verantwortlich ist",
    "<p><strong>Atakan Cevik, trading as CK-Labs</strong><br>Prämonstratenserstr. 80<br>51069 Köln<br>Deutschland<br><a href=\"mailto:info@ck-labs.de\">info@ck-labs.de</a></p>"
  ],
  [
    "Welche Daten wir verarbeiten",
    "<ul>\n<li><strong>Anonymes Konto.</strong> Beim ersten Start mit Internet legt das Spiel eine zufällige Kennung und einen kurzen Restaurantcode an.</li>\n<li><strong>Dein Restaurant.</strong> Der Spielstand mit dem Namen, den du deinem Restaurant gibst, und bis zu sieben frühere Stände als Sicherung. Gib dem Restaurant bitte keinen Namen, der dich erkennbar macht, wenn du das nicht möchtest.</li>\n<li><strong>Freunde.</strong> Mit wem du über den Restaurantcode befreundet bist und welche fertigen Grüße ihr euch ins Gästebuch schreibt. Freunde sehen Name, Level, Bewertung und Aussehen deines Restaurants.</li>\n<li><strong>Briefe an die Hilfe.</strong> Was du uns über den Briefkasten im Spiel schreibst, die Bilder, die du dazulegst, deine Sterne für die Antwort, die Spielversion und die Art des Geräts (iOS, Android oder Browser). Das sehen nur du und unser Team.</li>\n<li><strong>Ideen, Fehlermeldungen, Kommentare und Stimmen.</strong> Fehlermeldungen und Kommentare sind öffentlich, Ideen, sobald wir sie freigegeben haben: Alle Spielenden sehen dann den Text, den Namen deines Restaurants und dein Level. Bilder zu einer Fehlermeldung sieht nur unser Team. Wir speichern auch, was du gemeldet und wen du ausgeblendet hast.</li>\n<li><strong>Technische Daten.</strong> Bei jeder Verbindung verarbeitet unser Anbieter Cloudflare deine IP-Adresse, um die Anfrage zuzustellen und Missbrauch zu verhindern. In unserer Datenbank speichern wir keine IP-Adressen.</li>\n<li><strong>Fehler.</strong> Geht im Spiel etwas schief, meldet es uns, was wo im Programm schiefging, dazu die Spielversion und die Art des Geräts. Wessen Restaurant es war, halten wir nicht fest.</li>\n<li><strong>Spielzeit.</strong> Das Spiel zählt, wie lange und wie oft es an jedem Tag gespielt wird und welche Abschnitte zum ersten Mal erreicht wurden (zum Beispiel der erste Gast oder der erste Besuch im Laden). Das speichern wir zusammen mit deiner zufälligen Kennung, der Spielversion und der Art des Geräts. So sehen wir, wie das Spiel genutzt wird und wo es hakt. Für Werbung nutzen wir das nicht und geben es dafür nicht weiter.</li>\n<li><strong>Käufe.</strong> Bezahlt wird bei Apple oder Google; Zahlungsdaten sehen wir nie. Wir erhalten die Belegnummer und das gekaufte Produkt und prüfen den Kauf beim Store. Bei einer Mitgliedschaft fragen wir außerdem ab und zu, bis wann sie bezahlt ist, und beim Store, ob ein Kauf erstattet wurde. Ist ein Kauf bestätigt, meldet das Spiel ihn außerdem an RevenueCat, das uns unsere Verkäufe zeigt: den Beleg, das Produkt und den Preis, eine zufällige Kennung, die nichts mit deinem Restaurantcode zu tun hat, und technische Angaben zu App und Gerät. Wer nichts kauft, von dem geht nichts dorthin.</li>\n</ul>"
  ],
  [
    "Belohnungsvideos (Werbung)",
    "<p>Ein Video läuft nur, wenn du eines für eine Belohnung antippst. Es kommt von Google AdMob. Damit eines bereit ist, lädt das Spiel das nächste schon vorher. Dafür kann Google Gerätekennungen (etwa die Werbe-ID), deine IP-Adresse und Angaben zur Nutzung verarbeiten. Wo das Gesetz es verlangt, fragt dich das Spiel vorher um Einwilligung; du kannst sie jederzeit unter Einstellungen, „Werbe-Einstellungen“ ändern. Wer „Keine Videos“ kauft oder Mitglied im Club ist, bekommt keine Werbung, und der Werbe-Baustein wird nicht gestartet. Mehr dazu: <a href=\"https://policies.google.com/technologies/partner-sites\">Wie Google Daten nutzt</a>.</p>"
  ],
  [
    "Wofür und auf welcher Grundlage",
    "<p>Konto, Sicherung, Freunde, Briefkasten und Käufe: um das Spiel bereitzustellen (Art. 6 Abs. 1 lit. b DSGVO). Werbung: deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Kaufbelege: gesetzliche Aufbewahrungspflichten (Art. 6 Abs. 1 lit. c DSGVO). Schutz vor Missbrauch, auch an den Brettern im Briefkasten, Fehlermeldungen des Spiels, Spielzeit und die Übersicht über unsere Verkäufe: unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).</p>"
  ],
  [
    "Wer Daten erhält",
    "<p>Cloudflare, Inc. (Server und Datenbank), Apple und Google (Käufe), RevenueCat, Inc. (Verkaufsübersicht, nur nach einem Kauf) und Google AdMob (Belohnungsvideos). Dabei können Daten auch in den USA verarbeitet werden, auf Grundlage des EU-US Data Privacy Framework oder der Standardvertragsklauseln. Wir verkaufen keine Daten.</p>"
  ],
  [
    "Wie lange",
    "<p>Bis du sie löschst: im Spiel unter Einstellungen, „Meine Daten löschen“, oder auf einem der Wege auf <a href=\"https://lillys-restaurant.chatcity-assets-abc4a316.workers.dev/delete?lang=de\">Daten löschen</a>. Spielzeiten löschen wir spätestens nach 400 Tagen. Kaufbelege (Belegnummer und Produkt) bewahren wir so lange auf, wie das Gesetz es verlangt und damit kein Kauf zweimal eingelöst wird; nach dem Löschen sind sie mit keinem Restaurant mehr verbunden; die Kopie bei RevenueCat war es nie.</p>"
  ],
  [
    "Deine Rechte",
    "<p>Du kannst Auskunft, Berichtigung, Löschung, Einschränkung und eine Kopie deiner Daten verlangen, der Verarbeitung widersprechen und eine Einwilligung jederzeit widerrufen. Schreib an <a href=\"mailto:info@ck-labs.de\">info@ck-labs.de</a> und nenne deinen Restaurantcode. Du kannst dich auch bei einer Datenschutzbehörde beschweren.</p>"
  ],
  [
    "Kinder",
    "<p>Das Spiel ist für Spielerinnen und Spieler ab 13 Jahren (oder ab dem Alter, ab dem man in deinem Land selbst einwilligen darf). Wir sammeln nicht wissentlich Daten jüngerer Kinder. Eltern, die meinen, ihr Kind habe das Spiel genutzt, schreiben uns bitte; wir löschen die Daten.</p>"
  ]
];

function Policy({ lang, title, date, sections }: { lang: string; title: string; date: string; sections: [string, string][] }) {
  return (
    <section lang={lang} id={lang} className="py-8">
      <h2 className="px-6 text-2xl font-bold tracking-tight">{title}</h2>
      <p className="mt-2 px-6 text-sm text-zinc-500">{date}</p>
      {sections.map(([heading, html], i) => (
        <div key={heading} className="flex gap-4 rounded-xl p-6">
          <span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, '0')}</span>
          <div className="min-w-0">
            <h3 className="mb-3 font-semibold text-white">{heading}</h3>
            <div
              className="space-y-3 text-sm leading-relaxed text-zinc-400 [&_a]:text-amber-400 [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-zinc-200 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>
      ))}
      <PrivacyCore lang={lang === 'de' ? 'de' : 'en'} />
    </section>
  );
}

export default function IsasRestaurantPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 text-sm font-medium text-amber-400">Isa&apos;s Restaurant</p>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">Privacy Policy / Datenschutz</h1>
          <p className="text-sm"><a href="#en" className={link}>English</a> · <a href="#de" className={link}>Deutsch</a> · <a href="/isas-restaurant-terms-of-use" className={link}>Terms of Use / Nutzungsbedingungen</a></p>
        </div>
      </header>
      <div className="mx-auto max-w-2xl divide-y divide-white/10 px-4 py-4">
        <Policy lang="en" title="Privacy Policy" date="Last updated December 30, 2026" sections={en} />
        <Policy lang="de" title="Datenschutzerklärung" date="Stand: 30. Dezember 2026" sections={de} />
      </div>
    </main>
  );
}
