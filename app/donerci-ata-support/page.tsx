import SupportPage, { supportMetadata, type Support } from '../SupportPage';

const support: Support = {
  title: "Dönerci Ata Destek: Yardım & İletişim",
  description: "Dönerci Ata oyunu için CK Labs'e yaz.",
  heading: "Dönerci Ata destek",
  intro: "Bir hata, bir soru ya da bir fikir: formu doldur, okuyup cevap verelim.",
  help: [
    "Telefonunun modelini ve o sırada dükkânda ne yaptığını yaz.",
    "Cevabın gelmesini istediğin e-posta adresini kullan.",
  ],
  links: [
    { label: "Dönerci Ata hakkında", href: "https://www.atakancevik.com/donerci-ata" },
    { label: "Bekleme listesi", href: "/waitlist/donerci-ata" },
    { label: "Gizlilik", href: "/donerci-ata-privacy-policy" }, { label: 'Terms of Use', href: '/donerci-ata-terms-of-use' },
  ],
  helpTitle: "Yazmadan önce",
  project: "Dönerci Ata",
  language: "tr",
};

export const metadata = supportMetadata(support);

export default function DonerciAtaSupport() {
  return <SupportPage support={support} />;
}
