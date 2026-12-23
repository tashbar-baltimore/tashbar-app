/* v2/app/g8-math/exp9.js: Level 8 Math, powers and scientific notation (MATH.ALG.L09.02 on the map; 8.EE.A.1, 8.EE.A.3-4, Pre-Algebra ch. 4).
   I can use the power rules, and write big and small numbers with powers of 10. Builds on g6-math exp7 (powers in the right order).
   Story: Kiddush Levana: Eli looks up at the moon, about 384,000 km away, written 3.84 × 10⁵ km.
   Model (traditional, RULES 18): a power is repeated times (2⁵ = 2 × 2 × 2 × 2 × 2). Same base: times adds the powers,
   ÷ takes them away, a power of a power multiplies them. Each step down the powers of 10 is ÷ 10: 10⁰ = 1, 10⁻¹ = 0.1,
   2⁻³ = 1 ÷ 2³. Scientific notation: a number from 1 up to (not) 10, times a power of 10; the power counts the places
   the point moves (left: plus, right: minus).
   Kinds: pad (with the minus key and the point), pick by value (the same as, which is scientific), pick then pad (big moment), who.
   Mistake met head-on: multiplying the powers in 2³ × 2⁴ (2¹²). Big moment: five numbers from the sky.
   Two-right test (PROMPT-V6 section 4): the same-as pick offers a^(m+n), a^(mn) and (2a)^(m+n) with m + n never m × n, so
   one has the value; the scientific pick offers one number three ways (c × 10ᵏ, 10c × 10ᵏ⁻¹, c/10 × 10ᵏ⁺¹), so exactly one
   has c from 1 up to 10. Every key is checked from the screen by docs/v2-all/program/l8-checks/chkl8b.js.
   Who's right? turn: Dovid (slope9 Avrumi, line9 Binyamin, solve9 Yehuda, sys9 Tzvi). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/earth-and-moon-in-space.webp', alt: 'The earth and the moon far away in black space',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>', SQ = '<sup style="color:#e0452b">?</sup>';
  var Bl = function (t) { return t.length > 14 ? B('<span style="font-size:.5em;white-space:nowrap">' + t + '</span>') : Bs(t); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  /* 2⁵, 10⁻³: the power written up high */
  var SUP = function (n) { return String(n).replace(/-/g, '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); };
  var P = function (a, n) { return a + SUP(n); };
  /* c × 10ᵏ from digits: c is the digits with the point after the first one; the number written out with commas */
  var C = function (dg) { return dg.length > 1 ? dg[0] + '.' + dg.slice(1) : dg; };
  var OUT = function (dg, k) { var s;
    if (k >= dg.length - 1) { s = dg + new Array(k - dg.length + 2).join('0'); return s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
    if (k >= 0) return dg.slice(0, k + 1) + '.' + dg.slice(k + 1);
    return '0.' + new Array(-k).join('0') + dg; };
  var DG = function () { return PV.pick(['3', '45', '384', '27', '6', '72', '15', '9', '52', '208']); };
  /* MOVE THE POINT IN THE SKY (S1-FIX 2026-12-22, check S1): the number is written across the black sky of the picture, one digit a
     box; he moves the point with the arrows, and the line counts the places. Scientific notation: move it until the number is from
     1 up to 10 (the places are the power). Written out: move it the power's places. o = { dg: digits, p0: start, at: right place,
     say, show, n, why, done: what the number reads at the end }. Every first-try right answer adds a planet in the sky. */
  var $ = function (q) { return document.querySelector(q); };
  var pointAct = function (o) { var L = o.dg.length;
    var it = { kind: 'point', act: true, drawn: 1, ans: o.at, say: o.say, show: o.show, short: o.short, n: o.n, pay: o.pay, why: o.why, k: o.k, out: o.out, c: o.c };
    var read = function (p) { var a = o.dg.slice(0, p).join('').replace(/^0+(?=\d)/, ''), b = o.dg.slice(p).join('').replace(/0+$/, ''); return b ? a + '.' + b : a; };
    it.draw = function (sc, head, finish, quiet) { var p = o.p0;
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<p class="tf-cue">Move the point.</p><div class="runline" id="ptl"></div><div class="hopbtns"><button class="trade" id="ptL" aria-label="move the point left">◀</button><button class="trade" id="ptR" aria-label="move the point right">▶</button><button class="trade" id="ptk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var h = '<div style="position:absolute;left:3%;right:3%;top:7%;display:flex;justify-content:center;align-items:flex-end;gap:2px">';
        var lead = 0; while (lead < p - 1 && o.dg[lead] === '0') lead++; var tail = L; while (tail > p && o.dg[tail - 1] === '0') tail--;
        for (var i = 0; i < L; i++) { h += '<span style="' + (i < lead || i >= tail ? 'opacity:.25;' : '') + 'display:inline-block;min-width:1.15em;padding:2px 3px;text-align:center;background:#fff7e0;border-radius:6px;font:900 clamp(16px,3.4vw,34px)/1.2 system-ui;color:#2a1a08">' + o.dg[i] + '</span>';
          if (i === p - 1 && p < L) h += '<span style="font:900 clamp(22px,4.4vw,44px)/1 system-ui;color:#ffd23f;margin:0 1px">.</span>'; }
        $('#pvspots').innerHTML = h + '</div>';
        var d = p - o.p0; $('#ptl').innerHTML = (d ? Math.abs(d) + (Math.abs(d) === 1 ? ' place ' : ' places ') + (d < 0 ? 'left' : 'right') + ': ' : '') + '<b>' + read(p) + '</b>'; };
      $('#ptL').onclick = function () { if (p > 1) { p--; STAGE.tone([[520, .04, .06, 'triangle']]); draw(); } };
      $('#ptR').onclick = function () { if (p < L) { p++; STAGE.tone([[620, .04, .06, 'triangle']]); draw(); } };
      $('#ptk').onclick = function () { if (p === o.p0) { PV.info('Move the point first.'); return; } finish(p === o.at, read(p), $('#ptk'), it.why); };
      draw(); };
    it.auto = function (wrong) { var n = Math.abs(o.at - o.p0) - (wrong ? 1 : 0), b = o.at > o.p0 ? '#ptR' : '#ptL'; if (n < 1) { n = 1; b = o.at > o.p0 ? '#ptL' : '#ptR'; } for (var i = 0; i < n; i++) $(b).click(); setTimeout(function () { $('#ptk').click(); }, 30); };
    return it; };
  var zeros = function (n) { var a = []; for (var i = 0; i < n; i++) a.push('0'); return a; };
  var I = {
    /* scientific notation by moving the point (small: below 1) */
    pointSci: function (small) { var it = I.pointSci0(small); it.then = { kind: 'pad', n: it.k, max: 2, neg: true, say: 'Now write the power of 10.', show: Bs(it.out + ' = ' + it.c + ' × 10' + SQ), short: 'sci pow ' + it.out,
        why: 'The point moved ' + Math.abs(it.k) + ' places ' + (it.k > 0 ? 'left' : 'right') + ': <b>' + sg(it.k) + '</b>.' }; return it; },   /* REV-M8: he writes the power himself; the point alone is not the answer */
    pointSci0: function (small) { var dg = DG(), k = small ? -R(2, 5) : R(3, 8), d = dg.split(''), D, p0, at;
      if (k > 0) { D = d.concat(zeros(k + 1 - d.length)); p0 = D.length; at = 1; } else { D = zeros(-k).concat(d); p0 = 1; at = -k + 1; }
      return pointAct({ dg: D, p0: p0, at: at, say: k > 0 ? 'Put the point after the first digit.' : 'Skip the zeros. Put the point after the ' + d[0] + '.', show: Bs(OUT(dg, k)), short: 'point sci ' + OUT(dg, k), n: C(dg) + ' × 10' + SUP(k), k: k, out: OUT(dg, k), c: C(dg), pay: 'The point is in place!',
        why: (k > 0 ? 'The point goes after the first digit: ' : 'Skip the zeros. The point goes after the ' + d[0] + ': ') + C(dg) + '. It moved ' + Math.abs(k) + ' places ' + (k > 0 ? 'left' : 'right') + ', so the power is <b>' + sg(k) + '</b>: ' + C(dg) + ' × 10' + SUP(k) + '.' }); },
    /* written out by moving the point (c: 1 for 10 below zero) */
    pointStd: function (c0, k0) { var c = c0 || R(2, 9), k = k0 || PV.pick([2, 3, 4, -1, -2]), D, p0, at, out = OUT(String(c), k).replace(/,/g, '');
      if (k > 0) { D = [String(c)].concat(zeros(k)); p0 = 1; at = k + 1; } else { D = zeros(-k).concat([String(c)]); p0 = D.length; at = 1; }
      return pointAct({ dg: D, p0: p0, at: at, say: 'Write it out. Move the point.', show: Bs(c + ' × 10' + SUP(k)), short: 'point ' + c + 'e' + k, n: out, pay: out + '!',
        why: '× 10' + SUP(k) + ': the point moves ' + Math.abs(k) + ' places ' + (k > 0 ? 'right' : 'left') + ': <b>' + out + '</b>.' }); },
    pointLow: function () { return I.pointStd(1, -R(1, 3)); },
    /* a power worked out */
    val: function () { var a = PV.pick([2, 3, 5, 10]), n = a === 2 ? R(3, 8) : a === 10 ? R(2, 4) : R(2, 4);
      return { kind: 'pad', n: Math.pow(a, n), max: 5, say: 'What is it?', show: Bs(P(a, n) + ' = ' + Q), short: P(a, n),
        why: n + ' ' + a + 's times each other: <b>' + Math.pow(a, n) + '</b>.' }; },
    /* zero and below zero */
    low: function () { var a = PV.pick([2, 3, 4, 5]), n = R(1, 3), k = R(0, 2);
      if (k === 0) return { kind: 'pad', n: 1, max: 2, say: 'What is it?', show: Bs(P(a, 0) + ' = ' + Q), short: P(a, 0), why: 'Any number to the power 0 is <b>1</b>.' };
      if (k === 1) { var t = R(1, 3); return { kind: 'pad', n: Math.pow(10, -t), max: 5, dec: true, say: 'What is it? Use the point.', show: Bs(P(10, -t) + ' = ' + Q), short: P(10, -t),
        why: '1 ÷ ' + Math.pow(10, t) + ' = <b>' + Math.pow(10, -t) + '</b>.' }; }
      return { kind: 'pad', n: Math.pow(a, n), max: 3, say: 'What is the missing number?', show: Bs(P(a, -n) + ' = 1 ÷ ' + Q), short: P(a, -n), why: P(a, -n) + ' = 1 ÷ ' + P(a, n) + ' = 1 ÷ <b>' + Math.pow(a, n) + '</b>.' }; },
    /* the power rules: times adds, ÷ takes away, a power of a power multiplies */
    rule: function (k, pos) { var a = PV.pick([2, 3, 5, 7, 10]), m = R(2, 9), n = R(2, 6); k = k === undefined ? R(0, 2) : k;
      if (k === 0) return { kind: 'pad', n: m + n, max: 2, neg: true, say: 'What is the missing power?', show: Bs(P(a, m) + ' × ' + P(a, n) + ' = ' + a + SQ), short: P(a, m) + '×' + P(a, n), why: 'Times: add the powers. ' + m + ' + ' + n + ' = <b>' + (m + n) + '</b>.' };
      if (k === 1) { var d = pos ? R(n + 1, 9) : R(2, 9); return { kind: 'pad', n: d - n, max: 2, neg: true, say: 'What is the missing power?', show: Bs(P(a, d) + ' ÷ ' + P(a, n) + ' = ' + a + SQ), short: P(a, d) + '÷' + P(a, n), why: '÷: take away the powers. ' + d + ' − ' + n + ' = <b>' + sg(d - n) + '</b>.' }; }
      var p = R(2, 4), q = R(2, 4); return { kind: 'pad', n: p * q, max: 2, neg: true, say: 'What is the missing power?', show: Bs('(' + P(a, p) + ')' + SUP(q) + ' = ' + a + SQ), short: '(' + P(a, p) + ')' + SUP(q), why: 'A power of a power: multiply. ' + p + ' × ' + q + ' = <b>' + p * q + '</b>.' }; },
    /* the power rules with 10, in the sky: × 10ⁿ moves the point n right, ÷ 10ⁿ moves it n left; then he writes the power */
    rule10: function (k, pos) { var m, n, D, p0, at, show, say, ans, why; k = k === undefined ? R(0, 2) : k;
      if (k === 0) { m = R(2, 4); n = R(1, 3); ans = m + n; D = ['1'].concat(zeros(ans)); p0 = m + 1; at = ans + 1; show = P(10, m) + ' × ' + P(10, n);
        say = 'Times ' + P(10, n) + '. Move the point.'; why = 'Times ' + P(10, n) + ': ' + n + ' places right. ' + m + ' + ' + n + ' = <b>' + ans + '</b>. Times adds the powers.'; }
      else if (k === 1) { n = R(1, 3); m = R(n + 1, 6); ans = m - n; D = ['1'].concat(zeros(m)); p0 = m + 1; at = ans + 1; show = P(10, m) + ' ÷ ' + P(10, n);
        say = '÷ ' + P(10, n) + '. Move the point.'; why = '÷ ' + P(10, n) + ': ' + n + ' places left. ' + m + ' − ' + n + ' = <b>' + ans + '</b>. ÷ takes away the powers.'; }
      else { m = R(2, 3); n = R(2, 3); ans = m * n; D = ['1'].concat(zeros(ans)); p0 = 1; at = ans + 1; show = '(' + P(10, m) + ')' + SUP(n);
        say = 'Times ' + P(10, m) + ', ' + n + ' times. Move the point.'; why = n + ' times ' + m + ' places right. ' + m + ' × ' + n + ' = <b>' + ans + '</b>. A power of a power: multiply.'; }
      var it = pointAct({ dg: D, p0: p0, at: at, say: say, show: Bs(show + ' = 10' + SQ), short: 'sky ' + show, n: P(10, ans), pay: 'The point moved!', why: why });
      var big = '1' + zeros(ans).join(''); big = big.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      it.then = { kind: 'pad', n: ans, max: 2, say: 'Now write the power.', show: Bs(show + ' = ' + big + ' = 10' + SQ), short: 'sky pow ' + show, why: why };
      return it; },
    /* which is the same? */
    same: function () { var a = PV.pick([2, 3, 5]), m = R(2, 5), n = R(3, 6);
      return G4.shuf({ kind: 'pick', say: 'Which is the same?', show: Bs(P(a, m) + ' × ' + P(a, n)), opts: [P(a, m + n), P(a, m * n), P(2 * a, m + n)], right: 0, n: P(a, m + n), short: 'same ' + P(a, m) + '×' + P(a, n),
        why: 'Same base, times: add the powers. <b>' + P(a, m + n) + '</b>.' }); },
    /* the power in scientific notation (small: below 1) */
    sci: function (small) { var dg = DG(), k = small ? -R(2, 5) : R(3, 8);
      return { kind: 'pad', n: k, max: 2, neg: true, say: 'What is the power of 10?', show: Bs(OUT(dg, k) + ' = ' + C(dg) + ' × 10' + SQ), short: 'sci ' + OUT(dg, k),
        why: 'The point moves ' + Math.abs(k) + ' places ' + (k > 0 ? 'left' : 'right') + ': <b>' + sg(k) + '</b>.' }; },
    /* which is in scientific notation? */
    isSci: function () { var dg = DG(), k = R(3, 7), c = C(dg);
      var big = dg.length > 1 ? dg.slice(0, 2) + (dg.length > 2 ? '.' + dg.slice(2) : '') : dg + '0', sm = '0.' + dg;
      return G4.shuf({ kind: 'pick', say: 'Which is in scientific notation?', show: tell('All three are ' + OUT(dg, k) + '.'), opts: [c + ' × 10' + SUP(k), big + ' × 10' + SUP(k - 1), sm + ' × 10' + SUP(k + 1)], right: 0, n: c + ' × 10' + SUP(k), short: 'is sci ' + OUT(dg, k),
        why: 'The first part must be from 1 up to 10: <b>' + c + ' × 10' + SUP(k) + '</b>.' }); },
    /* written out */
    std: function () { var c = R(2, 9), k = PV.pick([2, 3, 4, -1, -2]);
      return { kind: 'pad', n: Math.round(c * Math.pow(10, k) * 1000) / 1000, max: 5, dec: k < 0, say: k < 0 ? 'Write it out. Use the point.' : 'Write it out.', show: Bs(c + ' × 10' + SUP(k) + ' = ' + Q), short: c + 'e' + k,
        why: 'Move the point ' + Math.abs(k) + ' places ' + (k > 0 ? 'right' : 'left') + ': <b>' + OUT(String(c), k).replace(/,/g, '') + '</b>.' }; },
    /* times in scientific notation */
    mul: function () { var a = R(1, 4), b = R(2, Math.floor(9 / a)), p = R(2, 6), q = R(2, 6);
      return { kind: 'pad', n: p + q, max: 2, say: 'What is the power of 10?', show: Bs('(' + a + ' × 10' + SUP(p) + ') × (' + b + ' × 10' + SUP(q) + ')') + Bs('= ' + a * b + ' × 10' + SQ), short: 'mul ' + a + ',' + p + ',' + b + ',' + q,
        why: a + ' × ' + b + ' = ' + a * b + '. Add the powers: ' + p + ' + ' + q + ' = <b>' + (p + q) + '</b>.' }; },
    /* how many times bigger? */
    times: function () { var b = R(2, 4), q = R(1, Math.floor(9 / b)), a = b * q, p = R(5, 9), s = p - R(1, 3);
      return { kind: 'pad', n: q * Math.pow(10, p - s), max: 4, say: 'How many times as big?', show: Bs(a + ' × 10' + SUP(p)) + tell('compared with') + Bs(b + ' × 10' + SUP(s)), short: 'times ' + a + 'e' + p + '/' + b + 'e' + s,
        why: a + ' ÷ ' + b + ' = ' + q + '. ' + P(10, p) + ' ÷ ' + P(10, s) + ' = ' + P(10, p - s) + '. ' + q + ' × ' + Math.pow(10, p - s) + ' = <b>' + q * Math.pow(10, p - s) + '</b>.' }; }
  };
  var LEVELS = [   /* 12 of 18 move the point in the sky (S1) */
    { name: 'Level 1: the power rules', n: 2, gen: function (k) { return [function () { return I.rule10(0); }, function () { return I.rule10(1); }, I.pointLow, function () { return I.rule(1); }, I.same, I.pointLow][k](); } },
    { name: 'Level 2: power of a power, 0 and below', n: 2, gen: function (k) { return [function () { return I.rule10(2); }, I.low, function () { return I.pointSci(1); }, I.pointStd, I.pointLow, I.pointSci][k](); } },
    { name: 'Level 3: scientific notation', n: 2, gen: function (k) { return [I.pointSci, function () { return I.pointSci(1); }, I.times, I.pointStd, function () { return I.rule(2); }, I.pointSci][k](); } }
  ];
  /* LOOK-M8: each practice question counts as seen, so the check (PV.check keeps the set with the fewest seen) does not repeat one he just did (it dealt practice 5 '72,000,000' again as check 4) */
  LEVELS.forEach(function (L) { var g = L.gen; L.gen = function () { var it = g.apply(this, arguments); try { if (PV._shown && it) PV._shown[PV.qkey(it)] = 1; } catch (e) {} return it; }; });
  var checkSet = function () { return [I.rule10(0), I.rule(2), I.low(), I.pointSci(), I.rule10(1), function () { return I.pointSci(1); }()]; };   /* REV-M8 round 3: every way taught is asked */   /* 5 of 6 in the sky; mul and times stay in Level 3 */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The moon', run: function (sc) {
    PV.show(sc, STAGE.say('Kiddush <em>Levana</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Eli looks up at the moon.</p><p>It is about 384,000 km away.</p><p>We can write it short: 3.84 × 10⁵ km.</p><p>What does 10⁵ mean?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The moon', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What is 10⁵?', show: Bs('10 × 10 × 10 × 10 × 10'), opts: ['50', '100,000', '1,000,000'], right: 1, n: '100,000',
      why: 'Five 10s times each other: <b>100,000</b>. 3.84 × 100,000 = 384,000.', pay: '100,000!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 81, max: 3, say: 'Warm-up! What is it?', show: Bs('3 × 3 × 3 × 3 = ' + Q), short: '3 × 3 × 3 × 3', why: '9 × 3 = 27. 27 × 3 = <b>81</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4500, max: 4, say: 'Warm-up! Times 1000.', show: Bs('4.5 × 1000 = ' + Q), short: '4.5 × 1000', why: 'The point moves 3 places right: <b>4500</b>.' }, 'learn', PV.go);
  } });
  /* REV-M8 round 3 (TEACH-PRACTICE-DEEPEN 1b): each way is shown, then tried together right away, one way at a time */
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a power', run: function (sc) {
    G4.worked(sc, 'A power is <em>times again and again</em>.', [Bs('2⁵'), Bs('2 × 2 × 2 × 2 × 2'), Bs('2⁵ = 32')],
      ['2 is the base. 5 is the power.', 'Five 2s, times each other.', '4, 8, 16, 32.'], 'The power says how many times.');
  } });
  S.push({ id: 'we0', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times it again and again.', false]; PV.ask(sc, I.val(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the power rules', run: function (sc) {
    G4.worked(sc, 'Same base? Times <em>adds</em> the powers.', [Bs('3⁴ × 3²'), Bs('(3 × 3 × 3 × 3) × (3 × 3)'), Bs('3⁶')],
      ['Both have base 3.', 'Four 3s and two more 3s.', 'Six 3s: 4 + 2 = 6.'], 'Times: add the powers.');
  } });
  S.push({ id: 'teach7', sec: 'learn', label: 'Watch me: times a power of 10', run: function (sc) {
    PV.playDemo(sc, '10³ × 10² = 10<em>?</em>', pointAct({ dg: ['1', '0', '0', '0', '0', '0'], p0: 4, at: 6, say: '', show: Bs('10³ × 10² = 10' + SQ), short: 'demo 10³ × 10²', n: '10⁵', pay: '', why: '' }), [
      { line: 'This is 10³: 1,000.', wait: 1600 },
      { line: 'Times 10 moves the point 1 right. Times 10² moves it 2.', sel: '#ptR', times: 2 },
      { line: 'Now it is 100,000: <b>10⁵</b>. 3 + 2 = 5.', mark: '#ptk', wait: 2400 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same base: times adds.', false]; PV.ask(sc, I.rule10(0), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: ÷ and power of a power', run: function (sc) {
    G4.worked(sc, '÷ <em>takes away</em>. A power of a power <em>multiplies</em>.', [Bs('5⁶ ÷ 5² = 5⁴'), Bs('(2³)²'), Bs('2³ × 2³ = 2⁶')],
      ['÷ takes away the powers: 6 − 2 = 4.', 'Two lots of 2³.', 'Add: 3 + 3. Or multiply: 3 × 2 = 6.'], '÷: take away. Power of a power: multiply.');
  } });
  S.push({ id: 'weD', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['÷ 10 moves the point 1 left.', true]; PV.ask(sc, I.rule10(1), 'learn', PV.go); } });
  S.push({ id: 'weP', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A power of a power: multiply.', true]; PV.ask(sc, I.rule(2), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: 0 and below', run: function (sc) {
    G4.worked(sc, 'Each step down is <em>÷ 10</em>.', [Bs('10² = 100. 10¹ = 10'), Bs('10⁰ = 1'), Bs('10⁻¹ = 0.1. 2⁻³ = 1 ÷ 8')],
      ['Down one power: ÷ 10.', '10 ÷ 10 = 1. Power 0 is always 1.', 'Below zero: 1 ÷ the power.'], 'Power 0 is 1. A minus power is 1 ÷ it.');
  } });
  S.push({ id: 'weL', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Power 0 is 1. A minus power is 1 ÷ it.', true]; PV.ask(sc, I.low(), 'learn', PV.go); } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Watch me: scientific notation', run: function (sc) {
    PV.playDemo(sc, 'Write <em>384,000</em> with a power of 10.', pointAct({ dg: ['3', '8', '4', '0', '0', '0'], p0: 6, at: 1, say: '', show: Bs('384,000'), short: 'demo 384,000', n: '3.84 × 10⁵', pay: '', why: '' }), [
      { line: 'The point is at the end: 384,000.', wait: 1600 },
      { line: 'I move it left, to just after the 3.', sel: '#ptL', times: 5 },
      { line: '3.84 is from 1 up to 10. The point moved 5 places: <b>3.84 × 10⁵</b>.', mark: '#ptk', wait: 2400 }]);
  } });
  S.push({ id: 'teach6', sec: 'learn', label: 'Watch me: a small number', run: function (sc) {
    PV.playDemo(sc, 'Write <em>0.00052</em> with a power of 10.', pointAct({ dg: ['0', '0', '0', '0', '5', '2'], p0: 1, at: 5, say: '', show: Bs('0.00052'), short: 'demo 0.00052', n: '5.2 × 10⁻⁴', pay: '', why: '' }), [
      { line: 'The number is small: 0.00052.', wait: 1600 },
      { line: 'I skip the zeros. I move the point to just after the 5.', sel: '#ptR', times: 4 },
      { line: 'It moved 4 places right, so the power is minus: <b>5.2 × 10⁻⁴</b>.', mark: '#ptk', wait: 2400 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['From 1 up to 10, then the power.', true];
    PV.ask(sc, { kind: 'who', say: '0.0005 in scientific notation?', show: Bs('0.0005'),
      opts: [{ name: 'Avrumi', say: 'It is 5 × 10⁴. Four places.', pic: PIC.avrumi }, { name: 'Dovid', say: 'It is 5 × 10⁻⁴. Small, so minus.', pic: PIC.dovid }, { name: 'Binyamin', say: 'It is 0.5 × 10⁻³. The same number.', pic: PIC.binyamin }], right: 1,
      why: 'The point moves 4 places right: <b>5 × 10⁻⁴</b>. 0.5 is less than 1, so Binyamin\'s is not scientific.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Move it left until one digit is in front. Count the places.', true]; PV.ask(sc, I.pointSci(), 'learn', PV.go); } });
  /* M8-FIX2 rev4: a small number is done together too, before Level 2 asks it */
  S.push({ id: 'weS', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Skip the zeros. Move it right until one digit is in front.', true]; PV.ask(sc, I.pointSci(1), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* REV-M8 round 2 (TEACH-PRACTICE-DEEPEN 1b): the Sky Bridges follows, so no big moment, What went wrong or mixed review: the short try, then the check */
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times <em>adds</em> powers. ÷ <em>takes away</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your numbers from the sky', home: 'Find a big number. Write it with a power of 10.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every first-try right answer adds a planet in the black sky, under the number */
    grows: { pieces: ['/pics/ws-w-planet.webp'], size: 4, n: 12, path: [[5, 88], [52, 88], -8] } }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L09.02' }, shufPicks: true, id: 'g8-exp9', skill: 'I can use the power rules, and write big and small numbers with powers of 10.', builds: 'Level 6: powers in the right order', grower: { label: 'Stars', slots: 40 }, screens: S }); });
})();
