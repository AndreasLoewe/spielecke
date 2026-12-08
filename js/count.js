// Spiel 3: Zahlen-Einsatz. "Lade drei Helme ein!" Antippen lädt ein, im Auto antippen lädt wieder aus.
var COUNT_ITEMS = [
  { key: 'helmet', one: 'einen Helm', many: 'Helme', w: 104, h: 87 },
  { key: 'cap', one: 'eine Mütze', many: 'Mützen', w: 104, h: 87 },
  { key: 'cone', one: 'ein Hütchen', many: 'Hütchen', w: 76, h: 92 }
];

class CountScene extends Phaser.Scene {
  constructor() { super('Count'); }

  create() {
    skyBackground(this, true);
    backButton(this);
    this.add.image(1010, H - 150, 'firetruck').setDisplaySize(500, 271);
    // Ladefläche über dem Auto
    var g = this.add.graphics();
    g.fillStyle(0xffffff, 0.85).fillRoundedRect(770, 150, 470, 250, 26);
    g.lineStyle(6, 0xd62828, 1).strokeRoundedRect(770, 150, 470, 250, 26);
    this.numText = bigText(this, 640, 80, '', 110, '#ffeb3b');
    var scene = this;
    this.goBtn = roundButton(this, 640, H - 90, 66, 0x43a047, 'go', function () { scene.check(); });
    this.level = Progress.get('countLevel', 0);
    this.items = [];
    this.newRound();
  }

  maxNumber() { return [3, 5, 7, 10][Math.min(this.level, 3)]; }

  newRound() {
    this.items.forEach(function (i) { i.destroy(); });
    this.items = [];
    this.loaded = [];
    this.locked = false;
    var it = COUNT_ITEMS[Phaser.Math.Between(0, COUNT_ITEMS.length - 1)];
    this.it = it;
    this.n = Phaser.Math.Between(1, this.maxNumber());
    var total = Math.min(this.n + Phaser.Math.Between(2, 3), 13);
    this.numText.setText(String(this.n));
    this.tweens.add({ targets: this.numText, scale: { from: 0.3, to: 1 }, duration: 400, ease: 'Back.easeOut' });

    // Stapel links: Raster mit etwas Zufall
    var cells = [];
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) cells.push([200 + c * 135, 230 + r * 112]);
    cells = shuffle(cells).slice(0, total);
    var scene = this;
    cells.forEach(function (p, i) {
      var img = scene.add.image(p[0] + Phaser.Math.Between(-15, 15), p[1] + Phaser.Math.Between(-10, 10), it.key).setDisplaySize(it.w, it.h);
      img.home = { x: img.x, y: img.y };
      img.inTruck = false;
      img.setInteractive({ useHandCursor: true });
      img.on('pointerdown', function () { scene.toggle(img); });
      img.setScale(0);
      scene.tweens.add({ targets: img, scaleX: it.w / ART_SIZES[it.key][0], scaleY: it.h / ART_SIZES[it.key][1], duration: 300, delay: i * 40, ease: 'Back.easeOut' });
      scene.items.push(img);
    });
    Voice.say('Lade ' + (this.n === 1 ? it.one : ZAHLWORT[this.n] + ' ' + it.many) + ' ins Feuerwehrauto! Dann drück den grünen Knopf.');
  }

  slotPos(k) {
    var col = k % 5, row = Math.floor(k / 5);
    return { x: 830 + col * 88, y: 210 + row * 120 };
  }

  toggle(img) {
    if (this.locked) return;
    if (!img.inTruck) {
      if (this.loaded.length >= 10) return;
      img.inTruck = true;
      this.loaded.push(img);
    } else {
      img.inTruck = false;
      this.loaded.splice(this.loaded.indexOf(img), 1);
    }
    Sound.pop();
    var scene = this;
    // alle Plätze neu verteilen
    this.items.forEach(function (i) {
      var p = i.inTruck ? scene.slotPos(scene.loaded.indexOf(i)) : i.home;
      var sx = (i.inTruck ? 0.75 : 1) * scene.it.w / ART_SIZES[scene.it.key][0];
      var sy = (i.inTruck ? 0.75 : 1) * scene.it.h / ART_SIZES[scene.it.key][1];
      scene.tweens.add({ targets: i, x: p.x, y: p.y, scaleX: sx, scaleY: sy, duration: 260, ease: 'Cubic.easeOut' });
    });
    if (img.inTruck) Voice.say(ZAHLWORT[this.loaded.length]);
  }

  check() {
    if (this.locked) return;
    var k = this.loaded.length, scene = this;
    if (k === this.n) {
      this.locked = true;
      var wins = Progress.get('countWins', 0) + 1;
      Progress.set('countWins', wins);
      if (wins % 3 === 0 && this.level < 3) { this.level++; Progress.set('countLevel', this.level); }
      celebrate(this, 'Richtig! ' + (this.n === 1 ? it1(this.it) : ZAHLWORT[this.n] + ' ' + this.it.many) + '. Das Feuerwehrauto kann losfahren!', function () { scene.newRound(); });
    } else {
      Sound.wrong();
      this.tweens.add({ targets: this.numText, x: { from: 620, to: 660 }, duration: 70, yoyo: true, repeat: 3, onComplete: function () { scene.numText.x = 640; } });
      Voice.say((k < this.n ? 'Da fehlt noch was. ' : 'Das sind zu viele. ') + 'Wir brauchen ' + (this.n === 1 ? this.it.one : ZAHLWORT[this.n] + ' ' + this.it.many) + '. Zähl nochmal!');
    }
  }
}

function it1(it) { return it.one.charAt(0).toUpperCase() + it.one.slice(1); }
