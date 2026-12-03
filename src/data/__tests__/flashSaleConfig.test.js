import { describe, it, expect, afterEach, vi } from 'vitest';

const loadConfig = async () => {
  vi.resetModules();
  return (await import('../flashSaleConfig')).flashSaleConfig;
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('flashSaleConfig', () => {
  it('loads with a valid target date when localStorage is blocked', async () => {
    vi.stubGlobal('window', {
      get localStorage() {
        throw new Error('SecurityError');
      },
    });

    const config = await loadConfig();

    expect(Number.isNaN(new Date(config.targetDate).getTime())).toBe(false);
    expect(new Date(config.targetDate).getTime()).toBeGreaterThan(Date.now());
    expect(config.products.length).toBe(3);
  });

  it('ignores a corrupted stored date and falls back to three days', async () => {
    vi.stubGlobal('window', {
      localStorage: {
        getItem: () => 'not-a-date',
        setItem: vi.fn(),
        removeItem: () => {},
      },
    });

    const config = await loadConfig();
    const delta = new Date(config.targetDate).getTime() - Date.now();

    expect(delta).toBeGreaterThan(2 * 24 * 60 * 60 * 1000);
    expect(window.localStorage.setItem).toHaveBeenCalled();
  });

  it('reuses a valid future stored date', async () => {
    const future = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    vi.stubGlobal('window', {
      localStorage: {
        getItem: () => future,
        setItem: vi.fn(),
        removeItem: () => {},
      },
    });

    const config = await loadConfig();

    expect(config.targetDate).toBe(future);
  });
});
