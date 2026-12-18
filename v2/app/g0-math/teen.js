/* v2/app/g0-math/teen.js: Level K Math, Lesson 1: numbers 11 to 20 (MATH.NUM.L01.03; her "10-20+ kg math" book order: numbers 11 to 20 one at a time, count, ten frame).
   I can count 11 to 20 as 10 and some more. Builds on Level K Numbers: counting to 10 and Fill the Frame (k-numbers).
   Story: Hop the bunny hops and hops. One full frame is 10; the next frame shows the "some more".
   Kinds: tenf (count, and '+' where he puts the some more), pad, pick with frames. The mistake taught head-on: 10 and 4 is 14, not 41.
   Big moment: five big hops, he puts the some more and writes the number. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, F = G1M.frames;
  var PIC = { scene: '/pics/g1-hop-p2.webp', alt: 'Shmuli laughs while Hop the bunny bounces in three joyful hops across the bakery floor',
    cover: '/pics/g1-hop-p8.webp', coverAlt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh',
    end: '/pics/g1-hop-p7.webp', endAlt: 'Shmuli sits on a stool next to Abba, who looks up at his hat floating in the air',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var why = function (n) { return '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'; };
  var cnt = function (n, say) { var it = G1M.count(n, say || 'How many? Count them.', why(n)); it.cells = 20; return it; };
  var put = function (k, say) { var it = G1M.add(10, k, say || 'Put ' + k + ' more. How many?', why(10 + k)); it.cells = 20; return it; };
  /* how many? the frames show n: n, the flipped digits, and 10 + one more or less */
  var flip = function (n) { var o = n - 10; return o === 1 ? '1' : String(o) + '1'; };   /* 41 for 14; for 11 the slip is 1 (only the ones) */
  var pickN = function (n) { var near = n === 20 ? 19 : n + (R(0, 1) ? 1 : -1); if (near < 11) near = 12;
    var opts = [String(n), flip(n), String(near)];
    return G4.shuf({ kind: 'pick', say: 'How many? Tap the number.', show: F(n), opts: opts, right: 0, n: opts[0], short: 'which number ' + n, why: why(n) + ' Not ' + flip(n) + '.' }); };
  /* which frames show n? */
  var pickF = function (n) { var a = n === 20 ? 18 : n + 1, b = n === 11 ? 13 : n - 1, opts = [n, a, b].map(function (v) { return '<div style="zoom:.6">' + F(v) + '</div>'; });
    return G4.shuf({ kind: 'pick', say: 'Tap the frames that show ' + n + '.', show: BG(String(n)), opts: opts, right: 0, n: String(n), short: 'frames ' + n, why: why(n) }); };
  var padN = function (n) { return { kind: 'pad', n: n, max: 2, say: 'What number is it?', show: BG('10 and ' + (n - 10)), short: '10 and ' + (n - 10), why: why(n) }; };
  var tn = function () { return R(11, 20); };
  var I = { c: function () { return cnt(tn()); }, p: function () { return put(R(1, 9)); }, k: function () { return pickN(R(11, 19)); },
    f: function () { return pickF(tn()); }, d: function () { return padN(R(11, 19)); } };
  var LEVELS = [
    { name: 'Level 1: count the frames', n: 3, gen: function (k) { return [I.c, I.p, I.c][k](); } },
    { name: 'Level 2: find the number', n: 3, gen: function (k) { return [I.k, I.f, I.p][k](); } },
    { name: 'Level 3: 10 and some more', n: 3, gen: function (k) { return [I.d, I.k, I.f][k](); } }
  ];
  var checkSet = function () { return [I.k(), I.c(), I.f(), I.d(), I.p(), cnt(20)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Hop\'s hops', run: function (sc) {
    PV.show(sc, STAGE.say('Hop the bunny <em>hops</em> and hops!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Count his hops.</p><p>One frame holds 10.</p><p>Then some more.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + F(13) + BG('10 and 3 is 13') + '</div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Hop\'s hops', run: function (sc) {
    var it = cnt(12, 'How many hops? Count them.'); it.pay = '12! 10 and 2 more.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = G1M.count(7, 'Warm-up! How many?', 'Count them: <b>7</b>.'); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = G1M.count(10, 'Warm-up! A full frame. How many?', 'A full frame is <b>10</b>.'); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: 10 and some more', run: function (sc) {
    G4.worked(sc, 'Count <em>14</em> the fast way.', [F(10) + BG('10'), F(14) + BG('10 and 4'), F(14) + BG('14')],
      ['One full frame is 10.', 'Then 4 more.', '10 and 4 is 14.'], 'A full frame is 10. Count on from 10.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: write it', run: function (sc) {
    G4.worked(sc, 'Write <em>14</em>.', [BG('10 and 4'), BG('14'), BG('<s style="color:#e0452b">41</s>')],
      ['10 and 4.', 'Write 1, then 4: 14.', 'Not 41! The 1 goes first.'], 'The 1 is for the full ten. It goes first.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: 11 to 20', run: function (sc) {
    G4.worked(sc, 'From 11 to <em>20</em>.', [F(11) + BG('11'), F(19) + BG('19'), F(20) + BG('20')],
      ['10 and 1 is 11.', '10 and 9 is 19.', '10 and 10 is 20.'], 'Each one more is the next number.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put 5 more. Count on from 10.', false];
    var it = put(5); it.pay = '15!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The 1 goes first.', true];
    PV.ask(sc, { kind: 'who', say: '10 and 6. Who\'s right?', show: F(16),
      opts: [{ name: 'Avi', say: 'It is 16.', pic: PIC.avi }, { name: 'Dovid', say: 'It is 6.', pic: PIC.dovid }, { name: 'Eli', say: 'It is 61.', pic: PIC.eli }], right: 0,
      why: '10 and 6 is <b>16</b>. The 1 goes first. Dovid left out the 10.', pay: 'Avi wrote the 1 first!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the full frame as 10.', true]; PV.ask(sc, pickN(17), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['10 and 3.', true]; PV.ask(sc, padN(13), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five big hops for Hop */
  var ORD = [3, 7, 1, 9, 10], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Hop\'s big hops', run: function bigRun(sc) {
    var k = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five big hops for Hop.'); window.__big = { ask: true }; STAGE.item();
    var it = put(k, 'Hop ' + (oi + 1) + ': put ' + k + ' more.'); it.pay = '10 and ' + k + ' is ' + (10 + k) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Hop ' + (oi + 1), slip: '10 and ' + k + ' = ' + (10 + k) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli wrote this. What went wrong?', show: F(18) + G4.oopsShow(PIC.eli, 'Eli', '81'),
      opts: ['The 1 goes first.', 'Nothing. It is right.', 'It is 8.'], right: 0, n: '1 first',
      why: '10 and 8 is 18. The 1 goes first.', pay: 'The 1 goes first!' }, 'learn', function () {
      PV.ask(sc, padN(18), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(5, 9), b = R(1, 3), c = R(2, 4);
    G4.mixed(sc, [
      G1M.count(a, 'How many?', 'Count them: <b>' + a + '</b>.'),
      G1M.add(c, b, 'Put ' + b + ' more. How many?'),
      { kind: 'pad', n: a + 1, max: 2, say: 'What comes next?', show: BG(a + ', ?'), short: 'after ' + a, why: 'After ' + a + ' comes <b>' + (a + 1) + '</b>.' },
      I.c()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count <em>11 to 20</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Hop\'s hops', home: 'Show 10 and 5 with your fingers.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-teen', skill: 'I can count 11 to 20.', builds: 'Level K Numbers: counting to 10', grower: { label: 'Hops', slots: 40 }, hear: true, screens: S }); });
})();
