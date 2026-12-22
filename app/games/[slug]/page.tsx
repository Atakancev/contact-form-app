import { notFound } from "next/navigation";
import GamePage, { gameMetadata, type Site } from "../../_gamepage/GamePage";
import { GAME_ORDER, type GameSlug } from "../../_gamepage/games";

const SITE: Site = {
  id: "kurzai",
  home: { label: "kurzai.com", href: "/" },
  legal: [{ label: "Impressum", href: "/impressum" }, { label: "Datenschutz", href: "/datenschutz" }],
};

export const dynamicParams = false;
export const generateStaticParams = () => GAME_ORDER.map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const valid = (s: string): s is GameSlug => (GAME_ORDER as string[]).includes(s);

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return valid(slug) ? gameMetadata(slug) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!valid(slug)) notFound();
  return <GamePage slug={slug} site={SITE} />;
}
