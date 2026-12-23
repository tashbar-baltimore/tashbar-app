/* v2/app/g3-math/div4.js: Grade 3 Math, divide by 9 (MATH.OPS.L04.13; Mrs. Khaver's Book 7).
   I can divide by 9. Builds on times3 (9 rows is 10 rows take away 1) and div3 (divide by counting rows).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js). Two ways, each a Watch me then a Together:
     count up: rows of 9 until n (9, 18, 27 ...); the rows are the answer.
     from 90: start with 10 rows of 9 (90) and take rows away until n is left.
   The mistake taught head-on (check): 54 ÷ 9 = 5 (he used the tens digit; 5 rows of 9 are only 45).
   Teach it again another way (L.reteach): count up by 9s on rows of dots (pv.js act 'upto').
   Game half: The Sky Bridges (MATH.OPS.L04.13). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var by9 = function (q) { var a = []; for (var i = 1; i <= q; i++) a.push(9 * i); return a.join(', '); };
  var qOf = function (lo) { var q, t = 0; do { q = R(lo, 9); } while ((q === 3 || q === 8) && ++t < 30); return q; };   /* never the Watch me facts */
  var up = function (q, o) { o = o || {}; var n = 9 * q; return T3.act({ mode: 'div', b: 9, total: n, n: q, tags: o.tags, say: o.say || n + ' ÷ 9. Put rows of 9.', short: n + ' ÷ 9',
    why: 'Count by 9s: ' + by9(q) + '. <b>' + q + '</b> rows. ' + q + ' × 9 = ' + n + '.' }); };
  var down = function (q, o) { o = o || {}; var n = 9 * q; return T3.act({ mode: 'div', b: 9, total: n, n: q, start: 10, tags: o.tags, say: o.say || n + ' ÷ 9. Start at 90. Take rows away.', short: n + ' ÷ 9',
    why: '10 rows is 90. Take away ' + (10 - q) + (10 - q === 1 ? ' row' : ' rows') + ' of 9: ' + n + ' is left. <b>' + q + '</b> rows.' }); };
  var I = {
    up: function (t) { return up(qOf(2), { tags: t }); },
    down: function (t) { return down(qOf(5), { tags: t }); },
    story: function () { var q = qOf(4), n = 9 * q; return up(q, { say: 'Tzvi Hirsch has ' + n + ' rolls. 9 in each row. How many rows?' }); },
    /* the usual mistake: the tens digit of 9 × q is q − 1, one row short */
    oops: function () { var q = qOf(4), n = 9 * q, nm = ['Shmuel', 'Yossi', 'Akiva'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + n + ' ÷ 9 = ' + (q - 1) + '. What went wrong?', show: BG(n + ' ÷ 9 = ' + (q - 1) + ' ?'),
        opts: ['He used the ' + (q - 1) + ' in ' + n + '. ' + (q - 1) + ' rows of 9 are only ' + (n - 9) + '.', 'He did ' + n + ' − 9.', 'He used the ' + (n % 10) + ' in ' + n + '.'], right: 0, n: 'one row short',
        short: 'oops ' + n + ' ÷ 9', keepDraw: function () { var r = []; for (var i = 0; i < q - 1; i++) r.push(9); T3.showRows(r); },
        why: (q - 1) + ' × 9 = ' + (n - 9) + '. One more row makes ' + n + '. <b>' + q + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Count up by 9s', n: 2, gen: function (k) { return I.up(!k); } },
    { name: 'Start at 90', n: 2, gen: function (k) { return I.down(!k); } },
    { name: 'Rows of 9', n: 2, gen: function (k) { return k ? I.down() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.up(), I.down(), I.oops(), I.story(), I.up(), I.down()];
      ks = set.map(function (x, i) { return [1, 5].indexOf(i) >= 0 ? 'down ' + x.short : x.short.replace('oops ', ''); });   /* round 2: counting up and taking away are different moves; a fact may come once each way (six answers only) */ } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>÷ 9</em>.') + '<p class="hline">Count up by 9s, or start at 90.</p>');
    T3.tray({ per: 9, rows: 4, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: 9 rows is 10 rows take away 1 (times3) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var q = [4, 6, 7][R(0, 2)];
    PV.ask(sc, { kind: 'pad', n: 9 * q, max: 2, say: 'Warm-up. 9 × ' + q + ' = ?', show: BG('10 × ' + q + ' = ' + 10 * q + '<br>9 × ' + q + ' = ?'), short: '9 × ' + q,
      why: '10 × ' + q + ' = ' + 10 * q + '. Take away one ' + q + ': <b>' + 9 * q + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>27 ÷ 9</em>.', 9, [{ line: 'Rows of 9. Stop at 27.' }, { to: 1, line: '9.' }, { to: 2, line: '18.' }, { to: 3, line: '27. Stop!' },
      { line: '3 rows. 27 ÷ 9 = <b>3</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = up(5, { tags: true }); PV.nextHint = ['Count by 9s: 9, 18, 27 ...', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>72 ÷ 9</em>.', 9, [{ to: 10, line: '10 rows of 9 is 90.' }, { to: 9, line: 'Take a row away: 81.' }, { to: 8, line: 'Take one more: 72. Stop!' },
      { line: '8 rows. 72 ÷ 9 = <b>8</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = down(7, { tags: true }); PV.nextHint = ['Tap a row to take it away.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can do <em>÷ 9</em>!', pic: T3.END.pic, alt: T3.END.alt, title: 'Rows for Shabbos', home: '36 grapes, 9 in a cup. How many cups?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray put the rows; now he counts up 9 at a time on rows of dots. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: count up!') + '<p class="hline">Each row of dots is 9.</p>');
    PV.next('Show me', function () { var q = R(3, 6), n = 9 * q;
      PV.nextHint = ['Count by 9s: 9, 18, 27 ...', false];
      PV.ask(sc, { kind: 'pad', act: 'upto', k: 9, total: n, n: q, say: n + ' ÷ 9. Count up by 9s.', show: '<div class="partshow">' + PV.toks(0, { r: Math.min(10, q + 2), c: 9 }) + '</div>', short: 'up ' + n + ' ÷ 9',
        why: 'Count by 9s: ' + by9(q) + '. <b>' + q + '</b> rows.' }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-div4', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.13' },
    skill: 'I can divide by 9.', builds: 'times3: 9 rows is 10 rows take away 1', screens: S }); });
})();
