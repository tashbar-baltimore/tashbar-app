/* v2/app/g3-math/dec3.js: Level 3 Math, tenths and hundredths, money as decimals (program.json Level 3 "Tenths and hundredths; money as decimals"; 4.NF.C.6 begun, money).
   I can read and write tenths and hundredths, and write money with a point. Builds on g3-math/frac3e (what a fraction means) and coins (Level 2).
   Story: the school canteen writes its prices on the board with a point; the boys fill in the board and pay with coins.
   Model: a tray cut in 10 (tenths), a square of 100 (hundredths), and coins: a dollar is 100 cents, so a cent is one hundredth of a dollar.
   Scene (S1, seat L23-G3 2026-12-22): the canteen (the whole picture); each right answer writes a price in chalk on its board. He shades
   tenths on trays and hundredths on a square of 100 (kind hsq: a row tab shades a tenth, a square a hundredth), and pays with coins (act).
   Kinds: trays (shade the tenths), pick (read the square), pad with the point key, pay (make it with coins), who.
   Mistake met head-on: 2 dollars 5 cents written $2.5 (cents always take 2 places). Big moment: the canteen board, five prices. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/cn-room-counter-1.webp', alt: 'A school canteen seen from the line: a wooden counter, a glass case of baked goods and pretzels, and a blank menu board',
    end: '/pics/bakery-bread-shelves.webp', ealt: 'Wooden bakery shelves full of fresh loaves and rolls',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var p2 = function (k) { return ('0' + k).slice(-2); };
  var usd = function (c) { return '$' + Math.floor(c / 100) + '.' + p2(c % 100); };
  /* a square of 100 with k shaded, row by row */
  var sq = function (k) { var h = '<svg viewBox="0 0 224 224" style="width:220px;max-width:70vw;height:auto" role="img" aria-label="a square cut in 100, ' + k + ' shaded">';
    for (var i = 0; i < 100; i++) h += '<rect x="' + (2 + (i % 10) * 22) + '" y="' + (2 + Math.floor(i / 10) * 22) + '" width="22" height="22" fill="' + (i < k ? '#f2a33a' : '#fffdf5') + '" stroke="#3a2510" stroke-width="1.4"/>';
    return '<div style="text-align:center">' + h + '</div>'; };
  /* a tray cut in 10 with k shaded */
  var bar = function (k) { var h = '<svg viewBox="0 0 334 48" style="width:320px;max-width:100%;height:auto" role="img" aria-label="a tray cut in 10, ' + k + ' shaded">';
    for (var i = 0; i < 10; i++) h += '<rect x="' + (2 + i * 33) + '" y="2" width="33" height="44" fill="' + (i < k ? '#f2a33a' : '#fffdf5') + '" stroke="#3a2510" stroke-width="2"/>';
    return '<div style="text-align:center">' + h + '</div>'; };
  var tk = function () { return R(1, 9); };
  var hk = function () { for (;;) { var k = R(11, 98); if (k % 10 && Math.floor(k / 10) !== k % 10) return k; } };   /* two different digits, never a whole tenth */
  var I = {
    /* shade tenths on a tray (two trays for more than 1) */
    shade: function (big) { var k = R(2, 9); /* never 1: a miss on 'Shade 0.1' left nothing shaded and stalled the play test (MATH-L3-G note) */
      return { kind: 'trays', w: big ? 2 : 1, b: 10, n: big ? 10 + k : k, say: 'Shade <em>' + (big ? '1.' : '0.') + k + '</em>.', short: 'shade ' + (big ? '1.' : '0.') + k,
        why: (big ? '1.' + k + ' is 1 whole tray and ' + k + ' tenths: shade all of tray 1, then ' + k + '.' : '0.' + k + ' is ' + k + ' tenths: shade <b>' + k + '</b> of the 10.') }; },
    /* read the square: the point in the wrong place, or the digits swapped */
    read: function () { var k = hk(), r = '0.' + k, o = [r, Math.floor(k / 10) + '.' + k % 10, '0.' + (k % 10) + Math.floor(k / 10)];
      return { kind: 'pick', say: 'How much of the square is shaded?', show: sq(k), opts: o, right: 0, n: r, short: k + ' of 100',
        why: k + ' of the 100 squares: ' + k + ' hundredths. <b>' + r + '</b>.' }; },
    /* write tenths */
    tw: function () { var k = tk();
      return { kind: 'pad', n: k / 10, max: 2, dec: true, say: 'Write it as a decimal.', show: B(k + ' tenths = ' + Q), short: k + ' tenths', why: 'Tenths: one place after the point. <b>0.' + k + '</b>.' }; },
    /* write hundredths */
    hw: function (k) { k = k || hk();
      return { kind: 'pad', n: k / 100, max: 3, dec: true, say: 'Write it as a decimal.', show: B(k + ' hundredths = ' + Q), short: k + ' hundredths', why: 'Hundredths: two places after the point. <b>0.' + p2(k) + '</b>.' }; },
    /* tenths as hundredths */
    same: function () { var k = tk();
      return { kind: 'pad', n: k * 10, max: 2, say: 'How many hundredths is it?', show: B('0.' + k + ' = ' + Q + ' hundredths'), short: '0.' + k + ' in hundredths',
        why: 'Each tenth is 10 hundredths. ' + k + ' × 10 = <b>' + k * 10 + '</b>. 0.' + k + ' = 0.' + k + '0.' }; },
    /* money with a point: cents only, or dollars and cents (sometimes under 10 cents) */
    cents: function (d, c) { if (d == null) { d = R(0, 1) ? 0 : R(1, 9); c = d && R(0, 2) === 0 ? R(1, 9) : R(11, 99); }
      return { kind: 'pad', n: (d * 100 + c) / 100, max: 3, dec: true, say: 'Write it with a dollar point.', show: B((d ? d + ' dollar' + (d > 1 ? 's' : '') + ' ' : '') + c + ' cent' + (c > 1 ? 's' : '') + ' = $' + Q), short: usd(d * 100 + c),
        why: (d ? d + ' dollars, ' : '0 dollars, ') + 'point, then cents in 2 places: <b>' + usd(d * 100 + c) + '</b>.' }; },
    /* shade it on the square of 100 (S1 act): hundredths; tenths (whole rows); cents of a dollar */
    hsq: function () { var k = hk();
      return { kind: 'hsq', n: k, act: true, say: 'Shade <em>0.' + k + '</em>.', short: 'shade 0.' + k, why: '0.' + k + ' is ' + Math.floor(k / 10) + ' rows of 10 and ' + k % 10 + ' more: <b>' + k + '</b> hundredths.' }; },
    hsqT: function () { var k = tk();
      return { kind: 'hsq', n: k * 10, act: true, say: 'Shade <em>0.' + k + '</em>. It is tenths.', short: 'shade 0.' + k + ' of 100', why: '0.' + k + ' is ' + k + ' tenths. Each tenth is a row of 10: <b>' + k * 10 + '</b> hundredths.' }; },
    hsqM: function () { var k = hk();
      return { kind: 'hsq', n: k, act: true, say: 'A dollar is 100 cents. Shade <em>$0.' + k + '</em>.', short: 'shade $0.' + k, why: '$0.' + k + ' is ' + k + ' cents: <b>' + k + '</b> of the 100.' }; },
    /* make it with coins */
    pay: function (c) { c = c || R(31, 94);
      return { kind: 'pay', n: c, act: true, say: 'Make <em>' + usd(c) + '</em> with coins.', short: 'make ' + usd(c), why: usd(c) + ' is ' + c + ' cents. Quarters first, then dimes, nickels, pennies.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: tenths', n: 6, gen: function (k) { return [function () { return I.shade(); }, I.tw, function () { return I.shade(); }, I.hsqT, function () { return I.shade(true); }, I.same][k](); } },
    { name: 'Level 2: hundredths', n: 6, gen: function (k) { return [I.hsq, I.read, I.hsq, I.hsqT, I.hsq, function () { return I.hw(); }][k](); } },
    { name: 'Level 3: money', n: 6, gen: function (k) { return [function () { return I.cents(); }, function () { return I.pay(); }, I.hsqM, function () { return I.pay(); }, I.hsq, function () { return I.cents(); }][k](); } }
  ];
  var checkSet = function () { return [I.shade(), I.read(), I.hsq(), I.cents(), I.pay(), I.hsqT()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The canteen board', run: function (sc) {
    PV.show(sc, STAGE.say('The canteen board is <em>empty</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The prices must go up.</p><p>Prices use a point: $3.50.</p><p>What does the point mean?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The canteen board', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'A pretzel costs 45 cents. How do we write it?', show: B('45¢'), opts: ['$45', '$4.5', '$0.45'], right: 2, n: '$0.45',
      why: '0 dollars, then 45 cents: <b>$0.45</b>. $45 is a lot of pretzels! Let\'s learn it.', pay: '$0.45!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'count', coins: ['q', 'd', 'd', 'n', 'p'], n: 51, say: 'Warm-up! How much money?', why: '25, 35, 45, 50, 51. <b>51¢</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! The tray is cut in 10. How many tenths are shaded?', show: bar(7), short: '7 of 10', why: '7 of the 10 parts: <b>7</b> tenths, 7/10.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: tenths', run: function (sc) {
    G4.worked(sc, 'Cut a whole in <em>10 parts</em>.', [bar(0), bar(1), bar(7)],
      ['One tray, cut in 10 equal parts.', 'One part is one tenth: 0.1.', '7 parts: 7 tenths, 0.7.'], '7/10 = <b>0.7</b>. One place after the point.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: hundredths', run: function (sc) {
    G4.worked(sc, 'Cut a whole in <em>100 parts</em>.', [sq(0), sq(1), sq(23)],
      ['A square cut in 100.', 'One small square: 0.01.', '23 squares: 23 hundredths, 0.23.'], '23/100 = <b>0.23</b>. Two places after the point.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: money', run: function (sc) {
    G4.worked(sc, 'A dollar is <em>100 cents</em>.', [B('$1 = 100¢'), B('1¢ = $0.01'), B('47¢ = $0.47')],
      ['A dollar is like the whole square.', 'A penny is one hundredth: $0.01.', '47 cents is $0.47.'], 'Dollars, point, then <b>cents</b>.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: cents take 2 places', run: function (sc) {
    G4.worked(sc, 'Cents take <em>2 places</em>.', [B('3 dollars 5 cents'), B('$3.__'), B('$3.05')],
      ['3 dollars and 5 cents.', '3 dollars, then the point.', '5 cents in 2 places: 05.'], '<b>$3.05</b>, never $3.5.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['0.4 is 4 tenths.', false];
    PV.ask(sc, { kind: 'trays', w: 1, b: 10, n: 4, say: 'Shade <em>0.4</em>.', short: 'shade 0.4', why: '0.4 is 4 tenths: shade <b>4</b> of the 10.', pay: '0.4!' }, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Tenths take one place.', true];
    PV.ask(sc, { kind: 'who', say: 'Write 6 tenths. Who\'s right?', show: B('6 tenths'),
      opts: [{ name: 'Avi', say: '0.6', pic: PIC.avi }, { name: 'Chaim', say: '0.06', pic: PIC.chaim }, { name: 'Naftali', say: '6.0', pic: PIC.naftali }], right: 0,
      why: 'Tenths: one place after the point. <b>0.6</b>. Chaim wrote hundredths. Naftali wrote 6 wholes.', pay: 'Avi used one place!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hundredths take two places.', true]; PV.ask(sc, I.hw(58), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['9 cents needs 2 places.', true]; PV.ask(sc, I.cents(2, 9), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the canteen board: four prices with a point, then pay for one with coins */
  var BOARD = [
    ['Pretzel', function () { var it = I.cents(0, 45); it.say = 'Pretzel: 45 cents. Write it for the board.'; return it; }],
    ['Muffin', function () { var it = I.cents(1, 25); it.say = 'Muffin: 1 dollar 25 cents. Write it.'; return it; }],
    ['Bagel', function () { var it = I.cents(3, 8); it.say = 'Bagel: 3 dollars 8 cents. Careful!'; return it; }],
    ['Juice', function () { var it = I.cents(0, 80); it.say = 'Juice: 80 cents. Write it for the board.'; return it; }],
    ['Pay', function () { var it = I.pay(45); it.say = 'Buy the pretzel. Make <em>$0.45</em> with coins.'; return it; }]
  ], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The canteen board', run: function bigRun(sc) {
    var o = BOARD[bi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Fill the canteen board.'); window.__big = { ask: true }; STAGE.item(); var shown = usd(Math.round((it.kind === 'pay' ? it.n / 100 : it.n) * 100)); it.pay = o[0] + ': ' + shown + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: shown }); bi++; if (bi < BOARD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote 2 dollars 5 cents as $2.5. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '$2.5 ?'),
      opts: ['5 cents needs 2 places: 05.', 'He should write $25.', 'Nothing. It is right.'], right: 0, n: '2 places',
      why: '$2.5 means 2 dollars 50 cents. 5 cents is 05.', pay: 'Cents take 2 places!' }, 'learn', function () {
      var it = I.cents(2, 5); it.say = 'Fix it. Write 2 dollars 5 cents.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 36, max: 2, say: 'Change 3 feet to inches.', show: B('3 feet = ' + Q + ' inches'), short: '3 feet', why: '1 foot = 12 inches. 3 × 12 = <b>36</b>.' },
      { kind: 'pad', n: 18, max: 2, say: 'A garden is 5 feet by 4 feet. How much string goes around?', show: B('5 + 4 + 5 + 4 = ' + Q), short: 'around 5 by 4', why: '5 + 4 + 5 + 4 = <b>18 feet</b>.' },
      { kind: 'pad', n: 40, max: 2, say: 'Mincha 1:35 to 2:15. How many minutes?', show: B('1:35 → 2:15'), short: '1:35 to 2:15', why: '1:35 to 2:00 is 25. Then 15 more: <b>40</b>.' },
      { kind: 'pad', n: 63, max: 2, say: 'Multiply.', show: B('7 × 9 = ' + Q), short: '7 × 9', why: '7 × 9 = <b>63</b>.' },
      I.read()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Tenths: 1 place. Hundredths and cents: <em>2 places</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your canteen board', home: 'Find a price at the store. Read the dollars and the cents.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, tall: true, grows: { drawn: true },   /* every first-try right answer writes one more price in chalk on the canteen board (drawn below) */
      draw: function (grew) { var k = Math.min(18, STAGE.state ? STAGE.state().filled : 0), h = '', P = ['$0.45', '$1.25', '$0.80', '$2.05', '$0.35', '$1.10', '$0.60', '$3.50', '$0.95', '$1.75', '$0.08', '$2.40', '$0.55', '$1.05', '$0.70', '$4.25', '$0.15', '$1.90'];
        for (var i = 0; i < k; i++) { var x = 54 + (i % 3) * 15.5, y = 8 + Math.floor(i / 3) * 3.9;
          h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);color:#f4f1e6;font-weight:800;font-size:clamp(9px,1.25vw,17px);white-space:nowrap;text-shadow:0 0 2px rgba(255,255,255,.35)">' + P[i] + '</span>'; }
        return h; } }, photos: [[PIC.scene, PIC.alt]], id: 'g3-dec3', skill: 'I can read and write tenths and hundredths, and write money with a point.', builds: 'What a fraction means (Level 3), and counting coins', grower: { label: 'Coins', slots: 40 }, screens: S }); });
})();
