/* v2/app/g8-math/root9.js: Level 8 Math, square roots and cube roots (MATH.NUM.L09.02 on the map; 8.EE.A.2, Pre-Algebra ch. 9).
   I can find square roots and cube roots, and solve x² = 49 and x³ = 64. Builds on g8-math exp9 (powers).
   Story: Zeidy Yusupov's chessboard: 64 squares in a square, so 8 on a side.
   Model (traditional, RULES 18): the square root asks "what times itself makes it?": √64 = 8 because 8 × 8 = 64. The cube
   root asks the same with three: ∛64 = 4 because 4 × 4 × 4 = 64. x² = 49 has two answers, 7 and −7 (both times themselves
   make 49); x³ = −8 has one, −2. A side of a square is √area; an edge of a cube is ∛volume.
   Kinds: pad (with the minus key and the point), pick by value (two answers or one, the perfect square), pick then pad (big moment), who.
   Mistake met head-on: halving (√64 written 32). Big moment: five boards, boxes and squares.
   Two-right test (PROMPT-V6 section 4): the x² pick offers "k or −k", "k only" and k² ÷ 2 (never k), so one fits; the
   perfect-square pick offers k², k² + 1 and (k + 1)² − 1, and only k² is a square. Every key is checked from the screen by
   docs/v2-all/program/l8-checks/chkl8b.js. Who's right? turn: Binyamin (sys9 Tzvi, exp9 Dovid, nonlin9 Avrumi). Oops: Dovid. */
(function () {
  /* R never gives the same number twice in a row for one range, so no question repeats. */
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/g4-bridge-c10.webp', alt: 'Zeidy Yusupov points to a square on the chessboard while Binyamin leans in smiling',
    cubes: '/pics/coloured-wooden-cubes.webp',
    binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var Bl = function (t) { return t.length > 14 ? B('<span style="font-size:.5em;white-space:nowrap">' + t + '</span>') : Bs(t); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
  var pic = function (src, alt) { return '<img src="' + src + '" alt="' + alt + '" style="display:block;margin:6px auto;width:min(260px,60vw);border-radius:12px">'; };
  var I = {
    /* a square root */
    sq: function () { var k = R(2, 15);
      return { kind: 'pad', n: k, max: 2, say: 'What is the square root?', show: Bs('√' + k * k + ' = ' + Q), short: '√' + k * k, why: k + ' × ' + k + ' = ' + k * k + '. So √' + k * k + ' = <b>' + k + '</b>.' }; },
    /* a cube root (neg: a minus number) */
    cube: function (neg) { var k = R(1, 6) * (neg ? -1 : 1), c = k * k * k;
      return { kind: 'pad', n: k, max: 2, neg: true, say: 'What is the cube root?', show: Bs('∛' + sg(c) + ' = ' + Q), short: '∛' + c, why: sg(k) + ' × ' + sg(k) + ' × ' + sg(k) + ' = ' + sg(c) + '. So ∛' + sg(c) + ' = <b>' + sg(k) + '</b>.' }; },
    /* a root of a decimal */
    dec: function () { var k = R(1, 9);
      return { kind: 'pad', n: k / 10, max: 3, dec: true, say: 'What is the square root? Use the point.', show: Bs('√' + (k * k / 100) + ' = ' + Q), short: '√' + (k * k / 100), why: '0.' + k + ' × 0.' + k + ' = ' + (k * k / 100) + '. So <b>0.' + k + '</b>.' }; },
    /* the side of a square */
    area: function () { var k = R(3, 15);
      return { kind: 'pad', n: k, max: 2, say: 'How long is a side?', show: tell('A square board has area ' + k * k + ' square inches.'), short: 'area ' + k * k, why: 'Side × side = ' + k * k + '. √' + k * k + ' = <b>' + k + '</b> inches.' }; },
    /* the edge of a cube */
    vol: function () { var k = R(2, 6);
      return { kind: 'pad', n: k, max: 2, say: 'How many along one edge?', show: tell(k * k * k + ' small cubes make one big cube.'), short: 'cubes ' + k * k * k, why: k + ' × ' + k + ' × ' + k + ' = ' + k * k * k + '. ∛' + k * k * k + ' = <b>' + k + '</b>.' }; },
    /* x² = p: two answers */
    two: function () { var k = R(3, 12), p = k * k;
      return G4.shuf({ kind: 'pick', say: 'What is x?', show: Bs('x² = ' + p), opts: [k + ' or −' + k, k + ' only', String(p / 2)], right: 0, n: k + ' or −' + k, short: 'x² = ' + p,
        why: k + ' × ' + k + ' = ' + p + ', and −' + k + ' × −' + k + ' = ' + p + ' too: <b>' + k + ' or −' + k + '</b>.' }); },
    /* x³ = p: one answer */
    three: function () { var k = R(1, 5) * PV.pick([1, -1]), c = k * k * k;
      return { kind: 'pad', n: k, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('x³ = ' + sg(c)), short: 'x³ = ' + c, why: '∛' + sg(c) + ' = <b>' + sg(k) + '</b>. Only one number works.' }; },
    /* which is a perfect square? */
    perfect: function () { var k = R(4, 14);
      return G4.shuf({ kind: 'pick', say: 'Which is a perfect square?', show: tell('A perfect square is a whole number times itself.'), opts: [String(k * k), String(k * k + 1), String((k + 1) * (k + 1) - 1)], right: 0, n: String(k * k), short: 'perfect ' + k * k,
        why: k + ' × ' + k + ' = <b>' + k * k + '</b>. The others sit between two squares.' }); }
  };
  /* ---- THE BOARD ON THE PICTURE (M678-S1 2026-12-22, check S1). Three models he works on, on a board beside Zeidy's chessboard (on a
     phone the board covers the picture, so every tap is big enough for a finger):
     SQUARE: N tiles make a square. He taps a tile to mark rows and columns; the board says how many that makes. The side of the square
     that uses all N is √N (and a rectangle is not a square).
     CUBE: N small cubes make a big cube. He picks how many along an edge; the board builds that cube and counts it: ∛N.
     TWO ANSWERS: x² = p on a number line: he taps every x that works. −k times −k makes p too. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var BOARD = [40, 3, 97, 96], boxes = function () { BOARD = window.innerWidth < 700 ? [2, 3, 98, 97] : [40, 3, 97, 96]; };
  var onPic = function (inner) { var el = $1('#pvspots'); if (!el) return false; el.innerHTML = '<div style="position:absolute;left:' + BOARD[0] + '%;top:' + BOARD[1] + '%;width:' + (BOARD[2] - BOARD[0]) + '%;height:' + (BOARD[3] - BOARD[1]) + '%;background:rgba(255,250,240,.95);border:3px solid #7a5a2a;border-radius:8px;box-shadow:0 4px 12px rgba(40,25,5,.45)">' + inner + '</div>'; if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); return true; };
  var tap = function (q) { var e = $1(q); if (e) e.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  var square = function (k, story) {
    var N = k * k, G = Math.min(15, k + 3), it = { kind: 'tsq', act: true, drawn: 1, n: k, say: story ? 'How long is a side? Make the square.' : 'Make a square of ' + N + ' tiles.', show: story ? tell('A square board has area ' + N + ' square inches.') : Bs('√' + N + ' = ' + Q), short: (story ? 'area ' : '√') + N,
      why: k + ' rows of ' + k + ': ' + k + ' × ' + k + ' = ' + N + '. So √' + N + ' = <b>' + k + '</b>' + (story ? ' inches.' : '.'), pay: k + ' × ' + k + '!' };
    it.draw = function (sc, head, finish) { var r = 0, c = 0; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hck">Check</button></div>');
      var shw = function () { var u = 300 / G, h = '<svg viewBox="0 0 330 330" style="width:100%;height:100%" role="img" aria-label="a board of tiles">';
        for (var y = 0; y < G; y++) for (var x = 0; x < G; x++) h += '<rect data-tq="' + y + ',' + x + '" x="' + (15 + x * u) + '" y="' + (15 + y * u) + '" width="' + u + '" height="' + u + '" fill="' + (y < r && x < c ? ((x + y) % 2 ? '#6b4a2a' : '#e8c48a') : '#fffaf0') + '" stroke="#b39a6e" stroke-width="1" style="cursor:pointer"/>';
        onPic(h + '</svg>');
        $1('#rl').innerHTML = !r ? 'Need ' + N + ' tiles. Tap a tile to mark a corner.' : r + ' × ' + c + ' = <b>' + r * c + '</b> tiles' + (r !== c ? ' &nbsp; (not a square)' : '') + (r * c !== N ? ' &nbsp; need ' + N : '');
        $$1('[data-tq]').forEach(function (q) { q.onclick = function () { var p = q.dataset.tq.split(','); r = +p[0] + 1; c = +p[1] + 1; STAGE.tone([[400 + r * c * 2, .04, .06, 'sine']]); shw(); }; }); };
      $1('#hck').onclick = function () { if (!r) { PV.info('Tap a tile first.'); return; } finish(r === k && c === k, r + ' × ' + c, $1('#hck'), it.why); };
      shw(); };
    it.auto = function (wrong) { tap('[data-tq="' + (k - 1) + ',' + (wrong ? k : k - 1) + '"]'); $1('#hck').click(); };
    return it; };
  var cubeOf = function (k, story) {
    var N = k * k * k, it = { kind: 'tcube', act: true, drawn: 1, n: k, say: story ? 'How many along one edge?' : 'Build a cube of ' + N + ' small cubes.', show: story ? tell(N + ' small cubes make one big cube.') : Bs('∛' + N + ' = ' + Q), short: (story ? 'cubes ' : '∛') + N,
      why: k + ' × ' + k + ' × ' + k + ' = ' + N + '. So ∛' + N + ' = <b>' + k + '</b>.', pay: k + ' along each edge!' };
    var iso = function (e) { if (!e) return ''; var u = Math.min(36, 150 / e), ox = 165, oy = 60, h = '', P = function (x, y, z) { return [ox + (x - y) * u * 0.87, oy + (x + y) * u * 0.5 + (e - z) * u]; },
        q = function (a, b, c, d, f) { return '<polygon points="' + [a, b, c, d].map(function (p) { return p.join(','); }).join(' ') + '" fill="' + f + '" stroke="#3a2a1a" stroke-width="1.2"/>'; };
      for (var i = 0; i < e; i++) for (var j = 0; j < e; j++) h += q(P(i, j, e), P(i + 1, j, e), P(i + 1, j + 1, e), P(i, j + 1, e), '#f2c14e');
      for (i = 0; i < e; i++) for (var z = 0; z < e; z++) { h += q(P(i, e, z), P(i + 1, e, z), P(i + 1, e, z + 1), P(i, e, z + 1), '#d98f2b'); h += q(P(e, i, z), P(e, i + 1, z), P(e, i + 1, z + 1), P(e, i, z + 1), '#b8711a'); }
      return h; };
    it.draw = function (sc, head, finish) { var e = 0; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns">' + [1, 2, 3, 4, 5, 6, 7].map(function (g) { return '<button class="trade" data-ce="' + g + '" style="min-width:48px">' + g + '</button>'; }).join('') + '<button class="trade" id="hck">Check</button></div>');
      var shw = function () { onPic('<svg viewBox="0 0 330 330" style="width:100%;height:100%" role="img" aria-label="a cube of small cubes, ' + e + ' along each edge">' + iso(e) + '</svg>');
        $1('#rl').innerHTML = !e ? 'Need ' + N + ' small cubes. Tap how many along an edge.' : e + ' × ' + e + ' × ' + e + ' = <b>' + e * e * e + '</b>' + (e * e * e !== N ? ' &nbsp; need ' + N : ''); };
      $$1('[data-ce]').forEach(function (b) { b.onclick = function () { e = +b.dataset.ce; STAGE.tone([[420 + e * 50, .05, .08, 'triangle']]); shw(); }; });
      $1('#hck').onclick = function () { if (!e) { PV.info('Tap a number first.'); return; } finish(e === k, e, $1('#hck'), it.why); };
      shw(); };
    it.auto = function (wrong) { tap('[data-ce="' + (wrong ? k + 1 : k) + '"]'); $1('#hck').click(); };
    return it; };
  var both = function (k) {
    var p = k * k, M = k + 2, it = { kind: 'tline', act: true, drawn: 1, n: k + ' and −' + k, say: 'x² = ' + p + '. Tap every x that works.', show: Bs('x × x = ' + p), short: 'x² = ' + p,
      why: k + ' × ' + k + ' = ' + p + ', and −' + k + ' × −' + k + ' = ' + p + ' too. <b>' + k + ' and −' + k + '</b>.', pay: 'Both of them!' };
    it.draw = function (sc, head, finish) { var on = {}; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hck">Check</button></div>');
      var shw = function () { var X = function (v) { return 165 + v * 150 / M; }, h = '<svg viewBox="0 70 330 170" style="width:100%;height:100%" role="img" aria-label="a number line from −' + M + ' to ' + M + '">';
        h += '<line x1="10" y1="160" x2="320" y2="160" stroke="#3a2a1a" stroke-width="3"/>';
        for (var v = -M; v <= M; v++) { h += '<line x1="' + X(v) + '" y1="' + (v ? 150 : 142) + '" x2="' + X(v) + '" y2="170" stroke="#3a2a1a" stroke-width="' + (v ? 1.8 : 3) + '"/>' + (v % 2 === 0 || M <= 6 ? '<text x="' + X(v) + '" y="194" font-size="16" font-weight="800" text-anchor="middle" fill="#3a2a1a">' + sg(v) + '</text>' : '');
          if (on[v]) h += '<circle cx="' + X(v) + '" cy="160" r="8" fill="#e0452b"/><text x="' + X(v) + '" y="132" font-size="12" font-weight="800" text-anchor="middle" fill="#e0452b">' + sg(v) + '</text>';
          h += '<rect data-tl="' + v + '" x="' + (X(v) - 75 / M) + '" y="100" width="' + 150 / M + '" height="110" fill="rgba(0,0,0,0)" style="cursor:pointer"/>'; }
        onPic(h + '</svg>'); var ks = Object.keys(on).map(Number).sort(function (a, b) { return a - b; });
        $1('#rl').innerHTML = ks.length ? ks.map(function (v) { return sg(v) + ' × ' + sg(v) + ' = ' + v * v; }).join(' &nbsp; ') : 'Tap a number. Tap it again to take it back.';
        $$1('[data-tl]').forEach(function (q) { q.onclick = function () { var v = +q.dataset.tl; if (on[v]) delete on[v]; else on[v] = 1; STAGE.tone([[500 + v * 10, .05, .08, 'triangle']]); shw(); }; }); };
      $1('#hck').onclick = function () { var ks = Object.keys(on).map(Number); if (!ks.length) { PV.info('Tap a number first.'); return; } finish(ks.length === 2 && on[k] && on[-k], ks.sort(function (a, b) { return a - b; }).map(sg).join(' and '), $1('#hck'), it.why); };
      shw(); };
    it.auto = function (wrong) { tap('[data-tl="' + k + '"]'); if (!wrong) tap('[data-tl="' + (-k) + '"]'); $1('#hck').click(); };
    return it; };
  I.SQ = function () { return square(R(2, 12)); };
  I.SA = function () { return square(R(3, 12), true); };
  I.CB = function () { return cubeOf(R(2, 6)); };
  I.CV = function () { return cubeOf(R(2, 6), true); };
  I.TW = function () { return both(R(3, 6)); };   /* at most 17 marks: wide taps on a phone */
  var LEVELS = [
    { name: 'Level 1: square roots', n: 6, gen: function (k) { return [I.SQ, I.sq, I.perfect, I.SA, I.dec, I.SQ][k](); } },
    { name: 'Level 2: cube roots', n: 6, gen: function (k) { return [I.CB, I.CV, function () { return I.cube(1); }, I.SQ, I.CV, I.cube][k](); } },
    { name: 'Level 3: solve x² and x³', n: 6, gen: function (k) { return [I.TW, I.three, I.TW, I.SQ, I.TW, I.CB][k](); } }
  ];
  var checkSet = function () { return [I.SQ(), I.cube(), I.SA(), I.CV(), I.TW(), I.three()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s chessboard', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy\'s <em>chessboard</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy Yusupov sets up the chessboard.</p><p>It has 64 squares.</p><p>It is a square: the same on each side.</p><p>How many squares are on one side?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s chessboard', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How many on one side?', show: tell('64 squares in a square board.'), opts: ['8', '16', '32'], right: 0, n: '8',
      why: '8 × 8 = 64. So <b>8</b> on a side.', pay: '8 on a side!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 169, max: 3, say: 'Warm-up! What is it?', show: Bs('13² = ' + Q), short: '13²', why: '13 × 13 = <b>169</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 125, max: 3, say: 'Warm-up! What is it?', show: Bs('5³ = ' + Q), short: '5³', why: '5 × 5 = 25. 25 × 5 = <b>125</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: square root', run: function (sc) {
    G4.worked(sc, 'Square root: <em>what times itself</em>?', [Bs('√64 = ?'), Bs('8 × 8 = 64'), Bs('√64 = 8')],
      ['√ asks for the side of the square.', 'Which number times itself makes 64?', '8. So the square root of 64 is 8.'], 'What times itself makes it?');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: two answers', run: function (sc) {
    G4.worked(sc, 'x² = 49 has <em>two</em> answers.', [Bs('x² = 49'), Bs('7 × 7 = 49'), Bs('−7 × −7 = 49')],
      ['Which numbers times themselves make 49?', '7 works.', 'Minus times minus is plus: −7 works too.'], 'x² = 49: x is 7 or −7.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: cube root', run: function (sc) {
    G4.worked(sc, 'Cube root: <em>three times</em>.', [pic(PIC.cubes, 'Many coloured wooden cubes'), Bs('4 × 4 × 4 = 64'), Bs('∛64 = 4')],
      ['A big cube is made of small cubes.', '4 along each edge: 64 cubes.', 'The cube root of 64 is 4.'], '∛ asks: what three times makes it?');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: x³ and minus', run: function (sc) {
    G4.worked(sc, 'x³ has <em>one</em> answer.', [Bs('x³ = −8'), Bs('−2 × −2 × −2 = −8'), Bs('x = −2')],
      ['Three minus numbers make a minus.', '−2 × −2 = 4. 4 × −2 = −8.', 'Only −2 works. One answer.'], 'x³: one answer, and it can be minus.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: small numbers', run: function (sc) {
    G4.worked(sc, 'Roots of <em>small numbers</em> too.', [Bs('√0.25 = ?'), Bs('0.5 × 0.5 = 0.25'), Bs('√0.25 = 0.5')],
      ['0.25 is less than 1.', 'Try 0.5: it makes 0.25.', 'So the square root is 0.5.'], 'Check it: times itself.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Same number of rows and columns.', false]; PV.ask(sc, square(6), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Try a minus number too.', true];
    PV.ask(sc, { kind: 'who', say: 'x² = 36. What is x?', show: Bs('x² = 36'),
      opts: [{ name: 'Yehuda', say: 'It is 18. 36 ÷ 2 = 18.', pic: PIC.yehuda }, { name: 'Tzvi', say: 'It is 6 only.', pic: PIC.tzvi }, { name: 'Binyamin', say: 'It is 6 or −6. Both make 36.', pic: PIC.binyamin }], right: 2,
      why: '6 × 6 = 36 and −6 × −6 = 36: <b>6 or −6</b>.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The same number along every edge.', true]; PV.ask(sc, cubeOf(3, true), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Minus three times stays minus.', true]; PV.ask(sc, I.cube(1), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five boards, boxes and squares: [name, story, right way, two slips, answer] */
  var BIG = [
    ['The chessboard', '64 squares in a square board. Squares on a side?', '√64', ['64 ÷ 2', '64 ÷ 4'], 8],
    ['The cube box', '125 small cubes make a big cube. Cubes on an edge?', '∛125', ['125 ÷ 5', '125 ÷ 3'], 5],
    ['The tablecloth', 'A square cloth has area 144. Side?', '√144', ['144 ÷ 4', '144 ÷ 2'], 12],
    ['Two answers', 'x² = 81. The minus answer?', '−√81', ['−(81 ÷ 2)', '−(81 ÷ 3)'], -9],
    ['The park', 'A square park has area 2500. Side?', '√2500', ['2500 ÷ 4', '2500 ÷ 2'], 50]
  ], bi = 0, bst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Boards and boxes', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five boards and boxes.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1]);
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[2]].concat(o[3]), right: 0, n: o[2], short: 'board ' + (bi + 1),
      why: 'The right way: <b>' + o[2] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: o[4], max: 2, neg: true, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bl(o[2] + ' = ' + Q), short: o[2], pay: sg(o[4]) + '!', why: o[2] + ' = <b>' + sg(o[4]) + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[2] + ' = ' + sg(o[4]) }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '√64 = 32 ?'),
      opts: ['He halved it. √ asks what times itself makes 64.', 'He should double it: 128.', 'It is right: 32 + 32 = 64.'], right: 0, n: 'halved it',
      why: '32 × 32 is 1024, not 64. Times itself, not half.', pay: 'Times itself!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Fix it. What is it?', show: Bs('√64 = ' + Q), short: 'fix', why: '8 × 8 = 64. <b>8</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 7, max: 2, neg: true, say: 'What is the missing power?', show: Bs('3⁹ ÷ 3² = 3<sup style="color:#e0452b">?</sup>'), short: '3⁹ ÷ 3²', why: '÷: take away the powers. 9 − 2 = <b>7</b>.' },
      { kind: 'pad', n: 4, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('6x − 5 = 2x + 11'), short: '6x − 5 = 2x + 11', why: '4x − 5 = 11. 4x = 16. x = <b>4</b>.' },
      { kind: 'pad', n: 21, max: 2, neg: true, say: 'What is y when x is 5?', show: '<table style="margin:6px auto;border-collapse:collapse;font-size:24px;background:#fff"><tr><th style="border:2px solid #e3cf9e;padding:4px 12px">x</th><td style="border:2px solid #e3cf9e;padding:4px 12px">1</td><td style="border:2px solid #e3cf9e;padding:4px 12px">2</td><td style="border:2px solid #e3cf9e;padding:4px 12px">3</td><td style="border:2px solid #e3cf9e;padding:4px 12px">4</td><td style="border:2px solid #e3cf9e;padding:4px 12px">5</td></tr><tr><th style="border:2px solid #e3cf9e;padding:4px 12px">y</th><td style="border:2px solid #e3cf9e;padding:4px 12px">5</td><td style="border:2px solid #e3cf9e;padding:4px 12px">9</td><td style="border:2px solid #e3cf9e;padding:4px 12px">13</td><td style="border:2px solid #e3cf9e;padding:4px 12px">17</td><td style="border:2px solid #e3cf9e;padding:4px 12px">' + Q + '</td></tr></table>', short: 'next 5,9,13,17', why: 'The same step, 4: 17 + 4 = <b>21</b>.' },
      { kind: 'pad', n: 2, max: 2, neg: true, say: 'What is the slope?', show: Bs('(2, 3) and (5, 9)'), short: 'slope (2,3)(5,9)', why: '(9 − 3) ÷ (5 − 2) = 6 ÷ 3 = <b>2</b>.' },
      I.area()   /* today's skill in the mixed review (MISTAKES 7); not I.sq(), the check's first (MISTAKES 3f) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: '√: <em>what times itself</em> makes it?', pic: PIC.scene, alt: PIC.alt, title: 'Your boards and boxes', home: 'Find a square tile floor. Count one side.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, photos: [[PIC.scene, PIC.alt]], id: 'g8-root9', skill: 'I can find square roots and cube roots, and solve x² = 49.', builds: 'Level 8: powers and scientific notation', grower: { label: 'Squares', slots: 40 }, screens: S }); });
})();
