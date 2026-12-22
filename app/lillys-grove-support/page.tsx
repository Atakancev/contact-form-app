import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "Lilly's Grove Support: Help & Contact",
  description: "Contact CK Labs for help with Lilly's Grove, the cozy garden game. Send a message with the form.",
  heading: "Lilly's Grove support",
  intro: "Write to us about Lilly's Grove, our cozy garden game: a bug, a question or an idea.",
  help: [
    "Tell us your device and what you were doing in the garden, shop or kitchen when it happened.",
    "Use the email address you want the answer sent to, so we can reply.",
  ],
  links: [
    { label: "About Lilly's Grove", href: "https://www.atakancevik.com/lillys-grove" },
    { label: "Waitlist", href: "/waitlist/lillys-grove" },
    { label: "Privacy policy", href: "/lillys-grove-privacy-policy" },
    { label: "Terms of use", href: "/lillys-grove-terms-of-use" },
  ],
  project: "Lilly's Grove",
};

export const metadata = supportMetadata(support);

export default function LillysGroveSupport() {
  return <SupportPage support={support} />;
}
