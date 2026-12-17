/* v2/app/g4-math/grid5.js: Level 4 Math, the coordinate grid: name a point and plot a point, across first, then up
   (program.json Level 4 "The coordinate grid"; 5.G.A.1-2, first quarter only).
   I can name and plot points on a grid: across first, then up.
   Builds on number lines (Levels 2-4) and g4-math/neg5 (a number line through 0); leads to Level 5 graphs.
   Story: a treasure hunt in the yeshiva yard; Rebbe drew the yard as a grid and hid five clues at grid points.
   Model: a grid 0-10 with both edges numbered; a point is (across, up). The `plot` kind lets him tap a crossing to put his dot.
   Kinds: plot (put a dot at a point; the 4th corner of a rectangle; where a walk ends), pick (name a point: the swapped pair is always a decoy;
   which letter is at a point), pad (how far apart on one line), who.
   Two-right test: points never have across = up, so the swap is always wrong; every pick's three pairs are different; letters on one grid sit at
   different points; a rectangle's 4th corner is the only crossing that closes it with square corners; distances are on one line only.
   Mistake met head-on: (5, 3) plotted for (3, 5) (up first). Big moment: the treasure hunt, five clues. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/chess-pieces-on-board.webp', alt: 'Chess pieces standing on a chess board',
    end: '/pics/compass-blue-dial.webp', ealt: 'A compass with a blue dial and a red needle',
    avi: '/pics/core-f-cast-avi.webp', shmuli: '/pics/core-f-cast-shmuli.webp', eli: '/pics/core-f-cast-eli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var pr = function (p) { return '(' + p[0] + ',\u00a0' + p[1] + ')'; };
  /* a point with across != up, both 1-9 */
  var pt = function () { for (;;) { var x = R(1, 9), y = R(1, 9); if (x !== y) return [x, y]; } };
  var same = function (p, q) { return p[0] === q[0] && p[1] === q[1]; };
  /* a grid 0-10 to look at (the same drawing as the plot kind), with labelled points */
  var grid = function (pts, o) { o = o || {}; var M = 10, cs = 30, ox = 30, oy = 10, gx = function (x) { return ox + x * cs; }, gy = function (y) { return oy + (M - y) * cs; };
    var h = '<svg viewBox="0 0 ' + (ox + M * cs + 16) + ' ' + (oy + M * cs + 34) + '" style="width:' + (o.w || 300) + 'px;max-width:86vw;height:auto" role="img" aria-label="a grid with points">';
    for (var i = 0; i <= M; i++) { h += '<line x1="' + gx(i) + '" y1="' + gy(0) + '" x2="' + gx(i) + '" y2="' + gy(M) + '" stroke="' + (i ? '#e2d3b6' : '#3a2510') + '" stroke-width="' + (i ? 1.2 : 2.5) + '"/><line x1="' + gx(0) + '" y1="' + gy(i) + '" x2="' + gx(M) + '" y2="' + gy(i) + '" stroke="' + (i ? '#e2d3b6' : '#3a2510') + '" stroke-width="' + (i ? 1.2 : 2.5) + '"/>' +
      '<text x="' + gx(i) + '" y="' + (gy(0) + 22) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#2a1a08">' + i + '</text>' + (i ? '<text x="' + (ox - 10) + '" y="' + (gy(i) + 5) + '" text-anchor="end" font-size="14" font-weight="800" fill="#2a1a08">' + i + '</text>' : ''); }
    if (o.walk) h += '<polyline points="' + o.walk.map(function (p) { return gx(p[0]) + ',' + gy(p[1]); }).join(' ') + '" fill="none" stroke="#2e7d3b" stroke-width="4" stroke-dasharray="7 5"/>';
    pts.forEach(function (q) { h += '<circle cx="' + gx(q[0]) + '" cy="' + gy(q[1]) + '" r="7" fill="#1d5fa8"/><text x="' + (gx(q[0]) + 9) + '" y="' + (gy(q[1]) - 8) + '" font-size="16" font-weight="900" fill="#1d5fa8">' + (q[2] || '') + '</text>'; });
    return '<div style="text-align:center">' + h + '</svg></div>'; };
  var I = {
    /* name a point: the swapped pair and one a step off are the decoys */
    name: function () { var p = pt(), off = R(0, 1) ? [p[0] + (p[0] < 9 ? 1 : -1), p[1]] : [p[0], p[1] + (p[1] < 9 ? 1 : -1)];
      return { kind: 'pick', say: 'Where is point A?', show: grid([[p[0], p[1], 'A']]), opts: [pr(p), pr([p[1], p[0]]), pr(off)], right: 0, n: pr(p), short: 'name ' + pr(p),
        why: 'Across ' + p[0] + ' first, then up ' + p[1] + ': <b>' + pr(p) + '</b>.' }; },
    /* which letter is at a point: another letter sits at the swapped point */
    which: function () { var p = pt(), sw = [p[1], p[0]], third; do { third = pt(); } while (same(third, p) || same(third, sw)); var L = mix(['A', 'B', 'C']), P = [p, sw, third];
      var lab = P.map(function (q, i) { return [q[0], q[1], L[i]]; });
      return { kind: 'pick', keep: true, say: 'Which point is at ' + pr(p) + '?', show: grid(lab), opts: ['A', 'B', 'C'], right: ['A', 'B', 'C'].indexOf(L[0]), n: L[0], short: 'which ' + pr(p),
        why: 'Across ' + p[0] + ', up ' + p[1] + ': point <b>' + L[0] + '</b>. Point ' + L[1] + ' is ' + pr(sw) + ': the numbers swapped.' }; },
    /* put a dot at a point */
    plot: function (p) { p = p || pt();
      return { kind: 'plot', at: p, say: 'Put a dot at ' + pr(p) + '.', short: 'plot ' + pr(p), why: 'Across ' + p[0] + ' first, then up ' + p[1] + '.' }; },
    /* how far apart: two points on one line */
    far: function () { var flat = R(0, 1), a = R(1, 4), b = R(6, 9), c = R(1, 9), A = flat ? [a, c] : [c, a], Bp = flat ? [b, c] : [c, b]; if (R(0, 1)) { var t = A; A = Bp; Bp = t; }
      return { kind: 'pad', n: b - a, max: 1, say: 'How many steps from A to B?', show: grid([[A[0], A[1], 'A'], [Bp[0], Bp[1], 'B']]), short: pr(A) + ' to ' + pr(Bp),
        why: (flat ? 'Same up number: count across. ' : 'Same across number: count up. ') + b + ' − ' + a + ' = <b>' + (b - a) + '</b>.' }; },
    /* the 4th corner of a rectangle */
    corner: function () { var x1 = R(1, 4), x2 = R(6, 9), y1 = R(1, 4), y2 = R(6, 9), C = mix([[x1, y1], [x2, y1], [x2, y2], [x1, y2]]), m = C[3];
      return { kind: 'plot', at: m, pts: C.slice(0, 3).map(function (q, i) { return [q[0], q[1], 'ABC'[i]]; }), say: 'Plot the 4th corner of the rectangle.', short: 'corner ' + pr(m),
        why: 'Its across matches one corner. Its up matches another. <b>' + pr(m) + '</b>.' }; },
    /* a walk: start, then right and up */
    walk: function () { var s = [R(0, 4), R(0, 4)], r = R(1, 5), u = R(1, 5), e = [s[0] + r, s[1] + u]; if (e[0] === e[1]) { e[1]++; u++; }
      return { kind: 'plot', at: e, pts: [[s[0], s[1], 'S']], say: 'From S, go ' + r + ' right and ' + u + ' up.', short: 'walk to ' + pr(e),
        why: pr(s) + ': across ' + s[0] + ' + ' + r + ' = ' + e[0] + ', up ' + s[1] + ' + ' + u + ' = ' + e[1] + '. <b>' + pr(e) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: name a point', n: 6, gen: function (k) { return [I.name, function () { return I.plot(); }, I.name, I.which, function () { return I.plot(); }, I.name][k](); } },
    { name: 'Level 2: plot a point', n: 6, gen: function (k) { return [function () { return I.plot(); }, I.which, I.far, function () { return I.plot(); }, I.walk, I.far][k](); } },
    { name: 'Level 3: shapes and walks', n: 6, gen: function (k) { return [I.corner, I.walk, I.far, I.corner, I.which, I.walk][k](); } }
  ];
  var checkSet = function () { return [I.name(), I.plot(), I.which(), I.far(), I.corner(), I.walk()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The treasure hunt', run: function (sc) {
    PV.show(sc, STAGE.say('Rebbe hid five <em>clues</em> in the yard.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A chess board names each square.</p><p>Rebbe drew the yard as a grid.</p><p>Each clue sits at two numbers.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The treasure hunt', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Clue 1: across 2, then up 6. Which pair?', show: grid([[2, 6, 'A']]), opts: ['(2, 6)', '(6, 2)', '(2, 5)'], right: 0, n: '(2, 6)', short: 'name (2, 6)',
      why: 'Across 2, then up 6: <b>(2, 6)</b>. Across always comes first.', pay: 'Clue 1!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 1, say: 'Warm-up! How many steps from 2 to 9?', show: B('2 → 9'), short: '2 to 9', why: '9 − 2 = <b>7</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: -4, b: 1, la: '−4°', lb: '1°', n: '<', say: 'Warm-up! Compare. Tap <, = or >.', short: '−4° ? 1°', why: '−4° is below 0. <b>−4° &lt; 1°</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two numbers', run: function (sc) {
    G4.worked(sc, 'A point is <em>two numbers</em>.', [grid([[0, 0, '']], { walk: [[0, 0], [3, 0]] }), grid([[3, 5, 'A']], { walk: [[0, 0], [3, 0], [3, 5]] }), grid([[3, 5, 'A']])],
      ['Start at 0. Go across 3.', 'Then go up 5.', 'Point A is (3, 5).'], 'Across first, then up: <b>(3, 5)</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: order matters', run: function (sc) {
    G4.worked(sc, '<em>(3, 5)</em> is not <em>(5, 3)</em>.', [grid([[3, 5, 'A']]), grid([[3, 5, 'A'], [5, 3, 'B']]), grid([[3, 5, 'A'], [5, 3, 'B']])],
      ['A is (3, 5): across 3, up 5.', 'B is (5, 3): across 5, up 3.', 'Same numbers, new place.'], 'The order matters: <b>across, then up</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: how far', run: function (sc) {
    G4.worked(sc, 'How far from <em>(2, 4)</em> to <em>(7, 4)</em>?', [grid([[2, 4, 'A'], [7, 4, 'B']]), grid([[2, 4, 'A'], [7, 4, 'B']], { walk: [[2, 4], [7, 4]] }), B('7 − 2 = 5')],
      ['Both are up 4: one line.', 'Count across from 2 to 7.', 'Take away: 5 steps.'], 'On one line: <b>take away</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Across first. Then up.', true]; PV.ask(sc, I.name(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which number is across?', true];
    PV.ask(sc, { kind: 'who', say: 'How do you get to (2, 7)?', show: grid([[2, 7, 'A']]),
      opts: [{ name: 'Shmuli', say: 'Up 2, then across 7.', pic: PIC.shmuli }, { name: 'Avi', say: 'Across 2, then up 7.', pic: PIC.avi }, { name: 'Eli', say: 'Across 3, then up 7.', pic: PIC.eli }], right: 1,
      why: 'The first number goes across: <b>across 2, then up 7</b>. Shmuli swapped the numbers. Eli went one too far.', pay: 'Avi went across first!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count across on the bottom first.', true]; PV.ask(sc, I.plot(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which number is the same?', true]; PV.ask(sc, I.far(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the treasure hunt: five clues */
  var ORD = [
    ['Clue 1', function () { var it = I.plot(); it.say = 'Clue 1 is at ' + it.short.slice(5) + '. Put a dot there.'; return it; }],
    ['Clue 2', function () { var it = I.name(); it.say = 'Clue 2 is at A. Where?'; return it; }],
    ['Clue 3', function () { return I.walk(); }],
    ['Clue 4', function () { var it = I.corner(); it.say = 'Clue 4 closes the rectangle. Plot it.'; return it; }],
    ['Clue 5', function () { var it = I.far(); it.say = 'The last clue: how many steps?'; return it; }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The treasure hunt', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five clues. Find every one.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': found!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid put (3, 5) here. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', 'Is this (3,\u00a05)?') + grid([[5, 3, 'D']]),
      opts: ['He went up 3 first. Go across 3, then up 5.', 'He is right: the numbers are 3 and 5.', 'He should go across 5, then up 5.'], right: 0, n: 'went up first',
      why: 'His dot is across 5, up 3: (5, 3). Across comes first.', pay: 'Across first!' }, 'learn', function () {
      PV.ask(sc, { kind: 'plot', at: [3, 5], say: 'Fix it. Put a dot at (3, 5).', short: 'plot (3, 5)', why: 'Across 3, then up 5.' }, 'learn', PV.go);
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
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-grid5', skill: 'I can name and plot points on a grid: across first, then up.', builds: 'Number lines, and numbers below zero', grower: { label: 'Clues', slots: 40 }, screens: S }); });
})();
