import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: 'Memori Terms of Use | CK Labs',
  description: 'Terms of Use for Memori, the private photo memory app: your photos and backups, the No Ads purchase, withdrawal, liability and contact.',
};

export default function MemoriTermsOfUse() {
  return (
    <TermsPage
      versions={[{
        app: 'Memori', lang: 'en', updated: 'December 25, 2026', privacy: '/memori-privacy-policy',
        about: 'Memori is an iPhone app for taking selfies, sorting photos into albums and making videos from them. It works without an account.',
        age: 'You must be at least 13 years old, or older if the law where you live sets a higher minimum age.',
        ios: true, ads: true, purchases: { items: 'the one-time "No Ads" option' },
        extra: [{ title: 'Your photos and backups', body: [
          'Photos, albums and videos are stored on your device, not with us. We have no copy and cannot restore them if the device is lost or damaged or the app is deleted. Please make regular backups. If we are liable for lost data, the damage is limited to the usual effort of restoring it from proper, regular backups, except in cases where the section on liability provides for unlimited liability.',
          'Take and share pictures of other people only with their permission.',
        ] }],
      }]}
    />
  );
}
