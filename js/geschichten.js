// Geschichten-Spiel: liest Geschichten aus geschichten/*.json und spielt sie Seite für Seite ab.
// Aufbau einer Geschichte: siehe geschichten/LIESMICH.md.

// Hintergründe, die eine Seite mit "hintergrund" wählen kann. Eigene Bilder: "datei:name.jpg" (aus geschichten/bilder/).
var HINTERGRUENDE = {
  bauernhof: function (s) {
    var g = s.add.graphics();
    g.fillGradientStyle(0x81d4fa, 0x81d4fa, 0xe1f5fe, 0xe1f5fe, 1).fillRect(0, 0, W, H);
    g.fillStyle(0x9ccc65, 1).fillEllipse(260, H - 150, 900, 260).fillEllipse(1050, H - 140, 900, 240);
    g.fillStyle(0x7cb342, 1).fillRect(0, H - 150, W, 150);
    g.fillStyle(0xa1887f, 1).fillRect(0, H - 40, W, 40);
    return g;
  },
  wiese: function (s) {
    var g = s.add.graphics();
    g.fillGradientStyle(0x64b5f6, 0x64b5f6, 0xbbdefb, 0xbbdefb, 1).fillRect(0, 0, W, H);
    g.fillStyle(0x8bc34a, 1).fillRect(0, H - 170, W, 170);
    for (var i = 0; i < 26; i++) g.fillStyle([0xffeb3b, 0xffffff, 0xf48fb1][i % 3], 1).fillCircle((i * 97) % W + 20, H - 30 - (i * 53) % 130, 6);
    return g;
  },
  stadt: function (s) {
    var g = s.add.graphics();
    g.fillGradientStyle(0x64b5f6, 0x64b5f6, 0xbbdefb, 0xbbdefb, 1).fillRect(0, 0, W, H);
    [[40, 260], [210, 200], [360, 300], [560, 230], [760, 280], [930, 190], [1100, 250]].forEach(function (b, i) {
      g.fillStyle([0x90a4ae, 0xb0bec5, 0x78909c][i % 3], 1).fillRect(b[0], H - 120 - b[1], 150, b[1]);
      g.fillStyle(0xfff9c4, 1);
      for (var y = H - 100 - b[1]; y < H - 150; y += 50) { g.fillRect(b[0] + 25, y, 30, 26); g.fillRect(b[0] + 95, y, 30, 26); }
    });
    g.fillStyle(0x546e7a, 1).fillRect(0, H - 120, W, 120);
    g.fillStyle(0xffffff, 1);
    for (var x = 20; x < W; x += 120) g.fillRect(x, H - 64, 60, 8);
    return g;
  },
  nacht: function (s) {
    var g = s.add.graphics();
    g.fillGradientStyle(0x1a237e, 0x1a237e, 0x3949ab, 0x3949ab, 1).fillRect(0, 0, W, H);
    g.fillStyle(0xffffff, 1);
    for (var i = 0; i < 40; i++) g.fillCircle((i * 131) % W, (i * 67) % (H - 220), i % 3 + 1);
    g.fillStyle(0xfff59d, 1).fillCircle(1120, 110, 50);
    g.fillStyle(0x1a237e, 1).fillCircle(1100, 96, 46);
    g.fillStyle(0x33691e, 1).fillRect(0, H - 150, W, 150);
    return g;
  },
  himmel: function (s) {
    var g = s.add.graphics();
    g.fillGradientStyle(0x4fc3f7, 0x4fc3f7, 0xe1f5fe, 0xe1f5fe, 1).fillRect(0, 0, W, H);
    return g;
  }
};

// Bildname aus der Geschichte -> Phaser-Schlüssel. "datei:xyz.png" lädt aus geschichten/bilder/.
function geschichteBild(name) {
  if (!name) return 'buch';
  if (name.indexOf('datei:') === 0) return 'gb_' + name.slice(6);
  return ART[name] ? name : 'buch';
}

// ---------- Auswahl der Geschichten ----------
class StoriesScene extends Phaser.Scene {
  constructor() { super('Stories'); }
  create() {
    var scene = this;
    HINTERGRUENDE.wiese(this);
    backButton(this);
    bigText(this, W / 2, 70, 'Geschichten', 64, '#ffeb3b');
    Voice.say('Welche Geschichte möchtest du hören?');
    var warte = bigText(this, W / 2, H / 2, '…', 60);
    ladeGeschichten().then(function (liste) {
      if (!scene.sys.isActive()) return;
      warte.destroy();
      var spalten = Math.min(4, liste.length), zeilen = Math.ceil(liste.length / 4);
      liste.forEach(function (g, i) {
        var col = i % 4, row = Math.floor(i / 4);
        var n = Math.min(spalten, liste.length - row * 4);
        var x = W / 2 + (col - (n - 1) / 2) * 290, y = 260 + row * 230 + (zeilen === 1 ? 60 : 0);
        var c = scene.add.container(x, y);
        var bg = scene.add.graphics();
        bg.fillStyle(0x000000, 0.2).fillRoundedRect(-130, -92, 260, 200, 28);
        bg.fillStyle(0xffffff, 1).fillRoundedRect(-130, -100, 260, 200, 28);
        bg.lineStyle(6, 0x1565c0, 1).strokeRoundedRect(-126, -96, 252, 192, 24);
        c.add(bg);
        var icon = scene.add.image(0, -24, geschichteBild(g.bild && g.bild.indexOf('datei:') === 0 ? '' : g.bild));
        icon.setScale(Math.min(170 / icon.width, 110 / icon.height));
        c.add(icon);
        c.add(scene.add.text(0, 62, g.titel, { fontFamily: FONT, fontSize: '24px', color: '#0d47a1', fontStyle: 'bold', align: 'center', wordWrap: { width: 240 } }).setOrigin(0.5));
        c.setSize(260, 200).setInteractive({ useHandCursor: true });
        c.on('pointerdown', function () {
          Sound.unlock(); Sound.tap();
          scene.tweens.add({ targets: c, scale: 0.9, duration: 90, yoyo: true, onComplete: function () { scene.scene.start('Story', { g: g }); } });
        });
      });
      if (!liste.length) bigText(scene, W / 2, H / 2, 'Noch keine Geschichten', 44);
    });
  }
}

// ---------- Auswahlmöglichkeiten (auch für den Editor) ----------
var G_ANIMATIONEN = { '': 'keine', wackeln: 'wackeln', huepfen: 'hüpfen', schweben: 'schweben', pulsieren: 'pulsieren', atmen: 'atmen', picken: 'picken', drehen: 'drehen', fahren: 'fahren (rütteln)', laufen: 'auf der Stelle laufen' };
var G_KOMMT = { '': 'ist schon da', links: 'von links', rechts: 'von rechts', oben: 'fällt von oben', unten: 'kommt von unten', klein: 'wächst' };
var G_TOENE = { '': 'kein', muh: 'Muh', oink: 'Oink', gackern: 'Gackern', wuff: 'Wuff', miau: 'Miau', quak: 'Quak', zwitschern: 'Zwitschern',
  brumm: 'Motor brummt', tatue: 'Tatütata', hupe: 'Hupe', platsch: 'Platsch', wasser: 'Wasser', knistern: 'Feuer knistert', glocke: 'Glocke', plopp: 'Plopp', pop: 'Klick-Plopp',
  success: 'Jubel', tap: 'Klick', flip: 'Ping', wrong: 'Oh-oh' };
var G_WETTER = { '': 'kein', regen: 'Regen', schnee: 'Schnee', blaetter: 'Blätter', sterne: 'funkelnde Sterne', seifenblasen: 'Seifenblasen' };
var G_DAUEREFFEKT = { '': 'keiner', rauch: 'Rauch', funkeln: 'Funkeln', zzz: 'schläft (Zzz)', herzen: 'Herzen', noten: 'singt (Noten)' };
var G_EFFEKT = { '': 'keiner', spritzer: 'Matschspritzer', wasser: 'Wasserspritzer', funken: 'Funken', sterne: 'Sterne', herzen: 'Herzen', rauch: 'Rauchwolke', konfetti: 'Konfetti' };
var G_KAMERA = { '': 'bleibt', heran: 'zoomt heran', zurueck: 'zoomt zurück' };
var G_REAKTION = { '': 'wackelt kurz', springen: 'hüpft', drehen: 'dreht sich', wachsen: 'wird kurz groß', nichts: 'nichts' };

// Standardgeräusch beim Antippen, wenn nichts eingestellt ist.
var G_TIERTON = { kuh: 'muh', schwein: 'oink', huhn: 'gackern', dog: 'wuff', cat: 'miau', duck: 'quak', traktor: 'brumm', firetruck: 'tatue', police: 'tatue', ei: 'plopp' };
// Blickrichtung der gezeichneten Bilder (für Laufen): 'links' oder 'rechts'.
var G_BLICK = { kuh: 'links', schwein: 'links', huhn: 'links', traktor: 'rechts', firetruck: 'rechts', police: 'rechts', heli: 'rechts', bike: 'rechts' };
// Augen zum Blinzeln: viewBox-Größe, Augen [x, y, r] und Hautfarbe.
var G_AUGEN = {
  kuh: { w: 200, h: 150, haut: 0xfafafa, augen: [[30, 42, 6.5], [50, 42, 6.5]] },
  schwein: { w: 180, h: 130, haut: 0xf8bbd0, augen: [[36, 40, 6.5], [58, 40, 6.5]] },
  huhn: { w: 120, h: 120, haut: 0xfff8e1, augen: [[30, 34, 6]] },
  sonne: { w: 160, h: 160, haut: 0xffeb3b, augen: [[66, 74, 6.5], [94, 74, 6.5]] },
  baeuerin: { w: 120, h: 220, haut: 0xffcc80, augen: [[50, 60, 6], [70, 60, 6]] },
  cat: { w: 100, h: 100, haut: 0xfb8c00, augen: [[41, 36, 5.5], [59, 36, 5.5]] }
};
// Wo Rauch herauskommt (Anteil der Breite von links, Anteil der Höhe von oben).
var G_RAUCHPUNKT = { traktor: [0.645, 0.04] };

// Schritte einer Seite (alte Geschichten haben nur "tippen").
function seitenSchritte(s) { return s.schritte || (s.tippen ? [s.tippen] : []); }

// Kleine Bilder für Teilchen-Effekte, einmal erzeugt.
function teilchenBilder(scene) {
  if (scene.textures.exists('p_punkt')) return;
  var g = scene.make.graphics({ x: 0, y: 0, add: false });
  function tex(key, w, h, mal) { g.clear(); mal(g); g.generateTexture(key, w, h); }
  tex('p_punkt', 16, 16, function (g) { g.fillStyle(0xffffff, 1).fillCircle(8, 8, 8); });
  tex('p_tropfen', 6, 22, function (g) { g.fillStyle(0x90caf9, 1).fillRoundedRect(0, 0, 6, 22, 3); });
  tex('p_blatt', 26, 16, function (g) { g.fillStyle(0xef6c00, 1).fillEllipse(13, 8, 26, 14); g.lineStyle(2, 0xbf360c).lineBetween(2, 8, 24, 8); });
  tex('p_herz', 32, 30, function (g) { g.fillStyle(0xe91e63, 1).fillCircle(9, 10, 9).fillCircle(23, 10, 9).fillTriangle(1, 13, 31, 13, 16, 30); });
  tex('p_stern', 32, 32, function (g) {
    g.fillStyle(0xffeb3b, 1); var pts = [];
    for (var i = 0; i < 10; i++) { var r = i % 2 ? 7 : 16, a = -Math.PI / 2 + i * Math.PI / 5; pts.push({ x: 16 + Math.cos(a) * r, y: 16 + Math.sin(a) * r }); }
    g.fillPoints(pts, true);
  });
  tex('p_note', 28, 36, function (g) { g.fillStyle(0x3949ab, 1).fillEllipse(9, 29, 16, 12).fillRect(14, 2, 4, 28).fillRect(14, 2, 12, 6); });
  tex('p_blase', 40, 40, function (g) { g.lineStyle(3, 0xffffff, 0.9).strokeCircle(20, 20, 17); g.fillStyle(0xb3e5fc, 0.35).fillCircle(20, 20, 16); g.fillStyle(0xffffff, 0.9).fillCircle(13, 13, 4); });
  g.destroy();
}
var G_FARBEN = { spritzer: [0x6d4c41, 0x8d6e63], wasser: [0x64b5f6, 0xbbdefb], rauch: [0x9e9e9e, 0xe0e0e0], funken: [0xffeb3b, 0xff9800], konfetti: [0xe53935, 0xffeb3b, 0x43a047, 0x1e88e5, 0x8e24aa] };

// ---------- Eine Geschichte abspielen ----------
class StoryScene extends Phaser.Scene {
  constructor() { super('Story'); }
  init(data) { this.g = data.g; this.startSeite = data.seite || 0; this.zurueck = data.zurueck || 'Stories'; }
  preload() {
    var scene = this, dateien = {};
    function merke(n) { if (n && n.indexOf('datei:') === 0) dateien[n.slice(6)] = true; }
    this.g.seiten.forEach(function (s) {
      merke(s.hintergrund);
      (s.figuren || []).forEach(function (f) { merke(f.bild); });
    });
    Object.keys(dateien).forEach(function (d) {
      if (!scene.textures.exists('gb_' + d)) scene.load.image('gb_' + d, 'geschichten/bilder/' + d);
    });
  }
  create() {
    var scene = this;
    teilchenBilder(this);
    this.ebene = null;
    var home = roundButton(this, 64, 64, 46, 0xef6c00, 'home', function () { Sound.stopAll(); scene.scene.start(scene.zurueck); });
    home.setDepth(120).setScrollFactor(0);
    this.home = home;
    this.events.once('shutdown', function () { Voice.stop(); });
    this.zeigeSeite(Math.min(this.startSeite, this.g.seiten.length - 1));
  }

  zeigeSeite(nr) {
    var scene = this, s = this.g.seiten[nr];
    this.nr = nr;
    this.fertig = false;
    this.schritte = seitenSchritte(s);
    this.schritt = 0;
    this.tweens.killAll();
    this.time.removeAllEvents();
    var cam = this.cameras.main;
    cam.setBounds(0, 0, W, H); cam.setZoom(1); cam.centerOn(W / 2, H / 2);
    if (this.ebene) this.ebene.destroy();
    if (this.weiterKnopf) { this.weiterKnopf.destroy(); this.weiterKnopf = null; }
    var ebene = this.ebene = this.add.container(0, 0);

    // Hintergrund
    var hg = s.hintergrund || 'wiese';
    if (hg.indexOf('datei:') === 0) {
      var bild = this.add.image(W / 2, H / 2, geschichteBild(hg));
      bild.setScale(Math.max(W / bild.width, H / bild.height));
      ebene.add(bild);
    } else {
      ebene.add((HINTERGRUENDE[hg] || HINTERGRUENDE.wiese)(this));
    }
    var flaeche = this.add.rectangle(W / 2, H / 2, W, H, 0, 0).setInteractive();
    flaeche.on('pointerdown', function () { scene.hinweisNochmal(); });
    ebene.add(flaeche);

    // Figuren: je ein Container (Bild + Augenlider), damit Bewegung, Größe und Blinzeln zusammenbleiben.
    this.figuren = {};
    (s.figuren || []).forEach(function (f, i) {
      var c = scene.figurBauen(f);
      ebene.add(c);
      scene.figuren[f.id || ('f' + i)] = c;
      if (f.versteckt) { c.setVisible(false); return; }
      scene.reinkommen(c, f.kommt, i);
      scene.dauerAnimation(c, f.animation);
      scene.dauerEffekt(c, f.effekt);
    });
    if (s.wetter) this.wetter(s.wetter);

    // Ansage: Text der Seite und gleich der erste Hinweis.
    var erster = this.schritte[0];
    Voice.say([s.text, erster && erster.hinweis]);
    if (erster && this.figuren[erster.figur]) this.zielZeigen(erster, 1500);
    else this.time.delayedCall(1200, function () { scene.seiteFertig(); });
  }

  figurBauen(f) {
    var scene = this, key = geschichteBild(f.bild);
    if (!this.textures.exists(key)) key = 'buch';
    var c = this.add.container(f.x, f.y);
    var img = this.add.image(0, 0, key).setOrigin(0.5, 1);
    if (f.spiegeln) img.setFlipX(true);
    var k = this.add.container(0, 0);   // Körper: Bild und Augenlider bewegen sich gemeinsam
    k.add(img);
    c.add(k);
    c.img = img; c.k = k; c.fig = f;
    c.setScale((f.groesse || 200) / img.width);
    c.basisSkala = c.scaleX;
    img.setInteractive({ useHandCursor: true, pixelPerfect: false });
    img.on('pointerdown', function () { scene.figurGetippt(f.id, c); });
    var augen = G_AUGEN[f.bild];
    if (augen) {
      var lid = this.add.graphics().setVisible(false), tw = img.width, th = img.height;
      augen.augen.forEach(function (a) {
        var x = (a[0] / augen.w - 0.5) * tw, y = -(1 - a[1] / augen.h) * th, r = a[2] * tw / augen.w;
        if (f.spiegeln) x = -x;
        lid.fillStyle(augen.haut, 1).fillCircle(x, y, r);
        lid.lineStyle(r * 0.35, 0x263238, 1).lineBetween(x - r * 0.8, y + r * 0.1, x + r * 0.8, y + r * 0.1);
      });
      k.add(lid);
      c.lid = lid;
      var blinzeln = function () {
        if (!c.active) return;
        lid.setVisible(!!c.img.flipX === !!c.fig.spiegeln);   // nach dem Umdrehen passen die Lider nicht mehr
        scene.time.delayedCall(140, function () { lid.setVisible(false); });
        scene.time.delayedCall(Phaser.Math.Between(2200, 5200), blinzeln);
      };
      this.time.delayedCall(Phaser.Math.Between(800, 3000), blinzeln);
    }
    return c;
  }

  reinkommen(img, art, i) {
    var x = img.x, y = img.y;
    if (art === 'links') { img.x = -200; this.tweens.add({ targets: img, x: x, duration: 1200, delay: i * 150, ease: 'Cubic.easeOut' }); }
    else if (art === 'rechts') { img.x = W + 200; this.tweens.add({ targets: img, x: x, duration: 1200, delay: i * 150, ease: 'Cubic.easeOut' }); }
    else if (art === 'oben') { img.y = -50; this.tweens.add({ targets: img, y: y, duration: 900, delay: i * 150, ease: 'Bounce.easeOut' }); }
    else if (art === 'unten') { img.y = H + img.img.height * img.scaleY; this.tweens.add({ targets: img, y: y, duration: 1000, delay: i * 150, ease: 'Back.easeOut' }); }
    else if (art === 'klein') { var sk = img.scaleX; img.setScale(0); this.tweens.add({ targets: img, scale: sk, duration: 600, delay: i * 150, ease: 'Back.easeOut' }); }
  }

  // Dauer-Animationen wirken auf das Bild im Container, damit Aktionen (Bewegen, Größe) frei bleiben.
  dauerAnimation(c, art) {
    var img = c.k;
    if (!art) return;
    if (art === 'wackeln') this.tweens.add({ targets: img, angle: { from: -4, to: 4 }, duration: 600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    else if (art === 'huepfen') this.tweens.add({ targets: img, y: -30 / c.scaleY, duration: 400, yoyo: true, repeat: -1, repeatDelay: 600, ease: 'Quad.easeOut' });
    else if (art === 'schweben') this.tweens.add({ targets: img, y: -18 / c.scaleY, duration: 1800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    else if (art === 'pulsieren') this.tweens.add({ targets: img, scale: 1.08, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    else if (art === 'atmen') this.tweens.add({ targets: img, scaleY: 1.04, duration: 1400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    else if (art === 'picken') this.tweens.add({ targets: img, angle: c.img.flipX ? 22 : -22, duration: 160, yoyo: true, repeat: 1, repeatDelay: 80, loop: -1, loopDelay: 1600, ease: 'Quad.easeIn' });
    else if (art === 'drehen') this.tweens.add({ targets: img, angle: 360, duration: 6000, repeat: -1 });
    else if (art === 'fahren') this.tweens.add({ targets: img, y: -4 / c.scaleY, duration: 120, yoyo: true, repeat: -1 });
    else if (art === 'laufen') this.tweens.add({ targets: img, y: -10 / c.scaleY, angle: { from: -3, to: 3 }, duration: 220, yoyo: true, repeat: -1 });
  }

  // Dauerhafte Effekte an einer Figur (Rauch aus dem Auspuff, Funkeln, Zzz …).
  dauerEffekt(c, art) {
    if (!art) return;
    var scene = this, b = G_RAUCHPUNKT[c.fig.bild] || [0.5, 0.05];
    var ox = function () { var v = (b[0] - 0.5) * c.img.width * c.scaleX; return c.img.flipX ? -v : v; };
    var oy = function () { return -(1 - b[1]) * c.img.height * c.scaleY; };
    var cfg;
    if (art === 'rauch') cfg = { speedY: { min: -90, max: -50 }, speedX: { min: -25, max: 10 }, scale: { start: 0.6, end: 2.2 }, alpha: { start: 0.55, end: 0 }, tint: 0x9e9e9e, lifespan: 1600, frequency: 160 };
    else if (art === 'funkeln') cfg = { x: { min: -60, max: 60 }, y: { min: -40, max: 40 }, speed: 0, scale: { start: 0.2, end: 0.8 }, alpha: { start: 1, end: 0 }, lifespan: 900, frequency: 260, texture: 'p_stern' };
    else if (art === 'herzen') cfg = { speedY: { min: -90, max: -50 }, speedX: { min: -30, max: 30 }, scale: { start: 0.5, end: 1 }, alpha: { start: 1, end: 0 }, lifespan: 1800, frequency: 700, texture: 'p_herz' };
    else if (art === 'noten') cfg = { speedY: { min: -80, max: -50 }, speedX: { min: 10, max: 50 }, rotate: { min: -20, max: 20 }, alpha: { start: 1, end: 0 }, lifespan: 1800, frequency: 600, texture: 'p_note' };
    if (cfg) {
      var tex = cfg.texture || 'p_punkt'; delete cfg.texture;
      var em = this.add.particles(0, 0, tex, cfg);
      this.ebene.add(em);
      em.startFollow(c, ox(), oy());
      c.effekt = em;
      return;
    }
    if (art === 'zzz') {
      var z = function () {
        if (!c.active || !c.visible) return;
        var t = scene.add.text(c.x + ox() + 20, c.y + oy(), 'Z', { fontFamily: FONT, fontSize: '34px', color: '#ffffff', fontStyle: 'bold', stroke: '#3949ab', strokeThickness: 5 });
        scene.ebene.add(t);
        scene.tweens.add({ targets: t, x: t.x + 50, y: t.y - 90, scale: 1.6, alpha: 0, duration: 2000, onComplete: function () { t.destroy(); } });
        scene.time.delayedCall(800, z);
      };
      z();
    }
  }

  // Wetter über die ganze Seite.
  wetter(art) {
    var cfg = null, tex = 'p_punkt';
    if (art === 'regen') { tex = 'p_tropfen'; cfg = { x: { min: -100, max: W + 100 }, y: -30, speedY: { min: 650, max: 850 }, speedX: -80, rotate: 6, lifespan: 1300, frequency: 12, quantity: 2, alpha: 0.8 }; }
    else if (art === 'schnee') cfg = { x: { min: 0, max: W }, y: -20, speedY: { min: 50, max: 110 }, speedX: { min: -25, max: 25 }, scale: { min: 0.3, max: 0.9 }, lifespan: 11000, frequency: 90 };
    else if (art === 'blaetter') { tex = 'p_blatt'; cfg = { x: { min: -50, max: W }, y: -20, speedY: { min: 70, max: 130 }, speedX: { min: 20, max: 80 }, rotate: { start: 0, end: 540 }, lifespan: 9000, frequency: 350 }; }
    else if (art === 'sterne') { tex = 'p_stern'; cfg = { x: { min: 0, max: W }, y: { min: 0, max: H - 260 }, speed: 0, scale: { start: 0.15, end: 0.55 }, alpha: { start: 1, end: 0 }, lifespan: 1600, frequency: 140 }; }
    else if (art === 'seifenblasen') { tex = 'p_blase'; cfg = { x: { min: 0, max: W }, y: H + 20, speedY: { min: -120, max: -60 }, speedX: { min: -30, max: 30 }, scale: { min: 0.5, max: 1.4 }, lifespan: 9000, frequency: 450 }; }
    if (!cfg) return;
    var em = this.add.particles(0, 0, tex, cfg);
    if (art === 'regen' || art === 'schnee' || art === 'blaetter') em.fastForward(art === 'regen' ? 1500 : 8000);
    this.ebene.add(em);
  }

  // Einmaliger Effekt an einer Figur.
  effekt(c, art) {
    var x = c.x, y = c.y - c.img.height * c.scaleY * 0.5, cfg, tex = 'p_punkt';
    var farben = G_FARBEN[art];
    if (art === 'spritzer' || art === 'wasser') { y = c.y - 10; cfg = { speed: { min: 200, max: 420 }, angle: { min: 200, max: 340 }, gravityY: 900, scale: { start: 1.6, end: 0.5 }, lifespan: 1000, quantity: 36 }; }
    else if (art === 'funken') cfg = { speed: { min: 150, max: 380 }, scale: { start: 0.6, end: 0 }, lifespan: 700, quantity: 30 };
    else if (art === 'sterne') { tex = 'p_stern'; cfg = { speed: { min: 120, max: 320 }, rotate: { start: 0, end: 360 }, scale: { start: 1, end: 0.2 }, lifespan: 1000, quantity: 14 }; }
    else if (art === 'herzen') { tex = 'p_herz'; cfg = { speedY: { min: -260, max: -120 }, speedX: { min: -90, max: 90 }, alpha: { start: 1, end: 0 }, lifespan: 1600, quantity: 8 }; }
    else if (art === 'rauch') cfg = { speed: { min: 40, max: 140 }, scale: { start: 1.5, end: 4 }, alpha: { start: 0.6, end: 0 }, lifespan: 1400, quantity: 18 };
    else if (art === 'konfetti') { y = c.y - c.img.height * c.scaleY; cfg = { speed: { min: 250, max: 520 }, angle: { min: 230, max: 310 }, gravityY: 600, rotate: { start: 0, end: 720 }, scaleX: { min: 0.4, max: 0.8 }, scaleY: 0.3, lifespan: 1800, quantity: 50 }; }
    if (!cfg) return;
    cfg.emitting = false;
    if (farben) cfg.tint = farben;
    var em = this.add.particles(0, 0, tex, cfg);
    this.ebene.add(em);
    em.explode(cfg.quantity, x, y);
    this.time.delayedCall(2500, function () { em.destroy(); });
  }

  zielZeigen(schritt, verzoegerung) {
    var ziel = this.figuren[schritt.figur];
    if (!ziel) return;
    if (!ziel.visible) { ziel.setVisible(true); ziel.setScale(ziel.basisSkala); }
    this.zielPuls = this.tweens.add({ targets: ziel, scale: ziel.basisSkala * 1.12, duration: 520, yoyo: true, repeat: -1, delay: verzoegerung || 0, ease: 'Sine.easeInOut' });
  }

  hinweisNochmal() {
    var t = this.schritte[this.schritt];
    if (this.fertig || this.beschaeftigt || !t || !t.hinweis) return;
    if (this.letzterHinweis && this.time.now - this.letzterHinweis < 3000) return;
    this.letzterHinweis = this.time.now;
    Voice.say(t.hinweis);
  }

  figurGetippt(id, c) {
    var t = this.schritte[this.schritt];
    if (this.fertig || this.beschaeftigt || !t || id !== t.figur) { this.reaktion(c); return; }
    var scene = this, naechster = this.schritte[this.schritt + 1];
    this.beschaeftigt = true;
    if (this.zielPuls) { this.zielPuls.stop(); c.setScale(c.basisSkala); }
    Sound.pop();
    var ende = 0;
    (t.aktionen || []).forEach(function (a) { ende = Math.max(ende, scene.aktion(a)); });
    this.time.delayedCall(Math.min(ende, 1500), function () { if (t.danach || naechster) Voice.say([t.danach, naechster && naechster.hinweis]); });
    this.time.delayedCall(ende + 600, function () {
      scene.beschaeftigt = false;
      scene.schritt++;
      if (naechster) scene.zielZeigen(naechster, 600);
      else scene.seiteFertig();
    });
  }

  // Jede Figur reagiert beim Antippen (Entdecken), auch wenn sie nicht dran ist.
  reaktion(c) {
    var f = c.fig, r = f.antippen || {}, img = c.k;
    if (c.reagiert) return;
    c.reagiert = true;
    this.time.delayedCall(700, function () { c.reagiert = false; });
    var ton = r.ton !== undefined && r.ton !== '' ? r.ton : (G_TIERTON[f.bild] || 'tap');
    if (Sound[ton]) Sound[ton]();
    var art = r.bewegung || '';
    if (art === 'springen') this.tweens.add({ targets: img, y: img.y - 50 / c.scaleY, duration: 220, yoyo: true, ease: 'Quad.easeOut' });
    else if (art === 'drehen') this.tweens.add({ targets: img, angle: img.angle + 360, duration: 600 });
    else if (art === 'wachsen') this.tweens.add({ targets: img, scale: 1.25, duration: 200, yoyo: true, ease: 'Back.easeOut' });
    else if (art !== 'nichts') this.tweens.add({ targets: img, angle: { from: -8, to: 8 }, duration: 90, yoyo: true, repeat: 1, onComplete: function () { img.setAngle(0); } });
    if (r.effekt) this.effekt(c, r.effekt);
    if (r.satz) Voice.say(r.satz);
  }

  // Führt eine Aktion aus und gibt zurück, wann sie fertig ist (in ms).
  aktion(a) {
    var scene = this, c = this.figuren[a.figur], start = a.warte || 0, dauer = a.dauer || 1200;
    if (a.ton && Sound[a.ton]) this.time.delayedCall(start, function () { Sound[a.ton](); });
    if (a.kamera === 'zurueck') this.time.delayedCall(start, function () { scene.kameraZurueck(dauer); });
    if (!c) return start + (a.kamera ? dauer : 0);
    var bewegt = a.x !== undefined || a.y !== undefined;
    this.time.delayedCall(start, function () {
      if (a.zeigen) {
        c.setVisible(true);
        var sk = c.basisSkala; c.setScale(0);
        scene.tweens.add({ targets: c, scale: sk, duration: 500, ease: 'Back.easeOut' });
        if (c.fig.animation) scene.dauerAnimation(c, c.fig.animation);
        if (c.fig.effekt && !c.effekt) scene.dauerEffekt(c, c.fig.effekt);
      }
      if (a.verstecken) scene.tweens.add({ targets: c, scale: 0, duration: 400, ease: 'Back.easeIn', onComplete: function () { c.setVisible(false); if (c.effekt) c.effekt.stop(); } });
      if (a.spiegeln !== undefined && a.spiegeln !== '') c.img.setFlipX(!!a.spiegeln);
      // Laufen: in Laufrichtung drehen und beim Bewegen wippen.
      if (bewegt && a.laufen && a.x !== undefined && a.x !== c.x) {
        var blick = G_BLICK[c.fig.bild];
        if (blick) c.img.setFlipX((a.x > c.x) === (blick === 'links'));
        var schritte = Math.max(2, Math.round(dauer / 260));
        scene.tweens.add({ targets: c.k, y: -14 / c.scaleY, angle: { from: -4, to: 4 }, duration: dauer / schritte / 2, yoyo: true, repeat: schritte - 1, onComplete: function () { c.k.setAngle(0); c.k.y = 0; } });
      }
      var ziel = {};
      if (a.x !== undefined) ziel.x = a.x;
      if (a.y !== undefined) ziel.y = a.y;
      if (a.groesse) ziel.scale = a.groesse / c.img.width;
      if (a.drehen) ziel.angle = c.angle + a.drehen;
      if (Object.keys(ziel).length) scene.tweens.add(Object.assign({ targets: c, duration: dauer, ease: a.laufen ? 'Linear' : 'Sine.easeInOut' }, ziel));
      if (a.springen) scene.tweens.add({ targets: c.k, y: -60 / c.scaleY, duration: 250, yoyo: true, repeat: a.springen - 1, ease: 'Quad.easeOut' });
      if (a.effekt) scene.time.delayedCall(bewegt ? dauer : 0, function () { scene.effekt(c, a.effekt); });
      if (a.kamera === 'heran') {
        var zx = a.x !== undefined ? a.x : c.x, zy = (a.y !== undefined ? a.y : c.y) - c.img.height * c.scaleY * 0.5;
        scene.cameras.main.pan(zx, zy, dauer, 'Sine.easeInOut');
        scene.cameras.main.zoomTo(a.zoom || 1.8, dauer, 'Sine.easeInOut');
      }
    });
    return start + (a.zeigen || a.verstecken ? 500 : 0) + (bewegt || a.groesse || a.drehen || a.kamera ? dauer : 0) + (a.springen ? a.springen * 500 : 0) + (a.effekt ? 600 : 0);
  }

  kameraZurueck(dauer) {
    var cam = this.cameras.main;
    if (cam.zoom === 1 && cam.scrollX === 0 && cam.scrollY === 0) return;
    cam.pan(W / 2, H / 2, dauer || 700, 'Sine.easeInOut');
    cam.zoomTo(1, dauer || 700, 'Sine.easeInOut');
  }

  seiteFertig() {
    var scene = this, letzte = this.nr >= this.g.seiten.length - 1;
    this.fertig = true;
    this.kameraZurueck(700);
    this.time.delayedCall(this.cameras.main.zoom !== 1 ? 750 : 0, function () {
      var k = scene.weiterKnopf = roundButton(scene, W - 100, H - 100, 64, 0x43a047, 'arrow', function () {
        k.destroy(); scene.weiterKnopf = null;
        if (!letzte) {
          scene.cameras.main.fadeOut(250, 255, 255, 255);
          scene.cameras.main.once('camerafadeoutcomplete', function () { scene.zeigeSeite(scene.nr + 1); scene.cameras.main.fadeIn(300, 255, 255, 255); });
        } else {
          celebrate(scene, scene.g.ende || 'Ende!', function () { scene.zeigeSeite(0); });
        }
      });
      k.setDepth(110).setScale(0);
      scene.tweens.add({ targets: k, scale: 1, duration: 400, ease: 'Back.easeOut' });
      scene.tweens.add({ targets: k, angle: { from: -6, to: 6 }, duration: 500, yoyo: true, repeat: -1, delay: 400 });
    });
  }
}
