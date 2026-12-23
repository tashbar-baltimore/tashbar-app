/* v2/app/g0-math/take.js: Level K Math, K-M12 (docs/v2-all/K1-MOVE.md): take away within 10 and find how many are left (MATH.OPS.L01.02).
   I can take away and find how many are left. Builds on Level K, Lesson 5 (put together).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (The Builders' Yard: put together and take away) does the practice.
   World (kworld.js): the picnic in the treehouse village. Things on the blanket; he taps the ones to take away, then Done, and what
   stays on the blanket is the answer. Then the same with the sign: 8 − 3 means 8, take away 3.
   Two ways: a story (some get eaten, some fly away); the minus sign.
   The mistake taught head-on: the answer is how many are LEFT, not how many were taken (Eli says 3 for 8 − 3, in the check).
   Teach it again, another way (L.reteach): the rock path: the duck starts on the first number and hops back; where it lands is how many are left.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-snow-p8.webp', endAlt: 'Hop the bunny perches on the snowman\'s face like a nose while Shmuli and Eli laugh and point' };
  var BIG = function (t) { return '<span style="font-size:1.4em">' + t + '</span>'; };
  var ST = [[K.APPLE, 'apples', function (b) { return 'Eli eats ' + b + '.'; }], [K.DUCK, 'ducks', function (b) { return b + ' fly away.'; }], [K.CUPCAKE, 'cupcakes', function (b) { return 'Shmuli eats ' + b + '.'; }]];
  var story = function () { var t = ST[R(0, 2)], a = R(4, 9), b = R(2, Math.min(4, a - 1));   /* at least 2: '1 fly away', 'Tap 1 to take them' are not English */
    return K.give(a - b, { start: a, max: 10, src: t[0], say: a + ' ' + t[1] + '. ' + t[2](b) + ' Tap ' + b + ' to take them. Then tap Done.', short: a + ' − ' + b,
      why: 'Take away ' + b + '. ' + (a - b) + ' are left: ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' }); };
  var sign = function () { var a = R(5, 10), b = R(2, Math.min(5, a - 1));   /* at least 2: 'Tap 1 pears' is not English */
    return K.give(a - b, { start: a, max: 10, src: K.PEAR, say: BIG(a + ' − ' + b) + '. Tap ' + b + ' pears to take them away.', short: a + ' − ' + b,
      why: a + ' − ' + b + ' means ' + a + ', take away ' + b + '. <b>' + (a - b) + '</b> are left.' }); };
  var oops = function () { var a = 8, b = 3; return K.give(5, { start: 8, max: 10, src: K.APPLE, say: BIG('8 − 3') + '. Eli says 3. Take away 3. Show how many are left.', short: 'Eli 8 − 3',
    why: '3 is how many we took. The answer is how many are LEFT: <b>5</b>.' }); };
  var LEVELS = [
    { name: 'Stories', n: 2, gen: story },
    { name: 'The sign', n: 2, gen: sign },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? story() : sign(); } }
  ];
  var checkSet = function () { return [story(), sign(), oops(), sign(), story(), sign()]; };
  var S = [], box = { stars: 1 }, FR = K.place('frame', 10, K.ONE);
  var bl = function (k, s) { return { boxes: [K.ONE], pieces: K.pieces(FR.slice(0, k), s) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>take away</em>. How many are left?')); K.draw(bl(6, K.APPLE)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var a = R(3, 6); PV.ask(sc, K.give(a + 2, { start: a, max: 10, src: K.DUCK, say: 'Warm-up. ' + a + ' ducks. Put 2 more. Then tap Done.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me take away', run: function (sc) {
    K.watch(sc, '7 apples. <em>Eli eats 2</em>.', [
      { o: bl(7, K.APPLE), line: '7 apples.' }, { o: bl(6, K.APPLE), line: 'Eli eats one.', wait: 1000 }, { o: bl(5, K.APPLE), line: 'And one more.' },
      { o: bl(5, K.APPLE), line: 'I count what is left: <b>5</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count as you tap: 1, 2, 3. Then stop.', false]; PV.ask(sc, K.give(3, { start: 6, max: 10, src: K.DUCK, say: '6 ducks. 3 fly away. Tap 3 to take them. Then tap Done.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: the minus sign', run: function (sc) {
    K.watch(sc, 'Watch me. ' + BIG('8 − 3') + '.', [
      { o: bl(8, K.PEAR), line: '8 − 3. Start with 8.' }, { o: bl(8, K.PEAR), line: 'The sign − means take away.' },
      { o: bl(7, K.PEAR), line: 'Take away 1.', wait: 900 }, { o: bl(6, K.PEAR), line: '2.', wait: 900 }, { o: bl(5, K.PEAR), line: '3.' },
      { o: bl(5, K.PEAR), line: '8 − 3 = <b>5</b>. 5 are left.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start with 9. Take away 4.', false]; PV.ask(sc, K.give(5, { start: 9, max: 10, src: K.PEAR, say: BIG('9 − 4') + '. Tap 4 pears to take them away.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>take away</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Put out 7 spoons. Take away 2. How many are left?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): the rock path: start on the first number and hop back; where the duck lands is how many are left */
  var reteach = function (sc, back) { var g = K.again(back), p = function (d, h) { return function () { K.path({ duck: d, hits: h }); }; };
    K.watch(sc, 'Let\'s use the rocks. 7 − 3.', [
      { f: p(7, []), line: 'The duck starts on 7.' }, { f: p(6, [6]), line: 'Hop back: 6.' }, { f: p(5, [6, 5]), line: 'Hop back: 5.' }, { f: p(4, [6, 5, 4]), line: 'Hop back: 4.' },
      { f: p(4, [6, 5, 4]), line: '3 hops back. It lands on <b>4</b>. 4 are left.' }], function () {
      g.we(); var a = R(6, 9), b = R(2, 3); PV.nextHint = ['Start on ' + a + '. Hop back ' + b + '.', false];
      PV.ask(sc, K.hop(a, a - b, { say: a + ' − ' + b + '. The duck is on ' + a + '. Hop back ' + b + '.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-take', game: { game: 'yard', skill: 'MATH.OPS.L01.02', lv: 'K7' }, skill: 'I can take away and find how many are left.', builds: 'Level K, Lesson 5: put together', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
