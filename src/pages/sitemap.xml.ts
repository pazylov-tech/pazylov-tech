// sitemap.xml for search engines: every public page, with the same URLs as the canonical links.
// Pack pages come from src/data/packs.ts, so a new pack shows up here by itself.
import type { APIRoute } from 'astro';
import { packs } from '../data/packs';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const paths = [
    '',
    'about/',
    'projects/',
    'wallpapers/',
    ...packs.filter((p) => p.slug).map((p) => `wallpapers/${p.slug}/`),
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(base + p, site)}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
