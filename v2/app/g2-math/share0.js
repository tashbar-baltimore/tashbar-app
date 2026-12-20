/* v2/app/g2-math/share0.js: Level 2 Math, fair shares (MATH.OPS.L03.13).
   I can share so every bag gets the same. Builds on times0 (equal groups: baskets of the same number).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-20): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit (num1, num2, times0, share0): Zeidy's farm stand.
   Two ways, each on the stand:
     Share 12 apples into 3 bags: each tap gives the next bag one apple, round and round, until the apples are gone. Each bag gets 4.
     12 apples, 4 in each bag: each tap fills one bag with 4. How many bags? 3.
   No running count shows (it.quietLine): he counts the bags or the apples in one bag himself.
   The mistake taught head-on: the bags are not the same (12 into 3 bags as 5, 5, 2 is not fair).
   Teach it again another way (L.reteach): plates he deals to himself, one at a time (kind deal).
   Game half: The Sky Bridges (games/half.js, MATH.OPS.L03.13). */
(function () {
  var R = PV.rnd, BG = G1M.big;
  /* k bags; inside a bag the apples sit 2 across. order 'deal': apple i goes to bag i % k (round and round); 'fill': bag after bag.
     The bags are dashed outlines (pv-ring) until the bag picture (order L23-FARM) arrives; stand-in scene g1-harvest-market-bg. */
  var bags = function (k, q, order) { var sl = [], rings = '', gap = Math.min(17, 66 / k), x0 = 50 - (k - 1) * gap / 2, rowsN = Math.ceil(q / 2), top = 48;
    for (var b = 0; b < k; b++) rings += '<span class="pv-slot pv-ring" style="left:' + (x0 + b * gap) + '%;top:' + (top + (rowsN - 1) * 3.5) + '%;width:12%;height:' + (rowsN * 7 + 6) + '%"></span>';
    for (var i = 0; i < k * q; i++) { var bi = order === 'deal' ? i % k : Math.floor(i / q), pos = order === 'deal' ? Math.floor(i / k) : i % q;
      sl.push([x0 + bi * gap + (pos % 2 ? 2.6 : -2.6), top + Math.floor(pos / 2) * 7]); }
    return { slots: sl, rings: rings }; };
  var APPLE = ['/pics/kabc-pic-apple.webp'];
  var BARREL = { src: '/pics/kabc-pic-apple.webp', x: 91, y: 82, w: 10, label: 'the apple barrel', cue: 'Tap the apple.' };
  var stand = function (o, order) { var L = bags(o.k, o.q, order); o.kind = 'scene'; o.frame = true; o.quietLine = true; o.pname = 'apple'; o.slots = L.slots; o.underHtml = L.rings; o.pieces = APPLE; o.size = 4.6; o.pile = BARREL; return o; };
  var kq = function () { var k, q, t = 0; do { k = R(2, 4); q = R(2, 5); } while ((k === 3 && q === 4 || k === 4 && q === 3 || k === q) && ++t < 30); return [k, q]; };   /* never the shown 12 into 3, 12 by 4s; never k = q (bags and apples would be the same number) */
  var I = {
    /* share: he deals round and round; the answer is how many in each bag */
    share: function (p) { p = p || kq(); var k = p[0], q = p[1], n = k * q;
      return stand({ op: '+', a: 0, b: n, k: k, q: q, n: q, say: 'Share ' + n + ' apples into ' + k + ' bags.', qsay: n + ' apples, ' + k + ' bags. How many in each bag?', cue: 'Each tap gives the next bag one apple.', short: n + ' into ' + k + ' bags',
        why: 'Each bag gets <b>' + q + '</b>. Check: ' + k + ' bags of ' + q + ' is ' + n + '.' }, 'deal'); },
    /* make groups: each tap fills a bag; the answer is how many bags */
    bags: function (p) { p = p || kq(); var k = p[0], q = p[1], n = k * q, it = stand({ op: '+', a: 0, b: n, k: k, q: q, n: k, step: q, say: n + ' apples. Put ' + q + ' in each bag.', qsay: n + ' apples, ' + q + ' in each bag. How many bags?', cue: 'Each tap fills one bag with ' + q + '.', short: n + ' by ' + q + 's',
        why: 'Count by ' + q + 's to ' + n + ': ' + (function () { var a = []; for (var i = 1; i <= k; i++) a.push(i * q); return a.join(', '); })() + '. That is <b>' + k + '</b> bags.' }, 'fill'); return it; },
    story: function () { var p = kq(), k = p[0], q = p[1], n = k * q, nm = ['Avi', 'Shmuli', 'Dovid'][R(0, 2)];
      return stand({ op: '+', a: 0, b: n, k: k, q: q, n: q, say: nm + ' shares ' + n + ' apples with ' + k + ' friends. Share them.', qsay: nm + ' shares ' + n + ' apples with ' + k + ' friends. How many does each get?', short: 'story ' + n + ' for ' + k,
        why: 'Each friend gets <b>' + q + '</b>. ' + k + ' bags of ' + q + ' is ' + n + '.' }, 'deal'); },
    /* the usual mistake (check): the bags are not the same */
    oops: function () { var p = kq(), k = p[0], q = p[1], n = k * q, nm = ['Eli', 'Chaim', 'Naftali'][R(0, 2)], got = [];
      for (var i = 0; i < k; i++) got.push(q); got[0] = q + 1; got[k - 1] = q - 1;
      return { kind: 'pick', say: nm + ' shares ' + n + ' apples into ' + k + ' bags. He puts ' + got.join(', ') + '. What went wrong?', show: BG(got.join(' · ')),
        opts: ['Each bag must get ' + q + '.', 'He used too many apples in all.', 'He needed one more bag for them.'], right: 0, n: 'not the same',
        short: 'oops ' + n + ' into ' + k, why: 'Fair means the same in every bag. ' + n + ' into ' + k + ' bags is <b>' + q + '</b> in each.' }; }
  };
  var LEVELS = [
    { name: 'Share into bags', n: 2, gen: function () { return I.share(); } },
    { name: 'Fill the bags', n: 2, gen: function () { return I.bags(); } },
    { name: 'Stories', n: 2, gen: function () { return I.story(); } }
  ];
  var uniq = function (mk) { var set, t = 0, k; do { set = mk(); k = set.map(function (x) { return (String(x.short).match(/\d+/g) || []).join(','); }); t++; } while (t < 60 && k.some(function (x, i) { return k.indexOf(x) !== i; })); return set; };
  var checkSet = function () { return uniq(function () { return [I.share(), I.bags(), I.oops(), I.story(), I.share(), I.bags()]; }); };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>share</em> so it is fair.') + '<p class="hline">Fair means every bag gets the same.</p>');
    PV.next('Let\'s start');
  } });
  /* warm-up: equal groups (times0) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var g = R(2, 4);
    PV.ask(sc, { kind: 'pad', n: 5 * g, max: 2, say: 'Warm-up. ' + g + ' baskets of 5. How many?', show: BG(g + ' baskets of 5 = ?'), short: g + ' of 5', why: 'Count by 5s: ' + [5, 10, 15, 20].slice(0, g).join(', ') + '. <b>' + (5 * g) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Watch me share <em>12</em> apples into <em>3</em> bags.', stand({ a: 0, k: 3, q: 4, end: 'Your turn! I will help' }, 'deal'), [
      { line: 'One for each bag, round and round.' }, { put: 3, line: 'Each bag has 1.' }, { put: 3, line: 'Each bag has 2.' },
      { put: 6, line: 'Each bag has 4. The apples are gone.' }, { line: '12 into 3 bags is <b>4</b> in each.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = I.share(); PV.nextHint = ['Tap until the apples are gone. Then count one bag.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.sceneDemo(sc, 'Now <em>12</em> apples, <em>4</em> in each bag.', stand({ a: 0, k: 3, q: 4, end: 'Your turn! I will help' }, 'fill'), [
      { put: 4, line: 'One bag: 4.' }, { put: 4, line: 'Two bags: 8.' }, { put: 4, line: 'Three bags: 12. The apples are gone.' },
      { line: '12 apples, 4 in each: <b>3</b> bags.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = I.bags(); PV.nextHint = ['Count by ' + it.q + 's as you fill: ' + it.q + ', ' + (2 * it.q) + ' ...', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>share</em> fairly!', pic: '/pics/apple-barrels-orchard.webp', alt: 'Wooden barrels full of red apples in an apple orchard', title: 'Every bag the same', home: 'Share 10 spoons with 2 people. How many each?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the barrel dealt for him; now he taps each plate himself to give it
     the next apple, and sees when the plates are the same. Then back to a new check. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>.') + '<p class="hline">You give out the apples. One plate at a time.</p>');
    PV.next('Show me', function () { var p = kq(), k = p[0], q = p[1];
      PV.nextHint = ['Give each plate one. Then again. Keep them the same.', false];
      PV.ask(sc, { kind: 'deal', n: k * q, k: k, ans: q, pic: APPLE[0], who: ['Avi', 'Shmuli', 'Dovid', 'Eli'].slice(0, k), say: 'Share ' + (k * q) + ' apples with ' + k + ' boys.', short: (k * q) + ' for ' + k, why: 'Each boy gets <b>' + q + '</b>. Check: ' + k + ' groups of ' + q + ' = ' + (k * q) + '.' }, 'learn', back);
    });
  };
  var SCENE = { pic: '/pics/g1-harvest-market-bg.webp', alt: 'An autumn harvest market in a field: striped stalls with crates of apples, pumpkins and hay bales around an open middle', work: true };   /* the apples he gives out are what grows (mistakes.js S1: scene.work) */
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, grower: { label: 'Bags', slots: 20 }, id: 'g2-share0', game: { game: 'sky-bridges', skill: 'MATH.OPS.L03.13' }, skill: 'I can share so every bag gets the same.', builds: 'times0: equal groups', screens: S }); });
})();
