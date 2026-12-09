import type { Metadata } from 'next';
import ContactForm from '../ContactForm';

export const metadata: Metadata = {
  title: 'CrownX Support',
  description: 'Contact CrownX support for help with your account, purchases or the game.',
};

export default function CrownXSupport() {
  return <ContactForm initialProject="CrownX" />;
}
