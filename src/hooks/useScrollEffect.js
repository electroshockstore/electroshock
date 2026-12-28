import { useScrollThreshold } from './useScrollActivity';

// Kept for existing consumers: position threshold backed by the shared scroll store.
export const useScrollEffect = (threshold = 20) => useScrollThreshold(threshold);
