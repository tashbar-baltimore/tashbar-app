/* v2/app/g8-math/tran9.js: Level 8 Math, transformations on the grid (MATH.GEO.L09.01 on the map; 8.G.A.1-3, Pre-Algebra ch. 10).
   I can slide, flip and turn a shape on a grid. Builds on g6-math quad7 (the four quadrants).
   Story (scene mode, HoS 2026-12-20): Reb Yehuda the builder lays the tiled entrance of the new shul hall. The hall's bare floor, seen
   from above, stays on every screen with a grid on it, (0, 0) in the middle. A terracotta tile sits at A;
   he puts the moved tile where it lands himself. Tiles he gets right line the floor's edge.
   Model (traditional, RULES 18): a slide adds to x and y: (x + a, y + b). A flip over the x-axis changes the sign of y; over the
   y-axis, the sign of x. A half turn about (0, 0) changes both signs. A quarter turn clockwise: (x, y) becomes (y, −x).
   Slides, flips and turns keep the size and the shape (congruent): the sides and angles stay the same.
   Kinds: plot on the scene (he puts the slid, flipped or turned tile where it lands), pad (the new x or y; an angle after the move),
   pick (the rule; which move; check and mixed), who. Short try of 6 (a game level follows: The Sky Bridges MV).
   Two-right test (PROMPT-V6 section 4): coordinate picks are three different points; the which-move pick uses a scalene right
   triangle, so a slide, a flip and a turn never give the same picture; every key is worked from the drawn grid (dots and
   shapes read from their pixels) or the words on the screen by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: flipping over the wrong axis. Big moment: Reb Yehuda's doorway tile, five moves.
   Who's right? turn: Binyamin (pyth9 Avrumi). Oops: Dovid. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-site-floor-top.webp', alt: 'The bare concrete floor of the new hall seen from above',
    site: '/pics/m2-site-bg.webp', siteAlt: 'A sunny building site beside a brick shul: the first walls of a new hall, bricks, boards and a cement mixer',
    done: '/pics/m2-site-hall-done.webp', doneAlt: 'The new hall finished, with a tiled entrance, and men and boys at the door in the evening light',
    binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  /* the floor: a grid from −5 to 5 on the concrete; the tile and its moves */
  var TILE = '/pics/m2-cut-floor-tile.webp', FLOOR = { box: [10, 10, 90, 90], min: -5, max: 5, pinSize: 0.98 };
  /* the piece he moves is an L of four floor tiles (corner tile at A), so a flip or a turn shows in its shape */
  var LC = [[0, 0], [1, 0], [2, 0], [0, 1]], TURN = { '': function (c) { return c; }, flipx: function (c) { return [c[0], -c[1]]; }, flipy: function (c) { return [-c[0], c[1]]; },
    half: function (c) { return [-c[0], -c[1]]; }, cw: function (c) { return [c[1], -c[0]]; }, ccw: function (c) { return [-c[1], c[0]]; } };
  var cells = function (t) { return LC.map(function (c) { (t || '').split(' ').forEach(function (w) { c = TURN[w](c); }); return c; }); };
  var Lp = function (x, y, t, op) { return cells(t).map(function (c) { return [x + c[0], y + c[1], TILE, '', op]; }); };
  var onFloor = function (o, from, ft) { o.kind = 'plot'; o.box = FLOOR.box; o.min = -5; o.max = 5; o.pinSize = FLOOR.pinSize; o.pin = TILE; o.pinCells = cells(o.pinT).slice(1); o.show = (o.show || '') + tell('Tap where corner A lands.'); o.pinT = '';
    o.pins = (o.pins || []).concat(from ? Lp(from[0], from[1], ft || '', .45) : []); return o; };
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
  var pt3 = function () { var x, y; do { x = R(-3, 3); y = R(-3, 3); } while (!x || !y || Math.abs(x) === Math.abs(y)); return [x, y]; };
  var FL = { x: function (p) { return [p[0], -p[1]]; }, y: function (p) { return [-p[0], p[1]]; } };
  var H = function (p) { return [-p[0], -p[1]]; }, CW = function (p) { return [p[1], -p[0]]; }, CCW = function (p) { return [-p[1], p[0]]; };
  var three = function (right, decoys) { var s = [P(right[0], right[1])]; decoys.forEach(function (d) { var t = P(d[0], d[1]); if (s.indexOf(t) < 0 && s.length < 3) s.push(t); }); return s; };
  var I = {
    /* he puts the slid tile where it lands */
    slideP: function () { var p, a, b; do { p = pt3(); a = R(-4, 4); b = R(-4, 4); } while (!a || !b || a === b || Math.abs(p[0] + a) > 3 || Math.abs(p[1] + b) > 3);
      var r = [p[0] + a, p[1] + b];
      return onFloor({ at: r, pts: [[p[0], p[1], 'A']], say: 'Slide the L ' + (a > 0 ? a + ' right' : -a + ' left') + ', ' + (b > 0 ? b + ' up' : -b + ' down') + '.', short: 'slide ' + a + ',' + b,
        why: 'x: ' + sg(p[0]) + (a > 0 ? ' + ' + a : ' − ' + -a) + ' = ' + sg(r[0]) + '. y: ' + sg(p[1]) + (b > 0 ? ' + ' + b : ' − ' + -b) + ' = ' + sg(r[1]) + '. <b>' + P(r[0], r[1]) + '</b>.' }, p); },
    /* he puts the flipped tile */
    flipP: function () { var p = pt3(), ax = kb(2, 'fp') ? 'x' : 'y', r = FL[ax](p);
      return onFloor({ at: r, pinT: ax === 'x' ? 'flipx' : 'flipy', pts: [[p[0], p[1], 'A']], say: 'Flip the L over the ' + ax + '-axis.', short: 'flip ' + ax,
        why: 'Over the ' + ax + '-axis, ' + (ax === 'x' ? 'y' : 'x') + ' changes sign: <b>' + P(r[0], r[1]) + '</b>.' }, p); },
    /* he puts the tile turned halfway round (0, 0) */
    halfP: function () { var p = pt3(), r = H(p);
      return onFloor({ at: r, pinT: 'half', pts: [[p[0], p[1], 'A']], say: 'Turn the L halfway round (0, 0).', short: 'half turn',
        why: 'A half turn changes both signs: <b>' + P(r[0], r[1]) + '</b>.' }, p); },
    /* he puts the tile after a quarter turn round (0, 0) */
    quarterP: function () { var p = pt3(), cw = kb(2, 'qp'), r = cw ? CW(p) : CCW(p);
      return onFloor({ at: r, pinT: cw ? 'cw' : 'ccw', pts: [[p[0], p[1], 'A']], say: 'Quarter turn round (0, 0), ' + (cw ? 'clockwise.' : 'counterclockwise.'), short: 'quarter ' + (cw ? 'cw' : 'ccw'),
        why: (cw ? 'Clockwise: (x, y) becomes (y, −x)' : 'Counterclockwise: (x, y) becomes (−y, x)') + ': <b>' + P(r[0], r[1]) + '</b>.' }, p); },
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
  /* a short try of 6 (a game level follows): he lays each tile himself */
  var LEVELS = [
    { name: 'Slides and flips', n: 2, gen: function (k) { return [I.slideP, I.flipP][k](); } },
    { name: 'Turns', n: 2, gen: function (k) { return [I.halfP, I.quarterP][k](); } },
    { name: 'All the moves', n: 2, gen: function (k) { return [I.flipP, I.quarterP][k](); } }
  ];
  var checkSet = function () { return [I.slideP(), I.flipP(), I.half(), I.which(), I.ang(), I.quarterP()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The new hall', run: function (sc) {
    PV.show(sc, STAGE.say('Tile the <em>new hall</em> with Reb Yehuda!') + '<p class="hline">This is the floor from above. You move an L of four tiles.</p>');
    PV.next('Let\'s start');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The new hall', run: function (sc) {
    PV.ask(sc, onFloor({ at: [2, 2], pts: [[-1, 2, 'A']], say: 'Slide the L 3 right.', short: 'hook slide', why: 'Right changes x: −1 + 3 = 2. y stays: <b>(2, 2)</b>.', pay: '(2, 2)!' }, [-1, 2]), 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 2, max: 2, neg: true, say: 'Warm-up! Add.', show: Bs('−3 + 5 = ' + Q), short: '−3 + 5', why: 'Start at −3, go up 5: <b>2</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Warm-up! Which quadrant is (−3, 4) in?', show: grid([[-3, 4]]), opts: ['I', 'II', 'III', 'IV'], right: 1, n: 'II', short: 'quadrant', why: 'Left and up: <b>II</b>.' }, 'learn', PV.go);
  } });
  var ghost = function (x, y) { return Lp(x, y, '', .45); }, tile = function (x, y, t) { return Lp(x, y, t); };
  var demo = function (sc, title, steps) { steps.forEach(function (o) { if (o.pins) o.pins = [].concat.apply([], o.pins); }); PV.gridDemo(sc, title, FLOOR, steps); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: slide', run: function (sc) {
    demo(sc, 'Watch: a <em>slide</em>.', [{ line: 'The corner tile is at A (−2, −1).', pins: [tile(-2, -1)], pts: [[-2, -1, 'A']] },
      { line: '3 right: x is −2 + 3 = 1.', pins: [ghost(-2, -1), tile(1, -1)], path: [[-2, -1], [1, -1]] },
      { line: '2 up: y is −1 + 2 = 1.', pins: [ghost(-2, -1), tile(1, 1)], path: [[-2, -1], [1, -1], [1, 1]] },
      { line: 'It lands at <b>(1, 1)</b>. Same shape, same way round.', pins: [ghost(-2, -1), tile(1, 1)], pts: [[1, 1, 'A′']] }]);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: flip', run: function (sc) {
    demo(sc, 'Watch: a <em>flip</em> is a mirror.', [{ line: 'The corner tile is at A (3, 2).', pins: [tile(3, 2)], pts: [[3, 2, 'A']] },
      { line: 'Over the x-axis: y changes sign. (3, −2).', pins: [ghost(3, 2), tile(3, -2, 'flipx')], pts: [[3, -2, '']] },
      { line: 'A and the new tile are the same distance from the x-axis.', pins: [ghost(3, 2), tile(3, -2, 'flipx')], path: [[3, 2], [3, -2]] },
      { line: 'Over the y-axis: x changes sign. (−3, 2).', pins: [ghost(3, 2), tile(-3, 2, 'flipy')], pts: [[-3, 2, '']] }]);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: half turn', run: function (sc) {
    demo(sc, 'Watch: a <em>half turn</em> round (0, 0).', [{ line: 'The corner tile is at A (3, 2).', pins: [tile(3, 2)], pts: [[3, 2, 'A']] },
      { line: 'Turn it halfway round (0, 0).', pins: [ghost(3, 2), tile(-3, -2, 'half')], path: [[3, 2], [0, 0], [-3, -2]] },
      { line: 'Both signs change: <b>(−3, −2)</b>.', pins: [ghost(3, 2), tile(-3, -2, 'half')], pts: [[-3, -2, 'A′']] }]);
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: quarter turn', run: function (sc) {
    demo(sc, 'Watch: a <em>quarter turn</em> clockwise.', [{ line: 'The corner tile is at A (3, 2).', pins: [tile(3, 2)], pts: [[3, 2, 'A']] },
      { line: 'Turn it a quarter round (0, 0), like a clock.', pins: [ghost(3, 2), tile(2, -3, 'cw')], path: [[3, 2], [0, 0], [2, -3]] },
      { line: 'Swap x and y. The new y changes sign: <b>(2, −3)</b>.', pins: [ghost(3, 2), tile(2, -3, 'cw')], pts: [[2, -3, 'A′']] },
      { line: 'Counterclockwise: (x, y) becomes (−y, x).', pins: [ghost(3, 2), tile(-2, 3, 'ccw')], pts: [[-2, 3, '']] }]);
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: same size', run: function (sc) {
    G4.worked(sc, 'Same <em>size</em>, same shape.', [grid([], [[[[1, 1], [4, 1], [1, 3]], '#2f6fc0', 'blue'], [[[-1, 1], [-4, 1], [-1, 3]], '#d9473b', 'red']]), Bs('sides stay · angles stay')],
      ['The red one is the blue one, flipped.', 'Slides, flips and turns keep every side and angle. The shapes are congruent.'], 'Moved shapes are congruent.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Right and left change x. Up and down change y.', false]; PV.ask(sc, I.slideP(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Over the x-axis, which one changes?', true];
    PV.ask(sc, { kind: 'who', say: 'Flip (4, 1) over the x-axis. Who\'s right?', show: grid([[4, 1, 'A']]),
      opts: [{ name: 'Yehuda', say: '(−4, 1). The x changes.', pic: PIC.yehuda }, { name: 'Tzvi', say: '(−4, −1). Both change.', pic: PIC.tzvi }, { name: 'Binyamin', say: '(4, −1). The y changes.', pic: PIC.binyamin }], right: 2,
      why: 'The x-axis is the mirror: the point goes down, so y changes: <b>(4, −1)</b>. Yehuda flipped over the y-axis. Tzvi made a half turn.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A half turn changes both signs.', true]; PV.ask(sc, I.halfP(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is it a mirror? Upside down? Just moved?', true]; PV.ask(sc, I.which(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the doorway tile: three moves on the floor, then the one slide that does it all, then an angle that stays */
  var MY = [
    function () { return onFloor({ who: 'Move 1: slide', at: [1, 2], pts: [[-3, 2, 'A']], say: 'Move 1: slide the L 4 right.', short: 'move 1', why: '−3 + 4 = 1: <b>(1, 2)</b>.', pay: '(1, 2)!' }, [-3, 2]); },
    function () { return onFloor({ who: 'Move 2: flip', at: [1, -2], pinT: 'flipx', pts: [[1, 2, 'A']], say: 'Move 2: flip it over the x-axis.', short: 'move 2', why: 'Over the x-axis, y changes: <b>(1, −2)</b>.', pay: '(1, −2)!' }, [1, 2]); },
    function () { return onFloor({ who: 'Move 3: half turn', at: [-1, 2], pinT: 'flipx half', pts: [[1, -2, 'A']], say: 'Move 3: turn it halfway round (0, 0).', short: 'move 3', why: 'Both signs change: <b>(−1, 2)</b>.', pay: '(−1, 2)!' }, [1, -2], 'flipx'); },
    function () { return G4.shuf({ kind: 'pick', who: 'Moves 2 and 3', say: 'Moves 2 and 3 make one flip. Over which axis?', show: tell('Before move 2, A was at (1, 2). After move 3, A is at (−1, 2).') + Bs('(1, 2) → (−1, 2)'), opts: ['The y-axis', 'The x-axis', 'No axis. It is a slide.'], right: 0, n: 'y-axis', short: 'move 4',
      why: 'Only x changed sign. That is a flip over the <b>y-axis</b>. Look: the L faces the other way.', pay: 'A flip over the y-axis!' }); },
    function () { return { kind: 'pad', n: 55, max: 3, who: 'Angle kept', say: 'What is angle C now?', show: tell('A triangle tile has angle A = 90° and angle B = 35°. Reb Yehuda turns it.') + Bs('∠C = ' + Q + '°'), short: 'move 5', why: 'A turn keeps the angles. 180 − 90 − 35 = <b>55°</b>.', pay: '55°!' }; }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The doorway tile', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.site, PIC.siteAlt, 'The doorway tile: five steps.'); window.__big = { ask: true }; STAGE.item();
    var it = MY[mi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: it.who, slip: it.pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Dovid flipped (3, 2) over the x-axis. What went wrong?', show: grid([[3, 2, 'A'], [-3, 2, '?']]) + G4.oopsShow(PIC.dovid, 'Dovid', '(3, 2) → (−3, 2) ?'),
      opts: ['Wrong mirror. Over x, y changes: (3, −2).', 'He should change both signs, so it is (−3, −2).', 'Nothing. A flip always changes the x.'], right: 0, n: 'wrong axis',
      why: 'The x-axis is the mirror, so the point goes below it: y changes.', pay: 'The right mirror!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: -2, max: 2, neg: true, say: 'Fix it. What is the new y?', show: Bs('(3, 2) → (3, ' + Q + ')'), short: 'fix', why: 'y changes sign: <b>−2</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.flip(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 10, max: 2, say: 'How long is the long side?', show: Bs('6² + 8² = c²'), short: 'c', why: '36 + 64 = 100. √100 = <b>10</b>.' },
      { kind: 'pad', n: 4, max: 2, say: 'Which whole number goes in the box?', show: Bs(Q + ' < √20 < 5'), short: '√20 below', why: '16 < 20 < 25: <b>4</b>.' },
      { kind: 'pad', n: 7, max: 1, say: 'What number goes on top?', show: Bs('0.777... = ' + Q + '/9'), short: '0.777...', why: 'One digit repeats: over 9. <b>7/9</b>.' },
      { kind: 'pad', n: 3, max: 2, neg: true, say: 'What is the slope?', show: Bs('(0, 1) and (2, 7)'), short: 'slope', why: '(7 − 1) ÷ (2 − 0) = <b>3</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Slide: add or take away. Flip: change one sign. Half turn: change <em>both signs</em>.', pic: PIC.done, alt: PIC.doneAlt, title: 'The entrance, tiled', home: 'Slide, flip and turn a coin on graph paper.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, tall: true,
    /* the tiles he lays right line the floor's edge */
    grows: { pieces: [TILE], size: 6.5, n: 24, at: (function () { var a = []; for (var i = 0; i < 12; i++) a.push([5 + i * 8.2, 4.5]); for (var j = 0; j < 12; j++) a.push([5 + j * 8.2, 95.5]); return a; })() } },
    game: { game: 'sky-bridges', skill: 'MATH.GEO.L09.01' }, shufPicks: true, id: 'g8-tran9', skill: 'I can slide, flip and turn a shape on a grid.', builds: 'Level 6: the four quadrants', grower: { label: 'Tiles laid', slots: 24 }, screens: S }); });
})();
