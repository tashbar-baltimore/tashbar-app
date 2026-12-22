/* v2/app/g8-math/nonlin9.js: Level 8 Math, linear and nonlinear functions (no 1.0 code on the map; 8.F.A.3, 8.F.B.5, Pre-Algebra ch. 8).
   I can tell a linear function from one that is not linear. Builds on g8-math line9 (y = mx + b).
   Story: Avi lays a square floor of tiles in the sukkah: the fence round it grows the same each time, the tiles do not.
   Model (traditional, RULES 18): a linear function grows by the same step each time x goes up by 1: its table has equal
   steps, its graph is a straight line, its rule is y = mx + b. Not linear: the steps change (1, 4, 9, 16: steps 3, 5, 7;
   doubling 3, 6, 12, 24), the graph bends, the rule has x × x, a power of x, or ÷ x.
   Kinds: pick by kind (linear going up, linear going down, not linear) for tables and graphs, pick by value (which rule),
   pad (the step, the next value), pick then pad (big moment), who.
   Mistake met head-on: "it goes up every time, so it is linear" (1, 4, 9, 16). Big moment: five patterns in the sukkah.
   Two-right test (PROMPT-V6 section 4): every table and graph is exactly one kind (equal steps up, equal steps down, or
   steps that change); the rule picks offer one linear rule with two that are not (x², 2ˣ, k ÷ x), or one not linear with
   two linear ones. Every key is checked from the screen by docs/v2-all/program/l8-checks/chkl8b.js.
   Who's right? turn: Avrumi (solve9 Yehuda, sys9 Tzvi, exp9 Dovid). Oops: Yehuda. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-meas0401-today.webp', alt: 'Boys lay square straw mats edge to edge to cover a sukkah floor',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var Bl = function (t) { return t.length > 14 ? B('<span style="font-size:.5em;white-space:nowrap">' + t + '</span>') : Bs(t); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  var X = function (a) { return a === 1 ? 'x' : a === -1 ? '−x' : sg(a) + 'x'; };
  var EQ = function (m, b) { return 'y = ' + X(m) + (b > 0 ? ' + ' + b : b < 0 ? ' − ' + (-b) : ''); };
  var TAB = function (xs, ys) { var td = 'style="border:2px solid #e3cf9e;padding:4px 12px;text-align:center"', c = function (v) { return '<td ' + td + '>' + (v === '?' ? Q : sg(v)) + '</td>'; };
    return '<table style="margin:6px auto;border-collapse:collapse;font-size:24px;background:#fff"><tr><th ' + td + '>x</th>' + xs.map(c).join('') + '</tr><tr><th ' + td + '>y</th>' + ys.map(c).join('') + '</tr></table>'; };
  /* the points (x, y) on a grid 0-10, joined in order (a line, or a bend) */
  var GRID = function (P) { var u = 20, o = 26, Xp = function (x) { return o + x * u; }, Yp = function (y) { return o + (10 - y) * u; }, g = '', i;
    for (i = 0; i <= 10; i++) g += '<line x1="' + Xp(i) + '" y1="' + Yp(0) + '" x2="' + Xp(i) + '" y2="' + Yp(10) + '" stroke="#e3d6b8" stroke-width="1"/><line x1="' + Xp(0) + '" y1="' + Yp(i) + '" x2="' + Xp(10) + '" y2="' + Yp(i) + '" stroke="#e3d6b8" stroke-width="1"/>';
    for (i = 0; i <= 10; i += 2) g += '<text x="' + Xp(i) + '" y="' + (Yp(0) + 16) + '" font-size="12" text-anchor="middle" fill="#3a2a1a">' + i + '</text><text x="' + (Xp(0) - 6) + '" y="' + (Yp(i) + 4) + '" font-size="12" text-anchor="end" fill="#3a2a1a">' + i + '</text>';
    g += '<line x1="' + Xp(0) + '" y1="' + Yp(0) + '" x2="' + Xp(10) + '" y2="' + Yp(0) + '" stroke="#3a2a1a" stroke-width="2"/><line x1="' + Xp(0) + '" y1="' + Yp(0) + '" x2="' + Xp(0) + '" y2="' + Yp(10) + '" stroke="#3a2a1a" stroke-width="2"/>';
    g += '<polyline fill="none" stroke="#1f6fb2" stroke-width="3" points="' + P.map(function (p) { return Xp(p[0]) + ',' + Yp(p[1]); }).join(' ') + '"/>';
    g += P.map(function (p) { return '<circle cx="' + Xp(p[0]) + '" cy="' + Yp(p[1]) + '" r="4.5" fill="#c0392b"/>'; }).join('');
    return '<svg viewBox="0 0 250 250" style="width:min(300px,74vw);display:block;margin:4px auto" role="img" aria-label="points on a grid">' + g + '</svg>'; };
  var KIND = ['Linear, going up', 'Linear, going down', 'Not linear'];
  /* k: 0 up, 1 down, 2 not linear; xs 1-4 for a table */
  var ys = function (k, xs) { var m = R(2, 6), b = R(1, 9), c = R(0, 5), s = R(2, 3);
    if (k === 0) return xs.map(function (x) { return m * x + b; });
    if (k === 1) { var top = m * xs[xs.length - 1] + b; return xs.map(function (x) { return top + b - m * x; }); }
    return R(0, 1) ? xs.map(function (x) { return x * x + c; }) : xs.map(function (x) { return s * Math.pow(2, x - 1); }); };
  var kindPick = function (show, k, why) { return G4.shuf({ kind: 'pick', say: 'What kind is it?', show: show, opts: KIND.slice(), right: k, n: KIND[k], short: 'kind ' + k, why: why }); };
  /* ON THE SUKKAH FLOOR (S1-FIX 2026-12-22, check S1): a 0-10 grid lies on the floor in the picture; he lays a straw mat on a point.
     Put the next point of a pattern (same step, or steps that grow), keep a line straight, or tap the dot that breaks the line. */
  var MAT = '/pics/g3-sukkah-mat.webp', BOX = [31, 18, 76, 98];   /* the picture is 1100 x 620: 45% wide = 80% high, square cells */
  var onFloor = function (o) { return { kind: 'plot', box: BOX, min: 0, max: 10, pin: MAT, pinSize: 1.1, pts: o.pts, at: o.at, say: o.say, show: o.show || '', n: '(' + o.at[0] + ', ' + o.at[1] + ')', short: o.short, why: o.why, pay: o.pay }; };
  /* k: 0 up, 1 down (straight), 2 bends: y for x = 0..3, all inside 0..10 */
  var smallYs = function (k) { var m = R(1, 2), b;
    if (k === 0) { b = R(0, 10 - 3 * m); return [0, 1, 2, 3].map(function (x) { return b + m * x; }); }
    if (k === 1) { b = R(3 * m, 10); return [0, 1, 2, 3].map(function (x) { return b - m * x; }); }
    return R(0, 1) ? [0, 1, 4, 9] : [1, 2, 4, 8]; };
  var I = {
    /* three points are down: lay the mat for x = 3 */
    nextPt: function (t) { var k = t === undefined ? R(0, 2) : t, y = smallYs(k), st = [y[1] - y[0], y[2] - y[1]];
      var w = k < 2 ? 'The same step, ' + sg(st[0]) + ', each time: ' + y[2] + (st[0] < 0 ? ' − ' + (-st[0]) : ' + ' + st[0]) + ' = <b>' + y[3] + '</b>. Linear.'
        : y[0] === 0 ? 'Steps 1, then 3, then 5 (x × x): 4 + 5 = <b>9</b>. Not linear.' : 'It doubles: 4 × 2 = <b>8</b>. Not linear.';
      return onFloor({ pts: [[0, y[0], ''], [1, y[1], ''], [2, y[2], '']], at: [3, y[3]], say: k < 2 ? 'Lay the next mat, at x = 3.' : (y[0] === 0 ? 'y = x × x. Lay the next mat, at x = 3.' : 'y doubles each time. Lay the next mat, at x = 3.'), show: TAB([0, 1, 2, 3], [y[0], y[1], y[2], '?']), short: 'next pt ' + y.join(',')   /* REV-M8: a bending table says its rule (1, 2, 4 could go on to 7 or 8) */, why: w, pay: '(3, ' + y[3] + ')!' }); },
    /* two points of a straight line: lay the third so it stays straight */
    keepLine: function () { var k = R(0, 1), y = smallYs(k);
      return onFloor({ pts: [[0, y[0], ''], [1, y[1], '']], at: [3, y[3]], say: 'Keep it straight. Lay the mat at x = 3.', show: tell('A straight line goes the same step each time.'), short: 'keep ' + y.join(','), pay: 'Straight!',
        why: 'Each step: ' + sg(y[1] - y[0]) + '. Two more steps: ' + y[1] + (y[1] > y[0] ? ' + ' : ' − ') + 2 * Math.abs(y[1] - y[0]) + ' = <b>' + y[3] + '</b>.' }); },
    /* five dots, one off the straight line: tap it */
    offLine: function () { var m = PV.pick([-2, -1, 1, 2]), b = m > 0 ? R(0, 10 - 4 * m) : R(-4 * m, 10), j = R(1, 3), d = PV.pick([-2, -1, 1, 2]), P = [0, 1, 2, 3, 4].map(function (x) { return [x, b + m * x, '']; });
      var yj = P[j][1] + d; if (yj < 0 || yj > 10) { d = -d; yj = P[j][1] + d; } P[j] = [j, yj, ''];
      var st = P.slice(1).map(function (p, i) { return p[1] - P[i][1]; });
      return onFloor({ pts: P, at: [j, yj], say: 'One mat breaks the straight line. Tap it.', show: tell('Four mats sit on one straight line.'), short: 'off ' + P.map(function (p) { return p[1]; }).join(','), pay: 'Found it!',
        why: 'Steps: ' + st.map(sg).join(', ') + '. They should all be ' + sg(m) + '. The mat at x = ' + j + ' is off: it should be at ' + (b + m * j) + ', not <b>' + yj + '</b>.' }); },
    /* a table: what kind? */
    table: function (t) { var k = t === undefined ? R(0, 2) : t, xs = [1, 2, 3, 4], y = ys(k, xs), st = y.slice(1).map(function (v, i) { return v - y[i]; });
      var it = kindPick(TAB(xs, y), k, 'The steps are ' + st.map(sg).join(', ') + ': ' + (k === 2 ? 'they change, so it is <b>not linear</b>.' : 'the same each time, going ' + (k ? 'down' : 'up') + ': <b>linear</b>.'));
      it.short = 'table ' + y.join(','); return it; },
    /* a graph: what kind? */
    graph: function (t) { var k = t === undefined ? R(0, 2) : t, P;
      if (k === 0) { var m = R(1, 2), b = R(0, 2); P = [0, 1, 2, 3, 4].map(function (x) { return [x, m * x + b]; }); }
      else if (k === 1) { var m2 = R(1, 2), b2 = R(8, 10); P = [0, 1, 2, 3, 4].map(function (x) { return [x, b2 - m2 * x]; }); }
      else P = R(0, 1) ? [0, 1, 2, 3].map(function (x) { return [x, x * x]; }) : [0, 1, 2, 3].map(function (x) { return [x, Math.pow(2, x)]; });
      var it = kindPick(GRID(P), k, k === 2 ? 'The dots do not sit on one straight line. It bends: <b>not linear</b>.' : 'One straight line, going ' + (k ? 'down' : 'up') + ': <b>linear</b>.');
      it.short = 'graph ' + P.map(function (p) { return p[1]; }).join(','); return it; },
    /* which rule is linear? */
    rule: function () { var m = R(2, 6), b = R(1, 9), not = [['y = x² + ' + b, 'x × x'], ['y = ' + m + 'ˣ', 'a power of x'], ['y = ' + (m * 6) + ' ÷ x', '÷ x']];
      var two = not.splice(R(0, 2), 1) && not;
      return G4.shuf({ kind: 'pick', say: 'Which rule is linear?', show: tell('Linear rules look like y = mx + b.'), opts: [EQ(m, b)].concat(two.map(function (o) { return o[0]; })), right: 0, n: EQ(m, b), short: 'rule ' + EQ(m, b),
        why: '<b>' + EQ(m, b) + '</b> is mx + b. ' + two.map(function (o) { return o[0] + ' has ' + o[1]; }).join('. ') + '.' }); },
    /* which rule is not linear? */
    notRule: function () { var m = R(2, 6), b = R(1, 9), b2 = R(1, 9), m2 = R(2, 5), q = PV.pick([['y = x² − ' + b, 'x × x'], ['y = 2ˣ + ' + b, 'a power of x'], ['y = ' + (m * 4) + ' ÷ x', '÷ x']]);
      return G4.shuf({ kind: 'pick', say: 'Which rule is NOT linear?', show: tell('Two are lines. One bends.'), opts: [q[0], EQ(m, b), EQ(-m2, b2)], right: 0, n: q[0], short: 'not ' + q[0],
        why: '<b>' + q[0] + '</b> has ' + q[1] + '. The others are y = mx + b.' }); },
    /* the step of a linear table */
    step: function () { var k = R(0, 1), xs = [1, 2, 3, 4], y = ys(k, xs);
      return { kind: 'pad', n: y[1] - y[0], max: 2, neg: true, say: 'What is the step each time?', show: TAB(xs, y), short: 'step ' + y.join(','), why: y[1] + ' − ' + y[0] + ' = <b>' + sg(y[1] - y[0]) + '</b>. The same each time.' }; },
    /* the next value (any kind) */
    next: function (t) { var k = t === undefined ? R(0, 2) : t, xs = [1, 2, 3, 4, 5], y = ys(k, xs), w;
      if (k < 2) w = 'The same step, ' + sg(y[1] - y[0]) + ': ' + y[3] + (y[1] > y[0] ? ' + ' : ' − ') + Math.abs(y[1] - y[0]) + ' = <b>' + y[4] + '</b>.';
      else if (y[2] - y[1] !== 2 * (y[1] - y[0])) w = 'Steps ' + (y[1] - y[0]) + ', ' + (y[2] - y[1]) + ', ' + (y[3] - y[2]) + ': next ' + (y[4] - y[3]) + '. ' + y[3] + ' + ' + (y[4] - y[3]) + ' = <b>' + y[4] + '</b>.';
      else w = 'It doubles: ' + y[3] + ' × 2 = <b>' + y[4] + '</b>.';
      return { kind: 'pad', n: y[4], max: 3, neg: true, say: 'What is y when x is 5?', show: TAB(xs, y.slice(0, 4).concat(['?'])), short: 'next ' + y.slice(0, 4).join(','), why: w }; },
    /* the sukkah floor: tiles or fence */
    floor: function () { var s = R(4, 12), f = R(0, 1);
      return { kind: 'pad', n: f ? 4 * s : s * s, max: 3, say: f ? 'How long is the fence?' : 'How many tiles?', show: tell('The square floor has side ' + s + '. ' + (f ? 'Fence = 4 × side.' : 'Tiles = side × side.')), short: (f ? 'fence ' : 'tiles ') + s,
        why: (f ? '4 × ' + s + ' = <b>' + 4 * s + '</b>. Each side more adds 4: linear.' : s + ' × ' + s + ' = <b>' + s * s + '</b>. The steps grow: not linear.') }; }
  };
  /* kinds from a bag: every three draws hold each kind once, and the order changes (MISTAKES 3d: no slot always the same answer) */
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  var LEVELS = [   /* 12 of 18 on the sukkah floor (S1): nextPt, keepLine, offLine */
    { name: 'Level 1: the same step?', n: 6, gen: function (k) { return [function () { return I.table(kb()); }, I.keepLine, I.offLine, function () { return I.table(kb()); }, I.nextPt, I.keepLine][k](); } },
    { name: 'Level 2: graphs and rules', n: 6, gen: function (k) { return [I.graph, I.offLine, I.keepLine, I.notRule, I.nextPt, I.offLine][k](); } },
    { name: 'Level 3: what comes next', n: 6, gen: function (k) { return [I.nextPt, I.floor, function () { return I.nextPt(2); }, I.rule, I.keepLine, function () { return I.nextPt(2); }][k](); } }
  ];
  var checkSet = function () { return [I.offLine(), I.graph(), I.nextPt(), I.notRule(), I.keepLine(), I.nextPt(2)]; };   /* 4 of 6 on the floor */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The sukkah floor', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>sukkah</em> floor!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Avi lays square tiles for the sukkah floor.</p><p>Side 1: 1 tile. Side 2: 4 tiles. Side 3: 9 tiles.</p><p>The fence round it: 4, 8, 12.</p><p>Which one grows the same each time?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The sukkah floor', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which grows the same each time?', show: TAB([1, 2, 3], [1, 4, 9]) + tell('Tiles above. Fence: 4, 8, 12.'), opts: ['The fence', 'The tiles', 'Both of them'], right: 0, n: 'The fence',
      why: 'The fence: +4, +4. The tiles: +3, +5. <b>The fence</b> grows the same each time.', pay: 'The fence!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 29, max: 2, say: 'Warm-up! Put in x = 6. What is y?', show: Bs('y = 4x + 5'), short: 'y = 4x + 5, x 6', why: '4 × 6 = 24. 24 + 5 = <b>29</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, neg: true, say: 'Warm-up! What is the slope?', show: Bs('(1, 5) and (4, 14)'), short: 'slope (1,5)(4,14)', why: '(14 − 5) ÷ (4 − 1) = 9 ÷ 3 = <b>3</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the same step', run: function (sc) {
    G4.worked(sc, 'Linear: the <em>same step</em> each time.', [TAB([1, 2, 3, 4], [5, 8, 11, 14]), Bs('+3, +3, +3'), Bs('y = 3x + 2: linear')],
      ['x goes up by 1 each time.', 'y goes up by 3 each time.', 'The same step: a straight line.'], 'Equal steps: linear.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: steps that change', run: function (sc) {
    G4.worked(sc, 'Not linear: the steps <em>change</em>.', [TAB([1, 2, 3, 4], [1, 4, 9, 16]), Bs('+3, +5, +7'), Bs('y = x²: not linear')],
      ['The tiles: side × side.', 'The steps grow: 3, then 5, then 7.', 'It goes up, but not the same each time.'], 'Steps that change: not linear.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the graph', run: function (sc) {
    G4.worked(sc, 'A linear graph is <em>straight</em>.', [GRID([[0, 2], [1, 4], [2, 6], [3, 8]]), GRID([[0, 0], [1, 1], [2, 4], [3, 9]]), GRID([[0, 1], [1, 2], [2, 4], [3, 8]])],
      ['y = 2x + 2: the dots sit on a straight line.', 'y = x²: the dots bend up.', 'Doubling, 1, 2, 4, 8: it bends too.'], 'Straight: linear. Bends: not linear.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: the rule', run: function (sc) {
    G4.worked(sc, 'Linear rules: <em>y = mx + b</em>.', [Bs('y = 5x − 1'), Bs('y = x² + 3'), Bs('y = 2ˣ. y = 12 ÷ x')],
      ['mx + b: linear.', 'x × x: not linear.', 'A power of x, or ÷ x: not linear.'], 'Only mx + b is linear.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: down is linear too', run: function (sc) {
    G4.worked(sc, 'The same step <em>down</em> is linear too.', [TAB([1, 2, 3, 4], [20, 16, 12, 8]), Bs('−4, −4, −4'), Bs('y = −4x + 24')],
      ['y goes down as x goes up.', 'The same step each time: −4.', 'A minus slope: linear, going down.'], 'The same step, up or down: linear.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find each step. Are they the same?', false]; PV.ask(sc, I.table(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at the steps, not just up.', true];
    PV.ask(sc, { kind: 'who', say: '3, 6, 12, 24. Linear?', show: TAB([1, 2, 3, 4], [3, 6, 12, 24]),
      opts: [{ name: 'Binyamin', say: 'Linear. It goes up each time.', pic: PIC.binyamin }, { name: 'Avrumi', say: 'Not linear. Steps 3, 6, 12 change.', pic: PIC.avrumi }, { name: 'Tzvi', say: 'Linear. The step is 3.', pic: PIC.tzvi }], right: 1,
      why: 'Steps 3, 6, 12 are not the same. It doubles: <b>not linear</b>.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Straight, or does it bend?', true]; PV.ask(sc, I.graph(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the steps. What is the next step?', true]; PV.ask(sc, I.next(2), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five patterns in the sukkah: [name, story, right way, two slips, answer] */
  var BIG = [
    ['The tiles', 'Side 7. Tiles = side × side. How many?', '7 × 7', ['7 × 4', '7 + 7'], 49],
    ['The fence', 'Side 7. Fence = 4 × side. How long?', '4 × 7', ['7 × 7', '4 + 7'], 28],
    ['The dough', 'It doubles each hour: 3, 6, 12, 24. Next?', '24 × 2', ['24 + 3', '24 + 6'], 48],
    ['The squares', '1, 4, 9, 16, 25. Next?', '6 × 6', ['25 + 9', '25 + 5'], 36],
    ['The line', 'y = 3x + 2. x = 10. y?', '3 × 10 + 2', ['3 × 12', '(3 + 2) × 10'], 32]
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Sukkah patterns', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five sukkah patterns.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1]);
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[2]].concat(o[3]), right: 0, n: o[2], short: 'pattern ' + (bi + 1),
      why: 'The right way: <b>' + o[2] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[4], max: 2, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bl(o[2] + ' = ' + Q), short: o[2], pay: o[4] + '!', why: o[2] + ' = <b>' + o[4] + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[2] + ' = ' + o[4] }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: TAB([1, 2, 3, 4], [1, 4, 9, 16]) + G4.oopsShow(PIC.yehuda, 'Yehuda', 'Linear ?'),
      opts: ['Going up is not enough. The steps 3, 5, 7 change.', 'It is linear: it goes up each time.', 'It is linear, going down.'], right: 0, n: 'steps change',
      why: 'Linear needs the same step each time. 3, 5, 7 are not.', pay: 'The same step!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 25, max: 2, say: 'Fix it. What is y when x is 5?', show: TAB([1, 2, 3, 4, 5], [1, 4, 9, 16, '?']), short: 'fix', why: 'The next step is 9: 16 + 9 = <b>25</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 5, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('3(x + 2) = x + 16'), short: '3(x + 2) = x + 16', why: '3x + 6 = x + 16. 2x = 10. x = <b>5</b>.' },
      { kind: 'pad', n: 9, max: 2, neg: true, say: 'What is the missing power?', show: Bs('5⁶ × 5³ = 5<sup style="color:#e0452b">?</sup>'), short: '5⁶ × 5³', why: 'Times: add the powers. 6 + 3 = <b>9</b>.' },
      { kind: 'pad', n: 3, max: 2, neg: true, say: 'Set them equal. What is x?', show: Bs('y = 4x − 1') + Bs('y = x + 8'), short: 'set 4x − 1, x + 8', why: '4x − 1 = x + 8. 3x = 9. x = <b>3</b>.' },
      { kind: 'pad', n: -2, max: 2, neg: true, say: 'What is the slope?', show: Bs('(0, 7) and (3, 1)'), short: 'slope (0,7)(3,1)', why: '(1 − 7) ÷ (3 − 0) = −6 ÷ 3 = <b>−2</b>.' },
      I.nextPt()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'The same step each time: <em>linear</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your sukkah patterns', home: 'Find something that doubles. Is it linear?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every first-try right answer adds a mat to the pile at the right */
    grows: { pieces: [MAT], size: 6, n: 12, path: [[79, 70], [97, 70], 0] } }, shufPicks: true, id: 'g8-nonlin9', skill: 'I can tell a linear function from one that is not linear.', builds: 'Level 8: y = mx + b lines', grower: { label: 'Tiles', slots: 40 }, screens: S }); });
})();
