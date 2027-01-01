// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from '../Footer';

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const source = read('../Footer.jsx');
const YEAR = 2024;

afterEach(cleanup);

describe('Footer', () => {
  it('suma el marco visual: marca, derechos, cuadrados, barcode, ticks y franja lima', () => {
    const { container } = render(<MemoryRouter><Footer /></MemoryRouter>);

    const footer = container.querySelector('footer');
    expect(footer).toBeTruthy();
    expect(footer.style.backgroundColor).toBe('rgb(26, 26, 26)');
    expect(source).toContain('repeating-linear-gradient(to bottom');
    expect(container.textContent).toContain('ELECTROSHOCK');
    expect(container.textContent).toContain('®');
    expect(screen.getByText(`© ${YEAR}`)).toBeTruthy();

    expect(screen.getByRole('heading', { level: 2, name: /TODOS LOS DERECHOS RESERVADOS/i }))
      .toBeTruthy();
    expect(screen.getByText('RESERVADOS').parentElement.className).toContain('text-[#c8f519]');

    const squares = container.querySelectorAll('[data-footer-squares] > span');
    expect(squares).toHaveLength(3);
    expect(squares[0].className).toContain('bg-[#c8f519]');
    expect(squares[1].className).toContain('border');
    expect(squares[2].className).toContain('border');

    // Etiqueta blanca con el TechBarcode compartido + numeración 2024.
    expect(screen.getByText(`8 901247 ${YEAR}`)).toBeTruthy();
    const barcode = container.querySelector('span.block.shrink-0');
    expect(barcode).toBeTruthy();
    expect(barcode.getAttribute('style')).toContain('repeating-linear-gradient');

    const ticks = container.querySelectorAll('[data-footer-ticks] > span');
    expect(ticks.length).toBeGreaterThan(5);

    // Franja lima inferior.
    expect(footer.lastElementChild.className).toContain('bg-[#c8f519]');

    // El bloque legal (marca + derechos + barcode + crédito) va al final,
    // después del contenido y del catálogo.
    const legal = container.querySelector('[data-footer-legal]');
    expect(legal).toBeTruthy();
    const nav = screen.getByRole('navigation', { name: 'Categorías del catálogo' });
    const heading = screen.getByRole('heading', { level: 2, name: /TODOS LOS DERECHOS RESERVADOS/i });
    expect(nav.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(legal.contains(heading)).toBe(true);
    expect(legal.textContent).toContain(`8 901247 ${YEAR}`);
    expect(legal.textContent).toContain('Desarrollado por');
    expect(legal.textContent).toContain('JLSTUDIO');
    expect(legal.textContent).toContain(`© ${YEAR}`);
  });

  it('incluye todo el contenido del footer: marca, contacto, retiro, mapa y categorías', () => {
    const { container } = render(<MemoryRouter><Footer /></MemoryRouter>);

    // Columna de marca.
    expect(container.querySelector('[aria-label="ElectroShock — inicio"]')).toBeTruthy();
    expect(screen.getByText(/Elevando tu experiencia tecnológica/)).toBeTruthy();
    expect(screen.getByText('Expertos en hardware de alto rendimiento.')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Hablanos por WhatsApp/ })).toBeTruthy();

    // Datos corregidos: sin local, retiro personal y envíos a todo el país.
    const notes = container.querySelector('[data-footer-notes]');
    expect(notes.textContent).toContain('Sin local');
    expect(notes.textContent).toContain('Retiro personal');
    expect(notes.textContent).toContain('Envíos a todo el país');
    expect(container.textContent).not.toContain('Solo retiro');
    expect(container.querySelectorAll('.hero-square').length).toBeGreaterThanOrEqual(4);

    // Contacto.
    expect(screen.getByRole('heading', { level: 2, name: 'Contacto' })).toBeTruthy();
    expect(screen.getByText('Lun - Dom: 9h a 21h')).toBeTruthy();
    expect(screen.getByText('WhatsApp Oficial')).toBeTruthy();
    expect(screen.getByText('info@electroshock.com')).toBeTruthy();

    // Puntos de retiro + mapa.
    expect(screen.getByRole('heading', { level: 2, name: 'Puntos de retiro' })).toBeTruthy();
    expect(screen.getByText('02 puntos')).toBeTruthy();
    expect(screen.getByText('Bingo BZ Cruce (Puerta)')).toBeTruthy();
    expect(screen.getByText('Carrefour (Patio Comidas)')).toBeTruthy();
    expect(screen.getByLabelText('Ver ubicaciones en Google Maps')).toBeTruthy();

    // Catálogo con contador e índices.
    expect(screen.getByRole('heading', { level: 2, name: 'Catálogo' })).toBeTruthy();
    expect(screen.getByText('14 categorías')).toBeTruthy();
    expect(screen.getByRole('navigation', { name: 'Categorías del catálogo' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Procesadores' }).getAttribute('href'))
      .toBe('/categoria/procesadores');
    expect(container.querySelector('nav').textContent).toContain('01');
  });

  it('usa el logo jldevstudio limpio con JLSTUDIO debajo y abre WhatsApp al presionarlo', () => {
    const { container } = render(<MemoryRouter><Footer /></MemoryRouter>);

    const mark = container.querySelector('img[src="/jldevstudio.webp"]');
    expect(mark).toBeTruthy();
    expect(mark.getAttribute('alt')).toBe('');
    expect(mark.getAttribute('width')).toBe('701');
    expect(mark.getAttribute('height')).toBe('597');
    // El webp ya tiene fondo transparente: no depende de mix-blend.
    expect(mark.style.mixBlendMode).toBe('');
    expect(source).not.toContain('mix-blend');

    const name = screen.getByText('JLSTUDIO');
    expect(name).toBeTruthy();
    expect(mark.parentElement.contains(name)).toBe(true);
    expect(screen.getByText('Desarrollado por')).toBeTruthy();
    expect(screen.queryByText('ES·02')).toBeNull();
    expect(source).not.toContain('ES·02');

    const link = screen.getByRole('link', { name: /JLSTUDIO/ });
    expect(link.contains(mark)).toBe(true);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
    const href = link.getAttribute('href');
    expect(href.startsWith('https://wa.me/541125718382?text=')).toBe(true);
    expect(decodeURIComponent(href.split('text=')[1])).toBe(
      'Hola, me podrían dar información acerca de sus servicios de creación web y mobile.',
    );
  });

  it('deja aire extra en desktop para que los botones fijos no tapen el diseño', () => {
    expect(source).toContain('hidden lg:block');
    expect(source).toContain('height: 72');
  });

  it('anima solo transform/opacity y conserva los primitivos de reveal', () => {
    expect(source).toContain('MotionReveal');
    expect(source).toContain('disabled={!isDesktop}');
    expect(source).toContain('useIsDesktop');
    expect(source).not.toMatch(/transition-all/);
    expect(source).not.toContain('group-hover:w-full');
    expect(source).not.toMatch(/addEventListener\(\s*['"]scroll['"]/);
    expect(source).not.toMatch(/userAgent/);
  });
});
