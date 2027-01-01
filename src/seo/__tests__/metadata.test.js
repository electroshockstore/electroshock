import { describe, it, expect } from 'vitest';
import {
  builderMetadata,
  categoryMetadata,
  conditionsMetadata,
  productMetadata,
  searchMetadata,
} from '../metadata.js';
import { buildProductSchema } from '../schema.js';
import { categoryPath, productPath } from '../paths.js';

const product = {
  id: 1,
  name: 'AMD Ryzen 7 5700G AM4',
  brand: 'AMD',
  model: 'Ryzen 7 5700G',
  category: 'Procesadores',
  price: 325000,
  stock: 5,
  isUsed: false,
  description: 'Procesador AMD Ryzen 7 5700G de 8 núcleos con gráfica integrada.',
  images: ['/images/procesadores/r7_5700g.webp'],
  specifications: { Socket: 'AM4' },
};

describe('seo metadata', () => {
  it('builds a canonical product path from category and sku', () => {
    expect(productPath(product)).toBe(
      '/categoria/procesadores/amd-amd-ryzen-7-5700g-am4'
    );
    expect(categoryPath('Memorias RAM')).toBe('/categoria/memorias-ram');
  });

  it('keeps the delivery promise truthful (no shipping)', () => {
    const meta = productMetadata(product);

    expect(meta.description).not.toMatch(/env[ií]o/i);
    expect(meta.description).toContain('Solo retiro');
    expect(meta.description.length).toBeLessThanOrEqual(160);
    expect(meta.canonicalPath).toBe(productPath(product));
    expect(meta.robots).toContain('index');
  });

  it('uses the category intro and an indexable canonical for categories', () => {
    const meta = categoryMetadata('Memorias RAM', 16);

    expect(meta.title).toContain('Memorias RAM');
    expect(meta.canonicalPath).toBe('/categoria/memorias-ram');
    expect(meta.description).toContain('DDR4');
    expect(meta.robots).toContain('index');
  });

  it('marks search and builder as noindex', () => {
    expect(searchMetadata().robots).toContain('noindex');
    expect(builderMetadata().robots).toContain('noindex');
  });

  it('builds an indexable canonical for the sale conditions page', () => {
    const meta = conditionsMetadata();

    expect(meta.canonicalPath).toBe('/condiciones-de-venta');
    expect(meta.robots).toContain('index');
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });

  it('emits condition and availability in the Product schema', () => {
    const schema = buildProductSchema(product, 'https://www.electroshock.com.ar/categoria/procesadores/amd-amd-ryzen-7-5700g-am4');

    expect(schema['@type']).toBe('Product');
    expect(schema.offers.itemCondition).toBe('https://schema.org/NewCondition');
    expect(schema.offers.availability).toBe('https://schema.org/InStock');
    expect(schema.offers.price).toBe(325000);
    expect(schema.image[0]).toContain('/images/procesadores');
  });
});
