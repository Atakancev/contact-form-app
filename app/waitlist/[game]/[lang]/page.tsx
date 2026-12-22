import { notFound } from 'next/navigation';
import WaitlistPage, { waitlistMetadata } from '../../../crownx-waitlist/WaitlistPage';
import { OTHER_GAMES, GameId } from '../../../crownx-waitlist/games';
import { WaitlistLocale } from '../../../crownx-waitlist/copy';

export const dynamicParams = false;
export const generateStaticParams = () => OTHER_GAMES.flatMap((game) => ['de', 'tr'].map((lang) => ({ game, lang })));

type Props = { params: Promise<{ game: string; lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { game, lang } = await params;
  return waitlistMetadata(lang as WaitlistLocale, game as GameId);
}

export default async function GameWaitlistLang({ params }: Props) {
  const { game, lang } = await params;
  if (!(OTHER_GAMES as readonly string[]).includes(game) || !['de', 'tr'].includes(lang)) notFound();
  return <WaitlistPage locale={lang as WaitlistLocale} game={game as GameId} />;
}
