/* v2/app/g3-math/meas3c.js: Grade 3 Math, Unit 5, Lesson 19, from 1.0 MATH.MEAS.L04.03 ("Perimeter: add every side, all the way around").
   I can find perimeter: add every side, all the way around. Builds on meas3b (area: rows times tiles; area is inside, perimeter is around).
   Story: Zaidy and the boys run string around the garden beds. New kind `pwalk` (core): he taps each side to walk around and add it.
   Big moment: string for three garden beds; a wrong walk says how many sides he added. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-meas0403-today.webp', avi: '/pics/core-f-cast-avi.webp', chaim: '/pics/core-f-cast-chaim.webp', naftali: '/pics/core-f-cast-naftali.webp' };
  var turn = 0;
  var rp = function (w, h) { return [[0, 0], [w, 0], [w, h], [0, h]]; };
  var lp = function (w, h, cw, ch) { return [[0, 0], [w - cw, 0], [w - cw, ch], [w, ch], [w, h], [0, h]]; };   /* an L: a w x h bed with a cw x ch corner cut out at the top right */
  var per = function (pts) { var t = 0; for (var i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; t += Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); } return t; };
  var sides = function (pts) { var o = []; for (var i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; o.push(Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])); } return o; };
  /* a bed drawn with its sides marked (for pick and pad questions) */
  var bed = function (w, h) { var u = Math.min(30, Math.floor(200 / w));
    return '<div style="display:flex;justify-content:center;margin:8px 0"><div style="display:grid;grid-template-columns:auto auto;align-items:center;gap:6px">' +
      '<span></span><b style="text-align:center;color:#2b4f8c">' + w + ' ft</b>' +
      '<b style="color:#2b4f8c">' + h + ' ft</b><div style="width:' + w * u + 'px;height:' + h * u + 'px;background:#e8f3df;border:5px solid #7a5a2a;border-radius:3px"></div></div></div>'; };
  var I = {
    walk: function (pts) { pts = pts || (R(0, 1) ? rp(R(3, 7), R(2, 5)) : lp(R(4, 6), R(3, 5), R(1, 2), R(1, 2))); var n = per(pts);
      return { kind: 'pwalk', pts: pts, n: n, unit: 'ft', say: 'Walk around. How much string?', short: 'walk ' + JSON.stringify(pts),
        why: sides(pts).join(' + ') + ' = <b>' + n + ' feet</b>. Every side, all the way around.' }; },
    rect: function (w, h) { w = w || R(4, 9); h = h || R(2, 6); var n = 2 * (w + h);
      return { kind: 'pad', n: n, say: 'A bed ' + w + ' by ' + h + '. String all around?', show: bed(w, h), short: 'rect ' + w + 'x' + h,
        why: w + ' + ' + h + ' + ' + w + ' + ' + h + ' = <b>' + n + ' feet</b>. Two long sides, two short sides.' }; },
    which: function () { var w = R(4, 7), h = R(2, 4), P = 2 * (w + h), A = w * h, o = [P + ' feet', A + ' feet', (w + h) + ' feet'];
      if (P === A) return I.which();
      o = o.sort(function () { return Math.random() - .5; });
      return { kind: 'pick', say: 'A bed ' + w + ' by ' + h + '. How much string around?', show: bed(w, h), opts: o, right: o.indexOf(P + ' feet'), n: P + ' feet', short: 'which ' + w + 'x' + h,
        why: 'Around: ' + w + ' + ' + h + ' + ' + w + ' + ' + h + ' = <b>' + P + '</b>. ' + w + ' × ' + h + ' is the area inside.' }; },
    miss: function () { var w = R(4, 8), h = R(2, w - 1), P = 2 * (w + h);
      return { kind: 'pad', n: h, say: 'String around: ' + P + ' feet. Long side ' + w + '. Short side?', show: bed(w, '?').replace('>? ft</b>', '><span style="color:#e0452b">?</span> ft</b>'), short: 'miss ' + P + '/' + w,
        why: w + ' + ' + w + ' = ' + 2 * w + '. ' + P + ' − ' + 2 * w + ' = ' + 2 * h + ' for two short sides. Each is <b>' + h + '</b>.' }; },
    same: function () { var a = [[5, 3], [4, 4]], b = [[6, 2], [5, 3]], c = [[6, 3], [5, 5]], p = PV.pick([a, b, c]), sw = R(0, 1), L = sw ? p[1] : p[0], Rr = sw ? p[0] : p[1], x = 2 * (L[0] + L[1]), y = 2 * (Rr[0] + Rr[1]),
        o = ['Bed A needs more', 'Bed B needs more', 'Both need the same'], right = x === y ? 2 : x > y ? 0 : 1;
      return { kind: 'pick', say: 'Which bed needs more string?', show: '<div style="display:flex;gap:18px;justify-content:center;flex-wrap:wrap"><div><p style="text-align:center;margin:0;font-weight:800">Bed A</p>' + bed(L[0], L[1]) + '</div><div><p style="text-align:center;margin:0;font-weight:800">Bed B</p>' + bed(Rr[0], Rr[1]) + '</div></div>',
        opts: o, right: right, n: ['A', 'B', 'same'][right], short: 'same ' + JSON.stringify(p) + sw,
        why: 'A: ' + L[0] + ' + ' + L[1] + ' + ' + L[0] + ' + ' + L[1] + ' = ' + x + '. B: ' + Rr[0] + ' + ' + Rr[1] + ' + ' + Rr[0] + ' + ' + Rr[1] + ' = ' + y + '. <b>' + o[right] + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: walk around', n: 4, gen: function (k) { return [function () { var p = [[4, 2], [5, 3], [3, 3]][turn++ % 3]; return I.walk(rp(p[0], p[1])); }, function () { return I.rect(6, 3); }, I.which, function () { return I.walk(rp(6, 4)); }][k](); } },
    { name: 'Level 2: odd shapes', n: 4, gen: function (k) { return [function () { return I.walk(lp(5, 4, 2, 1)); }, function () { return I.rect(); }, I.same, function () { return I.walk(); }][k](); } },
    { name: 'Level 3: a missing side', n: 4, gen: function (k) { return [I.miss, I.which, I.miss, function () { return I.walk(lp(6, 5, 2, 2)); }][k](); } }
  ];
  var checkSet = function () { return [I.walk(rp(5, 3)), I.rect(7, 2), I.which(), I.walk(lp(5, 4, 2, 2)), I.miss(), I.same()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Zaidy\'s garden', run: function (sc) {
    PV.show(sc, STAGE.say('Zaidy\'s garden beds need a <em>string</em> fence!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A grandfather and boys run string around a vegetable garden between corner stakes"><div class="side">' +
      '<p>The string goes around each bed.</p><p>How much string?</p><p>Not inside. All the way around.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Zaidy\'s garden', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Bed A is 5 by 3. Bed B is 4 by 4. Which needs more string?', show: '<div style="display:flex;gap:18px;justify-content:center;flex-wrap:wrap"><div><p style="text-align:center;margin:0;font-weight:800">Bed A</p>' + bed(5, 3) + '</div><div><p style="text-align:center;margin:0;font-weight:800">Bed B</p>' + bed(4, 4) + '</div></div>',
      opts: ['Bed A needs more', 'Bed B needs more', 'Both need the same'], right: 2, n: 'same',
      why: 'A: 5 + 3 + 5 + 3 = 16. B: 4 + 4 + 4 + 4 = 16. <b>The same!</b>', pay: 'Both 16 feet! Around means add every side.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 15, say: 'Warm-up! A table 5 long, 3 rows. Area?', show: bed(5, 3).replace(/ ft</g, '<'), why: '3 rows of 5: 3 × 5 = <b>15</b> square units.', pay: '15!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 24, say: 'Warm-up! Add the four sides.', show: '<div class="num" style="text-align:center">7 + 5 + 7 + 5 = <span style="color:#e0452b">?</span></div>', why: '7 + 5 = 12. 12 + 12 = <b>24</b>.', pay: '24!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { PV.fb('ok', end, false); PV.next(); } };
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: around', run: function (sc) {
    worked(sc, '<em>Perimeter</em> is the way all around.', bed(5, 3),
      ['Start at a corner.', 'Walk the top: 5. The side: 3.', 'The bottom: 5. The last side: 3.', '5 + 3 + 5 + 3 = 16 feet.'], 'Perimeter: add every side.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: inside or around', run: function (sc) {
    worked(sc, '<em>Area</em> is inside. <em>Perimeter</em> is around.', bed(4, 2),
      ['Inside: 2 rows of 4 tiles.', 'Area: 2 × 4 = 8 square feet.', 'Around: 4 + 2 + 4 + 2.', 'Perimeter: 12 feet of string.'], 'Tiles inside. String around.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: odd shapes', run: function (sc) {
    PV.show(sc, STAGE.say('Odd shapes: walk <em>every</em> side.') + '<p style="font-size:20px">An L-shaped bed has 6 sides. Tap each side once.</p>');
    PV.next('Show me', function () { var it = I.walk(lp(5, 4, 2, 1)); it.say = 'Tap all 6 sides.'; PV.ask(sc, it, 'learn', PV.go); });
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start at a corner. Go all the way around.', false]; var it = I.walk(rp(6, 3)); it.pay = '18 feet!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Around is adding the sides.', true];
    PV.ask(sc, { kind: 'who', say: 'A bed 6 by 6. String all around?', show: bed(6, 6),
      opts: [{ name: 'Avi', say: '36 feet: 6 × 6', pic: PIC.avi }, { name: 'Chaim', say: '24 feet: 4 sides of 6', pic: PIC.chaim }], right: 1,
      why: '6 + 6 + 6 + 6 = <b>24</b>. 6 × 6 = 36 is the area inside.', pay: 'Chaim went around!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Long + short + long + short.', true]; PV.ask(sc, I.rect(7, 3), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Two long sides first.', true]; PV.ask(sc, I.miss(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: string for three garden beds */
  var BD = [['The tomato bed', rp(7, 3)], ['The herb bed', lp(6, 4, 2, 2)], ['The bean bed', rp(5, 5)]], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'String the beds', run: function bigRun(sc) {
    var b = BD[bi]; window.__big = { ask: true }; STAGE.item();
    var it = I.walk(b[1]); it.say = b[0] + '. Walk around it.'; it.pay = b[0] + ': ' + it.n + ' feet of string!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: b[0], slip: it.n + ' feet' }); bi++; if (bi < BD.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="Boys run string around a garden bed" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Three beds need string. Walk around each one.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'String the beds', run: function (sc) {
    var it = I.same(); it.pay = 'Right: ' + it.opts[it.right] + '!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'More string', slip: it.opts[it.right] }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 15 feet of string. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali" style="width:84px;height:84px;border-radius:50%;object-fit:cover"></div>' + bed(5, 3),
      opts: ['He multiplied. That is the area.', 'He forgot to count one short side.', 'He walked around the bed two times.'], right: 0, n: 'area',
      why: '5 × 3 = 15 is inside. Around: 5 + 3 + 5 + 3 = 16.', pay: 'Around: 16 feet!' }, 'learn', function () {
      var it = I.walk(rp(5, 3)); it.say = 'Fix it. Walk around.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'rbuild', L: 6, W: 3, max: 10, n: '6x3', say: 'Build a table 6 long, 3 rows.', why: '6 tiles in each row. 3 rows: 3 × 6 = <b>18</b>.' },
      { kind: 'pad', n: 8, say: 'What is 72 ÷ 9?', show: '<div class="num" style="text-align:center">72 ÷ 9 = <span style="color:#e0452b">?</span></div>', why: '9 × 8 = 72: <b>8</b>.' },
      { kind: 'fcmp', a1: 1, b1: 3, a2: 1, b2: 6, n: '>', say: 'Shade both. Then tap the sign.', why: 'Thirds are bigger pieces than sixths: 1/3 <b>&gt;</b> 1/6.' },
      { kind: 'pad', n: 500, say: 'Round 468 to the nearest hundred.', show: '<div class="num" style="text-align:center">468 → <span style="color:#e0452b">?</span></div>', why: 'Tens digit 6: round up to <b>500</b>.' }
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2e7a3c">Mixed review<span class="lvl">' + (i + 1) + ' of ' + items.length + '</span></p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('Perimeter: <em>every side</em>, all the way around!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="A grandfather and boys run string around a vegetable garden between corner stakes"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your string orders</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home">🏠 <b>At home:</b> walk around a table. Count your steps on each side. Add them!</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ id: 'g3-meas3c', skill: 'I can find perimeter: add every side, all the way around.', grower: { label: 'String laid', slots: 40 }, screens: S }); });
})();
