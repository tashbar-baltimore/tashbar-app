/* v2/app/g1-math/half.js: Level 1 Math, Lesson 24: halves and quarters (MATH.GEO.L02.02; the Grade 2 practice-book order: parts of a whole, before thirds and fractions at Level 2, g2-math/frac1).
   I can cut a whole into halves and quarters. Builds on Lesson 23 (shape rules).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; the game (The Bakery, level B1) does the practice.
   World: the bakery counter (bake-counter-wide), the same place as the game. Honey cakes from above (bake-cake-top) sit on the counter.
   Two ways: cut (he taps a line on the cake to cut it; halves are one cut through the middle, quarters a second cut across);
   box (the cake is cut; he taps the pieces an order asks for, then Done).
   The mistake taught head-on: 2 parts that are not the same size are not halves (Eli says they are, in the check);
   and fewer parts means bigger parts (a half is bigger than a quarter).
   Teach it again, another way (L.reteach): fold one part onto the other; halves match, parts that are not halves stick out.
   Every line he must follow is spoken (L.hear). */
(function () {
  var R = G1M.rnd, $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var click = function (el) { if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  var NM = { 2: ['half', 'halves'], 4: ['quarter', 'quarters'] }, Q = 0, U = 0;
  var SCENE = { pic: '/pics/bake-counter-wide.webp', alt: 'A warm bakery counter with shelves of challah and a glass case of rugelach', work: true },
    TOP = '/pics/bake-cake-top.webp', CR = 92;
  var PIC = { end: '/pics/bake-tzvi-poses-2.webp', endAlt: 'Tzvi Hirsch in his green apron cheering with a fist raised' };
  var css = function () { if ($('#hwcss')) return; var s = document.createElement('style'); s.id = 'hwcss'; s.textContent =
    '.hw-cake{position:absolute;transform:translate(-50%,-50%);aspect-ratio:1}.hw-cake svg{width:100%;height:100%;display:block;filter:drop-shadow(0 6px 8px rgba(60,30,0,.45))}' +
    '.hw-cake.tap{cursor:pointer}.hw-cake.tap:hover svg,.hw-cake.on svg{filter:drop-shadow(0 0 8px #ffd23f) drop-shadow(0 0 4px #ffd23f)}.hw-cake.bad svg{filter:drop-shadow(0 0 8px #f08080)}' +
    '.hw-pc{cursor:default}.hw-pc.tap{cursor:pointer}.hw-up{fill:#ffd23f;fill-opacity:.5;stroke:#ffd23f;stroke-width:8;pointer-events:none}.hw-cut{stroke:#6b3a10;stroke-width:3.5;pointer-events:none}' +
    '.hw-guide{stroke:#fff;stroke-width:3;stroke-dasharray:7 6;pointer-events:none}.hw-hit{stroke:transparent;stroke-width:18;cursor:pointer}.hw-hit:hover+.hw-guide{stroke:#ffd23f;stroke-width:5}' +
    '.hw-flip{opacity:.62}.hw-num{font:900 26px system-ui,sans-serif;fill:#fff;stroke:#3b1d05;stroke-width:4;paint-order:stroke;text-anchor:middle;dominant-baseline:central;pointer-events:none}';
    document.head.appendChild(s); };
  var host = function (h) { css(); var el = $('#pvspots'); if (el) el.innerHTML = h; if ($('#pvsc')) $('#pvsc').classList.add('asking'); };
  /* one cake: c = { vs: [x cuts], hs: [y cuts], rot, up: [pieces lifted], num: [pieces numbered], guides: [['v'|'h', at]], tapPc, flip } */
  var cakeSvg = function (c) { c = c || {}; var id = 'hw' + (++U), vs = (c.vs || []).slice().sort(function (a, b) { return a - b; }), hs = (c.hs || []).slice().sort(function (a, b) { return a - b; });
    var xe = [-CR].concat(vs, [CR]), ye = [-CR].concat(hs, [CR]), h = '', k = 0, up = c.up || [], num = c.num || [];
    var fill = 'fill="url(#' + id + 'p)" clip-path="url(#' + id + 'c)"';
    for (var r = 0; r < ye.length - 1; r++) for (var q = 0; q < xe.length - 1; q++, k++) {
      var R4 = 'x="' + xe[q] + '" y="' + ye[r] + '" width="' + (xe[q + 1] - xe[q]) + '" height="' + (ye[r + 1] - ye[r]) + '"', mx = (xe[q] + xe[q + 1]) / 2, my = (ye[r] + ye[r + 1]) / 2;
      h += '<rect class="hw-pc' + (c.tapPc ? ' tap' : '') + '" data-hp="' + k + '" ' + R4 + ' ' + fill + (c.tapPc ? ' role="button" aria-label="piece ' + (k + 1) + '"' : '') + '/>';
      if (up.indexOf(k) >= 0) h += '<rect class="hw-up" ' + R4 + ' clip-path="url(#' + id + 'c)"/>';
      if (num.indexOf(k) >= 0) h += '<text class="hw-num" x="' + mx * .8 + '" y="' + my * .8 + '" transform="rotate(' + (-(c.rot || 0)) + ' ' + mx * .8 + ' ' + my * .8 + ')">' + (num.indexOf(k) + 1) + '</text>';
    }
    if (c.flip != null) h += '<rect class="hw-flip" x="' + xe[0] + '" y="-' + CR + '" width="' + (c.flip - xe[0]) + '" height="' + 2 * CR + '" fill="url(#' + id + 'p)" clip-path="url(#' + id + 'c)" transform="translate(' + 2 * c.flip + ',0) scale(-1,1)"/>' +
      '<clipPath id="' + id + 'r"><rect x="' + c.flip + '" y="-115" width="300" height="230"/></clipPath><circle cx="' + 2 * c.flip + '" r="' + CR + '" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="6 4" clip-path="url(#' + id + 'r)"/>';
    vs.forEach(function (x) { h += '<line class="hw-cut" x1="' + x + '" y1="-' + CR + '" x2="' + x + '" y2="' + CR + '" clip-path="url(#' + id + 'c)"/>'; });
    hs.forEach(function (y) { h += '<line class="hw-cut" x1="-' + CR + '" y1="' + y + '" x2="' + CR + '" y2="' + y + '" clip-path="url(#' + id + 'c)"/>'; });
    (c.guides || []).forEach(function (g, i) { var L = g[0] === 'v' ? 'x1="' + g[1] + '" y1="-' + CR + '" x2="' + g[1] + '" y2="' + CR + '"' : 'x1="-' + CR + '" y1="' + g[1] + '" x2="' + CR + '" y2="' + g[1] + '"';
      h += '<line class="hw-hit" data-hl="' + i + '" role="button" aria-label="a cut line" ' + L + ' clip-path="url(#' + id + 'c)"/><line class="hw-guide" ' + L + ' clip-path="url(#' + id + 'c)"/>'; });
    return '<svg viewBox="-115 -115 230 230" role="img" aria-label="a round cake' + (k > 1 ? ' cut in ' + k + ' parts' : '') + '"><defs><pattern id="' + id + 'p" patternUnits="userSpaceOnUse" x="-115" y="-115" width="230" height="230">' +
      '<image href="' + TOP + '" x="0" y="0" width="230" height="230" transform="rotate(' + (-(c.rot || 0)) + ' 115 115)"/></pattern><clipPath id="' + id + 'c"><circle r="' + CR + '"/></clipPath></defs>' +
      '<image href="' + TOP + '" x="-115" y="-115" width="230" height="230"/><g transform="rotate(' + (c.rot || 0) + ')">' + h + '</g></svg>'; };
  var cakeAt = function (c, x, y, w, o) { o = o || {}; return '<div class="hw-cake' + (o.btn != null ? ' tap' : '') + (o.on ? ' on' : '') + (o.bad ? ' bad' : '') + '"' + (o.btn != null ? ' data-hc="' + o.btn + '" role="button" aria-label="a cake"' : '') +
    ' style="left:' + x + '%;top:' + y + '%;width:' + w + '%">' + cakeSvg(c) + '</div>'; };
  var XS = { 1: [50], 2: [31, 69], 3: [19, 50, 81] }, YS = { 1: 52, 2: 55, 3: 58 }, WS = { 1: 41, 2: 33, 3: 28 };
  var draw = function (cakes, o) { o = o || {}; host(cakes.map(function (c, i) { return cakeAt(c, XS[cakes.length][i], YS[cakes.length], WS[cakes.length], { btn: o.tap ? i : null, on: o.on === i, bad: o.bad === i }); }).join('')); };
  var EQ = { 1: {}, 2: { vs: [0] }, 4: { vs: [0], hs: [0] } }, ROT = function () { return [0, 0, 30, 45, 90][R(0, 4)]; };
  var eq = function (n, extra) { var c = { vs: (EQ[n].vs || []).slice(), hs: (EQ[n].hs || []).slice(), rot: ROT() }; for (var p in extra || {}) c[p] = extra[p]; return c; };
  var BAD = { 2: function () { return { vs: [R(0, 1) ? 34 : -34], rot: ROT() }; }, 4: function () { return { vs: [R(0, 1) ? 30 : -30], hs: [R(0, 1) ? 32 : -32], rot: ROT() }; } };
  var pcs = function (k) { return k === 1 ? 'one' : String(k); };
  /* CUT: a whole cake with dashed lines; he taps a line to cut. Halves: 1 cut through the middle. Quarters: 2 cuts through the middle, across. */
  var cut = function (n, o) { o = o || {}; var rot = ROT(), gs = [];
    var offs = function () { return [-44, 0, 38].sort(function () { return Math.random() - .5; }); }, ori = R(0, 1) ? 'v' : 'h';
    if (n === 2) offs().forEach(function (a) { gs.push([ori, a]); }); else { offs().forEach(function (a) { gs.push(['v', a]); }); offs().forEach(function (a) { gs.push(['h', a]); }); }
    var it = { kind: 'hwcut', q: ++Q, act: true, drawn: 1, n: n, say: o.say || ('Cut the cake in ' + NM[n][1] + '.'), short: 'cut ' + n + ':' + gs.map(function (g) { return g.join(''); }).join(','),
      why: o.why || (n === 2 ? 'Cut through the <b>middle</b>. Then the 2 parts are the same size.' : 'Cut through the middle, then <b>across the middle</b>. 4 parts, the same size.') };
    it.draw = function (sc, head, finish) { var did = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline">Tap a line to cut.</div>');
      var paint = function () { var c = { rot: rot, vs: [], hs: [], guides: [] };
        did.forEach(function (i) { (gs[i][0] === 'v' ? c.vs : c.hs).push(gs[i][1]); });
        if (did.length < n / 2) c.guides = gs.map(function (g, i) { return did.indexOf(i) < 0 ? g : ['x', 999]; });
        draw([c]);
        $$('[data-hl]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.hl; if (did.indexOf(i) >= 0 || gs[i][0] === 'x') return; did.push(i); STAGE.tone([[300, .08, .12, 'sawtooth']]); paint();
          if (did.length >= n / 2) { var ok = did.every(function (j) { return gs[j][1] === 0; }) && (n === 2 || gs[did[0]][0] !== gs[did[1]][0]);
            finish(ok, did.map(function (j) { return gs[j].join(''); }).join(','), $('.hw-cake'), it.why); } }; }); };
      paint(); };
    it.auto = function (wrong) { var mid = gs.map(function (g, i) { return g[1] === 0 ? i : -1; }).filter(function (i) { return i >= 0; }), off = gs.map(function (g, i) { return g[1] !== 0 ? i : -1; }).filter(function (i) { return i >= 0; });
      var pickI = wrong ? [off[0]].concat(n === 4 ? [mid[0]] : []) : mid; pickI.forEach(function (i) { click($('[data-hl="' + i + '"]')); }); };
    return it; };
  /* BOX: the cake is cut in n equal parts; he taps the k pieces the order asks for, then Done */
  var box = function (n, k, o) { o = o || {}; var c = eq(n, { tapPc: true });
    var it = { kind: 'hwbox', q: ++Q, act: true, drawn: 1, n: k, say: o.say || ('Box ' + pcs(k) + ' ' + NM[n][k === 1 ? 0 : 1] + '.'), short: 'box ' + k + '/' + n + (o.say ? 's' : ''),
      why: o.why || ('The cake is in ' + n + ' same parts. Box <b>' + k + ' part' + (k > 1 ? 's' : '') + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var up = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hwok">Done</button></div>');
      var paint = function () { c.up = up; draw([c]); $('#rl').textContent = quiet ? '' : (up.length ? up.length + ' piece' + (up.length > 1 ? 's' : '') + ' in the box.' : 'Tap a piece to box it.');
        $$('[data-hp]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.hp, j = up.indexOf(i); if (j >= 0) up.splice(j, 1); else up.push(i); STAGE.tone([[520 + up.length * 60, .05, .08, 'triangle']]); paint(); }; }); };
      $('#hwok').onclick = function () { if (!up.length) { PV.info('Tap a piece first.'); return; } finish(up.length === k, up.length, $('#hwok'), it.why); };
      paint(); };
    it.auto = function (wrong) { var m = wrong ? (k < n ? k + 1 : k - 1) : k; for (var i = 0; i < m; i++) click($('[data-hp="' + i + '"]')); click($('#hwok')); };
    return it; };
  /* FIND: three cakes; he taps the one asked for */
  var find = function (n, o) { o = o || {}; var other = n === 2 ? 4 : 2, list = [eq(n), BAD[n](), eq(other)].map(function (c, i) { c.key = i; return c; }).sort(function () { return Math.random() - .5; }),
    t = list.map(function (c) { return c.key; }).indexOf(0);
    var it = { kind: 'hwfind', q: ++Q, act: true, drawn: 1, n: t, say: o.say || ('Tap the cake cut in ' + NM[n][1] + '.'), short: 'find ' + n + ':' + list.map(function (c) { return c.key; }).join(''),
      why: o.why || (NM[n][1].charAt(0).toUpperCase() + NM[n][1].slice(1) + ' are ' + n + ' parts, all the <b>same size</b>.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say)); draw(list, { tap: true });
      $$('[data-hc]').forEach(function (b) { b.onclick = function () { b.classList.add('on'); finish(+b.dataset.hc === t, +b.dataset.hc, b, it.why); }; }); };
    it.auto = function (wrong) { click($('[data-hc="' + (wrong ? (t + 1) % 3 : t) + '"]')); };
    return it; };
  /* BIGGER: two same cakes, one in halves and one in quarters; he taps the bigger piece */
  var big = function (o) { o = o || {}; var hf = R(0, 1), cs = [0, 1].map(function (i) { return eq(i === hf ? 2 : 4, { tapPc: true }); });
    var it = { kind: 'hwbig', q: ++Q, act: true, drawn: 1, n: hf, say: o.say || 'Tap the bigger piece.', short: 'big ' + hf, why: o.why || 'Fewer parts, bigger parts. <b>One half</b> is bigger than one quarter.' };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say)); draw(cs);
      $$('.hw-cake').forEach(function (cake, j) { [].forEach.call(cake.querySelectorAll('[data-hp]'), function (p) { p.onclick = function () { cs[j].up = [+p.dataset.hp]; draw(cs); finish(j === hf, j === hf ? 'half' : 'quarter', $$('.hw-cake')[j], it.why); }; }); }); };
    it.auto = function (wrong) { click($$('.hw-cake')[wrong ? 1 - hf : hf].querySelector('[data-hp]')); };
    return it; };
  /* COUNT: he taps each piece to number it, then types how many make the whole */
  var count = function (n, o) { o = o || {}; var c = eq(n, { tapPc: true });
    var it = { kind: 'hwcount', q: ++Q, act: true, drawn: 1, n: n, say: o.say || ('How many ' + NM[n][1] + ' make the cake? Tap each one.'), short: 'count ' + n + (o.say ? 'w' : ''),
      why: o.why || ('Count the same parts: <b>' + n + ' ' + NM[n][1] + '</b> make the whole cake.') };
    it.draw = function (sc, head, finish, quiet) { var got = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div id="hwpad"></div>');
      var paint = function () { c.num = got; draw([c]);
        $$('[data-hp]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.hp; if (got.indexOf(i) >= 0) return; got.push(i); STAGE.tone([[480 + got.length * 60, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(String(got.length)); paint(); }; }); };
      paint(); PV.pad($('#hwpad'), function (v, b) { finish(v === n, v, b, it.why); }, 1); };
    it.auto = function (wrong) { for (var i = 0; i < n; i++) click($('[data-hp="' + i + '"]')); click($('#hwpad [data-k="' + (wrong ? n + 1 : n) + '"]')); click($('#hwpad [data-k="ck"]')); };
    return it; };
  /* "Watch me": plays by itself; each step { f, line, wait } */
  var watch = function (sc, title, steps, done) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0; $('#nav').innerHTML = ''; if (steps[0]) steps[0].f();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', done || function () { PV.go(); }); return; }
      var s = steps[k++]; s.f(); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, ''));
      setTimeout(step, s.wait || 1900); };
    setTimeout(step, 500); };
  var again = function (back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    return { we: function () { window.__pv = { idx: -1, id: 'we9' }; }, back: function () { window.__pv = keep; back(); } }; };
  var one = function (c) { return function () { draw([c]); }; };

  var oops = function () { return find(2, { say: 'Eli says any 2 parts are halves. Tap the real halves.', why: 'Eli is wrong. Halves are 2 parts, the <b>same size</b>.' }); };
  var LEVELS = [
    { name: 'Cut the cake', n: 2, gen: function (k) { return cut(k ? 4 : 2); } },
    { name: 'Box the order', n: 2, gen: function (k) { return k ? box(4, R(2, 3)) : box(2, 1); } },
    { name: 'Which cake? Which piece?', n: 2, gen: function (k) { return k ? big() : find(4); } }
  ];
  var checkSet = function () { return [cut(2), box(4, R(1, 3)), oops(), cut(4), big(), count(R(0, 1) ? 2 : 4)]; };
  var S = [], box2 = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>halves</em> and <em>quarters</em>!')); draw([{}]); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, count(4, { say: 'Warm-up. How many pieces? Tap each one.', why: 'Tap each piece once: <b>4 pieces</b>.' }), 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me cut', run: function (sc) {
    watch(sc, 'Watch me <em>cut</em>.', [
      { f: one({}), line: 'Two boys share this cake.' },
      { f: one({ guides: [['v', 0]] }), line: 'I cut right through the middle.' },
      { f: one({ vs: [0] }), line: '2 parts, the same size. Each is one <b>half</b>.', wait: 2600 },
      { f: one({ vs: [0], guides: [['h', 0]] }), line: 'Four boys? I cut again, across the middle.' },
      { f: one({ vs: [0], hs: [0] }), line: '4 parts, the same size. Each is one <b>quarter</b>.', wait: 2600 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Cut right through the middle.', false]; PV.ask(sc, cut(2), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me box', run: function (sc) {
    var c = function (up) { return function () { draw([{ vs: [0], hs: [0], up: up }]); }; };
    watch(sc, 'Watch me <em>box</em> an order.', [
      { f: c([]), line: 'The cake is in 4 same parts.' },
      { f: c([0]), line: 'Moshe wants one quarter. I box 1 part.', wait: 2300 },
      { f: c([0, 1]), line: 'Half the cake is 2 quarters.', wait: 2300 },
      { f: function () { draw([{ vs: [0], up: [0] }, { vs: [0], hs: [0], up: [0] }]); }, line: 'One half is bigger than one quarter.', wait: 2600 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap one piece. Then tap Done.', false]; PV.ask(sc, box(4, 1), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box2);
  G4.done(S, { say: 'I can cut <em>halves</em> and <em>quarters</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'The bakery', home: 'Cut a sandwich in halves, then quarters.' }, box2);
  /* TEACH IT AGAIN, ANOTHER WAY (F3): fold one part onto the other. Halves match. */
  var reteach = function (sc, back) { var g = again(back);
    watch(sc, 'Let\'s fold the parts.', [
      { f: one({ vs: [0] }), line: 'Fold one part over the other.' },
      { f: one({ vs: [0], flip: 0 }), line: 'They match. These are <b>halves</b>.', wait: 2600 },
      { f: one({ vs: [34] }), line: 'Now this cake.' },
      { f: one({ vs: [34], flip: 34 }), line: 'Look! It sticks out. Not halves.', wait: 2600 }], function () {
      g.we(); PV.nextHint = ['Do the 2 parts match?', false];
      PV.ask(sc, find(2), 'learn', g.back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g1-half', game: { game: 'bakery', skill: 'MATH.GEO.L02.02' }, skill: 'I can cut a whole into halves and quarters.', builds: 'Level 1, Lesson 23: shape rules', grower: { label: 'Cakes', slots: 24 }, screens: S }); });
})();
