/* v2/app/g2-math/sub2.js: Grade 2 Math, subtract within 1,000 (from 1.0 MATH.OPS Grade 2 subtract within 1,000; game The Builders' Yard D4, MATH.OPS.L03.09).
   I can take away 3-digit numbers. Builds on sub1 (take away within 100) and add4 (add within 1,000).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Builders' Yard (D4)
   does the practice. The world of the unit: Reb Avraham's stone yard (yard2.js), the 3 bins: blocks of 100, stacks of 10, stones.
   Two ways, each a Watch me then a Together:
     open a stack: 352 − 127: 2 stones, he needs 7: open a stack: 12 − 7 = 5; then 4 − 2 stacks, 3 − 1 blocks: 225.
     across a zero: 403 − 157: no stacks to open; open a block (10 stacks), then a stack (10 stones): 246.
   Deepen: a story. The mistake taught head-on (check): 403 − 157 = 354 (he took the small number from the big one in each bin).
   Teach it again another way (L.reteach): count up from the small number to the big one.
   Game half: The Builders' Yard (MATH.OPS.L03.09, level D4). */
(function () {
  var R = PV.rnd, Q = '<span style="color:#e0452b">?</span>';
  var SEEN = ['352-127', '461-238', '403-157', '502-264'];
  var d = function (n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; };
  /* kind 1: open a stack (the tens are not 0); 2: across a zero (a has 0 tens and fewer ones than b) */
  var pair = function (kind) { for (var t = 0; ; t++) { var a, b;
    if (kind === 2) { a = R(2, 9) * 100 + R(0, 7); b = R(111, a - 100); } else { a = R(231, 989); b = R(111, a - 100); }
    var A = d(a), B = d(b); if (B[2] <= A[2] || !B[1] || !B[2]) continue; if (kind === 1 && (A[1] <= B[1] || !A[1])) continue; if (kind === 2 && A[1]) continue;
    if (SEEN.indexOf(a + '-' + b) < 0 || t > 50) return [a, b]; } };
  var why = function (a, b) { var A = d(a), B = d(b), z = !A[1];
    return (z ? 'No stacks. Open a block: 10 stacks. Open a stack: ' : 'Open a stack: ') + (A[2] + 10) + ' stones. ' + (A[2] + 10) + ' − ' + B[2] + ' = ' + (A[2] + 10 - B[2]) + '. <b>' + (a - b) + '</b> are left.'; };
  var sub = function (p, o) { o = o || {}; return Y2.sub3({ a: p[0], b: p[1], tags: o.tags, say: o.say || p[0] + ' − ' + p[1] + '. Load ' + p[1] + ' on the cart.', short: p[0] + ' − ' + p[1], why: why(p[0], p[1]) }); };
  var NM = ['Reb Avraham', 'Shimon', 'Yehuda', 'Moshe'];
  var I = {
    one: function () { return sub(pair(1)); },
    zero: function () { return sub(pair(2)); },
    story: function () { var p = pair(R(1, 2)), nm = NM[R(0, 3)]; return sub(p, { say: nm + ' has ' + p[0] + ' stones. He sends ' + p[1] + '.' }); },
    /* the usual mistake: in each bin he took the small number from the big one */
    oops: function () { var p = pair(2), a = p[0], b = p[1], A = d(a), B = d(b), bad = Math.abs(A[0] - B[0]) * 100 + Math.abs(A[1] - B[1]) * 10 + Math.abs(A[2] - B[2]), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + a + ' − ' + b + ' = ' + bad + '. What went wrong?', show: '<div class="num" style="text-align:center">' + a + ' − ' + b + ' = ' + bad + ' ?</div>',
        opts: ['He did ' + B[2] + ' − ' + A[2] + ' in the stones.', 'He added ' + a + ' and ' + b + ' together.', 'He took ' + (b + 100) + ' away from ' + a + '.'], right: 0, n: 'did ' + B[2] + ' − ' + A[2], short: 'oops ' + a + ' − ' + b,
        keepDraw: function () { Y2.mat({ rows: [A, null], tags: true }); },
        why: why(a, b).replace(/<b>(\d+)<\/b>/, '<b>$1</b>, not ' + bad) }; }
  };
  var LEVELS = [
    { name: 'Open a stack', n: 2, gen: function () { return I.one(); } },
    { name: 'Across a zero', n: 2, gen: function () { return I.zero(); } },
    { name: 'Stories', n: 2, gen: function (k) { return k ? I.zero() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.one(), I.zero(), I.oops(), I.story(), I.zero(), I.one()];
      ks = set.map(function (x) { return x.short.replace('oops ', ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: take away 3-digit numbers.') + '<p class="hline">Load the cart. What is left?</p>');
    Y2.mat({ rows: [[4, 0, 3], [0, 0, 0]], tags: true }); PV.next('Let\'s start');
  } });
  /* warm-up: take away within 100 (sub1) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(5, 9) * 10 + R(1, 4), b = R(1, 3) * 10 + R(5, 9);
    PV.ask(sc, { kind: 'pad', n: a - b, max: 2, say: 'Warm-up. ' + a + ' − ' + b + ' = ?', show: '<div class="num" style="text-align:center">' + a + ' − ' + b + ' = ' + Q + '</div>', short: a + ' − ' + b,
      why: 'Open a stack: ' + (a % 10 + 10) + ' − ' + b % 10 + ' = ' + (a % 10 + 10 - b % 10) + '. <b>' + (a - b) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>352 − 127</em>.', [{ rows: [[3, 5, 2], [0, 0, 0]], tags: true, line: '352 in the yard. Load 127.' },
      { rows: [[3, 4, 12], [0, 0, 0]], line: 'Only 2 stones. Open a stack: 12.' }, { rows: [[3, 4, 5], [0, 0, 7]], line: 'Load 7 stones. 5 are left.' },
      { rows: [[2, 2, 5], [1, 2, 7]], line: 'Load 2 stacks and 1 block.' }, { rows: [[2, 2, 5], [1, 2, 7]], tags: true, line: '<b>225</b> are left.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = sub([461, 238], { tags: true }); PV.nextHint = ['Only 1 stone. Open a stack first.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>403 − 157</em>.', [{ rows: [[4, 0, 3], [0, 0, 0]], tags: true, line: '403 in the yard. Load 157.' },
      { rows: [[4, 0, 3], [0, 0, 0]], line: 'I need stones. No stacks to open!' }, { rows: [[3, 10, 3], [0, 0, 0]], line: 'Open a block: 10 stacks.' },
      { rows: [[3, 9, 13], [0, 0, 0]], line: 'Open a stack: 13 stones.' }, { rows: [[2, 4, 6], [1, 5, 7]], line: 'Load 7 stones, 5 stacks, 1 block.' },
      { rows: [[2, 4, 6], [1, 5, 7]], tags: true, line: '<b>246</b> are left.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = sub([502, 264], { tags: true }); PV.nextHint = ['Open a block. Then open a stack.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can take away <em>3-digit</em> numbers!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Take away at home. Start with the ones.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): he loaded the cart; now he counts up from the small number to the big one (add2). */
  var reteach = function (sc, back) { var p = pair(2), a = p[0], b = p[1], t1 = Math.ceil(b / 100) * 100;
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: count up!') + '<p class="hline">' + a + ' − ' + b + ' is ' + b + ' + ? = ' + a + '.</p>');
    PV.next('Show me', function () {
      PV.nextHint = [b + ' to ' + t1 + ' is ' + (t1 - b) + '. Then to ' + a + '.', false];
      PV.ask(sc, { kind: 'pad', n: a - b, max: 3, say: b + ' + ? = ' + a, show: '<div class="num" style="text-align:center">' + b + ' + ' + Q + ' = ' + a + '</div>', short: 'up ' + b + ' to ' + a,
        keepDraw: function () { Y2.mat({ rows: [d(b), null], tags: true }); }, why: b + ' to ' + t1 + ' is ' + (t1 - b) + '. ' + t1 + ' to ' + a + ' is ' + (a - t1) + '. <b>' + (a - b) + '</b>.' }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-sub2', game: { game: 'yard', skill: 'MATH.OPS.L03.09' },
    skill: 'I can take away 3-digit numbers.', builds: 'sub1: take away within 100', screens: S }); });
})();
