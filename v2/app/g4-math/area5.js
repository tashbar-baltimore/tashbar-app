/* v2/app/g4-math/area5.js: Level 4 Math, area and perimeter rules for any rectangle
   (program.json Level 4 "Area and perimeter", MATH.MEAS.L05.02; 4.MD.A.3).
   I can use the area and perimeter rules for any rectangle, and find a missing side.
   Builds on g3-math/per3 (perimeter: add every side) and area by counting squares (Level 3).
   Story: Abba and the boys fix up the patio: a rug covers it (area), a little fence goes around it (perimeter).
   Model: a rectangle drawn to its own lengths, with its labels; square feet shown as a faint grid when the lesson teaches area.
   Kinds: pad (area = length × width; perimeter = 2 lengths + 2 widths; a missing side from the area or the perimeter), pick (which number answers
   the job: area, perimeter or the two sides added), pick (two rugs with the same area: which needs more trim), who.
   Two-right test: the 'which number' choices are the area, the perimeter and length + width, and rectangles where two of them are equal
   (4 × 4, 3 × 6) are never drawn; the two rugs always have different perimeters; missing sides come from whole sides.
   Mistake met head-on: perimeter = length + width (only two sides). Big moment: the patio job, five steps. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-meas0502-today.webp', alt: 'A father unrolls a rug on a patio while two boys set up a small picket fence',
    end: '/pics/garden-with-wooden-fence.webp', ealt: 'A green garden with a wooden fence around it',
    shmuli: '/pics/core-f-cast-shmuli.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  /* a rectangle l by w drawn to scale; o.grid: faint unit squares; o.lq / o.wq: a ? in place of that side's label */
  var rect = function (l, w, o) { o = o || {}; var s = Math.min(230 / l, 130 / w), W = l * s, H = w * s, x0 = 40, y0 = 14;
    var h = '<svg viewBox="0 0 ' + (W + 80) + ' ' + (H + 50) + '" style="width:' + Math.round(W + 80) + 'px;max-width:' + (o.small ? 42 : 86) + 'vw;height:auto" role="img" aria-label="a rectangle ' + l + ' by ' + w + '">';
    h += '<rect x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + H + '" fill="#f6e3b8" stroke="#3a2510" stroke-width="3"/>';
    if (o.grid) { for (var i = 1; i < l; i++) h += '<line x1="' + (x0 + i * s) + '" y1="' + y0 + '" x2="' + (x0 + i * s) + '" y2="' + (y0 + H) + '" stroke="#b98a4a" stroke-width="1"/>';
      for (var j = 1; j < w; j++) h += '<line x1="' + x0 + '" y1="' + (y0 + j * s) + '" x2="' + (x0 + W) + '" y2="' + (y0 + j * s) + '" stroke="#b98a4a" stroke-width="1"/>'; }
    var lab = function (x, y, t) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="17" font-weight="800" fill="' + (t === '?' ? '#e0452b' : '#2a1a08') + '" font-family="inherit">' + t + '</text>'; };
    h += lab(x0 + W / 2, y0 + H + 26, o.lq ? '?' : l + ' ft') + lab(x0 - 20, y0 + H / 2 + 6, o.wq ? '?' : w + ' ft');
    return '<div style="text-align:center">' + h + '</svg></div>'; };
  /* sides where area, perimeter and l + w are three different numbers, l > w */
  var sides = function (maxL) { for (;;) { var l = R(3, maxL || 12), w = R(2, l - 1); if (l * w !== 2 * (l + w) && l * w !== l + w) return [l, w]; } };
  var I = {
    area: function (p) { p = p || sides(); var l = p[0], w = p[1];
      return { kind: 'pad', n: l * w, max: 3, say: 'Find the area.', show: rect(l, w) + B(Q + ' square feet'), short: 'area ' + l + ' × ' + w,
        why: 'Area = length × width. ' + l + ' × ' + w + ' = <b>' + l * w + '</b> square feet.' }; },
    peri: function (p) { p = p || sides(); var l = p[0], w = p[1];
      return { kind: 'pad', n: 2 * (l + w), max: 2, say: 'Find the perimeter.', show: rect(l, w) + B(Q + ' feet'), short: 'perimeter ' + l + ' × ' + w,
        why: 'Every side: ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = <b>' + 2 * (l + w) + '</b> feet.' }; },
    /* the job decides: cover it (area) or go around it (perimeter) */
    job: function (k) { k = k || PV.pick(['rug', 'fence', 'tiles', 'trim']); var p = sides(9), l = p[0], w = p[1], A = l * w, P = 2 * (l + w), cover = k === 'rug' || k === 'tiles';
      var say = { rug: 'A rug covers the patio. How many square feet?', fence: 'A fence goes around it. How many feet?', tiles: 'Tiles cover the floor. How many square feet?', trim: 'Trim goes around the rug. How many feet?' }[k];
      return { kind: 'pick', say: say, show: rect(l, w), opts: cover ? [String(A), String(P), String(l + w)] : [String(P), String(A), String(l + w)], right: 0, n: String(cover ? A : P), short: k + ' ' + l + ' × ' + w,
        why: cover ? 'Covering is area: ' + l + ' × ' + w + ' = <b>' + A + ' square feet</b>.' : 'Going around is perimeter: ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = <b>' + P + ' feet</b>.' }; },
    /* a missing side from the area */
    sideA: function () { var p = sides(), l = p[0], w = p[1];
      return { kind: 'pad', n: l, max: 2, say: 'The area is ' + l * w + ' square feet. Find the missing side.', show: rect(l, w, { lq: true }), short: 'area ' + l * w + ', side ' + w,
        why: '? × ' + w + ' = ' + l * w + '. ' + l * w + ' ÷ ' + w + ' = <b>' + l + '</b>.' }; },
    /* a missing side from the perimeter */
    sideP: function () { var p = sides(), l = p[0], w = p[1], P = 2 * (l + w);
      return { kind: 'pad', n: l, max: 2, say: 'The perimeter is ' + P + ' feet. Find the missing side.', show: rect(l, w, { lq: true }), short: 'perimeter ' + P + ', side ' + w,
        why: 'Two widths: ' + w + ' + ' + w + ' = ' + 2 * w + '. ' + P + ' − ' + 2 * w + ' = ' + 2 * l + ' for two lengths. Half: <b>' + l + '</b>.' }; },
    /* two rugs, the same area: which needs more trim */
    trim: function () { var ps = PV.pick([[24, [4, 6], [3, 8]], [36, [6, 6], [4, 9]], [12, [3, 4], [2, 6]], [18, [3, 6], [2, 9]], [20, [4, 5], [2, 10]], [30, [5, 6], [3, 10]]]),
        turn = !R(0, 3), a = turn ? ps[2] : ps[1], b = turn ? [ps[2][1], ps[2][0]] : ps[2], Pa = 2 * (a[0] + a[1]), Pb = 2 * (b[0] + b[1]), more = Pa > Pb ? a : b;
      return { kind: 'pick', say: 'Both rugs are ' + ps[0] + ' square feet. Which needs more trim?', show: '<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">' + rect(a[0], a[1], { small: true }) + rect(b[0], b[1], { small: true }) + '</div>',
        opts: [a.join(' by '), b.join(' by '), 'The same'], right: Pa === Pb ? 2 : Pa > Pb ? 0 : 1, n: Pa === Pb ? 'the same' : more.join(' by '), short: 'trim ' + ps[0],
        why: Pa === Pb ? 'It is the same rug, turned: ' + Pa + ' ft around each. <b>The same</b>.' : a.join(' by ') + ': ' + Pa + ' ft around. ' + b.join(' by ') + ': ' + Pb + ' ft around. Same area, different perimeter: <b>' + more.join(' by ') + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: area and perimeter', n: 6, gen: function (k) { return [I.area, I.peri, I.area, I.peri, I.job, I.area][k](); } },
    { name: 'Level 2: which one?', n: 6, gen: function (k) { return [function () { return I.job('fence'); }, function () { return I.job('rug'); }, I.peri, function () { return I.job(); }, I.area, I.trim][k](); } },
    { name: 'Level 3: a missing side', n: 6, gen: function (k) { return [I.sideA, I.sideP, I.trim, I.sideA, function () { return I.job(); }, I.sideP][k](); } }
  ];
  var checkSet = function () { return [I.area(), I.peri(), I.job(), I.sideA(), I.sideP(), I.trim()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The patio', run: function (sc) {
    PV.show(sc, STAGE.say('A new <em>rug</em> and a little <em>fence</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The patio is 8 ft by 5 ft.</p><p>The rug covers it.</p><p>The fence goes around it.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The patio', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'The fence goes around. How many feet?', show: rect(8, 5), opts: ['26', '40', '13'], right: 0, n: '26', short: 'fence 8 × 5',
      why: 'Around: 8 + 5 + 8 + 5 = <b>26 feet</b>. 40 covers it; that is the rug.', pay: '26 feet of fence!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! Count the squares.', show: rect(4, 3, { grid: true }), short: 'count 4 × 3', why: '3 rows of 4: <b>12</b> squares.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 14, max: 2, say: 'Warm-up! Add every side.', show: rect(4, 3), short: 'around 4 × 3', why: '4 + 3 + 4 + 3 = <b>14</b> feet.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the area rule', run: function (sc) {
    G4.worked(sc, 'Area: the squares that <em>cover</em> it.', [rect(6, 4, { grid: true }), rect(6, 4, { grid: true }), rect(6, 4)],
      ['4 rows of 6 squares.', '4 × 6 = 24. No counting!', 'Area = length × width.'], 'Area = length × width = <b>24 square feet</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the perimeter rule', run: function (sc) {
    G4.worked(sc, 'Perimeter: the way <em>around</em> it.', [rect(6, 4), B('6 + 4 + 6 + 4'), B('2 × 6 + 2 × 4 = 20')],
      ['A rectangle has 4 sides.', 'Two lengths, two widths.', 'Double each, then add.'], 'Perimeter = 2 lengths + 2 widths = <b>20 feet</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a missing side', run: function (sc) {
    G4.worked(sc, 'The area is 35. One side is 5. <em>The other?</em>', [rect(7, 5, { lq: true }), B('? × 5 = 35'), B('35 ÷ 5 = 7')],
      ['The area rule, with a gap.', 'What times 5 makes 35?', 'Divide: 7 feet.'], 'Use the rule backward: <b>7 feet</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Length times width.', true]; PV.ask(sc, I.area(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['A fence goes all the way around.', true];
    PV.ask(sc, { kind: 'who', say: 'A 6 by 4 garden. How much fence?', show: rect(6, 4),
      opts: [{ name: 'Avi', say: '24 ft. 6 × 4.', pic: PIC.avi }, { name: 'Naftali', say: '10 ft. 6 + 4.', pic: PIC.naftali }, { name: 'Shmuli', say: '20 ft. 6 + 4 + 6 + 4.', pic: PIC.shmuli }], right: 2,
      why: 'A fence goes around all 4 sides: <b>20 feet</b>. Avi found the area. Naftali went around only half.', pay: 'Shmuli went all the way around!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Cover it, or go around it?', true]; PV.ask(sc, I.job(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['What times the side makes the area?', true]; PV.ask(sc, I.sideA(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the patio job: five steps */
  var ORD = [
    ['The rug', function () { var it = I.area(); it.say = 'The rug. Find the area.'; return it; }],
    ['The fence', function () { var it = I.peri(); it.say = 'The fence. Find the perimeter.'; return it; }],
    ['The tiles', function () { return I.job('tiles'); }],
    ['The flower bed', function () { var it = I.sideA(); return it; }],
    ['The trim', function () { return I.trim(); }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The patio job', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five jobs on the patio.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': done!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid got 8 feet of fence. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '5 by 3: 5 + 3 = 8 ft ?'),
      opts: ['He added only two sides. A rectangle has four.', 'He should multiply: 15 feet.', 'He should take away: 2 feet.'], right: 0, n: 'added only two sides',
      why: 'The fence goes around all 4 sides: 5 + 3 + 5 + 3 = 16. 15 is the area.', pay: 'All four sides!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 16, max: 2, say: 'Fix it. Find the perimeter.', show: rect(5, 3), short: 'perimeter 5 × 3', why: '5 + 3 + 5 + 3 = <b>16</b> feet.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 40, max: 2, say: 'Change it all to inches.', show: B('3 ft 4 in = ' + Q + ' in'), short: '3 ft 4 in', why: '3 × 12 = 36. 36 + 4 = <b>40</b>.' },
      { kind: 'pad', n: 2.75, max: 3, dec: true, say: 'Take away.', show: B('4.5 − 1.75 = ' + Q), short: '4.5 − 1.75', why: '4.50 − 1.75 = <b>2.75</b>.' },
      I.area(),   /* today's skill in the mixed review (MISTAKES 7) */
      I.peri(),
      { kind: 'pick', say: 'Which is not equal to 2/3?', opts: ['3/4', '4/6', '6/9'], right: 0, n: '3/4', short: 'not 2/3', why: '4/6 and 6/9 multiply 2/3 by 2 and 3. <b>3/4</b> adds 1 to each.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Cover it: <em>area</em>. Go around it: <em>perimeter</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your patio job', home: 'Find a rug or a table. Find its area and perimeter.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-area5', skill: 'I can use the area and perimeter rules for any rectangle.', builds: 'Perimeter and area by counting squares (Level 3)', grower: { label: 'Fence posts', slots: 40 }, screens: S }); });
})();
