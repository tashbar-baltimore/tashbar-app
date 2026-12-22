/* v2/app/g5-math/mul6.js: Grade 5 Math, multiply multi-digit numbers the standard way (MATH.OPS.L06.01 on the map; 5.NBT.B.5).
   I can multiply a big number by a 2-digit number in two rows. Builds on g4-math mul5b (multiply by 1 digit) and mul5c (2 digits by 2 digits, two rows).
   Story: the boys set up the hall for a big siyum, row by row. New kind `mul2` (pv.js): row 1 is the number times the ones digit, row 2 times the tens
   (a 0 holds the ones place), then he adds the rows. Big moment: five halls of chairs. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-num0501-today.webp', alt: 'Boys set up folding chairs in equal rows in a simcha hall', crowd: '/pics/core-math-pv0502-today.webp', crowdAlt: 'Two boys look out from a balcony at a huge crowd filling a stadium for a siyum',
    chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  var two = function () { for (;;) { var b = R(12, 98); if (b % 10 && b % 10 !== 1) return b; } };   /* both digits used, a real row 1 */
  /* ON THE HALL FLOOR (L68-REST 2026-12-22, check S1): every multiplication is worked on the seating plan laid on the open floor of the
     hall in the scene (PV.workOn, it.on); a first-try right answer sets up one more chair by the wall. */
  var PLAN = [30, 30, 62, 98];
  /* THE ROWS SET OUT ON THE FLOOR (fresh review 2: the hall took no part): row 1 is the ones digit's rows of chairs, row 2 the tens digit's
     rows; each block of chairs is set out in the hall when he writes its row, and the total joins them. */
  var floor = function (a, b, grp) { return function (mi, mv) { var host = document.querySelector('#pvspots') || document.querySelector('#m6hall');
    if (!host) { var w = document.querySelector('#w'); if (!w || !w.parentNode) return; host = document.createElement('div'); host.id = 'm6hall';   /* the big moment has no scene: a hall of its own above the sheet */
      host.style.cssText = 'position:relative;width:min(100%,300px);aspect-ratio:16/9;margin:6px auto;border-radius:14px;overflow:hidden;background:url(' + PIC.scene + ') center/cover'; w.parentNode.insertBefore(host, w); }
    var old = host.querySelector('#m6f'); if (old) old.remove();
    var o = b % 10, t = b - o, on = !!host.querySelector('.pv-onwork'), bx = on ? [64, 6, 98, 80] : [4, 34, 96, 97], H = bx[3] - bx[1], ht = Math.min(.72, Math.max(.42, t / b)), d = document.createElement('div');
    var blk = function (k, n, top, hh) { var done = mv[k] != null, cur = mi === k;
      return '<div style="position:absolute;left:0;right:0;top:' + top + '%;height:' + hh + '%;border-radius:8px;box-sizing:border-box;border:2px ' + (done ? 'solid #7a4a1c' : 'dashed #fff') + ';' +
        'background:' + (done ? 'rgba(255,248,230,.92) url(' + CHAIR + ') 0 0/' + (on ? 18 : 16) + 'px repeat' : cur ? 'rgba(255,224,138,.55)' : 'rgba(0,0,0,.25)') + ';display:grid;place-items:center">' +
        '<span style="background:' + (done ? '#7a4a1c' : 'rgba(0,0,0,.55)') + ';color:#fff;border-radius:8px;padding:1px 6px;font-weight:900;font-size:' + (on ? 13 : 12) + 'px;line-height:1.3;text-align:center">' +
        n + ' ' + grp + (done ? ': ' + F(mv[k]) : cur ? ': ?' : '') + '</span></div>'; };
    d.id = 'm6f'; d.style.cssText = 'position:absolute;left:' + bx[0] + '%;top:' + bx[1] + '%;width:' + (bx[2] - bx[0]) + '%;height:' + H + '%;pointer-events:none';
    d.innerHTML = blk(1, t, 0, ht * 84) + blk(0, o, ht * 84 + 2, (1 - ht) * 84) +
      '<div style="position:absolute;left:0;right:0;top:88%;text-align:center"><span style="background:' + (mi >= 2 ? '#e0a040' : 'rgba(0,0,0,.45)') + ';color:#fff;border-radius:8px;padding:1px 6px;font-weight:900;font-size:13px">' +
      (mi >= 2 ? F(mv[0]) + ' + ' + F(mv[1]) + ' = ?' : b + ' ' + grp + ' in all') + '</span></div>';
    host.appendChild(d); }; };
  var CHAIR = '/pics/kabc-pic-chair-cut.webp';
  var m2 = function (a, b, say, grp) { return { kind: 'mul2', act: true, on: PLAN, a: a, b: b, n: a * b, onStep: floor(a, b, grp || 'rows'), say: say || 'Multiply ' + F(a) + ' × ' + b + '.', short: F(a) + ' × ' + b,
    why: F(a) + ' × ' + (b % 10) + ' = ' + F(a * (b % 10)) + '. ' + F(a) + ' × ' + (b - b % 10) + ' = ' + F(a * (b - b % 10)) + '. Add: <b>' + F(a * b) + '</b>.' }; };
  /* the rows drawn as far as step h (0 = the problem, 1 = row 1, 2 = row 2, 3 = the total) */
  var rows = function (a, b, h, lit) { var o = b % 10, t = b - o, L = function (txt, cls, sg) { return '<div class="mrow ' + (cls || '') + '"><span class="ms">' + (sg || '') + '</span><span class="mn">' + txt + '</span></div>'; };
    return '<div style="text-align:center"><div class="mul2t">' + L(F(a)) + L(String(b), 'mb', '×') + L(h > 0 ? F(a * o) : '', 'mp' + (lit === 1 ? ' cur' : '')) + L(h > 1 ? F(a * t) : '', 'mp' + (lit === 2 ? ' cur' : ''), '+') + L(h > 2 ? F(a * b) : '', 'mt' + (lit === 3 ? ' cur' : '')) + '</div></div>'; };
  var I = {
    /* Who's right? the 0 that holds the ones place in row 2 (practice changes as it climbs: fresh review 3) */
    zero: function () { var a = R(1002, 4999), b = two(), o = b % 10, t = b - o, r1 = a * o, r2 = a * t, bad = r1 + a * (t / 10), right = r1 + r2;
      return { kind: 'who', say: F(a) + ' × ' + b + '. Whose row 2 is right?', show: B(F(a) + ' × ' + b),
        opts: [{ name: 'Chaim', say: 'Row 2: ' + F(a * t / 10) + '. Total ' + F(bad) + '.', pic: PIC.chaim }, { name: 'Dovid', say: 'Row 2: ' + F(r2) + '. Total ' + F(right) + '.', pic: PIC.dovid }],
        right: 1, n: 'Dovid', short: F(a) + ' × ' + b + ' who',
        why: 'Row 2 is ' + F(a) + ' × ' + t + ' = ' + F(r2) + ', with a 0 in the ones place. Chaim wrote ' + F(a) + ' × ' + (t / 10) + '. ' + F(r1) + ' + ' + F(r2) + ' = <b>' + F(right) + '</b>.', pay: 'Dovid kept the 0!' }; },
    two2: function () { var a = R(13, 98), b = two(); return m2(a, b, b + ' rows. ' + a + ' chairs in each row. How many chairs?'); },
    three: function () { var a = R(102, 999), b = two(); return m2(a, b, b + ' sections of the big hall. ' + F(a) + ' chairs in each section. How many chairs?', 'sections'); },
    four: function () { var a = R(1002, 4999), b = two(); return m2(a, b, b + ' sections of the stadium. ' + F(a) + ' seats in each section. How many seats?', 'sections'); },
    /* row 2: what does a times the tens make? */
    row2: function (dg) { var a = dg === 2 ? R(13, 98) : dg === 4 ? R(1002, 4999) : R(102, 999), t = R(2, 9),   /* dg: digits, to match the level's name (fresh review 5) */
      v = a * t * 10, right = F(v);
      return G4.shuf({ kind: 'pick', say: 'Row 2 of ' + F(a) + ' × ' + t + R(1, 9) + '. It is ' + F(a) + ' × ' + t + '0. What does it make?', show: B(F(a) + ' × ' + t + '0'), opts: G4.tens3(v, F), right: 0, n: right, short: F(a) + ' × ' + t + '0',
        why: F(a) + ' × ' + t + ' = ' + F(a * t) + '. ' + F(a) + ' × ' + t + '0 is 10 times as much: write a 0 in the ones place. <b>' + right + '</b>.' }); },
    /* about how much? round the big number to its first place, the 2-digit one to tens */
    est: function (dg) { for (;;) { var big = dg === 4, a = big ? R(1100, 4900) : R(110, 980), b = two(), P = big ? 1000 : 100, ra = Math.round(a / P) * P, rb = Math.round(b / 10) * 10, e = ra * rb; if (!ra || !rb) continue;
      var right = 'About ' + F(e); return G4.shuf({ kind: 'pick', say: 'About how much is ' + F(a) + ' × ' + b + '?', show: B(F(a) + ' × ' + b), opts: G4.tens3(e, function (x) { return 'About ' + F(x); }), right: 0, n: right, short: 'about ' + F(a) + ' × ' + b,
        why: F(a) + ' is about ' + F(ra) + '. ' + b + ' is about ' + rb + '. ' + F(ra) + ' × ' + rb + ' = <b>' + F(e) + '</b>.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: 2 digits by 2 digits', n: 4, gen: function (k) { return [I.two2, function () { return I.row2(2); }, I.two2, I.two2][k](); } },
    { name: 'Level 2: 3 digits by 2 digits', n: 4, gen: function (k) { return [I.three, I.est, I.three, I.three][k](); } },
    { name: 'Level 3: 4 digits by 2 digits', n: 4, gen: function (k) { return [I.four, I.zero, I.four, function () { return I.est(4); }][k](); } }
  ];
  var checkSet = function () { return [I.three(), I.est(), I.two2(), I.row2(), I.four(), I.three()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The big siyum', run: function (sc) {
    PV.show(sc, STAGE.say('Set up the hall for the <em>siyum</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The hall needs 24 rows of chairs.</p><p>Each row has 36 chairs.</p><p>How many chairs in all?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The big siyum', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'About how many chairs?', show: B('24 × 36'), opts: ['About 80', 'About 800', 'About 8,000'], right: 1, n: 'about 800',
      why: '24 is about 20. 36 is about 40. 20 × 40 = 800. So <b>about 800</b>.', pay: 'About 800!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'mcol', a: 346, b: 4, n: 1384, say: 'Warm-up! Multiply 346 × 4.', short: '346 × 4', why: '6 × 4 = 24: write 4, carry 2. 4 × 4 + 2 = 18: write 8, carry 1. 3 × 4 + 1 = 13. <b>1,384</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6920, max: 7, say: 'Warm-up! What is 346 × 20?', show: Q('346 × 20 = ?'), why: '346 × 2 = 692. Times 10: <b>6,920</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two rows', run: function (sc) {
    G4.worked(sc, 'Multiply by 2 digits in <em>two rows</em>.', [rows(346, 24, 0), rows(346, 24, 1, 1), rows(346, 24, 2, 2), rows(346, 24, 3, 3)],
      ['346 × 24. 24 is 4 and 20.', 'Row 1: 346 × 4 = 1,384.', 'Row 2: 346 × 20 = 6,920.', 'Add the rows: 1,384 + 6,920 = 8,304.'], '346 × 24 = 8,304.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the 0 in row 2', run: function (sc) {
    G4.worked(sc, 'Row 2 starts with a <em>0</em>.', [rows(125, 32, 1, 1), rows(125, 32, 2, 2), rows(125, 32, 2, 2), rows(125, 32, 3, 3)],
      ['125 × 32. Row 1: 125 × 2 = 250.', 'Row 2 is 125 × 30, not 125 × 3.', 'So write a 0 first: 3,750.', '250 + 3,750 = 4,000.'], 'The 0 holds the ones place.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: is it the right size?', run: function (sc) {
    G4.worked(sc, 'Check with an <em>estimate</em>.', [rows(346, 24, 3), B('346 is about 300.'), B('300 × 20 = 6,000'), B('8,304: thousands, like 6,000.')],
      ['Our answer: 346 × 24 = 8,304.', 'Round: 346 is about 300.', '24 is about 20. 300 × 20 = 6,000.', '8,304 is in the thousands too. It fits.'], 'An estimate checks the size.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Row 1: 53 × 4 first.', false]; var it = m2(53, 24); it.pay = '1,272!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Is row 2 times 3 or times 30?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 125 × 32? Who\'s right?', show: B('125 × 32'),
      opts: [{ name: 'Dovid', say: '250 + 375 = 625', pic: PIC.dovid }, { name: 'Chaim', say: '250 + 3,750 = 3,900', pic: PIC.chaim }, { name: 'Eli', say: '250 + 3,750 = 4,000', pic: PIC.eli }], right: 2,
      why: 'Row 2 is 125 × 30 = 3,750. <b>4,000</b>. Dovid left out the 0. Chaim added wrong.', pay: 'Eli kept the 0!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Row 2: 218 × 30 = ?', true]; PV.ask(sc, m2(218, 35), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var e4 = I.est(); PV.nextHint = [e4.why.split('. ').slice(0, 2).join('. ') + '.', true]; PV.ask(sc, e4, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five halls: [the hall, rows, chairs in a row] */
  var ORD = [['The shul hall', 24, 36, 'rows'], ['The yeshiva gym', 18, 125, 'rows'], ['The big tent', 32, 215, 'rows'], ['The convention hall', 45, 128, 'rows'], ['The stadium', 26, 1250, 'sections']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Set up the halls', run: function bigRun(sc) {
    var o = ORD[oi], a = o[2], b = o[1]; window.__big = { ask: true }; STAGE.item();
    var it = m2(a, b, o[0] + ': ' + b + ' ' + o[3] + ' of ' + F(a) + ' seats.', o[3]); it.pay = F(a * b) + ' seats!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: F(a) + ' × ' + b + ' = ' + F(a * b) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five halls for the siyum. Count every seat.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '213 × 42 = 1,278 ?'),
      opts: ['He left out the 0 in row 2.', 'He added the rows wrong.', 'Nothing. It is right.'], right: 0, n: 'left out the 0',
      why: 'Row 1: 426. Row 2: 213 × 40 = 8,520, not 852. 426 + 8,520 = 8,946.', pay: 'Keep the 0!' }, 'learn', function () {
      PV.ask(sc, m2(213, 42, 'Fix it. Multiply 213 × 42.'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 4000000, max: 10, say: 'What is 4 × 10<sup>6</sup>?', show: Q('4 × 10<sup>6</sup> = ?'), why: '10<sup>6</sup> is 1,000,000. <b>4,000,000</b>.' },
      { kind: 'ldiv', a: 2835, b: 7, n: 405, r: 0, say: 'Divide 2,835 ÷ 7. Start on the left.', short: '2,835 ÷ 7', why: '28 ÷ 7 = 4. 3 ÷ 7: none, write 0. 35 ÷ 7 = 5. <b>405</b>.' },
      { kind: 'col', op: '+', a: 48765, b: 27358, n: 76123, say: 'Add in columns.', short: '48,765 + 27,358', why: '48,765 + 27,358 = <b>76,123</b>.' },
      { kind: 'qr', a: 47, b: 6, q: 7, r: 5, n: '7 R 5', say: 'Divide 47 ÷ 6. What is left?', short: '47 ÷ 6', why: '6 × 7 = 42. 5 left: <b>7 R 5</b>.' },
      I.three()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Two rows, then <em>add</em>!', pic: PIC.crowd, alt: PIC.crowdAlt, title: 'Your halls', home: 'A box holds 144 seforim. How many in 25 boxes?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/kabc-pic-chair-cut.webp'], size: 4.4, n: 12, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return [68 + (i % 6) * 5, 84 + Math.floor(i / 6) * 9, 0]; }) } },   /* one more chair set up on the floor, bottom right */
    shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.crowd, PIC.crowdAlt]], id: 'g5-mul6', skill: 'I can multiply a big number by a 2-digit number in two rows.', builds: 'Multiplying 2 digits by 2 digits in two rows', grower: { label: 'Seats set up', slots: 40 }, screens: S }); });
})();
