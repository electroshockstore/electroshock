import { useCallback, useState } from 'react';
import { safeStorage } from '../utils/storage/safeStorage';

const STORAGE_KEY = 'recentSearches';
const MAX = 5;

const readStored = () => {
  const parsed = safeStorage.getJSON(STORAGE_KEY, []);
  return Array.isArray(parsed)
    ? parsed.filter((s) => typeof s === 'string').slice(0, MAX)
    : [];
};

const persist = (next) => {
  safeStorage.setJSON(STORAGE_KEY, next);
};

export const useRecentSearches = () => {
  const [recent, setRecent] = useState(readStored);

  const add = useCallback((term) => {
    const clean = term.trim();
    if (clean.length < 2) return;

    const current = readStored();
    const next = [
      clean,
      ...current.filter((s) => s.toLowerCase() !== clean.toLowerCase()),
    ].slice(0, MAX);

    persist(next);
    setRecent(next);
  }, []);

  const remove = useCallback((term) => {
    const next = readStored().filter((s) => s !== term);
    persist(next);
    setRecent(next);
  }, []);

  const clear = useCallback(() => {
    persist([]);
    setRecent([]);
  }, []);

  return { recent, add, remove, clear };
};
