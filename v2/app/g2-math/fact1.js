/* v2/app/g2-math/fact1.js: Level 2 Math, add facts to 20 (MATH.OPS.L03.03, the Grade 2 row "Facts: count on, doubles, make a ten").
   I can add facts to 20. Builds on Level 1: make a ten (g1-math/ten), doubles (g1-math/dbl), count on (g1-math/cback).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-20): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit (fact1, fact2) is the game's own: the storm broke the bridge between the islands, and the boy lays
   new planks from the cart. There are two bridges, top and bottom; each holds 10 planks, so he SEES the ten:
     8 + 5: 8 planks, put 2 to fill the top bridge (that is 10), then 3 on the bottom bridge: 13.
     6 + 7: 6 on the top bridge, 6 under them on the bottom, they match (12), 1 more: 13.
     3 + 9: start with the 9 planks, put 3.
   Plain words (HoS 2026-12-20): he is never asked to name a method; he does it with the planks.
   The mistake taught head-on: in 8 + 5 the 2 that fill the top bridge come out of the 5 (10 + 3, not 10 + 5).
   Teach it again another way (L.reteach): hops on the number line, to 10 and then the rest.
   Game half: The Sky Bridges A2, A4, A3, A1, A5, A6 (games/half.js; C1 'Count on and back' dropped 2026-12-22: half of it is take-away, not taught here, fresh review l23-g2-facts-fresh 'pair'). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  /* two bridges, top and bottom, 10 places each, across the gap in the scene (stand-in scene until order L23-FACTS arrives) */
  var A = [], B = []; for (var c = 0; c < 10; c++) { A.push([16.8 + c * 5.6, 31, 0]); B.push([16.8 + c * 5.6, 53, 1]); }
  var PLANKS = ['/pics/g2-sky-plank-blue.webp', '/pics/g2-sky-plank-gold.webp'];   /* L23-FACTS-2, -3 */
  var CART = { src: '/pics/game-sky-cart.webp', half: 'left', x: 87, y: 85, w: 17, label: 'the plank cart: take one plank', cue: 'Tap the cart to put a plank.' };
  /* lay: the top bridge, then the bottom (make a ten); match: a on the top bridge, the rest on the bottom from its start (a double) */
  var lay = function (o) { o.kind = 'scene'; o.frame = true; o.pname = 'plank'; o.slots = A.concat(B); o.pieces = PLANKS; o.size = 5.8; o.pile = CART; return o; };
  var match = function (o) { lay(o); o.slots = A.slice(0, o.a).concat(B).concat(A.slice(o.a)); return o; };
  /* every fact crosses 10, and never a fact the guide showed (8 + 5, 6 + 7, 3 + 9) (fresh review 2026-12-20) */
  var SHOWN = { '8+5': 1, '6+7': 1, '9+3': 1 };
  var fact = function (k) { var a, b, t = 0;
    do { if (k === 'ten') { a = R(8, 9); b = R(4, a === 9 ? 7 : 6); }   /* 8 or 9 with 4 to 7 */
      else if (k === 'same') { a = R(6, 9); b = a; }   /* a double */
      else if (k === 'near') { a = R(5, 8); b = a + 1; }   /* one more than a double */
      else { a = R(7, 9); b = R(2, 4); }   /* the big number first: 9 + 2 to 7 + 4 */
    } while ((SHOWN[a + '+' + b] || a + b <= 10) && ++t < 30);
    return [a, b]; };
  var WHY = {
    ten: function (a, b) { var g = 10 - a; return a + ' needs ' + g + ' to make 10. ' + b + ' is ' + g + ' and ' + (b - g) + '. 10 + ' + (b - g) + ' = <b>' + (a + b) + '</b>.'; },
    dbl: function (a, b) { return a === b ? a + ' and ' + a + ' make <b>' + (a + b) + '</b>.' : a + ' + ' + a + ' = ' + (2 * a) + '. 1 more is <b>' + (a + b) + '</b>.'; },
    on: function (a, b) { var h = []; for (var i = 1; i <= b; i++) h.push(a + i); return 'Start at ' + a + '. Put ' + b + ': ' + h.join(', ') + '. <b>' + (a + b) + '</b>.'; }
  };
  var I = {
    ten: function () { var f = fact('ten'), a = f[0], b = f[1]; return lay({ op: '+', a: a, b: b, n: a + b, say: a + ' + ' + b + '. Put ' + b + ' more planks.', qsay: a + ' + ' + b + '. How many planks in all?', cue: 'The top bridge fills up first.', short: a + ' + ' + b, why: WHY.ten(a, b) }); },
    dbl: function (k) { var f = fact(k || (R(0, 1) ? 'same' : 'near')), a = f[0], b = f[1]; return match({ op: '+', a: a, b: b, n: a + b, say: a + ' + ' + b + '. Put ' + b + ' on the bottom bridge.', qsay: a + ' + ' + b + '. How many planks in all?', cue: 'Put them under the top ones.', short: a + ' + ' + b, why: WHY.dbl(a, b) }); },
    /* the small number first: he starts with the big number of planks and puts the small one */
    on: function () { var f = fact('on'), a = f[0], b = f[1]; return lay({ op: '+', a: a, b: b, n: a + b, say: b + ' + ' + a + '. Start with ' + a + '. Put ' + b + '.', qsay: b + ' + ' + a + '. How many planks in all?', short: b + ' + ' + a, why: WHY.on(a, b) }); },
    story: function () { var t = R(0, 1), f = fact(t ? 'ten' : 'near'), a = f[0], b = f[1], m = t ? lay : match, nm = ['Avi', 'Shmuli', 'Dovid'][R(0, 2)];
      return m({ op: '+', a: a, b: b, n: a + b, say: a + ' planks are on. ' + nm + ' brings ' + b + ' more. Put them.', qsay: a + ' planks are on. ' + nm + ' brings ' + b + ' more. How many now?', short: 'story ' + a + ' + ' + b, why: (t ? WHY.ten : WHY.dbl)(a, b) }); },
    /* the usual mistake (check): 10 + all of the second number */
    oops: function () { var a = R(8, 9), b = a === 8 ? [4, 5, 7][R(0, 2)] : R(4, 7), g = 10 - a,   /* never 8 + 6 = 16: that is also 8 + 8 (fresh review) */ names = ['Eli', 'Chaim', 'Naftali'], who = names[R(0, 2)];
      return { kind: 'pick', say: who + ' says ' + a + ' + ' + b + ' = ' + (10 + b) + '. What went wrong?', show: BG(a + ' + ' + b + ' = ' + (10 + b) + '?'),
        opts: ['He made 10. Then he put all ' + b + '.', 'He started at ' + b + ', not at ' + a + '.', 'He counted the ' + a + ' planks two times.'], right: 0, n: 'all ' + b,
        short: 'oops ' + a + ' + ' + b, why: g + ' of the ' + b + ' fill the top bridge. Only ' + (b - g) + ' are left. 10 + ' + (b - g) + ' = <b>' + (a + b) + '</b>.' }; }
  };
  /* the short try of 6 (The Sky Bridges does the practice) */
  var LEVELS = [
    { name: 'Put planks', n: 2, gen: function (k) { return k ? I.on() : I.ten(); } },
    { name: 'Match the bridges', n: 2, gen: function (k) { return I.dbl(k ? 'near' : 'same'); } },
    { name: 'Stories', n: 2, gen: function () { return I.story(); } }
  ];
  var checkSet = function () { return uniq(function () { return [I.ten(), I.dbl('same'), I.on(), I.oops(), I.story(), I.dbl('near')]; }); };   /* six different kinds (fresh review) */
  /* no fact twice in one check set (fresh review 2026-12-20): the numbers in each question's short line are its key */
  var uniq = function (mk) { var set, t = 0, k; do { set = mk(); k = set.map(function (x) { return (String(x.short).match(/\d+/g) || []).join(','); }); t++; } while (t < 60 && k.some(function (x, i) { return k.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>add</em> to 20. Fix the bridges!') + '<p class="hline">There are two bridges. Each bridge holds 10 planks.</p>');
    PV.next('Let\'s start');
  } });
  /* warm-up: what goes with 8 or 9 to make 10 (the make-a-ten lesson it builds on) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var t = R(8, 9);
    PV.ask(sc, { kind: 'pad', n: 10 - t, max: 2, say: 'Warm-up. ' + t + ' and what make 10?', show: BG(t + ' + ? = 10'), short: t + ' + ? = 10', why: t + ' + ' + (10 - t) + ' = <b>10</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>8 + 5</em>.', lay({ a: 8, end: 'Your turn! I will help' }), [
      { line: '8 planks. The top bridge needs 2 more.' }, { put: 2, line: 'I put 2. The top bridge is full. That is 10.' },
      { put: 3, line: 'I put 3 more. That is all 5.' }, { line: '10 and 3 make <b>13</b>. So 8 + 5 = 13.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = I.ten(); PV.nextHint = [it.a + ' needs ' + (10 - it.a) + ' more to make 10.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>6 + 7</em>.', match({ a: 6, end: 'Your turn! I will help' }), [
      { line: '6 planks on the top bridge.' }, { put: 6, line: 'I put 6 under them. They match. 6 + 6 = 12.' },
      { put: 1, line: 'I put 1 more. That is all 7.' }, { line: '12 and 1 make <b>13</b>. So 6 + 7 = 13.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = I.dbl(); PV.nextHint = [it.a + ' + ' + it.a + ' is ' + (2 * it.a) + '.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me do <em>3 + 9</em>.', lay({ a: 9, end: 'Your turn! I will help' }), [
      { line: '3 + 9. I start with the 9 planks.' }, { put: 3, line: 'I put 3: 10, 11, 12.' }, { line: 'So 3 + 9 = <b>12</b>. That is the same as 9 + 3.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { var it = I.on(); PV.nextHint = ['Say ' + it.a + '. Then count each plank you put.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can add to <em>20</em>!', pic: '/pics/game-sky-pay-c1.webp', alt: 'Young boys with backpacks run across a rope bridge to a wooden cheder while the rebbe waves from the door', title: 'The bridge is fixed', home: 'Put 8 spoons and 5 spoons. How many in all?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the first teaching was planks in two bridges of 10; now hops on the
     number line: hop to 10 first, then the rest. Then back to a new check. */
  var reteach = function (sc, back) {
    var f = fact('ten'), a = f[0], b = f[1], g = 10 - a;
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hops!') + '<p class="hline">Hop to 10 first. Then hop the rest.</p>');
    PV.next('Show me', function () {
      PV.nextHint = ['Hop ' + g + ' to get to 10. Then hop ' + (b - g) + ' more.', false];
      PV.ask(sc, { kind: 'nline', from: a, by: b, max: 20, say: a + ' + ' + b + '. Start at ' + a + '. Hop ' + b + '.', short: a + ' + ' + b + ' hop', why: WHY.ten(a, b) }, 'learn', function () {
        var f2 = fact('near'), c = f2[0], d = f2[1];
        PV.nextHint = ['Hop ' + c + ' to get to ' + (2 * c) + '. Then hop 1 more.', false];
        PV.ask(sc, { kind: 'nline', from: c, by: d, max: 20, say: c + ' + ' + d + '. Start at ' + c + '. Hop ' + d + '.', short: c + ' + ' + d + ' hop', why: WHY.dbl(c, d) }, 'learn', back);
      });
    });
  };
  /* THE SCENE: the gap between the islands stays on every screen; each first-try right answer is a plank he laid */
  var SCENE = { pic: '/pics/g2-sky-two-bridges-wide.webp', alt: 'Two broken rope bridges across a gap in the clouds; three men and a boy wave from the far cliff.',
    work: true };   /* the planks he puts are what grows (mistakes.js S1: scene.work) */
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, grower: { label: 'Planks', slots: 20 }, id: 'g2-fact1', game: { game: 'sky-bridges', skill: 'MATH.OPS.L03.03', lv: 'C1,A2,A4,A3,A1,A5,A6' }, skill: 'I can add facts to 20.', builds: 'Level 1: make a ten, doubles, count on', screens: S }); });
})();
