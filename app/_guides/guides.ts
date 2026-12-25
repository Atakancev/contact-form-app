// Guides are written, scheduled and stored in Schedulata. The sites only fetch them, so a new post needs no deployment.
export const ENGINE = "https://schedulata.ck-labs.de/blog/kurzai.com";

export type Guide = { site: string; game: string; title: string; card: string; cover: string; url: string; published_at: number };
type Lang = "en" | "de" | "tr";

/** Newest first. An empty list when the engine does not answer: pages simply leave the box out. */
export async function getGuides(lang: Lang = "en", game?: string, limit = 6): Promise<Guide[]> {
  try {
    const r = await fetch(`${ENGINE}/guides.json`, { next: { revalidate: 900 }, signal: AbortSignal.timeout(8000) });
    if (!r.ok) return [];
    const all = (await r.json()) as Record<Lang, Guide[]>;
    return all[lang].filter((g) => !game || g.game === game).slice(0, limit);
  } catch {
    return [];
  }
}

/** "topic/cover.jpg" comes from the engine through /updates/media, "/updates/assets/…" is a file of this site. */
export const coverUrl = (cover: string) =>
  cover.startsWith("/") ? cover : `/updates/media/${cover.replace(/\.jpg$/, "-sm.webp")}`;
