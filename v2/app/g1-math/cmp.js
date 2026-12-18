/* v2/app/g1-math/cmp.js: Level 1 Math, Lesson 16: compare two-digit numbers with >, < and = (MATH.PV.L02.02; the Grade 2 practice-book order: "compare (>, <, =)" right after tens and ones).
   I can compare two numbers. Builds on Lesson 10 (what a digit is worth).
   Story: Shmuli and Dov pack rugelach in boxes of 10; who has more? Ten rods and ones (sign with pics) are the model; then the sign alone; then putting numbers in order (rank).
   The mistake taught head-on: look at the tens first, not the bigger ones digit. Big moment: five boxes to compare. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-hop-p5.webp', alt: 'Shmuli and his friend Dov open a box of rugelach while Abba searches his pockets behind them',
    cover: '/pics/g1-hop-p1.webp', coverAlt: 'Shmuli sits on a flour sack in the bakery, hugging Hop the bunny and smiling',
    end: '/pics/g1-hop-p8.webp', endAlt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var G = function (a, b) { return a > b ? '&gt;' : a < b ? '&lt;' : '='; };
  var why = function (a, b) { var ta = Math.floor(a / 10), tb = Math.floor(b / 10);
    if (ta !== tb) return 'Look at the tens first: ' + ta + ' tens and ' + tb + ' tens. <b>' + a + ' ' + G(a, b) + ' ' + b + '</b>.';
    if (a !== b) return 'The tens are the same. Look at the ones: ' + a % 10 + ' and ' + b % 10 + '. <b>' + a + ' ' + G(a, b) + ' ' + b + '</b>.';
    return 'Same tens, same ones. <b>' + a + ' = ' + b + '</b>.'; };
  /* two numbers 10-99: tens differ (and the smaller-tens one often has the bigger ones digit), tens the same, or now and then equal */
  var pair = function (kind) { var a, b, t;
    if (kind === 'same') { t = R(1, 9); a = t * 10 + R(0, 9); do { b = t * 10 + R(0, 9); } while (b === a); return [a, b]; }
    if (kind === 'eq') { a = R(10, 99); return [a, a]; }
    do { a = R(1, 8) * 10 + R(5, 9); b = (Math.floor(a / 10) + R(1, 9 - Math.floor(a / 10))) * 10 + R(0, 4); } while (b > 99);
    return R(0, 1) ? [a, b] : [b, a]; };
  var sign = function (p, pics, say) { return { kind: 'sign', a: p[0], b: p[1], n: p[0] > p[1] ? '>' : p[0] < p[1] ? '<' : '=', pics: pics, say: say || 'Tap the right sign.', short: p[0] + ' ? ' + p[1], why: why(p[0], p[1]) }; };
  /* which is the biggest? a number, its digits switched, and one with the same tens */
  var most = function () { var t = R(2, 8), o = R(1, 9); while (o === t) o = R(1, 9); var a = t * 10 + o, s = o * 10 + t, c = Math.max(t, o) * 10 + (Math.min(t, o) === 0 ? 1 : 0);
    var nums = [a, s, c].filter(function (v, i, ar) { return ar.indexOf(v) === i; }); while (nums.length < 3) { var x = R(10, 99); if (nums.indexOf(x) < 0) nums.push(x); }
    var big = Math.max.apply(null, nums);
    return G4.shuf({ kind: 'pick', say: 'Which number is the biggest?', opts: nums.map(String), right: nums.indexOf(big), n: String(big), short: 'biggest of ' + nums.join(', '),
      why: 'Look at the tens first. <b>' + big + '</b> has the most tens' + (nums.filter(function (v) { return Math.floor(v / 10) === Math.floor(big / 10); }).length > 1 ? ', then the most ones' : '') + '.' }); };
  var rank = function () { var nums = []; while (nums.length < 4) { var x = R(10, 99); if (nums.indexOf(x) < 0) nums.push(x); }
    var srt = nums.slice().sort(function (x, y) { return x - y; });
    return { kind: 'rank', nums: nums, say: 'Tap from <em>smallest</em> to <em>biggest</em>.', short: 'order ' + nums.join(', '), why: 'Tens first, then ones. In order: <b>' + srt.join(' &lt; ') + '</b>.' }; };
  var I = {
    sP: function () { return sign(pair(), true); }, sPs: function () { return sign(pair('same'), true); },
    sN: function () { return sign(pair()); }, sNs: function () { return sign(pair('same')); }, sEq: function () { return sign(pair('eq')); },
    most: most, rank: rank
  };
  var LEVELS = [
    { name: 'Level 1: tens first', n: 4, gen: function (k) { return [I.sP, I.most, I.sP, I.sPs][k](); } },
    { name: 'Level 2: the signs', n: 4, gen: function (k) { return [I.sN, I.sNs, I.most, I.sEq][k](); } },
    { name: 'Level 3: in order', n: 4, gen: function (k) { return [I.rank, I.sN, I.sNs, I.rank][k](); } }
  ];
  var checkSet = function () { return [I.most(), I.sN(), I.rank(), I.sNs(), I.sP(), I.sN()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Who has more?', run: function (sc) {
    PV.show(sc, STAGE.say('Who has <em>more</em> rugelach?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli packed 29 rugelach.</p><p>Dov packed 32.</p><p>9 is big. But who has more?</p></div></div>' + '<div class="hpoint"><span>The point</span>Look at the tens first. More tens means more.</div>');
    PV.next('Let\'s compare');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Who has more?', run: function (sc) {
    var it = sign([29, 32], true, 'Shmuli 29, Dov 32. Tap the sign.'); it.pay = '29 < 32. Dov has more!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'tno', t: 4, o: 7, n: 47, say: 'Warm-up! Fill in the tens and ones.', show: BG('47'), short: 'tens ones 47', why: '47 is <b>4 tens 7 ones</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 60, max: 2, say: 'Warm-up! What is the 6 in 63 worth?', show: BG('<u>6</u>3'), short: '6 in 63', why: 'The 6 is in the tens place: <b>60</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: tens first', run: function (sc) {
    G4.worked(sc, 'Compare <em>29</em> and <em>32</em>.', [BG('29 ? 32'), BG('2 tens, 3 tens'), BG('29 &lt; 32')],
      ['Look at the tens first.', '29 has 2 tens. 32 has 3 tens.', '3 tens is more. 32 is bigger.'], 'Tens first. More tens means more.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: then the ones', run: function (sc) {
    G4.worked(sc, 'Compare <em>45</em> and <em>48</em>.', [BG('45 ? 48'), BG('4 tens, 4 tens'), BG('45 &lt; 48')],
      ['Look at the tens first.', 'Same tens. Now look at the ones.', '5 ones and 8 ones. 48 is bigger.'], 'Same tens? Then the ones tell.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the signs', run: function (sc) {
    G4.worked(sc, 'The <em>signs</em> &gt; &lt; =', [BG('52 &gt; 25'), BG('25 &lt; 52'), BG('52 = 52')],
      ['The open side faces the bigger number.', 'The point faces the smaller number.', 'Same number? Use =.'], 'Open side to the bigger number.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tens first: 6 tens and 5 tens.', false];
    var it = sign([61, 58], true); it.pay = '61 > 58!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Look at the tens.', true];
    PV.ask(sc, { kind: 'who', say: 'Which is bigger, 39 or 41? Who\'s right?', show: BG('39 ? 41'),
      opts: [{ name: 'Dovid', say: '41. It has 4 tens.', pic: PIC.dovid }, { name: 'Eli', say: '39. 9 is big.', pic: PIC.eli }, { name: 'Avi', say: 'The same. Both have 2 digits.', pic: PIC.avi }], right: 0,
      why: '4 tens is more than 3 tens. <b>41 &gt; 39</b>. Eli looked at the ones first. Same digits count is not the same number.', pay: 'Dovid looked at the tens!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same tens. Look at the ones.', true]; PV.ask(sc, sign([73, 76]), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the fewest tens first.', true];
    PV.ask(sc, { kind: 'rank', nums: [52, 25, 50, 32], say: 'Tap from <em>smallest</em> to <em>biggest</em>.', short: 'order 52, 25, 50, 32', why: 'Tens first, then ones. In order: <b>25 &lt; 32 &lt; 50 &lt; 52</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five rugelach boxes: Shmuli's number and Dov's number */
  var ORD = [[34, 43], [57, 52], [80, 68], [46, 46], [19, 91]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Rugelach boxes', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five boxes. Who packed more?'); window.__big = { ask: true }; STAGE.item();
    var it = sign(o, true, 'Box ' + (oi + 1) + ': Shmuli ' + o[0] + ', Dov ' + o[1] + '.'); it.pay = o[0] + ' ' + G(o[0], o[1]) + ' ' + o[1] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Box ' + (oi + 1), slip: o[0] + ' ' + (o[0] > o[1] ? '>' : o[0] < o[1] ? '<' : '=') + ' ' + o[1] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote this. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '28 &gt; 31 ?'),
      opts: ['He looked at the ones first.', 'Nothing. It is right.', 'He needed =.'], right: 0, n: 'ones first',
      why: '3 tens is more than 2 tens. So 28 &lt; 31.', pay: 'Tens first!' }, 'learn', function () {
      PV.ask(sc, sign([28, 31], true, 'Fix it. Tap the right sign.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(5, 9), b = R(2, 18 - a), h = R(1, 12), x = R(1, 9), y = 10 - x, z = R(1, 8);
    G4.mixed(sc, [
      { kind: 'pad', n: 10 + z, max: 2, say: 'Find a ten first.', show: BG(x + ' + ' + z + ' + ' + y + ' = ?'), short: x + ' + ' + z + ' + ' + y, why: x + ' + ' + y + ' make 10. 10 + ' + z + ' = <b>' + (10 + z) + '</b>.' },
      { kind: 'pad', n: b, max: 2, say: 'What is the missing number?', show: BG(a + ' + ? = ' + (a + b)), short: a + ' + ? = ' + (a + b), why: a + ' and <b>' + b + '</b> more make ' + (a + b) + '.' },
      { kind: 'tread', h: h, m: 0, n: PV.tstr(h, 0), mins: [0, 30], say: 'What time is it?', short: 'read ' + PV.tstr(h, 0), why: 'The long hand is on 12. The short hand is on ' + h + ': <b>' + PV.tstr(h, 0) + '</b>.' },
      I.sN()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>compare</em> numbers!', pic: PIC.end, alt: PIC.endAlt, title: 'Rugelach boxes', home: 'Compare 47 and 74, and 56 and 59.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-cmp', skill: 'I can compare two numbers.', builds: 'Level 1, Lesson 10: what a digit is worth', game: { game: 'yard', skill: 'MATH.PV.L02.02' }, grower: { label: 'Rugelach', slots: 40 }, screens: S }); });
})();
