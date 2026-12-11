// Cada aplicativo mantém seu próprio cache, mesmo em um domínio compartilhado.
const PREFIX = 'pwa:' + encodeURIComponent(self.registration.scope) + ':';
const CACHE_NAME = PREFIX + "atlas-dorso-torax-v2";

const URLS_TO_CACHE = [
  "/",
  "/manifest.json",
  "/static/css/style.css",
  "/static/js/app.js",
  "/static/js/three3d.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(URLS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key.startsWith(PREFIX) && key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request, { cacheName: CACHE_NAME }).then(response => {
      return response || fetch(event.request);
    })
  );
});
