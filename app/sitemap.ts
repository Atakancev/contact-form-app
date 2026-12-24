import type { MetadataRoute } from 'next';
import { localeOrder } from './tycoonx-legal/legal-locales';
import { legalAlternates, type LegalDoc } from './tycoonx-legal/legal-metadata';

const SITE = 'https://kurzai.com';
const DOCS: LegalDoc[] = ['terms', 'purchases', 'privacy', 'community'];
// Waitlists are in /updates/sitemap.xml. /games/* is left out: its canonical is on atakancevik.com.
const PAGES = [
  '', '/tyconx-support', '/mafiax-support', '/crownx-support', '/countfit-support', '/memori-support',
  '/lillys-grove-support', '/donerci-ata-support', '/isas-restaurant-support', '/chatcity-support', '/kesan-support', '/lingata-support', '/kesan-safety-standards',
  '/tycoonx-delete-account', '/tycoonx-security', '/tycoonx-eula', '/tycoonx-impressum',
  '/mafiax-privacy-policy', '/crownx-privacy-policy', '/crownx-terms-of-use',
  '/countfit-privacy-policy', '/countfit-terms-of-use', '/memori-privacy-policy', '/lillys-grove-privacy-policy',
  '/lillys-grove-terms-of-use', '/donerci-ata-privacy-policy', '/isas-restaurant-privacy-policy', '/chatcity-privacy-policy', '/kesan-privacy-policy', '/lingata-privacy-policy',
  '/impressum', '/datenschutz', '/cookies',
];

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified: Google only trusts it when it is accurate, and priority/changefreq are ignored.
  const legal = [undefined, ...DOCS].flatMap((doc) => {
    const languages = legalAlternates(doc);
    return [languages.en, ...localeOrder.map((l) => `${SITE}/tycoonx-legal/${l}${doc ? `/${doc}` : ''}`)]
      .map((url) => ({ url, alternates: { languages } }));
  });
  return [...PAGES.map((p) => ({ url: `${SITE}${p}` })), ...legal];
}
