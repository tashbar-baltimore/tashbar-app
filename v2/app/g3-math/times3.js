/* v2/app/g3-math/times3.js: Grade 3 Math, Unit 1, Lesson 3, from 1.0 MATH.OPS.L04.06 ("Times 7, 8 and 9 with quick ways").
   I can multiply by 7, 8 and 9 from facts I know. Builds on times1 (times 5 and 10) and times2 (two parts, the same again).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js).
     times 7: 5 rows on the left, 2 more rows on the right (o.split 5).
     times 8: 4 rows on the left, the same 4 on the right (o.split 4).
     times 9: the tray has 10 rows; he takes 1 row away (mode 'fix', start 10). 10 rows first, then one row less.
   The mistake taught head-on (check): 9 × 6 = 51 (from 60 he took away 9, not one row of 6).
   Teach it again another way (L.reteach): the dots cut in two (pv.js act 'split'), then 9s as 10 rows less one (act 'minus').
   Game half: The Sky Bridges (MATH.OPS.L04.06). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var why = function (a, c) { return a === 7 ? '5 rows: ' + 5 * c + '. 2 more rows: ' + 2 * c + '. ' + 5 * c + ' + ' + 2 * c + ' = <b>' + 7 * c + '</b>.'
    : a === 8 ? '4 rows: ' + 4 * c + '. The same again: ' + 4 * c + ' + ' + 4 * c + ' = <b>' + 8 * c + '</b>.'
    : '10 rows: ' + 10 * c + '. One row less: ' + 10 * c + ' − ' + c + ' = <b>' + 9 * c + '</b>.'; };
  var put = function (a, c, o) { o = o || {};
    var base = { a: a, b: c, n: a * c, tags: o.tags, short: a + ' × ' + c, why: why(a, c) };
    if (a === 9) { base.mode = 'fix'; base.start = 10; base.partFirst = true; base.part = ['10 rows of ' + c + '. How many?', 10 * c]; base.after = 'Now take 1 row away.'; base.say = o.say || '9 × ' + c + '. Start with 10 rows.'; }
    else { base.mode = 'times'; base.split = a === 7 ? 5 : 4; base.part = ['The ' + base.split + ' rows on the left: how many?', base.split * c]; base.say = o.say || a + ' × ' + c + '. Put ' + a + ' rows of ' + c + '.'; }
    return T3.act(base); };
  var cOf = function (a) { var c, t = 0; do { c = R(3, 9); } while ((a === 9 && c === 4 || a === 8 && c === 6 || a === 7 && c === 3 || c === a) && ++t < 20); return c; };   /* never the Watch me facts, never a × a */
  var I = {
    seven: function (t) { return put(7, cOf(7), { tags: t }); },
    eight: function (t) { return put(8, cOf(8), { tags: t }); },
    nine: function (t) { return put(9, cOf(9), { tags: t }); },
    story: function (a0) { var a = a0 || [7, 8][R(0, 1)], c = cOf(a); return put(a, c, { say: 'Tzvi Hirsch needs ' + a + ' rows of ' + c + '.' }); },
    /* the usual mistake: from 10 rows he takes away 9, not one row */
    oops: function () { var c = cOf(9), nm = ['Dovid', 'Chaim', 'Avi'][R(0, 2)], bad = 10 * c - 9;
      return { kind: 'pick', say: nm + ' says 9 × ' + c + ' = ' + bad + '. What went wrong?', show: BG('9 × ' + c + ' = ' + bad + ' ?'),
        opts: ['He took away 9, not ' + c + '.', 'He took away 2 rows of ' + c + '.', 'He took away a row of ' + (c - 1) + '.'], right: 0, n: 'took away 9',
        short: 'oops 9 × ' + c, why: '10 × ' + c + ' = ' + 10 * c + '. Take away one row of ' + c + ': <b>' + 9 * c + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Times 9', n: 2, gen: function (k) { return I.nine(!k); } },
    { name: 'Times 8', n: 2, gen: function (k) { return k ? I.story(8) : I.eight(); } },
    { name: 'Times 7', n: 2, gen: function (k) { return k ? I.story(7) : I.seven(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.nine(), I.eight(), I.oops(), I.seven(), I.nine(), I.story()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>times</em> 7, 8 and 9.') + '<p class="hline">Use facts you know.</p>');
    T3.tray({ per: 4, rows: 9, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: times 10 (times1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var c = R(4, 9);
    PV.ask(sc, { kind: 'pad', n: 10 * c, max: 2, say: 'Warm-up. What is 10 × ' + c + '?', show: BG('10 × ' + c + ' = ?'), short: '10 × ' + c, why: 'Times 10: <b>' + 10 * c + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>9 × 4</em>.', 4, [{ to: 10, line: '10 rows of 4: 40.' }, { to: 9, line: 'One row too many. Take it away.' },
      { line: '40 − 4. 9 × 4 = <b>36</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = put(9, 7, { tags: true }); PV.nextHint = ['Tap a row to take it away.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>8 × 6</em>.', 6, [{ to: 4, line: '4 rows of 6: 24.' }, { to: 8, line: '4 more rows. The same: 24.' },
      { line: '24 + 24. 8 × 6 = <b>48</b>.' }], null, 4);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = put(8, 5, { tags: true }); PV.nextHint = ['The right side is the same as the left.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>7 × 3</em>.', 3, [{ to: 5, line: '5 rows of 3: 15.' }, { to: 7, line: '2 more rows: 6.' },
      { line: '15 + 6. 7 × 3 = <b>21</b>.' }], null, 5);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { var it = put(7, 6, { tags: true }); PV.nextHint = ['Find 5 rows first.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times <em>7, 8 and 9</em>!', pic: T3.END.pic, alt: T3.END.alt, title: 'Trays for Shabbos', home: 'Find 9 × 3: 10 × 3, less 3.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray split the rows for him; now he cuts the dots himself. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: cut it!') + '<p class="hline">Cut the rows into two parts you know.</p>');
    PV.next('Show me', function () { var c = R(3, 8);
      PV.nextHint = ['Cut after 5 rows. Then add the parts.', false];
      PV.ask(sc, { kind: 'pad', act: 'split', top: 5, n: 7 * c, say: '7 × ' + c + '. Cut it in two.', show: A(7, c), short: 'cut 7 × ' + c, why: why(7, c) }, 'learn', function () { var d = R(3, 8);
        PV.nextHint = ['Cut after 5 rows. 4 rows are left.', false];   /* the 9s too (review L-23 r1: the check's mistake is a 9) */
        PV.ask(sc, { kind: 'pad', act: 'split', top: 5, n: 9 * d, say: '9 × ' + d + '. Cut it in two.', show: A(9, d), short: 'cut 9 × ' + d, why: '5 rows of ' + d + ': ' + 5 * d + '. 4 rows of ' + d + ': ' + 4 * d + '. ' + 5 * d + ' + ' + 4 * d + ' = <b>' + 9 * d + '</b>.' }, 'learn', back); });
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-times3', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.06' },
    skill: 'I can multiply by 7, 8 and 9 from facts I know.', builds: 'times2: two parts, the same again', screens: S }); });
})();
