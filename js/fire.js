// Spiel 1: Feuer löschen. Finger auf den Bildschirm halten, der Schlauch spritzt dorthin.
var HOUSE_SPOTS = [[100, 210], [300, 210], [100, 303], [300, 303], [200, 100], [115, 128], [285, 128], [200, 230]];

class FireScene extends Phaser.Scene {
  constructor() { super('Fire'); }

  create() {
    skyBackground(this, true);
    backButton(this);
    this.round = 0;
    // Haus: viewBox 400x360, angezeigt mit Faktor 1.35
    this.hs = 1.35;
    this.hx = 700; this.hy = H - 100 - 360 * this.hs;
    this.add.image(this.hx, this.hy, 'house').setOrigin(0, 0).setDisplaySize(400 * this.hs, 360 * this.hs);
    this.truck = this.add.image(250, H - 120, 'firetruck').setDisplaySize(380, 206);
    this.nozzle = { x: 300, y: H - 168 };
    this.add.circle(this.nozzle.x, this.nozzle.y, 9, 0x546e7a);
    this.hose = this.add.graphics();
    this.drops = this.add.group();
    this.flames = [];
    this.spraying = false;
    this.target = { x: 0, y: 0 };
    this.lastDrop = 0;

    var scene = this;
    this.input.on('pointerdown', function (p) { if (scene.done || (p.y < 120 && p.x < 130)) return; scene.spraying = true; scene.target = { x: p.x, y: p.y }; Sound.hissStart(); });
    this.input.on('pointermove', function (p) { if (scene.spraying) scene.target = { x: p.x, y: p.y }; });
    var stop = function () { scene.spraying = false; Sound.hissStop(); };
    this.input.on('pointerup', stop);
    this.input.on('pointerupoutside', stop);
    this.events.once('shutdown', function () { Sound.hissStop(); });

    this.newRound();
  }

  newRound() {
    this.round++;
    var n = Math.min(3 + this.round, HOUSE_SPOTS.length);
    var spots = shuffle(HOUSE_SPOTS.slice()).slice(0, n);
    var scene = this;
    this.done = false;
    spots.forEach(function (s, i) {
      var f = scene.add.image(scene.hx + s[0] * scene.hs, scene.hy + s[1] * scene.hs + 40, 'flame').setOrigin(0.5, 1);
      f.base = 0.45;
      f.cur = 0;
      f.phase = Math.random() * 6;
      f.setScale(0);
      f.health = 100;
      scene.flames.push(f);
      scene.tweens.add({ targets: f, cur: f.base, duration: 400, delay: i * 120, ease: 'Back.easeOut' });
      f.flicker = scene.tweens.add({ targets: f, angle: { from: -4, to: 4 }, duration: 260 + Math.random() * 200, yoyo: true, repeat: -1 });
    });
    Voice.say(this.round === 1 ? 'Oh nein, es brennt! Halte den Finger aufs Feuer und lösch es!' : 'Es brennt schon wieder! Schnell löschen!');
  }

  update(time, delta) {
    this.flames.forEach(function (f) {
      if (f.health <= 0 || !f.active) return;
      f.scaleX = f.cur;
      f.scaleY = f.cur * (1 + 0.1 * Math.sin(time / 110 + f.phase));
    });
    this.hose.clear();
    if (!this.spraying || this.done) return;
    var nz = this.nozzle, t = this.target;
    // Strahl
    this.hose.lineStyle(10, 0x4fc3f7, 0.55);
    this.hose.beginPath();
    this.hose.moveTo(nz.x, nz.y);
    var mx = (nz.x + t.x) / 2, my = Math.min(nz.y, t.y) - 80;
    var curve = new Phaser.Curves.QuadraticBezier(new Phaser.Math.Vector2(nz.x, nz.y), new Phaser.Math.Vector2(mx, my), new Phaser.Math.Vector2(t.x, t.y));
    curve.draw(this.hose, 24);
    // Tropfen
    if (time - this.lastDrop > 35) {
      this.lastDrop = time;
      for (var k = 0; k < 2; k++) {
        var d = this.add.circle(t.x + Phaser.Math.Between(-25, 25), t.y + Phaser.Math.Between(-25, 25), Phaser.Math.Between(5, 10), 0x81d4fa, 0.9);
        this.tweens.add({ targets: d, y: d.y + 60, alpha: 0, duration: 400, onComplete: function (tw, tg) { tg[0].destroy(); } });
      }
    }
    // Flammen in der Nähe werden kleiner
    var scene = this;
    this.flames.forEach(function (f) {
      if (f.health <= 0) return;
      var fy = f.y - f.displayHeight / 2;
      if (Phaser.Math.Distance.Between(t.x, t.y, f.x, fy) < 95) {
        f.health -= delta * 0.07;
        f.cur = f.base * (0.35 + 0.65 * Math.max(f.health, 0) / 100);
        if (f.health <= 0) scene.putOut(f);
      }
    });
  }

  putOut(f) {
    f.health = 0;
    Sound.pop();
    f.flicker.stop();
    var scene = this;
    for (var i = 0; i < 5; i++) {
      var p = this.add.circle(f.x + Phaser.Math.Between(-20, 20), f.y - 20, Phaser.Math.Between(14, 26), 0xeceff1, 0.8);
      this.tweens.add({ targets: p, y: p.y - 120, alpha: 0, scale: 1.8, duration: 900, delay: i * 60, onComplete: function (tw, tg) { tg[0].destroy(); } });
    }
    this.tweens.add({ targets: f, scale: 0, duration: 250, onComplete: function () { f.destroy(); } });
    if (this.flames.every(function (x) { return x.health <= 0; })) {
      this.done = true;
      this.spraying = false;
      Sound.hissStop();
      this.flames = [];
      this.time.delayedCall(700, function () {
        celebrate(scene, 'Super! Das Feuer ist aus. Du bist ein toller Feuerwehrmann!', function () { scene.newRound(); });
      });
    }
  }
}
