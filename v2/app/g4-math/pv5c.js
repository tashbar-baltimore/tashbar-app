/* v2/app/g4-math/pv5c.js: Grade 4 Math, compare and order numbers to 1,000,000 (MATH.PV.L05.04; Harcourt Grade 4: compare, order, round).
   I can compare and order big numbers. Builds on g4-math pv5a (reading big numbers) and pv5b (each place is 10 times the next); g2-math pv3 compared to 1,000.
   Story: the school's million-penny drive; each grade's jar count goes on the chart. Rules: more digits is bigger; same digits, compare from the left.
   Big moment: put the jars in order, three rounds. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-alg0501-today.webp', alt: 'A boy drops a coin into the next of a row of jars that each hold a little more', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var near = function (n, k) { var s = String(n).split(''), L = s.length, q = R(1, Math.min(k || 4, L - 1)); var d = +s[q], e = R(0, 9); while (e === d) e = R(0, 9); s[q] = String(e); return +s.join(''); };
  var six = function () { return R(100000, 999999); }, five = function () { return R(10000, 99999); };
  var I = {
    sign: function (p) { var a = p ? p[0] : PV.pick([six, five])(), b = p ? p[1] : (R(0, 5) ? near(a) : a); return { kind: 'sign', a: a, b: b, n: a > b ? '>' : a < b ? '<' : '=', say: 'Tap the right sign.', short: F(a) + ' ? ' + F(b) }; },
    len: function () { var a = R(90000, 99999), b = R(100000, 109999); if (R(0, 1)) { var t = a; a = b; b = t; } return { kind: 'sign', a: a, b: b, n: a > b ? '>' : '<', say: 'Tap the right sign.', short: F(a) + ' ? ' + F(b) }; },
    rank: function () { var a = six(), ns = [a]; while (ns.length < 4) { var x = near(a, 3); if (ns.indexOf(x) < 0) ns.push(x); } return { kind: 'rank', nums: ns, say: 'Tap from <em>smallest</em> to <em>biggest</em>.', short: 'order ' + ns.map(F).join(', '), why: 'Count the digits, then go left to right until a place differs. In order: <b>' + ns.slice().sort(function (x, y) { return x - y; }).map(F).join(' &lt; ') + '</b>.' }; },
    more: function () { var t = R(2, 8) * 100000 + R(0, 9) * 10000, cs = []; while (cs.length < 6) { var x = t + R(-60000, 60000); x = Math.max(100000, x); if (cs.indexOf(x) < 0 && x !== t) cs.push(x); }
      var find = cs.filter(function (x) { return x > t; }); if (!find.length || find.length === cs.length) return I.more();
      return { kind: 'findall', cards: cs.map(F), find: find.map(F), say: 'Tap every number more than ' + F(t) + '.', short: 'more than ' + F(t), why: 'Compare each one with ' + F(t) + ' from the left. More than it: <b>' + find.map(F).join(', ') + '</b>.' }; },
    most: function () { var a = six(), ns = [a]; while (ns.length < 3) { var x = near(a, 4); if (ns.indexOf(x) < 0) ns.push(x); } var mx = Math.max.apply(null, ns);
      return { kind: 'pick', say: 'Which jar has the most pennies?', opts: ns.map(F), right: ns.indexOf(mx), n: F(mx), short: 'most of ' + ns.map(F).join(', '), why: (function () { var o2 = ns.slice().sort(function (x, y) { return y - x; }); return PV.whyCmp(o2[0], o2[1]) + ' <b>' + F(mx) + '</b> is the most.'; })() }; }
  };
  var LEVELS = [
    { name: 'Level 1: which is more?', n: 4, gen: function (k) { return [I.len, function () { return I.sign(); }, I.most, function () { return I.sign(); }][k](); } },
    { name: 'Level 2: put them in order', n: 4, gen: function (k) { return [I.rank, function () { return I.sign(); }, I.more, I.rank][k](); } },
    { name: 'Level 3: close numbers', n: 4, gen: function (k) { return [function () { var a = six(); return I.sign([a, near(a, 5)]); }, I.more, I.rank, I.len][k](); } }
  ];
  var checkSet = function () { return [I.sign(), I.len(), I.rank(), I.most(), I.sign(), I.more()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The million-penny drive', run: function (sc) {
    PV.show(sc, STAGE.say('Who has <em>more</em>?') + '<img src="' + PIC.scene + '" alt="' + PIC.alt + '" style="display:block;max-width:100%;max-height:150px;margin:0 auto 6px;border-radius:12px">' +
      PV.pair([{ text: 'Our side: <b>98,450</b> pennies' }, { text: 'The other side: <b>102,300</b>' }], '98,450 has big digits. But who has more?', 'The question'));
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The million-penny drive', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which side has more pennies?', show: B('98,450 &nbsp; or &nbsp; 102,300'), opts: ['Ours: it starts with 9', '102,300: more digits', 'They are the same'], right: 1, n: '102,300',
      why: '102,300 has 6 digits. 98,450 has only 5. <b>102,300</b> is more.', pay: 'More digits, more pennies!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 645, b: 654, n: '<', say: 'Warm-up! Tap the right sign.', pay: '645 < 654!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7300, max: 7, say: 'Warm-up! What is 10 × 730?', show: B('10 × 730 = <span style="color:#e0452b">?</span>'), why: 'Every digit moves one place left: <b>7,300</b>.', pay: '7,300!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: count the digits', run: function (sc) {
    G4.worked(sc, 'First, <em>count the digits</em>.', B('99,999 &nbsp; &lt; &nbsp; 100,000'),
      ['99,999 has 5 digits.', '100,000 has 6 digits.', 'More digits means a bigger number.', 'So 100,000 is more, even with all those 9s.'], 'More digits: bigger.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: from the left', run: function (sc) {
    G4.worked(sc, 'Same digits? Compare <em>from the left</em>.', B('352,<span style="color:#e0452b">4</span>18 &nbsp; ? &nbsp; 352,<span style="color:#e0452b">1</span>89'),
      ['Line them up: both have 6 digits.', 'Hundred thousands: 3 and 3. Same. Go right.', 'Ten thousands, thousands: same. Go right.', 'Hundreds: 4 is more than 1. So 352,418 > 352,189.'], 'The first place that differs decides.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: put in order', run: function (sc) {
    G4.worked(sc, 'To order, find the <em>first different place</em>.', B('48,210 · 48,120 · 48,201'),
      ['All start with 48. Look at the hundreds.', '48,120 has 1 hundred: the smallest.', '48,210 and 48,201: look at the tens.', '48,120 < 48,201 < 48,210.'], 'Smallest to biggest: 48,120 < 48,201 < 48,210.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Go left to right until a digit differs.', false]; var it = I.sign([352481, 352418]); it.pay = '352,481 > 352,418!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the digits first.', true];
    PV.ask(sc, { kind: 'who', say: '89,999 or 102,000: which is more?', show: B('89,999 &nbsp; or &nbsp; 102,000'),
      opts: [{ name: 'Dovid', say: '89,999. It starts with an 8.', pic: PIC.dovid }, { name: 'Chaim', say: '102,000. It has more digits.', pic: PIC.chaim }, { name: 'Eli', say: '89,999. It has more 9s.', pic: PIC.eli }], right: 1,
      why: '102,000 has 6 digits; 89,999 has 5. <b>102,000</b> is more. Count the digits first, not the 9s.', pay: 'Chaim counted the digits!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the first place that differs.', true]; PV.ask(sc, I.rank(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Check each one against the target.', true]; PV.ask(sc, I.more(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var ROUNDS = [[[48215, 48512, 45821, 48152], 'Grades 1-4'], [[103456, 130456, 103465, 100346], 'Grades 5-8'], [[251003, 250013, 251030, 215030], 'The whole school, weeks 1-4'], [[700070, 700700, 707000, 770000], 'The teachers'], [[99999, 100001, 99990, 100010], 'The office']], ri = 0;
  S.push({ id: 'big', sec: 'build', label: 'Line up the jars', run: function bigRun(sc) {
    var o = ROUNDS[ri]; window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'rank', nums: o[0].slice(), say: o[1] + ': smallest to biggest.', pay: 'The jars are in order!', why: 'In order: <b>' + o[0].slice().sort(function (x, y) { return x - y; }).map(F).join(' &lt; ') + '</b>.' };
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } var s = o[0].slice().sort(function (x, y) { return x - y; }); PV.log.product.push({ who: o[1], slip: F(s[0]) + ' … ' + F(s[3]) }); ri++; if (ri < ROUNDS.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Line up the penny jars for the chart.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote 7,980 > 12,045.', show: G4.oopsShow(PIC.dovid, 'Dovid', '7,980 > 12,045 ?'),
      opts: ['12,045 has more digits.', '7 is more than 1, so yes.', 'They are equal.'], right: 0, n: 'more digits',
      why: 'He compared the first digits, but the numbers have different lengths. 12,045 is bigger.', pay: 'Count the digits first!' }, 'learn', function () {
      var it = I.sign([7980, 12045]); it.say = 'Fix it. Tap the right sign.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 52000, max: 7, say: 'What is 10 × 5,200?', show: B('10 × 5,200 = <span style="color:#e0452b">?</span>'), why: 'Every digit moves left: <b>52,000</b>.' },
      I.sign(),   /* P4 (M7): one question of today's skill, made fresh */
      { kind: 'col', op: '+', a: 4587, b: 3696, n: 8283, say: 'Add in columns.', why: '4,587 + 3,696 = <b>8,283</b>.' },
      { kind: 'chart', n: 300450, places: 6, say: 'Write the number.', show: '<div class="order" style="font-size:24px">three hundred thousand, four hundred fifty</div>', why: '300, comma, 450: <b>300,450</b>.' },
      { kind: 'pad', n: 9, say: 'What is 81 ÷ 9?', show: B('81 ÷ 9 = <span style="color:#e0452b">?</span>'), why: '9 × 9 = 81: <b>9</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Count the digits, then <em>from the left</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your penny chart', home: 'Look at two prices of cars or houses in an ad. Which is more? How do you know?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/core-math-alg0501-today.webp', 'A boy drops a coin into a row of jars'], ['/pics/g2m-coin-penny.webp', 'A real penny']], id: 'g4-pv5c', skill: 'I can compare and order big numbers.', builds: 'Reading big numbers, and how a digit grows one place left', grower: { label: 'Pennies counted', slots: 40 }, screens: S }); });
})();
