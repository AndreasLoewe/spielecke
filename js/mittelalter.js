// Bilder für Geschichten im Mittelalter: zwei Jungen, Hund mit Narben, Feuerstelle,
// Hintergründe „Dorf im Tal“ und „Waldlichtung“. Hintergründe sind große SVG-Bilder (hg_…).

(function () {
  // ---------- Junge (140 × 240, Füße bei y≈236, schaut nach vorn) ----------
  function junge(o) {
    var h = '';
    h += '<defs><linearGradient id="tu" x1="0" x2="1"><stop offset="0" stop-color="' + o.tunika + '"/><stop offset="0.75" stop-color="' + o.tunika + '"/><stop offset="1" stop-color="' + o.tunikaDunkel + '"/></linearGradient>' +
      '<radialGradient id="ha" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#ffe0bd"/><stop offset="1" stop-color="#f4b98a"/></radialGradient></defs>';
    h += '<ellipse cx="70" cy="234" rx="42" ry="6" fill="#000" opacity="0.18"/>';
    if (o.umhang) h += '<path d="M36 98 Q70 86 104 98 L116 196 Q70 206 24 196 Z" fill="' + o.umhang + '"/><path d="M30 190 Q70 200 110 190" stroke="#000" stroke-opacity="0.15" stroke-width="3" fill="none"/>';
    // Beine und Stiefel
    h += '<rect x="48" y="168" width="17" height="50" rx="5" fill="' + o.hose + '"/><rect x="75" y="168" width="17" height="50" rx="5" fill="' + o.hose + '"/>' +
      '<rect x="59" y="170" width="5" height="46" fill="#000" opacity="0.12"/><rect x="86" y="170" width="5" height="46" fill="#000" opacity="0.12"/>';
    [[44, 0], [74, 1]].forEach(function (b) {
      var x = b[0];
      h += '<path d="M' + x + ' 206 h24 v22 q0 8 -8 8 h-' + (b[1] ? 16 : 24) + ' q-' + (b[1] ? 0 : 6) + ' 0 -6 -6 Z" fill="#6d4c41"/>';
      h += '<path d="M' + (x + (b[1] ? 0 : -6)) + ' 232 q' + (b[1] ? 18 : 12) + ' 4 ' + (b[1] ? 30 : 30) + ' 0" stroke="#3e2723" stroke-width="3" fill="none"/>';
      h += '<rect x="' + (x - 1) + '" y="204" width="26" height="7" rx="3" fill="#8d6e63"/>';
      h += '<path d="M' + (x + 6) + ' 214 l12 6 M' + (x + 18) + ' 214 l-12 6" stroke="#d7ccc8" stroke-width="1.5"/>';
    });
    // Arme hinter dem Körper
    h += '<g transform="rotate(14 40 102)"><rect x="30" y="98" width="18" height="58" rx="9" fill="' + o.tunikaDunkel + '"/><rect x="30" y="146" width="18" height="8" rx="3" fill="' + o.saum + '"/><circle cx="39" cy="162" r="9" fill="url(#ha)"/></g>';
    h += '<g transform="rotate(-14 100 102)"><rect x="92" y="98" width="18" height="58" rx="9" fill="' + o.tunikaDunkel + '"/><rect x="92" y="146" width="18" height="8" rx="3" fill="' + o.saum + '"/><circle cx="101" cy="162" r="9" fill="url(#ha)"/></g>';
    // Tunika mit Falten und Saum
    h += '<path d="M38 94 Q70 86 102 94 L110 180 Q70 190 30 180 Z" fill="url(#tu)"/>';
    h += '<path d="M33 170 Q70 180 107 170 L110 180 Q70 190 30 180 Z" fill="' + o.saum + '"/>';
    h += '<path d="M33 172 Q70 182 107 172" stroke="#fff" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>';
    h += '<path d="M52 158 l-4 18 M70 160 v20 M88 158 l4 18" stroke="#000" stroke-opacity="0.13" stroke-width="2.5" fill="none"/>';
    // Ausschnitt mit Schnürung
    h += '<path d="M58 92 L70 118 L82 92 Z" fill="#efe3cf"/><path d="M62 100 L78 104 M64 106 L76 110 M66 112 L74 114" stroke="#6d4c41" stroke-width="1.6"/>';
    // Gürtel, Schnalle, Tasche
    h += '<path d="M33 142 Q70 150 107 142 L108 154 Q70 162 32 154 Z" fill="#5d4037"/>' +
      '<rect x="63" y="143" width="14" height="15" rx="2" fill="none" stroke="#fbc02d" stroke-width="3"/><rect x="69" y="147" width="3" height="8" fill="#fbc02d"/>' +
      '<path d="M86 154 h16 v12 q0 6 -8 6 q-8 0 -8 -6 Z" fill="#8d6e63" stroke="#4e342e" stroke-width="1.5"/><path d="M86 158 h16" stroke="#4e342e" stroke-width="1.5"/>';
    if (o.schwert) h += '<g transform="rotate(-18 40 154)"><rect x="37" y="150" width="7" height="54" rx="2" fill="#c8a165" stroke="#8d6e63" stroke-width="1.5"/><rect x="29" y="148" width="23" height="6" rx="2" fill="#8d6e63"/><rect x="38" y="134" width="5" height="15" fill="#6d4c41"/><circle cx="40.5" cy="133" r="4" fill="#8d6e63"/></g>';
    if (o.umhang) h += '<circle cx="46" cy="98" r="6" fill="#bdbdbd" stroke="#757575" stroke-width="2"/><circle cx="94" cy="98" r="6" fill="#bdbdbd" stroke="#757575" stroke-width="2"/>';
    // Hals, Ohren, Kopf
    h += '<rect x="62" y="82" width="16" height="14" fill="#f1b07f"/>';
    h += '<circle cx="41" cy="66" r="8" fill="#f4b98a"/><circle cx="99" cy="66" r="8" fill="#f4b98a"/><circle cx="41" cy="66" r="3.5" fill="#e09a6a"/><circle cx="99" cy="66" r="3.5" fill="#e09a6a"/>';
    h += '<ellipse cx="70" cy="62" rx="30" ry="32" fill="url(#ha)"/>';
    // Augen (Lidpunkte stehen in G_AUGEN)
    [57, 83].forEach(function (x) {
      h += '<ellipse cx="' + x + '" cy="64" rx="6.5" ry="7.2" fill="#fff"/><circle cx="' + (x + 0.5) + '" cy="65" r="4.4" fill="' + o.augen + '"/><circle cx="' + (x + 0.5) + '" cy="65" r="2.2" fill="#1b1b1b"/><circle cx="' + (x + 2) + '" cy="63" r="1.3" fill="#fff"/>';
    });
    h += '<path d="M49 53 q8 -5 15 0 M76 53 q8 -5 15 0" stroke="' + o.brauen + '" stroke-width="3.2" stroke-linecap="round" fill="none"/>';
    h += '<path d="M70 68 q-4 9 1 10" stroke="#d48a5a" stroke-width="2.4" stroke-linecap="round" fill="none"/>';
    h += '<circle cx="50" cy="76" r="5.5" fill="#f48fb1" opacity="0.45"/><circle cx="90" cy="76" r="5.5" fill="#f48fb1" opacity="0.45"/>';
    if (o.sommersprossen) h += '<g fill="#b9774a"><circle cx="49" cy="72" r="1.1"/><circle cx="53" cy="75" r="1.1"/><circle cx="47" cy="77" r="1.1"/><circle cx="91" cy="72" r="1.1"/><circle cx="87" cy="75" r="1.1"/><circle cx="93" cy="77" r="1.1"/></g>';
    h += '<path d="M60 83 Q70 ' + (o.grinsen ? 93 : 90) + ' 80 83" stroke="#8d4a3a" stroke-width="3" stroke-linecap="round" fill="' + (o.grinsen ? '#fff' : 'none') + '"/>';
    // Haare
    h += o.haare;
    return svgBild(140, 240, h);
  }

  ART.junge_blond = junge({
    tunika: '#5f9b3a', tunikaDunkel: '#447a26', saum: '#c79a3b', hose: '#7b5e45', augen: '#3f8fd8', brauen: '#d9a63a', sommersprossen: true,
    haare: '<path d="M38 60 Q34 24 70 24 Q106 24 102 60 L97 46 L92 56 L86 42 L78 52 L70 40 L62 52 L54 42 L48 56 L43 46 Z" fill="#f6cf52"/>' +
      '<path d="M44 44 Q58 26 82 28 Q70 32 62 42 Q54 34 44 44 Z" fill="#fff2a8" opacity="0.8"/>' +
      '<path d="M50 34 q6 -6 14 -6 M74 30 q10 0 16 8 M56 44 q2 -8 8 -12" stroke="#d9a63a" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M38 60 Q36 66 40 72 M102 60 Q104 66 100 72" stroke="#f6cf52" stroke-width="5" stroke-linecap="round" fill="none"/>'
  });
  ART.junge_schwarz = junge({
    tunika: '#a63a32', tunikaDunkel: '#7f2a24', saum: '#5d4037', hose: '#4e4036', augen: '#6d4c2f', brauen: '#1c1c1c', umhang: '#6b5440', schwert: true, grinsen: true,
    haare: '<path d="M37 64 Q32 40 44 32 L40 18 L54 26 L57 12 L68 24 L77 10 L83 24 L96 16 L95 32 Q108 42 103 64 L97 50 L90 58 L84 44 L74 54 L66 42 L58 54 L50 44 L44 56 Z" fill="#23262b"/>' +
      '<path d="M50 30 Q64 20 80 22 Q66 26 58 36 Z M84 28 q8 2 10 10" fill="#4a5058" stroke="#4a5058" stroke-width="2"/>' +
      '<path d="M37 64 q-2 6 2 12 M103 64 q2 6 -2 12" stroke="#23262b" stroke-width="5" stroke-linecap="round" fill="none"/>'
  });

  // ---------- Hund mit Narben (220 × 170, schaut nach links) ----------
  var fell = '#8a6e5a', fellDunkel = '#6b5444', fellHell = '#c9ad8e', narbe = '#f1d3c2';
  function naht(d) { return '<path d="' + d + '" stroke="' + narbe + '" stroke-width="3.2" stroke-linecap="round" fill="none"/>'; }
  ART.hund_narben = svgBild(220, 170,
    '<ellipse cx="112" cy="162" rx="84" ry="7" fill="#000" opacity="0.18"/>' +
    // Schwanz
    '<path d="M176 90 Q204 78 206 46" stroke="' + fellDunkel + '" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M204 56 Q207 48 206 44" stroke="' + fellHell + '" stroke-width="9" stroke-linecap="round" fill="none"/>' +
    // hintere Beine (hinten = dunkler)
    '<rect x="152" y="104" width="17" height="50" rx="7" fill="' + fellDunkel + '"/><rect x="96" y="108" width="16" height="46" rx="7" fill="' + fellDunkel + '"/>' +
    // Körper
    '<ellipse cx="124" cy="94" rx="64" ry="34" fill="' + fell + '"/>' +
    '<ellipse cx="120" cy="112" rx="44" ry="15" fill="' + fellHell + '"/>' +
    '<path d="M86 70 q6 -6 12 0 q6 -6 12 0 q6 -6 12 0 q6 -6 12 0 q6 -6 12 0" stroke="' + fellDunkel + '" stroke-width="2.5" fill="none" opacity="0.6"/>' +
    '<path d="M164 80 l8 -4 M168 92 l9 -2 M160 104 l8 2" stroke="' + fellDunkel + '" stroke-width="2.5" stroke-linecap="round"/>' +
    // vordere Beine
    '<rect x="166" y="104" width="17" height="52" rx="7" fill="' + fell + '"/><rect x="78" y="104" width="17" height="52" rx="7" fill="' + fell + '"/><rect x="58" y="96" width="17" height="60" rx="7" fill="' + fell + '"/>' +
    '<ellipse cx="66" cy="156" rx="12" ry="6" fill="' + fellDunkel + '"/><ellipse cx="86" cy="156" rx="12" ry="6" fill="' + fellDunkel + '"/><ellipse cx="175" cy="156" rx="12" ry="6" fill="' + fellDunkel + '"/><ellipse cx="160" cy="155" rx="11" ry="5" fill="#4e3b2f"/>' +
    '<path d="M60 152 v5 M66 152 v6 M72 152 v5" stroke="#3e2d22" stroke-width="1.5"/>' +
    // Hals und Kopf
    '<path d="M54 60 Q70 50 92 68 L96 100 Q70 104 58 92 Z" fill="' + fell + '"/>' +
    '<circle cx="56" cy="60" r="31" fill="' + fell + '"/>' +
    '<path d="M40 40 q8 -8 18 -6" stroke="' + fellDunkel + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="30" cy="77" rx="25" ry="16" fill="' + fellHell + '"/>' +
    '<ellipse cx="11" cy="71" rx="9" ry="7" fill="#1e1e1e"/><ellipse cx="9" cy="68" rx="3" ry="2" fill="#777"/>' +
    '<path d="M10 80 Q24 92 40 84" stroke="#3e2d22" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M24 88 q4 10 10 2" fill="#e57373" stroke="#c75050" stroke-width="1.2"/>' +
    '<g fill="#3e2d22"><circle cx="22" cy="80" r="1.2"/><circle cx="27" cy="82" r="1.2"/><circle cx="25" cy="77" r="1.2"/></g>' +
    // Ohr mit Kerbe
    '<path d="M62 34 Q90 26 88 64 L80 58 L76 64 Q70 50 62 34 Z" fill="#5a4334"/>' +
    // Auge
    '<ellipse cx="46" cy="56" rx="6" ry="6.5" fill="#fff"/><circle cx="45" cy="57" r="4.3" fill="#7a4a1e"/><circle cx="45" cy="57" r="2.2" fill="#111"/><circle cx="46.5" cy="55" r="1.2" fill="#fff"/>' +
    '<path d="M38 47 q8 -4 15 0" stroke="#4e3b2f" stroke-width="3" stroke-linecap="round" fill="none"/>' +
    // Narben: über dem Auge, an der Flanke, am Vorderbein
    naht('M52 38 L64 62') + naht('M54 44 l6 -2 M57 50 l6 -2 M60 56 l6 -2') +
    naht('M112 74 Q128 86 150 88') + naht('M118 74 l-3 7 M128 80 l-2 7 M139 84 l-1 7') +
    naht('M64 118 L70 136') + naht('M63 124 l7 -1 M66 131 l7 -1') +
    // Halsband aus Leder mit Ring
    '<path d="M70 70 Q82 82 90 98" stroke="#7b3f1d" stroke-width="10" fill="none"/><path d="M70 70 Q82 82 90 98" stroke="#a65e2e" stroke-width="3" fill="none" stroke-dasharray="3 5"/>' +
    '<circle cx="84" cy="92" r="6" fill="none" stroke="#9e9e9e" stroke-width="3"/>');

  // ---------- Feuerstelle mit Steinkreis (200 × 150) ----------
  var steineHinten = '', steineVorn = '';
  for (var i = 0; i < 14; i++) {
    var w = i / 14 * Math.PI * 2, x = 100 + Math.cos(w) * 78, y = 120 + Math.sin(w) * 20, f = ['#9e9e9e', '#8d8d8d', '#b0aba5', '#7d7d7d'][i % 4];
    var st = '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (13 + i % 3 * 2) + '" ry="' + (9 + i % 2 * 2) + '" fill="' + f + '" stroke="#5f5f5f" stroke-width="1.5"/>' +
      '<ellipse cx="' + (x - 3).toFixed(1) + '" cy="' + (y - 3).toFixed(1) + '" rx="5" ry="2.5" fill="#fff" opacity="0.25"/>';
    if (Math.sin(w) < 0) steineHinten += st; else steineVorn += st;
  }
  ART.feuerstelle = svgBild(200, 150,
    '<defs><radialGradient id="gl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffb74d" stop-opacity="0.7"/><stop offset="1" stop-color="#ffb74d" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e53935"/><stop offset="0.6" stop-color="#ff7043"/><stop offset="1" stop-color="#ffab40"/></linearGradient></defs>' +
    '<ellipse cx="100" cy="118" rx="96" ry="30" fill="url(#gl)"/>' +
    '<ellipse cx="100" cy="122" rx="66" ry="14" fill="#4e4038"/><ellipse cx="100" cy="122" rx="48" ry="9" fill="#6d5a4e"/>' + steineHinten +
    '<g transform="rotate(-14 100 116)"><rect x="46" y="108" width="108" height="15" rx="7" fill="#7b5233"/><ellipse cx="152" cy="115.5" rx="5" ry="7.5" fill="#c49a6c" stroke="#7b5233" stroke-width="1.5"/></g>' +
    '<g transform="rotate(16 100 116)"><rect x="46" y="108" width="108" height="15" rx="7" fill="#8d6040"/><ellipse cx="48" cy="115.5" rx="5" ry="7.5" fill="#d4ab7c" stroke="#8d6040" stroke-width="1.5"/></g>' +
    '<path d="M100 22 Q126 56 132 86 Q136 114 100 118 Q64 114 68 86 Q70 66 84 52 Q86 70 92 72 Q88 46 100 22 Z" fill="url(#fl)"/>' +
    '<path d="M100 54 Q118 78 118 96 Q118 114 100 114 Q82 114 82 96 Q84 84 92 76 Q94 88 98 88 Q96 70 100 54 Z" fill="#ffca28"/>' +
    '<path d="M100 80 Q110 94 108 104 Q106 112 100 112 Q93 112 92 104 Q92 94 100 80 Z" fill="#fff59d"/>' +
    '<g fill="#ffd54f"><circle cx="78" cy="40" r="2.5"/><circle cx="124" cy="30" r="2"/><circle cx="114" cy="14" r="1.6"/><circle cx="86" cy="18" r="1.6"/></g>' +
    steineVorn);

  // ---------- Hintergrund: Dorf im Tal mit Fluss (1280 × 720) ----------
  function tanne(x, y, s, farbe) {
    return '<rect x="' + (x - 3 * s) + '" y="' + (y - 8 * s) + '" width="' + 6 * s + '" height="' + 10 * s + '" fill="#5d4037"/>' +
      '<path d="M' + x + ' ' + (y - 52 * s) + ' L' + (x + 16 * s) + ' ' + (y - 22 * s) + ' L' + (x + 9 * s) + ' ' + (y - 22 * s) + ' L' + (x + 20 * s) + ' ' + (y - 6 * s) + ' L' + (x - 20 * s) + ' ' + (y - 6 * s) + ' L' + (x - 9 * s) + ' ' + (y - 22 * s) + ' L' + (x - 16 * s) + ' ' + (y - 22 * s) + ' Z" fill="' + farbe + '"/>';
  }
  function laubbaum(x, y, s, farbe) {
    return '<rect x="' + (x - 4 * s) + '" y="' + (y - 22 * s) + '" width="' + 8 * s + '" height="' + 22 * s + '" fill="#6d4c41"/>' +
      '<circle cx="' + x + '" cy="' + (y - 34 * s) + '" r="' + 18 * s + '" fill="' + farbe + '"/><circle cx="' + (x - 12 * s) + '" cy="' + (y - 26 * s) + '" r="' + 12 * s + '" fill="' + farbe + '"/><circle cx="' + (x + 12 * s) + '" cy="' + (y - 26 * s) + '" r="' + 12 * s + '" fill="' + farbe + '"/>' +
      '<circle cx="' + (x - 5 * s) + '" cy="' + (y - 40 * s) + '" r="' + 7 * s + '" fill="#fff" opacity="0.15"/>';
  }
  // Fachwerkhaus; x = Mitte, y = Boden, s = Maßstab
  function haus(x, y, s, wand, dach) {
    var b = 70 * s, hW = 44 * s, hD = 40 * s, l = x - b / 2, o = y - hW;
    var t = '<rect x="' + l + '" y="' + o + '" width="' + b + '" height="' + hW + '" fill="' + wand + '" stroke="#4e342e" stroke-width="' + 2.5 * s + '"/>';
    t += '<path d="M' + l + ' ' + (o + hW / 2) + ' h' + b + ' M' + (l + b / 3) + ' ' + o + ' v' + hW + ' M' + (l + 2 * b / 3) + ' ' + o + ' v' + hW + ' M' + l + ' ' + o + ' l' + b / 3 + ' ' + hW / 2 + ' M' + (l + b) + ' ' + o + ' l-' + b / 3 + ' ' + hW / 2 + '" stroke="#4e342e" stroke-width="' + 2.5 * s + '"/>';
    t += '<rect x="' + (x - 7 * s) + '" y="' + (y - 22 * s) + '" width="' + 14 * s + '" height="' + 22 * s + '" rx="' + 6 * s + '" fill="#6d4c41"/>';
    t += '<rect x="' + (l + 6 * s) + '" y="' + (o + 6 * s) + '" width="' + 10 * s + '" height="' + 9 * s + '" fill="#ffe082" stroke="#4e342e" stroke-width="' + 1.5 * s + '"/><rect x="' + (l + b - 16 * s) + '" y="' + (o + 6 * s) + '" width="' + 10 * s + '" height="' + 9 * s + '" fill="#ffe082" stroke="#4e342e" stroke-width="' + 1.5 * s + '"/>';
    t += '<rect x="' + (x + 14 * s) + '" y="' + (o - hD + 4 * s) + '" width="' + 8 * s + '" height="' + 18 * s + '" fill="#9e9e9e" stroke="#616161" stroke-width="' + s + '"/>';
    t += '<path d="M' + (l - 8 * s) + ' ' + (o + 2 * s) + ' L' + x + ' ' + (o - hD) + ' L' + (l + b + 8 * s) + ' ' + (o + 2 * s) + ' Z" fill="' + dach + '" stroke="#7a5a2e" stroke-width="' + 1.5 * s + '"/>';
    for (var k = 1; k < 4; k++) t += '<path d="M' + (l - 8 * s + k * 7 * s) + ' ' + (o + 2 * s - k * hD / 4.2) + ' L' + (l + b + 8 * s - k * 7 * s) + ' ' + (o + 2 * s - k * hD / 4.2) + '" stroke="#7a5a2e" stroke-width="' + 1.2 * s + '" opacity="0.6"/>';
    return t;
  }
  var dorf = '<defs><linearGradient id="hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ec3ee"/><stop offset="1" stop-color="#e6f5fd"/></linearGradient>' +
    '<linearGradient id="hl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8bc34a"/><stop offset="1" stop-color="#5b8f2e"/></linearGradient>' +
    '<linearGradient id="hr" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8bc34a"/><stop offset="1" stop-color="#5b8f2e"/></linearGradient>' +
    '<linearGradient id="fw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc8f0"/><stop offset="1" stop-color="#2f8fd0"/></linearGradient></defs>';
  dorf += '<rect width="1280" height="720" fill="url(#hi)"/>';
  dorf += '<circle cx="1080" cy="96" r="46" fill="#fff59d"/><circle cx="1080" cy="96" r="64" fill="#fff59d" opacity="0.3"/>';
  dorf += '<g fill="#fff" opacity="0.9"><ellipse cx="220" cy="90" rx="70" ry="22"/><ellipse cx="270" cy="76" rx="44" ry="24"/><ellipse cx="760" cy="60" rx="60" ry="18"/><ellipse cx="800" cy="50" rx="36" ry="20"/></g>';
  // ferne Berge mit Schnee
  dorf += '<path d="M0 260 L140 150 L230 210 L360 110 L470 200 L560 160 L640 230 L740 140 L860 220 L980 120 L1100 200 L1200 150 L1280 190 L1280 360 L0 360 Z" fill="#a9bfd0"/>';
  dorf += '<path d="M360 110 L392 136 L378 134 L366 146 L352 132 L336 132 Z M980 120 L1010 146 L996 142 L984 154 L970 140 L954 142 Z M140 150 L164 170 L150 168 L138 176 L124 166 Z M740 140 L766 162 L752 160 L740 170 L728 160 L716 160 Z" fill="#f5f9fc"/>';
  // Talboden hinter dem Fluss
  dorf += '<path d="M380 360 Q640 330 900 360 L900 520 L380 520 Z" fill="#a5d16f"/>';
  // Talhänge
  dorf += '<path d="M0 230 Q260 250 470 380 Q560 440 600 470 L0 720 Z" fill="url(#hl)"/>';
  dorf += '<path d="M1280 220 Q1020 250 820 380 Q720 440 680 470 L1280 720 Z" fill="url(#hr)"/>';
  dorf += '<path d="M380 470 Q640 430 900 470 L1280 600 L1280 720 L0 720 L0 600 Z" fill="#9ccc65"/>';
  // Wald an den Hängen
  for (var j = 0; j < 16; j++) {
    dorf += tanne(20 + j * 28 + (j % 3) * 6, 270 + j * 9 + (j % 2) * 14, 0.7 + (j % 3) * 0.12, j % 2 ? '#2e6b34' : '#3b7d3a');
    dorf += tanne(1260 - j * 28 - (j % 3) * 6, 262 + j * 9 + (j % 2) * 14, 0.7 + (j % 3) * 0.12, j % 2 ? '#2e6b34' : '#3b7d3a');
  }
  // Schafe am Hang
  [[150, 400], [190, 418], [1110, 380], [1150, 396]].forEach(function (p) {
    dorf += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="13" ry="9" fill="#fafafa"/><circle cx="' + (p[0] - 12) + '" cy="' + (p[1] - 3) + '" r="5" fill="#424242"/><path d="M' + (p[0] - 6) + ' ' + (p[1] + 6) + ' v6 M' + (p[0] + 6) + ' ' + (p[1] + 6) + ' v6" stroke="#424242" stroke-width="2"/>';
  });
  // Weg ins Dorf
  dorf += '<path d="M120 720 Q260 620 420 560 Q520 520 600 500" stroke="#d7b98c" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M120 720 Q260 620 420 560 Q520 520 600 500" stroke="#c4a374" stroke-width="2" stroke-dasharray="10 14" fill="none"/>';
  // Fluss: schmal aus den Bergen, breit nach vorn rechts
  dorf += '<path d="M632 330 Q650 360 628 400 Q600 450 660 490 Q740 540 820 600 Q880 650 900 720 L1100 720 Q1060 640 960 590 Q840 530 720 488 Q650 460 664 410 Q676 368 650 330 Z" fill="url(#fw)" stroke="#6d8f4e" stroke-width="5"/>';
  dorf += '<g stroke="#e1f5fe" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85"><path d="M644 370 q6 10 0 20"/><path d="M660 470 q20 10 40 8"/><path d="M780 530 q30 14 56 12"/><path d="M880 600 q30 20 50 30"/><path d="M930 670 q24 14 40 34"/><path d="M1000 660 q20 10 30 24"/></g>';
  // Holzbrücke
  dorf += '<path d="M650 520 Q745 470 840 520" stroke="#6d4c41" stroke-width="14" fill="none"/><path d="M650 504 Q745 454 840 504" stroke="#8d6e63" stroke-width="5" fill="none"/>' +
    '<path d="M670 512 v-14 M700 498 v-15 M730 490 v-16 M760 489 v-16 M790 494 v-15 M820 504 v-14" stroke="#8d6e63" stroke-width="4"/>';
  // Wassermühle am Ufer
  dorf += haus(570, 470, 0.95, '#f2e2c4', '#b8925a');
  dorf += '<circle cx="622" cy="458" r="24" fill="none" stroke="#6d4c41" stroke-width="5"/><path d="M622 434 v48 M598 458 h48 M605 441 l34 34 M639 441 l-34 34" stroke="#6d4c41" stroke-width="3"/><circle cx="622" cy="458" r="5" fill="#4e342e"/>';
  // Häuser links und rechts vom Fluss, hinten kleiner
  [[470, 420, 0.6, '#f3e5c8', '#b08d57'], [540, 398, 0.5, '#efdcbc', '#a67f4c'], [400, 470, 0.8, '#f6ead2', '#b8925a'], [480, 520, 0.9, '#f3e5c8', '#a67f4c'],
   [790, 430, 0.55, '#f6ead2', '#b08d57'], [860, 470, 0.7, '#efdcbc', '#b8925a'], [930, 480, 0.85, '#f3e5c8', '#a67f4c'], [1060, 520, 0.9, '#f6ead2', '#b08d57']].forEach(function (d) { dorf += haus(d[0], d[1], d[2], d[3], d[4]); });
  // Kapelle mit Glockenturm
  dorf += '<rect x="700" y="356" width="64" height="44" fill="#cfc6b8" stroke="#7d746a" stroke-width="2"/><path d="M694 358 L732 330 L770 358 Z" fill="#8d5a4a"/>' +
    '<rect x="676" y="316" width="30" height="84" fill="#bfb5a6" stroke="#7d746a" stroke-width="2"/><path d="M672 318 L691 282 L710 318 Z" fill="#7a4a3c"/><path d="M691 282 v-14 M685 274 h12" stroke="#5d4037" stroke-width="3"/>' +
    '<path d="M684 332 q7 -10 14 0 v10 h-14 Z" fill="#4e342e"/><circle cx="691" cy="340" r="3" fill="#fbc02d"/><path d="M724 400 v-18 q8 -10 16 0 v18 Z" fill="#6d4c41"/>' +
    '<path d="M680 360 h22 M680 378 h22 M704 372 h56 M704 388 h56" stroke="#a69c8e" stroke-width="1.5"/>';
  // Bäume und Zaun im Dorf
  dorf += laubbaum(360, 510, 1, '#4c8c35') + laubbaum(1000, 470, 0.8, '#57983d') + laubbaum(1180, 560, 1.1, '#4c8c35') + laubbaum(310, 560, 0.9, '#57983d');
  dorf += '<g stroke="#8d6e63" stroke-width="4"><path d="M380 560 h120 M380 576 h120"/><path d="M386 552 v32 M416 552 v32 M446 552 v32 M476 552 v32"/></g>';
  // Vordergrund-Wiese mit Blumen und Gras
  dorf += '<path d="M0 600 Q400 570 760 610 Q860 620 880 640 L900 720 L0 720 Z" fill="#7cb342"/><path d="M1100 720 Q1110 650 1280 620 L1280 720 Z" fill="#7cb342"/>';
  for (var g2 = 0; g2 < 40; g2++) {
    var gx = (g2 * 97) % 860 + 10, gy = 640 + (g2 * 37) % 70;
    dorf += '<path d="M' + gx + ' ' + gy + ' l-4 -12 M' + gx + ' ' + gy + ' l0 -14 M' + gx + ' ' + gy + ' l4 -12" stroke="#558b2f" stroke-width="2"/>';
    if (g2 % 3 === 0) dorf += '<circle cx="' + (gx + 8) + '" cy="' + (gy - 6) + '" r="4" fill="' + ['#fff', '#ffeb3b', '#f48fb1'][g2 % 3 === 0 ? (g2 / 3) % 3 : 0] + '"/>';
  }
  ART.hg_dorf = svgBild(1280, 720, dorf);

  // ---------- Hintergrund: Waldlichtung (1280 × 720) ----------
  var wald = '<defs><linearGradient id="wh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8f5"/><stop offset="1" stop-color="#e8f7e4"/></linearGradient>' +
    '<radialGradient id="wl" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stop-color="#b5d977"/><stop offset="1" stop-color="#7fae45"/></radialGradient>' +
    '<linearGradient id="sl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffde7" stop-opacity="0.55"/><stop offset="1" stop-color="#fffde7" stop-opacity="0"/></linearGradient></defs>';
  wald += '<rect width="1280" height="720" fill="url(#wh)"/>';
  // hintere Baumreihe (blaugrün, dicht)
  for (var a = 0; a < 22; a++) wald += '<circle cx="' + (a * 62 - 10) + '" cy="' + (250 + (a % 3) * 22) + '" r="' + (70 + (a % 4) * 10) + '" fill="' + (a % 2 ? '#4f7f5a' : '#5b8c63') + '"/>';
  for (var b2 = 0; b2 < 14; b2++) wald += '<rect x="' + (b2 * 96 + 20) + '" y="300" width="' + (14 + b2 % 3 * 4) + '" height="160" fill="#5a4a3e" opacity="0.8"/>';
  // mittlere Baumreihe
  for (var c = 0; c < 16; c++) wald += '<circle cx="' + (c * 86 + 20) + '" cy="' + (200 + (c % 2) * 40) + '" r="' + (80 + (c % 3) * 12) + '" fill="' + ['#2f6b3a', '#3a7a40', '#357236'][c % 3] + '"/>';
  // Lichtung (Boden)
  wald += '<path d="M0 470 Q640 400 1280 470 L1280 720 L0 720 Z" fill="url(#wl)"/>';
  wald += '<ellipse cx="640" cy="560" rx="360" ry="90" fill="#c5e08f" opacity="0.6"/>';
  // Sonnenstrahlen durch die Bäume
  wald += '<path d="M520 0 L600 0 L760 560 L560 560 Z" fill="url(#sl)"/><path d="M700 0 L740 0 L900 520 L800 520 Z" fill="url(#sl)"/>';
  // Büsche am Rand der Lichtung
  [[180, 480], [330, 462], [960, 462], [1110, 482]].forEach(function (p, i) {
    wald += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="70" ry="34" fill="' + (i % 2 ? '#3f8a3f' : '#4b9a46') + '"/><ellipse cx="' + (p[0] + 30) + '" cy="' + (p[1] - 16) + '" rx="40" ry="26" fill="#5aab52"/>';
    if (i % 2 === 0) wald += '<g fill="#d32f2f"><circle cx="' + (p[0] - 20) + '" cy="' + (p[1] - 6) + '" r="4"/><circle cx="' + (p[0] + 4) + '" cy="' + (p[1] + 4) + '" r="4"/><circle cx="' + (p[0] + 40) + '" cy="' + (p[1] - 18) + '" r="4"/></g>';
  });
  // umgestürzter Baumstamm zum Sitzen (links) und Baumstumpf (rechts)
  wald += '<rect x="260" y="560" width="230" height="42" rx="21" fill="#7b5534"/><path d="M280 572 h180 M300 586 h150" stroke="#5d3f26" stroke-width="3"/><ellipse cx="490" cy="581" rx="14" ry="21" fill="#d2a875" stroke="#7b5534" stroke-width="3"/><ellipse cx="490" cy="581" rx="6" ry="10" fill="none" stroke="#a67c52" stroke-width="2"/>' +
    '<path d="M330 560 q10 -16 24 -10" stroke="#4caf50" stroke-width="4" fill="none"/>';
  wald += '<path d="M930 600 v-50 h70 v50 Z" fill="#7b5534"/><ellipse cx="965" cy="550" rx="35" ry="11" fill="#d2a875" stroke="#7b5534" stroke-width="3"/><ellipse cx="965" cy="550" rx="20" ry="6" fill="none" stroke="#a67c52" stroke-width="2"/>' +
    '<path d="M925 600 q-14 4 -18 10 M1005 600 q14 4 18 10" stroke="#7b5534" stroke-width="8" stroke-linecap="round"/>';
  // Pilze, Blumen, Steine, Gras
  [[150, 640], [175, 650], [1150, 630], [820, 690]].forEach(function (p, i) {
    var s2 = i % 2 ? 0.8 : 1;
    wald += '<rect x="' + (p[0] - 4 * s2) + '" y="' + (p[1] - 16 * s2) + '" width="' + 8 * s2 + '" height="' + 16 * s2 + '" rx="3" fill="#fff8e1"/><path d="M' + (p[0] - 16 * s2) + ' ' + (p[1] - 14 * s2) + ' q' + 16 * s2 + ' -22 ' + 32 * s2 + ' 0 Z" fill="#e53935"/><circle cx="' + (p[0] - 5 * s2) + '" cy="' + (p[1] - 20 * s2) + '" r="' + 2.5 * s2 + '" fill="#fff"/><circle cx="' + (p[0] + 6 * s2) + '" cy="' + (p[1] - 18 * s2) + '" r="' + 2 * s2 + '" fill="#fff"/>';
  });
  [[600, 520], [1040, 680], [90, 700]].forEach(function (p) { wald += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="18" ry="10" fill="#9e9e9e" stroke="#757575" stroke-width="1.5"/>'; });
  for (var d = 0; d < 46; d++) {
    var dx = (d * 83) % 1240 + 20, dy = 500 + (d * 41) % 210;
    wald += '<path d="M' + dx + ' ' + dy + ' l-4 -11 M' + dx + ' ' + dy + ' v-13 M' + dx + ' ' + dy + ' l4 -11" stroke="#5f8f36" stroke-width="2"/>';
    if (d % 4 === 0) wald += '<circle cx="' + (dx + 9) + '" cy="' + (dy - 5) + '" r="3.5" fill="' + ['#fff', '#ffeb3b', '#ce93d8', '#90caf9'][(d / 4) % 4] + '"/>';
  }
  // große Bäume vorne links und rechts als Rahmen
  wald += '<path d="M0 0 h120 Q110 300 140 720 H0 Z" fill="#5d4232"/><path d="M40 0 v720 M86 0 Q80 360 104 720" stroke="#4a3426" stroke-width="5" fill="none"/>' +
    '<path d="M1280 0 h-110 Q1180 300 1150 720 H1280 Z" fill="#5d4232"/><path d="M1240 0 v720 M1200 0 Q1206 360 1186 720" stroke="#4a3426" stroke-width="5" fill="none"/>';
  wald += '<path d="M140 690 q40 -10 70 30 M1150 690 q-40 -10 -70 30" stroke="#5d4232" stroke-width="14" fill="none" stroke-linecap="round"/>';
  wald += '<g fill="#2a5e30"><circle cx="60" cy="10" r="120"/><circle cx="220" cy="-20" r="110"/><circle cx="1220" cy="10" r="120"/><circle cx="1060" cy="-20" r="110"/><circle cx="400" cy="-60" r="100"/><circle cx="880" cy="-60" r="100"/></g>';
  wald += '<g fill="#367a3a" opacity="0.9"><circle cx="150" cy="40" r="60"/><circle cx="1130" cy="40" r="60"/></g>';
  ART.hg_lichtung = svgBild(1280, 720, wald);

  Object.assign(ART_SIZES, {
    junge_blond: [280, 480], junge_schwarz: [280, 480], hund_narben: [440, 340], feuerstelle: [400, 300],
    hg_dorf: [1280, 720], hg_lichtung: [1280, 720]
  });
})();

// Hintergründe für die Geschichten
HINTERGRUENDE.dorf = function (s) { return s.add.image(W / 2, H / 2, 'hg_dorf').setDisplaySize(W, H); };
HINTERGRUENDE.lichtung = function (s) { return s.add.image(W / 2, H / 2, 'hg_lichtung').setDisplaySize(W, H); };

// Blinzeln, Geräusch und Blickrichtung der neuen Figuren
Object.assign(G_AUGEN, {
  junge_blond: { w: 140, h: 240, haut: 0xfbcf9f, augen: [[57, 64, 7.6], [83, 64, 7.6]] },
  junge_schwarz: { w: 140, h: 240, haut: 0xfbcf9f, augen: [[57, 64, 7.6], [83, 64, 7.6]] },
  hund_narben: { w: 220, h: 170, haut: 0x8a6e5a, augen: [[46, 56, 7]] }
});
Object.assign(G_TIERTON, { hund_narben: 'wuff', feuerstelle: 'knistern' });
Object.assign(G_BLICK, { hund_narben: 'links' });
Object.assign(G_RAUCHPUNKT, { feuerstelle: [0.5, 0.08] });
