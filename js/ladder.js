// Spiel 6: Drehleiter-Rettung. Mehrere Schritte wie bei der echten Feuerwehr:
// hinfahren, Stützen runter, Leiter aufrichten, ausfahren, Tier in den Korb, einfahren (und Stützen hoch zum Weiterfahren).
var LADDER_GROUND = 690;
var TOWER = { x: 800, w: 420, h: 560 };
var TOWER_COLS = [880, 1010, 1140];
var TOWER_ROWS = [210, 330, 450];
var LADDER_MIN = 200, LADDER_MAX = 800;
var RESCUE_ANIMALS = [
  { key: 'cat', name: 'die Katze', nom: 'die Katze', w: 70, h: 70 },
  { key: 'dog', name: 'den Hund', nom: 'der Hund', w: 70, h: 70 },
  { key: 'duck', name: 'die Ente', nom: 'die Ente', w: 66, h: 66 }
];
var LADDER_TRUCK = { w: 360, h: 152, pivotDx: -122, pivotDy: -111 };

class LadderScene extends Phaser.Scene {
  constructor() { super('Ladder'); }

  create() {
    var g = this.add.graphics();
    g.fillGradientStyle(0x64b5f6, 0x64b5f6, 0xbbdefb, 0xbbdefb, 1).fillRect(0, 0, W, H);
    g.fillStyle(0x7cb342, 1).fillRect(0, 590, W, 20);
    g.fillStyle(0x78909c, 1).fillRect(0, 606, W, 114);
    g.fillStyle(0xffffff, 0.8);
    for (var x = 20; x < W; x += 90) g.fillRect(x, 700, 44, 6);
    backButton(this);

    // Hochhaus mit Fenstern
    this.add.image(TOWER.x, LADDER_GROUND, 'tower').setOrigin(0, 1).setDisplaySize(TOWER.w, TOWER.h);
    var scene = this;
    TOWER_ROWS.forEach(function (y) { TOWER_COLS.forEach(function (x) { scene.add.image(x, y, 'window').setDisplaySize(90, 90); }); });

    // Sammelplatz mit Decke links
    this.add.image(95, 668, 'blanket').setDisplaySize(170, 51);

    this.marker = this.add.rectangle(0, 676, 150, 22, 0xffeb3b, 0.9).setVisible(false);
    this.tweens.add({ targets: this.marker, alpha: 0.4, duration: 450, yoyo: true, repeat: -1 });

    this.ladderG = this.add.graphics().setDepth(4);
    this.truck = this.add.image(0, LADDER_GROUND, 'ladderBase').setOrigin(0.5, 1).setDisplaySize(LADDER_TRUCK.w, LADDER_TRUCK.h).setDepth(5);
    this.legG = this.add.graphics().setDepth(6);
    this.basketG = this.add.graphics().setDepth(8);

    this.hint = this.add.container(0, 0).setDepth(40).setVisible(false);
    this.hintRing = this.add.circle(0, 0, 42, 0xffeb3b, 0.35).setStrokeStyle(5, 0xffeb3b);
    this.hintArrow = this.add.image(0, 0, 'arrow').setDisplaySize(90, 90);
    this.hint.add([this.hintRing, this.hintArrow]);
    this.tweens.add({ targets: this.hintRing, scale: 1.35, alpha: 0.2, duration: 600, yoyo: true, repeat: -1 });

    this.level = Progress.get('ladderLevel', 0);
    this.input.on('pointerdown', this.onDown, this);
    this.input.on('pointermove', this.onMove, this);
    this.input.on('pointerup', this.onUp, this);
    this.input.on('pointerupoutside', this.onUp, this);
    this.newRound();
  }

  newRound() {
    if (this.icons) this.icons.forEach(function (i) { i.destroy(); });
    if (this.saved) this.saved.forEach(function (i) { i.destroy(); });
    this.saved = [];
    var n = Math.min(this.level + 1, 3);
    var rows = this.level === 0 ? [1, 2] : [0, 1, 2];
    var spots = [];
    rows.forEach(function (r) { TOWER_COLS.forEach(function (c, ci) { spots.push([ci, r]); }); });
    spots = shuffle(spots);
    // Jede Rettung an einem anderen Fenster, möglichst andere Spalte
    var chosen = [];
    spots.forEach(function (s) { if (chosen.length < n && !chosen.some(function (c) { return c[0] === s[0]; })) chosen.push(s); });
    var animals = shuffle(RESCUE_ANIMALS.slice());
    this.jobs = chosen.map(function (s, i) { return { x: TOWER_COLS[s[0]], y: TOWER_ROWS[s[1]], a: animals[i] }; });
    this.jobIndex = 0;

    // Anzeige oben rechts: wer muss gerettet werden
    var scene = this;
    this.icons = this.jobs.map(function (j, i) {
      return scene.add.image(W - 60 - i * 80, 52, j.a.key).setDisplaySize(64, 64).setAlpha(0.35).setDepth(30);
    });
    // Alle Tiere sitzen schon in ihren Fenstern
    this.jobs.forEach(function (j) {
      j.sprite = scene.add.image(j.x, j.y + 18, j.a.key).setDisplaySize(j.a.w, j.a.h).setDepth(3);
      j.wiggle = scene.tweens.add({ targets: j.sprite, angle: { from: -8, to: 8 }, duration: 300, yoyo: true, repeat: -1 });
    });

    this.tx = 200;
    this.angle = 0;
    this.len = LADDER_MIN;
    this.legs = [false, false];
    this.rider = null;
    this.setStage('drive');
  }

  get job() { return this.jobs[this.jobIndex]; }
  pivot() { return { x: this.tx + LADDER_TRUCK.pivotDx, y: LADDER_GROUND + LADDER_TRUCK.pivotDy }; }
  tip() { var p = this.pivot(); return { x: p.x + Math.cos(this.angle) * this.len, y: p.y + Math.sin(this.angle) * this.len }; }
  // Wo die Leiterspitze für dieses Fenster hin muss
  goalTip() { return { x: this.job.x, y: this.job.y + 40 }; }
  standX() { return Phaser.Math.Clamp(this.job.x - 430, 300, 600); }
  legX(i) { return this.tx + (i === 0 ? -168 : 150); }

  setStage(st) {
    this.stage = st;
    this.dragging = false;
    var scene = this, j = this.job, name = j ? j.a.name : '';
    this.marker.setVisible(st === 'drive');
    if (st === 'drive') {
      this.marker.x = this.standX();
      Voice.say(this.jobIndex === 0 && this.saved.length === 0
        ? 'Hilfe! ' + cap(j.a.nom) + ' sitzt oben im Haus fest. Schieb die Drehleiter zum gelben Platz!'
        : 'Jetzt fahr zum nächsten gelben Platz!');
    } else if (st === 'legsDown') {
      Voice.say('Gut geparkt! Jetzt die Stützen runter. Tippe auf beide Stützen.');
    } else if (st === 'raise') {
      Voice.say('Richte die Leiter auf! Zieh sie nach oben, bis sie zum Fenster zeigt.');
    } else if (st === 'extend') {
      Voice.say('Jetzt die Leiter ausfahren! Zieh sie lang bis zum Fenster.');
    } else if (st === 'rescue') {
      Voice.say('Tippe auf ' + name + ', dann springt sie in den Korb!'.replace('sie', name === 'den Hund' ? 'er' : 'sie'));
    } else if (st === 'retract') {
      Voice.say('Hab dich! Jetzt die Leiter wieder einfahren. Zieh sie zurück.');
    } else if (st === 'legsUp') {
      Voice.say('Da wartet noch jemand! Erst die Stützen hoch, dann kannst du fahren.');
    }
    this.updateHint();
  }

  updateHint() {
    var st = this.stage, h = this.hint;
    h.setVisible(true);
    var p = this.pivot(), t = this.tip();
    if (st === 'drive') { h.setPosition(this.tx + 30, 520); this.hintArrow.setAngle(this.standX() > this.tx ? 0 : 180); }
    else if (st === 'legsDown' || st === 'legsUp') {
      var i = this.legs[0] === (st === 'legsUp') ? 0 : 1;
      h.setPosition(this.legX(i), 600); this.hintArrow.setAngle(st === 'legsDown' ? 90 : -90);
    }
    else if (st === 'raise') { h.setPosition(t.x, t.y - 50); this.hintArrow.setAngle(-90); }
    else if (st === 'extend') { h.setPosition(t.x + Math.cos(this.angle) * 40, t.y + Math.sin(this.angle) * 40); this.hintArrow.setAngle(Phaser.Math.RadToDeg(this.angle)); }
    else if (st === 'rescue') { h.setPosition(this.job.x, this.job.y - 70); this.hintArrow.setAngle(90); }
    else if (st === 'retract') { h.setPosition(t.x, t.y); this.hintArrow.setAngle(Phaser.Math.RadToDeg(this.angle) + 180); }
    else h.setVisible(false);
  }

  onDown(p) {
    if (p.x < 130 && p.y < 130) return;
    if (this.busy) return;
    var st = this.stage, scene = this;
    if (st === 'legsDown' || st === 'legsUp') {
      [0, 1].forEach(function (i) {
        if (Math.abs(p.x - scene.legX(i)) < 70 && p.y > 540) {
          var want = st === 'legsDown';
          if (scene.legs[i] !== want) { scene.legs[i] = want; Sound.pop(); }
        }
      });
      if (this.legs[0] === (st === 'legsDown') && this.legs[1] === (st === 'legsDown')) {
        this.busy = true;
        this.time.delayedCall(350, function () { scene.busy = false; scene.setStage(st === 'legsDown' ? 'raise' : 'drive'); });
      } else this.updateHint();
      return;
    }
    if (st === 'rescue') {
      var j = this.job;
      if (Phaser.Math.Distance.Between(p.x, p.y, j.x, j.y) < 80) this.grab();
      return;
    }
    this.dragging = true;
    this.lastX = p.x;
  }

  onMove(p) {
    if (!this.dragging || !p.isDown) return;
    var st = this.stage, pv = this.pivot();
    if (st === 'drive') {
      this.tx = Phaser.Math.Clamp(this.tx + (p.x - this.lastX), 200, 650);
      this.lastX = p.x;
      if (Math.abs(this.tx - this.standX()) < 10) this.snap();
    } else if (st === 'raise') {
      this.angle = Phaser.Math.Clamp(Math.atan2(p.y - pv.y, p.x - pv.x), -1.4, 0);
      if (Math.abs(this.angle - this.goalAngle()) < 0.035) this.snap();
    } else if (st === 'extend' || st === 'retract') {
      var d = (p.x - pv.x) * Math.cos(this.angle) + (p.y - pv.y) * Math.sin(this.angle);
      this.len = Phaser.Math.Clamp(d, LADDER_MIN, LADDER_MAX);
      if (st === 'extend' && Math.abs(this.len - this.goalLen()) < 14) this.snap();
      if (st === 'retract' && this.len <= LADDER_MIN + 12) this.snap();
    }
    this.updateHint();
  }

  onUp() {
    if (!this.dragging) return;
    this.dragging = false;
    var st = this.stage;
    // Großzügig einrasten, wenn der Finger knapp daneben losgelassen wird
    if (st === 'drive' && Math.abs(this.tx - this.standX()) < 45) this.snap();
    else if (st === 'raise' && Math.abs(this.angle - this.goalAngle()) < 0.1) this.snap();
    else if (st === 'extend' && Math.abs(this.len - this.goalLen()) < 40) this.snap();
    else if (st === 'retract' && this.len < LADDER_MIN + 60) this.snap();
  }

  goalAngle() { var p = this.pivot(), g = this.goalTip(); return Math.atan2(g.y - p.y, g.x - p.x); }
  goalLen() { var p = this.pivot(), g = this.goalTip(); return Phaser.Math.Distance.Between(p.x, p.y, g.x, g.y); }

  snap() {
    var st = this.stage, scene = this;
    this.dragging = false;
    Sound.pop();
    if (st === 'drive') { this.tx = this.standX(); this.setStage('legsDown'); }
    else if (st === 'raise') { this.angle = this.goalAngle(); this.setStage('extend'); }
    else if (st === 'extend') { this.len = this.goalLen(); this.setStage('rescue'); }
    else if (st === 'retract') {
      this.len = LADDER_MIN;
      this.busy = true;
      this.hint.setVisible(false);
      this.tweens.add({
        targets: this, angle: 0, duration: 700, ease: 'Sine.easeInOut', onComplete: function () { scene.unload(); }
      });
    }
  }

  grab() {
    var j = this.job, scene = this;
    j.wiggle.stop(); j.sprite.setAngle(0);
    this.busy = true;
    this.hint.setVisible(false);
    var t = this.tip();
    Sound.success();
    this.tweens.add({
      targets: j.sprite, x: t.x, y: t.y - 20, duration: 600, ease: 'Quad.easeOut',
      onUpdate: function (tw) { j.sprite.y -= Math.sin(tw.progress * Math.PI) * 6; },
      onComplete: function () { j.sprite.setDepth(9); scene.rider = j.sprite; scene.busy = false; scene.setStage('retract'); }
    });
  }

  unload() {
    var j = this.job, scene = this, s = j.sprite;
    this.rider = null;
    var spot = { x: 50 + this.saved.length * 45, y: 640 };
    this.tweens.add({
      targets: s, x: spot.x, y: spot.y, duration: 800, ease: 'Quad.easeInOut',
      onComplete: function () {
        scene.saved.push(s);
        scene.icons[scene.jobIndex].setAlpha(1);
        scene.tweens.add({ targets: scene.icons[scene.jobIndex], scale: scene.icons[scene.jobIndex].scale * 1.4, duration: 200, yoyo: true });
        Sound.pop();
        Voice.say(cap(j.a.nom) + ' ist gerettet!');
        scene.jobIndex++;
        scene.busy = false;
        if (scene.jobIndex >= scene.jobs.length) {
          if (scene.level < 2) { scene.level++; Progress.set('ladderLevel', scene.level); }
          scene.stage = 'done';
          scene.hint.setVisible(false);
          scene.time.delayedCall(1400, function () {
            celebrate(scene, scene.jobs.length > 1 ? 'Alle gerettet! Du bist ein echter Drehleiter-Profi!' : 'Gerettet! Du bist ein echter Drehleiter-Profi!', function () { scene.newRound(); });
          });
        } else {
          scene.time.delayedCall(1500, function () { scene.setStage('legsUp'); });
        }
      }
    });
  }

  update() {
    var p = this.pivot(), t = this.tip();
    this.truck.x = this.tx;
    // Leiter
    var g = this.ladderG;
    g.clear();
    var ca = Math.cos(this.angle), sa = Math.sin(this.angle), nx = -sa, ny = ca;
    var rail = function (off, w, col) {
      g.lineStyle(w, col, 1);
      g.lineBetween(p.x + nx * off, p.y + ny * off, t.x + nx * off, t.y + ny * off);
    };
    // unteres, dickeres Leiterteil (fest) und ausgefahrener Teil
    g.lineStyle(30, 0xb0bec5, 1).lineBetween(p.x, p.y, p.x + ca * LADDER_MIN, p.y + sa * LADDER_MIN);
    rail(-11, 6, 0x90a4ae); rail(11, 6, 0x90a4ae);
    g.lineStyle(4, 0xcfd8dc, 1);
    for (var d = 14; d < this.len; d += 24) {
      var cx = p.x + ca * d, cy = p.y + sa * d;
      g.lineBetween(cx + nx * 11, cy + ny * 11, cx - nx * 11, cy - ny * 11);
    }
    g.fillStyle(0x546e7a, 1).fillCircle(p.x, p.y, 16);
    // Korb an der Spitze (bleibt waagerecht)
    var b = this.basketG;
    b.clear();
    b.fillStyle(0xd62828, 1).fillRoundedRect(t.x - 38, t.y - 4, 76, 36, 6);
    b.lineStyle(4, 0xffffff, 1).strokeRoundedRect(t.x - 38, t.y - 4, 76, 36, 6);
    if (this.rider) { this.rider.x = t.x; this.rider.y = t.y - 20; }
    // Stützen
    var l = this.legG;
    l.clear();
    for (var i = 0; i < 2; i++) {
      var lx = this.legX(i), down = this.legs[i];
      l.fillStyle(0xffc107, 1).fillRect(lx - 9, 636, 18, down ? 50 : 18);
      l.fillStyle(0x455a64, 1).fillRect(lx - 22, down ? 684 : 652, 44, 8);
    }
    if (this.dragging && this.stage === 'drive') this.updateHint();
  }
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
