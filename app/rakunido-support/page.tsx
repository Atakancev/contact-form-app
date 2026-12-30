import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: 'Rakunido: Hilfe und Kontakt',
  description: 'Hilfe zu Rakunido, der Haushalts-App mit Waschbär. Schreib CK Labs über das Formular.',
  heading: 'Hilfe zu Rakunido',
  intro: 'Ein Fehler, eine Frage oder eine Idee? Füll das Formular aus, wir melden uns. Du kannst auf Deutsch, Englisch oder Türkisch schreiben.',
  helpTitle: 'Bevor du schreibst',
  help: [
    'Sag uns, welches Handy du hast und was du gerade gemacht hast.',
    'Schick uns nie deinen geheimen Schlüssel. Wir fragen nie danach.',
    'Konto löschen: in der App unter „Ich“, „Privatsphäre“, „Konto löschen“. Dort kannst du vorher auch alles herunterladen.',
    'Gib die E-Mail-Adresse an, an die wir antworten sollen.',
  ],
  links: [
    { label: 'Über Rakunido', href: 'https://www.atakancevik.com/rakunido' },
    { label: 'Warteliste', href: '/waitlist/rakunido' },
    { label: 'Datenschutz', href: '/rakunido-privacy-policy' },
    { label: 'Nutzungsbedingungen', href: '/rakunido-terms-of-use' },
  ],
  project: 'Rakunido',
  language: 'de',
};

export const metadata = supportMetadata(support);

export default function RakunidoSupport() {
  return <SupportPage support={support} />;
}
