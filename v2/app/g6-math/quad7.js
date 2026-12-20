/* v2/app/g6-math/quad7.js: Level 6 Math, inequalities on a number line and points in all four quadrants (MATH.NUM.L07.05 on the map; 6.EE.B.8, 6.NS.C.6, 6.NS.C.8).
   I can graph an inequality on a number line and name points in all four quadrants. Builds on g6-math int7a (negative numbers) and g5-math cgrid6 (the grid).
   Story: Zeidy's attic map of the old harbor, drawn on a grid with the shul at (0, 0).
   Model (traditional): x > 3 is every number past 3: an open dot (3 is not in) and an arrow to the right; ≥ fills the dot. On the
   grid the first number goes across (minus: left), the second up or down (minus: down); the four quadrants I, II, III, IV go round
   from the top right. Two points on one line: count across 0 (add the two distances) or not (take away).
   Kinds: pick (which inequality a line shows, which graph shows an inequality, a solution, words to an inequality, name the point,
   the quadrant), pad (distance on a line), who.
   Two-right test (PROMPT-V6 section 4): each of x > a, x ≥ a, x < a, x ≤ a draws a different picture, so one choice fits; a point
   is never on an axis and never has x = y or x = −y, so (x, y), (y, x) and the sign slip are three different points; a solution
   pick has exactly one number that makes it true (checked by docs/v2-all/program/l6-checks/chkl6d.js from the drawing).
   Mistake met head-on: (−2, 3) put at (3, −2), the numbers swapped. Big moment: five places on Zeidy's map.
   Who's right? turn: Avrumi (vol7 Binyamin, prob7 Yehuda). Oops: Binyamin. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  var P = function (x, y) { return '(' + sg(x) + ', ' + sg(y) + ')'; };
  var OPS = ['>', '≥', '<', '≤'];
  var txt = function (x, y, s, sz) { return '<text x="' + x + '" y="' + y + '" font-size="' + (sz || 13) + '" font-weight="700" text-anchor="middle" fill="#3a2510">' + s + '</text>'; };
  /* a number line from lo to lo + 10, with x op a drawn: a dot at a (filled for ≥ ≤) and a thick ray to one end */
  var nline = function (op, a, tag, lo) { lo = lo === undefined ? a - 5 + R(-2, 2) : lo; var W = 300, X0 = 20, u = (W - 2 * X0) / 10, X = function (v) { return X0 + (v - lo) * u; }, Y = 40, h = '';
    for (var v = lo; v <= lo + 10; v++) h += '<line x1="' + X(v) + '" y1="' + (Y - 6) + '" x2="' + X(v) + '" y2="' + (Y + 6) + '" stroke="#7a4a12" stroke-width="2"/>' + txt(X(v), Y + 24, sg(v));
    var right = op === '>' || op === '≥', fill = op === '≥' || op === '≤';
    h += '<line x1="' + X(a) + '" y1="' + Y + '" x2="' + (right ? W - 4 : 4) + '" y2="' + Y + '" stroke="#2f6fc0" stroke-width="6"/>' +
      '<polygon points="' + (right ? (W - 2) + ',' + Y + ' ' + (W - 14) + ',' + (Y - 8) + ' ' + (W - 14) + ',' + (Y + 8) : '2,' + Y + ' 14,' + (Y - 8) + ' 14,' + (Y + 8)) + '" fill="#2f6fc0"/>' +
      '<circle cx="' + X(a) + '" cy="' + Y + '" r="7" fill="' + (fill ? '#2f6fc0' : '#fff') + '" stroke="#2f6fc0" stroke-width="3"/>';
    return '<div style="text-align:center">' + (tag ? '<b style="font-size:18px">' + tag + '</b>' : '') + '<svg width="300" height="72" viewBox="0 0 300 72" role="img" aria-label="a number line" data-nl="' + lo + '">' +
      '<line x1="4" y1="' + Y + '" x2="' + (W - 4) + '" y2="' + Y + '" stroke="#7a4a12" stroke-width="2"/>' + h + '</svg></div>'; };
  /* the four-quadrant grid −5..5 with points [x, y, label] */
  var grid = function (pts, quads) { var u = 24, O = 135, X = function (v) { return O + v * u; }, Y = function (v) { return O - v * u; }, h = '';
    for (var v = -5; v <= 5; v++) { h += '<line x1="' + X(v) + '" y1="' + Y(-5) + '" x2="' + X(v) + '" y2="' + Y(5) + '" stroke="#e3cf9e" stroke-width="1"/><line x1="' + X(-5) + '" y1="' + Y(v) + '" x2="' + X(5) + '" y2="' + Y(v) + '" stroke="#e3cf9e" stroke-width="1"/>';
      if (v) h += txt(X(v), O + 15, sg(v), 11) + txt(O - 10, Y(v) + 4, sg(v), 11); }
    h += '<line x1="' + X(-5) + '" y1="' + O + '" x2="' + X(5) + '" y2="' + O + '" stroke="#3a2510" stroke-width="2.5"/><line x1="' + O + '" y1="' + Y(-5) + '" x2="' + O + '" y2="' + Y(5) + '" stroke="#3a2510" stroke-width="2.5"/>' + txt(O - 8, O + 15, '0', 11);
    if (quads) h += txt(X(3), Y(3), 'I', 22) + txt(X(-3), Y(3), 'II', 22) + txt(X(-3), Y(-3), 'III', 22) + txt(X(3), Y(-3), 'IV', 22);
    (pts || []).forEach(function (p) { h += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="7" fill="#d9473b" stroke="#fff" stroke-width="2" data-pt="1"/>' + (p[2] ? '<text x="' + (X(p[0]) + 10) + '" y="' + (Y(p[1]) - 8) + '" font-size="16" font-weight="800" fill="#d9473b">' + p[2] + '</text>' : ''); });
    return '<div style="text-align:center"><svg width="270" height="270" viewBox="0 0 270 270" style="max-width:74vw;height:auto" role="img" aria-label="a grid from minus 5 to 5">' + h + '</svg></div>'; };
  /* a point off both axes with |x| ≠ |y| */
  var pt = function (q) { var x, y; do { x = R(1, 5); y = R(1, 5); } while (x === y); q = q === undefined ? R(0, 3) : q; return [q === 0 || q === 3 ? x : -x, q < 2 ? y : -y]; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var WORDS = [['more than', '>'], ['at least', '≥'], ['less than', '<'], ['at most', '≤']];
  var STORY = [['A boy must be ', ' 12 years old to row the boat.', 12], ['The boat holds ', ' 8 boys.', 8], ['The water is ', ' 3 feet deep here.', 3], ['The trip takes ', ' 2 hours.', 2]];
  var I = {
    /* which inequality does the line show? */
    read: function () { var k = kb(4, 'rd'), a = R(-6, 9), ch = [k, k ^ 1, PV.pick([k ^ 2, k ^ 3])];
      return G4.shuf({ kind: 'pick', say: 'Which one does the line show?', show: nline(OPS[k], a), opts: ch.map(function (j) { return 'x ' + OPS[j] + ' ' + sg(a); }), right: 0, n: 'x ' + OPS[k] + ' ' + sg(a), short: 'read x ' + OPS[k] + ' ' + a,
        why: (k % 2 ? 'A filled dot: ' + sg(a) + ' is in. ' : 'An open dot: ' + sg(a) + ' is not in. ') + (k < 2 ? 'The arrow goes right, bigger: ' : 'The arrow goes left, smaller: ') + '<b>x ' + OPS[k] + ' ' + sg(a) + '</b>.' }); },
    /* which graph shows it? three graphs A, B, C */
    graph: function () { var k = kb(4, 'gr'), a = R(-6, 9), lo = a - 5 + R(-2, 2), ch = [k, k ^ 1, k ^ 2].sort(function () { return Math.random() - .5; }), L = ['A', 'B', 'C'];
      return { kind: 'pick', keep: true, say: 'Which graph shows x ' + OPS[k] + ' ' + sg(a) + '?', show: ch.map(function (j, i) { return nline(OPS[j], a, 'Graph ' + L[i], lo); }).join(''), opts: L.map(function (l) { return 'Graph ' + l; }), right: ch.indexOf(k), n: 'Graph ' + L[ch.indexOf(k)], short: 'graph x ' + OPS[k] + ' ' + a,
        why: (k % 2 ? 'A filled dot' : 'An open dot') + ' at ' + sg(a) + ', the arrow to the ' + (k < 2 ? 'right' : 'left') + ': <b>Graph ' + L[ch.indexOf(k)] + '</b>.' }; },
    /* which number makes it true? */
    sol: function () { var k = kb(4, 'sl'), a = R(-5, 8), big = k < 2, inc = k % 2 === 1, d = R(2, 4), yes, no;
      if (inc && R(0, 1)) { yes = a; no = big ? [a - 1, a - d - 1] : [a + 1, a + d + 1]; } else { yes = big ? a + d : a - d; no = inc ? (big ? [a - 1, a - d] : [a + 1, a + d]) : [a, big ? a - d : a + d]; }
      return G4.shuf({ kind: 'pick', say: 'Which number makes it true?', show: B('x ' + OPS[k] + ' ' + sg(a)), opts: [sg(yes)].concat(no.map(sg)), right: 0, n: sg(yes), short: 'x ' + OPS[k] + ' ' + a + ': ' + yes,
        why: sg(yes) + ' ' + (yes === a ? '= ' + sg(a) + ', and ' + OPS[k] + ' lets it in' : (yes > a ? '> ' : '< ') + sg(a)) + '. <b>' + sg(yes) + '</b> makes it true.' }); },
    /* words to an inequality */
    words: function () { var k = kb(4, 'wd'), s = PV.pick(STORY), ch = [k, k ^ 1, PV.pick([k ^ 2, k ^ 3])];
      return G4.shuf({ kind: 'pick', say: 'Which one says it? x is the number.', show: tell(s[0] + WORDS[k][0] + s[1]), opts: ch.map(function (j) { return 'x ' + OPS[j] + ' ' + s[2]; }), right: 0, n: 'x ' + OPS[k] + ' ' + s[2], short: WORDS[k][0] + ' ' + s[2],
        why: '"' + WORDS[k][0] + '" is <b>' + OPS[k] + '</b>' + (k % 2 ? ': ' + s[2] + ' itself is allowed.' : ': ' + s[2] + ' itself is not.') }); },
    /* name the point on the grid */
    name: function () { var p = pt(), sw = [p[1], p[0]], sn = PV.pick([[-p[0], p[1]], [p[0], -p[1]]]);
      return G4.shuf({ kind: 'pick', say: 'Where is the dot?', show: grid([p]), opts: [P(p[0], p[1]), P(sw[0], sw[1]), P(sn[0], sn[1])], right: 0, n: P(p[0], p[1]), short: 'name ' + P(p[0], p[1]),
        why: 'Across first: ' + sg(p[0]) + (p[0] < 0 ? ' (left)' : ' (right)') + '. Then ' + (p[1] < 0 ? 'down' : 'up') + ': ' + sg(p[1]) + '. <b>' + P(p[0], p[1]) + '</b>.' }); },
    /* which quadrant? */
    quad: function () { var q = kb(4, 'qd'), p = pt(q), Qn = ['I', 'II', 'III', 'IV'];
      return { kind: 'pick', keep: true, say: 'Which quadrant is it in?', show: B(P(p[0], p[1])) + grid([], true), opts: Qn.slice(), right: q, n: Qn[q], short: 'quadrant ' + P(p[0], p[1]),
        why: (p[0] < 0 ? 'Left' : 'Right') + ' and ' + (p[1] < 0 ? 'down' : 'up') + ': quadrant <b>' + Qn[q] + '</b>.' }; },
    /* distance between two points on one line */
    dist: function () { var across = R(0, 1), a = R(1, 5), b = R(1, 5), c = R(-5, 5), cross = kb(2, 'ds'), p, q, d;
      if (cross) { p = -a; q = b; d = a + b; } else { var s = PV.pick([1, -1]); while (a === b) b = R(1, 5); p = s * Math.min(a, b); q = s * Math.max(a, b); d = Math.abs(a - b); }
      var A = across ? [p, c] : [c, p], Bp = across ? [q, c] : [c, q];
      return { kind: 'pad', n: d, max: 2, say: 'How far apart are the two dots?', show: grid([[A[0], A[1], 'A'], [Bp[0], Bp[1], 'B']]) + B('<span style="font-size:.7em">A ' + P(A[0], A[1]) + ' · B ' + P(Bp[0], Bp[1]) + '</span>'), short: 'dist ' + P(A[0], A[1]) + ' ' + P(Bp[0], Bp[1]),
        why: cross ? 'One is ' + a + ' from 0, the other ' + b + ' on the other side: ' + a + ' + ' + b + ' = <b>' + d + '</b>.' : 'Both on one side of 0: ' + Math.max(a, b) + ' − ' + Math.min(a, b) + ' = <b>' + d + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: on the number line', n: 6, gen: function (k) { return [I.read, I.sol, I.graph, I.words, I.read, I.sol][k](); } },
    { name: 'Level 2: the four quadrants', n: 6, gen: function (k) { return [I.name, I.quad, I.name, I.graph, I.quad, I.name][k](); } },
    { name: 'Level 3: how far apart', n: 6, gen: function (k) { return [I.dist, I.words, I.name, I.dist, I.sol, I.dist][k](); } }
  ];
  var checkSet = function () { return [I.read(), I.sol(), I.words(), I.name(), I.quad(), I.dist()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s map', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy\'s <em>harbor map</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy finds his old map of the harbor.</p><p>The shul is at (0, 0).</p><p>Some places are left of the shul. Some are below it.</p><p>How do we name them?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s map', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'The boat is 3 left of 0. Which number?', show: tell('The shul is at 0. The boat is 3 to the left of it.'), opts: ['3', '−3', '0'], right: 1, n: '−3',
      why: 'Left of 0 is minus: <b>−3</b>.', pay: '−3!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Warm-up! Which is the biggest?', show: B('−7 · −2 · −5'), opts: ['−7', '−2', '−5'], right: 1, n: '−2', short: 'biggest', why: '−2 is closest to 0, furthest right: <b>−2</b>.' }), 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 1, say: 'Warm-up! How far across is the dot?', show: grid([[4, 2]]), short: 'across 4', why: 'Across first: <b>4</b>, then up 2.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: more than', run: function (sc) {
    G4.worked(sc, 'x > 3: every number <em>past 3</em>.', [nline('>', 3, ''), nline('>', 3, ''), nline('≥', 3, '')],
      ['4, 5, 6 and 3½ all work. The arrow goes right.', 'The dot is open: 3 itself is not more than 3.', 'x ≥ 3: fill the dot. Now 3 is in.'], 'Open dot: not in. Filled dot: in.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: less than', run: function (sc) {
    G4.worked(sc, 'x < −1: the arrow goes <em>left</em>.', [nline('<', -1, ''), nline('≤', -1, ''), tell('at least 12: x ≥ 12 · at most 8: x ≤ 8')],
      ['Smaller numbers are to the left: −2, −3, −10.', 'x ≤ −1: fill the dot. −1 is in too.', 'At least: ≥. At most: ≤.'], 'Less than: left. More than: right.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: four quadrants', run: function (sc) {
    G4.worked(sc, 'Across first, then <em>up or down</em>.', [grid([[-2, 3, 'S']]), grid([[-2, 3, 'S']]), grid([], true)],
      ['The shop: 2 left, so −2.', 'Then 3 up: 3. The shop is at (−2, 3).', 'Four quadrants, I to IV, round from the top right.'], 'Minus across: left. Minus up: down.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: how far', run: function (sc) {
    G4.worked(sc, 'How far apart on <em>one line</em>?', [grid([[-3, 2, 'A'], [4, 2, 'B']]), grid([[1, -1, 'C'], [1, -5, 'D']])],
      ['A (−3, 2) and B (4, 2): 0 is between. 3 + 4 = 7.', 'C (1, −1) and D (1, −5): one side of 0. 5 − 1 = 4.'], 'Across 0: add. One side: take away.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look at the dot, then the arrow.', false]; PV.ask(sc, I.read(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which number goes across?', true];
    PV.ask(sc, { kind: 'who', say: 'Where is the dot? Who\'s right?', show: grid([[-4, -1]]),
      opts: [{ name: 'Dovid', say: '(−1, −4). I read up first.', pic: PIC.dovid }, { name: 'Avrumi', say: '(−4, −1). 4 left, then 1 down.', pic: PIC.avrumi }, { name: 'Tzvi', say: '(4, 1). I counted 4 and 1.', pic: PIC.tzvi }], right: 1,
      why: 'Across first: 4 left is −4. Then 1 down: −1. <b>(−4, −1)</b>. Dovid swapped them. Tzvi lost the minus signs.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Left or right? Up or down?', true]; PV.ask(sc, I.quad(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is 0 between them?', true]; PV.ask(sc, I.dist(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five places on Zeidy's map: picks of a point, then how far, then a rule */
  var PLACES = [['the shop', [-2, 4]], ['the lighthouse', [3, -4]], ['the boat', [-5, -2]]];
  var BIG = PLACES.map(function (o) { var p = o[1]; return G4.shuf({ kind: 'pick', say: 'Where is ' + o[0] + '?', show: grid([[p[0], p[1], 'X']]), opts: [P(p[0], p[1]), P(p[1], p[0]), P(-p[0], p[1])], right: 0, n: P(p[0], p[1]), short: o[0],
    why: '<b>' + P(p[0], p[1]) + '</b>.', pay: P(p[0], p[1]) + '!' }); }).concat([
    { kind: 'pad', n: 7, max: 1, say: 'How far from the boat to the dock?', show: grid([[-5, -2, 'boat'], [2, -2, 'dock']]), short: 'boat to dock', why: '5 left and 2 right: 5 + 2 = <b>7</b>.', pay: '7!' },
    G4.shuf({ kind: 'pick', say: 'Which one says it?', show: tell('The boat must stay at least 1 mile out. x is how far out it is.'), opts: ['x ≥ 1', 'x > 1', 'x ≤ 1'], right: 0, n: 'x ≥ 1', short: 'at least 1', why: 'At least 1: 1 is allowed. <b>x ≥ 1</b>.', pay: 'x ≥ 1!' })
  ]), mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Zeidy\'s map', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Find five places on the map.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, BIG[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Place ' + (mi + 1), slip: BIG[mi].pay.replace('!', '') }); mi++; if (mi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'He put (−2, 3) here. What went wrong?', show: grid([[3, -2]]) + G4.oopsShow(PIC.binyamin, 'Binyamin', '(−2, 3) ?'),
      opts: ['He swapped them. Go across −2, then up 3.', 'He forgot the minus sign. It goes at (2, 3).', 'Nothing. His dot is at (−2, 3), right.'], right: 0, n: 'swapped',
      why: 'His dot is 3 across and 2 down: (3, −2). Across first: −2.', pay: 'Across first!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pick', keep: true, say: 'Fix it. Which quadrant is (−2, 3) in?', show: grid([], true), opts: ['I', 'II', 'III', 'IV'], right: 1, n: 'II', short: 'fix', why: 'Left and up: <b>II</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 4, max: 1, neg: true, say: 'Add.', show: B('−3 + 7 = <span style="color:#e0452b">?</span>'), short: '−3 + 7', why: 'Start at −3, go up 7: <b>4</b>.' },
      I.sol(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 8, max: 2, say: 'Chance of red? Fill in the bottom.', show: tell('A bag has 3 red and 5 blue tiles.') + B('3/<span style="color:#e0452b">?</span>'), short: '3 of 8', why: '3 + 5 = 8 tiles: <b>3/8</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'Solve. What is n?', show: B('n + 6 = 15'), short: 'n + 6 = 15', why: '15 − 6 = <b>9</b>.' },
      { kind: 'pad', n: 48, max: 2, say: 'Volume in cubic inches?', show: tell('A box is 4 in long, 3 in wide and 4 in high.'), short: 'V 4 3 4', why: '4 × 3 × 4 = <b>48</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Across, then <em>up or down</em>. Filled dot: equal too.', pic: PIC.scene, alt: PIC.alt, title: 'Your places on Zeidy\'s map', home: 'Draw a map of your street. Put your house at (0, 0).' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-quad7', skill: 'I can graph an inequality on a number line and name points in all four quadrants.', builds: 'Level 6: negative numbers', grower: { label: 'Places found', slots: 40 }, screens: S }); });
})();
