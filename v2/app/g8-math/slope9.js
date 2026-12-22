/* v2/app/g8-math/slope9.js: Level 8 Math, slope and rate of change (MATH.ALG.L09.01 on the map; 8.EE.B.5-6, 8.F.B.4, Pre-Algebra ch. 8).
   I can find the slope of a line: rise ÷ run. Builds on g8-math fn9 (a function rule and its table).
   Story: the cable car up the mountain: how many meters up for each meter across, each minute.
   Model (traditional, RULES 18): slope = rise ÷ run = (y₂ − y₁) ÷ (x₂ − x₁), the same order top and bottom. A line going down
   has a negative slope. In a table the slope is the change in y for each 1 in x. A rate of change is a slope with units.
   Direct variation: y = kx, so k = y ÷ x, then y = k × the new x.
   Kinds: pad (with the minus key), pick by value (which number is the slope), pick then pad (big moment), who.
   Mistake met head-on: run ÷ rise (flipped) for (1, 2) and (3, 8). Big moment: five slopes on the mountain.
   Two-right test (PROMPT-V6 section 4): whichSlope offers m, 1/m and −m with |m| 2 to 5, so the three are never equal; the right
   one sits first, middle or last at random (G4.shuf). Every key is checked from the screen by
   docs/v2-all/program/l8-checks/chkl8a.js. Who's right? turn: Avrumi (fn9 was Dovid). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/g1-cable-car-mountain-bg.webp', alt: 'A snowy mountain with red cable cars climbing up a cable to the top',
    car: '/pics/cc-car.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:' + (t.replace(/<[^>]*>/g, '').length > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };   /* a long line fits at 390 */
  var Q = '<span style="color:#e0452b">?</span>';
  /* a long sum (the big moment's) gets a smaller font so it fits a phone (MATH-L8-A review, REV4) */
  var Bl = function (t) { return t.length > 14 ? B('<span style="font-size:.5em;white-space:nowrap">' + t + '</span>') : Bs(t); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  var pt = function (x, y) { return '(' + sg(x) + ', ' + sg(y) + ')'; };
  var SL = function (m) { return { m: PV.pick([-4, -3, -2, -1, 1, 2, 3, 4]) }; };
  /* a 0-10 grid with a line through two points, each labelled */
  var GRID = function (x1, y1, x2, y2) { var u = 20, o = 20, X = function (x) { return o + x * u; }, Y = function (y) { return o + (10 - y) * u; }, g = '', m = (y2 - y1) / (x2 - x1);
    for (var i = 0; i <= 10; i++) g += '<line x1="' + X(i) + '" y1="' + Y(0) + '" x2="' + X(i) + '" y2="' + Y(10) + '" stroke="#e3d6b8" stroke-width="1"/><line x1="' + X(0) + '" y1="' + Y(i) + '" x2="' + X(10) + '" y2="' + Y(i) + '" stroke="#e3d6b8" stroke-width="1"/>';
    var xa = Math.max(0, Math.min(10, x1 + (m > 0 ? (0 - y1) / m : (10 - y1) / m))), xb = Math.min(10, Math.max(0, x1 + (m > 0 ? (10 - y1) / m : (0 - y1) / m)));
    return '<svg viewBox="0 0 260 240" style="width:min(310px,76vw);display:block;margin:4px auto" role="img" aria-label="a line on a grid">' + g +
      '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(10) + '" y2="' + Y(0) + '" stroke="#3a2a1a" stroke-width="2"/><line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(0) + '" y2="' + Y(10) + '" stroke="#3a2a1a" stroke-width="2"/>' +
      '<line x1="' + X(xa) + '" y1="' + Y(y1 + m * (xa - x1)) + '" x2="' + X(xb) + '" y2="' + Y(y1 + m * (xb - x1)) + '" stroke="#1f6fb2" stroke-width="3"/>' +
      [[x1, y1], [x2, y2]].map(function (p) { return '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="#c0392b"/><text x="' + (X(p[0]) + 7) + '" y="' + (Y(p[1]) - 7) + '" font-size="15" font-weight="700" fill="#c0392b">' + pt(p[0], p[1]) + '</text>'; }).join('') + '</svg>'; };
  var TAB = function (xs, ys) { var td = 'style="border:2px solid #e3cf9e;padding:4px 14px;text-align:center"', c = function (v) { return '<td ' + td + '>' + sg(v) + '</td>'; };
    return '<table style="margin:6px auto;border-collapse:collapse;font-size:24px;background:#fff"><tr><th ' + td + '>x</th>' + xs.map(c).join('') + '</tr><tr><th ' + td + '>y</th>' + ys.map(c).join('') + '</tr></table>'; };
  /* two points with whole slope m: y stays 0 or more */
  var two = function (m, run, xr, ytop) { var x1 = R(0, xr), y1 = m > 0 ? R(0, ytop - m * run) : R(-m * run, ytop); return [x1, y1, x1 + run, y1 + m * run]; };
  /* ON THE MOUNTAIN (S1-FIX 2026-12-22, check S1): a 0-10 grid lies on the mountain in the picture; the cable runs between two stations.
     He finds the slope by moving the car: tap where the car is after 1 across (the rise for a run of 1 IS the slope), or after k across
     when the slope is given. The car he places is the piece; every first-try right answer adds a car on the real cable. */
  var BOX = [4, 3, 51, 97];   /* the picture is 2:1, so 47% wide = 94% high: square cells, the left half of the picture (the real cable stays free on the right) */
  var onHill = function (o) { return { kind: 'plot', box: BOX, min: 0, max: 10, pin: PIC.car, pinSize: 1.7, pts: o.pts, path: o.path, at: o.at, say: o.say, show: o.show || '', n: pt(o.at[0], o.at[1]), short: o.short, why: o.why, pay: o.pay }; };
  var I = {
    /* the cable is drawn from A to B: tap where the car is 1 across from A (reading rise for a run of 1) */
    climb: function () { var m = PV.pick([-3, -2, -1, 1, 2, 3]), run = R(2, Math.min(4, Math.floor(9 / Math.abs(m)))), P = two(m, run, 10 - run, 10);
      return onHill({ pts: [[P[0], P[1], 'A'], [P[2], P[3], 'B']], path: [[P[0], P[1]], [P[2], P[3]]], at: [P[0] + 1, P[1] + m], say: 'The car goes 1 across from A. Tap where it is.',
        show: tell('From A to B: ' + (m < 0 ? 'down ' : 'up ') + Math.abs(m * run) + ', across ' + run + '.'), short: 'climb ' + pt(P[0], P[1]) + pt(P[2], P[3]), pay: 'Slope ' + sg(m) + '!',
        why: (m < 0 ? 'Down ' : 'Up ') + Math.abs(m * run) + ' for ' + run + ' across is ' + (m < 0 ? 'down ' : 'up ') + Math.abs(m) + ' for 1 across: ' + pt(P[0] + 1, P[1] + m) + '. The slope is <b>' + sg(m) + '</b>.' }); },
    /* B is given only in numbers: he works out rise ÷ run, then puts the car 1 across from A (f: show the sum) */
    ptsAct: function (f) { var m = SL().m; if (Math.abs(m) > 3) m = m > 0 ? 3 : -3; var run = R(2, Math.min(4, Math.floor(9 / Math.abs(m)))), P = two(m, run, 10 - run, 10), rise = P[3] - P[1];
      return onHill({ pts: [[P[0], P[1], 'A']], at: [P[0] + 1, P[1] + m], say: 'Put the car 1 across from A.',
        show: Bs('A ' + pt(P[0], P[1]) + ', B ' + pt(P[2], P[3])) + (f ? Bs('(' + P[3] + ' − ' + P[1] + ') ÷ (' + P[2] + ' − ' + P[0] + ') = ' + Q) : ''), short: 'car from ' + pt(P[0], P[1]) + ' to ' + pt(P[2], P[3]), pay: 'Slope ' + sg(m) + '!',
        why: 'Rise: ' + P[3] + ' − ' + P[1] + ' = ' + sg(rise) + '. Run: ' + P[2] + ' − ' + P[0] + ' = ' + run + '. Slope ' + sg(rise) + ' ÷ ' + run + ' = ' + sg(m) + ', so 1 across is ' + (m < 0 ? 'down ' : 'up ') + Math.abs(m) + ': <b>' + pt(P[0] + 1, P[1] + m) + '</b>.' }); },
    /* the slope is given: the car goes k across from A; tap where it is */
    place: function () { var m = PV.pick([-2, -1, 1, 2, 3]), k = R(2, Math.min(4, Math.floor(9 / Math.abs(m)))), P = two(m, k, 10 - k, 10);
      return onHill({ pts: [[P[0], P[1], 'A']], at: [P[2], P[3]], say: 'Slope ' + sg(m) + '. The car goes ' + k + ' across. Tap where it is.',
        show: tell('It starts at A ' + pt(P[0], P[1]) + '.'), short: 'slope ' + m + ' from ' + pt(P[0], P[1]) + ' ' + k + ' across', pay: pt(P[2], P[3]) + '!',
        why: 'Each 1 across: ' + (m < 0 ? 'down ' : 'up ') + Math.abs(m) + '. ' + k + ' across: ' + (m < 0 ? 'down ' : 'up ') + Math.abs(m * k) + '. From ' + pt(P[0], P[1]) + ' to <b>' + pt(P[2], P[3]) + '</b>.' }); },
    /* slope from two points (f: show the sum, Level 1 only) */
    pts: function (f) { var m = SL().m, P = two(m, R(1, 5), 6, 20), rise = P[3] - P[1], run = P[2] - P[0];
      return { kind: 'pad', n: m, max: 2, neg: true, say: 'What is the slope?', show: Bs(pt(P[0], P[1]) + ' and ' + pt(P[2], P[3])) + (f ? Bs('(' + P[3] + ' − ' + P[1] + ') ÷ (' + P[2] + ' − ' + P[0] + ') = ' + Q) : ''), short: 'slope ' + pt(P[0], P[1]) + pt(P[2], P[3]),
        why: 'Rise: ' + P[3] + ' − ' + P[1] + ' = ' + sg(rise) + '. Run: ' + P[2] + ' − ' + P[0] + ' = ' + run + '. ' + sg(rise) + ' ÷ ' + run + ' = <b>' + sg(m) + '</b>.' }; },
    /* slope from a line on the grid */
    graph: function () { var m = PV.pick([-3, -2, -1, 1, 2, 3]), run = R(2, Math.min(4, Math.floor(9 / Math.abs(m)))), P = two(m, run, 3, 9), rise = P[3] - P[1];
      return { kind: 'pad', n: m, max: 2, neg: true, say: 'What is the slope of the line?', show: GRID(P[0], P[1], P[2], P[3]), short: 'graph ' + pt(P[0], P[1]) + pt(P[2], P[3]),
        why: (rise < 0 ? 'Down ' + (-rise) : 'Up ' + rise) + ', across ' + run + ': ' + sg(rise) + ' ÷ ' + run + ' = <b>' + sg(m) + '</b>.' }; },
    /* rate of change from a table */
    table: function () { var m = SL().m, b = m > 0 ? R(0, 9) : R(3 * -m, 3 * -m + 6), xs = [0, 1, 2, 3], ys = xs.map(function (x) { return b + m * x; });
      return { kind: 'pad', n: m, max: 2, neg: true, say: 'How much does y change each step?', show: TAB(xs, ys), short: 'table ' + ys.join(','),
        why: 'Each step: ' + ys[1] + ' − ' + ys[0] + ' = <b>' + sg(m) + '</b>. That is the slope.' }; },
    /* which number is the slope? */
    whichSlope: function () { var m = PV.pick([-5, -4, -3, -2, 2, 3, 4, 5]), P = two(m, 1, 5, 12), fr = (m < 0 ? '−' : '') + '1/' + Math.abs(m);
      return G4.shuf({ kind: 'pick', say: 'Which is the slope?', show: Bs(pt(P[0], P[1]) + ' and ' + pt(P[2], P[3])), opts: [sg(m), fr, sg(-m)], right: 0, n: sg(m), short: 'which slope ' + pt(P[0], P[1]) + pt(P[2], P[3]),
        why: 'Rise ÷ run: (' + P[3] + ' − ' + P[1] + ') ÷ (' + P[2] + ' − ' + P[0] + ') = <b>' + sg(m) + '</b>.' }); },
    /* a rate of change in a story */
    rate: function () { var t1 = R(1, 4), dt = R(2, 5), r = R(2, 9), v1 = R(5, 20), v2 = v1 + r * dt;
      return { kind: 'pad', n: r, max: 2, say: 'How many liters each minute?', show: tell('At minute ' + t1 + ', the tank holds ' + v1 + ' liters. At minute ' + (t1 + dt) + ', it holds ' + v2 + ' liters.'), short: 'rate ' + v1 + '-' + v2,
        why: '(' + v2 + ' − ' + v1 + ') ÷ (' + (t1 + dt) + ' − ' + t1 + ') = ' + r * dt + ' ÷ ' + dt + ' = <b>' + r + '</b> liters a minute.' }; },
    /* direct variation: y = kx */
    direct: function () { var k = R(2, 9), x1 = R(2, 9), x2 = R(3, 12); while (x2 === x1) x2 = R(3, 12);
      return { kind: 'pad', n: k * x2, max: 3, say: 'y = kx. Find y.', show: tell('When x = ' + x1 + ', y = ' + k * x1 + '. Find y when x = ' + x2 + '.'), short: 'direct ' + x1 + ',' + k * x1 + ' -> ' + x2,
        why: 'k = ' + k * x1 + ' ÷ ' + x1 + ' = ' + k + '. y = ' + k + ' × ' + x2 + ' = <b>' + k * x2 + '</b>.' }; }
  };
  var LEVELS = [   /* 13 of 18 on the mountain (S1): climb, ptsAct, place */
    { name: 'Level 1: rise ÷ run', n: 6, gen: function (k) { return [function () { return I.ptsAct(1); }, I.climb, I.ptsAct, I.climb, I.place, I.whichSlope][k](); } },
    { name: 'Level 2: tables and rates', n: 6, gen: function (k) { return [I.climb, I.table, I.place, I.ptsAct, I.rate, I.climb][k](); } },
    { name: 'Level 3: y = kx', n: 6, gen: function (k) { return [I.direct, I.place, I.climb, I.ptsAct, I.rate, I.place][k](); } }
  ];
  var checkSet = function () { return [I.ptsAct(), I.climb(), I.place(), I.whichSlope(), I.rate(), I.ptsAct()]; };   /* 4 of 6 on the mountain; a table, y = kx and a line on paper stay in practice and the big moment */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The cable car', run: function (sc) {
    PV.show(sc, STAGE.say('Up the <em>mountain</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A cable car climbs the mountain.</p><p>It goes 200 m across.</p><p>It climbs 600 m up.</p><p>How many meters up for each meter across?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The cable car', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Up for each meter across?', show: Bs('600 m up, 200 m across'), opts: ['3 m', '400 m', '1/3 m'], right: 0, n: '3 m',
      why: 'Up ÷ across: 600 ÷ 200 = <b>3</b>. That is the slope.', pay: '3 m!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 17, max: 2, say: 'Warm-up! Put in x = 5.', show: Bs('y = 3x + 2'), short: 'y = 3x + 2, x 5', why: '3 × 5 = 15. 15 + 2 = <b>17</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: -4, max: 2, neg: true, say: 'Warm-up! Below zero.', show: Bs('(3 − 11) ÷ 2 = ' + Q), short: '(3 − 11) ÷ 2', why: '3 − 11 = −8. −8 ÷ 2 = <b>−4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: rise ÷ run', run: function (sc) {
    G4.worked(sc, 'Slope = <em>rise ÷ run</em>.', [GRID(2, 1, 5, 7), GRID(2, 1, 5, 7) + Bs('rise 6, run 3'), GRID(2, 1, 5, 7) + Bs('6 ÷ 3 = 2')],
      ['Two points on the line: (2, 1) and (5, 7).', 'Up 6 is the rise. Across 3 is the run.', 'The slope is 6 ÷ 3 = 2.'], 'Slope = rise ÷ run.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: two points', run: function (sc) {
    G4.worked(sc, 'Two points? <em>Take away</em> in order.', [Bs('(1, 4) and (4, 13)'), Bs('rise: 13 − 4 = 9'), Bs('run: 4 − 1 = 3. 9 ÷ 3 = 3')],
      ['We have no grid. Use the numbers.', 'Rise: y take away y. 13 − 4 = 9.', 'Run: x take away x, same order. 9 ÷ 3 = 3.'], 'Slope = (y₂ − y₁) ÷ (x₂ − x₁).');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: going down', run: function (sc) {
    G4.worked(sc, 'Going down? The slope is <em>negative</em>.', [GRID(1, 9, 4, 3), GRID(1, 9, 4, 3) + Bs('rise: 3 − 9 = −6'), GRID(1, 9, 4, 3) + Bs('−6 ÷ 3 = −2')],
      ['This line goes down to the right.', 'Rise: 3 − 9 = −6. It goes down 6.', 'Run 3. −6 ÷ 3 = −2.'], 'Up to the right: plus. Down to the right: minus.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: a rate', run: function (sc) {
    G4.worked(sc, 'A rate of change is <em>a slope</em>.', [tell('Minute 1: 50 m up. Minute 4: 200 m up.'), Bs('200 − 50 = 150'), Bs('150 ÷ 3 = 50')],
      ['The cable car climbs as the minutes go by.', 'It climbed 150 m.', 'In 3 minutes: 50 m each minute.'], 'Rate = change in y ÷ change in x.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: y = kx', run: function (sc) {
    G4.worked(sc, 'y = kx: <em>find k</em> first.', [tell('x = 4, y = 12. Find y when x = 7.'), Bs('k = 12 ÷ 4 = 3'), Bs('y = 3 × 7 = 21')],
      ['y grows the same way as x.', 'k = y ÷ x = 3.', 'Now y = 3 × 7 = 21.'], 'y = kx. k = y ÷ x.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Rise first, then run.', false]; PV.ask(sc, I.pts(1), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Rise ÷ run.', true];
    PV.ask(sc, { kind: 'who', say: '(2, 3) and (6, 11). The slope?', show: Bs('(2, 3) and (6, 11)'),
      opts: [{ name: 'Avrumi', say: 'It is 2. Up 8, across 4.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'It is 1/2. 4 ÷ 8.', pic: PIC.binyamin }, { name: 'Yehuda', say: 'It is 4. 8 ÷ 2.', pic: PIC.yehuda }], right: 0,
      why: 'Rise 11 − 3 = 8. Run 6 − 2 = 4. 8 ÷ 4 = <b>2</b>. Binyamin flipped it. Yehuda used 2, not the run.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Down to the right is minus.', true]; PV.ask(sc, I.graph(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find k first.', true]; PV.ask(sc, I.direct(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five slopes on the mountain: [name, story, right way, two slips, answer] */
  var BIG = [
    ['The cable car', 'It climbs from 100 m to 300 m in 4 minutes. Meters a minute?', '(300 − 100) ÷ 4', ['300 ÷ 4', '4 ÷ (300 − 100)'], 50],
    ['The ski path', 'From (0, 90) down to (6, 30). The slope?', '(30 − 90) ÷ 6', ['(90 − 30) ÷ 6', '6 ÷ (30 − 90)'], -10],
    ['The ramp', 'It rises 2 m over 8 m across. The slope?', '2 ÷ 8', ['8 ÷ 2', '2 × 8'], 0.25],
    ['The ski rental', 'y = kx. 3 hours cost $36. 5 hours?', '36 ÷ 3 × 5', ['36 ÷ 5 × 3', '36 + 2'], 60],
    ['The hike', 'At hour 1 we are 400 m up. At hour 3, 1000 m up. Meters an hour?', '(1000 − 400) ÷ (3 − 1)', ['1000 ÷ 3', '(1000 − 400) ÷ 3'], 300]
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Mountain slopes', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five slopes on the mountain.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1]);
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[2]].concat(o[3]), right: 0, n: o[2], short: 'slope ' + (bi + 1),
      why: 'Change in y ÷ change in x: <b>' + o[2] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[4], max: 4, neg: true, dec: true, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bl(o[2] + ' = ' + Q), short: o[2], pay: sg(o[4]) + '!', why: o[2] + ' = <b>' + sg(o[4]) + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[2] + ' = ' + sg(o[4]) }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: Bs('(1, 2) and (3, 8)') + G4.oopsShow(PIC.yehuda, 'Yehuda', 'Slope = 2 ÷ 6 = 1/3 ?'),
      opts: ['He flipped it. Slope is rise ÷ run: 6 ÷ 2.', 'He should add: 6 + 2.', 'He should do 8 ÷ 3.'], right: 0, n: 'flipped',
      why: 'Rise 8 − 2 = 6 goes on top. Run 3 − 1 = 2 goes below.', pay: 'Rise on top!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 3, max: 2, neg: true, say: 'Fix it. What is the slope?', show: Bs('(1, 2) and (3, 8)'), short: 'fix', why: '6 ÷ 2 = <b>3</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 26, max: 2, say: 'What is term 8?', show: Bs('5, 8, 11, 14, ...') + tell('Term 1 is 5. Find term 8.'), short: 'term 8', why: '5 + 7 × 3 = <b>26</b>.' },
      { kind: 'pad', n: 78.5, max: 4, dec: true, say: 'The area of the circle? Use 3.14.', show: tell('r = 5 cm.') + Bs('3.14 × 5 × 5 = ' + Q), short: 'area r 5', why: '3.14 × 25 = <b>78.5</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'Solve. What is n?', show: Bs('2n + 7 = 25'), short: '2n + 7 = 25', why: 'Take 7: 2n = 18. Divide by 2: n = <b>9</b>.' },
      { kind: 'pad', n: 20, max: 2, say: 'What percent is it?', show: Bs('6 out of 30'), short: '6 of 30', why: '6 ÷ 30 = 0.2 = <b>20</b>%.' },
      I.ptsAct()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Slope = <em>rise ÷ run</em>. Down to the right is minus.', pic: PIC.scene, alt: PIC.alt, title: 'Your mountain slopes', home: 'Find a ramp or stairs. Measure up and across. Work out the slope.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every first-try right answer hangs one more car on the real cable, from the bottom station up */
    grows: { pieces: [PIC.car], size: 4, n: 10, path: [[49, 46], [89, 15], 0] } }, shufPicks: true, id: 'g8-slope9', skill: 'I can find the slope of a line: rise ÷ run.', builds: 'Level 8: functions and sequences', grower: { label: 'Slopes', slots: 40 }, screens: S }); });
})();
