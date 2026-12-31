// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TextMotion from '../TextMotion';
import { resetFirstPaintForTests } from '../../../utils/firstPaint';

const originalMatchMedia = window.matchMedia;

const stubMatchMedia = (reduced = false) => {
  window.matchMedia = vi.fn((query) => ({
    matches: reduced && query.includes('prefers-reduced-motion'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
};

const createObserverMock = () => {
  let callback;
  const instances = [];
  class MockIntersectionObserver {
    constructor(cb) {
      callback = cb;
      this.observe = vi.fn();
      this.unobserve = vi.fn();
      this.disconnect = vi.fn();
      instances.push(this);
    }
  }
  return { MockIntersectionObserver, instances, getCallback: () => callback };
};

afterEach(() => {
  cleanup();
  window.matchMedia = originalMatchMedia;
  vi.unstubAllGlobals();
});

describe('TextMotion', () => {
  it('conserva la semántica y limita el retraso', () => {
    stubMatchMedia();
    render(<TextMotion as="h2" delay={900}>Catálogo</TextMotion>);
    const heading = screen.getByRole('heading', { name: 'Catálogo' });
    expect(heading.dataset.textEntered).toBe('true');
    expect(heading.dataset.textMotion).toBe('rise');
    expect(heading.style.getPropertyValue('--text-delay')).toBe('180ms');
  });

  it('normaliza delays negativos o inválidos a cero', () => {
    stubMatchMedia();
    render(
      <>
        <TextMotion delay={-40}>Uno</TextMotion>
        <TextMotion delay={Number.NaN}>Dos</TextMotion>
      </>
    );
    expect(screen.getByText('Uno').style.getPropertyValue('--text-delay')).toBe('0ms');
    expect(screen.getByText('Dos').style.getPropertyValue('--text-delay')).toBe('0ms');
  });

  it('mantiene una única lectura accesible al separar palabras', () => {
    stubMatchMedia();
    render(<TextMotion as="h2" variant="words">Armá tu PC</TextMotion>);
    expect(screen.getByRole('heading', { name: 'Armá tu PC' })).toBeTruthy();
    expect(document.querySelector('[aria-hidden="true"] .text-motion__word')).toBeTruthy();
    expect(document.querySelectorAll('.text-motion__word')).toHaveLength(3);
  });

  it('limita el escalonado de palabras a seis niveles', () => {
    stubMatchMedia();
    render(<TextMotion variant="words">uno dos tres cuatro cinco seis siete ocho</TextMotion>);
    const words = [...document.querySelectorAll('.text-motion__word')];
    expect(words).toHaveLength(8);
    expect(words[5].style.getPropertyValue('--word-index')).toBe('5');
    expect(words[6].style.getPropertyValue('--word-index')).toBe('5');
    expect(words[7].style.getPropertyValue('--word-index')).toBe('5');
  });

  it('cae a rise sin duplicar lectura si words recibe nodos', () => {
    stubMatchMedia();
    render(<TextMotion as="h2" variant="words"><span>Hola</span></TextMotion>);
    const heading = screen.getByRole('heading', { name: 'Hola' });
    expect(heading.dataset.textMotion).toBe('rise');
    expect(heading.querySelector('.sr-only')).toBeNull();
  });

  it('expone el subrayado mark y su token de color', () => {
    stubMatchMedia();
    render(<TextMotion as="h2" variant="mark" style={{ '--text-mark': '#c8f519' }}>Retiro</TextMotion>);
    const heading = screen.getByRole('heading', { name: 'Retiro' });
    expect(heading.dataset.textMotion).toBe('mark');
    expect(heading.style.getPropertyValue('--text-mark')).toBe('#c8f519');
  });

  it('arma el estado pendiente de view y anima al entrar sin dejar de observar', () => {
    stubMatchMedia();
    const { MockIntersectionObserver, instances, getCallback } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    render(<TextMotion when="view">Retiro</TextMotion>);

    const element = screen.getByText('Retiro');
    expect(element.dataset.textEntered).toBeUndefined();
    expect(element.dataset.textPending).toBe('true');
    expect(instances).toHaveLength(1);

    act(() => getCallback()([{ target: element, isIntersecting: false }]));
    expect(element.dataset.textEntered).toBeUndefined();
    expect(element.dataset.textPending).toBe('true');

    act(() => getCallback()([{ target: element, isIntersecting: true }]));
    expect(element.dataset.textEntered).toBe('true');
    expect(element.dataset.textPending).toBeUndefined();
    expect(instances[0].unobserve).toHaveBeenCalledWith(element);
    expect(instances[0].disconnect).toHaveBeenCalled();
  });

  it('mantiene el estado pendiente hasta que el texto entra completo al viewport', () => {
    stubMatchMedia();
    const { MockIntersectionObserver, getCallback } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    render(<TextMotion when="view">Retiro</TextMotion>);
    const element = screen.getByText('Retiro');
    const root = { top: 0, left: 0, bottom: 800, right: 390, width: 390, height: 800 };
    const entry = (visible) => ({
      target: element,
      isIntersecting: true,
      rootBounds: root,
      boundingClientRect: { top: 0, left: 0, right: 300, bottom: 100, width: 300, height: 100 },
      intersectionRect: { top: 0, left: 0, right: 300, bottom: visible, width: 300, height: visible },
    });

    act(() => getCallback()([entry(60)]));
    expect(element.dataset.textPending).toBe('true');
    expect(element.dataset.textEntered).toBeUndefined();

    act(() => getCallback()([entry(95)]));
    expect(element.dataset.textEntered).toBe('true');
    expect(element.dataset.textPending).toBeUndefined();
  });

  it('desconecta al desmontar antes de entrar en vista', () => {
    stubMatchMedia();
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const { unmount } = render(<TextMotion when="view">Retiro</TextMotion>);
    const element = screen.getByText('Retiro');

    unmount();
    expect(instances[0].unobserve).toHaveBeenCalledWith(element);
    expect(instances[0].disconnect).toHaveBeenCalled();
  });

  it('deja el contenido disponible sin IntersectionObserver', () => {
    stubMatchMedia();
    vi.stubGlobal('IntersectionObserver', undefined);
    render(<TextMotion when="view">Catálogo</TextMotion>);
    const element = screen.getByText('Catálogo');
    expect(element.dataset.textEntered).toBe('true');
    expect(element.dataset.textPending).toBeUndefined();
  });

  it('entra directo con movimiento reducido sin crear observador', () => {
    stubMatchMedia(true);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    render(<TextMotion when="view">Catálogo</TextMotion>);
    const element = screen.getByText('Catálogo');
    expect(element.dataset.textEntered).toBe('true');
    expect(element.dataset.textPending).toBeUndefined();
    expect(instances).toHaveLength(0);
  });

  it('tolera la ausencia de matchMedia', () => {
    vi.stubGlobal('matchMedia', undefined);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    render(<TextMotion when="view">Catálogo</TextMotion>);
    expect(screen.getByText('Catálogo').dataset.textPending).toBe('true');
    expect(instances).toHaveLength(1);
  });

  it('pinta el estado final sin animación para contenido visible en la primera carga', () => {
    resetFirstPaintForTests();
    stubMatchMedia();
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const original = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = () => ({
      top: 40, bottom: 120, left: 0, right: 300, width: 300, height: 80, x: 0, y: 40,
    });
    try {
      render(
        <>
          <TextMotion as="h2">Título</TextMotion>
          <TextMotion as="h2" when="view">Visible</TextMotion>
        </>
      );
      const title = screen.getByRole('heading', { name: 'Título' });
      const visible = screen.getByRole('heading', { name: 'Visible' });
      expect(title.dataset.textSkip).toBe('true');
      expect(visible.dataset.textSkip).toBe('true');
      expect(visible.dataset.textEntered).toBe('true');
      expect(visible.dataset.textPending).toBeUndefined();
      expect(instances).toHaveLength(0);
    } finally {
      HTMLElement.prototype.getBoundingClientRect = original;
    }
  });
});
