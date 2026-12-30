import { GAMES, GAME_ORDER } from './_gamepage/games';
import ContactFormClient, { type Project } from './ContactFormClient';

// Built on the server from the shared game list, so a new game shows up here by itself.
const game = (slug: (typeof GAME_ORDER)[number]): Project => ({ label: GAMES[slug].name, icon: `/games/${slug}/icon.webp` });

const PROJECTS: Project[] = [
  ...GAME_ORDER.filter((s) => GAMES[s].status === 'live').map(game),
  { label: 'CountFit', icon: '/app-icons/countfit.webp' },
  { label: 'Sosyal Trakya', icon: '/app-icons/sosyal-trakya.webp' },
  { label: 'Memori', icon: '/app-icons/memori.webp' },
  ...GAME_ORDER.filter((s) => GAMES[s].status === 'soon').map(game),
];

export default function ContactForm(props: { initialProject?: string; language?: 'en' | 'de' | 'tr' }) {
  return <ContactFormClient {...props} projects={PROJECTS} />;
}
