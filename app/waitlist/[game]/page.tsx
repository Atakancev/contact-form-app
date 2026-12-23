import { notFound } from 'next/navigation';
import WaitlistPage, { waitlistMetadata } from '../../crownx-waitlist/WaitlistPage';
import { OTHER_GAMES, GameId } from '../../crownx-waitlist/games';
import { visitorLocale } from '../../crownx-waitlist/locale';

type Props = { params: Promise<{ game: string }> };

async function gameFrom({ params }: Props): Promise<GameId> {
  const { game } = await params;
  if (!(OTHER_GAMES as readonly string[]).includes(game)) notFound();
  return game as GameId;
}

export async function generateMetadata(props: Props) {
  const game = await gameFrom(props);
  return waitlistMetadata(await visitorLocale(game), game);
}

export default async function GameWaitlist(props: Props) {
  const game = await gameFrom(props);
  return <WaitlistPage locale={await visitorLocale(game)} game={game} />;
}
