/* v2/app/g4-math/mul5c.js: Grade 4 Math, multiply 2 digits by 2 digits (MATH.OPS.L05.09; Harcourt practice book order).
   I can multiply two 2-digit numbers the standard way: two rows, then add. Builds on g4-math mul5b (multiply by 1 digit in columns)
   and mul5a (tens times tens). RULES 18 (traditional math, 2026-12-17): the standard method only; it was the area model until then.
   Story: apple picking for Rosh Hashanah. Kind `mul2` (pv.js, made for g5-math mul6): row 1 is the number times the ones digit (carrying
   as he goes), row 2 times the tens (the 0 holds the ones place), then he adds the rows.
   Big moment: five rows of the orchard. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big, F = PV.fmt;
  var PIC = { scene: '/pics/apple-barrels-orchard.webp', alt: 'Wooden barrels full of red apples in an apple orchard', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  /* a 2-digit number whose ones digit is not 0 or 1, so row 1 is real work */
  var two = function (lo, hi) { for (;;) { var b = R(lo || 12, hi || 98); if (b % 10 > 1) return b; } };
  /* ON THE TALLY BOARD (G4-FIX 2026-12-22, check S1): every multiplication is worked on the picking tally board over the trees in the scene
     (PV.workOn, it.on); a first-try right answer puts one more picked apple on the grass. */
  var TALLY = [3, 5, 41, 62];
  var m2 = function (a, b, say) { var o = b % 10, t = b - o; return { kind: 'mul2', act: true, on: TALLY, a: a, b: b, n: a * b, say: say || 'Multiply ' + a + ' × ' + b + '.', short: a + ' × ' + b,
    why: 'Row 1: ' + a + ' × ' + o + ' = ' + F(a * o) + '. Row 2: ' + a + ' × ' + t + ' = ' + F(a * t) + '. Add: <b>' + F(a * b) + '</b>.' }; };
  /* the rows drawn as far as step h (0 = the problem, 1 = row 1, 2 = row 2, 3 = the total); lit = the row being worked */
  var rows = function (a, b, h, lit) { var o = b % 10, t = b - o, L = function (txt, cls, sg) { return '<div class="mrow ' + (cls || '') + '"><span class="ms">' + (sg || '') + '</span><span class="mn">' + txt + '</span></div>'; };
    return '<div style="text-align:center"><div class="mul2t">' + L(String(a)) + L(String(b), 'mb', '×') + L(h > 0 ? F(a * o) : '', 'mp' + (lit === 1 ? ' cur' : '')) + L(h > 1 ? F(a * t) : '', 'mp' + (lit === 2 ? ' cur' : ''), '+') + L(h > 2 ? F(a * b) : '', 'mt' + (lit === 3 ? ' cur' : '')) + '</div></div>'; };
  var I = {
    two2: function () { return m2(two(13, 98), two()); },
    /* both numbers big: carrying in both rows */
    big2: function () { return m2(two(46, 98), two(46, 98)); },
    small: function () { return m2(two(12, 49), R(12, 19) % 10 > 1 ? R(12, 19) : 14); },
    /* row 1 alone: the number times the ones digit, carrying */
    row1: function () { var a = two(23, 98), o = R(3, 9), b = R(1, 9) * 10 + o;
      return { kind: 'pad', n: a * o, max: 3, say: 'Row 1 of ' + a + ' × ' + b + '. Multiply by ' + o + '.', show: Q(a + ' × ' + o + ' = ?'), short: 'row 1 of ' + a + ' × ' + b,
        why: (a % 10) + ' × ' + o + ' = ' + (a % 10) * o + ': write ' + ((a % 10) * o) % 10 + ((a % 10) * o >= 10 ? ', carry ' + Math.floor((a % 10) * o / 10) : '') + '. ' + Math.floor(a / 10) + ' × ' + o + ((a % 10) * o >= 10 ? ' + ' + Math.floor((a % 10) * o / 10) : '') + ' = ' + Math.floor(a * o / 10) + '. <b>' + F(a * o) + '</b>.' }; },
    /* row 2 alone: the number times the tens, the 0 holds the ones place */
    row2: function () { var a = two(13, 98), t = R(2, 9), v = a * t * 10, right = F(v);
      return G4.shuf({ kind: 'pick', say: 'Row 2 of ' + a + ' × ' + t + R(2, 9) + '. Find ' + a + ' × ' + t + '0.', show: B(a + ' × ' + t + '0'), opts: G4.tens3(v, F), right: 0, n: right, short: a + ' × ' + t + '0',
        why: a + ' × ' + t + ' = ' + F(a * t) + '. Times ' + t + ' tens: write the 0 first. <b>' + right + '</b>.' }); },
    /* about how much? Round each to the nearest ten */
    est: function () { for (;;) { var a = two(), b = two(), ra = Math.round(a / 10) * 10, rb = Math.round(b / 10) * 10, e = ra * rb; if (!ra || !rb) continue;
      return G4.shuf({ kind: 'pick', say: 'About how much is ' + a + ' × ' + b + '?', show: B(a + ' × ' + b), opts: G4.tens3(e, function (x) { return 'About ' + F(x); }), right: 0, n: 'About ' + F(e), short: 'about ' + a + ' × ' + b,
        why: a + ' is about ' + ra + '. ' + b + ' is about ' + rb + '. ' + ra + ' × ' + rb + ' = <b>' + F(e) + '</b>.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: row 1 and row 2', n: 4, gen: function (k) { return [I.row1, I.small, I.row2, I.small][k](); } },
    { name: 'Level 2: any 2 digits', n: 4, gen: function (k) { return [I.two2, I.est, I.two2, I.two2][k](); } },
    { name: 'Level 3: carry in both rows', n: 4, gen: function (k) { return [I.big2, I.row2, I.big2, I.big2][k](); } }   /* 8 of 12 on the tally board (S1) */
  ];
  var checkSet = function () { return [I.two2(), I.est(), I.row1(), I.big2(), I.two2(), I.big2()]; };   /* 4 of 6 on the tally board */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Apple picking', run: function (sc) {
    PV.show(sc, STAGE.say('Apple picking for <em>Rosh Hashanah</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The orchard has 23 rows.</p><p>Each row has 14 trees.</p><p>How many trees?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Apple picking', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'About how many trees?', show: B('23 × 14'), opts: ['About 20', 'About 200', 'About 2,000'], right: 1, n: 'about 200',
      why: '23 is about 20. 14 is about 10. 20 × 10 = 200. So <b>about 200</b> (a bit more).', pay: 'About 200!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 800, say: 'Warm-up! What is 20 × 40?', show: Q('20 × 40 = ?'), why: '2 × 4 = 8. Tens times tens: <b>800</b>.', pay: '800!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'mcol', a: 23, b: 4, n: 92, say: 'Warm-up! Multiply in columns.', short: '23 × 4', why: '3 × 4 = 12: write 2, carry 1. 2 × 4 + 1 = 9. <b>92</b>.' }; it.pay = '92!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two rows', run: function (sc) {
    G4.worked(sc, 'Multiply by 2 digits: <em>two rows</em>.', [rows(23, 14, 0, 0), rows(23, 14, 1, 1), rows(23, 14, 2, 2), rows(23, 14, 3, 3)],
      ['Write 23 over 14.', 'Row 1: 23 × 4. 3 × 4 = 12: write 2, carry 1. 2 × 4 + 1 = 9. Row 1 is 92.', 'Row 2: 23 × 10. Write the 0 first. Then 23 × 1 = 23. Row 2 is 230.', 'Add the rows: 92 + 230 = 322 trees.'], '23 × 14 = 322.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: carry in both rows', run: function (sc) {
    G4.worked(sc, 'Carry in <em>both rows</em>.', [rows(36, 25, 0, 0), rows(36, 25, 1, 1), rows(36, 25, 2, 2), rows(36, 25, 3, 3)],
      ['36 × 25.', 'Row 1: 36 × 5. 6 × 5 = 30: write 0, carry 3. 3 × 5 + 3 = 18. Row 1 is 180.', 'Row 2: 36 × 20. Write the 0. 6 × 2 = 12: write 2, carry 1. 3 × 2 + 1 = 7. Row 2 is 720.', 'Add: 180 + 720 = 900.'], '36 × 25 = 900.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check the size', run: function (sc) {
    G4.worked(sc, '<em>Estimate</em> first, then check.', B('36 × 25 = 900'),
      ['36 is about 40. 25 is about 30.', '40 × 30 = 1,200.', 'Both went up, so the answer is less: 900 is fine.', 'An answer like 90 or 9,000 would be wrong.'], 'The size is right.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Row 1 is 12 × 3. Row 2 is 12 × 10.', false]; var it = m2(12, 13); it.pay = '156!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at row 2. Is there a 0?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 21 × 13? Who\'s right?', show: rows(21, 13, 0, 0),
      opts: [{ name: 'Dovid', say: 'Row 1 is 63. Row 2 is 21. So 84.', pic: PIC.dovid }, { name: 'Chaim', say: 'Row 1 is 63. Row 2 is 210. So 273.', pic: PIC.chaim }, { name: 'Eli', say: 'Row 1 is 63. Row 2 is 210. So 263.', pic: PIC.eli }], right: 1,
      why: 'Row 1: 21 × 3 = 63. Row 2: 21 × 10 = 210. 63 + 210 = <b>273</b>. Dovid forgot the 0 in row 2. Eli added wrong.', pay: 'Chaim wrote the 0 and added right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Round each to the nearest ten.', true];
    PV.ask(sc, { kind: 'pick', say: 'About how much is 48 × 31?', show: B('48 × 31'), opts: ['150', '1,500', '15,000'], right: 1, n: '1,500', why: '48 is about 50. 31 is about 30. 50 × 30 = <b>1,500</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Row 1: 48 × 1. Row 2: 48 × 30.', true]; PV.ask(sc, m2(48, 31), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five rows of the orchard: [row, trees in a row, apples on a tree] */
  var ORD = [['Row A', 24, 13], ['Row B', 32, 15], ['Row C', 18, 26], ['Row D', 45, 22], ['Row E', 37, 41]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The orchard', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = m2(o[1], o[2]); it.say = o[0] + ' has ' + o[1] + ' trees. Each tree has ' + o[2] + ' apples.'; it.pay = F(o[1] * o[2]) + ' apples!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[1] + ' × ' + o[2] + ' = ' + F(o[1] * o[2]) + ' apples' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five rows of apple trees. Count the apples.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '34 × 12 = 102 ?') + rows(34, 12, 0, 0),
      opts: ['He forgot the 0 in row 2. It is 340.', 'He added 34 + 12.', 'Nothing. It is right.'], right: 0, n: 'forgot the 0',
      why: 'Row 1: 34 × 2 = 68. Row 2 is 34 × 10 = 340, not 34. 68 + 340 = 408.', pay: 'The 0 holds the ones!' }, 'learn', function () {
      PV.ask(sc, m2(34, 12, 'Fix it. Multiply 34 × 12.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 2400, max: 6, say: 'What is 60 × 40?', show: Q('60 × 40 = ?'), why: '6 × 4 = 24. Tens times tens: <b>2,400</b>.' },
      { kind: 'mcol', a: 2316, b: 4, n: 9264, say: 'Multiply in columns. Start at the ones.', short: '2,316 × 4', why: '6 × 4 = 24. 1 × 4 + 2 = 6. 3 × 4 = 12. 2 × 4 + 1 = 9. <b>9,264</b>.' },
      I.two2(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'barq', rows: [['Eli', [9], ''], ['Avi', [9, 9, 9, 9], 'n']], op: '×', a: 4, b: 9, n: 36, say: 'Avi has 4 times as many as Eli. Find n.', short: '4 times as many as 9', why: '4 boxes of 9: <b>36</b>.' },
      { kind: 'expr', t: PV.X('−', 45, PV.X('+', 12, 8, 1)), n: 25, say: 'Work it out. Tap the sign to do first.', short: '45 − (12 + 8)', why: 'First 12 + 8 = 20. Then 45 − 20 = <b>25</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Two rows, then <em>add</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your orchard rows', home: 'Your family\'s shul has 12 rows of 15 seats. How many seats? Use two rows.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/kabc-pic-apple.webp'], size: 3.6, n: 16, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(function (i) { return [3 + (i % 5) * 3.4, 98 - Math.floor(i / 5) * 4.6 - 2, 0]; }) } },   /* picked apples pile on the grass, bottom left */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-mul5c', skill: 'I can multiply two 2-digit numbers the standard way: two rows, then add.', builds: 'Multiplying by 1 digit, and tens times tens', grower: { label: 'Apples picked', slots: 40 }, screens: S }); });
})();
