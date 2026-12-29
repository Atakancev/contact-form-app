import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "IslandX Support: Help & Contact",
  description: "Contact IslandX support for help with your account, city rooms or another user. Send a message with the form.",
  heading: "IslandX support",
  intro: "Write to us about your IslandX account, a city room, a bug or another user's behavior.",
  help: [
    "For account questions, add your display name.",
    "To report a user, add their display name and what happened.",
    "Use the email address you want the answer sent to, so we can reply.",
  ],
  links: [
    { label: "IslandX privacy policy", href: "/islandx-privacy-policy" },
    { label: "IslandX terms of use", href: "/islandx-terms-of-use" },
    { label: "IslandX child safety", href: "/islandx-child-safety" },
    { label: "Delete your IslandX account", href: "/islandx-delete-account" },
  ],
  project: "IslandX",
};

export const metadata = supportMetadata(support);

export default function IslandXSupport() {
  return <SupportPage support={support} />;
}
