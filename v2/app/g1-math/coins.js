/* v2/app/g1-math/coins.js: Level 1 Math, Lesson 21: pennies, nickels and dimes (MATH.MEAS.L02.03 coins; the Grade 2 practice-book order: coins, then 1 dollar and making change at Level 2, g2-math/money1).
   I can count pennies, nickels and dimes. Builds on Lesson 4 (count by tens to 100) and Lesson 17 (10 more).
   Story: Abba's bakery; Shmuli pays for rolls and rugelach, and the change goes in the tzedakah pushka.
   Models: the coins themselves (count: tap each coin to count on, biggest first; pay: tap coins into the tray).
   The mistake taught head-on: counting coins, not cents (4 coins are not 4 cents).
   Big moment: five bakery orders, he pays each one. Shared pieces: g4.js, g1m.js. */
(function () {
  var R = G1M.rnd, BG = G1M.big, BANK = ['d', 'n', 'p'], CV = PV.CV, CN = PV.CN;
  var PIC = { scene: '/pics/g1-hop-p4.webp', alt: 'Shmuli peeks into a big paper bag of flour while Abba searches his coat pocket behind him',
    cover: '/pics/g1-hop-p1.webp', coverAlt: 'Shmuli sits on a flour sack in the bakery, hugging Hop the bunny and smiling',
    end: '/pics/math-ops-class-pushka.webp', endAlt: 'A rebbe holds the class tzedakah pushka while boys drop in coins',
    dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp' };
  var sum = function (cs) { return cs.reduce(function (t, c) { return t + CV[c]; }, 0); };
  var runs = function (cs) { var t = 0; return cs.map(function (c) { t += CV[c]; return t; }).join(', '); };
  /* a handful of dimes, nickels and pennies, biggest first */
  var hand = function (maxD) { var d = R(0, maxD), n = R(0, 2), p = R(1, 4); if (!d && !n) d = 1;
    var cs = []; for (var i = 0; i < d; i++) cs.push('d'); for (i = 0; i < n; i++) cs.push('n'); for (i = 0; i < p; i++) cs.push('p'); return cs; };
  var count = function (cs, say) { var t = sum(cs); return { kind: 'count', coins: cs, n: t, say: say || 'How much money? Count on.', short: cs.join('') + ' = ' + t, why: 'Biggest first: ' + runs(cs) + '. <b>' + t + '¢</b>.' }; };
  var pay = function (n, say) { var f = PV.fewest(n); return { kind: 'pay', bank: BANK, n: n, say: say || 'Make <em>' + n + '¢</em>.', short: 'make ' + n, why: 'One way: ' + f.map(function (c) { return CV[c] + '¢'; }).join(' + ') + ' = <b>' + n + '¢</b>.' }; };
  /* the coin with no price tag: the worth is what he must know (L1-MATH-F review) */
  var bare = function (c) { return PV.coin(c).replace(/<span>[^<]*<\/span>/, '').replace(/ aria-label="[^"]*"/, ' aria-label="a ' + CN[c] + '"'); };
  /* how much is one coin worth? (each coin is the answer in practice and the check: MISTAKES 47) */
  var one = function (c) { return { kind: 'pad', n: CV[c], max: 2, say: 'How many cents is a ' + CN[c] + '?', show: '<div class="coins" style="pointer-events:none">' + bare(c) + '</div>', short: CN[c],
    why: 'A ' + CN[c] + ' is <b>' + CV[c] + '¢</b>.' }; };
  /* which is more? two handfuls, named (at 390 they stack top and bottom, so never 'left' and 'right': L1-MATH-F review) */
  var OPTS = ['Shmuli', 'Eli', 'The same'];
  var two = function (a, b) { var g = function (who, cs) { return '<div class="g1-hand"><i>' + who + '</i><div class="coins" style="pointer-events:none">' + cs.map(function (c) { return PV.coin(c); }).join('') + '</div></div>'; };
    return '<div class="g1-sum">' + g('Shmuli', a) + '<b>or</b>' + g('Eli', b) + '</div>'; };
  var more = function (k) { var a = hand(3), b = hand(3), x = sum(a), y = sum(b); if (x === y) b.push('p'), y++;
    if ((k === 0) !== (x > y)) { var tc = a; a = b; b = tc; tc = x; x = y; y = tc; }
    return { kind: 'pick', keep: true, say: 'Who has more money?', show: two(a, b),
      opts: OPTS, right: k, n: OPTS[k], short: x + '¢ or ' + y + '¢', why: 'Shmuli has ' + x + '¢. Eli has ' + y + '¢. <b>' + OPTS[k] + '</b> has more.' }; };
  /* the same amount, made with different coins (never two copies of one handful: MISTAKES 32); a few shapes, so it is never one look-up */
  var SAME = [[['n', 'n'], ['d']], [['n', 'p', 'p', 'p', 'p', 'p'], ['d']], [['d', 'd'], ['n', 'n', 'n', 'n']], [['d', 'n'], ['n', 'n', 'n']], [['d', 'p', 'p'], ['n', 'n', 'p', 'p']], [['d', 'd', 'n'], ['d', 'n', 'n', 'n']]];
  var same = function () { var s = SAME[R(0, SAME.length - 1)], a = s[0], b = s[1]; if (R(0, 1)) { a = s[1]; b = s[0]; } var x = sum(a);
    return { kind: 'pick', keep: true, say: 'Who has more money?', show: two(a, b),
      opts: OPTS, right: 2, n: OPTS[2], short: 'same ' + x, why: 'Shmuli has ' + x + '¢. Eli has ' + x + '¢. They have <b>the same</b>.' }; };
  var I = { c1: function () { return count(hand(2)); }, c2: function () { return count(hand(4)); }, p1: function () { return pay(R(6, 19)); }, p2: function () { return pay(R(21, 49)); },
    m: function () { return more(R(0, 1)); }, s: same, x: function () { var r = R(0, 2); return r === 2 ? same() : more(r); }, o: function () { return one(BANK[R(0, 2)]); } };
  var LEVELS = [
    { name: 'Level 1: count the coins', n: 4, gen: function (k) { return [I.o, I.c1, I.o, I.c1][k](); } },
    { name: 'Level 2: make an amount', n: 4, gen: function (k) { return [I.p1, I.c2, I.p1, I.x][k](); }   /* who has more: Shmuli, Eli or the same at random (MISTAKES 3d) */ },
    { name: 'Level 3: bigger amounts', n: 4, gen: function (k) { return [I.p2, I.x, I.c2, I.x][k](); } }
  ];
  var checkSet = function () { var w = [function () { return more(0); }, function () { return more(1); }, same].sort(function () { return Math.random() - .5; }); return [one('p'), I.c2(), w[0](), I.p2(), w[1](), w[2]()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Abba\'s bakery', run: function (sc) {
    PV.show(sc, STAGE.say('Abba needs <em>coins</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>A roll costs 12¢.</p><p>Abba finds coins in his pocket.</p><p>Which coins make 12¢?</p></div></div>' +
      '<div class="hpoint"><span>The point</span>Count the cents, not the coins. Start with the biggest coin.</div>');
    PV.next('Let\'s count');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Abba\'s bakery', run: function (sc) {
    var it = count(['d', 'p', 'p'], 'Abba has these. How much?'); it.pay = '10, 11, 12. Yes!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 40, max: 2, say: 'Warm-up! Count by tens.', show: BG('10, 20, 30, ?'), short: 'tens to 40', why: '10, 20, 30, <b>40</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 25, max: 2, say: 'Warm-up! Count by fives.', show: BG('5, 10, 15, 20, ?'), short: 'fives to 25', why: '5, 10, 15, 20, <b>25</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: three coins', run: function (sc) {
    var C = function (c) { return '<div class="coins" style="pointer-events:none;justify-content:center">' + PV.coin(c) + '</div>'; };
    G4.worked(sc, 'Meet the <em>coins</em>.', [C('p') + BG('penny: 1¢'), C('n') + BG('nickel: 5¢'), C('d') + BG('dime: 10¢')],
      ['A penny is 1 cent.', 'A nickel is 5 cents. It is bigger.', 'A dime is 10 cents. It is the smallest!'], 'Size does not tell the worth. A dime is small but worth 10¢.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: count on', run: function (sc) {
    var H = function (cs) { return '<div class="coins" style="pointer-events:none;justify-content:center">' + cs.map(function (c) { return PV.coin(c); }).join('') + '</div>'; };
    G4.worked(sc, 'Count <em>biggest first</em>.', [H(['d', 'd']) + BG('10, 20'), H(['d', 'd', 'n']) + BG('10, 20, 25'), H(['d', 'd', 'n', 'p', 'p']) + BG('10, 20, 25, 26, 27')],
      ['Dimes first: 10, 20.', 'The nickel: 5 more, 25.', 'Pennies: 26, 27. It is 27¢.'], 'Dimes by tens, nickels by fives, pennies by ones.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: make an amount', run: function (sc) {
    var it = pay(16, 'Pay 16¢ for a cookie. Tap the coins.'); it.pay = '10 + 5 + 1 = 16¢!'; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Dimes first, then the nickel.', false];
    var it = count(['d', 'd', 'd', 'n', 'p']); it.pay = '36¢!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the cents.', true];
    PV.ask(sc, { kind: 'who', say: '3 pennies or 1 nickel. Which is more?', show: '<div class="coins" style="pointer-events:none;justify-content:center">' + PV.coin('p') + PV.coin('p') + PV.coin('p') + '<b style="align-self:center;font-size:26px">or</b>' + PV.coin('n') + '</div>',
      opts: [{ name: 'Avi', say: 'The same. They are coins.', pic: PIC.avi }, { name: 'Dovid', say: '3 pennies. 3 coins is more.', pic: PIC.dovid }, { name: 'Eli', say: '1 nickel. 5¢ is more than 3¢.', pic: PIC.eli }], right: 2,
      why: '3 pennies are 3¢. A nickel is 5¢. <b>The nickel</b> is more money. Avi did not count the cents.', pay: 'Count cents, not coins!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['2 dimes make 20. Then 3 pennies.', true]; PV.ask(sc, pay(23), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count Shmuli\'s coins. Then count Eli\'s.', true]; PV.ask(sc, same(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five bakery orders: he pays each one */
  var ORD = [['a roll', 12], ['rugelach', 25], ['a cookie', 17], ['a challah', 43], ['a muffin', 31]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Bakery orders', run: function bigRun(sc) {
    var o = ORD[oi], hd = G4.bigHead(PIC.cover, PIC.coverAlt, 'Five orders. Pay for each one.'); window.__big = { ask: true }; STAGE.item();
    var it = pay(o[1], 'Order ' + (oi + 1) + ': ' + o[0] + ' is ' + o[1] + '¢. Pay.'); it.pay = o[1] + '¢. Paid!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Order ' + (oi + 1), slip: o[0] + ': ' + o[1] + '¢' }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid counted this. What went wrong?', show: '<div class="coins" style="pointer-events:none;justify-content:center">' + ['d', 'd', 'n', 'p'].map(function (c) { return PV.coin(c); }).join('') + '</div>' + G4.oopsShow(PIC.dovid, 'Dovid', 'It is 4¢.'),
      opts: ['He counted coins, not cents.', 'Nothing. It is right.', 'He forgot to count the penny.'], right: 0, n: 'coins not cents',
      why: '4 coins, but 10, 20, 25, 26. It is 26¢.', pay: 'Count the cents!' }, 'learn', function () {
      PV.ask(sc, count(['d', 'd', 'n', 'p'], 'Fix it. How much money?'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var y = R(3, 9) * 10 + R(1, 9), k = R(1, Math.floor(y / 10) - 1), t = R(5, 10), c = R(1, t - 1), a = R(11, 18), b = R(2, 9);
    G4.mixed(sc, [
      I.c2(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'story', say: 'Read it. Add or take away?', lines: ['Avi has ' + a + ' rolls.', 'He sells ' + b + '.', 'How many are <b>left</b>?'], op: '-', a: a, b: b, n: a - b, whyOp: '"Left" means take away: −.', why: a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' },
      { kind: 'pad', n: t - c, max: 2, say: 'What number makes it true?', show: BG(t + ' = ' + c + ' + ?'), short: t + ' = ' + c + ' + ?', why: c + ' and <b>' + (t - c) + '</b> more make ' + t + '.' },
      { kind: 'pad', n: y - k * 10, max: 2, say: 'Take away tens. How many are left?', show: BG(y + ' − ' + k * 10 + ' = ?'), short: y + ' − ' + k * 10, why: 'Take away ' + k + ' tens. The ' + (y % 10) + ' ones stay: <b>' + (y - k * 10) + '</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count <em>coins</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Abba\'s bakery', home: 'Count the coins in a pushka with Abba.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g1-coins', skill: 'I can count pennies, nickels and dimes.', builds: 'Level 1, Lesson 4: count by tens to 100', grower: { label: 'Coins', slots: 40 }, screens: S }); });
})();
