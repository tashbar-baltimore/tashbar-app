/* v2/app/g1-math/tens3.js: Level 1 Math, Lesson 6: fill in the tens and ones (MATH.PV.L02.01; her book 1.2: fill in the tens and ones).
   I can fill in the tens and ones of a number. Builds on Lesson 5 (tens and ones).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: build it from the words) does the practice.
   World (bworld.js): the building yard. A beam is 10 blocks; a block is 1.
   Two ways: from the words to the load (4 tens and 7 ones: build it) and from the load to the words (fill 47 = [4] tens [7] ones).
   The mistake taught head-on: the order (7 tens and 4 ones is 74, not 47; Eli built 47, in the check).
   Teach it again, another way (L.reteach): a tens box and a ones box on the chalkboard; each beam is a mark in tens, each block in ones.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-hop-cover.webp', endAlt: 'Shmuli laughs as he holds up Hop the bunny in the bakery, with trays of challah behind him' };
  var words = function () { var t = R(2, 9), k = R(1, 9), on = k === 1 ? ' one' : ' ones'; return B.build(t * 10 + k, { board: t + ' tens ' + k + on, say: t + ' tens and ' + k + on + '. Build it.' }); };
  var fill = function () { var t = R(2, 9), k = R(2, 9), n = t * 10 + k; /* k from 2: the box sits before the word ones */ return B.fill([n + ' = ', t, ' tens ', k, ' ones'], { load: [t, k], board: n, say: 'Fill in the tens and the ones.',
    why: t + ' beams: ' + t + ' tens. ' + k + ' blocks: ' + k + ' ones. <b>' + n + ' = ' + t + ' tens ' + k + ' ones</b>.' }); };
  var oops = function () { var t = R(6, 9), k = R(2, 5); return B.build(t * 10 + k, { board: t + ' tens ' + k + ' ones', say: t + ' tens and ' + k + ' ones. Eli built ' + (k * 10 + t) + '. Build it right.',
    why: t + ' tens is ' + t + ' beams. ' + k + ' ones is ' + k + ' blocks. That is <b>' + (t * 10 + k) + '</b>, not ' + (k * 10 + t) + '.' }); };
  var LEVELS = [
    { name: 'Words to blocks', n: 2, gen: words },
    { name: 'Blocks to words', n: 2, gen: fill },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? words() : fill(); } }
  ];
  var checkSet = function () { return [words(), fill(), oops(), fill(), words(), fill()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>tens</em> and <em>ones</em> in words!')); B.draw({ board: '5 tens 3 ones', loads: [{ t: 5, k: 3 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, B.build(R(2, 5) * 10 + R(1, 9), { say: 'Warm-up. Build this number.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me build', run: function (sc) {
    B.watch(sc, 'Watch me. <em>6 tens and 2 ones</em>.', [
      { o: { board: '6 tens 2 ones', loads: [{ t: 0, k: 0, x: 30 }], piles: true }, line: '6 tens: 6 beams.' },
      { o: { board: '6 tens 2 ones', loads: [{ t: 6, k: 0, x: 30, tags: { b: 6 } }], piles: true }, line: '10, 20, 30, 40, 50, 60.' },
      { o: { board: '6 tens 2 ones', loads: [{ t: 6, k: 2, x: 30, tags: { b: 6, k: 2 } }], piles: true }, line: '2 ones: 2 blocks. 61, 62.' },
      { o: { board: 62, loads: [{ t: 6, k: 2, x: 30 }], piles: true }, line: '6 tens and 2 ones is <b>62</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tens are beams. Ones are blocks.', false]; PV.ask(sc, B.build(38, { board: '3 tens 8 ones', say: '3 tens and 8 ones. Build it.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me fill in', run: function (sc) {
    B.watch(sc, 'Watch me. <em>Fill in the boxes</em>.', [
      { o: { board: 75, loads: [{ t: 7, k: 5 }] }, line: '75. Count the beams: 7. That is 7 tens.' },
      { o: { board: 75, loads: [{ t: 7, k: 5, tags: { k: 5 } }] }, line: 'Count the blocks: 5. That is 5 ones.' },
      { o: { board: '7 tens 5 ones', loads: [{ t: 7, k: 5 }] }, line: '<b>75 = 7 tens 5 ones</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the beams. Then count the blocks.', false]; PV.ask(sc, B.fill(['56 = ', 5, ' tens ', 6, ' ones'], { load: [5, 6], board: 56, say: 'Fill in the tens and the ones.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can fill in <em>tens</em> and <em>ones</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Say the tens and ones of your age.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): one beam at a time is one more ten; one block at a time is one more one */
  var reteach = function (sc, back) { var g = B.again(back), st = [];
    [1, 2, 3, 4].forEach(function (t) { st.push({ o: { board: t + ' tens 0 ones', loads: [{ t: t, k: 0, x: 30, newb: 1 }] }, line: 'A beam: ' + t + ' ten' + (t > 1 ? 's' : '') + '.', wait: 1000 }); });
    [1, 2, 3].forEach(function (k) { st.push({ o: { board: '4 tens ' + k + ' ones', loads: [{ t: 4, k: k, x: 30, newk: 1 }] }, line: 'A block: ' + k + ' one' + (k > 1 ? 's' : '') + '.', wait: 1000 }); });
    st.push({ o: { board: 43, loads: [{ t: 4, k: 3, x: 30 }] }, line: '4 tens 3 ones is <b>43</b>.' });
    B.watch(sc, 'Let\'s add one piece at a time.', st, function () {
      g.we(); PV.nextHint = ['Count the beams for tens.', false];
      var t = R(2, 8), k = R(2, 9); PV.ask(sc, B.fill([(t * 10 + k) + ' = ', t, ' tens ', k, ' ones'], { load: [t, k], board: t * 10 + k, say: 'Fill in the tens and the ones.' }), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-tens3', game: { game: 'yard', skill: 'MATH.PV.L02.01', lv: 'A3' }, skill: 'I can fill in the tens and ones of a number.', builds: 'Level 1, Lesson 5: tens and ones', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
