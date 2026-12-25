import type { Metadata } from 'next';
import { A, LegalPage } from '../legal-ui';
import { PolicySections, PrivacyCore, type Sec } from '../legal-core';

export const metadata: Metadata = {
  title: 'MafiaX Privacy Policy',
  description: 'What data the mobile game MafiaX uses for accounts, gameplay, chat, translation, ads and purchases, who receives it, and how to use your rights.',
  alternates: { canonical: 'https://kurzai.com/mafiax-privacy-policy' },
};

const sections: Sec[] = [
  { title: 'The short version', body: ['MafiaX is an online game for adults (18+). We need account and game data to run it. Other players see your profile and what you write. We never see your card or bank details, and we do not sell your data. You can delete your account in the app.'] },
  { title: 'What data we process', body: ['Depending on what you use:'], list: [
    'Account: your user number and, if you sign in with Apple or Google, the identifier, email address and name that service gives us.',
    'Profile: player name, picture, biography, country and language.',
    'Game: progress, statistics, inventory, money, fights, trades, rankings, organisation, rewards and when you were last active.',
    'Messages: chats, private messages, reports and support requests with the time they were sent.',
    'Purchases: product, store, transaction number, status and end date of a subscription.',
    'Technical data: IP address, a country derived from it, device type, operating system, app version, push token, error and security logs.',
    'Protection against abuse: a device identifier (from Apple, or as a scrambled code on Android), signs of a manipulated device, and bans and mutes with their reasons.',
  ] },
  { title: 'Camera and photos', body: ['The app uses the camera or your photos only when you choose a profile picture. It sends us only the picture you pick.'] },
  { title: 'What other players see', body: ['Your name, picture, biography, country, level, statistics, organisation, rankings, whether you are online or banned, and what you write in public or group chats. Private messages are visible to the people in the conversation. Do not publish private information.'] },
  { title: 'Messages, moderation and bans', body: [
    'Messages are stored on our servers and are not end-to-end encrypted. Authorised members of our team look at them only where necessary: after a report, on concrete suspicion of abuse or fraud, or where the law requires it.',
    'If an account breaks the rules, we can ban it and the device it used. You can object at info@ck-labs.de; a person then reviews the decision.',
  ] },
  { title: 'Translation of messages', body: ['When messages are translated, their text is sent to an AI provider: Google Gemini, and as a replacement OpenRouter or OpenAI. These providers may process the text in the USA. Translations can be wrong.'] },
  { title: 'Reward videos (ads)', body: [
    'You can watch videos from Google AdMob for a reward in the game. To provide them, Google may process device and advertising identifiers, your IP address, approximate location derived from it, interactions with the ad and diagnostic data. The app may load a video in advance when you open the screen that offers it.',
    'You can limit advertising identifiers in the settings of your device. More: policies.google.com/technologies/partner-sites.',
  ] },
  { title: 'Purchases', body: ['Diamonds and VIP are paid through the Apple App Store or Google Play. RevenueCat helps us check and deliver purchases; it receives your user number and the purchase data from the store. Subscriptions are managed in your store account. Deleting your MafiaX account does not cancel them.'] },
  { title: 'Who receives data', body: ['These providers receive only what their task needs:'], list: [
    'Supabase: accounts, database, files and server functions, hosted in the EU',
    'Google: sign-in, push messages (Firebase Cloud Messaging), reward videos, translation, Play Store',
    'Apple: sign-in, push messages, App Store',
    'RevenueCat: purchases',
    'OpenRouter and OpenAI: replacement for translations',
    'ipapi.co: country lookup from your IP address',
    'Authorities and courts: only if the law requires or allows it',
  ] },
  { title: 'How long we keep data', body: [
    'Account, profile and game data: as long as your account exists. After you delete the account, they are deleted or made anonymous, unless one of the following reasons applies.',
    'Messages and reports: as long as they are needed for the conversation, moderation or a dispute. Logs: only as long as security and troubleshooting require. Ban records: as long as they are needed to enforce the ban. Purchase and tax records: for the periods set by law, up to ten years. Backups are overwritten on their normal schedule.',
  ] },
  { title: 'Delete your account', body: ['Use the delete function in the app settings. If you can no longer open the app, write to info@ck-labs.de with your player name. This cannot be undone. Cancel a running subscription in your store account first.'] },
  { title: 'Only for adults', body: ['MafiaX is not for people under 18. If we learn that a minor has an account, we close it and delete the data.'] },
  { title: 'Security and changes', body: ['Data is sent over encrypted connections, and access is limited. No online service is completely secure. If a breach puts your rights at high risk, we inform you as the law requires. We update this page when the game changes how it handles data, and announce important changes in the app.'] },
];

export default function MafiaXPrivacyPolicy() {
  return (
    <LegalPage badge="MafiaX" title="Privacy Policy" updated="December 25, 2026" intro={<>For the MafiaX apps on iOS and Android. See also the <A href="/mafiax-terms-of-use">Terms of Use</A> and <A href="/mafiax-support">Support</A>.</>}>
      <PolicySections sections={sections} />
      <PrivacyCore lang="en" bases={[
        'Account, game, chat, translation, purchases and support: to provide the game you asked for (Art. 6(1)(b) GDPR).',
        'Reward videos and access to advertising identifiers: your consent, where the law requires it (Art. 6(1)(a) GDPR, § 25(1) TDDDG).',
        'Push messages, camera and photos: your permission, which you can withdraw in the device settings (Art. 6(1)(a) GDPR).',
        'Security, moderation, protection against fraud and multiple accounts, and defence against claims: our legitimate interest in a safe and fair game (Art. 6(1)(f) GDPR).',
        'Purchase and tax records, and requests from authorities: legal duties (Art. 6(1)(c) GDPR).',
      ]} />
    </LegalPage>
  );
}
