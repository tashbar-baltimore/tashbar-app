/* v2/app/g3-math/div3.js: Grade 3 Math, divide by 1, 2, 5 and 10 (MATH.OPS.L04.12; Mrs. Khaver's Book 7).
   I can divide by 1, 2, 5 and 10, and check with the times facts. Builds on div2 (a times question backwards) and times1 (times 1, 2, 5, 10).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js). Two ways, each a Watch me then a Together:
     ÷ 10 and ÷ 5: rows of 10 (or 5) until n; count the rows by 10s (or 5s).
     ÷ 2 and ÷ 1: share on 2 plates (half on each); on 1 plate, all of them.
   He checks with the four facts of three numbers (tap every fact with 5, 7 and 35), once in practice and once in the check.
   The mistake taught head-on (check): 50 ÷ 10 = 500 (he did times 10).
   Teach it again another way (L.reteach): count up by stacks (pv.js act 'upto') on rows of dots.
   Game half: The Sky Bridges (MATH.OPS.L04.12). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  var by = function (k, d) { var a = []; for (var i = 1; i <= k; i++) a.push(i * d); return a.join(', '); };
  var rows = function (d, q, o) { o = o || {}; var n = d * q; return T3.act({ mode: 'div', b: d, total: n, n: q, tags: o.tags, say: o.say || n + ' ÷ ' + d + '. Put rows of ' + d + '.', short: n + ' ÷ ' + d,
    why: 'Count by ' + d + 's to ' + n + ': ' + by(q, d) + '. <b>' + q + '</b> rows. ' + q + ' × ' + d + ' = ' + n + '.' }); };
  var halves = function (q, o) { o = o || {}; var n = 2 * q; return T3.share({ k: 2, n: n, tags: o.tags, say: o.say || n + ' ÷ 2. Share ' + n + ' rolls on 2 plates.', short: n + ' ÷ 2',
    why: 'Half on each plate: <b>' + q + '</b>. 2 × ' + q + ' = ' + n + '.' }); };
  var qOf = function (d) { var q, t = 0; do { q = R(3, 9); } while ((d === 10 && q === 6 || d === 5 && q === 7 || d === 2 && q === 8) && ++t < 20); return q; };   /* never the Watch me facts */
  var I = {
    ten: function (t) { return rows(10, qOf(10), { tags: t }); },
    five: function (t) { return rows(5, qOf(5), { tags: t }); },
    two: function (t) { return halves(qOf(2), { tags: t }); },
    one: function () { var n = R(4, 9); return T3.share({ k: 1, n: n, say: n + ' ÷ 1. Put ' + n + ' rolls on 1 plate.', short: n + ' ÷ 1', why: 'One plate gets them all: <b>' + n + '</b>. 1 × ' + n + ' = ' + n + '.' }); },
    /* the four facts of a, b, n; decoys mix up the numbers */
    fam: function () { var a = [2, 5, 10][R(0, 2)], b = R(3, 9), n; if (b === a) b++; n = a * b;
        good = [a + ' × ' + b + ' = ' + n, b + ' × ' + a + ' = ' + n, n + ' ÷ ' + a + ' = ' + b, n + ' ÷ ' + b + ' = ' + a],
        bad = [n + ' ÷ ' + n + ' = ' + a, a + ' + ' + b + ' = ' + n, b + ' ÷ ' + a + ' = ' + n];
      return { kind: 'findall', cards: shuf(good.concat(bad)), find: good, say: 'Tap each true fact: ' + a + ', ' + b + ', ' + n + '.', short: 'facts ' + a + ',' + b + ',' + n, keepDraw: function () { var r = []; for (var i = 0; i < b; i++) r.push(a); T3.showRows(r); },
        why: 'The true ones: <b>' + good.join('; ') + '</b>.' }; },
    /* the usual mistake: he did times 10 */
    oops: function () { var q = R(3, 9), n = 10 * q, nm = ['Dovid', 'Eli', 'Naftali'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + n + ' ÷ 10 = ' + n * 10 + '. What went wrong?', show: BG(n + ' ÷ 10 = ' + n * 10 + ' ?'),
        opts: ['He did ' + n + ' × 10, not ' + n + ' ÷ 10.', 'He did ' + n + ' + 10, not ' + n + ' ÷ 10.', 'He did ' + n + ' − 10, not ' + n + ' ÷ 10.'], right: 0, n: 'times 10',
        short: 'oops ' + n + ' ÷ 10', keepDraw: function () { var r = []; for (var i = 0; i < q; i++) r.push(10); T3.showRows(r); }, why: n + ' ÷ 10 asks how many rows of 10. ' + q + ' × 10 = ' + n + ', so <b>' + q + '</b>.' }; }
  };
  var LEVELS = [
    { name: '÷ 10 and ÷ 5', n: 2, gen: function (k) { return k ? I.five(true) : I.ten(true); } },
    { name: '÷ 2 and ÷ 1', n: 2, gen: function (k) { return k ? I.one() : I.two(); } },
    { name: 'Mixed', n: 2, gen: function (k) { return k ? I.five() : I.two(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.five(), I.ten(), I.oops(), I.two(), I.one(), I.ten()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>÷</em> 10, 5, 2 and 1.') + '<p class="hline">Rows of 10, rows of 5, or share.</p>');
    T3.tray({ per: 10, rows: 4, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: a times question backwards (div2) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var q = R(3, 6);
    PV.ask(sc, { kind: 'pad', n: q, max: 2, say: 'Warm-up. ? × 4 = ' + 4 * q + '.', show: BG('? × 4 = ' + 4 * q), short: '? × 4 = ' + 4 * q, why: '<b>' + q + '</b> × 4 = ' + 4 * q + '.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>60 ÷ 10</em>.', 10, [{ line: 'Rows of 10. Stop at 60.' }, { to: 3, line: '10, 20, 30.' }, { to: 6, line: '40, 50, 60. Stop!' },
      { line: '6 rows. 60 ÷ 10 = <b>6</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = rows(5, 7, { tags: true }); PV.nextHint = ['Count by 5s: 5, 10, 15 ...', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say('Watch me: <em>16 ÷ 2</em>.') + '<ol class="demo" id="dmo"></ol>');
    PV.$('#nav').innerHTML = ''; var steps = [[[0, 0], '2 plates. 16 ÷ 2.'], [[4, 4], 'One for each, again and again.'], [[8, 8], '8 on each plate. 16 ÷ 2 = <b>8</b>.'], [[8], '8 ÷ 1: one plate gets all 8.']], k = 0;
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; T3.showRows(s[0]); PV.$('#dmo').insertAdjacentHTML('beforeend', '<li>' + s[1] + '</li>'); STAGE.speak(s[1].replace(/<[^>]+>/g, '')); setTimeout(step, 1400); };
    setTimeout(step, 400);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = halves(6, { tags: true }); PV.nextHint = ['One for each plate. Then again.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: '<em>÷</em> 10, 5, 2 and 1!', pic: T3.END.pic, alt: T3.END.alt, title: 'Rows for Shabbos', home: 'Share 14 grapes on 2 plates. How many on each?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray made the rows; now he counts up by stacks on rows of dots (act 'upto'). */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: count up!') + '<p class="hline">Tap a row each time you count.</p>');
    PV.next('Show me', function () { var d = [5, 10][R(0, 1)], q = R(3, 6), n = d * q;
      PV.nextHint = ['Count by ' + d + 's: ' + d + ', ' + 2 * d + ' ...', false];
      PV.ask(sc, { kind: 'pad', act: 'upto', k: d, total: n, n: q, say: n + ' ÷ ' + d + '. Count up by ' + d + 's.', show: '<div class="partshow">' + PV.toks(0, { r: Math.min(10, q + 2), c: d }) + '</div>', short: 'up ' + n + ' ÷ ' + d,
        why: 'Count by ' + d + 's: ' + by(q, d) + '. <b>' + q + '</b> rows.' }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-div3', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.12' },
    skill: 'I can divide by 1, 2, 5 and 10.', builds: 'div2: a times question backwards', screens: S }); });
})();
