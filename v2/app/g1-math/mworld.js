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
    '.mw-box.tap{pointer-events:auto;cursor:pointer}.mw-box.tap:hover{box-shadow:inset 0 0 0 4px #ffd23f}.mw-box img{width:90%;height:90%;object-fit:contain;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}' +
    '.mw-box.on{box-shadow:inset 0 0 0 5px #ffd23f}.mw-box.bad{box-shadow:inset 0 0 0 5px #f08080}' +
    '.mw-sign{position:absolute;transform:translate(-50%,-50%);aspect-ratio:1}.mw-sign svg,.mw-dots svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}.mw-sign.tap{cursor:pointer}.mw-sign.on{outline:4px solid #ffd23f;border-radius:12px}.mw-dots{position:absolute;transform:translate(-50%,-50%);aspect-ratio:100/60}' +
    '.mw-board{position:absolute;left:12%;top:3%;width:76%;height:94%;border-radius:16px;background:rgba(255,250,235,.9);box-shadow:0 4px 12px rgba(0,0,0,.3)}.mw-col{position:absolute;transform:translate(-50%,-50%);border:0;border-radius:12px;background:transparent;cursor:pointer;z-index:2}.mw-col.on{outline:4px solid #ffd23f}' +
    '.mw-cell{position:absolute;transform:translate(-50%,-50%);width:7.5%;aspect-ratio:1.8;border:0;padding:0;background:none;display:block}.mw-cell img{width:100%;height:100%;object-fit:contain;display:block}.mw-cell.empty{border:2px dashed #b08a5a;border-radius:8px;width:6.5%}.mw-cell.tap{cursor:pointer}.mw-cell.lab{width:8%}' +
    '.mw-cell i{position:absolute;right:-8%;top:-25%;font:900 clamp(9px,1.2vw,14px)/1 system-ui,sans-serif;font-style:normal;color:#fff;background:#2d6cdf;border-radius:8px;padding:2px 5px}.mw-cell i.x{background:#e0662f}.mw-gbase{position:absolute;left:12%;width:76%;top:83.5%;bottom:3%;border-top:4px solid #7a5230;background:rgba(122,82,48,.25);border-radius:0 0 16px 16px}.mw-gline{position:absolute;left:14%;width:72%;border-top:3px dashed #e0662f}' +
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
  M.cubes = function (x, y, k, tags) { var h = ''; for (var i = 0; i < k; i++) h += '<span class="mw-cube" style="left:' + (x + i * M.U - M.U * .135) + '%;top:' + y + '%;width:' + M.U * 1.27 + '%"><img src="' + M.CUBE + '" alt="">' + (tags ? '<i>' + (i + 1) + '</i>' : '') + '</span>'; return h; };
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
      var draw = function () { host(M.coinRow(vals, { tap: true, tags: quiet ? [] : vals.map(function (v, i) { return tags[i]; }) }));
        $$('[data-mc]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.mc; if (tags[i] != null) return; sum += vals[i]; tags[i] = sum; STAGE.tone([[500 + sum * 6, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(sum + ' cents'); draw(); if (quiet) { var bb = $('[data-mc="' + i + '"]'); if (bb) bb.style.opacity = '.45'; Object.keys(tags).forEach(function (j) { var c2 = $('[data-mc="' + j + '"]'); if (c2) c2.style.opacity = '.45'; }); } }; }); };
      draw(); PV.pad($('#mwpad'), function (v, b) { finish(v === tot, v, b, it.why); }, 3); };
    it.auto = function (wrong) { var order = vals.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return b[0] - a[0]; });
      order.forEach(function (p) { var b = $('[data-mc="' + p[1] + '"]'); if (b) b.click(); });
      String(wrong ? tot + 1 : tot).split('').forEach(function (c) { $('#mwpad [data-k="' + c + '"]').click(); }); $('#mwpad [data-k="ck"]').click(); };
    return it; };
  var runs = function (v) { var s = 0; return v.map(function (x) { s += x; return s; }); };
  /* MKT-DIME (2026-12-21): the pay line for THIS price: each coin only while it fits ("Dimes: 10, 20. A nickel would make 25¢. Too much! Pennies: 21, 22, 23."),
     never "dimes first, then nickels" when no nickel fits, never a dime for a price under 10¢ */
  var payWhy = function (price, use) { var t = 0, out = [];
    use.slice().sort(function (a, b) { return b - a; }).forEach(function (v) { var run = []; while (t + v <= price) { t += v; run.push(t); }
      if (run.length) out.push(run.length === 1 ? 'A ' + M.CNAME[v] + ': ' + run[0] + '.' : { 10: 'Dimes', 5: 'Nickels', 1: 'Pennies' }[v] + ': ' + run.join(', ') + '.');
      else if (t < price && v > 1) out.push(t ? 'A ' + M.CNAME[v] + ' would make ' + (t + v) + '¢. Too much!' : 'A ' + M.CNAME[v] + ' is ' + v + '¢. Too much!'); });
    return out.join(' ') + ' <b>' + price + '¢</b>.'; };
  /* PAY: a thing with its price; he taps the coin piles to put coins in the tray (tap a coin in the tray to take it back), then Done */
  M.pay = function (price, thing, o) { o = o || {}; var use = o.use || [10, 5, 1];
    var it = { kind: 'mwpay', q: ++Q, act: true, drawn: 1, n: price, say: o.say || ('The ' + thing[1] + ' costs ' + price + '¢. Pay just that much. Then tap Done.'), short: o.short || 'pay ' + price,
      why: o.why || payWhy(price, use) };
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
  /* ---- signs: shapes on wooden signs (the sign-maker's stall) ---- */
  M.SH = { tri: [3, 'triangle'], tri2: [3, 'triangle'], sq: [4, 'square'], rect: [4, 'rectangle'], pent: [5, 'pentagon'], hex: [6, 'hexagon'] };
  var rot = function (p, t) { var a = t * Math.PI / 180, c = Math.cos(a), s2 = Math.sin(a); return [Math.round(50 + (p[0] - 50) * c - (p[1] - 50) * s2), Math.round(50 + (p[0] - 50) * s2 + (p[1] - 50) * c)]; };
  M.pts = function (key, turn) { var n = M.SH[key][0], pts = [], i; turn = turn || 0;
    if (key === 'rect') pts = [[6, 26], [94, 26], [94, 74], [6, 74]];
    else if (key === 'tri2') pts = [[30, 94], [70, 94], [52, 4]];
    else for (i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n + (n === 4 ? Math.PI / 4 : 0); pts.push([Math.round(50 + 46 * Math.cos(a)), Math.round(50 + 46 * Math.sin(a))]); }
    return pts.map(function (p) { return rot(p, turn); }); };
  var PAT = '<defs><pattern id="mwwd" patternUnits="userSpaceOnUse" width="100" height="100"><image href="' + M.WOOD + '" width="100" height="100" preserveAspectRatio="xMidYMid slice"/></pattern></defs>';
  /* o.sides / o.corners: the order he tapped them in (numbers show); o.tap: tap targets on */
  M.signSvg = function (pts, o) { o = o || {}; var h = '<svg viewBox="-8 -8 116 116">' + PAT + '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="url(#mwwd)" stroke="#5a3a1a" stroke-width="3.5" stroke-linejoin="round"/>', n = pts.length;
    pts.forEach(function (p, i) { var q = pts[(i + 1) % n], k = (o.sides || []).indexOf(i);
      if (k >= 0) h += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#2d6cdf" stroke-width="6" stroke-linecap="round"/>';
      if (o.tap === 'side') h += '<line data-ms="' + i + '" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="transparent" stroke-width="16" style="cursor:pointer;pointer-events:stroke"/>'; });
    pts.forEach(function (p, i) { var q = pts[(i + 1) % n], k = (o.sides || []).indexOf(i);
      if (k >= 0) { var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = mx - 50, dy = my - 50, d = Math.sqrt(dx * dx + dy * dy) || 1; mx += dx / d * 9; my += dy / d * 9;
        h += '<circle cx="' + mx + '" cy="' + my + '" r="7" fill="#2d6cdf"/><text x="' + mx + '" y="' + (my + 3.5) + '" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">' + (k + 1) + '</text>'; } });
    pts.forEach(function (p, i) { var k = (o.corners || []).indexOf(i);
      if (k >= 0) h += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7.5" fill="#ffd23f" stroke="#5a3a1a" stroke-width="1.5"/><text x="' + p[0] + '" y="' + (p[1] + 3.5) + '" text-anchor="middle" font-size="10" font-weight="900" fill="#3a2a10">' + (k + 1) + '</text>';
      if (o.tap === 'corner') h += '<circle data-mk="' + i + '" cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="transparent" style="cursor:pointer;pointer-events:all"/>'; });
    return h + '</svg>'; };
  M.sign = function (pts, cx, cy, w, o) { o = o || {}; return '<div class="mw-sign' + (o.btn != null ? ' tap' : '') + (o.on ? ' on' : '') + '"' + (o.btn != null ? ' data-mg="' + o.btn + '" role="button" aria-label="a sign"' : '') + ' style="left:' + cx + '%;top:' + cy + '%;width:' + w + '%">' + M.signSvg(pts, o) + '</div>'; };
  M.drawSigns = function (list, o) { o = o || {}; var xs = list.length === 1 ? [50] : list.length === 2 ? [32, 68] : [20, 50, 80];
    host(list.map(function (s, i) { return M.sign(M.pts(s[0], s[1]), xs[i], 52, list.length === 1 ? 32 : 23, { btn: o.tap ? i : null, sides: s[2], corners: s[3] }); }).join('')); };
  /* COUNT: he taps each side (or corner) to number it, then types how many */
  M.countSides = function (key, what, o) { o = o || {}; var turn = o.turn || 0, n = M.SH[key][0];
    var it = { kind: 'mwsides', q: ++Q, act: true, drawn: 1, n: n, say: o.say || ('How many ' + what + 's? Tap each ' + what + ' to count.'), short: o.short || what + 's ' + key + turn,
      why: o.why || ('Count each ' + what + ' once: <b>' + n + ' ' + what + 's</b>. ' + M.kind(key) + '.') };
    it.draw = function (sc, head, finish, quiet) { var got = [], pts = M.pts(key, turn);
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div id="mwpad"></div>');
      var draw = function () { var mk = {}; mk[what === 'side' ? 'sides' : 'corners'] = got; mk.tap = what;
        host(M.sign(pts, 50, 50, 34, mk));
        $$(what === 'side' ? '[data-ms]' : '[data-mk]').forEach(function (b) { b.onclick = function () { var i = +(b.dataset.ms || b.dataset.mk); if (got.indexOf(i) >= 0) return; got.push(i); STAGE.tone([[480 + got.length * 60, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(String(got.length)); draw(); }; }); };
      draw(); PV.pad($('#mwpad'), function (v, b) { finish(v === n, v, b, it.why); }, 1); };
    it.auto = function (wrong) { for (var i = 0; i < n; i++) { var b = $((what === 'side' ? '[data-ms="' : '[data-mk="') + i + '"]'); if (b) b.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
      $('#mwpad [data-k="' + (wrong ? n + 1 : n) + '"]').click(); $('#mwpad [data-k="ck"]').click(); };
    return it; };
  /* FIND: three signs; he taps the one asked for (by name, or by how many sides or corners) */
  M.findSign = function (list, t, o) { o = o || {}; var k = list[t][0], n = M.SH[k][0];
    var it = { kind: 'mwfind', q: ++Q, act: true, drawn: 1, n: t, say: o.say || ('Tap the ' + M.SH[k][1] + '.'), short: o.short || 'find ' + list.map(function (s) { return s[0] + s[1]; }).join(','),
      why: o.why || ('Count the corners: ' + n + '. ' + M.kind(k) + ' Turning does not change it.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say)); M.drawSigns(list, { tap: true });
      $$('[data-mg]').forEach(function (b) { b.onclick = function () { b.classList.add('on'); finish(+b.dataset.mg === t, +b.dataset.mg, b, it.why); }; }); };
    it.auto = function (wrong) { $('[data-mg="' + (wrong ? (t + 1) % list.length : t) + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); };
    return it; };
  /* MAKE: dots on the sign board; he taps dots to put corners, taps the first dot to close it, then Done */
  var DOTS = { 3: ['0,0', '2,2', '0,2'], 4: ['1,0', '3,0', '3,2', '1,2'], 5: ['2,0', '4,1', '3,2', '1,2', '0,1'], 6: ['1,0', '3,0', '4,1', '3,2', '1,2', '0,1'] };
  var dxy = function (k) { var a = k.split(','); return [10 + 20 * a[0], 10 + 20 * a[1]]; };
  /* a rectangle: every corner square (the dot board's 4 corners after the straight-through dots are dropped) */
  M.square = function (ks) { var p = ks.map(dxy), n = p.length; p = p.filter(function (q, i) { var a = p[(i + n - 1) % n], b = p[(i + 1) % n]; return (q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0]) !== 0; }); n = p.length;
    return n === 4 && p.every(function (q, i) { var a = p[(i + 3) % 4], b = p[(i + 1) % 4]; return (a[0] - q[0]) * (b[0] - q[0]) + (a[1] - q[1]) * (b[1] - q[1]) === 0; }); };
  M.kind = function (k) { return { tri: 'It has 3 sides and 3 corners: a <b>triangle</b>.', tri2: 'It has 3 sides and 3 corners: a <b>triangle</b>.', sq: '4 sides, all the same, and 4 square corners: a <b>square</b>.', rect: '4 square corners, 2 long sides and 2 short sides: a <b>rectangle</b>.', pent: '5 sides and 5 corners: a <b>pentagon</b>.', hex: '6 sides and 6 corners: a <b>hexagon</b>.' }[k]; };
  M.realCorners = function (ks) { var p = ks.map(dxy), n = p.length; return p.filter(function (q, i) { var a = p[(i + n - 1) % n], b = p[(i + 1) % n]; return (q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0]) !== 0; }).length; };
  M.dotsSvg = function (ks, shut) { var h = '<svg viewBox="0 0 100 60">' + PAT, p = ks.map(dxy);
    if (shut) h += '<polygon points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="url(#mwwd)" stroke="#5a3a1a" stroke-width="2.5" stroke-linejoin="round"/>';
    else if (p.length > 1) h += '<polyline points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="none" stroke="#5a3a1a" stroke-width="2.5" stroke-linecap="round"/>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) { var k = c + ',' + r, q = dxy(k), on = ks.indexOf(k);
      h += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (on >= 0 ? 3.6 : 2.6) + '" fill="' + (on === 0 && !shut ? '#2d6cdf' : on >= 0 ? '#ffd23f' : '#fff') + '" stroke="#5a3a1a" stroke-width="1"/>' +
        '<circle data-md="' + k + '" cx="' + q[0] + '" cy="' + q[1] + '" r="8" fill="transparent" style="cursor:pointer;pointer-events:all"/>'; }
    return h + '</svg>'; };
  M.drawDots = function (ks, shut) { host(M.table() + '<div class="mw-dots" style="left:50%;top:56%;width:62%">' + M.dotsSvg(ks || [], shut) + '</div>'); };
  M.make = function (n, o) { o = o || {}; var name = M.SH[{ 3: 'tri', 4: 'rect', 5: 'pent', 6: 'hex' }[n]][1];
    var it = { kind: 'mwmake', q: ++Q, act: true, drawn: 1, n: n, say: o.say || ('Make a ' + name + '. Tap the dots. Close it.'), short: o.short || 'make ' + n,
      why: o.why || (n === 4 ? 'A rectangle has <b>4 square corners</b>. Put 4 corners in a box shape, then close it.' : 'A ' + name + ' has <b>' + n + ' corners</b> and ' + n + ' sides. Put ' + n + ' corners, then close it.') };
    it.draw = function (sc, head, finish, quiet) { var ks = [], shut = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="mwclr">Start again</button><button class="trade" id="mwok">Done</button></div>');
      var draw = function () { M.drawDots(ks, shut); $('#rl').textContent = quiet ? '' : (shut ? M.realCorners(ks) + ' corners' : ks.length ? ks.length + ' dots' : 'Tap a dot to start.');
        $$('[data-md]').forEach(function (b) { b.onclick = function () { if (shut) return; var k = b.dataset.md;
          if (k === ks[0] && ks.length >= 3) shut = true; else if (ks.indexOf(k) < 0 && ks.length < 8) ks.push(k); else return;
          STAGE.tone([[520 + ks.length * 50, .05, .08, 'triangle']]); draw(); }; }); };
      $('#mwclr').onclick = function () { ks = []; shut = false; draw(); };
      $('#mwok').onclick = function () { if (!shut) { PV.info('Tap the first dot to close it.'); return; } var c = M.realCorners(ks), sq = n !== 4 || M.square(ks); if (c === 4 && n === 4 && !sq && !quiet) { PV.info('A rectangle has square corners, like a book.'); } finish(c === n && sq, c, $('#mwok'), it.why); };
      draw(); };
    it.auto = function (wrong) { var ks = DOTS[wrong ? (n === 6 ? 5 : n + 1) : n]; ks.concat([ks[0]]).forEach(function (k) { $('[data-md="' + k + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); }); $('#mwok').click(); };
    return it; };
  /* ---- the picture graph of what the stall sold: one picture for each thing ---- */
  M.FR = [[M.APPLE, 'apples', 'apple'], [M.PEAR, 'pears', 'pear'], [M.BANANA, 'bananas', 'banana'], [M.GRAPES, 'grapes', 'bunch of grapes']];
  var gy = function (r) { return 76 - r * 8.3; }, gx = function (c, n) { return n === 3 ? 32 + c * 18 : 23 + c * 18; };
  /* o.set: the column he fills (o.h high, dashed cells up to 9); o.nums: {col: how many numbered}; o.tap: 'cell' | 'col'; o.line: a level to draw a line at; o.mark: {col: from row, numbered extra} */
  M.drawGraph = function (v, o) { o = o || {}; var n = v.length, h = '<div class="mw-board"></div><span class="mw-gbase"></span>';
    v.forEach(function (k, c) { var x = gx(c, n), hh = c === o.set ? o.h : k, top = c === o.set ? 9 : hh, nn = (o.nums || {})[c] || 0, mk = (o.mark || {})[c];
      if (o.tap === 'col') h += '<button class="mw-col' + (o.on === c ? ' on' : '') + '" data-gk="' + c + '" aria-label="the ' + M.FR[c][1] + '" style="left:' + x + '%;top:47%;width:13%;height:86%"></button>';
      for (var r = 0; r < top; r++) { var full = r < hh, tap = c === o.set || (o.tap === 'cell' && full && c === o.cnt);
        h += '<' + (tap ? 'button data-gc="' + c + ',' + r + '" aria-label="' + (full ? 'picture ' : 'empty ') + (r + 1) + '"' : 'span') + ' class="mw-cell' + (full ? '' : ' empty') + (tap ? ' tap' : '') + '" style="left:' + x + '%;top:' + gy(r) + '%">' +
          (full ? '<img src="' + M.FR[c][0] + '" alt="">' : '') + (full && r < nn ? '<i>' + (r + 1) + '</i>' : '') + (full && mk != null && r >= mk ? '<i class="x">' + (r - mk + 1) + '</i>' : '') + '</' + (tap ? 'button' : 'span') + '>'; }
      h += '<span class="mw-cell lab" style="left:' + x + '%;top:91.5%"><img src="' + M.FR[c][0] + '" alt="' + M.FR[c][1] + '"></span>'; });
    if (o.line != null) h += '<span class="mw-gline" style="top:' + (gy(o.line) + 4.2) + '%"></span>';
    host(h); };
  var nf = function () { var v = []; while (v.length < 3) { var x = R2(2, 9); if (v.indexOf(x) < 0) v.push(x); } return v; };
  var R2 = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  M.gdata = nf;
  /* MAKE: show n of one fruit: he taps the empty boxes in its column (tap the top one again to take it off), then Done */
  M.gset = function (v, i, o) { o = o || {}; var n = v[i], it = { kind: 'mwgset', q: ++Q, act: true, drawn: 1, n: n, say: o.say || ('The stall sold ' + n + ' ' + (n === 1 ? M.FR[i][2] : M.FR[i][1]) + '. Show it on the graph.'), short: o.short || 'set ' + v.join('') + ':' + i,
      why: o.why || ('One picture for each one sold, from the bottom up: <b>' + n + ' pictures</b>.') };
    it.draw = function (sc, head, finish, quiet) { var h = 0;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="mwok">Done</button></div>');
      var draw = function () { M.drawGraph(v, { set: i, h: h, nums: (function () { var x = {}; x[i] = h; return x; })() }); $('#rl').textContent = quiet ? '' : (h ? String(h) : 'Tap the box at the bottom.');
        $$('[data-gc]').forEach(function (b) { b.onclick = function () { var r = +b.dataset.gc.split(',')[1]; h = r + 1 === h ? r : r + 1; STAGE.tone([[480 + h * 50, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(String(h)); draw(); }; }); };
      $('#mwok').onclick = function () { if (!h) { PV.info('Put some pictures first.'); return; } finish(h === n, h, $('#mwok'), it.why); };
      draw(); };
    it.auto = function (wrong) { $('[data-gc="' + i + ',' + (wrong ? (n === 9 ? 7 : n) : n - 1) + '"]').click(); $('#mwok').click(); };
    return it; };
  /* READ: how many of one fruit? he taps each picture to number it, then types how many */
  M.gread = function (v, i, o) { o = o || {}; var n = v[i], it = { kind: 'mwgread', q: ++Q, act: true, drawn: 1, n: n, say: o.say || ('How many ' + M.FR[i][1] + ' were sold? Tap each to count.'), short: o.short || 'read ' + v.join('') + ':' + i,
      why: o.why || ('Count the ' + M.FR[i][1] + ' pictures: <b>' + n + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var k = 0;
      PV.show(sc, head + STAGE.say(it.say) + '<div id="mwpad"></div>');
      var draw = function () { var x = {}; x[i] = k; M.drawGraph(v, { tap: 'cell', cnt: i, nums: x });
        $$('[data-gc]').forEach(function (b) { b.onclick = function () { if (k >= n) return; k++; STAGE.tone([[480 + k * 50, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(String(k)); draw(); }; }); };
      draw(); PV.pad($('#mwpad'), function (x, b) { finish(x === n, x, b, it.why); }, 2); };
    it.auto = function (wrong) { for (var r = 0; r < n; r++) { var b = $('[data-gc]'); if (b) b.click(); } String(wrong ? n + 1 : n).split('').forEach(function (c) { $('#mwpad [data-k="' + c + '"]').click(); }); $('#mwpad [data-k="ck"]').click(); };
    return it; };
  /* HOW MANY MORE: he types the gap (the pictures above the shorter column), not the top */
  M.gmore = function (v, a, b, o) { o = o || {}; var n = v[a] - v[b], it = { kind: 'mwgmore', q: ++Q, act: true, drawn: 1, n: n, say: o.say || ('How many more ' + M.FR[a][1] + ' than ' + M.FR[b][1] + '?'), short: o.short || 'more ' + v.join('') + ':' + a + b,
      why: o.why || ('Look past ' + v[b] + ' on the ' + M.FR[a][1] + '. Count only the extra ones: <b>' + n + ' more</b>.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + '<div id="mwpad"></div>'); M.drawGraph(v, {}); PV.pad($('#mwpad'), function (x, bb) { finish(x === n, x, bb, it.why); }, 2); };
    it.auto = function (wrong) { String(wrong ? v[a] : n).split('').forEach(function (c) { $('#mwpad [data-k="' + c + '"]').click(); }); $('#mwpad [data-k="ck"]').click(); };
    return it; };
  /* MOST / FEWEST: he taps the column */
  M.gmost = function (v, most, o) { o = o || {}; var t = v.indexOf((most ? Math.max : Math.min).apply(null, v)), it = { kind: 'mwgmost', q: ++Q, act: true, drawn: 1, n: t, say: o.say || ('Which sold the ' + (most ? 'most' : 'fewest') + '? Tap it.'), short: o.short || (most ? 'most ' : 'fewest ') + v.join(''),
      why: o.why || ('The ' + (most ? 'tallest' : 'shortest') + ' column: <b>' + M.FR[t][1] + '</b>, ' + v[t] + '.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say)); M.drawGraph(v, { tap: 'col' });
      $$('[data-gk]').forEach(function (b) { b.onclick = function () { b.classList.add('on'); finish(+b.dataset.gk === t, +b.dataset.gk, b, it.why); }; }); };
    it.auto = function (wrong) { $('[data-gk="' + (wrong ? (t + 1) % v.length : t) + '"]').click(); };
    return it; };
  /* ---- the tower clock: short hand (orange) shows the hour, long hand (blue) the minutes ---- */
  var CPAT = '<defs><pattern id="mwwc" patternUnits="userSpaceOnUse" width="220" height="220"><image href="' + M.WOOD + '" width="220" height="220" preserveAspectRatio="xMidYMid slice"/></pattern></defs>';
  M.clockSvg = function (hr, mn, o) { o = o || {}; var c = 110, h = '<svg viewBox="-4 -4 228 228" role="img" aria-label="a clock">' + CPAT + '<circle cx="110" cy="110" r="108" fill="url(#mwwc)" stroke="#5a3a1a" stroke-width="5"/><circle cx="110" cy="110" r="96" fill="#fffdf5" stroke="#3a2400" stroke-width="3"/>', i, a;
    for (i = 0; i < 60; i += 5) { a = i * Math.PI / 30; h += '<line x1="' + (c + 86 * Math.sin(a)) + '" y1="' + (c - 86 * Math.cos(a)) + '" x2="' + (c + 93 * Math.sin(a)) + '" y2="' + (c - 93 * Math.cos(a)) + '" stroke="#3a2400" stroke-width="3"/>'; }
    for (i = 1; i <= 12; i++) { a = i * Math.PI / 6; var x = c + 70 * Math.sin(a), y = c - 70 * Math.cos(a), on = (o.on || []).indexOf(i) >= 0;
      if (on) h += '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#ffd23f"/>';
      h += '<text x="' + x + '" y="' + (y + 8) + '" font-size="23" font-weight="900" text-anchor="middle" fill="#3a2400">' + i + '</text>';
      if (o.tap) h += '<circle data-mh="' + i + '" cx="' + x + '" cy="' + y + '" r="17" fill="transparent" style="cursor:pointer;pointer-events:all"/>'; }
    if (hr != null) { var ha = ((hr % 12) + (mn || 0) / 60) * Math.PI / 6; h += '<line x1="110" y1="110" x2="' + (c + 48 * Math.sin(ha)) + '" y2="' + (c - 48 * Math.cos(ha)) + '" stroke="#e0662f" stroke-width="11" stroke-linecap="round"/>'; }
    if (mn != null) { var ma = mn * Math.PI / 30; h += '<line x1="110" y1="110" x2="' + (c + 80 * Math.sin(ma)) + '" y2="' + (c - 80 * Math.cos(ma)) + '" stroke="#2d6cdf" stroke-width="7" stroke-linecap="round"/>'; }
    return h + '<circle cx="110" cy="110" r="8" fill="#3a2400"/></svg>'; };
  M.drawClock = function (hr, mn, o) { host('<div class="mw-sign" style="left:50%;top:50%;width:40%">' + M.clockSvg(hr, mn, o) + '</div>'); };
  M.tstr = function (h, m) { return h + ':' + (m ? m : '00'); };
  /* TAP A NUMBER on the clock face (the warm-up) */
  M.clockNum = function (n, say) { var it = { kind: 'mwcnum', q: ++Q, act: true, drawn: 1, n: n, say: say, short: 'num ' + n, why: 'Count around the clock: <b>' + n + '</b>.' };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say)); M.drawClock(null, null, { tap: true });
      $$('[data-mh]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.mh; M.drawClock(null, null, { on: [k] }); finish(k === n, k, $('#pvspots'), it.why); }; }); };
    it.auto = function (wrong) { $('[data-mh="' + (wrong ? n % 12 + 1 : n) + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); };
    return it; };
  var nx = function (h) { return h % 12 + 1; };
  /* READ: he taps the hour the short hand shows, then :00 or :30, then Done */
  M.clockRead = function (h, m, o) { o = o || {}; var it = { kind: 'mwcread', q: ++Q, act: true, drawn: 1, n: M.tstr(h, m), say: o.say || 'What time is it? Tap the hour. Then :00 or :30.', short: o.short || 'read ' + M.tstr(h, m),
      why: o.why || (m ? 'The long hand is on 6: 30. The short hand is past ' + h + ', not yet ' + nx(h) + '. <b>' + M.tstr(h, m) + '</b>.' : 'The long hand is on 12: :00. The short hand is on ' + h + '. <b>' + M.tstr(h, m) + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var hh = null, mm = null;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" data-mm="0">:00</button><button class="trade" data-mm="30">:30</button><button class="trade" id="mwok">Done</button></div>');
      var draw = function () { M.drawClock(h, m, { tap: true, on: hh ? [hh] : [] }); $('#rl').textContent = (hh || '__') + ':' + (mm == null ? '__' : mm ? '30' : '00');
        $$('[data-mh]').forEach(function (b) { b.onclick = function () { hh = +b.dataset.mh; STAGE.tone([[600, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(String(hh)); draw(); }; }); };
      $$('[data-mm]').forEach(function (b) { b.onclick = function () { mm = +b.dataset.mm; draw(); }; });
      $('#mwok').onclick = function () { if (!hh || mm == null) { PV.info('Tap the hour, then :00 or :30.'); return; } finish(hh === h && mm === m, M.tstr(hh, mm), $('#mwok'), it.why); };
      draw(); };
    it.auto = function (wrong) { $('[data-mh="' + (wrong ? nx(h) : h) + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); $('[data-mm="' + m + '"]').click(); $('#mwok').click(); };
    return it; };
  /* SET: he taps a number for the long hand, then a number for the short hand, then Done */
  M.clockSet = function (h, m, o) { o = o || {}; var it = { kind: 'mwcset', q: ++Q, act: true, drawn: 1, n: M.tstr(h, m), say: o.say || ('Set the clock to ' + M.tstr(h, m) + '.'), short: o.short || 'set ' + M.tstr(h, m),
      why: o.why || ('Long hand on ' + (m ? 6 : 12) + ' for :' + (m ? '30' : '00') + '. Short hand on ' + h + '. <b>' + M.tstr(h, m) + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var mn = null, hr = null, which = 'long';
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" data-hw="long">Long hand</button><button class="trade" data-hw="short">Short hand</button><button class="trade" id="mwok">Done</button></div>');
      var draw = function () { M.drawClock(hr, mn, { tap: true }); $('#rl').textContent = quiet ? '' : (which === 'long' ? 'Tap a number for the long hand.' : 'Tap a number for the short hand.');
        $$('[data-hw]').forEach(function (b) { b.style.outline = b.dataset.hw === which ? '4px solid #ffd23f' : ''; });
        $$('[data-mh]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.mh; if (which === 'long') { mn = (k % 12) * 5; which = 'short'; } else hr = k; STAGE.tone([[600, .05, .08, 'triangle']]); draw(); }; }); };
      $$('[data-hw]').forEach(function (b) { b.onclick = function () { which = b.dataset.hw; draw(); }; });
      $('#mwok').onclick = function () { if (mn == null || hr == null) { PV.info('Set both hands first.'); return; } finish(hr === h && mn === m, M.tstr(hr, mn), $('#mwok'), it.why); };
      draw(); };
    it.auto = function (wrong) { var c = function (k) { $('[data-mh="' + k + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); }; c(m ? 6 : 12); c(wrong ? nx(h) : h); $('#mwok').click(); };
    return it; };
  /* ---- the shelf: 3 rows, 3 boxes ---- */
  var BX = function (c, r) { return { x: 21 + c * 19.5, y: 28 + r * 22.5, w: 19, h: 22 }; };
  /* items: [{ c, r, src }]; o.tap: the empty boxes can be tapped; o.tapItems: the full ones can be tapped; o.mark: {c, r, cls} */
  M.shelf = function (items, o) { o = o || {}; var h = '<div class="mw-table" style="left:24%;top:50%;width:52%;height:48%"></div>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) { var b = BX(c, r), it = items.filter(function (t) { return t.c === c && t.r === r; })[0], tap = it ? o.tapItems : o.tap;
      var cls = (o.marks || []).filter(function (m) { return m.c === c && m.r === r; }).map(function (m) { return ' ' + m.cls; }).join('');
      h += '<button class="mw-box' + (tap ? ' tap' : '') + cls + '" data-mb="' + c + ',' + r + '" aria-label="box ' + (r + 1) + ', ' + (c + 1) + '" style="left:' + b.x + '%;top:' + b.y + '%;width:' + b.w + '%;height:' + b.h + '%">' + (it ? '<img src="' + it.src + '" alt="">' : '') + '</button>'; }
    host(h); };
  var REL = {
    above: function (a) { return [[a.c, a.r - 1], [a.c, a.r - 2]]; }, below: function (a) { return [[a.c, a.r + 1], [a.c, a.r + 2]]; },
    beside: function (a) { return [[a.c - 1, a.r], [a.c + 1, a.r]]; }, between: function (a, b) { return a.r === b.r && Math.abs(a.c - b.c) === 2 ? [[(a.c + b.c) / 2, a.r]] : [[a.c, (a.r + b.r) / 2]]; }
  };
  M.spots = function (rel, refs) { return REL[rel](refs[0], refs[1]).filter(function (p) { return p[0] >= 0 && p[0] < 3 && p[1] >= 0 && p[1] < 3; }); };
  var WHY = { above: 'Above is up, over it on a higher shelf.', below: 'Below is down, under it on a lower shelf.', beside: 'Beside is next to it on the same shelf.', between: 'Between is in the middle of the two.' };
  /* PUT: he taps the box where the thing goes */
  M.put = function (thing, rel, refs, o) { o = o || {}; var ok = M.spots(rel, refs), key = function (p) { return p[0] + ',' + p[1]; }, okk = ok.map(key);
    var it = { kind: 'mwput', q: ++Q, act: true, drawn: 1, n: okk.join('|'), say: o.say || ('Put the ' + thing[1] + ' ' + rel + (rel === 'between' ? ' them.' : ' the ' + refs[0].name + '.')), short: o.short || rel + ' ' + okk.join('|'),
      why: o.why || (WHY[rel] + ' <b>Tap that box</b>.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + '<div class="runline">Tap a box.</div>');
      M.shelf(refs.concat(o.more || []), { tap: true, marks: rel === 'between' ? refs.map(function (r) { return { c: r.c, r: r.r, cls: 'on' }; }) : (o.marks || []) });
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
