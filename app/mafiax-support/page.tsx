import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "MafiaX Support: Contact the Mafia X Team",
  description: "Need help with MafiaX? Contact support about your account, purchases, VIP, Diamonds, a bug or another player. Send a message with the form.",
  heading: "MafiaX support",
  intro: "Write to us about your MafiaX account, a purchase, a bug or another player's behavior.",
  help: [
    "For account or purchase questions, add your in-game player name.",
    "For a missing purchase, tell us the item and the date you bought it.",
    "Never send us your password.",
    "Use the email address you want the answer sent to, so we can reply.",
  ],
  links: [
    { label: "About MafiaX", href: "https://www.atakancevik.com/mafia-x" },
    { label: "MafiaX privacy policy", href: "/mafiax-privacy-policy" }, { label: 'Terms of Use', href: '/mafiax-terms-of-use' },
    { label: "App Store", href: "https://apps.apple.com/app/id6744557816" },
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.ata.mafiax" },
  ],
  project: "MafiaX",
};

export const metadata = supportMetadata(support);

export default function MafiaXSupport() {
  return <SupportPage support={support} />;
}
