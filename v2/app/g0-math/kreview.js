/* v2/app/g0-math/kreview.js: Level K Math, rung K-M23 (docs/v2-all/K1-MOVE.md): everything this year
   (the Level K review; game half K Numbers Graduation, /k-numbers/grad-mixed.html).
   I can use all my Level K math. Builds on: K-M22, sort then count (g0-math/sort), and every rung before it.
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Graduation) does the practice.
   World (kworld.js): the picnic in the treehouse village, with every job of the year on the same blankets and rocks.
   Two ways (the year in two parts): numbers (count, 10 and some more, in order); joining and parts (more come, some go, the part under the cloth).
   The mistake taught head-on: a teen number is 10 and some more, so 13 is not 3 (Eli, in the check).
   Teach it again, another way (L.reteach): touch and count every one, from 1, and the last number is how many.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-barn-p7.webp', endAlt: 'Shmuli gently pets a soft baby goat while Eli claps his hands' };
  var teen = function () { return K.teen(R(11, 19), { src: [K.STAR, K.APPLE, K.NUT][R(0, 2)] }); };
  var cnt = function () { return K.count(R(6, 10), { src: K.FISH, say: 'How many fish? Touch each one.' }); };
  var ord = function () { var r = []; while (r.length < 3) { var v = R(1, 10); if (r.indexOf(v) < 0) r.push(v); } return K.order(r); };
  var after = function () { var s = R(11, 19); return K.hop(s, s + 1, { say: 'The duck is on ' + s + '. What comes after? Hop 1 rock.' }); };
  var up = function () { var a = R(2, 6), b = R(2, 3);   /* at least 2: '1 more ducks come' is not English (mk-words-rev2) */ return K.give(a + b, { start: a, max: 10, src: K.DUCK, say: a + ' ducks. ' + b + ' more come. Show it. Then tap Done.', why: b + ' more come, so put ' + b + ' more. ' + a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' }); };
  var down = function () { var a = R(5, 9), b = R(2, 3); return K.give(a - b, { start: a, max: 10, src: K.APPLE, say: a + ' apples. Eli eats ' + b + '. Show it. Then tap Done.', why: 'Eli eats ' + b + '. They are gone, so take ' + b + ' away. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' }); };
  var hide = function () { var n = R(5, 10); return K.part(n, R(2, n - 1), { src: K.PEAR }); };
  var oops = function () { return K.teen(13, { src: K.STAR, say: 'Eli says 3. How many stars in all?', why: 'Eli counted only the 3. The full blanket is 10. 10 and 3 is <b>13</b>.' }); };
  var LEVELS = [
    { name: 'Numbers', n: 2, gen: function () { return [teen, cnt, ord, after][R(0, 3)](); } },
    { name: 'More and fewer', n: 2, gen: function () { return R(0, 1) ? up() : down(); } },
    { name: 'Parts', n: 2, gen: hide }
  ];
  var checkSet = function () { return [cnt(), up(), oops(), ord(), down(), hide()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>all</em> the math from this year!')); K.draw({ boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(K.place('frame', 10, K.LEFT), K.STAR).concat(K.pieces(K.place('frame', 4, K.RIGHT), K.STAR)) }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.look(R(3, 5), { src: K.APPLE, say: 'Warm-up. How many apples? Look!' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: 10 and some more', run: function (sc) {
    var tw = function (k, tg) { return { boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(K.place('frame', 10, K.LEFT), K.STAR).concat(K.pieces(K.place('frame', k, K.RIGHT), K.STAR).map(function (p, i) { if (tg) p.tag = 11 + i; return p; })) }; };
    K.watch(sc, 'Watch me count <em>big numbers</em>.', [
      { o: tw(4), line: 'This blanket is full. That is 10.' }, { o: tw(4, 1), line: 'Then I count on: 11, 12, 13, 14.' },
      { o: tw(4, 1), line: '10 and 4 more is <b>14</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The full blanket is 10. Count on.', false]; PV.ask(sc, K.teen(16, { src: K.APPLE }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: more come, some go', run: function (sc) {
    var FR = K.place('frame', 10, K.ONE), bl = function (k) { return { boxes: [K.ONE], pieces: K.pieces(FR.slice(0, k), K.DUCK) }; };
    K.watch(sc, 'Watch me act out a <em>story</em>.', [
      { o: bl(5), line: '5 ducks.' }, { o: bl(7), line: '2 more come: 6, 7. When more come, there are more.' },
      { o: bl(4), line: '3 fly away: 6, 5, 4. When some fly away, there are fewer.' }, { o: bl(4), line: 'Now there are <b>4</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Eli eats 2. Tap 2 apples to take them away.', false]; PV.ask(sc, K.give(4, { start: 6, max: 10, src: K.APPLE, say: '6 apples. Eli eats 2. Show it. Then tap Done.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can use <em>all</em> my Level K math!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Count 14 steps: 10, then 4 more.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): touch and count every one, from 1; the last number is how many */
  var reteach = function (sc, back) { var g = K.again(back), sp = K.place('frame', 10, K.LEFT).concat(K.place('frame', 3, K.RIGHT));
    var tg = function (k) { return { boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(sp, K.STAR).map(function (p, i) { if (i < k) p.tag = i + 1; return p; }) }; };
    var st = [{ o: tg(0), line: 'Let\'s touch and count every star.' }];
    for (var i = 1; i <= 13; i++) st.push({ o: tg(i), line: i + '.', wait: 600 });
    st.push({ o: tg(13), line: 'The last number is how many: <b>13</b>. 10 and 3.' });
    K.watch(sc, 'Let\'s count every one.', st, function () {
      g.we(); PV.nextHint = ['The full blanket is 10. Count on from 10.', false];
      PV.ask(sc, teen(), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-kreview', game: { game: 'k-numbers', skill: 'MATH.NUM.L01.03' }, skill: 'I can use all my Level K math.', builds: 'Level K, sort and count', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
