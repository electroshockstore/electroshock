// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { cwd } from 'node:process';
import { afterEach, describe, expect, it } from 'vitest';
import EnergyLine from '../EnergyLine';
import CircuitPattern from '../../Home/DesktopLanding/CircuitPattern';

afterEach(cleanup);

describe('EnergyLine', () => {
  it('dibuja las tres capas con pathLength normalizado y variables de tiempo', () => {
    const { container } = render(
      <svg>
        <EnergyLine d="M0 0L100 0" duration={3.2} delay={0.6} />
      </svg>
    );
    const group = container.querySelector('.energy-line');
    const paths = group.querySelectorAll('path');

    expect(group.style.getPropertyValue('--energy-duration')).toBe('3.2s');
    expect(group.style.getPropertyValue('--energy-delay')).toBe('0.6s');
    expect(paths).toHaveLength(3);
    paths.forEach((path) => {
      expect(path.getAttribute('pathLength')).toBe('1');
      expect(path.getAttribute('stroke-dasharray')).toBeTruthy();
    });
  });

  it('permite pausar el flujo y lo oculta con movimiento reducido o gama baja', () => {
    const { container } = render(
      <svg>
        <EnergyLine d="M0 0L100 0" paused />
      </svg>
    );
    expect(container.querySelector('.energy-line').dataset.paused).toBe('true');

    const css = readFileSync(cwd() + '/src/components/ui/energyLine.css', 'utf8');
    expect(css).toMatch(/prefers-reduced-motion:\s*reduce/);
    expect(css).toMatch(/\.perf-low\s+\.energy-line/);
    expect(css).toMatch(/\.is-low-end\s+\.energy-line/);
  });

  it('CircuitPattern reutiliza EnergyLine sin styles inline por instancia', () => {
    const { container } = render(<CircuitPattern id="test-circuit" />);

    expect(container.querySelectorAll('.energy-line')).toHaveLength(2);
    expect(container.querySelector('style')).toBeNull();
  });
});
