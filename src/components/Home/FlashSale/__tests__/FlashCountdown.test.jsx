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
    const activeSegments = (container) =>
      container.querySelectorAll('[data-bar-segment][data-active="true"]').length;
    const { container, rerender } = render(<FlashCountdown timeLeft={timeLeft} />);
    expect(container.querySelectorAll('[data-bar-segment]').length).toBe(24);
    expect(activeSegments(container)).toBe(10);
    expect(screen.getByText('40%')).toBeTruthy();
    rerender(<FlashCountdown timeLeft={{ ...timeLeft, seconds: 59, remainingRatio: 0.3 }} />);
    expect(activeSegments(container)).toBe(7);
    expect(screen.getByText('30%')).toBeTruthy();
  });

  it('mobile compacto: el porcentaje va dentro de la barra y no hay textos extra', () => {
    const { container } = render(<FlashCountdown timeLeft={timeLeft} size="sm" hideLabels />);
    const percent = container.querySelector('[data-flash-percent]');
    expect(percent).toBeTruthy();
    expect(percent.textContent).toContain('40%');
    expect(screen.queryByText('Tiempo restante')).toBeNull();
    expect(screen.queryByText('Termina en')).toBeNull();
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

  it('desktop conserva todos los detalles: Termina en, unidades, Tiempo restante y chip de porcentaje', () => {
    const { container } = render(<FlashCountdown timeLeft={timeLeft} />);
    expect(screen.getByText('Termina en')).toBeTruthy();
    expect(screen.getByText('días').className).not.toContain('sr-only');
    expect(screen.getByText('Tiempo restante')).toBeTruthy();
    expect(screen.getByText('40%')).toBeTruthy();
    expect(container.querySelector('[data-flash-percent]')).toBeNull();
  });
});
