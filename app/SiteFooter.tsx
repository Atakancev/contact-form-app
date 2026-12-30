import { GAMES, GAME_ORDER, MAIN_HOST } from "./_gamepage/games";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] text-zinc-500 text-xs">
      <div className="max-w-3xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Games" className="flex w-full flex-wrap gap-4">
          {GAME_ORDER.map((slug) => (
            <a key={slug} href={`${MAIN_HOST}${GAMES[slug].route}`} className="hover:text-zinc-300 transition">{GAMES[slug].name}</a>
          ))}
        </nav>
        <span>© {new Date().getFullYear()} CK Labs</span>
        <nav className="flex flex-wrap gap-4">
          <a href="/impressum" className="hover:text-zinc-300 transition">Impressum</a>
          <a href="/datenschutz" className="hover:text-zinc-300 transition">Datenschutz</a>
          <a href="/cookies" className="hover:text-zinc-300 transition">Cookies</a>
          <a href="/widerruf" className="text-zinc-300 underline underline-offset-4 hover:text-white transition">Vertrag widerrufen</a>
        </nav>
      </div>
    </footer>
  );
}
