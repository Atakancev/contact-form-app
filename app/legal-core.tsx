import type { ReactNode } from 'react';
import { A, LegalPage, Section } from './legal-ui';

// One place for the clauses every app needs: who the provider is, liability, moderation, changes and rights.
// The liability and change clauses follow German consumer law (§§ 305c, 307-309 BGB). A stricter wording
// would not protect better: invalid clauses are dropped completely and can lead to a warning letter.

export type Lang = 'en' | 'de' | 'tr';
export type Sec = { title: string; body: string[]; list?: string[] };

export type TermsConfig = {
  app: string;
  lang: Lang;
  updated: string;
  /** Path of the privacy policy. */
  privacy: string;
  /** Who may use the app, one or two full sentences. */
  age: string;
  adultsOnly?: boolean;
  /** What the app is, one or two full sentences. */
  about: string;
  ios?: boolean;
  /** Real-money purchases through Apple or Google. */
  purchases?: { items: string; subscription?: boolean };
  virtualItems?: boolean;
  /** Users can write or upload something others see. */
  community?: boolean;
  ai?: boolean;
  ads?: boolean;
  extra?: Sec[];
};

const PROVIDER = 'Atakan Çevik, CK Labs, Prämonstratenserstraße 80, 51069 Köln';

function en(c: TermsConfig): Sec[] {
  return [
    { title: 'Provider and contract', body: [
      `${c.app} is provided by ${PROVIDER}, Germany (sole proprietorship; "CK Labs", "we"). Phone and further details are in the Impressum at kurzai.com/impressum. Email: info@ck-labs.de.`,
      c.about,
      'These terms are the contract between you and CK Labs for using the app. The privacy policy explains how personal data is handled; it is information, not part of the contract.',
    ] },
    { title: 'Who may use the app', body: [c.age, (c.adultsOnly ? '' : 'If you are a minor, you need the consent of a parent or guardian for purchases. ') + 'Give correct information about your age and, where the app has accounts, keep your login secret. You are responsible for what happens through your account where you are at fault for it, for example because you shared your login. Tell us at once if someone else uses your account.'] },
    ...(c.extra ?? []),
    { title: 'Fair use', body: ['You may not:'], list: [
      'use cheats, bots, automation or modified versions of the app, or exploit errors instead of reporting them;',
      'attack, overload or test the security of our servers, or access data of other people without permission;',
      'use several accounts, false identities or technical tricks to get around limits, a ban or a suspension;',
      'sell, buy, rent or share accounts or virtual items outside the features the app itself offers;',
      'copy, resell or decompile the app, unless mandatory law expressly allows it (for example §§ 69d, 69e UrhG);',
      'use the app for anything unlawful.',
    ] },
    ...(c.virtualItems ? [{ title: 'Virtual items have no money value', body: [
      'In-app currency, items, ranks and similar content are parts of the app. You get a personal, non-transferable right to use them inside the app. They are not money, crypto-assets, deposits or investments, and we do not pay them out or exchange them for money.',
      'Losing virtual items through the normal rules of the app, for example to another player, is part of the experience and gives no claim to compensation. We may adjust values, chances, prices and rules to keep the app fair, secure and working. For content you paid for, the section on changes applies.',
    ] }] : []),
    ...(c.purchases ? [{ title: 'Purchases and right of withdrawal', body: [
      `You can buy ${c.purchases.items}. Price, content and duration are shown before you buy. Payment runs through the Apple App Store or Google Play; their terms also apply to payment and refunds, and refund requests normally go to the store.`,
      ...(c.purchases.subscription ? ['Subscriptions renew for the same period until you cancel. Cancel in the subscription settings of your Apple or Google account at least 24 hours before the period ends. Deleting the app or your account does not cancel a subscription.'] : []),
      'Consumers in the EU generally have a 14-day right of withdrawal. For digital content it ends early only if you expressly agreed that delivery starts before the 14 days are over, confirmed that you know you lose the right by this, and received confirmation of it. For services, you may have to pay for the part you already used, where the law provides for this. Instructions, a model form and an online withdrawal function: kurzai.com/widerruf.',
      'If a purchase is refunded, charged back or was fraudulent, we may take back what was delivered for it. If you have already used it, we may set the value off against the same kind of virtual currency later. Your statutory rights if a digital product is defective remain unaffected.',
    ] }] : []),
    ...(c.ads ? [{ title: 'Ads', body: ['The app can show ads from third parties. The advertiser is responsible for the content of its ad and for its products. A reward for watching a video is given only when the app has received confirmation that the video was completed.'] }] : []),
    ...(c.community ? [
      { title: 'Your content and community rules', body: ['You are responsible for what you write, name, draw or upload. The following is forbidden:'], list: [
        'unlawful content, threats, harassment, bullying, hate, discrimination, and glorification of violence or terrorism;',
        'sexual content, and any content that sexualises or endangers minors;',
        'private data, photos or messages of other people without their permission;',
        'fraud, spam, advertising, impersonation of other people or of our team;',
        'content that infringes copyright, trademarks or other rights.',
      ] },
      { title: 'Licence for your content', body: ['Your content stays yours. You allow us to store, copy, adapt technically, translate and display it as far as this is needed to run, secure and moderate the app. This right is non-exclusive, free of charge and worldwide, and ends when the content is deleted, except for copies we must keep by law or need as evidence of a violation. You confirm that you have the rights needed for this.'] },
      { title: 'Reports, moderation and complaints', body: [
        'Content comes from users, not from us, and we do not adopt it as our own. We do not have a general duty to check it in advance (Art. 8 DSA). When we learn of unlawful content, we act without undue delay.',
        'Anyone can report content in the app where that is offered, or by email to info@ck-labs.de. Please name the exact place (user, time, text or screenshot), why you think it is unlawful, your name and email address, and that you make the report in good faith. We confirm receipt, decide carefully and without arbitrariness, and tell you the result.',
        'Depending on how serious, how frequent and how culpable a violation is, we may warn, remove or hide content, rename, mute, limit functions, take back unfairly gained advantages, or suspend or close the account. In serious cases, such as threats, fraud, attacks or danger to minors, we may do so immediately. Automated filters can help to find violations.',
        'We tell the person affected what was decided, why, and whether automation was used, unless the law forbids this or we have no way to contact them. You can object free of charge within six months at info@ck-labs.de; a person will then review the decision. You can also go to court. If we suspect a crime that threatens life or safety, we inform the authorities (Art. 18 DSA).',
      ] },
    ] : []),
    ...(c.ai ? [{ title: 'Answers and translations by AI', body: ['Parts of the app use artificial intelligence. You are then dealing with a machine, not a person. Results can be wrong, incomplete or unsuitable. Check them before you rely on them. They are not legal, medical, financial or other professional advice. Do not enter secrets or sensitive data about yourself or others.'] }] : []),
    { title: 'Our rights in the app', body: ['The app, its software, pictures, characters, music, texts and names belong to CK Labs or its licensors. For the duration of the contract you get a simple, non-transferable right to use the app privately and non-commercially.'] },
    { title: 'Availability and changes to the app', body: [
      'We work to keep the app available but do not promise uninterrupted operation. Maintenance, security, faults of networks, stores or devices, and events outside our control can interrupt it.',
      'We may change the app for a valid reason: security, new technical conditions, legal requirements, fair balance, preventing abuse, or further development. This costs you nothing extra. If a change affects a paid digital product more than slightly, we tell you in good time in advance, and you may end the contract free of charge within 30 days as the law provides (§ 327r BGB).',
      'We may end the app or single features. We announce this at least 30 days ahead unless security, law or a third party forces us to act faster. Statutory claims for paid content you could not use remain unaffected.',
    ] },
    { title: 'Ending the contract', body: [
      'You can stop at any time and delete your data or account in the app, where offered, or by email. We may end a free contract with 30 days\' notice. Both sides may end the contract at once for good cause. For us, that includes serious violations of these terms, or repeated violations despite a warning.',
      'When the account is deleted, progress and virtual items are gone for good. Mandatory claims for paid content remain unaffected.',
    ] },
    { title: 'If you cause damage', body: ['If you culpably violate these terms or the rights of others and someone makes a claim against us because of it, you reimburse the resulting damage, including the necessary costs of legal defence. This does not apply if you were not at fault. Please support us with the information needed to defend against the claim.'] },
    { title: 'Liability', body: [
      'We are liable without limit for intent and gross negligence, for injury to life, body or health, under the Product Liability Act, where we gave a guarantee, and where we fraudulently concealed a defect.',
      'For slight negligence we are liable only if we breach an essential duty, meaning a duty that makes proper performance of the contract possible in the first place and that you may regularly rely on. In that case, liability is limited to the damage that is typical for this kind of contract and foreseeable. Any other liability for slight negligence is excluded.',
      'Liability without fault for defects that already existed when the contract was made (§ 536a(1), first alternative, BGB) is excluded where that rule applies. Your statutory rights for digital products (§§ 327 ff. BGB) remain unaffected.',
      'Within these limits we are not responsible for the behaviour or content of other users, for third-party services such as app stores, or for disruptions we did not cause. The same limits apply to our employees and helpers.',
    ] },
    { title: 'Changes to these terms', body: ['We may propose changes for a valid reason, for example new features, new laws, court decisions or security. We tell you about the changes in the app or by email before they take effect and ask for your consent. Continuing to use the app does not count as consent by itself. If you do not agree, the previous terms stay in force; we may then end the contract with 30 days\' notice if continuing on the old terms is not reasonable for us.'] },
    ...(c.ios ? [{ title: 'Apple App Store', body: ['If you got the app from the App Store: this contract is only between you and CK Labs, not Apple. Apple is not responsible for the app, its content, support or claims about it. If the app does not meet a warranty, you can tell Apple, and Apple will refund the purchase price of the app, if there was one. You may use the app on Apple devices you own or control under Apple\'s Usage Rules. You confirm that you are not in a country under a US embargo or on a US list of restricted parties. Apple and its subsidiaries are third-party beneficiaries of this contract and may enforce it. This does not limit your statutory rights against us.'] }] : []),
    { title: 'Law, courts and final points', body: [
      'German law applies, without the UN Convention on Contracts for the International Sale of Goods. If you are a consumer, mandatory protection under the law of the country where you live also stays in force, and you can use the courts there. If you are a merchant, the place of jurisdiction is Cologne.',
      'We are neither willing nor obliged to take part in dispute resolution before a consumer arbitration board. If one provision is invalid, the others remain in force and the law takes the place of the invalid one.',
      'Contact point for users and authorities under Art. 11 and 12 DSA: info@ck-labs.de, in English, German or Turkish.',
    ] },
  ];
}

function de(c: TermsConfig): Sec[] {
  return [
    { title: 'Anbieter und Vertrag', body: [
      `${c.app} wird angeboten von ${PROVIDER}, Deutschland (Einzelunternehmen; „CK Labs“, „wir“). Telefon und weitere Angaben stehen im Impressum unter kurzai.com/impressum. E-Mail: info@ck-labs.de.`,
      c.about,
      'Diese Bedingungen sind der Vertrag zwischen dir und CK Labs über die Nutzung der App. Die Datenschutzerklärung informiert über den Umgang mit Daten und ist nicht Teil des Vertrags.',
    ] },
    { title: 'Wer die App nutzen darf', body: [c.age, (c.adultsOnly ? '' : 'Minderjährige brauchen für Käufe die Zustimmung eines Elternteils oder Sorgeberechtigten. ') + 'Mach richtige Angaben zu deinem Alter und halte deinen Zugang geheim, soweit es Konten gibt. Für Handlungen über dein Konto bist du verantwortlich, wenn du sie zu vertreten hast, etwa weil du deinen Zugang weitergegeben hast. Sag uns sofort Bescheid, wenn jemand anderes dein Konto nutzt.'] },
    ...(c.extra ?? []),
    { title: 'Faire Nutzung', body: ['Nicht erlaubt ist:'], list: [
      'Cheats, Bots, Automatisierung oder veränderte Versionen der App zu verwenden oder Fehler auszunutzen, statt sie zu melden;',
      'unsere Server anzugreifen, zu überlasten oder ohne Erlaubnis auf Daten anderer zuzugreifen;',
      'mit mehreren Konten, falschen Identitäten oder technischen Tricks Grenzen oder Sperren zu umgehen;',
      'Konten oder virtuelle Gegenstände außerhalb der Funktionen der App zu verkaufen, zu kaufen, zu vermieten oder zu teilen;',
      'die App zu kopieren, weiterzuverkaufen oder zu dekompilieren, außer zwingendes Recht erlaubt es ausdrücklich (z. B. §§ 69d, 69e UrhG);',
      'die App für Rechtswidriges zu nutzen.',
    ] },
    ...(c.virtualItems ? [{ title: 'Virtuelle Inhalte haben keinen Geldwert', body: [
      'Spielwährung, Gegenstände, Ränge und Ähnliches sind Teile der App. Du erhältst ein persönliches, nicht übertragbares Recht, sie in der App zu nutzen. Sie sind kein Geld, keine Kryptowerte, keine Einlage und keine Anlage; wir zahlen sie nicht aus und tauschen sie nicht in Geld.',
      'Der Verlust virtueller Inhalte nach den normalen Regeln der App gehört dazu und begründet keinen Ersatzanspruch. Wir dürfen Werte, Chancen, Preise und Regeln anpassen, damit die App fair, sicher und funktionsfähig bleibt. Für bezahlte Inhalte gilt der Abschnitt über Änderungen.',
    ] }] : []),
    ...(c.purchases ? [{ title: 'Käufe und Widerrufsrecht', body: [
      `Du kannst ${c.purchases.items} kaufen. Preis, Inhalt und Laufzeit siehst du vor dem Kauf. Die Zahlung läuft über den Apple App Store oder Google Play; für Zahlung und Erstattung gelten auch deren Bedingungen, und Erstattungsanfragen gehen in der Regel an den Store.`,
      ...(c.purchases.subscription ? ['Abos verlängern sich um denselben Zeitraum, bis du kündigst. Kündige in den Abo-Einstellungen deines Apple- oder Google-Kontos spätestens 24 Stunden vor Ablauf. Das Löschen der App oder deines Kontos kündigt kein Abo.'] : []),
      'Verbraucher in der EU haben grundsätzlich ein 14-tägiges Widerrufsrecht. Bei digitalen Inhalten erlischt es nur dann vorzeitig, wenn du ausdrücklich zugestimmt hast, dass die Lieferung vor Ablauf der 14 Tage beginnt, bestätigt hast, dass du dadurch dein Widerrufsrecht verlierst, und eine Bestätigung darüber erhalten hast. Bei Dienstleistungen kann, soweit das Gesetz es vorsieht, Wertersatz für den schon genutzten Teil anfallen. Belehrung, Musterformular und Online-Widerruf: kurzai.com/widerruf.',
      'Wird ein Kauf erstattet, zurückgebucht oder war er betrügerisch, dürfen wir das dafür Gelieferte zurücknehmen. Hast du es schon verbraucht, dürfen wir den Wert später mit gleichartiger Spielwährung verrechnen. Deine gesetzlichen Rechte bei Mängeln digitaler Produkte bleiben unberührt.',
    ] }] : []),
    ...(c.ads ? [{ title: 'Werbung', body: ['Die App kann Werbung Dritter zeigen. Für Inhalt und Produkte ist der Werbende verantwortlich. Eine Belohnung für ein Video gibt es erst, wenn die App die Bestätigung hat, dass es vollständig lief.'] }] : []),
    ...(c.community ? [
      { title: 'Deine Inhalte und Regeln der Gemeinschaft', body: ['Du bist für das verantwortlich, was du schreibst, benennst oder hochlädst. Verboten sind:'], list: [
        'rechtswidrige Inhalte, Drohungen, Belästigung, Mobbing, Hass, Diskriminierung sowie die Verherrlichung von Gewalt oder Terror;',
        'sexuelle Inhalte und alles, was Minderjährige sexualisiert oder gefährdet;',
        'private Daten, Fotos oder Nachrichten anderer ohne deren Erlaubnis;',
        'Betrug, Spam, Werbung und das Auftreten als andere Person oder als unser Team;',
        'Inhalte, die Urheber-, Marken- oder andere Rechte verletzen.',
      ] },
      { title: 'Nutzungsrecht an deinen Inhalten', body: ['Deine Inhalte bleiben deine. Du erlaubst uns, sie zu speichern, zu vervielfältigen, technisch anzupassen, zu übersetzen und anzuzeigen, soweit das für Betrieb, Sicherheit und Moderation der App nötig ist. Dieses Recht ist einfach, kostenlos und weltweit und endet mit der Löschung, außer bei Kopien, die wir gesetzlich aufbewahren müssen oder als Beleg für einen Verstoß brauchen. Du bestätigst, die nötigen Rechte zu haben.'] },
      { title: 'Meldungen, Moderation und Beschwerden', body: [
        'Inhalte stammen von Nutzern, nicht von uns; wir machen sie uns nicht zu eigen. Eine allgemeine Pflicht zur Vorabprüfung besteht nicht (Art. 8 DSA). Erfahren wir von rechtswidrigen Inhalten, handeln wir unverzüglich.',
        'Jeder kann Inhalte in der App, soweit angeboten, oder per E-Mail an info@ck-labs.de melden. Nenne bitte die genaue Stelle (Nutzer, Zeit, Text oder Screenshot), den Grund der Rechtswidrigkeit, deinen Namen und deine E-Mail-Adresse sowie, dass du in gutem Glauben meldest. Wir bestätigen den Eingang, entscheiden sorgfältig und willkürfrei und teilen dir das Ergebnis mit.',
        'Je nach Schwere, Häufigkeit und Verschulden dürfen wir verwarnen, Inhalte entfernen oder verbergen, umbenennen, stummschalten, Funktionen einschränken, unfair erlangte Vorteile zurücknehmen oder das Konto sperren oder schließen. In schweren Fällen wie Drohungen, Betrug, Angriffen oder Gefahr für Minderjährige auch sofort. Automatische Filter können dabei helfen.',
        'Wir teilen Betroffenen Entscheidung und Grund mit und ob Automatik beteiligt war, sofern das Gesetz es nicht verbietet und wir sie erreichen können. Du kannst innerhalb von sechs Monaten kostenlos bei info@ck-labs.de widersprechen; dann prüft ein Mensch die Entscheidung. Der Rechtsweg bleibt offen. Bei Verdacht auf Straftaten, die Leben oder Sicherheit bedrohen, informieren wir die Behörden (Art. 18 DSA).',
      ] },
    ] : []),
    ...(c.ai ? [{ title: 'Künstliche Intelligenz', body: ['Teile der App nutzen künstliche Intelligenz. Du hast es dann mit einer Maschine zu tun, nicht mit einem Menschen. Ergebnisse können falsch, unvollständig oder unpassend sein. Prüfe sie, bevor du dich darauf verlässt. Sie sind keine Rechts-, Medizin-, Finanz- oder sonstige Fachberatung.'] }] : []),
    { title: 'Unsere Rechte an der App', body: ['App, Software, Bilder, Figuren, Musik, Texte und Namen gehören CK Labs oder den Lizenzgebern. Für die Dauer des Vertrags erhältst du ein einfaches, nicht übertragbares Recht zur privaten, nicht gewerblichen Nutzung.'] },
    { title: 'Verfügbarkeit und Änderungen der App', body: [
      'Wir bemühen uns um einen stabilen Betrieb, sagen aber keine ununterbrochene Verfügbarkeit zu. Wartung, Sicherheit, Störungen bei Netzen, Stores oder Geräten und Ereignisse außerhalb unserer Kontrolle können ihn unterbrechen.',
      'Wir dürfen die App aus triftigem Grund ändern: Sicherheit, neue technische Bedingungen, gesetzliche Vorgaben, faire Balance, Schutz vor Missbrauch oder Weiterentwicklung. Zusätzliche Kosten entstehen dir nicht. Beeinträchtigt eine Änderung ein bezahltes digitales Produkt mehr als nur unerheblich, informieren wir dich rechtzeitig vorher, und du kannst den Vertrag nach § 327r BGB innerhalb von 30 Tagen kostenlos beenden.',
      'Wir dürfen die App oder einzelne Funktionen einstellen und kündigen das mindestens 30 Tage vorher an, außer Sicherheit, Gesetz oder Dritte zwingen uns zu schnellerem Handeln. Gesetzliche Ansprüche wegen bezahlter, nicht nutzbarer Inhalte bleiben unberührt.',
    ] },
    { title: 'Ende des Vertrags', body: [
      'Du kannst jederzeit aufhören und deine Daten oder dein Konto in der App, soweit angeboten, oder per E-Mail löschen. Einen kostenlosen Vertrag dürfen wir mit 30 Tagen Frist kündigen. Beide Seiten dürfen aus wichtigem Grund fristlos kündigen; für uns zählen dazu schwere Verstöße oder wiederholte Verstöße trotz Abmahnung.',
      'Mit der Löschung sind Fortschritt und virtuelle Inhalte endgültig weg. Zwingende Ansprüche wegen bezahlter Inhalte bleiben unberührt.',
    ] },
    { title: 'Wenn du einen Schaden verursachst', body: ['Verletzt du schuldhaft diese Bedingungen oder Rechte anderer und werden wir deshalb in Anspruch genommen, ersetzt du uns den daraus entstehenden Schaden einschließlich der notwendigen Kosten der Rechtsverteidigung. Das gilt nicht, wenn dich kein Verschulden trifft. Bitte unterstütze uns mit den Angaben, die wir zur Abwehr brauchen.'] },
    { title: 'Haftung', body: [
      'Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit, nach dem Produkthaftungsgesetz, bei übernommenen Garantien und bei arglistig verschwiegenen Mängeln.',
      'Bei einfacher Fahrlässigkeit haften wir nur für die Verletzung einer wesentlichen Vertragspflicht, also einer Pflicht, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags erst ermöglicht und auf deren Einhaltung du regelmäßig vertrauen darfst. Die Haftung ist dann auf den vertragstypischen, vorhersehbaren Schaden begrenzt. Im Übrigen ist die Haftung für einfache Fahrlässigkeit ausgeschlossen.',
      'Die verschuldensunabhängige Haftung für anfängliche Mängel (§ 536a Abs. 1 Alt. 1 BGB) ist ausgeschlossen, soweit diese Vorschrift anwendbar ist. Deine gesetzlichen Rechte bei digitalen Produkten (§§ 327 ff. BGB) bleiben unberührt.',
      'In diesen Grenzen sind wir nicht verantwortlich für Verhalten und Inhalte anderer Nutzer, für Dienste Dritter wie App-Stores und für Störungen, die wir nicht zu vertreten haben. Dasselbe gilt zugunsten unserer Mitarbeiter und Erfüllungsgehilfen.',
    ] },
    { title: 'Änderungen dieser Bedingungen', body: ['Wir können Änderungen aus triftigem Grund vorschlagen, etwa bei neuen Funktionen, Gesetzen, Urteilen oder aus Sicherheitsgründen. Wir informieren dich vorher in der App oder per E-Mail und bitten um deine Zustimmung. Bloßes Weiternutzen gilt nicht als Zustimmung. Stimmst du nicht zu, gelten die bisherigen Bedingungen weiter; ist uns das nicht zumutbar, können wir den Vertrag mit 30 Tagen Frist kündigen.'] },
    ...(c.ios ? [{ title: 'Apple App Store', body: ['Hast du die App aus dem App Store, besteht dieser Vertrag nur zwischen dir und CK Labs, nicht mit Apple. Apple ist nicht verantwortlich für App, Inhalte, Support oder Ansprüche dazu. Erfüllt die App eine Gewährleistung nicht, kannst du Apple informieren; Apple erstattet dann einen etwaigen Kaufpreis der App. Du darfst die App nach Apples Nutzungsregeln auf Apple-Geräten verwenden, die dir gehören oder die du kontrollierst. Du bestätigst, dass du dich nicht in einem Land unter US-Embargo befindest und auf keiner US-Sanktionsliste stehst. Apple und seine Tochterunternehmen sind Drittbegünstigte dieses Vertrags und dürfen ihn durchsetzen. Deine gesetzlichen Rechte uns gegenüber bleiben unberührt.'] }] : []),
    { title: 'Recht, Gerichte und Schluss', body: [
      'Es gilt deutsches Recht ohne das UN-Kaufrecht. Bist du Verbraucher, bleibt der zwingende Schutz des Rechts deines Wohnsitzstaates erhalten, und du kannst die Gerichte dort anrufen. Für Kaufleute ist Gerichtsstand Köln.',
      'Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Ist eine Bestimmung unwirksam, bleiben die übrigen wirksam; an ihre Stelle tritt das Gesetz.',
      'Kontaktstelle für Nutzer und Behörden nach Art. 11 und 12 DSA: info@ck-labs.de, auf Deutsch, Englisch oder Türkisch.',
    ] },
  ];
}

function tr(c: TermsConfig): Sec[] {
  return [
    { title: 'Hizmet sağlayıcı ve sözleşme', body: [
      `${c.app}, ${PROVIDER}, Almanya tarafından sunulur (şahıs işletmesi; “CK Labs”, “biz”). Telefon ve diğer bilgiler kurzai.com/impressum adresindedir. E-posta: info@ck-labs.de.`,
      c.about,
      'Bu koşullar, uygulamanın kullanımı için seninle CK Labs arasındaki sözleşmedir. Gizlilik politikası verilerin nasıl işlendiğini açıklar; sözleşmenin parçası değildir.',
    ] },
    { title: 'Kimler kullanabilir', body: [c.age, (c.adultsOnly ? '' : 'Reşit değilsen satın alma için velinin veya vasinin izni gerekir. ') + 'Yaşını doğru bildir ve hesap varsa giriş bilgilerini kimseyle paylaşma. Giriş bilgilerini paylaşmak gibi kendi kusurundan doğan hesap işlemlerinden sen sorumlusun. Hesabını başkası kullanıyorsa bize hemen haber ver.'] },
    ...(c.extra ?? []),
    { title: 'Adil kullanım', body: ['Şunlar yasaktır:'], list: [
      'hile, bot, otomasyon veya değiştirilmiş uygulama kullanmak; hataları bildirmek yerine istismar etmek;',
      'sunucularımıza saldırmak, onları aşırı yüklemek veya başkalarının verilerine izinsiz erişmek;',
      'birden fazla hesap, sahte kimlik veya teknik yollarla sınırları ya da yasakları aşmak;',
      'hesapları veya sanal öğeleri uygulamanın sunduğu özellikler dışında satmak, satın almak, kiralamak ya da paylaşmak;',
      'emredici hukuk açıkça izin vermedikçe uygulamayı kopyalamak, yeniden satmak veya kaynak koda dönüştürmek;',
      'uygulamayı hukuka aykırı amaçlarla kullanmak.',
    ] },
    ...(c.virtualItems ? [{ title: 'Sanal öğelerin para değeri yoktur', body: [
      'Oyun parası, eşyalar, sıralamalar ve benzeri içerikler uygulamanın parçasıdır. Bunları uygulama içinde kullanmak için kişisel ve devredilemez bir hak alırsın. Para, kripto varlık, mevduat veya yatırım değildir; nakde çevrilmez.',
      'Sanal öğeleri uygulamanın normal kuralları içinde kaybetmek deneyimin parçasıdır ve tazminat hakkı doğurmaz. Uygulamanın adil, güvenli ve çalışır kalması için değerleri, şansları, fiyatları ve kuralları ayarlayabiliriz. Ücretini ödediğin içerikler için değişiklikler bölümü geçerlidir.',
    ] }] : []),
    ...(c.purchases ? [{ title: 'Satın alma ve cayma hakkı', body: [
      `Şunları satın alabilirsin: ${c.purchases.items}. Fiyat, içerik ve süre satın almadan önce gösterilir. Ödeme Apple App Store veya Google Play üzerinden yapılır; ödeme ve iadede mağazanın koşulları da geçerlidir ve iade talepleri genellikle mağazaya yapılır.`,
      ...(c.purchases.subscription ? ['Abonelikler sen iptal edene kadar aynı süreyle yenilenir. Dönem bitmeden en az 24 saat önce Apple veya Google hesabının abonelik ayarlarından iptal et. Uygulamayı veya hesabını silmek aboneliği iptal etmez.'] : []),
      'AB’deki tüketicilerin kural olarak 14 günlük cayma hakkı vardır. Dijital içerikte bu hak ancak 14 gün dolmadan teslimatın başlamasını açıkça istediysen, böylece hakkını kaybedeceğini bildiğini onayladıysan ve buna dair teyit aldıysan erken sona erer. Yaşadığın ülkenin emredici tüketici hakları, örneğin Türkiye’deki haklar, saklıdır. Bilgilendirme, örnek form ve çevrim içi cayma: kurzai.com/widerruf.',
      'Bir satın alma iade edilir, ödeme geri çekilir veya sahtecilik içerirse karşılığında verileni geri alabiliriz. Kullandıysan değerini sonradan aynı tür oyun parasından düşebiliriz. Ayıplı dijital ürünlere ilişkin yasal hakların saklıdır.',
    ] }] : []),
    ...(c.ads ? [{ title: 'Reklamlar', body: ['Uygulama üçüncü tarafların reklamlarını gösterebilir. Reklamın içeriğinden ve ürünlerinden reklam veren sorumludur. Video ödülü, videonun tamamlandığı uygulamaya bildirildiğinde verilir.'] }] : []),
    ...(c.community ? [
      { title: 'İçeriklerin ve topluluk kuralları', body: ['Yazdığın, adlandırdığın veya yüklediğin her şeyden sen sorumlusun. Şunlar yasaktır:'], list: [
        'hukuka aykırı içerik, tehdit, taciz, zorbalık, nefret söylemi, ayrımcılık, şiddeti veya terörü övme;',
        'cinsel içerik ve çocukları cinselleştiren ya da tehlikeye atan her şey;',
        'başkalarının kişisel verilerini, fotoğraflarını veya mesajlarını izinsiz paylaşmak;',
        'dolandırıcılık, spam, izinsiz reklam, başkasının veya ekibimizin kimliğine bürünmek;',
        'telif, marka veya başka hakları ihlal eden içerik.',
      ] },
      { title: 'İçeriğini kullanma iznimiz', body: ['İçeriğin senin kalır. Uygulamayı işletmek, güvenliğini sağlamak ve denetlemek için gerekli olduğu ölçüde içeriğini saklamamıza, çoğaltmamıza, teknik olarak uyarlamamıza, çevirmemize ve göstermemize izin verirsin. Bu izin münhasır değildir, ücretsizdir ve dünya çapındadır; içerik silinince sona erer. Yasa gereği saklamamız gereken veya ihlalin kanıtı olan kopyalar bunun dışındadır. Gerekli haklara sahip olduğunu onaylarsın.'] },
      { title: 'Bildirim, denetim ve itiraz', body: [
        'İçerikler bize değil kullanıcılara aittir; onları benimsemeyiz. İçerikleri önceden denetleme konusunda genel bir yükümlülüğümüz yoktur (AB Dijital Hizmetler Yasası, DSA m. 8). Hukuka aykırı bir içerikten haberdar olduğumuzda gecikmeden harekete geçeriz.',
        'Herkes içeriği uygulama içinden veya info@ck-labs.de adresinden bildirebilir. Lütfen içeriğin yerini (kullanıcı, zaman, metin veya ekran görüntüsü), neden hukuka aykırı olduğunu, adını ve e-posta adresini yaz ve bildirimi iyi niyetle yaptığını belirt. Bildirimi aldığımızı onaylar, özenle ve keyfî olmadan karar verir, sonucu sana iletiriz.',
        'İhlalin ağırlığına, sıklığına ve kusura göre uyarabilir, içeriği kaldırabilir veya gizleyebilir, özellikleri kısıtlayabilir, haksız kazanılmış avantajları geri alabilir, hesabı askıya alabilir veya kapatabiliriz. Tehdit, dolandırıcılık, saldırı veya çocuklara yönelik tehlike gibi ağır durumlarda bunu hemen yapabiliriz. Otomatik filtreler yardımcı olabilir.',
        'Yasa engellemedikçe ve ulaşabildiğimiz sürece, etkilenen kişiye kararı, nedenini ve otomasyon kullanılıp kullanılmadığını bildiririz. Altı ay içinde info@ck-labs.de adresine ücretsiz itiraz edebilirsin; kararı bir insan yeniden inceler. Yargı yolu açıktır. Hayatı veya güvenliği tehdit eden bir suç şüphesinde yetkililere haber veririz (DSA m. 18).',
      ] },
    ] : []),
    ...(c.ai ? [{ title: 'Yapay zekâ', body: ['Uygulamanın bazı bölümleri yapay zekâ kullanır. Bu durumda bir insanla değil, bir makineyle muhatap olursun. Sonuçlar yanlış, eksik veya uygunsuz olabilir. Güvenmeden önce kontrol et. Bunlar hukuki, tıbbi, mali veya başka bir profesyonel tavsiye değildir.'] }] : []),
    { title: 'Uygulamadaki haklarımız', body: ['Uygulama, yazılım, görseller, karakterler, müzik, metinler ve adlar CK Labs’a veya lisans verenlere aittir. Sözleşme süresince uygulamayı kişisel ve ticari olmayan amaçla kullanmak için basit ve devredilemez bir hak alırsın.'] },
    { title: 'Erişilebilirlik ve uygulamadaki değişiklikler', body: [
      'Uygulamayı açık tutmak için çalışırız ama kesintisiz çalışma sözü vermeyiz. Bakım, güvenlik, ağ, mağaza veya cihaz arızaları ve kontrolümüz dışındaki olaylar kesintiye yol açabilir.',
      'Uygulamayı geçerli bir nedenle değiştirebiliriz: güvenlik, yeni teknik koşullar, yasal gereklilikler, adil denge, kötüye kullanımın önlenmesi veya geliştirme. Bunun için ek ücret ödemezsin. Bir değişiklik ücretli bir dijital ürünü önemsizin ötesinde etkilerse sana zamanında önceden haber veririz; yasanın öngördüğü şekilde 30 gün içinde sözleşmeyi ücretsiz sona erdirebilirsin (Alman Medeni Kanunu, BGB § 327r).',
      'Uygulamayı veya bazı özellikleri sonlandırabiliriz. Güvenlik, yasa veya üçüncü bir taraf daha hızlı davranmamızı gerektirmedikçe bunu en az 30 gün önceden duyururuz. Kullanamadığın ücretli içeriklere ilişkin yasal hakların saklıdır.',
    ] },
    { title: 'Sözleşmenin sona ermesi', body: [
      'İstediğin zaman bırakabilir, verilerini veya hesabını sunulduğu yerde uygulamadan ya da e-postayla silebilirsin. Ücretsiz sözleşmeyi 30 gün önceden bildirerek sona erdirebiliriz. Haklı nedenle her iki taraf da sözleşmeyi hemen sona erdirebilir; bizim için ağır ihlaller ve uyarıya rağmen tekrarlanan ihlaller buna dâhildir.',
      'Hesap silinince ilerleme ve sanal öğeler kalıcı olarak gider. Ücretli içeriğe ilişkin emredici haklar saklıdır.',
    ] },
    { title: 'Zarara yol açarsan', body: ['Bu koşulları veya başkalarının haklarını kusurlu olarak ihlal edersen ve bu yüzden bize karşı talepte bulunulursa, gerekli hukuki savunma giderleri dâhil doğan zararı karşılarsın. Kusurun yoksa bu geçerli değildir. Talebe karşı savunma için gereken bilgileri bize vermeni rica ederiz.'] },
    { title: 'Sorumluluk', body: [
      'Kasıt ve ağır ihmalde; yaşam, beden veya sağlığın zarar görmesinde; Alman Ürün Sorumluluğu Yasası kapsamında; garanti verdiğimiz ve bir ayıbı hileyle gizlediğimiz durumlarda sınırsız sorumluyuz.',
      'Hafif ihmalde yalnızca esaslı bir yükümlülüğü ihlal edersek sorumluyuz; yani sözleşmenin gereği gibi yerine getirilmesini mümkün kılan ve yerine getirileceğine düzenli olarak güvenebileceğin bir yükümlülüğü. Bu durumda sorumluluk, bu tür sözleşme için tipik ve öngörülebilir zararla sınırlıdır. Hafif ihmalden doğan diğer sorumluluk hariç tutulur.',
      'Uygulandığı yerde, sözleşme kurulurken var olan ayıplar için kusursuz sorumluluk (BGB § 536a/1, birinci seçenek) hariç tutulur. Dijital ürünlere ilişkin yasal hakların (BGB §§ 327 vd.) saklıdır.',
      'Bu sınırlar içinde diğer kullanıcıların davranış ve içeriklerinden, uygulama mağazaları gibi üçüncü taraf hizmetlerinden ve kusurumuz olmayan kesintilerden sorumlu değiliz. Aynı sınırlar çalışanlarımız ve yardımcılarımız için de geçerlidir.',
    ] },
    { title: 'Bu koşullarda değişiklik', body: ['Yeni özellikler, yasalar, mahkeme kararları veya güvenlik gibi geçerli bir nedenle değişiklik önerebiliriz. Değişiklikleri yürürlüğe girmeden önce uygulamada veya e-postayla bildirir ve onayını isteriz. Uygulamayı kullanmaya devam etmen tek başına onay sayılmaz. Kabul etmezsen önceki koşullar geçerli kalır; bu bizden beklenemeyecekse sözleşmeyi 30 gün önceden bildirerek sona erdirebiliriz.'] },
    ...(c.ios ? [{ title: 'Apple App Store', body: ['Uygulamayı App Store’dan aldıysan bu sözleşme yalnızca seninle CK Labs arasındadır, Apple ile değildir. Apple uygulamadan, içeriğinden, destekten veya bunlara ilişkin taleplerden sorumlu değildir. Uygulama bir garantiyi karşılamazsa Apple’a bildirebilirsin; Apple varsa uygulamanın satın alma bedelini iade eder. Uygulamayı, sana ait olan veya kontrol ettiğin Apple cihazlarında Apple’ın Kullanım Kurallarına göre kullanabilirsin. ABD ambargosu altındaki bir ülkede bulunmadığını ve ABD yaptırım listelerinde yer almadığını onaylarsın. Apple ve iştirakleri bu sözleşmenin üçüncü taraf lehtarıdır ve onu uygulatabilir. Bize karşı yasal hakların saklıdır.'] }] : []),
    { title: 'Hukuk, mahkemeler ve son hükümler', body: [
      'BM Satım Sözleşmesi (CISG) hariç Alman hukuku geçerlidir. Tüketiciysen yaşadığın ülkenin emredici koruma hükümleri, örneğin Türk tüketici hukuku, geçerli kalır ve oradaki mahkeme ve hakem heyetlerine başvurabilirsin. Tacirler için yetkili yer Köln’dür.',
      'Almanya’daki bir tüketici uzlaştırma kurulu (Verbraucherschlichtungsstelle) önündeki süreçlere katılmaya istekli veya yükümlü değiliz. Bir hüküm geçersizse diğerleri geçerli kalır; geçersiz hükmün yerini yasa alır.',
      'DSA m. 11 ve 12 uyarınca kullanıcılar ve yetkili makamlar için iletişim noktası: info@ck-labs.de (Türkçe, Almanca veya İngilizce).',
    ] },
  ];
}

const TEXT = { en, de, tr };
const TITLE = { en: 'Terms of Use', de: 'Nutzungsbedingungen', tr: 'Kullanım Koşulları' };
const PRIVACY = { en: 'Privacy policy', de: 'Datenschutzerklärung', tr: 'Gizlilik politikası' };
const WITHDRAW = { en: 'Withdraw from a contract', de: 'Vertrag widerrufen', tr: 'Sözleşmeden cay' };

function Body({ s }: { s: Sec }) {
  return (
    <>
      {s.body.map((p) => <p key={p}>{p}</p>)}
      {s.list && <ul className="list-disc space-y-1 pl-5">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
    </>
  );
}

/** A full terms page. The first language is the main one; more languages follow below it. */
export function TermsPage({ versions }: { versions: TermsConfig[] }) {
  const main = versions[0];
  return (
    <LegalPage
      badge={main.app}
      title={versions.map((v) => TITLE[v.lang]).join(' / ')}
      updated={main.updated}
      intro={
        <>
          <A href={main.privacy}>{PRIVACY[main.lang]}</A> · <A href="/impressum">Impressum</A>
          {main.purchases && <> · <A href="/widerruf">{WITHDRAW[main.lang]}</A></>}
          {versions.length > 1 && versions.map((v) => <span key={v.lang}> · <A href={`#${v.lang}`}>{{ en: 'English', de: 'Deutsch', tr: 'Türkçe' }[v.lang]}</A></span>)}
        </>
      }
    >
      {versions.map((v) => (
        <div key={v.lang} id={v.lang} lang={v.lang} className="scroll-mt-6 space-y-6">
          {versions.length > 1 && <p className="pt-4 text-2xl font-bold">{TITLE[v.lang]}</p>}
          {TEXT[v.lang](v).map((s, i) => <Section key={s.title} title={`${i + 1}. ${s.title}`}><Body s={s} /></Section>)}
        </div>
      ))}
    </LegalPage>
  );
}

const P = {
  en: {
    title: 'Controller and your rights under the GDPR',
    controller: 'Controller:', bases: 'Why we may process data (legal bases):', transfer: 'Processing outside the EU',
    transferText: 'Some service providers named in this policy, or their parent companies, are based in the USA. Transfers rely on the EU-U.S. Data Privacy Framework (Art. 45 GDPR) where the provider is certified, and otherwise on the EU standard contractual clauses (Art. 46(2)(c) GDPR). Ask us if you want a copy of the safeguards.',
    object: 'Your right to object (Art. 21 GDPR):',
    objectText: 'you can object at any time, for reasons arising from your particular situation, to processing based on legitimate interests (Art. 6(1)(f) GDPR). You can object to direct marketing at any time without giving reasons.',
    rights: 'You also have the right to access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18) and data portability (Art. 20), and you can withdraw consent at any time with effect for the future. Write to info@ck-labs.de. To protect your data, we may ask a question to check who you are.',
    authority: 'You can complain to a data protection authority, in particular where you live. The authority responsible for us is the Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf, Germany, www.ldi.nrw.de.',
    provide: 'You do not have to give us data. Without the data that a function needs, that function does not work.',
    auto: 'We do not make decisions with legal or similarly significant effect based only on automated processing (Art. 22 GDPR).',
    dpo: 'We have not appointed a data protection officer.',
  },
  de: {
    title: 'Verantwortlicher und deine Rechte nach der DSGVO',
    controller: 'Verantwortlicher:', bases: 'Rechtsgrundlagen:', transfer: 'Verarbeitung außerhalb der EU',
    transferText: 'Einige der genannten Dienstleister oder ihre Mutterunternehmen sitzen in den USA. Übermittlungen beruhen auf dem EU-U.S. Data Privacy Framework (Art. 45 DSGVO), soweit der Anbieter zertifiziert ist, sonst auf den EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). Eine Kopie der Garantien bekommst du auf Anfrage.',
    object: 'Dein Widerspruchsrecht (Art. 21 DSGVO):',
    objectText: 'Du kannst der Verarbeitung auf Grundlage berechtigter Interessen (Art. 6 Abs. 1 lit. f DSGVO) jederzeit aus Gründen widersprechen, die sich aus deiner besonderen Situation ergeben. Direktwerbung kannst du jederzeit ohne Angabe von Gründen widersprechen.',
    rights: 'Du hast außerdem das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18) und Datenübertragbarkeit (Art. 20) und kannst eine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen. Schreib an info@ck-labs.de. Zum Schutz deiner Daten können wir nachfragen, ob du es wirklich bist.',
    authority: 'Du kannst dich bei einer Datenschutzbehörde beschweren, besonders an deinem Wohnort. Für uns zuständig ist die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf, www.ldi.nrw.de.',
    provide: 'Du musst uns keine Daten geben. Ohne die Daten, die eine Funktion braucht, funktioniert sie aber nicht.',
    auto: 'Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung treffen wir nicht ausschließlich automatisiert (Art. 22 DSGVO).',
    dpo: 'Ein Datenschutzbeauftragter ist nicht benannt.',
  },
  tr: {
    title: 'Veri sorumlusu ve GDPR kapsamındaki hakların',
    controller: 'Veri sorumlusu:', bases: 'Hukuki dayanaklar:', transfer: 'AB dışında işleme',
    transferText: 'Bu metinde adı geçen bazı hizmet sağlayıcılar veya ana şirketleri ABD’dedir. Aktarımlar, sağlayıcı sertifikalıysa AB-ABD Veri Gizliliği Çerçevesi’ne (GDPR m. 45), değilse AB standart sözleşme hükümlerine (GDPR m. 46/2-c) dayanır. Güvencelerin bir kopyasını bizden isteyebilirsin.',
    object: 'İtiraz hakkın (GDPR m. 21):',
    objectText: 'Meşru menfaate dayanan işlemeye (GDPR m. 6/1-f), özel durumundan kaynaklanan nedenlerle her zaman itiraz edebilirsin. Doğrudan pazarlamaya her zaman neden göstermeden itiraz edebilirsin.',
    rights: 'Ayrıca verilerine erişme (m. 15), düzeltme (m. 16), silme (m. 17), kısıtlama (m. 18) ve taşıma (m. 20) hakların vardır; verdiğin izni ileriye dönük olarak her zaman geri alabilirsin. info@ck-labs.de adresine yaz. Verilerini korumak için kimliğini doğrulayan bir soru sorabiliriz. Türkiye’de yaşıyorsan 6698 sayılı KVKK kapsamındaki hakların da saklıdır.',
    authority: 'Özellikle yaşadığın yerdeki veri koruma kurumuna şikâyette bulunabilirsin; Türkiye’de bu, Kişisel Verileri Koruma Kurumu’dur. Bizden sorumlu Alman makamı: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf, www.ldi.nrw.de.',
    provide: 'Bize veri vermek zorunda değilsin. Ancak bir özelliğin ihtiyaç duyduğu veri olmadan o özellik çalışmaz.',
    auto: 'Hukuki veya benzer şekilde önemli sonuç doğuran kararları yalnızca otomatik işlemeye dayanarak vermeyiz (GDPR m. 22).',
    dpo: 'Veri koruma görevlisi atanmamıştır.',
  },
};

/** The part of a privacy policy that is the same for every app (Art. 13 GDPR). `automated` replaces the default sentence. */
export function PrivacyCore({ lang, bases, automated }: { lang: Lang; bases?: string[]; automated?: string }) {
  const t = P[lang];
  return (
    <div lang={lang}>
      <Section title={t.title}>
        <p>
          <strong className="text-white">{t.controller}</strong> {PROVIDER}, {{ en: 'Germany', de: 'Deutschland', tr: 'Almanya' }[lang]}.{' '}
          <A href="mailto:info@ck-labs.de">info@ck-labs.de</A> · <A href="/impressum">Impressum</A>. {t.dpo}
        </p>
        {bases && <><p><strong className="text-white">{t.bases}</strong></p><ul className="list-disc space-y-1 pl-5">{bases.map((b) => <li key={b}>{b}</li>)}</ul></>}
        <p><strong className="text-white">{t.transfer}:</strong> {t.transferText}</p>
        <p className="rounded-lg border border-white/20 p-4"><strong className="text-white">{t.object} {t.objectText}</strong></p>
        <p>{t.rights}</p>
        <p>{t.authority}</p>
        <p>{t.provide} {automated ?? t.auto}</p>
      </Section>
    </div>
  );
}

export function PolicySections({ sections }: { sections: Sec[] }) {
  return <>{sections.map((s, i) => <Section key={s.title} title={`${i + 1}. ${s.title}`}><Body s={s} /></Section>)}</>;
}

/** Adds single clauses to a page that keeps its own text. Titles must match the clause titles above. */
export function TermsSupplement({ cfg, only }: { cfg: TermsConfig; only: string[] }) {
  const all = TEXT[cfg.lang](cfg);
  const missing = only.filter((t) => !all.some((s) => s.title === t));
  if (missing.length) throw new Error(`Unknown clause: ${missing.join(', ')}`);
  return <div className="space-y-6 pt-6">{all.filter((s) => only.includes(s.title)).map((s) => <Section key={s.title} title={s.title}><Body s={s} /></Section>)}</div>;
}
