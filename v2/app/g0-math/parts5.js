/* v2/app/g0-math/parts5.js: Level K Math, rung K-M8 (docs/v2-all/K1-MOVE.md): two parts make 3, 4 and 5
   (MATH.OPS.L01.03, Level K; 2.0 K Numbers Unit 8 "Parts of 5", game half Shake and Spill).
   I can tell two parts that make 5. Builds on: K-M7, more, fewer, the same (g0-math/more10).
   Story: Zeidy's farm. Red and yellow apples in one basket; some are red, the rest are yellow, and both parts make the whole.
   Kinds: pick (which basket has 5 in all), tenf '+' (some are in, he puts the rest and says how many he put), pad (5 is 2 and ?), findall (tap every basket of 5), who.
   The mistake taught head-on: count both parts, not only one color. Big moment: five baskets, each a different job.
   Every line he must follow is spoken (a K boy cannot read yet). Numbers stay to 5 (parts to 10 are g0-math/parts, later on the ladder). */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-barn-p4.webp', alt: 'Zeidy winks and points into the open barn while Shmuli and Eli look in',
    cover: '/pics/g1-barn-p3.webp', coverAlt: 'Shmuli, Eli and Abba laugh and eat corn at a table on the farm',
    end: '/pics/g1-barn-p7.webp', endAlt: 'Shmuli gently pets a soft baby goat while Eli claps his hands',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* a basket: a red apples, then b yellow apples */
  var dot = function (c) { return '<i style="display:inline-block;width:24px;height:24px;border-radius:50%;margin:3px;background:' + c + ';border:2px solid rgba(0,0,0,.18)"></i>'; };
  var BASK = function (a, b) { var h = ''; for (var i = 0; i < a; i++) h += dot('#d8433a'); for (var j = 0; j < b; j++) h += dot('#f2c230');
    return '<span style="display:inline-block;padding:8px 10px;background:#f6e6c8;border:3px solid #b07a3c;border-radius:12px 12px 22px 22px;white-space:nowrap">' + h + '</span>'; };
  var CUP = '<span style="display:inline-block;width:46px;height:36px;margin-left:6px;vertical-align:middle;background:#3a78c2;border-radius:8px 8px 18px 18px;color:#fff;font-weight:800;line-height:36px;text-align:center">?</span>';
  var why = function (n, a) { return a + ' and <b>' + (n - a) + '</b> make ' + n + '.'; };
  /* which basket has n in all: decoys have n-1 and n+1 */
  var split = function (t) { var x = R(1, t - 1); return BASK(x, t - x); };
  var which = function (n) { n = n || R(3, 5); var a = R(1, n - 1);
    return { kind: 'pick', say: 'Which basket has ' + n + ' in all?', opts: [BASK(a, n - a), split(n - 1 < 2 ? 2 : n - 1), split(n + 1)],
      right: 0, n: String(n), short: 'basket of ' + n, why: 'Count the red, then the yellow. ' + why(n, a) }; };
  /* some are in, he puts the rest (2L0's hide pattern, to 5) */
  var rest = function (n, a) { n = n || R(3, 5); a = a || R(1, n - 1); var it = G1M.add(a, n - a, n + ' in all. ' + a + (a === 1 ? ' is' : ' are') + ' in. Put the rest.', why(n, a));
    it.n = n - a; it.cue = ''; it.qsay = 'How many more make ' + n + '?'; it.miss = false; it.short = 'rest ' + n + ' ' + a; return it; };
  /* the other part is under the cup */
  var part = function (n, a) { n = n || R(3, 5); a = a || R(1, n - 1); var s = ''; for (var i = 0; i < a; i++) s += dot('#d8433a');
    return { kind: 'pad', n: n - a, max: 1, say: n + ' in all. How many are under the cup?', show: '<div style="text-align:center">' + s + CUP + '</div>' + BG(n + ' is ' + a + ' and ?'), short: n + ' is ' + a + ' and', why: why(n, a) }; };
  /* tap every basket of 5: 2 or 3 right baskets among 5, each card different */
  var ways = function () { var n = 5, right = [], wrong = [], used = {}, pairs = [[1, 4], [2, 3], [3, 2], [4, 1]].sort(function () { return Math.random() - .5; }).slice(0, R(2, 3));
    pairs.forEach(function (p) { used[p] = 1; right.push(BASK(p[0], p[1])); });
    while (wrong.length < 5 - right.length) { var x = R(1, 4), y = R(1, 3); if (x + y !== n && !used[x + ',' + y]) { used[x + ',' + y] = 1; wrong.push(BASK(x, y)); } }
    return { kind: 'findall', say: 'Tap every basket with 5.', show: BG('5'), cards: right.concat(wrong).sort(function () { return Math.random() - .5; }), find: right, n: pairs.length + ' baskets', short: 'ways to make 5',
      why: pairs.map(function (p) { return p[0] + ' and ' + p[1]; }).join(', ') + ' make 5.' }; };
  var I = { w: function () { return which(); }, r: function () { return rest(); }, p: function () { return part(); }, a: function () { return ways(); } };
  var LEVELS = [
    { name: 'Level 1', n: 3, gen: function (k) { return [I.r, I.w, I.r][k](); } },
    { name: 'Level 2', n: 3, gen: function (k) { return [I.p, I.w, I.r][k](); } },
    { name: 'Level 3', n: 2, gen: function (k) { return [I.a, I.p][k](); } }
  ];
  var checkSet = function () { return [I.w(), I.p(), I.r(), I.a(), I.w(), I.p()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s apples', run: function (sc) {
    PV.show(sc, STAGE.say('Some are red. Some are <em>yellow</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + BASK(2, 3) + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('2 and 3 make 5.') + '</div>');
    PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'How many in all?', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 5, max: 1, say: 'Count all the apples. How many?', show: '<div style="text-align:center">' + BASK(2, 3) + '</div>', short: '2 and 3', why: '2 red and 3 yellow. <b>5</b> in all.', pay: '5 apples!' }, 'learn', PV.go);
  } });
  /* review of K-M7 and K-M4 */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 5, max: 1, say: 'Warm-up! What is one more than 4?', show: BG('4'), short: 'one more than 4', why: 'One more: the next number. <b>5</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(R(3, 5), 'Warm-up! How many? Write it.'), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two parts', run: function (sc) {
    G4.worked(sc, 'Two parts make <em>the whole</em>.', [BASK(3, 0), BASK(0, 2), BASK(3, 2) + BG('3 and 2 make 5')],
      ['3 red apples.', '2 yellow apples.', 'Together: 5 apples.'], 'Count one part, then count on.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: many ways', run: function (sc) {
    G4.worked(sc, '5 can be made <em>many ways</em>.', [BASK(4, 1), BASK(2, 3), BASK(1, 4)],
      ['4 and 1 make 5.', '2 and 3 make 5.', '1 and 4 make 5.'], 'Different parts. Still 5 in all.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: under the cup', run: function (sc) {
    var s = dot('#d8433a') + dot('#d8433a') + dot('#d8433a');
    G4.worked(sc, 'Find the part that <em>hides</em>.', ['<div style="text-align:center">' + s + CUP + '</div>', BG('5 is 3 and ?'), BASK(3, 2) + BG('5 is 3 and 2')],
      ['5 apples. 3 are out.', 'Count on from 3 to 5.', '4, 5. Two are hiding.'], 'Count on to the whole.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count red, then yellow.', false];
    var it = which(5); it.pay = '5 in all!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count both colors.', true];
    PV.ask(sc, { kind: 'who', say: 'How many apples in all? Who\'s right?', show: '<div style="text-align:center">' + BASK(1, 3) + '</div>',
      opts: [{ name: 'Avi', say: '3. I counted yellow.', pic: PIC.avi }, { name: 'Dovid', say: '4. 1 and 3.', pic: PIC.dovid }, { name: 'Eli', say: '1. I counted red.', pic: PIC.eli }], right: 1,
      why: '1 and 3 make 4. Avi and Eli counted one part only.', pay: 'Dovid counted both parts!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count on to 5.', true]; PV.ask(sc, rest(5, 3), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count on from 4.', true]; PV.ask(sc, part(5, 4), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BIG = [function () { var it = rest(5, 2); it.say = 'Basket 1: 2 are in. Put the rest to 5.'; it.pay = '3!'; return it; },
    function () { var it = which(4); it.say = 'Basket 2: which has 4 in all?'; it.pay = '4!'; return it; },
    function () { var it = part(5, 1); it.say = 'Basket 3: 5 in all. How many hide?'; it.pay = '4!'; return it; },
    function () { var it = ways(); it.say = 'Basket 4: tap every basket with 5.'; it.pay = 'All of them!'; return it; },
    function () { var it = part(3, 2); it.say = 'Basket 5: 3 in all. How many hide?'; it.pay = '1!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five baskets', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Fill Zeidy\'s five baskets.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Basket ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli counts one color only, or counts one apple twice, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var one = R(0, 1) === 1, a = R(1, 3), b = 5 - a, said = one ? String(b) : '6';
    PV.ask(sc, { kind: 'pick', say: 'Eli says ' + said + ' in all. What went wrong?', show: '<div style="text-align:center">' + BASK(a, b) + '</div>' + G4.oopsShow(PIC.eli, 'Eli', said + '!'),
      opts: ['He counted only the yellow.', 'He counted one apple twice.', 'Nothing. It is right.'], right: one ? 0 : 1, n: one ? 'one color' : 'twice',
      why: a + ' and ' + b + ' make <b>5</b>. ' + (one ? 'Count both colors.' : 'Touch each apple once.'), pay: one ? 'Count both parts!' : 'One touch each!' }, 'learn', function () {
      PV.ask(sc, which(5), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(4, 8);
    G4.mixed(sc, [
      { kind: 'nline', from: a, by: 1, max: 10, say: 'Hop is on ' + a + '. Hop 1. Tap where he lands.', n: a + 1, short: a + ' hop 1', why: 'One more than ' + a + ' is <b>' + (a + 1) + '</b>.' },
      { kind: 'pad', n: a - 1, max: 2, say: 'What comes just before ' + a + '?', show: BG('?, ' + a), short: 'before ' + a, why: 'Count back one: <b>' + (a - 1) + '</b>.' },
      { kind: 'compare', say: 'Tap the number three.', opts: [3].concat([1, 2, 4, 5, 6, 7, 8, 9].sort(function () { return Math.random() - .5; }).slice(0, 2)), right: 0, n: '3', short: 'tap 3', why: 'Three looks like this: <b>3</b>.' },
      I.p()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can tell two parts that <em>make 5</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Zeidy\'s baskets', home: 'Put 5 spoons in two piles. How many ways can you?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-parts5', skill: 'I can tell two parts that make 5.', builds: 'Level K, more, fewer, the same', grower: { label: 'Apples', slots: 30 }, hear: true, screens: S }); });
})();
