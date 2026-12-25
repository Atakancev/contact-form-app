// Pictures of the guides. Fetched by the server, so the engine never sees who visits the site; the CDN keeps them for a year.
const MEDIA = "https://schedulata.ck-labs.de/media/blog";

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const path = (await params).path.join("/");
  if (!/^[a-z0-9-]+\/[a-z0-9-]+\.(webp|jpg|png)$/.test(path)) return new Response("Not found", { status: 404 });
  const r = await fetch(`${MEDIA}/${path}`, { cache: "no-store", signal: AbortSignal.timeout(9000) });
  if (!r.ok) return new Response("Not found", { status: r.status === 404 ? 404 : 502 });
  return new Response(r.body, {
    headers: {
      "Content-Type": r.headers.get("content-type") ?? "image/jpeg",
      "Cache-Control": "public, max-age=2592000",
      "CDN-Cache-Control": "public, s-maxage=31536000",
    },
  });
}
