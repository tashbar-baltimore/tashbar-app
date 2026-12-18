/* v2/app/g0-math/ten.js: Level K Math, Lesson 8: ten friends, two numbers that make 10 (MATH.OPS.L01.04 "Ten friends"; the Level K skill map in order).
   I can find the number that makes 10 with another. Builds on Level K, Lesson 7 (two parts).
   Story: bedtime stories; Hop wants 10 stories each night. The empty boxes on the ten frame show how many more make 10.
   Kinds: tenf '+' (he fills the frame and writes how many he put), pad (7 and ? make 10), findall (tap every pair that makes 10), who.
   The mistake taught head-on: count the EMPTY boxes, not the full ones. Big moment: five bedtimes. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var PIC = { scene: '/pics/g1-reads-p5.webp', alt: 'Shmuli hands a brown book to Eli, who sits up and reaches for it eagerly; Abba watches smiling from behind the bed',
    cover: '/pics/g1-reads-p6.webp', coverAlt: 'Eli points a finger under the lines of the open book while Shmuli holds his breath and Abba looks on',
    end: '/pics/g1-reads-p8.webp', endAlt: 'Hop sits up on the bed and looks at Eli, who reads to him from a brown book, while the moon shines in the window',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var why = function (a) { return 'Count the empty boxes: ' + (10 - a) + '. ' + a + ' and <b>' + (10 - a) + '</b> make 10.'; };
  /* he fills the frame, then writes how many he put */
  var fill = function (a, say) { a = a || R(1, 9); var it = G1M.add(a, 10 - a, say || a + ' stories read. Fill to 10.', why(a));
    it.n = 10 - a; it.cue = a + ' and ? make 10'; it.qsay = 'How many more make 10?'; it.short = 'fill ' + a; return it; };
  var friend = function (a) { a = a || R(1, 9); return { kind: 'pad', n: 10 - a, max: 2, say: 'What makes 10?', show: F(a) + BG(a + ' and ? make 10'), short: 'friend ' + a, why: why(a) }; };
  /* tap every pair that makes 10: 3 right, 3 wrong (one more or one less than a ten friend) */
  var pairs = function () { var right = [], wrong = [], used = {};
    while (right.length < 3) { var a = R(1, 9), c = a + ' and ' + (10 - a); if (!used[a] && !used[10 - a]) { used[a] = used[10 - a] = 1; right.push(c); } }
    while (wrong.length < 3) { var x = R(1, 9), y = 10 - x + (R(0, 1) ? 1 : -1), w = x + ' and ' + y; if (y >= 1 && wrong.indexOf(w) < 0) wrong.push(w); }
    var cards = right.concat(wrong).sort(function () { return Math.random() - .5; });
    return { kind: 'findall', say: 'Tap every pair that makes 10.', show: BG('10'), cards: cards, find: right, n: right.join(', '), short: 'pairs ' + right.join(','),
      why: right.map(function (r) { return r + ' make 10'; }).join('. ') + '.' }; };
  var I = { f: function () { return fill(); }, p: function () { return friend(); }, k: pairs };
  var LEVELS = [
    { name: 'Level 1: fill the frame', n: 3, gen: function (k) { return [I.f, I.f, I.p][k](); } },
    { name: 'Level 2: the ten friend', n: 3, gen: function (k) { return [I.p, I.k, I.f][k](); } },
    { name: 'Level 3: every pair', n: 3, gen: function (k) { return [I.k, I.p, I.p][k](); } }
  ];
  var checkSet = function () { return [I.k(), I.f(), I.p(), I.f(), I.k(), I.p()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Ten stories', run: function (sc) {
    PV.show(sc, STAGE.say('Hop wants <em>10</em> stories!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Every night: 10 stories.</p><p>How many more to go?</p></div></div>' + '<div class="hpoint"><span>The point</span>' + F(7, 3) + BG('7 and 3 make 10') + '</div>');
    PV.next('Let\'s read');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Ten stories', run: function (sc) {
    var it = fill(8, 'They read 8. Fill to 10.'); it.pay = '2 more! 8 and 2 make 10.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 2, max: 2, say: 'Warm-up! What is the other part?', show: F(5) + BG('7 is 5 and ?'), short: '7 is 5 and', why: '7 is 5 and <b>2</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(10, 'Warm-up! A full frame. How many?', 'A full frame is <b>10</b>.'), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: fill the frame', run: function (sc) {
    G4.worked(sc, '6 stories. How many more <em>make 10</em>?', [F(6) + BG('6'), F(6, 4) + BG('6 and 4'), BG('6 and 4 make 10')],
      ['6 boxes are full.', 'Fill the empty boxes: 4.', '6 and 4 are ten friends.'], 'Count the empty boxes.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: ten friends', run: function (sc) {
    G4.worked(sc, 'The <em>ten friends</em>.', [BG('1 and 9 · 2 and 8'), BG('3 and 7 · 4 and 6'), BG('5 and 5')],
      ['1 and 9, 2 and 8.', '3 and 7, 4 and 6.', '5 and 5. They all make 10.'], 'One goes up, the other goes down.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: empty, not full', run: function (sc) {
    G4.worked(sc, 'Count the <em>empty</em> boxes.', [F(3), BG('<s style="color:#e0452b">3</s>'), F(3, 7) + BG('3 and 7 make 10')],
      ['3 are full.', 'Not 3! Count the empty ones.', '7 empty: 3 and 7 make 10.'], 'The empty boxes are the ten friend.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill every empty box.', false];
    var it = fill(5); it.pay = '5 and 5!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the empty boxes.', true];
    PV.ask(sc, { kind: 'who', say: '4 and what make 10? Who\'s right?', show: F(4) + BG('4 and ? make 10'),
      opts: [{ name: 'Eli', say: 'It is 4.', pic: PIC.eli }, { name: 'Avi', say: 'It is 5.', pic: PIC.avi }, { name: 'Dovid', say: 'It is 6.', pic: PIC.dovid }], right: 2,
      why: '6 boxes are empty: 4 and <b>6</b> make 10. Eli counted the full ones. Avi missed a box.', pay: 'Dovid counted the empty boxes!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the empty boxes.', true]; PV.ask(sc, friend(9), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Does each pair make 10?', true]; PV.ask(sc, pairs(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five bedtimes */
  var ORD = [7, 2, 9, 4, 1], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five bedtimes', run: function bigRun(sc) {
    var a = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five nights, 10 stories each.'); window.__big = { ask: true }; STAGE.item();
    var it = fill(a, 'Night ' + (oi + 1) + ': ' + a + ' read. Fill to 10.'); it.pay = a + ' and ' + (10 - a) + ' make 10!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Night ' + (oi + 1), slip: a + ' and ' + (10 - a) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli wrote this. What went wrong?', show: F(8) + G4.oopsShow(PIC.eli, 'Eli', '8 and 8 make 10'),
      opts: ['He counted the full boxes.', 'Nothing. It is right.', 'He forgot one box.'], right: 0, n: 'full boxes',
      why: 'Count the empty boxes: <b>2</b>. 8 and 2 make 10.', pay: 'Empty boxes!' }, 'learn', function () {
      PV.ask(sc, friend(8), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), t = R(5, 9), u = R(1, t - 1), w = R(4, 9), v = R(1, w - 1);
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      G1M.take(t, u, 'Take away ' + u + '. How many are left?'),
      { kind: 'pad', n: w - v, max: 2, say: 'What is the other part?', show: F(v) + BG(w + ' is ' + v + ' and ?'), short: w + ' is ' + v + ' and', why: w + ' is ' + v + ' and <b>' + (w - v) + '</b>.' },
      I.p()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I know the <em>ten friends</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Ten stories', home: 'Show 10 fingers. Fold 3. How many are up?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-ten', skill: 'I can find the number that makes 10.', builds: 'Level K, Lesson 7: two parts', grower: { label: 'Stories', slots: 40 }, hear: true, screens: S }); });
})();
