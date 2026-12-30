import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: 'Trade Road Online Support: Help & Contact',
  description: 'Contact CK Labs about Trade Road Online: bugs, account questions, reports and ideas.',
  heading: 'Trade Road Online support',
  intro: 'A bug, a question or an idea? Fill in the form and we will get back to you. Sami is not allowed to answer the mail. You can write in English, German or Turkish.',
  help: [
    'Tell us your character name, your phone model and what you were doing in the game.',
    'Write from the email address of your account if it is about your account. Never send us your password.',
    'To delete your account and its data, write "Delete my account" and your character name.',
  ],
  links: [
    { label: 'About Trade Road Online', href: 'https://www.atakancevik.com/trade-road' },
    { label: 'Waitlist', href: '/waitlist/trade-road' },
    { label: 'Privacy policy', href: '/trade-road-privacy-policy' },
    { label: 'Terms of Use', href: '/trade-road-terms-of-use' },
  ],
  project: 'Trade Road Online',
};

export const metadata = supportMetadata(support);

export default function TradeRoadSupport() {
  return <SupportPage support={support} />;
}
