/* KESER SOUNDS (M. Heinemann 2026-12-10: "more sound and better sound and more variation of the chimes").
   One sound kit for every screen, drawn by code (no sound files): soft bells, a glass chime, a little harp and a marimba.
   Every right answer plays a different short tune, and the tunes climb a little higher as her streak grows.
   SND.tap() · SND.right() · SND.wrong() · SND.win() · SND.levelup() · SND.gem(big)   (the Kodesh lab calls SND[name]())
   The sound button on her world page turns all of it off (localStorage keser.sound = '0'). */
(function () {
  if (window.SND && window.SND.keser) return;
  var ac = null, out = null, streak = 0, last = -1;
  function on() { try { return localStorage.getItem('keser.sound') !== '0'; } catch (e) { return true; } }
  function ctx() {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)();
      /* a soft room echo so the chimes ring instead of beep */
      out = ac.createGain(); out.gain.value = 0.9; out.connect(ac.destination);
      var d = ac.createDelay(), fbk = ac.createGain(), wet = ac.createGain(), lp = ac.createBiquadFilter();
      d.delayTime.value = 0.16; fbk.gain.value = 0.28; wet.gain.value = 0.22; lp.type = 'lowpass'; lp.frequency.value = 3200;
      out.connect(d); d.connect(lp); lp.connect(fbk); fbk.connect(d); lp.connect(wet); wet.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
    return ac; }
  var hz = function (semi) { return 523.25 * Math.pow(2, semi / 12); };   /* 0 = C5 */
  /* the instruments: each is a list of [partial, loudness, ring time] */
  var INST = {
    bell:    { p: [[1, 1, 1.4], [2, .45, .9], [2.76, .3, .6], [5.4, .12, .3]], a: .004, v: .07 },
    glass:   { p: [[1, 1, 1.1], [3, .3, .5], [4.1, .18, .35]], a: .002, v: .06 },
    harp:    { p: [[1, 1, .7], [2, .35, .4], [3, .15, .25]], a: .002, v: .08, w: 'triangle' },
    marimba: { p: [[1, 1, .45], [4, .25, .12], [10, .06, .05]], a: .003, v: .09 },
    music:   { p: [[1, 1, .9], [2, .5, .6], [3, .25, .4], [4.2, .1, .2]], a: .003, v: .06 } };
  function note(inst, semi, when, vol) {
    var I = INST[inst] || INST.bell, c = ac, t = c.currentTime + (when || 0), f = hz(semi);
    I.p.forEach(function (pp) { var o = c.createOscillator(), g = c.createGain(), peak = I.v * pp[1] * (vol || 1);
      o.type = pp[0] === 1 && I.w ? I.w : 'sine'; o.frequency.value = f * pp[0];
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + I.a); g.gain.exponentialRampToValueAtTime(0.0001, t + pp[2]);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + pp[2] + 0.05); }); }
  function tune(inst, notes, gap, base, vol) { notes.forEach(function (n, i) { if (n != null) note(inst, base + n, i * gap, vol); }); }
  function play(f) { if (!on()) return; try { ctx(); f(); } catch (e) {} }
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  /* short happy tunes on the five friendly notes (do re mi so la), never the same one twice in a row */
  var RIGHT = [[0, 4, 7], [7, 4, 7, 12], [0, 7, 12], [4, 7, 9], [2, 4, 7], [9, 7, 12], [0, 2, 4, 7], [7, 9, 12, 16], [12, 7, 4, 7], [4, 9], [0, 4, 7, 9, 12], [7, 12, 14]];
  var WIN = [[0, 4, 7, 12, 7, 12, 16], [0, 2, 4, 7, 9, 12, null, 16], [12, 7, 9, 4, 7, 12, 16, 19], [0, 7, 4, 9, 7, 12, 19]];
  var SND = {
    keser: true,
    get on() { return on(); },
    tap: function () { play(function () { note(pick(['glass', 'marimba']), pick([12, 14, 16, 19]), 0, .45); }); },
    right: function () { streak++; play(function () {
      var i; do { i = Math.floor(Math.random() * RIGHT.length); } while (i === last && RIGHT.length > 1); last = i;
      var up = Math.min(streak - 1, 6), inst = pick(['bell', 'glass', 'harp', 'marimba', 'music']);
      tune(inst, RIGHT[i], inst === 'marimba' ? .085 : .1, [0, 2, 4, 5, 7, 7, 9][up], 1);
      if (streak > 1 && streak % 5 === 0) tune('glass', [19, 24, 28], .07, 0, .6);   /* a sparkle every 5 in a row */ }); },
    wrong: function () { streak = 0; play(function () { tune('marimba', [-5, -8], .14, 0, .7); }); },
    win: function () { play(function () { var inst = pick(['bell', 'harp', 'music']); tune(inst, pick(WIN), .11, 0, 1); tune('glass', [24, 28, 31], .09, 0, .4); }); },
    levelup: function () { play(function () { tune('glass', [0, 4, 7, 12, 16, 19, 24], .06, 7, .6); tune(pick(['bell', 'music']), [0, 4, 7, 12], .0, 0, .9); tune('bell', [12, 16, 19, 24], .16, 0, .8); }); },
    gem: function (big) { play(function () { if (big) tune('glass', pick([[12, 16, 19, 24], [7, 12, 16, 19, 24], [16, 19, 24, 28]]), .07, 0, .8);
      else tune('glass', pick([[19, 24], [16, 24], [24, 28], [19, 26]]), .06, 0, .55); }); }
  };
  window.SND = SND;
})();
