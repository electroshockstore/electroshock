/**
 * Kill-switch service worker.
 *
 * Context: until 2026-11-28 this site shipped a Workbox precaching service
 * worker (vite-plugin-pwa) that answered every navigation from a frozen
 * precache and cached images CacheFirst. It was dropped from the build on
 * 2026-11-30, but removing the file does NOT unregister it: a 404 on /sw.js
 * makes the update check fail and the old worker keeps serving its precache
 * forever. Every device stayed frozen at its own last deploy, so several site
 * versions (and their baked-in prices) were alive at the same time.
 *
 * This file must stay published at /sw.js. Any client still holding the old
 * worker fetches it on the next navigation, installs it, and the code below
 * deletes every cache, unregisters the worker and reloads the open tabs.
 * After that the client is clean and never comes back here.
 *
 * Do not add caching, precaching, or fetch handlers to this file.
 */

const KILL_SWITCH_MARKER = 'electroshock-kill-switch-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const cacheNames = await caches.keys();
      await Promise.all(cacheNames.map((name) => caches.delete(name)));
    } catch {
      // A cache that cannot be deleted must not block the rest of the cleanup.
    }

    try {
      await self.registration.unregister();
    } catch {
      // Already unregistered, or the runtime refuses: nothing left to do here.
    }

    try {
      const windows = await self.clients.matchAll({ type: 'window' });
      await Promise.all(
        windows.map((client) => client.navigate(client.url).catch(() => null))
      );
    } catch {
      // Reload is best effort; the next manual navigation already hits network.
    }
  })());
});

self.KILL_SWITCH_MARKER = KILL_SWITCH_MARKER;
