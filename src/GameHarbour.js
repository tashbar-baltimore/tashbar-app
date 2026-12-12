/* GameHarbour.js: THE HARBOUR PILOT, the server side (Games Sprint row G-E1X; design docs/games/designs/G-E1X.md).
   Grades 6-7 number facts. He pilots a cargo boat through the harbour to make the Erev Shabbos delivery: each right number is the channel he
   calls, and the boat goes through that gate. The page: src/GameHarbourUI.html (the world) on src/GameCoreUI.html (the core). Money, mastery and
   evidence: src/GameCore.js. Items are [a, b]; the level's op says what to do with them. answer() is the ONE right answer, re-checked on the
   server for every answer (decimals are rounded to 6 places, so 4.7 x 100 is 470, never 470.00000000000006).
   masters: only the GAME skills (docs/GAME-PLAN.md section 3): powers of ten (MATH.PV) and integer add and subtract (MATH.NUM). Decimals
   and money (MATH.FRAC, a BOTH unit) are recorded as evidence only. The chapters are the ladder's rungs in its order (src/Placement.js
   MATH_K8): FRAC.L06.02, PV.L06.01, NUM.L07.01; each level's items reach that rung's own check questions (the design page lists them). */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
(function () {
  function range(a, b, step) { var o = []; for (var i = a; i <= b; i += (step || 1)) o.push(i); return o; }
  function plus(o, more) { var k = {}; o.forEach(function (d) { k[d.join(',')] = 1; }); more.forEach(function (d) { if (!k[d.join(',')]) o.push(d); }); return o; }   /* the lesson's own check examples, always in the set */
  function clean(x) { return Number(Number(x).toFixed(6)); }   /* 0.1 + 0.2 and 4.7 * 100: the plain decimal a boy would write */
  var POW = 'MATH.PV.L06.01', INT = 'MATH.NUM.L07.01', FDP = 'MATH.FRAC.L06.02';
  var L = [
    /* chapter 1, The Tide Gauge: decimals to hundredths, and money (MATH.FRAC.L06.02, "Decimal Dollars") */
    { id: 'D1', ch: 'c1', op: 'f.', skill: FDP, name: 'Fractions to decimals', items: function () { var o = []; range(1, 9).forEach(function (n) { for (var r = 0; r < 5; r++) o.push([n, 10]); });   /* tenths come up about a third of the time, next to the hundredths they look like (5/10 and 5/100) */ range(1, 99).forEach(function (n) { o.push([n, 100]); }); return o; } },
    { id: 'D2', ch: 'c1', op: 'h', skill: FDP, name: 'How many hundredths?', items: function () { var o = []; range(1, 9).forEach(function (n) { for (var r = 0; r < 5; r++) o.push([clean(n / 10), 0]); });   /* 0.3 is 30 hundredths, the one boys get wrong: about a third of the time */ range(1, 99).forEach(function (n) { if (n % 10) o.push([clean(n / 100), 0]); }); return o; } },
    { id: 'D3', ch: 'c1', op: 'm', skill: FDP, name: 'Dollars and cents', items: function () { var o = []; range(1, 20).forEach(function (d) { range(1, 99).forEach(function (c) { if (c % 7 === d % 7) o.push([d, c]); if (c % 14 === (d + 5) % 14) o.push([d, 100 + c]); }); }); return plus(o, [[7, 78], [5, 25], [9, 87], [5, 7], [12, 5], [3, 60], [12, 0], [7, 178], [5, 107], [9, 140], [12, 100]]);   /* [d, 100 + c] is the lesson's second kind: "$7.78 is 7 dollars and how many hundredths?" (78); [12, 0] and [12, 100] are $12.00 */   /* d dollar bills, then c cents as dimes and pennies (no dimes: 5.07, the trap); he writes the total in dollars, the lesson's own kind */ } },
    /* chapter 2, The Crane Docks: times and divide by 10, 100 and 1000 (MATH.PV.L06.01, "Power of Ten") */
    { id: 'K1', ch: 'c2', op: '×', skill: POW, name: 'Times 10, 100 and 1000', items: function () { var o = []; range(2, 99).forEach(function (n) { [10, 100, 1000].forEach(function (p) { o.push([n, p]); }); }); return o; } },
    { id: 'K2', ch: 'c2', op: '÷', skill: POW, name: 'Divide by 10, 100, 1000', items: function () { var o = []; range(2, 99).forEach(function (n) { [10, 100, 1000].forEach(function (p) { o.push([n * p, p]); }); }); return o; } },
    { id: 'K3', ch: 'c2', op: '×', skill: POW, name: 'Decimals × 10, 100, 1000', items: function () { var o = []; range(1, 99).forEach(function (t) { if (t % 10) [10, 100, 1000].forEach(function (p) { o.push([clean(t / 10), p]); }); }); range(101, 999).forEach(function (h) { if (h % 10 && h % 7 === 3) [10, 100, 1000].forEach(function (p) { o.push([clean(h / 100), p]); }); }); range(100, 999).forEach(function (t) { if (t % 10 && t % 13 === 5) [10, 100, 1000].forEach(function (p) { o.push([clean(t / 10), p]); }); }); return plus(o, [[56.4, 10], [7.46, 100], [9.09, 1000], [29.5, 1000]]); } },
    { id: 'K4', ch: 'c2', op: '÷', skill: POW, name: 'Divide into decimals', items: function () { var o = []; range(11, 99).forEach(function (n) { if (n % 10) [10, 100].forEach(function (p) { o.push([n, p]); }); }); range(101, 999).forEach(function (n) { if (n % 10 && n % 11 === 4) [10, 100, 1000].forEach(function (p) { o.push([n, p]); }); }); range(1001, 9999).forEach(function (n) { if ((n % 10 && n % 53 === 7) || (n % 10 === 0 && n % 100 && n % 170 === 60)) [10, 100, 1000].forEach(function (p) { o.push([n, p]); }); }); return plus(o, [[647, 10], [4473, 10], [8951, 10], [5396, 1000], [5787, 1000], [8560, 1000]]); } },
    { id: 'K5', ch: 'c2', op: '×', skill: POW, name: 'Crates of 10, 100 and 1000', items: function () { var o = []; range(1, 99).forEach(function (c) { if (c % 10 && c % 3 === 1) [10, 100, 1000].forEach(function (p) { o.push([clean(c / 100), p]); }); }); return plus(o, [[0.59, 1000], [0.84, 1000]]); } },
    /* chapter 3, The Ice Channel: add and subtract integers, sea level is 0 (MATH.NUM.L07.01, "Integer Adventure") */
    { id: 'I1', ch: 'c3', op: '+', skill: INT, name: 'Add below zero', items: function () { var o = []; range(-15, 15).forEach(function (a) { range(-15, 15).forEach(function (b) { if ((a < 0 || b < 0) && (Math.abs(a) <= 10 || Math.abs(b) <= 10 || (a < 0) !== (b < 0))) o.push([a, b]); }); }); return o; } },
    { id: 'I2', ch: 'c3', op: '-', skill: INT, name: 'Subtract below zero', items: function () { var o = []; range(-15, 15).forEach(function (a) { range(-15, 15).forEach(function (b) { if ((a < 0 || b < 0 || a - b < 0) && (Math.abs(a) <= 10 || Math.abs(b) <= 10 || (a < 0) !== (b < 0))) o.push([a, b]); }); }); return o; } }
  ];
  var OP = {}; L.forEach(function (x) { OP[x.id] = x.op; });
  GC_GAMES.harbour = {
    id: 'harbour',
    name: 'The Harbour Pilot',
    levels: L,
    chapters: [
      { id: 'c1', name: 'The Tide Gauge' }, { id: 'c2', name: 'The Crane Docks' }, { id: 'c3', name: 'The Ice Channel' }
    ],
    answer: function (lv, d) {
      var a = Number(d && d[0]), b = Number(d && d[1]), op = OP[lv];
      if (!(isFinite(a) && isFinite(b))) return null;
      if (op === '+') return clean(a + b); if (op === '-') return clean(a - b); if (op === '×') return clean(a * b);
      if (op === '÷') return b ? clean(a / b) : null;
      if (op === 'f.') return b ? clean(a / b) : null;
      if (op === 'h') return clean(a * 100);   /* 0.3 is 30 hundredths */
      if (op === 'm') return b >= 100 ? b - 100 : clean(a + b / 100);   /* 7 dollar bills, 7 dimes and 8 pennies are $7.78 */
      return null;
    },
    target: function (grade, lv) { var b = grade != null && grade <= 5 ? 5000 : 4000, c = String(lv || '').charAt(0); return b + (c === 'K' || c === 'I' ? 2000 : lv === 'D1' || lv === 'D2' ? 1000 : 0); },   /* goal per level (core #1428): moving the crane's tiles or stepping the depth line takes longer than typing; the fill gauge a little; chapter tests (no level) are typed */
    masters: { 'MATH.PV.L06.01': ['K1', 'K2', 'K3', 'K4', 'K5'], 'MATH.NUM.L07.01': ['I1', 'I2'] }
  };
})();
