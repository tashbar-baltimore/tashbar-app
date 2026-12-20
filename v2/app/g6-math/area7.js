/* v2/app/g6-math/area7.js: Level 6 Math, area of parallelograms, triangles, trapezoids and circles (MATH.GEO.L07.01 on the map; 6.G.A.1, 7.G.B.4).
   I can find the area of a parallelogram, a triangle, a trapezoid and a circle. Builds on g4-math area5 (area of a rectangle: length × width).
   Story: woodshop: the boys cut shapes for a shtender.
   Model: cut and move: a parallelogram's corner moves over to make a rectangle (base × height); a triangle is half of one;
   a trapezoid is the average of its two bases times the height; a circle is 3.14 × radius × radius.
   Kinds: pick (which rule finds this shape's area: base × height for a parallelogram, ÷ 2 for a triangle, 3.14 × r × r for a circle), pad (each area, with the point for a half or a circle;
   a missing height), who. Torah Math: the Aron's base (2½ by 1½ amos, Shemos 25:10), the Shulchan's top (2 by 1 amos, Shemos 25:23),
   the round Yam of Shlomo (10 amos across, Melachim I 7:23).
   Two-right test (PROMPT-V6 section 4): the rule pick never offers the trapezoid rule (it also fits a parallelogram, a second right),
   only rules that fit one shape each; the slant side is always labelled and is never the height.
   Mistake met head-on: a parallelogram's area as base × slant side. Big moment: the shtender, five pieces. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/carpenter-tool-chest.webp', alt: 'A wooden tool chest with a saw, a wood plane and a hammer on top',
    yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', avrumi: '/pics/core-c45-cast-avrumi.webp' };
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  var TR = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15], [12, 9, 15]];   /* offset, height, slant: whole numbers */
  var txt = function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" font-size="15" font-weight="800" text-anchor="' + (a || 'middle') + '" fill="#3a2510">' + s + '</text>'; };
  var dash = function (x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#e0452b" stroke-width="2.5" stroke-dasharray="6 4"/>'; };
  var wrap = function (lab, h) { return '<div style="text-align:center" data-shape="' + lab + '"><svg width="300" height="176" viewBox="0 0 300 176" role="img" aria-label="' + lab + '">' + h + '</svg></div>'; };
  var fill = 'fill="#f6d79a" stroke="#7a4a12" stroke-width="3"';
  /* a parallelogram: base b, height h, slant s (offset o) */
  var para = function (b, o, h, s) { var k = Math.min(230 / (b + o), 120 / h), X = 30, Y = 140, P = [[X, Y], [X + b * k, Y], [X + (b + o) * k, Y - h * k], [X + o * k, Y - h * k]];
    return wrap('parallelogram: base ' + b + ', height ' + h + ', slant side ' + s, '<polygon points="' + P.map(function (p) { return p.join(','); }).join(' ') + '" ' + fill + '/>' + dash(P[3][0], P[3][1], P[3][0], Y) +
      txt((P[0][0] + P[1][0]) / 2, Y + 22, b + ' in') + txt(P[3][0] + 6, (Y + P[3][1]) / 2 + 5, h + ' in', 'start') + txt((P[1][0] + P[2][0]) / 2 + 10, (P[1][1] + P[2][1]) / 2, s + ' in', 'start')); };
  /* a triangle: base b, height h, apex over the point at offset o from the left; one slant side labelled */
  var tri = function (b, o, h, s) { var k = Math.min(230 / Math.max(b, o), 120 / h), X = 30, Y = 140, A = [X + o * k, Y - h * k];
    return wrap('triangle: base ' + b + ', height ' + h + ', slant side ' + s, '<polygon points="' + X + ',' + Y + ' ' + (X + b * k) + ',' + Y + ' ' + A.join(',') + '" ' + fill + '/>' + dash(A[0], A[1], A[0], Y) +
      txt(X + b * k / 2, Y + 22, b + ' in') + txt(A[0] + 6, (Y + A[1]) / 2 + 18, h + ' in', 'start') + txt((X + A[0]) / 2 - 8, (Y + A[1]) / 2, s + ' in', 'end')); };
  /* a trapezoid: bottom b, top a, height h (left side straight up) */
  var trap = function (a, b, h) { var k = Math.min(230 / b, 110 / h), X = 30, Y = 140;
    return wrap('trapezoid: top ' + a + ', bottom ' + b + ', height ' + h, '<polygon points="' + X + ',' + Y + ' ' + (X + b * k) + ',' + Y + ' ' + (X + a * k) + ',' + (Y - h * k) + ' ' + X + ',' + (Y - h * k) + '" ' + fill + '/>' +
      dash(X + 8, Y - h * k, X + 8, Y) + txt(X + b * k / 2, Y + 22, b + ' in') + txt(X + a * k / 2, Y - h * k - 8, a + ' in') + txt(X + 14, Y - h * k / 2 + 5, h + ' in', 'start')); };
  /* a circle with its radius or its diameter drawn */
  var circ = function (v, dia) { var c = 'cx="150" cy="86" r="70"';
    return wrap('circle: ' + (dia ? 'diameter ' : 'radius ') + v, '<circle ' + c + ' ' + fill + '/>' + dash(dia ? 80 : 150, 86, 220, 86) + '<circle cx="150" cy="86" r="4" fill="#3a2510"/>' + txt(dia ? 150 : 185, 78, v + ' in')); };
  var RULES = ['base × height', 'base × height ÷ 2', '3.14 × radius × radius'];
  var pd = function () { var t = TR[R(0, TR.length - 1)]; return { o: t[0], h: t[1], s: t[2], b: R(Math.max(4, t[0] - 2), 14) }; };
  var I = {
    /* which rule finds this area? */
    rule: function () { var w = R(0, 2), g = pd(), show;
      if (w === 0) show = para(g.b, g.o, g.h, g.s);
      else if (w === 1) show = tri(g.b + g.o, g.o, g.h, g.s);
      else show = circ(R(2, 9), false);
      return G4.shuf({ kind: 'pick', say: 'Which rule finds its area?', show: show, opts: RULES.slice(), right: w, n: RULES[w], short: ['parallelogram', 'triangle', 'circle'][w] + ' rule',
        why: ['A parallelogram moves into a rectangle: <b>base × height</b>.', 'A triangle is half a parallelogram: <b>base × height ÷ 2</b>.', 'A circle: <b>3.14 × radius × radius</b>.'][w] }); },
    para: function () { var g = pd();
      return { kind: 'pad', n: g.b * g.h, max: 3, say: 'What is the area in square inches?', show: para(g.b, g.o, g.h, g.s), short: 'parallelogram ' + g.b + ' × ' + g.h,
        why: 'Base × height (not the slant side): ' + g.b + ' × ' + g.h + ' = <b>' + g.b * g.h + '</b>.' }; },
    tri: function () { var g = pd(), b = g.b + g.o, A = b * g.h / 2;
      return { kind: 'pad', n: A, max: 4, dec: A % 1 !== 0, say: 'What is the area in square inches?', show: tri(b, g.o, g.h, g.s), short: 'triangle ' + b + ', ' + g.h,
        why: b + ' × ' + g.h + ' ÷ 2 = <b>' + A + '</b>.' }; },
    trap: function () { var a = R(2, 9), b = a + R(2, 7), h = R(2, 9), A = (a + b) * h / 2;
      return { kind: 'pad', n: A, max: 4, dec: A % 1 !== 0, say: 'What is the area in square inches?', show: trap(a, b, h), short: 'trapezoid ' + a + ', ' + b + ', ' + h,
        why: '(' + a + ' + ' + b + ') ÷ 2 = ' + (a + b) / 2 + '. ' + (a + b) / 2 + ' × ' + h + ' = <b>' + A + '</b>.' }; },
    circle: function () { var r = R(1, 10), dia = R(0, 1), A = r2(3.14 * r * r);
      return { kind: 'pad', n: A, max: 5, dec: true, say: 'Area in square inches? Use 3.14.', show: circ(dia ? 2 * r : r, dia), short: (dia ? 'diameter ' + 2 * r : 'radius ' + r),
        why: (dia ? 'Radius is half: ' + r + '. ' : '') + '3.14 × ' + r + ' × ' + r + ' = <b>' + A + '</b>.' }; },
    /* a missing height from the area */
    missing: function () { var b = R(3, 12), h = R(2, 12), tri = R(0, 1), A = tri ? b * h / 2 : b * h; if (A % 1) return I.missing();
      return { kind: 'pad', n: h, max: 2, say: 'What is the height?', show: '<div class="tstory">A ' + (tri ? 'triangle' : 'parallelogram') + ' has a base of ' + b + ' in. Its area is ' + A + ' square inches.</div>', short: 'missing height',
        why: tri ? A + ' × 2 = ' + 2 * A + '. ' + 2 * A + ' ÷ ' + b + ' = <b>' + h + '</b>.' : A + ' ÷ ' + b + ' = <b>' + h + '</b>.' }; },
    /* Torah Math: the Aron, the Shulchan, the Yam of Shlomo */
    aron: function () { var c = R(0, 2);
      if (c === 0) return { kind: 'pad', n: 3.75, max: 3, dec: true, say: 'What is the area of its base?', show: '<div class="tstory">The Aron was 2½ amos long and 1½ amos wide.</div>', short: 'Aron', why: '2.5 × 1.5 = <b>3.75</b> square amos.' };
      if (c === 1) return { kind: 'pad', n: 2, max: 2, say: 'What is the area of its top?', show: '<div class="tstory">The Shulchan was 2 amos long and 1 amah wide.</div>', short: 'Shulchan', why: '2 × 1 = <b>2</b> square amos.' };
      return { kind: 'pad', n: 78.5, max: 3, dec: true, say: 'Area of its top? Use 3.14.', show: '<div class="tstory">Shlomo\'s Yam was round, 10 amos across.</div>', short: 'Yam', why: 'Radius is half: 5. 3.14 × 5 × 5 = <b>78.5</b> square amos.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: parallelograms and triangles', n: 6, gen: function (k) { return [I.rule, I.para, I.tri, I.para, I.rule, I.tri][k](); } },
    { name: 'Level 2: trapezoids', n: 6, gen: function (k) { return [I.trap, I.tri, I.rule, I.trap, I.missing, I.para][k](); } },
    { name: 'Level 3: circles', n: 6, gen: function (k) { return [I.circle, I.aron, I.circle, I.trap, I.missing, I.circle][k](); } }
  ];
  var checkSet = function () { return [I.rule(), I.para(), I.tri(), I.trap(), I.circle(), I.missing()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Woodshop', run: function (sc) {
    PV.show(sc, STAGE.say('Woodshop: build a <em>shtender</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>We cut a slanted piece for the shtender.</p><p>It is a parallelogram.</p><p>How much wood does it take?</p></div></div>');
    PV.next('Let\'s find it');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Woodshop', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How many square inches of wood?', show: para(6, 3, 4, 5), opts: ['30', '24', '12'], right: 1, n: '24',
      why: 'Move the corner over: a 6 by 4 rectangle. 6 × 4 = <b>24</b>.', pay: '24 square inches!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 56, max: 2, say: 'Warm-up! Area of a 7 by 8 rectangle?', show: B('7 × 8 = <span style="color:#e0452b">?</span>'), short: '7 × 8', why: '7 × 8 = <b>56</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3.75, max: 3, dec: true, say: 'Warm-up! Multiply.', show: B('2.5 × 1.5 = <span style="color:#e0452b">?</span>'), short: '2.5 × 1.5', why: '25 × 15 = 375. Two places: <b>3.75</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the parallelogram', run: function (sc) {
    G4.worked(sc, 'Move the corner to make a <em>rectangle</em>.', [para(6, 3, 4, 5), B('Cut off the corner. Move it over.'), B('A 6 by 4 rectangle'), B('6 × 4 = 24')],
      ['Base 6, height 4, slant 5.', 'The corner fills the other end.', 'Now it is a rectangle.', 'Base × height. Not the slant!'], 'Parallelogram: base × height.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the triangle', run: function (sc) {
    G4.worked(sc, 'A triangle is <em>half</em> a parallelogram.', [tri(12, 8, 6, 10), B('Two of them make a parallelogram'), B('12 × 6 = 72'), B('72 ÷ 2 = 36')],
      ['Base 12, height 6.', 'Two triangles fit together.', 'The parallelogram is 72.', 'Half of it: 36.'], 'Triangle: base × height ÷ 2.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the trapezoid', run: function (sc) {
    G4.worked(sc, 'A trapezoid: <em>average</em> the two bases.', [trap(4, 8, 5), B('(4 + 8) ÷ 2 = 6'), B('6 × 5 = 30')],
      ['Top 4, bottom 8, height 5.', 'The average base is 6.', 'Times the height: 30.'], 'Average the bases, times the height.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: the circle', run: function (sc) {
    G4.worked(sc, 'A circle: 3.14 × <em>radius</em> × radius.', [circ(3, false), B('3.14 × 3 × 3'), B('3.14 × 9 = 28.26'), circ(6, true)],
      ['The radius is 3.', 'Radius times radius: 9.', 'The area is 28.26.', 'Across is 6? The radius is 3.'], 'Use the radius, not the line across.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Base × height. Skip the slant.', false];
    PV.ask(sc, { kind: 'pad', n: 80, max: 3, say: 'What is the area in square inches?', show: para(10, 6, 8, 10), short: 'parallelogram 10, 8', why: '10 × 8 = <b>80</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['A triangle is half.', true];
    PV.ask(sc, { kind: 'who', say: 'Area of this triangle? Who\'s right?', show: tri(12, 8, 6, 10),
      opts: [{ name: 'Dovid', say: '12 × 6 = 72', pic: PIC.dovid }, { name: 'Yehuda', say: '12 × 6 ÷ 2 = 36', pic: PIC.yehuda }, { name: 'Binyamin', say: '12 × 10 ÷ 2 = 60', pic: PIC.binyamin }], right: 1,
      why: 'Base × height ÷ 2: 12 × 6 ÷ 2 = <b>36</b>. Dovid forgot the half. Binyamin used the slant side.', pay: 'Yehuda took half!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Average the top and bottom.', true]; PV.ask(sc, I.trap(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the radius first.', true]; PV.ask(sc, I.circle(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the shtender: five pieces */
  var MY = [
    { kind: 'pad', n: 108, max: 3, say: 'Piece 1: the slanted top. Area?', show: para(12, 12, 9, 15), short: 'top', why: '12 × 9 = <b>108</b>.', pay: '108!' },
    { kind: 'pad', n: 60, max: 3, say: 'Piece 2: a side. Area?', show: trap(5, 10, 8), short: 'side', why: '(5 + 10) ÷ 2 = 7.5. 7.5 × 8 = <b>60</b>.', pay: '60!' },
    { kind: 'pad', n: 60, max: 3, say: 'Piece 3: the other side. Area?', show: trap(5, 10, 8), short: 'other side', why: 'The same as piece 2: <b>60</b>.', pay: '60!' },
    { kind: 'pad', n: 30, max: 3, say: 'Piece 4: a brace. Area?', show: tri(10, 8, 6, 10), short: 'brace', why: '10 × 6 ÷ 2 = <b>30</b>.', pay: '30!' },
    { kind: 'pad', n: 12.56, max: 4, dec: true, say: 'Piece 5: a round knob. Use 3.14.', show: circ(4, true), short: 'knob', why: 'Radius 2. 3.14 × 2 × 2 = <b>12.56</b>.', pay: '12.56!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The shtender', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Cut five pieces for the shtender.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Piece ' + (mi + 1), slip: String(MY[mi].n) }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: para(8, 3, 4, 5) + G4.oopsShow(PIC.avrumi, 'Avrumi', '8 × 5 = 40 ?'),
      opts: ['He used the slant side. Use the height, 4.', 'He should divide by 2.', 'Nothing. It is right.'], right: 0, n: 'slant side',
      why: 'The height goes straight up: 4. 8 × 4 = 32.', pay: 'The height is straight up!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 32, max: 2, say: 'Fix it. What is the area?', show: para(8, 3, 4, 5), short: 'fix', why: '8 × 4 = <b>32</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 9, max: 2, say: 'What is the median?', show: '<div class="tstory">Mishnayos learned: 12, 4, 9, 15, 6.</div>', short: 'median', why: '4, 6, 9, 12, 15. The middle: <b>9</b>.' },
      { kind: 'pad', n: 18, max: 2, say: 'Find 25% of 72.', show: B('25% of 72 = <span style="color:#e0452b">?</span>'), short: '25% of 72', why: '72 ÷ 4 = <b>18</b>.' },
      { kind: 'pad', n: 35, max: 2, say: 'Change it to a percent.', show: B('7/20 = <span style="color:#e0452b">?</span>%'), short: '7/20 to %', why: '7/20 = 35/100 = <b>35%</b>.' },
      { kind: 'pad', n: 6, max: 2, say: 'Solve. What is n?', show: B('n ÷ 3 = 2'), short: 'n ÷ 3 = 2', why: '2 × 3 = <b>6</b>.' },
      I.tri()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Base × <em>height</em>, straight up.', pic: PIC.scene, alt: PIC.alt, title: 'Your shtender', home: 'Find a triangle at home. Measure it. Find its area.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-area7', skill: 'I can find the area of a parallelogram, a triangle, a trapezoid and a circle.', builds: 'Level 4: area of a rectangle', grower: { label: 'Pieces cut', slots: 40 }, screens: S }); });
})();
