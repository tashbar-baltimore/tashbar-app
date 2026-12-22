/* v2/app/g1-math/pv1.js: Level 1 Math, Lesson 10: what a digit is worth (MATH.PV.L02.01; her book 1.2: place value of the underlined digit).
   I can tell what a digit is worth. Builds on Lesson 7 (tens plus ones).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: what is the digit worth?) does the practice.
   World (bworld.js): the building yard. A beam is 10 blocks; a block is 1.
   Two ways: say what one digit is worth (in 47, the 4 is worth [40]) and find the load where a digit is worth that much (which load has a 4 worth 40?).
   The mistake taught head-on: a digit in the tens place is worth tens (Eli says the 6 in 63 is worth 6, in the check).
   Teach it again, another way (L.reteach): the same digit in two places: 4 blocks, then 4 beams.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-reads-p7.webp', endAlt: 'Shmuli and Eli hug each other, laughing, with Abba hugging them both' };
  var pair = function () { var a = R(1, 9), b = R(1, 9); while (b === a) b = R(1, 9); return [a, b]; };
  var worth = function (tens) { var p = pair(), n = p[0] * 10 + p[1], d = tens ? p[0] : p[1], w = tens ? d * 10 : d;
    return B.fill(['In ' + n + ', the ' + d + ' is worth ', w], { load: [p[0], p[1]], board: n, say: 'What is the ' + d + ' worth?',
      why: 'The ' + d + ' is in the ' + (tens ? 'tens place: ' + d + (d === 1 ? ' beam' : ' beams') : 'ones place: ' + d + (d === 1 ? ' block' : ' blocks')) + '. It is worth <b>' + w + '</b>.' }); };
  var which = function () { var p = pair(), a = p[0] * 10 + p[1], b = p[1] * 10 + p[0], d = p[0], tens = R(0, 1) === 1, t = tens ? 0 : 1;
    if (R(0, 1)) { var x = a; a = b; b = x; t = 1 - t; }
    return B.pick(a, b, t, { say: 'Which load has a ' + d + ' worth ' + (tens ? d * 10 : d) + '?', why: 'A ' + d + ' worth ' + (tens ? d * 10 : d) + ' is ' + d + (tens ? (d === 1 ? ' beam' : ' beams') + ', in the tens place' : (d === 1 ? ' block' : ' blocks') + ', in the ones place') + ': <b>' + [a, b][t] + '</b>.' }); };
  var oops = function () { var p = pair(), n = p[0] * 10 + p[1]; return B.fill(['In ' + n + ', the ' + p[0] + ' is worth ', p[0] * 10], { load: [p[0], p[1]], board: n, say: 'Eli says the ' + p[0] + ' is worth ' + p[0] + '. Fix it.',
    why: 'The ' + p[0] + ' is in the tens place. It means ' + p[0] + (p[0] === 1 ? ' beam' : ' beams') + ': <b>' + p[0] * 10 + '</b>.' }); };
  var LEVELS = [
    { name: 'What is it worth?', n: 2, gen: function () { return worth(R(0, 1) === 1); } },
    { name: 'Find the load', n: 2, gen: which },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? worth(true) : which(); } }
  ];
  var checkSet = function () { return [worth(true), which(), oops(), worth(false), which(), worth(true)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: what is a <em>digit</em> worth?')); B.draw({ board: 44, loads: [{ t: 4, k: 4 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, B.fill(['52 = ', 50, ' + ', 2], { load: [5, 2], board: 52, say: 'Warm-up. Pull 52 apart.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    B.watch(sc, 'Watch me. <em>What is the 3 worth?</em>', [
      { o: { board: 35, loads: [{ t: 3, k: 5 }] }, line: '35. The 3 is first: the tens place.' },
      { o: { board: 35, loads: [{ t: 3, k: 5, tags: { b: 3 } }] }, line: '3 beams: 10, 20, 30.' },
      { o: { board: 35, loads: [{ t: 3, k: 5, tags: { b: 3 } }] }, line: 'In 35, the 3 is worth <b>30</b>. The 5 is worth 5.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['First digit: beams. Count them by tens.', false]; PV.ask(sc, B.fill(['In 72, the 7 is worth ', 70], { load: [7, 2], board: 72, say: 'What is the 7 worth?' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me find it', run: function (sc) {
    B.watch(sc, 'Watch me. <em>A 2 worth 20</em>.', [
      { o: { loads: [{ t: 2, k: 6, lab: 26 }, { t: 6, k: 2, lab: 62 }] }, line: 'A 2 worth 20 is 2 beams.' },
      { o: { loads: [{ t: 2, k: 6, lab: 26, btn: 0, on: true }, { t: 6, k: 2, lab: 62 }] }, line: '<b>26</b> has 2 beams. In 62, the 2 is just 2 blocks.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Worth 8: 8 blocks. Find the 8 blocks.', false]; PV.ask(sc, B.pick(18, 81, 0, { say: 'Which load has an 8 worth 8?', why: 'An 8 worth 8 is 8 blocks: <b>18</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell what a <em>digit</em> is worth!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Find a number at home. What is each digit worth?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the same digit in two places: 4 blocks, then 4 beams */
  var reteach = function (sc, back) { var g = B.again(back);
    B.watch(sc, 'Let\'s look at two 4s.', [
      { o: { board: 44, loads: [{ t: 0, k: 4, x: 50 }] }, line: 'The last 4 is 4 blocks: worth 4.' },
      { o: { board: 44, loads: [{ t: 4, k: 4, newb: 4 }] }, line: 'The first 4 is 4 beams.' },
      { o: { board: 44, loads: [{ t: 4, k: 4, tags: { b: 4 } }] }, line: '4 beams: 10, 20, 30, 40. Worth <b>40</b>.' }], function () {
      g.we(); PV.nextHint = ['Is it beams or blocks?', false];
      var p = pair(); PV.ask(sc, B.fill(['In ' + (p[0] * 10 + p[1]) + ', the ' + p[0] + ' is worth ', p[0] * 10], { load: [p[0], p[1]], board: p[0] * 10 + p[1], say: 'What is the ' + p[0] + ' worth?' }), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-pv1', game: { game: 'yard', skill: 'MATH.PV.L02.01', lv: 'AW' }, skill: 'I can tell what a digit is worth.', builds: 'Level 1, Lesson 7: tens plus ones', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
