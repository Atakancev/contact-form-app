import type { Metadata } from 'next';
import { Policy } from '../Policy';
import { de } from '../text';

export const metadata: Metadata = {
  title: 'CrownX Datenschutzerklärung',
  description: 'Wie CrownX, das Online-Strategiespiel von CK Labs, Konto-, Spiel-, Chat- und Kaufdaten verarbeitet.',
};

export default function CrownXDatenschutz() {
  return <Policy text={de} lang="de" />;
}
