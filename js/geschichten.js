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
    this.ebene = null;
    var home = roundButton(this, 64, 64, 46, 0xef6c00, 'home', function () { Sound.stopAll(); scene.scene.start(scene.zurueck); });
    home.setDepth(120);
    this.events.once('shutdown', function () { Voice.stop(); });
    this.zeigeSeite(Math.min(this.startSeite, this.g.seiten.length - 1));
  }

  zeigeSeite(nr) {
    var scene = this, s = this.g.seiten[nr];
    this.nr = nr;
    this.fertig = false;
    this.tweens.killAll();
    this.time.removeAllEvents();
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

    // Figuren
    this.figuren = {};
    (s.figuren || []).forEach(function (f, i) {
      var img = scene.add.image(f.x, f.y, geschichteBild(f.bild)).setOrigin(0.5, 1);
      var breite = f.groesse || 200;
      img.setScale(breite / img.width);
      if (f.spiegeln) img.setFlipX(true);
      img.basisSkala = img.scaleX;
      ebene.add(img);
      scene.figuren[f.id || ('f' + i)] = img;
      img.setInteractive({ useHandCursor: true });
      img.on('pointerdown', function () { scene.figurGetippt(f.id, img); });
      if (f.versteckt) { img.setVisible(false); return; }
      scene.reinkommen(img, f.kommt, i);
      scene.dauerAnimation(img, f.animation);
    });

    // Ansage: Text der Seite und gleich der Hinweis, was zu tun ist.
    var t = s.tippen;
    Voice.say([s.text, t && t.hinweis]);
    if (t && this.figuren[t.figur]) {
      var ziel = this.figuren[t.figur];
      this.zielPuls = this.tweens.add({ targets: ziel, scale: ziel.basisSkala * 1.12, duration: 520, yoyo: true, repeat: -1, delay: 1500, ease: 'Sine.easeInOut' });
    } else {
      this.time.delayedCall(1200, function () { scene.seiteFertig(); });
    }
  }

  reinkommen(img, art, i) {
    var x = img.x, y = img.y;
    if (art === 'links') { img.x = -200; this.tweens.add({ targets: img, x: x, duration: 1200, delay: i * 150, ease: 'Cubic.easeOut' }); }
    else if (art === 'rechts') { img.x = W + 200; this.tweens.add({ targets: img, x: x, duration: 1200, delay: i * 150, ease: 'Cubic.easeOut' }); }
    else if (art === 'oben') { img.y = -50; this.tweens.add({ targets: img, y: y, duration: 900, delay: i * 150, ease: 'Bounce.easeOut' }); }
    else if (art === 'unten') { img.y = H + img.displayHeight; this.tweens.add({ targets: img, y: y, duration: 1000, delay: i * 150, ease: 'Back.easeOut' }); }
    else if (art === 'klein') { var sk = img.scaleX; img.setScale(0); this.tweens.add({ targets: img, scale: sk, duration: 600, delay: i * 150, ease: 'Back.easeOut' }); }
  }

  dauerAnimation(img, art) {
    if (!art) return;
    if (art === 'wackeln') this.tweens.add({ targets: img, angle: { from: -4, to: 4 }, duration: 600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    else if (art === 'huepfen') this.tweens.add({ targets: img, y: img.y - 30, duration: 400, yoyo: true, repeat: -1, repeatDelay: 600, ease: 'Quad.easeOut' });
    else if (art === 'schweben') this.tweens.add({ targets: img, y: img.y - 18, duration: 1800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    else if (art === 'pulsieren') this.tweens.add({ targets: img, scale: img.scaleX * 1.08, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    else if (art === 'drehen') this.tweens.add({ targets: img, angle: 360, duration: 6000, repeat: -1 });
    else if (art === 'fahren') this.tweens.add({ targets: img, y: img.y - 4, duration: 120, yoyo: true, repeat: -1 });
  }

  hinweisNochmal() {
    var t = this.g.seiten[this.nr].tippen;
    if (this.fertig || !t || !t.hinweis) return;
    if (this.letzterHinweis && this.time.now - this.letzterHinweis < 3000) return;
    this.letzterHinweis = this.time.now;
    Voice.say(t.hinweis);
  }

  figurGetippt(id, img) {
    var t = this.g.seiten[this.nr].tippen;
    if (this.fertig || !t || id !== t.figur) {
      // Andere Figuren wackeln nur kurz.
      Sound.tap();
      this.tweens.add({ targets: img, angle: { from: -8, to: 8 }, duration: 90, yoyo: true, repeat: 1, onComplete: function () { img.setAngle(0); } });
      if (!this.fertig && t) this.hinweisNochmal();
      return;
    }
    var scene = this;
    this.fertig = true;
    if (this.zielPuls) { this.zielPuls.stop(); img.setScale(img.basisSkala); }
    Sound.pop();
    var ende = 0;
    (t.aktionen || []).forEach(function (a) { ende = Math.max(ende, scene.aktion(a)); });
    this.time.delayedCall(Math.min(ende, 1500), function () { if (t.danach) Voice.say(t.danach); });
    this.time.delayedCall(ende + 600, function () { scene.seiteFertig(); });
  }

  // Führt eine Aktion aus und gibt zurück, wann sie fertig ist (in ms).
  aktion(a) {
    var scene = this, img = this.figuren[a.figur], start = a.warte || 0, dauer = a.dauer || 1200;
    if (a.ton && Sound[a.ton]) this.time.delayedCall(start, function () { Sound[a.ton](); });
    if (!img) return start;
    this.time.delayedCall(start, function () {
      if (a.zeigen) {
        img.setVisible(true);
        var sk = img.basisSkala; img.setScale(0);
        scene.tweens.add({ targets: img, scale: sk, duration: 500, ease: 'Back.easeOut' });
      }
      if (a.verstecken) scene.tweens.add({ targets: img, scale: 0, duration: 400, ease: 'Back.easeIn', onComplete: function () { img.setVisible(false); } });
      var ziel = {};
      if (a.x !== undefined) ziel.x = a.x;
      if (a.y !== undefined) ziel.y = a.y;
      if (a.groesse) ziel.scale = a.groesse / img.width;
      if (a.drehen) ziel.angle = img.angle + a.drehen;
      if (Object.keys(ziel).length) scene.tweens.add(Object.assign({ targets: img, duration: dauer, ease: 'Sine.easeInOut' }, ziel));
      if (a.spiegeln !== undefined) img.setFlipX(!!a.spiegeln);
      if (a.springen) scene.tweens.add({ targets: img, y: img.y - 60, duration: 250, yoyo: true, repeat: a.springen - 1, ease: 'Quad.easeOut' });
    });
    return start + (a.zeigen || a.verstecken ? 500 : 0) + (a.x !== undefined || a.y !== undefined || a.groesse || a.drehen ? dauer : 0) + (a.springen ? a.springen * 500 : 0);
  }

  seiteFertig() {
    var scene = this, letzte = this.nr >= this.g.seiten.length - 1;
    this.fertig = true;
    var k = this.weiterKnopf = roundButton(this, W - 100, H - 100, 64, 0x43a047, 'arrow', function () {
      k.destroy(); scene.weiterKnopf = null;
      if (!letzte) {
        scene.cameras.main.fadeOut(250, 255, 255, 255);
        scene.cameras.main.once('camerafadeoutcomplete', function () { scene.zeigeSeite(scene.nr + 1); scene.cameras.main.fadeIn(300, 255, 255, 255); });
      } else {
        celebrate(scene, scene.g.ende || 'Ende!', function () { scene.zeigeSeite(0); });
      }
    });
    k.setDepth(110).setScale(0);
    this.tweens.add({ targets: k, scale: 1, duration: 400, ease: 'Back.easeOut' });
    this.tweens.add({ targets: k, angle: { from: -6, to: 6 }, duration: 500, yoyo: true, repeat: -1, delay: 400 });
  }
}
