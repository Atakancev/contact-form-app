import WaitlistPage, { waitlistMetadata } from './WaitlistPage';

export const metadata = waitlistMetadata('en');

export default function CrownXWaitlist() {
  return <WaitlistPage locale="en" />;
}
