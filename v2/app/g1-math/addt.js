/* v2/app/g1-math/addt.js: Level 1 Math, Lesson 8: add tens and ones (MATH.OPS.L02.10; her book 1.2: adding whole tens and ones, 30 + 6).
   I can add tens and ones. Builds on Lesson 7 (tens plus ones).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: add tens and ones) does the practice.
   World (bworld.js): the building yard. He moves the second load onto the first, beams with beams and blocks with blocks.
   Two ways: tens and ones (30 + 6: the beams and the blocks go side by side) and add tens (34 + 20: only the beams change).
   The mistake taught head-on: 30 + 6 is not 9 (Eli added 3 + 6, in the check).
   Teach it again, another way (L.reteach): count on: 34, then 44, 54 for each beam.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-snow-cover.webp', endAlt: 'Shmuli and Eli stand proudly beside a snowman' };
  var to = function () { var t = R(2, 9) * 10, k = R(1, 9); return B.join(t, k); };
  var tens = function () { var a = R(1, 6) * 10 + R(1, 9), b = R(1, 9 - Math.floor(a / 10)) * 10; return B.join(a, b); };
  var oops = function () { var t = R(3, 7), k = R(2, 6); return B.join(t * 10, k, { say: 'Eli says ' + t * 10 + ' + ' + k + ' is ' + (t + k) + '. Move them. How many?',
    why: t * 10 + ' is ' + t + ' beams, not ' + t + ' blocks. ' + t + ' beams and ' + k + ' blocks: <b>' + (t * 10 + k) + '</b>.' }); };
  var LEVELS = [
    { name: 'Tens and ones', n: 2, gen: to },
    { name: 'Add tens', n: 2, gen: tens },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? to() : tens(); } }
  ];
  var checkSet = function () { return [to(), tens(), oops(), tens(), to(), tens()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: add <em>tens</em> and <em>ones</em>!')); B.draw({ board: '30+6', loads: [{ t: 3, k: 0, x: 24 }, { t: 0, k: 6, x: 64 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, B.fill(['47 = ', 40, ' + ', 7], { load: [4, 7], board: 47, say: 'Warm-up. Pull 47 apart.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    B.watch(sc, 'Watch me. <em>50 + 3</em>.', [
      { o: { board: '50+3', loads: [{ t: 5, k: 0, x: 24 }, { t: 0, k: 3, x: 64 }] }, line: '50 is 5 beams. 3 is 3 blocks.' },
      { o: { board: '50+3', loads: [{ t: 5, k: 3, x: 24, newk: 3 }, { t: 0, k: 0, x: 64 }] }, line: 'I tap the 3 blocks. They go with the 50.' },
      { o: { board: 53, loads: [{ t: 5, k: 3, x: 24 }, { t: 0, k: 0, x: 64 }] }, line: '5 beams, 3 blocks: <b>53</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap each block to move it.', false]; PV.ask(sc, B.join(40, 8), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me add tens', run: function (sc) {
    B.watch(sc, 'Watch me. <em>34 + 20</em>.', [
      { o: { board: '34+20', loads: [{ t: 3, k: 4, x: 24 }, { t: 2, k: 0, x: 64 }] }, line: '20 is 2 beams.' },
      { o: { board: '34+20', loads: [{ t: 5, k: 4, x: 24, newb: 2 }, { t: 0, k: 0, x: 64 }] }, line: 'Beams go with beams: 3 + 2 = 5 beams.' },
      { o: { board: 54, loads: [{ t: 5, k: 4, x: 24 }, { t: 0, k: 0, x: 64 }] }, line: 'The 4 blocks stay. <b>54</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Only the beams change.', false]; PV.ask(sc, B.join(25, 30), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can add <em>tens</em> and <em>ones</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Add 20 + 5 with coins or spoons.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): count on by tens from the first number */
  var reteach = function (sc, back) { var g = B.again(back);
    B.watch(sc, 'Let\'s count on by tens.', [
      { o: { board: '42+30', loads: [{ t: 4, k: 2, x: 24 }, { t: 3, k: 0, x: 64 }] }, line: 'Start at 42.' },
      { o: { board: '42+30', loads: [{ t: 5, k: 2, x: 24, newb: 1 }, { t: 2, k: 0, x: 64 }] }, line: 'One beam: 52.', wait: 1100 },
      { o: { board: '42+30', loads: [{ t: 6, k: 2, x: 24, newb: 1 }, { t: 1, k: 0, x: 64 }] }, line: 'One beam: 62.', wait: 1100 },
      { o: { board: 72, loads: [{ t: 7, k: 2, x: 24, newb: 1 }, { t: 0, k: 0, x: 64 }] }, line: 'One beam: <b>72</b>.' }], function () {
      g.we(); PV.nextHint = ['Start at the first number. Count on by tens.', false];
      PV.ask(sc, B.join(R(1, 4) * 10 + R(1, 9), R(2, 4) * 10), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-addt', game: { game: 'yard', skill: 'MATH.OPS.L02.10' }, skill: 'I can add tens and ones.', builds: 'Level 1, Lesson 7: tens plus ones', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
