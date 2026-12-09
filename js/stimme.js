// Eigene Aufnahmen aus dem Ordner stimme/ (Liste in stimme/index.json).
// Fehlt eine Aufnahme, spricht die Tablet-Stimme (siehe Voice in audio.js).
var Stimme = (function () {
  var liste = null;
  var laden = fetch('stimme/index.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : { dateien: {} }; })
    .catch(function () { return { dateien: {} }; })
    .then(function (j) {
      liste = (j && j.dateien) || {};
      // Alle Aufnahmen einmal holen, damit sie auch offline da sind (der Service Worker speichert sie).
      Object.keys(liste).forEach(function (k) { fetch('stimme/' + liste[k]).catch(function () {}); });
      return liste;
    });
  Clips.setLoader(function (k) {
    return laden.then(function (l) {
      if (!l[k]) return null;
      return fetch('stimme/' + l[k]).then(function (r) { return r.ok ? r.arrayBuffer() : null; });
    });
  });
  return { anzahl: function () { return liste ? Object.keys(liste).length : 0; } };
})();
