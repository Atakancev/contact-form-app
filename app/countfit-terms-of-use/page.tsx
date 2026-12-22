import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "CountFit Online Terms of Use | CK Labs",
  description: "Terms of Use for CountFit Online: account, fitness and health safety, community content, acceptable use, liability and contact.",
};

const sections = [
  ["1. About these terms", "These Terms of Use govern your use of CountFit Online (\"CountFit\"), a workout planning, logging and social fitness app. By creating an account or using CountFit, you agree to these terms and the Privacy Policy. If you do not agree, do not use the app. The provider can be contacted at info@ck-labs.de."],
  ["2. Eligibility and account", "You must be at least 13 years old, or the higher minimum age required where you live. Use an email address you control and provide accurate information. Keep your sign-in codes and account access secure. You are responsible for activity under your account and must tell us if you suspect unauthorized use."],
  ["3. Fitness and health safety", "CountFit provides general fitness information and tools, not medical advice, diagnosis or treatment. Exercise instructions, animations, plans, statistics and calorie estimates may be incomplete or inaccurate and are not a substitute for a doctor, physiotherapist or qualified coach. Ask a healthcare professional before starting a program if you have a health concern, injury, are pregnant, or are unsure whether exercise is appropriate. Stop if you feel pain, dizziness, unusual breathlessness or unwell, and seek help when needed. Exercise carries risk; you are responsible for choosing safe activities, loads and technique."],
  ["4. Community and your content", "You retain ownership of content you submit. You give us permission to host, process and display it as needed to operate CountFit and according to your sharing settings. Do not post unlawful, hateful, harassing, threatening, sexually exploitative, deceptive or otherwise harmful content. Do not infringe others' rights or present dangerous health advice as professional guidance. We may restrict or remove content or accounts where reasonably necessary to protect users, comply with law or enforce these terms."],
  ["5. Visibility and sharing", "Your profile and workout visibility depend on the privacy settings you choose. Public content may be visible to other users; private workout sharing is limited as described in the app. Content sent to another user or posted publicly may be copied or retained by its recipients even if you later remove it."],
  ["6. Acceptable use", "Do not misuse, disrupt, reverse engineer or attempt unauthorized access to CountFit or its systems. Do not use the service to violate laws or another person's rights."],
  ["7. Availability and changes", "We may update or discontinue parts of CountFit for operational, safety or legal reasons. We will give notice of material changes to these terms and request renewed acceptance where required. We aim to provide a reliable service but cannot guarantee uninterrupted availability."],
  ["8. Suspension and ending use", "You may stop using CountFit and request account deletion through the app where available or by emailing info@ck-labs.de. We may suspend or end access for serious or repeated violations, security reasons, or legal requirements. Deletion and retention are explained in the Privacy Policy."],
  ["9. Liability", "Nothing in these terms limits liability where such limitation is prohibited by law, including liability for intent, gross negligence, injury to life, body or health, or mandatory consumer rights. To the extent permitted by law, we are responsible for foreseeable loss caused by our breach of essential obligations; otherwise liability for slight negligence is excluded. CountFit is provided subject to applicable statutory warranties."],
  ["10. Governing law and contact", "Mandatory consumer protections and the courts available to you under applicable law remain unaffected. For questions about these terms, contact info@ck-labs.de."],
];

export default function CountFitTermsOfUse() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16"><div className="mx-auto max-w-2xl">
        <span className="mb-6 inline-flex rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-400">CountFit</span>
        <h1 className="mb-3 text-4xl font-bold tracking-tight">Terms of Use</h1>
        <p className="text-sm text-zinc-500">Last updated November 7, 2026</p>
      </div></header>
      <div className="mx-auto max-w-2xl space-y-1 px-4 py-12">
        {sections.map(([title, body], i) => <section key={title} className="rounded-xl p-6 hover:bg-white/[0.03]"><div className="flex gap-4"><span className="mt-1 w-5 shrink-0 font-mono text-xs text-zinc-600">{String(i + 1).padStart(2, "0")}</span><div><h2 className="mb-3 font-semibold">{title}</h2><p className="text-sm leading-relaxed text-zinc-400">{body}</p></div></div></section>)}
      </div>
    </main>
  );
}
