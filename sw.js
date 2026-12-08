// Service Worker: legt die App im Gerät ab, damit sie auch ohne Internet startet.
// Mit Internet wird immer zuerst die neueste Version geladen, ohne Internet die gespeicherte.
// WICHTIG: Bei jedem Update den Namen V hochzählen (v1 -> v2 ...), damit alte Dateien ersetzt werden.
const V = "geografie-v22";
const FILES = ["./", "./index.html", "./app.js", "./content.js", "./maps.js", "./maps-sn.js", "./maps-wk.js", "./maps-kl.js", "./kartenlesen.js", "./maps-eu.js", "./maps-de.js", "./maps-kueste.js", "./maps-nb.js", "./fortschritt-diagramm.js", "./fortschritt-diagramm.css", "./globus.js", "./manifest.webmanifest",
               "./icon.svg", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(V)
      .then(c => c.addAll(FILES.map(u => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // Erst das Netz (damit Updates sofort erscheinen), nach 4 Sekunden oder ohne Internet der Zwischenspeicher.
  e.respondWith(
    caches.open(V).then(async c => {
      const net = fetch(e.request.url, { cache: "no-cache" })
        .then(r => { if (r && r.ok) c.put(e.request, r.clone()); return r; });
      const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error("t")), 4000));
      try { return await Promise.race([net, timeout]); }
      catch (err) { return (await c.match(e.request, { ignoreSearch: true })) || (await net.catch(() => null)) || c.match("./index.html"); }
    })
  );
});
