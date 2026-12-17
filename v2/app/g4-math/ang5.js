/* v2/app/g4-math/ang5.js: Level 4 Math, angles in degrees: measure with a protractor, name acute, right, obtuse and straight, and add angles that sit side by side
   (program.json Level 4 "Lines, rays, angles; measure angles", MATH.GEO.L05.01; 4.MD.C.5-7, 4.G.A.1).
   I can measure an angle in degrees and name its kind. Builds on g3-math/geo3 (right angles: bigger or smaller than a square corner).
   Story: Zeidy's workshop; the boys cut the pieces of a bookshelf and a birdhouse, and every cut has its angle.
   Model: a protractor drawn with its two rows of numbers (the inside row starts at 0 on the right, the outside row at 0 on the left);
   the angle's rays sit on it, one ray always on a 0. Angles are whole tens, so he counts the small marks from the nearest number.
   Kinds: pick (read the protractor: the right reading, the other row's reading, and ten off; the kind of angle from its degrees), pad (type the degrees;
   join two angles; the missing part), findall (tap every obtuse / acute angle from 5 cards with their degrees: 90 is always one card), who.
   Mistake met head-on: reading the wrong row (a 40° angle read as 140°). The check: smaller than a square corner? Then less than 90.
   Big moment: five workshop cuts. Two-right test: 90 is never a reading item (both rows say 90 there); every reading decoy differs from the answer. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/carpenter-tool-chest.webp', alt: 'A wooden tool chest with a saw, a wood plane and a hammer on top',
    end: '/pics/core-math-geo0501-today.webp', ealt: 'Two boys hold a big metal carpenter square against the corner of a sukkah wall',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', eli: '/pics/core-f-cast-eli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var rad = Math.PI / 180;
  /* the protractor: th = the second ray's angle from the right; left: the first ray lies on the left 0 (the outside row) */
  var prot = function (th, left, o) { o = o || {}; var cx = 160, cy = 150, P = function (a, r) { return [(cx + r * Math.cos(a * rad)).toFixed(1), (cy - r * Math.sin(a * rad)).toFixed(1)]; }, h, a;
    h = '<svg viewBox="0 0 320 170" style="width:' + (o.w || 360) + 'px;max-width:100%;height:auto" role="img" aria-label="an angle on a protractor">';
    h += '<path d="M ' + P(0, 128).join(' ') + ' A 128 128 0 0 0 ' + P(180, 128).join(' ') + ' Z" fill="#fdf3d6" stroke="#8a6a2a" stroke-width="2"/>';
    var b0 = left ? 180 : 0, lo = Math.min(b0, th), hi = Math.max(b0, th), s = P(lo, 30), e = P(hi, 30);
    h += '<path d="M ' + cx + ' ' + cy + ' L ' + s.join(' ') + ' A 30 30 0 0 0 ' + e.join(' ') + ' Z" fill="#e0452b" fill-opacity=".22"/>';
    /* the rays first, ending at the marks, so every number is drawn on top of them (with a halo) and none is hidden */
    [b0, th].forEach(function (z) { var t = P(z, 124); h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + t[0] + '" y2="' + t[1] + '" stroke="#1d2b36" stroke-width="4.5" stroke-linecap="round"/>'; });
    for (a = 0; a <= 180; a += 10) { var p1 = P(a, a % 30 === 0 ? 112 : 118), p2 = P(a, 128); h += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#5a4520" stroke-width="' + (a % 30 === 0 ? 2.2 : 1.3) + '"/>'; }
    var T = function (x, y, t, c) { return '<text x="' + x + '" y="' + y + '" font-size="13" font-weight="800" text-anchor="middle" fill="' + c + '" stroke="#fdf3d6" stroke-width="4" paint-order="stroke">' + t + '</text>'; };
    for (a = 0; a <= 180; a += 30) { var q = P(a, 99), u = P(a, 141), up = a % 180 === 0 ? -9 : 0; h += T(q[0], +q[1] + 5 + up, a, '#2c6aad') + T(u[0], +u[1] + 4 + up, 180 - a, '#8a3a1a'); }
    return h + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#1d2b36"/></svg>'; };
  /* a plain angle: one ray along the floor, one at d degrees; lab: its degrees written in the opening */
  var ang = function (d, lab, w) { var x = 40 + 110 * Math.cos(d * rad), y = 130 - 110 * Math.sin(d * rad), m = d / 2 * rad, lx = 40 + 52 * Math.cos(m), ly = 130 - 52 * Math.sin(m) + 6;
    return '<svg viewBox="-80 0 310 150" style="width:' + (w || 300) + 'px;max-width:100%;height:auto" role="img" aria-label="an angle"><line x1="40" y1="130" x2="210" y2="130" stroke="#1d2b36" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="40" y1="130" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#1d2b36" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="130" r="6" fill="#2c6aad"/>' +
      (d === 90 ? '<polyline points="40,112 58,112 58,130" fill="none" stroke="#e0452b" stroke-width="3"/>' : '') +
      (lab ? '<text x="' + (d > 150 ? 40 : lx).toFixed(1) + '" y="' + (d > 150 ? 110 : ly).toFixed(1) + '" font-size="' + (w && w < 200 ? 30 : 22) + '" font-weight="800" text-anchor="middle" fill="#2c3e50">' + lab + '</text>' : '') + '</svg>'; };
  /* two angles side by side: a from the floor, then b on top of it; labels for each part (null: '?') */
  var two = function (a, b, la, lb) { var cx = 60, cy = 140, P = function (z, r) { return [(cx + r * Math.cos(z * rad)).toFixed(1), (cy - r * Math.sin(z * rad)).toFixed(1)]; },
      h = '<svg viewBox="-100 0 380 160" style="width:340px;max-width:100%;height:auto" role="img" aria-label="two angles side by side">';
    [0, a, a + b].forEach(function (z, i) { var t = P(z, 150); h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + t[0] + '" y2="' + t[1] + '" stroke="' + (i === 1 ? '#2c6aad' : '#1d2b36') + '" stroke-width="5" stroke-linecap="round"/>'; });
    var A = P(a / 2, 78), B = P(a + b / 2, 78);
    h += '<text x="' + A[0] + '" y="' + (+A[1] + 7) + '" font-size="21" font-weight="800" text-anchor="middle" fill="#2c3e50">' + la + '</text><text x="' + B[0] + '" y="' + (+B[1] + 7) + '" font-size="21" font-weight="800" text-anchor="middle" fill="#2c3e50">' + lb + '</text>';
    return box(h + '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#2c6aad"/></svg>'); };
  var KIND = ['Acute', 'Right', 'Obtuse', 'Straight'];
  var kindOf = function (d) { return d < 90 ? 0 : d === 90 ? 1 : d < 180 ? 2 : 3; };
  var KWHY = ['Less than 90°: <b>acute</b>.', 'Exactly 90°, a square corner: <b>right</b>.', 'More than 90° and less than 180°: <b>obtuse</b>.', 'Exactly 180°, a flat line: <b>straight</b>.'];
  var deg = function () { var d; do { d = 10 * R(2, 16); } while (d === 90); return d; };
  var I = {
    /* read the protractor: the answer, the other row (180 − d) and ten off; never 90 */
    read: function (d, left) { d = d || deg(); left = left == null ? R(0, 1) === 1 : left; var th = left ? 180 - d : d, near = PV.pick([d - 10, d + 10].filter(function (x) { return x !== 180 - d && x >= 10 && x <= 170; }));
      return { kind: 'pick', say: 'How many degrees? Start at the 0 on a ray.', show: box(prot(th, left)), opts: [d + '°', (180 - d) + '°', near + '°'], right: 0, n: d + '°', short: 'read ' + d,
        why: 'One ray sits on the 0 of the ' + (left ? 'outside' : 'inside') + ' row. Count up from that 0: <b>' + d + '°</b>. ' + (d < 90 ? 'Smaller than a square corner, so less than 90.' : 'Wider than a square corner, so more than 90.') }; },
    /* the same, typed */
    type: function () { var d = deg(), left = R(0, 1) === 1, th = left ? 180 - d : d;
      return { kind: 'pad', n: d, max: 3, say: 'Measure it. Type the degrees.', show: box(prot(th, left)), short: 'measure ' + d,
        why: 'Start at the 0 on the ' + (left ? 'left' : 'right') + ' ray. Count up: <b>' + d + '°</b>.' }; },
    name: function (d) { d = d || PV.pick([10 * R(1, 8) + 5 * R(0, 1), 90, 90 + 5 * R(1, 17), 180]); var k = kindOf(d);
      return { kind: 'pick', say: 'An angle is ' + d + '°. What kind is it?', show: box(ang(d, d + '°')), opts: KIND, right: k, n: KIND[k], short: d + '° is ' + KIND[k].toLowerCase(), why: KWHY[k] }; },
    join: function () { var a = 5 * R(3, 12), b = 5 * R(3, 12);
      return { kind: 'pad', n: a + b, max: 3, say: 'Two angles side by side. How big is the whole angle?', show: two(a, b, a + '°', b + '°'), short: a + '° + ' + b + '°', why: 'Add the parts: ' + a + ' + ' + b + ' = <b>' + (a + b) + '°</b>.' }; },
    part: function () { var w = 10 * R(9, 16), a = 5 * R(4, w / 5 - 4), b = w - a;
      return { kind: 'pad', n: b, max: 3, say: 'The whole angle is ' + w + '°. How big is the ? part?', show: two(a, b, a + '°', '?'), short: w + '° − ' + a + '°', why: 'Whole minus the part: ' + w + ' − ' + a + ' = <b>' + b + '°</b>.' }; },
    /* tap every obtuse (or acute) angle: 5 cards, always a 90 among them (it is neither) */
    tap: function (want) { want = want || PV.pick(['obtuse', 'acute']); var ob = [95, 110, 120, 135, 150, 165], ac = [20, 35, 45, 60, 75, 85], A = mix(ac).slice(0, 2), O = mix(ob).slice(0, 2), x = want === 'obtuse' ? PV.pick(ac) : PV.pick(ob);
      while (A.indexOf(x) >= 0 || O.indexOf(x) >= 0) x = want === 'obtuse' ? PV.pick(ac) : PV.pick(ob);
      var ds = mix(A.concat(O, [90])), card = function (d) { return ang(d, d + '°', 150); }, find = want === 'obtuse' ? O : A;
      return { kind: 'findall', say: 'Tap every <em>' + want + '</em> angle.', cards: ds.map(card), find: ds.filter(function (d) { return find.indexOf(d) >= 0; }).map(card), n: find.join('°, ') + '°', short: 'tap ' + want,
        why: (want === 'obtuse' ? 'More than 90°: ' : 'Less than 90°: ') + find.join('° and ') + '°. 90° is right, not ' + want + '.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: read and name', n: 6, gen: function (k) { return [I.read, I.name, I.read, I.name, I.tap, I.read][k](); } },
    { name: 'Level 2: measure it yourself', n: 6, gen: function (k) { return [I.type, I.read, I.join, I.type, I.tap, I.name][k](); } },
    { name: 'Level 3: parts of an angle', n: 6, gen: function (k) { return [I.part, I.type, I.join, I.read, I.part, I.type][k](); } }
  ];
  var checkSet = function () { return [I.read(), I.type(), I.name(), I.join(), I.part(), I.tap()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Zeidy\'s workshop', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy is building a <em>bookshelf</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Every cut has an angle.</p><p>"Bigger" is not enough.</p><p>Zeidy needs the exact size!</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zeidy\'s workshop', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which cut is wider than a square corner?', show: '<div style="display:flex;justify-content:center;gap:6px;flex-wrap:wrap">' + [ang(60), ang(90), ang(130)].map(function (a, i) { return '<div style="width:220px"><b>' + (i + 1) + '</b>' + a + '</div>'; }).join('') + '</div>',
      opts: ['Cut 1', 'Cut 2', 'Cut 3'], right: 2, n: 'Cut 3', why: 'Cut 3 opens wider than a square corner. But how much wider? Degrees tell us!', pay: 'Cut 3!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Warm-up! Is it a square corner? Compare.', show: box(ang(40)), opts: ['A right angle', 'Smaller than a right angle', 'Bigger than a right angle'], right: 1, n: 'smaller', short: 'angle 40',
      why: 'It is narrower than a square corner: <b>smaller than a right angle</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Warm-up! Two rays from one point make a ...', opts: ['An angle', 'A segment', 'A line'], right: 0, n: 'an angle', short: 'two rays', why: 'Two rays from one point: <b>an angle</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: degrees', run: function (sc) {
    G4.worked(sc, 'We measure angles in <em>degrees</em> (°).', [box(ang(90, '90°')), box(ang(180, '180°')), box(ang(45, '45°'))],
      ['A square corner is 90°.', 'A flat, straight line is 180°.', 'Half a square corner is 45°.'], 'Degrees tell <b>how wide</b> an angle opens.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the protractor', run: function (sc) {
    G4.worked(sc, 'A <em>protractor</em> measures angles.', [box(prot(50, false)), box(prot(50, false)), box(prot(50, false))],
      ['Put the dot on the corner.', 'Put one ray on a 0.', 'Count up from that 0: 30, 40, 50.'], 'This angle is <b>50°</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the right row', run: function (sc) {
    G4.worked(sc, 'Two rows of numbers. Use the one that <em>starts at your ray</em>.', [box(prot(140, true)), box(prot(140, true)), box(prot(140, true))],
      ['The ray lies on the left 0.', 'The outside row starts there. Count up: 40.', 'Check: it is smaller than a square corner.'], 'The angle is <b>40°</b>, not 140°.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: kinds of angles', run: function (sc) {
    G4.worked(sc, 'Name an angle by its <em>degrees</em>.', [box(ang(50, '50°')), box(ang(90, '90°')), box(ang(130, '130°')), box(ang(180, '180°'))],
      ['Less than 90°: acute.', 'Exactly 90°: right.', 'Between 90° and 180°: obtuse.', 'Exactly 180°: straight.'], 'Compare it with <b>90°</b> and <b>180°</b>.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: angles add', run: function (sc) {
    G4.worked(sc, 'Angles side by side <em>add up</em>.', [two(30, 45, '30°', '45°'), two(30, 45, '30°', '45°'), two(30, 45, '30°', '?')],
      ['One part is 30°. One part is 45°.', 'The whole angle: 30 + 45 = 75°.', 'Know the whole? Take away a part.'], 'Whole = <b>part + part</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which ray sits on a 0?', true];
    var it = I.read(70, false); it.pay = '70°!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Smaller or bigger than 90?', true];
    PV.ask(sc, { kind: 'who', say: 'How many degrees? Who\'s right?', show: box(prot(150, true)),
      opts: [{ name: 'Avi', say: '150°', pic: PIC.avi }, { name: 'Eli', say: '30°', pic: PIC.eli }, { name: 'Chaim', say: '40°', pic: PIC.chaim }], right: 1,
      why: 'The ray lies on the left 0, so read the outside row: <b>30°</b>. Avi read the inside row. Chaim counted one mark too many.', pay: 'Eli used the right row!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is it more than 90°?', true]; PV.ask(sc, I.name(115), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add the two parts.', true]; PV.ask(sc, I.join(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five workshop cuts */
  var CUT = [
    ['Shelf brace', function () { var it = I.type(); it.say = 'The shelf brace. Measure the cut.'; return it; }],
    ['Back board', function () { return I.name(180); }],
    ['Birdhouse roof', function () { var it = I.read(); it.say = 'The birdhouse roof. How many degrees?'; return it; }],
    ['Corner piece', function () { var it = I.join(); it.say = 'Two pieces meet. How big is the whole angle?'; return it; }],
    ['Last cut', function () { var it = I.part(); it.say = 'Zeidy needs ' + it.short.split(' ')[0] + ' in all. How big is the ? cut?'; return it; }]
  ], ci = 0;
  S.push({ id: 'big', sec: 'build', label: 'Workshop cuts', run: function bigRun(sc) {
    var o = CUT[ci], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five cuts for the bookshelf.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': cut!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.n) }); ci++; if (ci < CUT.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says this angle is 140°. What went wrong?', show: '<div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover">' + prot(40, false, { w: 300 }) + '</div>',
      opts: ['He read the row that does not start at his ray.', 'He put the dot on the wrong corner.', 'He counted the small marks by fives.'], right: 0, n: 'the wrong row',
      why: 'The ray lies on the inside 0, so read the inside row: 40°. It is smaller than a square corner, so it cannot be 140°.', pay: 'Read the right row!' }, 'learn', function () {
      var it = I.read(null, true); it.say = 'Fix it. Use the row that starts at the ray.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 1368, max: 4, say: 'Multiply.', show: G4.big('456 × 3 = ?'), short: '456 × 3', why: '400 × 3 = 1,200. 50 × 3 = 150. 6 × 3 = 18. In all <b>1,368</b>.' },
      { kind: 'pad', n: 30, max: 2, say: 'A garden is 9 feet by 6 feet. How much string goes around?', show: G4.big('9 + 6 + 9 + 6 = ?'), short: 'around 9 by 6', why: '9 + 6 + 9 + 6 = <b>30 feet</b>.' },
      I.name(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 48000, max: 5, say: 'Round 47,620 to the nearest thousand.', show: G4.big('47,620'), short: 'round 47,620', why: 'The hundreds digit is 6: round up. <b>48,000</b>.' },
      I.type()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Start at the 0 on a ray. <em>Count up.</em>', pic: PIC.end, alt: PIC.ealt, title: 'Your bookshelf cuts', home: 'Find an acute, a right and an obtuse angle at home.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-ang5', skill: 'I can measure an angle in degrees and name its kind.', builds: 'Right angles and square corners (Level 3)', grower: { label: 'Shelf boards', slots: 40 }, screens: S }); });
})();
