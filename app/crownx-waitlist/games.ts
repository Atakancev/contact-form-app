import { COPY, MAIL, PAGES, PLAY_CLOSED_TEST_URL, WaitlistLocale } from './copy';

export type GameId = 'crownx' | 'countfit-online' | 'lillys-grove' | 'islandx' | 'lillys-restaurant' | 'donerci-ata' | 'calmpunk' | 'comfort-break' | 'rakunido' | 'trade-road' | 'warx' | 'isas-bakery';
export const OTHER_GAMES = ['countfit-online', 'lillys-grove', 'islandx', 'lillys-restaurant', 'donerci-ata', 'calmpunk', 'comfort-break', 'rakunido', 'trade-road', 'warx', 'isas-bakery'] as const;

type GameText = { metaTitle: string; metaDescription: string; title: string; lead: string; points: string[] };

type Game = {
  name: string;
  names?: Partial<Record<WaitlistLocale, string>>; // when the game has another name in that language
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
        metaDescription: 'CountFit Online turns workouts into a game: a voice coach for your sets and rests, daily chests, leagues and challenges with friends worldwide. Join the waitlist.',
        title: 'Get strong. Have fun.',
        lead: 'CountFit Online is the fitness app that feels like a game. A voice coach leads you through every set and rest, your total weight turns into animals, and you climb leagues with friends from all over the world. Leave your email and we will tell you when it launches.',
        points: [
          'Voice coach with a timer for every set and rest.',
          'Open a chest every day for XP and streak freezes.',
          'Leagues, team challenges and chat with friends worldwide.',
        ],
      },
      de: {
        metaTitle: 'CountFit Online-Warteliste – Fitness wie ein Spiel',
        metaDescription: 'CountFit Online macht Training zum Spiel: ein Sprach-Coach für Sätze und Pausen, tägliche Truhen, Ligen und Challenges mit Freunden weltweit. Trag dich ein.',
        title: 'Werde stark. Hab Spaß.',
        lead: 'CountFit Online ist die Fitness-App, die sich wie ein Spiel anfühlt. Ein Sprach-Coach führt dich durch jeden Satz und jede Pause, dein Gesamtgewicht wird zu Tieren, und du steigst mit Freunden aus aller Welt in Ligen auf. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald die App startet.',
        points: [
          'Sprach-Coach mit Timer für jeden Satz und jede Pause.',
          'Jeden Tag eine Truhe mit XP und Streak-Freezes öffnen.',
          'Ligen, Team-Challenges und Chat mit Freunden weltweit.',
        ],
      },
      tr: {
        metaTitle: 'CountFit Online bekleme listesi – oyun gibi fitness',
        metaDescription: 'CountFit Online antrenmanı oyuna çeviriyor: set ve dinlenmelerde yanında olan sesli koç, günlük sandıklar, ligler ve dünyanın her yerinden arkadaşlarla görevler. Bekleme listesine katıl.',
        title: 'Güçlen. Eğlen.',
        lead: 'CountFit Online oyun gibi hissettiren bir fitness uygulaması. Sesli koç her sette ve molada seni yönlendirir, kaldırdığın toplam ağırlık hayvanlara dönüşür ve dünyanın her yerinden arkadaşlarınla liglerde yükselirsin. E-posta adresini bırak, çıktığında sana haber verelim.',
        points: [
          'Her set ve mola için zamanlayıcılı sesli koç.',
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
        lead: "Lilly's Grove is a cozy garden game. Tap to harvest, cuddle four pets, cook pies and jam, and sell them at your own shop. Then set sail, catch a monster fish and explore the magic woods. Leave your email and we will tell you when it launches.",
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
        metaTitle: 'CALMPUNK waitlist – relaxing driving game in 2100',
        metaDescription: 'CALMPUNK is a relaxing driving game set in the year 2100. Let the car drive, or work as the last human taxi driver. Join the waitlist for launch news.',
        title: 'The car drives. You breathe.',
        lead: 'CALMPUNK is a calm night drive through the year 2100. The car drives itself, and you take over whenever you like. Leave your email and we will tell you when it launches.',
        points: [
          'One road across Europe, from neon cities to northern lights.',
          'New: work as the last human taxi driver. No ride comes twice.',
          'Pick people up and hear their story, or just drive. No game over.',
        ],
      },
      de: {
        metaTitle: 'CALMPUNK-Warteliste – ruhiges Fahrspiel im Jahr 2100',
        metaDescription: 'CALMPUNK ist ein ruhiges Fahrspiel im Jahr 2100. Lass das Auto fahren oder arbeite als letzter Mensch am Taxisteuer. Trag dich in die Warteliste ein.',
        title: 'Das Auto fährt. Du atmest durch.',
        lead: 'CALMPUNK ist eine ruhige Nachtfahrt durch das Jahr 2100. Das Auto fährt von selbst, und du übernimmst, wann du willst. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald das Spiel startet.',
        points: [
          'Eine Straße quer durch Europa, von Neonstädten bis zu Nordlichtern.',
          'Neu: Fahr Taxi als letzter Mensch am Steuer. Keine Fahrt kommt zweimal.',
          'Nimm Leute mit und hör ihre Geschichte, oder fahr einfach. Kein Game over.',
        ],
      },
      tr: {
        metaTitle: 'CALMPUNK bekleme listesi – 2100’de sakin sürüş oyunu',
        metaDescription: 'CALMPUNK, 2100 yılında geçen sakin bir sürüş oyunu. Araba kendi gitsin ya da son insan taksi şoförü sen ol. Bekleme listesine katıl.',
        title: 'Araba kendi gider. Sen nefes al.',
        lead: 'CALMPUNK, 2100 yılında geçen sakin bir gece yolculuğu. Araba kendi kendine gider, sen istediğin zaman direksiyona geçersin. E-posta adresini bırak, çıktığında sana haber verelim.',
        points: [
          'Neon ışıklı şehirlerden kuzey ışıklarına, Avrupa’yı aşan tek bir yol.',
          'Yeni: Son insan taksi şoförü sen ol. Hiçbir yolculuk iki kez gelmez.',
          'Yoldakileri al ve hikâyelerini dinle ya da sadece sür. Kaybetmek yok.',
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
        metaDescription: "Dönerci Ata is a funny döner restaurant game. Cut the döner yourself, plays offline, no forced ads. Join the waitlist to hear when it launches.",
        title: "Tiny shop, huge moustache.",
        lead: "Dönerci Ata is a funny döner restaurant game. Ata has a kiosk the size of a cupboard, a 60,000₺ loan and a cat who works for meat. Cut the döner, roll the dürüm and grow the kiosk into a palace. Leave your email and we will tell you when it launches.",
        points: [
          "Cut the döner, fill the bread and pour the ayran by hand.",
          "No forced ads, and it plays without internet.",
          "6 shops, 10 cities and 32 dishes.",
        ],
      },
      de: {
        metaTitle: "Dönerci Ata-Warteliste – lustiges Dönerspiel",
        metaDescription: "Dönerci Ata ist ein lustiges Dönerladen-Spiel. Döner selbst schneiden, offline spielen, keine Zwangswerbung. Trag dich in die Warteliste ein.",
        title: "Kleiner Laden, großer Schnurrbart.",
        lead: "Dönerci Ata ist ein lustiges Dönerladen-Spiel. Ata hat eine Bude so groß wie ein Schrank, 60.000₺ Schulden und eine Katze, die für Fleisch arbeitet. Schneide den Döner, roll den Dürüm und mach aus der Bude einen Palast. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald das Spiel startet.",
        points: [
          "Döner schneiden, Brot füllen und Ayran von Hand einschenken.",
          "Keine Zwangswerbung, und es läuft ohne Internet.",
          "6 Läden, 10 Städte und 32 Gerichte.",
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
  'comfort-break': {
    name: 'Comfort Break',
    names: { de: 'Pinkelpause', tr: 'İhtiyaç Molası' },
    icon: '/waitlist-icons/comfort-break.png',
    text: {
      en: {
        metaTitle: 'Comfort Break waitlist – funny motorway tycoon game',
        metaDescription: 'Comfort Break is a funny tycoon game: turn one portable loo and a goose in a tie into proper motorway services. Join the waitlist for launch news.',
        title: 'He bought a hotel. He got a loo.',
        lead: 'Ata bought a five-star hotel with sea view online. What arrived was one portable loo by the motorway, a puddle and a goose in a tie who believes it runs the place. Leave your email and we will tell you when Comfort Break opens its door.',
        points: [
          'Build a tea garden, shop, petrol station, motel and even a Goose Office.',
          'Set prices, pick builders and see exactly why somebody drove past.',
          'Plays offline, with no account and no forced ads.',
        ],
      },
      de: {
        metaTitle: 'Pinkelpause-Warteliste – das lustige Rasthof-Spiel',
        metaDescription: 'Pinkelpause ist ein lustiges Aufbauspiel: Mach aus einem Klohäuschen und einer Gans mit Krawatte eine richtige Raststätte. Trag dich in die Warteliste ein.',
        title: 'Hotel gekauft. Klo bekommen.',
        lead: 'Ata hat im Internet ein Fünf-Sterne-Hotel mit Meerblick gekauft. Geliefert wurden ein Klohäuschen an der Autobahn, eine Pfütze und eine Gans mit Krawatte, die sich für den Chef hält. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald Pinkelpause die Tür aufmacht.',
        points: [
          'Bau Teegarten, Kiosk, Tankstelle, Motel und sogar ein Gänsebüro.',
          'Leg die Preise fest, such dir Handwerker aus und sieh, warum jemand vorbeigefahren ist.',
          'Läuft ohne Internet, ohne Konto und ohne Zwangswerbung.',
        ],
      },
      tr: {
        metaTitle: 'İhtiyaç Molası bekleme listesi – komik tesis oyunu',
        metaDescription: 'İhtiyaç Molası komik bir işletme oyunu: tek kabinden, bir de kravatlı kazdan koca bir dinlenme tesisi kur. Bekleme listesine katıl, çıkınca haber verelim.',
        title: 'Otel aldı. Tuvalet geldi.',
        lead: 'Ata internetten deniz manzaralı, beş yıldızlı otel aldı. Gelen: otoyol kenarında tek kişilik bir kabin, bir su birikintisi, bir de kendini müdür sanan kravatlı bir kaz. E-posta adresini bırak, kapı açılınca sana haber verelim.',
        points: [
          'Çay bahçesi, bakkal, benzinlik, motel, hatta Kaz Müdürlüğü kur.',
          'Fiyatı sen koy, ustayı sen seç, kimin neden geçip gittiğini gör.',
          'İnternetsiz oynanır. Hesap yok, araya giren reklam yok.',
        ],
      },
    },
  },
  rakunido: {
    name: 'Rakunido',
    icon: '/waitlist-icons/rakunido.png',
    text: {
      en: {
        metaTitle: 'Rakunido waitlist – the household app with a raccoon',
        metaDescription: 'Rakunido puts chores, shopping and shared costs in one place, with a raccoon under the sink. It starts in German. Join the waitlist for launch news.',
        title: 'Your flatmate is a raccoon.',
        lead: 'Waschbert lives under the sink and keeps an eye on things: who takes the bins out, what is missing from the fridge and who still gets money. Leave your email and we will tell you when Rakunido launches. The app starts in German.',
        points: [
          'Chores, one shopping list for everybody and shared costs in one place.',
          'For flatshares, couples, families or just you.',
          'No ads. What you keep under “Nur ich” (only me) stays private.',
        ],
      },
      de: {
        metaTitle: 'Rakunido-Warteliste – die Haushalts-App mit Waschbär',
        metaDescription: 'Rakunido bringt Putzplan, Einkauf und geteilte Kosten an einen Ort, mit einem Waschbären unter der Spüle. Trag dich in die Warteliste ein.',
        title: 'Dein Mitbewohner ist ein Waschbär.',
        lead: 'Waschbert wohnt unter der Spüle und passt auf: Wer bringt den Müll raus? Was fehlt im Kühlschrank? Wer bekommt noch Geld? Lass deine E-Mail-Adresse da. Wir sagen dir Bescheid, sobald er bei dir einziehen kann.',
        points: [
          'Putzplan, eine Einkaufsliste für alle und geteilte Kosten an einem Ort.',
          'Für WG, Paar, Familie oder nur für dich.',
          'Keine Werbung. Und „Nur ich“ bleibt privat.',
        ],
      },
      tr: {
        metaTitle: 'Rakunido bekleme listesi – rakunlu ev işleri uygulaması',
        metaDescription: 'Rakunido ev işlerini, alışverişi ve ortak masrafları tek yerde toplar; lavabonun altında bir de rakun yaşar. Bekleme listesine katıl, çıkınca haber verelim.',
        title: 'Ev arkadaşın bir rakun.',
        lead: 'Waschbert lavabonun altında yaşar ve her şeye göz kulak olur: Çöpü kim atacak? Dolapta ne eksik? Kimin kime borcu var? E-posta adresini bırak, Rakunido çıkınca sana haber verelim. Uygulama önce Almanca çıkacak.',
        points: [
          'Ev işleri, ortak alışveriş listesi ve ortak masraflar tek yerde.',
          'Ev arkadaşları, çiftler, aileler ya da yalnız yaşayanlar için.',
          'Reklam yok. “Nur ich” (yalnızca ben) bölümünü senden başka kimse görmez.',
        ],
      },
    },
  },
  'trade-road': {
    name: 'Trade Road Online',
    icon: '/waitlist-icons/trade-road.png',
    text: {
      en: {
        metaTitle: 'Trade Road Online waitlist – fantasy RPG with a camel',
        metaDescription: 'Trade Road Online is a fantasy RPG for phones: fight monsters, haul goods or rob caravans dressed as a cactus. Join the waitlist for launch news.',
        title: 'Fantasy RPG. Camel in charge.',
        lead: 'Sami the camel runs the caravan, mostly from a deckchair. You fight, haul and occasionally pretend to be a cactus. Leave your email and we will tell you when Trade Road Online sets off.',
        points: [
          'Fight with sword, spear or bow, and hunt giant bosses together.',
          'Carry goods as a trader, or rob other players as a thief.',
          'Close the app and your hero hunts on for up to an hour, for free.',
        ],
      },
      de: {
        metaTitle: 'Trade Road Online: Warteliste zum Fantasy-Rollenspiel',
        metaDescription: 'Trade Road Online ist ein Fantasy-Rollenspiel fürs Handy: Monster jagen, Waren schleppen oder als Kaktus verkleidet Karawanen überfallen. Zur Warteliste.',
        title: 'Fantasy-Rollenspiel. Chef ist ein Kamel.',
        lead: 'Sami, das Kamel, leitet die Karawane, meistens vom Liegestuhl aus. Du kämpfst, schleppst und tust ab und zu so, als wärst du ein Kaktus. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald es losgeht. Das Spiel gibt es auf Englisch und Türkisch.',
        points: [
          'Kämpf mit Schwert, Speer oder Bogen und jag riesige Bosse gemeinsam mit anderen.',
          'Bring als Händler Waren ans Ziel oder überfall als Dieb andere Spieler.',
          'App zu? Dein Held jagt bis zu einer Stunde kostenlos weiter.',
        ],
      },
      tr: {
        metaTitle: 'Trade Road Online bekleme listesi – patronu deve olan RPG',
        metaDescription: 'Trade Road Online telefon için fantastik bir RPG: canavar avla, mal taşı ya da kaktüs kılığında kervan soy. Bekleme listesine katıl, çıkınca haber verelim.',
        title: 'Fantastik RPG. Patron deve.',
        lead: 'Kervanı deve Sami yönetiyor, çoğunlukla şezlongdan. Sen dövüşüyor, yük taşıyor, arada bir de kaktüs taklidi yapıyorsun. E-posta adresini bırak, kervan yola çıkınca sana haber verelim.',
        points: [
          'Kılıç, mızrak ya da yayla dövüş; dev canavarları başkalarıyla birlikte avla.',
          'Tüccar olup mal taşı ya da hırsız olup diğer oyuncuları soy.',
          'Uygulamayı kapat, kahramanın bir saate kadar ücretsiz avlanmaya devam etsin.',
        ],
      },
    },
  },
  warx: {
    name: 'WarX',
    icon: '/waitlist-icons/warx.png',
    text: {
      en: {
        metaTitle: 'WarX waitlist – world conquest strategy game',
        metaDescription: 'WarX is an online war strategy game for phones: build a base, train an army and take cities for your country on one shared world map. Join the waitlist.',
        title: 'Geography exam. Now with tanks.',
        lead: 'Build a base, train an army and take the next city for your country, on one world map that everybody shares. Ten minutes a day are enough, so it fits into a lunch break. Leave your email and we will tell you when WarX launches.',
        points: [
          '193 countries, more than 4,200 cities and one map for everyone.',
          'Your base can never be destroyed. Go ahead, sleep.',
          'Infantry, tanks, drones and artillery. The tanks hate mountains.',
        ],
      },
      de: {
        metaTitle: 'WarX: Warteliste zum Strategiespiel auf der Weltkarte',
        metaDescription: 'WarX ist ein Online-Strategiespiel fürs Handy: Basis bauen, Armee ausbilden und Städte für dein Land erobern, auf einer gemeinsamen Weltkarte. Zur Warteliste.',
        title: 'Erdkunde-Klausur. Jetzt mit Panzern.',
        lead: 'Bau eine Basis, bilde eine Armee aus und erobere die nächste Stadt für dein Land, auf einer Weltkarte, die sich alle teilen. Zehn Minuten am Tag reichen, das passt in jede Mittagspause. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald WarX startet. Das Spiel ist auf Englisch.',
        points: [
          '193 Länder, über 4.200 Städte und eine Karte für alle.',
          'Deine Basis kann niemand zerstören. Schlaf ruhig.',
          'Infanterie, Panzer, Drohnen und Artillerie. Die Panzer hassen Berge.',
        ],
      },
      tr: {
        metaTitle: 'WarX bekleme listesi – dünya haritasında strateji oyunu',
        metaDescription: 'WarX telefon için online bir savaş ve strateji oyunu: üs kur, ordu eğit, herkesin paylaştığı dünya haritasında ülken için şehir al. Bekleme listesine katıl.',
        title: 'Coğrafya sınavı. Bu sefer tanklı.',
        lead: 'Üssünü kur, ordunu eğit ve herkesin paylaştığı tek bir dünya haritasında ülken için sıradaki şehri al. Günde on dakika yetiyor, yani öğle arasına sığıyor. E-posta adresini bırak, WarX çıkınca sana haber verelim. Oyunun dili İngilizce.',
        points: [
          '193 ülke, 4.200’den fazla şehir ve herkes için tek harita.',
          'Üssünü kimse yok edemez. Rahat uyu.',
          'Piyade, tank, dron ve topçu. Tanklar dağlardan nefret ediyor.',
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
  "isas-bakery": {
    name: "Isa's Bakery",
    icon: "/waitlist-icons/isas-bakery.png",
    text: {"en": {"metaTitle": "Isa's Bakery waitlist – funny, cozy bakery game", "metaDescription": "Isa's Bakery is a funny, cozy bakery simulator for iPhone and Android. Knead and bake by hand, watch the pigeon. Join the waitlist for launch news.", "title": "Nine years of law school. Now pretzels.", "lead": "Isa passed her law exams, hated every file and opened a bakery in her dad's garage. You bake everything with your own finger, and a pigeon in a bow tie takes what you don't guard. Leave your email and we will tell you when the oven is hot.", "points": ["33 things to bake by hand, from a plain roll to a Black Forest cake.", "Five bakeries, from Dad's garage to the Bread Palace.", "Plays without internet, no registration and nothing ends the game."]}, "de": {"metaTitle": "Isa's Bakery: Warteliste zum lustigen Bäckerei-Spiel", "metaDescription": "Isa's Bakery ist ein lustiger, gemütlicher Bäckerei-Simulator fürs Handy. Von Hand kneten, backen und die Taube im Blick behalten. Zur Warteliste.", "title": "Neun Jahre Jura. Jetzt Brezeln.", "lead": "Isa hat ihr Examen bestanden, jede Akte gehasst und in Papas Garage eine Bäckerei aufgemacht. Verbrannten Brezeln liest sie jetzt Paragrafen vor. Geknetet, gefüllt und gebacken wird mit deinem Finger. Hinterlass deine E-Mail-Adresse und wir sagen dir Bescheid, sobald der Ofen heiß ist.", "points": ["33 Backwaren von Hand, vom Brötchen bis zur Schwarzwälder Kirschtorte.", "Fünf Bäckereien, von Papas Garage bis zum Brotpalast.", "Läuft ohne Internet und Anmeldung. Verlieren kannst du höchstens eine Brezel, an Gerald, die Taube."]}, "tr": {"metaTitle": "Isa's Bakery bekleme listesi – komik fırın oyunu", "metaDescription": "Isa's Bakery komik ve sıcacık bir fırın simülasyonu. Hamuru elinle yoğur, pişir, papyonlu güvercine göz kulak ol. Bekleme listesine katıl, çıkınca yazalım.", "title": "Dokuz yıl hukuk. Şimdi fırıncı.", "lead": "Isa hukuk fakültesini bitirdi, dosyalardan nefret etti ve babasının garajında fırın açtı. Şimdi yanan pretzele kanun maddesi okuyor. Haklı da, ama pretzel yanık. E-posta adresini bırak, fırın ısınınca sana haber verelim. Oyun İngilizce ve Almanca.", "points": ["Sade ekmekten çikolatalı vişneli pastaya, elinle yaptığın 33 çeşit.", "Babanın garajından Ekmek Sarayı’na beş fırın.", "İnternetsiz oynanır, üyelik istemez. Kaybetmek yok, güvercine kaptırmak var."]}},
  },
};

export const isGame = (v: unknown): v is GameId => typeof v === 'string' && v in GAMES;
export const toGame = (v: unknown): GameId => (isGame(v) ? v : 'crownx');

// One address per game; the page shows in the visitor's language (see locale.ts).
export const gamePath = (game: GameId) => (game === 'crownx' ? '/crownx-waitlist' : `/waitlist/${game}`);

// Swap the game name into CrownX's copy. Use a function so "$" in names is never read as a pattern.
// Turkish genitive endings follow the last vowel of the name.
const GENITIVE: Record<string, string> = { "Isa's Bakery": "’nin", "Lilly's Grove": '’un', "Lilly's Restaurant": '’ın', 'Dönerci Ata': '’nın', IslandX: '’in', 'CountFit Online': '’ın', CALMPUNK: '’ın', Rakunido: '’nun', 'Trade Road Online': '’ın', WarX: '’in', 'İhtiyaç Molası': '’nın' };

export const nameFor = (game: GameId, locale: WaitlistLocale) => GAMES[game].names?.[locale] ?? GAMES[game].name;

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
  const name = nameFor(game, locale);
  return { ...swap(base, name), ...GAMES[game].text![locale], eyebrow: `${name} · ${base.eyebrow.split('·')[1].trim()}` };
}

export const mailFor = (game: GameId, locale: WaitlistLocale) =>
  game === 'crownx' ? MAIL[locale] : swap(MAIL[locale], nameFor(game, locale));

export const pagesFor = (game: GameId, locale: WaitlistLocale) =>
  game === 'crownx' ? PAGES[locale] : swap(PAGES[locale], nameFor(game, locale));
