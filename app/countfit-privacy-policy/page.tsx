import type { Metadata } from 'next';
import { LegalPage, A } from '../legal-ui';
import { PolicySections, PrivacyCore, type Sec } from '../legal-core';

export const metadata: Metadata = {
  title: 'CountFit Privacy Policy | CK Labs',
  description: 'How CountFit and CountFit Online handle account, health and workout data, the AI coach, purchases and ads, and how to use your rights.',
};

// CountFit Online: based on the English privacy policy in the app. Change both together.
const sections: Sec[] = [
  {
    "title": "Two apps, one policy",
    "body": [
      "CountFit is an iPhone app without an account. CountFit Online is a separate app with an account; it is not released yet, and only its waitlist and tests are running. Section 2 covers CountFit. All sections after it cover CountFit Online."
    ]
  },
  {
    "title": "CountFit for iPhone",
    "body": [
      "Your training data stays on your device. We do not receive it, and we have no account for you. Your device's own backup may include it.",
      "You can choose to watch a reward video from Google AdMob. Google may then process device identifiers, your IP address, approximate location derived from it, and usage and diagnostic data. The advertising identifier is used only if you allow tracking when your iPhone asks; you can change this in the iPhone settings. More: policies.google.com/technologies/partner-sites.",
      "If you buy the removal of ads, Apple handles the payment. We only learn that the purchase is valid, not your payment details."
    ]
  },
  {
    "title": "What we collect",
    "body": [
      "Account: your email address, name, username, avatar and sign-in sessions.",
      "Profile: what you enter, such as bio, birth year, sex, height, weight, country, language, goal, experience and weekly target.",
      "Training: your plans, workouts, sets, weights, notes, mood, effort, records and statistics, body weight, body fat and body measurements, and anything you import.",
      "AI coach: your messages to the coach, its answers and weekly reviews, and what it remembers about you.",
      "Community: posts, comments, reactions, chat messages, friends, follows, coach and student links, challenges, blocks and reports.",
      "Purchases: which plan you bought and in which store, when it renews or ends, and a random customer number. For Pro Duo also who your partner is. We never see your card or bank details.",
      "Help: support requests, ideas and bug reports, the photos you attach, and your system version (with support requests and bug reports).",
      "We also process basic technical data needed to run and protect the service. We do not ask for your location or your contacts."
    ]
  },
  {
    "title": "Health data needs your explicit consent",
    "body": [
      "Height, weight, body measurements, body fat, training, effort, injuries you mention and data from Apple Health or Health Connect can be health data (Art. 9 GDPR). In CountFit Online we process such data only with your explicit consent (Art. 9(2)(a) GDPR), and only for the functions you use. You can withdraw it at any time in the settings, by deleting the entries or your account, or by email. Processing before the withdrawal stays lawful. Without this consent, functions that need the data do not work."
    ]
  },
  {
    "title": "How we use it",
    "body": [
      "We use your data to sign you in, save your training, estimate calories, build plans, show progress and leaderboards, run the community, answer support requests and keep the service safe.",
      "Body and training data can be sensitive. We do not sell your data, and we do not use it for advertising."
    ]
  },
  {
    "title": "What others can see",
    "body": [
      "Anyone in the app can see your name, username, avatar, country, level and streak.",
      "With a public profile, others can also see your bio, goal, statistics, badges, leaderboard places and the finished workouts you share. With a private profile, only friends can see these, and if you are a coach, also your students. Others never see your workout notes or your mood.",
      "If you accept an invitation from a coach, that coach can see all your workouts, your records, your statistics, your current program and the workouts they gave you, even if your profile is private. You can leave the coach at any time.",
      "Posts and saved plans follow the visibility you choose for each one. Comments can be seen by everyone who can see the post. The global chat, public channels, and ideas and bug reports with their photos are public in the app. Private chats can be seen by the people in them. Support requests can be seen by you and our team.",
      "We do not show others your email address, birth year, sex, height, body weight or measurements. You can change your profile visibility in Settings."
    ]
  },
  {
    "title": "AI coach and screenshot import",
    "body": [
      "These features are optional and use OpenAI. Nothing is sent for them until you agree in the app.",
      "AI coach: we send your training profile (sex, age, height, weight, goal, level), recent workouts and notes, what you tell or ask the coach, and what the coach remembers about you. This can include injuries you mention. We store these memories so the coach can use them later.",
      "Screenshot import: we send the screenshots you pick so the sets can be read. We do not store them.",
      "We ask OpenAI not to store the requests. Under its API terms, this data is not used to train its models, but it may be kept for a limited time to detect abuse. AI suggestions can be wrong and are not medical advice.",
      "You can see and delete every memory, or turn the AI coach off, in Settings under Coach memory."
    ]
  },
  {
    "title": "Apple Health and Health Connect",
    "body": [
      "This connection is off until you turn it on in Settings. CountFit can then read your body weight and save your finished workouts, calories burned and body weight to Apple Health or Health Connect.",
      "A weight you bring in from there is saved in your CountFit account like a weight you type in. If the AI coach is on, your current weight is part of the profile sent to OpenAI.",
      "We never use this data for advertising and never sell it. Our use of information received from Health Connect adheres to the Health Connect Permissions policy, including the Limited Use requirements. You can turn the connection off in Settings or in the health app at any time. Entries already saved there stay until you delete them there."
    ]
  },
  {
    "title": "Photos and camera",
    "body": [
      "Progress photos stay on your phone. We never upload them, but your phone's own backup may include them. Deleting your account does not delete them.",
      "We only receive photos you choose to attach to support requests, ideas or bug reports, and screenshots you pick for import. The camera is used only when you take a progress photo."
    ]
  },
  {
    "title": "Checks, reports and blocking",
    "body": [
      "Text you post publicly is checked automatically by OpenAI's moderation service, even if you do not use the AI coach. This covers posts, comments, the global chat, public channels, and ideas and bug reports. Only the text is sent, without your profile.",
      "Content that breaks the rules can be removed. You are then notified, and we keep a copy and the reason for review. Private chats and support requests are not checked automatically.",
      "If someone reports you or your content, our team sees the reported text, the reason and who sent the report. This also applies to a message in a private chat. We may remove content or suspend an account. The reported person is not told who reported them. If you think a decision was wrong, write to info@ck-labs.de."
    ]
  },
  {
    "title": "Who processes data for us",
    "body": [
      "Convex stores and processes the app data, on servers in the EU. Plunk, with Resend as a backup, sends your sign-in codes. OpenAI provides the AI features and moderation described above.",
      "RevenueCat manages purchases for us. It receives the random customer number and the purchase data from the store, but not your name or email address. Apple or Google takes the payment under its own privacy policy.",
      "These companies process data for us. Some of them may do so outside the EU, for example in the United States, using safeguards such as the EU's standard contractual clauses. Data is sent over encrypted connections. We may also have to share data when the law requires it."
    ]
  },
  {
    "title": "How long we keep it",
    "body": [
      "We keep your data while your account exists. You can delete your account at any time in Settings with \"Delete account\".",
      "Your account is closed right away, and your profile, workouts, body data, coach memory and coach chat, posts, comments and messages are then deleted. One-to-one chats are deleted for both people. Groups, channels and challenges that others use can stay, without your name. Reports you sent stay without a link to you.",
      "We also delete your purchase record at RevenueCat. Apple and Google keep their own records. Deleting your account does not cancel a subscription: please cancel it in the store.",
      "Backups expire on their normal schedule. We keep data longer only if the law requires it, or if it is needed for a security investigation or a dispute."
    ]
  },
  {
    "title": "Export your data",
    "body": [
      "You can export your workouts yourself in Settings under Import & export. All other rights are listed at the end of this page."
    ]
  },
  {
    "title": "Children",
    "body": [
      "CountFit is not meant for children under 13, or under the higher minimum age in their country. If we learn of such an account, we will delete it."
    ]
  },
  {
    "title": "Changes",
    "body": [
      "If we change this policy in an important way, we will tell you in the app."
    ]
  }
];

export default function CountFitPrivacyPolicy() {
  return (
    <LegalPage badge="CountFit" title="Privacy Policy" updated="December 25, 2026" intro={<>For CountFit and CountFit Online. See also the <A href="/countfit-terms-of-use">Terms of Use</A>.</>}>
      <PolicySections sections={sections} />
      <PrivacyCore lang="en" bases={[
        'Account, training log, community, purchases and support: to provide the service you asked for (Art. 6(1)(b) GDPR).',
        'Health data, AI coach, screenshot import, Apple Health and Health Connect: your explicit consent (Art. 6(1)(a) and Art. 9(2)(a) GDPR).',
        'Reward videos: your consent (Art. 6(1)(a) GDPR, § 25(1) TDDDG).',
        'Security, moderation, reports and defence against claims: our legitimate interest in a safe service (Art. 6(1)(f) GDPR).',
        'Purchase and tax records: legal duties (Art. 6(1)(c) GDPR).',
      ]} />
    </LegalPage>
  );
}
