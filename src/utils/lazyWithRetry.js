import { lazy } from 'react';
import { safeStorage } from './storage/safeStorage';

const RELOAD_KEY = 'chunk_reload_at';
export const RELOAD_COOLDOWN_MS = 30 * 1000;
const RETRY_DELAY_MS = 250;

export const isChunkLoadError = (error) => {
  const message = String(error?.message || error || '');
  return /ChunkLoadError|Loading chunk|Loading CSS chunk|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(message);
};

export const canReload = (lastReloadAt, now = Date.now()) =>
  !lastReloadAt || now - Number(lastReloadAt) >= RELOAD_COOLDOWN_MS;

const reloadOnce = () => {
  const lastReloadAt = safeStorage.getItem(RELOAD_KEY);
  if (!canReload(lastReloadAt)) return false;

  safeStorage.setItem(RELOAD_KEY, String(Date.now()));

  if (typeof window !== 'undefined' && typeof window.location?.reload === 'function') {
    window.location.reload();
    return true;
  }

  return false;
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const lazyWithRetry = (importer) =>
  lazy(async () => {
    try {
      return await importer();
    } catch (error) {
      if (!isChunkLoadError(error)) throw error;

      await wait(RETRY_DELAY_MS);

      try {
        return await importer();
      } catch (retryError) {
        reloadOnce();
        throw retryError;
      }
    }
  });

export default lazyWithRetry;
