/* v2/app/g2-math/len1.js: Grade 2 Math, length in inches (from 1.0 MATH.MEAS Grade 2 measure length; game Market Street m2-inch, MKT.LEN.L03).
   I can measure length in inches with a ruler. Builds on add2 (count up on a number line: a ruler is a number line).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Market Street (the ruler: inches) does the practice.
   The world of the unit: Market Street (mkt2.js); here the ribbon shop. The act is on the ruler itself (the engine's rmeas and rcut: slide the
   ruler, tap the end, stretch a ribbon), shown under the street scene: the ruler is the math, so it is drawn big in the card.
   Two ways, each a Watch me then a Together:
     line up 0: slide the ruler so 0 is at the start of the ribbon, then tap where it ends.
     not at 0: the ribbon starts at 3; count the inches from the start to the end (9 - 3 = 6).
   Deepen: cut a ribbon to a length; how much longer. The mistake taught head-on (check): he read the end number when it did not start at 0.
   Teach it again another way (L.reteach): hop the inches one by one from the start to the end.
   Game half: Market Street (MKT.LEN.L03, level m2-inch). */
(function () {
  var R = PV.rnd, U = 'inches';
  var I = {
    zero: function () { var n = R(2, 10); return { kind: 'rmeas', start: 0, n: n, short: '0-' + n, why: '0 at the start. It ends at ' + n + '. <b>' + n + ' ' + U + '</b>.' }; },
    off: function (drag) { var s = R(1, 4), n = R(2, 11 - s); return { kind: 'rmeas', start: s, n: n, nodrag: !drag, say: drag ? 'Slide the ruler. Put 0 at the start.' : 'It starts at ' + s + '. How many ' + U + ' long?', short: s + '-' + (s + n),
      why: 'It starts at ' + s + ' and ends at ' + (s + n) + '. ' + (s + n) + ' − ' + s + ' = <b>' + n + ' ' + U + '</b>.' }; },
    cut: function () { var n = R(3, 11); return { kind: 'rcut', n: n, from: 1, color: '#2c4a9a', say: 'Cut a ribbon ' + n + ' ' + U + ' long.', short: 'cut ' + n, why: 'Stretch it from 0 to ' + n + '. <b>' + n + ' ' + U + '</b>.' }; },
    longer: function () { var a = R(6, 11), b = R(2, a - 2); return { kind: 'pad', n: a - b, max: 2, say: 'How much longer is red than blue?', short: a + ' vs ' + b,
      show: M2.ruler(0, a, {}) + M2.ruler(0, b, { color: '#2c6aad' }), why: 'Red is ' + a + '. Blue is ' + b + '. ' + a + ' − ' + b + ' = <b>' + (a - b) + ' ' + U + '</b> longer.' }; },
    /* the usual mistake: he read the end number */
    oops: function () { var s = R(2, 4), n = R(3, 11 - s), e = s + n, nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says it is ' + e + ' ' + U + '. What went wrong?', show: M2.ruler(s, n, {}),
        opts: ['It starts at ' + s + ', not 0. It is ' + n + '.', 'He counted the 0. It is ' + (e + 1) + '.', 'He must count from 1. It is ' + (e - 1) + '.'], right: 0, n: 'not at 0', short: 'oops ' + s + '-' + e,
        why: 'It starts at ' + s + '. ' + e + ' − ' + s + ' = <b>' + n + ' ' + U + '</b>, not ' + e + '.' }; }
  };
  var LEVELS = [
    { name: 'Line up 0', n: 2, gen: function (k) { return k ? I.cut() : I.zero(); } },
    { name: 'Not at 0', n: 2, gen: function (k) { return I.off(!!k); } },
    { name: 'How much longer', n: 2, gen: function (k) { return k ? I.off(false) : I.longer(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.zero(), I.off(false), I.oops(), I.cut(), I.off(true), I.longer()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: measure ribbons in inches.') + M2.ruler(0, 6, {}) + '<p class="hline">0 at the start. It ends at 6: 6 inches.</p>'); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(2, 4), b = a + R(3, 5);
    PV.ask(sc, { kind: 'pad', n: b - a, max: 2, say: 'Warm-up. How many hops from ' + a + ' to ' + b + '?', show: PV.hopline(a, b, 10, []), short: 'wu', why: 'From ' + a + ' to ' + b + ': <b>' + (b - a) + '</b> hops.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me measure. <em>0 at the start.</em>', [{ html: M2.ruler(0, 7, {}), line: 'Put the 0 at the start.' },
      { html: M2.ruler(0, 7, {}), line: 'Look at the end of the ribbon.' }, { html: M2.ruler(0, 7, {}), line: 'It ends at 7: <b>7 inches</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Slide until 0 is at the start. Then look at the end.', false];
    PV.ask(sc, { kind: 'rmeas', start: 0, n: 5, short: 'we1', why: '0 at the start. It ends at 5. <b>5 inches</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me: it starts at <em>3</em>.', [{ html: M2.ruler(3, 6, {}), line: 'It starts at 3, not 0.' },
      { html: M2.ruler(3, 6, {}), line: 'It ends at 9. Not 9 inches!' }, { html: M2.ruler(3, 6, {}), line: 'Count from 3: 4, 5, 6, 7, 8, 9.' }, { html: M2.ruler(3, 6, {}), line: '9 − 3 = <b>6 inches</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the inches from 2 to 8.', false];
    PV.ask(sc, { kind: 'rmeas', start: 2, n: 6, nodrag: true, say: 'It starts at 2. How many inches long?', short: 'we2', why: '8 − 2 = <b>6 inches</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can measure in <em>inches</em>!', pic: M2.END.pic, alt: M2.END.alt, title: 'Market Street', home: 'Measure a book at home with a ruler.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): hop the inches one by one from the start to the end. */
  var reteach = function (sc, back) { var s = R(1, 4), n = R(3, 7), e = s + n, hops = []; for (var i = 0; i < n; i++) hops.push(1);
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hop each inch!') + M2.ruler(s, n, {}) + PV.hopline(s, e, 12, hops) + '<p class="hline">Each hop is 1 inch.</p>');
    PV.next('Show me', function () { PV.nextHint = ['Count the hops from ' + s + ' to ' + e + '.', false];
      PV.ask(sc, { kind: 'pad', n: n, max: 2, say: 'How many hops? That is how many inches.', show: M2.ruler(s, n, {}) + PV.hopline(s, e, 12, hops), short: 'hops ' + s, why: '<b>' + n + '</b> hops: ' + n + ' inches.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M2.SCENE, reteach: reteach, grower: { label: 'Ribbons', slots: 20 }, id: 'g2-len1', game: { game: 'market', skill: 'MKT.LEN.L03' },
    skill: 'I can measure length in inches with a ruler.', builds: 'add2: count up on a number line', screens: S }); });
})();
