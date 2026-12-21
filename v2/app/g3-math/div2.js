/* v2/app/g3-math/div2.js: Grade 3 Math, Unit 1, Lesson 6, from 1.0 MATH.OPS.L04.02 ("Divide by asking a times question backwards").
   I can divide by asking a times question backwards. Builds on div1 (rows of the same until n) and times4 (every fact to 10 × 10).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js). Two ways, each a Watch me then a Together:
     count up: 32 ÷ 8 is rows of 8 until 32: 8, 16, 24, 32. 4 rows.
     the times question: 32 ÷ 8 asks "? × 8 = 32". Each row he puts shows the times fact (o.timesLine: 3 × 8 = 24. Not 32 yet.).
   The mistake taught head-on (check): 36 ÷ 9 = 27 (he took 9 away, not found how many 9s).
   Teach it again another way (L.reteach): hops back on the number line, one hop of the group size each time, to 0 (nline with step).
   Game half: The Sky Bridges (MATH.OPS.L04.02). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var kq = function () { var k, q, t = 0; do { k = R(3, 9); q = R(3, 9); } while ((k === q || (k === 4 && q === 8) || (k === 3 && q === 7)) && ++t < 60); return [k, q]; };   /* never the Watch me facts */
  var rows = function (k, q, o) { o = o || {}; var n = k * q; return T3.act({ mode: 'div', b: q, total: n, n: k, tags: o.tags, timesLine: o.times,
    say: o.say || n + ' ÷ ' + q + '. Put rows of ' + q + '.', short: n + ' ÷ ' + q, why: '? × ' + q + ' = ' + n + '. <b>' + k + '</b> × ' + q + ' = ' + n + '. So ' + n + ' ÷ ' + q + ' = <b>' + k + '</b>.' }); };
  var I = {
    up: function (t) { var p = kq(); return rows(p[0], p[1], { tags: t }); },
    /* the check asks the times question itself (review L-23 r1) */
    ask: function () { var p = kq(), k = p[0], q = p[1], n = k * q; return { kind: 'pad', n: k, max: 2, say: n + ' ÷ ' + q + '. ? × ' + q + ' = ' + n + '.', show: BG('? × ' + q + ' = ' + n), short: n + ' ÷ ' + q,
      why: '<b>' + k + '</b> × ' + q + ' = ' + n + '. So ' + n + ' ÷ ' + q + ' = <b>' + k + '</b>.' }; },
    times: function () { var p = kq(); return rows(p[0], p[1], { times: true, say: p[0] * p[1] + ' ÷ ' + p[1] + '. ? × ' + p[1] + ' = ' + p[0] * p[1] + '.' }); },
    story: function () { var p = kq(), n = p[0] * p[1]; return rows(p[0], p[1], { say: n + ' rolls, ' + p[1] + ' in a row. How many rows?' }); },
    /* the usual mistake: he takes one group away instead of finding how many groups */
    oops: function () { var p = kq(), k = p[0], q = p[1], n = k * q, nm = ['Naftali', 'Avi', 'Chaim'][R(0, 2)];
      return { kind: 'pick', k: k, q: q, say: nm + ' says ' + n + ' ÷ ' + q + ' = ' + (n - q) + '. What went wrong?', show: BG(n + ' ÷ ' + q + ' = ' + (n - q) + ' ?'),
        opts: ['He did ' + n + ' − ' + q + '. Ask ? × ' + q + ' = ' + n + '.', 'He did ' + n + ' + ' + q + '. Ask ? × ' + q + ' = ' + n + '.', 'He did ' + n + ' × ' + q + '. Ask ? × ' + q + ' = ' + n + '.'], right: 0, n: 'took one away',
        short: 'oops ' + n + ' ÷ ' + q, why: n + ' − ' + q + ' takes away one row. ' + k + ' × ' + q + ' = ' + n + ', so ' + n + ' ÷ ' + q + ' = <b>' + k + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Count up', n: 2, gen: function (k) { return I.up(!k); } },
    { name: 'The times question', n: 2, gen: function () { return I.times(); } },
    { name: 'Stories', n: 2, gen: function (k) { return k ? I.up() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.up(), I.ask(), I.oops(), I.story(), I.up(), I.times()];
      ks = set.map(function (x) { return (x.q || x.b) + ',' + (x.k || x.n); }); } while (++t < 80 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: divide with a <em>times</em> fact.') + '<p class="hline">32 ÷ 8 asks: ? × 8 = 32.</p>');
    T3.tray({ per: 8, rows: 4, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: rows of the same until n (div1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var c = R(3, 5);
    PV.ask(sc, { kind: 'pad', n: 4 * c, max: 2, say: 'Warm-up. What is 4 × ' + c + '?', show: BG('4 × ' + c + ' = ?'), short: '4 × ' + c, why: '2 rows: ' + 2 * c + '. The same again: <b>' + 4 * c + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>32 ÷ 8</em>.', 8, [{ line: 'Rows of 8. Stop at 32.' }, { to: 2, line: '8, 16.' }, { to: 4, line: '24, 32. Stop!' },
      { line: '4 rows. 32 ÷ 8 = <b>4</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = rows(5, 6, { tags: true }); PV.nextHint = ['Count by 6s: 6, 12, 18 ...', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>21 ÷ 7</em>.', 7, [{ line: 'Ask: ? × 7 = 21.' }, { to: 2, line: '2 × 7 = 14. Not 21 yet.' }, { to: 3, line: '3 × 7 = 21. Yes!' },
      { line: '3 × 7 = 21. So 21 ÷ 7 = <b>3</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = rows(6, 4, { times: true, say: '24 ÷ 4. ? × 4 = 24.' }); PV.nextHint = ['Put rows until it says 24.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Divide with a <em>times</em> fact!', pic: T3.END.pic, alt: T3.END.alt, title: 'Rows for Shabbos', home: 'Ask ? × 6 = 30. Then 30 ÷ 6 = 5.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray counted up; now he hops back to 0 and counts the hops. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hop back!') + '<p class="hline">Each hop back is one row.</p>');
    PV.next('Show me', function () { var p = [[2, 3], [2, 4], [2, 5], [3, 3], [3, 2], [4, 2], [5, 2]][R(0, 6)], k = p[0], q = p[1], n = k * q, a = [];
      for (var i = 1; i <= k; i++) a.push(n - i * q);
      PV.nextHint = ['Tap ' + a.slice(0, 2).join(', then ') + '.', false];
      PV.ask(sc, { kind: 'nline', from: n, by: -n, step: q, max: 20, say: n + ' ÷ ' + q + '. Hop back ' + q + ' each time.', short: n + ' back by ' + q, why: 'Hops back of ' + q + ': ' + a.join(', ') + '.',
        then: { kind: 'pad', n: k, max: 2, say: 'How many hops? That is ' + n + ' ÷ ' + q + '.', short: n + ' ÷ ' + q + ' hops', why: '<b>' + k + '</b> hops. ' + k + ' × ' + q + ' = ' + n + '.' } }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-div2', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.02' },
    skill: 'I can divide by asking a times question backwards.', builds: 'div1: rows of the same', screens: S }); });
})();
