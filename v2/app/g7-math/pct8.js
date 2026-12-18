/* v2/app/g7-math/pct8.js: Level 7 Math, percent: proportion, equation, percent of change (MATH.ALG.L08.02 on the map; 7.RP.A.3, Pre-Algebra ch. 6).
   I can find a percent of change. Builds on prop8 (proportions) and Level 6 percents.
   Story: Friday morning in the bakery: challah, rolls, rugelach, cake and babka change price.
   Model: percent means out of 100; part/whole = percent/100; percent of change = the change ÷ the START price, up or down;
   a sale takes a percent off.
   Kinds: pad (with the dot, with the minus key for a drop), pick (the percent of change), pick then pad (big moment), who.
   Mistake met head-on: $20 to $25, so up 20% (he divided by the new price). Big moment: five bakery prices: which finds the percent, then the percent.
   Two-right test (PROMPT-V6 section 4): the change choices are "up p%", "up s%" (÷ the new price) and "down p%", three different answers with
   s ≠ p; the big-moment choices change ÷ start, change ÷ new and new ÷ start are three different numbers, and "new ÷ start" is never a percent of change
   (it is the new price as a part of the old one). The oops never offers new ÷ start (that is a second right way: 125% means up 25%). */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/core-c45-p-bakery.webp', alt: 'Friday morning in a kosher bakery: a baker braids challah while boys pack boxes and trays of rolls come out of the oven',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var N = function (v) { return String(Math.round(v * 100) / 100); };
  var $$ = function (c) { return '$' + (c % 100 ? (c / 100).toFixed(2) : c / 100); };   /* cents to $4.50 or $8 */
  var I = {
    /* p% of W */
    of: function () { for (;;) { var p = PV.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80]), W = R(4, 200), v = p * W / 100; if (Math.abs(v * 10 - Math.round(v * 10)) > 1e-9) continue;
        return { kind: 'pad', n: v, max: 4, dec: true, say: 'How much is that?', show: B(p + '% of ' + W + ' = ' + Q), short: p + '% of ' + W,
          why: p + '% is ' + p + '/100. ' + W + ' × ' + p + ' ÷ 100 = <b>' + N(v) + '</b>.' }; } },
    /* what percent is P of W? */
    what: function () { for (;;) { var W = PV.pick([20, 25, 40, 50, 80, 200, 300, 400, 500]), p = R(1, 19) * 5, P = W * p / 100; if (P % 1) continue;
        return { kind: 'pad', n: p, max: 2, say: 'What percent is it?', show: Bs(P + ' out of ' + W + ' = ' + Q + '%'), short: P + ' of ' + W,
          why: P + '/' + W + ' = n/100. ' + P + ' ÷ ' + W + ' = ' + N(P / W) + ' = <b>' + p + '%</b>.' }; } },
    /* P is p% of what? */
    whole: function () { for (;;) { var p = PV.pick([10, 20, 25, 40, 50, 75]), W = R(2, 60) * 4, P = p * W / 100; if (P % 1 || W > 240) continue;
        return { kind: 'pad', n: W, max: 3, say: 'What is the whole?', show: Bs(P + ' is ' + p + '% of ' + Q), short: P + ' is ' + p + '%',
          why: p + '% is ' + P + ', so 1% is ' + N(P / p) + '. 100% is <b>' + W + '</b>.' }; } },
    /* percent of change, on the keypad: a drop is minus */
    chg: function () { for (;;) { var O = R(2, 40) * 5, p = PV.pick([10, 20, 25, 30, 40, 50, 60, 75]) * (R(0, 2) ? 1 : -1), Nw = O * (100 + p) / 100; if (Nw % 1 || Nw <= 0) continue;
        return { kind: 'pad', n: p, max: 2, neg: true, say: 'Percent of change? Use − for down.', show: Bs('$' + O + ' to $' + Nw), short: O + ' to ' + Nw,
          why: 'The change: ' + Nw + ' − ' + O + ' = ' + sg(Nw - O) + '. ÷ the start: ' + sg(Nw - O) + ' ÷ ' + O + ' = <b>' + sg(p) + '%</b>.' }; } },
    /* a sale price */
    sale: function () { for (;;) { var c = R(8, 60) * 50, p = PV.pick([10, 20, 25, 30, 40, 50]), off = c * p / 100; if (off % 1) continue;
        return { kind: 'pad', n: (c - off) / 100, max: 4, dec: true, say: 'What is the sale price?', show: Bs($$(c) + ', ' + p + '% off'), short: $$(c) + ' ' + p + '% off',
          why: p + '% of ' + $$(c) + ' is ' + $$(off) + '. ' + $$(c) + ' − ' + $$(off) + ' = <b>' + $$(c - off) + '</b>.' }; } },
    /* which is the percent of change? */
    dir: function () { for (;;) { var O = R(2, 30) * 4, p = PV.pick([10, 20, 25, 50, 60, 75]) * (R(0, 1) ? 1 : -1), Nw = O * (100 + p) / 100, s = Math.abs(Nw - O) / Nw * 100;
        if (Nw % 1 || Nw <= 0 || Math.abs(s - Math.round(s)) > 1e-9 || s === Math.abs(p)) continue;
        var w = p > 0 ? 'Up ' : 'Down ', wo = p > 0 ? 'Down ' : 'Up ', opts = [w + Math.abs(p) + '%', w + s + '%', wo + Math.abs(p) + '%'];
        return G4.shuf({ kind: 'pick', say: 'Which is the percent of change?', show: Bs('$' + O + ' to $' + Nw), opts: opts, right: 0, n: opts[0], short: O + ' to ' + Nw,
          why: 'The change is ' + Math.abs(Nw - O) + '. ÷ the start, ' + O + ': <b>' + opts[0] + '</b>. ' + s + '% divides by the new price.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: part, whole, percent', n: 6, gen: function (k) { return [I.of, I.what, I.of, I.whole, I.what, I.sale][k](); } },
    { name: 'Level 2: percent of change', n: 6, gen: function (k) { return [I.chg, I.dir, I.sale, I.whole, I.chg, I.of][k](); } },
    { name: 'Level 3: all of it', n: 6, gen: function (k) { return [I.dir, I.chg, I.what, I.sale, I.whole, I.chg][k](); } }
  ];
  var checkSet = function () { return [I.dir(), I.of(), I.what(), I.whole(), I.chg(), I.sale()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bakery', run: function (sc) {
    PV.show(sc, STAGE.say('The challah price <em>went up</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Last week a challah cost $8.</p><p>This week it costs $10.</p><p>That is $2 more.</p><p>What percent more is that?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bakery', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What percent more?', show: Bs('$8 to $10'), opts: ['2%', '20%', '25%'], right: 2, n: '25%',
      why: '$2 out of the $8 it was: 2/8 = 1/4 = <b>25%</b>.', pay: 'Up 25%!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 30, max: 2, say: 'Warm-up! Solve the proportion.', show: B('12/40 = n/100'), short: '12/40 = n/100', why: '40 × 2.5 = 100, so 12 × 2.5 = <b>30</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.25, max: 3, dec: true, say: 'Warm-up! Write it as a decimal.', show: B('1/4 = ' + Q), short: '1/4', why: '1 ÷ 4 = <b>0.25</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return Bs(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: out of 100', run: function (sc) {
    G4.worked(sc, 'Percent means <em>out of 100</em>.', steps(['25% of 80', '25/100 × 80', '80 × 25 ÷ 100', '= 20']),
      ['How much is 25% of 80?', '25% is 25 out of 100.', 'Times 80, then divide by 100.', '25% of 80 is 20.'], 'Percent of: times the percent, then ÷ 100.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: what percent', run: function (sc) {
    G4.worked(sc, 'Part ÷ whole <em>= percent</em>.', steps(['12 out of 40', '12 ÷ 40 = 0.3', '0.3 = 30/100', '= 30%']),
      ['12 boxes of 40 are packed.', 'Divide the part by the whole.', '0.3 is 30 out of 100.', 'That is 30%.'], 'Part ÷ whole, then out of 100.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: percent of change', run: function (sc) {
    G4.worked(sc, 'Change ÷ <em>start</em>.', steps(['$8 to $10', 'Change: 10 − 8 = 2', '2 ÷ 8 = 0.25', 'Up 25%']),
      ['The challah went from $8 to $10.', 'It changed by $2.', 'Divide by the start price, $8.', 'Up 25%. A drop would be down.'], 'Percent of change = change ÷ start.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: a sale', run: function (sc) {
    G4.worked(sc, 'A sale takes a percent <em>off</em>.', steps(['$40, 30% off', '30% of 40 = 12', '40 − 12 = 28', '$28']),
      ['A cake tray is $40. It is 30% off.', '30% of $40 is $12.', 'Take the $12 off.', 'The sale price is $28.'], 'Find the percent. Take it off.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times the percent, then ÷ 100.', false]; PV.ask(sc, I.of(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Divide the change by the start.', true];
    PV.ask(sc, { kind: 'who', say: '$20 to $25. Who\'s right?', show: Bs('$20 to $25'),
      opts: [{ name: 'Avrumi', say: 'Up 25%. 5 ÷ 20.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'Up 20%. 5 ÷ 25.', pic: PIC.binyamin }, { name: 'Yehuda', say: 'Up 5%. It went up $5.', pic: PIC.yehuda }], right: 0,
      why: 'The change is 5. 5 ÷ 20 = 0.25: <b>up 25%</b>. Binyamin divided by 25, the new price. Yehuda wrote the $5 as 5%.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the change. Divide by the start.', true]; PV.ask(sc, I.chg(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Part ÷ whole.', true]; PV.ask(sc, I.what(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five bakery prices: which finds the percent, then the percent */
  var BAKE = [['A challah', 8, 10], ['A bag of rolls', 5, 4], ['A box of rugelach', 12, 18], ['A cake', 20, 15], ['A babka', 10, 13]], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Bakery prices', run: function bigRun(sc) {
    var o = BAKE[bi], O = o[1], Nw = o[2], c = Math.abs(Nw - O), p = (Nw - O) / O * 100, right = c + ' ÷ ' + O, story = '<div class="tstory">' + o[0] + ' went from $' + O + ' to $' + Nw + '.</div>';
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Five bakery prices. Find each percent of change.'); window.__big = { ask: true }; STAGE.item();
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Price ' + (bi + 1) + ': which finds the percent?', show: story, opts: [right, c + ' ÷ ' + Nw, Nw + ' ÷ ' + O], right: 0, n: right, short: 'price ' + (bi + 1),
      why: 'The change is ' + c + '. Divide by the start: <b>' + right + '</b>.' }), 'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: p, max: 2, neg: true, say: 'Price ' + (bi + 1) + ': the change in %? Down is −.', show: story + Bs(right + ' = ' + N(c / O)), short: right, pay: (p > 0 ? 'Up ' : 'Down ') + Math.abs(p) + '%!',
      why: right + ' = ' + N(c / O) + ' = ' + Math.abs(p) + '%. ' + (p > 0 ? 'Up' : 'Down') + ': <b>' + sg(p) + '%</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Price ' + (bi + 1), slip: o[0] + ': ' + (p > 0 ? 'up ' : 'down ') + Math.abs(p) + '%' }); bi++; bst = 0; if (bi < BAKE.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '$20 to $25: 5 ÷ 25, up 20% ?'),
      opts: ['He divided by the new price. Use the start.', 'He should take 25 away from 5.', 'He should add 20 and 25.'], right: 0, n: 'new price',
      why: 'The change is from the start, $20: 5 ÷ 20.', pay: 'Divide by the start!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 25, max: 2, say: 'Fix it. What percent up?', show: Bs('5 ÷ 20 = ' + Q + '%'), short: 'fix', why: '5 ÷ 20 = 0.25 = <b>25%</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 350, max: 3, say: 'How far is it really?', show: '<div class="tstory">On the map, 1 cm is 100 m.</div>' + Bs('3.5 cm = ' + Q + ' m'), short: '3.5 cm', why: '3.5 × 100 = <b>350</b> m.' },
      { kind: 'pad', n: 0.65, max: 3, dec: true, say: 'How much for one? Use the dot.', show: Bs('10 rolls for $6.50'), short: '10 for $6.50', why: '$6.50 ÷ 10 = <b>$0.65</b>.' },
      { kind: 'pad', n: -2, max: 2, neg: true, say: 'Solve. What is n?', show: Bs('5n + 9 = 2n + 3'), short: '5n + 9 = 2n + 3', why: 'Take 2n away: 3n + 9 = 3. 3n = −6. n = <b>−2</b>.' },
      { kind: 'pad', n: 1180, max: 4, say: 'How far apart are they?', show: Bs('750 m and −430 m'), short: '750 and −430', why: '750 − (−430) = <b>1,180</b> m.' },
      I.of()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Percent of change: change ÷ <em>start</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your bakery prices', home: 'Find a price at home that went up or down. By what percent?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-pct8', skill: 'I can find a percent of change.', builds: 'Proportions and percents', grower: { label: 'Bakery prices', slots: 40 }, screens: S }); });
})();
