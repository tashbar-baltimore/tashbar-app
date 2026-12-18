/* v2/app/g1-math/half.js: Level 1 Math, Lesson 24: halves and quarters (MATH.GEO.L02.02; the Grade 2 practice-book order: parts of a whole, before thirds and fractions at Level 2, g2-math/frac1).
   I can cut a whole into halves and quarters. Builds on Lesson 23 (shape rules) and Lesson 12 (doubles).
   Story: Shmuli's cake; it must be shared fairly, so every part must be the same size.
   Models: cakes and trays cut into parts (equal: tap the one cut fairly; shade: tap the parts to shade them).
   The mistake taught head-on: 2 parts that are not the same size are not halves; and more parts means smaller parts (a quarter is smaller than a half).
   Big moment: five cakes shared, he shades each boy's part. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, NM = { 2: ['half', 'halves'], 4: ['quarter', 'quarters'] };
  var PIC = { scene: '/pics/g1-cake-cover.webp', alt: 'Shmuli proudly holds up a frosted cake in the bakery beside Abba in his apron, while Hop the bunny peeks over the counter',
    cover: '/pics/core-math-frac0403-today.webp', coverAlt: 'Two boys hold up pizza pieces to compare them, with one pizza cut in halves and one cut in quarters',
    end: '/pics/g1-cake-p8.webp', endAlt: 'Zeidy holds up a plate with a piece of cake while he, Shmuli and Abba laugh',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var SH = function () { return R(0, 1) ? 'rect' : 'circle'; };
  var PART = function (sh, n, o) { return '<div class="partbox" style="pointer-events:none">' + PV.part(sh, n, o) + '</div>'; };
  var equal = function (n) { var sh = SH(), r = R(0, 2), opts = [0, 1, 2].map(function (i) { return [sh, n, i !== r]; });
    return { kind: 'equal', opts: opts, right: r, say: 'Which is cut into <em>' + NM[n][1] + '</em>?', short: 'fair ' + NM[n][1],
      why: NM[n][1].charAt(0).toUpperCase() + NM[n][1].slice(1) + ' are ' + n + ' parts, all the <b>same size</b>.' }; };
  var shade = function (n, k, say) { var sh = SH(); k = k || 1;
    return { kind: 'shade', shape: sh, n: n, k: k, say: say || 'Shade <em>' + (k === 1 ? 'one ' + NM[n][0] : k + ' ' + NM[n][1]) + '</em>.', short: k + ' of ' + n,
      why: n + ' equal parts: each one is a ' + NM[n][0] + '. Shade <b>' + k + ' part' + (k > 1 ? 's' : '') + '</b>.' }; };
  var howMany = function (n) { return { kind: 'pad', n: n, max: 1, say: 'How many <em>' + NM[n][1] + '</em> make a whole?', show: PART(SH(), n), short: NM[n][1] + ' in a whole',
    why: 'Count the equal parts: <b>' + n + ' ' + NM[n][1] + '</b> make one whole.' }; };
  /* whole, half, quarter: each is the answer (biggest, the same as two quarters, smallest; MISTAKES 47) */
  var SZ = ['One whole cake', 'One half', 'One quarter'];
  var size = function (w) { var q = [['One cake. Which is the <em>most</em> cake?', 0, 'The whole cake is more than any part of it.'], ['One cake. Which is the same as <em>two quarters</em>?', 1, 'Two quarters fill half the cake: <b>one half</b>.'], ['One cake. Which is the <em>least</em> cake?', 2, 'More parts means smaller parts. <b>One quarter</b> is the least.']][w];
    return { kind: 'pick', keep: true, say: q[0], show: '<div style="display:flex;justify-content:center;pointer-events:none"><div style="width:150px">' + PV.part('circle', 1, {}).replace('class="part"', 'class="part" style="width:100%;height:auto"') + '</div></div>',   /* one whole cake, not cut: the shaded half and quarter let him answer by looks (L1-MATH-F review note) */
      opts: SZ.slice(), right: q[1], n: SZ[q[1]], short: 'size ' + w, why: q[2] }; };
  var I = { e2: function () { return equal(2); }, e4: function () { return equal(4); }, s2: function () { return shade(2); }, s4: function () { return shade(4); }, s42: function () { return shade(4, 2); },
    h: function () { return howMany(R(0, 1) ? 2 : 4); } };
  var LEVELS = [
    { name: 'Level 1: halves', n: 4, gen: function (k) { return [I.e2, I.s2, function () { return howMany(2); }, I.s2][k](); } },
    { name: 'Level 2: quarters', n: 4, gen: function (k) { return [I.e4, I.s4, function () { return size(2); }, function () { return howMany(4); }][k](); } },
    { name: 'Level 3: halves and quarters', n: 4, gen: function (k) { return [I.s42, function () { return size(0); }, I.e4, function () { return size(1); }][k](); } }
  ];
  var checkSet = function () { var o = [0, 1, 2].sort(function () { return Math.random() - .5; }); return [I.e2(), size(o[0]), I.s4(), size(o[1]), I.h(), size(o[2])]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Shmuli\'s cake', run: function (sc) {
    PV.show(sc, STAGE.say('Share the <em>cake</em> fairly!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Shmuli baked a cake.</p><p>He will share it with Eli.</p><p>Who gets the big piece?</p></div></div>' +
      '<div class="hpoint"><span>The point</span>Fair parts are all the same size.</div>');
    PV.next('Let\'s cut');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Shmuli\'s cake', run: function (sc) {
    var it = equal(2); it.say = 'Which cake is cut fairly for two?'; it.pay = 'Two equal parts. Fair!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'trace', what: 'side', pts: PV.SHP.rect, n: '4 sides', say: 'Warm-up! Tap each <em>side</em>.', short: 'sides of a rectangle', why: 'A rectangle has <b>4 sides</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up! What is 4 + 4?', show: BG('4 + 4 = ?'), short: '4 + 4', why: 'A double: 4 + 4 = <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: halves', run: function (sc) {
    G4.worked(sc, 'Cut in <em>halves</em>.', [PART('circle', 1), PART('circle', 2), PART('circle', 2, { shaded: [0] })],
      ['One whole cake.', 'Cut it into 2 equal parts.', 'Each part is one half. 2 halves make a whole.'], 'Halves: 2 equal parts.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: quarters', run: function (sc) {
    G4.worked(sc, 'Cut in <em>quarters</em>.', [PART('rect', 2), PART('rect', 4), PART('rect', 4, { shaded: [0] })],
      ['A tray cut in halves.', 'Cut each half again: 4 equal parts.', 'Each part is one quarter. 4 quarters make a whole.'], 'Quarters: 4 equal parts. Also called fourths.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: more parts, smaller', run: function (sc) {
    G4.worked(sc, 'Half or quarter: which is <em>bigger</em>?', [PART('circle', 2, { shaded: [0] }), PART('circle', 4, { shaded: [0] }), PART('circle', 4, { shaded: [0, 1] })],
      ['One half of the cake.', 'One quarter is smaller.', 'Two quarters fill one half.'], 'More parts means smaller parts.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap one of the 4 parts.', false];
    var it = shade(4); it.pay = 'One quarter!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Are the parts the same size?', true];
    PV.ask(sc, { kind: 'who', say: 'Is this cake cut in halves?', show: PART('circle', 2, { unequal: true }),
      opts: [{ name: 'Dovid', say: 'Yes. It has 2 parts.', pic: PIC.dovid }, { name: 'Avi', say: 'Yes. It is a cake.', pic: PIC.avi }, { name: 'Eli', say: 'No. The parts are not equal.', pic: PIC.eli }], right: 2,
      why: 'Halves must be the <b>same size</b>. One part is bigger, so these are not halves. A cake can be cut in parts that are not equal.', pay: 'Fair parts are equal!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the equal parts.', true]; PV.ask(sc, howMany(4), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['More parts, smaller parts.', true]; PV.ask(sc, size(2), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five cakes shared */
  var ORD = [[2, 1, 'Cake 1: two boys. Shade one share.'], [4, 1, 'Cake 2: four boys. Shade one share.'], [4, 2, 'Cake 3: Eli eats 2 quarters. Shade them.'], [2, 1, 'Tray 4: two boys. Shade one share.'], [4, 3, 'Cake 5: Hop ate one quarter. Shade the rest.']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five cakes', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five cakes. Share each one fairly.'); window.__big = { ask: true }; STAGE.item();
    var it = shade(o[0], o[1], o[2]); it.shape = oi === 3 ? 'rect' : 'circle'; it.pay = o[1] + ' ' + (o[1] === 1 ? NM[o[0]][0] : NM[o[0]][1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: (oi === 3 ? 'Tray ' : 'Cake ') + (oi + 1), slip: o[1] + ' of ' + o[0] + ' parts' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid cut this. What went wrong?', show: PART('rect', 4, { unequal: true }) + G4.oopsShow(PIC.dovid, 'Dovid', 'I cut it in quarters.'),
      opts: ['The 4 parts are not equal.', 'Nothing. It is right.', 'Quarters need 2 parts.'], right: 0, n: 'not equal',
      why: 'Quarters are 4 <b>equal</b> parts. His parts are big and small.', pay: 'Quarters must be equal!' }, 'learn', function () {
      var it = equal(4); it.say = 'Fix it. Which is cut in <em>quarters</em>?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var n = R(3, 10), d = R(1, 3), p = R(1, 4), cs = [], k = ['tri3', 'sq', 'pent', 'hex'][R(0, 3)], sides = PV.SHP[k].length;
    for (var i = 0; i < d; i++) cs.push('d'); for (i = 0; i < p; i++) cs.push('p');
    G4.mixed(sc, [
      { kind: 'trace', what: 'corner', pts: PV.SHP[k], n: sides + ' corners', say: 'Tap each <em>corner</em> to count it.', short: 'corners ' + sides, why: 'It has <b>' + sides + ' corners</b>.' },
      { kind: 'count', coins: cs, n: d * 10 + p, say: 'How much money? Count on.', short: cs.join(''), why: 'Dimes first, then pennies: <b>' + (d * 10 + p) + '¢</b>.' },
      I.s4(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'units', n: n, say: 'Lay cubes under the rope. How long?', short: 'rope ' + n, why: 'Cubes end to end, no gaps: <b>' + n + ' cubes</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can cut <em>halves</em> and <em>quarters</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Shmuli\'s cake', home: 'Cut a sandwich into halves, then quarters.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-half', skill: 'I can cut a whole into halves and quarters.', builds: 'Level 1, Lesson 23: shape rules', grower: { label: 'Cakes', slots: 40 }, screens: S }); });
})();
