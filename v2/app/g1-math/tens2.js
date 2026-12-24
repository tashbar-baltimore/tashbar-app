/* v2/app/g1-math/tens2.js: Level 1 Math, Lesson 5: tens and ones (MATH.PV.L02.01; her book 1.2: tens and ones, make ten bars).
   I can show a number with tens and ones. Builds on Lesson 4 (counting by tens).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: build the number) does the practice.
   World (bworld.js): the building yard, the same place as the game. A beam is 10 blocks; a block is 1. The number is on the chalkboard.
   Two ways: build it (tap the beam pile and the block pile) and read it (count the beams by tens, then the blocks).
   The mistake taught head-on: the tens digit is beams, not blocks (Eli builds 34 with 3 blocks and 4 beams, in the check).
   Teach it again, another way (L.reteach): ten loose blocks snap into one beam, again and again.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-pita2-p8.webp', endAlt: 'Zeidy, Shmuli and Eli laugh at Pita, who is happily eating a fig' };
  var build = function () { return B.build(R(2, 9) * 10 + R(1, 9)); };
  var read = function () { return B.read(R(2, 8), R(1, 9)); };
  var oops = function () { var t = R(2, 4), k = R(5, 8); return B.build(t * 10 + k, { say: 'Eli put ' + t + ' blocks and ' + k + ' beams. Build ' + (t * 10 + k) + ' right.',
    why: 'The first digit is the tens: ' + t + ' beams. The second is the ones: ' + k + ' blocks. <b>' + t + ' beams, ' + k + ' blocks</b>.' }); };
  var LEVELS = [
    { name: 'Build it', n: 2, gen: build },
    { name: 'Read it', n: 2, gen: read },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? build() : read(); } }
  ];
  var checkSet = function () { return [build(), read(), oops(), read(), build(), read()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: build numbers with <em>beams</em> and <em>blocks</em>!')); B.draw({ board: 34, loads: [{ t: 3, k: 4 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, B.read(5, 0, { say: 'Warm-up. Count the beams by tens.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me build', run: function (sc) {
    var st = [{ o: { board: 46, loads: [{ t: 0, k: 0, x: 30 }], piles: true }, line: '46. The 4 is tens. The 6 is ones.' }];
    [1, 2, 3, 4].forEach(function (t) { st.push({ o: { board: 46, loads: [{ t: t, k: 0, x: 30, tags: { b: t } }], piles: true }, line: t * 10 + '.', wait: 800 }); });
    [1, 2, 3, 4, 5, 6].forEach(function (k) { st.push({ o: { board: 46, loads: [{ t: 4, k: k, x: 30, tags: { b: 4, k: k } }], piles: true }, line: 40 + k + '.', wait: 700 }); });
    st.push({ o: { board: 46, loads: [{ t: 4, k: 6, x: 30 }], piles: true }, line: '4 beams and 6 blocks make <b>46</b>.' });
    B.watch(sc, 'Watch me <em>build 46</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['First digit: beams. Second digit: blocks.', false]; PV.ask(sc, B.build(52), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me read', run: function (sc) {
    var st = [{ o: { loads: [{ t: 3, k: 5 }] }, line: 'How many? Beams first.' }];
    [1, 2, 3].forEach(function (t) { st.push({ o: { loads: [{ t: 3, k: 5, tags: { b: t } }] }, line: t * 10 + '.', wait: 800 }); });
    [1, 2, 3, 4, 5].forEach(function (k) { st.push({ o: { loads: [{ t: 3, k: 5, tags: { b: 3, k: k } }] }, line: 30 + k + '.', wait: 700 }); });
    st.push({ o: { board: 35, loads: [{ t: 3, k: 5, tags: { b: 3, k: 5 } }] }, line: '3 tens and 5 ones: <b>35</b>.' });
    B.watch(sc, 'Watch me <em>read it</em>.', st);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the beams: 10, 20, ... Then the blocks.', false]; PV.ask(sc, B.read(6, 3), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can build numbers with <em>tens</em> and <em>ones</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Show 23 with spoons: bunches of 10, and 3.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): ten loose blocks snap into one beam */
  var reteach = function (sc, back) { var g = B.again(back), st = [{ o: { loads: [{ t: 0, k: 0, x: 30 }] }, line: 'Let\'s make 24 from loose blocks.' }];
    st.push({ o: { loads: [{ t: 0, k: 10, x: 30, tags: { k: 10 }, from: 0 }] }, line: '10 blocks.', wait: 1100 });
    st.push({ o: { loads: [{ t: 1, k: 0, x: 30, newb: 1 }] }, line: 'Snap! 10 blocks make 1 beam.' });
    st.push({ o: { loads: [{ t: 1, k: 10, x: 30 }] }, line: '10 more blocks.', wait: 1100 });
    st.push({ o: { loads: [{ t: 2, k: 0, x: 30, newb: 1 }] }, line: 'Snap! 2 beams: 20.' });
    st.push({ o: { board: 24, loads: [{ t: 2, k: 4, x: 30, newk: 4 }] }, line: '4 blocks left over. <b>24</b>: 2 beams, 4 blocks.' });
    B.watch(sc, 'Let\'s snap 10 blocks into a beam.', st, function () {
      g.we(); PV.nextHint = ['How many tens? That many beams.', false];
      PV.ask(sc, B.build(R(2, 6) * 10 + R(1, 9)), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-tens2', game: { game: 'yard', skill: 'MATH.PV.L02.01', lv: 'A2' }, skill: 'I can show a number with tens and ones.', builds: 'Level 1, Lesson 4: counting by tens', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
