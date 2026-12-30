const sections = [
  {
    title: 'Who is responsible',
    content: (
      <p>
        Wishka is provided by CK Labs, owner Atakan Çevik, Prämonstratenserstr. 80, 51069 Köln, Germany. Contact: info@ck-labs.de.
      </p>
    ),
  },
  {
    title: 'What Wishka stores',
    content: (
      <>
        <p className="mb-3">
          Wishka does not need an e-mail address or a password. We store only what you enter or upload:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>A display name, a profile picture or photo, and optionally interests, notes, sizes and a birthday (day and month only, never the year)</li>
          <li>Wishes with title, price, picture and shop link</li>
          <li>Groups (name, occasion, rules), memberships, draws and gifts</li>
          <li>Comments under wishes, questions and answers</li>
          <li>A key on your device and a hashed session identifier, so you stay signed in</li>
          <li>If you turn on reminders in the browser: a push token of that browser</li>
        </ul>
        <p className="mt-3">
          If you sign in with Google, we keep only a non-reversible fingerprint of the sign-in. We do not store an e-mail address or a Google identifier.
        </p>
      </>
    ),
  },
  {
    title: 'Children on lists',
    content: (
      <p>
        Wishka is intended for adults. Parents or other adults can put children without their own device on a list. For that, a name, a photo and possibly a birthday are entered. Please enter only what the list needs.
      </p>
    ),
  },
  {
    title: 'Purposes and legal bases',
    content: (
      <p>
        We process the data to provide wish lists, groups, draws and comments (Art. 6(1)(b) GDPR), to prevent misuse and keep the service secure (Art. 6(1)(f) GDPR), and for reminders and notifications only when you switch them on (Art. 6(1)(a) GDPR).
      </p>
    ),
  },
  {
    title: 'Links from shops',
    content: (
      <p>
        When you paste a shop link, the Wishka server opens that page to read the picture, name and price. Only the shop address is requested; your data is not sent to the shop.
      </p>
    ),
  },
  {
    title: 'Service providers',
    content: (
      <p>
        The server and database run on Convex. Sign-in with Google and notifications in the browser run on Firebase (Google). We have data processing agreements with these providers. Wishka contains no advertising, no tracking and no analytics software.
      </p>
    ),
  },
  {
    title: 'Retention and deletion',
    content: (
      <p>
        You can delete your account in the app. This removes your profile, your wishes and your photos, ends your memberships in groups, closes your sessions and removes your notifications. Pictures you placed on other people&apos;s wish lists stay there but no longer show who added them. Comments and questions written by you stay without your name, so that conversations remain understandable.
      </p>
    ),
  },
  {
    title: 'Your rights',
    content: (
      <p>
        You have the right of access, rectification, erasure, restriction of processing, data portability and objection. You may also complain to a data protection authority; for North Rhine-Westphalia this is the Landesbeauftragte für Datenschutz und Informationsfreiheit NRW. Write to info@ck-labs.de. We may ask you to verify your identity first.
      </p>
    ),
  },
  {
    title: 'Changes',
    content: (
      <p>
        We update this policy when Wishka changes. The current version is always on this page, with its date.
      </p>
    ),
  },
];

export default function WishkaPrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="border-b border-white/5 px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium tracking-wide">Wishka</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Privacy Policy</h1>
          <p className="text-zinc-500 text-sm">Last updated December 30, 2026</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-1">
        <p className="text-zinc-400 text-sm leading-relaxed px-6 mb-6">
          This policy explains which data Wishka (app for iPhone, Android and the browser) processes and why. Deutsche Fassung: <a href="/wishka-datenschutz" className="underline underline-offset-4">Datenschutzerklärung</a>. The German version is the binding one.
        </p>

        {sections.map((section, index) => (
          <div key={section.title} className="group rounded-xl p-6 hover:bg-white/[0.03] transition">
            <div className="flex gap-4">
              <span className="text-xs text-zinc-600 font-mono mt-1 w-5 shrink-0">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-white font-semibold mb-3">{section.title}</h2>
                <div className="text-zinc-400 text-sm leading-relaxed">{section.content}</div>
              </div>
            </div>
          </div>
        ))}

        <div className="rounded-xl border border-white/10 bg-[#111111] p-6 mt-8">
          <h2 className="text-white font-semibold mb-3">Contact</h2>
          <p className="text-zinc-400 text-sm mb-4">For privacy questions, access or deletion requests, contact CK Labs.</p>
          <a href="mailto:info@ck-labs.de" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium px-4 py-2 rounded-lg">
            info@ck-labs.de
          </a>
        </div>

        <div className="flex gap-4 px-6 pt-8 text-sm">
          <a href="/wishka-support" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Wishka Support</a>
          <a href="/" className="text-zinc-500 hover:text-zinc-300 underline underline-offset-4 transition">Contact form</a>
        </div>
      </div>
    </main>
  );
}
