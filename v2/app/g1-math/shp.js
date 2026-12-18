/* v2/app/g1-math/shp.js: Level 1 Math, Lesson 23: shape rules (MATH.GEO.L02.01; the Grade 2 practice-book order: plane shapes, sides and corners, before polygons at Level 2, g2-math/geo1).
   I can name a shape by its sides and corners. Builds on Lesson 3 (count and color to 20).
   Story: building the sukkah; the boys find triangles, squares and rectangles in the walls, the mats and the frames.
   Models: the shape itself (trace: tap each side or corner to count it; shapes: tap the one that fits; dots: make a shape on a dot grid).
   The mistake taught head-on: a turned or skinny triangle is still a triangle (color, size and turning do not change a shape; sides and corners do).
   Big moment: five sukkah decorations built on dots. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, SHP = PV.SHP;
  var PIC = { scene: '/pics/core-math-geo0501-today.webp', alt: 'Two boys hold a big metal carpenter square against the corner of a sukkah wall',
    cover: '/pics/core-math-meas0401-today.webp', coverAlt: 'Boys lay square straw mats edge to edge to cover a sukkah floor',
    end: '/pics/craft-sticks-glued-frame.webp', endAlt: 'Wooden craft sticks glued together into a small square frame',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var NAME = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon' }, RECT = 'rectangle';
  /* every shape key with its name and side count */
  /* a square is also a rectangle, so a square is never offered as a wrong rectangle and 'rectangle' never as a wrong name for a square (no second right answer) */
  var K = { tri: [3, 'triangle'], tri2: [3, 'triangle'], tri3: [3, 'triangle'], sq: [4, 'square'], rect: [4, 'rectangle'], pent: [5, 'pentagon'], hex: [6, 'hexagon'] };
  var ANS = { 3: [[0, 0], [3, 0], [1, 2]], 4: [[0, 0], [3, 0], [3, 2], [0, 2]], 5: [[1, 0], [4, 0], [5, 2], [2, 3], [0, 2]], 6: [[1, 0], [3, 0], [4, 1], [3, 3], [1, 3], [0, 1]] };
  var BIG = function (k) { return '<div class="partbox" style="max-width:220px;margin:0 auto">' + PV.poly(SHP[k]) + '</div>'; };
  /* shapes side by side (worked steps), and a shape with its sides or corners numbered */
  var ROW = function (ks) { return '<div style="display:flex;gap:14px;justify-content:center">' + ks.map(function (k) { return '<div class="partbox" style="max-width:170px;flex:1;min-width:0;margin:0">' + PV.poly(SHP[k]).replace('<svg class="poly"', '<svg class="poly" style="width:100%;height:auto"') + '</div>'; }).join('') + '</div>'; };
  var MARK = function (k, what) { return '<div class="partbox" style="max-width:220px;margin:0 auto;pointer-events:none">' + PV.poly(SHP[k], { tap: what, marked: SHP[k].map(function (p, i) { return i; }) }) + '</div>'; };
  var trace = function (k, what) { var n = K[k][0]; return { kind: 'trace', what: what, pts: SHP[k], n: n + ' ' + what + 's', say: 'Tap each <em>' + what + '</em> to count it.', short: what + 's of a ' + K[k][1],
    why: 'A ' + K[k][1] + ' has <b>' + n + ' ' + what + 's</b>. Tap each one once.' }; };
  /* tap the shape that fits: a name, or a number of sides (each place is right sometimes: shuffled) */
  var find = function (k, bySides) { var n = K[k][0], pool = Object.keys(K).filter(function (x) { return K[x][1] !== K[k][1] && (!bySides || K[x][0] !== n) && !(K[k][1] === 'rectangle' && x === 'sq') && !(K[k][1] === 'square' && x === 'rect'); }).sort(function () { return Math.random() - .5; });
    var o = [k, pool[0]]; for (var i = 1; i < pool.length && o.length < 3; i++) if (K[pool[i]][1] !== K[pool[0]][1]) o.push(pool[i]);
    o.sort(function () { return Math.random() - .5; });
    return { kind: 'shapes', opts: o, right: o.indexOf(k), say: bySides ? 'Tap the shape with <em>' + n + ' sides</em>.' : 'Tap the <em>' + K[k][1] + '</em>.', short: 'find ' + K[k][1],
      why: 'A ' + K[k][1] + ' has <b>' + n + ' sides</b> and ' + n + ' corners. Count them.' }; };
  var dots = function (n, say) { return { kind: 'dots', n: n, ans: ANS[n], say: say || 'Make a shape with <em>' + n + ' corners</em>.', short: 'make ' + n + ' corners', why: 'Tap exactly <b>' + n + ' dots</b>, not three in a line.' }; };
  /* a square or a rectangle on dots: the stage checks the corners (like a page) and, for a square, 4 sides the same (review g1-math-f-2l: a 3-by-2 shape was taken as 'a square') */
  var SQ = [[1, 0], [3, 0], [3, 2], [1, 2]];
  var dshape = function (k, say) { var it = dots(4, say); it.shape = k;
    if (k === 'sq') { it.ans = SQ; it.why = 'A <b>square</b>: 4 sides, all the same length. Each corner is like the corner of a page.'; }
    else it.why = 'A <b>rectangle</b>: 4 sides. Each corner is like the corner of a page.';
    return it; };
  /* a still dot grid for teach (the same look as the dots kind): pts joined, dots on the shape red, a dot in a line gold */
  var DOTS = function (pts, mid) { var h = '<svg class="dotgrid" viewBox="-10 -10 240 160" style="width:100%;height:auto">';
    if (pts.length > 1) h += '<polygon points="' + pts.map(function (p) { return p[0] * 40 + ',' + p[1] * 40; }).join(' ') + '" fill="rgba(224,160,48,.35)" stroke="#3a2510" stroke-width="3" stroke-linejoin="round"/>';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) { var on = pts.some(function (p) { return p[0] === c && p[1] === r; }), m = mid && mid[0] === c && mid[1] === r;
      h += '<circle cx="' + c * 40 + '" cy="' + r * 40 + '" r="' + (m ? 11 : on ? 9 : 5) + '" fill="' + (m ? '#f0b429' : on ? '#e0452b' : '#6b5a48') + '"/>'; }
    return '<div class="partbox" style="max-width:260px;margin:0 auto">' + h + '</svg></div>'; };
  var name = function (k) { var n = K[k][0], opts = [K[k][1]], all = ['triangle', 'square', 'rectangle', 'pentagon', 'hexagon'].filter(function (x) { return x !== K[k][1] && !(K[k][1] === 'square' && x === 'rectangle'); }).sort(function () { return Math.random() - .5; });
    opts.push(all[0], all[1]);
    return G4.shuf({ kind: 'pick', say: 'What shape is it?', show: BIG(k), opts: opts, right: 0, n: K[k][1], short: 'name ' + K[k][1], why: 'Count: ' + n + ' sides, ' + n + ' corners. It is a <b>' + K[k][1] + '</b>.' }); };
  var KEYS = Object.keys(K), rk = function () { return KEYS[R(0, KEYS.length - 1)]; };
  var I = { ts: function () { return trace(rk(), 'side'); }, tc: function () { return trace(rk(), 'corner'); }, f: function () { return find(rk()); }, fs: function () { return find(['tri3', 'sq', 'pent', 'hex'][R(0, 3)], true); },
    d: function () { return dots([3, 4, 5, 6][R(0, 3)]); }, nm: function () { return name(rk()); } };
  var LEVELS = [
    { name: 'Level 1: count sides and corners', n: 4, gen: function (k) { return [I.ts, I.tc, I.f, I.ts][k](); } },
    { name: 'Level 2: name the shape', n: 4, gen: function (k) { return [I.nm, I.fs, I.tc, I.nm][k](); } },
    { name: 'Level 3: make the shape', n: 4, gen: function (k) { return [I.d, I.f, I.d, I.nm][k](); } }
  ];
  var checkSet = function () { return [I.nm(), I.ts(), I.f(), I.d(), I.tc(), I.fs()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The sukkah', run: function (sc) {
    PV.show(sc, STAGE.say('Shapes in the <em>sukkah</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The boys build the sukkah.</p><p>The walls have corners.</p><p>The mats are squares.</p></div></div>' +
      '<div class="hpoint"><span>The point</span>A shape is named by its sides and corners.</div>');
    PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The sukkah', run: function (sc) {
    var it = trace('sq', 'side'); it.say = 'A straw mat. Tap each <em>side</em>.'; it.pay = '4 sides!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! What is 3 + 3?', show: G1M.big('3 + 3 = ?'), short: '3 + 3', why: 'A double: 3 + 3 = <b>6</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Warm-up! What is 2 + 2?', show: G1M.big('2 + 2 = ?'), short: '2 + 2', why: 'A double: 2 + 2 = <b>4</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: sides and corners', run: function (sc) {
    G4.worked(sc, 'Meet <em>sides</em> and <em>corners</em>.', [MARK('tri', 'side'), MARK('tri', 'corner'), BIG('tri') + G1M.big('3 sides, 3 corners')],
      ['A side is a straight line.', 'A corner is where two sides meet.', 'This shape has 3 of each. It is a triangle.'], 'Count the sides and the corners. They name the shape.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: four sides', run: function (sc) {
    G4.worked(sc, 'Two shapes with <em>4 sides</em>.', [ROW(['sq']), ROW(['sq', 'rect'])],
      ['A square: 4 sides, all the same length.', 'A rectangle: 4 sides, two long and two short.'], 'Both have 4 sides. Each corner is like the corner of a page.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: still a triangle', run: function (sc) {
    G4.worked(sc, 'Turn it. Is it <em>still</em> a triangle?', [ROW(['tri']), ROW(['tri', 'tri2']), ROW(['tri', 'tri2', 'tri3'])],
      ['A triangle that points up.', 'Turned: still 3 sides, 3 corners.', 'Skinny: still 3 sides, 3 corners.'], 'Turning, size and color do not change a shape.');
  } });
  /* the dot grid before he first uses it in we4 (review g1-math-f-2l, point 3) */
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: shapes on dots', run: function (sc) {
    G4.worked(sc, 'Make a shape on <em>dots</em>.', [DOTS([[0, 0], [3, 0], [1, 2]]) + G1M.big('3 dots, 3 corners'), DOTS([[0, 0], [2, 0], [4, 0], [2, 2]], [2, 0]) + G1M.big('Still 3 corners'), DOTS([[1, 0], [3, 0], [3, 2], [1, 2]]) + G1M.big('4 dots, 4 corners')],
      ['Tap one dot for each corner. Then Check.', 'Three dots in a line make one side. The middle dot is not a corner.', 'A square: 4 sides, all the same length.'], 'One dot for each corner. Dots in a line make one side.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap each corner once.', false];
    var it = trace('hex', 'corner'); it.pay = '6 corners! A hexagon.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the sides.', true];
    PV.ask(sc, { kind: 'who', say: 'Is this a triangle?', show: BIG('tri2'),
      opts: [{ name: 'Avi', say: 'No. It has 4 sides.', pic: PIC.avi }, { name: 'Dovid', say: 'No. It is turned over.', pic: PIC.dovid }, { name: 'Eli', say: 'Yes. 3 sides, 3 corners.', pic: PIC.eli }], right: 2,
      why: 'It has 3 sides and 3 corners, so it is a <b>triangle</b>. Turning does not change it. Avi counted wrong.', pay: 'Still a triangle!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two long sides, two short sides.', true]; PV.ask(sc, find('rect'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap 3 dots, not in a line.', true]; PV.ask(sc, dots(3), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five decorations for the sukkah, made on dots */
  var ORD = [[3, 'a triangle flag'], [4, 'a square picture', 'sq'], [6, 'a hexagon star box'], [4, 'a rectangle sign', 'rect'], [5, 'a pentagon lantern']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Decorations', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five decorations. Make each shape.'); window.__big = { ask: true }; STAGE.item();
    var txt = (oi + 1) + ': make ' + o[1] + ', ' + o[0] + ' corners.', it = o[2] ? dshape(o[2], txt) : dots(o[0], txt); it.pay = o[0] + ' corners. Hang it up!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Decoration ' + (oi + 1), slip: o[1] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says this. What went wrong?', show: BIG('tri3') + G4.oopsShow(PIC.dovid, 'Dovid', 'It is not a triangle. It is skinny.'),
      opts: ['Skinny is still a triangle.', 'Nothing. It is right.', 'It has 4 sides.'], right: 0, n: 'still a triangle',
      why: 'It has 3 sides and 3 corners. Size does not change a shape.', pay: 'Sides and corners name it!' }, 'learn', function () {
      var it = trace('tri3', 'side'); it.say = 'Fix it. Tap each <em>side</em>.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(3, 10), a = R(11, 18), b = R(2, 9), t = R(5, 10), c = R(1, t - 1);
    G4.mixed(sc, [
      { kind: 'units', n: n, say: 'Lay cubes under the rope. How long?', short: 'rope ' + n, why: 'Cubes end to end, no gaps: <b>' + n + ' cubes</b>.' },
      I.nm(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'story', say: 'Read it. Add or take away?', lines: ['Eli has ' + a + ' nuts.', 'He gives ' + b + ' away.', 'How many are <b>left</b>?'], op: '-', a: a, b: b, n: a - b, whyOp: '"Left" means take away: −.', why: a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' },
      { kind: 'pad', n: t - c, max: 2, say: 'What number makes it true?', show: G1M.big(t + ' = ' + c + ' + ?'), short: t + ' = ' + c + ' + ?', why: c + ' and <b>' + (t - c) + '</b> more make ' + t + '.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can name <em>shapes</em> by sides and corners!', pic: PIC.end, alt: PIC.endAlt, title: 'The sukkah', home: 'Find a square and a rectangle at home.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-shp', skill: 'I can name a shape by its sides and corners.', builds: 'Level 1, Lesson 3: count and color to 20', grower: { label: 'Shapes', slots: 40 }, screens: S }); });
})();
