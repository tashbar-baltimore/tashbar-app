/* v2/app/g5-math/cgrid6.js: Level 5 Math, patterns on the grid: a rule makes a table, the table makes points, the points show the pattern
   (program.json Level 5; 5.OA.B.3 and 5.G.A.2). I can plot points from a rule and see the pattern on the grid.
   Builds on g4-math/grid5 (name and plot a point: across first, then up).
   Story: the class pushka; each week the boys put in the same amount, and Rebbe keeps a chart.
   Method (RULES 18): the rule, then a table of x and y, then the pairs (x, y), then the dots. Two rules from 0: compare each pair.
   Kinds: pad (a missing y in a table; y for a far x; the parim of Sukkos, a Torah Math word problem: 13, then 1 fewer each day), plot (the next point of a rule), pick (which rule made these points; how two rules compare), who.
   Two-right test: a rule pick's decoys each miss at least one shown point; the three rules are different; in two rules, B is k times A
   for every pair and each decoy fails on a shown pair; every plotted y is 10 or less so it is on the grid.
   Mistake met head-on: "times 2" done as "add 2" (1, 2, 3 -> 3, 4, 5). Big moment: the pushka chart, five steps. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/math-ops-class-pushka.webp', alt: 'A rebbe holds the class tzedakah pushka while boys drop in coins',
    end: '/pics/game-e4-tzedakah-box.webp', ealt: 'A small old wooden tzedakah box with brass corners',
    dovid: '/pics/core-f-cast-dovid.webp', chaim: '/pics/core-f-cast-chaim.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var pr = function (p) { return '(' + p[0] + ',\u00a0' + p[1] + ')'; };
  /* a rule: add a, or times m */
  var rule = function (t) { t = t || (R(0, 1) ? 'add' : 'times'); return t === 'add' ? { t: 'add', a: R(1, 5) } : { t: 'times', a: R(2, 3) }; };
  var f = function (r, x) { return r.t === 'add' ? x + r.a : r.a * x; };
  var nm = function (r) { return (r.t === 'add' ? 'add ' : 'times ') + r.a; };
  var Nm = function (r) { return (r.t === 'add' ? 'Add ' : 'Times ') + r.a; };
  var how = function (r, x) { return r.t === 'add' ? x + ' + ' + r.a + ' = ' + f(r, x) : r.a + ' × ' + x + ' = ' + f(r, x); };
  /* the x values that keep every y on the grid (10 or less), 4 in a row */
  var xs = function (r) { var top = r.t === 'add' ? 10 - r.a : Math.floor(10 / r.a), s = R(0, Math.max(0, Math.min(2, top - 3))); return [s, s + 1, s + 2, s + 3]; };
  /* a table: x on top, y below; miss = the column shown as ? */
  var table = function (r, X, miss, hx, hy) { var c = 'padding:6px 14px;border:2px solid #3a2510;text-align:center;font-weight:800;font-size:22px';
    return '<div style="text-align:center"><p style="margin:0 0 6px;font-weight:800;font-size:20px">Rule: ' + nm(r) + '</p><table style="border-collapse:collapse;margin:0 auto"><tr><th style="' + c + ';background:#f4e6c8">' + (hx || 'x') + '</th>' +
      X.map(function (x) { return '<td style="' + c + '">' + x + '</td>'; }).join('') + '</tr><tr><th style="' + c + ';background:#f4e6c8">' + (hy || 'y') + '</th>' +
      X.map(function (x, i) { return '<td style="' + c + '">' + (miss === 'all' ? '&nbsp;' : i === miss ? Q : f(r, x)) + '</td>'; }).join('') + '</tr></table></div>'; };
  /* a grid 0-10 to look at (grid5's drawing), with points; o.line joins them */
  var grid = function (pts, o) { o = o || {}; var M = 10, cs = 30, ox = 30, oy = 10, gx = function (x) { return ox + x * cs; }, gy = function (y) { return oy + (M - y) * cs; };
    var h = '<svg viewBox="0 0 ' + (ox + M * cs + 16) + ' ' + (oy + M * cs + 34) + '" style="width:' + (o.w || 330) + 'px;max-width:80vw;height:auto" role="img" aria-label="a grid with points">';
    for (var i = 0; i <= M; i++) { h += '<line x1="' + gx(i) + '" y1="' + gy(0) + '" x2="' + gx(i) + '" y2="' + gy(M) + '" stroke="' + (i ? '#e2d3b6' : '#3a2510') + '" stroke-width="' + (i ? 1.2 : 2.5) + '"/><line x1="' + gx(0) + '" y1="' + gy(i) + '" x2="' + gx(M) + '" y2="' + gy(i) + '" stroke="' + (i ? '#e2d3b6' : '#3a2510') + '" stroke-width="' + (i ? 1.2 : 2.5) + '"/>' +
      '<text x="' + gx(i) + '" y="' + (gy(0) + 22) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#2a1a08">' + i + '</text>' + (i ? '<text x="' + (ox - 10) + '" y="' + (gy(i) + 5) + '" text-anchor="end" font-size="14" font-weight="800" fill="#2a1a08">' + i + '</text>' : ''); }
    if (o.line && pts.length > 1) h += '<polyline points="' + pts.map(function (p) { return gx(p[0]) + ',' + gy(p[1]); }).join(' ') + '" fill="none" stroke="#2e7d3b" stroke-width="3" stroke-dasharray="7 5"/>';
    pts.forEach(function (q) { h += '<circle cx="' + gx(q[0]) + '" cy="' + gy(q[1]) + '" r="7" fill="' + (q[3] || '#1d5fa8') + '"/>' + (q[2] ? '<text x="' + (gx(q[0]) + 9) + '" y="' + (gy(q[1]) - 8) + '" font-size="15" font-weight="900" fill="#1d5fa8">' + q[2] + '</text>' : ''); });
    return '<div style="text-align:center">' + h + '</svg></div>'; };
  var ptsOf = function (r, X) { return X.map(function (x) { return [x, f(r, x)]; }); };
  /* two rules from 0: A adds p, B adds k times p */
  var two = function (p, k) { var c = 'padding:5px 12px;border:2px solid #3a2510;text-align:center;font-weight:800;font-size:21px', T = [0, 1, 2, 3];
    return '<div style="text-align:center"><table style="border-collapse:collapse;margin:0 auto"><tr><th style="' + c + ';background:#f4e6c8">A: add ' + p + '</th>' + T.map(function (t) { return '<td style="' + c + '">' + t * p + '</td>'; }).join('') + '</tr>' +
      '<tr><th style="' + c + ';background:#f4e6c8">B: add ' + k * p + '</th>' + T.map(function (t) { return '<td style="' + c + '">' + t * k * p + '</td>'; }).join('') + '</tr></table><p style="margin:6px 0 0;font-weight:700">Both start at 0.</p></div>'; };
  /* ---- THE REBBE'S CHART (L68-REST 2026-12-22, check S1): the chart hangs on the right of the class scene (kind plot with it.box: the
     grid drawn on the picture, square cells, the rebbe and the pushka stay free). He works out y from the rule and puts the point on
     the chart; a first-try right answer drops one more coin into the pushka. ---- */
  var BOX = [51, 7, 97.2, 89], COIN = '/pics/g2m-coin-dime.webp';
  var onChart = function (o) { return { kind: 'plot', readout: true, panel: true, box: window.innerWidth < 700 ? null : BOX,   /* a phone: the grid in the card, big enough to tap (fresh review) */ min: 0, max: 10, pin: COIN, pinSize: 1.6, pts: o.pts || [], at: o.at, say: o.say, show: o.show || '', short: o.short, why: o.why, pay: o.pay }; };
  var I = {
    /* a missing y in the table */
    tab: function (r) { r = r || rule(); var X = xs(r), m = R(1, 3), e = [X[m], f(r, X[m])];
      return onChart({ at: e, say: 'Use the rule. Put the missing point.', show: table(r, X, m), short: nm(r) + ' x=' + X[m],
        why: 'Rule: ' + nm(r) + '. ' + how(r, X[m]) + '. Across ' + e[0] + ', up ' + e[1] + ': <b>' + pr(e) + '</b>.' }); },
    /* plot the next point of the rule */
    next: function (r) { r = r || rule(); var X = xs(r), P = ptsOf(r, X), e = P[3];
      return onChart({ at: e, pts: P.slice(0, 3).map(function (q) { return [q[0], q[1], '']; }), say: 'Rule: ' + nm(r) + '. Plot the point for x = ' + e[0] + '.', short: 'next ' + nm(r) + ' ' + pr(e),
        why: how(r, e[0]) + '. Across ' + e[0] + ', up ' + e[1] + ': <b>' + pr(e) + '</b>.' }); },
    /* which rule made these points: each decoy misses a shown point */
    which: function () { var r = rule(), X = xs(r).slice(0, 3), P = ptsOf(r, X), D = [];
      var C = [{ t: 'add', a: 1 }, { t: 'add', a: 2 }, { t: 'add', a: 3 }, { t: 'add', a: 4 }, { t: 'add', a: 5 }, { t: 'times', a: 2 }, { t: 'times', a: 3 }];
      C = mix(C.filter(function (c) { return nm(c) !== nm(r) && P.some(function (p) { return f(c, p[0]) !== p[1]; }); }));
      /* one decoy of the other kind, so "add" and "times" both show */
      var o = C.filter(function (c) { return c.t !== r.t; })[0], s = C.filter(function (c) { return c.t === r.t; })[0] || C.filter(function (c) { return c !== o; })[0];
      var opts = [Nm(r), Nm(o), Nm(s)];
      return { kind: 'pick', keep: false, say: 'Which rule made these points?', show: grid(P.map(function (q) { return [q[0], q[1], pr(q)]; })), opts: opts, right: 0, n: Nm(r), short: 'which ' + nm(r) + ' ' + P.map(pr).join(' '),
        why: P.map(function (p) { return how(r, p[0]); }).join('. ') + '. <b>' + Nm(r) + '</b> makes every point.' }; },
    /* y for a far x: the rule, not counting dots */
    far: function () { var r = { t: 'add', a: R(1, 3) }, x = R(6, 10 - r.a), e = [x, f(r, x)];   /* far, and still on the chart */
      return onChart({ at: e, say: 'Rule: ' + nm(r) + '. Put the point for x = ' + x + '.', show: table(r, [1, 2, 3, x], 3), short: 'far ' + nm(r) + ' x=' + x,
        why: 'Put ' + x + ' into the rule: ' + how(r, x) + '. Across ' + x + ', up ' + e[1] + ': <b>' + pr(e) + '</b>.' }); },
    /* two rules from 0: how do they compare? */
    two: function () { var p = R(1, 3), k = R(2, 3);
      return { kind: 'pick', say: 'Look at each pair. Which is true?', show: two(p, k),
        opts: ['Each B is ' + k + ' times A.', 'Each B is ' + k + ' more than A.', 'Each A is ' + k + ' times B.'], right: 0, n: 'B is ' + k + ' times A', short: 'two add ' + p + ' add ' + k * p,
        why: p + ' × ' + k + ' = ' + k * p + '. ' + 2 * p + ' × ' + k + ' = ' + 2 * k * p + '. <b>Each B is ' + k + ' times A.</b> ' + k + ' more fails at 0.' }; },
    /* Torah Math (canva.md, 2L): the parim of Sukkos, 13 on the first day and 1 fewer each day (Bamidbar 29) */
    parim: function () { var d = R(4, 7);
      return { kind: 'pad', n: 14 - d, max: 2, say: 'How many parim on day ' + d + '?', show: '<div class="tstory">On Sukkos, 13 parim (bulls) were brought on day 1. Each day had 1 fewer.</div>' + B('13, 12, ...'),
        short: 'parim day ' + d, why: 'Rule: take away 1 each day. Day ' + d + ': 13 − ' + (d - 1) + ' = <b>' + (14 - d) + '</b>.' }; },
    /* the pushka story: the same amount each week, from 0 */
    story: function () { var a = R(1, 2), w = a === 1 ? R(4, 9) : R(4, 5), e = [w, a * w];
      return onChart({ at: e, say: 'Put week ' + w + ' on the chart.', show: '<div class="tstory">Each week the class puts $' + a + ' in the pushka. It starts at $0.</div>' + table({ t: 'times', a: a }, [1, 2, 3], -1, 'Week', '$'),
        short: 'pushka $' + a + ' week ' + w, why: 'Rule: times ' + a + '. ' + a + ' × ' + w + ' = ' + a * w + ' dollars: <b>' + pr(e) + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: the table', n: 6, gen: function (k) { return [I.tab, I.next, I.tab, I.which, I.next, I.tab][k](); } },
    { name: 'Level 2: the points', n: 6, gen: function (k) { return [I.which, I.next, I.far, I.which, I.tab, I.next][k](); } },
    { name: 'Level 3: two rules', n: 6, gen: function (k) { return [I.two, I.far, I.story, I.two, I.parim, I.story][k](); } }
  ];
  var checkSet = function () { return [I.tab(), I.next(), I.which(), I.far(), I.two(), I.story()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The class pushka', run: function (sc) {
    PV.show(sc, STAGE.say('Each week we fill the <em>pushka</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Each boy gives a little.</p><p>Rebbe keeps a chart.</p><p>The chart shows a pattern.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The class pushka', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What comes next on the chart?', show: B('$2, $4, $6, ' + Q), opts: ['$8', '$7', '$10'], right: 0, n: '$8', short: 'next 2 4 6',
      why: 'Each week adds $2: 6 + 2 = <b>$8</b>.', pay: 'A pattern!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! Where is point A?', show: grid([[4, 7, 'A']]), opts: ['(4,\u00a07)', '(7,\u00a04)', '(4,\u00a06)'], right: 0, n: '(4, 7)', short: 'name (4, 7)',
      why: 'Across 4 first, then up 7: <b>(4, 7)</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 11, max: 2, say: 'Warm-up! Add 3 each time. What comes next?', show: B('2, 5, 8, ' + Q), short: '2 5 8', why: '8 + 3 = <b>11</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a rule makes a table', run: function (sc) {
    var r = { t: 'add', a: 2 };
    G4.worked(sc, 'A <em>rule</em> makes a table.', [table(r, [1, 2, 3], 'all'), table(r, [1, 2, 3], 9), table(r, [1, 2, 3], 9) + '<p style="text-align:center;font-size:24px;font-weight:800;margin:8px 0 0">(1,\u00a03) &nbsp; (2,\u00a04) &nbsp; (3,\u00a05)</p>'],
      ['Rule: add 2. x is 1, 2, 3.', '1 + 2 = 3. 2 + 2 = 4. 3 + 2 = 5.', 'Each x and its y make a pair.'], 'x goes across. y goes up: <b>(x, y)</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the points', run: function (sc) {
    var P = [[1, 3, '(1,\u00a03)'], [2, 4, '(2,\u00a04)'], [3, 5, '(3,\u00a05)']];
    G4.worked(sc, 'Plot the pairs. See the <em>pattern</em>.', [grid(P.slice(0, 1)), grid(P), grid(P.concat([[4, 6, '(4,\u00a06)', '#2e7d3b']]), { line: true })],
      ['Across 1, up 3: the first dot.', 'Then (2, 4) and (3, 5).', 'Add 2 again: (4, 6) is next.'], 'The dots go up in a <b>straight line</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: two rules', run: function (sc) {
    G4.worked(sc, 'Compare <em>two rules</em>.', [two(2, 2).replace(/<tr><th[^>]*>B[\s\S]*?<\/tr>/, ''), two(2, 2), two(2, 2) + '<p style="text-align:center;font-size:22px;font-weight:800;margin:8px 0 0">2 × 2 = 4. &nbsp;4 × 2 = 8.</p>'],
      ['A: add 2 from 0. 0, 2, 4, 6.', 'B: add 4 from 0. 0, 4, 8, 12.', 'Look at each pair.'], 'Each B is <b>2 times</b> A.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put the x into the rule.', true]; PV.ask(sc, I.tab({ t: 'add', a: 3 }), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Test the rule on every point.', true];
    PV.ask(sc, { kind: 'who', say: 'Which rule made these points?', show: grid([[1, 2, '(1,\u00a02)'], [2, 4, '(2,\u00a04)'], [3, 6, '(3,\u00a06)']]),
      opts: [{ name: 'Dovid', say: 'Times 2: 2 × 3 = 6.', pic: PIC.dovid }, { name: 'Chaim', say: 'Add 1: 1 + 1 = 2.', pic: PIC.chaim }, { name: 'Eli', say: 'Add 2: 2 + 2 = 4.', pic: PIC.eli }], right: 0,
      why: '2 × 1 = 2, 2 × 2 = 4, 2 × 3 = 6: <b>times 2</b>. Chaim tested only the first point. Eli tested only the second.', pay: 'Dovid tested every point!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find y with the rule. Then across, then up.', true]; PV.ask(sc, I.next({ t: 'times', a: 2 }), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look at each pair, top and bottom.', true]; PV.ask(sc, I.two(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the pushka chart: five steps */
  var ORD = [
    ['The chart', function () { var it = I.tab({ t: 'times', a: 3 }); it.say = 'Rule: times 3. Find the missing y.'; return it; }],
    ['The dot', function () { return I.next({ t: 'times', a: 2 }); }],
    ['The rule', function () { return I.which(); }],
    ['Week 8', function () { var it = I.far({ t: 'add', a: 4 }); return it; }],
    ['Two classes', function () { return I.two(); }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The pushka chart', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five steps. Make the chart.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': done!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var r = { t: 'times', a: 2 };
    PV.ask(sc, { kind: 'pick', say: 'Dovid made this chart. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', 'Rule: times 2. 1, 2, 3 make 3, 4, 5.') + grid([[1, 3, ''], [2, 4, ''], [3, 5, '']]),
      opts: ['He added 2. Times 2 makes 2, 4, 6.', 'He is right: the dots go up.', 'He should times by 3.'], right: 0, n: 'added instead of times',
      why: 'Times 2: 2 × 1 = 2, 2 × 2 = 4, 2 × 3 = 6.', pay: 'Times, not add!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Fix it. What is y when x is 3?', show: table(r, [1, 2, 3], 2), short: 'times 2 x=3', why: '2 × 3 = <b>6</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 24, max: 2, say: 'Find the volume in cubes.', show: B('a box 4 long, 3 wide, 2 high'), short: 'volume 4 3 2', why: '4 × 3 × 2 = <b>24</b> cubes.' },
      I.tab(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 8, max: 2, say: 'What is 2/3 of 12?', show: B('2/3 × 12 = ' + Q), short: '2/3 of 12', why: '12 ÷ 3 = 4. 4 × 2 = <b>8</b>.' },
      { kind: 'pad', n: 1.2, max: 4, dec: true, say: 'Multiply. Count the digits after the point.', show: B('0.4 × 3 = ' + Q), short: '0.4 × 3', why: '4 × 3 = 12. One digit after the point: <b>1.2</b>.' },
      I.next()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'A rule makes the <em>points</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your pushka chart', home: 'Make a rule. Plot 4 points.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: [COIN], size: 2.2, n: 10, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return [35 + (i % 5) * 2.6, 64 - Math.floor(i / 5) * 3.2, 0]; }) } },   /* one more coin in the pushka */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g5-cgrid6', skill: 'I can plot points from a rule and see the pattern on the grid.', builds: 'Naming and plotting points on a grid', grower: { label: 'Coins', slots: 40 }, screens: S }); });
})();
