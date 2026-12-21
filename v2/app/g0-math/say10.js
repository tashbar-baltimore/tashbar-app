/* v2/app/g0-math/say10.js: Level K Math, rung K-M2 (docs/v2-all/K1-MOVE.md): count to 10 from any number, and count back from 10
   (MATH.NUM.L01.06 "Start Anywhere"; 2.0 K Numbers Unit 2 "Counting out loud to 10").
   I can count to 10 from any number. Builds on: K-M1, see how many, 1 to 5 (g0-math/look5).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Count and jump) does the practice.
   World (kworld.js): the picnic in the treehouse village. Ten rocks across the grass, 1 to 10; the duck stands on one. He taps each
   rock the duck hops to and hears its number, so counting on from any number IS hopping along the rocks.
   Two ways: count on from a number; count back. The mistake taught head-on: counting the rock the duck stands on (Eli, in the check).
   Teach it again, another way (L.reteach): put apples on the blanket one at a time; each new one is the next number.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-cake-p8.webp', endAlt: 'Zeidy holds up a plate of cake while he, Shmuli and Abba laugh, with Hop sitting in a flour sack' };
  var on = function () { var s = R(2, 6); return K.hop(s, s + R(2, 3)); };
  var far = function () { var s = R(3, 5); return K.hop(s, R(8, 10)); };
  var back = function () { var e = R(5, 8); return K.hop(10, e); };
  var next = function () { var s = R(3, 8); return K.hop(s, s + 1, { say: 'The duck is on ' + s + '. What comes next? Hop 1.' }); };
  var oops = function () { var s = R(3, 6); return K.hop(s, s + 3, { say: 'The duck is on ' + s + '. Eli said ' + s + ' again first. Count to ' + (s + 3) + '.',
    why: 'The duck is on ' + s + '. Do not say ' + s + ' again. Say ' + (s + 1) + ', ' + (s + 2) + ', <b>' + (s + 3) + '</b>.' }); };
  var LEVELS = [
    { name: 'Count on', n: 2, gen: on },
    { name: 'Count far', n: 2, gen: function () { return R(0, 1) ? far() : next(); } },
    { name: 'Count back', n: 2, gen: back }
  ];
  var checkSet = function () { return [on(), next(), oops(), back(), far(), on()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: count from <em>any number</em>!')); K.path({ duck: 4 }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.look(R(3, 5), { src: K.STAR, say: 'Warm-up. How many stars? Look!' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count on', run: function (sc) {
    var p = function (d, h) { return function () { K.path({ duck: d, hits: h }); }; };
    K.watch(sc, 'Watch me count on from <em>4</em>.', [
      { f: p(4, []), line: 'The duck is on 4. I do not say 4 again.' }, { f: p(5, [5]), line: '5.' }, { f: p(6, [5, 6]), line: '6.' }, { f: p(7, [5, 6, 7]), line: '7.' },
      { f: p(7, [5, 6, 7]), line: 'Each hop is the next number.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The duck is on 3. Say 4 next.', false]; PV.ask(sc, K.hop(3, 6), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me count back', run: function (sc) {
    var p = function (d, h) { return function () { K.path({ duck: d, hits: h }); }; };
    K.watch(sc, 'Watch me count <em>back</em> from 10.', [
      { f: p(10, []), line: 'The duck is on 10. Now it hops back.' }, { f: p(9, [9]), line: '9.' }, { f: p(8, [9, 8]), line: '8.' }, { f: p(7, [9, 8, 7]), line: '7.' },
      { f: p(7, [9, 8, 7]), line: 'Back is one less each time.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The duck is on 10. Say 9 next.', false]; PV.ask(sc, K.hop(10, 7), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count from <em>any number</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Start at 5. Count to 10 out loud.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): put apples on the blanket one at a time; one more apple is the next number */
  var reteach = function (sc, back) { var g = K.again(back), s = 4, sp = K.place('row', 7, K.ONE);
    var ap = function (k, say) { return { boxes: [K.ONE], pieces: K.pieces(sp.slice(0, k), K.APPLE).map(function (p, i) { if (i === k - 1 && say) p.tag = k; return p; }) }; };
    K.watch(sc, 'Let\'s put apples, one at a time.', [
      { o: ap(4), line: 'There are 4 apples.' }, { o: ap(5, 1), line: 'One more: 5.' }, { o: ap(6, 1), line: 'One more: 6.' }, { o: ap(7, 1), line: 'One more: 7.' },
      { o: ap(7, 1), line: 'Each one more is the next number.' }], function () {
      g.we(); PV.nextHint = ['Put one more. Say the next number.', false];
      PV.ask(sc, K.give(s + 2, { start: s, max: 10, src: K.APPLE, say: 'There are 4 apples. Put more to make 6.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-say10', game: { game: 'k-numbers', skill: 'MATH.NUM.L01.06' }, skill: 'I can count to 10 from any number.', builds: 'Level K, see how many, 1 to 5', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
