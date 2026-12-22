/* v2/app/g3-math/meas3a.js: Grade 3 Math, area: count the squares that cover a floor (from 1.0 MATH.MEAS.L04.01; game MATH.MEAS.L05.02).
   I can find the area of a floor. Builds on times4 (rows of the same: every fact to 10 × 10).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges (level AR)
   does the practice after per3. The world of the unit: the sukkah floor (floor3.js, order L23-SUKKAH). Each mat is 1 foot on each side: 1 square foot.
   Two ways, each a Watch me then a Together:
     count each mat: 3 by 4: 1, 2, 3 ... 12 mats.
     rows: tap a row to lay all its mats; 4 rows of 6 = 24.
     the ? side: lay rows of 5 until 20; 4 rows, so the side is 4 feet.
   Deepen: the missing side (24 mats, 6 in a row: the ? side). The mistake taught head-on (check): he added the sides (4 + 6 = 10).
   Teach it again another way (L.reteach): lay a mat on each square of a floor yourself (kind atile), then count.
   Game half: none here. Sky Bridges level AR mixes area and perimeter, so it opens after per3, the second lesson of the pair (review l23-g3-area-fresh).
   So this lesson is a full lesson (no game follows): two warm-ups, four Togethers, the mistake, 12 in the practice,
   the big moment (5 sukkahs on the street, each a slip on his board), a mixed review and the check. */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var rc = function () { var r, c, t = 0; do { r = R(2, 6); c = R(3, 8); } while ((r === c || r === 4 && c === 6 || r === 3 && c === 7 || r === 2 && c === 5 || r === 4 && c === 5 || r === 3 && c === 6 || r === 4 && c === 7 || r === 3 && c === 4 || r === 3 && c === 5) && ++t < 60); return [r, c]; };   /* never the Watch me / Together */
  var rows = function (r, c, o) { o = o || {}; return F3.area({ mode: 'rows', r: r, c: c, tags: o.tags, say: o.say || r + ' rows of ' + c + '. Lay the mats.', short: r + ' by ' + c,
    why: r + ' rows of ' + c + ': ' + r + ' × ' + c + ' = <b>' + r * c + '</b> mats. Area: ' + r * c + ' square feet.' }); };
  var side = function (r, c, o) { o = o || {}; var n = r * c; return F3.area({ mode: 'side', r: r, c: c, total: n, tags: o.tags, say: n + ' mats. ' + c + ' in a row. Find the ? side.', short: n + ' ÷ ' + c,
    why: '? × ' + c + ' = ' + n + '. ' + r + ' rows of ' + c + ' = ' + n + '. The ? side is <b>' + r + '</b> feet.' }); };
  var I = {
    rows: function (t) { var p = rc(); return rows(p[0], p[1], { tags: t }); },
    side: function (t) { var p = rc(); return side(p[0], p[1], { tags: t }); },
    story: function () { var p = rc(); return rows(p[0], p[1], { say: 'A floor ' + p[0] + ' feet by ' + p[1] + ' feet. Cover it.' }); },
    /* the usual mistake: he added the sides */
    oops: function () { var p = rc(), r = p[0], c = p[1], nm = ['Naftali', 'Avi', 'Chaim'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says the area is ' + (r + c) + '. What went wrong?', show: BG(r + ' by ' + c + ': ' + (r + c) + ' ?'),
        opts: ['He added ' + r + ' + ' + c + '.', 'He counted only one row.', 'He counted one row too many.'], right: 0, n: 'he added', short: 'oops ' + r + ' by ' + c,
        keepDraw: function () { F3.show(r, c, { mats: true, labels: true }); },
        why: 'Area counts the mats: ' + r + ' rows of ' + c + ' = <b>' + r * c + '</b>, not ' + r + ' + ' + c + '.' }; }
  };
  var LEVELS = [
    { name: 'Rows of mats', n: 4, gen: function (k) { return I.rows(!k); } },
    { name: 'The ? side', n: 4, gen: function (k) { return I.side(!k); } },
    { name: 'Floors', n: 4, gen: function (k) { return k % 2 ? I.side() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.rows(), I.side(), I.oops(), I.story(), I.rows(), I.side()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: cover the floor. That is the <em>area</em>.') + '<p class="hline">Each mat is 1 foot on each side.</p><p class="hline">One mat is 1 <em>square foot</em>.</p>');
    F3.show(3, 5, { mats: 2, labels: true }); PV.next('Let\'s start');
  } });
  /* warm-up: a times fact (times4) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = [3, 4][R(0, 1)], b = [6, 7][R(0, 1)];
    PV.ask(sc, { kind: 'pad', n: a * b, max: 2, say: 'Warm-up. ' + a + ' × ' + b + ' = ?', show: BG(a + ' × ' + b + ' = ?'), short: a + ' × ' + b, why: a + ' rows of ' + b + ': <b>' + a * b + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) { var q = [4, 6][R(0, 1)];
    PV.ask(sc, { kind: 'pad', n: q, max: 2, say: 'Warm-up. ' + 9 * q + ' ÷ 9 = ?', show: BG(9 * q + ' ÷ 9 = ?'), short: 9 * q + ' ÷ 9', why: q + ' rows of 9 = ' + 9 * q + ': <b>' + q + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    F3.demo(sc, 'Watch me cover <em>3 by 4</em>.', [{ r: 3, c: 4, cells: 0, labels: true, line: 'The floor is 3 feet by 4 feet.' }, { r: 3, c: 4, cells: 4, line: '1, 2, 3, 4.' },
      { r: 3, c: 4, cells: 8, line: '5, 6, 7, 8.' }, { r: 3, c: 4, cells: 12, line: '9, 10, 11, 12.' }, { r: 3, c: 4, cells: 12, labels: true, line: '12 mats. The area is <b>12</b> square feet.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    var it = F3.area({ mode: 'one', r: 2, c: 5, say: 'Lay a mat on each square.', short: '2 by 5 one', why: '1, 2 ... 10: <b>10</b> mats. The area is 10 square feet.' });
    PV.nextHint = ['Tap every square. Then count.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    F3.demo(sc, 'Watch me cover <em>4 by 6</em>.', [{ r: 4, c: 6, mats: 0, labels: true, line: '4 rows. 6 mats in a row.' }, { r: 4, c: 6, mats: 1, tags: true, line: 'One row: 6.' },
      { r: 4, c: 6, mats: 2, tags: true, line: 'Two rows: 12.' }, { r: 4, c: 6, mats: 4, tags: true, line: '18, 24.' }, { r: 4, c: 6, mats: true, labels: true, line: '4 × 6 = <b>24</b> square feet.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = rows(3, 7, { tags: true }); PV.nextHint = ['Tap a row. Count by 7s.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    F3.demo(sc, 'Watch me: <em>20 mats</em>, 5 in a row.', [{ r: 1, c: 5, mats: 0, labels: true, q: 'h', line: '20 mats. 5 in a row. The ? side?' },
      { r: 1, c: 5, mats: 1, tags: true, labels: true, q: 'h', line: 'One row: 5.' }, { r: 2, c: 5, mats: 2, tags: true, labels: true, q: 'h', line: 'Two rows: 10.' },
      { r: 4, c: 5, mats: 4, tags: true, labels: true, q: 'h', line: '15, 20. Stop at 20.' }, { r: 4, c: 5, mats: true, labels: true, line: '4 rows. The ? side is <b>4</b> feet.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { var it = side(3, 6, { tags: true }); PV.nextHint = ['Lay rows of 6. Stop at 18.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = side(4, 7); PV.nextHint = ['Lay rows of 7. Stop at 28.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  /* the mistake taught head-on, before he goes on his own */
  S.push({ id: 'oops', sec: 'learn', label: 'What went wrong?', run: function (sc) { PV.ask(sc, I.oops(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* THE BIG MOMENT: the sukkahs on the street. He covers 5 floors; each floor he finishes is a slip on his board at the end. */
  var STREET = [['Moshe', 'rows'], ['Levi', 'side'], ['Dovid', 'rows'], ['Shimon', 'side'], ['Yaakov', 'rows']], si = 0, used = [];
  S.push({ id: 'big', sec: 'build', label: 'The sukkahs on the street', run: function bigRun(sc) { var st = STREET[si], p, t = 0; do { p = rc(); } while (used.indexOf(p + '') >= 0 && ++t < 40); used.push(p + ''); var r = p[0], c = p[1];
    var it = st[1] === 'rows' ? rows(r, c, { say: st[0] + '\'s sukkah: ' + r + ' by ' + c + '. Cover it.' }) : side(r, c);
    if (st[1] === 'side') it.say = st[0] + ' has ' + r * c + ' mats. ' + c + ' in a row. Find the ? side.';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; }
      PV.log.product.push({ who: st[0], slip: r + ' × ' + c + ' = ' + r * c }); si++; if (si < STREET.length) bigRun(sc); else PV.go(); },
      { head: '<p style="margin:0 0 4px;font-weight:800;color:#2e7a3c">The sukkahs on the street<span class="lvl">' + (si + 1) + ' of ' + STREET.length + '</span></p>' });
  } });
  /* mixed review (no game follows this lesson: Sky Bridges AR opens after per3): times4, div4, and today's skill */
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 56, max: 2, say: 'What is 7 × 8?', show: BG('7 × 8 = ?'), short: '7 × 8', why: '7 rows of 8: <b>56</b>.' },
      I.rows(),
      { kind: 'pad', n: 7, max: 2, say: 'What is 42 ÷ 6?', show: BG('42 ÷ 6 = ?'), short: '42 ÷ 6', why: '7 × 6 = 42: <b>7</b>.' },
      { kind: 'pad', n: 54, max: 2, say: 'What is 9 × 6?', show: BG('9 × 6 = ?'), short: '9 × 6', why: '10 rows of 6 = 60. 60 − 6 = <b>54</b>.' }
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2e7a3c">Mixed review<span class="lvl">' + (i + 1) + ' of ' + items.length + '</span></p>' }); };
    one();
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can find the <em>area</em>!', pic: F3.END.pic, alt: F3.END.alt, title: 'The floors you covered', home: 'Find a floor with tiles. Count the rows. Count the tiles in a row. Then times the two numbers.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the rows were laid for him; now he lays a mat on every square himself and counts. */
  var reteach = function (sc, back) { var r = R(2, 3), c = R(3, 5), cells = [];
    for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) cells.push(i + ',' + j);
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: mat by mat!') + '<p class="hline">Tap each square. No gaps.</p>');
    PV.next('Show me', function () {
      PV.nextHint = [r + ' rows of ' + c + '. Count them all.', false];
      PV.ask(sc, { kind: 'atile', rows: r, cols: c, cells: cells, n: r * c, say: 'Cover the floor. How many mats?', short: 'tile ' + r + ' by ' + c,
        why: r + ' rows of ' + c + ': <b>' + r * c + '</b> mats.' }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: F3.SCENE, reteach: reteach, grower: { label: 'Mats', slots: 20 }, id: 'g3-meas3a', game: { game: 'sky-bridges', skill: 'MATH.MEAS.L05.02' },
    skill: 'I can find the area: rows times mats in a row.', builds: 'times4: rows of the same', screens: S }); });
})();
