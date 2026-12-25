import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: 'Lingata Support: Translation App Help',
  description: 'Contact Lingata support for help with translations, languages or a technical problem. Send a message with the form.',
  heading: 'Lingata support',
  intro: 'Write to us about Lingata: a translation, a language, a technical problem or an idea for the app.',
  help: [
    'Tell us both languages and the text that was translated wrongly. Leave out anything private.',
    'Tell us your device and the app version.',
    'Use the email address you want the answer sent to, so we can reply.',
  ],
  links: [{ label: 'Lingata privacy policy', href: '/lingata-privacy-policy' }, { label: 'Terms of Use', href: '/lingata-terms-of-use' }],
  project: 'Lingata',
};

export const metadata = supportMetadata(support);

export default function LingataSupport() {
  return <SupportPage support={support} />;
}
