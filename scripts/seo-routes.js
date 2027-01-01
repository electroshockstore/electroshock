import path from 'node:path';
import { readCategories } from './lib/catalog.js';
import {
  builderMetadata,
  categoryMetadata,
  conditionsMetadata,
  homeMetadata,
  pickupMetadata,
  productMetadata,
  searchMetadata,
} from '../src/seo/metadata.js';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildProductSchema,
  buildWebsiteSchema,
} from '../src/seo/schema.js';
import { absoluteUrl, categoryPath, productPath } from '../src/seo/paths.js';
import {
  renderCategoryBody,
  renderConditionsBody,
  renderHomeBody,
  renderMinimalBody,
  renderPickupBody,
  renderProductBody,
} from '../src/seo/render.js';
import { BUILDER_PATH, CONDITIONS_PATH, SITE_URL } from '../src/seo/site.js';

const organization = () => ({
  id: 'org-schema',
  data: buildOrganizationSchema(),
});

const breadcrumb = (items) => ({
  id: 'breadcrumb-schema',
  data: buildBreadcrumbSchema(
    items.map((item) => ({ name: item.name, url: absoluteUrl(item.path, SITE_URL) }))
  ),
});

export const buildRoutes = () => {
  const categories = readCategories();
  const categoryNames = categories.map((category) => category.name);
  const routes = [];

  routes.push({
    kind: 'home',
    path: '/',
    output: 'index.html',
    meta: homeMetadata(),
    preloadImages: [
      {
        href: '/images/hero/herologo-1264.avif',
        type: 'image/avif',
        media: '(max-width: 1023px)',
        imagesrcset:
          '/images/hero/herologo-640.avif 640w, /images/hero/herologo-960.avif 960w, /images/hero/herologo-1264.avif 1264w',
        imagesizes: '(max-width: 639px) 120vw, 62vw',
      },
      {
        href: '/images/hero/herologo-1264.avif',
        type: 'image/avif',
        media: '(min-width: 1024px)',
        imagesrcset:
          '/images/hero/herologo-640.avif 640w, /images/hero/herologo-960.avif 960w, /images/hero/herologo-1264.avif 1264w',
        imagesizes: '96vw',
      },
    ],
    body: renderHomeBody(categoryNames),
    jsonLd: [
      organization(),
      { id: 'website-schema', data: buildWebsiteSchema() },
    ],
  });

  routes.push({
    kind: 'pickup',
    path: '/puntos-de-retiro',
    output: 'puntos-de-retiro.html',
    meta: pickupMetadata(),
    body: renderPickupBody(categoryNames),
    jsonLd: [organization()],
  });

  routes.push({
    kind: 'conditions',
    path: CONDITIONS_PATH,
    output: 'condiciones-de-venta.html',
    meta: conditionsMetadata(),
    body: renderConditionsBody(categoryNames),
    jsonLd: [organization()],
  });

  for (const category of categories) {
    routes.push({
      kind: 'category',
      path: categoryPath(category.name),
      output: path.join('categoria', `${categoryPath(category.name).split('/').pop()}.html`),
      meta: categoryMetadata(category.name, category.products.length),
      body: renderCategoryBody(category.name, category.products, categoryNames),
      jsonLd: [
        organization(),
        breadcrumb([
          { name: 'Inicio', path: '/' },
          { name: category.name, path: categoryPath(category.name) },
        ]),
      ],
    });

    for (const product of category.products) {
      if (!product?.name || !product?.brand || !product?.category) continue;
      const productUrl = `${SITE_URL}${productPath(product)}`;
      routes.push({
        kind: 'product',
        path: productPath(product),
        output: path.join(
          'categoria',
          categoryPath(category.name).split('/').pop(),
          `${productPath(product).split('/').pop()}.html`
        ),
        meta: productMetadata(product),
        body: renderProductBody(product, categoryNames),
        jsonLd: [
          organization(),
          { id: 'product-schema', data: buildProductSchema(product, productUrl) },
          breadcrumb([
            { name: 'Inicio', path: '/' },
            { name: product.category, path: categoryPath(product.category) },
            { name: product.name, path: productPath(product) },
          ]),
        ],
      });
    }
  }

  routes.push({
    kind: 'search',
    path: '/buscar',
    output: 'buscar.html',
    meta: searchMetadata(),
    body: renderMinimalBody(
      'Buscar productos',
      'Usá el buscador del catálogo para encontrar componentes y periféricos.',
      categoryNames
    ),
    jsonLd: [organization()],
  });

  routes.push({
    kind: 'builder',
    path: BUILDER_PATH,
    output: 'armatupc.html',
    meta: builderMetadata(),
    body: renderMinimalBody(
      'Armá tu PC',
      'Configurá tu PC con componentes compatibles del catálogo de ElectroShock.',
      categoryNames
    ),
    jsonLd: [organization()],
  });

  return routes;
};

export const getIndexableRoutes = () =>
  buildRoutes().filter((route) => !route.meta.robots.includes('noindex'));

export const EXCLUDED_ROUTES = [
  '/buscar (noindex)',
  '/armatupc (noindex)',
  '/producto/:id (alias redirigido)',
  'filtros y combinaciones de orden (sin URL indexable)',
];
