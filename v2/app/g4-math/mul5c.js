/* v2/app/g4-math/mul5c.js: Grade 4 Math, multiply 2 digits by 2 digits (MATH.OPS.L05.09; Harcourt practice book order).
   I can multiply two 2-digit numbers with the area model. Builds on g4-math mul5b (multiply by 1 digit) and mul5a (tens times tens).
   Story: apple picking for Rosh Hashanah. New kind `area2` (pv.js): a 2 × 2 grid; he writes the four parts (tens × tens first), then adds them.
   Big moment: five rows of the orchard, each a 2 × 2 area model. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big, F = PV.fmt;
  var PIC = { scene: '/pics/apple-barrels-orchard.webp', alt: 'Wooden barrels full of red apples in an apple orchard', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  var two = function () { return R(1, 9) * 10 + R(1, 9); };
  var parts = function (a, b) { var a1 = a - a % 10, a2 = a % 10, b1 = b - b % 10, b2 = b % 10; return a1 + ' × ' + b1 + ' = ' + a1 * b1 + ', ' + a2 + ' × ' + b1 + ' = ' + a2 * b1 + ', ' + a1 + ' × ' + b2 + ' = ' + a1 * b2 + ', ' + a2 + ' × ' + b2 + ' = ' + a2 * b2; };
  var I = {
    grid: function (a, b) { a = a || two(); b = b || two(); return { kind: 'area2', a: a, b: b, n: a * b, say: 'Multiply ' + a + ' × ' + b + ' in four parts.', short: a + ' × ' + b, why: parts(a, b) + '. Together: <b>' + F(a * b) + '</b>.' }; },
    /* how many parts are missing? He picks the sum that uses all four parts (the decoys forget the middle two, or one) */
    sum: function () { var a = two(), b = two(), a1 = a - a % 10, a2 = a % 10, b1 = b - b % 10, b2 = b % 10, right = a1 * b1 + ' + ' + a2 * b1 + ' + ' + a1 * b2 + ' + ' + a2 * b2;
      return { kind: 'pick', say: 'Which adds up ' + a + ' × ' + b + '?', show: B(a + ' × ' + b), opts: [right, a1 * b1 + ' + ' + a2 * b1 + ' + ' + a1 * b2 + ' + ' + (a2 * b2 === a2 + b2 ? a2 * b2 + 10 : a2 + b2), a1 * b1 + ' + ' + a2 * b1 / 10 + ' + ' + a1 * b2 + ' + ' + a2 * b2], right: 0, n: right, short: 'parts of ' + a + ' × ' + b,
        why: 'Four parts: tens × tens, ones × tens, tens × ones, ones × ones. <b>' + right + ' = ' + F(a * b) + '</b>.' }; },
    /* about how much? Round each to the nearest ten */
    est: function () { var a = two(), b = two(), ra = Math.round(a / 10) * 10 || 10, rb = Math.round(b / 10) * 10 || 10, e = ra * rb, right = F(e);
      return { kind: 'pick', say: 'About how much is ' + a + ' × ' + b + '?', show: B(a + ' × ' + b), opts: [right, F(e / 10), F(e * 10)], right: 0, n: right, short: 'about ' + a + ' × ' + b,
        why: a + ' is about ' + ra + '. ' + b + ' is about ' + rb + '. ' + ra + ' × ' + rb + ' = <b>' + right + '</b>.' }; },
    /* one part: tens × tens */
    part: function () { var a = two(), b = two(), a1 = a - a % 10, b1 = b - b % 10; return { kind: 'pad', n: a1 * b1, max: 6, say: 'Tens × tens in ' + a + ' × ' + b + '?', show: Q(a1 + ' × ' + b1 + ' = ?'), short: 'tens of ' + a + ' × ' + b,
      why: a1 / 10 + ' × ' + b1 / 10 + ' = ' + a1 * b1 / 100 + '. Tens times tens is hundreds: <b>' + F(a1 * b1) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: a ten times 2 digits', n: 4, gen: function (k) { return [function () { return I.grid(R(1, 9) * 10 + R(1, 9), R(11, 19)); }, I.part, function () { return I.grid(two(), R(11, 19)); }, I.sum][k](); } },
    { name: 'Level 2: any 2 digits', n: 4, gen: function (k) { return [function () { return I.grid(); }, I.est, function () { return I.grid(); }, I.part][k](); } },
    { name: 'Level 3: check the size', n: 4, gen: function (k) { return [I.est, function () { return I.grid(); }, I.sum, function () { return I.grid(); }][k](); } }
  ];
  var checkSet = function () { return [I.grid(), I.est(), I.part(), I.grid(), I.sum(), I.grid()]; };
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
  var grid = function (a, b, v) { var A = [a - a % 10, a % 10], Bb = [b - b % 10, b % 10], h = '<div class="areaw a2">';
    Bb.forEach(function (y, r) { h += '<div class="arow"><span class="aside">' + y + '</span>' + A.map(function (x, c) { return '<div class="abox" style="flex:' + (x >= 10 ? 3 : 1) + ';min-height:' + (y >= 10 ? 70 : 44) + 'px"><small>' + x + ' × ' + y + '</small><b>' + (v ? F(x * y) : '') + '</b></div>'; }).join('') + '</div>'; });
    return h + '</div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: four parts', run: function (sc) {
    G4.worked(sc, 'Split both numbers: <em>four parts</em>.', grid(23, 14, true),
      ['23 is 20 and 3. 14 is 10 and 4.', 'Tens × tens: 20 × 10 = 200. Then 3 × 10 = 30.', 'Then 20 × 4 = 80, and 3 × 4 = 12.', 'Add: 200 + 30 + 80 + 12 = 322 trees.'], '23 × 14 = 322.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: tens × tens', run: function (sc) {
    G4.worked(sc, 'The biggest part is <em>tens × tens</em>.', grid(36, 25, true),
      ['30 × 20: 3 × 2 = 6, and tens × tens is hundreds: 600.', '6 × 20 = 120. 30 × 5 = 150. 6 × 5 = 30.', '600 + 120 + 150 + 30 = 900.', '36 × 25 = 900.'], '36 × 25 = 900.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check the size', run: function (sc) {
    G4.worked(sc, '<em>Estimate</em> first, then check.', B('36 × 25 = 900'),
      ['36 is about 40. 25 is about 30.', '40 × 30 = 1,200.', 'Both went up, so the answer is less: 900 is fine.', 'An answer like 90 or 9,000 would be wrong.'], 'The size is right.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start with 10 × 10. Then 2 × 10.', false]; var it = I.grid(12, 13); it.pay = '156!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the parts. Are there four?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 21 × 13? Who\'s right?', show: B('21 × 13'),
      opts: [{ name: 'Dovid', say: '20 × 10 + 1 × 3 = 203', pic: PIC.dovid }, { name: 'Chaim', say: '200 + 10 + 60 + 3 = 273', pic: PIC.chaim }], right: 1,
      why: 'Four parts: 20 × 10 = 200, 1 × 10 = 10, 20 × 3 = 60, 1 × 3 = 3. <b>273</b>. Dovid left out two parts.', pay: 'Chaim used all four parts!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Round each to the nearest ten.', true];
    PV.ask(sc, { kind: 'pick', say: 'About how much is 48 × 31?', show: B('48 × 31'), opts: ['150', '1,500', '15,000'], right: 1, n: '1,500', why: '48 is about 50. 31 is about 30. 50 × 30 = <b>1,500</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['40 × 30 first. Then the other three.', true]; PV.ask(sc, I.grid(48, 31), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five rows of the orchard: [row, trees in a row, apples on a tree] */
  var ORD = [['Row A', 23, 14], ['Row B', 32, 15], ['Row C', 18, 26], ['Row D', 45, 22], ['Row E', 37, 41]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The orchard', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.grid(o[1], o[2]); it.say = o[0] + ' has ' + o[1] + ' trees. Each tree has ' + o[2] + ' apples.'; it.pay = F(o[1] * o[2]) + ' apples!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[1] + ' × ' + o[2] + ' = ' + F(o[1] * o[2]) + ' apples' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five rows of apple trees. Count the apples.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '34 × 12 = 308 ?'),
      opts: ['He added 34 + 12.', 'He did only 30 × 10 and 4 × 2.', 'Nothing. It is right.'], right: 1, n: 'two parts missing',
      why: '30 × 10 = 300 and 4 × 2 = 8 make 308. He left out 4 × 10 = 40 and 30 × 2 = 60. 34 × 12 = 408.', pay: 'All four parts!' }, 'learn', function () {
      var it = I.grid(34, 12); it.say = 'Fix it. Multiply 34 × 12 in four parts.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 2400, max: 6, say: 'What is 60 × 40?', show: Q('60 × 40 = ?'), why: '6 × 4 = 24. Tens times tens: <b>2,400</b>.' },
      { kind: 'mcol', a: 2316, b: 4, n: 9264, say: 'Multiply in columns. Start at the ones.', short: '2,316 × 4', why: '6 × 4 = 24. 1 × 4 + 2 = 6. 3 × 4 = 12. 2 × 4 + 1 = 9. <b>9,264</b>.' },
      { kind: 'barq', rows: [['Eli', [9], ''], ['Avi', [9, 9, 9, 9], 'n']], op: '×', a: 4, b: 9, n: 36, say: 'Avi has 4 times as many as Eli. Find n.', short: '4 times as many as 9', why: '4 boxes of 9: <b>36</b>.' },
      { kind: 'expr', t: PV.X('−', 45, PV.X('+', 12, 8, 1)), n: 25, say: 'Work it out. Tap the sign to do first.', short: '45 − (12 + 8)', why: 'First 12 + 8 = 20. Then 45 − 20 = <b>25</b>.' },
      I.grid()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Four parts, then <em>add</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your orchard rows', home: 'your family\'s shul has 12 rows of 15 seats. How many seats? Draw the four parts.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-mul5c', skill: 'I can multiply two 2-digit numbers with the area model.', builds: 'g4-math mul5b (multiply by 1 digit) and g4-math mul5a (tens times tens)', grower: { label: 'Apples picked', slots: 40 }, screens: S }); });
})();
