import type { Metadata } from 'next';
import { A, LegalPage, Section } from '../legal-ui';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung / Privacy – CK Labs Website',
  description: 'Welche Daten kurzai.com beim Kontaktformular, bei den Wartelisten und in den Guides verarbeitet, auf welcher Grundlage und welche Rechte du hast.',
};

export default function Datenschutz() {
  return (
    <LegalPage
      badge="CK Labs"
      title="Datenschutzerklärung"
      intro={
        <>
          Diese Datenschutzerklärung gilt für die Nutzung von kurzai.com (inklusive Kontakt- und
          Supportformularen) und von atakancevik.com. Für ck-labs.de gilt zusätzlich die{' '}
          <A href="https://www.ck-labs.de/de/privacy">Datenschutzerklärung von ck-labs.de</A>. Für die Apps und Spiele gelten zusätzlich die jeweiligen
          app-spezifischen Datenschutzerklärungen, z. B. die{' '}
          <A href="/tyconx-privacy-policy">TycoonX Privacy Policy</A>.
        </>
      }
      updated="25. Dezember 2026"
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
        <p>
          E-Mails an info@ck-labs.de gehen an unser Postfach bei Zoho Corporation B.V., Beneluxlaan 4B, 3527 HT Utrecht,
          Niederlande, mit Rechenzentrum in der EU.
        </p>
      </Section>

      <div id="widerruf" className="scroll-mt-6">
        <Section title="3b. Online-Widerruf / Online withdrawal">
          <p>
            Über <A href="/widerruf">kurzai.com/widerruf</A> können Sie einen Vertrag widerrufen. Dabei verarbeiten wir Name,
            E-Mail-Adresse, Ihre Angaben zum Vertrag sowie Datum und Uhrzeit und senden Ihnen eine Eingangsbestätigung. Die E-Mails
            laufen über Plunk bzw. Resend in unser Postfach bei Google. Rechtsgrundlage ist Art. 6 Abs. 1 lit. c DSGVO (gesetzliche
            Pflicht nach § 356a BGB) und Art. 6 Abs. 1 lit. b DSGVO. Wir speichern die Erklärung bis zum Ablauf der gesetzlichen
            Verjährungs- und Aufbewahrungsfristen.
          </p>
          <p>
            <em>English:</em> If you use the online withdrawal form, we process your name, email address, the contract details and the
            time to handle the withdrawal and confirm receipt (Art. 6(1)(c) and (b) GDPR), and keep them until the statutory limitation
            and retention periods end.
          </p>
        </Section>
      </div>

      <div id="crownx-waitlist" className="scroll-mt-6">
        <Section title="3a. Spiele-Wartelisten / Game waitlists">
          <p>
            Wir führen Wartelisten für Spiele und Apps, die noch nicht erschienen sind:{' '}
            <A href="/crownx-waitlist">CrownX</A>, <A href="/waitlist/countfit-online">CountFit Online</A>,{' '}
            <A href="/waitlist/lillys-grove">Lilly&apos;s Grove</A>,{' '}
            <A href="/waitlist/lillys-restaurant">Lilly&apos;s Restaurant</A>, <A href="/waitlist/donerci-ata">Dönerci Ata</A>, <A href="/waitlist/comfort-break">Comfort Break</A> (Pinkelpause), <A href="/waitlist/islandx">IslandX</A>, <A href="/waitlist/rakunido">Rakunido</A>, <A href="/waitlist/trade-road">Trade Road Online</A>, <A href="/waitlist/warx">WarX</A>, <A href="/waitlist/isas-bakery">Isa&apos;s Bakery</A> und <A href="/waitlist/calmpunk">CALMPUNK</A>.
            Wenn Sie sich auf einer dieser Wartelisten eintragen, speichern wir Ihre E-Mail-Adresse,
            das gewählte Spiel, die gewählte Sprache, ggf. die Herkunftsseite
            (z. B. ein Artikel), den Wortlaut Ihrer Einwilligung und den Zeitpunkt der Eintragung.
            Wir nutzen diese Daten ausschließlich, um Sie über den Start des jeweiligen Spiels und
            über Testzugänge zu informieren. Jede Warteliste ist getrennt; Sie erhalten nur E-Mails zu
            dem Spiel, für das Sie sich eingetragen haben. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a
            DSGVO). Sie können die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen,
            z. B. per E-Mail an <A href="mailto:info@ck-labs.de">info@ck-labs.de</A> oder über den
            Abmeldelink in unseren E-Mails.
          </p>
          <p>
            Nach der Eintragung senden wir Ihnen eine Bestätigungs-E-Mail mit einem Link
            (Double-Opt-in). Erst wenn Sie diesen Link anklicken, nehmen wir Sie in die Warteliste
            auf. Nicht bestätigte Eintragungen löschen wir nach 30 Tagen. Die E-Mails werden über
            Plunk bzw. Resend (Plus Five Five, Inc., USA) versendet; Plunk nutzt dafür Amazon SES in der EU. Jede E-Mail enthält einen Abmeldelink.
            Nach Ihrer Bestätigung erhalten wir auf demselben Weg eine interne Benachrichtigung mit Ihrer
            E-Mail-Adresse, dem Spiel, der Sprache und ggf. der Herkunftsseite in unserem Postfach bei
            Google (Gmail).
          </p>
          <p>
            Die Daten werden in einer Datenbank bei Supabase, Inc. (USA) mit Serverstandort
            Frankfurt am Main (EU) gespeichert. Wir löschen Ihre Daten, sobald Sie sich abmelden oder
            die jeweilige Warteliste nach dem Start des Spiels nicht mehr benötigt wird.
          </p>
          <p>
            <em>English:</em> We run separate waitlists for CrownX, CountFit Online, Lilly&apos;s Grove, Lilly&apos;s Restaurant, Dönerci Ata, Comfort Break, IslandX, Rakunido, Trade Road Online, WarX, Isa&apos;s Bakery and CALMPUNK. If you join one, we store your email address, the game, your language,
            the page you came from (if any), the consent wording and the time of signup, and use them
            only to tell you about that game&apos;s launch and test access (Art. 6(1)(a) GDPR). We first send a confirmation email via Plunk or Resend (double opt-in); you are only added once you click its link, and unconfirmed signups are deleted after 30 days. Once you confirm, we receive an internal notification with these details in our Google (Gmail) mailbox. Data is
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
          Vercel, Resend, Cloudflare und Supabase sowie Google LLC (nur bei eingewilligter Webanalyse) haben ihren Sitz in den USA. Eine Übermittlung erfolgt auf
          Grundlage des Angemessenheitsbeschlusses der EU-Kommission zum EU-U.S. Data Privacy
          Framework (Art. 45 DSGVO), soweit der Anbieter zertifiziert ist, und im Übrigen auf
          Grundlage von EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
        </p>
      </Section>

      <div id="analytics" className="scroll-mt-6">
        <Section title="6. Webanalyse mit Einwilligung (Google Analytics 4) / Analytics">
          <p>
            Auf den Seiten mit Spielneuigkeiten und Guides unter <em>/updates</em> (auf kurzai.com,
            atakancevik.com und ck-labs.de) können Sie über die Schaltfläche „Besucherstatistik
            erlauben“ am Seitenende freiwillig in eine Webanalyse mit Google Analytics 4 einwilligen.
            Ohne Ihre Einwilligung wird Google Analytics nicht geladen und es werden keine
            Analyse-Cookies gesetzt. Auf allen übrigen Seiten dieser Website wird Google Analytics nicht
            eingesetzt.
          </p>
          <p>
            Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Nach
            Ihrer Einwilligung erfasst Google Analytics, welche Seiten Sie aufrufen, Ihre ungefähre
            Herkunft, Gerät, Browser und Sprache sowie die Seite, von der Sie kamen, und speichert dazu
            die Cookies <code>_ga</code> und <code>_ga_J65W5YD24W</code> (Speicherdauer bis zu
            2 Jahre). Die Auswertung nutzen wir nur, um zu verstehen, welche Inhalte gelesen werden.
            Google Signals und die Personalisierung von Werbung sind deaktiviert; wir setzen keine
            Werbung ein. Die Analysedaten werden bei Google höchstens 14 Monate aufbewahrt.
            Dabei kann eine Übermittlung an Google LLC in den USA stattfinden; Google LLC ist unter
            dem EU-U.S. Data Privacy Framework zertifiziert (Art. 45 DSGVO).
          </p>
          <p>
            Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).
            Sie können sie jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie am Seitenende
            auf „Besucherstatistik ist an. Ausschalten“ klicken; dabei werden die Analyse-Cookies
            gelöscht. Ihre Auswahl wird im lokalen Speicher Ihres Browsers gespeichert
            (<code>updates-analytics-consent</code>). Weitere Informationen:{' '}
            <A href="https://policies.google.com/privacy">Datenschutzerklärung von Google</A>.
          </p>
          <p>
            Schriftarten werden auf kurzai.com, atakancevik.com und ck-labs.de lokal ausgeliefert. Eine automatisierte Entscheidungsfindung
            einschließlich Profiling (Art. 22 DSGVO) findet nicht statt.
          </p>
          <p>
            <em>English:</em> On the game guide pages under /updates you can opt in to Google
            Analytics 4 with the button at the bottom of the page. Nothing is loaded and no analytics
            cookies (<code>_ga</code>, <code>_ga_J65W5YD24W</code>, up to 2 years) are set before you
            opt in. Google signals and ad personalisation are off, data is kept for at most 14 months,
            and transfers to Google LLC (USA) rely on the EU-U.S. Data Privacy Framework. Legal basis
            is your consent (Art. 6(1)(a) GDPR, § 25(1) TDDDG); you can withdraw it at any time with
            the same button, which deletes the cookies. No other page of this website uses Google Analytics.
          </p>
        </Section>
      </div>

      <div id="visits" className="scroll-mt-6">
        <Section title="6a. Anonyme Besucherzählung ohne Cookies (Vercel Web Analytics)">
          <p>
            Auf den öffentlichen Seiten von kurzai.com, atakancevik.com und ck-labs.de zählen wir
            Seitenaufrufe mit Vercel Web Analytics (Vercel Inc., USA). Beim Aufruf werden die Adresse
            der Seite ohne Parameter und die Website, von der Sie kamen, übermittelt. Vercel leitet aus
            der Anfrage außerdem ungefähren Standort, Gerätetyp, Betriebssystem und Browser ab und bildet
            einen Hashwert, um Besuche eines Tages nicht doppelt zu zählen. Dieser wird nach 24 Stunden
            verworfen. Wir sehen nur zusammengefasste Zahlen und können Sie nicht identifizieren.
          </p>
          <p>
            Es werden keine Cookies gesetzt und keine Daten im Speicher Ihres Browsers abgelegt oder
            daraus ausgelesen. Rechtliche Seiten, Support- und Formularseiten sowie Bestätigungslinks
            werden nicht gezählt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
            Interesse daran, zu verstehen, welche Inhalte gelesen werden). Sie können der Zählung
            widersprechen, indem Sie in Ihrem Browser „Do Not Track“ oder „Global Privacy Control“
            einschalten; dann wird nichts übermittelt.
          </p>
          <p>
            <em>English:</em> We count page views on the public pages of kurzai.com, atakancevik.com
            and ck-labs.de with Vercel Web Analytics. The page address without parameters and the
            website you came from are sent; Vercel derives approximate location, device type, operating
            system and browser from the request and uses a hash that is discarded after 24 hours. No
            cookies are set and browser storage is not used. Legal, support and form pages and
            confirmation links are not counted. Legal basis: Art. 6(1)(f) GDPR. To object, turn on
            “Do Not Track” or “Global Privacy Control” in your browser; nothing is sent then.
          </p>
        </Section>
      </div>

      <Section title="6b. Sprachwahl auf atakancevik.com">
        <p>
          Wählen Sie auf der TycoonX-Seite von atakancevik.com eine Sprache, speichern wir sie im Cookie{' '}
          <code>tycoonx-language</code> für ein Jahr. Das Cookie wird nur durch Ihre Auswahl gesetzt und ist dafür unbedingt
          erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG, Art. 6 Abs. 1 lit. f DSGVO). / If you choose a language on the TycoonX page of
          atakancevik.com, it is stored in this cookie for one year.
        </p>
      </Section>

      <Section title="7. Ihre Rechte">
        <p>Sie haben jederzeit das Recht auf:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
        </ul>
        <p className="rounded-lg border border-white/20 p-4">
          <strong className="text-white">
            Widerspruchsrecht (Art. 21 DSGVO): Sie können der Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO jederzeit
            aus Gründen widersprechen, die sich aus Ihrer besonderen Situation ergeben. Direktwerbung können Sie jederzeit ohne
            Angabe von Gründen widersprechen.
          </strong>
        </p>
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
