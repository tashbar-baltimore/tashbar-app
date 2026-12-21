/* v2/app/g4-math/pv5d.js: Grade 4 Math, round big numbers to any place (MATH.PV.L05.02; Harcourt Grade 4: compare, order, round).
   I can round big numbers to any place. Builds on g3-math est1 (round to the nearest 10 or 100) and g4-math pv5c (compare big numbers).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-45-PV 2026-12-21): the lesson teaches and checks; its game does the practice.
   The world (fund5.js): the new shul's building fund board. The sign out front shows an "about" number: the total, rounded.
   One move: find the place; look one place right; 5 or more, that place goes up one; less than 5, it stays; every place after it gets 0.
   Two ways, each a Watch me then a Together:
     the rule on the board: 347,812 to the nearest ten thousand (look at the 7 thousands: up) = 350,000; he then puts a rounded total on the board.
     when the place is a 9: 196,700 to the nearest ten thousand: the 9 goes up to 10, so it trades into the next place: 200,000; on a number line.
   Deepen: on the number line (nearer end); tap the place you look at; tap every total that rounds to a number.
   The mistake taught head-on (check): rounding 347,812 down to 340,000 (he looked at the place itself, not one place right).
   Teach it again another way (L.reteach): halfway: 345,000 is halfway between 340,000 and 350,000; more than halfway rounds up.
   Game half: The Builders' Yard (half.js, until G-SKI has a Grade 4 level). */
(function () {
  var R = PV.rnd, F = PV.fmt, D = F5.dig, B = G4.big;
  var END = { pic: '/pics/core-math-pv0501-today.webp', alt: 'Two boys look up at the fund board beside the new shul being built' };
  var NAMES = ['Shimon', 'Yehuda', 'Avrumi', 'Tzvi', 'Naftali', 'Moishe', 'Ari', 'Binyomin'];
  var NM = { 1000: 'thousand', 10000: 'ten thousand', 100000: 'hundred thousand' }, COL = { 1000: 2, 10000: 1, 100000: 0 };
  var rnd = function (v, p) { return Math.round(v / p) * p; };
  /* a total to round to p: never already round, and up or down at random */
  var mk = function (p, lo) { for (;;) { var v = R(lo || 10000, 989999); if (v % (p / 10) === 0) continue; var r = rnd(v, p); if (r !== Math.floor(v / p) * p || R(0, 1)) return v; } };
  var look = function (v, p) { return Math.floor(v / (p / 10)) % 10; };
  var whyR = function (v, p) { var c = COL[p], g = look(v, p), n = rnd(v, p);
    return 'The ' + F5.NAME[c] + ' place. Look one place right: ' + g + ' ' + F5.NAME[c + 1] + '. ' + (g >= 5 ? '5 or more: it goes up one' : 'Less than 5: it stays') + '. Zeros after it: <b>' + F(n) + '</b>.'; };
  var I = {
    /* put the rounded total on the board (the main act) */
    put: function (p, v) { p = p || PV.pick([1000, 10000, 100000]); if (!v) do { v = mk(p, p === 100000 ? 100000 : 10000); } while (rnd(v, p) > 999999); var n = rnd(v, p);
      return F5.make({ n: n, say: 'Round to the nearest ' + NM[p] + '. Put it on the board.', show: B(F(v)), short: 'round ' + F(v) + ' to the ' + NM[p], why: whyR(v, p) }); },
    /* on the number line: the dot is placed; he taps the nearer end */
    line: function (p, v) { p = p || PV.pick([1000, 10000]); v = v || mk(p); var lo = Math.floor(v / p) * p, n = rnd(v, p);
      return { kind: 'round', act: true, v: v, lo: lo, st: p / 10, nop: true, n: n, ansText: F(n), say: 'Round to the nearest ' + NM[p] + '. Tap the nearer end.', short: 'line ' + F(v) + ' to the ' + NM[p], why: whyR(v, p) }; },
    /* tap the place you look at */
    look: function () { var p = PV.pick([1000, 10000, 100000]), v = R(100000, 999999), c = COL[p] + 1;
      return F5.tap({ rows: [D(v)], ans: c, n: F5.LAB[c], say: 'Round to the nearest ' + NM[p] + '. Tap the place you look at.', short: 'look at, ' + F(v) + ' to the ' + NM[p], cue: 'Tap the top of a column.',
        why: 'To round to the ' + NM[p] + ', look one place right: the <b>' + F5.NAME[c] + '</b>.' }); },
    /* the place is a 9 and it goes up */
    nine: function () { var p = PV.pick([1000, 10000]), lo = (R(1, 8) * 10 + 9) * p, v = lo + R(5, 9) * p / 10 + R(1, p / 10 - 1), n = rnd(v, p);
      return { kind: 'pad', n: n, ansText: F(n), max: 7, say: 'Round to the nearest ' + NM[p] + '.', show: B(F(v)), short: 'nine ' + F(v) + ' to the ' + NM[p],
        keepDraw: function () { F5.board({ rows: [D(v)], digits: true, glow: [COL[p]] }); },
        why: 'The 9 goes up to 10: that makes 1 more in the place to the left. ' + F(lo) + ' becomes <b>' + F(n) + '</b>.' }; },
    /* tap every total that rounds to t */
    which: function () { var t = R(2, 9) * 10000, cs = []; while (cs.length < 5) { var x = t + R(-9, 9) * 1000 + R(1, 999); if (cs.indexOf(x) >= 0) continue; cs.push(x); }
      var find = cs.filter(function (x) { return rnd(x, 10000) === t; }); if (!find.length || find.length === cs.length) return I.which();
      return { kind: 'findall', cards: cs.map(F), find: find.map(F), say: 'The sign says about ' + F(t) + '. Tap each total that rounds to it.', short: 'rounds to ' + F(t),
        why: 'Nearest ten thousand. ' + F(t) + ' is from ' + F(t - 5000) + ' up to ' + F(t + 4999) + ': <b>' + find.map(F).join(', ') + '</b>.' }; },
    /* the usual mistake: he rounded down by looking at the place itself */
    oops: function () { var p = PV.pick([10000, 100000]), c = COL[p], v; do { v = mk(p, 100000); } while (look(v, p) < 5 || rnd(v, p) > 999999); var n = rnd(v, p), bad = Math.floor(v / p) * p, nm = NAMES[R(0, NAMES.length - 1)];
      return F5.make({ n: n, say: nm + ' rounded ' + F(v) + ' to ' + F(bad) + '. Put the right one on the board.', show: '<p class="hline" style="text-align:center">Nearest ' + NM[p] + '</p>', short: 'oops ' + F(v),
        why: 'Look one place right of the ' + F5.NAME[c] + ': ' + look(v, p) + '. That is 5 or more, so go up: <b>' + F(n) + '</b>, not ' + F(bad) + '.' }); }
  };
  var LEVELS = [
    { name: 'Up or stay', n: 2, gen: function (k) { return k ? I.put(10000) : I.line(1000); } },
    { name: 'Look one place right', n: 2, gen: function (k) { return k ? I.put(100000) : I.look(); } },
    { name: 'About numbers', n: 2, gen: function (k) { return k ? I.nine() : I.which(); } }
  ];
  var checkSet = function () { return [I.put(10000), I.line(), I.look(), I.oops(), I.nine(), I.which()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: round big numbers.') + '<p class="hline">The board says $347,812. The sign out front says "about $350,000".</p>');
    F5.board({ rows: [D(347812), D(350000)], names: ['Total', 'About'], digits: true }); PV.next('Let\'s start');
  } });
  /* warm-up: round to the nearest hundred (Grade 3) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'round', v: 3462, lo: 3400, st: 10, nop: true, n: 3500, say: 'Warm-up. Round 3,462 to the nearest hundred.', why: '3,462 is nearer 3,500: 6 tens is 5 or more. <b>3,500</b>.', pay: '3,500!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me round', run: function (sc) { var G = ['Total', 'About'], t = D(347812);
    F5.demo(sc, 'Round <em>347,812</em> to the nearest ten thousand.', [
      { rows: [t], names: G, digits: true, glow: [1], line: 'The ten thousands place: 4.' },
      { rows: [t], names: G, digits: true, glow: [2], line: 'Look one place right: 7 thousands.' },
      { rows: [t, [3, 5, 0, 0, 0, 0]], names: G, digits: [0], glow: [1], line: '7 is 5 or more. The 4 goes up one: 5.' },
      { rows: [t, D(350000)], names: G, digits: true, glow: [2, 3, 4, 5], line: 'Every place after it gets 0: <b>350,000</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look at the thousands: 3. Less than 5, so the 6 stays.', false];
    var it = I.put(10000, 263450); it.pay = '260,000!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: a 9', run: function (sc) { var G = ['Total', 'About'], t = D(196700);
    F5.demo(sc, 'Round <em>196,700</em> to the nearest ten thousand.', [
      { rows: [t], names: G, digits: true, glow: [1], line: 'The ten thousands place: 9.' },
      { rows: [t], names: G, digits: true, glow: [2], line: 'Look one place right: 6. Go up.' },
      { rows: [t, [1, 10, 0, 0, 0, 0]], names: G, digits: [0], glow: [1], line: 'The 9 goes up to 10. That is too many for one place.' },
      { rows: [t, D(200000)], names: G, digits: true, glow: [0], line: '10 ten thousands make 1 hundred thousand: <b>200,000</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['49,620 is past halfway. Tap the end it is nearer.', false];
    var it = I.line(1000, 49620); it.pay = '50,000!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can round <em>big numbers</em>!', pic: END.pic, alt: END.alt, title: 'The fund board', home: 'Find a big number on a sign or a box. Round it to the nearest thousand.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY: halfway. No discs, no rule: which round number is it nearer? */
  var reteach = function (sc, back) { var lo = R(21, 78) * 10000, v = lo + R(1, 9) * 1000 + R(1, 999), half = lo + 5000;
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>. Another way: halfway.') +
      '<p class="hline">' + F(v) + ' is between <b>' + F(lo) + '</b> and <b>' + F(lo + 10000) + '</b>.</p><p class="hline">Halfway is ' + F(half) + '.</p>' +
      '<p class="hline">' + F(v) + (v >= half ? ' is past halfway. It rounds up to ' + F(lo + 10000) : ' is before halfway. It rounds down to ' + F(lo)) + '.</p>');
    PV.next('Your turn', function () { var p = 10000, w = mk(p, 100000), l2 = Math.floor(w / p) * p; PV.nextHint = ['Halfway is ' + F(l2 + 5000) + '. Is it past halfway?', false];
      PV.ask(sc, { kind: 'pad', n: rnd(w, p), max: 7, say: 'Round to the nearest ten thousand.', show: B(F(w)), short: 'halfway ' + F(w), why: whyR(w, p) }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: F5.SCENE, reteach: reteach, id: 'g4-pv5d', game: { game: 'yard', skill: 'MATH.PV.L05.02' }, skill: 'I can round big numbers to any place.', builds: 'Rounding to 10 or 100, and comparing big numbers',
    grower: { label: 'Signs made', slots: 20 }, screens: S }); });
})();
