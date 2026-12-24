/* v2/app/g2-math/share0.js: Level 2 Math, fair shares (MATH.OPS.L03.13).
   I can share so every bag gets the same. Builds on times0 (equal groups: baskets of the same number).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-20): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit (num1, num2, times0, share0): Zeidy's farm stand.
   Two ways, each on the stand:
     Share 12 apples into 3 bags: he taps a bag to give it one apple; no bag may get ahead (round and round). Each bag gets 4.
     12 apples, 4 in each bag: no bags show yet; each tap on the barrel fills a new bag with 4. How many bags? 3.
   His own act (it.draw): no empty places or outlines give the answer away; only the apples left show (fresh review round 4).
   The mistake taught head-on: the bags are not the same (12 into 3 bags as 5, 5, 2 is not fair).
   Teach it again another way (L.reteach): hops of q on the number line, one hop for each bag (nline with step).
   Game half: The Sky Bridges (games/half.js, MATH.OPS.L03.13). */
(function () {
  var R = PV.rnd, BG = G1M.big, $ = PV.$, $$ = PV.$$;
  /* k bags; inside a bag the apples sit 2 across. order 'deal': apple i goes to bag i % k (round and round); 'fill': bag after bag.
     Each bag place (pv-ring) shows the bag picture g2-farm-bag (order L23-FARM, placed; the style at the bottom); the scene is g2-farm-stand-wide. */
  var bags = function (k, q, order) { var sl = [], rings = '', gap = Math.min(17, 66 / k), x0 = 50 - (k - 1) * gap / 2, rowsN = Math.ceil(q / 2), top = 57;
    for (var b = 0; b < k; b++) rings += '<span class="pv-slot pv-ring" style="left:' + (x0 + b * gap) + '%;top:58.5%;width:12%;height:34%"></span>';
    for (var i = 0; i < k * q; i++) { var bi = order === 'deal' ? i % k : Math.floor(i / q), pos = order === 'deal' ? Math.floor(i / k) : i % q;
      sl.push([x0 + bi * gap + (pos % 2 ? 2.6 : -2.6), top + Math.floor(pos / 2) * 7]); }
    return { slots: sl, rings: rings }; };
  var APPLE = ['/pics/kabc-pic-apple.webp'];
  var BARREL = { src: '/pics/kabc-pic-apple.webp', x: 91, y: 82, w: 10, label: 'the apple barrel', cue: 'Tap the apple.' };
  var stand = function (o, order) { var L = bags(o.k, o.q, order); o.kind = 'scene'; o.quietLine = true; o.pname = 'apple'; o.slots = L.slots; o.underHtml = L.rings; o.pieces = APPLE; o.size = 4.6; o.pile = BARREL; return o; };
  var kq = function () { var k, q, t = 0; do { k = R(2, 5); q = R(2, 6); } while ((k === 3 && q === 4 || k === 4 && q === 3 || k === q || k * q > 20) && ++t < 60); return [k, q]; };   /* never the shown 12 into 3, 12 by 4s; never k = q (bags and apples would be the same number) */
  /* HIS OWN DEALING (fresh review L-23 round 4: the barrel dealt for him, and the empty places and bag outlines showed the answer
     before he worked). mode 'deal': the k bags are there, empty; he taps a bag to give it the next apple, and a bag may not get
     ahead of the others by more than one (one for each bag, round and round). mode 'fill': no bags yet; each tap on the barrel fills a
     new bag with q, and the apples left go down by q. When the apples are gone, the keypad asks. */
  var GAP = function (k) { return Math.min(17, 66 / k); }, X0 = function (k) { return 50 - (k - 1) * GAP(k) / 2; };
  var spot = function (b, j, k) { return [X0(k) + b * GAP(k) + (j % 2 ? 2.6 : -2.6), 57 + Math.floor(j / 2) * 7]; };
  var ring = function (b, k, tap) { var tg = tap ? 'button' : 'span';
    return '<' + tg + ' class="pv-slot pv-ring"' + (tap ? ' data-bag="' + b + '" aria-label="bag ' + (b + 1) + '"' : '') + ' style="left:' + (X0(k) + b * GAP(k)) + '%;top:58.5%;width:12%;height:34%' + (tap ? ';pointer-events:auto;cursor:pointer' : '') + '"></' + tg + '>'; };
  var apples = function (cnt, k) { var h = ''; cnt.forEach(function (c, b) { for (var j = 0; j < c; j++) { var p = spot(b, j, k);
    h += '<span class="pv-pc" style="left:' + p[0] + '%;top:' + p[1] + '%;width:4.6%;pointer-events:none"><img src="' + APPLE[0] + '" alt=""></span>'; } }); return h; };
  var host = function () { if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: APPLE }, { n: 0, gone: {}, tap: '' }); return $('#pvspots'); };
  var act = function (o) { var k = o.k, q = o.q, n = k * q, deal = o.mode === 'deal', ans = deal ? q : k;
    var it = { kind: 'bags', act: true, drawn: 1, mode: o.mode, k: k, q: q, n: ans, say: o.say, qsay: o.qsay, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var cnt = [], left = n, padOn = false; if (deal) for (var b = 0; b < k; b++) cnt.push(0);
      PV.show(sc, head + STAGE.say(quiet ? it.qsay : it.say) + (o.cue ? '<p class="tf-cue">' + (quiet ? o.cue.replace(/ It fills.*$/, '') : o.cue) + '</p>' : '')   /* the check says what to tap, never the answer */ + '<div class="runline" id="rl"></div><div id="tfp" hidden></div>');
      var up = function () { if (padOn || left > 0) return; padOn = true; $('#tfp').hidden = false;
        var h1 = $('.st-cmd h1'), sb = $('.st-cmd .st-say'), plain = String(it.qsay).replace(/<[^>]+>/g, '');
        if (!quiet && h1) { h1.innerHTML = it.qsay; if (sb) sb.setAttribute('data-say', plain); if (STAGE.speak) STAGE.speak(plain); }
        PV.pad($('#tfp'), function (val, el) { finish(val === ans, val, el, it.why); }, 2); };
      var draw = function () { var h = '';
        for (var b = 0; b < cnt.length; b++) h += ring(b, k, deal && left > 0);
        h += apples(cnt, k);
        if (!deal && left > 0) h += '<button class="pv-pile" id="pvpile" style="left:91%;top:82%;width:10%" aria-label="the apples: fill a bag"><img src="' + APPLE[0] + '" alt=""></button>';
        host().innerHTML = h;
        $('#rl').innerHTML = left ? left + ' apples left' : 'The apples are gone.';
        $$('[data-bag]').forEach(function (bt) { bt.onclick = function () { var b = +bt.dataset.bag, lo = Math.min.apply(null, cnt);
          if (cnt[b] > lo) { PV.info('Give every bag one first.'); return; }
          cnt[b]++; left--; STAGE.tone([[520 + (n - left) * 20, .05, .08, 'triangle']]); draw(); up(); }; });
        var pl = $('#pvpile'); if (pl) pl.onclick = function () { cnt.push(q); left -= q; STAGE.tone([[520 + cnt.length * 60, .05, .08, 'triangle']]); draw(); up(); }; };
      draw(); };
    it.auto = function (wrong) { var t = 0;   /* each tap redraws at once, so the robot taps straight through */
      while (deal && $('[data-bag]') && t < 99) $('[data-bag="' + (t++ % k) + '"]').click();
      while ($('#pvpile') && t++ < 99) $('#pvpile').click();
      String(wrong ? ans + 1 : ans).split('').forEach(function (d) { $('#tfp [data-k="' + d + '"]').click(); }); $('#tfp [data-k="ck"]').click(); };
    return it; };
  var I = {
    /* share: he deals into the bags himself; the answer is how many in each bag */
    share: function (p) { p = p || kq(); var k = p[0], q = p[1], n = k * q;
      return act({ mode: 'deal', k: k, q: q, say: 'Share ' + n + ' apples into ' + k + ' bags.', qsay: n + ' apples, ' + k + ' bags. How many in each bag?', cue: 'Tap a bag to give it one apple.', short: n + ' into ' + k + ' bags',
        why: 'Each bag gets <b>' + q + '</b>. Check: ' + k + ' bags of ' + q + ' is ' + n + '.' }); },
    /* make groups: each tap fills a new bag; the answer is how many bags */
    bags: function (p) { p = p || kq(); var k = p[0], q = p[1], n = k * q;
      return act({ mode: 'fill', k: k, q: q, say: n + ' apples. Put ' + q + ' in each bag.', qsay: n + ' apples, ' + q + ' in each bag. How many bags?', cue: 'Tap the apple. It fills a bag with ' + q + '.', short: n + ' by ' + q + 's',
        why: 'Count by ' + q + 's to ' + n + ': ' + (function () { var a = []; for (var i = 1; i <= k; i++) a.push(i * q); return a.join(', '); })() + '. That is <b>' + k + '</b> bags.' }); },
    story: function (p) { p = p || kq(); var k = p[0], q = p[1], n = k * q, nm = ['Avi', 'Shmuli', 'Dovid'][R(0, 2)];
      return act({ mode: 'deal', k: k, q: q, say: nm + ' gives ' + n + ' apples to ' + k + ' friends.', qsay: nm + ' gives ' + n + ' apples to ' + k + ' friends. How many does each get?', cue: 'One bag for each friend. Tap a bag.', short: 'story ' + n + ' for ' + k,
        why: 'Each friend gets <b>' + q + '</b>. ' + k + ' bags of ' + q + ' is ' + n + '.' }); },
    /* the usual mistake (check): the bags are not the same; the bags and apples stay in the picture */
    oops: function (p) { p = p || kq(); var k = p[0], q = p[1], n = k * q, nm = ['Eli', 'Chaim', 'Naftali'][R(0, 2)], got = [], sl = [], rings = '';
      for (var i = 0; i < k; i++) got.push(q); got[0] = q + 1; got[k - 1] = q - 1;
      got.forEach(function (c, b) { rings += ring(b, k, false); for (var j = 0; j < c; j++) sl.push(spot(b, j, k)); });
      return { keepScene: { op: '+', a: 0, b: n, slots: sl, underHtml: rings, pieces: APPLE, size: 4.6 }, kind: 'pick', say: nm + ' puts ' + n + ' apples in ' + k + ' bags. What went wrong?',
        k: k, q: q, opts: ['One bag has ' + (q + 1) + ', one has ' + (q - 1) + '.', 'He used ' + (n + 2) + ' apples, not ' + n + '.', 'He needed ' + (k + 1) + ' bags, not ' + k + '.'], right: 0, n: 'not the same',
        short: 'oops ' + n + ' into ' + k, why: 'Fair means the same in every bag. ' + n + ' into ' + k + ' bags is <b>' + q + '</b> in each.' }; }
  };
  var LEVELS = [
    { name: 'Share into bags', n: 2, gen: function () { return I.share(); } },
    { name: 'Fill the bags', n: 2, gen: function () { return I.bags(); } },
    { name: 'Stories', n: 2, gen: function () { return I.story(); } }
  ];
  /* each check item gets its own fact (fresh review round 6: random tries still repeated a fact in 1 set in 8). FACTS: every {k, q}
     kq allows, grouped either way round; shuffle, take 6, each in a way round kq allows. */
  var FACTS = (function () { var g = {}; for (var k = 2; k <= 5; k++) for (var q = 2; q <= 6; q++) if (!(k === 3 && q === 4 || k === 4 && q === 3 || k === q || k * q > 20)) { var key = Math.min(k, q) + ',' + Math.max(k, q); (g[key] = g[key] || []).push([k, q]); }
    return Object.keys(g).map(function (x) { return g[x]; }); })();
  var checkSet = function () { var f = FACTS.slice(); for (var i = f.length - 1; i > 0; i--) { var j = R(0, i), t = f[i]; f[i] = f[j]; f[j] = t; }
    var p = function (i) { return f[i][R(0, f[i].length - 1)]; };
    return [I.share(p(0)), I.bags(p(1)), I.oops(p(2)), I.story(p(3)), I.share(p(4)), I.bags(p(5))]; };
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
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hops!') + '<p class="hline">Each hop fills one bag.</p>');
    PV.next('Show me', function () { var p = [[2, 3], [2, 4], [2, 5], [3, 2], [4, 2], [5, 2]][R(0, 5)], k = p[0], q = p[1], n = k * q, a = [];
      for (var i = 1; i <= k; i++) a.push(i * q);
      PV.nextHint = ['Tap ' + a.slice(0, 2).join(', then ') + '.', false];
      PV.ask(sc, { kind: 'nline', from: 0, by: n, step: q, max: 20, say: n + ' apples. ' + q + ' in each bag. Hop ' + q + ' each time.', short: n + ' by ' + q + ' hops', why: 'Hops of ' + q + ': ' + a.join(', ') + '.',
        then: { kind: 'pad', n: k, max: 2, say: 'How many hops? Each hop is a bag.', short: n + ' by ' + q + ' bags', why: a.join(', ') + ': <b>' + k + '</b> hops. <b>' + k + '</b> bags of ' + q + '.' } }, 'learn', function () {
        var p2 = kq(), k2 = p2[0], q2 = p2[1]; PV.nextHint = ['Give each plate one. Then again.', false];
        PV.ask(sc, { kind: 'deal', n: k2 * q2, k: k2, ans: q2, pic: APPLE[0], who: ['Avi', 'Shmuli', 'Dovid', 'Eli', 'Chaim'].slice(0, k2), say: 'Give ' + (k2 * q2) + ' apples to ' + k2 + ' friends.', short: (k2 * q2) + ' for ' + k2,
          why: 'Each friend gets <b>' + q2 + '</b>. ' + k2 + ' plates of ' + q2 + ' is ' + (k2 * q2) + '.' }, 'learn', back); });
    });
  };
  var SCENE = { pic: '/pics/g2-farm-stand-wide.webp', alt: 'Zeidy in a green apron and two boys with a basket at a wooden farm stand, an apple tree and pumpkin crates behind, an empty counter in front', work: true };   /* the apples he gives out are what grows (mistakes.js S1: scene.work) */
  window.addEventListener('DOMContentLoaded', function () { var st = document.createElement('style'); st.textContent = '.pv-slot.pv-ring{border:0;background:url(/pics/g2-farm-bag.webp) center bottom/contain no-repeat}'; document.head.appendChild(st); PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, grower: { label: 'Bags', slots: 20 }, id: 'g2-share0', game: { game: 'sky-bridges', skill: 'MATH.OPS.L03.13' }, skill: 'I can share so every bag gets the same.', builds: 'times0: equal groups', screens: S }); });
})();
