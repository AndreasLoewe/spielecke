// Gemeinsame Bausteine: runde Knöpfe, Zurück-Knopf, Jubel-Bildschirm, Hintergründe.
var W = 1280, H = 720;
var FONT = '"Arial Rounded MT Bold", "Nunito", "Trebuchet MS", Arial, sans-serif';

// Spielstand der Sitzung (Schwierigkeit steigt mit jedem Erfolg).
var Progress = (function () {
  var d = {};
  try { d = JSON.parse(localStorage.getItem('spielecke') || '{}'); } catch (e) {}
  return {
    get: function (k, def) { return d[k] === undefined ? def : d[k]; },
    set: function (k, v) { d[k] = v; try { localStorage.setItem('spielecke', JSON.stringify(d)); } catch (e) {} }
  };
})();

function roundButton(scene, x, y, r, color, icon, onTap) {
  var c = scene.add.container(x, y);
  var g = scene.add.graphics();
  g.fillStyle(0x000000, 0.18).fillCircle(0, 6, r);
  g.fillStyle(color, 1).fillCircle(0, 0, r);
  g.lineStyle(5, 0xffffff, 0.9).strokeCircle(0, 0, r - 3);
  c.add(g);
  if (icon) c.add(scene.add.image(0, 0, icon).setDisplaySize(r * 1.15, r * 1.15));
  c.setSize(r * 2, r * 2);
  c.setInteractive({ useHandCursor: true });
  c.on('pointerdown', function () {
    Sound.tap();
    scene.tweens.add({ targets: c, scale: 0.88, duration: 80, yoyo: true });
    onTap();
  });
  c.setDepth(50);
  return c;
}

function backButton(scene) {
  return roundButton(scene, 64, 64, 46, 0xef6c00, 'home', function () {
    Sound.stopAll();
    scene.scene.start('Menu');
  }).setDepth(110);
}

function skyBackground(scene, ground) {
  var g = scene.add.graphics();
  g.fillGradientStyle(0x64b5f6, 0x64b5f6, 0xbbdefb, 0xbbdefb, 1);
  g.fillRect(0, 0, W, H);
  if (ground) {
    g.fillStyle(0x7cb342, 1).fillRect(0, H - 110, W, 110);
    g.fillStyle(0x8bc34a, 1).fillRect(0, H - 110, W, 14);
  }
  return g;
}

function bigText(scene, x, y, text, size, color) {
  return scene.add.text(x, y, text, {
    fontFamily: FONT, fontSize: (size || 56) + 'px', color: color || '#ffffff', fontStyle: 'bold',
    stroke: '#1a237e', strokeThickness: Math.round((size || 56) / 7)
  }).setOrigin(0.5);
}

// Jubel: Sterne, Ansage, großer Nochmal-Knopf.
function celebrate(scene, sayText, onAgain) {
  Sound.success();
  Voice.say(sayText);
  var layer = scene.add.container(0, 0).setDepth(100);
  var shade = scene.add.rectangle(W / 2, H / 2, W, H, 0x0d47a1, 0.45).setInteractive();
  layer.add(shade);
  for (var i = 0; i < 14; i++) {
    var s = scene.add.image(W / 2, H / 2, 'star').setDisplaySize(50, 50);
    layer.add(s);
    var a = (i / 14) * Math.PI * 2;
    scene.tweens.add({
      targets: s, x: W / 2 + Math.cos(a) * Phaser.Math.Between(250, 520), y: H / 2 + Math.sin(a) * Phaser.Math.Between(180, 320),
      angle: 360, alpha: { from: 1, to: 0.7 }, duration: 900, ease: 'Cubic.easeOut'
    });
  }
  var big = scene.add.image(W / 2, H / 2 - 60, 'star').setDisplaySize(10, 10);
  layer.add(big);
  scene.tweens.add({ targets: big, displayWidth: 260, displayHeight: 260, duration: 600, ease: 'Back.easeOut' });
  scene.tweens.add({ targets: big, angle: { from: -8, to: 8 }, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  var again = roundButton(scene, W / 2, H / 2 + 200, 70, 0x43a047, 'again', function () {
    layer.destroy(); onAgain();
  });
  layer.add(again);
  again.setScale(0);
  scene.tweens.add({ targets: again, scale: 1, delay: 700, duration: 400, ease: 'Back.easeOut' });
  return layer;
}

function shuffle(a) { return Phaser.Utils.Array.Shuffle(a); }

// ---------- Szenen: Laden und Startmenü ----------
class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }
  preload() {
    var bar = this.add.rectangle(W / 2 - 200, H / 2, 4, 30, 0xffffff).setOrigin(0, 0.5);
    this.load.on('progress', function (p) { bar.width = 400 * p; });
    loadArt(this);
  }
  create() { this.scene.start('Menu'); }
}

var GAMES = [
  { scene: 'Fire', name: 'Feuer löschen', icon: 'flame', color: 0xe53935 },
  { scene: 'Drive', name: 'Einsatzfahrt', icon: 'police', color: 0x1e88e5 },
  { scene: 'Count', name: 'Zahlen-Einsatz', icon: 'helmet', color: 0xfb8c00 },
  { scene: 'Puzzle', name: 'Puzzle', icon: 'puzzle', color: 0x43a047 },
  { scene: 'Memory', name: 'Fahrzeug-Memory', icon: 'cards', color: 0x8e24aa },
  { scene: 'Ladder', name: 'Drehleiter-Rettung', icon: 'ladder', color: 0xc62828 },
  { scene: 'Search', name: 'Such-Einsatz', icon: 'teddy', color: 0x00897b },
  { scene: 'Sort', name: 'Sortier-Wache', icon: 'feuerwache', color: 0x5e35b1 },
  { scene: 'Stories', name: 'Geschichten', icon: 'buch', color: 0x3949ab }
];
// Neues Spiel: Szene in einer eigenen js-Datei, hier eintragen, in index.html, main.js und sw.js ergänzen.

class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }
  create() {
    var scene = this;
    skyBackground(this, true);
    var title = bigText(this, W / 2, 78, 'Spielecke', 76, '#ffeb3b');
    this.tweens.add({ targets: title, angle: { from: -2, to: 2 }, duration: 1400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.add.image(120, H - 62, 'firetruck').setDisplaySize(180, 98);
    this.add.image(W - 120, H - 58, 'police').setDisplaySize(180, 90).setFlipX(true);

    // Kacheln in zwei Reihen, so viele Spalten wie nötig.
    var spalten = Math.ceil(GAMES.length / 2), kw = Math.min(270, Math.floor(1180 / spalten) - 20), sk = kw / 270;
    GAMES.forEach(function (g, i) {
      var reihe = i < spalten ? 0 : 1, n = reihe ? GAMES.length - spalten : spalten, sp = reihe ? i - spalten : i;
      var x = W / 2 + (sp - (n - 1) / 2) * (kw + 20), y = reihe ? 490 : 265;
      var c = scene.add.container(x, y);
      var bg = scene.add.graphics();
      bg.fillStyle(0x000000, 0.2).fillRoundedRect(-135, -92, 270, 190, 30);
      bg.fillStyle(g.color, 1).fillRoundedRect(-135, -100, 270, 190, 30);
      bg.lineStyle(6, 0xffffff, 1).strokeRoundedRect(-131, -96, 262, 182, 26);
      c.add(bg);
      var icon = scene.add.image(0, -24, g.icon);
      var s = Math.min(160 / icon.width, 100 / icon.height);
      icon.setScale(s);
      c.add(icon);
      c.add(scene.add.text(0, 56, g.name, { fontFamily: FONT, fontSize: '25px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5));
      c.setSize(270, 190).setInteractive({ useHandCursor: true });
      c.setScale(sk);
      c.on('pointerdown', function () {
        Sound.unlock(); Sound.tap();
        Voice.say(g.name);
        scene.tweens.add({ targets: c, scale: sk * 0.9, duration: 90, yoyo: true, onComplete: function () { scene.scene.start(g.scene); } });
      });
      scene.tweens.add({ targets: icon, y: -32, duration: 900 + i * 120, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    });

    // Vollbild-Knopf (nur wenn nicht schon als App vom Startbildschirm gestartet).
    var standalone = window.matchMedia && window.matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
    if (!standalone && this.sys.game.device.fullscreen.available) {
      var fs = this.add.text(W - 30, 30, '⛶', { fontFamily: FONT, fontSize: '44px', color: '#fff' }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
      fs.on('pointerup', function () { if (scene.scale.isFullscreen) scene.scale.stopFullscreen(); else scene.scale.startFullscreen(); });
    }
  }
}
