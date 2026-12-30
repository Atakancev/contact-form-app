import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ContactForm from './ContactForm';

type Link = { label: string; href: string };
export type Support = {
  title: string;
  description: string;
  heading: string;
  intro: string;
  helpTitle?: string;
  help: string[];
  links: Link[];
  project?: string;
  language?: 'en' | 'de' | 'tr';
  /** Puts the contact form right under the heading, before the tips and links. */
  formFirst?: boolean;
};

export const supportMetadata = (s: Support): Metadata => ({ title: s.title, description: s.description });

export default function SupportPage({ support: s, children }: { support: Support; children?: ReactNode }) {
  const width = s.formFirst ? 'max-w-3xl' : 'max-w-lg';
  const form = <ContactForm initialProject={s.project} language={s.language} />;
  const help = (
    <>
      <h2 className={`text-base font-semibold ${s.formFirst ? '' : 'mt-8'}`}>{s.helpTitle ?? 'Before you write'}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
        {s.help.map((h) => <li key={h}>{h}</li>)}
      </ul>
      <nav aria-label={s.heading} className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {s.links.map((l) => <a key={l.href} href={l.href} className="text-indigo-400 transition hover:text-indigo-300">{l.label}</a>)}
      </nav>
    </>
  );
  return (
    <main lang={s.language ?? 'en'} className="flex-1 bg-[#0a0a0a] text-white">
      <div className={`mx-auto ${width} px-4 pt-16 ${s.formFirst ? 'pb-4' : 'pb-10'}`}>
        <p className="mb-3 text-xs uppercase tracking-widest text-zinc-500">CK Labs</p>
        <h1 className="text-3xl font-bold tracking-tight">{s.heading}</h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-300">{s.intro}</p>
        {!s.formFirst && help}
      </div>
      {s.formFirst && <>{form}<div className={`mx-auto ${width} px-4 pb-10`}>{help}</div></>}
      {children}
      {!s.formFirst && form}
    </main>
  );
}
