// Store badges and the download bar that stays at the bottom of every game and app page.
import Image from "next/image";
import s from "./storebar.module.css";

export type StoreLink = { kind: "apple" | "google" | "waitlist"; href: string; label?: string };
const TEXT = {
  en: { apple: ["Download on the", "App Store"], google: ["Get it on", "Google Play"], waitlist: ["Coming soon", "Join the waitlist"], bar: "Download" },
  de: { apple: ["Laden im", "App Store"], google: ["Jetzt bei", "Google Play"], waitlist: ["Kommt bald", "Auf die Warteliste"], bar: "Laden" },
  tr: { apple: ["Hemen indir", "App Store"], google: ["Hemen indir", "Google Play"], waitlist: ["Çok yakında", "Listeye katıl"], bar: "İndir" },
};

export function StoreIcon({ kind, size = 22 }: { kind: "apple" | "google"; size?: number }) {
  if (kind === "apple") return (
    <svg width={size} height={size} viewBox="0 0 384 512" fill="currentColor" aria-hidden><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" /></svg>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden>
      <path fill="#00d2ff" d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" />
      <path fill="#00f076" d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1z" />
      <path fill="#ffce00" d="M472.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8z" />
      <path fill="#ff3a44" d="M104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
    </svg>
  );
}

export function Arrow({ dir = "right" }: { dir?: "left" | "right" | "out" }) {
  return (
    <svg className={s.arrow} style={{ rotate: dir === "left" ? "180deg" : dir === "out" ? "-45deg" : undefined }} width="1em" height="1em" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 12h16M13 5l7 7-7 7" /></svg>
  );
}

export const storeKind = (href?: string) =>
  href?.includes("apps.apple.com") ? "apple" as const : href?.includes("play.google.com") ? "google" as const : null;

export default function StoreBar({ icon, name, note, links, lang = "en" }: {
  icon: string; name: string; note: string; links: StoreLink[]; lang?: "en" | "de" | "tr";
}) {
  const t = TEXT[lang];
  return (
    <aside data-storebar className={s.bar} aria-label={`${t.bar} ${name}`}>
      <div className={s.inner}>
        <Image src={icon} alt="" width={46} height={46} loading="eager" className={s.icon} />
        <div className={s.text}><strong>{name}</strong><span>{note}</span></div>
        <div className={s.links}>
          {links.map((l) => (
            <a key={l.href} href={l.href} rel="noopener" className={l.kind === "waitlist" ? s.wait : s.badge}>
              {l.kind !== "waitlist" && <StoreIcon kind={l.kind} size={26} />}
              <span><small>{l.label ?? t[l.kind][0]}</small><b>{t[l.kind][1]}</b></span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
