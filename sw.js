// The Royal Blast service worker — always-fresh strategy.
// HTML and version.json: network-first (never pinned to an old build).
// Versioned assets (static/*.js|css?v=X): cache-first, they are immutable per version.
// Bump VERSION together with static/version.json on every release.
const VERSION = "2026.12.21.14";
const CACHE = "royal-blast-" + VERSION;

self.addEventListener("install", (event) => {
  // Take over immediately; do not wait for old tabs to close.
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Drop caches from older versions.
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Never touch Supabase / cross-origin API traffic.
  if (url.origin !== self.location.origin) return;

  // Version probe: always network, never cache.
  if (url.pathname.endsWith("/static/version.json")) {
    event.respondWith(fetch(req, { cache: "no-store" }));
    return;
  }

  // Page navigations (opening the installed app): network-first so the
  // latest uploaded index.html always wins; cache only as offline fallback.
  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req, { cache: "no-store" });
          const cache = await caches.open(CACHE);
          cache.put("./index.html", fresh.clone());
          return fresh;
        } catch (e) {
          const cache = await caches.open(CACHE);
          return (await cache.match("./index.html")) || Response.error();
        }
      })()
    );
    return;
  }

  // Versioned static assets (?v=...): immutable, cache-first.
  if (url.searchParams.has("v")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const hit = await cache.match(req);
        if (hit) return hit;
        const fresh = await fetch(req);
        if (fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      })()
    );
    return;
  }

  // Everything else same-origin (logo, icons, manifest): stale-while-revalidate.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      const network = fetch(req)
        .then((fresh) => {
          if (fresh.ok) cache.put(req, fresh.clone());
          return fresh;
        })
        .catch(() => hit);
      return hit || network;
    })()
  );
});
