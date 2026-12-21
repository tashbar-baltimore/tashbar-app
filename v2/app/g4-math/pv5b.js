/* v2/app/g4-math/pv5b.js: Grade 4 Math, each place is worth 10 times the place to its right (MATH.PV.L05.03; 4.NBT.A.1, Harcourt Grade 4: place value to millions).
   I can tell how a digit's worth grows ten times with each place to the left. Builds on g4-math pv5a (places to a million) and g3-math times5 (times tens).
   Story: the new shul's building fund; a donor gives 10 times what each class raised. On the discs, 10 times moves every disc one place left.
   Big moment: three classes' gifts, made 10 times as much on the discs. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-pv0501-today.webp', alt: 'Two boys look up at a tall fundraising board shaped like a thermometer outside a shul being built', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var PL = PV.PLACES7;
  var red = function (s, ks, col) { return s.split('').map(function (c, i) { var j = ks.indexOf(i); return j >= 0 ? '<span style="color:' + col[j] + '">' + c + '</span>' : c; }).join(''); };
  var I = {
    t10: function (n) { n = n || PV.pick([R(12, 99), R(101, 999), R(1001, 9999)]); return { kind: 'pad', n: n * 10, max: 7, say: 'What is 10 × ' + F(n) + '?', show: B('10 × ' + F(n) + ' = <span style="color:#e0452b">?</span>'), short: '10 × ' + F(n),
      why: 'Every digit moves one place left. A 0 fills the ones: <b>' + F(n * 10) + '</b>.' }; },
    d10: function () { var n = PV.pick([R(12, 99), R(101, 999), R(1001, 9999)]) * 10; return { kind: 'pad', n: n / 10, max: 7, say: 'What is ' + F(n) + ' ÷ 10?', show: B(F(n) + ' ÷ 10 = <span style="color:#e0452b">?</span>'), short: F(n) + ' ÷ 10',
      why: 'Every digit moves one place right. The ones 0 drops off: <b>' + F(n / 10) + '</b>.' }; },
    times: function () { var d = R(2, 9), two = R(0, 1), k = R(1, two ? 3 : 4), a = d * Math.pow(10, k + (two ? 2 : 1)), b = d * Math.pow(10, k);
      return G4.shuf({ kind: 'pick', say: 'Top digit: how many times the bottom one?', show: B('the ' + d + ' in ' + F(a)) + '<p style="text-align:center;font-size:22px;margin:4px 0">and</p>' + B('the ' + d + ' in ' + F(b)), opts: [two ? '100 times' : '10 times', two ? '10 times' : '100 times', R(0, 1) ? '1,000 times' : '1 time'], right: 0, n: two ? '100 times' : '10 times', short: d + ' in ' + F(a) + ' vs ' + F(b),
        why: 'The ' + d + ' in ' + F(a) + ' is ' + (two ? 'two places' : 'one place') + ' left of the ' + d + ' in ' + F(b) + ': <b>' + (two ? '10 × 10 = 100 times' : '10 times') + '</b>.' }); },
    same: function () { for (;;) { var s = String(R(10000, 999999)).split(''), L = s.length, i = R(0, L - 3), two = R(0, 1), j = i + (two ? 2 : 1); s[j] = s[i]; if (s[i] === '0') continue;
        var n = +s.join(''), str = F(n), map = [], c = 0; for (var q = 0; q < str.length; q++) if (str[q] !== ',') map[c++] = q;
        return G4.shuf({ kind: 'pick', say: 'Red ' + s[i] + ' is how many times blue ' + s[i] + '?', show: B(red(str, [map[i], map[j]], ['#e0452b', '#2c6aad'])), opts: [two ? '100 times' : '10 times', two ? '10 times' : '100 times', R(0, 1) ? 'They are the same' : 'The same'], right: 0, n: two ? '100 times' : '10 times', short: 'the ' + s[i] + 's in ' + str,
          why: 'The red ' + s[i] + ' is ' + F(+s[i] * Math.pow(10, L - 1 - i)) + '. The blue one is ' + F(+s[j] * Math.pow(10, L - 1 - j)) + ': <b>' + (two ? '100 times' : '10 times') + '</b>.' }); } },
    discs: function (n) { n = n || R(102, 3999); var s = String(n); return { kind: 'discs', n: n * 10, places: 6, start: s.split('').map(Number), say: 'Make it 10 times as much.', short: '10 × ' + F(n), why: '10 times ' + F(n) + ': each disc moves one place left. <b>' + F(n * 10) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: 10 times on the discs', n: 4, gen: function (k) { return [function () { return I.discs(); }, function () { return I.t10(); }, function () { return I.discs(); }, I.times][k](); } },
    { name: 'Level 2: left is 10 times', n: 4, gen: function (k) { return [I.same, function () { return I.t10(); }, I.times, I.d10][k](); } },
    { name: 'Level 3: two places, 100 times', n: 4, gen: function (k) { return [I.same, I.d10, I.times, function () { return I.t10(R(1001, 9999)); }][k](); } }
  ];
  var checkSet = function () { return [I.t10(), I.same(), I.d10(), I.times(), I.t10(R(1001, 9999)), I.same()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The building fund', run: function (sc) {
    PV.show(sc, STAGE.say('The new shul needs a <em>building fund</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Our class raised $450.</p><p>A donor gives 10 times as much!</p><p>How much does he give?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The building fund', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '10 times $450. Which one?', show: '', opts: ['$460', '$4,500', '$45,000'], right: 1, n: '$4,500',
      why: '10 × 450: each digit moves one place left. <b>$4,500</b>.', pay: '$4,500 for the shul!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'chart', n: 206040, places: 6, say: 'Warm-up! Write the number.', show: '<div class="order" style="font-size:24px">two hundred six thousand, forty</div>', why: '206, comma, 040: <b>206,040</b>.', pay: '206,040!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 280, say: 'Warm-up! What is 7 × 40?', show: B('7 × 40 = <span style="color:#e0452b">?</span>'), why: '7 × 4 = 28. 28 tens = <b>280</b>.', pay: '280!' }, 'learn', PV.go);
  } });
  var dl = function (cls, n, lab) { var s = ''; for (var i = 0; i < n; i++) s += '<i class="disc ' + cls + '" style="display:inline-grid;margin:2px">' + lab + '</i>'; return s; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: 10 times', run: function (sc) {
    G4.worked(sc, '10 times: every disc moves <em>one place left</em>.', '<div style="text-align:center">' + dl('dk2', 3, '100') + ' × 10 → ' + dl('dk3', 3, '1,000') + '</div>',
      ['Start with 3 hundreds: 300.', 'Each 100 becomes a 1,000.', 'So 10 × 300 = 3 thousands: 3,000.', 'The 3 moved one place left.'], '10 × 300 = 3,000.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: same digit, new place', run: function (sc) {
    G4.worked(sc, 'Same digit, <em>different place</em>.', B(red('7,700', [0, 2], ['#e0452b', '#2c6aad'])),
      ['The red 7 is in the thousands: 7,000.', 'The blue 7 is in the hundreds: 700.', '7,000 is 10 times 700.', 'One place left = 10 times as much.'], 'One place left: 10 times.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: divide by 10', run: function (sc) {
    G4.worked(sc, 'Divide by 10: every digit moves <em>right</em>.', B('4,500 ÷ 10'),
      ['4 thousands become 4 hundreds.', '5 hundreds become 5 tens.', 'The ones 0 drops off.', '4,500 ÷ 10 = 450.'], '4,500 ÷ 10 = 450.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each 100 becomes a 1,000. Each 10 becomes a 100 ...', false]; var it = I.discs(243); it.pay = '2,430!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the places between them.', true];
    PV.ask(sc, { kind: 'who', say: 'Compare the two 5s. Who\'s right?', show: B('50,000 &nbsp; and &nbsp; 500'),
      opts: [{ name: 'Dovid', say: 'It is 10 times as much.', pic: PIC.dovid }, { name: 'Chaim', say: 'Three zeros more: 1,000 times.', pic: PIC.chaim }, { name: 'Eli', say: 'Two places left: 100 times.', pic: PIC.eli }], right: 2,
      why: '500 → 5,000 → 50,000: 10 times, then 10 times again. <b>100 times</b>. 50,000 has two more zeros than 500, not three.', pay: 'Eli counted two places!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Move each digit one place left.', true]; PV.ask(sc, I.t10(608), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Name the place of each one.', true]; PV.ask(sc, I.same(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var GIFT = [[362, 'Class 4A'], [1405, 'Class 4B'], [2780, 'Class 4C'], [4009, 'Class 4D'], [870, 'Class 4E']], gi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The donor\'s gift', run: function bigRun(sc) {
    var o = GIFT[gi]; window.__big = { ask: true }; STAGE.item();
    var it = I.discs(o[0]); it.say = o[1] + ': $' + F(o[0]) + '. Make 10 times as much.'; it.pay = 'The donor gives $' + F(o[0] * 10) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[1], slip: '$' + F(o[0] * 10) }); gi++; if (gi < GIFT.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'The donor gives 10 times what each class raised.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote 10 × 305 = 3,500.', show: G4.oopsShow(PIC.dovid, 'Dovid', '3,500 ?'),
      opts: ['The 0 must move too: 3,050.', 'He should just add 10 to it: 315.', 'It should be 30,500.'], right: 0, n: '3,050',
      why: 'The 3 goes to the thousands, the 0 to the hundreds, the 5 to the tens: 3,050.', pay: 'Every digit moves!' }, 'learn', function () {
      var it = I.t10(305); it.say = 'Fix it. What is 10 × 305?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'col', op: '-', a: 5243, b: 1786, n: 3457, say: 'Subtract in columns.', why: '5,243 − 1,786 = <b>3,457</b>.' },
      { kind: 'chart', n: 81009, places: 6, say: 'Write the number.', show: '<div class="order" style="font-size:24px">eighty-one thousand, nine</div>', why: '81, comma, 009: <b>81,009</b>.' },
      { kind: 'pad', n: 48, say: 'What is 6 × 8?', show: B('6 × 8 = <span style="color:#e0452b">?</span>'), why: '6 × 8 = <b>48</b>.' },
      { kind: 'pad', n: 7, say: 'What is 49 ÷ 7?', show: B('49 ÷ 7 = <span style="color:#e0452b">?</span>'), why: '7 × 7 = 49: <b>7</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'One place left: <em>10 times</em>!', pic: PIC.scene, alt: PIC.alt, title: 'The donor\'s gifts', home: 'Take a price, like $25. What is 10 times as much? 100 times?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/core-math-pv0501-today.webp', 'A fundraising board outside a shul being built']], id: 'g4-pv5b', skill: 'I can tell how much bigger a digit gets one place left.', builds: 'Numbers to a million, and times tens', grower: { label: 'Bricks for the shul', slots: 40 }, screens: S }); });
})();
