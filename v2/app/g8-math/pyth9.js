/* v2/app/g8-math/pyth9.js: Level 8 Math, the Pythagorean rule (MATH.GEO.L09.03 on the map; 8.G.B.7-8, Pre-Algebra ch. 9).
   I can find a missing side of a right triangle. Builds on g8-math root9 and est9 (square roots, and estimating them).
   Story: Abba and the boys build the sukkah; the corner must be square, and a rope with marks at 3 and 4 tells them.
   Model (traditional, RULES 18): a² + b² = c². The long side (the hypotenuse) is across from the square corner. Find the long side:
   square the legs, add, take the square root (6² + 8² = 100, √100 = 10). Find a leg: square the long side, take away the leg's
   square, take the root (13² − 5² = 144, √144 = 12). Distance on a grid: run and rise are the legs.
   Kinds: pad (a square sum, the long side, a leg, a distance), pick (which is a right triangle, between which two), who.
   Two-right test (PROMPT-V6 section 4): the right-triangle pick shows one real triple and two with the long side 1 or 2 off (never
   a triple); the pair pick's sum of squares is never a perfect square; every key is worked from the drawn triangle or the
   words on the screen by docs/v2-all/program/l8-checks/chkl8d.js.
   Mistake met head-on: adding the legs (3 + 4 = 7). Big moment: square the sukkah corner, five measures.
   Who's right? turn: Avrumi (est9 Tzvi, rep9 Dovid). Oops: Yehuda. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/core-math-geo0501-today.webp', alt: 'Two boys hold a big metal carpenter square against the corner of a sukkah wall',
    avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var T = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29]];
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var trip = function (id) { var t = T[kb(T.length, id)]; return kb(2, id + 'f') ? [t[1], t[0], t[2]] : t.slice(); };
  /* a right triangle: legs a (across the bottom) and b (up), long side c. Unknown side shows '?'. Plain math model. */
  var tri = function (A, Bb, aria) { var s = 130 / Math.max(A, Bb), w = A * s, h = Bb * s, x0 = 30, y0 = 18 + h, lab = function (v) { return v === '?' ? '?' : String(v); };
    return '<svg width="' + (w + 90) + '" height="' + (h + 48) + '" viewBox="0 0 ' + (w + 90) + ' ' + (h + 48) + '" role="img" aria-label="a right triangle: legs ' + lab(aria[0]) + ' and ' + lab(aria[1]) + ', long side ' + lab(aria[2]) + '" style="display:block;margin:4px auto">' +
      '<polygon points="' + x0 + ',' + y0 + ' ' + (x0 + w) + ',' + y0 + ' ' + x0 + ',' + (y0 - h) + '" fill="#fbe9c6" stroke="#5a3a1a" stroke-width="3"/>' +
      '<polyline points="' + x0 + ',' + (y0 - 14) + ' ' + (x0 + 14) + ',' + (y0 - 14) + ' ' + (x0 + 14) + ',' + y0 + '" fill="none" stroke="#5a3a1a" stroke-width="2"/>' +
      '<text x="' + (x0 + w / 2) + '" y="' + (y0 + 26) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + (aria[0] === '?' ? '#e0452b' : '#2b2b2b') + '">' + lab(aria[0]) + '</text>' +
      '<text x="' + (x0 - 8) + '" y="' + (y0 - h / 2 + 8) + '" text-anchor="end" font-size="22" font-weight="700" fill="' + (aria[1] === '?' ? '#e0452b' : '#2b2b2b') + '">' + lab(aria[1]) + '</text>' +
      '<text x="' + (x0 + w / 2 + 14) + '" y="' + (y0 - h / 2 - 6) + '" font-size="22" font-weight="700" fill="' + (aria[2] === '?' ? '#e0452b' : '#2b2b2b') + '">' + lab(aria[2]) + '</text></svg>'; };
  var draw = function (t, miss) { var v = t.slice(); v[miss] = '?'; return tri(t[0], t[1], v); };
  var I = {
    /* a² + b² */
    sq: function () { var t = trip('sq');
      return { kind: 'pad', n: t[2] * t[2], max: 3, say: 'Square each leg. Add them.', show: Bs(t[0] + '² + ' + t[1] + '² = ' + Q), short: t[0] + '² + ' + t[1] + '²',
        why: t[0] * t[0] + ' + ' + t[1] * t[1] + ' = <b>' + t[2] * t[2] + '</b>.' }; },
    /* the long side */
    hyp: function () { var t = trip('hy');
      return { kind: 'pad', n: t[2], max: 2, say: 'How long is the long side?', show: draw(t, 2), short: 'legs ' + t[0] + ', ' + t[1],
        why: t[0] + '² + ' + t[1] + '² = ' + t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2] + '. √' + t[2] * t[2] + ' = <b>' + t[2] + '</b>.' }; },
    /* a leg */
    leg: function () { var t = trip('lg'), m = kb(2, 'lgm');
      return { kind: 'pad', n: t[m], max: 2, say: 'How long is the missing leg?', show: draw(t, m), short: 'leg of ' + t[2],
        why: t[2] + '² − ' + t[1 - m] + '² = ' + t[2] * t[2] + ' − ' + t[1 - m] * t[1 - m] + ' = ' + t[m] * t[m] + '. √' + t[m] * t[m] + ' = <b>' + t[m] + '</b>.' }; },
    /* which is a right triangle? */
    right: function () { var t = trip('rt'), o = PV.pick([[1, -1], [1, 2], [-1, -2], [2, -1]]), f = function (c) { return t[0] + ', ' + t[1] + ', ' + c; };
      return G4.shuf({ kind: 'pick', say: 'Which sides make a right triangle?', show: tell('Check: a² + b² = c².'), opts: [f(t[2]), f(t[2] + o[0]), f(t[2] + o[1])], right: 0, n: f(t[2]), short: 'right ' + t.join(','),
        why: t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2] + ' = ' + t[2] + '². <b>' + f(t[2]) + '</b>.' }); },
    /* the sukkah corner: marks on two walls, the rope across */
    corner: function () { var k = R(1, 4), a = 3 * k, b = 4 * k, sw = kb(2, 'cn');
      return { kind: 'pad', n: 5 * k, max: 2, say: 'How long must the rope be?', show: tell('Mark ' + (sw ? b : a) + ' ft on one wall and ' + (sw ? a : b) + ' ft on the other. The rope goes from mark to mark.'), short: 'corner ' + a + '-' + b,
        why: a * a + ' + ' + b * b + ' = ' + 25 * k * k + '. √' + 25 * k * k + ' = <b>' + 5 * k + '</b> ft.' }; },
    /* distance between two grid points */
    dist: function () { var t = T[kb(6, 'ds')], x = R(0, 5), y = R(0, 5), sw = kb(2, 'dsw'), dx = sw ? t[1] : t[0], dy = sw ? t[0] : t[1];
      return { kind: 'pad', n: t[2], max: 2, say: 'How far apart are the points?', show: Bs('(' + x + ', ' + y + ') and (' + (x + dx) + ', ' + (y + dy) + ')'), short: 'dist ' + t[2],
        why: 'Across ' + dx + ', up ' + dy + '. ' + dx * dx + ' + ' + dy * dy + ' = ' + t[2] * t[2] + '. √' + t[2] * t[2] + ' = <b>' + t[2] + '</b>.' }; },
    /* legs that give no whole number: between which two? (est9) */
    est: function () { var a, b, s, k; do { a = R(1, 7); b = R(2, 8); s = a * a + b * b; k = Math.floor(Math.sqrt(s)); } while (k * k === s || a === b);
      var pr = function (u) { return u + ' and ' + (u + 1); };
      return G4.shuf({ kind: 'pick', say: 'The long side is between which two?', show: tri(a, b, [a, b, '?']), opts: [pr(k), pr(k + 1), a + b > k + 1 ? pr(a + b) : pr(k - 1)], right: 0, n: pr(k), short: 'est ' + a + ',' + b,
        why: a * a + ' + ' + b * b + ' = ' + s + '. ' + k * k + ' < ' + s + ' < ' + (k + 1) * (k + 1) + ': <b>' + pr(k) + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Level 1: the long side', n: 6, gen: function (k) { return [I.sq, I.hyp, I.sq, I.hyp, I.right, I.hyp][k](); } },
    { name: 'Level 2: a missing leg', n: 6, gen: function (k) { return [I.leg, I.hyp, I.leg, I.right, I.corner, I.leg][k](); } },
    { name: 'Level 3: on a grid and in the sukkah', n: 6, gen: function (k) { return [I.dist, I.est, I.corner, I.leg, I.dist, I.hyp][k](); } }
  ];
  var checkSet = function () { return [I.hyp(), I.leg(), I.right(), I.corner(), I.dist(), I.est()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'A square corner', run: function (sc) {
    PV.show(sc, STAGE.say('Is the sukkah <em>corner</em> square?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Abba builds the sukkah walls.</p><p>The corner must be square.</p><p>He marks 3 feet on one wall.</p><p>He marks 4 feet on the other.</p><p>How far apart should the marks be?</p></div></div>');
    PV.next('Let\'s find out');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'A square corner', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'How far apart are the marks?', show: tri(3, 4, [3, 4, '?']), opts: ['5 feet', '7 feet', '1 foot'], right: 0, n: '5',
      why: '3 × 3 + 4 × 4 = 9 + 16 = 25. 5 × 5 = 25: <b>5 feet</b>.', pay: '5 feet! Let\'s see why.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 49, max: 2, say: 'Warm-up! What is it?', show: Bs('7² = ' + Q), short: '7²', why: '7 × 7 = <b>49</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 13, max: 2, say: 'Warm-up! What is the square root?', show: Bs('√169 = ' + Q), short: '√169', why: '13 × 13 = 169: <b>13</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the sides', run: function (sc) {
    G4.worked(sc, 'Two <em>legs</em> and a long side.', [tri(3, 4, [3, 4, 5]), Bs('legs: 3 and 4'), Bs('long side: 5')],
      ['A right triangle has one square corner.', 'The two sides at the corner are the legs.', 'The long side is across from the corner. Its name: the hypotenuse.'], 'The long side is across from the square corner.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the rule', run: function (sc) {
    G4.worked(sc, 'The rule: <em>a² + b² = c²</em>.', [Bs('a² + b² = c²'), Bs('3² + 4² = 5²'), Bs('9 + 16 = 25')],
      ['a and b are the legs. c is the long side.', 'Put in 3, 4 and 5.', 'It works: 9 + 16 = 25.'], 'Leg squared plus leg squared: long side squared.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the long side', run: function (sc) {
    G4.worked(sc, 'Find the <em>long side</em>.', [tri(6, 8, [6, 8, '?']), Bs('6² + 8² = 36 + 64'), Bs('= 100'), Bs('√100 = 10')],
      ['The legs are 6 and 8.', 'Square each leg.', 'Add them: 100.', 'Take the square root: the long side is 10.'], 'Square, add, then square root.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: a missing leg', run: function (sc) {
    G4.worked(sc, 'Find a <em>leg</em>: take away.', [tri(5, 12, [5, '?', 13]), Bs('13² − 5² = 169 − 25'), Bs('= 144'), Bs('√144 = 12')],
      ['The long side is 13. One leg is 5.', 'Square both. Take the leg away.', '169 − 25 = 144.', 'Take the square root: the leg is 12.'], 'For a leg: square, take away, square root.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Square each leg, then add.', false]; PV.ask(sc, I.hyp(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Square, add, then square root.', true];
    PV.ask(sc, { kind: 'who', say: 'Legs 6 and 8. Long side? Who\'s right?', show: tri(6, 8, [6, 8, '?']),
      opts: [{ name: 'Avrumi', say: '10. 36 + 64 = 100. √100 = 10.', pic: PIC.avrumi }, { name: 'Yehuda', say: '14. 6 + 8 = 14.', pic: PIC.yehuda }, { name: 'Dovid', say: '100. 36 + 64 = 100.', pic: PIC.dovid }], right: 0,
      why: '6² + 8² = 100, and √100 = <b>10</b>. Yehuda added the legs. Dovid forgot the square root.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Long side squared, take away a leg squared.', true]; PV.ask(sc, I.leg(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Square each one. Does a² + b² = c²?', true]; PV.ask(sc, I.right(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* square the sukkah: five measures */
  var MY = [
    { kind: 'pad', n: 5, max: 2, who: 'Corner 1 rope', say: 'Corner 1: how long must the rope be?', show: tell('Marks at 3 ft and 4 ft.') + tri(3, 4, [3, 4, '?']), short: 'corner 1', why: '9 + 16 = 25. √25 = <b>5</b> ft.', pay: '5 ft!' },
    { kind: 'pad', n: 10, max: 2, who: 'Corner 2 rope', say: 'Corner 2: how long must the rope be?', show: tell('Bigger marks: 6 ft and 8 ft.') + tri(6, 8, [6, 8, '?']), short: 'corner 2', why: '36 + 64 = 100. √100 = <b>10</b> ft.', pay: '10 ft!' },
    { kind: 'pad', n: 12, max: 2, who: 'The wall', say: 'How long is the wall?', show: tell('A 13 ft board leans from the top of the wall. Its foot is 5 ft out.') + tri(5, 12, [5, '?', 13]), short: 'wall', why: '169 − 25 = 144. √144 = <b>12</b> ft.', pay: '12 ft!' },
    { kind: 'pad', n: 15, max: 2, who: 'Roof pole', say: 'How long is the roof pole?', show: tell('The pole goes across the roof: 9 ft one way, 12 ft the other.') + tri(12, 9, [12, 9, '?']), short: 'pole', why: '81 + 144 = 225. √225 = <b>15</b> ft.', pay: '15 ft!' },
    { kind: 'pad', n: 8, max: 2, who: 'Corner 3 mark', say: 'Corner 3: where is the other mark?', show: tell('The rope is 17 ft. One mark is at 15 ft.') + tri(15, 8, [15, '?', 17]), short: 'corner 3', why: '289 − 225 = 64. √64 = <b>8</b> ft.', pay: '8 ft!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Square the sukkah', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Square the sukkah. Five measures.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: MY[mi].who, slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Legs 3 and 4. What went wrong?', show: G4.oopsShow(PIC.yehuda, 'Yehuda', '3 + 4 = 7 ?'),
      opts: ['He added the legs. Square them first: 9 + 16 = 25.', 'He should multiply: 3 × 4 = 12.', 'Nothing. The long side is the two legs added.'], right: 0, n: 'added',
      why: 'The long side is shorter than the two legs together. Square, add, square root.', pay: 'Square first!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 5, max: 2, say: 'Fix it. What is c?', show: Bs('3² + 4² = 25. c = ' + Q), short: 'fix', why: '√25 = <b>5</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.leg(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 5, max: 2, say: 'Fill in the whole number below.', show: Bs(Q + ' < √30 < 6'), short: '√30 below', why: '25 < 30 < 36: <b>5</b>.' },
      { kind: 'pad', n: 4, max: 1, say: 'Fill in the top.', show: Bs('0.444... = ' + Q + '/9'), short: '0.444...', why: 'One digit repeats: over 9. <b>4/9</b>.' },
      { kind: 'pad', n: 3, max: 2, neg: true, say: 'What is the cube root?', show: Bs('∛27 = ' + Q), short: '∛27', why: '3 × 3 × 3 = 27: <b>3</b>.' },
      { kind: 'pad', n: 6, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('2x + 5 = 17'), short: '2x + 5 = 17', why: '2x = 12. x = <b>6</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: '<em>a² + b² = c²</em>. Square, add, square root.', pic: PIC.scene, alt: PIC.alt, title: 'Your square sukkah', home: 'Check a corner at home with a tape: 3 ft, 4 ft, 5 ft.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g8-pyth9', skill: 'I can find a missing side of a right triangle.', builds: 'Level 8: estimate a square root', grower: { label: 'Measures', slots: 40 }, screens: S }); });
})();
