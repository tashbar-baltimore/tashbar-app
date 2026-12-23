/* v2/app/g2-math/mkt2.js: the world of the Grade 2 measurement unit (money1-2, len1-2, time1, cap1, data1, geo1; seat L-23, 2026-12-21).
   Market Street (the world of the game Market Street): Eli's fruit stall on the street at sunset. Everything he measures, counts or pays
   is on the stall's counter in the scene.
   Art: scene mkt-street-evening, coins g2m-coin-* (through PV.coin), all from the library. Nothing ordered for the coin lessons.
   M2.count(o)  the act: coins lie on the counter; he moves them to the till, the coin worth the most first (a smaller coin while a bigger one is left
                is refused with a reason), then types how much. o = { coins, tags (the running count, for Watch me / Together), say, short, why }
   M2.pay(o)    the act: tap coins from the bank onto the counter, tap one on the counter to take it back, Done.
                o = { n (the amount), fewest, price (change: count up from the price to 100; then he types the change), tags, say, short, why }
   M2.rule(o), M2.measure(o), M2.cut(o), M2.longer(o): the ruler drawn big on the counter, sized to the item (numbers are big buttons):
                slide it to the start and tap the end, count from a start, cut a ribbon, stretch blue to red.
   M2.coins(o)  draws coins on the counter: o = { left: coins, till: coins, run (a line under the till), label }
   M2.demo(sc, title, steps) a Watch me: steps { left, till, run, line } (coins on the counter) or { html, line } (a ruler or a clock in the card). */
(function () {
  var $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var M2 = window.M2 = {}, CV = PV.CV, ORD = ['q', 'd', 'n', 'p'], SZ = { q: 1, n: .86, p: .78, d: .72 };
  M2.SCENE = { pic: '/pics/mkt-street-evening.webp', alt: 'Market Street at sunset: shop windows glow and lamps are lit', work: true };
  M2.END = { pic: '/pics/mkt-street-evening.webp', alt: 'Market Street at sunset with a wagon of challos and flowers' };
  var css = function () { if ($('#m2css')) return; var s = document.createElement('style'); s.id = 'm2css'; s.textContent =
    '.m2-back{position:absolute;left:3%;right:3%;top:24%;bottom:3%;background:linear-gradient(#c79a5e,#a8784a);border:3px solid #6e4a26;border-radius:14px;box-shadow:0 4px 10px rgba(0,0,0,.3)}' +
    '.m2-till{position:absolute;top:28%;bottom:6%;border:3px dashed #fff3d6;border-radius:12px;background:rgba(255,243,214,.18)}' +
    '.m2-lb{position:absolute;transform:translateX(-50%);font:900 clamp(13px,1.4vw,17px)/1 system-ui,sans-serif;color:#fff8e8;text-shadow:0 1px 2px #000;white-space:nowrap;pointer-events:none}' +
    '.m2-run{position:absolute;transform:translateX(-50%);font:900 clamp(13px,2vw,24px)/1.1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:8px;padding:2px 8px;white-space:nowrap;pointer-events:none}' +
    '#pvspots .coin{position:absolute;padding:0}#pvspots .coin span{font-size:clamp(12px,1.3vw,15px);line-height:1.4;bottom:-.9em;padding:0 4px}#pvspots .coin.new{animation:m2in .3s ease-out}' +
    '@media (max-width:600px){#rl2,.m2r{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:calc(100vw - 44px)}#rl2>svg.ruler,.m2r>svg.ruler{min-width:600px}}' +
    '.m2-rib{position:absolute;border-radius:5px;box-shadow:inset 0 3px 0 rgba(255,255,255,.3),0 2px 3px rgba(0,0,0,.25)}.m2-start{position:absolute;border-left:3px dashed #3a2510}' +
    '.m2-bin{position:absolute;border:3px solid #6e4a26;border-radius:14px;background:linear-gradient(#f4dcae,#d9b47a);cursor:pointer;display:flex;flex-direction:column;align-items:center;padding:4px;font:inherit;color:#3a2510;box-shadow:0 3px 6px rgba(0,0,0,.25)}' +
    '.m2-bin b{font-size:clamp(14px,2vw,24px)}.m2-bin i{font-style:normal;font-weight:800;font-size:clamp(13px,1.5vw,18px);color:#7a3e00}.m2-bin span{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;margin-top:4px}.m2-bin img{height:clamp(26px,5vw,64px)}' +
    '.m2-bin.on,.m2-bin:hover{box-shadow:0 0 0 4px #f2b705}.m2-thing{position:absolute;object-fit:contain;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}' +
    '.m2-board{position:absolute;left:2%;right:2%;top:3%;bottom:3%;background:rgba(255,250,238,.95);border:3px solid #b98a4e;border-radius:14px;box-shadow:0 4px 10px rgba(0,0,0,.25)}#m2ck .m2-board{left:0;right:0;top:0;bottom:0}' +
    '.m2-grid{position:absolute;height:0;border-top:1.5px dashed rgba(90,60,30,.3)}.m2-gn{position:absolute;border:0;background:transparent;padding:0 4px 0 0;text-align:right;font-weight:900;color:#3a2510;display:flex;align-items:center;justify-content:flex-end;border-radius:6px}' +
    '.m2-gn.tap{cursor:pointer;background:rgba(44,106,173,.08)}.m2-gn.tap:hover{background:rgba(242,183,5,.45)}.m2-gglow{position:absolute;background:rgba(242,183,5,.22);border-radius:10px}.m2-gpic{position:absolute;object-fit:contain}' +
    '.m2-gbar{position:absolute;border-radius:6px 6px 0 0;box-shadow:inset 0 3px 0 rgba(255,255,255,.3),0 2px 3px rgba(0,0,0,.2);transform-origin:bottom}.m2-gbar.new{animation:u3in .3s ease-out}@keyframes u3in{from{transform:scaleY(.2)}to{transform:none}}' +
    '.m2-ggrow{position:absolute;border:3px dashed;border-bottom:0;background:rgba(255,255,255,.55);border-radius:6px 6px 0 0}.m2-gacross{position:absolute;height:0;border-top:3px dashed #2c6aad}' +
    '.m2-gcell{position:absolute;border:0;background:transparent;cursor:pointer;padding:0}.m2-gcell:hover{background:rgba(242,183,5,.35)}.m2-gfr{position:absolute;object-fit:contain}.m2-gname{position:absolute;text-align:center;font-weight:800;color:#3a2510}' +
    '.m2-sign{position:absolute;overflow:visible;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}.m2-sign.tap{cursor:pointer}.m2-sign.tap:hover,.m2-sign.on{filter:drop-shadow(0 0 6px #f2b705) drop-shadow(0 4px 6px rgba(0,0,0,.35))}.m2-sd,.m2-cr{cursor:pointer}' +
    '.m2-wall{position:absolute;inset:0;background:radial-gradient(circle,rgba(255,248,230,.5),rgba(0,0,0,0) 70%)}.m2-clk{position:absolute;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35))}.m2-clk svg{width:100%;height:100%;display:block}' +
    '.m2-cn{position:absolute;border-radius:50%;border:0;background:transparent;padding:0}.m2-cn.tap{cursor:pointer}.m2-cn.tap:hover{background:rgba(242,183,5,.3)}.m2-cn.on{background:rgba(242,183,5,.45)}' +
    '.m2-dot{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:8px;vertical-align:-1px}#m2lh.on,#m2sh.on{outline:4px solid #f2b705;outline-offset:2px}' +
    '.m2-ruler{position:absolute;background:url(/pics/mkt-ruler.webp) 0 0/100% 100%;border-radius:6px;box-shadow:0 2px 5px rgba(0,0,0,.3);transition:left .2s}.m2-ruler.ok{box-shadow:0 0 0 3px #2e7a3c}' +
    '.m2-tk{position:absolute;top:0;border-left:2px solid #4a2e10}.m2-unit{position:absolute;right:6px;bottom:3px;font-weight:800;color:#4a2e10}' +
    '.m2-num{position:absolute;top:0;display:flex;align-items:flex-end;justify-content:center;padding:0 0 6%;border:0;background:none;font-weight:900;color:#3a2510;font-family:system-ui,sans-serif}' +
    'button.m2-num{cursor:pointer}button.m2-num:hover,.m2-num.glow{background:rgba(242,182,44,.35);border-radius:6px}' +
    '@keyframes m2in{from{transform:translateY(-14px);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(s); };
  var host = function () { if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: ['/pics/kabc-pic-apple.webp'] }, { n: 0, gone: {}, tap: '' }); css(); if ($('#pvsc')) $('#pvsc').classList.add('asking'); return $('#pvspots'); };
  css();
  /* a ruler (PV.ruler) that a phone can read: at most 600px squeezed, it scrolls sideways */
  M2.ruler = function (s, n, o) { return '<div class="m2r">' + PV.ruler(s, n, o || {}) + '</div>'; };
  var sort = function (cs) { return cs.slice().sort(function (a, b) { return ORD.indexOf(a) - ORD.indexOf(b); }); };
  M2.sort = sort;
  M2.run = function (cs, from) { var t = from || 0; return (from != null ? [from] : []).concat((from != null ? cs : sort(cs)).map(function (c) { t += CV[c]; return t; })).join(' → '); };
  /* lay coins out in a zone: rows of k; returns html */
  var lay = function (cs, x, w, top, H, u, attr, fresh) { var k = Math.max(1, Math.floor(w / (u * 1.12))), rows = Math.ceil(cs.length / k), gy = Math.min(u * 1.3, (H * .9 - top) / Math.max(rows, 1));
    return cs.map(function (c, i) { var s = u * SZ[c], cx = x + (i % k + .5) * (w / Math.min(k, cs.length || 1)), cy = top + Math.floor(i / k) * gy + u * .55;
      return PV.coin(c, (attr ? attr(i) : 'tabindex="-1"') + ' style="width:' + s + 'px;height:' + s + 'px;left:' + (cx - s / 2) + 'px;top:' + (cy - s / 2) + 'px"').replace('class="coin', 'class="coin' + (fresh === i ? ' new' : '')); }).join(''); };
  /* o = { left, till, run, label, tapLeft, tapTill, fresh } */
  M2.coins = function (o) { var h = host(), W = h.clientWidth || 600, H = h.clientHeight || 340, L = o.left || [], T = o.till || [];
    var n = Math.max(L.length, T.length, 4), u = Math.max(28, Math.min(H * .28, W * .5 / Math.min(n, 4) / 1.06, 72)), top = H * .34;
    var xl = W * .05, wl = W * .5, xt = W * .58, wt = W * .37;
    var out = '<div class="m2-back"></div><div class="m2-till" style="left:' + xt + 'px;width:' + wt + 'px"></div>' +
      (o.label === '' ? '' : '<span class="m2-lb" style="left:' + (xl + wl / 2) + 'px;top:' + (H * .27) + 'px">' + (o.label || 'the counter') + '</span>') + '<span class="m2-lb" style="left:' + (xt + wt / 2) + 'px;top:' + (H * .27) + 'px">' + (o.tillLabel || 'the money box') + '</span>';
    /* coins never run under the count-up line (L23-VER 2026-12-22: 7 change coins in money2 hid the last 25c behind it) */
    var fit = function (cs, w, uu) { var room = (o.run ? H * .76 : H * .92) - top; while (uu > 22 && Math.ceil(cs.length / Math.max(1, Math.floor(w / (uu * 1.12)))) * uu * 1.3 > room) uu *= .92; return uu; };
    out += lay(L, xl, wl, top, H, fit(L, wl, u), o.tapLeft ? function (i) { return 'data-m2l="' + i + '"'; } : null);
    out += lay(T, xt, wt, top, H, fit(T, wt, u * .9), o.tapTill ? function (i) { return 'data-m2t="' + i + '"'; } : null, o.fresh);
    if (o.run) out += String(o.run).length > 14 ? '<span class="m2-run" style="left:4%;right:4%;transform:none;white-space:normal;text-align:center;top:' + (H * .8) + 'px">' + o.run + '</span>'
      : '<span class="m2-run" style="left:' + (xt + wt / 2) + 'px;top:' + (H * .84) + 'px">' + o.run + '</span>';
    h.innerHTML = out; };
  var padHtml = function (q) { return '<div class="runline" id="rl"></div><p class="hline" id="m2q" style="font-size:24px;font-weight:800" hidden>' + q + '</p><div id="m2p" hidden></div>'; };
  var type = function (v) { String(v).split('').forEach(function (d) { $('#m2p [data-k="' + d + '"]').click(); }); $('#m2p [data-k="ck"]').click(); };
  var tone = function (k) { STAGE.tone([[520 + k * 40, .05, .08, 'triangle']]); };
  /* COUNT the coins: worth the most first into the till, then type how much */
  M2.count = function (o) { var cs = o.coins.slice(), n = PV.csum(cs);
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-count', n: n, say: o.say || 'How much money? Start with the coin worth the most.', short: o.short, why: o.why || 'Most first: ' + M2.run(cs) + '. <b>' + n + '¢</b>.' };
    it.draw = function (sc, head, finish, quiet) { var L = cs.slice(), T = [], fresh = null;
      PV.show(sc, head + STAGE.say(it.say) + padHtml('How much money?'));
      var draw = function () { M2.coins({ left: L, till: T, tapLeft: true, run: o.tags && T.length ? M2.run(T) + '¢' : '', fresh: fresh });
        $$('[data-m2l]').forEach(function (b) { b.onclick = function () { var c = L[+b.dataset.m2l], big = sort(L)[0];
          if (CV[c] < CV[big]) { PV.info('Take the ' + PV.CN[big] + ' first. It is worth more.'); return; }
          L.splice(+b.dataset.m2l, 1); T.push(c); fresh = T.length - 1; tone(T.length); draw();
          if (!L.length) { $('#m2q').hidden = false; $('#m2p').hidden = false; PV.pad($('#m2p'), function (v, el) { finish(v === n, v, el, it.why); }, 3); } }; }); };
      draw(); };
    it.auto = function (wrong) { sort(cs).forEach(function (c) { var i = -1; $$('[data-m2l]').some(function (b) { var ok = b.classList.contains('c-' + c); if (ok) i = b; return ok; }); if (i !== -1) i.click(); }); type(wrong ? n + 1 : n); };
    return it; };
  /* PAY: make an amount (or the change from $1, counting up from the price) */
  M2.pay = function (o) { var n = o.n, pr = o.price, ch = pr != null;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-pay', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var T = [], fresh = null, done = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="bank" style="display:flex;gap:14px;justify-content:center;align-items:center;flex-wrap:wrap;margin:6px 0 16px">' + ORD.map(function (c) { return PV.coin(c, 'data-m2b="' + c + '"'); }).join('') +
        '<button class="trade" id="m2dn" style="font-size:20px;padding:10px 18px">Done</button></div>' + padHtml('How much change?'));
      var draw = function () { var t = PV.csum(T);
        M2.coins({ left: [], till: T, tapTill: !done, label: ch ? 'the price: ' + pr + '¢' : (o.tags ? 'make ' + n + '¢' : ''), tillLabel: ch ? 'the change' : 'the counter',
          run: ch ? (o.tags || T.length ? M2.run(T, pr) + '¢' : '') : (o.tags && T.length ? t + '¢' : ''), fresh: fresh });
        $$('[data-m2t]').forEach(function (b) { b.onclick = function () { T.splice(+b.dataset.m2t, 1); fresh = null; draw(); }; }); };
      $$('[data-m2b]').forEach(function (b) { b.onclick = function () { if (done || T.length >= 12) return; T.push(b.dataset.m2b); if (!ch) T = sort(T); fresh = T.lastIndexOf(b.dataset.m2b); tone(T.length); draw(); }; });
      $('#m2dn').onclick = function () { if (done) return; var t = PV.csum(T);
        if (ch && pr + t !== 100) { if (!quiet && pr + t > 100) { PV.info('That goes past 100¢. Take a coin back.'); return; } if (!quiet) { PV.info('Count up to 100¢. You are at ' + (pr + t) + '¢.'); return; } }
        if (!ch && o.fewest && t === n && T.length > PV.fewest(n).length && !quiet) { PV.info('Right amount! Can you use fewer coins?'); return; }
        if (!ch) { it.res = 'Your coins make ' + t + '¢.'; finish(t === n && (!o.fewest || T.length === PV.fewest(n).length), T.join(''), $('#m2dn'), it.why); return; }
        done = true; draw(); $('#m2dn').hidden = true; $('#m2q').hidden = false; $('#m2p').hidden = false; PV.pad($('#m2p'), function (v, el) { finish(v === n, v, el, it.why); }, 3); };
      draw(); };
    it.auto = function (wrong) { var cs = ch ? M2.up(pr) : PV.fewest(n); if (wrong && !ch) cs = cs.concat(['p']);
      cs.forEach(function (c) { $('[data-m2b="' + c + '"]').click(); }); $('#m2dn').click(); if (ch) type(wrong ? n + 1 : n); };
    return it; };
  /* THE RULER ON THE COUNTER (review 2026-12-21: the card's ruler was too small to read or tap). Drawn on the scene, sized to the item.
     o = { N (ruler length in units), cm, ro (where the ruler's 0 is, in units from the left), ribbons: [{ at, len, color }], tap (numbers are buttons), glow (a number), ok } */
  M2.rule = function (o) { var ck = window.innerWidth < 600 && $('#m2ck'), h = ck || host(), W = ck ? (o.tap ? Math.max(ck.clientWidth || 340, (o.N + 2.2) * 34 / .9) : (ck.clientWidth || 340)) :   /* no number to tap: the whole ruler fits, both ends in view */ (h.clientWidth || 600), H = ck ? 200 : (h.clientHeight || 340), N = o.N, x0 = W * .05, u = (W * .9) / (N + 2.2), ro = o.ro || 0;
    var rx = x0 + ro * u, ry = H * .6, rh = Math.max(34, H * .26), out = '<div class="m2-back"></div>', fs = Math.max(12, Math.min(24, u * .5));
    (o.ribbons || []).forEach(function (r, i) { var y = H * .3 + i * H * .14; out += '<span class="m2-rib" style="left:' + (x0 + r.at * u) + 'px;top:' + y + 'px;width:' + (r.len * u) + 'px;height:' + (H * .1) + 'px;background:' + (r.color || '#c0392b') + '"></span>'; });
    if ((o.ribbons || [])[0]) out += '<span class="m2-start" style="left:' + (x0 + o.ribbons[0].at * u) + 'px;top:' + (H * .27) + 'px;height:' + (ry + rh - H * .27) + 'px"></span>';
    out += '<span class="m2-ruler' + (o.ok ? ' ok' : '') + '" style="left:' + (rx - u * .3) + 'px;top:' + ry + 'px;width:' + ((N + .6) * u) + 'px;height:' + rh + 'px">';
    for (var v = 0; v <= N; v++) { var lx = (v + .3) * u;
      out += '<span class="m2-tk" style="left:' + lx + 'px;height:' + (rh * .38) + 'px"></span>';
      if (!o.cm) for (var q = 1; q < 4 && v < N; q++) out += '<span class="m2-tk" style="left:' + (lx + q * u / 4) + 'px;height:' + (rh * (q === 2 ? .26 : .16)) + 'px"></span>';
      out += '<' + (o.tap ? 'button' : 'span') + ' class="m2-num' + (o.glow === v ? ' glow' : '') + '" data-m2n="' + v + '" style="left:' + (lx - u / 2) + 'px;width:' + u + 'px;height:' + rh + 'px;font-size:' + fs + 'px">' + v + '</' + (o.tap ? 'button' : 'span') + '>'; }
    out += '<span class="m2-unit" style="font-size:' + Math.max(10, fs * .6) + 'px">' + (o.cm ? 'cm' : 'inches') + '</span></span>';
    if (ck) { ck.style.cssText = 'position:relative;overflow-x:auto;height:' + (H + 8) + 'px'; ck.innerHTML = '<div style="position:relative;width:' + W + 'px;height:' + H + 'px">' + out + '</div>';
      /* review round 3: keep the ends he needs in view. Both ends if they fit; else the ribbon's end once 0 is at the start (or with no slider), the start before */
      var rb = o.ribbons || [], st = Math.min(ro, rb.length ? rb[0].at : ro), en = Math.max.apply(null, rb.map(function (r) { return r.at + r.len; }).concat([o.glow || 0])), cw = ck.clientWidth || 340,
        L = x0 + st * u - u * .8, Rr = x0 + en * u + u * .8; ck.scrollLeft = Rr - L <= cw ? Math.max(0, L) : (o.ok || !o.tap) ? Rr - cw : Math.max(0, L); return; }   /* a phone: the ruler in the card, 34 px a number, it scrolls sideways (review rounds 2, 3) */
    h.innerHTML = out; };
  var pad2 = function (q) { return '<div class="runline" id="rl"></div><p class="hline" id="m2q" style="font-size:24px;font-weight:800" hidden>' + q + '</p><div id="m2p" hidden></div>'; };
  var openPad = function (n, finish, why) { $('#m2q').hidden = false; $('#m2p').hidden = false; PV.pad($('#m2p'), function (v, el) { finish(v === n, v, el, why); }, 2); };
  /* MEASURE. o = { start (0: slide the ruler so 0 is at the start, then tap the end; more than 0: the ruler stays, he types how long), n, cm, at, say, short, why } */
  M2.measure = function (o) { var n = o.n, s = o.start || 0, slide = !s, a = slide ? (o.at || 1) : s, N = Math.max(a + n + 1, 8), us = o.cm ? 'cm' : 'inches';
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-measure', n: n, say: o.say || (slide ? 'Slide the ruler. Put 0 at the start.' : 'It starts at ' + s + '. How many ' + us + ' long?'), short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var ro = 0;
      PV.show(sc, head + STAGE.say(it.say) + '<div id="m2ck"></div>' + (slide ? '<div class="hopbtns"><button class="trade" id="m2l">◀ Slide</button><span class="rhint" id="m2st"></span><button class="trade" id="m2r">Slide ▶</button></div><p class="rhint" style="text-align:center">Then tap the number where it ends.</p>' : '') + pad2('How many ' + us + ' long?'));
      var draw = function () { M2.rule({ N: N, cm: o.cm, ro: ro, ribbons: [{ at: a, len: n }], tap: slide, ok: slide && ro === a });
        if (slide) { $('#m2st').innerHTML = ro === a ? '<b style="color:#2e7a3c">0 is at the start ✓</b>' : '0 is not at the start';
          $$('[data-m2n]').forEach(function (b) { b.onclick = function () { var v = +b.dataset.m2n; it.res = ro !== a ? 'Put 0 at the start first.' : null; finish(ro === a && v === n, v, b, it.why); }; }); } };
      if (slide) { $('#m2l').onclick = function () { ro = Math.max(0, ro - 1); tone(ro); draw(); }; $('#m2r').onclick = function () { ro = Math.min(a + 2, ro + 1); tone(ro); draw(); }; }
      draw(); if (!slide) openPad(n, finish, it.why); };
    it.auto = function (wrong) { if (slide) { for (var i = 0; i < a; i++) $('#m2r').click(); $('[data-m2n="' + (wrong ? n + 1 : n) + '"]').click(); } else type(wrong ? n + 1 : n); };
    return it; };
  /* CUT a ribbon: + 1 / − 1 from 1, Cut it. o = { n, cm, say, short, why } */
  M2.cut = function (o) { var n = o.n, N = Math.max(n + 3, 8), u1 = o.cm ? 'cm' : 'inch';
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-cut', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var L = 1;
      PV.show(sc, head + STAGE.say(it.say) + '<div id="m2ck"></div><div class="hopbtns"><button class="trade" id="m2m">− 1 ' + u1 + '</button><button class="trade" id="m2pl">+ 1 ' + u1 + '</button><button class="trade" id="m2dn">Cut it</button></div>');
      var draw = function () { M2.rule({ N: N, cm: o.cm, ro: 1, ribbons: [{ at: 1, len: L, color: '#2c4a9a' }] }); };
      $('#m2m').onclick = function () { L = Math.max(1, L - 1); tone(L); draw(); }; $('#m2pl').onclick = function () { L = Math.min(N - 1, L + 1); tone(L); draw(); };
      $('#m2dn').onclick = function () { it.res = 'This ribbon is ' + L + ' ' + (o.cm ? 'cm' : L === 1 ? 'inch' : 'inches') + '.'; finish(L === n, L, $('#m2dn'), it.why); };
      draw(); };
    it.auto = function (wrong) { for (var i = 1; i < n + (wrong ? 1 : 0); i++) $('#m2pl').click(); $('#m2dn').click(); };
    return it; };
  /* HOW MUCH LONGER, as an act: o = { a (red), b (blue), cm, say, short, why }: stretch blue (+ 1 / − 1) until it is as long as red, Done, then type how much longer red is */
  M2.longer = function (o) { var a = o.a, b = o.b, u = o.cm ? 'cm' : 'inch', us = o.cm ? 'cm' : 'inches', N = Math.max(a + 3, 8);
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-longer', n: a - b, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var L = b, done = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div id="m2ck"></div><div class="hopbtns"><button class="trade" id="m2m">− 1 ' + u + '</button><button class="trade" id="m2pl">+ 1 ' + u + '</button>' +
        '<button class="trade" id="m2dn">Done</button></div>' + pad2('How many ' + us + ' longer is red?'));
      var draw = function () { M2.rule({ N: N, cm: o.cm, ro: 1, ribbons: [{ at: 1, len: a }, { at: 1, len: L, color: '#2c6aad' }] }); };
      $('#m2m').onclick = function () { if (done) return; L = Math.max(1, L - 1); tone(L); draw(); };
      $('#m2pl').onclick = function () { if (done) return; L = Math.min(N - 1, L + 1); tone(L); draw(); };
      $('#m2dn').onclick = function () { if (done) return; if (L !== a && !quiet) { PV.info(L < a ? 'Blue is still shorter. Make it as long as red.' : 'Blue is longer now. Take some back.'); return; }
        done = true; openPad(a - b, finish, it.why); };
      draw(); };
    it.auto = function (wrong) { for (var i = b; i < a; i++) $('#m2pl').click(); $('#m2dn').click(); type(wrong ? a - b + 1 : a - b); };
    return it; };
  /* count up from a price to 100: pennies to a 5, a nickel to a 10, dimes to a quarter mark, then quarters */
  M2.up = function (pr) { var t = pr, out = [];
    while (t % 5) { out.push('p'); t++; } if (t % 10 && t % 25) { out.push('n'); t += 5; } while (t % 25) { out.push('d'); t += 10; } while (t < 100) { out.push('q'); t += 25; }
    if (t !== 100) { out = []; t = pr; ['q', 'd', 'n', 'p'].forEach(function (c) { while (t + CV[c] <= 100) { out.push(c); t += CV[c]; } }); }
    return out; };
  /* Watch me on the counter */
  /* THE SHOP CLOCK (review 2026-12-21: the clock lessons were static demos and a row of buttons). A big clock on the scene (in the card on a phone,
     where the scene is too small to tap); the 12 numbers are buttons. o = { h, m, ring (the 5-minute ring), tap (fn(k) on a number), glow (a number), from (a minute: the long hand steps from there by 5s) } */
  var clkT = null;
  M2.clk = function (o) { var card = window.innerWidth < 600 && $('#m2ck'), el = card ? $('#m2ck') : host(); if (!card && $('#m2ck')) $('#m2ck').style.display = 'none';
    var W = el.clientWidth || 320, S = card ? Math.min(W * .92, 330) : Math.min((el.clientHeight || 340) * .94, W * .9), L = (W - S) / 2, T = card ? 0 : ((el.clientHeight || 340) - S) / 2;
    if (card) el.style.height = S + 'px';
    var paint = function (m) { var svg = (PV.clock(o.h, m, { ring: o.ring }).match(/<svg[\s\S]*<\/svg>/) || [''])[0].replace('viewBox="0 0 220 220"', 'viewBox="-24 -24 268 268"'), b = S * .14, out = '';
      for (var k = 1; k <= 12; k++) { var a = k * Math.PI / 6, x = (110 + 72 * Math.sin(a) + 24) / 268 * S, y = (110 - 72 * Math.cos(a) + 24) / 268 * S;
        out += '<' + (o.tap ? 'button' : 'span') + ' class="m2-cn' + (o.glow === k ? ' on' : '') + (o.tap ? ' tap' : '') + '" data-m2c="' + k + '" aria-label="' + k + '" style="left:' + (x - b / 2) + 'px;top:' + (y - b / 2) + 'px;width:' + b + 'px;height:' + b + 'px"></' + (o.tap ? 'button' : 'span') + '>'; }
      el.innerHTML = (card ? '' : '<div class="m2-wall"></div>') + '<div class="m2-clk" style="left:' + L + 'px;top:' + T + 'px;width:' + S + 'px;height:' + S + 'px">' + svg + out + '</div>';
      if (o.tap) $$('[data-m2c]').forEach(function (bt) { bt.onclick = function () { o.tap(+bt.dataset.m2c); }; }); };
    clearInterval(clkT); if (o.from == null || o.from === o.m) { paint(o.m); return; }
    var m = o.from, end = o.m < o.from ? o.m + 60 : o.m; paint(m % 60); clkT = setInterval(function () { m += 5; paint(m % 60); STAGE.tone([[520 + (m % 60) * 6, .03, .05, 'sine']]); if (m >= end) clearInterval(clkT); }, 260); };
  /* SET THE CLOCK. o = { h, m, from: [h, m] (start there; default 12:00), ring, say, short, why }. He picks a hand, then taps the number it points to;
     the long hand steps there by 5s and the minutes are counted under the clock. */
  M2.setclock = function (o) { var T = PV.tstr;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-clock', n: T(o.h, o.m), say: o.say || 'Set the clock to <em>' + T(o.h, o.m) + '</em>.', short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var f = o.from || [12, 0], ch = f[0], cm = f[1], hand = 'long', done = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="hopbtns"><button class="trade" id="m2lh"><span class="m2-dot" style="background:#2c6aad"></span>Long hand</button><button class="trade" id="m2sh"><span class="m2-dot" style="background:#d9822b"></span>Short hand</button></div>' +
        '<p class="rhint" style="text-align:center" id="m2tip"></p><div id="m2ck" style="position:relative"></div><div class="runline" id="m2run"></div><div style="text-align:right;margin-top:10px"><button class="trade" id="m2ok" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var draw = function (from) { $('#m2lh').classList.toggle('on', hand === 'long'); $('#m2sh').classList.toggle('on', hand === 'short');
        $('#m2tip').innerHTML = hand === 'long' ? 'Tap where the long hand goes.' : 'Tap where the short hand goes.';
        M2.clk({ h: ch, m: cm, from: from, ring: o.ring && !quiet, tap: done ? null : tap }); };
      var tap = function (k) { if (hand === 'long') { var was = cm, run = [], v; cm = k === 12 ? 0 : k * 5;
          for (v = was + 5; v <= (cm <= was ? cm + 60 : cm); v += 5) run.push(v % 60 === 0 ? 60 : v % 60); if (cm === was) run = [];
          $('#m2run').innerHTML = run.length ? 'Count by 5s: ' + run.join(', ') + '.' : ''; hand = 'short'; draw(was); }
        else { ch = k; STAGE.tone([[450, .04, .06, 'sine']]); draw(); } };
      $('#m2lh').onclick = function () { hand = 'long'; draw(); }; $('#m2sh').onclick = function () { hand = 'short'; draw(); };
      $('#m2ok').onclick = function () { if (done) return; it.res = 'Your clock says ' + T(ch, cm) + '.'; var ok = ch === o.h && cm === o.m; if (ok) done = true; finish(ok, T(ch, cm), $('#m2ok'), it.why); };
      draw(); };
    it.auto = function (wrong) { $('#m2lh').click(); $('[data-m2c="' + (o.m ? o.m / 5 : 12) + '"]').click(); $('#m2sh').click(); $('[data-m2c="' + (wrong ? o.h % 12 + 1 : o.h) + '"]').click(); $('#m2ok').click(); };
    return it; };
  /* LIGHT OR HEAVY (cap1; the game's m2-cap asks it). Things to weigh lie one by one on the counter; he puts each in the light basket
     (ounces or grams) or the heavy basket (pounds or kilograms). o = { items: [{ w, pic, h (1 heavy) }], met (grams and kilograms), say, short, why } */
  M2.THINGS = [{ w: 'a pin', pic: '/pics/px-pin.webp', h: 0 }, { w: 'a leaf', pic: '/pics/px-leaf.webp', h: 0 }, { w: 'an apple', pic: '/pics/cn-food-apple.webp', h: 0 }, { w: 'keys', pic: '/pics/px-keys.webp', h: 0 },
    { w: 'a dog', pic: '/pics/px-dog.webp', h: 1 }, { w: 'a chair', pic: '/pics/px-chair.webp', h: 1 }, { w: 'a pony', pic: '/pics/px-pony.webp', h: 1 }, { w: 'hay', pic: '/pics/px-hay.webp', h: 1 }];   /* the game's own things (market/bank.js HEAVY) */
  M2.wunits = function (met) { return met ? ['grams', 'kilograms'] : ['ounces', 'pounds']; };
  M2.wshow = function (its, U, k, gl, plain) { var h = host(), W = h.clientWidth || 600, H = h.clientHeight || 340, out = '<div class="m2-back"></div>', bw = W * .27, bh = H * .5, by = H * .38, s = Math.min(H * .42, W * .3);
    [0, 1].forEach(function (b) { var x = b ? W * .97 - bw - W * .02 : W * .05, inb = its.slice(0, k).filter(function (t) { return t.h === b; });
      out += '<button class="m2-bin' + (gl === b ? ' on' : '') + '" data-m2w="' + b + '" style="left:' + x + 'px;top:' + by + 'px;width:' + bw + 'px;height:' + bh + 'px"><b>' + (plain ? U[b] : b ? 'Heavy' : 'Light') + '</b>' + (plain ? '' : '<i>' + U[b] + '</i>') + '<span>' +
        inb.map(function (t) { return '<img src="' + t.pic + '" alt="' + t.w + '">'; }).join('') + '</span></button>'; });
    if (k < its.length) out += '<img class="m2-thing" src="' + its[k].pic + '" alt="' + its[k].w + '" style="left:' + (W / 2 - s / 2) + 'px;top:' + (H * .36) + 'px;width:' + s + 'px;height:' + s + 'px">';
    h.innerHTML = out; };
  M2.weigh = function (o) { var its = o.items, U = M2.wunits(o.met);
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-weigh', n: its.map(function (x) { return x.h; }).join(''), ansText: 'Light: ' + its.filter(function (x) { return !x.h; }).map(function (x) { return x.w; }).join(', ') + '. Heavy: ' + its.filter(function (x) { return x.h; }).map(function (x) { return x.w; }).join(', ') + '.', say: o.say || (o.plain ? U[0].charAt(0).toUpperCase() + U[0].slice(1) + ' or ' + U[1] + '? Tap its basket.' : 'Light or heavy? Tap its basket.'), short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var k = 0, done = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div>');
      var paint = function () { M2.wshow(its, U, k, null, o.plain); if (!quiet) $('#rl').innerHTML = k < its.length ? 'Where does <b>' + its[k].w + '</b> go?' : '';
        $$('[data-m2w]').forEach(function (b) { b.onclick = function () { if (done) return; var t = its[k], v = +b.dataset.m2w;
          if (v !== t.h) { done = true; it.res = (t.w.charAt(0).toUpperCase() + t.w.slice(1)) + (t.h ? ' is heavy: ' + U[1] : ' is light: ' + U[0]) + '.'; finish(false, v, b, it.why); return; }
          k++; STAGE.tone([[420 + k * 60, .05, .08, 'triangle']]); if (k >= its.length) { done = true; paint(); finish(true, it.n, b, it.why); } else paint(); }; }); };
      paint(); };
    it.auto = function (wrong) { its.forEach(function (t, i) { var b = $('[data-m2w="' + (wrong && !i ? 1 - t.h : t.h) + '"]'); if (b) b.click(); }); };
    return it; };
  /* THE BAR GRAPH ON THE STALL BOARD (data1; the game's m2-graph: what Eli's stall sold). Drawn big on the scene (in the card on a phone).
     o = { v: [apples, pears, bananas, grapes] (1-9), pics (show each bar as fruit pictures: a picture graph), glow (a column), across (a dashed line from that bar's top to the scale),
     set: i (that column's cells are buttons; o.setv its bar now), onset(y), scale (the scale's numbers are buttons), onscale(y), grow: { j, to } (bar j stretched up to to, dashed) } */
  M2.FR = ['apples', 'pears', 'bananas', 'grapes']; M2.FR1 = ['apple', 'pear', 'banana', 'bunch of grapes'];
  M2.FP = ['/pics/kabc-pic-apple.webp', '/pics/kabc-pic-pear.webp', '/pics/kabc-pic-banana.webp', '/pics/kabc-pic-grapes.webp'];   /* the game's own fruit (market/game.js PIC) */
  var GC = ['#c0392b', '#7aa62c', '#e0b21c', '#7b4fa0'];
  M2.graph = function (o) { if (window.PV && PV.inCheck && o && o.glow) { var oc = {}; for (var qc in o) oc[qc] = o[qc]; oc.glow = Array.isArray(o.glow) ? [] : null; o = oc; }   /* the check gives no hints: nothing lit */ var card = window.innerWidth < 600 && $('#m2ck'), el = card ? $('#m2ck') : host(); if (!card && $('#m2ck')) $('#m2ck').style.display = 'none';
    var W = el.clientWidth || 600, H = card ? Math.min(W * .95, 340) : (el.clientHeight || 340); if (card) el.style.height = H + 'px';
    var x0 = W * .13, xR = W * .97, yT = H * .06, yB = H * .74, u = (yB - yT) / 9.4, cw = (xR - x0) / 4, bw = cw * .62, fs = Math.max(12, Math.min(22, u * .8)), out = '<div class="m2-board"></div>';
    for (var y = 0; y <= 9; y++) { var yy = yB - y * u;
      out += '<span class="m2-grid" style="left:' + x0 + 'px;width:' + (xR - x0) + 'px;top:' + yy + 'px"></span>';
      out += '<' + (o.scale ? 'button' : 'span') + ' class="m2-gn' + (o.scale ? ' tap' : '') + '" data-m2g="' + y + '" style="left:' + (x0 - W * .11) + 'px;width:' + (W * .1) + 'px;top:' + (yy - u / 2) + 'px;height:' + u + 'px;font-size:' + fs + 'px">' + y + '</' + (o.scale ? 'button' : 'span') + '>'; }
    o.v.forEach(function (n, i) { var cx = x0 + cw * i + cw / 2, bx = cx - bw / 2;
      if (o.glow === i) out += '<span class="m2-gglow" style="left:' + (cx - cw / 2 + 2) + 'px;width:' + (cw - 4) + 'px;top:' + yT + 'px;height:' + (H * .95 - yT) + 'px"></span>';
      var hv = o.set === i ? (o.setv || 0) : n;
      if (o.pics) for (var k = 0; k < hv; k++) out += '<img class="m2-gpic" src="' + M2.FP[i] + '" alt="" style="left:' + (cx - u * .55) + 'px;top:' + (yB - (k + 1) * u) + 'px;width:' + (u * 1.1) + 'px;height:' + u + 'px">';
      else if (hv) out += '<span class="m2-gbar' + (o.fresh === i ? ' new' : '') + '" style="left:' + bx + 'px;width:' + bw + 'px;top:' + (yB - hv * u) + 'px;height:' + (hv * u) + 'px;background:' + GC[i] + '"></span>';
      if (o.grow && o.grow.j === i && o.grow.to > n) out += '<span class="m2-ggrow" style="left:' + bx + 'px;width:' + bw + 'px;top:' + (yB - o.grow.to * u) + 'px;height:' + ((o.grow.to - n) * u) + 'px;border-color:' + GC[i] + '"></span>';
      if (o.across === i) out += '<span class="m2-gacross" style="left:' + x0 + 'px;width:' + (cx - x0) + 'px;top:' + (yB - n * u) + 'px"></span>';
      if (o.set === i) for (var c = 1; c <= 9; c++) out += '<button class="m2-gcell" data-m2s="' + c + '" aria-label="up to ' + c + '" style="left:' + (cx - cw / 2 + 3) + 'px;width:' + (cw - 6) + 'px;top:' + (yB - c * u) + 'px;height:' + u + 'px"></button>';
      var ps = Math.min(cw * .5, H * .11); out += '<img class="m2-gfr" src="' + M2.FP[i] + '" alt="' + M2.FR[i] + '" style="left:' + (cx - ps / 2) + 'px;top:' + (yB + H * .02) + 'px;width:' + ps + 'px;height:' + ps + 'px">';
      out += '<span class="m2-gname" style="left:' + (cx - cw / 2) + 'px;width:' + cw + 'px;top:' + (yB + H * .025 + ps) + 'px;font-size:' + Math.max(11, fs * .75) + 'px">' + M2.FR[i] + '</span>'; });
    el.innerHTML = out;
    if (o.scale && o.onscale) $$('[data-m2g]').forEach(function (b) { b.onclick = function () { o.onscale(+b.dataset.m2g, b); }; });
    if (o.set != null && o.onset) $$('[data-m2s]').forEach(function (b) { b.onclick = function () { o.onset(+b.dataset.m2s, b); }; }); };
  var gHead = function (sc, head, say, extra) { PV.show(sc, head + STAGE.say(say) + (extra || '') + '<div id="m2ck" style="position:relative"></div>' + pad2('How many?')); };
  /* READ a bar: he taps the number on the scale across from the top of the bar. o = { v, i, say, short, why } */
  M2.gread = function (o) { var n = o.v[o.i];
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-gread', n: n, say: o.say || 'How many ' + M2.FR[o.i] + ' were sold?', short: o.short, why: o.why || 'Look across from the top of the bar: <b>' + n + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { gHead(sc, head, it.say, quiet ? '' : '<p class="rhint" style="text-align:center">Tap the number on the side.</p>');
      M2.graph({ v: o.v, glow: o.i, scale: true, onscale: function (y, b) { it.res = y === n ? null : 'You tapped ' + y + '. The bar ends at ' + n + '.'; M2.graph({ v: o.v, glow: o.i, across: o.i }); finish(y === n, y, b, it.why); } }); };
    it.auto = function (wrong) { $('[data-m2g="' + (wrong ? (n === 9 ? 8 : n + 1) : n) + '"]').click(); };
    return it; };
  /* MAKE a bar: he taps the cell the bar must reach; it grows there; Done. o = { v, i, say, short, why } */
  M2.gset = function (o) { var n = o.v[o.i];
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-gset', n: n, say: o.say || (n === 1 ? '1 ' + M2.FR1[o.i] : n + ' ' + M2.FR[o.i]) + ' sold. Make the bar.', short: o.short, why: o.why || 'The ' + M2.FR[o.i] + ' bar goes up to <b>' + n + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var sv = 0, done = false;
      gHead(sc, head, it.say, '<div class="hopbtns"><span class="rhint">Tap where the bar ends.</span><button class="trade" id="m2dn">Done</button></div>');
      var draw = function (fr) { M2.graph({ v: o.v, set: o.i, setv: sv, glow: o.i, fresh: fr, onset: function (y) { if (done) return; sv = y; tone(y); draw(o.i); } }); };
      $('#m2dn').onclick = function () { if (done) return; if (!sv) { PV.info('Tap where the bar ends.'); return; } done = true; it.res = 'Your bar goes up to ' + sv + '.'; finish(sv === n, sv, $('#m2dn'), it.why); };
      draw(); };
    it.auto = function (wrong) { $('[data-m2s="' + (wrong ? (n === 9 ? 8 : n + 1) : n) + '"]').click(); $('#m2dn').click(); };
    return it; };
  /* HOW MANY MORE: he stretches the short bar up to the tall one (+ 1 / − 1), then types how many he added. o = { v, i (tall), j (short), say, short, why } */
  M2.gmore = function (o) { var a = o.v[o.i], b = o.v[o.j];
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-gmore', n: a - b, say: o.say || 'How many more ' + M2.FR[o.i] + ' than ' + M2.FR[o.j] + '?', short: o.short, why: o.why || 'From ' + b + ' up to ' + a + ': <b>' + (a - b) + '</b> more.' };
    it.draw = function (sc, head, finish, quiet) { var L = b, done = false;
      gHead(sc, head, it.say, '<div class="hopbtns"><span class="rhint">Make the ' + M2.FR[o.j] + ' as tall.</span><button class="trade" id="m2m">− 1</button><button class="trade" id="m2pl">+ 1</button><button class="trade" id="m2dn">Done</button></div>');
      var draw = function () { M2.graph({ v: o.v, glow: o.j, grow: { j: o.j, to: L } }); if (!quiet) $('#rl').innerHTML = L > b ? 'You added ' + (L - b) + '.' : ''; };
      $('#m2m').onclick = function () { if (done) return; L = Math.max(b, L - 1); tone(L); draw(); };
      $('#m2pl').onclick = function () { if (done) return; L = Math.min(9, L + 1); tone(L); draw(); };
      $('#m2dn').onclick = function () { if (done) return; if (L !== a && !quiet) { PV.info(L < a ? 'Still shorter. Keep going.' : 'Too tall now. Take some back.'); return; }
        done = true; $('#m2q').innerHTML = 'How many more?'; openPad(a - b, finish, it.why); };
      draw(); };
    it.auto = function (wrong) { for (var k = b; k < a; k++) $('#m2pl').click(); $('#m2dn').click(); type(wrong ? a - b + 1 : a - b); };
    return it; };
  /* THE SIGN-MAKER (geo1; the game's m2-shapes): a sign cut from the wood board picture (mkt-sign-wood) in the shape, big on the scene (in the card on a phone).
     M2.shp(k): points of a shape in a 100 x 100 box; k: 'tri', 'sq', 'rect', 'quad' (no two sides the same), 'pent', 'hex' (or a number of corners). */
  M2.SH = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon' };
  M2.shp = function (k) { var P, R = PV.rnd, rot = R(0, 359) * Math.PI / 180, reg = function (n, r) { var o = []; for (var i = 0; i < n; i++) { var a = rot + i * 2 * Math.PI / n; o.push([50 + r * Math.cos(a), 50 + r * Math.sin(a)]); } return o; };
    if (typeof k === 'number') k = { 3: 'tri', 4: 'sq', 5: 'pent', 6: 'hex' }[k];
    if (k === 'sq') P = reg(4, 44); else if (k === 'pent') P = reg(5, 44); else if (k === 'hex') P = reg(6, 44);
    else if (k === 'tri') P = [[R(8, 40), R(10, 30)], [R(70, 92), R(20, 45)], [R(25, 60), R(80, 92)]];
    else if (k === 'rect') { var w = R(70, 88), h = R(36, 52); P = [[50 - w / 2, 50 - h / 2], [50 + w / 2, 50 - h / 2], [50 + w / 2, 50 + h / 2], [50 - w / 2, 50 + h / 2]]; }
    else P = [[R(8, 22), R(14, 30)], [R(70, 86), R(8, 20)], [R(78, 92), R(62, 80)], [R(20, 40), R(80, 92)]];
    return { k: k, n: P.length, pts: P }; };
  var sg = function () { var card = window.innerWidth < 600 && $('#m2ck'), el = card ? $('#m2ck') : host(); if (!card && $('#m2ck')) $('#m2ck').style.display = 'none';
    var W = el.clientWidth || 600, H = card ? Math.min(W * .9, 320) : (el.clientHeight || 340); if (card) el.style.height = H + 'px'; return { el: el, W: W, H: H }; };
  var SGID = 0;
  /* draw signs: o = { signs: [{ pts, sides (tapped side indexes), corners (tapped corner indexes), tap ('side' | 'corner' | 'sign'), glow }], sticks (lay the sides of signs[0] out in a row) } */
  M2.signs = function (o) { var g = sg(), n = o.signs.length, S = Math.min(g.H * .86, (g.W * .92) / n), y0 = (g.H - S) / 2, out = '<div class="m2-back" style="top:3%"></div>';
    o.signs.forEach(function (s, si) { var x0 = (g.W - S * n) / 2 + si * S, id = 'm2wd' + (++SGID), m = S * .1, sc = (S - 2 * m) / 100, P = s.pts.map(function (p) { return [p[0] * sc + m, p[1] * sc + m]; }), pp = P.map(function (p) { return p.join(','); }).join(' ');
      var svg = '<svg class="m2-sign' + (s.tap === 'sign' ? ' tap' : '') + (s.glow ? ' on' : '') + '" data-m2sg="' + si + '" viewBox="0 0 ' + S + ' ' + S + '" style="left:' + x0 + 'px;top:' + y0 + 'px;width:' + S + 'px;height:' + S + 'px">' +
        '<defs><pattern id="' + id + '" patternUnits="userSpaceOnUse" width="' + S + '" height="' + S + '"><image href="/pics/mkt-sign-wood.webp" width="' + S + '" height="' + S + '" preserveAspectRatio="xMidYMid slice"/></pattern></defs>';
      if (o.sticks) P.forEach(function (p, i) { var q = P[(i + 1) % P.length], d = Math.hypot(q[0] - p[0], q[1] - p[1]), th = S * .09, y = S * .08 + i * (S * .84) / P.length, len = Math.min(Math.max(d, S * .35), S * .9);   /* the sign taken apart: one wooden stick for each side, no numbers (review round 4) */
          svg += '<rect x="' + (S - len) / 2 + '" y="' + y + '" width="' + len + '" height="' + th + '" rx="' + th / 2 + '" fill="url(#' + id + ')" stroke="#6e4a26" stroke-width="2" transform="rotate(' + ((i % 2 ? 1 : -1) * 3) + ' ' + S / 2 + ' ' + (y + th / 2) + ')"/>'; });
      else { svg += '<polygon points="' + pp + '" fill="url(#' + id + ')" stroke="#6e4a26" stroke-width="' + S * .012 + '" stroke-linejoin="round"/>';
        P.forEach(function (p, i) { var q = P[(i + 1) % P.length], on = (s.sides || []).indexOf(i) >= 0, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, k = (s.sides || []).indexOf(i);
          if (on) svg += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#2c6aad" stroke-width="' + S * .03 + '" stroke-linecap="round"/>' + (s.plain ? '' : '<circle cx="' + mx + '" cy="' + my + '" r="' + S * .045 + '" fill="#2c6aad"/><text x="' + mx + '" y="' + (my + S * .02) + '" font-size="' + S * .055 + '" font-weight="900" fill="#fff" text-anchor="middle">' + (k + 1) + '</text>');
          if (s.tap === 'side') svg += '<line class="m2-sd" data-m2sd="' + i + '" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="rgba(242,183,5,.01)" stroke-width="' + S * .1 + '" stroke-linecap="round"/>'; });
        P.forEach(function (p, i) { var on = (s.corners || []).indexOf(i) >= 0, k = (s.corners || []).indexOf(i);
          if (on) svg += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + S * .045 + '" fill="#d9822b"/>' + (s.plain ? '' : '<text x="' + p[0] + '" y="' + (p[1] + S * .02) + '" font-size="' + S * .055 + '" font-weight="900" fill="#fff" text-anchor="middle">' + (k + 1) + '</text>');
          if (s.tap === 'corner') svg += '<circle class="m2-cr" data-m2cr="' + i + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + S * .08 + '" fill="' + (on ? 'rgba(0,0,0,0)' : 'rgba(255,255,255,.55)') + '" stroke="' + (on ? 'none' : '#d9822b') + '" stroke-width="3" stroke-dasharray="5 4"/>'; }); }
      out += svg + '</svg>'; });
    g.el.innerHTML = out; };
  var shHead = function (sc, head, say, extra) { PV.show(sc, head + STAGE.say(say) + '<div id="m2ck" style="position:relative"></div>' + (extra || '') + '<div class="runline" id="rl"></div><div id="m2nm"></div>'); };
  var NAMES = ['triangle', 'quadrilateral', 'pentagon', 'hexagon'];
  var nameRow = function (finish, right, why, it) { $('#m2nm').innerHTML = '<div class="hopbtns">' + NAMES.map(function (w) { return '<button class="trade" data-m2nm="' + w + '">' + w + '</button>'; }).join('') + '</div>';
    $$('[data-m2nm]').forEach(function (b) { b.onclick = function () { it.res = b.dataset.m2nm === right ? null : 'It has ' + it.cnt + ' sides. It is a ' + right + '.'; finish(b.dataset.m2nm === right, b.dataset.m2nm, b, why); }; }); };
  /* COUNT the sides (what 'side') or the corners ('corner'): he taps each one (it turns blue or orange; a second tap takes it back), then Done;
     then he names the shape (o.name) or types how many. No numbers on the sign and no running count: the count is his (review round 4). o = { shape (M2.shp), what, name, say, short, why } */
  M2.scount = function (o) { var s = o.shape, n = s.n, w = o.what || 'side', nm = M2.SH[n], A = w === 'side' ? 'data-m2sd' : 'data-m2cr';
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-scount', n: o.name ? nm : n, ansText: o.name ? 'a ' + nm : n + ' ' + w + 's', cnt: n, say: o.say || (o.name ? 'Tap each ' + w + '. Name the shape.' : 'Tap each ' + w + '. How many?'), short: o.short,
      why: o.why || n + ' ' + w + 's: a <b>' + nm + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var got = [], shut = false;
      shHead(sc, head, it.say, '<div class="hopbtns"><button class="trade" id="m2sdn">Done</button></div><p class="hline" id="m2q" hidden>How many ' + w + 's?</p><div id="m2p" hidden></div>');
      var draw = function () { var d = { pts: s.pts, plain: true, tap: shut ? null : w }; d[w === 'side' ? 'sides' : 'corners'] = got; M2.signs({ signs: [d] });
        $$('[' + A + ']').forEach(function (b) { b.onclick = function () { if (shut) return; var v = +b.getAttribute(A), j = got.indexOf(v); if (j >= 0) got.splice(j, 1); else got.push(v); tone(got.length); draw(); }; }); };
      $('#m2sdn').onclick = function () { if (shut) return; if (!got.length && !quiet) { PV.info('Tap each ' + w + ' first.'); return; } shut = true; $('#m2sdn').hidden = true; draw();
        if (o.name) { nameRow(finish, nm, it.why, it); return; } $('#m2q').hidden = false; $('#m2p').hidden = false; PV.pad($('#m2p'), function (v, el) { finish(v === n, v, el, it.why); }, 2); };
      draw(); };
    it.auto = function (wrong) { for (var i = 0; i < n; i++) { var b = $('[' + A + '="' + i + '"]'); if (b) b.dispatchEvent(new MouseEvent('click')); } $('#m2sdn').click();
      if (o.name) { var x = $('[data-m2nm="' + (wrong ? NAMES[(NAMES.indexOf(nm) + 1) % 4] : nm) + '"]'); if (x) x.click(); } else type(wrong ? n + 1 : n); };
    return it; };
  /* FIND the sign: three signs, he taps the one with o.n sides (or corners). o = { n, what, say, short, why } */
  M2.sfind = function (o) { var ks = PV.shuf([3, 4, 5, 6].filter(function (x) { return x !== o.n; })).slice(0, 2).concat([o.n]), sh = PV.shuf(ks).map(function (k) { return k === 4 ? M2.shp(['sq', 'rect', 'quad'][PV.rnd(0, 2)]) : M2.shp(k); }), w = o.what || 'side';
    var right = sh.map(function (x) { return x.n; }).indexOf(o.n);
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-sfind', n: o.n, ansText: 'the sign with ' + o.n + ' ' + w + 's', say: o.say || 'Tap the sign with ' + o.n + ' ' + w + 's.', short: o.short, why: o.why || 'Count: <b>' + o.n + ' ' + w + 's</b>, a ' + M2.SH[o.n] + '.' };
    it.draw = function (sc, head, finish, quiet) { shHead(sc, head, it.say);
      M2.signs({ signs: sh.map(function (x) { return { pts: x.pts, tap: 'sign' }; }) });
      $$('[data-m2sg]').forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-m2sg'); it.res = i === right ? null : 'That sign has ' + sh[i].n + ' ' + w + 's.'; finish(i === right, sh[i].n, b, it.why); }; }); };
    it.auto = function (wrong) { $('[data-m2sg="' + (wrong ? (right + 1) % 3 : right) + '"]').dispatchEvent(new MouseEvent('click')); };
    return it; };
  /* MAKE a sign: + corner / − corner, from a triangle, until it is the named shape; Done. o = { n, say, short, why } */
  M2.smake = function (o) { var n = o.n, nm = M2.SH[n];
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'mkt-smake', n: n, ansText: 'a sign with ' + n + ' corners', say: o.say || 'Make a ' + nm + ' sign.', short: o.short, why: o.why || 'A ' + nm + ' has <b>' + n + ' corners</b> and ' + n + ' sides.' };
    it.draw = function (sc, head, finish, quiet) { var c = 3, done = false, shapes = {};
      shHead(sc, head, it.say, '<div class="hopbtns"><button class="trade" id="m2m">− 1 corner</button><button class="trade" id="m2pl">+ 1 corner</button><button class="trade" id="m2dn">Done</button></div>');
      var draw = function () { shapes[c] = shapes[c] || M2.shp(c); M2.signs({ signs: [{ pts: shapes[c].pts }] }); if (!quiet) $('#rl').innerHTML = c + ' corners, ' + c + ' sides.'; };
      $('#m2m').onclick = function () { if (done) return; c = Math.max(3, c - 1); tone(c); draw(); };
      $('#m2pl').onclick = function () { if (done) return; c = Math.min(6, c + 1); tone(c); draw(); };
      $('#m2dn').onclick = function () { if (done) return; done = true; it.res = 'Your sign has ' + c + ' corners. A ' + nm + ' has ' + n + '.'; finish(c === n, c, $('#m2dn'), it.why); };
      draw(); };
    it.auto = function (wrong) { var t = wrong ? (n === 6 ? 5 : n + 1) : n; for (var i = 3; i < t; i++) $('#m2pl').click(); $('#m2dn').click(); };
    return it; };
  /* A BIG HOP LINE (review round 3: PV.hopline was tiny): a number at every step from lo to hi, one hop arc for each, the dot at the end. */
  M2.hops = function (lo, hi, hide) { var U = 70, W = (hi - lo) * U + 70, x = function (v) { return 35 + (v - lo) * U; }, out = '';
    out += '<line x1="15" y1="80" x2="' + (W - 15) + '" y2="80" stroke="#3a2400" stroke-width="4"/>';
    for (var v = lo; v <= hi; v++) { out += '<line x1="' + x(v) + '" y1="70" x2="' + x(v) + '" y2="90" stroke="#3a2400" stroke-width="4"/><text x="' + x(v) + '" y="122" font-size="30" font-weight="900" text-anchor="middle" fill="' + (v === hi ? '#2e7a3c' : '#3a2400') + '">' + (hide && v === hi ? '?' : v) + '</text>';
      if (v < hi) out += '<path d="M' + x(v) + ' 78 Q' + (x(v) + U / 2) + ' 30 ' + x(v + 1) + ' 78" fill="none" stroke="#4a8fd8" stroke-width="5"/>'; }
    out += '<circle cx="' + x(hi) + '" cy="80" r="12" fill="#e0452b"/>';
    return '<svg viewBox="0 0 ' + W + ' 135" style="width:100%;max-width:' + Math.max(260, W) + 'px;max-height:170px;display:block;margin:6px auto;background:#fffdf5;border-radius:16px" role="img" aria-label="hops from ' + lo + ' to ' + hi + '">' + out + '</svg>'; };
  M2.demo = function (sc, title, steps, end) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<div id="m2h"></div><ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; if (s.rule) M2.rule(s.rule); else if (s.clock) M2.clk(s.clock); else if (s.graph) M2.graph(s.graph); else if (s.signs) M2.signs(s.signs); else if (s.weigh) M2.wshow(s.weigh.items, M2.wunits(s.weigh.met), s.weigh.k, s.weigh.glow); else if (s.html != null) $('#m2h').innerHTML = s.html; else M2.coins(s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1600); };
    setTimeout(step, 400); };
})();
