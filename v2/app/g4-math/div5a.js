/* v2/app/g4-math/div5a.js: Grade 4 Math, divide with a remainder; zeros in the answer (MATH.OPS.L05.10; Harcourt practice book order).
   I can divide and say what is left over, and divide tens and hundreds. Builds on g3-math rem3 (a left over) and g4-math fact12 (facts to 12).
   Story: packing mishloach manos. New kind `qr` (pv.js): he writes the answer, then the remainder (47 ÷ 5 = 9 R 2), and checks with × and +.
   Big moment: five packing jobs, each a division with a remainder. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big, F = PV.fmt;
  var PIC = { scene: '/pics/lang-gram-purim-bags.webp', alt: 'Boys in simple Purim costumes fill colorful mishloach manos bags with hamantaschen, clementines and juice boxes', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  /* ON THE PACKING LIST (G4-FIX 2026-12-22, check S1): every division is written on the packing list hung in the shul hall in the scene
     (PV.workOn, it.on); tens and hundreds are written the same way (nothing left: R 0). A first-try right answer adds one more packed bag on the counter. */
  var LIST = [58, 3, 98, 30];
  var trio = function () { var b = R(3, 9), q = R(5, 12), r = R(1, b - 1); return { a: q * b + r, b: b, q: q, r: r }; };
  var I = {
    rem: function (t) { t = t || trio(); return { kind: 'qr', act: true, on: LIST, a: t.a, b: t.b, q: t.q, r: t.r, n: t.q + ' R ' + t.r, say: 'Divide ' + t.a + ' ÷ ' + t.b + '. What is left?', short: t.a + ' ÷ ' + t.b,
      why: t.b + ' × ' + t.q + ' = ' + t.q * t.b + '. ' + t.a + ' − ' + t.q * t.b + ' = ' + t.r + ' left. <b>' + t.q + ' R ' + t.r + '</b>.' }; },
    /* tens and hundreds: 2,400 ÷ 6 is 24 hundreds ÷ 6 = 4 hundreds */
    zeros: function () { var b = R(2, 9), f = R(2, 9), z = PV.pick([10, 100]), a = b * f * z; return { kind: 'qr', act: true, on: LIST, a: a, b: b, q: f * z, r: 0, n: F(f * z) + ' R 0', say: 'What is ' + F(a) + ' ÷ ' + b + '?', short: F(a) + ' ÷ ' + b,
      why: F(a) + ' is ' + b * f + ' ' + (z === 10 ? 'tens' : 'hundreds') + '. ' + b * f + ' ÷ ' + b + ' = ' + f + '. So ' + f + ' ' + (z === 10 ? 'tens' : 'hundreds') + ': <b>' + F(f * z) + '</b>.' }; },
    /* check it: answer × divisor + remainder = the number. Every choice uses the same three numbers */
    check: function () { var t = trio(), right = t.q + ' × ' + t.b + ' + ' + t.r + ' = ' + t.a;
      return { kind: 'pick', say: t.a + ' ÷ ' + t.b + ' = ' + t.q + ' R ' + t.r + '. Which checks it?', show: B(t.a + ' ÷ ' + t.b + ' = ' + t.q + ' R ' + t.r), opts: [right, t.q + ' × ' + t.r + ' + ' + t.b + ' = ' + (t.q * t.r + t.b), t.q + ' × ' + t.b + ' − ' + t.r + ' = ' + (t.q * t.b - t.r)], right: 0, n: right, short: 'check ' + t.a + ' ÷ ' + t.b,
        why: 'Groups times the size, plus what is left: <b>' + right + '</b>.' }; },
    /* the remainder must be less than the divisor */
    toobig: function () { var b = R(4, 8), q = R(4, 9), r = R(1, b - 1), a = q * b + r, wr = r + b, ok = R(0, 1);
      if (ok) return { kind: 'pick', say: 'Is this answer right?', show: B(a + ' ÷ ' + b + ' = ' + q + ' R ' + r + ' ?'), opts: ['Yes: ' + r + ' left is less than ' + b, 'No: the left over must be 0', 'No: ' + (q + 1) + ' groups fit'], right: 0, n: 'yes', short: a + ' ÷ ' + b + ' = ' + q + ' R ' + r,
        why: q + ' × ' + b + ' = ' + q * b + '. ' + r + ' left, less than ' + b + ': <b>yes, ' + q + ' R ' + r + '</b>.' };   /* review MATH-G4d: Yes is right half the time */
      return { kind: 'pick', say: 'Is this answer right?', show: B(a + ' ÷ ' + b + ' = ' + (q - 1) + ' R ' + wr + ' ?'), opts: ['No: ' + wr + ' left is more than ' + b, 'No: ' + (q - 1) + ' groups is too many', 'Yes: what is left can be any size'], right: 0, n: 'remainder too big', short: a + ' ÷ ' + b + ' = ' + (q - 1) + ' R ' + wr,
        why: 'The left over is ' + wr + ', and ' + wr + ' holds one more group of ' + b + '. So <b>' + q + ' R ' + r + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: what is left', n: 4, gen: function (k) { return [function () { return I.rem(); }, I.check, function () { return I.rem(); }, function () { return I.rem(); }][k](); } },
    { name: 'Level 2: tens and hundreds', n: 4, gen: function (k) { return [I.zeros, function () { return I.rem(); }, I.zeros, I.toobig][k](); } },
    { name: 'Level 3: check it', n: 4, gen: function (k) { return [I.toobig, function () { return I.rem(); }, I.check, I.zeros][k](); } }
  ];
  var checkSet = function () { return [I.rem(), I.zeros(), I.check(), I.rem(), I.toobig(), I.zeros()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Mishloach manos', run: function (sc) {
    PV.show(sc, STAGE.say('Packing <em>mishloach manos</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>47 hamantaschen.</p><p>5 in each bag.</p><p>How many bags? Any left?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Mishloach manos', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Can every hamantasch go in a bag?', show: B('47 ÷ 5'), opts: ['Yes: 47 is in the 5s', 'No: 45 is in the 5s, 2 are left', 'No: 50 are needed'], right: 1, n: '2 left',
      why: '5 × 9 = 45, and 47 is 2 more. 9 full bags and <b>2 left</b>.', pay: '2 left over!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, say: 'Warm-up! What is 96 ÷ 12?', show: Q('96 ÷ 12 = ?'), why: '12 × 8 = 96: <b>8</b>.', pay: '8!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'deal', rem: true, n: 23, k: 4, ans: 5, who: ['Avi', 'Benny', 'Dovi', 'Eli'], pic: '/pics/chocolate-chip-cookie-one.webp', say: 'Warm-up! Deal 23 cookies to 4 boys.', short: '23 ÷ 4', why: '4 × 5 = 20. <b>5 each, 3 left</b>.' };
    PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: R for the rest', run: function (sc) {
    G4.worked(sc, 'What does not fit is the <em>remainder</em>.', B('47 ÷ 5 = 9 R 2'),
      ['Which 5s fact is close to 47, but not over? 5 × 9 = 45.', '9 full bags.', '47 − 45 = 2 left over.', 'Write it: 47 ÷ 5 = 9 R 2. R means remainder.'], '47 ÷ 5 = 9 R 2.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: check it', run: function (sc) {
    G4.worked(sc, 'Check: groups × size, <em>plus</em> the rest.', B('9 × 5 + 2 = 47'),
      ['9 bags of 5: 9 × 5 = 45.', 'Add the 2 left: 45 + 2 = 47.', 'That is the number we started with.', 'The remainder is less than 5. Good!'], '9 × 5 + 2 = 47.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: tens and hundreds', run: function (sc) {
    G4.worked(sc, '2,400 ÷ 6? Think in <em>hundreds</em>.', B('2,400 ÷ 6'),
      ['2,400 is 24 hundreds.', '24 ÷ 6 = 4.', 'So 4 hundreds: 400.', 'Check: 400 × 6 = 2,400.'], '2,400 ÷ 6 = 400.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which 6s fact is close to 39, not over?', false]; var it = I.rem({ a: 39, b: 6, q: 6, r: 3 }); it.pay = '6 R 3!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Can the left over make one more group?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 30 ÷ 4? Who\'s right?', show: B('30 ÷ 4'),
      opts: [{ name: 'Dovid', say: '6 R 6', pic: PIC.dovid }, { name: 'Chaim', say: '7 R 1', pic: PIC.chaim }, { name: 'Eli', say: '7 R 2', pic: PIC.eli }], right: 2,
      why: '6 R 6 leaves 6, and 6 holds one more 4. 4 × 7 = 28, 30 − 28 = 2: <b>7 R 2</b>. Chaim took away wrong.', pay: 'Eli filled every group!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['350 is 35 tens.', true];
    PV.ask(sc, { kind: 'pad', n: 70, say: 'What is 350 ÷ 5?', show: Q('350 ÷ 5 = ?'), why: '35 tens ÷ 5 = 7 tens: <b>70</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['8 × 7 = 56. How many more to 61?', true]; PV.ask(sc, I.rem({ a: 61, b: 8, q: 7, r: 5 }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five packing jobs: [what, how many, in a bag] */
  var ORD = [['hamantaschen', 47, 5], ['clementines', 58, 6], ['juice boxes', 100, 8], ['chocolate bars', 50, 7], ['bags of chips', 93, 9]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Packing', run: function bigRun(sc) {
    var o = ORD[oi], q = Math.floor(o[1] / o[2]), r = o[1] % o[2]; window.__big = { ask: true }; STAGE.item();
    var it = I.rem({ a: o[1], b: o[2], q: q, r: r }); it.say = o[1] + ' ' + o[0] + ', ' + o[2] + ' in a bag.'; it.pay = q + ' bags, ' + r + ' left!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[1] + ' ÷ ' + o[2] + ' = ' + q + ' R ' + r }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five piles to pack. How many bags? What is left?'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '50 ÷ 6 = 7 R 8 ?'),
      opts: ['8 left is too many.', '7 bags is too many.', 'Nothing. It is right.'], right: 0, n: 'remainder too big',
      why: '8 left holds one more 6. 6 × 8 = 48, 50 − 48 = 2: 8 R 2.', pay: 'Less than 6 left!' }, 'learn', function () {
      var it = I.rem({ a: 50, b: 6, q: 8, r: 2 }); it.say = 'Fix it. Divide 50 ÷ 6.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'mul2', a: 24, b: 13, n: 312, say: 'Multiply 24 × 13.', short: '24 × 13', why: 'Row 1: 24 × 3 = 72. Row 2: 24 × 10 = 240. Add: <b>312</b>.' },
      { kind: 'pad', n: 3500, max: 6, say: 'What is 50 × 70?', show: Q('50 × 70 = ?'), why: '5 × 7 = 35. Tens times tens: <b>3,500</b>.' },
      { kind: 'mcol', a: 418, b: 7, n: 2926, say: 'Multiply in columns. Start at the ones.', short: '418 × 7', why: '8 × 7 = 56. 1 × 7 + 5 = 12. 4 × 7 + 1 = 29. <b>2,926</b>.' },
      { kind: 'pad', n: 11, say: 'What is 121 ÷ 11?', show: Q('121 ÷ 11 = ?'), why: '11 × 11 = 121: <b>11</b>.' },
      I.rem()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Groups, then <em>what is left</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your packing jobs', home: 'Share 25 grapes among 3 people at home. How many each? How many left?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/g2-farm-bag.webp'], size: 3.4, n: 20, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map(function (i) { return [23 + i * 3.8, 77, 0]; }) } },   /* packed bags along the counter's edge */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-div5a', skill: 'I can divide and say what is left over, and divide tens and hundreds.', builds: 'Dividing with a left over, and facts to 12', grower: { label: 'Bags packed', slots: 40 }, screens: S }); });
})();
