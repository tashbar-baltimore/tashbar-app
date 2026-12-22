/* v2/app/g1-math/cmp.js: Level 1 Math, Lesson 16: compare two-digit numbers with >, < and = (MATH.PV.L02.02; the Grade 2 practice-book order: "compare (>, <, =)" right after place value).
   I can compare two numbers. Builds on Lesson 10 (what a digit is worth).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (the Builders' Yard: compare two loads with >, < or =) does the practice.
   World (bworld.js): the building yard. Two loads side by side; beams first, then blocks.
   Two ways: which is more (tap the load: beams first; same beams, then blocks) and the sign (>, < or = on the chalkboard).
   The mistake taught head-on: more blocks do not make it more when it has fewer beams (Eli says 29 is more than 31, in the check).
   Teach it again, another way (L.reteach): line the loads up beam by beam; the one with a beam left over is more.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, B = BW;
  var PIC = { end: '/pics/g1-hop-p8.webp', endAlt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh' };
  var two = function () { var a = R(2, 8) * 10 + R(0, 9), b = a; while (b === a) b = R(0, 1) ? Math.floor(a / 10) * 10 + R(0, 9) : R(2, 8) * 10 + R(0, 9); return [a, b]; };
  var more = function () { var p = two(); return B.more(p[0], p[1], { fewer: R(0, 2) === 0 }); };
  var sign = function () { var p = R(0, 5) ? two() : (function () { var a = R(21, 89); return [a, a]; })(); return B.sign(p[0], p[1]); };
  var oops = function () { var t = R(2, 7), a = t * 10 + R(7, 9), b = (t + 1) * 10 + R(0, 2); return B.more.apply(null, (R(0, 1) ? [a, b] : [b, a]).concat([{ say: 'Eli says ' + a + ' is more. Tap the one that is more.',
    why: 'Beams first: ' + t + ' and ' + (t + 1) + '. ' + b + ' has more beams, so <b>' + b + '</b> is more. Its blocks do not matter.' }])); };
  var LEVELS = [
    { name: 'Which is more?', n: 2, gen: more },
    { name: 'The sign', n: 2, gen: sign },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? more() : sign(); } }
  ];
  var checkSet = function () { return [more(), sign(), oops(), sign(), more(), sign()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: which is <em>more</em>?')); B.draw({ board: '42 > 38', loads: [{ t: 4, k: 2, lab: 42 }, { t: 3, k: 8, lab: 38 }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, B.fill(['In 64, the 6 is worth ', 60], { load: [6, 4], board: 64, say: 'Warm-up. What is the 6 worth?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me compare', run: function (sc) {
    B.watch(sc, 'Watch me. <em>Which is more?</em>', [
      { o: { loads: [{ t: 3, k: 9, lab: 39 }, { t: 5, k: 1, lab: 51 }] }, line: 'Beams first: 3 beams and 5 beams.' },
      { o: { loads: [{ t: 3, k: 9, lab: 39 }, { t: 5, k: 1, lab: 51, btn: 1, on: true }] }, line: '5 beams is more. <b>51</b> is more.' },
      { o: { loads: [{ t: 4, k: 2, lab: 42 }, { t: 4, k: 7, lab: 47 }] }, line: 'Same beams? Look at the blocks.' },
      { o: { loads: [{ t: 4, k: 2, lab: 42 }, { t: 4, k: 7, lab: 47, btn: 1, on: true }] }, line: '7 blocks is more. <b>47</b> is more.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the beams first.', false]; PV.ask(sc, B.more(62, 58), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me use the sign', run: function (sc) {
    B.watch(sc, 'Watch me <em>put the sign</em>.', [
      { o: { board: '45 ? 32', loads: [{ t: 4, k: 5, lab: 45 }, { t: 3, k: 2, lab: 32 }] }, line: '45 has more beams. 45 is more.' },
      { o: { board: '45 &gt; 32', loads: [{ t: 4, k: 5, lab: 45 }, { t: 3, k: 2, lab: 32 }] }, line: 'The open side faces the bigger number. <b>45 &gt; 32</b>.' },
      { o: { board: '26 = 26', loads: [{ t: 2, k: 6, lab: 26 }, { t: 2, k: 6, lab: 26 }] }, line: 'Same beams, same blocks: <b>=</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Open side to the bigger number.', false]; PV.ask(sc, B.sign(27, 72), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can compare two <em>numbers</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The yard', home: 'Which is more: your age or 20?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): match the beams one to one; the load with a beam left over is more */
  var reteach = function (sc, back) { var g = B.again(back);
    B.watch(sc, 'Let\'s match the beams.', [
      { o: { loads: [{ t: 2, k: 9, lab: 29 }, { t: 3, k: 1, lab: 31 }] }, line: '29 has many blocks. Is it more?' },
      { o: { loads: [{ t: 2, k: 9, lab: 29, tags: { b: 2 } }, { t: 3, k: 1, lab: 31, tags: { b: 2 } }] }, line: 'Match: beam, beam. Beam, beam.' },
      { o: { loads: [{ t: 2, k: 9, lab: 29, tags: { b: 2 } }, { t: 3, k: 1, lab: 31, tags: { b: 3 }, newb: 1 }] }, line: '31 has a beam left over: 10 more.' },
      { o: { loads: [{ t: 2, k: 9, lab: 29 }, { t: 3, k: 1, lab: 31, btn: 1, on: true }] }, line: '9 blocks are less than a beam. <b>31</b> is more.' }], function () {
      g.we(); PV.nextHint = ['Match the beams. Who has one left over?', false];
      var t = R(3, 7); PV.ask(sc, B.more(t * 10 + R(7, 9), (t + 1) * 10 + R(0, 3)), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B.SCENE, reteach: reteach, id: 'g1-cmp', game: { game: 'yard', skill: 'MATH.PV.L02.02' }, skill: 'I can compare two numbers.', builds: 'Level 1, Lesson 10: what a digit is worth', grower: { label: 'Beams', slots: 24 }, screens: S }); });
})();
