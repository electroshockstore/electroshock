import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from './lib/catalog.js';
import { buildRoutes } from './seo-routes.js';
import { applyDocumentMeta } from '../src/seo/document.js';
import { CATEGORY_FILES } from '../src/data/categoryFiles.js';
import { getCategoryFromSlug } from '../src/utils/slugify.js';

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
  conditions: 'src/pages/CondicionesVenta.jsx',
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

// Critical data/branch chunks the boot awaits before the first React render.
const bootModulesForRoute = (route) => {
  if (!route) return [];

  if (route.kind === 'home') {
    // routeBoot selects the active branch by viewport. Preloading both here
    // downloads the unused branch before that selection can run. The hero
    // is shared by both branches and remains critical for the first paint.
    return ['src/components/Home/DesktopLanding/ShowcaseHero.jsx'];
  }

  if (route.kind === 'category' || route.kind === 'product') {
    const match = /^\/categoria\/([^/]+)/.exec(route.path || '');
    if (!match) return [];
    const category = getCategoryFromSlug(decodeURIComponent(match[1]));
    const file = category ? CATEGORY_FILES[category] : null;
    return file ? [`src/data/categories/${file}.json`] : [];
  }

  if (route.kind === 'search') {
    return Object.values(CATEGORY_FILES).map((file) => `src/data/categories/${file}.json`);
  }

  return [];
};

export const preloadRouteChunks = (html, route, manifest) => {
  if (!html.includes('</head>')) return html;

  const moduleIds = [ROUTE_MODULES[route?.kind], ...bootModulesForRoute(route)].filter(Boolean);
  if (!moduleIds.length) return html;

  const seenFiles = new Set();
  const files = [];
  moduleIds.forEach((moduleId) => {
    collectChunkFiles(manifest, moduleId).forEach((file) => {
      if (seenFiles.has(file) || html.includes(file)) return;
      seenFiles.add(file);
      files.push(file);
    });
  });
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
