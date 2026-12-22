import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "CountFit Privacy Policy | CK Labs",
  description: "How CountFit handles account, profile and workout data, who can see it, how long it is kept and how to request deletion.",
};

const sections = [
  ["Who is responsible", "CountFit is provided by Cevik. For privacy questions or requests, contact info@ck-labs.de."],
  ["Information we process", "When you use CountFit, we process your email address for passwordless sign-in; profile details you provide such as name, username, birth year, sex, height, weight, country, language and fitness goals; workout plans, exercise logs, sets, repetitions, weights, durations, notes and progress statistics; and social features such as posts, comments, messages, friendships, challenges and notifications. We also process technical and security data needed to operate the service. Do not include more sensitive information in free-text fields than you intend to share."],
  ["How we use information", "We use this information to create and secure your account, provide workout and progress features, calculate estimates, support social and sharing features according to your settings, deliver sign-in codes, maintain and protect the service, and respond to support or legal requests. We do not sell personal information."],
  ["Health-related information", "Profile measurements and workout details may reveal information about health or fitness. You choose whether to provide these details. We use them to provide the features you request, such as workout history, statistics and estimates. Avoid entering medical records or information you do not want associated with your account."],
  ["Sharing and visibility", "Your profile privacy setting controls who can see your profile and workouts as described in the app. Posts, messages and other content are shared with the people or audiences you select. We disclose information to service providers that host or deliver CountFit, when needed to provide the service, and when required by law or necessary to protect users and the service."],
  ["Service providers and transfers", "CountFit uses Convex to host and process account and app data, and Resend to deliver email sign-in codes. These providers may process information on servers in locations determined by their infrastructure. Data may therefore be transferred outside your country, with safeguards required by applicable law. Review provider privacy information for further details."],
  ["Retention and deletion", "We retain information while needed to provide CountFit and maintain your account. You can request account deletion in the app where available or contact info@ck-labs.de. We will delete or anonymize associated personal information within a reasonable period, except information we must retain for legal, security or dispute-resolution purposes. Backups may take additional time to expire."],
  ["Your choices and rights", "You can update profile details and privacy settings in the app. Depending on where you live, you may have rights to access, correct, delete, restrict or object to processing, obtain a copy of your data, or withdraw consent where processing relies on consent. Contact info@ck-labs.de to exercise these rights. You may also complain to your local data protection authority."],
  ["Children", "CountFit is not intended for children under 13 or any higher minimum age required by local law. If you believe a child has provided personal information, contact us so we can review and take appropriate action."],
  ["Security and changes", "We use reasonable safeguards and encrypted connections to protect information, but no online service can guarantee absolute security. We may update this policy and will provide notice of material changes in the app or through another appropriate channel."],
];

export default function CountFitPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16"><div className="mx-auto max-w-2xl">
        <span className="mb-6 inline-flex rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-400">CountFit</span>
        <h1 className="mb-3 text-4xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-zinc-500">Last updated November 7, 2026</p>
      </div></header>
      <div className="mx-auto max-w-2xl space-y-1 px-4 py-12">
        {sections.map(([title, body], i) => <section key={title} className="rounded-xl p-6 hover:bg-white/[0.03]"><div className="flex gap-4"><span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, "0")}</span><div><h2 className="mb-3 font-semibold">{title}</h2><p className="text-sm leading-relaxed text-zinc-400">{body}</p></div></div></section>)}
      </div>
    </main>
  );
}
