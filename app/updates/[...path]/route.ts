import { ENGINE } from "../../_guides/guides";

// Every page under /updates (articles, overview, RSS, sitemap) comes from the engine and is kept here for five minutes.
export const dynamic = "force-static";
export const revalidate = 300;
export const dynamicParams = true;
export const generateStaticParams = () => [];

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const path = (await params).path.join("/");
  if (!/^[a-z0-9/-]+\.(html|xml)$/.test(path)) return new Response("Not found", { status: 404 });
  const r = await fetch(`${ENGINE}/${path}`, { redirect: "manual", next: { revalidate: 300 }, signal: AbortSignal.timeout(9000) });
  // Throwing keeps the last good copy online while the engine has a problem.
  if (r.status >= 500) throw new Error(`Guides engine answered ${r.status}`);
  const location = r.headers.get("location");
  if (location) return new Response(null, { status: 308, headers: { Location: location } });
  return new Response(await r.text(), {
    status: r.status,
    headers: { "Content-Type": r.headers.get("content-type") ?? "text/html; charset=utf-8" },
  });
}
