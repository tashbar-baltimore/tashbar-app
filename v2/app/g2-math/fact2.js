/* v2/app/g2-math/fact2.js: Level 2 Math, take away facts to 20 (MATH.OPS.L03.03, the Grade 2 row "Facts: count back, think addition, fact families").
   I can take away facts to 20. Builds on fact1 (add facts to 20 on the two bridges) and Level 1 count back (g1-math/cback).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-20): the lesson teaches and checks; The Sky Bridges does
   the practice. Same world as fact1: two bridges, top and bottom, 10 planks each, so he SEES the ten.
     14 − 6: the wind blows planks off. Take the 4 on the bottom bridge (10 are left), then 2 more: 8.
     13 − 9: 9 planks are on. Put planks up to 13. He put 4, so 13 − 9 = 4.
     8 + 5 = 13, so 13 − 5: take away 5, and 8 are left (the add fact he knows gives the take-away fact).
   Plain words (HoS 2026-12-20): he is never asked to name a method; he does it with the planks.
   The mistake taught head-on: 14 − 6 = 12 (he took 4 from 6, not 6 from 14).
   Teach it again another way (L.reteach): hops on the number line, back to 10 and then the rest; hops up from the small number.
   Game half: The Sky Bridges C1, A7, S1, S2, FX (games/half.js): C1 counts on and back, so it follows this lesson, not fact1. */
(function () {
  var R = PV.rnd, BG = G1M.big;
  /* the two bridges of fact1 (stand-in scene until order L23-FACTS arrives) */
  var A = [], B = []; for (var c = 0; c < 10; c++) { A.push([16.8 + c * 5.6, 31, 0]); B.push([16.8 + c * 5.6, 53, 1]); }
  var PLANKS = ['/pics/g2-sky-plank-blue.webp', '/pics/g2-sky-plank-gold.webp'];   /* L23-FACTS-2, -3 */
  var CART = { src: '/pics/game-sky-cart.webp', half: 'left', x: 87, y: 85, w: 17, label: 'the plank cart: take one plank', cue: 'Tap the cart to put a plank.' };
  var lay = function (o) { o.kind = 'scene'; o.frame = true; o.pname = 'plank'; o.slots = A.concat(B); o.pieces = PLANKS; o.size = 5.8; o.pile = CART; return o; };
  /* a take-away fact that crosses 10: 11 to 18 take 3 to 9, more than the ones on the bottom bridge */
  /* k 'lo': 11 to 14; 'hi': 15 to 18; never a fact the guide showed (14 − 6, 13 − 9) (fresh review 2026-12-20) */
  var cross = function (k) { var u, a, b, t = 0; do { u = k === 'lo' ? R(1, 4) : k === 'hi' ? R(5, 7) : R(1, 7); a = 10 + u; b = R(u + 1, 9); } while ((a === 14 && b === 6 || a === 13 && b === 9) && ++t < 30); return [a, b]; };
  var WHY = {
    cross: function (a, b) { var u = a - 10; return a + ' is 10 and ' + u + '. Take ' + u + ': 10. Take ' + (b - u) + ' more: <b>' + (a - b) + '</b>.'; },
    up: function (a, b) { var g = 10 - b; return 'Start at ' + b + '. ' + (g ? 'Put ' + g + ' to make 10. ' : '') + 'Put ' + (a - 10) + ' more to make ' + a + '. You put <b>' + (a - b) + '</b>.'; },
    left: function (a, b) { return 'Take away ' + b + '. <b>' + (a - b) + '</b> are left. ' + b + ' + ' + (a - b) + ' = ' + a + '.'; }
  };
  var I = {
    take: function (k) { var f = cross(k), a = f[0], b = f[1];
      return lay({ op: '-', fromEnd: true, a: a, b: b, n: a - b, say: a + '\u00a0−\u00a0' + b + '. Take away ' + b + ' planks.', qsay: a + '\u00a0−\u00a0' + b + '. How many planks are left?', cue: 'Take from the bottom bridge first.', short: a + '\u00a0−\u00a0' + b, why: WHY.cross(a, b) }); },
    /* count up: he starts with the number he takes away and puts planks up to the big number; the answer is how many he put */
    up: function () { var b = R(7, 9), a = R(11, b + 7), t = 0; while (a === 13 && b === 9 && ++t < 30) a = R(11, b + 7); if (a > 18) a = 18;
      return lay({ op: '+', upTo: true, a: b, b: a - b, n: a - b, say: a + '\u00a0−\u00a0' + b + '. Start with ' + b + '. Put planks to make ' + a + '.', qsay: a + '\u00a0−\u00a0' + b + '. How many did you put?', short: a + '\u00a0−\u00a0' + b + ' up', why: WHY.up(a, b) }); },
    story: function () { var f = cross(), a = f[0], b = f[1];
      return lay({ op: '-', fromEnd: true, a: a, b: b, n: a - b, say: a + ' planks are on. ' + b + ' fall off in the wind. Take away ' + b + '.', qsay: a + ' planks are on. ' + b + ' fall off in the wind. How many are left?', short: 'story ' + a + '\u00a0−\u00a0' + b, why: WHY.cross(a, b) }); },
    /* in the check: 13 − 9 with the 9 already taken away; he counts what is left */
    upChk: function (b) { var a = R(11, Math.min(18, b + 7)), t = 0; while (a === 13 && b === 9 && ++t < 30) a = R(11, 16);
      return lay({ op: '-', a: a, b: b, n: a - b, say: a + '\u00a0−\u00a0' + b + '. Take away ' + b + '.', qsay: a + '\u00a0−\u00a0' + b + '. How many planks are left?', short: a + '\u00a0−\u00a0' + b, why: WHY.left(a, b) }); },
    /* the usual mistake (check): 14 − 6 = 12, he took the small ones from the big one */
    oops: function () { var u = R(2, 5), a = 10 + u, b = R(u + 2, 9), names = ['Dovid', 'Chaim', 'Naftali'], who = names[R(0, 2)];
      return { kind: 'pick', say: who + ' says ' + a + '\u00a0−\u00a0' + b + ' = ' + (10 + b - u) + '. What went wrong?', show: BG(a + '\u00a0−\u00a0' + b + ' = ' + (10 + b - u) + '?'),
        opts: ['He took ' + u + ' from ' + b + '.', 'He took away ' + (b - 1) + ', not ' + b + '.', 'He added ' + b + ' and did not take away.'], right: 0, n: b + '\u00a0−\u00a0' + u,
        short: 'oops ' + a + '\u00a0−\u00a0' + b, why: WHY.cross(a, b) }; }
  };
  var LEVELS = [
    { name: 'Take away', n: 2, gen: function (k) { return I.take(k ? 'hi' : 'lo'); } },
    { name: 'Put up to it', n: 2, gen: function () { return I.up(); } },
    { name: 'Stories', n: 2, gen: function () { return I.story(); } }
  ];
  var checkSet = function () { return uniq(function () { return [I.take('lo'), I.upChk(R(7, 8)), I.story(), I.oops(), I.take('hi'), I.upChk(9)]; }); };   /* no fact twice (fresh review) */
  /* no fact twice in one check set (fresh review 2026-12-20): the numbers in each question's short line are its key */
  var uniq = function (mk) { var set, t = 0, k; do { set = mk(); k = set.map(function (x) { return (String(x.short).match(/\d+/g) || []).join(','); }); t++; } while (t < 60 && k.some(function (x, i) { return k.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>take away</em> to 20.') + '<p class="hline">The wind blows planks off the bridges. Each bridge holds 10.</p>');
    PV.next('Let\'s start');
  } });
  /* warm-up: an add fact that crosses 10 (fact1, the lesson it builds on) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(8, 9), b = R(4, 6);
    PV.ask(sc, lay({ op: '+', a: a, b: b, n: a + b, say: 'Warm-up. ' + a + ' + ' + b + '. Put ' + b + ' more.', qsay: a + ' + ' + b + '. How many in all?', short: a + ' + ' + b, why: (10 - a) + ' fill the top bridge. 10 + ' + (b - 10 + a) + ' = <b>' + (a + b) + '</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>14\u00a0−\u00a06</em>.', lay({ a: 14, end: 'Your turn! I will help' }), [
      { line: '14 planks. 10 on top, 4 on the bottom.' }, { take: 4, line: 'I take away the 4 on the bottom. 10 are left.' },
      { take: 2, line: 'I take 2 more. That is all 6.' }, { line: '<b>8</b> are left. So 14\u00a0−\u00a06 = 8.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = I.take(); PV.nextHint = ['Take ' + (it.a - 10) + ' to get to 10. Then take ' + (it.b - it.a + 10) + ' more.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>13\u00a0−\u00a09</em>.', lay({ a: 9, end: 'Your turn! I will help' }), [
      { line: '13\u00a0−\u00a09. I start with 9 planks.' }, { put: 1, line: 'I put 1. That makes 10.' },
      { put: 3, line: 'I put 3 more: 11, 12, 13.' }, { line: 'I put 1 and 3. That is <b>4</b>. So 13\u00a0−\u00a09 = 4.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = I.up(); PV.nextHint = ['Fill the top bridge. Then put more to make ' + (it.a + it.b) + '. Count what you put.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can take away to <em>20</em>!', pic: '/pics/game-sky-pay-c2.webp', alt: 'A baker and the boy push a cart of flour sacks over the bridge to a village bakery while Reb Ezra cheers', title: 'The bridges hold', home: 'Ask: what is 14\u00a0−\u00a06? Show it with 14 spoons.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the first teaching was planks on two bridges of 10; now hops on the
     number line: hop back to 10, then the rest; and hop up from the small number to the big one. Then back to a new check. */
  var reteach = function (sc, back) {
    var f = cross(), a = f[0], b = f[1], u = a - 10;
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hops!') + '<p class="hline">Hop back to 10 first. Then hop the rest.</p>');
    PV.next('Show me', function () {
      PV.nextHint = ['Hop back ' + u + ' to get to 10. Then hop back ' + (b - u) + ' more.', false];
      PV.ask(sc, { kind: 'nline', from: a, by: -b, max: 20, say: a + '\u00a0−\u00a0' + b + '. Start at ' + a + '. Hop back ' + b + '.', short: a + '\u00a0−\u00a0' + b + ' hop', why: WHY.cross(a, b) }, 'learn', function () {
        var s = R(7, 9), t = R(11, s + 5);
        PV.nextHint = ['Hop from ' + s + ' to ' + t + '. Count your hops.', false];
        PV.ask(sc, { kind: 'nline', from: s, by: t - s, max: 20, say: t + '\u00a0−\u00a0' + s + '. Start at ' + s + '. Hop up to ' + t + '.', short: t + '\u00a0−\u00a0' + s + ' hop', why: WHY.up(t, s),
          then: { kind: 'pad', n: t - s, max: 2, say: 'How many hops?', show: BG(t + '\u00a0−\u00a0' + s + ' = ?'), short: t + '\u00a0−\u00a0' + s, why: 'From ' + s + ' to ' + t + ' is ' + (t - s) + ' hops. So ' + t + '\u00a0−\u00a0' + s + ' = <b>' + (t - s) + '</b>.' } }, 'learn', back);
      });
    });
  };
  var SCENE = { pic: '/pics/g2-sky-two-bridges-wide.webp', alt: 'Two broken rope bridges across a gap in the clouds; three men and a boy wave from the far cliff.',
    work: true };   /* the planks he puts and takes are what grows (mistakes.js S1: scene.work) */
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, grower: { label: 'Planks', slots: 20 }, id: 'g2-fact2', game: { game: 'sky-bridges', skill: 'MATH.OPS.L03.03', lv: 'A7,S1,S2,FX' }, skill: 'I can take away facts to 20.', builds: 'fact1: add facts to 20', screens: S }); });
})();
