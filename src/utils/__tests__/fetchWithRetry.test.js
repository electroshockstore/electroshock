import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { fetchWithRetry, fetchWithCache, clearCache } from '../api/fetchWithRetry';

const jsonResponse = (data) => ({
  ok: true,
  status: 200,
  headers: { get: () => 'application/json' },
  json: async () => data,
});

const httpError = (status) => ({
  ok: false,
  status,
  statusText: `HTTP ${status}`,
  headers: { get: () => 'text/plain' },
  json: async () => ({}),
});

const abortError = () => Object.assign(new Error('aborted'), { name: 'AbortError' });

beforeEach(() => {
  clearCache();
  vi.stubGlobal('fetch', vi.fn());
});

afterEach(() => {
  vi.unstubAllGlobals();
  clearCache();
});

describe('fetchWithRetry', () => {
  it('does not retry a 404', async () => {
    globalThis.fetch.mockResolvedValue(httpError(404));

    await expect(fetchWithRetry('/missing', {}, { retryDelay: 1 })).rejects.toThrow('HTTP 404');
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it('does not retry a 400', async () => {
    globalThis.fetch.mockResolvedValue(httpError(400));

    await expect(fetchWithRetry('/bad', {}, { retryDelay: 1 })).rejects.toThrow('HTTP 400');
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it('retries a 503 and succeeds', async () => {
    globalThis.fetch
      .mockResolvedValueOnce(httpError(503))
      .mockResolvedValueOnce(jsonResponse({ ok: true }));

    const response = await fetchWithRetry('/flaky', {}, { retryDelay: 1 });

    expect(response.ok).toBe(true);
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });

  it('retries native network failures (TypeError)', async () => {
    globalThis.fetch
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(jsonResponse({ ok: true }));

    const response = await fetchWithRetry('/offline', {}, { retryDelay: 1 });

    expect(response.ok).toBe(true);
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });

  it('retries a timeout', async () => {
    globalThis.fetch
      .mockRejectedValueOnce(abortError())
      .mockResolvedValueOnce(jsonResponse({ ok: true }));

    const response = await fetchWithRetry('/slow', {}, { retryDelay: 1, timeout: 1000 });

    expect(response.ok).toBe(true);
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });

  it('gives up after the configured retries', async () => {
    globalThis.fetch.mockResolvedValue(httpError(503));

    await expect(
      fetchWithRetry('/down', {}, { retries: 2, retryDelay: 1 })
    ).rejects.toThrow('HTTP 503');

    expect(globalThis.fetch).toHaveBeenCalledTimes(3);
  });
});

describe('fetchWithCache', () => {
  it('coalesces concurrent in-flight requests', async () => {
    globalThis.fetch.mockResolvedValue(jsonResponse({ value: 1 }));

    const [first, second] = await Promise.all([
      fetchWithCache('/data.json', {}, { ttl: 60000 }),
      fetchWithCache('/data.json', {}, { ttl: 60000 }),
    ]);

    expect(first).toEqual({ value: 1 });
    expect(second).toEqual({ value: 1 });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it('serves from cache inside the TTL and refetches after it expires', async () => {
    globalThis.fetch.mockResolvedValue(jsonResponse({ value: 1 }));

    await fetchWithCache('/data.json', {}, { ttl: 60000 });
    await fetchWithCache('/data.json', {}, { ttl: 60000 });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);

    await fetchWithCache('/data.json', {}, { ttl: 0 });
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });

  it('does not cache a failed request', async () => {
    globalThis.fetch.mockResolvedValue(httpError(404));

    await expect(fetchWithCache('/missing.json', {}, { ttl: 60000 })).rejects.toThrow('HTTP 404');
    await expect(fetchWithCache('/missing.json', {}, { ttl: 60000 })).rejects.toThrow('HTTP 404');

    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });
});
