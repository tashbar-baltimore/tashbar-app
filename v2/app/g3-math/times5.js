/* v2/app/g3-math/times5.js: Grade 3 Math, Unit 1, Lesson 7, from 1.0 MATH.OPS.L04.08 ("Times tens: small fact, then the tens").
   I can multiply by tens: the small fact, then the tens. Builds on times4 (every fact to 10 × 10) and Grade 2 place value (g2-math pv1: trays of 10).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js). Here each piece is a bag of 10 rolls (o.unit 10):
     6 × 30 is 6 rows of 3 bags. He writes the bags first (the small fact: 18), then the rolls (18 tens: 180).
     When the small fact ends in 0 (6 × 50: 30 bags), the rolls are 300: one more 0 for the tens.
   The mistake taught head-on (check): 6 × 50 = 3,000 (two 0s added to 30, not one).
   Teach it again another way (L.reteach): the place-value mat (pv.js kind 'build'): trays of 10 and boxes of 100.
   Game half: The Sky Bridges (MATH.OPS.L04.08). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var why = function (k, t) { return k + ' × ' + t + ' = ' + k * t + ' bags. ' + k * t + ' tens = <b>' + PV.fmt(k * t * 10) + '</b>.'; };
  /* k × (t tens): k rows of t bags of 10 */
  var put = function (k, t, o) { o = o || {}; return T3.act({ mode: 'times', a: k, b: t, unit: 10, n: k * t * 10, tags: o.tags, part: ['How many bags of 10?', k * t],
    say: o.say || k + ' × ' + t * 10 + '. Put ' + k + ' rows of ' + t + ' bags.', short: k + ' × ' + t * 10, why: why(k, t) }); };
  var kt = function (zero) { var k, t, g = 0; do { k = R(2, 9); t = R(2, 9); } while ((((k * t) % 10 === 0) !== !!zero || (k === 6 && (t === 3 || t === 5)) || (k === 4 && (t === 2 || t === 5)) || k * t > 60) && ++g < 400); return [k, t]; };   /* never the Watch me / Together facts */
  var I = {
    tens: function (tg) { var p = kt(false); return put(p[0], p[1], { tags: tg }); },
    zero: function (tg) { var p = kt(true); return put(p[0], p[1], { tags: tg }); },
    story: function () { var p = kt(R(0, 1) === 1); return put(p[0], p[1], { say: 'Tzvi Hirsch packs ' + p[0] + ' rows of ' + p[1] + ' bags.' }); },
    /* the usual mistake: the fact ends in 0 and he adds two 0s */
    oops: function () { var p = kt(true), k = p[0], t = p[1], nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)], bad = k * t * 100;
      return { kind: 'pick', say: nm + ' says ' + k + ' × ' + t * 10 + ' = ' + PV.fmt(bad) + '. What went wrong?', show: BG(k + ' × ' + t * 10 + ' = ' + PV.fmt(bad) + ' ?'),
        opts: [k * t + ' bags are ' + PV.fmt(k * t * 10) + ' rolls, not ' + PV.fmt(bad) + '.', k * t + ' bags are ' + PV.fmt(k * t) + ' rolls, not ' + PV.fmt(bad) + '.', k * t + ' bags are ' + PV.fmt(k * t * 10 + 10) + ' rolls, not ' + PV.fmt(bad) + '.'], right: 0, n: 'one 0',
        short: 'oops ' + k + ' × ' + t * 10, why: why(k, t) }; }
  };
  var LEVELS = [
    { name: 'Bags of 10', n: 2, gen: function (k) { return I.tens(!k); } },
    { name: 'A fact that ends in 0', n: 2, gen: function (k) { return I.zero(!k); } },
    { name: 'Rows of bags', n: 2, gen: function () { return I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.tens(), I.zero(), I.oops(), I.tens(), I.story(), I.zero()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: times <em>tens</em>, like 6 × 30.') + '<p class="hline">Each bag has 10 rolls.</p>');
    T3.tray({ per: 3, unit: 10, rows: 6, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: a times fact (times4) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(6, 9), c = R(3, 7);
    PV.ask(sc, { kind: 'pad', n: a * c, max: 2, say: 'Warm-up. What is ' + a + ' × ' + c + '?', show: BG(a + ' × ' + c + ' = ?'), short: a + ' × ' + c, why: '5 rows: ' + 5 * c + '. ' + (a - 5) + (a === 6 ? ' more row: ' : ' more rows: ') + (a - 5) * c + '. <b>' + a * c + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>6 × 30</em>.', 3, [{ line: '30 is 3 bags of 10.' }, { to: 6, line: '6 rows of 3 bags. 6 × 3 = 18 bags.' },
      { line: '18 bags of 10. 6 × 30 = <b>180</b>.' }], null, null, 10);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = put(4, 2, { tags: true }); PV.nextHint = ['Count the bags first: 2, 4, 6, 8.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>6 × 50</em>.', 5, [{ to: 6, line: '6 rows of 5 bags. 6 × 5 = 30 bags.' }, { line: '30 bags. Each bag has 10.' },
      { line: '30 bags of 10. 6 × 50 = <b>300</b>.' }], null, null, 10);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = put(4, 5, { tags: true }); PV.nextHint = ['4 × 5 bags first. Then 10 in each.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times <em>tens</em>!', pic: T3.END.pic, alt: T3.END.alt, title: 'Trays for Shabbos', home: 'Find 3 × 40: 3 × 4, then the tens.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): bags on the tray; now the place-value mat: he lays out the tens and trades 10 tens for a hundred. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: the mat!') + '<p class="hline">10 tens make a box of 100.</p>');
    PV.next('Show me', function () { var k = R(2, 4), t = R(3, 5);
      PV.nextHint = ['Put ' + k * t + ' tens. Trade 10 tens for 100.', false];
      PV.ask(sc, { kind: 'build', n: k * t * 10, bins: [1, 1, 0], say: k + ' × ' + t * 10 + ' is ' + k * t + ' tens. Show it.', short: 'mat ' + k + ' × ' + t * 10, why: why(k, t) }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Bags', slots: 20 }, id: 'g3-times5', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.08' },
    skill: 'I can multiply by tens: the small fact, then the tens.', builds: 'times4: every fact to 10 × 10', screens: S }); });
})();
