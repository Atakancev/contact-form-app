import { legalMetadata } from '../../legal-metadata';
import { profileVisibilitySections } from "../../profile-visibility-privacy";

export const metadata = legalMetadata('de', "Datenschutzrichtlinie", 'privacy');

const sections = [
  {
    title: "Welche Daten wir verarbeiten",
    body: [
      "CK-Labs verarbeitet je nach Nutzung unter anderem Konto- und Profildaten wie Konto-IDs, Anmeldeinformationen aus unterstützten Login-Diensten, E-Mail-Adresse, Anzeigename, Avatar, Sprache, Zeitzone, Kontoeinstellungen, dein Geburtsdatum, falls du es angibst, und ob du dein Alter im Profil anzeigen lässt, sowie Ereignisse zu Erstellung, Anmeldung, Wiederherstellung, Sperrung oder Löschung eines Kontos.",
      "Für die dauerhafte TycoonX-Spielwelt werden die für den Spielbetrieb erforderlichen Spiel- und Wirtschaftsdaten verarbeitet, darunter Level, Erfahrung, Fähigkeiten, Berufe, Erfolge, Aufgaben, Belohnungen, Energie, Gesundheit, Fortschritt, Inventar, Spielwährung und Diamond-Bestände, virtuelle Gegenstände, Produktion, Shops, Wohnen, Logistik, Unternehmen, Jobs, Kredite, Aktien, Verträge, Marktaktivität und sonstiger Spielzustand.",
      "Dazu gehören auch Transaktions- und Ledger-Daten, die benötigt werden, um Kontostände, Spielintegrität und Streitverläufe nachvollziehbar zu halten, sowie Berechtigungsstatus für entgeltliche oder kostenlose Funktionen wie VIP.",
      "Bei Käufen oder Wiederherstellungen können wir insbesondere Zahlungsplattform oder Zahlungsanbieter, Produktkennung, Transaktionskennung und gegebenenfalls ursprüngliche Transaktionskennung, Kauf-, Aktivierungs-, Ablauf-, Erstattungs-, Widerrufs-, Stornierungs- oder Chargeback-Status, Belege oder signierte Transaktionsdaten, Validierungstoken sowie Bereitstellungs-, Wiederherstellungs-, Migrations- oder Korrekturhistorie verarbeiten. Vollständige Kartennummern erhalten wir von Plattform-Stores oder Zahlungsabwicklern in der Regel nicht.",
      "Zum Schutz von Nutzern, Käufen und Spielwirtschaft können Login- und Sitzungsdaten, IP-Adresse, verfügbare Geräte- oder Plattforminformationen, App-Version, Betriebssystem, Diagnose- oder Crashdaten, technische Ereignisse, Rate-Limit-Ereignisse, fehlgeschlagene Anmeldeversuche, verdächtige Zugriffsmuster, ungültige Kaufprüfungen, Exploit-Indikatoren, Anti-Abuse-Signale und Moderations- oder Sicherheitsprotokolle verarbeitet werden.",
      "Wir können außerdem globale oder private Chat-Inhalte, Profiltexte, Unternehmens- oder Community-Inhalte, Meldungen und sonstige nutzergenerierte Inhalte sowie Supporttickets, Kontaktformularanfragen, Bugreports, Beschwerden, Einsprüche und gesendete Anhänge verarbeiten. Dazu können Metadaten wie Zeitstempel, Absender- oder Empfängerkennung, Moderationsstatus und Meldehistorie gehören.",
      "Zur Analyse von Nutzung und Stabilität können wir Informationen zu Funktionsnutzung, Sitzungen, Bindung, Navigation, Performance und Interaktionen, aggregierte Wirtschaftsdaten, Referral- oder Kampagneninformationen und gegebenenfalls Daten integrierter Analytikdienste verarbeiten.",
      "Informationen können außerdem von Apple App Store, Google Play, Xsolla, weiteren autorisierten Zahlungsanbietern, Login-Anbietern sowie Hosting-, Datenbank-, Speicher-, Analyse-, Crash-, Moderations-, Benachrichtigungs- oder Sicherheitsdiensten stammen, soweit dies zur Bereitstellung des Dienstes erforderlich ist.",
    ],
  },
  {
    title: "Warum wir Daten verarbeiten",
    body: [
      "Wir verarbeiten Daten, um Konten zu erstellen, zu authentifizieren, zu verwalten und zu schützen, TycoonX zu betreiben und den persistenten Spielzustand zu synchronisieren sowie entgeltliche Inhalte wie Diamonds und VIP bereitzustellen, wiederherzustellen, zu prüfen und abzugleichen.",
      "Die Verarbeitung dient außerdem dazu, doppelte Bereitstellung, gefälschte Belege, Chargeback-Missbrauch, Exploits, unautorisierte Transfers, Cheats, Kontoübernahmen und andere Missbrauchsformen zu verhindern, Vorfälle zu untersuchen und beschädigten oder ungültigen Spielzustand zu korrigieren.",
      "Wir nutzen Daten auch für Support, Kauf- und Berechtigungsstreitigkeiten, Einsprüche, Community-Moderation, Durchsetzung der TycoonX-Nutzungsbedingungen und Community Standards, Fehlerdiagnose, Stabilitätsverbesserung, Wirtschaftsbalancing, Funktionsentwicklung sowie Service-, Sicherheits-, Kauf-, Support-, Rechts- und Betriebsmitteilungen. Außerdem nutzen wir KI-Dienste, um Community-Inhalte zu moderieren, Supportanfragen zu beantworten, den Ingame-Assistenten bereitzustellen, Texte auf Wunsch zu übersetzen und Ingame-Nachrichten zu verfassen, und wir zeigen optionale Prämienwerbung.",
      "Soweit erforderlich, verarbeiten wir Daten zur Erfüllung rechtlicher, steuerlicher, buchhalterischer, verbraucherschützender, betrugspräventiver oder regulatorischer Pflichten sowie zur Begründung, Ausübung oder Verteidigung von Rechtsansprüchen.",
    ],
  },
  {
    title: "Rechtsgrundlagen",
    body: [
      "Soweit die DSGVO oder vergleichbares Recht gilt, stützen wir die jeweilige Verarbeitung je nach Zweck auf eine oder mehrere Rechtsgrundlagen.",
      "Vertragserfüllung: für Verarbeitungen, die erforderlich sind, um den angeforderten TycoonX-Dienst bereitzustellen, etwa Kontozugang, Gameplay, synchronisierten Spielzustand, Kaufbereitstellung, gültige Wiederherstellung von Berechtigungen und Support.",
      "Berechtigte Interessen: insbesondere zum Schutz von Konten und Infrastruktur, zur Betrugs- und Cheat-Prävention, Wahrung der Spielwirtschaft, Diagnose technischer Probleme, Aufrechterhaltung der Sicherheit, Verteidigung von Ansprüchen, verhältnismäßiger Community-Moderation und Verbesserung von TycoonX, soweit diese Interessen nicht durch deine Rechte und Interessen überwogen werden.",
      "Rechtliche Verpflichtung: wenn die Verarbeitung aufgrund anwendbaren Rechts erforderlich ist, etwa für Buchhaltung, Steuern, Verbraucherschutz, rechtmäßige Behördenanfragen oder gesetzliche Aufbewahrungspflichten.",
      "Einwilligung: wenn sie für optionale Verarbeitungen wie personalisierte Werbung, das Speichern von oder den Zugriff auf Informationen auf deinem Gerät zu Werbezwecken (soweit § 25 TDDDG oder vergleichbare ePrivacy-Vorschriften eine Einwilligung verlangen), bestimmtes Marketing, Cookies, Analytik oder andere freiwillige Funktionen erforderlich ist. Eine Einwilligung kann jederzeit mit Wirkung für die Zukunft widerrufen werden, ohne die bis dahin rechtmäßige Verarbeitung zu berühren.",
    ],
  },
  {
    title: "Daten, die für TycoonX erforderlich sind",
    body: [
      "Bestimmte Daten sind notwendig, um den TycoonX-Vertrag zu erfüllen oder einen Kauf zu verarbeiten. Beispielsweise wird eine Konto-ID benötigt, um dauerhaften Spielzustand zu speichern, und gültige Transaktions- oder Berechtigungsdaten werden benötigt, um entgeltliche Inhalte korrekt bereitzustellen, wiederherzustellen, zu erstatten, zu widerrufen oder abzugleichen.",
      "Werden erforderliche Daten nicht bereitgestellt oder können sie nicht geprüft werden, kann CK-Labs möglicherweise kein Konto erstellen oder authentifizieren, keinen Kauf bereitstellen, keine Berechtigung wiederherstellen oder die betroffene Funktion nicht anbieten.",
      "Optionale Angaben und nicht für den Kerndienst erforderliche Verarbeitungen werden, soweit rechtlich erforderlich, getrennt behandelt und mit gesonderten Einwilligungs- oder Kontrollmöglichkeiten versehen.",
    ],
  },
  {
    title: "Wie wir Daten weitergeben",
    body: [
      "CK-Labs verkauft keine personenbezogenen Daten.",
      "Daten können an Dienstleister weitergegeben werden, die Hosting, Datenbanken, Authentifizierung, Speicherung, Analytik, Diagnose, Moderation, Kommunikation, Benachrichtigungen, Sicherheit oder andere technische Funktionen unterstützen. Sie erhalten nur die für ihre Aufgabe vernünftigerweise erforderlichen Informationen und unterliegen den anwendbaren vertraglichen und gesetzlichen Schutzvorgaben.",
      "Apple, Google, Xsolla oder andere autorisierte Plattform- und Zahlungsanbieter können Daten erhalten, soweit dies zur Prüfung von Käufen, Wiederherstellungen, Berechtigungsstatus, Erstattungen, Widerrufen, Betrug, Streitigkeiten, Steuern oder Plattformregeln erforderlich ist.",
      "Apple, Google, Xsolla, Banken, Kartennetzwerke und andere Zahlungsteilnehmer können für Teile ihrer eigenen Zahlungs-, Betrugs-, Steuer-, Konto- oder Plattformverarbeitung eigenständige Verantwortliche sein. Für diese eigenständige Verarbeitung gelten deren Datenschutzinformationen und gesetzlichen Pflichten.",
      "Informationen, die du bewusst über öffentliche Social- oder Multiplayer-Funktionen veröffentlichst, können für andere Nutzer sichtbar sein, etwa Profilangaben, öffentliche Chats, Ranglisten, Unternehmenszugehörigkeit, Marktangebote oder öffentliche Spielaktionen.",
      "Wir können Daten offenlegen, wenn dies gesetzlich oder aufgrund wirksamen Rechtsverfahrens erforderlich ist oder vernünftigerweise notwendig ist, um Nutzer zu schützen, Betrug zu verhindern, Sicherheitsvorfälle zu untersuchen oder Rechtsansprüche zu begründen, auszuüben oder zu verteidigen.",
      "Wird TycoonX oder CK-Labs umstrukturiert, verkauft, verschmolzen, finanziert oder übertragen, können relevante Daten als Teil dieser Transaktion nach Maßgabe des Datenschutzrechts übertragen werden. Erforderliche Hinweise, Zustimmungen oder Schutzmaßnahmen werden eingehalten.",
      "Auch KI-Dienste Dritter sind von diesen Regeln nicht ausgenommen. Die von TycoonX genutzten KI-Dienste und die Daten, die sie erhalten, werden im folgenden Abschnitt „KI-Dienste“ beschrieben.",
    ],
  },
  {
    title: "KI-Dienste",
    body: [
      "TycoonX nutzt KI-Dienste Dritter für die unten genannten Funktionen. Wenn eine Funktion ausgeführt wird, senden wir dem Anbieter den Text oder das Bild, den bzw. das er benötigt, sowie den dafür erforderlichen Mindestkontext, etwa eine Spieler-ID oder einen Anzeigenamen, die Sprache und die für die Anfrage relevanten Spieldaten. Deine E-Mail-Adresse, dein Passwort und deine Zahlungsdaten senden wir nicht an KI-Anbieter.",
      "Community-Moderation (OpenAI): Chatnachrichten, Anzeigenamen, Profiltexte, Bücher, Briefe, Beiträge, Kunstwerke und Meldungen, die du sendest oder veröffentlichst, werden auf Spam, Betrug, Belästigung, Hassrede, sexuelle Inhalte, Gewalt und andere nach den Nutzungsbedingungen und Community Standards verbotene Inhalte geprüft.",
      "Support Center (OpenAI): Deine Ticketnachrichten und Anhänge sowie die zur Beantwortung erforderlichen Konto- und Spieldaten werden verwendet, um Antworten der TycoonX-KI zu entwerfen oder zu senden und Fälle für das Team vorzubereiten.",
      "Ingame-Assistent (OpenAI): die Fragen, die du dem Assistenten stellst, und die zur Beantwortung erforderlichen Spielinformationen.",
      "Übersetzung (OpenAI, Google Gemini, DeepL und OpenRouter als Weiterleitungsdienst für diese Modelle): der Text, den du von TycoonX übersetzen lässt. Eine Anfrage kann an mehr als einen dieser Anbieter gesendet werden, damit die schnellste Antwort verwendet werden kann.",
      "Ingame-Nachrichten und Events (OpenAI): öffentliche Chatnachrichten, öffentliche Beiträge, Anzeigenamen und öffentliche Spielaktivitäten werden verwendet, um Ausgaben der Ingame-Nachrichten zu verfassen und Event-Einsendungen bewerten zu helfen. Die Nachrichtenausgaben können Anzeigenamen nennen und öffentliche Nachrichten zitieren.",
      "Rollenbewerbungen (OpenAI): deine Antworten im KI-Interview, wenn du dich auf eine Community-Rolle bewirbst.",
      "Antworten der TycoonX-KI im Support Center, Antworten des Ingame-Assistenten und Ingame-Nachrichtenausgaben werden von einer KI erzeugt.",
      "Wir nutzen die Business-API-Dienste dieser Anbieter. Nach deren Bedingungen verarbeiten die Anbieter die Daten in unserem Auftrag, dürfen sie nicht zum Training ihrer Modelle verwenden und dürfen sie nur für einen begrenzten Zeitraum zur Missbrauchserkennung oder soweit gesetzlich vorgeschrieben speichern. Die Anbieter können die Daten in den Vereinigten Staaten verarbeiten.",
      "Wir stützen uns auf die Vertragserfüllung für Funktionen, die du auf eigenen Wunsch nutzt (Übersetzung, Assistent und Support), und auf unsere berechtigten Interessen für Moderation, Sicherheit und Ingame-Nachrichten. Die Moderation ist Voraussetzung für die Nutzung der Community-Funktionen; Übersetzung und Assistent sind optional. Du kannst der Verarbeitung auf Grundlage berechtigter Interessen widersprechen.",
      "KI-Ergebnisse können einzelne Inhalte automatisch ausblenden, zurückhalten oder archivieren. Kontobeschränkungen und Sperren, Gerichts- und Officer-Entscheidungen sowie Erstattungs- oder Entschädigungsentscheidungen werden nicht allein von einer KI getroffen. Wenn du glaubst, dass ein Inhalt irrtümlich entfernt wurde, wende dich an den TycoonX Support oder nutze den Einspruch in der App; ein Mensch prüft den Fall.",
      "Bevor du zum ersten Mal eine Funktion nutzt, die deine Inhalte an einen KI-Dienst sendet, erklärt TycoonX dies und bittet dich um deine Erlaubnis. Wenn du sie nicht erteilst, funktioniert das Spiel weiter, aber Funktionen, die diese Prüfungen benötigen (etwa Chat, Beiträge, Kunstwerke, Bücher, Briefe, Übersetzung und der Assistent), bleiben ausgeschaltet, bis du sie erlaubst. Du kannst das jederzeit unter Profil, KI-Sicherheitsprüfungen ändern. Diese Entscheidung legt fest, ob du diese Funktionen nutzt; für die Verarbeitung selbst stützen wir uns auf die hier beschriebenen Rechtsgrundlagen.",
    ],
  },
  {
    title: "Werbung",
    body: [
      "TycoonX zeigt optionale Prämienwerbung, zum Beispiel wenn du dich entscheidest, eine Anzeige anzusehen, um Energie zu erhalten. Anzeigen werden nur gezeigt, wenn du dich dafür entscheidest. Wir nutzen Google AdMob (Google Ireland Limited im EWR und in der Schweiz, Google LLC in allen anderen Ländern), das für die eigene Verarbeitung zu Werbezwecken nach der Datenschutzerklärung von Google als eigenständiger Verantwortlicher handelt.",
      "Wenn eine Anzeige angefordert wird, kann Google deine IP-Adresse, den Gerätetyp, das Betriebssystem, die App-Version, die Sprache, einen aus der IP-Adresse abgeleiteten ungefähren Standort, Anzeigenanfragen, Impressionen, Klicks, abgeschlossene Wiedergaben und Prämienereignisse, deine Einwilligungsentscheidungen sowie die Werbe-ID des Geräts (IDFA unter iOS, Android-Werbe-ID unter Android) erhalten, soweit deine Einstellungen und Entscheidungen dies zulassen.",
      "Im EWR, im Vereinigten Königreich und in der Schweiz zeigt TycoonX die Einwilligungsmeldung von Google, bevor eine Anzeige angefordert wird. Anzeigen werden nur personalisiert, wenn du zustimmst. Stimmst du nicht zu, kann Google nicht personalisierte oder eingeschränkte Anzeigen ausspielen, die weiterhin Geräte- und technische Daten nutzen, um Anzeigen auszuliefern, die Häufigkeit einer Anzeige zu begrenzen, Betrug zu verhindern und die Leistung zu messen. Unter iOS wird deine Werbe-ID nur verwendet, wenn du das Tracking in der Tracking-Abfrage von Apple erlaubst. Wenn du uns mitgeteilt hast, dass du unter 16 bist, fordert TycoonX nur nicht personalisierte, für Jugendliche geeignete Anzeigen an, zeigt die Tracking-Abfrage von Apple nicht und bietet keine Möglichkeit, eine Anzeige für Energie anzusehen.",
      "Du kannst deine Entscheidung jederzeit ändern: in TycoonX unter Profil, Datenschutzoptionen für Werbung (soweit für deine Region angezeigt), unter iOS in Einstellungen, Datenschutz & Sicherheit, Tracking und unter Android in Einstellungen, Datenschutz, Werbung. Der Widerruf der Einwilligung berührt die bis dahin erfolgte Verarbeitung nicht. Wenn du personalisierte Werbung ablehnst, kannst du weiterhin Prämienwerbung ansehen. Wenn du nicht die Einwilligung gibst, die Google benötigt, um überhaupt eine Anzeige zu zeigen, bietet TycoonX keine Möglichkeit, eine Anzeige für Energie anzusehen. Energie kannst du weiterhin auf anderen Wegen erhalten.",
    ],
  },
  {
    title: "Öffentliche und private Community-Inhalte",
    body: [
      "Inhalte, die du in TycoonX bewusst öffentlich machst, können anderen Nutzern im Rahmen des Dienstes angezeigt werden. Soweit die TycoonX-Nutzungsbedingungen und Community Standards erlauben, öffentliche UGC-Inhalte für Community- oder Werbezwecke hervorzuheben, nutzt CK-Labs dafür eine geeignete Rechtsgrundlage und berücksichtigt den Veröffentlichungskontext, anwendbare Einstellungen, Rechte Dritter und zwingendes Recht. Ist für einen bestimmten Werbezweck eine Einwilligung erforderlich, wird sie gesondert eingeholt.",
      "Private Direktnachrichten, private Supportkommunikation und nicht öffentliche Meldungen werden nur soweit erforderlich verarbeitet, um den Dienst bereitzustellen, zu sichern, zu moderieren, zu unterstützen, zu untersuchen oder rechtlich zu schützen. Sie werden nicht allein deshalb öffentlich gemacht oder für öffentliche Werbung verwendet.",
      "Zugriff zu Moderations- oder Rechtsprüfungszwecken auf private Kommunikation ist auf Fälle beschränkt, in denen dies vernünftigerweise erforderlich und rechtmäßig ist, etwa zur Bearbeitung einer Meldung, zum Schutz von Nutzern, zur Untersuchung von Missbrauch oder Betrug, zur Erfüllung gesetzlicher Pflichten oder zur Begründung oder Verteidigung von Rechtsansprüchen.",
    ],
  },
  {
    title: "Internationale Datenübermittlungen",
    body: [
      "TycoonX und einzelne Dienstleister können Daten in Ländern außerhalb deines Aufenthaltsstaats verarbeiten.",
      "Soweit die DSGVO oder vergleichbare Übermittlungsbeschränkungen gelten, verwenden wir bei Bedarf einen geeigneten gesetzlichen Übermittlungsmechanismus, etwa einen Angemessenheitsbeschluss, Standardvertragsklauseln oder eine andere anerkannte Garantie. Internationale Übermittlungen werden nicht allein darauf gestützt, dass die Nutzung von TycoonX als Einwilligung gelten soll. Dazu gehören die oben beschriebenen KI- und Werbeanbieter, die Daten in den Vereinigten Staaten verarbeiten können; für diese Übermittlungen stützen wir uns auf das EU-U.S. Data Privacy Framework, soweit der Anbieter danach zertifiziert ist, und andernfalls auf Standardvertragsklauseln.",
      "Soweit dir das Recht einen Anspruch auf Informationen über verwendete Übermittlungsgarantien gibt, kannst du den TycoonX Support kontaktieren und weitere Informationen oder eine verfügbare Kopie der betreffenden Garantien anfordern, vorbehaltlich zulässiger Schwärzungen und Vertraulichkeitsinteressen Dritter.",
    ],
  },
  {
    title: "Speicherdauer",
    body: [
      "Personenbezogene Daten werden nur so lange gespeichert, wie dies für den Zweck der Erhebung vernünftigerweise erforderlich ist und für zusätzliche Zeiträume, die gesetzlich vorgeschrieben oder zulässig sind.",
      "Aktive Konto- und Spieldaten können während der Kontonutzung und soweit für die Bereitstellung des Dienstes erforderlich gespeichert werden. Supportunterlagen können für einen angemessenen Zeitraum für Rückfragen, Streitigkeiten, Missbrauch oder Rechtsansprüche aufbewahrt werden.",
      "Kauf-, Erstattungs-, Berechtigungs-, Wiederherstellungs-, Transaktions-, Buchhaltungs- und Steuerdaten können für gesetzliche Aufbewahrung, Vertragserfüllung, Betrugsprävention oder Streitbearbeitung gespeichert werden. Sicherheits-, Anti-Fraud-, Exploit-, Moderations- und Auditdaten können für einen angemessenen Zeitraum erhalten bleiben, soweit dies zum Schutz des Dienstes, zur Erkennung wiederholten Missbrauchs, zur Untersuchung von Vorfällen oder zur Rechtsverteidigung erforderlich ist.",
      "Private Kommunikation wird nicht allein deshalb unbegrenzt gespeichert, weil sie einmal moderiert wurde. Eine längere Speicherung benötigt einen gesonderten rechtmäßigen Grund, etwa einen laufenden Streit, eine Sicherheitsuntersuchung, einen Rechtsanspruch oder eine gesetzliche Pflicht.",
      "Backup-Kopien können für einen begrenzten Backup-Zyklus bis zur Löschung oder Überschreibung verbleiben. Anonymisierte oder tatsächlich aggregierte Daten können weiter gespeichert werden, wenn sie keine Person mehr identifizieren. KI-Anbieter speichern Anfragedaten nur für den begrenzten Zeitraum, den ihre Business-API-Bedingungen erlauben, in der Regel zur Missbrauchserkennung, sofern das Gesetz keine längere Speicherung verlangt.",
      "Nach Kontolöschung löschen oder anonymisieren wir personenbezogene Daten, die nicht mehr erforderlich sind, vorbehaltlich gesetzlicher Aufbewahrungspflichten, berechtigter Wiederherstellungsbedürfnisse für gültige Berechtigungen und technischer Backup-Zyklen.",
    ],
  },
  {
    title: "Deine Datenschutzrechte",
    body: [
      "Je nach anwendbarem Recht kannst du insbesondere Auskunft über gespeicherte personenbezogene Daten, Berichtigung unrichtiger Daten, Löschung, Einschränkung bestimmter Verarbeitungen, Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen, Datenübertragbarkeit, Widerruf einer Einwilligung sowie Beschwerde bei einer zuständigen Datenschutzaufsichtsbehörde verlangen.",
      "Eine Kontolöschung kann über TycoonX angefordert werden, soweit diese Möglichkeit dort bereitsteht, oder über den TycoonX Support. Vor Bearbeitung eines Antrags kann eine angemessene Identitätsprüfung erforderlich sein.",
      "Bestimmte Daten dürfen weiterhin gespeichert werden, soweit dies aufgrund gesetzlicher, steuerlicher, buchhalterischer, vertraglicher, betrugspräventiver, sicherheitsbezogener, streitbezogener, berechtigungsbezogener oder rechtsverteidigender Gründe erforderlich oder zulässig ist.",
    ],
  },
  {
    title: "Kontolöschung und entgeltliche Berechtigungen",
    body: [
      "Die Löschung eines TycoonX-Kontos ist nicht dasselbe wie die Beantragung einer Zahlungserstattung.",
      "Durch Kontolöschung können kontobezogener Spielfortschritt, Diamonds, verbrauchbarer Wert, Inventar, Social-Daten und anderer Profilzustand dauerhaft entfernt werden. Die Kontolöschung erzeugt nicht automatisch einen Anspruch auf Barauszahlung oder Erstattung.",
      "Die Löschung eines TycoonX-Kontos löscht oder invalidiert nicht zwingend davon getrennte Transaktionsdaten bei Apple, Google, Xsolla oder anderen Zahlungsanbietern. Bleibt ein gültiger Lifetime VIP oder eine andere nicht verbrauchbare bzw. wiederherstellbare Berechtigung nach Plattformregeln, Anbieteraufzeichnungen, Vertrag oder zwingendem Recht dem Käufer zugeordnet, darf CK-Labs die minimal erforderlichen Transaktions- und Berechtigungsnachweise aufbewahren, die vernünftigerweise benötigt werden, um die Berechtigung später zu prüfen und wiederherzustellen.",
      "Eine spätere Wiederherstellung kann einen angemessenen Nachweis erfordern, dass derselbe Käufer das betreffende Plattform- oder Zahlungskonto kontrolliert. Die Wiederherstellung einer entgeltlichen Berechtigung stellt gelöschten Spielfortschritt, verbrauchte Diamonds, Inventar, Verlauf oder übertragene Vermögenswerte nicht wieder her, soweit zwingendes Recht nichts anderes verlangt.",
      "Erstattungsrechte richten sich weiterhin nach dem Verfahren des Zahlungsanbieters und zwingendem Recht. Gesetzlich unabdingbare Rechtsbehelfe und Erstattungen werden nicht ausgeschlossen.",
    ],
  },
  {
    title: "Kinder und altersbezogene Schutzmaßnahmen",
    body: [
      "TycoonX richtet sich nicht an Kinder unterhalb des Mindestalters, ab dem der Dienst im jeweiligen Land selbstständig genutzt werden darf. Ist eine elterliche Einwilligung gesetzlich erforderlich, darf der Dienst ohne diese erforderliche Erlaubnis nicht genutzt werden.",
      "CK-Labs kann begrenzte Alters-, Altersgruppen-, Elternfreigabe- oder Plattform-Alterskontrolldaten verarbeiten, soweit dies vernünftigerweise erforderlich ist, um Recht einzuhalten, altersgerechte Social-Funktionen zu beschränken, Anforderungen von App Store oder Google Play zu erfüllen oder Minderjährige zu schützen. Bestimmte Community-Funktionen können für einzelne Altersgruppen eingeschränkt oder deaktiviert werden, auch wenn das Basisspiel weiterhin verfügbar bleibt.",
      "Wenn du dein Geburtsdatum angibst, nutzen wir es, um Altersregeln anzuwenden: Spieler unter 13 Jahren können TycoonX nicht nutzen, und für Spieler unter 16 Jahren schalten wir personalisierte Werbung und die Tracking-Abfrage für Werbung ab. Du entscheidest, ob andere Spieler dein Alter sehen können. Die KI-Moderation von Community-Inhalten beruht für alle Spieler, auch für Spieler unter 16 Jahren, auf unserem berechtigten Interesse an einer sicheren Community (siehe „Rechtsgrundlagen“); sie hängt nicht von der Einwilligung Minderjähriger ab.",
      "Erfahren wir, dass personenbezogene Daten eines Kindes unter Umständen erhoben wurden, die das anwendbare Recht nicht erfüllen, können wir das Konto einschränken und die Daten wie gesetzlich erforderlich löschen.",
      "Eltern oder Sorgeberechtigte, die vermuten, dass ein Kind personenbezogene Daten unzulässig bereitgestellt hat, sollten den TycoonX Support kontaktieren.",
    ],
  },
  {
    title: "Sicherheit",
    body: [
      "Wir setzen technische und organisatorische Maßnahmen ein, die TycoonX-Daten schützen sollen, darunter je nach Anwendungsfall Zugriffs- und Authentifizierungskontrollen, verschlüsselte Netzwerkübertragung, Monitoring, Rate Limits, Kaufprüfung, Audit-Logging, Backups und weitere dem Dienst angemessene Schutzmaßnahmen.",
      "Kein Onlinedienst kann absolute Sicherheit garantieren. Wenn du einen kompromittierten Account vermutest oder eine Sicherheitslücke findest, kontaktiere den TycoonX Support möglichst schnell.",
      "Du bist für den Schutz deiner eigenen Zugangsdaten und Geräte verantwortlich. Dadurch werden Sicherheitsverpflichtungen von CK-Labs nach anwendbarem Recht nicht reduziert.",
    ],
  },
  {
    title: "Automatisierte Sicherheit und Moderation",
    body: [
      "TycoonX kann automatisierte Regeln, Signale oder Systeme einsetzen, um verdächtige Aktivitäten, Spam, Betrug, missbräuchliche Inhalte, Exploit-Muster, ungültige Käufe oder sonstiges Verhalten zu erkennen, das Nutzer oder den Dienst gefährden kann. Community-Inhalte werden außerdem durch KI-Moderation geprüft, wie im Abschnitt „KI-Dienste“ beschrieben.",
      "Automatisierte Signale können zu einer Überprüfung, vorübergehenden Einschränkung, Moderation oder Untersuchung führen. Soweit anwendbares Recht ausschließlich automatisierte Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung beschränkt, wendet CK-Labs die erforderlichen Schutzmaßnahmen an, einschließlich menschlicher Beteiligung oder Überprüfung, soweit gesetzlich vorgeschrieben.",
      "Wenn eine automatisierte Regel dein Konto einschränkt oder sperrt, etwa wegen des Verdachts auf Mehrfachkonten, kannst du dich an den TycoonX Support wenden, damit ein Mensch die Entscheidung prüft, du deine Sicht darlegen und die Entscheidung anfechten kannst.",
    ],
  },
  {
    title: "Links und Dienste Dritter",
    body: [
      "TycoonX kann mit Diensten Dritter verlinkt oder technisch verbunden sein. Diese Dritten können Daten nach ihren eigenen Datenschutzrichtlinien verarbeiten. CK-Labs ist für eigenständige Datenschutzpraktiken Dritter nur in dem Umfang verantwortlich, in dem das anwendbare Recht eine Verantwortung von CK-Labs vorsieht.",
    ],
  },
  {
    title: "Änderungen dieser Datenschutzrichtlinie",
    body: [
      "Wir können diese Datenschutzrichtlinie an Änderungen von TycoonX, Datenverarbeitungen, Dienstleistern, Sicherheitsmaßnahmen, Community-Funktionen oder gesetzlichen Anforderungen anpassen.",
      "Das Datum der letzten Aktualisierung wird angepasst und zusätzliche Hinweise werden gegeben, soweit das anwendbare Recht dies verlangt. Ist für eine Änderung eine Einwilligung erforderlich, holen wir diese ein und behandeln bloße Weiternutzung nicht als Ersatz für die erforderliche Einwilligung.",
    ],
  },
  {
    title: "Kontakt",
    body: [
      "TycoonX wird von CK-Labs betrieben.",
      "Für Datenschutzanfragen, Kontolöschung, Sicherheitsmeldungen, datenschutzbezogene Kaufanfragen, Fragen zu Moderationsdaten oder andere Datenschutzthemen nutze den TycoonX Support oder schreibe an cevikdev@gmail.com.",
      "Soweit anwendbar, kannst du dich außerdem an die Datenschutzaufsichtsbehörde wenden, die für deinen Wohnort oder die Niederlassung von CK-Labs zuständig ist.",
      "Weitere gesetzlich erforderliche Angaben zur Identität und Anschrift des Betreibers müssen in der einschlägigen Anbieterkennzeichnung oder im Impressum des Dienstes bereitgestellt werden.",
    ],
  },
  profileVisibilitySections.de,
];

export default function TycoonXPrivacyDE() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white" lang="de" dir="ltr">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">TycoonX · CK-Labs · Deutsch</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Datenschutzrichtlinie</h1>
          <p className="text-zinc-500 text-sm">Deutsche Fassung: 2. Dezember 2026 · Kanonische englische Fassung: 2. Dezember 2026</p>
          <p className="text-zinc-400 text-sm leading-relaxed mt-6">
            Diese Datenschutzrichtlinie erklärt, wie CK-Labs als Betreiber von TycoonX personenbezogene Daten verarbeitet, wenn du die mobilen oder webbasierten Anwendungen, Websites, Supportdienste und damit verbundenen Onlinedienste nutzt. Wo eine Einwilligung gesetzlich erforderlich ist, wird sie gesondert eingeholt; die bloße Nutzung von TycoonX gilt nicht als Einwilligung für eine Verarbeitung, die eine Einwilligung voraussetzt.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12 space-y-2">
        {sections.map((section, i) => (
          <section key={section.title} className="rounded-xl p-6 hover:bg-white/[0.03] transition">
            <div className="flex gap-4">
              <span className="text-xs text-zinc-600 font-mono mt-1 w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-white font-semibold mb-3">{section.title}</h2>
                <div className="space-y-3 text-zinc-400 text-sm leading-relaxed">
                  {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">Rechtsdokumente und Support</h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">Weitere rechtliche Informationen findest du in den deutschen Nutzungsbedingungen, der Richtlinie zu Käufen & Erstattungen und im TycoonX Rechtscenter.</p>
          <div className="flex flex-wrap gap-3">
            <a href="/tycoonx-legal/de/terms" className="inline-flex bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">Nutzungsbedingungen</a>
            <a href="/tycoonx-legal/de/purchases" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Käufe & Erstattungen</a>
            <a href="/tycoonx-legal/de" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Deutsches Rechtscenter</a>
            <a href="/tyconx-privacy-policy" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">Kanonischen englischen Text öffnen</a>
            <a href="/tyconx-support" className="inline-flex border border-white/10 hover:bg-white/5 transition text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg">TycoonX Support</a>
          </div>
        </section>
      </div>
    </main>
  );
}
