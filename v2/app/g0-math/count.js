/* v2/app/g0-math/count.js: Level K Math, Lesson 13: count things in a line, a circle, or scattered, to 20 (MATH.NUM.L01.02 "Count the stars"; the Level K skill map in order).
   I can count things in any shape, each one once. Builds on Level K, Lesson 1 (numbers 11 to 20).
   Story: Zeidy's art room; paint drops on the table, beads in a ring. Touch each one as you count; the last number you say is how many.
   Kinds: scat (new: counters in a line, a circle or scattered; he taps each as he counts, then writes how many), pick, who.
   The mistake taught head-on: in a circle, stop where you started (do not count one twice). Big moment: five tables to count. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g1-art-studio-bg.webp', alt: 'A sunny art studio with big arched windows, an easel, paint jars, and shelves of jugs, bowls and wooden blocks',
    cover: '/pics/core-f-cast-zaidy.webp', coverAlt: 'Zeidy, a smiling grandfather with a white beard, black hat and apron',
    end: '/pics/g1-snack-p7.webp', endAlt: 'A crowd of laughing boys pet Hop and share plums and challah at the stand while Abba, Zeidy and Pita laugh along',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* positions in % of the box (4:3) */
  var LINE = function (n) { var p = [], rows = n > 10 ? 2 : 1, per = Math.ceil(n / rows); for (var i = 0; i < n; i++) { var r = Math.floor(i / per), c = i % per; p.push([8 + c * (84 / Math.max(per - 1, 1)), rows === 1 ? 50 : 32 + r * 36]); } return p; };
  var RING = function (n) { var p = []; for (var i = 0; i < n; i++) { var a = i / n * 2 * Math.PI - Math.PI / 2; p.push([50 + 36 * Math.cos(a), 50 + 38 * Math.sin(a)]); } return p; };
  var SCAT = function (n) { var cells = []; for (var i = 0; i < 24; i++) cells.push(i); cells.sort(function () { return Math.random() - .5; });
    return cells.slice(0, n).map(function (c) { return [9 + (c % 6) * 16.4 + R(-1, 1), 13 + Math.floor(c / 6) * 24.5 + R(-2, 2)]; }); };
  var SHAPE = { line: LINE, ring: RING, scat: SCAT };
  var count = function (shape, n, say) { n = n || (shape === 'ring' ? R(6, 12) : R(6, 20)); var per = n > 10 ? Math.ceil(n / 2) : n, sz = shape === 'line' ? Math.min(12, Math.floor(84 / Math.max(per - 1, 1) * 0.85)) : 12;   /* never touching */
    return { kind: 'scat', n: n, sz: sz, pos: SHAPE[shape](n), say: say || 'How many? Count them.', short: shape + ' ' + n,
    why: shape === 'ring' ? 'Start at one. Go around. Stop before the first one: <b>' + n + '</b>.' : 'Touch each one once. The last number you say: <b>' + n + '</b>.' }; };
  /* which shows n? three boxes of counters drawn small */
  var MINI = function (pos) { return '<div style="position:relative;width:150px;aspect-ratio:4/3;margin:0 auto">' + pos.map(function (p) { return '<i style="position:absolute;left:' + p[0] + '%;top:' + p[1] + '%;width:11%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:#d9452b"></i>'; }).join('') + '</div>'; };
  var which = function (n) { n = n || R(6, 12); var v = [n, n + 1, n - 1], opts = v.map(function (x) { return MINI(SCAT(x)); });
    return G4.shuf({ kind: 'pick', say: 'Which one has ' + n + '?', show: BG(String(n)), opts: opts, right: 0, n: String(n), short: 'which ' + n, why: 'Count each box. Only one has <b>' + n + '</b>.' }); };
  var I = { l: function () { return count('line'); }, r: function () { return count('ring'); }, s: function () { return count('scat'); }, w: function () { return which(); } };
  var LEVELS = [
    { name: 'Level 1: in a line', n: 3, gen: function (k) { return [I.l, I.l, I.r][k](); } },
    { name: 'Level 2: in a circle', n: 3, gen: function (k) { return [I.r, I.s, I.r][k](); } },
    { name: 'Level 3: all over', n: 3, gen: function (k) { return [I.s, I.w, I.s][k](); } }
  ];
  var checkSet = function () { return [I.s(), I.l(), I.w(), I.r(), I.s(), count('scat', 20)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s art room', run: function (sc) {
    PV.show(sc, STAGE.say('Paint drops <em>everywhere</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy spilled paint.</p><p>How many drops?</p><p>Touch each one once.</p></div></div>' + '<div class="hpoint"><span>The point</span>' + MINI(RING(8)) + BG('Each one once. Stop at the start.') + '</div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s art room', run: function (sc) {
    var it = count('scat', 7, 'How many paint drops?'); it.pay = '7 drops!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = G1M.count(14, 'Warm-up! How many?', '10 and 4 more make <b>14</b>.'); it.cells = 20; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! What comes right after 11?', show: BG('10, 11, ?'), short: 'after 11', why: 'After 11 comes <b>12</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a line', run: function (sc) {
    G4.worked(sc, 'Count a <em>line</em>.', [MINI(LINE(6)), MINI(LINE(6)) + BG('1, 2, 3, 4, 5, 6'), BG('6')],
      ['Start at one end.', 'Touch each one. Say a number.', 'The last number is how many: 6.'], 'The last number you say tells how many.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a circle', run: function (sc) {
    G4.worked(sc, 'Count a <em>circle</em>.', [MINI(RING(8)), MINI(RING(8)) + BG('1, 2 ... 8'), BG('<s style="color:#e0452b">9</s> 8')],
      ['Pick one to start. Remember it!', 'Go around: 1, 2 ... 8.', 'Stop at the start. Not 9!'], 'In a circle, stop where you started.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: all over', run: function (sc) {
    G4.worked(sc, 'Count when they are <em>all over</em>.', [MINI(SCAT(9)), MINI(SCAT(9)) + BG('Tap each one'), BG('9')],
      ['They are all over.', 'Tap each one as you count. It turns gray.', 'No skipping, no twice: 9.'], 'Mark each one as you count it.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at one end.', false]; PV.ask(sc, count('line', 9), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Stop where you started.', true];
    PV.ask(sc, { kind: 'who', say: 'How many beads in the ring? Who\'s right?', show: MINI(RING(10)),
      opts: [{ name: 'Eli', say: 'There are 11.', pic: PIC.eli }, { name: 'Avi', say: 'There are 10.', pic: PIC.avi }, { name: 'Dovid', say: 'There are 9.', pic: PIC.dovid }], right: 1,
      why: 'Go around once and stop at the start: <b>10</b>. Eli counted the first bead two times. Dovid missed the last bead.', pay: 'Avi stopped at the start!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Pick a start. Go around once.', true]; PV.ask(sc, count('ring', 11), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap each one. It turns gray.', true]; PV.ask(sc, count('scat', 13), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five tables to count */
  var ORD = [['line', 12, 'paint jars'], ['ring', 9, 'beads'], ['scat', 15, 'paint drops'], ['line', 18, 'brushes'], ['scat', 20, 'blocks']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Zeidy\'s tables', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Count five tables for Zeidy.'); window.__big = { ask: true }; STAGE.item();
    var it = count(o[0], o[1], 'Table ' + (oi + 1) + ': how many ' + o[2] + '?'); it.pay = o[1] + ' ' + o[2] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Table ' + (oi + 1), slip: o[1] + ' ' + o[2] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Eli counted the ring. What went wrong?', show: MINI(RING(7)) + G4.oopsShow(PIC.eli, 'Eli', '8'),
      opts: ['He counted the first one two times.', 'Nothing. It is right.', 'He skipped one.'], right: 0, n: 'twice',
      why: 'There are 7. Stop at the start: <b>7</b>.', pay: 'Stop at the start!' }, 'learn', function () {
      PV.ask(sc, count('ring', 7, 'Fix it. How many?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(1, 9), s = R(2, 8) * 10, t = R(5, 9), u = R(1, t - 1);
    G4.mixed(sc, [
      { kind: 'pad', n: 10 - a, max: 2, say: 'What makes 10?', show: G1M.frames(a) + BG(a + ' and ? make 10'), short: 'friend ' + a, why: a + ' and <b>' + (10 - a) + '</b> make 10.' },
      { kind: 'pad', n: s + 10, max: 3, say: 'Count by tens. What comes next?', show: BG(s + ', ?'), short: 'tens after ' + s, why: 'By tens: ' + s + ', <b>' + (s + 10) + '</b>.' },
      G1M.take(t, u, 'Take away ' + u + '. How many are left?'),
      I.s()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count each one <em>once</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Zeidy\'s art room', home: 'Put spoons in a circle. Count them.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g0-count', skill: 'I can count things in any shape.', builds: 'Level K, Lesson 1: numbers 11 to 20', grower: { label: 'Drops', slots: 40 }, hear: true, screens: S }); });
})();
