/* v2/app/g4-math/efr5.js: Grade 4 Math, equal fractions, and comparing fractions with different bottoms
   (program.json Level 4 "Equivalent fractions; compare and order", MATH.FRAC.L05.01; 4.NF.A.1-2).
   I can find the same fraction with a new name, and compare fractions with different bottoms.
   Builds on g3-math/frac3b (equal fractions) and frac3d (compare with the same bottom).
   TEACH, PRACTICE, DEEPEN (seat L-45-G4FRAC, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks;
   The River Run level W1 (steer to equal fractions on the river ropes) does the practice. One model in both: the rope across the river.
   The unit world (rope.js): the River Run's dock, a rope of floats across the water; posts at 0 and 1, a float at every equal part.
   Way 1, same place, new name: the rope is cut again into smaller parts (the old cut stays as gold marks); the place does not move,
   so 2/3 sits on the 4th float of sixths: 2/3 = 4/6 (3 × 2 = 6, so 2 × 2 = 4). He taps the float under the gold mark.
   Way 2, compare: put the first fraction on the rope of the second one's bottom; then the one farther along is more.
   The mistake taught head-on (in the check): Eli adds 1 to the top and the bottom (1/2 = 2/3); he finds where 1/2 really is.
   Teach it again, another way (L.reteach): count the floats: half of 8 floats is 4, so 1/2 = 4/8; then a fresh try.
   Art: game-river-open-3 (the scene, from the River Run), the River Run cargo cut-outs (the grower on the quay). The rope, the
   floats and the boat are drawn as clean interface over the water: they are the number line he works on. */
(function () {
  var R = PV.rnd, B = RO.big;
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  var END = { pic: '/pics/game-river-timber-yard.webp', alt: 'A timber yard on the river bank among pine hills, with the river boat at its small dock' };
  /* [a, b, d]: a/b, and d a multiple of b, at most 12 */
  var PAIRS = [[1, 2, 4], [1, 2, 6], [1, 2, 8], [1, 2, 10], [1, 2, 12], [1, 3, 6], [2, 3, 6], [2, 3, 12], [1, 3, 12], [1, 4, 8], [3, 4, 8], [3, 4, 12], [1, 4, 12], [2, 5, 10], [3, 5, 10], [4, 5, 10], [1, 6, 12], [5, 6, 12]];
  var why1 = function (a, b, d) { var k = d / b; return b + ' × ' + k + ' = ' + d + ', so ' + a + ' × ' + k + ' = ' + a * k + '. <b>' + a + '/' + b + ' = ' + a * k + '/' + d + '</b>. Same place, new name.'; };
  var I = {
    /* tap the float that is the same place as a/b, on a rope cut in d */
    same: function (p, help) { p = p ? RO.fresh(function () { return p; }) : RO.fresh(function () { return PV.pick(PAIRS); }); var a = p[0], b = p[1], d = p[2];
      return RO.act({ W: 1, d: d, old: b, help: help, ans: a * d / b, say: a + '/' + b + ' = ?/' + d + '. Tap that float.', show: Q(a + '/' + b + ' = ?/' + d),
        line: 'The gold marks cut the rope in ' + b + '.', short: a + '/' + b + ' = ?/' + d, pay: 'Same place!', why: why1(a, b, d) }); },
    /* Eli's slip: he adds 1 to the top and the bottom */
    eli: function () { var p = PV.pick([[1, 2, 6], [1, 2, 8], [1, 3, 6], [2, 3, 12], [1, 4, 8], [1, 2, 10]]), a = p[0], b = p[1], d = p[2];
      return RO.act({ W: 1, d: d, old: b, ans: a * d / b, say: 'Eli says ' + a + '/' + b + ' = ' + (a + 1) + '/' + (b + 1) + '. Where is ' + a + '/' + b + ' really?', show: Q(a + '/' + b + ' = ?/' + d),
        short: 'Eli ' + a + '/' + b, pay: 'Fixed!', why: 'Adding 1 to both moves the place. Multiply both instead. ' + why1(a, b, d) }); },
    /* compare a1/b1 with a2/d: put a1/b1 on the d rope, then tap the sign */
    cmp: function (help) { var q = RO.fresh(function () { var b1 = PV.pick([2, 3, 4, 6]), k = b1 === 3 ? PV.pick([2, 4]) : R(2, Math.floor(12 / b1)), a1 = R(1, b1 - 1), a2; do { a2 = R(1, b1 * k - 1); } while (a2 === a1 * k && Math.random() < .7); return [b1, k, a1, a2]; }),
        b1 = q[0], k = q[1], d = b1 * k, a1 = q[2], a2 = q[3];
      var m = a1 * k, want = m > a2 ? '>' : m < a2 ? '<' : '=', word = m > a2 ? 'more than' : m < a2 ? 'less than' : 'the same as';
      return RO.act({ W: 1, d: d, old: b1, help: help, ans: m, flag: { k: a2, text: a2 + '/' + d }, say: 'Which is more, ' + a1 + '/' + b1 + ' or ' + a2 + '/' + d + '?', show: Q(a1 + '/' + b1 + '  ?  ' + a2 + '/' + d),
        line: 'Put ' + a1 + '/' + b1 + ' on this rope first.', qline: 'Put ' + a1 + '/' + b1 + ' on the rope. Then tap the sign.', short: a1 + '/' + b1 + ' ? ' + a2 + '/' + d, pay: a1 + '/' + b1 + ' ' + want + ' ' + a2 + '/' + d,
        then: { kind: 'sign', left: a1 + '/' + b1, right: a2 + '/' + d, want: want }, why: a1 + '/' + b1 + ' = ' + m + '/' + d + '. ' + m + '/' + d + ' is ' + word + ' ' + a2 + '/' + d + '. So <b>' + a1 + '/' + b1 + ' ' + want.replace('<', '&lt;').replace('>', '&gt;') + ' ' + a2 + '/' + d + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Same place, new name', n: 2, gen: function (k) { return I.same(PV.pick(PAIRS.filter(function (p) { return p[2] <= 8; })), k === 0); } },
    { name: 'Smaller parts', n: 2, gen: function () { return I.same(PV.pick(PAIRS.filter(function (p) { return p[2] > 8; }))); } },
    { name: 'Which is more?', n: 2, gen: function (k) { return I.cmp(k === 0); } }
  ];
  var checkSet = function () { return [I.same(), I.same(), I.eli(), I.cmp(), I.cmp(), I.same()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>same place, new name</em>.') + '<p class="hline">A rope crosses the river. Each float marks one equal part.</p>');
    RO.put({ W: 1, d: 4, labels: true, boat: 2, boatText: '2/4' }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var d = PV.pick([4, 5, 6, 8]), a = R(1, d - 1);
    PV.ask(sc, RO.act({ W: 1, d: d, ans: a, say: 'Warm-up. Tap ' + a + '/' + d + '.', show: Q(a + '/' + d), line: 'Count the floats from 0.', short: 'tap ' + a + '/' + d, why: 'Count ' + a + ' parts from 0: <b>' + a + '/' + d + '</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: same place', run: function (sc) {
    RO.watch(sc, 'Watch me: <em style="white-space:nowrap">2/3 = ?/6</em>.', [
      { line: 'The rope is cut in 3. The boat is at 2/3.', rope: { W: 1, d: 3, labels: true, boat: 2, boatText: '2/3' } },
      { line: 'Now cut each part in 2. That makes 6 parts.', rope: { W: 1, d: 6, old: 3, oldLabels: true, labels: true, ghost: 4 } },
      { line: 'The boat does not move. It is on 4/6.', rope: { W: 1, d: 6, old: 3, oldLabels: true, labels: true, boat: 4, boatText: '4/6' } },
      { line: '3 × 2 = 6. So 2 × 2 = 4. <b>2/3 = 4/6</b>.', rope: { W: 1, d: 6, old: 3, labels: true, boat: 4, boatText: '2/3 = 4/6' } }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the gold mark. Tap the float under it.', false]; PV.ask(sc, I.same(PV.pick([[1, 2, 8], [3, 4, 8], [2, 3, 12], [1, 3, 6]]), true), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: which is more', run: function (sc) {
    RO.watch(sc, 'Watch me: <em>3/4 or 5/8</em>?', [
      { line: 'The flag is at 5/8.', rope: { W: 1, d: 8, labels: true, flag: { k: 5, text: '5/8' } } },
      { line: 'Where is 3/4? Fourths are the gold marks.', rope: { W: 1, d: 8, old: 4, oldLabels: true, labels: true, flag: { k: 5, text: '5/8' } } },
      { line: '4 × 2 = 8, so 3 × 2 = 6. 3/4 = 6/8.', rope: { W: 1, d: 8, old: 4, labels: true, flag: { k: 5, text: '5/8' }, boat: 6, boatText: '6/8' } },
      { line: '6/8 is past 5/8. So <b>3/4 &gt; 5/8</b>.', rope: { W: 1, d: 8, labels: true, flag: { k: 5, text: '5/8' }, boat: 6, boatText: '3/4 > 5/8' } }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put the first one on the rope. Then compare.', false]; PV.ask(sc, I.cmp(true), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Same place, <em>new name</em>!', pic: END.pic, alt: END.alt, title: 'The ropes are ready', home: 'Fold a paper in 2, then in 4. Show 1/2 = 2/4.' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: count the floats. Half of 8 floats is 4, so 1/2 = 4/8. Then a fresh try. */
  var reteach = function (sc, back) {
    RO.watch(sc, 'Let\'s see it <em>another way</em>.', [
      { line: '1/2 is the middle of the rope.', rope: { W: 1, d: 2, labels: true, boat: 1, boatText: '1/2' } },
      { line: 'Cut the rope in 8. Count to the middle.', rope: { W: 1, d: 8, old: 2, labels: true, ghost: 4 } },
      { line: '1, 2, 3, 4 floats. <b>1/2 = 4/8</b>.', rope: { W: 1, d: 8, old: 2, labels: true, boat: 4, boatText: '1/2 = 4/8' } },
      { line: 'Each half is cut in 4. 1 × 4 = 4, 2 × 4 = 8.', rope: { W: 1, d: 8, labels: true, boat: 4, boatText: '4/8' } },
      { line: 'To compare, put both on one rope. Farther is more.', rope: { W: 1, d: 8, labels: true, flag: { k: 3, text: '3/8' }, boat: 4, boatText: '1/2 > 3/8' } }], 'Try again',
      function () { PV.ask(sc, I.same(PV.pick([[1, 2, 6], [1, 3, 12], [3, 4, 8]]), true), 'learn', function () { back(); }); }, true);
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: RO.SCENE, reteach: reteach, id: 'g4-efr5', skill: 'I can find the same fraction with a new name, and compare fractions with different bottoms.', builds: 'Equal fractions and comparing with the same bottom (Grade 3)', game: { game: 'river', skill: 'MATH.FRAC.L05.01', lv: 'W1' }, grower: { label: 'Cargo', slots: 16 }, screens: S }); });
})();
