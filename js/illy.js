// Bilder für die Geschichte „Illy, die Echse“: Echse Illy, Maus, bunter Fisch, Apfel, Banane,
// Picknickdecke und der Hintergrund „Flussufer“. Gleicher Aufbau wie mittelalter.js.

(function () {
  // ---------- Illy, die Echse (300 × 190, schaut nach rechts, Füße bei y≈184) ----------
  var echse = '<defs>' +
    '<radialGradient id="ie_k" cx="0.45" cy="0.3" r="0.8"><stop offset="0" stop-color="#8bd36f"/><stop offset="1" stop-color="#4caf50"/></radialGradient>' +
    '<linearGradient id="ie_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f3b8"/><stop offset="1" stop-color="#c5e1a5"/></linearGradient></defs>';
  echse += '<ellipse cx="150" cy="184" rx="108" ry="6" fill="#000" opacity="0.16"/>';
  // Schwanz mit roten Stacheln (hinter dem Körper)
  echse += '<path d="M92 120 Q50 130 30 158 Q18 172 6 160 Q-2 148 14 144 Q34 132 56 104 Q76 84 96 92 Z" fill="url(#ie_k)"/>';
  echse += '<path d="M30 158 Q18 172 6 160" fill="none" stroke="#388e3c" stroke-width="3" stroke-linecap="round"/>';
  [[84, 96, -30], [66, 108, -42], [48, 124, -58], [32, 142, -72]].forEach(function (s) {
    echse += '<path d="M-7 0 L0 -20 L7 0 Z" transform="translate(' + s[0] + ' ' + s[1] + ') rotate(' + s[2] + ')" fill="#e53935"/>';
  });
  // hintere Beine
  echse += '<path d="M78 138 q-6 24 -2 40 q0 6 8 6 h22 q8 0 8 -7 q-2 -8 -10 -8 l4 -30 Z" fill="#43a047"/>';
  echse += '<path d="M168 138 q-4 24 0 40 q0 6 8 6 h22 q8 0 8 -7 q-2 -8 -10 -8 l2 -30 Z" fill="#43a047"/>';
  echse += '<path d="M82 182 v-5 M92 182 v-5 M102 182 v-5 M172 182 v-5 M182 182 v-5 M192 182 v-5" stroke="#2e7d32" stroke-width="2.5" stroke-linecap="round"/>';
  // Körper und Bauch
  echse += '<ellipse cx="146" cy="116" rx="82" ry="50" fill="url(#ie_k)"/>';
  echse += '<path d="M78 130 Q146 176 214 130 Q214 156 146 164 Q78 156 78 130 Z" fill="url(#ie_b)"/>';
  echse += '<path d="M96 146 Q146 162 196 146 M104 156 Q146 168 188 156" stroke="#aed581" stroke-width="2" fill="none"/>';
  // rote Schuppen auf dem Rücken
  [[100, 92], [120, 84], [142, 80], [164, 82], [186, 90], [112, 106], [134, 98], [156, 98], [178, 104], [124, 118], [148, 114], [170, 120]].forEach(function (p, i) {
    echse += '<path d="M' + (p[0] - 9) + ' ' + p[1] + ' q9 -12 18 0 q-9 8 -18 0 Z" fill="' + (i % 2 ? '#e53935' : '#ef5350') + '" stroke="#b71c1c" stroke-width="1.2"/>';
  });
  // Rückenstacheln
  [[100, 72], [122, 64], [144, 60], [166, 62], [188, 70]].forEach(function (s, i) {
    echse += '<path d="M-9 0 L0 -' + (22 + (i % 2) * 4) + ' L9 0 Z" transform="translate(' + s[0] + ' ' + s[1] + ') rotate(' + (i - 2) * 6 + ')" fill="#e53935" stroke="#b71c1c" stroke-width="1.5" stroke-linejoin="round"/>';
  });
  // vordere Beine
  echse += '<path d="M120 142 q-6 20 -2 36 q0 6 8 6 h22 q8 0 8 -7 q-2 -8 -10 -8 l2 -28 Z" fill="#4caf50"/>';
  echse += '<path d="M200 138 q-6 22 -2 38 q0 6 8 6 h22 q8 0 8 -7 q-2 -8 -10 -8 l2 -30 Z" fill="#4caf50"/>';
  echse += '<path d="M126 182 v-5 M136 182 v-5 M146 182 v-5 M206 182 v-5 M216 182 v-5 M226 182 v-5" stroke="#2e7d32" stroke-width="2.5" stroke-linecap="round"/>';
  // Kopf
  echse += '<path d="M196 70 Q210 38 246 40 Q286 42 296 84 Q300 118 270 128 Q230 138 204 120 Q188 104 196 70 Z" fill="url(#ie_k)"/>';
  echse += '<path d="M202 62 Q214 46 236 44" stroke="#a5d68c" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>';
  // kleine Stacheln auf dem Kopf
  [[214, 48, -18], [232, 40, 0], [250, 40, 12]].forEach(function (s) {
    echse += '<path d="M-6 0 L0 -15 L6 0 Z" transform="translate(' + s[0] + ' ' + s[1] + ') rotate(' + s[2] + ')" fill="#e53935" stroke="#b71c1c" stroke-width="1.2" stroke-linejoin="round"/>';
  });
  // breites Grinsen
  echse += '<path d="M212 102 Q250 142 292 98 Q276 112 252 114 Q228 114 212 102 Z" fill="#7f1d1d"/>';
  echse += '<path d="M222 108 Q250 130 282 104" fill="none" stroke="#2e7d32" stroke-width="4.5" stroke-linecap="round"/>';
  echse += '<path d="M236 114 l5 10 l5 -9 Z M258 115 l5 9 l4 -10 Z" fill="#fff"/>';
  echse += '<path d="M232 118 Q250 128 270 116 Q252 132 232 118 Z" fill="#ef9a9a"/>';
  echse += '<circle cx="284" cy="86" r="2.6" fill="#2e7d32"/><circle cx="276" cy="84" r="2.4" fill="#2e7d32"/>';
  echse += '<circle cx="224" cy="96" r="9" fill="#ff8a80" opacity="0.55"/>';
  // Augen
  echse += '<circle cx="226" cy="68" r="13" fill="#fff" stroke="#2e7d32" stroke-width="2.5"/><circle cx="251" cy="64" r="12" fill="#fff" stroke="#2e7d32" stroke-width="2.5"/>';
  echse += '<circle cx="230" cy="69" r="6.5" fill="#263238"/><circle cx="255" cy="65" r="6" fill="#263238"/>';
  echse += '<circle cx="232" cy="66.5" r="2.2" fill="#fff"/><circle cx="257" cy="62.5" r="2" fill="#fff"/>';
  ART.echse = svgBild(300, 190, echse);

  // ---------- Maus (160 × 130, schaut nach rechts, Füße bei y≈124) ----------
  var maus = '<ellipse cx="80" cy="124" rx="56" ry="5" fill="#000" opacity="0.16"/>';
  maus += '<path d="M34 100 Q8 96 10 72 Q12 54 30 56 Q16 62 20 76 Q24 90 40 90 Z" fill="none"/>';
  maus += '<path d="M40 98 Q10 100 8 76 Q6 56 24 50" fill="none" stroke="#f48fb1" stroke-width="6" stroke-linecap="round"/>';
  maus += '<ellipse cx="82" cy="86" rx="50" ry="34" fill="#9e9e9e"/><ellipse cx="86" cy="98" rx="34" ry="22" fill="#e0e0e0"/>';
  maus += '<ellipse cx="62" cy="116" rx="14" ry="8" fill="#f48fb1"/><ellipse cx="98" cy="116" rx="14" ry="8" fill="#f48fb1"/>';
  maus += '<path d="M104 60 Q124 34 148 62 Q150 90 124 100 Q100 98 98 80 Z" fill="#9e9e9e"/>';
  maus += '<circle cx="104" cy="40" r="22" fill="#9e9e9e"/><circle cx="104" cy="40" r="14" fill="#f8bbd0"/>';
  maus += '<circle cx="132" cy="38" r="20" fill="#9e9e9e"/><circle cx="132" cy="38" r="12" fill="#f8bbd0"/>';
  maus += '<path d="M112 62 Q134 54 154 76 Q156 92 138 98 Q116 100 108 84 Z" fill="#bdbdbd"/>';
  maus += '<circle cx="154" cy="78" r="6" fill="#ec407a"/><circle cx="152" cy="76" r="1.8" fill="#fff"/>';
  maus += '<path d="M148 84 q-14 -2 -24 6 M148 88 q-12 4 -22 14 M150 80 q-14 -10 -26 -8" stroke="#616161" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.8"/>';
  maus += '<path d="M130 92 Q142 100 152 88" fill="none" stroke="#616161" stroke-width="2.4" stroke-linecap="round"/>';
  maus += '<circle cx="128" cy="68" r="7" fill="#fff"/><circle cx="130" cy="69" r="4" fill="#263238"/><circle cx="131.5" cy="67.5" r="1.4" fill="#fff"/>';
  maus += '<circle cx="116" cy="82" r="6" fill="#f8bbd0" opacity="0.8"/>';
  ART.maus = svgBild(160, 130, maus);

  // ---------- bunt gestreifter Fisch (220 × 140, schaut nach links) ----------
  var fisch = '<defs><clipPath id="fi_c"><ellipse cx="112" cy="70" rx="74" ry="48"/></clipPath>' +
    '<radialGradient id="fi_g" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff59d"/><stop offset="1" stop-color="#ffd54f"/></radialGradient></defs>';
  fisch += '<path d="M176 70 L216 30 Q210 70 216 110 Z" fill="#26a69a" stroke="#00796b" stroke-width="3" stroke-linejoin="round"/>';
  fisch += '<path d="M112 26 Q130 4 152 28 Z" fill="#ff7043" stroke="#d84315" stroke-width="3" stroke-linejoin="round"/>';
  fisch += '<path d="M112 114 Q128 136 148 112 Z" fill="#ff7043" stroke="#d84315" stroke-width="3" stroke-linejoin="round"/>';
  fisch += '<ellipse cx="112" cy="70" rx="74" ry="48" fill="url(#fi_g)"/>';
  fisch += '<g clip-path="url(#fi_c)">' +
    '<rect x="62" y="10" width="16" height="120" fill="#29b6f6"/><rect x="94" y="10" width="16" height="120" fill="#ec407a"/>' +
    '<rect x="126" y="10" width="16" height="120" fill="#29b6f6"/><rect x="158" y="10" width="16" height="120" fill="#ec407a"/>' +
    '<ellipse cx="100" cy="42" rx="60" ry="14" fill="#fff" opacity="0.28"/></g>';
  fisch += '<ellipse cx="112" cy="70" rx="74" ry="48" fill="none" stroke="#f9a825" stroke-width="3"/>';
  fisch += '<path d="M86 84 Q104 102 120 84 Q104 96 86 84 Z" fill="#fff" opacity="0.0"/>';
  fisch += '<path d="M60 78 Q50 90 60 98 Q70 90 60 78 Z" fill="#ff7043"/>';
  fisch += '<path d="M44 84 Q52 94 66 90" fill="none" stroke="#d84315" stroke-width="4" stroke-linecap="round"/>';
  fisch += '<circle cx="54" cy="58" r="14" fill="#fff" stroke="#f9a825" stroke-width="3"/><circle cx="51" cy="59" r="7.5" fill="#263238"/><circle cx="48.5" cy="56.5" r="2.6" fill="#fff"/>';
  fisch += '<circle cx="76" cy="84" r="6" fill="#ff8a80" opacity="0.6"/>';
  fisch += '<circle cx="22" cy="40" r="5" fill="#fff" opacity="0.8" stroke="#81d4fa" stroke-width="2"/><circle cx="12" cy="24" r="3.5" fill="#fff" opacity="0.8" stroke="#81d4fa" stroke-width="2"/>';
  ART.fisch = svgBild(220, 140, fisch);

  // ---------- Apfel (100 × 110) ----------
  var apfel = '<ellipse cx="50" cy="104" rx="30" ry="5" fill="#000" opacity="0.15"/>';
  apfel += '<path d="M50 30 Q30 14 14 34 Q2 56 14 80 Q28 104 50 98 Q72 104 86 80 Q98 56 86 34 Q70 14 50 30 Z" fill="#e53935" stroke="#b71c1c" stroke-width="3" stroke-linejoin="round"/>';
  apfel += '<path d="M22 40 Q18 56 24 70" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.45"/>';
  apfel += '<path d="M50 30 Q52 18 58 8" fill="none" stroke="#5d4037" stroke-width="5" stroke-linecap="round"/>';
  apfel += '<path d="M58 16 Q74 2 90 12 Q76 26 58 16 Z" fill="#7cb342" stroke="#558b2f" stroke-width="2.5" stroke-linejoin="round"/>';
  ART.apfel = svgBild(100, 110, apfel);

  // ---------- Banane (170 × 120) ----------
  var banane = '<ellipse cx="86" cy="112" rx="56" ry="5" fill="#000" opacity="0.15"/>';
  banane += '<path d="M20 30 Q30 96 100 102 Q142 100 156 62 Q132 82 100 82 Q56 80 38 22 Z" fill="#ffe135" stroke="#f9a825" stroke-width="3.5" stroke-linejoin="round"/>';
  banane += '<path d="M44 44 Q60 76 100 86" fill="none" stroke="#fff59d" stroke-width="5" stroke-linecap="round" opacity="0.8"/>';
  banane += '<path d="M20 30 Q24 14 36 12 Q42 14 38 22 Z" fill="#8d6e63" stroke="#5d4037" stroke-width="2.5" stroke-linejoin="round"/>';
  banane += '<path d="M150 70 Q158 66 156 62 Q152 60 146 66 Z" fill="#5d4037"/>';
  ART.banane = svgBild(170, 120, banane);

  // ---------- Picknickdecke (440 × 120, rot-weiß kariert, leicht von oben) ----------
  var decke = '<defs><clipPath id="de_c"><path d="M60 14 L380 14 L432 104 L8 104 Z"/></clipPath></defs>';
  decke += '<ellipse cx="220" cy="108" rx="214" ry="8" fill="#000" opacity="0.14"/>';
  decke += '<path d="M60 14 L380 14 L432 104 L8 104 Z" fill="#fff"/>';
  decke += '<g clip-path="url(#de_c)" fill="#e53935" opacity="0.85">';
  for (var i = 0; i < 12; i++) decke += '<rect x="' + (i * 40 - 10) + '" y="0" width="20" height="120"/>';
  for (var j = 0; j < 6; j++) decke += '<rect x="0" y="' + (14 + j * 18) + '" width="440" height="9"/>';
  decke += '</g>';
  decke += '<path d="M60 14 L380 14 L432 104 L8 104 Z" fill="none" stroke="#b71c1c" stroke-width="4" stroke-linejoin="round"/>';
  ART.decke_picknick = svgBild(440, 120, decke);

  // ---------- Hintergrund: Flussufer (1280 × 720) ----------
  var f = '<defs><linearGradient id="fl_h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ec3ee"/><stop offset="1" stop-color="#e6f5fd"/></linearGradient>' +
    '<linearGradient id="fl_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec6f2"/><stop offset="1" stop-color="#2e9bd6"/></linearGradient>' +
    '<linearGradient id="fl_g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d66f"/><stop offset="1" stop-color="#7cb342"/></linearGradient></defs>';
  f += '<rect width="1280" height="720" fill="url(#fl_h)"/>';
  f += '<circle cx="1060" cy="100" r="46" fill="#fff59d"/><circle cx="1060" cy="100" r="66" fill="#fff59d" opacity="0.3"/>';
  f += '<g fill="#fff" opacity="0.92"><ellipse cx="240" cy="96" rx="76" ry="22"/><ellipse cx="292" cy="80" rx="46" ry="26"/><ellipse cx="720" cy="64" rx="64" ry="18"/><ellipse cx="764" cy="54" rx="38" ry="20"/></g>';
  // ferne Hügel
  f += '<path d="M0 300 Q160 200 330 270 Q500 190 680 262 Q860 190 1040 258 Q1180 210 1280 270 L1280 340 L0 340 Z" fill="#9ccc85"/>';
  f += '<path d="M0 330 Q220 270 420 322 Q640 262 860 320 Q1060 280 1280 326 L1280 380 L0 380 Z" fill="#8bc34a"/>';
  // Apfelbäume am anderen Ufer
  [[150, 350, 1], [420, 360, 0.8], [1080, 352, 1], [850, 366, 0.7]].forEach(function (b) {
    var x = b[0], y = b[1], s = b[2];
    f += '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-9" y="-52" width="18" height="56" rx="5" fill="#795548"/>' +
      '<circle cx="-30" cy="-72" r="38" fill="#43a047"/><circle cx="28" cy="-70" r="40" fill="#4caf50"/><circle cx="0" cy="-100" r="42" fill="#66bb6a"/>' +
      '<circle cx="-24" cy="-76" r="7" fill="#e53935"/><circle cx="20" cy="-88" r="7" fill="#e53935"/><circle cx="34" cy="-62" r="7" fill="#e53935"/><circle cx="-6" cy="-108" r="7" fill="#e53935"/><circle cx="-40" cy="-58" r="7" fill="#e53935"/></g>';
  });
  // Fluss
  f += '<path d="M0 392 Q300 372 640 388 Q980 404 1280 380 L1280 520 Q980 548 640 532 Q300 516 0 536 Z" fill="url(#fl_w)"/>';
  f += '<path d="M0 392 Q300 372 640 388 Q980 404 1280 380" fill="none" stroke="#fff" stroke-width="4" opacity="0.5"/>';
  [[120, 430, 80], [360, 462, 100], [610, 440, 70], [860, 478, 110], [1100, 446, 90], [240, 500, 70], [760, 506, 80], [1010, 512, 60]].forEach(function (w) {
    f += '<path d="M' + w[0] + ' ' + w[1] + ' q' + (w[2] / 4) + ' -8 ' + (w[2] / 2) + ' 0 t' + (w[2] / 2) + ' 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/>';
  });
  f += '<ellipse cx="520" cy="470" rx="60" ry="9" fill="#fff" opacity="0.22"/><ellipse cx="930" cy="448" rx="46" ry="7" fill="#fff" opacity="0.22"/>';
  // Seerosenblätter
  [[300, 444], [700, 492], [1160, 420]].forEach(function (p) {
    f += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="30" ry="9" fill="#66bb6a" stroke="#388e3c" stroke-width="2"/><circle cx="' + (p[0] + 6) + '" cy="' + (p[1] - 6) + '" r="6" fill="#f48fb1"/>';
  });
  // Ufer und Wiese vorn
  f += '<path d="M0 520 Q300 500 640 516 Q980 532 1280 512 L1280 720 L0 720 Z" fill="url(#fl_g)"/>';
  f += '<path d="M0 518 Q300 498 640 514 Q980 530 1280 510" fill="none" stroke="#c8a96a" stroke-width="8" stroke-linecap="round" opacity="0.8"/>';
  f += '<path d="M0 600 Q320 580 640 596 Q960 612 1280 592 L1280 720 L0 720 Z" fill="#8bc34a" opacity="0.8"/>';
  // Schilf links und rechts
  [[30, 540], [64, 548], [1230, 530], [1198, 542], [1262, 548]].forEach(function (r, i) {
    f += '<path d="M' + r[0] + ' ' + (r[1] + 30) + ' Q' + (r[0] + (i % 2 ? 8 : -8)) + ' ' + (r[1] - 40) + ' ' + (r[0] + (i % 2 ? 4 : -4)) + ' ' + (r[1] - 90) + '" fill="none" stroke="#558b2f" stroke-width="6" stroke-linecap="round"/>';
    f += '<ellipse cx="' + (r[0] + (i % 2 ? 4 : -4)) + '" cy="' + (r[1] - 96) + '" rx="7" ry="20" fill="#6d4c41"/>';
  });
  // Blumen und Grashalme
  for (var b = 0; b < 46; b++) {
    var bx = (b * 197 + 40) % 1240 + 20, by = 560 + (b * 71) % 150;
    if (b % 3 === 0) f += '<circle cx="' + bx + '" cy="' + by + '" r="7" fill="' + ['#fff', '#ffeb3b', '#f48fb1', '#ffffff'][b % 4] + '"/><circle cx="' + bx + '" cy="' + by + '" r="2.6" fill="#ffb300"/>';
    else f += '<path d="M' + bx + ' ' + by + ' l-4 -12 M' + bx + ' ' + by + ' l0 -14 M' + bx + ' ' + by + ' l5 -12" stroke="#558b2f" stroke-width="2.5" stroke-linecap="round" fill="none"/>';
  }
  ART.hg_fluss = svgBild(1280, 720, f);

  Object.assign(ART_SIZES, {
    echse: [600, 380], maus: [320, 260], fisch: [440, 280], apfel: [200, 220], banane: [340, 240],
    decke_picknick: [880, 240], hg_fluss: [1280, 720]
  });
})();

// Hintergrund für die Geschichte
HINTERGRUENDE.fluss = function (s) { return s.add.image(W / 2, H / 2, 'hg_fluss').setDisplaySize(W, H); };

// Blinzeln, Geräusch und Blickrichtung der neuen Figuren
Object.assign(G_AUGEN, {
  echse: { w: 300, h: 190, haut: 0x6cc05a, augen: [[226, 68, 13], [251, 64, 12]] },
  maus: { w: 160, h: 130, haut: 0xbdbdbd, augen: [[128, 68, 7]] },
  fisch: { w: 220, h: 140, haut: 0xffd54f, augen: [[54, 58, 14]] }
});
Object.assign(G_TIERTON, { maus: 'pop', fisch: 'platsch', echse: 'plopp' });
Object.assign(G_BLICK, { echse: 'rechts', maus: 'rechts', fisch: 'links' });
