import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "Isa's Restaurant Support: Help & Contact",
  description: "Contact CK Labs for help with Isa's Restaurant, the cozy restaurant game. Send a message with the form.",
  heading: "Isa's Restaurant support",
  intro: "Write to us about Isa's Restaurant, our cozy restaurant game: a bug, a question or an idea. English and German are both fine.",
  help: [
    "The quickest way is in the game: Settings (the gear), Mailbox, Support. The answer comes there too.",
    "Tell us your device, your restaurant code (in the game under Friends) and what you were doing when it happened.",
    "A purchase did not arrive? Open the diamond shop and tap \"Bring back earlier purchases\".",
    "Use the email address you want the answer sent to, so we can reply.",
  ],
  links: [
    { label: "Privacy policy", href: "/isas-restaurant-privacy-policy" }, { label: 'Terms of Use', href: '/isas-restaurant-terms-of-use' },
    { label: "Terms of use", href: "https://lillys-restaurant.chatcity-assets-abc4a316.workers.dev/terms" },
    { label: "Delete your data", href: "https://lillys-restaurant.chatcity-assets-abc4a316.workers.dev/delete" },
  ],
  project: "Isa's Restaurant",
};

export const metadata = supportMetadata(support);

export default function IsasRestaurantSupport() {
  return <SupportPage support={support} />;
}
