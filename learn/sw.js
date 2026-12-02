// XD Learn moved to https://first115077.github.io/xdlearn/ — remove the old worker and its caches
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('xdlearn-')) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://first115077.github.io/xdlearn/');
})()));
