/* v2/app/g1-math/miss.js: Level 1 Math, Lesson 14: find the missing number, 8 + ? = 13 (MATH.OPS.L02.06; the Grade 2 practice-book order puts "missing numbers" and taking away by adding up right after count back and make a ten).
   I can find the missing number. Builds on Lesson 13 (make a ten to add) and Lesson 11 (count back).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; The Sky Bridges does the practice.
   Story (the unit world, yard.js: the sukkah yard): grapes for the sukkah. The trays show exactly the places that must be filled
   (13 places for 8 + ? = 13); some bunches are there; he puts bunches until every place is full and writes how many he PUT.
   The same act does 13 − 8: start with 8, fill up to 13, the bunches he put are the answer.
   The mistake taught head-on: the answer is the part you put, not the total (Eli writes 13 in the check).
   Teach it again, another way (L.reteach): the stepping stones. Start on 8, hop to 13, count the hops. */
(function () {
  var R = G1M.rnd, BG = G1M.big, Y = YARD;
  var PIC = { end: '/pics/g1-sukkah-p2.webp', endAlt: 'Shmuli stands on a step stool and hangs the paper chain across the sukkah while Eli holds the other end' };
  var SL = Y.tray(20, 12, 66), UNDER = Y.trayBox(12, 66, 7.4, 12) + Y.trayBox(53, 66, 7.4, 12);
  var BOX = { src: Y.GRAPEBASKET, x: 90, y: 86, w: 9, label: 'the grape basket: put one bunch', cue: 'Tap the basket to put one bunch.' };
  var W = function (a, t) { return a + ' and ' + (t - a) + ' more make ' + t + '. You put <b>' + (t - a) + '</b>.'; };
  /* a bunches there, t places in all (only t places show); he fills them, then writes how many he put */
  var fill = function (a, t, say, qsay, why, sub) { return Y.fruit({ op: '+', a: a, b: t - a, n: t - a, slots: SL.slice(0, t), pieces: [Y.GRAPES], pile: BOX, underHtml: UNDER, qleave: true, hideCount: true,
    say: say || (a + ' + ? = ' + t + '. Fill every place.'), qsay: qsay || (a + ' + ? = ' + t + '. How many more?'),
    cue: 'Count only the ones you put.', short: sub ? t + ' − ' + a : a + ' + ? = ' + t, why: why || W(a, t) }); };
  var to10 = function () { var a = R(3, 8); return fill(a, 10); };
  var past = function () { var t = R(11, 16), a = R(t - 8, 9); if (a >= t) a = t - 2; return fill(a, t); };
  var sub = function () { var t = R(11, 16), a = R(t - 7, 9); return fill(a, t, t + ' − ' + a + '. Start with ' + a + '. Fill up to ' + t + '.', t + ' − ' + a + '. How many more to ' + t + '?',
    'From ' + a + ' up to ' + t + ' is ' + (t - a) + '. So ' + t + ' − ' + a + ' = <b>' + (t - a) + '</b>.', true); };
  var story = function () { var t = R(10, 15), a = R(t - 7, t - 2);
    return fill(a, t, 'Abba needs ' + t + ' bunches. He has ' + a + '. Fill up.', 'Abba needs ' + t + '. He has ' + a + '. How many more?'); };
  var oops = function () { var t = R(12, 15), a = R(7, 9);
    return fill(a, t, 'Eli says ' + a + ' + ? = ' + t + ' is ' + t + '. Fill up.', 'Eli wrote ' + t + '. How many more, really?', 'Eli wrote the total. The missing part is what you put: <b>' + (t - a) + '</b>.'); };
  var LEVELS = [
    { name: 'Fill up to 10', n: 2, gen: to10 },
    { name: 'Past 10', n: 2, gen: past },
    { name: 'Take away and stories', n: 2, gen: function (k) { return k ? story() : sub(); } }
  ];
  var checkSet = function () { var a = R(3, 7); return [past(), sub(), oops(), story(),
    { kind: 'pad', n: 10 - a, max: 2, say: 'What number is missing?', show: BG(a + ' + ? = 10'), short: a + ' + ? = 10', why: a + ' + ' + (10 - a) + ' = 10. The missing number is <b>' + (10 - a) + '</b>.' }, to10()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: find the <em>missing number</em>.') + '<p class="hline">8 + ? = 13. How many more grapes?</p>');
    var it = fill(8, 13); PV.scenePieces(it, { n: 8, gone: {}, tap: '' }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3, max: 2, say: 'Warm-up. 7 and what make 10?', show: BG('7 + ? = 10'), short: '7 + ? = 10', why: '7 + 3 = 10. <b>3</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me find it', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>8 + ? = 13</em>.', fill(8, 13), [
      { line: '8 bunches. There are 13 places.' }, { put: 5, line: 'I fill every place.' }, { line: 'I count only what I put: 5.' },
      { line: '8 + <b>5</b> = 13. The missing number is 5.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill every place. Count only the new ones.', false]; PV.ask(sc, fill(9, 12), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me take away', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>12 − 9</em>.', fill(9, 12, null, null, null, true), [
      { line: 'Start with 9. Fill up to 12.' }, { put: 3, line: 'I put 3.' }, { line: 'From 9 up to 12 is 3. So 12 − 9 = <b>3</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each one you add: 9, 10, and on up to 14.', false];
    PV.ask(sc, fill(8, 14, '14 − 8. Start with 8. Fill up to 14.', null, 'From 8 up to 14 is 6. So 14 − 8 = <b>6</b>.', true), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find the <em>missing number</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The grape trays', home: 'Ask at home: 6 and what make 10?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the stepping stones. Start on the part you have, hop to the total, count the hops. */
  /* after the hops: the stones stay with his hops on them while he writes how many (review l-k1-unit1-rev1) */
  var hops = function (a, b) { var t = a + b, it = { kind: 'hopsn', act: true, drawn: 1, n: b, say: 'How many hops? That is the missing number.', short: a + ' + ? = ' + t,
      why: 'You hopped ' + b + ' times. ' + a + ' + <b>' + b + '</b> = ' + t + '.' };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + BG(a + ' + ? = ' + t) + '<div id="tfp"></div>');
      Y.stones({ from: a, eli: t, hits: Y.seq(a, b) }); PV.pad(document.querySelector('#tfp'), function (val, el) { finish(val === b, val, el, it.why); }, 2); };
    it.auto = function (wrong) { String(wrong ? b + 1 : b).split('').forEach(function (d) { document.querySelector('#tfp [data-k="' + d + '"]').click(); }); document.querySelector('#tfp [data-k="ck"]').click(); };
    return it; };
  var reteach = function (sc, back) { var g = Y.again(back);
    Y.watch(sc, 'Let\'s hop it. <em>9 + ? = 13</em>.', 9, [
      { line: 'Eli is on 9. He hops to 13.' }, { to: 10, line: '10,' }, { to: 11, line: '11,' }, { to: 12, line: '12,' }, { to: 13, line: '13!' },
      { line: '4 hops. So 9 + <b>4</b> = 13.' }], function () {
      g.we(); var a = R(6, 10), b = R(2, 4), it = Y.hop(a, b, 'Eli is on ' + a + '. Hop to ' + (a + b) + '.', null, 'From ' + a + ' to ' + (a + b) + ' is <b>' + b + '</b> hops.');
      it.then = hops(a, b);
      PV.nextHint = ['Do not tap ' + a + '. Tap ' + (a + 1) + ' first.', false]; PV.ask(sc, it, 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y.SCENE, reteach: reteach, id: 'g1-miss', skill: 'I can find the missing number.', builds: 'Level 1, Lesson 13: make a ten to add', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.06', lv: 'A7' }, grower: { label: 'Grapes', slots: 24 }, screens: S }); });
})();
