/* v2/app/g3-math/times4.js: Grade 3 Math, Unit 1, Lesson 4, from 1.0 MATH.OPS.L04.01 ("Every times fact to 10 × 10").
   I can find every times fact to 10 × 10. Builds on times1-3 (easy facts, doubles, 9s, 5 rows + more).
   Two tools for any hard fact: break it apart (5 rows + the rest, act `split`) and turn it around (8 × 9 = 9 × 8).
   Story: Rebbe's facts chart on the shelf of chumashim. Big moment (new kind `findall`): find every fact that makes 24, 36, 48. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-ops0401-today.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var shuf = function (a) { return a.sort(function () { return Math.random() - .5; }); };
  var I = {
    apart: function (r, c) { r = r || R(6, 9); c = c || R(3, 8); return { kind: 'pad', act: 'split', top: 5, n: r * c, say: r + ' × ' + c + '. Break it apart: 5 rows, then the rest.', show: A(r, c), short: r + ' × ' + c,
      why: '5 × ' + c + ' = ' + 5 * c + '. ' + (r - 5) + ' × ' + c + ' = ' + (r - 5) * c + '. Together: <b>' + r * c + '</b>.' }; },
    turn: function () { var a = R(6, 9), b = R(3, 9); while (b === a) b = R(3, 9); return { kind: 'pad', n: a * b, say: a + ' × ' + b + ' = ' + a * b + '. So ' + b + ' × ' + a + ' = ?',
      show: '<div class="num" style="text-align:center">' + b + ' × ' + a + ' = <span style="color:#e0452b">?</span></div>', short: 'turn ' + a + ' × ' + b, why: 'Turn it around: the answer stays <b>' + a * b + '</b>.' }; },
    fact: function () { var a = R(3, 9), b = R(3, 9); return { kind: 'pad', n: a * b, say: 'What is ' + a + ' × ' + b + '?', show: '<div class="num" style="text-align:center">' + a + ' × ' + b + ' = <span style="color:#e0452b">?</span></div>', short: a + ' × ' + b,
      why: (function () { var m = a === 9 ? b : b === 9 ? a : 0; if (m) return '10 × ' + m + ' = ' + 10 * m + ', less one ' + m + ': <b>' + a * b + '</b>.';
        var big = Math.max(a, b), sm = Math.min(a, b), f = sm > 5 ? 5 : 2; return f + ' × ' + big + ' = ' + f * big + ', and ' + (sm - f) + ' × ' + big + ' = ' + (sm - f) * big + '. Together: <b>' + a * b + '</b>.'; })() }; },
    easy: function () { var e = shuf([[0, R(3, 9)], [1, R(3, 9)], [2, R(3, 9)], [5, R(3, 9)], [10, R(3, 9)]]).slice(0, 3).map(function (p) { return R(0, 1) ? p[0] + ' × ' + p[1] : p[1] + ' × ' + p[0]; }),
        h = shuf([[7, 6], [8, 7], [6, 9], [7, 7], [8, 3]]).slice(0, 3).map(function (p) { return p[0] + ' × ' + p[1]; }), cards = shuf(e.concat(h));
      return { kind: 'findall', cards: cards, find: e, say: 'Tap every fact with an easy rule.', short: 'easy rules', why: 'Easy rules: times 0, 1, 2, 5 and 10. <b>' + e.join(', ') + '</b>.' }; },
    makes: function (N) { var ways = [], all = []; for (var a = 1; a <= 10; a++) for (var b = 1; b <= 10; b++) if (a * b === N && a > 1 && b > 1) ways.push(a + ' × ' + b);
      var find = shuf(ways.slice()).slice(0, Math.min(4, ways.length)), near = [];
      for (var t = 0; near.length < 3 && t < 60; t++) { var x = R(3, 9), y = R(3, 9), s = x + ' × ' + y; if (x * y !== N && Math.abs(x * y - N) <= 8 && near.indexOf(s) < 0) near.push(s); }
      return { kind: 'findall', cards: shuf(find.concat(near)), find: find, say: 'Tap every fact that makes ' + N + '.', short: 'facts for ' + N, why: 'These make ' + N + ': <b>' + find.join(', ') + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: easy rules, turn it around', n: 4, gen: function (k) { return [I.easy, I.turn, I.easy, I.turn][k](); } },
    { name: 'Level 2: break it apart', n: 4, gen: function (k) { return [function () { return I.apart(); }, I.fact, function () { return I.apart(); }, I.turn][k](); } },
    { name: 'Level 3: any fact to 10 × 10', n: 4, gen: function (k) { return [I.fact, function () { return I.makes(PV.pick([12, 18, 24, 36])); }, I.fact, I.fact][k](); } }
  ];
  var checkSet = function () { return [I.fact(), I.fact(), I.turn(), I.fact(), I.makes(PV.pick([16, 18, 30])), I.fact()]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Rebbe\'s chart', run: function (sc) {
    PV.show(sc, STAGE.say('Rebbe has a <em>facts chart</em>. Can we fill it all?') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Two boys point at chumashim standing in neat rows on a long bookshelf"><div class="side">' +
      '<p>Many boys find 7 × 8 hard.</p><p>You know easy facts.</p><p>They can build every hard one.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Rebbe\'s chart', run: function (sc) {
    var it = I.apart(7, 8); it.say = '7 × 8. Tap 5 rows, then the rest.'; it.pay = '40 + 16 = 56!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 54, say: 'Warm-up! What is 9 × 6?', show: '<div class="num" style="text-align:center">9 × 6 = <span style="color:#e0452b">?</span></div>', why: '60 − 6 = <b>54</b>.', pay: '54!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 32, say: 'Warm-up! What is 4 × 8?', show: '<div class="num" style="text-align:center">4 × 8 = <span style="color:#e0452b">?</span></div>', why: 'Double 8 is 16. Double again: <b>32</b>.', pay: '32!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: break it apart', run: function (sc) {
    worked(sc, 'Hard fact? <em>Break it apart</em>.', A(8, 3), ['Yehuda stacks 8 rows of 3 books.', '5 rows first: 5 × 3 = 15.', '3 rows left: 3 × 3 = 9.', '15 + 9 = 24. So 8 × 3 = 24.'], 'Two easy facts make a hard one.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: turn it around', run: function (sc) {
    worked(sc, '<em>Turn it around</em>: same answer.', '<div style="display:flex;gap:30px;justify-content:center;flex-wrap:wrap">' + A(2, 5) + A(5, 2) + '</div>',
      ['2 rows of 5 is 10.', 'Turn it: 5 rows of 2.', 'Still 10 dots.', 'So 8 × 9 = 72 means 9 × 8 = 72.'], 'Turn it around: the answer stays.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: pick a tool', run: function (sc) {
    worked(sc, 'Which <em>tool</em> for which fact?', '<div class="num" style="text-align:center">6 × 7</div>',
      ['Easy rule? 0, 1, 2, 5 or 10: use it.', 'A 9? Times 10, less one group.', 'Else break it apart: 5 × 7 + 1 × 7.', '35 + 7 = 42. So 6 × 7 = 42.'], '6 × 7 = 42.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the 5 blue rows first.', false]; var it = I.apart(6, 8); it.pay = '6 × 8 = 48!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Times is groups, not plus.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 7 × 8? Who\'s right?', show: A(7, 8),
      opts: [{ name: 'Chaim', say: '5 × 8 = 40, 2 × 8 = 16: 56', pic: PIC.chaim }, { name: 'Dovid', say: '7 + 8 = 15', pic: PIC.dovid }, { name: 'Eli', say: '5 × 8 = 40, 2 × 8 = 16: 46', pic: PIC.eli }], right: 0,
      why: 'Break it apart: 40 + 16 = <b>56</b>. Eli added 40 + 16 wrong.', pay: 'Chaim broke it apart!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Turn it around.', true]; PV.ask(sc, I.turn(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look for 0, 1, 2, 5 or 10.', true]; PV.ask(sc, I.easy(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: Rebbe's chart has three empty boxes; find every fact that fills each. A wrong pick shows what he chose */
  var NB = [24, 36, 48, 18], ni = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fill Rebbe\'s chart', run: function bigRun(sc) {
    var N = NB[ni]; window.__big = { ask: true }; STAGE.item();
    var it = I.makes(N); it.say = 'Box ' + (ni + 1) + ': every fact that makes ' + N + '.'; it.pay = 'Box ' + (ni + 1) + ' is full!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'makes ' + N, slip: it.find.join(', ') }); ni++; if (ni < NB.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="Two boys point at chumashim on a long bookshelf" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Rebbe\'s chart has 4 empty boxes.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Fill Rebbe\'s chart', run: function (sc) {
    var it = I.apart(9, 7); it.say = 'The hardest box: 9 × 7. Break it apart.'; it.pay = '63! The chart is done.';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'the hardest box', slip: '9 × 7 = 63' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 7 × 6 = 32. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">5 × 6 + 2 = 32 ?</div></div>',
      opts: ['He added 2, not 2 rows of 6.', 'He should have added 7 more.', 'He got 5 × 6 wrong. It is 35.'], right: 0, n: 'add 2 rows of 6',
      why: 'The rest is 2 rows of 6: 12. 30 + 12 = 42.', pay: 'Add the whole rows!' }, 'learn', function () {
      var it = I.apart(7, 6); it.say = 'Fix it. 7 × 6: tap both parts.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 63, say: 'What is 9 × 7?', show: '<div class="num" style="text-align:center">9 × 7 = <span style="color:#e0452b">?</span></div>', why: '70 − 7 = <b>63</b>.' },
      { kind: 'pad', n: 36, say: 'What is 6 × 6?', show: '<div class="num" style="text-align:center">6 × 6 = <span style="color:#e0452b">?</span></div>', why: '3 × 6 = 18, doubled: <b>36</b>.' },
      { kind: 'count', coins: ['q', 'q', 'q', 'd', 'n'], n: 90, say: 'How much money?', why: '25, 50, 75, 85, 90. <b>90¢</b>.' },
      PV.oeAll('even', 64, 11, 99)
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
    PV.show(sc, STAGE.say('Every fact to <em>10 × 10</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Two boys point at chumashim standing in neat rows on a long bookshelf"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Rebbe\'s chart</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> ask someone for a hard fact. Break it apart out loud.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-classroom-desk-rows.webp', 'Rows of desks in a classroom'], ['/pics/g2m-sticker-sheets.webp', 'Sheets of stickers in rows']], id: 'g3-times4', skill: 'I can find every times fact to 10 × 10.', builds: 'Times facts for 2 to 9', grower: { label: 'Chart boxes', slots: 40 }, screens: S }); });
})();
