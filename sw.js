/* sw.js - made by WebBasic. Lets the forms open offline. */
const CACHE = 'wb-1u98exh';
const FILES = [
  "./",
  "index.html",
  "common.css",
  "common.js",
  "config/config.js",
  "forms/CustomerEntry.html",
  "forms/CustomerEntry.css",
  "forms/CustomerEntry.js",
  "forms/Index.html",
  "forms/Index.css",
  "forms/Index.js",
  "manifest.webmanifest"
];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
