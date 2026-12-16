/* v2/app/g3-math/mul3.js: Grade 3 Math, multiply 2- and 3-digit numbers by 1 digit (MATH.OPS.L04.15; Harcourt Grade 3 order, sources/math-workbooks.md).
   I can multiply a big number by one digit, part by part. Builds on g3-math times5 (times tens: small fact, then the tens) and times4 (every fact to 10 x 10).
   Story: stocking chumashim in the shul library. The area model (Singapore): split the number into its places, multiply each part, add the parts (kind `area`).
   Big moment: five library orders. Template: docs/v2-g2-math/LESSON-TEMPLATE.md; shared pieces: ../g4-math/g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf', chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var two = function () { return R(1, 9) * 10 + R(1, 9); }, three = function () { return R(1, 4) * 100 + R(0, 9) * 10 + R(1, 9); };
  var I = {
    area: function (a, b) { a = a || two(); b = b || R(3, 9); return { kind: 'area', a: a, b: b, n: a * b, say: 'Multiply part by part.', show: B(b + ' × ' + a), short: b + ' × ' + a,
      why: (function () { var ps = String(a).split('').map(function (d, i, s) { return +d * Math.pow(10, s.length - 1 - i); }).filter(function (x) { return x; }); return ps.map(function (x) { return b + ' × ' + x + ' = ' + F(b * x) + '.'; }).join(' ') + ' Add: ' + ps.map(function (x) { return F(b * x); }).join(' + ') + ' = <b>' + F(a * b) + '</b>.'; })() }; },
    area3: function () { return I.area(three(), R(2, 6)); },
    part: function () { var b = R(2, 9), t = R(2, 9) * PV.pick([10, 100]); return { kind: 'pad', n: b * t, say: 'What is ' + b + ' × ' + t + '?', show: B(b + ' × ' + t + ' = <span style="color:#e0452b">?</span>'), short: b + ' × ' + t,
      why: b + ' × ' + t / (t >= 100 ? 100 : 10) + ' = ' + b * t / (t >= 100 ? 100 : 10) + ', so ' + b + ' × ' + t + ' = <b>' + F(b * t) + '</b>.' }; },
    split: function () { var a = two(), b = R(3, 8), t = a - a % 10, o = a % 10;
      return G4.shuf({ kind: 'pick', say: 'Which split matches ' + b + ' × ' + a + '?', opts: [b + ' × ' + t + ' + ' + b + ' × ' + o, (b + 1) + ' × ' + t + ' + ' + (b + 1) + ' × ' + o, b + ' × ' + t / 10 + ' + ' + b + ' × ' + o], right: 0, n: b + ' × ' + t + ' + ' + b + ' × ' + o, short: 'split ' + b + ' × ' + a,
        why: a + ' = ' + t + ' + ' + o + '. Multiply both parts by ' + b + ': <b>' + b + ' × ' + t + ' + ' + b + ' × ' + o + '</b>.' }); },
    head: function () { var a = two(), b = R(2, 5); return { kind: 'pad', n: a * b, say: 'What is ' + b + ' × ' + a + '?', show: B(b + ' × ' + a + ' = <span style="color:#e0452b">?</span>'), short: b + ' × ' + a,
      why: b + ' × ' + (a - a % 10) + ' = ' + b * (a - a % 10) + '. ' + b + ' × ' + a % 10 + ' = ' + b * (a % 10) + '. Together: <b>' + a * b + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: two-digit numbers', n: 4, gen: function (k) { return [function () { return I.area(); }, I.part, function () { return I.area(); }, I.split][k](); } },
    { name: 'Level 2: three-digit numbers', n: 4, gen: function (k) { return [I.area3, I.split, I.area3, I.part][k](); } },
    { name: 'Level 3: in your head', n: 4, gen: function (k) { return [I.head, I.area3, I.head, function () { return I.area(); }][k](); } }
  ];
  var checkSet = function () { return [I.area(), I.area3(), I.split(), I.part(), I.area3(), I.head()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The shul library', run: function (sc) {
    PV.show(sc, STAGE.say('New chumashim for the <em>shul library</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>4 shelves.</p><p>23 chumashim on each shelf.</p><p>How many chumashim?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The shul library', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which way finds 4 × 23?', show: B('4 × 23'), opts: ['4 × 20, plus 4 × 3', '4 × 20, plus 3 more', '4 + 23'], right: 0, n: '4 × 20 + 4 × 3',
      why: 'Each shelf has 20 and 3. 4 shelves: 4 × 20 and 4 × 3. <b>80 + 12 = 92</b>.', pay: 'Part by part!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 240, say: 'Warm-up! What is 6 × 40?', show: B('6 × 40 = <span style="color:#e0452b">?</span>'), why: '6 × 4 = 24. 24 tens = <b>240</b>.', pay: '240!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 56, say: 'Warm-up! What is 7 × 8?', show: B('7 × 8 = <span style="color:#e0452b">?</span>'), why: '7 × 8 = <b>56</b>.', pay: '56!' }, 'learn', PV.go);
  } });
  var model = function (b, parts, prods) { return '<div class="areaw"><div class="arow"><span class="aside">' + b + '</span>' + parts.map(function (x, k) { return '<div class="abox" style="flex:' + (parts.length - k + 1) + '"><small>' + x + '</small><b>' + prods[k] + '</b></div>'; }).join('') + '</div></div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: split it', run: function (sc) {
    G4.worked(sc, 'Split the number into its <em>places</em>.', model(4, [20, 3], [80, 12]),
      ['23 is 20 and 3.', '4 × 20 = 80. Small fact 4 × 2, then tens.', '4 × 3 = 12.', 'Add the parts: 80 + 12 = 92.'], '4 × 23 = 92.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: three parts', run: function (sc) {
    G4.worked(sc, 'Three digits? <em>Three parts</em>.', model(3, [200, 10, 4], [600, 30, 12]),
      ['214 is 200, 10 and 4.', '3 × 200 = 600. 3 × 10 = 30.', '3 × 4 = 12.', '600 + 30 + 12 = 642.'], '3 × 214 = 642.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: does it make sense?', run: function (sc) {
    G4.worked(sc, 'Check: is it close to an <em>easy guess</em>?', B('3 × 214'),
      ['214 is about 200.', '3 × 200 = 600.', 'Our answer, 642, is close to 600.', 'It makes sense.'], 'Close to the guess: it makes sense.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['First box: 6 × 30. Then 6 × 4. Then add.', false]; var it = I.area(34, 6); it.pay = '204!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Did both parts get multiplied?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 5 × 24? Who\'s right?', show: B('5 × 24'),
      opts: [{ name: 'Dovid', say: '5 × 20 = 100, plus 4: 104', pic: PIC.dovid }, { name: 'Chaim', say: '100 + 5 × 4 = 120', pic: PIC.chaim }], right: 1,
      why: 'Both parts get multiplied: 5 × 20 + 5 × 4 = 100 + 20 = <b>120</b>.', pay: 'Chaim multiplied both parts!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each part is multiplied.', true]; PV.ask(sc, I.split(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hundreds, tens, ones: one box each.', true]; PV.ask(sc, I.area(126, 4), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var ORD = [[34, 7, 'Chumashim'], [126, 4, 'Siddurim'], [45, 8, 'Tehillim'], [208, 3, 'Haggados'], [67, 9, 'Machzorim']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Library orders', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.area(o[0], o[1]); it.say = o[2] + ': ' + o[1] + ' shelves of ' + o[0] + '.'; it.pay = F(o[0] * o[1]) + ' ' + o[2].toLowerCase() + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[2], slip: o[1] + ' × ' + o[0] + ' = ' + F(o[0] * o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five orders for the library shelves.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid wrote 6 × 47 = 247.', show: G4.oopsShow(PIC.dovid, 'Dovid', '6 × 47 = 247 ?'),
      opts: ['He did not multiply the 7.', 'He should add 6 + 47.', 'He forgot a zero.'], right: 0, n: 'multiply the 7',
      why: '6 × 40 = 240, and 6 × 7 = 42 too. 240 + 42 = 282.', pay: 'Multiply every part!' }, 'learn', function () {
      var it = I.area(47, 6); it.say = 'Fix it. Multiply part by part.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'col', op: '+', a: 2476, b: 3658, n: 6134, say: 'Add in columns.', why: '2,476 + 3,658 = <b>6,134</b>.' },
      { kind: 'chart', n: 6040, places: 4, say: 'Write the number.', show: '<div class="order" style="font-size:24px">six thousand forty</div>', why: '6 thousands, 0 hundreds, 4 tens, 0 ones: <b>6,040</b>.' },
      { kind: 'pad', n: 7, say: 'What is 63 ÷ 9?', show: B('63 ÷ 9 = <span style="color:#e0452b">?</span>'), why: '9 × 7 = 63: <b>7</b>.' },
      { kind: 'pad', n: 700, say: 'Round 652 to the nearest hundred.', show: B('652'), why: '652 is past 650, halfway: <b>700</b>.' },
      I.area()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Split it, multiply each part, <em>add</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your library orders', home: 'A pack has 24 pencils. How many in 3 packs? Split 24 first.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g3-mul3', skill: 'I can multiply a big number by one digit, part by part.', builds: 'Times tens, and every fact to 10 × 10', grower: { label: 'Chumashim shelved', slots: 40 }, screens: S }); });
})();
