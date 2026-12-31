// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

const stubViewport = (desktop) => {
  const original = window.matchMedia;
  window.matchMedia = vi.fn((query) => ({
    matches: query.includes('min-width: 1024px') ? desktop : false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  return () => { window.matchMedia = original; };
};

const mockHomeModules = (calls) => {
  vi.doMock('../../components/Home/MobileHomeExperience', () => {
    calls.push('MobileHomeExperience');
    return { default: () => null };
  });
  vi.doMock('../../components/Home/MobileHomeBelowFold', () => {
    calls.push('MobileHomeBelowFold');
    return { default: () => null };
  });
  vi.doMock('../../components/Home/DesktopLanding/index.jsx', () => {
    calls.push('DesktopLanding');
    return { default: () => null };
  });
  vi.doMock('../../data/featuredProducts', () => ({
    loadFeaturedProducts: () => Promise.resolve([]),
  }));
};

afterEach(() => {
  vi.doUnmock('../../components/Home/MobileHomeExperience');
  vi.doUnmock('../../components/Home/MobileHomeBelowFold');
  vi.doUnmock('../../components/Home/DesktopLanding/index.jsx');
  vi.doUnmock('../../data/featuredProducts');
  vi.resetModules();
  vi.unstubAllGlobals();
});

describe('verifier: routeBoot home preload (S1)', () => {
  it('mobile preloads both MobileHomeExperience and MobileHomeBelowFold before render', async () => {
    const calls = [];
    mockHomeModules(calls);
    const restore = stubViewport(false);
    try {
      const { initialRouteTasks } = await import('../routeBoot');
      await Promise.all(initialRouteTasks('/'));
      expect(calls).toContain('MobileHomeExperience');
      expect(calls).toContain('MobileHomeBelowFold');
      expect(calls).not.toContain('DesktopLanding');
    } finally {
      restore();
    }
  });

  it('desktop still preloads only DesktopLanding', async () => {
    const calls = [];
    mockHomeModules(calls);
    const restore = stubViewport(true);
    try {
      const { initialRouteTasks } = await import('../routeBoot');
      await Promise.all(initialRouteTasks('/'));
      expect(calls).toContain('DesktopLanding');
      expect(calls).not.toContain('MobileHomeBelowFold');
    } finally {
      restore();
    }
  });
});
