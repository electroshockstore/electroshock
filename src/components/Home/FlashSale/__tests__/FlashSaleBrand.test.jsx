// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import FlashSaleBrand from '../FlashSaleBrand';

afterEach(cleanup);

describe('FlashSaleBrand', () => {
  it('renderiza las marcas completas sin depender de textLength', () => {
    const { container, rerender } = render(<FlashSaleBrand brand="KINGSTON" />);
    expect(screen.getByText('KINGSTON').hasAttribute('textLength')).toBe(false);
    const firstViewBox = container.querySelector('svg').getAttribute('viewBox');
    rerender(<FlashSaleBrand brand="REDRAGON" />);
    expect(screen.getByText('REDRAGON')).toBeTruthy();
    expect(container.querySelector('svg').getAttribute('viewBox')).toBeTruthy();
    expect(firstViewBox).toBeTruthy();
  });
});
