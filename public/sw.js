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
    }

    try {
      await self.registration.unregister();
    } catch {
    }

    try {
      const windows = await self.clients.matchAll({ type: 'window' });
      await Promise.all(
        windows.map((client) => client.navigate(client.url).catch(() => null))
      );
    } catch {
    }
  })());
});

self.KILL_SWITCH_MARKER = KILL_SWITCH_MARKER;
