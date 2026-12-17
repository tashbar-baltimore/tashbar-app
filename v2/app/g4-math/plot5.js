/* v2/app/g4-math/plot5.js: Level 4 Math, line plots: read them, make them, find the mode, the median and the range
   (program.json Level 4 "Median, mode, line plots and graphs", MATH.STAT.L05.01; 4.MD.B.4, 6.SP.B.5 begun).
   I can read and make a line plot, and find the mode and the median.
   Builds on g2-math/data1 and the bar graphs of Level 3 (read a graph, make one by tapping).
   Story: the science fair; Yehuda measures the class's bean seedlings and Ari marks an X for each height.
   Model: a line plot: a number line of heights in centimeters with one X for each seedling.
   Kinds: pad (how many at a height; how many in all; how many taller; the mode; the median; the range), bset with stacks (make the plot from a list), who.
   Two-right test: every plot is made from its counts; the mode is always one height (no tie); the median items always have an odd number of
   seedlings, and their median is never the middle of the number line (so the slip "the middle of the line" is wrong) nor the mode;
   the range is the tallest minus the shortest that have an X.
   Mistake met head-on: the median read as the middle of the number line, not the middle seedling. Big moment: make the fair's plot, then four questions. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-stat0501-today.webp', alt: 'A boy measures seedlings with a ruler while his friend marks Xs on a clipboard',
    end: '/pics/bean-seed-to-seedling-stages.webp', ealt: 'Bean seeds at different stages of growing, lying in a row on a white table',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  /* a data set: heights lo..lo+5 cm with counts c[0..5] */
  var sum = function (c) { return c.reduce(function (a, b) { return a + b; }, 0); };
  var list = function (d) { var o = []; d.c.forEach(function (k, i) { for (var j = 0; j < k; j++) o.push(d.lo + i); }); return o; };
  var modeOf = function (d) { var m = Math.max.apply(null, d.c); return d.c.filter(function (k) { return k === m; }).length === 1 ? d.lo + d.c.indexOf(m) : null; };
  var medOf = function (d) { var l = list(d); return l.length % 2 ? l[(l.length - 1) / 2] : null; };
  /* o.odd: an odd number of seedlings, the median not the mode and not the middle of the line (lo + 2.5 rounds to lo + 2 or lo + 3) */
  var data = function (o) { o = o || {}; for (;;) { var lo = R(3, 8), c = [0, 0, 0, 0, 0, 0].map(function (_, i) { return R(0, i === 0 || i === 5 ? 3 : 4); }), d = { lo: lo, c: c }, n = sum(c), L = list(d);
      if (!L.length || L[L.length - 1] - L[0] < 3) continue;
      if (n < 7 || n > 13 || modeOf(d) == null) continue;
      if (o.odd) { var md = medOf(d); if (md == null || md === modeOf(d) || md === lo + 2 || md === lo + 3) continue; }
      return d; } };
  /* the line plot: ticks lo..lo+5, X's stacked over each */
  var plot = function (d) { var W = 330, x0 = 30, dx = 54, base = 150, h = '<svg viewBox="0 0 ' + (W + 20) + ' 200" style="width:360px;max-width:88vw;height:auto" role="img" aria-label="a line plot of seedling heights">';
    h += '<line x1="10" y1="' + base + '" x2="' + (W + 10) + '" y2="' + base + '" stroke="#3a2510" stroke-width="3"/>';
    d.c.forEach(function (k, i) { var x = x0 + i * dx; h += '<line x1="' + x + '" y1="' + (base - 7) + '" x2="' + x + '" y2="' + (base + 7) + '" stroke="#3a2510" stroke-width="3"/><text x="' + x + '" y="' + (base + 28) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#2a1a08">' + (d.lo + i) + '</text>';
      for (var j = 0; j < k; j++) h += '<text x="' + x + '" y="' + (base - 14 - j * 25) + '" text-anchor="middle" font-size="24" font-weight="900" fill="#2e7d3b">X</text>'; });
    h += '<text x="' + (W / 2 + 10) + '" y="196" text-anchor="middle" font-size="13" fill="#5a4630">height (cm)</text>';
    return '<div style="text-align:center">' + h + '</svg></div>'; };
  var I = {
    count: function (d) { d = d || data(); var i = R(0, 5), v = d.lo + i;
      return { kind: 'pad', n: d.c[i], max: 1, say: 'How many seedlings are ' + v + ' cm?', show: plot(d), short: 'at ' + v,
        why: 'Count the X\'s over ' + v + ': <b>' + d.c[i] + '</b>.' }; },
    total: function (d) { d = d || data(); var n = sum(d.c);
      return { kind: 'pad', n: n, max: 2, say: 'How many seedlings in all?', show: plot(d), short: 'in all',
        why: 'One X for each seedling: ' + d.c.join(' + ') + ' = <b>' + n + '</b>.' }; },
    taller: function (d) { d = d || data(); var i = R(1, 3), v = d.lo + i, n = sum(d.c.slice(i + 1));
      return { kind: 'pad', n: n, max: 2, say: 'How many are taller than ' + v + ' cm?', show: plot(d), short: 'taller than ' + v,
        why: 'Only the X\'s to the right of ' + v + ': ' + d.c.slice(i + 1).join(' + ') + ' = <b>' + n + '</b>. ' + v + ' cm itself is not taller.' }; },
    mode: function (d) { d = d || data(); var m = modeOf(d);
      return { kind: 'pad', n: m, max: 2, say: 'The mode is the most common height. What is it?', show: plot(d), short: 'mode',
        why: 'The tallest stack of X\'s is over ' + m + '. The mode is <b>' + m + ' cm</b>.' }; },
    median: function (d) { d = d || data({ odd: true }); var l = list(d), md = medOf(d), k = (l.length - 1) / 2;
      return { kind: 'pad', n: md, max: 2, say: 'Line them up. What is the middle height?', show: plot(d), short: 'median of ' + l.length,
        why: 'In order: ' + l.map(function (v, i) { return i === k ? '<b>' + v + '</b>' : v; }).join(', ') + '. ' + k + ' on each side: the median is <b>' + md + ' cm</b>.' }; },
    range: function (d) { d = d || data(); var l = list(d), hi = l[l.length - 1], lo = l[0];
      return { kind: 'pad', n: hi - lo, max: 1, say: 'Tallest minus shortest. What is the range?', show: plot(d), short: 'range',
        why: 'Tallest ' + hi + ', shortest ' + lo + ': ' + hi + ' − ' + lo + ' = <b>' + (hi - lo) + ' cm</b>.' }; },
    /* make the plot from a list (tap each stack to its count) */
    make: function (d, keep) { d = d || data(); var l = PV.shuffle ? PV.shuffle(list(d)) : list(d).sort(function () { return Math.random() - .5; });
      return { kind: 'bset', cats: d.c.map(function (_, i) { return String(d.lo + i); }), vals: d.c.slice(), keep: keep || [], pic: true, top: 5,
        data: '<p class="num" style="text-align:center;font-size:1.2em">' + l.join(', ') + '</p>', say: 'Make the plot. One mark for each seedling.', short: 'make ' + l.length,
        ansText: d.c.map(function (k, i) { return (d.lo + i) + ': ' + k; }).join(', '), why: 'Count each height in the list: ' + d.c.map(function (k, i) { return (d.lo + i) + ' cm: ' + k; }).join(', ') + '.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: read the plot', n: 6, gen: function (k) { return [function () { return I.count(); }, function () { return I.total(); }, function () { return I.count(); }, function () { return I.taller(); }, function () { return I.make(null, [0, 1, 2]); }, function () { return I.total(); }][k](); } },
    { name: 'Level 2: the mode and the range', n: 6, gen: function (k) { return [function () { return I.mode(); }, function () { return I.range(); }, function () { return I.taller(); }, function () { return I.mode(); }, function () { return I.make(null, [0, 1]); }, function () { return I.range(); }][k](); } },
    { name: 'Level 3: the median', n: 6, gen: function (k) { return [function () { return I.median(); }, function () { return I.mode(); }, function () { return I.median(); }, function () { return I.range(); }, function () { return I.median(); }, function () { return I.taller(); }][k](); } }
  ];
  var checkSet = function () { return [I.count(), I.total(), I.taller(), I.mode(), I.median(), I.range()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The science fair', run: function (sc) {
    PV.show(sc, STAGE.say('Twelve seedlings. <em>Twelve</em> heights!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Yehuda measures each one.</p><p>Ari marks an X for each height.</p><p>What does the plot tell us?</p></div></div>');
    PV.next('Let\'s see');
  } });
  var HD = { lo: 4, c: [1, 2, 4, 2, 2, 1] };   /* 12 seedlings, 4-9 cm, mode 6 */
  S.push({ id: 'hookb', sec: 'warm', label: 'The science fair', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 1, say: 'Which height has the most X\'s?', show: plot(HD), short: 'most X\'s', why: 'The tallest stack is over 6: <b>6 cm</b>. Four seedlings are 6 cm.', pay: '6 cm!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, max: 1, say: 'Warm-up! Which number is in the middle?', show: B('3, 5, 9, 12, 14'), short: 'middle of 5', why: 'Two on each side: <b>9</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 1, say: 'Warm-up! How much taller is 15 than 7?', show: B('15 − 7 = ' + Q), short: '15 − 7', why: '15 − 7 = <b>8</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: read a line plot', run: function (sc) {
    G4.worked(sc, 'One X for <em>each seedling</em>.', [plot({ lo: 4, c: [1, 0, 0, 0, 0, 0] }), plot({ lo: 4, c: [1, 2, 0, 0, 0, 0] }), plot(HD)],
      ['A 4 cm seedling: one X over 4.', 'Two are 5 cm: two X\'s over 5.', 'All twelve. Count the X\'s.'], 'Each X is <b>one seedling</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the mode and the range', run: function (sc) {
    G4.worked(sc, 'The <em>mode</em> and the <em>range</em>.', [plot(HD), B('mode: 6 cm'), B('9 − 4 = 5 cm')],
      ['Find the tallest stack.', 'The most common height is the mode.', 'Range: tallest minus shortest.'], 'Mode <b>6 cm</b>. Range <b>5 cm</b>.');
  } });
  var MD = { lo: 3, c: [1, 1, 1, 1, 2, 3] };   /* 9 seedlings: 3, 4, 5, 6, 7, 7, 8, 8, 8; median 7, mode 8 (never the same: 3G2); the line's middle is 5.5 */
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the median', run: function (sc) {
    G4.worked(sc, 'The <em>median</em>: the middle seedling.', [plot(MD), B('3, 4, 5, 6, <b>7</b>, 7, 8, 8, 8'), B('median: 7 cm')],
      ['Nine seedlings.', 'Line them up. 4 on each side.', 'Not the middle of the line!'], 'The middle <b>seedling</b>: 7 cm.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count only the X\'s to the right.', true]; PV.ask(sc, I.taller(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Which stack is tallest?', true];
    PV.ask(sc, { kind: 'who', say: 'What is the mode?', show: plot(HD),
      opts: [{ name: 'Avi', say: '9 cm. It is the biggest.', pic: PIC.avi }, { name: 'Chaim', say: '6 cm. It has the most X\'s.', pic: PIC.chaim }, { name: 'Naftali', say: '4. That stack has 4 X\'s.', pic: PIC.naftali }], right: 1,
      why: 'The mode is the height with the most X\'s: <b>6 cm</b>. Avi took the tallest seedling. Naftali gave how many, not the height.', pay: 'Chaim found the mode!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Write the list in order first.', true]; PV.ask(sc, I.median(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count each height in the list.', true]; PV.ask(sc, I.make(null, [0, 1, 2]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the fair's plot: make it, then four questions about the same seedlings */
  var FD = null, ORD = [
    ['The plot', function () { var it = I.make(FD); it.say = 'The fair\'s seedlings. Make the plot.'; return it; }],
    ['The mode', function () { return I.mode(FD); }],
    ['The median', function () { return I.median(FD); }],
    ['The range', function () { return I.range(FD); }],
    ['Tall ones', function () { return I.taller(FD); }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The fair\'s plot', run: function bigRun(sc) {
    if (!FD) FD = data({ odd: true });
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Make the plot. Then tell the fair.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': done!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says the median is 5.5. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', 'The middle of 3 to 8 is 5.5 ?') + plot(MD),
      opts: ['He took the middle of the line. Use the middle seedling.', 'He should pick the tallest stack.', 'He should add all the heights.'], right: 0, n: 'middle of the line',
      why: 'The median is the middle seedling, not the middle of the line: 3, 4, 5, 6, <b>7</b>, 7, 8, 8, 8.', pay: 'The middle seedling!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 7, max: 1, say: 'Fix it. What is the median?', show: plot(MD), short: 'median of 9', why: '4 on each side of the 5th seedling: <b>7 cm</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 28, max: 2, say: 'Find the perimeter.', show: B('a 9 ft by 5 ft rug'), short: 'perimeter 9 × 5', why: '9 + 5 + 9 + 5 = <b>28</b> feet.' },
      { kind: 'pad', n: 500, max: 3, say: 'Change it to centimeters.', show: B('5 m = ' + Q + ' cm'), short: '5 m', why: '5 × 100 = <b>500</b>.' },
      I.mode(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 0.042, max: 4, dec: true, say: 'Write it as a decimal.', show: B('42 thousandths = ' + Q), short: '42 thousandths', why: 'Three places after the point: <b>0.042</b>.' },
      I.median()
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Mode: the <em>most</em>. Median: the <em>middle</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your fair plot', home: 'Ask five people their shoe size. Find the median.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-plot5', skill: 'I can read and make a line plot, and find the mode and the median.', builds: 'Reading and making bar graphs (Level 3)', grower: { label: 'Seedlings', slots: 40 }, screens: S }); });
})();
