// Sam's Ultimate Hunting App: offline cache.
// The app itself is cached on install. Map tiles, terrain and land-layer images are kept
// as you view them, so areas you've looked at while you had signal still show without it.
// Areas saved under Layers › Offline maps have their own store, which is never trimmed.
const SHELL = 'suha-shell-v23';
const TILES = 'suha-tiles-v1';
const DATA = 'suha-data-v1';
const OFFL = 'suha-offline-v1';
const LIB = 'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/';
const CTR = 'https://cdn.jsdelivr.net/npm/maplibre-contour@0.1.0/dist/';
// The map engine is a fixed version that never changes, so it has its own store: an app update doesn't download it again,
// and opening the app doesn't re-check it over the network.
const LIBC = 'suha-lib-4.7.1';
const LIB_URLS = [LIB + 'maplibre-gl.js', LIB + 'maplibre-gl.css', CTR + 'index.min.js'];
const SHELL_URLS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './glyphs-NotoSansMedium-0-255.pbf', './provinces.json', './fr.js', './help.js'];
const TILE_HOSTS = ['server.arcgisonline.com', 'wayback.maptiles.arcgis.com', 's3.amazonaws.com', 'nsgiwa.novascotia.ca', 'nsgiwa2.novascotia.ca', 'novarocmaps.novascotia.ca',
  // land layers across Canada
  'geonb.snb.ca', 'servicescarto.mern.gouv.qc.ca', 'ws.lioservices.lrc.gov.on.ca', 'gis.saskatchewan.ca', 'geospatial.alberta.ca', 'geoweb-ags.bc-er.ca',
  'gov.nl.ca', 'gis.princeedwardisland.ca', 'maps-cartes.ec.gc.ca', 'proxyinternet.nrcan-rncan.gc.ca', 'datacube.services.geo.ca'];
const DATA_HOSTS = ['api.open-meteo.com', 's3-us-west-2.amazonaws.com'];
const MAX_TILES = 12000;

self.addEventListener('install', e => {
  e.waitUntil(Promise.all([
    // 'reload' skips the browser's own short-term copy, so an update always stores the new version of the app
    caches.open(SHELL).then(c => c.addAll(SHELL_URLS.map(u => new Request(u, { cache: 'reload' })))),
    // copy it over from the app's earlier store if it's there, so even this update doesn't download it again
    caches.open(LIBC).then(c => Promise.all(LIB_URLS.map(u => c.match(u).then(h => h || caches.match(u).then(o => o ? c.put(u, o) : c.add(u)))))).catch(() => {})
  ]).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  const keep = [SHELL, LIBC, TILES, DATA, OFFL];
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !keep.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

let puts = 0;
async function trim() {
  const c = await caches.open(TILES);
  const keys = await c.keys();
  if (keys.length > MAX_TILES) await Promise.all(keys.slice(0, keys.length - MAX_TILES + 1000).map(k => c.delete(k)));
}

async function tileFirst(req) {
  // a saved offline area first, then the tiles kept from browsing
  const o = await caches.open(OFFL);
  const saved = await o.match(req.url, { ignoreVary: true });
  if (saved) return saved;
  const c = await caches.open(TILES);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  // identify/legend lookups are live questions, not tiles: don't keep them
  if (res.ok && !/\/(identify|legend|query)\b/.test(new URL(req.url).pathname)) {
    c.put(req, res.clone());
    if (++puts % 300 === 0) trim();
  }
  return res;
}

let dputs = 0;
async function trimData(c) { // every forecast has its own address, so old ones pile up: keep the newest 60
  const keys = await c.keys(); if (keys.length > 60) await Promise.all(keys.slice(0, keys.length - 60).map(k => c.delete(k)));
}

async function networkFirst(req) {
  const c = await caches.open(DATA);
  try {
    const res = await fetch(req);
    if (res.ok) { c.put(req, res.clone()); if (++dputs % 10 === 1) trimData(c); }
    return res;
  } catch (err) {
    const hit = await c.match(req, { ignoreSearch: false });
    if (hit) return hit;
    throw err;
  }
}

async function libFirst(req) {
  const c = await caches.open(LIBC);
  const hit = await c.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) c.put(req, res.clone());
  return res;
}

async function shellFirst(req) {
  const c = await caches.open(SHELL);
  const hit = await c.match(req, { ignoreSearch: true });
  const net = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || net;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // the app downloading an area to save: it keeps the tile itself, so let it straight through
  if (req.cache === 'no-store') return;
  const u = new URL(req.url);
  if (TILE_HOSTS.includes(u.hostname)) { e.respondWith(tileFirst(req)); return; }
  if (DATA_HOSTS.includes(u.hostname)) { e.respondWith(networkFirst(req)); return; }
  if (req.url.startsWith(LIB) || req.url.startsWith(CTR)) { e.respondWith(libFirst(req)); return; }
  if (u.origin === self.location.origin) e.respondWith(shellFirst(req));
});
