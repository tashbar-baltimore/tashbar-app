/* v2/app/g1-math/tens1.js: Level 1 Math, Lesson 4: count by tens to 100 (MATH.NUM.L02.01 counting; her book 1.2: count by tens).
   I can count by tens to 100. Builds on Lesson 3 (counting to 20).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: count by tens) does the practice.
   World (bworld.js): the building yard. A beam is 10 blocks.
   Two ways: count the beams (10, 20, 30 ...) and say what comes next (30, 40, [50]) as one more beam goes on.
   The mistake taught head-on: each beam is 10, so 6 beams are 60, not 6 (Eli says 6, in the check).
   Teach it again, another way (L.reteach): one beam's ten blocks counted, then each new beam says the next ten.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-cake-cover.webp', endAlt: 'Shmuli proudly holds up a frosted cake in the bakery beside Abba' };
  var cnt = function () { return B.read(R(3, 10), 0, { say: 'How many blocks? Count the beams by tens.' }); };
  var next = function () { var t = R(2, 8); return B.fill([(t - 1) * 10 + ', ' + t * 10 + ', ', (t + 1) * 10], { load: [t + 1, 0], tags: { b: t }, say: 'What comes next? Count by tens.',
    why: 'One more beam is 10 more: ' + t * 10 + ', <b>' + (t + 1) * 10 + '</b>.' }); };
  var oops = function () { var t = R(4, 9); return B.read(t, 0, { say: 'Eli says ' + t + '. How many blocks really?', why: 'Each beam is 10 blocks. ' + t + ' beams: count by tens to <b>' + t * 10 + '</b>.' }); };
  var LEVELS = [
    { name: 'Count by tens', n: 2, gen: cnt },
    { name: 'What comes next?', n: 2, gen: next },
    { name: 'To 100', n: 2, gen: function () { return R(0, 1) ? B.read(10, 0, { say: 'How many blocks? Count by tens.' }) : next(); } }
  ];
  var checkSet = function () { return [cnt(), next(), oops(), next(), cnt(), next()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: count by <em>tens</em> to 100!')); B.draw({ board: 100, loads: [{ t: 10, k: 0, tags: { b: 10 } }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, B.read(1, R(3, 8), { say: 'Warm-up. How many blocks? Start at 10.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count', run: function (sc) {
    var st = [{ o: { loads: [{ t: 7, k: 0 }] }, line: 'Each beam is 10. I count by tens.' }];
    [1, 2, 3, 4, 5, 6, 7].forEach(function (t) { st.push({ o: { loads: [{ t: 7, k: 0, tags: { b: t } }] }, line: t * 10 + '.', wait: 750 }); });
    st.push({ o: { board: 70, loads: [{ t: 7, k: 0, tags: { b: 7 } }] }, line: '7 beams: <b>70</b> blocks.' });
    B.watch(sc, 'Watch me <em>count by tens</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap each beam: 10, 20, 30 ...', false]; PV.ask(sc, B.read(5, 0, { say: 'How many blocks? Count the beams by tens.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me go on', run: function (sc) {
    B.watch(sc, 'Watch me. <em>What comes next?</em>', [
      { o: { board: '20, 30, ?', loads: [{ t: 3, k: 0, x: 30, tags: { b: 3 } }], piles: true }, line: '20, 30. One more beam.' },
      { o: { board: '20, 30, 40', loads: [{ t: 4, k: 0, x: 30, tags: { b: 4 }, newb: 1 }], piles: true }, line: '10 more: <b>40</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One more beam is 10 more.', false]; PV.ask(sc, B.fill(['50, 60, ', 70], { load: [7, 0], tags: { b: 6 }, say: 'What comes next? Count by tens.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count by <em>tens</em> to 100!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Count fingers by tens with your family.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): count one beam's ten blocks, then each new beam is the next ten */
  var reteach = function (sc, back) { var g = B.again(back), st = [{ o: { loads: [{ t: 0, k: 10, x: 40, tags: { k: 10 }, from: 0 }] }, line: '1, 2, 3, ... 10. That is one beam.' }];
    [1, 2, 3, 4].forEach(function (t) { st.push({ o: { loads: [{ t: t, k: 0, x: 34, tags: { b: t }, newb: 1 }] }, line: t === 1 ? '10.' : 'Another 10: ' + t * 10 + '.', wait: 1100 }); });
    st.push({ o: { board: 40, loads: [{ t: 4, k: 0, x: 34, tags: { b: 4 } }] }, line: '4 beams are <b>40</b>.' });
    B.watch(sc, 'Let\'s see why a beam is 10.', st, function () {
      g.we(); PV.nextHint = ['Each beam is 10 more.', false];
      PV.ask(sc, B.read(R(3, 8), 0, { say: 'How many blocks? Count the beams by tens.' }), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-tens1', game: { game: 'yard', skill: 'MATH.NUM.L02.01', lv: 'K5' }, skill: 'I can count by tens to 100.', builds: 'Level 1, Lesson 3: counting to 20', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
