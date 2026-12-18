/* v2/app/g0-math/look5.js: Level K Math, rung K-M1 (docs/v2-all/K1-MOVE.md): see how many, 1 to 5, at a glance (MATH.NUM.L01.01 "Hat Match").
   I can see how many, 1 to 5, without counting one by one. Builds on: saying 1, 2, 3, 4, 5 (the first K rung; its game half is K Numbers Unit 1).
   Story: Zeidy's farm. Corn in a basket, goats in the barn: Zeidy says "Look fast! How many?"
   Kinds: pick (dot cards, numbers), findall (tap every card with n dots, shown in different shapes), tenf (put n), scat (count, then write), who.
   The mistake taught head-on: counting a dot two times, or missing one. A shape you know (like a die) shows the number at a glance.
   Big moment: Zeidy's five baskets, each a different job (put, find, write). Every line he must follow is spoken (a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-barn-cover.webp', alt: 'Shmuli, Eli, Abba and Zeidy peek over a fence at a red barn glowing with string lights',
    cover: '/pics/g1-barn-p3.webp', coverAlt: 'Shmuli, Eli and Abba laugh and eat corn on the cob, while Hop peeks out of a basket of corn',
    end: '/pics/g1-barn-p8.webp', endAlt: 'Shmuli, Eli and Zeidy laugh together in the barn beside the mother goat and her little ones',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* dot cards: plain helpers drawn in code (like the ten frames). Shapes: die (the dice face), line, two rows */
  var POS = {
    die: { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]] },
    line: function (n) { var o = []; for (var i = 0; i < n; i++) o.push([n === 1 ? 50 : 14 + i * 72 / (n - 1), 50]); return o; },
    rows: function (n) { if (n === 1) return [[50, 50]]; var o = [], top = Math.ceil(n / 2); for (var i = 0; i < n; i++) { var r = i < top ? 0 : 1, c = r ? i - top : i, w = r ? n - top : top; o.push([50 + (c - (w - 1) / 2) * 30, r ? 70 : 30]); } return o; }
  };
  var dotPos = function (n, shape) { return shape === 'die' ? POS.die[n] : POS[shape](n); };
  var CARD = function (n, shape, sz) { sz = sz || 92; return '<span class="k1-dots" data-dn="' + n + '" style="position:relative;display:inline-block;width:' + sz + 'px;height:' + sz + 'px;background:#fff;border:3px solid #e8c873;border-radius:16px;vertical-align:middle">' +
    dotPos(n, shape).map(function (p) { return '<i style="position:absolute;left:' + p[0] + '%;top:' + p[1] + '%;width:' + (shape === 'line' && n > 3 ? 13 : 20) + '%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:#d9452b"></i>'; }).join('') + '</span>'; };
  var SHAPES = ['die', 'line', 'rows'];
  /* a dot card and its number side by side (teach screens, the point) */
  var PAIR = function (card, label) { return '<div style="display:flex;gap:28px;align-items:center;justify-content:center">' + card + BG(label) + '</div>'; };
  var why = function (n) { return 'Look at the shape: it is <b>' + n + '</b>.'; };
  var near = function (n) { var o = [n - 1, n + 1, n + 2, n - 2].filter(function (v) { return v >= 1 && v <= 5; }); return o; };
  var three = function (n) { var o = near(n), a = o[R(0, o.length - 1)], b; do { b = R(1, 5); } while (b === n || b === a); return [n, a, b]; };
  /* how many dots? tap the number (3 choices, the right one at random: shufPicks) */
  var pickN = function (n, shape) { shape = shape || SHAPES[R(0, 2)]; var o = three(n);
    return { kind: 'pick', say: 'How many dots? Look fast.', show: '<div style="text-align:center">' + CARD(n, shape, 150) + '</div>', opts: o.map(String), right: 0, n: String(n), short: n + ' dots (' + shape + ')', why: why(n) }; };
  /* which card shows n? (3 dot cards) */
  var pickC = function (n) { var o = three(n), sh = SHAPES[R(0, 2)];
    return { kind: 'pick', say: 'Tap the card with ' + n + ' dots.', show: BG(String(n)), opts: o.map(function (v) { return CARD(v, sh); }), right: 0, n: String(n), short: 'card ' + n, why: why(n) }; };
  /* tap every card with n dots: the same n in different shapes, so he must see the number, not the look */
  var findN = function (n) { var o = three(n), cards = [CARD(n, 'die'), CARD(n, 'line'), CARD(o[1], 'die'), CARD(o[2], 'rows'), CARD(o[1], 'line')];
    if (n > 1) cards.push(CARD(n, 'rows'));
    var find = cards.filter(function (c) { return c.indexOf('data-dn="' + n + '"') >= 0; });
    return { kind: 'findall', say: 'Tap every card with ' + n + ' dots.', cards: shuffle(cards), find: find, n: n, short: 'every ' + n, why: 'The cards with ' + n + ' dots look different. Each one has <b>' + n + '</b>.' }; };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* put n counters (ten frame, five boxes) */
  var put = function (n, say) { var it = G1M.add(0, n, say || 'Put ' + n + '.', 'Put one in each box until you have <b>' + n + '</b>.'); it.cells = 10; it.qsay = 'How many?'; it.cue = ''; return it; };   /* no '0 + n': adding is not taught yet (MISTAKES 6) */
  /* write how many (scattered counters to tap, then the keypad) */
  var cnt = function (n, say) { var o = []; for (var i = 0; i < n; i++) o.push([18 + (i % 3) * 32 + R(-6, 6), 25 + Math.floor(i / 3) * 45 + R(-6, 6)]);
    return { kind: 'scat', n: n, sz: 16, pos: o, say: say || 'How many? Tap the number.', short: 'write ' + n, why: 'There are <b>' + n + '</b>.' }; };
  var tn = function () { return R(1, 5); };
  var I = { n: function () { return pickN(R(2, 5)); }, c: function () { return pickC(R(2, 5)); }, f: function () { return findN(R(2, 5)); },
    p: function () { return put(R(2, 5)); }, w: function () { return cnt(R(2, 5)); } };
  /* K: 8 practice items in 3 levels */
  var LEVELS = [
    { name: 'Level 1: look and tap', n: 3, gen: function (k) { return [I.n, I.p, I.n][k](); } },
    { name: 'Level 2: find and count', n: 3, gen: function (k) { return [I.c, I.w, I.c][k](); } },
    { name: 'Level 3: every card', n: 2, gen: function (k) { return [I.f, I.n][k](); } }
  ];
  var checkSet = function () { return [I.n(), I.c(), I.w(), I.f(), I.n(), I.p()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s farm', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy says: <em>Look fast!</em> How many?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + CARD(3, 'die', 110) + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + PAIR(CARD(3, 'die'), '3') + '</div>');
    PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Look fast', run: function (sc) {
    var it = pickN(2, 'die'); it.pay = '2! You saw it fast.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'pad', n: 4, max: 1, say: 'Warm-up! Say 1, 2, 3. What comes next?', show: BG('1, 2, 3, ?'), short: 'after 3', why: '1, 2, 3, <b>4</b>.' }; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = cnt(3, 'Warm-up! Count them. How many?'); PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: see it fast', run: function (sc) {
    G4.worked(sc, 'Some numbers you <em>see</em> fast.', [PAIR(CARD(1, 'die', 120), '1'), PAIR(CARD(2, 'die', 120), '2'), PAIR(CARD(3, 'die', 120), '3')],
      ['One dot. 1.', 'Two dots. 2.', 'Three, corner to corner. 3.'], 'You know these shapes. You do not need to count.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 4 and 5', run: function (sc) {
    G4.worked(sc, 'Now <em>4</em> and <em>5</em>.', [PAIR(CARD(4, 'die', 120), '4'), PAIR(CARD(5, 'die', 120), '5'), PAIR(CARD(5, 'rows', 120), '5')],
      ['Four corners. 4.', 'Four corners and one in the middle. 5.', 'A new shape. Still 5.'], 'The shape can change. The number stays.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: two and two', run: function (sc) {
    G4.worked(sc, 'Look for <em>small groups</em>.', [PAIR(CARD(4, 'rows', 120), '2 and 2'), PAIR(CARD(4, 'rows', 120), '4'), PAIR(CARD(5, 'rows', 120), '3 and 2')],
      ['Two on top. Two below.', '2 and 2 is 4.', '3 and 2 is 5.'], 'See small groups. Put them together.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look for the shape you know.', false];
    var it = pickN(4, 'die'); it.pay = '4! Four corners.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Two on top, one below.', true];
    PV.ask(sc, { kind: 'who', say: 'How many dots? Who\'s right?', show: '<div style="text-align:center">' + CARD(3, 'rows', 130) + '</div>',
      opts: [{ name: 'Eli', say: 'It is 3.', pic: PIC.eli }, { name: 'Avi', say: 'It is 4.', pic: PIC.avi }, { name: 'Dovid', say: 'It is 2.', pic: PIC.dovid }], right: 0,
      why: 'Two on top and one below. 2 and 1 is <b>3</b>. Avi counted one dot two times. Dovid saw only the top.', pay: 'Eli saw 2 and 1!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put one in each box.', true]; PV.ask(sc, put(5), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look for small groups.', true];
    var it = pickC(4); it.opts = [4, 3, 5].map(function (v) { return CARD(v, 'rows'); }); it.pay = '2 and 2!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* Zeidy's five baskets: each a different job */
  var BIG = [function () { var it = put(3, 'Basket 1: put 3 corn.'); it.pay = '3 corn!'; return it; },
    function () { var it = pickC(5); it.say = 'Basket 2: tap the card with 5.'; it.pay = '5!'; return it; },
    function () { var it = cnt(4, 'Basket 3: how many corn?'); it.pay = '4 corn!'; return it; },
    function () { var it = findN(2); it.say = 'Basket 4: tap every card with 2.'; it.pay = 'Every 2!'; return it; },
    function () { var it = pickN(1, 'die'); it.say = 'Basket 5: how many?'; it.pay = 'Just 1!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Zeidy\'s baskets', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Fill Zeidy\'s five baskets.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Basket ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli says one more (a dot counted twice) or one less (a dot missed), at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var n = R(3, 5), up = R(0, 1) === 1, said = up ? n + 1 : n - 1;
    PV.ask(sc, { kind: 'pick', say: 'Eli says ' + said + '. What went wrong?', show: '<div style="text-align:center">' + CARD(n, 'rows', 130) + '</div>' + G4.oopsShow(PIC.eli, 'Eli', String(said)),
      opts: ['He counted a dot two times.', 'He missed a dot.', 'Nothing. It is right.'], right: up ? 0 : 1, n: up ? 'twice' : 'missed',
      why: 'There are ' + n + ' dots. Eli ' + (up ? 'counted one dot two times.' : 'missed one dot.'), pay: up ? 'One dot, two times!' : 'He missed one!' }, 'learn', function () {
      PV.ask(sc, pickN(n, 'rows'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(2, 4);
    G4.mixed(sc, [
      cnt(R(3, 5), 'How many? Count them.'),
      put(R(2, 4)),
      { kind: 'pad', n: a + 1, max: 1, say: 'What comes next?', show: BG(a + ', ?'), short: 'after ' + a, why: 'After ' + a + ' comes <b>' + (a + 1) + '</b>.' },
      I.c()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can see <em>1 to 5</em> fast!', pic: PIC.end, alt: PIC.endAlt, title: 'Zeidy\'s farm', home: 'Show 4 with your fingers. Then 5.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-look5', skill: 'I can see how many, 1 to 5.', builds: 'Saying 1, 2, 3, 4, 5', grower: { label: 'Corn', slots: 30 }, hear: true, screens: S }); });
})();
