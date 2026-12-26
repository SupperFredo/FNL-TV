const CACHE = "fnltv-pwa-v12";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([
    "./", "./ios.html", "./index.html", "./tesla.html", "./fnl_sync.js",
    "./manifest.json", "./icon.svg", "./apple-touch-icon.png"
  ])));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.url.includes("fnltv_catalog.json") || e.request.url.includes("streamtest_live.json") || e.request.url.includes("user_sync.json") || e.request.url.includes(".m3u")) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
