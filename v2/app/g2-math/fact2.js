/* v2/app/g2-math/fact2.js: Level 2 Math, take-away facts: think addition (MATH.OPS.L03.03, the Grade 2 gap row "Facts: count back, think addition, fact families").
   I can take away facts to 20: count back a little, or think addition. Builds on fact1 (add facts the fast way) and Level 1 count back (g1-math/cback).
   One right way per item: count back = taking away 1, 2 or 3; use a double = 14 − 7 (7 + 7 = 14); think addition = taking away 5 or more, not a double (13 − 8: 8 + ? = 13).
   Fact family: three numbers, four facts (8, 5, 13). Story: the craft-stick bridge snaps; the crew counts what is left and rebuilds.
   Game half: The Sky Bridges A7, S1, S2, FX (games/half.js). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  var PIC = { scene: '/pics/g4-bridge-c4.webp', alt: 'The craft-stick bridge snaps at one end and sand sprays from the tipped bucket',
    end: '/pics/g4-bridge-cover.webp', endAlt: 'The boys and the grown-ups lean around the long craft-stick bridge, whole again',
    chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var HPIC = [['/pics/g4-bridge-c5b.webp', 'Binyamin holds up a broken corner of the bridge'],
    ['/pics/g4-bridge-c6.webp', 'Avrumi reads from his notebook beside the half-built bridge'],
    ['/pics/g4-bridge-c7b.webp', 'Zeidy Yusupov tells a story with his hands'],
    ['/pics/g4-bridge-c8b.webp', 'Two bridge pieces rest between stacks of books'],
    ['/pics/g4-bridge-c10.webp', 'Zeidy Yusupov and Binyamin smile over a chessboard']];
  var WAYS = ['Count back', 'Think addition', 'Use a double'];
  /* a take-away fact: c − b with c 11-20. small: b is 1-3 (count back); big: b is 5-9 and the answer 2-9 (think addition) */
  var small = function () { var c = R(11, 20), b = R(1, 3); return [c, b]; };
  var big = function () { for (;;) { var b = R(5, 9), a = R(3, 9); if (a !== b && a + b >= 11) return [a + b, b]; } };
  var dbl = function () { var b = R(5, 9); return [2 * b, b]; };   /* 14 − 7: the double 7 + 7 */
  var why = function (p) { var c = p[0], b = p[1], d = c - b;
    if (c === 2 * b) return 'A double: ' + b + ' + ' + b + ' = ' + c + '. So ' + c + ' − ' + b + ' = <b>' + b + '</b>.';
    if (b <= 3) { var s = []; for (var i = 1; i <= b; i++) s.push(c - i); return 'Do not say ' + c + '. Count back ' + b + ': ' + s.join(', ') + '. <b>' + d + '</b>.'; }
    return 'Think addition: ' + b + ' + ? = ' + c + '. ' + b + ' + ' + d + ' = ' + c + '. So <b>' + d + '</b>.'; };
  var I = {
    sub: function (p) { p = p || [small, big, big, dbl][R(0, 3)](); return { kind: 'pad', n: p[0] - p[1], max: 2, say: 'Take away. Use a fast way.', show: BG(p[0] + ' − ' + p[1] + ' = ?'), short: p[0] + ' − ' + p[1], why: why(p) }; },
    back: function (p) { p = p || small(); return { kind: 'nline', from: p[0], by: -p[1], max: 20, say: 'Hop back ' + p[1] + ' from ' + p[0] + '.', short: p[0] + ' − ' + p[1], why: why(p) }; },
    /* think addition: which addition helps? then answer */
    think: function (p) { p = p || big(); var c = p[0], b = p[1];
      var it = { kind: 'pick', say: c + ' − ' + b + '. Which addition helps?', show: BG(c + ' − ' + b), opts: [b + ' + ? = ' + c, c + ' + ' + b + ' = ?', b + ' + ' + c + ' = ?'], right: 0, n: b + ' + ? = ' + c, short: 'think ' + c + ' − ' + b,
        why: 'Take away ' + b + ' from ' + c + ': ask ' + b + ' + what makes ' + c + '.' };
      it.then = { kind: 'pad', n: c - b, max: 2, say: 'Now find it.', show: BG(b + ' + ? = ' + c), short: b + ' + ? = ' + c, why: why(p) }; return it; },
    /* missing number in an addition */
    miss: function (p) { p = p || big(); var c = p[0], b = p[1]; return { kind: 'pad', n: c - b, max: 2, say: 'What number is missing?', show: BG(b + ' + ? = ' + c), short: b + ' + ? = ' + c, why: b + ' + ' + (c - b) + ' = ' + c + '. <b>' + (c - b) + '</b>.' }; },
    /* which way is fastest? one right way per item */
    way: function (w0) { var w = w0 == null ? R(0, 2) : w0, p = [small, big, dbl][w](); return { kind: 'pick', keep: true, say: 'Which way is fastest?', show: BG(p[0] + ' − ' + p[1]), opts: WAYS.slice(), right: w, n: WAYS[w], short: 'way ' + p[0] + ' − ' + p[1],
      why: [p[1] + ' is small: <b>count back</b>.', p[1] + ' is big. Counting back is slow: <b>think addition</b>.', p[1] + ' + ' + p[1] + ' = ' + p[0] + ': <b>use the double</b>.'][w] }; },
    /* fact family: tap every fact that belongs (4 right, 1 that uses the numbers wrong) */
    fam: function (t) { t = t || (function () { var p = big(); return [p[1], p[0] - p[1], p[0]]; })(); var a = t[0], b = t[1], c = t[2];
      var f = [a + ' + ' + b + ' = ' + c, b + ' + ' + a + ' = ' + c, c + ' − ' + a + ' = ' + b, c + ' − ' + b + ' = ' + a], bad = PV.pick([a + ' − ' + b + ' = ' + c, c + ' + ' + a + ' = ' + b, a + ' − ' + c + ' = ' + b]);
      return { kind: 'findall', say: 'Tap every fact in the family.', show: BG(a + ', ' + b + ', ' + c), cards: f.concat([bad]).sort(function () { return Math.random() - .5; }), find: f, n: f.join('; '), short: 'family ' + a + ', ' + b + ', ' + c,
        why: 'Two adds and two take-aways, all with ' + a + ', ' + b + ' and ' + c + '. ' + bad + ' is not true.' }; }
  };
  var LEVELS = [   /* the way questions pick count back, think addition or a double at random (MISTAKES 3d) */
    { name: 'Level 1: count back a little', n: 6, gen: function (k) { return [I.back, function () { return I.sub(small()); }, function () { return I.way(R(0, 2)); }, I.back, I.miss, function () { return I.sub(small()); }][k](); } },
    { name: 'Level 2: think addition', n: 6, gen: function (k) { return [I.think, I.miss, function () { return I.sub(big()); }, I.fam, function () { return I.way(R(0, 2)); }, function () { return I.sub(big()); }][k](); } },
    { name: 'Level 3: fact families', n: 6, gen: function (k) { return [I.fam, I.sub, I.miss, function () { return I.way(R(0, 2)); }, I.sub, I.sub][k](); } }
  ];
  var checkSet = function () { var w = R(0, 2); return [I.sub(small()), I.way(w), I.fam(), I.way((w + R(1, 2)) % 3), I.sub(dbl()), I.sub(big())]; };   /* each way is the answer once in practice and two in the check (MISTAKES 47) */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Snap!', run: function (sc) {
    PV.show(sc, STAGE.say('<em>Snap!</em> The bridge broke.') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>One end had 13 sticks.</p><p>8 of them snapped.</p><p>How many are still good?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Snap!', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which helps you find 13 − 8?', show: BG('13 − 8'), opts: ['8 + ? = 13', '13 + 8 = ?', 'Count all from 1 to 13'], right: 0, n: '8 + ? = 13',
      why: '8 and what make 13? 8 + 5 = 13. So <b>5</b> are still good.', pay: 'Think addition!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 13, max: 2, say: 'Warm-up! Make a ten: 8 + 5.', show: BG('8 + 5 = ?'), short: '8 + 5', why: '8 + 2 = 10. 3 more: <b>13</b>.', pay: '13!' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, I.back([12, 2]), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: count back', run: function (sc) {
    G4.worked(sc, 'Watch me do <em>14 − 2</em>.', BG('14 − 2'), ['2 is small. I will count back.', 'Do not say 14. Say 13, 12.', '14 − 2 = <b>12</b>.'], '14 − 2 = 12');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: think addition', run: function (sc) {
    G4.worked(sc, 'Now <em>13 − 8</em>.', [BG('13 − 8'), BG('8 + ? = 13'), BG('8 + 5 = 13')],
      ['8 is big. Counting back 8 is slow.', 'Think addition: 8 and what make 13?', '8 + 2 = 10, and 3 more: 5. So 13 − 8 = <b>5</b>.'], '13 − 8 = 5, because 8 + 5 = 13');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: fact families', run: function (sc) {
    G4.worked(sc, 'Three numbers: <em>8, 5, 13</em>.', BG('8, 5, 13'), ['Add the parts: 8 + 5 = 13.', 'Turn them around: 5 + 8 = 13.', 'Take one part away: 13 − 8 = 5.', 'Take the other away: 13 − 5 = 8.'], 'One family, four facts.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: pick the way', run: function (sc) {
    G4.worked(sc, 'Look first. Then <em>pick</em> the way.', BG(['15 − 2', '13 − 8', '14 − 7'].map(function (x) { return '<span style="white-space:nowrap;margin:0 10px">' + x + '</span>'; }).join(' ')),
      ['15 − 2: 2 is small. <b>Count back</b>.', '13 − 8: 8 is big. <b>Think addition</b>.', '14 − 7: 7 + 7 = 14. <b>Use a double</b>.'], 'Look, pick, then take away.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which number is the whole?', true]; PV.ask(sc, I.think([15, 9]), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Take away leaves less than 16.', true];
    PV.ask(sc, { kind: 'who', say: '16 − 9. Who\'s right?', show: BG('16 − 9'),
      opts: [{ name: 'Avi', say: '25, because 16 + 9 = 25', pic: PIC.avi }, { name: 'Eli', say: '6, because 9 + 6 = 16', pic: PIC.eli }, { name: 'Chaim', say: '7, because 9 + 7 = 16', pic: PIC.chaim }], right: 2,
      why: 'Avi added. Take away means less is left. Think 9 + ? = 16: <b>7</b>. Eli: 9 + 6 is 15, not 16.', pay: 'Chaim thought addition!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Do not count the number you start on.', true]; PV.ask(sc, I.back([17, 3]), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Every fact uses all three numbers.', true]; PV.ask(sc, I.fam([9, 6, 15]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five fact-family houses: tap the four facts, then fill the missing part */
  var HS = [[8, 5, 13], [9, 6, 15], [7, 4, 11], [6, 8, 14], [9, 8, 17]], hi = 0, hst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Rebuild the bridge', run: function bigRun(sc) {
    var t = HS[hi], hd = G4.bigHead(HPIC[hi][0], HPIC[hi][1], 'House ' + (hi + 1) + ' of 5.'); window.__big = { ask: true }; STAGE.item();
    if (hst === 0) {
      var it = I.fam(t); it.say = 'House ' + (hi + 1) + ': tap every fact in the family.';
      PV.ask(sc, it, 'learn', function (ok) { if (ok) hst = 1; bigRun(sc); }, hd); return;
    }
    PV.ask(sc, { kind: 'pad', n: t[1], max: 2, say: 'House ' + (hi + 1) + ': what is missing?', show: BG(t[2] + ' − ' + t[0] + ' = ?'), short: t[2] + ' − ' + t[0], why: why([t[2], t[0]]), pay: 'House ' + (hi + 1) + ' is done!' }, 'learn', function (ok) {
      if (!ok) { bigRun(sc); return; }
      PV.log.product.push({ who: 'House ' + (hi + 1), slip: t[0] + ', ' + t[1] + ', ' + t[2] }); hi++; hst = 0; if (hi < HS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 12 − 3 = 10. What went wrong?', show: G4.oopsShow(PIC.naftali, 'Naftali', '12, 11, 10'),
      opts: ['He counted 12, the number he started on.', 'He took away 4, not 3.', 'He added 3 instead of taking away.'], right: 0, n: 'counted the start',
      why: 'Do not say the start. Count back 3: 11, 10, 9.', pay: 'Start counting after 12!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 9, max: 2, say: 'Fix it. What is 12 − 3?', show: BG('12 − 3 = ?'), short: '12 − 3', why: why([12, 3]), pay: '9!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(21, 45), b = R(11, 39), d = R(6, 8);
    G4.mixed(sc, [
      { kind: 'sum', n: a + b, places: 2, say: 'Add them.', show: BG(a + ' + ' + b), why: a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' },
      { kind: 'pad', n: 2 * d + 1, max: 2, say: 'Add. Use a fast way.', show: BG(d + ' + ' + (d + 1) + ' = ?'), short: d + ' + ' + (d + 1), why: 'Double + 1: ' + d + ' + ' + d + ' = ' + (2 * d) + '. One more: <b>' + (2 * d + 1) + '</b>.' },
      I.miss(),
      I.sub(big())
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can take away by <em>thinking addition</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Your fact-family houses', home: 'Pick three numbers that make a family, like 6, 7, 13. Say all four facts.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]].concat(HPIC), id: 'g2-fact2', game: { game: 'sky-bridges', skill: 'MATH.OPS.L03.03', lv: 'A7,S1,S2,FX' }, skill: 'I can take away facts to 20 by counting back or thinking addition.', builds: 'Add facts to 20: the fast way (fact1)', grower: { label: 'Stick pile', slots: 40 }, screens: S }); });
})();
