/* v2/app/g4-math/grid5.js: Level 4 Math, the coordinate grid: name a point and plot a point, across first, then up
   (program.json Level 4 "The coordinate grid"; 5.G.A.1-2, first quarter only).
   I can name and plot points on a grid: across first, then up.
   Builds on number lines (Levels 2-4) and g4-math/neg5 (a number line through 0); leads to Level 5 graphs.
   Story: a treasure hunt in the yeshiva yard; Rebbe drew the yard as a grid and hid five clues at grid points.
   Model: Rebbe's grid 0-10 lies on the yeshiva yard in the scene picture (seen from above); a point is (across, up). He puts the clue envelope at a crossing (plot on the scene).
   Kinds: plot (put a dot at a point; the 4th corner of a rectangle; where a walk ends), pick (name a point: the swapped pair is always a decoy;
   which letter is at a point), pad (how far apart on one line), who.
   Two-right test: points never have across = up, so the swap is always wrong; every pick's three pairs are different; letters on one grid sit at
   different points; a rectangle's 4th corner is the only crossing that closes it with square corners; distances are on one line only.
   Mistake met head-on: (5, 3) plotted for (3, 5) (up first). Big moment: the treasure hunt, five clues. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/m2-fair-map-top.webp', alt: 'The yeshiva yard seen from above: a big paved square, snowy bushes, a fence and a gate',
    clue: '/pics/kabc-pic-envelope.webp',
    end: '/pics/compass-blue-dial.webp', ealt: 'A compass with a blue dial and a red needle',
    avi: '/pics/core-f-cast-avi.webp', shmuli: '/pics/core-f-cast-shmuli.webp', eli: '/pics/core-f-cast-eli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var pr = function (p) { return '(' + p[0] + ',\u00a0' + p[1] + ')'; };
  /* a point with across != up, both 1-9 */
  var pt = function () { for (;;) { var x = R(1, 9), y = R(1, 9); if (x !== y) return [x, y]; } };
  var same = function (p, q) { return p[0] === q[0] && p[1] === q[1]; };
  /* ON THE YARD (G4-FIX 2026-12-22, check S1): Rebbe's grid lies on the paved yard in the scene picture; the clue envelope is the piece he
     puts at a point (plot on the scene), and the points he names sit on the yard too. Every first-try right answer adds a found clue on the grass. */
  var BOX = [21, 19, 79, 77];   /* the picture is square, so 58% wide = 58% high: square cells on the paved yard */
  var onYard = function (o) { o.kind = 'plot'; o.box = BOX; o.min = 0; o.max = 10; o.pin = PIC.clue; o.pinSize = 1.5; return o; };
  var yardPts = function (pts, walk) { return { box: BOX, min: 0, max: 10, pts: pts, path: walk }; };
  var I = {
    /* name a point: the swapped pair and one a step off are the decoys */
    name: function () { var p = pt(), off = R(0, 1) ? [p[0] + (p[0] < 9 ? 1 : -1), p[1]] : [p[0], p[1] + (p[1] < 9 ? 1 : -1)];
      return { kind: 'pick', say: 'Where is point A in the yard?', sceneGrid: yardPts([[p[0], p[1], 'A']]), opts: [pr(p), pr([p[1], p[0]]), pr(off)], right: 0, n: pr(p), short: 'name ' + pr(p),
        why: 'Across ' + p[0] + ' first, then up ' + p[1] + ': <b>' + pr(p) + '</b>.' }; },
    /* which letter is at a point: another letter sits at the swapped point */
    /* three dots on the yard (one at the swapped point): he puts the clue on the right one */
    which: function () { var p = pt(), sw = [p[1], p[0]], third; do { third = pt(); } while (same(third, p) || same(third, sw)); var L = mix(['A', 'B', 'C']), P = [p, sw, third];
      var lab = P.map(function (q, i) { return [q[0], q[1], L[i]]; });
      return onYard({ at: p, pts: mix(lab), say: 'The clue is at ' + pr(p) + '. Put it on the right dot.', short: 'which ' + pr(p),
        why: 'Across ' + p[0] + ', up ' + p[1] + ': dot <b>' + L[0] + '</b>. Dot ' + L[1] + ' is ' + pr(sw) + ': the numbers swapped.' }); },
    /* put a dot at a point */
    plot: function (p) { p = p || pt();
      return onYard({ at: p, say: 'Put the clue at ' + pr(p) + '.', short: 'plot ' + pr(p), why: 'Across ' + p[0] + ' first, then up ' + p[1] + '.' }); },
    /* how far apart: two points on one line */
    far: function () { var flat = R(0, 1), a = R(1, 4), b = R(6, 9), c = R(1, 9), A = flat ? [a, c] : [c, a], Bp = flat ? [b, c] : [c, b]; if (R(0, 1)) { var t = A; A = Bp; Bp = t; }
      return { kind: 'pad', n: b - a, max: 1, say: 'How many steps from A to B?', sceneGrid: yardPts([[A[0], A[1], 'A'], [Bp[0], Bp[1], 'B']]), short: pr(A) + ' to ' + pr(Bp),
        why: (flat ? 'Same up number: count across. ' : 'Same across number: count up. ') + b + ' − ' + a + ' = <b>' + (b - a) + '</b>.' }; },
    /* how far, the other way: B is k steps right of (or up from) A; he puts the clue at B */
    farAct: function () { var flat = R(0, 1), a = R(1, 4), k = R(2, 5), c = R(1, 9), A = flat ? [a, c] : [c, a], Bp = flat ? [a + k, c] : [c, a + k];
      if (same(Bp, [Bp[1], Bp[0]])) { Bp = flat ? [a + k + 1, c] : [c, a + k + 1]; k++; }
      return onYard({ at: Bp, pts: [[A[0], A[1], 'A']], say: 'The clue is ' + k + ' steps ' + (flat ? 'right of' : 'up from') + ' A. Put it there.', short: 'far ' + k + (flat ? ' right' : ' up') + ' of ' + pr(A),
        why: (flat ? 'Same up number. Across ' + a + ' + ' + k + ' = ' + (a + k) : 'Same across number. Up ' + a + ' + ' + k + ' = ' + (a + k)) + ': <b>' + pr(Bp) + '</b>.' }); },
    /* the 4th corner of a rectangle */
    corner: function () { var x1 = R(1, 4), x2 = R(6, 9), y1 = R(1, 4), y2 = R(6, 9), C = mix([[x1, y1], [x2, y1], [x2, y2], [x1, y2]]), m = C[3];
      return onYard({ at: m, pts: C.slice(0, 3).map(function (q, i) { return [q[0], q[1], 'ABC'[i]]; }), say: 'Put the clue at the 4th corner.', short: 'corner ' + pr(m),
        why: 'Its across matches one corner. Its up matches another. <b>' + pr(m) + '</b>.' }); },
    /* a walk: start, then right and up */
    walk: function () { var s = [R(0, 4), R(0, 4)], r = R(1, 5), u = R(1, 5), e = [s[0] + r, s[1] + u]; if (e[0] === e[1]) { e[1]++; u++; }
      return onYard({ at: e, pts: [[s[0], s[1], 'S']], say: 'From S, go ' + r + ' right and ' + u + ' up. Put the clue there.', short: 'walk to ' + pr(e),
        why: pr(s) + ': across ' + s[0] + ' + ' + r + ' = ' + e[0] + ', up ' + s[1] + ' + ' + u + ' = ' + e[1] + '. <b>' + pr(e) + '</b>.' }); }
  };
  var P1 = function () { return I.plot(); };
  var LEVELS = [   /* 13 of 18 on the yard (S1): plot, which, farAct, walk, corner put the clue on the scene grid */
    { name: 'Level 1: name a point', n: 6, gen: function (k) { return [I.name, P1, I.which, P1, I.name, I.which][k](); } },
    { name: 'Level 2: plot a point', n: 6, gen: function (k) { return [P1, I.farAct, I.far, I.walk, I.which, I.farAct][k](); } },
    { name: 'Level 3: shapes and walks', n: 6, gen: function (k) { return [I.corner, I.walk, I.far, I.corner, I.name, I.walk][k](); } }
  ];
  var checkSet = function () { return [I.name(), I.plot(), I.which(), I.farAct(), I.corner(), I.walk()]; };   /* 5 of 6 on the yard; naming a point stays a pick */
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The treasure hunt', run: function (sc) {
    PV.show(sc, STAGE.say('Rebbe hid five <em>clues</em> in the yard.') + '<div class="side"><p>Rebbe drew the yard as a grid.</p><p>Each clue sits at two numbers.</p></div>');
    var sp = document.getElementById('pvspots'); if (sp) sp.innerHTML = PV.sceneGrid(yardPts([]));
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The treasure hunt', run: function (sc) {
    PV.ask(sc, onYard({ at: [2, 6], say: 'Clue 1: across 2, then up 6. Put the clue there.', short: 'plot (2, 6)',
      why: 'Across 2 on the bottom, then up 6: <b>(2, 6)</b>. Across always comes first.', pay: 'Clue 1!' }), 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 1, say: 'Warm-up! How many steps from 2 to 9?', show: B('2 → 9'), short: '2 to 9', why: '9 − 2 = <b>7</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: -4, b: 1, la: '−4°', lb: '1°', n: '<', say: 'Warm-up! Compare. Tap <, = or >.', short: '−4° ? 1°', why: '−4° is below 0. <b>−4° &lt; 1°</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two numbers', run: function (sc) {
    PV.gridDemo(sc, 'A point is <em>two numbers</em>.', { box: BOX, min: 0, max: 10, pinSize: 1.5 }, [
      { line: 'Start at 0. Go across 3.', pts: [[0, 0, '']], path: [[0, 0], [3, 0]] },
      { line: 'Then go up 5.', path: [[0, 0], [3, 0], [3, 5]], pins: [[3, 5, PIC.clue]] },
      { line: 'The clue is at <b>(3, 5)</b>. Across first, then up.', pins: [[3, 5, PIC.clue]], pts: [[3, 5, 'A']] }]);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: order matters', run: function (sc) {
    PV.gridDemo(sc, '<em>(3, 5)</em> is not <em>(5, 3)</em>.', { box: BOX, min: 0, max: 10 }, [
      { line: 'A is (3, 5): across 3, up 5.', pts: [[3, 5, 'A']], path: [[0, 0], [3, 0], [3, 5]] },
      { line: 'B is (5, 3): across 5, up 3.', pts: [[3, 5, 'A'], [5, 3, 'B']], path: [[0, 0], [5, 0], [5, 3]] },
      { line: 'Same numbers, new place. The order matters: <b>across, then up</b>.', pts: [[3, 5, 'A'], [5, 3, 'B']] }]);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: how far', run: function (sc) {
    PV.gridDemo(sc, 'How far from <em>(2, 4)</em> to <em>(7, 4)</em>?', { box: BOX, min: 0, max: 10 }, [
      { line: 'Both are up 4: one line.', pts: [[2, 4, 'A'], [7, 4, 'B']] },
      { line: 'Count across from 2 to 7.', pts: [[2, 4, 'A'], [7, 4, 'B']], path: [[2, 4], [7, 4]] },
      { line: 'On one line, take away: 7 − 2 = <b>5</b> steps.', pts: [[2, 4, 'A'], [7, 4, 'B']], path: [[2, 4], [7, 4]] }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Across first. Then up.', true]; PV.ask(sc, I.name(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which number is across?', true];
    PV.ask(sc, { kind: 'who', say: 'How do you get to (2, 7)?', sceneGrid: yardPts([[2, 7, 'A']]),
      opts: [{ name: 'Shmuli', say: 'Up 2, then across 7.', pic: PIC.shmuli }, { name: 'Avi', say: 'Across 2, then up 7.', pic: PIC.avi }, { name: 'Eli', say: 'Across 3, then up 7.', pic: PIC.eli }], right: 1,
      why: 'The first number goes across: <b>across 2, then up 7</b>. Shmuli swapped the numbers. Eli went one too far.', pay: 'Avi went across first!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count across on the bottom first.', true]; PV.ask(sc, I.plot(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which number is the same?', true]; PV.ask(sc, I.far(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the treasure hunt: five clues */
  var ORD = [
    ['Clue 1', function () { var it = I.plot(); it.say = 'Clue 1 is at ' + it.short.slice(5) + '. Put it there.'; return it; }],
    ['Clue 2', function () { var it = I.name(); it.say = 'Clue 2 is at A. Where?'; return it; }],
    ['Clue 3', function () { return I.walk(); }],
    ['Clue 4', function () { var it = I.corner(); it.say = 'Clue 4 closes the rectangle. Put it there.'; return it; }],
    ['Clue 5', function () { var it = I.farAct(); it.say = 'The last clue: ' + it.say.replace('The clue is ', ''); return it; }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The treasure hunt', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.clue, 'A closed envelope', 'Five clues. Find every one.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': found!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid put (3, 5) here. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', 'Is this (3,\u00a05)?'), sceneGrid: { box: BOX, min: 0, max: 10, pinSize: 1.5, pins: [[5, 3, PIC.clue]] },
      opts: ['He went up 3 first. Go across 3, then up 5.', 'He is right: the numbers are 3 and 5.', 'He should go across 5, then up 5.'], right: 0, n: 'went up first',
      why: 'His dot is across 5, up 3: (5, 3). Across comes first.', pay: 'Across first!' }, 'learn', function () {
      PV.ask(sc, onYard({ at: [3, 5], say: 'Fix it. Put the clue at (3, 5).', short: 'plot (3, 5)', why: 'Across 3, then up 5.' }), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'sign', a: -7, b: -2, la: '−7°', lb: '−2°', n: '<', say: 'Compare. Tap <, = or >.', short: '−7° ? −2°', why: '−7° is lower: <b>−7° &lt; −2°</b>.' },
      { kind: 'pad', n: 30, max: 2, say: 'Find the perimeter.', show: B('a 9 ft by 6 ft rug'), short: 'perimeter 9 × 6', why: '9 + 6 + 9 + 6 = <b>30</b> feet.' },
      I.name(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 2000, max: 4, say: 'Change it to grams.', show: B('2 kg = ' + Q + ' g'), short: '2 kg', why: '2 × 1,000 = <b>2,000</b>.' },
      I.plot()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Across first, <em>then up</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your treasure map', home: 'Draw a grid. Hide a treasure at a point.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every first-try right answer lays one found clue on the grass, down the left side of the yard and then the right */
    grows: { pieces: [PIC.clue], size: 5, n: 16, at: [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return [8, 14 + i * 9.5, -8]; }).concat([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return [92, 14 + i * 9.5, 8]; })) } },
    shufPicks: true, id: 'g4-grid5', skill: 'I can name and plot points on a grid: across first, then up.', builds: 'Number lines, and numbers below zero', grower: { label: 'Clues', slots: 40 }, screens: S }); });
})();
