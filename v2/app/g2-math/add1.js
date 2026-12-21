/* v2/app/g2-math/add1.js: Grade 2 Math, add within 100 (from 1.0 MATH.OPS Grade 2 add within 100; game The Builders' Yard D1, MATH.OPS.L03.01).
   I can add two 2-digit numbers. Builds on pv4 (10 more, 10 less) and fact2 (make a ten).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Builders' Yard (D1)
   does the practice. The world of the unit: Reb Avraham's stone yard (yard2.js): a stack of 10 stones is a ten, one stone is a one.
   Two ways, each a Watch me then a Together:
     no new stack: 24 + 13: stacks with stacks (2 + 1 = 3), stones with stones (4 + 3 = 7): 37.
     a new stack: 38 + 25: 8 + 5 = 13 stones; 10 of them make a new stack: 63.
   Deepen: a story with bigger numbers. The mistake taught head-on (check): 38 + 25 = 53 (he lost the new stack).
   Teach it again another way (L.reteach): the place-value mat (kind build): trays and ones, trade 10 ones for a tray.
   Game half: The Builders' Yard (MATH.OPS.L03.01, level D1). */
(function () {
  var R = PV.rnd, H = PV.hto, Q = '<span style="color:#e0452b">?</span>';
  var SEEN = ['24+13', '32+15', '38+25', '47+26'];
  var pair = function (trade) { for (var t = 0; ; t++) { var a = R(12, 68), b = R(11, 89 - a); if (b < 11) continue; var tr = a % 10 + b % 10 >= 10;
    if (tr === trade && a + b <= 99 && (SEEN.indexOf(a + '+' + b) < 0 || t > 50)) return [a, b]; } };
  var why = function (a, b) { var o = a % 10 + b % 10, t = Math.floor(a / 10) + Math.floor(b / 10);
    return 'Stacks: ' + Math.floor(a / 10) + ' + ' + Math.floor(b / 10) + ' = ' + t + '. Stones: ' + a % 10 + ' + ' + b % 10 + ' = ' + o + '.' + (o >= 10 ? ' 10 stones make a new stack.' : '') + ' <b>' + (a + b) + '</b>.'; };
  var add = function (p, o) { o = o || {}; var a = p[0], b = p[1]; return Y2.add({ a: a, b: b, tags: o.tags, say: o.say || a + ' + ' + b + '. Bring the stones in.', short: a + ' + ' + b, why: why(a, b) }); };
  var NM = ['Reb Avraham', 'Shimon', 'Yehuda', 'Moshe'];
  var I = {
    plain: function (t) { return add(pair(false), { tags: t }); },
    trade: function (t) { return add(pair(true), { tags: t }); },
    story: function () { var p = pair(true), nm = NM[R(0, 3)]; return add(p, { say: nm + ' has ' + p[0] + ' stones. ' + p[1] + ' more come.' }); },
    /* the usual mistake: he lost the new stack */
    oops: function () { var p = pair(true), a = p[0], b = p[1], o = a % 10 + b % 10, nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + a + ' + ' + b + ' = ' + (a + b - 10) + '. What went wrong?', show: '<div class="num" style="text-align:center">' + a + ' + ' + b + ' = ' + (a + b - 10) + ' ?</div>',
        opts: ['He lost the ten in ' + o + '.', 'He added ' + b + ' and 10 more.', 'He took ' + b + ' away from ' + a + '.'], right: 0, n: 'lost the ten', short: 'oops ' + a + ' + ' + b,
        keepDraw: function () { Y2.show({ yard: [Math.floor(a / 10) + Math.floor(b / 10), o], cart: [0, 0], glow: true }); },
        why: a % 10 + ' + ' + b % 10 + ' = ' + o + ' stones: 10 of them make a new stack. ' + a + ' + ' + b + ' = <b>' + (a + b) + '</b>, not ' + (a + b - 10) + '.' }; }
  };
  var LEVELS = [
    { name: 'Stacks and stones', n: 2, gen: function (k) { return I.plain(!k); } },
    { name: 'A new stack', n: 2, gen: function (k) { return I.trade(!k); } },
    { name: 'Stories', n: 2, gen: function (k) { return k ? I.trade() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.plain(), I.trade(), I.oops(), I.story(), I.trade(), I.plain()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: add two numbers with stones.') + '<p class="hline">A stack has 10 stones.</p>');
    Y2.show({ yard: [3, 8], cart: [2, 5], tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: 10 more (pv4) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(2, 7) * 10 + R(1, 9);
    PV.ask(sc, { kind: 'pad', n: a + 10, max: 2, say: 'Warm-up. ' + a + ' + 10 = ?', show: '<div class="num" style="text-align:center">' + a + ' + 10 = ' + Q + '</div>', short: a + ' + 10',
      keepDraw: function () { Y2.show({ yard: [Math.floor(a / 10), a % 10], cart: [1, 0], tags: true }); }, why: 'One more stack: <b>' + (a + 10) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me add <em>24 + 13</em>.', [{ yard: [2, 4], cart: [1, 3], tags: true, line: '24 in the yard. 13 on the cart.' },
      { yard: [3, 4], cart: [0, 3], fresh: [2, null], line: 'Stacks with stacks: 2 + 1 = 3.' }, { yard: [3, 7], cart: [0, 0], fresh: [null, 4], line: 'Stones with stones: 4 + 3 = 7.' },
      { yard: [3, 7], cart: [0, 0], tags: true, line: '3 stacks and 7 stones: <b>37</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = add([32, 15], { tags: true }); PV.nextHint = ['Tap the stack. Then the stones.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me add <em>38 + 25</em>.', [{ yard: [3, 8], cart: [2, 5], tags: true, line: '38 in the yard. 25 on the cart.' },
      { yard: [5, 8], cart: [0, 5], line: 'Stacks: 3 + 2 = 5.' }, { yard: [5, 13], cart: [0, 0], glow: true, fresh: [null, 8], line: 'Stones: 8 + 5 = 13. Too many!' },
      { yard: [6, 3], cart: [0, 0], fresh: [5, null], line: '10 stones make a new stack.' }, { yard: [6, 3], cart: [0, 0], tags: true, line: '6 stacks and 3 stones: <b>63</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = add([47, 26], { tags: true }); PV.nextHint = ['13 stones. Make a stack of 10.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can add <em>2-digit</em> numbers!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Add 2 numbers at home. Add the tens. Then the ones.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): the stones moved in the yard; now the place-value mat: trays of 10 and ones. */
  var reteach = function (sc, back) { var p = pair(true), a = p[0], b = p[1];
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: the mat!') + '<p class="hline">A tray holds 10.</p>');
    PV.next('Show me', function () {
      PV.nextHint = ['Put ' + Math.floor(b / 10) + ' trays and ' + b % 10 + ' ones.', false];
      PV.ask(sc, { kind: 'build', n: a + b, start: H(a), bins: [0, 1, 1], counts: true, say: 'This is ' + a + '. Add ' + b + '.', short: 'mat ' + a + ' + ' + b, why: why(a, b) }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-add1', game: { game: 'yard', skill: 'MATH.OPS.L03.01' },
    skill: 'I can add two 2-digit numbers.', builds: 'pv4: 10 more and 10 less', screens: S }); });
})();
