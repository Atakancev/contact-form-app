import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: 'CALMPUNK Support: Help & Contact',
  description: 'Contact CK Labs for help with CALMPUNK, the calm drive into 2100. Send a message with the form.',
  heading: 'CALMPUNK support',
  intro: 'Write to us about CALMPUNK: a bug, a question, an idea, or a problem with your purchase or your cloud save.',
  help: [
    'Tell us your device (iPhone, Android or browser) and what you were doing when it happened.',
    'For a lost save, tell us the player code from Settings, Your save.',
    'Use the email address you want the answer sent to, so we can reply.',
  ],
  links: [
    { label: 'Privacy policy', href: '/calmpunk-privacy-policy' },
  ],
  language: 'en',
};

export const metadata = supportMetadata(support);

export default function CalmpunkSupport() {
  return <SupportPage support={support} />;
}
