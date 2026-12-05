import type { Metadata } from 'next';
import { A, LegalPage, Section } from '../legal-ui';

export const metadata: Metadata = {
  title: 'Cookies – CK Labs',
  description: 'Informationen zu Cookies und Speicherzugriffen nach § 25 TDDDG.',
};

export default function Cookies() {
  return (
    <LegalPage
      badge="CK Labs"
      title="Cookies & Endgerätezugriffe"
      intro="Informationen nach § 25 TDDDG und Art. 13 DSGVO darüber, welche Informationen diese Website auf Ihrem Endgerät speichert oder ausliest."
      updated="5. Dezember 2026"
    >
      <Section title="Kurzfassung / Summary">
        <p>
          Diese Website verwendet <strong className="text-white">keine</strong> Analyse-,
          Tracking-, Werbe- oder Marketing-Cookies und keine vergleichbaren Technologien. Es werden
          ausschließlich technisch unbedingt erforderliche Speicherzugriffe eingesetzt. Diese sind
          nach § 25 Abs. 2 Nr. 2 TDDDG einwilligungsfrei; daher zeigen wir kein Cookie-Banner an.
        </p>
        <p className="text-zinc-400 text-sm">
          This website uses no analytics, tracking, advertising or marketing cookies. Only strictly
          necessary technologies are used, which do not require consent under § 25(2) no. 2 TDDDG,
          so no cookie banner is shown.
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
                  Schutz der Kontakt-, Support- und Kontolöschungsformulare vor Spam und
                  automatisierten Angriffen (Bot-Erkennung)
                </td>
                <td className="py-2 pr-4">Nur auf Seiten mit Formular</td>
                <td className="py-2">
                  Einmal-Token für die jeweilige Formularübermittlung; keine dauerhaften Cookies
                </td>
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
          Der Speicherzugriff durch Turnstile ist unbedingt erforderlich, damit wir den von Ihnen
          ausdrücklich gewünschten Dienst (Absenden eines Formulars) sicher bereitstellen können
          (§ 25 Abs. 2 Nr. 2 TDDDG). Die damit verbundene Verarbeitung personenbezogener Daten
          erfolgt auf Grundlage unseres berechtigten Interesses am Schutz vor Missbrauch
          (Art. 6 Abs. 1 lit. f DSGVO). Einzelheiten finden Sie in unserer{' '}
          <A href="/datenschutz">Datenschutzerklärung</A>.
        </p>
      </Section>

      <Section title="Änderungen">
        <p>
          Sollten wir künftig einwilligungspflichtige Technologien (z. B. Webanalyse) einsetzen,
          holen wir vorher Ihre Einwilligung über ein Consent-Banner ein und aktualisieren diese
          Seite.
        </p>
      </Section>
    </LegalPage>
  );
}
