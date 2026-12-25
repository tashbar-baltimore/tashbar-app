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
  var CV = { p: 1, n: 5, d: 10, q: 25 }, CN = { p: 'penny', n: 'nickel', d: 'dime', q: 'quarter' };
  var MP = function (m) { return m === 0 ? 12 : m / 5; };   /* the number the long hand points at */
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
  var FRUIT = ['an apple', 'a pear', 'a peach', 'a bag of grapes', 'a plum', 'a banana', 'two apples'];   /* THE COUNTER: each has its library picture on the counter (no orange: none in the library) */
  /* THE COUNTER (G-MARKET-5, 2026-12-25; GAME-DEPTH-AUDIT Market L1, catalog 038): Eli pays from his OWN handful of coins, not an endless
     supply. It always holds one way to make the price (the fewest coins) and two more coins, so it holds more than the price: he must choose
     which coins make it. One extra is the biggest coin that fits the price (paying it too is too much), one a nickel or a penny. */
  function purse(n, q) { var set = q ? ['q', 'd', 'n', 'p'] : ['d', 'n', 'p'], big = set.filter(function (c) { return CV[c] <= n; })[0] || 'p';
    return shuf(fewest(n, q).concat([big, rnd(0, 1) ? 'n' : 'p'])); }
  function pay(lo, hi) { var n = rnd(lo, hi); return { kind: 'pay', n: n, purse: purse(n, false), what: FRUIT[rnd(0, FRUIT.length - 1)], ask: 'Pay ' + n + '¢.' }; }
  /* REV2: change is counted UP from the price: pennies to a 5, a nickel to a 10, dimes to 50, then quarters to 100 */
  function countUp(pr) { var c = pr, st = [];
    while (c % 5) { c++; st.push(c); } if (c % 10 && c < 100) { c += 5; st.push(c); }
    while (c < 100 && (100 - c) % 25) { c += 10; st.push(c); } while (c < 100) { c += 25; st.push(c); }
    return 'Count up from ' + pr + '¢: ' + st.join(', ') + '. That is ' + (100 - pr) + '¢.'; }
  /* MKT-DIME (2026-12-21): How to do it for THIS errand, from its own price or coins, never a made-up "10, 20, 30":
     dimes only while they fit, then the next coin; a coin that would go past the price is named as too much. */
  var PL = { p: 'Pennies', n: 'Nickels', d: 'Dimes', q: 'Quarters' };
  function groups(cs) { var t = 0, out = [], i = 0;
    while (i < cs.length) { var c = cs[i], run = []; while (i < cs.length && cs[i] === c) { t += CV[c]; run.push(t); i++; }
      out.push(run.length === 1 ? 'A ' + CN[c] + ': ' + run[0] + '.' : PL[c] + ': ' + run.join(', ') + '.'); }
    return out; }
  function paySteps(n, q) { var cs = fewest(n, q), set = q ? ['q', 'd', 'n', 'p'] : ['d', 'n', 'p'], t = 0, out = ['The price is ' + n + '¢. Biggest coins first.'];
    set.forEach(function (c) { var k = cs.filter(function (x) { return x === c; }); if (k.length) { out = out.concat(groups(k).map(function (g) { return g.replace(/(\d+)/g, function (d) { return String(+d + t); }); })); t += k.length * CV[c]; }
      else if (t < n && c !== 'p') out.push(t ? 'A ' + CN[c] + ' would make ' + (t + CV[c]) + '¢. Too much!' : 'A ' + CN[c] + ' is ' + CV[c] + '¢. Too much for ' + n + '¢!'); });
    out.push('Stop at ' + n + '¢.'); return out; }
  function countSteps(cs) { return ['Biggest first.'].concat(groups(cs.slice().sort(function (a, b) { return CV[b] - CV[a]; })), ['That is ' + sum(cs) + '¢.']); }
  function fewest(n, q) { var cs = []; (q ? ['q', 'd', 'n', 'p'] : ['d', 'n', 'p']).forEach(function (c) { while (n >= CV[c]) { cs.push(c); n -= CV[c]; } }); return cs; }

  /* ---------- the fruit shelf (Level K, g0-math/where: above, below, beside, between) ---------- */
  var PUT = { above: [1], below: [7], beside: [3, 5], between: [4] };
  function put(w) {
    if (w === 'between') { return { kind: 'put', w: w, apples: [3, 5], slots: [1, 4, 7], ask: 'Put the pear between the apples.' }; }
    return { kind: 'put', w: w, apples: [4], slots: [1, 3, 5, 7], ask: 'Put the pear ' + w + ' the apple.' };
  }
  /* ---------- the ribbon counter (Level 1, g1-math/meas: cubes end to end, no gaps) ---------- */
  function units(n) { return { kind: 'units', n: n || rnd(3, 10), ask: 'Lay cubes under the ribbon.' }; }
  function diff() { var a = rnd(6, 10), b = rnd(2, a - 2), d = a - b, o = [d, d > 1 && rnd(0, 1) ? d - 1 : d + 1, a];
    return { kind: 'diff', a: a, b: b, n: d, opts: shuf(o), ask: 'How many cubes longer is red?' }; }

  /* ---------- the sign-maker (Level 1, g1-math/shp: name a shape by its sides and corners; turning and size do not change it) ---------- */
  var SH = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon' };
  function shape(k) {   /* k: 'tri', 'sq', 'rect', 'quad' (no two sides the same), 'pent', 'hex'; points in a 100x100 box, turned and (triangles) stretched */
    var n = { tri: 3, sq: 4, rect: 4, quad: 4, pent: 5, hex: 6 }[k], rot = rnd(0, 359), pts = [], i;
    if (k === 'quad') pts = [[-42, -26], [30, -40], [44, 28], [-26, 38]];
    else if (k === 'rect') { var w = 44, h = 22; rot = rnd(0, 1) * 90 + rnd(-12, 12); pts = [[-w, -h], [w, -h], [w, h], [-w, h]]; }
    else if (k === 'sq') { rot = rnd(0, 1) * 45; for (i = 0; i < 4; i++) { var a0 = Math.PI / 4 + i * Math.PI / 2; pts.push([40 * Math.cos(a0), 40 * Math.sin(a0)]); } }
    else { var sx = k === 'tri' && rnd(0, 1) ? 0.55 : 1; for (i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; pts.push([46 * Math.cos(a) * sx, 46 * Math.sin(a)]); } }
    var c = Math.cos(rot * Math.PI / 180), si = Math.sin(rot * Math.PI / 180);
    return { k: k, n: n, name: k === 'rect' ? 'rectangle' : k === 'quad' ? 'quadrilateral' : SH[n], pts: pts.map(function (p) { return [Math.round(50 + p[0] * c - p[1] * si), Math.round(50 + p[0] * si + p[1] * c)]; }) };
  }
  function sides(what) { var ks = shuf(['tri', 'sq', 'pent', 'hex']).slice(0, 3), sh = ks.map(shape), t = sh[rnd(0, 2)];
    return { kind: 'sides', what: what, n: t.n, shapes: sh, ask: 'Find the sign with ' + t.n + ' ' + what + 's.' }; }
  function sname() { var k = ['tri', 'sq', 'rect', 'pent', 'hex'][rnd(0, 4)], t = shape(k);
    var all = shuf(['triangle', 'square', 'rectangle', 'pentagon', 'hexagon'].filter(function (x) { return x !== t.name && !(t.name === 'square' && x === 'rectangle'); }));
    if (t.name !== 'rectangle' && t.name !== 'square') all = ['rectangle'].concat(all.filter(function (x) { return x !== 'rectangle'; }));   /* the longest word is not a give-away (MISTAKES 7c) */
    return { kind: 'sname', shape: t, opts: shuf([t.name, all[0], all[1]]), ask: 'What shape is this sign?' }; }
  /* build the sign (M5-REV1: he makes the shape, never names it from three): a regular shape with n corners */
  var MK1 = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon' };
  function reg(n) { var pts = [], i; for (i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n + (n === 4 ? Math.PI / 4 : 0); pts.push([Math.round(50 + 44 * Math.cos(a)), Math.round(50 + 44 * Math.sin(a))]); } return { n: n, pts: pts }; }
  function smake(names) { var n = rnd(3, 6); return { kind: 'smake', n: n, name: names[n], ask: 'Make a ' + names[n] + ' sign.' }; }
  /* ---------- the stall's picture graph (Level 1, g1-math/graph) ---------- */
  var FR = ['apples', 'pears', 'bananas', 'grapes'];
  function gdata(nf) { var v = []; while (v.length < (nf || 3)) { var x = rnd(1, 9); if (v.indexOf(x) < 0) v.push(x); } return v; }
  function three3(a, b, c) { var o = [a]; [b, c, a + 1, a + 2, a - 1].forEach(function (x) { if (o.length < 3 && x > 0 && o.indexOf(x) < 0) o.push(x); }); return shuf(o); }
  function graph(q, nf) { var v = gdata(nf), big = v.indexOf(Math.max.apply(null, v)), sm = v.indexOf(Math.min.apply(null, v)), i = rnd(0, v.length - 1);
    /* F2 (lesson g1-math/graph makes the graph): he puts the pictures in one column, up to the number sold */
    if (q === 'set') return { kind: 'graph', q: q, v: v, i: i, n: v[i], ask: 'Show ' + v[i] + ' ' + (v[i] === 1 ? FR[i].slice(0, -1) : FR[i]) + ' on the graph.' };
    if (q === 'read') return { kind: 'graph', q: q, v: v, i: i, n: v[i], opts: three3(v[i], v[i] + 1, v[(i + 1) % v.length]), ask: 'How many ' + FR[i] + ' were sold?' };
    if (q === 'most' || q === 'fewest') { var r = q === 'most' ? big : sm; return { kind: 'graph', q: q, v: v, n: FR[r], opts: FR.slice(0, v.length), ask: 'Which sold the ' + q + '?' }; }
    if (q === 'more') { var j = rnd(0, 1) ? sm : v.map(function (x, ii) { return ii; }).filter(function (x) { return x !== big && x !== sm; })[0], d = v[big] - v[j];
      return { kind: 'graph', q: q, v: v, i: big, j: j, n: d, opts: three3(d, v[big], d + 1), ask: 'How many more ' + FR[big] + ' than ' + FR[j] + '?' }; }
    var t = v.reduce(function (a, b) { return a + b; }, 0); return { kind: 'graph', q: 'all', v: v, n: t, opts: three3(t, t + 1, v[big]), ask: 'How many were sold in all?' };
  }

  /* ---------- Level 2 (seat M5, 2026-12-20): the same shops, Grade 2 numbers ---------- */
  /* the tower clock to 5 minutes (g2-math/time1: count by 5s): the long hand on 4 is 20 minutes */
  function m5(lo, hi) { return 5 * rnd(lo, hi); }
  function tread5(h, m) { var o = [T(h, m), T(h, m / 5), T(nx(h), m)];   /* the traps: the number the long hand is on, and the next hour */
    return { kind: 'tread', h: h, m: m, opts: shuf(o), ask: 'What time is it?' }; }
  /* the fruit stall with quarters (g2-math/money1) */
  function qcount() {
    for (;;) { var q = rnd(1, 3), d = rnd(0, 2), n = rnd(0, 1), p = rnd(0, 4), cs = [], i;
      if (d + n + p === 0) continue; for (i = 0; i < q; i++) cs.push('q'); for (i = 0; i < d; i++) cs.push('d'); for (i = 0; i < n; i++) cs.push('n'); for (i = 0; i < p; i++) cs.push('p');
      var t = sum(cs), o = [t, t - 15 * q, t + (rnd(0, 1) ? 5 : -5)];   /* the trap: a quarter counted as a dime */
      if (o[1] > 0 && o[2] > 0 && o[1] !== o[2] && t <= 99) return { kind: 'count', coins: cs, n: t, opts: shuf(o), ask: 'How much does Eli have?' }; }
  }
  function qpay(lo, hi) { var n = rnd(lo, hi); return { kind: 'pay', n: n, coinset: ['q', 'd', 'n', 'p'], purse: purse(n, true), what: FRUIT[rnd(0, FRUIT.length - 1)], ask: 'Pay ' + n + '¢.' }; }
  /* cups, pints, quarts (g2-math/cap1, seat M1 asked): the lesson's own glass (1 cup), bottle (1 pint) and pitcher (1 quart) */
  var JV = { cup: 1, pint: 2, quart: 4 }, JS = { cup: 'cups', pint: 'pints', quart: 'quarts' }, J1 = { cup: 'cup', pint: 'pint', quart: 'quart' };
  function jug(from, to) { var k = from === 'quart' && to === 'pint' ? rnd(1, 4) : rnd(2, from === 'quart' && to === 'cup' ? 3 : 5), n = k * JV[from] / JV[to];
    /* VALUES-2 (2026-12-23): [n, k, n + 1] put the right number in the middle every time (23 of 23). Now one of three real-slip pairs, at
       random: the unconverted number and one too many (right in the middle), the unconverted number and one too few (right is biggest), or
       one too many and one whole extra jug's worth (right is smallest) */
    var r3 = n / k, pairs = [[k, n + 1], [k, n - 1], [n + 1, n + r3]].filter(function (p) { return p[0] !== p[1] && p[0] > 0 && p[1] > 0 && p.indexOf(n) < 0; }), pr = pairs[rnd(0, pairs.length - 1)];
    return { kind: 'jug', from: from, to: to, k: k, n: n, opts: shuf([n].concat(pr)), ask: 'Zeidy needs ' + k + ' ' + (k === 1 ? J1[from] : JS[from]) + '. How many ' + JS[to] + '?' }; }
  function jugfill(w) { var n = w === 'pint' ? rnd(2, 5) : rnd(2, 3), c = n * JV[w];
    return { kind: 'jugfill', w: w, n: n, cups: c, ask: 'Fill the kiddush urn with ' + c + ' cups.' }; }
  /* F2 (lesson cap1): cups up to 5, and the two can hold the same */
  function jugmore() { for (;;) { var a = { u: 'cup', k: rnd(2, 5) }, b = rnd(0, 1) ? { u: 'pint', k: rnd(1, 2) } : { u: 'quart', k: 1 }, ta = a.k * JV[a.u], tb = b.k * JV[b.u];
      if (Math.abs(ta - tb) > 2) continue; var o = rnd(0, 1) ? [a, b] : [b, a];
      return { kind: 'jugmore', o: o, ask: 'Which holds more milk? Or the same?' }; } }
  /* F2 (lesson cap1's things): which one do we weigh in pounds (or ounces, grams, kilograms)? Three pictures, one fits */
  var HEAVY = [{ w: 'a pin', pic: '/pics/px-pin.webp', h: 0 }, { w: 'a leaf', pic: '/pics/px-leaf.webp', h: 0 }, { w: 'an apple', pic: '/pics/cn-food-apple.webp', h: 0 }, { w: 'a set of keys', pic: '/pics/px-keys.webp', h: 0 },
    { w: 'a dog', pic: '/pics/px-dog.webp', h: 1 }, { w: 'a chair', pic: '/pics/px-chair.webp', h: 1 }, { w: 'a pony', pic: '/pics/px-pony.webp', h: 1 }, { w: 'a hay bale', pic: '/pics/px-hay.webp', h: 1 }];
  function heavy() { var h = rnd(0, 1), met = rnd(0, 1), unit = met ? (h ? 'kilograms' : 'grams') : (h ? 'pounds' : 'ounces');
    var yes = shuf(HEAVY.filter(function (x) { return x.h === h; }))[0], no = shuf(HEAVY.filter(function (x) { return x.h !== h; })).slice(0, 2), items = shuf([yes].concat(no));
    return { kind: 'heavy', h: h, unit: unit, items: items, right: items.indexOf(yes), ask: 'Which one do we weigh in ' + unit + '?' }; }
  /* change from a dollar (g2-math/money2): count up from the price to 100 */
  var lastPr = 0;   /* REV-G-MARKET-COUNTER SHOULD-2: never the same price twice in a row */
  function change(by5) { var pr; do { pr = by5 ? m5(3, 18) : rnd(21, 94); if (pr % 5 === 0 && !by5) pr++; } while (pr === lastPr); lastPr = pr;
    return { kind: 'pay', n: 100 - pr, price: pr, coinset: ['q', 'd', 'n', 'p'], purse: purse(100 - pr, true), change: true, what: 'his change', ask: 'Eli paid $1 for ' + pr + '¢. Give his change.' }; }
  /* the ruler counter (g2-math/len1 inches, len2 centimeters): a ruler is a number line */
  function rread(u, max, trap) { for (;;) { var n = rnd(2, max - 3), s0 = trap ? rnd(1, Math.min(4, max - n)) : 0, o = [n];
      [s0 + n, n + 1, n - 1, n + 2].forEach(function (x) { if (o.length < 3 && x > 0 && x <= max && o.indexOf(x) < 0) o.push(x); });
      if (o.length === 3) return { kind: 'rread', u: u, max: max, s: s0, n: n, opts: shuf(o), ask: 'How long is the ribbon?' }; } }
  function rcut(u, max) { var n = rnd(2, max - 1); return { kind: 'rcut', u: u, max: max, n: n, ask: 'Cut the ribbon at ' + n + ' ' + (u === 'in' ? 'inches' : 'cm') + '.' }; }
  function rdiff(u, max) { for (;;) { var a = rnd(5, max), b = rnd(Math.max(2, a - 9), a - 2), d = a - b, o = [d, a, d + (rnd(0, 1) && d > 1 ? -1 : 1)];
      if (new Set(o).size === 3) return { kind: 'rdiff', u: u, max: max, a: a, b: b, n: d, opts: shuf(o), ask: 'How much longer is red?' }; } }
  /* the sign-maker, Grade 2 names (g2-math/geo1): every 4-sided shape is a quadrilateral */
  var SH2 = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon' };
  function sides2(what) { var ks = shuf(['tri', ['quad', 'sq', 'rect'][rnd(0, 2)], 'pent', 'hex']).slice(0, 3), sh = ks.map(shape), t = sh[rnd(0, 2)];
    return { kind: 'sides', what: what, n: t.n, shapes: sh, ask: 'Find the sign with ' + t.n + ' ' + what + 's.' }; }
  function sname2() { var k = ['tri', 'quad', 'sq', 'rect', 'pent', 'hex', 'tri', 'pent', 'hex'][rnd(0, 8)], t = shape(k); t.name = SH2[t.n];
    var all = shuf(['triangle', 'pentagon', 'hexagon'].filter(function (x) { return x !== t.name; }));
    if (t.name !== 'quadrilateral') all.unshift('quadrilateral');   /* the longest word is not a give-away (MISTAKES 7c) */
    return { kind: 'sname', g2: true, shape: t, opts: shuf([t.name, all[0], all[1]]), ask: 'What shape is this sign?' }; }
  /* the bar graph of what sold (g2-math/data1): read a bar on the scale, make a bar, compare */
  function bdata() { var v = []; while (v.length < 4) { var x = rnd(1, 9); if (v.indexOf(x) < 0) v.push(x); } return v; }
  function bar(q) { var v = bdata(), big = v.indexOf(Math.max.apply(null, v)), sm = v.indexOf(Math.min.apply(null, v)), i = rnd(0, 3);
    if (q === 'set') { var n = v[i]; return { kind: 'barset', v: v, i: i, n: n, ask: n === 1 ? '1 ' + FR[i].slice(0, -1) + ' was sold. Make that bar.' : n + ' ' + FR[i] + ' were sold. Make that bar.' }; }
    if (q === 'read') return { kind: 'bar', q: q, v: v, i: i, n: v[i], opts: three3(v[i], v[i] + 1, v[(i + 1) % 4]), ask: 'How many ' + FR[i] + ' were sold?' };
    /* F2 (lesson g2-math/data1): totals of two bars, and of all four */
    if (q === 'two') { var p = shuf([0, 1, 2, 3]).slice(0, 2).sort(), t2 = v[p[0]] + v[p[1]]; return { kind: 'bar', q: q, v: v, i: p[0], j: p[1], n: t2, opts: three3(t2, t2 + 1, v[p[0]]), ask: 'How many ' + FR[p[0]] + ' and ' + FR[p[1]] + ' in all?' }; }
    if (q === 'all') { var t4 = v[0] + v[1] + v[2] + v[3]; return { kind: 'bar', q: q, v: v, n: t4, opts: three3(t4, t4 + 1, t4 - 1), ask: 'How many were sold in all?' }; }
    var d = v[big] - v[sm]; return { kind: 'bar', q: 'more', v: v, i: big, j: sm, n: d, opts: three3(d, v[big], d + 1), ask: 'How many more ' + FR[big] + ' than ' + FR[sm] + '?' }; }

  /* each level: 8 errands; k = 0..7 is the errand's place in the run (the last 3 are "before the clock strikes": the harder ones) */
  var L = [
    { id: 'k-long', icon: '/pics/world-ic-sewing.webp', skill: 'MATH.MEAS.L01.01', lesson: 'g0-math/long', level: 'K', shop: 'ribbon', name: 'The ribbon shop', does: 'find the longest and the shortest',
      make: function (k) { return [2, 5, 7].indexOf(k) >= 0 ? units(rnd(3, 8)) : [1, 3, 6].indexOf(k) >= 0 ? len(true, true) : len(k !== 4); } },
    { id: 'c-clock', icon: '/pics/kabc-pic-clock.webp', skill: 'MATH.MEAS.L02.02', lesson: 'g1-math/clock', level: '1', shop: 'clock', name: 'The tower clock', does: 'set the clock to the hour and half hour',
      make: function (k) { var h = rnd(1, 12), m = k < 2 ? 0 : (k < 5 ? (rnd(0, 1) ? 30 : 0) : 30); return [1, 4, 6].indexOf(k) >= 0 ? tread(h, m) : tset(h, m); } },
    { id: 'c-coins', icon: '/pics/world-ic-budgeting.webp', skill: 'MATH.MEAS.L02.03', lesson: 'g1-math/coins', level: '1', shop: 'stall', name: 'The fruit stall', does: 'count coins and pay',
      make: function (k) { return [1, 4].indexOf(k) >= 0 ? count(k < 3 ? 2 : 4) : k === 7 ? count(4) : pay(k < 3 ? 6 : 21, k < 3 ? 19 : 49); } },
    { id: 'k-where', icon: '/pics/kabc-pic-pear.webp', skill: 'MATH.GEO.L01.02', lesson: 'g0-math/where', level: 'K', shop: 'shelf', name: 'The fruit shelf', does: 'put it above, below, beside or between',
      make: function (k) { return put(['above', 'below', 'beside', 'above', 'below', 'between', 'beside', 'between'][k] || 'above'); } },
    { id: 'c-meas', icon: '/pics/kabc-pic-inchworm.webp', skill: 'MATH.MEAS.L02.01', lesson: 'g1-math/meas', level: '1', shop: 'ribbon', name: 'The ribbon counter', does: 'measure with cubes',
      make: function (k) { return k === 3 || k === 6 || k === 7 ? diff() : units(); } },
    { id: 'c-shapes', icon: '/pics/world-ic-woodshop.webp', skill: 'MATH.GEO.L02.01', lesson: 'g1-math/shp', level: '1', shop: 'signs', name: 'The sign-maker', does: 'name a shape by its sides and corners',
      make: function (k) { return [0, 2, 5].indexOf(k) >= 0 ? sides('side') : [1, 4].indexOf(k) >= 0 ? sides('corner') : k === 3 || k === 7 ? smake(MK1) : sname(); } },
    { id: 'c-graph', icon: '/pics/ycb-ic-store.webp', skill: 'MATH.STAT.L02.01', lesson: 'g1-math/graph', level: '1', shop: 'stall', name: 'What we sold', does: 'read a picture graph',
      make: function (k) { return graph(['read', 'most', 'set', 'fewest', 'more', 'set', 'more', 'all'][k] || 'read'); } },
    /* Level 2 (seat M5): the Grade 2 lessons have no skill code of their own, so each shop has the game's own (as the Bakery's B2) */
    { id: 'm2-clock', icon: '/pics/kabc-pic-clock.webp', skill: 'MKT.TIME.L03', lesson: 'g2-math/time1', level: '2', shop: 'clock', name: 'The tower clock: 5 minutes', does: 'tell and set the time to 5 minutes',
      make: function (k) { var h = rnd(1, 12), m = k < 2 ? m5(1, 5) : m5(1, 11); return [0, 2, 5, 7].indexOf(k) >= 0 ? tread5(h, m) : tset(h, m); } },
    { id: 'm2-coins', icon: '/pics/g2m-coin-quarter.webp', skill: 'MKT.MONEY.L03', lesson: 'g2-math/money1', level: '2', shop: 'stall', name: 'The fruit stall: quarters', does: 'count coins with quarters and pay',
      make: function (k) { return [0, 2, 5, 7].indexOf(k) >= 0 ? qcount() : qpay(k < 4 ? 26 : 41, k < 4 ? 45 : 95); } },
    { id: 'm2-change', icon: '/pics/world-ic-budgeting.webp', skill: 'MKT.CHANGE.L03', lesson: 'g2-math/money2', level: '2', shop: 'stall', name: 'Change from a dollar', does: 'count up from the price to $1',
      make: function (k) { return change(k < 4); } },
    { id: 'm2-cap', icon: '/pics/px-pitcher.webp', skill: 'MKT.CAP.L03', lesson: 'g2-math/cap1', level: '2', shop: 'stall', name: 'The milk stall: cups, pints, quarts', does: 'measure in cups, pints and quarts, and pick a unit for weight',
      make: function (k) { return [jug('pint', 'cup'), jugmore(), jugfill('pint'), jug('quart', 'pint'), heavy(), jugfill('quart'), jug('quart', 'cup'), jugmore()][k] || jug('pint', 'cup'); } },
    { id: 'm2-inch', icon: '/pics/school-rulers.webp', skill: 'MKT.LEN.L03', lesson: 'g2-math/len1', level: '2', shop: 'ribbon', name: 'The ruler: inches', does: 'measure and cut in inches',
      make: function (k) { return k === 7 ? rdiff('in', 11) : [1, 4, 6].indexOf(k) >= 0 ? rcut('in', 12) : rread('in', 12, k >= 3); } },
    { id: 'm2-cm', icon: '/pics/tape-measure-hook.webp', skill: 'MKT.CM.L03', lesson: 'g2-math/len2', level: '2', shop: 'ribbon', name: 'The ruler: centimeters', does: 'measure in centimeters and find how much longer',
      make: function (k) { return [2, 5, 7].indexOf(k) >= 0 ? rdiff('cm', 15) : k === 1 ? rcut('cm', 15) : rread('cm', 15, k >= 3); } },
    { id: 'm2-shapes', icon: '/pics/world-ic-woodshop.webp', skill: 'MKT.GEO.L03', lesson: 'g2-math/geo1', level: '2', shop: 'signs', name: 'The sign-maker: quadrilaterals', does: 'name shapes by sides and corners',
      make: function (k) { return [0, 3].indexOf(k) >= 0 ? sides2('side') : [1, 5].indexOf(k) >= 0 ? sides2('corner') : k === 2 || k === 7 ? smake(SH2) : sname2(); } },
    { id: 'm2-graph', icon: '/pics/ycb-ic-store.webp', skill: 'MKT.STAT.L03', lesson: 'g2-math/data1', level: '2', shop: 'stall', name: 'The bar graph', does: 'read, make and compare bar graphs',
      make: function (k) { return k === 0 ? graph('read', 4) : bar(['read', 'set', 'read', 'more', 'set', 'two', 'more', 'all'][k] || 'read'); } },
    /* the final streets (M5-REV1, GREAT-GAMES 2): "Before the clock strikes": every shop of the level, mixed, the clock already running late */
    { id: 'k1-final', icon: '/pics/kabc-pic-clock.webp', skill: 'MKT.FINAL.L1', lesson: 'g1-math/graph', level: '1', shop: 'final', boss: true, name: 'Before the clock strikes', does: 'every errand of Levels K and 1, mixed',
      make: function (k) { return BY[['k-long', 'c-clock', 'c-coins', 'k-where', 'c-meas', 'c-shapes', 'c-graph', 'c-clock'][k] || 'c-clock'].make(rnd(3, 7)); } },
    { id: 'm2-final', icon: '/pics/kabc-pic-clock.webp', skill: 'MKT.FINAL.L2', lesson: 'g2-math/data1', level: '2', shop: 'final', boss: true, name: 'Before the clock strikes, Level 2', does: 'every errand of Level 2, mixed',
      make: function (k) { return BY[['m2-shapes', 'm2-clock', 'm2-coins', 'm2-inch', 'm2-change', 'm2-cm', 'm2-graph', 'm2-cap'][k] || 'm2-clock'].make(rnd(3, 7)); } }
  ];
  /* Level K first, then Level 1, each in the lessons' order (the street map and "Next shop" follow this list) */
  var ORDER = ['k-long', 'k-where', 'c-clock', 'c-coins', 'c-meas', 'c-shapes', 'c-graph', 'k1-final', 'm2-shapes', 'm2-clock', 'm2-coins', 'm2-change', 'm2-inch', 'm2-cm', 'm2-cap', 'm2-graph', 'm2-final'];
  L.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });
  var BY = {}; L.forEach(function (l, n) { l.n = n; BY[l.id] = l; });
  /* REV4 (ingredient 11e): errand 6 of every ordinary shop is a story errand: the same skill, for someone on the street */
  function story(e) {
    if (e.kind === 'tset') e.ask = 'Mincha is at ' + T(e.h, e.m) + '. Set the clock.';
    else if (e.kind === 'pay' && !e.change) e.ask = 'Bubby wants ' + e.what + '. Pay ' + e.n + '¢.';
    else if (e.kind === 'len' && !e.trap) e.ask = e.most ? 'Zeidy needs the longest ribbon. Tap it.' : 'The baby needs the shortest ribbon. Tap it.';
    else if (e.kind === 'units') e.ask = 'How long is Bubby\'s ribbon? Lay cubes.';
    else if (e.kind === 'rread') e.ask = 'How long is Bubby\'s ribbon?';
    else if (e.kind === 'rcut') e.ask = 'Bubby needs ' + e.n + ' ' + (e.u === 'in' ? 'inches' : 'cm') + '. Cut it.';
    else if (e.kind === 'jugfill') e.ask = 'Kiddush needs ' + e.cups + ' cups. Fill the urn.';
    else if (e.kind === 'smake') e.ask = 'The shul wants a ' + e.name + ' sign.';
    else if (e.kind === 'put') e.ask = 'Bubby wants the pear ' + e.w + (e.w === 'between' ? ' the apples.' : ' the apple.');
    else if (e.kind === 'sides') e.ask = e.ask.replace(/^Find the sign/, 'The shul needs the sign');
    else if (e.kind === 'graph' && e.q === 'set') e.ask = 'Zeidy sold ' + e.n + ' ' + (e.n === 1 ? FR[e.i].slice(0, -1) : FR[e.i]) + (e.n === 1 ? '. Show it.' : '. Show them.');
    else if (e.kind === 'tread') e.ask = 'Shmuli must leave now. What time is it?';
    else if (e.kind === 'count') e.ask = 'Eli found coins. How much does he have?';
    else if (e.kind === 'rdiff') e.ask = 'Bubby wants red. How much longer is it?';
    else return e;
    e.story = true; return e; }
  L.forEach(function (l) { if (l.boss) return; var mk = l.make; l.make = function (k) { var e = mk(k); return k === 5 ? story(e) : e; }; });

  /* the minute hand points at 12 for :00 and at 6 for :30; the short hand points at the hour (at :30 it sits just past it) */
  function whyClock(h, m) { return m === 0 ? 'The long hand is on 12. The short hand is on ' + h + '.' : m === 30 ? 'The long hand is on 6. The short hand is just past ' + h + '.'
    : 'The long hand is on ' + (m / 5) + ': count by 5s, ' + m + ' minutes. The short hand is past ' + h + '.'; }

  window.MARKETBANK = {
    levels: L, by: BY, reg: reg, JV: JV, JS: JS, T: T, CV: CV, CN: CN, MP: MP, sum: sum, fewest: fewest, paySteps: paySteps, countSteps: countSteps,
    make: function (lv, k) { var l = BY[lv]; return l ? l.make(k) : null; },
    /* THE JUDGE: the errand as it was made, and what he did:
       len -> the index he tapped; tset -> { hour: number the short hand points at, min: number the long hand points at };
       tread, count -> the choice he tapped; pay -> the coins in the tray (['d','n','p',...]). */
    judge: function (e, a) {
      if (!e) return { ok: false };
      if (e.kind === 'len') { var t = e.most ? Math.max.apply(null, e.lens) : Math.min.apply(null, e.lens), ri = e.lens.indexOf(t);
        return { ok: +a === ri, right: ri, why: (e.trap ? 'Line up the ends first. ' : '') + 'The ' + (e.most ? 'longest' : 'shortest') + ' ribbon is ' + t + ' long.' }; }
      if (e.kind === 'tset') { var mp = MP(e.m), ok = a && +a.hour === e.h && +a.min === mp;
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
      if (e.kind === 'graph' && e.q === 'set') return { ok: +a === e.n, right: e.n, why: e.n + ' ' + (e.n === 1 ? FR[e.i].slice(0, -1) : FR[e.i]) + ': ' + e.n + ' pictures in the column.' };
      if (e.kind === 'graph') return { ok: String(a) === String(e.n), right: e.n, why: e.q === 'more' ? e.v[e.i] + ' − ' + e.v[e.j] + ' = ' + e.n + '.' : e.q === 'all' ? e.v.join(' + ') + ' = ' + e.n + '.' : 'Count the pictures in each column.' };
      if (e.kind === 'smake') return { ok: +a === e.n, right: e.n, why: 'A ' + e.name + ' has ' + e.n + ' corners and ' + e.n + ' sides.' };
      if (e.kind === 'rread') return { ok: +a === e.n, right: e.n, why: e.s ? 'It starts at ' + e.s + ' and ends at ' + (e.s + e.n) + ': ' + (e.s + e.n) + ' − ' + e.s + ' = ' + e.n + '.' : 'It starts at 0 and ends at ' + e.n + '.' };
      if (e.kind === 'rcut') return { ok: +a === e.n, right: e.n, why: 'Start at 0 and count ' + e.n + '.' };
      if (e.kind === 'jug') { var per = JV[e.from] / JV[e.to], add = []; for (var j = 0; j < e.k; j++) add.push(per);
        return { ok: +a === e.n, right: e.n, why: '1 ' + J1[e.from] + ' is ' + per + ' ' + JS[e.to] + '. ' + add.join(' + ') + ' = ' + e.n + ' ' + JS[e.to] + '.' }; }
      if (e.kind === 'jugfill') { var cnt = []; for (var j2 = 1; j2 <= e.n; j2++) cnt.push(j2 * JV[e.w]);
        return { ok: +a === e.n, right: e.n, have: +a, why: '1 ' + J1[e.w] + ' is ' + JV[e.w] + ' cups. Count: ' + cnt.join(', ') + '. That is ' + e.n + ' ' + (e.w === 'pint' ? 'bottles' : 'pitchers') + '.' }; }
      if (e.kind === 'jugmore') { var tt = e.o.map(function (x) { return x.k * JV[x.u]; }), ri2 = tt[0] === tt[1] ? 'same' : tt[0] > tt[1] ? 0 : 1;
        return { ok: String(a) === String(ri2), right: ri2, why: e.o.map(function (x, i) { return x.u === 'cup' ? x.k + ' cups' : x.k + ' ' + (x.k === 1 ? J1[x.u] : JS[x.u]) + ' is ' + tt[i] + ' cups'; }).join('. ') + '. ' + (tt[0] === tt[1] ? 'They hold the same.' : Math.max(tt[0], tt[1]) + ' cups is more.') }; }
      if (e.kind === 'heavy') return { ok: +a === e.right, right: e.right, why: e.h ? 'Heavy things are weighed in pounds or kilograms: ' + e.items[e.right].w + '.' : 'Light things are weighed in ounces or grams: ' + e.items[e.right].w + '.' };
      if (e.kind === 'rdiff') return { ok: +a === e.n, right: e.n, why: 'Red is ' + e.a + '. Blue is ' + e.b + '. ' + e.a + ' − ' + e.b + ' = ' + e.n + '.' };
      if (e.kind === 'bar') return { ok: String(a) === String(e.n), right: e.n, why: e.q === 'more' ? e.v[e.i] + ' − ' + e.v[e.j] + ' = ' + e.n + '.' : e.q === 'two' ? e.v[e.i] + ' + ' + e.v[e.j] + ' = ' + e.n + '.' : e.q === 'all' ? e.v.join(' + ') + ' = ' + e.n + '.' : 'Look across from the top of the bar to the number.' };
      if (e.kind === 'barset') return { ok: +a === e.n, right: e.n, why: 'The top of the bar goes across from ' + e.n + '.' };
      if (e.kind === 'pay') { var s = sum(a || []); return { ok: s === e.n, right: e.n, have: s, why: (e.change ? countUp(e.price) : 'One way: ' + fewest(e.n, !!e.coinset).map(function (c) { return CV[c] + '¢'; }).join(' + ') + ' = ' + e.n + '¢.') }; }
      return { ok: false };
    }
  };
})();
