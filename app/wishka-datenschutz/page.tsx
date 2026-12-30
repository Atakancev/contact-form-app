const sections = [
  {
    title: 'Wer ist verantwortlich',
    content: (
      <p>
        Verantwortlich für Wishka ist CK Labs, Inhaber Atakan Çevik, Prämonstratenserstr. 80, 51069 Köln. Kontakt: info@ck-labs.de.
      </p>
    ),
  },
  {
    title: 'Welche Daten Wishka speichert',
    content: (
      <>
        <p className="mb-3">
          Wishka braucht kein Konto mit E-Mail-Adresse und kein Passwort. Gespeichert wird nur, was du selbst eingibst oder hochlädst:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Anzeigename, Profilbild oder Foto, optional Interessen, Hinweise, Größen und ein Geburtstag (nur Tag und Monat, ohne Jahr)</li>
          <li>Wünsche mit Titel, Preis, Bild und Link zum Shop</li>
          <li>Gruppen (Name, Anlass, Ablauf), Mitgliedschaften, Auslosungen und Geschenke</li>
          <li>Kommentare unter Wünschen, Fragen und Antworten</li>
          <li>Ein Schlüssel auf dem Gerät und eine gehashte Sitzungskennung, damit du angemeldet bleibst</li>
          <li>Wenn du Erinnerungen im Browser einschaltest: ein Push-Token dieses Browsers</li>
        </ul>
        <p className="mt-3">
          Wer Wishka mit Google anmeldet, dem speichern wir nur einen nicht umkehrbaren Fingerabdruck der Anmeldung. Wir speichern weder E-Mail-Adresse noch Google-Kennung.
        </p>
      </>
    ),
  },
  {
    title: 'Kinder auf den Listen',
    content: (
      <p>
        Wishka richtet sich an Erwachsene. Eltern oder andere Erwachsene können Kinder ohne eigenes Gerät auf eine Liste setzen. Dafür werden Name, Foto und gegebenenfalls Geburtstag eingetragen. Bitte trage nur das ein, was du für die Liste brauchst.
      </p>
    ),
  },
  {
    title: 'Zwecke und Rechtsgrundlagen',
    content: (
      <p>
        Wir verarbeiten die Daten, um die Wunschlisten, Gruppen, Auslosungen und Kommentare bereitzustellen (Art. 6 Abs. 1 lit. b DSGVO), um Missbrauch abzuwehren und den Dienst sicher zu betreiben (Art. 6 Abs. 1 lit. f DSGVO) und für Erinnerungen und Benachrichtigungen nur, wenn du sie einschaltest (Art. 6 Abs. 1 lit. a DSGVO).
      </p>
    ),
  },
  {
    title: 'Links aus Shops',
    content: (
      <p>
        Wenn du einen Shop-Link einfügst, ruft der Wishka-Server diese Seite auf, um Bild, Name und Preis zu lesen. Dabei wird die Adresse des Shops abgefragt, nicht deine Daten an den Shop gesendet.
      </p>
    ),
  },
  {
    title: 'Dienstleister',
    content: (
      <p>
        Der Server und die Datenbank laufen bei Convex. Die Anmeldung mit Google und die Benachrichtigungen im Browser laufen über Firebase (Google). Mit diesen Anbietern bestehen Verträge zur Auftragsverarbeitung. Wishka enthält keine Werbung, kein Tracking und keine Analyse-Software.
      </p>
    ),
  },
  {
    title: 'Speicherdauer und Löschung',
    content: (
      <p>
        Du kannst dein Konto in der App löschen. Dabei werden dein Profil, deine Wünsche und deine Fotos gelöscht, deine Mitgliedschaften in Gruppen beendet, deine Sitzungen geschlossen und deine Benachrichtigungen entfernt. Bilder, die du auf fremde Wunschlisten gelegt hast, bleiben dort, zeigen aber nicht mehr, von wem sie stammen. Kommentare und Fragen von dir bleiben ohne Namen stehen, damit die Gespräche nachvollziehbar bleiben.
      </p>
    ),
  },
  {
    title: 'Deine Rechte',
    content: (
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragung und Widerspruch. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, für Nordrhein-Westfalen ist das die Landesbeauftragte für Datenschutz und Informationsfreiheit NRW. Schreib uns dafür an info@ck-labs.de. Wir können dich bitten, dich zu identifizieren.
      </p>
    ),
  },
  {
    title: 'Änderungen',
    content: (
      <p>
        Wir passen diese Datenschutzerklärung an, wenn sich Wishka ändert. Die jeweils aktuelle Fassung steht auf dieser Seite, mit Datum.
      </p>
    ),
  },
];

export default function WishkaDatenschutz() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">Wishka</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Datenschutzerklärung</h1>
          <p className="text-zinc-500 text-sm">Stand 30. Dezember 2026</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-1">
        <p className="text-zinc-400 text-sm leading-relaxed px-6 mb-6">
          Diese Erklärung beschreibt, welche Daten Wishka (App für iPhone, Android und Browser) verarbeitet und warum. English version: <a href="/wishka-privacy-policy" className="underline underline-offset-4">Privacy Policy</a>.
        </p>

        {sections.map((section, index) => (
          <div key={section.title} className="group rounded-xl p-6 hover:bg-white/[0.03] transition">
            <div className="flex gap-4">
              <span className="text-xs text-zinc-600 font-mono mt-1 w-5 shrink-0">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-white font-semibold mb-3">{section.title}</h2>
                <div className="text-zinc-400 text-sm leading-relaxed">{section.content}</div>
              </div>
            </div>
          </div>
        ))}

        <div className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">Kontakt</h2>
          <p className="text-zinc-400 text-sm mb-4">Fragen zum Datenschutz, Auskunft oder Löschung an CK Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">
            info@ck-labs.de
          </a>
        </div>

        <div className="flex gap-4 px-6 pt-8 text-sm">
          <a href="/wishka-support" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Wishka Support</a>
          <a href="/" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Kontaktformular</a>
        </div>
      </div>
    </main>
  );
}
