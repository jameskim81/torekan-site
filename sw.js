// トレ韓 service worker — network-first for pages, cache-first for built assets (the newest 150 kept).
const CACHE = 'torekan-v6';
// built files have new names on every deploy: keep only the most recent ones so the cache does not grow forever
const MAX_ENTRIES = 150;
const trim = (c) => c.keys().then((keys) => Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_ENTRIES)).map((k) => c.delete(k))));
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './index.html', './manifest.webmanifest', './icon-192.png'])));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && !k.startsWith('torekan-audio')).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
async function audioResponse(req) {
  const current = await caches.open('torekan-audio-v3');
  const hit = await current.match(req);
  if (hit) return hit;
  const stale = await caches.match(req, { cacheName: 'torekan-audio-v2' }) ??
    await caches.match(req, { cacheName: 'torekan-audio-v1' });
  try {
    const response = await fetch(req);
    return response.ok ? response : stale ?? response;
  } catch (error) {
    if (stale) return stale;
    throw error;
  }
}
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // fonts, firebase: let the browser handle them
  // the fine pictures of the 3D trip are many: kept here they would push out the files the app needs offline
  if (url.pathname.includes('/trip/seoul-3d/photo/hd/')) return;
  // Keep recordings and the number audio in the same offline cache.
  if (url.pathname.includes('/audio/') || url.pathname.includes('/number-audio/')) {
    e.respondWith(audioResponse(req));
    return;
  }
  if (req.mode === 'navigate' || url.pathname.endsWith('/trip/seoul-3d/audio.json')) {
    e.respondWith(fetch(req).then((r) => {
      if (r.ok) {
        const copy = r.clone();
        e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)));
      }
      return r;
    }).catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy).then(() => trim(c))); } return r; })));
});

// 学習リマインダー (web push, sent once a day by scripts/send-reminders.ts): show it, and open the app when it is tapped
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { /* a push without a readable body still shows the default line */ }
  e.waitUntil(self.registration.showNotification(d.title || 'トレ韓', {
    body: d.body || 'きょうも5分だけ、やってみよう。',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: 'torekan-reminder',
    data: { path: typeof d.path === 'string' && d.path.startsWith('/') ? d.path : '/' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = self.registration.scope + '#' + ((e.notification.data && e.notification.data.path) || '/');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => c.url.startsWith(self.registration.scope));
    if (open) return open.navigate(url).catch(() => null).then(() => open.focus());
    return self.clients.openWindow(url);
  }));
});
