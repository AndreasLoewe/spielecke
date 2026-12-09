// Spiel 7: Such-Einsatz (Wimmelbild). Die Polizei sucht etwas in der Stadt.
// Falsches Antippen ist nicht schlimm: dann sagt die Stimme, was es ist (Wörter lernen).
var SEARCH_THINGS = [
  { key: 'cat', one: 'die Katze', many: 'Katzen', word: 'eine Katze', w: 70, h: 70 },
  { key: 'dog', one: 'den Hund', many: 'Hunde', word: 'ein Hund', w: 72, h: 72 },
  { key: 'duck', one: 'die Ente', many: 'Enten', word: 'eine Ente', w: 64, h: 64 },
  { key: 'teddy', one: 'den Teddy', many: 'Teddys', word: 'ein Teddy', w: 60, h: 66 },
  { key: 'ball', one: 'den Ball', many: 'Bälle', word: 'ein Ball', w: 54, h: 54 },
  { key: 'balloon', one: 'den Luftballon', many: 'Luftballons', word: 'ein Luftballon', w: 46, h: 75, sky: true },
  { key: 'bike', one: 'das Fahrrad', many: 'Fahrräder', word: 'ein Fahrrad', w: 100, h: 64 },
  { key: 'cone', one: 'das Hütchen', many: 'Hütchen', word: 'ein Hütchen', w: 46, h: 55 },
  { key: 'helmet', one: 'den Feuerwehrhelm', many: 'Feuerwehrhelme', word: 'ein Feuerwehrhelm', w: 66, h: 55 },
  { key: 'cap', one: 'die Polizeimütze', many: 'Polizeimützen', word: 'eine Polizeimütze', w: 66, h: 55 },
  { key: 'police', one: 'das Polizeiauto', many: 'Polizeiautos', word: 'ein Polizeiauto', w: 130, h: 65 },
  { key: 'firetruck', one: 'das Feuerwehrauto', many: 'Feuerwehrautos', word: 'ein Feuerwehrauto', w: 140, h: 76 },
  { key: 'heli', one: 'den Hubschrauber', many: 'Hubschrauber', word: 'ein Hubschrauber', w: 120, h: 70, sky: true }
];
// Stufen: wie viele Dinge suchen, wie viele Dinge insgesamt, wie groß
var SEARCH_LEVELS = [
  { find: 1, total: 14, scale: 1.15 },
  { find: 2, total: 22, scale: 1.0 },
  { find: 3, total: 30, scale: 0.9 },
  { find: 3, total: 38, scale: 0.8 }
];

class SearchScene extends Phaser.Scene {
  constructor() { super('Search'); }

  create() {
    this.level = Progress.get('searchLevel', 0);
    this.objs = [];
    this.newRound();
  }

  drawBackdrop() {
    if (this.bg) this.bg.forEach(function (o) { o.destroy(); });
    this.bg = [];
    var g = this.add.graphics();
    g.fillGradientStyle(0x64b5f6, 0x64b5f6, 0xbbdefb, 0xbbdefb, 1).fillRect(0, 0, W, H);
    g.fillStyle(0x9ccc65, 1).fillEllipse(250, 330, 700, 200).fillEllipse(950, 320, 800, 180);
    g.fillStyle(0x7cb342, 1).fillRect(0, 300, W, 420);
    g.fillStyle(0x90a4ae, 1).fillRect(0, 520, W, 80);
    g.fillStyle(0xffffff, 0.8);
    for (var x = 10; x < W; x += 80) g.fillRect(x, 556, 40, 6);
    this.bg.push(g);
    var scene = this;
    [[120, 300], [420, 300], [760, 300], [1100, 300]].forEach(function (p) {
      scene.bg.push(scene.add.image(p[0], p[1], 'house').setOrigin(0.5, 1).setDisplaySize(200, 180));
    });
    [270, 600, 930, 1220].forEach(function (x) { scene.bg.push(scene.add.image(x, 290, 'tree').setDisplaySize(90, 90)); });
  }

  newRound() {
    this.objs.forEach(function (o) { o.destroy(); });
    this.objs = [];
    if (this.topBar) this.topBar.destroy();
    this.drawBackdrop();
    backButton(this);
    var lv = SEARCH_LEVELS[Math.min(this.level, SEARCH_LEVELS.length - 1)];
    var things = shuffle(SEARCH_THINGS.slice());
    var target = things[0];
    this.target = target;
    this.need = lv.find;
    this.found = 0;
    this.done = false;

    // Liste der Dinge: Ziel lv.find-mal, sonst andere (Ziel nie zusätzlich)
    var list = [];
    for (var i = 0; i < lv.find; i++) list.push(target);
    var others = things.slice(1);
    while (list.length < lv.total) list.push(others[Phaser.Math.Between(0, others.length - 1)]);
    list = shuffle(list);

    // Plätze ohne Überlappung suchen
    var placed = [], scene = this;
    list.forEach(function (t) {
      var w = t.w * lv.scale, h = t.h * lv.scale, pos = null;
      for (var tries = 0; tries < 200 && !pos; tries++) {
        var x = Phaser.Math.Between(40 + w / 2, W - 40 - w / 2);
        var y = t.sky ? Phaser.Math.Between(150, 240) : Phaser.Math.Between(320 + h / 2, H - 20 - h / 2);
        if (x < 160 && y < 160) continue;
        var ok = placed.every(function (q) { return Math.abs(q.x - x) > (q.w + w) / 2 + 6 || Math.abs(q.y - y) > (q.h + h) / 2 + 6; });
        if (ok) pos = { x: x, y: y, w: w, h: h };
      }
      if (!pos) {
        if (t !== target) return; // kein Platz: Ablenkung weglassen
        pos = { x: Phaser.Math.Between(200, 1100), y: Phaser.Math.Between(360, 680), w: w, h: h };
      }
      placed.push(pos);
      var img = scene.add.image(pos.x, pos.y, t.key).setDisplaySize(w, h).setDepth(2);
      if (Math.random() < 0.5 && t.key !== 'police' && t.key !== 'firetruck') img.setFlipX(true);
      img.thing = t;
      img.setInteractive({ useHandCursor: true });
      img.on('pointerdown', function () { scene.tapThing(img); });
      scene.objs.push(img);
    });

    // Auftrag oben: Bild des gesuchten Dings und Zähler
    var bar = this.add.container(W / 2, 62).setDepth(60);
    var bgc = this.add.graphics();
    bgc.fillStyle(0xffffff, 0.92).fillRoundedRect(-200, -48, 400, 96, 26);
    bgc.lineStyle(5, 0x1565c0, 1).strokeRoundedRect(-200, -48, 400, 96, 26);
    bar.add(bgc);
    var lupe = this.add.graphics();
    lupe.lineStyle(9, 0x1565c0, 1).strokeCircle(-158, -8, 22);
    lupe.lineStyle(12, 0x1565c0, 1).lineBetween(-142, 8, -124, 26);
    lupe.fillStyle(0xbbdefb, 0.6).fillCircle(-158, -8, 18);
    bar.add(lupe);
    var ti = this.add.image(-40, 0, target.key);
    ti.setScale(Math.min(80 / ti.width, 76 / ti.height));
    bar.add(ti);
    this.counter = this.add.text(90, 0, '', { fontFamily: FONT, fontSize: '48px', color: '#1565c0', fontStyle: 'bold' }).setOrigin(0.5);
    bar.add(this.counter);
    bar.setSize(400, 96).setInteractive();
    bar.on('pointerdown', function () { scene.sayTask(); });
    this.topBar = bar;
    this.updateCounter();
    this.sayTask();
  }

  sayTask() {
    var t = this.target;
    if (this.need === 1) Voice.say('Polizei-Suche! Wo ist ' + t.one.replace(/^den /, 'der ') + '? Tipp drauf, wenn du es findest.'.replace('es', t.one.indexOf('die ') === 0 ? 'sie' : t.one.indexOf('den ') === 0 ? 'ihn' : 'es'));
    else Voice.say('Polizei-Suche! Finde ' + ZAHLWORT[this.need] + ' ' + t.many + '!');
  }

  updateCounter() { this.counter.setText(this.found + ' / ' + this.need); }

  tapThing(img) {
    if (this.done || img.foundIt) return;
    if (img.thing === this.target) {
      img.foundIt = true;
      this.found++;
      Sound.pop();
      var ring = this.add.circle(img.x, img.y, Math.max(img.displayWidth, img.displayHeight) * 0.7).setStrokeStyle(7, 0xffeb3b).setDepth(3);
      this.objs.push(ring);
      this.tweens.add({ targets: img, scale: img.scale * 1.3, duration: 200, yoyo: true });
      var st = this.add.image(img.x, img.y, 'star').setDisplaySize(40, 40).setDepth(5);
      this.tweens.add({ targets: st, y: 60, x: W / 2 + 90, duration: 700, ease: 'Cubic.easeIn', onComplete: function () { st.destroy(); } });
      this.updateCounter();
      if (this.found >= this.need) {
        this.done = true;
        var scene = this;
        var wins = Progress.get('searchWins', 0) + 1;
        Progress.set('searchWins', wins);
        if (wins % 2 === 0 && this.level < SEARCH_LEVELS.length - 1) { this.level++; Progress.set('searchLevel', this.level); }
        this.time.delayedCall(700, function () {
          celebrate(scene, scene.need === 1 ? 'Gefunden! Super Polizei-Arbeit!' : 'Alle gefunden! Super Polizei-Arbeit!', function () { scene.newRound(); });
        });
      } else {
        Voice.say(ZAHLWORT[this.found] + '!');
      }
    } else {
      Sound.flip();
      this.tweens.add({ targets: img, angle: { from: -10, to: 10 }, duration: 80, yoyo: true, repeat: 1, onComplete: function () { img.setAngle(0); } });
      Voice.say('Das ist ' + img.thing.word + '.');
    }
  }
}
