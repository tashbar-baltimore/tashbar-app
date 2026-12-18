/* v2/app/g0-math/which.js: Level K Math, Lesson 10: add or take away? story problems within 10 (MATH.OPS.L01.01 "Add and subtract within 10"; the Level K skill map in order).
   I can tell if a story adds or takes away, then solve it. Builds on Level K, Lesson 5 (put together) and Lesson 6 (take away).
   Story: the snack stand; boys come and buy. "In all" or "more come" puts together (+); "eat", "sell", "left" takes away (−). Every story is read aloud.
   Kinds: story (choose + or −, then solve), pad (facts within 5), tenf, who. The mistake taught head-on: "left" means take away; adding makes it more, not less.
   Big moment: a day at the stand, five stories. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var PIC = { scene: '/pics/g1-snack-p4.webp', alt: 'Two sad boys sit on the step in front of their snack stand, while Hop smiles on the counter',
    cover: '/pics/g1-snack-p1.webp', coverAlt: 'Two boys carry a heavy wooden stand with a striped awning through a sunny courtyard, and Hop peeks out of a box',
    end: '/pics/g1-snack-p8.webp', endAlt: 'A crowd of happy boys eat plums and buns at the stand while Hop hugs the one big plum and Abba, Zeidy and Pita laugh',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var NM = ['Avi', 'Dov', 'Chaim', 'Naftali', 'Yosef', 'Moshe'], W = ['plums', 'buns', 'pretzels', 'apples'];
  var nm = function () { return NM[R(0, 5)]; }, w = function () { return W[R(0, 3)]; };
  var join = function (a, b, p, x) { if (!a) { a = R(2, 6); b = R(1, 10 - a); } p = p || nm(); x = x || w();
    return { kind: 'story', lines: [p + ' has ' + a + ' ' + x + '.', 'He gets ' + b + ' more.', 'How many <b>in all</b>?'], op: '+', a: a, b: b, n: a + b, short: 'story ' + a + ' + ' + b,
      whyOp: '"More" and "in all" put them together: +.', why: a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' }; };
  var take = function (a, b, p, x) { if (!a) { a = R(4, 10); b = R(1, a - 1); } p = p || nm(); x = x || w();
    return { kind: 'story', lines: [p + ' has ' + a + ' ' + x + '.', 'He eats ' + b + '.', 'How many are <b>left</b>?'], op: '-', a: a, b: b, n: a - b, short: 'story ' + a + ' − ' + b,
      whyOp: 'He eats some. "Left" means take away: −.', why: a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' }; };
  /* fast facts within 5 */
  var fact = function () { if (R(0, 1)) { var a = R(1, 4), b = R(1, 5 - a); return { kind: 'pad', n: a + b, max: 2, say: 'Quick! How many?', show: BG(a + ' + ' + b + ' = ?'), short: 'fact ' + a + '+' + b, why: a + ' and ' + b + ' make <b>' + (a + b) + '</b>.' }; }
    var c = R(2, 5), d = R(1, c - 1); return { kind: 'pad', n: c - d, max: 2, say: 'Quick! How many?', show: BG(c + ' − ' + d + ' = ?'), short: 'fact ' + c + '-' + d, why: c + ' take away ' + d + ' leaves <b>' + (c - d) + '</b>.' }; };
  var I = { j: function () { return join(); }, t: function () { return take(); }, f: fact, any: function () { return R(0, 1) ? join() : take(); } };
  var LEVELS = [
    { name: 'Level 1: stories 1', n: 3, gen: function (k) { return [I.j, I.t, I.j][k](); } },
    { name: 'Level 2: stories 2', n: 3, gen: function (k) { return [I.t, I.j, I.t][k](); } },
    { name: 'Level 3: quick facts', n: 3, gen: function (k) { return [I.f, I.f, I.any][k](); } }
  ];
  var checkSet = function () { return [I.j(), I.f(), I.t(), I.j(), I.f(), I.t()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The snack stand', run: function (sc) {
    PV.show(sc, STAGE.say('Nobody came to the <em>stand</em> yet.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Soon boys will come.</p><p>Some get more.</p><p>Some eat them up.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('more, in all: +') + BG('eat, left: −') + '</div>');
    PV.next('Let\'s sell');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The snack stand', run: function (sc) {
    var it = join(4, 2, 'Avi', 'buns'); it.pay = '4 + 2 = 6!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.add(3, 2, 'Warm-up! Put 2 more. How many?', '3 and 2 make <b>5</b>.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.take(6, 2, 'Warm-up! Take away 2. How many left?', '6 take away 2 leaves <b>4</b>.'), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: put together', run: function (sc) {
    G4.worked(sc, 'Dov has 3 plums. He gets <em>4 more</em>.', [F(3) + BG('3'), F(3, 4) + BG('3 + 4'), BG('3 + 4 = 7')],
      ['Dov has 3.', '"More": put them together. +', 'In all: 7.'], 'More, in all: add.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: take away', run: function (sc) {
    G4.worked(sc, 'Chaim has 8 buns. He <em>eats</em> 2.', [F(8) + BG('8'), F(8, 0, { x: 2 }) + BG('8 − 2'), BG('8 − 2 = 6')],
      ['Chaim has 8.', '"Eats": they go away. −', 'Left: 6.'], 'Eat, give away, left: take away.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: quick facts', run: function (sc) {
    G4.worked(sc, 'Facts to 5, <em>fast</em>.', [BG('2 + 3 = 5'), BG('5 − 1 = 4'), BG('4 + 1 = 5')],
      ['2 and 3 make 5.', '5 take away 1 leaves 4.', 'Say them again and again!'], 'Know them fast, like your name.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['"In all": add.', false]; PV.ask(sc, join(5, 3, 'Yosef', 'apples'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Eating makes them less.', true];
    PV.ask(sc, { kind: 'who', say: 'Moshe has 9 buns. He eats 3. Who\'s right?', show: F(9, 0, { x: 3 }),
      opts: [{ name: 'Eli', say: '9 + 3 = 12 left.', pic: PIC.eli }, { name: 'Dovid', say: '3 left.', pic: PIC.dovid }, { name: 'Avi', say: '9 − 3 = 6 left.', pic: PIC.avi }], right: 2,
      why: 'He eats them: take away. 9 − 3 = <b>6</b>. Adding makes more, not less. Dovid said the 3 he ate.', pay: 'Avi took them away!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['"Left": take away.', true]; PV.ask(sc, take(7, 4, 'Naftali', 'pretzels'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['3 and 2 make 5.', true];
    PV.ask(sc, { kind: 'pad', n: 2, max: 2, say: 'Quick! How many?', show: BG('5 − 3 = ?'), short: 'fact 5-3', why: '5 take away 3 leaves <b>2</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* a day at the stand: five stories */
  var ORD = [function () { return join(3, 4, 'Avi', 'plums'); }, function () { return take(9, 5, 'Dov', 'pretzels'); }, function () { return join(6, 2, 'Chaim', 'buns'); },
    function () { return take(10, 3, 'Moshe', 'apples'); }, function () { return join(5, 5, 'Yosef', 'plums'); }], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'A day at the stand', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five boys come to the stand.'); window.__big = { ask: true }; STAGE.item();
    var it = ORD[oi](); it.pay = it.a + (it.op === '+' ? ' + ' : ' − ') + it.b + ' = ' + it.n + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Boy ' + (oi + 1), slip: it.a + (it.op === '+' ? ' + ' : ' − ') + it.b + ' = ' + it.n }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli solved it. What went wrong?', show: '<p style="font-size:22px;text-align:center">Avi has 7 buns. He eats 2. How many are left?</p>' + G4.oopsShow(PIC.eli, 'Eli', '7 + 2 = 9'),
      opts: ['He added. "Left" means take away.', 'Nothing. It is right.', 'He forgot the 7.'], right: 0, n: 'added',
      why: 'Avi eats them: 7 − 2 = <b>5</b>.', pay: 'Left means take away!' }, 'learn', function () {
      PV.ask(sc, take(7, 2, 'Avi', 'buns'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), a = R(1, 9), v = R(4, 9), u = R(1, v - 1);
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      { kind: 'pad', n: 10 - a, max: 2, say: 'What makes 10?', show: F(a) + BG(a + ' and ? make 10'), short: 'friend ' + a, why: a + ' and <b>' + (10 - a) + '</b> make 10.' },
      { kind: 'pad', n: v - u, max: 2, say: 'What is the other part?', show: F(u) + BG(v + ' is ' + u + ' and ?'), short: v + ' is ' + u + ' and', why: v + ' is ' + u + ' and <b>' + (v - u) + '</b>.' },
      I.any()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell: <em>add</em> or <em>take away</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The snack stand', home: 'Tell a story: 3 spoons, 1 more. How many?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-which', skill: 'I can tell if a story adds or takes away.', builds: 'Level K, Lesson 6: take away', grower: { label: 'Snacks', slots: 40 }, hear: true, screens: S }); });
})();
