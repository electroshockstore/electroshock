import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { applyDocumentMeta } from '../../src/seo/document.js';
import { buildRoutes, getIndexableRoutes } from '../seo-routes.js';
import { preloadRouteChunks } from '../prerender.js';
import { buildMerchantFeed, buildFeedItemXml } from '../generate-merchant-feed.js';
import { readCategories } from '../lib/catalog.js';

const catalog = readCategories();
const catalogProducts = catalog.flatMap((category) => category.products);

const template = `<!doctype html>
<html lang="es">
  <head>
    <title>Viejo</title>
    <meta name="description" content="viejo" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.electroshock.com.ar/" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://www.electroshock.com.ar/" />
    <meta property="og:title" content="Viejo" />
    <meta property="og:description" content="viejo" />
    <meta property="og:image" content="https://www.electroshock.com.ar/logotipo_tiny.webp" />
    <meta property="og:image:alt" content="ElectroShock" />
    <meta property="og:site_name" content="ElectroShock" />
    <meta property="og:locale" content="es_AR" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:url" content="https://www.electroshock.com.ar/" />
    <meta name="twitter:title" content="Viejo" />
    <meta name="twitter:description" content="viejo" />
    <meta name="twitter:image" content="https://www.electroshock.com.ar/logotipo_tiny.webp" />
    <meta name="twitter:image:alt" content="ElectroShock" />
  </head>
  <body>
    <div id="root"></div>
    <div id="portal-root"></div>
  </body>
</html>`;

describe('applyDocumentMeta', () => {
  it('replaces route metadata and injects JSON-LD plus the static body', () => {
    const html = applyDocumentMeta(
      template,
      {
        title: 'Memorias RAM | ElectroShock',
        description: 'Memorias DDR4 y DDR5.',
        canonicalPath: '/categoria/memorias-ram',
        robots: 'index, follow, max-image-preview:large',
        image: '/logotipo_tiny.webp',
        imageAlt: 'Memorias RAM',
        type: 'website',
        twitterCard: 'summary_large_image',
      },
      {
        jsonLd: [{ id: 'org-schema', data: { '@type': 'Organization' } }],
        bodyHtml: '<main><h1>Memorias RAM</h1></main>',
      }
    );

    expect(html).toContain('<title>Memorias RAM | ElectroShock</title>');
    expect(html).toContain(
      '<link rel="canonical" href="https://www.electroshock.com.ar/categoria/memorias-ram" />'
    );
    expect(html).toContain('content="index, follow, max-image-preview:large"');
    expect(html).toContain('id="org-schema"');
    expect(html).toContain('<div id="root"></div><noscript id="seo-fallback">');
    expect(html).toContain('<main><h1>Memorias RAM</h1></main>');
    expect(html).not.toContain('<div id="root"><main');
    expect(html.match(/<title>/g)).toHaveLength(1);
  });

  it('fails when the base HTML has no head', () => {
    expect(() => applyDocumentMeta('<html></html>', { title: 'x' })).toThrow(/<\/head>/);
  });

  it('escapes JSON-LD so catalog text cannot close the script element', () => {
    const html = applyDocumentMeta(
      template,
      {
        title: 'Producto',
        description: 'Descripción',
        canonicalPath: '/categoria/procesadores/producto',
        robots: 'index, follow',
        image: '/logotipo_tiny.webp',
        type: 'product',
      },
      {
        jsonLd: [
          {
            id: 'product-schema',
            data: { name: '</script><script>alert(1)</script>', note: 'a & b' },
          },
        ],
      }
    );

    expect(html).not.toContain('</script><script>alert(1)');
    expect(html).toContain('\\u003c/script\\u003e');
    expect(html).toContain('\\u0026');

    const json = html.match(
      /<script[^>]*id="product-schema"[^>]*>([\s\S]*?)<\/script>/
    )?.[1];
    expect(JSON.parse(json).name).toBe('</script><script>alert(1)</script>');
  });
});

describe('prerender routes', () => {
  const routes = buildRoutes();
  const indexable = getIndexableRoutes();

  it('includes home, pickup, conditions, every category and every product', () => {
    expect(routes.filter((route) => route.kind === 'home')).toHaveLength(1);
    expect(routes.filter((route) => route.kind === 'pickup')).toHaveLength(1);
    expect(routes.filter((route) => route.kind === 'conditions')).toHaveLength(1);
    expect(routes.filter((route) => route.kind === 'category')).toHaveLength(catalog.length);
    expect(routes.filter((route) => route.kind === 'product')).toHaveLength(catalogProducts.length);
    expect(routes).toHaveLength(catalog.length + catalogProducts.length + 5);
  });

  it('prerenders the sale conditions page with the shared sections and pickup points', () => {
    const conditions = routes.find((route) => route.kind === 'conditions');

    expect(conditions.path).toBe('/condiciones-de-venta');
    expect(conditions.output).toBe('condiciones-de-venta.html');
    expect(conditions.meta.canonicalPath).toBe('/condiciones-de-venta');
    expect(conditions.meta.robots).toContain('index');
    expect(conditions.body).toContain('NO PERMUTO');
    expect(conditions.body).toContain('Bingo BZ Cruce');
    expect(conditions.body).toContain('Envíos a todo el país');
    expect(conditions.body).toContain('PAGOS POR ADELANTADO');
    expect(conditions.body).toContain('Preguntas frecuentes');
    expect(conditions.body).toContain('¿Hacen envíos a todo el país?');
  });

  it('keeps search and builder out of the indexable set', () => {
    expect(indexable).toHaveLength(routes.length - 2);
    expect(indexable.some((route) => route.path === '/buscar')).toBe(false);
    expect(indexable.some((route) => route.path === '/armatupc')).toBe(false);
  });

  it('produces unique output files', () => {
    const outputs = routes.map((route) => route.output);
    expect(new Set(outputs).size).toBe(outputs.length);
  });

  it('links all categories from the home body', () => {
    const home = routes.find((route) => route.kind === 'home');
    const links = [...home.body.matchAll(/href="(\/categoria\/[^"]+)"/g)].map((m) => m[1]);

    expect(new Set(links).size).toBe(catalog.length);
  });
});

describe('route chunk preload', () => {
  const manifest = {
    'src/pages/Catalog.jsx': {
      file: 'assets/Catalog.js',
      imports: ['_CategoryFilter-abc.js'],
    },
    '_CategoryFilter-abc.js': { file: 'assets/CategoryFilter.js' },
    'src/pages/ProductDetailPage.jsx': { file: 'assets/ProductDetail.js' },
    'src/pages/PuntosRetiro.jsx': { file: 'assets/PuntosRetiro.js' },
    'src/pages/CondicionesVenta.jsx': { file: 'assets/CondicionesVenta.js' },
    'src/pages/PCBuilder.jsx': { file: 'assets/PCBuilder.js' },
  };

  it('preloads the page chunk and its static imports before the bundle runs', () => {
    const html = preloadRouteChunks('<head></head>', { kind: 'category' }, manifest);

    expect(html).toContain('rel="modulepreload"');
    expect(html).toContain('/assets/Catalog.js');
    expect(html).toContain('/assets/CategoryFilter.js');
    expect(html).toContain('</head>');
  });

  it('preloads the product page chunk for product routes', () => {
    const html = preloadRouteChunks('<head></head>', { kind: 'product' }, manifest);

    expect(html).toContain('/assets/ProductDetail.js');
    expect(html).not.toContain('/assets/Catalog.js');
  });

  it('preloads the conditions page chunk for the conditions route', () => {
    const html = preloadRouteChunks('<head></head>', { kind: 'conditions' }, manifest);

    expect(html).toContain('/assets/CondicionesVenta.js');
  });

  it('preloads the shared home hero without downloading both landing branches', () => {
    const homeManifest = {
      ...manifest,
      'src/components/Home/DesktopLanding/index.jsx': {
        file: 'assets/DesktopLanding.js',
        imports: ['_ShowcaseHero.js'],
      },
      'src/components/Home/MobileHomeExperience.jsx': {
        file: 'assets/MobileHomeExperience.js',
        imports: ['_ShowcaseHero.js'],
      },
        'src/components/Home/DesktopLanding/ShowcaseHero.jsx': { file: 'assets/ShowcaseHero.js' },
      '_ShowcaseHero.js': { file: 'assets/ShowcaseHero.js' },
    };
    const html = preloadRouteChunks('<head></head>', { kind: 'home' }, homeManifest);

    expect(html).not.toContain('/assets/DesktopLanding.js');
    expect(html).not.toContain('/assets/MobileHomeExperience.js');
    expect(html.match(/ShowcaseHero\.js/g)).toHaveLength(1);
  });

  it('preloads the category data chunk for category and product routes', () => {
    const dataManifest = {
      ...manifest,
      'src/data/categories/teclados.json': { file: 'assets/teclados.js' },
    };

    const categoryHtml = preloadRouteChunks(
      '<head></head>',
      { kind: 'category', path: '/categoria/teclados' },
      dataManifest
    );
    expect(categoryHtml).toContain('/assets/teclados.js');

    const productHtml = preloadRouteChunks(
      '<head></head>',
      { kind: 'product', path: '/categoria/teclados/redragon-combo' },
      dataManifest
    );
    expect(productHtml).toContain('/assets/teclados.js');
  });

  it('leaves the document untouched when boot modules are not in the manifest', () => {
    expect(preloadRouteChunks('<head></head>', { kind: 'home' }, manifest)).toBe('<head></head>');
  });

  it('leaves the document untouched when the manifest is missing', () => {
    expect(preloadRouteChunks('<head></head>', { kind: 'category' }, null)).toBe('<head></head>');
  });
});

describe('home first paint', () => {
  it('declares a light canvas before the bundle runs', () => {
    const template = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');

    expect(template).toContain('<meta name="color-scheme" content="light" />');
    expect(template).toContain('html{background-color:#e4e4e4;color-scheme:light}');
  });

  it('preloads the hero image for desktop as well as mobile', () => {
    const home = buildRoutes().find((route) => route.kind === 'home');
    const media = home.preloadImages.map((image) => image.media);

    expect(media).toContain('(max-width: 1023px)');
    expect(media).toContain('(min-width: 1024px)');
  });

  it('preloads the hero image with the same sizes the hero component requests', () => {
    const home = buildRoutes().find((route) => route.kind === 'home');
    const desktop = home.preloadImages.find((image) => image.media === '(min-width: 1024px)');

    expect(desktop.imagesizes).toBe('96vw');
    expect(desktop.imagesrcset).toContain('herologo-1264.avif 1264w');
  });

  it('serves every preloaded webfont from the same origin', () => {
    const template = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
    const preloads = [...template.matchAll(/rel="preload" as="font"[^>]*href="([^"]+)"/g)].map(
      (match) => match[1]
    );

    expect(template).not.toContain('fonts.googleapis.com');
    expect(template).not.toContain('fonts.gstatic.com');
    expect(preloads.length).toBeGreaterThan(0);
    for (const href of preloads) {
      expect(existsSync(new URL(`../../public${href}`, import.meta.url))).toBe(true);
    }
  });
});

describe('merchant feed', () => {
  const baseProduct = {
    id: 999,
    name: 'Producto de prueba',
    brand: 'Marca',
    category: 'Mouse',
    price: 1000,
    stock: 1,
    images: ['/images/test.webp'],
  };

  it('includes every product with absolute link and price', () => {
    const { xml, count, productsWithoutVerifiedIdentifiers } = buildMerchantFeed();
    const withoutVerifiedIdentifiers = catalogProducts.filter(
      (product) => !String(product.gtin || '').trim() && !String(product.mpn || '').trim()
    );

    expect(count).toBe(catalogProducts.length);
    expect(productsWithoutVerifiedIdentifiers).toBe(withoutVerifiedIdentifiers.length);
    expect(xml).toContain('<g:id>300</g:id>');
    expect(xml).toContain('https://www.electroshock.com.ar/categoria/procesadores/');
    expect(xml).toContain(' ARS</g:price>');
    expect(xml).not.toContain('undefined');
    expect(xml).not.toContain('<g:mpn>');
    expect(xml).not.toContain('<g:identifier_exists>');
  });

  it('publishes explicit GTIN and MPN with identifier_exists=yes', () => {
    const xml = buildFeedItemXml({
      ...baseProduct,
      gtin: '0123456789012',
      mpn: 'MPN-123',
    });

    expect(xml).toContain('<g:gtin>0123456789012</g:gtin>');
    expect(xml).toContain('<g:mpn>MPN-123</g:mpn>');
    expect(xml).toContain('<g:identifier_exists>yes</g:identifier_exists>');
  });

  it('only emits identifier_exists=no when the catalog confirmed it', () => {
    const confirmed = buildFeedItemXml({ ...baseProduct, identifierExists: false });
    const unconfirmed = buildFeedItemXml(baseProduct);

    expect(confirmed).toContain('<g:identifier_exists>no</g:identifier_exists>');
    expect(unconfirmed).not.toContain('<g:identifier_exists>');
  });
});
