/* v2/app/g2-math/add3.js: Grade 2 Math, add three numbers (from 1.0 MATH.OPS Grade 2 add up to four 2-digit numbers; game The Builders' Yard D6, MATH.OPS.L03.05).
   I can add three numbers. I find a ten first. Builds on add1 (add two 2-digit numbers) and fact2 (make a ten).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Builders' Yard (D6)
   does the practice. The world of the unit: Reb Avraham's stone yard (yard2.js). Three carts come in; the two whose stones make 10 come first.
   Two ways, each a Watch me then a Together:
     the ten is side by side: 14 + 16 + 23: 4 + 6 = 10: a new stack; then 23: 53.
     the ten is apart: 27 + 15 + 13: 7 + 3 = 10 (the first and the last cart); then 15: 55.
   Deepen: a story with three loads. The mistake taught head-on (check): he left out a number.
   Teach it again another way (L.reteach): two at a time: the ten pair first, then the last number.
   Game half: The Builders' Yard (MATH.OPS.L03.05, level D6). */
(function () {
  var R = PV.rnd, Q = '<span style="color:#e0452b">?</span>';
  var SEEN = ['14+16+23', '21+19+34', '27+15+13', '32+24+18'];
  /* x, y make a ten in the ones; z does not with either; apart: the pair is not side by side */
  var trio = function (apart) { for (var t = 0; ; t++) { var u = R(1, 9), x = R(1, 3) * 10 + u, y = R(1, 3) * 10 + 10 - u, z = R(11, 39);
    if (!(z % 10) || !((x + z) % 10) || !((y + z) % 10) || x + y + z > 99) continue;
    var o = apart ? (R(0, 1) ? [x, z, y] : [y, z, x]) : (R(0, 1) ? [x, y, z] : [z, x, y]); if (SEEN.indexOf(o.join('+')) < 0 || t > 50) return o; } };
  var pairOf = function (N) { return [[0, 1], [0, 2], [1, 2]].filter(function (q) { return (N[q[0]] + N[q[1]]) % 10 === 0; })[0]; };
  var why = function (N) { var p = pairOf(N), l = 3 - p[0] - p[1], a = N[p[0]], b = N[p[1]];
    return a % 10 + ' + ' + b % 10 + ' = 10. ' + a + ' + ' + b + ' = ' + (a + b) + '. ' + (a + b) + ' + ' + N[l] + ' = <b>' + (a + b + N[l]) + '</b>.'; };
  var add = function (N, o) { o = o || {}; return Y2.trio({ nums: N, tags: o.tags, say: o.say || N.join(' + ') + '. Find a ten.', short: N.join(' + '), why: why(N) }); };
  var NM = ['Reb Avraham', 'Shimon', 'Yehuda'];
  var I = {
    side: function () { return add(trio(false)); },
    apart: function () { return add(trio(true)); },
    story: function () { var N = trio(R(0, 1) === 1), nm = NM[R(0, 2)]; return add(N, { say: nm + ' gets 3 loads: ' + N.join(', ') + '.' }); },
    /* the usual mistake: he left out a number */
    oops: function () { var N = trio(R(0, 1) === 1), k = R(0, 2), z = N[k], rest = N.filter(function (v, i) { return i !== k; }), bad = rest[0] + rest[1], nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says it is ' + bad + '. What went wrong?', show: '<div class="num" style="text-align:center">' + N.join(' + ') + ' = ' + bad + ' ?</div>',
        opts: ['He left out ' + z + '.', 'He took ' + z + ' away from the rest.', 'He added ' + z + ' two times.'], right: 0, n: 'left out ' + z, short: 'oops ' + N.join(' + '),
        keepDraw: function () { Y2.showCarts({ yard: [0, 0], carts: N.map(function (v) { return [Math.floor(v / 10), v % 10]; }), tags: true }); },
        why: 'All 3 numbers: ' + why(N).replace(/<b>(\d+)<\/b>/, '<b>$1</b>, not ' + bad) }; }
  };
  var LEVELS = [
    { name: 'Find a ten', n: 2, gen: function () { return I.side(); } },
    { name: 'Look for the ten', n: 2, gen: function () { return I.apart(); } },
    { name: 'Stories', n: 2, gen: function (k) { return k ? I.apart() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.side(), I.apart(), I.oops(), I.story(), I.apart(), I.side()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  var C = function (N) { return N.map(function (v) { return [Math.floor(v / 10), v % 10]; }); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: add three numbers.') + '<p class="hline">Find 2 that make a ten.</p>');
    Y2.showCarts({ yard: [0, 0], carts: C([14, 16, 23]), tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: make a ten (fact2) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var u = R(2, 8);
    PV.ask(sc, { kind: 'pad', n: 10 - u, max: 1, say: 'Warm-up. ' + u + ' + ? = 10', show: '<div class="num" style="text-align:center">' + u + ' + ' + Q + ' = 10</div>', short: u + ' + ? = 10',
      why: u + ' + ' + (10 - u) + ' = 10: <b>' + (10 - u) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>14 + 16 + 23</em>.', [{ yard: [0, 0], carts: C([14, 16, 23]), tags: true, line: '4 + 6 = 10. A ten!' },
      { yard: [2, 10], carts: [null, null, [2, 3]], glow: true, line: 'Bring 14 and 16 first.' }, { yard: [3, 0], carts: [null, null, [2, 3]], fresh: [2, null], line: '10 stones make a stack: 30.' },
      { yard: [5, 3], carts: [null, null, null], tags: true, line: '30 + 23 = <b>53</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = add([21, 19, 34], { tags: true }); PV.nextHint = ['1 + 9 = 10. Tap those 2 carts.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>27 + 15 + 13</em>.', [{ yard: [0, 0], carts: C([27, 15, 13]), tags: true, line: '7 + 5? No. 7 + 3 = 10!' },
      { yard: [3, 10], carts: [null, [1, 5], null], glow: true, line: 'Bring 27 and 13 first.' }, { yard: [4, 0], carts: [null, [1, 5], null], fresh: [3, null], line: 'A new stack: 40.' },
      { yard: [5, 5], carts: [null, null, null], tags: true, line: '40 + 15 = <b>55</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = add([32, 24, 18], { tags: true }); PV.nextHint = ['2 + 8 = 10. Cart 1 and cart 3.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can add <em>three</em> numbers!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Add 3 numbers at home. Find 2 that make a ten first.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): the carts came in; now two at a time on paper: the ten pair, then the last number. */
  var reteach = function (sc, back) { var N = trio(true), p = pairOf(N), a = N[p[0]], b = N[p[1]], l = N[3 - p[0] - p[1]];
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>.') + '<p class="hline">Add 2 numbers. Then the last one.</p>' + '<p class="hline">' + N.join(' + ') + '. Add ' + a + ' + ' + b + ' first.</p>');
    PV.next('Show me', function () {
      PV.nextHint = [a % 10 + ' + ' + b % 10 + ' = 10.', false];
      PV.ask(sc, { kind: 'pad', n: a + b, max: 2, say: a + ' + ' + b + ' = ?', show: '<div class="num" style="text-align:center">' + a + ' + ' + b + ' = ' + Q + '</div>', short: 'pair ' + a + ' + ' + b, why: a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' }, 'learn', function () {
        PV.nextHint = ['Stacks, then stones.', false];
        PV.ask(sc, { kind: 'pad', n: a + b + l, max: 2, say: (a + b) + ' + ' + l + ' = ?', show: '<div class="num" style="text-align:center">' + (a + b) + ' + ' + l + ' = ' + Q + '</div>', short: 'last ' + (a + b) + ' + ' + l, why: (a + b) + ' + ' + l + ' = <b>' + (a + b + l) + '</b>.' }, 'learn', back);
      });
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-add3', game: { game: 'yard', skill: 'MATH.OPS.L03.05' },
    skill: 'I can add three numbers. I find a ten first.', builds: 'add1: add two 2-digit numbers', screens: S }); });
})();
