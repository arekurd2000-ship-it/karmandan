/* Livia & Liana — caches the whole app so it works offline.
   When you change any file here, bump VERSION so devices update. */
const VERSION = 'v21';
const CACHE = 'livia-liana-' + VERSION;
const FILES = ['./', './index.html', './english.js', './skills.js', './family.js', './extras.js', './english2.js', './maths.js', './languages.js', './fun.js', './parent.js', './school.js', './rewards.js', './map.js', './study.js', './exam.js', './words.js','./manifest.json', './icon-180.png', './icon-192.png', './icon-512.png', './photos/livia.jpg', './photos/liana.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('livia-liana-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Network first (fresh version), cache as fallback (offline)
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.mode === 'navigate' ? './index.html' : req, copy)); }
      return res;
    }).catch(() => caches.match(req.mode === 'navigate' ? './index.html' : req))
  );
});
