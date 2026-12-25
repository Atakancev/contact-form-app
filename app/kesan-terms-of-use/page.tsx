import type { Metadata } from 'next';
import { TermsPage, type Sec } from '../legal-core';

export const metadata: Metadata = {
  title: 'Sosyal Trakya Kullanım Koşulları | CK Labs',
  description: 'Sosyal Trakya kullanım koşulları: hesap, paylaşım kuralları, bildirim ve itiraz, yapay zekâ, işletme ve etkinlik bilgileri, sorumluluk ve iletişim.',
};

const extra: Sec[] = [
  { title: 'Kanallar, haberler, işletmeler ve etkinlikler', body: [
    'Sosyal Trakya mahalle ve köy kanalları, paylaşımlar, yorumlar, anketler, etkinlikler, haber bağlantıları ve işletme bilgileri sunar. Resmî bir kurumun, belediyenin veya haber ajansının uygulaması değildir.',
    'İşletme, adres, çalışma saati, puan, haber ve etkinlik bilgileri üçüncü taraf kaynaklardan veya kullanıcılardan gelebilir ve eski ya da hatalı olabilir. Gitmeden, satın almadan veya karar vermeden önce doğrula. Etkinliklerden ve işletmelerin ürün ve hizmetlerinden düzenleyenler ve işletmeler sorumludur.',
    'Kullanıcılar arasındaki satış, buluşma ve anlaşmaların tarafı değiliz. Acil durumda uygulamaya yazma, 112’yi ara.',
  ] },
  { title: 'Fikri hesabı', body: [
    'Fikri, CK Labs’ın yapay zekâ ile çalışan hesabıdır, bir insan değildir. Paylaşımları ve yanıtları hatalı olabilir.',
  ] },
];

export default function SosyalTrakyaTermsOfUse() {
  return (
    <TermsPage
      versions={[{
        app: 'Sosyal Trakya', lang: 'tr', updated: '25 Aralık 2026', privacy: '/kesan-privacy-policy',
        about: 'Sosyal Trakya (eski adıyla Sosyal Keşan), Trakya’daki mahalle ve köyler için ücretsiz bir topluluk uygulamasıdır.',
        age: 'En az 13 yaşında olmalısın. Yaşadığın ülkede çevrim içi hizmetler için daha yüksek bir yaş sınırı varsa o geçerlidir veya velinin izni gerekir.',
        ios: true, community: true, ai: true, extra,
      }]}
    />
  );
}
