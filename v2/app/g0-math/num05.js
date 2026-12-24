/* v2/app/g0-math/num05.js: Level K Math, rung K-M4 (docs/v2-all/K1-MOVE.md): read and write the numbers 0 to 5 (MATH.NUM.L01.03 "Number Names";
   2.0 K Numbers Unit 4 "Numbers 0 to 5").
   I can read and write 0 to 5. Builds on: K-M3, count things to 10 (g0-math/count10).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Match the number) does the practice.
   World (kworld.js): the picnic in the treehouse village. A number goes with how many are on the blanket: he reads a number and puts
   that many, he sees how many and taps the number (writes it), he finds the blanket that shows a number. An empty blanket is 0.
   Two ways: number to things (read it, put that many); things to number, with 0 for none.
   The mistake taught head-on: an empty blanket is not 1; it is 0 (Eli, in the check).
   Teach it again, another way (L.reteach): build the numbers one at a time, 0 to 5, one more apple each time, saying each number.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-snack-p8.webp', endAlt: 'A crowd of happy boys eat plums and buns at the stand while Hop hugs the one big plum' };
  var BIG = function (n) { return '<span style="font-size:1.6em">' + n + '</span>'; };
  var see = function () { var n = R(0, 5); return K.look(n, { lo: 0, src: K.PEAR, say: 'How many pears? Tap the number.', why: n ? (n === 1 ? 'There is <b>1</b> pear. The number is 1.' : 'There are <b>' + n + '</b> pears. The number is ' + n + '.') : 'No pears. The number for none is <b>0</b>.' }); };
  var put = function () { var n = R(2, 5); return K.give(n, { max: 5, src: K.APPLE, say: 'Put ' + BIG(n) + ' apples.' }); };
  var find = function () { var n = R(1, 5), m = n; while (m === n) m = R(0, 5); var l = R(0, 1);
    return K.more(l ? n : m, l ? m : n, { find: n, src: K.FISH, shape: 'die', shape2: 'die', say: 'Tap the blanket with ' + BIG(n) + '.', short: 'find ' + n,
      why: 'Count each blanket. The one with <b>' + n + '</b> fish goes with the number ' + n + '.' }); };
  var oops = function () { return K.look(0, { lo: 0, src: K.APPLE, say: 'Eli says 1. How many apples?', why: 'There are no apples. None is <b>0</b>, not 1.' }); };
  var LEVELS = [
    { name: 'Write the number', n: 2, gen: see },
    { name: 'Read the number', n: 2, gen: put },
    { name: 'Find it', n: 2, gen: find }
  ];
  var checkSet = function () { return [see(), put(), oops(), find(), put(), see()]; };
  var S = [], box = { stars: 1 };
  var bl = function (k, src, tag) { return { boxes: [K.ONE], pieces: K.pieces(K.place('die', k, K.ONE), src) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: the numbers <em>0 to 5</em>!')); K.draw(bl(4, K.PEAR)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.count(R(5, 7), { src: K.NUT, say: 'Warm-up. Touch each nut. How many?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me read 3', run: function (sc) {
    K.watch(sc, 'Watch me. This is ' + BIG(3) + '.', [
      { o: { boxes: [K.ONE] }, line: 'This number is 3. It says: put 3.' }, { o: bl(1, K.APPLE), line: '1.' }, { o: bl(2, K.APPLE), line: '2.' }, { o: bl(3, K.APPLE), line: '3.' },
      { o: bl(3, K.APPLE), line: 'The number 3 goes with 3 apples.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put one and say 1. Stop at 4.', false]; PV.ask(sc, K.give(4, { max: 5, src: K.APPLE, say: 'Put ' + BIG(4) + ' apples.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me find 0', run: function (sc) {
    K.watch(sc, 'Watch me find <em>0</em>.', [
      { o: bl(3, K.PEAR), line: '3 pears.' }, { o: bl(2, K.PEAR), line: 'One is eaten. 2.' }, { o: bl(1, K.PEAR), line: 'Another one. 1.' }, { o: bl(0, K.PEAR), line: 'No pears at all.' },
      { o: bl(0, K.PEAR), line: 'None is the number <b>0</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Nothing is there. That is 0.', false]; PV.ask(sc, K.look(0, { lo: 0, src: K.PEAR, say: 'How many pears now? Tap the number.', why: 'No pears. None is <b>0</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can read and write <em>0 to 5</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Show 0 fingers. Now show 5.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): build 0 to 5 one at a time; each number is one more apple */
  var reteach = function (sc, back) { var g = K.again(back), sp = K.place('row', 5, K.ONE);
    var ap = function (k) { return { boxes: [K.ONE], pieces: K.pieces(sp.slice(0, k), K.APPLE).map(function (p, i) { p.tag = i + 1; return p; }) }; };
    var st = [{ o: ap(0), line: 'No apples: 0.' }];
    for (var i = 1; i <= 5; i++) st.push({ o: ap(i), line: 'One more: ' + i + '.', wait: 1200 });
    st.push({ o: ap(5), line: 'Each number is one more.' });
    K.watch(sc, 'Let\'s make each number.', st, function () {
      g.we(); var n = R(2, 4); PV.nextHint = ['Count as you put. Stop at the number.', false];
      PV.ask(sc, K.give(n, { max: 5, src: K.APPLE, say: 'Put ' + BIG(n) + ' apples.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-num05', game: { game: 'k-numbers', skill: 'MATH.NUM.L01.03' }, skill: 'I can read and write 0 to 5.', builds: 'Level K, count things to 10', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
