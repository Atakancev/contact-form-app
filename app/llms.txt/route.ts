import { ENGINE } from "../_guides/guides";

export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  const r = await fetch(`${ENGINE}/llms.txt`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error(`Guides engine answered ${r.status}`);
  return new Response(await r.text(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
