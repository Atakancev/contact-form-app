import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "ChatCity Support: Help & Contact",
  description: "Contact ChatCity support for help with your account, city rooms or another user. Send a message with the form.",
  heading: "ChatCity support",
  intro: "Write to us about your ChatCity account, a city room, a bug or another user's behavior.",
  help: [
    "For account questions, add your display name.",
    "To report a user, add their display name and what happened.",
    "Use the email address you want the answer sent to, so we can reply.",
  ],
  links: [
    { label: "ChatCity privacy policy", href: "/chatcity-privacy-policy" },
    { label: "ChatCity terms of use", href: "/chatcity-terms-of-use" },
    { label: "IslandX child safety", href: "/chatcity-child-safety" },
  ],
  project: "ChatCity",
};

export const metadata = supportMetadata(support);

export default function ChatCitySupport() {
  return <SupportPage support={support} />;
}
