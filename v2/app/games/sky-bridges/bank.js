/* v2/app/games/sky-bridges/bank.js: THE SKY BRIDGES 2.0, the levels and THE JUDGE (HoS 2026-12-15: "our best games must be rebuilt in 2.0
   now"; "2.0 checking every answer").
   The item makers and the answer rule are 1.0's, copied UNCHANGED from src/GameSky.js (branch claude/work-game-G-E1G-4, every answer worked
   two ways in tests/lib/games.js): six chapters, the Grade 2 and Grade 3 fact rungs in ladder order; the 2.0 block below makes it follow the Math facts map (30 levels).
   The page gets items WITHOUT their key and asks SKYBANK.judge(level, item number, what he sent). */
(function () {
var GC_GAMES = {};
/* ===== 1.0 src/GameSky.js, unchanged from here ===== */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
(function () {
  function range(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }
  function both(list) { var seen = {}, o = []; list.forEach(function (p) { [p, [p[1], p[0]]].forEach(function (q) { var k = q[0] + ',' + q[1]; if (!seen[k]) { seen[k] = 1; o.push(q); } }); }); return o; }
  function times(n, from) { return both(range(from == null ? 1 : from, 10).map(function (a) { return [a, n]; })); }
  /* the ladder rungs (src/Placement.js MATH_K8): chapter 1 adds, chapter 2 takes away and flashes mixed facts (design docs/games/designs/G-E1G-v31.md) */
  var DBL = 'MATH.OPS.L02.04', TEN = 'MATH.OPS.L02.05', TWENTY = 'MATH.OPS.L02.01', MISS = 'MATH.OPS.L02.06', TAKE = 'MATH.OPS.L02.02';
  var ADD = 'MATH.OPS.L03.03', EASY = 'MATH.OPS.L04.04', MID = 'MATH.OPS.L04.05', HARD = 'MATH.OPS.L04.06', ALL = 'MATH.OPS.L04.01', DIV = 'MATH.OPS.L04.02';
  var L = [
    { id: 'A2', ch: 'c1', op: '+', skill: DBL, name: 'Doubles', items: function () { return range(0, 10).map(function (a) { return [a, a]; }); } },
    { id: 'A4', ch: 'c1', op: '+', skill: DBL, name: 'Near doubles', items: function () { return both(range(1, 9).map(function (a) { return [a, a + 1]; })); } },
    /* Make 10 is a missing-number fact (7 + ? = 10): with [a, 10 - a] the answer would always be 10 (review 2026-12-02) */
    { id: 'A3', ch: 'c1', op: '+?', skill: TEN, name: 'Make 10', items: function () { return range(0, 10).map(function (a) { return [a, 10]; }); } },
    { id: 'A1', ch: 'c1', op: '+', skill: TWENTY, name: 'Add 0, 1 and 2', items: function () { var o = []; range(0, 10).forEach(function (a) { range(0, 2).forEach(function (b) { o.push([a, b]); }); }); return both(o); } },
    { id: 'A5', ch: 'c1', op: '+', skill: TWENTY, name: 'Add 8 and 9', items: function () { var o = []; range(2, 10).forEach(function (a) { o.push([a, 9], [a, 8]); }); return both(o); } },
    { id: 'A6', ch: 'c1', op: '+', skill: TWENTY, name: 'All facts to 20', items: function () { var o = []; range(0, 10).forEach(function (a) { range(0, 10).forEach(function (b) { o.push([a, b]); }); }); return o; } },
    { id: 'A7', ch: 'c1', op: '+?', skill: MISS, name: 'Missing piece', items: function () { var o = []; range(5, 18).forEach(function (c) { range(2, 9).forEach(function (a) { var m = c - a; if (m >= 2 && m <= 9 && (c > 10 || m >= 3)) o.push([a, c]); }); }); return o; } },
    { id: 'S1', ch: 'c2', op: '-', skill: TAKE, name: 'Take away within 10', items: function () { var o = []; range(0, 10).forEach(function (a) { range(0, a).forEach(function (b) { o.push([a, b]); }); }); return o; } },
    { id: 'S2', ch: 'c2', op: '-', skill: TAKE, name: 'Take away within 20', items: function () { var o = []; range(11, 20).forEach(function (a) { range(a - 10, 10).forEach(function (b) { o.push([a, b]); }); }); return o; } },
    { id: 'FX', ch: 'c2', op: '±', skill: ADD, name: 'Fact flash', items: function () { var o = []; range(2, 9).forEach(function (a) { range(2, 9).forEach(function (b) { o.push([a, b, '+']); }); }); range(11, 18).forEach(function (c) { range(c - 9, 9).forEach(function (b) { o.push([c, b, '-']); }); }); return o; } },
    { id: 'M1', ch: 'c3', op: '×', skill: EASY, name: 'Times 0 and 1', items: function () { return times(0, 0).concat(times(1, 0)).filter(function (p, i, arr) { return arr.findIndex(function (q) { return q[0] === p[0] && q[1] === p[1]; }) === i; }); } },
    { id: 'M2', ch: 'c3', op: '×', skill: EASY, name: 'Times 2', items: function () { return times(2); } },
    { id: 'M3', ch: 'c3', op: '×', skill: EASY, name: 'Times 5 and 10', items: function () { return times(5).concat(times(10)).filter(function (p, i, arr) { return arr.findIndex(function (q) { return q[0] === p[0] && q[1] === p[1]; }) === i; }); } },
    { id: 'M4', ch: 'c4', op: '×', skill: MID, name: 'Times 3', items: function () { return times(3); } },
    { id: 'M5', ch: 'c4', op: '×', skill: MID, name: 'Times 4', items: function () { return times(4); } },
    { id: 'M6', ch: 'c4', op: '×', skill: MID, name: 'Times 6', items: function () { return times(6); } },
    { id: 'M7', ch: 'c5', op: '×', skill: HARD, name: 'Times 7', items: function () { return times(7); } },
    { id: 'M8', ch: 'c5', op: '×', skill: HARD, name: 'Times 8', items: function () { return times(8); } },
    { id: 'M9', ch: 'c5', op: '×', skill: HARD, name: 'Times 9', items: function () { return times(9); } },
    { id: 'MX', ch: 'c5', op: '×', skill: ALL, name: 'All times tables', items: function () { var o = []; range(2, 10).forEach(function (a) { range(2, 10).forEach(function (b) { o.push([a, b]); }); }); return o; } },
    { id: 'D1', ch: 'c6', op: '÷', skill: DIV, name: 'Divide by 2, 5 and 10', items: function () { var o = []; [2, 5, 10].forEach(function (b) { range(1, 10).forEach(function (q) { o.push([b * q, b]); }); }); return o; } },
    { id: 'D2', ch: 'c6', op: '÷', skill: DIV, name: 'All dividing', items: function () { var o = []; range(2, 10).forEach(function (b) { range(1, 10).forEach(function (q) { o.push([b * q, b]); }); }); return o; } }
  ];
  var OP = {}; L.forEach(function (x) { OP[x.id] = x.op; });
  function opOf(lv, d) { return d && (d[2] === '+' || d[2] === '-') ? d[2] : OP[lv]; }   /* a mixed level (FX) carries each item's own sign */
  GC_GAMES.sky = {
    id: 'sky',
    name: 'The Sky Bridges',
    subj: 'Math',   /* the subject a teacher and the boy see on his list (Independent Study) */
    levels: L,
    chapters: [
      { id: 'c1', name: 'The Meadow Valley' }, { id: 'c2', name: 'The River Gorge' }, { id: 'c3', name: 'The Pine Cliffs' },
      { id: 'c4', name: 'The High Falls' }, { id: 'c5', name: 'The Eagle Peaks' }, { id: 'c6', name: 'The Summit Road' }
    ],
    answer: function (lv, d) {
      var a = Number(d && d[0]), b = Number(d && d[1]), op = opOf(lv, d);
      if (!(isFinite(a) && isFinite(b))) return null;
      if (op === '+') return a + b; if (op === '+?') return b - a; if (op === '-') return a - b; if (op === '×') return a * b;
      if (op === '÷') return b ? a / b : null;
      return null;
    },
    /* THE GAME DUEL (row G-E8, docs/games/designs/G-E8.md): the fact in plain words and three wrong answers drawn at random from near misses
       on BOTH sides of the right one (so its place among the choices gives nothing away): one off, two off, ten off, the next or last fact in
       the same table, the other operation. Never below 0, never the right answer; the Arena adds the right answer and shuffles */
    duel: function (lv, d) {
      var op = opOf(lv, d), a = Number(d && d[0]), b = Number(d && d[1]), r = GC_GAMES.sky.answer(lv, d), c;
      if (r == null) return null;
      if (op === '+') c = [r + 1, r - 1, r + 2, r - 2, r + 10, r - 10];
      else if (op === '+?') c = [r + 1, r - 1, r + 2, r - 2, a];
      else if (op === '-') c = [r + 1, r - 1, r + 2, r - 2, a + b];
      else if (op === '×') c = [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, r + 1, r - 1, r + 2, r - 2, a + b];
      else if (op === '÷') c = [r + 1, r - 1, r + 2, r - 2, b];
      else return null;
      var seen = {}, pool = []; seen[r] = 1;
      c.forEach(function (x) { if (x >= 0 && Math.floor(x) === x && !seen[x]) { seen[x] = 1; pool.push(x); } });
      var mix = function (x) { for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = x[i]; x[i] = x[j]; x[j] = t; } return x; };
      /* how many wrong answers sit below the right one: any number from 0 to 3 the pool allows, so the right one is not always in the middle */
      var lo = mix(pool.filter(function (x) { return x < r; })), hi = mix(pool.filter(function (x) { return x > r; }));
      var kMin = Math.max(0, 3 - hi.length), kMax = Math.min(3, lo.length), k = kMin + Math.floor(Math.random() * (kMax - kMin + 1));
      pool = kMin <= kMax ? lo.slice(0, k).concat(hi.slice(0, 3 - k)) : lo.concat(hi);
      var sym = { '+': '+', '+?': '+', '-': '\u2212', '×': '×', '÷': '÷' }[op];
      return { q: op === '+?' ? a + ' + ? = ' + b : a + ' ' + sym + ' ' + b + ' = ?', o: pool.slice(0, 3).map(String) };
    },
    target: function (grade, lvId) { if (lvId === 'FX') return 2500; return grade != null && grade <= 3 ? 4000 : 3000; },   /* FX is Fact Flash "from memory": its own goal */
    masters: { 'MATH.OPS.L03.03': ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'S1', 'S2'], 'MATH.OPS.L04.04': ['M1', 'M2', 'M3'], 'MATH.OPS.L04.05': ['M4', 'M5', 'M6'], 'MATH.OPS.L04.06': ['M7', 'M8', 'M9'], 'MATH.OPS.L04.01': ['MX'] },
    /* the ladder rungs this game is the second half of; practice only: the lesson's own check decides mastery until the lesson-to-game handoff (C-FLOW) lands */
    practices: ['MATH.OPS.L02.01', 'MATH.OPS.L02.02', 'MATH.OPS.L02.03', 'MATH.OPS.L02.04', 'MATH.OPS.L02.05', 'MATH.OPS.L02.06']
  };
})();
/* ===== end of 1.0 code ===== */
/* ===== 2.0: the levels follow the Math facts skill map (seat 2G2, LAUNCH-PROMPT.md section 5; docs/v2-all/program/program.json) =====
   Her fact order (Mrs. Khaver's Books 4-7, docs/v2-all/khaver-core/sources/math-her-books.md): x0, 1, 2, 5, 10 and the squares; x4 (double
   the double) before x3 (double plus one group); divide by 1, 2, 5, 10, then 9. The ladder (src/Placement.js MATH_K8): count on and back
   (L02.03) comes first; multiply by tens (L04.08, g3-math/times5) after dividing; Grade 4 takes the facts through 12. The answer rule is
   1.0's, unchanged: every new level uses +, -, × or ÷. */
(function () {
  var sky = GC_GAMES.sky, L = sky.levels;
  function range(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }
  function both(list) { var seen = {}, o = []; list.forEach(function (p) { [p, [p[1], p[0]]].forEach(function (q) { var k = q[0] + ',' + q[1]; if (!seen[k]) { seen[k] = 1; o.push(q); } }); }); return o; }
  function upTo12(n) { return both(range(1, 12).map(function (a) { return [a, n]; })); }
  function at(id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return i; return -1; }
  function after(id, lv) { L.splice(at(id) + 1, 0, lv); }
  var BY = {}; L.forEach(function (x) { BY[x.id] = x; });
  /* her order: times 4 before times 3 (same ids, so the rung and the lesson join stay) */
  var m4 = BY.M4.items; BY.M4.items = BY.M5.items; BY.M5.items = m4; BY.M4.name = 'Times 4'; BY.M5.name = 'Times 3';
  /* her Book 7: divide by 1 as well */
  BY.D1.name = 'Divide by 1, 2, 5 and 10'; BY.D1.skill = 'MATH.OPS.L04.12';   /* the skill codes are the Math map's (program.json) */
  BY.D1.items = function () { var o = []; [1, 2, 5, 10].forEach(function (b) { range(1, 10).forEach(function (q) { o.push([b * q, b]); }); }); return o; };
  L.unshift({ id: 'C1', ch: 'c1', op: '±', skill: 'MATH.OPS.L02.03', name: 'Count on and back',
    items: function () { var o = []; range(4, 12).forEach(function (a) { range(1, 3).forEach(function (b) { o.push([a, b, '+']); }); }); range(5, 15).forEach(function (a) { range(1, 3).forEach(function (b) { o.push([a, b, '-']); }); }); return o; } });
  /* CORE-28 (2026-12-22): the Add-to-20 lessons' own levels. Review l-k1-unit1-rev1 pair: g1-math/add1 opened A1 'Add 0, 1 and 2'
     (easier than the lesson, and A6 has 0 and 10 + 10); l23-g2-facts-fresh pair: g2-math/fact1 opened C1 (half count back, not taught
     there). AT = exactly g1-math/add1's facts (small sums to 9, then the first number 6-9 and the second 5-8: past 10, fill the 10
     first); AF = exactly g2-math/fact1's three ways (make a ten with 8 and 9, doubles 6-9 and next-door doubles, count on from the big number). */
  after('A1', { id: 'AT', ch: 'c1', op: '+', skill: 'MATH.OPS.L02.01', name: 'Add to 20: fill the 10',
    items: function () { var o = []; range(4, 7).forEach(function (a) { range(2, 5).forEach(function (b) { if (a + b <= 9) o.push([a, b]); }); }); range(6, 9).forEach(function (a) { range(5, 8).forEach(function (b) { o.push([a, b]); }); }); return o; } });
  after('A6', { id: 'AF', ch: 'c1', op: '+', skill: 'MATH.OPS.L03.03', name: 'Facts past 10, the fast way',
    items: function () { var o = []; [8, 9].forEach(function (a) { range(4, 7).forEach(function (b) { o.push([a, b], [b, a]); }); });
      range(6, 9).forEach(function (a) { o.push([a, a]); }); range(5, 8).forEach(function (a) { o.push([a, a + 1], [a + 1, a]); });
      o.push([9, 2], [2, 9], [9, 3], [3, 9], [8, 3], [3, 8]); var seen = {}; return o.filter(function (p) { var k = p.join(','); return !seen[k] && (seen[k] = 1); }); } });   /* 8 + 7 is a make-ten fact and a next-door double: once */
  after('M3', { id: 'MQ', ch: 'c3', op: '×', skill: 'MATH.OPS.L04.11', name: 'Square facts', items: function () { return range(1, 10).map(function (a) { return [a, a]; }); } });
  after('D1', { id: 'D9', ch: 'c6', op: '÷', skill: 'MATH.OPS.L04.13', name: 'Divide by 9', items: function () { return range(1, 10).map(function (q) { return [9 * q, 9]; }); } });
  /* times tens: each plank of the beam is a ten (the page gets unit 10) */
  after('D2', { id: 'MT', ch: 'c6', op: '×', skill: 'MATH.OPS.L04.08', name: 'Times tens', unit: 10, items: function () { var o = []; range(2, 9).forEach(function (a) { range(1, 9).forEach(function (b) { o.push([a, b * 10]); }); }); return both(o); } });
  /* Grade 4: the facts through 12 (her Book 7 asks for 11) */
  var G4 = 'MATH.OPS.L05.12';
  L.push({ id: 'M11', ch: 'c7', op: '×', skill: G4, name: 'Times 11', items: function () { return upTo12(11); } },
    { id: 'M12', ch: 'c7', op: '×', skill: G4, name: 'Times 12', items: function () { return upTo12(12); } },
    { id: 'MZ', ch: 'c7', op: '×', skill: G4, name: 'Every fact to 12 × 12', items: function () { var o = []; range(2, 12).forEach(function (a) { range(2, 12).forEach(function (b) { o.push([a, b]); }); }); return o; } },
    { id: 'DZ', ch: 'c7', op: '÷', skill: G4, name: 'Divide to 12', items: function () { var o = []; range(2, 12).forEach(function (b) { range(1, 12).forEach(function (q) { o.push([b * q, b]); }); }); return o; } });
  /* the rest of the map's "Sky Bridges" rows (seat 2G2, 2026-12-16, second batch). A kind tells the card how to say the fact; the rule
     is still the times or divide rule. Grade 2: arrays, equal groups, fair shares (before Times 0 and 1); Grade 3: share or make groups
     (before dividing by 1, 2, 5 and 10); Grade 4: times as many (the beam is the bar model) and factor pairs. */
  var m1 = at('M1');
  L.splice(m1, 0,
    { id: 'R1', ch: 'c3', op: '×', kind: 'rows', skill: 'MATH.OPS.L03.04', name: 'Rows of chairs', items: function () { var o = []; range(2, 5).forEach(function (a) { range(2, 6).forEach(function (b) { o.push([a, b]); }); }); return o; } },
    { id: 'E1', ch: 'c3', op: '×', kind: 'groups', skill: 'MATH.OPS.L03.12', name: 'Equal groups of 2, 5, 10', items: function () { var o = []; [2, 5, 10].forEach(function (b) { range(2, 5).forEach(function (a) { o.push([a, b]); }); }); return o; } },   /* G-SKY 2026-12-22: 2-5 groups, as g2-math/times0 teaches (L-23 HOS QUESTION) */
    { id: 'H1', ch: 'c3', op: '÷', kind: 'share', skill: 'MATH.OPS.L03.13', name: 'Fair shares', items: function () { var o = []; range(2, 5).forEach(function (b) { range(1, 5).forEach(function (q) { if (b * q <= 20) o.push([b * q, b]); }); }); return o; } });
  L.splice(at('D1'), 0, { id: 'D0', ch: 'c6', op: '÷', kind: 'share', skill: 'MATH.OPS.L04.07', name: 'Share or make groups', items: function () { var o = []; range(2, 6).forEach(function (b) { range(2, 8).forEach(function (q) { o.push([b * q, b]); }); }); return o; } });
  L.push({ id: 'TA', ch: 'c7', op: '×', kind: 'many', skill: 'MATH.OPS.L05.04', name: 'Times as many', items: function () { var o = []; range(2, 6).forEach(function (a) { range(3, 12).forEach(function (b) { o.push([a, b]); }); }); return o; } },
    { id: 'FP', ch: 'c7', op: '÷', kind: 'pair', skill: 'MATH.OPS.L05.11', name: 'Factor pairs', items: function () {
      /* a number with at least two factor pairs (not a single fact), each pair within 12 x 12 */
      var o = []; range(12, 72).forEach(function (n) { var fs = range(2, 12).filter(function (f) { return n % f === 0 && n / f >= 2 && n / f <= 12; });
        if (fs.length >= 3) fs.forEach(function (f) { o.push([n, f]); }); }); return o; } });
  sky.chapters.push({ id: 'c7', name: 'The Far Ridge' });
  /* 1.0's answer rule and duel, unchanged: a new level asks them as the 1.0 level with the same sign (C1 carries each fact's sign, as FX) */
  var SAME = { AT: 'A6', AF: 'A6', R1: 'M1', E1: 'M1', TA: 'M1', H1: 'D1', D0: 'D1', FP: 'D1', C1: 'FX', MQ: 'M1', MT: 'M1', M11: 'M1', M12: 'M1', MZ: 'M1', D9: 'D1', DZ: 'D1' }, ans = sky.answer, duel = sky.duel;
  sky.answer = function (lv, d) { return ans(SAME[lv] || lv, d); };
  sky.duel = function (lv, d) { return duel(SAME[lv] || lv, d); };
  sky.masters['MATH.OPS.L04.05'] = ['M4', 'M5', 'M6']; sky.masters['MATH.OPS.L04.11'] = ['MQ']; sky.masters['MATH.OPS.L04.12'] = ['D1']; sky.masters['MATH.OPS.L04.13'] = ['D9']; sky.masters['MATH.OPS.L04.08'] = ['MT']; sky.masters[G4] = ['M11', 'M12', 'MZ', 'DZ']; ['R1', 'E1', 'H1', 'D0', 'TA', 'FP'].forEach(function (id) { var x = L[at(id)]; sky.masters[x.skill] = [id]; });
  /* LEVEL 6 (2L's Math map, 2026-12-16: "(level to come)"): the Cloud Citadel. Each fact is written out (op 'ex'): d = [answer, 0, card text
     with {in}, words to say, the worked line, a likely wrong answer]. The answer is worked out here from the numbers, never typed in.
     A beam is a length, so every answer is a whole number above 0: the integer levels ask only facts whose answer is positive
     (negative answers stay in the lesson). */
  var M = '\u2212', SQ = { 2: '\u00b2', 3: '\u00b3', 4: '\u2074', 5: '\u2075', 6: '\u2076' }, neg = function (n) { return M + n; }, nw = function (n) { return 'negative ' + n; };
  var EX7 = {
    X7: function () { var o = [];
      range(2, 10).forEach(function (n) { o.push([n * n, 0, n + SQ[2] + ' = {in}', n + ' squared', n + SQ[2] + ' = ' + n + ' \u00d7 ' + n + ' = ' + n * n + '.', n * 2]); });
      range(2, 4).forEach(function (n) { o.push([n * n * n, 0, n + SQ[3] + ' = {in}', n + ' cubed', n + SQ[3] + ' = ' + n + ' \u00d7 ' + n + ' \u00d7 ' + n + ' = ' + n * n * n + '.', n * 3]); });
      [4, 5, 6].forEach(function (k) { var r = Math.pow(2, k); o.push([r, 0, '2' + SQ[k] + ' = {in}', '2 to the power of ' + k, '2' + SQ[k] + ': ' + k + ' twos multiplied = ' + r + '.', 2 * k]); });
      [[2, 3, 4], [5, 2, 6], [3, 4, 5], [7, 3, 3], [4, 5, 2], [6, 2, 8], [9, 3, 4], [8, 4, 3]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], r = a + b * c;
        o.push([r, 0, a + ' + ' + b + ' \u00d7 ' + c + ' = {in}', a + ' plus ' + b + ' times ' + c, 'Times first: ' + b + ' \u00d7 ' + c + ' = ' + b * c + '. Then ' + a + ' + ' + b * c + ' = ' + r + '.', (a + b) * c]); });
      [[2, 3, 4], [5, 1, 6], [3, 4, 5], [6, 2, 3], [4, 5, 2], [1, 7, 8]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], r = (a + b) * c;
        o.push([r, 0, '(' + a + ' + ' + b + ') \u00d7 ' + c + ' = {in}', a + ' plus ' + b + ' in brackets, times ' + c, 'Brackets first: ' + a + ' + ' + b + ' = ' + (a + b) + '. Then ' + (a + b) + ' \u00d7 ' + c + ' = ' + r + '.', a + b * c]); });
      [[3, 5], [4, 2], [5, 6], [6, 3], [2, 9], [7, 1]].forEach(function (x) { var a = x[0], b = x[1], r = a * a + b;
        o.push([r, 0, a + SQ[2] + ' + ' + b + ' = {in}', a + ' squared plus ' + b, 'Power first: ' + a + SQ[2] + ' = ' + a * a + '. Then ' + a * a + ' + ' + b + ' = ' + r + '.', a * 2 + b]); });
      return o; },
    P7: function () { var o = [];
      range(2, 9).forEach(function (a) { o.push([a * 100, 0, a + ' \u00d7 25 \u00d7 4 = {in}', a + ' times 25 times 4', '25 \u00d7 4 = 100. Then ' + a + ' \u00d7 100 = ' + a * 100 + '.', a * 25]); });
      [[6, 23], [4, 18], [3, 42], [7, 13], [5, 24], [8, 12], [9, 11], [2, 47]].forEach(function (x) { var a = x[0], b = x[1], t = b - b % 10, u = b % 10, r = a * b;
        o.push([r, 0, a + ' \u00d7 ' + b + ' = {in}', a + ' times ' + b, a + ' \u00d7 ' + t + ' = ' + a * t + ' and ' + a + ' \u00d7 ' + u + ' = ' + a * u + '. ' + a * t + ' + ' + a * u + ' = ' + r + '.', a * t + u]); });
      [[38, 47, 2], [26, 15, 4], [53, 18, 7], [64, 29, 6], [17, 35, 3], [45, 22, 5]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], r = a + b + c;
        o.push([r, 0, a + ' + ' + b + ' + ' + c + ' = {in}', a + ' plus ' + b + ' plus ' + c, a + ' + ' + c + ' = ' + (a + c) + '. Then ' + (a + c) + ' + ' + b + ' = ' + r + '.', a + b]); });
      range(3, 9).forEach(function (a) { o.push([a * 10, 0, '5 \u00d7 ' + a + ' \u00d7 2 = {in}', '5 times ' + a + ' times 2', '5 \u00d7 2 = 10. Then ' + a + ' \u00d7 10 = ' + a * 10 + '.', a * 5]); });
      return o; },
    I7: function () { var o = [];
      [[3, 10], [5, 9], [2, 11], [7, 15], [4, 6], [8, 12]].forEach(function (x) { var a = x[0], b = x[1], r = b - a;
        o.push([r, 0, neg(a) + ' + ' + b + ' = {in}', nw(a) + ' plus ' + b, 'Different signs: ' + b + ' ' + M + ' ' + a + ' = ' + r + '. The ' + b + ' is bigger and plus: ' + r + '.', a + b]); });
      [[9, 4], [12, 5], [10, 3], [15, 8], [7, 2], [14, 6]].forEach(function (x) { var b = x[0], a = x[1], r = b - a;
        o.push([r, 0, b + ' + (' + neg(a) + ') = {in}', b + ' plus ' + nw(a), 'Adding ' + neg(a) + ' is taking away ' + a + ': ' + b + ' ' + M + ' ' + a + ' = ' + r + '.', a + b]); });
      [[5, 4], [8, 3], [6, 6], [9, 2], [3, 7], [11, 5]].forEach(function (x) { var a = x[0], b = x[1], r = a + b;
        o.push([r, 0, a + ' ' + M + ' (' + neg(b) + ') = {in}', a + ' minus ' + nw(b), 'Taking away ' + neg(b) + ' is adding ' + b + ': ' + a + ' + ' + b + ' = ' + r + '.', Math.abs(a - b) || null]); });
      [[2, 9], [4, 10], [3, 8], [5, 13], [1, 7], [6, 11]].forEach(function (x) { var a = x[0], b = x[1], r = b - a;
        o.push([r, 0, neg(a) + ' ' + M + ' (' + neg(b) + ') = {in}', nw(a) + ' minus ' + nw(b), 'Taking away ' + neg(b) + ' is adding ' + b + ': ' + neg(a) + ' + ' + b + ' = ' + r + '.', a + b]); });
      return o; },
    I8: function () { var o = [];
      [[4, 6], [3, 7], [5, 5], [8, 2], [9, 3], [6, 7], [2, 12], [7, 8]].forEach(function (x) { var a = x[0], b = x[1], r = a * b;
        o.push([r, 0, '(' + neg(a) + ') \u00d7 (' + neg(b) + ') = {in}', nw(a) + ' times ' + nw(b), 'Two negatives make a positive: ' + a + ' \u00d7 ' + b + ' = ' + r + '.', r + a]); });
      [[4, 9], [6, 6], [3, 8], [7, 5], [8, 4], [9, 7], [5, 12], [2, 9]].forEach(function (x) { var a = x[0], b = x[1], n = a * b;
        o.push([a, 0, '(' + neg(n) + ') \u00f7 (' + neg(b) + ') = {in}', nw(n) + ' divided by ' + nw(b), 'Two negatives make a positive: ' + n + ' \u00f7 ' + b + ' = ' + a + '.', b]); });
      return o; },
    V7: function () { var o = [];
      [[3, 2, 4], [2, 5, 6], [4, 1, 3], [5, 3, 7], [6, 4, 2], [3, 9, 8]].forEach(function (x) { var a = x[0], b = x[1], k = x[2], r = a * k + b;
        o.push([r, 0, 'If n = ' + k + ', then ' + a + 'n + ' + b + ' = {in}', 'If n is ' + k + ', what is ' + a + ' n plus ' + b + '?', a + 'n means ' + a + ' \u00d7 n: ' + a + ' \u00d7 ' + k + ' = ' + a * k + '. Then ' + a * k + ' + ' + b + ' = ' + r + '.', a * k]); });
      [3, 4, 5, 6, 7, 9].forEach(function (k) { var r = k * k - 1; o.push([r, 0, 'If x = ' + k + ', then x' + SQ[2] + ' ' + M + ' 1 = {in}', 'If x is ' + k + ', what is x squared minus 1?', 'x' + SQ[2] + ' = ' + k + ' \u00d7 ' + k + ' = ' + k * k + '. Then ' + k * k + ' ' + M + ' 1 = ' + r + '.', 2 * k - 1]); });
      [16, 25, 36, 49, 64, 81, 100, 144].forEach(function (q) { var k = Math.round(Math.sqrt(q)); o.push([k, 0, '\u221a' + q + ' = {in}', 'the square root of ' + q, '\u221a' + q + ' = ' + k + ', because ' + k + ' \u00d7 ' + k + ' = ' + q + '.', q / 2]); });
      [[49, 3], [36, 4], [81, 1], [25, 5]].forEach(function (x) { var k = Math.round(Math.sqrt(x[0])), r = k + x[1];
        o.push([r, 0, '\u221a' + x[0] + ' + ' + x[1] + ' = {in}', 'the square root of ' + x[0] + ', plus ' + x[1], '\u221a' + x[0] + ' = ' + k + '. Then ' + k + ' + ' + x[1] + ' = ' + r + '.', x[0] + x[1]]); });
      return o; },
    Q7: function () { var o = [];
      [[7, 15], [5, 12], [9, 20], [4, 13], [8, 17], [6, 25]].forEach(function (x) { var a = x[0], b = x[1], r = b - a;
        o.push([r, 0, 'x + ' + a + ' = ' + b + ', so x = {in}', 'x plus ' + a + ' equals ' + b + '. What is x?', 'Take ' + a + ' from both sides: x = ' + b + ' ' + M + ' ' + a + ' = ' + r + '.', a + b]); });
      [[4, 9], [6, 8], [3, 15], [10, 7], [5, 14], [8, 11]].forEach(function (x) { var a = x[0], b = x[1], r = a + b;
        o.push([r, 0, 'x ' + M + ' ' + a + ' = ' + b + ', so x = {in}', 'x minus ' + a + ' equals ' + b + '. What is x?', 'Add ' + a + ' to both sides: x = ' + b + ' + ' + a + ' = ' + r + '.', Math.abs(b - a) || null]); });
      [[3, 21], [4, 28], [6, 42], [5, 45], [7, 56], [8, 72]].forEach(function (x) { var a = x[0], b = x[1], r = b / a;
        o.push([r, 0, a + 'x = ' + b + ', so x = {in}', a + ' x equals ' + b + '. What is x?', 'Divide both sides by ' + a + ': x = ' + b + ' \u00f7 ' + a + ' = ' + r + '.', b - a]); });
      [[4, 6], [3, 9], [5, 7], [2, 13], [6, 8], [9, 4]].forEach(function (x) { var a = x[0], b = x[1], r = a * b;
        o.push([r, 0, 'x \u00f7 ' + a + ' = ' + b + ', so x = {in}', 'x divided by ' + a + ' equals ' + b + '. What is x?', 'Times both sides by ' + a + ': x = ' + b + ' \u00d7 ' + a + ' = ' + r + '.', a + b]); });
      return o; } };
  L.push({ id: 'X7', ch: 'c8', op: 'ex', skill: 'MATH.OPS.L07.03', name: 'Powers and order', items: EX7.X7 },
    { id: 'P7', ch: 'c8', op: 'ex', skill: 'MATH.ALG.L07.05', name: 'Smart order', items: EX7.P7 },
    { id: 'I7', ch: 'c8', op: 'ex', skill: 'MATH.NUM.L07.01', name: 'Add and take away negatives', items: EX7.I7 },
    { id: 'I8', ch: 'c8', op: 'ex', skill: 'MATH.NUM.L08.02', name: 'Times and divide negatives', items: EX7.I8 },
    { id: 'V7', ch: 'c8', op: 'ex', skill: 'MATH.ALG.L07.04', name: 'Letters and roots', items: EX7.V7 },
    { id: 'Q7', ch: 'c8', op: 'ex', skill: 'MATH.ALG.L07.06', name: 'Find x', items: EX7.Q7 });
  sky.chapters.push({ id: 'c8', name: 'The Cloud Citadel' });
  /* LEVEL 7 (the Math map's "(level to come)" rows, 2026-12-17, seat 2G2): THE HIGH PEAKS. Same written-out facts as the Cloud Citadel.
     Every answer is worked out here from the card's own numbers and is a whole number above 0 (a beam is a length); facts whose answer
     is negative or a fraction stay in the lesson. */
  var FN = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 7: ['seventh', 'sevenths'], 8: ['eighth', 'eighths'] },
    fw = function (n, d) { return n + ' ' + FN[d][n === 1 ? 0 : 1]; }, fr = function (n, d) { return n + '/' + d; },
    dsay = function (x) { return String(x).replace('.', ' point '); },
    VF = { '1/2': '\u00bd', '1/3': '\u2153', '2/3': '\u2154', '1/4': '\u00bc', '3/4': '\u00be', '2/5': '\u2156' }, mix = function (w, n, d) { return w + VF[n + '/' + d]; };   /* 1\u00bd, never '1 1/2' (it reads as 11/2) */
  EX7.F7 = function () { var o = [];
    [[3, 4, 8], [2, 3, 9], [5, 6, 12], [3, 5, 10], [3, 8, 16], [2, 5, 15], [4, 7, 14], [5, 8, 24]].forEach(function (x) { var n = x[0], d = x[1], k = x[2], r = k / d * n;
      o.push([r, 0, fr(n, d) + ' \u00d7 ' + k + ' = {in}', fw(n, d) + ' times ' + k, fr(n, d) + ' \u00d7 ' + k + ' = ' + fr(n * k, d) + ' = ' + r + '.', k / d]); });
    [[3, 4], [2, 5], [4, 3], [5, 2], [6, 3], [2, 8], [3, 6], [7, 2]].forEach(function (x) { var k = x[0], d = x[1], r = k * d;
      o.push([r, 0, k + ' \u00f7 ' + fr(1, d) + ' = {in}', k + ' divided by ' + fw(1, d), 'Flip ' + fr(1, d) + ', then multiply: ' + k + ' \u00d7 ' + fr(d, 1) + ' = ' + r + '.', k + d]); });
    [[1, 1, 2, 6], [2, 1, 2, 4], [1, 1, 3, 9], [2, 1, 4, 8], [1, 3, 4, 8], [3, 1, 2, 4], [1, 2, 3, 6], [2, 2, 5, 5]].forEach(function (x) { var w = x[0], n = x[1], d = x[2], k = x[3], p = n * k / d, r = w * k + p;
      o.push([r, 0, mix(w, n, d) + ' \u00d7 ' + k + ' = {in}', w + ' and ' + fw(n, d) + ', times ' + k, mix(w, n, d) + ' = ' + fr(w * d + n, d) + '. ' + fr(w * d + n, d) + ' \u00d7 ' + k + ' = ' + fr((w * d + n) * k, d) + ' = ' + r + '.', w * k]); });
    return o; };
  EX7.RA = function () { var o = [];
    [[2.5, 7.5], [1.5, 6.5], [3.5, 8.5], [0.5, 4.5], [4.5, 9.5], [1.25, 5.25]].forEach(function (x) { var a = x[0], b = x[1], r = Math.round(b - a);
      o.push([r, 0, neg(a) + ' + ' + b + ' = {in}', 'negative ' + dsay(a) + ' plus ' + dsay(b), 'Different signs: ' + b + ' ' + M + ' ' + a + ' = ' + r + '. The ' + b + ' is bigger and plus: ' + r + '.', Math.round((a + b) * 100) / 100]); });
    [[3.5, 1.5], [2.25, 0.75], [4.5, 2.5], [1.5, 4.5], [6.5, 0.5], [2.75, 1.25]].forEach(function (x) { var a = x[0], b = x[1], r = Math.round(a + b);
      o.push([r, 0, a + ' ' + M + ' (' + neg(b) + ') = {in}', dsay(a) + ' minus negative ' + dsay(b), 'Taking away ' + neg(b) + ' is adding ' + b + ': ' + a + ' + ' + b + ' = ' + r + '.', Math.round(Math.abs(a - b) * 100) / 100]); });
    [[1, 2, 3], [3, 4, 2], [1, 3, 4], [2, 5, 1], [1, 4, 5], [2, 3, 3]].forEach(function (x) { var n = x[0], d = x[1], w = x[2];
      var v = VF[n + '/' + d]; o.push([w, 0, neg(v) + ' + ' + mix(w, n, d) + ' = {in}', 'negative ' + fw(n, d) + ' plus ' + w + ' and ' + fw(n, d), 'Different signs: ' + mix(w, n, d) + ' ' + M + ' ' + v + ' = ' + w + '. The ' + mix(w, n, d) + ' is bigger and plus: ' + w + '.', w + 1]); });
    [[5, 3, 4], [1, 1, 2], [2, 4, 3], [7, 3, 5], [3, 5, 8], [4, 2, 3]].forEach(function (x) { var a = x[0], b = x[1], d = x[2], r = (a + b) / d;
      o.push([r, 0, fr(a, d) + ' ' + M + ' (' + neg(fr(b, d)) + ') = {in}', fw(a, d) + ' minus negative ' + fw(b, d), 'Taking away ' + neg(fr(b, d)) + ' is adding ' + fr(b, d) + ': ' + fr(a + b, d) + ' = ' + r + '.', a + b]); });
    return o; };
  EX7.RB = function () { var o = [];
    [[1, 2, 8], [1, 3, 9], [3, 4, 8], [2, 5, 10], [1, 4, 12], [3, 2, 4]].forEach(function (x) { var n = x[0], d = x[1], k = x[2], r = n * k / d;
      o.push([r, 0, '(' + neg(fr(n, d)) + ') \u00d7 (' + neg(k) + ') = {in}', 'negative ' + fw(n, d) + ' times negative ' + k, 'Two negatives make a positive: ' + fr(n, d) + ' \u00d7 ' + k + ' = ' + r + '.', n * k]); });
    [[0.5, 12], [0.25, 16], [1.5, 4], [2.5, 4], [0.2, 15], [0.75, 8]].forEach(function (x) { var a = x[0], b = x[1], r = Math.round(a * b);
      o.push([r, 0, '(' + neg(a) + ') \u00d7 (' + neg(b) + ') = {in}', 'negative ' + dsay(a) + ' times negative ' + b, 'Two negatives make a positive: ' + a + ' \u00d7 ' + b + ' = ' + r + '.', r * 10]); });
    [[6, 2], [4, 3], [5, 4], [3, 5], [2, 6], [7, 2]].forEach(function (x) { var k = x[0], d = x[1], r = k * d;
      o.push([r, 0, '(' + neg(k) + ') \u00f7 (' + neg(fr(1, d)) + ') = {in}', 'negative ' + k + ' divided by negative ' + fw(1, d), 'Dividing by ' + fr(1, d) + ' is times ' + d + ': ' + k + ' \u00d7 ' + d + ' = ' + r + '. Two negatives: positive.', k]); });
    [[4.5, 1.5], [7.5, 2.5], [3.6, 1.2], [2.4, 0.6], [5.6, 0.8], [6.3, 0.9]].forEach(function (x) { var a = x[0], b = x[1], r = Math.round(a / b);
      o.push([r, 0, '(' + neg(a) + ') \u00f7 (' + neg(b) + ') = {in}', 'negative ' + dsay(a) + ' divided by negative ' + dsay(b), 'Two negatives make a positive: ' + a + ' \u00f7 ' + b + ' = ' + r + '.', r * 10]); });
    return o; };
  EX7.S8 = function () { var o = [];
    [[3, 4], [2, 7], [5, 3], [4, 6], [6, 2], [7, 5]].forEach(function (x) { var a = x[0], b = x[1], r = a * b;
      o.push([r, 0, a + '(x + ' + b + ') = ' + a + 'x + {in}', a + ' times, x plus ' + b + ', equals ' + a + ' x plus what?', a + ' \u00d7 x = ' + a + 'x and ' + a + ' \u00d7 ' + b + ' = ' + r + ': ' + a + 'x + ' + r + '.', b]); });
    [[4, 5], [7, 3], [6, 8], [2, 9], [5, 5], [3, 12]].forEach(function (x) { var a = x[0], b = x[1], r = a + b;
      o.push([r, 0, a + 'x + ' + b + 'x = {in}x', a + ' x plus ' + b + ' x equals how many x?', 'Like terms: ' + a + ' + ' + b + ' = ' + r + ', so ' + r + 'x.', a * b]); });
    [[6, 2], [5, 4], [3, 7], [9, 2], [4, 4], [8, 5]].forEach(function (x) { var a = x[0], b = x[1], r = a + b;
      o.push([r, 0, a + 'y + 3 + ' + b + 'y = {in}y + 3', a + ' y plus 3 plus ' + b + ' y equals how many y, plus 3?', 'Put the y terms together: ' + a + 'y + ' + b + 'y = ' + r + 'y. The 3 stays.', r + 3]); });
    [[2, 3, 4], [3, 2, 5], [4, 1, 2], [2, 5, 3], [5, 2, 6], [3, 4, 3]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], r = a + c;
      o.push([r, 0, a + '(n + ' + b + ') + ' + c + 'n = {in}n + ' + a * b, a + ' times, n plus ' + b + ', plus ' + c + ' n, equals how many n, plus ' + a * b + '?', a + '(n + ' + b + ') = ' + a + 'n + ' + a * b + '. ' + a + 'n + ' + c + 'n = ' + r + 'n. So ' + r + 'n + ' + a * b + '.', a * c]); });
    return o; };
  EX7.E8 = function () { var o = [];
    [[3, 5, 4], [2, 7, 3], [4, 6, 5], [5, 3, 2], [6, 4, 7], [7, 2, 9]].forEach(function (x) { var a = x[0], r = x[1], b = x[2], c = a * r + b;
      o.push([r, 0, a + 'x + ' + b + ' = ' + c + ', so x = {in}', a + ' x plus ' + b + ' equals ' + c + '. What is x?', 'Take ' + b + ' from both sides: ' + a + 'x = ' + (c - b) + '. Divide by ' + a + ': x = ' + r + '.', c - b]); });
    [[2, 8, 5], [3, 6, 4], [4, 5, 3], [5, 7, 10], [6, 3, 8], [3, 9, 2]].forEach(function (x) { var a = x[0], r = x[1], b = x[2], c = a * r - b;
      o.push([r, 0, a + 'x ' + M + ' ' + b + ' = ' + c + ', so x = {in}', a + ' x minus ' + b + ' equals ' + c + '. What is x?', 'Add ' + b + ' to both sides: ' + a + 'x = ' + (c + b) + '. Divide by ' + a + ': x = ' + r + '.', c + b]); });
    [[3, 5, 2], [4, 3, 1], [2, 9, 4], [5, 4, 3], [6, 2, 5], [3, 7, 6]].forEach(function (x) { var d = x[0], q = x[1], b = x[2], r = d * q;
      o.push([r, 0, 'x \u00f7 ' + d + ' + ' + b + ' = ' + (q + b) + ', so x = {in}', 'x divided by ' + d + ', plus ' + b + ', equals ' + (q + b) + '. What is x?', 'Take ' + b + ' from both sides: x \u00f7 ' + d + ' = ' + q + '. Times both sides by ' + d + ': x = ' + r + '.', q]); });
    [[4, 5, 3], [3, 8, 2], [5, 6, 4], [2, 9, 7], [6, 3, 5], [7, 4, 1]].forEach(function (x) { var a = x[0], r = x[1], b = x[2], c = a * r + b;
      o.push([r, 0, 'A number times ' + a + ', plus ' + b + ', is ' + c + '. The number is {in}.', 'A number times ' + a + ', plus ' + b + ', is ' + c + '. What is the number?', a + 'n + ' + b + ' = ' + c + '. Take ' + b + ': ' + a + 'n = ' + (c - b) + '. Divide by ' + a + ': n = ' + r + '.', c - b]); });
    return o; };
  L.push({ id: 'F7', ch: 'c9', op: 'ex', skill: 'MATH.FRAC.L07.01', name: 'Fractions: times and divide', items: EX7.F7 },
    { id: 'RA', ch: 'c9', op: 'ex', skill: 'MATH.NUM.L08.01', name: 'Below zero: add and take away', items: EX7.RA },
    { id: 'RB', ch: 'c9', op: 'ex', skill: 'MATH.NUM.L08.03', name: 'Below zero: times and divide', items: EX7.RB },
    { id: 'S8', ch: 'c9', op: 'ex', skill: 'MATH.ALG.L08.03', name: 'Simplify', items: EX7.S8 },
    { id: 'E8', ch: 'c9', op: 'ex', skill: 'MATH.ALG.L08.04', name: 'Two-step equations', items: EX7.E8 });
  /* The last five Level 7 rows (2026-12-17, seat 2G2): rational stories, equations with x on both sides and inequalities, ratios and
     proportions, scale drawings, percent. Traditional methods (RULES 18): undo on both sides, unit rate, times the same number, percent as
     a decimal. Every answer is worked from the card's own numbers and is a whole number above 0; the last field is the common slip. */
  EX7.NS = function () { var o = [];
    [[4, 9], [6, 5], [3, 12], [8, 7], [5, 10], [2, 15]].forEach(function (x) { var a = x[0], b = x[1], r = a + b;
      o.push([r, 0, 'Night: ' + neg(a) + '\u00b0. Noon: ' + b + '\u00b0. It went up {in}\u00b0.', 'At night it was negative ' + a + ' degrees. At noon it was ' + b + '. How many degrees did it go up?', b + ' ' + M + ' (' + neg(a) + ') = ' + b + ' + ' + a + ' = ' + r + '.', Math.abs(b - a)]); });
    [[18, 7], [12, 5], [20, 9], [15, 6], [30, 12], [9, 4]].forEach(function (x) { var a = x[0], b = x[1], r = a - b;
      o.push([r, 0, 'A diver at ' + neg(a) + ' m comes up ' + b + ' m. Now ' + M + '{in} m.', 'A diver is ' + a + ' meters below the sea. He comes up ' + b + ' meters. How far below is he now?', neg(a) + ' + ' + b + ' = ' + neg(r) + '. He is ' + r + ' m below.', a + b]); });
    [[3, 11], [2, 9], [5, 12], [1, 8], [4, 10], [6, 13]].forEach(function (x) { var a = x[0], b = x[1], r = b - a;
      o.push([r, 0, 'Sunday: ' + neg(a) + '\u00b0. Monday: ' + neg(b) + '\u00b0. Monday is {in}\u00b0 colder.', 'Sunday was negative ' + a + ' degrees. Monday was negative ' + b + '. How much colder was Monday?', neg(a) + ' ' + M + ' (' + neg(b) + ') = ' + neg(a) + ' + ' + b + ' = ' + r + '.', a + b]); });
    [[5, 3, 4], [2, 4, 3], [6, 2, 5], [1, 3, 3], [4, 5, 2], [3, 2, 6]].forEach(function (x) { var t = x[0], d = x[1], h = x[2], r = d * h - t;
      o.push([r, 0, 'It is ' + t + '\u00b0. It drops ' + d + '\u00b0 an hour for ' + h + ' hours. Now ' + M + '{in}\u00b0.', 'It is ' + t + ' degrees. It drops ' + d + ' degrees an hour for ' + h + ' hours. How far below zero is it now?', d + ' \u00d7 ' + h + ' = ' + d * h + '. ' + t + ' ' + M + ' ' + d * h + ' = ' + neg(r) + '.', d * h]); });
    return o; };
  EX7.IQ = function () { var o = [], X = function (k) { return k === 1 ? 'x' : k + 'x'; }, DV = function (k, r) { return k === 1 ? ' So x = ' + r + '.' : ' Divide by ' + k + ': x = ' + r + '.'; };
    [[4, 5, 2, 3], [6, 4, 1, 2], [3, 7, 3, 5], [5, 6, 4, 1], [2, 9, 5, 6], [7, 3, 1, 4]].forEach(function (x) { var r = x[0], a = x[1], c = x[2], b = x[3], d = (a - c) * r + b;
      o.push([r, 0, a + 'x + ' + b + ' = ' + X(c) + ' + ' + d + ', so x = {in}', a + ' x plus ' + b + ' equals ' + (c === 1 ? '' : c + ' ') + 'x plus ' + d + '. What is x?', 'Take ' + X(c) + ' from both sides: ' + X(a - c) + ' + ' + b + ' = ' + d + '. Take ' + b + ': ' + X(a - c) + ' = ' + (d - b) + '.' + DV(a - c, r), d - b]); });
    [[5, 4, 1, 3], [6, 3, 1, 2], [4, 5, 2, 1], [8, 2, 1, 3], [3, 6, 2, 4], [7, 4, 2, 5]].forEach(function (x) { var r = x[0], a = x[1], c = x[2], b = x[3], d = (a - c) * r - b;
      o.push([r, 0, a + 'x ' + M + ' ' + b + ' = ' + X(c) + ' + ' + d + ', so x = {in}', a + ' x minus ' + b + ' equals ' + (c === 1 ? '' : c + ' ') + 'x plus ' + d + '. What is x?', 'Take ' + X(c) + ' from both sides: ' + X(a - c) + ' ' + M + ' ' + b + ' = ' + d + '. Add ' + b + ': ' + X(a - c) + ' = ' + (d + b) + '.' + DV(a - c, r), d + b]); });
    [[4, 10], [3, 12], [5, 9], [2, 15], [6, 11], [7, 20]].forEach(function (x) { var b = x[0], c = x[1], r = c - b + 1;
      o.push([r, 0, 'x + ' + b + ' > ' + c + '. The smallest whole x is {in}', 'x plus ' + b + ' is more than ' + c + '. What is the smallest whole number x can be?', 'Take ' + b + ' from both sides: x > ' + (c - b) + '. The next whole number is ' + r + '.', c - b]); });
    [[3, 21], [4, 32], [5, 30], [2, 18], [6, 42], [7, 35]].forEach(function (x) { var a = x[0], c = x[1], r = c / a - 1;
      o.push([r, 0, a + 'x < ' + c + '. The biggest whole x is {in}', a + ' x is less than ' + c + '. What is the biggest whole number x can be?', 'Divide both sides by ' + a + ': x < ' + c / a + '. The biggest whole number below ' + c / a + ' is ' + r + '.', c / a]); });
    return o; };
  var BUY = ['challos', 'siddurim', 'candles', 'apples', 'notebooks', 'sefarim'];
  EX7.PR = function () { var o = [];
    [[6, 18], [4, 28], [5, 35], [8, 24], [3, 27], [9, 36]].forEach(function (x, i) { var n = x[0], c = x[1], r = c / n, t = BUY[i];
      o.push([r, 0, n + ' ' + t + ' cost $' + c + '. One costs ${in}', n + ' ' + t + ' cost ' + c + ' dollars. How much does one cost?', 'The unit rate: ' + c + ' \u00f7 ' + n + ' = ' + r + '.', c - n]); });
    [[3, 5, 12], [2, 7, 8], [4, 9, 12], [5, 6, 20], [3, 8, 15], [6, 7, 18]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], k = c / a, r = b * k;
      o.push([r, 0, a + ' : ' + b + ' = ' + c + ' : {in}', a + ' is to ' + b + ' as ' + c + ' is to what?', a + ' \u00d7 ' + k + ' = ' + c + ', so ' + b + ' \u00d7 ' + k + ' = ' + r + '.', b + c - a]); });
    [[2, 3, 12], [3, 4, 16], [5, 2, 8], [4, 5, 15], [2, 7, 21], [3, 5, 20]].forEach(function (x) { var f = x[0], n = x[1], m = x[2], k = m / n, r = f * k;
      o.push([r, 0, f + ' cups of flour make ' + n + ' challos. For ' + m + ' challos: {in} cups', f + ' cups of flour make ' + n + ' challos. How many cups for ' + m + ' challos?', m + ' \u00f7 ' + n + ' = ' + k + ' times as many. ' + f + ' \u00d7 ' + k + ' = ' + r + '.', f + m - n]); });
    [[4, 12, 7], [5, 10, 9], [3, 15, 6], [2, 14, 5], [6, 24, 4], [8, 40, 3]].forEach(function (x) { var a = x[0], y = x[1], b = x[2], k = y / a, r = k * b;
      o.push([r, 0, 'y = kx. x = ' + a + ' gives y = ' + y + '. x = ' + b + ' gives y = {in}', 'y equals k times x. When x is ' + a + ', y is ' + y + '. When x is ' + b + ', what is y?', 'k = ' + y + ' \u00f7 ' + a + ' = ' + k + '. y = ' + k + ' \u00d7 ' + b + ' = ' + r + '.', y + b - a]); });
    return o; };
  EX7.SC = function () { var o = [];
    [[5, 4], [3, 7], [10, 6], [4, 9], [6, 5], [8, 3]].forEach(function (x) { var s = x[0], c = x[1], r = s * c;
      o.push([r, 0, 'Map: 1 cm = ' + s + ' km. ' + c + ' cm = {in} km', 'On the map, 1 centimeter stands for ' + s + ' kilometers. How far is ' + c + ' centimeters?', c + ' \u00d7 ' + s + ' = ' + r + '.', s + c]); });
    [[4, 28], [5, 45], [3, 24], [6, 36], [10, 80], [2, 18]].forEach(function (x) { var s = x[0], m = x[1], r = m / s;
      o.push([r, 0, 'Plan: 1 cm = ' + s + ' m. The wall is ' + m + ' m. On the plan: {in} cm', 'On the plan, 1 centimeter stands for ' + s + ' meters. The wall is ' + m + ' meters long. How long is it on the plan?', m + ' \u00f7 ' + s + ' = ' + r + '.', m - s]); });
    [[3, 5, 12], [2, 7, 6], [4, 6, 12], [5, 8, 15], [3, 4, 9], [6, 9, 12]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], k = c / a, r = b * k;
      o.push([r, 0, 'Similar shapes. Small sides ' + a + ' and ' + b + '. Big sides ' + c + ' and {in}', 'Two similar shapes. The small one has sides ' + a + ' and ' + b + '. The big one has ' + c + ' where the small has ' + a + '. What matches ' + b + '?', c + ' \u00f7 ' + a + ' = ' + k + '. ' + b + ' \u00d7 ' + k + ' = ' + r + '.', b + c - a]); });
    [[5, 40], [3, 27], [4, 36], [6, 42], [2, 22], [7, 56]].forEach(function (x) { var m = x[0], t = x[1], r = t / m;
      o.push([r, 0, 'A model shul is ' + m + ' cm tall. The real one is ' + t + ' m. Scale: 1 cm = {in} m', 'A model shul is ' + m + ' centimeters tall. The real shul is ' + t + ' meters. One centimeter stands for how many meters?', t + ' \u00f7 ' + m + ' = ' + r + '.', t - m]); });
    return o; };
  EX7.PC = function () { var o = [];
    [[25, 40], [10, 70], [50, 36], [20, 45], [75, 8], [30, 50]].forEach(function (x) { var p = x[0], n = x[1], r = p * n / 100;
      o.push([r, 0, p + '% of ' + n + ' = {in}', p + ' percent of ' + n, p + '% = ' + p / 100 + '. ' + p / 100 + ' \u00d7 ' + n + ' = ' + r + '.', n - p]); });
    [[20, 6], [25, 9], [10, 8], [50, 13], [5, 3], [4, 2]].forEach(function (x) { var p = x[0], a = x[1], k = 100 / p, r = a * k;
      o.push([r, 0, p + '% of a number is ' + a + '. The number is {in}', p + ' percent of a number is ' + a + '. What is the number?', p + '% is 1 out of every ' + k + '. ' + a + ' \u00d7 ' + k + ' = ' + r + '.', a + p]); });
    [[9, 36], [7, 35], [3, 30], [18, 24], [8, 16], [4, 80]].forEach(function (x) { var a = x[0], b = x[1], r = a * 100 / b;
      o.push([r, 0, a + ' out of ' + b + ' is {in}%', a + ' out of ' + b + ' is what percent?', a + ' \u00f7 ' + b + ' = ' + a / b + ' = ' + r + '%.', b - a]); });
    [[40, 50], [20, 25], [50, 60], [80, 60], [10, 13], [60, 45]].forEach(function (x) { var a = x[0], b = x[1], c = Math.abs(b - a), r = c * 100 / a, up = b > a;
      o.push([r, 0, 'A sefer went from $' + a + ' to $' + b + '. It went ' + (up ? 'up' : 'down') + ' {in}%', 'A sefer cost ' + a + ' dollars. Now it costs ' + b + '. By what percent did it go ' + (up ? 'up' : 'down') + '?', 'The change: ' + c + '. ' + c + ' \u00f7 ' + a + ' = ' + c / a + ' = ' + r + '%.', c]); });
    return o; };
  L.push({ id: 'NS', ch: 'c9', op: 'ex', skill: 'MATH.NUM.L08.05', name: 'Below zero stories', items: EX7.NS },
    { id: 'IQ', ch: 'c9', op: 'ex', skill: 'MATH.ALG.L08.05', name: 'x on both sides', items: EX7.IQ },
    { id: 'PR', ch: 'c9', op: 'ex', skill: 'MATH.ALG.L08.01', name: 'Ratios and rates', items: EX7.PR },
    { id: 'SC', ch: 'c9', op: 'ex', skill: 'MATH.GEO.L08.01', name: 'Scale drawings', items: EX7.SC },
    { id: 'PC', ch: 'c9', op: 'ex', skill: 'MATH.ALG.L08.02', name: 'Percent', items: EX7.PC });
  sky.chapters.push({ id: 'c9', name: 'The High Peaks' });
  /* Chapter c10, Level 8 (2026-12-18, seat 2G2, session_01T4M7XmBPAWixA958vhZtTx): the six Level 8 lessons of seat 2L2 that passed review
     (fn9, slope9, line9 in MATH-L8-A; solve9, sys9, exp9 in MATH-L8-B). Each card is said and worked the way its lesson teaches it:
     fn9 times first, then add; slope9 rise over run; line9 b = y - m x; solve9 share first; sys9 set equal, swap in, add them;
     exp9 times adds powers, divide takes them away, a power of a power multiplies, count the jumps. Every answer is a whole number
     above 0, worked from the card's own numbers; the last field is the common slip (the friend's wrong beam). */
  var SUP = function (n) { return String(n).split('').map(function (c) { return '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[+c]; }).join(''); };
  var CX = function (k) { return k === 1 ? 'x' : k + 'x'; };
  var ORD = function (n) { return n === 1 ? '1st' : n === 2 ? '2nd' : n === 3 ? '3rd' : n + 'th'; };
  EX7.FN = function () { var o = [];
    [[2, 3, 5], [3, 1, 4], [4, 5, 3], [5, 2, 6], [3, 7, 2], [6, 1, 4]].forEach(function (x) { var a = x[0], b = x[1], v = x[2], r = a * v + b;
      o.push([r, 0, 'y = ' + a + 'x + ' + b + '. When x = ' + v + ', y = {in}', 'y equals ' + a + ' x plus ' + b + '. When x is ' + v + ', what is y?', a + ' \u00d7 ' + v + ' = ' + a * v + '. Then + ' + b + ': y = ' + r + '.', (v + b) * a]); });
    [[2, 5, 4], [3, 2, 6], [4, 1, 5], [5, 3, 3], [2, 9, 7], [6, 4, 2]].forEach(function (x) { var a = x[0], b = x[1], r = x[2], y = a * r + b;
      o.push([r, 0, 'y = ' + a + 'x + ' + b + '. y is ' + y + ' when x = {in}', 'y equals ' + a + ' x plus ' + b + '. y is ' + y + '. What is x?', a + 'x + ' + b + ' = ' + y + '. Take ' + b + ': ' + a + 'x = ' + (y - b) + '. Divide by ' + a + ': x = ' + r + '.', y - b]); });
    [[3, 4], [5, 6], [2, 7], [10, 5], [4, 9], [1, 8]].forEach(function (x) { var a = x[0], d = x[1], r = a + 4 * d, L = [a, a + d, a + 2 * d, a + 3 * d];
      o.push([r, 0, L.join(', ') + ', {in}', 'What comes next? ' + L.join(', ') + '.', 'It goes up ' + d + ' each time: ' + L[3] + ' + ' + d + ' = ' + r + '.', a + 5 * d]); });
    [[5, 3, 20], [2, 4, 10], [7, 2, 15], [1, 5, 12], [4, 6, 8], [3, 3, 30]].forEach(function (x) { var a = x[0], d = x[1], n = x[2], r = a + (n - 1) * d;
      o.push([r, 0, 'Jar 1 has ' + a + ' coins. Each jar has ' + d + ' more. Jar ' + n + ' has {in}', 'Jar 1 has ' + a + ' coins. Each jar has ' + d + ' more than the one before. How many coins in jar ' + n + '?', 'Jar ' + n + ' is ' + (n - 1) + ' steps after jar 1: ' + a + ' + ' + (n - 1) + ' \u00d7 ' + d + ' = ' + r + '.', a + n * d]); });
    return o; };
  EX7.SL = function () { var o = [];
    [[2, 3, 6, 11], [1, 2, 4, 14], [0, 5, 3, 11], [3, 1, 5, 9], [1, 4, 6, 19], [2, 7, 4, 17]].forEach(function (x) { var rise = x[3] - x[1], run = x[2] - x[0], r = rise / run;
      o.push([r, 0, '(' + x[0] + ', ' + x[1] + ') and (' + x[2] + ', ' + x[3] + '). The slope is {in}', 'The points ' + x[0] + ', ' + x[1] + ' and ' + x[2] + ', ' + x[3] + '. What is the slope?', 'Rise: ' + x[3] + ' ' + M + ' ' + x[1] + ' = ' + rise + '. Run: ' + x[2] + ' ' + M + ' ' + x[0] + ' = ' + run + '. ' + rise + ' \u00f7 ' + run + ' = ' + r + '.', rise]); });
    [[3, 4], [2, 5], [5, 1], [4, 2], [6, 3], [7, 0]].forEach(function (x) { var m = x[0], b = x[1], ys = [b, b + m, b + 2 * m, b + 3 * m];
      o.push([m, 0, 'x: 0, 1, 2, 3. y: ' + ys.join(', ') + '. The slope is {in}', 'x is 0, 1, 2, 3. y is ' + ys.join(', ') + '. What is the slope?', 'Each step: ' + ys[1] + ' ' + M + ' ' + ys[0] + ' = ' + m + '. That is the slope.', b]); });
    [[2, 3, 5, 10], [1, 4, 3, 6], [3, 2, 6, 20], [4, 5, 2, 9], [2, 2, 7, 15], [5, 3, 4, 12]].forEach(function (x) { var t1 = x[0], dt = x[1], r = x[2], v1 = x[3], v2 = v1 + r * dt;
      o.push([r, 0, 'A tank: ' + v1 + ' L at ' + t1 + ' min, ' + v2 + ' L at ' + (t1 + dt) + ' min. Liters a minute: {in}', 'At ' + t1 + ' minutes the tank holds ' + v1 + ' liters. At ' + (t1 + dt) + ' minutes it holds ' + v2 + '. How many liters each minute?', '(' + v2 + ' ' + M + ' ' + v1 + ') \u00f7 (' + (t1 + dt) + ' ' + M + ' ' + t1 + ') = ' + r * dt + ' \u00f7 ' + dt + ' = ' + r + ' liters a minute.', r * dt]); });
    [[600, 200], [150, 50], [400, 100], [90, 30], [500, 100], [240, 40]].forEach(function (x) { var up = x[0], ac = x[1], r = up / ac;
      o.push([r, 0, 'A path: up ' + up + ' m, across ' + ac + ' m. The slope is {in}', 'A mountain path goes up ' + up + ' meters over ' + ac + ' meters across. What is the slope?', 'Up \u00f7 across: ' + up + ' \u00f7 ' + ac + ' = ' + r + '.', up - ac]); });
    return o; };
  EX7.LN = function () { var o = [];
    [[3, 5], [2, 7], [4, 1], [5, 8], [6, 2], [7, 4]].forEach(function (x) { var m = x[0], b = x[1];
      o.push([m, 0, 'y = ' + m + 'x + ' + b + '. The slope m is {in}', 'y equals ' + m + ' x plus ' + b + '. What is the slope?', 'The number with x is the slope: ' + m + '.', b]); });
    [[2, 6], [3, 4], [5, 9], [4, 7], [6, 3], [8, 5]].forEach(function (x) { var m = x[0], b = x[1];
      o.push([b, 0, 'y = ' + m + 'x + ' + b + '. It crosses the y-axis at y = {in}', 'y equals ' + m + ' x plus ' + b + '. Where does it cross the y-axis?', 'b is where it crosses: at x = 0, y = ' + b + '.', m]); });
    [[2, 3, 5], [3, 2, 4], [4, 2, 6], [5, 2, 3], [2, 5, 1], [3, 4, 7]].forEach(function (x) { var m = x[0], v = x[1], b = x[2], y = m * v + b;
      o.push([b, 0, 'Slope ' + m + ', through (' + v + ', ' + y + '). y = ' + m + 'x + {in}', 'The slope is ' + m + '. The line goes through ' + v + ', ' + y + '. Find b in y equals ' + m + ' x plus b.', 'b = ' + y + ' ' + M + ' ' + m + ' \u00d7 ' + v + ' = ' + y + ' ' + M + ' ' + m * v + ' = ' + b + '.', y - m]); });
    [[3, 2, 9], [4, 3, 6], [5, 2, 8], [2, 4, 7], [6, 3, 5], [1, 5, 4]].forEach(function (x) { var b = x[0], m = x[1], n = x[2], r = m * n + b;
      o.push([r, 0, 'A ride: $' + b + ' to start, $' + m + ' a mile. ' + n + ' miles cost ${in}', 'A ride costs ' + b + ' dollars to start and ' + m + ' dollars a mile. How much for ' + n + ' miles?', m + ' \u00d7 ' + n + ' = ' + m * n + ' for the miles. + $' + b + ' to start = $' + r + '.', m * n]); });
    return o; };
  EX7.MS = function () { var o = [];
    [[3, 2, 4, 5], [4, 3, 1, 6], [2, 5, 6, 3], [5, 1, 3, 4], [6, 2, 8, 2], [3, 4, 5, 7]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], r = x[3], y = (a + b) * r + c;
      o.push([r, 0, CX(a) + ' + ' + CX(b) + ' + ' + c + ' = ' + y + ', so x = {in}', a + ' x plus ' + (b === 1 ? '' : b + ' ') + 'x plus ' + c + ' equals ' + y + '. What is x?', 'Like terms: ' + CX(a) + ' + ' + CX(b) + ' = ' + (a + b) + 'x. Take ' + c + ': ' + (a + b) + 'x = ' + (y - c) + '. Divide by ' + (a + b) + ': x = ' + r + '.', y - c]); });
    [[4, 2, 7], [3, 5, 4], [5, 1, 6], [2, 6, 8], [6, 3, 2], [3, 4, 9]].forEach(function (x) { var a = x[0], b = x[1], r = x[2], y = a * (r + b);
      o.push([r, 0, a + '(x + ' + b + ') = ' + y + ', so x = {in}', a + ' times, x plus ' + b + ', equals ' + y + '. What is x?', 'Share first: ' + a + 'x + ' + a * b + ' = ' + y + '. Take ' + a * b + ': ' + a + 'x = ' + (y - a * b) + '. Divide by ' + a + ': x = ' + r + '.', r + b]); });
    [[3, 2, 7], [2, 5, 9], [4, 3, 8], [5, 1, 4], [6, 4, 6], [2, 7, 10]].forEach(function (x) { var a = x[0], b = x[1], r = x[2], y = a * (r - b);
      o.push([r, 0, a + '(x ' + M + ' ' + b + ') = ' + y + ', so x = {in}', a + ' times, x minus ' + b + ', equals ' + y + '. What is x?', 'Share first: ' + a + 'x ' + M + ' ' + a * b + ' = ' + y + '. Add ' + a * b + ': ' + a + 'x = ' + (y + a * b) + '. Divide by ' + a + ': x = ' + r + '.', r - b]); });
    [[2, 3, 5], [3, 1, 4], [4, 2, 3], [2, 5, 6], [5, 1, 2], [3, 4, 7]].forEach(function (x) { var a = x[0], b = x[1], r = x[2], y = a * (r + b) + r;
      o.push([r, 0, a + '(x + ' + b + ') + x = ' + y + ', so x = {in}', a + ' times, x plus ' + b + ', plus x, equals ' + y + '. What is x?', 'Share first: ' + a + 'x + ' + a * b + ' + x = ' + (a + 1) + 'x + ' + a * b + '. Take ' + a * b + ': ' + (a + 1) + 'x = ' + (y - a * b) + '. Divide by ' + (a + 1) + ': x = ' + r + '.', y - a * b]); });
    return o; };
  EX7.SY = function () { var o = [];
    [[3, 2, 4], [2, 1, 5], [4, 3, 3], [5, 4, 2], [3, 5, 6], [2, 3, 9]].forEach(function (x) { var a = x[0], b = x[1], r = x[2], c = (a - 1) * r - b;
      o.push([r, 0, 'y = ' + a + 'x ' + M + ' ' + b + ' and y = x + ' + c + '. They meet at x = {in}', 'y equals ' + a + ' x minus ' + b + ', and y equals x plus ' + c + '. At what x do they meet?', 'Set them equal: ' + a + 'x ' + M + ' ' + b + ' = x + ' + c + '. Take x: ' + CX(a - 1) + ' ' + M + ' ' + b + ' = ' + c + '. Add ' + b + ': ' + CX(a - 1) + ' = ' + (c + b) + (a - 1 === 1 ? '' : '. x = ' + r) + '.', r + c]); });
    [[2, 1, 4], [3, 2, 3], [4, 1, 2], [2, 5, 6], [5, 2, 1], [3, 4, 5]].forEach(function (x) { var a = x[0], b = x[1], v = x[2], c = (a - 1) * v + b, r = v + c;
      o.push([r, 0, 'y = ' + a + 'x + ' + b + ' and y = x + ' + c + '. Where they meet, y = {in}', 'y equals ' + a + ' x plus ' + b + ', and y equals x plus ' + c + '. Where they meet, what is y?', 'Set them equal: ' + a + 'x + ' + b + ' = x + ' + c + '. Take x and ' + b + ': ' + CX(a - 1) + ' = ' + (c - b) + (a - 1 === 1 ? '' : ', x = ' + v) + '. Then y = ' + v + ' + ' + c + ' = ' + r + '.', v]); });
    [[2, 5], [3, 4], [4, 3], [2, 7], [5, 2], [3, 6]].forEach(function (x) { var k = x[0], r = x[1], s = (1 + k) * r;
      o.push([r, 0, 'y = ' + k + 'x and x + y = ' + s + '. x = {in}', 'y equals ' + k + ' x, and x plus y equals ' + s + '. What is x?', 'Swap in ' + k + 'x for y: x + ' + k + 'x = ' + s + '. ' + (1 + k) + 'x = ' + s + '. x = ' + r + '.', k * r]); });
    [[8, 4], [7, 2], [9, 5], [10, 3], [6, 1], [11, 6]].forEach(function (x) { var r = x[0], y = x[1], s = r + y, d = r - y;
      o.push([r, 0, 'x + y = ' + s + ' and x ' + M + ' y = ' + d + '. x = {in}', 'x plus y equals ' + s + ', and x minus y equals ' + d + '. What is x?', 'Add them: the y\'s cancel. 2x = ' + (s + d) + '. x = ' + r + '.', s + d]); });
    return o; };
  EX7.XP = function () { var o = [];
    [[2, 3, 4], [5, 2, 4], [10, 4, 3], [3, 5, 2], [7, 1, 6], [10, 2, 6]].forEach(function (x) { var b = x[0], m = x[1], n = x[2], r = m + n;
      o.push([r, 0, b + SUP(m) + ' \u00d7 ' + b + SUP(n) + ' = ' + b + '\u207f. n = {in}', b + ' to the ' + ORD(m) + ' times ' + b + ' to the ' + ORD(n) + ' is ' + b + ' to the n. What is n?', 'Times adds the powers: ' + m + ' + ' + n + ' = ' + r + '. So ' + b + SUP(r) + '.', m * n]); });
    [[10, 8, 3], [2, 9, 4], [3, 7, 2], [10, 6, 1], [5, 5, 3], [7, 10, 4]].forEach(function (x) { var b = x[0], m = x[1], n = x[2], r = m - n;
      o.push([r, 0, b + SUP(m) + ' \u00f7 ' + b + SUP(n) + ' = ' + b + '\u207f. n = {in}', b + ' to the ' + ORD(m) + ' divided by ' + b + ' to the ' + ORD(n) + ' is ' + b + ' to the n. What is n?', 'Divide takes away the powers: ' + m + ' ' + M + ' ' + n + ' = ' + r + '. So ' + b + SUP(r) + '.', m + n]); });
    [[10, 2, 4], [2, 3, 3], [5, 2, 5], [3, 4, 2], [10, 3, 3], [7, 2, 6]].forEach(function (x) { var b = x[0], m = x[1], n = x[2], r = m * n;
      o.push([r, 0, '(' + b + SUP(m) + ')' + SUP(n) + ' = ' + b + '\u207f. n = {in}', b + ' to the ' + ORD(m) + ', all to the ' + ORD(n) + ', is ' + b + ' to the n. What is n?', 'A power of a power multiplies: ' + m + ' \u00d7 ' + n + ' = ' + r + '. So ' + b + SUP(r) + '.', m + n]); });
    [['384,000', '3.84', 5], ['52,000', '5.2', 4], ['7,000,000', '7', 6], ['1,500', '1.5', 3], ['26,000,000', '2.6', 7], ['900,000', '9', 5]].forEach(function (x) { var r = x[2];
      o.push([r, 0, x[0] + ' = ' + x[1] + ' \u00d7 10\u207f. n = {in}', x[0] + ' is ' + x[1] + ' times 10 to the n. What is n?', 'The point jumps ' + r + ' places to sit after the first digit: ' + x[0] + ' = ' + x[1] + ' \u00d7 10' + SUP(r) + '.', r + 1]); });
    return o; };
  L.push({ id: 'FN', ch: 'c10', op: 'ex', skill: 'MATH.FUNC.L09.01', name: 'Function rules', items: EX7.FN },
    { id: 'SL', ch: 'c10', op: 'ex', skill: 'MATH.ALG.L09.01', name: 'Slope', items: EX7.SL },
    { id: 'LN', ch: 'c10', op: 'ex', skill: 'MATH.FUNC.L09.02', name: 'y = mx + b', items: EX7.LN },
    { id: 'MS', ch: 'c10', op: 'ex', skill: 'MATH.ALG.L09.03', name: 'Multi-step equations', items: EX7.MS },
    { id: 'SY', ch: 'c10', op: 'ex', skill: 'MATH.ALG.L09.04', name: 'Two lines meet', items: EX7.SY },
    { id: 'XP', ch: 'c10', op: 'ex', skill: 'MATH.ALG.L09.02', name: 'Powers and 10\u207f', items: EX7.XP });
  sky.chapters.push({ id: 'c10', name: 'The Star Bridge' });
  /* Chapter c11, Level 8 (2026-12-18, seat 2G2, session_01T4M7XmBPAWixA958vhZtTx): the three Level 8 lessons of MATH-L8-C (passed review):
     nonlin9 (linear or not), root9 (square and cube roots), real9 (rational or irrational). Whole answers above 0; every slip is the lesson's own mistake. */
  EX7.NL = function () { var o = [];
    [2, 3, 4, 5, 6, 7].forEach(function (k) { var y = [k, 2 * k, 4 * k, 8 * k], r = 16 * k;
      o.push([r, 0, 'y: ' + y.join(', ') + '. Next y = {in}', 'y is ' + y.join(', ') + '. What comes next?', 'The steps change: ' + k + ', ' + 2 * k + ', ' + 4 * k + '. It doubles: ' + 8 * k + ' \u00d7 2 = ' + r + '. Not linear.', 12 * k]); });
    [0, 1, 2, 3, 4, 5].forEach(function (c) { var y = [1 + c, 4 + c, 9 + c, 16 + c], r = 25 + c;
      o.push([r, 0, 'y: ' + y.join(', ') + '. Next y = {in}', 'y is ' + y.join(', ') + '. What comes next?', 'The steps grow: 3, 5, 7. The next step is 9: ' + y[3] + ' + 9 = ' + r + '. Not linear.', y[3] + 7]); });
    [[3, 2], [4, 1], [5, 3], [6, 2], [7, 4], [8, 1]].forEach(function (x) { var v = x[0], b = x[1], r = v * v + b;
      o.push([r, 0, 'y = x' + SUP(2) + ' + ' + b + '. When x = ' + v + ', y = {in}', 'y equals x squared plus ' + b + '. When x is ' + v + ', what is y?', 'x' + SUP(2) + ' is x \u00d7 x: ' + v + ' \u00d7 ' + v + ' = ' + v * v + '. Then + ' + b + ': y = ' + r + '.', 2 * v + b]); });
    [[6, 0], [9, 1], [7, 0], [12, 1], [8, 0], [11, 1]].forEach(function (x) { var d = x[0], f = x[1], r = f ? 4 * d : d * d;
      o.push([r, 0, 'A square floor, side ' + d + '. ' + (f ? 'Fence: 4 \u00d7 side' : 'Tiles: side \u00d7 side') + ' = {in}', 'A square floor has side ' + d + '. ' + (f ? 'How long is the fence, 4 times the side?' : 'How many tiles, side times side?'), (f ? '4 \u00d7 ' + d + ' = ' + r + '. Each side more adds 4: linear.' : d + ' \u00d7 ' + d + ' = ' + r + '. The steps grow: not linear.'), f ? d * d : 4 * d]); });
    return o; };
  /* NL, SKY-L8-C note (1L3): a card where he decides linear or not himself: the next STEP of the row (the same step: linear; a doubling step: not).
     The slip is the lesson's own oops: for a linear row the next y in place of the step; for a doubling row the same step again (taken as linear). */
  var nl0 = EX7.NL; EX7.NL = function () { var o = nl0();
    [[5, 3], [2, 6], [4, 9]].forEach(function (x) { var y = [0, 1, 2, 3].map(function (j) { return x[0] + j * x[1]; });
      o.push([x[1], 0, 'y: ' + y.join(', ') + '. Next step = {in}', 'y is ' + y.join(', ') + '. What is the next step?', 'Steps ' + x[1] + ', ' + x[1] + ', ' + x[1] + ': the same each time. Linear: ' + x[1] + '.', y[3] + x[1]]); });
    [[3, 1], [5, 2], [4, 3]].forEach(function (x) { var k = x[0], y = [1, 2, 4, 8].map(function (m) { return x[1] + m * k; });
      o.push([8 * k, 0, 'y: ' + y.join(', ') + '. Next step = {in}', 'y is ' + y.join(', ') + '. What is the next step?', 'Steps ' + k + ', ' + 2 * k + ', ' + 4 * k + ': they double. Not linear: ' + 8 * k + '.', 4 * k]); });
    return o; };
  EX7.RT = function () { var o = [];
    [11, 12, 13, 14, 15, 20].forEach(function (k) { var n = k * k;
      o.push([k, 0, '\u221a' + n + ' = {in}', 'What is the square root of ' + n + '?', 'What times itself makes ' + n + '? ' + k + ' \u00d7 ' + k + ' = ' + n + '. So \u221a' + n + ' = ' + k + '.', n / 2 === Math.round(n / 2) ? n / 2 : 2 * k]); });
    [2, 3, 4, 5, 6, 7].forEach(function (k) { var c = k * k * k;
      o.push([k, 0, '\u221b' + c + ' = {in}', 'What is the cube root of ' + c + '?', 'What three times makes ' + c + '? ' + k + ' \u00d7 ' + k + ' \u00d7 ' + k + ' = ' + c + '. So \u221b' + c + ' = ' + k + '.', k * k]); });
    [8, 10, 12, 14, 16, 30].forEach(function (k) { var a = k * k;
      o.push([k, 0, 'A square board, area ' + a + ' square inches. A side = {in}', 'A square board has area ' + a + ' square inches. How long is a side?', 'Side \u00d7 side = ' + a + '. \u221a' + a + ' = ' + k + ' inches.', a / 4]); });
    [3, 4, 5, 6, 8, 10].forEach(function (k) { var c = k * k * k;
      o.push([k, 0, c + ' small cubes make one big cube. Cubes on an edge = {in}', c + ' small cubes make one big cube. How many along one edge?', k + ' \u00d7 ' + k + ' \u00d7 ' + k + ' = ' + c + '. \u221b' + c + ' = ' + k + ' on an edge.', k * k]); });
    return o; };
  EX7.RL = function () { var o = [];
    [['0.75', 4, 3, 75], ['0.4', 5, 2, 4], ['0.6', 5, 3, 6], ['0.8', 5, 4, 8], ['0.375', 8, 3, 375], ['2.5', 2, 5, 25]].forEach(function (x) { var r = x[2];
      o.push([r, 0, x[0] + ' = {in}/' + x[1], x[0] + ' is what over ' + x[1] + '?', 'Times by ' + x[1] + ': ' + x[0] + ' \u00d7 ' + x[1] + ' = ' + r + '. So ' + x[0] + ' = ' + r + '/' + x[1] + '.', x[3]]); });
    [['0.5', 2, 5], ['0.2', 5, 2], ['0.25', 4, 25], ['0.125', 8, 125], ['0.1', 10, 1], ['0.05', 20, 5]].forEach(function (x) { var r = x[1];
      o.push([r, 0, x[0] + ' = 1/{in}', x[0] + ' is 1 over what?', '1 \u00f7 ' + r + ' = ' + x[0] + '. So ' + x[0] + ' = 1/' + r + '.', x[2]]); });
    [[['\u221a2', '9', '\u03c0', '3/4'], 2, 'root 2, 9, pi, 3 over 4'], [['\u221a16', '\u221a6', '\u221a10', '2\u03c0'], 3, 'root 16, root 6, root 10, 2 pi'], [['\u03c0', '\u221a25', '0.333...', '\u221a7'], 2, 'pi, root 25, 0.333 and so on, root 7'],
     [['\u221a3', '\u221a49', '\u221a36', '1/2'], 1, 'root 3, root 49, root 36, 1 over 2'], [['\u221a8', '12/4', '0.25', '\u221a81'], 1, 'root 8, 12 over 4, 0.25, root 81'], [['0.666...', '\u03c0', '\u221a11', '\u221a15'], 3, '0.666 and so on, pi, root 11, root 15']].forEach(function (x) { var r = x[1];
      var irr = x[0].filter(function (t) { return /\u03c0/.test(t) || (/^\u221a/.test(t) && Math.sqrt(+t.slice(1)) % 1 !== 0); });
      o.push([r, 0, x[0].join(', ') + '. Irrational count = {in}', x[2] + '. How many are irrational?', 'Irrational: ' + irr.join(', ') + (r === 1 ? '. It never ends and never repeats.' : '. They never end and never repeat.') + ' The others can be fractions. That is ' + r + '.', r + 1]); });
    [[49, 50], [64, 63], [36, 35], [81, 80], [100, 99], [25, 24]].forEach(function (x, i) { var q = x[0], n = x[1], k = Math.sqrt(q), t = [['\u221a' + q, 'root ' + q], ['\u221a' + n, 'root ' + n], ['\u03c0', 'pi']];
      t = [t.slice(0), [t[1], t[0], t[2]], [t[1], t[2], t[0]]][i % 3];
      o.push([q, 0, 'Of ' + t.map(function (z) { return z[0]; }).join(', ') + ', the rational one = \u221a{in}', t.map(function (z) { return z[1]; }).join(', ') + '. Which one is rational? Root of what?', q + ' = ' + k + ' \u00d7 ' + k + ', so \u221a' + q + ' = ' + k + ': rational. ' + n + ' is not a perfect square, so \u221a' + n + ' is irrational.', n]); });
    return o; };
  L.push({ id: 'NL', ch: 'c11', op: 'ex', skill: 'g8-math/nonlin9', name: 'Linear or not', items: EX7.NL },
    { id: 'RT', ch: 'c11', op: 'ex', skill: 'MATH.NUM.L09.02', name: 'Square and cube roots', items: EX7.RT },
    { id: 'RL', ch: 'c11', op: 'ex', skill: 'MATH.NUM.L09.01', name: 'Rational or not', items: EX7.RL });
  sky.chapters.push({ id: 'c11', name: 'The Root Bridge' });
  /* Level 4 lessons in chapter c7 and Level 7 lessons in chapter c9 (2026-12-18, seat 2G2, session_01RHWB46RnGNXYvwJrpxpehW): passed lessons that had
     "(game to find)": g4-math area5, unit5, plot5, neg5, ang5 (c7, after FP) and g7-math circ8, geo8 (c9, after PC). Each card is worked by the lesson's
     own method (its header and its why lines); answers are whole numbers 1 to 900; the slip (the friend's wrong beam) is the lesson's own mistake. */
  var PI = function (x) { return String(Math.round(x * 314) / 100); };
  EX7.AR = function () { var o = [];
    [[7, 3], [8, 5], [9, 4], [10, 3], [12, 5], [11, 6]].forEach(function (x) { var l = x[0], w = x[1], A = l * w;
      o.push([A, 0, 'Rug ' + l + ' ft by ' + w + ' ft. Area = {in} sq ft', 'A rug is ' + l + ' feet by ' + w + ' feet. How many square feet does it cover?', 'Covering is area: ' + l + ' \u00d7 ' + w + ' = ' + A + ' square feet.', 2 * (l + w)]); });
    [[9, 2], [7, 5], [12, 4], [8, 3], [15, 6], [10, 7]].forEach(function (x) { var l = x[0], w = x[1], P = 2 * (l + w);
      o.push([P, 0, 'Fence around ' + l + ' ft by ' + w + ' ft. Perimeter = {in} ft', 'A fence goes around a patio ' + l + ' feet by ' + w + ' feet. How many feet of fence?', 'Every side: ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = ' + P + ' feet.', l + w]); });
    [[6, 4], [9, 3], [8, 7], [12, 3], [7, 6], [11, 4]].forEach(function (x) { var l = x[0], w = x[1], A = l * w;
      o.push([l, 0, 'Area ' + A + ' sq ft. Side ' + w + ' ft. Other side = {in} ft', 'The area is ' + A + ' square feet. One side is ' + w + ' feet. How long is the other side?', '? \u00d7 ' + w + ' = ' + A + '. ' + A + ' \u00f7 ' + w + ' = ' + l + '.', A - w]); });
    [[9, 4], [8, 3], [12, 5], [10, 6], [14, 3], [7, 2]].forEach(function (x) { var l = x[0], w = x[1], P = 2 * (l + w);
      o.push([l, 0, 'Perimeter ' + P + ' ft. Side ' + w + ' ft. Other side = {in} ft', 'The perimeter is ' + P + ' feet. One side is ' + w + ' feet. How long is the other side?', 'Two widths: ' + 2 * w + '. ' + P + ' \u2212 ' + 2 * w + ' = ' + 2 * l + ' for two lengths. Half: ' + l + '.', 2 * l]); });
    return o; };
  /* AA (seat L23-G3 2026-12-22): area only, the game half of g3-math/meas3a (rows times mats; a missing side by dividing). Perimeter comes in per3 (AR). */
  EX7.AA = function () { return EX7.AR().filter(function (x) { return /^(Rug |Area \d)/.test(x[2]); }); };
  var UNW = { ft: ['foot', 'feet'], 'in': ['inch', 'inches'], yd: ['yard', 'yards'], lb: ['pound', 'pounds'], oz: ['ounce', 'ounces'], hr: ['hour', 'hours'], min: ['minute', 'minutes'], sec: ['second', 'seconds'], m: ['meter', 'meters'], cm: ['centimeter', 'centimeters'] };
  var uw = function (u, n) { return UNW[u][n === 1 ? 0 : 1]; };
  EX7.UN = function () { var o = [];
    [[4, 'ft', 'in', 12], [7, 'yd', 'ft', 3], [3, 'lb', 'oz', 16], [5, 'hr', 'min', 60], [8, 'min', 'sec', 60], [6, 'm', 'cm', 100],
     [9, 'ft', 'in', 12], [12, 'yd', 'ft', 3], [5, 'lb', 'oz', 16], [3, 'hr', 'min', 60], [4, 'min', 'sec', 60], [7, 'm', 'cm', 100]].forEach(function (x) { var a = x[0], n = a * x[3];
      o.push([n, 0, a + ' ' + x[1] + ' = {in} ' + x[2], 'How many ' + uw(x[2], 2) + ' are in ' + a + ' ' + uw(x[1], a) + '?', '1 ' + x[1] + ' = ' + x[3] + ' ' + x[2] + '. ' + a + ' \u00d7 ' + x[3] + ' = ' + n + '.', a + x[3]]); });
    [[2, 5, 'ft', 'in', 12], [3, 7, 'ft', 'in', 12], [5, 4, 'lb', 'oz', 16], [1, 25, 'hr', 'min', 60], [2, 15, 'min', 'sec', 60], [4, 2, 'yd', 'ft', 3]].forEach(function (x) { var a = x[0], b = x[1], n = a * x[4] + b;
      o.push([n, 0, a + ' ' + x[2] + ' ' + b + ' ' + x[3] + ' = {in} ' + x[3], a + ' ' + uw(x[2], a) + ' and ' + b + ' ' + uw(x[3], b) + '. How many ' + uw(x[3], 2) + ' in all?', a + ' \u00d7 ' + x[4] + ' = ' + a * x[4] + '. Then add ' + b + ': ' + a * x[4] + ' + ' + b + ' = ' + n + '.', Number(String(a) + String(b))]); });
    [[6, 8, 'cut'], [5, 9, 'cut'], [3, 10, 'tie'], [4, 7, 'tie'], [7, 20, 'cut'], [2, 11, 'tie']].forEach(function (x) { var a = x[0], c = x[1], L = a * 12, n = x[2] === 'cut' ? L - c : L + c;
      o.push([n, 0, x[2] === 'cut' ? 'A ' + a + ' ft board, saw off ' + c + ' in. Left = {in} in' : 'A ' + a + ' ft rope, tie on ' + c + ' in. Now = {in} in', x[2] === 'cut' ? 'A board is ' + a + ' feet long. Abba saws off ' + c + ' inches. How many inches are left?' : 'A rope is ' + a + ' feet long. We tie on ' + c + ' more inches. How many inches now?',
        a + ' ft = ' + L + ' in. ' + (x[2] === 'cut' ? L + ' \u2212 ' + c : L + ' + ' + c) + ' = ' + n + '.', x[2] === 'cut' ? a * 10 - c : a * 10 + c]); });
    return o; };
  /* plot5: each list is the seedlings' heights in order; the mode is one height, the median is the middle seedling (never the middle of the line, never the mode) */
  EX7.PL = function () { var o = [];
    [[1, 5, 6, 9, 9], [3, 3, 6, 8, 11], [4, 7, 8, 10, 10], [12, 12, 14, 15, 18], [2, 4, 6, 8, 8], [5, 5, 8, 10, 13]].forEach(function (h, k) {
      var cnt = {}; h.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; });
      /* G-SKY 2026-12-22 (L-45-DNA pair 3): the heights come as they were measured, not in order: he puts them in order (the plot), then
         crosses off from both ends, as plot5 teaches. The likely slip is the middle of the list as given. */
      var PERM = [[3, 0, 4, 1, 2], [2, 4, 1, 0, 3], [1, 3, 0, 4, 2], [4, 2, 3, 0, 1]][k % 4], raw = PERM.map(function (i) { return h[i]; });
      var mode = +Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; })[0], med = h[(h.length - 1) / 2], lo = h[0], hi = h[h.length - 1], L = raw.join(', '), SO = h.join(', ');
      var v = h[1 + k % 2], taller = h.filter(function (x) { return x > v; }).length, atLeast = h.filter(function (x) { return x >= v; }).length;
      o.push([mode, 0, 'Heights: ' + L + ' cm. Mode = {in} cm', 'The seedlings are ' + L + ' centimeters. What is the mode?', 'The mode is the height with the most: ' + cnt[mode] + ' seedlings are ' + mode + ' cm.', cnt[mode]]);
      o.push([med, 0, 'Heights: ' + L + ' cm. Median = {in} cm', 'The seedlings are ' + L + ' centimeters. What is the median?', 'In order: ' + SO + '. Cross off one from each end, twice: the middle is ' + med + ' cm.', raw[2] !== med ? raw[2] : (lo + hi) / 2]);
      o.push([hi - lo, 0, 'Heights: ' + L + ' cm. Range = {in} cm', 'The seedlings are ' + L + ' centimeters. What is the range?', 'Tallest ' + hi + ', shortest ' + lo + ': ' + hi + ' \u2212 ' + lo + ' = ' + (hi - lo) + ' cm.', hi]);
      o.push([taller, 0, 'Heights: ' + L + ' cm. Taller than ' + v + ' = {in}', 'The seedlings are ' + L + ' centimeters. How many are taller than ' + v + '?', 'In order: ' + SO + '. Only the ones after ' + v + ': ' + taller + '. ' + v + ' cm itself is not taller.', atLeast]); });
    return o; };
  EX7.NG = function () { var o = [];
    [[4, 9], [6, 3], [2, 8], [5, 5], [7, 12], [3, 10]].forEach(function (x) { var a = x[0], b = x[1], n = a + b;
      o.push([n, 0, 'Morning \u2212' + a + '\u00b0, noon ' + b + '\u00b0. Up = {in}\u00b0', 'In the morning it was minus ' + a + ' degrees. At noon it was ' + b + '. How many degrees did it go up?', 'Up to 0 is ' + a + '. Then up to ' + b + ' is ' + b + '. ' + a + ' + ' + b + ' = ' + n + '.', Math.abs(b - a) || b + 1]); });
    [[9, 2], [12, 5], [8, 3], [15, 6], [10, 4], [7, 1]].forEach(function (x) { var a = x[0], b = x[1], n = a - b;
      o.push([n, 0, 'Up from \u2212' + a + '\u00b0 to \u2212' + b + '\u00b0 = {in}\u00b0', 'It goes from minus ' + a + ' degrees up to minus ' + b + '. How many degrees up?', 'Count up from \u2212' + a + '\u00b0 to \u2212' + b + '\u00b0: ' + n + ' degrees.', a + b]); });
    [[3, 8], [5, 9], [2, 10], [4, 11], [6, 13], [1, 7]].forEach(function (x) { var a = x[0], d = x[1], n = d - a;
      o.push([n, 0, 'It was ' + a + '\u00b0, then dropped ' + d + '\u00b0. Now = \u2212{in}\u00b0', 'It was ' + a + ' degrees. It drops ' + d + ' degrees. It is minus how many now?', 'Down ' + a + ' to 0, then down ' + n + ' more: \u2212' + n + '\u00b0.', d]); });
    [[9, 2], [3, 8], [12, 4], [6, 11], [15, 7], [5, 1]].forEach(function (x) { var a = x[0], b = x[1], c = Math.max(a, b);
      o.push([c, 0, 'Colder of \u2212' + a + '\u00b0 and \u2212' + b + '\u00b0 = \u2212{in}\u00b0', 'Which is colder, minus ' + a + ' degrees or minus ' + b + ' degrees?', '\u2212' + c + '\u00b0 is ' + c + ' below 0, further down. Lower is colder.', Math.min(a, b)]); });
    return o; };
  EX7.AN = function () { var o = [];
    [[40, 'inside'], [30, 'outside'], [60, 'inside'], [120, 'outside'], [150, 'inside'], [20, 'outside']].forEach(function (x, k) { var d = x[0], ins = x[1] === 'inside', other = 180 - d;
      /* G-SKY 2026-12-22 (L-45-DNA pair 3): the two numbers come in either order, so he must find the row of his 0, never the first number */
      var inN = ins ? d : other, outN = ins ? other : d, two = Math.floor(k / 2) % 2 ? outN + ' outside, ' + inN + ' inside' : inN + ' inside, ' + outN + ' outside';
      o.push([d, 0, 'From the ' + x[1] + ' 0: ' + two + '. Angle = {in}\u00b0',
        'One ray sits on the 0 of the ' + x[1] + ' row. The other ray points at ' + two.replace(', ', ' and ') + '. How many degrees?',
        'On the ' + x[1] + ' 0: read the ' + x[1] + ' row. ' + d + '\u00b0, ' + (d < 90 ? 'less than 90.' : 'more than 90.'), other]); });
    [[30, 40], [45, 25], [60, 50], [35, 55], [80, 20], [70, 45]].forEach(function (x) { var a = x[0], b = x[1];
      o.push([a + b, 0, a + '\u00b0 + ' + b + '\u00b0 side by side = {in}\u00b0', 'An angle of ' + a + ' degrees and one of ' + b + ' degrees sit side by side. How many degrees in all?', 'Add the parts: ' + a + ' + ' + b + ' = ' + (a + b) + '\u00b0.', Math.abs(a - b)]); });
    [[120, 45], [100, 35], [150, 60], [75, 30], [130, 85], [160, 70]].forEach(function (x) { var w = x[0], a = x[1];
      o.push([w - a, 0, 'Whole ' + w + '\u00b0, one part ' + a + '\u00b0. Other part = {in}\u00b0', 'The whole angle is ' + w + ' degrees. One part is ' + a + '. How many degrees is the other part?', 'Whole minus the part: ' + w + ' \u2212 ' + a + ' = ' + (w - a) + '\u00b0.', w + a]); });
    [[90, 35], [90, 60], [90, 25], [180, 110], [180, 45], [180, 130]].forEach(function (x) { var w = x[0], a = x[1];
      o.push([w - a, 0, (w === 90 ? 'Square corner 90\u00b0' : 'Straight line 180\u00b0') + ', one part ' + a + '\u00b0. Other part = {in}\u00b0', (w === 90 ? 'A square corner is 90 degrees.' : 'A straight line is 180 degrees.') + ' One part is ' + a + '. How many degrees is the other part?', (w === 90 ? 'A square corner is 90\u00b0: ' : 'A straight line is 180\u00b0: ') + w + ' \u2212 ' + a + ' = ' + (w - a) + '\u00b0.', w === 90 ? 180 - a : 90 + a]); });
    return o; };
  /* circ8: we use 3.14 for pi; around = 3.14 \u00d7 d (given r, double it first); back: d = around \u00f7 3.14. Numbers chosen so every answer is whole. */
  EX7.CI = function () { var o = [];
    [[100, 'd'], [200, 'd'], [50, 'r'], [100, 'r']].forEach(function (x) { var d = x[1] === 'd' ? x[0] : 2 * x[0], n = Math.round(3.14 * d);
      o.push([n, 0, 'A wheel, ' + x[1] + ' = ' + x[0] + ' cm. Around = {in} cm', 'A wheel has ' + (x[1] === 'd' ? 'a diameter' : 'a radius') + ' of ' + x[0] + ' centimeters. How far around?', (x[1] === 'r' ? 'd = 2 \u00d7 ' + x[0] + ' = ' + d + '. ' : '') + '3.14 \u00d7 ' + d + ' = ' + n + ' cm.', Math.round(3.14 * d / 2)]); });
    [[2, 50], [3, 50], [4, 50], [5, 50], [2, 100]].forEach(function (x) { var t = x[0], d = x[1], one = Math.round(3.14 * d), n = t * one;
      o.push([n, 0, 'Wheel d = ' + d + ' cm. ' + t + ' turns = {in} cm', 'A wheel is ' + d + ' centimeters across. How far does it roll in ' + t + ' turns?', 'One turn = around: 3.14 \u00d7 ' + d + ' = ' + one + '. ' + t + ' \u00d7 ' + one + ' = ' + n + ' cm.', one]); });
    [4, 6, 8, 10, 12, 14, 16, 20].forEach(function (d) { var c = PI(d);
      o.push([d, 0, 'Around = ' + c + ' cm. d = {in} cm', 'It is ' + c + ' centimeters around. What is the diameter?', 'd = around \u00f7 3.14: ' + c + ' \u00f7 3.14 = ' + d + ' cm.', d / 2]); });
    [3, 4, 5, 6, 7, 9].forEach(function (r) { var c = PI(2 * r);
      o.push([r, 0, 'Around = ' + c + ' cm. r = {in} cm', 'It is ' + c + ' centimeters around. What is the radius?', 'd = ' + c + ' \u00f7 3.14 = ' + 2 * r + '. r = half: ' + r + ' cm.', 2 * r]); });
    return o; };
  /* geo8: volume = the base \u00d7 the height. Triangle base: b \u00d7 height \u00f7 2. Cylinder base: 3.14 \u00d7 r \u00d7 r (r = 5: 78.5). Back: h = volume \u00f7 the base. */
  EX7.GV = function () { var o = [];
    [[6, 4, 10], [5, 8, 9], [3, 6, 12], [7, 4, 15], [9, 2, 20], [10, 6, 7], [4, 5, 8], [8, 3, 11], [6, 5, 12]].forEach(function (x) { var b = x[0], t = x[1], L = x[2], base = b * t / 2, n = base * L;
      o.push([n, 0, 'Triangle prism: b ' + b + ', height ' + t + ', length ' + L + '. V = {in}', 'A triangle prism. The triangle has base ' + b + ' and height ' + t + '. The prism is ' + L + ' long. What is the volume?', 'Base: ' + b + ' \u00d7 ' + t + ' \u00f7 2 = ' + base + '. \u00d7 ' + L + ' = ' + n + ' cubic cm.', 2 * n]); });
    [[5, 4, 3], [6, 5, 4], [8, 3, 5], [7, 4, 6], [9, 5, 2], [10, 6, 3]].forEach(function (x) { var l = x[0], w = x[1], h = x[2], n = l * w * h;
      o.push([n, 0, 'Box: ' + l + ' by ' + w + ', height ' + h + '. V = {in}', 'A box is ' + l + ' by ' + w + ' at the bottom and ' + h + ' high. What is the volume?', 'Base: ' + l + ' \u00d7 ' + w + ' = ' + l * w + '. \u00d7 ' + h + ' = ' + n + ' cubic cm.', l * w]); });
    [2, 4, 6].forEach(function (h) { var n = Math.round(78.5 * h);
      o.push([n, 0, 'Cylinder: r = 5, h = ' + h + '. V = {in}', 'A cylinder has radius 5 and height ' + h + '. What is the volume?', 'Base: 3.14 \u00d7 5 \u00d7 5 = 78.5. \u00d7 ' + h + ' = ' + n + ' cubic cm.', 2 * n]); });
    [2, 4, 6, 8, 10, 12].forEach(function (h) { var V = Math.round(78.5 * h);
      o.push([h, 0, 'Cylinder: r = 5, V = ' + V + '. h = {in}', 'A cylinder has radius 5 and volume ' + V + '. How high is it?', 'Base: 3.14 \u00d7 5 \u00d7 5 = 78.5. ' + V + ' \u00f7 78.5 = ' + h + '.', 5 * h]); });
    return o; };
  /* G-SKY (2026-12-22): the game half of g4-math/fact5 and cmp5 practises what those lessons teach (L-45 pair 3, "FP only drills the
     missing factor; TA only times as many"). F5: rolls in equal rows (left over), how many factor pairs, which is prime, multiples.
     T5: Tzvi's and Abba's kugel pans: times as many OR more than (he must read which), share back, how many times. Whole numbers. */
  EX7.F5 = function () { var o = [];
    [[25, 4], [29, 3], [34, 5], [38, 6], [44, 7], [27, 5], [31, 4], [46, 8]].forEach(function (x) { var n = x[0], r = x[1], l = n % r;
      o.push([l, 0, n + ' rolls in ' + r + ' equal rows. Left over = {in}', n + ' rolls go in ' + r + ' equal rows. How many are left over?', r + ' \u00d7 ' + Math.floor(n / r) + ' = ' + (n - l) + '. ' + n + ' \u2212 ' + (n - l) + ' = ' + l + ' left over, so ' + r + ' is not a factor of ' + n + '.', l + 1]); });
    [[12, 3], [16, 3], [18, 3], [20, 3], [24, 4], [30, 4], [36, 5], [40, 4], [28, 3], [32, 3]].forEach(function (x) { var n = x[0], k = x[1], ps = [];
      for (var a = 1; a * a <= n; a++) if (n % a === 0) ps.push(a + ' \u00d7 ' + n / a);
      o.push([k, 0, 'Factor pairs of ' + n + ': how many? {in}', 'How many factor pairs does ' + n + ' have?', 'Start at 1 and go up: ' + ps.join(', ') + '. That is ' + k + ' pairs.', k - 1]); });
    [[21, 23, 25], [27, 29, 33], [15, 17, 21], [35, 37, 39], [49, 51, 53], [9, 11, 15], [39, 41, 45], [55, 57, 59]].forEach(function (x) {
      var p = x.filter(function (n) { for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; })[0], c = x.filter(function (n) { return n !== p; })[0], f = 2; while (c % f) f++;
      o.push([p, 0, 'Which is prime? ' + x.join(', ') + '. Prime = {in}', 'Which number is prime: ' + x.join(', ') + '?', p + ' makes only 1 row (1 \u00d7 ' + p + '): prime. ' + c + ' = ' + f + ' \u00d7 ' + c / f + ': composite.', c]); });
    [[6, 4], [7, 6], [8, 5], [9, 7], [4, 9], [12, 3], [11, 5], [5, 8]].forEach(function (x) { var k = x[0], r = x[1], m = k * r;
      o.push([m, 0, 'Rows of ' + k + '. Row ' + r + ' ends at {in}', 'Rows of ' + k + '. What total is at the end of row ' + r + '?', 'Count by ' + k + 's, ' + r + ' times: ' + r + ' \u00d7 ' + k + ' = ' + m + '. ' + m + ' is a multiple of ' + k + '.', m + k]); });
    return o; };
  EX7.T5 = function () { var o = [];
    [[4, 3], [6, 2], [5, 4], [7, 3], [3, 5], [8, 4], [9, 2], [6, 5]].forEach(function (x) { var t = x[0], k = x[1];
      o.push([t * k, 0, 'Tzvi: ' + t + ' pans. Abba: ' + k + ' times as many. Abba = {in}', 'Tzvi has ' + t + ' pans. Abba has ' + k + ' times as many. How many pans does Abba have?', 'Times as many: ' + k + ' boxes of ' + t + '. ' + k + ' \u00d7 ' + t + ' = ' + t * k + '.', t + k]);
      o.push([t + k, 0, 'Tzvi: ' + t + ' pans. Abba: ' + k + ' more. Abba = {in}', 'Tzvi has ' + t + ' pans. Abba has ' + k + ' more. How many pans does Abba have?', 'More than: ' + k + ' single pans, not boxes. ' + t + ' + ' + k + ' = ' + (t + k) + '.', t * k]); });
    [[24, 3], [20, 4], [18, 2], [35, 5], [42, 6], [32, 4]].forEach(function (x) { var a = x[0], k = x[1], t = a / k;
      o.push([t, 0, 'Abba: ' + a + ' pans, ' + k + ' times as many as Tzvi. Tzvi = {in}', 'Abba has ' + a + ' pans. That is ' + k + ' times as many as Tzvi. How many does Tzvi have?', 'Share ' + a + ' into ' + k + ' same boxes: ' + a + ' \u00f7 ' + k + ' = ' + t + '.', a * k]);
      o.push([k, 0, 'Abba: ' + a + '. Tzvi: ' + t + '. How many times as many? {in}', 'Abba has ' + a + ' pans and Tzvi has ' + t + '. Abba has how many times as many?', 'How many boxes of ' + t + ' make ' + a + '? ' + a + ' \u00f7 ' + t + ' = ' + k + '.', a - t]); });
    return o; };
  (function () { var at = function (id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return i + 1; throw new Error('Sky: no level ' + id); };
    L.splice(at('FP'), 0, { id: 'T5', ch: 'c7', op: 'ex', skill: 'g4-math/cmp5', name: 'Times as many or more', items: EX7.T5 }, { id: 'F5', ch: 'c7', op: 'ex', skill: 'g4-math/fact5', name: 'Rows, pairs and primes', items: EX7.F5 }, { id: 'AA', ch: 'c7', op: 'ex', skill: 'MATH.MEAS.L05.02', name: 'Area: rows times a row', items: EX7.AA }, { id: 'AR', ch: 'c7', op: 'ex', skill: 'MATH.MEAS.L05.02', name: 'Area and perimeter', items: EX7.AR },
      { id: 'UN', ch: 'c7', op: 'ex', skill: 'MATH.MEAS.L05.01', name: 'Change units', items: EX7.UN },
      { id: 'PL', ch: 'c7', op: 'ex', skill: 'MATH.STAT.L05.01', name: 'Mode and median', items: EX7.PL },
      { id: 'NG', ch: 'c7', op: 'ex', skill: 'g4-math/neg5', name: 'Below zero', items: EX7.NG },
      { id: 'AN', ch: 'c7', op: 'ex', skill: 'MATH.GEO.L05.01', name: 'Angles', items: EX7.AN });
    L.splice(at('PC'), 0, { id: 'CI', ch: 'c9', op: 'ex', skill: 'MATH.GEO.L08.02', name: 'Around a circle', items: EX7.CI },
      { id: 'GV', ch: 'c9', op: 'ex', skill: 'MATH.GEO.L08.03', name: 'Volume', items: EX7.GV }); })();
  /* M6 (2026-12-20, session_01Ub8m74rdbD4AdrvAk2kRrp): every math lesson opens its game. Level 6 lessons area7, pct7, ratio7, stat7, vol7 in
     chapter c8 (after Q7); Level 8 est9 and pyth9 in chapter c11 (after RL). Each card is worked by the lesson's own method (its header and
     why lines); answers are whole numbers 1 to 999; the slip (the friend's wrong beam) is the lesson's own mistake. */
  (function () {   /* M6: its own scope, so X, D, M, SQ, RT never touch the names X7 and V7 use (review SKY-M4) */
  var X = '\u00d7', D = '\u00f7', M = '\u2212', SQ = '\u00b2', RT = '\u221a';
  EX7.AZ = function () { var o = [];
    [[9, 4, 5], [8, 3, 4], [12, 5, 7], [10, 6, 8], [11, 4, 6], [7, 6, 9]].forEach(function (x) { var b = x[0], h = x[1], s = x[2];
      o.push([b * h, 0, 'Parallelogram: base ' + b + ', height ' + h + ', slant ' + s + '. Area = {in}', 'A parallelogram has base ' + b + ', height ' + h + ' and a slant side of ' + s + '. What is its area?', 'Move the corner over: a rectangle. Base ' + X + ' height: ' + b + ' ' + X + ' ' + h + ' = ' + b * h + '. Not the slant side.', b * s]); });
    [[10, 6], [8, 7], [12, 5], [9, 4], [14, 3], [6, 11]].forEach(function (x) { var b = x[0], h = x[1];
      o.push([b * h / 2, 0, 'Triangle: base ' + b + ', height ' + h + '. Area = {in}', 'A triangle has base ' + b + ' and height ' + h + '. What is its area?', 'A triangle is half of a rectangle: ' + b + ' ' + X + ' ' + h + ' = ' + b * h + '. ' + D + ' 2 = ' + b * h / 2 + '.', b * h]); });
    [[6, 10, 4], [5, 9, 3], [8, 12, 5], [7, 11, 6], [4, 10, 2], [9, 13, 4]].forEach(function (x) { var a = x[0], c = x[1], h = x[2], m = (a + c) / 2;
      o.push([m * h, 0, 'Trapezoid: bases ' + a + ' and ' + c + ', height ' + h + '. Area = {in}', 'A trapezoid has bases ' + a + ' and ' + c + ' and height ' + h + '. What is its area?', 'Average the bases: (' + a + ' + ' + c + ') ' + D + ' 2 = ' + m + '. ' + m + ' ' + X + ' ' + h + ' = ' + m * h + '.', (a + c) * h]); });
    [[48, 8], [54, 9], [36, 4], [70, 10], [63, 7], [44, 11]].forEach(function (x) { var A = x[0], b = x[1];
      o.push([A / b, 0, 'Parallelogram: area ' + A + ', base ' + b + '. Height = {in}', 'A parallelogram has area ' + A + ' and base ' + b + '. How tall is it?', 'Base ' + X + ' height = area: ' + b + ' ' + X + ' ? = ' + A + '. ' + A + ' ' + D + ' ' + b + ' = ' + A / b + '.', A - b]); });
    return o; };
  EX7.PU = function () { var o = [];
    [[30, 80], [20, 45], [70, 90], [40, 60], [90, 50], [60, 120]].forEach(function (x) { var p = x[0], n = x[1], v = p * n / 100;
      o.push([v, 0, p + '% of ' + n + ' = {in}', 'What is ' + p + ' percent of ' + n + '?', p + '% = 0.' + p / 10 + '0. 0.' + p / 10 + '0 ' + X + ' ' + n + ' = ' + v + '.', n - p]); });
    [[75, 48, 12], [25, 60, 35], [50, 84, 34], [75, 36, 9], [25, 96, 71], [50, 70, 20]].forEach(function (x) { var p = x[0], n = x[1], v = p * n / 100, f = p === 50 ? '1/2' : p === 25 ? '1/4' : '3/4';
      o.push([v, 0, p + '% of ' + n + ' = {in}', 'What is ' + p + ' percent of ' + n + '?', p + '% = ' + f + '. ' + (p === 50 ? n + ' ' + D + ' 2 = ' + v : n + ' ' + D + ' 4 = ' + n / 4 + (p === 75 ? '. ' + X + ' 3 = ' + v : '')) + '.', x[2]]); });
    [[60, 25], [80, 10], [40, 20], [120, 25], [90, 30], [50, 40]].forEach(function (x) { var n = x[0], p = x[1], off = n * p / 100;
      o.push([n - off, 0, 'Lulav set $' + n + ', ' + p + '% off. Price = ${in}', 'A lulav set costs ' + n + ' dollars. It is ' + p + ' percent off. What does it cost now?', p + '% of ' + n + ' = ' + off + '. $' + n + ' ' + M + ' $' + off + ' = $' + (n - off) + '. Not $' + n + ' ' + M + ' ' + p + '.', n - p]); });
    [120, 80, 150, 60, 200, 90].forEach(function (n) {
      o.push([n - n / 10, 0, 'Earned $' + n + '. Kept after maaser = ${in}', 'He earned ' + n + ' dollars and gives maaser, 10 percent. How much does he keep?', 'Maaser is 10%: ' + n + ' ' + D + ' 10 = ' + n / 10 + '. $' + n + ' ' + M + ' $' + n / 10 + ' = $' + (n - n / 10) + '.', n - 10]); });
    return o; };
  EX7.RO = function () { var o = [];
    [[2, 12, 36], [3, 8, 40], [4, 10, 30], [5, 6, 24], [3, 7, 42], [2, 9, 45]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], k = c / b;
      o.push([a * k, 0, a + ' cups make ' + b + ' cookies. For ' + c + ': {in} cups', a + ' cups of flour make ' + b + ' cookies. How many cups for ' + c + ' cookies?', b + ' ' + X + ' ' + k + ' = ' + c + ', so ' + a + ' ' + X + ' ' + k + ' = ' + a * k + ' cups. Times, not add.', a + (c - b)]); });
    [[6, 48], [4, 36], [5, 65], [8, 96], [3, 57], [7, 84]].forEach(function (x) { var n = x[0], c = x[1];
      o.push([c / n, 0, n + ' trays cost $' + c + '. 1 tray = ${in}', n + ' trays cost ' + c + ' dollars. What does 1 tray cost?', 'The amount for 1: ' + c + ' ' + D + ' ' + n + ' = ' + c / n + '.', c - n]); });
    [[5, 7], [3, 9], [10, 6], [4, 12], [8, 8], [6, 11]].forEach(function (x) { var s = x[0], d = x[1];
      o.push([s * d, 0, 'Map: 1 cm = ' + s + ' km. ' + d + ' cm = {in} km', 'On the map 1 centimeter stands for ' + s + ' kilometers. How far is ' + d + ' centimeters?', 'Every cm is ' + s + ' km: ' + d + ' ' + X + ' ' + s + ' = ' + s * d + ' km.', s + d]); });
    [[3, 2, 15], [4, 5, 20], [2, 7, 10], [5, 3, 30], [6, 4, 18], [3, 8, 12]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], k = c / a;
      o.push([b * k, 0, a + ' hamantaschen : ' + b + ' cookies. ' + c + ' : {in}', 'The tray has ' + a + ' hamantaschen for every ' + b + ' cookies. With ' + c + ' hamantaschen, how many cookies?', a + ' ' + X + ' ' + k + ' = ' + c + ', so ' + b + ' ' + X + ' ' + k + ' = ' + b * k + '.', b + (c - a)]); });
    return o; };
  EX7.SD = function () { var o = [], sum = function (a) { return a.reduce(function (s, v) { return s + v; }, 0); };
    [[4, 8, 6, 10, 7], [12, 9, 15, 6, 8], [3, 5, 9, 11, 7], [20, 14, 16, 10, 15], [6, 6, 9, 12, 12], [30, 25, 35, 20, 40]].forEach(function (a) { var t = sum(a);
      o.push([t / a.length, 0, 'Mean of ' + a.join(', ') + ' = {in}', 'Mishnayos learned: ' + a.join(', ') + '. What is the mean?', 'Add them: ' + t + '. Share by ' + a.length + ': ' + t + ' ' + D + ' ' + a.length + ' = ' + t / a.length + '.', t]); });
    [[7, 2, 9, 4, 5], [12, 3, 15, 8, 6], [21, 14, 30, 9, 17], [5, 11, 2, 8, 13], [40, 25, 10, 35, 30], [6, 19, 3, 14, 9, 11, 1]].forEach(function (a) { var s = a.slice().sort(function (p, q) { return p - q; }), m = s[(s.length - 1) / 2];
      o.push([m, 0, 'Median of ' + a.join(', ') + ' = {in}', 'What is the median of ' + a.join(', ') + '?', 'Put them in order first: ' + s.join(', ') + '. The middle one: ' + m + '.', a[(a.length - 1) / 2]]); });
    [[14, 9, 22, 6, 17], [30, 12, 25, 41, 18], [8, 15, 3, 11, 20], [55, 40, 62, 48, 35], [7, 19, 13, 4, 10], [26, 33, 21, 38, 29]].forEach(function (a) { var hi = Math.max.apply(null, a), lo = Math.min.apply(null, a);
      o.push([hi - lo, 0, 'Range of ' + a.join(', ') + ' = {in}', 'What is the range of ' + a.join(', ') + '?', 'Biggest ' + M + ' smallest: ' + hi + ' ' + M + ' ' + lo + ' = ' + (hi - lo) + '.', hi]); });
    [[8, [6, 9, 10]], [10, [12, 7, 9]], [5, [3, 8, 6]], [9, [11, 4, 10]], [12, [15, 10, 9]], [7, [5, 9, 6]]].forEach(function (x) { var m = x[0], a = x[1], t = m * 4, v = t - sum(a);
      o.push([v, 0, 'Mean of 4 numbers is ' + m + '. Three are ' + a.join(', ') + '. Fourth = {in}', 'The mean of 4 numbers is ' + m + '. Three of them are ' + a.join(', ') + '. What is the fourth?', 'All 4 add to ' + m + ' ' + X + ' 4 = ' + t + '. ' + t + ' ' + M + ' ' + sum(a) + ' = ' + v + '.', m]); });
    return o; };
  EX7.BX = function () { var o = [], B3 = [[5, 4, 3], [6, 2, 7], [8, 3, 5], [9, 4, 2], [10, 6, 3], [7, 5, 4]];
    B3.forEach(function (x) { var l = x[0], w = x[1], h = x[2];
      o.push([l * w * h, 0, 'Box ' + l + ' by ' + w + ' by ' + h + '. Volume = {in}', 'A mishloach manos box is ' + l + ' by ' + w + ' by ' + h + '. How much fits inside?', 'Inside is volume: ' + l + ' ' + X + ' ' + w + ' ' + X + ' ' + h + ' = ' + l * w * h + '.', l * w]); });
    B3.forEach(function (x) { var l = x[0], w = x[1], h = x[2], S = 2 * (l * w + l * h + w * h);
      o.push([S, 0, 'Paper to wrap a box ' + l + ' by ' + w + ' by ' + h + ' = {in}', 'How much paper covers a box ' + l + ' by ' + w + ' by ' + h + '?', 'Outside is surface area: 2 ' + X + ' (' + l * w + ' + ' + l * h + ' + ' + w * h + ') = ' + S + '. Not ' + l + ' ' + X + ' ' + w + ' ' + X + ' ' + h + '.', l * w * h]); });
    [[120, 6, 5], [96, 4, 3], [210, 7, 5], [144, 9, 2], [180, 6, 3], [300, 10, 5]].forEach(function (x) { var V = x[0], l = x[1], w = x[2];
      o.push([V / (l * w), 0, 'Volume ' + V + '. Base ' + l + ' by ' + w + '. Height = {in}', 'A box holds ' + V + '. Its base is ' + l + ' by ' + w + '. How tall is it?', 'The base: ' + l + ' ' + X + ' ' + w + ' = ' + l * w + '. ' + V + ' ' + D + ' ' + l * w + ' = ' + V / (l * w) + '.', V - l * w]); });
    [[4, 'v'], [3, 's'], [5, 'v'], [5, 's'], [9, 'v'], [7, 's']].forEach(function (x) { var s = x[0], v = x[1] === 'v';
      o.push([v ? s * s * s : 6 * s * s, 0, 'Cube, side ' + s + '. ' + (v ? 'Volume' : 'Surface area') + ' = {in}', 'A cube has sides of ' + s + '. What is its ' + (v ? 'volume' : 'surface area') + '?', v ? s + ' ' + X + ' ' + s + ' ' + X + ' ' + s + ' = ' + s * s * s + '.' : '6 faces of ' + s + ' ' + X + ' ' + s + ' = ' + s * s + '. 6 ' + X + ' ' + s * s + ' = ' + 6 * s * s + '.', v ? 3 * s : s * s * s]); });
    return o; };
  EX7.ES = function () { var o = [];
    [50, 30, 90, 20, 70, 110].forEach(function (n) { var k = Math.floor(Math.sqrt(n));
      o.push([k, 0, RT + n + ' is between {in} and ' + (k + 1), 'The square root of ' + n + ' is between which whole number and ' + (k + 1) + '?', k * k + ' < ' + n + ' < ' + (k + 1) * (k + 1) + ', so ' + RT + n + ' is between ' + k + ' and ' + (k + 1) + '.', Math.round(n / 2)]); });
    [30, 60, 85, 12, 40, 130].forEach(function (n) { var k = Math.floor(Math.sqrt(n));
      o.push([k + 1, 0, RT + n + ' is between ' + k + ' and {in}', 'The square root of ' + n + ' is between ' + k + ' and which whole number?', k * k + ' < ' + n + ' < ' + (k + 1) * (k + 1) + ', so ' + RT + n + ' is between ' + k + ' and ' + (k + 1) + '.', Math.round(n / 2)]); });
    [50, 62, 27, 83, 18, 99].forEach(function (n) { var k = Math.floor(Math.sqrt(n)), lo = n - k * k, hi = (k + 1) * (k + 1) - n, near = lo < hi ? k : k + 1;
      o.push([near, 0, RT + n + ' is nearest to {in}', 'Which whole number is the square root of ' + n + ' nearest to?', n + ' is ' + lo + ' from ' + k * k + ' and ' + hi + ' from ' + (k + 1) * (k + 1) + '. Nearer ' + (near === k ? k * k : (k + 1) * (k + 1)) + ', so ' + near + '.', near === k ? k + 1 : k]); });
    [70, 45, 90, 30, 115, 20].forEach(function (n) { var k = Math.floor(Math.sqrt(n));
      o.push([k * k, 0, 'Rug ' + n + ' sq ft. Square number just below ' + n + ' = {in}', 'A square rug covers ' + n + ' square feet. Which perfect square is just below ' + n + '?', k + ' ' + X + ' ' + k + ' = ' + k * k + ' and ' + (k + 1) + ' ' + X + ' ' + (k + 1) + ' = ' + (k + 1) * (k + 1) + '. Just below: ' + k * k + '.', Math.round(n / 2)]); });
    return o; };
  EX7.PY = function () { var o = [];
    [[6, 8], [5, 12], [9, 12], [8, 15], [12, 16], [7, 24]].forEach(function (x) { var a = x[0], b = x[1], c = Math.sqrt(a * a + b * b);
      o.push([c, 0, 'Legs ' + a + ' and ' + b + '. Long side = {in}', 'A right triangle has legs ' + a + ' and ' + b + '. How long is the long side?', a + SQ + ' + ' + b + SQ + ' = ' + a * a + ' + ' + b * b + ' = ' + c * c + '. ' + RT + c * c + ' = ' + c + '.', a + b]); });
    [[13, 5], [10, 6], [17, 8], [25, 7], [15, 9], [20, 12]].forEach(function (x) { var c = x[0], a = x[1], b = Math.sqrt(c * c - a * a);
      o.push([b, 0, 'Long side ' + c + ', one leg ' + a + '. Other leg = {in}', 'The long side is ' + c + ' and one leg is ' + a + '. How long is the other leg?', c + SQ + ' ' + M + ' ' + a + SQ + ' = ' + c * c + ' ' + M + ' ' + a * a + ' = ' + b * b + '. ' + RT + b * b + ' = ' + b + '.', c - a]); });
    [[3, 4], [5, 7], [6, 9], [2, 8], [10, 4], [7, 8]].forEach(function (x) { var a = x[0], b = x[1];
      o.push([a * a + b * b, 0, a + SQ + ' + ' + b + SQ + ' = {in}', 'What is ' + a + ' squared plus ' + b + ' squared?', a + ' ' + X + ' ' + a + ' = ' + a * a + '. ' + b + ' ' + X + ' ' + b + ' = ' + b * b + '. ' + a * a + ' + ' + b * b + ' = ' + (a * a + b * b) + '.', (a + b) * (a + b)]); });
    [[1, 2, 4, 6], [0, 0, 6, 8], [2, 1, 7, 13], [3, 3, 11, 9], [1, 5, 9, 20], [0, 2, 12, 7]].forEach(function (x) { var r = x[2] - x[0], u = x[3] - x[1], d = Math.sqrt(r * r + u * u);
      o.push([d, 0, '(' + x[0] + ', ' + x[1] + ') to (' + x[2] + ', ' + x[3] + '). Distance = {in}', 'How far is it from (' + x[0] + ', ' + x[1] + ') to (' + x[2] + ', ' + x[3] + ')?', 'Across ' + r + ', up ' + u + ': the legs. ' + r + SQ + ' + ' + u + SQ + ' = ' + d * d + '. ' + RT + d * d + ' = ' + d + '.', r + u]); });
    return o; };
  (function () { var at = function (id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return i + 1; throw new Error('Sky: no level ' + id); };
    L.splice(at('Q7'), 0, { id: 'AZ', ch: 'c8', op: 'ex', skill: 'MATH.GEO.L07.01', name: 'Area of shapes', items: EX7.AZ },
      { id: 'PU', ch: 'c8', op: 'ex', skill: 'MATH.ALG.L07.03', name: 'Percent of a number', items: EX7.PU },
      { id: 'RO', ch: 'c8', op: 'ex', skill: 'MATH.ALG.L07.02', name: 'Ratios and rates', items: EX7.RO },
      { id: 'SD', ch: 'c8', op: 'ex', skill: 'MATH.STAT.L07.01', name: 'Mean, median, range', items: EX7.SD },
      { id: 'BX', ch: 'c8', op: 'ex', skill: 'MATH.GEO.L07.02', name: 'Boxes: wrap and fill', items: EX7.BX });
    L.splice(at('RL'), 0, { id: 'ES', ch: 'c11', op: 'ex', skill: 'MATH.NUM.L09.03', name: 'Estimate a root', items: EX7.ES },
      { id: 'PY', ch: 'c11', op: 'ex', skill: 'MATH.GEO.L09.03', name: 'Right triangles', items: EX7.PY }); })();
  })();
  /* ---- M2 (math seat M2, 2026-12-20): the game halves of the Level 6-8 lessons built by M2 (vol7, est9 and pyth9 are M6's BX, ES, PY above). One level per lesson, keyed by the lesson's
     program.json code (half.js opens it with ?skill=). Every answer is a whole number; d[5] is the likely mistake (the friend's wrong beam).
     int8 (SI) is savings only: the bank pays interest on money a boy saves (ribbis; a rebbe looks first, HOS QUESTION in STATUS.md). ---- */
  (function () { var X = {}, add = function (o, n, t, s, w, bad) { o.push([n, 0, t, s, w, bad]); };
    /* prob7: chance = the ones you want \u00f7 all, as a percent; not = 100 \u2212 the chance; two events: multiply the choices; expect = tries \u00d7 the chance */
    X.CH = function () { var o = [];
      [[3, 7], [1, 4], [9, 1], [6, 14], [5, 15], [7, 13], [3, 1], [2, 3]].forEach(function (x) { var r = x[0], b = x[1], p = r * 100 / (r + b);
        add(o, p, 'Bag: ' + r + ' red, ' + b + ' blue. Chance of red = {in}%', 'A bag has ' + r + ' red and ' + b + ' blue marbles. What is the chance of red, as a percent?', 'All: ' + r + ' + ' + b + ' = ' + (r + b) + '. ' + r + ' \u00f7 ' + (r + b) + ' = ' + p + '%.', r); });
      [30, 15, 45, 62, 8, 24].forEach(function (p) { add(o, 100 - p, 'Chance of rain ' + p + '%. No rain = {in}%', 'The chance of rain is ' + p + ' percent. What is the chance of no rain?', 'Rain or no rain makes 100%. 100 \u2212 ' + p + ' = ' + (100 - p) + '%.', p); });
      [[3, 4], [2, 5], [4, 6], [3, 7], [5, 5], [2, 9]].forEach(function (x) { var a = x[0], b = x[1];
        add(o, a * b, a + ' shirts, ' + b + ' pants. Outfits = {in}', 'He has ' + a + ' shirts and ' + b + ' pants. How many outfits?', 'Each shirt goes with ' + b + ' pants: ' + a + ' \u00d7 ' + b + ' = ' + a * b + '.', a + b); });
      [[40, 4], [60, 3], [50, 5], [80, 4], [90, 6], [100, 4]].forEach(function (x) { var n = x[0], k = x[1];
        add(o, n / k, 'Chance of gold 1 in ' + k + '. ' + n + ' spins. About {in} golds', 'A spinner has a 1 in ' + k + ' chance of gold. He spins ' + n + ' times. About how many golds?', n + ' \u00f7 ' + k + ' = ' + n / k + ' times.', n - n / k); });
      return o; };
    /* quad7: quadrants I-IV (I top right, counterclockwise); points on one line: count across zero; smallest or biggest whole x */
    X.QU = function () { var o = [];
      [[-4, -2, 3], [3, 5, 1], [5, -5, 4], [-3, 5, 2], [2, 7, 1], [-1, -8, 3], [-6, 1, 2], [6, -1, 4]].forEach(function (x) { var P = '(' + S(x[0]) + ', ' + S(x[1]) + ')';
        add(o, x[2], P + ' is in quadrant {in}', 'Which quadrant holds the point ' + P + '? Type 1 for I, 2 for II, 3 for III, 4 for IV.', 'x is ' + (x[0] > 0 ? 'right' : 'left') + ', y is ' + (x[1] > 0 ? 'up' : 'down') + ': quadrant ' + ['', 'I', 'II', 'III', 'IV'][x[2]] + ', so type ' + x[2] + '.', { 1: 2, 2: 4, 3: 4, 4: 2 }[x[2]]); });   /* counting the quadrants clockwise */
      /* name the point he lands on: start below zero, move across it, the new x (or y) is above zero; the slip adds the sizes */
      [[-4, 2, 7, 0], [-3, 1, 8, 0], [-2, -3, 0, 6], [-1, -6, 0, 8], [-5, -2, 9, 0], [3, -7, 0, 12]].forEach(function (x) { var P = '(' + S(x[0]) + ', ' + S(x[1]) + ')', ax = x[2] ? 'x' : 'y', mv = x[2] || x[3],
        go = x[2] ? (mv > 0 ? 'right ' : 'left ') + Math.abs(mv) : (mv > 0 ? 'up ' : 'down ') + Math.abs(mv), r = x[2] ? [x[0] + mv, x[1]] : [x[0], x[1] + mv], R2 = '(' + S(r[0]) + ', ' + S(r[1]) + ')', v = x[2] ? r[0] : r[1];
        add(o, v, P + ', ' + go + ' \u2192 ' + (x[2] ? '({in}, ' + S(r[1]) + ')' : '(' + S(r[0]) + ', {in})'), 'Start at ' + P + '. Go ' + go + '. What is the new ' + ax + '?', (x[2] ? S(x[0]) : S(x[1])) + (mv > 0 ? ' + ' : ' \u2212 ') + Math.abs(mv) + ' = ' + S(v) + '. You land on ' + R2 + '.', Math.abs(x[2] ? x[0] : x[1]) + Math.abs(mv)); });   /* the slip: adds the two sizes across zero */
      [[-3, 2, 5, 2], [-4, -1, 6, -1], [2, -5, 2, 4], [-6, 3, -6, -4], [-2, 7, 9, 7], [1, -8, 1, -1]].forEach(function (x) { var d = Math.abs(x[2] - x[0]) + Math.abs(x[3] - x[1]),
        a = x[0] === x[2] ? x[1] : x[0], b = x[0] === x[2] ? x[3] : x[2], bad = Math.abs(Math.abs(a) - Math.abs(b)); if (!bad || bad === d) bad = Math.abs(a) + Math.abs(b);
        var P = '(' + S(x[0]) + ', ' + S(x[1]) + ')', Q = '(' + S(x[2]) + ', ' + S(x[3]) + ')';
        add(o, d, P + ' to ' + Q + ': {in} units', 'How far is it from ' + P + ' to ' + Q + '?', (a < 0) === (b < 0) ? 'Same side of zero: ' + Math.max(Math.abs(a), Math.abs(b)) + ' \u2212 ' + Math.min(Math.abs(a), Math.abs(b)) + ' = ' + d + '.' : 'Across zero: ' + Math.abs(a) + ' + ' + Math.abs(b) + ' = ' + d + '.', bad); });
      [['>', 4, 5], ['\u2265', 4, 4], ['<', 9, 8], ['\u2264', 9, 9], ['>', 12, 13], ['\u2265', 7, 7], ['<', 15, 14], ['\u2264', 6, 6]].forEach(function (x) { var big = x[0] === '<' || x[0] === '\u2264';
        add(o, x[2], 'x ' + x[0] + ' ' + x[1] + '. ' + (big ? 'Biggest' : 'Smallest') + ' whole x = {in}', 'x is ' + { '>': 'more than', '\u2265': 'at least', '<': 'less than', '\u2264': 'at most' }[x[0]] + ' ' + x[1] + '. What is the ' + (big ? 'biggest' : 'smallest') + ' whole number x can be?',
          (x[0] === '>' || x[0] === '<' ? 'An open dot: ' + x[1] + ' is not in. ' : 'A closed dot: ' + x[1] + ' is in. ') + 'So x = ' + x[2] + '.', x[2] === x[1] ? x[1] + (big ? -1 : 1) : x[1]); });
      return o; };
    /* int8: savings in the bank. Interest = money saved \u00d7 rate \u00d7 years; total = saved + interest; back: rate = interest \u00f7 (saved \u00d7 years) */
    X.SI = function () { var o = [];
      [[500, 4, 3], [800, 5, 2], [1200, 3, 4], [2000, 2, 5], [600, 6, 2], [900, 4, 5], [1500, 3, 2], [400, 5, 6]].forEach(function (x) { var P = x[0], r = x[1], t = x[2], i = P * r * t / 100;
        add(o, i, '$' + P + ' saved, ' + r + '% a year, ' + t + ' years. Interest = ${in}', 'He saves ' + P + ' dollars in the bank. The bank pays ' + r + ' percent a year. How much interest in ' + t + ' years?', 'One year: ' + r + '% of ' + P + ' = ' + P * r / 100 + '. \u00d7 ' + t + ' = $' + i + '.', P * r / 100); });
      [[700, 5, 2], [1000, 3, 3], [300, 4, 5], [2500, 2, 2]].forEach(function (x) { var P = x[0], r = x[1], t = x[2], i = P * r * t / 100;
        add(o, P + i, '$' + P + ' saved, ' + r + '% a year, ' + t + ' years. Total = ${in}', 'He saves ' + P + ' dollars in the bank at ' + r + ' percent a year. How much is in the bank after ' + t + ' years?', 'Interest: ' + P + ' \u00d7 ' + r + '% \u00d7 ' + t + ' = ' + i + '. ' + P + ' + ' + i + ' = $' + (P + i) + '.', i); });
      [[400, 3, 60], [500, 2, 40], [800, 5, 240], [1000, 4, 120], [600, 2, 24]].forEach(function (x) { var P = x[0], t = x[1], i = x[2], r = i * 100 / (P * t);
        add(o, r, '$' + P + ' saved, ' + t + ' years, $' + i + ' interest. Rate = {in}%', 'He saved ' + P + ' dollars for ' + t + ' years and earned ' + i + ' dollars. What rate did the bank pay?', 'One year: ' + i + ' \u00f7 ' + t + ' = ' + i / t + '. ' + i / t + ' of ' + P + ' is ' + r + '%.', i * 100 / P); });
      [[600, 5, 90], [200, 4, 40], [1000, 2, 80], [300, 6, 108]].forEach(function (x) { var P = x[0], r = x[1], i = x[2], t = i * 100 / (P * r);
        add(o, t, '$' + P + ' at ' + r + '% earns $' + i + '. Years = {in}', 'He saves ' + P + ' dollars in the bank at ' + r + ' percent a year. How many years to earn ' + i + ' dollars?', 'One year: ' + r + '% of ' + P + ' = ' + P * r / 100 + '. ' + i + ' \u00f7 ' + P * r / 100 + ' = ' + t + ' years.', i / r); });
      return o; };
    /* rep9: 0.333... = 3/9 = 1/3; two digits repeat: over 99; the common mistake is over 10 or 100 */
    X.RD = function () { var o = [];
      [['0.333...', 3, 9], ['0.111...', 9, 10], ['0.0909...', 11, 10], ['0.1666...', 6, 10], ['0.0833...', 12, 10]].forEach(function (x) {
        add(o, x[1], x[0] + ' = 1/{in}', 'The decimal ' + x[0] + ' equals 1 over what number?', '1 \u00f7 ' + x[1] + ' = ' + x[0] + ' So 1/' + x[1] + '.', x[2]); });
      [4, 5, 2].forEach(function (d) { add(o, d, '0.' + d + d + d + '... = {in}/9', 'The decimal 0.' + d + d + d + ' repeating equals what over 9?', 'One digit repeats: put it over 9. ' + d + '/9.', d * 11); });
      [7, 8].forEach(function (d) { add(o, 9, '0.' + d + d + d + '... = ' + d + '/{in}', 'The decimal 0.' + d + d + d + ' repeating equals ' + d + ' over what?', 'One digit repeats: over 9, not 10. ' + d + '/9.', 10); });
      [27, 45, 12, 81, 36].forEach(function (d) { add(o, d, '0.' + d + d + d + '... = {in}/99', 'The decimal 0.' + d + d + d + ', repeating, equals what over 99?', 'Two digits repeat: put them over 99. ' + d + '/99.', Math.floor(d / 10)); });   /* only the first digit */
      [['0.666...', 2, 3], ['0.545454...', 6, 11], ['0.8333...', 5, 6], ['0.181818...', 2, 11]].forEach(function (x) {
        add(o, x[2], x[0] + ' = ' + x[1] + '/{in}', 'The decimal ' + x[0] + ' equals ' + x[1] + ' over what number?', x[1] + ' \u00f7 ' + x[2] + ' = ' + x[0] + ' So ' + x[1] + '/' + x[2] + '.', 10); });
      return o; };
    /* tran9: slide: add to x and y; flip over the x-axis: y changes sign; over the y-axis: x changes sign; half turn: both; quarter turn clockwise: (x, y) \u2192 (y, \u2212x) */
    X.MV = function () { var o = [];
      [[2, 5, 4, 'right', 'x', 6], [-3, 1, 7, 'right', 'x', 4], [6, 2, 5, 'up', 'y', 7], [1, -4, 9, 'up', 'y', 5], [8, -2, 3, 'left', 'x', 5], [-1, 9, 6, 'down', 'y', 3]].forEach(function (x) { var P = '(' + S(x[0]) + ', ' + S(x[1]) + ')';
        add(o, x[5], 'Slide ' + P + ' ' + x[3] + ' ' + x[2] + '. New ' + x[4] + ' = {in}', 'Slide the point ' + P + ' ' + x[2] + ' ' + x[3] + '. What is the new ' + x[4] + '?', (x[4] === 'x' ? S(x[0]) : S(x[1])) + (x[3] === 'right' || x[3] === 'up' ? ' + ' : ' \u2212 ') + x[2] + ' = ' + x[5] + '.', x[3] === 'left' || x[3] === 'down' ? (x[4] === 'x' ? x[0] : x[1]) + x[2] : x[4] === 'x' ? Math.abs(x[1]) + x[2] : Math.abs(x[0]) + x[2]); });   /* left or down: he adds instead of taking away */
      [[4, -3, 'x'], [-5, -2, 'x'], [7, -6, 'x'], [-5, 2, 'y'], [-8, 3, 'y'], [-2, -9, 'y']].forEach(function (x) { var P = '(' + S(x[0]) + ', ' + S(x[1]) + ')', y = x[2] === 'x', n = y ? -x[1] : -x[0];
        add(o, n, 'Flip ' + P + ' over the ' + x[2] + '-axis. New ' + (y ? 'y' : 'x') + ' = {in}', 'Flip the point ' + P + ' over the ' + x[2] + '-axis. What is the new ' + (y ? 'y' : 'x') + '?', 'Over the ' + x[2] + '-axis, ' + (y ? 'y' : 'x') + ' changes sign: ' + S(y ? x[1] : x[0]) + ' becomes ' + n + '.', y ? Math.abs(x[0]) : Math.abs(x[1])); });
      [[4, -3, 'x'], [-6, 5, 'y'], [9, -2, 'x']].forEach(function (x) { var P = '(' + S(x[0]) + ', ' + S(x[1]) + ')', y = x[2] === 'x', n = y ? x[0] : x[1];   /* the one that stays */
        add(o, n, 'Flip ' + P + ' over the ' + x[2] + '-axis. New ' + (y ? 'x' : 'y') + ' = {in}', 'Flip the point ' + P + ' over the ' + x[2] + '-axis. What is the new ' + (y ? 'x' : 'y') + '?', 'Over the ' + x[2] + '-axis, ' + (y ? 'x' : 'y') + ' stays the same: ' + n + '.', Math.abs(y ? x[1] : x[0])); });
      [[-3, -6, 'y'], [-7, -2, 'x'], [-4, -9, 'y'], [-5, -1, 'x']].forEach(function (x) { var P = '(' + S(x[0]) + ', ' + S(x[1]) + ')', n = x[2] === 'x' ? -x[0] : -x[1];
        add(o, n, P + ', half turn about (0, 0). New ' + x[2] + ' = {in}', 'Give the point ' + P + ' a half turn about the point zero, zero. What is the new ' + x[2] + '?', 'A half turn changes both signs: ' + P + ' becomes (' + S(-x[0]) + ', ' + S(-x[1]) + ').', x[2] === 'x' ? -x[1] : -x[0]); });
      [[-4, 3, 'x'], [-4, 3, 'y'], [-2, 7, 'x'], [-6, 5, 'y'], [-9, 2, 'y'], [-1, 8, 'x']].forEach(function (x) { var P = '(' + S(x[0]) + ', ' + S(x[1]) + ')', n = x[2] === 'x' ? x[1] : -x[0];
        add(o, n, P + ', quarter turn clockwise about (0, 0). New ' + x[2] + ' = {in}', 'Turn the point ' + P + ' a quarter turn clockwise about the point zero, zero. What is the new ' + x[2] + '?', 'Clockwise, (x, y) becomes (y, \u2212x): (' + S(x[1]) + ', ' + S(-x[0]) + ').', x[2] === 'x' ? -x[0] : x[1]); });
      return o; };
    /* ang9: parallel lines cut by a slant: alternate and corresponding angles are equal; side by side on a line make 180; a triangle makes 180; the outside angle = the two far inside angles */
    X.PA = function () { var o = [];
      [70, 55, 115, 40, 125, 65].forEach(function (a) { add(o, a, 'Parallel lines. One angle ' + a + '\u00b0. Its alternate angle = {in}\u00b0', 'Two parallel lines are cut by a slant. One angle is ' + a + ' degrees. What is its alternate angle?', 'Alternate angles are equal: ' + a + '\u00b0.', 180 - a); });
      [70, 35, 120, 80, 145, 50].forEach(function (a) { add(o, 180 - a, 'Parallel lines. One angle ' + a + '\u00b0. Same side, inside = {in}\u00b0', 'Two parallel lines are cut by a slant. One inside angle is ' + a + ' degrees. What is the inside angle on the same side?', 'Same side, inside: they make 180. 180 \u2212 ' + a + ' = ' + (180 - a) + '\u00b0.', a); });
      /* ang9 names four kinds: corresponding and vertical too (review 2026-12-21) */
      [60, 45, 110, 75, 130].forEach(function (a) { add(o, a, 'Parallel lines. One angle ' + a + '\u00b0. Same place on the other line = {in}\u00b0', 'Two parallel lines are cut by a slant. One angle is ' + a + ' degrees. What is the angle in the same place on the other line?', 'Corresponding angles are equal: ' + a + '\u00b0.', 180 - a); });
      [50, 65, 120, 85, 140].forEach(function (a) { add(o, a, 'Two lines cross. One angle ' + a + '\u00b0. Across from it = {in}\u00b0', 'Two lines cross. One angle is ' + a + ' degrees. What is the angle across from it?', 'Vertical angles are equal: ' + a + '\u00b0.', 180 - a); });
      [55, 70, 125, 30].forEach(function (a) { add(o, 180 - a, 'Two lines cross. One angle ' + a + '\u00b0. Next to it = {in}\u00b0', 'Two lines cross. One angle is ' + a + ' degrees. What is the angle next to it?', 'Side by side on a line: they make 180. 180 \u2212 ' + a + ' = ' + (180 - a) + '\u00b0.', a); });
      [[50, 60], [35, 85], [90, 25], [72, 48], [45, 55], [110, 30]].forEach(function (x) { var c = 180 - x[0] - x[1];
        add(o, c, 'Triangle: ' + x[0] + '\u00b0 and ' + x[1] + '\u00b0. Third = {in}\u00b0', 'A triangle has angles of ' + x[0] + ' and ' + x[1] + ' degrees. What is the third angle?', 'A triangle makes 180. 180 \u2212 ' + x[0] + ' \u2212 ' + x[1] + ' = ' + c + '\u00b0.', x[0] + x[1]); });
      [[40, 75], [55, 80], [30, 90], [62, 46], [25, 100]].forEach(function (x) { var e = x[0] + x[1];
        add(o, e, 'Inside ' + x[0] + '\u00b0 and ' + x[1] + '\u00b0. Outside at C = {in}\u00b0', 'A triangle has inside angles A ' + x[0] + ' and B ' + x[1] + ' degrees. What is the outside angle at C?', 'The outside angle = the two far inside angles: ' + x[0] + ' + ' + x[1] + ' = ' + e + '\u00b0.', 180 - e); });
      return o; };
    /* vol9: in \u03c0. Cylinder r\u00b2h; cone r\u00b2h \u00f7 3; sphere 4/3 r\u00b3. Given the diameter, halve it first */
    X.CS = function () { var o = [];
      [[3, 5, 'r'], [7, 2, 'r'], [4, 3, 'r'], [5, 2, 'r'], [6, 5, 'd'], [10, 3, 'd'], [8, 4, 'd']].forEach(function (x) { var r = x[2] === 'd' ? x[0] / 2 : x[0], h = x[1], v = r * r * h;
        add(o, v, 'Cylinder ' + x[2] + ' = ' + x[0] + ', h = ' + h + '. V = {in}\u03c0', 'A cylinder has ' + (x[2] === 'd' ? 'a diameter' : 'a radius') + ' of ' + x[0] + ' and a height of ' + h + '. Its volume is how many pi?', (x[2] === 'd' ? 'r = ' + x[0] + ' \u00f7 2 = ' + r + '. ' : '') + r + ' \u00d7 ' + r + ' \u00d7 ' + h + ' = ' + v + '\u03c0.', x[2] === 'd' ? x[0] * x[0] * h : 2 * r * h); });
      [[3, 4], [6, 2], [3, 10], [6, 5], [9, 1], [4, 6]].forEach(function (x) { var r = x[0], h = x[1], v = r * r * h / 3;
        add(o, v, 'Cone r = ' + r + ', h = ' + h + '. V = {in}\u03c0', 'A cone has a radius of ' + r + ' and a height of ' + h + '. Its volume is how many pi?', r + ' \u00d7 ' + r + ' \u00d7 ' + h + ' = ' + r * r * h + '. \u00f7 3 = ' + v + '\u03c0.', r * r * h); });
      [[3, 'r'], [6, 'r'], [9, 'r'], [12, 'd'], [6, 'd']].forEach(function (x) { var r = x[1] === 'd' ? x[0] / 2 : x[0], v = 4 * r * r * r / 3;
        add(o, v, 'Ball ' + x[1] + ' = ' + x[0] + '. V = {in}\u03c0', 'A ball has ' + (x[1] === 'd' ? 'a diameter' : 'a radius') + ' of ' + x[0] + '. Its volume is how many pi?', (x[1] === 'd' ? 'r = ' + r + '. ' : '') + r + ' \u00d7 ' + r + ' \u00d7 ' + r + ' = ' + r * r * r + '. \u00d7 4 \u00f7 3 = ' + v + '\u03c0.', r * r * r); });
      return o; };
    /* data9: 7 values in order; the median is the 4th; Q1 the middle of the lower 3; Q3 of the upper 3; IQR = Q3 \u2212 Q1; range = max \u2212 min */
    X.BP = function () { var o = [];
      [[2, 4, 5, 8, 10, 12, 15], [9, 1, 20, 6, 14, 3, 7], [5, 6, 9, 11, 12, 16, 18], [21, 13, 25, 10, 18, 12, 15]].forEach(function (u, k) { var s = u.slice().sort(function (a, b) { return a - b; }), L = u.join(', '), sp = 'The data: ' + u.join(', ') + '. ', ord = u.join() === s.join() ? '' : 'In order: ' + s.join(', ') + '. ';
        [['Median', s[3], 'The middle of 7: the 4th, ' + s[3] + '.', s[2]], ['Q1', s[1], 'The lower half: ' + s.slice(0, 3).join(', ') + '. Its middle: ' + s[1] + '.', s[2]], ['Q3', s[5], 'The upper half: ' + s.slice(4).join(', ') + '. Its middle: ' + s[5] + '.', s[4]],
          ['IQR', s[5] - s[1], 'Q3 \u2212 Q1: ' + s[5] + ' \u2212 ' + s[1] + ' = ' + (s[5] - s[1]) + '.', s[6] - s[0]], ['Range', s[6] - s[0], 'Biggest \u2212 smallest: ' + s[6] + ' \u2212 ' + s[0] + ' = ' + (s[6] - s[0]) + '.', s[5] - s[1]]].forEach(function (q, j) {
          if ((j + k) % 5 === 4) return;   /* four of the five per list, so the lists do not all ask the same five */
          add(o, q[1], L + '. ' + q[0] + ' = {in}', sp + 'What is the ' + { Median: 'median', Q1: 'lower quartile, Q1', Q3: 'upper quartile, Q3', IQR: 'interquartile range', Range: 'range' }[q[0]] + '?', ord + q[2], q[3]); }); });
      [[4, 9, 13, 18, 27], [10, 14, 20, 23, 30], [1, 6, 8, 17, 19], [3, 5, 12, 14, 26]].forEach(function (b, k) { var L = b.join(', '), iq = k % 2 === 0;
        add(o, iq ? b[3] - b[1] : b[4] - b[0], 'Box plot: ' + L + '. ' + (iq ? 'IQR' : 'Range') + ' = {in}', 'A box plot shows min, Q1, median, Q3 and max: ' + L + '. What is the ' + (iq ? 'interquartile range' : 'range') + '?',
          iq ? 'The box: Q3 \u2212 Q1 = ' + b[3] + ' \u2212 ' + b[1] + ' = ' + (b[3] - b[1]) + '.' : 'The whiskers: max \u2212 min = ' + b[4] + ' \u2212 ' + b[0] + ' = ' + (b[4] - b[0]) + '.', iq ? b[4] - b[0] : b[3] - b[1]); });
      [[[4, 12], [6, 20]], [[3, 15], [5, 11]], [[10, 17], [2, 13]]].forEach(function (x) { var A = x[0][1] - x[0][0], B = x[1][1] - x[1][0], w = Math.max(A, B);   /* which is more spread out: the wider box */
        add(o, w, 'A: Q1 ' + x[0][0] + ', Q3 ' + x[0][1] + '. B: Q1 ' + x[1][0] + ', Q3 ' + x[1][1] + '. More spread out: IQR = {in}', 'Plot A has Q1 ' + x[0][0] + ' and Q3 ' + x[0][1] + '. Plot B has Q1 ' + x[1][0] + ' and Q3 ' + x[1][1] + '. Which is more spread out? Type its IQR.',
          'A: ' + x[0][1] + ' \u2212 ' + x[0][0] + ' = ' + A + '. B: ' + x[1][1] + ' \u2212 ' + x[1][0] + ' = ' + B + '. The wider box: ' + w + '.', Math.min(A, B)); });
      return o; };
    /* table9: a row adds to its total; a column adds to its total; row percent = part \u00f7 the row total; column percent = part \u00f7 the column total */
    X.TW = function () { var o = [];
      [[30, 18], [25, 10], [40, 27], [20, 6], [35, 21], [45, 16]].forEach(function (x) {
        add(o, x[0] - x[1], 'Grade 7: ' + x[0] + ' boys, ' + x[1] + ' chose the zoo. Museum = {in}', 'Grade 7 has ' + x[0] + ' boys. ' + x[1] + ' chose the zoo. How many chose the museum?', 'The row adds to its total: ' + x[0] + ' \u2212 ' + x[1] + ' = ' + (x[0] - x[1]) + '.', x[0] + x[1]); });
      [[18, 6], [9, 14], [23, 12], [7, 19], [15, 17], [26, 8]].forEach(function (x) {
        add(o, x[0] + x[1], 'Zoo: Grade 7 ' + x[0] + ', Grade 8 ' + x[1] + '. Zoo total = {in}', 'In the zoo column, Grade 7 has ' + x[0] + ' and Grade 8 has ' + x[1] + '. What is the zoo total?', 'The column adds to its total: ' + x[0] + ' + ' + x[1] + ' = ' + (x[0] + x[1]) + '.', Math.abs(x[0] - x[1]) || x[0] + x[1] + 10); });
      [[6, 20], [9, 25], [12, 40], [14, 20], [45, 50], [8, 10]].forEach(function (x) { var p = x[0] * 100 / x[1];
        add(o, p, 'Grade 8: ' + x[0] + ' of ' + x[1] + ' chose the zoo. Row % = {in}%', 'In Grade 8, ' + x[0] + ' of the ' + x[1] + ' boys chose the zoo. What percent of the row is that?', x[0] + ' \u00f7 ' + x[1] + ' \u00d7 100 = ' + p + '%.', x[0]); });
      [[18, 24], [12, 30], [21, 35], [9, 36], [16, 20], [33, 60]].forEach(function (x) { var p = x[0] * 100 / x[1];
        add(o, p, 'Zoo: ' + x[1] + ' boys, ' + x[0] + ' in Grade 7. Column % = {in}%', x[1] + ' boys chose the zoo. ' + x[0] + ' of them are in Grade 7. What percent of the column is that?', x[0] + ' \u00f7 ' + x[1] + ' \u00d7 100 = ' + p + '%.', 100 - p); });
      return o; };
    /* ---- the second rung of each M2 skill (HoS 2026-12-20, TEACH-PRACTICE-DEEPEN: "the levels climb ... harder numbers, stories, mixed with
       earlier skills, the skill used somewhere new"). The game takes him from rung 1 to rung 2 of the same skill (game.js: the next level with
       the same skill). Each item: [answer, 0, card, spoken, why, the likely mistake]. ---- */
    var Q = function (list) { return function () { return list.map(function (x) { return [x[0], 0, x[1], x[2], x[3], x[4]]; }); }; };
    X.CH2 = Q([
      [25, 'Box of 40 pens, 10 red. Chance of red = {in}%', 'A box has 40 pens. 10 are red. What is the chance he picks red, as a percent?', '10 \u00f7 40 = 1/4 = 25%.', 10],
      [20, '25 boys, 5 wear glasses. Chance of glasses = {in}%', 'A class has 25 boys. 5 wear glasses. The rebbe picks one boy. What is the chance he wears glasses?', '5 \u00f7 25 = 1/5 = 20%.', 5],
      [25, 'Dreidel: 4 sides. Chance of gimmel = {in}%', 'A dreidel has 4 sides. What is the chance it lands on gimmel, as a percent?', '1 side of 4: 1 \u00f7 4 = 25%.', 4],
      [15, 'Dreidel spun 60 times. About {in} gimmels', 'He spins a dreidel 60 times. About how many times does it land on gimmel?', 'Gimmel is 1 in 4. 60 \u00f7 4 = 15.', 45],
      [12, '3 breads, 4 spreads. Sandwiches = {in}', 'There are 3 kinds of bread and 4 spreads. How many different sandwiches can he make?', 'Each bread goes with 4 spreads: 3 \u00d7 4 = 12.', 7],
      [65, 'Chance of a win 35%. No win = {in}%', 'The chance of a win is 35 percent. What is the chance of no win?', '100 \u2212 35 = 65%.', 35],
      [8, 'A coin and a dreidel. Outcomes = {in}', 'He flips a coin and spins a dreidel. How many outcomes are there?', 'Coin 2 \u00d7 dreidel 4 = 8.', 6],
      [16, 'Two dreidels. Outcomes = {in}', 'He spins two dreidels. How many outcomes are there?', '4 \u00d7 4 = 16.', 8],
      [50, '6 green of 24. 200 picks: about {in} green', 'A bag has 24 marbles. 6 are green. He picks 200 times, putting it back each time. About how many greens?', '6 of 24 is 1 in 4. 200 \u00f7 4 = 50.', 150],
      [20, '25% of 80 = {in}', 'What is 25 percent of 80?', '25% is 1/4. 80 \u00f7 4 = 20.', 25],
      [18, '30% of 60 = {in}', 'What is 30 percent of 60?', '10% of 60 = 6. \u00d7 3 = 18.', 30],
      [60, '3/5 = {in}%', 'Write 3 fifths as a percent.', '1/5 = 20%. \u00d7 3 = 60%.', 35],
      [35, '7/20 = {in}%', 'Write 7 twentieths as a percent.', '1/20 = 5%. \u00d7 7 = 35%.', 7],
      [15, 'Red : blue = 2 : 3. 10 red, {in} blue', 'Red to blue is 2 to 3. There are 10 red. How many blue?', '2 \u00d7 5 = 10, so 3 \u00d7 5 = 15.', 11],
      [5, '1 in 6 chance a day. 30 days: about {in}', 'Each day there is a 1 in 6 chance of snow. About how many snow days in 30 days?', '30 \u00f7 6 = 5.', 6]]);
    X.QU2 = Q([
      [9, 'Shul (\u22124, 3), home (5, 3). Blocks = {in}', 'On the map the shul is at minus 4, 3. Home is at 5, 3. How many blocks apart?', 'Across zero: 4 + 5 = 9.', 1],
      [15, '\u22126\u00b0 at night, 9\u00b0 at noon. Rise = {in}\u00b0', 'It was minus 6 degrees at night and 9 degrees at noon. How many degrees did it rise?', 'Across zero: 6 + 9 = 15.', 3],
      [12, 'Diver at \u221212 m, boat at 0. {in} m apart', 'A diver is at minus 12 meters. The boat is at 0. How far apart are they?', 'From \u221212 to 0 is 12.', 24],
      [8, 'Corners (\u22123, 2) and (5, 2). Width = {in}', 'A rectangle has corners at minus 3, 2 and 5, 2. How wide is it?', 'Across zero: 3 + 5 = 8.', 2],
      [6, 'Corners (5, 2) and (5, \u22124). Height = {in}', 'A rectangle has corners at 5, 2 and 5, minus 4. How tall is it?', 'Across zero: 2 + 4 = 6.', 2],
      [11, 'Fewer than 12 boys: x < 12. Most = {in}', 'Fewer than 12 boys may come. What is the most boys that may come?', '12 is not in. The most is 11.', 12],
      [5, 'At least 5 seats: x \u2265 5. Fewest = {in}', 'There must be at least 5 seats. What is the fewest seats?', '5 is in. The fewest is 5.', 6],
      [4, 'Right 3, down 8 from (0, 0). Quadrant {in}', 'Start at 0, 0. Go right 3 and down 8. Which quadrant are you in? Type 1 for I, 2 for II, 3 for III, 4 for IV.', 'Right and down: quadrant 4.', 2],
      [2, 'Left 5, up 2 from (0, 0). Quadrant {in}', 'Start at 0, 0. Go left 5 and up 2. Which quadrant are you in? Type 1 for I, 2 for II, 3 for III, 4 for IV.', 'Left and up: quadrant 2.', 4],
      [5, '\u22127 + 12 = {in}', 'What is minus 7 plus 12?', '12 \u2212 7 = 5.', 19],
      [12, '8 \u2212 (\u22124) = {in}', 'What is 8 minus minus 4?', 'Take away a minus: add. 8 + 4 = 12.', 4],
      [9, '3x = 27. x = {in}', '3 x equals 27. What is x?', '27 \u00f7 3 = 9.', 24],
      [25, 'x + 15 = 40. x = {in}', 'x plus 15 equals 40. What is x?', '40 \u2212 15 = 25.', 55],
      [5, 'Floor \u22122, up 7. Floor {in}', 'The elevator is on floor minus 2. It goes up 7 floors. Which floor now?', '\u22122 + 7 = 5.', 9]]);
    X.SI2 = Q([
      [20, 'Moshe: $250 at 4%, 2 years. Interest = ${in}', 'Moshe saves 250 dollars in the bank at 4 percent a year. How much interest in 2 years?', 'One year: 4% of 250 = 10. \u00d7 2 = $20.', 10],
      [1590, 'Yaakov: $1,500 at 2%, 3 years. Total = ${in}', 'Yaakov saves 1,500 dollars in the bank at 2 percent a year. How much is there after 3 years?', 'Interest: 30 \u00d7 3 = 90. 1,500 + 90 = $1,590.', 90],
      [60, 'Bank: $1,000 at 3%, 2 years. Interest = ${in}', 'He saves 1,000 dollars in the bank at 3 percent a year. How much interest in 2 years?', 'One year: 30. \u00d7 2 = $60.', 30],
      [5, '$800 grows to $880 in 2 years. Rate = {in}%', 'His 800 dollars in the bank grew to 880 dollars in 2 years. What rate did the bank pay?', 'Interest 80. One year: 40. 40 of 800 = 5%.', 10],
      [5, '$400 at 5%. Years to earn $100 = {in}', 'He saves 400 dollars in the bank at 5 percent a year. How many years to earn 100 dollars?', 'One year: 20. 100 \u00f7 20 = 5 years.', 20],
      [9, '$600 at 3%, 6 months. Interest = ${in}', 'He saves 600 dollars in the bank at 3 percent a year. How much interest in 6 months?', 'One year: 18. Half a year: $9.', 18],
      [120, '$2,000 at 4%, 18 months. Interest = ${in}', 'He saves 2,000 dollars in the bank at 4 percent a year. How much interest in 18 months?', 'One year: 80. 18 months is 1.5 years: $120.', 80],
      [45, '15% of 300 = {in}', 'What is 15 percent of 300?', '10% is 30, 5% is 15. 30 + 15 = 45.', 15],
      [45, 'Dovid: $500 at 3%, 3 years. Interest = ${in}', 'Dovid saves 500 dollars in the bank at 3 percent a year. How much interest in 3 years?', 'One year: 15. \u00d7 3 = $45.', 15],
      [48, '$60 shirt, 20% off. Pay ${in}', 'A shirt costs 60 dollars. It is 20 percent off. How much does he pay?', '20% of 60 = 12. 60 \u2212 12 = $48.', 12],
      [8, 'Bank A 2%, bank B 3%. $400, 2 years. B pays ${in} more', 'He saves 400 dollars for 2 years. Bank A pays 2 percent a year, bank B pays 3 percent. How many dollars more does bank B pay?', 'A: 8 \u00d7 2 = 16. B: 12 \u00d7 2 = 24. 24 \u2212 16 = $8.', 24],
      [88, '$80, up 10%. New price ${in}', 'A price of 80 dollars goes up 10 percent. What is the new price?', '10% of 80 = 8. 80 + 8 = $88.', 90],
      [35, 'Maaser: 10% of $350 = ${in}', 'He gives maaser, 10 percent, of 350 dollars. How much is that?', '10% of 350 = $35.', 10]]);
    X.RD2 = Q([
      [5, '0.4545... = {in}/11', 'The decimal 0.454545, repeating, equals what over 11?', '45/99. Divide top and bottom by 9: 5/11.', 45],
      [18, '0.2777... = 5/{in}', 'The decimal 0.2777, repeating, equals 5 over what?', '\u00d7 100: 27.77..., \u00d7 10: 2.77... Take away: 25/90 = 5/18.', 20],
      [18, '0.0555... = 1/{in}', 'The decimal 0.0555, repeating, equals 1 over what?', '\u00d7 100: 5.55..., \u00d7 10: 0.55... Take away: 5/90 = 1/18.', 20],
      [33, '0.151515... = 5/{in}', 'The decimal 0.151515, repeating, equals 5 over what?', '15/99. Divide by 3: 5/33.', 99],
      [18, '0.3888... = 7/{in}', 'The decimal 0.3888, repeating, equals 7 over what?', '\u00d7 100: 38.88..., \u00d7 10: 3.88... Take away: 35/90 = 7/18.', 20],
      [33, '0.030303... = 1/{in}', 'The decimal 0.030303, repeating, equals 1 over what?', '3/99. Divide by 3: 1/33.', 30],
      [125, '1/8 = 0.{in} (it ends)', 'Write 1 eighth as a decimal. It ends.', '1 \u00f7 8 = 0.125.', 8],
      [75, '3/4 = 0.{in}', 'Write 3 quarters as a decimal.', '3 \u00f7 4 = 0.75.', 34],
      [35, '7/20 = 0.{in}', 'Write 7 twentieths as a decimal.', '7 \u00f7 20 = 0.35.', 7],
      [3, '0.6 = {in}/5', '0.6 equals what over 5?', '0.6 = 6/10 = 3/5.', 6],
      [7, '\u221a49 = {in}', 'What is the square root of 49?', '7 \u00d7 7 = 49.', 24],
      [4, 'Pie cut in 9. He eats 0.444... Pieces = {in}', 'A pie is cut into 9 pieces. He eats 0.444, repeating, of it. How many pieces?', '0.444... = 4/9. 4 of the 9 pieces.', 9]]);
    X.MV2 = Q([
      [2, 'Slide (\u22123, 4) right 5. New x = {in}', 'Slide the point minus 3, 4 right 5. What is the new x?', '\u22123 + 5 = 2.', 8],
      [2, 'Slide (\u22123, 8) down 6. New y = {in}', 'Slide the point minus 3, 8 down 6. What is the new y?', '8 \u2212 6 = 2.', 14],
      [2, 'Flip (6, \u22122) over the x-axis, then the y-axis. New y = {in}', 'Flip 6, minus 2 over the x-axis, then over the y-axis. What is the new y?', 'x-axis: (6, 2). y-axis: (\u22126, 2). y = 2.', 6],
      [5, 'Flip (\u22125, \u22127) over both axes. New x = {in}', 'Flip minus 5, minus 7 over the x-axis and then the y-axis. What is the new x?', 'Two flips make a half turn: (5, 7). x = 5.', 7],
      [180, 'Two quarter turns = {in}\u00b0', 'Two quarter turns make how many degrees?', '90 + 90 = 180\u00b0.', 90],
      [270, 'Three quarter turns = {in}\u00b0', 'Three quarter turns make how many degrees?', '90 \u00d7 3 = 270\u00b0.', 360],
      [5, 'A square of side 5 slides 4 right. Side = {in}', 'A square has sides of 5. It slides 4 to the right. How long is a side now?', 'A slide moves it. It does not change its size: 5.', 9],
      [40, 'A triangle with a 40\u00b0 angle is flipped. Angle = {in}\u00b0', 'A triangle has a 40 degree angle. It is flipped. What is that angle now?', 'A flip does not change angles: 40\u00b0.', 140],
      [6, '(\u22122, 6) quarter turn clockwise. New x = {in}', 'Turn the point minus 2, 6 a quarter turn clockwise about the point zero, zero. What is the new x?', '(x, y) becomes (y, \u2212x): (6, 2).', 2],
      [3, '(\u22124, \u22129) is in quadrant {in}', 'Which quadrant holds minus 4, minus 9?', 'Left and down: quadrant 3.', 4],
      [9, '(\u22123, 5) to (6, 5): {in} units', 'How far is it from minus 3, 5 to 6, 5?', 'Across zero: 3 + 6 = 9.', 3],
      [11, 'Tiles slide 3 right each time from x = 2. 4th tile x = {in}', 'A row of tiles starts at x = 2. Each tile slides 3 more to the right. Where is the 4th tile?', '2, 5, 8, 11.', 14]]);
    X.PA2 = Q([
      [110, 'Roof: 35\u00b0 and 35\u00b0 at the bottom. Top = {in}\u00b0', 'A roof is a triangle. Its two bottom angles are 35 degrees each. What is the top angle?', '180 \u2212 35 \u2212 35 = 110\u00b0.', 70],
      [155, 'A ramp makes 25\u00b0 with the floor. The other side = {in}\u00b0', 'A ramp meets the floor at 25 degrees. What is the angle on the other side, on the floor line?', 'A straight line is 180. 180 \u2212 25 = 155\u00b0.', 65],
      [65, 'Parallel tracks, a road at 65\u00b0. Alternate = {in}\u00b0', 'Two train tracks are parallel. A road crosses at 65 degrees. What is the alternate angle?', 'Alternate angles are equal: 65\u00b0.', 115],
      [60, 'Parallel shelves, a brace 120\u00b0. Same side, inside = {in}\u00b0', 'Two shelves are parallel. A brace makes 120 degrees with the top shelf. What is the inside angle on the same side, at the bottom shelf?', 'Same side, inside: 180 \u2212 120 = 60\u00b0.', 120],
      [52, 'Triangle: 90\u00b0 and 38\u00b0. Third = {in}\u00b0', 'A triangle has a 90 degree angle and a 38 degree angle. What is the third angle?', '180 \u2212 90 \u2212 38 = 52\u00b0.', 128],
      [60, '3 equal angles in a triangle. Each = {in}\u00b0', 'A triangle has 3 equal angles. How big is each?', '180 \u00f7 3 = 60\u00b0.', 90],
      [60, 'Outside 130\u00b0, one far inside 70\u00b0. Other = {in}\u00b0', 'The outside angle is 130 degrees. One far inside angle is 70. What is the other far inside angle?', '130 \u2212 70 = 60\u00b0.', 50],
      [30, 'Triangle angles x, 2x, 3x. x = {in}', 'A triangle has angles x, 2x and 3x. What is x?', '6x = 180. x = 30.', 60],
      [70, 'On a line: x and x + 40. x = {in}', 'Two angles on a straight line are x and x plus 40. What is x?', '2x + 40 = 180. 2x = 140. x = 70.', 110],
      [53, 'Square corner 90\u00b0, one part 37\u00b0. Other = {in}\u00b0', 'A square corner is 90 degrees. One part is 37. What is the other part?', '90 \u2212 37 = 53\u00b0.', 127],
      [30, '2x + 10 = 70. x = {in}', '2 x plus 10 equals 70. What is x?', '70 \u2212 10 = 60. 60 \u00f7 2 = 30.', 40],
      [90, 'Clock at 3:00. Angle = {in}\u00b0', 'At 3 o\'clock, what angle do the hands make?', '3 of 12 hours is a quarter turn: 90\u00b0.', 180]]);
    X.CS2 = Q([
      [160, 'Soup can: r = 4, h = 10. V = {in}\u03c0', 'A soup can has a radius of 4 and a height of 10. Its volume is how many pi?', '4 \u00d7 4 \u00d7 10 = 160\u03c0.', 80],
      [27, 'Ice cream cone: r = 3, h = 9. V = {in}\u03c0', 'An ice cream cone has a radius of 3 and a height of 9. Its volume is how many pi?', '3 \u00d7 3 \u00d7 9 = 81. \u00f7 3 = 27\u03c0.', 81],
      [36, 'A ball: d = 6. V = {in}\u03c0', 'A ball is 6 across. Its volume is how many pi?', 'r = 3. 27 \u00d7 4 \u00f7 3 = 36\u03c0.', 288],
      [18, 'Cone r 3, h 6, beside a cylinder (54\u03c0). Cone = {in}\u03c0', 'A cylinder with radius 3 and height 6 holds 54 pi. A cone with the same radius and height holds how many pi?', 'A cone is a third: 54 \u00f7 3 = 18\u03c0.', 54],
      [3, 'Cones fill a same-size cylinder. Cones = {in}', 'A cone and a cylinder have the same radius and height. How many cones of water fill the cylinder?', 'A cone is a third of the cylinder: 3 cones.', 1],
      [10, 'Cylinder V = 90\u03c0, r = 3. h = {in}', 'A cylinder holds 90 pi. Its radius is 3. How tall is it?', '3 \u00d7 3 = 9. 90 \u00f7 9 = 10.', 30],
      [144, 'Dome: half a ball, r = 6. V = {in}\u03c0', 'A dome is half a ball with radius 6. Its volume is how many pi?', 'Ball: 216 \u00d7 4 \u00f7 3 = 288. Half: 144\u03c0.', 288],
      [200, 'Water tower: d = 10, h = 8. V = {in}\u03c0', 'A water tower is a cylinder 10 across and 8 tall. Its volume is how many pi?', 'r = 5. 5 \u00d7 5 \u00d7 8 = 200\u03c0.', 800],
      [120, 'Box 6 by 5 by 4. V = {in}', 'A box is 6 by 5 by 4. What is its volume?', '6 \u00d7 5 \u00d7 4 = 120.', 30],
      [150, 'Circle at the bottom: area 50. h = 3. V = {in}', 'A cylinder has a circle at the bottom with an area of 50. It is 3 tall. What is its volume?', 'The bottom times the height: 50 \u00d7 3 = 150.', 53],
      [9, '\u221a81 = {in}', 'What is the square root of 81?', '9 \u00d7 9 = 81.', 40],
      [8, 'Ball r 3 = 36\u03c0. Ball r 6 is {in} times bigger', 'A ball with radius 3 holds 36 pi. A ball with radius 6 holds how many times as much?', 'r is 2 times. 2 \u00d7 2 \u00d7 2 = 8 times.', 2]]);
    X.BP2 = Q([
      [81, 'Scores 62, 70, 75, 81, 85, 90, 98. Median = {in}', 'Test scores: 62, 70, 75, 81, 85, 90, 98. What is the median?', 'The 4th of 7: 81.', 75],
      [20, 'Scores 62, 70, 75, 81, 85, 90, 98. IQR = {in}', 'Test scores: 62, 70, 75, 81, 85, 90, 98. What is the interquartile range?', 'Q1 70, Q3 90. 90 \u2212 70 = 20.', 36],
      [49, 'Heights 52, 48, 55, 60, 50, 58, 49. Q1 = {in}', 'Heights in inches: 52, 48, 55, 60, 50, 58, 49. What is Q1?', 'In order: 48, 49, 50, 52, 55, 58, 60. Lower 3: 48, 49, 50. Q1 = 49.', 48],
      [22, 'Box A 60 to 82. Box B 70 to 85. More spread out: IQR = {in}', 'Class A has its box from 60 to 82. Class B has its box from 70 to 85. Which is more spread out? Type its IQR.', 'A: 82 \u2212 60 = 22. B: 85 \u2212 70 = 15. The wider box: 22.', 15],
      [60, 'Box plot 20, 35, 40, 55, 80. Range = {in}', 'A box plot shows 20, 35, 40, 55, 80. What is the range?', '80 \u2212 20 = 60.', 20],
      [40, 'Box plot 20, 35, 40, 55, 80. Half are at most {in}', 'A box plot shows 20, 35, 40, 55, 80. Half the data is at most what number?', 'The median: 40.', 55],
      [35, 'Box plot 20, 35, 40, 55, 80. A quarter are below {in}', 'A box plot shows 20, 35, 40, 55, 80. A quarter of the data is below what number?', 'Q1: 35.', 20],
      [7, 'Box plot 2, 6, 10, 13, 20. IQR = {in}', 'A box plot shows 2, 6, 10, 13, 20. What is the interquartile range?', '13 \u2212 6 = 7.', 18],
      [8, 'Mean of 4, 8, 9, 11 = {in}', 'What is the mean of 4, 8, 9 and 11?', '4 + 8 + 9 + 11 = 32. \u00f7 4 = 8.', 32],
      [5, 'Mode of 3, 5, 5, 7, 9 = {in}', 'What is the mode of 3, 5, 5, 7, 9?', 'Two are 5: the mode is 5.', 7],
      [18, 'Range of 12, 30, 18, 25 = {in}', 'What is the range of 12, 30, 18, 25?', '30 \u2212 12 = 18.', 13],
      [6, 'Rain days: 4, 9, 2, 7, 5, 11, 6. Median = {in}', 'Rain days each month: 4, 9, 2, 7, 5, 11, 6. What is the median?', 'In order: 2, 4, 5, 6, 7, 9, 11. The 4th: 6.', 7]]);
    X.TW2 = Q([
      [16, '36 like soccer, 20 in Grade 7. Grade 8 = {in}', '36 boys like soccer. 20 of them are in Grade 7. How many are in Grade 8?', 'The column adds to its total: 36 \u2212 20 = 16.', 56],
      [75, 'Grade 7: 30 of 40 ride bikes. Percent = {in}%', 'In Grade 7, 30 of the 40 boys ride bikes. What percent is that?', '30 \u00f7 40 \u00d7 100 = 75%.', 30],
      [40, 'Grade 8: 20 of 50 ride bikes. Percent = {in}%', 'In Grade 8, 20 of the 50 boys ride bikes. What percent is that?', '20 \u00f7 50 \u00d7 100 = 40%.', 20],
      [35, 'Bikes: Grade 7 75%, Grade 8 40%. 75 \u2212 40 = {in}', 'Grade 7: 75 percent ride bikes. Grade 8: 40 percent. How much bigger is the Grade 7 percent?', '75 \u2212 40 = 35.', 115],
      [55, 'Table total 90. Rows 35 and {in}', 'A table has 90 boys in all. One row has 35. How many in the other row?', '90 \u2212 35 = 55.', 125],
      [36, '48 chose the zoo, 12 in Grade 8. Grade 7 = {in}', '48 boys chose the zoo. 12 are in Grade 8. How many are in Grade 7?', '48 \u2212 12 = 36.', 60],
      [80, 'Pizza: Grade 7 24 of 30. Grade 8 16 of 20. Grade 8 % = {in}%', 'Grade 7: 24 of 30 chose pizza, 80 percent. Grade 8: 16 of 20 chose pizza. What percent in Grade 8?', '16 \u00f7 20 \u00d7 100 = 80%. Both grades: 80%. The grade does not change the choice.', 16],
      [75, '18 of 24 = {in}%', '18 out of 24 is what percent?', '18 \u00f7 24 = 3/4 = 75%.', 18],
      [36, '45% of 80 = {in}', 'What is 45 percent of 80?', '10% is 8. 40% is 32, 5% is 4. 32 + 4 = 36.', 45],
      [15, 'Zoo : museum = 3 : 5. 40 boys. Zoo = {in}', 'Zoo to museum is 3 to 5. There are 40 boys. How many chose the zoo?', '3 + 5 = 8 parts. 40 \u00f7 8 = 5. 3 \u00d7 5 = 15.', 24],
      [24, 'Grade 7 30 boys, Grade 8 20 boys. 30 + 20 = 50. Zoo 26. Museum = {in}', 'There are 50 boys. 26 chose the zoo. How many chose the museum?', '50 \u2212 26 = 24.', 76],
      [60, 'Grade 8: 12 of 20 chose the museum. Percent = {in}%', 'In Grade 8, 12 of the 20 boys chose the museum. What percent is that?', '12 \u00f7 20 \u00d7 100 = 60%.', 12],
      [30, '45 men at Mincha, 15 leave. Stay for Maariv = {in}', '45 men come to Mincha. 15 leave before Maariv. How many stay for Maariv?', '45 \u2212 15 = 30.', 60],
      [25, 'Of 80 boys, 20 play chess. Percent = {in}%', 'Of 80 boys, 20 play chess. What percent is that?', '20 \u00f7 80 \u00d7 100 = 25%.', 20],
      [44, 'Rows 18 and 26. Table total = {in}', 'One row of the table has 18 boys. The other has 26. How many boys in all?', '18 + 26 = 44.', 8],
      [50, 'Grade 7: 10 of 20 zoo. Grade 8: 15 of 30 zoo. Grade 8 % = {in}%', 'Grade 7: 10 of 20 chose the zoo. Grade 8: 15 of 30 chose the zoo. What percent in Grade 8?', '15 \u00f7 30 \u00d7 100 = 50%. Both grades: 50%. The grade does not change the choice.', 15],
      [65, 'Kiddush: 13 of 20 men want herring. Percent = {in}%', 'At the kiddush, 13 of the 20 men want herring. What percent is that?', '13 \u00f7 20 \u00d7 100 = 65%.', 13]]);
    function S(n) { return n < 0 ? '\u2212' + (-n) : String(n); }
    Object.keys(X).forEach(function (k) { EX7[k] = X[k]; });
    var at = function (id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return i + 1; throw new Error('Sky: no level ' + id); },
      lv = function (id, ch, skill, name) { return { id: id, ch: ch, op: 'ex', skill: skill, name: name, items: X[id] }; };
    L.splice(at('BX'), 0, lv('CH', 'c8', 'MATH.STAT.L08.02', 'Chance'), lv('CH2', 'c8', 'MATH.STAT.L08.02', 'Chance: stories'), lv('QU', 'c8', 'MATH.NUM.L07.05', 'Four quadrants'), lv('QU2', 'c8', 'MATH.NUM.L07.05', 'Four quadrants: stories'));
    L.splice(at('PC'), 0, lv('SI', 'c9', 'MATH.ALG.L08.06', 'Savings interest'), lv('SI2', 'c9', 'MATH.ALG.L08.06', 'Savings: stories'));
    L.splice(at('PY'), 0, lv('RD', 'c11', 'MATH.NUM.L09.04', 'Repeating decimals'), lv('RD2', 'c11', 'MATH.NUM.L09.04', 'Repeating decimals: harder'),
      lv('MV', 'c11', 'MATH.GEO.L09.01', 'Slide, flip, turn'), lv('MV2', 'c11', 'MATH.GEO.L09.01', 'Moves: two steps'), lv('PA', 'c11', 'MATH.GEO.L09.02', 'Parallel lines and triangles'), lv('PA2', 'c11', 'MATH.GEO.L09.02', 'Angles: stories'), lv('CS', 'c11', 'MATH.GEO.L09.04', 'Cones and balls'), lv('CS2', 'c11', 'MATH.GEO.L09.04', 'Volume: stories'),
      lv('BP', 'c11', 'MATH.STAT.L09.01', 'Box plots'), lv('BP2', 'c11', 'MATH.STAT.L09.01', 'Box plots: real data'), lv('TW', 'c11', 'MATH.STAT.L09.02', 'Two-way tables'), lv('TW2', 'c11', 'MATH.STAT.L09.02', 'Tables: stories')); })();
  /* M6 part 2 (2026-12-20, session_01Ub8m74rdbD4AdrvAk2kRrp): four more lessons open their game here. EQ (g1 eqs) in c1, OE (g2 num1) in c2,
     PT (g3 pat1) in c5, EL (g3 time3) in c7 (seat M2 builds the levels for its own new Grade 6-8 lessons). Each slip is the lesson's own mistake (its oops line). Whole-number answers only. */
  (function () {
  var X = '\u00d7', D = '\u00f7', M = '\u2212';
  /* rev3 pair: EQ is the lesson's own range (sums to 10, + on both sides, check it, fix it); EQ2 climbs (teens, take away, the blank first) */
  EX7.EQ = function () { var o = [];
    [[4, 3, 5], [6, 2, 3], [5, 4, 7], [3, 3, 2], [7, 1, 4], [2, 6, 5]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], s = a + b;
      o.push([s - c, 0, a + ' + ' + b + ' = ' + c + ' + {in}', a + ' plus ' + b + ' is the same as ' + c + ' plus what?', 'Both sides must be the same. ' + a + ' + ' + b + ' = ' + s + '. ' + c + ' + ' + (s - c) + ' = ' + s + ' too.', s]); });
    [[5, 3, 2], [6, 4, 7], [2, 7, 3], [4, 4, 6], [8, 1, 5], [3, 6, 1]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], s = a + b;
      o.push([s - c, 0, a + ' + ' + b + ' = {in} + ' + c, a + ' plus ' + b + ' is the same as what plus ' + c + '?', 'Both sides must be the same. ' + a + ' + ' + b + ' = ' + s + '. ' + (s - c) + ' + ' + c + ' = ' + s + ' too.', s]); });
    [[7, 3, 6, 4], [5, 4, 2, 7], [6, 2, 3, 5], [8, 2, 5, 5], [4, 5, 6, 3], [3, 4, 1, 6]].forEach(function (x) { var s = x[0] + x[1];
      o.push([s, 0, 'Check: ' + x[0] + ' + ' + x[1] + ' = ' + x[2] + ' + ' + x[3] + '. Each side = {in}', 'Is ' + x[0] + ' plus ' + x[1] + ' the same as ' + x[2] + ' plus ' + x[3] + '? How much is each side?', x[0] + ' + ' + x[1] + ' = ' + s + '. ' + x[2] + ' + ' + x[3] + ' = ' + s + '. The same: it is true.', s + x[2] + x[3]]); });
    [[8, 1, 4, 4], [6, 3, 5, 3], [7, 2, 4, 3], [5, 5, 6, 3], [4, 4, 3, 4], [6, 1, 2, 4]].forEach(function (x) { var s = x[0] + x[1], f = s - x[2];
      o.push([f, 0, x[0] + ' + ' + x[1] + ' = ' + x[2] + ' + ' + x[3] + ' is not true. Fix it: ' + x[0] + ' + ' + x[1] + ' = ' + x[2] + ' + {in}', 'This is not true. Change the last number so both sides are the same.', x[0] + ' + ' + x[1] + ' = ' + s + ', but ' + x[2] + ' + ' + x[3] + ' = ' + (x[2] + x[3]) + '. ' + x[2] + ' + ' + f + ' = ' + s + '.', x[3]]); });
    return o; };
  var M2 = '\u2212';
  EX7.EQ2 = function () { var o = [];
    [[6, 7, 8], [5, 8, 9], [9, 3, 7], [7, 7, 6], [8, 6, 5], [9, 9, 10]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], s = a + b;
      o.push([s - c, 0, a + ' + ' + b + ' = ' + c + ' + {in}', a + ' plus ' + b + ' is the same as ' + c + ' plus what?', 'Both sides must be the same. ' + a + ' + ' + b + ' = ' + s + '. ' + c + ' + ' + (s - c) + ' = ' + s + ' too.', s]); });
    [[12, 3, 4], [15, 6, 2], [14, 5, 6], [13, 4, 3], [17, 8, 5], [16, 7, 4]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], s = a - b;
      o.push([s - c, 0, a + ' ' + M2 + ' ' + b + ' = ' + c + ' + {in}', a + ' take away ' + b + ' is the same as ' + c + ' plus what?', 'Both sides must be the same. ' + a + ' ' + M2 + ' ' + b + ' = ' + s + '. ' + c + ' + ' + (s - c) + ' = ' + s + ' too.', s]); });
    [[2, 9, 5], [3, 8, 6], [4, 7, 2], [6, 6, 9], [5, 9, 8], [1, 9, 4]].forEach(function (x) { var a = x[0], b = x[1], c = x[2], s = a + b;
      o.push([s + c, 0, '{in} ' + M2 + ' ' + c + ' = ' + a + ' + ' + b, 'What take away ' + c + ' is the same as ' + a + ' plus ' + b + '?', 'Both sides must be the same. ' + a + ' + ' + b + ' = ' + s + '. ' + (s + c) + ' ' + M2 + ' ' + c + ' = ' + s + ' too.', s]); });
    return o; };
  /* rev3 pair: OE asks him to DECIDE odd or even, the lesson's three ways: pairs, counting by 2s, the ones digit. The slip: calling odd even. */
  EX7.OE = function () { var o = [];
    [[14, 17, 12], [9, 16, 10], [18, 20, 13], [6, 11, 8], [15, 4, 2], [12, 10, 19]].forEach(function (x) { var odd = x.filter(function (n) { return n % 2; })[0], ev = x.filter(function (n) { return !(n % 2); })[0];
      o.push([odd, 0, 'Which is odd? ' + x.join(', ') + '. Odd = {in}', 'Which number is odd: ' + x.join(', ') + '?', odd + ' makes ' + (odd - 1) / 2 + ' pairs and 1 left over: odd.', ev]); });
    [[15, 7], [11, 5], [17, 8], [13, 6], [19, 9], [9, 4]].forEach(function (x) {
      o.push([x[1], 0, x[0] + ' socks. Pairs = {in}', 'He has ' + x[0] + ' socks. How many pairs can he make?', x[0] + ' makes ' + x[1] + ' pairs and 1 left over. So ' + x[0] + ' is odd.', x[1] + 1]); });
    [[37, 52, 41], [63, 25, 48], [74, 39, 15], [21, 33, 86], [59, 90, 77], [45, 13, 68]].forEach(function (x) { var ev = x.filter(function (n) { return !(n % 2); })[0], odd = x.filter(function (n) { return n % 2; })[0];
      o.push([ev, 0, 'Which is even? ' + x.join(', ') + '. Even = {in}', 'Which number is even: ' + x.join(', ') + '?', 'Look at the ones: ' + ev % 10 + ' is even, so ' + ev + ' is even.', odd]); });
    [[6, 8, 10], [11, 13, 15], [14, 16, 18], [3, 5, 7], [12, 14, 16], [9, 11, 13]].forEach(function (x) {
      o.push([x[2] + 2, 0, 'Count by 2s: ' + x.join(', ') + ', {in}', 'Count by twos: ' + x.join(', ') + '. What comes next?', 'Add 2 each time: ' + x[2] + ' + 2 = ' + (x[2] + 2) + '. ' + (x[0] % 2 ? 'Odd' : 'Even') + ' numbers stay ' + (x[0] % 2 ? 'odd' : 'even') + '.', x[2] + 1]); });
    return o; };
  EX7.PT = function () { var o = [];
    [9, 6, 7, 8, 4, 12].forEach(function (k) {
      o.push([4 * k, 0, k + ', ' + 2 * k + ', ' + 3 * k + ', {in}', 'What comes next? ' + k + ', ' + 2 * k + ', ' + 3 * k + '.', 'The rule is add ' + k + ' each time: ' + 3 * k + ' + ' + k + ' = ' + 4 * k + '.', 4 * k + 1]); });
    [[5, 4], [3, 5], [7, 6], [2, 9], [10, 8], [4, 7]].forEach(function (x) { var a = x[0], d = x[1];
      o.push([a + 4 * d, 0, a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ' + (a + 3 * d) + ', {in}', 'What comes next? ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ' + (a + 3 * d) + '.', 'The rule is add ' + d + ': ' + (a + 3 * d) + ' + ' + d + ' = ' + (a + 4 * d) + '.', a + 3 * d + 1]); });
    [[3, 2], [5, 2], [2, 3], [4, 2], [1, 3], [6, 2]].forEach(function (x) { var a = x[0], r = x[1];
      o.push([a * r * r * r, 0, 'Rule ' + X + ' ' + r + ': ' + a + ', ' + a * r + ', ' + a * r * r + ', {in}', 'The rule is times ' + r + '. What comes after ' + a + ', ' + a * r + ', ' + a * r * r + '?', a * r * r + ' ' + X + ' ' + r + ' = ' + a * r * r * r + '. Not plus ' + r + '.', a * r * r + r]); });
    [[4, 4], [6, 5], [3, 7], [8, 6], [5, 9], [2, 8]].forEach(function (x) { var a = x[0], d = x[1];
      o.push([a + d, 0, a + ', {in}, ' + (a + 2 * d) + ', ' + (a + 3 * d), 'What number is missing? ' + a + ', blank, ' + (a + 2 * d) + ', ' + (a + 3 * d) + '.', (a + 2 * d) + ' to ' + (a + 3 * d) + ' is add ' + d + '. ' + a + ' + ' + d + ' = ' + (a + d) + '.', a + d + 1]); });
    return o; };
  EX7.EL = function () { var o = [], hm = function (h, m) { return h + ':' + (m < 10 ? '0' : '') + m; };
    [[3, 10, 4, 25], [2, 15, 3, 40], [9, 30, 10, 42], [1, 5, 2, 38], [4, 20, 5, 26], [11, 10, 12, 50]].forEach(function (x) { var t = (x[2] - x[0]) * 60 + x[3] - x[1];
      o.push([t, 0, hm(x[0], x[1]) + ' to ' + hm(x[2], x[3]) + '. Minutes = {in}', 'From ' + hm(x[0], x[1]) + ' to ' + hm(x[2], x[3]) + '. How many minutes?', 'To ' + hm(x[2], x[1]) + ' is 60 minutes. Then ' + (x[3] - x[1]) + ' more: 60 + ' + (x[3] - x[1]) + ' = ' + t + '.', (x[2] * 100 + x[3]) - (x[0] * 100 + x[1])]); });
    [[2, 40, 35], [6, 45, 32], [10, 50, 28], [3, 35, 50], [5, 55, 21], [8, 30, 42]].forEach(function (x) { var e = x[1] + x[2] - 60;
      o.push([e, 0, 'Starts ' + hm(x[0], x[1]) + ', lasts ' + x[2] + ' min. Ends ' + (x[0] + 1) + ':{in}', 'It starts at ' + hm(x[0], x[1]) + ' and lasts ' + x[2] + ' minutes. When does it end?', hm(x[0], x[1]) + ' + ' + (60 - x[1]) + ' min = ' + (x[0] + 1) + ':00. ' + x[2] + ' ' + M + ' ' + (60 - x[1]) + ' = ' + e + ' more.', x[1] + x[2]]); });
    [[1, 20], [1, 45], [2, 10], [1, 30], [2, 5], [1, 15]].forEach(function (x) { var t = x[0] * 60 + x[1];
      o.push([t, 0, x[0] + ' hr ' + x[1] + ' min = {in} min', x[0] + ' hour' + (x[0] > 1 ? 's' : '') + ' and ' + x[1] + ' minutes. How many minutes?', 'An hour is 60 minutes, not 100. ' + x[0] + ' ' + X + ' 60 = ' + x[0] * 60 + '. + ' + x[1] + ' = ' + t + '.', x[0] * 100 + x[1]]); });
    [[9, 45], [3, 50], [7, 35], [11, 40], [5, 25], [1, 55]].forEach(function (x) { var t = 60 - x[1];
      o.push([t, 0, hm(x[0], x[1]) + ' to ' + (x[0] + 1) + ':00. Minutes = {in}', 'From ' + hm(x[0], x[1]) + ' to ' + (x[0] + 1) + ' o\u2019clock. How many minutes?', 'An hour is 60 minutes: 60 ' + M + ' ' + x[1] + ' = ' + t + '.', 100 - x[1]]); });
    return o; };
  (function () { var at = function (id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return i + 1; throw new Error('Sky: no level ' + id); };
    L.splice(at('A7'), 0, { id: 'EQ', ch: 'c1', op: 'ex', skill: 'MATH.OPS.L02.08', name: 'Make it true', items: EX7.EQ },
      { id: 'EQ2', ch: 'c1', op: 'ex', skill: 'MATH.OPS.L02.08', name: 'Make it true: bigger', items: EX7.EQ2 });
    L.splice(at('FX'), 0, { id: 'OE', ch: 'c2', op: 'ex', skill: 'MATH.OPS.L03.11', name: 'Odd and even', items: EX7.OE });
    L.splice(at('MX'), 0, { id: 'PT', ch: 'c5', op: 'ex', skill: 'MATH.OPS.L04.10', name: 'Find the rule', items: EX7.PT });
    L.splice(at('UN'), 0, { id: 'EL', ch: 'c7', op: 'ex', skill: 'MATH.MEAS.L04.07', name: 'How long it takes', items: EX7.EL });
  })();
  })();
  var ans3 = sky.answer, duel3 = sky.duel;
  sky.answer = function (lv, d) { return EX7[lv] ? (d && isFinite(d[0]) ? Number(d[0]) : null) : ans3(lv, d); };
  sky.duel = function (lv, d) { if (!EX7[lv]) return duel3(lv, d);
    var r = Number(d[0]), opts = /^Which is/.test(String(d[2])) ? String(d[2]).split('.')[0].match(/\d+/g).map(Number) : [], c = opts.filter(function (x) { return x !== r; }).concat([d[5], r + 1, r - 1, r + 2, r - 2, r + 10]), seen = {}, pool = []; seen[r] = 1;   /* rev3: a 'Which is odd?' card offers its own three numbers */
    c.forEach(function (x) { if (x != null && x > 0 && Math.floor(x) === x && !seen[x]) { seen[x] = 1; pool.push(x); } });
    var out = { q: String(d[2]).replace('{in}', '?'), o: pool.slice(0, 3).map(String) };   /* the likely mistake first: it is the friend's wrong beam in Check the beam */
    if (!opts.length) out.o3 = deal3(r, d[5], /:\{in\}/.test(String(d[2])) ? 60 : 0);   /* a minutes field ('Ends 7:{in}'): every beam under 60 (sky-values-rev1 should-fix) */
    return out; };
  /* SKY-VALUES (2026-12-23, MONDAY 7 value habits): with the slip first and r + 1 always next, the right beam was the smallest of three in
     EL, AZ, FN, RT ... and the middle in PT, P7, F7 every time, so 'always the smallest' passed without the skill. The three beams of a
     Who's right? or Pick turn now put the right one smallest, middle or biggest about a third of the time each: the lesson's slip and a
     near miss (one off, two off, ten off) on the side that place needs. When the slip cannot sit there (it is bigger and the right one
     must be biggest), two near misses below stand in, so the place still gives nothing away; Check the beam keeps the slip. */
  function deal3(r, s, cap) {
    var ok = function (x) { return x != null && x > 0 && Math.floor(x) === x && x !== r && (!cap || x < cap); }, sh = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), q = a[i]; a[i] = a[j]; a[j] = q; } return a; };
    s = ok(Number(s)) ? Number(s) : null;
    var lo = sh([r - 1, r - 2, r - 10].filter(function (x) { return ok(x) && x !== s; })), hi = sh([r + 1, r + 2, r + 10].filter(function (x) { return ok(x) && x !== s; }));
    var ranks = [0, 1, 2].filter(function (k) { return lo.length + (s != null && s < r ? 1 : 0) >= k && hi.length + (s != null && s > r ? 1 : 0) >= 2 - k; });
    var k = ranks[Math.floor(Math.random() * ranks.length)], below = [], above = [];   /* k: how many wrong beams are shorter than the right one */
    if (s != null && (s < r ? k >= 1 : k <= 1)) (s < r ? below : above).push(s);
    while (below.length < k && lo.length) below.push(lo.shift());
    while (above.length < 2 - k && hi.length) above.push(hi.shift());
    var w = below.concat(above); if (s != null && w.indexOf(s) > 0) { w.splice(w.indexOf(s), 1); w.unshift(s); }
    return w.slice(0, 2).map(String); }
})();
var G = GC_GAMES.sky, BY = {}, ITEMS = {};
G.levels.forEach(function (l, i) { l.n = i; BY[l.id] = l; });
function items(id) { return ITEMS[id] || (ITEMS[id] = BY[id].items()); }
function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, '').trim(); }
function opOf(lv, d) { return d && (d[2] === '+' || d[2] === '-') ? d[2] : BY[lv].op; }
window.SKYBANK = {
  name: G.name, chapters: G.chapters, masters: G.masters, practices: G.practices,
  levels: G.levels.map(function (l) { var o = { id: l.id, n: l.n, ch: l.ch, op: l.op, skill: l.skill, name: l.name, unit: l.unit || 1 }; if (l.also) o.also = l.also; return o; }),
  level: function (id) { var l = BY[id]; return l ? { id: l.id, n: l.n, ch: l.ch, op: l.op, skill: l.skill, name: l.name, unit: l.unit || 1, count: items(id).length } : null; },
  /* what the screen may have: the fact's two numbers and its sign, never the answer (for +? the second number is the whole, which the
     question shows: "7 + ? = 10") */
  item: function (lv, i) { var d = BY[lv] && items(lv)[i]; if (!d) return null; var op = opOf(lv, d);
    if (op === 'ex') return { lv: lv, i: i, op: op, a: 0, b: 0, unit: d[0] >= 200 && d[0] % 100 === 0 ? 100 : d[0] > 150 && d[0] % 10 === 0 ? 10 : 1, kind: 'ex', t: d[2], s: d[3], w: d[4] };   /* a written-out fact: the card shows its words, not its answer */
    return { lv: lv, i: i, op: op, a: d[0], b: d[1], unit: BY[lv].unit || 1, kind: BY[lv].kind || '' }; },
  /* THE JUDGE: the only place that holds the rule */
  /* a "Who's right?" or "Pick the beam" turn: the right length and k near misses (the 1.0 Game Duel's misses), shuffled, so its place
     gives nothing away; THE JUDGE still decides the one he taps */
  choices: function (lv, i, k) { var d = BY[lv] && items(lv)[i], x = d ? G.duel(lv, d) : null, a = d ? G.answer(lv, d) : null; if (!x || a == null) return null;
    var o = ((k || 3) === 3 && x.o3 && x.o3.length === 2 ? x.o3 : x.o).slice(0, Math.max(1, (k || 3) - 1)).concat([String(a)]);   /* SKY-VALUES: three beams use the dealt set */
    var A = String(a), longest = o.every(function (v) { return v === A || v.length < A.length; });   /* G7c: the right beam is never the only long one */
    if (longest && o.length > 2 && !/^Which is/.test(String(d[2]))) { var n = Number(A), c = [n + 1, n - 1, n + 2, n - 2, n + 10, n - 10].map(String).filter(function (v) { return v.length === A.length && Number(v) > 0 && o.indexOf(v) < 0; });
      if (c.length) o[o.length - 2] = c[Math.floor(Math.random() * c.length)]; }
    if (lv === 'AT' || lv === 'AF') { var ok20 = function (v) { return Number(v) >= 0 && Number(v) <= 20; };   /* CORE-28: the add-to-20 levels keep every choice from 0 to 20 (23 or 25 are easy to rule out) */
      o = o.map(function (v) { if (ok20(v)) return v; var c = [1, -1, 2, -2, 3, -3].map(function (d) { return String(Number(A) + d); }).filter(function (w) { return ok20(w) && w !== A && o.indexOf(w) < 0; }); return c[0] || v; }); }
    for (var j = o.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = o[j]; o[j] = o[r]; o[r] = t; } return o; },
  slip: function (lv, i) { var d = BY[lv] && items(lv)[i]; return d && BY[lv].op === 'ex' && d[5] != null ? String(d[5]) : null; },   /* the lesson's own mistake on this card (rev3: the send-back fires when it comes twice) */
  judge: function (lv, i, sent) { var d = BY[lv] && items(lv)[i], a = d ? G.answer(lv, d) : null; if (a == null) return { ok: false, right: '' };
    return { ok: norm(sent) !== '' && norm(sent) === String(a), right: String(a) }; }
};
})();
