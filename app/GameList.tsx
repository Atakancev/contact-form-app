import Image from 'next/image';
import { GAMES, GAME_ORDER } from './_gamepage/games';
import { gamePath, isGame } from './crownx-waitlist/games';

type Item = { name: string; text: string; href: string; icon: string; waitlist?: string };

const TEXT: Record<string, string> = {
  tycoonx: 'Multiplayer business tycoon',
  mafiax: 'Online mafia strategy RPG, 18+',
  crownx: 'Medieval kingdom strategy',
  'trade-road': 'Funny fantasy RPG with a camel',
  'countfit-online': 'Fitness that feels like a game',
  rakunido: 'Household app with a raccoon, in German',
  'lillys-grove': 'Cozy garden game',
  'lillys-restaurant': 'Cozy restaurant game',
  'donerci-ata': 'Funny döner shop game',
  'comfort-break': 'Funny motorway services tycoon',
  islandx: 'Chat and dance island',
  calmpunk: 'Relaxing drive and taxi in the year 2100',
};

const games: Item[] = GAME_ORDER.map((slug) => ({
  name: GAMES[slug].name,
  text: TEXT[slug] ?? '',
  href: `/games/${slug}`,
  icon: `/games/${slug}/icon.webp`,
  waitlist: GAMES[slug].status === 'soon' && isGame(slug) ? `${gamePath(slug)}?src=kurzai-home` : undefined,
}));

const live: Item[] = [
  ...games.filter((g) => !g.waitlist),
  { name: 'CountFit', text: 'Sets and reps tracker', href: 'https://www.atakancevik.com/countfit', icon: '/app-icons/countfit.webp' },
  { name: 'Memori', text: 'Daily selfie journal', href: 'https://www.atakancevik.com/memori', icon: '/app-icons/memori.webp' },
  { name: 'Sosyal Trakya', text: 'Local social network, in Turkish', href: 'https://www.atakancevik.com/sosyal-trakya', icon: '/app-icons/sosyal-trakya.webp' },
];

function Group({ title, items }: { title: string; items: Item[] }) {
  return (
    <>
      <h2 className="mt-10 text-base font-semibold">{title}</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {items.map((g) => (
          <li key={g.name} className="relative flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#141414] p-4 transition hover:border-white/25">
            <div className="flex items-center gap-3">
              <Image src={g.icon} alt="" width={52} height={52} className="h-[52px] w-[52px] shrink-0 rounded-xl object-cover" />
              <div>
                <a href={g.href} className="font-semibold after:absolute after:inset-0 after:content-['']">{g.name}</a>
                <p className="text-sm leading-snug text-zinc-400">{g.text}</p>
              </div>
            </div>
            {g.waitlist && (
              <a href={g.waitlist} aria-label={`Join the ${g.name} waitlist`}
                className="relative z-10 mt-auto rounded-lg bg-white px-4 py-2 text-center text-sm font-semibold text-black transition hover:bg-zinc-200">
                Join the waitlist
              </a>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function GameList() {
  return (
    <section aria-label="Games and apps" className="mx-auto w-full max-w-3xl px-4 pb-12 text-white">
      <Group title="Coming soon: join a waitlist" items={games.filter((g) => g.waitlist)} />
      <Group title="Out now" items={live} />
    </section>
  );
}
