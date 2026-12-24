/* v2/app/g2-math/money1.js: Grade 2 Math, money: count coins and pay (from 1.0 MATH.MEAS Grade 2 "I can count coins"; game Market Street m2-coins, MKT.MONEY.L03).
   I can count coins: quarters, dimes, nickels and pennies. Builds on Grade 1 coins (g1-math/coins) and counting by 5s and 10s.
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Market Street (the fruit stall: quarters) does the practice.
   The world of the unit: Eli's fruit stall on Market Street (mkt2.js). Coins lie on the counter; he moves them to the money box. Three ways: worth the most first, quarters, pay an amount.
   Two ways, each a Watch me then a Together:
     worth the most first: dimes, then nickels, then pennies; count on (10, 20, 25, 26).
     quarters: 25, 50, 75, then count on.
   Deepen: the coins mixed up, then pay an amount (put coins on the counter). The mistake taught head-on (check): he counted coins, not cents.
   Teach it again another way (L.reteach): put the same coins together, then count each group (25s, 10s, 5s, 1s).
   Game half: Market Street (MKT.MONEY.L03, level m2-coins). */
(function () {
  var R = PV.rnd, CV = PV.CV, ORD = ['q', 'd', 'n', 'p'];
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var SEEN = [26, 42, 61, 38, 47];
  var hand = function (q) { for (var t = 0; ; t++) { var cs = [], k; for (k = q ? R(1, 3) : 0; k > 0; k--) cs.push('q'); for (k = R(q ? 0 : 1, 3); k > 0; k--) cs.push('d'); for (k = R(0, 2); k > 0; k--) cs.push('n'); for (k = R(0, 4); k > 0; k--) cs.push('p');
    var n = PV.csum(cs), kinds = ORD.filter(function (c) { return cs.indexOf(c) >= 0; }).length; if (n >= 11 && n <= 99 && kinds >= (q ? 3 : 2) && cs.length <= 8 && (SEEN.indexOf(n) < 0 || t > 40)) return shuffle(cs); } };
  var I = {
    count: function (q) { var cs = hand(q); return M2.count({ coins: cs, short: 'count ' + PV.csum(cs) }); },
    pay: function () { var n = R(26, 95); while (SEEN.indexOf(n) >= 0) n = R(26, 95); var f = PV.fewest(n);
      return M2.pay({ n: n, say: 'Pay ' + n + '¢. Put coins on the counter.', short: 'pay ' + n, why: 'One way: ' + f.map(function (c) { return CV[c] + '¢'; }).join(' + ') + ' = <b>' + n + '¢</b>.' }); },
    /* the usual mistake: he counted the coins, not the cents */
    oops: function () { var cs = hand(true), n = PV.csum(cs), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)], m = cs.length;
      return { kind: 'pick', say: nm + ' says these coins make ' + m + '¢. What went wrong?', keepDraw: function () { M2.coins({ left: cs, till: [] }); },
        opts: ['He counted ' + m + ' coins. They make ' + n + '¢.', 'He left out the pennies. They make ' + (n - 1) + '¢.', 'He counted a quarter as 10¢.'], right: 0, n: 'coins not cents', short: 'oops ' + n,
        why: 'Each coin has its worth: ' + M2.run(cs) + '. <b>' + n + '¢</b>, not ' + m + '¢.' }; }
  };
  var LEVELS = [
    { name: 'Count the coins', n: 2, gen: function (k) { return k ? I.pay() : I.count(false); } },
    { name: 'Quarters', n: 2, gen: function (k) { return k ? I.count(true) : I.pay(); } },
    { name: 'Pay', n: 2, gen: function (k) { return k ? I.count(true) : I.pay(); } }
  ];
  var prev1 = null;   /* a new check never starts with the question the last one started with */
  var checkSet = function () { var set, t = 0, ks; do { set = [I.count(false), I.count(true), I.oops(), I.pay(), I.count(true), I.pay()];
      ks = set.map(function (x) { return x.short.replace(/\D+/, ''); }); } while (++t < 60 && (ks.some(function (x, i) { return ks.indexOf(x) !== i; }) || set[0].short === prev1)); prev1 = set[0].short; return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: count coins and pay.') + '<p class="hline">A quarter, a dime, a nickel: 40¢.</p>');
    M2.coins({ left: [], till: ['q', 'd', 'n'], run: '25 → 35 → 40¢' }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(2, 5) * 10;
    PV.ask(sc, { kind: 'pad', n: a + 15, max: 3, say: 'Warm-up. Count by 5s from ' + a + '.', show: '<div class="num" style="text-align:center">' + a + ', ' + (a + 5) + ', ' + (a + 10) + ', <span style="color:#e0452b">?</span></div>', short: 'by5 ' + a,
      why: a + ', ' + (a + 5) + ', ' + (a + 10) + ', <b>' + (a + 15) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) { var L = ['p', 'd', 'n', 'd'];
    M2.demo(sc, 'Watch me count. <em>The coin worth the most first.</em>', [{ left: L, till: [], line: 'A dime is 10¢. A nickel 5¢. A penny 1¢.' },
      { left: ['p', 'n', 'd'], till: ['d'], run: '10¢', line: 'A dime: 10.' }, { left: ['p', 'n'], till: ['d', 'd'], run: '10 → 20¢', line: 'A dime: 20.' },
      { left: ['p'], till: ['d', 'd', 'n'], run: '10 → 20 → 25¢', line: 'A nickel: 25.' }, { left: [], till: ['d', 'd', 'n', 'p'], run: '10 → 20 → 25 → 26¢', line: 'A penny: <b>26¢</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take the dimes first. Count 10, 20, 30.', false];
    PV.ask(sc, M2.count({ coins: ['n', 'd', 'p', 'd', 'p', 'd'], tags: true, short: 'we1', why: '10, 20, 30, 35, 36, 37. <b>37¢</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me count <em>quarters</em>.', [{ left: ['d', 'q', 'p', 'q'], till: [], line: 'A quarter is 25¢.' },
      { left: ['d', 'p', 'q'], till: ['q'], run: '25¢', line: 'A quarter: 25.' }, { left: ['d', 'p'], till: ['q', 'q'], run: '25 → 50¢', line: 'A quarter: 50.' },
      { left: ['p'], till: ['q', 'q', 'd'], run: '25 → 50 → 60¢', line: 'A dime: 60.' }, { left: [], till: ['q', 'q', 'd', 'p'], run: '25 → 50 → 60 → 61¢', line: 'A penny: <b>61¢</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Quarters first: 25, 50, 75.', false];
    PV.ask(sc, M2.count({ coins: ['n', 'q', 'q', 'p', 'q', 'n'], tags: true, short: 'we2', why: '25, 50, 75, 80, 85, 86. <b>86¢</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me <em>pay 47¢</em>.', [{ left: [], till: [], line: 'Pay 47¢. Start with a quarter.' },
      { left: [], till: ['q', 'd'], run: '25 → 35¢', line: 'A quarter, a dime: 35.' }, { left: [], till: ['q', 'd', 'd'], run: '25 → 35 → 45¢', line: 'A dime: 45.' },
      { left: [], till: ['q', 'd', 'd', 'p', 'p'], run: '25 → 35 → 45 → 46 → 47¢', line: 'Two pennies: <b>47¢</b>. Stop!' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A quarter, then dimes: 25, 35, 45.', false];
    PV.ask(sc, M2.pay({ n: 56, say: 'Pay 56¢. Put coins on the counter.', short: 'we3', why: '25 + 25 + 5 + 1 = <b>56¢</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can count <em>coins</em>!', pic: M2.END.pic, alt: M2.END.alt, title: 'Market Street', home: 'Count the coins in your pushka at home.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): put the same coins together, then count each group. */
  var reteach = function (sc, back) { var cs = hand(true), g = ORD.filter(function (c) { return cs.indexOf(c) >= 0; }), n = PV.csum(cs);
    var rows = g.map(function (c) { var k = cs.filter(function (x) { return x === c; }).length; return '<li>' + k + ' ' + PV.CN[c] + (k > 1 ? (c === 'p' ? '' : 's') : '') + ': ' + k * CV[c] + '¢</li>'; }).join('').replace(/(\b[2-9]\d* )penny:/g, '$1pennies:');
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: same coins together!') + '<ul class="steps">' + rows + '</ul>');
    M2.coins({ left: [], till: M2.sort(cs) });
    PV.next('Show me', function () { PV.nextHint = ['Add the groups: ' + g.map(function (c) { return cs.filter(function (x) { return x === c; }).length * CV[c]; }).join(' + ') + '.', false];
      PV.ask(sc, { kind: 'pad', n: n, max: 3, say: 'How much money in all?', show: '<ul class="steps">' + rows + '</ul>', short: 'groups ' + n, keepDraw: function () { M2.coins({ left: [], till: M2.sort(cs) }); }, why: M2.run(cs) + '. <b>' + n + '¢</b>.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M2.SCENE, reteach: reteach, grower: { label: 'Coins', slots: 20 }, id: 'g2-money1', game: { game: 'market', skill: 'MKT.MONEY.L03' },
    skill: 'I can count quarters, dimes, nickels and pennies.', builds: 'Grade 1 coins, counting by 5s and 10s', screens: S }); });
})();
