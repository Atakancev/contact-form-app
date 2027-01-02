// Every game and app page uses the font of its own logo and store screenshots.
import type { CSSProperties } from "react";
import Image from "next/image";
import "./fonts.css";
import s from "./gamepage.module.css";

export type BrandSlug = "crownx" | "tycoonx" | "mafiax" | "countfit-online" | "lillys-grove" | "islandx"
  | "lillys-restaurant" | "donerci-ata" | "countfit" | "calmpunk" | "comfort-break" | "rakunido" | "trade-road" | "warx" | "isas-bakery" | "memori" | "sosyal-trakya";
type Brand = {
  display: string; dw: number; label: string; lw: number; body: string;
  preload: string[]; // files in /public/fonts
  logo?: [number, number]; // /games/<slug>/logo.webp, the real logo artwork
  accentWord?: boolean; // last word of a headline in the highlight colour, like the screenshots
};
export const BRANDS: Record<BrandSlug, Brand> = {
  crownx: { display: "Cinzel", dw: 800, label: "Lilita One", lw: 400, body: "Fredoka", preload: ["cinzel-latin", "lilita-one-latin"] },
  tycoonx: { display: "Rubik", dw: 900, label: "Rubik", lw: 800, body: "Nunito", preload: ["rubik-latin"], logo: [1000, 299], accentWord: true },
  mafiax: { display: "Libre Caslon Condensed", dw: 700, label: "Barlow", lw: 600, body: "Barlow", preload: ["libre-caslon-condensed-700-latin", "barlow-400-latin"], accentWord: true },
  "countfit-online": { display: "Nunito", dw: 900, label: "Nunito", lw: 900, body: "Nunito", preload: ["nunito-latin"], accentWord: true },
  "lillys-grove": { display: "Lilita One", dw: 400, label: "Fredoka", lw: 700, body: "Fredoka", preload: ["lilita-one-latin", "fredoka-latin"], logo: [976, 656], accentWord: true },
  islandx: { display: "Nunito", dw: 900, label: "Nunito", lw: 800, body: "Nunito", preload: ["nunito-latin"], logo: [1000, 371] },
  "lillys-restaurant": { display: "Lilita One", dw: 400, label: "Lilita One", lw: 400, body: "Fredoka", preload: ["lilita-one-latin", "fredoka-latin"], logo: [760, 357] },
  "donerci-ata": { display: "Fredoka", dw: 700, label: "Fredoka", lw: 700, body: "Fredoka", preload: ["fredoka-latin", "fredoka-latin-ext"], logo: [827, 900] },
  "comfort-break": { display: "Fredoka", dw: 700, label: "Fredoka", lw: 700, body: "Fredoka", preload: ["fredoka-latin", "fredoka-latin-ext"], logo: [900, 485] },
  "isas-bakery": { display: "Lilita One", dw: 400, label: "Lilita One", lw: 400, body: "Fredoka", preload: ["lilita-one-latin", "fredoka-latin"], logo: [900, 175] },
  rakunido: { display: "Bricolage Grotesque", dw: 800, label: "Bricolage Grotesque", lw: 700, body: "Onest", preload: ["bricolage-800", "onest-400"], logo: [900, 456] },
  "trade-road": { display: "Lilita One", dw: 400, label: "Lilita One", lw: 400, body: "Nunito", preload: ["lilita-one-latin", "nunito-latin"], logo: [900, 202], accentWord: true },
  warx: { display: "Lilita One", dw: 400, label: "Lilita One", lw: 400, body: "Fredoka", preload: ["lilita-one-latin", "fredoka-latin"], logo: [900, 245], accentWord: true },
  countfit: { display: "Manrope", dw: 600, label: "Manrope", lw: 700, body: "Manrope", preload: ["manrope-latin"] },
  calmpunk: { display: "Manrope", dw: 400, label: "Manrope", lw: 700, body: "Manrope", preload: ["manrope-latin"], logo: [1000, 132] },
  memori: { display: "Baloo 2", dw: 800, label: "Baloo 2", lw: 700, body: "Nunito", preload: ["baloo-2-latin"], accentWord: true },
  "sosyal-trakya": { display: "Nunito Sans", dw: 900, label: "Nunito Sans", lw: 800, body: "Nunito Sans", preload: ["nunito-sans-latin", "nunito-sans-latin-ext"] },
};

// These two lack some Turkish letters; the "TR" files from the games add them.
const TR_EXTRA = ["Fredoka", "Lilita One"];
const stack = (f: string) => `"${f}"${TR_EXTRA.includes(f) ? `, "${f} TR"` : ""}, ui-rounded, -apple-system, "Segoe UI", sans-serif`;
export function brandVars(slug: BrandSlug) {
  const b = BRANDS[slug];
  return { "--fDisplay": stack(b.display), "--wDisplay": b.dw, "--fLabel": stack(b.label), "--wLabel": b.lw, "--fBody": stack(b.body) } as CSSProperties;
}

export function BrandFonts({ slug }: { slug: BrandSlug }) {
  return <>{BRANDS[slug].preload.map((f) => (
    <link key={f} rel="preload" as="font" type="font/woff2" href={`/fonts/${f}.woff2`} crossOrigin="anonymous" />
  ))}</>;
}

/** The page title: the real logo where the game has one, else the name set in the logo font. */
export function BrandTitle({ slug, name, what }: { slug: BrandSlug; name: string; what?: string }) {
  const sub = what && <span className={s.what}>{what}</span>;
  const { logo } = BRANDS[slug];
  if (logo) return (
    <h1 className={s.logo}><Image src={`/games/${slug}/logo.webp`} alt={name} width={logo[0]} height={logo[1]} priority />{sub}</h1>
  );
  const [a, b] = slug === "mafiax" ? ["Mafia", "X"] : slug === "countfit-online" ? ["CountFit ", "Online"] : [name, ""];
  return <h1 className={s.title}><span>{a}</span>{b && <span className={s.titleX}>{b}</span>}{sub}</h1>;
}

export function Headline({ slug, children, mark = s.hl }: { slug: BrandSlug; children: string; mark?: string }) {
  // "Get strong. Have fun." highlights the second sentence, everything else the last word.
  const dot = children.indexOf(". ");
  const i = dot > 0 ? dot + 1 : children.lastIndexOf(" ");
  if (!BRANDS[slug].accentWord || i < 0) return <>{children}</>;
  return <>{children.slice(0, i + 1)}<span className={mark}>{children.slice(i + 1)}</span></>;
}
