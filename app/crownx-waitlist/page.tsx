import WaitlistPage, { waitlistMetadata } from './WaitlistPage';
import { visitorLocale } from './locale';

export const generateMetadata = async () => waitlistMetadata(await visitorLocale('crownx'));

export default async function CrownXWaitlist() {
  return <WaitlistPage locale={await visitorLocale('crownx')} />;
}
