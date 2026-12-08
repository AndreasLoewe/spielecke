// Alle Bilder der Spielecke als SVG-Text. Keine externen Dateien, damit die App offline läuft.
// Jedes Bild hat eine viewBox. Größe beim Laden steht in ART_SIZES.
var ART = {};

ART.firetruck =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 130">' +
  '<rect x="183" y="12" width="30" height="12" rx="5" fill="#1e88e5"/>' +
  '<rect x="10" y="45" width="160" height="62" rx="8" fill="#d62828"/>' +
  '<rect x="160" y="22" width="72" height="85" rx="12" fill="#d62828"/>' +
  '<rect x="174" y="32" width="46" height="30" rx="6" fill="#bde0fe" stroke="#8d1c1c" stroke-width="3"/>' +
  '<rect x="22" y="53" width="38" height="24" rx="3" fill="#b51f1f"/>' +
  '<rect x="68" y="53" width="38" height="24" rx="3" fill="#b51f1f"/>' +
  '<rect x="114" y="53" width="38" height="24" rx="3" fill="#b51f1f"/>' +
  '<rect x="10" y="82" width="222" height="9" fill="#fff"/>' +
  '<rect x="18" y="33" width="134" height="9" rx="2" fill="#cfd8dc"/>' +
  '<g stroke="#90a4ae" stroke-width="3"><line x1="32" y1="33" x2="32" y2="42"/><line x1="52" y1="33" x2="52" y2="42"/><line x1="72" y1="33" x2="72" y2="42"/><line x1="92" y1="33" x2="92" y2="42"/><line x1="112" y1="33" x2="112" y2="42"/><line x1="132" y1="33" x2="132" y2="42"/></g>' +
  '<rect x="228" y="88" width="10" height="14" rx="3" fill="#78909c"/>' +
  '<rect x="226" y="66" width="8" height="10" rx="2" fill="#ffee58"/>' +
  '<circle cx="55" cy="108" r="19" fill="#263238"/><circle cx="55" cy="108" r="8" fill="#b0bec5"/>' +
  '<circle cx="190" cy="108" r="19" fill="#263238"/><circle cx="190" cy="108" r="8" fill="#b0bec5"/>' +
  '</svg>';

ART.police =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120">' +
  '<rect x="102" y="12" width="44" height="12" rx="5" fill="#1e88e5"/>' +
  '<path d="M58 58 L86 24 L166 24 L198 58 Z" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/>' +
  '<path d="M72 56 L92 31 L124 31 L124 56 Z" fill="#bde0fe"/>' +
  '<path d="M131 31 L161 31 L184 56 L131 56 Z" fill="#bde0fe"/>' +
  '<rect x="8" y="54" width="224" height="44" rx="16" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/>' +
  '<rect x="8" y="68" width="224" height="14" fill="#1565c0"/>' +
  '<text x="120" y="79.5" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#fff" text-anchor="middle">POLIZEI</text>' +
  '<rect x="222" y="58" width="9" height="8" rx="2" fill="#ffee58"/>' +
  '<rect x="9" y="58" width="7" height="8" rx="2" fill="#e53935"/>' +
  '<circle cx="60" cy="98" r="18" fill="#263238"/><circle cx="60" cy="98" r="8" fill="#b0bec5"/>' +
  '<circle cx="182" cy="98" r="18" fill="#263238"/><circle cx="182" cy="98" r="8" fill="#b0bec5"/>' +
  '</svg>';

ART.heli =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140">' +
  '<rect x="28" y="18" width="176" height="8" rx="4" fill="#455a64"/>' +
  '<rect x="108" y="24" width="12" height="16" fill="#455a64"/>' +
  '<rect x="160" y="62" width="64" height="14" rx="6" fill="#1565c0"/>' +
  '<circle cx="226" cy="62" r="15" fill="none" stroke="#78909c" stroke-width="5"/>' +
  '<ellipse cx="112" cy="76" rx="72" ry="38" fill="#1565c0"/>' +
  '<path d="M44 86 Q112 124 182 86 L182 92 Q112 120 44 92 Z" fill="#eceff1"/>' +
  '<ellipse cx="72" cy="68" rx="26" ry="20" fill="#bde0fe"/>' +
  '<g stroke="#37474f" stroke-width="6" stroke-linecap="round"><line x1="60" y1="128" x2="170" y2="128"/><line x1="82" y1="110" x2="78" y2="128"/><line x1="146" y1="110" x2="150" y2="128"/></g>' +
  '</svg>';

ART.ladder =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150">' +
  '<g transform="rotate(-24 40 70)"><rect x="30" y="58" width="210" height="16" rx="3" fill="#cfd8dc" stroke="#90a4ae" stroke-width="2"/>' +
  '<g stroke="#90a4ae" stroke-width="3"><line x1="50" y1="58" x2="50" y2="74"/><line x1="75" y1="58" x2="75" y2="74"/><line x1="100" y1="58" x2="100" y2="74"/><line x1="125" y1="58" x2="125" y2="74"/><line x1="150" y1="58" x2="150" y2="74"/><line x1="175" y1="58" x2="175" y2="74"/><line x1="200" y1="58" x2="200" y2="74"/><line x1="225" y1="58" x2="225" y2="74"/></g>' +
  '<rect x="226" y="50" width="24" height="30" rx="3" fill="#d62828"/></g>' +
  '<rect x="18" y="66" width="34" height="18" rx="4" fill="#90a4ae"/>' +
  '<rect x="10" y="78" width="170" height="48" rx="8" fill="#d62828"/>' +
  '<rect x="168" y="56" width="74" height="70" rx="12" fill="#d62828"/>' +
  '<rect x="190" y="46" width="30" height="11" rx="5" fill="#1e88e5"/>' +
  '<rect x="182" y="64" width="46" height="28" rx="6" fill="#bde0fe" stroke="#8d1c1c" stroke-width="3"/>' +
  '<rect x="10" y="104" width="232" height="8" fill="#fff"/>' +
  '<circle cx="55" cy="128" r="18" fill="#263238"/><circle cx="55" cy="128" r="7" fill="#b0bec5"/>' +
  '<circle cx="200" cy="128" r="18" fill="#263238"/><circle cx="200" cy="128" r="7" fill="#b0bec5"/>' +
  '</svg>';

ART.helmet =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100">' +
  '<path d="M16 72 Q14 16 60 12 Q106 16 104 72 Z" fill="#f5c518" stroke="#c99a00" stroke-width="3"/>' +
  '<path d="M60 14 L60 70" stroke="#e0b000" stroke-width="8"/>' +
  '<rect x="17" y="54" width="86" height="9" fill="#cfd8dc"/>' +
  '<ellipse cx="60" cy="76" rx="56" ry="11" fill="#e0b000"/>' +
  '<path d="M30 62 Q60 80 90 62 L92 80 Q60 96 28 80 Z" fill="#455a64" opacity="0.55"/>' +
  '</svg>';

ART.cap =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100">' +
  '<ellipse cx="60" cy="34" rx="54" ry="22" fill="#1a3a6b"/>' +
  '<path d="M18 38 L102 38 L98 66 L22 66 Z" fill="#0d47a1"/>' +
  '<rect x="22" y="56" width="76" height="8" fill="#e0e0e0"/>' +
  '<ellipse cx="60" cy="70" rx="44" ry="11" fill="#212121"/>' +
  '<circle cx="60" cy="44" r="10" fill="#fbc02d"/>' +
  '<path d="M60 37 L62.5 42 L68 42.5 L64 46 L65 51.5 L60 49 L55 51.5 L56 46 L52 42.5 L57.5 42 Z" fill="#fff8e1"/>' +
  '</svg>';

ART.cone =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120">' +
  '<path d="M44 8 L56 8 L82 100 L18 100 Z" fill="#fb8c00"/>' +
  '<path d="M38 32 L62 32 L67 50 L33 50 Z" fill="#fff"/>' +
  '<path d="M29 66 L71 66 L76 84 L24 84 Z" fill="#fff"/>' +
  '<rect x="8" y="98" width="84" height="14" rx="4" fill="#ef6c00"/>' +
  '</svg>';

ART.flame =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 130">' +
  '<path d="M50 4 C70 34 95 54 90 90 C86 115 68 128 50 128 C32 128 14 115 10 90 C6 60 34 44 38 18 C46 34 48 40 50 4 Z" fill="#ff5722"/>' +
  '<path d="M52 38 C64 58 80 72 76 96 C73 113 62 122 50 122 C38 122 26 113 24 96 C22 76 40 66 42 50 C48 60 50 60 52 38 Z" fill="#ffa000"/>' +
  '<path d="M51 70 C58 82 66 90 64 104 C62 113 57 118 50 118 C43 118 37 113 36 104 C35 92 46 86 47 78 C49 82 50 82 51 70 Z" fill="#ffeb3b"/>' +
  '</svg>';

ART.house =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 360">' +
  '<rect x="300" y="40" width="36" height="80" fill="#8d4a3a"/>' +
  '<rect x="30" y="140" width="340" height="220" fill="#f4e1c1" stroke="#c9a77c" stroke-width="4"/>' +
  '<path d="M8 152 L200 18 L392 152 Z" fill="#b5523b" stroke="#8d3a29" stroke-width="4" stroke-linejoin="round"/>' +
  '<circle cx="200" cy="100" r="24" fill="#bde0fe" stroke="#fff" stroke-width="6"/>' +
  '<g fill="#bde0fe" stroke="#fff" stroke-width="6">' +
  '<rect x="60" y="175" width="80" height="70"/><rect x="260" y="175" width="80" height="70"/>' +
  '<rect x="60" y="268" width="80" height="70"/><rect x="260" y="268" width="80" height="70"/></g>' +
  '<g stroke="#fff" stroke-width="4"><line x1="100" y1="175" x2="100" y2="245"/><line x1="300" y1="175" x2="300" y2="245"/><line x1="100" y1="268" x2="100" y2="338"/><line x1="300" y1="268" x2="300" y2="338"/></g>' +
  '<rect x="170" y="250" width="60" height="110" rx="6" fill="#8d5a3b"/>' +
  '<circle cx="218" cy="308" r="5" fill="#ffd54f"/>' +
  '</svg>';

ART.star =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<path d="M50 5 L62 37 L96 38 L69 59 L79 92 L50 73 L21 92 L31 59 L4 38 L38 37 Z" fill="#ffd600" stroke="#f9a825" stroke-width="5" stroke-linejoin="round"/>' +
  '</svg>';

ART.home =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<path d="M50 14 L88 48 L76 48 L76 86 L58 86 L58 62 L42 62 L42 86 L24 86 L24 48 L12 48 Z" fill="#fff"/>' +
  '</svg>';

ART.again =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<path d="M50 18 A32 32 0 1 0 82 50" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>' +
  '<path d="M44 2 L66 18 L44 34 Z" fill="#fff"/>' +
  '</svg>';

ART.go =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<path d="M18 52 L40 74 L84 26" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>' +
  '</svg>';

ART.siren =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<path d="M26 74 L26 46 A24 24 0 0 1 74 46 L74 74 Z" fill="#42a5f5" stroke="#fff" stroke-width="5"/>' +
  '<rect x="16" y="74" width="68" height="14" rx="4" fill="#fff"/>' +
  '<g stroke="#fff" stroke-width="6" stroke-linecap="round"><line x1="50" y1="4" x2="50" y2="14"/><line x1="12" y1="22" x2="20" y2="28"/><line x1="88" y1="22" x2="80" y2="28"/></g>' +
  '</svg>';

ART.puzzle =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<path d="M14 30 L40 30 A10 10 0 1 1 60 30 L86 30 L86 56 A10 10 0 1 0 86 76 L86 90 L14 90 L14 76 A10 10 0 1 1 14 56 Z" fill="#43a047" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>' +
  '</svg>';

ART.cards =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<rect x="10" y="22" width="46" height="62" rx="8" fill="#1e88e5" stroke="#fff" stroke-width="4" transform="rotate(-10 33 53)"/>' +
  '<rect x="44" y="16" width="46" height="62" rx="8" fill="#fff" stroke="#1e88e5" stroke-width="4" transform="rotate(8 67 47)"/>' +
  '<path d="M67 34 L71 44 L82 44 L73 51 L76 62 L67 55 L58 62 L61 51 L52 44 L63 44 Z" fill="#ffd600" transform="rotate(8 67 47)"/>' +
  '</svg>';

// Fahrzeuge von oben (für die Einsatzfahrt), Fahrtrichtung nach rechts.
ART.fireTop =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 64">' +
  '<rect x="4" y="6" width="122" height="52" rx="10" fill="#d62828"/>' +
  '<rect x="92" y="10" width="30" height="44" rx="6" fill="#b51f1f"/>' +
  '<rect x="112" y="12" width="10" height="40" rx="3" fill="#bde0fe"/>' +
  '<rect x="12" y="22" width="74" height="20" rx="2" fill="#cfd8dc"/>' +
  '<g stroke="#90a4ae" stroke-width="3"><line x1="22" y1="22" x2="22" y2="42"/><line x1="36" y1="22" x2="36" y2="42"/><line x1="50" y1="22" x2="50" y2="42"/><line x1="64" y1="22" x2="64" y2="42"/><line x1="78" y1="22" x2="78" y2="42"/></g>' +
  '</svg>';

ART.policeTop =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 64">' +
  '<rect x="6" y="8" width="118" height="48" rx="16" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/>' +
  '<rect x="6" y="8" width="118" height="8" rx="4" fill="#1565c0"/><rect x="6" y="48" width="118" height="8" rx="4" fill="#1565c0"/>' +
  '<rect x="84" y="16" width="16" height="32" rx="4" fill="#bde0fe"/>' +
  '<rect x="24" y="18" width="12" height="28" rx="4" fill="#bde0fe"/>' +
  '</svg>';

ART.tree =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">' +
  '<circle cx="40" cy="40" r="34" fill="#2e7d32"/><circle cx="30" cy="32" r="16" fill="#43a047"/><circle cx="52" cy="46" r="14" fill="#388e3c"/>' +
  '</svg>';

ART.roof =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100">' +
  '<rect x="4" y="4" width="112" height="92" rx="6" fill="#b5523b"/>' +
  '<path d="M4 50 L116 50" stroke="#8d3a29" stroke-width="5"/>' +
  '<rect x="78" y="14" width="18" height="18" fill="#8d4a3a"/>' +
  '</svg>';

// Größe, in der die SVGs gerastert werden (doppelte Auflösung für scharfe Tablets).
var ART_SIZES = {
  firetruck: [480, 260], police: [480, 240], heli: [480, 280], ladder: [520, 300],
  helmet: [240, 200], cap: [240, 200], cone: [200, 240], flame: [200, 260],
  house: [800, 720], star: [200, 200], home: [120, 120], again: [120, 120], go: [120, 120],
  siren: [120, 120], puzzle: [160, 160], cards: [160, 160],
  fireTop: [260, 128], policeTop: [260, 128], tree: [160, 160], roof: [240, 200]
};

// Neue Bilder (Version 2): Tiere, Spielsachen, Drehleiter ohne Leiter, Hochhaus, Hinweis-Pfeil.
ART.cat =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<path d="M70 80 Q96 74 90 50" fill="none" stroke="#f57c00" stroke-width="8" stroke-linecap="round"/>' +
  '<ellipse cx="50" cy="74" rx="26" ry="20" fill="#fb8c00"/>' +
  '<path d="M26 30 L30 8 L44 22 Z M74 30 L70 8 L56 22 Z" fill="#fb8c00"/>' +
  '<circle cx="50" cy="38" r="24" fill="#fb8c00"/>' +
  '<path d="M30 26 L32 14 L40 22 Z M70 26 L68 14 L60 22 Z" fill="#ffcc80"/>' +
  '<circle cx="41" cy="36" r="4" fill="#263238"/><circle cx="59" cy="36" r="4" fill="#263238"/>' +
  '<path d="M46 45 L54 45 L50 49 Z" fill="#e91e63"/>' +
  '<g stroke="#5d4037" stroke-width="1.5"><line x1="30" y1="46" x2="42" y2="47"/><line x1="58" y1="47" x2="70" y2="46"/></g>' +
  '</svg>';

ART.dog =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<ellipse cx="54" cy="74" rx="30" ry="18" fill="#a1887f"/>' +
  '<path d="M82 66 Q96 56 92 44" fill="none" stroke="#a1887f" stroke-width="7" stroke-linecap="round"/>' +
  '<circle cx="40" cy="40" r="24" fill="#bcaaa4"/>' +
  '<ellipse cx="20" cy="40" rx="9" ry="18" fill="#6d4c41"/><ellipse cx="60" cy="40" rx="9" ry="18" fill="#6d4c41"/>' +
  '<circle cx="32" cy="36" r="4" fill="#263238"/><circle cx="48" cy="36" r="4" fill="#263238"/>' +
  '<ellipse cx="40" cy="50" rx="7" ry="5" fill="#263238"/>' +
  '<rect x="30" y="62" width="22" height="6" rx="3" fill="#e53935"/>' +
  '</svg>';

ART.duck =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<ellipse cx="52" cy="70" rx="34" ry="22" fill="#fdd835"/>' +
  '<path d="M80 60 L96 52 L88 70 Z" fill="#fdd835"/>' +
  '<circle cx="36" cy="38" r="20" fill="#fdd835"/>' +
  '<path d="M14 38 L2 44 L16 48 Z" fill="#fb8c00"/>' +
  '<circle cx="30" cy="34" r="4" fill="#263238"/>' +
  '<path d="M44 66 Q58 78 72 64" fill="none" stroke="#f9a825" stroke-width="4"/>' +
  '</svg>';

ART.teddy =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">' +
  '<circle cx="26" cy="18" r="11" fill="#8d6e63"/><circle cx="74" cy="18" r="11" fill="#8d6e63"/>' +
  '<ellipse cx="50" cy="80" rx="26" ry="26" fill="#8d6e63"/>' +
  '<ellipse cx="50" cy="84" rx="15" ry="15" fill="#d7ccc8"/>' +
  '<circle cx="20" cy="70" r="10" fill="#8d6e63"/><circle cx="80" cy="70" r="10" fill="#8d6e63"/>' +
  '<circle cx="30" cy="102" r="10" fill="#8d6e63"/><circle cx="70" cy="102" r="10" fill="#8d6e63"/>' +
  '<circle cx="50" cy="36" r="24" fill="#8d6e63"/>' +
  '<ellipse cx="50" cy="44" rx="11" ry="8" fill="#d7ccc8"/>' +
  '<circle cx="41" cy="32" r="3.5" fill="#263238"/><circle cx="59" cy="32" r="3.5" fill="#263238"/>' +
  '<circle cx="50" cy="41" r="3.5" fill="#263238"/>' +
  '<path d="M38 58 L50 64 L62 58 L62 68 L50 62 L38 68 Z" fill="#e53935"/>' +
  '</svg>';

ART.ball =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<circle cx="50" cy="50" r="44" fill="#e53935"/>' +
  '<path d="M6 50 A44 44 0 0 0 94 50 Z" fill="#1e88e5"/>' +
  '<path d="M6 50 L94 50" stroke="#fff" stroke-width="10"/>' +
  '<circle cx="50" cy="50" r="10" fill="#fff"/>' +
  '<ellipse cx="34" cy="26" rx="10" ry="6" fill="#fff" opacity="0.5"/>' +
  '</svg>';

ART.balloon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 130">' +
  '<path d="M40 86 Q34 106 44 126" fill="none" stroke="#546e7a" stroke-width="2.5"/>' +
  '<ellipse cx="40" cy="44" rx="34" ry="42" fill="#8e24aa"/>' +
  '<path d="M34 86 L46 86 L40 80 Z" fill="#6a1b9a"/>' +
  '<ellipse cx="28" cy="28" rx="8" ry="12" fill="#fff" opacity="0.4"/>' +
  '</svg>';

ART.bike =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 90">' +
  '<g fill="none" stroke="#263238" stroke-width="6"><circle cx="30" cy="62" r="22"/><circle cx="110" cy="62" r="22"/></g>' +
  '<g fill="none" stroke="#43a047" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M30 62 L58 30 L98 30 L110 62 M58 30 L70 62 L98 30 M30 62 L70 62"/><path d="M98 30 L94 14 L106 12"/></g>' +
  '<rect x="48" y="20" width="22" height="7" rx="3" fill="#263238"/>' +
  '</svg>';

ART.ladderBase =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 110">' +
  '<rect x="10" y="38" width="170" height="48" rx="8" fill="#d62828"/>' +
  '<rect x="168" y="16" width="74" height="70" rx="12" fill="#d62828"/>' +
  '<rect x="190" y="6" width="30" height="11" rx="5" fill="#1e88e5"/>' +
  '<rect x="182" y="24" width="46" height="28" rx="6" fill="#bde0fe" stroke="#8d1c1c" stroke-width="3"/>' +
  '<rect x="10" y="64" width="232" height="8" fill="#fff"/>' +
  '<rect x="22" y="44" width="36" height="16" rx="3" fill="#b51f1f"/><rect x="66" y="44" width="36" height="16" rx="3" fill="#b51f1f"/><rect x="110" y="44" width="36" height="16" rx="3" fill="#b51f1f"/>' +
  '<rect x="22" y="26" width="40" height="14" rx="4" fill="#90a4ae"/>' +
  '<circle cx="55" cy="88" r="18" fill="#263238"/><circle cx="55" cy="88" r="7" fill="#b0bec5"/>' +
  '<circle cx="200" cy="88" r="18" fill="#263238"/><circle cx="200" cy="88" r="7" fill="#b0bec5"/>' +
  '</svg>';

ART.tower =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 560">' +
  '<rect x="10" y="20" width="400" height="540" fill="#ffe0b2" stroke="#d7a86e" stroke-width="5"/>' +
  '<rect x="0" y="6" width="420" height="22" fill="#8d6e63"/>' +
  '<rect x="170" y="460" width="80" height="100" rx="6" fill="#8d5a3b"/>' +
  '</svg>';

ART.window =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<rect x="4" y="4" width="92" height="92" fill="#bde0fe" stroke="#fff" stroke-width="8"/>' +
  '<rect x="4" y="80" width="92" height="12" fill="#a1887f"/>' +
  '</svg>';

ART.arrow =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<path d="M10 40 L60 40 L60 18 L94 50 L60 82 L60 60 L10 60 Z" fill="#ffeb3b" stroke="#f57f17" stroke-width="5" stroke-linejoin="round"/>' +
  '</svg>';

ART.blanket =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60">' +
  '<path d="M10 50 Q20 10 100 10 Q180 10 190 50 Z" fill="#ffb300"/>' +
  '<path d="M30 46 L170 46" stroke="#fff" stroke-width="6" stroke-dasharray="14 10"/>' +
  '</svg>';

ART_SIZES.cat = [200, 200]; ART_SIZES.dog = [200, 200]; ART_SIZES.duck = [200, 200];
ART_SIZES.teddy = [200, 220]; ART_SIZES.ball = [160, 160]; ART_SIZES.balloon = [120, 196];
ART_SIZES.bike = [280, 180]; ART_SIZES.ladderBase = [520, 220]; ART_SIZES.tower = [630, 840];
ART_SIZES.window = [160, 160]; ART_SIZES.arrow = [160, 160]; ART_SIZES.blanket = [300, 90];

// Bilder für Puzzle: Fahrzeug vor Himmel und Straße, damit jedes Teil etwas zeigt.
function puzzleSvg(key) {
  var inner = ART[key].replace('<svg ', '<svg x="60" y="70" width="480" height="270" ');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">' +
    '<rect width="600" height="400" fill="#90caf9"/>' +
    '<circle cx="520" cy="70" r="42" fill="#fff59d"/>' +
    '<ellipse cx="130" cy="70" rx="70" ry="24" fill="#fff"/><ellipse cx="330" cy="50" rx="56" ry="20" fill="#fff"/>' +
    '<rect y="300" width="600" height="100" fill="#78909c"/>' +
    '<g fill="#fff"><rect x="20" y="345" width="70" height="10"/><rect x="170" y="345" width="70" height="10"/><rect x="320" y="345" width="70" height="10"/><rect x="470" y="345" width="70" height="10"/></g>' +
    '<rect y="290" width="600" height="12" fill="#66bb6a"/>' +
    inner + '</svg>';
}
var PUZZLE_KEYS = ['firetruck', 'police', 'heli', 'ladder'];

function svgUrl(svg) {
  // Phaser erwartet Base64 in data:-Adressen; Umlaute vorher als UTF-8 kodieren.
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
}

function loadArt(scene) {
  Object.keys(ART).forEach(function (k) {
    var s = ART_SIZES[k];
    scene.load.svg(k, svgUrl(ART[k]), { width: s[0], height: s[1] });
  });
  PUZZLE_KEYS.forEach(function (k) {
    scene.load.svg('pz_' + k, svgUrl(puzzleSvg(k)), { width: 600, height: 400 });
  });
}
