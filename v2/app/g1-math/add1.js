/* v2/app/g1-math/add1.js: Level 1 Math, Lesson 1: add with counters (MATH.OPS.L02.01; her book 1.2 opens with one-digit adding with counters).
   I can add two numbers with counters. Builds on Kindergarten counting to 10 (counting and "what comes after").
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; The Sky Bridges does the practice.
   Story (the unit world, yard.js: the sukkah yard): Shmuli and Eli fill two apple trays on the grass for the sukkah table. Each tray
   holds 10 (two rows of 5). The apples he puts ARE the second number: 4 + 3 is 4 apples there, he puts 3, he counts them all.
   The mistake taught head-on: count every apple once (Eli says 5 + 3 = 9 in the check: he counts the apples himself).
   Teach it again, another way (L.reteach): the stepping stones. Start on the first number and hop the second (count on). */
(function () {
  var R = G1M.rnd, BG = G1M.big, Y = YARD;
  var PIC = { end: '/pics/g1-sukkah-cover.webp', endAlt: 'Shmuli and Eli share an umbrella outside a sukkah decorated with a paper chain and fruit' };
  /* two trays of 10 on the grass; the apple box by the sukkah is the pile he takes from */
  var SL = Y.tray(20, 12, 66);
  var BOX = { src: Y.APPLEBOX, x: 89, y: 86, w: 9, label: 'the apple box: put one apple', cue: 'Tap the apple box to put one.' };
  var UNDER = Y.trayBox(12, 66, 7.4, 12) + Y.trayBox(53, 66, 7.4, 12);
  var put = function (a, b, say, qsay, why) { return Y.fruit({ op: '+', a: a, b: b, n: a + b, slots: SL, pieces: [Y.APPLE], pile: BOX, underHtml: UNDER,
    say: say || (a + ' + ' + b + '. Put ' + b + ' more apples.'), qsay: qsay || (a + ' + ' + b + '. How many apples in all?'),
    cue: a + b > 10 ? 'Fill the first tray first.' : '', short: a + ' + ' + b,
    why: why || (a + ' apples and ' + b + ' more. Count them all: <b>' + (a + b) + '</b>.') }); };
  var small = function () { var a = R(2, 7); return put(a, R(1, Math.min(4, 9 - a))); };
  var past = function () { var a = R(6, 9), b = R(11 - a, 9); if (b > 8) b = 8; return put(a, b, null, null, a + ' and ' + (10 - a) + ' fill the tray: 10. ' + (a + b - 10) + ' more: <b>' + (a + b) + '</b>.'); };
  var story = function () { var a = R(3, 8), b = R(2, 6);
    return put(a, b, 'Eli puts ' + a + ' apples. Shmuli puts ' + b + ' more. Put ' + b + '.', 'Eli puts ' + a + '. Shmuli puts ' + b + ' more. How many?'); };
  var oops = function () { var a = R(4, 7), b = R(2, 4);
    return put(a, b, 'Eli says ' + a + ' + ' + b + ' = ' + (a + b + 1) + '. Put ' + b + ' and count.', 'Eli says ' + a + ' + ' + b + ' = ' + (a + b + 1) + '. How many really?',
      'Count each apple once: <b>' + (a + b) + '</b>. Eli counted one apple two times.'); };
  var LEVELS = [
    { name: 'Add to 10', n: 2, gen: small },
    { name: 'Past 10', n: 2, gen: past },
    { name: 'Stories', n: 2, gen: story }
  ];
  var checkSet = function () { var a = R(3, 6), b = R(2, 3); return [small(), past(), oops(), story(),
    { kind: 'pad', n: a + b, max: 2, say: 'Add. Write the answer.', show: BG(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: a + ' and ' + b + ' more: <b>' + (a + b) + '</b>.' }, past()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>add</em> with apples.') + '<p class="hline">Each tray holds 10 apples.</p>');
    PV.scenePieces(put(3, 0), { n: 3, gone: {}, tap: '' }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up. What comes right after 7?', show: BG('6, 7, ?'), short: 'after 7', why: '6, 7, <b>8</b>. 8 comes after 7.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me add', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>4 + 3</em>.', put(4, 3, null, null, null), [
      { line: '4 apples in the tray.' }, { put: 3, line: 'I put 3 more.' }, { line: 'I count them all: 1, 2, 3, 4, 5, 6, 7.' },
      { line: 'So 4 + 3 = <b>7</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the apple box. Then count them all.', false]; PV.ask(sc, put(5, 3), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me go past 10', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>8 + 5</em>.', put(8, 5), [
      { line: '8 apples. The tray needs 2 more.' }, { put: 2, line: 'I put 2. The tray is full: 10.' },
      { put: 3, line: 'I put 3 more in the next tray.' }, { line: '10 and 3 make 13. So 8 + 5 = <b>13</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the first tray. Then 10 and some more.', false]; PV.ask(sc, put(9, 4), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can add with <em>apples</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The apple trays', home: 'Put 4 spoons, then 3 more. Count them all.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the stepping stones. Stand on the first number, hop the second. */
  var reteach = function (sc, back) { var g = Y.again(back);
    Y.watch(sc, 'Let\'s hop it. <em>6 + 3</em>.', 6, [
      { line: 'Eli stands on 6. I do not count 6.' }, { to: 7, line: 'Hop: 7.' }, { to: 8, line: 'Hop: 8.' }, { to: 9, line: 'Hop: 9.' },
      { line: '3 hops. So 6 + 3 = <b>9</b>.' }], function () {
      g.we(); var a = R(4, 8), b = R(2, 3); PV.nextHint = ['Do not tap ' + a + '. Tap ' + (a + 1) + ' first.', false];
      PV.ask(sc, Y.hop(a, b), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y.SCENE, reteach: reteach, id: 'g1-add1', skill: 'I can add two numbers with counters.', builds: 'Level K: Fill the Frame (counting to 10)', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.01', lv: 'AT' }, grower: { label: 'Apples', slots: 24 }, screens: S }); });
})();
