// ============================================================
//  SERVICE WORKER: makes the app work offline.
//  When you change app files, bump VERSION so phones get the update.
// ============================================================
const VERSION = "v17";
const CACHE = `headstart-${VERSION}`;

const APP_SHELL = [
  "./",
  "index.html",
  "css/styles.css",
  "js/app.js",
  "js/backend.js",
  "js/config.js",
  "js/content.js",
  "js/playgrounds.js",
  "js/calcplay.js",
  "js/accplay.js",
  "js/pyplay.js",
  "js/pyworker.js",
  "js/webplay.js",
  "js/netplay.js",
  "js/commplay.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "content/courses.json",
];

// Libraries loaded from CDNs that are safe to cache.
const CDN_HOSTS = ["www.gstatic.com", "cdn.jsdelivr.net"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    // Our own files: try the network first (fresh content), fall back to cache offline.
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("index.html")))
    );
  } else if (CDN_HOSTS.includes(url.hostname)) {
    // Versioned libraries never change: cache first.
    e.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }))
    );
  }
  // Everything else (Firebase login/database calls) goes straight to the network.
});
