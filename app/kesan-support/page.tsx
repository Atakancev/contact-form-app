import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "Sosyal Keşan Destek: Yardım ve İletişim",
  description: "Sosyal Keşan uygulamasıyla ilgili hesap, paylaşım, etkinlik veya teknik sorunlar için destek ekibine formdan yaz.",
  heading: "Sosyal Keşan destek",
  intro: "Sosyal Keşan hesabın, bir paylaşım, bir etkinlik veya teknik bir sorun hakkında bize yaz.",
  helpTitle: 'Yazmadan önce',
  help: [
    "Hesap sorularında kullanıcı adını ekle.",
    "Bir paylaşımı bildiriyorsan kimin paylaştığını ve ne olduğunu yaz.",
    "Cevap alabilmek için kullandığın e-posta adresini yaz.",
  ],
  links: [
    { label: "Sosyal Keşan hakkında", href: "https://www.atakancevik.com/sosyal-kesan" },
    { label: "Gizlilik politikası", href: "/kesan-privacy-policy" },
    { label: "Güvenlik standartları", href: "/kesan-safety-standards" },
  ],
  project: "Keşan App",
  language: 'tr',
};

export const metadata = supportMetadata(support);

export default function KesanSupport() {
  return <SupportPage support={support} />;
}
