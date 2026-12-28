import { useCallback, useSyncExternalStore } from 'react';
import { getAppScroller } from '../context/ScrollContext';

// One listener and idle timer per timeout, shared by all controls.
const stores = new Map();

const readTop = (target) => {
  if (!target) return 0;
  return target === window ? window.scrollY : target.scrollTop;
};

const isMatch = (threshold, mode, active, top) =>
  mode === 'position' ? top > threshold : active && top > threshold;

const getStore = (idleMs) => {
  if (stores.has(idleMs)) return stores.get(idleMs);
  const subscribers = new Set();
  let active = false;
  let top = 0;
  let timer;
  let target;
  let lastScroll = 0;

  const notify = () => {
    for (const subscriber of subscribers) {
      const next = isMatch(subscriber.threshold, subscriber.mode, active, top);
      if (next !== subscriber.value) {
        subscriber.value = next;
        subscriber.callback();
      }
    }
  };
  const onIdle = () => {
    const remaining = idleMs - (Date.now() - lastScroll);
    if (remaining > 0) {
      timer = setTimeout(onIdle, remaining);
      return;
    }
    timer = undefined;
    active = false;
    notify();
  };
  const onScroll = () => {
    top = readTop(target);
    active = true;
    lastScroll = Date.now();
    if (timer === undefined) timer = setTimeout(onIdle, idleMs);
    notify();
  };
  const store = {
    getSnapshot: (threshold, mode) => isMatch(threshold, mode, active, top),
    subscribe: (threshold, mode, callback) => {
      if (!subscribers.size) {
        target = getAppScroller() || window;
        top = readTop(target);
        target.addEventListener('scroll', onScroll, { passive: true });
      }
      const subscriber = {
        threshold,
        mode,
        callback,
        value: isMatch(threshold, mode, active, top),
      };
      subscribers.add(subscriber);
      return () => {
        subscribers.delete(subscriber);
        if (!subscribers.size) {
          target.removeEventListener('scroll', onScroll);
          clearTimeout(timer);
          timer = undefined;
          active = false;
          top = 0;
          target = null;
        }
      };
    },
  };
  stores.set(idleMs, store);
  return store;
};

const serverSnapshot = () => false;

const useSharedScroll = (threshold, idleMs, mode) => {
  const store = getStore(idleMs);
  const subscribe = useCallback(
    (callback) => store.subscribe(threshold, mode, callback),
    [store, threshold, mode]
  );
  const snapshot = useCallback(
    () => store.getSnapshot(threshold, mode),
    [store, threshold, mode]
  );
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
};

// True while the page is actively scrolling past the threshold.
export const useScrollActivity = (threshold = 0, idleMs = 1200) =>
  useSharedScroll(threshold, idleMs, 'activity');

// True whenever the scroll position is past the threshold, even at rest.
export const useScrollThreshold = (threshold = 0, idleMs = 1200) =>
  useSharedScroll(threshold, idleMs, 'position');
