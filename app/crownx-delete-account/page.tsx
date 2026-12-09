import type { Metadata } from 'next';
import DeleteAccount from './DeleteAccount';

export const metadata: Metadata = {
  title: 'Delete your CrownX account | CK-Labs',
  description: 'Permanently delete your CrownX account and kingdom.',
  robots: { index: false },
};

export default function CrownXDeleteAccountPage() {
  return <DeleteAccount />;
}
