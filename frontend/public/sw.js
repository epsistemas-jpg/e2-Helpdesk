const CACHE_NAME = "e2-helpdesk-shell-v1";
const STATIC_PATHS = [
    "/index.html",
    "/manifest.webmanifest",
    "/pwa-register.js",
    "/icons/icon-192.png",
    "/icons/icon-512.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(STATIC_PATHS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;
    const url = new URL(request.url);

    // Nunca se cachean APIs, sesiones, tickets ni peticiones externas.
    if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

    event.respondWith(
        fetch(request)
            .then(response => {
                if (response.ok && (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/pages/") || STATIC_PATHS.includes(url.pathname))) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
                }
                return response;
            })
            .catch(() => caches.match(request).then(cached => cached || caches.match("/index.html")))
    );
});
