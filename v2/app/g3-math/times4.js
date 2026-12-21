/* v2/app/g3-math/times4.js: Grade 3 Math, Unit 1, Lesson 4, from 1.0 MATH.OPS.L04.01 ("Every times fact to 10 × 10").
   I can find every times fact to 10 × 10. Builds on times1-3 (easy facts; two parts that I know).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js). Two ways, each a Watch me then a Together:
     break it apart: a hard fact is 5 rows on the left and the rest on the right (o.split 5); the 5 rows first.
     turn it around: 8 × 3 is the same as 3 × 8, so he puts 3 rows of 8 (fewer rows, the same rolls).
   The mistake taught head-on (check): 7 × 6 = 32 (after 5 rows he added 2, not 2 rows of 6).
   Teach it again another way (L.reteach): the dots cut in two (pv.js act 'split').
   Game half: The Sky Bridges (MATH.OPS.L04.01). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var whyB = function (a, c) { return '5 rows: ' + 5 * c + '. ' + (a - 5) + ' more ' + (a - 5 === 1 ? 'row' : 'rows') + ': ' + (a - 5) * c + '. ' + 5 * c + ' + ' + (a - 5) * c + ' = <b>' + a * c + '</b>.'; };
  /* break it apart: a (6 to 9) rows of c, 5 on the left */
  var brk = function (a, c, o) { o = o || {}; return T3.act({ mode: 'times', a: a, b: c, n: a * c, split: 5, tags: o.tags, part: ['The 5 rows on the left: how many?', 5 * c],
    say: o.say || a + ' × ' + c + '. Put ' + a + ' rows of ' + c + '.', short: a + ' × ' + c, why: whyB(a, c) }); };
  /* turn it around: big × small is small rows of big */
  var turn = function (big, small, o) { o = o || {}; return T3.act({ mode: 'times', a: small, b: big, n: big * small, tags: o.tags,
    say: o.say || big + ' × ' + small + ' = ' + small + ' × ' + big + '. Put ' + small + ' rows of ' + big + '.', short: big + ' × ' + small,
    why: big + ' × ' + small + ' is the same as ' + small + ' × ' + big + ': ' + small + ' rows of ' + big + '. <b>' + big * small + '</b>.' }); };
  var hard = function () { var a, c, t = 0; do { a = R(6, 9); c = R(3, 9); } while ((a === 8 && c === 3 || a === c) && ++t < 20); return [a, c]; };
  var I = {
    brk: function (t) { var p = hard(); return brk(p[0], p[1], { tags: t }); },
    turn: function (t) { var big, small, t2 = 0; do { big = R(6, 9); small = R(2, 3); } while (big === 8 && small === 3 && ++t2 < 20); return turn(big, small, { tags: t }); },
    story: function () { var p = hard(); return brk(p[0], p[1], { say: 'Tzvi Hirsch bakes ' + p[0] + ' rows of ' + p[1] + '.' }); },
    /* the usual mistake: after 5 rows he adds the number of rows left, not the rows */
    oops: function () { var a = R(6, 8), c = R(4, 9), nm = ['Naftali', 'Dovid', 'Eli'][R(0, 2)], k = a - 5, bad = 5 * c + k;
      return { kind: 'pick', say: nm + ' says ' + a + ' × ' + c + ' = ' + bad + '. What went wrong?', show: BG(a + ' × ' + c + ' = ' + bad + ' ?'),
        opts: ['After 5 rows he added ' + k + ', not ' + k + ' rows of ' + c + '.', 'After 5 rows he added ' + (k + 1) + ' rows of ' + c + ', not ' + k + '.', 'After 5 rows he added ' + k + ' rows of ' + (c + 1) + ', not ' + c + '.'], right: 0, n: 'added ' + k,
        short: 'oops ' + a + ' × ' + c, why: whyB(a, c) }; }
  };
  var LEVELS = [
    { name: 'Break it apart', n: 2, gen: function (k) { return I.brk(!k); } },
    { name: 'Turn it around', n: 2, gen: function (k) { return I.turn(!k); } },
    { name: 'Any fact', n: 2, gen: function (k) { return k ? I.turn() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.brk(), I.turn(), I.oops(), I.story(), I.brk(), I.turn()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>every</em> times fact to 10 × 10.') + '<p class="hline">A hard fact is two easy ones.</p>');
    T3.tray({ per: 3, rows: 8, split: 5, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: times 5 (times1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var c = R(4, 9);
    PV.ask(sc, { kind: 'pad', n: 5 * c, max: 2, say: 'Warm-up. What is 5 × ' + c + '?', show: BG('5 × ' + c + ' = ?'), short: '5 × ' + c, why: 'Count by 5s: <b>' + 5 * c + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>8 × 3</em>.', 3, [{ to: 5, line: '5 rows of 3: 15.' }, { to: 8, line: '3 more rows of 3: 9.' },
      { line: '15 + 9. 8 × 3 = <b>24</b>.' }], null, 5);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = brk(7, 4, { tags: true }); PV.nextHint = ['5 rows of 4 first.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me turn <em>9 × 2</em> around.', 9, [{ line: '9 × 2 is the same as 2 × 9.' }, { to: 2, line: '2 rows of 9. Only 2 rows!' },
      { line: '9 + 9. 9 × 2 = <b>18</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = turn(8, 3, { tags: true }); PV.nextHint = ['Only 3 rows to put.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Every fact to <em>10 × 10</em>!', pic: T3.END.pic, alt: T3.END.alt, title: 'Trays for Shabbos', home: 'Find 7 × 8: 5 × 8, then 2 × 8.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray put the 5 rows apart for him; now he cuts the dots himself. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: cut it!') + '<p class="hline">Cut after 5 rows. Add the two parts.</p>');
    PV.next('Show me', function () { var p = hard();
      PV.nextHint = ['Cut after 5 rows. Then add the parts.', false];
      PV.ask(sc, { kind: 'pad', act: 'split', top: 5, n: p[0] * p[1], say: p[0] + ' × ' + p[1] + '. Cut it in two.', show: A(p[0], p[1]), short: 'cut ' + p[0] + ' × ' + p[1], why: whyB(p[0], p[1]) }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-times4', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.01' },
    skill: 'I can find every times fact to 10 × 10.', builds: 'times3: facts from facts I know', screens: S }); });
})();
