/* v2/app/g4-math/fact12.js: Grade 4 Math, times and divide facts to 12 (MATH.OPS.L05.12; her Book 7 order, sources/math-workbooks.md).
   I can use times and divide facts up to 12. Builds on g3-math times4 (every fact to 10 x 10) and mul3 (multiply part by part).
   Story: the bakery packs rolls by the dozen. 11 and 12 split into 10 and a small part (kind `area`); divide by thinking of the times fact.
   Big moment: five bakery orders. Part two: The Sky Bridges, levels M11, M12, MZ, DZ. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, B = G4.big, F = PV.fmt;
  var PIC = { scene: '/pics/bakery-bread-shelves.webp', alt: 'Wooden bakery shelves full of fresh loaves and rolls', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  var big = function () { return R(11, 12); };
  var splitWhy = function (a, b) { return a + ' × ' + b + ' = 10 × ' + b + ' + ' + (a - 10) + ' × ' + b + ' = ' + 10 * b + ' + ' + (a - 10) * b + ' = <b>' + a * b + '</b>.'; };
  var I = {
    times: function (a, b) { a = a || big(); b = b || R(3, 12); return { kind: 'pad', n: a * b, say: 'What is ' + a + ' × ' + b + '?', show: Q(a + ' × ' + b + ' = ?'), short: a + ' × ' + b, why: splitWhy(a, b) }; },
    area: function (a, b) { a = a || big(); b = b || R(3, 9); return { kind: 'area', a: a, b: b, n: a * b, say: 'Multiply part by part.', show: B(b + ' × ' + a), short: b + ' × ' + a, why: splitWhy(a, b) }; },
    split: function () { var a = big(), b = R(3, 9), s = a - 10;
      return G4.shuf({ kind: 'pick', say: 'Which helps with ' + a + ' × ' + b + '?', show: B(a + ' × ' + b), opts: ['10 × ' + b + ' + ' + s + ' × ' + b, '10 × ' + s + ' + ' + s + ' × ' + b, '10 × ' + b + ' + ' + s], right: 0, n: '10 × ' + b + ' + ' + s + ' × ' + b, short: 'split ' + a + ' × ' + b,
        why: a + ' is 10 and ' + s + '. Both parts are multiplied by ' + b + ': <b>10 × ' + b + ' + ' + s + ' × ' + b + '</b>.' }); },
    div: function () { var a = big(), b = R(3, 12); return { kind: 'pad', n: b, say: 'What is ' + a * b + ' ÷ ' + a + '?', show: Q(a * b + ' ÷ ' + a + ' = ?'), short: a * b + ' ÷ ' + a,
      why: 'Think: ' + a + ' × ? = ' + a * b + '. ' + a + ' × ' + b + ' = ' + a * b + ', so the answer is <b>' + b + '</b>.' }; },
    miss: function () { var a = big(), b = R(3, 12); return { kind: 'pad', n: b, say: 'What number is missing?', show: Q(a + ' × ? = ' + a * b), short: a + ' × ? = ' + a * b,
      why: a * b + ' ÷ ' + a + ' = ' + b + '. Check: ' + a + ' × ' + b + ' = ' + a * b + '. The missing number is <b>' + b + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: times 11', n: 4, gen: function (k) { return [function () { return I.area(11); }, function () { return I.times(11); }, I.split, function () { return I.times(11); }][k](); } },
    { name: 'Level 2: times 12', n: 4, gen: function (k) { return [function () { return I.area(12); }, function () { return I.times(12); }, I.split, function () { return I.times(12); }][k](); } },
    { name: 'Level 3: divide', n: 4, gen: function (k) { return [I.div, I.miss, function () { return I.times(); }, I.div][k](); } }
  ];
  var checkSet = function () { return [I.times(11), I.area(12), I.div(), I.split(), I.miss(), I.times(12)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Rolls for Shabbos, packed by the <em>dozen</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A dozen is 12 rolls.</p><p>7 bags of a dozen.</p><p>How many rolls?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The bakery', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which way finds 12 × 7?', show: B('12 × 7'), opts: ['10 × 7, plus 2 × 7', '10 × 2, plus 2 × 7', '10 × 7, plus 2'], right: 0, n: '10 × 7 + 2 × 7',
      why: '12 is 10 and 2. 10 × 7 = 70. 2 × 7 = 14. <b>70 + 14 = 84</b>.', pay: '84 rolls!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 90, say: 'Warm-up! What is 10 × 9?', show: Q('10 × 9 = ?'), why: '10 × 9 = <b>90</b>. Put a 0 after the 9.', pay: '90!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 128, say: 'Warm-up! What is 4 × 32?', show: Q('4 × 32 = ?'), why: '4 × 30 = 120. 4 × 2 = 8. <b>120 + 8 = 128</b>.', pay: '128!' }, 'learn', PV.go);
  } });
  var model = function (b, parts, prods) { return '<div class="areaw"><div class="arow"><span class="aside">' + b + '</span>' + parts.map(function (x, k) { return '<div class="abox" style="flex:' + (k ? 1 : 3) + '"><small>' + x + '</small><b>' + prods[k] + '</b></div>'; }).join('') + '</div></div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: times 11', run: function (sc) {
    G4.worked(sc, '11 is <em>10 and 1</em>.', model(6, [10, 1], [60, 6]),
      ['6 × 10 = 60.', '6 × 1 = 6.', 'Add: 60 + 6 = 66.', 'Up to 9, the digit comes twice: 11 × 6 = 66.'], '11 × 6 = 66.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: times 12', run: function (sc) {
    G4.worked(sc, '12 is <em>10 and 2</em>.', model(8, [10, 2], [80, 16]),
      ['8 × 10 = 80.', '8 × 2 = 16. That is double 8.', 'Add: 80 + 16 = 96.', 'So 12 × 8 = 96.'], '12 × 8 = 96.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: divide', run: function (sc) {
    G4.worked(sc, 'To divide, think of the <em>times fact</em>.', B('96 ÷ 12 = ?'),
      ['Ask: 12 times what is 96?', 'We just found 12 × 8 = 96.', 'So 96 ÷ 12 = 8.', 'Check: 8 bags of 12 make 96.'], '96 ÷ 12 = 8.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['First box: 7 × 10. Then 7 × 2. Then add.', false]; var it = I.area(12, 7); it.pay = '84!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Was the 2 multiplied too?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 12 × 6? Who\'s right?', show: B('12 × 6'),
      opts: [{ name: 'Dovid', say: '10 × 6 = 60, plus 2: 62', pic: PIC.dovid }, { name: 'Chaim', say: '60 + 2 × 6 = 72', pic: PIC.chaim }], right: 1,
      why: 'The 2 gets multiplied too: 60 + 12 = <b>72</b>.', pay: 'Chaim multiplied both parts!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['11 times what is 99?', true];
    PV.ask(sc, { kind: 'pad', n: 9, say: 'What is 99 ÷ 11?', show: Q('99 ÷ 11 = ?'), why: '11 × 9 = 99, so the answer is <b>9</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['10 × 11, then 1 × 11.', true]; PV.ask(sc, I.times(11, 11), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var ORD = [[12, 8, 'Shul kiddush'], [12, 9, 'Sheva brachos'], [11, 7, 'Yeshiva lunch'], [11, 12, 'Siyum'], [12, 12, 'Bar mitzvah']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Bakery orders', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.area(o[0], o[1]); it.say = o[2] + ': ' + o[1] + ' bags of ' + o[0] + '.'; it.pay = o[0] * o[1] + ' rolls!';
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
  G4.done(S, { say: 'Split 11 and 12: <em>10 and a bit</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your bakery orders', home: 'a carton holds 12 eggs. How many in 4 cartons?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g4-fact12', skill: 'I can use times and divide facts up to 12.', builds: 'Every times fact to 10 × 10, and multiplying part by part', grower: { label: 'Rolls packed', slots: 40 }, screens: S }); });
})();
