/* v2/app/g2-math/yard2.js: the world of the Grade 2 add-and-subtract unit (add1-4, sub1-2, word1-2; seat L-23, 2026-12-21).
   Reb Avraham's stone yard (the world of the game The Builders' Yard). Stones come in stacks of 10 and as single stones:
   a stack is a ten, a stone is a one. Adding: the cart brings stones to the yard; stacks go with stacks, stones with stones; 10 loose
   stones make a new stack. Taking away: he loads stones onto the cart; when there are not enough loose stones he opens a stack.
   Art: scene game-e5-quarry, stones game-tex-dressed-stone (both from the library). Order L23-YARD for a stack and a cart piece.
   Y2.show(o)   draws the yard: o.yard [stacks, stones], o.cart [stacks, stones] (or null), o.tags (numbers under the piles), o.glow (stones to pack).
   Y2.add(o)    the act: tap the cart's stacks and stones to bring them over, Make a stack when 10 or more stones, then type the sum.
   Y2.sub(o)    the act: tap stacks and stones to load them on the cart, Open a stack when needed, Done, then type what is left.
   Y2.trio(o)   the act: three carts; tap the two whose stones make 10 first, then the last; make a stack; type the sum.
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
    '.y2-lb{position:absolute;transform:translateX(-50%);font:900 clamp(10px,1.3vw,16px)/1 system-ui,sans-serif;color:#5a3a14;white-space:nowrap;pointer-events:none}' +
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
  Y2.show = function (o) { var h = host(), W = h.clientWidth || 600, H = h.clientHeight || 340, y = o.yard, c = o.cart;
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
      PV.show(sc, head + STAGE.say(it.say) + padHtml('How many stones are left?', btn('y2op', 'Open a stack') + btn('y2dn', 'Done')));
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
      PV.show(sc, head + STAGE.say(it.say) + padHtml('How many did you add?', btn('y2t', '+ 10') + btn('y2o', '+ 1') + btn('y2b', '− 1', true) + btn('y2dn', 'Done')));
      var tot = function () { return Y[0] * 10 + Y[1]; };
      var draw = function (fr) { Y2.show({ yard: Y, cart: null, tags: true, fresh: fr }); $('#y2b').hidden = stop || !(add[0] || add[1]);
        if (!quiet) $('#rl').innerHTML = stop ? '' : add[0] || add[1] ? (o.tags ? 'Added: ' + (add[0] * 10 + add[1]) + '.' : 'Stop at ' + s + '.') : 'Fill the yard to ' + s + '.'; };
      $('#y2t').onclick = function () { if (stop) return; if (tot() + 10 > s + 20) { PV.info('That is too many.'); return; } Y[0]++; add[0]++; tone(Y[0]); draw([Y[0] - 1, null]); };
      $('#y2o').onclick = function () { if (stop) return; if (Y[1] === 9) { Y[1] = 0; Y[0]++; } else Y[1]++; add[1]++; tone(Y[1]); draw([null, Y[1] - 1]); };
      $('#y2b').onclick = function () { if (stop) return; if (add[1]) { add[1]--; if (Y[1] === 0) { Y[0]--; Y[1] = 9; } else Y[1]--; } else if (add[0]) { add[0]--; Y[0]--; } draw(); };
      $('#y2dn').onclick = function () { if (stop) return; stop = true; ['#y2t', '#y2o', '#y2b', '#y2dn'].forEach(function (q) { $(q).hidden = true; });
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
  /* Watch me in the yard */
  Y2.demo = function (sc, title, steps, end) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; if (s.carts) Y2.showCarts(s); else Y2.show(s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1600); };
    setTimeout(step, 400); };
})();
