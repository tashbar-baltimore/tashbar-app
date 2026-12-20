/* v2/app/g8-math/est9.js: Level 8 Math, estimate a square root between two whole numbers (MATH.NUM.L09.03 on the map; 8.NS.A.2, Pre-Algebra ch. 9).
   I can tell which two whole numbers a square root sits between, and which one it is nearer. Builds on g8-math root9 (square roots).
   Story: Abba buys square rugs for the patio; each rug's area is known, its side is a square root.
   Model (traditional, RULES 18): find the perfect squares on each side: 49 < 50 < 64, so 7 < √50 < 8. It is nearer the square that
   is nearer: 50 is 1 from 49 and 14 from 64, so √50 is nearer 7. To a tenth: try 7.1 × 7.1 = 50.41, a little over: about 7.1.
   Kinds: pad (the whole number below or above, the nearest whole number), pick (the pair, the nearest tenth), who.
   Two-right test (PROMPT-V6 section 4): n is never a perfect square, so only one pair fits; 'nearest whole' is never a tie (n is a
   whole number, and the halfway point k² + k + ½ is not); the tenth pick's choices are 0.2 or more apart and only the right one is
   nearest (checked from the screen by docs/v2-all/program/l8-checks/chkl8d.js).
   Mistake met head-on: halving (√50 between 24 and 26). Big moment: five square rugs.
   Who's right? turn: Tzvi (root9 Binyamin, real9 Yehuda; rep9 Dovid, pyth9 Avrumi). Oops: Avrumi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/core-math-meas0502-today.webp', alt: 'A father unrolls a rug on a patio while two boys set up a small picket fence',
    tzvi: '/pics/core-c45-cast-tzvi.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  /* n between k² and (k+1)², never a square itself */
  var nsq = function (lo, hi) { var k = R(lo, hi), n = R(k * k + 1, (k + 1) * (k + 1) - 1); return { n: n, k: k, near: n - k * k < (k + 1) * (k + 1) - n ? k : k + 1 }; };
  var pr = function (a) { return a + ' and ' + (a + 1); };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var I = {
    /* the whole number below (or above) */
    low: function () { var o = nsq(2, 13), up = kb(2, 'lo');
      return { kind: 'pad', n: up ? o.k + 1 : o.k, max: 2, say: up ? 'Fill in the whole number above.' : 'Fill in the whole number below.', show: Bs(up ? o.k + ' < √' + o.n + ' < ' + Q : Q + ' < √' + o.n + ' < ' + (o.k + 1)), short: '√' + o.n + (up ? ' above' : ' below'),
        why: o.k * o.k + ' < ' + o.n + ' < ' + (o.k + 1) * (o.k + 1) + '. So ' + o.k + ' < √' + o.n + ' < ' + (o.k + 1) + ': <b>' + (up ? o.k + 1 : o.k) + '</b>.' }; },
    /* which two? the right pair, the pair below or above, or the halving slip */
    pair: function () { var o = nsq(3, 13), h = Math.floor(o.n / 2), slips = [pr(o.k - 1), pr(o.k + 1), (h - 1) + ' and ' + (h + 1)].filter(function (s) { return s !== pr(o.k); }).sort(function () { return Math.random() - .5; }).slice(0, 2);
      return G4.shuf({ kind: 'pick', say: 'Which two whole numbers is it between?', show: Bs('√' + o.n), opts: [pr(o.k)].concat(slips), right: 0, n: pr(o.k), short: 'pair √' + o.n,
        why: o.k + ' × ' + o.k + ' = ' + o.k * o.k + ' and ' + (o.k + 1) + ' × ' + (o.k + 1) + ' = ' + (o.k + 1) * (o.k + 1) + '. ' + o.n + ' is between: <b>' + pr(o.k) + '</b>.' }); },
    /* the nearest whole number */
    near: function () { var o = nsq(2, 12), a = o.n - o.k * o.k, b = (o.k + 1) * (o.k + 1) - o.n;
      return { kind: 'pad', n: o.near, max: 2, say: 'Which whole number is it nearest?', show: Bs('√' + o.n + ' ≈ ' + Q), short: 'nearest √' + o.n,
        why: o.n + ' is ' + a + ' from ' + o.k * o.k + ' and ' + b + ' from ' + (o.k + 1) * (o.k + 1) + '. Nearer ' + (a < b ? o.k * o.k : (o.k + 1) * (o.k + 1)) + ': <b>' + o.near + '</b>.' }; },
    /* to a tenth: the right tenth and two 0.2-0.4 away */
    tenth: function () { var o, t; do { o = nsq(2, 9); t = Math.round(Math.sqrt(o.n) * 10) / 10; } while (Math.abs(Math.sqrt(o.n) * 10 % 1 - 0.5) < 0.08);
      var w = PV.pick([[-0.3, 0.3], [-0.2, -0.4], [0.2, 0.4]]), f = function (v) { return (Math.round(v * 10) / 10).toFixed(1); };
      return G4.shuf({ kind: 'pick', say: 'Which is nearest to it?', show: Bs('√' + o.n), opts: [f(t), f(t + w[0]), f(t + w[1])], right: 0, n: f(t), short: 'tenth √' + o.n,
        why: f(t) + ' × ' + f(t) + ' = ' + (t * t).toFixed(2) + ', close to ' + o.n + ': <b>' + f(t) + '</b>.' }); },
    /* the side of a square rug */
    rug: function () { var o = nsq(3, 12), up = kb(2, 'rg');
      return { kind: 'pad', n: up ? o.k + 1 : o.k, max: 2, say: up ? 'The whole foot just above?' : 'The whole foot just below?', show: tell('A square rug covers ' + o.n + ' square feet. Its side is √' + o.n + ' feet.') + Bs(up ? o.k + ' < √' + o.n + ' < ' + Q : Q + ' < √' + o.n + ' < ' + (o.k + 1)), short: 'rug ' + o.n,
        why: o.k * o.k + ' < ' + o.n + ' < ' + (o.k + 1) * (o.k + 1) + ': between ' + o.k + ' and ' + (o.k + 1) + ' feet. <b>' + (up ? o.k + 1 : o.k) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: the squares on each side', n: 6, gen: function (k) { return [I.low, I.pair, I.low, I.rug, I.pair, I.low][k](); } },
    { name: 'Level 2: which one is nearer?', n: 6, gen: function (k) { return [I.near, I.pair, I.near, I.rug, I.near, I.low][k](); } },
    { name: 'Level 3: to a tenth', n: 6, gen: function (k) { return [I.tenth, I.near, I.tenth, I.rug, I.pair, I.tenth][k](); } }
  ];
  var checkSet = function () { return [I.low(), I.pair(), I.near(), I.rug(), I.tenth(), I.near()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Square rugs', run: function (sc) {
    PV.show(sc, STAGE.say('Abba\'s <em>square rug</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Abba buys a square rug for the patio.</p><p>It covers 50 square feet.</p><p>How long is each side?</p><p>7 × 7 is 49. 8 × 8 is 64.</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Square rugs', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'About how long is a side?', show: tell('The rug covers 50 square feet.'), opts: ['A bit more than 7 feet', 'A bit less than 7 feet', 'About 25 feet'], right: 0, n: 'a bit more than 7',
      why: '7 × 7 = 49, just under 50. So a bit <b>more than 7</b>.', pay: 'A bit more than 7!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! What is the square root?', show: Bs('√144 = ' + Q), short: '√144', why: '12 × 12 = 144: <b>12</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 81, max: 2, say: 'Warm-up! What is it?', show: Bs('9² = ' + Q), short: '9²', why: '9 × 9 = <b>81</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: between two', run: function (sc) {
    G4.worked(sc, 'Find the <em>squares</em> on each side.', [Bs('√50 = ?'), Bs('49 < 50 < 64'), Bs('7 < √50 < 8')],
      ['50 is not a perfect square.', '49 is just below. 64 is just above.', 'So √50 is between 7 and 8.'], 'The square below and the square above.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: which is nearer?', run: function (sc) {
    G4.worked(sc, 'Which square is <em>nearer</em>?', [Bs('49 < 50 < 64'), Bs('50 − 49 = 1 · 64 − 50 = 14'), Bs('√50 ≈ 7')],
      ['50 sits between 49 and 64.', '50 is 1 from 49, and 14 from 64.', '49 is nearer, so √50 is nearer 7.'], 'Nearer square, nearer root.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: to a tenth', run: function (sc) {
    G4.worked(sc, 'Get closer: try a <em>tenth</em>.', [Bs('√20: between 4 and 5'), Bs('4.5 × 4.5 = 20.25'), Bs('4.4 × 4.4 = 19.36'), Bs('√20 ≈ 4.5')],
      ['16 < 20 < 25.', '4.5 makes 20.25: a little too big.', '4.4 makes 19.36: too small, and further away.', '20.25 is nearer 20. So √20 is about 4.5.'], 'Multiply the tenth by itself to check.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which square is just below?', false]; PV.ask(sc, I.low(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Times itself, not half.', true];
    PV.ask(sc, { kind: 'who', say: '√30 is between which two? Who\'s right?', show: Bs('√30'),
      opts: [{ name: 'Yehuda', say: '15 and 16. Half of 30 is 15.', pic: PIC.yehuda }, { name: 'Dovid', say: '6 and 7. 6 × 6 = 36 is close.', pic: PIC.dovid }, { name: 'Tzvi', say: '5 and 6. 25 < 30 < 36.', pic: PIC.tzvi }], right: 2,
      why: '5 × 5 = 25 and 6 × 6 = 36: <b>5 and 6</b>. Yehuda halved it. 36 is past 30, so Dovid is too high.', pay: 'Tzvi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How far is it from each square?', true]; PV.ask(sc, I.near(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Multiply each one by itself.', true]; PV.ask(sc, I.tenth(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five rugs: [area, the pair below, slips] then the nearest whole foot */
  var RUGS = [[30, 5], [60, 7], [110, 10], [22, 4], [140, 11]], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five rugs', run: function bigRun(sc) {
    var o = RUGS[bi], n = o[0], k = o[1], near = n - k * k < (k + 1) * (k + 1) - n ? k : k + 1, hd = G4.bigHead(PIC.scene, PIC.alt, 'Five square rugs for the patio.'); window.__big = { ask: true }; STAGE.item();
    var story = tell('Rug ' + (bi + 1) + ' covers ' + n + ' square feet.');
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Rug ' + (bi + 1) + ': its side is between which two?', show: story + Bs('side = √' + n), opts: [pr(k), pr(k + 1), (n / 2 - 1) + ' and ' + (n / 2 + 1)], right: 0, n: pr(k), short: 'rug ' + (bi + 1),
      why: k * k + ' < ' + n + ' < ' + (k + 1) * (k + 1) + ': <b>' + pr(k) + '</b> feet.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: near, max: 2, say: 'Rug ' + (bi + 1) + ': nearest whole foot?', show: story + Bs('√' + n + ' ≈ ' + Q), short: 'rug ' + (bi + 1) + ' nearest', pay: 'About ' + near + ' feet!',
      why: n + ' is nearer ' + near * near + ': <b>' + near + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Rug ' + (bi + 1) + ' (' + n + ' sq ft)', slip: 'about ' + near + ' ft' }); bi++; bst = 0; if (bi < RUGS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.avrumi, 'Avrumi', '√50 is between 24 and 26 ?'),
      opts: ['He halved 50. Find the squares: 49 and 64.', 'He should double 50 to 100 and use 10.', 'Nothing. 25 is half of 50, so it is right.'], right: 0, n: 'halved',
      why: '25 × 25 = 625, far past 50. A root times itself makes the number.', pay: 'Squares, not halves!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Fix it. The whole number below?', show: Bs(Q + ' < √50 < 8'), short: 'fix', why: '49 < 50: <b>7</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.pair(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 4, max: 2, neg: true, say: 'What is the cube root?', show: Bs('∛64 = ' + Q), short: '∛64', why: '4 × 4 × 4 = 64: <b>4</b>.' },
      G4.shuf({ kind: 'pick', say: 'What kind of number is it?', show: Bs('√36'), opts: ['A whole number', 'Rational, not whole', 'Irrational'], right: 0, n: 'whole', short: '√36 kind', why: '√36 = 6: <b>a whole number</b>.' }),
      { kind: 'pad', n: 3, max: 2, neg: true, say: 'What is the slope?', show: Bs('(1, 2) and (3, 8)'), short: 'slope', why: '(8 − 2) ÷ (3 − 1) = 6 ÷ 2 = <b>3</b>.' },
      { kind: 'pad', n: 5, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('3x + 4 = 19'), short: '3x + 4 = 19', why: '3x = 15. x = <b>5</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Find the <em>squares</em> on each side.', pic: PIC.scene, alt: PIC.alt, title: 'Your patio rugs', home: 'Find √40 without a calculator. Check it with one.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-est9', skill: 'I can estimate a square root: between, nearest, to a tenth.', builds: 'Level 8: square roots and cube roots', grower: { label: 'Rugs', slots: 40 }, screens: S }); });
})();
