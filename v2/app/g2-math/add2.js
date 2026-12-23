/* v2/app/g2-math/add2.js: Grade 2 Math, count up to find the missing part (from 1.0 MATH.OPS Grade 2 count up; game The Builders' Yard D5, MATH.OPS.L03.08).
   I can count up to find how many more. Builds on sub1 (take away a 2-digit number) and pv4 (10 more).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Builders' Yard (D5)
   does the practice. The world of the unit: Reb Avraham's stone yard (yard2.js).
   Two ways, each a Watch me then a Together:
     to a ten: 47 to 80: 3 stones make 50, then 3 stacks make 80: 33 more.
     to any number: 36 to 82: 4 stones make 40, 4 stacks make 80, 2 stones make 82: 46 more.
   Deepen: a story (he needs s, he has a). The mistake taught head-on (check): one stack too many (47 to 80 is 43).
   Teach it again another way (L.reteach): take away: s − a on the cart (sub1), the same answer.
   Game half: The Builders' Yard (MATH.OPS.L03.08, level D5). */
(function () {
  var R = PV.rnd, Q = '<span style="color:#e0452b">?</span>';
  var SEEN = ['47-80', '43-70', '36-82', '28-75'];
  var ten = function () { for (var t = 0; ; t++) { var a = R(21, 68); if (!(a % 10)) continue; var s = (Math.ceil(a / 10) + R(1, 3)) * 10; if (s <= 90 && (SEEN.indexOf(a + '-' + s) < 0 || t > 50)) return [a, s]; } };
  var any = function () { for (var t = 0; ; t++) { var a = R(21, 64), s = R(a + 15, 96); if (!(a % 10) || !(s % 10) || s % 10 === a % 10) continue; if (SEEN.indexOf(a + '-' + s) < 0 || t > 50) return [a, s]; } };
  var why = function (a, s) { var t = Math.ceil(a / 10) * 10, st = Math.floor(s / 10) * 10, parts = [];
    if (t > a) parts.push(a + ' to ' + t + ' is ' + (t - a)); if (st > t) parts.push(t + ' to ' + st + ' is ' + (st - t)); if (s > st) parts.push(st + ' to ' + s + ' is ' + (s - st));
    return parts.join('. ') + '. In all: <b>' + (s - a) + '</b>.'; };
  var up = function (p, o) { o = o || {}; var a = p[0], s = p[1]; return Y2.up({ a: a, s: s, tags: o.tags, say: o.say || a + ' + ? = ' + s + '. Fill the yard.', short: a + ' to ' + s, why: why(a, s) }); };
  var NM = ['Reb Avraham', 'Shimon', 'Yehuda', 'Moshe'];
  var I = {
    ten: function (t) { return up(ten(), { tags: t }); },
    any: function (t) { return up(any(), { tags: t }); },
    story: function () { var p = any(), nm = NM[R(0, 3)]; return up(p, { say: nm + ' needs ' + p[1] + ' stones. He has ' + p[0] + '.' }); },
    /* the usual mistake: one stack too many (he counted the ten he started from) */
    oops: function () { var p = ten(), a = p[0], s = p[1], d = s - a, k = Math.floor(d / 10), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + a + ' + ' + (d + 10) + ' = ' + s + '. What went wrong?', show: '<div class="num" style="text-align:center">' + a + ' + ' + (d + 10) + ' = ' + s + ' ?</div>',
        opts: ['He put ' + (k + 1) + ' stacks, not ' + k + '.', 'He took ' + a + ' away from ' + s + ' stones.', 'He added ' + a + ' and ' + s + ' together.'], right: 0, n: (k + 1) + ' stacks', short: 'oops ' + a + ' to ' + s,
        keepDraw: function () { Y2.show({ yard: [Math.floor(s / 10), 0], cart: null, tags: true }); },
        why: why(a, s).replace('<b>' + d + '</b>', '<b>' + d + '</b>, not ' + (d + 10)) }; }
  };
  var LEVELS = [
    { name: 'To a ten', n: 2, gen: function () { return I.ten(); } },
    { name: 'To any number', n: 2, gen: function () { return I.any(); } },
    { name: 'Stories', n: 2, gen: function (k) { return k ? I.any() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.ten(), I.any(), I.oops(), I.story(), I.any(), I.ten()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: how many more stones?') + '<p class="hline">Count up from the yard.</p>');
    Y2.show({ yard: [4, 7], cart: null, tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: to the next ten (fact2: make a ten) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(2, 8) * 10 + R(1, 9), t = Math.ceil(a / 10) * 10;
    PV.ask(sc, { kind: 'pad', n: t - a, max: 2, say: 'Warm-up. ' + a + ' + ? = ' + t, show: '<div class="num" style="text-align:center">' + a + ' + ' + Q + ' = ' + t + '</div>', short: a + ' to ' + t,
      keepDraw: function () { Y2.show({ yard: [Math.floor(a / 10), a % 10], cart: null, tags: true }); }, why: a % 10 + ' + ' + (t - a) + ' = 10: <b>' + (t - a) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>47 + ? = 80</em>.', [{ yard: [4, 7], cart: null, tags: true, line: '47 in the yard. I need 80.' },
      { yard: [5, 0], cart: null, tags: true, fresh: [4, null], line: '3 stones make 50.' }, { yard: [8, 0], cart: null, tags: true, fresh: [5, null], line: '3 stacks make 80.' },
      { yard: [8, 0], cart: null, tags: true, line: '3 + 30 = <b>33</b> more.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = up([43, 70], { tags: true }); PV.nextHint = ['7 stones make 50. Then 2 stacks make 70.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>36 + ? = 82</em>.', [{ yard: [3, 6], cart: null, tags: true, line: '36 in the yard. I need 82.' },
      { yard: [4, 0], cart: null, tags: true, fresh: [3, null], line: '4 stones make 40.' }, { yard: [8, 0], cart: null, tags: true, fresh: [4, null], line: '4 stacks make 80.' },
      { yard: [8, 2], cart: null, tags: true, fresh: [null, 0], line: '2 stones make 82.' }, { yard: [8, 2], cart: null, tags: true, line: '4 + 40 + 2 = <b>46</b> more.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = up([28, 75], { tags: true }); PV.nextHint = ['To 30. Then to 70. Then to 75.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can <em>count up</em>!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'You have 46 cents. A treat costs 60 cents. How much more?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): he counted up; now he takes away s − a on the cart: the same answer. */
  var reteach = function (sc, back) { var p = ten(), a = p[0], s = p[1];
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: take away!') + '<p class="hline">' + a + ' + ? = ' + s + ' is ' + s + ' − ' + a + '.</p>');
    PV.next('Show me', function () {
      PV.nextHint = ['Load ' + a + '. Open a stack if you need.', false];
      PV.ask(sc, Y2.sub({ a: s, b: a, tags: true, say: s + ' − ' + a + '. Load ' + a + ' on the cart.', short: 'take ' + s + ' − ' + a, why: s + ' − ' + a + ' = <b>' + (s - a) + '</b>. So ' + a + ' + ' + (s - a) + ' = ' + s + '.' }), 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-add2', game: { game: 'yard', skill: 'MATH.OPS.L03.08' },
    skill: 'I can count up to find how many more.', builds: 'sub1: take away a 2-digit number', screens: S }); });
})();
