// Offline-Speicher: alle Dateien beim ersten Besuch ablegen, danach aus dem Speicher laden.
// Nach jeder Änderung an der App VERSION erhöhen, dann holt sich das Tablet die neue Fassung.
var VERSION = 'spielecke-2';
var FILES = [
  './', 'index.html', 'manifest.webmanifest', 'lib/phaser.min.js',
  'js/assets.js', 'js/audio.js', 'js/ui.js', 'js/fire.js', 'js/drive.js', 'js/count.js', 'js/puzzle.js', 'js/memory.js', 'js/ladder.js', 'js/search.js', 'js/main.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fetch(e.request); }));
});
