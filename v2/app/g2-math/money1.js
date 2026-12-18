/* v2/app/g2-math/money1.js: Grade 2 Math, Unit 4 (measurement), Lesson 1, from 1.0 MATH.MEAS (Grade 2 "I can count coins and make change").
   I can count coins: quarters, dimes, nickels and pennies. Builds on Unit 2 (add within 100) and skip counting by 5s and 10s.
   Story: the class tzedakah pushka is opened on Friday. Coins are drawn as clean value tokens (the math model); scenes come from the library.
   Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, CV = PV.CV;
  var PIC = { scene: '/pics/math-ops-class-pushka.webp', dimes: '/pics/core-math-frac0504-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var big = function (s) { return '<div class="num" style="text-align:center;font-size:44px">' + s + '</div>'; };
  var order = ['q', 'd', 'n', 'p'];
  var sortc = function (cs) { return cs.slice().sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); }); };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* a handful of coins worth 11-99 cents with at least 2 kinds; quarters only when q is true */
  var hand = function (q) { for (;;) { var cs = [], k; for (k = q ? R(1, 3) : 0; k > 0; k--) cs.push('q'); for (k = R(0, 4); k > 0; k--) cs.push('d'); for (k = R(0, 3); k > 0; k--) cs.push('n'); for (k = R(0, 4); k > 0; k--) cs.push('p');
    var t = PV.csum(cs), kinds = order.filter(function (c) { return cs.indexOf(c) >= 0; }).length; if (t >= 11 && t <= 99 && kinds >= 2 && cs.length <= 9) return cs; } };
  var why = function (cs) { var s = sortc(cs), run = 0; return 'Biggest first: ' + s.map(function (c) { run += CV[c]; return run; }).join(', ') + '. <b>' + run + '¢</b>.'; };
  var I = {
    count: function (cs, mix) { var show = mix ? shuffle(cs.slice()) : sortc(cs); return { kind: 'count', coins: show, n: PV.csum(cs), short: sortc(cs).map(function (c) { return CV[c] + '¢'; }).join(' '), why: why(cs) }; },
    make: function (n) { var f = PV.fewest(n); return { kind: 'pay', n: n, say: 'Make <em>' + n + '¢</em>.', short: 'make ' + n, why: 'One way: ' + f.map(function (c) { return CV[c] + '¢'; }).join(' + ') + ' = <b>' + n + '¢</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: dimes, nickels, pennies', n: 4, gen: function (k) { return I.count(hand(false), k > 1); } },
    { name: 'Level 2: with quarters', n: 4, gen: function (k) { return I.count(hand(true), k % 2 === 1); } },
    { name: 'Level 3: make an amount', n: 4, gen: function (k) { return k % 2 ? I.count(hand(true), true) : I.make(R(26, 95)); } }
  ];
  var checkSet = function () { return [I.count(hand(false), true), I.count(hand(true), true), I.make(R(31, 89)), I.count(hand(true), true), I.make(R(41, 95)), I.count(hand(true), true)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The pushka', run: function (sc) {
    PV.show(sc, STAGE.say('Friday! We open the <em>pushka</em>.') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="A rebbe holds the class tzedakah pushka while boys drop in coins"><div class="side">' +
      '<p>The class gave tzedakah all week.</p><p>Now we count it.</p><p>How much is inside?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The pushka', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Count by 10s. What comes next?', show: '<div class="num" style="text-align:center">10, 20, 30, ?</div>', opts: ['40', '31', '50'], right: 0, n: '40', why: 'Count by 10s: 10, 20, 30, <b>40</b>. Dimes count by 10s!', pay: '40! You can count by 10s.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 25, say: 'Warm-up! Count by 5s.', show: big('5, 10, 15, 20, <span style="color:#e0452b">?</span>'), why: '5 more than 20 is <b>25</b>.', pay: '25!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 70, say: 'Warm-up! Count by 10s.', show: big('40, 50, 60, <span style="color:#e0452b">?</span>'), why: '10 more than 60 is <b>70</b>.', pay: '70!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, frames, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div class="coins" id="wc"></div><div class="runline" id="wr"></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { var f = frames[Math.min(k, frames.length - 1)]; PV.$('#wc').innerHTML = f[0].map(function (c, i) { return PV.coin(c, 'tabindex="-1"' + (f[2] != null && f[2] <= i ? ' style="opacity:.35"' : '')); }).join(''); PV.$('#wr').innerHTML = f[1]; };
    draw();
    var more = function () { k++; draw(); var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: meet the coins', run: function (sc) {
    var all = ['q', 'd', 'n', 'p'];
    worked(sc, 'Meet the <em>coins</em>.', [[all, ''], [all, 'penny: 1¢'], [all, 'nickel: 5¢'], [all, 'dime: 10¢'], [all, 'quarter: 25¢']],
      ['The penny is 1 cent.', 'The nickel is 5 cents.', 'The dime is small. But it is 10 cents!', 'The quarter is 25 cents.'], 'Size does not tell the worth. Know the coin!');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: count on', run: function (sc) {
    var cs = ['q', 'd', 'n', 'p', 'p'];
    worked(sc, 'Watch me count <em>biggest first</em>.', [[cs, '', 0], [cs, '25', 1], [cs, '25 → 35', 2], [cs, '25 → 35 → 40', 3], [cs, '25 → 35 → 40 → 41 → 42¢', 5]],
      ['Start with the quarter: 25.', 'A dime: count on 10. 35.', 'A nickel: count on 5. 40.', 'Two pennies: 41, 42. <b>42¢</b>.'], '25 + 10 + 5 + 1 + 1 = 42¢');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: quarters', run: function (sc) {
    var cs = ['q', 'q', 'q', 'q'];
    worked(sc, 'Quarters count <em>25, 50, 75</em>.', [[cs, '', 0], [cs, '25 → 50', 2], [cs, '25 → 50 → 75', 3], [cs, '25 → 50 → 75 → 100¢', 4]],
      ['Two quarters: 25, 50.', 'Three quarters: 75.', 'Four quarters: 100¢. That is one dollar!'], '4 quarters = 100¢ = $1');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'count', coins: ['d', 'd', 'd', 'n', 'p', 'p', 'p'], n: 38, say: 'Count on: 10, 20, 30 ...', why: '10, 20, 30, 35, 36, 37, 38. <b>38¢</b>.', pay: '38¢!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['A dime is 10¢. A nickel is 5¢.', true];
    PV.ask(sc, { kind: 'who', say: '3 dimes or 4 nickels. Which is more?', show: '<div class="coins">' + ['d', 'd', 'd'].map(function (c) { return PV.coin(c, 'tabindex="-1"'); }).join('') + '<b style="font-size:30px;margin:0 14px">or</b>' + ['n', 'n', 'n', 'n'].map(function (c) { return PV.coin(c, 'tabindex="-1"'); }).join('') + '</div>',
      opts: [{ name: 'Avi', say: '3 dimes', pic: PIC.avi }, { name: 'Chaim', say: '4 nickels', pic: PIC.chaim }, { name: 'Eli', say: 'The same: 7 coins', pic: PIC.eli }], right: 0,
      why: 'More coins is not more money! 3 dimes = 30¢. 4 nickels = 20¢. Eli counted the coins, not the cents.', pay: 'Avi counted the cents: 30¢.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Start with the quarter. Then dimes.', true]; var it = I.count(['q', 'd', 'd', 'n', 'n', 'p'], true); it.say = 'Mixed up! Find the biggest first.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = I.make(47); it.say = 'Make <em>47¢</em>. Try a quarter first.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five envelopes that differ: a quarter and dimes, every coin, quarters only, pennies too, nickels and pennies */
  var ENV = [[45, 'Hatzolah'], [72, 'Tomchei Shabbos'], [90, 'Yeshiva'], [31, 'Bikur Cholim'], [56, 'The shul']], ei = 0;
  S.push({ id: 'big', sec: 'build', label: 'Tzedakah envelopes', run: function bigRun(sc) {
    var e = ENV[ei], it = I.make(e[0]); it.say = 'Put <em>' + e[0] + '¢</em> in the ' + e[1] + ' envelope.'; it.pay = e[1] + ' gets ' + e[0] + '¢!';
    PV.ask(sc, it, 'learn', function (ok, x, ans) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: e[1], slip: e[0] + '¢' }); ei++; if (ei < ENV.length) bigRun(sc); else PV.go(); },
      { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Envelope ' + (ei + 1) + ' of ' + ENV.length + '</p>' });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Tzedakah envelopes', run: function (sc) {
    var it = I.make(36); it.fewest = true; it.say = 'Make <em>36¢</em> with the fewest coins.'; it.why = 'A quarter, a dime, a penny: 3 coins make <b>36¢</b>.'; it.pay = '3 coins! The fewest.';
    PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali says this is 4¢. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.naftali + '" alt="Naftali"><div class="coins">' + ['q', 'd', 'n', 'p'].map(function (c) { return PV.coin(c, 'tabindex="-1"'); }).join('') + '</div></div>',
      opts: ['He counted coins, not cents.', 'He forgot the penny.', 'He counted the quarter twice.'], right: 0, n: 'counted coins',
      why: '4 coins is not 4 cents. Each coin has its own worth: 25, 10, 5, 1.', pay: 'Count the cents, not the coins!' }, 'learn', function () {
      PV.ask(sc, { kind: 'count', coins: ['q', 'd', 'n', 'p'], n: 41, say: 'Fix it. How much is it?', why: '25, 35, 40, 41. <b>41¢</b>.', pay: '41¢!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(31, 89), b = R(11, a - 10); while (a % 10 >= b % 10) { a = R(31, 89); b = R(11, a - 10); }
    var p = [R(25, 47), R(15, 49)];
    var items = [
      { kind: 'sum', n: p[0] + p[1], places: 2, say: 'Add them.', show: big(p[0] + ' + ' + p[1]) },
      { kind: 'story', lines: ['Eli has ' + a + ' stickers.', 'He gives ' + b + ' away.', 'How many are <b>left</b>?'], op: '-', a: a, b: b, n: a - b, whyOp: 'Some went away: <b>take away</b>.', why: a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' },
      { kind: 'jump', n: 245 + 100, say: 'What is <em>100 more</em> than 245?', show: big('245 + 100'), why: 'One more box: only the hundreds change. <b>345</b>.' },
      I.count(hand(true), true)
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of 4</p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('I can count <em>coins</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="The class tzedakah pushka"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your tzedakah envelopes</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> count the coins in your pushka with a parent.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/math-ops-class-pushka.webp', 'Boys drop coins into the class pushka'], ['/pics/dollar-bills-and-coins.webp', 'Dollar bills with coins on top']], id: 'g2-money1', skill: 'I can count coins: quarters, dimes, nickels and pennies.', builds: 'Counting by 5s and 10s', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
