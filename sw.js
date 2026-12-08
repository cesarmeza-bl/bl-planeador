// Ruta Diamante — service worker: funciona sin internet y se actualiza solo
const VERSION = "ruta-diamante-2026-12-08-7";
const CORE = [
  "./", "index.html", "manifest.webmanifest", "favicon.ico",
  "icons/rd-icon-192.png", "icons/rd-icon-512.png", "icons/rd-apple-touch-icon.png",
  "icons/rd-favicon-32.png", "icons/rd-favicon-64.png", "icons/rd-diamond.png", "icons/rd-wordmark.png",
  "img/hero-ruta.webp", "img/hero-ruta-wide.webp", "img/bg-land.webp", "img/bg-port.webp"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => !k.startsWith(VERSION)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Página: primero la red (para recibir actualizaciones); sin internet usa la copia guardada
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put("index.html", copy)); return r; })
        .catch(() => caches.match("index.html"))
    );
    return;
  }

  // Tipografías de Google: copia guardada y se refresca en segundo plano
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.open(VERSION + "-fonts").then(c => c.match(req).then(hit => {
        const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
        return hit || net;
      }))
    );
    return;
  }

  // Manifest e íconos: primero la red, para que el ícono instalado siempre sea el más reciente
  if (url.origin === location.origin && (url.pathname.endsWith(".webmanifest") || url.pathname.startsWith("/icons/") || url.pathname === "/favicon.ico")) {
    e.respondWith(
      fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return r; })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Archivos propios: copia guardada, con respaldo de la red
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return r;
      }))
    );
  }
});
