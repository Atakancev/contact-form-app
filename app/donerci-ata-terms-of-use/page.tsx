import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: 'Dönerci Ata: Kullanım Koşulları / Terms of Use',
  description: 'Dönerci Ata kullanım koşulları: hesap, satın alma ve üyelik, cayma hakkı, bonus videoları, sorumluluk ve iletişim. Terms in Turkish and English.',
};

const shared = { app: 'Dönerci Ata', privacy: '/donerci-ata-privacy-policy', ios: true, virtualItems: true, ads: true } as const;

export default function DonerciAtaTermsOfUse() {
  return (
    <TermsPage
      versions={[
        { ...shared, lang: 'tr', updated: '25 Aralık 2026',
          about: 'Dönerci Ata, internetsiz de oynanabilen ücretsiz bir dönerci oyunudur. Çevrimiçi bölüm isimsiz bir dükkân hesabı kullanır.',
          age: 'Oyun 13 yaş ve üzeri içindir. Yaşadığın ülkede daha yüksek bir yaş sınırı varsa o geçerlidir.',
          purchases: { items: 'oyun içi ürünler, “Videosuz” ve üyelikler', subscription: true },
          extra: [{ title: 'Dükkânın ve kodların', body: ['Dükkân hesabı isimsizdir. Dükkân kodunu, taşıma kodunu ve kurtarma fişini kimseyle paylaşma; bunlar olmadan dükkânını geri getiremeyebiliriz. Dükkânına hakaret içeren veya kişisel bilgi taşıyan bir ad verme; böyle adları değiştirebiliriz.'] }] },
        { ...shared, lang: 'en', updated: 'December 25, 2026',
          about: 'Dönerci Ata is a free döner restaurant game that can also be played offline. The online part uses an anonymous shop account.',
          age: 'The game is for players aged 13 and over. If the law where you live sets a higher minimum age, that age applies.',
          purchases: { items: 'in-game products, "Videosuz" (no videos) and memberships', subscription: true },
          extra: [{ title: 'Your shop and your codes', body: ['The shop account is anonymous. Do not share your shop code, transfer code or rescue slip; without them we may be unable to restore your shop. Do not give your shop an insulting name or one with personal information; we may change such names.'] }] },
      ]}
    />
  );
}
