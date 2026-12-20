/* v2/app/g8-math/rep9.js: Level 8 Math, repeating decimals to fractions (MATH.NUM.L09.04 on the map; 8.NS.A.1, Pre-Algebra ch. 9).
   I can turn a repeating decimal into a fraction. Builds on g8-math real9 (rational numbers: decimals that end or repeat).
   Story: three boys share one pizza: 1 ÷ 3 = 0.333..., and the calculator never stops.
   Model (traditional, RULES 18): long division shows why it repeats (the same remainder comes back). One digit repeats: over 9
   (0.777... = 7/9). Two digits repeat: over 99 (0.272727... = 27/99 = 3/11). A digit before the repeat: x = 0.1666...,
   10x = 1.666..., 100x = 16.666..., take away: 90x = 15, x = 15/90 = 1/6. Check by dividing back.
   Kinds: pad (the digits that repeat, the top or bottom of a fraction), pick (the simplest fraction; what a bar means), who.
   Two-right test (PROMPT-V6 section 4): the simplest-fraction pick offers the right one, the 'ends' slip (over 10 or 100) and the
   digits over 90, three different values; the bar pick writes out three different decimals; every key is worked from the screen
   by docs/v2-all/program/l8-checks/chkl8d.js.
   Mistake met head-on: 0.272727... = 27/100 (treated as a decimal that ends). Big moment: five pizza shares.
   Who's right? turn: Dovid (est9 Tzvi, pyth9 Avrumi). Oops: Tzvi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/cheese-pizza-basil.webp', alt: 'A round pizza with tomato sauce, cheese and green basil leaves',
    dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var bar = function (s) { return '<span style="border-top:3px solid currentColor;padding-top:2px">' + s + '</span>'; };
  /* 0.ddd... and 0.ababab... written out */
  var rep1 = function (d) { return '0.' + d + d + d + d + '...'; };
  var rep2 = function (ab) { return '0.' + ab + ab + ab + '...'; };
  var two = function () { var ab; do { ab = R(10, 98); } while (ab % 11 === 0 || gcd(ab, 99) === 1 && R(0, 1)); return ab; };   /* never 11, 22 ...: those are one digit repeating */
  var simple = function (a, b) { var g = gcd(a, b); return (a / g) + '/' + (b / g); };
  var ONE = [[1, 6, '0.1666...'], [1, 12, '0.08333...'], [1, 15, '0.0666...'], [2, 15, '0.1333...'], [1, 18, '0.0555...'], [7, 18, '0.3888...'], [1, 30, '0.0333...'], [7, 30, '0.2333...'], [1, 45, '0.0222...'], [5, 6, '0.8333...']];
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var I = {
    /* divide: which digits repeat? */
    div: function () { var c = PV.pick([[1, 3], [2, 3], [1, 9], [4, 9], [7, 9], [2, 11], [3, 11], [5, 11], [7, 11], [4, 33]]), a = c[0], b = c[1], q = a / b, rd = b % 11 === 0 ? Math.round(q * 99) : Math.round(q * 9);
      return { kind: 'pad', n: rd, max: 2, say: 'Divide. Which digits repeat?', show: Bs(a + ' ÷ ' + b), short: a + ' ÷ ' + b,
        why: a + ' ÷ ' + b + ' = ' + (b % 11 === 0 ? rep2(rd) : rep1(rd)) + '. The same remainder keeps coming back: <b>' + rd + '</b> repeats.' }; },
    /* one digit repeats: over 9 */
    one: function () { var d = R(1, 8);
      return { kind: 'pad', n: d, max: 1, say: 'Fill in the top.', show: Bs(rep1(d) + ' = ' + Q + '/9'), short: rep1(d), why: 'One digit repeats: ' + d + ' over 9. <b>' + d + '/9</b>.' }; },
    /* two digits repeat: over 99 */
    two: function () { var ab = two();
      return { kind: 'pad', n: ab, max: 2, say: 'Fill in the top.', show: Bs(rep2(ab) + ' = ' + Q + '/99'), short: rep2(ab), why: 'Two digits repeat: ' + ab + ' over 99. <b>' + ab + '/99</b>.' }; },
    /* the simplest fraction */
    simp: function () { var w = kb(2, 'sp'), t, b, s, x;
      if (w) { do { t = R(1, 8); } while (gcd(t, 9) === 1); b = 9; x = rep1(t); } else { do { t = two(); } while (gcd(t, 99) === 1); b = 99; x = rep2(t); }
      s = simple(t, b);
      return G4.shuf({ kind: 'pick', say: 'Which fraction is it, in simplest form?', show: Bs(x), opts: [s, t + '/' + (w ? 10 : 100), t + '/90'], right: 0, n: s, short: 'simplest ' + x,
        why: t + '/' + b + '. Divide top and bottom by ' + gcd(t, b) + ': <b>' + s + '</b>.' }); },
    /* what the bar means */
    bar: function () { var ab = two(), a = String(ab)[0], b2 = String(ab)[1];
      return G4.shuf({ kind: 'pick', say: 'What does the bar mean?', show: Bs('0.' + bar(String(ab))), opts: [rep2(ab), '0.' + a + b2 + b2 + b2 + b2 + b2 + '...', '0.' + ab], right: 0, n: rep2(ab), short: 'bar ' + ab,
        why: 'The bar sits over ' + ab + ': both digits repeat. <b>' + rep2(ab) + '</b>.' }); },
    /* a digit before the repeat: 1/? */
    mixed: function () { var o = ONE[R(0, ONE.length - 1)], top = o[0] !== 1;
      return { kind: 'pad', n: top ? o[0] : o[1], max: 2, say: top ? 'Fill in the top.' : 'Fill in the bottom.', show: Bs(o[2] + ' = ' + (top ? Q + '/' + o[1] : '1/' + Q)), short: o[2],
        why: 'x = ' + o[2] + '. Times ' + (o[2].length > 9 ? '100 and times 1,000' : '10 and times 100') + ', take away, then simplify: <b>' + o[0] + '/' + o[1] + '</b>. Check: ' + o[0] + ' ÷ ' + o[1] + ' = ' + o[2] + '.' }; },
    /* check by dividing back */
    back: function () { var d = R(1, 8), g = gcd(d, 9);
      return { kind: 'pad', n: d, max: 1, say: 'Divide back. Which digit repeats?', show: Bs(d / g + '/' + 9 / g + ' = 0.' + Q + Q + Q + '...'), short: 'back ' + d + '/9',
        why: d / g + ' ÷ ' + 9 / g + ' = ' + rep1(d) + ': <b>' + d + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: one digit repeats', n: 6, gen: function (k) { return [I.div, I.one, I.back, I.one, I.div, I.simp][k](); } },
    { name: 'Level 2: two digits repeat', n: 6, gen: function (k) { return [I.two, I.bar, I.simp, I.two, I.div, I.simp][k](); } },
    { name: 'Level 3: a digit before the repeat', n: 6, gen: function (k) { return [I.mixed, I.simp, I.two, I.mixed, I.bar, I.mixed][k](); } }
  ];
  var checkSet = function () { return [I.div(), I.one(), I.two(), I.simp(), I.bar(), I.mixed()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'One pizza, three boys', run: function (sc) {
    PV.show(sc, STAGE.say('One pizza, <em>three</em> boys!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Dovid, Tzvi and Avrumi share one pizza.</p><p>Dovid types 1 ÷ 3 on the calculator.</p><p>It shows 0.3333333...</p><p>The 3s never stop!</p></div></div>');
    PV.next('Let\'s see why');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'One pizza, three boys', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What fraction does each boy get?', show: tell('One pizza. Three boys. Equal shares.'), opts: ['1/3', '3/10', '1/30'], right: 0, n: '1/3',
      why: '1 pizza ÷ 3 boys: <b>1/3</b> each. So 0.333... is 1/3.', pay: '1/3!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 1, say: 'Warm-up! Fill in the bottom.', show: Bs('0.75 = 3/' + Q), short: '0.75', why: '0.75 = 75/100 = <b>3/4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Warm-up! What kind of number is it?', show: Bs('0.121212...'), opts: ['Rational, not whole', 'Irrational', 'A whole number'], right: 0, n: 'rational', short: '0.1212 kind', why: 'It repeats, so it is a fraction: <b>rational</b>.' }), 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: why it repeats', run: function (sc) {
    G4.worked(sc, 'Divide: the <em>remainder</em> comes back.', [Bs('1 ÷ 3'), Bs('10 ÷ 3 = 3 R 1'), Bs('10 ÷ 3 = 3 R 1 again'), Bs('0.333...')],
      ['Long division: 1.000 ÷ 3.', 'Bring down a 0: 10 ÷ 3 = 3, remainder 1.', 'Bring down a 0: the same 10 again!', 'The 3 repeats forever.'], 'The same remainder means the same digit.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: over 9', run: function (sc) {
    G4.worked(sc, 'One digit repeats: put it <em>over 9</em>.', [Bs('1/9 = 0.111...'), Bs('0.777... = 7/9'), Bs('0.333... = 3/9 = 1/3')],
      ['Start with 1 ÷ 9 = 0.111...', 'Seven of them: 0.777... = 7/9.', 'Simplify when you can: 3/9 = 1/3.'], 'One digit repeats: over 9.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: over 99', run: function (sc) {
    G4.worked(sc, 'Two digits repeat: <em>over 99</em>.', [Bs('0.' + bar('27') + ' = 0.272727...'), Bs('27/99'), Bs('27/99 = 3/11')],
      ['The bar shows the digits that repeat.', 'Two digits repeat: 27 over 99.', 'Divide top and bottom by 9: 3/11.'], 'Two digits repeat: over 99.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: a digit first', run: function (sc) {
    G4.worked(sc, 'A digit <em>before</em> the repeat.', [Bs('x = 0.1666...'), Bs('10x = 1.666...'), Bs('100x = 16.666...'), Bs('90x = 15'), Bs('x = 15/90 = 1/6')],
      ['Call it x.', 'Times 10.', 'Times 100. The 6s line up.', 'Take away: the 6s are gone.', 'Divide, then simplify: 1/6.'], 'Line up the repeats, then take away.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One digit repeats: over 9.', false]; PV.ask(sc, I.one(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Does it end, or repeat?', true];
    PV.ask(sc, { kind: 'who', say: '0.444... as a fraction? Who\'s right?', show: Bs('0.444...'),
      opts: [{ name: 'Avrumi', say: '4/10. One digit after the point.', pic: PIC.avrumi }, { name: 'Dovid', say: '4/9. One digit repeats: over 9.', pic: PIC.dovid }, { name: 'Yehuda', say: '1/4. The digit is 4.', pic: PIC.yehuda }], right: 1,
      why: 'It repeats, so over 9: <b>4/9</b>. Check: 4 ÷ 9 = 0.444... Avrumi wrote 0.4, which ends. Yehuda\'s 1/4 is 0.25.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two digits repeat: over 99.', true]; PV.ask(sc, I.two(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Over 9 or 99, then simplify.', true]; PV.ask(sc, I.simp(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five pizza shares on the calculator */
  var MY = [
    { kind: 'pad', n: 5, max: 1, say: 'Share 1: fill in the top.', show: Bs('0.555... = ' + Q + '/9'), short: 'share 1', why: 'Over 9: <b>5/9</b>.', pay: '5/9!' },
    { kind: 'pad', n: 9, max: 1, say: 'Share 2: fill in the top.', show: Bs('0.818181... = ' + Q + '/11'), short: 'share 2', why: '81/99. Divide by 9: <b>9/11</b>.', pay: '9/11!' },
    { kind: 'pad', n: 2, max: 1, say: 'Share 3: fill in the top.', show: Bs('0.666... = ' + Q + '/3'), short: 'share 3', why: '6/9 = <b>2/3</b>.', pay: '2/3!' },
    { kind: 'pad', n: 6, max: 1, say: 'Share 4: fill in the bottom.', show: Bs('0.1666... = 1/' + Q), short: 'share 4', why: '90x = 15. x = 15/90 = <b>1/6</b>.', pay: '1/6!' },
    { kind: 'pad', n: 11, max: 2, say: 'Share 5: fill in the bottom.', show: Bs('0.090909... = 1/' + Q), short: 'share 5', why: '09/99 = 9/99. Divide by 9: <b>1/11</b>.', pay: '1/11!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Pizza shares', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Five shares. Turn each into a fraction.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Share ' + (mi + 1), slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.tzvi, 'Tzvi', '0.272727... = 27/100 ?'),
      opts: ['It repeats. Two digits repeat: put 27 over 99.', 'He should put 27 over 1,000 for three places.', 'Nothing. 27/100 is the same as 0.272727... here.'], right: 0, n: 'over 99',
      why: '27/100 is 0.27, and it stops. A repeat goes over 99.', pay: 'Repeats go over 9s!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 3, max: 1, say: 'Fix it. Fill in the top.', show: Bs('0.272727... = ' + Q + '/11'), short: 'fix', why: '27/99. Divide by 9: <b>3/11</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.one(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 8, max: 2, say: 'Fill in the whole number above.', show: Bs('7 < √55 < ' + Q), short: '√55 above', why: '49 < 55 < 64: <b>8</b>.' },
      { kind: 'pad', n: 9, max: 2, neg: true, say: 'What is the square root?', show: Bs('√81 = ' + Q), short: '√81', why: '9 × 9 = 81: <b>9</b>.' },
      { kind: 'pad', n: 5, max: 2, neg: true, say: 'What is the missing power?', show: Bs('2³ × 2² = 2<sup style="color:#e0452b">?</sup>'), short: '2³ × 2²', why: '×: add the powers. 3 + 2 = <b>5</b>.' },
      { kind: 'pad', n: 2, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('5x − 3 = 2x + 3'), short: '5x − 3 = 2x + 3', why: '3x − 3 = 3. 3x = 6. x = <b>2</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'One digit repeats: over 9. Two: <em>over 99</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your pizza shares', home: 'Divide 1 by 7 by hand. When does it repeat?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-rep9', skill: 'I can turn a repeating decimal into a fraction.', builds: 'Level 8: rational or irrational', grower: { label: 'Shares', slots: 40 }, screens: S }); });
})();
