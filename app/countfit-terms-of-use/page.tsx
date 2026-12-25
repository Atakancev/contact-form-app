import type { Metadata } from 'next';
import { TermsPage, type Sec } from '../legal-core';

export const metadata: Metadata = {
  title: 'CountFit and CountFit Online Terms of Use | CK Labs',
  description: 'Terms of Use for CountFit and CountFit Online: health and safety, AI coach, paid plans, withdrawal, community rules, liability and contact.',
};

const extra: Sec[] = [
  {
    "title": "Not medical advice",
    "body": [
      "CountFit is a training log and motivation tool. All content in the app, including exercise animations, 3D models, illustrations, instructions, voice coaching, workout plans, calorie estimates and statistics, is for general information only. It is not medical, health or professional fitness advice and does not replace a doctor, physiotherapist or qualified coach."
    ]
  },
  {
    "title": "Check your health first",
    "body": [
      "Talk to a doctor before you start any exercise program, especially if you are pregnant, injured, have a heart, lung, joint or other medical condition, take medication, or have not trained in a long time. Stop exercising right away if you feel pain, dizziness, shortness of breath or discomfort, and get medical help if needed."
    ]
  },
  {
    "title": "Animations and instructions are guidance only",
    "body": [
      "Exercise animations and descriptions show a general movement pattern. They may be simplified, may not match your body, equipment or ability, and may contain mistakes. You are responsible for choosing exercises, weights, reps and rest that are safe for you, for using correct technique, for warming up, and for using a spotter and safe equipment where appropriate."
    ]
  },
  {
    "title": "Your training is your decision",
    "body": [
      "Physical exercise carries a risk of injury, illness and, in rare cases, death, even when it is done correctly. You train voluntarily. We do not see you train and cannot check your health, technique, equipment or surroundings. You decide whether and how you train, and you are responsible for that decision. We are not liable for the general risks of sport or for training that ignores these safety notes. If we are at fault, the section on liability applies."
    ]
  },
  {
    "title": "AI coach",
    "body": [
      "The AI coach builds workouts, answers questions and suggests changes to your plan. It is software, not a trainer or a doctor, and it can be wrong. Check every suggestion and change what does not fit you. Do not use it for injuries, illness or emergencies. The number of messages and reviews is limited."
    ]
  },
  {
    "title": "Paid plans in CountFit Online",
    "body": [
      "The basic app is free. You can also buy:",
      "CountFit Pro removes the limits of the free version and adds the features listed on the plans screen.",
      "Pro Duo is Pro for you and one partner.",
      "CountFit Coach is for trainers and has places for the number of students shown. Your students get Pro while they are linked to you and your plan is running, up to that number.",
      "The plans screen shows what a plan contains, how long it runs and what it costs. Lifetime is a single payment that does not renew. It gives you Pro for as long as CountFit Online is offered."
    ]
  },
  {
    "title": "Payment, renewal and free trial",
    "body": [
      "You pay through your Apple or Google Play account, at the price shown before you confirm. Monthly and yearly plans renew automatically for the same period until you cancel. The store charges you within 24 hours before the current period ends.",
      "If a plan has a free trial, you see its length and the price after it before you start. The paid period begins when the trial ends, unless you cancel at least 24 hours before. Each person can use the trial once.",
      "If a price changes, the store tells you in advance and asks for your consent where the law requires it."
    ]
  },
  {
    "title": "Cancelling",
    "body": [
      "You can cancel at any time in the subscription settings of your Apple or Google Play account, at least 24 hours before the period ends. You keep the plan until the end of the period you paid for. After that you are back on the free version and keep all your data.",
      "Deleting the app or your CountFit account does not cancel a subscription. Buying Lifetime does not cancel one either."
    ]
  }
];

export default function CountFitTermsOfUse() {
  return (
    <TermsPage
      versions={[{
        app: 'CountFit and CountFit Online', lang: 'en', updated: 'December 25, 2026', privacy: '/countfit-privacy-policy',
        about: 'CountFit is an iPhone app for counting and logging training that works without an account. CountFit Online is a separate app with an account, training plans, community features and an optional AI coach; it is not released yet. Rules about accounts, community, plans and the AI coach apply to CountFit Online only.',
        age: 'You must be at least 13 years old, or older if the law where you live sets a higher minimum age for online services.',
        ios: true, ads: true, community: true, ai: true, extra,
        purchases: { items: 'the removal of ads in CountFit and paid plans in CountFit Online', subscription: true },
      }]}
    />
  );
}
