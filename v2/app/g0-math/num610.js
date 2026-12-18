/* v2/app/g0-math/num610.js: Level K Math, rung K-M5 (docs/v2-all/K1-MOVE.md): read and write 6 to 10 as 5 and some more (MATH.NUM.L01.03
   "Number Names"; 2.0 K Numbers Unit 5 "Numbers 6 to 10").
   I can read and write 6 to 10. Builds on: K-M4, read and write 0 to 5 (g0-math/num05).
   Story: the bell in Zeidy's meadow. Each ring is a counter on the ten frame; a full top row is 5.
   Kinds: tenf (5 are there, put some more), compare (hear a number's name, tap its card), pad (write how many), pick (which frame), who.
   The mistake taught head-on: 6 and 9 mixed up (upside down), or one counted two times. Big moment: Zeidy's five rings, each a
   different job. Every line he must follow is spoken; number names are said, never shown as digits in the ask. */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var NAME = { 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };
  var PIC = { scene: '/pics/g1-ding-cover.webp', alt: 'Shmuli and Eli run across a green meadow toward a big brass bell on a wooden post',
    cover: '/pics/g1-ding-p7.webp', coverAlt: 'Eli points and laughs as Pita pulls the bell rope with his teeth, making the bell ring',
    end: '/pics/g1-ding-p8.webp', endAlt: 'Abba, Zeidy, Shmuli and Eli laugh at the table with challah, apples and carrots',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var fr = function (n) { return '<div style="zoom:.8">' + F(n, 0, { cells: 10 }) + '</div>'; };
  var two = function (n) { var o = [6, 7, 8, 9, 10].filter(function (v) { return v !== n; }); var a = o.splice(R(0, o.length - 1), 1)[0]; return [n, a, o[R(0, o.length - 1)]]; };
  /* 5 are there (a full row); he puts k more and writes how many */
  var more = function (k, say) { var it = G1M.add(5, k, say || '5 rings are here. Put ' + k + ' more.', 'A full row is 5. Then ' + k + ' more: <b>' + (5 + k) + '</b>.'); it.cue = ''; it.cells = 10; return it; };
  var hear = function (n) { return { kind: 'compare', say: 'Tap the number ' + NAME[n] + '.', opts: two(n), right: 0, n: String(n), short: 'tap ' + n,
    why: NAME[n].charAt(0).toUpperCase() + NAME[n].slice(1) + ' looks like this: <b>' + n + '</b>.' }; };
  var write = function (n, say) { return { kind: 'pad', n: n, max: 2, say: say || 'How many rings? Write the number.', show: fr(n), short: 'write ' + n,
    why: 'A full row is 5. Count on: <b>' + n + '</b>.' }; };
  var pickF = function (n) { return { kind: 'pick', say: 'Which frame shows ' + NAME[n] + '?', opts: two(n).map(fr), right: 0, n: String(n), short: 'frame ' + n,
    why: '5 and ' + (n - 5) + ' more is <b>' + n + '</b>.' }; };
  var I = { m: function () { return more(R(1, 5)); }, h: function () { return hear(R(6, 10)); }, w: function () { return write(R(6, 10)); }, f: function () { return pickF(R(6, 10)); } };
  var LEVELS = [
    { name: 'Level 1', n: 3, gen: function (k) { return [I.m, I.h, I.m][k](); } },
    { name: 'Level 2', n: 3, gen: function (k) { return [I.w, I.f, I.h][k](); } },
    { name: 'Level 3', n: 2, gen: function (k) { return [I.f, I.w][k](); } }
  ];
  var checkSet = function () { return [I.h(), I.w(), I.f(), I.m(), I.w(), I.h()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bell', run: function (sc) {
    PV.show(sc, STAGE.say('Ding! Ding! Count the <em>rings</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + fr(7) + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('5 and 2 is 7') + '</div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Rings', run: function (sc) {
    var it = more(1, '5 rings are here. Put 1 more.'); it.pay = '6 rings!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  /* review of K-M4 and K-M3 */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'compare', say: 'Warm-up! Tap the number four.', opts: [4, 1, 5], right: 0, n: '4', short: 'tap 4', why: 'Four looks like this: <b>4</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(5, 'Warm-up! A full row. How many?', 'A full row is <b>5</b>.'), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a full row is 5', run: function (sc) {
    G4.worked(sc, 'A full row is <em>5</em>.', [fr(5) + BG('5'), fr(6) + BG('5 and 1'), fr(6) + BG('6')],
      ['The top row is full. 5.', 'One more below.', '5 and 1 is 6.'], 'Start at 5. Count on.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 7, 8, 9', run: function (sc) {
    G4.worked(sc, 'Count on from <em>5</em>.', [fr(7) + BG('7'), fr(8) + BG('8'), fr(9) + BG('9')],
      ['5 and 2 is 7.', '5 and 3 is 8.', '5 and 4 is 9.'], 'Say 5. Then count the bottom row.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: 10, and 6 or 9', run: function (sc) {
    G4.worked(sc, 'Ten fills the <em>frame</em>.', [fr(10) + BG('10'), BG('6'), BG('9')],
      ['Two full rows: 10.', 'Six: the circle sits at the bottom.', 'Nine: the circle sits at the top.'], 'Ten is a full frame. Look where the circle is.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at 5. Count on.', false];
    var it = more(3); it.pay = '8 rings!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['A full row is 5.', true];
    PV.ask(sc, { kind: 'who', say: 'How many rings? Who\'s right?', show: fr(9),
      opts: [{ name: 'Eli', say: 'It is 9.', pic: PIC.eli }, { name: 'Avi', say: 'It is 4.', pic: PIC.avi }, { name: 'Dovid', say: 'It is 6.', pic: PIC.dovid }], right: 0,
      why: '5 and 4 is <b>9</b>. Avi counted only the bottom row. Dovid turned the 9 upside down.', pay: 'Eli started at 5!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Listen to the number\'s name.', true]; PV.ask(sc, hear(10), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A full row is 5. Count on.', true]; PV.ask(sc, write(7), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BIG = [function () { var it = more(2, 'Ring 1: 5 are here. Put 2 more.'); it.pay = '7!'; return it; },
    function () { var it = hear(9); it.say = 'Ring 2: tap the number nine.'; it.pay = 'Nine!'; return it; },
    function () { var it = write(10, 'Ring 3: how many? Write it.'); it.pay = '10! A full frame.'; return it; },
    function () { var it = pickF(6); it.say = 'Ring 4: which frame shows six?'; it.pay = 'Six!'; return it; },
    function () { var it = more(3, 'Ring 5: 5 are here. Put 3 more.'); it.pay = '8!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Zeidy\'s rings', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Count Zeidy\'s five rings.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Ring ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli turns 6 and 9 around, or counts one ring two times, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var turned = R(0, 1) === 1, n = turned ? [6, 9][R(0, 1)] : R(6, 9), said = turned ? 15 - n : n + 1;
    PV.ask(sc, { kind: 'pick', say: 'Eli wrote the number. What went wrong?', show: fr(n) + G4.oopsShow(PIC.eli, 'Eli', String(said)),
      opts: ['He turned it upside down.', 'He counted one two times.', 'Nothing. It is right.'], right: turned ? 0 : 1, n: turned ? 'upside down' : 'twice',
      why: 'There are ' + n + '. ' + (turned ? 'Eli wrote ' + said + ', the ' + n + ' upside down.' : 'Eli counted one ring two times.'), pay: turned ? 'Upside down!' : 'One two times!' }, 'learn', function () {
      PV.ask(sc, write(n, 'Now you. Write how many.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(2, 5);
    G4.mixed(sc, [
      { kind: 'compare', say: 'Tap the number ' + ['zero', 'one', 'two', 'three', 'four', 'five'][a] + '.', opts: [a, a - 1, a === 5 ? 3 : a + 1], right: 0, n: String(a), short: 'tap ' + a, why: 'It is <b>' + a + '</b>.' },
      G1M.count(R(3, 5), 'How many? Look fast.'),
      { kind: 'pad', n: 0, max: 1, say: 'How many? Write the number.', show: fr(0), short: 'zero', why: 'An empty frame is <b>0</b>.' },
      I.f()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can read and write <em>6 to 10</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Zeidy\'s bell', home: 'Show 7 with your fingers: 5 and 2.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-num610', skill: 'I can read and write 6 to 10.', builds: 'Level K, read and write 0 to 5', grower: { label: 'Rings', slots: 30 }, hear: true, screens: S }); });
})();
