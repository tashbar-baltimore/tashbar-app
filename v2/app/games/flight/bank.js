/* v2/app/games/flight/bank.js: THE VALLEY FLIGHT (2.0, seat C-GEO; design card docs/v2-all/pieces/C-GEO.md).
   The valley floor is a real coordinate grid: the across road is x, the up road is y, posts 0-10, every crossing a point.
   THE MOVE IS THE MATH. Kinds of turn:
     'gate'   a red flare burns on a crossing; three sky gates carry point names; he flies through one (grid5 "name a point").
              The two wrong gates are the lesson's own slips: the swap (5, 3) for (3, 5), and one off.
     'drop'   "Drop the crate at (3, 5)": he taps a crossing on the valley floor (1 of 100), then Drop (grid5 "plot a point").
     'far'    two flares on one road; gates with numbers; the slip is counting the posts, not the jumps (grid5 "how far").
     'corner' three lanterns of a landing field; he drops the 4th so the field is a rectangle (grid5 "the 4th corner").
     'walk'   from the flare, go a across and b up; he drops there; the slip is going up first (grid5 "walk").
     'land'   three fields below, each a shape; he lands on the one asked for (shp5: by sides, by angles, by name, by parallel sides).
              The wrong fields are the lesson's own decoys, chosen so only ONE field is right (a square is a rectangle and a rhombus,
              so it is never a wrong field for them; an equilateral triangle is never a wrong field for isosceles).
     'count'  one field below; gates with numbers: pairs of parallel sides, lines of symmetry (shp5).
     'roads'  two roads below; gates: Parallel, Perpendicular, Neither (shp5 "two lines").
   API (like The River Run's): FLIGHTBANK.chapters, .levels, .level(id), .item(lv, i), .judge(lv, i, key) -> { ok, right, slip, why }.
   Every why is one plain line of at most 10 words (GKIT.miss). */
(function () {
  'use strict';
  var seed = 20261220;
  function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  function R(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function P(x, y) { return '(' + x + ', ' + y + ')'; }
  function K(x, y) { return x + ',' + y; }

  /* the lesson's shapes (g4-math/shp5 SH), points in a 0-100 box, drawn to scale; L side lengths (in tens of metres here),
     RA square corners, sym fold count, pp pairs of parallel sides, side 0 eq / 1 iso / 2 sca, ang 0 acute / 1 right / 2 obtuse */
  var SH = {
    sq: { p: [[20, 20], [80, 20], [80, 80], [20, 80]], L: [30, 30, 30, 30], RA: [0, 1, 2, 3], sym: 4, pp: 2, name: 'square' },
    rect: { p: [[14, 32], [86, 32], [86, 68], [14, 68]], L: [40, 20, 40, 20], RA: [0, 1, 2, 3], sym: 2, pp: 2, name: 'rectangle' },
    rhom: { p: [[40, 26], [100, 26], [70, 78], [10, 78]], L: [30, 30, 30, 30], RA: [], sym: 2, pp: 2, name: 'rhombus' },
    para: { p: [[30, 25], [100, 25], [75, 71], [5, 71]], L: [40, 30, 40, 30], RA: [], sym: 0, pp: 2, name: 'parallelogram' },
    trap: { p: [[30, 20], [70, 20], [90, 77], [10, 77]], L: [20, 30, 40, 30], RA: [], sym: 1, pp: 1, name: 'trapezoid' },
    kite: { p: [[50, 4], [76, 44], [50, 110], [24, 44]], L: [20, 30, 30, 20], RA: [], sym: 1, pp: 0, name: 'kite' },
    eq: { p: [[15, 82], [85, 82], [50, 21]], L: [50, 50, 50], RA: [], sym: 3, pp: 0, side: 0, ang: 0, name: 'equilateral triangle' },
    iso: { p: [[20, 88], [80, 88], [50, 14]], L: [30, 40, 40], RA: [], sym: 1, pp: 0, side: 1, ang: 0, name: 'isosceles triangle' },
    sca: { p: [[5, 85], [95, 85], [61, 35]], L: [60, 40, 50], RA: [], sym: 0, pp: 0, side: 2, name: 'scalene triangle' },
    r345: { p: [[15, 85], [95, 85], [15, 25]], L: [40, 50, 30], RA: [0], sym: 0, pp: 0, side: 2, ang: 1, name: 'right triangle' },
    obt: { p: [[5, 85], [95, 85], [59, 58]], L: [60, 30, 40], RA: [], sym: 0, pp: 0, side: 2, ang: 2, name: 'obtuse triangle' },
    hex: { p: [[96, 50], [73, 90], [27, 90], [4, 50], [27, 10], [73, 10]], L: null, RA: [], sym: 6, pp: 3, name: 'hexagon' },
    /* Grade 3 (g3-math/geo3, chapter 3, G-FLIGHT 12-22): the lesson's house pentagon, a plain pentagon, a trapezoid with 2 square corners */
    house: { p: [[50, 22], [90, 40], [90, 92], [10, 92], [10, 40]], L: null, RA: [2, 3], sym: 1, pp: 1, name: 'pentagon' },
    pent: { p: [[50, 6], [92, 37], [76, 86], [24, 86], [8, 37]], L: null, RA: [], sym: 5, pp: 0, name: 'pentagon' },
    rtrap: { p: [[14, 22], [62, 22], [90, 80], [14, 80]], L: null, RA: [0, 3], sym: 0, pp: 1, name: 'quadrilateral' }
  };

  var CH = [
    { id: 'c1', name: 'The drops', short: 'Points on the valley grid', levels: ['G1', 'G2', 'G3', 'G4'] },
    { id: 'c2', name: 'The fields', short: 'Land on the right shape', levels: ['F1', 'F2', 'F3', 'F4'] },
    { id: 'c3', name: 'The first fields', short: 'Sides and square corners', levels: ['E1', 'E2', 'E3'] },
    { id: 'c4', name: 'The flood', short: 'A rescue in three stages', levels: ['R1', 'R2', 'R3', 'R4'] }
  ];
  var LV = [
    { id: 'G1', ch: 'c1', name: 'Name the point', short: 'Fly through the gate of the flare', skill: 'MATH.GEO.L05.03', lesson: 'g4-math/grid5', items: [] },
    { id: 'G2', ch: 'c1', name: 'Drop the crates', short: 'Drop each crate on its point', skill: 'MATH.GEO.L05.03', lesson: 'g4-math/grid5', items: [] },
    { id: 'G3', ch: 'c1', name: 'The landing field', short: 'The 4th lantern, and flying a path', skill: 'MATH.GEO.L05.03', lesson: 'g4-math/grid5', items: [] },
    { id: 'G4', ch: 'c1', name: 'Before the storm', short: 'Every drop, before the storm comes', skill: 'MATH.GEO.L05.03', lesson: 'g4-math/grid5', boss: true, items: [] },
    { id: 'F1', ch: 'c2', name: 'Sides and roads', short: 'Triangles by sides, parallel sides', skill: 'MATH.GEO.L05.02', lesson: 'g4-math/shp5', items: [] },
    { id: 'F2', ch: 'c2', name: 'Corners and names', short: 'Triangles by corners, four-sided fields', skill: 'MATH.GEO.L05.02', lesson: 'g4-math/shp5', items: [] },
    { id: 'F3', ch: 'c2', name: 'Fold the field', short: 'Lines of symmetry', skill: 'MATH.GEO.L05.02', lesson: 'g4-math/shp5', items: [] },
    { id: 'F4', ch: 'c2', name: 'The night landing', short: 'Every shape, in the dark', skill: 'MATH.GEO.L05.02', lesson: 'g4-math/shp5', boss: true, items: [] },
    { id: 'E1', ch: 'c3', name: 'Count the sides', short: 'Triangle, quadrilateral, pentagon, hexagon', skill: 'MATH.GEO.L04.01', lesson: 'g3-math/geo3', items: [] },
    { id: 'E2', ch: 'c3', name: 'Square corners', short: 'Count the square corners', skill: 'MATH.GEO.L04.01', lesson: 'g3-math/geo3', items: [] },
    { id: 'E3', ch: 'c3', name: 'Zeidy’s carpenter square', short: 'Sides and square corners, all mixed', skill: 'MATH.GEO.L04.01', lesson: 'g3-math/geo3', items: [] },
    /* chapter 4, THE FLOOD (G-FLIGHT rescue, 12-24): one adventure in three stages, each a new job in the same flooded valley.
       Stage 1 the rooftops: families wait on roofs; three roofs stand at the point, its swap and one post off; the raft he drops is his answer.
       Stage 2 the dry field: the water covers the low fields; the plane lands on the shape Zeidy names (shp5), the families climb in.
       Stage 3 the wall at dark (the boss): the water rises with every miss; close the rectangle wall, read how far the boat must go, land.
       THREE MISSIONS (G-FLIGHT 12-25: "three dramatically distinct skill-driven missions"): 1 FIND, the rooftops (one drop at a point);
       2 BUILD, the island (he drops 2 or 3 sandbags, any order, to make the rectangle or square Zeidy describes: its sides and a corner);
       3 PLAN, the night boat (a fallen tree blocks one way round; he drops the flare at the open turn, the boat sails his way, then he
       says how far it went, both legs). A many-drop turn is right only when every drop is right the first time. */
    { id: 'R1', ch: 'c4', name: 'The rooftops', short: 'Drop the raft on the right roof', skill: 'MATH.GEO.L05.03', lesson: 'g4-math/grid5', items: [] },
    { id: 'R2', ch: 'c4', name: 'The island', short: 'Drop the sandbags: build the shape', skill: 'MATH.GEO.L05.02', lesson: 'g4-math/shp5', items: [] },
    { id: 'R3', ch: 'c4', name: 'The night boat', short: 'Find the open way, then how far', skill: 'MATH.GEO.L05.03', lesson: 'g4-math/grid5', boss: true, items: [] },
    { id: 'R4', ch: 'c4', name: 'The rising river', short: 'Read the water, build the wall', skill: 'MATH.GEO.L05.03', lesson: 'g4-math/grid5', items: [] }
  ];
  LV.forEach(function (l, n) { l.n = n; });
  function lvl(id) { for (var i = 0; i < LV.length; i++) if (LV[i].id === id) return LV[i]; return null; }
  function push(id, it) {
    var L = lvl(id), sig = it.kind + '|' + it.t + '|' + JSON.stringify(it.d || '') + '|' + it.right;
    for (var i = 0; i < L.items.length; i++) if (L.items[i].sig === sig) return false;
    it.sig = sig; L.items.push(it); return true;
  }

  /* ---------- chapter 1: the grid (g4-math/grid5: points 1-9, x never equal to y, so the swap is always a different point) ---------- */
  function pt() { for (;;) { var x = R(1, 9), y = R(1, 9); if (x !== y) return [x, y]; } }
  function gate(id) {
    var p = pt(), sw = [p[1], p[0]], off = R(0, 1) ? [p[0] + (p[0] < 9 ? 1 : -1), p[1]] : [p[0], p[1] + (p[1] < 9 ? 1 : -1)];
    if (off[0] === off[1] || K(off[0], off[1]) === K(sw[0], sw[1])) return false;
    return push(id, { kind: 'gate', t: 'Find the flare. Fly through the gate with its point.', say: 'Find the flare. Fly through the gate with its point.', d: { flare: p },
      right: P(p[0], p[1]), wrong: [{ x: P(sw[0], sw[1]), slip: 'swap', why: 'Across first: ' + p[0] + '. Then up: ' + p[1] + '.' },
        { x: P(off[0], off[1]), slip: 'off', why: 'Count the posts again: ' + P(p[0], p[1]) + '.' }],
      why: 'Across ' + p[0] + ', then up ' + p[1] + ': ' + P(p[0], p[1]) + '.', path: [[0, 0], [p[0], 0], p] });
  }
  /* "what is at this point?": three houses stand at three points, each with a letter; he reads the point and flies through that letter's gate */
  function what(id) {
    var p = pt(), sw = [p[1], p[0]], off = R(0, 1) ? [p[0] + (p[0] < 9 ? 1 : -1), p[1]] : [p[0], p[1] + (p[1] < 9 ? 1 : -1)];
    if (K(off[0], off[1]) === K(sw[0], sw[1])) return false;
    var L3 = ['A', 'B', 'C'].sort(function () { return R(0, 1) ? 1 : -1; });
    return push(id, { kind: 'what', t: 'Which house is at ' + P(p[0], p[1]) + '?', say: 'Which house is at ' + p[0] + ', ' + p[1] + '?',
      d: { houses: [[p[0], p[1], L3[0]], [sw[0], sw[1], L3[1]], [off[0], off[1], L3[2]]] },
      right: L3[0], wrong: [{ x: L3[1], slip: 'swap', why: 'Across first: ' + p[0] + '. Then up: ' + p[1] + '.' },
        { x: L3[2], slip: 'off', why: 'Count the posts again: ' + P(p[0], p[1]) + '.' }],
      why: 'Across ' + p[0] + ', then up ' + p[1] + ': house ' + L3[0] + '.', path: [[0, 0], [p[0], 0], p] });
  }
  function drop(id) {
    var p = pt();
    return push(id, { kind: 'drop', t: 'Drop the crate at ' + P(p[0], p[1]) + '.', say: 'Drop the crate at ' + p[0] + ', ' + p[1] + '.', d: { at: p },
      right: K(p[0], p[1]), swap: K(p[1], p[0]), why: 'Across ' + p[0] + ' first. Then up ' + p[1] + '.', path: [[0, 0], [p[0], 0], p] });
  }
  function far(id) {
    var flat = R(0, 1), a = R(1, 4), b = R(6, 9), c = R(1, 9), A = flat ? [a, c] : [c, a], B = flat ? [b, c] : [c, b], d = b - a;
    if (R(0, 1)) { var t = A; A = B; B = t; }
    var lo = d - 1 >= 1 ? d - 1 : d + 2;
    return push(id, { kind: 'far', t: 'How far from the red flare to the blue flare?', say: 'How far from the red flare to the blue flare?', d: { a: A, b: B },
      right: String(d), wrong: [{ x: String(d + 1), slip: 'posts', why: 'Count the jumps, not the posts: ' + d + '.' },
        { x: String(lo), slip: 'count', why: (flat ? 'Across: ' : 'Up: ') + b + ' take away ' + a + ' is ' + d + '.' }],
      why: (flat ? 'Same up. ' : 'Same across. ') + b + ' take away ' + a + ' is ' + d + '.', path: [A, B] });
  }
  function corner(id) {
    var x1 = R(1, 4), x2 = R(6, 9), y1 = R(1, 4), y2 = R(6, 9), C = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], m = R(0, 3), at = C[m];
    var lit = C.filter(function (_, j) { return j !== m; });
    return push(id, { kind: 'corner', t: 'Drop the 4th lantern. Make a rectangle.', say: 'Drop the fourth lantern. Make a rectangle.', d: { lit: lit, at: at },
      right: K(at[0], at[1]), swap: K(at[1], at[0]), why: 'Line it up with the other corners: ' + P(at[0], at[1]) + '.', path: [C[(m + 3) % 4], at, C[(m + 1) % 4]] });
  }
  function walk(id) {
    var s = [R(0, 4), R(0, 4)], a = R(1, 5), b = R(1, 5); if (a === b) b = b < 5 ? b + 1 : b - 1;
    var e = [s[0] + a, s[1] + b], sw = [s[0] + b, s[1] + a];
    return push(id, { kind: 'walk', t: 'From the flare, fly ' + a + ' across and ' + b + ' up. Drop there.', say: 'From the flare, fly ' + a + ' across and ' + b + ' up. Drop there.',
      d: { from: s, at: e }, right: K(e[0], e[1]), swap: K(sw[0], sw[1]), why: a + ' across, then ' + b + ' up: ' + P(e[0], e[1]) + '.', path: [s, [e[0], s[1]], e] });
  }
  function fill(id, makers, n) { var tries = 0, k = 0; while (lvl(id).items.length < n && tries++ < 4000) { makers[k % makers.length](id); k++; } }
  fill('G1', [gate, what, drop], 18);
  fill('G2', [drop, drop, far, gate], 18);
  fill('G3', [corner, walk, far, corner, walk], 18);
  fill('G4', [gate, drop, far, what, corner, walk], 24);

  /* ---------- chapter 2: the fields (g4-math/shp5) ---------- */
  var TURN = [0, 0, 8, -8, 14, -14];
  function field(k) { return { k: k, turn: TURN[R(0, TURN.length - 1)], flip: R(0, 1) === 1 }; }
  function land(id, ask, right, decoys, why, wrongWhy, labels, bare) {   /* bare: no square-corner marks (chapter 3: finding them is his job) */
    return push(id, { kind: 'land', t: ask, say: ask, d: { fields: [right].concat(decoys).map(field), labels: !!labels, corners: bare ? false : undefined }, right: right,
      wrong: decoys.map(function (k) { return { x: k, slip: k, why: wrongWhy(k) }; }), why: why });
  }
  var SIDES = {   /* by sides: decoys that are NOT the asked kind */
    eq: [['sca', 'iso'], ['iso', 'r345'], ['obt', 'iso']],
    iso: [['sca', 'r345'], ['obt', 'sca'], ['r345', 'obt']],
    sca: [['iso', 'eq'], ['eq', 'iso']]
  };
  var SIDEWHY = { eq: 'All 3 sides are the same: equilateral.', iso: 'Just 2 sides are the same: isosceles.', sca: 'No two sides are the same: scalene.' };
  var SIDENAME = { eq: 'equilateral', iso: 'isosceles', sca: 'scalene' };
  function bySides(id, k) {
    var sets = SIDES[k], s = sets[R(0, sets.length - 1)];
    var real = k === 'sca' ? PICK(['sca', 'r345', 'obt']) : k;
    return land(id, 'Land on the ' + SIDENAME[k] + ' triangle.', real, s, SIDEWHY[k], function (x) { return 'This one is ' + SIDENAME[['eq', 'iso', 'sca'][SH[x].side]] + '. Read the sides.'; }, true);
  }
  function PICK(a) { return a[R(0, a.length - 1)]; }
  var ANG = { 0: ['eq', 'iso'], 1: ['r345'], 2: ['obt'] }, ANGNAME = ['acute', 'right', 'obtuse'];
  var ANGWHY = ['Every corner is smaller than a square corner.', 'One corner is a square corner.', 'One corner is wider than a square corner.'];
  function byAngles(id, a) {
    var real = PICK(ANG[a]), others = [0, 1, 2].filter(function (x) { return x !== a; }).map(function (x) { return PICK(ANG[x]); });
    return land(id, 'Land on the ' + ANGNAME[a] + ' triangle.', real, others, ANGWHY[a], function (x) { return 'This one is ' + ANGNAME[SH[x].ang] + '. Look at the biggest corner.'; }, false);
  }
  var QUAD = {   /* by name: only ONE field is that shape (a square is a rectangle and a rhombus, so never a wrong field for them) */
    rect: [['rhom', 'para'], ['para', 'trap'], ['kite', 'rhom']],
    rhom: [['rect', 'para'], ['para', 'kite'], ['trap', 'rect']],
    para: [['trap', 'kite'], ['kite', 'trap']],
    trap: [['para', 'rhom'], ['rect', 'kite'], ['kite', 'para']],
    kite: [['trap', 'para'], ['para', 'rect'], ['rect', 'trap']]
  };
  var QWHY = { rect: '2 pairs of parallel sides, 4 square corners.', rhom: '4 equal sides and no square corners.', para: '2 pairs of parallel sides, no square corners.',
    trap: 'Just 1 pair of parallel sides.', kite: 'Two short sides meet. Two long sides meet.' };
  function byName(id, k) { var s = QUAD[k][R(0, QUAD[k].length - 1)];
    return land(id, 'Land on the ' + SH[k].name + '.', k, s, 'A ' + SH[k].name + ': ' + QWHY[k].charAt(0).toLowerCase() + QWHY[k].slice(1), function (x) { return 'That is a ' + SH[x].name + '. Look at its sides and corners.'; }, true); }
  var PP = { 0: [['kite', 'trap', 'para'], ['kite', 'trap', 'rect']], 1: [['trap', 'rect', 'kite'], ['trap', 'para', 'kite'], ['trap', 'rhom', 'kite']], 2: [['para', 'trap', 'kite'], ['rect', 'trap', 'kite'], ['rhom', 'kite', 'trap']] };
  var PPW = ['no parallel sides', '1 pair of parallel sides', '2 pairs of parallel sides'];
  function byPairs(id, c) { var s = PP[c][R(0, PP[c].length - 1)];
    return land(id, 'Land on the field with ' + PPW[c] + '.', s[0], s.slice(1), 'This field has ' + PPW[c] + '.', function (x) { return 'That field has ' + PPW[SH[x].pp] + '.'; }, false); }
  function count(id, k, what) {
    var c = what === 'pp' ? SH[k].pp : SH[k].sym, opts;
    if (what === 'pp') opts = [0, 1, 2];
    else { var near = { 0: [1, 2], 1: [0, 2], 2: [4, 1], 3: [1, 2], 4: [2, 1], 6: [3, 4] }[c]; if (k === 'para') near = [2, 1]; if (k === 'rect') near = [4, 1]; opts = [c].concat(near); }
    var ask = what === 'pp' ? 'How many pairs of parallel sides?' : 'How many lines of symmetry?';
    return push(id, { kind: 'count', t: ask, say: ask, d: { fields: [field(k)], what: what }, right: String(c),
      wrong: opts.filter(function (o) { return o !== c; }).map(function (o) { return { x: String(o), slip: what + o,
        why: what === 'pp' ? 'This field has ' + PPW[c] + '.' : (k === 'rect' && o === 4 ? 'The slant lines do not fold it. Just 2.' : c === 0 ? 'No fold makes its halves match. 0.' : 'Fold it: ' + c + ' ' + (c === 1 ? 'line makes' : 'lines make') + ' halves match.') }; }),
      why: what === 'pp' ? 'This field has ' + PPW[c] + '.' : c + (c === 1 ? ' fold line.' : ' fold lines.') });
  }
  var RD = ['Parallel', 'Perpendicular', 'Neither'], RDW = ['They never meet.', 'They cross at a square corner.', 'They cross, not at a square corner.'];
  function roads(id, k) { var turn = R(-30, 30), cross = k === 2 ? PICK([40, 55, 125, 140]) : 0;
    return push(id, { kind: 'roads', t: 'What are these two roads?', say: 'What are these two roads?', d: { k: k, turn: turn, cross: cross }, right: RD[k],
      wrong: [0, 1, 2].filter(function (x) { return x !== k; }).map(function (x) { return { x: RD[x], slip: 'road' + x, why: RDW[k] + ' ' + RD[k] + '.' }; }), why: RDW[k] + ' ' + RD[k] + '.' }); }

  function fillShapes(id, makers, n) { var tries = 0, k = 0; while (lvl(id).items.length < n && tries++ < 4000) { makers[k % makers.length](id); k++; } }
  fillShapes('F1', [function (id) { bySides(id, PICK(['eq', 'iso', 'sca'])); }, function (id) { count(id, PICK(['rect', 'rhom', 'para', 'trap', 'kite']), 'pp'); },
    function (id) { roads(id, R(0, 2)); }, function (id) { byPairs(id, R(0, 2)); }], 20);
  fillShapes('F2', [function (id) { byAngles(id, R(0, 2)); }, function (id) { byName(id, PICK(['rect', 'rhom', 'para', 'trap', 'kite'])); }, function (id) { count(id, PICK(['rect', 'rhom', 'para', 'trap', 'kite']), 'pp'); }], 20);
  fillShapes('F3', [function (id) { count(id, PICK(['sq', 'rect', 'rhom', 'para', 'trap', 'kite', 'eq', 'iso', 'sca', 'hex']), 'sym'); }, function (id) { byName(id, PICK(['rect', 'rhom', 'para', 'trap', 'kite'])); },
    function (id) { count(id, PICK(['sq', 'rect', 'para', 'eq', 'hex', 'kite']), 'sym'); }, function (id) { bySides(id, PICK(['eq', 'iso', 'sca'])); }], 20);
  fillShapes('F4', [function (id) { byName(id, PICK(['rect', 'rhom', 'para', 'trap', 'kite'])); }, function (id) { byAngles(id, R(0, 2)); }, function (id) { count(id, PICK(['sq', 'rect', 'rhom', 'para', 'trap', 'kite', 'eq', 'iso', 'hex']), 'sym'); },
    function (id) { bySides(id, PICK(['eq', 'iso', 'sca'])); }, function (id) { roads(id, R(0, 2)); }, function (id) { byPairs(id, R(0, 2)); }], 24);
  /* ---------- chapter 3: the first fields (g3-math/geo3 "I can sort shapes by their sides and their angles.": sides, names, square corners;
     the lesson's own words: a square corner is a right angle, checked with Zeidy's carpenter square). No corner marks on these fields:
     finding the square corners is his job. ---------- */
  var BYN = { 3: ['eq', 'iso', 'sca', 'r345', 'obt'], 4: ['sq', 'rect', 'rhom', 'para', 'trap', 'kite', 'rtrap'], 5: ['house', 'pent'], 6: ['hex'] };
  var NNAME = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon' };
  function nSides(k) { return SH[k].p.length; }
  function landN(id, n) { var others = [3, 4, 5, 6].filter(function (x) { return x !== n; }), a = others.splice(R(0, others.length - 1), 1)[0], b = others[R(0, others.length - 1)];
    return land(id, 'Land on the ' + NNAME[n] + '.', PICK(BYN[n]), [PICK(BYN[a]), PICK(BYN[b])], 'A ' + NNAME[n] + ' has ' + n + ' sides.', function (x) { return 'That one has ' + nSides(x) + ' sides. Count them.'; }, false, true); }
  function countSides(id, k) { var c = nSides(k), o = [c, c + 1, c - 1 >= 3 ? c - 1 : c + 2];
    return push(id, { kind: 'count', t: 'How many sides does this field have?', say: 'How many sides does this field have?', d: { fields: [field(k)], what: 'sides' }, right: String(c),
      wrong: o.slice(1).map(function (x) { return { x: String(x), slip: 'sides' + x, why: 'Count each side once. ' + c + ' sides.' }; }), why: 'Count each side once. ' + c + ' sides.' }); }
  var RAN = { 0: ['rhom', 'para', 'trap', 'kite', 'hex', 'eq', 'pent', 'obt'], 1: ['r345'], 2: ['house', 'rtrap'], 4: ['sq', 'rect'] };
  var RAW = function (c) { return c === 0 ? 'no square corners' : c === 1 ? '1 square corner' : c + ' square corners'; };
  function countRA(id, c) { var k = PICK(RAN[c]), near = { 0: [1, 2], 1: [0, 2], 2: [1, 4], 4: [2, 1] }[c];
    return push(id, { kind: 'count', t: 'How many square corners does this field have?', say: 'How many square corners does this field have?', d: { fields: [field(k)], what: 'ra' }, right: String(c),
      wrong: near.map(function (x) { return { x: String(x), slip: 'ra' + x, why: 'Check each corner with the square. ' + c + '.' }; }), why: 'This field has ' + RAW(c) + '.' }); }
  function landRA(id, c) { var others = [0, 1, 2, 4].filter(function (x) { return x !== c; }), a = others.splice(R(0, others.length - 1), 1)[0], b = others[R(0, others.length - 1)];
    return land(id, 'Land on the field with ' + RAW(c) + '.', PICK(RAN[c]), [PICK(RAN[a]), PICK(RAN[b])], 'This field has ' + RAW(c) + '.', function (x) { return 'That field has ' + RAW(SH[x].RA.length) + '.'; }, false, true); }
  var NM3 = { rect: [['rhom', 'house'], ['rhom', 'hex'], ['pent', 'rhom']], rhom: [['rect', 'pent'], ['rect', 'house'], ['hex', 'rect']] }, W3 = { rect: '4 square corners: a rectangle.', rhom: '4 equal sides, no square corners: a rhombus.' };
  function name3(id, k) { var s = NM3[k][R(0, NM3[k].length - 1)];
    return land(id, 'Land on the ' + SH[k].name + '.', k, s, W3[k], function (x) { return 'That is a ' + SH[x].name + '. Look at its sides and corners.'; }, false, true); }
  fillShapes('E1', [function (id) { landN(id, R(3, 6)); }, function (id) { countSides(id, PICK(['eq', 'sca', 'rect', 'trap', 'kite', 'house', 'pent', 'hex', 'rtrap'])); }], 20);
  fillShapes('E2', [function (id) { countRA(id, PICK([0, 1, 2, 4])); }, function (id) { landRA(id, PICK([0, 1, 2, 4])); }, function (id) { name3(id, PICK(['rect', 'rhom'])); }], 20);
  fillShapes('E3', [function (id) { landN(id, R(3, 6)); }, function (id) { countRA(id, PICK([0, 1, 2, 4])); }, function (id) { countSides(id, PICK(['iso', 'rhom', 'para', 'house', 'pent', 'hex'])); }, function (id) { landRA(id, PICK([0, 1, 2, 4])); }, function (id) { name3(id, PICK(['rect', 'rhom'])); }], 24);

  /* ---------- chapter 4: the flood (rescue) ---------- */
  /* REV-G-FLIGHT-3-R4 SHOULD-1: the house one post off is beside his house or behind it, never in front (a house one row nearer hid his roof: 390, about 19x19 px left) */
  function offOf(p) { return R(0, 1) || p[1] >= 9 ? [p[0] + (p[0] < 9 ? 1 : -1), p[1]] : [p[0], p[1] + 1]; }
  /* a raft on a roof: three roofs stand at the point, its swap and one post off; any crossing can be his drop */
  function roof(id) {
    var p = pt(), sw = [p[1], p[0]], off = offOf(p);
    if (K(off[0], off[1]) === K(sw[0], sw[1])) return false;
    return push(id, { kind: 'roof', t: 'Drop the raft at ' + P(p[0], p[1]) + '.', say: 'Drop the raft at ' + p[0] + ', ' + p[1] + '.', d: { at: p, roofs: [p, sw, off] },
      right: K(p[0], p[1]), swap: K(p[1], p[0]), why: 'Across ' + p[0] + ' first. Then up ' + p[1] + '.', path: [[0, 0], [p[0], 0], p] });
  }
  /* from the red flare: a across, b up; roofs at the end, at the swapped walk (b across, a up) and one post off */
  function roofwalk(id) {
    var s = [R(0, 4), R(0, 4)], a = R(1, 5), b = R(1, 5); if (a === b) b = b < 5 ? b + 1 : b - 1;
    var e = [s[0] + a, s[1] + b], sw = [s[0] + b, s[1] + a], off = offOf(e);
    if (K(off[0], off[1]) === K(sw[0], sw[1]) || K(off[0], off[1]) === K(s[0], s[1])) return false;
    return push(id, { kind: 'roofwalk', t: 'From the red flare, fly ' + a + ' across and ' + b + ' up. Drop the raft.', say: 'From the red flare, fly ' + a + ' across and ' + b + ' up. Drop the raft.',
      d: { from: s, at: e, roofs: [e, sw, off] }, right: K(e[0], e[1]), swap: K(sw[0], sw[1]), why: a + ' across, then ' + b + ' up: ' + P(e[0], e[1]) + '.', path: [s, [e[0], s[1]], e] });
  }
  /* how far must the boat go to the family? on one road (same across or same up) */
  function boatfar(id) {
    var flat = R(0, 1), a = R(1, 4), b = R(6, 9), c = R(1, 9), A = flat ? [a, c] : [c, a], B2 = flat ? [b, c] : [c, b], d = b - a;
    if (R(0, 1)) { var t = A; A = B2; B2 = t; }
    var lo = d - 1 >= 1 ? d - 1 : d + 2;
    return push(id, { kind: 'boatfar', t: 'How far must the boat go to the family?', say: 'How far must the boat go to the family?', d: { a: A, b: B2 },
      right: String(d), wrong: [{ x: String(d + 1), slip: 'posts', why: 'Count the jumps, not the posts: ' + d + '.' },
        { x: String(lo), slip: 'count', why: (flat ? 'Across: ' : 'Up: ') + b + ' take away ' + a + ' is ' + d + '.' }],
      why: (flat ? 'Same up. ' : 'Same across. ') + b + ' take away ' + a + ' is ' + d + '.', path: [A, B2] });
  }
  /* THE ROPE (G-FLIGHT depth, catalog 037+005): two roofs on one road; he sets the rope reel to the distance (the bigger number take
     away the smaller) and fires it. Any length 1-10 can be fired; only the distance holds. */
  function rope(id) {
    var flat = R(0, 1), a = R(1, 5), d = R(2, 5), b = a + d, c = R(1, 9), A = flat ? [a, c] : [c, a], B2 = flat ? [b, c] : [c, b];
    if (R(0, 1)) { var t = A; A = B2; B2 = t; }
    return push(id, { kind: 'rope', t: 'Set the rope to reach the other roof. Then fire it.', say: 'Set the rope to reach the other roof. Then fire it.', d: { a: A, b: B2, flat: flat, lo: a, hi: b },
      right: String(d), why: (flat ? 'Same up. ' : 'Same across. ') + b + ' take away ' + a + ' is ' + d + '.', path: [A, B2] });
  }
  /* THE RIVER GAUGE (G-FLIGHT depth, catalog 026+028+045): lanterns show the water at three hours as points (hour, height). The water
     goes up the same each hour. Part 1: drop the lantern for the next hour. Part 2: build the wall as high as the water one hour after
     that. Then the rain comes and the water rises to that height; his wall holds it. */
  function gauge(id) {
    var k = R(1, 2), s0 = R(0, 4), h0 = k === 1 ? R(0, 4) : R(0, 1), pts = [[s0, h0], [s0 + 1, h0 + k], [s0 + 2, h0 + 2 * k]], nx = [s0 + 3, h0 + 3 * k], lv = [s0 + 4, h0 + 4 * k];
    if (lv[1] > 8) return false;
    var sayPts = pts.map(function (q) { return P(q[0], q[1]); }).join(', ');
    return push(id, { kind: 'gauge', t: 'The water each hour: ' + sayPts + '. Drop the lantern for hour ' + nx[0] + '.',
      say: 'The water each hour: ' + pts.map(function (q) { return q[0] + ', ' + q[1]; }).join('; ') + '. Drop the lantern for hour ' + nx[0] + '.',
      d: { lit: pts, at: nx, lev: lv, k: k }, right: K(nx[0], nx[1]), swap: K(nx[1], nx[0]),
      why: 'Up ' + k + ' each hour: ' + pts[2][1] + ' + ' + k + ' = ' + nx[1] + '.', path: [pts[2], nx],
      then: { kind: 'levee', t: 'Build the wall as high as the water at hour ' + lv[0] + '. Drop a sandbag there.', say: 'Build the wall as high as the water at hour ' + lv[0] + '. Drop a sandbag there.',
        right: K(lv[0], lv[1]), wrong: [], why: 'Up ' + k + ' more: ' + nx[1] + ' + ' + k + ' = ' + lv[1] + '.' } });
  }
  /* close the wall: three corners have sandbags; the 4th makes the rectangle the families wait inside */
  function wall(id) {
    var x1 = R(1, 4), x2 = R(6, 9), y1 = R(1, 4), y2 = R(6, 9), C = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], m = R(0, 3), at = C[m];
    return push(id, { kind: 'wall', t: 'Drop the 4th sandbag. Close the rectangle wall.', say: 'Drop the fourth sandbag. Close the rectangle wall.', d: { lit: C.filter(function (_, j) { return j !== m; }), at: at },
      right: K(at[0], at[1]), swap: K(at[1], at[0]), why: 'Line it up with the other corners: ' + P(at[0], at[1]) + '.', path: [C[(m + 3) % 4], at, C[(m + 1) % 4]] });
  }
  /* MISSION 2, BUILD: a rectangle or a square on the grid; one or two corners already have sandbags; he drops the rest (any order) */
  function island(id) {
    var sq = R(0, 2) === 0, w = R(2, 5), h = sq ? w : R(2, 5); if (!sq && w === h) h = h < 5 ? h + 1 : h - 1;
    var x1 = R(1, 9 - w), y1 = R(1, 9 - h), C = [[x1, y1], [x1 + w, y1], [x1 + w, y1 + h], [x1, y1 + h]];
    var two = R(0, 1) === 1, g = R(0, 1) ? 0 : 3, lit = two ? [C[g], C[(g + 1) % 4]] : [C[0]], need = C.filter(function (c) { return !lit.some(function (l) { return l[0] === c[0] && l[1] === c[1]; }); });
    var say = sq ? 'Build a square, ' + w + ' on each side.' : 'Build a rectangle, ' + w + ' across and ' + h + ' up.';
    var from = two ? '' : ' The sandbag is the bottom left corner.';
    return push(id, { kind: 'island', t: say + from + ' Drop the other ' + need.length + '.', say: say + from + ' Drop the other ' + need.length + '.',
      d: { lit: lit, need: need, at: need[0], w: w, h: h, sq: sq, corners: C }, right: K(need[0][0], need[0][1]), steps: need.map(function (c) { return K(c[0], c[1]); }),
      why: (sq ? 'A square: all 4 sides ' + w + '.' : 'Across ' + w + ', up ' + h + '.') + ' The corners: ' + C.map(function (c) { return P(c[0], c[1]); }).join(', ') + '.', path: C.concat([C[0]]) });
  }
  /* MISSION 3, PLAN: the boat at A, the family at B (not on one line); a fallen tree on one of the two turns; he drops the flare at the
     open turn (step 1), the boat sails A -> turn -> B; then how far did it go (step 2, gates: both legs added) */
  function route(id) {
    var A = [R(1, 4), R(1, 4)], B2 = [R(6, 9), R(6, 9)]; if (R(0, 1)) { var t = A; A = B2; B2 = t; }
    var t1 = [B2[0], A[1]], t2 = [A[0], B2[1]], open = R(0, 1) ? t1 : t2, tree = open === t1 ? t2 : t1;
    var dx = Math.abs(B2[0] - A[0]), dy = Math.abs(B2[1] - A[1]), far = dx + dy, one = Math.max(dx, dy);
    var w2 = far + 1, w3 = one === far ? far - 1 : one;
    return push(id, { kind: 'route', t: 'A tree blocks one way. Drop the flare at the open turn.', say: 'A tree blocks one way. Drop the flare at the open turn.',
      d: { a: A, b: B2, tree: tree, at: open }, right: K(open[0], open[1]), swap: K(tree[0], tree[1]),
      why: 'Go along the lines, round the tree: turn at ' + P(open[0], open[1]) + '.', path: [A, open, B2],
      then: { kind: 'routefar', t: 'How far did the boat go?', say: 'How far did the boat go?', right: String(far),
        wrong: [{ x: String(w2), slip: 'posts', why: 'Count the jumps, not the posts: ' + dx + ' and ' + dy + '.' },
          { x: String(w3), slip: 'one', why: 'Add both parts: ' + dx + ' and ' + dy + ' is ' + far + '.' }],
        why: dx + ' across and ' + dy + ' up: ' + dx + ' + ' + dy + ' = ' + far + '.' } });
  }
  fill('R1', [roof, roofwalk, roof, roofwalk, roof], 20);
  fill('R2', [island], 20);
  fill('R3', [route, rope, route, rope], 24);
  fill('R4', [gauge], 16);   /* G-FLIGHT depth: the rope reel he earned in The rooftops */
  LV.forEach(function (l) { if (l.items.length < 12 && typeof console !== 'undefined') console.warn('FLIGHTBANK: level ' + l.id + ' has only ' + l.items.length + ' turns'); });

  /* ---------- one item, as the game shows it (gates and fields shuffled each time) ---------- */
  function shuf(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var PICKS = { gate: 1, what: 1, far: 1, land: 1, count: 1, roads: 1, boatfar: 1 };
  function item(lv, i) {
    var L = lvl(lv), s = L && L.items[i]; if (!s) return null;
    var o = { lv: lv, i: i, kind: s.kind, t: s.t, say: s.say, d: JSON.parse(JSON.stringify(s.d)), path: s.path || null };
    if (PICKS[s.kind]) {
      var keys = [s.right].concat(s.wrong.map(function (w) { return w.x; }));
      if (s.kind === 'land' || s.kind === 'count') { var F = o.d.fields; if (s.kind === 'land') { var ord = shuf(keys.map(function (_, j) { return j; })); o.d.fields = ord.map(function (j) { return F[j]; }); keys = ord.map(function (j) { return keys[j]; }); } else keys = shuf(keys); }
      else keys = shuf(keys);
      o.keys = keys;
      o.labels = keys.map(function (k) { return s.kind === 'land' ? '' : k; });
    } else o.keys = null;   /* a drop: any crossing of the 11 by 11 valley */
    if (s.steps) o.need = s.steps.length;
    if (s.then) { var k2 = shuf([s.then.right].concat(s.then.wrong.map(function (w) { return w.x; }))); o.then = { kind: s.then.kind, t: s.then.t, say: s.then.say, keys: k2, labels: k2.slice() }; }
    return o;
  }
  function judge(lv, i, k, st) {   /* st: the turn as the game holds it ({ done: [keys placed], phase: 1 for the second part }) */
    var L = lvl(lv), s = L && L.items[i]; if (!s) return { ok: false, right: '' };
    if (s.steps) {   /* BUILD: any corner still missing is right; one already placed or any other crossing is a miss */
      var done = (st && st.done) || [], left = s.steps.filter(function (x) { return done.indexOf(x) < 0; }), hit = left.indexOf(k) >= 0;
      var ws = hit ? s.why : done.indexOf(k) >= 0 ? 'That corner has a sandbag. Find another.' : s.d.sq ? 'A square: every side ' + s.d.w + '. ' + 'Count from a sandbag.' : 'Across ' + s.d.w + ', up ' + s.d.h + '. Count from a sandbag.';
      return { ok: hit, right: left[0] || s.right, slip: hit ? null : 'off', why: ws, rule: s.why, left: left.length - (hit ? 1 : 0) };
    }
    if (s.kind === 'gauge') { var ph = st && st.phase === 1, want = ph ? s.then.right : s.right, okg = k === want, pq = String(k).split(',').map(Number), at = ph ? s.d.lev : s.d.at;
      var slg = okg ? null : !ph && k === s.swap ? 'swap' : pq[0] === at[0] && pq[1] === at[1] - s.d.k ? 'same' : pq[0] !== at[0] ? 'hour' : 'off';
      var wg = okg ? (ph ? s.then.why : s.why) : slg === 'swap' ? 'Hour goes across: ' + at[0] + '. Then up.' : slg === 'same' ? 'The water goes up again: + ' + s.d.k + '.' : slg === 'hour' ? 'Hour ' + at[0] + ' is ' + at[0] + ' across.' : (ph ? s.then.why : s.why);
      return { ok: okg, right: want, slip: slg, why: wg, rule: ph ? s.then.why : s.why }; }
    if (s.then && st && st.phase === 1) { var t2 = s.then, w2 = null; t2.wrong.forEach(function (x) { if (x.x === k) w2 = x; });
      return { ok: k === t2.right, right: t2.right, slip: w2 ? w2.slip : null, why: k === t2.right ? t2.why : w2 ? w2.why : t2.why, rule: t2.why }; }
    if (s.kind === 'rope') { var n = parseInt(k, 10), dd = parseInt(s.right, 10), okq = n === dd;   /* too short falls in the water; too long sags into it */
      return { ok: okq, right: s.right, slip: okq ? null : n === dd + 1 ? 'posts' : n < dd ? 'short' : 'long',
        why: okq ? s.why : n === dd + 1 ? 'Count the jumps, not the posts: ' + dd + '.' : (n < dd ? 'Too short. ' : 'Too long. ') + s.d.hi + ' take away ' + s.d.lo + ' is ' + dd + '.', rule: s.why }; }
    if (s.kind === 'route') { var okr = k === s.right; return { ok: okr, right: s.right, slip: okr ? null : k === s.swap ? 'tree' : 'other',
      why: okr ? s.why : k === s.swap ? 'A tree is there. Turn at the other corner.' : 'Turn where the two lines meet, not at the tree.', rule: s.why }; }
    if (s.kind === 'drop' || s.kind === 'corner' || s.kind === 'walk' || s.kind === 'roof' || s.kind === 'roofwalk' || s.kind === 'wall') {
      var ok = k === s.right, slip = ok ? null : k === s.swap ? 'swap' : near(k, s.right) ? 'off' : 'other', why = s.why;
      if (slip === 'swap' && (s.kind === 'drop' || s.kind === 'roof')) why = 'That is up first. Across ' + s.right.split(',')[0] + ' first.';
      if (slip === 'swap' && (s.kind === 'walk' || s.kind === 'roofwalk')) why = 'Across first, then up: ' + P.apply(null, s.right.split(',')) + '.';
      return { ok: ok, right: s.right, slip: slip, why: why, rule: s.why };
    }
    var w = null; s.wrong.forEach(function (x) { if (x.x === k) w = x; });
    return { ok: k === s.right, right: s.right, slip: w ? w.slip : null, why: k === s.right ? s.why : w ? w.why : s.why, rule: s.why };
  }
  function near(a, b) { var p = String(a).split(',').map(Number), q = String(b).split(',').map(Number); return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) === 1; }
  var B = { chapters: CH, levels: LV, level: lvl, item: item, judge: judge, shapes: SH, P: P };
  CH.forEach(function (c) { c.lv = c.levels.map(lvl); });
  if (typeof window !== 'undefined') window.FLIGHTBANK = B;
  if (typeof module !== 'undefined') module.exports = B;
})();
