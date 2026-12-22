/* Service worker: app shell + the saved city's pages, so the site opens instantly and works offline.
   HTML, JS, JSON and the manifest are network-first (so updates arrive at once), everything else (images) cache-first. */
const V = 'v2';
const SHELL = ['/', '/en/', '/app.js', '/icon.svg', '/manifest.webmanifest', '/offline/'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V && k !== 'meta').map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// The page tells us which city to keep: its today page, this and next month, and the next 7 day pages (if they exist).
self.addEventListener('message', (e) => {
  const m = e.data || {};
  if (m.type !== 'city' || !/^[a-z-]+$/.test(m.city)) return;
  const pre = m.lang === 'en' ? '/en' : '';
  const urls = [`${pre}/${m.city}/`];
  const now = new Date(Date.now() + 5.5 * 3600e3);
  for (let i = 0; i < 2; i++) { const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i, 1)); urls.push(`${pre}/${m.city}/${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/`); }
  if (m.dayPages) for (let i = 0; i < 7; i++) { const d = new Date(now.getTime() + i * 864e5); urls.push(`${pre}/${m.city}/${d.toISOString().slice(0, 4)}/${d.toISOString().slice(5, 7)}/${d.toISOString().slice(8, 10)}/`); }
  e.waitUntil(caches.open(V).then((c) => Promise.all(urls.map((u) => fetch(u).then((r) => r.ok && c.put(u, r)).catch(() => {})))));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((res) => { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); return res; })
      .catch(() => caches.match(r).then((m) => m || caches.match('/offline/'))));
    return;
  }
  if (/\.(js|json|webmanifest)$/.test(new URL(r.url).pathname)) {
    e.respondWith(fetch(r).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r).then((m) => m || Response.error())));
    return;
  }
  e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => { if (res.ok && /\.(svg|png)$/.test(r.url)) { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); } return res; })));
});
// Web Push (opt-in reminders from workers/push).
// Pushes carry no payload; the text comes from the Worker's /latest for this subscription.
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'pushid') e.waitUntil(caches.open('meta').then((c) => c.put('/__push', new Response(JSON.stringify(e.data)))));
});
self.addEventListener('push', (e) => {
  e.waitUntil(caches.open('meta').then((c) => c.match('/__push')).then((r) => r ? r.json() : null)
    .then((m) => m ? fetch(`${m.w}/latest?id=${m.id}`).then((r) => r.json()) : null).catch(() => null)
    .then((p) => self.registration.showNotification((p && p.title) || 'पंचांग', { body: (p && p.body) || '', icon: '/icon-192.png', badge: '/icon-192.png', data: { url: (p && p.url) || '/' } })));
});
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(clients.openWindow(e.notification.data.url)); });
