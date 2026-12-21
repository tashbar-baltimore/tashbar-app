/* v2/app/g1-math/takt.js: Level 1 Math, Lesson 18: take away tens (MATH.OPS.L02.11; the Grade 2 practice-book order: "subtract tens" after 10 more and 10 less).
   I can take away tens. Builds on Lesson 17 (10 more and 10 less): taking away 30 is three jumps of 10 less.
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: take away tens) does the practice.
   World (bworld.js): the building yard. Taking away 30 is taking off 3 beams; the blocks stay.
   Two ways: whole tens (70 − 30: beams only) and tens with blocks (56 − 20: the blocks stay).
   The mistake taught head-on: take off beams, not blocks (Eli says 56 − 30 = 53, in the check).
   Teach it again, another way (L.reteach): count back by tens, one beam at a time: 70, 60, 50, 40.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-pita-p8.webp', endAlt: 'Pita eats the fig while Shmuli, covered in mud, laughs with Eli and Zeidy and Hop sits on his shoulder' };
  var whole = function () { var t = R(4, 9), d = R(1, t - 1); return B.change(t, 0, -d, { say: t * 10 + ' − ' + d * 10 + '. Take off beams. How many now?' }); };
  var mixed = function () { var t = R(3, 9), k = R(1, 9), d = R(1, t - 1); return B.change(t, k, -d, { say: (t * 10 + k) + ' − ' + d * 10 + '. Take off beams. How many now?' }); };
  var oops = function () { var t = R(4, 8), k = R(4, 9), d = R(2, 3), n = t * 10 + k; return B.change(t, k, -d, { say: n + ' − ' + d * 10 + '. Eli says ' + (n - d) + '. Take off beams.',
    why: d * 10 + ' is ' + d + ' beams, not ' + d + ' blocks. Take off ' + d + ' beams: <b>' + (n - d * 10) + '</b>.' }); };
  var LEVELS = [
    { name: 'Whole tens', n: 2, gen: whole },
    { name: 'Tens and blocks', n: 2, gen: mixed },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? whole() : mixed(); } }
  ];
  var checkSet = function () { return [whole(), mixed(), oops(), mixed(), whole(), mixed()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: take away <em>tens</em>!')); B.draw({ board: '70−30', loads: [{ t: 7, k: 0, gone: { b: [4, 5, 6] } }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var t = R(3, 8), k = R(1, 9); PV.ask(sc, B.change(t, k, -1, { say: 'Warm-up. 10 less than ' + (t * 10 + k) + '? Take off a beam.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    B.watch(sc, 'Watch me. <em>70 − 30</em>.', [
      { o: { board: '70−30', loads: [{ t: 7, k: 0, x: 30 }] }, line: '70 is 7 beams. 30 is 3 beams.' },
      { o: { board: '70−30', loads: [{ t: 7, k: 0, x: 30, gone: { b: [6, 5, 4] } }] }, line: 'Take off 3 beams.' },
      { o: { board: 40, loads: [{ t: 4, k: 0, x: 30, tags: { b: 4 } }] }, line: '4 beams are left: <b>40</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['40 is 4 beams. Tap 4 beams.', false]; PV.ask(sc, B.change(9, 0, -4, { say: '90 − 40. Take off beams. How many now?' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me with blocks', run: function (sc) {
    B.watch(sc, 'Watch me. <em>56 − 20</em>.', [
      { o: { board: '56−20', loads: [{ t: 5, k: 6, x: 30 }] }, line: '20 is 2 beams.' },
      { o: { board: '56−20', loads: [{ t: 5, k: 6, x: 30, gone: { b: [4, 3] } }] }, line: 'Take off 2 beams. The blocks stay.' },
      { o: { board: 36, loads: [{ t: 3, k: 6, x: 30 }] }, line: '3 beams, 6 blocks: <b>36</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take off beams only.', false]; PV.ask(sc, B.change(7, 4, -3, { say: '74 − 30. Take off beams. How many now?' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can take away <em>tens</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'What is 50 − 20? Use bunches of 10 spoons.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): count back by tens, one beam at a time */
  var reteach = function (sc, back) { var g = B.again(back), st = [{ o: { board: 70, loads: [{ t: 7, k: 0, x: 30 }] }, line: '70 − 30. Count back by tens.' }];
    [6, 5, 4].forEach(function (t) { st.push({ o: { board: t * 10, loads: [{ t: 7, k: 0, x: 30, gone: { b: [6, 5, 4].filter(function (x) { return x >= t; }) } }] }, line: 'One beam off: ' + t * 10 + '.', wait: 1100 }); });
    st.push({ o: { board: 40, loads: [{ t: 4, k: 0, x: 30 }] }, line: '3 beams off. <b>40</b>.' });
    B.watch(sc, 'Let\'s count back by tens.', st, function () {
      g.we(); PV.nextHint = ['Count back by tens as you tap.', false];
      PV.ask(sc, whole(), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-takt', game: { game: 'yard', skill: 'MATH.OPS.L02.11' }, skill: 'I can take away tens.', builds: 'Level 1, Lesson 17: 10 more and 10 less', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
