/* v2/app/g0-math/where.js: Level K Math, Lesson 12: where is it? above, below, beside, between (MATH.GEO.L01.02 "Where is it?"; the Level K skill map in order).
   I can say where something is. Builds on Level K, Lesson 2 (after and before: the order of things in a row).
   Story: Hop hides on the shelf. A grid of shelf boxes; the red counter is the jam jar, the blue one is Hop. Words: above, below, beside, between.
   Kinds: pick (where is blue? 3 words), pad (how many boxes above?), who. The mistake taught head-on: beside is on the same shelf, left or right; above is up, on the shelf over it.
   Big moment: five times Hop hides. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd;
  var PIC = { scene: '/pics/g1-tooth-p2.webp', alt: 'Shmuli, smiling with his eyes shut, bites a slice of toast with jam while Eli watches with his chin on his hands and Hop hides',
    cover: '/pics/g1-cast-hop.webp', coverAlt: 'Hop, a small round white bunny with one floppy brown ear',
    end: '/pics/g1-tooth-p6.webp', endAlt: 'Eli lifts the lid of the jam jar and peers in while Shmuli gently checks Hop, who lies on a cloth on the table',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var WORDS = ['above', 'below', 'beside', 'between'];
  /* a 3 x 3 shelf: cells {i: 'r'|'b'}; i = row * 3 + col */
  var GRID = function (cells) { var h = '';
    for (var i = 0; i < 9; i++) { var c = cells[i]; h += '<span style="aspect-ratio:1;display:grid;place-items:center;background:#fff;border:3px solid #8a6a3a;border-radius:8px">' + (c ? '<i style="display:block;width:62%;height:62%;border-radius:50%;background:' + (c === 'r' ? '#d9452b' : '#2e6fb5') + '"></i>' : '') + '</span>'; }
    return '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:210px;margin:6px auto;background:#c9a46a;padding:8px;border-radius:12px">' + h + '</div>'; };
  /* place blue by word: the red one is in the middle (between: two red on one shelf, blue in the middle) */
  var place = function (w) { var c = {};
    if (w === 'between') { var row = R(0, 2) * 3; c[row] = 'r'; c[row + 2] = 'r'; c[row + 1] = 'b'; return c; }   /* same shelf only: in a column, above and below would be right too */
    c[4] = 'r'; c[w === 'above' ? 1 : w === 'below' ? 7 : (R(0, 1) ? 3 : 5)] = 'b'; return c; };
  var why = { above: 'Blue is on the shelf <b>above</b> red: up.', below: 'Blue is on the shelf <b>below</b> red: down.', beside: 'Blue is on the same shelf, next to red: <b>beside</b>.', between: 'Blue has red on both sides: <b>between</b>.' };
  var where = function (w) { w = w || WORDS[R(0, 3)]; var others = (w === 'between' ? ['above', 'below'] : WORDS.filter(function (x) { return x !== w; }).sort(function () { return Math.random() - .5; })), opts = [w, others[0], others[1]];   /* blue between two reds on a shelf is also beside them: never offer beside then */
    /* each word with its arrow, so a Kindergarten boy who cannot read the word yet still knows the choice (K-C review note) */
    var ARW = { above: '↑ above ↑', below: '↓ below ↓', beside: '↔ beside', between: '→between←' };   /* even lengths, so the long word between is not a give-away (MISTAKES 7c) */
    return G4.shuf({ kind: 'pick', say: w === 'between' ? 'Where is blue?' : 'Where is blue? Look at red.', show: GRID(place(w)), opts: opts.map(function (x) { return '<span style="font-size:1.15em">' + ARW[x] + '</span>'; }), right: 0, n: w, short: 'where ' + w, why: why[w] }); };
  /* the other way: which shelf picture shows blue above / below / beside red? */
  var show = function (w) { w = w || WORDS[R(0, 2)]; var ws = [w].concat(WORDS.slice(0, 3).filter(function (x) { return x !== w; })), opts = ws.map(function (x) { return '<div style="zoom:.7">' + GRID(place(x)) + '</div>'; });
    return { kind: 'pick', keep: true, say: 'Tap the shelf where blue is ' + w + ' red.', opts: opts, right: 0, n: w, short: 'show ' + w, why: why[w] }; };
  var shuf3 = function (it) { var p = [0, 1, 2].sort(function () { return Math.random() - .5; }); it.opts = p.map(function (i) { return it.opts[i]; }); it.right = p.indexOf(0); return it; };
  var I = { w: function () { return where(); }, a: function () { return where('above'); }, b: function () { return where('below'); }, s: function () { return shuf3(show()); }, bt: function () { return where('between'); } };
  var LEVELS = [
    { name: 'Level 1: above and below', n: 3, gen: function (k) { return [I.a, I.b, I.s][k](); } },
    { name: 'Level 2: beside and between', n: 3, gen: function (k) { return [function () { return where('beside'); }, I.bt, I.s][k](); } },
    { name: 'Level 3: all the words', n: 3, gen: function (k) { return [I.w, I.s, I.w][k](); } }
  ];
  var checkSet = function () { return [I.a(), I.s(), where('beside'), I.bt(), I.s(), I.b()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Hop hides', run: function (sc) {
    PV.show(sc, STAGE.say('Where is <em>Hop</em> hiding?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Red is the jam jar.</p><p>Blue is Hop.</p><p>Where is Hop?</p></div></div>' + '<div class="hpoint"><span>The point</span>' + GRID(place('above')) + G1M.big('Blue is above red.') + '</div>');
    PV.next('Let\'s find Hop');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Hop hides', run: function (sc) {
    var it = where('below'); it.pay = 'Below! Hop is down there.'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! What number is between 6 and 8?', show: G1M.big('6, ?, 8'), short: 'between 6 8', why: '6, <b>7</b>, 8.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G1M.count(9, 'Warm-up! How many?', 'Count them: <b>9</b>.'), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: above and below', run: function (sc) {
    G4.worked(sc, '<em>Above</em> and <em>below</em>.', [GRID({ 4: 'r' }), GRID(place('above')), GRID(place('below'))],
      ['Red is the jam jar.', 'One shelf up: above.', 'One shelf down: below.'], 'Above is up. Below is down.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: beside', run: function (sc) {
    G4.worked(sc, '<em>Beside</em> means next to.', [GRID({ 4: 'r', 3: 'b' }), GRID({ 4: 'r', 5: 'b' }), GRID({ 4: 'r', 1: 'b' })],
      ['Same shelf, next to it: beside.', 'This side too: beside.', 'Up a shelf is not beside. It is above.'], 'Beside: the same shelf, right next to it.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: between', run: function (sc) {
    G4.worked(sc, '<em>Between</em>: in the middle.', [GRID({ 3: 'r', 5: 'r' }), GRID({ 3: 'r', 5: 'r', 4: 'b' }), GRID({ 6: 'r', 8: 'r', 7: 'b' })],
      ['Two jam jars.', 'Hop in the middle: between.', 'Any shelf: between.'], 'Between: something on both sides.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is blue up or down?', false]; PV.ask(sc, where('above'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Is it the same shelf?', true];
    PV.ask(sc, { kind: 'who', say: 'Where is blue? Who\'s right?', show: GRID({ 4: 'r', 5: 'b' }),
      opts: [{ name: 'Eli', say: 'Above red.', pic: PIC.eli }, { name: 'Avi', say: 'Under red.', pic: PIC.avi }, { name: 'Dovid', say: 'Beside red.', pic: PIC.dovid }], right: 2,
      why: 'Same shelf, next to red: <b>beside</b>. Above would be one shelf up. Under would be one shelf down.', pay: 'Dovid looked at the shelf!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Red on both sides?', true]; PV.ask(sc, where('between'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Below is down.', true]; PV.ask(sc, shuf3(show('below')), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five times Hop hides */
  var ORD = ['above', 'beside', 'below', 'between', 'beside'], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Where is Hop?', run: function bigRun(sc) {
    var w = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Hop hides five times.'); window.__big = { ask: true }; STAGE.item();
    var it = where(w); it.say = 'Time ' + (oi + 1) + ': where is Hop?'; it.pay = 'Found him: ' + w + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Time ' + (oi + 1), slip: w }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli said: blue is beside red. What went wrong?', show: GRID({ 4: 'r', 7: 'b' }) + G4.oopsShow(PIC.eli, 'Eli', 'Beside!'),
      opts: ['Blue is one shelf down: below.', 'Nothing. It is right.', 'Blue is above.'], right: 0, n: 'below',
      why: 'Beside is the same shelf. Blue is one shelf down: <b>below</b>.', pay: 'Below!' }, 'learn', function () {
      PV.ask(sc, where('below'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(11, 19), a = R(1, 9), s = R(2, 8) * 10;
    G4.mixed(sc, [
      (function () { var it = G1M.count(n, 'How many?', '10 and ' + (n - 10) + ' more make <b>' + n + '</b>.'); it.cells = 20; return it; })(),
      { kind: 'pad', n: 10 - a, max: 2, say: 'What makes 10?', show: G1M.frames(a) + G1M.big(a + ' and ? make 10'), short: 'friend ' + a, why: a + ' and <b>' + (10 - a) + '</b> make 10.' },
      { kind: 'pad', n: s + 10, max: 3, say: 'Count by tens. What comes next?', show: G1M.big(s + ', ?'), short: 'tens after ' + s, why: 'By tens: ' + s + ', <b>' + (s + 10) + '</b>.' },
      where(['below', 'beside', 'between'][R(0, 2)])   /* today's skill in the mixed review (MISTAKES 7); never 'above', which the check opens with (MISTAKES 3f) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can say <em>where</em> it is!', pic: PIC.end, alt: PIC.endAlt, title: 'Hop hides', home: 'Put a spoon above a cup. Then beside it.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-where', skill: 'I can say where something is.', builds: 'Level K, Lesson 2: after and before', grower: { label: 'Finds', slots: 40 }, hear: true, screens: S }); });
})();
