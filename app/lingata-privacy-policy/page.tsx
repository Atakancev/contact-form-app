import type { Metadata } from 'next';
import { A, LegalPage } from '../legal-ui';
import { PolicySections, PrivacyCore, type Sec } from '../legal-core';

export const metadata: Metadata = {
  title: 'Lingata Privacy Policy | CK Labs',
  description: 'What Lingata sends to AI providers when you translate, speak or listen, what stays on your device, how long data is kept and your rights.',
};

// Same facts as the privacy text in the app: change both together.
const sections: Sec[] = [
  { title: 'The short version', body: ['Text or speech leaves your device only when you use a function that needs it. We keep no history of your texts, sound or transcripts on our servers. There are no ads and we do not sell data.'] },
  { title: 'Text and files', body: [
    'When you choose Translate or Correct and have accepted the first-use notice, your text goes to our service at Convex and from there through OpenRouter to the AI provider that creates the result. Loading alternative wordings sends the current result and the original for context. Replacements you type yourself stay on the device.',
    'In file review, reading a page sends its image, and translating a file sends the extracted text, to the same AI provider. Shared files wait in a private inbox on your device and are removed after review; items older than 24 hours are deleted the next time the inbox is checked.',
    'We do not store the content. The providers may keep it for a limited time under their own rules, and may process it outside the EU.',
  ] },
  { title: 'Talk, listening and dictation', body: [
    'While Talk is on, what the microphone hears goes to OpenAI. When you listen to a room, the sound goes to ElevenLabs, which writes it down and tells voices apart, and the text goes to OpenAI for translation. We keep neither sound nor transcripts. We store only technical details such as time, length and languages, for 90 days.',
    'Dictation uses the speech recognition of your device; Apple or Google may process the speech for it. The microphone is used only while you use one of these functions. Please tell other people and get their consent before they can be heard.',
  ] },
  { title: 'Sensitive content', body: ['Your texts can contain sensitive data about you or others, for example about health. Please do not enter such data, passwords, bank data or professional secrets. If you still choose to enter sensitive data about yourself, you do so with your explicit consent to the processing needed for the translation (Art. 9(2)(a) GDPR).'] },
  { title: 'Account and usage limits', body: [
    'Without an account, the app uses an anonymous installation key. If you sign in with Apple, we store your Apple account identifier, the name and email address Apple gives us, an encrypted Apple refresh key and your sessions.',
    'To enforce limits and prevent abuse, we store how often the service is used, without your texts. Problem reports contain only the category you choose.',
  ] },
  { title: 'On your device', body: ['Your current draft, the result and your settings are stored on your device, in secure storage where the device supports it. "Clear current text" removes the draft and the result.'] },
  { title: 'Who receives data', body: ['These providers process data only as far as their function needs it:'], list: [
    'Convex: server and database, in the EU',
    'OpenRouter and the AI provider it selects: translation and correction',
    'OpenAI: Talk and translation of speech',
    'ElevenLabs: writing down speech when you listen to a room',
    'Apple: sign-in; Apple and Google: app store and speech recognition of the device',
  ] },
  { title: 'How long we keep data', body: ['Technical request data: about one day. Problem reports and usage records: 30 days. Technical details of live sessions: 90 days. Account data: until you delete the account in Settings, Account, which also revokes the access at Apple. Support emails: until your request is settled and legal retention periods have ended.'] },
  { title: 'Children and changes', body: ['Lingata is not for children under 13. If you believe a child has used it, write to us and we will delete the data. We update this page when the app changes how it handles data, and announce important changes in the app.'] },
];

export default function LingataPrivacyPolicy() {
  return (
    <LegalPage badge="Lingata" title="Privacy Policy" updated="December 25, 2026" intro={<>For the Lingata app. See also the <A href="/lingata-terms-of-use">Terms of Use</A> and <A href="/lingata-support">Support</A>.</>}>
      <PolicySections sections={sections} />
      <PrivacyCore lang="en" bases={[
        'Translation, correction, speech functions, account and support: to provide the service you asked for (Art. 6(1)(b) GDPR).',
        'Microphone access and sensitive content: your consent (Art. 6(1)(a) and Art. 9(2)(a) GDPR).',
        'Limits, security and problem reports: our legitimate interest in a safe and affordable service (Art. 6(1)(f) GDPR).',
        'Storage on your device: strictly necessary for the functions you use (§ 25(2) no. 2 TDDDG).',
      ]} />
    </LegalPage>
  );
}
