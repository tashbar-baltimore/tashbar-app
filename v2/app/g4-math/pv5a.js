/* v2/app/g4-math/pv5a.js: Grade 4 Math, read and write numbers to 1,000,000 (MATH.PV.L05.01; Harcourt Grade 4 order: place value to millions).
   I can read and write numbers to a million. Builds on g3-math pv10k (thousands, discs, a 0 holds a place).
   Story: the siyum in the stadium. New: ten thousands and hundred thousands; the comma splits the number into groups of three (read the left group, say "thousand").
   Big moment: count three sections of the crowd from their tickets on the discs. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-pv0502-today.webp', alt: 'Two boys look out from a balcony at a huge crowd filling a stadium for a siyum', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var PL = PV.PLACES7.slice(1);
  var num = function (k, z) { k = k || R(5, 6); var s = String(R(1, 9)); for (var i = 1; i < k; i++) s += R(0, 9); if (z) { var a = s.split(''); a[R(1, k - 1)] = '0'; a[R(1, k - 1)] = '0'; s = a.join(''); } return +s; };
  var parts = function (n) { var s = String(n); return s.split('').map(function (d, i) { return +d * Math.pow(10, s.length - 1 - i); }).filter(function (x) { return x; }); };
  var I = {
    discs: function (n) { n = n || num(R(5, 6), R(0, 1)); var s = String(n); return { kind: 'discs', n: n, places: 6, say: 'Make ' + F(n) + ' with discs.', short: 'make ' + F(n), why: F(n) + ' is <b>' + s.split('').map(function (d, i) { return d + ' ' + PL[6 - s.length + i]; }).filter(function (x) { return x[0] !== '0'; }).join(', ') + '</b>.' }; },
    words: function (n) { n = n || num(6, 1); return { kind: 'chart', n: n, places: 6, say: 'Write the number.', show: '<div class="order" style="font-size:24px">' + PV.wordsL(n) + '</div>', short: PV.wordsL(n), why: PV.wordsL(n) + ' = <b>' + F(n) + '</b>. Zeros hold the empty places.' }; },
    stretch: function () { var n = num(R(5, 6), R(0, 1)), p = parts(n); return { kind: 'pad', n: n, max: 7, say: 'Put it together. What number?', show: B(p.map(F).join(' + ')), short: p.map(F).join(' + '), why: p.map(F).join(' + ') + ' = <b>' + F(n) + '</b>.' }; },
    worth: function () { var n = num(6), s = String(n), k = R(0, 3); while (s[k] === '0') k = (k + 1) % 4; var w = +s[k] * Math.pow(10, 5 - k);
      return { kind: 'digits', num: n, right: k, n: F(w), say: 'Tap the digit worth ' + F(w) + '.', short: 'worth ' + F(w) + ' in ' + F(n), why: 'In ' + F(n) + ', the ' + s[k] + ' is in the ' + PL[k] + ': <b>' + F(w) + '</b>.' }; },
    read: function () { var n = num(6, 1), th = Math.floor(n / 1000), r = n % 1000, sw = PV.wordsL;
      var drop = +(String(th).replace(/0/g, '') + String(r).padStart(3, '0')), sh = th * 100 + r % 100, o = [sw(n)];
      [sw(n + 100000 > 999999 ? n - 100000 : n + 100000), sw(Math.floor(n / 10000) % 10 === 9 ? n - 10000 : n + 10000), sw(drop), sw(sh)].forEach(function (w) { if (o.length < 3 && o.indexOf(w) < 0) o.push(w); });
      var rt = 0;
      return G4.shuf({ kind: 'pick', say: 'Which words match this number?', show: B(F(n)), opts: o, right: rt, n: sw(n), short: 'read ' + F(n), why: F(n) + ': read ' + F(th) + ', say "thousand", then read ' + r + '. <b>' + sw(n) + '</b>.' }); },
    more: function () { var n = num(6), k = R(0, 1), d = [10000, 100000][k]; while (Math.floor(n / d) % 10 === 9) n -= d; return { kind: 'pad', n: n + d, max: 7, say: 'What is ' + F(d) + ' more?', show: B(F(n) + ' + ' + F(d)), short: F(n) + ' + ' + F(d), why: 'Only the ' + PL[k ? 0 : 1] + ' digit goes up by 1: <b>' + F(n + d) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: build it', n: 4, gen: function (k) { return [function () { return I.discs(); }, I.worth, function () { return I.discs(); }, I.stretch][k](); } },
    { name: 'Level 2: read and write it', n: 4, gen: function (k) { return [function () { return I.words(); }, I.read, I.stretch, function () { return I.words(); }][k](); } },
    { name: 'Level 3: zeros and jumps', n: 4, gen: function (k) { return [I.more, function () { return I.words(); }, I.read, I.more][k](); } }
  ];
  var checkSet = function () { return [I.words(), I.worth(), I.stretch(), I.read(), I.more(), I.words()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The siyum', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>siyum</em> fills the whole stadium!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Ninety thousand people came.</p><p>How do we write that?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The siyum', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which one is ninety thousand?', show: '', opts: ['9,000', '90,000', '900,000'], right: 1, n: '90,000',
      why: 'Ninety thousand is 90 thousands: <b>90,000</b>.', pay: 'Ninety thousand!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'chart', n: 5081, places: 4, say: 'Warm-up! Write the number.', show: '<div class="order" style="font-size:24px">five thousand eighty-one</div>', why: '5 thousands, 0 hundreds, 8 tens, 1 one: <b>5,081</b>.', pay: '5,081!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'digits', num: 7346, right: 1, n: 300, say: 'Warm-up! Tap the digit worth 300.', why: 'The 3 is in the hundreds: <b>300</b>.', pay: '300!' }, 'learn', PV.go);
  } });
  var dl = function (cls, n, lab) { var s = ''; for (var i = 0; i < n; i++) s += '<i class="disc ' + cls + '" style="display:inline-grid;margin:2px">' + lab + '</i>'; return s; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two new places', run: function (sc) {
    G4.worked(sc, 'Two new places: <em>ten thousands</em>, <em>hundred thousands</em>.', '<div style="text-align:center">' + dl('dk3', 10, '1,000') + ' → ' + dl('dk4', 1, '10,000') + '</div>',
      ['10 thousands make 1 ten thousand: 10,000.', '10 ten thousands make 100,000.', 'Each place is a new group of 10.', '10 hundred thousands make 1,000,000: a million!'], '1,000 → 10,000 → 100,000 → 1,000,000.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: read in groups', run: function (sc) {
    G4.worked(sc, 'The comma splits it into <em>groups of three</em>.', B('352<span style="color:#e0452b">,</span>416'),
      ['Read the left group: three hundred fifty-two.', 'At the comma, say "thousand".', 'Then read the right group: four hundred sixteen.', 'Three hundred fifty-two thousand, four hundred sixteen.'], '352,416: read, say "thousand", read.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: write it', run: function (sc) {
    G4.worked(sc, 'Write it: <em>three digits</em> in each group.', '<div class="order" style="font-size:24px;text-align:center">two hundred six thousand, forty</div>',
      ['Before "thousand": 206.', 'After "thousand": forty, so 040.', 'Every group after the comma has 3 digits.', '206,040.'], 'Two hundred six thousand, forty = 206,040.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['3 ten thousands, 4 thousands, 2 hundreds, 5 ones.', false]; var it = I.discs(34205); it.pay = '34,205!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Read the group left of the comma.', true];
    /* the number words are long: smaller words on these cards so they fit a phone (the stage's who cards are sized for short answers) */
    if (!document.getElementById('pv5a-who')) { var st = document.createElement('style'); st.id = 'pv5a-who'; st.textContent = '.cards.who .card b{font-size:clamp(17px,4.4vw,30px);line-height:1.2;overflow-wrap:break-word}'; document.head.appendChild(st); }
    PV.ask(sc, { kind: 'who', say: 'How do we read 305,060? Who\'s right?', show: B('305,060'),
      opts: [{ name: 'Dovid', say: 'Three hundred five thousand, sixty', pic: PIC.dovid }, { name: 'Chaim', say: 'Thirty-five thousand sixty', pic: PIC.chaim }, { name: 'Eli', say: 'Three hundred five thousand, six hundred', pic: PIC.eli }], right: 0,
      why: 'The left group is 305: <b>three hundred five thousand</b>, then sixty. The 6 is in the tens: sixty, not six hundred.', pay: 'Dovid read the whole group!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['After the comma: always 3 digits.', true]; PV.ask(sc, I.words(470008), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Name each place from the right: ones, tens, hundreds ...', true]; PV.ask(sc, I.worth(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var SEC = [[42315, 'Section A', [3, 12, 3, 1, 5]], [126090, 'Section B', [1, 1, 16, 0, 9, 0]], [21803, 'Section C', [1, 11, 8, 0, 3]], [30510, 'Section D', [2, 10, 4, 11, 0]], [200007, 'Section E', [1, 9, 9, 9, 9, 17]]], si = 0;
  S.push({ id: 'big', sec: 'build', label: 'Count the crowd', run: function bigRun(sc) {
    var o = SEC[si]; window.__big = { ask: true }; STAGE.item();
    var it = I.discs(o[0]); it.start = o[2]; it.why = 'Trade 10 for 1 to the left. Then it is <b>' + F(o[0]) + '</b>.'; it.say = o[1] + ': make the ushers\' count.'; it.show = '<div class="order" style="font-size:24px">' + PV.wordsL(o[0]) + '</div>'; it.pay = F(o[0]) + ' in ' + o[1] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[1], slip: F(o[0]) }); si++; if (si < SEC.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'The ushers piled up too many discs. Trade, then check.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote forty thousand, six as 406.', show: G4.oopsShow(PIC.dovid, 'Dovid', '406 ?'),
      opts: ['Needs 3 digits after the comma.', 'It should be 4,006.', 'It should be 400,006.'], right: 0, n: '40,006',
      why: 'Forty thousand is 40, then the comma, then 006: 40,006.', pay: 'Three digits after the comma!' }, 'learn', function () {
      var it = I.words(40006); it.say = 'Fix it. Write forty thousand, six.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'col', op: '+', a: 3468, b: 2753, n: 6221, say: 'Add in columns.', why: '3,468 + 2,753 = <b>6,221</b>.' },
      I.worth(),   /* P4 (M7): one question of today's skill, made fresh */
      { kind: 'pad', n: 63, say: 'What is 9 × 7?', show: B('9 × 7 = <span style="color:#e0452b">?</span>'), why: '9 × 7 = <b>63</b>.' },
      { kind: 'pad', n: 3500, say: 'Round 3,462 to the nearest hundred.', show: B('3,462'), why: '3,462 is between 3,400 and 3,500. 62 is past halfway: <b>3,500</b>.' },
      { kind: 'pad', n: 8, say: 'What is 64 ÷ 8?', show: B('64 ÷ 8 = <span style="color:#e0452b">?</span>'), why: '8 × 8 = 64: <b>8</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can read big <em>numbers</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your crowd count', home: 'Find a number over 10,000 in a newspaper or on a sign. Read it aloud.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/core-math-pv0502-today.webp', 'A huge crowd fills a stadium for a siyum']], id: 'g4-pv5a', skill: 'I can read and write numbers to a million.', builds: 'Numbers to 10,000', grower: { label: 'Seats filled', slots: 40 }, screens: S }); });
})();
