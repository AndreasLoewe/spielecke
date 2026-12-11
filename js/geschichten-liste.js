// Geschichten laden: geschichten/index.json nennt die Dateien, jede Geschichte ist eine eigene JSON-Datei.
// Wird vom Geschichten-Spiel und von der Aufnahmeseite benutzt.
function ladeGeschichten() {
  return fetch('geschichten/index.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : { geschichten: [] }; })
    .catch(function () { return { geschichten: [] }; })
    .then(function (idx) {
      return Promise.all((idx.geschichten || []).map(function (datei) {
        return fetch('geschichten/' + datei, { cache: 'no-cache' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (g) { if (g) g.datei = datei; return g; })
          .catch(function () { return null; });
      }));
    })
    .then(function (liste) { return liste.filter(function (g) { return g && g.seiten && g.seiten.length; }); });
}

// Alle Sätze einer Geschichte in Lesereihenfolge (für die Aufnahmeseite).
function geschichteSaetze(g) {
  var out = [g.titel];
  g.seiten.forEach(function (s) {
    [s.text, s.tippen && s.tippen.hinweis, s.tippen && s.tippen.danach].forEach(function (t) {
      if (t && out.indexOf(t) === -1) out.push(t);
    });
  });
  if (g.ende && out.indexOf(g.ende) === -1) out.push(g.ende);
  return out;
}
