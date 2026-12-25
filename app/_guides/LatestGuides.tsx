import { coverUrl, getGuides, type Guide } from "./guides";
import s from "./guides.module.css";

const TEXT = {
  en: { title: "Latest guides", all: "All guides" },
  de: { title: "Neueste Guides", all: "Alle Guides" },
  tr: { title: "En yeni rehberler", all: "Tüm rehberler" },
};
const hub = (lang: keyof typeof TEXT) => (lang === "en" ? "/updates/index.html" : `/updates/${lang}/index.html`);

export function GuideCards({ guides }: { guides: Guide[] }) {
  return (
    <div className={s.grid}>
      {guides.map((g) => (
        <a key={g.url} href={g.url} className={s.card}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={coverUrl(g.cover)} alt="" width={800} height={450} loading="lazy" decoding="async" />
          <span>{g.title}</span>
        </a>
      ))}
    </div>
  );
}

/** The newest guides of all games, for the home page. Guides that live on this site come first. */
export default async function LatestGuides({ lang = "en", limit = 6, className = "" }: { lang?: keyof typeof TEXT; limit?: number; className?: string }) {
  const all = await getGuides(lang, undefined, 24);
  if (!all.length) return null;
  const own = all.filter((g) => g.site === "kurzai.com");
  const guides = [...own, ...all.filter((g) => !own.includes(g))].slice(0, limit);
  return (
    <section id="guides" className={`${s.box} ${className}`}>
      <h2>{TEXT[lang].title}</h2>
      <GuideCards guides={guides} />
      <p className={s.all}><a href={hub(lang)}>{TEXT[lang].all}</a></p>
    </section>
  );
}
