/* v2/app/g0-math/more10.js: Level K Math, rung K-M7 (docs/v2-all/K1-MOVE.md): more, fewer, the same, one more and one less, to 10
   (MATH.NUM.L01.04 "Which Is More?"; 2.0 K Numbers Unit 7 "More, less, the same").
   I can tell which has more, fewer or the same. Builds on: K-M6, numbers in order to 10 (g0-math/order10).
   Story: Abba's bakery. Rolls on trays; Shmuli checks which tray has the most.
   Kinds: pick (the most, the fewest, the same: rows of rolls spaced out at random, so the longest row is not always the most),
   tenf (show one more than n), pad (one less), who.
   The mistake taught head-on: a long, spread-out row is not more. Count, or match them up. Big moment: five trays, each a different job.
   Every line he must follow is spoken (a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-hop-p6.webp', alt: 'Shmuli lifts the cover of a pan of golden rolls and makes a face',
    cover: '/pics/g1-hop-p5.webp', coverAlt: 'Shmuli and his friend Dov open a box of rugelach while Abba searches his pockets behind them',
    end: '/pics/g1-hop-cover.webp', endAlt: 'Shmuli laughs as he holds up Hop the bunny in the bakery, with trays of challah behind them',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* a row of n rolls (plain helper dots), spaced by gap px: the spacing is random, so length never tells the answer */
  var ROW = function (n, gap) { gap = Math.min(gap, Math.floor((280 / n - 20) / 2)); var h = ''; for (var i = 0; i < n; i++) h += '<i style="display:inline-block;width:20px;height:20px;border-radius:50%;background:#d89a3c;margin:0 ' + gap + 'px"></i>';
    return '<span style="display:inline-block;padding:10px 6px;background:#fff;border:3px solid #e8c873;border-radius:14px;white-space:nowrap">' + h + '</span>'; };
  var gaps = function () { return [R(1, 4), R(5, 9), R(10, 14)].sort(function () { return Math.random() - .5; }); };
  var three = function (lo, hi) { var o = []; while (o.length < 3) { var v = R(lo, hi); if (o.indexOf(v) < 0) o.push(v); } return o; };
  /* the most or the fewest of three trays; the right tray is never the widest on purpose (gaps are dealt at random) */
  var most = function (fewest) { var nums = three(2, 8), g = gaps(), pick = fewest ? Math.min.apply(null, nums) : Math.max.apply(null, nums), o = [pick].concat(nums.filter(function (v) { return v !== pick; }));
    return { kind: 'pick', say: 'Which tray has the ' + (fewest ? 'fewest' : 'most') + ' rolls?', opts: o.map(function (v, i) { return ROW(v, g[i]); }), right: 0, n: String(pick), short: (fewest ? 'fewest' : 'most') + ' of ' + nums.join(', '),
      why: 'Count each tray: ' + nums.join(', ') + '. <b>' + pick + '</b> is the ' + (fewest ? 'fewest' : 'most') + '.' }; };
  /* the same as this one: one tray has the same number, spaced differently */
  var same = function () { var n = R(3, 7), others = [n - 1, n + 1, n + 2, n - 2].filter(function (v) { return v >= 1 && v <= 9; }), a = others.splice(R(0, others.length - 1), 1)[0], b = others[R(0, others.length - 1)], g = gaps();
    return { kind: 'pick', say: 'Which tray has the same as this one?', show: '<div style="text-align:center">' + ROW(n, 3) + '</div>', opts: [ROW(n, g[0]), ROW(a, g[1]), ROW(b, g[2])], right: 0, n: String(n), short: 'same as ' + n,
      why: 'Count both: ' + n + ' and <b>' + n + '</b>. The same, even if they spread out.' }; };
  var oneMore = function (n) { var it = G1M.add(0, n + 1, 'Show one more than ' + n + '.', 'One more than ' + n + ' is <b>' + (n + 1) + '</b>.'); it.cells = 10; it.cue = ''; it.qsay = 'How many?'; return it; };
  var oneLess = function (n) { return { kind: 'pad', n: n - 1, max: 1, say: 'What is one less than ' + n + '?', show: BG(String(n)), short: 'one less than ' + n, why: 'One less: count back one. <b>' + (n - 1) + '</b>.' }; };
  var I = { m: function () { return most(false); }, f: function () { return most(true); }, s: function () { return same(); }, p: function () { return oneMore(R(2, 8)); }, l: function () { return oneLess(R(2, 9)); } };
  var LEVELS = [
    { name: 'Level 1', n: 3, gen: function (k) { return [I.m, I.p, I.f][k](); } },
    { name: 'Level 2', n: 3, gen: function (k) { return [I.s, I.l, I.m][k](); } },
    { name: 'Level 3', n: 2, gen: function (k) { return [I.f, I.s][k](); } }
  ];
  var checkSet = function () { return [I.m(), I.l(), I.s(), I.p(), I.f(), I.s()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Abba\'s rolls', run: function (sc) {
    PV.show(sc, STAGE.say('Which tray has <em>more</em> rolls?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + ROW(4, 14) + '</p><p>' + ROW(6, 2) + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('Count them. Long is not more.') + '</div>');
    PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'More rolls', run: function (sc) {
    var it = { kind: 'pick', say: 'Which tray has the most rolls?', opts: [ROW(6, 2), ROW(4, 14), ROW(3, 8)], right: 0, n: '6', short: 'most of 6, 4, 3', why: '6 is the most. The long tray has only 4.' };
    it.pay = '6 rolls! The most.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  /* review of K-M6 and K-M4 */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! What comes just before 7?', show: BG('?, 7'), short: 'before 7', why: 'Count back one: <b>6</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(8, 'Warm-up! How many? Write it.', '5 and 3 is <b>8</b>.'), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: count to compare', run: function (sc) {
    G4.worked(sc, 'Count each tray to find <em>more</em>.', [ROW(5, 3) + BG('5'), ROW(3, 3) + BG('3'), BG('5 is more')],
      ['This tray has 5.', 'This tray has 3.', '5 comes after 3. 5 is more.'], 'The number you say later is more.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: long is not more', run: function (sc) {
    G4.worked(sc, 'A long row is <em>not</em> always more.', [ROW(4, 14), ROW(6, 1), BG('6 is more')],
      ['4 rolls, far apart.', '6 rolls, close together.', 'Count them. 6 is more.'], 'Do not look at how long. Count.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the same, one more', run: function (sc) {
    G4.worked(sc, 'The same, and <em>one more</em>.', [ROW(4, 2) + ROW(4, 10), BG('4 and 4: the same'), BG('One more than 4 is 5')],
      ['Two trays of 4.', 'They have the same.', 'Add one roll: 5.'], 'One more: the next number. One less: the number before.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each tray.', false];
    var it = most(false); it.pay = 'The most!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count. Long is not more.', true];
    PV.ask(sc, { kind: 'who', say: 'Which tray has more? Who\'s right?', show: '<div style="text-align:center">' + ROW(5, 14) + '<br><br>' + ROW(7, 2) + '</div>',
      opts: [{ name: 'Dovid', say: 'The short tray: 7.', pic: PIC.dovid }, { name: 'Eli', say: 'The long tray.', pic: PIC.eli }, { name: 'Avi', say: 'They are the same.', pic: PIC.avi }], right: 0,
      why: '7 is more than 5. Eli looked at how long. Avi did not count.', pay: 'Dovid counted!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One more is the next number.', true]; PV.ask(sc, oneMore(6), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count both trays.', true]; PV.ask(sc, same(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BIG = [function () { var it = most(false); it.say = 'Tray 1: which has the most?'; it.pay = 'The most!'; return it; },
    function () { var it = oneMore(4); it.say = 'Tray 2: show one more than 4.'; it.pay = '5!'; return it; },
    function () { var it = same(); it.say = 'Tray 3: which has the same?'; it.pay = 'The same!'; return it; },
    function () { var it = oneLess(10); it.say = 'Tray 4: one less than 10?'; it.pay = '9!'; return it; },
    function () { var it = most(true); it.say = 'Tray 5: which has the fewest?'; it.pay = 'The fewest!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five trays', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Check Abba\'s five trays.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Tray ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli picks the long row, or says the same when one has one more, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var longOne = R(0, 1) === 1, a = R(4, 6), b = longOne ? a - 2 : a + 1;
    var show = '<div style="text-align:center">' + ROW(a, longOne ? 2 : 4) + '<br><br>' + ROW(b, longOne ? 15 : 4) + '</div>';
    PV.ask(sc, { kind: 'pick', say: 'Eli says ' + (longOne ? 'the long tray has more.' : 'they are the same.') + ' What went wrong?', show: show + G4.oopsShow(PIC.eli, 'Eli', longOne ? 'The long one!' : 'The same!'),
      opts: ['He looked at how long, not how many.', 'He did not see one more.', 'Nothing. It is right.'], right: longOne ? 0 : 1, n: longOne ? 'long' : 'one more',
      why: longOne ? a + ' is more than ' + b + '. Long is not more.' : b + ' is one more than ' + a + '.', pay: longOne ? 'Count, do not look at how long!' : 'One more!' }, 'learn', function () {
      PV.ask(sc, most(false), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(3, 9);
    G4.mixed(sc, [
      { kind: 'rank', nums: [a, a - 2, a + 1].sort(function () { return Math.random() - .5; }), sep: '<b>,</b>', say: 'Tap from <em>smallest</em> to <em>biggest</em>.', short: 'order', why: 'Count up: <b>' + (a - 2) + ', ' + a + ', ' + (a + 1) + '</b>.' },
      G1M.count(R(2, 5), 'How many? Look fast.'),
      { kind: 'compare', say: 'Tap the number seven.', opts: [7].concat([1, 2, 3, 4, 5, 6, 8, 9, 10].sort(function () { return Math.random() - .5; }).slice(0, 2)), right: 0, n: '7', short: 'tap 7', why: 'Seven looks like this: <b>7</b>.' },
      I.f()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell <em>more</em>, fewer and the same!', pic: PIC.end, alt: PIC.endAlt, title: 'Abba\'s trays', home: 'Two cups of grapes. Which has more? Count them.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-more10', skill: 'I can tell which has more, fewer or the same.', builds: 'Level K, numbers in order to 10', grower: { label: 'Rolls', slots: 30 }, hear: true, screens: S }); });
})();
