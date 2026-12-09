import { readFile } from 'node:fs/promises';
import path from 'node:path';

// Serves the standalone CrownX account-deletion page (plain HTML + supabase-js from CDN).
// Rendered once at build time.
export const dynamic = 'force-static';

export async function GET() {
  const html = await readFile(path.join(process.cwd(), 'app/crownx-delete-account/delete-account.html'), 'utf8');
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
