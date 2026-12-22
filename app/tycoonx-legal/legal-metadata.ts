import type { Metadata } from 'next';
import { localeNames, localeOrder, type LegalLocale } from './legal-locales';

const SITE = 'https://kurzai.com';
export type LegalDoc = 'terms' | 'purchases' | 'privacy' | 'community';
// English originals live outside /tycoonx-legal.
const ENGLISH: Record<LegalDoc, string> = {
  terms: '/tyconx-terms-of-service',
  purchases: '/tyconx-purchase-refund-policy',
  privacy: '/tyconx-privacy-policy',
  community: '/tycoonx-community-standards',
};
const hreflang = (l: string) => l.replace('_', '-');

export function legalAlternates(doc?: LegalDoc) {
  const en = `${SITE}${doc ? ENGLISH[doc] : '/tycoonx-legal'}`;
  return {
    en,
    ...Object.fromEntries(localeOrder.map((l) => [hreflang(l), `${SITE}/tycoonx-legal/${l}${doc ? `/${doc}` : ''}`])),
    'x-default': en,
  };
}

export function legalMetadata(locale: LegalLocale, title: string, doc?: LegalDoc): Metadata {
  return {
    title: `TycoonX: ${title} (${localeNames[locale]})`,
    description: `TycoonX – ${title}. ${localeNames[locale]}. CK Labs.`,
    alternates: { canonical: `${SITE}/tycoonx-legal/${locale}${doc ? `/${doc}` : ''}`, languages: legalAlternates(doc) },
  };
}
