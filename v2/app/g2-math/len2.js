/* v2/app/g2-math/len2.js: Grade 2 Math, centimeters and how much longer (from 1.0 MATH.MEAS Grade 2; game Market Street m2-cm, MKT.CM.L03).
   I can measure in centimeters and find how much longer. Builds on len1 (measure in inches with a ruler).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Market Street (the ruler: centimeters) does the practice.
   The world of the unit: Market Street (mkt2.js), the ribbon shop. The ribbons and the ruler lie big on the shop counter in the scene (M2.measure,
   M2.cut, M2.longer, M2.rule; review 2026-12-21: the ruler in the card was too small); at most 14 cm, so every number is a big button.
   Two ways, each a Watch me then a Together:
     centimeters: a centimeter is small; line up 0, read the end.
     how much longer: two ribbons from 0; the longer one minus the shorter one (or count on from the short end to the long end).
   Deepen: a ribbon not at 0 in centimeters; cut in centimeters. The mistake taught head-on (check): he added the two lengths.
   Teach it again another way (L.reteach): hop from the end of the short ribbon to the end of the long one.
   Game half: Market Street (MKT.CM.L03, level m2-cm). */
(function () {
  var R = PV.rnd, U = 'cm';
  var two = function (a, b, ro, glow) { return { N: Math.max(a + 2, 8), cm: true, ro: ro || 1, glow: glow, ribbons: [{ at: ro || 1, len: a }, { at: ro || 1, len: b, color: '#2c6aad' }] }; };
  var one = function (at, n, ro, glow) { return { N: Math.max(at + n + 1, 8), cm: true, ro: ro, glow: glow, ok: ro === at, ribbons: [{ at: at, len: n }] }; };
  var I = {
    zero: function () { var n = R(4, 12); return M2.measure({ n: n, at: R(1, 2), cm: true, short: '0-' + n, why: '0 at the start. It ends at ' + n + '. <b>' + n + ' cm</b>.' }); },
    off: function () { var s = R(1, 3), n = R(4, 10); return M2.measure({ start: s, n: n, cm: true, short: s + '-' + (s + n),
      why: (s + n) + ' − ' + s + ' = <b>' + n + ' cm</b>.' }); },
    cut: function () { var n = R(5, 12); return M2.cut({ n: n, cm: true, say: 'Cut a ribbon ' + n + ' cm long.', short: 'cut ' + n, why: 'Stretch it from 0 to ' + n + '. <b>' + n + ' cm</b>.' }); },
    longer: function () { var a = R(7, 13), b = R(Math.max(2, a - 9), a - 2); return { kind: 'pad', n: a - b, max: 2, say: 'How much longer is red than blue?', short: a + ' vs ' + b, keepDraw: function () { M2.rule(two(a, b)); },
      why: 'Red ends at ' + a + '. Blue ends at ' + b + '. ' + a + ' − ' + b + ' = <b>' + (a - b) + ' cm</b> longer.' }; },
    /* how much longer, as an act: stretch blue until it is as long as red, the cm added are the answer */
    match: function () { var a = R(7, 13), b = R(Math.max(2, a - 8), a - 2); return M2.longer({ a: a, b: b, cm: true, say: 'Make blue as long as red. How much longer is red?', short: 'match ' + a + '-' + b,
      why: 'From ' + b + ' to ' + a + ': red is <b>' + (a - b) + ' cm</b> longer.' }); },
    /* the usual mistake: he added the two lengths */
    oops: function () { var a = R(8, 13), b = R(3, a - 3), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says red is ' + (a + b) + ' cm longer. What went wrong?', keepDraw: function () { M2.rule(two(a, b)); },
        opts: ['He added ' + a + ' + ' + b + '. Take away: ' + (a - b) + '.', 'He read blue wrong. Blue is ' + (b + 1) + ' cm.', 'He started at 1. Red is ' + (a - 1) + ' cm.'], right: 0, n: 'added', short: 'oops ' + a + '-' + b,
        why: 'How much longer: take away. ' + a + ' − ' + b + ' = <b>' + (a - b) + ' cm</b>.' }; }
  };
  var LEVELS = [
    { name: 'Centimeters', n: 2, gen: function (k) { return k ? I.cut() : I.zero(); } },
    { name: 'How much longer', n: 2, gen: function (k) { return k ? I.longer() : I.match(); } },
    { name: 'Not from 0', n: 2, gen: function (k) { return k ? I.match() : I.off(); } }
  ];
  var prev1 = null;   /* a new check never starts with the question the last one started with */
  var checkSet = function () { var set, t = 0, ks; do { set = [I.zero(), I.match(), I.oops(), I.off(), I.cut(), I.longer()];
      ks = set.map(function (x) { return x.short.replace(/^\D+/, ''); }); } while (++t < 60 && (ks.some(function (x, i) { return ks.indexOf(x) !== i; }) || set[0].short === prev1)); prev1 = set[0].short; return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: measure in centimeters.') + '<p class="hline">A centimeter is small. This ribbon is 9 cm.</p>'); M2.rule(one(1, 9, 1, 9)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, M2.measure({ n: 5, at: 2, say: 'Warm-up in inches. Put 0 at the start.', short: 'wu', why: '0 at the start. It ends at 5. <b>5 inches</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me measure in <em>cm</em>.', [{ rule: one(2, 11, 0), line: 'The marks are close. Each is 1 cm.' },
      { rule: one(2, 11, 2), line: 'Slide the ruler. 0 is at the start.' }, { rule: one(2, 11, 2, 11), line: 'It ends at 11: <b>11 cm</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['0 at the start. Then look at the end.', false];
    PV.ask(sc, M2.measure({ n: 8, at: 1, cm: true, short: 'we1', why: 'It ends at 8. <b>8 cm</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me: <em>how much longer</em>?', [{ rule: two(12, 7), line: 'Red is 12 cm. Blue is 7 cm.' },
      { rule: two(12, 7, 1, 7), line: 'Blue stops at 7. Red goes on to 12.' }, { rule: two(12, 12), line: 'Stretch blue from 7 to 12: 5 more cm.' }, { rule: two(12, 12, 1, 12), line: '12 − 7 = 5. Red is <b>5 cm</b> longer.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the cm you add to blue.', false];
    PV.ask(sc, M2.longer({ a: 13, b: 6, cm: true, say: 'Make blue as long as red. How much longer is red?', short: 'we2', why: 'From 6 to 13: red is <b>7 cm</b> longer.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can measure in <em>centimeters</em>!', pic: M2.END.pic, alt: M2.END.alt, title: 'Market Street', home: 'Measure two spoons at home. How much longer?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): hop from the end of the short ribbon to the end of the long one. */
  var reteach = function (sc, back) { var a = R(8, 13), b = R(3, a - 3), hops = []; for (var i = b; i < a; i++) hops.push(1);
    var sh = PV.hopline(b, a, 15, hops), dr = function () { M2.rule(two(a, b)); };
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hop!') + sh + '<p class="hline">Each hop is 1 cm.</p>'); dr();
    PV.next('Show me', function () { PV.nextHint = ['Count the hops from ' + b + ' to ' + a + '.', false];
      PV.ask(sc, { kind: 'pad', n: a - b, max: 2, say: 'How many hops from ' + b + ' to ' + a + '?', show: sh, keepDraw: dr, short: 'hops ' + b, why: '<b>' + (a - b) + '</b> hops: red is ' + (a - b) + ' cm longer.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M2.SCENE, reteach: reteach, grower: { label: 'Ribbons', slots: 20 }, id: 'g2-len2', game: { game: 'market', skill: 'MKT.CM.L03' },
    skill: 'I can measure in centimeters. How much longer?', builds: 'len1: measure in inches', screens: S }); });
})();
