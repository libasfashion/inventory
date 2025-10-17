const CACHE_NAME = "libas-cache-v1";
const urlsToCache = [
  "/",
  "/static/logo.png",
  "/static/manifest.json"
];

// Install event — cache core files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
  console.log("Service Worker installed.");
});

// Activate event — clear old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  console.log("Service Worker activated.");
});

// Fetch event — serve cache if offline
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return (
        response ||
        fetch(event.request).catch(() => caches.match("/"))
      );
    })
  );
});
