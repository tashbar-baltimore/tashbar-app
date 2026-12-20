/* v2/app/g8-math/vol9.js: Level 8 Math, volume of cylinders, cones and spheres (MATH.GEO.L09.04 on the map; 8.G.C.9, Pre-Algebra ch. 11).
   I can find the volume of a cylinder, a cone and a sphere. Builds on g7-math circ8 (circles: area πr²).
   Story: the old stone water tower on the hill: a round tank inside, a cone roof on top, a float ball, a pipe.
   Model (traditional, RULES 18): cylinder V = πr²h (the base circle times the height); cone V = ⅓πr²h (a third of the cylinder
   with the same base and height); sphere V = ⁴⁄₃πr³. Answers in π (45π), and with π ≈ 3.14 (45π ≈ 141.3). Cylinder surface area:
   two circles and the label: 2πr² + 2πrh. A diameter is halved first.
   Kinds: pad (the number before π; a 3.14 answer), pick (which formula), who.
   Two-right test (PROMPT-V6 section 4): the formula pick offers the three formulas, one per shape; every key is worked from the
   drawn shape's labels (aria-label read with the drawn text) by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: using the diameter as the radius. Big moment: the water tower, five parts.
   Who's right? turn: Yehuda (ang9 Tzvi). Oops: Binyamin. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/core-c45-p-tower.webp', alt: 'A stone water tower on a hill, cut away to show the round water tank and the pipe inside',
    yehuda: '/pics/core-c45-cast-yehuda.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp', avrumi: '/pics/core-c45-cast-avrumi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var tx = function (x, y, s) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="17" font-weight="700" fill="#2b2b2b">' + s + '</text>'; };
  var wrap = function (lab, h) { return '<div style="text-align:center"><svg width="230" height="190" viewBox="0 0 230 190" style="max-width:62vw;height:auto" role="img" aria-label="' + lab + '">' + h + '</svg></div>'; };
  /* d: true when the diameter is shown instead of the radius. Plain math models. */
  var cyl = function (r, h, d) { var lab = 'a cylinder: ' + (d ? 'diameter ' + 2 * r : 'radius ' + r) + ', height ' + h;
    return wrap(lab, '<path d="M50 40 L50 150 A65 18 0 0 0 180 150 L180 40" fill="#cfe3f5" stroke="#2f6fc0" stroke-width="3"/><ellipse cx="115" cy="40" rx="65" ry="18" fill="#e4f0fa" stroke="#2f6fc0" stroke-width="3"/>' +
      (d ? '<line x1="50" y1="40" x2="180" y2="40" stroke="#d9473b" stroke-width="2.5" stroke-dasharray="5 3"/>' + tx(115, 34, 'd = ' + 2 * r) : '<line x1="115" y1="40" x2="180" y2="40" stroke="#d9473b" stroke-width="2.5" stroke-dasharray="5 3"/>' + tx(148, 34, 'r = ' + r)) +
      '<line x1="200" y1="40" x2="200" y2="150" stroke="#5a3a1a" stroke-width="2"/>' + tx(214, 100, 'h') + tx(214, 120, h)); };
  var cone = function (r, h, d) { var lab = 'a cone: ' + (d ? 'diameter ' + 2 * r : 'radius ' + r) + ', height ' + h;
    return wrap(lab, '<path d="M115 20 L50 150 A65 18 0 0 0 180 150 Z" fill="#fbe9c6" stroke="#5a3a1a" stroke-width="3"/><ellipse cx="115" cy="150" rx="65" ry="18" fill="none" stroke="#5a3a1a" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<line x1="115" y1="20" x2="115" y2="150" stroke="#2f6fc0" stroke-width="2"/>' + tx(100, 100, h) +
      (d ? '<line x1="50" y1="150" x2="180" y2="150" stroke="#d9473b" stroke-width="2.5"/>' + tx(115, 186, 'd = ' + 2 * r) : '<line x1="115" y1="150" x2="180" y2="150" stroke="#d9473b" stroke-width="2.5"/>' + tx(148, 186, 'r = ' + r))); };
  var sph = function (r, d) { var lab = 'a sphere: ' + (d ? 'diameter ' + 2 * r : 'radius ' + r);
    return wrap(lab, '<circle cx="115" cy="95" r="75" fill="#d7ecd0" stroke="#3a7a2a" stroke-width="3"/><ellipse cx="115" cy="95" rx="75" ry="20" fill="none" stroke="#3a7a2a" stroke-width="2" stroke-dasharray="4 3"/>' +
      (d ? '<line x1="40" y1="95" x2="190" y2="95" stroke="#d9473b" stroke-width="2.5"/>' + tx(115, 88, 'd = ' + 2 * r) : '<line x1="115" y1="95" x2="190" y2="95" stroke="#d9473b" stroke-width="2.5"/>' + tx(152, 88, 'r = ' + r))); };
  var V = function (t) { return Bs(t + ' = ' + Q + 'π'); };
  var FORM = ['πr²h', '⅓πr²h', '⁴⁄₃πr³'];
  var I = {
    /* cylinder: r²h */
    cyl: function () { var r = R(2, 6), h = R(2, 9), d = kb(3, 'cyd') === 0;
      return { kind: 'pad', n: r * r * h, max: 3, say: 'Find the volume, in π.', show: cyl(r, h, d) + V('V'), short: 'cyl ' + r + ',' + h,
        why: (d ? 'Halve the diameter: r = ' + r + '. ' : '') + 'πr²h = π × ' + r * r + ' × ' + h + ' = <b>' + r * r * h + 'π</b>.' }; },
    /* cone: a third */
    cone: function () { var r, h; do { r = R(2, 6); h = R(2, 9); } while ((r * r * h) % 3); var d = kb(3, 'cnd') === 0;
      return { kind: 'pad', n: r * r * h / 3, max: 3, say: 'Find the volume, in π.', show: cone(r, h, d) + V('V'), short: 'cone ' + r + ',' + h,
        why: (d ? 'Halve the diameter: r = ' + r + '. ' : '') + '⅓ × π × ' + r * r + ' × ' + h + ' = ' + r * r * h + 'π ÷ 3 = <b>' + r * r * h / 3 + 'π</b>.' }; },
    /* sphere: 4/3 r³ */
    sph: function () { var r = PV.pick([3, 6]), d = kb(2, 'spd') === 0;
      return { kind: 'pad', n: 4 * r * r * r / 3, max: 3, say: 'Find the volume, in π.', show: sph(r, d) + V('V'), short: 'sphere ' + r,
        why: (d ? 'Halve the diameter: r = ' + r + '. ' : '') + 'r³ = ' + r * r * r + '. ⁴⁄₃ × ' + r * r * r + ' = <b>' + 4 * r * r * r / 3 + 'π</b>.' }; },
    /* which formula? */
    which: function () { var k = kb(3, 'wh'), N = [['A round can of soup', 'cylinder'], ['An ice-cream cone', 'cone'], ['A round ball', 'sphere']][k], r = 3, h = 6;
      return G4.shuf({ kind: 'pick', say: 'Which formula finds its volume?', show: tell(N[0] + '.') + (k === 0 ? cyl(r, h) : k === 1 ? cone(r, h) : sph(r)), opts: FORM.slice(), right: k, n: FORM[k], short: 'formula ' + N[1],
        why: 'A ' + N[1] + ': <b>V = ' + FORM[k] + '</b>.' }); },
    /* cone from its cylinder */
    cmp: function () { var r = R(2, 6), h = R(1, 3) * 3, c = r * r * h;
      return { kind: 'pad', n: c / 3, max: 3, say: 'Same r and h. The cone holds how much?', show: tell('The cylinder holds ' + c + 'π. The cone has the same radius and height.') + V('cone V'), short: 'cmp ' + c,
        why: 'A cone holds a third of its cylinder: ' + c + 'π ÷ 3 = <b>' + c / 3 + 'π</b>.' }; },
    /* π ≈ 3.14 */
    dec: function () { var r = R(1, 3), h = R(2, 6), v = Math.round(314 * r * r * h) / 100;
      return { kind: 'pad', n: v, max: 6, dec: true, say: 'Use 3.14 for π. Find the volume.', show: cyl(r, h) + Bs('V ≈ ' + Q), short: 'dec ' + r + ',' + h,
        why: 'π × ' + r * r + ' × ' + h + ' = ' + r * r * h + 'π. ' + r * r * h + ' × 3.14 = <b>' + v + '</b>.' }; },
    /* cylinder surface area */
    sa: function () { var r = R(2, 5), h = R(2, 8);
      return { kind: 'pad', n: 2 * r * r + 2 * r * h, max: 3, say: 'Find the surface area, in π.', show: cyl(r, h) + V('SA'), short: 'sa ' + r + ',' + h,
        why: 'Two circles: 2 × ' + r * r + 'π = ' + 2 * r * r + 'π. The label: 2 × ' + r + ' × ' + h + 'π = ' + 2 * r * h + 'π. Add: <b>' + (2 * r * r + 2 * r * h) + 'π</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: cylinders', n: 6, gen: function (k) { return [I.cyl, I.cyl, I.cmp, I.which, I.cyl, I.cone][k](); } },
    { name: 'Level 2: cones and spheres', n: 6, gen: function (k) { return [I.cone, I.sph, I.which, I.cone, I.sph, I.cyl][k](); } },
    { name: 'Level 3: 3.14 and surface area', n: 6, gen: function (k) { return [I.dec, I.sa, I.sph, I.dec, I.sa, I.cmp][k](); } }
  ];
  var checkSet = function () { return [I.cyl(), I.cone(), I.sph(), I.which(), I.dec(), I.sa()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The water tower', run: function (sc) {
    PV.show(sc, STAGE.say('The old <em>water tower</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>An old stone tower stands on the hill.</p><p>Inside is a round water tank.</p><p>On top is a pointed roof: a cone.</p><p>How much water does the tank hold?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The water tower', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which holds more water?', show: tell('Both are 4 m across and 4 m tall.') + '<div style="display:flex;justify-content:center;gap:6px">' + cyl(2, 4).replace('max-width:62vw', 'max-width:38vw') + cone(2, 4).replace('max-width:62vw', 'max-width:38vw') + '</div>', opts: ['The cylinder', 'The cone', 'They hold the same'], right: 0, n: 'the cylinder',
      why: 'The cone comes to a point: it holds a third of the cylinder. <b>The cylinder</b>.', pay: 'The cylinder!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 25, max: 3, say: 'Warm-up! Area of the circle, in π.', show: Bs('r = 5. A = ' + Q + 'π'), short: 'circle', why: 'πr² = π × 25 = <b>25π</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Warm-up! Volume of the box?', show: Bs('3 × 4 × 5 = ' + Q), short: 'box', why: '3 × 4 × 5 = <b>60</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: cylinder', run: function (sc) {
    G4.worked(sc, 'Cylinder: <em>base × height</em>.', [cyl(3, 5), Bs('base: π × 3² = 9π'), Bs('9π × 5 = 45π')],
      ['A cylinder is a stack of circles.', 'The base circle: πr² = 9π.', 'Times the height: V = πr²h = 45π.'], 'Cylinder: πr²h.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: cone', run: function (sc) {
    G4.worked(sc, 'Cone: <em>a third</em> of the cylinder.', [cone(3, 5), Bs('⅓ × 45π = 15π')],
      ['Same base and height as the cylinder.', 'Three cones fill the cylinder. V = ⅓πr²h = 15π.'], 'Cone: ⅓πr²h.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: sphere', run: function (sc) {
    G4.worked(sc, 'Sphere: <em>⁴⁄₃πr³</em>.', [sph(3), Bs('r³ = 3 × 3 × 3 = 27'), Bs('⁴⁄₃ × 27 = 36 → 36π')],
      ['A ball. Only the radius is needed.', 'Cube the radius: 27.', '27 ÷ 3 = 9. 9 × 4 = 36. V = 36π.'], 'Sphere: ⁴⁄₃πr³.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: 3.14', run: function (sc) {
    G4.worked(sc, 'π is about <em>3.14</em>.', [Bs('45π'), Bs('45 × 3.14 = 141.3')],
      ['The answer in π: 45π.', 'Times 3.14: about 141.3 cubic units.'], 'Answer in π, then times 3.14.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: surface area', run: function (sc) {
    G4.worked(sc, 'Surface area: two <em>circles</em> and the label.', [cyl(3, 5), Bs('circles: 2 × 9π = 18π'), Bs('label: 2 × 3 × 5π = 30π'), Bs('18π + 30π = 48π')],
      ['Peel the cylinder: a top, a bottom and a label.', 'Two circles: 2πr² = 18π.', 'The label is a rectangle: 2πr × h = 30π.', 'Add: 48π.'], 'SA = 2πr² + 2πrh.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Radius squared, times the height.', false]; PV.ask(sc, I.cyl(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Is that the radius or the diameter?', true];
    PV.ask(sc, { kind: 'who', say: 'Find the volume. Who\'s right?', show: cyl(2, 5, true),
      opts: [{ name: 'Yehuda', say: '20π. r = 2, so 4 × 5.', pic: PIC.yehuda }, { name: 'Dovid', say: '80π. 16 × 5.', pic: PIC.dovid }, { name: 'Avrumi', say: '10π. 2 × 5.', pic: PIC.avrumi }], right: 0,
      why: 'd = 4, so r = 2. π × 4 × 5 = <b>20π</b>. Dovid squared the diameter. Avrumi did not square.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A cone is a third of the cylinder.', true]; PV.ask(sc, I.cone(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Cube the radius, then ⁴⁄₃.', true]; PV.ask(sc, I.sph(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the water tower, in metres */
  var MY = [
    { kind: 'pad', n: 100, max: 3, who: 'The tank', say: 'The tank: how much water, in π?', show: tell('The tank is a cylinder.') + cyl(5, 4) + V('V'), short: 'tank', why: 'π × 25 × 4 = <b>100π</b> m³.', pay: '100π!' },
    { kind: 'pad', n: 314, max: 4, dec: true, who: 'In numbers', say: 'Use 3.14. About how many m³?', show: Bs('100π ≈ ' + Q), short: 'tank 3.14', why: '100 × 3.14 = <b>314</b> m³.', pay: 'About 314 m³!' },
    { kind: 'pad', n: 36, max: 3, who: 'The roof', say: 'The roof: how much air, in π?', show: tell('The roof is a cone.') + cone(6, 3) + V('V'), short: 'roof', why: '⅓ × π × 36 × 3 = <b>36π</b> m³.', pay: '36π!' },
    { kind: 'pad', n: 36, max: 3, who: 'The stone ball', say: 'The stone ball: its volume, in π?', show: tell('A round stone ball sits by the door. It is 6 ft across.') + sph(3, true) + V('V'), short: 'ball', why: 'd = 6, so r = 3. ⁴⁄₃ × 27 = <b>36π</b> ft³.', pay: '36π!' },
    { kind: 'pad', n: 20, max: 3, who: 'The pipe', say: 'The pipe: how much water, in π?', show: tell('The pipe is a long thin cylinder.') + cyl(1, 20) + V('V'), short: 'pipe', why: 'π × 1 × 20 = <b>20π</b> m³.', pay: '20π!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The water tower', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'The water tower: five parts.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: MY[mi].who, slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Volume of this can. What went wrong?', show: cyl(3, 2, true) + G4.oopsShow(PIC.binyamin, 'Binyamin', 'π × 6² × 2 = 72π ?'),
      opts: ['He used the diameter. r = 3: 9 × 2 = 18π.', 'He should halve the height: 36π.', 'Nothing. 6² × 2 = 72, so 72π is right.'], right: 0, n: 'diameter',
      why: 'The 6 goes all the way across. The radius is half: 3.', pay: 'Halve the diameter!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 18, max: 3, say: 'Fix it. The volume, in π?', show: cyl(3, 2, true) + V('V'), short: 'fix', why: 'r = 3. π × 9 × 2 = <b>18π</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.cone(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 70, max: 3, say: 'Find the third angle.', show: tell('A triangle has angles of 50° and 60°.') + Bs('third angle = ' + Q + '°'), short: 'third angle', why: '180 − 50 − 60 = <b>70°</b>.' },
      { kind: 'pad', n: -2, max: 2, neg: true, say: 'Flip over the y-axis. New x?', show: Bs('(2, −5) → (' + Q + ', −5)'), short: 'flip y', why: 'Over the y-axis, x changes sign: <b>−2</b>.' },
      { kind: 'pad', n: 2, max: 1, say: 'Fill in the top.', show: Bs('0.222... = ' + Q + '/9'), short: '0.222...', why: 'One digit repeats: over 9. <b>2/9</b>.' },
      { kind: 'pad', n: 15, max: 2, say: 'How long is the long side?', show: Bs('9² + 12² = c²'), short: 'c', why: '81 + 144 = 225. √225 = <b>15</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Cylinder πr²h. Cone: <em>a third</em>. Sphere ⁴⁄₃πr³.', pic: PIC.scene, alt: PIC.alt, title: 'Your water tower', home: 'Measure a can at home. Find its volume in π.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-vol9', skill: 'I can find the volume of a cylinder, a cone and a sphere.', builds: 'Level 7: circles', grower: { label: 'Litres', slots: 40 }, screens: S }); });
})();
