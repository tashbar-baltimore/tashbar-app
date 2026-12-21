/* v2/app/g0-math/look5.js: Level K Math, rung K-M1 (docs/v2-all/K1-MOVE.md): see how many, 1 to 5, at a glance (MATH.NUM.L01.01 "Hat Match").
   I can see how many, 1 to 5, without counting one by one. Builds on: saying 1, 2, 3, 4, 5 (the first K rung; its game half is K Numbers Peek).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Peek) does the practice.
   World (kworld.js): a picnic in the treehouse village. Apples and ducks on a picnic blanket, set like the dots on a die, so he SEES
   how many: 4 is 2 and 2, 5 is 4 and 1 in the middle. He taps the number. Then he puts that many himself.
   The mistake taught head-on: counting one two times (Eli says 5 for the 4 shape, in the check).
   Teach it again, another way (L.reteach): touch each one and say its number, then the last number is how many.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-barn-p8.webp', endAlt: 'Shmuli, Eli and Zeidy laugh together in the barn beside the mother goat and her little ones' };
  var one = function (n, src) { return { boxes: [K.ONE], pieces: K.pieces(K.place('die', n, K.ONE), src || K.APPLE) }; };
  var small = function () { return K.look(R(1, 3), { src: [K.APPLE, K.DUCK, K.STAR][R(0, 2)] }); };
  var big = function () { return K.look(R(4, 5), { src: [K.APPLE, K.DUCK, K.STAR][R(0, 2)] }); };
  var give = function () { var n = R(3, 5); return K.give(n, { max: 5, src: K.DUCK, say: 'Put ' + n + ' ducks on the blanket.' }); };
  var oops = function () { return K.look(4, { src: K.APPLE, say: 'Eli says 5. Look! How many?', why: '2 and 2 make <b>4</b>. Eli counted one apple two times.' }); };
  var LEVELS = [
    { name: '1, 2 or 3', n: 2, gen: small },
    { name: '4 or 5', n: 2, gen: big },
    { name: 'Put them', n: 2, gen: give }
  ];
  var checkSet = function () { return [small(), big(), oops(), give(), big(), small()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: see <em>how many</em>, fast!')); K.draw(one(3)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.count(3, { src: K.STAR, hi: 5, shape: 'row', say: 'Warm-up. Touch each star. How many?' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me see 3', run: function (sc) {
    K.watch(sc, 'Watch me. <em>How many?</em>', [
      { o: one(1), line: 'One apple. I see 1.' }, { o: one(2), line: 'Two apples. I see 2.' }, { o: one(3), line: 'Three in a line. I see 3.' },
      { o: one(3), line: 'I do not need to count. I just look!' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look. Three in a line.', false]; PV.ask(sc, K.look(3, { src: K.DUCK }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me see 4 and 5', run: function (sc) {
    K.watch(sc, 'Watch me see <em>4</em> and <em>5</em>.', [
      { o: one(4), line: 'Two on top. Two below.' }, { o: one(4), line: '2 and 2 make 4.' },
      { o: one(5), line: 'Now one more, in the middle.' }, { o: one(5), line: '4 and 1 make 5.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two on top. Two below.', false]; PV.ask(sc, K.look(4, { src: K.STAR }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can see <em>how many</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Hold up 4 fingers: 2 and 2.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): touch each one, say its number; the last number is how many */
  var reteach = function (sc, back) { var g = K.again(back), sp = K.place('row', 4, K.ONE);
    var tg = function (k) { return { boxes: [K.ONE], pieces: K.pieces(sp, K.APPLE).map(function (p, i) { if (i < k) p.tag = i + 1; return p; }) }; };
    K.watch(sc, 'Let\'s touch and count.', [
      { o: tg(0), line: 'Touch each apple once.' }, { o: tg(1), line: '1.' }, { o: tg(2), line: '2.' }, { o: tg(3), line: '3.' }, { o: tg(4), line: '4.' },
      { o: tg(4), line: 'The last number is how many: <b>4</b>.' }], function () {
      g.we(); var n = R(3, 5); PV.nextHint = ['Touch each one once.', false];
      PV.ask(sc, K.count(n, { src: K.DUCK, hi: 5, shape: 'row' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-look5', game: { game: 'k-numbers', skill: 'MATH.NUM.L01.01' }, skill: 'I can see how many, 1 to 5.', builds: 'Saying 1, 2, 3, 4, 5', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
