/* v2/app/g1-math/tenml.js: Level 1 Math, Lesson 17: 10 more and 10 less (MATH.PV.L02.03; the Grade 2 practice-book order: tens and ones, then "10 more, 10 less").
   I can find 10 more and 10 less. Builds on Lesson 16 (compare numbers) and Lesson 6 (tens and ones).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: ten more, ten less) does the practice.
   World (bworld.js): the building yard. 10 more is one more beam; 10 less is one beam off. The blocks stay.
   Two ways: 10 more (put on a beam) and 10 less (take off a beam), then say the new number.
   The mistake taught head-on: 10 more changes the tens, not the ones (Eli says 10 more than 46 is 47, in the check).
   Teach it again, another way (L.reteach): a row of numbers, 16, 26, 36, 46: only the first digit grows.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-ding-p7.webp', endAlt: 'Eli points and laughs as Pita pulls the bell rope with his teeth, making the bell ring' };
  var more = function () { var t = R(1, 8), k = R(1, 9), n = t * 10 + k; return B.change(t, k, 1, { say: '10 more than ' + n + '? Put on a beam.' }); };
  var less = function () { var t = R(2, 9), k = R(1, 9), n = t * 10 + k; return B.change(t, k, -1, { say: '10 less than ' + n + '? Take off a beam.' }); };
  var oops = function () { var t = R(2, 7), k = R(2, 8), n = t * 10 + k; return B.change(t, k, 1, { say: 'Eli says 10 more than ' + n + ' is ' + (n + 1) + '. Put on a beam.',
    why: '10 more is one more beam, not one more block. ' + n + ' → <b>' + (n + 10) + '</b>.' }); };
  var LEVELS = [
    { name: '10 more', n: 2, gen: more },
    { name: '10 less', n: 2, gen: less },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? more() : less(); } }
  ];
  var checkSet = function () { return [more(), less(), oops(), less(), more(), less()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>10 more</em> and <em>10 less</em>!')); B.draw({ board: '35 → 45', loads: [{ t: 4, k: 5, newb: 1 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, B.more(R(3, 5) * 10 + R(1, 9), R(6, 8) * 10 + R(1, 9), { say: 'Warm-up. Which is more? Tap it.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: 10 more', run: function (sc) {
    B.watch(sc, 'Watch me. <em>10 more than 34</em>.', [
      { o: { board: 34, loads: [{ t: 3, k: 4, x: 30 }], piles: true }, line: '34 is 3 beams and 4 blocks.' },
      { o: { board: 34, loads: [{ t: 4, k: 4, x: 30, newb: 1 }], piles: true }, line: '10 more: put on one beam.' },
      { o: { board: 44, loads: [{ t: 4, k: 4, x: 30 }], piles: true }, line: '4 beams, 4 blocks. <b>44</b>. The blocks did not change.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the beam pile once.', false]; PV.ask(sc, B.change(5, 2, 1, { say: '10 more than 52? Put on a beam.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: 10 less', run: function (sc) {
    B.watch(sc, 'Watch me. <em>10 less than 67</em>.', [
      { o: { board: 67, loads: [{ t: 6, k: 7, x: 30 }] }, line: '67 is 6 beams and 7 blocks.' },
      { o: { board: 67, loads: [{ t: 6, k: 7, x: 30, gone: { b: [5] } }] }, line: '10 less: take off one beam.' },
      { o: { board: 57, loads: [{ t: 5, k: 7, x: 30 }] }, line: '5 beams, 7 blocks. <b>57</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap one beam to take it off.', false]; PV.ask(sc, B.change(8, 3, -1, { say: '10 less than 83? Take off a beam.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find <em>10 more</em> and <em>10 less</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'What is 10 more than your age?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): a beam at a time; the numbers on the board, only the first digit grows */
  var reteach = function (sc, back) { var g = B.again(back), st = [];
    [1, 2, 3, 4].forEach(function (t) { st.push({ o: { board: t * 10 + 6, loads: [{ t: t, k: 6, x: 30, newb: 1 }] }, line: (t * 10 + 6) + '.', wait: 1100 }); });
    st.push({ o: { board: '16 26 36 46', loads: [{ t: 4, k: 6, x: 30 }] }, line: '16, 26, 36, 46. Only the tens grow. The 6 stays.' });
    B.watch(sc, 'Let\'s put on beams one at a time.', st, function () {
      g.we(); PV.nextHint = ['Only the tens change.', false];
      var t = R(2, 7), k = R(1, 9); PV.ask(sc, B.change(t, k, 1, { say: '10 more than ' + (t * 10 + k) + '? Put on a beam.' }), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-tenml', game: { game: 'yard', skill: 'MATH.PV.L02.03' }, skill: 'I can find 10 more and 10 less.', builds: 'Level 1, Lesson 16: compare numbers', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
