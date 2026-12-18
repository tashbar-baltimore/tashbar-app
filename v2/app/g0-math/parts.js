/* v2/app/g0-math/parts.js: Level K Math, Lesson 7: break a number into two parts (MATH.OPS.L01.03 "Break it apart"; the Level K skill map in order).
   I can break a number into two parts. Builds on Level K, Lesson 6 (take away) and Lesson 5 (put together).
   Story: hide and seek in the meadow; some bunnies are out, some hide in the grass. 6 is 4 and 2: the two parts make the whole.
   Kinds: tenf '+' (he puts the hiding part and writes how many), pad (6 is 4 and ?), findall (tap every way to make 7), who.
   The mistake taught head-on: both parts together make the whole; a part is never bigger than the whole.
   Big moment: five rounds of hide and seek. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var PIC = { scene: '/pics/g1-pita2-p2.webp', alt: 'Shmuli and Eli stand in a sunny meadow with their hands out, while Pita trots up behind them and Hop hides in the grass',
    cover: '/pics/g1-pita2-p1.webp', coverAlt: 'Zeidy strokes his beard beside an empty pen full of straw, while Pita and Hop watch from the sides',
    end: '/pics/g1-pita2-p5.webp', endAlt: 'Shmuli comforts Eli on a hay bale, with Pita beside them and Hop in a wheelbarrow',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var why = function (n, a) { return n + ' is ' + a + ' and <b>' + (n - a) + '</b>. ' + a + ' and ' + (n - a) + ' make ' + n + '.'; };
  /* he puts the hiding part, then writes how many he put */
  var hide = function (n, a, say) { if (!n) { n = R(4, 10); a = R(1, n - 1); } var it = G1M.add(a, n - a, say || n + ' in all. ' + a + (a === 1 ? ' is' : ' are') + ' out. Put the rest.', why(n, a));
    it.n = n - a; it.cue = n + ' is ' + a + ' and ?'; it.qsay = n + ' in all. How many are hiding?'; it.miss = false; it.short = 'hide ' + n + ' ' + a; return it; };
  var part = function (n, a) { if (!n) { n = R(4, 10); a = R(1, n - 1); } return { kind: 'pad', n: n - a, max: 2, say: 'What is the other part?', show: F(a) + BG(n + ' is ' + a + ' and ?'), short: n + ' is ' + a + ' and', why: why(n, a) }; };
  /* tap every way to make n: 3 right pairs among 6 cards */
  var ways = function (n) { n = n || R(5, 9); var right = [], wrong = [], used = {};
    while (right.length < 3) { var a = R(1, n - 1), c = a + ' and ' + (n - a); if (!used[c] && !used[(n - a) + ' and ' + a]) { used[c] = 1; right.push(c); } if (right.length >= Math.floor(n / 2)) break; }
    while (wrong.length < 6 - right.length) { var x = R(1, n - 1), y = R(1, n), w = x + ' and ' + y; if (x + y !== n && !used[w]) { used[w] = 1; wrong.push(w); } }
    var cards = right.concat(wrong).sort(function () { return Math.random() - .5; });
    return { kind: 'findall', say: 'Tap every way to make ' + n + '.', show: BG(String(n)), cards: cards, find: right, n: right.join(', '), short: 'ways ' + n + ' ' + right.join(','),
      why: 'Add the two parts. ' + right.map(function (r) { return r + ' make ' + n; }).join('. ') + '.' }; };
  var I = { h: function () { return hide(); }, p: function () { return part(); }, w: function () { return ways(); } };
  var LEVELS = [
    { name: 'Level 1: find the hiding ones', n: 3, gen: function (k) { return [I.h, I.h, I.p][k](); } },
    { name: 'Level 2: the other part', n: 3, gen: function (k) { return [I.p, I.w, I.h][k](); } },
    { name: 'Level 3: every way', n: 3, gen: function (k) { return [I.w, I.p, I.p][k](); } }
  ];
  var checkSet = function () { return [I.w(), I.h(), I.p(), I.h(), I.w(), I.p()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Hide and seek', run: function (sc) {
    PV.show(sc, STAGE.say('Who is <em>hiding</em> in the grass?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Some bunnies are out.</p><p>Some hide.</p><p>Out and hiding make all.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + F(4, 2) + BG('6 is 4 and 2') + '</div>');
    PV.next('Let\'s seek');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Hide and seek', run: function (sc) {
    var it = hide(5, 3, '5 bunnies. 3 are out. Put the rest.'); it.pay = '2 are hiding! 5 is 3 and 2.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.take(7, 3, 'Warm-up! Take away 3. How many left?', '7 take away 3 leaves <b>4</b>.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! How many in all?', show: F(4, 2) + BG('4 + 2'), short: '4 + 2', why: '4 and 2 make <b>6</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two parts', run: function (sc) {
    G4.worked(sc, '7 bunnies: <em>two parts</em>.', [F(7) + BG('7'), F(5, 2) + BG('5 and 2'), F(5, 2) + BG('7 is 5 and 2')],
      ['7 bunnies in all.', '5 are out. 2 hide.', 'The two parts make 7.'], 'Two parts make the whole.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: find the other part', run: function (sc) {
    G4.worked(sc, '8 in all. 6 are out. How many <em>hide</em>?', [F(6) + BG('8 is 6 and ?'), F(6, 2) + BG('6, 7, 8'), BG('8 is 6 and 2')],
      ['6 are out.', 'Count on from 6 to 8: 2 more.', '2 are hiding.'], 'Count on from the part you see to the whole.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: many ways', run: function (sc) {
    G4.worked(sc, 'Many ways to make <em>5</em>.', [F(4, 1) + BG('4 and 1'), F(3, 2) + BG('3 and 2'), F(5) + BG('5 and 0')],
      ['4 and 1 make 5.', '3 and 2 make 5.', 'All out, none hiding: 5 and 0.'], 'Check each way: do the parts make the whole?');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put more until there are 6.', false];
    var it = hide(6, 4); it.pay = '2 hiding!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['A part is less than the whole.', true];
    PV.ask(sc, { kind: 'who', say: '9 is 6 and what? Who\'s right?', show: F(6) + BG('9 is 6 and ?'),
      opts: [{ name: 'Eli', say: 'It is 15.', pic: PIC.eli }, { name: 'Dovid', say: 'It is 2.', pic: PIC.dovid }, { name: 'Avi', say: 'It is 3.', pic: PIC.avi }], right: 2,
      why: 'Count on: 7, 8, 9. That is <b>3</b>. 15 is more than 9: too big for a part. Dovid stopped too soon.', pay: 'Avi counted on!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count on from 7 to 10.', true]; PV.ask(sc, part(10, 7), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add the two parts of each card.', true]; PV.ask(sc, ways(6), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five rounds of hide and seek */
  var ORD = [[7, 4], [9, 5], [6, 1], [10, 6], [8, 3]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Hide and seek', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five rounds of hide and seek.'); window.__big = { ask: true }; STAGE.item();
    var it = hide(o[0], o[1], 'Round ' + (oi + 1) + ': ' + o[0] + ' in all, ' + o[1] + ' out.'); it.pay = o[0] + ' is ' + o[1] + ' and ' + (o[0] - o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Round ' + (oi + 1), slip: o[0] + ' is ' + o[1] + ' and ' + (o[0] - o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli wrote this. What went wrong?', show: F(3) + G4.oopsShow(PIC.eli, 'Eli', '8 is 3 and 11'),
      opts: ['3 and 11 make 14, not 8.', 'Nothing. It is right.', 'He forgot the 3.'], right: 0, n: 'too big',
      why: 'Count on from 3 to 8: <b>5</b>. 8 is 3 and 5.', pay: 'Parts make the whole!' }, 'learn', function () {
      PV.ask(sc, part(8, 3), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), a = R(2, 5), b = R(1, 4), t = R(5, 9), u = R(1, t - 1);
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      G1M.add(a, b, 'Put ' + b + ' more. How many in all?'),
      G1M.take(t, u, 'Take away ' + u + '. How many are left?'),
      I.p()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can break a number into <em>two parts</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Hide and seek', home: 'Hide 5 buttons in two hands. How many in each?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-parts', skill: 'I can break a number into two parts.', builds: 'Level K, Lesson 6: take away', grower: { label: 'Bunnies', slots: 40 }, hear: true, screens: S }); });
})();
