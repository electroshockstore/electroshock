// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import HeroPicture from '../HeroPicture';

afterEach(cleanup);

describe('HeroPicture', () => {
  it('sirve el brazo completo en variantes responsivas AVIF/WebP', () => {
    const { container } = render(<HeroPicture sizes="64vw" />);
    const img = container.querySelector('img');
    const source = container.querySelector('source');

    expect(img.getAttribute('src')).toBe('/images/hero/herologo-960.webp');
    expect(img.getAttribute('srcset')).toContain('/images/hero/herologo-1264.webp 1264w');
    expect(source.getAttribute('srcset')).toContain('/images/hero/herologo-1264.avif 1264w');
    expect(img.getAttribute('width')).toBe('1264');
    expect(img.getAttribute('height')).toBe('1264');
  });
});
