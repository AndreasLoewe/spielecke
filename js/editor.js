// Geschichten-Editor: Seiten einer Geschichte bearbeiten, Vorschau mit Phaser, Speichern als ZIP.
// Entwürfe bleiben im Browser (localStorage), eigene Bilder in IndexedDB.

var BILD_NAMEN = {
  kuh: 'Kuh', schwein: 'Schwein', huhn: 'Huhn', ei: 'Ei', traktor: 'Traktor', scheune: 'Scheune', sonne: 'Sonne', wolke: 'Wolke',
  heu: 'Heu', pfuetze: 'Pfütze', baeuerin: 'Bäuerin', zaun: 'Zaun', buch: 'Buch',
  firetruck: 'Feuerwehrauto', police: 'Polizeiauto', heli: 'Hubschrauber', ladder: 'Drehleiter', helmet: 'Feuerwehrhelm',
  cap: 'Polizeimütze', cone: 'Hütchen', flame: 'Feuer', house: 'Haus', tower: 'Hochhaus', feuerwache: 'Feuerwache',
  polizeiwache: 'Polizeiwache', hydrant: 'Hydrant', kelle: 'Polizeikelle', schlauch: 'Schlauch',
  cat: 'Katze', dog: 'Hund', duck: 'Ente', teddy: 'Teddy', ball: 'Ball', balloon: 'Luftballon', bike: 'Fahrrad',
  tree: 'Baum', star: 'Stern', blanket: 'Decke'
};
var KOMMT = { '': 'ist schon da', links: 'von links', rechts: 'von rechts', oben: 'fällt von oben', unten: 'kommt von unten', klein: 'wächst' };
var ANIMATIONEN = { '': 'keine', wackeln: 'wackeln', huepfen: 'hüpfen', schweben: 'schweben', pulsieren: 'pulsieren', drehen: 'drehen', fahren: 'fahren (rütteln)' };
var TOENE = { '': 'kein', pop: 'Plopp', success: 'Jubel', tap: 'Klick', flip: 'Ping', wrong: 'Oh-oh' };

var $ = function (id) { return document.getElementById(id); };
var ENTWURF_KEY = 'spielecke-editor';
var repo = [], repoIndex = [], entwuerfe = {}, g = null, nr = 0, sel = null, aktionSel = null;
try { entwuerfe = JSON.parse(localStorage.getItem(ENTWURF_KEY) || '{}'); } catch (e) {}

// ---------- Eigene Bilder (IndexedDB) ----------
var bilderDb = new Promise(function (ok) {
  var r = indexedDB.open('spielecke-editor-bilder', 1);
  r.onupgradeneeded = function () { r.result.createObjectStore('bilder'); };
  r.onsuccess = function () { ok(r.result); };
  r.onerror = function () { ok(null); };
});
var eigeneBilder = {};   // name -> dataURL
function bilderLaden() {
  return bilderDb.then(function (d) {
    if (!d) return;
    return new Promise(function (ok) {
      var c = d.transaction('bilder').objectStore('bilder').openCursor();
      c.onsuccess = function () { var cur = c.result; if (!cur) return ok(); eigeneBilder[cur.key] = cur.value; cur.continue(); };
    });
  });
}
function bildSpeichern(name, url) {
  eigeneBilder[name] = url;
  bilderDb.then(function (d) { if (d) d.transaction('bilder', 'readwrite').objectStore('bilder').put(url, name); });
  texturLaden(name);
}
function texturLaden(name) {
  var sc = szene(); if (!sc) return;
  var key = 'gb_' + name;
  if (sc.textures.exists(key)) return;
  if (eigeneBilder[name]) {
    sc.textures.once('addtexture-' + key, function () { zeichnen(); });
    sc.textures.addBase64(key, eigeneBilder[name]);
  } else {
    sc.load.image(key, 'geschichten/bilder/' + name);
    sc.load.once('complete', function () { zeichnen(); });
    sc.load.start();
  }
}
function bildDatei(cb) {
  var inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/png,image/jpeg,image/webp';
  inp.onchange = function () {
    var f = inp.files[0]; if (!f) return;
    // Verkleinern auf höchstens 1200 px, damit die Spielecke schnell bleibt.
    var img = new Image();
    img.onload = function () {
      var s = Math.min(1, 1200 / Math.max(img.width, img.height));
      var c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      var png = /png|webp/.test(f.type);
      var name = f.name.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9äöüß-]+/g, '-').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss') + (png ? '.png' : '.jpg');
      bildSpeichern(name, c.toDataURL(png ? 'image/png' : 'image/jpeg', 0.85));
      cb('datei:' + name);
    };
    img.src = URL.createObjectURL(f);
  };
  inp.click();
}

// ---------- Geschichten laden und speichern ----------
function merken() {
  if (!g) return;
  g.geaendert = true;
  entwuerfe[g.datei] = g;
  try { localStorage.setItem(ENTWURF_KEY, JSON.stringify(entwuerfe)); $('stand').textContent = 'Im Browser gespeichert ' + new Date().toLocaleTimeString('de-DE').slice(0, 5); }
  catch (e) { $('stand').textContent = 'Speichern im Browser fehlgeschlagen (zu groß?)'; }
}
function auswahlListe() {
  var alle = {};
  repo.forEach(function (x) { alle[x.datei] = x; });
  Object.keys(entwuerfe).forEach(function (k) { alle[k] = entwuerfe[k]; });
  $('wahl').innerHTML = Object.keys(alle).map(function (k) {
    return '<option value="' + k + '">' + (alle[k].titel || k) + (entwuerfe[k] ? ' (Entwurf)' : '') + '</option>';
  }).join('');
  if (g) $('wahl').value = g.datei;
  return alle;
}
function oeffnen(datei) {
  var alle = auswahlListe();
  g = JSON.parse(JSON.stringify(alle[datei]));
  g.datei = datei;
  nr = 0; sel = null; aktionSel = null;
  $('wahl').value = datei;
  alleBilderLaden();
  allesNeu();
}
function alleBilderLaden() {
  g.seiten.forEach(function (s) {
    [s.hintergrund].concat((s.figuren || []).map(function (f) { return f.bild; })).forEach(function (b) {
      if (b && b.indexOf('datei:') === 0) texturLaden(b.slice(6));
    });
  });
}
function sauber() {
  var c = JSON.parse(JSON.stringify(g));
  delete c.datei; delete c.geaendert;
  c.seiten.forEach(function (s) {
    (s.figuren || []).forEach(function (f) { Object.keys(f).forEach(function (k) { if (f[k] === '' || f[k] === false || f[k] === null) delete f[k]; }); });
    if (s.tippen) {
      if (!s.tippen.figur) delete s.tippen;
      else (s.tippen.aktionen || []).forEach(function (a) { Object.keys(a).forEach(function (k) { if (a[k] === '' || a[k] === false || a[k] === null) delete a[k]; }); });
    }
  });
  return c;
}
$('wahl').onchange = function () { oeffnen($('wahl').value); };
$('neu').onclick = function () {
  var n = 1, datei;
  do { datei = 'geschichte-' + n + '.json'; n++; } while (entwuerfe[datei] || repo.some(function (x) { return x.datei === datei; }));
  entwuerfe[datei] = { datei: datei, titel: 'Neue Geschichte', bild: 'buch', ende: 'Ende!', seiten: [neueSeite()] };
  try { localStorage.setItem(ENTWURF_KEY, JSON.stringify(entwuerfe)); } catch (e) {}
  oeffnen(datei);
};
function neueSeite() { return { hintergrund: 'wiese', figuren: [], text: '' }; }

$('zipBtn').onclick = function () {
  var c = sauber(), enc = new TextEncoder(), dateien = [];
  dateien.push({ name: 'geschichten/' + g.datei, daten: enc.encode(JSON.stringify(c, null, 2) + '\n') });
  var idx = repoIndex.slice();
  if (idx.indexOf(g.datei) === -1) idx.push(g.datei);
  dateien.push({ name: 'geschichten/index.json', daten: enc.encode(JSON.stringify({ geschichten: idx }) + '\n') });
  var benutzt = {};
  c.seiten.forEach(function (s) {
    [s.hintergrund].concat((s.figuren || []).map(function (f) { return f.bild; })).forEach(function (b) { if (b && b.indexOf('datei:') === 0) benutzt[b.slice(6)] = true; });
  });
  Object.keys(benutzt).forEach(function (n) {
    if (!eigeneBilder[n]) return;   // liegt schon im Repo
    var bin = atob(eigeneBilder[n].split(',')[1]), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    dateien.push({ name: 'geschichten/bilder/' + n, daten: u });
  });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(zip(dateien));
  a.download = 'spielecke-' + g.datei.replace('.json', '') + '.zip';
  document.body.appendChild(a); a.click(); a.remove();
  $('stand').textContent = 'ZIP erstellt. Hochladen oder Claude geben.';
};
$('kopieren').onclick = function () {
  var t = JSON.stringify(sauber(), null, 2);
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { $('stand').textContent = 'In die Zwischenablage kopiert.'; })
    .catch(function () { $('stand').textContent = 'Kopieren ging nicht.'; });
};

// ---------- Vorschau-Szene ----------
function szene() { return game.scene.getScene('Editor'); }
function zeichnen() { var s = szene(); if (s && s.sys.isActive()) s.zeichnen(); }

class EditorScene extends Phaser.Scene {
  constructor() { super('Editor'); }
  create() {
    var scene = this;
    this.ebene = null;
    this.input.on('dragstart', function (p, obj) { obj.setAlpha(obj.ziehAlpha || 0.8); });
    this.input.on('drag', function (p, obj, x, y) { obj.x = Math.round(x); obj.y = Math.round(y); });
    this.input.on('dragend', function (p, obj) {
      if (obj.ziel) { obj.ziel.x = obj.x; obj.ziel.y = obj.y; }
      else { obj.fig.x = obj.x; obj.fig.y = obj.y; }
      merken(); panel(); scene.zeichnen();
    });
    if (g) this.zeichnen();
  }
  zeichnen() {
    var scene = this;
    if (this.ebene) this.ebene.destroy();
    this.tweens.killAll();
    if (!g) return;
    var s = g.seiten[nr], e = this.ebene = this.add.container(0, 0);
    var hg = s.hintergrund || 'wiese';
    if (hg.indexOf('datei:') === 0) {
      if (this.textures.exists(geschichteBild(hg))) {
        var b = this.add.image(W / 2, H / 2, geschichteBild(hg)); b.setScale(Math.max(W / b.width, H / b.height)); e.add(b);
      } else { e.add(HINTERGRUENDE.himmel(this)); }
    } else e.add((HINTERGRUENDE[hg] || HINTERGRUENDE.wiese)(this));
    var leer = this.add.rectangle(W / 2, H / 2, W, H, 0, 0).setInteractive();
    leer.on('pointerdown', function () { sel = null; aktionSel = null; panel(); scene.zeichnen(); });
    e.add(leer);
    (s.figuren || []).forEach(function (f) {
      var key = geschichteBild(f.bild);
      if (!scene.textures.exists(key)) key = 'buch';
      var img = scene.add.image(f.x, f.y, key).setOrigin(0.5, 1);
      img.setScale((f.groesse || 200) / img.width);
      if (f.spiegeln) img.setFlipX(true);
      if (f.versteckt) img.setAlpha(0.45);
      img.fig = f;
      img.setInteractive({ draggable: true, useHandCursor: true });
      img.on('pointerdown', function () { if (sel !== f) { sel = f; aktionSel = null; panel(); scene.rahmen(); } });
      e.add(img);
      if (sel === f) scene.ausgewaehlt = img;
    });
    // Geister: Ziele der Bewegungs-Aktionen.
    var t = s.tippen;
    if (t && t.aktionen) t.aktionen.forEach(function (a) {
      if (a.x === undefined && a.y === undefined) return;
      var f = (s.figuren || []).filter(function (x) { return x.id === a.figur; })[0];
      if (!f) return;
      var key = geschichteBild(f.bild); if (!scene.textures.exists(key)) key = 'buch';
      var gh = scene.add.image(a.x !== undefined ? a.x : f.x, a.y !== undefined ? a.y : f.y, key).setOrigin(0.5, 1);
      gh.setScale((a.groesse || f.groesse || 200) / gh.width).setAlpha(aktionSel === a ? 0.75 : 0.4).setTint(0xffe082);
      if (f.spiegeln) gh.setFlipX(true);
      gh.ziel = a; gh.ziehAlpha = 0.8;
      gh.setInteractive({ draggable: true, useHandCursor: true });
      gh.on('pointerdown', function () { aktionSel = a; sel = null; panel(); });
      e.add(gh);
    });
    this.rahmen();
  }
  rahmen() {
    if (this.rahmenG) this.rahmenG.destroy();
    var s = g.seiten[nr], img = null;
    this.ebene.list.forEach(function (o) { if (o.fig && o.fig === sel) img = o; });
    if (!img) return;
    var b = img.getBounds();
    this.rahmenG = this.add.graphics().lineStyle(4, 0xffca28, 1).strokeRect(b.x - 4, b.y - 4, b.width + 8, b.height + 8);
    this.ebene.add(this.rahmenG);
  }
}

// ---------- Seitenleiste ----------
function seitenLeiste() {
  var h = '';
  g.seiten.forEach(function (s, i) { h += '<button class="nr' + (i === nr ? ' aktiv' : '') + '" data-i="' + i + '">' + (i + 1) + '</button>'; });
  h += '<button id="sNeu">+ Seite</button><button id="sKopie">Seite kopieren</button><button id="sLinks">◀</button><button id="sRechts">▶</button><button class="weg" id="sWeg">Seite löschen</button>';
  $('seiten').innerHTML = h;
  $('seiten').querySelectorAll('.nr').forEach(function (b) { b.onclick = function () { nr = +b.dataset.i; sel = null; aktionSel = null; allesNeu(); }; });
  $('sNeu').onclick = function () { g.seiten.splice(nr + 1, 0, neueSeite()); nr++; merken(); allesNeu(); };
  $('sKopie').onclick = function () { g.seiten.splice(nr + 1, 0, JSON.parse(JSON.stringify(g.seiten[nr]))); nr++; merken(); allesNeu(); };
  $('sLinks').onclick = function () { if (nr > 0) { var s = g.seiten.splice(nr, 1)[0]; g.seiten.splice(nr - 1, 0, s); nr--; merken(); allesNeu(); } };
  $('sRechts').onclick = function () { if (nr < g.seiten.length - 1) { var s = g.seiten.splice(nr, 1)[0]; g.seiten.splice(nr + 1, 0, s); nr++; merken(); allesNeu(); } };
  $('sWeg').onclick = function () {
    if (g.seiten.length < 2) return;
    if ($('sWeg').dataset.sicher !== '1') { $('sWeg').dataset.sicher = '1'; $('sWeg').textContent = 'Wirklich löschen?'; return; }
    g.seiten.splice(nr, 1); nr = Math.max(0, nr - 1); merken(); allesNeu();
  };
}
function allesNeu() { seitenLeiste(); panel(); zeichnen(); }

// ---------- Formular ----------
function esc(t) { return String(t === undefined ? '' : t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
function optionen(map, wert) { return Object.keys(map).map(function (k) { return '<option value="' + esc(k) + '"' + (k === (wert || '') ? ' selected' : '') + '>' + esc(map[k]) + '</option>'; }).join(''); }
function bilderMap(extra) {
  var m = {};
  Object.keys(BILD_NAMEN).forEach(function (k) { if (ART[k]) m[k] = BILD_NAMEN[k]; });
  Object.keys(eigeneBilder).forEach(function (n) { m['datei:' + n] = 'Eigenes Bild: ' + n; });
  if (extra && !m[extra]) m[extra] = extra.replace('datei:', 'Bild: ');
  return m;
}
function figurIds() { var m = { '': '– keine –' }; (g.seiten[nr].figuren || []).forEach(function (f) { m[f.id] = f.id; }); return m; }

function panel() {
  var s = g.seiten[nr], t = s.tippen || {}, h = '';
  h += '<h2>Geschichte</h2><label>Titel</label><input type="text" id="gTitel" value="' + esc(g.titel) + '">';
  h += '<label>Bild auf der Auswahlkarte</label><select id="gBild">' + optionen(bilderMap(), g.bild) + '</select>';
  h += '<label>Schlusssatz</label><input type="text" id="gEnde" value="' + esc(g.ende) + '">';
  if (entwuerfe[g.datei]) h += '<p class="hinweis">Entwurf, nur in diesem Browser gespeichert. Ins Spiel kommt er über „ZIP herunterladen“. <button class="weg" id="gVerwerfen">' + (repo.some(function (x) { return x.datei === g.datei; }) ? 'Änderungen verwerfen' : 'Entwurf löschen') + '</button></p>';

  h += '<h2>Seite ' + (nr + 1) + '</h2>';
  var hgMap = {}; Object.keys(HINTERGRUENDE).forEach(function (k) { hgMap[k] = k; });
  Object.keys(eigeneBilder).forEach(function (n) { hgMap['datei:' + n] = 'Eigenes Bild: ' + n; });
  if (s.hintergrund && !hgMap[s.hintergrund]) hgMap[s.hintergrund] = s.hintergrund;
  h += '<label>Hintergrund</label><div class="zeile"><select id="sHg">' + optionen(hgMap, s.hintergrund) + '</select><button class="klein" id="sHgDatei">Eigenes Bild …</button></div>';
  h += '<label>Erzähltext</label><textarea id="sText">' + esc(s.text) + '</textarea>';

  h += '<h2>Figuren</h2><div class="liste">';
  (s.figuren || []).forEach(function (f, i) {
    h += '<div class="eintrag' + (f === sel ? ' aktiv' : '') + '" data-i="' + i + '"><span>' + esc(f.id) + ' <small>(' + esc(bilderMap(f.bild)[f.bild] || f.bild) + ')</small></span>' + (f.versteckt ? '<small>versteckt</small>' : '') + '</div>';
  });
  h += '</div><div class="zeile" style="margin-top:6px"><select id="fNeuBild">' + optionen(bilderMap()) + '</select><button class="klein" id="fNeu">+ Figur</button><button class="klein" id="fNeuDatei">Eigenes Bild …</button></div>';

  if (sel) {
    h += '<div class="box"><b>' + esc(sel.id) + '</b>';
    h += '<div class="zeile"><div><label>Name</label><input type="text" id="fId" value="' + esc(sel.id) + '"></div><div><label>Bild</label><select id="fBild">' + optionen(bilderMap(sel.bild), sel.bild) + '</select></div></div>';
    h += '<label>Größe: <span id="fGrWert">' + (sel.groesse || 200) + '</span> px</label><input type="range" id="fGr" min="30" max="900" value="' + (sel.groesse || 200) + '">';
    h += '<div class="zeile"><div><label>Auftritt</label><select id="fKommt">' + optionen(KOMMT, sel.kommt) + '</select></div><div><label>Animation</label><select id="fAnim">' + optionen(ANIMATIONEN, sel.animation) + '</select></div></div>';
    h += '<div class="check"><label><input type="checkbox" id="fSpiegel"' + (sel.spiegeln ? ' checked' : '') + '> gespiegelt</label><label><input type="checkbox" id="fVersteckt"' + (sel.versteckt ? ' checked' : '') + '> versteckt (erscheint durch Aktion)</label></div>';
    h += '<div class="zeile" style="margin-top:8px"><button id="fVor">Nach vorn</button><button id="fZur">Nach hinten</button><button class="weg" id="fWeg">Löschen</button></div></div>';
  }

  h += '<h2>Aufgabe für David</h2>';
  h += '<label>Was soll er antippen?</label><select id="tFigur">' + optionen(figurIds(), t.figur) + '</select>';
  if (t.figur) {
    h += '<label>Aufforderung</label><input type="text" id="tHinweis" value="' + esc(t.hinweis) + '" placeholder="Tippe auf …">';
    h += '<label>Satz danach</label><input type="text" id="tDanach" value="' + esc(t.danach) + '">';
    h += '<h2>Was passiert dann?</h2><div class="liste">';
    (t.aktionen || []).forEach(function (a, i) { h += '<div class="eintrag' + (a === aktionSel ? ' aktiv' : '') + '" data-a="' + i + '"><span>' + (i + 1) + '. ' + esc(aktionText(a)) + '</span></div>'; });
    h += '</div><button id="aNeu" style="margin-top:6px">+ Aktion</button>';
    if (aktionSel) {
      var a = aktionSel;
      h += '<div class="box"><div class="zeile"><div><label>Figur</label><select id="aFigur">' + optionen(figurIds(), a.figur) + '</select></div><div><label>Ton</label><select id="aTon">' + optionen(TOENE, a.ton) + '</select></div></div>';
      h += '<div class="check"><label><input type="checkbox" id="aBewegen"' + (a.x !== undefined || a.y !== undefined ? ' checked' : '') + '> bewegen (gelbes Geisterbild ziehen)</label></div>';
      h += '<div class="check"><label><input type="checkbox" id="aZeigen"' + (a.zeigen ? ' checked' : '') + '> erscheint</label><label><input type="checkbox" id="aWeg"' + (a.verstecken ? ' checked' : '') + '> verschwindet</label><label><input type="checkbox" id="aSpiegeln"' + (a.spiegeln ? ' checked' : '') + '> umdrehen</label></div>';
      h += '<div class="zeile"><div><label>Hüpfer</label><input type="number" id="aSpringen" min="0" max="10" value="' + (a.springen || 0) + '"></div><div><label>Drehen (Grad)</label><input type="number" id="aDrehen" step="45" value="' + (a.drehen || 0) + '"></div><div><label>Neue Größe</label><input type="number" id="aGroesse" min="0" value="' + (a.groesse || 0) + '"></div></div>';
      h += '<div class="zeile"><div><label>Wartezeit (Sek.)</label><input type="number" id="aWarte" min="0" step="0.1" value="' + ((a.warte || 0) / 1000) + '"></div><div><label>Dauer (Sek.)</label><input type="number" id="aDauer" min="0.1" step="0.1" value="' + ((a.dauer || 1200) / 1000) + '"></div></div>';
      h += '<div class="zeile" style="margin-top:8px"><button id="aHoch">▲</button><button id="aRunter">▼</button><button class="weg" id="aLoeschen">Aktion löschen</button></div></div>';
    }
  }
  $('panel').innerHTML = h;
  verdrahten();
}
function aktionText(a) {
  var t = [];
  if (a.x !== undefined || a.y !== undefined) t.push('bewegt sich');
  if (a.zeigen) t.push('erscheint');
  if (a.verstecken) t.push('verschwindet');
  if (a.springen) t.push(a.springen + '× hüpfen');
  if (a.drehen) t.push('dreht sich');
  if (a.groesse) t.push('neue Größe');
  if (a.spiegeln !== undefined && a.spiegeln !== '') t.push('dreht um');
  if (a.ton) t.push('Ton ' + (TOENE[a.ton] || a.ton));
  return (a.figur || '?') + ': ' + (t.join(', ') || 'nichts') + (a.warte ? ' (nach ' + a.warte / 1000 + ' s)' : '');
}
function an(id, ev, fn) { var el = $(id); if (el) el[ev] = fn; }
function verdrahten() {
  var s = g.seiten[nr];
  function aend(fn, neuZeichnen, neuPanel) { return function (e) { fn(e.target); merken(); if (neuZeichnen !== false) zeichnen(); if (neuPanel) panel(); }; }
  an('gTitel', 'oninput', aend(function (el) { g.titel = el.value; auswahlListe(); }, false));
  an('gBild', 'onchange', aend(function (el) { g.bild = el.value; }, false));
  an('gVerwerfen', 'onclick', function () {
    var b = $('gVerwerfen');
    if (b.dataset.sicher !== '1') { b.dataset.sicher = '1'; b.textContent = 'Wirklich?'; return; }
    delete entwuerfe[g.datei];
    try { localStorage.setItem(ENTWURF_KEY, JSON.stringify(entwuerfe)); } catch (e) {}
    var alle = auswahlListe(), erste = alle[g.datei] ? g.datei : Object.keys(alle)[0];
    g = null; if (erste) oeffnen(erste);
  });
  an('gEnde', 'oninput', aend(function (el) { g.ende = el.value; }, false));
  an('sHg', 'onchange', aend(function (el) { s.hintergrund = el.value; }));
  an('sHgDatei', 'onclick', function () { bildDatei(function (b) { s.hintergrund = b; merken(); allesNeu(); }); });
  an('sText', 'oninput', aend(function (el) { s.text = el.value; }, false));
  document.querySelectorAll('#panel .eintrag[data-i]').forEach(function (d) { d.onclick = function () { sel = s.figuren[+d.dataset.i]; aktionSel = null; panel(); zeichnen(); }; });
  function figurNeu(bild) {
    var basis = (bild.indexOf('datei:') === 0 ? bild.slice(6).replace(/\.[a-z]+$/, '') : bild), id = basis, n = 2;
    while ((s.figuren || []).some(function (f) { return f.id === id; })) id = basis + n++;
    s.figuren = s.figuren || [];
    var f = { id: id, bild: bild, x: 640, y: 660, groesse: 200 };
    s.figuren.push(f); sel = f; aktionSel = null; merken(); panel(); zeichnen();
  }
  an('fNeu', 'onclick', function () { figurNeu($('fNeuBild').value); });
  an('fNeuDatei', 'onclick', function () { bildDatei(figurNeu); });
  if (sel) {
    an('fId', 'onchange', aend(function (el) {
      var alt = sel.id, neu = el.value.trim() || alt;
      sel.id = neu;
      if (s.tippen) { if (s.tippen.figur === alt) s.tippen.figur = neu; (s.tippen.aktionen || []).forEach(function (a) { if (a.figur === alt) a.figur = neu; }); }
    }, true, true));
    an('fBild', 'onchange', aend(function (el) { sel.bild = el.value; }));
    an('fGr', 'oninput', aend(function (el) { sel.groesse = +el.value; $('fGrWert').textContent = el.value; }));
    an('fKommt', 'onchange', aend(function (el) { sel.kommt = el.value; }, false));
    an('fAnim', 'onchange', aend(function (el) { sel.animation = el.value; }, false));
    an('fSpiegel', 'onchange', aend(function (el) { sel.spiegeln = el.checked; }));
    an('fVersteckt', 'onchange', aend(function (el) { sel.versteckt = el.checked; }, true, true));
    an('fVor', 'onclick', function () { var i = s.figuren.indexOf(sel); s.figuren.splice(i, 1); s.figuren.push(sel); merken(); allesNeu(); });
    an('fZur', 'onclick', function () { var i = s.figuren.indexOf(sel); s.figuren.splice(i, 1); s.figuren.unshift(sel); merken(); allesNeu(); });
    an('fWeg', 'onclick', function () { s.figuren.splice(s.figuren.indexOf(sel), 1); sel = null; merken(); allesNeu(); });
  }
  an('tFigur', 'onchange', aend(function (el) {
    if (!el.value) { delete s.tippen; return; }
    s.tippen = s.tippen || { hinweis: '', danach: '', aktionen: [] };
    s.tippen.figur = el.value;
  }, true, true));
  an('tHinweis', 'oninput', aend(function (el) { s.tippen.hinweis = el.value; }, false));
  an('tDanach', 'oninput', aend(function (el) { s.tippen.danach = el.value; }, false));
  document.querySelectorAll('#panel .eintrag[data-a]').forEach(function (d) { d.onclick = function () { aktionSel = s.tippen.aktionen[+d.dataset.a]; sel = null; panel(); zeichnen(); }; });
  an('aNeu', 'onclick', function () {
    s.tippen.aktionen = s.tippen.aktionen || [];
    var a = { figur: s.tippen.figur, springen: 1 };
    s.tippen.aktionen.push(a); aktionSel = a; sel = null; merken(); panel(); zeichnen();
  });
  if (aktionSel) {
    var a = aktionSel;
    an('aFigur', 'onchange', aend(function (el) { a.figur = el.value; }, true, true));
    an('aTon', 'onchange', aend(function (el) { a.ton = el.value; }, false, true));
    an('aBewegen', 'onchange', aend(function (el) {
      if (el.checked) {
        var f = s.figuren.filter(function (x) { return x.id === a.figur; })[0] || { x: 640, y: 660 };
        a.x = Math.min(W - 60, f.x + 200); a.y = f.y;
      } else { delete a.x; delete a.y; }
    }, true, true));
    an('aZeigen', 'onchange', aend(function (el) { a.zeigen = el.checked; }, false, true));
    an('aWeg', 'onchange', aend(function (el) { a.verstecken = el.checked; }, false, true));
    an('aSpiegeln', 'onchange', aend(function (el) { if (el.checked) { var f = s.figuren.filter(function (x) { return x.id === a.figur; })[0]; a.spiegeln = !(f && f.spiegeln); } else delete a.spiegeln; }, false, true));
    an('aSpringen', 'onchange', aend(function (el) { a.springen = +el.value || 0; }, false, true));
    an('aDrehen', 'onchange', aend(function (el) { a.drehen = +el.value || 0; }, false, true));
    an('aGroesse', 'onchange', aend(function (el) { a.groesse = +el.value || 0; }, true, true));
    an('aWarte', 'onchange', aend(function (el) { a.warte = Math.round((+el.value || 0) * 1000); }, false, true));
    an('aDauer', 'onchange', aend(function (el) { a.dauer = Math.round((+el.value || 1.2) * 1000); }, false, true));
    var liste = s.tippen.aktionen, i = liste.indexOf(a);
    an('aHoch', 'onclick', function () { if (i > 0) { liste.splice(i, 1); liste.splice(i - 1, 0, a); merken(); panel(); } });
    an('aRunter', 'onclick', function () { if (i < liste.length - 1) { liste.splice(i, 1); liste.splice(i + 1, 0, a); merken(); panel(); } });
    an('aLoeschen', 'onclick', function () { liste.splice(i, 1); aktionSel = null; merken(); panel(); zeichnen(); });
  }
}

// ---------- Abspielen ----------
function abspielen(seite) {
  Sound.unlock();
  game.scene.stop('Editor');
  game.scene.start('Story', { g: sauber(), seite: seite, zurueck: 'Editor' });
}
$('spieleSeite').onclick = function () { abspielen(nr); };
$('spieleAlles').onclick = function () { abspielen(0); };

// ---------- Start ----------
class EditorBoot extends Phaser.Scene {
  constructor() { super('EditorBoot'); }
  preload() { loadArt(this); }
  create() { this.scene.start('Editor'); }
}
var game = new Phaser.Game({
  type: Phaser.AUTO, parent: 'buehne', width: W, height: H, backgroundColor: '#90caf9',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [EditorBoot, EditorScene, StoryScene]
});
window.__editor = game;

Promise.all([bilderLaden(), ladeGeschichten(), fetch('geschichten/index.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return { geschichten: [] }; })])
  .then(function (r) {
    repo = r[1]; repoIndex = r[2].geschichten || [];
    var alle = auswahlListe(), erste = Object.keys(alle)[0];
    var warte = function () { if (szene() && szene().sys.isActive()) { if (erste) oeffnen(erste); } else setTimeout(warte, 100); };
    warte();
  });
