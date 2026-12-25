import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: 'CrownX Terms of Use | CK Labs',
  description: 'Terms of Use for CrownX, the medieval online strategy game by CK Labs: account, fair play, chat, purchases, withdrawal, liability and contact.',
};

export default function CrownXTermsOfUse() {
  return (
    <TermsPage
      versions={[{
        app: 'CrownX', lang: 'en', updated: 'December 25, 2026', privacy: '/crownx-privacy-policy',
        about: 'CrownX is a free online multiplayer strategy game with kingdoms, armies, alliances and rankings. It needs an internet connection.',
        age: 'You must be at least 13 years old. In the EU/EEA you must be at least 16 or have the consent of a parent or guardian.',
        ios: true, virtualItems: true, community: true, ai: true,
        purchases: { items: 'virtual items and other in-game content' },
        extra: [{ title: 'Accounts and progress', body: [
          'You can play as a guest or sign in with email, Apple or Google. Guest progress can be lost if you uninstall the app or change devices without linking an account. Accounts are personal.',
          'Troops, resources and territory can be lost to other players at any time under the rules of the game. Feeding resources between your own accounts and arranged battles are not allowed.',
          'You may share screenshots and videos of the game as long as you do not suggest that CK Labs endorses you.',
        ] }],
      }]}
    />
  );
}
