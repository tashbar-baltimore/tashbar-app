/* v2/app/g6-math/stat7.js: Level 6 Math, mean, median, mode, range, outliers and the box plot (MATH.STAT.L07.01 on the map; 6.SP.B.4-5).
   I can find the mean, median, mode and range, and read a box plot. Builds on g4-math plot5 (mode and median on a line plot).
   Story: the class mishnayos chart: how many mishnayos each boy learned this month.
   Model: number cards, lined up in order (the median is the middle card); the mean evens the stacks out (total ÷ how many).
   Kinds: pad (mean; median, odd and even counts, with the point for a half; mode; range; a missing number from the mean;
   a box plot read from its number line: the median, the range, the width of the box), pick (the outlier), who.
   Torah Math: the pesukim in the parshiyos of Sefer Bereishis (146, 153, 126, 147, 105, 106, 148, 153, 112, 146, 106, 85; they add to 1533,
   the sefer's count): the median or the range of five of them.
   Two-right test (PROMPT-V6 section 4): a mode item has one number that shows up most; the outlier is at least 3 times the spread of the
   others away from them, so it is the only outlier; the three choices are the outlier, the biggest and the smallest of the rest.
   Mistake met head-on: the median of 7, 2, 9, 4, 5 taken as 9 (the middle of the list before it is in order). Big moment: the chart, five steps. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-stat0401-today.webp', alt: 'Boys stand proudly by a chart made of rows of small paper scroll stickers',
    avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var srt = function (a) { return a.slice().sort(function (x, y) { return x - y; }); };
  var sum = function (a) { return a.reduce(function (s, v) { return s + v; }, 0); };
  var med = function (a) { var s = srt(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  var cards = function (a) { return '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">' + a.map(function (v) { return '<span style="display:inline-block;min-width:44px;padding:8px 6px;border:3px solid #3a2510;border-radius:8px;background:#fffaf0;font-weight:800;font-size:26px;text-align:center">' + v + '</span>'; }).join('') + '</div>'; };
  var list = function (a) { return '<div class="tstory">Mishnayos learned: ' + a.join(', ') + '.</div>'; };
  /* numbers with a whole-number mean: m plus steps that add to 0 */
  var meanSet = function (n) { for (;;) { var m = R(5, 14), d = [], i; for (i = 0; i < n - 1; i++) d.push(R(-4, 4)); d.push(-sum(d)); if (Math.abs(d[n - 1]) > 5) continue; var a = d.map(function (x) { return m + x; }); if (a.some(function (v) { return v < 1; })) continue; return { a: a, m: m }; } };
  var I = {
    mean: function () { var s = meanSet(R(4, 5));
      return { kind: 'pad', n: s.m, max: 2, say: 'What is the mean?', show: list(s.a), short: 'mean of ' + s.a.join(','), why: 'Add them: ' + sum(s.a) + '. Divide by ' + s.a.length + ': <b>' + s.m + '</b>.' }; },
    /* the median: odd counts; even counts take the middle two (half allowed) */
    median: function (even) { var n = even ? [4, 6][R(0, 1)] : [5, 7][R(0, 1)], a = []; for (var i = 0; i < n; i++) a.push(R(2, 20)); a = mix(a); var v = med(a);
      return { kind: 'pad', n: v, max: 3, dec: v % 1 !== 0, say: 'What is the median?', show: list(a), short: 'median of ' + a.join(','),
        why: 'In order: ' + srt(a).join(', ') + '. ' + (n % 2 ? 'The middle one: <b>' + v + '</b>.' : 'Halfway between the middle two: <b>' + v + '</b>.') }; },
    mode: function () { for (;;) { var a = [], i, n = R(6, 7); for (i = 0; i < n; i++) a.push(R(2, 12)); var c = {}; a.forEach(function (v) { c[v] = (c[v] || 0) + 1; });
      var top = Math.max.apply(null, Object.keys(c).map(function (k) { return c[k]; })), ms = Object.keys(c).filter(function (k) { return c[k] === top; }); if (top < 2 || ms.length !== 1) continue;
      return { kind: 'pad', n: +ms[0], max: 2, say: 'What is the mode?', show: list(a), short: 'mode of ' + a.join(','), why: ms[0] + ' shows up ' + top + ' times, more than any other: <b>' + ms[0] + '</b>.' }; } },
    range: function () { var a = [], n = R(5, 7); for (var i = 0; i < n; i++) a.push(R(2, 25)); a = mix(a); var hi = Math.max.apply(null, a), lo = Math.min.apply(null, a);
      if (hi === lo) a[0] = lo + 3, hi = Math.max.apply(null, a);
      return { kind: 'pad', n: hi - lo, max: 2, say: 'What is the range?', show: list(a), short: 'range of ' + a.join(','), why: 'Biggest − smallest: ' + hi + ' − ' + lo + ' = <b>' + (hi - lo) + '</b>.' }; },
    /* the outlier: far from all the others (high or low) */
    outlier: function () { for (;;) { var base = R(10, 20), a = [], i; for (i = 0; i < 5; i++) a.push(base + R(-3, 3)); var hi = Math.max.apply(null, a), lo = Math.min.apply(null, a), up = R(0, 1), o = up ? hi + 3 * (hi - lo) + R(2, 8) : lo - 3 * (hi - lo) - R(1, 3);
      if (hi === lo || o < 0 || o === hi || o === lo) continue; var all = mix(a.concat([o])), opts = [String(o), String(hi), String(lo)];
      return G4.shuf({ kind: 'pick', say: 'Which number is the outlier?', show: list(all), opts: opts, right: 0, n: String(o), short: 'outlier',
        why: 'The others are ' + lo + ' to ' + hi + '. <b>' + o + '</b> is far away from all of them.' }); } },
    /* a missing number from the mean */
    miss: function () { var s = meanSet(4), x = s.a.pop();
      return { kind: 'pad', n: x, max: 2, say: 'What is the fourth number?', show: '<div class="tstory">4 boys have a mean of ' + s.m + '. Three learned ' + s.a.join(', ') + '.</div>', short: 'missing, mean ' + s.m,
        why: 'All 4 add to 4 × ' + s.m + ' = ' + 4 * s.m + '. ' + 4 * s.m + ' − ' + sum(s.a) + ' = <b>' + x + '</b>.' }; },
    /* a box plot: read it from the number line */
    box: function () { var v = srt([0, 0, 0, 0, 0].map(function () { return R(1, 19); })); for (var i = 1; i < 5; i++) if (v[i] <= v[i - 1]) v[i] = v[i - 1] + 1; if (v[4] > 20) return I.box();
      var ask = R(0, 2), n = [v[2], v[4] - v[0], v[3] - v[1]][ask];
      return { kind: 'pad', n: n, max: 2, say: ['What is the median?', 'What is the range?', 'How long is the box on the line?'][ask], show: boxplot(v), short: 'box ' + v.join(','),
        why: ['The line inside the box: <b>' + v[2] + '</b>.', 'Ends ' + v[4] + ' and ' + v[0] + ': ' + v[4] + ' − ' + v[0] + ' = <b>' + n + '</b>.', 'The box goes ' + v[1] + ' to ' + v[3] + ': <b>' + n + '</b>.'][ask] }; },
    /* Torah Math: pesukim in five parshiyos of Bereishis */
    parsha: function () { var P = [['Bereishis', 146], ['Noach', 153], ['Lech Lecha', 126], ['Vayeira', 147], ['Chayei Sarah', 105], ['Toldos', 106], ['Vayeitzei', 148], ['Vayishlach', 153], ['Vayeishev', 112], ['Mikeitz', 146], ['Vayigash', 106], ['Vayechi', 85]];
      var s = R(0, 7), five = P.slice(s, s + 5), a = five.map(function (p) { return p[1]; }), rg = R(0, 1), n = rg ? Math.max.apply(null, a) - Math.min.apply(null, a) : med(a);
      return { kind: 'pad', n: n, max: 3, say: rg ? 'What is the range?' : 'What is the median?', show: '<div class="tstory">Pesukim in each parsha: ' + five.map(function (p) { return p[0] + ' ' + p[1]; }).join(', ') + '.</div>', short: 'parshiyos ' + five[0][0],
        why: rg ? Math.max.apply(null, a) + ' − ' + Math.min.apply(null, a) + ' = <b>' + n + '</b>.' : 'In order: ' + srt(a).join(', ') + '. The middle: <b>' + n + '</b>.' }; }
  };
  /* the box plot on a number line 0-20: whiskers to the ends, the box from the 2nd to the 4th number, a line at the median */
  var boxplot = function (v) { var x = function (t) { return 10 + t * 15; }, h = '<svg width="320" height="96" viewBox="0 0 320 96" role="img" aria-label="a box plot on a number line from 0 to 20">';
    h += '<line x1="10" y1="70" x2="310" y2="70" stroke="#3a2510" stroke-width="2"/>';
    for (var t = 0; t <= 20; t++) h += '<line x1="' + x(t) + '" y1="66" x2="' + x(t) + '" y2="' + (t % 2 ? 72 : 76) + '" stroke="#3a2510" stroke-width="' + (t % 2 ? 1 : 2) + '"/>' + (t % 2 ? '' : '<text x="' + x(t) + '" y="92" font-size="13" font-weight="700" text-anchor="middle" fill="#3a2510">' + t + '</text>');
    h += '<line x1="' + x(v[0]) + '" y1="32" x2="' + x(v[1]) + '" y2="32" stroke="#7a4a12" stroke-width="3"/><line x1="' + x(v[3]) + '" y1="32" x2="' + x(v[4]) + '" y2="32" stroke="#7a4a12" stroke-width="3"/>';
    h += '<line x1="' + x(v[0]) + '" y1="22" x2="' + x(v[0]) + '" y2="42" stroke="#7a4a12" stroke-width="3"/><line x1="' + x(v[4]) + '" y1="22" x2="' + x(v[4]) + '" y2="42" stroke="#7a4a12" stroke-width="3"/>';
    h += '<rect x="' + x(v[1]) + '" y="14" width="' + (x(v[3]) - x(v[1])) + '" height="36" fill="#f6d79a" stroke="#7a4a12" stroke-width="3"/><line x1="' + x(v[2]) + '" y1="14" x2="' + x(v[2]) + '" y2="50" stroke="#e0452b" stroke-width="4"/>';
    for (t = 0; t < 5; t++) h += '<line x1="' + x(v[t]) + '" y1="50" x2="' + x(v[t]) + '" y2="66" stroke="#7a4a12" stroke-width="1" stroke-dasharray="3 3"/>';
    return '<div style="text-align:center" data-box="' + v.join(',') + '">' + h + '</svg></div>'; };
  var LEVELS = [
    { name: 'Level 1: mean, median, mode, range', n: 6, gen: function (k) { return [I.mean, I.median, I.mode, I.range, I.mean, I.median][k](); } },
    { name: 'Level 2: even counts and outliers', n: 6, gen: function (k) { return [function () { return I.median(true); }, I.mean, I.outlier, I.mode, I.range, function () { return I.median(true); }][k](); } },
    { name: 'Level 3: box plots', n: 6, gen: function (k) { return [I.box, I.parsha, I.box, I.outlier, I.miss, I.box][k](); } }
  ];
  var checkSet = function () { return [I.mean(), I.median(), I.mode(), I.range(), I.outlier(), I.box()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The mishnayos chart', run: function (sc) {
    PV.show(sc, STAGE.say('What is a <em>typical</em> month?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The boys keep a mishnayos chart.</p><p>This month: 7, 12, 9, 7, 15.</p><p>What one number tells the rebbe?</p></div></div>');
    PV.next('Let\'s find it');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The mishnayos chart', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Even them out. How many each?', show: cards([7, 12, 9, 7, 15]), opts: ['9', '10', '50'], right: 1, n: '10',
      why: 'All together: 50. Shared by 5 boys: <b>10</b> each.', pay: '10 each!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 42, max: 2, say: 'Warm-up! Add them.', show: B('8 + 11 + 6 + 17 = ' + Q), short: '8 + 11 + 6 + 17', why: '8 + 11 = 19. 19 + 6 = 25. 25 + 17 = <b>42</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6.5, max: 2, dec: true, say: 'Warm-up! What is halfway?', show: B('Halfway from 6 to 7 = ' + Q), short: 'halfway 6, 7', why: '(6 + 7) ÷ 2 = <b>6.5</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the mean', run: function (sc) {
    G4.worked(sc, 'The mean <em>evens</em> them out.', [cards([7, 12, 9, 7, 15]), B('7 + 12 + 9 + 7 + 15 = 50'), B('50 ÷ 5 = 10'), cards([10, 10, 10, 10, 10])],
      ['Five boys, five numbers.', 'Add them all.', 'Divide by how many.', 'Evened out: 10 each.'], 'Mean: add, then divide.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the median', run: function (sc) {
    G4.worked(sc, 'The median is the <em>middle</em>, in order.', [cards([7, 12, 9, 7, 15]), cards([7, 7, 9, 12, 15]), B('Median: 9'), B('7, 9, 12, 15: (9 + 12) ÷ 2 = 10.5')],
      ['Not in order yet.', 'Line them up, small to big.', 'The middle card is 9.', 'Two in the middle? Halfway.'], 'Order first, then the middle.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: mode, range, outlier', run: function (sc) {
    G4.worked(sc, 'Mode, range and <em>outlier</em>.', [cards([7, 7, 9, 12, 15]), B('Mode: 7'), B('Range: 15 − 7 = 8'), cards([7, 7, 9, 12, 15, 48])],
      ['The same chart.', 'The mode shows up most.', 'Range: biggest − smallest.', '48 is far from the rest: an outlier.'], 'An outlier pulls the mean.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: the box plot', run: function (sc) {
    G4.worked(sc, 'A box plot shows <em>five</em> numbers.', [boxplot([2, 6, 9, 12, 18]), B('Ends: 2 and 18'), B('Middle line: median 9'), B('The box: 6 to 12, the middle half')],
      ['A box plot on a line.', 'The ends: smallest and biggest.', 'The red line is the median.', 'Half the numbers are in the box.'], 'Read each line on the number line.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add them. Divide by 4.', false];
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'What is the mean?', show: list([6, 10, 5, 11]), short: 'mean 6,10,5,11', why: '6 + 10 + 5 + 11 = 32. 32 ÷ 4 = <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Put them in order first.', true];
    PV.ask(sc, { kind: 'who', say: 'Find the median. Who\'s right?', show: list([2, 9, 4, 8, 5]),
      opts: [{ name: 'Avrumi', say: 'The middle one is 4', pic: PIC.avrumi }, { name: 'Tzvi', say: '2, 4, 5, 8, 9. It is 5', pic: PIC.tzvi }, { name: 'Yehuda', say: '9 − 2 = 7', pic: PIC.yehuda }], right: 1,
      why: 'In order: 2, 4, 5, 8, 9. The middle: <b>5</b>. Avrumi did not order them. Yehuda found the range.', pay: 'Tzvi put them in order!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which is far from the rest?', true]; PV.ask(sc, I.outlier(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find each line on the number line.', true]; PV.ask(sc, I.box(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the class chart, five steps */
  var chart = list([7, 12, 9, 7, 15]);
  var MY = [
    { kind: 'pad', n: 7, max: 2, say: 'Step 1: what is the mode?', show: chart, short: 'mode', why: '7 shows up twice: <b>7</b>.', pay: 'Mode 7!' },
    { kind: 'pad', n: 9, max: 2, say: 'Step 2: what is the median?', show: chart, short: 'median', why: '7, 7, 9, 12, 15. The middle: <b>9</b>.', pay: 'Median 9!' },
    { kind: 'pad', n: 10, max: 2, say: 'Step 3: what is the mean?', show: chart, short: 'mean', why: '50 ÷ 5 = <b>10</b>.', pay: 'Mean 10!' },
    { kind: 'pad', n: 8, max: 2, say: 'Step 4: what is the range?', show: chart, short: 'range', why: '15 − 7 = <b>8</b>.', pay: 'Range 8!' },
    { kind: 'pad', n: 8, max: 2, dec: true, say: 'Step 5: a new boy learned 4. Median?', show: list([7, 12, 9, 7, 15, 4]), short: 'new median', why: '4, 7, 7, 9, 12, 15. (7 + 9) ÷ 2 = <b>8</b>.', pay: 'Median 8!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The mishnayos chart', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Tell the rebbe about the chart.'); window.__big = { ask: true }; STAGE.item();
    var it = Object.assign({}, MY[mi]);
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Step ' + (mi + 1), slip: String(MY[mi].n) }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: list([7, 2, 9, 4, 5]) + G4.oopsShow(PIC.binyamin, 'Binyamin', 'Median: 9 ?'),
      opts: ['He did not put them in order.', 'He should add them all.', 'Nothing. It is right.'], right: 0, n: 'not in order',
      why: 'In order: 2, 4, 5, 7, 9. The middle is 5.', pay: 'Order first!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 5, max: 2, say: 'Fix it. What is the median?', show: list([7, 2, 9, 4, 5]), short: 'fix', why: '2, 4, 5, 7, 9. The middle: <b>5</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 12, max: 2, say: 'Find 30% of 40.', show: B('30% of 40 = ' + Q), short: '30% of 40', why: '10% is 4. 3 × 4 = <b>12</b>.' },
      { kind: 'pad', n: 0.8, max: 3, dec: true, say: 'Change it to a decimal.', show: B('80% = ' + Q), short: '80% to decimal', why: '2 places left: <b>0.8</b>.' },
      { kind: 'pad', n: 3, max: 2, say: 'Solve. What is n?', show: B('5n = 15'), short: '5n = 15', why: '15 ÷ 5 = <b>3</b>.' },
      { kind: 'pad', n: 1.5, max: 3, dec: true, say: 'What does 1 cost?', show: B('4 bags for $6.00'), short: '4 for $6', why: '$6.00 ÷ 4 = <b>$1.50</b>.' },
      I.median()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Order first. Then find the <em>middle</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your mishnayos chart', home: 'Find the mean of your family\'s ages.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-stat7', skill: 'I can find the mean, median, mode and range, and read a box plot.', builds: 'Level 4: line plots, the mode and the median', grower: { label: 'Mishnayos learned', slots: 40 }, screens: S }); });
})();
