import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "CountFit Support: Help With Sets, Reps & Timers",
  description: "Contact CountFit support for help with workouts, timers, voice cues, backups or your account. Send a message with the form.",
  heading: "CountFit support",
  intro: "Write to us about CountFit: workouts, timers, voice cues, backups, your account or an idea for the app.",
  help: [
    "Tell us your iPhone or Android model and the app version.",
    "Describe the workout step where the problem happens.",
    "Use the email address you want the answer sent to, so we can reply.",
  ],
  links: [
    { label: "About CountFit", href: "https://www.atakancevik.com/countfit" },
    { label: "About CountFit Online", href: "https://www.atakancevik.com/countfit-online" },
    { label: "Privacy policy", href: "/countfit-privacy-policy" },
    { label: "Terms of use", href: "/countfit-terms-of-use" },
  ],
  project: "CountFit",
};

export const metadata = supportMetadata(support);

export default function CountFitSupport() {
  return <SupportPage support={support} />;
}
