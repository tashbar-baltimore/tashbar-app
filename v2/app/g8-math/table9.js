/* v2/app/g8-math/table9.js: Level 8 Math, two-way tables (MATH.STAT.L09.02 on the map; 8.SP.A.4, Pre-Algebra ch. 12).
   I can fill in a two-way table and compare its rows with percents. Builds on g8-math data9 (comparing two groups of data).
   Story: the rebbe plans the class trip; every boy in Grades 7 and 8 picks the zoo or the science museum.
   Model (traditional, RULES 18): rows and columns add to their totals; a missing number is a total minus the others; a row
   percent is the part ÷ the row total × 100; compare the rows' percents: a big difference means the grade and the choice go
   together (an association), the same percent means they do not.
   Kinds: pad (a missing number, a percent), pick (is there a link, and which way), who.
   Two-right test (PROMPT-V6 section 4): totals are 10, 20, 25 or 50 so every percent is whole; the link pick uses rows whose zoo
   percents are equal or 25 points or more apart, so one choice is right; every key is worked from the table's cells (one unknown,
   solved from the rows and columns) by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: dividing by the wrong total (the column, not the row). Big moment: the rebbe's trip table, five steps.
   Who's right? turn: Dovid (data9 Avrumi). Oops: Yehuda. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/core-math-ops0505-today.webp', alt: 'A rebbe with a clipboard watches boys climb into vans, two boys waving from the last van',
    dovid: '/pics/core-c45-cast-dovid.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var td = 'style="border:2px solid #c9a86b;padding:6px 9px;text-align:center;font-size:17px"', th = 'style="border:2px solid #c9a86b;padding:6px 9px;text-align:center;font-size:15px;background:#fbefd6"';
  /* c = [[g7 zoo, g7 museum], [g8 zoo, g8 museum]]; hide: cells shown as ? ('00', '01', '0t', '10', '11', '1t', 't0', 't1', 'tt'); blank: cells left empty */
  var tw = function (c, hide, blank) { var v = { '00': c[0][0], '01': c[0][1], '10': c[1][0], '11': c[1][1] }; v['0t'] = v['00'] + v['01']; v['1t'] = v['10'] + v['11']; v.t0 = v['00'] + v['10']; v.t1 = v['01'] + v['11']; v.tt = v['0t'] + v['1t'];
    var cell = function (k) { return '<td ' + td + ' data-c="' + k + '">' + ((hide || []).indexOf(k) >= 0 ? Q : (blank || []).indexOf(k) >= 0 ? '' : v[k]) + '</td>'; };
    return '<table data-table="tw" style="margin:6px auto;border-collapse:collapse;background:#fff"><tr><th ' + th + '></th><th ' + th + '>Zoo</th><th ' + th + '>Museum</th><th ' + th + '>Total</th></tr>' +
      '<tr><th ' + th + '>Grade 7</th>' + cell('00') + cell('01') + cell('0t') + '</tr><tr><th ' + th + '>Grade 8</th>' + cell('10') + cell('11') + cell('1t') + '</tr><tr><th ' + th + '>Total</th>' + cell('t0') + cell('t1') + cell('tt') + '</tr></table>'; };
  var TOT = [10, 20, 25, 50];
  /* a table with row totals from TOT */
  var mk = function () { var a = TOT[R(0, 3)], b = TOT[R(0, 3)], x = R(1, a - 1), y = R(1, b - 1); return [[x, a - x], [y, b - y]]; };
  var V = function (c, k) { var t = tw(c); return +t.match(new RegExp('data-c="' + k + '">(\\d+)<'))[1]; };
  var KEYS = ['00', '01', '10', '11', '0t', '1t', 't0', 't1'];
  var I = {
    /* a missing number (inside or a total) */
    cell: function () { var c = mk(), k = KEYS[kb(8, 'cl')], hide = [k];
      /* blank the cells that would give it away twice? no: one ? and every other number shown */
      return { kind: 'pad', n: V(c, k), max: 2, say: 'Find the missing number.', show: tw(c, hide), short: 'cell ' + k,
        why: (k.indexOf('t') >= 0 && k !== 'tt' ? 'Add across or down: ' : 'Total minus the other: ') + '<b>' + V(c, k) + '</b>.' }; },
    /* the grand total, with the totals row blank */
    total: function () { var c = mk();
      return { kind: 'pad', n: V(c, 'tt'), max: 3, say: 'How many boys in all?', show: tw(c, ['tt'], ['t0', 't1']), short: 'all',
        why: V(c, '0t') + ' + ' + V(c, '1t') + ' = <b>' + V(c, 'tt') + '</b>.' }; },
    /* a row percent */
    rel: function () { var c = mk(), r = kb(2, 'rl'), j = kb(2, 'rj'), g = r ? 'Grade 8' : 'Grade 7', ch = j ? 'the museum' : 'the zoo', part = c[r][j], tot = c[r][0] + c[r][1];
      return { kind: 'pad', n: part * 100 / tot, max: 3, say: 'What percent of ' + g + ' chose ' + ch + '?', show: tw(c) + Bs(Q + '%'), short: 'row % ' + g,
        why: part + ' of the ' + tot + ' ' + g + ' boys. ' + part + ' ÷ ' + tot + ' × 100 = <b>' + part * 100 / tot + '%</b>.' }; },
    /* a column percent: of the zoo boys, how many in Grade 8? */
    col: function () { var c, j, r, tot; do { c = mk(); j = kb(2, 'cj'); r = R(0, 1); tot = c[0][j] + c[1][j]; } while ((c[r][j] * 100) % tot);
      var ch = j ? 'the museum' : 'the zoo', g = r ? 'Grade 8' : 'Grade 7';
      return { kind: 'pad', n: c[r][j] * 100 / tot, max: 3, say: (j ? 'Museum' : 'Zoo') + ' boys: what percent are ' + g + '?', show: tw(c) + Bs(Q + '%'), short: 'col % ' + ch,
        why: c[r][j] + ' of the ' + tot + ' boys who chose ' + ch + '. ' + c[r][j] + ' ÷ ' + tot + ' × 100 = <b>' + c[r][j] * 100 / tot + '%</b>.' }; },
    /* is there a link? */
    assoc: function () { var a = TOT[R(1, 3)], b = TOT[R(1, 3)], k = kb(3, 'as'), p, q;
      if (k === 2) { p = q = PV.pick([20, 40, 60, 80]); } else { do { p = R(1, 9) * 10; q = R(1, 9) * 10; } while (Math.abs(p - q) < 30 || (k === 0) !== (p > q) || (a * p) % 100 || (b * q) % 100); }
      var c = [[a * p / 100, a - a * p / 100], [b * q / 100, b - b * q / 100]], O = ['Yes: Grade 7 chose the zoo more.', 'Yes: Grade 8 chose the zoo more.', 'No: about the same.'];
      return { kind: 'pick', keep: true, say: 'Is grade linked to the choice?', show: tw(c), opts: O, right: k, n: O[k], short: 'link',
        why: 'Grade 7: ' + c[0][0] + ' of ' + a + ' = ' + p + '% zoo. Grade 8: ' + c[1][0] + ' of ' + b + ' = ' + q + '% zoo. <b>' + O[k] + '</b>' }; }
  };
  var LEVELS = [
    { name: 'Level 1: fill in the table', n: 6, gen: function (k) { return [I.cell, I.cell, I.total, I.cell, I.rel, I.cell][k](); } },
    { name: 'Level 2: row percents', n: 6, gen: function (k) { return [I.rel, I.cell, I.col, I.rel, I.assoc, I.cell][k](); } },
    { name: 'Level 3: is there a link?', n: 6, gen: function (k) { return [I.assoc, I.col, I.rel, I.cell, I.assoc, I.col][k](); } }
  ];
  var checkSet = function () { return [I.cell(), I.total(), I.rel(), I.col(), I.assoc(), I.cell()]; };
  var S = [], bx = { stars: 1 }, TRIP = [[18, 12], [6, 14]];
  S.push({ id: 'hook', sec: 'warm', label: 'The class trip', run: function (sc) {
    PV.show(sc, STAGE.say('Zoo or <em>museum</em>?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The rebbe plans the class trip.</p><p>Every boy in Grades 7 and 8 picks one: the zoo or the science museum.</p><p>He writes it all on his clipboard.</p><p>Do the two grades want the same thing?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The class trip', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which grade likes the zoo more?', show: tell('Grade 7: 18 of 30 boys chose the zoo. Grade 8: 6 of 20 boys chose the zoo.'), opts: ['Grade 7', 'Grade 8', 'The same'], right: 0, n: 'Grade 7',
      why: '18 of 30 is more than half. 6 of 20 is less than half. <b>Grade 7</b>.', pay: 'Grade 7!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Warm-up! What percent?', show: Bs('12 of 20 = ' + Q + '%'), short: '12 of 20', why: '12 ÷ 20 = 0.6 = <b>60%</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 5, max: 2, say: 'Warm-up! Find Q1.', show: Bs('3, 5, 7, 9, 11, 13, 15'), short: 'Q1', why: 'The lower half: 3, 5, 7. Its middle: <b>5</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the table', run: function (sc) {
    G4.worked(sc, 'Rows and <em>columns</em>.', [tw(TRIP), Bs('Grade 7: 18 + 12 = 30'), Bs('Zoo: 18 + 6 = 24'), Bs('all: 30 + 20 = 50')],
      ['Rows are the grades. Columns are the choices.', 'Each row adds to its total.', 'Each column adds to its total.', 'The corner is every boy: 50.'], 'Across and down, it all adds up.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a missing number', run: function (sc) {
    G4.worked(sc, 'A missing number: <em>take away</em>.', [tw(TRIP, ['01']), Bs('30 − 18 = 12')],
      ['Grade 7 has 30 boys. 18 chose the zoo.', 'The rest chose the museum: 30 − 18 = 12.'], 'Total minus the part you know.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: row percents', run: function (sc) {
    G4.worked(sc, 'Percent of a <em>row</em>.', [Bs('Grade 7: 18 of 30'), Bs('18 ÷ 30 × 100 = 60%'), Bs('Grade 8: 6 of 20 = 30%'), Bs('Zoo column: 18 of 24 = 75%')],
      ['Grade 7 has more boys, so compare percents.', 'Part ÷ the row total × 100.', 'Grade 8: 6 ÷ 20 × 100 = 30%.', 'A column works the same way. 24 boys chose the zoo. 18 ÷ 24 × 100 = 75%.'], 'Divide by the row or column total.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: is there a link?', run: function (sc) {
    G4.worked(sc, 'Compare the rows: a <em>link</em>?', [Bs('zoo: 60% and 30%'), Bs('60% ≠ 30%: a link')],
      ['60% of Grade 7 chose the zoo. Only 30% of Grade 8.', 'Very different: grade and choice go together. If the percents were the same, no link.'], 'Different percents: a link.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Total minus the part you know.', false]; PV.ask(sc, I.cell(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Of Grade 8: use the Grade 8 total.', true];
    PV.ask(sc, { kind: 'who', say: 'What percent of Grade 8 chose the museum? Who\'s right?', show: tw([[10, 10], [5, 15]]),
      opts: [{ name: 'Binyamin', say: '60%. 15 of the 25 museum boys.', pic: PIC.binyamin }, { name: 'Dovid', say: '75%. 15 of the 20 Grade 8 boys.', pic: PIC.dovid }, { name: 'Tzvi', say: '15%. 15 boys.', pic: PIC.tzvi }], right: 1,
      why: '"Of Grade 8": divide by the Grade 8 total. 15 ÷ 20 × 100 = <b>75%</b>.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Part ÷ row total × 100.', true]; PV.ask(sc, I.rel(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the zoo percent in each row.', true]; PV.ask(sc, I.assoc(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the rebbe's table, filled in step by step */
  var MY = [
    { kind: 'pad', n: 12, max: 2, who: 'Grade 7 museum', say: 'How many in Grade 7 chose the museum?', show: tw(TRIP, ['01'], ['10', '1t', 't0', 't1', 'tt']), short: 'trip 1', why: '30 − 18 = <b>12</b>.', pay: '12!' },
    { kind: 'pad', n: 6, max: 2, who: 'Grade 8 zoo', say: 'How many in Grade 8 chose the zoo?', show: tw(TRIP, ['10'], ['t0', 't1', 'tt']), short: 'trip 2', why: '20 − 14 = <b>6</b>.', pay: '6!' },
    { kind: 'pad', n: 60, max: 3, who: 'Grade 7 zoo %', say: 'What percent of Grade 7 chose the zoo?', show: tw(TRIP) + Bs(Q + '%'), short: 'trip 3', why: '18 ÷ 30 × 100 = <b>60%</b>.', pay: '60%!' },
    { kind: 'pad', n: 30, max: 3, who: 'Grade 8 zoo %', say: 'What percent of Grade 8 chose the zoo?', show: tw(TRIP) + Bs(Q + '%'), short: 'trip 4', why: '6 ÷ 20 × 100 = <b>30%</b>.', pay: '30%!' },
    { kind: 'pick', keep: true, who: 'The plan', say: 'Is grade linked to the choice?', show: tw(TRIP), opts: ['Yes: Grade 7 chose the zoo more.', 'Yes: Grade 8 chose the zoo more.', 'No: about the same.'], right: 0, n: 'grade 7', short: 'trip 5', why: '60% and 30%: <b>Grade 7 chose the zoo more</b>. Two vans to the zoo for Grade 7!', pay: 'A link!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The trip table', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'The rebbe\'s trip table.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: MY[mi].who, slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Percent of Grade 7 at the zoo. What went wrong?', show: tw([[12, 8], [18, 12]]) + G4.oopsShow(PIC.yehuda, 'Yehuda', '12 ÷ 30 = 40% ?'),
      opts: ['He used the zoo total. Grade 7 has 20: 60%.', 'He should use every boy: 12 of 50.', 'Nothing. 12 of 30 is right.'], right: 0, n: 'row total',
      why: '"Of Grade 7" means divide by the Grade 7 total, 20.', pay: 'The row total!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Fix it. What percent of Grade 7 chose the zoo?', show: tw([[12, 8], [18, 12]]) + Bs(Q + '%'), short: 'fix', why: '12 ÷ 20 × 100 = <b>60%</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.total(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 6, max: 2, say: 'What is the median?', show: Bs('5, 9, 2, 8, 6'), short: 'median', why: 'Sorted: 2, 5, 6, 8, 9. <b>6</b>.' },
      { kind: 'pad', n: 20, max: 3, say: 'Cylinder volume, in π?', show: Bs('r = 2, h = 5. V = ' + Q + 'π'), short: 'cyl', why: 'π × 4 × 5 = <b>20π</b>.' },
      { kind: 'pad', n: 50, max: 3, say: 'Find the third angle.', show: tell('A triangle has angles of 30° and 100°.') + Bs('third angle = ' + Q + '°'), short: 'third angle', why: '180 − 30 − 100 = <b>50°</b>.' },
      { kind: 'pad', n: 5, max: 2, say: 'How long is the long side?', show: Bs('3² + 4² = c²'), short: 'c', why: '9 + 16 = 25. √25 = <b>5</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Fill the gaps. Compare <em>row percents</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your trip table', home: 'Ask your family: tea or coffee? Make a two-way table.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-table9', skill: 'I can fill in a two-way table and compare its rows.', builds: 'Level 8: box plots and spread', grower: { label: 'Boys', slots: 40 }, screens: S }); });
})();
