/* v2/app/g2-math/len1.js: Grade 2 Math, length in inches (from 1.0 MATH.MEAS Grade 2 measure length; game Market Street m2-inch, MKT.LEN.L03).
   I can measure length in inches with a ruler. Builds on add2 (count up on a number line: a ruler is a number line).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Market Street (the ruler: inches) does the practice.
   The world of the unit: Market Street (mkt2.js), the ribbon shop. The ribbon and the ruler lie big on the shop counter in the scene (M2.measure,
   M2.cut, M2.longer; review 2026-12-21: the ruler in the card was too small), sized to the item, every number a big button.
   Three ways, each a Watch me then a Together:
     line up 0: slide the ruler so 0 is at the start of the ribbon, then tap where it ends.
     not at 0: the ribbon starts at 3; count the inches from the start to the end (9 - 3 = 6).
     how much longer: stretch blue to red; the inches you add (the game's m2-inch asks it too).
   Deepen: cut a ribbon to a length. The mistake taught head-on (check): he read the end number when it did not start at 0.
   Teach it again another way (L.reteach): hop the inches one by one from the start to the end.
   Game half: Market Street (MKT.LEN.L03, level m2-inch). */
(function () {
  var R = PV.rnd, U = 'inches';
  var I = {
    zero: function () { var n = R(2, 9); return M2.measure({ n: n, at: R(1, 2), short: '0-' + n, why: '0 at the start. It ends at ' + n + '. <b>' + n + ' ' + U + '</b>.' }); },
    off: function () { var s = R(1, 3), n = R(2, 9 - s); return M2.measure({ start: s, n: n, short: s + '-' + (s + n), why: 'It starts at ' + s + ' and ends at ' + (s + n) + '. ' + (s + n) + ' − ' + s + ' = <b>' + n + ' ' + U + '</b>.' }); },
    cut: function () { var n = R(3, 9); return M2.cut({ n: n, say: 'Cut a ribbon ' + n + ' inches long.', short: 'cut ' + n, why: 'Stretch it from 0 to ' + n + '. <b>' + n + ' ' + U + '</b>.' }); },
    longer: function () { var a = R(5, 9), b = R(2, a - 2); return M2.longer({ a: a, b: b, say: 'Make blue as long as red.', short: a + ' vs ' + b, why: 'From ' + b + ' to ' + a + ': red is <b>' + (a - b) + ' ' + U + '</b> longer.' }); },
    /* the usual mistake: he read the end number */
    oops: function () { var s = R(2, 3), n = R(3, 8 - s), e = s + n, nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says it is ' + e + ' inches. What went wrong?', keepDraw: function () { M2.rule({ N: Math.max(e + 1, 8), ro: 0, ribbons: [{ at: s, len: n }] }); },
        opts: ['It starts at ' + s + ', not 0. It is ' + n + '.', 'He counted the 0. It is ' + (e + 1) + '.', 'He must count from 1. It is ' + (e - 1) + '.'], right: 0, n: 'not at 0', short: 'oops ' + s + '-' + e,
        why: 'It starts at ' + s + '. ' + e + ' − ' + s + ' = <b>' + n + ' ' + U + '</b>, not ' + e + '.' }; }
  };
  var LEVELS = [
    { name: 'Measure', n: 2, gen: function (k) { return k ? I.cut() : I.zero(); } },
    { name: 'Not from 0', n: 2, gen: function (k) { return k ? I.zero() : I.off(); } },
    { name: 'How much longer', n: 2, gen: function (k) { return k ? I.off() : I.longer(); } }
  ];
  var prev1 = null;   /* a new check never starts with the question the last one started with */
  var checkSet = function () { var set, t = 0, ks; do { set = [I.zero(), I.off(), I.oops(), I.cut(), I.longer(), I.zero()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && (ks.some(function (x, i) { return ks.indexOf(x) !== i; }) || set[0].short === prev1)); prev1 = set[0].short; return set; };
  var rb = function (at, len, ro, glow, blue) { return { rule: { N: Math.max(at + len + 1, 8), ro: ro, glow: glow, ok: ro === at, ribbons: [{ at: at, len: len }].concat(blue ? [{ at: at, len: blue, color: '#2c6aad' }] : []) } }; };
  var st = function (o, line) { o.line = line; return o; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: measure ribbons in inches.') + '<p class="hline">0 at the start. It ends at 6: 6 inches.</p>'); M2.rule(rb(1, 6, 1, 6).rule); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(2, 4), b = a + R(3, 5), hp = []; for (var q = a; q < b; q++) hp.push(1);
    PV.ask(sc, { kind: 'pad', n: b - a, max: 2, say: 'Warm-up. How many hops from ' + a + ' to ' + b + '?', show: PV.hopline(a, b, 10, hp), short: 'wu', why: 'From ' + a + ' to ' + b + ': <b>' + (b - a) + '</b> hops.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me measure. <em>0 at the start.</em>', [st(rb(1, 7, 0), 'The ribbon starts here. 0 is not there.'), st(rb(1, 7, 1), 'Slide the ruler. 0 is at the start.'),
      st(rb(1, 7, 1, 7), 'It ends at 7: <b>7 inches</b>.')]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Slide until 0 is at the start. Then look at the end.', false];
    PV.ask(sc, M2.measure({ n: 5, at: 2, short: 'we1', why: '0 at the start. It ends at 5. <b>5 inches</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me: it starts at <em>3</em>.', [st(rb(3, 6, 0, 3), 'It starts at 3, not 0.'), st(rb(3, 6, 0, 9), 'It ends at 9. Not 9 inches!'),
      st(rb(3, 6, 0), 'Count from 3: 4, 5, 6, 7, 8, 9.'), st(rb(3, 6, 0), '9 − 3 = <b>6 inches</b>.')]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the inches from 2 to 8.', false];
    PV.ask(sc, M2.measure({ start: 2, n: 6, short: 'we2', why: '8 − 2 = <b>6 inches</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me: <em>how much longer</em>?', [st(rb(1, 8, 1, null, 5), 'Red is 8 inches. Blue is 5.'), st(rb(1, 8, 1, null, 6), 'Stretch blue: 6, 7, 8.'),
      st(rb(1, 8, 1, null, 8), 'I added 3 inches. Now they match.'), st(rb(1, 8, 1, null, 8), '8 − 5 = 3. Red is <b>3 inches</b> longer.')]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the inches you add to blue.', false];
    PV.ask(sc, M2.longer({ a: 9, b: 4, say: 'Make blue as long as red.', short: 'we3', why: 'From 4 to 9: red is <b>5 inches</b> longer.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can measure in <em>inches</em>!', pic: M2.END.pic, alt: M2.END.alt, title: 'Market Street', home: 'Measure a book at home with a ruler.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): hop the inches one by one from the start to the end. */
  var reteach = function (sc, back) { var s = R(1, 3), n = R(3, 6), e = s + n, hops = []; for (var i = 0; i < n; i++) hops.push(1);
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hop each inch!') + PV.hopline(s, e, 10, hops) + '<p class="hline">Each hop is 1 inch.</p>'); M2.rule(rb(s, n, 0).rule);
    PV.next('Show me', function () { PV.nextHint = ['Count the hops from ' + s + ' to ' + e + '.', false];
      PV.ask(sc, { kind: 'pad', n: n, max: 2, say: 'How many hops? That many inches.', show: PV.hopline(s, e, 10, hops), short: 'hops ' + s, keepDraw: function () { M2.rule(rb(s, n, 0).rule); }, why: '<b>' + n + '</b> hops: ' + n + ' inches.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M2.SCENE, reteach: reteach, grower: { label: 'Ribbons', slots: 20 }, id: 'g2-len1', game: { game: 'market', skill: 'MKT.LEN.L03' },
    skill: 'I can measure with a ruler in inches.', builds: 'add2: count up on a number line', screens: S }); });
})();
