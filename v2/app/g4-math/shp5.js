/* v2/app/g4-math/shp5.js: Level 4 Math, sort triangles and four-sided shapes; parallel and perpendicular lines; lines of symmetry
   (program.json Level 4 "Classify triangles and quadrilaterals; symmetry", MATH.GEO.L05.02; 4.G.A.1-3).
   I can sort shapes by their sides, angles and parallel sides, and find lines of symmetry. Builds on g4-math/ang5 (acute, right, obtuse) and g3-math/geo3.
   Story: a shape walk down the street (the window, the door, the awning, the kite in the tree, the shul sign).
   Model: every shape is drawn to its own lengths (the cm labels match the drawing), right angles marked, fold lines dashed.
   Kinds: pick (a triangle by its sides, only for isosceles and scalene ones; by its angles; a four-sided shape's name; two lines), pad (pairs of parallel sides;
   lines of symmetry), findall, who.
   Two-right test, decided: one shape can have many names (a square is a rectangle and a rhombus; an equilateral triangle has 2 equal sides too;
   a parallelogram has a pair of parallel sides). So: never ask to name a square or an equilateral triangle by a pick; 'trapezoid' and 'kite' are never
   decoys for a parallelogram, rhombus or rectangle; 'isosceles' is never a decoy for an equilateral triangle; every acute triangle's angles are far from 90.
   Mistake met head-on: "a rectangle's corner-to-corner lines are fold lines" (4 lines of symmetry). Big moment: five shapes on the street. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-geo0401-today.webp', alt: 'Boys walking down a street point at a window, a door, an awning and a kite in a tree',
    end: '/pics/diamond-kite-in-sky.webp', ealt: 'A striped kite with a long tail high in the sky',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  /* every shape drawn to scale: p points in a 0-100 box; L side labels (cm, in point order; null: none); RA right-angle corners; sym fold lines; pp pairs of parallel sides */
  var SH = {
    sq: { p: [[20, 20], [80, 20], [80, 80], [20, 80]], L: ['3 cm', '3 cm', '3 cm', '3 cm'], RA: [0, 1, 2, 3], sym: [[[50, 8], [50, 92]], [[8, 50], [92, 50]], [[12, 12], [88, 88]], [[88, 12], [12, 88]]], pp: 2 },
    rect: { p: [[14, 32], [86, 32], [86, 68], [14, 68]], L: ['4 cm', '2 cm', '4 cm', '2 cm'], RA: [0, 1, 2, 3], sym: [[[50, 22], [50, 78]], [[4, 50], [96, 50]]], pp: 2, name: 'rectangle' },
    rhom: { p: [[40, 26], [100, 26], [70, 78], [10, 78]], L: ['3 cm', '3 cm', '3 cm', '3 cm'], RA: [], sym: [[[40, 26], [70, 78]], [[100, 26], [10, 78]]], pp: 2, name: 'rhombus' },
    para: { p: [[30, 25], [100, 25], [75, 71], [5, 71]], L: ['4 cm', '3 cm', '4 cm', '3 cm'], RA: [], sym: [], pp: 2, name: 'parallelogram' },
    trap: { p: [[30, 20], [70, 20], [90, 77], [10, 77]], L: ['2 cm', '3 cm', '4 cm', '3 cm'], RA: [], sym: [[[50, 8], [50, 89]]], pp: 1, name: 'trapezoid' },
    kite: { p: [[50, 4], [76, 44], [50, 110], [24, 44]], L: ['2 cm', '3 cm', '3 cm', '2 cm'], RA: [], sym: [[[50, -6], [50, 116]]], pp: 0, name: 'kite' },   /* top corner about 66°: no square corner anywhere */
    eq: { p: [[15, 82], [85, 82], [50, 21]], L: ['5 cm', '5 cm', '5 cm'], RA: [], sym: [[[50, 12], [50, 90]], [[85, 82], [24, 47]], [[15, 82], [76, 47]]], ang: 0 },
    iso: { p: [[20, 88], [80, 88], [50, 14]], L: ['3 cm', '4 cm', '4 cm'], RA: [], sym: [[[50, 6], [50, 96]]], ang: 0, side: 1 },
    /* sca: its top corner is about 82°, so it stays out of every angle item (REV3, MATH-L4-A) */
    sca: { p: [[5, 85], [95, 85], [61, 35]], L: ['6 cm', '4 cm', '5 cm'], RA: [], sym: [], side: 2 },
    r345: { p: [[15, 85], [95, 85], [15, 25]], L: ['4 cm', '5 cm', '3 cm'], RA: [0], sym: [], ang: 1, side: 2 },
    obt: { p: [[5, 85], [95, 85], [59, 58]], L: ['6 cm', '3 cm', '4 cm'], RA: [], sym: [], ang: 2, side: 2 },
    hex: { p: [[96, 50], [73, 90], [27, 90], [4, 50], [27, 10], [73, 10]], L: null, RA: [], sym: [[[100, 50], [0, 50]], [[50, 4], [50, 96]], [[73, 90], [27, 10]], [[27, 90], [73, 10]], [[85, 70], [15, 30]], [[85, 30], [15, 70]]] }
  };
  /* draw: o.marks right-angle squares; o.fold dashed fold lines; o.lab false hides the cm labels; o.w width */
  var sh = function (k, o) { o = o || {}; var s = SH[k], p = s.p, n = p.length, cx = 0, cy = 0, h;
    p.forEach(function (q) { cx += q[0] / n; cy += q[1] / n; });
    h = '<svg viewBox="-32 -16 166 134" style="' + (o.w ? 'width:min(' + o.w + 'px,34vw);max-width:none' : 'width:280px;max-width:100%') + ';height:auto" role="img" aria-label="a shape">';
    h += '<polygon points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="#fde7b0" stroke="#3a2510" stroke-width="3" stroke-linejoin="round"/>';
    if (o.marks !== false) s.RA.forEach(function (i) { var a = p[i], b = p[(i + 1) % n], c = p[(i + n - 1) % n], u = function (q) { var dx = q[0] - a[0], dy = q[1] - a[1], L = Math.sqrt(dx * dx + dy * dy); return [dx / L * 9, dy / L * 9]; }, e = u(b), f = u(c);
      h += '<polyline points="' + [a[0] + e[0], a[1] + e[1]] + ' ' + [a[0] + e[0] + f[0], a[1] + e[1] + f[1]] + ' ' + [a[0] + f[0], a[1] + f[1]] + '" fill="none" stroke="#3a2510" stroke-width="2.5"/>'; });
    if (o.hi) o.hi.forEach(function (i) { var a = p[i], b = p[(i + 1) % n]; h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#2c6aad" stroke-width="8" stroke-linecap="round"/>'; });
    if (o.fold) (o.fold === true ? s.sym : o.fold).forEach(function (l) { h += '<line x1="' + l[0][0] + '" y1="' + l[0][1] + '" x2="' + l[1][0] + '" y2="' + l[1][1] + '" stroke="#2c6aad" stroke-width="3" stroke-dasharray="7 5"/>'; });
    if (s.L && o.lab !== false) p.forEach(function (a, i) { var b = p[(i + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - cx, dy = my - cy, L = Math.sqrt(dx * dx + dy * dy) || 1;
      h += '<text x="' + (mx + dx / L * (11 + 13 * Math.abs(dx / L))).toFixed(1) + '" y="' + (my + dy / L * 11 + 4).toFixed(1) + '" font-size="15" font-weight="800" text-anchor="middle" fill="#2c3e50">' + s.L[i] + '</text>'; });
    return h + '</svg>'; };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  /* two lines: 0 parallel, 1 perpendicular, 2 neither */
  var LN = ['Parallel', 'Perpendicular', 'Neither'];
  var lines = function (k, w) { var t = R(-20, 20), r = Math.PI / 180, L = function (x, y, a, c) { var dx = Math.cos(a * r) * 80, dy = Math.sin(a * r) * 80; return '<line x1="' + (x - dx).toFixed(1) + '" y1="' + (y - dy).toFixed(1) + '" x2="' + (x + dx).toFixed(1) + '" y2="' + (y + dy).toFixed(1) + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>'; },
      h = '<svg viewBox="0 0 260 170" style="' + (w ? 'width:min(' + w + 'px,34vw);max-width:none' : 'width:300px;max-width:100%') + ';height:auto" role="img" aria-label="two lines">';
    if (k === 0) h += L(130, 55, t, '#1d2b36') + L(130, 115, t, '#2c6aad');
    else h += L(130, 85, t, '#1d2b36') + L(130, 85, t + (k === 1 ? 90 : PV.pick([40, 55, 125, 140])), '#2c6aad');
    return box(h + '</svg>'); };
  var TS = ['Equilateral', 'Isosceles', 'Scalene'], TA = ['Acute', 'Right', 'Obtuse'];
  var I = {
    sides: function (k) { k = k || PV.pick(['iso', 'sca', 'r345', 'obt']); var s = SH[k].side;
      return { kind: 'pick', say: 'Read the sides. What kind of triangle?', show: box(sh(k, { marks: false })), opts: TS, right: s, n: TS[s], short: 'sides ' + k,
        why: s === 1 ? 'Two sides are 4 cm: <b>isosceles</b>.' : 'No two sides match: <b>scalene</b>.' }; },
    angles: function (k) { k = k || PV.pick(['eq', 'iso', 'r345', 'obt']); var a = SH[k].ang;
      return { kind: 'pick', say: 'Look at the biggest corner. What kind of triangle?', show: box(sh(k, { lab: false })), opts: TA, right: a, n: TA[a], short: 'angles ' + k,
        why: ['Every corner is smaller than a square corner: <b>acute</b>.', 'One corner is a square corner: <b>right</b>.', 'One corner is wider than a square corner: <b>obtuse</b>.'][a] }; },
    quad: function (k) { k = k || PV.pick(['rect', 'rhom', 'para', 'trap', 'kite']);
      var o = { rect: ['rectangle', 'rhombus', 'kite'], rhom: ['rhombus', 'rectangle', 'square'], para: ['parallelogram', 'rhombus', 'rectangle'], trap: ['trapezoid', 'parallelogram', 'rhombus'], kite: ['kite', 'rhombus', 'trapezoid'] }[k];
      return { kind: 'pick', say: 'What is this shape?', show: box(sh(k)), opts: o, right: 0, n: o[0], short: 'name ' + o[0],
        why: { rect: '2 pairs of parallel sides and 4 right angles: <b>a rectangle</b>.', rhom: '4 equal sides, no right angles: <b>a rhombus</b>.', para: '2 pairs of parallel sides, no right angles, sides 4 and 3: <b>a parallelogram</b>.',
          trap: 'Just 1 pair of parallel sides: <b>a trapezoid</b>.', kite: 'Two short sides meet, two long sides meet, and no sides are parallel: <b>a kite</b>.' }[k] }; },
    pairs: function (k) { k = k || PV.pick(['rect', 'rhom', 'para', 'trap', 'kite']); var c = SH[k].pp;
      return { kind: 'pad', n: c, max: 1, say: 'How many pairs of parallel sides?', show: box(sh(k)), short: 'parallel pairs', why: ['No two sides run side by side like train tracks: <b>0</b>.', 'Only the top and the bottom: <b>1</b> pair.', 'Top and bottom, and left and right: <b>2</b> pairs.'][c] }; },
    sym: function (k) { k = k || PV.pick(['sq', 'rect', 'rhom', 'para', 'trap', 'kite', 'eq', 'iso', 'sca', 'hex']); var c = SH[k].sym.length;
      return { kind: 'pad', n: c, max: 1, say: 'How many lines of symmetry?', show: box(sh(k, { lab: false })), short: 'symmetry ' + k,
        why: c ? 'Fold on each line and the halves match: <b>' + c + '</b>.' : 'No fold makes the two halves match: <b>0</b>.' }; },
    two: function (k) { k = k == null ? R(0, 2) : k;
      return { kind: 'pick', keep: true, say: 'What are these two lines?', show: lines(k), opts: LN, right: k, n: LN[k], short: LN[k].toLowerCase(),
        why: ['They never meet, like train tracks: <b>parallel</b>.', 'They cross at a square corner: <b>perpendicular</b>.', 'They cross, but not at a square corner: <b>neither</b>.'][k] }; },
    tap: function (which) { which = which || PV.pick(['pp2', 'eq4', 'none']);
      var set = which === 'none' ? ['eq', 'iso', 'sca', 'r345', 'obt'] : ['sq', 'rect', 'rhom', 'para', 'trap', 'kite'], ks = mix(set),
        f = { pp2: function (k) { return SH[k].pp === 2; }, eq4: function (k) { return k === 'sq' || k === 'rhom'; }, none: function (k) { return SH[k].side === 2; } }[which],
        card = function (k) { return sh(k, { w: 150 }); };
      return { kind: 'findall', say: { pp2: 'Tap shapes with <em>2 pairs</em> of parallel sides.', eq4: 'Tap every shape with <em>4 equal sides</em>.', none: 'Tap every triangle with <em>no equal sides</em>.' }[which],
        cards: ks.map(card), find: ks.filter(f).map(card), n: ks.filter(f).join(', '), short: 'tap ' + which,
        why: { pp2: 'The square, the rectangle, the rhombus and the parallelogram. The trapezoid has 1 pair; the kite has none.', eq4: 'The square and the rhombus: every side is 3 cm.', none: 'Three triangles have three different sides: scalene.' }[which] }; }
  };
  /* ACTS (S1, 2026-12-22): he does the sorting himself. A fold line or a pair of sides is a card he taps; a triangle is a card he puts in its pile.
     DEC: lines that look like fold lines but are not (the rectangle's corner-to-corner lines first). Every card set has "None" so 0 is an answer he can give. */
  var DEC = { sq: [[[35, 8], [35, 92]]], rect: [[[14, 32], [86, 68]], [[86, 32], [14, 68]]], rhom: [[[55, 14], [55, 90]], [[0, 52], [110, 52]]],
    para: [[[30, 25], [75, 71]], [[52, 13], [52, 83]], [[-5, 48], [110, 48]]], trap: [[[0, 48], [100, 48]], [[30, 20], [90, 77]]], kite: [[[14, 44], [86, 44]], [[24, 10], [76, 100]]],
    eq: [[[5, 62], [95, 62]]], iso: [[[5, 58], [95, 58]], [[20, 88], [65, 51]]], sca: [[[61, 25], [61, 95]], [[5, 85], [78, 60]]] };
  var NONE = '<b class="none">None</b>';
  var A = {
    sym: function (k) { k = k || PV.pick(['sq', 'rect', 'rhom', 'para', 'trap', 'kite', 'eq', 'iso', 'sca']); var s = SH[k],
        card = function (l) { return sh(k, { fold: [l], lab: false, marks: false, w: 190 }); }, good = s.sym.map(card), cs = mix(good.concat(DEC[k].map(card))).concat([NONE]);
      return { kind: 'findall', act: true, say: 'Fold on each line. Tap <em>every</em> line where the halves match.', cards: cs, find: good.length ? good : [NONE], n: s.sym.length + ' line' + (s.sym.length === 1 ? '' : 's'), short: 'fold lines ' + k,
        why: s.sym.length ? (k === 'rect' ? 'Corner to corner, the halves of a rectangle do not match. Only <b>2</b> lines work.' : 'Fold on these and the halves match: <b>' + s.sym.length + '</b>.') : 'No fold makes the halves match: <b>None</b>.' }; },
    pairs: function (k) { k = k || PV.pick(['rect', 'rhom', 'para', 'trap', 'kite']); var c = SH[k].pp, a = sh(k, { hi: [0, 2], w: 190 }), b = sh(k, { hi: [1, 3], w: 190 }),
        f = c === 2 ? [a, b] : c === 1 ? [a] : [NONE];
      return { kind: 'findall', act: true, say: 'Tap each pair of <em>parallel</em> sides.', cards: mix([a, b]).concat([NONE]), find: f, n: c + (c === 1 ? ' pair' : ' pairs'), short: 'parallel pairs ' + k,
        why: ['No two sides run side by side like train tracks: <b>None</b>.', 'Only the top and the bottom: <b>1</b> pair.', 'Top and bottom, and left and right: <b>2</b> pairs.'][c] }; },
    two: function (k) { k = k == null ? R(0, 1) : k; var ts = mix([0, 1, 2, R(0, 2)]), cs = ts.map(function (t) { return lines(t, 170); });
      return { kind: 'findall', act: true, say: 'Tap every pair of <em>' + LN[k].toLowerCase() + '</em> lines.', cards: cs, find: cs.filter(function (c, i) { return ts[i] === k; }), n: LN[k].toLowerCase(), short: 'find ' + LN[k].toLowerCase(),
        why: ['Parallel lines never meet, like train tracks.', 'Perpendicular lines cross at a square corner.'][k] }; },
    sides: function () { var ks = mix(['eq', 'iso'].concat(mix(['sca', 'r345', 'obt']).slice(0, 2)));
      return { kind: 'sort', act: true, say: 'Read the sides. Put each triangle in its pile.', bins: TS, cards: ks.map(function (k) { return [sh(k, { marks: false, w: 170 }), k === 'eq' ? 0 : k === 'iso' ? 1 : 2]; }),
        n: 'by their sides', short: 'sort triangles', why: 'All 3 sides equal: <b>equilateral</b>. 2 sides equal: <b>isosceles</b>. No sides equal: <b>scalene</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: sides and lines', n: 6, gen: function (k) { return [A.two, A.sides, A.pairs, A.two, I.sides, I.tap][k](); } },
    { name: 'Level 2: angles and names', n: 6, gen: function (k) { return [I.angles, I.quad, A.pairs, A.sides, I.quad, I.tap][k](); } },
    { name: 'Level 3: lines of symmetry', n: 6, gen: function (k) { return [A.sym, I.quad, A.sym, A.two, A.sym, I.tap][k](); } }
  ];
  var checkSet = function () { return [A.two(), A.sides(), I.angles(), I.quad(), A.pairs(), A.sym()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'A shape walk', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>shape walk</em> down the street!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A window, a door, an awning.</p><p>A kite is stuck in a tree!</p><p>Each shape has a name.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'A shape walk', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'The window has 4 right angles. Its sides are 4 cm and 2 cm. What is it?', show: box(sh('rect')), opts: ['A rectangle', 'A triangle', 'A pentagon'], right: 0, n: 'a rectangle',
      why: '4 sides and 4 right angles: <b>a rectangle</b>. Today: more shape names!', pay: 'A rectangle!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! An angle is 120°. What kind is it?', opts: ['Acute', 'Right', 'Obtuse'], right: 2, n: 'obtuse', short: '120°', why: 'More than 90° and less than 180°: <b>obtuse</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 1, say: 'Warm-up! How many right angles?', show: box(sh('rect')), short: 'right angles', why: 'Every corner is square: <b>4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two lines', run: function (sc) {
    G4.worked(sc, 'Two lines can be <em>parallel</em> or <em>perpendicular</em>.', [lines(0), lines(1), lines(2)],
      ['Parallel lines never meet.', 'Perpendicular lines cross at a square corner.', 'These cross, but not square: neither.'], 'Parallel: <b>never meet</b>. Perpendicular: <b>a square corner</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: triangles by sides', run: function (sc) {
    G4.worked(sc, 'Sort triangles by their <em>sides</em>.', [box(sh('eq', { marks: false })), box(sh('iso', { marks: false })), box(sh('sca', { marks: false }))],
      ['All 3 sides equal: equilateral.', '2 sides equal: isosceles.', 'No sides equal: scalene.'], 'Read the sides. <b>How many match?</b>');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: triangles by angles', run: function (sc) {
    G4.worked(sc, 'Sort triangles by their <em>biggest corner</em>.', [box(sh('eq', { lab: false })), box(sh('r345', { lab: false })), box(sh('obt', { lab: false }))],
      ['Every corner smaller than square: acute.', 'One square corner: right.', 'One corner wider than square: obtuse.'], 'Find the <b>biggest corner</b>. Compare it with a square corner.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: four sides', run: function (sc) {
    G4.worked(sc, 'Count the pairs of <em>parallel sides</em>.', [box(sh('trap')), box(sh('para')), box(sh('kite'))],
      ['1 pair: a trapezoid.', '2 pairs: a parallelogram.', '0 pairs, short sides together: a kite.'], 'Rectangles, rhombuses and squares have <b>2 pairs</b> too.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: symmetry', run: function (sc) {
    G4.worked(sc, 'Fold on a <em>line of symmetry</em>. The halves match.', [box(sh('rect', { fold: true, lab: false })), box(sh('rect', { fold: [[[14, 32], [86, 68]]], lab: false })), box(sh('sq', { fold: true, lab: false }))],
      ['A rectangle folds 2 ways.', 'Corner to corner? The halves do not match.', 'A square folds 4 ways.'], 'Fold it in your mind. <b>Do the halves match?</b>');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Do they ever meet?', true]; PV.ask(sc, I.two(0), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Fold it in your mind.', true];
    PV.ask(sc, { kind: 'who', say: 'How many lines of symmetry? Who\'s right?', show: box(sh('kite', { lab: false })),
      opts: [{ name: 'Avi', say: '2', pic: PIC.avi }, { name: 'Naftali', say: '1', pic: PIC.naftali }, { name: 'Chaim', say: '0', pic: PIC.chaim }], right: 1,
      why: 'Fold it from the top point to the bottom point: the halves match. Fold it across: they do not. <b>1</b>.', pay: 'Naftali folded it top to bottom!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many sides match?', true]; PV.ask(sc, I.sides('iso'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the pairs of parallel sides.', true]; PV.ask(sc, I.quad('trap'), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five shapes on the street */
  var WALK = [
    ['Window', function () { var it = A.sym('rect'); it.say = 'The window. Tap every line where the halves match.'; return it; }],
    ['Kite', function () { var it = I.quad('kite'); it.say = 'The kite in the tree. What shape is it?'; return it; }],
    ['Awning', function () { var it = A.pairs('trap'); it.say = 'The awning. Tap each pair of parallel sides.'; return it; }],
    ['Shul sign', function () { var it = I.sym('eq'); it.say = 'The shul sign is a triangle. How many lines of symmetry?'; return it; }],
    ['Roof', function () { var it = I.angles('obt'); it.say = 'The low roof. What kind of triangle?'; return it; }]
  ], wi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The shape walk', run: function bigRun(sc) {
    var o = WALK[wi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five shapes on the street.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': named!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.n) }); wi++; if (wi < WALK.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says a rectangle folds 4 ways. What went wrong?', show: '<div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover">' + sh('rect', { fold: SH.rect.sym.concat([[[14, 32], [86, 68]], [[86, 32], [14, 68]]]), lab: false, w: 220 }) + '</div>',
      opts: ['He counted the corner-to-corner lines. Those halves do not match.', 'A rectangle has no lines of symmetry.', 'He forgot two more lines.'], right: 0, n: 'corner lines do not fold',
      why: 'Fold a rectangle corner to corner: the halves do not match. Only 2 lines work.', pay: 'Only 2 lines!' }, 'learn', function () {
      var it = I.sym('rect'); it.say = 'Fix it. How many lines of symmetry?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 95, max: 3, say: 'Two angles side by side: 40° and 55°. How big is the whole?', show: G4.big('40° + 55° = ?'), short: '40 + 55', why: '40 + 55 = <b>95°</b>.' },
      { kind: 'pad', n: 1872, max: 4, say: 'Multiply.', show: G4.big('624 × 3 = ?'), short: '624 × 3', why: '600 × 3 = 1,800. 24 × 3 = 72. In all <b>1,872</b>.' },
      A.pairs(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 7, max: 1, say: 'Divide.', show: G4.big('63 ÷ 9 = ?'), short: '63 ÷ 9', why: '9 × 7 = 63, so <b>7</b>.' },
      A.sym()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Read the sides, the corners and <em>parallel lines</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your shape walk', home: 'Find a shape at home with 2 lines of symmetry.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-shp5', skill: 'I can sort shapes by their sides, angles and parallel sides, and find lines of symmetry.', builds: 'Acute, right and obtuse angles (Level 4, angles)', grower: { label: 'Kites in the sky', slots: 40 }, screens: S,
    scene: { pic: PIC.scene, alt: PIC.alt, grows: { pieces: ['/pics/ws4-cut-kite.webp'], size: 7, n: 9, at: [[24, 6, -12], [31, 9, 8], [38, 5, -6], [45, 8, 10], [52, 5, -8], [28, 22, 6], [35, 25, -10], [42, 21, 12], [49, 24, -4]] } } }); });
})();
