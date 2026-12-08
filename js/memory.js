// Spiel 5: Fahrzeug-Memory mit 4, 6 oder 8 Karten.
var MEMORY_CARDS = [
  { key: 'firetruck', name: 'Feuerwehrauto' }, { key: 'police', name: 'Polizeiauto' },
  { key: 'heli', name: 'Hubschrauber' }, { key: 'ladder', name: 'Drehleiter' },
  { key: 'helmet', name: 'Feuerwehrhelm' }, { key: 'cap', name: 'Polizeimütze' }
];
var MEMORY_SIZES = [4, 6, 8];

class MemoryScene extends Phaser.Scene {
  constructor() { super('Memory'); }

  create() {
    skyBackground(this, false);
    backButton(this);
    this.level = Progress.get('memoryLevel', 0);
    this.cards = [];
    this.newRound();
  }

  newRound() {
    this.cards.forEach(function (c) { c.destroy(); });
    this.cards = [];
    this.open = [];
    this.busy = false;
    var n = MEMORY_SIZES[Math.min(this.level, MEMORY_SIZES.length - 1)];
    var motifs = shuffle(MEMORY_CARDS.slice()).slice(0, n / 2);
    var deck = shuffle(motifs.concat(motifs));
    var cols = n === 6 ? 3 : n === 4 ? 2 : 4, rows = n / cols;
    var cw = 230, ch = 250, gap = 30;
    var x0 = W / 2 - (cols * cw + (cols - 1) * gap) / 2 + cw / 2;
    var y0 = 380 - (rows * ch + (rows - 1) * gap) / 2 + ch / 2;
    if (rows === 2) { ch = 270; y0 = 390 - (2 * ch + gap) / 2 + ch / 2; }
    var scene = this;
    deck.forEach(function (m, i) {
      var c = scene.add.container(x0 + (i % cols) * (cw + gap), y0 + Math.floor(i / cols) * (ch + gap));
      var back = scene.add.graphics();
      back.fillStyle(0x000000, 0.2).fillRoundedRect(-cw / 2, -ch / 2 + 6, cw, ch, 24);
      back.fillStyle(0x1e88e5, 1).fillRoundedRect(-cw / 2, -ch / 2, cw, ch, 24);
      back.lineStyle(8, 0xffffff, 1).strokeRoundedRect(-cw / 2 + 10, -ch / 2 + 10, cw - 20, ch - 20, 18);
      var star = scene.add.image(0, 0, 'star').setDisplaySize(110, 110);
      var front = scene.add.graphics();
      front.fillStyle(0x000000, 0.2).fillRoundedRect(-cw / 2, -ch / 2 + 6, cw, ch, 24);
      front.fillStyle(0xffffff, 1).fillRoundedRect(-cw / 2, -ch / 2, cw, ch, 24);
      front.lineStyle(6, 0xffc107, 1).strokeRoundedRect(-cw / 2 + 3, -ch / 2 + 3, cw - 6, ch - 6, 22);
      var pic = scene.add.image(0, 0, m.key);
      pic.setScale(Math.min((cw - 40) / pic.width, (ch - 60) / pic.height));
      c.add([back, star, front, pic]);
      front.setVisible(false); pic.setVisible(false);
      c.parts = { back: back, star: star, front: front, pic: pic };
      c.m = m; c.faceUp = false; c.done = false;
      c.setSize(cw, ch).setInteractive({ useHandCursor: true });
      c.on('pointerdown', function () { scene.flip(c); });
      c.setScale(0);
      scene.tweens.add({ targets: c, scale: 1, duration: 300, delay: i * 60, ease: 'Back.easeOut' });
      scene.cards.push(c);
    });
    Voice.say('Memory! Finde immer zwei gleiche Karten.');
  }

  turn(c, up, cb) {
    var scene = this;
    Sound.flip();
    this.tweens.add({
      targets: c, scaleX: 0, duration: 130, onComplete: function () {
        c.faceUp = up;
        c.parts.back.setVisible(!up); c.parts.star.setVisible(!up);
        c.parts.front.setVisible(up); c.parts.pic.setVisible(up);
        scene.tweens.add({ targets: c, scaleX: 1, duration: 130, onComplete: cb });
      }
    });
  }

  flip(c) {
    if (this.busy || c.faceUp || c.done) return;
    var scene = this;
    this.open.push(c);
    if (this.open.length === 2) this.busy = true;
    this.turn(c, true, function () {
      Voice.say(c.m.name);
      if (scene.open.length < 2) return;
      var a = scene.open[0], b = scene.open[1];
      scene.open = [];
      if (a.m.key === b.m.key) {
        a.done = b.done = true;
        scene.time.delayedCall(450, function () {
          Sound.pop();
          scene.tweens.add({ targets: [a, b], scale: 1.1, duration: 160, yoyo: true });
          scene.busy = false;
          if (scene.cards.every(function (x) { return x.done; })) {
            if (scene.level < MEMORY_SIZES.length - 1) { scene.level++; Progress.set('memoryLevel', scene.level); }
            scene.time.delayedCall(700, function () {
              celebrate(scene, 'Super! Du hast alle Paare gefunden!', function () { scene.newRound(); });
            });
          }
        });
      } else {
        scene.time.delayedCall(1100, function () {
          scene.turn(a, false); scene.turn(b, false, function () { scene.busy = false; });
        });
      }
    });
  }
}
