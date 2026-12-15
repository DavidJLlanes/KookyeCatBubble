// Service worker de Suki Bubbles: instala la app y la deja jugar sin conexión.
// Estrategia «primero la red»: con internet siempre se sirve la versión nueva
// (y se guarda copia); sin internet, o si la red tarda, se usa la copia.
// Solo toca su propia caché (prefijo suki-bubbles-) y su propia carpeta.
const CACHE = 'suki-bubbles-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './favicon.ico', './assets/icons/icon-192.png'];
const TIMEOUT_MS = 4000;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('suki-bubbles-') && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

const inScope = (url) => url.origin === self.location.origin && url.pathname.startsWith(new URL('./', self.location).pathname);

async function fromCache(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit || request.mode !== 'navigate') return hit;
  return cache.match('./index.html');
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  const network = fetch(request).then((response) => {
    if (response.ok && response.type === 'basic') cache.put(request, response.clone()).catch(() => {});
    return response;
  });
  const timeout = new Promise((resolve) => setTimeout(resolve, TIMEOUT_MS, null));
  const first = await Promise.race([network.catch(() => null), timeout]);
  if (first) return first;
  return (await fromCache(request)) ?? network;
}

// La página manda la lista de archivos que ha cargado (los de antes de que
// este service worker la controlase no pasaron por él) para guardarlos todos.
self.addEventListener('message', (event) => {
  const urls = event.data?.type === 'cache' && Array.isArray(event.data.urls) ? event.data.urls : [];
  const wanted = urls.filter((u) => typeof u === 'string' && inScope(new URL(u, self.location)));
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.all(wanted.map((u) => cache.add(u).catch(() => {})))));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !inScope(new URL(request.url))) return;
  event.respondWith(networkFirst(request));
});
