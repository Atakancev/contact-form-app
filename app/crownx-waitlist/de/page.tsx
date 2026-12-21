import WaitlistPage, { waitlistMetadata } from '../WaitlistPage';

export const metadata = waitlistMetadata('de');

export default function CrownXWaitlistDE() {
  return <WaitlistPage locale="de" />;
}
