/* v2/app/g1-math/cback.js: Level 1 Math, Lesson 11: count back 1, 2 or 3 (MATH.OPS.L02.03; her book 1.2: counting back 1, 2 or 3).
   I can count on and back 1, 2 or 3 (its game level, Sky Bridges C1, is "Count on and back"; review l-k1-unit1-rev1). Builds on Lesson 2 (adding and taking away within 10).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; The Sky Bridges does the practice.
   Story (the unit world, yard.js: the sukkah yard): Eli hops back on the stepping stones across the yard. The stones are numbered
   1 to 20 and ARE the number line: he taps each stone Eli lands on, one hop at a time.
   The mistake taught head-on: do not count the stone he stands on (12 − 3: 11, 10, 9, never 12, 11, 10); Eli's slip in the check.
   Teach it again, another way (L.reteach): apples on the grass. He takes them away one at a time and counts back as each goes. */
(function () {
  var R = G1M.rnd, BG = G1M.big, Y = YARD;
  var PIC = { end: '/pics/g1-sukkah-p6.webp', endAlt: 'Shmuli and Eli run out of the house and point up at a rainbow over the sukkah' };
  var hop = function (a, k) { return Y.hop(a, -k); };
  var story = function () { var a = R(9, 17), k = R(2, 3); return Y.hop(a, -k, 'Eli is on ' + a + '. He hops back ' + k + '. Where is he?', 'Eli is on ' + a + '. He hops back ' + k + '.'); };
  var on = function () { return Y.hop(R(4, 14), R(1, 3)); };
  var LEVELS = [
    { name: 'Hop on and back to 10', n: 2, gen: function (k) { return k ? hop(R(4, 10), R(1, 3)) : Y.hop(R(4, 7), R(1, 3)); } },
    { name: 'Hop back to 20', n: 2, gen: function () { return hop(R(11, 20), R(2, 3)); } },
    { name: 'Stories', n: 2, gen: function (k) { return k ? story() : on(); } }
  ];
  var checkSet = function () { var c = R(13, 19);
    return [hop(R(5, 10), R(1, 3)), hop(R(12, 20), R(2, 3)), Y.slip(R(8, 19), -R(2, 3)), story(),
      { kind: 'pad', n: c - 3, max: 2, say: 'Count back. Write the answer.', show: BG(c + ' − 3 = ?'), short: c + ' − 3', why: 'Start at ' + c + '. Count back 3: ' + Y.seq(c, -3).join(', ') + '. <b>' + (c - 3) + '</b>.' },
      on()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>count on</em> and <em>count back</em>.') + '<p class="hline">Eli hops on the stones to the sukkah.</p>');
    Y.stones({ eli: 12 }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up. What is 1 less than 8?', show: BG('8 − 1 = ?'), short: '8 − 1', why: '1 less than 8 is <b>7</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count back', run: function (sc) {
    Y.watch(sc, 'Watch me do <em>12 − 3</em>.', 12, [
      { line: 'Eli is on 12. I do not count 12.' }, { to: 11, line: 'Hop: 11.' }, { to: 10, line: 'Hop: 10.' }, { to: 9, line: 'Hop: 9. That is 3 hops.' },
      { line: 'He lands on 9. So 12 − 3 = <b>9</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Do not tap 14. Tap 13 first.', false]; PV.ask(sc, hop(14, 3), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me take away', run: function (sc) {
    Y.watch(sc, 'Watch me do <em>10 − 2</em>.', 10, [
      { line: 'Take away 2? Hop back 2.' }, { line: 'Eli is on 10.' }, { to: 9, line: 'Hop: 9.' }, { to: 8, line: 'Hop: 8.' },
      { line: 'So 10 − 2 = <b>8</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Eli is on 9. Hop 8, 7, 6.', false]; PV.ask(sc, hop(9, 3), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me count on', run: function (sc) {
    Y.watch(sc, 'Watch me do <em>7 + 2</em>.', 7, [
      { line: '+ 2? Hop on 2.' }, { line: 'Eli is on 7. I do not count 7.' }, { to: 8, line: 'Hop: 8.' }, { to: 9, line: 'Hop: 9.' },
      { line: 'So 7 + 2 = <b>9</b>.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Eli is on 11. Hop on: 12, 13, 14.', false]; PV.ask(sc, Y.hop(11, 3), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>count on</em> and <em>back</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Eli\'s stones', home: 'Count on 3 from 7. Count back 3 from 15.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): apples on the grass. Take them away one at a time and count back as each one goes. */
  var SL = Y.row(10, 12, 78).concat(Y.row(10, 12, 92));
  var apples = function (o) { o.slots = SL; o.pieces = [Y.APPLE]; o.frame = false; return Y.fruit(o); };
  var reteach = function (sc, back) { var g = Y.again(back);
    PV.sceneDemo(sc, 'Let\'s try it with apples. <em>9 − 3</em>.', apples({ a: 9, end: 'Your turn! I will help' }), [
      { line: '9 apples on the grass.' }, { take: 1, line: 'Take one away. Say 8.' }, { take: 1, line: 'Take one more. Say 7.' },
      { take: 1, line: 'Take one more. Say 6.' }, { line: '6 are left. So 9 − 3 = <b>6</b>.' }], function () {
      g.we(); var a = R(10, 15), k = R(2, 3); PV.nextHint = ['Tap an apple. Say the number that is left.', false];
      PV.ask(sc, apples({ op: '-', a: a, b: k, n: a - k, say: a + ' − ' + k + '. Take away ' + k + ' apples.', qsay: 'How many apples are left?', short: a + ' − ' + k, why: a + ' apples. Take away ' + k + ': ' + Y.seq(a, -k).join(', ') + '. <b>' + (a - k) + '</b> are left.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y.SCENE, reteach: reteach, id: 'g1-cback', skill: 'I can count on and back 1, 2 or 3.', builds: 'Level 1, Lesson 2: adding and taking away within 10', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.03' }, grower: { label: 'Hops', slots: 24 }, screens: S }); });
})();
