/* v2/app/g4-math/sub5.js: Grade 4 Math, subtract big numbers in columns, across zeros (MATH.OPS.L05.06; 4.NBT.B.4, Harcourt Grade 4: subtract across zeros).
   I can subtract big numbers, even across zeros. Builds on g3-math col3 (subtract with trades) and g4-math add5 (big numbers in columns).
   Story: the new shul's building fund: how much more to reach the goal? Across zeros: go left to the first digit that is not 0; it gives 1, each 0 becomes 9, the place you need gets 10.
   Big moment: three weeks on the fund board: how much is still needed. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-pv0501-today.webp', alt: 'Two boys look up at a tall fundraising board shaped like a thermometer outside a shul being built', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var zeroTop = function () { for (;;) { var k = R(5, 6), s = String(R(1, 9)); for (var i = 1; i < k; i++) s += (i < k - 1 && R(0, 2)) ? '0' : String(R(0, 9)); var a = +s; if ((s.match(/0/g) || []).length < 2 || s[k - 2] !== '0' || a % 10 === 9) continue;
      var b = R(Math.floor(a / 10), a - 1); if (b % 10 > a % 10) return [a, b]; } };
  /* ON THE FUND BOARD (G4-FIX 2026-12-22, check S1): every subtraction is worked on the shul's fund board in the scene (the col kind with
     it.on), trades and all; a first-try right answer stacks one more brick for the shul by the pallet. */
  var BOARD = [70.5, 22, 96.5, 60];
  var plain = function () { for (;;) { var a = R(20000, 999999), b = R(10000, a - 1000); var t = 0, x = a, y = b; while (y) { if (x % 10 < y % 10) t++; x = Math.floor(x / 10); y = Math.floor(y / 10); } if (t >= 2) return [a, b]; } };
  var I = {
    sub: function (p) { p = p || plain(); return { kind: 'col', act: true, on: BOARD, op: '-', a: p[0], b: p[1], n: p[0] - p[1], say: 'Subtract in columns.', short: F(p[0]) + ' − ' + F(p[1]), why: F(p[0]) + ' − ' + F(p[1]) + ' = <b>' + F(p[0] - p[1]) + '</b>.' }; },
    zero: function () { return I.sub(zeroTop()); },
    round: function () { var g = R(1, 9) * 100000, b = R(10000, g - 1000); if (g > 900000) g = 900000; return I.sub([g, b]); },
    back: function () { var p = zeroTop(), d = p[0] - p[1], off = R(0, 2) === 0 ? 0 : PV.pick([1000, 100, 10]) * (R(0, 1) && d > 2000 ? -1 : 1), g = d + off, sum = g + p[1];
      return { kind: 'pick', say: 'Add back to check. Is it right?', show: B(F(p[0]) + ' − ' + F(p[1]) + ' = ' + F(g)), keep: true, opts: ['Yes, it adds back.', 'No, the answer is too big.', 'No, the answer is too small.'], right: !off ? 0 : (off > 0 ? 1 : 2), n: !off ? 'yes' : (off > 0 ? 'too big' : 'too small'), short: 'check ' + F(p[0]) + ' − ' + F(p[1]),
        why: F(g) + ' + ' + F(p[1]) + ' = ' + F(sum) + '. ' + (off ? 'That is ' + (off > 0 ? 'more' : 'less') + ' than ' + F(p[0]) + ', so the answer is <b>too ' + (off > 0 ? 'big' : 'small') + '</b>. It is ' + F(d) + '.' : 'That is the top number, so <b>it is right</b>.') }; },
    nines: function () { var z = PV.pick(['3,005', '60,004', '50,000', '700,002']), n = +z.replace(/,/g, ''), s = String(n), j = s.length - 2; var o = s.split(''); o[0] = String(+o[0] - 1); for (var i = 1; i < s.length - 1; i++) o[i] = '9'; o[s.length - 1] = String(+s[s.length - 1] + 10);
      var right = o.slice(0, -1).join('') + '|' + o[s.length - 1], w1 = s.slice(0, -1) + '|' + (+s[s.length - 1] + 10), w2 = String(+s[0] - 1) + s.slice(1, -1) + '|' + (+s[s.length - 1] + 10);
      var fmt = function (t) { var q = t.split('|'); return q[0].split('').concat([q[1]]).join(' · '); };
      return G4.shuf({ kind: 'pick', say: 'Trade for the ones. What does the top become?', show: B(z), opts: [fmt(right), fmt(w2), fmt(w1)], right: 0, n: fmt(right), short: 'trade across zeros in ' + z,
        why: 'Go left to the ' + s[0] + ': it becomes ' + (+s[0] - 1) + '. Each 0 becomes 9. The ones get 10 more: <b>' + fmt(right) + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: trade across zeros', n: 4, gen: function (k) { return [I.nines, I.zero, I.nines, I.zero][k](); } },
    { name: 'Level 2: big numbers', n: 4, gen: function (k) { return [function () { return I.sub(); }, I.zero, I.back, I.round][k](); } },
    { name: 'Level 3: pick your way', n: 4, gen: function (k) { return [I.round, I.back, I.zero, function () { return I.sub(); }][k](); } }
  ];
  var checkSet = function () { return [I.zero(), I.sub(), I.nines(), I.round(), I.back(), I.zero()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The building fund', run: function (sc) {
    PV.show(sc, STAGE.say('The fund board says <em>how far to go</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Goal: $100,000.</p><p>Raised so far: $63,482.</p><p>How much more is needed?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The building fund', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Add or take away to find it?', show: B('$100,000 goal · $63,482 raised'), opts: ['Take away: goal − raised', 'Add them up: goal + raised', 'Add on: raised + 1,000 more'], right: 0, n: 'take away',
      why: 'How much more = the goal take away what we have: <b>100,000 − 63,482</b>.', pay: 'Take away!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'col', on: BOARD, op: '-', a: 6421, b: 2753, n: 3668, say: 'Warm-up! Subtract in columns.', why: '6,421 − 2,753 = <b>3,668</b>.', pay: '3,668!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'col', on: BOARD, op: '+', a: 36518, b: 63482, n: 100000, say: 'Warm-up! Add in columns.', why: '36,518 + 63,482 = <b>100,000</b>.', pay: '100,000!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: across zeros', run: function (sc) {
    G4.worked(sc, 'No tens? Go left past the <em>zeros</em>.', B('4 0 , 0 0 5 &nbsp;→&nbsp; <span style="color:#d0533c">3 9 , 9 9 15</span>'),
      ['40,005 − 12,368: the ones need a trade.', 'Tens, hundreds, thousands: all 0. Go left to the 4.', 'The 4 becomes 3. Each 0 becomes 9.', 'The ones get 10: 5 becomes 15.'], 'The top becomes 3 9 9 9 15.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: then subtract', run: function (sc) {
    G4.worked(sc, 'Now subtract <em>place by place</em>.', B('40,005 − 12,368'),
      ['Ones: 15 − 8 = 7.', 'Tens: 9 − 6 = 3. Hundreds: 9 − 3 = 6.', 'Thousands: 9 − 2 = 7. Ten thousands: 3 − 1 = 2.', 'The answer is 27,637.'], '40,005 − 12,368 = 27,637.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: add back', run: function (sc) {
    G4.worked(sc, 'Check by <em>adding back</em>.', B('27,637 + 12,368'),
      ['Add the answer and the number taken away.', '27,637 + 12,368 = 40,005.', 'We got the top number back.', 'So 27,637 is right.'], 'Adding back checks it.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Ones: 2 is less than 6. Tap Trade. It goes left past the zeros.', false]; var it = I.sub([50002, 18456]); it.pay = '31,546!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['What happens to each 0?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 3,000 − 1? Who\'s right?', show: B('3,000 − 1'),
      opts: [{ name: 'Dovid', say: '2,000. The 3 becomes a 2.', pic: PIC.dovid }, { name: 'Chaim', say: '2,099. Two 0s become 9.', pic: PIC.chaim }, { name: 'Eli', say: '2,999. Each 0 becomes 9.', pic: PIC.eli }], right: 2,
      why: 'Trade across the zeros: 2 9 9 10. Then 10 − 1 = 9: <b>2,999</b>. Every 0 becomes 9, not only two.', pay: 'Eli turned the zeros into 9s!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the first digit that is not 0.', true]; PV.ask(sc, I.nines(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Answer + the number taken away.', true]; PV.ask(sc, I.back(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var WK = [[100000, 63482, 'Week 1'], [100000, 78095, 'Week 2'], [100000, 90407, 'Week 3'], [100000, 99052, 'Week 4'], [100000, 30006, 'Week 5']], wi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The fund board', run: function bigRun(sc) {
    var o = WK[wi]; window.__big = { ask: true }; STAGE.item();
    var it = I.sub([o[0], o[1]]); it.say = o[2] + ': raised $' + F(o[1]) + '. How much more?'; it.pay = '$' + F(o[0] - o[1]) + ' to go!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: '$' + F(o[0] - o[1]) + ' to go' }); wi++; if (wi < WK.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'The goal is $100,000. Find what is still needed.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote 6,004 − 2,357 = 4,353.', show: G4.oopsShow(PIC.dovid, 'Dovid', '4,353 ?'),
      opts: ['He took the small digit from the big one.', 'He should have added the numbers instead.', 'He lined up the left edges, not the right.'], right: 0, n: 'small from big',
      why: 'You cannot take 7 from 4. It needs a trade across the zeros: 5 9 9 14. The answer is 3,647.', pay: 'Trade across the zeros!' }, 'learn', function () {
      var it = I.sub([6004, 2357]); it.say = 'Fix it. Subtract in columns.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'col', op: '+', a: 47586, b: 36749, n: 84335, say: 'Add in columns.', why: '47,586 + 36,749 = <b>84,335</b>.' },
      { kind: 'pad', n: 70000, max: 7, say: 'Round to the nearest thousand.', show: B('69,712'), why: 'The hundreds digit is 7: round up. 69 thousands become 70: <b>70,000</b>.' },
      { kind: 'rank', nums: [305050, 350005, 305500, 300555], say: 'Tap from <em>smallest</em> to <em>biggest</em>.', why: 'In order: <b>300,555 &lt; 305,050 &lt; 305,500 &lt; 350,005</b>.' },
      { kind: 'pad', n: 8, say: 'What is 56 ÷ 7?', show: B('56 ÷ 7 = <span style="color:#e0452b">?</span>'), why: '7 × 8 = 56: <b>8</b>.' },
      I.zero()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Zeros become <em>nines</em>!', pic: PIC.scene, alt: PIC.alt, title: 'The fund board', home: 'A sefer costs $100. You have $37. How much more do you need?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/m2-cut-brick.webp'], size: 4, n: 12, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return [50 + (i % 6) * 3.6, i < 6 ? 95 : 89, 0]; }) } },   /* bricks for the shul stack up by the pallet (the grower is 'Bricks for the shul') */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-sub5', skill: 'I can subtract big numbers, even across zeros.', builds: 'Taking away in columns, and adding big numbers', grower: { label: 'Bricks for the shul', slots: 40 }, screens: S }); });
})();
