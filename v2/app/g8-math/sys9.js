/* v2/app/g8-math/sys9.js: Level 8 Math, systems of two equations (MATH.ALG.L09.04 on the map; 8.EE.C.8, Pre-Algebra ch. 8).
   I can solve two equations together: the point on both lines. Builds on g8-math line9 (y = mx + b) and solve9.
   Story: two bike shops: one costs more to start, the other more each hour. When is the price the same?
   Model (traditional, RULES 18): the answer is the point on both lines, where they cross. Three ways: read the crossing
   on a graph; both are y = ..., so set them equal; swap one into the other (substitution); add the two lines so y goes
   (elimination). Same slope, different b: the lines never meet, no point. The same line twice: every point on it.
   Kinds: pad (then a second pad for y), pick by value (the crossing, the point on both, how many points), pick then pad (big moment), who.
   Mistake met head-on: stopping at x (the answer is a point: find y too). Big moment: five shops and lines.
   Two-right test (PROMPT-V6 section 4): the crossing pick offers (x, y), (y, x) with x never y, and a point one higher, so
   one is on both lines; the point-on-both pick offers the crossing, a point on line 1 only and a point on line 2 only (the
   slopes differ, so neither is on both); the how-many pick fits exactly one kind. Every key is checked from the screen by
   docs/v2-all/program/l8-checks/chkl8b.js. Who's right? turn: Tzvi (fn9 Dovid, slope9 Avrumi, line9 Binyamin, solve9 Yehuda). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/bicycle-at-rack.webp', alt: 'A bicycle with orange wheels parked at a metal bike rack',
    bike: '/pics/bake-bike.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp' };
  var Bs = function (t) { return B('<span style="font-size:' + (t.replace(/<[^>]*>/g, '').length > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var Bl = function (t) { return t.length > 14 ? B('<span style="font-size:.5em;white-space:nowrap">' + t + '</span>') : Bs(t); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  var pt = function (x, y) { return '(' + sg(x) + ', ' + sg(y) + ')'; };
  var X = function (a, v) { v = v || 'x'; return a === 1 ? v : a === -1 ? '−' + v : sg(a) + v; };
  var LIN = function (a, b) { return X(a) + (b > 0 ? ' + ' + b : b < 0 ? ' − ' + (-b) : ''); };
  var EQ = function (m, b) { return 'y = ' + LIN(m, b); };
  var TWO = function (e1, e2) { return Bs(e1) + Bs(e2); };
  /* a grid 0-10 with its numbers, and the lines y = mx + b */
  var GRID = function (lines) { var u = 20, o = 26, Xp = function (x) { return o + x * u; }, Yp = function (y) { return o + (10 - y) * u; }, g = '', i;
    for (i = 0; i <= 10; i++) g += '<line x1="' + Xp(i) + '" y1="' + Yp(0) + '" x2="' + Xp(i) + '" y2="' + Yp(10) + '" stroke="#e3d6b8" stroke-width="1"/><line x1="' + Xp(0) + '" y1="' + Yp(i) + '" x2="' + Xp(10) + '" y2="' + Yp(i) + '" stroke="#e3d6b8" stroke-width="1"/>';
    for (i = 0; i <= 10; i += 2) g += '<text x="' + Xp(i) + '" y="' + (Yp(0) + 16) + '" font-size="12" text-anchor="middle" fill="#3a2a1a">' + i + '</text><text x="' + (Xp(0) - 6) + '" y="' + (Yp(i) + 4) + '" font-size="12" text-anchor="end" fill="#3a2a1a">' + i + '</text>';
    g += '<line x1="' + Xp(0) + '" y1="' + Yp(0) + '" x2="' + Xp(10) + '" y2="' + Yp(0) + '" stroke="#3a2a1a" stroke-width="2"/><line x1="' + Xp(0) + '" y1="' + Yp(0) + '" x2="' + Xp(0) + '" y2="' + Yp(10) + '" stroke="#3a2a1a" stroke-width="2"/>';
    lines.forEach(function (L, k) { var m = L[0], b = L[1], P = [];
      [0, 10].forEach(function (x) { var y = m * x + b; if (y >= 0 && y <= 10) P.push([x, y]); });
      if (m) [0, 10].forEach(function (y) { var x = (y - b) / m; if (x > 0 && x < 10) P.push([x, y]); });
      P.sort(function (p, q) { return p[0] - q[0]; });
      if (P.length > 1) g += '<line x1="' + Xp(P[0][0]) + '" y1="' + Yp(P[0][1]) + '" x2="' + Xp(P[P.length - 1][0]) + '" y2="' + Yp(P[P.length - 1][1]) + '" stroke="' + (k ? '#c0392b' : '#1f6fb2') + '" stroke-width="3"/>'; });
    return '<svg viewBox="0 0 250 250" style="width:min(300px,74vw);display:block;margin:4px auto" role="img" aria-label="two lines on a grid">' + g + '</svg>'; };
  /* two lines through (x, y): one going up, one going down */
  var pair = function (x, y) { var m1 = PV.pick([1, 2]), m2 = -PV.pick([1, 2, 3]); return [[m1, y - m1 * x], [m2, y - m2 * x]]; };
  /* ON THE SHOP WALL (L68-REST 2026-12-22, check S1): a 0-10 grid lies on the plain wall on the left of the picture. The answer
     to a system is a point, so he puts the bike on it: where the drawn lines cross, or the point he works out (set equal, swap
     in, add the lines). One tap needs x AND y, so stopping at x is never right. Every first-try right answer rolls one more
     bike along the sidewalk. Lines stay on the 0-10 grid. */
  var BOX = [3.5, 8, 48.4, 88];   /* the picture is 1100 x 618: 44.9% wide = 80% high, square cells */
  var seg = function (m, b) { var P = []; [0, 10].forEach(function (x) { var y = m * x + b; if (y >= 0 && y <= 10) P.push([x, y]); });
    if (m) [0, 10].forEach(function (y) { var x = (y - b) / m; if (x > 0 && x < 10) P.push([x, y]); });
    P.sort(function (p, q) { return p[0] - q[0]; }); return P.length > 1 ? [P[0], P[P.length - 1]] : []; };
  var onWall = function (o) { return { kind: 'plot', readout: true, box: BOX, min: 0, max: 10, pin: PIC.bike, pinSize: 2.6, paths: o.paths, at: o.at, say: o.say, show: o.show || '',
    n: pt(o.at[0], o.at[1]), short: o.short, why: o.why, pay: o.pay || pt(o.at[0], o.at[1]) + '!' }; };
  var A = {
    /* the two lines are drawn: put the bike where they cross */
    cross: function () { var x = R(1, 8), y = R(1, 9); while (y === x) y = R(1, 9); var L = pair(x, y);
      return onWall({ paths: [seg(L[0][0], L[0][1]), seg(L[1][0], L[1][1])], at: [x, y], say: 'Put the bike where the lines cross.', show: TWO('<span style="color:#1f6fb2">' + EQ(L[0][0], L[0][1]) + '</span>', '<span style="color:#d9473b">' + EQ(L[1][0], L[1][1]) + '</span>'),
        short: 'wall cross ' + pt(x, y), why: 'Across ' + x + ', up ' + y + '. Check: ' + EQ(L[0][0], L[0][1]) + ' gives ' + y + ', and so does ' + EQ(L[1][0], L[1][1]) + '. <b>' + pt(x, y) + '</b>.' }); },
    /* no lines drawn: set them equal, find x, then y, and put the bike */
    setEq: function () { var x = R(1, 6), y = R(1, 10), m1 = PV.pick([2, 3]), m2 = PV.pick([1, -1, -2]), b1 = y - m1 * x, b2 = y - m2 * x, e1 = EQ(m1, b1), e2 = EQ(m2, b2);
      return onWall({ at: [x, y], say: 'Set them equal. Put the bike on the point.', show: TWO(e1, e2), short: 'wall set ' + e1 + ' ' + e2,
        why: LIN(m1, b1) + ' = ' + LIN(m2, b2) + '. ' + X(m1 - m2) + ' = ' + sg(b2 - b1) + ', so x = ' + x + '. Then y = ' + y + '. <b>' + pt(x, y) + '</b>.' }); },
    /* swap y in */
    swap: function () { var k = R(2, 3), x = R(1, Math.floor(10 / k)), y = k * x, e1 = 'y = ' + k + 'x', e2 = 'x + y = ' + (x + y);
      return onWall({ at: [x, y], say: 'Swap y in. Put the bike on the point.', show: TWO(e1, e2), short: 'wall swap ' + e1 + ' ' + e2,
        why: 'x + ' + k + 'x = ' + (x + y) + '. ' + (k + 1) + 'x = ' + (x + y) + ', so x = ' + x + '. y = ' + k + ' × ' + x + ' = ' + y + '. <b>' + pt(x, y) + '</b>.' }); },
    /* add the lines so y goes */
    add: function () { var x = R(3, 10), y = R(1, Math.min(9, x - 1)), e1 = 'x + y = ' + (x + y), e2 = 'x − y = ' + (x - y);
      return onWall({ at: [x, y], say: 'Add the lines. Put the bike on the point.', show: TWO(e1, e2), short: 'wall add ' + e1 + ' ' + e2,
        why: 'Add: 2x = ' + 2 * x + ', so x = ' + x + '. ' + x + ' + y = ' + (x + y) + ', so y = ' + y + '. <b>' + pt(x, y) + '</b>.' }); }
  };
  var I = {
    /* read the crossing */
    cross: function () { var x = R(1, 8), y = R(1, 9); while (y === x) y = R(1, 9); var L = pair(x, y);
      return G4.shuf({ kind: 'pick', say: 'Where do the lines cross?', show: GRID(L), opts: [pt(x, y), pt(y, x), pt(x, y + 1)], right: 0, n: pt(x, y), short: 'cross ' + pt(x, y),
        why: 'Across ' + x + ', up ' + y + ': <b>' + pt(x, y) + '</b> is on both lines.' }); },
    /* which point is on both? */
    onBoth: function () { var x = R(1, 6), y = R(2, 12), L = pair(x, y), a = x + R(1, 3), b = x + R(1, 3) * PV.pick([1, -1]);
      while (b === x) b = x + 1;
      var e1 = EQ(L[0][0], L[0][1]), e2 = EQ(L[1][0], L[1][1]);
      return G4.shuf({ kind: 'pick', say: 'Which point is on both lines?', show: TWO(e1, e2), opts: [pt(x, y), pt(a, L[0][0] * a + L[0][1]), pt(b, L[1][0] * b + L[1][1])], right: 0, n: pt(x, y), short: 'both ' + e1 + ' ' + e2,
        why: 'Put x = ' + x + ' in both: y = ' + y + ' each time. <b>' + pt(x, y) + '</b>.' }); },
    /* both are y = ...: set them equal */
    setEq: function () { var x = R(1, 9), m1 = R(2, 6), m2 = R(1, m1 - 1), b2 = R(1, 9), y = m2 * x + b2, b1 = y - m1 * x, e1 = EQ(m1, b1), e2 = EQ(m2, b2);
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Set them equal. What is x?', show: TWO(e1, e2), short: 'set ' + e1 + ' ' + e2,
        why: LIN(m1, b1) + ' = ' + LIN(m2, b2) + '. ' + X(m1 - m2) + ' = ' + (b2 - b1) + '. x = <b>' + x + '</b>.',
        then: { kind: 'pad', n: y, max: 2, neg: true, say: 'Now y. What is y?', show: TWO(e1, e2) + tell('x = ' + x + '.'), short: 'y of ' + e2, why: X(m2) + ' + ' + b2 + ' at x = ' + x + ': y = <b>' + y + '</b>.' } }; },
    /* swap in (substitution) */
    swap: function () { var k = R(2, 5), x = R(2, 9), y = k * x, s = x + y, e1 = 'y = ' + k + 'x', e2 = 'x + y = ' + s;
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Swap y in. What is x?', show: TWO(e1, e2), short: 'swap ' + e1 + ' ' + e2,
        why: 'x + ' + k + 'x = ' + s + '. ' + (k + 1) + 'x = ' + s + '. x = <b>' + x + '</b>.',
        then: { kind: 'pad', n: y, max: 2, say: 'Now y. What is y?', show: TWO(e1, e2) + tell('x = ' + x + '.'), short: 'y = ' + k + 'x at ' + x, why: k + ' × ' + x + ' = <b>' + y + '</b>.' } }; },
    /* add the lines (elimination) */
    add: function () { var x = R(4, 12), y = R(1, x - 1), s = x + y, d = x - y, e1 = 'x + y = ' + s, e2 = 'x − y = ' + d;
      return { kind: 'pad', n: x, max: 2, neg: true, say: 'Add the lines. What is x?', show: TWO(e1, e2), short: 'add ' + e1 + ' ' + e2,
        why: 'Add: 2x = ' + (s + d) + '. x = <b>' + x + '</b>.',
        then: { kind: 'pad', n: y, max: 2, say: 'Now y. What is y?', show: TWO(e1, e2) + tell('x = ' + x + '.'), short: 'y from ' + e1, why: x + ' + y = ' + s + '. y = <b>' + y + '</b>.' } }; },
    /* one point, no point, or every point on the line */
    count: function (t) { var m = PV.pick([-3, -2, 2, 3, 4]), b = R(1, 9), k = t === undefined ? R(0, 2) : t, e1 = EQ(m, b), e2, w;
      if (k === 0) { var m2 = m + PV.pick([-1, 1]); if (m2 === 0) m2 = m + 1; e2 = EQ(m2, R(1, 9)); w = 'The slopes are not the same, so the lines cross once: <b>one point</b>.'; }
      else if (k === 1) { var b2 = b + PV.pick([-3, -2, 2, 3]); if (b2 === 0) b2 = b + 4; e2 = EQ(m, b2); w = 'Same slope, but they cross the y-axis apart. They never meet: <b>no point</b>.'; }
      else { e2 = '2y = ' + LIN(2 * m, 2 * b); w = 'Divide 2y = ' + LIN(2 * m, 2 * b) + ' by 2: ' + e1 + '. The same line: <b>every point on it</b>.'; }
      var o = ['One point', 'No point', 'Every point on the line'];
      return G4.shuf({ kind: 'pick', say: 'How many points are on both?', show: TWO(e1, e2), opts: [o[k]].concat(o.filter(function (s, i) { return i !== k; })), right: 0, n: o[k],
        short: 'how many ' + e1 + ' ' + e2, why: w }); },
    /* the two bike shops */
    story: function () { var m1 = R(2, 4), m2 = m1 + R(1, 3), x = R(2, 8), b2 = R(2, 9), b1 = b2 + (m2 - m1) * x;
      return { kind: 'pad', n: x, max: 2, say: 'After how many hours is it the same?', show: tell('Shop A: $' + b1 + ' to start, $' + m1 + ' an hour. Shop B: $' + b2 + ' to start, $' + m2 + ' an hour.'),
        short: 'shops ' + b1 + ',' + m1 + ',' + b2 + ',' + m2, why: LIN(m1, b1) + ' = ' + LIN(m2, b2) + '. ' + X(m2 - m1) + ' = ' + (b1 - b2) + '. x = <b>' + x + '</b> hours.' }; }
  };
  /* kinds from a bag: every three draws hold one, none and every once, in a new order (MISTAKES 3d) */
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  var LEVELS = [
    { name: 'Level 1: the point on both', n: 6, gen: function (k) { return [A.cross, I.onBoth, A.cross, A.setEq, A.cross, I.setEq][k](); } },
    { name: 'Level 2: swap in, add the lines', n: 6, gen: function (k) { return [A.swap, A.add, A.setEq, I.story, A.add, I.swap][k](); } },
    { name: 'Level 3: one, none or every', n: 6, gen: function (k) { return [function () { return I.count(kb()); }, A.swap, function () { return I.count(kb()); }, A.add, A.setEq, A.cross][k](); } }
  ];
  var checkSet = function () { return [A.cross(), I.onBoth(), A.setEq(), A.swap(), A.add(), I.count()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bike shops', run: function (sc) {
    PV.show(sc, STAGE.say('Two <em>bike</em> shops!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shop A: $10 to start, then $3 an hour.</p><p>Shop B: $4 to start, then $5 an hour.</p><p>At first, Shop B costs less.</p><p>After how many hours do they cost the same?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bike shops', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'After how many hours?', show: tell('Shop A: $10 to start, $3 an hour. Shop B: $4 to start, $5 an hour.'), opts: ['2', '3', '6'], right: 1, n: '3',
      why: 'At 3 hours: A is 10 + 9 = $19. B is 4 + 15 = $19. The same: <b>3</b>.', pay: '3 hours!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, neg: true, say: 'Warm-up! Solve. What is x?', show: Bs('3x + 10 = 5x + 4'), short: '3x + 10 = 5x + 4', why: 'Take 3x: 10 = 2x + 4. 2x = 6. x = <b>3</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 19, max: 2, say: 'Warm-up! Put in x = 3. What is y?', show: Bs('y = 3x + 10'), short: 'y = 3x + 10, x 3', why: '3 × 3 = 9. 9 + 10 = <b>19</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the point on both', run: function (sc) {
    G4.worked(sc, 'Two lines. The answer is <em>where they cross</em>.', [GRID([[1, 1], [-1, 7]]), GRID([[1, 1], [-1, 7]]) + Bs('they cross at (3, 4)'), Bs('y = x + 1') + Bs('y = −x + 7')],
      ['Two equations together are a system.', 'The lines cross at one point: (3, 4).', 'Check it in both: 3 + 1 = 4, −3 + 7 = 4.'], 'The answer is the point on both lines.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: set them equal', run: function (sc) {
    G4.worked(sc, 'Both are y = ...? <em>Set them equal</em>.', [TWO('y = 3x + 10', 'y = 5x + 4'), Bs('3x + 10 = 5x + 4'), Bs('x = 3. y = 19')],
      ['Both lines tell us y.', 'So the two right sides are equal.', 'Solve for x. Put it in for y.'], 'Same y? Set the two sides equal.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: swap in', run: function (sc) {
    G4.worked(sc, 'Swap it in. This is <em>substitution</em>.', [TWO('y = 2x', 'x + y = 12'), Bs('x + 2x = 12'), Bs('x = 4. y = 8')],
      ['One line tells us y = 2x.', 'Put 2x where y is.', '3x = 12, so x = 4. y = 2 × 4.'], 'Swap one line into the other.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: add the lines', run: function (sc) {
    G4.worked(sc, 'Add the lines. This is <em>elimination</em>.', [TWO('x + y = 10', 'x − y = 4'), Bs('2x = 14. x = 7'), Bs('7 + y = 10. y = 3')],
      ['+y and −y are opposites.', 'Add the lines: y is gone.', 'Put x = 7 back in. The point is (7, 3).'], 'Add the lines so one letter goes.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: none or every', run: function (sc) {
    G4.worked(sc, 'Same slope? Check <em>b</em>.', [TWO('y = 2x + 1', 'y = 2x + 5'), Bs('never meet: no point'), TWO('y = 2x + 1', '2y = 4x + 2') + Bs('same line: every point')],
      ['Both slopes are 2.', 'They cross the y-axis apart. Never meet.', 'Divide 2y = 4x + 2 by 2. The same line!'], 'Same slope: no point, or the same line.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Across, then up.', false]; PV.ask(sc, I.cross(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The answer is a point.', true];
    PV.ask(sc, { kind: 'who', say: 'Solve both together.', show: TWO('x + y = 10', 'x − y = 2'),
      opts: [{ name: 'Avrumi', say: 'It is 6. Add: 2x = 12.', pic: PIC.avrumi }, { name: 'Tzvi', say: 'It is (6, 4). Add: 2x = 12, x = 6.', pic: PIC.tzvi }, { name: 'Yehuda', say: 'It is (4, 6). 4 + 6 = 10.', pic: PIC.yehuda }], right: 1,
      why: 'Add: 2x = 12, x = 6. Then 6 + y = 10, y = 4. Check: 6 − 4 = 2. <b>(6, 4)</b>.', pay: 'Tzvi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put 2x, or 3x, where y is.', true]; PV.ask(sc, I.swap(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same slope? Then check b.', true]; PV.ask(sc, I.count(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five shops and lines: [name, story, right way, two slips, answer] */
  var BIG = [
    ['The bike shops', 'Same cost: 3x + 10 = 5x + 4. x?', '(10 − 4) ÷ (5 − 3)', ['(10 + 4) ÷ (5 + 3)', '(10 − 4) ÷ (5 + 3)'], 3],
    ['The pushkas', 'Same: 5x + 20 = 2x + 50. x?', '(50 − 20) ÷ (5 − 2)', ['(50 − 20) ÷ (5 + 2)', '50 ÷ 5 + 20 ÷ 2'], 10],
    ['Take away the lines', 'x + y = 13 and x − y = 5. y?', '(13 − 5) ÷ 2', ['(13 + 5) ÷ 2', '13 − 5'], 4],
    ['Swap it in', 'y = 3x and x + y = 24. x?', '24 ÷ (1 + 3)', ['24 ÷ 3', '24 − 3'], 6],
    ['Where they meet', 'y = 2x + 1 and y = −x + 10. x?', '(10 − 1) ÷ (2 + 1)', ['(10 − 1) ÷ (2 − 1)', '(10 + 1) ÷ (2 + 1)'], 3]
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Shops and lines', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five shops and lines.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1]);
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[2]].concat(o[3]), right: 0, n: o[2], short: 'meet ' + (bi + 1),
      why: 'The right way: <b>' + o[2] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[4], max: 2, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bl(o[2] + ' = ' + Q), short: o[2], pay: (/y\?$/.test(o[1]) ? 'y = ' : 'x = ') + o[4] + '!', why: o[2] + ' = <b>' + o[4] + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: (/y\?$/.test(o[1]) ? 'y = ' : 'x = ') + o[4] }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: TWO('x + y = 10', 'x − y = 4') + G4.oopsShow(PIC.avrumi, 'Avrumi', 'Answer: 7 ?'),
      opts: ['He stopped at x. The answer is a point: find y too.', 'Adding the two lines is not allowed.', 'x is 14, not 7.'], right: 0, n: 'stopped at x',
      why: 'x = 7 is half. The answer is a point (x, y).', pay: 'A point!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 3, max: 2, say: 'Fix it. What is y?', show: TWO('x + y = 10', 'x − y = 4') + tell('x = 7.'), short: 'fix', why: '7 + y = 10. y = <b>3</b>. The point is (7, 3).' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 6, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('4(x + 1) = 2x + 16'), short: '4(x + 1) = 2x + 16', why: '4x + 4 = 2x + 16. 2x = 12. x = <b>6</b>.' },
      { kind: 'pad', n: 4, max: 2, neg: true, say: 'What is the slope?', show: Bs('(1, 3) and (3, 11)'), short: 'slope (1,3)(3,11)', why: '(11 − 3) ÷ (3 − 1) = 8 ÷ 2 = <b>4</b>.' },
      { kind: 'pad', n: 25, max: 2, say: 'What percent is it?', show: Bs('9 out of 36'), short: '9 of 36', why: '9 ÷ 36 = 0.25 = <b>25</b>%.' },
      { kind: 'pad', n: 33, max: 2, say: 'Put in x = 8. What is y?', show: Bs('y = 5x − 7'), short: 'y = 5x − 7, x 8', why: '5 × 8 = 40. 40 − 7 = <b>33</b>.' },
      I.setEq()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'The answer is the point on <em>both</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your shops and lines', home: 'Find two price plans. When do they cost the same?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every first-try right answer rolls one more bike along the sidewalk, right of the rack */
    grows: { pieces: [PIC.bike], size: 5, n: 8, path: [[52, 90], [96, 90], 0] } }, shufPicks: true, id: 'g8-sys9', skill: 'I can solve two equations together: the point on both lines.', builds: 'Level 8: y = mx + b lines', grower: { label: 'Bikes', slots: 40 }, screens: S }); });
})();
