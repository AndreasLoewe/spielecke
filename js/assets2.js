// Bilder für Geschichten (Bauernhof) und die Sortier-Wache. Gleicher Aufbau wie assets.js.
// Neue Figuren hier ergänzen: ART.name = '<svg …>' und ART_SIZES.name = [Breite, Höhe] (Ladegröße in Pixeln).
function svgBild(w, h, inhalt) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">' + inhalt + '</svg>';
}

ART.kuh = svgBild(200, 150,
  '<path d="M168 58 Q190 70 184 96" fill="none" stroke="#5d4037" stroke-width="5" stroke-linecap="round"/>' +
  '<circle cx="184" cy="98" r="6" fill="#5d4037"/>' +
  '<rect x="52" y="96" width="16" height="44" rx="6" fill="#eceff1"/><rect x="80" y="96" width="16" height="44" rx="6" fill="#eceff1"/>' +
  '<rect x="122" y="96" width="16" height="44" rx="6" fill="#eceff1"/><rect x="148" y="96" width="16" height="44" rx="6" fill="#eceff1"/>' +
  '<rect x="52" y="132" width="16" height="10" rx="3" fill="#4e342e"/><rect x="80" y="132" width="16" height="10" rx="3" fill="#4e342e"/>' +
  '<rect x="122" y="132" width="16" height="10" rx="3" fill="#4e342e"/><rect x="148" y="132" width="16" height="10" rx="3" fill="#4e342e"/>' +
  '<ellipse cx="110" cy="80" rx="66" ry="38" fill="#fafafa" stroke="#cfd8dc" stroke-width="3"/>' +
  '<path d="M90 50 q18 -6 22 12 q-4 18 -24 12 q-14 -10 2 -24 Z" fill="#37474f"/>' +
  '<path d="M136 70 q20 -4 22 14 q-6 16 -22 10 q-12 -12 0 -24 Z" fill="#37474f"/>' +
  '<ellipse cx="72" cy="104" rx="12" ry="8" fill="#f8bbd0"/>' +
  '<path d="M22 22 Q14 6 26 4 M58 22 Q66 6 54 4" fill="none" stroke="#ffe082" stroke-width="6" stroke-linecap="round"/>' +
  '<ellipse cx="14" cy="34" rx="12" ry="7" fill="#eceff1"/><ellipse cx="66" cy="34" rx="12" ry="7" fill="#eceff1"/>' +
  '<ellipse cx="40" cy="48" rx="28" ry="30" fill="#fafafa" stroke="#cfd8dc" stroke-width="3"/>' +
  '<ellipse cx="40" cy="68" rx="24" ry="15" fill="#f8bbd0"/>' +
  '<circle cx="32" cy="68" r="4" fill="#ad1457"/><circle cx="48" cy="68" r="4" fill="#ad1457"/>' +
  '<circle cx="30" cy="42" r="5" fill="#263238"/><circle cx="50" cy="42" r="5" fill="#263238"/>' +
  '<circle cx="31.5" cy="40.5" r="1.6" fill="#fff"/><circle cx="51.5" cy="40.5" r="1.6" fill="#fff"/>');

ART.schwein = svgBild(180, 130,
  '<path d="M156 62 q18 -4 12 10 q-8 8 -4 -6" fill="none" stroke="#ec407a" stroke-width="5" stroke-linecap="round"/>' +
  '<rect x="48" y="88" width="16" height="36" rx="6" fill="#f06292"/><rect x="72" y="92" width="16" height="32" rx="6" fill="#f06292"/>' +
  '<rect x="112" y="92" width="16" height="32" rx="6" fill="#f06292"/><rect x="134" y="88" width="16" height="36" rx="6" fill="#f06292"/>' +
  '<ellipse cx="100" cy="72" rx="62" ry="40" fill="#f8bbd0"/>' +
  '<path d="M22 22 L32 4 L46 22 Z M66 22 L56 4 L44 18 Z" fill="#f48fb1"/>' +
  '<circle cx="44" cy="52" r="32" fill="#f8bbd0"/>' +
  '<ellipse cx="32" cy="64" rx="18" ry="13" fill="#f48fb1"/>' +
  '<ellipse cx="26" cy="64" rx="3.5" ry="5" fill="#ad1457"/><ellipse cx="38" cy="64" rx="3.5" ry="5" fill="#ad1457"/>' +
  '<circle cx="36" cy="40" r="5" fill="#263238"/><circle cx="58" cy="40" r="5" fill="#263238"/>' +
  '<circle cx="37.5" cy="38.5" r="1.6" fill="#fff"/><circle cx="59.5" cy="38.5" r="1.6" fill="#fff"/>');

ART.huhn = svgBild(120, 120,
  '<path d="M48 96 L44 116 M44 116 L36 118 M44 116 L50 118 M70 96 L72 116 M72 116 L64 118 M72 116 L80 118" stroke="#f9a825" stroke-width="5" stroke-linecap="round" fill="none"/>' +
  '<path d="M96 40 Q118 46 108 72 Q100 60 92 62 Z" fill="#8d6e63"/>' +
  '<ellipse cx="62" cy="70" rx="40" ry="30" fill="#fff8e1" stroke="#d7ccc8" stroke-width="3"/>' +
  '<path d="M50 66 Q66 80 84 66" fill="none" stroke="#d7ccc8" stroke-width="4"/>' +
  '<circle cx="34" cy="38" r="20" fill="#fff8e1" stroke="#d7ccc8" stroke-width="3"/>' +
  '<path d="M24 20 q4 -12 10 -2 q4 -12 10 0 q6 -8 6 6 Z" fill="#e53935"/>' +
  '<path d="M14 38 L2 44 L14 48 Z" fill="#ffb300"/>' +
  '<path d="M18 48 q-4 10 4 12 q6 -4 2 -12 Z" fill="#e53935"/>' +
  '<circle cx="30" cy="34" r="4.5" fill="#263238"/><circle cx="31.4" cy="32.6" r="1.4" fill="#fff"/>');

ART.ei = svgBild(60, 76,
  '<ellipse cx="30" cy="42" rx="26" ry="32" fill="#fffde7" stroke="#e0c99a" stroke-width="3"/>' +
  '<ellipse cx="22" cy="30" rx="6" ry="9" fill="#fff" opacity=".8"/>');

ART.traktor = svgBild(240, 170,
  '<rect x="150" y="18" width="10" height="44" rx="3" fill="#455a64"/>' +
  '<path d="M146 18 h18 v-8 h-18 Z" fill="#263238"/>' +
  '<path d="M20 70 h120 v-52 h-70 l-20 52 Z" fill="#43a047"/>' +
  '<path d="M64 26 h66 v40 h-82 Z" fill="#b3e5fc" stroke="#2e7d32" stroke-width="5"/>' +
  '<rect x="20" y="66" width="200" height="50" rx="10" fill="#4caf50"/>' +
  '<rect x="150" y="76" width="66" height="10" rx="3" fill="#2e7d32"/>' +
  '<rect x="214" y="78" width="16" height="22" rx="4" fill="#ffee58"/>' +
  '<circle cx="70" cy="122" r="44" fill="#263238"/><circle cx="70" cy="122" r="22" fill="#ffca28"/><circle cx="70" cy="122" r="8" fill="#263238"/>' +
  '<circle cx="190" cy="136" r="28" fill="#263238"/><circle cx="190" cy="136" r="13" fill="#ffca28"/><circle cx="190" cy="136" r="5" fill="#263238"/>');

ART.scheune = svgBild(260, 240,
  '<path d="M10 100 L130 14 L250 100 Z" fill="#8d2a1f"/>' +
  '<rect x="26" y="96" width="208" height="140" fill="#c62828"/>' +
  '<path d="M26 96 L130 22 L234 96" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>' +
  '<rect x="104" y="54" width="52" height="36" fill="#ffe082" stroke="#fff" stroke-width="5"/>' +
  '<rect x="78" y="136" width="104" height="100" fill="#b71c1c" stroke="#fff" stroke-width="7"/>' +
  '<path d="M78 136 L182 236 M182 136 L78 236" stroke="#fff" stroke-width="6"/>' +
  '<rect x="128" y="136" width="4" height="100" fill="#fff"/>');

ART.sonne = svgBild(160, 160,
  '<g stroke="#ffb300" stroke-width="9" stroke-linecap="round">' +
  '<line x1="80" y1="6" x2="80" y2="26"/><line x1="80" y1="134" x2="80" y2="154"/><line x1="6" y1="80" x2="26" y2="80"/><line x1="134" y1="80" x2="154" y2="80"/>' +
  '<line x1="28" y1="28" x2="42" y2="42"/><line x1="118" y1="118" x2="132" y2="132"/><line x1="132" y1="28" x2="118" y2="42"/><line x1="28" y1="132" x2="42" y2="118"/></g>' +
  '<circle cx="80" cy="80" r="44" fill="#ffeb3b" stroke="#ffb300" stroke-width="5"/>' +
  '<circle cx="66" cy="74" r="5" fill="#5d4037"/><circle cx="94" cy="74" r="5" fill="#5d4037"/>' +
  '<path d="M64 92 Q80 106 96 92" fill="none" stroke="#5d4037" stroke-width="5" stroke-linecap="round"/>');

ART.wolke = svgBild(200, 110,
  '<g fill="#fff"><circle cx="60" cy="66" r="34"/><circle cx="104" cy="48" r="40"/><circle cx="146" cy="68" r="30"/><rect x="40" y="66" width="126" height="34" rx="17"/></g>');

ART.heu = svgBild(160, 120,
  '<rect x="8" y="18" width="144" height="96" rx="22" fill="#fbc02d"/>' +
  '<g stroke="#f57f17" stroke-width="4" stroke-linecap="round"><line x1="24" y1="40" x2="60" y2="36"/><line x1="70" y1="56" x2="120" y2="52"/><line x1="30" y1="80" x2="80" y2="84"/><line x1="96" y1="92" x2="136" y2="88"/><line x1="100" y1="30" x2="136" y2="34"/></g>' +
  '<rect x="8" y="58" width="144" height="8" fill="#e53935"/>');

ART.pfuetze = svgBild(240, 70,
  '<ellipse cx="120" cy="38" rx="114" ry="28" fill="#6d4c41"/>' +
  '<ellipse cx="96" cy="30" rx="40" ry="8" fill="#8d6e63"/><ellipse cx="160" cy="44" rx="24" ry="6" fill="#8d6e63"/>');

ART.baeuerin = svgBild(120, 220,
  '<rect x="38" y="170" width="18" height="44" rx="6" fill="#1565c0"/><rect x="64" y="170" width="18" height="44" rx="6" fill="#1565c0"/>' +
  '<ellipse cx="46" cy="214" rx="14" ry="7" fill="#4e342e"/><ellipse cx="74" cy="214" rx="14" ry="7" fill="#4e342e"/>' +
  '<rect x="14" y="96" width="16" height="60" rx="8" fill="#e53935" transform="rotate(12 22 96)"/>' +
  '<rect x="90" y="96" width="16" height="60" rx="8" fill="#e53935" transform="rotate(-12 98 96)"/>' +
  '<path d="M30 92 h60 l6 86 h-72 Z" fill="#e53935"/>' +
  '<path d="M36 112 h48 v66 h-48 Z" fill="#1e88e5"/><rect x="40" y="92" width="8" height="24" fill="#1e88e5"/><rect x="72" y="92" width="8" height="24" fill="#1e88e5"/>' +
  '<circle cx="60" cy="60" r="30" fill="#ffcc80"/>' +
  '<path d="M30 56 q-10 30 6 40 M90 56 q10 30 -6 40" fill="none" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>' +
  '<ellipse cx="60" cy="34" rx="52" ry="10" fill="#fbc02d"/><path d="M34 34 q2 -30 26 -30 q24 0 26 30 Z" fill="#fdd835"/><rect x="34" y="26" width="52" height="7" fill="#e53935"/>' +
  '<circle cx="50" cy="60" r="4.5" fill="#263238"/><circle cx="70" cy="60" r="4.5" fill="#263238"/>' +
  '<circle cx="44" cy="72" r="5" fill="#ef9a9a"/><circle cx="76" cy="72" r="5" fill="#ef9a9a"/>' +
  '<path d="M50 76 Q60 86 70 76" fill="none" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>');

ART.zaun = svgBild(300, 100,
  '<g fill="#a1887f" stroke="#6d4c41" stroke-width="3">' +
  '<rect x="0" y="34" width="300" height="12"/><rect x="0" y="66" width="300" height="12"/>' +
  '<path d="M14 96 v-74 l12 -14 l12 14 v74 Z"/><path d="M86 96 v-74 l12 -14 l12 14 v74 Z"/><path d="M158 96 v-74 l12 -14 l12 14 v74 Z"/><path d="M230 96 v-74 l12 -14 l12 14 v74 Z"/></g>');

ART.buch = svgBild(160, 130,
  '<path d="M80 22 Q46 4 10 14 V116 Q46 106 80 122 Z" fill="#fff" stroke="#1565c0" stroke-width="6" stroke-linejoin="round"/>' +
  '<path d="M80 22 Q114 4 150 14 V116 Q114 106 80 122 Z" fill="#fff" stroke="#1565c0" stroke-width="6" stroke-linejoin="round"/>' +
  '<g stroke="#90caf9" stroke-width="5" stroke-linecap="round"><line x1="24" y1="40" x2="66" y2="44"/><line x1="24" y1="60" x2="66" y2="64"/><line x1="24" y1="80" x2="56" y2="84"/>' +
  '<line x1="94" y1="44" x2="136" y2="40"/><line x1="94" y1="64" x2="136" y2="60"/><line x1="94" y1="84" x2="126" y2="80"/></g>' +
  '<path d="M118 96 l6 12 l13 2 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -2 Z" fill="#ffeb3b" stroke="#f57f17" stroke-width="2"/>');

// Sortier-Wache
ART.feuerwache = svgBild(260, 230,
  '<rect x="10" y="60" width="240" height="166" rx="6" fill="#e53935"/>' +
  '<path d="M0 66 L130 6 L260 66 Z" fill="#8d2a1f"/>' +
  '<rect x="36" y="110" width="188" height="116" rx="8" fill="#ffccbc" stroke="#b71c1c" stroke-width="6"/>' +
  '<g stroke="#e57373" stroke-width="4"><line x1="40" y1="140" x2="220" y2="140"/><line x1="40" y1="168" x2="220" y2="168"/><line x1="40" y1="196" x2="220" y2="196"/></g>' +
  '<rect x="80" y="70" width="100" height="30" rx="6" fill="#fff"/>' +
  '<text x="130" y="93" font-family="Arial" font-weight="bold" font-size="22" fill="#c62828" text-anchor="middle">112</text>' +
  '<path d="M130 30 c-12 10 -8 18 0 22 c8 -4 12 -12 0 -22 Z" fill="#ffeb3b"/>');

ART.polizeiwache = svgBild(260, 230,
  '<rect x="10" y="60" width="240" height="166" rx="6" fill="#1e88e5"/>' +
  '<path d="M0 66 L130 6 L260 66 Z" fill="#0d47a1"/>' +
  '<rect x="36" y="110" width="188" height="116" rx="8" fill="#bbdefb" stroke="#0d47a1" stroke-width="6"/>' +
  '<g stroke="#64b5f6" stroke-width="4"><line x1="40" y1="140" x2="220" y2="140"/><line x1="40" y1="168" x2="220" y2="168"/><line x1="40" y1="196" x2="220" y2="196"/></g>' +
  '<rect x="64" y="70" width="132" height="30" rx="6" fill="#fff"/>' +
  '<text x="130" y="93" font-family="Arial" font-weight="bold" font-size="20" fill="#0d47a1" text-anchor="middle">POLIZEI</text>' +
  '<path d="M130 22 l18 8 v12 c0 10 -8 16 -18 20 c-10 -4 -18 -10 -18 -20 v-12 Z" fill="#ffd54f" stroke="#fff" stroke-width="3"/>');

ART.hydrant = svgBild(100, 140,
  '<rect x="20" y="124" width="60" height="14" rx="4" fill="#9e9e9e"/>' +
  '<rect x="28" y="40" width="44" height="88" rx="8" fill="#e53935"/>' +
  '<path d="M24 44 Q50 6 76 44 Z" fill="#c62828"/><rect x="44" y="12" width="12" height="12" rx="3" fill="#c62828"/>' +
  '<rect x="8" y="62" width="22" height="22" rx="5" fill="#c62828"/><rect x="70" y="62" width="22" height="22" rx="5" fill="#c62828"/>' +
  '<circle cx="50" cy="90" r="11" fill="#b71c1c" stroke="#ffcdd2" stroke-width="3"/>');

ART.kelle = svgBild(100, 160,
  '<rect x="42" y="88" width="16" height="68" rx="6" fill="#263238"/>' +
  '<circle cx="50" cy="50" r="40" fill="#fff" stroke="#c62828" stroke-width="14"/>' +
  '<circle cx="50" cy="50" r="16" fill="#c62828"/>');

ART.schlauch = svgBild(140, 140,
  '<circle cx="66" cy="70" r="56" fill="none" stroke="#b0bec5" stroke-width="16"/>' +
  '<circle cx="66" cy="70" r="36" fill="none" stroke="#cfd8dc" stroke-width="16"/>' +
  '<circle cx="66" cy="70" r="14" fill="#90a4ae"/>' +
  '<rect x="104" y="104" width="30" height="16" rx="4" fill="#ffc107" transform="rotate(40 119 112)"/>');

Object.assign(ART_SIZES, {
  kuh: [400, 300], schwein: [360, 260], huhn: [240, 240], ei: [120, 152], traktor: [480, 340],
  scheune: [520, 480], sonne: [320, 320], wolke: [400, 220], heu: [320, 240], pfuetze: [480, 140],
  baeuerin: [240, 440], zaun: [600, 200], buch: [320, 260],
  feuerwache: [520, 460], polizeiwache: [520, 460], hydrant: [200, 280], kelle: [200, 320], schlauch: [280, 280]
});
