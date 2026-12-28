// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import FlashCountdown from '../FlashCountdown';

afterEach(() => cleanup());

const timeLeft = { days: 1, hours: 2, minutes: 3, seconds: 42, remainingRatio: 0.4 };

describe('FlashCountdown', () => {
  it('renderiza los 4 tiles con valores con cero a la izquierda', () => {
    render(<FlashCountdown timeLeft={timeLeft} />);
    expect(screen.getAllByText('01').length).toBeGreaterThan(0);
    expect(screen.getAllByText('02').length).toBeGreaterThan(0);
    expect(screen.getAllByText('03').length).toBeGreaterThan(0);
    expect(screen.getAllByText('42').length).toBeGreaterThan(0);
    expect(screen.getByRole('timer')).toBeTruthy();
  });

  it('la barra disminuye con el tiempo restante', () => {
    const { container, rerender } = render(<FlashCountdown timeLeft={timeLeft} />);
    const bar = container.querySelector('[style*="width"]');
    expect(bar.style.width).toBe('40%');
    expect(screen.getByText('40%')).toBeTruthy();
    expect(container.querySelector('[style*="repeating-linear-gradient"]')).toBeTruthy();
    rerender(<FlashCountdown timeLeft={{ ...timeLeft, seconds: 59, remainingRatio: 0.3 }} />);
    expect(bar.style.width).toBe('30%');
    expect(screen.getByText('30%')).toBeTruthy();
  });

  it('hideLabels oculta el porcentaje de tiempo restante', () => {
    render(<FlashCountdown timeLeft={timeLeft} hideLabels />);
    expect(screen.queryByText('40%')).toBeNull();
    expect(screen.queryByText('Tiempo restante')).toBeNull();
  });

  it('soporta el tamaño compacto para mobile', () => {
    render(<FlashCountdown timeLeft={timeLeft} size="sm" />);
    expect(screen.getAllByText('42').length).toBeGreaterThan(0);
  });

  it('hideLabels oculta "Termina en" y las etiquetas de unidad en mobile', () => {
    render(<FlashCountdown timeLeft={timeLeft} size="sm" hideLabels />);
    expect(screen.queryByText('Termina en')).toBeNull();
    ['días', 'horas', 'min', 'seg'].forEach((label) => {
      const el = screen.getByText(label);
      expect(el.className).toContain('sr-only');
    });
  });

  it('sin hideLabels las etiquetas de unidad siguen visibles (desktop)', () => {
    render(<FlashCountdown timeLeft={timeLeft} />);
    expect(screen.getByText('Termina en')).toBeTruthy();
    expect(screen.getByText('días').className).not.toContain('sr-only');
  });
});
