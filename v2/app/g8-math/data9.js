/* v2/app/g8-math/data9.js: Level 8 Math, box plots and spread (MATH.STAT.L09.01 on the map; 6.SP.4-5 / 7.SP.3-4, Pre-Algebra ch. 12).
   I can make a box plot and tell which data is more spread out. Builds on g6-math stat7 (mean, median, mode).
   Story: Yehuda and Dovid grow seedlings in two beds, one in the sun and one in the shade, and measure them in cm.
   Model (traditional, RULES 18): sort the data; the median is the middle; the lower quartile Q1 is the median of the lower half and
   Q3 of the upper half (the middle number left out); the box plot shows min, Q1, median, Q3, max; range = max − min; the
   interquartile range IQR = Q3 − Q1 is the spread of the middle half; a bigger IQR is more spread out.
   Counting and probability were met in g6-math prob7; two-way tables come next in table9.
   Kinds: pad (median, quartile, range, IQR), pick (which plot fits the data; which bed is more spread out), who.
   Two-right test (PROMPT-V6 section 4): data have 7 or 11 different values, so every quartile is one of them; plots to choose from
   differ in at least one of the five numbers; compared IQRs differ by 2 or more; every key is worked from the list or the drawn
   plot (aria-label checked against the drawn lines) by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: taking the middle number without sorting. Big moment: compare the two beds, five steps.
   Who's right? turn: Avrumi (vol9 Yehuda). Oops: Tzvi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/core-math-stat0501-today.webp', alt: 'A boy measures seedlings with a ruler while his friend marks Xs on a clipboard',
    avrumi: '/pics/core-c45-cast-avrumi.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', dovid: '/pics/core-c45-cast-dovid.webp', yehuda: '/pics/core-c45-cast-yehuda.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var Ls = function (t) { return B('<span style="font-size:' + (t.length > 24 ? '.5' : '.62') + 'em;white-space:normal;display:inline-block;max-width:92%">' + t + '</span>'); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var shuf = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  /* n different heights 4..30, sorted, and their five numbers */
  var data = function (n) { var s = []; while (s.length < n) { var v = R(4, 30); if (s.indexOf(v) < 0) s.push(v); } s.sort(function (a, b) { return a - b; }); return s; };
  var five = function (s) { var n = s.length, h = (n - 1) / 2, lo = s.slice(0, h), hi = s.slice(h + 1); return [s[0], lo[(lo.length - 1) / 2], s[h], hi[(hi.length - 1) / 2], s[n - 1]]; };
  var list = function (s) { return s.join(', '); };
  /* a box plot on 0-30 cm. f = [min, Q1, median, Q3, max]. Plain math model. */
  var X = function (v) { return 20 + v * 260 / 30; };
  var plot = function (f, name, small) { var y = 26, h = '';
    h += '<line x1="' + X(f[0]) + '" y1="' + y + '" x2="' + X(f[1]) + '" y2="' + y + '" stroke="#2b2b2b" stroke-width="2.5" data-w="lo"/><line x1="' + X(f[3]) + '" y1="' + y + '" x2="' + X(f[4]) + '" y2="' + y + '" stroke="#2b2b2b" stroke-width="2.5" data-w="hi"/>' +
      '<line x1="' + X(f[0]) + '" y1="' + (y - 9) + '" x2="' + X(f[0]) + '" y2="' + (y + 9) + '" stroke="#2b2b2b" stroke-width="2.5" data-f="0"/><line x1="' + X(f[4]) + '" y1="' + (y - 9) + '" x2="' + X(f[4]) + '" y2="' + (y + 9) + '" stroke="#2b2b2b" stroke-width="2.5" data-f="4"/>' +
      '<rect x="' + X(f[1]) + '" y="' + (y - 15) + '" width="' + (X(f[3]) - X(f[1])) + '" height="30" fill="#cfe3f5" stroke="#2f6fc0" stroke-width="2.5" data-f="13"/>' +
      '<line x1="' + X(f[2]) + '" y1="' + (y - 15) + '" x2="' + X(f[2]) + '" y2="' + (y + 15) + '" stroke="#d9473b" stroke-width="3.5" data-f="2"/>';
    var ax = '<line x1="20" y1="56" x2="280" y2="56" stroke="#5a3a1a" stroke-width="2"/>';
    for (var v = 0; v <= 30; v += 1) ax += '<line x1="' + X(v) + '" y1="' + (v % 5 ? 53 : 50) + '" x2="' + X(v) + '" y2="56" stroke="#5a3a1a" stroke-width="' + (v % 5 ? 1 : 2) + '"/>' + (v % 5 ? '' : '<text x="' + X(v) + '" y="72" text-anchor="middle" font-size="12" fill="#5a3a1a">' + v + '</text>');
    return '<div style="text-align:center">' + (name ? '<div style="font-weight:700;margin-top:2px">' + name + '</div>' : '') + '<svg width="300" height="78" viewBox="0 0 300 78" style="max-width:82vw;height:auto" role="img" aria-label="a box plot: min ' + f[0] + ', Q1 ' + f[1] + ', median ' + f[2] + ', Q3 ' + f[3] + ', max ' + f[4] + '">' + h + ax + '</svg></div>'; };
  var NM = { 0: 'smallest', 1: 'Q1', 2: 'median', 3: 'Q3', 4: 'biggest' };
  var I = {
    /* the median, unsorted */
    med: function () { var s = data(kb(2, 'md') ? 7 : 11), f = five(s);
      return { kind: 'pad', n: f[2], max: 2, say: 'Find the median height.', show: tell('Heights in cm:') + Ls(list(shuf(s))), short: 'median',
        why: 'Sort: ' + list(s) + '. The middle one: <b>' + f[2] + '</b>.' }; },
    /* a quartile */
    q: function () { var s = data(7), f = five(s), up = kb(2, 'qq');
      return { kind: 'pad', n: up ? f[3] : f[1], max: 2, say: up ? 'Find Q3, the upper quartile.' : 'Find Q1, the lower quartile.', show: tell('Sorted heights in cm:') + Ls(list(s)), short: up ? 'Q3' : 'Q1',
        why: 'The median is ' + f[2] + '. The ' + (up ? 'upper' : 'lower') + ' half: ' + list(up ? s.slice(4) : s.slice(0, 3)) + '. Its middle: <b>' + (up ? f[3] : f[1]) + '</b>.' }; },
    /* IQR from a list */
    iqr: function () { var s = data(7), f = five(s);
      return { kind: 'pad', n: f[3] - f[1], max: 2, say: 'Find the IQR: Q3 − Q1.', show: tell('Sorted heights in cm:') + Ls(list(s)), short: 'IQR',
        why: 'Q1 = ' + f[1] + ', Q3 = ' + f[3] + '. ' + f[3] + ' − ' + f[1] + ' = <b>' + (f[3] - f[1]) + '</b>.' }; },
    /* read a plot */
    read: function () { var f = five(data(7)), k = [2, 1, 3][kb(3, 'rd')];
      return { kind: 'pad', n: f[k], max: 2, say: 'Read the plot. What is ' + (k === 2 ? 'the median' : NM[k]) + '?', show: plot(f), short: 'read ' + NM[k],
        why: (k === 2 ? 'The red line in the box' : k === 1 ? 'The left side of the box' : 'The right side of the box') + ': <b>' + f[k] + '</b>.' }; },
    /* range from a plot */
    range: function () { var f = five(data(7));
      return { kind: 'pad', n: f[4] - f[0], max: 2, say: 'Find the range: biggest − smallest.', show: plot(f), short: 'range',
        why: 'The whiskers end at ' + f[0] + ' and ' + f[4] + '. ' + f[4] + ' − ' + f[0] + ' = <b>' + (f[4] - f[0]) + '</b>.' }; },
    /* which plot fits the data? */
    which: function () { var s = data(7), f = five(s), w1 = f.slice(), w2 = f.slice(); w1[2] = s[2]; w2[1] = s[2]; w2[3] = s[4];
      var P3 = [f, w1, w2], o = shuf([0, 1, 2]), L = ['Plot A', 'Plot B', 'Plot C'];
      return { kind: 'pick', keep: true, say: 'Which plot fits the data?', show: tell('Heights in cm: ' + list(s) + '.') + o.map(function (i, j) { return plot(P3[i], L[j]); }).join(''), opts: L, right: o.indexOf(0), n: L[o.indexOf(0)], short: 'which plot',
        why: 'Min ' + f[0] + ', Q1 ' + f[1] + ', median ' + f[2] + ', Q3 ' + f[3] + ', max ' + f[4] + ': <b>' + L[o.indexOf(0)] + '</b>.' }; },
    /* which bed is more spread out? */
    cmp: function () { var a, b; do { a = five(data(7)); b = five(data(7)); } while (Math.abs((a[3] - a[1]) - (b[3] - b[1])) < 2);
      var A = a[3] - a[1], Bq = b[3] - b[1], L = ['Bed A', 'Bed B', 'The same'];
      return { kind: 'pick', keep: true, say: 'Which box is wider, so more spread out?', show: plot(a, 'Bed A', true) + plot(b, 'Bed B', true), opts: L, right: A > Bq ? 0 : 1, n: A > Bq ? 'Bed A' : 'Bed B', short: 'cmp',
        why: 'IQR of A: ' + a[3] + ' − ' + a[1] + ' = ' + A + '. IQR of B: ' + b[3] + ' − ' + b[1] + ' = ' + Bq + '. The wider box: <b>' + (A > Bq ? 'Bed A' : 'Bed B') + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: median and quartiles', n: 6, gen: function (k) { return [I.med, I.q, I.med, I.q, I.read, I.iqr][k](); } },
    { name: 'Level 2: the box plot', n: 6, gen: function (k) { return [I.iqr, I.read, I.range, I.which, I.q, I.cmp][k](); } },
    { name: 'Level 3: compare the spread', n: 6, gen: function (k) { return [I.cmp, I.which, I.iqr, I.read, I.cmp, I.med][k](); } }
  ];
  var checkSet = function () { return [I.med(), I.q(), I.iqr(), I.read(), I.cmp(), I.which()]; };
  var S = [], bx = { stars: 1 };
  var SUN = [9, 12, 14, 15, 16, 18, 20], SHADE = [8, 10, 11, 11, 12, 13, 22];
  S.push({ id: 'hook', sec: 'warm', label: 'Two seedling beds', run: function (sc) {
    PV.show(sc, STAGE.say('Sun or <em>shade</em>?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Yehuda and Dovid grow seedlings in two beds.</p><p>One bed is in the sun. One is in the shade.</p><p>They measure every seedling in cm.</p><p>Which bed grew more evenly?</p></div></div>');
    PV.next('Let\'s measure');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Two seedling beds', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which bed has the tallest seedling?', show: tell('Sun: ' + list(SUN) + '.') + tell('Shade: ' + list(SHADE) + '.'), opts: ['The shade bed', 'The sun bed', 'Both the same'], right: 0, n: 'shade',
      why: 'The shade bed has a 22 cm seedling. But one tall seedling does not tell the whole story.', pay: 'The shade bed!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! What is the median?', show: Bs('4, 9, 7'), short: 'median 4 9 7', why: 'Sort: 4, 7, 9. The middle: <b>7</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 5, max: 2, say: 'Warm-up! What is the mean?', show: Bs('2, 4, 6, 8'), short: 'mean', why: '2 + 4 + 6 + 8 = 20. 20 ÷ 4 = <b>5</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the median', run: function (sc) {
    G4.worked(sc, '<em>Sort</em> first, then the middle.', [Ls('12, 9, 20, 14, 16, 18, 15'), Ls('9, 12, 14, 15, 16, 18, 20'), Bs('median = 15')],
      ['The sun bed, as measured.', 'Sort from small to big.', '7 numbers: the 4th is the middle. 15.'], 'Sort, then find the middle.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: quartiles', run: function (sc) {
    G4.worked(sc, 'Quartiles: the middle of each <em>half</em>.', [Ls('9, 12, 14 | 15 | 16, 18, 20'), Bs('Q1 = 12'), Bs('Q3 = 18')],
      ['Leave out the median. Two halves are left.', 'The lower half\'s middle: Q1 = 12.', 'The upper half\'s middle: Q3 = 18.'], 'Q1 and Q3: the middle of each half.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the box plot', run: function (sc) {
    G4.worked(sc, 'Five numbers make a <em>box plot</em>.', [plot(five(SUN)), Bs('9 · 12 · 15 · 18 · 20')],
      ['The box goes from Q1 to Q3. The red line is the median.', 'The whiskers reach the smallest, 9, and the biggest, 20.'], 'Min, Q1, median, Q3, max.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: spread', run: function (sc) {
    G4.worked(sc, 'How <em>spread out</em>?', [Bs('range = 20 − 9 = 11'), Bs('IQR = 18 − 12 = 6')],
      ['Range: biggest minus smallest. All the data.', 'IQR: Q3 minus Q1. The middle half only.'], 'A wider box: more spread out.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: compare', run: function (sc) {
    G4.worked(sc, 'Compare the <em>boxes</em>.', [plot(five(SUN), 'Sun') + plot(five(SHADE), 'Shade'), Bs('IQR: 6 and 3')],
      ['Two plots on the same line.', 'The sun box is wider: IQR 6. The shade box: IQR 3. The shade bed grew more evenly.'], 'Compare the IQRs.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Sort them first.', false]; PV.ask(sc, I.med(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The middle half: Q3 − Q1.', true];
    PV.ask(sc, { kind: 'who', say: 'Find the IQR. Who\'s right?', show: Ls('3, 5, 6, 8, 9, 12, 30'),
      opts: [{ name: 'Dovid', say: '27. 30 − 3.', pic: PIC.dovid }, { name: 'Yehuda', say: '8. The middle number.', pic: PIC.yehuda }, { name: 'Avrumi', say: '7. Q3 12 − Q1 5.', pic: PIC.avrumi }], right: 2,
      why: 'Q1 = 5, Q3 = 12: <b>7</b>. Dovid found the range. Yehuda found the median.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The box\'s left side is Q1.', true]; PV.ask(sc, I.read(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Measure each box from its left edge to its right edge.', true]; PV.ask(sc, I.cmp(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the two beds */
  var MY = [
    { kind: 'pad', n: 15, max: 2, who: 'Sun median', say: 'Sun bed: the median?', show: tell('Sun bed, in cm:') + Ls('16, 9, 20, 12, 15, 18, 14'), short: 'sun median', why: 'Sorted: 9, 12, 14, 15, 16, 18, 20. <b>15</b>.', pay: '15 cm!' },
    { kind: 'pad', n: 6, max: 2, who: 'Sun IQR', say: 'Sun bed: the IQR?', show: tell('Sorted: 9, 12, 14, 15, 16, 18, 20.') + Bs('Q3 − Q1 = ' + Q), short: 'sun IQR', why: 'Q1 = 12, Q3 = 18. <b>6</b>.', pay: 'IQR 6!' },
    { kind: 'pad', n: 11, max: 2, who: 'Shade median', say: 'Shade bed: read the median.', show: plot(five(SHADE), 'Shade bed'), short: 'shade median', why: 'The red line: <b>11</b>.', pay: '11 cm!' },
    { kind: 'pad', n: 3, max: 2, who: 'Shade IQR', say: 'Shade bed: the IQR?', show: plot(five(SHADE), 'Shade bed'), short: 'shade IQR', why: 'Q3 13 − Q1 10 = <b>3</b>.', pay: 'IQR 3!' },
    { kind: 'pick', keep: true, who: 'More even', say: 'Which bed grew more evenly?', show: plot(five(SUN), 'Sun bed', true) + plot(five(SHADE), 'Shade bed', true), opts: ['The shade bed', 'The sun bed', 'Both the same'], right: 0, n: 'shade', short: 'even', why: 'Smaller IQR: 3 is less than 6. <b>The shade bed</b>.', pay: 'The shade bed!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Sun or shade', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Compare the two beds.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: MY[mi].who, slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'The median of these. What went wrong?', show: Ls('9, 20, 12, 15, 18') + G4.oopsShow(PIC.tzvi, 'Tzvi', 'median = 12 ?'),
      opts: ['He did not sort. Sorted: 9, 12, 15, 18, 20.', 'He should add them and divide by 5.', 'Nothing. 12 is in the middle.'], right: 0, n: 'sort',
      why: 'The median is the middle of the sorted list.', pay: 'Sort first!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 15, max: 2, say: 'Fix it. What is the median?', show: Ls('9, 20, 12, 15, 18'), short: 'fix', why: 'Sorted: 9, 12, 15, 18, 20. <b>15</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.range(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 36, max: 3, say: 'Cylinder volume, in π?', show: Bs('r = 3, h = 4. V = ' + Q + 'π'), short: 'cyl', why: 'π × 9 × 4 = <b>36π</b>.' },
      { kind: 'pad', n: 65, max: 3, say: 'Find the third angle.', show: tell('A triangle has angles of 45° and 70°.') + Bs('third angle = ' + Q + '°'), short: 'third angle', why: '180 − 45 − 70 = <b>65°</b>.' },
      { kind: 'pad', n: 3, max: 1, say: 'Chance of red? Fill in the top.', show: tell('A bag has 3 red and 5 blue tiles.') + Bs(Q + '/8'), short: 'chance', why: '3 red of 8: <b>3/8</b>.' },
      { kind: 'pad', n: 10, max: 2, say: 'How long is the long side?', show: Bs('6² + 8² = c²'), short: 'c', why: '36 + 64 = 100. √100 = <b>10</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Sort. Find Q1, median, Q3. <em>IQR</em> = Q3 − Q1.', pic: PIC.scene, alt: PIC.alt, title: 'Your two seedling beds', home: 'Measure the heights in your family. Make a box plot.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-data9', skill: 'I can make a box plot and tell which data is more spread out.', builds: 'Level 6: mean, median and mode', grower: { label: 'Seedlings', slots: 40 }, screens: S }); });
})();
