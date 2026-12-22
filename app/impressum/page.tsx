import type { Metadata } from 'next';
import { A, LegalPage, Section } from '../legal-ui';

export const metadata: Metadata = {
  title: 'Impressum / Legal Notice – CK Labs',
  description: 'Anbieterkennzeichnung gemäß § 5 DDG für CK Labs, die Website kurzai.com und die Spiele und Apps TycoonX, MafiaX, CrownX und CountFit.',
};

export default function Impressum() {
  return (
    <LegalPage
      badge="CK Labs"
      title="Impressum / Legal Notice"
      intro="Anbieterinformationen für diese Website und alle hier veröffentlichten Seiten zu den Apps und Spielen von CK Labs (u. a. TycoonX, MafiaX, WarX, TradeRoad Online, Lingata, Scanata, CountFit, ChatCity, Memori, Sosyal Trakya)."
      updated="5. Dezember 2026"
    >
      <Section title="Angaben gemäß § 5 DDG">
        <p>
          Atakan Çevik<br />
          handelnd unter <strong className="text-white">CK Labs</strong> (Einzelunternehmen)<br />
          Prämonstratenserstraße 80<br />
          51069 Köln<br />
          Deutschland
        </p>
      </Section>

      <Section title="Kontakt / Contact">
        <p>
          E-Mail: <A href="mailto:info@ck-labs.de">info@ck-labs.de</A>
          <br />
          Telefon: <A href="tel:+4915750464587">+49 15750464587</A>
          <br />
          Website: <A href="https://ck-labs.de">ck-labs.de</A>
        </p>
        <p className="text-zinc-400 text-sm">
          Alternativ erreichen Sie uns über das <A href="/">Kontaktformular</A>.
        </p>
      </Section>

      <Section title="Umsatzsteuer-ID / VAT ID">
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: DE464268003</p>
      </Section>

      <Section title="Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV">
        <p>Atakan Çevik, Prämonstratenserstraße 80, 51069 Köln</p>
      </Section>

      <Section title="Verbraucherstreitbeilegung / Consumer dispute resolution">
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
        <p className="text-zinc-400 text-sm">
          We are neither willing nor obliged to participate in dispute resolution proceedings
          before a consumer arbitration board.
        </p>
      </Section>

      <Section title="Haftung für Links">
        <p>
          Diese Website enthält Links zu externen Websites Dritter (z. B. App Store, Google Play),
          auf deren Inhalte wir keinen Einfluss haben. Für diese Inhalte ist stets der jeweilige
          Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir
          derartige Links umgehend.
        </p>
      </Section>

      <Section title="Weitere rechtliche Informationen">
        <div className="flex flex-wrap gap-3 text-sm">
          <A href="/datenschutz">Datenschutz / Privacy</A>
          <A href="/cookies">Cookies</A>
          <A href="/tycoonx-impressum">TycoonX Impressum (inkl. DSA-Kontaktstelle)</A>
        </div>
      </Section>
    </LegalPage>
  );
}
