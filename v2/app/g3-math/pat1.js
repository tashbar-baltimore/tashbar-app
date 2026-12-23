/* v2/app/g3-math/pat1.js: Grade 3 Math, find the rule in a number pattern (MATH.OPS.L04.10; from 1.0 MATH.ALG.L04.01).
   I can find the rule in a pattern and use it. Builds on times1-4 (rows of the same) and skip counting.
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges (level PT)
   does the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js), one row a day; a row is bags of 10 and rolls.
   Two ways, each a Watch me then a Together (the same two rules the game asks):
     add the same: 5, 9, 13: each day 4 more. Day 4 starts as a copy of day 3; he puts 4 more.
     2 times: 3, 6, 12: each day is 2 times the day before. Day 4 starts as a copy; he puts the same again.
   Deepen: the missing day (a, ?, a + 2d), and which rule fits. The mistake taught head-on (check): 3, 6, 12, 15 (he added 3; the rule is 2 times).
   Teach it again another way (L.reteach): the number chart (kind hchart): tap the next two numbers.
   Game half: The Sky Bridges (MATH.OPS.L04.10, level PT). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var list = function (a, d, k) { var v = []; for (var i = 0; i < k; i++) v.push(a + i * d); return v; };
  var add = function (a, d, o) { o = o || {}; var v = list(a, d, 3), w = a + 3 * d;
    return T3.pat({ vals: v.concat([null]), at: 3, want: w, rule: '+' + d, say: o.say || v.join(', ') + '. Make day 4.', short: 'add ' + a + '/' + d,
      why: 'Each day ' + d + ' more. ' + v[2] + ' + ' + d + ' = <b>' + w + '</b>.' }); };
  var dbl = function (a, o) { o = o || {}; var v = [a, 2 * a, 4 * a], w = 8 * a;
    return T3.pat({ vals: v.concat([null]), at: 3, want: w, rule: '2 times', say: o.say || v.join(', ') + '. Make day 4.', short: 'dbl ' + a,
      why: 'Each day is 2 times the day before. ' + v[2] + ' + ' + v[2] + ' = <b>' + w + '</b>.' }); };
  var miss = function (a, d) { var v = list(a, d, 4);
    return T3.pat({ vals: [v[0], null, v[2], v[3]], at: 1, from: 0, want: v[1], rule: '+' + d, say: v[0] + ', ?, ' + v[2] + ', ' + v[3] + '. Make day 2.', short: 'miss ' + a + '/' + d,
      why: v[2] + ' to ' + v[3] + ' is ' + d + ' more. ' + v[0] + ' + ' + d + ' = <b>' + v[1] + '</b>.' }); };
  var ad = function () { var a, d, t = 0; do { a = R(2, 12); d = R(3, 9); } while ((a === d || a === 5 && d === 4 || a === 6 && d === 7) && ++t < 40); return [a, d]; };   /* never the Watch me / Together; a = d would also be 2 times */
  var I = {
    add: function () { var x = ad(); return add(x[0], x[1]); },
    dbl: function () { return dbl([2, 5, 6, 7][R(0, 3)]); },
    miss: function () { var x = ad(); return miss(x[0], x[1]); },
    /* which rule: the rows stay in the picture */
    rule: function () { var two = R(0, 1), a, d, v;
      if (two) { a = [2, 3, 5, 6][R(0, 3)]; v = [a, 2 * a, 4 * a, 8 * a]; } else { var x = ad(); a = x[0]; d = x[1]; v = list(a, d, 4); }
      var dd = two ? a : d, opts = ['Each day: 2 times the day before.', 'Each day: ' + dd + ' more than the day before.', 'Each day: ' + (dd + 1) + ' more than the day before.'];
      if (!two) opts = [opts[1], opts[0], opts[2]];
      return { kind: 'pick', say: v.join(', ') + '. What is the rule?', opts: opts, right: 0, n: opts[0], short: 'rule ' + v.join(','), keepDraw: function () { T3.patShow(v); },
        why: two ? v[1] + ' = ' + a + ' + ' + a + ', ' + v[2] + ' = ' + v[1] + ' + ' + v[1] + ': <b>2 times</b>.' : 'Day to day: ' + d + ' more each time. <b>+' + d + '</b>.' }; },
    /* the usual mistake: he added the first jump to a 2-times pattern */
    oops: function () { var a = [2, 3, 4, 5][R(0, 3)], v = [a, 2 * a, 4 * a], nm = ['Avi', 'Gedalia', 'Binyamin'][R(0, 2)];
      return { kind: 'pick', say: nm + ' made day 4: ' + (4 * a + a) + '. What went wrong?', show: BG(v.join(', ') + ', ' + (5 * a) + ' ?'),
        opts: ['He added ' + a + '. The rule is 2 times.', 'He added ' + 2 * a + ' to ' + 4 * a + '.', 'He added ' + 4 * a + ' to ' + 4 * a + '.'], right: 0, n: '2 times',
        short: 'oops ' + a, keepDraw: function () { T3.patShow(v.concat([5 * a])); },
        why: a + ', ' + 2 * a + ', ' + 4 * a + ': each day is 2 times. ' + 4 * a + ' + ' + 4 * a + ' = <b>' + 8 * a + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Add the same', n: 2, gen: function () { return I.add(); } },
    { name: '2 times', n: 2, gen: function () { return I.dbl(); } },
    { name: 'The rule and the missing day', n: 2, gen: function (k) { return k ? I.rule() : I.miss(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.add(), I.dbl(), I.oops(), I.miss(), I.rule(), I.add()];
      ks = set.map(function (x) { return x.short.replace(/^\w+ /, ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: find the <em>rule</em>.') + '<p class="hline">One row a day. Each day has more.</p>');
    T3.patShow([5, 9, 13]); PV.next('Let\'s start');
  } });
  /* warm-up: skip counting (times1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var k = [2, 5, 10][R(0, 2)];
    PV.ask(sc, { kind: 'pad', n: 4 * k, max: 2, say: 'Warm-up. ' + list(k, k, 3).join(', ') + ', ?', show: BG(list(k, k, 3).join(', ') + ', ?'), short: 'count by ' + k,
      why: 'Count by ' + k + 's: ' + 3 * k + ' + ' + k + ' = <b>' + 4 * k + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.patDemo(sc, 'Watch me: <em>5, 9, 13</em>.', [{ vals: [5, 9, 13], line: 'Day 1: 5. Day 2: 9. Day 3: 13.' }, { vals: [5, 9, 13], line: '5 to 9: 4 more. 9 to 13: 4 more.' },
      { vals: [5, 9, 13, 13], at: 3, base: 13, line: 'Day 4: copy day 3.' }, { vals: [5, 9, 13, 17], at: 3, base: 13, line: 'Put 4 more: 17.' },
      { vals: [5, 9, 13, 17], line: 'The rule: 4 more each day. Day 4 is <b>17</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = add(6, 7); PV.nextHint = ['6 to 13 is 7 more. Put 7.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.patDemo(sc, 'Watch me: <em>3, 6, 12</em>.', [{ vals: [3, 6, 12], line: 'Day 1: 3. Day 2: 6. Day 3: 12.' }, { vals: [3, 6, 12], line: '3 + 3 = 6. 6 + 6 = 12.' },
      { vals: [3, 6, 12], line: 'Each day is 2 times the day before.' }, { vals: [3, 6, 12, 12], at: 3, base: 12, line: 'Day 4: copy day 3.' },
      { vals: [3, 6, 12, 24], at: 3, base: 12, line: 'Put 12 more: <b>24</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = dbl(4); PV.nextHint = ['Put 16 more: a bag and 6.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can find the <em>rule</em>!', pic: T3.END.pic, alt: T3.END.alt, title: 'Rows for Shabbos', home: 'Make a pattern with spoons. What is the rule?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray made the rows; now the number chart shows each jump. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: the number chart!') + '<p class="hline">Find the jump. Tap the next two.</p>');
    PV.next('Show me', function () { var x = ad(), a = x[0], d = Math.min(x[1], 6), sh = list(a, d, 3), w = list(sh[2] + d, d, 2);
      PV.nextHint = [sh[1] + ' − ' + sh[0] + ' = ' + d + '. Hop ' + d + '.', false];
      PV.ask(sc, { kind: 'hchart', mode: 'seq', max: 50, shown: sh, j: d, need: 2, n: w[1], act: true, say: sh.join(', ') + '. Tap the next 2.', short: 'chart ' + a + '/' + d,
        why: 'The rule is ' + d + ' more: <b>' + w.join(', ') + '</b>.' }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-pat1', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.10' },
    skill: 'I can find the rule in a pattern and use it.', builds: 'times1-4: rows of the same', screens: S }); });
})();
