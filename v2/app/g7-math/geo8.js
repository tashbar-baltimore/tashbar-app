/* v2/app/g7-math/geo8.js: Level 7 Math, the volume of prisms and cylinders (MATH.GEO.L08.03 on the map; 7.G.B.6, 8.G.C.9, Pre-Algebra ch. 7).
   I can find the volume of a prism and a cylinder. Builds on circ8 (the area of a circle) and g6-math vol7 (the volume of a box).
   Why this and not flat areas: Level 6 already teaches the triangle, trapezoid and circle (area7) and the box (vol7), so Level 7 goes on
   to the one rule that holds for every prism and cylinder: volume = the area of the base × the height (2L2's choice, HANDOFF).
   Story: water for the town: the water tower on the hill (a cylinder), the trough (a triangle prism), barrels and tanks.
   Model (traditional, RULES 18): first the base, then × the height. Cylinder: 3.14 × r × r × h (given d, halve it first).
   Triangle prism: b × height ÷ 2, then × the length. Back: h = volume ÷ the base. One method, practiced until quick.
   Kinds: pad (with the dot), pick by value (which number is the volume), pick then pad (big moment), who.
   Mistake met head-on: a triangle prism worked as b × height × length, with no ÷ 2. Big moment: five water holders.
   Two-right test (PROMPT-V6 section 4): in the cylinder pick r is 3 or more, so 3.14 × r × r × h never equals 3.14 × d × h (they meet
   only at r = 2); in the prism pick the length and the triangle's height differ, so b × L ÷ 2 never equals b × t ÷ 2; three slips,
   three different numbers, the right one smallest, middle or biggest at random (MISTAKES 3e). The big moment's barrel has r = 3, not 2,
   so 3.14 × d × h is not also right. Every key is checked from the screen by docs/v2-all/program/l7-checks/chkl7c.js.
   Who's right? turn: Yehuda (circ8 was Binyamin). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-c45-p-tower.webp', alt: 'A stone water tower on a hill, cut open to show the pipe inside',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var N = function (v) { return String(Math.round(v * 1000) / 1000); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var TX = function (x, y, t) { return '<text x="' + x + '" y="' + y + '" font-size="18" text-anchor="middle" font-weight="700" fill="#c0392b">' + t + '</text>'; };
  /* a cylinder with its radius (or diameter) on the top and its height on the side */
  var CYL = function (lr, lh, dia) {
    return '<svg viewBox="0 0 240 230" style="width:min(210px,60vw);max-height:190px;display:block;margin:4px auto" role="img" aria-label="a cylinder">' +
      '<path d="M40 45 L40 180 A70 18 0 0 0 180 180 L180 45" fill="#cfe3f3" stroke="#3a2a1a" stroke-width="3"/>' +
      '<ellipse cx="110" cy="45" rx="70" ry="18" fill="#e6f1fa" stroke="#3a2a1a" stroke-width="3"/>' +
      (dia ? '<line x1="40" y1="45" x2="180" y2="45" stroke="#c0392b" stroke-width="4"/>' + TX(110, 36, lr)
        : '<line x1="110" y1="45" x2="180" y2="45" stroke="#c0392b" stroke-width="4"/><circle cx="110" cy="45" r="4" fill="#3a2a1a"/>' + TX(146, 36, lr)) +
      '<line x1="200" y1="45" x2="200" y2="180" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 4"/>' + TX(222, 118, lh) + '</svg>'; };
  /* a triangle prism: the triangle in front (base and height marked), the length going back */
  var PRISM = function (lb, lt, ll) {
    return '<svg viewBox="0 0 260 230" style="width:min(290px,72vw);max-height:230px;display:block;margin:4px auto" role="img" aria-label="a triangle prism">' +
      '<polygon points="90,110 190,60 240,140 140,190" fill="#ecd29a" stroke="#3a2a1a" stroke-width="2.5"/>' +
      '<polygon points="40,190 140,190 90,110" fill="#fde9b8" stroke="#3a2a1a" stroke-width="3"/>' +
      '<line x1="90" y1="110" x2="90" y2="190" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 4"/>' + TX(70, 160, lt) +
      TX(90, 214, lb) + TX(218, 182, ll) + '</svg>'; };
  var cylShow = function (r, h, dia) { return CYL(dia ? 'd = ' + 2 * r : 'r = ' + r, 'h = ' + h, dia) + tell((dia ? 'd = ' + 2 * r : 'r = ' + r) + ' cm. h = ' + h + ' cm.'); };
  var V = function (r, h) { return +N(3.14 * r * r * h); };
  /* a triangle with b × t even, and t ≠ L (so b × L ÷ 2 is never also the base) */
  var triDims = function () { for (;;) { var b = R(2, 8), t = R(2, 8), L = R(3, 12); if ((b * t) % 2 || t === L) continue; return [b, t, L]; } };
  var prismShow = function (b, t, L) { return PRISM('b = ' + b, t, 'L = ' + L) + tell('The triangle: b = ' + b + ' cm, height = ' + t + ' cm. Length = ' + L + ' cm.'); };
  var I = {
    /* cylinder from r (f: show the rule with the numbers, Level 1 only) */
    cyl: function (f) { var r = R(2, 6), h = R(2, 10);
      return { kind: 'pad', n: V(r, h), max: 6, dec: true, say: 'What is the volume?', show: cylShow(r, h) + (f ? Bs('3.14 × ' + r + ' × ' + r + ' × ' + h + ' = ' + Q) : ''), short: 'cylinder r ' + r + ' h ' + h,
        why: 'Base: 3.14 × ' + r + ' × ' + r + ' = ' + N(3.14 * r * r) + '. × ' + h + ' = <b>' + N(V(r, h)) + '</b> cubic cm.' }; },
    /* cylinder from d: halve first */
    cylD: function () { var r = R(2, 6), h = R(2, 10);
      return { kind: 'pad', n: V(r, h), max: 6, dec: true, say: 'What is the volume?', show: cylShow(r, h, 1), short: 'cylinder d ' + 2 * r + ' h ' + h,
        why: 'r = ' + 2 * r + ' ÷ 2 = ' + r + '. Base: 3.14 × ' + r + ' × ' + r + ' = ' + N(3.14 * r * r) + '. × ' + h + ' = <b>' + N(V(r, h)) + '</b> cubic cm.' }; },
    /* triangle prism */
    tri: function () { var d = triDims(), b = d[0], t = d[1], L = d[2], v = b * t / 2 * L;
      return { kind: 'pad', n: v, max: 4, say: 'What is the volume?', show: prismShow(b, t, L), short: 'prism ' + d.join(','),
        why: 'Base: ' + b + ' × ' + t + ' ÷ 2 = ' + b * t / 2 + '. × ' + L + ' = <b>' + v + '</b> cubic cm.' }; },
    /* back: h from the volume and r */
    back: function () { var r = R(2, 5), h = R(2, 10);
      return { kind: 'pad', n: h, max: 2, say: 'How tall is it? What is h?', show: CYL('r = ' + r, 'h = ?') + tell('r = ' + r + ' cm. Volume = ' + N(V(r, h)) + ' cubic cm.'), short: 'back r ' + r,
        why: 'Base: 3.14 × ' + r + ' × ' + r + ' = ' + N(3.14 * r * r) + '. ' + N(V(r, h)) + ' ÷ ' + N(3.14 * r * r) + ' = <b>' + h + '</b> cm.' }; },
    /* which number is the cylinder's volume? */
    whichV: function () { var r = R(3, 6), h = R(2, 9), t = R(0, 2), right = 3.14 * r * r * h,
        o = t === 0 ? [3.14 * 2 * r * h, 3.14 * 4 * r * r * h] : t === 1 ? [3.14 * 2 * r * h, 3.14 * r * h] : [3.14 * 4 * r * r * h, 3.14 * 2 * r * r * h];
      return G4.shuf({ kind: 'pick', say: 'Which is the volume?', show: cylShow(r, h), opts: [right].concat(o).map(function (v) { return N(v) + ' cubic cm'; }), right: 0, n: N(right) + ' cubic cm', short: 'which cyl ' + r + ',' + h,
        why: '3.14 × ' + r + ' × ' + r + ' × ' + h + ' = <b>' + N(right) + ' cubic cm</b>.' }); },
    /* which number is the prism's volume? */
    whichT: function () { var d = triDims(), b = d[0], t = d[1], L = d[2], right = b * t / 2 * L, k = R(0, 2),
        o = k === 0 ? [b * t * L, b * t / 2] : k === 1 ? [b * t * L, 2 * b * t * L] : [b * t / 2, b * L / 2];
      if (new Set([right].concat(o)).size < 3) o = [b * t * L, b * t / 2];
      return G4.shuf({ kind: 'pick', say: 'Which is the volume?', show: prismShow(b, t, L), opts: [right].concat(o).map(function (v) { return N(v) + ' cubic cm'; }), right: 0, n: right + ' cubic cm', short: 'which prism ' + d.join(','),
        why: b + ' × ' + t + ' ÷ 2 = ' + b * t / 2 + '. × ' + L + ' = <b>' + right + ' cubic cm</b>.' }); },
    /* the water tower */
    word: function () { var r = R(2, 5), h = R(6, 12);
      return { kind: 'pad', n: V(r, h), max: 6, dec: true, say: 'How much water can it hold?', show: CYL('r = ' + r, 'h = ' + h) + tell('The water tower is a cylinder. r = ' + r + ' m. It is ' + h + ' m tall.'), short: 'tower ' + r + ',' + h,
        why: 'Base: 3.14 × ' + r + ' × ' + r + ' = ' + N(3.14 * r * r) + '. × ' + h + ' = <b>' + N(V(r, h)) + '</b> cubic m.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: cylinders', n: 6, gen: function (k) { return [function () { return I.cyl(1); }, I.cyl, I.cylD, I.whichV, I.cyl, I.cylD][k](); } },
    { name: 'Level 2: triangle prisms', n: 6, gen: function (k) { return [I.tri, I.tri, I.whichT, I.cylD, I.tri, I.whichV][k](); } },
    { name: 'Level 3: all of it', n: 6, gen: function (k) { return [I.back, I.whichT, I.cyl, I.back, I.tri, I.word][k](); } }
  ];
  var checkSet = function () { return [I.tri(), I.whichV(), I.cylD(), I.back(), I.whichT(), I.cyl()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The water tower', run: function (sc) {
    PV.show(sc, STAGE.say('How much <em>water</em> fits?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The town gets its water from this tower.</p><p>Inside is a big round tank, a cylinder.</p><p>The town wants to know how much water it holds.</p><p>Today we find out.</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The water tower', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'A box tank holds how many cubes?', show: Bs('5 by 4, and 3 tall'), opts: ['12', '60', '20'], right: 1, n: '60',
      why: 'One layer: 5 × 4 = 20 cubes. 3 layers: 20 × 3 = <b>60</b>.', pay: '60 cubes!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 50.24, max: 4, dec: true, say: 'Warm-up! The area of a circle.', show: Bs('r = 4: 3.14 × 4 × 4 = ' + Q), short: '3.14 × 4 × 4', why: '4 × 4 = 16. 3.14 × 16 = <b>50.24</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 120, max: 3, say: 'Warm-up! The volume of a box.', show: Bs('4 × 5 × 6 = ' + Q), short: '4 × 5 × 6', why: '4 × 5 = 20. 20 × 6 = <b>120</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: base × height', run: function (sc) {
    G4.worked(sc, 'Volume: the <em>base</em> × the height.', [Bs('base: 5 × 4 = 20'), Bs('20 × 3 = 60'), Bs('volume = base × h')],
      ['The bottom of a box is its base: 5 × 4 = 20 squares.', 'Stack it 3 high: 20 × 3 = 60 cubes.', 'This works for every prism and cylinder.'], 'Volume = the area of the base × the height.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a cylinder', run: function (sc) {
    var c = CYL('r = 2', 'h = 5');
    G4.worked(sc, 'A cylinder: the base is a <em>circle</em>.', [c, c + Bs('3.14 × 2 × 2 = 12.56'), c + Bs('12.56 × 5 = 62.8')],
      ['A can is a cylinder. Its base is a circle.', 'The base: 3.14 × r × r = 12.56.', 'Times the height: 62.8 cubic cm.'], 'Cylinder: 3.14 × r × r × h.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: a triangle prism', run: function (sc) {
    var p = PRISM('b = 4', 3, 'L = 10');
    G4.worked(sc, 'A triangle prism: <em>÷ 2</em> for the base.', [p, p + Bs('4 × 3 ÷ 2 = 6'), p + Bs('6 × 10 = 60')],
      ['The base is a triangle: b = 4, height 3.', 'A triangle is half: 4 × 3 ÷ 2 = 6.', 'Times the length: 60 cubic cm.'], 'Triangle prism: b × height ÷ 2 × the length.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: back to h', run: function (sc) {
    var c = CYL('r = 2', 'h = ?');
    G4.worked(sc, 'Know the volume? <em>Divide</em> by the base.', [c + Bs('volume = 37.68'), c + Bs('3.14 × 2 × 2 = 12.56'), c + Bs('37.68 ÷ 12.56 = 3')],
      ['The volume is 37.68. r = 2. How tall?', 'First the base: 12.56.', 'Volume ÷ base = h. h = 3 cm.'], 'h = the volume ÷ the base.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['First the base, then × h.', false]; PV.ask(sc, I.cyl(1), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The base uses r two times.', true];
    PV.ask(sc, { kind: 'who', say: 'r = 3 cm, h = 10 cm. The volume?', show: CYL('r = 3', 'h = 10'),
      opts: [{ name: 'Avrumi', say: '94.2. 3.14 × 3 × 10.', pic: PIC.avrumi }, { name: 'Binyamin', say: '188.4. 3.14 × 6 × 10.', pic: PIC.binyamin }, { name: 'Yehuda', say: '282.6. 3.14 × 3 × 3 × 10.', pic: PIC.yehuda }], right: 2,
      why: 'The base is 3.14 × 3 × 3 = 28.26. × 10 = <b>282.6</b>. Avrumi used r once. Binyamin used d.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A triangle: ÷ 2.', true]; PV.ask(sc, I.tri(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Volume ÷ base.', true]; PV.ask(sc, I.back(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five water holders: [name, what we know, the unit, what we find, right way, two slips] */
  var BIG = [
    ['The water tower', 'r = 5 m, h = 12 m', 'm', 'the volume', '3.14 × 5 × 5 × 12', ['3.14 × 10 × 12', '3.14 × 5 × 12']],
    ['The horse trough', 'a triangle prism: b = 4 feet, height = 2 feet, length = 10 feet', 'feet', 'the volume', '4 × 2 ÷ 2 × 10', ['4 × 2 × 10', '4 × 2 ÷ 2']],
    ['The rain barrel', 'd = 6 feet, h = 4 feet', 'feet', 'the volume', '3.14 × 3 × 3 × 4', ['3.14 × 6 × 6 × 4', '3.14 × 6 × 4']],
    ['The round tank', 'r = 10 cm, volume = 1570 cubic cm', 'cm', 'h, how tall', '1570 ÷ 314', ['1570 × 314', '1570 − 314']],
    ['The water tank', 'a box: 5 m by 4 m, 3 m tall', 'm', 'the volume', '5 × 4 × 3', ['5 + 4 + 3', '5 × 4 × 3 ÷ 2']]
  ], bi = 0, bst = 0;
  var val = function (e) { var m = e.split(' '), v = +m[0]; for (var k = 1; k < m.length; k += 2) { var x = +m[k + 1]; v = m[k] === '×' ? v * x : m[k] === '÷' ? v / x : m[k] === '+' ? v + x : v - x; } return Math.round(v * 1000) / 1000; };
  var WHY = ['The base: 3.14 × 5 × 5. Then × 12', 'A triangle base: ÷ 2. Then × the length', 'r = 6 ÷ 2 = 3. The base: 3.14 × 3 × 3. Then × 4', 'The base: 3.14 × 10 × 10 = 314. h = volume ÷ base', 'A box: length × width × height'];
  S.push({ id: 'big', sec: 'build', label: 'Water holders', run: function bigRun(sc) {
    var o = BIG[bi], hd = G4.bigHead(PIC.scene, PIC.alt, 'Five water holders for the town.'); window.__big = { ask: true }; STAGE.item();
    var story = tell(o[0] + ': ' + o[1] + '. Find ' + o[3] + '.'), v = val(o[4]), un = o[3] === 'the volume' ? 'cubic ' + o[2] : o[2];
    if (!bst) { PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Step ' + (bi + 1) + ': which one finds it?', show: story, opts: [o[4]].concat(o[5]), right: 0, n: o[4], short: 'holder ' + (bi + 1), why: WHY[bi] + ': <b>' + o[4] + '</b>.' }),
      'learn', function (ok) { if (ok) bst = 1; bigRun(sc); }, hd); return; }
    PV.ask(sc, { kind: 'pad', n: v, max: 5, dec: true, say: 'Step ' + (bi + 1) + ': work it out.', show: story + Bs(o[4] + ' = ' + Q), short: o[4], pay: N(v) + ' ' + un + '!', why: o[4] + ' = <b>' + N(v) + '</b> ' + un + '.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: o[3] + ': ' + o[4] + ' = ' + N(v) + ' ' + un }); bi++; bst = 0; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: PRISM('b = 4', 3, 'L = 10') + G4.oopsShow(PIC.avrumi, 'Avrumi', 'Volume = 4 × 3 × 10 = 120 ?'),
      opts: ['The base is a triangle. He forgot ÷ 2.', 'He should add: 4 + 3 + 10.', 'He should use 3.14.'], right: 0, n: 'forgot ÷ 2',
      why: 'A triangle is half of a rectangle: 4 × 3 ÷ 2 = 6. Then × 10.', pay: 'Half!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Fix it. What is the volume?', show: PRISM('b = 4', 3, 'L = 10'), short: 'fix', why: '4 × 3 ÷ 2 = 6. 6 × 10 = <b>60</b> cubic cm.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 21.98, max: 4, dec: true, say: 'How far around? d = 7 cm.', show: Bs('3.14 × 7 = ' + Q), short: 'around d 7', why: '3.14 × 7 = <b>21.98</b> cm.' },
      { kind: 'pad', n: 30, max: 2, say: 'A $20 book now costs $26. Up by what percent?', show: Bs('$20 → $26'), short: '20 to 26', why: 'Up $6. 6 ÷ 20 = 0.3 = <b>30</b>%.' },
      { kind: 'pad', n: 4, max: 2, say: 'Solve. What is n?', show: Bs('5n − 6 = 14'), short: '5n − 6 = 14', why: 'Add 6: 5n = 20. Divide by 5: n = <b>4</b>.' },
      { kind: 'pad', n: 240, max: 3, say: 'How far is it really?', show: tell('On the map, 1 cm is 40 km. Two towns are 6 cm apart.'), short: '6 cm at 40', why: '6 × 40 = <b>240</b> km.' },
      I.cyl()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Volume: the <em>base</em> × the height.', pic: PIC.scene, alt: PIC.alt, title: 'Your water holders', home: 'Find a can at home. Measure across and up. Work out its volume.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-geo8', skill: 'I can find the volume of a prism and a cylinder.', builds: 'Level 7: circles, around and area', grower: { label: 'Water holders', slots: 40 }, screens: S }); });
})();
