/* v2/app/g3-math/sq1.js: Grade 3 Math, square facts (3 × 3, 4 × 4 ...) (MATH.OPS.L04.11; Mrs. Khaver's math books).
   I can multiply a number by itself, and use it for the fact next to it. Builds on times4 (every fact to 10 × 10) and times3 (start from rows you know).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js). Two ways, each a Watch me then a Together:
     the same number: 6 × 6 is 6 rows of 6 (a square tray).
     one more row: 7 × 6 is 6 rows of 6 (36) and 1 more row of 6 (42).
   The mistake taught head-on (check): 6 × 6 = 12 (he added; the picture shows his 2 rows of 6).
   Teach it again another way (L.reteach): build the square of dots (kind 'arr').
   Game half: The Sky Bridges (MATH.OPS.L04.11). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var aOf = function (no, hi) { var a, t = 0; do { a = R(3, hi); } while (no.indexOf(a) >= 0 && ++t < 30); return a; };
  var sq = function (a, o) { o = o || {}; return T3.act({ mode: 'times', a: a, b: a, n: a * a, split: 'col', tags: o.tags, say: o.say || a + ' × ' + a + '. Put ' + a + ' rows of ' + a + '.', short: a + ' × ' + a,
    why: a + ' rows of ' + a + ': <b>' + a * a + '</b>.' }); };
  /* (a + 1) × a: a rows of a first (the square), then one more row */
  var next = function (a, o) { o = o || {}; var c = a + 1, s = a * a; return T3.act({ mode: 'fix', a: c, b: a, start: a, n: c * a, split: 'col', tags: o.tags, partFirst: true,
    part: [a + ' rows of ' + a + '. How many?', s], after: 'Now put 1 more row.', say: o.say || c + ' × ' + a + '. Start with ' + a + ' × ' + a + '.', short: c + ' × ' + a,
    why: a + ' × ' + a + ' = ' + s + '. One more row of ' + a + ': ' + s + ' + ' + a + ' = <b>' + c * a + '</b>.' }); };
  var I = {
    sq: function (t) { return sq(aOf([4, 6], 9), { tags: t }); },
    next: function (t) { return next(aOf([5, 7], 8), { tags: t }); },
    story: function () { var a = aOf([4, 6], 9); return sq(a, { say: 'A tray with ' + a + ' rows of ' + a + '. How many rolls?' }); },
    /* the usual mistake: he added a + a */
    oops: function () { var a = aOf([], 9), nm = ['Moshe', 'Yehuda', 'Ari'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + a + ' × ' + a + ' = ' + 2 * a + '. What went wrong?', show: BG(a + ' × ' + a + ' = ' + 2 * a + ' ?'),
        opts: ['He did ' + a + ' + ' + a + '. He needs ' + a + ' rows, not 2.', 'He did ' + a + ' × ' + a + ' + 1.', 'He did ' + a + ' × 10.'], right: 0, n: 'he added',
        short: 'oops ' + a + ' × ' + a, keepDraw: function () { T3.showRows([a, a]); },
        why: 'He put only 2 rows of ' + a + '. ' + a + ' rows of ' + a + ' make <b>' + a * a + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'The same number', n: 2, gen: function (k) { return I.sq(!k); } },
    { name: 'One more row', n: 2, gen: function (k) { return I.next(!k); } },
    { name: 'Trays', n: 2, gen: function (k) { return k ? I.next() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.sq(), I.next(), I.oops(), I.story(), I.sq(), I.next()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>5 × 5</em>, <em>6 × 6</em> ...') + '<p class="hline">5 rows. 5 in each row.</p>');
    T3.tray({ per: 5, rows: 5, tags: true, split: 'col' }); PV.next('Let\'s start');
  } });
  /* warm-up: a times fact (times4) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var b = [3, 4, 6][R(0, 2)];
    PV.ask(sc, { kind: 'pad', n: 6 * b, max: 2, say: 'Warm-up. 6 × ' + b + ' = ?', show: BG('5 × ' + b + ' = ' + 5 * b + '<br>6 × ' + b + ' = ?'), short: '6 × ' + b,
      why: '5 rows of ' + b + ': ' + 5 * b + '. One more row: <b>' + 6 * b + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>4 × 4</em>.', 4, [{ line: '4 rows of 4.' }, { to: 2, line: '4, 8.' }, { to: 4, line: '12, 16.' },
      { line: '4 rows, 4 in each. 4 × 4 = <b>16</b>.' }], null, 'col');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = sq(6, { tags: true }); PV.nextHint = ['Put 6 rows. Count by 6s.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>6 × 5</em>.', 5, [{ to: 5, line: '5 × 5 = 25.' }, { to: 6, line: 'One more row of 5: 30.' },
      { line: '6 × 5 = <b>30</b>.' }], null, 'col');
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = next(7, { tags: true }); PV.nextHint = ['7 × 7 first. Then 1 more row.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can do <em>6 × 6</em>!', pic: T3.END.pic, alt: T3.END.alt, title: 'Rows for Shabbos', home: 'Make 3 rows of 3 spoons. How many?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray put the rows; now he builds the square of dots himself. */
  var reteach = function (sc, back) { var a = R(3, 5);
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: build it!') + '<p class="hline">Make ' + a + ' rows. Put ' + a + ' in each.</p>');
    PV.next('Show me', function () {
      PV.nextHint = ['Make ' + a + ' rows, ' + a + ' in each.', false];
      PV.ask(sc, { kind: 'arr', r: a, c: a, max: 10, n: a * a, ansText: a + ' × ' + a, say: 'Build ' + a + ' × ' + a + '.', short: 'build ' + a + ' × ' + a,
        why: a + ' rows of ' + a + ': <b>' + a * a + '</b>.' }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-sq1', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.11' },
    skill: 'I can do 6 × 6, and then 7 × 6.', builds: 'times4: break a fact apart', screens: S }); });
})();
