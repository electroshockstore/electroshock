import { describe, it, expect } from 'vitest';
import { applyDocumentMeta } from '../../src/seo/document.js';
import { buildRoutes, getIndexableRoutes } from '../seo-routes.js';
import { buildMerchantFeed } from '../generate-merchant-feed.js';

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
    expect(html).toContain('<div id="root"><main><h1>Memorias RAM</h1></main></div>');
    expect(html.match(/<title>/g)).toHaveLength(1);
  });

  it('fails when the base HTML has no head', () => {
    expect(() => applyDocumentMeta('<html></html>', { title: 'x' })).toThrow(/<\/head>/);
  });
});

describe('prerender routes', () => {
  const routes = buildRoutes();
  const indexable = getIndexableRoutes();

  it('includes home, pickup, every category and every product', () => {
    expect(routes.filter((route) => route.kind === 'home')).toHaveLength(1);
    expect(routes.filter((route) => route.kind === 'pickup')).toHaveLength(1);
    expect(routes.filter((route) => route.kind === 'category')).toHaveLength(14);
    expect(routes.filter((route) => route.kind === 'product')).toHaveLength(188);
    expect(routes).toHaveLength(206);
  });

  it('keeps search and builder out of the indexable set', () => {
    expect(indexable).toHaveLength(204);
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

    expect(new Set(links).size).toBe(14);
  });
});

describe('merchant feed', () => {
  it('includes every product with absolute link and price', () => {
    const { xml, count } = buildMerchantFeed();

    expect(count).toBe(188);
    expect(xml).toContain('<g:id>300</g:id>');
    expect(xml).toContain('https://www.electroshock.com.ar/categoria/procesadores/');
    expect(xml).toContain(' ARS</g:price>');
    expect(xml).not.toContain('undefined');
  });
});
