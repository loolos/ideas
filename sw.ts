/// <reference lib="webworker" />
/**
 * Service worker. Caches the hub shell on install; apps are cached on demand by
 * the hub (shared/offline.ts) in `ideas-app-<id>` caches. Requests are answered
 * from any cache first, then the network.
 */
export {};

declare const self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<{ url: string; revision: string | null }>;
};

const SHELL = self.__WB_MANIFEST;
const VERSION = SHELL.map((e) => `${e.url}@${e.revision ?? ''}`).join('|');
const HUB_CACHE = `ideas-hub-${hash(VERSION)}`;
const MANIFEST_URL = 'offline-manifest.json';

function hash(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = (h * 33) ^ text.charCodeAt(i);
  return (h >>> 0).toString(36);
}

const abs = (path: string) => new URL(path, self.registration.scope).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const urls = new Set(SHELL.map((e) => abs(e.url)));
      urls.add(self.registration.scope);
      const res = await fetch(abs(MANIFEST_URL), { cache: 'reload' });
      const manifest = (await res.json()) as { hub: { files: string[] } };
      manifest.hub.files.forEach((f) => urls.add(abs(f)));
      const cache = await caches.open(HUB_CACHE);
      await cache.addAll([...urls].map((u) => new Request(u, { cache: 'reload' })));
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names.filter((n) => n.startsWith('ideas-hub-') && n !== HUB_CACHE).map((n) => caches.delete(n)),
      );
      await self.clients.claim();
    })(),
  );
});

// The hub asks the waiting worker to take over when the user accepts an update.
self.addEventListener('message', (event) => {
  if ((event.data as { type?: string } | null)?.type === 'SKIP_WAITING') void self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;

  // Always try the network for the manifest so the hub can see updates.
  if (url.href === abs(MANIFEST_URL)) {
    event.respondWith(fetch(req).catch(async () => (await caches.match(req)) ?? Response.error()));
    return;
  }

  event.respondWith(
    (async () => {
      const isPage = req.mode === 'navigate';
      let cached = await caches.match(req, { ignoreSearch: isPage, ignoreVary: true });
      if (!cached && isPage && url.pathname.endsWith('/')) {
        cached = await caches.match(url.origin + url.pathname + 'index.html', { ignoreVary: true });
      }
      if (cached) return cached;
      try {
        return await fetch(req);
      } catch (err) {
        if (!isPage) throw err;
        return new Response(
          '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
            '<title>Offline</title><body style="font:16px system-ui;padding:2rem">' +
            '<h1>Offline</h1><p>This page has not been downloaded for offline use.</p>' +
            `<p><a href="${self.registration.scope}">Back to ideas</a></p>`,
          { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
        );
      }
    })(),
  );
});
