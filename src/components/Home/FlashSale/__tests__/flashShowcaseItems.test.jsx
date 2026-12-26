import { describe, it, expect } from 'vitest';
import { buildFlashShowcaseItems } from '../flashShowcaseItems';

describe('buildFlashShowcaseItems', () => {
  it('Kingston 207: descuento fijo de $10.000 e imagen sin fondo', () => {
    const [item] = buildFlashShowcaseItems([
      {
        id: 207,
        name: 'Kingston A400 960GB - SSD SATA III 2.5"',
        brand: 'Kingston',
        model: 'A400 SA400S37/960G',
        category: 'Almacenamiento',
        price: 200000,
        stock: 12,
        images: ['/images/almacenamiento/a400_960.webp'],
        discountPercentage: 0,
        fixedDiscount: 10000,
      },
    ]);

    expect(item.image).toBe('/images/ofertas_design/kingston960_mayorista.webp');
    expect(item.imageShadow).toBe(true);
    expect(item.priceCurrent).toBe('$ 190.000');
    expect(item.priceOriginal).toBe('$ 200.000');
    expect(item.badge).toBe('-$ 10.000');
    expect(item.detailPath).toBe(
      '/categoria/almacenamiento/kingston-kingston-a400-960gb-ssd-sata-iii-25'
    );
    expect(item.specs).toContainEqual({ label: 'Descuento', value: 'Ahorrás $ 10.000' });
    expect(item.specs.some((s) => s.label === 'Categoría')).toBe(false);
    expect(item.specs).toContainEqual({ label: 'Stock', value: '12 u.' });
  });

  it('DualSense 1103 usa su imagen sin fondo y precio con 10% OFF', () => {
    const [item] = buildFlashShowcaseItems([
      {
        id: 1103,
        name: 'Sony DualSense DualShock 4 V2 PS4',
        brand: 'Sony',
        model: 'DualShock 4',
        category: 'Joystick',
        price: 90000,
        stock: 9,
        images: ['/images/joystick/joyst_ps4_v2.webp'],
        discountPercentage: 10,
        fixedDiscount: null,
      },
    ]);

    expect(item.image).toBe('/images/ofertas_design/joyst_ps4_v2_mayorista.png');
    expect(item.priceCurrent).toBe('$ 81.000');
    expect(item.ghost).toBe('SONY');
    expect(item.stockLabel).toBe('9 u.');
  });

  it('sin imagen recortada usa la foto de catalogo y descuento %', () => {
    const [item] = buildFlashShowcaseItems([
      {
        id: 999,
        name: 'Producto X',
        brand: 'Marca',
        category: 'Mouse',
        price: 100000,
        stock: 3,
        images: ['/images/mouse/x.webp'],
        discountPercentage: 10,
        fixedDiscount: null,
      },
    ]);

    expect(item.image).toBe('/images/mouse/x.webp');
    expect(item.imageShadow).toBe(false);
    expect(item.priceCurrent).toBe('$ 90.000');
    expect(item.badge).toBe('-10% OFF');
  });
});
