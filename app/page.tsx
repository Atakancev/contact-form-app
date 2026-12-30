import GameList from './GameList';
import LatestGuides from './_guides/LatestGuides';
import SupportPage, { supportMetadata, type Support } from './SupportPage';

const support: Support = {
  title: "CK Labs Support: TycoonX, MafiaX, CrownX & more",
  description: "Contact CK Labs about TycoonX, MafiaX, CrownX, CountFit, Memori and our other games and apps. Find support, waitlists and legal documents in one place.",
  heading: "CK Labs support and contact",
  intro: "CK Labs makes TycoonX, MafiaX, CrownX, CountFit, Lilly's Grove, Lilly's Restaurant, Dönerci Ata, Comfort Break, IslandX, Rakunido, Trade Road Online, WarX, Memori and Sosyal Trakya. Choose what you need help with below and send us a message.",
  help: [
    "Tell us which device you use and which version of the app is installed.",
    "Describe what you did and what happened. The exact error text helps.",
    "Use the email address you want the answer sent to, so we can reply.",
  ],
  links: [
    { label: "Game guides and updates", href: "/updates/index.html" },
    { label: "CrownX waitlist", href: "/crownx-waitlist" },
    { label: "TycoonX support", href: "/tyconx-support" },
    { label: "MafiaX support", href: "/mafiax-support" },
    { label: "CrownX support", href: "/crownx-support" },
  ],
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': 'https://www.ck-labs.de/#organization', name: 'CK Labs', url: 'https://www.ck-labs.de',
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', url: 'https://kurzai.com', availableLanguage: ['en', 'de', 'tr'] } },
    { '@type': 'WebSite', name: 'CK Labs Support', url: 'https://kurzai.com', publisher: { '@id': 'https://www.ck-labs.de/#organization' } },
  ],
};

export const revalidate = 900;
export const metadata = supportMetadata(support);

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SupportPage support={support}>
        <GameList />
        <div className="mx-auto w-full max-w-3xl px-4 pb-12 text-white"><LatestGuides /></div>
      </SupportPage>
    </>
  );
}
