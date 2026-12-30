// Shared game one-pager. Source of truth lives in the scratch folder `gamepage-src/`;
// the same files are copied into atakancevik.com, kurzai.com and ck-labs.de (app/_gamepage/).
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { BrandFonts, BrandTitle, Headline, brandVars } from "./brand";
import StoreBar, { Arrow, StoreIcon, storeKind, type StoreLink } from "./StoreBar";
import { coverUrl, getGuides } from "../_guides/guides";
import s from "./gamepage.module.css";
import { GAMES, MAIN_HOST, type GameData, type GameSlug, type SiteId } from "./games";


export type Site = {
  id: SiteId;
  home: { label: string; href: string };
  legal: { label: string; href: string }[];
};

const UI = {
  en: { join: "Join the waitlist", why: "Why", shots: "All screenshots", by: "by", made: "made by", support: "Support", faq: "FAQ" },
  de: { join: "Auf die Warteliste", why: "Warum", shots: "Alle Bilder", by: "von", made: "gemacht von", support: "Hilfe", faq: "Fragen und Antworten" },
  tr: { join: "Listeye katıl", why: "Neden", shots: "Bütün ekran görüntüleri", by: "·", made: "yapan:", support: "Destek", faq: "Sık sorulanlar" },
};

// One waitlist address per game. The page itself picks the visitor's language.
const WAITLIST = "https://kurzai.com/waitlist";
function waitlist(g: GameData, site: SiteId) {
  const base = g.slug === "crownx" ? "https://kurzai.com/crownx-waitlist" : `${WAITLIST}/${g.slug}`;
  return `${base}?src=${site}-${g.slug}`;
}
export const canonicalUrl = (g: GameData) => `${MAIN_HOST}${g.route}`;
const asset = (g: GameData, f: string) => `/games/${g.slug}/${f}`;

export function gameMetadata(slug: GameSlug): Metadata {
  const g = GAMES[slug];
  const url = canonicalUrl(g);
  const og = `${MAIN_HOST}${asset(g, "og.jpg")}`;
  return {
    title: g.metaTitle,
    description: g.description,
    keywords: g.keywords,
    authors: [{ name: "Atakan Cevik", url: MAIN_HOST }],
    alternates: { canonical: url },
    openGraph: { title: g.ogTitle, description: g.ogDescription, url, siteName: g.name, type: "website", locale: { en: "en_US", de: "de_DE", tr: "tr_TR" }[g.lang ?? "en"],
      images: [{ url: og, width: 1200, height: 630, alt: g.name }] },
    twitter: { card: "summary_large_image", title: g.ogTitle, description: g.ogDescription, images: [og] },
    robots: { index: true, follow: true },
    // Safari on iPhone shows the App Store banner for games that are live there.
    ...(g.iosAppId ? { itunes: { appId: g.iosAppId } } : {}),
  };
}

function Cta({ c, g, site }: { c: GameData["ctas"][number]; g: GameData; site: SiteId }) {
  const href = c.waitlist ? waitlist(g, site) : c.href!;
  const store = storeKind(c.href);
  return (
    <a href={href} className={c.primary ? s.primary : s.secondary} rel={c.waitlist ? undefined : "noopener"}>
      {store && <StoreIcon kind={store} size={18} />}{c.label}
    </a>
  );
}

export default function GamePage({ slug, site }: { slug: GameSlug; site: Site }) {
  const g = GAMES[slug];
  const t = g.theme;
  const vars = {
    ...brandVars(g.slug),
    "--bg1": t.bg[0], "--bg2": t.bg[1], "--bg3": t.bg[2], "--accent": t.accent, "--accent2": t.accent2,
    "--title1": t.title1, "--titleShadow": t.titleShadow, "--ink": t.ink, "--muted": t.muted, "--panel": t.panel,
    "--line": t.line, "--btnInk": t.btnInk, "--btnShadow": t.btnShadow, "--sec1": t.sec[0], "--sec2": t.sec[1],
    "--secShadow": t.sec[2], "--secInk": t.secInk, "--bullet": `url(${asset(g, "icons/bullet.webp")})`,
    "--heroBg": `url(${asset(g, "bg.webp")})`,
  } as CSSProperties;
  const shot = (n: number) => asset(g, `${g.shotName ?? "shot"}-${n}.webp`);
  // ck-labs.de already wraps every page in <main>.
  const Root = site.id === "cklabs" ? "div" : "main";
  const soon = g.status === "soon";
  const lang = g.lang ?? "en";
  const ui = UI[lang];
  const mainCta = soon ? waitlist(g, site.id) : g.ctas[0].href!;
  const barLinks: StoreLink[] = [
    ...(soon ? [{ kind: "waitlist" as const, href: mainCta }] : []),
    ...g.ctas.flatMap((c) => {
      const kind = storeKind(c.href);
      return kind ? [{ kind, href: c.href!, label: soon ? "Closed test on" : undefined }] : [];
    }),
  ];
  const ld = (n: string) => `${canonicalUrl(g)}#${n}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": g.app ? "MobileApplication" : ["VideoGame", "MobileApplication"],
      name: g.name, description: g.description, url: canonicalUrl(g),
      image: `${MAIN_HOST}${asset(g, "icon.jpg")}`,
      applicationCategory: g.category ?? "GameApplication",
      operatingSystem: g.os, ...(g.app ? {} : { genre: g.genre }),
      ...(g.playMode ? { playMode: g.playMode } : {}),
      ...(g.downloadUrl ? { downloadUrl: g.downloadUrl, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } } : {}),
      ...(g.sameAs ? { sameAs: g.sameAs } : {}),
      author: { "@type": "Person", name: "Atakan Cevik", url: MAIN_HOST },
      inLanguage: lang, "@id": ld("game"),
      publisher: { "@type": "Organization", "@id": "https://www.ck-labs.de/#organization", name: "CK Labs", url: "https://www.ck-labs.de" },
      screenshot: g.shotAlt.map((_, i) => `${MAIN_HOST}${shot(i + 1)}`),
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Atakan Cevik", item: MAIN_HOST },
        { "@type": "ListItem", position: 2, name: g.name, item: canonicalUrl(g) },
      ] },
    { "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <Root lang={lang} className={s.page} data-brand={g.slug} style={vars}>
      <BrandFonts slug={g.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className={s.nav}>
        <a href={site.home.href} className={s.back}><Arrow dir="left" /> {site.home.label}</a>
        <a href={mainCta} className={s.navCta}>{soon ? ui.join : g.ctas[0].label}</a>
      </nav>

      <header className={s.hero}>
        <div className={s.heroBg} aria-hidden />
        <div className={s.heroInner}>
          <div className={s.heroText}>
            <div className={s.brand}>
              <Image src={asset(g, "icon.webp")} alt={`${g.name} app icon`} width={72} height={72} className={s.icon} priority />
              <span className={s.badge}>{g.badge}</span>
            </div>
            <BrandTitle slug={g.slug} name={g.name} what={g.what} />
            <p className={s.claim}><Headline slug={g.slug}>{g.claim}</Headline></p>
            <p className={s.lead}>{g.lead}</p>
            <div className={s.ctas}>{g.ctas.map((c) => <Cta key={c.label} c={c} g={g} site={site.id} />)}</div>
          </div>
          <div className={s.heroArt}>
            {g.chars ? (
              <Image src={asset(g, "char-left.webp")} alt="" width={300} height={370} className={s.knight} aria-hidden />
            ) : (
              <Image src={shot(g.heroBack)} alt="" width={645} height={1398} className={s.heroShot2} aria-hidden />
            )}
            <Image src={shot(1)} alt={g.shotAlt[0]} width={645} height={1398} className={s.heroShot} priority />
            {g.chars && <Image src={asset(g, "char-right.webp")} alt="" width={300} height={347} className={s.queen} aria-hidden />}
          </div>
        </div>
      </header>

      <section className={s.promises} aria-label={`${ui.why} ${g.name}`}>
        {g.promises.map((p) => (
          <div key={p.title} className={s.promise}>
            <Image src={asset(g, `icons/${p.icon}.webp`)} alt="" width={64} height={64} className={s.pIcon} />
            <h2>{p.title}</h2>
            <p>{p.text}</p>
          </div>
        ))}
      </section>

      {g.features.map((f, i) => (
        <section key={f.title} className={`${s.feature} ${i % 2 ? s.flip : ""}`}>
          <div className={s.fShot}>
            <Image src={shot(f.shot)} alt={g.shotAlt[f.shot - 1]} width={645} height={1398} loading="lazy" />
          </div>
          <div className={s.fText}>
            <span className={s.kicker}>{f.kicker}</span>
            <h2 className={s.fTitle}><Headline slug={g.slug}>{f.title}</Headline></h2>
            <p>{f.text}</p>
            <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </section>
      ))}

      <section className={s.gallerySec}>
        <h2 className={s.h2}><Headline slug={g.slug}>{ui.shots}</Headline></h2>
        <div className={s.gallery}>
          {g.shotAlt.map((alt, i) => (
            <a key={i} href={shot(i + 1)} className={s.gItem} target="_blank" rel="noopener">
              <Image src={shot(i + 1)} alt={alt} width={645} height={1398} loading="lazy" />
            </a>
          ))}
        </div>
      </section>

      <section className={s.final}>
        {g.chars && <Image src={asset(g, "char-final.webp")} alt="" width={220} height={238} className={s.finalArt} aria-hidden />}
        <h2 className={s.h2}><Headline slug={g.slug}>{g.finalTitle}</Headline></h2>
        <p>{g.finalText}</p>
        <div className={s.ctas} style={{ justifyContent: "center" }}>
          {(g.finalCtas ?? g.ctas).map((c) => <Cta key={c.label} c={c} g={g} site={site.id} />)}
        </div>
        {g.finalNote && <p className={s.small}>{g.finalNote.text} <a href={g.finalNote.href} rel="noopener">{g.finalNote.link}</a></p>}
        {g.socials && (
          <div className={s.socials}>{g.socials.map((x) => <a key={x.href} href={x.href} rel="noopener">{x.label}</a>)}</div>
        )}
      </section>

      <GameGuides slug={g.slug} name={g.name} lang={lang} />

      <section className={s.faq}>
        <h2 className={s.h2}>{ui.faq}</h2>
        {g.faq.map((f) => (
          <details key={f.q} className={s.qa}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <footer className={s.footer}>
        <span>{g.name} {ui.by} <a href="https://www.ck-labs.de">CK Labs</a> · {ui.made} <a href={MAIN_HOST}>Atakan Cevik</a></span>
        <span>
          {[...(g.support ? [{ label: ui.support, href: g.support }] : []), ...site.legal].map((l, i) => (
            <span key={l.href}>{i > 0 && " · "}<a href={l.href}>{l.label}</a></span>
          ))}
        </span>
      </footer>
      <StoreBar icon={asset(g, "icon.webp")} name={g.name} note={g.claim} links={barLinks} lang={lang} />
    </Root>
  );
}

const GUIDES = {
  en: { title: (name: string) => `${name} guides`, all: "All game guides" },
  de: { title: (name: string) => `Guides zu ${name}`, all: "Alle Guides" },
  tr: { title: (name: string) => `${name} rehberleri`, all: "Tüm oyun rehberleri" },
};

/** The newest guides about this game, straight from the guides engine. */
async function GameGuides({ slug, name, lang }: { slug: GameSlug; name: string; lang: "en" | "de" | "tr" }) {
  const guides = await getGuides(lang, slug, 6);
  if (!guides.length) return null;
  const hub = `https://${guides[0].site}/updates/${lang === "en" ? "" : `${lang}/`}index.html`;
  return (
    <section className={s.guides}>
      <h2 className={s.h2}><Headline slug={slug}>{GUIDES[lang].title(name)}</Headline></h2>
      <div className={s.guideGrid}>
        {guides.map((x) => (
          <a key={x.url} href={x.url} className={s.guide}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={coverUrl(x.cover)} alt="" width={800} height={450} loading="lazy" decoding="async" />
            <span>{x.title}</span>
          </a>
        ))}
      </div>
      <p className={s.small}><a href={hub}>{GUIDES[lang].all} <Arrow /></a></p>
    </section>
  );
}
