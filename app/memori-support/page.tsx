import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "Memori Support: Daily Selfie Journal Help",
  description: "Contact Memori support for help with your daily selfies, reminders, streaks or time-lapse videos. Send a message with the form.",
  heading: "Memori support",
  intro: "Write to us about Memori: daily selfies, reminders, streaks, time-lapse videos or an idea for the app.",
  help: [
    "Tell us your iPhone model and the app version.",
    "Your photos stay on your phone, so we cannot see or restore them. Please do not send private photos.",
    "Use the email address you want the answer sent to, so we can reply.",
  ],
  links: [
    { label: "About Memori", href: "https://www.atakancevik.com/memori" },
    { label: "Privacy policy", href: "/memori-privacy-policy" }, { label: 'Terms of Use', href: '/memori-terms-of-use' },
    { label: "App Store", href: "https://apps.apple.com/app/id6741082012" },
  ],
  project: "Memori",
};

export const metadata = supportMetadata(support);

export default function MemoriSupport() {
  return <SupportPage support={support} />;
}
