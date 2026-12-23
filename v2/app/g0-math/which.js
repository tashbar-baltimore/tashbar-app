/* v2/app/g0-math/which.js: Level K Math, Lesson 8: does the story add or take away? (MATH.OPS.L01.01; the Level K skill map in order).
   I can tell if a story adds or takes away, then solve it. Builds on Level K, Lesson 5 (put together) and Lesson 6 (take away).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (K Numbers: Story builder) does the practice.
   World (kworld.js): the picnic in the treehouse village. Every story is read aloud, and he acts it out on the blanket: "2 more come"
   means put (tap the pile), "eats 2" means take (tap them away). Then Done; the blanket shows the answer.
   Two ways: stories that put more (come, bring, give); stories that take away (eat, fly away, go home).
   The mistake taught head-on: putting more when the story takes away (Eli adds when the ducks fly away, in the check).
   Teach it again, another way (L.reteach): ask first "more or fewer at the end?" on the rock path: more is a hop on, fewer is a hop back.
   Every line he must follow is spoken (L.hear; a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, K = KW;
  var PIC = { end: '/pics/g1-snack-p8.webp', endAlt: 'A crowd of happy boys eat plums and buns at the stand while Hop hugs the one big plum and Abba, Zeidy and Pita laugh' };
  var UP = [[K.DUCK, 'ducks', function (b) { return b + ' more ducks come.'; }], [K.APPLE, 'apples', function (b) { return 'Abba brings ' + b + ' more.'; }],
    [K.CUPCAKE, 'cupcakes', function (b) { return 'Zeidy gives ' + b + ' more.'; }], [K.FISH, 'fish', function (b) { return b + ' more fish swim in.'; }]];
  var DOWN = [[K.DUCK, 'ducks', function (b) { return b + ' ducks fly away.'; }], [K.APPLE, 'apples', function (b) { return 'Eli eats ' + b + '.'; }],
    [K.CUPCAKE, 'cupcakes', function (b) { return 'Shmuli eats ' + b + '.'; }], [K.NUT, 'nuts', function (b) { return 'A squirrel takes ' + b + ' nuts.'; }]];
  var story = function (add, a, b, t) { t = t || (add ? UP : DOWN)[R(0, 3)]; var n = add ? a + b : a - b;
    return K.give(n, { start: a, max: 10, src: t[0], short: a + (add ? ' + ' : ' − ') + b,
      say: a + ' ' + t[1] + '. ' + t[2](b) + ' Show it. Then tap Done.',
      why: (add ? 'There are ' + b + ' more, so put ' + b + ' more. ' + a + ' + ' + b + ' = ' : b + ' are gone, so take ' + b + ' away. ' + a + ' − ' + b + ' = ') + '<b>' + n + '</b>.' }); };
  var up = function () { var a = R(2, 6); return story(true, a, R(2, Math.min(4, 10 - a)));   /* at least 2: '1 more ducks come' is not English (mk-words-rev2) */ };
  var down = function () { var a = R(4, 9); return story(false, a, R(2, Math.min(4, a - 1))); };
  var oops = function () { var a = R(5, 7), b = R(2, 3); var it = story(false, a, b, DOWN[0]);
    it.say = a + ' ducks. ' + b + ' fly away. Eli put ' + b + ' more. Show it the right way. Then tap Done.';
    it.why = 'They fly away, so take them away. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>. Eli put more. But the ducks flew away, so there are fewer.'; return it; };
  var LEVELS = [
    { name: 'More come', n: 2, gen: up },
    { name: 'Some go', n: 2, gen: down },
    { name: 'Which one?', n: 2, gen: function () { return R(0, 1) ? up() : down(); } }
  ];
  var checkSet = function () { return [up(), down(), oops(), down(), up(), down()]; };
  var S = [], box = { stars: 1 }, FR = K.place('frame', 10, K.ONE);
  var bl = function (k, s) { return { boxes: [K.ONE], pieces: K.pieces(FR.slice(0, k), s) }; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>put more</em> or <em>take away</em>?')); K.draw(bl(5, K.DUCK)); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var a = R(4, 6); PV.ask(sc, K.give(a + 1, { start: a, max: 10, src: K.APPLE, say: 'Warm-up. There are ' + a + ' apples. Put one more. Then tap Done.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: more come', run: function (sc) {
    K.watch(sc, '4 ducks. <em>3 more come</em>.', [
      { o: bl(4, K.DUCK), line: '4 ducks on the blanket.' }, { o: bl(4, K.DUCK), line: 'More come. That means I put more.' },
      { o: bl(5, K.DUCK), line: '5.', wait: 900 }, { o: bl(6, K.DUCK), line: '6.', wait: 900 }, { o: bl(7, K.DUCK), line: '7.' },
      { o: bl(7, K.DUCK), line: '4 + 3 = <b>7</b>. When more come, there are more.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['More come. Tap the pile 2 times.', false]; PV.ask(sc, story(true, 3, 2, UP[0]), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: take away', run: function (sc) {
    K.watch(sc, '6 apples. <em>Eli eats 2</em>.', [
      { o: bl(6, K.APPLE), line: '6 apples on the blanket.' }, { o: bl(6, K.APPLE), line: 'Eli eats 2. They are gone. I take 2 away.' },
      { o: bl(5, K.APPLE), line: 'One.', wait: 900 }, { o: bl(4, K.APPLE), line: 'Two.' },
      { o: bl(4, K.APPLE), line: '6 − 2 = <b>4</b>. When Eli eats, there are fewer.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Eli eats 2. Tap 2 apples to take them away.', false]; PV.ask(sc, story(false, 5, 2, DOWN[1]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell: <em>put more</em> or <em>take away</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The picnic', home: 'Tell a story: 3 birds, 2 fly away. How many now?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): first ask "more or fewer at the end?"; on the rocks, more is a hop on, fewer is a hop back */
  var reteach = function (sc, back) { var g = K.again(back), p = function (d, h) { return function () { K.path({ duck: d, hits: h }); }; };
    K.watch(sc, 'First ask: <em>more or fewer</em> at the end?', [
      { f: p(5, []), line: '5 ducks. 2 fly away. Fewer at the end.' }, { f: p(4, [4]), line: 'Fewer is a hop back: 4.' }, { f: p(3, [4, 3]), line: '3. Now <b>3</b> ducks.' },
      { f: p(5, []), line: '5 ducks. 2 more come. More at the end.' }, { f: p(7, [6, 7]), line: 'More is a hop on: 6, 7. Now <b>7</b>.' }], function () {
      g.we(); var a = R(5, 8); PV.nextHint = ['They fly away. Fewer. Hop back 2.', false];
      PV.ask(sc, K.hop(a, a - 2, { say: a + ' ducks. 2 fly away. Hop back 2.' }), 'learn', g.back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: K.SCENE, reteach: reteach, id: 'g0-which', game: { game: 'k-numbers', skill: 'MATH.OPS.L01.01' }, skill: 'I can tell if a story adds or takes away.', builds: 'Level K, Lesson 6: take away', grower: { label: 'Apples', slots: 24 }, hear: true, screens: S }); });
})();
