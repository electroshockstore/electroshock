import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, readAllProducts } from './lib/catalog.js';
import { buildRoutes, getIndexableRoutes } from './seo-routes.js';
import { absoluteUrl, categoryPath, productPath } from '../src/seo/paths.js';
import { SITE_URL } from '../src/seo/site.js';

const DIST = path.join(ROOT, 'dist');

const verifyFeedIdentifiers = (feed, products) => {
  const issues = [];
  const productsById = new Map(products.map((product) => [String(product.id), product]));
  const items = [...feed.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((match) => match[1]);

  for (const item of items) {
    const id = item.match(/<g:id>([^<]+)<\/g:id>/)?.[1];
    const product = productsById.get(id);
    if (!product) {
      issues.push('El feed contiene un producto sin ID de catálogo válido: ' + (id || '(vacío)'));
      continue;
    }

    const mpn = item.match(/<g:mpn>([^<]+)<\/g:mpn>/)?.[1];
    const gtin = item.match(/<g:gtin>([^<]+)<\/g:gtin>/)?.[1];
    const identifierExists = item.match(
      /<g:identifier_exists>(yes|no)<\/g:identifier_exists>/
    )?.[1];
    const expectedMpn = String(product.mpn || '').trim();
    const expectedGtin = String(product.gtin || '').trim();
    const hasVerifiedIdentifier = Boolean(expectedMpn || expectedGtin);

    if (mpn && mpn !== expectedMpn) {
      issues.push('El feed usa un MPN distinto al campo verificado para el producto ' + id);
    }
    if (gtin && gtin !== expectedGtin) {
      issues.push('El feed usa un GTIN distinto al campo verificado para el producto ' + id);
    }
    if (
      identifierExists === 'no' &&
      (product.identifierExists !== false || hasVerifiedIdentifier)
    ) {
      issues.push('identifier_exists=no sin confirmación en el producto ' + id);
    }
    if (identifierExists === 'yes' && !hasVerifiedIdentifier) {
      issues.push('identifier_exists=yes sin GTIN o MPN verificado en el producto ' + id);
    }
    if (hasVerifiedIdentifier && identifierExists !== 'yes') {
      issues.push('Falta identifier_exists=yes para el producto identificado ' + id);
    }
    if (product.identifierExists === false && identifierExists !== 'no') {
      issues.push('Falta identifier_exists=no confirmado para el producto ' + id);
    }
  }

  return issues;
};

const verifySeoBase = () => {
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
    issues.push(...verifyFeedIdentifiers(feed, readAllProducts()));
  }

  return {
    ok: issues.length === 0,
    issues,
    count: routes.length,
    categories: uniqueCategories.length,
    feedItems,
  };
};

export const verifySeo = () => {
  const base = verifySeoBase();
  if (!fs.existsSync(DIST)) return base;
  const issues = [...(base.issues || [])];
  const allRoutes = buildRoutes();
  const routePaths = new Set();
  const outputs = new Set();
  const catalogProducts = readAllProducts();

  for (const route of allRoutes) {
    if (routePaths.has(route.path)) {
      issues.push('Ruta duplicada: ' + route.path);
    }
    routePaths.add(route.path);

    const resolvedOutput = path.resolve(DIST, route.output);
    const relativeOutput = path.relative(DIST, resolvedOutput);
    if (
      relativeOutput === '..' ||
      relativeOutput.startsWith('..' + path.sep) ||
      path.isAbsolute(relativeOutput)
    ) {
      issues.push('Salida fuera de dist para ' + route.path);
      continue;
    }
    if (outputs.has(relativeOutput)) {
      issues.push('Archivo de salida duplicado: ' + relativeOutput);
    }
    outputs.add(relativeOutput);

    if (!fs.existsSync(resolvedOutput)) {
      issues.push('Falta HTML generado para ' + route.path);
      continue;
    }

    const html = fs.readFileSync(resolvedOutput, 'utf8');
    const titleCount = (html.match(/<title>/g) || []).length;
    const descriptionCount = (html.match(/<meta name="description"/g) || []).length;
    const canonicalCount = (html.match(/<link rel="canonical"/g) || []).length;
    const canonicalTag = html.match(/<link rel="canonical" href="([^"]+)"/);
    const robotsTag = html.match(/<meta name="robots" content="([^"]+)"/);
    const h1Count = (html.match(/<h1(?:\s[^>]*)?>/gi) || []).length;

    if (titleCount !== 1 || !/<title>[^<]+<\/title>/.test(html)) {
      issues.push('Title ausente o duplicado en ' + route.path);
    }
    if (descriptionCount !== 1 || !/<meta name="description" content="[^"]+"/.test(html)) {
      issues.push('Description ausente o duplicada en ' + route.path);
    }
    if (canonicalCount !== 1) {
      issues.push('Canonical ausente o duplicado en ' + route.path);
    } else if (!canonicalTag || canonicalTag[1] !== absoluteUrl(route.path, SITE_URL)) {
      issues.push('Canonical del HTML incorrecto en ' + route.path);
    }
    if (!robotsTag) {
      issues.push('Robots ausente en ' + route.path);
    } else if (robotsTag[1].includes('noindex') !== route.meta.robots.includes('noindex')) {
      issues.push('Robots no coincide con la política de ' + route.path);
    }
    if (h1Count !== 1) {
      issues.push('Se esperaba un único H1 en ' + route.path + ', se encontraron ' + h1Count);
    }
    if (route.meta.canonicalPath !== route.path) {
      issues.push('Canonical configurado no coincide con la ruta ' + route.path);
    }
    const hasHomeHeroPreload =
      html.includes('rel="preload" as="image"') &&
      html.includes('herologo-1264.avif') &&
      html.includes('media="(max-width: 1023px)"');
    if (route.kind === 'home' && !hasHomeHeroPreload) {
      issues.push('Falta preload responsivo de la imagen hero en inicio');
    }
    if (route.kind !== 'home' && hasHomeHeroPreload) {
      issues.push('El preload de la imagen hero debe limitarse a inicio');
    }

    const schemaScripts = [
      ...html.matchAll(
        /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
      ),
    ];
    const schemas = [];
    for (const script of schemaScripts) {
      try {
        schemas.push(JSON.parse(script[1]));
      } catch {
        issues.push('JSON-LD inválido en ' + route.path);
      }
    }
    const countType = (type) => schemas.filter((schema) => schema['@type'] === type).length;
    if (countType('Organization') !== 1) {
      issues.push('Organization JSON-LD debe aparecer una vez en ' + route.path);
    }
    if (countType('Product') !== (route.kind === 'product' ? 1 : 0)) {
      issues.push('Product JSON-LD no coincide con el tipo de ruta ' + route.path);
    }
    const needsBreadcrumb = route.kind === 'category' || route.kind === 'product';
    if (countType('BreadcrumbList') !== (needsBreadcrumb ? 1 : 0)) {
      issues.push('BreadcrumbList JSON-LD no coincide con ' + route.path);
    }
    if (countType('WebSite') !== (route.kind === 'home' ? 1 : 0)) {
      issues.push('WebSite JSON-LD no coincide con ' + route.path);
    }

    if (route.kind === 'category') {
      const products = catalogProducts.filter(
        (product) => categoryPath(product.category) === route.path
      );
      for (const product of products) {
        if (!html.includes('href="' + productPath(product) + '"')) {
          issues.push('Falta enlace rastreable al producto ' + productPath(product));
        }
      }
    }
  }

  const home = allRoutes.find((route) => route.kind === 'home');
  if (home) {
    const homePath = path.join(DIST, home.output);
    if (fs.existsSync(homePath)) {
      const homeHtml = fs.readFileSync(homePath, 'utf8');
      for (const route of allRoutes.filter((item) => item.kind === 'category')) {
        if (!homeHtml.includes('href="' + route.path + '"')) {
          issues.push('Falta enlace de inicio a la categoría ' + route.path);
        }
      }
    }
  }

  const notFoundPath = path.join(DIST, '404.html');
  if (!fs.existsSync(notFoundPath)) {
    issues.push('Falta dist/404.html');
  } else if (!/<meta name="robots" content="noindex/.test(fs.readFileSync(notFoundPath, 'utf8'))) {
    issues.push('404.html debe declarar noindex');
  }

  const allIssues = [...new Set(issues)];
  return {
    ...base,
    ok: allIssues.length === 0,
    issues: allIssues,
    generatedRoutes: allRoutes.length,
  };
};

const main = () => {
  const result = verifySeo();
  if (!result.ok) {
    console.error('❌ Verificación SEO falló');
    for (const issue of result.issues) console.error(` - ${issue}`);
    process.exit(1);
  }
  const generated = result.generatedRoutes ?? result.count;
  const noindex = Math.max(0, generated - result.count);
  console.log(
    `✅ SEO verificado: ${generated} HTML (${result.count} indexables, ${noindex} noindex), ${result.categories} categorías enlazadas desde la home, ${result.feedItems} productos en el feed`
  );
};

const entryPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
const modulePath = path.resolve(fileURLToPath(import.meta.url));

if (entryPath === modulePath) {
  main();
}
