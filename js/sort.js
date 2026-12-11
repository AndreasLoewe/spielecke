// Spiel: Sortier-Wache. Sachen zur richtigen Wache ziehen (Feuerwehr oder Polizei).
var SORT_SACHEN = [
  { key: 'helmet', name: 'Feuerwehrhelm', wache: 'feuer', w: 120 },
  { key: 'firetruck', name: 'Feuerwehrauto', wache: 'feuer', w: 190 },
  { key: 'ladder', name: 'Drehleiter', wache: 'feuer', w: 200 },
  { key: 'hydrant', name: 'Hydrant', wache: 'feuer', w: 80 },
  { key: 'schlauch', name: 'Schlauch', wache: 'feuer', w: 110 },
  { key: 'cap', name: 'Polizeimütze', wache: 'polizei', w: 120 },
  { key: 'police', name: 'Polizeiauto', wache: 'polizei', w: 190 },
  { key: 'kelle', name: 'Polizeikelle', wache: 'polizei', w: 70 }
];
var SORT_ANZAHL = [4, 6, 8];

class SortScene extends Phaser.Scene {
  constructor() { super('Sort'); }

  create() {
    var scene = this;
    skyBackground(this, true);
    backButton(this);
    this.level = Progress.get('sortLevel', 0);
    this.wachen = {
      feuer: this.add.image(190, H - 60, 'feuerwache').setOrigin(0.5, 1).setDisplaySize(300, 265),
      polizei: this.add.image(W - 190, H - 60, 'polizeiwache').setOrigin(0.5, 1).setDisplaySize(300, 265)
    };
    this.input.on('dragstart', function (p, obj) { obj.setDepth(20); obj.setScale(obj.basis * 1.1); Sound.tap(); Voice.say(obj.sache.name); });
    this.input.on('drag', function (p, obj, dx, dy) { obj.x = dx; obj.y = dy; });
    this.input.on('dragend', function (p, obj) { scene.drop(obj); });
    this.newRound(true);
  }

  newRound(erste) {
    var scene = this;
    var n = SORT_ANZAHL[Math.min(this.level, SORT_ANZAHL.length - 1)];
    var feuer = SORT_SACHEN.filter(function (s) { return s.wache === 'feuer'; });
    var polizei = SORT_SACHEN.filter(function (s) { return s.wache === 'polizei'; });
    // Halb Feuerwehr, halb Polizei; Polizei-Sachen dürfen doppelt vorkommen.
    var auswahl = shuffle(feuer.slice()).slice(0, n / 2);
    for (var i = 0; i < n / 2; i++) auswahl.push(polizei[(i + Phaser.Math.Between(0, 2)) % polizei.length]);
    auswahl = shuffle(auswahl);
    // Plätze in der Mitte, zwei oder drei Reihen.
    var spalten = Math.ceil(n / 2), x0 = 640 - (spalten - 1) * 105;
    this.sachen = auswahl.map(function (s, i) {
      var x = x0 + (i % spalten) * 210 + Phaser.Math.Between(-15, 15), y = 230 + Math.floor(i / spalten) * 210 + Phaser.Math.Between(-10, 10);
      var img = scene.add.image(x, y, s.key);
      img.basis = s.w / img.width;
      img.setScale(0).setAngle(Phaser.Math.Between(-8, 8)).setDepth(10);
      img.sache = s; img.start = { x: x, y: y }; img.fertig = false;
      img.setInteractive({ draggable: true, useHandCursor: true });
      scene.tweens.add({ targets: img, scale: img.basis, duration: 400, delay: i * 90, ease: 'Back.easeOut' });
      return img;
    });
    Voice.say(erste ? 'Sortier-Wache! Bring die Feuerwehr-Sachen zur Feuerwache und die Polizei-Sachen zur Polizeiwache.' : 'Neue Sachen! Wohin gehören sie?');
  }

  drop(obj) {
    obj.setScale(obj.basis).setDepth(10);
    var scene = this, treffer = null;
    Object.keys(this.wachen).forEach(function (k) {
      if (scene.wachen[k].getBounds().contains(obj.x, obj.y)) treffer = k;
    });
    if (!treffer) { this.tweens.add({ targets: obj, x: obj.start.x, y: obj.start.y, duration: 300 }); return; }
    if (treffer !== obj.sache.wache) {
      Sound.wrong();
      Voice.say('Hmm, gehört das wirklich dahin? Versuch es nochmal.');
      this.tweens.add({ targets: this.wachen[treffer], angle: { from: -3, to: 3 }, duration: 70, yoyo: true, repeat: 3, onComplete: function () { scene.wachen[treffer].setAngle(0); } });
      this.tweens.add({ targets: obj, x: obj.start.x, y: obj.start.y, duration: 450, ease: 'Back.easeOut' });
      return;
    }
    obj.fertig = true;
    obj.disableInteractive();
    Sound.pop();
    var w = this.wachen[treffer];
    this.tweens.add({ targets: obj, x: w.x, y: w.y - 90, scale: 0, angle: 0, duration: 450, ease: 'Cubic.easeIn', onComplete: function () { obj.destroy(); } });
    this.tweens.add({ targets: w, scaleX: w.scaleX * 1.06, scaleY: w.scaleY * 1.06, duration: 120, yoyo: true });
    if (this.sachen.every(function (s) { return s.fertig; })) {
      var wins = Progress.get('sortWins', 0) + 1;
      Progress.set('sortWins', wins);
      if (wins % 2 === 0 && this.level < SORT_ANZAHL.length - 1) { this.level++; Progress.set('sortLevel', this.level); }
      this.time.delayedCall(600, function () {
        celebrate(scene, 'Super sortiert! Alles ist an der richtigen Wache.', function () { scene.newRound(false); });
      });
    } else {
      Voice.say(treffer === 'feuer' ? 'Richtig! Das gehört zur Feuerwehr.' : 'Richtig! Das gehört zur Polizei.');
    }
  }
}
