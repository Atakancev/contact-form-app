import type { MetadataRoute } from 'next';
import { legalAlternates, type LegalDoc } from './tycoonx-legal/legal-metadata';

const SITE = 'https://kurzai.com';
const DOCS: LegalDoc[] = ['terms', 'purchases', 'privacy', 'community'];
// Waitlists are in /updates/sitemap.xml. /games/* redirects to atakancevik.com.
const PAGES = [
  '', '/tyconx-support', '/mafiax-support', '/crownx-support', '/countfit-support', '/memori-support',
  '/lillys-grove-support', '/donerci-ata-support', '/comfort-break-support', '/rakunido-support', '/trade-road-support', '/isas-restaurant-support', '/isas-bakery-support', '/islandx-support', '/kesan-support', '/warx-support', '/lingata-support', '/kesan-safety-standards',
  '/tycoonx-delete-account', '/tycoonx-security', '/tycoonx-eula', '/tycoonx-impressum',
  '/mafiax-privacy-policy', '/crownx-privacy-policy', '/crownx-terms-of-use',
  '/countfit-privacy-policy', '/countfit-terms-of-use', '/memori-privacy-policy', '/lillys-grove-privacy-policy',
  '/lillys-grove-terms-of-use', '/donerci-ata-privacy-policy', '/comfort-break-privacy-policy', '/rakunido-privacy-policy', '/trade-road-privacy-policy', '/isas-restaurant-privacy-policy', '/isas-bakery-privacy-policy', '/islandx-privacy-policy', '/islandx-terms-of-use', '/islandx-child-safety', '/islandx-delete-account', '/isas-bakery-delete-account', '/kesan-privacy-policy', '/lingata-privacy-policy', '/warx-privacy-policy',
  '/mafiax-terms-of-use', '/kesan-terms-of-use', '/donerci-ata-terms-of-use', '/comfort-break-terms-of-use', '/rakunido-terms-of-use', '/trade-road-terms-of-use', '/isas-restaurant-terms-of-use', '/isas-bakery-terms-of-use', '/memori-terms-of-use', '/warx-terms-of-use', '/lingata-terms-of-use',
  '/impressum', '/datenschutz', '/cookies', '/widerruf',
];

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified: Google only trusts it when it is accurate, and priority/changefreq are ignored.
  // English legal pages only: the translations stay online and are linked by hreflang in the pages,
  // but 125 of them crowded out the other pages here.
  const legal = [undefined, ...DOCS].map((doc) => ({ url: legalAlternates(doc).en }));
  return [...PAGES.map((p) => ({ url: `${SITE}${p}` })), ...legal];
}
