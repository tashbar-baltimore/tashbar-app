/* v2/app/g8-math/tran9.js: Level 8 Math, transformations on the grid (MATH.GEO.L09.01 on the map; 8.G.A.1-3, Pre-Algebra ch. 10).
   I can slide, flip and turn a shape on a grid. Builds on g6-math quad7 (the four quadrants).
   Story: Zeidy Yusupov's chess puzzles: a piece slides, the board is flipped, the board is turned.
   Model (traditional, RULES 18): a slide adds to x and y: (x + a, y + b). A flip over the x-axis changes the sign of y; over the
   y-axis, the sign of x. A half turn about (0, 0) changes both signs. A quarter turn clockwise: (x, y) becomes (y, −x).
   Slides, flips and turns keep the size and the shape (congruent): the sides and angles stay the same.
   Kinds: pad (the new x or y; an angle after the move), pick (where it lands; the rule; which move), who.
   Two-right test (PROMPT-V6 section 4): coordinate picks are three different points; the which-move pick uses a scalene right
   triangle, so a slide, a flip and a turn never give the same picture; every key is worked from the drawn grid (dots and
   shapes read from their pixels) or the words on the screen by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: flipping over the wrong axis. Big moment: Zeidy's five-move puzzle.
   Who's right? turn: Binyamin (pyth9 Avrumi). Oops: Dovid. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/chess-pieces-on-board.webp', alt: 'Chess pieces standing on a chess board',
    binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  var P = function (x, y) { return '(' + sg(x) + ', ' + sg(y) + ')'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  /* the grid, −5 to 5. pts: [x, y, label]; shapes: [[pts], colour]. Plain math model. */
  var txt = function (x, y, t, s, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + s + '" font-weight="700" fill="' + (c || '#5a3a1a') + '">' + t + '</text>'; };
  var grid = function (pts, shapes) { var u = 24, O = 135, X = function (v) { return O + v * u; }, Y = function (v) { return O - v * u; }, h = '';
    for (var v = -5; v <= 5; v++) { h += '<line x1="' + X(v) + '" y1="' + Y(-5) + '" x2="' + X(v) + '" y2="' + Y(5) + '" stroke="#e3cf9e" stroke-width="1"/><line x1="' + X(-5) + '" y1="' + Y(v) + '" x2="' + X(5) + '" y2="' + Y(v) + '" stroke="#e3cf9e" stroke-width="1"/>';
      if (v && v % 2 === 0) h += txt(X(v), O + 15, sg(v), 11) + txt(O - 10, Y(v) + 4, sg(v), 11); }
    h += '<line x1="' + X(-5) + '" y1="' + O + '" x2="' + X(5) + '" y2="' + O + '" stroke="#3a2510" stroke-width="2.5"/><line x1="' + O + '" y1="' + Y(-5) + '" x2="' + O + '" y2="' + Y(5) + '" stroke="#3a2510" stroke-width="2.5"/>' +
      txt(X(5) + 2, O - 6, 'x', 13) + txt(O + 10, Y(5) + 4, 'y', 13);
    (shapes || []).forEach(function (s) { h += '<polygon points="' + s[0].map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '" fill="' + s[1] + '" fill-opacity=".55" stroke="' + s[1] + '" stroke-width="2.5" data-shape="' + s[2] + '"/>'; });
    (pts || []).forEach(function (p) { h += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="7" fill="#d9473b" stroke="#fff" stroke-width="2" data-pt="1"/>' + (p[2] ? txt(X(p[0]) + 12, Y(p[1]) - 9, p[2], 15, '#d9473b') : ''); });
    return '<div style="text-align:center"><svg width="270" height="270" viewBox="0 0 270 270" style="max-width:70vw;height:auto" role="img" aria-label="a grid from minus 5 to 5">' + h + '</svg></div>'; };
  /* a point off both axes */
  var pt = function (lo) { var x, y; do { x = R(-4, 4); y = R(-4, 4); } while (!x || !y || Math.abs(x) === Math.abs(y)); return [x, y]; };
  var FL = { x: function (p) { return [p[0], -p[1]]; }, y: function (p) { return [-p[0], p[1]]; } };
  var H = function (p) { return [-p[0], -p[1]]; }, CW = function (p) { return [p[1], -p[0]]; }, CCW = function (p) { return [-p[1], p[0]]; };
  var three = function (right, decoys) { var s = [P(right[0], right[1])]; decoys.forEach(function (d) { var t = P(d[0], d[1]); if (s.indexOf(t) < 0 && s.length < 3) s.push(t); }); return s; };
  var I = {
    /* slide: the new x (or y) */
    slidePad: function () { var p = pt(), a = R(2, 4) * (R(0, 1) ? 1 : -1), xs = kb(2, 'sp'), n = (xs ? p[0] : p[1]) + a;
      while (Math.abs(n) > 5) { a = -a; n = (xs ? p[0] : p[1]) + a; }
      var w = xs ? (a > 0 ? a + ' right' : -a + ' left') : (a > 0 ? a + ' up' : -a + ' down');
      return { kind: 'pad', n: n, max: 2, neg: true, say: 'Slide it ' + w + '. New ' + (xs ? 'x' : 'y') + '?', show: grid([[p[0], p[1], 'A']]) + Bs('A' + P(p[0], p[1]) + ' → A′' + (xs ? '(' + Q + ', ' + sg(p[1]) + ')' : '(' + sg(p[0]) + ', ' + Q + ')')), short: 'slide ' + w,
        why: (xs ? 'Right and left change x' : 'Up and down change y') + ': ' + sg(xs ? p[0] : p[1]) + (a > 0 ? ' + ' + a : ' − ' + -a) + ' = <b>' + sg(n) + '</b>.' }; },
    /* slide: where does it land? */
    slide: function () { var p, a, b; do { p = pt(); a = R(-4, 4); b = R(-4, 4); } while (!a || !b || a === b || Math.abs(p[0] + a) > 5 || Math.abs(p[1] + b) > 5);
      var w = (a > 0 ? a + ' right' : -a + ' left') + ', ' + (b > 0 ? b + ' up' : -b + ' down'), r = [p[0] + a, p[1] + b];
      return G4.shuf({ kind: 'pick', say: 'Slide it ' + w + '. Where does it land?', show: grid([[p[0], p[1], 'A']]) + Bs('A' + P(p[0], p[1])), opts: three(r, [[p[0] + b, p[1] + a], [p[0] - a, p[1] + b], [p[0] + a, p[1] - b]]), right: 0, n: P(r[0], r[1]), short: 'slide ' + w,
        why: 'x: ' + sg(p[0]) + (a > 0 ? ' + ' + a : ' − ' + -a) + ' = ' + sg(r[0]) + '. y: ' + sg(p[1]) + (b > 0 ? ' + ' + b : ' − ' + -b) + ' = ' + sg(r[1]) + '. <b>' + P(r[0], r[1]) + '</b>.' }); },
    /* the slide's rule */
    rule: function () { var p, a, b; do { p = pt(); a = R(-4, 4); b = R(-4, 4); } while (!a || !b || Math.abs(a) === Math.abs(b) || Math.abs(p[0] + a) > 5 || Math.abs(p[1] + b) > 5);
      var f = function (u, v) { return '(x ' + (u > 0 ? '+ ' + u : '− ' + -u) + ', y ' + (v > 0 ? '+ ' + v : '− ' + -v) + ')'; };
      return G4.shuf({ kind: 'pick', say: 'Which rule moves A to A′?', show: grid([[p[0], p[1], 'A'], [p[0] + a, p[1] + b, 'A′']]) + Bs('A' + P(p[0], p[1]) + ' → A′' + P(p[0] + a, p[1] + b)), opts: [f(a, b), f(b, a), f(-a, -b)], right: 0, n: f(a, b), short: 'rule',
        why: 'x went from ' + sg(p[0]) + ' to ' + sg(p[0] + a) + ', y from ' + sg(p[1]) + ' to ' + sg(p[1] + b) + ': <b>' + f(a, b) + '</b>.' }); },
    /* flip over an axis */
    flip: function () { var p = pt(), ax = kb(2, 'fl') ? 'x' : 'y', r = FL[ax](p);
      return G4.shuf({ kind: 'pick', say: 'Flip it over the ' + ax + '-axis. Where?', show: grid([[p[0], p[1], 'A']]) + Bs('A' + P(p[0], p[1])), opts: three(r, [FL[ax === 'x' ? 'y' : 'x'](p), H(p), [p[1], p[0]]]), right: 0, n: P(r[0], r[1]), short: 'flip ' + ax,
        why: 'Over the ' + ax + '-axis, ' + (ax === 'x' ? 'y' : 'x') + ' changes sign: <b>' + P(r[0], r[1]) + '</b>.' }); },
    /* half turn */
    half: function () { var p = pt(), r = H(p);
      return G4.shuf({ kind: 'pick', say: 'Turn it halfway round (0, 0). Where?', show: grid([[p[0], p[1], 'A']]) + Bs('A' + P(p[0], p[1])), opts: three(r, [FL.x(p), FL.y(p), [p[1], p[0]]]), right: 0, n: P(r[0], r[1]), short: 'half turn',
        why: 'A half turn changes both signs: <b>' + P(r[0], r[1]) + '</b>.' }); },
    /* quarter turn */
    quarter: function () { var p = pt(), cw = kb(2, 'qt'), r = cw ? CW(p) : CCW(p);
      return G4.shuf({ kind: 'pick', say: 'Quarter turn about (0, 0), ' + (cw ? 'clockwise' : 'counterclockwise') + '. Where is A?', show: grid([[p[0], p[1], 'A']]) + Bs('A' + P(p[0], p[1])), opts: three(r, [cw ? CCW(p) : CW(p), H(p), [p[1], p[0]]]), right: 0, n: P(r[0], r[1]), short: 'quarter ' + (cw ? 'cw' : 'ccw'),
        why: (cw ? 'Clockwise: (x, y) becomes (y, −x)' : 'Counterclockwise: (x, y) becomes (−y, x)') + ': <b>' + P(r[0], r[1]) + '</b>.' }); },
    /* which move? a scalene right triangle and its image */
    which: function () { var k = kb(3, 'wh'), o = [R(0, 1), R(0, 1)], A = [[1 + o[0], 1 + o[1]], [4 + o[0], 1 + o[1]], [1 + o[0], 3 + o[1]]], Bt, nm = ['A slide', 'A flip', 'A turn'];
      if (k === 0) { var dx = -R(5, 6), dy = -R(1, 4); Bt = A.map(function (p) { return [p[0] + dx, p[1] + dy]; }); }
      else if (k === 1) { var ax = R(0, 1) ? 'x' : 'y'; Bt = A.map(FL[ax]); }
      else Bt = A.map(H);
      return { kind: 'pick', say: 'Which move takes blue to red?', show: grid([], [[A, '#2f6fc0', 'blue'], [Bt, '#d9473b', 'red']]), opts: nm, right: k, keep: true, n: nm[k], short: 'which ' + k,
        why: ['Same way round, just moved: <b>a slide</b>.', 'A mirror picture across an axis: <b>a flip</b>.', 'Upside down, both signs changed: <b>a turn</b>.'][k] }; },
    /* angles stay: the third angle after the move */
    ang: function () { var a = R(5, 13) * 5, b = PV.pick([90, 60, 45, 70, 80]), mv = PV.pick(['slide', 'flip', 'turn']);
      while (a + b >= 170 || a === b) a = R(5, 13) * 5;
      return { kind: 'pad', n: 180 - a - b, max: 3, say: 'After the ' + mv + ', what is angle C′?', show: tell('In triangle ABC, angle A is ' + a + '° and angle B is ' + b + '°. Then it gets a ' + mv + '.') + Bs('∠C′ = ' + Q + '°'), short: 'angle ' + a + ',' + b,
        why: 'A ' + mv + ' keeps every angle. 180 − ' + a + ' − ' + b + ' = <b>' + (180 - a - b) + '°</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: slides', n: 6, gen: function (k) { return [I.slidePad, I.slide, I.slidePad, I.rule, I.slide, I.flip][k](); } },
    { name: 'Level 2: flips and half turns', n: 6, gen: function (k) { return [I.flip, I.half, I.which, I.flip, I.ang, I.half][k](); } },
    { name: 'Level 3: quarter turns', n: 6, gen: function (k) { return [I.quarter, I.which, I.rule, I.quarter, I.ang, I.half][k](); } }
  ];
  var checkSet = function () { return [I.slide(), I.flip(), I.half(), I.which(), I.ang(), I.quarter()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s puzzle', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy\'s chess <em>puzzle</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy Yusupov sets up a puzzle.</p><p>A piece slides across the board.</p><p>Then he flips the board. Then he turns it.</p><p>Where does the piece end up?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s puzzle', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'A slides 3 right. Where is it?', show: grid([[-1, 2, 'A']]) + Bs('A(−1, 2)'), opts: ['(2, 2)', '(−1, 5)', '(−4, 2)'], right: 0, n: '(2, 2)',
      why: 'Right changes x: −1 + 3 = 2. y stays: <b>(2, 2)</b>.', pay: '(2, 2)!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 2, max: 2, neg: true, say: 'Warm-up! Add.', show: Bs('−3 + 5 = ' + Q), short: '−3 + 5', why: 'Start at −3, go up 5: <b>2</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Warm-up! Which quadrant is (−3, 4) in?', show: grid([[-3, 4]]), opts: ['I', 'II', 'III', 'IV'], right: 1, n: 'II', short: 'quadrant', why: 'Left and up: <b>II</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: slide', run: function (sc) {
    G4.worked(sc, 'A <em>slide</em> adds to x and y.', [grid([[1, 2, 'A'], [4, 4, 'A′']]), Bs('3 right: 1 + 3 = 4'), Bs('2 up: 2 + 2 = 4'), Bs('(x + 3, y + 2)')],
      ['A is at (1, 2). Slide it 3 right and 2 up.', 'Right and left change x.', 'Up and down change y.', 'The rule: add 3 to x, add 2 to y.'], 'Right and left: x. Up and down: y.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: flip', run: function (sc) {
    G4.worked(sc, 'A <em>flip</em> is a mirror.', [grid([[3, 2, 'A'], [3, -2, 'B'], [-3, 2, 'C']]), Bs('over the x-axis: (3, −2)'), Bs('over the y-axis: (−3, 2)')],
      ['A is at (3, 2). The axes are mirrors.', 'Over the x-axis: y changes sign.', 'Over the y-axis: x changes sign.'], 'Flip over x: y changes. Over y: x changes.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: half turn', run: function (sc) {
    G4.worked(sc, 'A <em>half turn</em>: both signs change.', [grid([[3, 2, 'A'], [-3, -2, 'A′']]), Bs('(3, 2) → (−3, −2)')],
      ['Turn A halfway round (0, 0).', 'It lands across from (0, 0): both signs change.'], 'Half turn: change both signs.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: quarter turn', run: function (sc) {
    G4.worked(sc, 'A <em>quarter turn</em> swaps x and y.', [grid([[3, 2, 'A'], [2, -3, 'A′']]), Bs('(x, y) → (y, −x)'), Bs('(3, 2) → (2, −3)'), Bs('the other way: (−y, x)')],
      ['Turn A a quarter about (0, 0), clockwise.', 'Swap x and y. The new y changes sign.', '(3, 2) becomes (2, −3).', 'Counterclockwise: (x, y) becomes (−y, x).'], 'Clockwise: (y, −x).');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: same size', run: function (sc) {
    G4.worked(sc, 'Same <em>size</em>, same shape.', [grid([], [[[[1, 1], [4, 1], [1, 3]], '#2f6fc0', 'blue'], [[[-1, 1], [-4, 1], [-1, 3]], '#d9473b', 'red']]), Bs('sides stay · angles stay')],
      ['The red one is the blue one, flipped.', 'Slides, flips and turns keep every side and angle. The shapes are congruent.'], 'Moved shapes are congruent.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Right and left change x.', false]; PV.ask(sc, I.slide(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Over the x-axis, which one changes?', true];
    PV.ask(sc, { kind: 'who', say: 'Flip (4, 1) over the x-axis. Who\'s right?', show: grid([[4, 1, 'A']]),
      opts: [{ name: 'Yehuda', say: '(−4, 1). The x changes.', pic: PIC.yehuda }, { name: 'Tzvi', say: '(−4, −1). Both change.', pic: PIC.tzvi }, { name: 'Binyamin', say: '(4, −1). The y changes.', pic: PIC.binyamin }], right: 2,
      why: 'The x-axis is the mirror: the point goes down, so y changes: <b>(4, −1)</b>. Yehuda flipped over the y-axis. Tzvi made a half turn.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A half turn changes both signs.', true]; PV.ask(sc, I.half(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is it a mirror? Upside down? Just moved?', true]; PV.ask(sc, I.which(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* Zeidy's five-move puzzle: the rook starts at (−3, 2) */
  var MY = [
    G4.shuf({ kind: 'pick', who: 'Move 1: slide', say: 'Move 1: slide 4 right. Where?', show: grid([[-3, 2, 'R']]) + Bs('R(−3, 2)'), opts: ['(1, 2)', '(−3, 6)', '(−7, 2)'], right: 0, n: '(1, 2)', short: 'move 1', why: '−3 + 4 = 1: <b>(1, 2)</b>.', pay: '(1, 2)!' }),
    G4.shuf({ kind: 'pick', who: 'Move 2: flip', say: 'Move 2: flip over the x-axis. Where?', show: grid([[1, 2, 'R']]) + Bs('R(1, 2)'), opts: ['(1, −2)', '(−1, 2)', '(−1, −2)'], right: 0, n: '(1, −2)', short: 'move 2', why: 'Over the x-axis, y changes: <b>(1, −2)</b>.', pay: '(1, −2)!' }),
    G4.shuf({ kind: 'pick', who: 'Move 3: half turn', say: 'Move 3: a half turn. Where?', show: grid([[1, -2, 'R']]) + Bs('R(1, −2)'), opts: ['(−1, 2)', '(1, 2)', '(−2, 1)'], right: 0, n: '(−1, 2)', short: 'move 3', why: 'Both signs change: <b>(−1, 2)</b>.', pay: '(−1, 2)!' }),
    { kind: 'pad', n: 2, max: 1, who: 'One slide', say: 'One slide does it all. How many right?', show: tell('It started at (−3, 2). It ended at (−1, 2).') + Bs('−3 + ' + Q + ' = −1'), short: 'move 4', why: '−3 + 2 = −1: <b>2</b> right.', pay: '2 right!' },
    { kind: 'pad', n: 55, max: 3, who: 'Angle kept', say: 'What is angle C′ now?', show: tell('Zeidy\'s triangle piece has angles of 90° and 35°. He turns it.') + Bs('∠C′ = ' + Q + '°'), short: 'move 5', why: 'A turn keeps the angles. 180 − 90 − 35 = <b>55°</b>.', pay: '55°!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five moves', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Zeidy\'s puzzle: five moves.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: MY[mi].who, slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Over the x-axis. What went wrong?', show: grid([[3, 2, 'A'], [-3, 2, '?']]) + G4.oopsShow(PIC.dovid, 'Dovid', '(3, 2) → (−3, 2) ?'),
      opts: ['He flipped over the y-axis. Over x, y changes: (3, −2).', 'He should change both signs: (−3, −2).', 'Nothing. A flip always changes the x.'], right: 0, n: 'wrong axis',
      why: 'The x-axis is the mirror, so the point goes below it: y changes.', pay: 'The right mirror!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: -2, max: 2, neg: true, say: 'Fix it. What is the new y?', show: Bs('(3, 2) → (3, ' + Q + ')'), short: 'fix', why: 'y changes sign: <b>−2</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.flip(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 10, max: 2, say: 'How long is the long side?', show: Bs('6² + 8² = c²'), short: 'c', why: '36 + 64 = 100. √100 = <b>10</b>.' },
      { kind: 'pad', n: 4, max: 2, say: 'Fill in the whole number below.', show: Bs(Q + ' < √20 < 5'), short: '√20 below', why: '16 < 20 < 25: <b>4</b>.' },
      { kind: 'pad', n: 7, max: 1, say: 'Fill in the top.', show: Bs('0.777... = ' + Q + '/9'), short: '0.777...', why: 'One digit repeats: over 9. <b>7/9</b>.' },
      { kind: 'pad', n: 3, max: 2, neg: true, say: 'What is the slope?', show: Bs('(0, 1) and (2, 7)'), short: 'slope', why: '(7 − 1) ÷ (2 − 0) = <b>3</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Slide: add. Flip: one sign. Turn: <em>both signs</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Zeidy\'s puzzle, solved', home: 'Slide, flip and turn a coin on graph paper.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-tran9', skill: 'I can slide, flip and turn a shape on a grid.', builds: 'Level 6: the four quadrants', grower: { label: 'Moves', slots: 40 }, screens: S }); });
})();
