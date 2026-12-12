/* Service Worker: macht die App offline verfügbar.
 * Bei Änderungen an App oder Daten die Versionsnummer erhöhen. */
const VERSION = "pl-v1";
const SHELL = [
  "./", "index.html", "css/app.css", "js/app.js", "data/porsche-data.js",
  "manifest.json", "icons/icon-180.png", "icons/icon-512.png"
];
const IMG_CACHE = "pl-img-v1";
const API_CACHE = "pl-api-v1";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => ![VERSION, IMG_CACHE, API_CACHE].includes(k)).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Fotos von Wikimedia: einmal laden, dann aus dem Speicher
  if (url.hostname === "upload.wikimedia.org") {
    e.respondWith(caches.open(IMG_CACHE).then(async (c) => {
      const hit = await c.match(req.url);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === "opaque") c.put(req.url, res.clone());
      return res;
    }));
    return;
  }
  // Foto-Infos (Urheber, Lizenz): erst Netz, sonst Speicher
  if (url.hostname === "commons.wikimedia.org") {
    e.respondWith(caches.open(API_CACHE).then(async (c) => {
      try { const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res; }
      catch { const hit = await c.match(req); if (hit) return hit; throw new Error("offline"); }
    }));
    return;
  }
  // Eigene Dateien: sofort aus dem Speicher, im Hintergrund aktualisieren
  if (url.origin === location.origin) {
    e.respondWith(caches.open(VERSION).then(async (c) => {
      const hit = await c.match(req, { ignoreSearch: true });
      const net = fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      return (await net) || (await c.match("index.html")) || new Response("Offline", { status: 503 });
    }));
  }
});
