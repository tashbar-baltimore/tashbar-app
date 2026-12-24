/* v2/app/g0-math/num610.js: Level K Math, rung K-M5 (docs/v2-all/K1-MOVE.md): read and write 6 to 10 as 5 and some more (MATH.NUM.L01.03
   "Number Names"; 2.0 K Numbers Unit 5 "Numbers 6 to 10").
   I can read and write 6 to 10. Builds on: K-M4, read and write 0 to 5 (g0-math/num05).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Bead push) does the practice.
   World (kworld.js): the picnic in the treehouse village. Things on the blanket sit in two rows of 5 (a ten frame). A full top row is 5,
   so 8 is 5 and 3 more: he sees 5, then counts on 6, 7, 8. He taps the number, and puts a number in the rows himself.
   Two ways: see it (5 on top, count on the rest); make it (fill the top row, then put the rest below).
   The mistake taught head-on: counting only the bottom row (Eli says 3 for 8, in the check).
   Teach it again, another way (L.reteach): two blankets, 5 on one and the rest on the other, like two hands: say 5, then count on.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-ding-p8.webp', endAlt: 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots' };
  var BIG = function (n) { return '<span style="font-size:1.6em">' + n + '</span>'; };
  var on = function (n) { var r = []; for (var v = 6; v <= n; v++) r.push(v); return r.join(', '); };
  var why = function (n) { return n === 10 ? 'Both rows are full: 5 and 5 more make <b>10</b>.' : 'The top row is 5. Then ' + on(n) + '. That is <b>' + n + '</b>.'; };
  var see = function () { var n = R(6, 10), t = [[K.STAR, 'stars'], [K.APPLE, 'apples'], [K.CUPCAKE, 'cupcakes']][R(0, 2)];
    return K.look(n, { shape: 'frame', hi: 10, lo: 5, src: t[0], say: 'How many ' + t[1] + '? Tap the number.', why: why(n) }); };
  var put = function () { var n = R(6, 10); return K.give(n, { max: 10, src: K.DUCK, say: 'Put ' + BIG(n) + ' ducks.', why: 'Fill the top row: 5. Then ' + on(n) + '. Stop at <b>' + n + '</b>.' }); };
  var cnt = function () { var n = R(6, 9); return K.count(n, { shape: 'frame', hi: 10, src: K.NUT, say: 'Touch each nut. How many?', why: why(n) }); };
  var oops = function () { var n = R(7, 9); return K.look(n, { shape: 'frame', hi: 10, lo: 1, src: K.APPLE, say: 'Eli says ' + (n - 5) + '. How many apples?',
    why: 'Eli counted only the bottom row. The top row is 5 too. 5 and ' + (n - 5) + ' more is <b>' + n + '</b>.' }); };
  var LEVELS = [
    { name: 'See it', n: 2, gen: see },
    { name: 'Make it', n: 2, gen: put },
    { name: 'Count on', n: 2, gen: function () { return R(0, 1) ? cnt() : see(); } }
  ];
  var checkSet = function () { return [see(), put(), oops(), cnt(), put(), see()]; };
  var S = [], box = { stars: 1 }, FR = K.place('frame', 10, K.ONE);
  var fr = function (k, src, tags) { return { boxes: [K.ONE], pieces: K.pieces(FR.slice(0, k), src).map(function (p, i) { if (tags && i >= 5) p.tag = i + 1; return p; }) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: the numbers <em>6 to 10</em>!')); K.draw(fr(8, K.STAR)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.look(5, { lo: 0, src: K.PEAR, say: 'Warm-up. How many pears? Tap the number.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me see 8', run: function (sc) {
    K.watch(sc, 'Watch me. How many <em>stars</em>?', [
      { o: fr(8, K.STAR), line: 'The top row is full. That is 5.' }, { o: fr(8, K.STAR, 1), line: 'Then I count on: 6, 7, 8.' },
      { o: fr(8, K.STAR, 1), line: '5 and 3 more is <b>8</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The top row is 5. Count on: 6, 7.', false]; PV.ask(sc, K.look(7, { shape: 'frame', hi: 10, lo: 5, src: K.APPLE, say: 'How many apples? Tap the number.', why: why(7) }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me make 9', run: function (sc) {
    var st = [{ o: { boxes: [K.ONE] }, line: 'I need 9 ducks. First I fill the top row.' }];
    for (var i = 1; i <= 9; i++) st.push({ o: fr(i, K.DUCK), line: i === 5 ? '5. The top row is full.' : i + '.', wait: i === 5 ? 1600 : 700 });
    st.push({ o: fr(9, K.DUCK), line: '5 and 4 more is <b>9</b>.' });
    K.watch(sc, 'Watch me make <em>9</em>.', st);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the top row: 5. Then put 6.', false]; PV.ask(sc, K.give(6, { max: 10, src: K.DUCK, say: 'Put ' + BIG(6) + ' ducks.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can read and write <em>6 to 10</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Show 7 fingers: 5 on one hand and 2 more.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): two blankets like two hands: 5 on one, the rest on the other; say 5, then count on */
  var reteach = function (sc, back) { var g = K.again(back), L5 = K.pieces(K.place('die', 5, K.LEFT), K.PEAR);
    var two = function (k, tags) { return { boxes: [K.LEFT, K.RIGHT], pieces: L5.concat(K.pieces(K.place('row', k, K.RIGHT), K.PEAR).map(function (p, i) { if (tags) p.tag = 6 + i; return p; })) }; };
    K.watch(sc, 'Let\'s use two blankets.', [
      { o: two(0), line: 'This blanket has 5. Like one hand.' }, { o: two(3), line: 'This one has 3 more.' },
      { o: two(3, 1), line: 'Say 5. Then 6, 7, 8.' }, { o: two(3, 1), line: '5 and 3 more is <b>8</b>.' }], function () {
      g.we(); PV.nextHint = ['This blanket has 5. Count on from 5.', false];
      var n = R(6, 9); PV.ask(sc, K.count(n, { two: [5, n - 5], src: K.PEAR, say: '5 pears here. More there. How many in all?', why: 'Say 5. Then count on. 5 and ' + (n - 5) + ' more is <b>' + n + '</b>.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-num610', game: { game: 'k-numbers', skill: 'MATH.NUM.L01.03' }, skill: 'I can read and write 6 to 10.', builds: 'Level K, read and write 0 to 5', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
