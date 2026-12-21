/* v2/app/g4-math/dec5.js: Level 4 Math, decimals to thousandths: read, write, compare and order
   (program.json Level 4 "Decimals: tenths, hundredths, thousandths", MATH.FRAC.L05.04 and on to thousandths; 4.NF.C.6-7, 5.NBT.A.3).
   I can read, write and compare decimals to thousandths.
   Builds on g3-math/dec3 (tenths and hundredths, money with a point).
   Story: baking day; the kitchen scale shows kilograms with three places after the point (1 gram is 0.001 kg).
   Model: a place chart (ones . tenths hundredths thousandths); each place is ten times smaller than the one before.
   Kinds: pad with the point key (write the chart; write thousandths), pick (what a digit is worth; which is the same),
   sign (compare, with the "longer is bigger" trap and the "0.5 = 0.50" case), rank (order three), who.
   Two-right test: every number is made from whole thousandths (int / 1000), so the sign and the order come from exact numbers;
   the 'worth' choices name three different places of one digit; the 'same' choices differ in value.
   Mistake met head-on: 0.38 > 0.4 because 38 > 4 (longer is not bigger). Big moment: five scale readings. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/kitchen-scale-with-bowl.webp', alt: 'A digital kitchen scale with a steel bowl on top',
    end: '/pics/challah-on-shabbos-tray.webp', ealt: 'A big braided challah with sesame seeds on a silver challah tray, on a dining table',
    eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var mix = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var PL = ['tenths', 'hundredths', 'thousandths'];
  var pl = function (dg, p) { return +dg === 1 ? PL[p].slice(0, -1) : PL[p]; };   /* 1 tenth, 2 tenths */
  /* a number as thousandths (an integer): t = 2473 is 2.473; txt(t, places) writes it with that many places after the point */
  var txt = function (t, p) { p = p == null ? 3 : p; var s = String(t % 1000 + 1000).slice(1, 1 + p); return Math.floor(t / 1000) + (p ? '.' + s : ''); };
  var short = function (t) { return t % 10 ? txt(t, 3) : t % 100 ? txt(t, 2) : txt(t, 1); };   /* no zeros at the end */
  var val = function (t) { return t / 1000; };
  /* the place chart: ones . tenths hundredths thousandths; hi = the place (0-3) to light up */
  var chart = function (t, hi) { var d = [Math.floor(t / 1000), Math.floor(t / 100) % 10, Math.floor(t / 10) % 10, t % 10], H = ['ones', 'tenths', 'hundredths', 'thousandths'];
    var th = function (i) { return '<th style="padding:2px 2px;width:' + (i ? 76 : 44) + 'px;font-size:.68em;font-weight:600;color:#5a3a1a">' + H[i] + '</th>'; },
      td = function (i) { return '<td style="padding:2px 8px;font-size:1.5em;font-weight:800;border:2px solid #3a2510;background:' + (i === hi ? '#ffe08a' : '#fffdf5') + '">' + d[i] + '</td>'; };
    return '<div style="text-align:center"><table style="margin:0 auto;border-collapse:collapse;text-align:center"><tr>' + th(0) + '<th></th>' + th(1) + th(2) + th(3) + '</tr><tr>' +
      td(0) + '<td style="font-size:1.6em;font-weight:900;padding:0 2px">.</td>' + td(1) + td(2) + td(3) + '</tr></table></div>'; };
  /* three different digits after the point, none 0, and a different ones digit 0-3 */
  var num = function () { var d = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), o = PV.pick([0, 1, 2, 3].filter(function (x) { return d.indexOf(x) < 0; })); return o * 1000 + d[0] * 100 + d[1] * 10 + d[2]; };   /* four different digits: 'the 3' is one place (chkl4b) */
  var I = {
    /* write the number on the chart */
    write: function (t) { t = t || num(); var o = Math.floor(t / 1000);
      return { kind: 'pad', n: val(t), max: 4, dec: true, say: 'Write the number on the chart.', show: chart(t), short: 'chart ' + txt(t),
        why: o + ' ones, the point, then tenths, hundredths, thousandths: <b>' + txt(t) + '</b>.' }; },
    /* what is the digit worth: the same digit named in three places */
    worth: function () { var t = num(), p = R(0, 2), dg = [Math.floor(t / 100) % 10, Math.floor(t / 10) % 10, t % 10][p];
      return { kind: 'pick', say: 'What is the <em>' + dg + '</em> worth?', show: chart(t, p + 1), opts: [dg + ' ' + pl(dg, p), dg + ' ' + pl(dg, (p + 1) % 3), dg + ' ' + pl(dg, (p + 2) % 3)], right: 0, n: dg + ' ' + pl(dg, p), short: dg + ' in ' + txt(t),
        why: 'The ' + dg + ' is ' + ['1', '2', '3'][p] + ' place' + (p ? 's' : '') + ' after the point: <b>' + dg + ' ' + pl(dg, p) + '</b>.' }; },
    /* write thousandths: 7, 45 or 425 thousandths (never a whole hundredth) */
    thou: function () { var w = R(0, 2), k = w === 0 ? R(1, 9) : w === 1 ? R(11, 99) : R(101, 999); while (k % 10 === 0) k++;
      return { kind: 'pad', n: k / 1000, max: 4, dec: true, say: 'Write it as a decimal.', show: B(k + ' thousandths = ' + Q), short: k + ' thousandths',
        why: 'Thousandths: three places after the point. <b>' + txt(k) + '</b>.' + (k < 100 ? ' Fill the empty places with 0.' : '') }; },
    /* which is the same: zeros at the end do not change it; zeros after the point do */
    same: function () { var two = R(0, 1), a = R(1, 9), b = R(1, 9), s = two ? '0.' + a + b : '0.' + a;
      var o = two ? ['0.' + a + b + '0', '0.0' + a + b, '0.' + a + '0' + b] : ['0.' + a + '0', '0.0' + a, '0.00' + a];
      return { kind: 'pick', say: 'Which is the same as <em>' + s + '</em>?', show: B(s), opts: o, right: 0, n: o[0], short: 'same as ' + s,
        why: 'A 0 at the end changes nothing: <b>' + o[0] + '</b>. A 0 right after the point moves every digit.' }; },
    /* compare: the longer number is smaller, or the two are equal, or they differ far to the right */
    cmp: function (kind) { kind = kind || PV.pick(['long', 'long', 'long3', 'zero', 'plain']); var a, b, pa, pb;
      if (kind === 'long') { var x = R(2, 9), y = R(1, x - 1), z = R(1, 9); a = x * 100; b = y * 100 + z * 10; pa = 1; pb = 2; }
      else if (kind === 'long3') { var x2 = R(1, 9), y2 = R(1, 9), z2 = R(1, 9); a = x2 * 100 + y2 * 10; b = x2 * 100 + (y2 - 1) * 10 + z2; pa = 2; pb = 3; }
      else if (kind === 'zero') { var x3 = R(1, 9); a = x3 * 100; b = a; pa = 1; pb = 2; }
      else { var x4 = R(1, 9), y4 = R(0, 9), z4 = R(1, 8); a = x4 * 100 + y4 * 10 + z4; b = a + R(1, 9 - z4); pa = 3; pb = 3; }
      if (R(0, 1)) { var s = a; a = b; b = s; s = pa; pa = pb; pb = s; }
      var la = txt(a, pa), lb = txt(b, pb), g = a > b ? '>' : a < b ? '<' : '=';
      return { kind: 'sign', a: val(a), b: val(b), la: la, lb: lb, n: g, say: 'Compare. Tap <, = or >.', short: la + ' ? ' + lb,
        why: 'Line up the points: ' + txt(a) + ' and ' + txt(b) + '. ' + (g === '=' ? 'Every place is the same. <b>' + la + ' = ' + lb + '</b>.' : 'So <b>' + la + ' ' + (g === '>' ? '&gt;' : '&lt;') + ' ' + lb + '</b>.') }; },
    /* order three: 0.x, 0.(x-1)y and 0.x0z (the longest is not always the biggest) */
    rank: function () { var x = R(3, 8), y = R(1, 9), z = R(1, 9), ts = mix([x * 100, (x - 1) * 100 + y * 10, x * 100 + z]);
      return { kind: 'rank', nums: ts.map(val), say: 'Tap from <em>least</em> to <em>greatest</em>.', short: 'order ' + ts.map(short).join(', '),
        why: 'Line up the points: ' + ts.slice().sort(function (p, q) { return p - q; }).map(function (t) { return txt(t); }).join(' &lt; ') + '.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: read the chart', n: 6, gen: function (k) { return [I.write, I.worth, I.thou, I.write, I.worth, I.same][k](); } },
    { name: 'Level 2: thousandths', n: 6, gen: function (k) { return [I.thou, I.same, I.worth, I.write, I.thou, function () { return I.cmp(); }][k](); } },
    { name: 'Level 3: compare and order', n: 6, gen: function (k) { return [function () { return I.cmp(); }, I.rank, function () { return I.cmp('long'); }, I.same, I.rank, function () { return I.cmp(); }][k](); } }
  ];
  var checkSet = function () { return [I.write(), I.worth(), I.thou(), I.same(), I.cmp('long'), I.rank()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Baking day', run: function (sc) {
    PV.show(sc, STAGE.say('Bubby\'s scale shows <em>kilograms</em>.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>The sugar: 0.4 kg.</p><p>The nuts: 0.38 kg.</p><p>Which bowl is heavier?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Baking day', run: function (sc) {
    PV.ask(sc, { kind: 'sign', a: 0.4, b: 0.38, la: '0.4', lb: '0.38', n: '>', say: 'Sugar or nuts? Tap <, = or >.', short: '0.4 ? 0.38',
      why: '0.4 is 0.40. 40 hundredths is more than 38. <b>0.4 &gt; 0.38</b>.', pay: 'The sugar!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.7, max: 2, dec: true, say: 'Warm-up! Write 7 tenths.', show: B('7 tenths = ' + Q), short: '7 tenths', why: 'Tenths: one place after the point. <b>0.7</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.45, max: 3, dec: true, say: 'Warm-up! Write 45 hundredths.', show: B('45 hundredths = ' + Q), short: '45 hundredths', why: 'Hundredths: two places after the point. <b>0.45</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a new place', run: function (sc) {
    G4.worked(sc, 'Each place is <em>ten times smaller</em>.', [chart(100, 1), chart(10, 2), chart(1, 3)],
      ['Split 1 in 10: a tenth, 0.1.', 'Split a tenth in 10: 0.01.', 'Split a hundredth in 10: 0.001.'], 'Three places after the point: <b>thousandths</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: read it', run: function (sc) {
    G4.worked(sc, 'Read <em>2.473</em>.', [chart(2473, 0), chart(2473, 2), chart(2473, 3)],
      ['2 ones. Then the point.', '4 tenths, 7 hundredths.', 'The last place: 3 thousandths.'], 'Say it: <b>2 and 473 thousandths</b>.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: compare', run: function (sc) {
    G4.worked(sc, 'Compare <em>0.6</em> and <em>0.57</em>.', [B('0.6 &nbsp; 0.57'), B('0.60 &nbsp; 0.57'), chart(600, 1) + chart(570, 1)],
      ['0.57 is longer. Is it bigger?', 'Give 0.6 a zero: 0.60.', 'Tenths first: 6 is more than 5.'], 'So <b>0.6 &gt; 0.57</b>. Longer is not bigger!');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Read each box after the point.', true]; PV.ask(sc, I.write(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Give 0.5 a zero first.', true];
    PV.ask(sc, { kind: 'who', say: 'Which is more: 0.5 or 0.45?', show: B('0.5 &nbsp; 0.45'),
      opts: [{ name: 'Avi', say: '0.45. 45 is more than 5.', pic: PIC.avi }, { name: 'Eli', say: '0.5. 5 tenths beats 4 tenths.', pic: PIC.eli }, { name: 'Naftali', say: 'The same. Both have a 5.', pic: PIC.naftali }], right: 1,
      why: '0.5 = 0.50, and 50 hundredths is more than 45. Avi went by the length. Naftali looked at one digit.', pay: 'Eli lined up the points!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Give the shorter one zeros.', true]; PV.ask(sc, I.cmp('long'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count places after the point.', true]; PV.ask(sc, I.worth(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five scale readings */
  var ORD = [
    ['Flour', function () { var it = I.write(); it.say = 'The flour. Write the chart number.'; return it; }],
    ['Yeast', function () { var it = I.thou(); it.say = 'The yeast. Write it as a decimal.'; return it; }],
    ['Two bowls', function () { var it = I.cmp('long'); it.say = 'Two bowls. Tap <, = or >.'; return it; }],
    ['Butter', function () { var it = I.worth(); return it; }],
    ['The shelf', function () { var it = I.rank(); it.say = 'Line up the bags: least to greatest.'; return it; }]
  ], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Scale readings', run: function bigRun(sc) {
    var o = ORD[oi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five readings. Get each one right.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': done!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: String(it.short) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 0.29 is more. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '0.29 &gt; 0.3, because 29 &gt; 3 ?'),
      opts: ['He compared 29 and 3. Line up the points first.', '0.29 has more digits, so it must be bigger.', 'He forgot the ones place.'], right: 0, n: 'compared 29 and 3',
      why: '0.3 is 0.30. Tenths first: 3 tenths is more than 2 tenths.', pay: 'Line up the points!' }, 'learn', function () {
      PV.ask(sc, { kind: 'sign', a: 0.29, b: 0.3, la: '0.29', lb: '0.3', n: '<', say: 'Fix it. Tap <, = or >.', short: '0.29 ? 0.3', why: '0.29 and 0.30: 29 hundredths is less. <b>0.29 &lt; 0.3</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pick', say: 'An angle is 150°. What kind is it?', opts: ['Acute', 'Straight', 'Obtuse'], right: 2, n: 'obtuse', short: '150°', why: 'More than 90°, less than 180°: <b>obtuse</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'Find the missing top.', show: B('3/4 = ?/12'), short: '3/4 = ?/12', why: '4 × 3 = 12, so 3 × 3 = <b>9</b>.' },
      I.thou(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 11, max: 2, say: 'Write it as an improper fraction.', show: B('2 and 3/4 = ?/4'), short: '2 3/4 in fourths', why: '2 wholes are 8 fourths. 8 + 3 = <b>11</b>.' },
      I.cmp('long')
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Line up the points. <em>Tenths first</em>.', pic: PIC.end, alt: PIC.ealt, title: 'Your scale readings', home: 'Find a weight on a food box. Read it aloud.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-dec5', skill: 'I can read, write and compare decimals to thousandths.', builds: 'Tenths and hundredths (Level 3)', grower: { label: 'Scoops', slots: 40 }, screens: S }); });
})();
