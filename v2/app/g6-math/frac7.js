/* v2/app/g6-math/frac7.js: Level 6 Math, multiply and divide fractions and mixed numbers (MATH.FRAC.L07.01 on the map; 6.NS.A.1, 5.NF.B.4).
   I can multiply and divide fractions. Builds on g3-math frac3a-e (fractions on a line, equal fractions).
   Story: the Chanukah sefarim sale's latke stand: recipes made bigger and smaller.
   Model: the fraction bar: 1/2 of 3/4 is half of the shaded part; dividing asks "how many fit?" (3 ÷ 1/4 = 12 quarters).
   Kinds: pick (three fractions: the right one and the two usual slips), pad, who.
   Mistake met head-on: 2 1/2 × 2 = 4 1/2 (only the whole doubled). Big moment: five latke recipes, worked on the keypad and by picking. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var F = function (a, b) { return a + '/' + b; };
  var bar = function (b, a) { return '<div class="fbars"><div class="fbrow"><span class="fbl">' + F(a, b) + '</span><div class="fbar">' + PV.fbarH(b, a) + '</div></div></div>'; };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* three fraction choices with three different values: the right one first, then the slips */
  var three = function (right, slips) { var v = function (f) { return f[0] / f[1]; }, out = [right];
    slips.forEach(function (f) { if (out.length < 3 && out.every(function (o) { return Math.abs(v(o) - v(f)) > 1e-9; })) out.push(f); });
    return out.length === 3 ? out.map(function (f) { return F(f[0], f[1]); }) : null; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var frac = function () { for (;;) { var b = R(2, 9), a = R(1, b - 1); if (gcd(a, b) === 1) return [a, b]; } };   /* simplest form: never 2/6 */
  var I = {
    /* multiply: tops times tops, bottoms times bottoms (slips: added them; multiplied across) */
    mul: function () { for (;;) { var p = frac(), q = frac(), o = three([p[0] * q[0], p[1] * q[1]], [[p[0] + q[0], p[1] + q[1]], [p[0] * q[1], p[1] * q[0]], [p[0] * q[0], p[1] + q[1]]]); if (!o) continue;
      return { kind: 'pick', say: 'Multiply. Tops, then bottoms.', show: B(F(p[0], p[1]) + ' × ' + F(q[0], q[1]) + ' = ' + Q), opts: mix(o), right: -1, n: o[0], short: F(p[0], p[1]) + ' × ' + F(q[0], q[1]),
        why: p[0] + ' × ' + q[0] + ' = ' + p[0] * q[0] + '. ' + p[1] + ' × ' + q[1] + ' = ' + p[1] * q[1] + '. So <b>' + o[0] + '</b>.' }; } },
    /* a whole number times a fraction that comes out whole (pad) */
    whole: function () { var b = R(2, 8), a = R(1, b - 1), k = R(1, 4), c = b * k;
      return { kind: 'pad', n: a * k, max: 2, say: 'Multiply. It comes out whole.', show: B(c + ' × ' + F(a, b) + ' = ' + Q) + bar(b, a), short: c + ' × ' + F(a, b),
        why: c + ' × ' + a + ' = ' + c * a + '. ' + c * a + ' ÷ ' + b + ' = <b>' + a * k + '</b>.' }; },
    /* a mixed number to a fraction (slips: added the whole to the top; multiplied the whole by the top) */
    imp: function () { for (;;) { var d = R(2, 8), n = R(1, d - 1), w = R(1, 5), o = three([w * d + n, d], [[w + n, d], [w * n + d, d], [w * d, d]]); if (!o) continue;
      return { kind: 'pick', say: 'Write it as one fraction.', show: B(w + ' ' + F(n, d) + ' = ' + Q), opts: mix(o), right: -1, n: o[0], short: w + ' ' + F(n, d),
        why: w + ' wholes are ' + w * d + ' ' + d + 'ths. Plus ' + n + ': <b>' + o[0] + '</b>.' }; } },
    /* how many fit: a whole number divided by a unit fraction (pad) */
    fit: function () { var c = R(2, 6), d = R(2, 6);
      return { kind: 'pad', n: c * d, max: 2, say: 'How many ' + F(1, d) + 's fit in ' + c + '?', show: B(c + ' ÷ ' + F(1, d) + ' = ' + Q), short: c + ' ÷ ' + F(1, d),
        why: 'Each whole holds ' + d + '. ' + c + ' × ' + d + ' = <b>' + c * d + '</b>.' }; },
    /* divide: flip the second, then multiply (slips: did not flip; flipped the first) */
    div: function () { for (;;) { var p = frac(), q = frac(), o = three([p[0] * q[1], p[1] * q[0]], [[p[0] * q[0], p[1] * q[1]], [p[1] * q[0], p[0] * q[1]]]); if (!o) continue;
      return { kind: 'pick', say: 'Divide. Flip the second, then multiply.', show: B(F(p[0], p[1]) + ' ÷ ' + F(q[0], q[1]) + ' = ' + Q), opts: mix(o), right: -1, n: o[0], short: F(p[0], p[1]) + ' ÷ ' + F(q[0], q[1]),
        why: F(p[0], p[1]) + ' × ' + F(q[1], q[0]) + ' = <b>' + o[0] + '</b>.' }; } }
  };
  var fix = function (it) { if (it.right < 0) it.right = it.opts.indexOf(it.n); return it; };
  Object.keys(I).forEach(function (k) { var g = I[k]; I[k] = function () { return fix(g()); }; });
  var LEVELS = [
    { name: 'Level 1: multiply fractions', n: 6, gen: function (k) { return [I.mul, I.whole, I.mul, I.imp, I.whole, I.mul][k](); } },
    { name: 'Level 2: mixed numbers', n: 6, gen: function (k) { return [I.imp, I.mul, I.whole, I.imp, I.fit, I.mul][k](); } },
    { name: 'Level 3: divide fractions', n: 6, gen: function (k) { return [I.fit, I.div, I.mul, I.div, I.fit, I.div][k](); } }
  ];
  var checkSet = function () { return [I.mul(), I.whole(), I.imp(), I.fit(), I.div(), I.div()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The latke stand', run: function (sc) {
    PV.show(sc, STAGE.say('The latke stand needs <em>more</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>One batch uses 3/4 cup of flour.</p><p>They make 4 batches.</p><p>How much flour?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The latke stand', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How many cups of flour?', show: B('4 × 3/4') + bar(4, 3), opts: ['3/16', '3', '12'], right: 1, n: '3',
      why: 'Four 3/4s: 12 quarters. 12 quarters is <b>3</b> cups.', pay: '3 cups!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Warm-up! Which one equals 1/2?', show: B('1/2 = ' + Q) + bar(2, 1), opts: ['3/6', '2/6', '1/4'], right: 0, n: '3/6', short: '1/2 = 3/6', why: '1 × 3 = 3. 2 × 3 = 6. <b>3/6</b> is the same.' }), 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up! How many quarters in 2?', show: B('2 = ?/4'), short: 'quarters in 2', why: 'Each whole is 4 quarters. 2 × 4 = <b>8</b>.' }, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: a part of a part', run: function (sc) {
    G4.worked(sc, '1/2 <em>of</em> 3/4: half of the shaded part.', [B('1/2 × 3/4') + bar(4, 3), B('Cut each quarter in half') + bar(8, 6), B('Half of it') + bar(8, 3), B('3/8')],
      ['One half times three fourths.', 'Cut each fourth in half: eighths.', 'Take half: 3 eighths.', 'Tops 1 × 3. Bottoms 2 × 4. 3/8.'], 'Multiply the tops. Multiply the bottoms.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a whole times', run: function (sc) {
    G4.worked(sc, 'A whole number <em>times</em> a fraction.', steps(['4 × 3/4', '12/4', '3']),
      ['Four times three fourths.', '4 × 3 = 12 fourths.', '12 fourths is 3 wholes.'], '4 × 3/4 = 12/4 = 3.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: mixed numbers', run: function (sc) {
    G4.worked(sc, 'A <em>mixed number</em> becomes one fraction.', steps(['2 1/2 × 2', '2 1/2 = 5/2', '5/2 × 2 = 10/2', '5']),
      ['Two and a half times 2.', '2 wholes are 4 halves. Plus 1: 5/2.', 'Then multiply: 10/2.', '10 halves is 5. Not 4 1/2!'], 'First make it one fraction. Then multiply.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: divide', run: function (sc) {
    G4.worked(sc, 'Divide: how many <em>fit</em>?', steps(['3 ÷ 1/4', 'Each whole holds 4 quarters', '3 × 4 = 12', '3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4']),
      ['Three divided by one fourth.', 'Each whole holds 4 quarters.', '12 quarters fit.', 'Flip the second. Then multiply.'], 'Dividing by a fraction: flip it, then multiply.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Tops times tops. Bottoms times bottoms.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 1/2 × 3/4? Who\'s right?', show: B('1/2 × 3/4') + bar(4, 3),
      opts: [{ name: 'Avrumi', say: '3/8', pic: PIC.avrumi }, { name: 'Binyamin', say: '4/6', pic: PIC.binyamin }, { name: 'Yehuda', say: '3/6', pic: PIC.yehuda }], right: 0,
      why: '1 × 3 = 3. 2 × 4 = 8. <b>3/8</b>. Binyamin added tops and bottoms. Yehuda added the bottoms.', pay: 'Avrumi multiplied!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['6 × 2 = 12. Then 12 ÷ 3.', false];
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Multiply 6 × 2/3.', show: B('6 × 2/3 = ' + Q) + bar(3, 2), short: '6 × 2/3', why: '6 × 2 = 12. 12 ÷ 3 = <b>4</b>.', pay: '4!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Wholes times the bottom, plus the top.', true]; PV.ask(sc, I.imp(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Flip the second fraction: its top and bottom swap places.', true]; PV.ask(sc, I.div(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five latke recipes: bigger and smaller */
  var RC = [
    function () { return { kind: 'pad', n: 3, max: 2, say: 'How many cups of oil?', show: '<div class="tstory">Each batch uses 1/2 cup of oil. They make 6 batches.</div>' + B('6 × 1/2 = ' + Q), short: 'oil', why: '6 halves is <b>3</b> cups.' }; },
    function () { return { kind: 'pad', n: 5, max: 2, say: 'How many kilograms of potatoes?', show: '<div class="tstory">One batch uses 2 1/2 kilograms. They make 2 batches.</div>' + B('2 1/2 × 2 = ' + Q), short: 'potatoes', why: '2 1/2 = 5/2. 5/2 × 2 = 10/2 = <b>5</b>.' }; },
    function () { return { kind: 'pick', say: 'How much flour for half a batch?', show: '<div class="tstory">A full batch uses 3/4 cup. Make half a batch.</div>' + B('1/2 × 3/4 = ' + Q), opts: mix(['3/8', '3/4', '6/4']), right: -1, n: '3/8', short: 'half batch', why: '1 × 3 = 3. 2 × 4 = 8. <b>3/8</b> cup.' }; },
    function () { return { kind: 'pad', n: 8, max: 2, say: 'How many batches can they make?', show: '<div class="tstory">They have 6 cups of flour. Each batch uses 3/4 cup.</div>' + B('6 ÷ 3/4 = ' + Q), short: 'batches', why: '6 × 4/3 = 24/3 = <b>8</b> batches.' }; },
    function () { return { kind: 'pad', n: 9, max: 2, say: 'How many eggs?', show: '<div class="tstory">One batch uses 1 1/2 eggs. They make 6 batches.</div>' + B('1 1/2 × 6 = ' + Q), short: 'eggs', why: '1 1/2 = 3/2. 3/2 × 6 = 18/2 = <b>9</b> eggs.' }; }
  ], ri = 0;
  S.push({ id: 'big', sec: 'build', label: 'Latke recipes', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Five recipes for the latke stand.'); window.__big = { ask: true }; STAGE.item();
    var it = fix(RC[ri]()); it.pay = it.n + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: ['Oil', 'Potatoes', 'Half a batch', 'Batches', 'Eggs'][ri], slip: String(it.n) }); ri++; if (ri < RC.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '2 1/2 × 2 = 4 1/2 ?'),
      opts: ['He doubled the 2 but not the 1/2.', 'He should add them.', 'Nothing. It is right.'], right: 0, n: 'doubled only the whole',
      why: 'Both parts double: 2 × 2 = 4 and 1/2 × 2 = 1. That makes 5.', pay: 'Double both parts!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 5, max: 2, say: 'Fix it. Multiply.', show: B('2 1/2 × 2 = ' + Q), short: 'fix', why: '5/2 × 2 = 10/2 = <b>5</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 0.12, max: 3, dec: true, say: 'Multiply. Count the places.', show: B('0.4 × 0.3 = ' + Q), short: '0.4 × 0.3', why: '4 × 3 = 12. Two places: <b>0.12</b>.' },
      { kind: 'pad', n: -2, max: 2, neg: true, say: 'Add.', show: B(PV.signed(-7) + ' + 5 = ' + Q), short: '−7 + 5', why: 'Start at ' + PV.signed(-7) + '. Up 5: <b>' + PV.signed(-2) + '</b>.' },
      { kind: 'pad', n: 24, max: 2, say: 'What is the LCM of 6 and 8?', show: B('LCM of 6 and 8 = ' + Q), short: 'LCM 6, 8', why: 'Count by 8s: 8, 16, 24. 6 goes into <b>24</b>.' },
      { kind: 'pad', n: 49, max: 2, say: 'What is 7 to the 2nd power?', show: B('7<sup>2</sup> = ' + Q), short: '7²', why: '7 × 7 = <b>49</b>.' },
      I.mul()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Tops times tops. To divide, <em>flip</em> the second.', pic: PIC.scene, alt: PIC.alt, title: 'Your latke recipes', home: 'Take a recipe at home. Write it for half a batch.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-frac7', skill: 'I can multiply and divide fractions.', builds: 'Fractions on a line and equal fractions', grower: { label: 'Latkes fried', slots: 40 }, screens: S }); });
})();
