import { COPY, MAIL, PAGES, PLAY_CLOSED_TEST_URL, WaitlistLocale } from './copy';

export type GameId = 'crownx' | 'countfit-online' | 'lillys-grove' | 'islandx';
export const OTHER_GAMES = ['countfit-online', 'lillys-grove', 'islandx'] as const;

type GameText = { metaTitle: string; metaDescription: string; title: string; lead: string; points: string[] };

type Game = {
  name: string;
  icon: string; // absolute path on kurzai.com, used in emails
  androidUrl?: string;
  updatesUrl?: string;
  text?: Record<WaitlistLocale, GameText>;
};

export const GAMES: Record<GameId, Game> = {
  crownx: {
    name: 'CrownX',
    icon: '/updates/assets/crownx-icon.png',
    androidUrl: PLAY_CLOSED_TEST_URL,
    updatesUrl: 'https://www.ck-labs.de/updates/index.html',
  },
  'countfit-online': {
    name: 'CountFit Online',
    icon: '/waitlist-icons/countfit-online.png',
    text: {
      en: {
        metaTitle: 'Join the CountFit Online waitlist – the fitness app that feels like a game',
        metaDescription: 'CountFit Online turns workouts into a game: a voice coach that counts every rep, daily chests, leagues and challenges with friends worldwide. Join the waitlist.',
        title: 'Get strong. Have fun.',
        lead: 'CountFit Online is the fitness app that feels like a game. A coach counts every rep with you, your total weight turns into animals, and you climb leagues with friends from all over the world. Leave your email and we will tell you when it launches.',
        points: [
          'Voice coach with timer that counts every rep and set.',
          'Open a chest every day for XP and streak freezes.',
          'Leagues, team challenges and chat with friends worldwide.',
        ],
      },
      de: {
        metaTitle: 'CountFit Online-Warteliste – die Fitness-App, die sich wie ein Spiel anfühlt',
        metaDescription: 'CountFit Online macht Training zum Spiel: ein Sprach-Coach zählt jede Wiederholung, tägliche Truhen, Ligen und Challenges mit Freunden weltweit. Trag dich ein.',
        title: 'Werde stark. Hab Spaß.',
        lead: 'CountFit Online ist die Fitness-App, die sich wie ein Spiel anfühlt. Ein Coach zählt jede Wiederholung mit, dein Gesamtgewicht wird zu Tieren, und du steigst mit Freunden aus aller Welt in Ligen auf. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald die App startet.',
        points: [
          'Sprach-Coach mit Timer, der jede Wiederholung und jeden Satz zählt.',
          'Jeden Tag eine Truhe mit XP und Streak-Freezes öffnen.',
          'Ligen, Team-Challenges und Chat mit Freunden weltweit.',
        ],
      },
      tr: {
        metaTitle: 'CountFit Online bekleme listesi – oyun gibi hissettiren fitness uygulaması',
        metaDescription: 'CountFit Online antrenmanı oyuna çeviriyor: her tekrarı sayan sesli koç, günlük sandıklar, ligler ve dünyanın her yerinden arkadaşlarla görevler. Bekleme listesine katıl.',
        title: 'Güçlen. Eğlen.',
        lead: 'CountFit Online oyun gibi hissettiren bir fitness uygulaması. Koç her tekrarı seninle sayar, kaldırdığın toplam ağırlık hayvanlara dönüşür ve dünyanın her yerinden arkadaşlarınla liglerde yükselirsin. E-posta adresini bırak, çıktığında sana haber verelim.',
        points: [
          'Her tekrarı ve seti sayan zamanlayıcılı sesli koç.',
          'Her gün XP ve seri dondurma veren bir sandık aç.',
          'Ligler, takım görevleri ve dünyanın her yerinden arkadaşlarla sohbet.',
        ],
      },
    },
  },
  'lillys-grove': {
    name: "Lilly's Grove",
    icon: '/waitlist-icons/lillys-grove.png',
    text: {
      en: {
        metaTitle: "Join the Lilly's Grove waitlist – cozy garden game",
        metaDescription: "Lilly's Grove is a cozy garden game: harvest crops, cuddle pets, cook treats, sell at your own shop, sail and fish. Join the waitlist to hear when it launches.",
        title: 'Grow your dream garden.',
        lead: "Lilly's Grove is a cozy garden game. Tap to harvest, cuddle a kitty, puppy and bunny, cook pies and jam, and sell them at your own shop. Then set sail, catch a monster fish and explore the magic woods. Leave your email and we will tell you when it launches.",
        points: [
          'Harvest crops and sell them at your own shop.',
          'Cook pies, jam and cake in the garden kitchen.',
          'Sail, fish and explore the magic woods.',
        ],
      },
      de: {
        metaTitle: "Lilly's Grove-Warteliste – gemütliches Gartenspiel",
        metaDescription: "Lilly's Grove ist ein gemütliches Gartenspiel: ernten, Haustiere kuscheln, Leckereien kochen, im eigenen Laden verkaufen, segeln und angeln. Trag dich ein.",
        title: 'Lass deinen Traumgarten wachsen.',
        lead: "Lilly's Grove ist ein gemütliches Gartenspiel. Tippen und ernten, Kätzchen, Welpe und Häschen knuddeln, Kuchen und Marmelade kochen und alles im eigenen Laden verkaufen. Dann setzt du die Segel, fängst einen Monsterfisch und erkundest den Zauberwald. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald das Spiel startet.",
        points: [
          'Ernten und im eigenen Laden verkaufen.',
          'Kuchen, Marmelade und Torte in der Gartenküche kochen.',
          'Segeln, angeln und den Zauberwald erkunden.',
        ],
      },
      tr: {
        metaTitle: "Lilly's Grove bekleme listesi – sıcacık bahçe oyunu",
        metaDescription: "Lilly's Grove sıcacık bir bahçe oyunu: hasat yap, evcil hayvanları sev, lezzetler pişir, kendi dükkânında sat, yelken aç ve balık tut. Bekleme listesine katıl.",
        title: 'Hayalindeki bahçeyi büyüt.',
        lead: "Lilly's Grove sıcacık bir bahçe oyunu. Dokun ve hasat et, kedini, köpeğini ve tavşanını sev, turta ve reçel pişir, hepsini kendi dükkânında sat. Sonra yelken aç, dev bir balık yakala ve büyülü ormanı keşfet. E-posta adresini bırak, çıktığında sana haber verelim.",
        points: [
          'Hasat yap ve kendi dükkânında sat.',
          'Bahçe mutfağında turta, reçel ve kek pişir.',
          'Yelken aç, balık tut ve büyülü ormanı keşfet.',
        ],
      },
    },
  },
  islandx: {
    name: 'IslandX',
    icon: '/waitlist-icons/islandx.png',
    text: {
      en: {
        metaTitle: 'Join the IslandX waitlist – chat & dance island',
        metaDescription: 'IslandX is a magic island where friends from every country chat, dance and hang out. Chat in any language, pick your look, send gifts. Join the waitlist.',
        title: 'A magic island. Make friends, chat, dance.',
        lead: 'IslandX is a social island where friends from every country meet. Step into a jazz club, a library lounge or a neon nightclub, chat in any language and dance together. Leave your email and we will tell you when it launches.',
        points: [
          'Chat with players worldwide, translated into your language.',
          'Pick your look from a big cast of characters.',
          'Dance, play arcades, send gifts and solve escape puzzles together.',
        ],
      },
      de: {
        metaTitle: 'IslandX-Warteliste – Chat- und Tanz-Insel',
        metaDescription: 'IslandX ist eine magische Insel, auf der Freunde aus aller Welt chatten, tanzen und abhängen. Chat in jeder Sprache, eigener Look, Geschenke. Trag dich ein.',
        title: 'Eine magische Insel. Freunde finden, chatten, tanzen.',
        lead: 'IslandX ist eine soziale Insel, auf der sich Freunde aus aller Welt treffen. Geh in einen Jazzclub, eine Bibliotheks-Lounge oder einen Neon-Nachtclub, chatte in jeder Sprache und tanzt zusammen. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald das Spiel startet.',
        points: [
          'Mit Spielern weltweit chatten, übersetzt in deine Sprache.',
          'Deinen Look aus vielen Charakteren wählen.',
          'Zusammen tanzen, Arcade spielen, Geschenke schicken und Escape-Rätsel lösen.',
        ],
      },
      tr: {
        metaTitle: 'IslandX bekleme listesi – sohbet ve dans adası',
        metaDescription: 'IslandX her ülkeden arkadaşların sohbet ettiği, dans ettiği ve takıldığı büyülü bir ada. Her dilde sohbet, kendi görünüşün, hediyeler. Bekleme listesine katıl.',
        title: 'Büyülü bir ada. Arkadaş edin, sohbet et, dans et.',
        lead: 'IslandX, her ülkeden arkadaşların buluştuğu sosyal bir ada. Caz kulübüne, kütüphane salonuna ya da neon gece kulübüne gir, her dilde sohbet et ve birlikte dans edin. E-posta adresini bırak, çıktığında sana haber verelim.',
        points: [
          'Dünyanın her yerinden oyuncularla senin dilinde sohbet et.',
          'Kocaman bir karakter kadrosundan görünüşünü seç.',
          'Birlikte dans edin, atari oynayın, hediye gönderin ve kaçış bulmacaları çözün.',
        ],
      },
    },
  },
};

export const isGame = (v: unknown): v is GameId => typeof v === 'string' && v in GAMES;
export const toGame = (v: unknown): GameId => (isGame(v) ? v : 'crownx');

export function gamePath(game: GameId, locale: WaitlistLocale) {
  const base = game === 'crownx' ? '/crownx-waitlist' : `/waitlist/${game}`;
  return locale === 'en' ? base : `${base}/${locale}`;
}

// Swap the game name into CrownX's copy. Use a function so "$" in names is never read as a pattern.
function swap<T extends Record<string, unknown>>(obj: T, name: string): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    out[k] = typeof v === 'string' ? v.split('CrownX').join(name) : Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? x.split('CrownX').join(name) : x)) : v;
  }
  return out as T;
}

export function copyFor(game: GameId, locale: WaitlistLocale) {
  const base = COPY[locale];
  if (game === 'crownx') return base;
  const g = GAMES[game];
  return { ...swap(base, g.name), ...g.text![locale], eyebrow: `${g.name} · ${base.eyebrow.split('·')[1].trim()}` };
}

export const mailFor = (game: GameId, locale: WaitlistLocale) =>
  game === 'crownx' ? MAIL[locale] : swap(MAIL[locale], GAMES[game].name);

export const pagesFor = (game: GameId, locale: WaitlistLocale) =>
  game === 'crownx' ? PAGES[locale] : swap(PAGES[locale], GAMES[game].name);
