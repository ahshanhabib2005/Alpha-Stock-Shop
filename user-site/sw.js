const CACHE_NAME = "alpha-stock-v1";
const ASSETS_TO_CACHE = [
  "./user-site/index.html",
  "./user-site/manifest.json",
  "./user-site/logo-192.png",
  "./user-site/logo-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});