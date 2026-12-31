import type { Metadata } from 'next';
import { Policy } from './Policy';
import { en } from './text';

export const metadata: Metadata = {
  title: 'CrownX Privacy Policy',
  description: 'How CrownX, the online strategy game by CK Labs, handles account, gameplay, chat and purchase data.',
};

export default function CrownXPrivacyPolicy() {
  return <Policy text={en} lang="en" />;
}
