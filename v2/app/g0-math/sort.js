/* v2/app/g0-math/sort.js: Level K Math, rung K-M22 (docs/v2-all/K1-MOVE.md): sort, then count each group
   (MATH.STAT.L01.01 "Sort and Count"; K.MD.3; game half K Shapes Clean-up boxes).
   I can sort things and count each group. Builds on: K-M3, count things to 10 (g0-math/count10).
   Story: clean-up time. Blocks go in boxes by one rule (color or shape); then count each box and say which has the most.
   Kinds: sort (tap a block, then its box), pad (how many in the red box?), pick (which box has the most / the rule), who.
   The mistake taught head-on: one rule at a time; a red circle goes with red when we sort by color.
   Big moment: clean up the whole room in five jobs. Every line he must follow is spoken (a K boy cannot read yet). */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/core-math-ops0405-today.webp', alt: 'Boys watch a friend build a tower of colored blocks in matching groups',
    cover: '/pics/g2-clue-tidy-room.webp', coverAlt: 'A bedroom split in two: tidy on one side with toys in a box, messy on the other',
    end: '/pics/core-w13-groups-today.webp', endAlt: 'A boy sorts cards into two piles while a friend watches',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var COL = { red: '#e03a33', blue: '#1f6feb', yellow: '#ffc814' }, CN = ['red', 'blue', 'yellow'], SH = ['circle', 'square', 'triangle'];
  /* one block: a colored shape (no words) */
  var BLK = function (c, s, z) { z = z || 44; var f = COL[c], st = 'stroke="rgba(0,0,0,.35)" stroke-width="3"';
    var g = s === 'circle' ? '<circle cx="24" cy="24" r="19" fill="' + f + '" ' + st + '/>' : s === 'square' ? '<rect x="6" y="6" width="36" height="36" rx="3" fill="' + f + '" ' + st + '/>' : '<path d="M24 5 L44 42 L4 42Z" fill="' + f + '" ' + st + ' stroke-linejoin="round"/>';
    return '<svg viewBox="0 0 48 48" width="' + z + '" height="' + z + '" style="vertical-align:middle">' + g + '</svg>'; };
  /* a box label: by color, a color swatch and its word; by shape, a gray outline of the shape and its word */
  var BOXC = function (c) { return '<span style="display:inline-block;width:26px;height:26px;border-radius:6px;vertical-align:middle;margin-right:6px;background:' + COL[c] + '"></span>' + c; };
  var BOXS = function (s) { var g = s === 'circle' ? '<circle cx="24" cy="24" r="18" fill="none" stroke="#555" stroke-width="4"/>' : s === 'square' ? '<rect x="7" y="7" width="34" height="34" fill="none" stroke="#555" stroke-width="4"/>' : '<path d="M24 6 L43 41 L5 41Z" fill="none" stroke="#555" stroke-width="4" stroke-linejoin="round"/>';
    return '<svg viewBox="0 0 48 48" width="28" height="28" style="vertical-align:middle;margin-right:6px">' + g + '</svg>' + s + 's'; };
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  /* n blocks, each a different (color, shape) where possible; every color (or shape) of the k boxes used at least once */
  var deal = function (n, k) { var all = []; CN.slice(0, 3).forEach(function (c) { SH.forEach(function (s) { all.push([c, s]); }); }); var out = [], i;
    for (i = 0; i < k; i++) { var c = CN[i], s = SH[i]; out.push([c, s]); }
    shuf(all).forEach(function (b) { if (out.length < n && CN.slice(0, k).indexOf(b[0]) >= 0 && SH.slice(0, k).indexOf(b[1]) >= 0 && !out.some(function (o) { return o[0] === b[0] && o[1] === b[1]; })) out.push(b); });
    while (out.length < n) out.push([CN[R(0, k - 1)], SH[R(0, k - 1)]]);
    return shuf(out); };
  /* sort the blocks into boxes by color or by shape; each card's HTML carries its index so every card differs */
  var sortIt = function (by, n, k) { by = by || (R(0, 1) ? 'color' : 'shape'); k = k || R(2, 3); n = n || (k === 2 ? 5 : 6); var bl = deal(n, k), key = by === 'color' ? 0 : 1, names = by === 'color' ? CN.slice(0, k) : SH.slice(0, k);
    var counts = names.map(function (nm) { return bl.filter(function (b) { return b[key] === nm; }).length; });
    return { kind: 'sort', say: 'Sort by ' + by + '. Tap a block, then its box.', bins: names.map(by === 'color' ? BOXC : BOXS),
      cards: bl.map(function (b, i) { return ['<span data-b="' + i + '">' + BLK(b[0], b[1]) + '</span>', names.indexOf(b[key])]; }), n: counts.join(' and '), short: 'sort by ' + by,
      why: 'Look at the ' + by + ' only. ' + names.map(function (nm, j) { return counts[j] + ' ' + nm + (by === 'shape' ? 's' : ''); }).join(', ') + '.' }; };
  /* a sorted pair of boxes: count one */
  var boxes = function (c) { var h = '<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">';
    c.forEach(function (n, j) { var s = ''; for (var i = 0; i < n; i++) s += BLK(CN[j], SH[(i + j) % 3], 34);
      h += '<div style="background:#f6e6c8;border:3px solid ' + COL[CN[j]] + ';border-radius:12px;padding:8px;max-width:170px;min-height:52px">' + s + '</div>'; });
    return h + '</div>'; };
  var three = function () { var o = []; while (o.length < 3) { var v = R(1, 7); if (o.indexOf(v) < 0) o.push(v); } return o; };
  var howMany = function () { var c = three(), j = R(0, 2);
    return { kind: 'pad', n: c[j], max: 1, say: 'How many blocks are in the ' + CN[j] + ' box?', show: boxes(c), short: CN[j] + ' box ' + c[j], why: 'Count the ' + CN[j] + ' box: <b>' + c[j] + '</b>.' }; };
  var most = function (fewest) { var c = three(), v = fewest ? Math.min.apply(null, c) : Math.max.apply(null, c), j = c.indexOf(v), o = [j].concat([0, 1, 2].filter(function (x) { return x !== j; }));
    return { kind: 'pick', say: 'Which box has the ' + (fewest ? 'fewest' : 'most') + '?', show: boxes(c), opts: o.map(function (x) { return BOXC(CN[x]) + ' box'; }), right: 0, n: CN[j], short: (fewest ? 'fewest' : 'most') + ' ' + c.join(','),
      why: 'Count each box: ' + c.join(', ') + '. The ' + CN[j] + ' box has ' + v + '.' }; };
  var I = { c: function () { return sortIt('color'); }, s: function () { return sortIt('shape'); }, h: function () { return howMany(); }, m: function () { return most(false); }, f: function () { return most(true); } };
  var LEVELS = [
    { name: 'Level 1', n: 3, gen: function (k) { return [function () { return sortIt('color', 4, 2); }, I.h, I.m][k](); } },
    { name: 'Level 2', n: 3, gen: function (k) { return [I.s, I.f, I.h][k](); } },
    { name: 'Level 3', n: 2, gen: function (k) { return [I.c, I.m][k](); } }
  ];
  var checkSet = function () { return [I.h(), I.c(), I.m(), I.s(), I.f(), I.h()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Clean-up time', run: function (sc) {
    PV.show(sc, STAGE.say('Clean-up time! Put each block in its <em>box</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>' + BLK('red', 'circle') + BLK('blue', 'square') + BLK('red', 'triangle') + BLK('blue', 'circle') + '</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('Sort, then count.') + '</div>');
    PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'First sort', run: function (sc) {
    var it = sortIt('color', 4, 2); it.pay = 'All sorted!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  /* review of K-M3 and K-M7 */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(R(4, 8), 'Warm-up! How many? Write it.'), 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var v = shuf([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort(function (x, y) { return y - x; });
    PV.ask(sc, { kind: 'compare', say: 'Warm-up! Which number is the biggest?', opts: v, right: 0, n: String(v[0]), short: 'most of ' + v.join(', '), why: 'Count up: ' + v[2] + ', ' + v[1] + ', then <b>' + v[0] + '</b>. ' + v[0] + ' is the most.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: one rule', run: function (sc) {
    G4.worked(sc, 'Sort by <em>one rule</em>.', [BLK('red', 'circle') + BLK('blue', 'circle') + BLK('red', 'square'), BOXC('red') + ': ' + BLK('red', 'circle') + BLK('red', 'square'), BOXC('blue') + ': ' + BLK('blue', 'circle')],
      ['Sort by color.', 'Red ones go in red.', 'Blue ones go in blue.'], 'Look at the color only.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: count each box', run: function (sc) {
    G4.worked(sc, 'Then <em>count</em> each box.', [boxes([3, 1]), BG('Red: 3. Blue: 1.'), BG('Red has the most.')],
      ['Count the red box.', 'Count the blue box.', '3 is more than 1.'], 'Sort, count, then tell which has the most.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: by shape', run: function (sc) {
    G4.worked(sc, 'Now sort by <em>shape</em>.', [BLK('red', 'circle') + BLK('yellow', 'circle'), BOXS('circle') + ': ' + BLK('red', 'circle') + BLK('yellow', 'circle'), BG('2 circles')],
      ['A red circle. A yellow circle.', 'Both are circles.', 'Same box. Color does not matter now.'], 'A new rule: look at the shape only.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look at the color only.', false];
    var it = sortIt('color', 5, 2); it.pay = 'Sorted!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Sort by shape.', true];
    PV.ask(sc, { kind: 'who', say: 'We sort by shape. Where does this go? Who\'s right?', show: '<div style="text-align:center">' + BLK('red', 'circle', 70) + '</div>',
      opts: [{ name: 'Eli', say: 'With the red ones.', pic: PIC.eli }, { name: 'Avi', say: 'With the squares.', pic: PIC.avi }, { name: 'Dovid', say: 'With the circles.', pic: PIC.dovid }], right: 2,
      why: 'The rule is shape. It is a circle, so it goes with the circles.', pay: 'Dovid used the rule!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count one box.', true]; PV.ask(sc, howMany(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each box.', true]; PV.ask(sc, most(false), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BIG = [function () { var it = sortIt('color', 6, 3); it.say = 'Job 1: sort by color.'; it.pay = 'Sorted!'; return it; },
    function () { var it = howMany(); it.say = 'Job 2: count the ' + it.short.split(' ')[0] + ' box.'; it.pay = 'Counted!'; return it; },
    function () { var it = sortIt('shape', 5, 2); it.say = 'Job 3: sort by shape.'; it.pay = 'Sorted!'; return it; },
    function () { var it = most(false); it.say = 'Job 4: which box has the most?'; it.pay = 'The most!'; return it; },
    function () { var it = most(true); it.say = 'Job 5: which box has the fewest?'; it.pay = 'All clean!'; return it; }], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Clean the room', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Clean the room in five jobs.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Job ' + (bi + 1), slip: String(it.n) }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  /* What went wrong? Eli mixes the rules, or skips a block when he counts, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var mix = R(0, 1) === 1;
    var show = mix ? '<div style="text-align:center">' + BOXC('red') + ': ' + BLK('red', 'circle') + BLK('red', 'square') + BLK('blue', 'circle') + '</div>' : boxes([4, 2]);
    PV.ask(sc, { kind: 'pick', say: mix ? 'Eli sorted by color. What went wrong?' : 'Eli says the red box has 3. What went wrong?', show: show + G4.oopsShow(PIC.eli, 'Eli', mix ? 'All done!' : '3!'),
      opts: ['A blue block is in the red box.', 'He missed a block when he counted.', 'Nothing. It is right.'], right: mix ? 0 : 1, n: mix ? 'blue in red' : 'missed one',
      why: mix ? 'Sort by color: the blue circle goes in the blue box.' : 'Touch each block once: the red box has <b>4</b>.', pay: mix ? 'One rule!' : 'Count every one!' }, 'learn', function () {
      PV.ask(sc, howMany(), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(2, 4);
    G4.mixed(sc, [
      (function () { var it = G1M.add(a, 5 - a, '5 in all. ' + a + ' are in. Put the rest.'); it.n = 5 - a; it.cue = ''; it.qsay = 'How many more make 5?'; it.miss = false; it.short = 'rest 5 ' + a; return it; })(),
      { kind: 'pad', n: a + 4, max: 2, say: 'What comes just after ' + (a + 3) + '?', show: BG((a + 3) + ', ?'), short: 'after ' + (a + 3), why: 'Count on one: <b>' + (a + 4) + '</b>.' },
      { kind: 'compare', say: 'Tap the number eight.', opts: [8].concat(shuf([1, 2, 3, 4, 5, 6, 7, 9, 10]).slice(0, 2)), right: 0, n: '8', short: 'tap 8', why: 'Eight looks like this: <b>8</b>.' },
      I.s()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>sort</em> and count each group!', pic: PIC.end, alt: PIC.endAlt, title: 'Clean-up time', home: 'Sort the spoons and forks. Count each pile.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-sort', skill: 'I can sort things and count each group.', builds: 'Level K, count things to 10', grower: { label: 'Blocks', slots: 30 }, hear: true, screens: S }); });
})();
