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
  it('arma el póster oscuro con grilla, acento amarillo-lima, chevrón rojo y franjas al pie', () => {
    const { container } = render(<EnviosSection />);
    expect(screen.getByRole('heading', { level: 2, name: 'Envíos a todo el país' })).toBeTruthy();
    expect(container.querySelector('.envios-poster')).toBeTruthy();

    expect(css).toMatch(/\.envios-section\s*\{[^}]*min-height:\s*calc\(100svh - 60px\)/);
    expect(css).toMatch(/\.envios-poster\s*\{[^}]*container-type:\s*inline-size/);
    expect(css).toMatch(/\.envios-poster\s*\{[^}]*background-color:\s*#070707/);
    expect(css).toMatch(/\.envios-poster\s*\{[^}]*background-image:/);
    expect(css).toMatch(/\.envios-poster\s*\{[^}]*color:\s*#e6e6e6/);
    expect(css).toMatch(/#d7e800/);
    expect(css).not.toMatch(/#e4e4e4/);
    expect(css).not.toMatch(/#c8f519/);
    expect(css).not.toMatch(/#f5e400/);

    const band = container.querySelector('.envios-poster__band');
    expect(band).toBeTruthy();
    expect(css).toMatch(/\.envios-poster__band\s*\{[^}]*background:\s*#d3050b/);
    expect(css).toMatch(/\.envios-poster__band\s*\{[^}]*clip-path:\s*polygon\(/);
    expect(container.querySelector('.envios-poster__cut')).toBeTruthy();
    expect(container.querySelector('.envios-poster__ribbon')).toBeTruthy();

    expect(container.querySelector('.envios-poster__stripes')).toBeTruthy();
    expect(css).toMatch(/\.envios-poster__stripes\s*\{[^}]*background:\s*repeating-linear-gradient\(125deg, #d7e800/);

    expect(css).toMatch(/--u:\s*min\(1vw, 4\.8px\)/);

    // Sin los motivos y textos diagonales del diseño anterior.
    expect(container.querySelector('.envios-poster__hazard')).toBeNull();
    expect(container.querySelector('.envios-poster__barcode')).toBeNull();
    expect(container.querySelector('.envios-poster__frame')).toBeNull();
    expect(container.querySelector('.envios-poster__spec')).toBeNull();
    expect(container.querySelector('.envios-poster__word--reglas')).toBeNull();
  });

  it('muestra ENVÍOS vertical, logo, ELEGÍ con píldoras, PAGOS y mínimo en caja amarilla', () => {
    const { container } = render(<EnviosSection />);
    expect(screen.getByText('ENVÍOS', { selector: '.envios-poster__word--envios' })).toBeTruthy();
    expect(screen.queryByText('REGLAS')).toBeNull();

    const logos = container.querySelectorAll('.envios-poster__logo-img');
    expect(logos).toHaveLength(2);
    expect(css).toMatch(/\.envios-poster__logo\s*\{[^}]*height:\s*13cqw/);
    expect(css).toMatch(/\.envios-poster__logo-img\s*\{[^}]*opacity:\s*0[^}]*transition:\s*opacity 280ms ease/);
    expect(css).toMatch(/\.envios-poster__logo-img\.is-active\s*\{[^}]*opacity:\s*1/);

    expect(screen.getByText('ELEGÍ:')).toBeTruthy();
    expect(screen.getByText('PAGOS POR ADELANTADO.')).toBeTruthy();
    expect(screen.getByText('Solo compras mayores a $50.000')).toBeTruthy();
    expect(screen.getByText('ENVÍOS A TODO EL PAÍS // SEGUIMIENTO ONLINE')).toBeTruthy();

    expect(container.querySelector('.envios-poster__pill--correo .envios-poster__pill-name').textContent)
      .toBe('Correo Argentino');
    expect(container.querySelector('.envios-poster__pill--andreani .envios-poster__pill-name').textContent)
      .toBe('Andreani');
    expect(container.querySelectorAll('.envios-poster__pill')).toHaveLength(2);
    expect(container.querySelectorAll('.envios-poster__pill-icon')).toHaveLength(2);
    expect(container.querySelector('.envios-poster__pill--correo .envios-poster__pill-mail')).toBeTruthy();
    expect(container.querySelector('.envios-poster__pill--andreani .envios-poster__pill-icon').textContent).toBe('+');
    expect(container.querySelector('.envios-poster__pill.is-active .envios-poster__pill-mark').textContent).toBe('✓');

    expect(css).toMatch(/\.envios-poster__word\s*\{[^}]*writing-mode:\s*vertical-rl/);
    expect(css).toMatch(/\.envios-poster__word\s*\{[^}]*font-family:\s*'Anton'/);
    expect(css).toMatch(/\.envios-poster__word\s*\{[^}]*font-size:\s*40cqw/);
    expect(css).toMatch(/\.envios-poster__choose-label\s*\{[^}]*font-size:\s*6\.4cqw/);
    expect(css).toMatch(/\.envios-poster__pill\s*\{[^}]*background:\s*#e0e0dc/);
    expect(css).toMatch(/\.envios-poster__pill\s*\{[^}]*border-radius:\s*999px/);
    expect(css).toMatch(/\.envios-poster__pill\s*\{[^}]*min-height:\s*12\.8cqw/);
    expect(css).toMatch(/\.envios-poster__pill\.is-active\s*\{[^}]*background:\s*#d7e800/);
    expect(css).toMatch(/\.envios-poster__pill\.is-active \.envios-poster__pill-mark\s*\{[^}]*color:\s*#d7e800/);
    expect(css).toMatch(/\.envios-poster__pagos\s*\{[^}]*font-family:\s*'Anton'/);
    expect(css).toMatch(/\.envios-poster__pagos\s*\{[^}]*font-size:\s*10cqw/);
    expect(css).toMatch(/\.envios-poster__min\s*\{[^}]*background:\s*#d7e800/);
    expect(css).toMatch(/\.envios-poster__min\s*\{[^}]*clip-path:\s*polygon\(/);
    expect(css).toMatch(/\.envios-poster__ticker\s*\{[^}]*font-family:\s*'Roboto Mono'/);
    expect(css).toMatch(/\.envios-poster__ticker\s*\{[^}]*font-size:\s*2\.6cqw/);
    expect(css).toMatch(/\.envios-poster__ticker::before\s*\{[^}]*background:\s*#d7e800/);
  });

  it('cambia logo y reglas del transportista con transición suave al usar las píldoras', () => {
    const { container } = render(<EnviosSection />);
    const andreani = screen.getByRole('button', { name: 'Elegir Andreani' });
    const correo = screen.getByRole('button', { name: 'Elegir Correo Argentino' });
    const activeLogo = () => container.querySelector('.envios-poster__logo-img.is-active');

    expect(correo.getAttribute('aria-pressed')).toBe('true');
    expect(andreani.getAttribute('aria-pressed')).toBe('false');
    expect(activeLogo().getAttribute('src')).toBe('/envios_logo_correo.webp');
    expect(activeLogo().getAttribute('alt')).toBe('Logo de Correo Argentino');

    // Reglas de Correo Argentino por defecto, animadas con motion-word.
    const rulesBefore = container.querySelector('.envios-poster__rules');
    expect(rulesBefore.classList.contains('motion-word')).toBe(true);
    expect(css).toMatch(/\.perf-low \.envios-poster__rules/);
    expect(screen.getByText('3 a 6 días (según origen y destino)')).toBeTruthy();
    expect(screen.getByText('Correo Clásica')).toBeTruthy();
    expect(screen.getByText('25 kg')).toBeTruthy();
    expect(screen.getByText('En domicilio')).toBeTruthy();
    expect(screen.getByText('Los verificás según peso en la web')).toBeTruthy();
    expect(screen.queryByText('Depende del método seleccionado')).toBeNull();

    fireEvent.click(andreani);
    expect(andreani.getAttribute('aria-pressed')).toBe('true');
    expect(correo.getAttribute('aria-pressed')).toBe('false');
    expect(activeLogo().getAttribute('src')).toBe('/envios_logo_andreani.webp');
    expect(activeLogo().getAttribute('alt')).toBe('Logo de Andreani');

    const rulesAfter = container.querySelector('.envios-poster__rules');
    expect(rulesAfter).not.toBe(rulesBefore);
    expect(rulesAfter.classList.contains('motion-word')).toBe(true);

    // Reglas de Andreani.
    expect(screen.getByText('Depende del método seleccionado')).toBeTruthy();
    expect(screen.getByText('Clásica, caja Andreani, bolsa Andreani')).toBeTruthy();
    expect(screen.getByText('35 kg')).toBeTruthy();
    expect(screen.getByText('A sucursal, a domicilio, llega hoy, Acelerador oro 12')).toBeTruthy();
    expect(screen.getByText('Cotización al momento o en la web')).toBeTruthy();
    expect(screen.queryByText('3 a 6 días (según origen y destino)')).toBeNull();
    expect(screen.queryByText('25 kg')).toBeNull();
  });

  it('arma los brazos en dos mitades que chocan los puños con MotionReveal sobre el chevrón rojo', () => {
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
    expect(container.querySelector('.envios-poster__fist-half--left img').getAttribute('src')).toBe('/envios_brazo_izq.webp');
    expect(container.querySelector('.envios-poster__fist-half--right img').getAttribute('src')).toBe('/envios_brazo_der.webp');
    expect(css).toMatch(/\.envios-poster__fist\s*\{[^}]*width:\s*104cqw/);
    expect(css).toMatch(/\.envios-poster__fist\s*\{[^}]*aspect-ratio:\s*4 \/ 3/);
    expect(css).toMatch(/\.envios-poster__fist\s*\{[^}]*rotate\(4deg\)/);
    expect(css).not.toMatch(/\.envios-poster__fist-half[^{]*\{[^}]*clip-path/);
  });

  it('ordena las reglas en la tarjeta con marco negro, estado ACTIVO, índice, chevron y textos legibles', () => {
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
    expect(container.querySelectorAll('.envios-poster__rule-chevron')).toHaveLength(6);

    const head = container.querySelector('.envios-poster__info-head');
    expect(head.textContent).toContain('CONFIGURACIÓN DE ENVÍOS');
    expect(head.textContent).toContain('ACTIVO');

    expect(css).toMatch(/\.envios-poster__info\s*\{[^}]*border-radius:\s*4\.2cqw/);
    expect(css).toMatch(/\.envios-poster__info\s*\{[^}]*background:\s*#0b0b0b/);
    expect(css).toMatch(/\.envios-poster__info\s*\{[^}]*margin:\s*4cqw 5\.5cqw 17cqw/);
    expect(css).toMatch(/\.envios-poster__info-head\s*\{[^}]*font-size:\s*4\.2cqw/);
    expect(css).toMatch(/\.envios-poster__info-state\s*\{[^}]*color:\s*#d7e800/);
    expect(css).toMatch(/\.envios-poster__rules\s*\{[^}]*background:\s*#e0e0dc/);
    expect(css).toMatch(/\.envios-poster__rule\s*\{[^}]*display:\s*flex/);
    expect(css).toMatch(/\.envios-poster__rule-index\s*\{[^}]*background:\s*#0e0e0e/);
    expect(css).toMatch(/\.envios-poster__rule-index\s*\{[^}]*color:\s*#d7e800/);
    expect(css).toMatch(/\.envios-poster__rule dt\s*\{[^}]*font-size:\s*4\.6cqw/);
    expect(css).toMatch(/\.envios-poster__rule dd\s*\{[^}]*font-size:\s*3\.7cqw/);
    expect(css).toMatch(/\.envios-poster__rule-chevron\s*\{[^}]*border-top:/);

    expect(css).not.toMatch(/envios-poster__wedge-line/);
    expect(css).not.toMatch(/envios-poster__rail/);
    expect(container.querySelector('.envios-poster__wedge-line')).toBeNull();
    expect(container.querySelector('.envios-poster__rail')).toBeNull();
  });

  it('reutiliza los motivos tech generales del proyecto (EnergyRule, TechBarcode, scanline, HUD, pixel)', () => {
    const { container } = render(<EnviosSection />);

    // Micro-fila de sección: square lima + etiqueta mono + EnergyRule + código pixel.
    const meta = container.querySelector('.envios-poster__meta');
    expect(meta).toBeTruthy();
    expect(meta.querySelector('.hero-square')).toBeTruthy();
    expect(meta.querySelector('.energy-rule.envios-poster__energy')).toBeTruthy();
    expect(meta.querySelector('.landing-pixel.envios-poster__meta-code').textContent).toBe('ENV·01');

    // HUD: cuatro corchetes en las esquinas del stage.
    const hud = container.querySelector('.envios-poster__hud');
    expect(hud).toBeTruthy();
    expect(hud.children).toHaveLength(4);
    expect(hud.children[0].className).toContain('border-[#d7e800]');
    expect(hud.children[3].className).toContain('border-[#d7e800]');

    // Overlay scanline compartido sobre el póster.
    expect(container.querySelector('.envios-poster__scan.hero-scan')).toBeTruthy();

    // Pie tipo etiqueta de envío: TechBarcode + código pixel + bajada.
    const barcode = container.querySelector('.envios-poster__foot .envios-poster__foot-barcode');
    expect(barcode).toBeTruthy();
    expect(barcode.getAttribute('style')).toContain('repeating-linear-gradient');
    expect(container.querySelector('.envios-poster__foot .landing-pixel.envios-poster__foot-code').textContent)
      .toBe('SYS-ENV / 02');
    expect(container.querySelector('.envios-poster__foot-label').textContent).toBe('Despacho nacional');

    expect(css).toMatch(/\.envios-poster__meta\s*\{[^}]*position:\s*absolute/);
    expect(css).toMatch(/\.envios-poster__foot\s*\{[^}]*position:\s*absolute/);
    expect(css).toMatch(/\.envios-poster__scan\s*\{[^}]*z-index:\s*5/);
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
