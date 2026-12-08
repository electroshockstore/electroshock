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

// La home pinta su hero desde el bundle de entrada; el resto de las rutas
// resuelven su página con import() dinámico. Precargar ese chunk en el HTML
// hace que la descarga arranque en paralelo al bundle y no después de montar React.
const ROUTE_MODULES = {
  category: 'src/pages/Catalog.jsx',
  search: 'src/pages/Catalog.jsx',
  product: 'src/pages/ProductDetailPage.jsx',
  pickup: 'src/pages/PuntosRetiro.jsx',
  builder: 'src/pages/PCBuilder.jsx',
};

const collectChunkFiles = (manifest, moduleId) => {
  const files = [];
  const seen = new Set();
  const walk = (id) => {
    const entry = manifest?.[id];
    if (!entry || seen.has(id)) return;
    seen.add(id);
    if (entry.file) files.push(entry.file);
    (entry.imports || []).forEach(walk);
  };
  walk(moduleId);
  return files;
};

export const preloadRouteChunks = (html, route, manifest) => {
  const moduleId = ROUTE_MODULES[route?.kind];
  if (!moduleId || !html.includes('</head>')) return html;

  const files = collectChunkFiles(manifest, moduleId).filter(
    (file) => !html.includes(file)
  );
  if (!files.length) return html;

  const links = files
    .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`)
    .join('\n    ');

  return html.replace('</head>', `    ${links}\n  </head>`);
};

export const main = () => {
  if (!fs.existsSync(TEMPLATE)) {
    console.error(' No existe dist/index.html. Corré vite build primero.');
    process.exit(1);
  }

  const template = fs.readFileSync(TEMPLATE, 'utf8');
  const manifestPath = path.join(DIST, '.vite', 'manifest.json');
  const manifest = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    : null;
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
    const rendered = renderRoute(template, route);
    const html = preloadRouteChunks(rendered, route, manifest);
    if (!html.includes('</html>')) {
      throw new Error(`HTML incompleto para ${route.path}`);
    }

    const target = path.join(DIST, route.output);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);

    if (!route.meta.robots.includes('noindex')) indexable += 1;
  }

  fs.rmSync(path.join(DIST, '.vite'), { recursive: true, force: true });

  console.log(
    ` Prerender SEO: ${routes.length} rutas (${indexable} indexables, ${routes.length - indexable} noindex)`
  );
};

const entryPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
const modulePath = path.resolve(fileURLToPath(import.meta.url));

if (entryPath === modulePath) {
  try {
    main();
  } catch (error) {
    console.error(` Error en prerender: ${error.message}`);
    process.exit(1);
  }
}
