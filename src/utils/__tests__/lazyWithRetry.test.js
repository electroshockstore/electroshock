import { describe, it, expect } from 'vitest';
import { isChunkLoadError, canReload, RELOAD_COOLDOWN_MS } from '../lazyWithRetry';

describe('isChunkLoadError', () => {
  it('detects common dynamic import failures', () => {
    expect(isChunkLoadError(new Error('Failed to fetch dynamically imported module'))).toBe(true);
    expect(isChunkLoadError(new Error('Loading chunk 42 failed'))).toBe(true);
    expect(isChunkLoadError(new Error('Importing a module script failed'))).toBe(true);
    expect(isChunkLoadError({ name: 'ChunkLoadError', message: 'ChunkLoadError' })).toBe(true);
  });

  it('ignores unrelated errors', () => {
    expect(isChunkLoadError(new Error('Network request failed'))).toBe(false);
    expect(isChunkLoadError(null)).toBe(false);
    expect(isChunkLoadError(undefined)).toBe(false);
  });
});

describe('canReload', () => {
  it('allows the first reload', () => {
    expect(canReload(null)).toBe(true);
    expect(canReload('0', 1_000_000)).toBe(true);
  });

  it('blocks reloads inside the cooldown window', () => {
    const now = Date.now();
    expect(canReload(String(now - 1000), now)).toBe(false);
    expect(canReload(String(now - RELOAD_COOLDOWN_MS + 1), now)).toBe(false);
  });

  it('allows a reload after the cooldown', () => {
    const now = Date.now();
    expect(canReload(String(now - RELOAD_COOLDOWN_MS), now)).toBe(true);
  });
});
