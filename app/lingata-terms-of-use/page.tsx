import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: 'Lingata Terms of Use | CK Labs',
  description: 'Terms of Use for Lingata: AI translations and their limits, recording other people, your texts, liability and contact.',
};

export default function LingataTermsOfUse() {
  return (
    <TermsPage
      versions={[{
        app: 'Lingata', lang: 'en', updated: 'December 25, 2026', privacy: '/lingata-privacy-policy',
        about: 'Lingata translates and corrects text and speech with the help of artificial intelligence.',
        age: 'You must be at least 13 years old, or older if the law where you live sets a higher minimum age.',
        ios: true, ai: true,
        extra: [
          { title: 'Translations are not certified', body: [
            'Translations, corrections, transcripts and speaker labels are made by machines and can contain serious mistakes. Do not rely on them alone for contracts, authorities, medicine, emergencies, safety instructions or anything else where a mistake can cause harm. Have such texts checked by a qualified person.',
          ] },
          { title: 'Recording other people', body: [
            'Talk and room listening send speech to service providers. Use them only if everyone who can be heard has been told and has agreed. In Germany and many other countries, recording or listening in on private conversations without consent is a crime (§ 201 of the German Criminal Code, StGB). You are responsible for getting this consent.',
          ] },
          { title: 'Your texts and files', body: [
            'You keep all rights in what you enter and in the results as far as the law gives you such rights. Only enter content you may process and pass on. Do not enter professional secrets, passwords, or health or bank data. The number of free results can be limited.',
          ] },
        ],
      }]}
    />
  );
}
