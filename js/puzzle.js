// Spiel 4: Puzzle. Teile auf das blasse Bild ziehen, sie rasten ein, wenn sie nah genug sind.
var PUZZLE_GRIDS = [[2, 2], [3, 2], [3, 3]];
var PUZZLE_NAMES = { firetruck: 'Feuerwehrauto', police: 'Polizeiauto', heli: 'Hubschrauber', ladder: 'Drehleiter' };

class PuzzleScene extends Phaser.Scene {
  constructor() { super('Puzzle'); }

  create() {
    skyBackground(this, false);
    backButton(this);
    this.bx = 90; this.by = 170; // Brett oben links (600 x 400)
    var g = this.add.graphics().setDepth(1);
    g.fillStyle(0xffffff, 0.9).fillRoundedRect(this.bx - 16, this.by - 16, 632, 432, 22);
    this.ghost = this.add.image(this.bx, this.by, 'pz_firetruck').setOrigin(0, 0).setAlpha(0.25).setDepth(2);
    this.pieces = [];
    this.level = Progress.get('puzzleLevel', 0);
    this.picIndex = Progress.get('puzzlePic', 0);
    var scene = this;
    this.input.on('dragstart', function (p, obj) { obj.setDepth(6); obj.setScale(1.06); Sound.tap(); });
    this.input.on('drag', function (p, obj, dx, dy) { obj.x = dx; obj.y = dy; });
    this.input.on('dragend', function (p, obj) { scene.drop(obj); });
    this.newRound();
  }

  newRound() {
    this.pieces.forEach(function (p) { p.destroy(); });
    this.pieces = [];
    var key = PUZZLE_KEYS[this.picIndex % PUZZLE_KEYS.length];
    var tex = 'pz_' + key;
    this.key = key;
    this.ghost.setTexture(tex);
    var grid = PUZZLE_GRIDS[Math.min(this.level, PUZZLE_GRIDS.length - 1)];
    var cols = grid[0], rows = grid[1], pw = 600 / cols, ph = 400 / rows;
    var t = this.textures.get(tex);
    var scene = this;
    var slots = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) slots.push([c, r]);
    var spots = shuffle(slots.map(function (s, i) { return i; }));
    slots.forEach(function (s, i) {
      var name = 'p' + cols + 'x' + rows + '_' + s[0] + '_' + s[1];
      if (!t.has(name)) t.add(name, 0, s[0] * pw, s[1] * ph, pw, ph);
      var img = scene.add.image(0, 0, tex, name);
      img.goal = { x: scene.bx + s[0] * pw + pw / 2, y: scene.by + s[1] * ph + ph / 2 };
      // Start: Ablage rechts, verteilt
      var k = spots[i];
      var col = k % 2, row = Math.floor(k / 2);
      var n = slots.length;
      img.x = 870 + col * 230 + Phaser.Math.Between(-20, 20);
      img.y = 150 + (row + 0.5) * (520 / Math.ceil(n / 2)) + Phaser.Math.Between(-10, 10);
      img.setAngle(Phaser.Math.Between(-6, 6));
      img.setInteractive({ draggable: true, useHandCursor: true });
      img.placed = false;
      img.setDepth(5);
      scene.pieces.push(img);
    });
    Voice.say('Puzzle: ' + PUZZLE_NAMES[key] + '. Schieb die Teile an die richtige Stelle!');
  }

  drop(obj) {
    obj.setScale(1).setDepth(5);
    if (Phaser.Math.Distance.Between(obj.x, obj.y, obj.goal.x, obj.goal.y) < 70) {
      obj.x = obj.goal.x; obj.y = obj.goal.y; obj.setAngle(0);
      obj.placed = true;
      obj.disableInteractive();
      obj.setDepth(3);
      Sound.pop();
      this.tweens.add({ targets: obj, scale: { from: 1.08, to: 1 }, duration: 200 });
      if (this.pieces.every(function (p) { return p.placed; })) {
        var scene = this;
        var wins = Progress.get('puzzleWins', 0) + 1;
        Progress.set('puzzleWins', wins);
        if (this.level < PUZZLE_GRIDS.length - 1) { this.level++; Progress.set('puzzleLevel', this.level); }
        this.picIndex++; Progress.set('puzzlePic', this.picIndex);
        this.time.delayedCall(400, function () {
          celebrate(scene, 'Geschafft! Das ist ' + (scene.key === 'heli' ? 'der ' : scene.key === 'ladder' ? 'die ' : 'das ') + PUZZLE_NAMES[scene.key] + '!', function () { scene.newRound(); });
        });
      }
    }
  }
}
