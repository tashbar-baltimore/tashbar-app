/* v2/app/g0-math/teen.js: Level K Math, Lesson 1: the numbers 11 to 20 as 10 and some more (MATH.NUM.L01.03; the Level K skill map in order).
   I can count 11 to 20 as 10 and some more. Builds on Level K Numbers: counting to 10.
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (The Builders' Yard: build 11 to 20) does the practice.
   World (kworld.js): the picnic in the treehouse village. One blanket is full: 10. The other blanket has some more. He taps how many in
   all, and he makes a number by putting the "some more" next to the full 10.
   Two ways: see it (a full 10, then count on); make it (10 is there; put the rest).
   The mistake taught head-on: 10 and 4 is 14, not 41 (Eli, in the check). Another slip: counting only the some more.
   Teach it again, another way (L.reteach): touch and count every one from 1; the full blanket always ends on 10, then 11, 12 ...
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-hop-p7.webp', endAlt: 'Shmuli sits on a stool next to Abba, who looks up at his hat floating in the air' };
  var BIG = function (t) { return '<span style="font-size:1.5em">' + t + '</span>'; };
  var T = [[K.STAR, 'stars'], [K.APPLE, 'apples'], [K.NUT, 'nuts'], [K.DUCK, 'ducks']];
  var see = function () { var t = T[R(0, 3)]; return K.teen(R(11, 19), { src: t[0], say: 'How many ' + t[1] + ' in all? Tap the number.' }); };
  var make = function () { var n = R(11, 18), t = T[R(0, 3)]; return K.give(n, { ten: true, max: 10, src: t[0], say: 'Make ' + BIG(n) + '. 10 are here. Put the rest. Then tap Done.', short: 'make ' + n,
    why: n + ' is 10 and ' + (n - 10) + ' more. Put <b>' + (n - 10) + '</b> on the other blanket.' }); };
  var oops = function () { return K.teen(14, { src: K.STAR, say: 'Eli says 41. How many stars in all?', why: 'One full blanket is 10. Then 4 more. 10 and 4 is <b>14</b>, not 41.' }); };
  var LEVELS = [
    { name: 'See it', n: 2, gen: see },
    { name: 'Make it', n: 2, gen: make },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? see() : make(); } }
  ];
  var checkSet = function () { return [see(), make(), oops(), make(), see(), see()]; };
  var S = [], box = { stars: 1 };
  var tw = function (k, src, tg) { return { boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(K.place('frame', 10, K.LEFT), src).concat(K.pieces(K.place('frame', k, K.RIGHT), src).map(function (p, i) { if (tg) p.tag = 11 + i; return p; })) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>11 to 20</em>!')); K.draw(tw(3, K.STAR)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.look(10, { shape: 'frame', hi: 10, lo: 5, src: K.STAR, say: 'Warm-up. How many stars? Tap the number.', why: 'Both rows are full. 5 and 5 make <b>10</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me see 13', run: function (sc) {
    K.watch(sc, 'Watch me. How many <em>stars</em>?', [
      { o: tw(3, K.STAR), line: 'This blanket is full. Full is 10.' }, { o: tw(3, K.STAR, 1), line: 'Then I count on: 11, 12, 13.' },
      { o: tw(3, K.STAR, 1), line: '10 and 3 more is <b>13</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Full is 10. Count on: 11, 12 ...', false]; PV.ask(sc, K.teen(15, { src: K.APPLE, say: 'How many apples in all? Tap the number.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me make 16', run: function (sc) {
    var st = [{ o: tw(0, K.NUT), line: '16 is 10 and 6 more. 10 are here.' }];
    for (var i = 1; i <= 6; i++) st.push({ o: tw(i, K.NUT), line: (10 + i) + '.', wait: 800 });
    st.push({ o: tw(6, K.NUT), line: '10 and 6 more is <b>16</b>.' });
    K.watch(sc, 'Watch me make <em>16</em>.', st);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['12 is 10 and 2 more. Put 2.', false]; PV.ask(sc, K.give(12, { ten: true, max: 10, src: K.NUT, say: 'Make ' + BIG(12) + '. 10 are here. Put the rest. Then tap Done.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count <em>11 to 20</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Show 10 fingers. Then 3 more. That is 13.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): touch and count every one from 1; the full blanket ends on 10, then 11, 12 ... */
  var reteach = function (sc, back) { var g = K.again(back), sp = K.place('frame', 10, K.LEFT).concat(K.place('frame', 4, K.RIGHT));
    var tg = function (k) { return { boxes: [K.LEFT, K.RIGHT], pieces: K.pieces(sp, K.APPLE).map(function (p, i) { if (i < k) p.tag = i + 1; return p; }) }; };
    var st = [{ o: tg(0), line: 'Let\'s count every apple from 1.' }];
    for (var i = 1; i <= 14; i++) st.push({ o: tg(i), line: i === 10 ? '10. The full blanket is always 10.' : i + '.', wait: i === 10 ? 1700 : 600 });
    st.push({ o: tg(14), line: '10 and 4 more is <b>14</b>.' });
    K.watch(sc, 'Let\'s count every one.', st, function () {
      g.we(); PV.nextHint = ['The full blanket is 10. Count on from 10.', false];
      PV.ask(sc, see(), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-teen', game: { game: 'yard', skill: 'MATH.NUM.L01.03' }, skill: 'I can count 11 to 20 as 10 and some more.', builds: 'Level K Numbers: counting to 10', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
