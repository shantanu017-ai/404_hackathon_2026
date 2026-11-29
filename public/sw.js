const VERSION = "bml-v2";
const HTML_CACHE = `${VERSION}-html`;
const ASSET_CACHE = `${VERSION}-assets`;
const SHELL_KEY = "/__bureau-offline";
const SHELL_SOURCE = "/offline-please-ignore";

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const response = await fetch(SHELL_SOURCE, { cache: "reload" });
        const html = await response.text();
        if (response.status === 404 && html) {
          const cache = await caches.open(HTML_CACHE);
          await cache.put(
            SHELL_KEY,
            new Response(html, {
              status: 404,
              headers: { "content-type": "text/html; charset=utf-8" },
            }),
          );
        }
      } catch {
        /* first install offline: keep the worker, retry the shell on next load */
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => !key.startsWith(VERSION)).map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

async function trim(cache, max) {
  const keys = await cache.keys();
  const pages = keys.filter((key) => !key.url.endsWith(SHELL_KEY));
  if (pages.length <= max) return;
  await Promise.all(
    pages.slice(0, pages.length - max).map((key) => cache.delete(key)),
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(HTML_CACHE);
        try {
          const response = await fetch(request);
          if (response.ok) {
            await cache.put(request, response.clone());
            await trim(cache, 24);
          }
          return response;
        } catch {
          const visited = await cache.match(request);
          if (visited) return visited;
          const shell = await cache.match(SHELL_KEY);
          return (
            shell ??
            new Response("Offline, and this browser has not kept a copy yet.", {
              status: 503,
              headers: { "content-type": "text/plain; charset=utf-8" },
            })
          );
        }
      })(),
    );
    return;
  }

  const isAsset =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname === "/icon.svg" ||
    url.pathname === "/favicon.ico" ||
    url.pathname === "/opengraph-image.png";

  if (!isAsset) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(ASSET_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })(),
  );
});