/* v2/app/g1-math/graph.js: Level 1 Math, Lesson 25: picture graphs (MATH.STAT.L02.01; the Grade 2 practice-book order: picture graphs, before bar graphs and surveys at Level 2, g2-math/data1).
   I can read and make a picture graph. Builds on Lesson 16 (compare numbers) and Lesson 20 (story problems: how many more).
   Story: the snack stand; Shmuli and Eli count what they sell and show it on a picture graph.
   Model: a picture graph, one mark for each thing (PV.bars with pic; bset: tap to fill each column).
   The mistake taught head-on: reading the tallest column as the answer to "how many more" (the gap, not the top).
   Big moment: five days at the stand, he makes each day's graph. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd;
  var PIC = { scene: '/pics/g1-snack-cover.webp', alt: 'Two smiling boys stand behind a striped snack stand with a bowl of plums, a basket of challah rolls and Hop the bunny',
    cover: '/pics/g1-snack-p3.webp', coverAlt: 'Three boys run past the snack stand with a ball while two surprised boys behind the stand reach out to them',
    end: '/pics/g1-snack-p5.webp', endAlt: 'Three boys look up at the snack stand where Abba, Zeidy, Pita and Hop smile over baskets of plums and challah',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var SETS = [['Plums', 'Rolls', 'Apples'], ['Buns', 'Pears', 'Figs'], ['Dates', 'Grapes', 'Rolls']];
  /* three different counts 1-9 */
  var vals = function () { var v = []; while (v.length < 3) { var x = R(1, 9); if (v.indexOf(x) < 0) v.push(x); } return v; };
  var data = function () { return { c: SETS[R(0, 2)], v: vals() }; };
  var G = function (d) { return '<div class="partbox" style="pointer-events:none">' + PV.bars(d.c, d.v, { pic: true }) + '</div>'; };
  var big = function (v) { return v.indexOf(Math.max.apply(null, v)); }, small = function (v) { return v.indexOf(Math.min.apply(null, v)); };
  var read = function (d) { d = d || data(); var i = R(0, 2); return { kind: 'pad', n: d.v[i], max: 2, say: 'How many ' + d.c[i].toLowerCase() + ' were sold?', show: G(d), short: 'read ' + d.c[i],
    why: 'Count the marks over ' + d.c[i] + ': <b>' + d.v[i] + '</b>.' }; };
  var most = function (few, d) { d = d || data(); var r = few ? small(d.v) : big(d.v);
    return { kind: 'pick', keep: true, say: few ? 'Which sold the <em>fewest</em>?' : 'Which sold the <em>most</em>?', show: G(d), opts: d.c.slice(), right: r, n: d.c[r], short: few ? 'fewest' : 'most',
      why: (few ? 'The shortest column: ' : 'The tallest column: ') + '<b>' + d.c[r] + '</b>, with ' + d.v[r] + '.' }; };
  var more = function (d) { d = d || data(); var i = big(d.v), j = small(d.v); if (R(0, 1)) j = [0, 1, 2].filter(function (x) { return x !== i && x !== j; })[0];
    return { kind: 'pad', n: d.v[i] - d.v[j], max: 2, say: 'How many more ' + d.c[i].toLowerCase() + ' than ' + d.c[j].toLowerCase() + '?', show: G(d), short: 'how many more',
      why: d.c[i] + ' ' + d.v[i] + ', ' + d.c[j] + ' ' + d.v[j] + '. ' + d.v[i] + ' − ' + d.v[j] + ' = <b>' + (d.v[i] - d.v[j]) + '</b>.' }; };
  var total = function (d) { d = d || data(); var n = d.v[0] + d.v[1] + d.v[2];
    return { kind: 'pad', n: n, max: 2, say: 'How many were sold in all?', show: G(d), short: 'in all', why: d.v.join(' + ') + ' = <b>' + n + '</b>.' }; };
  var build = function (say, d) { d = d || data();
    return { kind: 'bset', cats: d.c, vals: d.v, keep: [], pic: true, say: say || 'Make the picture graph. Tap to fill each column.', data: '<div class="dchips">' + d.c.map(function (c, i) { return '<span>' + c + ': <b>' + d.v[i] + '</b></span>'; }).join('') + '</div>',
      short: 'make the graph', why: 'One mark for each: ' + d.c.map(function (c, i) { return c + ' ' + d.v[i]; }).join(', ') + '.' }; };
  var I = { r: function () { return read(); }, m: function () { return most(false); }, f: function () { return most(true); }, mo: function () { return more(); }, t: function () { return total(); }, b: function () { return build(); } };
  var LEVELS = [
    { name: 'Level 1: read the graph', n: 4, gen: function (k) { return [I.r, I.m, I.r, I.f][k](); } },
    { name: 'Level 2: make the graph', n: 4, gen: function (k) { return [I.b, I.r, I.b, I.m][k](); } },
    { name: 'Level 3: how many more', n: 4, gen: function (k) { return [I.mo, I.t, I.f, I.mo][k](); } }
  ];
  var checkSet = function () { return [I.m(), I.r(), I.b(), I.mo(), I.f(), I.t()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The snack stand', run: function (sc) {
    PV.show(sc, STAGE.say('What sold the <em>most</em>?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli and Eli sell snacks.</p><p>They want to know what sells best.</p><p>A picture graph will show them.</p></div></div>' +
      '<div class="hpoint"><span>The point</span>One mark stands for one thing. Count the marks.</div>');
    PV.next('Let\'s look');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The snack stand', run: function (sc) {
    var it = most(false, { c: SETS[0], v: [6, 3, 4] }); it.say = 'Monday\'s graph. Which sold the <em>most</em>?'; it.pay = 'Plums: the tallest column!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Warm-up! What is 9 − 5?', show: G1M.big('9 − 5 = ?'), short: '9 − 5', why: '9 take away 5 leaves <b>4</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! Add three numbers.', show: G1M.big('5 + 3 + 4 = ?'), short: '5 + 3 + 4', why: '5 + 3 = 8. 8 + 4 = <b>12</b>.' }, 'learn', PV.go); } });
  var D1 = { c: SETS[0], v: [6, 3, 4] };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: read it', run: function (sc) {
    G4.worked(sc, 'Read a <em>picture graph</em>.', [G({ c: D1.c, v: [null, null, null] }), G({ c: D1.c, v: [6, null, null] }), G(D1)],
      ['Each column is one snack.', 'Each mark is one sold. Plums: 6.', 'Rolls: 3. Apples: 4.'], 'Count the marks in a column. The tallest column has the most.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: how many more', run: function (sc) {
    G4.worked(sc, 'How many <em>more</em> plums than rolls?', [G(D1), G1M.big('6 and 3'), G1M.big('6 − 3 = 3')],
      ['Find both columns.', 'Plums 6, rolls 3.', 'Take away: 3 more plums.'], 'How many more: take the small number from the big one.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: make one', run: function (sc) {
    var it = build('Make Tuesday\'s graph. Tap to fill each column.', { c: SETS[1], v: [5, 2, 7] }); it.pay = 'Your graph is done!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the marks.', false]; PV.ask(sc, read(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many more is the gap.', true];
    PV.ask(sc, { kind: 'who', say: 'How many more plums than rolls?', show: G(D1),
      opts: [{ name: 'Avi', say: '9. 6 + 3 = 9.', pic: PIC.avi }, { name: 'Dovid', say: '6. Plums has the tallest column.', pic: PIC.dovid }, { name: 'Eli', say: '3. 6 − 3 = 3.', pic: PIC.eli }], right: 2,
      why: 'Plums 6, rolls 3. The gap is 6 − 3 = <b>3</b>. 6 is how many plums, not how many more. Avi added. How many more is a take away.', pay: 'Find the gap!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the shortest column.', true]; PV.ask(sc, most(true), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Add all three columns.', true]; PV.ask(sc, total(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five days at the stand */
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five days', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five days. Make each day\'s graph.'); window.__big = { ask: true }; STAGE.item();
    var d = { c: SETS[oi % 3], v: vals() }, it = build(DAYS[oi] + ': make the graph.', d); it.pay = DAYS[oi] + ' is done!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: DAYS[oi], slip: d.c.map(function (c, i) { return c + ' ' + d.v[i]; }).join(', ') }); oi++; if (oi < DAYS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var d = { c: SETS[2], v: [8, 5, 2] };
    PV.ask(sc, { kind: 'pick', say: 'How many more dates than grapes? Dovid says 8.', show: G(d) + G4.oopsShow(PIC.dovid, 'Dovid', 'It is 8.'),
      opts: ['8 is all the dates, not the gap.', 'Nothing. It is right.', 'He counted the grapes.'], right: 0, n: 'not the gap',
      why: 'Dates 8, grapes 5. How many more is 8 − 5 = 3.', pay: 'Find the gap!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 3, max: 2, say: 'Fix it. How many more dates than grapes?', show: G(d), short: '8 − 5', why: '8 − 5 = <b>3</b> more dates.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(5, 9), b = R(3, 9);
    G4.mixed(sc, [
      { kind: 'shade', shape: 'circle', n: 4, k: 1, say: 'Shade <em>one quarter</em>.', short: '1 of 4', why: '4 equal parts: shade <b>1 part</b>.' },
      { kind: 'story', say: 'Read it. Add or take away?', lines: ['Eli sells ' + a + ' plums.', 'Then he sells ' + b + ' more.', 'How many plums <b>in all</b>?'], op: '+', a: a, b: b, n: a + b, whyOp: '"In all" puts them together: +.', why: a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' },
      I.mo(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'trace', what: 'side', pts: PV.SHP.pent, n: '5 sides', say: 'Tap each <em>side</em> to count it.', short: 'sides of a pentagon', why: 'A pentagon has <b>5 sides</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can read and make a <em>picture graph</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The snack stand', home: 'Ask your family: apples, pears or plums? Make a graph.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-graph', skill: 'I can read and make a picture graph.', builds: 'Level 1, Lesson 20: story problems', grower: { label: 'Snacks', slots: 40 }, screens: S }); });
})();
