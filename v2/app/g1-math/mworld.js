/* v2/app/g1-math/mworld.js: the Market Street world for lessons (seat L-K1, 2026-12-20): the sunny market square, the same place as the
   Market Street game (games/market). One world for the K and Grade 1 lessons that open Market Street (g0-math/long, where; later
   g1-math meas, shp, coins, graph); each lesson does its own act in it.
   - MW.ribbons(lens, o): ribbons on the stall table; he taps the longest (o.short: the shortest). o.at: where each one starts, in cube steps.
   - MW.measure(len, o): one ribbon; he lays cubes under it from the pile, end to end, then Done; the cubes are how long it is.
   - MW.put(thing, rel, refs, o): a shelf of 3 rows and 3 boxes; he taps the box where the thing goes (above, below, beside, between).
   - MW.find(rel, ref, items, o): the shelf has things; he taps the one that is above / below / beside / between.
   - MW.watch(sc, title, steps) "My turn. Just watch." (each step: o for MW.draw, or f, and line); MW.again(back) for the reteach screens.
   Pictures: g1-market-square-bg, mkt-ribbon, mkt-cube, game-tex-planks (the shelf and table wood), the K cut-outs. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var Q = 0;
  var M = window.MW = {
    SCENE: { pic: '/pics/g1-market-square-bg.webp', alt: 'A sunny stone market square with fruit stalls and flower pots', work: true },
    RIB: '/pics/mkt-ribbon.webp', CUBE: '/pics/mkt-cube.webp', WOOD: '/pics/game-tex-planks.webp',
    APPLE: '/pics/kabc-pic-apple.webp', PEAR: '/pics/kabc-pic-pear.webp', BANANA: '/pics/kabc-pic-banana.webp', GRAPES: '/pics/kabc-pic-grapes.webp',
    PUMPKIN: '/pics/kabc-pic-pumpkin.webp', MILK: '/pics/kabc-pic-milk.webp', GIFT: '/pics/kabc-pic-gift.webp',
    U: 6.8, X0: 10
  };
  var css = function () { if ($('#mwcss')) return; var s = document.createElement('style'); s.id = 'mwcss'; s.textContent =
    '.mw-table{position:absolute;border-radius:10px;background:url(' + M.WOOD + ') center/cover;box-shadow:0 4px 10px rgba(0,0,0,.35);pointer-events:none}' +
    '.mw-rib{position:absolute;border:0;padding:0;background:none;transform:translateY(-50%);height:12%;pointer-events:none}.mw-rib img{width:100%;height:100%;object-fit:fill;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}' +
    '.mw-rib.tap{pointer-events:auto;cursor:pointer}.mw-rib.tap:hover img,.mw-rib.on img{filter:drop-shadow(0 0 6px #ffd23f) drop-shadow(0 0 3px #ffd23f)}' +
    '.mw-line{position:absolute;width:0;border-left:3px dashed rgba(255,255,255,.9);pointer-events:none}' +
    '.mw-cube{position:absolute;transform:translateY(-50%);pointer-events:none;border:0;padding:0;background:none}.mw-cube img{width:100%;display:block}.mw-cube.tap{pointer-events:auto;cursor:pointer}' +
    '.mw-cube i{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:900 clamp(10px,1.4vw,17px)/1 system-ui,sans-serif;font-style:normal;color:#fff;text-shadow:0 0 3px #000}' +
    '.mw-pile{position:absolute;transform:translate(-50%,-50%);border:0;background:none;padding:0;cursor:pointer}.mw-pile img{width:100%;filter:drop-shadow(0 0 8px #ffd23f)}' +
    '.mw-box{position:absolute;box-sizing:border-box;border:3px solid rgba(70,40,15,.85);background:rgba(255,240,210,.55);border-radius:6px;padding:0;pointer-events:none}' +
    '.mw-box.tap{pointer-events:auto;cursor:pointer}.mw-box.tap:hover{box-shadow:inset 0 0 0 4px #ffd23f}.mw-box img{width:78%;height:78%;object-fit:contain;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}' +
    '.mw-box.on{box-shadow:inset 0 0 0 5px #ffd23f}.mw-box.bad{box-shadow:inset 0 0 0 5px #f08080}' +
    '.mw-tray{position:absolute;left:5%;top:80%;width:90%;height:16%;border-radius:14px;background:rgba(60,35,15,.45);box-shadow:inset 0 3px 8px rgba(0,0,0,.4)}' +
    '.mw-tag{position:absolute;transform:translate(-50%,-50%);font:900 clamp(11px,1.6vw,18px)/1.2 system-ui,sans-serif;color:#fff;background:rgba(60,40,20,.8);border-radius:8px;padding:1px 8px;pointer-events:none;white-space:nowrap}' +
    '.mw-nums{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.mw-nums .key{min-width:58px;min-height:58px;font-size:28px}';
    document.head.appendChild(s); };
  var nums = function (lo, hi) { var h = '<div class="mw-nums keys">'; for (var v = lo; v <= hi; v++) h += '<button class="key" data-mn="' + v + '">' + v + '</button>'; return h + '</div>'; };
  var host = function (h) { css(); var el = $('#pvspots'); if (el) el.innerHTML = h; if ($('#pvsc')) $('#pvsc').classList.add('asking'); };
  /* ---- the stall table and ribbons ---- */
  var ROWS = { 1: [64], 2: [57, 80], 3: [60, 74, 88] };
  M.table = function () { return '<div class="mw-table" style="left:4%;top:51%;width:92%;height:46%"></div>'; };
  M.rib = function (i, x, y, len, o) { o = o || {}; return '<button class="mw-rib' + (o.tap ? ' tap' : '') + (o.on ? ' on' : '') + '" data-mr="' + i + '" aria-label="ribbon ' + (i + 1) + '" style="left:' + x + '%;top:' + y + '%;width:' + (len * M.U) + '%' + (o.hue ? ';filter:hue-rotate(' + o.hue + 'deg)' : '') + '"><img src="' + M.RIB + '" alt=""></button>'; };
  M.cubes = function (x, y, k, tags) { var h = ''; for (var i = 0; i < k; i++) h += '<span class="mw-cube" style="left:' + (x + i * M.U) + '%;top:' + y + '%;width:' + M.U + '%"><img src="' + M.CUBE + '" alt="">' + (tags ? '<i>' + (i + 1) + '</i>' : '') + '</span>'; return h; };
  var HUES = [0, 0, 0];
  /* draw ribbons: o = { lens, at (start steps), on (index), line (draw the start line), cubes: [{ i, k, tags }] } */
  M.drawRibbons = function (o) { var lens = o.lens, ys = ROWS[lens.length] || ROWS[3], h = M.table();
    if (o.line) h += '<div class="mw-line" style="left:' + M.X0 + '%;top:' + (ys[0] - 6) + '%;height:' + (ys[ys.length - 1] - ys[0] + 12) + '%"></div>';
    lens.forEach(function (l, i) { var x = M.X0 + ((o.at || [])[i] || 0) * M.U; h += M.rib(i, x, ys[i], l, { tap: o.tap, on: o.on === i, hue: HUES[i] }); });
    (o.cubes || []).forEach(function (c) { var x = M.X0 + ((o.at || [])[c.i] || 0) * M.U; h += M.cubes(x, ys[c.i] + 9, c.k, c.tags); });
    host(h); };
  /* LONGEST / SHORTEST */
  M.ribbons = function (lens, o) { o = o || {}; var short = !!o.short, best = lens.indexOf(short ? Math.min.apply(null, lens) : Math.max.apply(null, lens));
    var it = { kind: 'mwrib', q: ++Q, act: true, drawn: 1, n: best, say: o.say || (short ? 'Tap the shortest ribbon.' : 'Tap the longest ribbon.'), short: o.short2 || (short ? 'shortest ' : 'longest ') + lens.join(','),
      why: o.why || ((o.at && o.at.some(function (a) { return a; })) ? 'Line up the ends first. Then look at the other end. ' : 'The ends start at the same place. ') + 'The ' + (short ? 'shortest' : 'longest') + ' one ends ' + (short ? 'first' : 'last') + '. <b>Tap it</b>.' };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + '<div class="runline">Tap a ribbon.</div>');
      M.drawRibbons({ lens: lens, at: o.at, tap: true, line: !o.at });
      $$('[data-mr]').forEach(function (b) { b.onclick = function () { finish(+b.dataset.mr === best, +b.dataset.mr, b, it.why); }; }); };
    it.auto = function (wrong) { $('[data-mr="' + (wrong ? (best + 1) % lens.length : best) + '"]').click(); };
    return it; };
  /* MEASURE: lay cubes under the ribbon, end to end, then Done */
  M.measure = function (len, o) { o = o || {};
    var it = { kind: 'mwmeasure', q: ++Q, act: true, drawn: 1, n: len, say: o.say || 'How long is the ribbon? Put cubes under it, end to end. Then tap Done.', short: o.short || 'measure ' + len,
      why: o.why || ('Start at the end of the ribbon. No gaps. Stop at the other end: <b>' + len + ' cubes</b> long.') };
    it.draw = function (sc, head, finish, quiet) { var c = 0;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="mwok">Done</button></div>');
      var draw = function () { M.drawRibbons({ lens: [len], cubes: [{ i: 0, k: c, tags: !quiet }] });
        $('#pvspots').insertAdjacentHTML('beforeend', '<button class="mw-pile" id="mwpile" aria-label="put one cube" style="left:90%;top:58%;width:8%"><img src="' + M.CUBE + '" alt=""></button>');
        $('#rl').textContent = quiet ? '' : (c ? c + ' cubes' : 'Tap the cube on the right to put one.');
        $('#mwpile').onclick = function () { if (c >= 12) { PV.info('That is too many.'); return; } c++; STAGE.tone([[500 + c * 40, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(String(c)); draw(); };
        $$('.mw-cube').forEach(function (b, i) { if (i === c - 1) { b.classList.add('tap'); b.onclick = function () { c--; draw(); }; } }); };
      $('#mwok').onclick = function () { if (!c) { PV.info('Put cubes under the ribbon first.'); return; } finish(c === len, c, $('#mwok'), it.why); };
      draw(); };
    it.auto = function (wrong) { for (var i = 0; i < (wrong ? len + 1 : len); i++) $('#mwpile').click(); $('#mwok').click(); };
    return it; };
  /* LONGER BY: two ribbons, each with its cubes under it; he taps how many cubes longer one is */
  M.diff = function (a, b, o) { o = o || {}; var d = Math.abs(a - b), top = a > b ? 'top' : 'bottom';
    var it = { kind: 'mwdiff', q: ++Q, act: true, drawn: 1, n: d, say: o.say || ('How many cubes longer is the ' + top + ' ribbon?'), short: o.short || a + ' and ' + b,
      why: o.why || ('The ' + top + ' ribbon is ' + Math.max(a, b) + ' cubes. The other is ' + Math.min(a, b) + '. The extra cubes: <b>' + d + '</b>.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + nums(0, 9));
      M.drawRibbons({ lens: [a, b], line: true, cubes: [{ i: 0, k: a, tags: 1 }, { i: 1, k: b, tags: 1 }] });
      $$('[data-mn]').forEach(function (k) { k.onclick = function () { finish(+k.dataset.mn === d, +k.dataset.mn, k, it.why); }; }); };
    it.auto = function (wrong) { var k = $('[data-mn="' + (wrong ? (d + 1) % 10 : d) + '"]'); if (k) k.click(); };
    return it; };
  /* ---- coins on the stall counter ---- */
  M.COIN = { 10: '/pics/g2m-coin-dime.webp', 5: '/pics/g2m-coin-nickel.webp', 1: '/pics/g2m-coin-penny.webp' };
  M.CNAME = { 10: 'dime', 5: 'nickel', 1: 'penny' };
  var coinW = { 10: 9, 5: 11, 1: 9.8 };
  M.coinRow = function (vals, o) { o = o || {}; var h = M.table(), gap = vals.length > 6 ? 11 : 12.5, x = 50 - (vals.length - 1) * gap / 2;
    vals.forEach(function (v, i) { h += '<button class="mw-cube' + (o.tap ? ' tap' : '') + '" data-mc="' + i + '" aria-label="' + M.CNAME[v] + '" style="left:' + (x + i * gap - coinW[v] / 2) + '%;top:70%;width:' + coinW[v] + '%"><img src="' + M.COIN[v] + '" alt="">' +
      ((o.tags || [])[i] != null ? '<i style="top:auto;bottom:-55%;transform:translateX(-50%);background:#2d6cdf;border-radius:8px;padding:2px 6px;text-shadow:none">' + o.tags[i] + '¢</i>' : '') + '</button>'; });
    return h; };
  M.drawCoins = function (vals, tags) { host(M.coinRow(vals, { tags: tags })); };
  /* COUNT COINS: he taps each coin (it shows the money so far), then types how many cents */
  M.coins = function (vals, o) { o = o || {}; var tot = vals.reduce(function (a, b) { return a + b; }, 0);
    var it = { kind: 'mwcoins', q: ++Q, act: true, drawn: 1, n: tot, say: o.say || 'How much money? Tap each coin. Start with the biggest.', short: o.short || 'coins ' + vals.join('+'),
      why: o.why || ('Count on from the biggest: ' + runs(vals.slice().sort(function (a, b) { return b - a; })).join(', ') + '. <b>' + tot + '¢</b>.') };
    it.draw = function (sc, head, finish, quiet) { var tags = {}, sum = 0;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div id="mwpad"></div>');
      var draw = function () { host(M.coinRow(vals, { tap: true, tags: vals.map(function (v, i) { return tags[i]; }) }));
        $$('[data-mc]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.mc; if (tags[i] != null) return; sum += vals[i]; tags[i] = sum; STAGE.tone([[500 + sum * 6, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(sum + ' cents'); draw(); }; }); };
      draw(); PV.pad($('#mwpad'), function (v, b) { finish(v === tot, v, b, it.why); }, 3); };
    it.auto = function (wrong) { var order = vals.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return b[0] - a[0]; });
      order.forEach(function (p) { var b = $('[data-mc="' + p[1] + '"]'); if (b) b.click(); });
      String(wrong ? tot + 1 : tot).split('').forEach(function (c) { $('#mwpad [data-k="' + c + '"]').click(); }); $('#mwpad [data-k="ck"]').click(); };
    return it; };
  var runs = function (v) { var s = 0; return v.map(function (x) { s += x; return s; }); };
  /* PAY: a thing with its price; he taps the coin piles to put coins in the tray (tap a coin in the tray to take it back), then Done */
  M.pay = function (price, thing, o) { o = o || {}; var use = o.use || [10, 5, 1];
    var it = { kind: 'mwpay', q: ++Q, act: true, drawn: 1, n: price, say: o.say || ('The ' + thing[1] + ' costs ' + price + '¢. Pay just that much. Then tap Done.'), short: o.short || 'pay ' + price,
      why: o.why || ('Dimes first, then nickels, then pennies. Count on until you say ' + price + '. <b>' + price + '¢</b>.') };
    it.draw = function (sc, head, finish, quiet) { var tray = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="mwok">Done</button></div>');
      var draw = function () { var sum = tray.reduce(function (a, b) { return a + b; }, 0), h = M.table();
        h += '<span class="mw-cube" style="left:6%;top:30%;width:11%"><img src="' + thing[0] + '" alt="' + thing[1] + '"></span><span class="mw-tag" style="left:11.5%;top:44%">' + price + '¢</span>';
        use.forEach(function (v, i) { h += '<button class="mw-pile" data-mp="' + v + '" aria-label="put a ' + M.CNAME[v] + '" style="left:' + (36 + i * 16) + '%;top:62%;width:' + coinW[v] + '%"><img src="' + M.COIN[v] + '" alt=""></button><span class="mw-tag" style="left:' + (36 + i * 16) + '%;top:74%">' + v + '¢</span>'; });
        h += '<div class="mw-tray"></div>'; tray.forEach(function (v, i) { h += '<button class="mw-cube tap" data-mt="' + i + '" aria-label="take back" style="left:' + (10 + i * 7.4) + '%;top:88%;width:' + (coinW[v] * .72) + '%"><img src="' + M.COIN[v] + '" alt=""></button>'; });
        host(h); $('#rl').textContent = quiet ? '' : (tray.length ? sum + '¢' : 'Tap a coin to pay it.');
        $$('[data-mp]').forEach(function (b) { b.onclick = function () { if (tray.length >= 12) { PV.info('That is too many coins.'); return; } tray.push(+b.dataset.mp); STAGE.tone([[600, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(tray.reduce(function (a, c) { return a + c; }, 0) + ' cents'); draw(); }; });
        $$('[data-mt]').forEach(function (b) { b.onclick = function () { tray.splice(+b.dataset.mt, 1); draw(); }; }); };
      $('#mwok').onclick = function () { if (!tray.length) { PV.info('Pay some coins first.'); return; } var sum = tray.reduce(function (a, b) { return a + b; }, 0); finish(sum === price, sum, $('#mwok'), it.why); };
      draw(); };
    it.auto = function (wrong) { var left = price + (wrong ? 1 : 0); use.forEach(function (v) { while (left >= v) { $('[data-mp="' + v + '"]').click(); left -= v; } }); $('#mwok').click(); };
    return it; };
  /* ---- the shelf: 3 rows, 3 boxes ---- */
  var BX = function (c, r) { return { x: 26 + c * 16, y: 52 + r * 15, w: 15, h: 14 }; };
  /* items: [{ c, r, src }]; o.tap: the empty boxes can be tapped; o.tapItems: the full ones can be tapped; o.mark: {c, r, cls} */
  M.shelf = function (items, o) { o = o || {}; var h = '<div class="mw-table" style="left:24%;top:50%;width:52%;height:48%"></div>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) { var b = BX(c, r), it = items.filter(function (t) { return t.c === c && t.r === r; })[0], tap = it ? o.tapItems : o.tap;
      var cls = (o.marks || []).filter(function (m) { return m.c === c && m.r === r; }).map(function (m) { return ' ' + m.cls; }).join('');
      h += '<button class="mw-box' + (tap ? ' tap' : '') + cls + '" data-mb="' + c + ',' + r + '" aria-label="box ' + (r + 1) + ', ' + (c + 1) + '" style="left:' + b.x + '%;top:' + b.y + '%;width:' + b.w + '%;height:' + b.h + '%">' + (it ? '<img src="' + it.src + '" alt="">' : '') + '</button>'; }
    host(h); };
  var REL = {
    above: function (a) { return [[a.c, a.r - 1]]; }, below: function (a) { return [[a.c, a.r + 1]]; },
    beside: function (a) { return [[a.c - 1, a.r], [a.c + 1, a.r]]; }, between: function (a, b) { return a.r === b.r && Math.abs(a.c - b.c) === 2 ? [[(a.c + b.c) / 2, a.r]] : [[a.c, (a.r + b.r) / 2]]; }
  };
  M.spots = function (rel, refs) { return REL[rel](refs[0], refs[1]).filter(function (p) { return p[0] >= 0 && p[0] < 3 && p[1] >= 0 && p[1] < 3; }); };
  var WHY = { above: 'Above is up: the box over it.', below: 'Below is down: the box under it.', beside: 'Beside is next to it on the same shelf.', between: 'Between is in the middle of the two.' };
  /* PUT: he taps the box where the thing goes */
  M.put = function (thing, rel, refs, o) { o = o || {}; var ok = M.spots(rel, refs), key = function (p) { return p[0] + ',' + p[1]; }, okk = ok.map(key);
    var it = { kind: 'mwput', q: ++Q, act: true, drawn: 1, n: okk.join('|'), say: o.say || ('Put the ' + thing[1] + ' ' + rel + (rel === 'between' ? ' them.' : ' the ' + refs[0].name + '.')), short: o.short || rel + ' ' + okk.join('|'),
      why: o.why || (WHY[rel] + ' <b>Tap that box</b>.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + '<div class="runline">Tap a box.</div>');
      M.shelf(refs.concat(o.more || []), { tap: true, marks: rel === 'between' ? refs.map(function (r) { return { c: r.c, r: r.r, cls: 'on' }; }) : [] });
      $$('.mw-box.tap').forEach(function (b) { b.onclick = function () { var k = b.dataset.mb, good = okk.indexOf(k) >= 0;
        if (good) b.innerHTML = '<img src="' + thing[0] + '" alt="">'; finish(good, k, b, it.why); }; }); };
    it.auto = function (wrong) { var all = $$('.mw-box.tap').map(function (b) { return b.dataset.mb; }), pick = wrong ? all.filter(function (k) { return okk.indexOf(k) < 0; })[0] : okk[0];
      $('[data-mb="' + pick + '"]').click(); };
    return it; };
  /* FIND: the shelf is full of things; he taps the one at that place */
  M.find = function (rel, refs, items, o) { o = o || {}; var ok = M.spots(rel, refs).map(function (p) { return p[0] + ',' + p[1]; });
    var it = { kind: 'mwfind', q: ++Q, act: true, drawn: 1, n: ok.join('|'), say: o.say || ('Tap what is ' + rel + (rel === 'between' ? ' them.' : ' the ' + refs[0].name + '.')), short: o.short || 'find ' + rel + ' ' + ok.join('|'),
      why: o.why || (WHY[rel] + ' <b>Tap it</b>.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + '<div class="runline">Tap a thing on the shelf.</div>');
      M.shelf(refs.concat(items), { tapItems: true });
      $$('.mw-box.tap').forEach(function (b) { b.onclick = function () { finish(ok.indexOf(b.dataset.mb) >= 0, b.dataset.mb, b, it.why); }; }); };
    it.auto = function (wrong) { var all = $$('.mw-box.tap').map(function (b) { return b.dataset.mb; }), pick = wrong ? all.filter(function (k) { return ok.indexOf(k) < 0; })[0] : ok[0];
      $('[data-mb="' + pick + '"]').click(); };
    return it; };
  /* "Watch me": plays by itself; each step { o: MW.drawRibbons options, or s: shelf [items, opts], or f, line } */
  M.watch = function (sc, title, steps, done) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0; $('#nav').innerHTML = ''; var show = function (s) { if (s.o) M.drawRibbons(s.o); if (s.s) M.shelf(s.s[0], s.s[1]); if (s.f) s.f(); };
    if (steps[0]) show(steps[0]);
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', done || function () { PV.go(); }); return; }
      var s = steps[k++]; show(s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line);
      setTimeout(step, s.wait || 1700); };
    setTimeout(step, 500); };
  M.again = function (back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    return { we: function () { window.__pv = { idx: -1, id: 'we9' }; }, back: function () { window.__pv = keep; back(); } }; };
})();
