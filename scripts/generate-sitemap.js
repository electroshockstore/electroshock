import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from './lib/catalog.js';
import { EXCLUDED_ROUTES, getIndexableRoutes } from './seo-routes.js';
import { SITE_URL } from '../src/seo/site.js';

const escapeXml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const buildSitemap = () => {
  const routes = getIndexableRoutes();
  const seen = new Set();
  const urls = [];

  for (const route of routes) {
    const loc = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
    if (seen.has(loc)) continue;
    seen.add(loc);
    urls.push(loc);
  }

  urls.sort((a, b) => a.localeCompare(b));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`).join('\n')}
</urlset>`;

  return { xml, urls };
};

const main = () => {
  const { xml, urls } = buildSitemap();

  const distPath = path.join(ROOT, 'dist');
  fs.mkdirSync(distPath, { recursive: true });
  fs.writeFileSync(path.join(distPath, 'sitemap.xml'), xml);

  console.log(`✅ Sitemap: ${urls.length} URLs indexables`);
  console.log(`   Omitidas: ${EXCLUDED_ROUTES.join(' · ')}`);
};

const entryPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
const modulePath = path.resolve(fileURLToPath(import.meta.url));

if (entryPath === modulePath) {
  main();
}
