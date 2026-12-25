import type { Metadata } from 'next';
import { A, LegalPage, Section } from '../legal-ui';
import WithdrawalForm from './WithdrawalForm';

export const metadata: Metadata = {
  title: 'Vertrag widerrufen / Withdraw from a contract | CK Labs',
  description: 'Widerrufsbelehrung, Muster-Widerrufsformular und Online-Widerruf für Verträge mit CK Labs. Withdrawal instructions, model form and online withdrawal.',
};

const ADDRESS = 'Atakan Çevik, CK Labs, Prämonstratenserstraße 80, 51069 Köln, Deutschland';

export default function Widerruf() {
  return (
    <LegalPage
      badge="CK Labs"
      title="Vertrag widerrufen / Withdraw from a contract"
      intro="Für Verbraucherinnen und Verbraucher in der EU, die mit CK Labs online einen Vertrag geschlossen haben. / For consumers in the EU who concluded a contract with CK Labs online."
      updated="25. Dezember 2026"
    >
      <Section title="Vertrag widerrufen / Withdraw now"><WithdrawalForm /></Section>

      <Section title="Kauf über Apple, Google oder Xsolla? / Bought through Apple, Google or Xsolla?">
        <p>
          Bei Käufen in einer App läuft die Zahlung über den Store. Am schnellsten bekommst du dein Geld dort zurück:{' '}
          <A href="https://reportaproblem.apple.com">Apple</A>, <A href="https://support.google.com/googleplay/answer/2479637">Google Play</A> oder
          die Xsolla-Adresse auf deinem Beleg. Du kannst deine Erklärung trotzdem hier abgeben; wir leiten dich dann an die richtige Stelle, falls der
          Store dein Vertragspartner ist.
        </p>
        <p className="text-sm text-zinc-400">
          For in-app purchases, the store handles the payment and usually refunds fastest (links above). You can still send your declaration here; if the store is
          your contracting party, we will point you to the right place.
        </p>
      </Section>

      <Section title="Widerrufsbelehrung">
        <p><strong className="text-white">Widerrufsrecht.</strong> Du hast das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
        <p>Um dein Widerrufsrecht auszuüben, musst du uns ({ADDRESS}, Telefon +49 15750464587, E-Mail info@ck-labs.de) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über deinen Entschluss, diesen Vertrag zu widerrufen, informieren. Du kannst dafür das unten stehende Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.</p>
        <p>Du kannst dein Widerrufsrecht auch online über das Formular auf dieser Seite (kurzai.com/widerruf) ausüben. Wenn du diese Online-Funktion nutzt, übermitteln wir dir unverzüglich auf einem dauerhaften Datenträger (per E-Mail) eine Eingangsbestätigung mit dem Inhalt der Widerrufserklärung sowie dem Datum und der Uhrzeit ihres Eingangs.</p>
        <p>Zur Wahrung der Widerrufsfrist reicht es aus, dass du die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absendest.</p>
        <p><strong className="text-white">Folgen des Widerrufs.</strong> Wenn du diesen Vertrag widerrufst, haben wir dir alle Zahlungen, die wir von dir erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über deinen Widerruf bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das du bei der ursprünglichen Transaktion eingesetzt hast, es sei denn, mit dir wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden dir wegen dieser Rückzahlung Entgelte berechnet.</p>
        <p>Hast du verlangt, dass eine Dienstleistung während der Widerrufsfrist beginnen soll, so hast du uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem du uns von der Ausübung des Widerrufsrechts unterrichtest, bereits erbrachten Dienstleistung im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistung entspricht.</p>
        <p><strong className="text-white">Vorzeitiges Erlöschen.</strong> Bei digitalen Inhalten, die nicht auf einem körperlichen Datenträger geliefert werden, erlischt das Widerrufsrecht, wenn wir mit der Vertragserfüllung begonnen haben, nachdem du ausdrücklich zugestimmt hast, dass wir vor Ablauf der Widerrufsfrist beginnen, du bestätigt hast, dass du dadurch dein Widerrufsrecht verlierst, und wir dir dies bestätigt haben (§ 356 BGB).</p>
      </Section>

      <Section title="Muster-Widerrufsformular">
        <p className="text-sm text-zinc-400">Wenn du den Vertrag widerrufen willst, kannst du dieses Formular ausfüllen und zurücksenden.</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>An: {ADDRESS}, info@ck-labs.de</li>
          <li>Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*)/die Erbringung der folgenden Dienstleistung (*)</li>
          <li>Bestellt am (*)/erhalten am (*)</li>
          <li>Name des/der Verbraucher(s)</li>
          <li>Anschrift des/der Verbraucher(s)</li>
          <li>Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)</li>
          <li>Datum</li>
        </ul>
        <p className="text-sm text-zinc-400">(*) Unzutreffendes streichen.</p>
      </Section>

      <Section title="English: instructions on withdrawal">
        <p>You have the right to withdraw from this contract within 14 days without giving any reason. The withdrawal period expires 14 days after the day the contract was concluded.</p>
        <p>To exercise the right, inform us ({ADDRESS}, phone +49 15750464587, email info@ck-labs.de) of your decision by an unequivocal statement, for example a letter or an email. You can also use the online form on this page; we then send you a confirmation of receipt by email with the content, date and time of your declaration without delay. It is enough to send your statement before the period ends.</p>
        <p>If you withdraw, we reimburse all payments received from you without undue delay and at the latest within 14 days after we receive your statement, using the same means of payment, without fees. If you asked for a service to begin during the withdrawal period, you pay an amount in proportion to what was provided until you informed us.</p>
        <p>For digital content without a tangible medium, the right ends early if performance has begun after you gave express prior consent, acknowledged that you thereby lose the right, and received our confirmation of this.</p>
      </Section>
    </LegalPage>
  );
}
