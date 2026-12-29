// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const hotSale = read('../HotSaleSection.jsx');
const productStage = read('../../DesktopLanding/FlashSaleSection/ProductStage.jsx');
const motionCss = read('../../../ui/motion.css');

describe('Foto de FlashSale estable en Safari', () => {
  it('no aplica drop-shadow ni decoding async sobre las fotos animadas', () => {
    expect(hotSale).toMatch(/hot-sale-product drop-shadow-\[/);
    const mainPhotoClass = hotSale.match(/className=\{`([^`]*motion-flash-crossfade[^`]*)`\}/)?.[1] ?? '';
    expect(mainPhotoClass).not.toContain('drop-shadow');
    expect(hotSale).not.toContain('decoding="async"');
    expect(productStage).not.toContain('decoding="async"');
    expect(productStage).toMatch(/drop-shadow-[\s\S]*motion-flash-product/);
  });

  it('oculta las capas inactivas para que WebKit no componga fotos invisibles', () => {
    expect(motionCss).toMatch(/\.motion-flash-crossfade\s*\{[^}]*visibility:\s*hidden/);
    expect(motionCss).toMatch(/\.motion-flash-crossfade\.is-active\s*\{[^}]*visibility:\s*visible/);
    expect(motionCss).toMatch(/\.motion-flash-crossfade\s*\{[^}]*transition:[^;}]*visibility/);
  });
});
