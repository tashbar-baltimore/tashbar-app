/* v2/app/g3-math/times2.js: Grade 3 Math, Unit 1, Lesson 2, from 1.0 MATH.OPS.L04.05 ("Times 3, 4 and 6 from facts you know").
   I can multiply by 3, 4 and 6 from facts I know. Builds on times1 (times 2: a double).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js). The rows sit in two parts side by side (o.split):
     times 3: 2 rows on the left (a double), 1 more row on the right.
     times 4: 2 rows on the left (a double), 2 rows on the right: the same again.
     times 6: 3 rows on the left (times 3), 3 rows on the right: the same again.
   He puts the rows, writes the left part first (o.part), then all the rolls.
   The mistake taught head-on (check): 6 × 7 = 13 (he adds the numbers).
   Teach it again another way (L.reteach): the dots cut in two (pv.js act 'split'): he taps where to cut, then adds the parts.
   Game half: The Sky Bridges (MATH.OPS.L04.05). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var K = { 3: { split: 2, left: 2 }, 4: { split: 2, left: 2 }, 6: { split: 3, left: 3 } };
  var why = function (a, c) { return a === 3 ? '2 rows: ' + c + ' + ' + c + ' = ' + 2 * c + '. One more row: ' + 2 * c + ' + ' + c + ' = <b>' + 3 * c + '</b>.'
    : a === 4 ? '2 rows: ' + 2 * c + '. 2 more rows, the same: ' + 2 * c + ' + ' + 2 * c + ' = <b>' + 4 * c + '</b>.'
    : '3 rows: ' + 3 * c + '. 3 more rows, the same: ' + 3 * c + ' + ' + 3 * c + ' = <b>' + 6 * c + '</b>.'; };
  /* a × c (a is 3, 4 or 6): a rows of c in two parts; the left part first */
  var put = function (a, c, o) { o = o || {}; var k = K[a];
    return T3.act({ mode: 'times', a: a, b: c, n: a * c, split: k.split, tags: o.tags, part: ['The ' + k.left + ' rows on the left: how many?', k.left * c],
      say: o.say || a + ' × ' + c + '. Put ' + a + ' rows of ' + c + '.', short: a + ' × ' + c, why: why(a, c) }); };
  var cOf = function (a) { var c, t = 0; do { c = R(3, 9); } while ((a === 3 && c === 6 || a === 4 && c === 7 || a === 6 && c === 5 || c === a) && ++t < 20); return c; };   /* never the facts shown in Watch me, never a × a */
  var I = {
    three: function (t) { return put(3, cOf(3), { tags: t }); },
    four: function (t) { return put(4, cOf(4), { tags: t }); },
    six: function (t) { return put(6, cOf(6), { tags: t }); },
    story: function () { var a = [3, 4, 6][R(0, 2)], c = cOf(a); return put(a, c, { say: 'Tzvi Hirsch needs ' + a + ' rows of ' + c + '.' }); },
    /* the usual mistake: he adds the two numbers */
    oops: function () { var a = [3, 4, 6][R(0, 2)], c = cOf(a), nm = ['Naftali', 'Eli', 'Avi'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + a + ' × ' + c + ' = ' + (a + c) + '. What went wrong?', show: BG(a + ' × ' + c + ' = ' + (a + c) + ' ?'),
        opts: ['He did ' + a + ' + ' + c + ', not ' + a + ' rows of ' + c + '.', 'He did ' + a + ' rows of ' + (c + 1) + ', not ' + a + ' rows of ' + c + '.', 'He did ' + (a - 1) + ' rows of ' + c + ', not ' + a + ' rows of ' + c + '.'], right: 0, n: 'he added',
        short: 'oops ' + a + ' × ' + c, why: a + ' × ' + c + ' is ' + a + ' rows of ' + c + ', not ' + a + ' + ' + c + '. ' + why(a, c) }; }
  };
  var LEVELS = [
    { name: 'Times 3', n: 2, gen: function (k) { return I.three(!k); } },
    { name: 'Times 4', n: 2, gen: function (k) { return k ? I.story() : I.four(); } },
    { name: 'Times 6', n: 2, gen: function (k) { return k ? I.story() : I.six(); } }
  ];
  /* no fact twice in one check (the same a and c) */
  var checkSet = function () { var set, t = 0, ks; do { set = [I.three(), I.four(), I.oops(), I.six(), I.story(), I.three()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>times</em> 3, 4 and 6.') + '<p class="hline">Use the doubles you know.</p>');
    T3.tray({ per: 6, rows: 3, split: 2, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: times 2 is a double (times1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var c = R(6, 9);
    PV.ask(sc, { kind: 'pad', n: 2 * c, max: 2, say: 'Warm-up. What is 2 × ' + c + '?', show: BG('2 × ' + c + ' = ?'), short: '2 × ' + c, why: c + ' + ' + c + ' = <b>' + 2 * c + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>3 × 6</em>.', 6, [{ to: 2, line: '2 rows of 6: a double. 12.' }, { to: 3, line: 'One more row of 6.' },
      { line: '12 + 6. 3 × 6 = <b>18</b>.' }], null, 2);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = put(3, 8, { tags: true }); PV.nextHint = ['Put 3 rows. Double 8 first.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>4 × 7</em>.', 7, [{ to: 2, line: '2 rows of 7: a double. 14.' }, { to: 4, line: '2 more rows. The same: 14.' },
      { line: '14 + 14. 4 × 7 = <b>28</b>.' }], null, 2);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = put(4, 6, { tags: true }); PV.nextHint = ['The right side is the same as the left.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>6 × 5</em>.', 5, [{ to: 3, line: '3 rows of 5: 15.' }, { to: 6, line: '3 more rows. The same: 15.' },
      { line: '15 + 15. 6 × 5 = <b>30</b>.' }], null, 3);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { var it = put(6, 4, { tags: true }); PV.nextHint = ['Find 3 rows first.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times <em>3, 4 and 6</em>!', pic: T3.END.pic, alt: T3.END.alt, title: 'Trays for Shabbos', home: 'Set 4 rows of 6 cups. Say 4 × 6.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray put the parts for him; now he cuts the dots himself (act 'split'). */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: cut it!') + '<p class="hline">Cut the rows into two parts you know.</p>');
    PV.next('Show me', function () { var c = R(4, 8);
      PV.nextHint = ['Cut after 2 rows. Then add the parts.', false];
      PV.ask(sc, { kind: 'pad', act: 'split', top: 2, n: 4 * c, say: '4 × ' + c + '. Cut it in two.', show: A(4, c), short: 'cut 4 × ' + c, why: why(4, c) }, 'learn', function () { var d = R(4, 8);
        PV.nextHint = ['Cut after 3 rows. The parts are the same.', false];
        PV.ask(sc, { kind: 'pad', act: 'split', top: 3, n: 6 * d, say: '6 × ' + d + '. Cut it in two.', show: A(6, d), short: 'cut 6 × ' + d, why: why(6, d) }, 'learn', back); });
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-times2', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.05' },
    skill: 'I can multiply by 3, 4 and 6 from facts I know.', builds: 'times1: times 2 is a double', screens: S }); });
})();
