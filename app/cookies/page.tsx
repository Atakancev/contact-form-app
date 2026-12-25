import type { Metadata } from 'next';
import { A, LegalPage, Section } from '../legal-ui';

export const metadata: Metadata = {
  title: 'Cookies – CK Labs',
  description: 'Welche Cookies und Speicherzugriffe kurzai.com nutzt, wofür sie da sind und wie du die Einwilligung nach § 25 TDDDG ändern kannst.',
};

export default function Cookies() {
  return (
    <LegalPage
      badge="CK Labs"
      title="Cookies & Endgerätezugriffe"
      intro="Informationen nach § 25 TDDDG und Art. 13 DSGVO darüber, welche Informationen kurzai.com und atakancevik.com auf Ihrem Endgerät speichert oder ausliest."
      updated="25. Dezember 2026"
    >
      <Section title="Kurzfassung / Summary">
        <p>
          Diese Website setzt Analyse-Cookies <strong className="text-white">nur mit Ihrer
          Einwilligung</strong> ein, und zwar ausschließlich auf den Seiten mit Spielneuigkeiten und
          Guides unter <em>/updates</em> (Google Analytics 4, Einwilligung über die Schaltfläche
          „Besucherstatistik erlauben“ am Seitenende). Werbe- oder Marketing-Cookies verwenden wir
          nicht. Alle anderen Speicherzugriffe sind technisch unbedingt erforderlich bzw. von Ihnen
          ausdrücklich gewünscht (§ 25 Abs. 2 Nr. 2 TDDDG).
        </p>
        <p className="text-zinc-400 text-sm">
          Analytics cookies are used only with your consent and only on the /updates game guide
          pages (Google Analytics 4, opt-in button at the bottom of the page). No advertising or
          marketing cookies are used. Everything else is strictly necessary or explicitly requested
          by you.
        </p>
        <p>
          Zusätzlich zählen wir Seitenaufrufe anonym und ohne Cookies oder Browser-Speicher
          (Vercel Web Analytics). Einzelheiten und Widerspruch:{' '}
          <A href="/datenschutz#visits">Datenschutzerklärung, Abschnitt 6a</A>. / We also count page
          views anonymously, without cookies or browser storage (Vercel Web Analytics).
        </p>
      </Section>

      <Section title="Eingesetzte Technologien">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-zinc-400">
              <tr className="border-b border-white/10">
                <th className="py-2 pr-4 font-medium">Technologie</th>
                <th className="py-2 pr-4 font-medium">Zweck</th>
                <th className="py-2 pr-4 font-medium">Wo</th>
                <th className="py-2 font-medium">Speicherdauer</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/5 align-top">
                <td className="py-2 pr-4">Cloudflare Turnstile</td>
                <td className="py-2 pr-4">
                  Schutz der Kontakt-, Support-, Wartelisten-, Widerrufs- und Kontolöschungsformulare vor Spam und
                  automatisierten Angriffen (Bot-Erkennung)
                </td>
                <td className="py-2 pr-4">Nur auf Seiten mit Formular</td>
                <td className="py-2">
                  Einmal-Token für die jeweilige Formularübermittlung; keine dauerhaften Cookies
                </td>
              </tr>
              <tr className="border-b border-white/5 align-top">
                <td className="py-2 pr-4">Google Analytics 4 (<code>_ga</code>, <code>_ga_J65W5YD24W</code>)</td>
                <td className="py-2 pr-4">Besucherstatistik der Guide-Seiten; nur nach Einwilligung</td>
                <td className="py-2 pr-4">Nur unter /updates</td>
                <td className="py-2">Bis zu 2 Jahre bzw. bis zum Widerruf (Cookies werden beim Ausschalten gelöscht)</td>
              </tr>
              <tr className="border-b border-white/5 align-top">
                <td className="py-2 pr-4">Lokaler Speicher <code>updates-analytics-consent</code></td>
                <td className="py-2 pr-4">Merkt sich Ihre Entscheidung zur Besucherstatistik</td>
                <td className="py-2 pr-4">Nur unter /updates</td>
                <td className="py-2">Bis Sie ihn im Browser löschen</td>
              </tr>
              <tr className="border-b border-white/5 align-top">
                <td className="py-2 pr-4">Lokaler Speicher <code>updates-lang-dismiss</code></td>
                <td className="py-2 pr-4">Blendet den Sprachhinweis aus, nachdem Sie ihn angeklickt haben</td>
                <td className="py-2 pr-4">Nur unter /updates</td>
                <td className="py-2">Bis Sie ihn im Browser löschen</td>
              </tr>
              <tr className="border-b border-white/5 align-top">
                <td className="py-2 pr-4">Cookie <code>tycoonx-language</code></td>
                <td className="py-2 pr-4">Merkt sich die Sprache, die Sie auf der TycoonX-Seite wählen</td>
                <td className="py-2 pr-4">Nur atakancevik.com/tycoonx</td>
                <td className="py-2">1 Jahr</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-zinc-400 text-sm">
          Schriftarten werden lokal von unserem eigenen Server ausgeliefert; es findet keine
          Verbindung zu Google Fonts statt.
        </p>
      </Section>

      <Section title="Rechtsgrundlage">
        <p>
          Der Speicherzugriff durch Turnstile und die Einträge im lokalen Speicher und das Sprach-Cookie sind
          unbedingt erforderlich bzw. dienen einer von Ihnen ausdrücklich gewünschten Funktion
          (§ 25 Abs. 2 Nr. 2 TDDDG). Die Verarbeitung durch Turnstile erfolgt auf Grundlage unseres
          berechtigten Interesses am Schutz vor Missbrauch (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p>
          Google Analytics 4 setzen wir nur mit Ihrer Einwilligung ein (§ 25 Abs. 1 TDDDG,
          Art. 6 Abs. 1 lit. a DSGVO). Sie können sie jederzeit über „Besucherstatistik ist an.
          Ausschalten“ am Seitenende widerrufen. Einzelheiten finden Sie in unserer{' '}
          <A href="/datenschutz#analytics">Datenschutzerklärung</A>.
        </p>
      </Section>
    </LegalPage>
  );
}
