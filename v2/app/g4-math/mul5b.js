/* v2/app/g4-math/mul5b.js: Grade 4 Math, multiply 2-, 3- and 4-digit numbers by 1 digit (MATH.OPS.L05.01; Harcourt practice book order).
   I can multiply a number up to 4 digits by 1 digit. Builds on g3-math mul3 (multiply by one digit in columns) and g4-math fact12.
   RULES 18 (traditional math, 2026-12-17): the column method only; the area-model item and warm-up were taken out.
   Story: the school supply room fills orders. New kind `mcol` (pv.js): from the ones, he types each column's total (digit × b + carried);
   it writes one digit and carries the rest. Estimate first, so he knows the answer's size. Big moment: five supply-room orders. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big, F = PV.fmt;
  var SLIP = [38, 68, 98, 99];   /* the order slip on the counter: the columns are written there (G4-FIX 2026-12-22, fresh review) */
  var PIC = { scene: '/pics/core-math-ops0408-today.webp', alt: 'Boys stack boxes of pencils onto a cart in a school supply room', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  var num = function (d) { var lo = Math.pow(10, d - 1); return R(lo, lo * 10 - 1); };
  var steps = function (a, b) { var D = String(a).split('').map(Number), c = 0, out = []; for (var k = D.length - 1; k >= 0; k--) { var t = D[k] * b + c; out.push(D[k] + ' × ' + b + (c ? ' + ' + c : '') + ' = ' + t); c = Math.floor(t / 10); } return out.join('. '); };
  var I = {
    col: function (a, b) { b = b || R(3, 9); a = a || num(R(2, 4)); return { kind: 'mcol', act: true, on: SLIP, a: a, b: b, n: a * b, say: 'Multiply in columns. Start at the ones.', short: F(a) + ' × ' + b, why: steps(a, b) + '. So ' + F(a) + ' × ' + b + ' = <b>' + F(a * b) + '</b>.' }; },
    /* about how big? The choices are the same digits, ten times apart, so he must think about the size */
    est: function () { var b = R(3, 9), a = num(4), r = Math.round(a / 1000) * 1000 || 1000, e = r * b, right = F(e);
      return G4.shuf({ kind: 'pick', say: 'About how much is ' + F(a) + ' × ' + b + '?', show: B(F(a) + ' × ' + b), opts: [right].concat(G4.near(e, 'times').map(F)), right: 0, n: right, short: 'about ' + F(a) + ' × ' + b,
        why: F(a) + ' is about ' + F(r) + '. ' + F(r) + ' × ' + b + ' = <b>' + right + '</b>.' }); },
    /* the carried number: where does it go? */
    carry: function () { var b = R(4, 9), o = R(3, 9); while (o * b < 10) o++; var t = o * b, right = 'Write ' + t % 10 + ', carry ' + Math.floor(t / 10);
      return G4.shuf({ kind: 'pick', say: 'The ones make ' + t + '. What now?', show: B('…' + o + ' × ' + b), opts: [right, 'Write ' + t + ' in the ones', 'Write ' + Math.floor(t / 10) + ', carry ' + t % 10], right: 0, n: right, short: 'carry for ' + t,
        why: 'Only one digit fits in the ones: ' + t % 10 + '. The ' + Math.floor(t / 10) + (Math.floor(t / 10) === 1 ? ' ten goes' : ' tens go') + ' to the tens column: <b>' + right + '</b>.' }); }
  };
  /* a number whose ones (at least) carry, so every Level 1 item has something to carry (REV3) */
  var carried = function (d) { var b = R(3, 9), a; do { a = num(d); } while ((a % 10) * b < 10); return I.col(a, b); };
  var LEVELS = [
    { name: 'Level 1: 2 and 3 digits', n: 4, gen: function (k) { return [function () { return carried(2); }, I.carry, function () { return carried(3); }, function () { return carried(2); }][k](); } },
    { name: 'Level 2: 4 digits', n: 4, gen: function (k) { return [I.est, function () { return I.col(num(4)); }, function () { return I.col(num(4)); }, I.carry][k](); } },
    { name: 'Level 3: zeros inside', n: 4, gen: function (k) { return [function () { return I.col(R(1, 9) * 1000 + R(1, 9) * 10 + R(1, 9)); }, I.est, function () { return I.col(R(1, 9) * 1000 + R(1, 9) * 100 + R(1, 9)); }, function () { return I.col(R(1, 9) * 100 + R(1, 9)); }][k](); } }
  ];
  var checkSet = function () { return [I.col(num(3)), I.est(), I.col(num(4)), I.carry(), I.col(R(1, 9) * 1000 + R(1, 9) * 10 + R(1, 9)), I.col(num(2))]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The supply room', run: function (sc) {
    PV.show(sc, STAGE.say('The school <em>supply room</em> fills orders!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Each box holds 144 pencils.</p><p>Grade 4 needs 6 boxes.</p><p>How many pencils?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The supply room', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'About how many pencils?', show: B('6 × 144'), opts: ['About 90', 'About 900', 'About 9,000'], right: 1, n: 'about 900',
      why: '144 is between 100 and 200. 6 × 100 = 600. 6 × 200 = 1,200. So <b>about 900</b>, not 90 or 9,000.', pay: 'About 900!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'mcol', a: 214, b: 3, n: 642, say: 'Warm-up! Multiply in columns.', short: '214 × 3', why: '4 × 3 = 12: write 2, carry 1. 1 × 3 + 1 = 4. 2 × 3 = 6. <b>642</b>.' }; it.pay = '642!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'barq', rows: [['Eli', [7], ''], ['Avi', [7, 7, 7, 7, 7, 7], 'n']], op: '×', a: 6, b: 7, n: 42, say: 'Warm-up! Avi has 6 times as many. Find n.', short: '6 times as many as 7', why: '6 boxes of 7: <b>42</b>.' }, 'learn', PV.go);
  } });
  var colShow = function (top, b, car, ans) { return '<div style="text-align:center"><div class="mcol"><div class="mrow mcar"><span></span>' + car.map(function (x) { return '<span>' + (x || '') + '</span>'; }).join('') + '</div><div class="mrow"><span></span>' +
    top.map(function (x) { return '<span>' + (x == null ? '' : x) + '</span>'; }).join('') + '</div><div class="mrow mx"><span>×</span>' + top.map(function (x, k) { return '<span>' + (k === top.length - 1 ? b : '') + '</span>'; }).join('') + '</div><div class="mrow mans"><span></span>' + ans.map(function (x) { return '<span>' + (x == null ? '' : x) + '</span>'; }).join('') + '</div></div></div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the column way', run: function (sc) {
    G4.worked(sc, 'Multiply in <em>columns</em>. Start at the ones.', colShow([null, 1, 4, 4], 6, [null, 2, 2, null], [null, null, null, null]),
      ['Start at the ones: 4 × 6 = 24.', 'Write 4. Carry the 2 tens.', 'Tens: 4 × 6 = 24, plus 2 carried = 26. Write 6, carry 2.', 'Hundreds: 1 × 6 = 6, plus 2 = 8. So 144 × 6 = 864.'], '144 × 6 = 864 pencils.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 4 digits', run: function (sc) {
    G4.worked(sc, '4 digits? <em>One more column</em>.', colShow([2, 1, 3, 5], 4, [null, 1, 2, null], [null, null, null, null]),
      ['Ones: 5 × 4 = 20. Write 0, carry 2.', 'Tens: 3 × 4 = 12, + 2 = 14. Write 4, carry 1.', 'Hundreds: 1 × 4 = 4, + 1 = 5. Thousands: 2 × 4 = 8.', '2,135 × 4 = 8,540.'], '2,135 × 4 = 8,540.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: check the size', run: function (sc) {
    G4.worked(sc, '<em>Estimate</em> first. Then check.', B('2,135 × 4 = 8,540'),
      ['2,135 is about 2,000.', '2,000 × 4 = 8,000.', '8,540 is close to 8,000.', 'The size is right!'], 'Close to the estimate: good.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Ones first: 7 × 5. Write one digit, carry the rest.', false]; var it = I.col(237, 5); it.pay = '1,185!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Did the carried 5 get added?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 48 × 7? Who\'s right?', show: B('48 × 7'),
      opts: [{ name: 'Dovid', say: '8 × 7 = 56, 4 × 7 = 28: 286', pic: PIC.dovid }, { name: 'Chaim', say: '56: write 6, carry 5. 28 + 5 = 33: 336', pic: PIC.chaim }, { name: 'Eli', say: '56: write 6, carry 5. 4 + 5 = 9, 9 × 7 = 63: 636', pic: PIC.eli }], right: 1,
      why: 'The 5 tens carried must be added: 28 + 5 = 33. <b>336</b>. Add the carry after you multiply, not before: Eli did 9 × 7. Check: 50 × 7 = 350, close.', pay: 'Chaim added the carry!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Round 3,092 to 3,000. Times 6.', true]; var it = { kind: 'pick', say: 'About how much is 3,092 × 6?', show: B('3,092 × 6'), opts: ['1,800', '18,000', '180,000'], right: 1, n: '18,000', why: '3,092 is about 3,000. 3,000 × 6 = <b>18,000</b>.' }; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A 0 in the hundreds: 0 × 6 is 0, plus the carry.', true]; PV.ask(sc, I.col(3092, 6), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var ORD = [[144, 6, 'Grade 4', 'pencils'], [250, 8, 'The office', 'envelopes'], [1275, 4, 'The library', 'labels'], [2048, 5, 'Grade 7', 'sheets of paper'], [3496, 7, 'The yeshiva', 'stickers']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Supply orders', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.col(o[0], o[1]); it.say = 'Order ' + (oi + 1) + ': ' + o[1] + ' boxes. Multiply.'; it.show = '<div class="tstory">' + o[2] + ' orders ' + o[1] + ' boxes of ' + F(o[0]) + ' ' + o[3] + '.</div>'; it.pay = F(o[0] * o[1]) + ' ' + o[3] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: F(o[0]) + ' × ' + o[1] + ' = ' + F(o[0] * o[1]) + ' ' + o[3] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five orders for the supply room.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '305 × 4 = 1,200 ?'),
      opts: ['He added 305 + 4.', 'He forgot the carried 2.', 'Nothing. It is right.'], right: 1, n: 'forgot the carry',
      why: '5 × 4 = 20: write 0, carry 2. 0 × 4 + 2 = 2. 3 × 4 = 12. 305 × 4 = 1,220.', pay: 'Every column counts!' }, 'learn', function () {
      var it = I.col(305, 4); it.say = 'Fix it. Multiply 305 × 4.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'barq', rows: [['Zevi', ['n'], ''], ['Hillel', ['n', 'n', 'n', 'n', 'n'], 45]], op: '÷', a: 45, b: 5, n: 9, say: 'Hillel has 45. That is 5 times as many as Zevi. Find n.', short: '45 is 5 times n', why: '45 ÷ 5 = <b>9</b>.' },
      { kind: 'expr', t: PV.X('−', 50, PV.X('×', 4, 6, 1)), n: 26, say: 'Work it out. Tap the sign to do first.', short: '50 − (4 × 6)', why: 'First 4 × 6 = 24. Then 50 − 24 = <b>26</b>.' },
      { kind: 'pad', n: 11, say: 'What is 132 ÷ 12?', show: Q('132 ÷ 12 = ?'), why: '12 × 11 = 132: <b>11</b>.' },
      { kind: 'col', op: '−', a: 70000, b: 23456, n: 46544, max: 6, say: 'Subtract in columns.', why: '70,000 − 23,456 = <b>46,544</b>.' },
      I.col(num(3))   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Column by column, <em>carry</em> as you go!', pic: PIC.scene, alt: PIC.alt, title: 'Your supply orders', home: 'A box holds 125 crayons. How many in 4 boxes? Estimate first.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* G4-FIX 2026-12-22 (check S1): the supply room stays the scene; every first-try right answer lays one more pencil of the order on the counter, two rows */
    grows: { pieces: ['/pics/ws-cut-pencil.webp'], size: 5, n: 24, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map(function (i) { return [4 + (i % 6) * 5.4, 88 + Math.floor(i / 6) * 3.6, 0]; }) } },
    shufPicks: true, photos: [[PIC.scene, PIC.alt], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']], id: 'g4-mul5b', skill: 'I can multiply a number up to 4 digits by 1 digit.', builds: 'Multiplying by one digit in columns, and facts to 12', grower: { label: 'Pencils for the order', slots: 40 }, screens: S }); });
})();
