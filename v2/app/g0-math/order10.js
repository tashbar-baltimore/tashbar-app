/* v2/app/g0-math/order10.js: Level K Math, rung K-M6 (docs/v2-all/K1-MOVE.md): numbers in order to 10: just before, and smallest to biggest
   (MATH.NUM.L01.06 "Start Anywhere"; 2.0 K Numbers Unit 6 "The path game").
   I can put numbers to 10 in order. Builds on: K-M5, read and write 6 to 10 (g0-math/num610).
   Story: the stepping stones down to Zeidy's farm. Each stone has a number; the stones go in counting order.
   Kinds: rank (tap from smallest to biggest), pad (what comes just before?), compare (which do you say first?), nline (one step back), who.
   The mistake taught head-on: two stones swapped, or a stone left out. Big moment: five stones on the path, each a different job.
   Every line he must follow is spoken (a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-barn-p2.webp', alt: 'Abba, Shmuli and Eli run happily down a dirt path toward the farm with their arms out',
    cover: '/pics/g1-ding-p2.webp', coverAlt: 'Shmuli and Eli race happily toward the swinging bell on its post, with Hop peeking out of a barrel',
    end: '/pics/g1-pita-cover.webp', endAlt: 'Pita the donkey sits happily in a mud puddle while Zeidy, Shmuli and Eli laugh at the fence',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var pickK = function (k, lo, hi) { var o = []; while (o.length < k) { var v = R(lo, hi); if (o.indexOf(v) < 0) o.push(v); } return o; };
  var asc = function (a) { return a.slice().sort(function (x, y) { return x - y; }); };
  /* tap from smallest to biggest (never already in order) */
  var order = function (k) { var nums; do { nums = pickK(k, 0, 10); } while (nums.join() === asc(nums).join());
    return { kind: 'rank', nums: nums, sep: '<b>,</b>', say: 'Tap the stones from <em>smallest</em> to <em>biggest</em>.', short: 'order ' + nums.join(', '), why: 'Count up: <b>' + asc(nums).join(', ') + '</b>.' }; };
  /* just before (the keypad, so no 'a smaller number also comes before': MISTAKES 66) */
  var before = function (a) { return { kind: 'pad', n: a - 1, max: 2, say: 'What comes just before ' + a + '?', show: BG('?, ' + a), short: 'before ' + a, why: 'Count back one: <b>' + (a - 1) + '</b>, ' + a + '.' }; };
  /* which do you say first when you count? three cards, the smallest is right */
  var first = function () { var nums = pickK(3, 0, 10), lo = Math.min.apply(null, nums), o = [lo].concat(nums.filter(function (v) { return v !== lo; }));
    return { kind: 'compare', say: 'Count up. Which comes first?', opts: o, right: 0, n: String(lo), short: 'first of ' + nums.join(', '), why: 'Count up from 0: <b>' + lo + '</b> comes first.' }; };
  var back1 = function (a) { return { kind: 'nline', from: a, by: -1, max: 10, say: 'Hop is on ' + a + '. Hop back one stone. Tap where he lands.', short: 'back from ' + a, why: 'Just before ' + a + ' is <b>' + (a - 1) + '</b>.' }; };
  var I = { o3: function () { return order(3); }, o4: function () { return order(4); }, b: function () { return before(R(2, 10)); }, f: function () { return first(); }, k: function () { return back1(R(3, 10)); } };
  var LEVELS = [
    { name: 'Level 1', n: 3, gen: function (k) { return [I.k, I.o3, I.b][k](); } },
    { name: 'Level 2', n: 3, gen: function (k) { return [I.f, I.b, I.o3][k](); } },
    { name: 'Level 3', n: 2, gen: function (k) { return [I.o4, I.b][k](); } }
  ];
  var checkSet = function () { return [I.o3(), I.b(), I.f(), I.k(), I.o4(), I.b()]; };   /* never starts with the mixed review's last kind (MISTAKES 3f) */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The path to the farm', run: function (sc) {
    PV.show(sc, STAGE.say('The path has <em>number stones</em>. They go in order.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + BG('1, 2, 3, 4, 5') + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('3 comes just before 4') + '</div>');
    PV.next('Let\'s walk');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Stones', run: function (sc) {
    var it = back1(4); it.pay = '3! Just before 4.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  /* review of K-M5 and K-M2 */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'compare', say: 'Warm-up! Tap the number eight.', opts: [8, 6, 9], right: 0, n: '8', short: 'tap 8', why: 'Eight looks like this: <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! What comes next?', show: BG('3, 4, 5, ?'), short: 'after 5', why: 'After 5 comes <b>6</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: just before', run: function (sc) {
    G4.worked(sc, 'Just before is <em>one back</em>.', [BG('6'), BG('5, 6'), BG('5')],
      ['Hop is on 6.', 'One stone back is 5.', '5 comes just before 6.'], 'Just before: count back one.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: in order', run: function (sc) {
    G4.worked(sc, 'Put stones <em>in order</em>.', [BG('7 &nbsp; 2 &nbsp; 4'), BG('2'), BG('2, 4, 7')],
      ['Three stones: 7, 2, 4.', 'Which do you say first? 2.', 'Then 4. Then 7.'], 'Say the numbers you count first, first.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: zero first', run: function (sc) {
    G4.worked(sc, 'Zero comes <em>first</em>.', [BG('0'), BG('0, 1'), BG('0, 1, 2, 3')],
      ['Zero is the first stone.', 'Just after 0 is 1.', 'Then count up.'], '0 comes before 1.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which do you say first?', false];
    var it = order(3); it.pay = 'In order!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count back one.', true];
    PV.ask(sc, { kind: 'who', say: 'What comes just before 8? Who\'s right?', show: BG('?, 8'),
      opts: [{ name: 'Avi', say: 'It is 7.', pic: PIC.avi }, { name: 'Eli', say: 'It is 9.', pic: PIC.eli }, { name: 'Dovid', say: 'It is 6.', pic: PIC.dovid }], right: 0,
      why: 'Count back one: <b>7</b>, 8. Eli went forward. Dovid went back two.', pay: 'Avi counted back one!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count back one.', true]; PV.ask(sc, before(10), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count up from 0.', true]; PV.ask(sc, first(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BIG = [function () { var it = order(3); it.say = 'Stone 1: tap them from smallest to biggest.'; it.pay = 'In order!'; return it; },
    function () { var it = before(9); it.say = 'Stone 2: what comes just before 9?'; it.pay = '8!'; return it; },
    function () { var it = back1(1); it.say = 'Stone 3: Hop is on 1. Hop back one. Tap where he lands.'; it.pay = '0! The first stone.'; return it; },
    function () { var it = first(); it.say = 'Stone 4: which comes first?'; it.pay = 'First!'; return it; },
    function () { var it = order(4); it.say = 'Stone 5: four stones. Smallest to biggest.'; it.pay = 'The path is in order!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The number path', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Fix the five stones on the path.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Stone ' + (bi + 1), slip: it.nums ? asc(it.nums).join(', ') : String(it.n != null ? it.n : it.from + it.by) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli swaps two stones, or leaves one out, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var a = R(2, 5), swap = R(0, 1) === 1, path = swap ? [a, a + 2, a + 1, a + 3] : [a, a + 1, a + 3, a + 4];
    PV.ask(sc, { kind: 'pick', say: 'Eli put the stones in order. What went wrong?', show: G4.oopsShow(PIC.eli, 'Eli', path.join(', ')),
      opts: ['Two stones are swapped.', 'A stone is left out.', 'Nothing. It is right.'], right: swap ? 0 : 1, n: swap ? 'swapped' : 'left out',
      why: swap ? (a + 1) + ' comes before ' + (a + 2) + '. Eli swapped them.' : 'After ' + (a + 1) + ' comes ' + (a + 2) + '. Eli left it out.', pay: swap ? 'Swapped!' : 'Left out!' }, 'learn', function () {
      PV.ask(sc, before(a + 2), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(6, 10), h = R(2, 5);
    G4.mixed(sc, [
      { kind: 'pad', n: n, max: 2, say: 'How many? Write the number.', show: '<div style="zoom:.8">' + G1M.frames(n, 0, { cells: 10 }) + '</div>', short: 'write ' + n, why: '5 and ' + (n - 5) + ' is <b>' + n + '</b>.' },
      G1M.count(R(2, 5), 'How many? Look fast.'),
      { kind: 'nline', from: h, by: 3, max: 10, say: 'Hop is on ' + h + '. Hop 3. Tap where he lands.', short: 'from ' + h + ', hop 3', why: 'Hop is on <b>' + (h + 3) + '</b>.' },
      I.b()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can put numbers <em>in order</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The number path', home: 'Line up 4 spoons. Count them in order.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-order10', skill: 'I can put numbers to 10 in order.', builds: 'Level K, read and write 6 to 10', grower: { label: 'Stones', slots: 30 }, hear: true, screens: S }); });
})();
