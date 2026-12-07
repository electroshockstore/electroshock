import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, readAllProducts } from './lib/catalog.js';
import { absoluteUrl, productPath } from '../src/seo/paths.js';
import { DELIVERY_NOTE, SITE_URL } from '../src/seo/site.js';

const escapeXml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const absoluteImage = (image) =>
  image?.startsWith('http') ? image : `${SITE_URL}${image || ''}`;

const formatPrice = (price) => {
  const value = Number(price);
  return Number.isFinite(value) && value > 0 ? `${value.toFixed(2)} ARS` : null;
};

export const buildFeedItemXml = (product) => {
  const price = formatPrice(product.price);
  if (!price || !product.images?.length) return null;

  const link = absoluteUrl(productPath(product), SITE_URL);
  const description = `${product.description || product.name}. ${DELIVERY_NOTE}`;
  const images = product.images.filter(Boolean);
  const gtin = String(product.gtin || '').trim();
  const mpn = String(product.mpn || '').trim();
  const hasVerifiedIdentifier = Boolean(gtin || mpn);
  const explicitlyHasNoIdentifier =
    product.identifierExists === false && !hasVerifiedIdentifier;

  return `    <item>
      <g:id>${escapeXml(product.id)}</g:id>
      <g:title>${escapeXml(product.name)}</g:title>
      <g:description>${escapeXml(description)}</g:description>
      <g:link>${escapeXml(link)}</g:link>
      <g:image_link>${escapeXml(absoluteImage(images[0]))}</g:image_link>
${images
  .slice(1, 4)
  .map((image) => `      <g:additional_image_link>${escapeXml(absoluteImage(image))}</g:additional_image_link>`)
  .join('\n')}
      <g:availability>${Number(product.stock) > 0 ? 'in_stock' : 'out_of_stock'}</g:availability>
      <g:price>${escapeXml(price)}</g:price>
      <g:condition>${product.isUsed ? 'used' : 'new'}</g:condition>
      <g:brand>${escapeXml(product.brand)}</g:brand>
${gtin ? `      <g:gtin>${escapeXml(gtin)}</g:gtin>` : ''}
${mpn ? `      <g:mpn>${escapeXml(mpn)}</g:mpn>` : ''}
${hasVerifiedIdentifier ? '      <g:identifier_exists>yes</g:identifier_exists>' : ''}
${explicitlyHasNoIdentifier ? '      <g:identifier_exists>no</g:identifier_exists>' : ''}
      <g:product_type>${escapeXml(product.category)}</g:product_type>
    </item>`;
};

export const buildMerchantFeed = () => {
  const products = readAllProducts();
  const items = products.map(buildFeedItemXml).filter(Boolean);
  const productsWithoutVerifiedIdentifiers = products.filter(
    (product) =>
      !String(product.gtin || '').trim() &&
      !String(product.mpn || '').trim() &&
      product.identifierExists !== false
  ).length;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>ElectroShock</title>
    <link>${SITE_URL}/</link>
    <description>Catálogo de componentes de PC y tecnología en Florencio Varela, Zona Sur.</description>
${items.join('\n')}
  </channel>
</rss>`;

  return {
    xml,
    count: items.length,
    productsWithoutVerifiedIdentifiers,
  };
};

const main = () => {
  const { xml, count, productsWithoutVerifiedIdentifiers } = buildMerchantFeed();
  const distPath = path.join(ROOT, 'dist');
  fs.mkdirSync(distPath, { recursive: true });
  fs.writeFileSync(path.join(distPath, 'merchant-feed.xml'), xml);
  console.log(`✅ Feed de Merchant Center: ${count} productos`);
  if (productsWithoutVerifiedIdentifiers > 0) {
    console.warn(
      `⚠️ ${productsWithoutVerifiedIdentifiers} productos no tienen GTIN/MPN verificado; no se infiere desde model ni SKU.`
    );
  }
};

const entryPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
const modulePath = path.resolve(fileURLToPath(import.meta.url));

if (entryPath === modulePath) {
  main();
}
