/* v2/app/g4-math/mix5.js: Grade 4 Math, mixed numbers: change between a mixed number and a fraction bigger than 1
   (program.json Level 4 "Mixed numbers", MATH.FRAC.L05.03; 4.NF.B.3b-c).
   I can change a mixed number to a fraction, and a fraction to a mixed number. Builds on g3-math/frac3c (4/4 = 1: wholes as
   fractions) and g4-math/efr5 (the river rope).
   TEACH, PRACTICE, DEEPEN (seat L-45-G4FRAC, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks;
   The River Run level W2 (steer to mixed numbers past 1, on a rope from 0 to 3) does the practice. One model in both: the rope.
   The rope (rope.js) runs from 0 to 3, a post at each whole, a float at each part. Every post is a whole: 4 fourths reach post 1.
   Way 1, a mixed number to a fraction: go to the post of the wholes (2 wholes = 8 fourths), then the parts (3 more = 11): 2 3/4 = 11/4.
   Way 2, a fraction to a mixed number: count the parts along the rope (11 fourths); the post just before it is the wholes: 2 and 3/4.
   He taps the float where the number is, then writes the new name. A mixed number is shown with a small stacked fraction (RO.mn),
   never "2 3/4" on one line; the voice says "and".
   The mistake taught head-on (in the check): Eli says 2 3/4 = 5/4 (he counted each whole as one piece).
   Teach it again, another way (L.reteach): count every float from 0, a post at each 4. Then a fresh try.
   Art: game-river-open-3 (the scene, from the River Run), the River Run cargo cut-outs (the grower). The rope is drawn as interface. */
(function () {
  var R = PV.rnd, B = RO.big, mn = RO.mn;
  var END = { pic: '/pics/game-river-open-1.webp', alt: 'The harbour shul with its doors open and men and a boy waiting on the steps' };
  var red = '<span style="color:#e0452b">?</span>';
  var one = function () { return RO.fresh(function () { var d = PV.pick([2, 3, 4]), w = R(1, 2), a = R(1, d - 1); return [w, a, d]; }); };
  var I = {
    /* a mixed number to a fraction: tap it, then write the top */
    toImp: function (m, help) { m = m ? RO.fresh(function () { return m; }) && m : one(); var w = m[0], a = m[1], d = m[2], n = w * d + a;
      return RO.act({ W: 3, d: d, help: help, ans: n, say: w + ' and ' + a + '/' + d + ' = ?/' + d + '. Tap it on the rope first.', show: B(mn(w, a, d) + ' = ' + red + '/' + d),
        line: 'Tap the float at ' + w + ' and ' + a + '/' + d + '.', qline: 'Tap it. Then write the top.', text: function (k) { return RO.smix(k, d); }, short: w + ' ' + a + '/' + d + ' = ?/' + d, pay: n + '/' + d + '!',
        then: { kind: 'pad', q: 'How many ' + (d === 2 ? 'halves' : d === 3 ? 'thirds' : 'fourths') + '? ' + red + '/' + d, n: n },
        why: w + (w > 1 ? ' wholes' : ' whole') + ' = ' + w * d + '/' + d + '. ' + w * d + ' + ' + a + ' = ' + n + '. So ' + w + ' and ' + a + '/' + d + ' = <b>' + n + '/' + d + '</b>.' }); },
    /* a fraction to a mixed number: tap it, then write the wholes */
    toMix: function (m, help) { m = m || one(); var w = m[0], a = m[1], d = m[2], n = w * d + a;
      return RO.act({ W: 3, d: d, help: help, ans: n, say: n + '/' + d + ' = ? and ' + a + '/' + d + '. Tap it on the rope first.', show: B(n + '/' + d + ' = ' + mn(red, a, d)),
        line: 'Count ' + n + ' parts from 0.', qline: 'Tap it. Then write the wholes.', short: n + '/' + d + ' = ? ' + a + '/' + d, pay: n + '/' + d + ' = ' + w + ' and ' + a + '/' + d,
        then: { kind: 'pad', q: 'How many wholes?', n: w },
        why: d + '/' + d + ' is 1 whole. ' + n + ' = ' + w * d + ' + ' + a + ', so ' + n + '/' + d + ' is ' + w + (w > 1 ? ' wholes' : ' whole') + ' and ' + a + ' more: <b>' + w + ' and ' + a + '/' + d + '</b>.' }); },
    /* just the place: steer to a mixed number */
    place: function () { var m = one(), w = m[0], a = m[1], d = m[2], n = w * d + a;
      return RO.act({ W: 3, d: d, ans: n, say: 'Tap ' + w + ' and ' + a + '/' + d + ' on the rope.', show: B(mn(w, a, d)), text: function (k) { return RO.smix(k, d); }, short: 'tap ' + w + ' ' + a + '/' + d, pay: 'There!',
        why: 'Go to post ' + w + '. Then ' + a + ' more ' + (a > 1 ? 'parts' : 'part') + ': <b>' + w + ' and ' + a + '/' + d + '</b>.' }); },
    /* Eli's slip: 2 3/4 = 5/4 (each whole counted as one piece) */
    eli: function () { var e = RO.fresh(function () { var d0 = PV.pick([3, 4]); return [d0, R(1, d0 - 1)]; }), d = e[0], w = 2, a = e[1], n = w * d + a;
      return RO.act({ W: 3, d: d, ans: n, say: 'Eli says ' + w + ' and ' + a + '/' + d + ' = ' + (w + a) + '/' + d + '. Fix it.', show: B(mn(w, a, d) + ' = ' + red + '/' + d), qline: 'Tap it. Then write the top.',
        text: function (k) { return RO.smix(k, d); }, short: 'Eli ' + w + ' ' + a + '/' + d, pay: 'Fixed!', then: { kind: 'pad', q: 'How many parts? ' + red + '/' + d, n: n },
        why: 'Eli counted each whole as 1 part. Each whole is ' + d + ' parts: ' + w * d + ' + ' + a + ' = <b>' + n + '/' + d + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'To a fraction', n: 2, gen: function (k) { return I.toImp(null, k === 0); } },
    { name: 'To a mixed number', n: 2, gen: function (k) { return I.toMix(null, k === 0); } },
    { name: 'Both ways', n: 2, gen: function (k) { return k ? I.toMix() : I.toImp(); } }
  ];
  var checkSet = function () { return [I.toImp(), I.toMix(), I.place(), I.eli(), I.toMix(), I.toImp()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: numbers <em>past 1</em>.') + '<p class="hline">This rope goes to 3. A post marks each whole.</p>');
    RO.put({ W: 3, d: 4, labels: true, boat: 7, boatText: RO.smix(7, 4) }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var d = PV.pick([3, 4]);
    PV.ask(sc, RO.act({ W: 1, d: d, ans: d, say: 'Warm-up. Tap where ' + d + '/' + d + ' is.', show: B(d + '/' + d), line: 'Count the parts from 0.', short: 'tap ' + d + '/' + d, pay: d + '/' + d + ' = 1!', why: 'All ' + d + ' parts make 1 whole: <b>' + d + '/' + d + ' = 1</b>, the post.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: to a fraction', run: function (sc) {
    RO.watch(sc, 'Watch me: ' + mn(2, 3, 4) + ' = ?/4.', [
      { line: 'Each whole is cut in 4.', rope: { W: 3, d: 4, labels: true } },
      { line: '2 wholes: 4 + 4 = 8 fourths.', rope: { W: 3, d: 4, labels: true, boat: 8, boatText: '8/4' } },
      { line: '3 more fourths: 8 + 3 = 11.', rope: { W: 3, d: 4, labels: true, start: 8, boat: 11, boatText: '11/4' } },
      { line: 'So ' + mn(2, 3, 4) + ' = <b>11/4</b>.', rope: { W: 3, d: 4, labels: true, boat: 11, boatText: RO.smix(11, 4) + ' = 11/4' } }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Go to the post first. Then count on.', false]; PV.ask(sc, I.toImp([1, 2, 3], true), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: to a mixed number', run: function (sc) {
    RO.watch(sc, 'Watch me: 7/3 = ?', [
      { line: 'Count 7 thirds from 0.', rope: { W: 3, d: 3, labels: true } },
      { line: '1, 2, 3, 4, 5, 6, 7.', rope: { W: 3, d: 3, labels: true, start: 0, boat: 7, boatText: '7/3' } },
      { line: 'The boat is past post 2: 2 wholes.', rope: { W: 3, d: 3, labels: true, boat: 7, boatText: '7/3' } },
      { line: '1 third more. So 7/3 = <b>' + mn(2, 1, 3) + '</b>.', rope: { W: 3, d: 3, labels: true, boat: 7, boatText: '7/3 = ' + RO.smix(7, 3) } }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the parts. Which post did you pass?', false]; PV.ask(sc, I.toMix([2, 1, 4], true), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can go <em>past 1</em>!', pic: END.pic, alt: END.alt, title: 'Past the first post', home: 'Cut 2 sandwiches in 4. How many fourths?' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: count every float from 0; each post is 4 more. Then a fresh try. */
  var reteach = function (sc, back) {
    RO.watch(sc, 'Let\'s see it <em>another way</em>.', [
      { line: 'Start at 0. Count the fourths.', rope: { W: 3, d: 4, labels: true } },
      { line: '4 fourths reach post 1.', rope: { W: 3, d: 4, labels: true, start: 0, boat: 4, boatText: '4/4 = 1' } },
      { line: '8 fourths reach post 2.', rope: { W: 3, d: 4, labels: true, start: 4, boat: 8, boatText: '8/4 = 2' } },
      { line: '3 more: 11 fourths. ' + mn(2, 3, 4) + ' = <b>11/4</b>.', rope: { W: 3, d: 4, labels: true, start: 8, boat: 11, boatText: '11/4' } }], 'Try again',
      function () { PV.ask(sc, I.toImp(PV.pick([[1, 1, 3], [2, 1, 2], [1, 3, 4]]), true), 'learn', function () { back(); }); }, true);
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: RO.SCENE, reteach: reteach, id: 'g4-mix5', skill: 'I can change a mixed number to a fraction, and a fraction to a mixed number.', builds: 'Wholes as fractions, like 4/4 = 1 (Grade 3), and equal fractions', game: { game: 'river', skill: 'MATH.FRAC.L05.03', lv: 'W2' }, grower: { label: 'Cargo', slots: 16 }, screens: S }); });
})();
