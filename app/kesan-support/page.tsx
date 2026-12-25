import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "Sosyal Trakya Destek: Yardım ve İletişim",
  description: "Sosyal Trakya uygulamasıyla ilgili hesap, paylaşım, etkinlik veya teknik sorunlar için destek ekibine formdan yaz.",
  heading: "Sosyal Trakya destek",
  intro: "Sosyal Trakya (eski adıyla Sosyal Keşan) hesabın, bir paylaşım, bir etkinlik veya teknik bir sorun hakkında bize yaz.",
  helpTitle: 'Yazmadan önce',
  help: [
    "Hesap sorularında kullanıcı adını ekle.",
    "Bir paylaşımı bildiriyorsan kimin paylaştığını ve ne olduğunu yaz.",
    "Cevap alabilmek için kullandığın e-posta adresini yaz.",
  ],
  links: [
    { label: "Sosyal Trakya hakkında", href: "https://www.atakancevik.com/sosyal-trakya" },
    { label: "Gizlilik politikası", href: "/kesan-privacy-policy" }, { label: 'Kullanım koşulları', href: '/kesan-terms-of-use' },
    { label: "Güvenlik standartları", href: "/kesan-safety-standards" },
  ],
  project: "Sosyal Trakya",
  language: 'tr',
};

export const metadata = supportMetadata(support);

export default function KesanSupport() {
  return <SupportPage support={support} />;
}
