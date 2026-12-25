import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: 'WarX Support: Help & Contact',
  description: 'Contact CK Labs for help with WarX, the online war game: your account, a bug, a ban or another player. Send a message with the form.',
  heading: 'WarX support',
  intro: "Write to us about your WarX account, a bug, a ban or another player's behavior.",
  help: [
    'Add your commander name and your country, so we can find your account.',
    'For a bug, tell us your phone and what you were doing when it happened.',
    'Never send us your password.',
    'Use the email address you want the answer sent to, so we can reply.',
  ],
  links: [
    { label: 'Privacy policy', href: '/warx-privacy-policy' }, { label: 'Terms of Use', href: '/warx-terms-of-use' },
    { label: 'Delete your account', href: '/warx-privacy-policy#delete' },
  ],
  project: 'WarX',
};

export const metadata = supportMetadata(support);

export default function WarXSupport() {
  return <SupportPage support={support} />;
}
