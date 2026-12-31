import type { ReactNode } from 'react';

const link = 'text-amber-400 underline underline-offset-4 hover:text-amber-300';

/** **bold** and [links](…), the only inline marks the policy uses. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={i} className="text-zinc-200">{bold[1]}</strong>;
    const a = part.match(/^\[(.+)\]\((.+)\)$/);
    if (a) return <a key={i} href={a[2]} className={link}>{a[1]}</a>;
    return part.split(/(info@ck-labs\.de)/).map((p, j) =>
      p === 'info@ck-labs.de' ? <a key={`${i}-${j}`} href="mailto:info@ck-labs.de" className={link}>{p}</a> : p,
    );
  });
}

const cells = (row: string) => row.split('|').slice(1, -1).map((c) => c.trim());

function Block({ text }: { text: string }) {
  const lines = text.split('\n');
  if (lines[0].startsWith('- ')) {
    return <ul className="list-disc space-y-2 pl-5">{lines.map((l) => <li key={l}>{inline(l.slice(2))}</li>)}</ul>;
  }
  if (lines[0].startsWith('|')) {
    const [head, , ...rows] = lines;
    return (
      <div className="overflow-x-auto">
        <table className="w-full text-left align-top">
          <thead><tr>{cells(head).map((c) => <th key={c} className="border-b border-white/20 py-2 pr-4 text-zinc-200">{c}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => <tr key={r}>{cells(r).map((c, i) => <td key={i} className="border-b border-white/5 py-2 pr-4 align-top">{inline(c)}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
    );
  }
  return <p>{inline(lines.join(' '))}</p>;
}

export function Policy({ text, lang }: { text: string; lang: 'en' | 'de' }) {
  const [intro, ...sections] = text.split(/\n## /);
  const [title, ...lead] = intro.split(/\n\n+/);
  return (
    <main lang={lang} className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-white/5 px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-3 text-4xl font-bold tracking-tight">{title.replace(/^# /, '')}</h1>
          <div className="space-y-2 text-sm text-zinc-500">
            {lead.map((p) => <p key={p}>{inline(p)}</p>)}
            <p>{lang === 'en' ? <a href="/crownx-privacy-policy/de" className={link}>Deutsch</a> : <a href="/crownx-privacy-policy" className={link}>English</a>}</p>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-2xl px-4 py-12">
        {sections.map((s) => {
          const [heading, ...blocks] = s.trim().split(/\n\n+/);
          return (
            <section key={heading} className="rounded-xl p-6">
              <h2 className="mb-3 font-semibold text-white">{heading}</h2>
              <div className="space-y-3 text-sm leading-relaxed text-zinc-400">{blocks.map((b) => <Block key={b} text={b} />)}</div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
