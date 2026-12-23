import { headers } from 'next/headers';
import { WAITLIST_LOCALES, WaitlistLocale } from './copy';
import { GameId } from './games';

/** First language in the browser's list that we have. Otherwise the game's own language. */
export async function visitorLocale(game: GameId): Promise<WaitlistLocale> {
  const wanted = ((await headers()).get('accept-language') ?? '')
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      return { lang: tag.split('-')[0], q: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .filter((x) => x.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { lang } of wanted) {
    const hit = WAITLIST_LOCALES.find((l) => l === lang);
    if (hit) return hit;
  }
  return game === 'donerci-ata' ? 'tr' : 'en';
}
