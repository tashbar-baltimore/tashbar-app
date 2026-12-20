/* v2/app/g5-math/dfr6.js: Level 5 Math, divide with unit fractions (program.json Level 5 "Divide a fraction by a whole number and a whole by a fraction"; 5.NF.B.7).
   I can divide a fraction by a whole number, and a whole number by a fraction. Builds on g5-math/mfr6 (multiply fractions).
   RULES 18: the standard method: flip the number you divide by, then multiply (1/2 ÷ 3 = 1/2 × 1/3; 4 ÷ 1/3 = 4 × 3); check by multiplying back.
   A cut bar is shown once, in teach 1, as the reason; it is never checked. Unit fractions only (the Level 5 standard).
   Story: kugel at the shul kiddush (pans shared, pans cut into pieces).
   Kinds: pad (1/b ÷ w = 1/?; w ÷ 1/b = ?; check by multiplying 1/? back), pick (which times question is the same: exactly one has the same value;
   the answer: 1/(bw), w/b, b/w), who. Two-right test: every pick worked by value (chkl5a.js); every pad shows the rest of the answer.
   Mistake met head-on: 4 ÷ 1/3 = 4/3 (multiplying by the fraction instead of flipping it). Big moment: five pans at the kiddush. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/wpara3-kugel-oven-wide.webp', alt: 'A glass dish of potato kugel baking in the oven',
    end: '/pics/potato-kugel-in-oven.webp', ealt: 'A glass baking dish of potato kugel baking in the oven',
    eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var big = function (h) { return '<div class="num" style="text-align:center;font-size:34px">' + h + '</div>'; };
  var bars = function (rows) { return '<div class="fbars">' + rows.map(function (r) { return '<div class="fbrow"><span class="fbl">' + r[0] + '/' + r[1] + '</span><div class="fbar">' + PV.fbarH(r[1], r[0]) + '</div></div>'; }).join('') + '</div>'; };
  var I = {
    /* a unit fraction shared by a whole number: 1/b ÷ w = 1/(bw) */
    fw: function () { var b = PV.pick([2, 3, 4, 5]), w = R(2, 5);
      return { kind: 'pad', n: b * w, max: 2, say: 'Divide. Flip the ' + w + ', then multiply.', show: big('1/' + b + ' ÷ ' + w + ' = 1/?'), short: '1/' + b + ' ÷ ' + w, res: '1/' + (b * w),
        why: 'Dividing by ' + w + ' is times 1/' + w + '. 1/' + b + ' × 1/' + w + ' = <b>1/' + (b * w) + '</b>.' }; },
    /* a whole number divided by a unit fraction: w ÷ 1/b = w × b */
    wf: function () { var b = PV.pick([2, 3, 4, 5, 6, 8]), w = R(2, 9);
      return { kind: 'pad', n: w * b, max: 2, say: 'How many 1/' + b + ' pieces are in ' + w + '?', show: big(w + ' ÷ 1/' + b + ' = ?'), short: w + ' ÷ 1/' + b, res: String(w * b),
        why: 'Flip 1/' + b + ' to ' + b + '. ' + w + ' × ' + b + ' = <b>' + (w * b) + '</b>. There are ' + b + ' in each whole.' }; },
    /* which times question is the same */
    same: function () { var b = PV.pick([2, 3, 4, 5, 6]), w = R(2, 6); if (w === b) w = b + 1;
      if (R(0, 1)) return { kind: 'pick', say: 'Which one is the same?', show: big('1/' + b + ' ÷ ' + w), opts: ['1/' + b + ' × 1/' + w, '1/' + b + ' × ' + w + '/1', b + '/1 × ' + w], right: 0,   /* slips: no flip, the first one flipped; the right one is not the longest (MISTAKES 7c) */ n: '1/' + b + ' × 1/' + w, short: 'same 1/' + b + ' ÷ ' + w,
        why: 'Flip the ' + w + ' to 1/' + w + '. <b>1/' + b + ' × 1/' + w + '</b>.' };
      return { kind: 'pick', say: 'Which one is the same?', show: big(w + ' ÷ 1/' + b), opts: [w + ' × ' + b, w + ' × 1/' + b, '1/' + w + ' × ' + b], right: 0, n: w + ' × ' + b, short: 'same ' + w + ' ÷ 1/' + b,
        why: 'Flip 1/' + b + ' to ' + b + '. <b>' + w + ' × ' + b + '</b>.' }; },
    /* the answer picked: 1/(bw), the flip of it, w/b */
    pick: function () { var b = PV.pick([2, 3, 4, 5]), w = R(2, 5); if (w === b) w = b + 1;
      return { kind: 'pick', say: 'Divide. Which one is right?', show: big('1/' + b + ' ÷ ' + w), opts: ['1/' + (b * w), w + '/' + b, b * w + ''], right: 0, n: '1/' + (b * w), short: 'pick 1/' + b + ' ÷ ' + w,
        why: '1/' + b + ' × 1/' + w + ' = <b>1/' + (b * w) + '</b>. Sharing makes each part smaller.' }; },
    /* check by multiplying back */
    back: function () { var b = PV.pick([2, 3, 4, 5]), w = R(2, 5);
      return { kind: 'pad', n: b, max: 2, say: '1/' + b + ' ÷ ' + w + ' = 1/' + (b * w) + '. Check it. Multiply back.', show: big('1/' + (b * w) + ' × ' + w + ' = 1/?'), short: 'check 1/' + (b * w) + ' × ' + w, res: '1/' + b,
        why: '1/' + (b * w) + ' × ' + w + ' = ' + w + '/' + (b * w) + ' = <b>1/' + b + '</b>. It checks!' }; },
    /* a kugel story, worked from its words */
    story: function (k) { k = k == null ? R(0, 1) : k; var b, w, tale;
      if (k === 0) { b = PV.pick([2, 3, 4]); w = R(2, 5); tale = 'There is 1/' + b + ' of a pan of kugel. ' + w + ' boys share it.';
        return { kind: 'pad', n: b * w, max: 2, say: 'How much does each boy get?', show: '<div class="tstory">' + tale + '</div>' + big('1/? of a pan'), short: '1/' + b + ' ÷ ' + w, res: '1/' + (b * w) + ' pan',
          why: '1/' + b + ' ÷ ' + w + ' = 1/' + b + ' × 1/' + w + ' = <b>1/' + (b * w) + '</b> of a pan.' }; }
      b = PV.pick([2, 3, 4, 6, 8]); w = R(2, 6); tale = 'Zeidy has ' + w + ' pans of kugel. Each piece is 1/' + b + ' of a pan.';
      return { kind: 'pad', n: w * b, max: 2, say: 'How many pieces are there?', show: '<div class="tstory">' + tale + '</div>' + big('? pieces'), short: w + ' ÷ 1/' + b, res: (w * b) + ' pieces',
        why: w + ' ÷ 1/' + b + ' = ' + w + ' × ' + b + ' = <b>' + (w * b) + '</b> pieces.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: flip and multiply', n: 6, gen: function (k) { return [I.same, I.fw, I.wf, I.same, I.fw, I.wf][k](); } },
    { name: 'Level 2: check it', n: 6, gen: function (k) { return [I.pick, I.back, I.wf, I.fw, I.back, I.pick][k](); } },
    { name: 'Level 3: kugel stories', n: 6, gen: function (k) { return [I.story, I.same, I.story, I.wf, I.story, I.fw][k](); } }
  ];
  var checkSet = function () { return [I.fw(), I.wf(), I.same(), I.pick(), I.back(), I.story()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Kugel at the kiddush', run: function (sc) {
    PV.show(sc, STAGE.say('Kugel at the <em>shul kiddush</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Half a pan is left.</p><p>Four boys want some.</p><p>How much does each get?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Kugel at the kiddush', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Four boys share it. Is each part more or less?', show: bars([[1, 2]]), opts: ['Less than 1/2', 'More than 1/2', 'The same, 1/2'], right: 0, n: 'less', keep: true,
      why: 'Four boys share the 1/2 pan. Each gets a part of it: <b>less than 1/2</b>.', pay: 'Less!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Warm-up! Multiply. Bottoms times bottoms.', show: big('1/2 × 1/3 = 1/?'), short: '1/2 × 1/3', why: '2 × 3 = <b>6</b>. 1/6.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 2, say: 'Warm-up! What is it? Of means times.', show: big('1/3 of 12 = ?'), short: '1/3 of 12', why: '12 ÷ 3 = <b>4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: share a fraction', run: function (sc) {
    G4.worked(sc, 'Share <em>1/2</em> among <em>3</em>.', [bars([[1, 2]]), bars([[1, 2], [1, 6]]), box(big('1/2 ÷ 3 = 1/6'))],
      ['Here is 1/2 of a pan.', 'Cut it into 3 equal parts. Each part is 1/6 of the pan.', 'So 1/2 ÷ 3 = 1/6.'], 'Sharing makes <b>smaller parts</b>.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: flip and multiply', run: function (sc) {
    G4.worked(sc, 'Divide <em>1/2 ÷ 3</em>.', [box(big('1/2 ÷ 3')), box(big('1/2 × 1/3')), box(big('1/2 × 1/3 = 1/6'))],
      ['Divide by 3.', 'Flip the 3: 3 is 3/1, flipped it is 1/3. Change ÷ to ×.', 'Multiply: 1 × 1 = 1. 2 × 3 = 6. 1/6.'], 'Flip the number you divide by. <b>Then multiply.</b>');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: divide by a fraction', run: function (sc) {
    G4.worked(sc, 'Divide <em>4 ÷ 1/3</em>.', [box(big('4 ÷ 1/3')), box(big('4 × 3')), box(big('4 × 3 = 12'))],
      ['How many thirds are in 4 wholes?', 'Flip 1/3 to 3. Change ÷ to ×.', '4 × 3 = 12. Each whole has 3 thirds.'], 'Divide by 1/3: <b>times 3</b>.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: check it', run: function (sc) {
    G4.worked(sc, 'Check <em>1/2 ÷ 3 = 1/6</em>.', [box(big('1/6 × 3')), box(big('1/6 × 3 = 3/6')), box(big('3/6 = 1/2'))],
      ['Multiply the answer by the 3.', '1/6 × 3 = 3/6.', '3/6 = 1/2. We are back where we started.'], 'Check by <b>multiplying back</b>.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Flip the number you divide by.', true]; PV.ask(sc, I.same(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many halves are in one whole?', true];
    PV.ask(sc, { kind: 'who', say: '4 ÷ 1/2 = ? Who\'s right?', show: big('4 ÷ 1/2'),
      opts: [{ name: 'Avi', say: '2: half of 4 is 2.', pic: PIC.avi }, { name: 'Eli', say: '8: each whole has 2 halves.', pic: PIC.eli }, { name: 'Naftali', say: '1/8: 1/2 ÷ 4 is 1/8.', pic: PIC.naftali }], right: 1,
      why: '4 × 2 = <b>8</b> halves. Avi found half of 4. Naftali turned the question around.', pay: 'Eli flipped the 1/2!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Flip the whole number. Then multiply.', true]; PV.ask(sc, I.fw(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many pieces in each pan?', true]; PV.ask(sc, I.story(1), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var PANS = [
    ['Pan 1', function () { return I.story(0); }],
    ['Pan 2', function () { return I.story(1); }],
    ['Pan 3', function () { var it = I.fw(); it.say = 'Pan 3. Flip, then multiply.'; return it; }],
    ['Pan 4', function () { var it = I.wf(); it.say = 'Pan 4. How many pieces? Flip, then multiply.'; return it; }],
    ['Pan 5', function () { var it = I.back(); return it; }]
  ], pi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five pans', run: function bigRun(sc) {
    var o = PANS[pi], it = o[1](), hd = G4.bigHead(PIC.end, PIC.ealt, 'Five pans at the kiddush.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': served!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: it.short + ' = ' + (it.res || it.n) }); pi++; if (pi < PANS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 4 ÷ 1/3 = 4/3. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '4 ÷ 1/3 = 4/3 ?'),
      opts: ['He did 4 × 1/3. Flip it: 4 × 3.', 'He flipped the 4. Flip the 1/3.', 'Nothing. 4/3 is right.'], right: 0, n: 'did not flip',
      why: 'There are 3 thirds in each whole. 4 × 3 = 12 thirds. 4/3 is not even 2!', pay: 'Flip, then multiply!' }, 'learn', function () {
      var it = { kind: 'pad', n: 12, max: 2, say: 'Fix it. What is 4 ÷ 1/3?', show: big('4 ÷ 1/3 = ?'), short: '4 ÷ 1/3', why: '4 × 3 = <b>12</b>.' }; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 2, max: 2, say: 'Multiply. Tops times tops.', show: G4.big('2/3 × 1/4 = ?/12'), short: '2/3 × 1/4', why: '2 × 1 = <b>2</b>. 3 × 4 = 12. 2/12.' },
      { kind: 'pad', n: 7, max: 2, say: 'Add. Make the bottoms the same.', show: G4.big('1/2 + 1/5 = ?/10'), short: '1/2 + 1/5', why: '5/10 + 2/10 = <b>7</b>/10.' },
      I.fw(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 15, max: 2, say: 'What is it? Of means times.', show: G4.big('3/4 of 20 = ?'), short: '3/4 of 20', why: '20 ÷ 4 = 5. 5 × 3 = <b>15</b>.' },
      { kind: 'pad', n: 12, max: 2, say: 'Divide.', show: G4.big('144 ÷ 12 = ?'), short: '144 ÷ 12', why: '12 × 12 = 144: <b>12</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Flip the number you divide by. <em>Then multiply.</em>', pic: PIC.end, alt: PIC.ealt, title: 'Your five pans', home: 'Cut an apple in half, then cut the half into 3. What part of the apple is one piece?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g5-dfr6', skill: 'I can divide a fraction by a whole number, and a whole number by a fraction.', builds: 'Multiplying fractions (Level 5)', grower: { label: 'Pieces served', slots: 40 }, screens: S }); });
})();
