import type { Metadata } from 'next';
import { TermsPage, type Sec } from '../legal-core';

export const metadata: Metadata = {
  title: 'MafiaX Terms of Use | CK Labs',
  description: 'Terms of Use for MafiaX (18+): fictional crime game, Diamonds and VIP, simulated casino and crypto, chat rules, moderation, liability and contact.',
};

const extra: Sec[] = [
  { title: 'A fictional crime game', body: [
    'MafiaX is fiction for adults. Crimes, violence, weapons and organisations in the game are invented and meant as entertainment. We do not approve of or encourage real crime. Similarities with real people or groups are not intended.',
    'You may not use the game to plan, prepare, offer or glorify real unlawful acts, or to threaten real people.',
  ] },
  { title: 'No real gambling, no real crypto', body: [
    'Casino-style games, the Daily Chart, the crypto exchange, stocks and similar features are simulations with in-game values only. You cannot win or cash out money, crypto-assets or anything of real value. Names such as "Bitcoin" only label a game item. Success in the game says nothing about success in real gambling or investing, and nothing in the game is investment advice.',
    'Where Diamonds can be used for a random reward, the chances are shown before you use them.',
  ] },
  { title: 'Diamonds and VIP', body: [
    'Diamonds are premium in-game currency. They can only be used inside MafiaX for the functions shown with their price. VIP is a subscription with the benefits shown before purchase. Neither can be transferred, resold or paid out.',
  ] },
  { title: 'Messages in the game', body: [
    'Chats and private messages are stored on our servers and are not end-to-end encrypted. Authorised members of our team may look at them where this is necessary: after a report, on concrete suspicion of abuse or fraud, or where the law requires it. Do not send anything confidential.',
  ] },
];

export default function MafiaXTermsOfUse() {
  return (
    <TermsPage
      versions={[{
        app: 'MafiaX', lang: 'en', updated: 'December 25, 2026', privacy: '/mafiax-privacy-policy',
        about: 'MafiaX is an online multiplayer game about a fictional underworld, for iOS and Android. The basic game is free.',
        age: 'MafiaX is only for people aged 18 and over. By creating an account you confirm that you are at least 18. We close accounts of younger players when we learn about them.',
        adultsOnly: true, ios: true, virtualItems: true, community: true, ai: true, ads: true, extra,
        purchases: { items: 'Diamonds and a VIP subscription', subscription: true },
      }]}
    />
  );
}
