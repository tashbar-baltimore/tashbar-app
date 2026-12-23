/* v2/app/g2-math/yard2.js: the world of the Grade 2 add-and-subtract unit (add1-4, sub1-2, word1-2; seat L-23, 2026-12-21).
   Reb Avraham's stone yard (the world of the game The Builders' Yard). Stones come in stacks of 10 and as single stones:
   a stack is a ten, a stone is a one. Adding: the cart brings stones to the yard; stacks go with stacks, stones with stones; 10 loose
   stones make a new stack. Taking away: he loads stones onto the cart; when there are not enough loose stones he opens a stack.
   Art: scene game-e5-quarry, stones game-tex-dressed-stone (both from the library). Nothing ordered: the library art fits.
   Y2.show(o)   draws the yard: o.yard [stacks, stones], o.cart [stacks, stones] (or null), o.tags (numbers under the piles), o.glow (stones to pack).
   Y2.add(o)    the act: tap the cart's stacks and stones to bring them over, Make a stack when 10 or more stones, then type the sum.
   Y2.sub(o)    the act: tap stacks and stones to load them on the cart, Open a stack when needed, Done, then type what is left.
   Y2.trio(o)   the act: three carts; tap the two whose stones make 10 first, then the last; make a stack; type the sum.
   Y2.mat(o), Y2.add3(o), Y2.sub3(o): within 1,000 the yard and the cart each have 3 bins (blocks of 100, stacks, stones).
   Y2.story(o)  a story: he picks + Add or − Take away, then does it in the yard.
   Y2.build(o)  build a number in the 3 bins (+/− 100, 10, 1; 10 trade up, an empty bin opens the next), Done.
   Y2.cmp(o)    compare: tap the bin that decides, then < = >.
   Y2.up(o)     the act: + 10 and + 1 until the yard has o.s, Done, then type how many were added.
   Y2.demo(sc, title, steps) a Watch me: steps { yard, cart, tags, glow, line }. */
(function () {
  var $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var Y2 = window.Y2 = {}, TEX = '/pics/game-tex-dressed-stone.webp';
  Y2.SCENE = { pic: '/pics/game-e5-quarry.webp', alt: 'A limestone quarry in the hills with cut blocks and a wooden crane', work: true };
  Y2.END = { pic: '/pics/game-e5-quarry.webp', alt: 'A limestone quarry in the hills with cut blocks and a wooden crane' };
  var css = function () { if ($('#y2css')) return; var s = document.createElement('style'); s.id = 'y2css'; s.textContent =
    '.y2-back{position:absolute;left:3%;right:3%;top:20%;bottom:3%;background:rgba(250,244,230,.92);border:3px solid #a8865a;border-radius:14px;box-shadow:0 4px 10px rgba(0,0,0,.25)}' +
    '.y2-line{position:absolute;top:23%;bottom:6%;border-left:3px dashed #a8865a}' +
    '.y2-st,.y2-on{position:absolute;box-sizing:border-box;background:linear-gradient(rgba(110,80,40,.75) 1.5px,transparent 1.5px) 0 0/var(--u) var(--u) repeat,url(' + TEX + ') 0 0/var(--u) var(--u) repeat;border:1.5px solid #8a6a3c;border-radius:3px;padding:0}' +
    'button.y2-st,button.y2-on{cursor:pointer}.y2-on.glow{box-shadow:0 0 0 3px #f2b62c}.y2-st.new,.y2-on.new{animation:y2in .35s ease-out}' +
    '.y2-lb{position:absolute;transform:translateX(-50%);font:900 clamp(13px,1.3vw,16px)/1 system-ui,sans-serif;color:#5a3a14;white-space:nowrap;pointer-events:none}' +
    '.y2-tag{position:absolute;transform:translateX(-50%);font:900 clamp(14px,2.2vw,28px)/1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:8px;padding:2px 8px;pointer-events:none}' +
    '@keyframes y2in{from{transform:translateY(-12px);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(s); };
  var host = function () { if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: ['/pics/kabc-pic-apple.webp'] }, { n: 0, gone: {}, tap: '' }); css(); if ($('#pvsc')) $('#pvsc').classList.add('asking'); return $('#pvspots'); };
  /* one pile: n10 stacks then n1 stones (stones in columns of 5) from x; tap: 'st' | 'on' | ''; returns the html */
  var pile = function (who, n10, n1, x, y, u, o) { var h = '', i;
    for (i = 0; i < n10; i++) h += '<' + (o.tap10 ? 'button' : 'span') + ' class="y2-st' + (o.fresh10 === i ? ' new' : '') + '" data-y2="' + who + '-st-' + i + '" style="--u:' + u + 'px;left:' + (x + i * (u + 3)) + 'px;top:' + y + 'px;width:' + u + 'px;height:' + 10 * u + 'px"' + (o.tap10 ? ' aria-label="a stack of 10"' : '') + '></' + (o.tap10 ? 'button' : 'span') + '>';
    var x1 = x + n10 * (u + 3) + (n10 ? u * .5 : 0);
    for (i = 0; i < n1; i++) { var c = Math.floor(i / 5), r = i % 5;
      h += '<' + (o.tap1 ? 'button' : 'span') + ' class="y2-on' + (o.glow && i < 10 ? ' glow' : '') + (o.fresh1 != null && i >= o.fresh1 ? ' new' : '') + '" data-y2="' + who + '-on-' + i + '" style="--u:' + u + 'px;left:' + (x1 + c * (u + 2)) + 'px;top:' + (y + 10 * u - (r + 1) * (u + 1)) + 'px;width:' + u + 'px;height:' + u + 'px"' + (o.tap1 ? ' aria-label="a stone"' : '') + '></' + (o.tap1 ? 'button' : 'span') + '>'; }
    return { h: h, w: x1 + Math.ceil(n1 / 5) * (u + 2) - x }; };
  /* o = { yard: [t, o], cart: [t, o] | null, tags, glow, tapYard10, tapYard1, tapCart10, tapCart1, fresh }; returns nothing */
  Y2.show = function (o) { if (window.PV && PV.inCheck && o && o.glow) { var oc = {}; for (var qc in o) oc[qc] = o[qc]; oc.glow = Array.isArray(o.glow) ? [] : null; o = oc; }   /* the check gives no hints: nothing lit */ var h = host(), W = h.clientWidth || 600, H = h.clientHeight || 340, y = o.yard, c = o.cart;
    var cols = function (p) { return p[0] + (p[1] ? .5 + Math.ceil(p[1] / 5) : 0); };
    var top = H * .27, avail = H * .9 - top - (o.tags ? H * .1 : 0), need = cols(y) + (c ? cols(c) + 1.5 : 0);
    var u = Math.max(7, Math.floor(Math.min(avail / 10.4, (W * .86) / (need * 1.25 + 1), 26))), y0 = top + (avail - 10 * u) / 2;
    var out = '<div class="y2-back"></div>', yw = (cols(y)) * (u + 3), cw = c ? Math.max(cols(c), 2.5) * (u + 3) : 0, gap = c ? Math.max(u * 1.6, 24) : 0, x0 = (W - yw - gap - cw) / 2;
    var py = pile('y', y[0], y[1], x0, y0, u, { tap10: o.tapYard10, tap1: o.tapYard1, glow: o.glow, fresh10: o.fresh && o.fresh[0], fresh1: o.fresh && o.fresh[1] });
    out += py.h + '<span class="y2-lb" style="left:' + (x0 + yw / 2) + 'px;top:' + (H * .225) + 'px">the yard</span>';
    if (o.tags) out += '<span class="y2-tag" style="left:' + (x0 + yw / 2) + 'px;top:' + (y0 + 10 * u + 6) + 'px">' + (y[0] * 10 + y[1]) + '</span>';
    if (c) { var cx = x0 + yw + gap; out += '<span class="y2-line" style="left:' + (cx - gap / 2) + 'px"></span>' + pile('c', c[0], c[1], cx, y0, u, { tap10: o.tapCart10, tap1: o.tapCart1 }).h +
      '<span class="y2-lb" style="left:' + (cx + cw / 2) + 'px;top:' + (H * .225) + 'px">the cart</span>';
      if (o.tags) out += '<span class="y2-tag" style="left:' + (cx + cw / 2) + 'px;top:' + (y0 + 10 * u + 6) + 'px">' + (c[0] * 10 + c[1]) + '</span>'; }
    h.innerHTML = out; };
  /* three carts and the yard: o = { yard: [t, o], carts: [[t, o] | null, ...], tags, glow, tapCarts, pick (cart index lit) } */
  Y2.showCarts = function (o) { var h = host(), W = h.clientWidth || 600, H = h.clientHeight || 340, G = [{ w: 'y', p: o.yard, lb: 'the yard' }];
    o.carts.forEach(function (p, i) { G.push({ w: 'c' + i, p: p || [0, 0], lb: 'cart ' + (i + 1), gone: !p, i: i }); });
    var cols = function (p) { return Math.max(p[0] + (p[1] ? .5 + Math.ceil(p[1] / 5) : 0), 2); }, need = 0; G.forEach(function (g) { need += cols(g.p) + 1.2; });
    var top = H * .27, avail = H * .9 - top - (o.tags ? H * .1 : 0), u = Math.max(6, Math.floor(Math.min(avail / 10.4, (W * .9) / (need * 1.25), 24))), y0 = top + (avail - 10 * u) / 2;
    var tot = 0; G.forEach(function (g) { tot += cols(g.p) * (u + 3); }); var gap = Math.max(u * 1.2, 14), x = (W - tot - gap * (G.length - 1)) / 2, out = '<div class="y2-back"></div>';
    G.forEach(function (g, n) { var w = cols(g.p) * (u + 3);
      if (n) out += '<span class="y2-line" style="left:' + (x - gap / 2) + 'px"></span>';
      if (!g.gone) out += pile(g.w, g.p[0], g.p[1], x, y0, u, { glow: g.w === 'y' && o.glow, fresh10: g.w === 'y' && o.fresh ? o.fresh[0] : null, fresh1: g.w === 'y' && o.fresh ? o.fresh[1] : null }).h;
      out += '<span class="y2-lb" style="left:' + (x + w / 2) + 'px;top:' + (H * .225) + 'px' + (o.pick === g.i ? ';color:#e0452b' : '') + '">' + g.lb + '</span>';
      if (o.tags && !g.gone) out += '<span class="y2-tag" style="left:' + (x + w / 2) + 'px;top:' + (y0 + 10 * u + 6) + 'px">' + (g.p[0] * 10 + g.p[1]) + '</span>';
      if (g.w !== 'y' && !g.gone && o.tapCarts) out += '<button class="y2-cart" data-y2c="' + g.i + '" style="position:absolute;left:' + (x - 4) + 'px;top:' + (y0 - 4) + 'px;width:' + (w + 8) + 'px;height:' + (10 * u + 8) + 'px;background:none;border:2px dashed ' + (o.pick === g.i ? '#e0452b' : 'rgba(46,122,60,.6)') + ';border-radius:8px;cursor:pointer" aria-label="bring in ' + g.lb + '"></button>';
      x += w + gap; });
    h.innerHTML = out; };
  var padHtml = function (q, btns) { return (btns ? '<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">' + btns + '</div>' : '') +
    '<div class="runline" id="rl"></div><p class="hline" id="y2q" style="font-size:24px;font-weight:800" hidden>' + q + '</p><div id="y2p" hidden></div>'; };
  var btn = function (id, t, hid) { return '<button class="trade" id="' + id + '" style="font-size:20px;padding:10px 18px"' + (hid ? ' hidden' : '') + '>' + t + '</button>'; };
  var type = function (v) { String(v).split('').forEach(function (d) { $('#y2p [data-k="' + d + '"]').click(); }); $('#y2p [data-k="ck"]').click(); };
  var tone = function (k) { STAGE.tone([[440 + k * 30, .05, .08, 'triangle']]); };
  /* ADD. o = { a, b, tags, say, short, why } */
  Y2.add = function (o) { var a = o.a, b = o.b, n = a + b;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'yard-add', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var Y = [Math.floor(a / 10), a % 10], C = [Math.floor(b / 10), b % 10], padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + padHtml('How many stones now?', btn('y2pk', 'Make a stack of 10', true)));
      var draw = function (fr) { var many = Y[1] >= 10; Y2.show({ yard: Y, cart: C[0] || C[1] ? C : [0, 0], tags: o.tags && !quiet, glow: many, tapCart10: !many, tapCart1: !many, fresh: fr });
        $('#y2pk').hidden = !many;
        if (!quiet) $('#rl').innerHTML = many ? Y[1] + ' stones! Make a stack of 10.' : C[0] || C[1] ? 'Tap the cart. Stacks go with stacks.' : 'All in the yard.';
        $$('button[data-y2^="c-st"]').forEach(function (e) { e.onclick = function () { C[0]--; Y[0]++; tone(Y[0]); draw([Y[0] - 1, null]); up(); }; });
        $$('button[data-y2^="c-on"]').forEach(function (e) { e.onclick = function () { var k = Y[1]; Y[1] += C[1]; C[1] = 0; tone(Y[1]); draw([null, k]); up(); }; }); };
      $('#y2pk').onclick = function () { if (Y[1] < 10) return; Y[1] -= 10; Y[0]++; STAGE.tone([[660, .06, .1, 'triangle'], [880, .06, .12, 'triangle']]); draw([Y[0] - 1, null]); up(); };
      var up = function () { if (padOn || C[0] || C[1] || Y[1] >= 10) return; padOn = true; $('#y2p').hidden = false; $('#y2q').hidden = false; };
      PV.pad($('#y2p'), function (val, el) { finish(val === n, val, el, it.why); }, 3);
      draw(); up(); };
    it.auto = function (wrong) { var t = 0; while (t++ < 30) { var e = $('button[data-y2^="c-"]'); if (!e) break; e.click(); } if (!$('#y2pk').hidden) $('#y2pk').click(); type(wrong ? n + 1 : n); };
    return it; };
  /* TAKE AWAY. o = { a, b, tags, say, short, why }: load b stones on the cart; open a stack when there are not enough stones */
  Y2.sub = function (o) { var a = o.a, b = o.b, n = a - b;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'yard-sub', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var Y = [Math.floor(a / 10), a % 10], C = [0, 0], stop = false, padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + padHtml(o.q || 'How many stones are left?', btn('y2op', 'Open a stack') + btn('y2dn', 'Done')));
      var draw = function (fr) { Y2.show({ yard: Y, cart: C, tags: o.tags && !quiet, tapYard10: !stop, tapYard1: !stop, fresh: fr });
        if (!quiet) $('#rl').innerHTML = stop ? '' : C[0] || C[1] ? 'On the cart: ' + (C[0] * 10 + C[1]) + '.' : 'Load ' + b + ' on the cart.';
        $$('button[data-y2^="y-st"]').forEach(function (e) { e.onclick = function () { Y[0]--; C[0]++; tone(C[0]); draw(); }; });
        $$('button[data-y2^="y-on"]').forEach(function (e) { e.onclick = function () { Y[1]--; C[1]++; tone(C[1]); draw(); }; }); };
      $('#y2op').onclick = function () { if (stop) return; if (!Y[0]) { PV.info('No stacks left.'); return; } Y[0]--; Y[1] += 10; STAGE.tone([[520, .06, .1, 'triangle']]); draw([null, Y[1] - 10]); };
      $('#y2dn').onclick = function () { if (stop) return; var got = C[0] * 10 + C[1]; if (!got) { PV.info('Load some stones first.'); return; } stop = true; $('#y2op').hidden = true; $('#y2dn').hidden = true;
        if (got !== b) { it.res = 'The cart has ' + got + ', not ' + b + '.'; draw(); finish(false, got, $('#rl'), it.why); return; }
        draw(); padOn = true; $('#y2p').hidden = false; $('#y2q').hidden = false; };
      PV.pad($('#y2p'), function (val, el) { finish(val === n, val, el, it.why); }, 3);
      draw(); };
    it.auto = function (wrong) { var tb = Math.floor(b / 10), ob = b % 10, i;
      if (ob > a % 10) $('#y2op').click();
      for (i = 0; i < tb; i++) $('button[data-y2^="y-st"]').click();
      for (i = 0; i < ob; i++) $('button[data-y2^="y-on"]').click();
      $('#y2dn').click(); type(wrong ? n + 1 : n); };
    return it; };
  /* COUNT UP. o = { a, s, tags (say how many were added), say, short, why }: + 10 and + 1 until the yard has s, Done, then how many were added */
  Y2.up = function (o) { var a = o.a, s = o.s, n = s - a;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'yard-up', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var Y = [Math.floor(a / 10), a % 10], add = [0, 0], stop = false, padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + padHtml(o.q || 'How many did you add?', btn('y2t', '+ 10') + btn('y2o', '+ 1') + btn('y2bt', '− 10', true) + btn('y2b', '− 1', true) + btn('y2dn', 'Done')));
      var tot = function () { return Y[0] * 10 + Y[1]; };
      var draw = function (fr) { Y2.show({ yard: Y, cart: null, tags: true, fresh: fr }); $('#y2b').hidden = stop || !add[1]; $('#y2bt').hidden = stop || !add[0];
        if (!quiet) $('#rl').innerHTML = stop ? '' : add[0] || add[1] ? (o.tags ? 'Added: ' + (add[0] * 10 + add[1]) + '.' : 'Stop at ' + s + '.') : 'Fill the yard to ' + s + '.'; };
      $('#y2t').onclick = function () { if (stop) return; if (tot() + 10 > s + 20) { PV.info('That is too many.'); return; } Y[0]++; add[0]++; tone(Y[0]); draw([Y[0] - 1, null]); };
      $('#y2o').onclick = function () { if (stop) return; if (Y[1] === 9) { Y[1] = 0; Y[0]++; } else Y[1]++; add[1]++; tone(Y[1]); draw([null, Y[1] - 1]); };
      $('#y2b').onclick = function () { if (stop || !add[1]) return; add[1]--; if (Y[1] === 0) { Y[0]--; Y[1] = 9; } else Y[1]--; draw(); };
      $('#y2bt').onclick = function () { if (stop || !add[0]) return; add[0]--; Y[0]--; draw(); };
      $('#y2dn').onclick = function () { if (stop) return; stop = true; ['#y2t', '#y2o', '#y2bt', '#y2b', '#y2dn'].forEach(function (q) { $(q).hidden = true; });
        if (tot() !== s) { it.res = 'The yard has ' + tot() + ', not ' + s + '.'; draw(); finish(false, tot(), $('#rl'), it.why); return; }
        draw(); padOn = true; $('#y2p').hidden = false; $('#y2q').hidden = false; };
      PV.pad($('#y2p'), function (val, el) { finish(val === n, val, el, it.why); }, 3);
      draw(); };
    it.auto = function (wrong) { var i; for (i = 0; i < Math.floor(n / 10); i++) $('#y2t').click(); for (i = 0; i < n % 10; i++) $('#y2o').click(); $('#y2dn').click(); type(wrong ? n + 1 : n); };
    return it; };
  /* ADD THREE. o = { nums: [x, y, z], tags, say, short, why }: tap the two carts whose stones make 10 first; then the last cart; make a stack; type the sum */
  Y2.trio = function (o) { var N = o.nums, n = N[0] + N[1] + N[2];
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'yard-trio', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var Y = [0, 0], C = N.map(function (v) { return [Math.floor(v / 10), v % 10]; }), done = [], first = null, padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + padHtml('How many stones in all?', btn('y2pk', 'Make a stack of 10', true)));
      var draw = function (fr) { var many = Y[1] >= 10; Y2.showCarts({ yard: Y, carts: C.map(function (p, i) { return done.indexOf(i) < 0 ? p : null; }), tags: o.tags && !quiet, glow: many, tapCarts: !many, pick: first, fresh: fr });
        $('#y2pk').hidden = !many;
        if (!quiet) $('#rl').innerHTML = many ? Y[1] + ' stones! Make a stack of 10.' : done.length === 0 ? (first == null ? 'Which 2 carts make a ten? Tap one.' : 'Now the cart that makes 10.') : done.length < 3 ? 'Now the last cart.' : 'All in the yard.';
        $$('button[data-y2c]').forEach(function (e) { e.onclick = function () { var i = +e.dataset.y2c;
          if (done.length === 0) { if (first == null || first === i) { first = first === i ? null : i; draw(); return; }
            if ((N[first] + N[i]) % 10) { PV.info('Those stones do not make 10. Try another cart.'); return; }
            [first, i].forEach(function (j) { Y[0] += C[j][0]; Y[1] += C[j][1]; done.push(j); }); first = null; tone(5); draw([null, 0]); up(); return; }
          Y[0] += C[i][0]; Y[1] += C[i][1]; done.push(i); tone(8); draw(); up(); }; }); };
      $('#y2pk').onclick = function () { if (Y[1] < 10) return; Y[1] -= 10; Y[0]++; STAGE.tone([[660, .06, .1, 'triangle'], [880, .06, .12, 'triangle']]); draw([Y[0] - 1, null]); up(); };
      var up = function () { if (padOn || done.length < 3 || Y[1] >= 10) return; padOn = true; $('#y2p').hidden = false; $('#y2q').hidden = false; };
      PV.pad($('#y2p'), function (val, el) { finish(val === n, val, el, it.why); }, 3);
      draw(); };
    it.auto = function (wrong) { var p = [[0, 1], [0, 2], [1, 2]].filter(function (q) { return (N[q[0]] + N[q[1]]) % 10 === 0; })[0], last = 3 - p[0] - p[1];
      $('button[data-y2c="' + p[0] + '"]').click(); $('button[data-y2c="' + p[1] + '"]').click(); if (!$('#y2pk').hidden) $('#y2pk').click();
      $('button[data-y2c="' + last + '"]').click(); if (!$('#y2pk').hidden) $('#y2pk').click(); type(wrong ? n + 1 : n); };
    return it; };
  /* WITHIN 1,000: the yard and the cart each have 3 bins (blocks of 100, stacks of 10, stones). o = { rows: [[h, t, o], [h, t, o] | null], labels, tags, glow: [bin...], tap: { r0: true, r1: true } } */
  var KIND = [['block', 'blocks', 1, 1], ['stack', 'stacks', .26, 1], ['stone', 'stones', .26, .26]];
  Y2.mat = function (o) { if (window.PV && PV.inCheck && o.glow && o.glow.length) { var o2 = {}; for (var q0 in o) o2[q0] = o[q0]; o2.glow = []; o = o2; }   /* the check gives no hints: no lit bin */
    var h = host(), W = h.clientWidth || 600, H = h.clientHeight || 340, rows = o.rows.filter(function (r) { return r; }).length;
    var top = H * .25, bot = H * .95, rh = (bot - top) / rows, lw = Math.min(W * .16, 90), bx = W * .05 + lw, bw = (W * .92 - lw) / 3, out = '<div class="y2-back"></div>';
    for (var b = 0; b < 3; b++) out += '<span class="y2-lb" style="left:' + (bx + bw * b + bw / 2) + 'px;top:' + (H * .215) + 'px">' + ['100s', '10s', '1s'][b] + '</span>';
    o.rows.forEach(function (v, r) { if (!v) return; var y = top + r * rh;
      out += '<span class="y2-lb" style="left:' + (W * .05 + lw / 2) + 'px;top:' + (y + rh / 2 - 8) + 'px;transform:translateX(-50%)">' + (o.labels || ['the yard', 'the cart'])[r] + (o.tags ? '<br><b style="font-size:1.3em;color:#7a3e00">' + (v[0] * 100 + v[1] * 10 + v[2]) + '</b>' : '') + '</span>';
      for (var b = 0; b < 3; b++) { var n = v[b], K = KIND[b], x0 = bx + bw * b + 4, y0 = y + 4, BW = bw - 8, BH = rh - 8, p = Math.min(BH * .9, BW * .5, 44), w, hh, cols, rr;
        for (var t = 0; t < 30; t++) { w = p * K[2]; hh = p * K[3]; cols = Math.max(1, Math.floor((BW - 4) / (w + 3))); rr = Math.ceil(n / cols); if (rr * (hh + 3) <= BH - 4) break; p *= .9; }
        var glow = o.glow && o.glow.indexOf(b) >= 0 && r === 0, tap = o.tap && o.tap['r' + r];
        out += '<' + (tap ? 'button' : 'span') + ' class="y2-bin" data-y2m="' + r + '-' + b + '" style="position:absolute;left:' + x0 + 'px;top:' + y0 + 'px;width:' + BW + 'px;height:' + BH + 'px;border:2px ' + (tap ? 'dashed rgba(46,122,60,.7)' : 'solid rgba(168,134,90,.5)') + ';border-radius:8px;background:' + (glow ? 'rgba(242,182,44,.25)' : 'none') + ';padding:0;cursor:' + (tap ? 'pointer' : 'default') + '"' + (tap ? ' aria-label="' + K[1] + '"' : '') + '>';
        for (var i = 0; i < n; i++) { var c = i % cols, q = Math.floor(i / cols), uu = b === 0 ? p / 10 : w;
          out += '<span class="' + (b === 2 ? 'y2-on' : 'y2-st') + '" style="--u:' + uu + 'px;left:' + (2 + c * (w + 3)) + 'px;top:' + (BH - 6 - (q + 1) * (hh + 3) + 3) + 'px;width:' + w + 'px;height:' + hh + 'px' + (b === 0 ? ';background-image:linear-gradient(90deg,rgba(110,80,40,.6) 1px,transparent 1px),linear-gradient(rgba(110,80,40,.6) 1px,transparent 1px),url(' + TEX + ')' : '') + '"></span>'; }
        out += '</' + (tap ? 'button' : 'span') + '>'; } });
    h.innerHTML = out;
    /* the scene can still be resizing when a mat is drawn on a new screen (the opening screen on a phone): a mat with nothing to tap
       is drawn again once the size has settled, so its bins are never cut off (P2, 2026-12-21) */
    var seq = Y2._seq = (Y2._seq || 0) + 1;
    if (!o.tap) [350, 900].forEach(function (ms) { setTimeout(function () { var hh = $('#pvspots');
      if (Y2._seq === seq && hh === h && (hh.clientWidth !== W || hh.clientHeight !== H)) Y2.mat(o); }, ms); }); };
  var v3 = function (n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; }, val = function (v) { return v[0] * 100 + v[1] * 10 + v[2]; };
  /* ADD within 1,000. o = { a, b, tags, say, short, why }: tap a cart bin to bring it in; 10 in a bin: make the next piece; type the sum */
  Y2.add3 = function (o) { var a = o.a, b = o.b, n = a + b;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'yard-add3', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var Y = v3(a), C = v3(b), padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + padHtml('How many stones now?', btn('y2ps', 'Make a stack of 10', true) + btn('y2pb', 'Make a block of 100', true)));
      var draw = function () { var g = []; if (Y[2] >= 10) g.push(2); if (Y[1] >= 10) g.push(1);
        Y2.mat({ rows: [Y, C], tags: o.tags && !quiet, glow: g, tap: { r1: !g.length } }); $('#y2ps').hidden = Y[2] < 10; $('#y2pb').hidden = Y[1] < 10;
        if (!quiet) $('#rl').innerHTML = g.length ? (Y[2] >= 10 ? Y[2] + ' stones! Make a stack.' : Y[1] + ' stacks! Make a block.') : val(C) ? 'Tap a bin on the cart.' : 'All in the yard.';
        $$('button[data-y2m^="1-"]').forEach(function (e) { e.onclick = function () { var k = +e.dataset.y2m.split('-')[1]; if (!C[k]) return; Y[k] += C[k]; C[k] = 0; tone(k + 3); draw(); up(); }; }); };
      $('#y2ps').onclick = function () { if (Y[2] < 10) return; Y[2] -= 10; Y[1]++; tone(9); draw(); up(); };
      $('#y2pb').onclick = function () { if (Y[1] < 10) return; Y[1] -= 10; Y[0]++; tone(10); draw(); up(); };
      var up = function () { if (padOn || val(C) || Y[1] >= 10 || Y[2] >= 10) return; padOn = true; $('#y2p').hidden = false; $('#y2q').hidden = false; };
      PV.pad($('#y2p'), function (val2, el) { finish(val2 === n, val2, el, it.why); }, 3);
      draw(); };
    it.auto = function (wrong) { [2, 1, 0].forEach(function (k) { var e = $('button[data-y2m="1-' + k + '"]'); if (e) e.click(); }); if (!$('#y2ps').hidden) $('#y2ps').click(); if (!$('#y2pb').hidden) $('#y2pb').click();
      [2, 1, 0].forEach(function (k) { var e = $('button[data-y2m="1-' + k + '"]'); if (e) e.click(); }); if (!$('#y2ps').hidden) $('#y2ps').click(); if (!$('#y2pb').hidden) $('#y2pb').click(); type(wrong ? n + 1 : n); };
    return it; };
  /* TAKE AWAY within 1,000. o = { a, b, tags, say, short, why }: tap a yard bin to load one piece; open a block or a stack when needed; Done; type what is left */
  Y2.sub3 = function (o) { var a = o.a, b = o.b, n = a - b;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'yard-sub3', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var Y = v3(a), C = [0, 0, 0], stop = false, padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + padHtml(o.q || 'How many stones are left?', btn('y2ob', 'Open a block') + btn('y2os', 'Open a stack') + btn('y2dn', 'Done')));
      var draw = function () { Y2.mat({ rows: [Y, C], tags: o.tags && !quiet, tap: { r0: !stop } });
        if (!quiet) $('#rl').innerHTML = stop ? '' : val(C) ? 'On the cart: ' + val(C) + '.' : 'Load ' + b + ' on the cart.';
        $$('button[data-y2m^="0-"]').forEach(function (e) { e.onclick = function () { var k = +e.dataset.y2m.split('-')[1]; if (!Y[k]) { PV.info(k === 2 ? 'No stones. Open a stack.' : k === 1 ? 'No stacks. Open a block.' : 'No blocks left.'); return; } Y[k]--; C[k]++; tone(k + 3); draw(); }; }); };
      $('#y2ob').onclick = function () { if (stop) return; if (!Y[0]) { PV.info('No blocks left.'); return; } Y[0]--; Y[1] += 10; tone(9); draw(); };
      $('#y2os').onclick = function () { if (stop) return; if (!Y[1]) { PV.info('No stacks. Open a block.'); return; } Y[1]--; Y[2] += 10; tone(8); draw(); };
      $('#y2dn').onclick = function () { if (stop) return; if (!val(C)) { PV.info('Load some stones first.'); return; } stop = true; ['#y2ob', '#y2os', '#y2dn'].forEach(function (q) { $(q).hidden = true; });
        if (val(C) !== b) { it.res = 'The cart has ' + val(C) + ', not ' + b + '.'; draw(); finish(false, val(C), $('#rl'), it.why); return; }
        draw(); padOn = true; $('#y2p').hidden = false; $('#y2q').hidden = false; };
      PV.pad($('#y2p'), function (val2, el) { finish(val2 === n, val2, el, it.why); }, 3);
      draw(); };
    it.auto = function (wrong) { var B = v3(b), A = v3(a), i;
      if (B[2] > A[2]) { if (!A[1]) $('#y2ob').click(); $('#y2os').click(); A = [A[0] - (A[1] ? 0 : 1), (A[1] ? A[1] : 10) - 1, A[2] + 10]; }
      if (B[1] > A[1]) $('#y2ob').click();
      for (i = 0; i < B[2]; i++) $('button[data-y2m="0-2"]').click(); for (i = 0; i < B[1]; i++) $('button[data-y2m="0-1"]').click(); for (i = 0; i < B[0]; i++) $('button[data-y2m="0-0"]').click();
      $('#y2dn').click(); type(wrong ? n + 1 : n); };
    return it; };
  /* A STORY. o = { kind (0 more came, 1 went away, 2 how many more does one have, 3 how many more he needs), a, b, big (within 1,000), say, short, why }.
     He picks: Add (bring stones in) or Take away (load the cart); then he does it in the yard. Kinds 2 and 3 take either: count up from b to a, or take away. */
  Y2.story = function (o) { var k = o.kind, a = o.a, b = o.b, n = k ? a - b : a + b, plus = k !== 1, minus = k !== 0, v3 = function (v) { return [Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10]; }, Q = k > 1 ? 'How many more?' : null;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'yard-story', n: n, say: o.say, short: o.short, why: o.why };
    var make = function (add) { var q = { tags: false, say: o.say, short: o.short, why: o.why };
      if (add && k === 0) { q.a = a; q.b = b; return o.big ? Y2.add3(q) : Y2.add(q); }
      if (add && o.big) return Y2.build({ start: v3(b), n: a, ask: Q, ans: n, say: o.say, short: o.short, why: o.why });
      if (add) { q.a = b; q.s = a; q.q = Q; return Y2.up(q); }
      q.a = a; q.b = b; q.q = Q; return o.big ? Y2.sub3(q) : Y2.sub(q); };
    it.draw = function (sc, head, finish, quiet) {
      PV.show(sc, head + STAGE.say(it.say) + '<p class="hline">Add or take away?</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">' +
        '<button class="trade" id="y2plus" style="font-size:22px;padding:12px 20px">+ Add</button><button class="trade" id="y2minus" style="font-size:22px;padding:12px 20px">− Take away</button></div>');
      if (k === 2) Y2.mat({ rows: [v3(a), v3(b)], labels: o.names, tags: true }); else { var v = k === 3 ? b : a; if (o.big) Y2.mat({ rows: [v3(v), null], tags: true }); else Y2.show({ yard: [Math.floor(v / 10), v % 10], cart: null, tags: true }); }
      var go = function (add) { if (add ? !plus : !minus) { it.res = k === 0 ? 'More came: add.' : 'Some went away: take away.'; finish(false, add ? '+' : '−', $(add ? '#y2plus' : '#y2minus'), it.why); return; }
        var inner = make(add); it.innerAuto = inner.auto; STAGE.tone([[660, .05, .08, 'triangle']]); inner.draw(sc, head, finish, quiet); };
      $('#y2plus').onclick = function () { go(true); }; $('#y2minus').onclick = function () { go(false); }; };
    it.auto = function (wrong) { if (wrong) { $(plus && !minus ? '#y2minus' : '#y2plus').click(); if (it.innerAuto) it.innerAuto(true); return; }
      $(k === 0 ? '#y2plus' : '#y2minus').click(); it.innerAuto(false); };
    return it; };
  /* BUILD a number in the 3 bins. o = { start: [h, t, o], n (the number he must build), ask (a pad question after Done, its answer o.ans), say, short, why }.
     + 100, + 10, + 1, − 100, − 10, − 1; 10 in a bin trade up by themselves (10 stacks make a block), and taking from an empty bin opens the next one. */
  Y2.build = function (o) { var n = o.n, A = o.ans != null ? o.ans : n;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'yard-build', n: A, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var Y = (o.start || [0, 0, 0]).slice(), stop = false, padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + padHtml(o.ask || '', '<div style="display:grid;grid-template-columns:repeat(3,auto);gap:8px">' + btn('y2a0', '+ 100') + btn('y2a1', '+ 10') + btn('y2a2', '+ 1') +
        btn('y2s0', '− 100') + btn('y2s1', '− 10') + btn('y2s2', '− 1') + '</div>' + btn('y2dn', 'Done')));
      var together = !quiet && sc && sc.sec === 'together', T = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10], PN = ['+ 100', '+ 10', '+ 1'], MN = ['− 100', '− 10', '− 1'];
      /* Together: the line says his next step from what is in the yard now (a fixed hint did not follow him) */
      var NW = ['', 'one time', 'two times', 'three times', 'four times', 'five times', 'six times', 'seven times', 'eight times', 'nine times'];
      var guide = function () { for (var k = 0; k < 3; k++) { var d = T[k] - Y[k]; if (d > 0) return 'Tap <b>' + PN[k] + '</b> ' + (NW[d] || d + ' times') + '.'; if (d < 0) return 'Too many. Tap <b>' + MN[k] + '</b> ' + (NW[-d] || -d + ' times') + '.'; } return 'Now tap <b>Done</b>.'; };
      var draw = function () { Y2.mat({ rows: [Y, null], labels: [o.label || 'the yard'], tags: false }); if (!quiet && !stop) $('#rl').innerHTML = (msg ? msg + ' ' : '') + (together ? guide() : ''); msg = ''; }, msg = '';
      var add = function (k, d) { if (stop) return; if (d > 0) { Y[k]++; if (Y[k] >= 10 && k > 0) { Y[k] -= 10; Y[k - 1]++; msg = k === 2 ? '10 stones make a stack!' : '10 stacks make a block!'; }
          if (Y[0] > 9) { Y[0] = 9; msg = 'The yard is full.'; } }
        else { if (Y[k]) Y[k]--; else { var j = k - 1; while (j >= 0 && !Y[j]) j--; if (j < 0) { PV.info('The yard is empty there.'); return; } for (var q = j; q < k; q++) { Y[q]--; Y[q + 1] += 10; } Y[k]--; msg = k === 2 ? 'I opened a stack.' : 'I opened a block.'; } }
        tone(3 + k); draw(); };
      [0, 1, 2].forEach(function (k) { $('#y2a' + k).onclick = function () { add(k, 1); }; $('#y2s' + k).onclick = function () { add(k, -1); }; });
      $('#y2dn').onclick = function () { if (stop) return; stop = true; ['#y2dn'].concat([0, 1, 2].map(function (k) { return '#y2a' + k; }), [0, 1, 2].map(function (k) { return '#y2s' + k; })).forEach(function (q) { $(q).hidden = true; });
        var v = Y[0] * 100 + Y[1] * 10 + Y[2];
        if (v !== n && together) { stop = false; ['#y2dn'].concat([0, 1, 2].map(function (k) { return '#y2a' + k; }), [0, 1, 2].map(function (k) { return '#y2s' + k; })).forEach(function (q) { $(q).hidden = false; }); msg = 'The yard has ' + v + '. Fix it.'; tone(1); draw(); return; }   /* Together: he fixes his own yard */
        if (v !== n) { it.res = 'The yard has ' + v + ', not ' + n + '.'; draw(); finish(false, v, $('#rl'), it.why); return; }
        if (!o.ask) { draw(); finish(true, v, $('#rl'), it.why); return; } draw(); padOn = true; $('#y2p').hidden = false; $('#y2q').hidden = false; };
      if (o.ask) PV.pad($('#y2p'), function (val2, el) { finish(val2 === A, val2, el, it.why); }, 3);
      draw(); };
    it.auto = function (wrong) { var S = o.start || [0, 0, 0], d = n - (S[0] * 100 + S[1] * 10 + S[2]), i, k;
      for (k = 0; k < 3; k++) { var u = [100, 10, 1][k], c = Math.trunc(d / u); d -= c * u; for (i = 0; i < Math.abs(c); i++) $((c > 0 ? '#y2a' : '#y2s') + k).click(); }
      if (wrong && !o.ask) $('#y2a2').click(); $('#y2dn').click(); if (o.ask) type(wrong ? A + 1 : A); };
    return it; };
  /* COMPARE two numbers in the bins. o = { a, b, say, short, why }: tap the bin that decides (the first place where they differ), then < = > */
  Y2.cmp = function (o) { var a = o.a, b = o.b, A = v3(a), B = v3(b), w = a < b ? 0 : a === b ? 1 : 2, place = [0, 1, 2].filter(function (k) { return A[k] !== B[k]; })[0];
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'yard-cmp', n: ['<', '=', '>'][w], say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var got = place == null;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div style="display:flex;gap:12px;justify-content:center" id="y2sg"' + (got ? '' : ' hidden') + '>' +
        ['&lt;', '=', '&gt;'].map(function (t, i) { return '<button class="trade" data-y2sg="' + i + '" style="font-size:30px;padding:8px 26px">' + t + '</button>'; }).join('') + '</div>');
      var draw = function () { Y2.mat({ rows: [A, B], labels: [String(a), String(b)], tap: { r0: !got, r1: !got }, glow: got && place != null ? [place] : [] });
        if (!quiet) $('#rl').innerHTML = got ? a + ' ? ' + b + '. Tap the sign.' : 'Tap the first bin that is different.';
        $$('button[data-y2m]').forEach(function (e) { e.onclick = function () { var k = +e.dataset.y2m.split('-')[1];
          if (k !== place) { if (quiet) { finish(false, 'bin', e, it.why); return; }   /* the check gives no hint: a wrong bin is a wrong answer (it never turns into a helped right one) */
            PV.info(A[k] === B[k] ? 'Those are the same. Look at another bin.' : 'Look at the hundreds first.'); return; } got = true; $('#y2sg').hidden = false; tone(6); draw(); }; }); };
      $$('button[data-y2sg]').forEach(function (e) { e.onclick = function () { if (!got) return;   /* the sign counts only after he found the bin that decides (Enter or a hidden button cannot skip it) */
        finish(+e.dataset.y2sg === w, ['<', '=', '>'][+e.dataset.y2sg], e, it.why); }; });
      draw(); };
    it.auto = function (wrong) { if (place != null) $('button[data-y2m="0-' + place + '"]').click(); $('button[data-y2sg="' + (wrong ? (w + 1) % 3 : w) + '"]').click(); };
    return it; };
  /* Watch me in the yard */
  Y2.demo = function (sc, title, steps, end) { if (window.PV) PV.inCheck = false;
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; if (s.rows) Y2.mat(s); else if (s.carts) Y2.showCarts(s); else Y2.show(s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1600); };
    setTimeout(step, 400); };
})();
