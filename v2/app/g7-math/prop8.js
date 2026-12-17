/* v2/app/g7-math/prop8.js: Level 7 Math, unit rates, proportions, proportional tables (MATH.ALG.L08.01 on the map; 7.RP.A.1-2, Pre-Algebra ch. 6).
   I can find a unit rate and solve a proportion. Builds on Level 6 ratios and on rat8b (dividing decimals).
   Story: shopping for the trip: two boys compare boxes of cereal, packs of rolls and bottles of water.
   Model: a unit rate is the price (or amount) for one; the better buy costs less for one; a proportion is two equal ratios, so do the same
   to the top and the bottom; a table is proportional when y ÷ x is the same in every row (y = kx).
   Kinds: pad (with the dot), pick (the better buy; is the table proportional), pick then pad (big moment), who.
   Mistake met head-on: 2 cups for 3 challahs, so 5 cups for 6 (he added 3 to both). Big moment: five shop compares: pick the better buy, then its price for one.
   Two-right test (PROMPT-V6 section 4): the three deals always have three different prices for one; a table is either proportional or not, and the
   "Yes" choices name different k's, only one of them true for every row. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/core-math-alg0702-today.webp', alt: 'Two boys in a grocery aisle compare a small and a big box of cereal',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var $$ = function (c) { return '$' + (c / 100).toFixed(2); };   /* cents to $4.20 */
  var N = function (v) { return String(Math.round(v * 100) / 100); };
  var FR = function (t, b) { return '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05"><span>' + t + '</span><span style="border-top:3px solid currentColor;padding:0 4px">' + b + '</span></span>'; };
  var TAB = function (xs, ys) { var td = 'style="border:2px solid #e3cf9e;padding:4px 14px;text-align:center"';
    return '<table style="margin:6px auto;border-collapse:collapse;font-size:24px;background:#fff"><tr><th ' + td + '>x</th>' + xs.map(function (x) { return '<td ' + td + '>' + N(x) + '</td>'; }).join('') + '</tr><tr><th ' + td + '>y</th>' + ys.map(function (y) { return '<td ' + td + '>' + N(y) + '</td>'; }).join('') + '</tr></table>'; };
  var ITEMS = [['rolls', 'roll'], ['bottles', 'bottle'], ['pens', 'pen'], ['apples', 'apple'], ['packs', 'pack']];
  var I = {
    /* the price for one */
    rate: function () { var c = R(4, 80) * 5, q = R(3, 12), it = PV.pick(ITEMS);
      return { kind: 'pad', n: c / 100, max: 3, dec: true, say: 'How much for one? Use the dot.', show: Bs(q + ' ' + it[0] + ' for ' + $$(c * q)), short: q + ' for ' + $$(c * q),
        why: $$(c * q) + ' ÷ ' + q + ' = <b>' + $$(c) + '</b> for one ' + it[1] + '.' }; },
    /* the better buy: three deals, three different prices for one */
    buy: function () { for (;;) { var it = PV.pick(ITEMS), qs = [], cs = [], c0 = R(15, 250);
        while (qs.length < 3) { var q = R(2, 24); if (qs.indexOf(q) < 0) qs.push(q); }
        cs = [c0, c0 + R(2, 25), c0 + R(27, 60)];   /* the first is the cheapest for one */
        var deals = qs.map(function (q, i) { return q + ' ' + it[0] + ' for ' + $$(q * cs[i]); });
        if (new Set(deals).size < 3) continue;
        return G4.shuf({ kind: 'pick', say: 'Which is the better buy?', show: '<div class="tstory">Find the price for one ' + it[1] + '.</div>', opts: deals, right: 0, n: deals[0], short: 'better buy ' + it[0],
          why: 'For one: ' + qs.map(function (q, i) { return $$(cs[i]); }).join(', ') + '. <b>' + deals[0] + '</b> costs least for one.' }); } },
    /* a/b = n/d */
    solve: function () { for (;;) { var b = R(2, 12), a = R(1, 15), d = R(2, 40), n = a * d / b; if (d === b || n % 1 || n < 1 || n > 200 || a === b) continue;
        return { kind: 'pad', n: n, max: 3, say: 'Solve the proportion. What is n?', show: B(FR(a, b) + ' = ' + FR('n', d)), short: a + '/' + b + ' = n/' + d,
          why: (d % b === 0 ? 'The bottom × ' + d / b + ', so the top × ' + d / b + ': ' + a + ' × ' + d / b : a + ' × ' + d + ' ÷ ' + b + ' = ' + a * d + ' ÷ ' + b) + ' = <b>' + n + '</b>.' }; } },
    /* is the table proportional? */
    prop: function () { for (;;) { var xs = [], k = PV.pick([2, 3, 4, 5, 6, 7, 8, 1.5, 2.5]), yes = R(0, 1), c = yes ? 0 : R(1, 5);
        while (xs.length < 3) { var x = R(1, 10); if (xs.indexOf(x) < 0) xs.push(x); } xs.sort(function (u, v) { return u - v; });
        var ys = xs.map(function (x) { return k * x + c; }), k1 = Math.round(ys[0] / xs[0] * 100) / 100, k2 = k + (R(0, 1) || k < 2 ? 1 : -1);
        var no = 'No: y ÷ x changes', ky = 'Yes: k is ' + N(yes ? k : k1) + ', so y = ' + N(yes ? k : k1) + 'x', kw = 'Yes: k is ' + N(yes ? k2 : k) + ', so y = ' + N(yes ? k2 : k) + 'x';
        if (ky === kw) continue;
        var opts = yes ? [ky, no, kw] : [no, ky, kw];
        /* the two-right test, by value: only the right choice fits every row */
        var fits = function (o) { if (o === no) return !yes; var kk = +o.split('= ')[1].replace('x', ''); return xs.every(function (x, i) { return Math.abs(kk * x - ys[i]) < 1e-9; }); };
        if (opts.filter(fits).length !== 1 || !fits(opts[0])) continue;
        return G4.shuf({ kind: 'pick', say: 'Is the table proportional?', show: TAB(xs, ys), opts: opts, right: 0, n: opts[0], short: 'table ' + ys.join(','),
          why: 'y ÷ x: ' + xs.map(function (x, i) { return N(ys[i] / x); }).join(', ') + '. ' + (yes ? 'Always ' + N(k) + ': <b>y = ' + N(k) + 'x</b>.' : 'Not the same: <b>not proportional</b>.') }); } },
    /* y = kx: find k */
    k: function () { var x = R(2, 12), k = R(3, 20) / 2, y = k * x;
      return { kind: 'pad', n: k, max: 3, dec: true, say: 'y = kx. What is k?', show: Bs('x = ' + x + ', y = ' + N(y)), short: 'x ' + x + ', y ' + N(y), why: 'k = y ÷ x = ' + N(y) + ' ÷ ' + x + ' = <b>' + N(k) + '</b>.' }; },
    /* a recipe grows */
    story: function () { for (;;) { var a = R(1, 6), b = PV.pick([2, 3, 4, 5]), c = R(2, 12), v = a * c / b; if (c === b || Math.abs(v * 10 - Math.round(v * 10)) > 1e-9 || v > 60) continue;
        return { kind: 'pad', n: Math.round(v * 10) / 10, max: 3, dec: true, say: 'How many cups of flour?', show: '<div class="tstory">' + a + ' cup' + (a > 1 ? 's' : '') + ' of flour make ' + b + ' challahs. Abba bakes ' + c + ' challahs.</div>' + B(FR(a, b) + ' = ' + FR('n', c)), short: a + ' cups for ' + b,
          why: 'For one challah: ' + a + ' ÷ ' + b + ' = ' + N(a / b) + ' cups. For ' + c + ': ' + N(a / b) + ' × ' + c + ' = <b>' + N(v) + '</b> cups.' }; } }
  };
  var LEVELS = [
    { name: 'Level 1: the price for one', n: 6, gen: function (k) { return [I.rate, I.solve, I.rate, I.buy, I.solve, I.k][k](); } },
    { name: 'Level 2: proportional or not', n: 6, gen: function (k) { return [I.buy, I.prop, I.story, I.k, I.prop, I.solve][k](); } },
    { name: 'Level 3: all of it', n: 6, gen: function (k) { return [I.story, I.buy, I.prop, I.rate, I.k, I.story][k](); } }
  ];
  var checkSet = function () { return [I.buy(), I.rate(), I.solve(), I.prop(), I.k(), I.story()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Which box?', run: function (sc) {
    PV.show(sc, STAGE.say('Which box is the <em>better buy</em>?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The small box: 12 bowls for $3.00.</p><p>The big box: 20 bowls for $4.40.</p><p>The big box costs more.</p><p>But which costs less for one bowl?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Which box?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which costs less for one bowl?', show: Bs('Small: $3.00 ÷ 12') + Bs('Big: $4.40 ÷ 20'), opts: ['The small box', 'The big box', 'They cost the same'], right: 1, n: 'the big box',
      why: 'Small: $3.00 ÷ 12 = $0.25 a bowl. Big: $4.40 ÷ 20 = <b>$0.22</b> a bowl.', pay: 'The big box!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.9, max: 2, dec: true, say: 'Warm-up! Divide.', show: B('3.60 ÷ 4 = ' + Q), short: '3.60 ÷ 4', why: '36 ÷ 4 = 9. <b>0.9</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! Make them equal.', show: B(FR(3, 5) + ' = ' + FR(Q, 20)), short: '3/5 = ?/20', why: '5 × 4 = 20, so 3 × 4 = <b>12</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return Bs(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the price for one', run: function (sc) {
    G4.worked(sc, 'A <em>unit rate</em> is for one.', steps(['4 rolls for $3.60', '$3.60 ÷ 4', '= $0.90', '$0.90 a roll']),
      ['4 rolls cost $3.60.', 'Share the price by 4.', 'That is $0.90.', 'One roll costs $0.90.'], 'Divide by how many. That is the price for one.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the better buy', run: function (sc) {
    G4.worked(sc, 'The better buy costs <em>less for one</em>.', steps(['12 bowls for $3.00', '$3.00 ÷ 12 = $0.25', '20 bowls for $4.40', '$4.40 ÷ 20 = $0.22', '$0.22 < $0.25']),
      ['The small box.', 'One bowl costs $0.25.', 'The big box.', 'One bowl costs $0.22.', 'The big box is the better buy.'], 'Find the price for one. The smaller price wins.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a proportion', run: function (sc) {
    G4.worked(sc, 'A <em>proportion</em>: two equal ratios.', [B(FR(3, 4) + ' = ' + FR('n', 20)), B(FR(3, 4) + ' = ' + FR('n', '4 × 5')), B(FR('3 × 5', '4 × 5')), B('n = 15')],
      ['3 out of 4 is the same as n out of 20.', 'The bottom went × 5.', 'Do the same to the top.', '3 × 5 = 15. n is 15.'], 'Do the same to the top and the bottom.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: proportional', run: function (sc) {
    G4.worked(sc, 'Proportional: y ÷ x is <em>the same</em>.', [TAB([1, 2, 3], [4, 8, 12]), TAB([1, 2, 3], [4, 8, 12]) + Bs('y = 4x'), TAB([1, 2, 3], [5, 9, 13]), TAB([1, 2, 3], [5, 9, 13]) + Bs('5, 4.5, 4.33...')],
      ['4 ÷ 1, 8 ÷ 2, 12 ÷ 3: all 4.', 'It is proportional: y = 4x. k is 4.', 'Now 5, 9, 13.', '5 ÷ 1 is 5. 9 ÷ 2 is 4.5. Not the same.'], 'Same y ÷ x in every row: y = kx.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide the price by how many.', false]; PV.ask(sc, I.rate(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Find the price for one roll first.', true];
    PV.ask(sc, { kind: 'who', say: '6 rolls cost $4.20. 10 rolls cost?', show: Bs('6 for $4.20. 10 for ?'),
      opts: [{ name: 'Avrumi', say: '$8.20. 4 more rolls, $4 more.', pic: PIC.avrumi }, { name: 'Binyamin', say: '$7.00. $0.70 each, × 10.', pic: PIC.binyamin }, { name: 'Yehuda', say: '$2.52. 4.20 × 6 ÷ 10.', pic: PIC.yehuda }], right: 1,
      why: 'One roll: $4.20 ÷ 6 = $0.70. Ten: <b>$7.00</b>. Avrumi added $4 for 4 more rolls. Yehuda turned it upside down.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Do the same to the top and the bottom.', true]; PV.ask(sc, I.solve(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find y ÷ x in every row.', true]; PV.ask(sc, I.prop(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five shop compares: pick the better buy, then its price for one (cents) */
  var SHOP = [
    ['rolls', [[10, 650], [6, 420], [4, 300]], 65],
    ['bottles', [[24, 936], [12, 480], [6, 270]], 39],
    ['boxes of cereal', [[3, 990], [5, 1700], [2, 700]], 330],
    ['pens', [[20, 460], [12, 288], [30, 750]], 23],
    ['apples', [[3, 210], [8, 600], [5, 400]], 70]
  ], si = 0, sst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Shop compares', run: function bigRun(sc) {
    var o = SHOP[si], deals = o[1].map(function (d) { return d[0] + ' for ' + $$(d[1]); }), story = '<div class="tstory">Three deals on ' + o[0] + '.</div>', hd = G4.bigHead(PIC.scene, PIC.alt, 'Five shop compares. Find each better buy.'); window.__big = { ask: true }; STAGE.item();
    if (!sst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Shop ' + (si + 1) + ': which is the better buy?', show: story, opts: deals.slice(), right: 0, n: deals[0], short: 'shop ' + (si + 1),
      why: 'For one: ' + o[1].map(function (d) { return $$(d[1] / d[0]); }).join(', ') + '. <b>' + deals[0] + '</b>.' }), 'learn', function (ok) { if (ok) sst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[2] / 100, max: 3, dec: true, say: 'Shop ' + (si + 1) + ': how much for one?', show: story + '<div class="tstory">The better buy: ' + deals[0] + '.</div>' + Bs($$(o[1][0][1]) + ' ÷ ' + o[1][0][0] + ' = ' + Q), short: deals[0], pay: $$(o[2]) + '!',
      why: $$(o[1][0][1]) + ' ÷ ' + o[1][0][0] + ' = <b>' + $$(o[2]) + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Shop ' + (si + 1), slip: deals[0] + ': ' + $$(o[2]) + ' each' }); si++; sst = 0; if (si < SHOP.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '2 cups: 3 challahs. 5 cups: 6 challahs ?'),
      opts: ['He added 3. Multiply both by 2.', 'He should take 3 away.', 'He should add 6 to both.'], right: 0, n: 'added',
      why: '3 challahs × 2 = 6 challahs. So the cups × 2 too: 4 cups.', pay: 'Multiply both!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Fix it. How many cups for 6?', show: B(FR(2, 3) + ' = ' + FR('n', 6)), short: 'fix', why: '3 × 2 = 6, so 2 × 2 = <b>4</b> cups.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 4, max: 2, neg: true, say: 'Solve. What is n?', show: Bs('5n + 2 = 2n + 14'), short: '5n + 2 = 2n + 14', why: 'Take 2n away: 3n + 2 = 14. 3n = 12. n = <b>4</b>.' },
      { kind: 'pad', n: 640, max: 3, say: 'How far apart are they?', show: Bs('−210 m and −850 m'), short: '−210 and −850', why: '−210 − (−850) = <b>640</b> m.' },
      { kind: 'pad', n: 0.6, max: 2, dec: true, say: 'Write it as a decimal.', show: B('3/5 = ' + Q), short: '3/5', why: '3 ÷ 5 = <b>0.6</b>.' },
      { kind: 'pad', n: -12, max: 2, neg: true, say: 'Solve. What is n?', show: B('n ÷ 3 + 7 = 3'), short: 'n ÷ 3 + 7 = 3', why: '3 − 7 = −4. −4 × 3 = <b>−12</b>.' },
      I.rate()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Find the price for <em>one</em>. Do the same to top and bottom.', pic: PIC.scene, alt: PIC.alt, title: 'Your better buys', home: 'At the store, find the better buy on one thing your family buys.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-prop8', skill: 'I can find a unit rate and solve a proportion.', builds: 'Ratios, and dividing decimals', grower: { label: 'Better buys', slots: 40 }, screens: S }); });
})();
