/* v2/app/g4-math/add5.js: Grade 4 Math, add big numbers in columns (MATH.OPS.L05.03; 4.NBT.B.4, Harcourt Grade 4: add and subtract).
   I can add big numbers in columns. Builds on g3-math col3 (add 4-digit numbers in columns) and g4-math pv5d (round to estimate).
   Story: Reb Shimon's bakery books: the week's sales from four shops. Same column way with more places and carries in a row; estimate first, then check the answer is close.
   Big moment: total the four shops, two at a time, on the bakery's account sheet. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-c45-b5-ch10.webp', alt: 'Boys chart four accounts in the bakery back room with Reb Shimon', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  /* ON THE CHART SHEET (G4-FIX 2026-12-22, check S1): the big blank sheet on the bakery table in the scene is the account sheet; every
     column sum is written there, column by column, with its carries (the col kind with it.on). A first-try right answer adds a roll on the table. */
  var SHEET = [30, 50, 70, 74];
  var carries = function (a, b) { var c = 0, k = 0; while (a || b) { if (a % 10 + b % 10 + k > 9) { c++; k = 1; } else k = 0; a = Math.floor(a / 10); b = Math.floor(b / 10); } return c; };
  var pair = function (lo, hi, cmin) { for (;;) { var a = R(lo, hi), b = R(lo, hi); if (a + b <= 999999 && carries(a, b) >= (cmin || 2) && carries(a, b) <= 4) return [a, b]; } };
  var I = {
    add: function (p) { p = p || pair(10000, 99999); return { kind: 'col', act: true, on: SHEET, op: '+', a: p[0], b: p[1], n: p[0] + p[1], say: 'Add in columns.', short: F(p[0]) + ' + ' + F(p[1]), why: F(p[0]) + ' + ' + F(p[1]) + ' = <b>' + F(p[0] + p[1]) + '</b>.' }; },
    big: function () { return I.add(pair(100000, 499999, 3)); },
    mixlen: function () { var a, b, t = 0; do { a = R(100000, 899999); b = R(10000, 99999); } while (!(a + b <= 999999 && carries(a, b) >= 2) && ++t < 200); if (t >= 200) { a = 486275; b = 37958; } return I.add([a, b]); },   /* both drawn again on a miss: an a ending in 00000 (300,000) has no b with 2 carries, and the old loop never ended (FRESH CHECK 2, 2026-12-23) */
    est: function () { var p = pair(10000, 99999), r = function (x) { return Math.round(x / 1000) * 1000; }, e = r(p[0]) + r(p[1]), o = [e].concat(G4.near(e, 10000)).map(F);
      return G4.shuf({ kind: 'pick', say: 'About how much? Round to thousands.', show: B(F(p[0]) + ' + ' + F(p[1])), opts: o, right: 0, n: F(e), short: 'about ' + F(p[0]) + ' + ' + F(p[1]),
        why: F(p[0]) + ' is about ' + F(r(p[0])) + '. ' + F(p[1]) + ' is about ' + F(r(p[1])) + '. About <b>' + F(e) + '</b>.' }); },
    sense: function () { var p = pair(10000, 99999), s = p[0] + p[1], bad = s + PV.pick([9000, -9000, 90000, -9000]), sh = R(0, 2) === 0, shown = sh ? s : bad, r = function (x) { return Math.round(x / 1000) * 1000; }, e = r(p[0]) + r(p[1]);
      return ({ kind: 'pick', keep: true, say: 'Is this answer close to the estimate?', show: B(F(p[0]) + ' + ' + F(p[1]) + ' = ' + F(shown)), opts: ['Yes, it is close', 'No, it is too big', 'No, it is too small'], right: sh ? 0 : (bad > s ? 1 : 2), n: sh ? 'yes' : (bad > s ? 'too big' : 'too small'), short: F(p[0]) + ' + ' + F(p[1]) + ' = ' + F(shown) + '?',
        why: 'The estimate is about ' + F(e) + '. ' + F(shown) + (sh ? ' is close: <b>yes</b>.' : ' is far ' + (bad > s ? 'more: <b>too big</b>' : 'less: <b>too small</b>') + '. The sum is ' + F(s) + '.') }); }
  };
  var LEVELS = [
    { name: 'Level 1: five digits', n: 4, gen: function (k) { return [function () { return I.add(); }, I.est, function () { return I.add(); }, function () { return I.add(); }][k](); } },
    { name: 'Level 2: six digits', n: 4, gen: function (k) { return [I.big, I.sense, I.mixlen, I.big][k](); } },
    { name: 'Level 3: estimate and check', n: 4, gen: function (k) { return [I.est, I.big, I.sense, I.mixlen][k](); } }
  ];
  var checkSet = function () { return [I.add(), I.big(), I.est(), I.mixlen(), I.sense(), I.big()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bakery books', run: function (sc) {
    PV.show(sc, STAGE.say('Reb Shimon keeps the <em>bakery books</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Main Street shop: $46,825.</p><p>Park Heights shop: $38,597.</p><p>What did both shops take in?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bakery books', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'First, about how much?', show: B('46,825 + 38,597'), opts: ['About 76,000', 'About 86,000', 'About 96,000'], right: 1, n: 'about 86,000',
      why: '46,825 is about 47,000. 38,597 is about 39,000. About <b>86,000</b>.', pay: 'Estimate first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'col', on: SHEET, op: '+', a: 2648, b: 1375, n: 4023, say: 'Warm-up! Add in columns.', why: '2,648 + 1,375 = <b>4,023</b>.', pay: '4,023!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 39000, max: 7, say: 'Warm-up! Round to the nearest thousand.', show: B('38,597'), why: 'The hundreds digit is 5: round up. <b>39,000</b>.', pay: '39,000!' }, 'learn', PV.go);
  } });
  var stack = function (a, b, c, ans) { var L = String(ans).length, cell = function (x, st) { return '<span class="cc" style="' + (st || '') + '">' + x + '</span>'; }, row = function (v, st) { return String(v).padStart(L, ' ').split('').map(function (x) { return cell(x.trim(), st); }).join(''); };
    return '<div class="colwrap"><div class="colgrid" style="--L:' + (L + 1) + '">' + cell('') + row(c, 'font-size:26px;color:#d0533c;height:34px') + cell('') + row(a) + cell('+', 'color:#7a5a2e') + row(b) +
      cell('', 'border-top:4px solid #3a2400;border-radius:0') + row(ans, 'border-top:4px solid #3a2400;border-radius:0;color:#2e7a3c') + '</div></div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: same way, more places', run: function (sc) {
    G4.worked(sc, 'Big numbers add the <em>same way</em>.', stack(46825, 38597, '1111 ', 85422),
      ['Line up the ones. Start at the right.', 'Ones: 5 + 7 = 12. Write 2, carry 1.', 'Tens: 1 + 2 + 9 = 12. Hundreds: 1 + 8 + 5 = 14.', 'Thousands: 1 + 6 + 8 = 15. Ten thousands: 1 + 4 + 3 = 8.', '85,422. Close to our estimate, 86,000.'], '46,825 + 38,597 = 85,422.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: different lengths', run: function (sc) {
    G4.worked(sc, 'Different lengths? Line up the <em>ones</em>.', stack(352416, 67935, '111 1 ', 420351),
      ['352,416 has 6 digits. 67,935 has 5.', 'Ones under ones, not left edge under left edge.', 'Add each place from the right. Carry when you get 10 or more.', 'The answer is 420,351.'], '352,416 + 67,935 = 420,351.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: does it make sense?', run: function (sc) {
    G4.worked(sc, 'Check it: is it close to the <em>estimate</em>?', B('352,416 + 67,935'),
      ['Round: about 352,000 + 68,000.', 'That is about 420,000.', 'Our answer, 420,351, is close.', 'Far off? Add again.'], 'Close to the estimate: it makes sense.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Ones first. 6 + 8 = 14: type 14.', false]; var it = I.add([27456, 45978]); it.pay = '73,434!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Where do the ones go?', true];
    PV.ask(sc, { kind: 'who', say: 'How do we line up 52,304 + 6,175?', show: B('52,304 + 6,175'),
      opts: [{ name: 'Dovid', say: 'Put the 6 under the 5.', pic: PIC.dovid }, { name: 'Chaim', say: 'Put the 5 under the 0.', pic: PIC.chaim }, { name: 'Eli', say: 'Put the 5 under the 4: ones under ones.', pic: PIC.eli }], right: 2,
      why: 'Ones go under ones: the 5 of 6,175 under the 4. Sum: <b>58,479</b>. Dovid lined up the left sides. Chaim was one place off.', pay: 'Eli lined up the ones!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Round each number first.', true]; PV.ask(sc, I.est(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Carry 1 whenever a place makes 10 or more.', true]; PV.ask(sc, I.mixlen(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var ACC = [[46825, 38597, 'Main St + Park Heights'], [29764, 53488, 'Reisterstown + Old Court'], [60408, 39592, 'Main St: Sunday + Monday'], [12345, 20321, 'Old Court: Sunday + Monday'], [85422, 83252, 'All four shops']], ai = 0;
  S.push({ id: 'big', sec: 'build', label: 'The account sheet', run: function bigRun(sc) {
    var o = ACC[ai]; window.__big = { ask: true }; STAGE.item();
    var it = I.add([o[0], o[1]]); it.say = 'Add: ' + o[2] + '.'; it.pay = '$' + F(o[0] + o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: '$' + F(o[0] + o[1]) }); ai++; if (ai < ACC.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Fill in the week\'s account sheet.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote 38,476 + 25,839 = 53,205.', show: G4.oopsShow(PIC.dovid, 'Dovid', '53,205 ?'),
      opts: ['He forgot to carry the 1s.', 'He should subtract.', 'He lined up the left edges.'], right: 0, n: 'carry',
      why: 'Ones: 6 + 9 = 15: write 5, carry 1. He wrote the 5 but dropped every carry. The sum is 64,315.', pay: 'Carry every 10!' }, 'learn', function () {
      var it = I.add([38476, 25839]); it.say = 'Fix it. Add in columns.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'sign', a: 604215, b: 640125, n: '<', say: 'Tap the right sign.' },
      { kind: 'pad', n: 250000, max: 7, say: 'Round to the nearest ten thousand.', show: B('246,708'), why: 'The thousands digit is 6: round up. <b>250,000</b>.' },
      { kind: 'pad', n: 4700, max: 7, say: 'What is 10 × 470?', show: B('10 × 470 = <span style="color:#e0452b">?</span>'), why: 'Every digit moves one place left: <b>4,700</b>.' },
      { kind: 'pad', n: 54, say: 'What is 9 × 6?', show: B('9 × 6 = <span style="color:#e0452b">?</span>'), why: '9 × 6 = <b>54</b>.' },
      I.big()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Line up the ones, carry the <em>tens</em>!', pic: PIC.scene, alt: PIC.alt, title: 'The account sheet', home: 'Add the miles of two long trips on a map, in columns.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/kabc-pic-bun.webp'], size: 3.6, n: 12, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return [57.5 + (i % 6) * 3.3, i < 6 ? 90 : 95.5, 0]; }) } },   /* rolls on the bare table under the newspaper */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-add5', skill: 'I can add big numbers in columns.', builds: 'Adding in columns to 10,000, and rounding big numbers', grower: { label: 'Sales added', slots: 40 }, screens: S }); });
})();
