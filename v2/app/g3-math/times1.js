/* v2/app/g3-math/times1.js: Grade 3 Math, Unit 1 (times and divide), Lesson 1, from 1.0 MATH.OPS.L04.04 ("Easy times: 0, 1, 2, 5 and 10").
   I can multiply by 0, 1, 2, 5 and 10. Builds on Grade 2 arrays (g2-math num2: rows of the same) and equal groups (g2-math times0).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit (times1-5, div1-4, sq1): Tzvi Hirsch's bakery tray (tray3.js). 3 × 4 is 3 rows of 4 rolls.
   Three ways, each a Watch me then a Together on the tray:
     times 10 and 5: rows of 10, count by 10s; rows of 5, count by 5s.
     times 2: 2 rows, the same row twice (a double).
     times 1 and 0: 1 row is just the row; 0 rows is no rolls at all.
   The mistake taught head-on (check): 0 × 6 = 6 (he thinks no rows still leaves the 6).
   Teach it again another way (L.reteach): coins. Dimes count by 10s, nickels by 5s (kind count).
   Game half: The Sky Bridges (MATH.OPS.L04.04). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var rep = function (c, k) { var a = []; for (var i = 0; i < k; i++) a.push(c); return a; };
  var by = function (k, c) { var a = []; for (var i = 1; i <= k; i++) a.push(i * c); return a.join(', '); };
  var why = function (a, b) { return a === 0 ? '0 × ' + b + ' means 0 rows of ' + b + '. There are no rows, so there is nothing. 0 × ' + b + ' = <b>0</b>.' : b === 0 ? a + ' rows with nothing in them: <b>0</b>.' : a === 1 ? 'One row of ' + b + ' is just <b>' + b + '</b>.'
    : a === 2 ? 'Two rows of ' + b + ': ' + b + ' + ' + b + ' = <b>' + 2 * b + '</b>.' : (b === 10 || b === 5) ? 'Count by ' + b + 's: ' + by(a, b) + '. <b>' + a * b + '</b>.'
    : a + ' rows of ' + b + ': <b>' + a * b + '</b>.'; };
  /* a × b on the tray: a rows of b */
  var put = function (a, b, o) { o = o || {}; return T3.act({ mode: 'times', a: a, b: b, n: a * b, tags: o.tags, say: o.say || a + ' × ' + b + '. Put ' + a + (a === 1 ? ' row' : ' rows') + ' of ' + b + '.',
    short: a + ' × ' + b, why: why(a, b) }); };
  var I = {
    ten: function (t) { return put(R(3, 9), 10, { tags: t }); },
    five: function (t) { return put(R(3, 9), 5, { tags: t }); },
    two: function (t) { var b = R(3, 9); return put(2, b, { tags: t }); },
    one: function () { return put(1, R(3, 9)); },
    zero: function () { var b = R(3, 9); return put(0, b, { say: '0 × ' + b + ' means 0 rows of ' + b + '. How many rolls?' }); },   /* Meir 12-22 model line */
    story: function () { var b = R(3, 9);   /* the level is Times 2: 2 rows */
      return put(2, b, { say: 'Tzvi Hirsch bakes 2 rows of ' + b + '. Put them.' }); },
    /* the usual mistake: 0 × b = b */
    oops: function () { var b = R(4, 9), nm = ['Eli', 'Chaim', 'Dovid'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says 0 × ' + b + ' = ' + b + '. What went wrong?', show: BG('0 × ' + b + ' = ' + b + ' ?'),
        opts: ['0 rows have 0 rolls, not ' + b + '.', 'He forgot to add 1 to ' + b + '.', 'He should say ' + b + '0, not ' + b + '.'], right: 0, n: '0 rows',
        short: 'oops 0 × ' + b, why: 'No rows of ' + b + ' is nothing. 0 × ' + b + ' = <b>0</b>.' }; }
  };
  var LEVELS = [
    { name: 'Times 10 and 5', n: 2, gen: function (k) { return k ? I.five() : I.ten(true);   /* REV-M3: the second item shows no row totals, so he works it out */ } },
    { name: 'Times 2', n: 2, gen: function (k) { return k ? I.story() : I.two(); } },
    { name: 'Times 1 and 0', n: 2, gen: function (k) { return k ? I.zero() : I.one(); } }
  ];
  var checkSet = function () { return [I.ten(), I.five(), I.oops(), I.two(), I.one(), I.zero()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>times</em> 0, 1, 2, 5 and 10.') + '<p class="hline">3 × 4 means 3 rows of 4.</p>');
    T3.tray({ per: 4, rows: 3, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: equal groups (g2-math times0) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var g = R(3, 5);
    PV.ask(sc, { kind: 'pad', n: 5 * g, max: 2, say: 'Warm-up. ' + g + ' baskets of 5. How many?', show: BG(g + ' baskets of 5 = ?'), short: g + ' of 5', why: 'Count by 5s: ' + by(g, 5) + '. <b>' + 5 * g + '</b>.' }, 'learn', PV.go); } });
  /* Meir 12-22 (MONDAY START HERE, line edit models): before 6 × 10, teach what times means on the smallest tray: 2 rows of 5 */
  S.push({ id: 'teach0', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>2 × 5</em>.', 5, [{ line: '2 rows of 5 rolls.' }, { to: 1, line: 'Count: 5.' }, { to: 2, line: '10.' },
      { line: '5 + 5 = 10.' }, { line: '2 rows of 5 is 2 × 5 = <b>10</b>.' }], 'Now a bigger one');
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>6 × 10</em>.', 10, [{ line: '6 × 10 means 6 rows of 10.' }, { to: 3, line: '10, 20, 30.' }, { to: 6, line: '40, 50, 60.' },
      { line: 'Count by 10s. 6 × 10 = <b>60</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = put(4, 5, { tags: true }); PV.nextHint = ['Put 4 rows. Count by 5s: 5, 10 ...', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>2 × 7</em>.', 7, [{ line: '2 × 7 means 2 rows of 7.' }, { to: 1, line: 'One row: 7.' }, { to: 2, line: 'The same row again: 7 + 7.' },
      { line: 'A double. 2 × 7 = <b>14</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = put(2, 8, { tags: true }); PV.nextHint = ['The second row is the same as the first.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me: <em>1 × 6</em>, <em>0 × 6</em>.', 6, [{ to: 1, line: '1 × 6 is 1 row of 6. That is <b>6</b>.' }, { to: 0, line: 'Now 0 × 6: 0 rows of 6.' },
      { line: 'No rows means no rolls. 0 × 6 = <b>0</b>.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { var it = put(0, 9, { say: '0 × 9 means 0 rows of 9. There are no rows, so there is nothing. How many rolls?' });   /* Meir 12-22: his model line; the = 0 comes in the why, after he answers */ PV.nextHint = ['There are no rows to put.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times <em>0, 1, 2, 5, 10</em>!', pic: T3.END.pic, alt: T3.END.alt, title: 'Trays for Shabbos', home: 'Set the table in rows. Say the times fact.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray put rows; now coins. Dimes count by 10s, nickels by 5s. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: coins!') + '<p class="hline">A dime is 10¢. A nickel is 5¢.</p>');
    PV.next('Show me', function () { var d = R(3, 7), k = R(3, 7);
      PV.nextHint = ['Tap each dime. Count 10, 20, 30 ...', false];
      PV.ask(sc, { kind: 'count', coins: rep('d', d), n: d * 10, say: d + ' dimes. How much?', short: d + ' dimes', why: d + ' × 10: ' + by(d, 10) + '. <b>' + d * 10 + '¢</b>.' }, 'learn', function () {
        PV.nextHint = ['Tap each nickel. Count 5, 10, 15 ...', false];
        PV.ask(sc, { kind: 'count', coins: rep('n', k), n: k * 5, say: k + ' nickels. How much?', short: k + ' nickels', why: k + ' × 5: ' + by(k, 5) + '. <b>' + k * 5 + '¢</b>.' }, 'learn', back); });
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-times1', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.04' },
    skill: 'I can multiply by 0, 1, 2, 5 and 10.', builds: 'g2 times0: equal groups', screens: S }); });
})();
