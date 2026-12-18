/* v2/app/g3-math/times1.js: Grade 3 Math, Unit 1 (times and divide), Lesson 1, from 1.0 MATH.OPS.L04.04 ("Easy times: 0, 1, 2, 5 and 10").
   I can multiply by 0, 1, 2, 5 and 10. Builds on Grade 2 arrays (g2-math num2: rows of the same) and counting by 5s and 10s (g2-math money1).
   Story: the class pushka (real dimes and nickels), then trays for the bake sale. Template: docs/v2-g2-math/LESSON-TEMPLATE.md. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/math-ops-class-pushka.webp', trays: '/pics/core-math-ops0402-today.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var A = function (r, c) { return '<div class="partshow">' + PV.toks(0, { r: r, c: c }) + '</div>'; };
  var rep = function (c, k) { var a = []; for (var i = 0; i < k; i++) a.push(c); return a; };
  var I = {
    dimes: function (lo, hi) { var k = R(lo || 3, hi || 9); return { kind: 'count', coins: rep('d', k), n: k * 10, say: k + ' dimes. How much?', short: k + ' × 10',
      why: k + ' dimes: ' + k + ' × 10 = <b>' + k * 10 + '¢</b>. Times 10 ends in 0.' }; },
    nickels: function (lo, hi) { var k = R(lo || 3, hi || 8); return { kind: 'count', coins: rep('n', k), n: k * 5, say: k + ' nickels. How much?', short: k + ' × 5',
      why: k + ' × 5 = <b>' + k * 5 + '¢</b>. Count by 5s, or half of ' + k + ' × 10.' }; },
    rows: function (r, c) { return { kind: 'pad', act: 'addrows', n: r * c, say: r + ' × ' + c + '. Tap each row.', show: A(r, c), short: r + ' × ' + c,
      why: r + ' rows of ' + c + ': ' + r + ' × ' + c + ' = <b>' + r * c + '</b>.' }; },
    two: function () { var c = R(3, 9); return I.rows(2, c); },
    five: function () { var r = R(2, 6); return I.rows(r, 5); },
    fact: function (a, b) { return { kind: 'pad', n: a * b, say: 'What is ' + a + ' × ' + b + '?', show: '<div class="num" style="text-align:center">' + a + ' × ' + b + ' = <span style="color:#e0452b">?</span></div>', short: a + ' × ' + b,
      why: a === 0 || b === 0 ? 'Zero groups, or groups of zero: <b>0</b>.' : a === 1 ? 'One group of ' + b + ' is just <b>' + b + '</b>.' : b === 1 ? a + ' groups of 1 make <b>' + a + '</b>.' : a === 2 || b === 2 ? 'Times 2 is a double: <b>' + a * b + '</b>.' : a === 10 || b === 10 ? 'Times 10 puts a 0 on the end: <b>' + a * b + '</b>.' : 'Count by 5s: <b>' + a * b + '</b>.' }; },
    easy: function () { var e = PV.pick([0, 1, 2, 5, 10]), o = R(2, 9); return R(0, 1) ? I.fact(e, o) : I.fact(o, e); },
    build: function (r, c) { return { kind: 'arr', r: r, c: c, max: 10, n: r * c, ansText: r + ' × ' + c, say: 'Build ' + r + ' × ' + c + '.', short: 'build ' + r + ' × ' + c,
      why: r + ' rows, ' + c + ' in each row: <b>' + r * c + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: times 10 and 5', n: 4, gen: function (k) { return [I.dimes, I.nickels, I.five, function () { return I.fact(R(2, 9), 10); }][k](); } },
    { name: 'Level 2: times 2, 1 and 0', n: 4, gen: function (k) { return [I.two, function () { return I.fact(1, R(3, 9)); }, function () { return I.fact(R(3, 9), 0); }, function () { return I.build(2, R(3, 8)); }][k](); } },
    { name: 'Level 3: all the easy facts', n: 4, gen: function (k) { return [I.easy, function () { return I.build(PV.pick([2, 5, 10]), R(2, 6)); }, I.easy, I.nickels][k](); } }
  ];
  var checkSet = function () { return [I.fact(R(3, 9), 10), I.fact(5, R(3, 9)), I.fact(2, R(6, 9)), I.fact(R(3, 9), 1), I.fact(0, R(4, 9)), I.dimes(4, 9)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The class pushka', run: function (sc) {
    PV.show(sc, STAGE.say('Our class <em>pushka</em> is filling up!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A rebbe holds the class tzedakah pushka while boys drop in coins"><div class="side">' +
      '<p>Boys drop in dimes and nickels.</p><p>Counting one by one is slow.</p><p>Today: count in <b>groups</b>.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The class pushka', run: function (sc) {
    var it = I.dimes(4, 4); it.say = 'Count the dimes. Tap each one.'; it.pay = '4 dimes make 40¢!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 25, say: 'Warm-up! Count by 5s.', show: '<div class="num" style="text-align:center">5, 10, 15, 20, <span style="color:#e0452b">?</span></div>', why: 'Add 5 each time: <b>25</b>.', pay: '25!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = I.rows(3, 4); it.say = 'Warm-up! Add the rows.'; it.pay = '12 in all!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: times means groups', run: function (sc) {
    worked(sc, '<em>Times</em> means groups of.', A(3, 4), ['3 rows. 4 in each row.', '3 groups of 4.', 'We write <b>3 × 4</b>.', '4 + 4 + 4 = 12. So 3 × 4 = 12.'], '3 × 4 = 12.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: times 10 and 5', run: function (sc) {
    worked(sc, 'Times <em>10</em>, then times <em>5</em>.', '<div class="coins">' + rep('d', 6).map(function (c) { return PV.coin(c); }).join('') + '</div>',
      ['6 dimes. Count by 10s.', '10, 20, 30, 40, 50, 60.', '6 × 10 = 60. Times 10 ends in 0.', 'A nickel is half a dime.', 'So 6 × 5 is half of 60: 30.'], 'Times 5 is half of times 10.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: 2, 1 and 0', run: function (sc) {
    worked(sc, 'Times <em>2</em>, <em>1</em> and <em>0</em>.', A(2, 7), ['2 rows of 7. Times 2 is a double.', '7 + 7 = 14. So 2 × 7 = 14.', 'One group of 7 is just 7.', 'Zero groups of 7 is nothing: 0.'], 'Double, the same, or zero.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['2 rows. 6 in each row.', false]; var it = I.build(2, 6); it.pay = '2 × 6 = 12!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['How many groups are there?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 0 × 8? Who\'s right?', show: '<div class="num" style="text-align:center">0 × 8</div>',
      opts: [{ name: 'Eli', say: '1, because 0 is something', pic: PIC.eli }, { name: 'Chaim', say: '8, because 8 is there', pic: PIC.chaim }, { name: 'Avi', say: '0. No groups at all', pic: PIC.avi }], right: 2,
      why: 'Zero groups of 8 is nothing: <b>0</b>. Eli thought 0 groups still makes 1.', pay: 'Avi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by 5s as you tap.', true]; var it = I.nickels(7, 7); it.pay = '7 × 5 = 35¢!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.rows(4, 5); it.pay = '4 × 5 = 20!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: set out the bake-sale trays (build each order as an array); a wrong tray shows what it holds */
  var ORD = [[4, 5, 'rugelach'], [2, 9, 'cookies'], [10, 3, 'brownies'], [1, 7, 'challah rolls']], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The bake sale', run: function bigRun(sc) {
    var o = ORD[oi]; window.__big = { ask: true }; STAGE.item();
    var it = I.build(o[0], o[1]); it.say = 'Order ' + (oi + 1) + ': ' + o[0] + ' rows of ' + o[1] + ' ' + o[2] + '.'; it.pay = o[0] + ' × ' + o[1] + ' = ' + o[0] * o[1] + ' ' + o[2] + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0] * o[1] + ' ' + o[2], slip: o[0] + ' × ' + o[1] }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      { head: '<div class="guide"><img src="' + PIC.trays + '" alt="Four boys at a table with plates that each hold the same number of cookies" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">Bake sale for tzedakah. Set out each tray.</p></div>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'The bake sale', run: function (sc) {
    var it = I.nickels(9, 9); it.say = 'We sold 9 cookies. 5¢ each. How much?'; it.pay = '45¢ for the pushka!';
    PV.ask(sc, it, 'learn', function () { PV.log.product.push({ who: 'cookie money', slip: '9 × 5 = 45¢' }); PV.go(); });
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 0 × 6 = 6. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">0 × 6 = 6 ?</div></div>',
      opts: ['Zero groups make 0.', 'He forgot to add 1.', '0 × 6 is 60.'], right: 0, n: 'zero groups make 0',
      why: 'No groups of 6 is nothing. 0 × 6 = 0.', pay: 'Zero groups make 0!' }, 'learn', function () {
      var it = I.fact(0, 6); it.say = 'Fix it. What is 0 × 6?'; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      PV.oeAll('odd', 37, 11, 99),
      { kind: 'count', coins: ['q', 'q', 'd', 'n', 'p'], n: 66, say: 'How much money?', why: '25, 50, 60, 65, 66. <b>66¢</b>.' },
      I.five(),
      { kind: 'pad', n: 352, say: 'What is 300 + 50 + 2?', show: '<div class="num" style="text-align:center">300 + 50 + 2 = <span style="color:#e0452b">?</span></div>', why: '3 hundreds, 5 tens, 2 ones: <b>352</b>.' }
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
    PV.show(sc, STAGE.say('Easy facts: <em>0, 1, 2, 5, 10</em>!') +
      '<div class="donepic"><img src="' + PIC.trays + '" alt="Four boys at a table with plates that each hold the same number of cookies"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your bake sale</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> set the table in rows. Say the times fact.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [['/pics/g2m-cookies-cooling-rack.webp', 'Cookies cooling on a rack'], ['/pics/g2m-rugelach-plate.webp', 'A plate of rugelach']], id: 'g3-times1', skill: 'I can multiply by 0, 1, 2, 5 and 10.', builds: 'Arrays, and counting by 5s and 10s', grower: { label: 'Pushka coins', slots: 40 }, screens: S }); });
})();
