import { describe, it, expect, afterEach, vi } from 'vitest';
import { safeStorage } from '../storage/safeStorage';

const createMemoryStorage = () => {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
    removeItem: (k) => { map.delete(k); },
  };
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('safeStorage', () => {
  it('returns the fallback when there is no window', () => {
    expect(safeStorage.getItem('missing', 'fallback')).toBe('fallback');
    expect(safeStorage.setItem('x', 'y')).toBe(false);
  });

  it('reads, writes and removes against localStorage', () => {
    vi.stubGlobal('window', { localStorage: createMemoryStorage() });

    expect(safeStorage.setItem('key', 'value')).toBe(true);
    expect(safeStorage.getItem('key')).toBe('value');
    expect(safeStorage.getItem('absent', 'default')).toBe('default');
    expect(safeStorage.removeItem('key')).toBe(true);
    expect(safeStorage.getItem('key')).toBeNull();
  });

  it('does not throw when accessing localStorage throws (blocked storage)', () => {
    vi.stubGlobal('window', {
      get localStorage() {
        throw new Error('SecurityError');
      },
    });

    expect(() => safeStorage.getItem('key', 'fallback')).not.toThrow();
    expect(safeStorage.getItem('key', 'fallback')).toBe('fallback');
    expect(safeStorage.setItem('key', 'value')).toBe(false);
  });

  it('does not throw when setItem throws (quota / private mode)', () => {
    vi.stubGlobal('window', {
      localStorage: {
        getItem: () => null,
        setItem: () => { throw new Error('QuotaExceededError'); },
        removeItem: () => {},
      },
    });

    expect(safeStorage.setItem('key', 'value')).toBe(false);
  });

  it('parses JSON safely', () => {
    vi.stubGlobal('window', { localStorage: createMemoryStorage() });

    expect(safeStorage.getJSON('json', [])).toEqual([]);
    safeStorage.setJSON('json', { a: 1 });
    expect(safeStorage.getJSON('json', null)).toEqual({ a: 1 });

    window.localStorage.setItem('json', '{broken');
    expect(safeStorage.getJSON('json', 'fallback')).toBe('fallback');
  });
});
