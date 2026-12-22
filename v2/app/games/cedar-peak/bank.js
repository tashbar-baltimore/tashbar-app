/* v2/app/games/cedar-peak/bank.js: THE CEDAR PEAK CUP (the math ski race, seat G-SKI, docs/v2-all/MATH-FINISH-PROMPT.md), the levels and THE JUDGE.
   One level per lesson it takes over from The Builders' Yard, with that lesson's skill and numbers. Every gate is a real answer: ONE right
   gate and two near-miss gates, each the mistake students really make for that skill (named by a mistake key, so the page can say why
   and send him back to the teaching when the same mistake comes twice).
   Chapter 1, Lodge Run: the Grade 2 place-value lessons g2-math/pv1-pv4 (MATH.PV.L03.02, .03, .01, .04); P3 also asks for the biggest of three.
   Items are made once, from a fixed seed, so item i is always the same item. The page gets an item WITHOUT its key and asks
   PEAKBANK.judge(level, item, the gate he skied): only the judge knows the right gate. */
(function () {
  var seed = 20261220; function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function num(h, t, o) { return h * 100 + t * 10 + o; }
  function dg(n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; }
  var PL = ['hundreds', 'tens', 'ones'];
  function pl(d, k) { return d + ' ' + (d === 1 ? PL[k].slice(0, -1) : PL[k]); }   /* 1 hundred, 2 tens */
  /* an item: k kind, q what the board shows, say what is read aloud, a right gate, w [two near-miss gates], m [their mistake keys], fixed gate order? */
  var HARD = { mixed: 1, worth: 1, jumble: 1, stretch: 1 };   /* the harder kinds come later in a run (the climb) */
  function it(k, q, say, a, w, m, x) { x = x || {}; return { k: k, q: q, say: say, a: String(a), w: w.map(String), m: m, x: x, h: HARD[k] || x.hard ? 1 : 0 }; }
  /* REV-G-SKI-3 (12-22): the two wrong gates come from a pool of real mistakes and are chosen so the right number is sometimes the smallest,
     sometimes the middle and sometimes the biggest of the three (before: 'parts' and 'gap' always the middle, 'unsaid' always the biggest) */
  /* rev3 recheck: one wrong gate always looks like the right one (3 digits, a 0 at the end or not), so 'the odd one out' never wins */
  function shape(n) { return String(n).length + (n % 10 === 0 ? 'z' : 'n'); }
  function vary(r, pool, k) {
    pool = pool.filter(function (x) { return x[0] !== r && x[0] > 0; });
    var pairs = [], want; for (var a = 0; a < pool.length; a++) for (var b = a + 1; b < pool.length; b++) { var w = [pool[a], pool[b]];
      if (w[0][0] === w[1][0]) continue; pairs.push({ w: w, rank: w.filter(function (x) { return x[0] < r; }).length, look: w.some(function (x) { return shape(x[0]) === shape(r); }) }); }
    if (pairs.some(function (p) { return p.look; })) pairs = pairs.filter(function (p) { return p.look; });
    var ranks = []; pairs.forEach(function (p) { if (ranks.indexOf(p.rank) < 0) ranks.push(p.rank); }); ranks.sort();
    want = ranks[k % ranks.length]; var c = pairs.filter(function (p) { return p.rank === want; }); var p = c[Math.floor(rnd() * c.length)];
    return [p.w.map(function (x) { return x[0]; }), p.w.map(function (x) { return x[1]; })];
  }
  function ok3(o) { return o.a !== o.w[0] && o.a !== o.w[1] && o.w[0] !== o.w[1]; }
  function fill(n, make) { var o = [], seen = {}, tries = 0; while (o.length < n && tries++ < 5000) { var x = make(o.length); if (!x || !ok3(x) || seen[x.q + '|' + x.a]) continue; seen[x.q + '|' + x.a] = 1; o.push(x); } return o; }

  /* P1 (g2-math/pv1): build and read numbers to 999 */
  var P1 = fill(44, function (i) {
    var h = ri(1, 9), t = ri(0, 9), o = ri(0, 9), n, k = i % 4;
    if (k === 0) { t = 0; o = ri(1, 9); n = num(h, t, o);   /* a zero ten, said out loud */
      var pp = vary(n, [[h * 10 + o, 'zero'], [num(h, o, 0), 'place'], [h * 1000 + o, 'stack'], [num(o, 0, h), 'swapHO']], i >> 2);
      return it('parts', pl(h, 0) + ', 0 tens, ' + pl(o, 2), pl(h, 0) + ', zero tens, ' + pl(o, 2), n, pp[0], pp[1], { n: n }); }
    if (k === 1) { t = ri(1, 9); o = 0; n = num(h, t, 0);   /* no ones said at all */
      var pu = vary(n, [[h * 10 + t, 'zero'], [num(h, 0, t), 'place'], [h * 1000 + t * 10, 'stack'], [num(t, h, 0), 'swapHT']], i >> 2);
      return it('unsaid', pl(h, 0) + ', ' + pl(t, 1), pl(h, 0) + ', ' + pl(t, 1), n, pu[0], pu[1], { n: n }); }
    if (k === 2) { t = ri(1, 9); o = ri(1, 9); if (t === o || h === o || h === t) return null; n = num(h, t, o);   /* said out of order */
      return it('mixed', pl(o, 2) + ', ' + pl(h, 0) + ', ' + pl(t, 1), pl(o, 2) + ', ' + pl(h, 0) + ', ' + pl(t, 1), n, [num(o, h, t), num(h, o, t)], ['asSaid', 'swap'], { n: n }); }
    t = ri(1, 9); o = ri(1, 9); if (t === o || h === o || h === t) return null; n = num(h, t, o);   /* what a digit is worth */
    var p = ri(0, 2), d = dg(n)[p], worth = d * [100, 10, 1][p];
    var w = p === 0 ? [d, d * 10] : p === 1 ? [d, d * 100] : [d * 10, d * 100];
    return it('worth', 'What is the ' + d + ' in ' + n + ' worth?', 'What is the ' + d + ' in ' + n + ' worth?', worth, w, p === 2 ? ['place', 'place'] : ['digit', 'place'], { n: n, p: p });
  });

  /* P2 (g2-math/pv2): stretch a number into hundreds + tens + ones, and squeeze it back */
  var P2 = fill(44, function (i) {
    var h = ri(1, 9), t = ri(1, 9), o = ri(1, 9), k = i % 4, n;
    if (t === o || h === t || h === o) return null;
    n = num(h, t, o);
    if (k === 0) return it('squeeze', h * 100 + ' + ' + t * 10 + ' + ' + o, h * 100 + ' plus ' + t * 10 + ' plus ' + o, n, [String(h * 100) + (t * 10) + o, num(h, o, t)], ['stack', 'swap'], { n: n });
    if (k === 1) { n = num(h, 0, o); var pg = vary(n, [[h * 10 + o, 'zero'], [num(h, o, 0), 'place'], [h * 1000 + o, 'stack'], [num(o, 0, h), 'swapHO']], i >> 2); return it('gap', h * 100 + ' + ' + o, h * 100 + ' plus ' + o, n, pg[0], pg[1], { n: n }); }
    if (k === 2) return it('jumble', o + ' + ' + h * 100 + ' + ' + t * 10, o + ' plus ' + h * 100 + ' plus ' + t * 10, n, [num(o, h, t), num(h, o, t)], ['asSaid', 'swap'], { n: n });
    if (i % 8 === 3) { n = num(h, 0, o); return it('stretch', 'Stretch ' + n, 'Stretch ' + n + ' into its parts.', h * 100 + ' + ' + o, [h * 100 + ' + ' + o * 10, h * 10 + ' + ' + o], ['place', 'zero'], { n: n }); }
    return it('stretch', 'Stretch ' + n, 'Stretch ' + n + ' into its parts.', h * 100 + ' + ' + t * 10 + ' + ' + o, [h * 100 + ' + ' + t + ' + ' + o, h * 100 + ' + ' + o * 10 + ' + ' + t], ['digit', 'swap'], { n: n });
  });

  /* P3 (g2-math/pv3): compare two numbers with <, = and > (the gates are always < = >, in that order) */
  var P3 = fill(45, function (i) {
    var a, b, h = ri(1, 9), t = ri(0, 9), o = ri(0, 9), k = i % 9;
    if (k === 0 || k === 5) { if (t === o) return null; a = num(h, t, o); b = num(h, o, t); }                 /* tens and ones swapped: 482, 428 */
    else if (k === 1 || k === 6) { if (t === h || t === 0) return null; a = num(h, t, o); b = num(t, h, o); }  /* hundreds and tens swapped: 319, 139 */
    else if (k === 2) { if (h > 8) return null; a = num(h, 9, o); b = num(h + 1, 0, ri(0, 9)); }               /* across a hundred: 199, 201 */
    else if (k === 3) { a = num(h, t, o); b = num(h, t, (o + ri(1, 8)) % 10); }                               /* only the ones differ */
    else if (k === 4) { a = ri(51, 99); b = num(1, ri(0, 4), ri(0, 9)); if (dg(b)[1] * 10 + dg(b)[2] >= a % 100) return null; }   /* 2 digits against 3: 95, 104 */
    else { a = b = num(h, t, o); }                                                                            /* the same number: = (k 7, 8) */
    if (rnd() < 0.5) { var s = a; a = b; b = s; }
    var r = a < b ? '<' : a > b ? '>' : '=', opp = a < b ? '>' : '<';
    var w = r === '=' ? ['<', '>'] : [opp, '='], m = r === '=' ? ['notSame', 'notSame'] : ['flip', 'same'];
    return it('cmp', a + ' ? ' + b, 'Is ' + a + ' less than, equal to, or more than ' + b + '?', r, w, m, { n1: a, n2: b, fixed: 1, hard: k === 2 || k === 4 || k === 1 || k === 6 });
  });

  /* P4 (g2-math/pv4): 10 more, 10 less, 100 more, 100 less, even across a hundred */
  var P4 = fill(44, function (i) {
    var k = i % 4, n = ri(110, 889), d = dg(n), cross = i % 8 >= 4;
    if (cross && k < 2) { d[1] = k === 0 ? 9 : 0; n = num(d[0], d[1], d[2]); if (n < 110 || n > 889) return null; }
    var by = k < 2 ? 10 : 100, up = k % 2 === 0, r = n + (up ? by : -by);
    if (r < 100 || r > 999) return null;   /* every answer a 3-digit number, as in the lesson */
    var w = by === 10 ? [n + (up ? 100 : -100), n + (up ? 1 : -1)] : [n + (up ? 10 : -10), n + (up ? 1 : -1)];
    var m = by === 10 ? ['hundred', 'one'] : ['ten', 'one'];
    if (cross && by === 10) { w = [n + (up ? 10 : -10) + (up ? -100 : 100), n + (up ? 100 : -100)]; m = ['trade', 'hundred']; }   /* 693 + 10 = 603 (no new hundred), 401 - 10 = 491 (no hundred broken): the lesson's own mistake */
    if (i % 3 === 0) { w[1] = n + (up ? -by : by); m[1] = 'direction'; }
    return it('jump', by + (up ? ' more' : ' less') + ' than ' + n, by + (up ? ' more than ' : ' less than ') + n, r, w, m, { n: n, by: by, up: up, hard: cross });
  });

  /* P3's second kind (ski-g1-rev1: "a 3-way sign pick where = is rarely right"): ski to the BIGGEST of three numbers. The two other gates are
     the real mistakes: the biggest ones digit with fewer tens ('ones': he looked at the end), and fewer hundreds dressed in 9s ('nines').
     Made after P4 so P1-P4 stay the same items; woven into P3 as every third item. */
  var TOP = fill(20, function () {
    var h = ri(2, 9), t = ri(1, 9), o = ri(0, 8), r = num(h, t, o), d1 = num(h, ri(0, t - 1), ri(o + 1, 9)), d2 = num(h - 1, 9, ri(0, 9));   /* rev3 (REV-G-SKI-3): the right one no longer always has the smallest ones digit */
    if (dg(d1)[2] <= o || d2 === r || d2 === d1) return null;
    return it('top3', 'Ski to the biggest number.', 'Ski to the biggest number.', r, [d1, d2], ['ones', 'nines'], { ns: [r, d1, d2], h: h, t: t, hard: 1 });
  });
  P3 = P3.reduce(function (o, x, i) { o.push(x); if (i % 2 === 1 && TOP.length) o.push(TOP.shift()); return o; }, []);

  var CH = [['c1', 'Lodge Run']];
  var LV = [
    { id: 'P1', ch: 'c1', skill: 'MATH.PV.L03.02', lesson: 'g2-math/pv1', name: 'Build the number', items: P1 },
    { id: 'P2', ch: 'c1', skill: 'MATH.PV.L03.03', lesson: 'g2-math/pv2', name: 'Stretch and squeeze', items: P2 },
    { id: 'P3', ch: 'c1', skill: 'MATH.PV.L03.01', lesson: 'g2-math/pv3', name: 'Which is bigger?', items: P3 },
    { id: 'P4', ch: 'c1', skill: 'MATH.PV.L03.04', lesson: 'g2-math/pv4', name: '10 or 100 more or less', items: P4 }
  ].map(function (l, n) { l.n = n; return l; });
  var BY = {}; LV.forEach(function (l) { BY[l.id] = l; });
  function mix(a) { return a.map(function (x) { return [Math.random(), x]; }).sort(function (p, q) { return p[0] - q[0]; }).map(function (p) { return p[1]; }); }
  window.PEAKBANK = {
    levels: LV,
    chapters: CH.map(function (c) { return { id: c[0], name: c[1], levels: LV.filter(function (l) { return l.ch === c[0]; }).map(function (l) { return l.id; }) }; }),
    level: function (id) { return BY[id] || null; },
    /* what the screen may show: no key; the compare gates are always < = >, every other set is shuffled */
    item: function (lv, i) { var l = BY[lv], d = l && l.items[i]; if (!d) return null;
      return { lv: lv, i: i, kind: d.k, q: d.q, say: d.say, x: d.x, hard: d.h, gates: d.x.fixed ? ['<', '=', '>'] : mix([d.a].concat(d.w)) }; },
    /* THE JUDGE: right or wrong, the right gate, and which mistake his gate was */
    judge: function (lv, i, chosen) { var l = BY[lv], d = l && l.items[i]; if (!d) return { ok: false, right: '', mistake: '' };
      var c = String(chosen), k = d.w.indexOf(c);
      return { ok: c === d.a, right: d.a, mistake: c === d.a ? '' : k >= 0 ? d.m[k] : 'other' }; },
    _all: function () { return LV; }
  };
})();
