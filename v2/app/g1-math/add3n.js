/* v2/app/g1-math/add3n.js: Level 1 Math, Lesson 15: add three numbers (MATH.OPS.L03.05; the Grade 2 practice-book order puts "add 3 numbers" right after doubles and make a ten).
   I can add three numbers. Builds on Lesson 13 (make a ten) and Lesson 9 (doubles).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: add three numbers to 20, find a ten) does the practice.
   World (bworld.js): the building yard. Three piles of blocks; two that make 10 snap into a beam.
   Two ways: find the ten (tap the two piles that make 10) and add the rest (10 + [5] = [15] with the beam and the blocks).
   The mistake taught head-on: add in any order; the first two are not always the ten (Eli adds 6 + 3 first and gets stuck, in the check).
   Teach it again, another way (L.reteach): pairs that make 10 on the chalkboard (1 and 9, 2 and 8 ...), then the piles.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-snack-p8.webp', endAlt: 'A crowd of happy boys eat plums and buns at the stand while Hop hugs the one big plum' };
  var trio = function () { var a = R(1, 9), c = R(1, 9), v = [a, 10 - a, c]; for (var i = 2; i > 0; i--) { var j = R(0, i), x = v[i]; v[i] = v[j]; v[j] = x; } return v; };
  var find = function () { return B.three(trio()); };
  var rest = function () { var r = R(2, 9); return B.fill(['10 + ' + r + ' = ', 10 + r], { load: [1, r], say: 'The beam is 10. How many in all?', why: '10 and ' + r + ' more: <b>' + (10 + r) + '</b>.' }); };
  var oops = function () { var a = R(2, 4), c = R(3, 5), v = [c, a, 10 - a]; /* c + a stays under 10, so Eli's first pair is never a 10 */ return B.three(v, { say: v.join(' + ') + '. Eli starts with ' + v[0] + ' + ' + v[1] + '. Find the 10.',
    why: v[0] + ' + ' + v[1] + ' is not 10. ' + v[1] + ' + ' + v[2] + ' = 10. Then 10 + ' + v[0] + ' = <b>' + (10 + v[0]) + '</b>.' }); };
  var LEVELS = [
    { name: 'Find the 10', n: 2, gen: find },
    { name: '10 and more', n: 2, gen: rest },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? find() : rest(); } }
  ];
  var checkSet = function () { return [find(), rest(), oops(), find(), rest(), find()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: add <em>three</em> numbers!')); B.draw({ board: '6+5+4', loads: [{ t: 0, k: 6, x: 20, lab: 6 }, { t: 0, k: 5, x: 42, lab: 5 }, { t: 0, k: 4, x: 64, lab: 4 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var a = R(2, 8); PV.ask(sc, B.fill([a + ' + ', 10 - a, ' = 10'], { say: 'Warm-up. What makes 10?', why: a + ' + ' + (10 - a) + ' = <b>10</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me find the ten', run: function (sc) {
    B.watch(sc, 'Watch me. <em>6 + 5 + 4</em>.', [
      { o: { board: '6+5+4', loads: [{ t: 0, k: 6, x: 20, lab: 6 }, { t: 0, k: 5, x: 42, lab: 5 }, { t: 0, k: 4, x: 64, lab: 4 }] }, line: 'Which two make 10?' },
      { o: { board: '6+5+4', loads: [{ t: 0, k: 6, x: 20, lab: 6, btn: 0, on: true }, { t: 0, k: 5, x: 42, lab: 5 }, { t: 0, k: 4, x: 64, lab: 4, btn: 2, on: true }] }, line: '6 and 4 make 10.' },
      { o: { board: '10+5', loads: [{ t: 1, k: 0, x: 26, newb: 1, lab: 10 }, { t: 0, k: 5, x: 56, lab: 5 }] }, line: 'Snap! A beam of 10.' },
      { o: { board: 15, loads: [{ t: 1, k: 5, x: 40 }] }, line: '10 and 5 more: <b>15</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look for two that make 10.', false]; PV.ask(sc, B.three([3, 8, 7]), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me add the rest', run: function (sc) {
    B.watch(sc, 'Watch me. <em>10 + 7</em>.', [
      { o: { board: '10+7', loads: [{ t: 1, k: 7, tags: { b: 1 } }] }, line: 'The beam is 10.' },
      { o: { board: '10+7', loads: [{ t: 1, k: 7, tags: { b: 1, k: 7 } }] }, line: 'Count on: 11, 12, 13, 14, 15, 16, 17.' },
      { o: { board: 17, loads: [{ t: 1, k: 7 }] }, line: '<b>10 + 7 = 17</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at 10. Count on.', false]; PV.ask(sc, B.fill(['10 + 6 = ', 16], { load: [1, 6], say: 'The beam is 10. How many in all?' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can add <em>three</em> numbers!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Add 7 + 2 + 3. Find the 10 first.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the pairs that make 10 on the chalkboard, then find one in the piles */
  var reteach = function (sc, back) { var g = B.again(back);
    B.watch(sc, 'Let\'s learn the pairs that make 10.', [
      { o: { board: '1+9  2+8', loads: [{ t: 0, k: 1, x: 24 }, { t: 0, k: 9, x: 32 }] }, line: '1 and 9. 2 and 8.' },
      { o: { board: '3+7  4+6', loads: [{ t: 0, k: 3, x: 24 }, { t: 0, k: 7, x: 32 }] }, line: '3 and 7. 4 and 6.' },
      { o: { board: '5+5', loads: [{ t: 0, k: 5, x: 24 }, { t: 0, k: 5, x: 32 }] }, line: '5 and 5. Each pair is a beam.' },
      { o: { board: 10, loads: [{ t: 1, k: 0, x: 30, newb: 1 }] }, line: 'Find a pair, and you have <b>10</b>.' }], function () {
      g.we(); PV.nextHint = ['Which pair makes 10?', false];
      PV.ask(sc, find(), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-add3n', game: { game: 'yard', skill: 'MATH.OPS.L03.05', lv: 'D7' }, skill: 'I can add three numbers.', builds: 'Level 1, Lesson 13: make a ten to add', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
