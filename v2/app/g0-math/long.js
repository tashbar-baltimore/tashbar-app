/* v2/app/g0-math/long.js: Level K Math: the longest and the shortest (MATH.MEAS.L01.01; the Level K skill map in order).
   I can find the longest and the shortest. Builds on Level K, Lesson 4 (more and less).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (Market Street: the longest and the shortest ribbon) does the practice.
   World (g1-math/mworld.js): the market square, the same place as the game. Ribbons on the stall table: he taps the longest or the
   shortest, and he lays cubes under a ribbon to find how long it is.
   Two ways: line up the ends, then look at the other end; count cubes laid end to end (more cubes is longer).
   The mistake taught head-on: a ribbon that starts further over is not longer just because it ends further over (Eli, in the check).
   Teach it again, another way (L.reteach): slide the ribbons so the ends line up, then the one that sticks out is the longest.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, M = MW;
  var PIC = { end: '/pics/g1-pita-p7.webp', endAlt: 'Shmuli sits covered in mud in the puddle, smiling, while Pita eats the fig' };
  var lens3 = function () { var r = []; while (r.length < 3) { var v = R(3, 10); if (r.every(function (x) { return Math.abs(x - v) >= 2; })) r.push(v); } return r; };
  var longest = function () { return M.ribbons(lens3()); };
  var shortest = function () { return M.ribbons(lens3(), { short: true }); };
  var shifted = function () { var a = R(5, 6), b = a + 2; return M.ribbons([a, b], { at: [3, 0], say: 'The ends do not line up. Tap the longest ribbon.' }); };
  var meas = function () { return M.measure(R(3, 9)); };
  var oops = function () { var a = R(4, 5), b = a + 2; return M.ribbons([a, b], { at: [4, 0], say: 'Eli says the top ribbon is longer. It sticks out more. Tap the longest ribbon.',
    why: 'The top ribbon starts further over. Line up the ends: the bottom one is <b>longer</b>.' }); };
  var LEVELS = [
    { name: 'Longest, shortest', n: 2, gen: function () { return R(0, 1) ? longest() : shortest(); } },
    { name: 'Cubes', n: 2, gen: meas },
    { name: 'Ends not lined up', n: 2, gen: function () { return R(0, 1) ? shifted() : meas(); } }
  ];
  var checkSet = function () { return [longest(), meas(), oops(), shortest(), meas(), shifted()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: the <em>longest</em> and the <em>shortest</em>!')); M.drawRibbons({ lens: [6, 9, 4], line: true }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, KW.more(R(2, 4), R(6, 8), { src: KW.APPLE, say: 'Warm-up. Which blanket has more?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me find the longest', run: function (sc) {
    M.watch(sc, 'Watch me find the <em>longest</em>.', [
      { o: { lens: [6, 9, 4], line: true }, line: 'All the ends start at the line.' }, { o: { lens: [6, 9, 4], line: true, on: 1 }, line: 'This one goes the furthest. It is the <b>longest</b>.' },
      { o: { lens: [6, 9, 4], line: true, on: 2 }, line: 'This one stops first. It is the <b>shortest</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look at the other end. Which goes the furthest?', false]; PV.ask(sc, M.ribbons([5, 8, 3]), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me measure', run: function (sc) {
    var st = [{ o: { lens: [5] }, line: 'How long is it? I put cubes under it.' }];
    for (var i = 1; i <= 5; i++) st.push({ o: { lens: [5], cubes: [{ i: 0, k: i, tags: 1 }] }, line: i + '.', wait: 800 });
    st.push({ o: { lens: [5], cubes: [{ i: 0, k: 5, tags: 1 }] }, line: 'End to end, no gaps. It is <b>5 cubes</b> long.' });
    M.watch(sc, 'Watch me <em>measure</em> with cubes.', st);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put cubes from one end to the other end.', false]; PV.ask(sc, M.measure(4), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find the <em>longest</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The market', home: 'Line up two spoons. Which is longer?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): slide the ribbons so the ends line up; the one that sticks out is the longest */
  var reteach = function (sc, back) { var g = M.again(back);
    M.watch(sc, 'Let\'s line up the ends.', [
      { o: { lens: [5, 7], at: [4, 0] }, line: 'The top one looks longer. It sticks out.' }, { o: { lens: [5, 7], at: [2, 0] }, line: 'Slide it over to the line.' },
      { o: { lens: [5, 7], at: [0, 0], line: true }, line: 'Now the ends line up.' }, { o: { lens: [5, 7], at: [0, 0], line: true, on: 1 }, line: 'The bottom one goes further. It is the <b>longest</b>.' }], function () {
      g.we(); PV.nextHint = ['Look where each one starts. Then where it ends.', false];
      PV.ask(sc, shifted(), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M.SCENE, reteach: reteach, id: 'g0-long', game: { game: 'market', skill: 'MATH.MEAS.L01.01' }, skill: 'I can find the longest and the shortest.', builds: 'Level K, Lesson 4: more and less', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
