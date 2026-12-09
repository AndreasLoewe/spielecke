// Geräusche (selbst erzeugt, keine Audiodateien) und Sprachansagen.
var Sound = (function () {
  var ctx = null, master = null, muted = false;
  var sirenNodes = null, hissNodes = null;

  function ac() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, vol) {
    var c = ac(); if (!c || muted) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    var t = c.currentTime + (start || 0);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.4, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function noiseBuffer(c) {
    var len = c.sampleRate * 1, b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }

  return {
    unlock: function () { ac(); },
    context: function () { return ac(); },
    isMuted: function () { return muted; },
    tap: function () { tone(660, 0, 0.12, 'triangle', 0.3); },
    pop: function () { tone(520, 0, 0.1, 'square', 0.15); tone(880, 0.06, 0.15, 'triangle', 0.25); },
    wrong: function () { tone(300, 0, 0.25, 'triangle', 0.3); tone(240, 0.2, 0.35, 'triangle', 0.3); },
    success: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.12, 0.35, 'triangle', 0.35); });
    },
    flip: function () { tone(900, 0, 0.06, 'sine', 0.2); },
    // Martinshorn: zwei Töne im Wechsel, läuft bis sirenStop().
    sirenStart: function () {
      var c = ac(); if (!c || muted || sirenNodes) return;
      var o = c.createOscillator(), g = c.createGain();
      o.type = 'sawtooth';
      g.gain.value = 0.08;
      var t = c.currentTime;
      for (var i = 0; i < 120; i++) o.frequency.setValueAtTime(i % 2 ? 585 : 440, t + i * 0.65);
      o.connect(g); g.connect(master); o.start();
      sirenNodes = { o: o, g: g };
    },
    sirenStop: function () {
      if (!sirenNodes) return;
      try { sirenNodes.o.stop(); } catch (e) {}
      sirenNodes = null;
    },
    // Wasserrauschen beim Löschen.
    hissStart: function () {
      var c = ac(); if (!c || muted || hissNodes) return;
      var s = c.createBufferSource(); s.buffer = noiseBuffer(c); s.loop = true;
      var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.7;
      var g = c.createGain(); g.gain.value = 0.12;
      s.connect(f); f.connect(g); g.connect(master); s.start();
      hissNodes = { s: s };
    },
    hissStop: function () {
      if (!hissNodes) return;
      try { hissNodes.s.stop(); } catch (e) {}
      hissNodes = null;
    },
    stopAll: function () { this.sirenStop(); this.hissStop(); Voice.stop(); }
  };
})();

// Sprachansagen: zuerst eigene Aufnahmen (Clips), sonst die eingebaute Sprachausgabe des Tablets.
// Voice.say('Satz') oder Voice.say(['Baustein 1', 'Baustein 2']): Bausteine werden nacheinander
// abgespielt, wenn es für alle eine Aufnahme gibt; sonst spricht die Tablet-Stimme den ganzen Satz.
var Clips = (function () {
  var cache = {};        // Schlüssel -> AudioBuffer oder null
  var loader = null;     // function(schluessel) -> Promise<ArrayBuffer|null>, setzt der Speicher
  function key(text) {
    return String(text).toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  return {
    key: key,
    setLoader: function (fn) { loader = fn; cache = {}; },
    forget: function (k) { delete cache[k]; },
    // Sofortige Antwort ohne Warten: AudioBuffer, null (keine Aufnahme) oder undefined (noch unbekannt).
    peek: function (text) {
      if (!loader) return null;
      var k = key(text);
      return k in cache ? cache[k] : undefined;
    },
    // Liefert ein AudioBuffer oder null (keine Aufnahme vorhanden).
    get: function (text) {
      var k = key(text);
      if (k in cache) return Promise.resolve(cache[k]);
      var c = Sound.context();
      if (!loader || !c) return Promise.resolve(null);
      return Promise.resolve(loader(k)).then(function (data) {
        if (!data) return null;
        return new Promise(function (ok) {
          c.decodeAudioData(data.slice(0), ok, function () { ok(null); });
        });
      }).catch(function () { return null; }).then(function (buf) { cache[k] = buf || null; return cache[k]; });
    }
  };
})();

var Voice = (function () {
  var voice = null, token = 0, playing = [];
  function pick() {
    if (!window.speechSynthesis) return;
    var vs = speechSynthesis.getVoices();
    voice = vs.filter(function (v) { return /^de/i.test(v.lang) && /google|anna|petra|helena|katja/i.test(v.name); })[0] ||
      vs.filter(function (v) { return /^de/i.test(v.lang); })[0] || null;
  }
  if (window.speechSynthesis) {
    pick();
    speechSynthesis.onvoiceschanged = pick;
  }
  function speak(text) {
    if (!window.speechSynthesis) return;
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    if (voice) u.voice = voice;
    u.rate = 0.95;
    u.pitch = 1.1;
    speechSynthesis.speak(u);
  }
  function stop() {
    token++;
    playing.forEach(function (s) { try { s.stop(); } catch (e) {} });
    playing = [];
    if (window.speechSynthesis) speechSynthesis.cancel();
  }
  function play(bufs) {
    var c = Sound.context(); if (!c) return;
    var t = c.currentTime + 0.02;
    bufs.forEach(function (b) {
      var s = c.createBufferSource();
      s.buffer = b;
      s.connect(c.destination);
      s.start(t);
      t += b.duration + 0.05;
      playing.push(s);
    });
  }
  return {
    say: function (parts, interrupt) {
      if (!Array.isArray(parts)) parts = [parts];
      parts = parts.filter(function (p) { return p; });
      var text = parts.join(' ');
      if (interrupt !== false) stop();
      var my = ++token;
      // Alles schon bekannt: sofort reagieren (wichtig fürs iPad, das Sprache nur direkt nach dem Tippen erlaubt).
      var known = parts.map(function (p) { return Clips.peek(p); });
      if (known.every(function (b) { return b !== undefined; })) {
        if (Sound.isMuted()) return;
        if (known.every(function (b) { return b; })) play(known); else speak(text);
        return;
      }
      Promise.all(parts.map(function (p) { return Clips.get(p); })).then(function (bufs) {
        if (my !== token || Sound.isMuted()) return;
        if (bufs.every(function (b) { return b; })) play(bufs);
        else speak(text);
      });
    },
    stop: stop
  };
})();

var ZAHLWORT = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
