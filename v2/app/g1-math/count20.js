/* v2/app/g1-math/count20.js: Level 1 Math, Lesson 3: count to 20 (MATH.NUM.L02.01 counting; her book 1.2: count and color to 20).
   I can count to 20. Builds on Level K: Ten and Some More.
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: ten and some more, 11 to 20) does the practice.
   World (bworld.js): the building yard. A beam is 10 blocks; a block is 1.
   Two ways: count it (a beam is 10, then count on the blocks: 11, 12, 13) and build it (1 beam and some blocks).
   The mistake taught head-on: a beam is 10, not 1 (Eli counts 1 beam and 4 blocks as 5, in the check).
   Teach it again, another way (L.reteach): count all ten blocks of the beam one by one, then keep going.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-sukkah-p7.webp', endAlt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah' };
  var cnt = function () { var k = R(1, 9); return B.read(1, k, { say: 'How many blocks? Start at 10.', why: 'The beam is 10. Count on: ' + [11, 12, 13, 14, 15, 16, 17, 18, 19].slice(0, k).join(', ') + '. <b>' + (10 + k) + '</b>.' }); };
  var build = function () { var n = R(11, 19); return B.build(n, { why: n + ' is 10 and ' + (n - 10) + ' more: <b>1 beam and ' + (n - 10) + ' blocks</b>.' }); };
  var oops = function () { var k = R(3, 7); return B.read(1, k, { say: 'Eli says ' + (k + 1) + '. How many blocks really?', why: 'The beam is 10 blocks, not 1. 10 and ' + k + ' more: <b>' + (10 + k) + '</b>.' }); };
  var LEVELS = [
    { name: 'Count on from 10', n: 2, gen: cnt },
    { name: 'Build it', n: 2, gen: build },
    { name: 'Up to 20', n: 2, gen: function () { return R(0, 1) ? B.build(20, { why: '20 is <b>2 beams</b>: 10 and 10 more.' }) : cnt(); } }
  ];
  var checkSet = function () { return [cnt(), build(), oops(), build(), cnt(), build()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: count to <em>20</em>!')); B.draw({ board: 20, loads: [{ t: 2, k: 0 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, B.read(0, R(6, 9), { say: 'Warm-up. How many blocks? Tap to count.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count', run: function (sc) {
    var st = [{ o: { loads: [{ t: 1, k: 6 }] }, line: 'A beam is 10 blocks. I start at 10.' }, { o: { loads: [{ t: 1, k: 6, tags: { b: 1 } }] }, line: '10.', wait: 900 }];
    [1, 2, 3, 4, 5, 6].forEach(function (k) { st.push({ o: { loads: [{ t: 1, k: 6, tags: { b: 1, k: k } }] }, line: 10 + k + '.', wait: 700 }); });
    st.push({ o: { board: 16, loads: [{ t: 1, k: 6, tags: { b: 1, k: 6 } }] }, line: '<b>16</b> blocks.' });
    B.watch(sc, 'Watch me <em>count on from 10</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say 10 for the beam. Then count on.', false]; PV.ask(sc, B.read(1, 8), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me build', run: function (sc) {
    B.watch(sc, 'Watch me <em>build 13</em>.', [
      { o: { board: 13, loads: [{ t: 0, k: 0, x: 30 }], piles: true }, line: '13 is 10 and 3 more.' },
      { o: { board: 13, loads: [{ t: 1, k: 0, x: 30, tags: { b: 1 } }], piles: true }, line: 'One beam: 10.' },
      { o: { board: 13, loads: [{ t: 1, k: 3, x: 30, tags: { b: 1, k: 3 } }], piles: true }, line: '3 blocks: 11, 12, 13. <b>13</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['1 beam is 10. How many more?', false]; PV.ask(sc, B.build(17), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count to <em>20</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Count 15 spoons: 10, then 5 more.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): count every block of the beam, one by one, then keep going */
  var reteach = function (sc, back) { var g = B.again(back), st = [{ o: { loads: [{ t: 0, k: 10, x: 34 }, { t: 0, k: 4, x: 52 }] }, line: 'Let\'s count every block.' }];
    st.push({ o: { loads: [{ t: 0, k: 10, x: 34, tags: { k: 10 }, from: 0 }, { t: 0, k: 4, x: 52 }] }, line: '1, 2, 3, ... 10.', wait: 1200 });
    st.push({ o: { loads: [{ t: 0, k: 10, x: 34, tags: { k: 10 }, from: 0 }, { t: 0, k: 4, x: 52, tags: { k: 4 }, from: 10 }] }, line: '11, 12, 13, 14.', wait: 1200 });
    st.push({ o: { loads: [{ t: 1, k: 4, x: 40, newb: 1 }] }, line: 'The 10 snap into a beam. Still <b>14</b>.' });
    B.watch(sc, 'Let\'s count every block.', st, function () {
      g.we(); PV.nextHint = ['The beam is 10. Count on.', false];
      PV.ask(sc, B.read(1, R(2, 9)), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-count20', game: { game: 'yard', skill: 'MATH.NUM.L02.01', lv: 'K2' }, skill: 'I can count to 20.', builds: 'Level K: Ten and Some More', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
