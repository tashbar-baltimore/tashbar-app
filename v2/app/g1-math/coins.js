/* v2/app/g1-math/coins.js: Level 1 Math, Lesson 21: pennies, nickels and dimes (MATH.MEAS.L02.03 coins; the Grade 2 practice-book order: coins, then 1 dollar and making change at Level 2, g2-math/money1).
   I can count pennies, nickels and dimes. Builds on Lesson 4 (count by tens to 100) and Lesson 17 (10 more).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (Market Street: pay at the fruit stall) does the practice.
   World (mworld.js): the market square, the same place as the game. Coins on the stall table.
   Two ways: count coins (tap each coin, biggest first, and count on: 10, 20, 25, 26); pay (tap coins into the tray until it is the price).
   The mistake taught head-on: counting coins, not cents (Eli says 4 coins is 4 cents, in the check).
   Teach it again, another way (L.reteach): dimes only, then one penny at a time, like counting by tens and then ones.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, M = MW;
  var PIC = { end: '/pics/math-ops-class-pushka.webp', endAlt: 'A rebbe holds the class tzedakah pushka while boys drop in coins' };
  var FRUIT = [[M.APPLE, 'apple'], [M.PEAR, 'pear'], [M.BANANA, 'banana'], [M.GRAPES, 'grapes']];
  /* a handful: dimes, then nickels, then pennies (shuffled on the table, so he must pick the biggest first) */
  var hand = function (maxD) { var d = R(1, maxD), n = R(0, 1), p = R(1, 4), cs = [], i;
    for (i = 0; i < d; i++) cs.push(10); for (i = 0; i < n; i++) cs.push(5); for (i = 0; i < p; i++) cs.push(1);
    return cs.sort(function () { return Math.random() - .5; }); };
  var cnt = function (maxD) { return M.coins(hand(maxD || 3)); };
  var pay = function (lo, hi) { return M.pay(R(lo || 12, hi || 38), FRUIT[R(0, 3)]); };
  var oops = function () { var cs = [10, 10, 5, 1].sort(function () { return Math.random() - .5; });
    return M.coins(cs, { say: 'Eli says 4 coins is 4 cents. How much is it really?', why: 'Count cents, not coins: 10, 20, 25, 26. <b>26¢</b>.' }); };
  var LEVELS = [
    { name: 'Count the coins', n: 2, gen: function () { return cnt(2); } },
    { name: 'Pay for it', n: 2, gen: function () { return pay(11, 29); } },
    { name: 'Both ways', n: 2, gen: function () { return R(0, 1) ? cnt(3) : pay(21, 39); } }
  ];
  var checkSet = function () { return [cnt(2), pay(13, 27), oops(), cnt(3), pay(22, 38), cnt(3)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: count <em>coins</em>!')); M.drawCoins([10, 5, 1], [10, 5, 1]); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, M.coins([10, 10, 10, 10], { say: 'Warm-up. 4 dimes. Count by tens.', why: '10, 20, 30, 40. <b>40¢</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count', run: function (sc) {
    var cs = [10, 10, 5, 1, 1], st = [{ f: function () { M.drawCoins(cs); }, line: 'A dime is 10¢. A nickel is 5¢. A penny is 1¢.' }], t = 0;
    cs.forEach(function (v, i) { t += v; var tg = cs.map(function (c, j) { return j <= i ? cs.slice(0, j + 1).reduce(function (a, b) { return a + b; }, 0) : null; });
      st.push({ f: function () { M.drawCoins(cs, tg); }, line: (i === 0 ? 'Biggest first. ' : '') + t + '.', wait: 900 }); });
    st.push({ f: function () { M.drawCoins(cs, [10, 20, 25, 26, 27]); }, line: '5 coins, but <b>27¢</b>.' });
    M.watch(sc, 'Watch me <em>count coins</em>.', st);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the dimes first. Then the nickel. Then pennies.', false]; PV.ask(sc, M.coins([1, 10, 5, 10, 1, 1]), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me pay', run: function (sc) {
    M.watch(sc, 'Watch me <em>pay 16¢</em>.', [
      { f: function () { M.drawCoins([10]); }, line: 'The apple is 16¢. A dime: 10.' },
      { f: function () { M.drawCoins([10, 5], [10, 15]); }, line: 'A nickel: 15.' },
      { f: function () { M.drawCoins([10, 5, 1], [10, 15, 16]); }, line: 'A penny: <b>16¢</b>. Stop. That is the price.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Dime, nickel, then pennies. Stop at the price.', false]; PV.ask(sc, M.pay(17, FRUIT[1]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count <em>coins</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The market', home: 'Count the coins in a pocket at home, biggest first.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): dimes alone are counting by tens; then pennies one at a time are counting by ones */
  var reteach = function (sc, back) { var g = M.again(back);
    M.watch(sc, 'Let\'s count tens, then ones.', [
      { f: function () { M.drawCoins([10, 10, 10], [10, 20, 30]); }, line: 'Dimes are tens: 10, 20, 30.' },
      { f: function () { M.drawCoins([10, 10, 10, 1, 1], [10, 20, 30, 31, 32]); }, line: 'Pennies are ones: 31, 32.' },
      { f: function () { M.drawCoins([10, 10, 10, 1, 1], [10, 20, 30, 31, 32]); }, line: '5 coins. <b>32¢</b>.' }], function () {
      g.we(); PV.nextHint = ['Dimes first: count by tens. Then pennies by ones.', false];
      PV.ask(sc, M.coins([1, 10, 1, 10, 1]), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M.SCENE, reteach: reteach, id: 'g1-coins', game: { game: 'market', skill: 'MATH.MEAS.L02.03' }, skill: 'I can count pennies, nickels and dimes.', builds: 'Level 1, Lesson 4: count by tens to 100', grower: { label: 'Coins', slots: 24 }, screens: S }); });
})();
