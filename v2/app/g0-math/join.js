/* v2/app/g0-math/join.js: Level K Math, Lesson 5: the same, one more, put together (MATH.OPS.L01.02; her "10-20+ kg math" book, Unit 7 "Addition: introduction": compare amounts, equal amounts, add one more).
   I can put two groups together. Builds on Level K, Lesson 4 (more and less).
   Story: Abba's toast in the kitchen. Same = the same number; one more = the next number; put together = count them all.
   Kinds: pick with frames (the same), tenf '+' (one more, put together), pad (3 + 2), who. The mistake taught head-on: count every one once (3 and 2 make 5, not 6).
   Big moment: five plates of toast for the family. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var PIC = { scene: '/pics/g1-tooth-p4.webp', alt: 'Shmuli points at his plate, which has only crumbs, while Abba and Eli lean in to look',
    cover: '/pics/g1-tooth-p3.webp', coverAlt: 'Shmuli covers his mouth in surprise and Eli gasps while Abba, in an apron at the counter, turns around smiling',
    end: '/pics/g1-tooth-p6.webp', endAlt: 'Eli lifts the lid of the jam jar and peers in while Shmuli gently checks Hop, who lies on a cloth on the table',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var Z = function (h) { return '<div style="zoom:.6">' + h + '</div>'; };
  /* which frame has the same? the right one, one more, one less */
  var same = function (n) { n = n || R(3, 9); var opts = [Z(F(n)), Z(F(n + 1)), Z(F(n - 1))];
    return G4.shuf({ kind: 'pick', say: 'Which one has the same?', show: F(n), opts: opts, right: 0, n: String(n), short: 'same ' + n, why: 'Count both: ' + n + ' and <b>' + n + '</b>. The same!' }); };
  var one = function (n) { n = n || R(4, 9); return G1M.add(n, 1, 'Put 1 more. How many now?', '1 more than ' + n + ' is <b>' + (n + 1) + '</b>. The next number!'); };
  var join = function (a, b) { if (!a) { a = R(2, 6); b = R(2, 10 - a); } return G1M.add(a, b, 'Put ' + b + ' more. How many in all?', a + ' and ' + b + ' make <b>' + (a + b) + '</b>.'); };
  var plus = function (a, b) { if (!a) { a = R(1, 5); b = R(1, 5); } return { kind: 'pad', n: a + b, max: 2, say: 'How many in all?', show: F(a, b) + BG(a + ' + ' + b), short: a + ' + ' + b, why: a + ' and ' + b + ' make <b>' + (a + b) + '</b>.' }; };
  var I = { s: function () { return same(); }, o: function () { return one(); }, j: function () { return join(); }, p: function () { return plus(); } };
  var LEVELS = [
    { name: 'Level 1: the same', n: 3, gen: function (k) { return [I.s, I.s, I.o][k](); } },
    { name: 'Level 2: one more', n: 3, gen: function (k) { return [I.o, I.j, I.s][k](); } },
    { name: 'Level 3: put together', n: 3, gen: function (k) { return [I.j, I.p, I.p][k](); } }
  ];
  var checkSet = function () { return [I.s(), I.o(), I.j(), I.p(), I.s(), I.p()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Abba\'s toast', run: function (sc) {
    PV.show(sc, STAGE.say('Abba makes <em>toast</em> for everyone!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli ate his toast.</p><p>He wants more.</p><p>Put more on the plate.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + F(3, 2) + BG('3 and 2 make 5') + '</div>');
    PV.next('Let\'s eat');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Abba\'s toast', run: function (sc) {
    var it = join(3, 2); it.say = 'Shmuli has 3. Put 2 more.'; it.pay = '5 toasts! 3 and 2 make 5.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(6, 'Warm-up! How many?', 'Count them: <b>6</b>.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'compare', say: 'Warm-up! Tap the biggest number.', opts: [4, 9, 7], right: 1, n: '9', short: 'biggest 4 9 7', why: '<b>9</b> comes last on the path.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the same', run: function (sc) {
    G4.worked(sc, 'Two plates have the <em>same</em>.', [F(4) + BG('4'), F(4) + BG('4'), BG('4 and 4: the same')],
      ['This plate has 4.', 'That plate has 4.', 'Same number: the same.'], 'The same: count both. The numbers match.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: one more', run: function (sc) {
    G4.worked(sc, 'Put <em>one more</em>.', [F(5) + BG('5'), F(5, 1) + BG('5 and 1 more'), BG('6')],
      ['The plate has 5.', 'Abba puts 1 more.', 'Now 6: the next number.'], 'One more is the next number.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: put together', run: function (sc) {
    G4.worked(sc, 'Put two plates <em>together</em>.', [F(3) + BG('3'), F(3, 2) + BG('3 and 2'), F(3, 2) + BG('3 + 2 = 5')],
      ['Shmuli has 3.', 'Eli gives 2 more.', 'Count them all: 5. We write 3 + 2 = 5.'], '+ means put together.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count both plates.', false]; PV.ask(sc, same(6), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count each one once.', true];
    PV.ask(sc, { kind: 'who', say: '4 and 2. How many? Who\'s right?', show: F(4, 2),
      opts: [{ name: 'Dovid', say: 'It is 6.', pic: PIC.dovid }, { name: 'Eli', say: 'It is 7.', pic: PIC.eli }, { name: 'Avi', say: 'It is 5.', pic: PIC.avi }], right: 0,
      why: 'Count each one once: 1, 2, 3, 4, 5, <b>6</b>. Eli counted one of them two times. Avi missed one.', pay: 'Dovid counted each one once!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put 3 more. Count them all.', true]; PV.ask(sc, join(4, 3), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One more is the next number.', true]; PV.ask(sc, one(7), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five plates for the family */
  var ORD = [[2, 3, 'Abba'], [4, 1, 'Zeidy'], [5, 3, 'Shmuli'], [6, 2, 'Eli'], [3, 4, 'Hop']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five plates', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Toast for the whole family.'); window.__big = { ask: true }; STAGE.item();
    var it = join(o[0], o[1]); it.say = o[2] + ' has ' + o[0] + '. Put ' + o[1] + ' more.'; it.pay = o[0] + ' and ' + o[1] + ' make ' + (o[0] + o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: o[0] + ' + ' + o[1] + ' = ' + (o[0] + o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli counted. What went wrong?', show: F(3, 2) + G4.oopsShow(PIC.eli, 'Eli', '3 + 2 = 6'),
      opts: ['He counted one of them two times.', 'Nothing. It is right.', 'He forgot the 2.'], right: 0, n: 'counted twice',
      why: 'Count each one once: <b>5</b>.', pay: 'Each one once!' }, 'learn', function () {
      PV.ask(sc, plus(3, 2), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), m = R(11, 18), a = [R(3, 8), R(12, 15), R(16, 20)];
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      { kind: 'pad', n: m + 1, max: 2, say: 'What number is missing?', show: BG(m + ', ?, ' + (m + 2)), short: 'gap ' + m, why: m + ', <b>' + (m + 1) + '</b>, ' + (m + 2) + '.' },
      (function () { a.sort(function () { return Math.random() - .5; }); var t = Math.min.apply(null, a); return { kind: 'compare', say: 'Tap the smallest number.', opts: a, right: a.indexOf(t), n: String(t), short: 'smallest ' + a.join(' '), why: '<b>' + t + '</b> comes first on the path.' }; })(),
      I.j()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>put together</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Abba\'s toast', home: 'Put 3 spoons and 2 spoons together. How many?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-join', skill: 'I can put two groups together.', builds: 'Level K, Lesson 4: more and less', grower: { label: 'Toast', slots: 40 }, hear: true, screens: S }); });
})();
