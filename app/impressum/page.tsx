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
      intro="Dieses Impressum gilt für kurzai.com, atakancevik.com und ck-labs.de, für die Social-Media-Auftritte von CK Labs, die hierher verlinken, und für unsere Apps und Spiele: TycoonX, MafiaX, CrownX, WarX, Isa’s Bakery, IslandX, CALMPUNK, Lilly’s Grove, Isa’s Restaurant (Lilly’s Restaurant), Dönerci Ata, Comfort Break (Pinkelpause, İhtiyaç Molası), CountFit, CountFit Online, Rakunido, Trade Road Online, Memori, Lingata, Sosyal Trakya und Schedulata."
      updated="25. Dezember 2026"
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
          Telefon: <A href="tel:+491777197390">+49 177 7197390</A>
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

      <div id="dsa" className="scroll-mt-6">
        <Section title="Kontaktstelle nach dem Digital Services Act / DSA contact point">
          <p>
            Zentrale Kontaktstelle für Behörden, die EU-Kommission, das Europäische Gremium für digitale Dienste (Art. 11 DSA)
            und für Nutzerinnen und Nutzer (Art. 12 DSA): <A href="mailto:info@ck-labs.de">info@ck-labs.de</A>, auf Deutsch,
            Englisch oder Türkisch.
          </p>
          <p>
            <strong className="text-white">Rechtswidrige Inhalte melden (Art. 16 DSA):</strong> Bitte nenne die genaue Fundstelle
            (Website-Adresse oder App, Nutzername, Zeit, Text oder Screenshot), warum du den Inhalt für rechtswidrig hältst, deinen
            Namen und deine E-Mail-Adresse und dass du die Angaben in gutem Glauben für richtig hältst. Bei Darstellungen sexuellen
            Missbrauchs von Kindern sind Name und E-Mail nicht nötig; schick uns bitte keine Dateien, nur die Fundstelle.
          </p>
          <p className="text-zinc-400 text-sm">
            Contact point for authorities and users under Art. 11 and 12 DSA: info@ck-labs.de (German, English, Turkish). To report
            illegal content, tell us exactly where it is, why you think it is illegal, your name and email address, and that you make
            the report in good faith. For child sexual abuse material, no name is needed; send only the location, never the files.
          </p>
        </Section>
      </div>

      <Section title="Haftung für Inhalte">
        <p>
          Wir erstellen unsere Seiten mit Sorgfalt. Guides, Spielwerte und Termine können sich aber ändern oder Fehler enthalten;
          maßgeblich ist, was in der jeweiligen App oder im Store angezeigt wird. Für fremde Inhalte, die Nutzer in unseren Apps
          einstellen, sind diese selbst verantwortlich. Sobald wir von einer Rechtsverletzung erfahren, entfernen wir den Inhalt
          unverzüglich. Unsere Haftung nach den gesetzlichen Vorschriften bleibt unberührt.
        </p>
      </Section>

      <Section title="Rechte und Marken / Copyright and trademarks">
        <p>
          Texte, Bilder, Figuren, Logos und Software auf unseren Seiten und in unseren Apps sind geschützt. Nutzung über die
          gesetzlichen Schranken hinaus braucht unsere vorherige Zustimmung. Suchmaschinen und KI-Suchen dürfen unsere Seiten finden und mit Link zitieren. Apple, App Store, Google Play und andere genannte Marken gehören ihren
          Inhabern.
        </p>
        <p>
          Siehst du ein eigenes Recht verletzt, schreib uns bitte zuerst an <A href="mailto:info@ck-labs.de">info@ck-labs.de</A>. Wir
          prüfen berechtigte Hinweise sofort.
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
          <A href="/widerruf">Vertrag widerrufen</A>
          <A href="/tycoonx-impressum">TycoonX Impressum (inkl. DSA-Kontaktstelle)</A>
        </div>
      </Section>
    </LegalPage>
  );
}
