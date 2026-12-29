import type { ReactNode } from 'react';

export function LegalPage({
  badge,
  title,
  intro,
  updated,
  children,
}: {
  badge: string;
  title: string;
  intro?: ReactNode;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main className="flex-1 bg-[#0a0a0a] text-white">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          <span className="text-indigo-400 text-xs font-medium tracking-wide">{badge}</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-3 [overflow-wrap:anywhere] sm:text-4xl">{title}</h1>
        {intro && <p className="text-zinc-400 text-sm leading-relaxed mb-10">{intro}</p>}
        <div className="space-y-6">{children}</div>
        <p className="text-zinc-600 text-xs mt-8">Stand / Last updated: {updated}</p>
      </div>
    </main>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-white/10 bg-[#111111] p-6">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <div className="space-y-3 text-zinc-300 leading-relaxed">{children}</div>
    </section>
  );
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className="text-indigo-400 hover:text-indigo-300 transition"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
