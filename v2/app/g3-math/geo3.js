/* v2/app/g3-math/geo3.js: Level 3 Math, lines, angles, polygons, triangles and quadrilaterals (program.json Level 3 "Lines, angles, polygons, triangles, quadrilaterals"; 3.G.A.1, 4.G.A.1 begun).
   I can sort shapes by their sides and their angles. Builds on g2-math/geo1 (name shapes by counting sides and corners).
   Story: the sukkah goes up; the boys check its corners with Zeidy's carpenter square and sort the paper decorations.
   Scene (S1, seat L23-G3 2026-12-22): the sukkah wall with the carpenter square; a paper chain grows along its top. He tests every corner of a shape
   himself (trace with find: tap every square corner), finds the square corners among four turned angles, and finds the rays among lines (findall).
   Model: shapes drawn with their side lengths; the square corner (right angle) as the tester; segment, ray and line drawn with dots and arrows.
   Kinds: pick (the angle; the line kind; the name, never a square, since a square is also a rectangle and a rhombus), pad (count the right angles),
   findall (tap every shape that has ...: the square counts where it fits), who.
   Mistake met head-on: "a square is not a rectangle". Big moment: five sukkah checks. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-geo0501-today.webp', alt: 'Two boys hold a big metal carpenter square against the corner of a sukkah wall',
    end: '/pics/core-c45-p-sukkah.webp', ealt: 'A father and son build a sukkah at night',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  /* the shapes (0-100 box); L: side labels in cm (null: none); RA: the corners that are right angles */
  var SH = {
    sq: { p: [[20, 20], [80, 20], [80, 80], [20, 80]], L: ['3 cm', '3 cm', '3 cm', '3 cm'], RA: [0, 1, 2, 3], name: 'square' },
    rect: { p: [[14, 30], [86, 30], [86, 72], [14, 72]], L: ['4 cm', '2 cm', '4 cm', '2 cm'], RA: [0, 1, 2, 3], name: 'rectangle' },
    rhom: { p: [[40, 26], [100, 26], [70, 78], [10, 78]], L: ['3 cm', '3 cm', '3 cm', '3 cm'], RA: [], name: 'rhombus' },
    trap: { p: [[30, 20], [70, 20], [96, 82], [4, 82]], L: ['2 cm', '3 cm', '4 cm', '3 cm'], RA: [], name: 'trapezoid' },
    rtrap: { p: [[15, 18], [65, 18], [92, 84], [15, 84]], L: null, RA: [0, 3], name: '' },
    house: { p: [[50, 22], [90, 40], [90, 92], [10, 92], [10, 40]], L: null, RA: [2, 3], name: 'pentagon' },
    hex: { p: PV.SHP.hex, L: null, RA: [], name: 'hexagon' },
    rtri: { p: [[15, 12], [15, 88], [88, 88]], L: null, RA: [1], name: '' },
    rtri2: { p: [[10, 80], [90, 80], [90, 20]], L: null, RA: [1], name: '' },
    tri: { p: PV.SHP.tri, L: null, RA: [], name: '' },
    otri: { p: [[4, 80], [96, 80], [30, 62]], L: null, RA: [], name: '' },
    /* more four-sided shapes (fresh review 2: the same four cards every time): a turned square, a tall rectangle, a narrow rhombus, a kite */
    sqT: { p: [[50, 8], [92, 50], [50, 92], [8, 50]], L: ['3 cm', '3 cm', '3 cm', '3 cm'], RA: [0, 1, 2, 3], name: 'square' },
    rectT: { p: [[32, 4], [68, 4], [68, 96], [32, 96]], L: ['2 cm', '5 cm', '2 cm', '5 cm'], RA: [0, 1, 2, 3], name: 'rectangle' },
    rhom2: { p: [[50, 4], [78, 50], [50, 96], [22, 50]], L: ['3 cm', '3 cm', '3 cm', '3 cm'], RA: [], name: 'rhombus' },
    kite: { p: [[50, 6], [80, 36], [50, 96], [20, 36]], L: ['2 cm', '3 cm', '3 cm', '2 cm'], RA: [0], name: 'kite' }
  };
  /* draw a shape: o.marks: show the right-angle squares; o.w: width */
  var sh = function (k, o) { o = o || {}; var s = SH[k], p = s.p, n = p.length, cx = 0, cy = 0, h;
    p.forEach(function (q) { cx += q[0] / n; cy += q[1] / n; });
    h = '<svg viewBox="-32 -16 166 134" style="width:' + (o.w || 300) + 'px;max-width:100%;height:auto" role="img" aria-label="a shape">';
    h += '<polygon points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="#fde7b0" stroke="#3a2510" stroke-width="3" stroke-linejoin="round"/>';
    if (o.marks) s.RA.forEach(function (i) { var a = p[i], b = p[(i + 1) % n], c = p[(i + n - 1) % n], u = function (q) { var dx = q[0] - a[0], dy = q[1] - a[1], L = Math.sqrt(dx * dx + dy * dy); return [dx / L * 9, dy / L * 9]; }, e = u(b), f = u(c);
      h += '<polyline points="' + [a[0] + e[0], a[1] + e[1]] + ' ' + [a[0] + e[0] + f[0], a[1] + e[1] + f[1]] + ' ' + [a[0] + f[0], a[1] + f[1]] + '" fill="none" stroke="#e0452b" stroke-width="2.5"/>'; });
    if (s.L) p.forEach(function (a, i) { var b = p[(i + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - cx, dy = my - cy, L = Math.sqrt(dx * dx + dy * dy) || 1;
      h += '<text x="' + (mx + dx / L * (11 + 13 * Math.abs(dx / L))) + '" y="' + (my + dy / L * 11 + 4) + '" font-size="15" font-weight="800" text-anchor="middle" fill="#2c3e50">' + s.L[i] + '</text>'; });
    return h + '</svg>'; };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  /* an angle: one ray along the floor, one at d degrees; mark: the right-angle square */
  var ang = function (d, mark, rot, wd) { var r = Math.PI / 180, x = 40 + 110 * Math.cos(d * r), y = 130 - 110 * Math.sin(d * r);   /* rot: turn the whole angle (a square corner can face any way) */
    return box('<svg viewBox="0 0 230 150" style="width:' + (wd || 300) + 'px;max-width:90%;height:auto" role="img" aria-label="an angle"><g transform="rotate(' + (rot || 0) + ' 115 85)"><line x1="40" y1="130" x2="210" y2="130" stroke="#3a2510" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="40" y1="130" x2="' + x + '" y2="' + y + '" stroke="#3a2510" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="130" r="6" fill="#2c6aad"/>' +
      (mark ? '<polyline points="40,112 58,112 58,130" fill="none" stroke="#e0452b" stroke-width="3"/>' : '') + '</g></svg>'); };
  /* segment, ray, line */
  var ln = function (k, wd) { var a = '<polygon points="0,-9 16,0 0,9" fill="#3a2510"/>';
    return box('<svg viewBox="0 0 300 60" style="width:' + (wd || 340) + 'px;max-width:90%;height:auto" role="img" aria-label="a ' + ['segment', 'ray', 'line'][k] + '"><line x1="40" y1="30" x2="260" y2="30" stroke="#3a2510" stroke-width="5"/>' +
      (k === 2 ? '<g transform="translate(40,30) rotate(180)">' + a + '</g>' : '<circle cx="40" cy="30" r="8" fill="#2c6aad"/>') +
      (k === 0 ? '<circle cx="260" cy="30" r="8" fill="#2c6aad"/>' : '<g transform="translate(260,30)">' + a + '</g>') + '</svg>'); };
  var KINDS = ['A segment', 'A ray', 'A line'], ANG = ['A right angle', 'Smaller than a right angle', 'Bigger than a right angle'];
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var RAS = ['sq', 'rect', 'sqT', 'rectT'], EQS = ['sq', 'sqT', 'rhom', 'rhom2'];
  /* four cards: 1-3 that fit and the rest that do not, from bigger sets, so the right cards change */
  var pick4 = function (yes, no) { var k = R(1, 3); return mix(yes).slice(0, k).concat(mix(no).slice(0, 4 - k)); };
  var tap = function (keys, find, say, why, short) { var ks = mix(keys), cards = ks.map(function (k) { return sh(k, { w: 170 }); });
    return { kind: 'findall', say: say, cards: cards, find: ks.filter(function (k) { return find.indexOf(k) >= 0; }).map(function (k) { return sh(k, { w: 170 }); }), n: ks.filter(function (k) { return find.indexOf(k) >= 0; }).map(function (k) { return SH[k].name || k; }).join(', '), short: short, why: why }; };
  var I = {
    line: function () { var k = R(0, 2);
      return { kind: 'pick', keep: true, say: 'What is it? Look at the two ends.', show: ln(k), opts: KINDS, right: k, n: KINDS[k], short: KINDS[k].toLowerCase(),
        why: ['Two dots: it stops at both ends. <b>A segment</b>.', 'One dot and one arrow: it starts and goes on. <b>A ray</b>.', 'Two arrows: it goes on both ways. <b>A line</b>.'][k] }; },
    angle: function () { var w = R(0, 2), d = [90, R(25, 65), R(118, 155)][w];
      return { kind: 'pick', keep: true, say: 'Which kind of angle is it?', show: ang(d), opts: ANG, right: w, n: ANG[w], short: 'angle ' + d,
        why: ['It fits the square corner exactly. <b>A right angle</b>.', 'It is narrower than a square corner. <b>Smaller than a right angle</b>.', 'It opens wider than a square corner. <b>Bigger than a right angle</b>.'][w] }; },
    count: function () { var k = PV.pick(['rect', 'rtri', 'rtrap', 'house', 'trap', 'rtri2']), c = SH[k].RA.length;
      return { kind: 'pad', n: c, max: 1, say: 'How many right angles does it have?', show: box(sh(k)), short: 'right angles', why: 'Check each corner with a square corner: <b>' + c + '</b> right angle' + (c === 1 ? '' : 's') + '.' }; },
    name: function () { var k = PV.pick(['rect', 'rhom', 'house', 'hex']), o = { rect: ['rectangle', 'rhombus', 'pentagon'], rhom: ['rhombus', 'rectangle', 'hexagon'], house: ['pentagon', 'hexagon', 'rectangle'], hex: ['hexagon', 'pentagon', 'rhombus'] }[k];
      /* review 4: he taps every side first (an act), then names it from what he counted */
      var nm = { kind: 'pick', say: SH[k].p.length + ' sides. What is this shape?', show: box(sh(k)), opts: o, right: 0, n: o[0], short: 'name a ' + o[0],
        why: { rect: '4 right angles, but the sides are not all equal. <b>A rectangle</b>.', rhom: '4 equal sides, no right angles. <b>A rhombus</b>.', house: '5 sides. <b>A pentagon</b>.', hex: '6 sides. <b>A hexagon</b>.' }[k] };
      return { kind: 'trace', what: 'side', pts: SH[k].p, act: true, then: nm, say: 'Tap every side. Then name the shape.', n: o[0], short: 'name a ' + o[0],
        why: { rect: '4 right angles, but the sides are not all equal. <b>A rectangle</b>.', rhom: '4 equal sides, no right angles. <b>A rhombus</b>.', house: '5 sides. <b>A pentagon</b>.', hex: '6 sides. <b>A hexagon</b>.' }[k] }; },
    tapRA: function () { return tap(pick4(['sq', 'rect', 'sqT', 'rectT'], ['rhom', 'rhom2', 'trap', 'kite']), RAS, 'Tap every shape with <em>4 right angles</em>.', 'Squares and rectangles have 4 square corners, even turned. A square is a rectangle too!', 'tap 4 right angles'); },
    tapEq: function () { return tap(pick4(['sq', 'sqT', 'rhom', 'rhom2'], ['rect', 'rectT', 'trap', 'kite']), EQS, 'Tap every shape with <em>4 equal sides</em>.', 'Squares and rhombuses: all 4 sides the same. A square is a rhombus too!', 'tap 4 equal sides'); },
    /* acts (S1): he tests every corner of the shape himself, finds the square corners among four angles, finds the rays among lines */
    corners: function (k0) { var k = k0 || PV.pick(['rect', 'rtri', 'rtrap', 'house', 'rtri2', 'sq']), c = SH[k].RA;
      return { kind: 'trace', what: 'corner', pts: SH[k].p, find: c, say: 'Tap every <em>square corner</em>.', n: c.length, short: 'square corners of a ' + (SH[k].name || 'shape'), act: true,
        why: 'Hold a square corner to each corner. ' + (c.length === 4 ? 'All <b>4</b> fit.' : 'Only <b>' + c.length + '</b> fit' + (c.length === 1 ? 's' : '') + '.') }; },
    angF: function () { var w = R(0, 1), sets = [[[90, 0], [90, 180], [R(30, 60), 0], [R(120, 150), 0]], [[R(25, 45), 0], [R(55, 70), 180], [90, 0], [R(125, 150), 0]]][w],
        cards = mix(sets).map(function (a) { return { h: ang(a[0], false, a[1], 170), d: a[0] }; }), f = w ? function (d) { return d < 90; } : function (d) { return d === 90; };
      return { kind: 'findall', say: w ? 'Tap every angle <em>smaller</em> than a square corner.' : 'Tap every <em>square corner</em>.', cards: cards.map(function (c) { return c.h; }), find: cards.filter(function (c) { return f(c.d); }).map(function (c) { return c.h; }), n: w ? 'the narrow ones' : 'the square corners', short: w ? 'smaller angles' : 'square corners',
        why: w ? 'Two angles are narrower than a square corner.' : 'Two angles fit the square corner, even turned around.' }; },
    lineF: function () { var w = R(0, 2), ks = mix([0, 1, 2, w, (w + 1) % 3]), cards = ks.map(function (k, i) { return '<span data-n="' + i + '" style="display:block' + (Math.random() < .5 ? ';transform:scaleX(-1)' : '') + '">' + ln(k, 200) + '</span>'; });
      return { kind: 'findall', say: 'Tap every <em>' + ['segment', 'ray', 'line'][w] + '</em>.', cards: cards, find: cards.filter(function (c, i) { return ks[i] === w; }), n: KINDS[w].toLowerCase(), short: 'find ' + ['segments', 'rays', 'lines'][w],
        why: ['A segment has two dots: it stops at both ends.', 'A ray has one dot and one arrow.', 'A line has two arrows: it goes on both ways.'][w] }; },
    tapTri: function () { return tap(['rtri', 'rtri2', 'tri', 'otri'], ['rtri', 'rtri2'], 'Tap every triangle with <em>a right angle</em>.', 'Two triangles have a square corner. The others do not.', 'tap right triangles'); }
  };
  var LEVELS = [
    { name: 'Level 1: lines and angles', n: 6, gen: function (k) { return [I.line, I.angF, I.angle, I.corners, I.lineF, I.angF][k](); } },
    { name: 'Level 2: sides and angles', n: 6, gen: function (k) { return [I.corners, I.name, I.tapRA, I.angF, I.name, I.tapEq][k](); } },
    { name: 'Level 3: sort the shapes', n: 6, gen: function (k) { return [I.tapRA, I.tapEq, I.name, I.corners, I.tapTri, I.lineF][k](); } }
  ];
  var checkSet = function () { return [I.lineF(), I.angle(), I.corners(), I.name(), I.tapRA(), I.tapEq()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Square corners', run: function (sc) {
    PV.show(sc, STAGE.say('Is the sukkah corner <em>square</em>?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy has a carpenter square.</p><p>It checks every corner.</p><p>A crooked sukkah could fall!</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Square corners', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which corner fits the carpenter square?', show: '<div style="display:flex;justify-content:center;gap:6px;flex-wrap:wrap">' + [ang(50), ang(90), ang(135)].map(function (a, i) { return '<div style="width:240px"><b>' + (i + 1) + '</b>' + a + '</div>'; }).join('') + '</div>',
      opts: ['Corner 1', 'Corner 2', 'Corner 3'], right: 1, n: 'Corner 2', why: 'Corner 2 is a square corner: <b>a right angle</b>. Let\'s learn it!', pay: 'Corner 2!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 5, max: 1, say: 'Warm-up! How many sides?', show: box(sh('house')), short: 'sides of a pentagon', why: 'Count around: <b>5</b> sides. A pentagon.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! What is a shape with 4 sides?', opts: ['A quadrilateral', 'A triangle', 'A hexagon'], right: 0, n: 'quadrilateral', short: '4 sides', why: '4 sides: <b>a quadrilateral</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: segment, ray, line', run: function (sc) {
    G4.worked(sc, 'Look at the <em>ends</em>.', [ln(0), ln(1), ln(2)],
      ['A segment stops at two dots.', 'A ray starts at a dot. It goes on.', 'A line goes on both ways.'], 'Dots stop. <b>Arrows go on.</b>');
  } });
  S.push({ id: 'we0', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Dots stop. Arrows go on.', false]; PV.ask(sc, I.line(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: angles', run: function (sc) {
    G4.worked(sc, 'Two rays from one point make an <em>angle</em>.', [ang(90, true), ang(40), ang(130)],
      ['A square corner is a right angle.', 'Narrower: smaller than a right angle.', 'Wider: bigger than a right angle.'], 'Compare it with a <b>square corner</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Narrower or wider than a square corner?', false];
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which kind of angle is it?', show: ang(140), opts: ANG, right: 2, n: ANG[2], short: 'angle 140', why: 'It opens wider than a square corner. <b>Bigger than a right angle</b>.', pay: 'Wider!' }, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: four sides', run: function (sc) {
    G4.worked(sc, 'Sort four-sided shapes by <em>sides and angles</em>.', [box(sh('rect', { marks: true })), box(sh('rhom')), box(sh('sq', { marks: true }))],
      ['A rectangle has 4 right angles.', 'A rhombus has 4 equal sides.', 'A square has both!'], 'A square is a rectangle <b>and</b> a rhombus.');
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look for square corners.', true]; PV.ask(sc, I.tapRA(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Read the side lengths.', true]; PV.ask(sc, I.tapEq(), 'learn', PV.go); } });
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me holds the square to each corner on the shape (PV.playDemo), then Together right after */
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: right triangles', run: function (sc) {
    PV.playDemo(sc, 'Which corner is a <em>square corner</em>?', I.corners('rtri'), [
      { line: 'I hold the square to the top corner. It is narrower.', mark: '[data-tp="0"]' },
      { line: 'The corner on the right is narrower too.', mark: '[data-tp="2"]' },
      { line: 'This corner fits the square: a right angle.', sel: '[data-tp="1"]' },
      { line: 'A triangle can have only <b>one</b> right angle.', wait: 1800 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Check each corner.', true];
    PV.ask(sc, { kind: 'who', say: 'How many right angles? Who\'s right?', show: box(sh('rtri2')),
      opts: [{ name: 'Avi', say: '3', pic: PIC.avi }, { name: 'Chaim', say: '1', pic: PIC.chaim }, { name: 'Naftali', say: '0', pic: PIC.naftali }], right: 1,
      why: 'Only the bottom corner is square: <b>1</b>. Avi counted every corner. Naftali missed the square one.', pay: 'Chaim checked each corner!' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five sukkah checks */
  var CHK = [
    ['Door', function () { return { kind: 'pick', keep: true, say: 'The door frame corner. What angle?', show: ang(90), opts: ANG, right: 0, n: ANG[0], short: 'door', why: 'It fits the square corner: <b>a right angle</b>.' }; }],
    ['Roof beam', function () { return { kind: 'pick', keep: true, say: 'The roof beam leans. What angle?', show: ang(125), opts: ANG, right: 2, n: ANG[2], short: 'beam', why: 'It opens wider than a square corner: <b>bigger than a right angle</b>.' }; }],
    ['Window', function () { return { kind: 'pick', say: 'The window. What shape is it?', show: box(sh('rect')), opts: ['rectangle', 'rhombus', 'pentagon'], right: 0, n: 'rectangle', short: 'window', why: '4 right angles, sides 4 and 2: <b>a rectangle</b>.' }; }],
    ['Sign', function () { return { kind: 'pad', n: 2, max: 1, say: 'The sign. How many right angles?', show: box(sh('house')), short: 'sign', why: 'The two bottom corners are square: <b>2</b>.' }; }],
    ['Window panes', function () { return I.tapEq(); }]
  ], ci = 0;
  S.push({ id: 'big', sec: 'build', label: 'Sukkah checks', run: function bigRun(sc) {
    var o = CHK[ci], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five sukkah checks.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': checked!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.n) }); ci++; if (ci < CHK.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says a square is not a rectangle. What went wrong?', show: '<div style="display:flex;align-items:center;justify-content:center;gap:14px"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover">' + sh('sq', { marks: true, w: 180 }) + '</div>',
      opts: ['A square has 4 right angles. So it is a rectangle.', 'A square has no right angles.', 'Nothing. It is right.'], right: 0, n: 'it is a rectangle',
      why: 'A rectangle needs 4 right angles. A square has them.', pay: 'A square is a rectangle!' }, 'learn', function () {
      var it = I.tapRA(); it.say = 'Fix it. Tap every <em>rectangle</em>.'; it.why = 'The rectangle and the square both have 4 right angles.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 0.7, max: 2, dec: true, say: 'Write 7 tenths with a point.', show: G4.big('7 tenths = ?'), short: '7 tenths', why: 'One place after the point: <b>0.7</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'Change 3 yards to feet.', show: G4.big('3 yards = ? feet'), short: '3 yards', why: '1 yard = 3 feet. 3 × 3 = <b>9</b>.' },
      { kind: 'pad', n: 26, max: 2, say: 'A garden is 8 feet by 5 feet. How much string goes around?', show: G4.big('8 + 5 + 8 + 5 = ?'), short: 'around 8 by 5', why: '8 + 5 + 8 + 5 = <b>26 feet</b>.' },
      { kind: 'pad', n: 42, max: 2, say: 'Multiply.', show: G4.big('6 × 7 = ?'), short: '6 × 7', why: '6 × 7 = <b>42</b>.' },
      I.corners()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Check the corners. <em>Read the sides.</em>', pic: PIC.end, alt: PIC.ealt, title: 'Your sukkah checks', home: 'Find 3 square corners at home.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, look: { why: 'The math is the drawn shape: he taps each corner and side, and holds the square to it. On the small sukkah picture the shapes would be too small to tap on a Chromebook, so they are drawn big beside it; the picture shows the carpenter square he uses, and the paper chain on its top beam grows with each right answer.' }, scene: { pic: PIC.scene, alt: PIC.alt, grows: { drawn: true },   /* every first-try right answer hangs a new paper link on the chain along the top of the sukkah wall (drawn below) */
      draw: function (grew) { var k = Math.min(18, STAGE.state ? STAGE.state().filled : 0), h = '', C = ['#e0452b', '#f2b33d', '#2f8e4f', '#2c6aad'];
        for (var i = 0; i < k; i++) { var t = i / 17, x = 47 + t * 50, y = 5 + Math.sin(t * Math.PI) * 5;
          h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;width:3.2%;height:4.2%;transform:translate(-50%,-50%) rotate(' + (i % 2 ? 90 : 0) + 'deg);border-radius:50%;border:4px solid ' + C[i % 4] + ';box-sizing:border-box;background:transparent"></span>'; }
        return h; } }, photos: [[PIC.scene, PIC.alt]], id: 'g3-geo3', skill: 'I can sort shapes by their sides and their angles.', builds: 'Name shapes by sides and corners (Level 2)', grower: { label: 'Paper chains', slots: 40 }, screens: S }); });
})();
