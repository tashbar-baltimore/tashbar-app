/* v2/app/g2-math/frac1.js: Grade 2 Math, halves, thirds and fourths (from 1.0 MATH.GEO Grade 2 "Halves and quarters"; game The Bakery B2, BAKE.FRAC.L02).
   I can cut halves, thirds and fourths. Builds on Grade 1 halves and quarters (g1-math/half).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Bakery (Fair shares) does the practice.
   The world: the bakery counter of the game (bake2.js), a honey cake from above (bake-cake-top) with 12 dots around its rim. A cut goes
   from the middle to a dot; equal parts = cuts the same number of dots apart. He acts on the cake:
     halves and fourths: one cut through the middle (6 dots apart), then a second across (3 apart) (B2.cut);
     thirds: from the middle, every 4 dots (B2.cut);
     box and compare: box 1 third, 3 fourths, the whole (B2.box); one third is bigger than one fourth: fewer parts, bigger parts (B2.big).
   The mistake taught head-on (check): pieces that are not the same size are not halves, thirds or fourths.
   Teach it again another way (L.reteach): hop the dots: how many dots apart for each piece.
   Game half: The Bakery (BAKE.FRAC.L02, level B2). Old version (Melava Malka, shapes drawn in code, mixed review) replaced 2026-12-21. */
(function () {
  var R = PV.rnd, NM = B2.NAME, who = ['Dovid', 'Avi', 'Eli', 'Moshe', 'Chaim', 'Yaakov'];
  var I = {
    cut: function (n) { n = n || [2, 3, 4][R(0, 2)]; return B2.cut({ n: n, short: 'cut ' + n + R(0, 99) }); },
    box: function (n, k) { n = n || R(2, 4); k = k || R(1, n); var w = who[R(0, 5)], nm = k === 1 ? 'one ' + NM[n][0] : k === n ? 'the whole cake' : k + ' ' + NM[n][1];
      return B2.box({ n: n, k: k, say: w + ' wants ' + nm + '. Box it.', short: 'box ' + n + k + w, why: k === n ? 'The whole cake is <b>' + n + ' ' + NM[n][1] + '</b>. Box them all.' : 'The cake is in ' + n + ' equal parts. Box <b>' + k + '</b> of them.' }); },
    big: function () { var p = PV.shuf([[2, 3], [2, 4], [3, 4], [3, 2], [4, 2], [4, 3]])[0]; return B2.big({ a: p[0], b: p[1], short: 'big ' + p.join('') }); },
    /* the usual mistake: pieces not the same size called halves, thirds or fourths */
    oops: function () { var n = R(2, 4), bad = { 2: [[0, 5], [1, 8]], 3: [[0, 3, 8], [0, 5, 9]], 4: [[0, 2, 6, 9], [1, 3, 7, 10]] }[n][R(0, 1)], w = who[R(0, 5)];
      return { kind: 'pick', say: w + ' says these are ' + NM[n][1] + '. What went wrong?', keepDraw: function () { B2.cake({ cakes: [{ cuts: bad, marks: true }] }); },
        opts: ['The ' + n + ' pieces are not the same size.', NM[n][1].charAt(0).toUpperCase() + NM[n][1].slice(1) + ' need ' + (n + 1) + ' pieces. Cut once more.', 'It is fine. Any ' + n + ' pieces are ' + NM[n][1] + '.'],
        right: 0, n: 'not same', short: 'oops ' + bad.join(''), why: NM[n][1].charAt(0).toUpperCase() + NM[n][1].slice(1) + ' are <b>' + n + ' pieces the same size</b>. Hop ' + 12 / n + ' dots for each cut.' }; }
  };
  var LEVELS = [
    { name: 'Cut it fair', n: 2, gen: function (k) { return I.cut(k ? 3 : [2, 4][R(0, 1)]); } },
    { name: 'Box it', n: 2, gen: function (k) { return k ? I.box(4, R(2, 3)) : I.box(3, R(1, 2)); } },
    { name: 'Which is bigger', n: 2, gen: function (k) { var n = R(2, 4); return k ? I.box(n, n) : I.big(); } }
  ];
  var prev1 = null;   /* a new check never starts with the question the last one started with */
  var checkSet = function () { var set, t = 0, ks; do { set = [I.cut(3), I.box(4), I.oops(), I.big(), I.cut(4), (function () { var n = R(2, 4); return I.box(n, n); })()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && (ks.some(function (x, i) { return ks.indexOf(x) !== i; }) || set[0].short === prev1)); prev1 = set[0].short; return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: cut cakes into fair pieces.') + '<p class="hline">Fair pieces are all the same size.</p>'); B2.cake({ cakes: [{ cuts: [0, 6] }, { cuts: [0, 4, 8] }, { cuts: [0, 3, 6, 9] }] }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { PV.nextHint = ['The cake is in 2 equal parts. Box 1.', false];
    PV.ask(sc, B2.box({ n: 2, k: 1, say: 'Warm-up. Eli wants one half. Box it.', short: 'wu', why: 'One of the 2 equal parts: <b>one half</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    B2.demo(sc, 'Watch me cut <em>halves and fourths</em>.', [{ cakes: [{ marks: true }], line: 'Cuts go from the middle to a dot.' },
      { cakes: [{ cuts: [0, 6], marks: true }], line: 'Straight through the middle: 2 halves.' }, { cakes: [{ cuts: [0, 3, 6, 9], marks: true }], line: 'Cut across: 4 fourths.' },
      { cakes: [{ cuts: [0, 3, 6, 9], marks: true }], line: 'Cut to cut: 3 hops each. <b>Fair!</b>' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Through the middle, then across.', false]; PV.ask(sc, I.cut(4), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    B2.demo(sc, 'Watch me cut <em>thirds</em>.', [{ cakes: [{ cuts: [0], marks: true }], line: 'Cut from the middle to the top.' },
      { cakes: [{ cuts: [0, 4], marks: true }], line: 'Hop 4 dots. Cut.' }, { cakes: [{ cuts: [0, 4, 8], marks: true }], line: 'Hop 4 dots. Cut.' },
      { cakes: [{ cuts: [0, 4, 8], marks: true }], line: '3 pieces the same size: <b>thirds</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop 4 dots for each cut.', false]; PV.ask(sc, I.cut(3), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) { var T = [0, 4, 8];
    B2.demo(sc, 'Watch me <em>box</em> and <em>compare</em>.', [{ cakes: [{ cuts: T, boxed: [0] }], box: '1 of 3', line: 'Box 1 piece: <b>one third</b>.' },
      { cakes: [{ cuts: T, boxed: [0, 1, 2] }], box: '3 of 3', line: '3 thirds: the whole cake.' },
      { cakes: [{ cuts: T, glow: 0 }, { cuts: [0, 3, 6, 9], glow: 0 }], line: 'One third or one fourth?' },
      { cakes: [{ cuts: T, glow: 0 }, { cuts: [0, 3, 6, 9], glow: 0 }], line: 'Fewer pieces, bigger pieces. <b>The third.</b>' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The cake is in 4 pieces. Box 3.', false]; PV.ask(sc, I.box(4, 3), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can cut <em>fair pieces</em>!', pic: B2.END.pic, alt: B2.END.alt, title: 'The Bakery', home: 'Cut a sandwich in halves at home.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, M2): hop the dots: fair pieces are the same number of dots apart. */
  var reteach = function (sc, back) { var n = [2, 3, 4][R(0, 2)], cuts = B2.even(n), dr = function () { B2.cake({ cakes: [{ cuts: cuts, marks: true }] }); };
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: count hops!') + '<p class="hline">12 dots go around the cake.</p>'); dr();
    PV.next('Show me', function () { PV.nextHint = ['Count the dots from one cut to the next.', false];
      PV.ask(sc, { kind: 'pad', n: 12 / n, max: 1, say: NM[n][1].charAt(0).toUpperCase() + NM[n][1].slice(1) + '. Hops from cut to cut?', short: 'dots ' + n, keepDraw: dr,
        why: '<b>' + 12 / n + '</b> hops for each piece. All the same: fair.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: B2.SCENE, reteach: reteach, grower: { label: 'Cakes', slots: 20 }, id: 'g2-frac1', game: { game: 'bakery', skill: 'BAKE.FRAC.L02' },
    skill: 'I can cut halves, thirds and fourths.', builds: 'Grade 1 halves and quarters', screens: S }); });
})();
