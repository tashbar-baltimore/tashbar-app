/* v2/app/g0-math/tens.js: Level K Math, Lesson 9: count to 100 by tens (MATH.NUM.L01.05 "Count to 100"; the Level K skill map in order).
   I can count by tens to 100. Builds on Level K, Lesson 1 (a full frame is 10) and Lesson 8 (ten friends).
   Story: Abba's bakery packs rolls in trays of 10. One tray, 10; two trays, 20 ... ten trays, 100.
   Kinds: trays + pad (how many rolls?), hchart (seq, j = 10, on the hundred chart), pick, who. The mistake taught head-on: by tens, after 50 comes 60, not 51.
   Big moment: fill the bakery window, tray by tray, to 100. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, T = function (t, o, opt) { opt = opt || {}; opt.rolls = true; return G1M.trays(t, o, opt); };   /* every tray shows its 10 rolls */
  var PIC = { scene: '/pics/g1-shabbos-street-bg.webp', alt: 'A quiet stone street in golden light, with a bakery window full of challah rolls under a striped awning',
    cover: '/pics/core-f-cast-abba.webp', coverAlt: 'Abba, a bearded father in a baker\'s apron, holding a braided challah',
    end: '/pics/g1-hop-p8.webp', endAlt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var SAY = function (t) { var a = []; for (var i = 1; i <= t; i++) a.push(i * 10); return a.join(', '); };
  var trays = function (t) { t = t || R(2, 9); return { kind: 'pad', n: t * 10, max: 3, say: 'How many rolls? Count by tens.', show: T(t, 0), short: 'trays ' + t, why: 'Count by tens: ' + SAY(t).replace(/(\d+)$/, '<b>$1</b>') + '.' }; };
  var chart = function (s, need, say) { s = s || R(1, 6) * 10; need = need || 3; return { kind: 'hchart', mode: 'seq', max: 100, shown: [s], j: 10, need: need, n: s + 10 * need, line: 'Go one row down each time.',
    say: say || 'Start at ' + s + '. Count on by tens.', short: 'chart tens ' + s + ' ' + need, why: s + ', <b>' + [1, 2, 3, 4, 5].slice(0, need).map(function (k) { return s + 10 * k; }).join(', ') + '</b>. Each ten is one row down.' }; };
  /* by tens, what comes next in the row? the right one, one more (the slip), and two tens on or a step back
     (review g0-math-b-rev4: 'what comes after 20' let 40 fit too; the row with one blank has one answer; the right one is not always the middle: MISTAKES 3e) */
  var next = function (s) { s = s || R(2, 8) * 10; var opts = [s + 10, s + 1, (s >= 90 || Math.random() < 0.5) ? s - 10 : s + 20].map(String);
    return G4.shuf({ kind: 'pick', say: 'Count by tens. What comes next?', show: BG(SAY(s / 10).split(', ').slice(-2).join(', ') + ', ?'), opts: opts, right: 0, n: opts[0], short: 'tens after ' + s, why: 'By tens: ' + s + ', <b>' + (s + 10) + '</b>. ' + (s + 1) + ' is counting by ones.' }); };
  var I = { t: function () { return trays(); }, c: function () { return chart(); }, n: function () { return next(); } };
  var LEVELS = [
    { name: 'Level 1: trays of 10', n: 3, gen: function (k) { return [I.t, I.t, I.c][k](); } },
    { name: 'Level 2: on the chart', n: 3, gen: function (k) { return [I.c, I.n, I.t][k](); } },
    { name: 'Level 3: what comes next', n: 3, gen: function (k) { return [I.n, I.t, I.c][k](); } }
  ];
  var checkSet = function () { return [I.n(), I.t(), I.c(), I.n(), I.t(), trays(10)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Abba\'s bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Abba bakes a <em>lot</em> of rolls!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Rolls go in trays.</p><p>Each tray holds 10.</p><p>Count the trays by tens.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + T(3, 0, { lab: 3 }) + BG('10, 20, 30') + '</div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Abba\'s bakery', run: function (sc) {
    var it = trays(2); it.say = 'Two trays. How many rolls?'; it.pay = '20! 10, 20.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = G1M.count(10, 'Warm-up! A full frame. How many?', 'A full frame is <b>10</b>.'); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 20, max: 2, say: 'Warm-up! What comes right after 19?', show: BG('18, 19, ?'), short: 'after 19', why: 'After 19 comes <b>20</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: trays of 10', run: function (sc) {
    G4.worked(sc, 'Count the trays by <em>tens</em>.', [T(1, 0, { lab: 1 }) + BG('10'), T(4, 0, { lab: 4 }) + BG('10, 20, 30, 40'), T(4, 0, { lab: 4 }) + BG('40 rolls')],
      ['One tray: 10.', 'Say a ten for each tray.', '4 trays: 40 rolls.'], 'Say one ten for each tray.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: to 100', run: function (sc) {
    G4.worked(sc, 'Count by tens to <em>100</em>.', [BG('10, 20, 30, 40, 50'), BG('60, 70, 80, 90'), T(10, 0) + BG('100')],
      ['10, 20, 30, 40, 50.', '60, 70, 80, 90.', '10 trays: 100!'], 'After 90 comes 100.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: tens, not ones', run: function (sc) {
    G4.worked(sc, 'After 50, by tens?', [BG('40, 50, ?'), BG('<s style="color:#e0452b">51</s>'), BG('40, 50, 60')],
      ['Count by tens: 40, 50 ...', 'Not 51! That is by ones.', 'A whole tray more: 60.'], 'By tens: a whole tray more each time.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say a ten for each tray.', false];
    var it = trays(5); it.pay = '50!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['A whole tray more.', true];
    PV.ask(sc, { kind: 'who', say: 'By tens: 60, 70, ? Who\'s right?', show: BG('60, 70, ?'),
      opts: [{ name: 'Dovid', say: 'It is 90.', pic: PIC.dovid }, { name: 'Avi', say: 'It is 80.', pic: PIC.avi }, { name: 'Eli', say: 'It is 71.', pic: PIC.eli }], right: 1,
      why: 'By tens: 60, 70, <b>80</b>. 71 is counting by ones. Dovid jumped two tens.', pay: 'Avi counted by tens!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Go one row down.', true]; PV.ask(sc, chart(30, 2), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['After 90 comes 100.', true]; PV.ask(sc, next(90), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* fill the bakery window to 100 */
  var ORD = [2, 4, 6, 8, 10], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The bakery window', run: function bigRun(sc) {
    var t = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Fill the window to 100.'); window.__big = { ask: true }; STAGE.item();
    var it = trays(t); it.say = 'Window ' + (oi + 1) + ': how many rolls now?'; it.pay = t * 10 + ' rolls!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Window ' + (oi + 1), slip: t + ' trays: ' + t * 10 }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli counted by tens. What went wrong?', show: G4.oopsShow(PIC.eli, 'Eli', '30, 40, 41'),
      opts: ['He counted by ones at the end.', 'Nothing. It is right.', 'He skipped 35.'], right: 0, n: 'by ones',
      why: 'By tens: 30, 40, <b>50</b>.', pay: 'Tens all the way!' }, 'learn', function () {
      PV.ask(sc, next(40), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), a = R(1, 9), m = R(11, 18);
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      { kind: 'pad', n: 10 - a, max: 2, say: 'What makes 10?', show: G1M.frames(a) + BG(a + ' and ? make 10'), short: 'friend ' + a, why: a + ' and <b>' + (10 - a) + '</b> make 10.' },
      { kind: 'pad', n: m + 1, max: 2, say: 'What number is missing?', show: BG(m + ', ?, ' + (m + 2)), short: 'gap ' + m, why: m + ', <b>' + (m + 1) + '</b>, ' + (m + 2) + '.' },
      I.t()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count by <em>tens</em> to 100!', pic: PIC.end, alt: PIC.endAlt, title: 'Abba\'s bakery', home: 'Clap and count by tens to 100.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-tens', skill: 'I can count by tens to 100.', builds: 'Level K, Lesson 8: ten friends', grower: { label: 'Rolls', slots: 40 }, hear: true, screens: S }); });
})();
