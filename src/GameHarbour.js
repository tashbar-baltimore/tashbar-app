/* GameHarbour.js: THE HARBOUR PILOT, the server side (Games Sprint row G-E1X; design docs/games/designs/G-E1X.md).
   Grades 5-8 number facts. He pilots a cargo boat through the harbour to make the Erev Shabbos delivery: each right number is the channel he
   calls, and the boat goes through that gate. The page: src/GameHarbourUI.html (the world) on src/GameCoreUI.html (the core). Money, mastery and
   evidence: src/GameCore.js. Items are [a, b]; the level's op says what to do with them. answer() is the ONE right answer, re-checked on the
   server for every answer (decimals are rounded to 6 places, so 4.7 x 100 is 470, never 470.00000000000006).
   masters: only the GAME skills (docs/GAME-PLAN.md section 3): powers of ten (MATH.PV) and integer add and subtract (MATH.NUM). Mental
   add and subtract (MATH.OPS) and fraction, decimal and percent facts (MATH.FRAC, a BOTH unit) are recorded as evidence only. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
(function () {
  function range(a, b, step) { var o = []; for (var i = a; i <= b; i += (step || 1)) o.push(i); return o; }
  function clean(x) { return Number(Number(x).toFixed(6)); }   /* 0.1 + 0.2 and 4.7 * 100: the plain decimal a boy would write */
  var MENTAL = 'MATH.OPS.L05.03', POW = 'MATH.PV.L06.01', INT = 'MATH.NUM.L07.01', FDP = 'MATH.FRAC.L06.02';
  var B2 = [19, 28, 29, 37, 38, 39, 46, 48, 57, 59];
  var FR = [];   /* fractions with a short decimal and a whole percent: halves, quarters, fifths, tenths, twentieths, twenty-fifths */
  [2, 4, 5, 10, 20, 25].forEach(function (d) { range(1, d - 1).forEach(function (n) { if (d === 20 && n % 2 === 0) return; if (d === 25 && n > 6) return; FR.push([n, d]); }); });
  var L = [
    /* chapter 1, The Inner Harbour: mental add and subtract */
    { id: 'H1', ch: 'c1', op: '+', skill: MENTAL, name: 'Add a 2-digit and a 1-digit number', items: function () { var o = []; range(21, 89).forEach(function (a) { range(3, 9).forEach(function (b) { if (a % 10 + b >= 10) o.push([a, b]); }); }); return o; } },
    { id: 'H2', ch: 'c1', op: '+', skill: MENTAL, name: 'Add two 2-digit numbers', items: function () { var o = []; range(21, 79).forEach(function (a) { B2.forEach(function (b) { o.push([a, b]); }); }); return o; } },
    { id: 'H3', ch: 'c1', op: '-', skill: MENTAL, name: 'Take away a 2-digit number', items: function () { var o = []; range(41, 99).forEach(function (a) { B2.forEach(function (b) { if (a - b >= 2) o.push([a, b]); }); }); return o; } },
    /* chapter 2, The Crane Docks: times and divide by 10, 100 and 1000 */
    { id: 'K1', ch: 'c2', op: '×', skill: POW, name: 'Times 10, 100 and 1000', items: function () { var o = []; range(2, 99).forEach(function (n) { [10, 100, 1000].forEach(function (p) { o.push([n, p]); }); }); return o; } },
    { id: 'K2', ch: 'c2', op: '÷', skill: POW, name: 'Divide by 10, 100 and 1000', items: function () { var o = []; range(2, 99).forEach(function (n) { [10, 100, 1000].forEach(function (p) { o.push([n * p, p]); }); }); return o; } },
    { id: 'K3', ch: 'c2', op: '×', skill: POW, name: 'Decimals times 10 and 100', items: function () { var o = []; range(1, 99).forEach(function (t) { if (t % 10 === 0) return; [10, 100].forEach(function (p) { o.push([clean(t / 10), p]); }); }); return o; } },
    { id: 'K4', ch: 'c2', op: '÷', skill: POW, name: 'Divide into decimals', items: function () { var o = []; range(1, 99).forEach(function (n) { if (n % 10 === 0) return; [10, 100].forEach(function (p) { o.push([n, p]); }); }); return o; } },
    /* chapter 3, The Ice Channel: add and subtract integers (sea level is 0) */
    { id: 'I1', ch: 'c3', op: '+', skill: INT, name: 'Add below zero', items: function () { var o = []; range(-10, 10).forEach(function (a) { range(-10, 10).forEach(function (b) { if (a < 0 || b < 0) o.push([a, b]); }); }); return o; } },
    { id: 'I2', ch: 'c3', op: '-', skill: INT, name: 'Subtract below zero', items: function () { var o = []; range(-10, 10).forEach(function (a) { range(-10, 10).forEach(function (b) { if (a < 0 || b < 0 || a - b < 0) o.push([a, b]); }); }); return o; } },
    /* chapter 4, The Tide Gauge: fraction, decimal and percent facts */
    { id: 'T1', ch: 'c4', op: 'f%', skill: FDP, name: 'Fraction to percent', items: function () { return FR.slice(); } },
    { id: 'T2', ch: 'c4', op: 'f.', skill: FDP, name: 'Fraction to decimal', items: function () { return FR.slice(); } },
    { id: 'T3', ch: 'c4', op: '%.', skill: FDP, name: 'Percent to decimal', items: function () { return range(1, 99).filter(function (p) { return p % 5 === 0 || p < 10; }).map(function (p) { return [p, 100]; }); } }
  ];
  var OP = {}; L.forEach(function (x) { OP[x.id] = x.op; });
  GC_GAMES.harbour = {
    id: 'harbour',
    name: 'The Harbour Pilot',
    levels: L,
    chapters: [
      { id: 'c1', name: 'The Inner Harbour' }, { id: 'c2', name: 'The Crane Docks' }, { id: 'c3', name: 'The Ice Channel' }, { id: 'c4', name: 'The Tide Gauge' }
    ],
    answer: function (lv, d) {
      var a = Number(d && d[0]), b = Number(d && d[1]), op = OP[lv];
      if (!(isFinite(a) && isFinite(b))) return null;
      if (op === '+') return clean(a + b); if (op === '-') return clean(a - b); if (op === '×') return clean(a * b);
      if (op === '÷') return b ? clean(a / b) : null;
      if (op === 'f%') return b ? clean(a / b * 100) : null;
      if (op === 'f.' || op === '%.') return b ? clean(a / b) : null;
      return null;
    },
    target: function (grade) { return grade != null && grade <= 5 ? 5000 : 4000; },
    masters: { 'MATH.PV.L06.01': ['K1', 'K2', 'K3', 'K4'], 'MATH.NUM.L07.01': ['I1', 'I2'] }
  };
})();
