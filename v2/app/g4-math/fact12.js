/* v2/app/g4-math/fact12.js: Grade 4 Math, times and divide facts to 12 (MATH.OPS.L05.12; her Book 7 order, sources/math-workbooks.md).
   I can say the 11 and 12 times facts by heart, and divide with them. Builds on g3-math times4 (every fact to 10 x 10).
   RULES 18 (traditional math, 2026-12-17): the facts are memorized. '11 is 10 and 1' is shown once (teach 1) as the reason, never checked.
   Story: the bakery packs rolls by the dozen. Big moment: five bakery orders. Part two: The Sky Bridges, levels M11, M12, MZ, DZ. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big, F = PV.fmt;
  var PIC = { scene: '/pics/bakery-bread-shelves.webp', alt: 'Wooden bakery shelves full of fresh loaves and rolls', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  var big = function () { return R(11, 12); };
  /* the times table of a, 1 to 12, in two columns; lit = the row to light */
  var table = function (a, lit) { var h = '<div style="display:grid;grid-template-columns:repeat(2,auto);gap:4px 28px;justify-content:center;font-size:22px;font-weight:800;font-variant-numeric:tabular-nums">';
    for (var i = 0; i < 6; i++) [i + 1, i + 7].forEach(function (k) { h += '<div style="padding:2px 10px;border-radius:8px' + (k === lit ? ';background:#fff1cc' : '') + '">' + a + ' × ' + k + ' = ' + a * k + '</div>'; });
    return h + '</div>'; };
  var I = {
    times: function (a, b) { a = a || big(); b = b || R(3, 12); return { kind: 'pad', n: a * b, say: 'What is ' + a + ' × ' + b + '?', show: Q(a + ' × ' + b + ' = ?'), short: a + ' × ' + b,
      why: '<b>' + a + ' × ' + b + ' = ' + a * b + '</b>. ' + a + ' × ' + (b - 1) + ' = ' + a * (b - 1) + ', one more ' + a + '.' }; },
    /* the next number in the table: counting by 11 or 12 */
    next: function (a) { a = a || big(); var k = R(3, 9), seq = [k - 2, k - 1, k].map(function (x) { return F(a * x); }).join(', ');
      return { kind: 'pad', n: a * (k + 1), max: 3, say: 'Count by ' + a + '. What comes next?', show: Q(seq + ', ?'), short: 'after ' + a * k + ' by ' + a,
        why: a * k + ' + ' + a + ' = <b>' + a * (k + 1) + '</b>. That is ' + a + ' × ' + (k + 1) + '.' }; },
    div: function () { var a = big(), b = R(3, 12); return { kind: 'pad', n: b, say: 'What is ' + a * b + ' ÷ ' + a + '?', show: Q(a * b + ' ÷ ' + a + ' = ?'), short: a * b + ' ÷ ' + a,
      why: 'Think: ' + a + ' × ? = ' + a * b + '. ' + a + ' × ' + b + ' = ' + a * b + ', so the answer is <b>' + b + '</b>.' }; },
    miss: function () { var a = big(), b = R(3, 12); return { kind: 'pad', n: b, say: 'What number is missing?', show: Q(a + ' × ? = ' + a * b), short: a + ' × ? = ' + a * b,
      why: a * b + ' ÷ ' + a + ' = ' + b + '. Check: ' + a + ' × ' + b + ' = ' + a * b + '. The missing number is <b>' + b + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: times 11', n: 4, gen: function (k) { return [function () { return I.times(11); }, function () { return I.next(11); }, function () { return I.times(11); }, function () { return I.times(11, R(10, 12)); }][k](); } },
    { name: 'Level 2: times 12', n: 4, gen: function (k) { return [function () { return I.times(12); }, function () { return I.next(12); }, function () { return I.times(12); }, function () { return I.times(12, R(10, 12)); }][k](); } },
    { name: 'Level 3: divide', n: 4, gen: function (k) { return [I.div, I.miss, function () { return I.times(); }, I.div][k](); } }
  ];
  var checkSet = function () { return [I.times(11), I.times(12), I.div(), I.next(), I.miss(), I.times(12)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Rolls for Shabbos, packed by the <em>dozen</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A dozen is 12 rolls.</p><p>7 bags of a dozen.</p><p>How many rolls?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bakery', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '7 bags of 12 rolls. Which fact?', show: B('7 bags of 12'), opts: ['12 × 7', '12 + 7', '12 − 7'], right: 0, n: '12 × 7',
      why: '7 bags of the same size: times. <b>12 × 7</b> = 84 rolls.', pay: '84 rolls!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 90, say: 'Warm-up! What is 10 × 9?', show: Q('10 × 9 = ?'), why: '10 × 9 = <b>90</b>. Put a 0 after the 9.', pay: '90!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 128, say: 'Warm-up! What is 4 × 32?', show: Q('4 × 32 = ?'), why: '2 × 4 = 8. 3 × 4 = 12. <b>128</b>.', pay: '128!' }, 'learn', PV.go);
  } });
  var model = function (b, parts, prods) { return '<div class="areaw"><div class="arow"><span class="aside">' + b + '</span>' + parts.map(function (x, k) { return '<div class="abox" style="flex:' + (k ? 1 : 3) + '"><small>' + x + '</small><b>' + prods[k] + '</b></div>'; }).join('') + '</div></div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the 11 table', run: function (sc) {
    G4.worked(sc, 'The <em>11 table</em>.', [model(6, [10, 1], [60, 6]), table(11, 6), table(11, 11), table(11)],
      ['Why? 11 is 10 and 1. 60 + 6 = 66.', 'Up to 9, the digit comes twice.', '11 × 10 = 110. 11 × 11 = 121.', 'Say the table until you know it.'], '11 × 6 = 66.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the 12 table', run: function (sc) {
    G4.worked(sc, 'The <em>12 table</em>.', [table(12, 4), table(12, 8), table(12, 12), table(12)],
      ['Count by 12: 12, 24, 36, 48.', 'Then 60, 72, 84, 96.', 'Then 108, 120, 132, 144.', 'Say it until you know it by heart.'], '12 × 8 = 96.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: divide', run: function (sc) {
    G4.worked(sc, 'To divide, think of the <em>times fact</em>.', B('96 ÷ 12 = ?'),
      ['Ask: 12 times what is 96?', 'You know 12 × 8 = 96.', 'So 96 ÷ 12 = 8.', 'Check: 8 bags of 12 make 96.'], '96 ÷ 12 = 8.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say the 12 table up to 7.', false]; var it = I.times(12, 7); it.pay = '84!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count six 12s.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 12 × 6? Who\'s right?', show: B('12 × 6'),
      opts: [{ name: 'Dovid', say: '10 × 6 is 60. Plus 2 is 62.', pic: PIC.dovid }, { name: 'Eli', say: '6 × 1 = 6 and 6 × 2 = 12. So 612.', pic: PIC.eli }, { name: 'Chaim', say: '12, 24, 36, 48, 60, 72. So 72.', pic: PIC.chaim }], right: 2,
      why: 'Six 12s: <b>72</b>. Dovid added 2, not 2 × 6. Eli wrote 6 and 12 side by side.', pay: 'Chaim knows his 12s!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['11 times what is 99?', true];
    PV.ask(sc, { kind: 'pad', n: 9, say: 'What is 99 ÷ 11?', show: Q('99 ÷ 11 = ?'), why: '11 × 9 = 99, so the answer is <b>9</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['11 × 10 = 110. One more 11.', true]; PV.ask(sc, I.times(11, 11), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var ORD = [[12, 8, 'Shul kiddush'], [12, 9, 'Sheva brachos'], [11, 7, 'Yeshiva lunch'], [11, 12, 'Siyum'], [12, 12, 'Bar mitzvah']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Bakery orders', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.times(o[0], o[1]); it.say = o[2] + ': ' + o[1] + ' bags of ' + o[0] + '.'; it.pay = o[0] * o[1] + ' rolls!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: o[1] + ' × ' + o[0] + ' = ' + o[0] * o[1] + ' rolls' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five roll orders for the bakery.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '11 × 12 = 121 ?'),
      opts: ['He did 11 × 11.', 'He did 11 + 12.', 'Nothing. It is right.'], right: 0, n: 'one 11 short',
      why: '11 × 11 = 121. 11 × 12 is one more 11: 121 + 11 = 132.', pay: 'One more 11!' }, 'learn', function () {
      var it = I.times(11, 12); it.say = 'Fix it. What is 11 × 12?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'col', op: '+', a: 34567, b: 28145, n: 62712, max: 6, say: 'Add in columns.', why: '34,567 + 28,145 = <b>62,712</b>.' },
      { kind: 'pad', n: 70000, max: 6, say: 'Round 68,412 to the nearest ten thousand.', show: B('68,412'), why: '68,412 is past 65,000, halfway: <b>70,000</b>.' },
      { kind: 'pad', n: 7, say: 'What is 56 ÷ 8?', show: Q('56 ÷ 8 = ?'), why: '8 × 7 = 56: <b>7</b>.' },
      { kind: 'pad', n: 2400, say: 'What is 6 × 400?', show: Q('6 × 400 = ?'), why: '6 × 4 = 24. 24 hundreds = <b>2,400</b>.' },
      I.times(12)   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Know 11 and 12 <em>by heart</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your bakery orders', home: 'A carton holds 12 eggs. How many in 4 cartons?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-fact12', skill: 'I can say the 11 and 12 times facts by heart, and divide with them.', builds: 'Every times fact to 10 × 10', grower: { label: 'Rolls packed', slots: 40 }, screens: S }); });
})();
