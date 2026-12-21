/* v2/app/g4-math/pv5b.js: Grade 4 Math, each place is worth 10 times the place to its right (MATH.PV.L05.03; 4.NBT.A.1, Harcourt Grade 4: place value to millions).
   I can tell how much bigger a digit gets one place left. Builds on g4-math pv5a (places to a million) and g3-math times5 (times tens).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-45-PV 2026-12-21): the lesson teaches and checks; its game does the practice.
   The world (fund5.js): the new shul's building fund board. A class gives; a donor gives 10 times as much. On the board, 10 times
   moves every disc one place left: a 100 disc becomes a 1,000 disc. He moves the discs himself, place by place (F5.move).
   One move, two ways, each a Watch me then a Together:
     10 times: every disc goes one place left; the ones place is left empty, so it gets a 0 (10 × 243 = 2,430).
     ÷ 10: every disc goes one place right (4,500 ÷ 10 = 450).
   Deepen: the same digit in two places (the left one is 10 times; two places left is 100 times).
   The mistake taught head-on (check): 10 × 305 written 3,500 (the empty tens did not move along).
   Teach it again another way (L.reteach): a place chart in two rows, each digit slides one box left; then he writes one.
   Game half: The Builders' Yard (half.js, until G-SKI has a Grade 4 level). */
(function () {
  var R = PV.rnd, F = PV.fmt, D = F5.dig, B = G4.big;
  var END = { pic: '/pics/core-math-pv0501-today.webp', alt: 'Two boys look up at the fund board beside the new shul being built' };
  var NAMES = ['Shimon', 'Yehuda', 'Avrumi', 'Tzvi', 'Naftali', 'Moishe', 'Ari', 'Binyomin'];
  var SEEN = [243, 352, 4500, 305, 7700];
  var pick = function (lo, hi) { for (var t = 0; ; t++) { var n = R(lo, hi); if (SEEN.indexOf(n) < 0 || t > 30) return n; } };
  /* the class gift: 3 or 4 digits, sometimes a 0 inside */
  var gift = function () { var n = PV.pick([pick(102, 999), pick(1001, 9999)]), s = String(n).split(''); if (R(0, 2) === 0) { s[R(1, s.length - 1)] = '0'; n = +s.join(''); } return n; };
  var why10 = function (n) { return 'Every disc moves one place left. The ones place is empty: 0. 10 × ' + F(n) + ' = <b>' + F(n * 10) + '</b>.'; };
  var whyD = function (n) { return 'Every disc moves one place right. ' + F(n) + ' ÷ 10 = <b>' + F(n / 10) + '</b>.'; };
  var I = {
    /* 10 times: he moves the discs */
    t10: function (n) { n = n || gift(); return F5.move({ n: n, dir: 'left', say: 'The class gave $' + F(n) + '. The donor gives 10 times as much.', ask: 'How much does the donor give?', short: '10 × ' + F(n), why: why10(n) }); },
    /* ÷ 10: he moves the discs */
    d10: function (n) { n = n || gift() * 10; if (n > 99999) n = pick(102, 999) * 10; return F5.move({ n: n, dir: 'right', names: ['Raised', '÷ 10'], say: '$' + F(n) + ' is shared by 10 classes. Show one share.', ask: 'How much is one share?', short: F(n) + ' ÷ 10', why: whyD(n) }); },
    /* the same digit in two places */
    same: function () { for (;;) { var k = R(1, 9), two = R(0, 1), i = R(0, two ? 3 : 4), j = i + (two ? 2 : 1), d = D(R(10000, 999999)).map(function (x) { return x === k ? (k + R(1, 8)) % 10 : x; }); d[i] = k; d[j] = k; if (!d[0]) d[0] = k === 9 ? 8 : 9;
        var opts = [two ? '100 times' : '10 times', two ? '10 times' : '100 times', 'the same'];
        return G4.shuf({ kind: 'pick', say: 'Two ' + k + 's are lit. The left one is how many times bigger?', opts: opts, right: 0, n: opts[0], short: 'the ' + k + 's in ' + F(F5.val(d)),
          keepDraw: function () { F5.board({ rows: [d], digits: true, glow: [i, j] }); },
          why: 'The left ' + k + ' is ' + F(k * F5.VAL[i]) + '. The right one is ' + F(k * F5.VAL[j]) + '. ' + (two ? 'Two places left: 10 × 10 = <b>100 times</b>.' : 'One place left: <b>10 times</b>.') }); } },
    /* the usual mistake: a 0 inside does not move along */
    oops: function () { var h = R(2, 9), o = R(1, 9), n = h * 100 + o, nm = NAMES[R(0, NAMES.length - 1)];
      return F5.move({ n: n, dir: 'left', say: nm + ' says 10 × ' + n + ' = ' + F(h * 1000 + o * 100) + '. Move the discs. Find the right answer.', ask: 'What is 10 × ' + n + '?', short: 'oops 10 × ' + n,
        why: 'The ' + h + ' hundreds go to the thousands. The ' + o + ' ones go to the tens. No tens to move, so the hundreds get 0: <b>' + F(n * 10) + '</b>, not ' + F(h * 1000 + o * 100) + '.' }); }
  };
  var LEVELS = [
    { name: '10 times', n: 2, gen: function () { return I.t10(); } },
    { name: '÷ 10', n: 2, gen: function (k) { return k ? I.same() : I.d10(); } },
    { name: 'Bigger gifts', n: 2, gen: function (k) { return k ? I.d10(pick(1001, 9999) * 10) : I.t10(pick(1001, 9999)); } }
  ];
  var checkSet = function () { return [I.t10(), I.d10(), I.same(), I.oops(), I.t10(pick(1001, 9999)), I.same()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: move one place left. It is <em>10 times</em> as much.') + '<p class="hline">A class gives. A donor gives 10 times as much.</p>');
    F5.board({ rows: [D(243), D(2430)], names: ['Gave', '10 times'], digits: true }); PV.next('Let\'s start');
  } });
  /* warm-up: what a digit is worth (pv5a) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = F5.tap({ rows: [D(30715)], ans: 2, n: '700', say: 'Warm-up. Which digit is worth 700? Tap its place.', short: 'worth 700', cue: 'Tap the top of a column.', why: 'The 7 is in the hundreds: 7 hundreds = <b>700</b>.' });
    it.pay = '700!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: 10 times', run: function (sc) { var G = ['Gave', '10 times'];
    F5.demo(sc, 'Watch me make $243 <em>10 times</em> as much.', [
      { rows: [D(243), [0, 0, 0, 0, 0, 0]], names: G, digits: [0], line: 'The class gave 2 hundreds, 4 tens, 3 ones.' },
      { rows: [D(243), [0, 0, 2, 0, 0, 0]], names: G, digits: [0], faded: { 0: [3] }, line: '10 times a 100 is a 1,000. The 2 hundreds go one place left.' },
      { rows: [D(243), [0, 0, 2, 4, 0, 0]], names: G, digits: [0], faded: { 0: [3, 4] }, line: 'The 4 tens go one place left: 4 hundreds.' },
      { rows: [D(243), [0, 0, 2, 4, 3, 0]], names: G, digits: [0], faded: { 0: [3, 4, 5] }, line: 'The 3 ones go one place left: 3 tens.' },
      { rows: [D(243), D(2430)], names: G, digits: true, glow: [5], line: 'The ones place is empty: 0. 10 × 243 = <b>2,430</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the 100 column first. Its discs go one place left.', false];
    var it = I.t10(352); it.pay = '$3,520!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: ÷ 10', run: function (sc) { var G = ['Raised', '÷ 10'];
    F5.demo(sc, 'Watch me share $4,500 by <em>10</em>.', [
      { rows: [D(4500), [0, 0, 0, 0, 0, 0]], names: G, digits: [0], line: '4 thousands, 5 hundreds.' },
      { rows: [D(4500), [0, 0, 0, 4, 0, 0]], names: G, digits: [0], faded: { 0: [2] }, line: '÷ 10 goes the other way. The 4 thousands go one place right: 4 hundreds.' },
      { rows: [D(4500), [0, 0, 0, 4, 5, 0]], names: G, digits: [0], faded: { 0: [2, 3] }, line: 'The 5 hundreds go one place right: 5 tens.' },
      { rows: [D(4500), D(450)], names: G, digits: true, line: '4,500 ÷ 10 = <b>450</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each place: its discs go one place right.', false];
    var it = I.d10(7300); it.pay = '$730!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'One place left: <em>10 times</em>!', pic: END.pic, alt: END.alt, title: 'The fund board', home: 'Take a price, like $25. What is 10 times as much?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY: no discs. A place chart in two rows: each digit slides one box left, a 0 fills the ones box. */
  var reteach = function (sc, back) { var n = pick(101, 999), s = String(n), td = 'style="border:2px solid #c9b48e;padding:4px 10px;text-align:center;font-size:24px;font-weight:800;min-width:30px"';
    var row = function (d) { return '<tr>' + d.map(function (x) { return '<td ' + td + '>' + x + '</td>'; }).join('') + '</tr>'; };
    var chart = '<table style="border-collapse:collapse;margin:8px auto;background:#fffdf5"><tr>' + ['thousands', 'hundreds', 'tens', 'ones'].map(function (h) { return '<th ' + td.replace('24px', '14px') + '>' + h + '</th>'; }).join('') + '</tr>' +
      row(['', s[0], s[1], s[2]]) + row([s[0], s[1], s[2], '<span style="color:#e0452b">0</span>']) + '</table>';
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>. Another way: a chart.') + chart + '<p class="hline">Top row: ' + n + '. Each digit slides one box left. A 0 fills the ones box.</p><p class="hline">10 × ' + n + ' = ' + F(n * 10) + '.</p>');
    PV.next('Your turn', function () { var m = pick(101, 999); PV.nextHint = ['Slide each digit one box left. Put 0 in the ones.', false];
      PV.ask(sc, { kind: 'pad', n: m * 10, max: 6, say: 'What is 10 × ' + m + '?', show: B('10 × ' + m + ' = <span style="color:#e0452b">?</span>'), short: 'chart 10 × ' + m, why: why10(m) }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: F5.SCENE, reteach: reteach, id: 'g4-pv5b', game: { game: 'yard', skill: 'MATH.PV.L05.03' }, skill: 'I can tell how much bigger a digit gets one place left.', builds: 'Numbers to a million',
    grower: { label: 'Gifts counted', slots: 20 }, screens: S }); });
})();
