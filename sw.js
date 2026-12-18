const CACHE_NAME = 'kasirdagang-v12';
const ASSETS = [
  "./",
  "./index.html",
  "./app.css",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./fonts/instrument-sans-latin-400-normal.woff2",
  "./fonts/instrument-sans-latin-500-normal.woff2",
  "./fonts/instrument-sans-latin-600-normal.woff2",
  "./fonts/instrument-sans-latin-700-normal.woff2",
  "./fonts/material-symbols-subset.woff2",
  "./fonts/spline-sans-mono-latin-400-normal.woff2",
  "./fonts/spline-sans-mono-latin-500-normal.woff2",
  "./fonts/spline-sans-mono-latin-600-normal.woff2",
  "./fonts/wix-madefor-display-latin-600-normal.woff2",
  "./fonts/wix-madefor-display-latin-700-normal.woff2"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Halaman: coba jaringan dulu (3 dtk) supaya update langsung terlihat, jatuh ke cache jika offline.
// File lain (css, font, ikon): cache dulu, perbarui diam-diam di belakang.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // API Gemini dll. tidak disentuh

  if (req.mode === 'navigate') {
    e.respondWith(
      new Promise((resolve) => {
        const timer = setTimeout(() => caches.match('./index.html').then((r) => r && resolve(r)), 3000);
        fetch(req).then((res) => {
          clearTimeout(timer);
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put('./index.html', copy));
          resolve(res);
        }).catch(() => {
          clearTimeout(timer);
          caches.match('./index.html').then((r) => resolve(r || Response.error()));
        });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
