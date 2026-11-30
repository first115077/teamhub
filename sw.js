const CACHE = 'teamhub-v18';
const CORE = ['./', './index.html', './install.html', './leisure.js', './exams.js', './riddles.js', './logo-gamer.svg', './config.js', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// cache only the app shell, Google Fonts and the Firebase SDK files — never Firestore/Auth traffic
const cacheable = url =>
  url.origin === self.location.origin ||
  url.hostname === 'fonts.googleapis.com' ||
  url.hostname === 'fonts.gstatic.com' ||
  url.href.startsWith('https://www.gstatic.com/firebasejs/');

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (!cacheable(url)) return;
  e.respondWith(
    caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});

// tapping a notification opens the app on the right page
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const v = (e.notification.data && e.notification.data.v) || 'home';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.postMessage({ go: v }); return c.focus(); } }
    return self.clients.openWindow('./?v=' + encodeURIComponent(v));
  }));
});
