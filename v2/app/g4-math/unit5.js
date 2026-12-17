/* v2/app/g4-math/unit5.js: Level 4 Math, change big units to small: multiply, then add (customary, metric and time)
   (program.json Level 4 "Change units (customary and metric)", MATH.MEAS.L05.01; 4.MD.A.1-2).
   I can change big units to small units: multiply, then add.
   Builds on g3-math/unit3 (feet, yards, gallons, quarts, pounds: one unit at a time) and time3 (hours and minutes).
   Story: the sukkah; Abba and the boys buy boards and rope at the lumber store, measured in feet and inches, meters, kilograms.
   Model: the units table (1, 2, 3 big units over the small units they hold) and the two-part amount (2 ft 5 in: the feet become inches, then add the 5).
   Facts: 1 ft = 12 in, 1 yd = 3 ft, 1 lb = 16 oz, 1 hr = 60 min, 1 min = 60 sec, 1 m = 100 cm, 1 km = 1,000 m, 1 kg = 1,000 g, 1 L = 1,000 mL.
   Kinds: pad (the table; one unit; two parts; a story), sign (compare two lengths written in different units), pick (which fact), who.
   Two-right test: every answer is worked as big × fact + small; the compare items are worked in the small unit; the 'which fact' decoys
   are real facts of other units (no decoy is also true).
   Mistake met head-on: 2 ft 5 in = 25 in (writing the numbers side by side; a foot is 12 inches, not 10). Big moment: the sukkah order, five items. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-meas0501-today.webp', alt: 'Boys and a father measure a long wooden board in a lumber store, the father holding a sukkah drawing',
    end: '/pics/core-c45-p-sukkah.webp', ealt: 'A father and son build a sukkah at night',
    avi: '/pics/core-f-cast-avi.webp', chaim: '/pics/core-f-cast-chaim.webp', shmuli: '/pics/core-f-cast-shmuli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  /* [big, bigs, small, smalls, fact, most big units, short big, short small] */
  var U = { ft: ['foot', 'feet', 'inch', 'inches', 12, 9, 'ft', 'in'], yd: ['yard', 'yards', 'foot', 'feet', 3, 9, 'yd', 'ft'], lb: ['pound', 'pounds', 'ounce', 'ounces', 16, 6, 'lb', 'oz'],
    hr: ['hour', 'hours', 'minute', 'minutes', 60, 5, 'hr', 'min'], min: ['minute', 'minutes', 'second', 'seconds', 60, 5, 'min', 'sec'],
    m: ['meter', 'meters', 'centimeter', 'centimeters', 100, 9, 'm', 'cm'], km: ['kilometer', 'kilometers', 'meter', 'meters', 1000, 6, 'km', 'm'],
    kg: ['kilogram', 'kilograms', 'gram', 'grams', 1000, 6, 'kg', 'g'], L: ['liter', 'liters', 'milliliter', 'milliliters', 1000, 6, 'L', 'mL'] };
  var CUS = ['ft', 'yd', 'lb', 'hr', 'min'], MET = ['m', 'km', 'kg', 'L'];
  var fmt = function (n) { return PV.fmt ? PV.fmt(n) : String(n); };
  var nm = function (u, n, small) { var x = U[u]; return n + ' ' + (small ? (n === 1 ? x[2] : x[3]) : (n === 1 ? x[0] : x[1])); };
  var two = function (u, a, b) { return a + ' ' + U[u][6] + ' ' + b + ' ' + U[u][7]; };
  /* the units table: 1..4 big units over their small units, one cell missing */
  var table = function (u, miss) { var x = U[u], cell = 'padding:4px 10px;min-width:2.4em;border:2px solid #3a2510;font-weight:800;font-size:1.15em;background:#fffdf5';
    var r1 = '', r2 = ''; for (var i = 1; i <= 4; i++) { r1 += '<td style="' + cell + '">' + i + '</td>'; r2 += '<td style="' + cell + (i === miss ? ';color:#e0452b' : '') + '">' + (i === miss ? '?' : fmt(i * x[4])) + '</td>'; }
    return '<div style="text-align:center"><table style="margin:0 auto;border-collapse:collapse;text-align:center"><tr><th style="padding:4px 8px;font-size:.85em">' + x[6] + '</th>' + r1 + '</tr><tr><th style="padding:4px 8px;font-size:.85em">' + x[7] + '</th>' + r2 + '</tr></table></div>'; };
  var I = {
    /* fill the table */
    tab: function (u) { u = u || PV.pick(['ft', 'yd', 'lb', 'm']); var x = U[u], k = R(3, 4), n = k * x[4];
      return { kind: 'pad', n: n, max: 4, say: 'Fill in the table.', show: table(u, k), short: 'table ' + k + ' ' + x[6],
        why: 'Each ' + x[0] + ' adds ' + x[4] + '. ' + k + ' × ' + x[4] + ' = <b>' + fmt(n) + '</b>.' }; },
    /* one unit: big to small */
    one: function (u) { u = u || PV.pick(MET.concat(['ft', 'lb', 'hr'])); var x = U[u], a = R(2, x[5]), n = a * x[4];
      return { kind: 'pad', n: n, max: 4, say: 'Change it to ' + x[3] + '.', show: B(nm(u, a) + ' = ' + Q + ' ' + x[7]), short: a + ' ' + x[6] + ' to ' + x[7],
        why: '1 ' + x[0] + ' = ' + fmt(x[4]) + ' ' + x[3] + '. ' + a + ' × ' + fmt(x[4]) + ' = <b>' + fmt(n) + '</b>.' }; },
    /* two parts: multiply, then add */
    mix: function (u) { u = u || PV.pick(['ft', 'ft', 'yd', 'lb', 'hr', 'min', 'm']); var x = U[u], a = R(1, Math.min(x[5], 6)), b = R(1, x[4] - 1); if (x[4] > 20) b = R(1, Math.min(x[4] - 1, 59)); var n = a * x[4] + b;
      return { kind: 'pad', n: n, max: 4, say: 'Change it all to ' + x[3] + '.', show: B(two(u, a, b) + ' = ' + Q + ' ' + x[7]), short: two(u, a, b),
        why: a + ' × ' + x[4] + ' = ' + a * x[4] + '. Then add ' + b + ': ' + a * x[4] + ' + ' + b + ' = <b>' + n + '</b>.' }; },
    /* compare two amounts in different units (worked in the small unit) */
    cmp: function (us) { var u = PV.pick(us || ['ft', 'yd', 'lb', 'hr', 'm']), x = U[u], a = R(2, 5), big = a * x[4], kind = R(0, 2), s = kind === 0 ? big : kind === 1 ? big + R(1, Math.min(9, x[4] - 1)) : big - R(1, Math.min(9, x[4] - 1)), sw = R(0, 1);
      if (u === 'ft' && kind) s = big + (kind === 1 ? 1 : -1) * R(2, 9);   /* near 10 × a, the "10 in a foot" trap: 4 ft vs 41 in */
      var la = a + ' ' + x[6], lb = s + ' ' + x[7], g = big > s ? '>' : big < s ? '<' : '=';
      var it = { kind: 'sign', a: big, b: s, la: la, lb: lb, n: g, say: 'Compare. Tap <, = or >.', short: la + ' ? ' + lb,
        why: a + ' ' + x[6] + ' = ' + big + ' ' + x[7] + '. ' + (g === '=' ? 'The same: <b>' + la + ' = ' + lb + '</b>.' : big + ' ' + (g === '>' ? 'is more than' : 'is less than') + ' ' + s + '. So <b>' + la + ' ' + (g === '>' ? '&gt;' : '&lt;') + ' ' + lb + '</b>.') };
      if (sw) { it.a = s; it.b = big; it.la = lb; it.lb = la; it.n = g === '>' ? '<' : g === '<' ? '>' : '='; it.short = lb + ' ? ' + la;
        it.why = a + ' ' + x[6] + ' = ' + big + ' ' + x[7] + '. So <b>' + lb + ' ' + (it.n === '>' ? '&gt;' : it.n === '<' ? '&lt;' : '=') + ' ' + la + '</b>.'; }
      return it; },
    /* which fact: three real facts, one of them for this unit */
    fact: function () { var u = PV.pick(['ft', 'yd', 'lb', 'm', 'kg', 'hr']), x = U[u], others = ['ft', 'yd', 'lb', 'm', 'kg', 'hr'].filter(function (v) { return v !== u && U[v][4] !== x[4]; }),
        o2 = PV.pick(others), o3 = PV.pick(others.filter(function (v) { return v !== o2 && U[v][4] !== U[o2][4]; }));
      return { kind: 'pick', say: 'How many ' + x[3] + ' in 1 ' + x[0] + '?', opts: [fmt(x[4]), fmt(U[o2][4]), fmt(U[o3][4])], right: 0, n: fmt(x[4]), short: '1 ' + x[6] + ' = ? ' + x[7],
        why: '1 ' + x[0] + ' = <b>' + fmt(x[4]) + ' ' + x[3] + '</b>.' }; },
    /* a two-step story: change, then add or take away */
    story: function (k) { k = k || PV.pick(['cut', 'join']); var a = R(3, 6), b = R(1, 11), c = R(2, 9), L = a * 12 + b, n = k === 'cut' ? L - c : L + c;
      var say = k === 'cut' ? 'A board is ' + two('ft', a, b) + '. He saws off ' + c + ' in. How many inches now?' : 'A rope is ' + two('ft', a, b) + '. He ties on ' + c + ' in more. How many inches now?';
      var sp = say.lastIndexOf('. ');
      return { kind: 'pad', n: n, max: 3, say: say.slice(sp + 2), show: '<div class="tstory">' + say.slice(0, sp + 1) + '</div>', short: 'story ' + k + ' ' + two('ft', a, b),
        why: a + ' ft = ' + a * 12 + ' in, + ' + b + ' = ' + L + ' in. ' + (k === 'cut' ? 'Sawed off: ' + L + ' − ' + c : 'Tied on: ' + L + ' + ' + c) + ' = <b>' + n + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: the table', n: 6, gen: function (k) { return [function () { return I.tab(); }, function () { return I.one(); }, I.fact, function () { return I.tab(); }, function () { return I.one(); }, function () { return I.one('m'); }][k](); } },
    { name: 'Level 2: multiply, then add', n: 6, gen: function (k) { return [function () { return I.mix('ft'); }, function () { return I.mix(); }, I.cmp, function () { return I.mix(); }, function () { return I.one(); }, function () { return I.mix(); }][k](); } },
    { name: 'Level 3: compare and stories', n: 6, gen: function (k) { return [I.cmp, function () { return I.story(); }, function () { return I.mix(); }, I.cmp, function () { return I.story(); }, I.fact][k](); } }
  ];
  var checkSet = function () { return [I.tab(), I.one(), I.mix('ft'), I.mix(), I.cmp(), I.story()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The sukkah order', run: function (sc) {
    PV.show(sc, STAGE.say('The sukkah plan says <em>inches</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The plan needs 70 inches.</p><p>The store sells boards in feet.</p><p>Is a 6 ft board long enough?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The sukkah order', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 72, b: 70, la: '6 ft', lb: '70 in', n: '>', say: 'The board or the plan? Tap <, = or >.', short: '6 ft ? 70 in',
      why: '6 ft = 6 × 12 = 72 in. 72 is more than 70. <b>6 ft &gt; 70 in</b>: long enough!', pay: 'Long enough!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, max: 2, say: 'Warm-up! 3 yards. How many feet?', show: B('3 yd = ' + Q + ' ft'), short: '3 yd', why: '1 yard = 3 feet. 3 × 3 = <b>9</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 96, max: 3, say: 'Warm-up! Multiply.', show: B('8 × 12 = ' + Q), short: '8 × 12', why: '8 × 10 = 80. 8 × 2 = 16. 80 + 16 = <b>96</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: big to small', run: function (sc) {
    G4.worked(sc, 'Big units hold <em>many</em> small units.', [table('ft', 0), table('m', 0), B('4 m = 4 × 100 = 400 cm')],
      ['1 foot is 12 inches. Each foot adds 12.', '1 meter is 100 centimeters.', 'Big to small: multiply.'], 'Big to small: <b>multiply by the fact</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: two parts', run: function (sc) {
    G4.worked(sc, 'Change <em>2 ft 5 in</em> to inches.', [B('2 ft 5 in'), B('2 × 12 = 24'), B('24 + 5 = 29 in')],
      ['Two parts: feet and inches.', 'The feet first: multiply.', 'Then add the inches.'], 'Multiply, then add: <b>29 inches</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: compare', run: function (sc) {
    G4.worked(sc, 'Compare <em>3 kg</em> and <em>2,800 g</em>.', [B('3 kg &nbsp; 2,800 g'), B('3 × 1,000 = 3,000 g'), B('3,000 g &gt; 2,800 g')],
      ['Two units. Make them the same.', '1 kg = 1,000 g.', 'Same units: now compare.'], 'Same unit first. So <b>3 kg &gt; 2,800 g</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each step adds the same.', true]; PV.ask(sc, I.tab('ft'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many cm in 1 m?', true];
    PV.ask(sc, { kind: 'who', say: '3 m = ? cm. Who\'s right?', show: B('3 m = ' + Q + ' cm'),
      opts: [{ name: 'Chaim', say: '30. I times by 10.', pic: PIC.chaim }, { name: 'Avi', say: '300. Each meter is 100 cm.', pic: PIC.avi }, { name: 'Shmuli', say: '103. I added 100.', pic: PIC.shmuli }], right: 1,
      why: '1 m = 100 cm, so 3 × 100 = <b>300</b>. Chaim used 10. Shmuli added once instead of 3 times.', pay: 'Avi used the right fact!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The feet first, then add.', true]; PV.ask(sc, I.mix('ft'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Change both to the small unit.', true]; PV.ask(sc, I.cmp(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the sukkah order: five items */
  var ORD = [
    ['Walls', function () { var it = I.mix('ft'); it.say = 'The walls. Change it all to inches.'; return it; }],
    ['Rope', function () { var it = I.one('m'); it.say = 'The rope. Change it to centimeters.'; return it; }],
    ['Nails', function () { var it = I.one('kg'); it.say = 'The nails. Change it to grams.'; return it; }],
    ['The board', function () { return I.story('cut'); }],
    ['Two boards', function () { var it = I.cmp(['ft', 'yd', 'm']); it.say = 'Two boards. Tap <, = or >.'; return it; }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The sukkah order', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five things for the sukkah.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': ready!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid got 25 inches. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '2 ft 5 in = 25 in ?'),
      opts: ['He wrote 2 and 5 side by side. A foot is 12 inches.', 'He should take away 5.', 'Feet are smaller than inches.'], right: 0, n: 'wrote 2 and 5 side by side',
      why: '2 ft = 24 in. Then add 5: 29 in.', pay: 'Multiply, then add!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 29, max: 2, say: 'Fix it. Change it to inches.', show: B('2 ft 5 in = ' + Q + ' in'), short: '2 ft 5 in', why: '2 × 12 = 24. 24 + 5 = <b>29</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 4.05, max: 3, dec: true, say: 'Line up the points. Add.', show: B('2.8 + 1.25 = ' + Q), short: '2.8 + 1.25', why: '2.80 + 1.25 = <b>4.05</b>.' },
      { kind: 'pick', say: 'An angle is 90°. What kind is it?', opts: ['Acute', 'Right', 'Obtuse'], right: 1, n: 'right', short: '90°', why: 'A square corner, 90°: <b>right</b>.' },
      I.mix(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'sign', a: 0.305, b: 0.35, la: '0.305', lb: '0.35', n: '<', say: 'Compare. Tap <, = or >.', short: '0.305 ? 0.35', why: '0.305 and 0.350: 305 thousandths is less. <b>0.305 &lt; 0.35</b>.' },
      { kind: 'pad', n: 7, max: 2, say: 'Add the fractions. How many eighths?', show: B('3/8 + 4/8 = ' + Q + '/8'), short: '3/8 + 4/8', why: '3 eighths + 4 eighths = <b>7</b> eighths.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Big to small: <em>multiply, then add</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your sukkah order', home: 'Measure a table in feet and inches. Change it to inches.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-unit5', skill: 'I can change big units to small units: multiply, then add.', builds: 'Changing units, one unit at a time (Level 3)', grower: { label: 'Boards', slots: 40 }, screens: S }); });
})();
