import { notFound } from 'next/navigation';
import WaitlistPage, { waitlistMetadata } from '../../crownx-waitlist/WaitlistPage';
import { OTHER_GAMES, GameId } from '../../crownx-waitlist/games';

export const dynamicParams = false;
export const generateStaticParams = () => OTHER_GAMES.map((game) => ({ game }));

type Props = { params: Promise<{ game: string }> };

export async function generateMetadata({ params }: Props) {
  const { game } = await params;
  return waitlistMetadata('en', game as GameId);
}

export default async function GameWaitlist({ params }: Props) {
  const { game } = await params;
  if (!(OTHER_GAMES as readonly string[]).includes(game)) notFound();
  return <WaitlistPage locale="en" game={game as GameId} />;
}
