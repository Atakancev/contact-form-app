import type { Metadata } from 'next';
import ContactForm from '../ContactForm';

export const metadata: Metadata = {
  title: "Lilly's Grove Support",
  description: "Contact CK-Labs for help with Lilly's Grove.",
};

export default function LillysGroveSupport() {
  return <ContactForm initialProject="Lilly's Grove" />;
}
