import { COPY, MAIL, PAGES, PLAY_CLOSED_TEST_URL, WaitlistLocale } from './copy';

export type GameId = 'crownx' | 'countfit-online' | 'lillys-grove' | 'islandx' | 'lillys-restaurant' | 'donerci-ata' | 'calmpunk';
export const OTHER_GAMES = ['countfit-online', 'lillys-grove', 'islandx', 'lillys-restaurant', 'donerci-ata', 'calmpunk'] as const;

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
        metaTitle: 'CountFit Online waitlist – fitness that feels like a game',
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
        metaTitle: 'CountFit Online-Warteliste – Fitness wie ein Spiel',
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
        metaTitle: 'CountFit Online bekleme listesi – oyun gibi fitness',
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
  'lillys-restaurant': {
    name: "Lilly's Restaurant",
    icon: '/waitlist-icons/lillys-restaurant.png',
    text: {
      en: {
        metaTitle: "Lilly's Restaurant waitlist – cozy cooking game",
        metaDescription: "Lilly's Restaurant is a cozy restaurant game: learn 40+ dishes, serve guests, decorate your room and cuddle four pets. Join the waitlist to hear when it launches.",
        title: "Everyone's welcome. Even the cow.",
        lead: "Lilly's Restaurant is a cozy restaurant game. Take orders, let Bruno cook, carry the plates and cuddle the cat in between. Nobody gets angry and you can't lose a day. Leave your email and we will tell you when it launches.",
        points: [
          "Learn 40+ dishes and serve them to your guests.",
          "Paint, move and decorate your restaurant your way.",
          "50+ funny little stories and four pets to cuddle.",
        ],
      },
      de: {
        metaTitle: "Lilly's Restaurant-Warteliste – gemütliches Kochspiel",
        metaDescription: "Lilly's Restaurant ist ein gemütliches Restaurantspiel: über 40 Gerichte lernen, Gäste bedienen, einrichten und vier Haustiere knuddeln. Trag dich ein.",
        title: "Alle sind willkommen. Sogar die Kuh.",
        lead: "Lilly's Restaurant ist ein gemütliches Restaurantspiel. Nimm Bestellungen auf, lass Bruno kochen, trag die Teller und knuddel zwischendurch die Katze. Niemand wird wütend, und du kannst keinen Tag verlieren. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald das Spiel startet.",
        points: [
          "Über 40 Gerichte lernen und servieren.",
          "Dein Restaurant streichen, umstellen und einrichten, wie du willst.",
          "Über 50 lustige kleine Geschichten und vier Haustiere zum Knuddeln.",
        ],
      },
      tr: {
        metaTitle: "Lilly's Restaurant bekleme listesi – sıcacık restoran oyunu",
        metaDescription: "Lilly's Restaurant sıcacık bir restoran oyunu: 40'tan fazla yemek öğren, misafir ağırla, mekânını süsle, dört evcil hayvanı sev. Bekleme listesine katıl.",
        title: "Herkes davetli. İnek bile.",
        lead: "Lilly's Restaurant sıcacık bir restoran oyunu. Siparişleri al, yemeği Bruno pişirsin, tabakları taşı, arada kediyi sev. Kimse kızmaz, günü kaybetmek yok. E-posta adresini bırak, çıktığında sana haber verelim.",
        points: [
          "40'tan fazla yemek öğren ve misafirlerine sun.",
          "Restoranını istediğin gibi boya, yerleştir ve süsle.",
          "50'den fazla komik küçük hikâye ve sevilecek dört evcil hayvan.",
        ],
      },
    },
  },
  calmpunk: {
    name: 'CALMPUNK',
    icon: '/waitlist-icons/calmpunk.png',
    text: {
      en: {
        metaTitle: 'CALMPUNK waitlist – calm self-driving game in 2100',
        metaDescription: 'CALMPUNK is a calm, endless drive through the year 2100. The car drives itself, and you take over whenever you like. Join the waitlist for launch news.',
        title: 'The car drives. You breathe.',
        lead: 'CALMPUNK is a calm road trip through the year 2100 that never ends. The car drives itself, and you take over whenever you like. Leave your email and we will tell you when it launches.',
        points: [
          'Endless roads through forests, deserts, snow and quiet cities.',
          'Let the car drive, share the wheel or do it all yourself.',
          'No race and no game over. Just light, weather and music.',
        ],
      },
      de: {
        metaTitle: 'CALMPUNK-Warteliste – ruhiges Fahrspiel im Jahr 2100',
        metaDescription: 'CALMPUNK ist eine ruhige, endlose Fahrt durch das Jahr 2100. Das Auto fährt von selbst, und du übernimmst, wann du willst. Trag dich in die Warteliste ein.',
        title: 'Das Auto fährt. Du atmest durch.',
        lead: 'CALMPUNK ist eine ruhige Fahrt durch das Jahr 2100, die nie endet. Das Auto fährt von selbst, und du übernimmst, wann du willst. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald das Spiel startet.',
        points: [
          'Endlose Straßen durch Wälder, Wüsten, Schnee und stille Städte.',
          'Lass das Auto fahren, lenkt zusammen oder fahr ganz allein.',
          'Kein Rennen, kein Game over. Nur Licht, Wetter und Musik.',
        ],
      },
      tr: {
        metaTitle: 'CALMPUNK bekleme listesi – 2100’de sakin sürüş oyunu',
        metaDescription: 'CALMPUNK, 2100 yılında geçen sakin ve sonsuz bir yolculuk. Araba kendi kendine gider, sen istediğin zaman direksiyona geçersin. Bekleme listesine katıl.',
        title: 'Araba kendi gider. Sen nefes al.',
        lead: 'CALMPUNK, 2100 yılında geçen ve hiç bitmeyen sakin bir yolculuk. Araba kendi kendine gider, sen istediğin zaman direksiyona geçersin. E-posta adresini bırak, çıktığında sana haber verelim.',
        points: [
          'Ormanlardan, çöllerden, karlı dağlardan ve sessiz şehirlerden geçen sonsuz yollar.',
          'İster araba kendi gitsin, ister birlikte sürün, ister tamamen sen sür.',
          'Yarış yok, kaybetmek yok. Sadece ışık, hava ve müzik.',
        ],
      },
    },
  },
  'donerci-ata': {
    name: "Dönerci Ata",
    icon: '/waitlist-icons/donerci-ata.png',
    text: {
      en: {
        metaTitle: "Dönerci Ata waitlist – funny döner shop game",
        metaDescription: "Dönerci Ata is a funny döner restaurant game in Turkish. Cut the döner yourself, plays offline, no forced ads. Join the waitlist to hear when it launches.",
        title: "Tiny shop, huge moustache.",
        lead: "Dönerci Ata is a funny döner restaurant game in Turkish. Ata has a kiosk the size of a cupboard, a 60,000₺ loan and a cat who works for meat. Cut the döner, roll the dürüm and grow the kiosk into a palace. Leave your email and we will tell you when it launches.",
        points: [
          "Cut the döner, fill the bread and pour the ayran by hand.",
          "No forced ads, and it plays without internet.",
          "6 shops, 10 cities and 32 dishes. The game is in Turkish.",
        ],
      },
      de: {
        metaTitle: "Dönerci Ata-Warteliste – lustiges Dönerspiel",
        metaDescription: "Dönerci Ata ist ein lustiges Dönerladen-Spiel auf Türkisch. Döner selbst schneiden, offline spielen, keine Zwangswerbung. Trag dich in die Warteliste ein.",
        title: "Kleiner Laden, großer Schnurrbart.",
        lead: "Dönerci Ata ist ein lustiges Dönerladen-Spiel auf Türkisch. Ata hat eine Bude so groß wie ein Schrank, 60.000₺ Schulden und eine Katze, die für Fleisch arbeitet. Schneide den Döner, roll den Dürüm und mach aus der Bude einen Palast. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald das Spiel startet.",
        points: [
          "Döner schneiden, Brot füllen und Ayran von Hand einschenken.",
          "Keine Zwangswerbung, und es läuft ohne Internet.",
          "6 Läden, 10 Städte und 32 Gerichte. Das Spiel ist auf Türkisch.",
        ],
      },
      tr: {
        metaTitle: "Dönerci Ata bekleme listesi – döner oyunu",
        metaDescription: "Dönerci Ata, döneri senin kestiğin komik bir dönerci oyunu. Zorla reklam yok, internetsiz oynanır. Bekleme listesine katıl, çıktığında haber verelim.",
        title: "Dükkân küçük, bıyık büyük.",
        lead: "Ata'nın dolap kadar bir büfesi, 60.000₺ borcu ve et karşılığı çalışan bir kedisi var. Döneri sen kes, dürümü sen sar, büfeyi saraya çevir. E-posta adresini bırak, çıktığında sana haber verelim.",
        points: [
          "Döneri kendi elinle kes, dürümü sar, ayranı köpürt.",
          "Zorla reklam yok, internetsiz oynanır.",
          "6 dükkân, 10 şehir, 32 çeşit.",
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

// One address per game; the page shows in the visitor's language (see locale.ts).
export const gamePath = (game: GameId) => (game === 'crownx' ? '/crownx-waitlist' : `/waitlist/${game}`);

// Swap the game name into CrownX's copy. Use a function so "$" in names is never read as a pattern.
// Turkish genitive endings follow the last vowel of the name.
const GENITIVE: Record<string, string> = { "Lilly's Grove": '’un', "Lilly's Restaurant": '’ın', 'Dönerci Ata': '’nın', IslandX: '’in', 'CountFit Online': '’ın', CALMPUNK: '’ın' };

function swap<T extends Record<string, unknown>>(obj: T, name: string): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    out[k] = typeof v === 'string' ? v.split('CrownX’in').join(name + (GENITIVE[name] ?? '’in')).split('CrownX').join(name) : Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? x.split('CrownX').join(name) : x)) : v;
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
