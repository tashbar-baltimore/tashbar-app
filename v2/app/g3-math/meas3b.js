/* v2/app/g3-math/meas3b.js: Grade 3 Math, Unit 5, Lesson 18, from 1.0 MATH.MEAS.L04.02 ("Area by multiplying: rows times squares in a row").
   I can find area by multiplying: rows times squares in a row. Builds on meas3a (area by counting squares) and times1-4 (the facts).
   Story: Rabbi Toledano orders square tiles for the beis medrash tables. New kind `rbuild` (core): he builds each table top with the arrows, then multiplies.
   Big moment: build three table tops and find the tiles for each; a wrong build says what he built. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-meas0402-today.webp', avi: '/pics/core-f-cast-avi.webp', chaim: '/pics/core-f-cast-chaim.webp', naftali: '/pics/core-f-cast-naftali.webp' };
  var turn = 0;
  var rect = function (r, c) { var a = []; for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) a.push(i + ',' + j); return { rows: r, cols: c, cells: a }; };
  var grid = function (r, c) { var z = Math.min(36, Math.floor(220 / c)), h = '<div class="agrid" style="grid-template-columns:repeat(' + c + ',' + z + 'px);grid-auto-rows:' + z + 'px;width:max-content">';
    for (var i = 0; i < r * c; i++) h += '<span class="ac fl on"></span>'; return h + '</div>'; };
  /* a table top with only its sides marked (no squares drawn) */
  var top = function (L, W) { var u = Math.min(26, Math.floor(200 / L));
    return '<div style="display:flex;justify-content:center;margin:8px 0"><div style="display:grid;grid-template-columns:auto auto;align-items:center;gap:6px">' +
      '<span></span><b style="text-align:center;color:#2b4f8c">' + L + ' long</b>' +
      '<b style="color:#2b4f8c">' + W + ' rows</b><div style="width:' + L * u + 'px;height:' + W * u + 'px;background:#c9a24a;border:3px solid #7a5a2a;border-radius:4px"></div></div></div>'; };
  var I = {
    mult: function (r, c) { r = r || R(2, 5); c = c || R(3, 7); var n = r * c;
      return { kind: 'pad', n: n, say: 'How many tiles? Multiply.', show: grid(r, c), short: 'mult ' + r + 'x' + c,
        why: r + ' rows of ' + c + ': ' + r + ' × ' + c + ' = <b>' + n + '</b> tiles.' }; },
    side: function (L, W) { L = L || R(4, 9); W = W || R(2, 6); var n = L * W;
      return { kind: 'pad', n: n, say: 'This table is ' + L + ' long, ' + W + ' rows. Area?', show: top(L, W), short: 'side ' + L + 'x' + W,
        why: W + ' rows of ' + L + ': ' + W + ' × ' + L + ' = <b>' + n + '</b> square units.' }; },
    build: function (L, W) { L = L || R(3, 8); W = W || R(2, 5);
      return { kind: 'rbuild', L: L, W: W, max: 10, n: L + 'x' + W, say: 'Build a table ' + L + ' long, ' + W + ' rows.', short: 'build ' + L + 'x' + W,
        why: L + ' tiles in each row. ' + W + ' rows: ' + W + ' × ' + L + ' = <b>' + L * W + '</b>.' }; },
    op: function () { var r = R(2, 5), c = R(3, 7), right = r + ' × ' + c, o = [right, r + ' + ' + c, r + ' + ' + c + ' + ' + r + ' + ' + c].sort(function () { return Math.random() - .5; });
      return { kind: 'pick', say: 'Which finds the area?', show: grid(r, c), opts: o, right: o.indexOf(right), n: right, short: 'op ' + r + 'x' + c,
        why: r + ' rows of ' + c + ' is ' + r + ' × ' + c + ' = <b>' + r * c + '</b>. Adding the sides goes around the edge.' }; },
    miss: function () { var L = R(3, 8), W = R(2, 6), n = L * W;
      return { kind: 'pad', n: W, say: 'Area ' + n + '. ' + L + ' in each row. How many rows?', show: '<div class="num" style="text-align:center"><span style="color:#e0452b">?</span> × ' + L + ' = ' + n + '</div>', short: 'miss ' + n + '/' + L,
        why: W + ' × ' + L + ' = ' + n + '. So there are <b>' + W + '</b> rows.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: rows times tiles', n: 4, gen: function (k) { return [function () { var p = [[2, 4], [3, 5], [2, 6]][turn++ % 3]; return I.mult(p[0], p[1]); }, function () { return I.mult(3, 6); }, I.op, function () { return I.build(5, 3); }][k](); } },
    { name: 'Level 2: only the sides', n: 4, gen: function (k) { return [function () { return I.side(6, 3); }, function () { return I.build(); }, function () { return I.side(); }, I.op][k](); } },
    { name: 'Level 3: missing side', n: 4, gen: function (k) { return [I.miss, function () { return I.side(8, 4); }, I.miss, function () { return I.side(9, 6); }][k](); } }
  ];
  var checkSet = function () { return [I.mult(4, 6), I.side(7, 3), I.op(), I.miss(), I.side(9, 5), I.mult(3, 8)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The beis medrash tables', run: function (sc) {
    PV.show(sc, STAGE.say('The beis medrash tables get new <em>tiles</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Two boys stretch a measuring tape along a long table in a beis medrash"><div class="side">' +
      '<p>Each tile is one square.</p><p>The long table needs many tiles.</p><p>Must we count every one?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The beis medrash tables', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Count fast. How?', show: grid(4, 7), opts: ['Count each tile, 1 by 1', 'Rows times tiles in a row', 'Count the tiles on the edge'], right: 1, n: 'rows times',
      why: '4 rows of 7 is <b>4 × 7 = 28</b>. Faster than counting each one.', pay: 'Multiply the rows!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'atile', rows: 2, cols: 4, cells: rect(2, 4).cells, n: 8, say: 'Warm-up! Cover the floor. How much area?', why: 'Every square covered: <b>8 square units</b>.', pay: '8!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 42, say: 'Warm-up! What is 6 × 7?', show: '<div class="num" style="text-align:center">6 × 7 = <span style="color:#e0452b">?</span></div>', why: '5 × 7 = 35, 1 × 7 = 7. Together: <b>42</b>.', pay: '42!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { PV.fb('ok', end, false); PV.next(); } };
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: rows times tiles', run: function (sc) {
    worked(sc, 'Area: <em>rows times</em> tiles in a row.', grid(3, 5),
      ['Each row has 5 tiles.', 'There are 3 rows.', '3 rows of 5 is 3 × 5.', '3 × 5 = 15 square units.'], 'Rows times tiles in a row.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: build it', run: function (sc) {
    worked(sc, 'The <em>sides</em> tell the rows.', grid(4, 6),
      ['The long side is 6. That is one row.', 'The short side is 4. That is 4 rows.', '4 × 6 = 24.', 'The area is 24 square units.'], 'Long side: one row. Short side: how many rows.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: no tiles drawn', run: function (sc) {
    worked(sc, 'No tiles drawn? Use the <em>sides</em>.', top(7, 3),
      ['7 long: 7 tiles in a row.', '3 rows.', '3 × 7 = 21.', 'The area is 21 square units.'], 'Multiply the two sides.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count one row. Count the rows.', false]; var it = I.mult(3, 6); it.pay = '18 tiles!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Area is rows times tiles.', true];
    PV.ask(sc, { kind: 'who', say: '3 rows of 5 tiles. Who\'s right?', show: grid(3, 5),
      opts: [{ name: 'Avi', say: '8: 3 + 5', pic: PIC.avi }, { name: 'Chaim', say: '15: 3 × 5', pic: PIC.chaim }], right: 1,
      why: '3 rows of 5 is 3 × 5 = <b>15</b>. 3 + 5 only adds two sides.', pay: 'Chaim multiplied!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Set the long side, then the rows.', true]; PV.ask(sc, I.build(6, 3), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Multiply the two sides.', true]; PV.ask(sc, I.side(5, 4), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: build three table tops, then find the tiles for each */
  var TB = [['The long table', 9, 3], ['Rebbe\'s table', 5, 4], ['The corner table', 6, 6]], ti = 0;
  S.push({ id: 'big', sec: 'build', label: 'Tile the tables', run: function bigRun(sc) {
    var t = TB[ti], head = { head: '<div class="guide"><img src="' + PIC.scene + '" alt="Boys measure a beis medrash table" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Three tables need tiles. Build each one.</p></div>' };
    window.__big = { ask: true }; STAGE.item();
    var it = I.build(t[1], t[2]); it.say = t[0] + ': ' + t[1] + ' long, ' + t[2] + ' rows.';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; }
      var q = { kind: 'pad', n: t[1] * t[2], say: t[0] + '. How many tiles?', show: grid(t[2], t[1]), why: t[2] + ' × ' + t[1] + ' = <b>' + t[1] * t[2] + '</b> tiles.', pay: t[0] + ': ' + t[1] * t[2] + ' tiles!' };
      PV.ask(sc, q, 'learn', function () { PV.log.product.push({ who: t[0], slip: t[1] * t[2] + ' tiles' }); ti++; if (ti < TB.length) bigRun(sc); else PV.go(); }, head);
    }, head);
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Tile the tables', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which table needs more tiles?', show: '<div style="display:flex;gap:18px;justify-content:center;flex-wrap:wrap"><div><p style="text-align:center;margin:0;font-weight:800">Table A</p>' + top(8, 3) + '</div><div><p style="text-align:center;margin:0;font-weight:800">Table B</p>' + top(5, 5) + '</div></div>',
      opts: ['Table A', 'Table B'], right: 1, n: 'B', why: 'A: 3 × 8 = 24. B: 5 × 5 = 25. <b>Table B</b>, by one tile.', pay: 'Table B needs 25!' }, 'learn', function () { PV.log.product.push({ who: 'More tiles', slip: 'Table B: 25' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says this table is 20. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali" style="width:84px;height:84px;border-radius:50%;object-fit:cover"></div>' + top(6, 4),
      opts: ['He added the sides. Multiply: 24.', 'He forgot to count one whole row of 6.', 'He used 5 × 4 by mistake here.'], right: 0, n: 'added the sides',
      why: '6 + 4 + 6 + 4 = 20 goes around. The tiles are 4 × 6 = 24.', pay: 'Multiply: 24!' }, 'learn', function () {
      var it = I.side(6, 4); it.say = 'Fix it. How many tiles?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'atile', rows: 3, cols: 4, cells: ['0,0', '0,1', '1,0', '1,1', '1,2', '1,3', '2,0', '2,1', '2,2', '2,3'], n: 10, say: 'Cover the floor. How much area?', why: 'Every square inside: <b>10 square units</b>.' },
      { kind: 'pad', n: 7, say: 'What is 56 ÷ 8?', show: '<div class="num" style="text-align:center">56 ÷ 8 = <span style="color:#e0452b">?</span></div>', why: '8 × 7 = 56: <b>7</b>.' },
      { kind: 'fline', mode: 'place', d: 3, a: 2, say: 'Tap the mark for 2/3.', why: '3 jumps to 1. Count 2: <b>2/3</b>.' },
      { kind: 'pad', n: 60, say: 'Round 58 to the nearest ten.', show: '<div class="num" style="text-align:center">58 → <span style="color:#e0452b">?</span></div>', why: 'Ones digit 8: round up to <b>60</b>.' }
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2e7a3c">Mixed review<span class="lvl">' + (i + 1) + ' of ' + items.length + '</span></p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('Area: <em>rows times</em> tiles in a row!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Two boys stretch a measuring tape along a long table in a beis medrash"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your tile orders</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home">🏠 <b>At home:</b> find a floor with square tiles. Count one row. Count the rows. Multiply!</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g3m-blue-square-tiles.webp', 'Blue square tiles in straight rows and columns']], id: 'g3-meas3b', skill: 'I can find area by multiplying: rows times squares in a row.', grower: { label: 'Tiles laid', slots: 40 }, screens: S }); });
})();
