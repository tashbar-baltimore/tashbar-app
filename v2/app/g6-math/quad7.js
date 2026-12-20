/* v2/app/g6-math/quad7.js: Level 6 Math, inequalities on a number line and points in all four quadrants (MATH.NUM.L07.05 on the map; 6.EE.B.8, 6.NS.C.6, 6.NS.C.8).
   I can graph an inequality on a number line and name points in all four quadrants. Builds on g6-math int7a (negative numbers) and g5-math cgrid6 (the grid).
   Story (scene mode, HoS 2026-12-20): the boys set up the school Chanukah fair. The yard seen from above stays on every screen with
   a grid on it, the middle of the yard at (0, 0). He puts each booth at its point himself (plot on the scene), draws the fair's rules
   on a number line himself (ineq), and the booths he places stand round the yard as he gets them right.
   Model (traditional): x > 3 is every number past 3: an open dot (3 is not in) and an arrow to the right; ≥ fills the dot. On the
   grid the first number goes across (minus: left), the second up or down (minus: down); the four quadrants I, II, III, IV go round
   from the top right. Two points on one line: count across 0 (add the two distances) or not (take away).
   Kinds: ineq (he draws x op a: the dot, open or filled, and the arrow), plot on the scene (he puts a booth at a point; how far: he
   puts the second booth so far from the first), pick (a solution, name the point, the quadrant; check and mixed), pad (distance), who.
   Short try of 6 (a game level follows: The Sky Bridges QU).
   Two-right test (PROMPT-V6 section 4): each of x > a, x ≥ a, x < a, x ≤ a draws a different picture, so one choice fits; a point
   is never on an axis and never has x = y or x = −y, so (x, y), (y, x) and the sign slip are three different points; a solution
   pick has exactly one number that makes it true (checked by docs/v2-all/program/l6-checks/chkl6d.js from the drawing).
   Mistake met head-on: (−2, 3) put at (3, −2), the numbers swapped. Big moment: five places on Zeidy's map.
   Who's right? turn: Avrumi (vol7 Binyamin, prob7 Yehuda). Oops: Binyamin. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-fair-map-top.webp', alt: 'The school yard seen from above: an open square yard with grass, trees, bushes and a gate',
    fair: '/pics/m2-fair-ground-bg.webp', fairAlt: 'The Chanukah fair in the snowy school yard: wooden booths with blue and white cloth, strings of lights and a stage with a menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var BOX = [24, 19.5, 77, 72.5], BOOTH = [['the food booth', '/pics/m2-cut-booth-food.webp'], ['the games booth', '/pics/m2-cut-booth-games.webp'], ['the prize booth', '/pics/m2-cut-booth-prizes.webp']];
  var onYard = function (o) { o.kind = 'plot'; o.box = BOX; o.min = -4; o.max = 4; return o; };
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
  var pt = function (q) { var x, y; do { x = R(1, 4); y = R(1, 4); } while (x === y); q = q === undefined ? R(0, 3) : q; return [q === 0 || q === 3 ? x : -x, q < 2 ? y : -y]; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var WORDS = [['more than', '>'], ['at least', '≥'], ['less than', '<'], ['at most', '≤']];
  var STORY = [['A boy must be ', ' 12 years old to run the cash box.', 12], ['A plate holds ', ' 8 sufganiyot.', 8], ['The ring toss line is ', ' 3 meters away.', 3], ['A raffle ticket costs ', ' 2 dollars.', 2]];
  var I = {
    /* he draws it: x op a on the line (the dot, open or filled, and the arrow) */
    draw: function () { var k = kb(4, 'dr'), a = R(-6, 6);
      return { kind: 'ineq', act: true, a: a, op: OPS[k], lo: a - 5 + R(-2, 2), say: 'Draw it on the line.', show: B('x ' + OPS[k] + ' ' + sg(a)), short: 'draw x ' + OPS[k] + ' ' + a,
        why: (k % 2 ? 'Fill the dot: ' + sg(a) + ' is in. ' : 'Leave the dot open: ' + sg(a) + ' is not in. ') + (k < 2 ? 'Bigger numbers: the arrow goes right.' : 'Smaller numbers: the arrow goes left.') }; },
    /* a fair rule in words: he draws it */
    rule: function () { var k = kb(4, 'ru'), st = PV.pick(STORY);
      return { kind: 'ineq', act: true, a: st[2], op: OPS[k], lo: st[2] - 5 + R(-1, 1), say: 'Draw the rule. x is the number.', show: tell(st[0] + WORDS[k][0] + st[1]), short: WORDS[k][0] + ' ' + st[2],
        why: '"' + WORDS[k][0] + '" is ' + OPS[k] + '. ' + (k % 2 ? 'Fill the dot: ' + st[2] + ' is allowed.' : 'Leave the dot open: ' + st[2] + ' is not allowed.') + ' The arrow goes ' + (k < 2 ? 'right.' : 'left.') }; },
    /* he puts a booth at its point on the yard */
    put: function () { var p = pt(kb(4, 'pq')), b = PV.pick(BOOTH);
      return onYard({ at: p, pin: b[1], say: 'Put ' + b[0] + ' at ' + P(p[0], p[1]) + '.', short: 'put ' + P(p[0], p[1]),
        why: 'Across first: ' + Math.abs(p[0]) + (p[0] < 0 ? ' left' : ' right') + '. Then ' + Math.abs(p[1]) + (p[1] < 0 ? ' down' : ' up') + '. <b>' + P(p[0], p[1]) + '</b>.' }); },
    /* how far: one booth is there; he puts the next one so many steps away, across 0 or on one side */
    far: function () { var cross = kb(2, 'fr'), y = PV.pick([-3, -2, 2, 3]), a, d, side = PV.pick([1, -1]);
      if (cross) { a = -side * R(1, 3); d = R(Math.abs(a) + 1, Math.abs(a) + 3); } else { a = side * R(1, 2); d = R(1, 2); }
      var b2 = a + side * d, go = side > 0 ? 'right' : 'left';
      return onYard({ at: [b2, y], pins: [[a, y, BOOTH[0][1]]], pin: BOOTH[1][1], say: 'Put the games booth ' + d + ' steps ' + go + '.', show: tell('Count from the food booth.'), short: 'far ' + a + ' ' + d,
        why: 'The food booth is at ' + P(a, y) + '. ' + d + ' steps ' + go + ': ' + sg(a) + (side > 0 ? ' + ' : ' − ') + d + ' = ' + sg(b2) + '. <b>' + P(b2, y) + '</b>.' }); },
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
  /* a short try of 6 (a game level follows): he draws or puts each one himself */
  var LEVELS = [
    { name: 'The fair rules', n: 2, gen: function (k) { return [I.draw, I.rule][k](); } },
    { name: 'The booths', n: 2, gen: function (k) { return [I.put, I.put][k](); } },
    { name: 'How far', n: 2, gen: function (k) { return [I.far, I.rule][k](); } }
  ];
  var checkSet = function () { return [I.draw(), I.sol(), I.rule(), I.put(), I.quad(), I.dist()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The fair', run: function (sc) {
    PV.show(sc, STAGE.say('Set up the <em>Chanukah fair</em>!') + '<p class="hline">This is the school yard from above. You put the booths.</p>');
    PV.next('Let\'s start');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The fair', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'The booth is 3 left of 0. Which number?', show: tell('The middle of the yard is 0. The food booth is 3 to the left.'), opts: ['3', '−3', '0'], right: 1, n: '−3',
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
    /* watch: walk from the middle of the yard to (−2, 3), then the four quadrants */
    var steps = [{ line: 'Start in the middle: (0, 0).', path: [[0, 0]] }, { line: 'Across first: 2 left. That is −2.', path: [[0, 0], [-2, 0]] },
      { line: 'Then 3 up. That is 3.', path: [[0, 0], [-2, 0], [-2, 3]], pins: [[-2, 3, BOOTH[0][1]]] }, { line: 'The food booth is at <b>(−2, 3)</b>.', path: [[0, 0], [-2, 0], [-2, 3]], pins: [[-2, 3, BOOTH[0][1]]] },
      { line: 'Left and up is quadrant II. I, II, III, IV go round from the top right.', pins: [[-2, 3, BOOTH[0][1]]], pts: [[3, 3, 'I'], [-3, 3, 'II'], [-3, -3, 'III'], [3, -3, 'IV']] }], k = 0;
    PV.show(sc, STAGE.say('Watch: across, then <em>up or down</em>.') + '<ol class="demo" id="dmo"></ol>');
    var yard = function (o) { document.getElementById('pvspots').innerHTML = PV.sceneGrid({ box: BOX, min: -4, max: 4, path: o.path, pins: o.pins, pts: o.pts }); };
    yard({});
    var step = function () { if (k >= steps.length) { PV.next('Next'); return; } var o = steps[k++]; yard(o); document.getElementById('dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1500); };
    PV.next('Show me', function () { document.getElementById('nav').innerHTML = ''; step(); });
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: how far', run: function (sc) {
    G4.worked(sc, 'How far apart on <em>one line</em>?', [grid([[-3, 2, 'A'], [4, 2, 'B']]), grid([[1, -1, 'C'], [1, -5, 'D']])],
      ['A (−3, 2) and B (4, 2): 0 is between. 3 + 4 = 7.', 'C (1, −1) and D (1, −5): one side of 0. 5 − 1 = 4.'], 'Across 0: add. One side: take away.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the number. Tap it again to fill it. Then pick the arrow.', false]; PV.ask(sc, I.draw(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which number goes across?', true];
    PV.ask(sc, { kind: 'who', say: 'Where is the dot? Who\'s right?', show: grid([[-4, -1]]),
      opts: [{ name: 'Dovid', say: '(−1, −4). I read up first.', pic: PIC.dovid }, { name: 'Avrumi', say: '(−4, −1). 4 left, then 1 down.', pic: PIC.avrumi }, { name: 'Tzvi', say: '(4, 1). I counted 4 and 1.', pic: PIC.tzvi }], right: 1,
      why: 'Across first: 4 left is −4. Then 1 down: −1. <b>(−4, −1)</b>. Dovid swapped them. Tzvi lost the minus signs.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Across first. Then up or down.', false]; PV.ask(sc, I.put(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is 0 between them?', true]; PV.ask(sc, I.dist(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* lay out the fair: three booths at their points (each stays on the yard), one booth so far from another, then the cash-box rule */
  var LAY = [[BOOTH[0], [-3, 2]], [BOOTH[1], [2, -3]], [BOOTH[2], [-2, -1]]], placed = [];
  var BIG = LAY.map(function (o, i) { var p = o[1]; return function () { return onYard({ at: p, pin: o[0][1], pins: placed.slice(0, i), say: 'Put ' + o[0][0] + ' at ' + P(p[0], p[1]) + '.', short: o[0][0], n: P(p[0], p[1]),
    why: 'Across ' + sg(p[0]) + ', then ' + (p[1] < 0 ? 'down ' : 'up ') + Math.abs(p[1]) + ': <b>' + P(p[0], p[1]) + '</b>.', pay: P(p[0], p[1]) + '!' }); }; }).concat([
    function () { return onYard({ at: [3, 2], pin: BOOTH[1][1], pins: placed.slice(0, 3), say: 'Put a games booth 6 steps right.', show: tell('Count from the food booth at (−3, 2).'), short: 'six right', n: '(3, 2)', why: 'The food booth is at (−3, 2). 6 right: −3 + 6 = 3. <b>(3, 2)</b>.', pay: '(3, 2)!' }); },
    function () { return { kind: 'ineq', act: true, a: 12, op: '≥', lo: 7, say: 'Draw the rule. x is his age.', show: tell('A boy must be at least 12 to run the cash box.'), short: 'at least 12', n: 'x ≥ 12', why: 'At least 12: 12 may run it. Fill the dot at 12. The arrow goes right.', pay: 'x ≥ 12!' }; }
  ]), mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Lay out the fair', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.fair, PIC.fairAlt, 'Lay out the fair.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[mi]();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } if (it.kind === 'plot') placed.push([it.at[0], it.at[1], it.pin]); PV.log.product.push({ who: 'Step ' + (mi + 1), slip: it.pay.replace('!', '') }); mi++; if (mi < BIG.length) bigRun(sc); else PV.go(); }, hd);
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
  G4.done(S, { say: 'Across, then <em>up or down</em>. Filled dot: equal too.', pic: PIC.fair, alt: PIC.fairAlt, title: 'Your fair', home: 'Draw a map of your street. Put your house at (0, 0).' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, tall: true,
    /* the booths he gets right stand round the yard, on the grass */
    grows: { pieces: [BOOTH[0][1], BOOTH[1][1], BOOTH[2][1]], size: 9, n: 12, at: [[9, 28], [91, 28], [9, 48], [91, 48], [9, 66], [91, 66], [20, 88], [80, 88], [33, 92], [67, 92], [30, 10], [70, 10]] } },
    game: { game: 'sky-bridges', skill: 'MATH.NUM.L07.05' }, id: 'g6-quad7', skill: 'I can graph an inequality on a number line and name points in all four quadrants.', builds: 'Level 6: negative numbers', grower: { label: 'Booths up', slots: 12 }, screens: S }); });
})();
