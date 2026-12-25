/* v2/app/games/empire/bank.js: Market Empire's numbers, the game half of Level 7 percents (g7-math/pct8, MATH.ALG.L08.02).
   The lesson's tool is the game's tool: the price bar. The whole START amount is 100%; cut it into 2, 4, 5 or 10 equal parts
   (each part shows its percent, never its dollars); a part is the start amount ÷ the number of parts.
   Kinds (each a real job in his business):
     price: the wagon sells a crate for $W; his rule is "add p%"; he types the price (W + p% of W).
     sale:  a sign says "p% off" a $C item; he types the sale price (C − p% of C).
     chg:   his book says last week $O, this week $N; he types the percent of change, − for down (cut the START bar).
     deal:  two wagons sell the same crate: "$A, p% off" and "$B, q% off"; he walks to the cheaper one.
   Whole dollars always. judge(it, v) gives { ok, slip, why }: his mistake named in at most 10 words. */
(function () {
  var rnd = Math.random;
  function R(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function need(p) { p = Math.abs(p); return p % 25 === 0 && p % 50 ? 4 : p % 50 === 0 ? 2 : p % 20 === 0 ? 5 : 10; }   /* the lesson's own cut */
  var GOODS = [
    { one: 'crate of apples', short: 'apples' }, { one: 'box of honey jars', short: 'honey' }, { one: 'sack of flour', short: 'flour' },
    { one: 'crate of oranges', short: 'oranges' }, { one: 'box of candles', short: 'candles' }, { one: 'bundle of brooms', short: 'brooms' },
    { one: 'crate of pears', short: 'pears' }, { one: 'case of grape juice', short: 'grape juice' }, { one: 'box of notebooks', short: 'notebooks' }
  ];

  function price() { for (;;) { var p = pick([10, 20, 25, 40, 50, 75]), k = need(p), W = R(2, 24) * k * (p === 75 || p === 25 ? 1 : 1);
      var part = W * p / 100; if (part % 1 || W < 8 || W > 120) continue; var g = pick(GOODS);
      return { kind: 'price', g: g, W: W, p: p, k: k, part: part, ans: W + part, q: 'The wagon sells a ' + g.one + ' for $' + W + '. Add ' + p + '%. What is your price?' }; } }
  function sale() { for (;;) { var p = pick([10, 20, 25, 30, 40, 50]), k = need(p), C = R(2, 30) * k; var off = C * p / 100; if (off % 1 || C < 8 || C > 150) continue; var g = pick(GOODS);
      return { kind: 'sale', g: g, C: C, p: p, k: k, part: off, ans: C - off, q: 'Sale day! The ' + g.short + ' cost $' + C + '. Take ' + p + '% off. What is the sale price?' }; } }
  function chg() { for (;;) { var O = R(4, 40) * 5, p = pick([10, 20, 25, 30, 40, 50, 60, 75]) * (rnd() < 0.5 ? 1 : -1), N = O * (100 + p) / 100; if (N % 1 || N <= 0) continue;
      var k = need(p); if ((O / k) % 1) continue;
      var byNew = Math.abs(N - O) / N * 100;
      return { kind: 'chg', O: O, N: N, p: p, k: k, ans: p, byNew: byNew, q: 'Your book: last week $' + O + ', this week $' + N + '. What is the percent of change? (Use − for down.)' }; } }
  function deal() { for (;;) { var g = pick(GOODS), a = R(4, 24) * 5, b = R(4, 24) * 5, p = pick([10, 20, 25, 40, 50]), q = pick([10, 20, 25, 40, 50]);
      var A = a - a * p / 100, Bp = b - b * q / 100; if (A % 1 || Bp % 1 || A === Bp || a === b || p === q || Math.abs(A - Bp) < 2) continue;
      var best = A < Bp ? 0 : 1;
      /* never found by one number alone: the cheaper wagon is not always the lower list price or the bigger percent */
      var lowList = a < b ? 0 : 1, bigPct = p > q ? 0 : 1;
      if (lowList === bigPct) continue;   /* the two shortcuts point different ways, so one of them is wrong */
      if (best === lowList && rnd() < 0.65) continue;   /* and each shortcut wins about half the time: guessing "the lower price" does not pay */
      var side = rnd() < 0.5;   /* which wagon stands on the left */
      var w = [{ list: a, pct: p, net: A }, { list: b, pct: q, net: Bp }]; if (side) { w.reverse(); best = 1 - best; lowList = 1 - lowList; bigPct = 1 - bigPct; }
      return { kind: 'deal', g: g, wagons: w, ans: best, lowList: lowList, bigPct: bigPct, q: 'Two wagons sell the same ' + g.one + '. Walk to the cheaper one.' }; } }
  var MAKE = { price: price, sale: sale, chg: chg, deal: deal };

  var PLAN = [
    ['price', 'price', 'sale', 'price', 'sale', 'price'],
    ['chg', 'price', 'deal', 'chg', 'sale', 'deal'],
    ['sale', 'chg', 'deal', 'price', 'chg', 'sale']
  ];
  function deal3() {
    var seen = {};
    var legs = PLAN.map(function (row, li) { return row.map(function (kind, i) { var it = MAKE[kind](); it.leg = li; it.i = i; it.tries = 0;
      if (li === 0 && i === 0) it.model = true; else if (!seen[kind] || (li === 0 && i === 1)) it.together = true;
      seen[kind] = 1; return it; }); });
    return { legs: legs };
  }
  function again(it) { var n = MAKE[it.kind](); n.leg = it.leg; n.i = it.i; n.tries = 0; n.again = true; return n; }   /* a missed job comes back with NEW numbers */

  function judge(it, v) {
    if (it.kind === 'deal') { if (v === it.ans) return { ok: true }; var w = it.wagons[v];
      return { ok: false, slip: v === it.lowList ? 'list' : 'pct', why: v === it.lowList ? 'Lower price first, but a smaller part comes off.' : 'Bigger percent, but of a bigger price. Find each price.' }; }
    v = Number(v); if (v === it.ans) return { ok: true };
    if (it.kind === 'price') {
      if (v === it.part) return { ok: false, slip: 'part', why: 'That is just the ' + it.p + '%. Add it to $' + it.W + '.' };
      if (v === it.W + it.p) return { ok: false, slip: 'pct', why: 'You added ' + it.p + ' dollars. Find ' + it.p + '% of $' + it.W + '.' };
      if (v === it.W - it.part) return { ok: false, slip: 'off', why: 'You took it off. A price rule adds.' };
      return { ok: false, slip: 'cut', why: 'Cut $' + it.W + ' into ' + it.k + ' parts. One part is $' + (it.W / it.k) + '.' };
    }
    if (it.kind === 'sale') {
      if (v === it.part) return { ok: false, slip: 'part', why: 'That is the part off. What is left?' };
      if (v === it.C + it.part) return { ok: false, slip: 'add', why: 'A sale takes off. Do not add.' };
      if (v === it.C - it.p) return { ok: false, slip: 'pct', why: 'You took off ' + it.p + ' dollars. Find ' + it.p + '% of $' + it.C + '.' };
      return { ok: false, slip: 'cut', why: 'Cut $' + it.C + ' into ' + it.k + ' parts. One part is $' + (it.C / it.k) + '.' };
    }
    /* chg */
    if (v === -it.p) return { ok: false, slip: 'sign', why: it.N > it.O ? 'It went up. No minus sign.' : 'It went down. Use the minus sign.' };
    if (Math.abs(Math.abs(v) - it.byNew) < 1e-9) return { ok: false, slip: 'new', why: 'Cut the START amount, $' + it.O + ', not $' + it.N + '.' };
    if (Math.abs(v) === Math.abs(it.N - it.O)) return { ok: false, slip: 'dollars', why: 'That is dollars. How many percent of $' + it.O + '?' };
    return { ok: false, slip: 'cut', why: 'Change $' + Math.abs(it.N - it.O) + ' out of $' + it.O + '. Cut $' + it.O + '.' };
  }
  function pl(n) { return n + (n === 1 ? ' part' : ' parts'); }
  function howTo(it) {
    if (it.kind === 'price') return ['The whole $' + it.W + ' is 100%.', 'Cut it into ' + it.k + ' parts: each is ' + (100 / it.k) + '%, $' + (it.W / it.k) + '.', it.p + '% is ' + pl(it.p * it.k / 100) + ': $' + it.part + '.', '$' + it.W + ' + $' + it.part + ' = $' + it.ans + '.'];
    if (it.kind === 'sale') return ['The whole $' + it.C + ' is 100%.', 'Cut it into ' + it.k + ' parts: each is ' + (100 / it.k) + '%, $' + (it.C / it.k) + '.', it.p + '% off is ' + pl(it.p * it.k / 100) + ': $' + it.part + '.', '$' + it.C + ' − $' + it.part + ' = $' + it.ans + '.'];
    if (it.kind === 'chg') { var d = it.N - it.O, one = it.O / it.k; return ['Start at last week: $' + it.O + ' is 100%.', 'The change is $' + Math.abs(d) + (d > 0 ? ' up.' : ' down.'), 'Cut $' + it.O + ' into ' + it.k + ' parts of $' + one + ' (each ' + (100 / it.k) + '%).', '$' + Math.abs(d) + ' is ' + pl(Math.abs(d) / one) + ': ' + (d > 0 ? '' : '−') + Math.abs(it.p) + '%.']; }
    var w = it.wagons; return w.map(function (x, i) { return (i ? 'Right' : 'Left') + ' wagon: ' + x.pct + '% of $' + x.list + ' is $' + (x.list - x.net) + '. $' + x.list + ' − $' + (x.list - x.net) + ' = $' + x.net + '.'; }).concat(['$' + Math.min(w[0].net, w[1].net) + ' is cheaper.']);
  }
  function watch(it) { return howTo(it).slice(0, 3); }
  window.EMPBANK = { need: need, MAKE: MAKE, PLAN: PLAN, deal: deal3, again: again, judge: judge, howTo: howTo, watch: watch };
})();
