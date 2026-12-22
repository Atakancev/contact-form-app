import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "CrownX Support: Account, Purchases & Game Help",
  description: "Contact CrownX support for help with your account, a purchase, a bug or the game itself. Send a message with the form.",
  heading: "CrownX support",
  intro: "Write to us about your CrownX account, a purchase, a bug or anything in the game that is not clear.",
  help: [
    "For account questions, add your in-game player name.",
    "Never send us your password.",
    "Use the email address you want the answer sent to, so we can reply.",
  ],
  links: [
    { label: "About CrownX", href: "https://www.atakancevik.com/crownx" },
    { label: "CrownX guides", href: "/updates/index.html" },
    { label: "Privacy policy", href: "/crownx-privacy-policy" },
    { label: "Terms of use", href: "/crownx-terms-of-use" },
    { label: "Delete account", href: "/crownx-delete-account" },
    { label: "Waitlist", href: "/crownx-waitlist" },
  ],
  project: "CrownX",
};

export const metadata = supportMetadata(support);

export default function CrownXSupport() {
  return <SupportPage support={support} />;
}
