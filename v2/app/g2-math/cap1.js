/* v2/app/g2-math/cap1.js: Grade 2 Math, cups, pints and quarts; pounds or ounces (from 1.0 MATH.MEAS Grade 2; game Market Street m2-cap, MKT.CAP.L03).
   I can measure milk in cups, pints and quarts, and tell light (ounces, grams) from heavy (pounds, kilograms). Builds on len2 (a unit is a size you count).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Market Street (the milk stall) does the practice.
   The world of the unit: Market Street (mkt2.js), here the milk stall. The units are the game's glass, bottle and pitcher pictures that open into the small ones inside
   them (the act of u3.js: 1 quart opens into 2 pints, 1 pint into 2 cups), on the Market Street scene.
   Three ways, each a Watch me then a Together:
     open the big one: tap each quart (or pint) to open it, count the small ones (2 quarts = 4 pints).
     fill with big ones: lay quarts until there are 8 cups (8 cups = 2 quarts).
     light or heavy: put each thing in the light basket (ounces, grams) or the heavy one (pounds, kilograms) (M2.weigh).
   Deepen: quart to cups (4 in each), which holds more, and light or heavy. The mistake taught head-on (check): 2 quarts called 2 cups.
   Teach it again another way (L.reteach): the table 1 quart = 2 pints = 4 cups, then a question from it.
   Game half: Market Street (MKT.CAP.L03, level m2-cap). */
(function () {
  var R = PV.rnd;
  var QP = ['quart', 'quarts', 'pint', 'pints', 2, 4, 'milk'], PC = ['pint', 'pints', 'cup', 'cups', 2, 5, 'milk'], QC = ['quart', 'quarts', 'cup', 'cups', 4, 3, 'milk'];
  /* the game's own glass (1 cup), bottle (1 pint) and pitcher (1 quart): market/game.js JP (review 2026-12-21: no more bars drawn in code) */
  U3.PIC = { cup: '/pics/kabc-pic-milk.webp', pint: '/pics/px-milk.webp', quart: '/pics/px-pitcher.webp' };
  var pl = function (k, f, small) { return k + ' ' + (small ? (k === 1 ? f[2] : f[3]) : (k === 1 ? f[0] : f[1])); };
  var down = function (f, k, o) { o = o || {}; k = k || R(2, f[5]); return U3.down({ f: f, k: k, tags: o.tags, say: 'Zeidy needs ' + pl(k, f) + '. How many ' + f[3] + '?', short: 'down ' + f[0] + f[2] + k,
    why: '1 ' + f[0] + ' = ' + f[4] + ' ' + f[3] + '. ' + k + ' × ' + f[4] + ' = <b>' + k * f[4] + ' ' + f[3] + '</b>.' }); };
  var up = function (f, k, o) { o = o || {}; k = k || R(2, f[5]); return U3.up({ f: f, k: k, tags: o.tags, say: 'Make ' + pl(k * f[4], f, true) + '. Use ' + f[1] + '.', short: 'up ' + f[0] + f[2] + k,
    why: 'Each ' + f[0] + ' holds ' + f[4] + ' ' + f[3] + '. ' + pl(k, f) + ' hold ' + pl(k * f[4], f, true) + '. <b>' + pl(k, f) + '</b>.' }); };
  var I = {
    qp: function () { return down(QP); }, pc: function () { return down(PC); }, qc: function () { return down(QC); },
    fill: function () { return up(R(0, 1) ? QC : PC); }, fillQ: function () { return up(QP); },
    more: function () { var c = R(2, 5), b = R(0, 1) ? ['1 quart', 4] : [R(1, 2) === 1 ? '1 pint' : '2 pints', 0]; if (!b[1]) b[1] = b[0] === '1 pint' ? 2 : 4;
      var right = c > b[1] ? 0 : c < b[1] ? 1 : 2;
      return { kind: 'pick', say: c + ' cups or ' + b[0] + '. Which holds more?', opts: [c + ' cups', b[0], 'They hold the same'], right: right, n: ['cups', 'jug', 'same'][right], short: 'more ' + c + b[0],
        keepDraw: function () { U3.show(b[0] === '1 quart' ? QC : PC, b[0] === '2 pints' ? 2 : 1, { open: 0 }); }, why: b[0] + ' = ' + b[1] + ' cups. ' + c + ' cups ' + (right === 2 ? 'is the same.' : right ? 'is less.' : 'is more.') }; },
    /* light or heavy: two light things and two heavy ones into their baskets (the game asks ounces, pounds, grams and kilograms) */
    weigh: function (met) { var T = M2.THINGS, l = PV.shuf(T.filter(function (x) { return !x.h; })).slice(0, 2), h = PV.shuf(T.filter(function (x) { return x.h; })).slice(0, 2), its = PV.shuf(l.concat(h));
      if (met == null) met = R(0, 1); var U = M2.wunits(met);
      return M2.weigh({ items: its, met: met, plain: true, short: 'weigh ' + its.map(function (x) { return x.w; }).join(','), why: 'Light things: <b>' + U[0] + '</b>. Heavy things: <b>' + U[1] + '</b>.' }); },
    /* the usual mistake: he counted the jars, not the cups */
    oops: function () { var k = R(2, 3), nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: k + ' quarts. ' + nm + ' says ' + k + ' cups. What went wrong?', keepDraw: function () { U3.show(QC, k, { open: k, tags: true }); },
        opts: ['He counted quarts. It is ' + k * 4 + ' cups.', 'A quart is 2 cups. It is ' + k * 2 + ' cups.', 'A quart is 3 cups. It is ' + k * 3 + ' cups.'], right: 0, n: 'quarts not cups', short: 'oops ' + k,
        why: '1 quart = 4 cups. ' + k + ' × 4 = <b>' + k * 4 + ' cups</b>, not ' + k + '.' }; }
  };
  var LEVELS = [
    { name: 'Open the big one', n: 2, gen: function (k) { return k ? I.pc() : I.qp(); } },
    { name: 'Which holds more', n: 2, gen: function (k) { return k ? I.fill() : I.more(); } },
    { name: 'Light or heavy', n: 2, gen: function (k) { return k ? I.weigh() : I.qc(); } }
  ];
  var prev1 = null;   /* a new check never starts with the question the last one started with */
  var checkSet = function () { var set, t = 0, ks; do { set = [I.qc(), I.fill(), I.oops(), I.pc(), I.fillQ(), I.weigh()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && (ks.some(function (x, i) { return ks.indexOf(x) !== i; }) || set[0].short === prev1)); prev1 = set[0].short; return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: cups, pints and quarts.') + '<p class="hline">1 quart holds 4 cups.</p>'); U3.show(QC, 1, { open: 1, tags: true }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 16, max: 2, say: 'Warm-up. Count by 4s.', show: '<div class="num" style="text-align:center">4, 8, 12, <span style="color:#e0452b">?</span></div>', short: 'wu', why: '4, 8, 12, <b>16</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    U3.demo(sc, 'Watch me open <em>2 quarts</em>.', [{ f: QP, k: 2, open: 0, line: 'Zeidy needs 2 quarts.' }, { f: QP, k: 2, open: 1, tags: true, line: '1 quart opens into 2 pints.' },
      { f: QP, k: 2, open: 2, tags: true, line: 'The next one: 4 pints.' }, { f: QP, k: 2, open: 2, tags: true, line: '2 quarts = <b>4 pints</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Open each pint. Count the cups: 2, 4, 6.', false]; PV.ask(sc, down(PC, 3, { tags: true }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    U3.demo(sc, 'Watch me fill <em>8 cups</em> with quarts.', [{ f: QC, k: 0, open: 0, line: 'A quart holds 4 cups.' }, { f: QC, k: 1, open: 1, tags: true, line: '1 quart: 4 cups.' },
      { f: QC, k: 2, open: 2, tags: true, line: '2 quarts: 8 cups. Stop!' }, { f: QC, k: 2, open: 2, tags: true, line: '8 cups = <b>2 quarts</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each quart holds 2 pints. Stop at 6 pints.', false]; PV.ask(sc, up(QP, 3, { tags: true }), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    U3.demo(sc, 'Watch me: <em>which holds more</em>?', [{ f: QC, k: 1, open: 0, line: '3 cups or 1 quart?' }, { f: QC, k: 1, open: 1, tags: true, line: 'Open the quart: 4 cups.' },
      { f: QC, k: 1, open: 1, tags: true, line: '4 cups is more than 3 cups.' }, { f: QC, k: 1, open: 1, tags: true, line: 'The <b>quart</b> holds more.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['1 pint is 2 cups. 2 pints is 4 cups.', false];
    PV.ask(sc, { kind: 'pick', say: '5 cups or 2 pints. Which holds more?', opts: ['5 cups', '2 pints', 'They hold the same'], right: 0, n: '5 cups', short: 'we3',
      keepDraw: function () { U3.show(PC, 2, { open: 2, tags: true }); }, why: '2 pints = 4 cups. <b>5 cups</b> is more.' }, 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me', run: function (sc) { var T = M2.THINGS, W = [T[0], T[4], T[2], T[5]], w = function (k, g, met) { return { items: W, k: k, glow: g, met: met }; };
    M2.demo(sc, 'Watch me: <em>light or heavy</em>?', [{ weigh: w(0, 0), line: 'A pin is light. We weigh it in ounces.' }, { weigh: w(1, 1), line: 'A dog is heavy. We weigh it in pounds.' },
      { weigh: w(2, 0, 1), line: 'Light things: ounces or grams.' }, { weigh: w(4, null, 1), line: 'Heavy things: pounds or kilograms.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var T = M2.THINGS; PV.nextHint = ['Light like a pin? Heavy like a dog?', false];
    PV.ask(sc, M2.weigh({ items: [T[2], T[6], T[3], T[7]], met: 0, short: 'we4', why: 'An apple and keys are light: <b>ounces</b>. A pony and hay are heavy: <b>pounds</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can measure <em>cups, pints and quarts</em>!', pic: M2.END.pic, alt: M2.END.alt, title: 'Market Street', home: 'Pour water at home: how many cups fill a jar?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): the table 1 quart = 2 pints = 4 cups. */
  var reteach = function (sc, back) { var k = R(2, 4), tb = '<p class="hline" style="font-size:24px">1 quart = 2 pints = 4 cups<br>1 pint = 2 cups</p>';
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: a table!') + tb); U3.show(QC, 1, { open: 1, tags: true });
    PV.next('Show me', function () { PV.nextHint = ['1 pint = 2 cups. Count by 2s.', false];
      PV.ask(sc, { kind: 'pad', n: k * 2, max: 2, say: k + ' pints. How many cups?', show: tb, short: 'table ' + k, keepDraw: function () { U3.show(PC, k, { open: k, tags: true }); }, why: k + ' × 2 = <b>' + k * 2 + ' cups</b>.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M2.SCENE, reteach: reteach, grower: { label: 'Jugs', slots: 20 }, id: 'g2-cap1', game: { game: 'market', skill: 'MKT.CAP.L03' },
    skill: 'I can measure milk. I know ounces and pounds.', builds: 'len2: a unit is a size you count', screens: S }); });
})();
