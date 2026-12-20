/* v2/app/g1-math/takt.js: Level 1 Math, Lesson 18: take away tens (MATH.OPS.L02.11; the Grade 2 practice-book order: "subtract tens" after 10 more and 10 less).
   I can take away tens. Builds on Lesson 17 (10 more and 10 less): taking away 30 is three jumps of 10 less, one row up each time.
   Story: Pita and Zeidy's figs; Zeidy packs figs in bags of 10, and Pita munches whole bags.
   Models: trays of 10 (G1M.trays), then the hundred chart (hchart seq, j = -10, need = the tens he takes away: he taps every landing).
   The mistake taught head-on: taking away the ones digit instead of the tens (56 − 20 is not 54).
   Big moment: five fig orders on the chart. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, TR = G1M.trays;
  var PIC = { scene: '/pics/g1-pita-p1.webp', alt: 'Pita the donkey sits in a mud puddle by the red barn, looking pleased, while Hop hides in a flower pot',
    cover: '/pics/g1-pita-p6.webp', coverAlt: 'Pita leaps out of the mud toward Eli and his fig, splashing mud on a surprised Shmuli',
    end: '/pics/g1-pita-p8.webp', endAlt: 'Pita eats the fig while Shmuli, covered in mud, laughs with Eli and Zeidy and Hop sits on his shoulder',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var why = function (n, t) { var a = Math.floor(n / 10), o = n % 10;
    return a + ' tens take away ' + t + ' tens leaves ' + (a - t) + ' tens. The ' + o + ' ones stay: <b>' + (n - t * 10) + '</b>.'; };
  var eq = function (n, t) { return n + ' − ' + t * 10; };
  /* jump up the chart: he taps every landing */
  var chart = function (n, t, say) { return { kind: 'hchart', mode: 'seq', max: 100, shown: [n], j: -10, need: t, n: n - t * 10, line: t > 1 ? 'Jump up ' + t + ' rows. Tap each one.' : 'Go one row up.',
    say: say || 'Take away ' + t * 10 + ' from ' + n + '.', short: eq(n, t), why: why(n, t) }; };
  var pad = function (n, t, say) { return { kind: 'pad', n: n - t * 10, max: 2, say: say || 'How many are left?', show: BG(eq(n, t) + ' = ?'), short: eq(n, t), why: why(n, t) }; };
  /* the right one, the ones taken by mistake, and one ten off */
  var pick = function (n, t) { var r = n - t * 10, o = n % 10, bad = o >= t ? n - t : r + 10;
    var off = (R(0, 1) && r >= 10) ? r - 10 : r + 10;   /* one ten off, up or down at random, so the right number is not always the middle (MISTAKES 3e) */
    if (off === bad) off = r >= 10 ? (off > r ? r - 10 : r + 10) : r + 20;
    var opts = [r, bad, off].map(String);
    if (opts[1] === opts[0] || opts[1] === opts[2]) opts[1] = String(r + 20 === off ? r + 30 : r + 20);
    return G4.shuf({ kind: 'pick', say: 'Which is right?', show: BG(eq(n, t) + ' = ?'), opts: opts, right: 0, n: opts[0], short: 'which ' + eq(n, t), why: why(n, t) }); };
  /* n with ones 1-9 and at least t+1 tens, so the answer is never 0 and the 'took the ones' slip is a real number */
  var nt = function (t) { return R(t + 1, 9) * 10 + R(1, 9); };
  var I = {
    c1: function () { var t = R(1, 2); return chart(nt(t), t); },
    c2: function () { var t = R(2, 4); return chart(nt(t), t); },
    w: function () { var a = R(5, 9), t = R(2, a - 1); return pad(a * 10, t, 'Whole tens! How many are left?'); },
    p: function () { var t = R(2, 5); return pad(nt(t), t); },
    k: function () { var t = R(2, 5); return pick(nt(t), t); }
  };
  var LEVELS = [
    { name: 'Level 1: jump up the chart', n: 4, gen: function (k) { return [I.c1, I.c1, I.k, I.c2][k](); } },
    { name: 'Level 2: whole tens', n: 4, gen: function (k) { return [I.w, I.c2, I.w, I.k][k](); } },
    { name: 'Level 3: just numbers', n: 4, gen: function (k) { return [I.p, I.k, I.p, I.c2][k](); } }
  ];
  var checkSet = function () { return [I.k(), I.c2(), I.p(), I.w(), I.c1(), I.p()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Pita\'s figs', run: function (sc) {
    PV.show(sc, STAGE.say('Pita loves <em>figs</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy packs figs in bags of 10.</p><p>Pita does not eat one fig.</p><p>He eats a whole bag!</p></div></div>' + '<div class="hpoint"><span>The point</span>Take away tens. The ones stay.</div>');
    PV.next('Let\'s count figs');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Pita\'s figs', run: function (sc) {
    var it = chart(45, 1, 'Zeidy has 45 figs. Pita eats a bag of 10.'); it.pay = '35 left! One row up.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 28, max: 2, say: 'Warm-up! What is 10 less than 38?', show: BG('38 − 10 = ?'), short: '38 − 10', why: 'One row up: 3 tens become 2 tens. <b>28</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 1, say: 'Warm-up! What is 7 − 4?', show: BG('7 − 4 = ?'), short: '7 − 4', why: '7 take away 4 leaves <b>3</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: whole tens', run: function (sc) {
    G4.worked(sc, 'Take away <em>tens</em> like ones.', [TR(7, 0) + BG('70'), TR(4, 0) + BG('7 tens − 3 tens'), TR(4, 0) + BG('70 − 30 = 40')],
      ['70 is 7 bags of 10.', 'Pita eats 3 bags.', '7 − 3 = 4. So 4 tens: 40.'], 'Tens work like ones: 7 − 3 = 4, so 70 − 30 = 40.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: tens and ones', run: function (sc) {
    G4.worked(sc, 'Take away 20 from <em>56</em>.', [TR(5, 6) + BG('56'), TR(3, 6) + BG('5 tens − 2 tens'), TR(3, 6) + BG('56 − 20 = 36')],
      ['56 is 5 bags and 6 loose figs.', 'Pita eats 2 bags.', '3 bags are left. The 6 figs stay: 36.'], 'Change the tens. Keep the ones.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: on the chart', run: function (sc) {
    var it = chart(56, 2, 'On the chart, jump up 2 rows. Tap 46, then 36.'); it.pay = '56, 46, 36!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Jump up one row at a time.', false];
    var it = chart(83, 3); it.pay = '53!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Take away tens. The ones stay.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 67 − 30? Who\'s right?', show: BG('67 − 30 = ?'),
      opts: [{ name: 'Avi', say: 'It is 97.', pic: PIC.avi }, { name: 'Dovid', say: 'It is 64.', pic: PIC.dovid }, { name: 'Eli', say: 'It is 37.', pic: PIC.eli }], right: 2,
      why: '6 tens take away 3 tens leaves 3 tens. The 7 stays: <b>37</b>. 64 takes away 3 ones. Avi added the tens.', pay: 'Eli took away tens!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['9 − 4 = 5. So 5 tens.', true]; PV.ask(sc, pad(90, 4), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['4 tens − 2 tens. Keep the 8.', true]; PV.ask(sc, pad(48, 2), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five fig orders: Pita eats bags of 10 */
  var ORD = [[64, 2, 'Order 1: 64 figs. Pita eats 2 bags.'], [91, 4, 'Order 2: 91 figs. Pita eats 4 bags.'], [37, 1, 'Order 3: 37 figs. Pita eats 1 bag.'], [78, 3, 'Order 4: 78 figs. Pita eats 3 bags.'], [85, 5, 'Order 5: 85 figs. Pita eats 5 bags!']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fig orders', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'How many figs are left?'); window.__big = { ask: true }; STAGE.item();
    var it = chart(o[0], o[1], o[2]); it.pay = eq(o[0], o[1]) + ' = ' + (o[0] - o[1] * 10) + ' figs left!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Order ' + (oi + 1), slip: eq(o[0], o[1]) + ' = ' + (o[0] - o[1] * 10) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '56 − 20 = 54'),
      opts: ['He took away 2 ones, not 2 tens.', 'Nothing. It is right.', 'He added 20.'], right: 0, n: 'ones not tens',
      why: '20 is 2 tens. 5 tens − 2 tens = 3 tens. The 6 stays: 36.', pay: 'Take away the tens!' }, 'learn', function () {
      PV.ask(sc, pad(56, 2, 'Fix it. How many are left?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var x = R(2, 8) * 10 + R(1, 9), a = R(6, 9), b = R(4, 9), y = R(2, 8) * 10 + R(1, 9);
    G4.mixed(sc, [
      { kind: 'hchart', mode: 'seq', max: 100, shown: [x], j: 10, need: 1, n: x + 10, line: 'Go one row down.', say: 'Tap 10 more than ' + x + '.', short: '10 more ' + x, why: 'One row down: the tens go up by 1. <b>' + (x + 10) + '</b>.' },
      { kind: 'pad', n: a + b, max: 2, say: 'Make a ten to add.', show: BG(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: a + ' + ' + (10 - a) + ' make 10. 10 + ' + (a + b - 10) + ' = <b>' + (a + b) + '</b>.' },
      { kind: 'sign', a: y, b: y + 10, n: '<', say: 'Tap the right sign.', short: y + ' ? ' + (y + 10), why: Math.floor(y / 10) + ' tens is less than ' + Math.floor(y / 10 + 1) + ' tens. <b>' + y + ' &lt; ' + (y + 10) + '</b>.' },
      I.p()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can take away <em>tens</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Pita\'s figs', home: 'Take away 30 from 75, and 20 from 48.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-takt', skill: 'I can take away tens.', builds: 'Level 1, Lesson 17: 10 more and 10 less', game: { game: 'yard', skill: 'MATH.OPS.L02.11' }, grower: { label: 'Figs', slots: 40 }, screens: S }); });
})();
