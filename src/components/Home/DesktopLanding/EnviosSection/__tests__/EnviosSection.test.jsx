// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import EnviosSection from '../index';

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const css = read('../enviosSection.css');
const mobileBelowFold = read('../../../MobileHomeBelowFold.jsx');

afterEach(cleanup);

describe('EnviosSection', () => {
  it('ocupa el viewport completo con el póster tech-brutalista en gris del proyecto, negro, carmesí y lima', () => {
    const { container } = render(<EnviosSection />);
    expect(screen.getByRole('heading', { level: 2, name: 'Envíos a todo el país' })).toBeTruthy();
    expect(container.querySelector('.envios-poster')).toBeTruthy();
    expect(css).toMatch(/\.envios-section\s*\{[^}]*min-height:\s*calc\(100svh - 60px\)/);
    expect(css).toMatch(/\.envios-poster\s*\{[^}]*min-height:\s*calc\(100svh - 60px\)/);
    expect(css).toMatch(/\.envios-poster\s*\{[^}]*container-type:\s*inline-size/);
    expect(css).toMatch(/\.envios-poster\s*\{[^}]*background-color:\s*#e4e4e4/);
    expect(css).toMatch(/\.envios-poster\s*\{[^}]*background-image:/);
    expect(css).toMatch(/background-color:\s*#8b0000/);
    expect(css).not.toMatch(/f3ead8|f3ead/i);
    expect(container.querySelector('.envios-poster__code')).toBeNull();
    expect(css).not.toMatch(/envios-poster__code/);
    expect(css).toMatch(/clip-path:\s*polygon\(0 0, 100% 0, 100% 14\.1%, 0 100%\)/);
    expect(css).toMatch(/clip-path:\s*polygon\(0 84cqw, 100% calc\(84cqw - 40cqw\), 100% calc\(132cqw - 40cqw\), 0 132cqw\)/);
    expect(css).toMatch(/\.envios-poster__banner--andreani\s*\{[^}]*background:\s*#fe0316/);
    expect(css).toMatch(/\.envios-poster__banner--correo\s*\{[^}]*background:\s*#ffd10b/);
    expect(container.querySelector('.envios-poster__edge')).toBeTruthy();
    expect(css).toMatch(/\.envios-poster__banner\s*\{[^}]*left:\s*27%[^}]*right:\s*0/);
    expect(css).toMatch(/\.envios-poster__banner\s*\{[^}]*height:\s*34cqw/);
    expect(css).toMatch(/@media \(max-width: 639px\)/);
    expect(css).toMatch(/min-height:\s*max\(calc\(100svh - 60px\), 201vw\)/);
    // Motivos tech que llenan los espacios.
    expect(container.querySelector('.envios-poster__ticker')).toBeTruthy();
    expect(container.querySelector('.envios-poster__hazard')).toBeTruthy();
    expect(container.querySelector('.envios-poster__barcode')).toBeTruthy();
    expect(container.querySelector('.envios-poster__spec')).toBeTruthy();
    expect(container.querySelector('.envios-poster__frame')).toBeTruthy();
    expect(container.querySelector('.envios-poster__mark')).toBeTruthy();
    expect(css).toMatch(/\.envios-poster__hazard\s*\{[^}]*repeating-linear-gradient\(45deg/);
    expect(css).toMatch(/\.envios-poster__frame\s*\{[^}]*border:\s*1px solid rgba\(14, 14, 14/);
  });

  it('muestra ENVÍOS y REGLAS grandes, ELEGÍ moderno con píldoras numeradas y pagos debajo en diagonal', () => {
    const { container } = render(<EnviosSection />);
    expect(screen.getByText('ENVÍOS', { selector: '.envios-poster__word--envios' })).toBeTruthy();
    expect(screen.getByText('REGLAS')).toBeTruthy();
    expect(screen.getByText('ELEGÍ:')).toBeTruthy();
    expect(screen.getByText('PAGOS POR ADELANTADO.')).toBeTruthy();
    expect(screen.getByText('Solo compras mayores a $50.000')).toBeTruthy();
    expect(container.querySelector('.envios-poster__min')).toBeTruthy();
    expect(container.querySelectorAll('.envios-poster__pill img')).toHaveLength(0);
    expect(container.querySelector('.envios-poster__pill--correo .envios-poster__pill-name').textContent).toBe('Correo Argentino');
    expect(container.querySelector('.envios-poster__pill--andreani .envios-poster__pill-name').textContent).toBe('Andreani');
    expect(container.querySelector('.envios-poster__pill--correo .envios-poster__pill-index').textContent).toBe('01');
    expect(container.querySelector('.envios-poster__pill--andreani .envios-poster__pill-index').textContent).toBe('02');
    expect(css).toMatch(/\.envios-poster__word\s*\{[^}]*writing-mode:\s*vertical-rl/);
    expect(css).toMatch(/\.envios-poster__word\s*\{[^}]*font-family:\s*'Anton'/);
    expect(css).toMatch(/\.envios-poster__word--envios\s*\{[^}]*font-size:\s*28cqw/);
    expect(css).toMatch(/\.envios-poster__word--reglas\s*\{[^}]*font-size:\s*28cqw/);
    expect(css).toMatch(/\.envios-poster__choose\s*\{[^}]*left:\s*28\.2%[^}]*top:\s*39\.7cqw/);
    expect(css).toMatch(/\.envios-poster__choose\s*\{[^}]*rotate\(-21\.8deg\)/);
    expect(css).toMatch(/\.envios-poster__choose-label\s*\{[^}]*font-family:\s*'Inter'[^}]*font-weight:\s*900/);
    expect(css).toMatch(/\.envios-poster__pill\.is-active\s*\{[^}]*background:\s*#c8f519/);
    expect(css).toMatch(/\.envios-poster__pill-index\s*\{[^}]*font-family:\s*'Roboto Mono'/);
    expect(css).toMatch(/\.envios-poster__pagos\s*\{[^}]*left:\s*28\.2%[^}]*top:\s*50cqw/);
    expect(css).toMatch(/\.envios-poster__pagos\s*\{[^}]*font-size:\s*7\.2cqw/);
    expect(css).toMatch(/\.envios-poster__pagos\s*\{[^}]*rotate\(-21\.8deg\)/);
    expect(css).toMatch(/\.envios-poster__min\s*\{[^}]*top:\s*58\.4cqw/);
    expect(css).toMatch(/\.envios-poster__min\s*\{[^}]*background:\s*#0e0e0e/);
    expect(css).toMatch(/\.envios-poster__min\s*\{[^}]*color:\s*#c8f519/);
    expect(css).toMatch(/\.envios-poster__min\s*\{[^}]*rotate\(-21\.8deg\)/);
    expect(css).toMatch(/\.envios-poster__ticker\s*\{[^}]*font-family:\s*'Roboto Mono'/);
    expect(css).toMatch(/\.envios-poster__spec\s*\{[^}]*rotate\(-21\.8deg\)/);
  });

  it('cambia banner y reglas del transportista con transición suave al usar las píldoras', () => {
    const { container } = render(<EnviosSection />);
    const andreani = screen.getByRole('button', { name: 'Elegir Andreani' });
    const correo = screen.getByRole('button', { name: 'Elegir Correo Argentino' });
    const activeBanner = () => container.querySelector('.envios-poster__banner.is-active');
    const activeImg = () => activeBanner().querySelector('img');

    expect(container.querySelectorAll('.envios-poster__banner')).toHaveLength(2);
    expect(css).toMatch(/\.envios-poster__banner\s*\{[^}]*opacity:\s*0[^}]*transition:\s*opacity 280ms ease/);
    expect(css).toMatch(/\.envios-poster__banner\.is-active\s*\{[^}]*opacity:\s*1/);
    expect(andreani.getAttribute('aria-pressed')).toBe('true');
    expect(correo.getAttribute('aria-pressed')).toBe('false');
    expect(activeBanner().classList.contains('envios-poster__banner--andreani')).toBe(true);
    expect(activeImg().getAttribute('src')).toBe('/banner_andreani.webp');
    expect(activeImg().getAttribute('alt')).toBe('Banner de Andreani');

    // Reglas de Andreani por defecto, animadas con motion-word.
    const rulesBefore = container.querySelector('.envios-poster__rules');
    expect(rulesBefore.classList.contains('motion-word')).toBe(true);
    expect(css).toMatch(/\.perf-low \.envios-poster__rules/);
    expect(container.querySelector('.envios-poster__info-carrier').textContent).toBe('Andreani');
    expect(screen.getByText('Depende del método seleccionado')).toBeTruthy();
    expect(screen.getByText('Clásica, caja Andreani, bolsa Andreani')).toBeTruthy();
    expect(screen.getByText('35 kg')).toBeTruthy();
    expect(screen.getByText('A sucursal, a domicilio, llega hoy, Acelerador oro 12')).toBeTruthy();
    expect(screen.getByText('Cotización al momento o en la web')).toBeTruthy();
    expect(screen.queryByText('Correo Clásica')).toBeNull();

    fireEvent.click(correo);
    expect(correo.getAttribute('aria-pressed')).toBe('true');
    expect(andreani.getAttribute('aria-pressed')).toBe('false');
    expect(activeBanner().classList.contains('envios-poster__banner--correo')).toBe(true);
    expect(activeImg().getAttribute('src')).toBe('/banner_co_arg.webp');
    expect(activeImg().getAttribute('alt')).toBe('Banner de Correo Argentino');
    expect(container.innerHTML).not.toContain('/images/envios/');
    const rulesAfter = container.querySelector('.envios-poster__rules');
    expect(rulesAfter).not.toBe(rulesBefore);
    expect(rulesAfter.classList.contains('motion-word')).toBe(true);
    expect(container.querySelector('.envios-poster__info-carrier').textContent).toBe('Correo Argentino');

    // Reglas de Correo Argentino.
    expect(screen.getByText('3 a 6 días (según origen y destino)')).toBeTruthy();
    expect(screen.getByText('Correo Clásica')).toBeTruthy();
    expect(screen.getByText('25 kg')).toBeTruthy();
    expect(screen.getByText('En domicilio')).toBeTruthy();
    expect(screen.getByText('Los verificás según peso en la web')).toBeTruthy();
    expect(screen.queryByText('Depende del método seleccionado')).toBeNull();
    expect(screen.queryByText('35 kg')).toBeNull();

    expect(css).toMatch(/\.envios-poster__banner--correo img\s*\{[^}]*left:\s*-9cqw[^}]*top:\s*-6\.5cqw/);
    expect(css).toMatch(/\.envios-poster__banner--andreani img\s*\{[^}]*height:\s*50cqw/);
    expect(css).toMatch(/\.envios-poster__info-carrier\s*\{/);
  });

  it('arma los brazos en dos mitades que chocan los puños con MotionReveal', () => {
    const { container } = render(<EnviosSection />);
    const fist = container.querySelector('.envios-poster__fist');
    expect(fist).toBeTruthy();
    const halves = container.querySelectorAll('.envios-poster__fist-half');
    expect(halves).toHaveLength(2);
    expect(halves[0].classList.contains('motion-reveal')).toBe(true);
    expect(halves[0].classList.contains('envios-poster__fist-half--left')).toBe(true);
    expect(halves[0].getAttribute('data-motion')).toBe('slide-right');
    expect(halves[1].classList.contains('envios-poster__fist-half--right')).toBe(true);
    expect(halves[1].getAttribute('data-motion')).toBe('slide-left');
    expect(container.querySelectorAll('.envios-poster__fist-half img')).toHaveLength(2);
    expect(container.querySelector('.envios-poster__fist-half img').getAttribute('src')).toBe('/envios_banner.webp');
    expect(css).toMatch(/\.envios-poster__fist\s*\{[^}]*top:\s*89cqw/);
    expect(css).toMatch(/\.envios-poster__fist\s*\{[^}]*width:\s*108cqw/);
    expect(css).toMatch(/\.envios-poster__fist\s*\{[^}]*aspect-ratio:\s*4 \/ 3/);
    expect(css).toMatch(/\.envios-poster__fist\s*\{[^}]*rotate\(10\.5deg\)/);
    // El clip decorativo vive en la imagen interna: el MotionReveal observado
    // no debe recortarse a sí mismo o su intersección nunca llega al 90%.
    expect(css).not.toMatch(/\.envios-poster__fist-half--left\s*\{[^}]*clip-path/);
    expect(css).not.toMatch(/\.envios-poster__fist-half--right\s*\{[^}]*clip-path/);
    expect(css).toMatch(/\.envios-poster__fist-half--left img\s*\{[^}]*clip-path:\s*inset\(0 50% 0 0\)/);
    expect(css).toMatch(/\.envios-poster__fist-half--right img\s*\{[^}]*clip-path:\s*inset\(0 0 0 50%\)/);
  });

  it('ordena las reglas en un panel HUD legible sin caja triangular', () => {
    const { container } = render(<EnviosSection />);
    expect(screen.getByText('Tiempo de entrega:')).toBeTruthy();
    expect(screen.getByText('Encomienda:')).toBeTruthy();
    expect(screen.getByText('Peso máximo:')).toBeTruthy();
    expect(screen.getByText('Entrega:')).toBeTruthy();
    expect(screen.getByText('Trazabilidad:')).toBeTruthy();
    expect(screen.getByText('Precio:')).toBeTruthy();
    expect(screen.getByText('Track & Trace')).toBeTruthy();
    expect(container.querySelectorAll('.envios-poster__rule-index')).toHaveLength(6);
    expect(container.querySelector('.envios-poster__rule-index').textContent).toBe('01');
    expect(container.querySelector('.envios-poster__info-head').textContent).toContain('CONFIG //');
    expect(container.querySelector('.envios-poster__info-head').textContent).toContain('ACTIVO');
    expect(css).not.toMatch(/envios-poster__wedge-line/);
    expect(css).not.toMatch(/envios-poster__rail/);
    expect(css).not.toMatch(/envios-poster__floor/);
    expect(container.querySelector('.envios-poster__wedge-line')).toBeNull();
    expect(container.querySelector('.envios-poster__rail')).toBeNull();

    expect(css).toMatch(/\.envios-poster__info\s*\{[^}]*left:\s*4%[^}]*right:\s*26%/);
    expect(css).toMatch(/\.envios-poster__info\s*\{[^}]*border:\s*1px solid #0e0e0e/);
    expect(css).toMatch(/\.envios-poster__info\s*\{[^}]*box-shadow:/);
    expect(css).toMatch(/\.envios-poster__info-head\s*\{[^}]*background:\s*#0e0e0e/);
    expect(css).toMatch(/\.envios-poster__info-state\s*\{[^}]*color:\s*#c8f519/);
    expect(css).toMatch(/\.envios-poster__rules\s*\{[^}]*min-height:\s*57cqw/);
    expect(css).toMatch(/\.envios-poster__rule\s*\{[^}]*display:\s*flex/);
    expect(css).toMatch(/\.envios-poster__rule-index\s*\{[^}]*background:\s*#0e0e0e/);
    expect(css).toMatch(/\.envios-poster__rule dt\s*\{[^}]*font-size:\s*3\.2cqw/);
    expect(css).toMatch(/\.envios-poster__rule dd\s*\{[^}]*font-size:\s*2\.85cqw/);
  });

  it('se suma a la home mobile después de ComboEntregaSection sin reemplazarla', () => {
    expect(mobileBelowFold).toContain("import ComboEntregaSection from './DesktopLanding/ComboEntregaSection'");
    expect(mobileBelowFold).toContain("import EnviosSection from './DesktopLanding/EnviosSection'");
    expect(mobileBelowFold).toContain('<ComboEntregaSection />');
    expect(mobileBelowFold).toContain('<EnviosSection />');
    expect(mobileBelowFold.indexOf('<ComboEntregaSection />')).toBeLessThan(
      mobileBelowFold.indexOf('<EnviosSection />'),
    );
  });
});
