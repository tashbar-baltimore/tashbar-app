/* v2/app/g8-math/line9.js: Level 8 Math, the equation of a line (MATH.FUNC.L09.02 on the map; 8.EE.B.6, 8.F.B.4, Pre-Algebra ch. 8).
   I can write and use a line's equation: y = mx + b. Builds on g8-math slope9 (slope = rise ÷ run).
   Story: the ride to Bubby: a price to start and a price for each mile.
   Model (traditional, RULES 18): in y = mx + b, m is the slope (the number with x) and b is where the line crosses the y-axis
   (the y when x = 0). From a graph: read b where it crosses, then rise ÷ run. From two points: m = rise ÷ run, then
   b = y − m × x for one point. A story: the price for each mile is m, the price to start is b.
   Kinds: pad (with the minus key), pick by value (which equation), pick then pad (big moment), who.
   Mistake met head-on: m and b swapped ($4 to start, $3 a mile written y = 4x + 3). Big moment: five rides and lines.
   Two-right test (PROMPT-V6 section 4): every equation pick offers y = mx + b, y = bx + m and one sign slip, with m and b
   never equal (and m never −b), so exactly one fits; the right one sits first, middle or last at random (G4.shuf).
   Every key is checked from the screen by docs/v2-all/program/l8-checks/chkl8a.js. Who's right? turn: Binyamin (slope9 was Avrumi). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-frac0401-today.webp', alt: 'Two boys at a bus stop point down a long road lined with evenly spaced stops',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  /* a long sum (the big moment's) gets a smaller font so it fits a phone (MATH-L8-A review, REV4) */
  var Bl = function (t) { return t.length > 14 ? B('<span style="font-size:.5em;white-space:nowrap">' + t + '</span>') : Bs(t); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  var pt = function (x, y) { return '(' + sg(x) + ', ' + sg(y) + ')'; };
  /* y = mx + b written the way a book writes it: y = x + 4, y = −x + 4, y = 3x − 2 */
  var EQ = function (m, b) { return 'y = ' + (m === 1 ? '' : m === -1 ? '−' : sg(m)) + 'x' + (b > 0 ? ' + ' + b : b < 0 ? ' − ' + (-b) : ''); };
  var GRID = function (x1, y1, x2, y2) { var u = 20, o = 20, X = function (x) { return o + x * u; }, Y = function (y) { return o + (10 - y) * u; }, g = '', m = (y2 - y1) / (x2 - x1);
    for (var i = 0; i <= 10; i++) g += '<line x1="' + X(i) + '" y1="' + Y(0) + '" x2="' + X(i) + '" y2="' + Y(10) + '" stroke="#e3d6b8" stroke-width="1"/><line x1="' + X(0) + '" y1="' + Y(i) + '" x2="' + X(10) + '" y2="' + Y(i) + '" stroke="#e3d6b8" stroke-width="1"/>';
    var xa = Math.max(0, Math.min(10, x1 + (m > 0 ? (0 - y1) / m : (10 - y1) / m))), xb = Math.min(10, Math.max(0, x1 + (m > 0 ? (10 - y1) / m : (0 - y1) / m)));
    return '<svg viewBox="0 0 260 240" style="width:min(310px,76vw);display:block;margin:4px auto" role="img" aria-label="a line on a grid">' + g +
      '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(10) + '" y2="' + Y(0) + '" stroke="#3a2a1a" stroke-width="2"/><line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(0) + '" y2="' + Y(10) + '" stroke="#3a2a1a" stroke-width="3"/>' +
      '<text x="' + (X(0) + 4) + '" y="14" font-size="13" fill="#3a2a1a">y-axis</text>' +
      '<line x1="' + X(xa) + '" y1="' + Y(y1 + m * (xa - x1)) + '" x2="' + X(xb) + '" y2="' + Y(y1 + m * (xb - x1)) + '" stroke="#1f6fb2" stroke-width="3"/>' +
      [[x1, y1], [x2, y2]].map(function (p) { return '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="#c0392b"/><text x="' + (X(p[0]) + 7) + '" y="' + (Y(p[1]) - 7) + '" font-size="15" font-weight="700" fill="#c0392b">' + pt(p[0], p[1]) + '</text>'; }).join('') + '</svg>'; };
  var M = function () { return PV.pick([-3, -2, -1, 1, 2, 3, 4, 5]); };
  /* b from 1 to 9, never equal to m or −m (so y = bx + m and the sign slip are always different equations) */
  var Bv = function (m) { var b = R(1, 9); while (b === Math.abs(m)) b = R(1, 9); return b; };
  var eqPick = function (m, b) { return [EQ(m, b), EQ(b, m), EQ(m, -b)]; };
  /* ON THE ROAD (S1-FIX 2026-12-22, check S1): a 0-10 grid lies over the field beside the road to Bubby (x: miles along the stops,
     y: dollars). He puts points of the line on it: where it crosses the y-axis (b), the point for a given x, the next point
     from b and m, or b from two points. Every first-try right answer adds a coin to the fare on the sidewalk. */
  var BOX = [51, 2, 99.5, 88];   /* the picture is 1100 x 620: 48.5% wide = 86% high, square cells */
  var onRoad = function (o) { return { kind: 'plot', box: BOX, min: 0, max: 10, pts: o.pts || [], path: o.path, at: o.at, say: o.say, show: o.show || '', n: pt(o.at[0], o.at[1]), short: o.short, why: o.why, pay: o.pay }; };
  /* m and b with the line inside 0..10 for x from 0 to 4 */
  var MB = function () { var m = PV.pick([-2, -1, 1, 2]), b = m > 0 ? R(0, 10 - 4 * m) : R(-4 * m, 10); if (b === Math.abs(m)) return MB(); return [m, b]; };
  var I = {
    /* tap where the line crosses the y-axis: b */
    crossB: function () { var q = MB(), m = q[0], b = q[1];
      return onRoad({ at: [0, b], say: 'Tap where it crosses the y-axis.', show: Bs(EQ(m, b)), short: 'cross ' + EQ(m, b), pay: 'b = ' + b + '!',
        why: 'At x = 0, ' + sg(m) + ' × 0 = 0, so y = <b>' + b + '</b>. The line crosses at ' + pt(0, b) + '.' }); },
    /* put the point for x on the grid (f: show the sum) */
    onLineAct: function (f) { var q = MB(), m = q[0], b = q[1], x = R(1, 4), y = m * x + b;
      return onRoad({ at: [x, y], say: 'Put the point for x = ' + x + '.', show: Bs(EQ(m, b)) + (f ? Bs(sg(m) + ' × ' + x + ' + ' + b + ' = ' + Q) : ''), short: 'point ' + EQ(m, b) + ' x ' + x, pay: pt(x, y) + '!',
        why: sg(m) + ' × ' + x + ' = ' + sg(m * x) + '. ' + sg(m * x) + ' + ' + b + ' = ' + sg(y) + ': <b>' + pt(x, y) + '</b>.' }); },
    /* b is on the grid: tap the next point, 1 across (the slope does it) */
    draw1: function () { var q = MB(), m = q[0], b = q[1];
      return onRoad({ pts: [[0, b, 'b']], at: [1, b + m], say: 'It starts at b. Tap the next point, 1 across.', show: Bs(EQ(m, b)), short: 'next ' + EQ(m, b), pay: 'Slope ' + sg(m) + '!',
        why: 'The slope is ' + sg(m) + ': 1 across, ' + (m < 0 ? 'down ' : 'up ') + Math.abs(m) + '. From ' + pt(0, b) + ' to <b>' + pt(1, b + m) + '</b>.' }); },
    /* two points are on the grid: tap where the line crosses the y-axis */
    twoPtsAct: function () { var q = MB(), m = q[0], b = q[1], x1 = R(1, 2), x2 = x1 + R(1, 2), y1 = m * x1 + b, y2 = m * x2 + b;
      return onRoad({ pts: [[x1, y1, 'A'], [x2, y2, 'B']], at: [0, b], say: 'Tap where this line crosses the y-axis.', show: Bs('A ' + pt(x1, y1) + ', B ' + pt(x2, y2)), short: 'b from ' + pt(x1, y1) + pt(x2, y2), pay: 'b = ' + b + '!',
        why: 'm = ' + sg(y2 - y1) + ' ÷ ' + (x2 - x1) + ' = ' + sg(m) + '. Back ' + x1 + ' from A: ' + sg(y1) + (m < 0 ? ' + ' + (-m * x1) : ' − ' + (m * x1)) + ' = ' + b + '. It crosses at <b>' + pt(0, b) + '</b>.' }); },
    /* read m or b from the equation */
    readM: function () { var m = M(), b = Bv(m);
      return { kind: 'pad', n: m, max: 2, neg: true, say: 'What is the slope, m?', show: Bs(EQ(m, b)), short: 'm of ' + EQ(m, b), why: 'The number with x is the slope: <b>' + sg(m) + '</b>.' }; },
    readB: function () { var m = M(), b = Bv(m);
      return { kind: 'pad', n: b, max: 2, neg: true, say: 'Where does it cross the y-axis?', show: Bs(EQ(m, b)), short: 'b of ' + EQ(m, b), why: 'b is where it crosses: at x = 0, y = <b>' + b + '</b>.' }; },
    /* put in x (f: show the sum, Level 1 only) */
    onLine: function (f) { var m = M(), b = Bv(m), x = R(2, 9), y = m * x + b;
      return { kind: 'pad', n: y, max: 2, neg: true, say: 'Put in x. What is y?', show: Bs(EQ(m, b)) + tell('x = ' + x + '.') + (f ? Bs(sg(m) + ' × ' + x + ' + ' + b + ' = ' + Q) : ''), short: 'on ' + EQ(m, b) + ' x ' + x,
        why: sg(m) + ' × ' + x + ' = ' + sg(m * x) + '. + ' + b + ' = <b>' + sg(y) + '</b>.' }; },
    /* write it from m and b */
    write: function () { var m = M(), b = Bv(m);
      return G4.shuf({ kind: 'pick', say: 'Which equation is it?', show: tell('The slope is ' + sg(m) + '. It crosses the y-axis at ' + b + '.'), opts: eqPick(m, b), right: 0, n: EQ(m, b), short: 'write m ' + m + ' b ' + b,
        why: 'm goes with x, b is added: <b>' + EQ(m, b) + '</b>.' }); },
    /* the equation of a line on the grid */
    graphEq: function () { var m = PV.pick([-2, -1, 1, 2, 3]), b = m > 0 ? R(1, 4) : R(6, 9); while (b === Math.abs(m)) b = m > 0 ? R(1, 4) : R(6, 9);
      var run = m > 0 ? Math.min(3, Math.floor((9 - b) / m)) : Math.min(3, Math.floor(b / -m));
      return G4.shuf({ kind: 'pick', say: 'Which equation is the line?', show: GRID(0, b, run, b + m * run), opts: eqPick(m, b), right: 0, n: EQ(m, b), short: 'graph ' + EQ(m, b),
        why: 'It crosses at ' + b + '. Rise ÷ run = ' + sg(m * run) + ' ÷ ' + run + ' = ' + sg(m) + ': <b>' + EQ(m, b) + '</b>.' }); },
    /* b from two points */
    twoPts: function () { var m = M(), b = R(1, 9), x1 = R(1, 3), x2 = x1 + R(1, 3), y1 = m * x1 + b, y2 = m * x2 + b;
      return { kind: 'pad', n: b, max: 2, neg: true, say: 'Find b in y = mx + b.', show: Bs(pt(x1, y1) + ' and ' + pt(x2, y2)), short: 'b from ' + pt(x1, y1) + pt(x2, y2),
        why: 'm = ' + sg(y2 - y1) + ' ÷ ' + (x2 - x1) + ' = ' + sg(m) + '. b = ' + sg(y1) + (m < 0 ? ' + ' + (-m) : ' − ' + m) + ' × ' + x1 + ' = <b>' + b + '</b>.' }; },
    /* the ride: which equation? */
    storyEq: function () { var m = R(2, 5), b = Bv(m) ;
      return G4.shuf({ kind: 'pick', say: 'Which equation fits the ride?', show: tell('A ride costs $' + b + ' to start and $' + m + ' a mile. x is the miles.'), opts: [EQ(m, b), EQ(b, m), 'y = ' + (m + b) + 'x'], right: 0, n: EQ(m, b), short: 'ride eq ' + m + ',' + b,
        why: 'Each mile adds $' + m + ': ' + m + 'x. Then $' + b + ' to start: <b>' + EQ(m, b) + '</b>.' }); },
    /* the ride: how much? */
    storyCost: function () { var m = R(2, 5), b = R(2, 9), n = R(4, 15);
      return { kind: 'pad', n: m * n + b, max: 2, say: 'How much for ' + n + ' miles?', show: tell('A ride costs $' + b + ' to start and $' + m + ' a mile.'), short: 'ride ' + n,
        why: m + ' × ' + n + ' + ' + b + ' = <b>$' + (m * n + b) + '</b>.' }; }
  };
  var LEVELS = [   /* 13 of 18 on the road grid (S1): crossB, onLineAct, draw1, twoPtsAct */
    { name: 'Level 1: read y = mx + b', n: 6, gen: function (k) { return [I.crossB, I.readM, function () { return I.onLineAct(1); }, I.crossB, I.onLineAct, I.write][k](); } },
    { name: 'Level 2: from a graph', n: 6, gen: function (k) { return [I.draw1, I.graphEq, I.draw1, I.twoPtsAct, I.onLineAct, I.crossB][k](); } },
    { name: 'Level 3: from points and stories', n: 6, gen: function (k) { return [I.twoPtsAct, I.storyEq, I.storyCost, I.twoPtsAct, I.draw1, I.onLineAct][k](); } }
  ];
  var checkSet = function () { return [I.crossB(), I.write(), I.draw1(), I.twoPtsAct(), I.storyCost(), I.onLineAct()]; };   /* 4 of 6 on the grid */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The ride', run: function (sc) {
    PV.show(sc, STAGE.say('A ride to <em>Bubby</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli and Eli wait for a ride to Bubby.</p><p>The ride costs $3 to start.</p><p>Then it costs $2 a mile.</p><p>Bubby lives 9 miles away. How much is the ride?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The ride', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How much for 9 miles?', show: Bs('$3 to start, $2 a mile'), opts: ['$18', '$21', '$45'], right: 1, n: '$21',
      why: '2 × 9 = 18 for the miles. + $3 to start = <b>$21</b>.', pay: '$21!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, neg: true, say: 'Warm-up! What is the slope?', show: Bs('(1, 4) and (3, 10)'), short: 'slope (1,4)(3,10)', why: '(10 − 4) ÷ (3 − 1) = 6 ÷ 2 = <b>3</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 23, max: 2, say: 'Warm-up! Put in x = 4.', show: Bs('y = 5x + 3'), short: 'y = 5x + 3, x 4', why: '5 × 4 = 20. 20 + 3 = <b>23</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: m and b', run: function (sc) {
    G4.worked(sc, 'y = <em>m</em>x + <em>b</em>.', [Bs('y = 2x + 1'), Bs('y = 2x + 1') + Bs('m = 2: the slope'), GRID(0, 1, 3, 7) + Bs('b = 1: it crosses at 1')],
      ['Every straight line has an equation like this.', 'm is the number with x. It is the slope.', 'b is where the line crosses the y-axis.'], 'm is the slope. b is where it crosses the y-axis.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: write it', run: function (sc) {
    G4.worked(sc, 'Write it: <em>m</em> with x, then <em>+ b</em>.', [tell('Slope 3. It crosses at 4.'), Bs('y = 3x'), Bs('y = 3x + 4')],
      ['We know the slope and where it crosses.', 'Put the slope with x: 3x.', 'Then add where it crosses: + 4.'], 'Slope m and crossing b make y = mx + b.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: from a graph', run: function (sc) {
    G4.worked(sc, 'From a graph: <em>b first</em>, then the slope.', [GRID(0, 2, 2, 8), GRID(0, 2, 2, 8) + Bs('b = 2'), GRID(0, 2, 2, 8) + Bs('6 ÷ 2 = 3: y = 3x + 2')],
      ['Find where the line crosses the y-axis.', 'It crosses at (0, 2). So b = 2.', 'Rise 6, run 2. The slope is 3.'], 'Read b where it crosses. Then rise ÷ run is m.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: two points', run: function (sc) {
    G4.worked(sc, 'Two points: <em>m first</em>, then b.', [Bs('(1, 5) and (3, 11)'), Bs('m = 6 ÷ 2 = 3'), Bs('b = 5 − 3 × 1 = 2')],
      ['We know two points on the line.', 'Rise ÷ run: (11 − 5) ÷ (3 − 1) = 3.', 'Use one point: b = y − m × x = 2.'], 'm = rise ÷ run. b = y − m × x.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: a story', run: function (sc) {
    G4.worked(sc, 'In a story: <em>each mile</em> is m.', [tell('$3 to start. $2 a mile.'), Bs('each mile: 2x'), Bs('y = 2x + 3')],
      ['x is the miles. y is the cost.', 'Each mile adds $2. That is the slope.', 'The $3 to start is b.'], 'The price for each one is m. The start price is b.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times first, then add b.', false]; PV.ask(sc, I.onLine(1), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['m is the number with x.', true];
    PV.ask(sc, { kind: 'who', say: 'y = −2x + 6. What is the slope?', show: Bs('y = −2x + 6'),
      opts: [{ name: 'Avrumi', say: 'It is 6. The last number.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'It is −2. The number with x.', pic: PIC.binyamin }, { name: 'Yehuda', say: 'It is 2. Slopes are plus.', pic: PIC.yehuda }], right: 1,
      why: 'The slope is the number with x: <b>−2</b>. 6 is b. A line going down has a minus slope.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Where does it cross? That is b.', true]; PV.ask(sc, I.graphEq(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['m first. Then b = y − m × x.', true]; PV.ask(sc, I.twoPts(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five rides and lines: [name, story, right way, two slips, answer] */
  var BIG = [
    ['The ride to Bubby', '$3 to start, $2 a mile. 9 miles?', '2 × 9 + 3', ['3 × 9 + 2', '(2 + 3) × 9'], 21],
    ['The bike rental', 'y = 4x + 10. x is hours. 6 hours?', '4 × 6 + 10', ['10 × 6 + 4', '4 + 6 + 10'], 34],
    ['A line', 'Slope 2, through (3, 11). Find b.', '11 − 2 × 3', ['11 − 3', '11 ÷ 2 − 3'], 5],
    ['Another line', 'Through (2, 7) and (5, 16). The slope?', '(16 − 7) ÷ (5 − 2)', ['16 ÷ 5', '(5 − 2) ÷ (16 − 7)'], 3],
    ['The pool pass', '$15 to join, $6 a visit. 8 visits?', '6 × 8 + 15', ['15 × 8 + 6', '6 + 8 + 15'], 63]
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Rides and lines', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five rides and lines.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1]);
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[2]].concat(o[3]), right: 0, n: o[2], short: 'line ' + (bi + 1),
      why: 'The right way: <b>' + o[2] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[4], max: 3, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bl(o[2] + ' = ' + Q), short: o[2], pay: o[4] + '!', why: o[2] + ' = <b>' + o[4] + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[2] + ' = ' + o[4] }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: tell('$4 to start, $3 a mile.') + G4.oopsShow(PIC.dovid, 'Dovid', 'y = 4x + 3 ?'),
      opts: ['He swapped them. $3 a mile goes with x: y = 3x + 4.', 'He should add them: y = 7x.', 'He should take away: y = 4x − 3.'], right: 0, n: 'swapped',
      why: 'Each mile adds $3, so 3x. The $4 to start is b.', pay: 'm with x!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 34, max: 2, say: 'Fix it. How much for 10 miles?', show: tell('$4 to start, $3 a mile.') + Bs('y = 3x + 4'), short: 'fix', why: '3 × 10 + 4 = <b>$34</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 2, max: 2, neg: true, say: 'What is the slope?', show: Bs('(2, 1) and (5, 7)'), short: 'slope (2,1)(5,7)', why: '6 ÷ 3 = <b>2</b>.' },
      { kind: 'pad', n: 41, max: 2, say: 'What is term 10?', show: Bs('5, 9, 13, 17, ...') + tell('Term 1 is 5. Find term 10.'), short: 'term 10', why: '5 + 9 × 4 = <b>41</b>.' },
      { kind: 'pad', n: 62.8, max: 4, dec: true, say: 'The volume? Use 3.14.', show: tell('A can: r = 2 cm, h = 5 cm.') + Bs('3.14 × 2 × 2 × 5 = ' + Q), short: 'can r 2 h 5', why: '3.14 × 4 = 12.56. × 5 = <b>62.8</b>.' },
      { kind: 'pad', n: 8, max: 2, say: 'Solve. What is n?', show: Bs('5n − 6 = 34'), short: '5n − 6 = 34', why: 'Add 6: 5n = 40. Divide by 5: n = <b>8</b>.' },
      I.onLineAct()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: '<em>m</em> is the slope. <em>b</em> is the crossing.', pic: PIC.scene, alt: PIC.alt, title: 'Your rides and lines', home: 'Find a price with a start fee. Write its y = mx + b.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every first-try right answer puts one more coin for the ride on the sidewalk */
    grows: { pieces: ['/pics/ws-w-coin.webp'], size: 3.5, n: 12, path: [[3, 94], [40, 94], 0] } }, shufPicks: true, id: 'g8-line9', skill: 'I can write and use a line\'s equation: y = mx + b.', builds: 'Level 8: slope and rate of change', grower: { label: 'Lines', slots: 40 }, screens: S }); });
})();
