/* v2/app/g1-math/meas.js: Level 1 Math, Lesson 22: measure with cubes (MATH.MEAS.L02.01 measure with units; the Grade 2 practice-book order: measure length, before inches and feet at Level 2, g2-math/len1).
   I can measure with cubes. Builds on Lesson 3 (count and color to 20) and Lesson 16 (compare numbers), and on Level K, the longest and the shortest (g0-math/long).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (Market Street: measure the ribbon with cubes) does the practice.
   World (mworld.js): the market square, the same place as the game. Ribbons on the stall table. He lays cubes under a ribbon, end to end,
   from the pile, then Done: the cubes are how long it is. Then two ribbons with their cubes: how many cubes longer is one?
   Two ways: measure (cubes end to end, no gaps, start at the end); compare (the extra cubes are how much longer).
   The mistake taught head-on: gaps between the cubes give the wrong count (Eli left gaps, in the check).
   Teach it again, another way (L.reteach): one cube moved along the ribbon, step by step, counting each step.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, M = MW;
  var PIC = { end: '/pics/g1-pita-p7.webp', endAlt: 'Shmuli sits covered in mud in the puddle, smiling, while Pita eats the fig' };
  var meas = function () { return M.measure(R(3, 10)); };
  var diff = function () { var a = R(3, 10), b = a; while (b === a) b = R(2, 10); return M.diff(a, b); };
  var oops = function () { var n = R(6, 8); return M.measure(n, { say: 'Eli left gaps between his cubes. He got ' + (n - 2) + '. Measure it the right way. Then tap Done.',
    why: 'Gaps leave parts with no cube. Put the cubes end to end, touching: <b>' + n + ' cubes</b>.' }); };
  var LEVELS = [
    { name: 'Measure', n: 2, gen: meas },
    { name: 'How much longer?', n: 2, gen: diff },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? meas() : diff(); } }
  ];
  var checkSet = function () { return [meas(), diff(), oops(), diff(), meas(), diff()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: measure with <em>cubes</em>!')); M.drawRibbons({ lens: [7], cubes: [{ i: 0, k: 7 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, M.ribbons([R(3, 4), R(8, 10), R(5, 6)], { say: 'Warm-up. Tap the longest ribbon.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me measure', run: function (sc) {
    var st = [{ o: { lens: [6] }, line: 'I start at the end of the ribbon.' }];
    for (var i = 1; i <= 6; i++) st.push({ o: { lens: [6], cubes: [{ i: 0, k: i, tags: 1 }] }, line: i + '.', wait: 700 });
    st.push({ o: { lens: [6], cubes: [{ i: 0, k: 6, tags: 1 }] }, line: 'End to end, no gaps, to the other end. <b>6 cubes</b> long.' });
    M.watch(sc, 'Watch me <em>measure</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put cubes touching, from one end to the other.', false]; PV.ask(sc, M.measure(8), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me compare', run: function (sc) {
    var o = { lens: [9, 6], line: true, cubes: [{ i: 0, k: 9, tags: 1 }, { i: 1, k: 6, tags: 1 }] };
    M.watch(sc, 'Watch me. <em>How much longer?</em>', [
      { o: o, line: 'The top ribbon is 9 cubes. The bottom is 6.' }, { o: o, line: 'Look past 6 on the top: 7, 8, 9. That is 3 extra.' },
      { o: o, line: 'The top ribbon is <b>3 cubes longer</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the extra cubes on the longer one.', false]; PV.ask(sc, M.diff(7, 4), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can measure with <em>cubes</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The market', home: 'Measure a spoon with paper clips, end to end.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): one cube moved along the ribbon, step by step; count each step */
  var reteach = function (sc, back) { var g = M.again(back), one = function (k) { return { f: function () { M.drawRibbons({ lens: [5] });
      document.querySelector('#pvspots').insertAdjacentHTML('beforeend', M.cubes(M.X0 + (k - 1) * M.U, 73, 1, false)); }, line: k === 1 ? 'At the start: 1.' : 'Move it on, touching: ' + k + '.', wait: 1200 }; };
    var st = [{ o: { lens: [5] }, line: 'I have just one cube.' }];
    for (var i = 1; i <= 5; i++) st.push(one(i));
    st.push({ o: { lens: [5], cubes: [{ i: 0, k: 5, tags: 1 }] }, line: '5 steps. The ribbon is <b>5 cubes</b> long.' });
    K9(sc, st, g);
  };
  var K9 = function (sc, st, g) { M.watch(sc, 'Let\'s move one cube along.', st, function () {
      g.we(); PV.nextHint = ['Count each cube. No gaps.', false];
      PV.ask(sc, M.measure(R(4, 7)), 'learn', g.back); }); };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M.SCENE, reteach: reteach, id: 'g1-meas', game: { game: 'market', skill: 'MATH.MEAS.L02.01' }, skill: 'I can measure with cubes.', builds: 'Level 1, Lesson 16: compare numbers', grower: { label: 'Apples', slots: 24 }, screens: S }); });
})();
