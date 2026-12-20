/* v2/app/g2-math/cap1.js: Grade 2 Math, measurement: cups, pints, quarts; pounds and kilograms (Harcourt Grade 2 order:
   "Cups/pints/quarts, liters, ounces/pounds, grams/kilograms"; program.json Math grade 2).
   I can measure how much a jar holds in cups, pints and quarts, and pick the right unit for weight.
   Builds on len2 (measure in centimeters: a unit is a size you count).
   Story: Zeidy's shul kitchen before the Kiddush: fill the urn and the pitchers, weigh the bags.
   The one new idea taught: 2 cups fill 1 pint, 2 pints fill 1 quart (so 4 cups fill 1 quart); small things are weighed in
   ounces or grams, big things in pounds or kilograms.
   Kinds: pick (which unit? which holds more?), pad (how many cups?), who.
   The mistake taught head-on: 3 pints is not 3 cups: each pint is 2 cups, so there are more cups than pints.
   Big moment: fill the Kiddush urn: pints and quarts into cups, five jugs. Pictures from the library (art/CATALOG.md). */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-meas0405-today.webp', alt: 'In a shul kitchen a boy fills a hot-water urn and another weighs a bag of pretzels on a scale',
    cover: '/pics/glass-measuring-cup-lines.webp', coverAlt: 'A clear glass measuring cup with lines and a spout, part full',
    end: '/pics/m2-orange-juice-pitcher.webp', endAlt: 'A glass pitcher and a tall glass, both full of orange juice',
    zaidy: '/pics/core-f-cast-zaidy.webp', eli: '/pics/core-f-cast-eli.webp', dovid: '/pics/core-f-cast-dovid.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* the three jars, as library pictures with their name under them */
  var JAR = { cup: ['/pics/glass-of-milk.webp', 'a glass of milk', '1 cup'], pint: ['/pics/px-milk.webp', 'a bottle of milk', '1 pint'], quart: ['/pics/px-pitcher.webp', 'a glass pitcher of water', '1 quart'] };   /* a glass, a bottle, a pitcher: the sizes a boy knows (review K1M-D: the old cup was a big jug, the pint a drink carton) */
  var jar = function (k, n) { var j = JAR[k], h = ''; n = n || 1;
    for (var i = 0; i < n; i++) h += '<img src="' + j[0] + '" alt="' + j[1] + '" style="width:' + (k === 'cup' ? 84 : k === 'pint' ? 96 : 104) + 'px;height:' + (k === 'cup' ? 84 : k === 'pint' ? 96 : 124) + 'px;max-width:28vw;object-fit:cover;border-radius:10px;margin:2px 3px">';
    return '<div style="display:inline-block;text-align:center;margin:4px 10px;vertical-align:bottom"><div>' + h + '</div><b style="font-size:20px">' + (n > 1 ? n + ' ' + k + 's' : j[2]) + '</b></div>'; };
  var BG = function (t) { return '<div class="num" style="text-align:center;font-size:40px">' + t.replace('?', '<span style="color:#e0452b">?</span>') + '</div>'; };
  var CUPS = { cup: 1, pint: 2, quart: 4 };
  var pl = function (n, u) { return n + ' ' + u + (n === 1 ? '' : 's'); };
  var rep = function (n, k) { var a = []; for (var i = 0; i < n; i++) a.push(k); return a.join(' + '); };   /* 3 pints: 2 + 2 + 2 (Grade 2 adds; times comes later) */
  /* how many cups? pints or quarts into cups */
  var toCups = function (u) { u = u || (R(0, 1) ? 'pint' : 'quart'); var n = u === 'pint' ? R(2, 5) : R(1, 3), c = n * CUPS[u];
    return { kind: 'pad', n: c, max: 2, say: pl(n, u) + '. How many cups?', show: '<div style="text-align:center">' + jar(u, n) + '</div>', short: pl(n, u) + ' in cups',
      why: '1 ' + u + ' is ' + CUPS[u] + ' cups. ' + (n > 1 ? rep(n, CUPS[u]) + ' = ' : '') + '<b>' + c + ' cups</b>.' }; };
  var toPints = function () { var n = R(1, 4); return { kind: 'pad', n: n * 2, max: 2, say: pl(n, 'quart') + '. How many pints?', show: '<div style="text-align:center">' + jar('quart', n) + '</div>', short: pl(n, 'quart') + ' in pints',
    why: '1 quart is 2 pints. ' + pl(n, 'quart') + ' is <b>' + (n * 2) + ' pints</b>.' }; };
  /* which holds more? the two amounts in cups decide; "Equal" is right some of the time */
  var PAIRS = [['quart', 1, 'cup', 3], ['quart', 1, 'cup', 4], ['quart', 1, 'cup', 5], ['pint', 1, 'cup', 2], ['pint', 1, 'cup', 3], ['pint', 2, 'quart', 1], ['pint', 3, 'quart', 1], ['quart', 2, 'pint', 3], ['pint', 3, 'cup', 5], ['quart', 1, 'pint', 2]];
  var more = function (p) { p = p || PAIRS[R(0, PAIRS.length - 1)]; var a = p[1] * CUPS[p[0]], b = p[3] * CUPS[p[2]];
    var A = pl(p[1], p[0]), B = pl(p[3], p[2]), r = a > b ? A : b > a ? B : 'Equal';
    return { kind: 'pick', say: 'Which holds more?', show: '<div style="text-align:center">' + jar(p[0], p[1]) + jar(p[2], p[3]) + '</div>', opts: [A, B, 'Equal'], right: a > b ? 0 : b > a ? 1 : 2, n: r, short: A + ' or ' + B,
      why: A + ' is ' + a + ' cups. ' + B + ' is ' + b + ' cups. ' + (a === b ? '<b>Equal</b>.' : '<b>' + r + '</b> holds more.') }; };
  /* which unit? the wrong unit is the other size of the same kind */
  var THINGS = [['a pin', 'px-pin', 'light', 'w'], ['a leaf', 'px-leaf', 'light', 'w'], ['an apple', 'cn-food-apple', 'light', 'w'], ['a set of keys', 'px-keys', 'light', 'w'],
    ['a dog', 'px-dog', 'heavy', 'w'], ['a chair', 'px-chair', 'heavy', 'w'], ['a pony', 'px-pony', 'heavy', 'w'], ['a hay bale', 'px-hay', 'heavy', 'w'],
    ['a glass of milk', 'glass-of-milk', 'light', 'c'], ['a juice box', 'cn-food-juice', 'light', 'c'], ['a big pot of soup', 'px-pot', 'heavy', 'c'], ['a pitcher of water', 'px-pitcher', 'heavy', 'c']];
  var unit = function (t) { t = t || THINGS[R(0, THINGS.length - 1)]; var metric = R(0, 1) === 1;
    var o = t[3] === 'c' ? ['cups', 'quarts'] : metric ? ['grams', 'kilograms'] : ['ounces', 'pounds'], right = t[2] === 'light' ? 0 : 1;
    var q = 'Look at ' + t[0] + '. ' + (t[3] === 'c' ? 'How much does it hold?' : 'How heavy is it?');
    return { kind: 'pick', say: q, show: '<div style="text-align:center"><img src="/pics/' + t[1] + '.webp" alt="' + t[0] + '" style="height:110px;object-fit:contain"></div>', opts: o, right: right, n: o[right], short: t[0] + ' ' + o.join('/'),
      why: (t[2] === 'light' ? 'Small and light: the small unit, <b>' + o[0] + '</b>.' : 'Big: the big unit, <b>' + o[1] + '</b>.') }; };
  var I = { c: function () { return toCups(); }, cp: function () { return toCups('pint'); }, cq: function () { return toCups('quart'); }, p: toPints, m: function () { return more(); }, u: function () { return unit(); } };
  var LEVELS = [
    { name: 'Level 1: cups and pints', n: 4, gen: function (k) { return [I.cp, I.u, I.cp, I.m][k](); } },
    { name: 'Level 2: quarts', n: 4, gen: function (k) { return [I.cq, I.p, I.m, I.u][k](); } },
    { name: 'Level 3: which holds more?', n: 4, gen: function (k) { return [I.m, I.c, I.m, I.u][k](); } }
  ];
  var checkSet = function () { return [I.cp(), I.u(), I.m(), I.cq(), I.p(), I.m()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The shul kitchen', run: function (sc) {
    PV.show(sc, STAGE.say('Zeidy needs help before the <em>Kiddush</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Fill the urn.</p><p>Weigh the bags.</p><p>How do we measure water?</p></div></div>' + '<div class="hpoint"><span>The point</span>' + BG('2 cups = 1 pint') + '</div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Three jars', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Look at the three. Which holds the most?', show: '<div style="text-align:center">' + jar('cup') + jar('pint') + jar('quart') + '</div>', opts: ['1 quart', '1 cup', '1 pint'], keep: true, right: 0, n: '1 quart',
      why: 'The big bottle: <b>1 quart</b> holds the most.', pay: 'Quarts are big!' }, 'learn', PV.go);
  } });
  /* review of len2: a unit is a size you count */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var b = R(4, 10), a = b + R(3, 8);
    PV.ask(sc, { kind: 'pad', n: a - b, max: 2, say: 'Warm-up! Red is ' + a + ' cm. Blue is ' + b + ' cm. How much longer is red?', show: '<div>' + PV.ruler(0, a, { cm: true, color: '#c0392b' }) + '</div><div>' + PV.ruler(0, b, { cm: true, color: '#2c6aad' }) + '</div>', short: 'longer ' + a + ' ' + b, why: a + ' − ' + b + ' = <b>' + (a - b) + ' cm</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) { var n = R(3, 7);
    PV.ask(sc, { kind: 'pad', n: n * 2, max: 2, say: 'Warm-up! ' + n + ' pairs of socks. How many socks?', show: BG(n + ' + ' + n + ' = ?'), short: n + ' pairs', why: n + ' + ' + n + ' = <b>' + (n * 2) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: cups and pints', run: function (sc) {
    G4.worked(sc, 'Pour <em>cups</em> into a pint.', '<div style="text-align:center">' + jar('cup', 2) + BG('=') + jar('pint') + '</div>',
      ['Pour 1 cup. The pint is half full.', 'Pour 1 more cup. Full!', '2 cups fill 1 pint.'], '2 cups = 1 pint.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: quarts', run: function (sc) {
    G4.worked(sc, 'Pour <em>pints</em> into a quart.', '<div style="text-align:center">' + jar('pint', 2) + BG('=') + jar('quart') + '</div>',
      ['2 pints fill 1 quart.', 'Each pint is 2 cups.', '2 + 2 = 4 cups in a quart.'], '2 pints = 1 quart = 4 cups.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: weight', run: function (sc) {
    G4.worked(sc, 'How <em>heavy</em>? Pick the unit.', '<div style="text-align:center"><img src="/pics/px-pin.webp" alt="a pin" style="height:90px;object-fit:contain;margin:0 18px"><img src="/pics/px-dog.webp" alt="a dog" style="height:110px;object-fit:contain;margin:0 18px"></div>',
      ['A pin is light. Use ounces or grams.', 'A dog is heavy. Use pounds or kilograms.', 'Small units for small things.'], 'Light: ounces, grams. Heavy: pounds, kilograms.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each pint is 2 cups.', false]; PV.ask(sc, toCups('pint'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count 2 cups for each pint.', true];
    PV.ask(sc, { kind: 'who', say: '3 pints. How many cups? Who\'s right?', show: '<div style="text-align:center">' + jar('pint', 3) + '</div>',
      opts: [{ name: 'Eli', say: '3 cups.', pic: PIC.eli }, { name: 'Dovid', say: '6 cups. 2, 4, 6.', pic: PIC.dovid }, { name: 'Avi', say: '5 cups.', pic: PIC.avi }], right: 1,
      why: 'Each pint is 2 cups: 2 + 2 + 2 = 6. Eli kept the same number.', pay: 'Dovid counted by 2s!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Change both to cups.', true]; PV.ask(sc, more(['quart', 1, 'cup', 3]), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Light or heavy?', true]; PV.ask(sc, unit(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: fill the Kiddush urn, five jugs, each changed to cups */
  var JUGS = [['pint', 2], ['quart', 1], ['pint', 3], ['quart', 2], ['pint', 1]], bi = 0, tot = 0;
  S.push({ id: 'big', sec: 'build', label: 'Fill the urn', run: function bigRun(sc) {
    var j = JUGS[bi], it = toCups(j[0]); it.n = j[1] * CUPS[j[0]]; it.say = 'Jug ' + (bi + 1) + ': ' + pl(j[1], j[0]) + '. How many cups?';
    it.show = '<div style="text-align:center">' + jar(j[0], j[1]) + '</div>'; it.why = '1 ' + j[0] + ' is ' + CUPS[j[0]] + ' cups. ' + (j[1] > 1 ? rep(j[1], CUPS[j[0]]) + ' = ' : '') + '<b>' + it.n + ' cups</b>.'; it.pay = 'Into the urn!';
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Fill the urn: ' + tot + ' cups so far.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } tot += it.n; PV.log.product.push({ who: 'Jug ' + (bi + 1), slip: it.n + ' cups' }); bi++; if (bi < JUGS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Fill the urn', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 24, max: 2, say: 'Add your five jugs. How many cups in the urn?', show: BG('4 + 4 + 6 + 8 + 2 = ?'), short: 'urn total', why: '4 + 4 + 6 + 8 + 2 = <b>24 cups</b>. The urn is full!', pay: 'The urn is full!' }, 'learn', PV.go);
  } });
  /* What went wrong? pints counted as cups, or quarts as 2 cups, at random */
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    var pt = R(0, 1) === 1, n = pt ? R(2, 4) : R(2, 3);
    PV.ask(sc, { kind: 'pick', say: pt ? 'Eli says ' + n + ' pints is ' + n + ' cups. What went wrong?' : 'Eli says ' + n + ' quarts is ' + (n * 2) + ' cups. What went wrong?',
      show: '<div style="text-align:center">' + jar(pt ? 'pint' : 'quart', n) + '</div>' + G4.oopsShow(PIC.eli, 'Eli', (pt ? n : n * 2) + ' cups!'),
      opts: [pt ? 'Each pint is 2 cups.' : 'Each quart is 4 cups.', pt ? 'A pint is smaller than a cup.' : 'A quart is smaller than a cup.', 'Nothing. It is right.'], right: 0,   /* one right choice in each case */ n: pt ? 'pint 2' : 'quart 4',
      why: pt ? n + ' pints is ' + rep(n, 2) + ' = <b>' + (n * 2) + ' cups</b>.' : n + ' quarts is ' + rep(n, 4) + ' = <b>' + (n * 4) + ' cups</b>.', pay: 'Change to cups first!' }, 'learn', function () {
      PV.ask(sc, toCups(pt ? 'pint' : 'quart'), 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(23, 68), b = R(12, 29), q = R(2, 4);
    G4.mixed(sc, [
      { kind: 'pad', n: a + b, max: 3, say: 'Add. ' + a + ' + ' + b + ' = ?', show: BG(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' },
      { kind: 'pad', n: q * 25, max: 3, say: q + ' quarters. How many cents?', show: BG(rep(q, '25¢') + ' = ?'), short: q + ' quarters', why: '25, 50' + (q > 2 ? ', 75' : '') + (q > 3 ? ', 100' : '') + ': <b>' + (q * 25) + '¢</b>.' },
      { kind: 'pick', say: 'It is half past 3. Where is the long hand?', show: BG('3:30'), opts: ['On the 6', 'On the 3', 'On the 12'], right: 0, n: 'on 6', short: 'half past 3', why: 'Half past: the long hand is on the <b>6</b>.' },
      I.m()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can measure in <em>cups, pints and quarts</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The Kiddush urn', home: 'Fill a cup with water. How many cups fill a big bottle?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.cover, PIC.coverAlt]], id: 'g2-cap1', skill: 'I can measure in cups, pints and quarts, and pick a unit for weight.', builds: 'Measuring in centimeters (len2)', grower: { label: 'Cups in the urn', slots: 40 }, screens: S }); });
})();
