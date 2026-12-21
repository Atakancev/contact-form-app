import type { Metadata } from 'next';
import { A, LegalPage, Section } from '../legal-ui';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung / Privacy – CK Labs Website',
  description: 'Datenschutzerklärung für die Website von CK Labs.',
};

export default function Datenschutz() {
  return (
    <LegalPage
      badge="CK Labs"
      title="Datenschutzerklärung"
      intro={
        <>
          Diese Datenschutzerklärung gilt für die Nutzung dieser Website (inklusive Kontakt- und
          Supportformularen). Für die Apps und Spiele gelten zusätzlich die jeweiligen
          app-spezifischen Datenschutzerklärungen, z. B. die{' '}
          <A href="/tyconx-privacy-policy">TycoonX Privacy Policy</A>.
        </>
      }
      updated="21. Dezember 2026"
    >
      <Section title="1. Verantwortlicher">
        <p>
          Atakan Çevik, handelnd unter CK Labs
          <br />
          Prämonstratenserstraße 80, 51069 Köln, Deutschland
          <br />
          E-Mail: <A href="mailto:info@ck-labs.de">info@ck-labs.de</A>
        </p>
        <p className="text-zinc-400 text-sm">
          Ein Datenschutzbeauftragter ist nicht benannt, da hierzu keine gesetzliche Pflicht
          besteht.
        </p>
      </Section>

      <Section title="2. Hosting und Server-Logfiles">
        <p>
          Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA
          gehostet. Beim Aufruf der Website werden technisch notwendige Daten verarbeitet,
          insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite,
          Referrer-URL, Browsertyp und Betriebssystem.
        </p>
        <p>
          Zweck ist die Auslieferung der Website sowie die Gewährleistung von Stabilität und
          Sicherheit. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Logdaten werden nur so lange
          gespeichert, wie dies für diese Zwecke erforderlich ist, und anschließend automatisch
          gelöscht. Mit Vercel besteht ein Auftragsverarbeitungsvertrag (Art. 28 DSGVO).
        </p>
      </Section>

      <Section title="3. Kontakt- und Supportformulare, E-Mail">
        <p>
          Wenn Sie uns über ein Formular oder per E-Mail kontaktieren, verarbeiten wir Ihre
          Angaben (Name, E-Mail-Adresse, Nachricht sowie ggf. weitere freiwillige Angaben), um
          Ihre Anfrage zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit die
          Anfrage mit einem Vertrag oder vorvertraglichen Maßnahmen zusammenhängt, ansonsten
          Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).
        </p>
        <p>
          Formularnachrichten werden über den E-Mail-Versanddienst Resend (Plus Five Five, Inc.,
          USA) an unser Postfach bei Google (Google Ireland Limited, Gordon House, Barrow Street,
          Dublin 4, Irland) zugestellt. Wir löschen Anfragen, sobald sie abschließend bearbeitet
          sind, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
        </p>
      </Section>

      <div id="crownx-waitlist" className="scroll-mt-6">
        <Section title="3a. CrownX-Warteliste / CrownX waitlist">
          <p>
            Wenn Sie sich auf der <A href="/crownx-waitlist">CrownX-Warteliste</A> eintragen,
            speichern wir Ihre E-Mail-Adresse, die gewählte Sprache, ggf. die Herkunftsseite
            (z. B. ein Artikel), den Wortlaut Ihrer Einwilligung und den Zeitpunkt der Eintragung.
            Wir nutzen diese Daten ausschließlich, um Sie über den Start von CrownX und über
            Testzugänge zu informieren. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a
            DSGVO). Sie können die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen,
            z. B. per E-Mail an <A href="mailto:info@ck-labs.de">info@ck-labs.de</A> oder über den
            Abmeldelink in unseren E-Mails.
          </p>
          <p>
            Nach der Eintragung senden wir Ihnen eine Bestätigungs-E-Mail mit einem Link
            (Double-Opt-in). Erst wenn Sie diesen Link anklicken, nehmen wir Sie in die Warteliste
            auf. Nicht bestätigte Eintragungen löschen wir nach 30 Tagen. Die E-Mails werden über
            Resend (Plus Five Five, Inc., USA) versendet. Jede E-Mail enthält einen Abmeldelink.
          </p>
          <p>
            Die Daten werden in einer Datenbank bei Supabase, Inc. (USA) mit Serverstandort
            Frankfurt am Main (EU) gespeichert. Wir löschen Ihre Daten, sobald Sie sich abmelden oder
            die Warteliste nach dem Start von CrownX nicht mehr benötigt wird.
          </p>
          <p>
            <em>English:</em> If you join the CrownX waitlist, we store your email address, language,
            the page you came from (if any), the consent wording and the time of signup, and use them
            only to tell you about the CrownX launch and test access (Art. 6(1)(a) GDPR). We first send a confirmation email via Resend (double opt-in); you are only added once you click its link, and unconfirmed signups are deleted after 30 days. Data is
            stored with Supabase in Frankfurt (EU). You can withdraw at any time by emailing
            info@ck-labs.de or using the unsubscribe link in our emails.
          </p>
        </Section>
      </div>

      <Section title="4. Schutz vor Spam: Cloudflare Turnstile">
        <p>
          Zum Schutz unserer Formulare vor Spam und automatisierten Angriffen setzen wir Cloudflare
          Turnstile ein (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA). Dabei
          werden u. a. Ihre IP-Adresse sowie technische Browser- und Geräteinformationen an
          Cloudflare übermittelt, um zu prüfen, ob die Eingabe von einem Menschen stammt.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; der Zugriff auf Ihr Endgerät ist nach
          § 25 Abs. 2 Nr. 2 TDDDG unbedingt erforderlich. Turnstile wird nur auf Seiten mit
          Formular geladen. Weitere Informationen: <A href="/cookies">Cookies</A>,{' '}
          <A href="https://www.cloudflare.com/privacypolicy/">Datenschutzerklärung von Cloudflare</A>.
        </p>
      </Section>

      <Section title="5. Übermittlung in Drittländer">
        <p>
          Vercel, Resend, Cloudflare und Supabase haben ihren Sitz in den USA. Eine Übermittlung erfolgt auf
          Grundlage des Angemessenheitsbeschlusses der EU-Kommission zum EU-U.S. Data Privacy
          Framework (Art. 45 DSGVO), soweit der Anbieter zertifiziert ist, und im Übrigen auf
          Grundlage von EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
        </p>
      </Section>

      <Section title="6. Keine Analyse, kein Tracking, keine Werbung">
        <p>
          Diese Website setzt keine Webanalyse-, Tracking- oder Werbedienste ein und erstellt keine
          Nutzungsprofile. Schriftarten werden lokal ausgeliefert. Eine automatisierte
          Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht statt.
        </p>
      </Section>

      <Section title="7. Ihre Rechte">
        <p>Sie haben jederzeit das Recht auf:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>
            <strong className="text-white">Widerspruch</strong> gegen Verarbeitungen auf Grundlage
            von Art. 6 Abs. 1 lit. f DSGVO aus Gründen, die sich aus Ihrer besonderen Situation
            ergeben (Art. 21 DSGVO)
          </li>
        </ul>
        <p>
          Wenden Sie sich dazu an <A href="mailto:info@ck-labs.de">info@ck-labs.de</A>. Sie haben
          außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77
          DSGVO). Für uns zuständig ist die Landesbeauftragte für Datenschutz und
          Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2–4, 40213
          Düsseldorf, <A href="https://www.ldi.nrw.de">www.ldi.nrw.de</A>.
        </p>
      </Section>

      <Section title="8. Pflicht zur Bereitstellung">
        <p>
          Die Bereitstellung Ihrer Daten ist weder gesetzlich noch vertraglich vorgeschrieben.
          Ohne die im Formular als erforderlich gekennzeichneten Angaben können wir Ihre Anfrage
          jedoch nicht bearbeiten.
        </p>
      </Section>
    </LegalPage>
  );
}
