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
    stopAll: function () { this.sirenStop(); this.hissStop(); if (window.speechSynthesis) speechSynthesis.cancel(); }
  };
})();

// Sprachansagen über die eingebaute Sprachausgabe des Tablets (Deutsch).
var Voice = (function () {
  var voice = null;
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
  return {
    say: function (text, interrupt) {
      if (!window.speechSynthesis) return;
      if (interrupt !== false) speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'de-DE';
      if (voice) u.voice = voice;
      u.rate = 0.95;
      u.pitch = 1.1;
      speechSynthesis.speak(u);
    }
  };
})();

var ZAHLWORT = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
