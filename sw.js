const V = 'calendar2027-v1.4.5';
const CORE = ["./", "index.html", "manifest.webmanifest", "hijri.json", "favicon.ico", "apple-touch-icon.png", "app-icon-16.png", "app-icon-32.png", "app-icon-48.png", "app-icon-192.png", "app-icon-512.png", "app-icon-1024.png", "app-icon-180.png", "app-icon-152.png", "app-favicon-32.png", "app-favicon-48.png", "app-maskable-192.png", "app-maskable-512.png"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(CORE).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.pathname.endsWith('hijri.json')) {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok && u.origin === location.origin) { const cp = res.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return res; }).catch(() => caches.match('index.html'))));
});
