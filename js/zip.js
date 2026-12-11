// ZIP-Datei bauen (ohne Kompression, braucht keine Bibliothek). Für Aufnahmeseite und Editor.
var CRC = (function () { var t = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u) { var c = 0xffffffff; for (var i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function zip(dateien) {   // dateien: [{name, daten: Uint8Array}]
  var teile = [], zentral = [], ofs = 0, enc = new TextEncoder();
  dateien.forEach(function (f) {
    var n = enc.encode(f.name), crc = crc32(f.daten), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
    h.setUint32(14, crc, true); h.setUint32(18, f.daten.length, true); h.setUint32(22, f.daten.length, true); h.setUint16(26, n.length, true);
    teile.push(h.buffer, n, f.daten);
    var z = new DataView(new ArrayBuffer(46));
    z.setUint32(0, 0x02014b50, true); z.setUint16(4, 20, true); z.setUint16(6, 20, true); z.setUint16(8, 0x0800, true);
    z.setUint32(16, crc, true); z.setUint32(20, f.daten.length, true); z.setUint32(24, f.daten.length, true); z.setUint16(28, n.length, true);
    z.setUint32(42, ofs, true);
    zentral.push(z.buffer, n);
    ofs += 30 + n.length + f.daten.length;
  });
  var groesse = zentral.reduce(function (s, b) { return s + b.byteLength; }, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, dateien.length, true); e.setUint16(10, dateien.length, true);
  e.setUint32(12, groesse, true); e.setUint32(16, ofs, true);
  return new Blob(teile.concat(zentral, [e.buffer]), { type: 'application/zip' });
}
