// Game one-pager content. Feature text only states what the store screenshots show.
export const MAIN_HOST = "https://www.atakancevik.com";
export type SiteId = "atakancevik" | "kurzai" | "cklabs";
export type GameSlug = "crownx" | "tycoonx" | "mafiax" | "countfit-online" | "lillys-grove" | "islandx"
  | "lillys-restaurant" | "donerci-ata" | "calmpunk";

type Cta = { label: string; href?: string; waitlist?: true; primary?: boolean };
type Theme = {
  bg: [string, string, string]; accent: string; accent2: string; title1: string; titleShadow: string;
  ink: string; muted: string; panel: string; line: string; btnInk: string; btnShadow: string;
  sec: [string, string, string]; secInk: string;
};
export type GameData = {
  slug: GameSlug; name: string; route: string; status: "live" | "soon"; lang?: "tr"; // page language, English if left out
  metaTitle: string; description: string; keywords: string[]; ogTitle: string; ogDescription: string;
  /** Says in plain words what it is. Part of the main heading, so search engines and AI tools read more than a name. */
  what: string;
  badge: string; claim: string; lead: string; ctas: Cta[];
  promises: { icon: string; title: string; text: string }[];
  features: { shot: number; kicker: string; title: string; text: string; points: string[] }[];
  shotAlt: string[]; heroBack: number; chars?: boolean;
  /** File name before the number (default "shot"). Change it when pictures are replaced, or caches keep the old ones. */
  shotName?: string;
  finalTitle: string; finalText: string; finalCtas?: Cta[]; finalNote?: { text: string; link: string; href: string };
  socials?: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  os: string; genre: string[]; category?: string; playMode?: string; downloadUrl?: string[]; sameAs?: string[];
  support?: string; iosAppId?: string; theme: Theme;
};

const waitlistCtas = (playTest?: string): Cta[] => [
  { label: "Join the waitlist", waitlist: true, primary: true },
  ...(playTest ? [{ label: "Android closed test", href: playTest }] : []),
];
const finalWaitlist: Cta[] = [{ label: "Join the waitlist", waitlist: true, primary: true }];

const TYCOONX_IOS = "https://apps.apple.com/app/id6755660496";
const TYCOONX_PLAY = "https://play.google.com/store/apps/details?id=com.tyconx.app";
const MAFIAX_IOS = "https://apps.apple.com/us/app/mafia-x-crime-empire-rpg/id6744557816";
const MAFIAX_PLAY = "https://play.google.com/store/apps/details?id=com.ata.mafiax";
const CROWNX_TEST = "https://play.google.com/apps/testing/com.cklabs.crownx";

export const GAMES: Record<GameSlug, GameData> = {
  crownx: {
    slug: "crownx", name: "CrownX", route: "/crownx", status: "soon",
    metaTitle: "CrownX: Medieval Strategy MMO, Build and Claim the Crown",
    description: "CrownX is a free medieval kingdom strategy game. Build your kingdom, raise an army, join a guild and fight for your nation on one shared map. Join the waitlist.",
    keywords: ["CrownX", "medieval strategy game", "kingdom building game", "best mmo strategy game", "multiplayer kingdom game", "castle game android", "guild war game", "CK Labs"],
    ogTitle: "CrownX: Claim the crown",
    ogDescription: "Build your kingdom, raise your army, march with your guild. Sleep easy with Night Watch. Join the CrownX waitlist.",
    what: "Medieval strategy MMO for mobile",
    badge: "Coming soon · Android closed test open", claim: "Claim the crown",
    lead: "CrownX is a free medieval strategy MMO for mobile, now in a closed Android test. Build a kingdom, raise an army and fight for your nation on one shared map. Then sleep, rest and still rule.",
    ctas: waitlistCtas(CROWNX_TEST),
    promises: [
      { icon: "shield", title: "Night Watch", text: "Your walls defend ×2 from midnight to 7 AM while you sleep." },
      { icon: "rest", title: "Free Rest", text: "Going on holiday? Rest your kingdom for 1 to 30 days, free." },
      { icon: "scales", title: "Gems have limits", text: "Gems shorten building and training timers, at most 12 hours a day. They cannot hurry an attack." },
      { icon: "swords", title: "Real players", text: "Every lord on the map is a player. Bandits and warlords are the computer's." },
    ],
    features: [
      { shot: 2, kicker: "Build · Grow · Rule", title: "Build your kingdom", text: "Start with a small village and grow it into a castle town. Farms, mines, barracks and walls all feed one goal: a kingdom strong enough to claim the crown.", points: ["Upgrade buildings and grow your resources", "Village, map, chat and ranks in one tap"] },
      { shot: 3, kicker: "Real-time marches", title: "Lord vs Lord", text: "Armies march across the map in real time. Your target sees you coming, so every attack is a plan, not a click. Win, and raid their vaults.", points: ["Live march timers on every attack", "Win battles to raid enemy vaults"] },
      { shot: 4, kicker: "Spears · Bows · Knights", title: "Raise your army", text: "Train spearmen, archers and knights, form squads and set a defence plan for when you are offline.", points: ["Squads and a defence plan", "Train, review and send from one screen"] },
      { shot: 5, kicker: "Midnight to 7 AM", title: "Sleep easy", text: "Night Watch doubles your wall defence every night from midnight to 7 AM. You can sleep without waking up to a ruined kingdom.", points: ["Walls defend ×2 at night", "Built in for everyone, not a paid shield"] },
      { shot: 6, kicker: "Free rest · 1 to 30 days", title: "Go on holiday", text: "Life comes first. Put your kingdom to rest for 1 to 30 days for free, and your castle is still waiting when you come back.", points: ["Rest for up to 30 days", "Free for every player"] },
      { shot: 7, kicker: "Plan · March · Win", title: "Fair war", text: "Battle plans show the enemy camp, but hidden lines need a scout first. Fair-play rules stop the same lord from being farmed again and again.", points: ["Same lord: attackable once every 12 h", "Badly raided? A shield gives you time"] },
      { shot: 8, kicker: "19 nations · 1 world", title: "Fight for your nation", text: "Pick one of 19 nations and fight on one shared world map. Seasons end in an election, and every region your nation takes gives its lords bonus gold.", points: ["Seasons and crown elections", "Supply your war front to take regions"] },
      { shot: 9, kicker: "Guilds · Chat · Art", title: "More than war", text: "Join a guild, help your friends and fill the guild chest. Chat gets translated between languages. And in the Atelier you can paint, play and sell your art at auction.", points: ["Guild help and guild chests", "Auto-translated chat", "Paint, play, sell at auction"] },
    ],
    shotAlt: ["CrownX: Claim the crown", "Build your kingdom: build, grow, rule", "Lord vs Lord: armies march in real time", "Raise your army: spears, bows, knights", "Sleep easy: walls defend ×2 from midnight to 7 AM", "Go on holiday: free rest for 1 to 30 days", "Fair war: plan, march, win", "Fight for your nation: 19 nations, 1 world", "More than war: guilds, chat, art", "Claim the crown: your kingdom waits"],
    heroBack: 10, chars: true,
    finalTitle: "Your kingdom waits", finalText: "Get one email when CrownX launches. No spam, unsubscribe any time.", finalCtas: finalWaitlist,
    finalNote: { text: "On Android?", link: "Join the closed test on Google Play.", href: CROWNX_TEST },
    faq: [
      { q: "What is CrownX?", a: "CrownX is a free medieval strategy game for mobile. You build a kingdom, raise an army, join a guild and fight other players for your nation on one shared world map." },
      { q: "Is CrownX pay-to-win?", a: "CrownX is free to play. Gems shorten building, research and training timers, at most 12 hours a day. They cannot hurry an attack on another player." },
      { q: "What happens to my kingdom while I sleep?", a: "Night Watch doubles your wall defence from midnight to 7 AM every night." },
      { q: "Can I take a break?", a: "Yes. Free Rest protects your kingdom for 1 to 30 days at no cost." },
      { q: "Are there bots?", a: "Every lord on the map is a player. Bandit camps, warlords and deserters are computer enemies." },
      { q: "How do I play CrownX now?", a: "Android players can join the closed test on Google Play. Everyone else can join the waitlist and get an email when CrownX launches." },
    ],
    os: "Android", genre: ["Strategy", "MMO", "Medieval"], playMode: "MultiPlayer", support: "https://kurzai.com/crownx-support",
    theme: { bg: ["#3a1d12", "#170b08", "#0e0705"], accent: "#f4c75a", accent2: "#e0a02c", title1: "#fff3c4", titleShadow: "#5a2a0c", ink: "#f6ecd6", muted: "#c9b99a", panel: "rgba(36,20,14,.78)", line: "rgba(244,199,90,.28)", btnInk: "#2a1206", btnShadow: "#8a4f12", sec: ["#c8352b", "#8e1c16", "#4f0d0a"], secInk: "#f6ecd6" },
  },

  tycoonx: {
    slug: "tycoonx", name: "TycoonX", route: "/tycoonx", status: "live",
    metaTitle: "TycoonX: Multiplayer Tycoon Game, Be a Tycoon at Anything",
    description: "TycoonX is a free multiplayer tycoon game for iPhone and Android. Farm, make products, trade on one shared market and run a company with other players.",
    keywords: ["TycoonX", "best tycoon game", "best multiplayer tycoon game", "multiplayer company game", "business simulator", "player driven economy", "supply chain game", "tycoon game iphone", "tycoon game android"],
    ogTitle: "TycoonX: Be a tycoon at anything",
    ogDescription: "Farm, mine, write, paint, play. Trade on one shared market and build a company with other players. Free on iPhone and Android.",
    what: "Multiplayer tycoon game for iPhone and Android",
    badge: "Free on iPhone & Android", claim: "Be a tycoon at anything",
    lead: "TycoonX is a free multiplayer tycoon game for iPhone, iPad and Android. Grow crops, turn them into products, trade on one shared market and run a company with other players.",
    ctas: [{ label: "App Store", href: TYCOONX_IOS, primary: true }, { label: "Google Play", href: TYCOONX_PLAY }],
    promises: [
      { icon: "gamepad", title: "Free to play", text: "Download free on iPhone, iPad and Android." },
      { icon: "globe", title: "One shared economy", text: "Players from many countries trade on the same market." },
      { icon: "muted", title: "No forced ads", text: "Play without ads popping up in your face." },
      { icon: "scales", title: "Cash is earned", text: "In-game money, buildings and shares are not sold for real money." },
    ],
    features: [
      { shot: 2, kicker: "Step 1", title: "Grow crops", text: "Plant fields and collect cash. Onions, wheat and more: every harvest is the first link in your supply chain.", points: ["Plant fields, collect cash", "Collect everything in one tap"] },
      { shot: 3, kicker: "Step 2", title: "Make products", text: "Flour, eggs, butter… bake! Turn raw goods into products in your industrial buildings, from the kiln to the bakery.", points: ["Kilns, bakeries and more", "Production runs while you play"] },
      { shot: 4, kicker: "Step 3", title: "Sell on one shared market", text: "Set your own price, take delivery jobs and trade with other players. The game's own buyers keep basic demand going, so your first harvest sells too.", points: ["Delivery map with search and filters", "You set your price"] },
      { shot: 5, kicker: "Hire · Plan · Win", title: "Be the most powerful CEO", text: "Hire other players as COO, chef or manager, leave CEO notes and win city tenders. When the city needs 500 pizzas, beat your rivals to it.", points: ["Company roles for players", "City tenders with deadlines"] },
      { shot: 6, kicker: "Paint · Write · Music", title: "Make art people bid on", text: "Paint, write books and make music. Other players bid on your work in live auctions.", points: ["Art, books and music", "Live auctions"] },
      { shot: 7, kicker: "Chess · Pool · Air hockey", title: "Play with other players", text: "Visit the Gaming Center for chess, pool, air hockey and more, and join skill tournaments.", points: ["Mini games with other players", "Skill tournaments"] },
      { shot: 8, kicker: "Relax at the pier", title: "Go fishing", text: "Take a break at the pier, cast your rod and win fishing cups.", points: ["Fishing with rod upgrades", "Fishing cups to win"] },
      { shot: 9, kicker: "One tap", title: "Chat in your language", text: "Chat with players from every country. One tap translates every message into your language.", points: ["Global chat", "One-tap translation"] },
    ],
    shotAlt: ["TycoonX: Be a tycoon at anything. Farm, mine, write, paint, play", "Grow crops: plant fields, collect cash", "Make products: flour, eggs, butter, bake", "Sell to other players: buy, sell and deliver", "Be the most powerful CEO: hire players, plan, win tenders", "Paint, write, make music: players bid on your work", "Play with other players: chess, pool, air hockey", "Go fishing: relax at the pier, win fishing cups", "Chat in your language: one tap translates every message", "Your empire starts today: free to play, no pay-to-win"],
    heroBack: 10,
    finalTitle: "Your empire starts today", finalText: "Free to download on iPhone, iPad and Android.",
    finalNote: { text: "Buying for your TycoonX account?", link: "Visit the official webshop at tycoonx.shop.", href: "https://tycoonx.shop/" },
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/tycoonxgame/" }, { label: "TikTok", href: "https://www.tiktok.com/@tycoonxgame" },
      { label: "YouTube", href: "https://www.youtube.com/@tycoonxgame" }, { label: "Facebook", href: "https://facebook.com/tycoonxgame" },
      { label: "Reddit", href: "https://www.reddit.com/r/TycoonX/" }, { label: "Discord", href: "https://discord.gg/9hyZXmAW7" },
    ],
    faq: [
      { q: "What is TycoonX?", a: "TycoonX is a free multiplayer tycoon game. You grow crops, make products, trade them on one shared market and run a company with other players. You can also paint, write, make music, fish and play mini games." },
      { q: "Is TycoonX pay-to-win?", a: "You cannot buy in-game money, buildings, goods or company shares with real money. VIP and Diamonds are optional. They add convenience, some extra Energy, a second research project and cosmetics." },
      { q: "Who do I trade with?", a: "With other players and with the game's own buyers, all in one shared economy. Company members, chat partners and bidders are players. Game buyers and citizens keep basic demand going, so you can sell even when few people are online." },
      { q: "Does TycoonX show ads?", a: "There are no forced ads. The only ad is a video you can choose to watch for extra Energy." },
      { q: "Can I chat with players who speak another language?", a: "Yes. One tap translates every chat message into your language." },
      { q: "Where can I download TycoonX?", a: "On the App Store for iPhone and iPad, and on Google Play for Android." },
    ],
    os: "iOS, Android", genre: ["Simulation", "Tycoon", "Strategy"], playMode: "MultiPlayer", downloadUrl: [TYCOONX_IOS, TYCOONX_PLAY],
    sameAs: ["https://www.instagram.com/tycoonxgame/", "https://facebook.com/tycoonxgame", "https://www.youtube.com/@tycoonxgame", "https://www.tiktok.com/@tycoonxgame", "https://www.reddit.com/r/TycoonX/"],
    support: "https://kurzai.com/tyconx-support", iosAppId: "6755660496",
    theme: { bg: ["#1b2747", "#0c1222", "#070b16"], accent: "#7ee03a", accent2: "#3fa80c", title1: "#ffe066", titleShadow: "#1f4a05", ink: "#f2f6ff", muted: "#a9b6d3", panel: "rgba(24,34,60,.85)", line: "rgba(126,224,58,.3)", btnInk: "#0d2300", btnShadow: "#2c6e05", sec: ["#3b82f6", "#1d4ed8", "#11307f"], secInk: "#ffffff" },
  },

  mafiax: {
    slug: "mafiax", name: "MafiaX", route: "/mafia-x", status: "live",
    metaTitle: "MafiaX: Crime Empire RPG, Build Your Mafia Empire",
    description: "MafiaX is a free online mafia strategy RPG for iPhone and Android, for ages 18+. Take on jobs, buy property and rob the City Bank with your Family.",
    keywords: ["MafiaX", "Mafia X", "mafia game iOS", "mafia game Android", "crime RPG iPhone", "online mafia strategy", "gang game", "crime empire RPG", "bank heist game"],
    ogTitle: "MafiaX: Build your empire",
    ogDescription: "Property, family, power. Gear up, rob the City Bank with your Family and rule the city. Free on iPhone and Android, 18+.",
    what: "Online mafia strategy RPG for iPhone and Android",
    badge: "Free on iPhone and Android", claim: "Property · Family · Power",
    lead: "MafiaX is a free online mafia strategy RPG for iPhone, iPad and Android, for players aged 18 and over. Take on jobs, own the city one property at a time and rob the City Bank with your Family.",
    ctas: [{ label: "App Store", href: MAFIAX_IOS, primary: true }, { label: "Google Play", href: MAFIAX_PLAY }],
    promises: [
      { icon: "players", title: "Online world", text: "Rivals, Families and chat in one city." },
      { icon: "diamond", title: "Free to play", text: "Download free. VIP and Diamonds are optional." },
      { icon: "family", title: "Family Bank Heist", text: "Four crew roles, one vault, one shared haul." },
      { icon: "market", title: "Nine countries", text: "Buy cheap, fly and sell where prices are higher." },
    ],
    features: [
      { shot: 2, kicker: "Your empire, your rules", title: "Gear up. Take control.", text: "Fill your inventory with weapons and gear to push your strength and defense higher.", points: ["Upgradeable gear slots", "Strength and defense stats"] },
      { shot: 3, kicker: "Own the city", title: "Build your empire", text: "Own the city one property at a time. Districts light up as your empire spreads across the map.", points: ["City map with districts", "Expand one property at a time"] },
      { shot: 4, kicker: "Property · Income · Power", title: "Buy property, earn income", text: "From a backroom speakeasy to a small shop, every property pays you per hour. Collect and reinvest.", points: ["Hourly income per property", "Collect and buy more"] },
      { shot: 5, kicker: "Strength · Skill · Respect", title: "Train your inner circle", text: "Hit the gym, build strength and skill, and earn the respect your family needs.", points: ["Fitness studio training", "Grow strength, skill and respect"] },
      { shot: 6, kicker: "Every second counts", title: "Claim the masterpiece", text: "Art heists run against the clock. Put the stolen masterpiece back together before time runs out.", points: ["Timed art heists", "Puzzle under pressure"] },
      { shot: 7, kicker: "Hacker · Driller · Crowd Control · Bagman", title: "Rob the City Bank", text: "Join a Family and take a seat in the crew. Each role is a short mini-game that moves the odds and the size of the haul.", points: ["Four crew roles", "The haul goes to the Family"] },
      { shot: 8, kicker: "Live prices", title: "Track every turn", text: "Trade Mafia Coin and Gold on the in-game exchange with price history and live trades. Everything is virtual, no real money is involved.", points: ["In-game exchange", "Price charts and trade feed"] },
      { shot: 10, kicker: "Every move", title: "Rule your empire", text: "Tasks, rankings, Family, newspaper, bank, duels, attacks, prison, airport and boss raids: all in one menu.", points: ["Duels, attacks and boss raids", "Bank, airport, prison and more"] },
    ],
    shotAlt: ["MafiaX: Build your empire. Property, family, power", "Gear up, take control: your empire, your rules", "Build your empire: own the city, one property at a time", "Build your empire: property, income, power", "Train your inner circle: strength, skill, respect", "Claim the masterpiece: every second counts", "Family: rival families and the City Bank", "Track every turn: live prices, real-time momentum", "Own the open road: take your empire further", "Rule your empire: every move, every opportunity"],
    heroBack: 7,
    finalTitle: "Rule your empire", finalText: "Free to download on iPhone, iPad and Android.",
    faq: [
      { q: "What is MafiaX?", a: "MafiaX is a free online mafia strategy RPG for iPhone and Android. You start on the street, take on jobs as short mini-games, train, buy property, trade between nine countries and rob the City Bank together with your Family." },
      { q: "Is MafiaX free?", a: "Yes, MafiaX is free to download and play. Optional purchases are a VIP subscription with time-saving perks and Diamonds, which work as shortcuts: leave prison early, skip a task cooldown, refill health and energy or land a flight early. Optional rewarded ads give free health or energy." },
      { q: "Who can play MafiaX?", a: "MafiaX is for players aged 18 and over." },
      { q: "How does the Family Bank Heist work?", a: "The Family leader sets the ammo and launches the heist. Before that, members take a seat as Hacker, Driller, Crowd Control or Bagman and play a short mini-game. Good runs move the odds and the size of the haul, which goes to the Family treasury." },
      { q: "Where can I download MafiaX?", a: "MafiaX is free on the App Store for iPhone and iPad, and on Google Play for Android." },
    ],
    os: "iOS, Android", genre: ["Strategy", "RPG"], playMode: "MultiPlayer", downloadUrl: [MAFIAX_IOS, MAFIAX_PLAY], support: "https://kurzai.com/mafiax-support", iosAppId: "6744557816",
    theme: { bg: ["#2a0a0a", "#0d0606", "#050303"], accent: "#e3b04b", accent2: "#b8862b", title1: "#fff1c9", titleShadow: "#3d0000", ink: "#f3ece0", muted: "#b9ad99", panel: "rgba(30,14,12,.82)", line: "rgba(227,176,75,.25)", btnInk: "#1a0e00", btnShadow: "#6b4a10", sec: ["#b3261e", "#7a110c", "#3a0503"], secInk: "#ffffff" },
  },

  "countfit-online": {
    slug: "countfit-online", name: "CountFit Online", route: "/countfit-online", status: "soon",
    metaTitle: "CountFit Online: The Fitness App That Feels Like a Game",
    description: "CountFit Online turns workouts into a game: a voice coach for your sets and rests, daily chests, leagues and challenges with friends. Join the waitlist.",
    keywords: ["CountFit Online", "fitness app that feels like a game", "gamified workout app", "rep counter app", "workout tracker with friends", "fitness leaderboard", "voice coach workout", "apple watch workout app"],
    ogTitle: "CountFit Online: Get strong. Have fun.",
    ogDescription: "A voice coach for every set, daily chests, leagues and challenges with friends. Join the waitlist.",
    what: "Fitness app that feels like a game",
    badge: "Coming soon · Join the waitlist", claim: "Get strong. Have fun.",
    lead: "The fitness app that feels like a game. A voice coach leads you through every set and rest, your total weight turns into animals, and you climb leagues with friends from all over the world.",
    ctas: waitlistCtas(),
    promises: [
      { icon: "coach", title: "Smart Coach", text: "Personalised plans built for you." },
      { icon: "chest", title: "Daily chests", text: "Open a chest every day for XP and streak freezes." },
      { icon: "league", title: "Leagues", text: "Beat your friends and climb leagues worldwide." },
      { icon: "watch", title: "Apple Watch & Health", text: "Works with Apple Watch and Apple Health." },
    ],
    features: [
      { shot: 2, kicker: "Train · Win · Level up", title: "Workouts that feel like a game", text: "Your home screen shows today's workout, your streak and your daily chest. One tap starts training.", points: ["Keep your streak alive", "Build a new plan in 60 seconds"] },
      { shot: 3, kicker: "Your coach", title: "A coach that counts you down", text: "The voice announces your set, reps, weight and rest and counts down the last seconds. Log reps and weight per set and see what you lifted last time.", points: ["Voice coach and rest timer", "Every set and rep tracked"] },
      { shot: 4, kicker: "Daily reward", title: "Open a chest every day", text: "Come back every day for a chest with free XP and streak freezes.", points: ["Free XP", "Streak freezes"] },
      { shot: 5, kicker: "Every rep counts", title: "Lift a dog… then a whale!", text: "Your total weight lifted turns into animals and things: a dog, a lion, a car, an elephant, a blue whale.", points: ["Fun weight milestones", "From 32 kg to 150 t"] },
      { shot: 6, kicker: "Leaderboard", title: "Beat your friends. Be #1!", text: "Climb leagues with people worldwide. Compare XP, volume and workouts with friends, your country or the world.", points: ["Bronze to Diamond leagues", "Friends, country and global ranks"] },
      { shot: 7, kicker: "Challenges", title: "Race your friends", text: "Pick a target and see who gets there first. Challenges run for 7, 14 or 30 days.", points: ["7, 14 or 30 days", "Live standings"] },
      { shot: 8, kicker: "Meet the world", title: "Friends from all over the world", text: "Chat, follow people and save their workouts.", points: ["Global chat and feed", "Save other people's workouts"] },
      { shot: 9, kicker: "For coaches", title: "Coach your students", text: "Coaches can send plans, chat with students and see their workouts.", points: ["Send workout plans", "See students' progress"] },
    ],
    shotAlt: ["CountFit: Get strong. Have fun. The fitness app that feels like a game", "Workouts that feel like a game: train, win, level up", "A coach that counts you down: timer, voice, sets and reps", "Open a chest every day: free XP and streak freezes", "Lift a dog, then a whale: your total weight turns into animals", "Beat your friends, be #1: climb leagues with people worldwide", "Lift a whale with friends: team up and finish fun challenges", "Friends from all over the world: chat, follow and save workouts", "Coach your students: send plans, chat and see their workouts", "Ready to level up? All features in one app"],
    heroBack: 10,
    finalTitle: "Ready to level up?", finalText: "Get one email when CountFit Online launches. No spam, unsubscribe any time.", finalCtas: finalWaitlist,
    faq: [
      { q: "What is CountFit Online?", a: "CountFit Online is a fitness app that feels like a game, with a voice coach for your sets and rests, daily chests, leagues, challenges and chat with friends worldwide." },
      { q: "Does it work with Apple Watch?", a: "Yes. CountFit Online works with Apple Watch and Apple Health." },
      { q: "Can coaches use it?", a: "Yes. Coaches can send plans, chat with students and see their workouts." },
      { q: "When can I get it?", a: "Join the waitlist and we will email you when CountFit Online launches." },
    ],
    os: "iOS", genre: ["Health & Fitness"], category: "HealthApplication", support: "https://kurzai.com/countfit-support",
    theme: { bg: ["#16322a", "#0b1512", "#060b09"], accent: "#3ee07a", accent2: "#19b357", title1: "#c6ffd9", titleShadow: "#063d1c", ink: "#f1f6f3", muted: "#a4b8ad", panel: "rgba(18,30,26,.85)", line: "rgba(62,224,122,.28)", btnInk: "#03210f", btnShadow: "#0b6b31", sec: ["#8b5cf6", "#6d28d9", "#3b1286"], secInk: "#ffffff" },
  },

  "lillys-grove": {
    slug: "lillys-grove", name: "Lilly's Grove", route: "/lillys-grove", status: "soon",
    metaTitle: "Lilly's Grove: Cozy Garden Game, Grow Your Dream Garden",
    description: "Lilly's Grove is a cozy garden game. Harvest crops, cuddle pets, cook treats, run your own shop, sail and catch monster fish. Join the waitlist.",
    keywords: ["Lilly's Grove", "cozy garden game", "cozy farming game", "cute farm game", "garden game mobile", "relaxing farm game", "cooking and farming game", "pet game"],
    ogTitle: "Lilly's Grove: Grow your dream garden",
    ogDescription: "Plant, grow, play. Cuddle cute pets, cook yummy treats and explore the magic woods. Join the waitlist.",
    what: "Cozy garden game for mobile",
    badge: "Coming soon · Join the waitlist", claim: "Grow your dream garden",
    lead: "A cozy garden game. Tap to harvest, cuddle four pets, cook pies and jam, and sell them at your own shop. Then set sail, catch a monster fish and explore the magic woods.",
    ctas: waitlistCtas(),
    promises: [
      { icon: "plant", title: "Plant · Grow · Play", text: "Fill your garden beds with crops and flowers." },
      { icon: "pets", title: "Cute pets", text: "A kitty, a puppy, a bunny and a hedgehog to cuddle." },
      { icon: "pie", title: "Cozy cooking", text: "Pies, jam and cake from your own harvest." },
      { icon: "gift", title: "Daily surprises", text: "Trophies and gifts every day." },
    ],
    features: [
      { shot: 2, kicker: "Pick yummy crops", title: "Tap tap, harvest!", text: "Tomatoes, strawberries, sunflowers and more. Tap your beds to harvest and plant again.", points: ["Lots of crops and flowers", "Tap to harvest"] },
      { shot: 3, kicker: "Kitty, puppy, bunny, hedgehog", title: "Cuddle cute pets", text: "Your pets keep you company in the garden. Give them a cuddle whenever you like.", points: ["Four pets to cuddle", "Pets in your garden"] },
      { shot: 4, kicker: "Earn shiny coins", title: "Sell at your own shop", text: "Visitors come to your stall and buy your harvest. Fair prices make happy customers.", points: ["Your own market stall", "Earn coins from visitors"] },
      { shot: 5, kicker: "Pies, jam & cake", title: "Cook yummy treats", text: "Turn your harvest into garden salad, strawberry jam, apple pie, tomato soup, honey cake and more in the garden kitchen.", points: ["Garden kitchen recipes", "Sell treats for more coins"] },
      { shot: 6, kicker: "Sea, woods & more", title: "Set sail for adventure", text: "Leave the garden behind for a while and sail out to sea.", points: ["Boat trips", "New places to explore"] },
      { shot: 7, kicker: "Hold & reel", title: "Catch a monster fish", text: "Hold and reel to catch fish, all the way up to a swordfish monster.", points: ["Hold-and-reel fishing", "Monster fish to catch"] },
      { shot: 8, kicker: "Meet cute animals", title: "Explore the magic woods", text: "Walk the forest path and meet the animals that live in the magic woods.", points: ["Magic woods to explore", "Cute forest animals"] },
      { shot: 9, kicker: "Surprises every day", title: "Win trophies & gifts", text: "Earn trophies like Full Garden and collect prizes and daily gifts.", points: ["Trophies with prizes", "Daily gifts"] },
    ],
    shotAlt: ["Lilly's Grove: Grow your dream garden. Plant, grow, play", "Tap tap, harvest: pick yummy crops", "Cuddle cute pets: kitty, puppy and bunny", "Sell at your own shop: earn shiny coins", "Cook yummy treats: pies, jam and cake", "Set sail for adventure: sea, woods and more", "Catch a monster fish: hold and reel", "Explore the magic woods: meet cute animals", "Win trophies and gifts: surprises every day", "Your garden is waiting: play with Lilly"],
    heroBack: 10,
    finalTitle: "Your garden is waiting", finalText: "Get one email when Lilly's Grove launches. No spam, unsubscribe any time.", finalCtas: finalWaitlist,
    faq: [
      { q: "What is Lilly's Grove?", a: "Lilly's Grove is a cozy garden game where you harvest crops, cuddle pets, cook treats, sell at your own shop, sail, fish and explore the magic woods." },
      { q: "Which pets are there?", a: "A kitty, a puppy, a bunny and a hedgehog live in Lilly's garden." },
      { q: "Can I cook in the game?", a: "Yes. The garden kitchen turns your harvest into salads, jam, pies, soups and cakes." },
      { q: "When can I play?", a: "Join the waitlist and we will email you when Lilly's Grove launches." },
    ],
    os: "iOS, Android", genre: ["Casual", "Simulation"], support: "https://kurzai.com/lillys-grove-support",
    theme: { bg: ["#fff7d9", "#ffeac2", "#fbe0b0"], accent: "#ff8a5b", accent2: "#e8553a", title1: "#ffd166", titleShadow: "#8a4a1c", ink: "#4a3222", muted: "#7a5a43", panel: "rgba(255,255,255,.78)", line: "rgba(138,74,28,.2)", btnInk: "#4a2410", btnShadow: "#b5542a", sec: ["#7cc36b", "#4f9a3f", "#2f6a25"], secInk: "#ffffff" },
  },

  calmpunk: {
    slug: "calmpunk", name: "CALMPUNK", route: "/calmpunk", status: "soon",
    metaTitle: "CALMPUNK: Relaxing Driving and Taxi Game in 2100",
    description: "CALMPUNK is a relaxing driving game set in the year 2100. Let the car drive, work as the last human taxi driver or follow a story. Join the waitlist.",
    keywords: ["CALMPUNK", "relaxing driving game", "taxi driver game", "futuristic taxi game", "calm driving game", "self-driving car game", "night drive game", "endless driving game", "cozy driving game", "story driving game", "CK Labs"],
    ogTitle: "CALMPUNK: The car drives. You breathe.",
    ogDescription: "It is 2100 and you are the last human taxi driver. Pick up a vampire from accounting, follow a story or just drive. Join the waitlist.",
    what: "Calm driving game set in the year 2100",
    badge: "Coming soon · Join the waitlist", claim: "The car drives. You breathe.",
    lead: "A relaxing drive through the year 2100. Let the car do the work, pick up people with a story, or start a shift as the last human taxi driver on the road.",
    ctas: waitlistCtas(),
    promises: [
      { icon: "wheel", title: "It drives itself", text: "Lean back and look out of the window. Touch to join in." },
      { icon: "reset", title: "No game over", text: "Stuck? One tap puts you back on the road." },
      { icon: "music", title: "A radio of its own", text: "Original music on every station." },
      { icon: "star", title: "Free to start", text: "One purchase opens everything. No subscription, no ads." },
    ],
    features: [
      { shot: 6, kicker: "Touch to join in", title: "Let go. It drives.", text: "The car knows the way. Watch the evening light, or steer and speed up yourself. You choose who drives: the car, both of you or only you.", points: ["Let the car drive, share the wheel or drive alone", "One ring for speed, two sides to steer"] },
      { shot: 11, kicker: "Story · Taxi · Just drive", title: "Three ways to spend the night", text: "Pick up people and hear what happened to them. Drive a taxi and earn your tips. Or keep the road to yourself.", points: ["Choose on the first screen", "Change your mind whenever you like"] },
      { shot: 3, kicker: "New: Taxi", title: "The last human taxi driver", text: "It is 2100, every car drives itself, and people pay extra for you. Two of them call, you take one. Maybe a vampire from accounting who has to see the dentist.", points: ["Compare the fare, the distance and the hurry", "Nobody you like? Ask for other calls"] },
      { shot: 12, kicker: "No ride comes twice", title: "They talk. You answer.", text: "Your passengers tell you odd things, ask what you think and want small favours: honk, lights off, other music, no jolts. Drive the way they like and the tip grows.", points: ["New people, new reasons and new talk on every ride", "Stars show how they feel about your driving"] },
      { shot: 13, kicker: "Your taxi", title: "Better seats, better tips", text: "A shift lasts as long as your battery. Spend what you earn on a longer shift, softer seats, a faster meter or a coffee machine.", points: ["Four upgrades with three steps each", "It is game money, never real money"] },
      { shot: 4, kicker: "Story", title: "Somebody is waiting", text: "People stand by the road with a light in their hand. Stop, let them in and listen. Ride by ride they tell you about the Long Night, when all the lights went out.", points: ["Eight people and 25 rides", "Whoever you pass will wait for you again"] },
      { shot: 5, kicker: "14 places in the year 2100", title: "One road across Europe", text: "Old cities with flying traffic, white villages by the sea and forests under the mountains. One road joins them all, and the car has a dry joke for every place.", points: ["Big cities, coasts and mountains", "Famous sights as they look in 2100"] },
      { shot: 14, kicker: "Light and weather", title: "Pick a mood", text: "Blue hour, neon rain, deep night or white silence. Set light and weather in one tap, or let them drift by themselves.", points: ["Nine moods", "Sun, storm, fog and snow by hand"] },
      { shot: 8, kicker: "Far up north", title: "Stay up for the northern lights", text: "Some nights are worth staying awake for. Drive through the snow while the sky turns green above you.", points: ["Real day and night", "Snow, clouds and northern lights"] },
      { shot: 9, kicker: "The car takes them for you", title: "Bring postcards", text: "When you pass a famous sight, the car takes a picture. Your album fills up while you drive, with the people you met and the passengers you drove.", points: ["41 sights to find", "An optional board for taxi money and kilometres"] },
    ],
    shotName: "taxi-shot",
    shotAlt: ["CALMPUNK: The car drives. You breathe.", "The cathedral is finished. Almost: a night drive through the city in 2100", "The last human taxi driver: choose between a vampire in accounting and the last wedding DJ", "Somebody is waiting: stop, and hear their story", "One road across Europe: 14 places in the year 2100", "Let go. It drives. Touch to join in", "Even the airport is open: a neon city gate at night", "Stay up for the northern lights", "Bring postcards: the car takes them for you", "CALMPUNK: no game over, a radio of its own, free to start", "Start screen with three ways to play: Story, Taxi and Just drive", "A vampire in the taxi asks: Am I a difficult passenger? You choose the answer", "Taxi upgrades: bigger battery, softer seats, faster meter, coffee machine", "Pick a mood: blue hour, neon rain, or let it drift"],
    heroBack: 3,
    finalTitle: "Ready when you are", finalText: "Get one email when CALMPUNK launches. No spam, unsubscribe any time.", finalCtas: finalWaitlist,
    faq: [
      { q: "What is CALMPUNK?", a: "CALMPUNK is a relaxing driving game set in the year 2100. The car drives itself along one road across Europe, and you can take the wheel whenever you like." },
      { q: "Do I have to drive?", a: "No. The car drives by default. You can touch to join in, share the wheel with the car or drive completely on your own." },
      { q: "How does the taxi mode work?", a: "Two people call and you choose one. You pick them up, talk, do small favours and get paid at the end, with a bigger tip if they liked the ride. A shift lasts as long as your battery, about 13 minutes at the start." },
      { q: "Is there a story?", a: "Yes, if you want one. In Story mode people wait by the road, get in and tell you about the Long Night. In Just drive the road is all yours." },
      { q: "Is CALMPUNK free?", a: "It is free to start. One single purchase opens everything. There is no subscription and there are no ads." },
      { q: "When can I play?", a: "CALMPUNK is not out yet. It is planned for iPhone, iPad and Android. Join the waitlist and we will email you when it launches." },
    ],
    os: "iOS, Android", genre: ["Driving", "Casual", "Simulation"], playMode: "SinglePlayer", support: "https://kurzai.com",
    theme: { bg: ["#141a52", "#0a0f36", "#060922"], accent: "#7fe9f5", accent2: "#ff9ec4", title1: "#7fe9f5", titleShadow: "#060922", ink: "#f3f5ff", muted: "#bcc4ec", panel: "rgba(24,31,86,.55)", line: "rgba(150,170,255,.24)", btnInk: "#0a0f2e", btnShadow: "transparent", sec: ["#232c74", "#1a215c", "transparent"], secInk: "#ffffff" },
  },
  islandx: {
    slug: "islandx", name: "IslandX", route: "/islandx", status: "soon",
    metaTitle: "IslandX: Chat & Dance Island, Make Friends From Every Country",
    description: "IslandX is a magic island where friends from every country chat, dance and hang out. Chat in any language and pick your look. Join the waitlist.",
    keywords: ["IslandX", "social game", "virtual world", "avatar chat game", "make friends online game", "dance game", "chat translate game", "multiplayer social island"],
    ogTitle: "IslandX: A magic island. Make friends, chat, dance.",
    ogDescription: "Chat in any language, pick your look and dance together with friends from every country. Join the waitlist.",
    what: "Social island game to chat and dance",
    badge: "Coming soon · Join the waitlist", claim: "Make friends · Chat · Dance",
    lead: "A magic island where friends from every country meet. Step into a jazz club, a library lounge or a neon nightclub, chat in any language and dance together.",
    ctas: waitlistCtas(),
    promises: [
      { icon: "translate", title: "Any language", text: "Messages are translated into your language." },
      { icon: "friends", title: "So many characters", text: "Pick your look from a big cast of characters." },
      { icon: "key", title: "Private rooms", text: "Your own room, open only to friends you invite." },
      { icon: "shield", title: "Safe & friendly", text: "Report and block anyone. AI residents are always labelled." },
    ],
    features: [
      { shot: 2, kicker: "Friends from every country", title: "Meet the world", text: "Walk into the Grand Jazz Club and see who is there. Every place has its own crowd, so there is always someone new to meet.", points: ["Rooms with live crowds", "Style, music and gifts on hand"] },
      { shot: 3, kicker: "We translate for you", title: "Chat in any language", text: "Write in your language and read everyone else in yours. Translation is one tap away.", points: ["Tap to translate", "Recent conversations per room"] },
      { shot: 4, kicker: "So many characters", title: "Choose your look", text: "Pick your avatar from a big cast of characters, styles and outfits.", points: ["Many characters", "Styles and outfits"] },
      { shot: 5, kicker: "Glowing dance floors", title: "Dance together", text: "Hit the glowing floor in the Neon Nightclub and dance with everyone in the room.", points: ["Neon Nightclub", "Dance with friends"] },
      { shot: 6, kicker: "Invite your friends", title: "Your own private room", text: "Make a private room and invite only the friends you choose.", points: ["Pick your room", "Invite-only"] },
      { shot: 7, kicker: "Arcades, music, fun", title: "Hang out & play", text: "Play in the Grand Arcade Club, listen to music and just hang out.", points: ["Arcade club", "Music rooms"] },
      { shot: 8, kicker: "Teddies, roses, crowns", title: "Send cute gifts", text: "Make someone's day with teddies, roses, crowns, cakes, hearts and lucky cats.", points: ["Cute gifts", "Reactions with hearts and more"] },
      { shot: 9, kicker: "Solve puzzles, win diamonds", title: "Escape together", text: "Team up in escape rooms like the Fog Maze, find the treasure and win diamonds.", points: ["Co-op escape puzzles", "Win diamonds"] },
    ],
    shotAlt: ["IslandX: A magic island. Make friends, chat, dance", "Meet the world: friends from every country", "Chat in any language: we translate for you", "Choose your look: so many characters", "Dance together: glowing dance floors", "Your own private room: invite your friends", "Hang out and play: arcades, music, fun", "Send cute gifts: teddies, roses, crowns", "Escape together: solve puzzles, win diamonds", "Pick a place: tap an island, jump in"],
    heroBack: 10,
    finalTitle: "Pick a place. Jump in.", finalText: "Get one email when IslandX launches. No spam, unsubscribe any time.", finalCtas: finalWaitlist,
    faq: [
      { q: "What is IslandX?", a: "IslandX is a social game on a magic island where friends from every country chat, dance and hang out in places like a jazz club, a library lounge, a neon nightclub and an arcade." },
      { q: "Can I chat with people who speak another language?", a: "Yes. Messages can be translated into your language." },
      { q: "Is IslandX safe?", a: "You can report anything that feels wrong, block anyone and manage your privacy settings. AI residents are always clearly labelled as AI." },
      { q: "When can I play?", a: "Join the waitlist and we will email you when IslandX launches." },
    ],
    os: "iOS, Android", genre: ["Social", "Casual"], playMode: "MultiPlayer", support: "https://kurzai.com/chatcity-support",
    theme: { bg: ["#3b2a7a", "#1a1440", "#0d0a24"], accent: "#ffb547", accent2: "#ff7a3d", title1: "#fff07a", titleShadow: "#7a2a8a", ink: "#f5f0ff", muted: "#c2b8e6", panel: "rgba(40,30,90,.7)", line: "rgba(255,181,71,.3)", btnInk: "#3a1400", btnShadow: "#a24414", sec: ["#ff4fa3", "#d61f78", "#7a0d42"], secInk: "#ffffff" },
  },

  "lillys-restaurant": {
    slug: "lillys-restaurant", name: "Lilly's Restaurant", route: "/lillys-restaurant", status: "soon",
    metaTitle: "Lilly's Restaurant: Cozy Cooking & Restaurant Game",
    description: "Lilly's Restaurant is a cozy restaurant game. Learn 40+ dishes, serve guests, decorate your room and cuddle four pets. Join the waitlist.",
    keywords: ["Lilly's Restaurant", "cozy restaurant game", "cooking game", "restaurant management game", "cozy cooking game", "restaurant decorating game", "cute restaurant game", "relaxing cooking game no stress"],
    ogTitle: "Lilly's Restaurant: Everyone's welcome. Even the cow.",
    ogDescription: "Cook, serve, decorate and cuddle the cat in your cozy little restaurant. You can't lose a day. Join the waitlist.",
    what: "Cozy restaurant game for mobile",
    badge: "Coming soon · Join the waitlist", claim: "Everyone’s welcome. Even the cow.",
    lead: "Your cozy little restaurant in the town of Mossberry. Take orders, let Bruno cook, carry the plates and cuddle the cat in between. Nobody gets angry and you can't lose a day.",
    ctas: waitlistCtas(),
    promises: [
      { icon: "cook", title: "40+ dishes", text: "From tomato soup to ramen, paella and a macaron tower." },
      { icon: "paint", title: "Your own style", text: "Paint it, move it, love it: tables, walls, floors, the whole house." },
      { icon: "stories", title: "50+ little stories", text: "Funny scenes with a cast you will not forget." },
      { icon: "pets", title: "Four pets", text: "A cat, a puppy, a bunny and a hedgehog. Zero help." },
    ],
    features: [
      { shot: 2, kicker: "40+ dishes to learn", title: "Cook. Serve. Cuddle the cat.", text: "Guests walk in, you take the order, Bruno cooks and you carry the tray. Tap at the golden moment and the dish turns out perfect.", points: ["Stove, stone oven, grill and drinks bar", "Tips, hearts and reviews from your guests"] },
      { shot: 3, kicker: "50+ funny little stories", title: "Meet Herbert. He is dough.", text: "Herbert is a sourdough, and he keeps rising. Little stories like his turn up between the working days, and you choose what Lilly says.", points: ["Stories with answers to pick", "New ones as your restaurant grows"] },
      { shot: 4, kicker: "Paint it, move it, love it", title: "One room. Any mood.", text: "Drag tables and plants wherever you like, change the wallpaper and floor and paint things in your colours. You can try before you buy.", points: ["Move, turn, resize and paint", "Garden, candy or royal: your call"] },
      { shot: 5, kicker: "The whole town texts you", title: "Oma Else found CAPS LOCK.", text: "Your phone fills up with messages from the people of Mossberry. Answer them, make friends and read on in their stories.", points: ["Messages with funny answers", "Friendships that bring presents"] },
      { shot: 6, kicker: "18 views for your restaurant", title: "Paris? Kyoto? Pick a window.", text: "Choose the city your guests see through the windows and the kind of house you cook in, then put your own name over the door.", points: ["Paris, Kyoto, Istanbul, Cologne and more", "Your name on the sign"] },
      { shot: 7, kicker: "Now the house wears it", title: "Oma Else knitted a bit too much.", text: "On cold days the house wears a scarf. Mossberry changes with its people, its weather and its seasons.", points: ["Rain, snow and seasons", "A town with its own humour"] },
      { shot: 8, kicker: "You can't lose a day", title: "Nobody gets angry. Except the parrot.", text: "Guests who wait too long get sleepy, never angry. The clock stops while you decorate or read a menu, so you can take your time.", points: ["No game over", "Time stands still in menus"] },
      { shot: 9, kicker: "Cuddles make guests happy", title: "Four pets. Zero help.", text: "Biscuit the cat, Waffle the puppy, Mochi the bunny and Truffle the hedgehog live in your restaurant. They do nothing useful, and everybody loves them.", points: ["Four pets to bring home", "Cuddles lift the mood"] },
    ],
    shotAlt: ["Lilly's Restaurant: Everyone's welcome. Even the cow. Your cozy little restaurant", "Cook. Serve. Cuddle the cat: 40+ dishes to learn", "Meet Herbert. He is dough: 50+ funny little stories", "One room. Any mood: paint it, move it, love it", "Oma Else found CAPS LOCK: the whole town texts you", "Paris? Kyoto? Pick a window: 18 views for your restaurant", "Oma Else knitted a bit too much: now the house wears it", "Nobody gets angry. Except the parrot: you can't lose a day", "Four pets. Zero help: cuddles make guests happy", "One plate left. It's yours: come in, sit down"],
    heroBack: 10, chars: true,
    finalTitle: "One plate left. It’s yours.", finalText: "Get one email when Lilly's Restaurant opens. No spam, unsubscribe any time.", finalCtas: finalWaitlist,
    finalNote: { text: "Love gardens too?", link: "Meet Lilly in Lilly's Grove.", href: `${MAIN_HOST}/lillys-grove` },
    faq: [
      { q: "What is Lilly's Restaurant?", a: "Lilly's Restaurant is a cozy restaurant game for phones. You take orders, serve guests, learn 40+ dishes, decorate your room and house and get to know the people of Mossberry." },
      { q: "Is it stressful?", a: "No. Guests get sleepy, never angry, the clock stops while you are in a menu or decorating, and you can't lose a day." },
      { q: "Can I decorate the restaurant?", a: "Yes. You can move, turn, resize and paint furniture, change wallpaper and floors, pick one of 18 views for the windows and name your restaurant." },
      { q: "Does it belong to Lilly's Grove?", a: "It is the sister game. Lilly's Grove is about her garden, Lilly's Restaurant about her restaurant." },
      { q: "When can I play?", a: "Join the waitlist and we will email you when Lilly's Restaurant launches." },
    ],
    os: "iOS, Android", genre: ["Casual", "Simulation", "Cooking"], playMode: "SinglePlayer", support: "https://kurzai.com",
    theme: { bg: ["#fff4e4", "#ffe6d3", "#fbd9c4"], accent: "#c93a2c", accent2: "#b9341f", title1: "#ea5f48", titleShadow: "#a32a1d", ink: "#5a3418", muted: "#6b452d", panel: "rgba(255,253,246,.86)", line: "rgba(201,58,44,.24)", btnInk: "#fffaf0", btnShadow: "#8a2215", sec: ["#6b8f47", "#55763a", "#38511f"], secInk: "#ffffff" },
  },

  "donerci-ata": {
    slug: "donerci-ata", name: "Dönerci Ata", route: "/donerci-ata", status: "soon", lang: "tr",
    metaTitle: "Dönerci Ata: Zorla Reklamsız, İnternetsiz Döner Oyunu",
    description: "Dönerci Ata, döneri senin kestiğin komik bir dönerci oyunu. Zorla reklam yok, internetsiz oynanır. 32 çeşit, 6 dükkân, 10 şehir. Listeye katıl.",
    keywords: ["Dönerci Ata", "döner oyunu", "dönerci oyunu", "internetsiz oyun", "zorla reklam olmayan oyun", "restoran oyunu", "yemek yapma oyunu", "Türk yemekleri oyunu", "doner game", "doner restaurant game"],
    ogTitle: "Dönerci Ata: Dükkân küçük, bıyık büyük.",
    ogDescription: "Döneri sen kes, dürümü sen sar, eti kediden koru. Zorla reklam yok, internetsiz oynanır. Bekleme listesine katıl.",
    what: "Komik dönerci oyunu",
    badge: "Çok yakında · Listeye katıl", claim: "Dükkân küçük, bıyık büyük.",
    lead: "Ata'nın hayali bir dönerci dükkânıydı. Kimse inanmadı. Şimdi dolap kadar bir büfesi, 60.000₺ borcu ve et karşılığı çalışan bir kedisi var. Gerisi sende.",
    ctas: [{ label: "Bekleme listesine katıl", waitlist: true, primary: true }],
    promises: [
      { icon: "noads", title: "Zorla reklam yok", text: "Bonus videosu sadece sen istersen açılır." },
      { icon: "offline", title: "İnternetsiz oynanır", text: "Metroda, köyde, uçakta. İnternet çekmese de döner döner." },
      { icon: "calm", title: "Batsan da bitmez", text: "Oyun hiç bitmez. En kötü anneni ararsın." },
      { icon: "city", title: "10 şehir", text: "İstanbul'dan Adana'ya, Bursa'dan Kapadokya'ya." },
    ],
    features: [
      { shot: 3, kicker: "Bıçağın adı Hayriye", title: "Döner döner, sen kesersin.", text: "Döneri kendi elinle kes, dürümü doldur, sar, paketle. Çok hızlı kesersen altı çiğ kalır, Ata da hemen uyarır.", points: ["Ateşi sen ayarla, eti sen kızart", "Malzemeyi ve sosu istediğin kadar koy"] },
      { shot: 4, kicker: "Denize sıfır dükkân", title: "Ayranı biraz fazla kaçırdık.", text: "Ayranı köpürte köpürte doldur. Fazla kaçırırsan dükkânı ayran basar, bizden söylemesi.", points: ["Ayran elle doldurulur", "Tam 32 çeşit: Adana, İskender, künefe, şalgam"] },
      { shot: 8, kicker: "(Ne eti?)", title: "Eti yine kedi çaldı.", text: "Tombik dükkânın kedisi. Et karşılığı çalışır, eti çalar, sonra \"Ne eti?\" diye bakar. Gözün üstünde olsun.", points: ["Tombik'i sev, eti koru", "Hırsız Tahsin de kasanın peşinde"] },
      { shot: 6, kicker: "Atletini giy!", title: "Annen soruyor: Hayriye kim?", text: "Annen en olmadık anda mesaj atar. Metin Enişte yeni iş fikriyle gelir, rakip Ferit karşıdan içeride güneş gözlüğüyle bakar.", points: ["Dükkânın yaklaşık 165 gününe yayılan hikâye", "Telefonda komik mesajlar"] },
      { shot: 7, kicker: "Herkesin bir derdi var", title: "Uzaylı da aç, sultan da.", text: "Nermin Teyze'den Sultan 2. Recai'ye, kaçan gelinden uzaylı Zxqr Amca'ya kadar herkesin bir derdi, bir de siparişi var.", points: ["32 farklı müşteri", "Her birinin kendi huyu ve hikâyesi"] },
      { shot: 9, kicker: "Diyet pazartesi", title: "Adana’da şalgam, Bursa’da İskender.", text: "Dükkânı başka şehre taşı. Her şehir başka bir şey ister: Adana şalgam, Bursa İskender.", points: ["İstanbul, Ankara, Adana, Bursa, Kapadokya ve dahası", "Her şehrin kendi manzarası"] },
      { shot: 5, kicker: "Burada da çekmiyor", title: "İnternet çekmese de döner döner.", text: "Dükkân internetsiz de açık. Sadece satın alımlar, bonus videoları ve Esnaf Odası internet ister.", points: ["Yolda, köyde, uçakta oyna", "Sabahları süre yok, çayını iç"] },
      { shot: 10, kicker: "6 dükkân · 10 şehir · 50 seviye", title: "Bugün dolap, yarın saray.", text: "Kutu büfeden Döner Sarayı'na altı dükkân. Personel al, salonu döşe, borcu kapat ve dükkânını adım adım büyüt.", points: ["Dekor, personel ve albüm", "Büfeden saraya 6 dükkân"] },
    ],
    shotAlt: ["Dönerci Ata: Dükkân küçük, bıyık büyük. Zorla reklam yok, internetsiz oynanır", "Zorla reklam yok: televizyon sen istersen açılır", "Döner döner, sen kesersin", "Ayranı biraz fazla kaçırdık", "İnternet çekmese de döner döner", "Annen soruyor: Hayriye kim?", "Uzaylı da aç, sultan da", "Eti yine kedi çaldı", "Adana'da şalgam, Bursa'da İskender", "Bugün dolap, yarın saray: 6 dükkân, 10 şehir, 50 seviye"],
    heroBack: 10, chars: true,
    finalTitle: "Gel, çay koyduk.", finalText: "Dönerci Ata çıktığında tek bir e-posta atarız. Spam yok, istediğin an listeden çıkarsın.",
    finalCtas: [{ label: "Bekleme listesine katıl", waitlist: true, primary: true }],
    faq: [
      { q: "Dönerci Ata nedir?", a: "Dönerci Ata, telefonda oynanan komik bir dönerci oyunu. Döneri kendin kesersin, dürümü sararsın, müşterilere bakarsın ve dolap kadar büfeyi Döner Sarayı'na kadar büyütürsün." },
      { q: "Oyunda zorla reklam var mı?", a: "Hayır. Bonus videosu sadece sen istersen açılır." },
      { q: "İnternetsiz oynanır mı?", a: "Evet. Sadece satın alımlar, bonus videoları ve Esnaf Odası internet ister." },
      { q: "Para harcamadan ilerleyebilir miyim?", a: "Evet. İsteğe bağlı satın alımlar var, ama bütün yemeklere, dükkânlara ve şehirlere para harcamadan ulaşabilirsin." },
      { q: "Oyun hangi dilde?", a: "Dönerci Ata Türkçe bir oyun." },
      { q: "Ne zaman oynayabilirim?", a: "Bekleme listesine katıl, oyun çıktığında sana e-posta atalım." },
    ],
    os: "iOS, Android", genre: ["Casual", "Simulation", "Comedy"], playMode: "SinglePlayer", support: "https://kurzai.com/donerci-ata-support",
    theme: { bg: ["#ffe2a0", "#fbcf78", "#f4bd5c"], accent: "#b3200f", accent2: "#a61c0e", title1: "#dd3a26", titleShadow: "#4a2314", ink: "#4a2314", muted: "#54321f", panel: "rgba(255,248,234,.9)", line: "rgba(74,35,20,.32)", btnInk: "#fff8ea", btnShadow: "#4a2314", sec: ["#1f8f8b", "#157270", "#0b4a49"], secInk: "#ffffff" },
  },
};

export const GAME_ORDER: GameSlug[] = ["crownx", "tycoonx", "mafiax", "countfit-online", "lillys-grove", "lillys-restaurant", "donerci-ata", "islandx", "calmpunk"];
