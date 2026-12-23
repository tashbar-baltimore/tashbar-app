/* v2/app/g0-math/kworld.js: the Level K counting world (seat L-K1, 2026-12-20): a picnic in the treehouse village. One world for the
   K counting unit (MATH-FINISH-PROMPT section 4.1); each lesson does its own act in it. Everyday things (apples, ducks, stars, nuts)
   on picnic blankets on the grass (HoS 2026-12-20: regular examples are fine when they are easier or better).
   - KW.draw(o): o = { boxes: [{ x, y, w, h, label }] (blankets, in % of the scene), pieces: [{ x, y, src, tag, tap, cls }], pile: { src, x, y, w } }
   - KW.place(shape, n, box): spots for n pieces in a blanket: 'die' (the shapes on a die, 1 to 6), 'row', 'scatter', 'ring', 'frame' (two rows of 5).
   - Acts (drawn, with auto for the test robot): KW.look (see how many, tap the number), KW.count (touch each one, then tap the number),
     KW.give (put n on the blanket, then Done), KW.more (tap the blanket with more), KW.num (tap the number for what is said).
   - KW.watch(sc, title, steps): "My turn. Just watch." Each step { o (what the scene shows), line }.
   Stand-in art until the picnic kit (order K-PICNIC) comes: the K picture cut-outs; the blankets are drawn boxes. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var PILES = { '/pics/kabc-pic-apple.webp': '/pics/g1y-apple-box.webp', '/pics/kabc-pic-pear.webp': '/pics/g1y-pear-basket.webp' };
  var Q = 0; /* every question is new to the test robot, even with the same number */
  var K = window.KW = {
    SCENE: { pic: '/pics/g1-treehouse-village-bg.webp', alt: 'Three wooden treehouses in big oak trees joined by rope bridges, with wide green grass in front', work: true },
    APPLE: '/pics/kabc-pic-apple.webp', DUCK: '/pics/kabc-pic-duck.webp', STAR: '/pics/kabc-pic-star.webp', NUT: '/pics/kabc-pic-nut.webp',
    FISH: '/pics/kabc-pic-fish.webp', CUPCAKE: '/pics/kabc-pic-cupcake.webp', PEAR: '/pics/kabc-pic-pear.webp', BALL: '/pics/kabc-pic-top.webp',
    ONE: { x: 22, y: 58, w: 56, h: 38 }, LEFT: { x: 5, y: 58, w: 41, h: 38 }, RIGHT: { x: 54, y: 58, w: 41, h: 38 }
  };
  var css = K.css = function () { if ($('#kwcss')) return; var s = document.createElement('style'); s.id = 'kwcss'; s.textContent =
    '.kw-box{position:absolute;box-sizing:border-box;border-radius:14px;background:repeating-linear-gradient(45deg,rgba(220,60,60,.42) 0 14px,rgba(255,255,255,.42) 14px 28px);border:3px solid rgba(150,30,30,.7);pointer-events:none}' +
    '.kw-box.tap{pointer-events:auto;cursor:pointer}.kw-box.tap:hover{box-shadow:0 0 0 4px #ffd23f}.kw-box.on{box-shadow:0 0 0 5px #ffd23f}' +
    '.kw-pc{position:absolute;width:8%;aspect-ratio:1;transform:translate(-50%,-50%);border:0;background:none;padding:0;pointer-events:none}' +
    '.kw-pc img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}.kw-pc.tap{pointer-events:auto;cursor:pointer}' +
    '.kw-pc.tap:hover img{filter:drop-shadow(0 0 6px #ffd23f)}.kw-pc i{position:absolute;right:-12%;top:-14%;font:900 clamp(11px,1.6vw,18px)/1.5 system-ui,sans-serif;font-style:normal;background:#2d6cdf;color:#fff;border-radius:50%;width:1.6em;text-align:center}' +
    '.kw-pile{position:absolute;transform:translate(-50%,-50%);border:0;background:none;padding:0;cursor:pointer;aspect-ratio:1}.kw-pile img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 8px #ffd23f)}' +
    '.kw-tag{position:absolute;transform:translate(-50%,-50%);font:900 clamp(12px,1.8vw,20px)/1.2 system-ui,sans-serif;color:#fff;background:rgba(60,40,20,.8);border-radius:8px;padding:1px 8px;pointer-events:none;white-space:nowrap}' +
    '.kw-pc.kw-rock{width:9.6%}.kw-pc.kw-rock.tap::after{content:"";position:absolute;left:0;right:0;top:-35%;bottom:-35%}.kw-pc.kw-rock i{right:auto;left:50%;top:58%;transform:translate(-50%,-50%);width:auto;padding:0 .25em;border-radius:6px;background:none;color:#fff;text-shadow:0 0 3px #000,0 0 3px #000;font-size:clamp(15px,1.7vw,20px)}.kw-pc.kw-rock.hit i{color:#ffd23f}.kw-pc.kw-rock.bad i{color:#ff8a8a}' +
    '.kw-duck{position:absolute;width:8%;transform:translate(-50%,-100%);pointer-events:none}.kw-duck img{width:100%}' +
    '.kw-cloth{position:absolute;border-radius:12px;background:repeating-linear-gradient(90deg,#3d7fc4 0 12px,#336fae 12px 24px);box-shadow:0 3px 6px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;font:900 clamp(20px,4vw,46px)/1 system-ui,sans-serif;color:#fff;pointer-events:none}' +
    '.kw-pc.kw-lbl{width:5%;opacity:.95}.kw-pc.kw-lbl img{filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 3px #fff)}.kw-pc.on img{filter:drop-shadow(0 0 7px #ffd23f) drop-shadow(0 0 4px #ffd23f)}.kw-pc.on{transform:translate(-50%,-60%) scale(1.15)}' +
    '.kw-pc.ghost img{opacity:.5;filter:grayscale(1) brightness(1.7)}.kw-pc.ghost{outline:3px dashed #fff;outline-offset:-2px;border-radius:50%;background:rgba(40,30,20,.35)}' +
    '.kw-pc.kw-ten{width:9.5%}.kw-pc.kw-ten i{right:auto;left:50%;top:auto;bottom:-14%;transform:translateX(-50%);width:auto;padding:0 .3em;border-radius:8px}' +
    '.kw-nums{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.kw-nums .key{min-width:62px;min-height:62px;font-size:30px}';
    document.head.appendChild(s); };
  /* ---- where the pieces sit in a blanket ---- */
  var DIE = { 1: [[.5, .5]], 2: [[.3, .3], [.7, .7]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.3, .3], [.7, .3], [.3, .7], [.7, .7]],
    5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.3, .22], [.7, .22], [.3, .5], [.7, .5], [.3, .78], [.7, .78]] };
  var SC = [[.18, .3], [.62, .22], [.42, .62], [.82, .55], [.25, .8], [.7, .82], [.5, .28], [.12, .58], [.9, .25], [.38, .9]];
  K.place = function (shape, n, b) { var p = [], i;
    if (shape === 'die' && DIE[n]) p = DIE[n];
    else if (shape === 'row') for (i = 0; i < n; i++) p.push([(i + .5) / n, .5]);
    else if (shape === 'ring') for (i = 0; i < n; i++) { var t = i / n * 2 * Math.PI - Math.PI / 2; p.push([.5 + .3 * Math.cos(t), .5 + .4 * Math.sin(t)]); }
    else if (shape === 'frame') for (i = 0; i < n; i++) p.push([(i % 5 + .5) / 5, i < 5 ? .3 : .72]);
    else if (shape === 'pack') for (i = 0; i < n; i++) p.push([.3 + .2 * (i % 3), .22 + .28 * Math.floor(i / 3)]);
    else if (shape === 'pair') for (i = 0; i < n; i++) p.push([(i + .5) / 10, .3]);
    else if (shape === 'pair2') for (i = 0; i < n; i++) p.push([(i + .5) / 10, .72]);
    else p = SC.slice(0, n);
    return p.map(function (q) { return [b.x + q[0] * b.w, b.y + q[1] * b.h]; }); };
  /* ---- draw the scene: blankets, pieces, the pile ---- */
  K.draw = function (o) { css(); var h = '';
    (o.boxes || []).forEach(function (b, i) { h += '<div class="kw-box' + (b.tap ? ' tap' : '') + (b.on ? ' on' : '') + '"' + (b.tap ? ' role="button" data-kb="' + i + '" aria-label="' + (b.label || 'blanket ' + (i + 1)) + '"' : '') + ' style="left:' + b.x + '%;top:' + b.y + '%;width:' + b.w + '%;height:' + b.h + '%"></div>' +
      (b.label ? '<span class="kw-tag" style="left:' + (b.x + b.w / 2) + '%;top:' + (b.y - 4) + '%">' + (b.icon ? '<img src="' + b.icon + '" alt="" style="height:1.5em;vertical-align:middle;margin-right:4px">' : '') + b.label + '</span>' : ''); });
    (o.pieces || []).forEach(function (p, i) { h += '<button class="kw-pc' + (p.tap ? ' tap' : '') + (p.cls ? ' ' + p.cls : '') + '" data-kp="' + i + '"' + (p.tap ? '' : ' tabindex="-1"') + ' aria-label="one" style="left:' + p.x + '%;top:' + p.y + '%' + (p.w ? ';width:' + p.w + '%' : '') + '"><img src="' + p.src + '" alt="">' + (p.tag ? '<i>' + p.tag + '</i>' : '') + '</button>'; });
    if (o.pile) h += '<button class="kw-pile" id="kwpile" style="left:' + o.pile.x + '%;top:' + o.pile.y + '%;width:' + (o.pile.w || 11) + '%" aria-label="put one"><img src="' + o.pile.src + '" alt=""></button>';
    var host = $('#pvspots'); if (host) host.innerHTML = h; if ($('#pvsc')) $('#pvsc').classList.add('asking'); };
  var pieces = function (spots, src, extra) { return spots.map(function (s) { var p = { x: s[0], y: s[1], src: src }; for (var k in extra || {}) p[k] = extra[k]; return p; }); };
  K.pieces = pieces;
  var nums = function (lo, hi, by) { var h = '<div class="kw-nums keys">'; for (var v = lo; v <= hi; v += (by || 1)) h += '<button class="key" data-kn="' + v + '">' + v + '</button>'; return h + '</div>'; };
  var pressNum = function (v) { var b = $('[data-kn="' + v + '"]'); if (b) b.click(); };
  /* LOOK: n pieces in a shape on the blanket; he taps how many (no counting one by one needed) */
  K.look = function (n, o) { o = o || {}; var src = o.src || K.APPLE, shape = o.shape || 'die', hi = o.hi || 5;
    var it = { kind: 'kwlook', q: ++Q, act: true, drawn: 1, n: n, say: o.say || 'How many? Look!', short: o.short || 'look ' + n, why: o.why || 'There are <b>' + n + '</b>. ' + (n > 3 && shape === 'die' ? 'It looks like ' + (n === 4 ? '2 and 2' : n === 5 ? '4 and 1 in the middle' : 'two rows of 3') + '.' : '') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + nums(o.lo == null ? 1 : o.lo, hi));
      K.draw({ boxes: [K.ONE], pieces: pieces(K.place(shape, n, K.ONE), src) });
      $$('[data-kn]').forEach(function (b) { b.onclick = function () { finish(+b.dataset.kn === n, +b.dataset.kn, b, it.why); }; }); };
    it.auto = function (wrong) { pressNum(wrong ? (n === hi ? n - 1 : n + 1) : n); };
    return it; };
  /* COUNT: he touches each one (it gets its number), then taps how many */
  K.count = function (n, o) { o = o || {}; var src = o.src || K.APPLE, shape = o.shape || 'scatter', hi = o.hi || 10;
    var it = { kind: 'kwcount', q: ++Q, act: true, drawn: 1, n: n, say: o.say || 'Touch each one. How many?', short: o.short || 'count ' + n, why: o.why || 'Touch each one once: 1 to ' + n + '. There are <b>' + n + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var tags = {}, k = 0, two = o.two, sp = two ? K.place(two[0] > 5 ? 'frame' : 'row', two[0], K.LEFT).concat(K.place(two[1] > 5 ? 'frame' : 'row', two[1], K.RIGHT)) : K.place(shape, n, K.ONE),
        bx = two || o.move ? [K.LEFT, K.RIGHT] : [K.ONE], dest = o.move ? K.place(n > 5 ? 'frame' : 'row', n, K.RIGHT) : null; if (o.move) sp = K.place('ring', n, K.LEFT);
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">' + (quiet ? '' : 'Touch each one. Then tap the number.') + '</div>' + nums(o.lo == null ? 1 : o.lo, hi));
      var draw = function () { K.draw({ boxes: bx, pieces: pieces(sp, src, { tap: true }).map(function (p, i) { if (two && i >= two[0] && o.src2) p.src = o.src2; if (tags[i]) { p.tag = tags[i]; if (dest) { var d = dest[parseInt(tags[i], 10) - 1]; p.x = d[0]; p.y = d[1]; } } return p; }) });
        $$('[data-kp]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.kp; if (tags[i] && (shape !== 'ring' || o.move)) { PV.info('You counted that one.'); return; } tags[i] = tags[i] ? tags[i] + ', ' + (++k) : ++k; STAGE.tone([[500 + k * 40, .05, .08, 'triangle']]); STAGE.speak(String(k)); draw(); }; }); };
      draw(); $$('[data-kn]').forEach(function (b) { b.onclick = function () { finish(+b.dataset.kn === n, +b.dataset.kn, b, it.why); }; }); };
    it.auto = function (wrong) { for (var i = 0; i < n; i++) { var b = $('[data-kp="' + i + '"]'); if (b) b.click(); } pressNum(wrong ? (n === hi ? n - 1 : n + 1) : n); };
    return it; };
  /* GIVE: put n on the blanket (tap the pile; tap one to take it back), then Done */
  K.give = function (n, o) { o = o || {}; var src = o.src || K.APPLE, max = o.max || 10;
    var it = { kind: 'kwgive', q: ++Q, act: true, drawn: 1, n: n, say: o.say || 'Put ' + n + ' on the blanket.', short: o.short || 'put ' + n, why: o.why || 'Count as you put: 1 to ' + n + '. Stop at <b>' + n + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var add = o.ten ? 10 : 0, c = (o.start || add) - add;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="kwok">Done</button></div>');
      var bx = o.ten ? K.RIGHT : K.ONE, sp = o.wide ? K.wide(max) : K.place(max > 5 ? 'frame' : 'row', max, bx), tenP = o.ten ? pieces(K.place('frame', 10, K.LEFT), src) : [];
      var have = []; for (var hi = 0; hi < c; hi++) have.push(hi);
      var draw = function () { c = have.length; var ghosts = o.empty ? sp.filter(function (q, j) { return have.indexOf(j) < 0; }).map(function (q) { return { x: q[0], y: q[1], src: src, cls: 'ghost' }; }) : [];
        K.draw({ boxes: o.wide ? [K.WIDE] : o.ten ? [K.LEFT, K.RIGHT] : [K.ONE], pieces: pieces(have.map(function (j) { return sp[j]; }), src, { tap: true }).concat(ghosts).concat(tenP), pile: { src: o.pile || PILES[src] || src, x: 90, y: (o.ten || o.wide) ? 40 : 74, w: PILES[src] ? 15 : 13 } });
        $('#rl').textContent = quiet ? '' : (c ? String((c + add) * (o.by || 1)) : 'Tap the pile on the right to put one.');
        $('#kwpile').onclick = function () { if (c >= max) { PV.info('The blanket is full.'); return; } var fr = 0; while (have.indexOf(fr) >= 0) fr++; have.push(fr); have.sort(function (x, y) { return x - y; }); c++; STAGE.tone([[500 + c * 40, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(String((c + add) * (o.by || 1))); draw(); };
        $$('[data-kp]').forEach(function (b) { if (+b.dataset.kp >= c) return; b.onclick = function () { have.splice(+b.dataset.kp, 1); STAGE.tone([[360, .05, .08, 'triangle']]); draw(); }; }); };
      $('#kwok').onclick = function () { if (!c && !add) { PV.info('Put some on the blanket first.'); return; } var got = c + add - (o.added ? (o.start || 0) : 0); finish(got === n, got, $('#kwok'), it.why); };
      draw(); };
    it.auto = function (wrong) { var add = o.ten ? 10 : 0, c0 = (o.start || add) - add, nn = o.added ? n + (o.start || 0) : n, want = (wrong ? (nn - add < max ? nn + 1 : nn - 1) : nn) - add; while (c0 < want) { $('#kwpile').click(); c0++; } while (c0 > want) { $('[data-kp="' + (c0 - 1) + '"]').click(); c0--; } $('#kwok').click(); };
    return it; };
  /* PATH: rocks 1 to 10 across the grass; the duck stands on one. HOP: start at s, tap each rock to e (counting on, or back when e < s) */
  var B = 1, BK = false, rockAt = function (v) { return [6 + (BK ? B + 9 - v : v - B) * 9.8, 84]; };   /* o.back (seat MK-FIX): the path counts back, biggest on the left */
  K.path = function (o) { o = o || {}; var hits = o.hits || [], ps = []; B = o.base || 1; BK = !!o.back;
    for (var v = B; v <= B + 9; v++) { var q = rockAt(v); ps.push({ x: q[0], y: q[1], src: '/pics/g1y-stone.webp', tag: o.hide === v ? '?' : (o.only != null && v !== o.only ? '' : v), tap: !!o.tap, cls: 'kw-rock' + (hits.indexOf(v) >= 0 ? ' hit' : '') + ((o.bad || {})[v] ? ' bad' : '') }); }
    K.draw({ pieces: ps }); var on = o.duck; if (on) { var d = rockAt(on); $('#pvspots').insertAdjacentHTML('beforeend', '<div class="kw-duck" style="left:' + d[0] + '%;top:' + (d[1] - 4) + '%"><img src="' + K.DUCK + '" alt="the duck"></div>'); } };
  K.hop = function (s, e, o) { o = o || {}; var base = Math.max(s, e) > 10 ? 11 : 1, d = e < s ? -1 : 1, k = Math.abs(e - s), list = [];
    for (var v = s + d; d > 0 ? v <= e : v >= e; v += d) list.push(v);
    var it = { kind: 'kwhop', q: ++Q, act: true, drawn: 1, n: e, s: s, say: o.say || ('The duck is on ' + s + '. Count ' + (d < 0 ? 'back ' : '') + 'to ' + e + '.'), short: o.short || s + (d < 0 ? ' back to ' : ' to ') + e,
      why: o.why || ('Start at ' + s + '. Then say ' + list.join(', ') + '. Stop at <b>' + e + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var hits = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">' + (quiet ? '' : 'Tap each rock. Say its number.') + '</div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { K.path({ base: base, duck: hits.length ? hits[hits.length - 1] : s, hits: hits, tap: true });
        $$('[data-kp]').forEach(function (b) { b.onclick = function () { var v = +b.dataset.kp + base, want = s + d * (hits.length + 1);
          if (v !== want) { finish(false, v, b, (v === s ? 'The duck is on ' + s + ' already. ' : '') + it.why); return; }
          hits.push(v); STAGE.tone([[500 + v * 40, .05, .08, 'triangle']]); STAGE.speak(String(v)); draw();
          if (!quiet) $('#rl').textContent = hits.join(', ') + (hits.length < k ? '…' : '');
          if (hits.length === k) finish(true, v, $('[data-kp="' + (v - base) + '"]'), it.why); }; }); };
      draw(); };
    it.auto = function (wrong) { if (wrong) { var w = s + d * 2; if (w < base || w > base + 9) w = s; $('[data-kp="' + (w - base) + '"]').click(); return; } list.forEach(function (v) { $('[data-kp="' + (v - base) + '"]').click(); }); };
    return it; };
  /* ORDER: number rocks mixed up on the blanket; he taps them from smallest to biggest and each one goes into the line on the grass */
  K.order = function (list, o) { o = o || {}; var want = list.slice().sort(function (x, y) { return x - y; });
    var it = { kind: 'kworder', q: ++Q, act: true, drawn: 1, n: want.join(' '), say: o.say || 'Put the rocks in order. Tap the smallest first.', short: o.short || 'order ' + want.join(' '),
      why: o.why || ('Count 1, 2, 3 ... The one you say first goes first: <b>' + want.join(', ') + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var done = [], sp = SC.slice(0, list.length);
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">' + (quiet ? '' : 'Tap the smallest number first.') + '</div>');
      var draw = function () { var ps = list.map(function (v, i) { var k = done.indexOf(v), x, y;
          if (k >= 0) { x = 50 - (list.length - 1) * 5.5 + k * 11; y = 49; } else { x = K.ONE.x + sp[i][0] * K.ONE.w; y = K.ONE.y + sp[i][1] * K.ONE.h; }
          return { x: x, y: y, src: '/pics/g1y-stone.webp', tag: v, tap: k < 0, cls: 'kw-rock' + (k >= 0 ? ' hit' : '') }; });
        K.draw({ boxes: [K.ONE], pieces: ps });
        $$('[data-kp]').forEach(function (b) { b.onclick = function () { var v = list[+b.dataset.kp]; if (done.indexOf(v) >= 0) return;
          if (v !== want[done.length]) { finish(false, v, b, it.why); return; }
          done.push(v); STAGE.tone([[500 + done.length * 60, .05, .08, 'triangle']]); STAGE.speak(String(v)); draw();
          if (!quiet) $('#rl').textContent = done.join(', ') + (done.length < list.length ? '…' : '');
          if (done.length === list.length) finish(true, v, $('[data-kp="' + list.indexOf(v) + '"]'), it.why); }; }); };
      draw(); };
    it.auto = function (wrong) { var seq = wrong ? [want[want.length - 1]] : want; seq.forEach(function (v) { var b = $('[data-kp="' + list.indexOf(v) + '"]'); if (b) b.click(); }); };
    return it; };
  /* GAP: one rock on the path lost its number; he taps the number that goes there */
  K.gap = function (v, o) { o = o || {};
    var it = { kind: 'kwgap', q: ++Q, act: true, drawn: 1, n: v, say: o.say || 'One rock lost its number. Which number goes there?', short: o.short || 'gap ' + v,
      why: o.why || (o.back ? 'These rocks count back: ' + (v + 1) + ', <b>' + v + '</b>, ' + (v - 1) + '. ' + v + ' is one less than ' + (v + 1) + '.' : 'Count along the rocks: ' + (v - 1) + ', <b>' + v + '</b>, ' + (v + 1) + '. ' + v + ' comes just after ' + (v - 1) + '.') };
    it.draw = function (sc, head, finish) { var base = v > 10 ? 11 : 1; PV.show(sc, head + STAGE.say(it.say) + nums(base, base + 9)); K.path({ base: base, hide: v, duck: o.duck, only: o.alone ? o.duck : null, back: o.back });
      $$('[data-kn]').forEach(function (b) { b.onclick = function () { finish(+b.dataset.kn === v, +b.dataset.kn, b, it.why); }; }); };
    it.auto = function (wrong) { pressNum(wrong ? (v === 10 ? 9 : v + 1) : v); };
    return it; };
  /* PART: n in all; some on the left blanket, the rest hidden under a cloth on the right; he taps how many are hidden */
  K.cover = function (b) { var h = document.querySelector('#pvspots'); if (h) h.insertAdjacentHTML('beforeend', '<div class="kw-cloth" style="left:' + (b.x + 3) + '%;top:' + (b.y + 3) + '%;width:' + (b.w - 6) + '%;height:' + (b.h - 6) + '%">?</div>'); };
  K.part = function (n, a, o) { o = o || {}; var src = o.src || K.APPLE, h = n - a;
    var it = { kind: 'kwpart', q: ++Q, act: true, drawn: 1, n: h, say: o.say || (n + ' in all. ' + a + ' are here. How many are under the cloth?'), short: o.short || n + ' is ' + a + ' and ?',
      why: o.why || ('Start at ' + a + '. Count on to ' + n + ': ' + seq(a, n) + '. That is <b>' + h + '</b> more.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + nums(0, n));
      K.draw({ boxes: [K.LEFT, K.RIGHT], pieces: pieces(K.place(a > 5 ? 'frame' : 'die', a, K.LEFT), src) });
      $('#pvspots').insertAdjacentHTML('beforeend', '<div class="kw-cloth" style="left:' + (K.RIGHT.x + 3) + '%;top:' + (K.RIGHT.y + 3) + '%;width:' + (K.RIGHT.w - 6) + '%;height:' + (K.RIGHT.h - 6) + '%">?</div>');
      $$('[data-kn]').forEach(function (b) { b.onclick = function () { finish(+b.dataset.kn === h, +b.dataset.kn, b, it.why); }; }); };
    it.auto = function (wrong) { pressNum(wrong ? (h === n ? h - 1 : h + 1) : h); };
    return it; };
  var seq = function (a, n) { var r = []; for (var v = a + 1; v <= n; v++) r.push(v); return r.join(', '); };
  /* SPLIT: n on the left blanket; he moves b to the right blanket (tap one to move it), taps Done, then taps how many stay */
  K.split = function (n, b, o) { o = o || {}; var src = o.src || K.APPLE, a = n - b;
    var it = { kind: 'kwsplit', q: ++Q, act: true, drawn: 1, n: a, say: o.say || ('Move ' + b + ' to the other blanket.'), short: o.short || n + ' is ? and ' + b,
      why: o.why || (n + ' is ' + a + ' and ' + b + '. <b>' + a + '</b> stay.') };
    it.draw = function (sc, head, finish, quiet) { var moved = 0, phase = 1, sl = K.place(n > 5 ? 'frame' : 'row', n, K.LEFT), sr = K.place(n > 5 ? 'frame' : 'row', n, K.RIGHT);
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">' + (quiet ? '' : 'Tap one to move it.') + '</div><div class="hopbtns" id="kwsb"><button class="trade" id="kwok">Done</button></div><div id="kwq"></div>');
      var draw = function () { var ps = [];
        for (var i = 0; i < n - moved; i++) ps.push({ x: sl[i][0], y: sl[i][1], src: src, tap: phase === 1 });
        for (var j = 0; j < moved; j++) ps.push({ x: sr[j][0], y: sr[j][1], src: src, tap: phase === 1, cls: 'r' });
        K.draw({ boxes: [K.LEFT, K.RIGHT], pieces: ps });
        $$('[data-kp]').forEach(function (el) { el.onclick = function () { if (phase !== 1) return; if (el.classList.contains('r')) moved--; else moved++; STAGE.tone([[500 + moved * 50, .05, .08, 'triangle']]); draw(); if (!quiet) $('#rl').textContent = 'Moved: ' + moved; }; }); };
      $('#kwok').onclick = function () { if (moved !== b) { finish(false, moved, $('#kwok'), 'Move just ' + b + '. ' + it.why); return; }
        phase = 2; draw(); $('#kwsb').innerHTML = ''; $('#rl').textContent = ''; $('#kwq').innerHTML = STAGE.say('How many stay here?') + nums(0, n);
        $$('[data-kn]').forEach(function (el) { el.onclick = function () { finish(+el.dataset.kn === a, +el.dataset.kn, el, it.why); }; }); };
      draw(); };
    it.auto = function (wrong) { for (var i = 0; i < b; i++) { var el = $('[data-kp="0"]'); if (el) el.click(); } $('#kwok').click(); pressNum(wrong ? (a === n ? a - 1 : a + 1) : a); };
    return it; };
  /* SORT: mixed things on the grass; he taps one, then the blanket it goes on (each blanket shows its kind). When all are sorted he
     taps how many are on the blanket o.ask (0 or 1). kinds: [[src, name], [src, name]]; mix: a list of 0/1 for each piece. */
  K.sort = function (kinds, mix, o) { o = o || {}; var ask = o.ask || 0, cnt = mix.filter(function (k) { return k === ask; }).length;
    var it = { kind: 'kwsort', q: ++Q, act: true, drawn: 1, n: cnt, say: o.say || ('Put each one on its blanket. Then count the ' + kinds[ask][1] + '.'), short: o.short || 'sort ' + mix.join(''),
      why: o.why || ('Each ' + kinds[0][1].replace(/s$/, '') + ' goes with the ' + kinds[0][1] + '. Then count the ' + kinds[ask][1] + ': <b>' + cnt + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var where = mix.map(function () { return -1; }), sel = -1, phase = 1;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">' + (quiet ? '' : 'Tap one. Then tap its blanket.') + '</div><div id="kwq"></div>');
      var draw = function () { var used = [0, 0], ps = mix.map(function (k, i) { var w = where[i], q;
          if (w < 0) q = [8 + i * (84 / Math.max(1, mix.length - 1)), 45]; else { q = K.place('frame', 10, [K.LEFT, K.RIGHT][w])[used[w]++]; q = [q[0], q[1] + 4]; }
          return { x: q[0], y: q[1], src: kinds[k][0], tap: phase === 1 && w < 0, cls: (i === sel ? 'on' : '') }; });
        K.draw({ boxes: [{ x: K.LEFT.x, y: K.LEFT.y, w: K.LEFT.w, h: K.LEFT.h, tap: phase === 1, label: kinds[0][1], icon: kinds[0][0] }, { x: K.RIGHT.x, y: K.RIGHT.y, w: K.RIGHT.w, h: K.RIGHT.h, tap: phase === 1, label: kinds[1][1], icon: kinds[1][0] }], pieces: ps });
        $$('[data-kp]').forEach(function (el) { var i = +el.dataset.kp; if (i >= mix.length) return; el.onclick = function () { if (phase !== 1 || where[i] >= 0) return; sel = i; draw(); }; });
        $$('[data-kb]').forEach(function (el) { el.onclick = function () { if (phase !== 1) return; if (sel < 0) { PV.info('Tap one on the grass first.'); return; }
          var b = +el.dataset.kb; if (mix[sel] !== b) { finish(false, b, el, 'That one is ' + one(kinds[mix[sel]][1]) + '. It goes on the ' + kinds[mix[sel]][1].replace(/s$/, '') + ' blanket. ' + it.why); return; }
          where[sel] = b; sel = -1; STAGE.tone([[600, .05, .08, 'triangle']]);
          if (where.every(function (w) { return w >= 0; })) { phase = 2; draw(); $('#rl').textContent = ''; $('#kwq').innerHTML = STAGE.say('How many ' + kinds[ask][1] + '?') + nums(0, 10);
            $$('[data-kn]').forEach(function (k) { k.onclick = function () { finish(+k.dataset.kn === cnt, +k.dataset.kn, k, it.why); }; }); }
          else draw(); }; }); };
      draw(); };
    it.auto = function (wrong) { for (var i = 0; i < mix.length; i++) { var el = $('[data-kp="' + i + '"]'); if (el) el.click(); var b = $('[data-kb="' + (wrong ? 1 - mix[i] : mix[i]) + '"]'); if (b) b.click(); if (wrong) return; } pressNum(cnt); };
    return it; };
  /* ODD ONE: the blankets are sorted, but one is on the wrong blanket; he taps it */
  K.odd = function (kinds, a, b, o) { o = o || {}; var bad = R2(a), it = { kind: 'kwodd', q: ++Q, act: true, drawn: 1, n: bad, say: o.say || 'One is on the wrong blanket. Tap it.', short: o.short || 'odd ' + a + ' ' + b,
      why: o.why || ('All the ' + kinds[0][1] + ' go on this blanket. The ' + kinds[1][1].replace(/s$/, '') + ' does not belong. <b>Tap it</b>.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say));
      var L = K.place('frame', a, K.LEFT).map(function (q, i) { return { x: q[0], y: q[1] + 4, src: kinds[i === bad ? 1 : 0][0], tap: true }; });
      var Rr = K.place('frame', b, K.RIGHT).map(function (q) { return { x: q[0], y: q[1] + 4, src: kinds[1][0], tap: true }; });
      K.draw({ boxes: K.named(kinds), pieces: L.concat(Rr) });
      $$('[data-kp]').forEach(function (el) { var i = +el.dataset.kp; if (i >= a + b) return; el.onclick = function () { finish(i === bad, i, el, it.why); }; }); };
    it.auto = function (wrong) { $('[data-kp="' + (wrong ? (bad === 0 ? 1 : 0) : bad) + '"]').click(); };
    return it; };
  K.named = function (kinds) { return [K.LEFT, K.RIGHT].map(function (b, i) { return { x: b.x, y: b.y, w: b.w, h: b.h, label: kinds[i][1], icon: kinds[i][0] }; }); };
  var one = function (pl) { var w = pl.replace(/s$/, ''); return (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w; };
  var R2 = function (a) { return Math.floor(Math.random() * a); };
  /* TEEN: a full blanket of 10 and some more on the other blanket; he taps the number (11 to 20) */
  K.teen = function (n, o) { o = o || {}; var src = o.src || K.STAR;
    var it = { kind: 'kwteen', q: ++Q, act: true, drawn: 1, n: n, say: o.say || 'How many in all? Tap the number.', short: o.short || 'teen ' + n,
      why: o.why || ('This blanket has 10. That one has ' + (n - 10) + '. 10 and ' + (n - 10) + ' more is <b>' + n + '</b>.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + nums(11, 20));
      K.draw({ boxes: [K.LEFT, K.RIGHT], pieces: pieces(K.place('frame', 10, K.LEFT), src).concat(pieces(K.place('frame', n - 10, K.RIGHT), src)) });
      $$('[data-kn]').forEach(function (b) { b.onclick = function () { finish(+b.dataset.kn === n, +b.dataset.kn, b, it.why); }; }); };
    it.auto = function (wrong) { pressNum(wrong ? (n === 20 ? 19 : n + 1) : n); };
    return it; };
  /* TENS: k boxes of 10 apples on the blanket; he touches each box (it gets 10, 20, 30 ...), then taps how many apples */
  K.TENBOX = '/pics/g1y-apple-box.webp';
  K.WIDE = { x: 2, y: 66, w: 96, h: 30 };
  K.wide = function (k) { var r = []; for (var i = 0; i < k; i++) r.push([6.5 + i * 9.6, 81]); return r; };
  K.tens = function (k, o) { o = o || {}; var n = k * 10;
    var it = { kind: 'kwtens', q: ++Q, act: true, drawn: 1, n: n, say: o.say || ('Each box has 10 apples. How many apples? Touch each box.'), short: o.short || 'tens ' + k,
      why: o.why || ('Count by tens: ' + tensTo(k) + '. <b>' + n + '</b> apples.') };
    it.draw = function (sc, head, finish, quiet) { var tags = {}, c = 0, sp = K.wide(k);
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">' + (quiet ? '' : 'Touch each box. Say 10, 20, 30 ...') + '</div>' + nums(10, 100, 10));
      var draw = function () { K.draw({ boxes: [K.WIDE], pieces: sp.map(function (q, i) { return { x: q[0], y: q[1], src: K.TENBOX, tap: true, tag: quiet ? (tags[i] ? '✓' : 0) : tags[i] || 0, cls: 'kw-ten' }; }) });
        $$('[data-kp]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.kp; if (tags[i]) { PV.info('You counted that box.'); return; } tags[i] = ++c * 10; STAGE.tone([[500 + c * 40, .05, .08, 'triangle']]); if (!quiet) STAGE.speak(String(c * 10)); draw(); }; }); };
      draw(); $$('[data-kn]').forEach(function (b) { b.onclick = function () { finish(+b.dataset.kn === n, +b.dataset.kn, b, it.why); }; }); };
    it.auto = function (wrong) { for (var i = 0; i < k; i++) { var b = $('[data-kp="' + i + '"]'); if (b) b.click(); } pressNum(wrong ? (n === 100 ? 90 : n + 10) : n); };
    return it; };
  var tensTo = function (k) { var r = []; for (var i = 1; i <= k; i++) r.push(i * 10); return r.join(', '); };
  /* MORE: two blankets; he taps the one with more (o.fewer: the one with fewer) */
  K.more = function (a, b, o) { o = o || {}; var src = o.src || K.DUCK, fewer = !!o.fewer, ans = o.find != null ? (a === o.find ? 0 : 1) : fewer ? (a < b ? 0 : 1) : (a > b ? 0 : 1);
    if (o.same && a === b) ans = 2;
    var it = { kind: 'kwmore', q: ++Q, act: true, drawn: 1, n: ans, a: a, b: b, say: o.say || (fewer ? 'Which blanket has fewer?' : 'Which blanket has more?'), short: o.short || a + ' or ' + b,
      why: o.why || (a + ' and ' + b + '. ' + Math.max(a, b) + ' is more. ' + Math.min(a, b) + ' is fewer. Tap the one with <b>' + (fewer ? Math.min(a, b) : Math.max(a, b)) + '</b>.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + '<div class="runline">Tap a blanket.</div>' + (o.same ? '<div class="hopbtns"><button class="trade" id="kwsame">The same</button></div>' : ''));
      if (o.same) $('#kwsame').onclick = function () { finish(ans === 2, 2, $('#kwsame'), it.why); };
      var L = { x: K.LEFT.x, y: K.LEFT.y, w: K.LEFT.w, h: K.LEFT.h, tap: true }, Rt = { x: K.RIGHT.x, y: K.RIGHT.y, w: K.RIGHT.w, h: K.RIGHT.h, tap: true };
      K.draw({ boxes: [L, Rt], pieces: pieces(K.place(o.shape || 'scatter', a, K.LEFT), src).concat(pieces(K.place(o.shape2 || (b > 6 ? 'frame' : 'row'), b, K.RIGHT), o.src2 || src)) });
      $$('[data-kb]').forEach(function (el) { el.onclick = function () { finish(+el.dataset.kb === ans, +el.dataset.kb, el, it.why); }; }); };
    it.auto = function (wrong) { var t = wrong ? (ans === 2 ? 0 : 1 - ans) : ans; if (t === 2) $('#kwsame').click(); else $('[data-kb="' + t + '"]').click(); };
    return it; };
  /* "Watch me": plays by itself; each step { o: what K.draw shows, line } */
  K.watch = function (sc, title, steps, done) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0; $('#nav').innerHTML = ''; if (steps[0] && steps[0].o) K.draw(steps[0].o); if (steps[0] && steps[0].f) steps[0].f();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', done || function () { PV.go(); }); return; }
      var s = steps[k++]; if (s.o) K.draw(s.o); if (s.f) s.f(); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line);
      setTimeout(step, s.wait || 1700); };
    setTimeout(step, 500); };
  /* a "teach it again" helper: names the screens as PV.reteach does (the test robot reads them) */
  K.again = function (back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    return { we: function () { window.__pv = { idx: -1, id: 'we9' }; }, back: function () { window.__pv = keep; back(); } }; };
})();
