/* v2/app/g1-math/tens4.js: Level 1 Math, Lesson 7: tens plus ones, 47 = 40 + 7 (MATH.PV.L02.01; her book 1.2: two-digit numbers in expanded form).
   I can write a number as tens plus ones. Builds on Lesson 6 (fill in the tens and ones).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: tens plus ones) does the practice.
   World (bworld.js): the building yard. A beam is 10 blocks; a block is 1.
   Two ways: pull it apart (47 = [40] + [7]: the beams are 40, the blocks 7) and put it together (40 + 7 = [47]: build it, then say it).
   The mistake taught head-on: 4 beams are 40, not 4 (Eli wrote 47 = 4 + 7, in the check).
   Teach it again, another way (L.reteach): count the beams by tens (10, 20, 30, 40) to see that the tens part is 40.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-ding-p8.webp', endAlt: 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots' };
  var apart = function () { var t = R(2, 9), k = R(1, 9), n = t * 10 + k; return B.fill([n + ' = ', t * 10, ' + ', k], { load: [t, k], board: n, say: 'Pull ' + n + ' apart. Beams plus blocks.',
    why: t + ' beams are ' + t * 10 + '. ' + (k === 1 ? '1 block is 1' : k + ' blocks are ' + k) + '. <b>' + n + ' = ' + t * 10 + ' + ' + k + '</b>.' }); };
  var together = function () { var t = R(2, 9), k = R(1, 9), n = t * 10 + k; return B.build(n, { board: t * 10 + '+' + k, say: t * 10 + ' + ' + k + '. Build it.',
    why: t * 10 + ' is ' + t + ' beams. ' + k + ' is ' + k + (k === 1 ? ' block' : ' blocks') + '. Together: <b>' + n + '</b>.' }); };
  var oops = function () { var t = R(3, 8), k = R(2, 9), n = t * 10 + k; return B.fill([n + ' = ', t * 10, ' + ', k], { load: [t, k], board: n, say: 'Eli wrote ' + t + ' + ' + k + '. Fix it.',
    why: t + ' + ' + k + ' is only ' + (t + k) + '. The ' + t + ' means ' + t + ' beams: ' + t * 10 + '. <b>' + n + ' = ' + t * 10 + ' + ' + k + '</b>.' }); };
  var LEVELS = [
    { name: 'Pull it apart', n: 2, gen: apart },
    { name: 'Put it together', n: 2, gen: together },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? apart() : together(); } }
  ];
  var checkSet = function () { return [apart(), together(), oops(), apart(), together(), apart()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>47 = 40 + 7</em>!')); B.draw({ board: '40+7', loads: [{ t: 4, k: 7 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, B.fill(['63 = ', 6, ' tens ', 3, ' ones'], { load: [6, 3], board: 63, say: 'Warm-up. Fill in the tens and ones.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me pull it apart', run: function (sc) {
    B.watch(sc, 'Watch me <em>pull 58 apart</em>.', [
      { o: { board: 58, loads: [{ t: 5, k: 8 }] }, line: '58 is 5 beams and 8 blocks.' },
      { o: { board: 58, loads: [{ t: 5, k: 8, tags: { b: 5 } }] }, line: 'The beams: 10, 20, 30, 40, 50.' },
      { o: { board: '50+8', loads: [{ t: 5, k: 8, tags: { b: 5 } }] }, line: 'Beams 50, blocks 8. <b>58 = 50 + 8</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the beams by tens first.', false]; PV.ask(sc, B.fill(['36 = ', 30, ' + ', 6], { load: [3, 6], board: 36, say: 'Pull 36 apart. Beams plus blocks.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me put it together', run: function (sc) {
    B.watch(sc, 'Watch me. <em>70 + 4</em>.', [
      { o: { board: '70+4', loads: [{ t: 0, k: 0, x: 30 }], piles: true }, line: '70 is 7 beams.' },
      { o: { board: '70+4', loads: [{ t: 7, k: 0, x: 30, tags: { b: 7 } }], piles: true }, line: '10, 20, 30, 40, 50, 60, 70.' },
      { o: { board: '70+4', loads: [{ t: 7, k: 4, x: 30 }], piles: true }, line: '4 is 4 blocks.' },
      { o: { board: 74, loads: [{ t: 7, k: 4, x: 30 }], piles: true }, line: '<b>70 + 4 = 74</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many beams make 50?', false]; PV.ask(sc, B.build(59, { board: '50+9', say: '50 + 9. Build it.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can write <em>tens plus ones</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Write your house number as tens plus ones.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): count the beams by tens out loud, one at a time */
  var reteach = function (sc, back) { var g = B.again(back), st = [{ o: { board: 34, loads: [{ t: 3, k: 4 }] }, line: 'In 34, the 3 is 30, not 3.' }];
    [1, 2, 3].forEach(function (t) { st.push({ o: { board: 34, loads: [{ t: 3, k: 4, tags: { b: t } }] }, line: 'One beam is 10 blocks: ' + t * 10 + '.', wait: 1100 }); });
    st.push({ o: { board: '30+4', loads: [{ t: 3, k: 4, tags: { b: 3, k: 4 } }] }, line: '3 beams are 30 blocks. <b>34 = 30 + 4</b>.' });
    B.watch(sc, 'Let\'s count the beams by tens.', st, function () {
      g.we(); PV.nextHint = ['Each beam is 10.', false];
      var t = R(2, 8), k = R(1, 9); PV.ask(sc, B.fill([(t * 10 + k) + ' = ', t * 10, ' + ', k], { load: [t, k], board: t * 10 + k, say: 'Pull it apart. Beams plus blocks.' }), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-tens4', game: { game: 'yard', skill: 'MATH.PV.L02.01', lv: 'A4' }, skill: 'I can write a number as tens plus ones.', builds: 'Level 1, Lesson 6: fill in the tens and ones', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
