import SupportPage, { supportMetadata, type Support } from '../SupportPage';

// Goes to app/isas-bakery-support/page.tsx in the website project (kurzai.com/isas-bakery-support).
const support: Support = {
  title: "Isa's Bakery Support: Help & Contact",
  description: "Contact CK Labs about Isa's Bakery.",
  heading: "Isa's Bakery support",
  intro: 'A bug, a question or an idea? Fill in the form and we will get back to you. You can write in English or German.',
  help: [
    'Tell us your phone model and what you were doing in the game.',
    'Add your player code (Settings, My save and my data). Please do not delete the app before we have answered.',
    'Paid, but nothing arrived? Open the game with a connection and wait a moment: it asks the store again by itself. Still nothing? Send us the order number from your Apple or Google receipt, never your card details.',
    'Refunds for purchases are handled by the store you bought from: reportaproblem.apple.com or Google Play.',
    'Use the email address you want the answer sent to.',
  ],
  links: [
    { label: 'Privacy policy', href: '/isas-bakery-privacy-policy' },
    { label: 'Terms of Use', href: '/isas-bakery-terms-of-use' },
    { label: 'Delete your account', href: '/isas-bakery-delete-account' },
    { label: 'Withdraw from a purchase', href: '/widerruf' },
  ],
  project: "Isa's Bakery",
};

export const metadata = supportMetadata(support);

export default function IsasBakerySupport() {
  return <SupportPage support={support} />;
}
