/* v2/app/g2-math/sub1.js: Grade 2 Math, subtract within 100 (from 1.0 MATH.OPS Grade 2 subtract within 100; game The Builders' Yard D2, MATH.OPS.L03.07).
   I can take away a 2-digit number. Builds on add1 (add two 2-digit numbers) and pv4 (10 less).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Builders' Yard (D2)
   does the practice. The world of the unit: Reb Avraham's stone yard (yard2.js): a stack of 10 stones is a ten, one stone is a one.
   Two ways, each a Watch me then a Together:
     no stack to open: 58 − 23: load 2 stacks and 3 stones on the cart: 35 are left.
     open a stack: 52 − 27: only 2 stones, he needs 7; open a stack: 12 stones; load 7 and 2 stacks: 25 are left.
   Deepen: a story. The mistake taught head-on (check): 52 − 27 = 35 (he did 7 − 2 in the stones).
   Teach it again another way (L.reteach): take away the tens, then the ones, as two short steps.
   Game half: The Builders' Yard (MATH.OPS.L03.07, level D2). */
(function () {
  var R = PV.rnd, Q = '<span style="color:#e0452b">?</span>';
  var SEEN = ['58-23', '67-34', '52-27', '63-38'];
  var pair = function (brk) { for (var t = 0; ; t++) { var a = R(31, 98), b = R(11, a - 10); if (b < 11 || a % 10 === b % 10) continue;
    if ((a % 10 < b % 10) === brk && (SEEN.indexOf(a + '-' + b) < 0 || t > 50)) return [a, b]; } };
  var why = function (a, b) { var br = a % 10 < b % 10;
    return (br ? 'Open a stack: ' + (a % 10 + 10) + ' stones. ' + (a % 10 + 10) + ' − ' + b % 10 + ' = ' + (a % 10 + 10 - b % 10) + '. Stacks: ' + (Math.floor(a / 10) - 1) + ' − ' + Math.floor(b / 10) + '.'
      : 'Stones: ' + a % 10 + ' − ' + b % 10 + ' = ' + (a % 10 - b % 10) + '. Stacks: ' + Math.floor(a / 10) + ' − ' + Math.floor(b / 10) + '.') + ' <b>' + (a - b) + '</b> are left.'; };
  var sub = function (p, o) { o = o || {}; var a = p[0], b = p[1]; return Y2.sub({ a: a, b: b, tags: o.tags, say: o.say || a + ' − ' + b + '. Load ' + b + ' on the cart.', short: a + ' − ' + b, why: why(a, b) }); };
  var NM = ['Reb Avraham', 'Shimon', 'Yehuda', 'Moshe'];
  var I = {
    plain: function (t) { return sub(pair(false), { tags: t }); },
    brk: function (t) { return sub(pair(true), { tags: t }); },
    story: function () { var p = pair(true), nm = NM[R(0, 3)]; return sub(p, { say: nm + ' has ' + p[0] + ' stones. He sends ' + p[1] + '.' }); },
    /* the usual mistake: he took the small stone number from the big one (7 − 2, not 12 − 7) */
    oops: function () { var p = pair(true), a = p[0], b = p[1], oa = a % 10, ob = b % 10, bad = (Math.floor(a / 10) - Math.floor(b / 10)) * 10 + ob - oa, nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + a + ' − ' + b + ' = ' + bad + '. What went wrong?', show: '<div class="num" style="text-align:center">' + a + ' − ' + b + ' = ' + bad + ' ?</div>',
        opts: ['He did ' + ob + ' − ' + oa + ' in the stones.', 'He added ' + a + ' and ' + b + ' together.', 'He took ' + (b + 10) + ' stones away from ' + a + '.'], right: 0, n: 'did ' + ob + ' − ' + oa, short: 'oops ' + a + ' − ' + b,
        keepDraw: function () { Y2.show({ yard: [Math.floor(a / 10), oa], cart: [0, 0], tags: true }); },
        why: 'Only ' + oa + ' stones. Open a stack: ' + (oa + 10) + ' − ' + ob + ' = ' + (oa + 10 - ob) + '. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>, not ' + bad + '.' }; }
  };
  var LEVELS = [
    { name: 'Load the cart', n: 2, gen: function () { return I.plain(); } },
    { name: 'Open a stack', n: 2, gen: function () { return I.brk(); } },
    { name: 'Stories', n: 2, gen: function (k) { return k ? I.brk() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.plain(), I.brk(), I.oops(), I.story(), I.brk(), I.plain()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: take stones away.') + '<p class="hline">Load the cart. What is left?</p>');
    Y2.show({ yard: [3, 5], cart: [2, 1], tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: 10 less (pv4) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(3, 8) * 10 + R(1, 9);
    PV.ask(sc, { kind: 'pad', n: a - 10, max: 2, say: 'Warm-up. ' + a + ' − 10 = ?', show: '<div class="num" style="text-align:center">' + a + ' − 10 = ' + Q + '</div>', short: a + ' − 10',
      keepDraw: function () { Y2.show({ yard: [Math.floor(a / 10), a % 10], cart: null, tags: true }); }, why: 'One stack less: <b>' + (a - 10) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>58 − 23</em>.', [{ yard: [5, 8], cart: [0, 0], tags: true, line: '58 in the yard. Load 23.' },
      { yard: [3, 8], cart: [2, 0], line: 'Load 2 stacks.' }, { yard: [3, 5], cart: [2, 3], line: 'Load 3 stones.' },
      { yard: [3, 5], cart: [2, 3], tags: true, line: '3 stacks and 5 stones are left: <b>35</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = sub([67, 34], { tags: true }); PV.nextHint = ['Load 3 stacks and 4 stones. Then Done.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>52 − 27</em>.', [{ yard: [5, 2], cart: [0, 0], tags: true, line: '52 in the yard. Load 27.' },
      { yard: [5, 2], cart: [0, 0], line: 'Only 2 stones. I need 7.' }, { yard: [4, 12], cart: [0, 0], fresh: [null, 2], line: 'Open a stack: 12 stones.' },
      { yard: [4, 5], cart: [0, 7], line: 'Load 7 stones. 5 are left.' }, { yard: [2, 5], cart: [2, 7], line: 'Load 2 stacks.' },
      { yard: [2, 5], cart: [2, 7], tags: true, line: '<b>25</b> are left.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = sub([63, 38], { tags: true }); PV.nextHint = ['Only 3 stones. Open a stack first.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can take away <em>2-digit</em> numbers!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Take away at home. Take the tens. Then the ones.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): he loaded stones on the cart; now two short steps: take the tens, then the ones. */
  var reteach = function (sc, back) { var p = pair(true), a = p[0], b = p[1], tb = Math.floor(b / 10) * 10, mid = a - tb;
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: tens, then ones!') + '<p class="hline">' + a + ' − ' + b + '. Take ' + tb + '. Then ' + b % 10 + '.</p>');
    PV.next('Show me', function () {
      PV.nextHint = [tb === 10 ? 'Take away 1 stack.' : 'Take away ' + tb / 10 + ' stacks.', false];
      PV.ask(sc, { kind: 'pad', n: mid, max: 2, say: a + ' − ' + tb + ' = ?', show: '<div class="num" style="text-align:center">' + a + ' − ' + tb + ' = ' + Q + '</div>', short: 'tens ' + a + ' − ' + tb,
        keepDraw: function () { Y2.show({ yard: [Math.floor(a / 10), a % 10], cart: null, tags: true }); }, why: a + ' − ' + tb + ' = <b>' + mid + '</b>.' }, 'learn', function () {
        PV.nextHint = ['Open a stack if you need to.', false];
        PV.ask(sc, { kind: 'pad', n: a - b, max: 2, say: mid + ' − ' + b % 10 + ' = ?', show: '<div class="num" style="text-align:center">' + mid + ' − ' + b % 10 + ' = ' + Q + '</div>', short: 'ones ' + mid + ' − ' + b % 10,
          keepDraw: function () { Y2.show({ yard: [Math.floor(mid / 10), mid % 10], cart: null, tags: true }); }, why: mid + ' − ' + b % 10 + ' = <b>' + (a - b) + '</b>.' }, 'learn', back);
      });
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-sub1', game: { game: 'yard', skill: 'MATH.OPS.L03.07' },
    skill: 'I can take away a 2-digit number.', builds: 'add1: add two 2-digit numbers', screens: S }); });
})();
