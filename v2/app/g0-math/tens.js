/* v2/app/g0-math/tens.js: Level K Math, Lesson 10: count by tens to 100 (MATH.NUM.L01.05; the Level K skill map in order).
   I can count by tens to 100. Builds on Level K, Lesson 8 (ten friends).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (The Builders' Yard: count by tens) does the practice.
   World (kworld.js): the picnic in the treehouse village. Boxes of apples on the blanket; every box holds 10. He touches each box and
   hears 10, 20, 30 ..., then taps how many apples. Then he makes a number: put boxes until there are 60 apples.
   Two ways: count the boxes by tens; make a number with boxes of ten.
   The mistake taught head-on: by tens, after 50 comes 60, not 51 (Eli, in the check).
   Teach it again, another way (L.reteach): one box is 10 apples, counted one by one, so each box is a jump of 10.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-hop-p8.webp', endAlt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh' };
  var BIG = function (t) { return '<span style="font-size:1.5em">' + t + '</span>'; };
  var to = function (k) { var r = []; for (var i = 1; i <= k; i++) r.push(i * 10); return r.join(', '); };
  var cnt = function () { return K.tens(R(3, 10)); };
  var make = function () { var k = R(3, 9); return K.give(k, { wide: true, by: 10, max: 10, src: K.TENBOX, pile: K.TENBOX, say: 'Put boxes until there are ' + BIG(k * 10) + ' apples. Then tap Done.', short: 'make ' + k * 10,
    why: 'Each box is 10. Count by tens: ' + to(k) + '. Stop at ' + (k * 10) + ': <b>' + k + ' boxes</b>.' }); };
  var oops = function () { return K.tens(6, { say: 'Eli counts: 10, 20, 30, 40, 50, 51. How many apples really? Touch each box.', why: 'Each box is 10 more. After 50 comes <b>60</b>, not 51.' }); };
  var LEVELS = [
    { name: 'Count the boxes', n: 2, gen: cnt },
    { name: 'Make it', n: 2, gen: make },
    { name: 'Up to 100', n: 2, gen: function () { return R(0, 1) ? K.tens(R(8, 10)) : make(); } }
  ];
  var checkSet = function () { return [cnt(), make(), oops(), cnt(), make(), cnt()]; };
  var S = [], box = { stars: 1 };
  var bx = function (k, t) { return { boxes: [K.WIDE], pieces: K.wide(k).map(function (q, i) { return { x: q[0], y: q[1], src: K.TENBOX, cls: 'kw-ten', tag: i < t ? (i + 1) * 10 : 0 }; }) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: count by <em>tens</em>!')); K.draw(bx(5, 0)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, K.look(10, { shape: 'frame', hi: 10, lo: 5, src: K.APPLE, say: 'Warm-up. How many apples? Tap the number.', why: 'Both rows are full. 5 and 5 make <b>10</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count by tens', run: function (sc) {
    var st = [{ o: bx(5, 0), line: 'Each box has 10 apples.' }];
    for (var i = 1; i <= 5; i++) st.push({ o: bx(5, i), line: (i * 10) + '.', wait: 1000 });
    st.push({ o: bx(5, 5), line: '5 boxes of 10 is <b>50</b> apples.' });
    K.watch(sc, 'Watch me count by <em>tens</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Touch each box. Say 10, 20, 30 ...', false]; PV.ask(sc, K.tens(4), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me make 70', run: function (sc) {
    var st = [{ o: { boxes: [K.WIDE] }, line: 'I need 70 apples. I put boxes and count by tens.' }];
    for (var i = 1; i <= 7; i++) st.push({ o: bx(i, i), line: (i * 10) + '.', wait: 800 });
    st.push({ o: bx(7, 7), line: 'I say 70, so I stop. <b>7 boxes</b>.' });
    K.watch(sc, 'Watch me make <em>70</em>.', st);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say 10, 20, 30, 40 as you put. Stop at 40.', false]; PV.ask(sc, K.give(4, { wide: true, by: 10, max: 10, src: K.TENBOX, pile: K.TENBOX, say: 'Put boxes until there are ' + BIG(40) + ' apples. Then tap Done.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count by <em>tens</em> to 100!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Clap and count by tens: 10, 20, 30 ... 100.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): one box is 10 apples counted one by one, so each box is a jump of 10 */
  var reteach = function (sc, back) { var g = K.again(back), FR = K.place('frame', 10, K.ONE);
    var ap = function (k) { return { boxes: [K.ONE], pieces: K.pieces(FR.slice(0, k), K.APPLE).map(function (p, i) { p.tag = i + 1; return p; }) }; };
    var st = [{ o: ap(0), line: 'Let\'s open one box.' }];
    for (var i = 1; i <= 10; i++) st.push({ o: ap(i), line: i + '.', wait: 500 });
    st.push({ o: bx(1, 1), line: 'One box is 10 apples.' }, { o: bx(2, 2), line: 'Two boxes: 10 and 10 more is 20.' }, { o: bx(3, 3), line: 'Three boxes: 30. Each box is 10 more.' });
    K.watch(sc, 'Let\'s look inside a box.', st, function () {
      g.we(); PV.nextHint = ['Each box is 10 more: 10, 20, 30 ...', false];
      PV.ask(sc, K.tens(R(4, 7)), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-tens', game: { game: 'yard', skill: 'MATH.NUM.L01.05' }, skill: 'I can count by tens to 100.', builds: 'Level K, Lesson 8: ten friends', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
