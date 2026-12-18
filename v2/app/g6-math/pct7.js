/* v2/app/g6-math/pct7.js: Level 6 Math, percent of a number, a sale price and a total with tax (MATH.ALG.L07.03 on the map; 6.RP.A.3c).
   I can find a percent of a number, a sale price and a total with tax. Builds on g6-math fdp7 (a percent as a decimal and a fraction).
   No interest here: interest is ribbis, so Level 7's interest goes to a rebbe first (math.md Level 6 plan).
   Story: the arba minim market before Sukkos: a lulav set on sale, Maryland's 6% sales tax.
   Model: the percent bar (10 blocks of 10%); the method (RULES 18): change the percent to a decimal and multiply; a sale takes the part off; tax adds it on.
   Kinds: pad (10% and its multiples; 25%, 50%, 75% as fractions; any percent; a sale price; a total with tax, with the point;
   maaser, a Torah Math word problem: 10% of what he earned, or what he keeps), pick (which costs least of three), who.
   Two-right test (PROMPT-V6 section 4): the three final prices in "which costs least" are at least $1 apart, so exactly one is least;
   every pad has one answer (a dollar amount with cents is entered as a decimal).
   Mistake met head-on: 25% off $60 is $35 (he took away 25 dollars). Big moment: five buys at the market. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/arba-minim-market.jpg', alt: 'Men choosing an esrog, with lulavim on the table',
    avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var money = function (v) { v = Math.round(v * 100) / 100; return '$' + (v % 1 ? v.toFixed(2) : String(v)); };
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  /* the percent bar: N split into 10 blocks of 10%; k blocks shaded */
  var bar = function (N, k) { var w = 30, h = '<svg width="300" height="66" viewBox="0 0 300 66" role="img" aria-label="a bar of ' + N + ' in 10 equal blocks, ' + k + ' shaded">';
    for (var i = 0; i < 10; i++) h += '<rect x="' + i * w + '" y="2" width="' + w + '" height="36" fill="' + (i < k ? '#e8a33a' : '#fffaf0') + '" stroke="#7a5a2a" stroke-width="2"/><text x="' + (i * w + 15) + '" y="26" font-size="12" font-weight="700" text-anchor="middle" fill="#3a2510">' + r2(N / 10) + '</text>';
    return '<div style="text-align:center">' + h + '<text x="0" y="58" font-size="14" font-weight="700" fill="#3a2510">0%</text><text x="300" y="58" font-size="14" font-weight="700" text-anchor="end" fill="#3a2510">100% = ' + N + '</text></svg></div>'; };
  var I = {
    /* 10%, then 20%, 30% ... on the bar */
    ten: function () { var N = R(2, 30) * 10, k = R(0, 1) ? 1 : R(2, 9);
      return { kind: 'pad', n: N * k / 10, max: 3, say: 'Find ' + k * 10 + '% of ' + N + '.', show: bar(N, k), short: k * 10 + '% of ' + N,
        why: '10% of ' + N + ' is ' + N / 10 + '.' + (k > 1 ? ' ' + k + ' blocks: ' + k + ' × ' + N / 10 + ' = <b>' + N * k / 10 + '</b>.' : ' <b>' + N / 10 + '</b>.') }; },
    /* 50%, 25%, 75% as fractions */
    easy: function () { var c = R(0, 2), p = [50, 25, 75][c], N = R(2, 40) * 4, v = N * p / 100;
      return { kind: 'pad', n: v, max: 3, say: 'Find ' + p + '% of ' + N + '.', show: B(p + '% of ' + N + ' = ' + Q), short: p + '% of ' + N,
        why: p + '% = ' + ['1/2', '1/4', '3/4'][c] + '. ' + (c === 2 ? N + ' ÷ 4 = ' + N / 4 + '. 3 × ' + N / 4 + ' = <b>' + v + '</b>.' : N + ' ÷ ' + (c ? 4 : 2) + ' = <b>' + v + '</b>.') }; },
    /* any percent: change it to a decimal and multiply */
    any: function () { for (;;) { var p = [5, 15, 20, 30, 35, 40, 60, 80, 12, 45][R(0, 9)], N = R(2, 30) * 20, v = r2(N * p / 100); if (v % 1) continue;
      return { kind: 'pad', n: v, max: 3, say: 'Find ' + p + '% of ' + N + '.', show: B(p + '% of ' + N + ' = ' + Q), short: p + '% of ' + N,
        why: p + '% = ' + p / 100 + '. ' + p / 100 + ' × ' + N + ' = <b>' + v + '</b>.' }; } },
    /* a sale price: take the part off */
    sale: function () { var p = [10, 20, 25, 30, 40, 50][R(0, 5)], P = R(3, 25) * 4, off = r2(P * p / 100), pay = r2(P - off);
      return { kind: 'pad', n: pay, max: 5, dec: true, say: 'What is the sale price?', show: '<div class="tstory">A lulav costs ' + money(P) + '. Today: ' + p + '% off.</div>', short: p + '% off ' + money(P),
        why: p + '% of ' + money(P) + ' is ' + money(off) + '. ' + money(P) + ' − ' + money(off) + ' = <b>' + money(pay) + '</b>.' }; },
    /* a total with Maryland's 6% tax */
    tax: function () { var P = [5, 10, 15, 20, 25, 30, 40, 50, 60, 80][R(0, 9)], t = r2(P * 0.06), tot = r2(P + t);
      return { kind: 'pad', n: tot, max: 5, dec: true, say: 'What is the total with tax?', show: '<div class="tstory">Hadasim cost ' + money(P) + '. The tax is 6%.</div>', short: money(P) + ' + 6%',
        why: '6% of ' + money(P) + ' is 0.06 × ' + P + ' = ' + money(t) + '. ' + money(P) + ' + ' + money(t) + ' = <b>' + money(tot) + '</b>.' }; },
    /* which costs least of three? (each final price at least $1 apart) */
    less: function () { for (;;) { var sh = [], i;
      for (i = 0; i < 3; i++) { var P = R(8, 20) * 5, p = i === 2 ? 0 : [10, 20, 25, 50][R(0, 3)]; sh.push({ P: P, p: p, f: r2(P * (100 - p) / 100) }); }
      var f = sh.map(function (s) { return s.f; }).sort(function (a, b) { return a - b; }); if (f[1] - f[0] < 1 || f[2] - f[1] < 1) continue;
      var w = sh.map(function (s) { return s.f; }).indexOf(f[0]), nm = ['Esrog A', 'Esrog B', 'Esrog C'];
      return { kind: 'pick', say: 'Which esrog costs the least?', show: '<div class="tstory">' + sh.map(function (s, j) { return nm[j] + ': ' + money(s.P) + (s.p ? ', ' + s.p + '% off' : ', no sale'); }).join('.<br>') + '.</div>',
        opts: nm, right: w, n: nm[w], short: 'least',
        why: sh.map(function (s, j) { return nm[j] + ' ' + money(s.f); }).join(', ') + '. <b>' + nm[w] + '</b>.' }; } },
    /* Torah Math: maaser is 10% of what he earns */
    maaser: function () { var N = R(3, 40) * 10, keep = R(0, 1);
      return { kind: 'pad', n: keep ? N * 9 / 10 : N / 10, max: 3, say: keep ? 'How much does he keep?' : 'How much is his maaser?', show: '<div class="tstory">Dovi earned $' + N + ' shoveling snow. He gives 10% as maaser.</div>', short: 'maaser of $' + N,
        why: '10% of $' + N + ' is $' + N / 10 + '.' + (keep ? ' $' + N + ' − $' + N / 10 + ' = <b>$' + N * 9 / 10 + '</b>.' : ' <b>$' + N / 10 + '</b>.') }; }
  };
  var LEVELS = [
    { name: 'Level 1: a percent of a number', n: 6, gen: function (k) { return [I.ten, I.easy, I.ten, I.any, I.easy, I.ten][k](); } },
    { name: 'Level 2: sales and tax', n: 6, gen: function (k) { return [I.sale, I.any, I.tax, I.sale, I.maaser, I.tax][k](); } },
    { name: 'Level 3: the best price', n: 6, gen: function (k) { return [I.less, I.sale, I.tax, I.maaser, I.less, I.any][k](); } }
  ];
  var checkSet = function () { return [I.ten(), I.easy(), I.any(), I.sale(), I.tax(), I.less()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The arba minim market', run: function (sc) {
    PV.show(sc, STAGE.say('A lulav set <em>on sale</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The lulav set costs $80.</p><p>Today it is 25% off.</p><p>What does it cost now?</p></div></div>');
    PV.next('Let\'s find it');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The arba minim market', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What is the sale price?', show: B('$80, 25% off'), opts: ['$55', '$60', '$20'], right: 1, n: '$60',
      why: '25% is 1/4. 1/4 of $80 is $20 off. $80 − $20 = <b>$60</b>.', pay: '$60!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 75, max: 2, say: 'Warm-up! Change it to a percent.', show: B('3/4 = ' + Q + '%'), short: '3/4 to %', why: '3/4 = 75/100 = <b>75%</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.06, max: 3, dec: true, say: 'Warm-up! Change it to a decimal.', show: B('6% = ' + Q), short: '6% to decimal', why: '2 places left: <b>0.06</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: 10% first', run: function (sc) {
    G4.worked(sc, 'Find <em>10%</em> first.', [bar(80, 0), bar(80, 1), bar(80, 3), B('30% of 80 = 0.3 × 80 = 24')],
      ['80 in 10 equal blocks.', 'One block: 10% of 80 is 8.', 'Three blocks: 30% is 24.', 'Or change to a decimal and multiply.'], 'Percent to decimal, then times.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: easy percents', run: function (sc) {
    G4.worked(sc, '50%, 25% and 75% are <em>fractions</em>.', steps(['50% = 1/2', '25% = 1/4', '25% of 80 = 80 ÷ 4 = 20', '75% of 80 = 3 × 20 = 60']),
      ['50% is half.', '25% is a quarter.', 'A quarter of 80 is 20.', 'Three quarters is 60.'], 'Know these by heart.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a sale', run: function (sc) {
    G4.worked(sc, 'A sale takes the part <em>off</em>.', steps(['$80, 25% off', '25% of $80 = $20', '$80 − $20 = $60', 'Not $80 − 25!']),
      ['The price and the sale.', 'Find the part off.', 'Take it away.', 'Take away the dollars, not the 25.'], 'Find the part, then take it off.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: tax', run: function (sc) {
    G4.worked(sc, 'Tax adds the part <em>on</em>.', steps(['$20, 6% tax', '0.06 × 20 = $1.20', '$20 + $1.20 = $21.20']),
      ['Maryland tax is 6%.', 'Find 6% of $20.', 'Add it on.'], 'Find the part, then add it on.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['10% of 60 is 6.', false];
    PV.ask(sc, { kind: 'pad', n: 24, max: 2, say: 'Find 40% of 60.', show: bar(60, 4), short: '40% of 60', why: '10% is 6. 4 × 6 = <b>24</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Find 10% first.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 20% of $40? Who\'s right?', show: B('20% of $40'),
      opts: [{ name: 'Avrumi', say: '$40 − 20 = $20', pic: PIC.avrumi }, { name: 'Yehuda', say: '$40 ÷ 20 = $2', pic: PIC.yehuda }, { name: 'Dovid', say: '10% is $4. 20% is $8', pic: PIC.dovid }], right: 2,
      why: '10% of $40 is $4. 20% is 2 × $4 = <b>$8</b>. Avrumi took away 20. Yehuda divided by 20.', pay: 'Dovid found 10% first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the part off. Take it away.', true]; PV.ask(sc, I.sale(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['0.06 times the price. Add it on.', true]; PV.ask(sc, I.tax(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five buys at the market */
  var MY = [
    { kind: 'pad', n: 54, max: 4, dec: true, say: 'Step 1: what is the sale price?', show: '<div class="tstory">An esrog costs $60. It is 10% off.</div>', short: 'esrog', why: '10% of $60 is $6. $60 − $6 = <b>$54</b>.', pay: '$54!' },
    { kind: 'pad', n: 15, max: 4, dec: true, say: 'Step 2: what is the sale price?', show: '<div class="tstory">A lulav costs $20. It is 25% off.</div>', short: 'lulav', why: '25% of $20 is $5. $20 − $5 = <b>$15</b>.', pay: '$15!' },
    { kind: 'pad', n: 8.48, max: 4, dec: true, say: 'Step 3: what is the total with tax?', show: '<div class="tstory">Hadasim cost $8. The tax is 6%.</div>', short: 'hadasim', why: '0.06 × 8 = $0.48. $8 + $0.48 = <b>$8.48</b>.', pay: '$8.48!' },
    { kind: 'pad', n: 5.3, max: 4, dec: true, say: 'Step 4: what is the total with tax?', show: '<div class="tstory">Aravos cost $5. The tax is 6%.</div>', short: 'aravos', why: '0.06 × 5 = $0.30. $5 + $0.30 = <b>$5.30</b>.', pay: '$5.30!' },
    { kind: 'pick', say: 'Step 5: which esrog costs the least?', show: '<div class="tstory">Esrog A: $60, 10% off.<br>Esrog B: $70, 25% off.<br>Esrog C: $56, no sale.</div>', opts: ['Esrog A', 'Esrog B', 'Esrog C'], right: 1, n: 'Esrog B', short: 'least',
      why: 'A $54, B $52.50, C $56. <b>Esrog B</b>.', pay: 'Esrog B!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The arba minim market', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Buy the arba minim.'); window.__big = { ask: true }; STAGE.item();
    var it = Object.assign({}, MY[mi]); if (it.kind === 'pick') it = G4.shuf(it);
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Step ' + (mi + 1), slip: String(MY[mi].n) }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: '<div class="tstory">A lulav set costs $60. It is 25% off.</div>' + G4.oopsShow(PIC.tzvi, 'Tzvi', '$60 − 25 = $35 ?'),
      opts: ['He took off 25 dollars, not 25%.', 'He should add 25.', 'Nothing. It is right.'], right: 0, n: 'took off 25',
      why: '25% of $60 is $15. Take off $15, not $25.', pay: 'Find the part first!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 45, max: 2, say: 'Fix it. What is the sale price?', show: B('$60, 25% off'), short: 'fix', why: '25% of $60 is $15. $60 − $15 = <b>$45</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 0.4, max: 3, dec: true, say: 'Change it to a decimal.', show: B('40% = ' + Q), short: '40% to decimal', why: '2 places left: 0.40 = <b>0.4</b>.' },
      { kind: 'pad', n: 15, max: 2, say: 'Fill in the missing number.', show: B('3:5 = 9:' + Q), short: '3:5 = 9:?', why: '3 × 3 = 9. 5 × 3 = <b>15</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'Solve. What is n?', show: B('n − 7 = 5'), short: 'n − 7 = 5', why: '5 + 7 = <b>12</b>.' },
      { kind: 'pad', n: 2.5, max: 3, dec: true, say: 'Divide.', show: B('7.5 ÷ 3 = ' + Q), short: '7.5 ÷ 3', why: '75 ÷ 3 = 25. One place: <b>2.5</b>.' },
      I.any()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Percent to decimal, then <em>times</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your arba minim', home: 'Find a sale sign. Work out the new price.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-pct7', skill: 'I can find a percent of a number, a sale price and a total with tax.', builds: 'Fractions, decimals and percents', grower: { label: 'Sets bought', slots: 40 }, screens: S }); });
})();
