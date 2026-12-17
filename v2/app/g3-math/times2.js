/* v2/app/g3-math/times2.js: Grade 3 Math, Unit 1, Lesson 2, from 1.0 MATH.OPS.L04.05 ("Times 3, 4 and 6 from facts you know").
   I can multiply by 3, 4 and 6 from facts I know. Builds on times1 (doubles, times 2) and Grade 2 arrays.
   Story: setting the Shabbos tables at the Abergel home. Times 3 = a double and one more group; times 4 = double, double again; times 6 = times 3, doubled.
   The new act `split` (pv.js) cuts the array into two parts he taps. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/challah-on-shabbos-tray.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var I = {
    three: function (c) { c = c || R(4, 9); return { kind: 'pad', act: 'split', top: 2, n: 3 * c, say: '3 × ' + c + '. Double, then one more.', show: A(3, c), short: '3 × ' + c,
      why: 'Double ' + c + ' is ' + 2 * c + '. One more ' + c + ': <b>' + 3 * c + '</b>.' }; },
    four: function (c) { c = c || R(4, 9); return { kind: 'pad', act: 'split', top: 2, n: 4 * c, say: '4 × ' + c + '. Double, then double again.', show: A(4, c), short: '4 × ' + c,
      why: 'Double ' + c + ' is ' + 2 * c + '. Double again: <b>' + 4 * c + '</b>.' }; },
    six: function (c) { c = c || R(3, 9); return { kind: 'pad', act: 'split', top: 3, n: 6 * c, say: '6 × ' + c + '. Find 3 × ' + c + ', then double.', show: A(6, c), short: '6 × ' + c,
      why: '3 × ' + c + ' is ' + 3 * c + '. Double it: <b>' + 6 * c + '</b>.' }; },
    fact: function (a, b) { var n = a * b, k = a === 3 || b === 3 ? 3 : a === 4 || b === 4 ? 4 : 6, o = k === a ? b : a;
      return { kind: 'pad', n: n, say: 'What is ' + a + ' × ' + b + '?', show: '<div class="num" style="text-align:center">' + a + ' × ' + b + ' = <span style="color:#e0452b">?</span></div>', short: a + ' × ' + b,
        why: k === 3 ? 'Double ' + o + ' is ' + 2 * o + ', plus ' + o + ': <b>' + n + '</b>.' : k === 4 ? 'Double ' + o + ' is ' + 2 * o + ', double again: <b>' + n + '</b>.' : '3 × ' + o + ' is ' + 3 * o + ', doubled: <b>' + n + '</b>.' }; },
    help: function () { var c = R(4, 9), k = PV.pick([3, 4, 6]), slip = PV.pick([10, -10]),
        w = k === 3 ? ['2 × ' + c + ' = ' + 2 * c + ', plus ' + c, 3 * c, 'Double ' + c + ', double again', 4 * c]
          : k === 4 ? ['Double ' + c + ' = ' + 2 * c + ', double again', 4 * c, 'Double ' + c + ' = ' + 2 * c + ', plus 4', 2 * c + 4]
          : ['3 × ' + c + ' = ' + 3 * c + ', then double', 6 * c, '5 × ' + c + ' = ' + 5 * c + ', take away ' + c, 4 * c],
        right = w[0] + ' = ' + w[1], o = [right, w[2] + ' = ' + w[3], w[0] + ' = ' + (w[1] + slip)].sort(function () { return Math.random() - .5; });
      /* every choice shows its work: one has a wrong way, one a wrong sum, so he checks both (MATH-G3-FIX note: no plain pick) */
      return { kind: 'pick', say: k + ' × ' + c + '. Which has no mistake?', show: A(k, c), opts: o, right: o.indexOf(right), n: right, short: 'a way for ' + k + ' × ' + c,
        why: right + '. So ' + k + ' × ' + c + ' = <b>' + k * c + '</b>.' }; },
    build: function (r, c) { return { kind: 'arr', r: r, c: c, max: 10, n: r * c, ansText: r + ' × ' + c, say: 'Build ' + r + ' × ' + c + '.', short: 'build ' + r + ' × ' + c, why: r + ' rows of ' + c + ': <b>' + r * c + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: times 3', n: 4, gen: function (k) { return [function () { return I.three(); }, function () { return I.fact(3, R(4, 9)); }, function () { return I.build(3, R(4, 8)); }, function () { return I.three(); }][k](); } },
    { name: 'Level 2: times 4', n: 4, gen: function (k) { return [function () { return I.four(); }, function () { return I.fact(R(4, 9), 4); }, I.help, function () { return I.four(); }][k](); } },
    { name: 'Level 3: times 6, and all three', n: 4, gen: function (k) { return [function () { return I.six(); }, function () { return I.fact(6, R(4, 9)); }, I.help, function () { return I.fact(PV.pick([3, 4, 6]), R(4, 9)); }][k](); } }
  ];
  var checkSet = function () { return [I.fact(3, R(6, 9)), I.fact(R(6, 9), 4), I.fact(6, R(4, 9)), I.help(), I.fact(4, R(4, 7)), I.fact(R(4, 9), 3)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Shabbos tables', run: function (sc) {
    PV.show(sc, STAGE.say('Guests for <em>Shabbos</em>! Set the tables.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A big braided challah on a silver challah tray, on a dining table"><div class="side">' +
      '<p>Ovadia knows 2 × 7 = 14.</p><p>Abba asks for 3 × 7.</p><p>Can 2 × 7 help?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Shabbos tables', run: function (sc) {
    var it = I.three(7); it.say = '3 rows of 7 rolls. Tap each part.'; it.pay = '14 + 7 = 21 rolls!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 16, say: 'Warm-up! What is 2 × 8?', show: '<div class="num" style="text-align:center">2 × 8 = <span style="color:#e0452b">?</span></div>', why: 'Times 2 is a double: 8 + 8 = <b>16</b>.', pay: '16!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 30, say: 'Warm-up! What is 15 + 15?', show: '<div class="num" style="text-align:center">15 + 15 = <span style="color:#e0452b">?</span></div>', why: 'Double 15: 10 + 10 and 5 + 5. <b>30</b>.', pay: '30!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: times 3', run: function (sc) {
    worked(sc, 'Times <em>3</em>: a double and one more.', A(3, 6), ['3 rows of 6 cups.', 'Cover 2 rows: a double. 6 + 6 = 12.', 'One more row of 6.', '12 + 6 = 18. So 3 × 6 = 18.'], '3 × 6 = 18.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: times 4', run: function (sc) {
    worked(sc, 'Times <em>4</em>: double, then double again.', A(4, 7), ['4 rows of 7 plates.', 'Double 7 is 14.', 'Double 14 is 28.', 'So 4 × 7 = 28.'], '4 × 7 = 28.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: times 6', run: function (sc) {
    worked(sc, 'Times <em>6</em>: times 3, then double.', A(6, 5), ['6 rows of 5 forks.', 'The top half: 3 × 5 = 15.', 'The bottom half is the same: 15.', '15 + 15 = 30. So 6 × 5 = 30.'], '6 × 5 = 30.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the double first.', false]; var it = I.three(8); it.pay = '3 × 8 = 24!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Times means groups, not plus.', true];
    PV.ask(sc, { kind: 'who', say: 'What is 4 × 6? Who\'s right?', show: A(4, 6),
      opts: [{ name: 'Avi', say: 'Double 6 is 12. Double again: 24', pic: PIC.avi }, { name: 'Chaim', say: '10, because 4 + 6 = 10', pic: PIC.chaim }, { name: 'Eli', say: 'Double 6 is 12. Done: 12', pic: PIC.eli }], right: 0,
      why: '4 groups of 6, not 4 plus 6. <b>24</b>. Eli stopped after one double.', pay: 'Avi doubled twice!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the top two rows.', true]; var it = I.four(5); it.pay = '4 × 5 = 20!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.six(4); it.pay = '6 × 4 = 24!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: set three tables as arrays (rolls, cups, chairs); a wrong table shows what it holds */
  var TB = [[3, 8, 'challah rolls'], [4, 9, 'cups'], [6, 6, 'chairs'], [6, 8, 'napkins']], ti = 0;
  S.push({ id: 'big', sec: 'build', label: 'Set the tables', run: function bigRun(sc) {
    var t = TB[ti]; window.__big = { ask: true }; STAGE.item();
    var it = I.build(t[0], t[1]); it.say = 'Table ' + (ti + 1) + ': ' + t[0] + ' rows of ' + t[1] + ' ' + t[2] + '.'; it.pay = t[0] + ' × ' + t[1] + ' = ' + t[0] * t[1] + ' ' + t[2] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: t[0] * t[1] + ' ' + t[2], slip: t[0] + ' × ' + t[1] }); ti++; if (ti < TB.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.scene + '" alt="A braided challah on a silver tray" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Guests are coming. Set each table.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Set the tables', run: function (sc) {
    var it = I.six(7); it.say = '6 trays of 7 cookies. How many?'; it.pay = '42 cookies for dessert!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: '42 cookies', slip: '6 × 7' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says 6 × 7 = 13. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">6 × 7 = 13 ?</div></div>',
      opts: ['He added 6 + 7. Times is groups.', 'He forgot to carry the ten over.', 'He put 6 and 7 side by side.'], right: 0, n: 'he added',
      why: '6 + 7 is 13. But 6 × 7 means 6 groups of 7.', pay: 'Times means groups!' }, 'learn', function () {
      var it = I.six(7); it.say = 'Fix it. 6 × 7: tap each part.'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'pad', n: 45, say: 'What is 9 × 5?', show: '<div class="num" style="text-align:center">9 × 5 = <span style="color:#e0452b">?</span></div>', why: 'Half of 9 × 10 = 90: <b>45</b>.' },
      { kind: 'count', coins: ['d', 'd', 'd', 'd', 'd', 'd', 'd'], n: 70, say: '7 dimes. How much?', why: '7 × 10 = <b>70¢</b>.' },
      I.three(),
      { kind: 'pad', n: 83, say: 'What is 47 + 36?', show: '<div class="num" style="text-align:center">47 + 36 = <span style="color:#e0452b">?</span></div>', why: '7 + 6 = 13: trade for a ten. 40 + 30 + 10 + 3 = <b>83</b>.' }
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
    PV.show(sc, STAGE.say('Times <em>3, 4 and 6</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="A big braided challah on a silver challah tray, on a dining table"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your Shabbos tables</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> count the cups on your Shabbos table in rows. Say the times fact.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-rows-folding-chairs.webp', 'Rows of folding chairs', 'chairs'], ['/pics/g2m-cookies-cooling-rack.webp', 'Cookies cooling on a rack', 'cookies'], ['/pics/challah-on-shabbos-tray.webp', 'A challah on a Shabbos table']], id: 'g3-times2', skill: 'I can multiply by 3, 4 and 6 from facts I know.', builds: 'Times 0, 1, 2, 5 and 10', grower: { label: 'Places set', slots: 40 }, screens: S }); });
})();
