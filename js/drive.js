// Spiel 2: Einsatzfahrt. Auf die Straße tippen, das Fahrzeug fährt dorthin. Ziel: der Einsatzort.
var ROAD_X = [230, 450, 670, 890, 1110];
var ROAD_Y = [150, 370, 590];
var ROAD_W = 74;

function nodeId(i, j) { return i + ',' + j; }
function nodePos(id) { var p = id.split(','); return { x: ROAD_X[+p[0]], y: ROAD_Y[+p[1]] }; }

// Punkt auf dem Straßennetz: Lage plus die beiden Kreuzungen seines Abschnitts.
function snapToRoad(x, y) {
  var best = null;
  ROAD_Y.forEach(function (ry, j) {
    var cx = Phaser.Math.Clamp(x, ROAD_X[0], ROAD_X[ROAD_X.length - 1]);
    var d = Phaser.Math.Distance.Between(x, y, cx, ry);
    if (!best || d < best.d) {
      var i = 0; while (i < ROAD_X.length - 2 && cx > ROAD_X[i + 1]) i++;
      best = { d: d, x: cx, y: ry, a: nodeId(i, j), b: nodeId(i + 1, j) };
    }
  });
  ROAD_X.forEach(function (rx, i) {
    var cy = Phaser.Math.Clamp(y, ROAD_Y[0], ROAD_Y[ROAD_Y.length - 1]);
    var d = Phaser.Math.Distance.Between(x, y, rx, cy);
    if (d < best.d) {
      var j = 0; while (j < ROAD_Y.length - 2 && cy > ROAD_Y[j + 1]) j++;
      best = { d: d, x: rx, y: cy, a: nodeId(i, j), b: nodeId(i, j + 1) };
    }
  });
  return best;
}

function neighbours(id) {
  var p = id.split(',').map(Number), out = [];
  [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
    var i = p[0] + d[0], j = p[1] + d[1];
    if (i >= 0 && j >= 0 && i < ROAD_X.length && j < ROAD_Y.length) out.push(nodeId(i, j));
  });
  return out;
}

// Kürzester Weg von Punkt s nach Punkt t über die Kreuzungen (Dijkstra, kleines Netz).
function roadPath(s, t) {
  var sameEdge = (s.a === t.a && s.b === t.b);
  if (sameEdge) return [{ x: t.x, y: t.y }];
  var dist = {}, prev = {}, todo = {};
  var all = [];
  for (var i = 0; i < ROAD_X.length; i++) for (var j = 0; j < ROAD_Y.length; j++) all.push(nodeId(i, j));
  all.forEach(function (id) { dist[id] = Infinity; todo[id] = true; });
  [s.a, s.b].forEach(function (id) {
    var p = nodePos(id), d = Phaser.Math.Distance.Between(s.x, s.y, p.x, p.y);
    if (d < dist[id]) { dist[id] = d; prev[id] = null; }
  });
  while (true) {
    var u = null;
    Object.keys(todo).forEach(function (id) { if (u === null || dist[id] < dist[u]) u = id; });
    if (u === null) break;
    delete todo[u];
    neighbours(u).forEach(function (v) {
      var pu = nodePos(u), pv = nodePos(v);
      var alt = dist[u] + Phaser.Math.Distance.Between(pu.x, pu.y, pv.x, pv.y);
      if (alt < dist[v]) { dist[v] = alt; prev[v] = u; }
    });
  }
  var end = null, endD = Infinity;
  [t.a, t.b].forEach(function (id) {
    var p = nodePos(id), d = dist[id] + Phaser.Math.Distance.Between(t.x, t.y, p.x, p.y);
    if (d < endD) { endD = d; end = id; }
  });
  var ids = [];
  for (var c = end; c; c = prev[c]) ids.unshift(c);
  var pts = ids.map(nodePos);
  pts.push({ x: t.x, y: t.y });
  return pts;
}

class DriveScene extends Phaser.Scene {
  constructor() { super('Drive'); }

  create() {
    this.drawTown();
    backButton(this);
    this.vehicle = null;
    this.blaulicht = false;
    this.events.once('shutdown', function () { Sound.sirenStop(); });
    this.chooseVehicle();
  }

  drawTown() {
    var g = this.add.graphics();
    g.fillStyle(0x8bc34a, 1).fillRect(0, 0, W, H);
    g.fillStyle(0x78909c, 1);
    ROAD_Y.forEach(function (y) { g.fillRect(ROAD_X[0] - ROAD_W / 2, y - ROAD_W / 2, ROAD_X[4] - ROAD_X[0] + ROAD_W, ROAD_W); });
    ROAD_X.forEach(function (x) { g.fillRect(x - ROAD_W / 2, ROAD_Y[0] - ROAD_W / 2, ROAD_W, ROAD_Y[2] - ROAD_Y[0] + ROAD_W); });
    g.fillStyle(0xffffff, 0.9);
    ROAD_Y.forEach(function (y) { for (var x = ROAD_X[0]; x < ROAD_X[4]; x += 44) g.fillRect(x + 6, y - 3, 22, 6); });
    ROAD_X.forEach(function (x) { for (var y = ROAD_Y[0]; y < ROAD_Y[2]; y += 44) g.fillRect(x - 3, y + 6, 6, 22); });
    // Häuser und Bäume in den Blöcken
    var scene = this;
    this.blocks = [];
    for (var i = 0; i < ROAD_X.length - 1; i++) {
      for (var j = 0; j < ROAD_Y.length - 1; j++) {
        var cx = (ROAD_X[i] + ROAD_X[i + 1]) / 2, cy = (ROAD_Y[j] + ROAD_Y[j + 1]) / 2;
        this.blocks.push({ x: cx, y: cy });
        scene.add.image(cx - 40, cy - 10, 'roof').setDisplaySize(96, 80).setAngle(Phaser.Math.Between(-4, 4));
        scene.add.image(cx + 58, cy + 30, 'tree').setDisplaySize(64, 64);
      }
    }
    // Rand oben/unten
    for (var x = 100; x < W; x += 140) {
      scene.add.image(x, 40, 'tree').setDisplaySize(56, 56);
      scene.add.image(x + 60, H - 34, 'tree').setDisplaySize(56, 56);
    }
  }

  chooseVehicle() {
    var scene = this;
    var layer = this.add.container(0, 0).setDepth(80);
    layer.add(this.add.rectangle(W / 2, H / 2, W, H, 0x0d47a1, 0.55).setInteractive());
    layer.add(bigText(this, W / 2, 140, 'Wer fährt los?', 64));
    [['firetruck', 'fire', 380], ['police', 'police', 900]].forEach(function (v) {
      var c = scene.add.container(v[2], 400);
      var bg = scene.add.graphics();
      bg.fillStyle(0xffffff, 1).fillRoundedRect(-220, -150, 440, 300, 40);
      c.add(bg);
      c.add(scene.add.image(0, 0, v[0]).setDisplaySize(360, v[0] === 'police' ? 180 : 195));
      c.setSize(440, 300).setInteractive({ useHandCursor: true });
      c.on('pointerdown', function () {
        Sound.unlock(); Sound.tap();
        layer.destroy();
        scene.startWith(v[1]);
      });
      layer.add(c);
    });
    Voice.say('Wer fährt los? Feuerwehr oder Polizei?');
  }

  startWith(kind) {
    var scene = this;
    this.kind = kind;
    var start = snapToRoad(ROAD_X[0], ROAD_Y[2]);
    this.pos = start;
    var c = this.add.container(start.x, start.y).setDepth(20);
    c.add(this.add.image(0, 0, kind === 'fire' ? 'fireTop' : 'policeTop').setDisplaySize(104, 51));
    this.lightA = this.add.rectangle(kind === 'fire' ? 30 : 0, -9, 12, 12, 0x2196f3).setAlpha(0.35);
    this.lightB = this.add.rectangle(kind === 'fire' ? 30 : 0, 9, 12, 12, 0x2196f3).setAlpha(0.35);
    c.add([this.lightA, this.lightB]);
    this.vehicle = c;

    this.lightBtn = roundButton(this, W - 80, H - 80, 60, 0x1565c0, 'siren', function () { scene.toggleLight(); });
    this.input.on('pointerdown', function (p, over) {
      if (over && over.length) return;
      scene.driveTo(p.x, p.y);
    });
    this.newMission(true);
  }

  toggleLight() {
    this.blaulicht = !this.blaulicht;
    if (this.blaulicht) {
      Sound.sirenStart();
      this.blink = this.time.addEvent({
        delay: 220, loop: true, callback: function () {
          var on = this.lightA.alpha > 0.5;
          this.lightA.setAlpha(on ? 0.35 : 1); this.lightB.setAlpha(on ? 1 : 0.35);
        }, callbackScope: this
      });
      this.lightBtn.list[0].clear();
      this.lightBtn.list[0].fillStyle(0x000000, 0.18).fillCircle(0, 6, 60).fillStyle(0x29b6f6, 1).fillCircle(0, 0, 60).lineStyle(5, 0xffffff, 0.9).strokeCircle(0, 0, 57);
    } else {
      Sound.sirenStop();
      if (this.blink) this.blink.remove();
      this.lightA.setAlpha(0.35); this.lightB.setAlpha(0.35);
      this.lightBtn.list[0].clear();
      this.lightBtn.list[0].fillStyle(0x000000, 0.18).fillCircle(0, 6, 60).fillStyle(0x1565c0, 1).fillCircle(0, 0, 60).lineStyle(5, 0xffffff, 0.9).strokeCircle(0, 0, 57);
    }
  }

  newMission(first) {
    // Einsatzort: Mitte eines zufälligen Straßenabschnitts, nicht zu nah am Fahrzeug
    var t, tries = 0;
    do {
      if (Math.random() < 0.5) {
        var i = Phaser.Math.Between(0, ROAD_X.length - 2), j = Phaser.Math.Between(0, ROAD_Y.length - 1);
        t = snapToRoad((ROAD_X[i] + ROAD_X[i + 1]) / 2, ROAD_Y[j]);
      } else {
        var i2 = Phaser.Math.Between(0, ROAD_X.length - 1), j2 = Phaser.Math.Between(0, ROAD_Y.length - 2);
        t = snapToRoad(ROAD_X[i2], (ROAD_Y[j2] + ROAD_Y[j2 + 1]) / 2);
      }
      tries++;
    } while (Phaser.Math.Distance.Between(t.x, t.y, this.vehicle.x, this.vehicle.y) < 400 && tries < 30);
    this.goal = t;
    var m = this.add.container(t.x, t.y).setDepth(10);
    var ring = this.add.circle(0, 0, 54, 0xffeb3b, 0.35);
    m.add(ring);
    this.tweens.add({ targets: ring, scale: 1.3, alpha: 0.1, duration: 700, yoyo: true, repeat: -1 });
    var icon = this.kind === 'fire' ? 'flame' : 'cone';
    var img = this.add.image(0, -10, icon).setDisplaySize(icon === 'flame' ? 62 : 58, icon === 'flame' ? 80 : 70);
    m.add(img);
    if (this.kind !== 'fire') m.add(this.add.image(34, 8, 'cone').setDisplaySize(40, 48));
    this.tweens.add({ targets: img, y: -22, duration: 400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.goalMarker = m;
    if (this.kind === 'fire') Voice.say(first ? 'Es brennt! Tippe auf die Straße und fahr zum Feuer. Mit dem blauen Knopf machst du Blaulicht an.' : 'Neuer Einsatz! Da brennt es!');
    else Voice.say(first ? 'Da ist ein Unfall! Tippe auf die Straße und fahr hin. Mit dem blauen Knopf machst du Blaulicht an.' : 'Neuer Einsatz! Fahr schnell hin!');
  }

  driveTo(x, y) {
    if (!this.vehicle || this.arrived) return;
    var target = snapToRoad(x, y);
    if (target.d > 160) return;
    var path = roadPath(this.pos, target);
    if (this.driveTween) this.driveTween.stop();
    this.pos = target;
    var scene = this, v = this.vehicle;
    var speed = this.blaulicht ? 0.5 : 0.32; // Pixel pro ms
    var tweens = [];
    var last = { x: v.x, y: v.y };
    path.forEach(function (p) {
      var d = Phaser.Math.Distance.Between(last.x, last.y, p.x, p.y);
      if (d < 1) return;
      var ang = Phaser.Math.RadToDeg(Math.atan2(p.y - last.y, p.x - last.x));
      tweens.push({ x: p.x, y: p.y, duration: d / speed, onStart: (function (a) { return function () { v.angle = a; }; })(ang) });
      last = p;
    });
    if (!tweens.length) return;
    this.driveTween = this.tweens.chain({
      targets: v, tweens: tweens,
      onUpdate: function () { scene.checkGoal(); },
      onComplete: function () { scene.checkGoal(); }
    });
    // Prüfen auch während der Fahrt
    if (this.goalCheck) this.goalCheck.remove();
    this.goalCheck = this.time.addEvent({ delay: 60, loop: true, callback: this.checkGoal, callbackScope: this });
  }

  checkGoal() {
    if (this.arrived || !this.goal) return;
    if (Phaser.Math.Distance.Between(this.vehicle.x, this.vehicle.y, this.goal.x, this.goal.y) < 45) {
      this.arrived = true;
      if (this.driveTween) this.driveTween.stop();
      if (this.goalCheck) this.goalCheck.remove();
      this.pos = snapToRoad(this.vehicle.x, this.vehicle.y);
      var scene = this;
      this.tweens.add({ targets: this.goalMarker, scale: 0, duration: 400, onComplete: function () { scene.goalMarker.destroy(); } });
      var text = this.kind === 'fire' ? 'Du bist da! Die Feuerwehr löscht das Feuer. Toll gemacht!' : 'Du bist da! Die Polizei hilft beim Unfall. Toll gemacht!';
      this.time.delayedCall(500, function () {
        if (scene.blaulicht) scene.toggleLight();
        celebrate(scene, text, function () { scene.arrived = false; scene.newMission(false); });
      });
    }
  }
}
