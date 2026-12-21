/* sw.js - made by WebBasic. Lets the pages open offline; online it always gets the newest version. */
const CACHE = 'wb-1vm1qrk';
const FILES = [
  "./",
  "index.html",
  "common.css",
  "common.js",
  "config/config.js",
  "forms/LoginForm.html",
  "forms/LoginForm.css",
  "forms/LoginForm.js",
  "forms/adminDashboard.html",
  "forms/adminDashboard.css",
  "forms/adminDashboard.js",
  "forms/New.html",
  "forms/New.css",
  "forms/New.js",
  "images/1787195456289-ac44cfee-lgc-logo-transpar.webp",
  "manifest.webmanifest"
];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
/* Newest version first, so a save shows at once; the saved copy only when offline */
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./'))));
});
