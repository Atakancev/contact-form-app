import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: "Lilly's Grove Terms of Use",
  description: "Terms of Use for Lilly's Grove, the cozy garden game by CK Labs: playing, friends, purchases, withdrawal, your rights, liability and contact.",
};

export default function LillysGroveTermsOfUse() {
  return (
    <TermsPage
      versions={[{
        app: "Lilly's Grove", lang: 'en', updated: 'December 25, 2026', privacy: '/lillys-grove-privacy-policy',
        about: "Lilly's Grove is a free garden game that works offline. When you are online, your garden is also saved on our server.",
        age: 'The game is for players aged 13 and over. If the law where you live sets a higher minimum age, that age applies.',
        ios: true, virtualItems: true, community: true, ads: true,
        purchases: { items: 'gems, the starter basket and "No videos"' },
        extra: [
          { title: 'Playing and saving', body: [
            'The game creates an anonymous account for you, without sign-up or password. We therefore cannot restore it once the game has been removed and there is no device backup. To change devices, use a transfer code (Friends, "Play on another device"). It works once, for one day. Do not give it to anyone.',
            '"No videos" and the starter basket can be brought back with "Bring back earlier purchases" in the gem shop. Used gems cannot be brought back. If you delete your data, the gems in that garden are gone.',
          ] },
          { title: 'Friends and village post', body: [
            'Friends you add with a garden code can see your garden, its name, the stall sign and your level. Every player can read posts and comments in the village post together with your garden name and level; ideas appear only once we have approved them. Do not include personal or contact information.',
            'With the flag you can report a post or hide everything from a gardener. When several players report a post, it is hidden until we have looked at it. We may build ideas you share into the game without payment.',
          ] },
        ],
      }]}
    />
  );
}
