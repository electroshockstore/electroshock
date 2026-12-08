import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from './lib/catalog.js';
import { buildRoutes } from './seo-routes.js';
import { applyDocumentMeta } from '../src/seo/document.js';

const DIST = path.join(ROOT, 'dist');
const TEMPLATE = path.join(DIST, 'index.html');

export const renderRoute = (template, route) =>
  applyDocumentMeta(template, route.meta, {
    jsonLd: route.jsonLd,
    bodyHtml: route.body,
    preloadImages: route.preloadImages,
  });

export const main = () => {
  if (!fs.existsSync(TEMPLATE)) {
    console.error('❌ No existe dist/index.html. Corré vite build primero.');
    process.exit(1);
  }

  const template = fs.readFileSync(TEMPLATE, 'utf8');
  const routes = buildRoutes();
  const outputs = new Map();

  for (const route of routes) {
    if (outputs.has(route.output)) {
      throw new Error(
        `Salida duplicada "${route.output}" para ${route.path} y ${outputs.get(route.output)}`
      );
    }
    outputs.set(route.output, route.path);
  }

  let indexable = 0;
  for (const route of routes) {
    const html = renderRoute(template, route);
    if (!html.includes('</html>')) {
      throw new Error(`HTML incompleto para ${route.path}`);
    }

    const target = path.join(DIST, route.output);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);

    if (!route.meta.robots.includes('noindex')) indexable += 1;
  }

  console.log(
    `✅ Prerender SEO: ${routes.length} rutas (${indexable} indexables, ${routes.length - indexable} noindex)`
  );
};

const entryPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
const modulePath = path.resolve(fileURLToPath(import.meta.url));

if (entryPath === modulePath) {
  try {
    main();
  } catch (error) {
    console.error(`❌ Error en prerender: ${error.message}`);
    process.exit(1);
  }
}
