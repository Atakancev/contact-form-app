import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: 'Comfort Break Support: Help & Contact',
  description: 'Contact CK Labs about Comfort Break, also called Pinkelpause and İhtiyaç Molası.',
  heading: 'Comfort Break support',
  intro: 'A bug, a question or an idea? Fill in the form and we will get back to you. You can write in English, German or Turkish.',
  help: [
    'Tell us your phone model and what you were doing in the game.',
    'Add your player code from the settings of the game. Please do not delete the app before we have answered.',
    'Use the email address you want the answer sent to.',
  ],
  links: [
    { label: 'About Comfort Break', href: 'https://www.atakancevik.com/comfort-break' },
    { label: 'Waitlist', href: '/waitlist/comfort-break' },
    { label: 'Privacy policy', href: '/comfort-break-privacy-policy' },
    { label: 'Terms of Use', href: '/comfort-break-terms-of-use' },
  ],
  project: 'Comfort Break',
};

export const metadata = supportMetadata(support);

export default function ComfortBreakSupport() {
  return <SupportPage support={support} />;
}
