/* v2/app/g4-math/expr5.js: Grade 4 Math, expressions with ( ) and a letter (MATH.OPS.L05.13; Harcourt practice book order, PLAN 5.4).
   I can work out an expression with ( ), and find a letter with a bar model. Builds on g3-math word3 (two-step stories) and g4-math fact12.
   Story: Chanukah shopping at the toy store. New kinds (pv.js): `expr` (tap the part to do first, write what it makes, the expression
   gets shorter) and `barq` (a bar model with a letter: pick the sign that finds it, then work it out).
   Big moment: five Chanukah orders: he picks the expression that tells each story, then works it out. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big, X = PV.X, T = PV.xtxt, V = PV.xval;
  var PIC = { scene: '/pics/core-math-frac0504-today.webp', alt: 'A boy counts a row of dimes beside stacks of pennies at a table in a toy store at Chanukah time', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  var ex = function (t, say, why) { return { kind: 'expr', t: t, n: V(t), say: say || 'Work it out. Tap the sign to do first.', short: T(t), why: why || T(t) + ' = <b>' + PV.fmt(V(t)) + '</b>.' }; };
  var walk = function (t) { var inner = t.a && typeof t.a === 'object' ? t.a : t.b;   /* the why: the part in ( ) first, then the rest */
    return 'First ' + T(inner).replace(/^\(|\)$/g, '') + ' = ' + V(inner) + '. Then ' + (inner === t.a ? V(inner) + ' ' + t.o + ' ' + T(t.b) : T(t.a) + ' ' + t.o + ' ' + V(inner)) + ' = <b>' + V(t) + '</b>.'; };
  var I = {
    par: function (k) { var t; k = k == null ? R(0, 3) : k;
      if (k === 0) { var b = R(2, 9), c = R(2, 9), a = b + c + R(3, 30); t = X('−', a, X('+', b, c, 1)); }
      else if (k === 1) { var m = R(2, 9), b1 = R(2, 6), c1 = R(2, 6); t = X('×', m, X('+', b1, c1, 1)); }
      else if (k === 2) { var d = R(2, 9), q = R(2, 9), s = R(2, 9); t = X('÷', X('−', d * q + s, s, 1), d); }
      else { var a3 = R(2, 7), b3 = R(2, 5), m3 = R(2, 6); t = X('×', X('+', a3, b3, 1), m3); }
      return ex(t, null, walk(t)); },
    two: function () { var a = R(2, 6), b = R(3, 9), c = R(2, 6), d = R(2, 9), t = X(PV.pick(['+', '−']), X('×', a, b, 1), X('×', c, d, 1));
      if (V(t) < 0) t = X('+', t.a, t.b);
      return ex(t, null, T(t.a) + ' = ' + V(t.a) + '. ' + T(t.b) + ' = ' + V(t.b) + '. ' + V(t.a) + ' ' + t.o + ' ' + V(t.b) + ' = <b>' + V(t) + '</b>.'); },
    ltr: function () { var a = R(20, 60), b = R(3, 15), c = R(3, 15), t = X('+', X('−', a, b), c);
      return ex(t, 'No ( ). Go left to right.', 'No ( ), so left to right: ' + a + ' − ' + b + ' = ' + (a - b) + ', then + ' + c + ' = <b>' + V(t) + '</b>.'); },
    /* the story's expression: every choice uses the same numbers, so he must read which part comes first */
    match: function () { var k = R(2, 5), v = R(3, 9), a = k * v + R(5, 25), right = a + ' − (' + k + ' × ' + v + ')';
      return G4.shuf({ kind: 'pick', say: 'Which expression tells the story?', show: '<div class="tstory">Yossi has $' + a + '. He buys ' + k + ' games at $' + v + ' each. How much is left?</div>',
        opts: [right, '(' + a + ' − ' + k + ') × ' + v, '(' + a + ' − ' + v + ') + ' + k], right: 0, n: right, short: 'story: ' + right,
        why: 'First the cost: ' + k + ' × ' + v + ' = ' + k * v + '. Then take it from $' + a + ': <b>' + right + ' = ' + (a - k * v) + '</b>.' }); },
    bar: function (k) { k = k == null ? R(0, 3) : k;
      if (k === 0) { var T0 = R(40, 99), a = R(11, T0 - 11); return { kind: 'barq', top: T0, parts: [a, 'n'], op: '−', a: T0, b: a, n: T0 - a, say: 'The whole is ' + T0 + '. Find n.', short: T0 + ' = ' + a + ' + n', why: 'n is the part that is missing: ' + T0 + ' − ' + a + ' = <b>' + (T0 - a) + '</b>.' }; }
      if (k === 1) { var a1 = R(12, 60), b1 = R(12, 39); return { kind: 'barq', top: 'n', parts: [a1, b1], op: '+', a: a1, b: b1, n: a1 + b1, say: 'n is the whole bar. Find n.', short: 'n = ' + a1 + ' + ' + b1, why: 'The whole is both parts together: ' + a1 + ' + ' + b1 + ' = <b>' + (a1 + b1) + '</b>.' }; }
      var g = R(3, 6), v = R(3, 12);
      if (k === 2) return { kind: 'barq', top: 'n', parts: Array(g).fill(v), op: '×', a: g, b: v, n: g * v, say: g + ' same parts. Find the whole, n.', short: 'n = ' + g + ' × ' + v, why: g + ' parts of ' + v + ': ' + g + ' × ' + v + ' = <b>' + g * v + '</b>.' };
      return { kind: 'barq', top: g * v, parts: Array(g).fill('n'), op: '÷', a: g * v, b: g, n: v, say: g * v + ' in ' + g + ' same parts. Find n.', short: g * v + ' = ' + g + ' × n', why: 'Share ' + g * v + ' into ' + g + ' same parts: ' + g * v + ' ÷ ' + g + ' = <b>' + v + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: ( ) first', n: 4, gen: function (k) { return [function () { return I.par(0); }, function () { return I.par(1); }, I.match, function () { return I.par(2); }][k](); } },
    { name: 'Level 2: two parts, or no ( )', n: 4, gen: function (k) { return [I.two, I.ltr, function () { return I.par(3); }, I.two][k](); } },
    { name: 'Level 3: find the letter', n: 4, gen: function (k) { return [function () { return I.bar(0); }, function () { return I.bar(2); }, function () { return I.bar(3); }, function () { return I.bar(1); }][k](); } }
  ];
  var checkSet = function () { return [I.par(0), I.bar(0), I.two(), I.match(), I.bar(3), I.ltr()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The toy store', run: function (sc) {
    PV.show(sc, STAGE.say('Chanukah shopping at the <em>toy store</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuel counts his money: $20.</p><p>He buys 2 games at $6.</p><p>How much is left?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The toy store', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What does Shmuel do first?', show: '<div class="tstory">Shmuel has $20. He buys 2 games at $6.</div>', opts: ['20 − 2: two fewer dollars', '2 × 6: what the games cost', '20 + 6: one more game'], right: 1, n: '2 × 6 first',
      why: 'First find what the games cost: 2 × 6 = 12. Then 20 − 12 = <b>8 dollars left</b>.', pay: '$8 left!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 84, say: 'Warm-up! What is 12 × 7?', show: Q('12 × 7 = ?'), why: '10 × 7 = 70. 2 × 7 = 14. <b>70 + 14 = 84</b>.', pay: '84!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'two', a: 4, op1: '×', b: 6, r1: 24, op2: '−', c: 5, n: 19, say: 'How many cookies are left?', story: 'Zevi bakes 4 trays of 6 cookies. He gives away 5.', short: '4 × 6 − 5',
      why: '4 × 6 = 24. 24 − 5 = <b>19</b>.' }, 'learn', PV.go);
  } });
  var shown = function (parts) { return '<div class="xexp">' + parts + '</div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: ( ) first', run: function (sc) {
    G4.worked(sc, 'Do the part in <em>( )</em> first.', shown('20 − (2 × 6)'),
      ['( ) means: do me first.', '2 × 6 = 12.', 'Now it is 20 − 12.', '20 − 12 = 8. Shmuel has $8 left.'], '20 − (2 × 6) = 8.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: ( ) change it', run: function (sc) {
    G4.worked(sc, 'Move the <em>( )</em>, and the answer changes.', shown('(20 − 2) × 6'),
      ['Same numbers. The ( ) moved.', '20 − 2 = 18 first.', '18 × 6 = 108.', 'Not 8! The ( ) tell the story.'], '(20 − 2) × 6 = 108.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a letter', run: function (sc) {
    G4.worked(sc, 'A <em>letter</em> stands for a number we need.', '<div class="barq"><div class="bqrow"><div class="bqtop">45</div></div><div class="bqrow"><div class="bqp">28</div><div class="bqp"><b class="blet">n</b></div></div></div>',
      ['The whole bar is 45.', 'One part is 28. The other part is n.', 'A missing part? Take away: n = 45 − 28.', 'n = 17. Check: 28 + 17 = 45.'], 'n = 17.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the sign inside the ( ) first.', false]; var it = ex(X('×', 3, X('+', 2, 5, 1))); it.why = walk(it.t); it.pay = '21!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which part is in the ( )?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 30 − (10 + 5)? Who\'s right?', show: B('30 − (10 + 5)'),
      opts: [{ name: 'Dovid', say: '30 − 10 = 20, then + 5: 25', pic: PIC.dovid }, { name: 'Chaim', say: '10 + 5 = 15, then 30 − 15: 15', pic: PIC.chaim }], right: 1,
      why: 'The ( ) go first: 10 + 5 = 15. 30 − 15 = <b>15</b>.', pay: 'Chaim did the ( ) first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['4 same parts of 9. Which sign makes the whole?', true];
    PV.ask(sc, { kind: 'barq', top: 'n', parts: [9, 9, 9, 9], op: '×', a: 4, b: 9, n: 36, say: '4 boxes of 9 gelt. Find n.', short: 'n = 4 × 9', why: '4 parts of 9: 4 × 9 = <b>36</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two parts in ( ). Do each one, then add.', true];
    var it = ex(X('+', X('÷', 24, 4, 1), X('×', 3, 2, 1))); it.why = '24 ÷ 4 = 6. 3 × 2 = 6. 6 + 6 = <b>12</b>.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* each order: the story, its expression, the unit, and two wrong expressions with the same numbers (he picks first, then works it out) */
  var ORD = [
    ['Avi buys 3 dreidels at $4 and a $5 game.', X('+', X('×', 3, 4, 1), 5), '$', ['3 × (4 + 5)', '(3 + 4) × 5']],
    ['Moshe has $50. He buys 2 seforim at $12.', X('−', 50, X('×', 2, 12, 1)), '$', ['(50 − 2) × 12', '50 − 2 + 12']],
    ['2 sets of 18 stickers, shared by 4 brothers.', X('÷', X('×', 2, 18, 1), 4), ' stickers each', ['(2 + 18) ÷ 4', '2 × 18 × 4']],
    ['Eli has $40. He buys a $15 puzzle and an $8 ball.', X('−', 40, X('+', 15, 8, 1)), '$', ['(40 − 15) × 8', '40 + 15 − 8']],
    ['5 bags of 6 gelt. The boys eat 4.', X('−', X('×', 5, 6, 1), 4), ' gelt', ['5 × (6 − 4)', '(5 + 6) − 4']]
  ], oi = 0, ost = 0;
  S.push({ id: 'big', sec: 'build', label: 'Chanukah orders', run: function bigRun(sc) {
    var o = ORD[oi], v = V(o[1]), money = o[2] === '$', story = '<div class="tstory">' + o[0] + '</div>', hd = G4.bigHead(PIC.scene, PIC.alt, 'Five Chanukah orders at the toy store.'); window.__big = { ask: true }; STAGE.item();
    if (!ost) {
      var pk = G4.shuf({ kind: 'pick', say: 'Order ' + (oi + 1) + ': which expression tells it?', show: story, opts: [T(o[1])].concat(o[3]), right: 0, n: T(o[1]), short: 'order ' + (oi + 1),
        why: 'Read what happens first: <b>' + T(o[1]) + '</b>. The ( ) hold that part.' });
      PV.ask(sc, pk, 'learn', function (ok) { if (ok) ost = 1; bigRun(sc); }, hd); return;
    }
    var it = ex(o[1], 'Order ' + (oi + 1) + ': work it out.'); it.show = story; it.why = walk(o[1]); it.pay = (money ? '$' + v : v + o[2]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Order ' + (oi + 1), slip: T(o[1]) + ' = ' + (money ? '$' + v : v + o[2]) }); oi++; ost = 0; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '(8 + 2) × 5 = 18 ?'),
      opts: ['He did 8 + 2 first.', 'Nothing. It is right.', 'He did 2 × 5 first.'], right: 2, n: 'skipped the ( )',
      why: 'The ( ) go first: 8 + 2 = 10. Then 10 × 5 = 50. He did 2 × 5 = 10, then 8 + 10 = 18.', pay: 'The ( ) go first!' }, 'learn', function () {
      var it = ex(X('×', X('+', 8, 2, 1), 5), 'Fix it. Work out (8 + 2) × 5.'); it.why = walk(it.t); PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'col', op: '−', a: 50003, b: 27418, n: 22585, max: 6, say: 'Subtract in columns.', why: '50,003 − 27,418 = <b>22,585</b>.' },
      { kind: 'pad', n: 9, say: 'What is 108 ÷ 12?', show: Q('108 ÷ 12 = ?'), why: '12 × 9 = 108: <b>9</b>.' },
      { kind: 'pad', n: 350000, max: 6, say: 'Round 347,215 to the nearest ten thousand.', show: B('347,215'), why: '347,215 is past 345,000, halfway: <b>350,000</b>.' },
      { kind: 'pad', n: 132, say: 'What is 11 × 12?', show: Q('11 × 12 = ?'), why: '11 × 10 = 110. 11 × 2 = 22. <b>110 + 22 = 132</b>.' },
      I.par()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'The <em>( )</em> go first!', pic: PIC.scene, alt: PIC.alt, title: 'Your Chanukah orders', home: 'write 20 − (3 × 4) and (20 − 3) × 4. Ask your family which is bigger.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], ['/pics/chanukah-menorah-all-lit.webp', 'A Chanukah menorah with all its candles lit'], ['/pics/lang-use7-rain-hall.webp', 'Boys at a yeshiva Chanukah book sale on a rainy afternoon']], id: 'g4-expr5', skill: 'I can work out an expression with ( ), and find a letter with a bar model.', builds: 'Grade 3 two-step stories (pick the sign, then step 2), and Grade 4 facts to 12', grower: { label: 'Orders done', slots: 40 }, screens: S }); });
})();
