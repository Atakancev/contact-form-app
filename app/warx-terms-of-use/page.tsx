import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: 'WarX Terms of Use | CK Labs',
  description: 'Terms of Use for WarX, the online war game by CK Labs: accounts, fair play, chat rules, moderation and appeals, liability and contact.',
};

export default function WarXTermsOfUse() {
  return (
    <TermsPage
      versions={[{
        app: 'WarX', lang: 'en', updated: 'December 25, 2026', privacy: '/warx-privacy-policy',
        about: 'WarX is a free online war game. This version sells nothing for real money and shows no ads.',
        age: 'WarX is for players aged 13 and over. If the law where you live sets a higher minimum age, that age applies.',
        ios: true, virtualItems: true, community: true,
        extra: [{ title: 'A fictional war', body: [
          'The war in the game is fiction. Countries and cities on the map are only a playing field; the game takes no position on real conflicts, borders or governments. Do not use it for real war propaganda, hate against nations or symbols of forbidden organisations.',
          'Bases, troops and cities can be attacked and lost at any time under the rules of the game. If you play as a guest and lose your device, we may be unable to restore your account.',
        ] }],
      }]}
    />
  );
}
