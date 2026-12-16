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
    { id: 'E1', ch: 'c3', op: '×', kind: 'groups', skill: 'MATH.OPS.L03.12', name: 'Equal groups of 2, 5, 10', items: function () { var o = []; [2, 5, 10].forEach(function (b) { range(1, 6).forEach(function (a) { o.push([a, b]); }); }); return o; } },
    { id: 'H1', ch: 'c3', op: '÷', kind: 'share', skill: 'MATH.OPS.L03.13', name: 'Fair shares', items: function () { var o = []; range(2, 5).forEach(function (b) { range(1, 5).forEach(function (q) { if (b * q <= 20) o.push([b * q, b]); }); }); return o; } });
  L.splice(at('D1'), 0, { id: 'D0', ch: 'c6', op: '÷', kind: 'share', skill: 'MATH.OPS.L04.07', name: 'Share or make groups', items: function () { var o = []; range(2, 6).forEach(function (b) { range(2, 8).forEach(function (q) { o.push([b * q, b]); }); }); return o; } });
  L.push({ id: 'TA', ch: 'c7', op: '×', kind: 'many', skill: 'MATH.OPS.L05.04', name: 'Times as many', items: function () { var o = []; range(2, 6).forEach(function (a) { range(3, 12).forEach(function (b) { o.push([a, b]); }); }); return o; } },
    { id: 'FP', ch: 'c7', op: '÷', kind: 'pair', skill: 'MATH.OPS.L05.11', name: 'Factor pairs', items: function () {
      /* a number with at least two factor pairs (not a single fact), each pair within 12 x 12 */
      var o = []; range(12, 72).forEach(function (n) { var fs = range(2, 12).filter(function (f) { return n % f === 0 && n / f >= 2 && n / f <= 12; });
        if (fs.length >= 3) fs.forEach(function (f) { o.push([n, f]); }); }); return o; } });
  sky.chapters.push({ id: 'c7', name: 'The Far Ridge' });
  /* 1.0's answer rule and duel, unchanged: a new level asks them as the 1.0 level with the same sign (C1 carries each fact's sign, as FX) */
  var SAME = { R1: 'M1', E1: 'M1', TA: 'M1', H1: 'D1', D0: 'D1', FP: 'D1', C1: 'FX', MQ: 'M1', MT: 'M1', M11: 'M1', M12: 'M1', MZ: 'M1', D9: 'D1', DZ: 'D1' }, ans = sky.answer, duel = sky.duel;
  sky.answer = function (lv, d) { return ans(SAME[lv] || lv, d); };
  sky.duel = function (lv, d) { return duel(SAME[lv] || lv, d); };
  sky.masters['MATH.OPS.L04.05'] = ['M4', 'M5', 'M6']; sky.masters['MATH.OPS.L04.11'] = ['MQ']; sky.masters['MATH.OPS.L04.12'] = ['D1']; sky.masters['MATH.OPS.L04.13'] = ['D9']; sky.masters['MATH.OPS.L04.08'] = ['MT']; sky.masters[G4] = ['M11', 'M12', 'MZ', 'DZ']; ['R1', 'E1', 'H1', 'D0', 'TA', 'FP'].forEach(function (id) { var x = L[at(id)]; sky.masters[x.skill] = [id]; });
})();
var G = GC_GAMES.sky, BY = {}, ITEMS = {};
G.levels.forEach(function (l, i) { l.n = i; BY[l.id] = l; });
function items(id) { return ITEMS[id] || (ITEMS[id] = BY[id].items()); }
function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, '').trim(); }
function opOf(lv, d) { return d && (d[2] === '+' || d[2] === '-') ? d[2] : BY[lv].op; }
window.SKYBANK = {
  name: G.name, chapters: G.chapters, masters: G.masters, practices: G.practices,
  levels: G.levels.map(function (l) { return { id: l.id, n: l.n, ch: l.ch, op: l.op, skill: l.skill, name: l.name, unit: l.unit || 1 }; }),
  level: function (id) { var l = BY[id]; return l ? { id: l.id, n: l.n, ch: l.ch, op: l.op, skill: l.skill, name: l.name, unit: l.unit || 1, count: items(id).length } : null; },
  /* what the screen may have: the fact's two numbers and its sign, never the answer (for +? the second number is the whole, which the
     question shows: "7 + ? = 10") */
  item: function (lv, i) { var d = BY[lv] && items(lv)[i]; return d ? { lv: lv, i: i, op: opOf(lv, d), a: d[0], b: d[1], unit: BY[lv].unit || 1, kind: BY[lv].kind || '' } : null; },
  /* THE JUDGE: the only place that holds the rule */
  /* a "Who's right?" or "Pick the beam" turn: the right length and k near misses (the 1.0 Game Duel's misses), shuffled, so its place
     gives nothing away; THE JUDGE still decides the one he taps */
  choices: function (lv, i, k) { var d = BY[lv] && items(lv)[i], x = d ? G.duel(lv, d) : null, a = d ? G.answer(lv, d) : null; if (!x || a == null) return null;
    var o = x.o.slice(0, Math.max(1, (k || 3) - 1)).concat([String(a)]);
    for (var j = o.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = o[j]; o[j] = o[r]; o[r] = t; } return o; },
  judge: function (lv, i, sent) { var d = BY[lv] && items(lv)[i], a = d ? G.answer(lv, d) : null; if (a == null) return { ok: false, right: '' };
    return { ok: norm(sent) !== '' && norm(sent) === String(a), right: String(a) }; }
};
})();
