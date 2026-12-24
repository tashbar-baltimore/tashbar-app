/* v2/app/g2-math/times0.js: Level 2 Math, equal groups of 2, 5 and 10 (MATH.OPS.L03.12).
   I can count equal groups by 2s, 5s and 10s. Builds on num2 (rows that are the same) and num1 (counting the pairs by 2s).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-20): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit (num1, num2, times0, share0): Zeidy's farm stand.
   Zeidy fills baskets with the same number of apples. One tap on the barrel fills one basket (it.step), so he counts the baskets
   himself by 2s, 5s or 10s: 4 baskets of 5: 5, 10, 15, 20.
   Plain words (HoS 2026-12-20): "Count by 5s" is what he does, said with the numbers.
   The mistake taught head-on: he counts the baskets by 1s (4 baskets of 5: 5, 6, 7, 8).
   Teach it again another way (L.reteach): hops on the number line, one hop of 5 at a time.
   Game half: The Sky Bridges (games/half.js, MATH.OPS.L03.12). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  /* g baskets of c apples on the stand (scene g2-farm-stand-wide (order L23-FARM): each basket place shows the basket
     picture g2-farm-basket, placed; the style at the bottom). Inside a basket the apples sit 2 across. */
  var groups = function (g, c) { var ac = c > 6 ? 3 : 2, sl = [], rings = '', W = ac === 3 ? 15 : c === 2 ? 11 : 12, gap = Math.min(16, 64 / g), x0 = 50 - (g - 1) * gap / 2, rowsN = Math.ceil(c / ac), top = 70 - (rowsN - 1) * 6.5;   /* on the counter of g2-farm-stand-wide; 3 across in a basket of more than 6 */
    for (var i = 0; i < g; i++) { var cx = x0 + i * gap;
      rings += '<span class="pv-slot pv-ring" style="left:' + cx + '%;top:' + (top + (rowsN - 1) * 3.25) + '%;width:' + W + '%;height:' + (rowsN * 6.5 + 6) + '%"></span>';
      for (var k = 0; k < c; k++) sl.push([cx + (ac === 3 ? (k % 3 - 1) * 4.4 : k % 2 ? 2.6 : -2.6), top + Math.floor(k / ac) * 6.5]); }
    return { slots: sl, rings: rings }; };
  var APPLE = ['/pics/kabc-pic-apple.webp'];
  var BARREL = { src: '/pics/kabc-pic-apple.webp', x: 91, y: 82, w: 10, label: 'the apple barrel: fill one basket', cue: 'Tap the apple to fill a basket.' };
  var fill = function (o) { var L = groups(o.g, o.c); o.kind = 'scene'; o.frame = true; o.pname = 'apple'; o.gname = 'basket'; o.step = o.c; o.slots = L.slots; o.underHtml = L.rings; o.pieces = APPLE; o.size = 4.6; o.pile = BARREL; return o; };
  var by = function (g, c) { var a = []; for (var i = 1; i <= g; i++) a.push(i * c); return a; };
  var whyBy = function (g, c) { return g + ' baskets of ' + c + '. Count by ' + c + 's: ' + by(g, c).join(', ') + '. <b>' + (g * c) + '</b> apples.'; };
  /* sizes 2, 5 and 10; never the three the guide showed (3 of 2, 4 of 5, 3 of 10) */
  var gc = function (c) { var g, t = 0, shown = { 2: 3, 5: 4, 10: 3 }; c = c || [2, 5, 10][R(0, 2)];
    do { g = c === 10 ? R(2, 5) : c === 5 ? R(2, 5) : R(2, 5); } while ((g === shown[c] || g === c) && ++t < 20); return [g, c]; };
  var I = {
    fill: function (c) { var p = gc(c), g = p[0]; c = p[1];
      return fill({ op: '+', a: 0, b: g * c, g: g, c: c, n: g * c, say: 'Fill ' + g + ' baskets. Put ' + c + ' in each.', qsay: g + ' baskets of ' + c + '. How many apples?', short: g + ' baskets of ' + c, why: whyBy(g, c) }); },
    story: function () { var p = gc(), g = p[0], c = p[1], nm = ['Avi', 'Shmuli', 'Dovid'][R(0, 2)];
      return fill({ op: '+', a: 0, b: g * c, g: g, c: c, n: g * c, say: nm + ' fills ' + g + ' baskets with ' + c + ' each. Fill them.', qsay: nm + ' fills ' + g + ' baskets with ' + c + ' each. How many apples?', short: 'story ' + g + ' of ' + c, why: whyBy(g, c) }); },
    /* the count that fits the baskets (then, with the apples kept in the picture) */
    which: function () { var p = gc(), g = p[0], c = p[1], L = groups(g, c), one = []; for (var i = 1; i <= g; i++) one.push(c + i - 1);
      var it = fill({ op: '+', a: 0, b: g * c, g: g, c: c, n: g * c, say: 'Fill ' + g + ' baskets. Put ' + c + ' in each.', qsay: g + ' baskets of ' + c + '. How many apples?', short: g + ' baskets of ' + c, why: whyBy(g, c) });
      it.then = { keepScene: { op: '+', a: 0, b: g * c, slots: L.slots, underHtml: L.rings, pieces: APPLE, size: 4.6, frame: true }, kind: 'pick', say: 'Which count fits ' + g + ' baskets of ' + c + '?',
        opts: [by(g, c).join(', '), one.join(', '), by(g + 1, c).join(', ')], right: 0, n: by(g, c).join(', '), short: 'count ' + g + ' of ' + c, why: 'Each basket has ' + c + '. Count by ' + c + 's: ' + by(g, c).join(', ') + '.' };
      return it; },
    /* the usual mistake (check): he counts the baskets by 1s */
    oops: function () { var c = [5, 10][R(0, 1)], g = c === 5 ? R(3, 4) : R(3, 5), nm = ['Eli', 'Chaim', 'Naftali'][R(0, 2)], one = []; for (var i = 1; i <= g; i++) one.push(c + i - 1);
      var L = groups(g, c);
      return { keepScene: { op: '+', a: 0, b: g * c, slots: L.slots, underHtml: L.rings, pieces: APPLE, size: 4.6, frame: true }, kind: 'pick', say: nm + ' counts ' + g + ' baskets of ' + c + '. He says ' + one.join(', ') + '. What went wrong?',
        opts: ['He counted by 1s, not by ' + c + 's.', 'He left out one of the baskets.', 'He put too many apples in each.'], right: 0, n: 'by 1s',
        short: 'oops ' + g + ' of ' + c, why: 'Each basket has ' + c + '. Count by ' + c + 's: ' + by(g, c).join(', ') + '. <b>' + (g * c) + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Fill the baskets', n: 2, gen: function (k) { return I.fill(k ? 10 : 5); } },
    { name: 'Which count fits?', n: 2, gen: function () { return I.which(); } },
    { name: 'Stories', n: 2, gen: function () { return I.story(); } }
  ];
  var uniq = function (mk) { var set, t = 0, k; do { set = mk(); k = set.map(function (x) { return (String(x.short).match(/\d+/g) || []).join(','); }); t++; } while (t < 60 && k.some(function (x, i) { return k.indexOf(x) !== i; })); return set; };
  var checkSet = function () { return uniq(function () { return [I.fill(2), I.fill(5), I.oops(), I.which(), I.fill(10), I.story()]; }); };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: count <em>baskets</em> of apples.') + '<p class="hline">Every basket has the same number. Count by 2s, 5s and 10s!</p>');
    PV.next('Let\'s start');
  } });
  /* warm-up: rows that are the same (num2) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var d = R(2, 4);
    PV.ask(sc, { kind: 'pad', n: 4 * d, max: 2, say: 'Warm-up. ' + d + ' + ' + d + ' + ' + d + ' + ' + d + ' = ?', show: BG(d + ' + ' + d + ' + ' + d + ' + ' + d + ' = ?'), short: '4 x ' + d, why: d + ', ' + (2 * d) + ', ' + (3 * d) + ', <b>' + (4 * d) + '</b>.' }, 'learn', PV.go); } });
  [[3, 2], [4, 5], [3, 10]].forEach(function (w, wi) { var g = w[0], c = w[1];
    S.push({ id: 'teach' + (wi + 1), sec: 'learn', label: 'Watch me', run: function (sc) {
      var steps = [{ line: 'Each basket gets ' + c + '. I count by ' + c + 's.' }];
      for (var i = 1; i <= g; i++) steps.push({ put: c, line: 'Basket ' + i + ': ' + (i * c) + '.' });
      steps.push({ line: g + ' baskets of ' + c + ' is <b>' + (g * c) + '</b>.' });
      PV.sceneDemo(sc, 'Watch me fill <em>' + g + ' baskets of ' + c + '</em>.', fill({ a: 0, g: g, c: c, end: 'Your turn! I will help' }), steps);
    } });
    S.push({ id: 'we' + (wi + 1), sec: 'together', label: 'Together', run: function (sc) { var it = I.fill(c); PV.nextHint = ['Count by ' + c + 's: ' + by(2, c).join(', ') + ' ...', false]; PV.ask(sc, it, 'learn', PV.go); } });
  });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can count <em>equal groups</em>!', pic: '/pics/apple-barrels-orchard.webp', alt: 'Wooden barrels full of red apples in an apple orchard', title: 'Baskets for the market', home: 'Put 5 spoons in each of 3 cups. Count by 5s.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the first teaching filled baskets; now hops on the number line, one hop
     for each basket (hops of 2 to 10; a hop of 5 or 10 is too long for the strip of 11 numbers, so he hops 2s, then adds tens). */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hops!') + '<p class="hline">Each hop is 2. One hop for each basket.</p>');
    PV.next('Show me', function () { var g = R(3, 5);
      PV.nextHint = ['Tap 2, then 4, then 6.', false];
      PV.ask(sc, { kind: 'nline', from: 0, by: 2 * g, step: 2, max: 20, say: g + ' baskets of 2. Hop 2 for each basket.', short: g + ' of 2 hop', why: 'Count by 2s: ' + by(g, 2).join(', ') + '. <b>' + (2 * g) + '</b>.',
        then: { kind: 'pad', n: g * 10, max: 2, say: 'Now ' + g + ' baskets of 10. Count by 10s. How many?', show: BG(g + ' baskets of 10 = ?'), short: g + ' of 10', why: 'Count by 10s: ' + by(g, 10).join(', ') + '. <b>' + (g * 10) + '</b>.' } }, 'learn', back);
    });
  };
  var SCENE = { pic: '/pics/g2-farm-stand-wide.webp', alt: 'Zeidy in a green apron and two boys with a basket at a wooden farm stand, an apple tree and pumpkin crates behind, an empty counter in front', work: true };   /* the apples he puts are what grows (mistakes.js S1: scene.work) */
  window.addEventListener('DOMContentLoaded', function () { var st = document.createElement('style'); st.textContent = '.pv-slot.pv-ring{border:0;background:url(/pics/g2-farm-basket.webp) center bottom/contain no-repeat}'; document.head.appendChild(st); PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, grower: { label: 'Baskets', slots: 20 }, id: 'g2-times0', game: { game: 'sky-bridges', skill: 'MATH.OPS.L03.12' }, skill: 'I can count equal groups by 2s, 5s and 10s.', builds: 'num2: rows that are the same', screens: S }); });
})();
