/* v2/app/g3-math/unit3.js: Level 3 Math, change units of length, capacity and weight (program.json Level 3 "Length, capacity, weight: change units"; 3.MD.A.2, 4.MD.A.1 customary).
   I can change big units to small units, and small units to big. Builds on times4 (every fact to 10 x 10).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Last Cable Car
   (levels U1 big to small, U2 small to big and compare) does the practice. The world: the shul kitchen gets ready for the kiddush (u3.js).
   Every big unit is a bar; opened, it shows the small units inside (1 gallon = 4 quarts). Facts: 1 foot = 12 inches, 1 yard = 3 feet,
   1 gallon = 4 quarts, 1 quart = 2 pints, 1 pound = 16 ounces.
   Two ways, each a Watch me then a Together:
     big to small: open each big bar and count on: 3 gallons: 4, 8, 12 quarts (times).
     small to big: lay bars of the small units until you reach the amount: 10 pints: 2, 4, 6, 8, 10: 5 quarts (divide).
   Deepen: change first, then compare (2 yards ? 7 feet). The mistake taught head-on (check): 3 feet = 30 inches (he used 10, not 12).
   Teach it again another way (L.reteach): the units table, one column a step.
   Game half: The Last Cable Car (MATH.MEAS.L05.01, levels U1, U2). */
(function () {
  var R = PV.rnd, B = G4.big, F = U3.F, pl = U3.pl, Q = '<span style="color:#e0452b">?</span>';
  var fact = function (f) { return '1 ' + f[0] + ' = ' + f[4] + ' ' + f[3]; };
  var pick = function (not) { var f, t = 0; do { f = PV.pick(F); } while (not && not.indexOf(f) >= 0 && ++t < 20); return f; };
  var down = function (f, k, o) { o = o || {}; return U3.down({ f: f, k: k, tags: o.tags, say: o.say || 'Change ' + pl(k, f, true) + ' to ' + f[3] + '.', short: pl(k, f, true) + ' to ' + f[3],
    why: fact(f) + '. ' + k + ' × ' + f[4] + ' = <b>' + k * f[4] + '</b> ' + f[3] + '.' }); };
  var up = function (f, k, o) { o = o || {}; return U3.up({ f: f, k: k, tags: o.tags, say: o.say || 'Change ' + pl(k * f[4], f, false) + ' to ' + f[1] + '.', short: pl(k * f[4], f, false) + ' to ' + f[1],
    why: fact(f) + '. ' + k * f[4] + ' ÷ ' + f[4] + ' = <b>' + k + '</b> ' + f[1] + '.' }); };
  /* never the Watch me / Together amounts */
  var SEEN = ['gallon3', 'yard4', 'quart5', 'yard5'], kOf = function (f) { var k, t = 0; do { k = R(2, f[5]); } while (SEEN.indexOf(f[0] + k) >= 0 && ++t < 20); return k; };
  var I = {
    down: function (t) { var f = pick(); return down(f, kOf(f), { tags: t }); },
    up: function (t) { var f = pick(); return up(f, kOf(f), { tags: t }); },
    /* deepen: change first, then compare */
    cmp: function (f0, k0, s0) { var f = f0 || pick(), k = k0 || R(2, Math.min(4, f[5])), w = R(0, 2), d = R(1, Math.max(1, Math.min(3, f[4] - 1))), s = s0 || k * f[4] + [d, 0, -d][w];
      if (s0) w = s0 > k * f[4] ? 0 : s0 === k * f[4] ? 1 : 2; var sg = ['<', '=', '>'][w], sh = ['&lt;', '=', '&gt;'][w], wd = ['is less than', 'is the same as', 'is more than'][w];
      return { kind: 'pick', keep: true, say: 'Change the big units first. Then compare.', show: B(pl(k, f, true) + ' ' + Q + ' ' + pl(s, f, false)), opts: ['<', '=', '>'], right: w, n: sg, short: pl(k, f, true) + ' vs ' + s,
        keepDraw: function () { U3.show(f, k, { open: k }); },
        why: pl(k, f, true) + ' = ' + k * f[4] + ' ' + f[3] + '. ' + k * f[4] + ' <b>' + wd + '</b> ' + s + '.' }; },
    /* the usual mistake: 3 feet = 30 inches (he used 10 in a foot) */
    oops: function () { var k = R(2, 5), f = F[0], nm = ['Dovid', 'Avi', 'Chaim'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + k + ' feet is ' + k * 10 + ' inches. What went wrong?', show: B(k + ' feet = ' + k * 10 + ' inches ?'),
        opts: ['He did ' + k + ' × 10.', 'He did ' + k + ' × 12 inches.', 'He added ' + k + ' + 12 inches.'], right: 0, n: k + ' × 10', short: 'oops ' + k + ' feet',
        keepDraw: function () { U3.show(f, k, { open: k, tags: true }); },
        why: 'A foot is 12 inches. ' + k + ' × 12 = <b>' + k * 12 + '</b>, not ' + k * 10 + '.' }; }
  };
  var LEVELS = [
    { name: 'Big to small', n: 2, gen: function () { return I.down(); } },
    { name: 'Small to big', n: 2, gen: function () { return I.up(); } },
    { name: 'Which is more?', n: 2, gen: function (k) { return k ? I.up() : I.cmp(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.down(), I.up(), I.oops(), I.cmp(), I.down(), I.up()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: change big units to small units.') + '<p class="hline">1 gallon holds 4 quarts.</p>');
    U3.show(F[2], 2, { open: 1, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: a times fact (times4) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = [3, 4][R(0, 1)], b = [6, 7, 8][R(0, 2)];
    PV.ask(sc, { kind: 'pad', n: a * b, max: 2, say: 'Warm-up. ' + a + ' × ' + b + ' = ?', show: B(a + ' × ' + b + ' = ' + Q), short: a + ' × ' + b, why: a + ' rows of ' + b + ': <b>' + a * b + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) { var f = F[2];
    U3.demo(sc, 'Watch me: <em>3 gallons</em> to quarts.', [{ f: f, k: 3, open: 0, line: '3 gallons. 1 gallon = 4 quarts.' }, { f: f, k: 3, open: 1, tags: true, fresh: 0, line: 'Open one: 4 quarts.' },
      { f: f, k: 3, open: 2, tags: true, fresh: 1, line: '8 quarts.' }, { f: f, k: 3, open: 3, tags: true, fresh: 2, line: '12 quarts.' }, { f: f, k: 3, open: 3, tags: true, line: '3 × 4 = <b>12</b> quarts. Big to small: times.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = down(F[1], 4, { tags: true }); PV.nextHint = ['Open each yard. Count by 3s.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) { var f = F[3], g = '10 pints';
    U3.demo(sc, 'Watch me: <em>10 pints</em> to quarts.', [{ f: f, k: 0, rows: 1, goal: g, line: '10 pints. 1 quart = 2 pints.' }, { f: f, k: 1, open: 1, tags: true, fresh: 0, rows: 2, goal: g, line: 'One quart: 2 pints.' },
      { f: f, k: 3, open: 3, tags: true, fresh: 2, rows: 4, goal: g, line: '4, 6.' }, { f: f, k: 5, open: 5, tags: true, fresh: 4, goal: g, line: '8, 10. Stop at 10.' }, { f: f, k: 5, open: 5, tags: true, goal: g, line: '5 quarts. 10 divided by 2 is <b>5</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = up(F[1], 5, { tags: true }); PV.nextHint = ['Add 1 yard at a time. Stop at 15 feet.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) { var f = F[1];
    U3.demo(sc, 'Watch me: <em>2 yards ? 7 feet</em>.', [{ f: f, k: 2, open: 0, line: 'Change the yards first.' }, { f: f, k: 2, open: 2, tags: true, line: '2 yards = 6 feet.' },
      { f: f, k: 2, open: 2, tags: true, line: '6 feet and 7 feet.' }, { f: f, k: 2, open: 2, tags: true, line: '6 is less than 7. So 2 yards is less.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { var it = I.cmp(F[2], 3, 11); PV.nextHint = ['3 gallons = 12 quarts. Then compare.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Big to small: <em>times</em>. Small to big: <em>divide</em>.', pic: U3.END.pic, alt: U3.END.alt, title: 'The kiddush kitchen', home: 'Find a gallon jug. How many quarts fill it?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, U3): the bars were opened for him; now the units table, one column a step. */
  /* the units table; hide: the column whose small number is ?; top: the column whose big number is ? */
  var tab = function (f, n, hide, top) { var td = 'style="border:2px solid #c9b48e;padding:6px clamp(4px,1.6vw,14px);text-align:center;min-width:clamp(30px,8vw,44px)"', h = '<table style="border-collapse:collapse;margin:8px auto;font-size:clamp(17px,4.6vw,26px);font-weight:800;color:#3a2510;background:#fffdf5">';
    h += '<tr><th ' + td + '>' + f[1] + '</th>'; for (var i = 1; i <= n; i++) h += '<td ' + td + '>' + (i === top ? Q : i) + '</td>'; h += '</tr><tr><th ' + td + '>' + f[3] + '</th>';
    for (i = 1; i <= n; i++) h += '<td ' + td + '>' + (i === hide ? Q : i * f[4]) + '</td>'; return h + '</tr></table>'; };
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, U3): the bars were opened for him; now the units table, one column a step: big to small, then small to big. */
  var reteach = function (sc, back) { var f = pick([F[0], F[4]]), n = 5, k = R(3, 5), k2 = R(2, 4);
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: a table!') + '<p class="hline">Each ' + f[0] + ' adds ' + f[4] + ' more ' + f[3] + '.</p>' + tab(f, n, k));
    PV.next('Show me', function () {
      PV.nextHint = ['Count by ' + f[4] + 's: ' + f[4] + ', ' + 2 * f[4] + ' ...', false];
      PV.ask(sc, { kind: 'pad', n: k * f[4], max: 3, say: 'Fill in the table.', show: tab(f, n, k), short: 'table ' + k + ' ' + f[1], keepDraw: function () { U3.show(f, k, { open: k }); },
        why: 'Each ' + f[0] + ' adds ' + f[4] + '. ' + k + ' × ' + f[4] + ' = <b>' + k * f[4] + '</b> ' + f[3] + '.' }, 'learn', function (ok) {
        PV.nextHint = ['Find ' + k2 * f[4] + ' in the ' + f[3] + ' row.', false];
        PV.ask(sc, { kind: 'pad', n: k2, max: 2, say: k2 * f[4] + ' ' + f[3] + '. How many ' + f[1] + '?', show: tab(f, k2, -1, k2), short: 'table up ' + k2 + ' ' + f[1], keepDraw: function () { U3.show(f, k2, { open: k2 }); },
          why: k2 + ' × ' + f[4] + ' = ' + k2 * f[4] + '. So ' + k2 * f[4] + ' ' + f[3] + ' = <b>' + k2 + '</b> ' + f[1] + '.' }, 'learn', back);
      });
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: U3.SCENE, reteach: reteach, grower: { label: 'Kiddush cups', slots: 20 }, id: 'g3-unit3', game: { game: 'cable-car', skill: 'MATH.MEAS.L05.01' },
    skill: 'I can change big units to small units, and small to big.', builds: 'times4: every times fact to 10 × 10', screens: S }); });
})();
