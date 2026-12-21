/* v2/app/g2-math/data1.js: Grade 2 Math, bar graphs (from 1.0 MATH.STAT Grade 2 "Picture graphs and bar graphs"; game Market Street m2-graph, MKT.STAT.L03).
   I can read and make bar graphs. Builds on len2 (how much longer: the same as how many more).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; Market Street (the bar graph) does the practice.
   The world of the unit: Market Street (mkt2.js), Eli's fruit stall. What the stall sold is a bar graph on the stall board, big on the scene
   (in the card on a phone), with the game's own fruit (M2.graph). He acts on the graph:
     read a bar: tap the number on the side across from the top of the bar (M2.gread);
     make a bar: tap where the bar ends, it grows there (M2.gset);
     how many more: stretch the short bar up to the tall one, the steps added are the answer (M2.gmore, as len1/len2 stretch the ribbon);
     in all: add two bars.
   Watch me 1 turns a picture graph (one fruit for each sold) into a bar, so the game's picture graph is taught too.
   The mistake taught head-on (check): for "how many more" he gave the tall bar's number. Teach it again another way (L.reteach): count the pictures.
   Game half: Market Street (MKT.STAT.L03, level m2-graph). Old version (class stickers, picture graphs, mixed review) replaced 2026-12-21. */
(function () {
  var R = PV.rnd, F = M2.FR;
  var data = function () { var v = []; while (v.length < 4) { var x = R(1, 9); if (v.indexOf(x) < 0) v.push(x); } return v; };
  var big = function (v) { return v.indexOf(Math.max.apply(null, v)); };
  var I = {
    read: function () { var v = data(), i = R(0, 3); return M2.gread({ v: v, i: i, short: 'read ' + v.join('') + i }); },
    set: function () { var v = data(), i = R(0, 3); return M2.gset({ v: v, i: i, short: 'set ' + v.join('') + i }); },
    more: function () { var v, i, j, t = 0; do { v = data(); i = big(v); j = R(0, 3); } while ((j === i || v[i] - v[j] < 2) && ++t < 50);
      return M2.gmore({ v: v, i: i, j: j, short: 'more ' + v.join('') + j }); },
    all4: function () { var v = data(), n = v[0] + v[1] + v[2] + v[3];
      return { kind: 'pad', n: n, max: 2, say: 'How much fruit in all?', short: 'all4 ' + v.join(''), keepDraw: function () { M2.graph({ v: v }); }, why: v.join(' + ') + ' = <b>' + n + '</b>.' }; },
    all: function () { var v = data(), p = PV.shuf([0, 1, 2, 3]).slice(0, 2).sort(), n = v[p[0]] + v[p[1]];
      return { kind: 'pad', n: n, max: 2, say: 'How many ' + F[p[0]] + ' and ' + F[p[1]] + ' in all?', short: 'all ' + v.join('') + p.join(''), keepDraw: function () { M2.graph({ v: v }); },
        why: F[p[0]] + ': ' + v[p[0]] + '. ' + F[p[1]] + ': ' + v[p[1]] + '. ' + v[p[0]] + ' + ' + v[p[1]] + ' = <b>' + n + '</b>.' }; },
    /* the usual mistake: for "how many more" he read the tall bar */
    oops: function () { var v, i, j, t = 0; do { v = data(); i = big(v); j = R(0, 3); } while ((j === i || v[i] - v[j] < 2 || v[i] === 2 * v[j]) && ++t < 50);
      var a = v[i], b = v[j], nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: nm + ' says ' + a + ' more ' + F[i] + ' than ' + F[j] + '. What went wrong?', keepDraw: function () { M2.graph({ v: v, glow: j }); },
        opts: ['He read the ' + F[i] + '. It is ' + (a - b) + ' more.', 'He must add them. It is ' + (a + b) + ' more.', 'He read the ' + F[j] + '. It is ' + b + ' more.'], right: 0, n: 'read tall', short: 'oops ' + v.join('') + j,
        why: 'From ' + b + ' up to ' + a + '. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b> more, not ' + a + '.' }; }
  };
  var LEVELS = [
    { name: 'Read and make', n: 2, gen: function (k) { return k ? I.set() : I.read(); } },
    { name: 'How many more', n: 2, gen: function (k) { return k ? I.read() : I.more(); } },
    { name: 'In all', n: 2, gen: function (k) { return k ? I.more() : I.all(); } }
  ];
  var prev1 = null;   /* a new check never starts with the question the last one started with */
  var checkSet = function () { var set, t = 0, ks; do { set = [I.read(), I.set(), I.oops(), I.more(), PV.rnd(0, 1) ? I.all() : I.all4(), I.set()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && (ks.some(function (x, i) { return ks.indexOf(x) !== i; }) || set[0].short === prev1)); prev1 = set[0].short; return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: read and make bar graphs.') + '<p class="hline">Eli sold fruit. The bars show how many.</p>'); M2.graph({ v: [5, 3, 7, 2] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(6, 9), b = R(2, a - 2);
    PV.ask(sc, { kind: 'pad', n: a - b, max: 2, say: 'Warm-up. How many hops from ' + b + ' to ' + a + '?', show: M2.hops(b, a), short: 'wu', why: 'From ' + b + ' to ' + a + ': <b>' + (a - b) + '</b> hops.' }, 'learn', PV.go); } });
  var V1 = [5, 3, 7, 2];
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    M2.demo(sc, 'Watch me read <em>a bar</em>.', [{ graph: { v: V1, pics: true, glow: 0 }, line: 'One picture for each apple he sold.' },
      { graph: { v: V1, glow: 0 }, line: 'Fill them in. Now it is a bar.' }, { graph: { v: V1, glow: 0, across: 0 }, line: 'Go across from the top: 5.' }, { graph: { v: V1, across: 0 }, line: 'He sold <b>5 apples</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Go across from the top of the bar.', false];
    PV.ask(sc, M2.gread({ v: [4, 6, 2, 8], i: 1, short: 'we1' }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) { var V = [5, 3, 7, 6];
    M2.demo(sc, 'Watch me make <em>a bar</em>.', [{ graph: { v: V, set: 3, setv: 0, glow: 3 }, line: 'He sold 6 grapes.' },
      { graph: { v: V, set: 3, setv: 0, glow: 3, across: 3 }, line: 'Find 6 on the side.' }, { graph: { v: V, glow: 3, fresh: 3 }, line: 'The bar goes up to 6.' }, { graph: { v: V }, line: 'Now the graph shows <b>6 grapes</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find 5 on the side. Tap there.', false];
    PV.ask(sc, M2.gset({ v: [2, 7, 5, 4], i: 2, short: 'we2' }), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) { var V = [8, 3, 5, 6];
    M2.demo(sc, 'Watch me: <em>how many more</em>?', [{ graph: { v: V, glow: 1 }, line: 'Apples: 8. Pears: 3.' }, { graph: { v: V, glow: 1, grow: { j: 1, to: 8 } }, line: 'Make pears as tall: 4, 5, 6, 7, 8.' },
      { graph: { v: V, grow: { j: 1, to: 8 } }, line: 'I added 5. 8 − 3 = 5.' }, { graph: { v: V }, line: '<b>5 more</b> apples than pears.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Make the bananas as tall as the grapes.', false];
    PV.ask(sc, M2.gmore({ v: [3, 5, 2, 9], i: 3, j: 2, short: 'we3' }), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me', run: function (sc) { var V = [4, 6, 3, 7];
    M2.demo(sc, 'Watch me: <em>in all</em>.', [{ graph: { v: V, glow: 0, across: 0 }, line: 'Apples: 4.' }, { graph: { v: V, glow: 1, across: 1 }, line: 'Pears: 6.' },
      { graph: { v: V }, line: '4 + 6 = 10. <b>10</b> in all.' }, { graph: { v: V }, line: 'All four: 4 + 6 + 3 + 7 = <b>20</b>.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var V = [2, 8, 5, 3]; PV.nextHint = ['Read both bars. Then add.', false];
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'How many bananas and grapes in all?', short: 'we4', keepDraw: function () { M2.graph({ v: V }); }, why: 'Bananas: 5. Grapes: 3. 5 + 3 = <b>8</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can read and make <em>bar graphs</em>!', pic: M2.END.pic, alt: M2.END.alt, title: 'Market Street', home: 'Count the fruit at home. Make a bar graph.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): count the pictures (the bar as a picture graph). */
  var reteach = function (sc, back) { var v = data(), i = R(0, 3), dr = function () { M2.graph({ v: v, pics: true, glow: i }); };
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: count the pictures!') + '<p class="hline">One picture for each one sold.</p>'); dr();
    PV.next('Show me', function () { PV.nextHint = ['Count the ' + F[i] + ' one by one.', false];
      PV.ask(sc, { kind: 'pad', n: v[i], max: 2, say: 'How many ' + F[i] + '?', short: 'pics ' + i, keepDraw: dr, why: 'Count them: <b>' + v[i] + '</b>. The bar ends at ' + v[i] + ' too.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: M2.SCENE, reteach: reteach, grower: { label: 'Fruit', slots: 20 }, id: 'g2-data1', game: { game: 'market', skill: 'MKT.STAT.L03' },
    skill: 'I can read and make bar graphs.', builds: 'len2: how much longer', screens: S }); });
})();
