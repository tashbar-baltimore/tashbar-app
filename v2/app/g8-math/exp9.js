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
  var I = {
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
    rule: function (k) { var a = PV.pick([2, 3, 5, 7, 10]), m = R(2, 9), n = R(2, 6); k = k === undefined ? R(0, 2) : k;
      if (k === 0) return { kind: 'pad', n: m + n, max: 2, neg: true, say: 'What is the missing power?', show: Bs(P(a, m) + ' × ' + P(a, n) + ' = ' + a + SQ), short: P(a, m) + '×' + P(a, n), why: 'Times: add the powers. ' + m + ' + ' + n + ' = <b>' + (m + n) + '</b>.' };
      if (k === 1) { var d = R(2, 9); return { kind: 'pad', n: d - n, max: 2, neg: true, say: 'What is the missing power?', show: Bs(P(a, d) + ' ÷ ' + P(a, n) + ' = ' + a + SQ), short: P(a, d) + '÷' + P(a, n), why: '÷: take away the powers. ' + d + ' − ' + n + ' = <b>' + sg(d - n) + '</b>.' }; }
      var p = R(2, 4), q = R(2, 4); return { kind: 'pad', n: p * q, max: 2, neg: true, say: 'What is the missing power?', show: Bs('(' + P(a, p) + ')' + SUP(q) + ' = ' + a + SQ), short: '(' + P(a, p) + ')' + SUP(q), why: 'A power of a power: multiply. ' + p + ' × ' + q + ' = <b>' + p * q + '</b>.' }; },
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
  var LEVELS = [
    { name: 'Level 1: the power rules', n: 6, gen: function (k) { return [I.val, function () { return I.rule(0); }, I.same, function () { return I.rule(1); }, I.low, function () { return I.rule(2); }][k](); } },
    { name: 'Level 2: scientific notation', n: 6, gen: function (k) { return [I.sci, I.isSci, I.std, function () { return I.sci(1); }, I.low, I.std][k](); } },
    { name: 'Level 3: work with big and small', n: 6, gen: function (k) { return [I.mul, I.times, I.rule, function () { return I.sci(1); }, I.mul, I.times][k](); } }
  ];
  var checkSet = function () { return [I.rule(0), I.rule(1), I.low(), I.sci(), I.std(), I.mul()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The moon', run: function (sc) {
    PV.show(sc, STAGE.say('Kiddush <em>Levana</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Eli looks up at the moon.</p><p>It is about 384,000 km away.</p><p>Big books write it short: 3.84 × 10⁵ km.</p><p>What does 10⁵ mean?</p></div></div>');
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
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a power', run: function (sc) {
    G4.worked(sc, 'A power is <em>times again and again</em>.', [Bs('2⁵'), Bs('2 × 2 × 2 × 2 × 2'), Bs('2⁵ = 32')],
      ['2 is the base. 5 is the power.', 'Five 2s, times each other.', '4, 8, 16, 32.'], 'The power says how many times.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the power rules', run: function (sc) {
    G4.worked(sc, 'Same base? Times <em>adds</em> the powers.', [Bs('3⁴ × 3²'), Bs('(3 × 3 × 3 × 3) × (3 × 3)'), Bs('3⁶')],
      ['Both have base 3.', 'Four 3s and two more 3s.', 'Six 3s: 4 + 2 = 6.'], 'Times: add the powers.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: ÷ and power of a power', run: function (sc) {
    G4.worked(sc, '÷ <em>takes away</em>. A power of a power <em>multiplies</em>.', [Bs('5⁶ ÷ 5² = 5⁴'), Bs('(2³)²'), Bs('2³ × 2³ = 2⁶')],
      ['÷ takes away the powers: 6 − 2 = 4.', 'Two lots of 2³.', 'Add: 3 + 3. Or multiply: 3 × 2 = 6.'], '÷: take away. Power of a power: multiply.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: 0 and below', run: function (sc) {
    G4.worked(sc, 'Each step down is <em>÷ 10</em>.', [Bs('10² = 100. 10¹ = 10'), Bs('10⁰ = 1'), Bs('10⁻¹ = 0.1. 2⁻³ = 1 ÷ 8')],
      ['Down one power: ÷ 10.', '10 ÷ 10 = 1. Power 0 is always 1.', 'Below zero: 1 ÷ the power.'], 'Power 0 is 1. A minus power is 1 ÷ it.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: scientific notation', run: function (sc) {
    G4.worked(sc, 'Big and small: <em>scientific notation</em>.', [Bs('384,000'), Bs('3.84 × 10⁵'), Bs('0.0007 = 7 × 10⁻⁴')],
      ['A big number with many zeros.', 'Put the point after 3: 5 places left.', 'Small: the point moves right, so minus.'], 'From 1 up to 10, times a power of 10.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same base: times adds.', false]; PV.ask(sc, I.rule(0), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['From 1 up to 10, then the power.', true];
    PV.ask(sc, { kind: 'who', say: '0.0005 in scientific notation?', show: Bs('0.0005'),
      opts: [{ name: 'Avrumi', say: 'It is 5 × 10⁴. Four places.', pic: PIC.avrumi }, { name: 'Dovid', say: 'It is 5 × 10⁻⁴. Small, so minus.', pic: PIC.dovid }, { name: 'Binyamin', say: 'It is 0.5 × 10⁻³. The same number.', pic: PIC.binyamin }], right: 1,
      why: 'The point moves 4 places right: <b>5 × 10⁻⁴</b>. 0.5 is less than 1, so Binyamin\'s is not scientific.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the places the point moves.', true]; PV.ask(sc, I.sci(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times the first parts. Add the powers.', true]; PV.ask(sc, I.mul(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five numbers from the sky: [name, story, right way, two slips, answer] */
  var BIG = [
    ['The stars', '10⁴ × 10³ = 10ⁿ. n?', '4 + 3', ['4 × 3', '4 − 3'], 7],
    ['The galaxy', '(10²)⁴ = 10ⁿ. n?', '2 × 4', ['2 + 4', '4 − 2'], 8],
    ['The moon', 'The moon is 3.84 × 10⁵ km away. How many thousand km is that?', '3.84 × 100', ['3.84 × 1000', '3.84 × 10'], 384],
    ['The sun', 'The sun is 1.5 × 10⁸ km away. The moon is about 4 × 10⁵ km. How many times as far?', '1.5 ÷ 4 × 1000', ['4 ÷ 1.5 × 1000', '1.5 ÷ 4 × 100'], 375],
    ['A grain of sand', 'A grain is 2 × 10⁻³ m wide. How many in a row make 1 m?', '1 ÷ 0.002', ['1 ÷ 0.02', '2 × 1000 ÷ 10'], 500]
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Numbers from the sky', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five numbers from the sky.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1]);
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[2]].concat(o[3]), right: 0, n: o[2], short: 'sky ' + (bi + 1),
      why: 'The right way: <b>' + o[2] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[4], max: 3, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bl(o[2] + ' = ' + Q), short: o[2], pay: o[4] + '!', why: o[2] + ' = <b>' + o[4] + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[2] + ' = ' + o[4] }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.tzvi, 'Tzvi', '2³ × 2⁴ = 2¹² ?'),
      opts: ['He multiplied the powers. Times adds them: 2⁷.', 'He should multiply the 2s too: 4¹².', 'It is right: 3 × 4 = 12.'], right: 0, n: 'multiplied the powers',
      why: 'Three 2s and four 2s are seven 2s: 2⁷.', pay: 'Add the powers!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 128, max: 3, say: 'Fix it. What is it?', show: Bs('2³ × 2⁴ = 2⁷ = ' + Q), short: 'fix', why: '8 × 16 = <b>128</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 7, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('5x − 4 = 2x + 17'), short: '5x − 4 = 2x + 17', why: '3x − 4 = 17. 3x = 21. x = <b>7</b>.' },
      { kind: 'pad', n: -2, max: 2, neg: true, say: 'What is the slope?', show: Bs('(1, 8) and (4, 2)'), short: 'slope (1,8)(4,2)', why: '(2 − 8) ÷ (4 − 1) = −6 ÷ 3 = <b>−2</b>.' },
      { kind: 'pad', n: 4, max: 2, neg: true, say: 'Set them equal. What is x?', show: Bs('y = 3x − 2') + Bs('y = x + 6'), short: 'set 3x − 2, x + 6', why: '3x − 2 = x + 6. 2x = 8. x = <b>4</b>.' },
      { kind: 'pad', n: 75, max: 2, say: 'What percent is it?', show: Bs('18 out of 24'), short: '18 of 24', why: '18 ÷ 24 = 0.75 = <b>75</b>%.' },
      I.mul()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times <em>adds</em> powers. ÷ <em>takes away</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your numbers from the sky', home: 'Find a big number. Write it with a power of 10.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-exp9', skill: 'I can use the power rules, and write big and small numbers with powers of 10.', builds: 'Level 6: powers in the right order', grower: { label: 'Stars', slots: 40 }, screens: S }); });
})();
