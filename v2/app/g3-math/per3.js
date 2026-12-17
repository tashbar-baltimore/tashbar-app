/* v2/app/g3-math/per3.js: Level 3 Math, perimeter (program.json Level 3 "Perimeter"; 3.MD.D.8).
   I can find the perimeter of a shape. Builds on g3-math/meas3a (area: count the squares) and adding.
   Story: Zeidy and the boys run string around the vegetable gardens between corner stakes; every garden needs the right length.
   Model: the shape drawn with every side's length; the sides light up as he adds them; a grid shows inside (area) against around (perimeter).
   Kinds: pad, pick (the string, the squares inside, or two sides only), who, findall (tap every garden that needs 20 feet).
   Mistake met head-on: the area given as the perimeter (5 by 3 garden: 15). Big moment: string for five gardens. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-meas0403-today.webp', alt: 'A grandfather and boys run string around a vegetable garden between corner stakes',
    end: '/pics/core-math-meas0502-today.webp', ealt: 'A father unrolls a rug on a patio while two boys set up a small picket fence',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp' };
  var Q = '<span style="color:#e0452b">?</span>', FT = ' ft';
  /* draw a shape: pts in feet, labs[i] the label of side i (null: no label), o.hi: the first hi sides in red, o.grid: unit squares inside, o.w: width */
  var draw = function (pts, labs, o) { o = o || {};
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }), W = Math.max.apply(0, xs), H = Math.max.apply(0, ys),
      U = Math.min(240 / W, 150 / H, 34), X = function (p) { return [50 + p[0] * U, 34 + p[1] * U]; }, n = pts.length,
      cx = xs.reduce(function (a, b) { return a + b; }) / n, cy = ys.reduce(function (a, b) { return a + b; }) / n;
    var h = '<svg viewBox="0 0 ' + (W * U + 100) + ' ' + (H * U + 68) + '" style="width:' + (o.w || 330) + 'px;max-width:100%;height:auto" role="img" aria-label="a garden shape">';
    h += '<polygon points="' + pts.map(function (p) { return X(p).join(','); }).join(' ') + '" fill="#e6f2d4" stroke="#3a2510" stroke-width="3" stroke-linejoin="round"/>';
    if (o.grid) { for (var gx = 1; gx < W; gx++) h += '<line x1="' + X([gx, 0])[0] + '" y1="' + X([0, 0])[1] + '" x2="' + X([gx, 0])[0] + '" y2="' + X([0, H])[1] + '" stroke="#7aa35a" stroke-width="1.5"/>';
      for (var gy = 1; gy < H; gy++) h += '<line x1="' + X([0, 0])[0] + '" y1="' + X([0, gy])[1] + '" x2="' + X([W, 0])[0] + '" y2="' + X([0, gy])[1] + '" stroke="#7aa35a" stroke-width="1.5"/>'; }
    pts.forEach(function (p, i) { var q = pts[(i + 1) % n], a = X(p), b = X(q), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), nx = dy / L, ny = -dx / L, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      if ((mx + nx - cx) * (mx + nx - cx) + (my + ny - cy) * (my + ny - cy) < (mx - nx - cx) * (mx - nx - cx) + (my - ny - cy) * (my - ny - cy)) { nx = -nx; ny = -ny; }
      if (o.hi && i < o.hi) h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#e0452b" stroke-width="7" stroke-linecap="round"/>';
      var ox = mx + nx * 22 / U, oy = my + ny * 22 / U; if (!o.out && ox > 0 && ox < W && oy > 0 && oy < H) { nx = -nx; ny = -ny; }   /* a side inside a notch: its label goes inside the shape, so two notch labels never meet */
      if (labs[i] != null) { var m = X([mx, my]); h += '<text x="' + (m[0] + nx * 22) + '" y="' + (m[1] + ny * 22 + 7) + '" font-size="20" font-weight="800" text-anchor="middle" fill="' + (o.hi && i < o.hi ? '#e0452b' : '#2c3e50') + '">' + labs[i] + '</text>'; } });
    return h + '</svg>'; };
  var box = function (svg) { return '<div style="text-align:center">' + svg + '</div>'; };
  var rectP = function (w, h) { return [[0, 0], [w, 0], [w, h], [0, h]]; };
  var wh = function () { for (;;) { var w = R(3, 9), h = R(2, 7); if (w !== h && w * h !== 2 * (w + h) && w * h !== w + h) return [w, h]; } };
  var sum = function (a) { return a.join(' + ') + ' = <b>' + a.reduce(function (x, y) { return x + y; }) + ' feet</b>.'; };
  var I = {
    /* every side labeled */
    rect: function (d) { d = d || wh(); var w = d[0], h = d[1];
      return { kind: 'pad', n: 2 * (w + h), max: 2, say: 'How much string goes around? Add every side.', show: box(draw(rectP(w, h), [w + FT, h + FT, w + FT, h + FT])), short: w + ' by ' + h, why: sum([w, h, w, h]) }; },
    /* two labels: opposite sides match */
    two: function (d) { d = d || wh(); var w = d[0], h = d[1];
      return { kind: 'pad', n: 2 * (w + h), max: 2, say: 'Opposite sides match. How much string goes around?', show: box(draw(rectP(w, h), [w + FT, h + FT, null, null])), short: w + ' by ' + h + ', two labels', why: w + ' and ' + h + ' come twice. ' + sum([w, h, w, h]) }; },
    /* a triangle with three lengths */
    tri: function () { for (;;) { var a = R(4, 9), b = R(3, 8), c = R(3, 8); if (a < b + c && b < a + c && c < a + b && a !== b && b !== c && a >= b && a >= c) break; }
      /* drawn to its own lengths (review MATH-L3-G): the longest side on the bottom, the top corner where b and c meet */
      var tx = (a * a + c * c - b * b) / (2 * a), th = Math.sqrt(c * c - tx * tx);
      return { kind: 'pad', n: a + b + c, max: 2, say: 'A garden with 3 sides. How much string?', show: box(draw([[0, th], [a, th], [tx, 0]], [a + FT, b + FT, c + FT], { out: true })), short: 'triangle ' + a + ', ' + b + ', ' + c, why: sum([a, b, c]) }; },
    /* an L-shaped garden: 6 sides, all labeled */
    ell: function () { var W = R(7, 9), H = R(6, 8), a = R(3, W - 4), b = R(3, H - 3), p = [[0, 0], [W, 0], [W, H - b], [W - a, H - b], [W - a, H], [0, H]], L = [W, H - b, a, b, W - a, H];
      return { kind: 'pad', n: 2 * (W + H), max: 2, say: 'This garden has 6 sides. Add them all.', show: box(draw(p, L.map(function (x) { return x + FT; }))), short: 'L-shape', why: sum(L) }; },
    /* around, inside, or two sides only: the string, the squares, or half the string */
    trap: function (d) { d = d || wh(); var w = d[0], h = d[1], P = 2 * (w + h);
      return G4.shuf({ kind: 'pick', say: 'How much string goes around this garden?', show: box(draw(rectP(w, h), [w + FT, h + FT, w + FT, h + FT], { grid: true })), opts: [P + FT, w * h + FT, w + h + FT], right: 0, n: P + FT, short: 'around ' + w + ' by ' + h,
        why: 'Around means every side: ' + sum([w, h, w, h]) + ' ' + w * h + ' is the squares inside.' }); },
    /* tap every garden that needs 20 feet: two do, one has area 20 (a trap), one needs 22 */
    which: function () { var G = [[6, 4], [7, 3], [5, 4], [8, 3]], cards = G.map(function (g) { return draw(rectP(g[0], g[1]), [g[0] + FT, g[1] + FT, null, null], { w: 150 }); }), order = [0, 1, 2, 3].sort(function () { return Math.random() - .5; });
      return { kind: 'findall', say: 'Which gardens need <em>20 feet</em>? Tap each one.', cards: order.map(function (k) { return cards[k]; }), find: [cards[0], cards[1]], n: '6 by 4, 7 by 3', short: 'needs 20 feet',
        why: '6 + 4 + 6 + 4 = 20. 7 + 3 + 7 + 3 = 20. 5 by 4 needs 18. 8 by 3 needs 22.' }; },
    /* the string is given: find the missing side */
    miss: function () { var d = wh().sort(function (x, y) { return y - x; }), w = d[0], h = d[1], P = 2 * (w + h);
      return { kind: 'pad', n: h, max: 2, say: 'The string is ' + P + ' feet. How long is the short side?', show: box(draw(rectP(w, h), [w + FT, '?', null, null])), short: P + ' around, ' + w + ' long',
        why: 'Half the string is ' + (P / 2) + ': one long side and one short side. ' + (P / 2) + ' − ' + w + ' = <b>' + h + ' feet</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: add every side', n: 6, gen: function (k) { return [I.rect, I.tri, I.trap, I.rect, I.two, I.tri][k](); } },
    { name: 'Level 2: opposite sides match', n: 6, gen: function (k) { return [I.two, I.ell, I.trap, I.which, I.two, I.ell][k](); } },
    { name: 'Level 3: the missing side', n: 6, gen: function (k) { return [I.miss, I.ell, I.which, I.miss, I.trap, I.miss][k](); } }
  ];
  var checkSet = function () { return [I.rect(), I.two(), I.ell(), I.trap(), I.which(), I.miss()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'String for the garden', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy runs <em>string</em> around the garden.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The string keeps the rabbits out.</p><p>It goes all the way around.</p><p>How much string does he need?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'String for the garden', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How much string goes around?', show: box(draw(rectP(6, 4), ['6' + FT, '4' + FT, '6' + FT, '4' + FT])), opts: ['10' + FT, '20' + FT, '24' + FT], right: 1, n: '20 ft',
      why: '6 + 4 + 6 + 4 = <b>20 feet</b>. The string goes along every side. Let\'s learn it!', pay: '20 feet!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, max: 2, say: 'Warm-up! How many squares inside?', show: box(draw(rectP(5, 3), [null, null, null, null], { grid: true })), short: 'squares in 5 by 3', why: '3 rows of 5: <b>15</b> squares.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 26, max: 2, say: 'Warm-up! Add.', show: B('8 + 5 + 8 + 5 = ' + Q), short: '8 + 5 + 8 + 5', why: '8 + 5 = 13. 13 + 13 = <b>26</b>.' }, 'learn', PV.go);
  } });
  var R64 = rectP(6, 4), L64 = ['6' + FT, '4' + FT, '6' + FT, '4' + FT];
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: all the way around', run: function (sc) {
    G4.worked(sc, '<em>Perimeter</em>: the length all the way around.', [box(draw(R64, L64, { hi: 1 })), box(draw(R64, L64, { hi: 2 })), box(draw(R64, L64, { hi: 4 }))],
      ['Start at a corner: 6 feet.', 'Go around the corner: 4 more.', 'All four sides: 6 + 4 + 6 + 4.'], 'Perimeter = every side added. <b>20 feet</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: opposite sides match', run: function (sc) {
    var p = rectP(8, 3);
    G4.worked(sc, 'Only <em>two</em> labels? No problem.', [box(draw(p, ['8' + FT, '3' + FT, null, null])), box(draw(p, ['8' + FT, '3' + FT, '8' + FT, '3' + FT])), box(draw(p, ['8' + FT, '3' + FT, '8' + FT, '3' + FT], { hi: 4 }))],
      ['A rectangle shows two sides.', 'Opposite sides match: 8 and 3 again.', '8 + 3 + 8 + 3 = 22.'], 'Opposite sides match. <b>22 feet</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: around or inside?', run: function (sc) {
    var p = rectP(5, 3), l = ['5' + FT, '3' + FT, '5' + FT, '3' + FT];
    G4.worked(sc, 'Around or <em>inside</em>?', [box(draw(p, l, { grid: true, hi: 4 })), box(draw(p, l, { grid: true })), box(draw(p, l, { grid: true, hi: 4 }))],
      ['The string goes around: 16 feet.', 'The squares fill the inside: 15.', 'String: perimeter. Squares: area.'], 'Perimeter goes <b>around</b>. Area fills <b>inside</b>.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: the missing side', run: function (sc) {
    var p = rectP(8, 5);
    G4.worked(sc, 'The string is 26 feet. <em>Find the side.</em>', [box(draw(p, ['8' + FT, '?', null, null])), box(draw(p, ['8' + FT, '?', null, null], { hi: 2 })), box(draw(p, ['8' + FT, '5' + FT, null, null], { hi: 2 }))],
      ['26 feet goes all the way around.', 'Half is 13: one long, one short side.', '13 − 8 = 5.'], 'Half the string, take away the long side. <b>5 feet</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add all four sides.', false];
    var it = I.rect([7, 5]); it.pay = '24 feet!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The string goes along every side.', true];
    PV.ask(sc, { kind: 'who', say: 'How much string goes around? Who\'s right?', show: box(draw(rectP(4, 3), ['4' + FT, '3' + FT, '4' + FT, '3' + FT], { grid: true })),
      opts: [{ name: 'Avi', say: '12 feet', pic: PIC.avi }, { name: 'Chaim', say: '14 feet', pic: PIC.chaim }, { name: 'Naftali', say: '7 feet', pic: PIC.naftali }], right: 1,
      why: '4 + 3 + 4 + 3 = <b>14 feet</b>. Avi counted the squares inside. Naftali added only two sides.', pay: 'Chaim went all the way around!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the sides first: 6.', true]; PV.ask(sc, I.ell(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Half the string first.', true]; PV.ask(sc, I.miss(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five gardens: all labels, two labels, a square with one label, an L, and a missing side */
  var GAR = [
    function () { var it = I.rect([9, 4]); it.say = 'The bean garden. How much string?'; return it; },
    function () { var it = I.two([7, 6]); it.say = 'The tomato garden. Opposite sides match.'; return it; },
    function () { return { kind: 'pad', n: 20, max: 2, say: 'The herb garden is a square. All sides are 5 feet.', show: box(draw(rectP(5, 5), ['5' + FT, null, null, null])), short: 'square 5', why: '5 + 5 + 5 + 5 = <b>20 feet</b>.' }; },
    function () { return { kind: 'pad', n: 30, max: 2, say: 'The corn garden has 6 sides. Add them all.', show: box(draw([[0, 0], [9, 0], [9, 3], [5, 3], [5, 6], [0, 6]], ['9' + FT, '3' + FT, '4' + FT, '3' + FT, '5' + FT, '6' + FT])), short: 'corn L', why: sum([9, 3, 4, 3, 5, 6]) }; },
    function () { return { kind: 'pad', n: 4, max: 2, say: 'The pumpkin garden used 22 feet. How long is the short side?', show: box(draw(rectP(7, 4), ['7' + FT, '?', null, null])), short: 'pumpkin', why: 'Half of 22 is 11. 11 − 7 = <b>4 feet</b>.' }; }
  ], NAME = ['Beans', 'Tomatoes', 'Herbs', 'Corn', 'Pumpkins'], gi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five gardens', run: function bigRun(sc) {
    var it = GAR[gi](), hd = G4.bigHead(PIC.scene, PIC.alt, 'String for five gardens.'); window.__big = { ask: true }; STAGE.item(); it.pay = NAME[gi] + ': ' + it.n + ' feet!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: NAME[gi], slip: it.n + ' feet' }); gi++; if (gi < GAR.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Chaim says the string is 15 feet. What went wrong?', show: '<div style="display:flex;align-items:center;justify-content:center;gap:14px"><img src="' + PIC.chaim + '" alt="Chaim" style="width:84px;height:84px;border-radius:50%;object-fit:cover">' + draw(rectP(5, 3), ['5' + FT, '3' + FT, null, null], { grid: true, w: 220 }) + '</div>',
      opts: ['He counted the squares inside.', 'He added only two sides.', 'Nothing. It is right.'], right: 0, n: 'squares inside',
      why: '15 is the squares inside: the area. The string goes around.', pay: 'Around, not inside!' }, 'learn', function () {
      var it = I.rect([5, 3]); it.say = 'Fix it. How much string goes around?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 54, max: 2, say: 'Multiply.', show: B('9 × 6 = ' + Q), short: '9 × 6', why: '9 × 6 = <b>54</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'Divide.', show: B('63 ÷ 7 = ' + Q), short: '63 ÷ 7', why: '7 × 9 = 63, so 63 ÷ 7 = <b>9</b>.' },
      { kind: 'pad', n: 35, max: 2, say: 'Mincha starts at 1:40. It ends at 2:15. How many minutes?', show: B('1:40 → 2:15'), short: '1:40 to 2:15', why: '1:40 to 2:00 is 20. Then 15 more: <b>35</b>.' },
      { kind: 'pad', n: 24, max: 2, say: 'A rug is 4 rows of 6 squares. How many squares?', show: B('4 rows of 6'), short: '4 rows of 6', why: '4 × 6 = <b>24</b> squares.' },
      I.rect()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Perimeter goes <em>all the way around</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your gardens', home: 'Walk around a table. Guess its perimeter.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g3-per3', skill: 'I can find the perimeter of a shape.', builds: 'Area: count the squares (Level 3)', grower: { label: 'Garden stakes', slots: 40 }, screens: S }); });
})();
