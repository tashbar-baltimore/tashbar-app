/* v2/app/games/yard/bank.js: THE BUILDERS' YARD 2.0, the levels and THE JUDGE (HoS 2026-12-15: games rebuilt in 2.0, "2.0 checking every answer").
   The item makers and the answer rule are 1.0's, copied UNCHANGED from src/GameYard.js (branch claude/work-game-G-E5-1, every answer worked
   two ways in tests/lib/gameyard.js and reviewed): chapter 1, The Stone Yard, the Grade 2 place-value rungs in ladder order (13 levels).
   The page gets items WITHOUT their key and asks YARDBANK.judge(level, item number, what he sent). */
(function () {
var GC_GAMES = {};
/* ===== 1.0 src/GameYard.js, unchanged from here ===== */
(function () {
  function range(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }
  function dig(n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; }
  function uniq(list) { var seen = {}, o = []; list.forEach(function (d) { var k = JSON.stringify(d); if (!seen[k]) { seen[k] = 1; o.push(d); } }); return o; }
  var PLACE = ['hundreds', 'tens', 'ones'];
  var BLD = 'MATH.PV.L03.02', STR = 'MATH.PV.L03.03', CMP = 'MATH.PV.L03.01', JMP = 'MATH.PV.L03.04';
  var NUMS = range(100, 999);

  function cmpItems() {
    var o = [];
    NUMS.forEach(function (n) {
      var d = dig(n), m;
      if (d[1] !== d[2]) { m = d[0] * 100 + d[2] * 10 + d[1]; o.push([n, m]); }          /* same digits, tens and ones swapped: 482, 428 */
      if (d[1] !== d[0] && d[1] !== 0) { m = d[1] * 100 + d[0] * 10 + d[2]; o.push([n, m]); }   /* hundreds and tens swapped: 319, 139 */
      if (n % 3 === 0) o.push([n, n - d[2] + (d[2] + 5) % 10]);                           /* only the ones differ: 756, 751 */
      if (n % 5 === 2) o.push([n, n]);                                                     /* the same load: = */
    });
    range(1, 8).forEach(function (h) { range(0, 9).forEach(function (x) { var a = h * 100 + 90 + x, b = (h + 1) * 100 + x; o.push([a, b], [b, a]); }); });   /* across a hundred: 199, 201 */
    o.push([756, 754], [319, 391], [507, 507], [199, 201], [308, 380], [482, 428]);        /* the lesson's own (MATH.PV.L03.01) */
    return uniq(o);
  }
  function orderItems() {
    var o = [], show = function (s, r) { return [s[(r) % 4], s[(r + 2) % 4], s[(r + 3) % 4], s[(r + 1) % 4]]; };
    range(0, 7).forEach(function (a) { range(a + 1, 8).forEach(function (b) { range(b + 1, 9).forEach(function (c) {
      var ds = [a, b, c], ps = [];
      [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].forEach(function (p) { if (ds[p[0]]) ps.push(ds[p[0]] * 100 + ds[p[1]] * 10 + ds[p[2]]); });
      ps.sort(function (x, y) { return x - y; });
      if (ps.length >= 4) { var s = ps.length === 4 ? ps : [ps[0], ps[1], ps[2], ps[3]]; o.push(show(s, (a + b + c) % 4)); if (ps.length === 6) o.push(show([ps[2], ps[3], ps[4], ps[5]], (a + c) % 4)); }
    }); }); });
    range(1, 8).forEach(function (h) { o.push(show([h * 100 + 89, h * 100 + 98, (h + 1) * 100 + 1, (h + 1) * 100 + 10], h % 4)); });   /* close to a new hundred */
    o.push([389, 893, 298, 398]);   /* the lesson's own: 298, 389, 398, 893 */
    return uniq(o);
  }
  function hasItems() {   /* tap the one load with 0 tens (305, not 350 or 530): the reverse of B3 */
    var o = [];
    NUMS.forEach(function (n) {
      var d = dig(n); if (d[0] === d[1] || d[1] === d[2] || d[0] === d[2] || (n % 9 && d[1] && d[2])) return;   /* every number with a 0 place (the lesson's centre), a ninth of the rest */
      var ps = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(function (q) { return [d[q[0]], d[q[1]], d[q[2]]]; }).filter(function (x) { return x[0]; });
      range(0, 2).forEach(function (p) {
        var w = ps.filter(function (x) { return x[p] !== d[p]; }).map(function (x) { return x[0] * 100 + x[1] * 10 + x[2]; });
        if (w.length >= 2) { var r = (n + p) % 3, s = [n, w[0], w[1]]; o.push([p, d[p], s[r], s[(r + 1) % 3], s[(r + 2) % 3]]); }
      });
    });
    o.push([1, 0, 350, 305, 530], [2, 2, 424, 442, 427]);   /* the lesson's own: 0 tens (305), 2 ones (442) */
    return uniq(o);
  }
  function hopItems() {   /* 179 to 189 was + 10: which digit changed, and up or down? */
    var o = [];
    NUMS.forEach(function (n) {
      var d = dig(n);
      if (n % 4 === 0 && d[2] !== 9) o.push([n, n + 1]);
      if (n % 4 === 1 && d[2] !== 0) o.push([n, n - 1]);
      if (n % 2 === 0 && d[1] !== 9) o.push([n, n + 10]);
      if (n % 2 === 1 && d[1] !== 0) o.push([n, n - 10]);
      if (n % 3 === 0 && n <= 899) o.push([n, n + 100]);
      if (n % 3 === 1 && n >= 200) o.push([n, n - 100]);
    });
    o.push([179, 189], [845, 835], [613, 513], [738, 638], [569, 559]);   /* the lesson's own */
    return uniq(o);
  }
  var L = [
    { id: 'B1', ch: 'c1', op: 'build', skill: BLD, name: 'Hundreds Blocks: build the number', items: function () { var o = []; NUMS.forEach(function (n) { o.push([n]); if (n % 2 === 0) o.push([n, 1]); }); return o; } },   /* [n, 1]: the order is only spoken, no numeral shown */
    { id: 'B2', ch: 'c1', op: 'place', skill: BLD, name: 'A 0 means none of that piece', items: function () { var o = []; NUMS.map(dig).forEach(function (d) { if (d[1] === 0 || d[2] === 0) { o.push(d); if (d[1] + d[2]) o.push(d.concat(1)); } }); return o; } },   /* [h, t, o, 1]: the 0 place is not said ("4 hundreds and 7 ones") */
    { id: 'B3', ch: 'c1', op: 'which', skill: BLD, name: 'Hundreds Blocks: which place is it?', items: function () { var o = []; NUMS.forEach(function (n) { var d = dig(n); if (d[0] !== d[1] && d[1] !== d[2] && d[0] !== d[2]) range(0, 2).forEach(function (p) { o.push([n, p]); }); }); return o; } },
    { id: 'B4', ch: 'c1', op: 'has', skill: BLD, name: 'Hundreds Blocks: find the place', items: hasItems },
    { id: 'E1', ch: 'c1', op: 'stretch', skill: STR, name: 'Stretch It Out: stretch it', items: function () { return NUMS.map(function (n) { return [n]; }); } },
    { id: 'E2', ch: 'c1', op: 'part', skill: STR, name: 'Stretch It Out: the missing part', items: function () { var o = []; NUMS.forEach(function (n) { range(0, 2).forEach(function (p) { if (n % 100 && dig(n)[p]) o.push([n, p]); }); }); return o; } },   /* M3 review: never a 0 part (the lesson leaves 0 parts out) */   /* no lone hundreds (300 = ?): a missing part always has another small part beside it */
    { id: 'E3', ch: 'c1', op: 'join', skill: STR, name: 'Stretch It Out: squeeze it back', items: function () { return NUMS.map(dig).filter(function (d) { return d[1] + d[2]; }); } },
    { id: 'C1', ch: 'c1', op: 'cmp', skill: CMP, name: 'Which load is bigger?', items: cmpItems },
    { id: 'C2', ch: 'c1', op: 'order', skill: CMP, name: 'Line up four loads', items: orderItems },
    { id: 'J1', ch: 'c1', op: 'jump', skill: JMP, name: '1 or 10 more or less', items: function () { var o = []; NUMS.forEach(function (n) { var t = dig(n)[1]; if (t !== 9) o.push([n, 10]); if (t !== 0) o.push([n, -10]); if (n % 9 === 0 && n % 10 !== 9) o.push([n, 1]); if (n % 9 === 4 && n % 10 !== 0) o.push([n, -1]); }); return uniq(o); } },
    { id: 'J2', ch: 'c1', op: 'jump', skill: JMP, name: '100 more, 100 less', items: function () { var o = []; NUMS.forEach(function (n) { if (n <= 899) o.push([n, 100]); if (n >= 200) o.push([n, -100]); }); return o; } },
    { id: 'J3', ch: 'c1', op: 'jump', skill: JMP, name: '10 more, 10 less: 395 + 10', items: function () { var o = []; NUMS.forEach(function (n) { var d = dig(n); if (d[1] === 9 && d[0] <= 8) o.push([n, 10]); if (d[1] === 0 && d[0] >= 2) o.push([n, -10]); if (d[2] === 9 && d[1] !== 9) o.push([n, 1]); if (d[2] === 0 && d[1] !== 0) o.push([n, -1]); }); return o; } },   /* also 179 + 1 = 180, 180 - 1 = 179: the lesson's own crossing by 1 */
    { id: 'J4', ch: 'c1', op: 'hop', skill: JMP, name: 'How much more or less was it?', items: hopItems }
  ];
  var OP = {}; L.forEach(function (x) { OP[x.id] = x.op; });
  function int3(x) { x = Number(x); return isFinite(x) && x === Math.floor(x) ? x : NaN; }
  GC_GAMES.yard = {
    id: 'yard',
    name: 'The Builders’ Yard',
    subj: 'Math',
    levels: L,
    chapters: [{ id: 'c1', name: 'The Stone Yard' }],
    answer: function (lv, d) {
      var op = OP[lv]; if (!op || !d || !d.length) return null;
      var a = int3(d[0]), b = int3(d[1]), c = int3(d[2]);
      if (op === 'build') return isNaN(a) ? null : String(a);
      if (op === 'place' || op === 'join') return isNaN(a + b + c) ? null : String(a * 100 + b * 10 + c);
      if (op === 'which') return isNaN(b) || !PLACE[b] ? null : PLACE[b];
      if (op === 'has') { var hit = [d[2], d[3], d[4]].filter(function (x) { return d[0] === 3 ? Number(x) === Number(d[1]) : dig(int3(x))[a] === b; });   /* K8: d[0] 3 = count the blocks, find the wagon with d[1] */ return hit.length === 1 ? String(hit[0]) : null; }
      if (op === 'stretch') { if (isNaN(a)) return null; return dig(a).map(function (x, i) { return x * [100, 10, 1][i]; }).filter(function (x) { return x; }).join(' + '); }
      if (op === 'hop') { if (isNaN(a + b)) return null; var k = b - a; return [1, -1, 10, -10, 100, -100].indexOf(k) < 0 ? null : (k > 0 ? '+' : '-') + Math.abs(k); }
      if (op === 'part') { if (isNaN(a) || !(b >= 0 && b <= 2)) return null; return String(dig(a)[b] * [100, 10, 1][b]); }
      if (op === 'cmp') return isNaN(a + b) ? null : a < b ? '<' : a > b ? '>' : '=';
      if (op === 'order') { var s = d.map(int3); if (s.length !== 4 || s.some(isNaN)) return null; return s.slice().sort(function (x, y) { return x - y; }).join(', '); }
      if (op === 'jump') return isNaN(a + b) ? null : String(a + b);
      return null;
    },
    /* the item in a teacher's plain words (the gap map's "Most missed this week") */
    show: function (lv, d) {
      var op = OP[lv]; if (!op || !d) return '';
      if (op === 'build') return 'Build ' + d[0];
      if (op === 'place') { var w = function (n, one, many) { return n + ' ' + (n === 1 ? one : many); }, ps = [w(d[0], 'hundred', 'hundreds'), w(d[1], 'ten', 'tens'), w(d[2], 'one', 'ones')];
        return d[3] ? ps.filter(function (x, i) { return d[i]; }).join(' and ') : ps.join(', '); }
      if (op === 'which') return 'The ' + String(d[0]).charAt(d[1]) + ' in ' + d[0] + ': which place?';
      if (op === 'has' && d[0] === 3) return 'Which wagon has ' + d[1] + '? ' + d.slice(2).join(', ');
      if (op === 'has') return 'Which has ' + d[1] + ' in the ' + PLACE[d[0]] + '? ' + d.slice(2).join(', ');
      if (op === 'stretch') return 'Stretch ' + d[0];
      if (op === 'hop') return d[0] + ' to ' + d[1] + ': which jump?';
      if (op === 'part') { var s = String(d[0]).split('').map(function (x, i) { return i === d[1] ? '?' : String(Number(x) * [100, 10, 1][i]); }).filter(function (x) { return x !== '0'; }); return d[0] + ' = ' + s.join(' + '); }   /* 0 parts are left out, as in the lesson (305 = 300 + 5), unless the ? is one */
      if (op === 'join') return [d[0] * 100, d[1] * 10, d[2]].filter(function (x) { return x; }).join(' + ');
      if (op === 'cmp') return d[0] + ' ☐ ' + d[1];
      if (op === 'order') return 'Smallest first: ' + d.join(', ');
      if (op === 'jump') return d[0] + (d[1] > 0 ? ' + ' : ' − ') + Math.abs(d[1]);
      return '';
    },
    target: function (grade) { return grade != null && grade <= 3 ? 9000 : 7000; },
    masters: { 'MATH.PV.L03.02': ['B1', 'B2', 'B3', 'B4'], 'MATH.PV.L03.03': ['E1', 'E2', 'E3'], 'MATH.PV.L03.01': ['C1', 'C2'], 'MATH.PV.L03.04': ['J1', 'J2', 'J3', 'J4'] }
  };
})();
/* ===== end of 1.0 code ===== */
/* 2.0 (2026-12-16, seat 2G): chapter c0, The Little Yard: the Level 1 rungs the Level 1 math lessons open (g1-math count20, tens1-4, addt, pv1).
   Each level is played with one of 1.0's own kinds and judged by 1.0's own rule for that kind (AS: the 1.0 level whose answer rule it uses),
   on numbers up to 120. No new answer rule is written here. */
(function (Y) {
  function range(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }
  var NUM = 'MATH.NUM.L02.01', PV = 'MATH.PV.L02.01', ADD = 'MATH.OPS.L02.10', CMP2 = 'MATH.PV.L02.02', TML = 'MATH.PV.L02.03', TKT = 'MATH.OPS.L02.11';
  var C0 = [
    { id: 'A1', ch: 'c0', op: 'jump', as: 'J1', skill: NUM, name: 'Count On: one more, ten more', items: function () {   /* 1 more up to 120; 10 more on whole tens and on numbers to 100 */
      var o = []; range(1, 119).forEach(function (n) { o.push([n, 1]); }); range(1, 10).forEach(function (t) { o.push([t * 10, 10]); }); range(11, 89).forEach(function (n) { if (n % 10) o.push([n, 10]); }); return o; } },
    { id: 'A2', ch: 'c0', op: 'build', as: 'B1', skill: PV, name: 'Tens and Ones: build the number', items: function () { var o = []; range(10, 99).forEach(function (n) { o.push([n]); if (n % 3 === 0) o.push([n, 1]); }); return o; } },
    { id: 'A3', ch: 'c0', op: 'place', as: 'B2', skill: PV, name: 'Tens and ones: build it from the words', items: function () { var o = []; range(1, 9).forEach(function (t) { range(0, 9).forEach(function (u) { o.push([0, t, u, 1]); }); }); return o; } },
    { id: 'A4', ch: 'c0', op: 'stretch', as: 'E1', skill: PV, name: 'Tens plus ones', items: function () { return range(11, 99).filter(function (n) { return n % 10; }).map(function (n) { return [n]; }); } },
    { id: 'A5', ch: 'c0', op: 'join', as: 'E3', skill: ADD, name: 'Add Tens and Ones', items: function () { var o = []; range(1, 9).forEach(function (t) { range(1, 9).forEach(function (u) { o.push([0, t, u]); }); }); return o; } },
    { id: 'A6', ch: 'c0', op: 'jump', as: 'J1', skill: ADD, name: 'Add On: 34 + 20, 34 + 5', items: function () {   /* a 2-digit load and whole tens or a few ones, no trade, sum below 100 (her Lesson 8) */
      var o = []; range(11, 89).forEach(function (n) { var t = Math.floor(n / 10), u = n % 10; range(1, 8 - t + 1).forEach(function (k) { if (t + k <= 9) o.push([n, k * 10]); }); range(1, 9 - u).forEach(function (k) { if (n % 3 === k % 3) o.push([n, k]); }); }); return o; } },
    { id: 'A7', ch: 'c0', op: 'cmp', as: 'C1', skill: CMP2, name: 'Compare two loads: >, < or =', items: function () {   /* 2-digit loads, tens first, then ones (her Lesson 16, g1-math/cmp) */
      var o = [];
      range(10, 99).forEach(function (n) { var t = Math.floor(n / 10), u = n % 10;
        if (u && u !== t) o.push([n, u * 10 + t]);                       /* the same digits swapped: 47, 74 */
        if (n % 3 === 0) o.push([n, t * 10 + (u + 4) % 10]);              /* only the ones differ: 56, 59 */
        if (n % 7 === 3) o.push([n, n]);                                  /* the same load: = */
        if (u >= 7 && t <= 8) { var x = (t + 1) * 10 + (u - 7); o.push(n % 2 ? [n, x] : [x, n]); }   /* across a ten: 29, 32 (and 32, 29) */
      });
      o.push([29, 32], [47, 74], [52, 52], [56, 59], [61, 58]);          /* the lesson's own */
      var seen = {}; return o.filter(function (x) { var k = x.join(','); if (seen[k]) return false; seen[k] = 1; return true; }); } },
    { id: 'A8', ch: 'c0', op: 'jump', as: 'J1', skill: TML, name: 'Ten more, ten less', items: function () {   /* put on or take off one beam; the blocks stay (her Lesson 17, g1-math/tenml) */
      var o = []; range(10, 99).forEach(function (n) { if (n <= 89) o.push([n, 10]); if (n >= 20) o.push([n, -10]); }); return o; } },
    { id: 'A9', ch: 'c0', op: 'jump', as: 'J1', skill: TKT, name: 'Take away tens: 70 − 30, 56 − 20', items: function () {   /* take off beams; the blocks stay (her Lesson 18, g1-math/takt) */
      var o = []; range(20, 99).forEach(function (n) { range(1, Math.floor(n / 10) - (n % 10 ? 0 : 1)).forEach(function (k) { if ((n + k) % 3 === 0 || n % 10 === 0) o.push([n, -10 * k]); }); }); return o; } }
    /* g1 pv1 "what a digit is worth" (fresh review F2): the lesson's page hunt as a load hunt. "Which load has a 4 worth 40?": three loads, the same digits, only one has
       that digit in that place (47, not 74 or 14). Judged by B4's rule (op 'has', place 1 tens, 2 ones) */
    , { id: 'AW', ch: 'c0', op: 'has', as: 'B4', skill: PV, name: 'What is the digit worth?', items: function () {
      var o = []; range(12, 98).forEach(function (n) { var t = Math.floor(n / 10), u = n % 10; if (!u || t === u) return;
        var p = n % 2 ? 1 : 2, x = p === 1 ? t : u, sw = u * 10 + t, other = p === 1 ? (((t + 2) % 9) + 1) * 10 + t : u * 10 + ((u + 2) % 9) + 1;
        if (other === n || other === sw || Math.floor(other / 10) === 0 || (p === 1 ? Math.floor(other / 10) === t : other % 10 === u)) return;
        var s = [n, sw, other], r = n % 3; o.push([p, x, s[r], s[(r + 1) % 3], s[(r + 2) % 3]]); }); return o; } }
  ];
  var AS = {}; C0.forEach(function (l) { AS[l.id] = l.as; });
  Array.prototype.unshift.apply(Y.levels, C0);
  Y.chapters.unshift({ id: 'c0', name: 'The Little Yard' });
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) { return ans(AS[lv] || lv, d); };
  Y.show = function (lv, d) { return shw(AS[lv] || lv, d); };
  Y.masters[NUM] = ['A1']; Y.masters[PV] = ['A2', 'A3', 'A4']; Y.masters[ADD] = ['A5', 'A6']; Y.masters[CMP2] = ['A7']; Y.masters[TML] = ['A8']; Y.masters[TKT] = ['A9'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-17, seat 2G, YARD-K): chapter c00, The Tiny Yard: the Kindergarten rungs the Level K math lessons open (g0-math count, teen, ten, join, take, tens).
   Blocks and beams only, numbers to 20 (tens to 90). K1, K2, K4, K5 use 1.0's own kinds and answer rules (AS). K3 (make ten) is played as 1.0's
   "which jump?" kind (J4: he puts blocks on until the wagon holds a beam, and the jump is read from what he did), but 1.0's rule takes only
   jumps of 1, 10 and 100, so K3 has the one small rule of its own: the jump from k to 10 is +(10 - k). */
(function (Y) {
  function range(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }
  var CNT = 'MATH.NUM.L01.02', MORE = 'MATH.NUM.L01.04', TEEN = 'MATH.NUM.L01.03', TEN = 'MATH.OPS.L01.04', JT = 'MATH.OPS.L01.02', TENS = 'MATH.NUM.L01.05';
  var C00 = [
    { id: 'K1', ch: 'c00', op: 'build', as: 'B1', skill: CNT, name: 'Count the blocks: 1 to 10', items: function () { return range(1, 10).map(function (n) { return [n]; }).concat(range(1, 10).map(function (n) { return [n, 1]; })); } },   /* shown, then spoken only (Listen!), so a run is 20 different orders */
    { id: 'K8', ch: 'c00', op: 'has', as: 'B4', skill: CNT, name: 'Find the wagon with 7', items: function () {   /* M3 review 3 (new, c00): three wagons with no signs; he counts each and taps the one with the number. Close numbers, so he must count */
      var o = []; range(3, 9).forEach(function (n) { var t = [n - 1, n, n + 1 > 9 ? n - 2 : n + 1], u = n > 4 && n < 8 ? [n - 2, n, n + 2] : null;   /* never 10 on a wagon: ten blocks show as a beam marked 10 */ [t, u].forEach(function (s, j) { if (!s) return; var r = (n + j) % 3; s = s.slice(r).concat(s.slice(0, r)); o.push([3, n].concat(s)); }); }); return o; } },
    /* K9 (seat MK-FIX, 2026-12-22): the game half of g0-math/more (more and less to 20: the biggest and the smallest). Four loads to 20, each with its sign;
       a teen load is one beam and some blocks, so 12 beats 9 because it has a whole ten (the lesson's mistake taught head-on). He lines them up, smallest first. */
    { id: 'K9', ch: 'c00', op: 'order', as: 'C2', skill: MORE, name: 'Line up the loads: 1 to 20', items: function () {
      var o = [], add = function (s) { s = s.filter(function (x, j) { return x >= 1 && x <= 20 && s.indexOf(x) === j; }); if (s.length !== 4) return; s.sort(function (x, y) { return x - y; }); var r = o.length % 4; o.push([s[(r) % 4], s[(r + 2) % 4], s[(r + 3) % 4], s[(r + 1) % 4]]); };
      range(1, 8).forEach(function (a) { add([a, a + 4, a + 10, a + 12]); });          /* 6 and 16: the same last digit, one has a ten */
      range(2, 9).forEach(function (a) { add([a, 9, 10 + a - 1, 20 - a]); });         /* 9 against the teens */
      range(11, 16).forEach(function (a) { add([a, a + 1, a + 3, a - 9]); });          /* close teens, and one small number */
      return o; } },
    { id: 'K2', ch: 'c00', op: 'build', as: 'B1', skill: TEEN, name: 'Ten and some more: 11 to 20', items: function () { return range(11, 20).map(function (n) { return [n]; }).concat(range(11, 20).map(function (n) { return [n, 1]; })); } },
    { id: 'K3', ch: 'c00', op: 'hop', as: 'K3', skill: TEN, name: 'Make a beam: what makes 10?', items: function () { return range(1, 9).map(function (k) { return [k, 10]; }); } },
    /* TEACH, PRACTICE, DEEPEN (fresh review F2): the put-together lesson (g0 join) and the take-away lesson (g0 take) each get their own level; K4 mixes both after them */
    { id: 'K6', ch: 'c00', op: 'jump', as: 'J1', skill: JT, name: 'Put together', items: function () {   /* within 10, then 10 and some more (the lesson counts on past 10) */
      var o = []; range(1, 9).forEach(function (a) { range(1, 10 - a).forEach(function (b) { o.push([a, b]); }); }); range(1, 9).forEach(function (b) { o.push([10, b]); }); return o; } },
    { id: 'K7', ch: 'c00', op: 'jump', as: 'J1', skill: JT, name: 'Take away', items: function () {   /* within 10: how many are left */
      var o = []; range(2, 10).forEach(function (a) { range(1, a - 1).forEach(function (b) { o.push([a, -b]); }); }); return o; } },
    { id: 'K4', ch: 'c00', op: 'jump', as: 'J1', skill: JT, name: 'Put together, take away', items: function () {   /* within 10: a + b, and a - b (1.0 writes a take-away jump as a minus number) */
      var o = []; range(1, 9).forEach(function (a) { range(1, 10 - a).forEach(function (b) { o.push([a, b]); }); range(1, a).forEach(function (b) { if (b < a) o.push([a, -b]); }); }); return o; } },
    { id: 'K5', ch: 'c00', op: 'jump', as: 'J1', skill: TENS, name: 'Count by tens', items: function () { return range(1, 9).map(function (t) { return [t * 10, 10]; }); } }
  ];
  var AS = {}; C00.forEach(function (l) { AS[l.id] = l.as; });
  Array.prototype.unshift.apply(Y.levels, C00);
  Y.chapters.unshift({ id: 'c00', name: 'The Tiny Yard' });
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) { if (lv === 'K3') return d[1] - d[0] > 0 ? '+' + (d[1] - d[0]) : null; return ans(AS[lv] || lv, d); };
  Y.show = function (lv, d) { if (lv === 'K3') return d[0] + ' and what make ' + d[1] + '?'; return shw(AS[lv] || lv, d); };
  Y.masters[CNT] = ['K1']; Y.masters[TEEN] = ['K2']; Y.masters[TEN] = ['K3']; Y.masters[JT] = ['K4']; Y.masters[TENS] = ['K5'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-17, seat 2G, YARD-3): the Grade 2 adding and subtracting rungs (g2-math add1, sub1, add4, sub2) in The Stone Yard (chapter c1).
   The wagon comes in with the first number; he puts on (or takes off) the second number's slabs, beams and blocks, and the pieces trade
   as real ones do (ten blocks snap into a beam, a beam breaks into ten blocks), so the regrouping is what he does with his hands.
   1.0's own "jump" kind and rule (J1: the answer is a + b); no new answer rule. */
(function (Y) {
  function range(a, b, st) { var o = []; for (var i = a; i <= b; i += (st || 1)) o.push(i); return o; }
  var A100 = 'MATH.OPS.L03.01', S100 = 'MATH.OPS.L03.07', A1K = 'MATH.OPS.L03.02', S1K = 'MATH.OPS.L03.09';
  var D = [
    { id: 'D1', ch: 'c1', op: 'jump', as: 'J1', skill: A100, name: 'Add within 100: 47 + 38', items: function () {   /* two 2-digit numbers, most with ten blocks to trade */
      var o = []; range(11, 89).forEach(function (a) { range(11, 89).forEach(function (b) { if (a + b <= 100 && b % 10 && (a * 7 + b * 3) % 11 === 0 && (a % 10 + b % 10 >= 10 || (a + b) % 6 === 0)) o.push([a, b]);   /* YARD-3A: 122 of 139 trade ten blocks for a beam */ }); }); return o; } },
    { id: 'D2', ch: 'c1', op: 'jump', as: 'J1', skill: S100, name: 'Subtract within 100: 52 − 27', items: function () {   /* most break a beam into ten blocks */
      var o = []; range(21, 100).forEach(function (a) { range(11, a - 1).forEach(function (b) { if (b % 10 && (a * 5 + b * 3) % 13 === 0 && (a % 10 < b % 10 || (a + b) % 6 === 0)) o.push([a, -b]);   /* YARD-3A: 131 of 156 break a beam */ }); }); return o; } },
    { id: 'D3', ch: 'c1', op: 'jump', as: 'J1', skill: A1K, name: 'Add within 1,000: 456 + 278', items: function () {
      var o = []; range(101, 899, 37).forEach(function (a) { range(101, 899, 41).forEach(function (b) { if (a + b <= 999 && (a % 10 + b % 10 >= 10 || a % 100 + b % 100 >= 100)) o.push([a, b]); }); }); o.push([456, 278], [199, 101], [390, 210]); return o; } },   /* fresh review F2 (add4): 3-digit + 3-digit, every one needs a trade */
    { id: 'D4', ch: 'c1', op: 'jump', as: 'J1', skill: S1K, name: 'Subtract within 1,000: 403 − 157', items: function () {   /* across zeros: a slab breaks into beams, a beam into blocks */
      var o = []; range(200, 1000, 37).forEach(function (a) { range(19, a - 1, 43).forEach(function (b) { o.push([a, -b]); }); }); o.push([403, -157], [300, -1], [500, -123]); return o; } }
  ];
  var AS = {}; D.forEach(function (l) { AS[l.id] = l.as; });
  Array.prototype.push.apply(Y.levels, D);
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) { return ans(AS[lv] || lv, d); };
  Y.show = function (lv, d) { return shw(AS[lv] || lv, d); };
  Y.masters[A100] = ['D1']; Y.masters[S100] = ['D2']; Y.masters[A1K] = ['D3']; Y.masters[S1K] = ['D4'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-17, seat 2G, YARD-3 step 2): chapter c2, The Quarry: Level 3 place value to 9,999 (g3-math/pv10k), with a fourth piece,
   the cube = 1000 (ten slabs make a cube). 1.0's own kinds and rules: build (B1: the answer is the number), compare (C1: <, >, =)
   and jump (J1: a + b) already judge whole numbers of any size, so no new answer rule is written here. */
(function (Y) {
  function range(a, b, st) { var o = []; for (var i = a; i <= b; i += (st || 1)) o.push(i); return o; }
  var PV4 = 'MATH.PV.L04.02';
  var Q = [
    { id: 'Q1', ch: 'c2', op: 'build', as: 'B1', skill: PV4, name: 'Build to 9,999: cubes, slabs, beams, blocks', items: function () {   /* zeros in every place, the lesson's own */
      var o = []; range(1003, 9999, 97).forEach(function (n) { o.push([n]); }); [2034, 3045, 4006, 5100, 6070, 7005, 8240, 1999, 9909, 3450].forEach(function (n) { o.push([n]); }); return o; } },
    { id: 'Q2', ch: 'c2', op: 'cmp', as: 'C1', skill: PV4, name: 'Compare to 9,999: >, < or =', items: function () {
      var o = []; range(1012, 9989, 211).forEach(function (n) { var d = String(n).split('').map(Number);
        o.push([n, Number([d[1] || 1, d[0], d[2], d[3]].join(''))]);   /* thousands and hundreds swapped: 3,815 and 8,315 */
        o.push([n, n + (n % 2 ? 90 : -9)]);                               /* only the tens or ones differ */
        if (n % 3 === 0) o.push([n, n]); });
      range(1, 8).forEach(function (t) { o.push([t * 1000 + 990, (t + 1) * 1000 + 9], [(t + 1) * 1000 + 9, t * 1000 + 990]); });   /* across a thousand: 2,990 and 3,009 */
      return o.filter(function (x) { return x[0] >= 1000 && x[1] >= 1000 && x[0] <= 9999 && x[1] <= 9999; }); } },
    { id: 'Q3', ch: 'c2', op: 'jump', as: 'J1', skill: PV4, name: '100 or 1000 more or less', items: function () {   /* a slab or a cube on or off; across a thousand */
      var o = []; range(1050, 9950, 173).forEach(function (n) { if (n + 100 <= 9999) o.push([n, 100]); if (n - 100 >= 1000) o.push([n, -100]); if (n + 1000 <= 9999) o.push([n, 1000]); if (n - 1000 >= 1000) o.push([n, -1000]); });
      o.push([2950, 100], [3050, -100], [6400, -1000]); return o.filter(function (x) { return x[0] + x[1] <= 9999; }); } }
  ];
  var AS = {}; Q.forEach(function (l) { AS[l.id] = l.as; });
  Array.prototype.push.apply(Y.levels, Q);
  Y.chapters.push({ id: 'c2', name: 'The Quarry' });
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) { return ans(AS[lv] || lv, d); };
  Y.show = function (lv, d) { return shw(AS[lv] || lv, d); };
  Y.masters[PV4] = ['Q1', 'Q2', 'Q3'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G): The Quarry's last two levels, for g3-math/est1 (MATH.PV.L04.01) and est2 (MATH.OPS.L04.03).
   R1, R2 'near': round v to the nearest ten (R1) or hundred (R2); d keeps the ten (hundred) below and above; he builds the rounded number on an
   empty wagon (YARD-R fix: never a two-wagon tap), and the card says the rule (ones/tens digit 5 or more: round up). R3 'est': round each number (tens for 2 digits, hundreds for 3), then add or take away; he builds the
   estimate on an empty wagon. Halfway numbers are left out of R3, as in est2's slips. The answer rule is written here, not taken from 1.0. */
(function (Y) {
  function range(a, b, st) { var o = []; for (var i = a; i <= b; i += (st || 1)) o.push(i); return o; }
  var RND = 'MATH.PV.L04.01', EST = 'MATH.OPS.L04.03';
  function rd(v, u) { return Math.floor(v / u) * u + (v % u >= u / 2 ? u : 0); }
  var R = [
    { id: 'R1', ch: 'c2', op: 'near', skill: RND, name: 'Round to the nearest ten', items: function () {   /* 2 and 3 digits; halfway (a 5) goes up */
      var o = []; range(11, 99).forEach(function (v) { if (v % 10) o.push([v, v - v % 10, v - v % 10 + 10]); });
      range(103, 989, 7).forEach(function (v) { if (v % 10) o.push([v, v - v % 10, v - v % 10 + 10]); }); return o; } },
    { id: 'R2', ch: 'c2', op: 'near', skill: RND, name: 'Round to the nearest hundred', items: function () {   /* the tens digit decides; 150 goes up; below 900, so no wagon holds a cube */
      var o = []; range(104, 899, 11).forEach(function (v) { if (v % 100) o.push([v, v - v % 100, v - v % 100 + 100]); }); [150, 250, 449, 451, 262, 349, 650, 709].forEach(function (v) { o.push([v, v - v % 100, v - v % 100 + 100]); }); return o; } },
    { id: 'R3', ch: 'c2', op: 'est', skill: EST, name: 'Estimate: round, then add or take away', items: function () {
      var o = [];
      range(21, 89, 3).forEach(function (a) { range(12, 79, 5).forEach(function (b) { if (a % 10 === 5 || b % 10 === 5) return;
        if ((a + b) % 2) { if (rd(a, 10) + rd(b, 10) <= 900) o.push([a, b, 10]); } else if (a > b && rd(a, 10) - rd(b, 10) > 0) o.push([a, -b, 10]); }); });
      range(120, 680, 23).forEach(function (a) { range(110, 480, 31).forEach(function (b) { if (a % 100 === 50 || b % 100 === 50) return;
        if ((a + b) % 2) { if (rd(a, 100) + rd(b, 100) <= 900) o.push([a, b, 100]); } else if (a > b && rd(a, 100) - rd(b, 100) > 0) o.push([a, -b, 100]); }); });
      o.push([312, 489, 100], [538, -207, 100], [48, 31, 10]); return o; } },
    /* TEACH, PRACTICE, DEEPEN (fresh review F2, est2): "is the answer about right?". Dov gives an answer; he builds his own estimate, then says if Dov's answer is close.
       Half of Dov's answers are right (always within one ten or hundred of the estimate); half are far off (3 or 4 tens or hundreds away), so the estimate decides, never a guess */
    { id: 'R4', ch: 'c2', op: 'est', skill: EST, name: 'Is it about right?', items: function () {
      var o = [], k = 0; BYR.R3.items().forEach(function (d, j) { if (j % 4) return; var u = d[2], t = d[0] + d[1], far = (k % 4 === 1 ? 3 : 4) * u * (k % 3 ? 1 : -1), c = k % 2 ? t + far : t; k++;
        if (c > 0) o.push([d[0], d[1], u, c]); }); return o; } }
  ];
  var BYR = {}; R.forEach(function (l) { BYR[l.id] = l; });
  Array.prototype.push.apply(Y.levels, R);
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) { if (lv === 'R1' || lv === 'R2') { var v = Number(d[0]), lo = Number(d[1]), hi = Number(d[2]); return isNaN(v + lo + hi) || v < lo || v > hi ? null : String(v - lo < hi - v ? lo : hi); }
    if (lv === 'R3' || lv === 'R4') { var u = Number(d[2]), a = Number(d[0]), b = Number(d[1]); if (!(u === 10 || u === 100) || isNaN(a + b)) return null; var e = rd(a, u) + (b < 0 ? -rd(-b, u) : rd(b, u)); return e > 0 ? String(e) : null; }
    return ans(lv, d); };
  Y.show = function (lv, d) { if (lv === 'R1' || lv === 'R2') return 'Round ' + d[0] + ' to the nearest ' + (lv === 'R1' ? 'ten' : 'hundred');
    if (lv === 'R3') return 'Estimate ' + d[0] + (d[1] < 0 ? ' − ' : ' + ') + Math.abs(d[1]);
    if (lv === 'R4') return 'Dov got ' + d[3] + ' for ' + d[0] + (d[1] < 0 ? ' − ' : ' + ') + Math.abs(d[1]) + '. Estimate. Is he close?'; return shw(lv, d); };
  Y.masters[RND] = ['R1', 'R2']; Y.masters[EST] = ['R3'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G, COMING-SOON step): four more Stone Yard (c1) levels, one per Level 2 lesson that ended on "Coming soon".
   D5 'hop' Count up (g2-math/add2, MATH.OPS.L03.08): the wagon comes in with a; he puts pieces on until it holds b, and the jump is read from
      what he did (as K3): the key is +(b - a). Blocks to the next ten trade into a beam, then beams: the lesson's own way (count up).
   D6 'sum' Add three numbers (add3, MATH.OPS.L03.05): two of the three make a ten in the ones (the lesson's trio); he builds the sum on an empty wagon.
   W1, W2 'sum' Story orders (word1 MATH.OPS.L03.06 within 100; word2 MATH.OPS.L03.10 within 1,000): d = [kind, a, b, who, what];
      kinds 0 more came (add), 1 some went away (take away), 2 how many more does one have (take away), 3 how many more he needs (take away).
      He builds the answer. The answer rule is written here; every story has one number for its answer. */
(function (Y) {
  function range(a, b, st) { var o = []; for (var i = a; i <= b; i += (st || 1)) o.push(i); return o; }
  var CU = 'MATH.OPS.L03.08', A3N = 'MATH.OPS.L03.05', WP1 = 'MATH.OPS.L03.06', WP2 = 'MATH.OPS.L03.10';
  var L = [
    { id: 'D5', ch: 'c1', op: 'hop', skill: CU, name: 'Count up: 47 + ? = 80', items: function () {
      var o = []; range(21, 68).forEach(function (a) { if (!(a % 10)) return; var t = Math.ceil(a / 10) * 10;
        if (a % 3 === 0) o.push([a, t + 20]); if (a % 3 === 1 && t + 30 <= 90) o.push([a, t + 30]);   /* to a ten: 43 to 70 */
        range(a + 15, 96, 7).forEach(function (b) { if (b % 10 && (a + b) % 5 === 0) o.push([a, b]); }); });   /* any: 36 to 82 */
      o.push([47, 80], [36, 82]); return o; } },
    /* TEACH, PRACTICE, DEEPEN (fresh review F2): Level 1's add3n and story stay within 20, so each has its own level before the Level 2 ones (same rules as D6 and W1) */
    { id: 'D7', ch: 'c0', op: 'sum', skill: A3N, name: 'Add three numbers to 20: find a ten', items: function () {
      var o = []; range(1, 9).forEach(function (u) { range(1, 9).forEach(function (z) { var x = u, y = 10 - u; if ((x + z) % 10 === 0 || (y + z) % 10 === 0 || x + y + z > 20) return;
        var k = (u + z) % 3; o.push(k === 0 ? [x, z, y] : k === 1 ? [z, x, y] : [x, y, z]); }); }); return o; } },
    { id: 'W3', ch: 'c0', op: 'sum', skill: WP1, name: 'Stories to 20: add or take away?', items: function () {
      var o = [], n = 0; range(4, 18).forEach(function (a) { range(2, 9).forEach(function (b) { var k = n % 4; n++;
        if (k && b >= a) return; if (!k && a + b > 20) return; o.push([k, a, b, n % 6, n % 5]); }); }); return o; } },
    { id: 'D6', ch: 'c1', op: 'sum', skill: A3N, name: 'Add three numbers: find a ten', items: function () {
      var o = []; range(1, 9).forEach(function (u) { range(1, 3).forEach(function (tx) { range(1, 3).forEach(function (ty) { range(11, 39, 3).forEach(function (z) {
        var x = tx * 10 + u, y = ty * 10 + (10 - u); if (z % 10 === 0 || (x + z) % 10 === 0 || (y + z) % 10 === 0 || x + y + z > 99) return;
        var k = (u + tx + ty + z) % 3; o.push(k === 0 ? [x, z, y] : k === 1 ? [z, x, y] : [x, y, z]); }); }); }); });   /* the ten pair is not always side by side */
      return o; } },
    { id: 'W1', ch: 'c1', op: 'sum', skill: WP1, name: 'Stories: add or take away?', items: function () {
      var o = [], n = 0; range(21, 68, 2).forEach(function (a) { range(11, 39, 3).forEach(function (b) { var k = n % 4; n++;
        if (k && b >= a - 9) return; if (!k && a + b > 99) return; o.push([k, a, b, n % 6, n % 5]); }); }); return o; } },
    { id: 'W2', ch: 'c1', op: 'sum', skill: WP2, name: 'Stories to 1,000', items: function () {
      var o = [], n = 0; range(128, 899, 37).forEach(function (a) { range(105, 799, 43).forEach(function (b) { var k = n % 4; n++;
        if (a % 10 === 0 || b % 10 === 0) return; if (k ? a - b < 100 : a + b > 999) return; o.push([k, a, b, n % 6, n % 5]); }); }); return o; } }
  ];
  var at = Y.levels.map(function (l) { return l.id; }).indexOf('D4') + 1;
  Array.prototype.splice.apply(Y.levels, [at, 0].concat(L));
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) {
    if (lv === 'D5') { var k = Number(d[1]) - Number(d[0]); return k > 0 ? '+' + k : null; }
    if (lv === 'D6' || lv === 'D7') return String(Number(d[0]) + Number(d[1]) + Number(d[2]));
    if (lv === 'W1' || lv === 'W2' || lv === 'W3') { var a = Number(d[1]), b = Number(d[2]), r = d[0] === 0 ? a + b : a - b; return r > 0 ? String(r) : null; }
    return ans(lv, d); };
  Y.show = function (lv, d) { if (lv === 'D5') return d[0] + ' + ? = ' + d[1]; if (lv === 'D6' || lv === 'D7') return d.join(' + '); if (lv === 'W1' || lv === 'W2' || lv === 'W3') return 'Story ' + d.join(','); return shw(lv, d); };
  ['W3', 'D7'].forEach(function (id) { var lv = Y.levels, i = -1, a = -1; lv.forEach(function (l, k) { if (l.id === id) i = k; }); var l = lv.splice(i, 1)[0]; lv.forEach(function (x, k) { if (x.id === 'A9') a = k; }); lv.splice(a + 1, 0, l); });   /* Level 1: in the Little Yard, after A9 */
  Y.masters[CU] = ['D5']; Y.masters[A3N] = ['D6']; Y.masters[WP1] = ['W1']; Y.masters[WP2] = ['W2'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G, COMING-SOON step 2): three more Quarry (c2) levels for Level 3 lessons that ended on "Coming soon", after R3.
   Q4 'jump' Add and take away to 10,000 (g3-math/col3, MATH.OPS.L04.14): the wagon comes in with a (to 9,999, cubes too); he puts on or takes off
      b's pieces and they trade (carry and borrow by hand); 1.0's jump rule (J1: a + b). One or two carries or trades, as in the lesson.
   Q5 'sum' Multiply by one digit (mul3, MATH.OPS.L04.15): '124 × 3'; he builds the product; the miss is the lesson's column way (RULES 18).
   Q6 'sum' Two-step story orders (word3, MATH.OPS.L04.09): d = [kind, x, y, z, who, what]; kinds 0 rows of, then more (x × y + z),
      1 boxes of, then uses some (x × y − z), 2 has x, gets y more, z wagons share (÷), 3 needs x, has y piles of z (x − y × z).
   Not yet: rem3 (divide with a remainder): two answers (each and left over) need their own move. */
(function (Y) {
  function range(a, b, st) { var o = []; for (var i = a; i <= b; i += (st || 1)) o.push(i); return o; }
  function carries(a, b) { var c = 0; while (a || b) { if (a % 10 + b % 10 > 9) c++; a = Math.floor(a / 10); b = Math.floor(b / 10); } return c; }
  function trades(a, b) { var c = 0; while (b) { if (a % 10 < b % 10) c++; a = Math.floor(a / 10); b = Math.floor(b / 10); } return c; }
  function mcarry(a, b) { var c = 0, k = 0; while (a) { var t = (a % 10) * b + c; if (t >= 10 && a >= 10) k++;   /* a real carry: never the last (leftmost) place */ c = Math.floor(t / 10); a = Math.floor(a / 10); } return k; }
  var COL = 'MATH.OPS.L04.14', MUL = 'MATH.OPS.L04.15', TWO = 'MATH.OPS.L04.09';
  var L = [
    { id: 'Q4', ch: 'c2', op: 'jump', as: 'J1', skill: COL, name: 'Add and take away to 10,000', items: function () {
      var o = []; range(1013, 6999, 211).forEach(function (a) { range(105, 2999, 173).forEach(function (b) { var c = carries(a, b); if (a + b < 10000 && c >= 1 && c <= 2) o.push([a, b]); }); });
      range(2104, 9876, 197).forEach(function (a) { range(120, a - 100, 211).forEach(function (b) { var t = trades(a, b); if (t >= 1 && t <= 2) o.push([a, -b]); }); }); return o; } },
    { id: 'Q5', ch: 'c2', op: 'sum', skill: MUL, name: 'Multiply by one digit: 124 × 3', items: function () {
      var o = []; range(12, 99, 3).concat(range(103, 499, 17)).forEach(function (a) { if (!(a % 10)) return; range(2, 9).forEach(function (b) { if (mcarry(a, b) >= 1 && !(a === 26 && b === 3)) o.push([a, b]); }); }); return o; } },
    { id: 'Q6', ch: 'c2', op: 'sum', skill: TWO, name: 'Two-step stories', items: function () {
      var o = [], n = 0;
      range(3, 6).forEach(function (x) { range(4, 9).forEach(function (y) { range(2, 9, 3).forEach(function (z) { n++; o.push([0, x, y, z, n % 6, n % 5]); n++; if (x * y - z >= 5) o.push([1, x, y, z + 1, n % 6, n % 5]); }); }); });
      range(3, 5).forEach(function (k) { range(4, 9).forEach(function (q) { range(2, 6, 2).forEach(function (b) { n++; o.push([2, k * q - b, b, k, n % 6, n % 5]); }); }); });
      range(3, 5).forEach(function (y) { range(4, 9).forEach(function (z) { range(3, 12, 4).forEach(function (r) { n++; o.push([3, y * z + r, y, z, n % 6, n % 5]); }); }); });
      return o; } }
  ];
  Array.prototype.push.apply(Y.levels, L);
  var AS = { Q4: 'J1' }, ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) {
    if (lv === 'Q4') return ans('J1', d);
    if (lv === 'Q5') return String(Number(d[0]) * Number(d[1]));
    if (lv === 'Q6') { var k = d[0], x = Number(d[1]), y = Number(d[2]), z = Number(d[3]), r = k === 0 ? x * y + z : k === 1 ? x * y - z : k === 2 ? (x + y) / z : x - y * z;
      return r > 0 && r === Math.floor(r) ? String(r) : null; }
    return ans(lv, d); };
  Y.show = function (lv, d) { if (lv === 'Q4') return shw('J1', d); if (lv === 'Q5') return d[0] + ' × ' + d[1]; if (lv === 'Q6') return 'Story ' + d.join(','); return shw(lv, d); };
  Y.masters[COL] = ['Q4']; Y.masters[MUL] = ['Q5']; Y.masters[TWO] = ['Q6'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G, COMING-SOON step 3): Level 4 lessons whose answers fit the Yard (to 9,999), in The Quarry (c2) after Q6.
   Q7 'sum' Multiply by tens and hundreds (g4-math/mul5a, MATH.OPS.L05.08): 6 × 40, 7 × 300, 30 × 40, 14 × 20; a fact, then the tens.
   Q8 'sum' Multiply up to 4 digits by 1 digit (mul5b, MATH.OPS.L05.01): products below 10,000; the column way (RULES 18).
   Q9 'sum' Two digits times two digits (mul5c, MATH.OPS.L05.09): row 1, row 2 (a 0 holds the ones), add; products below 10,000.
   X1 'sum' Brackets first (expr5, MATH.OPS.L05.13): d = [kind, ...]: 0 a − (b + c), 1 m × (b + c), 2 (x − s) ÷ d, 3 (a + b) × m,
      4 a × b + c × d, 5 a × b − c × d, 6 a − b + c (no brackets: left to right). Every value is a whole number above 0. */
(function (Y) {
  function range(a, b, st) { var o = []; for (var i = a; i <= b; i += (st || 1)) o.push(i); return o; }
  var M10 = 'MATH.OPS.L05.08', M1 = 'MATH.OPS.L05.01', M2 = 'MATH.OPS.L05.09', EXP = 'MATH.OPS.L05.13';
  var L = [
    { id: 'Q7', ch: 'c2', op: 'sum', skill: M10, name: 'Multiply by tens and hundreds: 30 × 40', items: function () {
      var o = []; range(2, 9).forEach(function (a) { range(2, 9).forEach(function (b) { o.push([a, b * 10]); if (a * b * 100 < 10000) o.push([a, b * 100]); if ((a + b) % 2 === 0) o.push([a * 10, b * 10]); }); });
      range(11, 49, 3).forEach(function (a) { range(2, 9, 3).forEach(function (b) { o.push([a, b * 10]); }); }); return o; } },
    { id: 'Q8', ch: 'c2', op: 'sum', skill: M1, name: 'Multiply up to 4 digits by 1 digit', items: function () {
      var o = []; range(1012, 4999, 113).forEach(function (a) { if (!(a % 10)) return; range(2, 9).forEach(function (b) { var c = 0, k = 0, x = a; while (x >= 10) { c = Math.floor(((x % 10) * b + c) / 10); if (c) k++; x = Math.floor(x / 10); } if (a * b < 10000 && k) o.push([a, b]); }); });   /* at least one carry */
      range(123, 987, 37).forEach(function (a) { if (a % 10) o.push([a, 2 + a % 8]); }); return o; } },
    { id: 'Q9', ch: 'c2', op: 'sum', skill: M2, name: 'Two digits times two digits', items: function () {
      var o = []; range(13, 98, 5).forEach(function (a) { range(12, 98, 7).forEach(function (b) { if (b % 10 && a % 10 && a * b < 10000) o.push([a, b]); }); }); return o; } },
    { id: 'X1', ch: 'c2', op: 'sum', skill: EXP, name: 'Do the ( ) first', items: function () {
      var o = [];
      range(2, 9).forEach(function (b) { range(2, 9, 2).forEach(function (c) { o.push([0, b + c + 3 + (b * c) % 25, b, c]); o.push([1, 2 + (b + c) % 8, b > 6 ? b - 4 : b, c > 6 ? c - 4 : c]); }); });
      range(2, 9).forEach(function (d) { range(2, 9, 3).forEach(function (q) { var sx = 2 + (d + q) % 7; o.push([2, d * q + sx, sx, d]); o.push([3, 2 + q % 6, 2 + d % 4, d > 6 ? d - 3 : d]); }); });
      range(2, 6).forEach(function (a) { range(3, 9, 2).forEach(function (b) { var c = 2 + (a + b) % 5, dd = 2 + (a * b) % 8; o.push([4, a, b, c, dd]); if (a * b > c * dd) o.push([5, a, b, c, dd]); }); });
      range(20, 60, 4).forEach(function (a) { o.push([6, a, 3 + a % 13, 3 + (a * 7) % 13]); });
      return o; } }
  ];
  Array.prototype.push.apply(Y.levels, L);
  function xv(d) { var k = d[0]; return k === 0 ? d[1] - (d[2] + d[3]) : k === 1 ? d[1] * (d[2] + d[3]) : k === 2 ? (d[1] - d[2]) / d[3] : k === 3 ? (d[1] + d[2]) * d[3]
    : k === 4 ? d[1] * d[2] + d[3] * d[4] : k === 5 ? d[1] * d[2] - d[3] * d[4] : d[1] - d[2] + d[3]; }
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) {
    if (lv === 'Q7' || lv === 'Q8' || lv === 'Q9') { var p = Number(d[0]) * Number(d[1]); return p > 0 && p < 10000 ? String(p) : null; }
    if (lv === 'X1') { var v = xv(d); return v > 0 && v === Math.floor(v) ? String(v) : null; }
    return ans(lv, d); };
  Y.show = function (lv, d) { if (/^Q[789]$/.test(lv)) return d[0] + ' × ' + d[1]; if (lv === 'X1') return 'Expr ' + d.join(','); return shw(lv, d); };
  Y.masters[M10] = ['Q7']; Y.masters[M1] = ['Q8']; Y.masters[M2] = ['Q9']; Y.masters[EXP] = ['X1'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G, COMING-SOON step 4): division with a left over, a new kind 'div' (two answers: how many each, how many left).
   The wagon holds the load to share; he writes the answer and the left over (the lessons' own 'q R r'). In The Quarry (c2).
   V1 Share and what is left (g3-math/rem3, MATH.OPS.L04.16): k wagons 3-6, each 3-9, 1 to k-1 left (rem3's trip).
   V2 Divide with a left over (g4-math/div5a, MATH.OPS.L05.10): div5a's trio (b 3-9, q 5-12, r 1 to b-1) and tens and hundreds (350 ÷ 5 = 70 R 0).
   V3 Long division (div5b, MATH.OPS.L05.02): div5b's kinds: 2-digit answers, 3-digit numbers with a left over, a 0 in the answer, 4-digit numbers. */
(function (Y) {
  function range(a, b, st) { var o = []; for (var i = a; i <= b; i += (st || 1)) o.push(i); return o; }
  var REM = 'MATH.OPS.L04.16', DVA = 'MATH.OPS.L05.10', DVB = 'MATH.OPS.L05.02';
  var L = [
    { id: 'V1', ch: 'c2', op: 'div', skill: REM, name: 'Share: each, and what is left', items: function () {
      var o = []; range(3, 6).forEach(function (k) { range(3, 9).forEach(function (q) { range(1, k - 1).forEach(function (r) { o.push([k * q + r, k]); }); }); }); return o; } },
    { id: 'V2', ch: 'c2', op: 'div', skill: DVA, name: 'Divide with a left over', items: function () {
      var o = []; range(3, 9).forEach(function (b) { range(5, 12).forEach(function (q) { range(1, b - 1, 2).forEach(function (r) { o.push([q * b + r, b]); }); }); });
      range(2, 9).forEach(function (b) { range(2, 9, 3).forEach(function (f) { o.push([b * f * 10, b]); if (b * f * 100 < 1000) o.push([b * f * 100, b]); }); }); return o; } },
    { id: 'V3', ch: 'c2', op: 'div', skill: DVB, name: 'Long division by one digit', items: function () {
      var o = []; range(2, 6).forEach(function (b) { range(12, Math.floor(99 / b), 5).forEach(function (q) { o.push([q * b, b]); }); });
      range(3, 9).forEach(function (b) { range(103, 997, 61).forEach(function (a) { if (a % b) o.push([a, b]); }); });
      range(2, 9).forEach(function (b) { [1, 3, 5, 7].forEach(function (h) { [2, 4, 8].forEach(function (u) { var a = (h * 100 + u) * b; if (a < 1000) o.push([a, b]); }); }); });   /* a 0 in the answer: 618 ÷ 3 = 206 */
      range(3, 9).forEach(function (b) { range(1013, 9876, 677).forEach(function (a) { o.push([a, b]); }); }); return o; } }
  ];
  Array.prototype.push.apply(Y.levels, L);
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) { if (/^V[123]$/.test(lv)) { var a = Number(d[0]), b = Number(d[1]); if (!(a > 0 && b > 1)) return null; return Math.floor(a / b) + ' R ' + a % b; } return ans(lv, d); };
  Y.show = function (lv, d) { if (/^V[123]$/.test(lv)) return d[0] + ' ÷ ' + d[1]; return shw(lv, d); };
  Y.masters[REM] = ['V1']; Y.masters[DVA] = ['V2']; Y.masters[DVB] = ['V3'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G): V4 What the left over means (g4-math/word5, MATH.OPS.L05.05): word5's three meanings in the yard, one number
   answers each: 0-1 one more is needed (wagons, round up: q + 1), 2-3 only full ones count (full boxes, hammers: q), 4-5 the left over is the
   answer (not in a stack, the short row: r). d = [kind, a, b, who]; b 4-9, q 3-9, r 1 to b-1 (word5's draw). He builds the answer ('sum'). */
(function (Y) {
  function range(a, b, st) { var o = []; for (var i = a; i <= b; i += (st || 1)) o.push(i); return o; }
  var WR = 'MATH.OPS.L05.05', n = 0;
  Y.levels.push({ id: 'V4', ch: 'c2', op: 'sum', skill: WR, name: 'What the left over means', items: function () {
    var o = []; range(4, 9).forEach(function (b) { range(3, 9).forEach(function (q) { range(1, b - 1, 2).forEach(function (r) { n++; o.push([n % 6, q * b + r, b, n % 5]); }); }); }); return o; } });
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) { if (lv === 'V4') { var a = Number(d[1]), b = Number(d[2]), q = Math.floor(a / b), r = a % b, k = Math.floor(d[0] / 2); if (!r) return null; return String(k === 0 ? q + 1 : k === 1 ? q : r); } return ans(lv, d); };
  Y.show = function (lv, d) { if (lv === 'V4') return 'Left over story ' + d.join(','); return shw(lv, d); };
  Y.masters[WR] = ['V4'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G, COMING-SOON): The Big Numbers, past 9,999 (g4-math pv5a-d, add5, sub5). Too big to build in blocks, so a new kind
   'big': he writes the number on one slip with the keypad (it shows its commas as he types). M3 lines up four big loads ('order').
   M1 Read and write to a million (pv5a, MATH.PV.L05.01): the words, he writes the digits; a 0 holds a place (305,060).
   M2 Each place is 10 times the next (pv5b, MATH.PV.L05.03): 0 [0, n, i, j] a digit that comes twice: the first is worth how many times the
      second (10, 100, 1,000); 1 [1, x] 10 times as much as x; 2 [2, n, i] what is this digit worth (a digit that comes once, so one answer).
   M3 Compare and order big numbers (pv5c, MATH.PV.L05.04): four 5- and 6-digit loads, the traps of the lesson (more digits; the same front digits).
   M4 Round big numbers (pv5d, MATH.PV.L05.02): d = [n, place]: nearest thousand, ten thousand or hundred thousand; a 5 rounds up.
   M5 Add in columns past 9,999 (add5, MATH.OPS.L05.03): two or more carries, sums below 100,000.
   M6 Take away in columns past 9,999 (sub5, MATH.OPS.L05.06): trades, and trades across zeros (100,000 − 63,482). */
(function (Y) {
  function range(a, b, st) { var o = []; for (var i = a; i <= b; i += (st || 1)) o.push(i); return o; }
  function carries(a, b) { var c = 0, k = 0; while (a || b) { var t = a % 10 + b % 10 + c; c = t >= 10 ? 1 : 0; k += c; a = Math.floor(a / 10); b = Math.floor(b / 10); } return k; }
  function trades(a, b) { var c = 0, k = 0; while (b || a) { var t = a % 10 - c - b % 10; c = t < 0 ? 1 : 0; k += c; a = Math.floor(a / 10); b = Math.floor(b / 10); } return k; }
  var P5A = 'MATH.PV.L05.01', P5B = 'MATH.PV.L05.03', P5C = 'MATH.PV.L05.04', P5D = 'MATH.PV.L05.02', AD5 = 'MATH.OPS.L05.03', SB5 = 'MATH.OPS.L05.06';
  var L = [
    { id: 'M1', ch: 'c2', op: 'big', skill: P5A, name: 'Big numbers: write it in digits', items: function () {
      var o = []; [12, 35, 40, 90, 108, 205, 340, 476, 608, 750].forEach(function (t) { [0, 6, 25, 60, 81, 309, 400, 960].forEach(function (u) { o.push([t * 1000 + u]); }); }); return o; } },
    { id: 'M2', ch: 'c2', op: 'big', skill: P5B, name: 'Each place is 10 times the next', items: function () {
      var o = [];
      [55320, 505120, 7007, 22104, 404215, 60016, 818250, 9190, 34831, 770412, 202561, 13310].forEach(function (n) { var c = String(n).split(''), g = c.filter(function (x) { return c.indexOf(x) !== c.lastIndexOf(x); })[0], i = c.indexOf(g), j = c.lastIndexOf(g);
        if (c.filter(function (x) { return x === g; }).length === 2) o.push([0, n, i, j]); });   /* the digit that comes twice: the first one is worth how many times the second? */
      [45, 73, 305, 450, 608, 730, 1250, 3050, 4800, 9070].forEach(function (x) { o.push([1, x, 0]); });
      [472315, 38160, 905247, 61734, 250, 586203, 74019, 316582].forEach(function (n) { String(n).split('').forEach(function (c, i, a) { if (c !== '0' && a.indexOf(c) === a.lastIndexOf(c)) o.push([2, n, i]); }); });
      return o; } },
    { id: 'M3', ch: 'c2', op: 'order', skill: P5C, name: 'Line up four big loads', items: function () {
    /* the same kinds of near numbers the hand-made sets use: two digits swapped, a zero moved, the number with one digit more or less */
    function bigSets() { var o = [], seen = {}; [31425, 52017, 70350, 46802, 93140, 28507, 60431, 84260, 15903, 77015, 40926, 63580, 25140, 98301, 51270, 36048, 82905, 47160, 19830, 65402].forEach(function (n, k) {
      var s = String(n), sw = s.charAt(0) + s.charAt(2) + s.charAt(1) + s.slice(3), z = s.slice(0, 2) + '0' + s.slice(2, 4), up = s + String(k % 9 + 1);
      var set = [n, Number(sw), Number(z), k % 2 ? Number(up) : Number(s.slice(0, 4))].filter(function (x, i, a) { return a.indexOf(x) === i; });
      if (set.length === 4 && !seen[set.join()]) { seen[set.join()] = 1; o.push(set); } }); return o; }
      return [[102300, 98450, 120300, 99999], [45210, 45120, 452100, 41520], [306000, 360000, 36000, 300600], [89999, 102000, 98000, 100200], [75432, 75342, 754320, 74532],
        [210500, 201500, 21050, 250100], [64000, 640000, 60400, 64400], [99100, 100900, 91900, 109900], [123456, 132456, 12345, 123465], [50050, 55000, 500500, 50500],
        [87600, 86700, 870600, 80760], [400040, 404000, 40400, 440000]].concat(bigSets()); } },   /* fresh review F2 (pv5c): 12 orders were too few; more sets made the same way (swap two digits, move a zero, one digit more) */
    { id: 'M4', ch: 'c2', op: 'big', skill: P5D, name: 'Round big numbers', items: function () {
      var o = []; [38650, 46825, 45500, 92718, 64381, 27049, 85500, 349620, 715280, 503999, 168450, 81962, 455000, 230705, 649999].forEach(function (n) { [3, 4, 5].forEach(function (p) { if (Math.pow(10, p) < n && n % Math.pow(10, p) && Math.round(n / Math.pow(10, p)) * Math.pow(10, p) < 1000000) o.push([n, p]); }); }); return o; } },
    { id: 'M5', ch: 'c2', op: 'big', skill: AD5, name: 'Add in columns past 9,999', items: function () {
      var o = []; range(10475, 68990, 4183).forEach(function (a) { range(2648, 38597, 3317).forEach(function (b) { if (a + b < 100000 && carries(a, b) >= 2) o.push([a, b]); }); }); return o; } },
    { id: 'M6', ch: 'c2', op: 'big', skill: SB5, name: 'Take away in columns past 9,999', items: function () {
      var o = []; [100000, 50000, 30004, 70200, 40000, 60035].forEach(function (a) { range(12357, Math.min(a - 1000, 63482), 4729).forEach(function (b) { if (b < a) o.push([a, b]); }); });
      range(23514, 91234, 5411).forEach(function (a) { range(6758, 48769, 3907).forEach(function (b) { if (b < a && trades(a, b) >= 2) o.push([a, b]); }); }); return o; } }
  ];
  Array.prototype.push.apply(Y.levels, L);
  var ans = Y.answer, shw = Y.show;
  function rnd(n, p) { var t = Math.pow(10, p); return Math.floor(n / t + 0.5) * t; }   /* a 5 rounds up */
  Y.answer = function (lv, d) {
    if (lv === 'M1') return String(d[0]);
    if (lv === 'M2') { if (d[0] === 0) return String(Math.pow(10, d[3] - d[2])); if (d[0] === 1) return String(d[1] * 10); var c = String(d[1]); return String(Number(c.charAt(d[2])) * Math.pow(10, c.length - 1 - d[2])); }
    if (lv === 'M3') { var m3 = d.map(Number); if (m3.length !== 4 || m3.some(isNaN) || new Set(m3).size !== 4) return null; return m3.slice().sort(function (x, y) { return x - y; }).join(', '); }
    if (lv === 'M4') return String(rnd(d[0], d[1]));
    if (lv === 'M5') return String(d[0] + d[1]);
    if (lv === 'M6') return String(d[0] - d[1]);
    return ans(lv, d); };
  Y.show = function (lv, d) { if (/^M[1-6]$/.test(lv)) return lv + ' ' + d.join(','); return shw(lv, d); };
  Y.masters[P5A] = ['M1']; Y.masters[P5B] = ['M2']; Y.masters[P5C] = ['M3']; Y.masters[P5D] = ['M4']; Y.masters[AD5] = ['M5']; Y.masters[SB5] = ['M6'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G, COMING-SOON): Level 5 multiply and divide (g5-math mul6, div6a, div6b), in The Quarry.
   N1 Multiply by a 2-digit number in two rows (mul6, MATH.OPS.L06.01): 2-4 digits × 2 digits, he writes the product ('big'); miss: row 1, row 2, add.
   V5 Divide by a 2-digit number (div6a, MATH.OPS.L06.06): a 2-digit divisor, a 1-digit answer, a left over or none ('div'); miss: guess with tens, then check.
   V6 Long division by a 2-digit number (div6b, MATH.OPS.L06.02): 3- and 4-digit numbers, 2- and 3-digit answers, a 0 in the answer; miss: one place at a time. */
(function (Y) {
  var M6 = 'MATH.OPS.L06.01', D6A = 'MATH.OPS.L06.06', D6B = 'MATH.OPS.L06.02';
  var L = [
    { id: 'N1', ch: 'c2', op: 'big', skill: M6, name: 'Multiply in two rows', items: function () {
      var o = []; [24, 46, 78, 125, 346, 208, 517, 693, 1234, 2075, 3608].forEach(function (a) { [12, 23, 36, 45, 58, 64, 87, 31].forEach(function (b) { if (a * b < 1000000) o.push([a, b]); }); }); return o; } },
    { id: 'V5', ch: 'c2', op: 'div', skill: D6A, name: 'Divide by a 2-digit number', items: function () {
      var o = []; [14, 17, 19, 21, 23, 28, 32, 37, 41, 46, 52, 58, 63, 67, 72, 78, 84, 89].forEach(function (b) { for (var q = 2; q <= 9; q++) o.push([b * q + (q * 7 + b) % b, b]); }); return o; } },
    { id: 'V6', ch: 'c2', op: 'div', skill: D6B, name: 'Long division by a 2-digit number', items: function () {
      var o = []; [12, 15, 18, 24, 25, 32, 36, 45, 48, 64].forEach(function (b, k) { [104, 36, 40, 125, 207, 58, 90, 316, 23, 160, 74, 309].forEach(function (q, j) { var r = (j + k) % 3 ? 0 : (q + b) % b, a = b * q + r; if (a < 10000) o.push([a, b]); }); }); return o; } }
  ];
  Array.prototype.push.apply(Y.levels, L);
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) {
    if (lv === 'N1') return String(d[0] * d[1]);
    if (lv === 'V5' || lv === 'V6') { var a = Number(d[0]), b = Number(d[1]); if (!(a > 0 && b > 9)) return null; return Math.floor(a / b) + ' R ' + a % b; }
    return ans(lv, d); };
  Y.show = function (lv, d) { if (lv === 'N1') return d[0] + ' × ' + d[1]; if (lv === 'V5' || lv === 'V6') return d[0] + ' ÷ ' + d[1]; return shw(lv, d); };
  Y.masters[M6] = ['N1']; Y.masters[D6A] = ['V5']; Y.masters[D6B] = ['V6'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G, COMING-SOON): Level 5-6 expressions, equations, big place value and factors, in The Quarry; he writes each answer ('big').
   X2 Words and expressions (g5-math/expr6, MATH.OPS.L06.07): [kind, ...]: 0 'twice the sum of a and b'; 1 'c less than the product of a and b';
      2 order 1 is a + b = S, order 2 is m × (a + b) (m times as big, not worked out again); 3 order 2 is (a + b) + m.
   X3 Order of operations (ord6, MATH.OPS.L06.05): ( ) and [ ], then × and ÷ left to right, then + and − left to right.
   Z1 Find the letter (eq6, MATH.OPS.L06.08): n − a = b, a + n = c, k × n = c, n ÷ k = c.
   M7 To the billions, and powers of ten (pv6a, MATH.PV.L06.01): a × 10^p, a ÷ 10^p, billions in words to digits.
   G1 GCF and LCM (g6-math/gcf7, MATH.NUM.L07.02). */
(function (Y) {
  var EX = 'MATH.OPS.L06.07', OR = 'MATH.OPS.L06.05', EQ = 'MATH.OPS.L06.08', PB = 'MATH.PV.L06.01', GL = 'MATH.NUM.L07.02';
  var L = [
    { id: 'X2', ch: 'c2', op: 'big', skill: EX, name: 'Words into expressions', items: function () {
      var o = []; [[6, 4], [12, 8], [25, 15], [7, 9], [30, 18], [14, 6]].forEach(function (p, i) { [2, 3, 4].forEach(function (m) { o.push([0, p[0], p[1], m]); }); o.push([1, p[0] % 9 + 3, p[1] % 7 + 4, i + 5]); });
      [[329, 58], [41, 55], [120, 36], [207, 93], [64, 32], [85, 15]].forEach(function (p) { [3, 4, 5, 10].forEach(function (m) { o.push([2, p[0], p[1], m]); o.push([3, p[0], p[1], m]); }); }); return o; } },
    { id: 'X3', ch: 'c2', op: 'big', skill: OR, name: '( ) first, then × ÷, then + −', items: function () {
      var o = []; [[18, 2, 45], [7, 3, 9], [40, 6, 8], [15, 4, 12], [100, 5, 6], [9, 8, 7]].forEach(function (t) { o.push([0, t[0], t[1], t[2]]); });
      [[36, 6, 3], [48, 8, 2], [60, 5, 4], [72, 9, 6], [90, 10, 7], [24, 4, 5]].forEach(function (t) { o.push([1, t[0], t[1], t[2]]); });
      [[3, 10, 8, 2], [4, 12, 9, 5], [5, 20, 7, 3], [6, 15, 10, 4], [2, 30, 12, 6], [7, 9, 6, 1]].forEach(function (t) { o.push([2, t[0], t[1], t[2], t[3]]); });
      [[40, 8, 6, 3], [27, 9, 4, 2], [50, 10, 6, 7], [33, 3, 9, 1], [64, 8, 8, 5], [45, 15, 10, 4]].forEach(function (t) { o.push([3, t[0], t[1], t[2], t[3]]); });
      [[50, 12, 4, 3], [80, 20, 5, 6], [99, 18, 6, 2], [70, 36, 9, 4], [65, 30, 6, 5], [40, 16, 8, 7]].forEach(function (t) { o.push([4, t[0], t[1], t[2], t[3]]); });
      [[6, 4, 3, 5], [8, 7, 6, 2], [9, 9, 4, 8], [12, 5, 7, 3], [11, 6, 5, 9], [7, 8, 3, 6]].forEach(function (t) { o.push([5, t[0], t[1], t[2], t[3]]); }); return o; } },
    { id: 'Z1', ch: 'c2', op: 'big', skill: EQ, name: 'Find the letter', items: function () {
      var o = []; [[248, 365], [127, 86], [530, 270], [64, 199], [315, 485], [76, 58], [409, 216], [93, 147], [255, 380], [118, 604], [47, 95], [362, 279]].forEach(function (p) { o.push([0, p[0], p[1]]); o.push([1, p[0], p[0] + p[1]]); });
      [[6, 14], [8, 12], [4, 25], [7, 13], [9, 16], [5, 36], [3, 48], [12, 11], [6, 17], [8, 15], [4, 32], [7, 19], [9, 14], [11, 13]].forEach(function (p) { o.push([2, p[0], p[0] * p[1]]); o.push([3, p[0], p[1]]); }); return o; } },
    { id: 'M7', ch: 'c2', op: 'big', skill: PB, name: 'To the billions, and powers of ten', items: function () {
      var o = []; [52, 46, 7, 350, 81, 9, 125, 3].forEach(function (a) { [2, 3, 4, 6].forEach(function (p) { o.push([0, a, p]); }); });
      [7, 52, 46, 3, 80, 125].forEach(function (a) { [2, 3, 6].forEach(function (p) { o.push([1, a * Math.pow(10, p), p]); }); });
      [4006000000, 3040000000, 2500300000, 7000050000, 1200000000, 9008000000, 5030200000, 6000400000].forEach(function (n) { o.push([2, n]); }); return o; } },
    { id: 'G1', ch: 'c2', op: 'big', skill: GL, name: 'GCF and LCM', items: function () {
      var o = []; [[12, 18], [24, 36], [60, 48], [16, 40], [27, 45], [14, 35], [18, 30], [32, 48], [20, 50], [21, 28], [36, 54], [42, 56], [15, 25], [28, 42], [30, 45], [16, 24], [35, 49], [40, 64], [22, 33], [26, 39]].forEach(function (p) { o.push([0, p[0], p[1]]); });
      [[4, 6], [6, 8], [9, 12], [10, 15], [8, 12], [6, 10], [4, 10], [12, 18], [5, 7], [3, 8], [6, 9], [8, 10], [3, 5], [4, 9], [6, 15], [10, 12], [5, 6], [9, 6], [12, 16], [7, 4]].forEach(function (p) { o.push([1, p[0], p[1]]); }); return o; } }
  ];
  Array.prototype.push.apply(Y.levels, L);
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) { var k = d[0];
    if (lv === 'X2') return String(k === 0 ? d[3] * (d[1] + d[2]) : k === 1 ? d[1] * d[2] - d[3] : k === 2 ? d[3] * (d[1] + d[2]) : d[1] + d[2] + d[3]);
    if (lv === 'X3') { var v = k === 0 ? d[1] + d[2] * d[3] : k === 1 ? d[1] / d[2] * d[3] : k === 2 ? d[1] * (d[2] + (d[3] - d[4])) : k === 3 ? (d[1] + d[2]) / d[3] - d[4] : k === 4 ? d[1] - d[2] / d[3] * d[4] : d[1] * d[2] - d[3] * d[4];
      return v === Math.floor(v) && v >= 0 ? String(v) : null; }
    if (lv === 'Z1') return String(k === 0 ? d[1] + d[2] : k === 1 ? d[2] - d[1] : k === 2 ? d[2] / d[1] : d[1] * d[2]);
    if (lv === 'M7') return String(k === 0 ? d[1] * Math.pow(10, d[2]) : k === 1 ? d[1] / Math.pow(10, d[2]) : d[1]);
    if (lv === 'G1') return String(k === 0 ? gcd(d[1], d[2]) : d[1] * d[2] / gcd(d[1], d[2]));
    return ans(lv, d); };
  Y.show = function (lv, d) { if (/^(X2|X3|Z1|M7|G1)$/.test(lv)) return lv + ' ' + d.join(','); return shw(lv, d); };
  Y.masters[EX] = ['X2']; Y.masters[OR] = ['X3']; Y.masters[EQ] = ['Z1']; Y.masters[PB] = ['M7']; Y.masters[GL] = ['G1'];
})(GC_GAMES.yard);
/* 2.0 (2026-12-18, seat 2G, COMING-SOON): the last three Level 5 lessons left to the Yard (GAME8 left them here), in The Quarry; he builds each answer ('sum').
   U1 Volume of a crate (g5-math/vol6, MATH.MEAS.L06.01): d = [kind, l, w, h]: 0 l × w × h cubes; 1 a layer of n cubes, h layers; 2 the volume and the bottom, how high.
   U2 A rule makes the points (cgrid6, MATH.GEO.L06.01): d = [kind, k, x]: rule + k, × k or − k; y when x is given (the chart shows x 1-3 first).
   U3 Change the units (conv6, MATH.MEAS.L06.02): d = [kind, u, n]: 0 big to small (times), 1 small to big (divide); u is a pair from UNITS. */
(function (Y) {
  var VO = 'MATH.MEAS.L06.01', CG = 'MATH.GEO.L06.01', CV = 'MATH.MEAS.L06.02';
  var L = [
    { id: 'U1', ch: 'c2', op: 'sum', skill: VO, name: 'Cubes that fill a crate', items: function () {
      var o = []; [[4, 3, 2], [5, 2, 3], [6, 4, 2], [3, 3, 3], [8, 5, 4], [7, 3, 5], [10, 6, 3], [9, 4, 2], [6, 5, 5], [4, 4, 6]].forEach(function (b) { o.push([0, b[0], b[1], b[2]]); o.push([1, b[0], b[1], b[2]]); o.push([2, b[0], b[1], b[2]]); }); return o; } },
    { id: 'U2', ch: 'c2', op: 'sum', skill: CG, name: 'Use the rule. Find the points.', items: function () {
      var o = []; [2, 3, 4, 5, 6].forEach(function (k) { [5, 6, 7, 8, 10].forEach(function (x) { o.push([0, k, x]); o.push([1, k, x]); if (x > k) o.push([2, k, x + 4]); }); }); return o; } },
    { id: 'U3', ch: 'c2', op: 'sum', skill: CV, name: 'Change the units', items: function () {
      var o = []; [0, 1, 2, 3, 4, 5, 6].forEach(function (u) { [2, 3, 4, 5, 7, 9].forEach(function (n) { o.push([0, u, n]); o.push([1, u, n]); }); }); return o; } },
    /* g5 conv6 (fresh review F2): the lesson's line plot of eighths. Screws measured in eighths of an inch, one X per screw at 2/8 to 6/8.
       d = [kind, X's at 2/8, 3/8, 4/8, 5/8, 6/8, mark]: 0 how many at the mark, 1 all the screws end to end (in eighths), 2 longest take away shortest (in eighths), 3 how many longer than 4/8 */
    { id: 'U4', ch: 'c2', op: 'sum', skill: CV, name: 'A line plot of eighths', items: function () {
      var o = [], P = [[1, 3, 2, 0, 1], [2, 1, 4, 2, 0], [0, 2, 3, 1, 2], [3, 0, 1, 4, 1], [1, 2, 0, 3, 2], [2, 4, 1, 0, 3], [0, 1, 4, 3, 1], [4, 2, 1, 2, 0], [1, 1, 3, 2, 4], [2, 0, 2, 4, 1], [3, 2, 2, 1, 0], [0, 3, 1, 2, 3]];
      P.forEach(function (c, j) { [0, 1, 2, 3].forEach(function (k) { var m = [0, 1, 2, 3, 4].filter(function (i) { return c[i]; })[(j + k) % 3]; o.push([k].concat(c, [m])); }); }); return o; } }
  ];
  Array.prototype.push.apply(Y.levels, L);
  var UNITS = [['foot', 'feet', 'inch', 'inches', 12], ['pound', 'pounds', 'ounce', 'ounces', 16], ['yard', 'yards', 'foot', 'feet', 3], ['gallon', 'gallons', 'quart', 'quarts', 4], ['hour', 'hours', 'minute', 'minutes', 60], ['meter', 'meters', 'centimeter', 'centimeters', 100], ['kilogram', 'kilograms', 'gram', 'grams', 1000]];
  Y.UNITS = UNITS;
  var ans = Y.answer, shw = Y.show;
  Y.answer = function (lv, d) { var k = d[0];
    if (lv === 'U1') return String(k === 2 ? d[3] : d[1] * d[2] * d[3]);
    if (lv === 'U2') return String(k === 0 ? d[2] + d[1] : k === 1 ? d[2] * d[1] : d[2] - d[1]);
    if (lv === 'U3') { var r = UNITS[d[1]][4]; return String(k === 0 ? d[2] * r : d[2]); }
    if (lv === 'U4') { var c = d.slice(1, 6).map(Number), on = [0, 1, 2, 3, 4].filter(function (i) { return c[i]; });
      return String(k === 0 ? c[d[6]] : k === 1 ? c.reduce(function (t, x, i) { return t + x * (i + 2); }, 0) : k === 2 ? on[on.length - 1] - on[0] : c[3] + c[4]); }
    return ans(lv, d); };
  Y.show = function (lv, d) { if (/^U[1-4]$/.test(lv)) return lv + ' ' + d.join(','); return shw(lv, d); };
  Y.masters[VO] = ['U1']; Y.masters[CG] = ['U2']; Y.masters[CV] = ['U3'];
})(GC_GAMES.yard);
var Y = GC_GAMES.yard, BY = {}, ITEMS = {};
Y.levels.forEach(function (l, i) { l.n = i; BY[l.id] = l; });
/* one order once per level (MISTAKES 3f): two makers that give the same order and answer keep the first (an order only spoken, one more number, is not the same) */
function items(id) { if (ITEMS[id]) return ITEMS[id]; var seen = {}; return (ITEMS[id] = BY[id].items().filter(function (d) { var k = Y.show(id, d) + '=>' + Y.answer(id, d) + '|' + d.length; if (seen[k]) return false; seen[k] = 1; return true; })); }
function norm(s) { return String(s == null ? '' : s).replace(/−/g, '-').replace(/\s+/g, ' ').trim(); }
/* The levels in LESSON order (v2/app/lessons/LADDER.json, each lesson's levels from games/half.js; a level no lesson opens sits just before the next one).
   Mixed review comes only from levels before his in this order, never a later lesson or grade (fresh review 2, ingredient 11 f). v2/tests/yard.js remakes it and fails when it is stale. */
var YORDER = 'K2 K9 K6 K7 K3 K4 K5 K1 K8 A1 A2 A3 A4 A5 A6 AW D7 A7 A8 A9 W3 B1 B2 B3 B4 E1 E2 E3 C1 C2 J1 J2 J3 J4 D1 D2 D5 W1 D6 D3 D4 W2 R1 R2 R3 R4 Q6 Q1 Q2 Q3 Q4 Q5 V1 M1 M2 M3 M4 M5 M6 X1 Q8 Q7 Q9 V2 V3 V4 V6 M7 N1 V5 X3 X2 Z1 U1 U2 U3 U4 G1';
window.YARDBANK = {
  order: YORDER.split(' '), name: Y.name, levels: Y.levels.map(function (l) { return { id: l.id, n: l.n, ch: l.ch, op: l.op, skill: l.skill, name: l.name }; }),
  chapters: Y.chapters, masters: Y.masters, show: Y.show,
  level: function (id) { var l = BY[id]; return l ? { id: l.id, n: l.n, ch: l.ch, op: l.op, skill: l.skill, name: l.name, count: items(id).length } : null; },
  /* what the screen may have: the item's numbers (what the order says), never the answer */
  item: function (lv, i) { var d = BY[lv] && items(lv)[i]; return d ? { lv: lv, i: i, op: BY[lv].op, d: d.slice() } : null; },
  /* THE JUDGE: the only place that holds the rule */
  judge: function (lv, i, sent) { var d = BY[lv] && items(lv)[i], a = d ? Y.answer(lv, d) : null; if (a == null) return { ok: false, right: '' };
    return { ok: norm(sent) === norm(a), right: a }; }
};
})();
