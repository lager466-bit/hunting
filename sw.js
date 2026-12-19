// Sam's Ultimate Hunting App: offline cache.
// The app itself is cached on install. Map tiles, terrain and land-layer images are kept
// as you view them, so areas you've looked at while you had signal still show without it.
const SHELL = 'suha-shell-v5';
const TILES = 'suha-tiles-v1';
const DATA = 'suha-data-v1';
const LIB = 'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/';
const SHELL_URLS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', LIB + 'maplibre-gl.js', LIB + 'maplibre-gl.css'];
const TILE_HOSTS = ['server.arcgisonline.com', 'wayback.maptiles.arcgis.com', 's3.amazonaws.com', 'nsgiwa.novascotia.ca', 'nsgiwa2.novascotia.ca', 'novarocmaps.novascotia.ca'];
const DATA_HOSTS = ['api.open-meteo.com', 's3-us-west-2.amazonaws.com'];
const MAX_TILES = 12000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_URLS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  const keep = [SHELL, TILES, DATA];
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !keep.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

let puts = 0;
async function trim() {
  const c = await caches.open(TILES);
  const keys = await c.keys();
  if (keys.length > MAX_TILES) await Promise.all(keys.slice(0, keys.length - MAX_TILES + 1000).map(k => c.delete(k)));
}

async function tileFirst(req) {
  const c = await caches.open(TILES);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  // identify/legend lookups are live questions, not tiles: don't keep them
  if (res.ok && !/\/(identify|legend)\b/.test(new URL(req.url).pathname)) {
    c.put(req, res.clone());
    if (++puts % 300 === 0) trim();
  }
  return res;
}

async function networkFirst(req) {
  const c = await caches.open(DATA);
  try {
    const res = await fetch(req);
    if (res.ok) c.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await c.match(req, { ignoreSearch: false });
    if (hit) return hit;
    throw err;
  }
}

async function shellFirst(req) {
  const c = await caches.open(SHELL);
  const hit = await c.match(req, { ignoreSearch: true });
  const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || net;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (TILE_HOSTS.includes(u.hostname)) { e.respondWith(tileFirst(req)); return; }
  if (DATA_HOSTS.includes(u.hostname)) { e.respondWith(networkFirst(req)); return; }
  if (u.origin === self.location.origin || req.url.startsWith(LIB)) e.respondWith(shellFirst(req));
});
