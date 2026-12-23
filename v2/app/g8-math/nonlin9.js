/* v2/app/g8-math/nonlin9.js: Level 8 Math, linear and nonlinear functions (no 1.0 code on the map; 8.F.A.3, 8.F.B.5, Pre-Algebra ch. 8).
   I can tell a linear function from one that is not linear. Builds on g8-math line9 (y = mx + b).
   Story: Avi lays a square floor of mats in the sukkah: the fence round it grows the same each time, the mats do not.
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
  var KIND = ['Linear, going up', 'Linear, going down', 'Not linear'];
  /* k: 0 up, 1 down, 2 not linear; xs 1-4 for a table */
  var ys = function (k, xs) { var m = R(2, 6), b = R(1, 9), c = R(0, 5), s = R(2, 3);
    if (k === 0) return xs.map(function (x) { return m * x + b; });
    if (k === 1) { var top = m * xs[xs.length - 1] + b; return xs.map(function (x) { return top + b - m * x; }); }
    return R(0, 1) ? xs.map(function (x) { return x * x + c; }) : xs.map(function (x) { return s * Math.pow(2, x - 1); }); };
  var kindPick = function (show, k, why) { return G4.shuf({ kind: 'pick', say: 'What kind is it?', show: show, opts: KIND.slice(), right: k, n: KIND[k], short: 'kind ' + k, why: why }); };
  /* ON THE SUKKAH FLOOR (S1-FIX 2026-12-22, check S1): a 0-10 grid lies on the floor in the picture; he lays a straw mat on a point.
     Put the next point of a pattern (same step, or steps that grow), keep a line straight, or tap the dot that breaks the line. */
  var MAT = '/pics/g3-sukkah-mat.webp', BOX = [25, 3, 75.2, 92];   /* REV-M8 round 4: bigger, square cells (50.2% of 1100 = 89% of 620) */   /* REV-M8: up from the bottom edge so the x numbers and (0, 0) show; still square cells */   /* the picture is 1100 x 620: 45% wide = 80% high, square cells */
  var onFloor = function (o) { return { kind: 'plot', box: BOX, min: 0, max: 10, pin: MAT, pinSize: 1.1, pts: o.pts, at: o.at, say: o.say, show: o.show || '', n: '(' + o.at[0] + ', ' + o.at[1] + ')', short: o.short, why: o.why, pay: o.pay }; };
  /* FIX-M8-SCENE 2026-12-23 (LOOK-M8 15:05: "sukkah photo beside table picks on most Together screens; the mat is laid only on
     Watch me"): every teaching step, Together and graph question lays its mats on the same floor grid. P = [[x, y], ...];
     line: join them (straight or bending); sq: whole squares of mats (the story: side 1, 2, 3) with their fence round them. */
  var FL = function (P, o) { o = o || {}; var g = { box: o.big ? PV.BIGBOX : BOX, panel: !!o.big, min: 0, max: 10, pinSize: 1.05, pins: (P || []).map(function (q) { return [q[0], q[1], MAT]; }), pts: o.lab ? (P || []).map(function (q, i) { return [q[0], q[1], o.lab[i] || '']; }) : [] };
    if (o.line && P.length > 1) g.paths = [P.map(function (q) { return [q[0], q[1]]; })];
    if (o.sq) { g.pins = []; g.paths = []; o.sq.forEach(function (k, i) { var x0 = [0, 2, 5][i], y0 = 1; for (var a = 0; a < k; a++) for (var b = 0; b < k; b++) g.pins.push([x0 + a + 0.5, y0 + b + 0.5, MAT]);
      if (o.fence) g.paths.push([[x0, y0], [x0 + k, y0], [x0 + k, y0 + k], [x0, y0 + k], [x0, y0]]); g.pts.push([x0, y0 + k, o.sqlab ? o.sqlab[i] : '']); }); }
    return o.big ? '<div class="pv-biggrid">' + PV.sceneGrid(g) + '</div>' : PV.sceneGrid(g); };
  var PH = function () { return window.innerWidth < 700; };   /* a phone: the floor is too small to read a graph, so the same grid comes into the screen */
  var paint = function (h) { var el = document.getElementById('pvspots'); if (el) el.innerHTML = h || ''; };
  /* calls f(number of steps shown) while this teaching screen is up; stops when it is gone (FIX-REAL9 pattern) */
  var watch = function (f, n) { var box = null, t0 = Date.now(), tick = function () { var w = document.getElementById('wkb') || document.querySelector('.steps');
      if (!box) { if (!w) { if (Date.now() - t0 < 3000) setTimeout(tick, 60); return; } box = w; }
      if (!document.body.contains(box)) return; var on = document.querySelectorAll('.steps li.on').length; f(on); if (on < n) setTimeout(tick, 120); };
    tick(); };
  var wk = function (sc, title, body, notes, end, floors) { G4.worked(sc, title, body, notes, end); var last = -1;
    watch(function (on) { on--; if (on !== last && on >= 0) { last = on; paint(floors[Math.min(on, floors.length - 1)]); } }, notes.length); };
  var PTS = function (xs, ys) { return xs.map(function (x, i) { return [x, ys[i]]; }); };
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
      var pt = onFloor({ pts: [[0, y[0], ''], [1, y[1], ''], [2, y[2], '']], at: [3, y[3]], say: k < 2 ? 'Lay the next mat, at x = 3.' : (y[0] === 0 ? 'y = x × x. Lay the next mat, at x = 3.' : 'y doubles each time. Lay the next mat, at x = 3.'), show: TAB([0, 1, 2, 3], [y[0], y[1], y[2], '?']), short: 'next pt ' + y.join(','), why: w, pay: '(3, ' + y[3] + ')!' });
      /* REV-M8 round 3: he tells linear from not linear first (the skill); then lays the mat; LOOK-M48B: act: true because its then-step lays the mat on the sukkah floor (S1 reads only the first kind) */
      return { kind: 'pick', act: true, say: 'Look at the steps. Is it linear?', show: TAB([0, 1, 2], [y[0], y[1], y[2]]), opts: ['Linear: the same step each time', 'Not linear: the steps change'], right: k < 2 ? 0 : 1, n: k < 2 ? 'linear' : 'not linear', short: 'lin? ' + y.slice(0, 3).join(','),
        why: 'The steps: ' + sg(st[0]) + ', ' + sg(st[1]) + '. ' + (k < 2 ? 'The same: <b>linear</b>.' : 'They change: <b>not linear</b>.'), then: pt }; },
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
      var it = kindPick(PH() ? FL(P, { line: 1, big: 1 }) : tell('Look at the mats on the floor.'), k, k === 2 ? 'The dots do not sit on one straight line. It bends: <b>not linear</b>.' : 'One straight line, going ' + (k ? 'down' : 'up') + ': <b>linear</b>.');
      if (!PH()) it.sceneHtml = function () { return FL(P, { line: 1 }); }; it.short = 'graph ' + P.map(function (p) { return p[1]; }).join(','); return it; },
    /* a small table (x 0-3, y 0-10) for Together: the mats lie on the floor too */
    tableF: function (k) { var xs = [0, 1, 2, 3], y = smallYs(k), st = y.slice(1).map(function (v, i) { return v - y[i]; });
      var it = kindPick(TAB(xs, y), k, 'The steps are ' + st.map(sg).join(', ') + ': ' + (k === 2 ? 'they change, so it is <b>not linear</b>.' : 'the same each time, going ' + (k ? 'down' : 'up') + ': <b>linear</b>.'));
      it.sceneHtml = function () { return FL(PTS(xs, y)); }; it.short = 'tableF ' + y.join(','); return it; },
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
      return { kind: 'pad', n: y[4], max: 3, neg: true, say: 'What is y when x is 5?', show: TAB(xs, y.slice(0, 4).concat(['?'])), short: 'next ' + y.slice(0, 4).join(','), why: w }; }
  };
  /* kinds from a bag: every three draws hold each kind once, and the order changes (MISTAKES 3d: no slot always the same answer) */
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  var LEVELS = [   /* 12 of 18 on the sukkah floor (S1): nextPt, keepLine, offLine */
    { name: 'Level 1: the same step?', n: 2, gen: function (k) { return [function () { return I.table(kb()); }, I.keepLine, I.offLine, function () { return I.table(kb()); }, I.nextPt, I.keepLine][k](); } },
    { name: 'Level 2: graphs and rules', n: 2, gen: function (k) { return [I.graph, I.offLine, I.keepLine, I.notRule, I.nextPt, I.offLine][k](); } },
    { name: 'Level 3: what comes next', n: 2, gen: function (k) { return [function () { return I.nextPt(2); }, I.offLine, I.nextPt, function () { return I.nextPt(2); }, I.rule, I.keepLine, function () { return I.nextPt(2); }][k](); } }
  ];
  /* LOOK-M8: each practice question counts as seen, so the check (PV.check keeps the set with the fewest seen) repeats as few as it can */
  LEVELS.forEach(function (L) { var g = L.gen; L.gen = function () { var it = g.apply(this, arguments); try { if (PV._shown && it) PV._shown[PV.qkey(it)] = 1; } catch (e) {} return it; }; });
  /* LOOK-M8: item 3 is a straight one (k 0 or 1) and item 6 a bending one, so the check never deals the same 0, 1, 4 table twice */
  var checkSet = function () { return [I.offLine(), I.graph(), I.nextPt(R(0, 1)), I.notRule(), I.keepLine(), I.nextPt(2)]; };   /* 4 of 6 on the floor */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The sukkah floor', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>sukkah</em> floor!') + '<div class="scene"><div style="position:relative"><img src="' + PIC.scene + '" alt="' + PIC.alt + '">' + FL(null, { sq: [1, 2, 3], fence: 1, sqlab: ['1 mat', '4 mats', '9 mats'] }) + '</div><div class="side">' +
      '<p>Avi lays square mats for the sukkah floor.</p><p>Side 1: 1 mat. Side 2: 4 mats. Side 3: 9 mats.</p><p>The fence round it: 4, 8, 12.</p><p>Which one grows the same each time?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The sukkah floor', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, sceneHtml: function () { return FL(null, { sq: [1, 2, 3], fence: 1, sqlab: ['fence 4', 'fence 8', 'fence 12'] }); }, say: 'Which grows the same each time?', show: TAB([1, 2, 3], [1, 4, 9]) + tell('Mats above. Fence: 4, 8, 12.'), opts: ['The fence', 'The mats', 'Both of them'], right: 0, n: 'The fence',
      why: 'The fence: +4, +4. The mats: +3, +5. <b>The fence</b> grows the same each time.', pay: 'The fence!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 29, max: 2, say: 'Warm-up! Put in x = 6. What is y?', show: Bs('y = 4x + 5'), short: 'y = 4x + 5, x 6', why: '4 × 6 = 24. 24 + 5 = <b>29</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, neg: true, say: 'Warm-up! What is the slope?', show: Bs('(1, 5) and (4, 14)'), short: 'slope (1,5)(4,14)', why: '(14 − 5) ÷ (4 − 1) = 9 ÷ 3 = <b>3</b>.' }, 'learn', PV.go);
  } });
  /* REV-M8 round 3 (TEACH-PRACTICE-DEEPEN 1b): each way is shown, then tried together right away, one way at a time */
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the same step', run: function (sc) {
    var P1 = PTS([0, 1, 2, 3], [1, 4, 7, 10]);
    wk(sc, 'Linear: the <em>same step</em> each time.', [TAB([0, 1, 2, 3], [1, 4, 7, 10]), Bs('+3, +3, +3'), Bs('y = 3x + 1: linear')],
      ['x goes up by 1 each time.', 'y goes up by 3 each time.', 'The same step: a straight line.'], 'Equal steps: linear.',
      [FL(P1), FL(P1, { lab: ['', '+3', '+3', '+3'] }), FL(P1, { line: 1 })]);
  } });
  S.push({ id: 'teach6', sec: 'learn', label: 'Watch me: lay a mat', run: function (sc) {
    PV.playDemo(sc, 'Lay the next mat, at x = 3.', onFloor({ pts: [[0, 1, ''], [1, 3, ''], [2, 5, '']], at: [3, 7], say: '', show: TAB([0, 1, 2, 3], [1, 3, 5, '?']), short: 'demo mat', pay: '', why: '' }), [
      { line: 'The steps are +2, +2. The same each time.', wait: 1800 },
      { line: 'So at x = 3, y is 5 + 2 = 7. I lay the mat there.', sel: '[data-pl="3,7"]' },
      { line: 'The mats stay on one straight line: <b>linear</b>.', mark: '#plk', wait: 2400 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find each step. Are they the same?', false]; PV.ask(sc, I.tableF(0), 'learn', PV.go); } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: down is linear too', run: function (sc) {
    var P5 = PTS([0, 1, 2, 3], [10, 7, 4, 1]);
    wk(sc, 'The same step <em>down</em> is linear too.', [TAB([0, 1, 2, 3], [10, 7, 4, 1]), Bs('−3, −3, −3'), Bs('y = −3x + 10')],
      ['y goes down as x goes up.', 'The same step each time: −3.', 'A minus slope: linear, going down.'], 'The same step, up or down: linear.',
      [FL(P5), FL(P5, { lab: ['', '−3', '−3', '−3'] }), FL(P5, { line: 1 })]);
  } });
  S.push({ id: 'weDn', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The same step down is linear too.', true]; PV.ask(sc, I.tableF(1), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: steps that change', run: function (sc) {
    var P2 = PTS([0, 1, 2, 3], [0, 1, 4, 9]);
    wk(sc, 'Not linear: the steps <em>change</em>.', [TAB([1, 2, 3], [1, 4, 9]), Bs('+3, +5'), Bs('y = x²: not linear')],
      ['The mats: side × side. 1, 4, 9.', 'The steps grow: 3, then 5.', 'It goes up, but not the same each time.'], 'Steps that change: not linear.',
      [FL(null, { sq: [1, 2, 3], sqlab: ['1', '4', '9'] }), FL(null, { sq: [1, 2, 3], sqlab: ['1', '+3', '+5'] }), FL(P2, { line: 1, lab: ['0', '1', '4', '9'] })]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at the steps, not just up.', true];
    PV.ask(sc, { kind: 'who', say: '1, 2, 4, 8. Linear?', show: TAB([0, 1, 2, 3], [1, 2, 4, 8]), sceneHtml: function () { return FL(PTS([0, 1, 2, 3], [1, 2, 4, 8])); },
      opts: [{ name: 'Binyamin', say: 'Linear. It goes up each time.', pic: PIC.binyamin }, { name: 'Avrumi', say: 'Not linear. Steps 1, 2, 4 change.', pic: PIC.avrumi }, { name: 'Tzvi', say: 'Linear. The step is 1.', pic: PIC.tzvi }], right: 1,
      why: 'Steps 1, 2, 4 are not the same. It doubles: <b>not linear</b>.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the graph', run: function (sc) {
    var G3 = [[[0, 2], [1, 4], [2, 6], [3, 8]], [[0, 0], [1, 1], [2, 4], [3, 9]], [[0, 1], [1, 2], [2, 4], [3, 8]]];
    wk(sc, 'A linear graph is <em>straight</em>.', PH() ? G3.map(function (P) { return FL(P, { line: 1, big: 1 }); }) : [Bs('y = 2x + 2'), Bs('y = x²'), Bs('1, 2, 4, 8')],
      ['y = 2x + 2: the mats sit on a straight line.', 'y = x²: the mats bend up.', 'Doubling, 1, 2, 4, 8: it bends too.'], 'Straight: linear. Bends: not linear.',
      PH() ? [] : G3.map(function (P) { return FL(P, { line: 1 }); }));
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Straight, or does it bend?', true]; PV.ask(sc, I.graph(), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: the rule', run: function (sc) {
    wk(sc, 'Linear rules: <em>y = mx + b</em>.', [Bs('y = 2x + 1'), Bs('y = x² + 1'), Bs('y = 2ˣ. y = 12 ÷ x')],
      ['mx + b: linear.', 'x × x: not linear.', 'A power of x, or ÷ x: not linear.'], 'Only mx + b is linear.',
      [FL(PTS([0, 1, 2, 3, 4], [1, 3, 5, 7, 9]), { line: 1 }), FL(PTS([0, 1, 2, 3], [1, 2, 5, 10]), { line: 1 }), FL(PTS([1, 2, 3, 4, 6], [12, 6, 4, 3, 2]).filter(function (q) { return q[1] <= 10; }), { line: 1 })]);
  } });
  S.push({ id: 'weR', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Only mx + b is linear.', true]; PV.ask(sc, I.rule(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* REV-M8 round 2 (TEACH-PRACTICE-DEEPEN 1b): the Sky Bridges follows, so no big moment, What went wrong or mixed review: the short try, then the check */
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'The same step each time: <em>linear</em>.', pic: PIC.scene, alt: PIC.alt, title: 'The sukkah floor is laid', home: 'Find something that doubles. Is it linear?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every first-try right answer adds a mat to the pile at the right */
    grows: { pieces: [MAT], size: 6, n: 12, path: [[79, 70], [97, 70], 0] } }, game: { game: 'sky-bridges', skill: 'g8-math/nonlin9' }, shufPicks: true, id: 'g8-nonlin9', skill: 'I can tell a linear function from one that is not linear.', builds: 'Level 8: y = mx + b lines', grower: { label: 'Mats', slots: 40 }, screens: S }); });
})();
