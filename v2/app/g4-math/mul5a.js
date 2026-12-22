/* v2/app/g4-math/mul5a.js: Grade 4 Math, multiply by multiples of 10 (MATH.OPS.L05.02; Harcourt practice book order).
   I can multiply by tens and hundreds, like 30 × 40. Builds on g3-math times5 (3 × 40) and g4-math mul5b (multiply by 1 digit).
   Story: buses to the big siyum. Kind `two` (pv.js): 30 × 40 is 3 × 4, then × 100; 14 × 20 is 14 × 2, then × 10.
   Big moment: five bus orders, each split into a fact and its tens. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big, F = PV.fmt;
  var PIC = { scene: '/pics/row-of-yellow-buses.webp', alt: 'A long row of yellow buses parked under trees', seats: '/pics/city-bus-seats-inside.webp', salt: 'Seats and yellow poles inside a city bus', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  /* ON THE BUS ORDER BOARD (G4-FIX 2026-12-22, check S1): each times-tens is planned in two steps (the fact, then × 10 or × 100) on the
     bus order board in the sky of the scene (the two kind with it.box, PV.toBoard); a first-try right answer parks one more bus in the lot. */
  var BOARD = [50, 4, 98, 52];
  var I = {
    /* 6 × 40: a fact, then tens */
    one: function () { var a = R(2, 9), b = R(2, 9), z = PV.pick([10, 100]), n = a * b * z; return { kind: 'two', act: true, signs: false, box: BOARD, a: a, op1: '×', b: b, r1: a * b, op2: '×', c: z, n: n, say: 'Work out ' + a + ' × ' + F(b * z) + '.',
      story: a + ' × ' + F(b * z) + ' is ' + a + ' × ' + b + ', then × ' + z + '.', short: a + ' × ' + F(b * z),
      why: a + ' × ' + b + ' = ' + a * b + '. ' + a * b + ' ' + (z === 10 ? 'tens' : 'hundreds') + ' = <b>' + F(n) + '</b>.' }; },
    /* 30 × 40: the fact, then 10 × 10 = 100 */
    both: function () { var a = R(2, 9), b = R(2, 9), n = a * b * 100; return { kind: 'two', act: true, signs: false, box: BOARD, a: a, op1: '×', b: b, r1: a * b, op2: '×', c: 100, n: n, say: 'Work out ' + a * 10 + ' × ' + b * 10 + '.',
      story: a * 10 + ' × ' + b * 10 + ' is ' + a + ' × ' + b + ', then × 100.', short: a * 10 + ' × ' + b * 10,
      why: a + ' × ' + b + ' = ' + a * b + '. Ten × ten is a hundred: ' + a * b + ' hundreds = <b>' + F(n) + '</b>.' }; },
    /* 14 × 20 as two steps: 14 × 2, then × 10 */
    split: function (a, t) { a = a || R(11, 49); t = t || R(2, 6); return { kind: 'two', act: true, signs: false, box: BOARD, a: a, op1: '×', b: t, r1: a * t, op2: '×', c: 10, n: a * t * 10, say: 'Work out ' + a + ' × ' + t * 10 + '.',
      story: a + ' × ' + t * 10 + ' is ' + a + ' × ' + t + ', then × 10.', short: a + ' × ' + t * 10, why: a + ' × ' + t + ' = ' + a * t + '. ' + a * t + ' × 10 = <b>' + F(a * t * 10) + '</b>.' }; },
    /* how big? The fact may have its own zero (5 × 60 = 300, not 30) */
    size: function () { var p = PV.pick([[5, 6], [4, 5], [5, 8], [2, 5], [6, 5], [5, 4]]), a = p[0] * 10, b = p[1] * 10, n = a * b, right = F(n);
      return G4.shuf({ kind: 'pick', say: 'What is ' + a + ' × ' + b + '?', show: B(a + ' × ' + b), opts: [right].concat(G4.near(n, 'times').map(F)), right: 0, n: right, short: a + ' × ' + b,
        why: p[0] + ' × ' + p[1] + ' = ' + p[0] * p[1] + ' (it has its own 0). Then 2 more zeros: <b>' + right + '</b>.' }); },
    /* the pattern: one fact, three sizes */
    pat: function () { var a = R(3, 9), b = R(3, 9), k = R(0, 2), Ls = [[a, b * 10], [a * 10, b * 10], [a, b * 100]][k], n = Ls[0] * Ls[1];
      return { kind: 'pad', n: n, max: 6, say: 'Use the fact. What is ' + Ls[0] + ' × ' + F(Ls[1]) + '?', show: B(a + ' × ' + b + ' = ' + a * b) + Q(Ls[0] + ' × ' + F(Ls[1]) + ' = ?'), short: Ls[0] + ' × ' + Ls[1],
        why: a + ' × ' + b + ' = ' + a * b + '. Then add the zeros of the tens and hundreds: <b>' + F(n) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: times tens', n: 4, gen: function (k) { return [I.one, I.pat, I.one, I.size][k](); } },
    { name: 'Level 2: tens times tens', n: 4, gen: function (k) { return [I.both, function () { return I.split(); }, I.both, I.size][k](); } },
    { name: 'Level 3: 2 digits times tens', n: 4, gen: function (k) { return [function () { return I.split(); }, I.both, function () { return I.split(); }, I.one][k](); } }   /* 9 of 12 on the board (S1) */
  ];
  var checkSet = function () { return [I.one(), I.both(), I.size(), I.split(), I.pat(), I.both()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Buses to the siyum', run: function (sc) {
    PV.show(sc, STAGE.say('Buses to the big <em>siyum</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>30 buses come.</p><p>Each bus holds 40 boys.</p><p>How many boys?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Buses to the siyum', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which is the same as 30 × 40?', show: B('30 × 40'), opts: ['3 × 4 × 10', '3 × 4 × 100', '3 × 40'], right: 1, n: '3 × 4 × 100',
      why: '30 is 3 tens. 40 is 4 tens. Tens times tens is hundreds: <b>3 × 4 × 100 = 1,200</b>.', pay: '1,200 boys!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 160, say: 'Warm-up! What is 4 × 40?', show: Q('4 × 40 = ?'), why: '4 × 4 = 16. 16 tens = <b>160</b>.', pay: '160!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'mcol', a: 236, b: 4, n: 944, say: 'Warm-up! Multiply in columns.', short: '236 × 4', why: '6 × 4 = 24. 3 × 4 + 2 = 14. 2 × 4 + 1 = 9. <b>944</b>.' }; it.pay = '944!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  var pat = function (rows) { return '<div class="num" style="text-align:center;line-height:1.5">' + rows.join('<br>') + '</div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: one fact, many sizes', run: function (sc) {
    G4.worked(sc, 'One fact makes <em>many</em>.', pat(['3 × 4 = 12', '3 × 40 = 120', '30 × 40 = 1,200', '3 × 400 = 1,200']),
      ['3 × 4 = 12.', '3 × 40 is 12 tens: 120.', '30 × 40 is tens times tens: 12 hundreds, 1,200.', '3 × 400 is 12 hundreds too: 1,200.'], '30 buses × 40 boys = 1,200 boys.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: its own zero', run: function (sc) {
    G4.worked(sc, 'Watch for a fact with <em>its own zero</em>.', pat(['5 × 6 = 30', '50 × 60 = 3,000']),
      ['5 × 6 = 30. That 0 is part of the fact.', 'Tens times tens adds 2 more zeros.', '30 → 3,000.', 'So 50 × 60 = 3,000, with 3 zeros.'], '50 × 60 = 3,000.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: 2 digits × tens', run: function (sc) {
    G4.worked(sc, '14 × 20? Do <em>14 × 2</em>, then × 10.', B('14 × 20'),
      ['20 is 2 × 10.', '14 × 2 = 28.', '28 × 10 = 280.', 'So 14 × 20 = 280.'], '14 × 20 = 280.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['6 × 7 first. Then how many zeros?', false];
    PV.ask(sc, { kind: 'pad', n: 4200, max: 6, say: 'What is 60 × 70?', show: Q('60 × 70 = ?'), why: '6 × 7 = 42. Tens times tens: <b>4,200</b>.', pay: '4,200!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['5 × 8 = 40 has its own 0.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 50 × 80? Who\'s right?', show: B('50 × 80'),
      opts: [{ name: 'Dovid', say: '5 × 8 = 40, three more zeros: 40,000', pic: PIC.dovid }, { name: 'Chaim', say: '5 × 8 = 40, so 400', pic: PIC.chaim }, { name: 'Eli', say: '5 × 8 = 40, two more zeros: 4,000', pic: PIC.eli }], right: 2,
      why: '40 has its own 0. Tens times tens adds 2 more: <b>4,000</b>. Chaim lost a zero. Dovid added one.', pay: 'Eli kept every zero!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Step 1: 23 × 3. Step 2: × 10.', true]; PV.ask(sc, I.split(23, 3), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['8 × 9 first. Then hundreds.', true];
    PV.ask(sc, { kind: 'pad', n: 7200, max: 6, say: 'What is 8 × 900?', show: Q('8 × 900 = ?'), why: '8 × 9 = 72. 72 hundreds = <b>7,200</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five bus orders: [who, buses, seats a bus]; each: the fact, then × 10 or × 100 */
  var ORD = [['Our yeshiva', 30, 40], ['Lakewood', 60, 50], ['Monsey', 16, 40], ['Baltimore', 24, 30], ['Toronto', 70, 50]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Bus orders', run: function bigRun(sc) {
    var o = ORD[oi], tens = o[1] % 10 === 0, a = tens ? o[1] / 10 : o[1], b = o[2] / 10, z = tens ? 100 : 10, n = o[1] * o[2]; window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'two', signs: false, a: a, op1: '×', b: b, r1: a * b, op2: '×', c: z, n: n, say: 'Order ' + (oi + 1) + ': how many boys?', short: o[1] + ' × ' + o[2],
      story: o[0] + ' sends ' + o[1] + ' buses of ' + o[2] + ' boys.' + (oi < 2 ? ' ' + o[1] + ' × ' + o[2] + ' is ' + a + ' × ' + b + ', then × ' + z + '.' : ''),   /* the split is said for the first two orders only */
      why: a + ' × ' + b + ' = ' + a * b + '. ' + a * b + ' × ' + z + ' = <b>' + F(n) + '</b>.', pay: F(n) + ' boys!' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[1] + ' × ' + o[2] + ' = ' + F(n) + ' boys' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five cities send buses. Count the boys.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '40 × 50 = 200 ?'),
      opts: ['Nothing. It is right.', 'He added 40 + 50.', 'He lost a zero.'], right: 2, n: 'lost a zero',
      why: '4 × 5 = 20. Tens times tens adds 2 more zeros: 2,000. He wrote 200, one zero short.', pay: 'Keep every zero!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 2000, max: 6, say: 'Fix it. What is 40 × 50?', show: Q('40 × 50 = ?'), why: '4 × 5 = 20. Then 2 more zeros: <b>2,000</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'mcol', a: 1407, b: 6, n: 8442, say: 'Multiply in columns. Start at the ones.', short: '1,407 × 6', why: '7 × 6 = 42. 0 × 6 + 4 = 4. 4 × 6 = 24. 1 × 6 + 2 = 8. <b>8,442</b>.' },
      { kind: 'barq', rows: [['Eli', [8], ''], ['Avi', [8, 8, 8], 'n']], op: '×', a: 3, b: 8, n: 24, say: 'Avi has 3 times as many. Find n.', short: '3 times as many as 8', why: '3 boxes of 8: <b>24</b>.' },
      { kind: 'expr', t: PV.X('÷', PV.X('+', 18, 6, 1), 4), n: 6, say: 'Work it out. Tap the sign to do first.', short: '(18 + 6) ÷ 4', why: 'First 18 + 6 = 24. Then 24 ÷ 4 = <b>6</b>.' },
      { kind: 'pad', n: 96, say: 'What is 8 × 12?', show: Q('8 × 12 = ?'), why: '8 × 10 = 80. 8 × 2 = 16. <b>96</b>.' },
      I.both()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'The fact, then <em>count the zeros</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your bus orders', home: 'Ask your family: 20 boys bring 30 cards each. How many cards?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/m2-cut-trip-bus.webp'], size: 8, n: 12, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return [44 + (i % 6) * 9, i < 6 ? 94 : 86, 0]; }) } },   /* buses for the siyum park in the lot */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-mul5a', skill: 'I can multiply by tens and hundreds, like 30 × 40.', builds: 'Times tens like 3 × 40, and multiplying by 1 digit', grower: { label: 'Boys on buses', slots: 40 }, screens: S }); });
})();
