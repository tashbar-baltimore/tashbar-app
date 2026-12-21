/* v2/app/g0-math/next.js: Level K Math, Lesson 2: the number after and the number before, to 20 (MATH.NUM.L01.06; the Level K skill map in order).
   I can say the number after and the number before. Builds on Level K, Lesson 1 (numbers 11 to 20).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Path race to 20) does the practice.
   World (kworld.js): the picnic in the treehouse village. The rock path, 1 to 10 or 11 to 20; the duck stands on one rock.
   After is one hop on; before is one hop back. A rock that lost its number: which number goes there?
   Two ways: the number after (hop on 1); the number before (hop back 1).
   The mistake taught head-on: after 19 comes 20, not 10 (Eli, in the check).
   Teach it again, another way (L.reteach): after is one more, before is one less, shown with apples on the blanket.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-ding-p6.webp', endAlt: 'Shmuli stands with his hands on his hips and Eli thinks, while Hop peeks over the fence' };
  var pick = function () { return R(0, 2) ? R(11, 19) : R(2, 9); };
  var after = function () { var s = pick(); return K.hop(s, s + 1, { say: 'The duck is on ' + s + '. What comes after? Hop 1.', why: 'After ' + s + ' comes <b>' + (s + 1) + '</b>. It is one more.' }); };
  var before = function () { var s = pick() + 1; if (s === 11) s = 12; return K.hop(s, s - 1, { say: 'The duck is on ' + s + '. What comes before? Hop back 1.', why: 'Before ' + s + ' comes <b>' + (s - 1) + '</b>. It is one less.' }); };
  var gap = function () { var v = R(12, 19); return K.gap(v); };
  /* the other rocks hide their numbers, so he must know what comes after or before (not read it off the next rock) */
  var after2 = function () { var s = pick(); return K.gap(s + 1, { duck: s, alone: true, say: 'The duck is on ' + s + '. What comes after? Tap the number.', short: 'after ' + s, why: 'After ' + s + ' comes <b>' + (s + 1) + '</b>. It is one more.' }); };
  var before2 = function () { var s = pick() + 1; if (s === 11) s = 12; return K.gap(s - 1, { duck: s, alone: true, say: 'The duck is on ' + s + '. What comes before? Tap the number.', short: 'before ' + s, why: 'Before ' + s + ' comes <b>' + (s - 1) + '</b>. It is one less.' }); };
  var oops = function () { return K.hop(19, 20, { say: 'The duck is on 19. Eli says 10 comes after. Hop 1.', why: 'After 19 comes <b>20</b>. 10 is much smaller. Count: 18, 19, 20.' }); };
  var LEVELS = [
    { name: 'After', n: 2, gen: after },
    { name: 'Before', n: 2, gen: function () { return R(0, 1) ? before() : before2(); } },
    { name: 'Say it', n: 2, gen: function () { return R(0, 2) ? (R(0, 1) ? after2() : before2()) : gap(); } }
  ];
  var checkSet = function () { return [after2(), before(), oops(), before2(), gap(), after2()]; };
  var S = [], box = { stars: 1 }, p = function (d, h, b) { return function () { K.path({ base: b || 11, duck: d, hits: h }); }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: the number <em>after</em> and the number <em>before</em>!')); K.path({ base: 11, duck: 15 }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var s = R(12, 15); PV.ask(sc, K.hop(s, s + 3, { say: 'Warm-up. The duck is on ' + s + '. Count to ' + (s + 3) + '.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: after', run: function (sc) {
    K.watch(sc, 'Watch me find what comes <em>after</em> 14.', [
      { f: p(14, []), line: 'The duck is on 14.' }, { f: p(15, [15]), line: 'One hop on: 15.' },
      { f: p(15, [15]), line: 'After 14 comes <b>15</b>. After is one hop on.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop on 1. Say the next number.', false]; PV.ask(sc, K.hop(16, 17, { say: 'The duck is on 16. What comes after? Hop 1.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: before', run: function (sc) {
    K.watch(sc, 'Watch me find what comes <em>before</em> 18.', [
      { f: p(18, []), line: 'The duck is on 18.' }, { f: p(17, [17]), line: 'One hop back: 17.' },
      { f: p(17, [17]), line: 'Before 18 comes <b>17</b>. Before is one hop back.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at 13. Hop back 1. Say the number you land on.', false]; PV.ask(sc, K.hop(13, 12, { say: 'The duck is on 13. What comes before? Hop back 1.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can say the number <em>after</em> and <em>before</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'What comes after 12? What comes before 20?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): after is one more, before is one less, with apples */
  var reteach = function (sc, back) { var g = K.again(back), FR = K.place('frame', 10, K.ONE), ap = function (k) { return { boxes: [K.ONE], pieces: K.pieces(FR.slice(0, k), K.APPLE) }; };
    K.watch(sc, 'Let\'s use apples.', [
      { o: ap(6), line: '6 apples.' }, { o: ap(7), line: 'One more: 7. So 7 comes <b>after</b> 6.' },
      { o: ap(6), line: '6 apples again.' }, { o: ap(5), line: 'One less: 5. So 5 comes <b>before</b> 6.' },
      { o: ap(5), line: 'It works with big numbers too. After 15 is one more: 16.' }], function () {
      g.we(); var s = R(12, 18); PV.nextHint = ['After is one more. Hop on 1.', false];
      PV.ask(sc, K.hop(s, s + 1, { say: 'The duck is on ' + s + '. What comes after? Hop 1.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-next', game: { game: 'k-numbers', skill: 'MATH.NUM.L01.06' }, skill: 'I can say the number after and before.', builds: 'Level K, Lesson 1: numbers 11 to 20', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
