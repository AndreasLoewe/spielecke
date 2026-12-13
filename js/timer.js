// Spielzeit-Timer: begrenzt die Spielzeit pro Tag (Standard 30 Minuten).
// Gezählt wird nur, solange die Spielecke sichtbar ist. Gespeichert wird im Browser des Tablets.
// Eltern öffnen die Einstellungen über das Zahnrad im Startmenü (oder auf dem Pausenbild) und lösen dafür eine Rechenaufgabe.
var Spielzeit = (function () {
  var KEY_EINST = 'spielecke-timer', KEY_ZEIT = 'spielecke-spielzeit';
  var SATZ_WARNUNG = 'Noch fünf Minuten, dann macht die Spielecke Pause.';
  var SATZ_ENDE = 'Genug gespielt für heute! Die Feuerwehr macht jetzt Pause. Bis morgen!';
  var einst = lesen(KEY_EINST, { an: true, minuten: 30 });
  var zeit = lesen(KEY_ZEIT, {});
  var gesperrt = false, overlay = null, zahnrad = null, letzte = Date.now();

  // Eingaben auf Pausenbild, Zahnrad und Dialog nicht ans Spiel darunter weitergeben.
  function abschirmen(el) {
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'].forEach(function (n) { el.addEventListener(n, function (e) { e.stopPropagation(); }); });
  }
  function lesen(k, d) { try { return Object.assign(d, JSON.parse(localStorage.getItem(k)) || {}); } catch (e) { return d; } }
  function speichern() { try { localStorage.setItem(KEY_EINST, JSON.stringify(einst)); localStorage.setItem(KEY_ZEIT, JSON.stringify(zeit)); } catch (e) {} }
  function heute() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function tagPruefen() { if (zeit.tag !== heute()) { zeit = { tag: heute(), ms: 0, extra: 0, gewarnt: false }; speichern(); } }
  function grenzeMs() { return (einst.minuten + (zeit.extra || 0)) * 60000; }
  function restMs() { tagPruefen(); return Math.max(0, grenzeMs() - zeit.ms); }

  function ticken() {
    var jetzt = Date.now(), d = Math.min(jetzt - letzte, 5000);
    letzte = jetzt;
    tagPruefen();
    if (gesperrt) { if (!einst.an || restMs() > 0) entsperren(); return; }
    if (!einst.an || document.visibilityState !== 'visible') return;
    zeit.ms += d;
    speichern();
    var rest = restMs();
    if (rest <= 5 * 60000 && rest > 0 && !zeit.gewarnt && grenzeMs() > 6 * 60000) { zeit.gewarnt = true; speichern(); Voice.say(SATZ_WARNUNG); }
    if (rest <= 0) sperren(true);
  }

  // ---------- Pausenbild ----------
  function sperren(ansagen) {
    gesperrt = true; speichern();
    if (window.Sound && Sound.stopAll) Sound.stopAll();
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'spielzeitPause';
      overlay.innerHTML = '<img alt="" src="' + svgUrl(ART.firetruck) + '"><h1>Genug gespielt für heute!</h1><p>Bis morgen!</p>';
      abschirmen(overlay);
      document.body.appendChild(overlay);
    }
    overlay.style.display = 'flex';
    zahnradZeigen(true);
    if (ansagen) setTimeout(function () { Voice.say(SATZ_ENDE); }, 400);
  }
  function entsperren() {
    gesperrt = false;
    if (overlay) overlay.style.display = 'none';
  }

  // ---------- Zahnrad und Eltern-Einstellungen ----------
  function zahnradZeigen(an) {
    if (!zahnrad) {
      zahnrad = document.createElement('button');
      zahnrad.id = 'spielzeitZahnrad';
      zahnrad.setAttribute('aria-label', 'Einstellungen für Eltern');
      zahnrad.textContent = '⚙';
      abschirmen(zahnrad);
      zahnrad.addEventListener('click', elternFrage);
      document.body.appendChild(zahnrad);
    }
    zahnrad.style.display = an ? 'block' : 'none';
  }
  function dialog(html) {
    var d = document.getElementById('spielzeitDialog');
    if (!d) {
      d = document.createElement('div'); d.id = 'spielzeitDialog';
      abschirmen(d);
      document.body.appendChild(d);
    }
    d.innerHTML = '<div class="karte">' + html + '</div>';
    d.style.display = 'flex';
    return d;
  }
  function schliessen() { var d = document.getElementById('spielzeitDialog'); if (d) d.style.display = 'none'; }
  function elternFrage() {
    var a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
    var d = dialog('<h2>Für Eltern</h2><p>Was ist ' + a + ' × ' + b + '?</p><input id="szAntwort" type="number" inputmode="numeric" autocomplete="off">' +
      '<div class="knoepfe"><button id="szAbbrechen">Abbrechen</button><button id="szOk" class="haupt">OK</button></div>');
    var feld = d.querySelector('#szAntwort');
    feld.focus();
    d.querySelector('#szAbbrechen').onclick = schliessen;
    function pruefen() { if (parseInt(feld.value, 10) === a * b) einstellungen(); else schliessen(); }
    d.querySelector('#szOk').onclick = pruefen;
    feld.onkeydown = function (e) { if (e.key === 'Enter') pruefen(); };
  }
  function mmss(ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function einstellungen() {
    tagPruefen();
    var d = dialog('<h2>Spielzeit</h2>' +
      '<label class="zeile"><input type="checkbox" id="szAn"' + (einst.an ? ' checked' : '') + '> Spielzeit begrenzen</label>' +
      '<label>Minuten pro Tag: <b id="szMinWert">' + einst.minuten + '</b></label><input type="range" id="szMin" min="5" max="120" step="5" value="' + einst.minuten + '">' +
      '<p>Heute gespielt: <b>' + mmss(zeit.ms) + '</b> · übrig: <b id="szRest">' + mmss(restMs()) + '</b>' + (zeit.extra ? ' (inkl. ' + zeit.extra + ' Min. extra)' : '') + '</p>' +
      '<div class="knoepfe"><button id="szPlus">+10 Min. heute</button><button id="szReset">Heute auf 0 setzen</button></div>' +
      '<div class="knoepfe"><button id="szFertig" class="haupt">Fertig</button></div>');
    d.querySelector('#szMin').oninput = function () { einst.minuten = +this.value; d.querySelector('#szMinWert').textContent = einst.minuten; speichern(); };
    d.querySelector('#szAn').onchange = function () { einst.an = this.checked; speichern(); };
    d.querySelector('#szPlus').onclick = function () { zeit.extra = (zeit.extra || 0) + 10; zeit.gewarnt = false; speichern(); einstellungen(); };
    d.querySelector('#szReset').onclick = function () { zeit.ms = 0; zeit.extra = 0; zeit.gewarnt = false; speichern(); einstellungen(); };
    d.querySelector('#szFertig').onclick = function () {
      schliessen();
      if (gesperrt && (!einst.an || restMs() > 0)) entsperren();
      else if (!gesperrt && einst.an && restMs() <= 0) sperren(false);
    };
  }

  function start(game) {
    var css = document.createElement('style');
    css.textContent =
      '#spielzeitPause{position:fixed;inset:0;z-index:50;display:none;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(#1a237e,#3949ab);color:#fff;font-family:system-ui,sans-serif;text-align:center}' +
      '#spielzeitPause img{width:min(50vw,420px)}#spielzeitPause h1{font-size:min(7vw,56px);margin:20px 0 6px;color:#ffeb3b}#spielzeitPause p{font-size:min(5vw,36px);margin:0}' +
      '#spielzeitZahnrad{position:fixed;right:10px;bottom:10px;z-index:60;width:44px;height:44px;border:0;border-radius:22px;background:rgba(255,255,255,.35);color:#fff;font-size:26px;line-height:44px;padding:0;display:none}' +
      '#spielzeitDialog{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.5);font-family:system-ui,sans-serif}' +
      '#spielzeitDialog .karte{background:#fff;border-radius:16px;padding:20px 24px;width:min(90vw,420px);color:#263238;font-size:18px}' +
      '#spielzeitDialog h2{margin:0 0 10px;color:#1565c0}#spielzeitDialog input[type=number]{font-size:24px;width:100%;box-sizing:border-box;padding:8px}#spielzeitDialog input[type=range]{width:100%}' +
      '#spielzeitDialog label{display:block;margin:10px 0 4px}#spielzeitDialog .knoepfe{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}' +
      '#spielzeitDialog button{flex:1;font-size:17px;padding:10px;border:0;border-radius:10px;background:#e3f2fd;color:#1565c0}#spielzeitDialog button.haupt{background:#1565c0;color:#fff}';
    document.head.appendChild(css);
    tagPruefen();
    if (einst.an && restMs() <= 0) sperren(false);
    setInterval(ticken, 1000);
    document.addEventListener('visibilitychange', function () { letzte = Date.now(); speichern(); });
    // Zahnrad nur im Startmenü (und auf dem Pausenbild) zeigen.
    setInterval(function () { if (!gesperrt) zahnradZeigen(game.scene.isActive('Menu')); }, 500);
  }

  return { start: start, restMs: restMs, gesperrt: function () { return gesperrt; }, SAETZE: [SATZ_WARNUNG, SATZ_ENDE], _sperren: sperren, _einst: einst, _zeit: function () { return zeit; } };
})();
