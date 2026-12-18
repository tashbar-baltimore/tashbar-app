/* GameYard.js: THE BUILDERS' YARD, the server side of the place-value building game (Games Sprint row G-E5, 2026-12-03; design
   docs/games/designs/G-E5.md). Families are moving into the Golden City's new quarter before Pesach; the boy runs the builders' yard's
   dispatch: every site's order comes to him, he makes up the load (stone slabs = hundreds, beams = tens, blocks = ones) and writes the slip.
   Chapter 1, The Stone Yard, climbs the Grade 2 place-value rungs of the ladder (src/Placement.js MATH_K8) in their order:
     MATH.PV.L03.02 Hundreds Blocks  B1 build the number, B2 a zero holds the place, B3 which place is it?, B4 find the place
     MATH.PV.L03.03 Stretch It Out   E1 stretch it, E2 the missing part, E3 squeeze it back
     MATH.PV.L03.01 Big Number Battle C1 compare two loads, C2 line up four loads
     MATH.PV.L03.04 Jump 100          J1 10 more or less, J2 100 more or less, J3 across a 9 or a 0, J4 which jump was it?
   Items (the level's op says what to do with them; answer() is the ONE right answer, re-checked on the server for every answer):
     build [n(, 1)]       B1  the number n (with 1: spoken only)                    place [h, t, o(, 1)] B2  100h + 10t + o (t or o is 0), written by him; with 1 the 0 place is not said
     which [n, p]         B3  the place name of the digit at p (0 = left)
     has   [p, x, a, b, c] B4 the one load of a, b, c with the digit x in place p
     stretch [n]          E1  "400 + 40 + 5" (a 0 part left out: 305 is "300 + 5")
     part [n, p]          E2  that digit's worth (0 for a 0 digit: the hook goes up empty)
     join  [h, t, o]      E3  100h + 10t + o                  cmp [a, b]        C1  '<', '>' or '='
     order [a, b, c, d]   C2  the four, smallest first, "a, b, c, d"            jump [n, k]  J1-J3  n + k (k is 10, -10, 100 or -100; J1 and J3 also 1, -1)
     hop [a, b]           J4  the jump from a to b: "+1", "-1", "+10", "-10", "+100" or "-100"
   masters: PV is a GAME unit (docs/GAME-PLAN.md section 3), so each rung is mastered by its levels. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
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
    { id: 'B2', ch: 'c1', op: 'place', skill: BLD, name: 'Hundreds Blocks: a zero holds the place', items: function () { var o = []; NUMS.map(dig).forEach(function (d) { if (d[1] === 0 || d[2] === 0) { o.push(d); if (d[1] + d[2]) o.push(d.concat(1)); } }); return o; } },   /* [h, t, o, 1]: the 0 place is not said ("4 hundreds and 7 ones") */
    { id: 'B3', ch: 'c1', op: 'which', skill: BLD, name: 'Hundreds Blocks: which place is it?', items: function () { var o = []; NUMS.forEach(function (n) { var d = dig(n); if (d[0] !== d[1] && d[1] !== d[2] && d[0] !== d[2]) range(0, 2).forEach(function (p) { o.push([n, p]); }); }); return o; } },
    { id: 'B4', ch: 'c1', op: 'has', skill: BLD, name: 'Hundreds Blocks: find the place', items: hasItems },
    { id: 'E1', ch: 'c1', op: 'stretch', skill: STR, name: 'Stretch It Out: stretch it', items: function () { return NUMS.map(function (n) { return [n]; }); } },
    { id: 'E2', ch: 'c1', op: 'part', skill: STR, name: 'Stretch It Out: the missing part', items: function () { var o = []; NUMS.forEach(function (n) { range(0, 2).forEach(function (p) { if (n % 100) o.push([n, p]); }); }); return o; } },   /* no lone hundreds (300 = ?): a missing part always has another small part beside it */
    { id: 'E3', ch: 'c1', op: 'join', skill: STR, name: 'Stretch It Out: squeeze it back', items: function () { return NUMS.map(dig).filter(function (d) { return d[1] + d[2]; }); } },
    { id: 'C1', ch: 'c1', op: 'cmp', skill: CMP, name: 'Big Number Battle: compare two loads', items: cmpItems },
    { id: 'C2', ch: 'c1', op: 'order', skill: CMP, name: 'Big Number Battle: line up four loads', items: orderItems },
    { id: 'J1', ch: 'c1', op: 'jump', skill: JMP, name: 'Jump 100: 1 or 10 more or less', items: function () { var o = []; NUMS.forEach(function (n) { var t = dig(n)[1]; if (t !== 9) o.push([n, 10]); if (t !== 0) o.push([n, -10]); if (n % 9 === 0 && n % 10 !== 9) o.push([n, 1]); if (n % 9 === 4 && n % 10 !== 0) o.push([n, -1]); }); return uniq(o); } },
    { id: 'J2', ch: 'c1', op: 'jump', skill: JMP, name: 'Jump 100: 100 more, 100 less', items: function () { var o = []; NUMS.forEach(function (n) { if (n <= 899) o.push([n, 100]); if (n >= 200) o.push([n, -100]); }); return o; } },
    { id: 'J3', ch: 'c1', op: 'jump', skill: JMP, name: 'Jump 100: across a 9 or a 0', items: function () { var o = []; NUMS.forEach(function (n) { var d = dig(n); if (d[1] === 9 && d[0] <= 8) o.push([n, 10]); if (d[1] === 0 && d[0] >= 2) o.push([n, -10]); if (d[2] === 9 && d[1] !== 9) o.push([n, 1]); if (d[2] === 0 && d[1] !== 0) o.push([n, -1]); }); return o; } },   /* also 179 + 1 = 180, 180 - 1 = 179: the lesson's own crossing by 1 */
    { id: 'J4', ch: 'c1', op: 'hop', skill: JMP, name: 'Jump 100: which jump was it?', items: hopItems }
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
      if (op === 'has') { var hit = [d[2], d[3], d[4]].filter(function (x) { return dig(int3(x))[a] === b; }); return hit.length === 1 ? String(hit[0]) : null; }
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
