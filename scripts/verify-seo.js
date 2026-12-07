import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, readAllProducts } from './lib/catalog.js';
import { getIndexableRoutes } from './seo-routes.js';
import { absoluteUrl } from '../src/seo/paths.js';
import { SITE_URL } from '../src/seo/site.js';

const DIST = path.join(ROOT, 'dist');

export const verifySeo = () => {
  const issues = [];
  const routes = getIndexableRoutes();
  const sitemapPath = path.join(DIST, 'sitemap.xml');

  if (!fs.existsSync(sitemapPath)) {
    return { ok: false, issues: ['Falta dist/sitemap.xml'] };
  }

  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expected = routes.map((route) =>
    absoluteUrl(route.path === '/' ? '/' : route.path, SITE_URL)
  );

  const duplicates = sitemapUrls.filter((url, index) => sitemapUrls.indexOf(url) !== index);
  if (duplicates.length > 0) {
    issues.push(`URLs duplicadas en sitemap: ${[...new Set(duplicates)].join(', ')}`);
  }

  const missingFromSitemap = expected.filter((url) => !sitemapUrls.includes(url));
  const extraInSitemap = sitemapUrls.filter((url) => !expected.includes(url));
  if (missingFromSitemap.length > 0) {
    issues.push(`Faltan en sitemap: ${missingFromSitemap.slice(0, 5).join(', ')}`);
  }
  if (extraInSitemap.length > 0) {
    issues.push(`Sobran en sitemap: ${extraInSitemap.slice(0, 5).join(', ')}`);
  }

  for (const route of routes) {
    const file = path.join(DIST, route.output);
    if (!fs.existsSync(file)) {
      issues.push(`Falta HTML para ${route.path}`);
      continue;
    }

    const html = fs.readFileSync(file, 'utf8');
    const canonical = absoluteUrl(route.path, SITE_URL);
    if (!html.includes(`<link rel="canonical" href="${canonical}" />`)) {
      issues.push(`Canonical incorrecto en ${route.path}`);
    }
    if (/<meta name="robots" content="[^"]*noindex/.test(html)) {
      issues.push(`Meta robots noindex en ruta indexable ${route.path}`);
    }
    if (!html.includes('id="org-schema"')) {
      issues.push(`Falta Organization JSON-LD en ${route.path}`);
    }
    if (route.kind === 'product' && !html.includes('id="product-schema"')) {
      issues.push(`Falta Product JSON-LD en ${route.path}`);
    }
  }

  const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  const categories = [...home.matchAll(/href="(\/categoria\/[^"/]+)"/g)].map((m) => m[1]);
  const uniqueCategories = [...new Set(categories)];
  if (uniqueCategories.length < 14) {
    issues.push(
      `La home no enlaza las 14 categorías (encontradas ${uniqueCategories.length})`
    );
  }

  const feedPath = path.join(DIST, 'merchant-feed.xml');
  let feedItems = 0;
  if (!fs.existsSync(feedPath)) {
    issues.push('Falta dist/merchant-feed.xml');
  } else {
    const feed = fs.readFileSync(feedPath, 'utf8');
    feedItems = (feed.match(/<item>/g) || []).length;
    if (feedItems !== readAllProducts().length) {
      issues.push(
        `El feed tiene ${feedItems} productos y el catálogo ${readAllProducts().length}`
      );
    }
  }

  return {
    ok: issues.length === 0,
    issues,
    count: routes.length,
    categories: uniqueCategories.length,
    feedItems,
  };
};

const main = () => {
  const result = verifySeo();
  if (!result.ok) {
    console.error('❌ Verificación SEO falló');
    for (const issue of result.issues) console.error(` - ${issue}`);
    process.exit(1);
  }
  console.log(
    `✅ SEO verificado: ${result.count} rutas indexables, ${result.categories} categorías enlazadas desde la home, ${result.feedItems} productos en el feed`
  );
};

const entryPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
const modulePath = path.resolve(fileURLToPath(import.meta.url));

if (entryPath === modulePath) {
  main();
}
