/* v2/app/g8-math/ang9.js: Level 8 Math, angle facts and short proofs (MATH.GEO.L09.02 on the map; 8.G.A.2, 8.G.A.5, Pre-Algebra ch. 10).
   I can find angles with parallel lines and triangles, and say why. Builds on g8-math tran9 (slides, flips and turns keep angles).
   Story: Binyamin builds a craft-stick truss bridge: the top and bottom rails are parallel, the slanted sticks cross them.
   Model (traditional, RULES 18): a straight line is 180°; vertical angles are equal; with parallel lines, corresponding angles and
   alternate interior angles are equal, and same-side interior angles add to 180°; a triangle's angles add to 180°; an outside
   angle equals the two far inside angles. A short proof: each step with its reason. Congruent triangles: the letters match in order.
   Kinds: pad (an angle), pick (the reason; the matching side), who.
   Two-right test (PROMPT-V6 section 4): the reason pick offers three different reasons and only one names the marked pair; the
   matching-side pick offers the three sides of the second triangle; every key is worked from the drawing (lines and label places
   read from the svg) by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: calling same-side interior angles equal. Big moment: five angles on Binyamin's bridge.
   Who's right? turn: Tzvi (tran9 Binyamin). Oops: Avrumi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/g4-bridge-c2.webp', alt: 'In the library the boys look at a big book of bridges; Binyamin presses a craft-stick triangle',
    tzvi: '/pics/core-c45-cast-tzvi.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var t = function (x, y, s, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="17" font-weight="700" fill="' + (c || '#2b2b2b') + '">' + s + '</text>'; };
  /* two parallel lines (y 60 and 150) cut by a slanted line. Places: 0 top-left, 1 top-right, 2 bottom-left, 3 bottom-right at
     the top crossing; 4-7 the same at the bottom crossing. The slant leans right, so places 1, 2, 5, 6 are the sharp angle. */
  var XT = 168, XB = 112, OFF = [[-24, -10], [26, -10], [-26, 22], [24, 22]];
  var par = function (labels) { var h = '<line x1="10" y1="60" x2="280" y2="60" stroke="#5a3a1a" stroke-width="3"/><line x1="10" y1="150" x2="280" y2="150" stroke="#5a3a1a" stroke-width="3"/>' +
      '<line x1="80" y1="200" x2="200" y2="10" stroke="#2f6fc0" stroke-width="3"/>' + '<text x="270" y="54" font-size="14" fill="#5a3a1a">▸</text><text x="270" y="144" font-size="14" fill="#5a3a1a">▸</text>';
    labels.forEach(function (l) { var p = l[0], ix = p < 4 ? XT : XB, iy = p < 4 ? 60 : 150, o = OFF[p % 4]; h += t(ix + o[0], iy + o[1], l[1], l[1] === '?' ? '#e0452b' : '#2b2b2b'); });
    return '<div style="text-align:center"><svg width="290" height="210" viewBox="0 0 290 210" style="max-width:76vw;height:auto" role="img" aria-label="two parallel lines cut by a slanted line">' + h + '</svg></div>'; };
  var sharp = function (p) { return [1, 2, 5, 6].indexOf(p) >= 0; };
  /* the pair's name */
  var KIND = function (p, q) { if ((p < 4) === (q < 4)) return (p % 4) + (q % 4) === 3 ? 'v' : 'line'; if (p % 4 === q % 4) return 'c';
    var a = p < 4 ? p : q, b = p < 4 ? q : p; if (a % 4 >= 2 && b % 4 <= 1) return (a % 4 === 2) === (b % 4 === 1) ? 'alt' : 'same'; return 'other'; };
  var NAME = { v: 'Vertical angles are equal.', c: 'Corresponding angles are equal.', alt: 'Alternate inside angles are equal.', same: 'Same-side inside angles add to 180°.', line: 'Angles on a straight line add to 180°.' };
  /* a triangle; ext: the outside angle at C */
  var tri = function (a, b, c, ext) { var h = '<polygon points="30,170 250,170 150,40" fill="#fbe9c6" stroke="#5a3a1a" stroke-width="3"/>' + (ext ? '<line x1="150" y1="40" x2="110" y2="-12" stroke="#5a3a1a" stroke-width="3" stroke-dasharray="6 4"/>' : '') +
      t(62, 160, a, a === '?' ? '#e0452b' : 0) + t(218, 160, b, b === '?' ? '#e0452b' : 0) + (ext ? t(106, 52, c, c === '?' ? '#e0452b' : 0) : t(150, 76, c, c === '?' ? '#e0452b' : 0)) + t(22, 190, 'A') + t(258, 190, 'B') + t(166, 40, 'C');
    return '<div style="text-align:center"><svg width="280" height="200" viewBox="0 -20 280 220" style="max-width:76vw;height:auto" role="img" aria-label="a triangle: angle A ' + a + ', angle B ' + b + (ext ? ', the outside angle at C ' : ', angle C ') + c + '">' + h + '</svg><div style="font-size:14px;opacity:.75">Not to scale.</div></div>'; };
  var deg = function (v) { return v + '°'; };
  var I = {
    /* parallel lines: one angle given, find another */
    par: function () { var a = R(8, 16) * 5, p = R(0, 7), q; do { q = R(0, 7); } while (q === p); var v = function (x) { return sharp(x) ? a : 180 - a; };
      return { kind: 'pad', n: v(q), max: 3, say: 'The lines are parallel. Find the ? angle.', show: par([[p, deg(v(p))], [q, '?']]), short: 'par ' + p + '-' + q,
        why: (v(q) === v(p) ? 'Both are the ' + (sharp(q) ? 'sharp' : 'wide') + ' angle: <b>' + v(q) + '°</b>.' : 'One sharp, one wide: they add to 180. 180 − ' + v(p) + ' = <b>' + v(q) + '°</b>.') }; },
    /* why are they equal? */
    why: function () { var k = ['v', 'c', 'alt'][kb(3, 'wy')], a = R(8, 16) * 5, p, q;
      do { p = R(0, 7); q = R(0, 7); } while (p === q || KIND(p, q) !== k);
      var opts = [NAME[k]].concat(['v', 'c', 'alt', 'same'].filter(function (x) { return x !== k; }).sort(function () { return Math.random() - .5; }).slice(0, 2).map(function (x) { return NAME[x]; }));
      var v = sharp(p) ? a : 180 - a;
      return G4.shuf({ kind: 'pick', say: 'Both are ' + v + '°. Why?', show: par([[p, deg(v)], [q, deg(v)]]), opts: opts, right: 0, n: NAME[k], short: 'why ' + k,
        why: '<b>' + NAME[k] + '</b>' }); },
    /* same-side inside: they add to 180 */
    same: function () { var a = R(8, 16) * 5, s = kb(2, 'ss'), p = s ? 2 : 3, q = s ? 4 : 5, v = sharp(p) ? a : 180 - a;
      return { kind: 'pad', n: 180 - v, max: 3, say: 'Same-side inside angles. Find ?.', show: par([[p, deg(v)], [q, '?']]), short: 'same ' + v,
        why: 'Same-side inside angles add to 180°. 180 − ' + v + ' = <b>' + (180 - v) + '°</b>.' }; },
    /* a triangle's third angle */
    tri: function () { var a, b; do { a = R(6, 18) * 5; b = R(6, 18) * 5; } while (a + b > 150 || a === b);
      return { kind: 'pad', n: 180 - a - b, max: 3, say: 'Find angle C.', show: tri(deg(a), deg(b), '?'), short: 'tri ' + a + ',' + b,
        why: 'A triangle adds to 180°. 180 − ' + a + ' − ' + b + ' = <b>' + (180 - a - b) + '°</b>.' }; },
    /* the outside angle */
    ext: function () { var a, b; do { a = R(6, 16) * 5; b = R(6, 16) * 5; } while (a + b > 150 || a === b);
      return { kind: 'pad', n: a + b, max: 3, say: 'Find the outside angle at C.', show: tri(deg(a), deg(b), '?', true), short: 'ext ' + a + ',' + b,
        why: 'The outside angle equals the two far angles: ' + a + ' + ' + b + ' = <b>' + (a + b) + '°</b>.' }; },
    /* congruent triangles: the matching side */
    part: function () { var S = [['AB', 'DE'], ['BC', 'EF'], ['AC', 'DF']], i = kb(3, 'pt'), n = R(3, 12);
      return G4.shuf({ kind: 'pick', say: 'Which side is also ' + n + ' cm?', show: tell('Triangle ABC ≅ triangle DEF. The letters match in order.') + Bs(S[i][0] + ' = ' + n + ' cm'), opts: [S[i][1], S[(i + 1) % 3][1], S[(i + 2) % 3][1]], right: 0, n: S[i][1], short: 'part ' + S[i][0],
        why: 'A matches D, B matches E, C matches F. So ' + S[i][0] + ' matches <b>' + S[i][1] + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: lines and triangles', n: 6, gen: function (k) { return [I.tri, I.par, I.tri, I.ext, I.par, I.why][k](); } },
    { name: 'Level 2: parallel lines', n: 6, gen: function (k) { return [I.par, I.why, I.ext, I.par, I.same, I.tri][k](); } },
    { name: 'Level 3: say why', n: 6, gen: function (k) { return [I.why, I.part, I.par, I.ext, I.same, I.why][k](); } }
  ];
  var checkSet = function () { return [I.par(), I.why(), I.tri(), I.ext(), I.same(), I.part()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The stick bridge', run: function (sc) {
    PV.show(sc, STAGE.say('Binyamin\'s <em>stick bridge</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Binyamin builds a bridge from craft sticks.</p><p>The top rail and the bottom rail are parallel.</p><p>Slanted sticks cross them.</p><p>He must cut each stick at the right angle.</p></div></div>');
    PV.next('Let\'s find the angles');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The stick bridge', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which angle is the same as 60°?', show: par([[1, '60°'], [5, '?'], [0, 'B']]), opts: ['The ? angle', 'Angle B', 'Neither one'], right: 0, n: 'the ? angle',
      why: 'The ? angle sits in the same place on the other rail: <b>60°</b> too. B is wide: 120°.', pay: 'Same place, same angle!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 115, max: 3, say: 'Warm-up! Subtract.', show: Bs('180 − 65 = ' + Q), short: '180 − 65', why: '180 − 65 = <b>115</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Warm-up! Flip (2, 3) over the x-axis.', show: Bs('(2, 3)'), opts: ['(2, −3)', '(−2, 3)', '(−2, −3)'], right: 0, n: '(2, −3)', short: 'flip', why: 'Over the x-axis, y changes sign: <b>(2, −3)</b>.' }), 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: one crossing', run: function (sc) {
    G4.worked(sc, 'A <em>straight line</em> is 180°.', [par([[1, '60°'], [0, '?']]), Bs('180 − 60 = 120'), par([[1, '60°'], [2, '60°']])],
      ['Two lines cross. Look at one crossing.', 'Side by side on a straight line: they add to 180.', 'Across from each other: vertical angles. They are equal.'], 'Side by side: 180. Across: equal.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: parallel lines', run: function (sc) {
    G4.worked(sc, 'Parallel lines: the <em>same place</em>.', [par([[1, '60°'], [5, '60°']]), Bs('corresponding: equal')],
      ['The slanted line crosses both rails at the same slant.', 'Same place at each crossing: corresponding angles. They are equal.'], 'Same place, same angle.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: inside angles', run: function (sc) {
    G4.worked(sc, 'Inside the <em>rails</em>.', [par([[2, '60°'], [5, '60°']]), Bs('alternate inside: equal'), par([[2, '60°'], [4, '120°']]), Bs('same side: 60 + 120 = 180')],
      ['Inside the rails, on opposite sides of the slant.', 'Alternate inside angles are equal.', 'Inside, on the same side of the slant.', 'Same-side inside angles add to 180.'], 'Alternate: equal. Same side: 180.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: triangles', run: function (sc) {
    G4.worked(sc, 'A triangle is <em>180°</em>.', [tri('50°', '70°', '?'), Bs('180 − 50 − 70 = 60'), tri('50°', '70°', '?', true), Bs('50 + 70 = 120')],
      ['Two angles are 50° and 70°.', 'All three add to 180: C is 60°.', 'Now the outside angle at C.', 'It equals the two far angles: 120°.'], 'Outside angle: add the two far angles.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: say why', run: function (sc) {
    G4.worked(sc, 'A short <em>proof</em>: a reason for each step.', [par([[1, '60°'], [2, '?'], [6, '?']]), Bs('top: 60° · vertical angles'), Bs('bottom: 60° · corresponding'), Bs('ABC ≅ DEF: AB matches DE')],
      ['We know one angle: 60°.', 'Step 1: across from it, 60°. Reason: vertical angles.', 'Step 2: the same place below, 60°. Reason: corresponding angles.', 'Congruent triangles: the letters match in order.'], 'Every step needs a reason.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Sharp or wide? Sharp ones are equal.', false]; PV.ask(sc, I.par(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Same side inside: add to 180.', true];
    PV.ask(sc, { kind: 'who', say: 'One is 70°. Find ?. Who\'s right?', show: par([[2, '70°'], [4, '?']]),
      opts: [{ name: 'Dovid', say: '70°. Parallel lines make equal angles.', pic: PIC.dovid }, { name: 'Tzvi', say: '110°. Same-side inside: 180 − 70.', pic: PIC.tzvi }, { name: 'Yehuda', say: '20°. 90 − 70.', pic: PIC.yehuda }], right: 1,
      why: 'Inside the rails, on the same side: they add to 180. 180 − 70 = <b>110°</b>.', pay: 'Tzvi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['All three add to 180.', true]; PV.ask(sc, I.tri(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Where is each one? Same place? Across? Inside?', true]; PV.ask(sc, I.why(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five angles on the bridge */
  var MY = [
    { kind: 'pad', n: 55, max: 3, who: 'Bottom cut', say: 'Stick 1: the angle at the bottom rail?', show: tell('The stick meets the top rail at 55°.') + par([[1, '55°'], [5, '?']]), short: 'bridge 1', why: 'Corresponding angles: <b>55°</b>.', pay: '55°!' },
    { kind: 'pad', n: 125, max: 3, who: 'Next to it', say: 'Stick 1: the angle next to it?', show: par([[5, '55°'], [4, '?']]), short: 'bridge 2', why: 'A straight line: 180 − 55 = <b>125°</b>.', pay: '125°!' },
    G4.shuf({ kind: 'pick', who: 'The reason', say: 'Stick 2: both are 55°. Why?', show: par([[2, '55°'], [5, '55°']]), opts: [NAME.alt, NAME.v, NAME.same], right: 0, n: 'alternate', short: 'bridge 3', why: '<b>' + NAME.alt + '</b>', pay: 'Alternate inside!' }),
    { kind: 'pad', n: 55, max: 3, who: 'Triangle', say: 'A stick triangle: find angle C.', show: tri('55°', '70°', '?'), short: 'bridge 4', why: '180 − 55 − 70 = <b>55°</b>.', pay: '55°!' },
    { kind: 'pad', n: 125, max: 3, who: 'Outside angle', say: 'Find the outside angle at C.', show: tri('55°', '70°', '?', true), short: 'bridge 5', why: '55 + 70 = <b>125°</b>.', pay: '125°!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The bridge angles', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Cut the sticks: five angles.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: MY[mi].who, slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Same-side inside. What went wrong?', show: par([[2, '70°'], [4, '70° ?']]) + G4.oopsShow(PIC.avrumi, 'Avrumi', '70° and 70° ?'),
      opts: ['Same-side inside angles add to 180: 110°.', 'He should double it: 140°.', 'Nothing. Parallel lines make equal angles.'], right: 0, n: 'add to 180',
      why: 'Inside, on the same side: one sharp, one wide. They add to 180.', pay: 'They add to 180!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 110, max: 3, say: 'Fix it. Find ?.', show: par([[2, '70°'], [4, '?']]), short: 'fix', why: '180 − 70 = <b>110°</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.ext(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 13, max: 2, say: 'How long is the long side?', show: Bs('5² + 12² = c²'), short: 'c', why: '25 + 144 = 169. √169 = <b>13</b>.' },
      { kind: 'pad', n: 7, max: 2, say: 'Fill in the whole number below.', show: Bs(Q + ' < √50 < 8'), short: '√50 below', why: '49 < 50 < 64: <b>7</b>.' },
      { kind: 'pad', n: 5, max: 1, say: 'Fill in the top.', show: Bs('0.555... = ' + Q + '/9'), short: '0.555...', why: 'One digit repeats: over 9. <b>5/9</b>.' },
      { kind: 'pad', n: -4, max: 2, neg: true, say: 'Turn halfway round (0, 0). New x?', show: Bs('(4, 1) → (' + Q + ', −1)'), short: 'half turn', why: 'Both signs change: <b>−4</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Equal, or add to <em>180°</em>? Say why.', pic: PIC.scene, alt: PIC.alt, title: 'Your stick bridge', home: 'Find parallel lines and a slanted line at home. Name two equal angles.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-ang9', skill: 'I can find angles with parallel lines and triangles, and say why.', builds: 'Level 8: slide, flip and turn', grower: { label: 'Sticks', slots: 40 }, screens: S }); });
})();
