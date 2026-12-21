/* v2/app/g2-math/money2.js: Grade 2 Math, money: change from a dollar (from 1.0 MATH.MEAS Grade 2 "I can make change"; game Market Street m2-change, MKT.CHANGE.L03).
   I can give change from a dollar by counting up. Builds on money1 (count coins) and add2 (count up).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Market Street (change from a dollar) does the practice.
   The world of the unit: Eli's fruit stall on Market Street (mkt2.js). A customer pays $1; he puts the change on the counter, counting up from the price to 100.
   Two ways, each a Watch me then a Together:
     the price ends in 0 or 5: a nickel to the next 10, dimes, then quarters (65: 70, 80, 90, 100).
     any price: pennies first to a 5 or a 10, then on (37: 38, 39, 40, 50, 75, 100).
   Then he types the change: the coins he put down. The mistake taught head-on (check): 100 - 65 written as 45.
   Teach it again another way (L.reteach): hops on a number line from the price to 100.
   Game half: Market Street (MKT.CHANGE.L03, level m2-change). */
(function () {
  var R = PV.rnd, CV = PV.CV;
  var SEEN = [65, 37, 45, 83];
  var price = function (by5) { for (var t = 0; ; t++) { var p = by5 ? R(3, 18) * 5 : R(21, 94); if (!by5 && p % 5 === 0) continue; if (SEEN.indexOf(p) < 0 || t > 40) return p; } };
  var why = function (p) { var cs = M2.up(p); return 'Count up: ' + M2.run(cs, p) + '. The change is <b>' + (100 - p) + '¢</b>.'; };
  var change = function (p, o) { o = o || {}; return M2.pay({ n: 100 - p, price: p, tags: o.tags, say: o.say || 'It costs ' + p + '¢. He pays $1. Count up to 100.', short: 'ch ' + p, why: why(p) }); };
  var I = {
    by5: function () { return change(price(true)); },
    any: function () { return change(price(false)); },
    /* the usual mistake: 100 - 65 done digit by digit */
    oops: function () { var p; do { p = R(2, 8) * 10 + R(1, 9); } while (SEEN.indexOf(p) >= 0);   /* not 91-99: there the dollar-is-10 decoy gives the right change */ var bad = (10 - Math.floor(p / 10)) * 10 + (p % 10), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: 'It costs ' + p + '¢. ' + nm + ' gives ' + bad + '¢ change. What went wrong?', keepDraw: function () { M2.coins({ left: [], till: M2.up(p), label: 'the price: ' + p + '¢', tillLabel: 'the change', run: M2.run(M2.up(p), p) + '¢' }); },
        opts: ['He did not count up. ' + p + ' + ' + bad + ' is not 100.', 'He thinks a dollar is 10¢. Change: ' + (10 - p % 10) + '¢.', 'He counted up from ' + bad + ' to 100.'], right: 0, n: 'count up', short: 'oops ' + p,
        why: 'Count up from ' + p + ' to 100: ' + M2.run(M2.up(p), p) + '. <b>' + (100 - p) + '¢</b>, not ' + bad + '¢.' }; }
  };
  var LEVELS = [
    { name: 'To the next 10', n: 2, gen: function () { return I.by5(); } },
    { name: 'Pennies first', n: 2, gen: function () { return I.any(); } },
    { name: 'Any price', n: 2, gen: function (k) { return k ? I.any() : I.by5(); } }
  ];
  var prev1 = null;   /* a new check never starts with the question the last one started with */
  var checkSet = function () { var set, t = 0, ks; do { set = [I.by5(), I.any(), I.oops(), I.any(), I.by5(), I.any()];
      ks = set.map(function (x) { return x.short.replace(/\D+/, ''); }); } while (++t < 60 && (ks.some(function (x, i) { return ks.indexOf(x) !== i; }) || set[0].short === prev1)); prev1 = set[0].short; return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: give change from $1.') + '<p class="hline">It costs 65¢. Count up: 70, 80, 90, 100.</p>');
    M2.coins({ left: [], till: ['n', 'd', 'd', 'd'], label: 'the price: 65¢', tillLabel: 'the change', run: '65 → 70 → 80 → 90 → 100¢' }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var cs = ['d', 'q', 'p', 'n', 'd'];
    PV.ask(sc, M2.count({ coins: cs, say: 'Warm-up. How much money?', short: 'wu', why: '25, 35, 45, 50, 51. <b>51¢</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) { var lb = 'the price: 65¢', tl = 'the change';
    M2.demo(sc, 'Watch me: it costs <em>65¢</em>. He pays $1.', [{ till: [], label: lb, tillLabel: tl, run: '65¢', line: 'Start at 65.' },
      { till: ['n'], label: lb, tillLabel: tl, run: '65 → 70¢', line: 'A nickel: 70.' }, { till: ['n', 'd', 'd', 'd'], label: lb, tillLabel: tl, run: '65 → 70 → 80 → 90 → 100¢', line: 'Dimes: 80, 90, 100.' },
      { till: ['n', 'd', 'd', 'd'], label: lb, tillLabel: tl, run: '65 → 70 → 80 → 90 → 100¢', line: '5 + 10 + 10 + 10: the change is <b>35¢</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A nickel makes 50. Then quarters.', false]; PV.ask(sc, change(45, { tags: true }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) { var lb = 'the price: 37¢', tl = 'the change';
    M2.demo(sc, 'Watch me: it costs <em>37¢</em>. Pennies first.', [{ till: [], label: lb, tillLabel: tl, run: '37¢', line: 'Start at 37.' },
      { till: ['p', 'p', 'p'], label: lb, tillLabel: tl, run: '37 → 38 → 39 → 40¢', line: 'Pennies: 38, 39, 40.' }, { till: ['p', 'p', 'p', 'd'], label: lb, tillLabel: tl, run: '37 → … → 40 → 50¢', line: 'A dime: 50.' },
      { till: ['p', 'p', 'p', 'd', 'q', 'q'], label: lb, tillLabel: tl, run: '37 → … → 50 → 75 → 100¢', line: 'Quarters: 75, 100.' }, { till: ['p', 'p', 'p', 'd', 'q', 'q'], label: lb, tillLabel: tl, run: '37 → … → 100¢', line: '3 + 10 + 50: the change is <b>63¢</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Pennies to 85. Then a nickel to 90.', false]; PV.ask(sc, change(83, { tags: true }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can give <em>change</em>!', pic: M2.END.pic, alt: M2.END.alt, title: 'Market Street', home: 'At the store, count up the change with a parent.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): hops on a number line from the price to 100. */
  var reteach = function (sc, back) { var p = price(true), up = M2.up(p), t = p, stops = [p].concat(up.map(function (c) { t += CV[c]; return t; }));
    var line = '<div class="num" style="text-align:center;font-size:min(30px,6.5vw)">' + stops.join(' → ') + '</div><p class="hline">Hops: ' + up.map(function (c) { return CV[c]; }).join(' + ') + '</p>';
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hop to 100!') + line);
    PV.next('Show me', function () { PV.nextHint = ['Add the hops: ' + up.map(function (c) { return CV[c]; }).join(' + ') + '.', false];
      PV.ask(sc, { kind: 'pad', n: 100 - p, max: 3, say: 'From ' + p + ' to 100. How far?', show: line, short: 'hop ' + p, why: up.map(function (c) { return CV[c]; }).join(' + ') + ' = <b>' + (100 - p) + '</b>.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M2.SCENE, reteach: reteach, grower: { label: 'Coins', slots: 20 }, id: 'g2-money2', game: { game: 'market', skill: 'MKT.CHANGE.L03' },
    skill: 'I can count up to give change.', builds: 'money1: count coins', screens: S }); });
})();
