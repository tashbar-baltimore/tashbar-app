/* v2/app/g6-math/ratio7.js: Level 6 Math, ratios, unit rates and scale (MATH.ALG.L07.02 on the map; 6.RP.A.1-3).
   I can write a ratio, find a unit rate and use a scale. Builds on g5-math cgrid6 (a table from a rule) and g6-math dec7 (divide decimals).
   Story: Purim baking for mishloach manos: Zaidy's recipe, trays of hamantaschen and cookies, two stores' prices.
   Model: the ratio table (every column is the first one times the same number); the unit rate is the amount for 1.
   Kinds: pick (the ratio in the asked order; the equal ratio; the better buy), pad (a missing table number; a unit rate with the point;
   a scale distance; the Mishkan's courtyard, a Torah Math word problem: 100 by 50 amos, Shemos 27:18), who.
   Two-right test (PROMPT-V6 section 4): the order choices are F:O, O:F and F:all with F and O different, so no two are equal ratios;
   the equal-ratio choices are ka:kb, (a+k):(b+k) and kb:ka with a ≠ b, so only the first is equal; the better buy has exactly one right
   choice by its build (the unit prices are equal only when "the same" is right).
   Mistake met head-on: 2 cups for 12, so 26 cups for 36 (he added). Big moment: Zaidy's recipe, five steps. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-c45-p-bakery.webp', alt: 'Friday morning in a kosher bakery',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var money = function (v) { return '$' + v.toFixed(2); };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  /* a tray: a gold triangles (hamantaschen) and b brown circles (cookies) */
  var tri = '<svg width="34" height="32" viewBox="0 0 34 32" aria-hidden="true"><polygon points="17,3 32,29 2,29" fill="#e8b23a" stroke="#7a4a12" stroke-width="3"/><circle cx="17" cy="20" r="4" fill="#6a1f3a"/></svg>';
  var cir = '<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#a8682c" stroke="#5a3210" stroke-width="3"/><circle cx="11" cy="13" r="2" fill="#3a1e08"/><circle cx="19" cy="19" r="2" fill="#3a1e08"/></svg>';
  var tray = function (a, b) { var r = function (s, n) { return Array.from({ length: n }, function () { return s; }).join(''); };
    return '<div style="text-align:center;font-size:18px;font-weight:700"><div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center">' + r(tri, a) + '</div><div>' + a + ' hamantaschen</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-top:6px">' + r(cir, b) + '</div><div>' + b + ' cookies</div></div>'; };
  /* a ratio table: names on the left, columns ks (each the first column times k), one cell missing */
  var table = function (t, ks, mi, row) { var c = 'padding:6px 12px;border:2px solid #3a2510;text-align:center;font-weight:800;font-size:22px';
    var line = function (nm, v, r) { return '<tr><th style="' + c + ';background:#f4e6c8;font-size:18px">' + nm + '</th>' + ks.map(function (k, i) { return '<td style="' + c + '">' + (i === mi && r === row ? Q : v * k) + '</td>'; }).join('') + '</tr>'; };
    return '<table style="border-collapse:collapse;margin:0 auto">' + line(t.a, t.x, 0) + line(t.b, t.y, 1) + '</table>'; };
  var THINGS = [['cups of flour', 'eggs'], ['cups of sugar', 'trays'], ['bags', 'boys'], ['bottles', 'cups'], ['cups of flour', 'hamantaschen']];
  var I = {
    /* write the ratio in the asked order: F to O, or F to all */
    /* the three choices are a:b, b:a and a:(a+b); each is right for one of the three asks */
    write: function () { var a, b; do { a = R(2, 7); b = R(2, 7); } while (a === b);
      var w = R(0, 2), opts = [a + ':' + b, b + ':' + a, a + ':' + (a + b)], ask = ['hamantaschen to cookies', 'cookies to hamantaschen', 'hamantaschen to all of them'][w];
      return G4.shuf({ kind: 'pick', say: 'Ratio of ' + ask + '?', show: tray(a, b), opts: opts, right: w, n: opts[w], short: ask,
        why: [ 'Hamantaschen first, then cookies: <b>' + opts[0] + '</b>.', 'Cookies first, then hamantaschen: <b>' + opts[1] + '</b>.', 'All of them: ' + a + ' + ' + b + ' = ' + (a + b) + '. Hamantaschen first: <b>' + opts[2] + '</b>.' ][w] }); },
    /* which ratio is equal? */
    eq: function () { var a, b, k = R(2, 5); do { a = R(1, 6); b = R(1, 7); } while (a === b || gcd(a, b) > 1);
      var opts = [k * a + ':' + k * b, (a + k) + ':' + (b + k), k * b + ':' + k * a];
      return G4.shuf({ kind: 'pick', say: 'Which ratio is equal to ' + a + ':' + b + '?', show: B(a + ':' + b), opts: opts, right: 0, n: opts[0], short: 'equal to ' + a + ':' + b,
        why: 'Times ' + k + ' on both: ' + a + ' × ' + k + ' = ' + k * a + ', ' + b + ' × ' + k + ' = ' + k * b + '. <b>' + opts[0] + '</b>. Adding ' + k + ' is not equal.' }); },
    /* fill the ratio table */
    table: function () { var th = THINGS[R(0, THINGS.length - 1)], x = R(2, 5), y = R(2, 9); while (y === x) y = R(2, 9);
      var t = { a: th[0], b: th[1], x: x, y: y }, ks = [1, R(2, 3), R(4, 5), R(6, 8)], mi = R(1, 3), row = R(0, 1), k = ks[mi], ans = (row ? y : x) * k;
      return { kind: 'pad', n: ans, max: 3, say: 'Fill in the missing number.', show: table(t, ks, mi, row), short: 'table ' + x + ':' + y,
        why: 'This column is the first one times ' + (row ? x * k + ' ÷ ' + x + ' = ' + k : y * k + ' ÷ ' + y + ' = ' + k) + '. ' + (row ? y : x) + ' × ' + k + ' = <b>' + ans + '</b>.' }; },
    /* the unit rate: the price of 1, or the miles in 1 hour */
    rate: function () { if (R(0, 2)) { var n = R(2, 8), u = [0.25, 0.5, 0.75, 1.25, 1.5, 2.5, 3.5][R(0, 6)], p = n * u, th = ['cans', 'bags', 'boxes', 'bottles'][R(0, 3)];
        return { kind: 'pad', n: u, max: 4, dec: true, say: 'What does 1 cost?', show: B(n + ' ' + th + ' for ' + money(p)), short: n + ' ' + th + ' for ' + money(p), why: money(p) + ' ÷ ' + n + ' = <b>' + money(u) + '</b> for 1.' }; }
      var h = R(2, 5), s = R(4, 12) * 5;
      return { kind: 'pad', n: s, max: 3, say: 'How many miles in 1 hour?', show: B(h * s + ' miles in ' + h + ' hours'), short: h * s + ' miles in ' + h + ' h', why: h * s + ' ÷ ' + h + ' = <b>' + s + '</b> miles in 1 hour.' }; },
    /* the better buy: A, B or the same; each is right in some draw */
    buy: function () { var w = R(0, 2), u1 = [0.5, 0.75, 1, 1.25, 1.5][R(0, 4)], u2 = w === 2 ? u1 : u1 + (w === 0 ? 1 : -1) * 0.25 * R(1, 2), n1, n2;
      if (u2 <= 0) u2 = u1 + 0.25, w = 0;
      do { n1 = R(2, 6); n2 = R(2, 8); } while (n1 === n2);
      var opts = ['Store A', 'Store B', 'They cost the same'];
      return { kind: 'pick', say: 'Which costs less for 1 can?', show: '<div class="tstory">Store A: ' + n1 + ' cans for ' + money(n1 * u1) + '.<br>Store B: ' + n2 + ' cans for ' + money(n2 * u2) + '.</div>',
        opts: opts, right: w, n: opts[w], short: 'better buy',
        why: 'Find 1 can. A: ' + money(n1 * u1) + ' ÷ ' + n1 + ' = ' + money(u1) + '. B: ' + money(n2 * u2) + ' ÷ ' + n2 + ' = ' + money(u2) + '. <b>' + (w === 2 ? 'The same' : opts[w] + ' costs less') + '</b>.' }; },
    /* a map scale: real distance, or the map distance */
    scale: function () { var k = [5, 10, 20, 50][R(0, 3)], d = R(2, 9);
      if (R(0, 1)) return { kind: 'pad', n: d * k, max: 3, say: 'How far apart are the towns really?', show: '<div class="tstory">On the map, 1 cm stands for ' + k + ' miles. Two towns are ' + d + ' cm apart on the map.</div>', short: d + ' cm, 1 cm = ' + k,
        why: d + ' × ' + k + ' = <b>' + d * k + '</b> miles.' };
      return { kind: 'pad', n: d, max: 2, say: 'How far apart are they on the map?', show: '<div class="tstory">On the map, 1 cm stands for ' + k + ' miles. Two towns are ' + d * k + ' miles apart.</div>', short: d * k + ' miles, 1 cm = ' + k,
        why: d * k + ' ÷ ' + k + ' = <b>' + d + '</b> cm.' }; },
    /* Torah Math: the Mishkan's courtyard is 100 amos long and 50 amos wide (Shemos 27:18) */
    mishkan: function () { var k = [5, 10, 20, 25][R(0, 3)], wide = R(0, 1), v = (wide ? 50 : 100) / k;
      return { kind: 'pad', n: v, max: 3, dec: true, say: 'How ' + (wide ? 'wide' : 'long') + ' is the drawing?', show: '<div class="tstory">The Mishkan\'s courtyard was 100 amos long and 50 amos wide. Draw it with 1 cm for ' + k + ' amos.</div>', short: 'Mishkan, 1 cm = ' + k + ' amos',
        why: (wide ? 50 : 100) + ' ÷ ' + k + ' = <b>' + v + '</b> cm.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: ratios and tables', n: 6, gen: function (k) { return [I.write, I.table, I.write, I.eq, I.table, I.rate][k](); } },
    { name: 'Level 2: the rate for 1', n: 6, gen: function (k) { return [I.rate, I.buy, I.table, I.eq, I.rate, I.buy][k](); } },
    { name: 'Level 3: scale drawings', n: 6, gen: function (k) { return [I.scale, I.buy, I.mishkan, I.scale, I.rate, I.write][k](); } }
  ];
  var checkSet = function () { return [I.write(), I.table(), I.rate(), I.buy(), I.scale(), I.eq()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Purim baking', run: function (sc) {
    PV.show(sc, STAGE.say('Purim baking <em>for everyone</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zaidy\'s recipe: 2 cups of flour make 12 hamantaschen.</p><p>We need 36 for mishloach manos.</p><p>How much flour?</p></div></div>');
    PV.next('Let\'s find it');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Purim baking', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How much flour for 36?', show: B('2 cups → 12 hamantaschen'), opts: ['26 cups', '6 cups', '3 cups'], right: 1, n: '6 cups',
      why: '36 is 12 × 3. So 2 × 3 = <b>6 cups</b>.', pay: '6 cups!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, max: 2, say: 'Warm-up! Rule: times 3. Find y.', show: B('x = 5, y = ' + Q), short: 'times 3, x = 5', why: '3 × 5 = <b>15</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.6, max: 3, dec: true, say: 'Warm-up! Divide.', show: B('2.4 ÷ 4 = ' + Q), short: '2.4 ÷ 4', why: '24 ÷ 4 = 6. One place: <b>0.6</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a ratio', run: function (sc) {
    G4.worked(sc, 'A ratio <em>compares</em> two amounts.', [tray(3, 2), B('hamantaschen to cookies: 3:2'), B('cookies to hamantaschen: 2:3'), B('hamantaschen to all: 3:5')],
      ['3 hamantaschen and 2 cookies.', 'Hamantaschen first: 3 to 2.', 'Cookies first: 2 to 3.', 'All of them: 3 + 2 = 5.'], 'Write them in the order asked.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the ratio table', run: function (sc) {
    var t = { a: 'cups of flour', b: 'hamantaschen', x: 2, y: 12 };
    G4.worked(sc, 'Times <em>both</em> by the same number.', [table(t, [1], -1, 0), table(t, [1, 2], -1, 0), table(t, [1, 2, 3], -1, 0), B('36 hamantaschen: 6 cups')],
      ['2 cups make 12.', 'Times 2: 4 cups make 24.', 'Times 3: 6 cups make 36.', 'Adding 24 cups would be wrong.'], 'Same times, top and bottom.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the rate for 1', run: function (sc) {
    G4.worked(sc, 'The unit rate is the amount <em>for 1</em>.', steps(['6 hamantaschen for $3.00', '$3.00 ÷ 6 = $0.50', '$0.50 for 1', '10 cost 10 × $0.50 = $5.00']),
      ['6 cost $3.00.', 'Divide the price by 6.', 'One costs 50 cents.', 'Now any amount is easy.'], 'Divide to find the amount for 1.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: scale', run: function (sc) {
    G4.worked(sc, 'A scale is a ratio for a <em>map</em>.', steps(['1 cm → 10 miles', '4 cm on the map', '4 × 10 = 40 miles', '30 miles ÷ 10 = 3 cm']),
      ['Each cm stands for 10 miles.', 'The line is 4 cm long.', 'Really 40 miles apart.', 'Going back: divide.'], 'Map to real: times. Real to map: divide.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The column is times 4.', false];
    PV.ask(sc, { kind: 'pad', n: 20, max: 2, say: 'Fill in the missing number.', show: table({ a: 'cups of flour', b: 'eggs', x: 3, y: 5 }, [1, 2, 4], 2, 1), short: 'table 3:5', why: '12 ÷ 3 = 4. 5 × 4 = <b>20</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Price ÷ how many.', true];
    PV.ask(sc, { kind: 'who', say: '6 cans cost $3.00. Who\'s right?', show: B('6 cans for $3.00'),
      opts: [{ name: 'Binyamin', say: '6 ÷ 3 = $2.00 a can', pic: PIC.binyamin }, { name: 'Avrumi', say: '$3.00 ÷ 6 = $0.50 a can', pic: PIC.avrumi }, { name: 'Yehuda', say: '6 × 3 = $18.00 a can', pic: PIC.yehuda }], right: 1,
      why: 'Price ÷ cans: $3.00 ÷ 6 = <b>$0.50</b>. Binyamin divided the wrong way. Yehuda multiplied.', pay: 'Avrumi found the price of 1!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find 1 can at each store.', true]; PV.ask(sc, I.buy(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Map to real: times.', true]; PV.ask(sc, I.scale(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* Zaidy's recipe: 3 cups of flour, 2 eggs, 24 hamantaschen */
  var card = '<div class="tstory">Zaidy\'s recipe: 3 cups of flour and 2 eggs make 24 hamantaschen.</div>';
  var MY = [
    { kind: 'pick', say: 'Step 1: the ratio of flour to eggs?', show: card, opts: ['3:2', '2:3', '3:5'], right: 0, n: '3:2', short: 'flour to eggs', why: 'Flour first: <b>3:2</b>.', pay: '3:2!' },
    { kind: 'pad', n: 4, max: 2, say: 'Step 2: eggs for 48 hamantaschen?', show: card, short: 'eggs for 48', why: '48 is 24 × 2. 2 × 2 = <b>4</b> eggs.', pay: '4 eggs!' },
    { kind: 'pad', n: 9, max: 2, say: 'Step 3: flour for 72 hamantaschen?', show: card, short: 'flour for 72', why: '72 is 24 × 3. 3 × 3 = <b>9</b> cups.', pay: '9 cups!' },
    { kind: 'pad', n: 8, max: 2, say: 'Step 4: hamantaschen from 1 cup?', show: card, short: 'per cup', why: '24 ÷ 3 = <b>8</b> for each cup.', pay: '8 a cup!' },
    { kind: 'pad', n: 0.75, max: 4, dec: true, say: 'Step 5: what does 1 hamantasch cost?', show: card + B('A box of 6 hamantaschen: $4.50'), short: 'price of 1', why: '$4.50 ÷ 6 = <b>$0.75</b>.', pay: '$0.75!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Zaidy\'s recipe', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Bake for mishloach manos.'); window.__big = { ask: true }; STAGE.item();
    var it = Object.assign({}, MY[mi]); if (it.kind === 'pick') it = G4.shuf(it);
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Step ' + (mi + 1), slip: MY[mi].n }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: '<div class="tstory">3 cups of sugar make 24 cookies.</div>' + G4.oopsShow(PIC.dovid, 'Dovid', 'For 48: 3 + 24 = 27 cups?'),
      opts: ['He added 24. 48 is 24 × 2, so times 2.', 'He should take 3 away.', 'Nothing. It is right.'], right: 0, n: 'added',
      why: 'A ratio grows by times, not plus. 3 × 2 = 6.', pay: 'Times both!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Fix it. How many cups for 48?', show: B('3 cups → 24 cookies'), short: 'fix', why: '48 is 24 × 2. 3 × 2 = <b>6</b> cups.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 0.6, max: 3, dec: true, say: 'Multiply. Count the places.', show: B('1.5 × 0.4 = ' + Q), short: '1.5 × 0.4', why: '15 × 4 = 60. Two places: 0.60 = <b>0.6</b>.' },
      { kind: 'pad', n: 13, max: 2, say: 'Solve. What is n?', show: B('n + 8 = 21'), short: 'n + 8 = 21', why: '21 − 8 = <b>13</b>.' },
      { kind: 'pad', n: 6, max: 2, say: 'What is the biggest factor of both?', show: B('12 and 18'), short: 'GCF 12, 18', why: '6 goes into 12 and 18. <b>6</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'Work it out.', show: B('2³ + 1 = ' + Q), short: '2³ + 1', why: '2 × 2 × 2 = 8. 8 + 1 = <b>9</b>.' },
      I.table()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Times <em>both</em> the same. Divide for 1.', pic: PIC.scene, alt: PIC.alt, title: 'Your Purim baking', home: 'Find the price of 1 of something at home.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-ratio7', skill: 'I can write a ratio, find a unit rate and use a scale.', builds: 'Level 5: a table from a rule (Patterns on the grid)', grower: { label: 'Trays baked', slots: 40 }, screens: S }); });
})();
