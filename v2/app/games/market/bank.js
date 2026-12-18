/* v2/app/games/market/bank.js: MARKET STREET (seat GAME8, PROMPT-V6 section 2 step 3.5), the game for time, money, measurement,
   geometry and data: the errands and THE JUDGE.
   One level (a shop on the street) per math lesson, lowest level first, with that lesson's own skill, numbers and words
   (v2/app/g0-math/long, g1-math/clock, g1-math/coins; more shops follow in skill order: docs/v2-all/pieces/market.md).
   The page never decides right or wrong: it sends MARKETBANK.judge(errand, what he did) and gets { ok, right, why, show } back.
   Errand kinds (made fresh each time by the level's make(k), so a boy never learns a fixed list by heart):
     len   three ribbons; he taps the longest (or the shortest). Lengths are all different, so exactly one is right. Some ribbons
           start further in (the lesson's trap: line up the ends first).
     tset  the tower clock: he points the long hand and the short hand at numbers and rings the bell. Right only at exactly h:00 or h:30.
     tread the tower clock shows a time: he picks it from 3 (the right one, the half and the hour swapped, the next hour).
     pay   the stall's price: he puts pennies, nickels and dimes in the tray. Right when the tray holds exactly the price.
     count Eli's hand of coins: he picks how much from 3 (the total, the count of coins as if all pennies, and 5 more or less).
     put   the fruit shelf: Zeidy says where; he puts the pear above, below, beside or between the apple(s). Only the cells right next to
           the apple are open (a plus shape), so "above" is one cell and never a corner a grown-up could argue about; beside has two
           right cells (left and right), and the judge takes both.
     units the ribbon counter: he lays cubes end to end under a ribbon and taps Done. Right when the cubes reach exactly its end.
     diff  two ribbons with their cubes: how many cubes longer is the red one? 3 choices (the difference, one off, the long one's length).
     sides the sign-maker: "Find the sign with 4 sides" (or corners); 3 signs with different numbers of sides, turned and stretched.
     sname the sign-maker: "What shape is this sign?"; 3 names. A square is never offered with "rectangle" (a square is a rectangle too).
     graph the stall's picture graph of what sold (3 fruits, 1-9 each, all different): how many of one, which most or fewest,
           how many more, how many in all; 3 choices each (the answer, one off, and the tallest column or another column).
   Two-right test (PROMPT-V6 section 4), by hand and in v2/tests/market.js on 400 made errands a level: every pick shows 3 different
   choices and the judge says yes to exactly one; a pay is right for every tray that makes the price and for no other. */
(function () {
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var T = function (h, m) { return h + ':' + ('0' + m).slice(-2); };
  var nx = function (h) { return h % 12 + 1; };
  var CV = { p: 1, n: 5, d: 10 }, CN = { p: 'penny', n: 'nickel', d: 'dime' };
  var sum = function (cs) { return cs.reduce(function (t, c) { return t + (CV[c] || 0); }, 0); };

  /* ---------- ribbons (Level K, g0-math/long: "Line up the ends at the start, then look at the other end") ---------- */
  function three() { var a = []; while (a.length < 3) { var v = rnd(3, 9); if (a.indexOf(v) < 0) a.push(v); } return a; }
  function len(most, trap) {
    var lens, offs;
    if (trap) { var L = rnd(6, 7), s = L - rnd(2, 3), o = L - s + rnd(1, 2), m = 2;   /* the shorter one starts far in, so its end looks further on */
      var p = shuf([0, 1, 2]), LL = [L, s, m], OO = [0, o, 0]; lens = p.map(function (i) { return LL[i]; }); offs = p.map(function (i) { return OO[i]; }); most = true; }
    else { lens = three(); offs = [0, 0, 0]; }
    return { kind: 'len', most: most, lens: lens, offs: offs, trap: !!trap,
      ask: most ? 'Tap the longest ribbon.' : 'Tap the shortest ribbon.' };
  }
  /* ---------- the tower clock (Level 1, g1-math/clock: hour and half hour) ---------- */
  function tset(h, m) { return { kind: 'tset', h: h, m: m, ask: 'Set the clock to ' + T(h, m) + '.' }; }
  function tread(h, m) { var o = [T(h, m), T(h, 30 - m), T(nx(h), m)]; return { kind: 'tread', h: h, m: m, opts: shuf(o), ask: 'What time is it?' }; }
  /* ---------- the fruit stall (Level 1, g1-math/coins: pennies, nickels, dimes; count on, biggest first) ---------- */
  function hand(maxD) { var d = rnd(0, maxD), n = rnd(0, 2), p = rnd(1, 4); if (!d && !n) d = 1;
    var cs = [], i; for (i = 0; i < d; i++) cs.push('d'); for (i = 0; i < n; i++) cs.push('n'); for (i = 0; i < p; i++) cs.push('p'); return cs; }
  function count(maxD) {
    for (;;) { var cs = hand(maxD), t = sum(cs), o = [t, cs.length, t + (rnd(0, 1) ? 5 : -5)];
      if (o[2] > 0 && o[1] !== t && o[2] !== o[1]) return { kind: 'count', coins: cs, n: t, opts: shuf(o), ask: 'How much does Eli have?' }; }
  }
  var FRUIT = ['an apple', 'a pear', 'a peach', 'a bag of grapes', 'an orange', 'a plum', 'a banana', 'two apples'];
  function pay(lo, hi) { var n = rnd(lo, hi); return { kind: 'pay', n: n, what: FRUIT[rnd(0, FRUIT.length - 1)], ask: 'Pay ' + n + '¢.' }; }
  function fewest(n) { var cs = []; ['d', 'n', 'p'].forEach(function (c) { while (n >= CV[c]) { cs.push(c); n -= CV[c]; } }); return cs; }

  /* ---------- the fruit shelf (Level K, g0-math/where: above, below, beside, between) ---------- */
  var PUT = { above: [1], below: [7], beside: [3, 5], between: [4] };
  function put(w) {
    if (w === 'between') { var row = rnd(0, 1) === 0; return { kind: 'put', w: w, apples: row ? [3, 5] : [1, 7], slots: row ? [1, 4, 7] : [3, 4, 5], ask: 'Put the pear between the apples.' }; }
    return { kind: 'put', w: w, apples: [4], slots: [1, 3, 5, 7], ask: 'Put the pear ' + w + ' the apple.' };
  }
  /* ---------- the ribbon counter (Level 1, g1-math/meas: cubes end to end, no gaps) ---------- */
  function units(n) { return { kind: 'units', n: n || rnd(3, 10), ask: 'Lay cubes under the ribbon.' }; }
  function diff() { var a = rnd(6, 10), b = rnd(2, a - 2), d = a - b, o = [d, d > 1 && rnd(0, 1) ? d - 1 : d + 1, a];
    return { kind: 'diff', a: a, b: b, n: d, opts: shuf(o), ask: 'How many cubes longer is red?' }; }

  /* ---------- the sign-maker (Level 1, g1-math/shp: name a shape by its sides and corners; turning and size do not change it) ---------- */
  var SH = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon' };
  function shape(k) {   /* k: 'tri', 'sq', 'rect', 'pent', 'hex'; points in a 100x100 box, turned and (triangles) stretched */
    var n = { tri: 3, sq: 4, rect: 4, pent: 5, hex: 6 }[k], rot = rnd(0, 359), pts = [], i;
    if (k === 'rect') { var w = 44, h = 22; rot = rnd(0, 1) * 90 + rnd(-12, 12); pts = [[-w, -h], [w, -h], [w, h], [-w, h]]; }
    else if (k === 'sq') { rot = rnd(0, 1) * 45; for (i = 0; i < 4; i++) { var a0 = Math.PI / 4 + i * Math.PI / 2; pts.push([40 * Math.cos(a0), 40 * Math.sin(a0)]); } }
    else { var sx = k === 'tri' && rnd(0, 1) ? 0.55 : 1; for (i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; pts.push([46 * Math.cos(a) * sx, 46 * Math.sin(a)]); } }
    var c = Math.cos(rot * Math.PI / 180), si = Math.sin(rot * Math.PI / 180);
    return { k: k, n: n, name: k === 'rect' ? 'rectangle' : SH[n], pts: pts.map(function (p) { return [Math.round(50 + p[0] * c - p[1] * si), Math.round(50 + p[0] * si + p[1] * c)]; }) };
  }
  function sides(what) { var ks = shuf(['tri', 'sq', 'pent', 'hex']).slice(0, 3), sh = ks.map(shape), t = sh[rnd(0, 2)];
    return { kind: 'sides', what: what, n: t.n, shapes: sh, ask: 'Find the sign with ' + t.n + ' ' + what + 's.' }; }
  function sname() { var k = ['tri', 'sq', 'rect', 'pent', 'hex'][rnd(0, 4)], t = shape(k);
    var all = shuf(['triangle', 'square', 'rectangle', 'pentagon', 'hexagon'].filter(function (x) { return x !== t.name && !(t.name === 'square' && x === 'rectangle'); }));
    return { kind: 'sname', shape: t, opts: shuf([t.name, all[0], all[1]]), ask: 'What shape is this sign?' }; }
  /* ---------- the stall's picture graph (Level 1, g1-math/graph) ---------- */
  var FR = ['apples', 'pears', 'bananas'];
  function gdata() { var v = []; while (v.length < 3) { var x = rnd(1, 9); if (v.indexOf(x) < 0) v.push(x); } return v; }
  function three3(a, b, c) { var o = [a]; [b, c, a + 1, a + 2, a - 1].forEach(function (x) { if (o.length < 3 && x > 0 && o.indexOf(x) < 0) o.push(x); }); return shuf(o); }
  function graph(q) { var v = gdata(), big = v.indexOf(Math.max.apply(null, v)), sm = v.indexOf(Math.min.apply(null, v)), i = rnd(0, 2);
    if (q === 'read') return { kind: 'graph', q: q, v: v, i: i, n: v[i], opts: three3(v[i], v[i] + 1, v[(i + 1) % 3]), ask: 'How many ' + FR[i] + ' were sold?' };
    if (q === 'most' || q === 'fewest') { var r = q === 'most' ? big : sm; return { kind: 'graph', q: q, v: v, n: FR[r], opts: FR.slice(), ask: 'Which sold the ' + q + '?' }; }
    if (q === 'more') { var j = rnd(0, 1) ? sm : [0, 1, 2].filter(function (x) { return x !== big && x !== sm; })[0], d = v[big] - v[j];
      return { kind: 'graph', q: q, v: v, i: big, j: j, n: d, opts: three3(d, v[big], d + 1), ask: 'How many more ' + FR[big] + ' than ' + FR[j] + '?' }; }
    var t = v[0] + v[1] + v[2]; return { kind: 'graph', q: 'all', v: v, n: t, opts: three3(t, t + 1, v[big]), ask: 'How many were sold in all?' };
  }

  /* each level: 8 errands; k = 0..7 is the errand's place in the run (the last 3 are "before the clock strikes": the harder ones) */
  var L = [
    { id: 'k-long', icon: '/pics/world-ic-sewing.webp', skill: 'MATH.MEAS.L01.01', lesson: 'g0-math/long', level: 'K', shop: 'ribbon', name: 'The ribbon shop', does: 'find the longest and the shortest',
      make: function (k) { return k === 3 || k === 6 ? len(true, true) : len(k % 2 === 0); } },
    { id: 'c-clock', icon: '/pics/kabc-pic-clock.webp', skill: 'MATH.MEAS.L02.02', lesson: 'g1-math/clock', level: '1', shop: 'clock', name: 'The tower clock', does: 'set the clock to the hour and half hour',
      make: function (k) { var h = rnd(1, 12), m = k < 2 ? 0 : (k < 5 ? (rnd(0, 1) ? 30 : 0) : 30); return [1, 4, 6].indexOf(k) >= 0 ? tread(h, m) : tset(h, m); } },
    { id: 'c-coins', icon: '/pics/world-ic-budgeting.webp', skill: 'MATH.MEAS.L02.03', lesson: 'g1-math/coins', level: '1', shop: 'stall', name: 'The fruit stall', does: 'count coins and pay',
      make: function (k) { return [1, 4].indexOf(k) >= 0 ? count(k < 3 ? 2 : 4) : k === 7 ? count(4) : pay(k < 3 ? 6 : 21, k < 3 ? 19 : 49); } },
    { id: 'k-where', icon: '/pics/kabc-pic-pear.webp', skill: 'MATH.GEO.L01.02', lesson: 'g0-math/where', level: 'K', shop: 'shelf', name: 'The fruit shelf', does: 'put it above, below, beside or between',
      make: function (k) { return put(['above', 'below', 'beside', 'above', 'below', 'between', 'beside', 'between'][k] || 'above'); } },
    { id: 'c-meas', icon: '/pics/kabc-pic-inchworm.webp', skill: 'MATH.MEAS.L02.01', lesson: 'g1-math/meas', level: '1', shop: 'ribbon', name: 'The ribbon counter', does: 'measure with cubes',
      make: function (k) { return k === 3 || k === 6 || k === 7 ? diff() : units(); } },
    { id: 'c-shapes', icon: '/pics/world-ic-woodshop.webp', skill: 'MATH.GEO.L02.01', lesson: 'g1-math/shp', level: '1', shop: 'signs', name: 'The sign-maker', does: 'name a shape by its sides and corners',
      make: function (k) { return [0, 2, 5].indexOf(k) >= 0 ? sides('side') : [1, 4].indexOf(k) >= 0 ? sides('corner') : sname(); } },
    { id: 'c-graph', icon: '/pics/ycb-ic-store.webp', skill: 'MATH.STAT.L02.01', lesson: 'g1-math/graph', level: '1', shop: 'stall', name: 'What we sold', does: 'read a picture graph',
      make: function (k) { return graph(['read', 'most', 'read', 'fewest', 'more', 'most', 'more', 'all'][k] || 'read'); } }
  ];
  /* Level K first, then Level 1, each in the lessons' order (the street map and "Next shop" follow this list) */
  var ORDER = ['k-long', 'k-where', 'c-clock', 'c-coins', 'c-meas', 'c-shapes', 'c-graph'];
  L.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });
  var BY = {}; L.forEach(function (l, n) { l.n = n; BY[l.id] = l; });

  /* the minute hand points at 12 for :00 and at 6 for :30; the short hand points at the hour (at :30 it sits just past it) */
  function whyClock(h, m) { return m === 0 ? 'The long hand is on 12. The short hand is on ' + h + '.' : 'The long hand is on 6. The short hand is just past ' + h + '.'; }

  window.MARKETBANK = {
    levels: L, by: BY, T: T, CV: CV, CN: CN, sum: sum, fewest: fewest,
    make: function (lv, k) { var l = BY[lv]; return l ? l.make(k) : null; },
    /* THE JUDGE: the errand as it was made, and what he did:
       len -> the index he tapped; tset -> { hour: number the short hand points at, min: number the long hand points at };
       tread, count -> the choice he tapped; pay -> the coins in the tray (['d','n','p',...]). */
    judge: function (e, a) {
      if (!e) return { ok: false };
      if (e.kind === 'len') { var t = e.most ? Math.max.apply(null, e.lens) : Math.min.apply(null, e.lens), ri = e.lens.indexOf(t);
        return { ok: +a === ri, right: ri, why: (e.trap ? 'Line up the ends first. ' : '') + 'The ' + (e.most ? 'longest' : 'shortest') + ' ribbon is ' + t + ' long.' }; }
      if (e.kind === 'tset') { var mp = e.m === 0 ? 12 : 6, ok = a && +a.hour === e.h && +a.min === mp;
        return { ok: !!ok, right: { hour: e.h, min: mp }, why: whyClock(e.h, e.m) }; }
      if (e.kind === 'tread') return { ok: a === T(e.h, e.m), right: T(e.h, e.m), why: whyClock(e.h, e.m) };
      if (e.kind === 'count') { var run = 0, steps = e.coins.map(function (c) { run += CV[c]; return run; });
        return { ok: +a === e.n, right: e.n, why: 'Biggest first: ' + steps.join(', ') + '. That is ' + e.n + '¢.' }; }
      if (e.kind === 'put') { var okc = PUT[e.w]; return { ok: okc.indexOf(+a) >= 0, right: okc, why: e.w === 'between' ? 'Between: an apple on each side.' : 'The pear goes ' + e.w + ' the apple.' }; }
      if (e.kind === 'units') return { ok: +a === e.n, right: e.n, have: +a, why: 'Cubes end to end, right to the end: ' + e.n + ' cubes.' };
      if (e.kind === 'diff') return { ok: +a === e.n, right: e.n, why: 'Red is ' + e.a + ' cubes. Blue is ' + e.b + '. ' + e.a + ' − ' + e.b + ' = ' + e.n + '.' };
      if (e.kind === 'sides') { var ri2 = -1; e.shapes.forEach(function (x, i) { if (x.n === e.n) ri2 = i; });
        return { ok: +a === ri2, right: ri2, why: 'Count the ' + e.what + 's: ' + e.n + ' ' + e.what + 's.' }; }
      if (e.kind === 'sname') return { ok: a === e.shape.name, right: e.shape.name, why: e.shape.n + ' sides and ' + e.shape.n + ' corners: a ' + e.shape.name + '.' };
      if (e.kind === 'graph') return { ok: String(a) === String(e.n), right: e.n, why: e.q === 'more' ? e.v[e.i] + ' − ' + e.v[e.j] + ' = ' + e.n + '.' : e.q === 'all' ? e.v.join(' + ') + ' = ' + e.n + '.' : 'Count the pictures in each column.' };
      if (e.kind === 'pay') { var s = sum(a || []); return { ok: s === e.n, right: e.n, have: s, why: 'One way: ' + fewest(e.n).map(function (c) { return CV[c] + '¢'; }).join(' + ') + ' = ' + e.n + '¢.' }; }
      return { ok: false };
    }
  };
})();
