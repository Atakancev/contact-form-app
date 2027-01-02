import Image from 'next/image';
import { GAMES, GAME_ORDER, MAIN_HOST } from './_gamepage/games';
import { gamePath, isGame } from './crownx-waitlist/games';

type Item = { name: string; text: string; href: string; icon: string; waitlist?: string };

const TEXT: Record<string, string> = {
  tycoonx: 'Farm, trade and run a company with other players',
  mafiax: 'Buy up the city and rob the bank with your Family, 18+',
  crownx: 'Build a kingdom, fight for your nation, still get some sleep',
  'trade-road': 'Fantasy RPG: fight, trade or dress up as a cactus and rob',
  warx: 'Conquer the world map on your lunch break. Tanks included',
  'countfit-online': 'Workouts with a voice coach, daily chests and leagues',
  rakunido: 'A raccoon keeps track of chores, shopping and costs. In German',
  'lillys-grove': 'Grow, bake, cuddle pets and catch a monster fish',
  'lillys-restaurant': 'A cozy restaurant game where nobody gets angry',
  'donerci-ata': 'Döner shop comedy: carve the meat, watch the cat',
  'comfort-break': 'Tycoon game: from one portable loo to motorway services',
  islandx: 'Chat and dance with people from all over the world',
  calmpunk: 'A calm driving game set in 2100. The car can drive itself',
  'isas-bakery': "Bakery comedy: knead by hand, watch the pigeon",
};

const games: Item[] = GAME_ORDER.map((slug) => ({
  name: GAMES[slug].name,
  text: TEXT[slug] ?? '',
  href: `${MAIN_HOST}${GAMES[slug].route}`,
  icon: `/games/${slug}/icon.webp`,
  waitlist: GAMES[slug].status === 'soon' && isGame(slug) ? `${gamePath(slug)}?src=kurzai-home` : undefined,
}));

const live: Item[] = [
  ...games.filter((g) => !g.waitlist),
  { name: 'CountFit', text: 'A voice calls your sets and rests, charts show your progress', href: 'https://www.atakancevik.com/countfit', icon: '/app-icons/countfit.webp' },
  { name: 'Sosyal Trakya', text: 'Neighbors in Turkish Thrace talk here. In Turkish', href: 'https://www.atakancevik.com/sosyal-trakya', icon: '/app-icons/sosyal-trakya.webp' },
  { name: 'Memori', text: 'One photo a day becomes a time-lapse', href: 'https://www.atakancevik.com/memori', icon: '/app-icons/memori.webp' },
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
      <Group title="Out now" items={live} />
      <Group title="Coming soon: join a waitlist" items={games.filter((g) => g.waitlist)} />
    </section>
  );
}
