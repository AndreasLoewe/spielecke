// Offline-Speicher: alle Dateien beim ersten Besuch ablegen, danach aus dem Speicher laden.
// Nach jeder Änderung an der App VERSION erhöhen, dann holt sich das Tablet die neue Fassung.
var VERSION = 'spielecke-8';
var FILES = [
  './', 'index.html', 'manifest.webmanifest', 'lib/phaser.min.js',
  'js/assets.js', 'js/assets2.js', 'js/audio.js', 'js/stimme.js', 'js/ui.js', 'js/fire.js', 'js/drive.js', 'js/count.js', 'js/puzzle.js', 'js/memory.js', 'js/ladder.js', 'js/search.js', 'js/sort.js', 'js/geschichten-liste.js', 'js/geschichten.js', 'js/mittelalter.js', 'js/illy.js', 'js/main.js', 'js/timer.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION && k.indexOf('-stimme') === -1; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  // Aufnahmen und Geschichten: JSON-Dateien immer frisch aus dem Netz (offline aus dem Speicher),
  // Ton- und Bilddateien einmal holen und behalten.
  if (url.pathname.indexOf('/stimme/') !== -1 || url.pathname.indexOf('/geschichten/') !== -1) {
    var liste = url.pathname.slice(-5) === '.json';
    e.respondWith(caches.open(VERSION + '-stimme').then(function (c) {
      return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
        if (hit && !liste) return hit;
        return fetch(e.request).then(function (r) {
          if (r.ok) c.put(e.request, r.clone());
          return r;
        }).catch(function () { return hit; });
      });
    }));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fetch(e.request); }));
});
