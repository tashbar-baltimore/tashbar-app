/* v2/app/stage/pv.js: THE 2.0 lesson player (HoS 2026-12-15, decision 4; how to use it: v2/app/stage/README.md). Began as the Grade 2 place-value tools (work mat, place chart, keypad, number words,
   the "why" for a miss) and the lesson runner (screens, practice ladder, check with a second set). Lessons: pv1.js, ... */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var PV = window.PV = {};
  /* RULE 14 (HoS 2026-12-16: "draw the reader's attention to the right parts"): two examples side by side, numbered and big,
     and the point (or the question, on an opening that asks it) in its own box under them. items: [{text, pic?, alt?}, ...];
     tag: the small word over the box ('The point' unless given). Same look as hook.pair in the Word Study and grammar makers. */
  PV.pair = function (items, point, tag) {
    return '<div class="hpair">' + items.map(function (p, k) {
      return '<div class="hpc">' + (p.pic ? '<img src="' + p.pic + '" alt="' + (p.alt || '') + '">' : '') + '<p><span class="hpn">' + (k + 1) + '</span>' + p.text + '</p></div>'; }).join('<div class="hpvs" aria-hidden="true">⇄</div>') +
      '</div>' + (point ? '<div class="hpoint"><span>' + (tag || 'The point') + '</span>' + point + '</div>' : '');
  };
  PV.$ = $; PV.$$ = $$;
  PV.rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  PV.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  PV.hto = function (n) { return [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]; };
  var ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  PV.words = function (n) {
    var h = Math.floor(n / 100), r = n % 100, w = [];
    if (h) w.push(ONES[h] + ' hundred');
    if (r) w.push(r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + ONES[r % 10] : ''));
    return w.join(' ') || 'zero';
  };
  PV.NAME = [['box', 'boxes'], ['tray', 'trays'], ['one', 'ones']];
  PV.PLACE = ['hundreds', 'tens', 'ones'];
  PV.pl = function (k, i) { return k + ' ' + (k === 1 ? ['hundred', 'ten', 'one'][i] : PV.PLACE[i]); };
  PV.nm = function (i, k) { return k + ' ' + PV.NAME[i][k === 1 ? 0 : 1]; };
  /* big numbers (Grades 3-5): place names to the millions, numbers with commas, the value of each place */
  PV.PLACES7 = ['millions', 'hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'ones'];
  PV.PLACES10 = ['billions', 'hundred millions', 'ten millions'].concat(PV.PLACES7);   /* Grade 5: to the billions */
  PV.fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  PV.wordsL = function (n) {   /* number words to 999,999 */
    var th = Math.floor(n / 1000), r = n % 1000, w = [];
    if (th) w.push(PV.words(th) + ' thousand');
    if (r || !th) w.push(PV.words(r));
    return w.join(' ');
  };
  PV.big = function (n) { return n >= 10000 ? PV.fmt(n) : String(n); };

  /* pictures of pieces (clean interface, not illustration) */
  PV.pieces = function (h, t, o, u) {
    var g = function (cls, n, extra) { var s = ''; for (var i = 0; i < n; i++) s += '<i class="' + cls + '"></i>'; return n ? '<div class="grp ' + (extra || '') + '">' + s + '</div>' : ''; };
    return '<div class="pcs" style="--u:' + (u || 9) + 'px">' + g('pc-h', h) + g('pc-t', t) + g('pc-o', o, 'o') + '</div>';
  };

  /* THE WORK MAT: tap a bin to put a piece on the mat, tap a piece to take it back. o: {bins:[1,1,1], counts:bool, trade:bool, hint:[h,t,o]|null, start:[h,t,o], check:'Check'} */
  PV.mat = function (host, o, onCheck) {
    var v = (o.start || [0, 0, 0]).slice(), bins = o.bins || [1, 1, 1], LIM = 19;
    var draw = function () {
      var col = function (i) {
        var cls = ['pc-h', 'pc-t', 'pc-o'][i], s = '';
        for (var k = 0; k < v[i]; k++) s += '<button data-rm="' + i + '" aria-label="take back one ' + PV.NAME[i][0] + '"><i class="' + cls + '"></i></button>';
        var hint = o.hint && v[i] !== o.hint[i];
        return '<div class="col' + (hint ? ' hint' : '') + '"><h3>' + PV.PLACE[i] + '</h3><div class="grp">' + s + '</div><div class="cnt">' + (o.counts ? v[i] : '') + '</div></div>';
      };
      var bin = function (i, lab, pic) { return bins[i] ? '<button class="bin" data-add="' + i + '"' + (v[i] >= LIM ? ' disabled' : '') + '>' + pic + '<span><b>' + lab + '</b><small>' + PV.NAME[i][0] + '</small></span></button>' : ''; };
      host.innerHTML = '<div class="mat"' + (bins.some(function (x) { return x; }) ? '' : ' style="grid-template-columns:1fr"') + '><div class="bins">' + bin(0, '100', '<i class="pc-h"></i>') + bin(1, '10', '<i class="pc-t"></i>') + bin(2, '1', '<i class="pc-o" style="--u:9px"></i>') + '</div>' +
        (bins[0] || v[0] ? '<div class="cols">' + col(0) : '<div class="cols" style="grid-template-columns:1.3fr 1fr">') + col(1) + col(2) + '</div></div>' +
        '<div class="mat-act"><span>' + (o.trade && v[2] >= 10 ? '<button class="trade" data-tr="2">Trade 10 ones for a tray</button> ' : '') + (o.trade && v[1] >= 10 ? '<button class="trade" data-tr="1">Trade 10 trays for a box</button>' : '') + (o.brk && v[0] > 0 ? ' <button class="trade brk" data-bk="0">Break a box into 10 trays</button>' : '') + (o.brk && v[1] > 0 ? ' <button class="trade brk" data-bk="1">Break a tray into 10 ones</button>' : '') + '</span>' +
        '<button class="st-go" id="matck">' + (o.check || 'Check') + '</button></div>';
      $$('[data-add]', host).forEach(function (b) { b.onclick = function () { v[+b.dataset.add]++; STAGE.tone([[520 + 120 * b.dataset.add, .06, .08, 'sine']]); draw(); }; });
      $$('[data-rm]', host).forEach(function (b) { b.onclick = function () { v[+b.dataset.rm]--; draw(); }; });
      $$('[data-bk]', host).forEach(function (b) { b.onclick = function () { var i = +b.dataset.bk; v[i]--; v[i + 1] += 10; STAGE.tone([[940, .08], [700, .12]]); draw(); }; });
      $$('[data-tr]', host).forEach(function (b) { b.onclick = function () { var i = +b.dataset.tr; v[i] -= 10; v[i - 1]++; STAGE.tone([[700, .08], [940, .12]]); draw(); }; });
      $('#matck', host).onclick = function (e) { onCheck(v.slice(), e.currentTarget); };
    };
    draw(); return { get: function () { return v.slice(); }, set: function (n) { v = n.slice(); draw(); } };
  };

  /* PV.workOn(it, sel) (G4-FIX 2026-12-22, check S1): it.on = [x0, y0, x1, y1] in % of the scene picture (the order sheet, the packing
     list): the written work (sel: the long division, the two rows, the answer line) moves onto that place in the picture, shrunk to fit;
     the keypad and the step line stay in the task card. Under 700 px the work stays in the card (too small to read on a phone). */
  /* Never too small to read (fresh review 2026-12-22): the work keeps a size of at least PV.ON_MIN px per digit. When it would shrink below
     that, its place grows around its middle (up to the whole picture); when even the whole picture is too small, that item's work stays in
     the task card for the rest of the item (it._offScene). A ResizeObserver refits it as rows are added (the total of the two rows). */
  PV.ON_MIN = 20;
  PV.workOn = function (it, sel) { var host = $('#pvspots'), el = typeof sel === 'string' ? $('#w ' + sel) : sel;   /* sel: a selector inside #w, or the element itself */ if (!it.on || it._offScene || !host || !el || window.innerWidth < 700) return;
    var b = it.on, home = el.parentNode, next = el.nextSibling;
    host.innerHTML = '<div class="pv-onwork" style="left:' + b[0] + '%;top:' + b[1] + '%;width:' + (b[2] - b[0]) + '%;height:' + (b[3] - b[1]) + '%"><div class="pv-onin"></div></div>';
    var box = $('#pvspots .pv-onwork'), inn = $('#pvspots .pv-onin'); inn.appendChild(el); if ($('#pvsc')) $('#pvsc').classList.add('asking');
    var fs = parseFloat(getComputedStyle(el).fontSize) || 30, minK = Math.min(1, PV.ON_MIN / fs);
    var fit = function () { if (!box.isConnected) return; var W = host.clientWidth, H = host.clientHeight, w = inn.offsetWidth + 6, h = inn.offsetHeight + 6, bw = W * (b[2] - b[0]) / 100, bh = H * (b[3] - b[1]) / 100,
        k = Math.min(1, bw / w, bh / h);
      if (k < minK) { var nw = Math.max(bw, w * minK), nh = Math.max(bh, h * minK);
        if (nw > W || nh > H) { it._offScene = true; if (ro) ro.disconnect(); home.insertBefore(el, next && next.parentNode === home ? next : null); host.innerHTML = ''; if ($('#pvsc')) $('#pvsc').classList.remove('asking'); return; }
        var cx = W * (b[0] + b[2]) / 200, cy = H * (b[1] + b[3]) / 200, l = Math.min(Math.max(0, cx - nw / 2), W - nw), t = Math.min(Math.max(0, cy - nh / 2), H - nh);
        box.style.left = l + 'px'; box.style.top = t + 'px'; box.style.width = nw + 'px'; box.style.height = nh + 'px'; k = Math.min(1, nw / w, nh / h); }
      inn.style.transform = 'translate(-50%, -50%) scale(' + k.toFixed(3) + ')'; };
    var ro = window.ResizeObserver ? new ResizeObserver(fit) : null; if (ro) ro.observe(inn); fit(); };

  /* THE PLACE CHART + KEYPAD: digits fill from the left; tap a place to fix it. */
  PV.chart = function (host, places, onCheck, o) {
    o = o || {}; var names = places === 2 ? ['tens', 'ones'] : places > 3 ? PV.PLACES10.slice(10 - places) : PV.PLACE, d = [], cur = 0;
    for (var i = 0; i < places; i++) d.push('');
    var draw = function () {
      var cell = function (n, i) { return '<div class="pl' + (i === cur ? ' cur' : '') + (o.lit === i ? ' lit' : '') + '" data-pl="' + i + '"><small>' + n + '</small><b>' + d[i] + '</b></div>'; };
      var body = places > 7 ? (function () {   /* 8-10 places (Grade 5): grouped by period, each with its name over H T O, so ten places fit a phone */
        var out = '', per = ['ones', 'thousands', 'millions', 'billions'], start = 0, first = places % 3 || 3;
        for (var g = 0; start < places; g++) { var len = g ? 3 : first, cells = ''; for (var i = start; i < start + len; i++) cells += cell(['O', 'T', 'H'][places - 1 - i - 3 * Math.floor((places - 1 - i) / 3)], i);
          out += (start ? '<span class="comma">,</span>' : '') + '<div class="per"><small class="pn">' + per[Math.floor((places - 1 - start) / 3)] + '</small><div class="pcells">' + cells + '</div></div>'; start += len; }
        return out; })() : names.map(function (n, i) { return (places > 3 && i && (places - i) % 3 === 0 ? '<span class="comma">,</span>' : '') + cell(n, i); }).join('');
      host.innerHTML = '<div class="chartwrap"><div class="chart' + (places > 7 ? ' c10' : places > 3 ? ' bigc' : '') + '">' + body + '</div>' +
        '<div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (k) { return '<button data-k="' + k + '">' + k + '</button>'; }).join('') + '<button data-k="del" aria-label="erase">⌫</button><button class="ck" data-k="ck">Check</button></div></div>';
      $$('[data-pl]', host).forEach(function (p) { p.onclick = function () { cur = +p.dataset.pl; d[cur] = ''; draw(); }; });
      $$('[data-k]', host).forEach(function (b) { b.onclick = function () {
        var k = b.dataset.k;
        if (k === 'del') { if (cur > 0 && d[cur] === '') cur--; d[cur] = ''; draw(); return; }
        if (k === 'ck') { if (d.some(function (x) { return x === ''; })) { b.classList.remove('st-shake'); void b.offsetWidth; b.classList.add('st-shake'); PV.info('Fill every place. An empty place gets 0.'); return; } onCheck(+d.join(''), d.slice(), b); return; }
        if (cur >= places) return; d[cur] = k; cur = Math.min(cur + 1, places); draw();
      }; });
    };
    draw();
    return { mark: function (i) { var p = $$('.pl', host)[i]; if (p) p.classList.add('bad'); } };
  };


  /* ONE NUMBER BOX + KEYPAD (for a missing part, a sum): up to 4 digits */
  /* ACT ON THE PICTURE: answer kinds that replace the keypad outside the check. Each calls done(value, button).
     rows: tap each row of an array to count the rows; addrows: tap each row to add it (4, 8, 12 ...);
     clock5: tap the number the long hand points to, and the 5s count around the clock; scale: tap the graph's line at the top of the bar. */
  var NS = 'http://www.w3.org/2000/svg', mk = function (t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); return e; };
  var actBox = function (w, first) { w.innerHTML = '<div class="actbox"><div class="runline" id="arl">' + first + '</div><button class="trade" id="actok" style="font-size:22px;padding:12px 26px">Check</button></div>'; return $('#arl'); };
  PV.act = {
    rows: function (it, w, done) { var n = 0, rl = actBox(w, 'Tap each row.');
      $$('.tkrow').forEach(function (r) { r.classList.add('tapme'); r.onclick = function () { if (r.classList.contains('on')) return; r.classList.add('on'); n++; rl.innerHTML = n + (n === 1 ? ' row' : ' rows'); STAGE.tone([[520 + n * 50, .05, .08, 'triangle']]); }; });
      $('#actok').onclick = function () { if (!n) { PV.info('Tap a row first.'); return; } done(n, $('#actok')); }; },
    addrows: function (it, w, done) { var t = 0, seq = [], rl = actBox(w, 'Tap each row to add it.');
      $$('.tkrow').forEach(function (r) { r.classList.add('tapme'); r.onclick = function () { if (r.classList.contains('on')) return; r.classList.add('on'); t += r.querySelectorAll('.tk').length; seq.push(t); rl.innerHTML = seq.join(' → '); STAGE.tone([[520 + seq.length * 50, .05, .08, 'triangle']]); }; });
      $('#actok').onclick = function () { if (!t) { PV.info('Tap a row first.'); return; } done(t, $('#actok')); }; },
    clock5: function (it, w, done) { var svg = $('.clockwrap svg'), v = null, rl = actBox(w, 'Tap the number the long hand points to.'), arc = mk('path', { fill: 'none', stroke: '#f2a33a', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .8 });
      svg.insertBefore(arc, svg.firstChild.nextSibling);
      for (var i = 1; i <= 12; i++) (function (i) { var a = i * Math.PI / 6, c = mk('circle', { cx: 110 + 72 * Math.sin(a), cy: 110 - 72 * Math.cos(a), r: 17, fill: 'rgba(44,106,173,0)', 'data-cn': i, style: 'cursor:pointer' });
        c.onclick = function () { v = i % 12 * 5; $$('[data-cn]').forEach(function (x) { x.setAttribute('fill', 'rgba(44,106,173,0)'); }); c.setAttribute('fill', 'rgba(44,106,173,.22)');
          var e = i * Math.PI / 6; arc.setAttribute('d', i === 12 ? '' : 'M110 14 A96 96 0 ' + (i > 6 ? 1 : 0) + ' 1 ' + (110 + 96 * Math.sin(e)) + ' ' + (110 - 96 * Math.cos(e)));
          var s5 = []; for (var k = 1; k <= i % 12; k++) s5.push(k * 5); rl.innerHTML = i === 12 ? 'On the 12: <b>0</b> minutes past' : s5.join(', ') + ' <b>minutes</b>'; STAGE.tone([[600, .05, .08, 'triangle']]); };
        svg.appendChild(c); })(i);
      $('#actok').onclick = function () { if (v == null) { PV.info('Tap a number on the clock.'); return; } done(v, $('#actok')); }; },
    /* gap: how many more? a dashed line at the shorter bar's top; tap each part of the taller bar above it (it.gi taller, it.gj shorter) */
    gap: function (it, w, done) { var svg = $('svg.bars'), vb = svg.viewBox.baseVal, B = vb.height - 34, x = 34 + it.gi * 70 + 12, hj = it.vj, n = 0, rl = actBox(w, 'Tap each part above the line.');
      svg.appendChild(mk('line', { x1: 34, x2: vb.width - 6, y1: B - hj * 24, y2: B - hj * 24, stroke: '#e0452b', 'stroke-width': 3, 'stroke-dasharray': '7 5' }));
      for (var v = 1; v <= it.vi; v++) (function (v) { var r = mk('rect', { x: x, y: B - v * 24 + 2, width: 46, height: 20, rx: 4, fill: 'rgba(255,255,255,0)', stroke: 'rgba(0,0,0,0)', 'data-gc': v, style: 'cursor:pointer' });
        r.onclick = function () { if (r.dataset.on) return; r.dataset.on = 1; n++; r.setAttribute('fill', 'rgba(255,255,255,.55)'); r.setAttribute('stroke', '#3a2510');
          var t = mk('text', { x: x + 23, y: B - v * 24 + 18, 'font-size': 15, 'font-weight': 800, 'text-anchor': 'middle', fill: '#3a2510' }); t.textContent = n; svg.appendChild(t);
          rl.innerHTML = '<b>' + n + '</b> more'; STAGE.tone([[520 + n * 50, .05, .08, 'triangle']]); };
        svg.appendChild(r); })(v);
      $('#actok').onclick = function () { if (!n) { PV.info('Tap a part of the taller bar.'); return; } done(n, $('#actok')); }; },
    split: function (it, w, done) {   /* break apart: the array is cut after it.top rows; tap each part; the line shows the small facts, then the sum */
      var rows = $$('.tkrow'), c = rows[0].querySelectorAll('.tk,.tkb').length, top = it.top, bot = rows.length - top, got = [], rl = actBox(w, 'Tap the top part. Then the bottom part.');
      rows.forEach(function (r, i) { r.classList.add('tapme'); r.dataset.part = i < top ? 0 : 1; if (i === top) r.style.cssText += ';border-top:4px dashed #e0452b;padding-top:8px';
        Array.prototype.forEach.call(r.querySelectorAll('.tk'), function (t) { t.style.backgroundColor = i < top ? '#2c6aad' : '#e0a030'; }); });
      var say = function () { var h = got.map(function (g) { return g === 0 ? top + ' × ' + c + ' = <b>' + top * c + '</b>' : bot + ' × ' + c + ' = <b>' + bot * c + '</b>'; }).join(' &nbsp;+&nbsp; ');
        if (got.length === 2) h += ' &nbsp;→&nbsp; <b>' + (top * c + bot * c) + '</b>'; rl.innerHTML = h; };
      rows.forEach(function (r) { r.onclick = function () { var g = +r.dataset.part; if (got.indexOf(g) >= 0) return; got.push(g);
        rows.forEach(function (x) { if (+x.dataset.part === g) x.classList.add('on'); }); STAGE.tone([[560 + got.length * 90, .05, .1, 'triangle']]); say(); }; });
      $('#actok').onclick = function () { if (!got.length) { PV.info('Tap a part first.'); return; } done(got.reduce(function (t, g) { return t + (g === 0 ? top : bot) * c; }, 0), $('#actok')); }; },
    minus: function (it, w, done) {   /* times 9 = times 10, less one group: the last row is the extra one; he taps it to take it away */
      var rows = $$('.tkrow'), last = rows[rows.length - 1], c = last.querySelectorAll('.tk,.tkb').length, R10 = rows.length, off = false,
        rl = actBox(w, R10 + ' × ' + c + ' = <b>' + R10 * c + '</b>. Tap the row to take away.');
      last.classList.add('tapme'); last.style.cssText += ';border-top:4px dashed #e0452b;padding-top:8px';
      last.onclick = function () { if (off) return; off = true; last.style.opacity = '.25'; last.style.textDecoration = 'line-through';
        Array.prototype.forEach.call(last.querySelectorAll('.tk'), function (t) { t.style.backgroundColor = '#c9b48e'; });
        rl.innerHTML = R10 + ' × ' + c + ' = ' + R10 * c + ' &nbsp;−&nbsp; ' + c + ' &nbsp;→&nbsp; <b>' + (R10 - 1) * c + '</b>'; STAGE.tone([[440, .05, .1, 'triangle'], [330, .05, .12, 'triangle']]); };
      $('#actok').onclick = function () { done(off ? (R10 - 1) * c : R10 * c, $('#actok')); }; },
    upto: function (it, w, done) {   /* divide as times backwards: count up by rows of it.k until the total is reached; the answer is how many rows */
      var rows = $$('.tkrow'), k = it.k, n = 0, rl = actBox(w, 'Tap to add a row of ' + k + '. Stop at ' + it.total + '.');
      rows.forEach(function (r) { r.style.opacity = '.3'; r.classList.add('tapme'); r.onclick = function () { if (n >= rows.length) return; var x = rows[n]; x.style.opacity = '1'; x.classList.add('on'); n++;
        var seq = []; for (var i = 1; i <= n; i++) seq.push(i * k); rl.innerHTML = seq.join(' → ') + ' &nbsp; <b>' + n + (n === 1 ? ' row' : ' rows') + '</b>'; STAGE.tone([[480 + n * 50, .05, .08, 'triangle']]); }; });
      $('#actok').onclick = function () { if (!n) { PV.info('Tap to add a row.'); return; } done(n, $('#actok')); }; },
    onerow: function (it, w, done) {   /* how many in each row: tap each counter in the top row */
      var r0 = $$('.tkrow')[0], n = 0, rl = actBox(w, 'Tap each one in the top row.');
      $$('.tkrow').forEach(function (r, i) { if (i) r.style.opacity = '.55'; });
      Array.prototype.forEach.call(r0.querySelectorAll('.tk,.tkb'), function (t, i) { t.classList.add('tapme'); t.dataset.or = i; t.style.cursor = 'pointer';
        t.onclick = function () { if (t.dataset.on) return; t.dataset.on = 1; n++; t.style.outline = '4px solid #2e7a3c'; t.style.outlineOffset = '2px';
          rl.innerHTML = '<b>' + n + '</b> in the row'; STAGE.tone([[520 + n * 50, .05, .08, 'triangle']]); }; });
      $('#actok').onclick = function () { if (!n) { PV.info('Tap the top row.'); return; } done(n, $('#actok')); }; },
    pieces: function (it, w, done) {   /* how many parts make the whole: tap each part */
      var n = 0, rl = actBox(w, 'Tap each part.'), ps = $$('.partshow [data-pi]');
      if (!ps.length) ps = $$('.partshow svg path, .partshow svg rect').filter(function (p) { return p.getAttribute('fill') && p.getAttribute('fill') !== 'none'; });
      ps.forEach(function (p, i) { p.dataset.pc = i; p.style.cursor = 'pointer';
        p.addEventListener('click', function () { if (p.dataset.on) return; p.dataset.on = 1; n++; p.setAttribute('fill', '#f2c14e');
          rl.innerHTML = '<b>' + n + '</b> ' + (n === 1 ? 'part' : 'parts'); STAGE.tone([[520 + n * 50, .05, .08, 'triangle']]); }); });
      $('#actok').onclick = function () { if (!n) { PV.info('Tap a part.'); return; } done(n, $('#actok')); }; },
    longer: function (it, w, done) {   /* how much longer: a line where the short ribbon ends; tap each inch of the long ribbon past it */
      var svg = $$('svg.ruler')[0], U = it.cm ? 76 / 2.54 : 76, x = function (v) { return 40 + v * U; }, n = 0, rl = actBox(w, 'Tap each inch past the line.');
      $$('svg.ruler').forEach(function (g) { g.appendChild(mk('line', { x1: x(it.b), x2: x(it.b), y1: 4, y2: 62, stroke: '#2c6aad', 'stroke-width': 4, 'stroke-dasharray': '7 5' })); });
      for (var v = it.b + 1; v <= it.a; v++) (function (v) { var r = mk('rect', { x: x(v - 1) + 3, y: 16, width: U - 6, height: 36, rx: 5, fill: 'rgba(255,255,255,0)', stroke: 'rgba(0,0,0,0)', 'stroke-width': 2, 'data-lg': v, style: 'cursor:pointer' });
        r.onclick = function () { if (r.dataset.on) return; r.dataset.on = 1; n++; r.setAttribute('fill', 'rgba(255,255,255,.6)'); r.setAttribute('stroke', '#3a2510');
          var t = mk('text', { x: x(v - 1) + U / 2, y: 44, 'font-size': 24, 'font-weight': 800, 'text-anchor': 'middle', fill: '#3a2510' }); t.textContent = n; svg.appendChild(t);
          rl.innerHTML = '<b>' + n + '</b> ' + (n === 1 ? 'inch' : 'inches') + ' longer'; STAGE.tone([[520 + n * 50, .05, .08, 'triangle']]); };
        svg.appendChild(r); })(v);
      $('#actok').onclick = function () { if (!n) { PV.info('Tap the red past the blue line.'); return; } done(n, $('#actok')); }; },
    scale: function (it, w, done) { var svg = $('svg.bars'), vb = svg.viewBox.baseVal, B = vb.height - 34, top = Math.round((B - 8) / 24), v = null, rl = actBox(w, 'Tap the line at the top of the bar.'),
        ln = mk('line', { x1: 34, x2: vb.width - 6, stroke: '#e0452b', 'stroke-width': 3, 'stroke-dasharray': '7 5', opacity: 0 }), tx = mk('text', { x: vb.width - 8, 'font-size': 16, 'font-weight': 800, 'text-anchor': 'end', fill: '#e0452b' });
      svg.appendChild(ln); svg.appendChild(tx);
      for (var k = 0; k <= top; k++) (function (k) { var y = B - k * 24, r = mk('rect', { x: 0, y: y - 12, width: vb.width, height: 24, fill: 'rgba(0,0,0,0)', 'data-lv': k, style: 'cursor:pointer' });
        r.onclick = function () { v = k; ln.setAttribute('y1', y); ln.setAttribute('y2', y); ln.setAttribute('opacity', 1); tx.setAttribute('y', y - 5); tx.textContent = k; rl.innerHTML = 'The line is at <b>' + k + '</b>.'; STAGE.tone([[500 + k * 30, .05, .08, 'triangle']]); };
        svg.appendChild(r); })(k);
      $('#actok').onclick = function () { if (v == null) { PV.info('Tap a line on the graph.'); return; } done(v, $('#actok')); }; }
  };
  /* o.neg: a minus key (Level 6 integers: it turns the sign on and off); o.dec: a point key (Level 6 decimals). Both off unless a lesson asks. */
  PV.signed = function (n) { return n < 0 ? '−' + (-n) : String(n); };
  PV.pad = function (host, onCheck, max, o) {
    var d = '', neg = false; max = max || 4; o = o || {};
    var draw = function () {
      var shown = d ? (max > 4 && d.indexOf('.') < 0 ? PV.fmt(d) : d) : '';
      host.innerHTML = '<div class="chartwrap"><div class="padbox' + (d.length > 7 ? ' long' : '') + '">' + ((neg ? '−' : '') + shown || '&nbsp;') + '</div><div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (k) { return '<button data-k="' + k + '">' + k + '</button>'; }).join('') +
        (o.neg ? '<button data-k="neg" aria-label="minus sign">−</button>' : '') + (o.dec ? '<button data-k="dot" aria-label="decimal point">.</button>' : '') +
        '<button data-k="del" aria-label="erase">⌫</button><button class="ck" data-k="ck">Check</button></div></div>';
      $$('[data-k]', host).forEach(function (b) { b.onclick = function () { var k = b.dataset.k;
        if (k === 'del') { if (d) d = d.slice(0, -1); else neg = false; draw(); return; }
        if (k === 'neg') { neg = !neg; draw(); return; }
        if (k === 'dot') { if (d.indexOf('.') < 0 && d.length < max) { d = (d || '0') + '.'; draw(); } return; }
        if (k === 'ck') { if (!d || d === '.') { PV.info('Type a number first.'); return; } var v = +d; onCheck(neg ? -v : v, b); return; }
        if (d.replace('.', '').length < max) { d = (d === '0' ? '' : d) + k; draw(); } }; });
    };
    draw(); PV.pad.on = host;   /* the newest pad on the screen takes the keyboard */
  };
  /* THE KEYBOARD (Meir QA 2026-12-22, seat PAD-KEYS): a real keyboard works the pad by pressing its own buttons, so touch, limits and checking
     stay exactly the same: 0-9 (and the number pad), Backspace or Delete = erase, Enter = Check, - and . only where the lesson shows those keys.
     Not while typing in a text box, and not with Ctrl/Alt/Cmd. */
  if (!PV.pad.keys) { PV.pad.keys = true; document.addEventListener('keydown', function (e) {
    var host = PV.pad.on; if (!host || !document.body.contains(host) || e.ctrlKey || e.altKey || e.metaKey) return;
    var t = e.target, tag = t && t.tagName; if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    var c = /^Numpad([0-9])$/.exec(e.code || ''), k = c ? c[1] : e.code === 'NumpadDecimal' ? '.' : e.key, want = /^[0-9]$/.test(k) ? k : k === 'Backspace' || k === 'Delete' ? 'del' : k === 'Enter' ? 'ck' : k === '-' || k === '−' ? 'neg' : k === '.' || k === ',' ? 'dot' : '';
    if (!want) return;   /* Enter is always Check, even on a focused pad button (preventDefault stops the browser pressing that button too) */
    var b = host.querySelector('[data-k="' + want + '"]'); if (!b || b.disabled || !b.offsetParent) return;
    e.preventDefault(); b.click(); b.classList.add('kb'); setTimeout(function () { b.classList.remove('kb'); }, 140);
  }); }

  /* EXPRESSIONS (kind expr): PV.X(o, a, b, p) makes a part (p = in ( )); PV.xval works it out; PV.xtxt writes it as text */
  PV.X = function (o, a, b, p) { return { o: o, a: a, b: b, p: p === 2 ? 2 : !!p }; };   /* p: true = ( ), 2 = [ ] (Grade 5 brackets) */
  PV.xval = function (t) { if (typeof t !== 'object') return t; var a = PV.xval(t.a), b = PV.xval(t.b); return t.o === '+' ? a + b : t.o === '−' ? a - b : t.o === '×' ? a * b : t.o === '^' ? Math.pow(a, b) : a / b; };
  PV.xtxt = function (t) { if (typeof t !== 'object') return t < 0 ? '(' + PV.signed(t) + ')' : PV.fmt(t); var s = t.o === '^' ? PV.xtxt(t.a) + '<sup>' + PV.xtxt(t.b) + '</sup>' : PV.xtxt(t.a) + ' ' + t.o + ' ' + PV.xtxt(t.b); return t.p ? (t.p === 2 ? '[' + s + ']' : '(' + s + ')') : s; };
  /* the "why" for a miss: name the place that slipped, in one short line */
  PV.whyNum = function (n, got) {
    if (n === got) return '';
    var a = PV.hto(n), b = PV.hto(got);
    for (var i = 0; i < 3; i++) if (a[i] !== b[i]) return 'Look at the ' + PV.PLACE[i] + '. There ' + (a[i] === 1 ? 'is <b>1</b>' : 'are <b>' + a[i] + '</b>') + '. The number is <b>' + n + '</b>.';
    return 'The number is <b>' + n + '</b>.';
  };
  PV.whyMat = function (n, v) {
    var a = PV.hto(n); for (var i = 0; i < 3; i++) if (v[i] !== a[i]) return 'You have ' + PV.nm(i, v[i]) + '. ' + n + ' needs <b>' + PV.nm(i, a[i]) + '</b>.';
    return '';
  };

  PV.whyCmp = function (a, b) {
    if (a > 999 || b > 999) { var A = String(a), B = String(b), sg2 = a > b ? '&gt;' : a < b ? '&lt;' : '=';
      if (A.length !== B.length) return PV.big(a > b ? a : b) + ' has more digits, so it is bigger. <b>' + PV.big(a) + ' ' + sg2 + ' ' + PV.big(b) + '</b>.';
      for (var q = 0; q < A.length; q++) if (A[q] !== B[q]) return 'Same until the ' + PV.PLACES10[10 - A.length + q] + ': ' + Math.max(+A[q], +B[q]) + ' is more than ' + Math.min(+A[q], +B[q]) + '. <b>' + PV.big(a) + ' ' + sg2 + ' ' + PV.big(b) + '</b>.';
      return 'Every place is the same. <b>' + PV.big(a) + ' = ' + PV.big(b) + '</b>.'; }
    var x = PV.hto(a), y = PV.hto(b), sg = a > b ? '&gt;' : a < b ? '&lt;' : '=';
    for (var i = 0; i < 3; i++) if (x[i] !== y[i]) return (i ? 'The ' + PV.PLACE.slice(0, i).join(' and ') + ' are the same. ' : '') + 'Look at the ' + PV.PLACE[i] + ': ' + Math.max(x[i], y[i]) + ' is more than ' + Math.min(x[i], y[i]) + '. So <b>' + a + ' ' + sg + ' ' + b + '</b>.';
    return 'Every place is the same. <b>' + a + ' = ' + b + '</b>.';
  };
  PV.whyOf = function (it, ans) {
    if (it.why) return it.why;
    if (it.kind === 'sign') return PV.whyCmp(it.a, it.b);
    if (it.kind === 'rank') return 'In order: ' + it.nums.slice().sort(function (x, y) { return x - y; }).join(' &lt; ') + '.';
    if (it.kind === 'build') return PV.whyMat(it.n, PV.hto(ans));
    if (it.kind === 'stretch') { var a = PV.hto(it.n); return it.n + ' = ' + [a[0] * 100, a[1] * 10, a[2]].filter(function (x) { return x; }).join(' + ') + '.'; }
    return PV.whyNum(it.n, ans);
  };
  /* feedback line */
  PV.fb = function (cls, html, speak) { var f = $('#fb'); if (!f) return; f.className = 'st-fb ' + cls; f.innerHTML = html; if (speak !== false) STAGE.speak(html);
    /* the message must be on the screen (audit 2026-12-20: on a 1366x768 Chromebook the red message of a spelling miss sat below the fold) */
    if (f.getBoundingClientRect && f.scrollIntoView) { var r = f.getBoundingClientRect(), vh = window.innerHeight || 768; if (r.bottom > vh || r.top < 0) f.scrollIntoView({ block: 'nearest' }); } };
  PV.info = function (html) { PV.fb('info', html); };
  /* CHIZUK (stage.js STAGE.praise): the cheer names what he did (the lesson's own pay line), and a miss opens with warm coaching.
     The voice says the cheer with it when the two are 12 words or fewer together, else only the lesson's own line (spoken lines stay short). */
  PV.nwords = function (h) { return String(h || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length; };   /* REV-M4 12-22: was PV.words, which wiped the number words above (PV.words(90) gave 1: 'Naftali wrote 1 thousand 1' in g4 pv5a, also g3 pv10k, g5 pv6a) */
  PV.GENERIC = /^\s*(yes|right|correct|exactly|good|nice|great|sharp|sharp eyes|good eye|that'?s it|you got it|nice work|well done|good job|right on)\s*[.!]*\s*$/i;   /* a lesson's pay line that only says "Right!": the shared cheer says it, varied */
  PV.cheer = function (line, pay) {
    if (PV.GENERIC.test(String(pay || '').replace(/<[^>]+>/g, ''))) pay = '';
    PV.fb('ok', line + (pay ? ' ' + pay : ''), false);
    STAGE.speak(!pay ? line : PV.nwords(line) + PV.nwords(pay) <= 12 ? line + ' ' + pay : pay);
  };
  PV.coach = function (line, why) {
    var f = $('#fb'); if (!line || !f) { PV.fb('no', why); return; }
    PV.fb('no', '<span class="st-coach">' + line + '</span>' + why, false);
    STAGE.speak(PV.nwords(line) + PV.nwords(why) <= 12 ? line + ' ' + why : why);
  };

  /* THE RUNNER: screens in order; a screen is {sec, label, run(next)} */
  /* L.hear (Level K-1, K1M 2026-12-18: a K boy cannot read yet): a choice with words gets its own small speaker; a tap on it only
     reads the choice aloud and never chooses (MISTAKES 45). Choices that are only numbers or pictures get none. */
  PV.hearBtn = function (html) { if (!PV.L || !PV.L.hear) return ''; var t = String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!/[A-Za-z]{2,}/.test(t)) return ''; return '<span class="pk-hear" role="button" tabindex="0" aria-label="Hear it" data-hear="' + t.replace(/"/g, '&quot;') + '">🔊</span>'; };
  PV.wireHear = function () { $$('.pk-hear').forEach(function (h) { h.onclick = function (e) { e.stopPropagation(); e.preventDefault(); STAGE.speak(h.dataset.hear); }; }); };
  PV.run = function (L) {
    var app = $('#app'), idx = 0, total = L.screens.length;
    PV.L = L;   /* the lesson (its `game` names the game half: PV.half) */
    /* THE GAME HALF (seat BLEND): every lesson loads the handoff and the plan once, here, never per lesson */
    [['HALF', '/games/half.js'], ['HALF_PLAN', '/stage/plan.js']].forEach(function (x) {
      if (window[x[0]] || document.querySelector('script[src*="' + x[1].slice(1) + '"]')) return;
      var t = document.createElement('script'); t.src = x[1]; document.head.appendChild(t); });
    PV.log = { practiceMiss: 0, checkA: null, checkB: null, product: [] };
    PV._shown = {};   /* FRESH CHECK (LOOK-FRESH 2026-12-23): every question he was shown or helped through (warm-up, I do, we do), so the check proves him on new ones */
    PV.show = function (sc, html) {
      /* the guide who speaks: his picture beside every instruction (unless the screen already shows a guide) */
      var gd = L.guide === undefined ? '/pics/core-f-cast-zaidy.webp' : L.guide;
      /* a real-object photo from the lesson's story beside the instruction on mid-lesson screens that show no picture of their own */
      var ph = L.photos || [];
      if (ph.length && !L.scene && /^(warm|learn|together|practice|build|mixed)$/.test(sc.sec) && html.indexOf('<img') < 0 && html.indexOf('st-cmd') >= 0) {
        /* photos with a key word show only on a screen whose words name it (no challah beside "kugel"); the others take turns */
        var words = (html.match(/<h1>([\s\S]*?)<\/h1>/) || ['', ''])[1] + ' ' + html.replace(/<[^>]+>/g, ' ');
        var keyed = ph.filter(function (x) { return x[2]; }), p = null;
        if (keyed.length) keyed.some(function (x) { return new RegExp('\\b' + x[2], 'i').test(words) && (p = x); });
        /* no keyed photo named on this screen: a plain story photo (no key word) takes its turn */
        var plain = ph.filter(function (x) { return !x[2]; });
        if (!p && plain.length) p = plain[(PV._ph = ((PV._ph || 0) + 1)) % plain.length];
        if (p) html = html.replace(/(<div class="st-cmd">[\s\S]*?<\/h1>)/, '$1<img class="st-photo" src="' + p[0] + '" alt="' + p[1] + '">');
      }
      if (gd && html.indexOf('class="guide"') < 0) html = html.replace('<div class="st-cmd">', '<div class="st-cmd"><img class="st-guide" src="' + gd + '" alt="">');
      /* a hint from PV.ask: open, or behind a Hint button (hints shrink across Together) */
      var hn = PV._hint; PV._hint = null;
      var hh = hn ? (hn.open ? '<p class="hintline">' + hn.text + '</p>' : '<p class="hintwrap"><button class="trade hintb" id="hintb">Hint</button><span class="hintline" id="hintt" hidden>' + hn.text + '</span></p>') : '';
      var inner = (idx === 0 && L.skill ? '<p class="skill">Today: ' + L.skill + '</p>' : '') + (idx === 0 && L.builds && !L.scene ? '<p class="builds">Builds on: ' + L.builds + '</p>' : '') + html + hh + '<div class="st-fb" id="fb" aria-live="polite"></div><div class="st-nav" id="nav"></div>';
      var scn = L.scene && L.scene.pic && html.indexOf(L.scene.pic) < 0 && !(L.scene.off && L.scene.off.test(sc.id || ''));
      app.innerHTML = STAGE.frame(sc.sec, sc.label, idx + 1, total) + (scn ? '<main class="st-card pv-sc' + (L.scene.tall ? ' tallsc' : '') + '"><div class="pv-scwrap">' + PV.sceneHtml() + '<div class="pv-task">' + inner + '</div></div></main>' : '<main class="st-card">' + inner + '</main>');
      STAGE.wire(); window.scrollTo(0, 0);
      var hb = $('#hintb'); if (hb) hb.onclick = function () { hb.hidden = true; $('#hintt').hidden = false; STAGE.speak(hn.text); };
      /* Meir 2026-12-24 01:07 ET: a screen's question (.pv-ask, a heading, never a choice) is read after its instruction, by itself and from the
         speaker; only its own words (its first line of text), never an answer shown inside it later */
      var h = $('.st-cmd h1'), qa = $('.pv-ask'), qt = qa ? String((qa.firstChild && qa.firstChild.nodeType === 3 ? qa.firstChild.textContent : qa.getAttribute('data-ask')) || '').trim() : '';
      if (qt) { var sb0 = $('.st-cmd .st-say'); if (sb0) sb0.setAttribute('data-say', (sb0.getAttribute('data-say') || '') + ' ' + qt); }
      if (h) setTimeout(function () { STAGE.speak(h.innerHTML + (qt ? ' ' + qt : '')); }, 200);
    };
    PV.next = function (label, cb) { var n = $('#nav'); n.innerHTML = '<button class="st-go" id="next">' + (label || 'Next') + '</button>'; $('#next').onclick = cb || function () { PV.go(); }; };   /* PV.go, so PV.reteach can step its own screens */
    var go = PV.go = function () { idx++; if (idx < total) start(); };
    var start = function () { var sc = L.screens[idx]; window.__pv = { idx: idx, id: sc.id }; sc.run(sc); };
    /* a lesson's own counter picture (num1: a real sock) in place of the round counters */
    PV.tok = function (src) { document.body.style.setProperty('--tok', 'url(' + (src || L.token) + ')'); };
    if (L.token) { document.body.classList.add('tok-pic'); PV.tok(); }
    STAGE.mount({ grower: L.grower, key: L.id });
    if (L.scene && !STAGE._sceneHook) { STAGE._sceneHook = true; var r0 = STAGE.right; STAGE.right = function () { r0.apply(STAGE, arguments); PV.sceneDraw(); }; }
    /* F-LOOP step 4: opened by a game on its own (game-kit.js, ?sendback=<mistake>): only "learn it again", then back to the game */
    var sb = /[?&]sendback=([^&]*)/.exec(location.search);
    if (sb && window.parent !== window) { var sk = /[?&]sbskill=([^&]*)/.exec(location.search), sl = /[?&]sbline=([^&]*)/.exec(location.search);
      PV.reteachFor({ mistake: decodeURIComponent(sb[1]), skill: sk ? decodeURIComponent(sk[1]) : '', line: sl ? decodeURIComponent(sl[1]).replace(/[<>]/g, '') : '' }, function () { try { window.parent.postMessage({ half: 'reteach-done' }, location.origin); } catch (e) {} }); return; }
    start();
  };

  /* SCENE MODE (HoS 2026-12-20, the scene is the lesson: LESSON-STAGE.md section 0, check S1). A lesson that passes
     PV.run({ scene: { pic, alt, grows, off } }) keeps one big story picture on every screen: beside the task on a wide screen,
     above it on a phone. Something in it grows with each first-try right answer (the grower, drawn inside the scene):
       grows: { pieces: [src, ...] (taken in turn), size: width in % of the scene, n: how many fit (default grower.slots),
                path: [[x0, y0], [x1, y1], sag] in % (pieces spread along it, sagging by `sag` in the middle) or at: [[x, y, turn], ...],
                side: true (every second piece seen from the side, as links of a chain) }
     off: a RegExp of screen ids that show no scene (a screen whose html already shows the scene picture never repeats it).
     The 'scene' item kind: he taps a place in the scene (it.spots [{x, y, w, h, src, label}] in %, it.ans the right index). */
  PV.growHtml = function () {
    var c = PV.L && PV.L.scene, g = c && c.grows, own = c && typeof c.draw === 'function' ? c.draw(!!PV._grewNow) : '';   /* c.draw(grew): a lesson's own drawing in the scene that grows with him (GR-FIX 2026-12-22, grammar: the note he writes); grew = a right answer just came */
    if (!g || !g.pieces) return own;
    var st = STAGE.state ? STAGE.state() : { filled: 0 }, n = g.n || (PV.L.grower && PV.L.grower.slots) || 20, k = Math.min(st.filled, n), h = '';
    for (var i = 0; i < k; i++) {
      var p = g.at && g.at[i] ? g.at[i] : (function () { var a = g.path[0], b = g.path[1], t = n > 1 ? i / (n - 1) : 0;
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + (g.path[2] || 0) * 4 * t * (1 - t), 0]; })();
      var tf = 'translate(-50%,-50%) rotate(' + (p[2] || 0) + 'deg)' + (g.side && i % 2 ? ' scaleX(.42)' : '');
      h += '<img class="pv-piece' + (i === k - 1 && PV._grewNow ? ' new' : '') + '" src="' + g.pieces[i % g.pieces.length] + '" alt="" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + (g.size || 6) + '%;transform:' + tf + '">';
    }
    return h + own;
  };
  PV.sceneHtml = function () {
    var c = PV.L.scene;
    return '<div class="pv-scene' + (c.tall ? ' tall' : '') + '" id="pvsc"><img class="pv-scene-bg" src="' + c.pic + '" alt="' + (c.alt || '') + '"><div class="pv-grow" id="pvgrow" aria-hidden="true">' + PV.growHtml() + '</div><div class="pv-spots" id="pvspots"></div></div>';
  };
  /* pieces of a task drawn in the scene itself (the 'scene' kind with it.op, and PV.sceneDemo): it.slots [[x, y], ...] in %,
     it.pieces [src for the first ten, src for the next ten, ...] (so he sees the ten), it.size in %. st = { n: pieces there, gone: {i: 1}, tap: '+'|'-'|'' } */
  PV.scenePieces = function (it, st) {
    var host = $('#pvspots'); if (!host) { $('.st-nav').insertAdjacentHTML('beforebegin', '<div class="pv-scene solo" id="pvsc"><img class="pv-scene-bg" src="' + (PV.L.scene || {}).pic + '" alt=""><div class="pv-spots" id="pvspots"></div></div>'); host = $('#pvspots'); }
    var h = it.underHtml || '';   /* it.underHtml: html drawn under the pieces (a tray, a shelf; seat L-K1 2026-12-20) */
    /* it.frame: every empty place shows as an outline, so he sees the row of 10 fill (HoS 2026-12-20: the picture is the math) */
    if (it.frame) for (var e = st.n; e < it.slots.length; e++) h += '<span class="pv-slot" style="left:' + it.slots[e][0] + '%;top:' + it.slots[e][1] + '%;width:' + (it.size || 5) + '%"></span>';
    var lastLive = -1; if (it.fromEnd) for (var j = 0; j < st.n; j++) if (!st.gone[j]) lastLive = j;   /* it.fromEnd: he takes the last one each time (the bottom bridge first) */
    for (var i = 0; i < st.n; i++) { var p = it.slots[i], tap = st.tap === '-' && i < it.a && (!it.fromEnd || i === lastLive) || st.tap === '+' && i >= it.a;
      h += '<button class="pv-pc' + (st.gone[i] ? ' gone' : '') + (i === st.fresh ? ' new' : '') + (tap ? ' tap' : '') + '" data-scp="' + i + '" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + (it.size || 5) + '%"' + (tap ? '' : ' tabindex="-1"') + ' aria-label="' + (it.pname || 'link') + ' ' + (i + 1) + '"><img src="' + it.pieces[p[2] != null ? p[2] : Math.floor(i / 10) % it.pieces.length] + '" alt=""></button>'; }   /* p[2]: this place's piece (two rows that match: a double) */
    if (st.tap === '+' && it.pile) h += '<button class="pv-pile" id="pvpile" style="left:' + it.pile.x + '%;top:' + it.pile.y + '%;width:' + (it.pile.w || 14) + '%' + (it.pile.half ? ';aspect-ratio:1' : '') + '" aria-label="' + (it.pile.label || 'add one') + '"><img src="' + it.pile.src + '" alt=""' + (it.pile.half ? ' style="object-fit:cover;object-position:' + it.pile.half + ' center"' : '') + '></button>';   /* pile.half 'left'|'right': one cell of a two-cell sheet */
    host.innerHTML = h;
  };
  /* "I do" in the scene: the guide does it, step by step (it.a pieces there, then each step puts or takes some, with its line) */
  /* "Watch me" in the scene (HoS 2026-12-20, the Why? lesson shape: "This one is MY turn. Just watch me."): it plays by itself, one short
     line at a time, the pieces moving in the picture; it.end names the button after it (e.g. 'Your turn! I will help'). it.tap: true keeps
     the old "Show me" tap before it plays. */
  /* keep the boxes drawn on the scene inside the picture: on a phone, part boxes can grow wider than their spot and run off an edge */
  PV.keepIn = function (host) {
    var el = host && host.querySelector('.pv-onsc'); if (!el) return;
    var fit = function () { el.style.marginLeft = '0px';
      /* FIX-ONSC-PHONE (2026-12-24): a letter box narrower than 22 px cannot be read (a long word on a phone): the strip widens to 92% of
         the picture, centred, so each letter gets room. Where the boxes already fit (every lesson at 1366) nothing changes. */
      var b0 = el.querySelector('.spbox:not(.chunk)'); if (b0 && !el.dataset.wide && host.getBoundingClientRect().width > 150 && b0.getBoundingClientRect().width > 0 && b0.getBoundingClientRect().width < 22) { el.dataset.wide = String(Math.round(b0.getBoundingClientRect().width)); el.style.left = '50%'; el.style.width = '92%'; }
      var pr = host.getBoundingClientRect(), bx = el.querySelectorAll('.spbox'), a = (bx[0] || el).getBoundingClientRect(), b = (bx[bx.length - 1] || el).getBoundingClientRect(), r = { left: a.left, right: b.right, width: b.right - a.left }, d = 0;
      if (r.width > pr.width - 8) d = (pr.left + pr.width / 2) - (r.left + r.width / 2);
      else if (r.left < pr.left + 4) d = pr.left + 4 - r.left; else if (r.right > pr.right - 4) d = pr.right - 4 - r.right;
      if (d) el.style.marginLeft = (d * 2) + 'px'; };   /* translate(-50%) halves a margin-left shift, so move by 2d */
    fit(); if (window.ResizeObserver) { var ro = new ResizeObserver(fit); [].forEach.call(el.querySelectorAll('.spbox'), function (b) { ro.observe(b); }); }
  };
  /* "Watch me" with the lesson's own model, on the scene (L23-G3 2026-12-22, TEACH-PRACTICE-DEEPEN 1b; review l23g3-s1-fresh3: the teach
     screens were word lists beside a still drawing). It draws the item as a question would (its board on the picture), then plays
     `moves` by itself, one short line each: { line, sel (a button of the model to press), times (press it n times), mark (a button to
     light up, never pressed: the answer he will tap), wait (ms) }. Nothing he taps counts and nothing is paid; it never presses a button
     that checks. It ends 'Your turn! I will help' (or it.end) and goes to done (default PV.go). */
  /* PV.keep(I, val): what he made, kept for the grower (review l23g3-s1-fresh3: "the grower is a counter, not the math").
     Wraps each generator in I so a right answer pushes val(item) (a short label) on the list it returns; draw() shows the list on the pieces. */
  PV.keep = function (I, val) { var L = []; Object.keys(I).forEach(function (k) { var g = I[k]; if (typeof g !== 'function') return;
    I[k] = function () { var it = g.apply(null, arguments); if (it && typeof it === 'object' && !it.onRight) { var v = val(it); if (v != null && v !== '') it.onRight = function () { L.push(String(v)); }; } return it; }; }); return L; };
  PV.keepTag = 'display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap;font:900 clamp(7px,.85vw,12px)/1 system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000;';
  PV.playDemo = function (sc, title, it, moves, done) {
    var d = {}; for (var k0 in it) d[k0] = it[k0]; d.say = title; d.hint = null; d.pay = ''; d.onRight = null; PV.nextHint = null;
    PV.ask(sc, d, 'learn', function () {});
    document.body.classList.add('pv-demoing');
    var cmd = document.querySelector('.st-cmd');
    if (cmd) { cmd.insertAdjacentHTML('beforebegin', '<p class="demo-mine">My turn. Just watch.</p>'); cmd.insertAdjacentHTML('afterend', '<ol class="demo" id="dmo"></ol>'); }
    var nav = $('#nav'); if (nav) nav.innerHTML = '';
    var k = 0, press = function (sel) { var el = sel && document.querySelector(sel); if (!el) return; if (el.click) el.click(); else el.dispatchEvent(new MouseEvent('click', { bubbles: true })); };   /* SVG corners have no .click() */
    var step = function () {
      if (k >= moves.length) { var rl0 = $('#rl'); if (rl0) rl0.innerHTML = ''; document.body.classList.remove('pv-demoing'); [].forEach.call(document.querySelectorAll('.pv-task button,#pvspots button'), function (b) { if (!b.closest('#nav')) b.disabled = true; }); ['dlk', 'trk', 'hsk', 'fak', 'shk', 'mkc', 'dck', 'actok', 'flk', 'fck', 'agk', 'hck', 'matck', 'fbk', 'plk'].forEach(function (id) { var b = document.getElementById(id); if (b) b.style.visibility = 'hidden'; });
        [].forEach.call(document.querySelectorAll('.pv-task .keys, .pv-task .bins, .pv-task .mat-act'), function (kp) { kp.style.display = 'none'; if (kp.parentNode && kp.parentNode.classList.contains('mat')) kp.parentNode.style.gridTemplateColumns = '1fr'; });   /* the demo is over: its pad is shut, so it goes; Your turn stays in view, and one gold button */
        PV.next(it.end || 'Your turn! I will help', function () { document.body.classList.remove('pv-demoing'); (done || PV.go)(); }); return; }
      var m = moves[k++], sels = [].concat(m.sel || []), n = m.times || sels.length, q = 0, dmo = $('#dmo');   /* sel: one button (pressed `times` times) or a list pressed in turn */
      if (dmo && m.line) { var lis = dmo.children; for (var o = 0; o < lis.length - 1; o++) lis[o].classList.add('old');   /* two lines at a time: the work stays in sight at 1366 x 768 */
        dmo.insertAdjacentHTML('beforeend', '<li value="' + (lis.length + 1) + '">' + m.line + '</li>'); STAGE.speak(m.line.replace(/<[^>]+>/g, '')); }
      if (m.mark) { var mk = document.querySelector(m.mark); if (mk) mk.classList.add('demo-mark'); }
      var one = function () { if (n-- > 0) { press(sels[Math.min(q++, sels.length - 1)]); setTimeout(one, 450); } else setTimeout(step, m.wait || 1400); };
      setTimeout(one, 500);
    };
    setTimeout(step, 700);
  };
  PV.sceneDemo = function (sc, title, it, steps, done) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var st = { n: it.a, gone: {}, tap: '' }, k = 0; PV.scenePieces(it, st);
    var step = function () {
      if (k >= steps.length) { PV.next(it.end || 'Next', done || function () { PV.go(); }); return; }
      var s = steps[k++], add = s.put || 0, take = s.take || 0, t = 0;
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); if (!(STAGE.skipOn && STAGE.skipOn())) STAGE.speak(s.line); var scr = window.__pv;
      var one = function () {
        if (add > 0) { st.n++; st.fresh = st.n - 1; add--; } else if (take > 0) { var live = []; for (var i = 0; i < st.n; i++) if (!st.gone[i]) live.push(i); st.gone[live[live.length - 1]] = 1; take--; }
        else { if (window.__pv === scr) STAGE.whenQuiet(step, 900); return; }   /* the next line waits until this one is said (COORD proof) */
        STAGE.tone([[520 + st.n * 25, .05, .08, 'triangle']]); PV.scenePieces(it, st); setTimeout(one, 420); };
      setTimeout(one, 700);
    };
    if (it.tap) PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
    else { $('#nav').innerHTML = ''; STAGE.whenQuiet(step, 600); }
  };
  /* a coordinate grid drawn over the scene picture (seat M2, g6-math quad7: the fair yard from above). o = { box: [x0, y0, x1, y1] in % of the
     scene (where the lines from min to max sit), min, max, pts: [[x, y, label]], pins: [[x, y, src]] (pictures standing on points),
     path: [[x, y], ...] (a walk, drawn as a dashed line), tap: true (each crossing can be tapped: data-pl="x,y") } */
  /* a grid on the picture whose cells would be under 22 px wide (a phone) is too small to tap or read: the plot kind and PV.gridDemo
     then draw the same grid (lines, pins, points) in the screen instead, full size (POOL-CHK-M58 2026-12-23: fn9, slope9, sys9 at 390 had 16 px cells) */
  PV.smallGrid = function (box, n) { var s = $('#pvspots'); if (!s || !box || !n) return false; var w = s.getBoundingClientRect().width; return w > 0 && w * (box[2] - box[0]) / 100 / n < 22; };
  PV.BIGBOX = [9, 3, 97, 91];
  PV.sceneGrid = function (o) {
    var lo = o.min, M = o.max, n = M - lo, cs = 30, W = n * cs, P = 16, X = function (v) { return (v - lo) * cs; }, Y = function (v) { return (M - v) * cs; },
      sg = function (v) { return v < 0 ? '−' + (-v) : String(v); }, b = o.box, fx = P / W * (b[2] - b[0]), fy = P / W * (b[3] - b[1]), h = '';
    /* o.panel (L68-REST 2026-12-22): a pale board under the grid, for a busy picture (the class scene of g5 cgrid6) */
    if (o.panel) h += '<rect x="0" y="0" width="' + W + '" height="' + W + '" rx="6" fill="rgba(255,250,235,.86)"/>';
    for (var i = lo; i <= M; i++) { var ax = i === 0, st = ax ? 'stroke="#2a1a08" stroke-width="3.2"' : o.panel ? 'stroke="rgba(120,80,40,.45)" stroke-width="1.4"' : 'stroke="rgba(255,255,255,.8)" stroke-width="1.4"';
      h += '<line x1="' + X(i) + '" y1="0" x2="' + X(i) + '" y2="' + W + '" ' + st + '/><line x1="0" y1="' + Y(i) + '" x2="' + W + '" y2="' + Y(i) + '" ' + st + '/>'; }
    var lab = function (x, y, t, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="12" font-weight="900" fill="#fff" stroke="#2a1a08" stroke-width="3" paint-order="stroke">' + t + '</text>'; };
    for (var j = lo; j <= M; j++) { if (j) h += lab(X(j), Y(0) + 15, sg(j), 'middle') + lab(X(0) - 5, Y(j) + 4, sg(j), 'end'); }
    h += lab(X(0) - 5, Y(0) + 15, '0', 'end');
    if (o.path && o.path.length > 1) h += '<polyline points="' + o.path.map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join(' ') + '" fill="none" stroke="#ffb000" stroke-width="5" stroke-dasharray="9 6" stroke-linecap="round"/>';
    /* o.paths (L68-REST, sys9): several solid lines, each its own colour (two lines and the point on both) */
    (o.paths || []).forEach(function (pp, k) { var pl = pp.map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join(' '), c = ['#1f6fb2', '#d9473b', '#2e8b3a'][k % 3];
      h += '<polyline points="' + pl + '" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><polyline points="' + pl + '" fill="none" stroke="' + c + '" stroke-width="4.5" stroke-linecap="round"/>'; });
    var ps = (o.pinSize || 1.9) * cs, TF = { flipx: 'scale(1,-1)', flipy: 'scale(-1,1)', half: 'rotate(180)', cw: 'rotate(90)', ccw: 'rotate(-90)' };
    /* q[3]: how the picture is turned, as words in order ('flipx', 'flipy', 'half', 'cw', 'ccw'); q[4]: see-through (the tile before the move) */
    (o.pins || []).forEach(function (q) { var cx = X(q[0]), cy = Y(q[1]), t = q[3] ? 'translate(' + cx + ' ' + cy + ') ' + q[3].split(' ').reverse().map(function (w) { return TF[w] || ''; }).join(' ') + ' translate(' + (-cx) + ' ' + (-cy) + ')' : '';
      h += '<image href="' + q[2] + '" x="' + (cx - ps / 2) + '" y="' + (cy - ps / 2) + '" width="' + ps + '" height="' + ps + '"' + (t ? ' transform="' + t + '"' : '') + (q[4] ? ' opacity="' + q[4] + '"' : '') + '/>'; });
    (o.pts || []).forEach(function (q) { h += '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="7" fill="#d9473b" stroke="#fff" stroke-width="2.5"/>' + (q[2] ? lab(X(q[0]) + 10, Y(q[1]) - 9, q[2], 'start') : ''); });
    /* each crossing owns the whole cell around it (L68-REST 2026-12-22, fresh review: 14 px circles at 390), so a near tap lands on the nearest crossing */
    if (o.tap) for (var x = lo; x <= M; x++) for (var y = lo; y <= M; y++) h += '<rect data-pl="' + x + ',' + y + '" x="' + (X(x) - cs / 2) + '" y="' + (Y(y) - cs / 2) + '" width="' + cs + '" height="' + cs + '" fill="transparent" style="cursor:pointer"/>';
    return '<div class="pv-ongrid" style="left:' + (b[0] - fx) + '%;top:' + (b[1] - fy) + '%;width:' + (b[2] - b[0] + 2 * fx) + '%;height:' + (b[3] - b[1] + 2 * fy) + '%"><svg viewBox="' + (-P) + ' ' + (-P) + ' ' + (W + 2 * P) + ' ' + (W + 2 * P) + '" preserveAspectRatio="none" role="img" aria-label="a grid on the picture">' + h + '</svg></div>';
  };
  /* "I do" on a grid in the scene: base = { box, min, max, pinSize }; each step { line, pins, pts, path } shows, one after another */
  PV.gridDemo = function (sc, title, base, steps, done) {
    var big = PV.smallGrid(base.box, base.max - base.min);   /* a phone: the demo grid comes into the screen, full size (as the plot kind) */
    PV.show(sc, STAGE.say(title) + (big ? '<div class="pv-biggrid" id="pvgd"></div>' : '') + '<ol class="demo" id="dmo"></ol>');
    if (big && $('#pvspots')) $('#pvspots').innerHTML = '';
    var k = 0, show = function (o) { var g = {}; for (var p in base) g[p] = base[p]; ['pins', 'pts', 'path'].forEach(function (p) { if (o[p]) g[p] = o[p]; }); if (big) { g.box = PV.BIGBOX; g.panel = true; $('#pvgd').innerHTML = PV.sceneGrid(g); } else if ($('#pvspots')) $('#pvspots').innerHTML = PV.sceneGrid(g); };
    show(steps[0].start || {});
    var step = function () { if (k >= steps.length) { PV.next('Next', done || function () { PV.go(); }); return; } var o = steps[k++]; show(o);
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1600); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  PV.sceneDraw = function () { var g = $('#pvgrow'); if (!g) return; PV._grewNow = true; g.innerHTML = PV.growHtml(); PV._grewNow = false; };

  /* what a boy's answer made, in words, for a wrong move in a big moment ('' when the kind has nothing to show) */
  PV.resultOf = function (it, ans) {
    var unit = it.cm ? ' cm' : ' inches';
    switch (it.kind) {
      case 'tno': return ans ? 'You wrote ' + ans + '. It is ' + it.t + ' tens ' + it.o + ' ones.' : '';
      case 'nline': return ans ? 'You tapped ' + ans + '. It lands on ' + (it.from + it.by) + '.' : '';
      case 'tenf': return typeof ans === 'number' ? 'You wrote ' + ans + '. It is ' + it.n + '.' : '';
      case 'discs': return 'You made ' + PV.fmt(ans) + '. The order is ' + PV.fmt(it.n) + '.';
      case 'area': return typeof ans === 'number' ? 'You got ' + PV.fmt(ans) + '.' : '';
      case 'col': return typeof ans === 'number' ? 'You got ' + PV.fmt(ans) + '.' : '';
      case 'build': return it.est ? 'You built ' + ans + '. The estimate is ' + it.n + '.' : 'You packed ' + ans + '. The order is ' + it.n + '.';
      case 'round': return it.v + ' is ' + Math.abs(it.v - ans) + ' from ' + ans + ', but ' + Math.abs(it.v - it.n) + ' from ' + it.n + '.';
      case 'deal': return ans && ans.length ? 'Your plates: ' + ans.join(', ') + '. ' + (ans.every(function (v) { return v === ans[0]; }) ? '' : 'Not fair yet.') : '';
      case 'two': return typeof ans === 'number' ? (ans === it.n ? '' : 'You got ' + ans + '. Step 1 makes ' + it.r1 + '.') : 'The sign ' + ans + ' does not fit that step.';
      case 'hchart': return it.res || '';
      case 'fline': return it.res || '';
      case 'fbar': return it.res || '';
      case 'trays': return it.res || '';
      case 'fcmp': return typeof ans === 'string' ? it.a1 + '/' + it.b1 + ' ' + ans + ' ' + it.a2 + '/' + it.b2 + ' does not match the pans.' : '';
      case 'fcut': return it.res || '';
      case 'atile': return it.res || '';
      case 'group': return typeof ans === 'number' ? 'You filled ' + ans + (ans === 1 ? ' bag' : ' bags') + '.' : '';
      case 'pad': if (it.act === 'upto' && typeof ans === 'number') return ans + ' rows of ' + it.k + ' make ' + ans * it.k + '. We need ' + it.total + '.';
        return it.act && typeof ans === 'number' ? 'That makes ' + ans + '. We need ' + it.n + '.' : '';
      case 'findall': if (!ans || !ans.length) return '';
        var val = function (x) { var m = String(x).match(/^(\d+) × (\d+)$/); return m ? +m[1] * +m[2] : null; };
        var bad = ans.filter(function (x) { return it.find.indexOf(x) < 0; }).map(function (x) { var v = val(x); return v == null ? x + ' does not fit' : x + ' = ' + v; }),
          miss = it.find.filter(function (f) { return ans.indexOf(f) < 0; });
        return (bad.length ? bad.join(', ') + '. ' : '') + (miss.length ? 'You missed ' + miss.join(', ') + '.' : '');
      case 'pay': return 'Your coins make ' + PV.csum(String(ans).split('')) + '¢. We need ' + it.n + '¢.';
      case 'tset': case 'tread': return 'Your clock says ' + ans + '.';
      case 'rmeas': if (window.__rdrag && window.__rdrag.o !== window.__rdrag.a) return 'The ruler\'s 0 was not at the start.'; /* falls through */
      case 'rcut': return typeof ans === 'number' ? 'That makes ' + ans + unit + '. We need ' + it.n + unit + '.' : '';
      case 'arr': var rc = String(ans).split('x'); return rc[0] + ' rows of ' + rc[1] + ' make ' + (rc[0] * rc[1]) + '. We need ' + it.r + ' rows of ' + it.c + '.';
      case 'stretch': var t = (ans || []).reduce(function (a, x) { return a + (+x || 0); }, 0); return t ? 'Your slip adds up to ' + t + '. The order is ' + it.n + '.' : '';
      case 'make': return 'You made ' + ans + '.';
      case 'spell': return typeof ans === 'string' ? 'You spelled <b>' + ans + '</b>.' : '';
      case 'sort': return '';
      case 'wbuild': return typeof ans === 'string' ? 'You built: ' + ans : '';
      case 'shade': return 'You shaded ' + ans + (ans === 1 ? ' part.' : ' parts.');
      default: return '';
    }
  };
  /* ONE ITEM, asked on screen. it: {kind, ...}; mode: 'learn' (feedback + pay), 'check' (quiet). done(right, it, answer) */
  /* a number line from lo to the target with the hops made so far (+10 arcs high and orange, +1 arcs low and blue) and a red dot at "at" */
  /* a fraction bar (tray) cut in d pieces with the first a shaded: plain pieces, no picture drawn */
  PV.fbarH = function (d, a) { var h = ''; for (var k = 1; k <= d; k++) h += '<span class="fbp' + (k <= a ? ' on' : '') + '"></span>'; return h; };
  PV.hopline = function (lo, to, at, hops) {
    var hi = Math.max(to, at), W = 1000, x = function (v) { return 30 + (v - lo) / Math.max(1, hi - lo) * (W - 60); }, arcs = '', p = lo, marks = [lo, to];
    hops.forEach(function (h) { var x1 = x(p), x2 = x(p + h), big = h >= 10; arcs += '<path d="M' + x1 + ' 70 Q' + (x1 + x2) / 2 + ' ' + (big ? 6 : 38) + ' ' + x2 + ' 70" fill="none" stroke="' + (big ? '#d9822b' : '#4a8fd8') + '" stroke-width="4"/><text x="' + (x1 + x2) / 2 + '" y="' + (big ? 26 : 50) + '" font-size="' + (big ? 20 : 15) + '" text-anchor="middle" font-weight="800">+' + h + '</text>'; p += h; if ((h > 1 || p % 10 === 0) && marks.indexOf(p) < 0) marks.push(p); });
    if (marks.indexOf(at) < 0) marks.push(at);
    return '<svg viewBox="0 0 ' + W + ' 110" class="hopline" role="img" aria-label="number line from ' + lo + ' to ' + to + '"><line x1="20" y1="70" x2="' + (W - 20) + '" y2="70" stroke="#3a2400" stroke-width="4"/>' + arcs +
      marks.map(function (v) { return '<line x1="' + x(v) + '" y1="60" x2="' + x(v) + '" y2="80" stroke="#3a2400" stroke-width="4"/><text x="' + x(v) + '" y="104" font-size="' + (v === lo || v === to ? 24 : 18) + '" font-weight="800" text-anchor="middle" fill="' + (v === to ? '#2e7a3c' : '#3a2400') + '">' + v + '</text>'; }).join('') +
      '<circle cx="' + x(at) + '" cy="70" r="11" fill="#e0452b"/></svg>';
  };
  /* coins: real coin photos (art/pics/g2m-coin-*.webp, Pixabay) with a small value tag; q 25, d 10, n 5, p 1 */
  PV.CV = { q: 25, d: 10, n: 5, p: 1 }; PV.CN = { q: 'quarter', d: 'dime', n: 'nickel', p: 'penny' };
  PV.coin = function (c, attr) { return '<button class="coin c-' + c + '" ' + (attr || '') + ' aria-label="' + PV.CN[c] + ', ' + PV.CV[c] + ' cents"><span>' + PV.CV[c] + '¢</span></button>'; };
  PV.csum = function (cs) { return cs.reduce(function (t, c) { return t + PV.CV[c]; }, 0); };
  PV.fewest = function (n) { var out = []; ['q', 'd', 'n', 'p'].forEach(function (c) { while (n >= PV.CV[c]) { out.push(c); n -= PV.CV[c]; } }); return out; };
  /* the why for any add or take away within 1,000, column by column, with the boy's own digits */
  PV.whyAdd = function (a, b) { var A = PV.hto(a), B = PV.hto(b), c = 0, out = [], nm = ['Hundreds', 'Tens', 'Ones'], i, t;
    for (i = 2; i >= 0; i--) { t = A[i] + B[i] + c; if (A[i] || B[i] || c) out.push(nm[i] + ': ' + (c ? '1 + ' : '') + A[i] + ' + ' + B[i] + ' = ' + t + (t > 9 ? ', trade' : '')); c = t > 9 ? 1 : 0; }
    return out.join('. ') + '. <b>' + (a + b) + '</b>.'; };
  PV.whySub = function (a, b) { var A = PV.hto(a), B = PV.hto(b), out = [], nm = ['Hundreds', 'Tens', 'Ones'], i, j;
    for (i = 2; i >= 0; i--) { if (A[i] < B[i]) { for (j = i - 1; j >= 0 && A[j] === 0; j--) ; if (j < 0) break; A[j]--; for (var k = j + 1; k < i; k++) A[k] = 9; A[i] += 10; out.push(nm[i] + ': not enough, break' + (i - j > 1 ? ' across the 0' : '')); }
      if (A[i] || B[i] || i === 2) out.push(nm[i] + ': ' + A[i] + ' − ' + B[i] + ' = ' + (A[i] - B[i])); }
    return out.join('. ') + '. <b>' + (a - b) + '</b>.'; };
  /* a clock face (the math model for time, like the number line): hour hand moves with the minutes; ring = minute labels by 5s */
  PV.clock = function (h, m, opt) { opt = opt || {}; var c = 110, out = '<svg viewBox="0 0 220 220" class="clock" role="img" aria-label="a clock"><circle cx="110" cy="110" r="104" fill="#fffdf5" stroke="#3a2400" stroke-width="6"/>', i, a;
    for (i = 0; i < 60; i++) { a = i * Math.PI / 30; var r1 = i % 5 ? 94 : 88; out += '<line x1="' + (c + r1 * Math.sin(a)) + '" y1="' + (c - r1 * Math.cos(a)) + '" x2="' + (c + 99 * Math.sin(a)) + '" y2="' + (c - 99 * Math.cos(a)) + '" stroke="#3a2400" stroke-width="' + (i % 5 ? 1.5 : 3.5) + '"/>'; }
    for (i = 1; i <= 12; i++) { a = i * Math.PI / 6; out += '<text x="' + (c + 72 * Math.sin(a)) + '" y="' + (c - 72 * Math.cos(a) + 8) + '" font-size="22" font-weight="800" text-anchor="middle" fill="#3a2400">' + i + '</text>';
      if (opt.ring) out += '<text x="' + (c + 118 * Math.sin(a)) + '" y="' + (c - 118 * Math.cos(a) + 5) + '" font-size="13" font-weight="800" text-anchor="middle" fill="#2c6aad">' + (i === 12 ? '00' : ('0' + i * 5).slice(-2)) + '</text>'; }
    var ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
    out += '<line x1="110" y1="110" x2="' + (c + 50 * Math.sin(ha)) + '" y2="' + (c - 50 * Math.cos(ha)) + '" stroke="#d9822b" stroke-width="9" stroke-linecap="round"/>';
    out += '<line x1="110" y1="110" x2="' + (c + 84 * Math.sin(ma)) + '" y2="' + (c - 84 * Math.cos(ma)) + '" stroke="#2c6aad" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="110" r="7" fill="#3a2400"/></svg>';
    return opt.ring ? '<div class="clockwrap ring">' + out + '</div>' : '<div class="clockwrap">' + out + '</div>'; };
  PV.tstr = function (h, m) { return h + ':' + ('0' + m).slice(-2); };
  /* a ruler 0-12 inches with a ribbon strip lying on it (the math model for length); tap=true makes the numbers buttons */
  PV.ruler = function (start, len, opt) { opt = opt || {}; var W = 1000, U = opt.cm ? 76 / 2.54 : 76, N = opt.cm ? 30 : 12, SUB = opt.cm ? 2 : 4, x = function (v) { return 40 + v * U; }, out = '<svg viewBox="0 0 ' + W + ' 150" class="ruler" role="img" aria-label="a ruler">';
    if (len > 0) out += '<rect x="' + x(start) + '" y="14" width="' + (len * U) + '" height="40" rx="6" fill="' + (opt.color || '#c0392b') + '"/><rect x="' + x(start) + '" y="14" width="' + (len * U) + '" height="10" rx="5" fill="rgba(255,255,255,.25)"/>';
    out += '<rect x="20" y="64" width="960" height="78" rx="10" fill="#f6d27a" stroke="#a67400" stroke-width="3"/>';
    for (var i = 0; i <= N * SUB; i++) { var v = i / SUB, h = i % SUB ? (opt.cm ? 14 : (i % 2 ? 12 : 20)) : 32; out += '<line x1="' + x(v) + '" y1="64" x2="' + x(v) + '" y2="' + (64 + h) + '" stroke="#3a2400" stroke-width="' + (i % SUB ? 2 : 3) + '"/>'; }
    var fs = opt.cm ? 17 : 26, hw = opt.cm ? 14 : 24;
    for (i = 0; i <= N; i++) out += opt.tap ? '<g class="rnum" data-rn="' + i + '"><rect x="' + (x(i) - hw) + '" y="98" width="' + (2 * hw) + '" height="40" rx="8" fill="rgba(0,0,0,0)"/><text x="' + x(i) + '" y="128" font-size="' + fs + '" font-weight="800" text-anchor="middle" fill="#3a2400">' + i + '</text></g>'
      : '<text x="' + x(i) + '" y="128" font-size="' + fs + '" font-weight="800" text-anchor="middle" fill="#3a2400">' + i + '</text>';
    if (opt.cm) out += '<text x="965" y="90" font-size="18" font-weight="800" text-anchor="end" fill="#a67400">cm</text>';
    /* a 30 cm ruler sits in a strip that scrolls sideways on a phone, so its numbers stay big enough to read */
    return opt.cm ? '<div class="rwrap">' + out + '</svg></div>' : out + '</svg>'; };
  /* a shape cut into parts (the math model for fractions): 'rect' strips or 'circle' slices; unequal cuts for "is it fair?" items */

  /* shapes: corner points in a 100x100 box; several looks for each count so he counts, not guesses by looks */
  PV.SHP = {
    tri: [[50, 8], [94, 90], [6, 90]], tri2: [[10, 20], [92, 60], [20, 92]], tri3: [[8, 88], [92, 88], [80, 14]],
    sq: [[12, 12], [88, 12], [88, 88], [12, 88]], rect: [[4, 28], [96, 28], [96, 74], [4, 74]], trap: [[30, 18], [70, 18], [96, 84], [4, 84]], kite: [[50, 6], [86, 40], [50, 96], [14, 40]],
    pent: [[50, 6], [94, 38], [78, 92], [22, 92], [6, 38]], pent2: [[10, 10], [90, 10], [90, 60], [50, 92], [10, 60]],
    hex: [[28, 8], [72, 8], [96, 50], [72, 92], [28, 92], [4, 50]], hex2: [[10, 10], [60, 10], [60, 45], [92, 45], [92, 90], [10, 90]]
  };
  PV.SN = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon' };
  PV.poly = function (pts, o) { o = o || {}; var m = o.marked || [], n = pts.length, h = '<svg class="poly" viewBox="-8 -8 116 116">';
    h += '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + (o.fill || '#fde7b0') + '" stroke="#3a2510" stroke-width="3" stroke-linejoin="round"/>';
    if (o.tap === 'side') pts.forEach(function (p, i) { var q = pts[(i + 1) % n], on = m.indexOf(i) >= 0, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      h += '<g data-tp="' + i + '" style="cursor:pointer"><line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + (on ? '#e0452b' : 'transparent') + '" stroke-width="' + (on ? 7 : 16) + '" stroke-linecap="round"/>' + PV.hit(p, q) +
        (on ? '<circle cx="' + mx + '" cy="' + my + '" r="8" fill="#e0452b"/><text x="' + mx + '" y="' + (my + 4) + '" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">' + (m.indexOf(i) + 1) + '</text>' : '') + '</g>'; });
    if (o.tap === 'corner') pts.forEach(function (p, i) { var on = m.indexOf(i) >= 0;
      h += '<g data-tp="' + i + '" style="cursor:pointer"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + (on ? '#2c6aad' : 'rgba(44,106,173,.12)') + '" stroke="#2c6aad" stroke-width="2"/>' +
        (on ? '<text x="' + p[0] + '" y="' + (p[1] + 4) + '" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">' + (m.indexOf(i) + 1) + '</text>' : '') + '</g>'; });
    return h + '</svg>'; };
  PV.hit = function (p, q) { var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * 9, ny = dx / L * 9;
    return '<polygon points="' + [[p[0] + nx, p[1] + ny], [q[0] + nx, q[1] + ny], [q[0] - nx, q[1] - ny], [p[0] - nx, p[1] - ny]].map(function (v) { return v.join(','); }).join(' ') + '" fill="rgba(0,0,0,0)"/>'; };
  PV.xseg = function (a, b, c, d) { var o = function (p, q, r) { var v = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return v > 0 ? 1 : v < 0 ? -1 : 0; };
    return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
  PV.line3 = function (a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) === 0; };

  /* graphs: picture graph (o.pic) or bar graph, scale 0..top; o.set makes cells tappable (data-bc="col,value"); o.vals may hold null for an empty bar */
  PV.COLS = ['#e0452b', '#2c6aad', '#3c9a5f', '#e0a030', '#8a5cc2'];
  PV.bars = function (cats, vals, o) { o = o || {}; var top = o.top || 10, cw = 70, ch = 24, L = 34, B = top * ch + 8, W = L + cats.length * cw + 10, h = '<svg class="bars" viewBox="0 0 ' + W + ' ' + (B + 34) + '">';
    for (var v = 0; v <= top; v++) { var y = B - v * ch; h += '<line x1="' + L + '" y1="' + y + '" x2="' + (W - 6) + '" y2="' + y + '" stroke="' + (v ? '#e6d8c0' : '#3a2510') + '" stroke-width="' + (v ? 1 : 2.5) + '"/>' + (o.pic ? '' : '<text x="' + (L - 6) + '" y="' + (y + 5) + '" font-size="13" text-anchor="end" fill="#5a4630" font-weight="700">' + v + '</text>'); }
    if (!o.pic) h += '<line x1="' + L + '" y1="' + (B - top * ch) + '" x2="' + L + '" y2="' + B + '" stroke="#3a2510" stroke-width="2.5"/>';
    cats.forEach(function (c, i) { var x = L + i * cw + 10, n = vals[i], col = PV.COLS[i % 5];
      if (n != null) { if (o.pic) for (var k = 0; k < n; k++) h += '<rect x="' + (x + 12) + '" y="' + (B - (k + 1) * ch + 3) + '" width="26" height="18" rx="9" fill="' + col + '" stroke="#3a2510" stroke-width="1.5"/>';
        else if (n > 0) h += '<rect x="' + (x + 2) + '" y="' + (B - n * ch) + '" width="' + (cw - 24) + '" height="' + (n * ch) + '" fill="' + col + '" stroke="#3a2510" stroke-width="1.5"/>'; }
      if (o.set) for (var v2 = 1; v2 <= top; v2++) h += '<rect data-bc="' + i + ',' + v2 + '" x="' + x + '" y="' + (B - v2 * ch) + '" width="' + (cw - 20) + '" height="' + ch + '" fill="rgba(0,0,0,0)" style="cursor:pointer"/>';
      h += '<text x="' + (x + 25) + '" y="' + (B + 22) + '" font-size="15" font-weight="800" text-anchor="middle" fill="#3a2510">' + c + '</text>'; });
    return h + '</svg>'; };
  PV.tally = function (n) { var h = '<svg class="tally" viewBox="0 0 ' + (Math.ceil(n / 5) * 46 + 4) + ' 40">';
    for (var i = 0; i < n; i++) { var g = Math.floor(i / 5), k = i % 5, x = g * 46 + 6 + k * 8;
      h += k < 4 ? '<line x1="' + x + '" y1="6" x2="' + x + '" y2="34" stroke="#3a2510" stroke-width="3" stroke-linecap="round"/>' : '<line x1="' + (g * 46 + 2) + '" y1="30" x2="' + (g * 46 + 36) + '" y2="10" stroke="#3a2510" stroke-width="3" stroke-linecap="round"/>'; }
    return h + '</svg>'; };

  /* counters: n round tokens; o.rows=2 shows them as pairs (two rows); o.r x o.c makes an array */
  PV.toks = function (n, o) { var h = ''; o = o || {};
    if (o.c) { for (var r = 0; r < o.r; r++) { h += '<div class="tkrow">'; for (var c = 0; c < o.c; c++) h += '<span class="tk"></span>'; h += '</div>'; } return '<div class="tkarr' + (o.c > 6 || o.r > 6 ? ' sm' : '') + '">' + h + '</div>'; }
    if (o.rows === 2) { var top = Math.ceil(n / 2); h = '<div class="tkrow">'; for (var i = 0; i < top; i++) h += '<span class="tk"></span>'; h += '</div><div class="tkrow">'; for (var j = 0; j < n - top; j++) h += '<span class="tk"></span>'; return '<div class="tkarr">' + h + '</div></div>'; }
    for (var k = 0; k < n; k++) h += '<span class="tk"></span>'; return '<div class="tkwrap">' + h + '</div>'; };
  /* rule 12 (no question that counts has 2 choices), seat 2L: odd or even with 3 choices. PV.oe(n): the right choice names the pairs; one decoy flips odd and even,
     one miscounts the pairs (keep: true; the order is shuffled here). PV.oeAll(want, must, lo, hi): "tap every odd (even) number" from 6 cards that hold must. */
  PV.oe = function (n) { var p = Math.floor(n / 2), odd = n % 2 === 1, t = function (k, od) { return od ? 'Odd: ' + k + ' pairs and 1 left' : 'Even: ' + k + ' pairs'; };
    var o = [t(p, odd), t(p, !odd), t(p > 1 && Math.random() < .5 ? p - 1 : p + 1, odd)], ix = [0, 1, 2].sort(function () { return Math.random() - .5; });
    return { opts: ix.map(function (i) { return o[i]; }), right: ix.indexOf(0), keep: true, n: t(p, odd) }; };
  PV.oeAll = function (want, must, lo, hi) { var odd = want === 'odd', ok = function (x) { return (x % 2 === 1) === odd; }, c = [must], k = 0;
    var nOk = 2 + Math.floor(Math.random() * 2) - (ok(must) ? 1 : 0);
    while (c.length < 6 && k++ < 500) { var x = lo + Math.floor(Math.random() * (hi - lo + 1)), need = c.filter(ok).length < nOk + (ok(must) ? 1 : 0); if (c.indexOf(x) < 0 && ok(x) === need) c.push(x); }
    c.sort(function () { return Math.random() - .5; }); var f = c.filter(ok);
    return { kind: 'findall', say: 'Tap every <em>' + want + '</em> number.', cards: c.map(String), find: f.map(String), n: f.join(', '), short: want + ' ' + c.join(','),
      why: 'Look at the ones digit. ' + (odd ? '1, 3, 5, 7, 9 are odd' : '0, 2, 4, 6, 8 are even') + '. ' + (odd ? 'Odd' : 'Even') + ': <b>' + f.join(', ') + '</b>.' }; };
  PV.part = function (shape, n, o) { o = o || {}; var sh = o.shaded || [], fill = function (i) { return sh.indexOf(i) >= 0 ? (o.color || '#e0a030') : '#fffdf5'; }, att = function (i) { return o.tap ? ' data-pt="' + i + '" style="cursor:pointer"' : ''; },
      w = o.unequal ? (n === 2 ? [.68, .32] : n === 3 ? [.5, .3, .2] : [.4, .3, .18, .12]) : null, out, i, a0 = 0;
    if (shape === 'rect') { out = '<svg viewBox="0 0 320 200" class="part" role="img" aria-label="a tray cut into ' + n + ' parts">'; var x = 10;
      for (i = 0; i < n; i++) { var pw = 300 * (w ? w[i] : 1 / n); out += '<rect x="' + x + '" y="10" width="' + pw + '" height="180" fill="' + fill(i) + '" stroke="#3a2400" stroke-width="4"' + att(i) + '/>'; x += pw; }
      return out + '</svg>'; }
    out = '<svg viewBox="0 0 220 220" class="part" role="img" aria-label="a round cake cut into ' + n + ' parts">';
    if (n === 1) return out + '<circle cx="110" cy="110" r="100" fill="' + fill(0) + '" stroke="#3a2400" stroke-width="4"' + att(0) + '/></svg>';
    for (i = 0; i < n; i++) { var da = 2 * Math.PI * (w ? w[i] : 1 / n), a1 = a0 + da, big = da > Math.PI ? 1 : 0;
      out += '<path d="M110 110 L' + (110 + 100 * Math.sin(a0)) + ' ' + (110 - 100 * Math.cos(a0)) + ' A100 100 0 ' + big + ' 1 ' + (110 + 100 * Math.sin(a1)) + ' ' + (110 - 100 * Math.cos(a1)) + ' Z" fill="' + fill(i) + '" stroke="#3a2400" stroke-width="4"' + att(i) + '/>'; a0 = a1; }
    return out + '</svg>'; };
  /* letter tiles for a spelling item: the word's letters + 3 decoys (other short vowels first), shuffled */
  /* GRAMMAR: a sentence as tokens (words and the marks . ? ! ,), and tokens back into a sentence */
  PV.WTOK = /[A-Za-z0-9'\u2019]+|[.?!,]/g;
  PV.wjoin = function (t) { return t.reduce(function (s, x, i) { return s + (i && !/^[.?!,]$/.test(x) ? ' ' : '') + x; }, ''); };
  PV.shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  PV.tilesFor = function (w) {
    var t = w.split(''), V = 'aeiou'.split('').filter(function (v) { return w.indexOf(v) < 0; }), C = 'bdgmnprst'.split('').filter(function (c) { return w.indexOf(c) < 0; });
    t.push(V[Math.floor(Math.random() * V.length)]); t.push(V.filter(function (v) { return t.indexOf(v) < 0; })[0] || 'e'); t.push(C[Math.floor(Math.random() * C.length)]);
    for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; }
    return t;
  };
  PV.FN = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'] };
  /* PV.toBoard(box, sels): move parts of a task onto a board drawn in the scene picture (L23-G3 2026-12-22, check S1: the model he works
     on is in the story's place). box = [x0, y0, x1, y1] in % of the scene; a board low in the picture grows upward, so its min-height
     never runs off the bottom. No scene panel on this screen: nothing moves. */
  PV.BOARDSEL = { fline: '#fl', fbar: '.fbars', trays: '#trs', fcmp: '#fcb', fcut: '.fbars', deal: ['#pile', '#pls'] };   /* the model of each kind that goes onto the board */
  PV.toBoard = function (box, sels) { var host = $('#pvspots'); if (!host) return false;
    host.innerHTML = '<div class="pv-rboard" style="left:' + box[0] + '%;' + (box[3] > 60 ? 'bottom:' + (100 - box[3]) : 'top:' + box[1]) + '%;width:' + (box[2] - box[0]) + '%;min-height:max(var(--rbmin,128px),' + (box[3] - box[1]) + '%);max-height:100%"></div>';   /* grows with what is on it (three trays), never past the picture */
    var bd = $('#pvspots .pv-rboard'); sels.forEach(function (q) { var el = $(q); if (el) bd.appendChild(el); }); if ($('#pvsc')) $('#pvsc').classList.add('asking'); return true; };
  PV.ask = function (sc, it, mode, done, extra) {
    if (it.then && done) { var done0 = done; done = function (ok, i0, ans) { if (!ok) { done0(false, it, ans); return; } var t = it.then; PV.ask(sc, t, mode, function (ok2, i2, a2) { done0(ok2, it, a2); }, extra); }; }   /* it.then: he shades or counts first, then answers (one item) */
    var quiet = mode === 'check'; if (it._retry) it._retry = 0; else STAGE.item(); STAGE.quiet(quiet); window.__ai = it; PV.inCheck = quiet;   /* a Together retry is the same item: his miss stays (no pay, no first-try count) */   /* PV.inCheck: a model drawn now shows no hint (no lit bin) */
    if (!quiet && sc && /^(warm|learn|together)$/.test(sc.sec) && PV._shown) { var qk = PV.qkey(it); if (qk) PV._shown[qk] = 1; }
    if (typeof it.keepDraw === 'function') setTimeout(it.keepDraw, 0);   /* a lesson's own picture stays in the scene during a question (L-23: the plates on the tray in What went wrong) */
    if (it.keepScene) setTimeout(function () { if ($('#pvspots')) PV.scenePieces(it.keepScene, { n: it.keepScene.a + (it.keepScene.op === '+' ? it.keepScene.b : 0), gone: {}, tap: '' }); }, 0);   /* it.keepScene: a follow-up question keeps the pieces he just put in the scene (num1: odd or even?) */
    if (it.sceneGrid) setTimeout(function () { if ($('#pvspots')) $('#pvspots').innerHTML = PV.sceneGrid(it.sceneGrid); }, 0);
    var bbox = it.box || (PV.L && PV.L.board); if (bbox && PV.BOARDSEL[it.kind] && !it.bare) setTimeout(function () { PV.toBoard(bbox, [].concat(PV.BOARDSEL[it.kind])); }, 0);   /* PV.run({ board: box }) puts every such model of the lesson on the board */   /* fraction models on a board in the scene (L23-G3 2026-12-22, check S1) */
    if (it.sceneHtml) setTimeout(function () { if ($('#pvspots')) $('#pvspots').innerHTML = typeof it.sceneHtml === 'function' ? it.sceneHtml() : it.sceneHtml; }, 0);   /* it.sceneHtml (seat L-68, int7a): a lesson's own model drawn on the scene for any kind of question */   /* it.sceneGrid (seat M2, quad7): the grid and its dots drawn on the scene for any kind of question */
    var nh = PV.nextHint; PV.nextHint = null;   /* a Together screen can set PV.nextHint = [text, behindButton] before it asks */
    if (nh && !it.hint) { it.hint = nh[0]; it.hintBtn = nh[1]; }
    PV._hint = (!quiet && it.hint && typeof it.hint === 'string') ? { text: it.hint, open: !it.hintBtn } : null;
    var head = (extra && extra.head) || '';
    var finish = function (ok, ans, el, why) {
      if (ok && typeof it.onRight === 'function') it.onRight(ans);   /* a lesson keeps what he made right (L23-G3 dec3: the prices he wrote go on the board) */
      if (quiet) { done(ok, it, ans); return; }
      if (ok) { STAGE.right(el, { what: it.cheerWhat }); PV.cheer(STAGE.cheerLine || 'Yes!', it.pay || ''); PV.lock(); PV.next('Next', function () { done(true, it, ans); }); }
      else if (sc && sc.sec === 'together' && !it._again) {   /* Together: the first miss is fixed by him; the answer and why come only after a second miss */
        it._again = 1; STAGE.wrong(el, { what: it.cheerWhat }); PV.coach('Not yet.', it.hint && typeof it.hint === 'string' ? it.hint : 'Look again.'); PV.lock(); PV.next('Try again', function () { it._retry = 1; PV.ask(sc, it, mode, done, extra); }); }
      else {
        /* in the big moment, a wrong move first shows what it made (you packed 142; your coins make 30¢), then how to fix it */
        var res = sc.sec === 'build' && it.why ? PV.resultOf(it, ans) : '';
        STAGE.wrong(el, { what: it.cheerWhat }); PV.coach(STAGE.cheerLine, (res ? '<b>' + res + '</b><br>' : '') + why); PV.lock(); PV.next('Next', function () { done(false, it, ans); }); }
    };
    var body = '';
    if (it.kind === 'scene' && it.op) {   /* he puts it.b pieces onto it.a (op '+': tap the pile) or takes it.b away (op '-': tap a piece), in the scene
       itself, then writes how many. In the check they are already put or taken, so he only writes (like tenf). */
      var st = { n: it.a + (quiet && it.op === '+' && !it.qleave ? it.b : 0), gone: {}, tap: quiet ? '' : it.op }, padOn = false;   /* it.qleave: the check leaves the empty places showing (the missing number) */
      if (quiet && it.op === '-') for (var q = it.a - it.b; q < it.a; q++) st.gone[q] = 1;
      var ngone = function () { return Object.keys(st.gone).length; }, put = function () { return st.n - it.a; };
      var line = function () { if (it.quietLine) return put() ? '' : (it.pile && it.pile.cue) || ''; return it.op === '+' ? (put() && !it.hideCount ? (it.step ? (put() / it.step) + ' ' + (it.gname || 'group') + (put() > it.step ? 's' : '') : it.upTo ? st.n + ' ' + (it.pname || 'piece') + 's' : it.a ? it.a + ' and ' + put() + ' more' : put() + ' ' + (it.pname || 'piece') + (put() > 1 ? 's' : '')) : (it.pile && it.pile.cue) || 'Tap the pile to put one.') : (ngone() ? it.a + ' take away ' + ngone() : 'Tap one to take it away.'); };
      PV.show(sc, head + STAGE.say((quiet && it.qsay) || it.say) + (it.show || '') + (it.cue && !quiet ? '<p class="tf-cue">' + it.cue + '</p>' : '') + '<div class="runline" id="rl"></div><div id="tfp" hidden></div>');
      var padUp = function () { if (padOn) return; if (quiet || (it.op === '+' && put() === it.b) || (it.op === '-' && ngone() === it.b)) { padOn = true; $('#tfp').hidden = false;
        /* the keypad comes with its question (fresh review L-23 2026-12-20: '13 eggs' over the keypad, when he must write the pairs) */
        var h1 = $('.st-cmd h1'), sb = $('.st-cmd .st-say'); if (!quiet && it.qsay && h1) { h1.innerHTML = it.qsay; if (sb) sb.setAttribute('data-say', String(it.qsay).replace(/<[^>]+>/g, '')); STAGE.speak && STAGE.speak(it.qsay); } } };
      var draw = function () { PV.scenePieces(it, st); $('#rl').innerHTML = quiet ? '' : line();
        var pl = $('#pvpile'); if (pl) pl.onclick = function () { if (put() >= it.b) { PV.info(it.hideCount ? 'Every place is full.' : it.upTo ? 'That makes ' + st.n + ' already.' : 'That is ' + it.b + ' more already.'); return; } var k0 = it.step || 1; while (k0-- > 0 && put() < it.b) { st.n++; st.fresh = st.n - 1; } STAGE.tone([[520 + st.n * 25, .05, .08, 'triangle']]); draw(); padUp(); };   /* it.step: one tap puts a whole group */
        $$('.pv-pc.tap').forEach(function (b) { b.onclick = function () { var i = +b.dataset.scp;
          if (it.op === '+') { st.n--; st.fresh = -1; }
          else if (st.gone[i]) delete st.gone[i]; else if (ngone() < it.b) st.gone[i] = 1; else { PV.info('You took away ' + it.b + ' already.'); return; }
          STAGE.tone([[700 - ngone() * 30, .05, .08, 'triangle']]); draw(); padUp(); }; }); };
      PV.pad($('#tfp'), function (val, el) { finish(val === it.n, val, el, it.why); }, 2);
      draw(); padUp();
      return;
    }
    /* A LESSON'S OWN ACT (M1 2026-12-20): it.draw(sc, head, finish, quiet) draws its own act (on the scene's #pvspots when there is
       one) and calls finish(ok, ans, el, why); it.auto(wrong) lets the test robot play it with real taps (it.drawn: 1). */
    if (typeof it.draw === 'function') { it.draw(sc, head, finish, quiet); return; }
    if (it.kind === 'scene') {   /* he taps the place in the scene (SCENE MODE above); without a scene panel the picture comes into the task */
      var spotH = function () { return it.spots.map(function (p, i) { return '<button class="pv-spot' + (p.src ? ' pic' : '') + '" data-sp="' + i + '" style="left:' + p.x + '%;top:' + p.y + '%;width:' + (p.w || 12) + '%;' + (p.h ? 'height:' + p.h + '%;' : '') + '" aria-label="' + (p.label || ('place ' + (i + 1))) + '">' + (p.src ? '<img src="' + p.src + '" alt="">' : '') + (p.label && !p.src ? '<b>' + p.label + '</b>' : '') + '</button>'; }).join(''); };
      PV.show(sc, head + STAGE.say(it.say));
      var host = $('#pvspots');
      if (!host) { $('.st-nav').insertAdjacentHTML('beforebegin', '<div class="pv-scene solo"><img class="pv-scene-bg" src="' + (it.pic || (PV.L.scene || {}).pic) + '" alt=""><div class="pv-spots" id="pvspots"></div></div>'); host = $('#pvspots'); }
      host.innerHTML = spotH(); $('#pvsc') && $('#pvsc').classList.add('asking');
      $$('.pv-spot').forEach(function (b) { b.onclick = function () { var i = +b.dataset.sp; b.classList.add('picked'); finish(i === it.ans, i, b, it.why); }; });
      return;
    }
    if (it.kind === 'build') {
      PV.show(sc, head + STAGE.say(it.say || ('Build <em>' + it.n + '</em>.')) + '<div id="w"></div>');
      PV.mat($('#w'), { counts: it.counts, hint: it.hint ? PV.hto(it.n) : null, bins: it.bins, trade: it.trade !== false, brk: it.brk, start: it.start }, function (v, el) {
        var val = v[0] * 100 + v[1] * 10 + v[2];
        if ((v[0] > 9 || v[1] > 9 || v[2] > 9) && val === it.n) { PV.info('Right amount! Now trade 10 for 1.'); return; }
        finish(val === it.n, val, el, it.why || PV.whyMat(it.n, v));
      });
      return;
    }
    if (it.kind === 'count') {   /* count coins: tap each coin to count on (not in the check), then write the total */
      var run = 0, seq = [];
      PV.show(sc, head + STAGE.say(it.say || 'How much money? Count on.') + '<div class="coins">' + it.coins.map(function (c, i) { return PV.coin(c, 'data-cc="' + i + '"'); }).join('') + '</div>' +
        '<div class="runline" id="rl">' + (quiet ? '' : 'Tap the biggest coin first.') + '</div><div id="w"></div>');
      if (!quiet) $$('[data-cc]').forEach(function (b) { b.onclick = function () { if (b.classList.contains('used')) return; b.classList.add('used'); run += PV.CV[it.coins[+b.dataset.cc]]; seq.push(run); $('#rl').innerHTML = seq.join(' → ') + '¢'; STAGE.tone([[520 + seq.length * 40, .05, .08, 'triangle']]); }; });
      PV.pad($('#w'), function (val, el) { finish(val === it.n, val, el, it.why); });
      return;
    }
    if (it.kind === 'tenf') {   /* Level 1 (seat 2L0): counters on ten frames. it.op '+': it.a red counters are there, he taps empty places to put it.b blue ones;
       '-': it.a red counters, he taps it.b of them to take them away; 'n': he counts it.a counters (tapping is his finger, not needed). Then he writes it.n.
       The keypad shows once he has put (or taken) it.b. In the check the counters are already placed or taken, so he only writes. it.cue: a short line over the frames */
      var op = it.op || 'n', ta = it.a, tb = it.b || 0, top = op === '+' ? ta + tb : ta, cells = it.cells || (top > 10 ? 20 : 10), put = quiet && op === '+' ? tb : 0,
        gone = {}, seen = 0, padOn = false;
      if (quiet && op === '-') for (var g = ta - tb; g < ta; g++) gone[g] = 1;
      var ngone = function () { return Object.keys(gone).length; };
      var line = function () { return op === '+' ? (put || !tb ? (ta ? ta + ' and ' + put + ' more' : String(put)) + (it.miss ? ' make ' + (ta + put) : '') : 'Tap a box to put one.') : op === '-' ? (ngone() ? ta + ' take away ' + ngone() : 'Tap one to take it away.') : (seen ? 'You counted ' + seen : 'Tap each one as you count.'); };
      var drawF = function () {
        var fr = '';
        for (var f = 0; f < cells / 10; f++) {
          fr += '<div class="tf-frame">';
          for (var c = f * 10; c < f * 10 + 10; c++) {
            var cls = c < ta ? (gone[c] ? 'tf-red tf-gone' : 'tf-red') : (op === '+' && c < ta + put ? 'tf-blue' : '');
            var tap = !quiet && ((op === '+' && c >= ta) || (op === '-' && c < ta) || (op === 'n' && c < ta));
            fr += '<button class="tf-cell ' + cls + (tap ? ' tap' : '') + '" data-tf="' + c + '"' + (tap ? '' : ' tabindex="-1"') + ' aria-label="place ' + (c + 1) + '">' + (op === 'n' && c < seen ? c + 1 : '') + '</button>';
          }
          fr += '</div>';
        }
        $('#tfw').innerHTML = fr; $('#rl').innerHTML = quiet ? '' : line();
        $$('.tf-cell.tap').forEach(function (b) { b.onclick = function () { var c = +b.dataset.tf;
          if (op === '+') { if (c < ta + put) put--; else if (put < tb) put++; else { PV.info(it.miss ? 'That makes ' + (ta + tb) + ' already.' : 'That is ' + tb + ' more already.'); return; } }
          if (op === '-') { if (gone[c]) delete gone[c]; else if (ngone() < tb) gone[c] = 1; else { PV.info('You took away ' + tb + ' already.'); return; } }
          if (op === 'n') { seen = Math.max(seen, c + 1); }
          STAGE.tone([[520 + c * 20, .05, .08, 'triangle']]); drawF(); padUp(); }; });
      };
      var padUp = function () { if (padOn) return; if (op === 'n' || quiet || (op === '+' && put === tb) || (op === '-' && ngone() === tb)) { padOn = true; $('#tfp').hidden = false; } };
      PV.show(sc, head + STAGE.say((quiet && it.qsay) || it.say || 'How many?') + (it.show || '') + (it.cue ? '<p class="tf-cue">' + it.cue + '</p>' : '') + '<div class="tf-wrap" id="tfw"></div><div class="runline" id="rl"></div><div id="tfp" hidden></div>');
      PV.pad($('#tfp'), function (val, el) { finish(val === it.n, val, el, it.why); }, 2);
      drawF(); padUp();
      return;
    }
    if (it.kind === 'scat') {   /* Level K (seat 2L0): it.pos = [[x%, y%], ...] counters in a line, a circle or scattered. He taps each one as he counts
       (it gets its number; a second tap does nothing), then writes how many. Tapping is his finger, not needed; the check shows them plain. */
      var seen2 = 0, mark = {};
      PV.show(sc, head + STAGE.say((quiet && it.qsay) || it.say || 'How many? Count them.') + (it.show || '') +
        '<div class="scbox" id="scb" style="position:relative;max-width:420px;aspect-ratio:4/3;margin:6px auto;background:#fff;border:3px solid #e8c873;border-radius:16px"></div>' +
        '<div class="runline" id="rl">' + (quiet ? '' : 'Tap each one as you count.') + '</div><div id="scp"></div>');
      var drawS = function () { $('#scb').innerHTML = it.pos.map(function (p, i) { return '<button data-sc="' + i + '" aria-label="counter ' + (i + 1) + '" style="position:absolute;left:' + p[0] + '%;top:' + p[1] + '%;width:' + (it.sz || 13) + '%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:none;padding:0;background:' + (mark[i] ? '#9aa7b5' : (it.color || '#d9452b')) + ';color:#fff;font:800 20px/1 inherit;cursor:pointer">' + (mark[i] || '') + '</button>'; }).join('');
        if (!quiet) $$('[data-sc]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.sc; if (mark[i]) return; mark[i] = ++seen2; STAGE.tone([[520 + seen2 * 25, .05, .08, 'triangle']]); drawS(); }; }); };
      drawS();
      PV.pad($('#scp'), function (val, el) { finish(val === it.n, val, el, it.why); }, 2);
      return;
    }
    if (it.kind === 'nline' && it.n == null) it.n = it.from + it.by;   /* the landing number, for the lesson's summary slip */
    if (it.kind === 'nline') {   /* Level 1 (seat 2L0): count on or back on a number line of 11 numbers. it.from is gold; he taps each number
       he lands on, one hop at a time (it.by hops; minus counts back). Tapping the start again, or skipping a number, is a miss. */
      var top = Math.max(it.from, it.from + it.by), bot = Math.min(it.from, it.from + it.by), lo = Math.max(it.neg ? -99 : 0, Math.min(bot - 2, top + 2 - 10)), nat = 0, hits = [];   /* it.neg (Level 6 integers): the strip goes below 0 */
      if (top > lo + 10) lo = top - 10;   /* a hop of 9 (17 − 9): keep the start on the strip */
      if (it.max != null && lo + 10 > it.max) lo = Math.max(0, it.max - 10);   /* it.max: the strip never shows a number past it (count back within 20) */
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="nl" id="nl"></div><div class="nlh">' + (quiet ? '' : 'Tap where each hop lands.') + '</div>');
      var drawL = function () { var h = ''; for (var v = lo; v < lo + 11; v++) { var hi = hits.indexOf(v);
          h += '<button class="nlb' + (v === it.from ? ' st' : '') + (hi >= 0 ? ' hit' : '') + '" data-nl="' + v + '"' + (hi >= 0 ? ' data-h="' + (hi + 1) + '"' : '') + ' aria-label="' + (v < 0 ? 'minus ' + (-v) : v) + '">' + PV.signed(v) + '</button>'; }
        $('#nl').innerHTML = h;
        $$('[data-nl]').forEach(function (b) { b.onclick = function () { var v = +b.dataset.nl, want = it.from + (it.by < 0 ? -1 : 1) * (nat + 1) * (it.step || 1);   /* it.step: each hop is that long (hops of 2, review L-23) */
          if (v !== want) { finish(false, String(v), b, it.why); return; }
          hits.push(v); nat++; STAGE.tone([[600 + nat * 80, .04, .06, 'triangle']]); drawL();
          if (nat * (it.step || 1) === Math.abs(it.by)) finish(true, String(v), $('[data-nl="' + v + '"]'), it.why); }; }); };
      drawL(); return;
    }
    if (it.kind === 'tno') {   /* Level 1 (seat 2L0): fill in the tens and the ones of it.t * 10 + it.o. Two boxes; he taps a box (the tens box is on first),
       types one digit, and the next box comes on; Check when both are filled. */
      var tv = [null, null], tat = 0;
      PV.show(sc, head + STAGE.say(it.say || 'Fill in the tens and ones.') + (it.show || '') + '<div class="tno" id="tno"></div><div class="keys tnk">' +
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (k) { return '<button class="key" data-tk="' + k + '">' + k + '</button>'; }).join('') + '<button class="ck" data-tk="ck">Check</button></div>');
      var drawN = function () { $('#tno').innerHTML = [0, 1].map(function (i) { return '<button class="tnb' + (tat === i ? ' on' : '') + '" data-tb="' + i + '" aria-label="' + ['tens', 'ones'][i] + ' box">' + (tv[i] == null ? '' : tv[i]) + '</button><span>' + ['tens', 'ones'][i] + '</span>'; }).join('');
        $$('[data-tb]').forEach(function (b) { b.onclick = function () { tat = +b.dataset.tb; drawN(); }; }); };
      $$('[data-tk]').forEach(function (b) { b.onclick = function () { var k = b.dataset.tk;
        if (k === 'ck') { if (tv[0] == null || tv[1] == null) { PV.info('Fill both boxes.'); return; } finish(tv[0] === it.t && tv[1] === it.o, tv[0] + ' tens ' + tv[1] + ' ones', b, it.why); return; }
        tv[tat] = +k; if (tat === 0) tat = 1; drawN(); }; });
      drawN(); return;
    }
    if (it.kind === 'pay') {   /* make an amount: tap coins from the bank into the tray; tap a coin in the tray to take it back */
      var tray = [];
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="bank">' + (it.bank || ['q', 'd', 'n', 'p']).map(function (c) { return PV.coin(c, 'data-coin="' + c + '"'); }).join('') + '</div>' +
        '<div class="tray" id="tr"></div><div class="runline" id="rl"></div><div style="text-align:right"><button class="trade" id="mkc" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var drawT = function () { $('#tr').innerHTML = tray.length ? tray.map(function (c, i) { return PV.coin(c, 'data-tc="' + i + '"'); }).join('') : '<em>Tap coins to put them here.</em>';
        $('#rl').innerHTML = quiet || it.noTotal ? '' : it.from != null ? it.from + '¢ + ' + PV.csum(tray) + '¢ change = <b>' + (it.from + PV.csum(tray)) + '¢</b>' + (it.from + PV.csum(tray) === 100 ? ' = $1 ✔' : '') : 'In the tray: <b>' + PV.csum(tray) + '¢</b>';
        $$('[data-tc]').forEach(function (b) { b.onclick = function () { tray = tray.filter(function (x, j) { return j !== +b.dataset.tc; }); drawT(); }; }); };
      $$('[data-coin]').forEach(function (b) { b.onclick = function () { if (tray.length >= 12) return; tray.push(b.dataset.coin); STAGE.tone([[700, .04, .06, 'triangle']]); drawT(); }; });
      $('#mkc').onclick = function () { var t = PV.csum(tray), ok = t === it.n && (!it.fewest || tray.length === PV.fewest(it.n).length);
        if (!ok && t === it.n && it.fewest && !quiet) { PV.info('Right amount! Can you use fewer coins?'); return; }
        finish(ok, tray.join(''), $('#mkc'), it.why || ('You made ' + t + '¢. We need ' + it.n + '¢.')); };
      drawT(); return;
    }
    if (it.kind === 'tread') {   /* read the clock: tap the hour, then the minutes */
      var hh = null, mm = null;
      PV.show(sc, head + STAGE.say(it.say || 'What time is it?') + '<div class="ask2"><div>' + PV.clock(it.h, it.m, { ring: it.ring && !quiet }) + '</div><div>' +
        '<div class="tdig" id="td">__:__</div><p class="tlab">Hour</p><div class="tkeys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (v) { return '<button class="key" data-th="' + v + '">' + v + '</button>'; }).join('') + '</div>' +
        '<p class="tlab">Minutes</p><div class="tkeys">' + (it.mins || [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]).map(function (v) { return '<button class="key" data-tm="' + v + '">' + ('0' + v).slice(-2) + '</button>'; }).join('') + '</div>' +
        '<div style="text-align:right;margin-top:8px"><button class="trade" id="tck" style="font-size:22px;padding:12px 26px">Check</button></div></div></div>');
      var drawD = function () { $('#td').innerHTML = (hh == null ? '__' : hh) + ':' + (mm == null ? '__' : ('0' + mm).slice(-2)); };
      $$('[data-th]').forEach(function (b) { b.onclick = function () { hh = +b.dataset.th; $$('[data-th]').forEach(function (x) { x.classList.toggle('on', x === b); }); drawD(); }; });
      $$('[data-tm]').forEach(function (b) { b.onclick = function () { mm = +b.dataset.tm; $$('[data-tm]').forEach(function (x) { x.classList.toggle('on', x === b); }); drawD(); }; });
      $('#tck').onclick = function () { if (hh == null || mm == null) { PV.info('Tap an hour and the minutes.'); return; } finish(hh === it.h && mm === it.m, PV.tstr(hh, mm), $('#tck'), it.why); };
      return;
    }
    if (it.kind === 'tset') {   /* set the clock: move the hands to a time */
      var ch = it.sh || 12, cm = it.sm || 0;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="ask2"><div id="ck"></div><div>' +
        '<div class="tset"><b>' + (it.names ? it.names[0] : 'Minute hand') + '</b><button class="trade" data-mv="-' + (it.step || 5) + '">− ' + (it.step === 30 ? 'half hour' : (it.step || 5) + ' min') + '</button><button class="trade" data-mv="' + (it.step || 5) + '">+ ' + (it.step === 30 ? 'half hour' : (it.step || 5) + ' min') + '</button></div>' +
        (it.fine ? '<div class="tset"><b>' + (it.names ? it.names[0] : 'Minute hand') + '</b><button class="trade" data-mf="-1">− 1 min</button><button class="trade" data-mf="1">+ 1 min</button></div>' : '') +   /* it.fine: a row of 1-minute steps (time to the minute, Level 3) */
        '<div class="tset"><b>' + (it.names ? it.names[1] : 'Hour hand') + '</b><button class="trade" data-hv="-1">− 1 hour</button><button class="trade" data-hv="1">+ 1 hour</button></div>' +
        '<div style="text-align:right;margin-top:12px"><button class="trade" id="tck" style="font-size:22px;padding:12px 26px">Check</button></div></div></div>');
      var drawC = function () { $('#ck').innerHTML = PV.clock(ch, cm, { ring: !quiet && !it.noRing }); };
      $$('[data-mv],[data-mf]').forEach(function (b) { b.onclick = function () { cm += +(b.dataset.mv || b.dataset.mf); if (cm >= 60) { cm -= 60; ch = ch % 12 + 1; } if (cm < 0) { cm += 60; ch = ch === 1 ? 12 : ch - 1; } STAGE.tone([[600, .03, .05, 'sine']]); drawC(); }; });
      $$('[data-hv]').forEach(function (b) { b.onclick = function () { ch = ((ch - 1 + +b.dataset.hv + 12) % 12) + 1; STAGE.tone([[450, .04, .06, 'sine']]); drawC(); }; });
      $('#tck').onclick = function () { finish(ch === it.h && cm === it.m, PV.tstr(ch, cm), $('#tck'), it.why || ('The clock shows ' + PV.tstr(ch, cm) + '. We need ' + PV.tstr(it.h, it.m) + '.')); };
      drawC(); return;
    }
    if (it.kind === 'units') {   /* Level 1 (seat 2L0): measure with units. A rope it.n units long (it.n <= 10); he lays cubes end to end with + 1 cube (- 1 takes one off);
       when the cubes reach the end exactly, the keypad shows and he writes how many. In the check the cubes are already laid. it.color: the rope's colour */
      var uN = quiet ? it.n : 0;
      PV.show(sc, head + STAGE.say(it.say || 'Lay cubes under it. How long is it?') + (it.show || '') + '<div class="umeas"><div class="urib" style="width:' + it.n * 9 + '%;background:' + (it.color || '#a0522d') + '"></div><div class="ucubes" id="uc"></div></div>' +
        (quiet ? '' : '<div class="hopbtns"><button class="trade" data-ub="-1">− 1 cube</button><button class="trade" data-ub="1">+ 1 cube</button></div>') + '<div class="runline" id="rl"></div><div id="w"></div>');
      var drawU = function () { var h = ''; for (var k = 0; k < uN; k++) h += '<span class="ucube' + (k >= it.n ? ' over' : '') + '"></span>'; $('#uc').innerHTML = h;
        if (!quiet) $('#rl').innerHTML = uN < it.n ? (uN ? uN + ' cubes. Keep going to the end.' : 'Start at the left end.') : uN > it.n ? 'Too many! It goes past the end.' : 'Right to the end. How many cubes?';
        if (uN === it.n && !$('#w').innerHTML) PV.pad($('#w'), function (val, el) { finish(val === it.n, val, el, it.why); });
        if (uN !== it.n) $('#w').innerHTML = ''; };
      $$('[data-ub]').forEach(function (b) { b.onclick = function () { uN = Math.max(0, Math.min(11, uN + +b.dataset.ub)); STAGE.tone([[440 + uN * 30, .04, .06, 'sine']]); drawU(); }; });
      drawU(); return;
    }
    if (it.kind === 'rmeas' && !quiet && !it.nodrag) {   /* measure with a real move: slide the ruler so 0 lines up with the ribbon, then tap where it ends */
      var ra = it.start || 0, rN = it.cm ? 30 : 12, rU = it.cm ? 76 / 2.54 : 76, ro = ra ? 0 : (ra + it.n + 2 <= rN ? 2 : 1), rmoved = false;
      var rin = PV.ruler(0, 0, { tap: true, cm: it.cm }).replace(/^(<div class="rwrap">)?<svg[^>]*>/, '').replace(/<\/svg>(<\/div>)?$/, '');
      var rx = function (v) { return 40 + v * rU; };
      PV.show(sc, head + STAGE.say(it.say && !/how many|tap where|tap the number/i.test(it.say) ? it.say : (ra ? 'Not at 0! Slide the ruler to the start.' : 'Slide the ruler. Put 0 at the start.')) +
        '<div id="rl2"' + (it.cm ? ' class="rwrap"' : '') + '><svg viewBox="0 0 1000 150" class="ruler rdrag" role="img" aria-label="a ribbon and a ruler you can slide">' +
        '<rect x="' + rx(ra) + '" y="14" width="' + (it.n * rU) + '" height="40" rx="6" fill="' + (it.color || '#c0392b') + '"/><rect x="' + rx(ra) + '" y="14" width="' + (it.n * rU) + '" height="10" rx="5" fill="rgba(255,255,255,.25)"/>' +
        '<line id="rstart" x1="' + rx(ra) + '" y1="6" x2="' + rx(ra) + '" y2="64" stroke="#3a2510" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<g id="rg" style="cursor:grab;touch-action:none">' + rin + '</g></svg></div>' +
        '<div class="hopbtns"><button class="trade" data-rs="-1" aria-label="slide left">◀ Slide</button><span class="rhint" id="rst"></span><button class="trade" data-rs="1" aria-label="slide right">Slide ▶</button></div>' +
        '<p class="rhint" style="text-align:center;margin:6px 0 0">Then tap the number where it ends.</p>');
      var rg = $('#rg'), rsv = $('.rdrag');
      var rdraw = function (px) { var dx = (px != null ? px : (ro - 0) * rU); rg.setAttribute('transform', 'translate(' + dx + ',0)');
        var ok = ro === ra; window.__rdrag = { o: ro, a: ra }; $('#rst').innerHTML = ok ? '<b style="color:#2e7a3c">0 is at the start ✓</b>' : '0 is not at the start';
        $('#rstart').setAttribute('stroke', ok ? '#2e7a3c' : '#3a2510'); };
      var rset = function (v) { var was = ro === ra; ro = Math.max(-3, Math.min(rN - 1, v)); rdraw(); if (!was && ro === ra) STAGE.tone([[660, .05, .08, 'sine'], [880, .05, .1, 'sine']]); else STAGE.tone([[420 + ro * 20, .03, .05, 'sine']]); };
      $$('[data-rs]').forEach(function (b) { b.onclick = function () { rset(ro + +b.dataset.rs); }; });
      var rdown = null;
      rg.addEventListener('pointerdown', function (e) { rdown = { x: e.clientX, o: ro, k: 1000 / rsv.getBoundingClientRect().width }; rmoved = false; });
      rg.addEventListener('pointermove', function (e) { if (!rdown) return; var d = (e.clientX - rdown.x) * rdown.k; if (Math.abs(d) > 8 && !rmoved) { rmoved = true; try { rg.setPointerCapture(e.pointerId); } catch (er) {} } if (rmoved) rdraw(rdown.o * rU + d); });
      var rup = function (e) { if (!rdown) return; var d = (e.clientX - rdown.x) * rdown.k, o0 = rdown.o; rdown = null; if (rmoved) { rset(o0 + Math.round(d / rU)); setTimeout(function () { rmoved = false; }, 0); } };
      rg.addEventListener('pointerup', rup); rg.addEventListener('pointercancel', rup);
      $$('[data-rn]').forEach(function (g) { g.onclick = function () { if (rmoved) { rmoved = false; return; } if (PV.$('#fb') && /ok|no/.test(PV.$('#fb').className)) return;
        var v = +g.dataset.rn, real = ra + it.n - ro, okk = ro === ra && v === it.n;
        finish(okk, v, g, ro !== ra ? '0 was not at the start of the ribbon. Slide the ruler first. ' + (it.why || '') : (v !== real ? 'Look where the ribbon ends. ' : '') + (it.why || '')); }; });
      rdraw(); return;
    }
    if (it.kind === 'rmeas') {   /* measure: ribbon from 0 -> tap where it ends; ribbon not from 0 -> write how long */
      var tapIt = !it.start; window.__rdrag = null;
      PV.show(sc, head + STAGE.say(it.say || (tapIt ? 'Tap the number where it ends.' : 'How many ' + (it.cm ? 'centimeters' : 'inches') + ' long?')) + '<div id="rl2">' + PV.ruler(it.start, it.n, { tap: tapIt, cm: it.cm }) + '</div><div id="w"></div>');
      if (tapIt) $$('[data-rn]').forEach(function (g) { g.onclick = function () { if (PV.$('#fb') && /ok|no/.test(PV.$('#fb').className)) return; var v = +g.dataset.rn; finish(v === it.n, v, g, it.why); }; });
      else PV.pad($('#w'), function (val, el) { finish(val === it.n, val, el, it.why); });
      return;
    }
    if (it.kind === 'rcut') {   /* cut a ribbon: stretch it to a length */
      var L = it.from || 1;
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div id="rl2"></div><div class="hopbtns"><button class="trade" data-rc="-1">− 1 ' + (it.cm ? 'cm' : 'inch') + '</button><button class="trade" data-rc="1">+ 1 ' + (it.cm ? 'cm' : 'inch') + '</button></div><div style="text-align:right"><button class="trade" id="rck" style="font-size:22px;padding:12px 26px">Cut it</button></div>');
      var drawR = function () { $('#rl2').innerHTML = PV.ruler(0, L, { color: it.color, cm: it.cm }); };
      $$('[data-rc]').forEach(function (b) { b.onclick = function () { L = Math.max(1, Math.min(it.cm ? 30 : 12, L + +b.dataset.rc)); STAGE.tone([[400 + L * 30, .04, .06, 'sine']]); drawR(); }; });
      $('#rck').onclick = function () { finish(L === it.n, L, $('#rck'), (typeof it.why === 'function' ? it.why(L) : it.why) || ('This ribbon is ' + L + (it.cm ? ' cm' : ' inches') + '. We need ' + it.n + '.')); };   /* why may be a function of the length he cut (show its real result) */
      drawR(); return;
    }
    if (it.kind === 'deal') {   /* share equally: tap a plate to deal it the next one from the pile; fair when every plate has the same */
      var pile = it.n, pl = []; for (var q = 0; q < it.k; q++) pl.push(0);
      var tkimg = it.pic ? ' style="background:url(' + it.pic + ') center/90% no-repeat #fff8e6;border:2px solid #e3cf9e"' : '';
      PV.show(sc, head + STAGE.say(it.say) + '<div class="pile" id="pile"></div><div class="plates" id="pls"></div><div class="runline" id="rl">' + (quiet ? '' : it.rounds ? 'Tap the pile: each plate gets one.' : 'Tap a plate to give it one.') + '</div>' +
        '<div style="text-align:right"><button class="trade" id="dlk" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var tk = function (m) { var h = ''; for (var i = 0; i < m; i++) h += '<span class="tk"' + tkimg + '></span>'; return h; };
      var drawD = function () { $('#pile').innerHTML = pile ? tk(pile) : '<span class="pempty">All dealt!</span>';
        $('#pls').innerHTML = pl.map(function (v, i) { return '<button class="plate" data-pl="' + i + '"><span class="pname">' + (it.who ? it.who[i] : 'Plate ' + (i + 1)) + '</span><span class="pin">' + tk(v) + '</span><b>' + v + '</b></button>'; }).join('');
        $$('[data-pl]').forEach(function (b) { b.onclick = function () { if (!pile) { PV.info('The pile is empty.'); return; } pile--; pl[+b.dataset.pl]++; STAGE.tone([[480 + pl[+b.dataset.pl] * 40, .03, .05, 'sine']]); drawD(); }; }); };
      /* it.rounds (L23-G3 rem3, fresh review 2: one tap a cookie was a tapping game): a tap on the pile deals one round, one to every plate; he decides when the pile is too small for a round */
      if (it.rounds) { var pe = document.getElementById('pile'); pe.style.cursor = 'pointer'; pe.setAttribute('role', 'button');
        pe.onclick = function () { if (pile < it.k) { PV.info(pile ? 'Not enough for every plate.' : 'The pile is empty.'); return; }
          pile -= it.k; for (var q0 = 0; q0 < it.k; q0++) pl[q0]++; STAGE.tone([[520 + pl[0] * 30, .05, .08, 'triangle']]); drawD(); }; }
      $('#dlk').onclick = function () { if (pile && !it.rounds && !(it.rem && pile < it.k)) { PV.info(it.rem ? 'Keep dealing while every plate can get one.' : 'Deal them all out first.'); return; } var fair = pl.every(function (v) { return v === pl[0]; });
        finish(fair && pl[0] === it.ans && (!it.rounds || pile < it.k), pl.slice(), $('#dlk'), it.why); };
      drawD(); return;
    }
    if (it.kind === 'round') {   /* rounding: put it.v on the line (tap its tick), then tap the nearer end; it.st = tick step (1 or 10), it.lo..it.lo+10*st; it.nop = the dot is already placed */
      var rs = it.st || 1, rlo = it.lo, rhi = rlo + 10 * rs, placed = !!it.nop, rpos = function (v) { return (v - rlo) / (rhi - rlo) * 100; };
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="rline' + (rhi >= 10000 ? ' bigr' : '') + '" id="rln"></div><div class="runline" id="rl"></div>');
      if (it.box) PV.toBoard(it.box, ['#rln']);   /* on the scene (L23-G3 2026-12-22, check S1): the line hangs on a board in the picture */
      var drawR = function () {
        var h = '<div class="rbar"></div><div class="rhalf" style="left:' + rpos(rlo + 5 * rs) + '%"><span>halfway</span></div>';
        for (var i = 0; i <= 10; i++) { var v = rlo + i * rs, end = i === 0 || i === 10;
          h += '<button class="rt' + (end ? ' rend' + (placed ? ' tapme' : '') : '') + '" style="left:' + rpos(v) + '%" data-rt="' + v + '"' + (end ? ' data-re="' + v + '"' : '') + ' aria-label="' + v + '"><i></i>' + (end ? '<b>' + PV.big(v) + '</b>' : '') + '</button>'; }
        if (placed) h += '<div class="rdot" style="left:' + rpos(it.v) + '%"><span>' + PV.big(it.v) + '</span></div>';
        $('#rln').innerHTML = h;
        if (!quiet) $('#rl').innerHTML = placed ? (it.v - rlo === 5 * rs ? 'Halfway rounds up. Tap where it rounds.' : 'Which end is nearer? Tap it.') : 'Find ' + it.v + ' on the line. Tap it.';   /* halfway: neither end is nearer (fresh review l23g3) */
        $$('#rln [data-rt]').forEach(function (b) { b.onclick = function () { var v = +b.dataset.rt;
          if (!placed) { if (v === it.v) { placed = true; STAGE.tone([[660, .05, .08, 'sine']]); drawR(); } else if (!quiet) PV.info('That is ' + v + '. Find ' + it.v + '.'); else { placed = true; drawR(); } return; }
          if (b.dataset.re === undefined) return;
          finish(v === it.n, v, b, it.why); }; });
      };
      drawR(); return;
    }
    if (it.kind === 'two') {   /* two-step story plan: pick the sign for step 1 and solve it; the answer moves down into step 2; pick its sign and solve. it.a op1 it.b = it.r1; it.rev ? it.c op2 r1 : r1 op2 it.c = it.n */
      /* it.signs === false (G4-FIX 2026-12-22, fresh review): the signs are given (times tens: always ×), he only works out the two steps */
      var tst = it.signs === false ? 1 : 0, ops = ['+', '−', '×', '÷'];
      var row = function (k, x, o, y, r) { return '<div class="trow' + (k === (tst < 2 ? 1 : 2) ? ' on' : '') + '"><span class="tlab">Step ' + k + '</span><span class="tn">' + x + '</span><span class="top' + (o === '?' ? ' q' : '') + '">' + o + '</span><span class="tn">' + y + '</span><span class="teq">=</span><span class="tn tans' + (r === '?' ? ' q' : '') + '">' + r + '</span></div>'; };
      var drawT = function () {
        var o1 = tst > 0 ? it.op1 : '?', r1 = tst > 1 ? it.r1 : '?', o2 = tst > 2 ? it.op2 : '?', carry = tst > 1 ? '<b class="carry">' + it.r1 + '</b>' : '<span class="blank">?</span>';
        $('#tplan').innerHTML = row(1, it.a, o1, it.b, r1) + row(2, it.rev ? it.c : carry, o2, it.rev ? carry : it.c, '?');
        if (typeof it.pic === 'function' && $('#tpic')) $('#tpic').innerHTML = it.pic(tst);   /* the story's own things on the board (L23-G3 review 8, word3): the groups he multiplies, what comes or goes in step 2 */
        $('#tops').innerHTML = tst === 0 || tst === 2 ? ops.map(function (o) { return '<button class="trade topb" data-op="' + o + '">' + o + '</button>'; }).join('') : '';
        $('#w').innerHTML = '';
        if (!quiet) $('#rl').innerHTML = ['Step 1: which sign?', 'Step 1: work it out.', 'Step 2 uses ' + it.r1 + '. Which sign?', 'Step 2: work it out.'][tst];
        $$('#tops [data-op]').forEach(function (b) { b.onclick = function () { var want = tst === 0 ? it.op1 : it.op2;
          if (b.dataset.op !== want) { finish(false, b.dataset.op, b, it.why); return; } STAGE.tone([[620, .05, .08, 'sine']]); tst++; drawT(); }; });
        if (tst === 1 || tst === 3) PV.pad($('#w'), function (val, el) {
          if (tst === 1) { if (val !== it.r1) { finish(false, val, el, it.why); return; } STAGE.tone([[700, .05, .08, 'sine']]); tst = it.signs === false ? 3 : 2; drawT(); return; }
          finish(val === it.n, val, el, it.why); });
      };
      PV.show(sc, head + STAGE.say(it.say) + '<div class="tstory">' + it.story + '</div>' + (typeof it.pic === 'function' ? '<div class="tpic" id="tpic"></div>' : '') + '<div class="tplan" id="tplan"></div><div class="runline" id="rl"></div><div class="topbs" id="tops"></div><div id="w"></div>');
      if (it.box && PV.toBoard(it.box, ['#tpic', '#tplan', '#tops'])) $('#pvspots .pv-rboard').classList.add('tboard');   /* the plan on the board in the scene (L23-G3, word3) */
      drawT(); return;
    }
    if (it.kind === 'hchart') {   /* number chart 1..it.max (10 a row). mode 'color': tap every number in it.find, then Check (the stripes show). mode 'seq': it.shown are lit; tap the next it.need numbers, it.j apart */
      var hmax = it.max || 50, hon = {}, hnext = 0, hlast = it.shown ? it.shown[it.shown.length - 1] : 0;
      (it.shown || []).forEach(function (v) { hon[v] = 'shown'; });
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="hchart" id="hc"></div><div class="runline" id="rl"></div>' +
        (it.mode === 'color' ? '<div style="text-align:right"><button class="trade" id="hck" style="font-size:22px;padding:12px 26px">Check</button></div>' : ''));
      var drawHC = function () { var h = ''; for (var v = 1; v <= hmax; v++) h += '<button class="hcc' + (hon[v] ? ' ' + hon[v] : '') + '" data-hc="' + v + '">' + v + '</button>';
        $('#hc').innerHTML = h;
        if (!quiet) $('#rl').innerHTML = it.mode === 'color' ? 'Tap each one. Look for stripes!' : it.line || 'Tap the next number.';
        $$('#hc [data-hc]').forEach(function (b) { b.onclick = function () { var v = +b.dataset.hc;
          if (it.mode === 'color') { if (hon[v] === 'shown') return; hon[v] = hon[v] ? '' : 'on'; STAGE.tone([[480 + (v % 10) * 30, .03, .05, 'sine']]); drawHC(); return; }
          if (hon[v]) return; var want = hlast + it.j;
          if (v !== want) { it.res = 'You tapped ' + v + '. ' + hlast + (it.j < 0 ? ' − ' + -it.j : ' + ' + it.j) + ' = ' + want + '.'; finish(false, v, b, it.why); return; }
          hon[v] = 'on'; hlast = v; hnext++; STAGE.tone([[560 + hnext * 60, .05, .08, 'sine']]); drawHC();
          if (hnext >= it.need) finish(true, v, $('#hc'), it.why); }; });
      };
      drawHC();
      if (it.mode === 'color') $('#hck').onclick = function () { var got = Object.keys(hon).filter(function (k) { return hon[k] === 'on'; }).map(Number), miss = it.find.filter(function (v) { return got.indexOf(v) < 0; }), extra = got.filter(function (v) { return it.find.indexOf(v) < 0; });
        if (!got.length && !quiet) { PV.info('Tap the numbers first.'); return; }
        it.res = miss.length ? 'You missed ' + miss.slice(0, 3).join(', ') + '.' : extra.length ? extra[0] + ' does not fit the rule.' : '';
        finish(!miss.length && !extra.length, got.length, $('#hck'), it.why); };
      return;
    }
    if (it.kind === 'fline') {   /* fractions on a 0-1 line cut into it.d equal jumps. mode 'place': tap the mark for it.a/it.d (only 0 and 1 are labeled). mode 'shade': a dot sits at it.a/it.d; shade the jumps from 0 to it, then Check */
      var fd = it.d * (it.wn || 1), fsh = {}, fpos = function (k) { return k / fd * 100; };   /* it.wn: the line runs 0..wn; marks count pieces of 1/it.d */
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="fl" id="fl"></div><div class="runline" id="rl"></div>' +
        (it.mode === 'shade' ? '<div style="text-align:right"><button class="trade" id="flk" style="font-size:22px;padding:12px 26px">Check</button></div>' : ''));
      var drawF = function () { var h = '<div class="flbar"></div>', n = 0;
        for (var k = 1; k <= fd; k++) { if (fsh[k]) n++; h += '<button class="flseg' + (fsh[k] ? ' on' : '') + '" style="left:' + fpos(k - 1) + '%;width:' + (100 / fd) + '%"' + (it.mode === 'shade' ? ' data-fs="' + k + '"' : ' tabindex="-1" disabled') + ' aria-label="jump ' + k + '"></button>'; }
        for (var m = 0; m <= fd; m++) { var end = m % it.d === 0, lab = end ? '<b>' + (m / it.d) + '</b>' : '';   /* whole numbers are labeled; in place mode every mark after 0 can be tapped */
          h += (m === 0 || it.mode !== 'place' && end ? '<span class="flm end" style="left:' + fpos(m) + '%"><i></i>' + lab + '</span>' : '<button class="flm' + (end ? ' end' : '') + '" style="left:' + fpos(m) + '%"' + (it.mode === 'place' ? ' data-fm="' + m + '"' : ' disabled') + ' aria-label="mark ' + m + '"><i></i>' + lab + '</button>'); }
        if (it.mode === 'shade') h += '<div class="fldot" style="left:' + fpos(it.a) + '%"></div>';
        if (it.home) h += '<span class="flend l">' + it.home[0] + '</span><span class="flend r">' + it.home[1] + '</span>';
        $('#fl').innerHTML = h;
        if (!quiet) $('#rl').innerHTML = it.mode === 'place' ? 'Count the jumps. Tap the mark.' : (n ? n + (n === 1 ? ' jump' : ' jumps') + (it.noFrac ? '' : ': ' + n + '/' + it.d) : 'Shade each jump from 0 to the dot.');
        $$('#fl [data-fs]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.fs; fsh[k] = !fsh[k]; STAGE.tone([[500 + k * 40, .03, .05, 'sine']]); drawF(); }; });
        $$('#fl [data-fm]').forEach(function (b) { b.onclick = function () { var v = +b.dataset.fm; it.res = v === it.a ? '' : 'That mark is ' + v + '/' + it.d + '. We need ' + it.a + '/' + it.d + '.'; b.classList.add('pick'); finish(v === it.a, v, b, it.why); }; });
      };
      drawF();
      if (it.mode === 'shade') $('#flk').onclick = function () { var got = Object.keys(fsh).filter(function (k) { return fsh[k]; }).map(Number), ok = got.length === it.a && got.every(function (k) { return k <= it.a; });
        if (!got.length && !quiet) { PV.info('Tap the jumps first.'); return; }
        it.res = ok ? '' : 'You shaded ' + got.length + '/' + it.d + '. The dot is at ' + it.a + '/' + it.d + '.';
        finish(ok, got.length, $('#flk'), it.why); };
      return;
    }
    if (it.kind === 'fbar') {   /* equal fractions: the top tray shows it.a/it.b; his tray is cut in it.d pieces; he shades until it covers the same, then Check (n = a*d/b) */
      var fbs = {}, fbn = function () { return Object.keys(fbs).filter(function (k) { return fbs[k]; }).length; };
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="fbars"><div class="fbrow"><span class="fbl">' + it.a + '/' + it.b + '</span><div class="fbar">' + PV.fbarH(it.b, it.a) + '</div></div>' +
        '<div class="fbrow"><span class="fbl" id="fbl">?/' + it.d + '</span><div class="fbar mine" id="fbm"></div></div></div><div class="runline" id="rl"></div>' +
        '<div style="text-align:right"><button class="trade" id="fbk" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var drawB = function () { var h = ''; for (var k = 1; k <= it.d; k++) h += '<button class="fbp' + (fbs[k] ? ' on' : '') + '" data-fb="' + k + '" aria-label="piece ' + k + '"></button>';
        $('#fbm').innerHTML = h; $('#fbl').textContent = (quiet ? '?' : fbn()) + '/' + it.d;
        if (!quiet) $('#rl').innerHTML = 'Shade pieces until yours covers the same.';
        $$('#fbm [data-fb]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.fb; fbs[k] = !fbs[k]; STAGE.tone([[480 + k * 35, .03, .05, 'sine']]); drawB(); }; }); };
      drawB();
      $('#fbk').onclick = function () { var g = fbn(); if (!g && !quiet) { PV.info('Tap pieces to shade them.'); return; }
        it.res = g === it.n ? '' : 'You shaded ' + g + '/' + it.d + '. ' + it.a + '/' + it.b + ' covers ' + it.n + '/' + it.d + '.';
        finish(g === it.n, g, $('#fbk'), it.why); };
      return;
    }
    if (it.kind === 'trays') {   /* fractions past 1: it.w trays, each cut in it.b; he shades it.n pieces (it.n/it.b), then Check */
      var trs = {}, trn = function () { return Object.keys(trs).filter(function (k) { return trs[k]; }).length; };
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="fbars" id="trs"></div><div class="runline" id="rl"></div>' +
        '<div style="text-align:right"><button class="trade" id="trk" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var drawTr = function () { var h = '';
        for (var w = 0; w < it.w; w++) { h += '<div class="fbrow"><span class="fbl">' + (w + 1) + '</span><div class="fbar mine">';
          for (var k = 1; k <= it.b; k++) { var id = w * it.b + k; h += '<button class="fbp' + (trs[id] ? ' on' : '') + '" data-tr="' + id + '" aria-label="tray ' + (w + 1) + ' piece ' + k + '"></button>'; }
          h += '</div></div>'; }
        $('#trs').innerHTML = h; var g = trn();
        if (!quiet) $('#rl').innerHTML = g ? g + '/' + it.b + (g % it.b === 0 ? ' = ' + g / it.b + (g / it.b === 1 ? ' whole' : ' wholes') : '') : 'Tap pieces to shade them.';
        $$('#trs [data-tr]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.tr; trs[k] = !trs[k]; STAGE.tone([[460 + (k % 12) * 30, .03, .05, 'sine']]); drawTr(); }; }); };
      drawTr();
      $('#trk').onclick = function () { var g = trn(); if (!g && !quiet) { PV.info('Tap pieces to shade them.'); return; }
        it.res = g === it.n ? '' : 'You shaded ' + g + '/' + it.b + '. We need ' + it.n + '/' + it.b + '.';
        finish(g === it.n, g, $('#trk'), it.why); };
      return;
    }
    if (it.kind === 'fcmp') {   /* compare two fractions: shade it.a1/it.b1 and it.a2/it.b2 on two pans (it.pre: already shaded; it.bare: numbers only), then tap <, = or > */
      var c1 = {}, c2 = {}, cn = function (o) { return Object.keys(o).filter(function (k) { return o[k]; }).length; };
      if (it.pre) { for (var q = 1; q <= it.a1; q++) c1[q] = 1; for (q = 1; q <= it.a2; q++) c2[q] = 1; }
      var want = it.a1 * it.b2 > it.a2 * it.b1 ? '>' : it.a1 * it.b2 < it.a2 * it.b1 ? '<' : '=';
      PV.show(sc, head + STAGE.say(it.say) + (it.bare ? '' : '<div class="fbars" id="fcb"></div>') + '<div class="cmp fc"><b class="num">' + it.a1 + '/' + it.b1 + '</b><div class="signs">' +
        ['<', '=', '>'].map(function (g) { return '<button class="sg" data-g="' + g + '">' + g + '</button>'; }).join('') + '</div><b class="num">' + it.a2 + '/' + it.b2 + '</b></div><div class="runline" id="rl"></div>');
      var ready = function () { return it.pre || it.bare || (cn(c1) === it.a1 && cn(c2) === it.a2); };
      var drawC = function () { if (it.bare) return; var row = function (o, b, a, t) { var h = '<div class="fbrow"><span class="fbl">' + a + '/' + b + '</span><div class="fbar mine">';
          for (var k = 1; k <= b; k++) h += '<button class="fbp' + (o[k] ? ' on' : '') + '" data-c' + t + '="' + k + '"' + (it.pre ? ' disabled' : '') + ' aria-label="pan ' + t + ' piece ' + k + '"></button>'; return h + '</div></div>'; };
        $('#fcb').innerHTML = row(c1, it.b1, it.a1, 1) + row(c2, it.b2, it.a2, 2);
        if (!quiet) $('#rl').innerHTML = ready() ? 'Which pan has more? Tap the sign.' : 'Shade ' + it.a1 + '/' + it.b1 + ' and ' + it.a2 + '/' + it.b2 + '.';
        [[c1, 1], [c2, 2]].forEach(function (z) { $$('#fcb [data-c' + z[1] + ']').forEach(function (b) { b.onclick = function () { var k = +b.getAttribute('data-c' + z[1]); z[0][k] = !z[0][k]; STAGE.tone([[480 + k * 35, .03, .05, 'sine']]); drawC(); }; }); }); };
      drawC();
      $$('[data-g]').forEach(function (b) { b.onclick = function () { if (!ready()) { if (!quiet) PV.info('Shade both pans first.'); else { var ok0 = b.dataset.g === want; finish(ok0, b.dataset.g, b, it.why); } return; }
        var ok = b.dataset.g === want; b.classList.add(ok ? 'pick' : 'nope'); finish(ok, b.dataset.g, b, it.why); }; });
      return;
    }
    if (it.kind === 'fcut') {   /* cut a strip into it.d equal parts (◀ ▶), then shade it.a of them, then Check */
      var cp = 1, cs = {}, csn = function () { return Object.keys(cs).filter(function (k) { return cs[k] && +k <= cp; }).length; };
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="fbars"><div class="fbrow"><span class="fbl" id="fcl">1</span><div class="fbar mine" id="fcs"></div></div></div>' +
        '<div class="hopbtns"><button class="trade" data-cu="-1" aria-label="fewer pieces">◀ Fewer</button><button class="trade" data-cu="1" aria-label="more pieces">More ▶</button></div><div class="runline" id="rl"></div>' +
        '<div style="text-align:right"><button class="trade" id="fck" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var drawCu = function () { var h = ''; for (var k = 1; k <= cp; k++) h += '<button class="fbp' + (cs[k] ? ' on' : '') + '" data-cs="' + k + '" aria-label="piece ' + k + '"></button>';
        $('#fcs').innerHTML = h; $('#fcl').textContent = quiet ? '?' : (csn() ? csn() + '/' + cp : String(cp));
        if (!quiet && it.blind) $('#rl').innerHTML = csn() ? csn() + ' of ' + cp + ' parts shaded' : (cp === 1 ? 'One whole piece' : cp + ' parts');   /* FRAC3E 12-24 it.blind: he finds the count on the picture (Avi's or Zeidy's strip), so the line never names it */
        else if (!quiet) $('#rl').innerHTML = cp === it.d ? (csn() ? csn() + ' of ' + cp + ' equal parts' : 'Now shade ' + it.a + '.') : (cp === 1 ? 'One whole piece' : cp + ' equal parts') + '. We need ' + it.d + '.';
        $$('#fcs [data-cs]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.cs; cs[k] = !cs[k]; STAGE.tone([[480 + k * 35, .03, .05, 'sine']]); drawCu(); }; }); };
      $$('[data-cu]').forEach(function (b) { b.onclick = function () { cp = Math.max(1, Math.min(12, cp + +b.dataset.cu)); cs = {}; STAGE.tone([[400 + cp * 30, .04, .06, 'sine']]); drawCu(); }; });
      drawCu();
      $('#fck').onclick = function () { var g = csn(); if (!g && cp === 1 && !quiet) { PV.info('Cut the strip first.'); return; }
        var ok = cp === it.d && g === it.a; it.res = ok ? '' : 'You made ' + g + '/' + cp + '. We need ' + it.a + '/' + it.d + '.';
        finish(ok, g + '/' + cp, $('#fck'), it.why); };
      return;
    }
    if (it.kind === 'atile') {   /* area: the floor is the cells in it.cells ("r,c") inside a it.rows x it.cols grid; he taps each floor square to lay a mat, then Check (n = number of floor squares) */
      var at = {}, atn = function () { return Object.keys(at).filter(function (k) { return at[k]; }).length; }, inF = {}; it.cells.forEach(function (c) { inF[c] = 1; });
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="agrid" id="ag" style="width:max-content"></div><div class="runline" id="rl"></div>' +
        '<div style="text-align:right"><button class="trade" id="agk" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var agw = $('#ag').parentNode.clientWidth || window.innerWidth - 120; var agc = Math.min(60, Math.floor(Math.min(520, agw - 8) / it.cols)); $('#ag').style.gridTemplateColumns = 'repeat(' + it.cols + ',' + agc + 'px)'; $('#ag').style.gridAutoRows = agc + 'px';   /* fits the card on any screen */
      var drawA = function () { var h = '';
        for (var r = 0; r < it.rows; r++) for (var c = 0; c < it.cols; c++) { var k = r + ',' + c; h += inF[k] ? '<button class="ac fl' + (at[k] ? ' on' : '') + '" data-at="' + k + '" aria-label="square ' + (r + 1) + ', ' + (c + 1) + '"></button>' : '<span class="ac out"></span>'; }
        $('#ag').innerHTML = h; var g = atn();
        if (!quiet) $('#rl').innerHTML = g ? g + (g === 1 ? ' square' : ' squares') + ' covered' + (g < it.n ? '' : '. All covered!') : 'Tap each square to lay a mat.';
        $$('#ag [data-at]').forEach(function (b) { b.onclick = function () { var k = b.dataset.at; at[k] = !at[k]; STAGE.tone([[460 + atn() * 25, .03, .05, 'sine']]); drawA(); }; }); };
      drawA();
      $('#agk').onclick = function () { var g = atn(); if (!g && !quiet) { PV.info('Tap the squares first.'); return; }
        it.res = g === it.n ? '' : 'You covered ' + g + ' squares. The floor has ' + it.n + '.';
        finish(g === it.n, g, $('#agk'), it.why); };
      return;
    }
    if (it.kind === 'group') {   /* equal groups: tap the pile to fill bags of it.g; a full bag closes; count the bags */
      var left = it.n, bags = [0];
      var gimg = it.pic ? ' style="background:url(' + it.pic + ') center/90% no-repeat #fff8e6;border:2px solid #e3cf9e"' : '';
      PV.show(sc, head + STAGE.say(it.say) + '<div class="pile tapme" id="gpile"></div><div class="plates" id="gbags"></div><div class="runline" id="rl">' + (quiet ? '' : 'Tap the pile. ' + it.g + ' go in each bag.') + '</div>' +
        '<div style="text-align:right"><button class="trade" id="grk" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var gk = function (m) { var h = ''; for (var i = 0; i < m; i++) h += '<span class="tk"' + gimg + '></span>'; return h; };
      var drawG = function () { $('#gpile').innerHTML = left ? gk(left) : '<span class="pempty">All packed!</span>';
        $('#gbags').innerHTML = bags.filter(function (v, i) { return v || i === 0; }).map(function (v, i) { return '<div class="plate bag' + (v === it.g ? ' full' : '') + '"><span class="pname">Bag ' + (i + 1) + '</span><span class="pin">' + gk(v) + '</span></div>'; }).join(''); };
      $('#gpile').onclick = function () { if (!left) return; left--; var b = bags.length - 1; bags[b]++; if (bags[b] === it.g && left) bags.push(0); STAGE.tone([[520 + bags[b] * 40, .03, .05, 'sine']]); drawG(); };
      $('#grk').onclick = function () { var full = bags.filter(function (v) { return v === it.g; }).length;
        if (left && !quiet && full === 0) { PV.info('Tap the pile to pack a bag.'); return; }
        finish(!left && full === it.ans, full, $('#grk'), left ? 'Every one needs a bag. ' + (it.why || '') : it.why); };
      drawG(); return;
    }
    if (it.kind === 'findall') {   /* tap every card that makes the target, then Check */
      var fa = {};
      /* it.inline: the cards are the words of a text, tapped right where they stand (proofreading); it.tail[i] = what follows card i (punctuation, space).
         A tapped word is highlighted ("tap the subject", "the words that need a capital"); it is struck out only when he is marking mistakes:
         it.mark 'fix', or, when it.mark is not given, an ask that says wrong or mistake (seat BLEND, from 3L3's note). */
      var faFix = it.mark ? it.mark === 'fix' : /wrong|mistake/i.test(it.say || '');
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + (it.inline ? '<p class="fainl' + (faFix ? ' fix' : '') + '">' + (it.lead || '') + it.cards.map(function (c, i) { var t = (it.tail || [])[i] || ' ', m = t.match(/^(\S*)(\s*)$/) || ['', '', t];   /* the word and its punctuation never part at a line break */
          return '<span style="white-space:nowrap"><button class="fainw" data-fa="' + i + '">' + c + '</button>' + m[1] + '</span>' + (m[2] || ''); }).join('') + '</p>'
        : '<div class="fagrid">' + it.cards.map(function (c, i) { return '<button class="facard" data-fa="' + i + '">' + c + '</button>'; }).join('') + '</div>') +
        '<div style="text-align:right"><button class="trade" id="fak" style="font-size:22px;padding:12px 26px">Check</button></div>');
      $$('[data-fa]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.fa; fa[i] = !fa[i]; b.classList.toggle('on', !!fa[i]); STAGE.tone([[fa[i] ? 640 : 420, .04, .06, 'sine']]); }; });
      $('#fak').onclick = function () { var got = it.cards.filter(function (c, i) { return fa[i]; }); if (!got.length) { PV.info('Tap a card first.'); return; }
        var ok = got.length === it.find.length && got.slice().sort().join('\u0001') === it.find.slice().sort().join('\u0001');   /* each word as many times as the answer has it (REV-GR2 2026-12-22: g2-19 took has, have, has + any word for has, have, has, has) */
        finish(ok, got, $('#fak'), it.why); };
      return;
    }
    if (it.kind === 'arr') {   /* build an array: tap a square; everything above and left fills in */
      var ar = 0, ac = 0, M = it.max || 5;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="argrid" id="ag" style="grid-template-columns:repeat(' + M + ',1fr)"></div><p class="tcount" id="arc">Tap a square</p><div style="text-align:right"><button class="trade" id="ark" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var drawA = function () { var h = ''; for (var r = 1; r <= M; r++) for (var c = 1; c <= M; c++) h += '<button class="arc' + (r <= ar && c <= ac ? ' on' : '') + '" data-ac="' + r + ',' + c + '"></button>';
        $('#ag').innerHTML = h; $('#arc').textContent = ar ? ar + (ar === 1 ? ' row' : ' rows') + ' of ' + ac : 'Tap a circle';
        $$('[data-ac]').forEach(function (b) { b.onclick = function () { var p = b.dataset.ac.split(',').map(Number); ar = p[0]; ac = p[1]; STAGE.tone([[440 + ar * ac * 12, .04, .06, 'sine']]); drawA(); }; }); };
      $('#ark').onclick = function () { finish(ar === it.r && ac === it.c, ar + 'x' + ac, $('#ark'), it.why); };
      drawA(); return;
    }
    if (it.kind === 'pairs') {   /* tap two counters to pair them; when one or none is left, say odd or even */
      var sel = -1, pd = [], np = 0, PC = ['#e0452b', '#2c6aad', '#3c9a5f', '#e0a030', '#8a5cc2', '#d4598f', '#2a9d9d', '#9a6a3a'];
      PV.show(sc, head + STAGE.say(it.say) + '<div class="tkwrap" id="tw">' + Array.apply(null, Array(it.n)).map(function (_, i) { return '<button class="tk tkb" data-tk="' + i + '"></button>'; }).join('') + '</div><p class="tcount" id="pc">0 pairs</p><div class="hopbtns" id="oe" style="visibility:hidden"><button class="trade" data-oe="even">Even: no one left</button> <button class="trade" data-oe="odd">Odd: one left over</button></div>');
      var left = function () { return it.n - pd.length; };
      $$('[data-tk]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.tk; if (pd.indexOf(i) >= 0) return;
        if (sel < 0) { sel = i; b.classList.add('sel'); STAGE.tone([[560, .04, .06, 'sine']]); return; }
        if (sel === i) { sel = -1; b.classList.remove('sel'); return; }
        var a = $('[data-tk="' + sel + '"]'), col = PC[np % PC.length]; [a, b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('pr'); if (document.body.classList.contains('tok-pic')) { x.style.borderColor = col; x.style.boxShadow = 'inset 0 0 0 3px ' + col; } else x.style.backgroundColor = col; });
        pd.push(sel, i); np++; sel = -1; STAGE.tone([[660, .05, .08, 'sine']]); $('#pc').textContent = np + (np === 1 ? ' pair' : ' pairs') + (left() === 1 ? ', 1 left' : '');
        if (left() <= 1) $('#oe').style.visibility = 'visible'; }; });
      $$('[data-oe]').forEach(function (b) { b.onclick = function () { if (left() > 1) return; var ok = b.dataset.oe === (it.n % 2 ? 'odd' : 'even'); b.classList.add(ok ? 'pick' : 'nope'); finish(ok, b.dataset.oe, b, it.why); }; });
      return;
    }
    if (it.kind === 'bset') {   /* build a graph: tap the top of each bar to its number; Check */
      var bv = it.cats.map(function () { return 0; }), bk = it.keep || [];
      bk.forEach(function (i) { bv[i] = it.vals[i]; });
      PV.show(sc, head + STAGE.say(it.say) + (it.data || '') + '<div class="partbox" id="bg"></div><div style="text-align:right"><button class="trade" id="bsk" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var drawB = function () { $('#bg').innerHTML = PV.bars(it.cats, bv, { set: true, pic: it.pic, top: it.top });
        $$('[data-bc]').forEach(function (g) { g.onclick = function () { var p = g.dataset.bc.split(',').map(Number); if (bk.indexOf(p[0]) >= 0) return; bv[p[0]] = bv[p[0]] === p[1] ? p[1] - 1 : p[1]; STAGE.tone([[480 + bv[p[0]] * 40, .04, .06, 'sine']]); drawB(); }; }); };
      $('#bsk').onclick = function () { var ok = bv.every(function (v, i) { return v === it.vals[i]; }); finish(ok, bv.join(','), $('#bsk'), it.why); };
      drawB(); return;
    }
    if (it.kind === 'ineq') {   /* Level 6 (seat M2, g6-math quad7): he draws x op a on a number line it.lo..it.lo + 10 himself: taps the number
       for the dot, taps the dot to fill it (the number is in) or leave it open, then taps Smaller or Bigger for the arrow. Right when all three match. */
      var qlo = it.lo, qat = null, qfill = false, qdir = 0, qs = function (v) { return v < 0 ? '−' + (-v) : String(v); };
      var qwant = { a: it.a, fill: it.op === '≥' || it.op === '≤', dir: it.op === '>' || it.op === '≥' ? 1 : -1 };
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="iqbox" id="iqb"></div><div class="iqbtns"><button class="trade" id="iql">◀ Smaller</button> <button class="trade" id="iqr">Bigger ▶</button> <button class="trade" id="iqk">Check</button></div>');
      var drawQ = function () { var W = 560, X0 = 30, u = (W - 2 * X0) / 10, X = function (v) { return X0 + (v - qlo) * u; }, Y = 46, h = '<svg viewBox="0 0 ' + W + ' 96" style="width:100%;max-width:560px;height:auto;touch-action:manipulation" role="img" aria-label="a number line">';
        h += '<line x1="6" y1="' + Y + '" x2="' + (W - 6) + '" y2="' + Y + '" stroke="#7a4a12" stroke-width="3"/>';
        if (qat !== null && qdir) { var end = qdir > 0 ? W - 6 : 6; h += '<line x1="' + X(qat) + '" y1="' + Y + '" x2="' + end + '" y2="' + Y + '" stroke="#2f6fc0" stroke-width="9"/><polygon points="' + (qdir > 0 ? (W - 2) + ',' + Y + ' ' + (W - 20) + ',' + (Y - 12) + ' ' + (W - 20) + ',' + (Y + 12) : '2,' + Y + ' 20,' + (Y - 12) + ' 20,' + (Y + 12)) + '" fill="#2f6fc0"/>'; }
        for (var v = qlo; v <= qlo + 10; v++) h += '<line x1="' + X(v) + '" y1="' + (Y - 9) + '" x2="' + X(v) + '" y2="' + (Y + 9) + '" stroke="#7a4a12" stroke-width="2.5"/><text x="' + X(v) + '" y="' + (Y + 36) + '" font-size="20" font-weight="800" text-anchor="middle" fill="#3a2510">' + qs(v) + '</text>';
        if (qat !== null) h += '<circle cx="' + X(qat) + '" cy="' + Y + '" r="12" fill="' + (qfill ? '#2f6fc0' : '#fff') + '" stroke="#2f6fc0" stroke-width="4"/>';
        for (var w = qlo; w <= qlo + 10; w++) h += '<rect data-iq="' + w + '" x="' + (X(w) - u / 2) + '" y="0" width="' + u + '" height="96" fill="transparent" style="cursor:pointer"/>';
        var qrl = '<p class="runline">' + (qat === null ? 'Tap a number for the dot.' : (qfill ? 'Filled: ' + qs(qat) + ' is in.' : 'Open: ' + qs(qat) + ' is not in.') + ' Tap the dot to change it.') + '</p>';
        if (it.yard && $('#pvspots')) { $('#pvspots').innerHTML = '<div class="pv-iqyard">' + h + '</svg></div>'; $('#iqb').innerHTML = qrl; } else $('#iqb').innerHTML = h + '</svg>' + qrl;   /* it.yard (quad7): the line is painted on the scene */
        $$('[data-iq]').forEach(function (r) { r.onclick = function () { var v = +r.dataset.iq; if (v === qat) qfill = !qfill; else qat = v; STAGE.tone([[560, .04, .06, 'sine']]); drawQ(); }; }); };
      $('#iql').onclick = function () { qdir = -1; drawQ(); }; $('#iqr').onclick = function () { qdir = 1; drawQ(); };
      $('#iqk').onclick = function () { if (qat === null) { PV.info('Tap a number for the dot first.'); return; } if (!qdir) { PV.info('Tap Smaller or Bigger for the arrow.'); return; }
        var ok = qat === qwant.a && qfill === qwant.fill && qdir === qwant.dir;
        finish(ok, 'x ' + (qdir > 0 ? (qfill ? '≥' : '>') : (qfill ? '≤' : '<')) + ' ' + qs(qat), $('#iqk'), it.why); };
      drawQ(); return;
    }
    if (it.kind === 'plot') {   /* Level 4 (seat 2L, g4-math grid5): a coordinate grid 0..it.max (default 10) with axes numbered; it.pts = [[x, y, 'A'], ...] already on it;
       he taps one crossing to put his dot there (a new tap moves it), then Check. Right when his dot is at it.at = [x, y]. Nothing else uses this kind. */
      /* it.min (Level 7, seat M2): a negative start (e.g. -6) gives all four quadrants, the axes cross at (0, 0) */
      var M = it.max || 10, lo = it.min || 0, cs = 30, ox = 30, oy = 10, at = null, gx = function (x) { return ox + (x - lo) * cs; }, gy = function (y) { return oy + (M - y) * cs; }, sg = function (v) { return v < 0 ? '−' + (-v) : String(v); };
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="partbox" id="plb"></div>' + (it.readout ? '<p class="runline" id="plat">Tap the grid.</p>' : '') + '<div class="hopbtns"><button class="trade" id="plk">Check</button></div>');   /* it.readout: his point in words (a phone grid is small) */
      var drawP = function () { var h = '<svg viewBox="0 0 ' + (ox + (M - lo) * cs + 16) + ' ' + (oy + (M - lo) * cs + 34) + '" style="width:460px;max-width:90vw;max-height:62vh;height:auto;touch-action:manipulation" role="img" aria-label="a grid">';
        for (var i = lo; i <= M; i++) { h += '<line x1="' + gx(i) + '" y1="' + gy(lo) + '" x2="' + gx(i) + '" y2="' + gy(M) + '" stroke="' + (i ? '#e2d3b6' : '#3a2510') + '" stroke-width="' + (i ? 1.2 : 2.5) + '"/>' +
          '<line x1="' + gx(lo) + '" y1="' + gy(i) + '" x2="' + gx(M) + '" y2="' + gy(i) + '" stroke="' + (i ? '#e2d3b6' : '#3a2510') + '" stroke-width="' + (i ? 1.2 : 2.5) + '"/>' +
          (lo < 0 ? (i ? '<text x="' + gx(i) + '" y="' + (gy(0) + 18) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#2a1a08">' + sg(i) + '</text><text x="' + (gx(0) - 6) + '" y="' + (gy(i) + 5) + '" text-anchor="end" font-size="13" font-weight="800" fill="#2a1a08">' + sg(i) + '</text>' : '<text x="' + (gx(0) - 6) + '" y="' + (gy(0) + 18) + '" text-anchor="end" font-size="13" font-weight="800" fill="#2a1a08">0</text>')
          : '<text x="' + gx(i) + '" y="' + (gy(0) + 22) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#2a1a08">' + i + '</text>' + (i ? '<text x="' + (ox - 10) + '" y="' + (gy(i) + 5) + '" text-anchor="end" font-size="14" font-weight="800" fill="#2a1a08">' + i + '</text>' : '')); }
        (it.pts || []).forEach(function (q) { h += '<circle cx="' + gx(q[0]) + '" cy="' + gy(q[1]) + '" r="7" fill="#1d5fa8"/><text x="' + (gx(q[0]) + 9) + '" y="' + (gy(q[1]) - 8) + '" font-size="16" font-weight="900" fill="#1d5fa8">' + (q[2] || '') + '</text>'; });
        if (at) h += '<circle cx="' + gx(at[0]) + '" cy="' + gy(at[1]) + '" r="9" fill="#e0452b" stroke="#3a2510" stroke-width="2"/>';
        if (it.shape) h += '<polygon points="' + it.shape.map(function (q) { return gx(q[0]) + ',' + gy(q[1]); }).join(' ') + '" fill="rgba(29,95,168,.22)" stroke="#1d5fa8" stroke-width="3"/>';   /* a shape he moves a corner of (tran9) */
        for (var x = lo; x <= M; x++) for (var y = lo; y <= M; y++) h += '<circle data-pl="' + x + ',' + y + '" cx="' + gx(x) + '" cy="' + gy(y) + '" r="13" fill="transparent" style="cursor:pointer"/>';
        $('#plb').innerHTML = h + '</svg>';
        $$('[data-pl]').forEach(function (g) { g.onclick = function () { at = g.dataset.pl.split(',').map(Number); STAGE.tone([[560, .04, .06, 'sine']]); drawP(); }; }); };
      $('#plk').onclick = function () { if (!at) { PV.info('Tap a crossing on the grid first.'); return; } var ok = at[0] === it.at[0] && at[1] === it.at[1];
        finish(ok, '(' + at.map(sg).join(', ') + ')', $('#plk'), it.why || ('Across ' + it.at[0] + ', then up ' + it.at[1] + '.')); };
      if (it.box && $('#pvspots')) {   /* on the scene (quad7): the grid lies on the picture; his dot is it.pin, the thing he puts there; it.path a dashed line on it (S1-FIX, slope9: the cable) */
        var big = PV.smallGrid(it.box, M - lo), gEl = big ? $('#plb') : $('#pvspots');   /* a phone: too small to tap on the picture, so the same grid comes into the screen, full size */
        if (big) { gEl.className = 'pv-biggrid'; $('#pvspots').innerHTML = ''; } else $('#plb').style.display = 'none';
        drawP = function () { gEl.innerHTML = PV.sceneGrid({ box: big ? PV.BIGBOX : it.box, panel: big || it.panel, min: lo, max: M, tap: true, pinSize: it.pinSize, path: it.path, paths: it.paths, pts: (it.pts || []).concat(at && !it.pin ? [[at[0], at[1], '']] : []), pins: (it.pins || []).concat(at && it.pin ? [[at[0], at[1], it.pin, it.pinT]].concat((it.pinCells || []).map(function (c) { return [at[0] + c[0], at[1] + c[1], it.pin, it.pinT]; }).filter(function (q) { return q[0] >= lo && q[0] <= M && q[1] >= lo && q[1] <= M; })) : []) });   /* it.pinCells: the other cells of his piece (tran9's L) */
          $('#pvsc').classList.add('asking'); if (it.readout && at && $('#plat')) $('#plat').textContent = (it.readout === true ? 'Your point: ' : it.readout) + '(' + at.map(sg).join(', ') + ')';
          $$('[data-pl]').forEach(function (g) { g.onclick = function () { at = g.dataset.pl.split(',').map(Number); STAGE.tone([[560, .04, .06, 'sine']]); drawP(); }; }); };
      }
      drawP(); return;
    }
    if (it.kind === 'shapes') {   /* tap the shape that fits */
      PV.show(sc, head + STAGE.say(it.say) + '<div class="partrow">' + it.opts.map(function (o, i) { return '<button class="card" data-sh="' + i + '">' + PV.poly(PV.SHP[o], { fill: '#fffdf5' }) + '</button>'; }).join('') + '</div>');
      $$('[data-sh]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.sh, ok = i === it.right; b.classList.add(ok ? 'pick' : 'nope'); finish(ok, i, b, it.why); }; });
      return;
    }
    if (it.kind === 'trace') {   /* tap every side (or corner) to count it; Check. it.find: only these corners or sides are right (tap every square corner; L23-G3 geo3) */
      var tm = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div class="partbox" id="tb"></div><p class="tcount" id="tc">0</p><div style="text-align:right"><button class="trade" id="trk" style="font-size:22px;padding:12px 26px">' + (it.find ? 'Check' : 'Done counting') + '</button></div>');
      var drawT = function () { $('#tb').innerHTML = PV.poly(it.pts, { tap: it.what, marked: tm }); $('#tc').textContent = tm.length + ' ' + it.what + (tm.length === 1 ? '' : 's');
        $$('[data-tp]').forEach(function (g) { g.onclick = function () { var i = +g.dataset.tp; if (tm.indexOf(i) >= 0) tm = tm.filter(function (x) { return x !== i; }); else tm.push(i); STAGE.tone([[520 + tm.length * 60, .04, .06, 'sine']]); drawT(); }; }); };
      $('#trk').onclick = function () { finish(it.find ? tm.length === it.find.length && it.find.every(function (x) { return tm.indexOf(x) >= 0; }) : tm.length === it.pts.length, tm.length, $('#trk'), it.why); };
      drawT(); return;
    }
    if (it.kind === 'dots') {   /* tap dots to make the corners of a shape; Check */
      var dp = [], W = 6, H = 4;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="partbox" id="db"></div><p class="tcount" id="dc">0 corners</p><div class="hopbtns"><button class="trade" id="dtu">Undo</button> <button class="trade" id="dtk">Check</button></div>');
      var drawD = function () { var h = '<svg class="dotgrid" viewBox="-10 -10 ' + (W * 40 + 0) + ' ' + (H * 40 + 0) + '">';
        if (dp.length > 1) h += '<polygon points="' + dp.map(function (p) { return (p[0] * 40) + ',' + (p[1] * 40); }).join(' ') + '" fill="rgba(224,160,48,.35)" stroke="#3a2510" stroke-width="3" stroke-linejoin="round"/>';
        for (var r = 0; r < H; r++) for (var c = 0; c < W; c++) { var k = -1; dp.forEach(function (p, j) { if (p[0] === c && p[1] === r) k = j; });
          h += '<g data-dt="' + c + ',' + r + '" style="cursor:pointer"><circle cx="' + c * 40 + '" cy="' + r * 40 + '" r="16" fill="transparent"/><circle cx="' + c * 40 + '" cy="' + r * 40 + '" r="' + (k >= 0 ? 9 : 5) + '" fill="' + (k >= 0 ? '#e0452b' : '#6b5a48') + '"/></g>'; }
        $('#db').innerHTML = h + '</svg>'; $('#dc').textContent = dp.length + (dp.length === 1 ? ' corner' : ' corners');
        $$('[data-dt]').forEach(function (g) { g.onclick = function () { var p = g.dataset.dt.split(',').map(Number); if (dp.some(function (q) { return q[0] === p[0] && q[1] === p[1]; })) return; dp.push(p); STAGE.tone([[560, .04, .06, 'sine']]); drawD(); }; }); };
      $('#dtu').onclick = function () { dp.pop(); drawD(); };
      $('#dtk').onclick = function () { var bad = false; dp.forEach(function (p, i) { if (PV.line3(dp[(i + dp.length - 1) % dp.length], p, dp[(i + 1) % dp.length])) bad = true; });
        var m = dp.length, cross = false; for (var i = 0; i < m; i++) for (var j = i + 2; j < m; j++) { if (i === 0 && j === m - 1) continue; if (PV.xseg(dp[i], dp[(i + 1) % m], dp[j], dp[(j + 1) % m])) cross = true; }
        if (cross && !bad) { finish(false, m, $('#dtk'), 'The sides cross. Go around the edge. Try again.'); return; }
        var ok = dp.length === it.n && !bad;
        /* it.shape (g1-math shp, review g1-math-f-2l): 'rect' = 4 corners like the corner of a page; 'sq' = that and 4 sides the same length (a turned square counts) */
        if (ok && dp.length === 4 && (it.shape === 'rect' || it.shape === 'sq')) {
          var ed = dp.map(function (p, i) { var q = dp[(i + 1) % 4]; return [q[0] - p[0], q[1] - p[1]]; });
          var rt = ed.every(function (e, i) { var f = ed[(i + 1) % 4]; return e[0] * f[0] + e[1] * f[1] === 0; });
          var ln = ed.map(function (e) { return e[0] * e[0] + e[1] * e[1]; });
          ok = rt && (it.shape === 'rect' || ln.every(function (l) { return l === ln[0]; }));
        }
        finish(ok, dp.length, $('#dtk'), bad && dp.length >= 3 ? 'Three dots in a line make one side. Try again.' : it.why); };
      drawD(); return;
    }
    if (it.kind === 'hsq') {   /* a square of 100 (L23-G3 dec3): he shades it.n hundredths. The tab at the left of a row shades the whole row (a tenth = 10 hundredths); a square shades one; Check */
      var hs = {}, hsn = function () { return Object.keys(hs).filter(function (k) { return hs[k]; }).length; };
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="hsqbox"><div class="hsq" id="hsq"></div></div><div class="runline" id="rl"></div><div style="text-align:right"><button class="trade" id="hsk" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var drawH = function () { var h = '';
        for (var r = 0; r < 10; r++) { var full = true; for (var c = 0; c < 10; c++) if (!hs[r * 10 + c]) full = false;
          h += '<button class="hsr' + (full ? ' on' : '') + '" data-hr="' + r + '" aria-label="shade row ' + (r + 1) + '">▸</button>';
          for (c = 0; c < 10; c++) h += '<button class="hsc' + (hs[r * 10 + c] ? ' on' : '') + '" data-hc="' + (r * 10 + c) + '" aria-label="square ' + (r * 10 + c + 1) + '"></button>'; }
        $('#hsq').innerHTML = h; var g = hsn();
        $('#rl').innerHTML = quiet ? '' : g ? g + ' hundredth' + (g === 1 ? '' : 's') + ' = <b>' + (g === 100 ? '1.00' : '0.' + ('0' + g).slice(-2)) + '</b>' : 'Tap a row to shade 10. Tap a square to shade 1.';
        $$('[data-hc]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.hc; hs[k] = !hs[k]; STAGE.tone([[520 + (k % 10) * 30, .03, .05, 'sine']]); drawH(); }; });
        $$('[data-hr]').forEach(function (b) { b.onclick = function () { var r0 = +b.dataset.hr, on = b.classList.contains('on'); for (var c0 = 0; c0 < 10; c0++) hs[r0 * 10 + c0] = !on; STAGE.tone([[420 + r0 * 40, .05, .08, 'triangle']]); drawH(); }; }); };
      $('#hsk').onclick = function () { var g = hsn(); if (!g) { PV.info('Shade some squares first.'); return; } finish(g === it.n, g, $('#hsk'), it.why); };
      drawH(); return;
    }
    if (it.kind === 'shade') {   /* tap parts to shade them; Check */
      var on = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div class="partbox" id="pb"></div><div style="text-align:right"><button class="trade" id="shk" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var drawP = function () { $('#pb').innerHTML = PV.part(it.shape, it.n, { shaded: on, tap: true });
        $$('[data-pt]').forEach(function (g) { g.onclick = function () { var i = +g.dataset.pt, j = on.indexOf(i); if (j >= 0) on = on.filter(function (x) { return x !== i; }); else on.push(i); STAGE.tone([[640, .04, .06, 'sine']]); drawP(); }; }); };
      $('#shk').onclick = function () { finish(on.length === it.k, on.length, $('#shk'), it.why); };
      drawP(); return;
    }
    if (it.kind === 'equal') {   /* tap the shape that is cut into equal parts */
      PV.show(sc, head + STAGE.say(it.say) + '<div class="partrow">' + it.opts.map(function (o, i) { return '<button class="card" data-eq="' + i + '">' + PV.part(o[0], o[1], { unequal: o[2] }) + '</button>'; }).join('') + '</div>');
      $$('[data-eq]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.eq, ok = i === it.right; b.classList.add(ok ? 'pick' : 'nope'); finish(ok, i, b, it.why); }; });
      return;
    }
    if (it.kind === 'three') {   /* add three numbers: tap the two that make a ten first, then the total */
      var pk = [];
      PV.show(sc, head + STAGE.say(it.say || 'Tap two that make a ten.') + '<div class="cards three">' + it.nums.map(function (v, i) { return '<button class="card" data-t3="' + i + '"><b class="num">' + v + '</b>' + PV.pieces(0, Math.floor(v / 10), v % 10, 4) + '</button>'; }).join('') + '</div><div id="w"></div>');
      $$('[data-t3]').forEach(function (b) { b.onclick = function () {
        if ($('#w').innerHTML || pk.indexOf(+b.dataset.t3) >= 0) return;
        pk.push(+b.dataset.t3); b.classList.add('pick'); if (pk.length < 2) return;
        var x = it.nums[pk[0]], y = it.nums[pk[1]];
        if ((x + y) % 10) { finish(false, x + '+' + y, b, it.whyPair || ('Look at the ones: ' + (x % 10) + ' + ' + (y % 10) + ' is not 10. ' + it.why)); return; }
        STAGE.tone([[660, .06, .08, 'sine'], [880, .06, .08, 'sine', .07]]);
        var z = it.nums.filter(function (v, i) { return pk.indexOf(i) < 0; })[0];
        $('#w').innerHTML = '<div class="num" style="text-align:center">' + x + ' + ' + y + ' = <b style="color:#2e7a3c">' + (x + y) + '</b> &nbsp; ' + (x + y) + ' + ' + z + ' = ?</div><div id="w2"></div>';
        PV.pad($('#w2'), function (val, el) { finish(val === it.n, val, el, it.why); });
      }; });
      return;
    }
    if (it.kind === 'story') {   /* a word problem: read it, choose add or take away, then solve */
      PV.show(sc, head + STAGE.say(it.say || 'Read it. Add or take away?') + '<div class="story">' + (it.pic ? '<img src="' + it.pic + '" alt="">' : '') + '<div>' + it.lines.map(function (l) { return '<p>' + (quiet ? l.replace(/<\/?b>/g, '') : l) + '</p>'; }).join('') + '</div></div>' +
        '<div class="opbtns"><button class="pk" data-op="+">+ Add</button><button class="pk" data-op="-">− Take away</button></div><div id="w"></div>');
      $$('[data-op]').forEach(function (b) { b.onclick = function () {
        if ($('#w').innerHTML) return;
        var useAlt = it.alt && b.dataset.op === it.alt, ok = b.dataset.op === it.op || useAlt; b.classList.add(ok ? 'pick' : 'nope');
        if (useAlt) { it.why = it.altWhy || it.b + ' + <b>' + it.n + '</b> = ' + it.a + '.'; if (it.pay) it.pay = it.altPay || it.b + ' + ' + it.n + ' = ' + it.a + '!'; }   /* he added up: show his sentence, not the − one (FIX3 note on L1-MATH-E) */   /* it.alt: a second right sign (adding up to a missing part), shown as it.altEq */
        if (!ok) { finish(false, b.dataset.op, b, it.whyOp || it.why); return; }
        STAGE.tone([[660, .06, .08, 'sine']]);
        $('#w').innerHTML = '<div class="num" style="text-align:center">' + (useAlt ? it.altEq : it.a + (it.op === '+' ? ' + ' : ' − ') + it.b + ' = ?') + '</div><div id="w2"></div>';
        PV.pad($('#w2'), function (val, el) { finish(val === it.n, val, el, it.why); });
      }; });
      return;
    }
    if (it.kind === 'spell') {   /* WORD STUDY: hear a word (or read a clue) and spell it. Tap a letter tile to put it in the next empty box; tap a box to take its letter back; Check.
         it.n = the word; it.tiles = the letter tiles (default: the word's letters + 3 decoys, shuffled); it.hear = what the guide reads ("sat. Dan sat down. sat."); it.sent = a sentence with ___ (optional); it.clue = a meaning clue (optional) */
      var wd = String(it.n), tl = it.tiles || PV.tilesFor(wd), sx = [], hear = it.hear || wd, nb = it.chunk ? (it.boxes || 1) : Math.max(wd.length, it.boxes || 0);
      /* A GROWING LINE (audit 2026-12-20: "cat" showed 5 boxes right after Watch me taught 3 sounds, 3 boxes): when a maker asks for more
         boxes than letters so the count does not give the word away, he sees one box per letter he has put, plus one empty box for the next.
         The sound boxes of Watch me stay the only boxes whose number means something. */
      var grow = !it.chunk && (it.boxes || 0) > wd.length, nbMax = nb;
      var nbNow = function () { if (!grow) return nb; var last = -1; for (var i = 0; i < nbMax; i++) if (sx[i] != null) last = i; return Math.min(nbMax, last + 2); };   /* it.chunk: the tiles are word parts (con, vert), one part per box (Word Study 6-8, WS6) */   /* it.boxes: more boxes than letters, so the boxes do not give away the word's length */
      it.tiles = tl;
      /* FILL THE GAP and FIX IT (Word Study 2026-12-20, WS2's ask): it.parts = the word in parts (['h', 'ea', 'd']); it.gap = the parts left
         empty (he drops only those in: the tiles are the right part and its look-alikes). it.fix = {at, put}: every part is shown, but part
         "at" shows the wrong "put"; he taps the wrong one to take it out, then puts the right one. Tapping a right part is a slip (it is not first-try right). */
      var fx = {}, slip = false;
      if (it.parts) { nb = it.parts.length; it.parts.forEach(function (p, i) { if (!it.gap || it.gap.indexOf(i) < 0) fx[i] = p; }); }
      if (it.fix) fx[it.fix.at] = it.fix.put;
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + (it.sent ? '<p class="spsent">' + it.sent.replace('___', '<span class="spgap">' + (it.boxes ? '_____' : wd.replace(/./g, '_ ')) + '</span>') + '</p>' : '') +
        (it.clue ? '<p class="spsent"><b>Clue:</b> ' + it.clue + '</p>' : '') + '<div id="spw"></div>');
      /* ON THE SCENE (Word Study 2026-12-20, check S1): it.at = {x, y, w} in % of the scene picture: the boxes sit on that thing in the
         scene (the sign, the jar's label, the door), so he writes the word onto the place where it belongs; tiles stay beside it. */
      var onSc = null, boxH = function () { return '<div class="spboxes' + (onSc ? ' pv-onboxes' : '') + '">' + Array.apply(null, Array(nbNow())).map(function (c, i) { return fx[i] != null ? '<button class="spbox on given' + (it.parts ? ' chunk' : '') + '" data-sx="' + i + '" aria-label="box ' + (i + 1) + '">' + fx[i] + '</button>' : '<button class="spbox' + (it.chunk || it.parts ? ' chunk' : '') + (grow ? ' grow' : '') + (sx[i] == null && grow ? ' next' : '') + (sx[i] != null ? ' on' : '') + '" data-sx="' + i + '" aria-label="box ' + (i + 1) + '">' + (sx[i] != null ? tl[sx[i]] : '') + '</button>'; }).join('') + '</div>'; };
      var drawSp = function () {
        if (onSc) { onSc.innerHTML = '<div class="pv-onsc" style="left:' + it.at.x + '%;top:' + it.at.y + '%;width:' + (it.at.w || 40) + '%">' + boxH() + '</div>'; PV.keepIn(onSc); }
        $('#spw').innerHTML = '<div class="sphear"><button class="trade" id="sph">🔊 Hear it</button></div>' + (onSc ? '' : boxH()) +
          '<div class="sptiles">' + tl.map(function (t, i) { return '<button class="sptile' + (it.chunk ? ' chunk' : '') + '" data-st="' + i + '"' + (sx.indexOf(i) >= 0 ? ' disabled' : '') + '>' + t + '</button>'; }).join('') + '</div>' +
          '<div style="text-align:right"><button class="trade" id="spk" style="font-size:22px;padding:12px 26px">Check</button></div>';
        $('#sph').onclick = function () { STAGE.speak(hear); };
        $$('[data-st]', $('#spw')).forEach(function (b) { b.onclick = function () { var e = -1; for (var i = 0; i < nb; i++) if (sx[i] == null && fx[i] == null) { e = i; break; } if (e < 0) return; sx[e] = +b.dataset.st; STAGE.tone([[560 + 40 * e, .05, .08, 'sine']]); drawSp(); }; });
        $$('[data-sx]', onSc || $('#spw')).forEach(function (b) { b.onclick = function () { var i = +b.dataset.sx;
          if (fx[i] != null) { if (it.fix && i === it.fix.at) { delete fx[i]; STAGE.tone([[420, .05, .08, 'sine']]); drawSp(); } else if (it.fix) { slip = true; STAGE.tone([[200, .08, .12, 'square']]); PV.info('That one is right.'); } return; }
          if (sx[i] == null) return; sx[i] = null; drawSp(); }; });
        $('#spk').onclick = function (e) { var got = ''; for (var i = 0; i < nb; i++) { if (fx[i] != null) { got += fx[i]; continue; } if (sx[i] == null) { if ((it.parts || i < wd.length) && !it.boxes) { PV.info('Fill every box.'); return; } continue; } got += tl[sx[i]]; } if (!got) { PV.info('Tap the letters.'); return; }
          var okS = got === wd && !slip; $$('.spbox', onSc || $('#spw')).forEach(function (bx) { if (bx.textContent) bx.classList.add(okS ? 'good' : 'bad'); else if (grow) bx.remove(); });   /* the letters he put show right or wrong with the message (audit 2026-12-20: a wrong spelling stayed the 'put' colour under a red message) */
          finish(okS, got, e.currentTarget, it.why); };
      };
      onSc = it.at ? $('#pvspots') : null; if (onSc && $('#pvsc')) $('#pvsc').classList.add('asking'); if (onSc && $('#spw')) $('#spw').parentNode.classList.add('pv-sponsc');   /* boxes are on the scene: a smaller clue picture and tiles keep Check on the screen (review 2026-12-20) */   /* after PV.show: the scene of THIS screen */
      drawSp(); STAGE.whenQuiet(function () { STAGE.speak(hear); }, 450); return;   /* the word comes after the instruction is said (COORD proof) */
    }
    if (it.kind === 'sort') {   /* WORD STUDY: sort word cards into piles. Tap a card, then its pile (tap a card in a pile to take it back); Check when every card is in a pile.
         it.bins = pile names; it.cards = [[word, pile index], ...]. No right or wrong shows until Check. */
      var place = it.cards.map(function () { return -1; }), selS = -1;
      /* ON THE SCENE (Word Study 2026-12-20, check S1): it.places = [{x, y, w, h}] in %, one per pile: the piles are places in the
         scene (three shelves, three carts, three doors), and the cards go onto them there. */
      var soSc = null, soSide = false;
      var drawSo = function () {
        var binsH = it.bins.map(function (b, j) { var pl = soSc ? it.places[j] : null; return '<div class="sobin' + (pl ? ' pv-onbin' : '') + '" data-sb="' + j + '" role="button" tabindex="0"' + (pl ? ' style="left:' + pl.x + '%;top:' + pl.y + '%;width:' + (pl.w || 28) + '%;min-height:' + (pl.h || 20) + '%' + (pl.top ? ';transform:translate(-50%,0)' : '') + '"' : '')   /* pl.top: y is the top edge, it grows down (stacked shelves) */ + '><b>' + b + '</b><span>' + it.cards.map(function (c, i) { return place[i] === j ? '<button class="sochip" data-sr="' + i + '">' + c[0] + '</button>' : ''; }).join('') + '</span></div>'; }).join('');
        if (soSc) soSc.innerHTML = binsH;
        $('#sow').innerHTML = '<div class="socards">' + it.cards.map(function (c, i) { return place[i] < 0 ? '<button class="card socard' + (selS === i ? ' pick' : '') + '" data-so="' + i + '">' + c[0] + '</button>' : ''; }).join('') + '</div>' +
          (soSc ? '' : '<div class="sobins">' + binsH + '</div>') +
          '<div style="text-align:right"><button class="trade" id="sok" style="font-size:22px;padding:12px 26px">Check</button></div>';
        /* FIX-SORT-FOLD (2026-12-24), only for a lesson that asks (PV.run sortSide: true): on a wide screen, when the piles would push Check below the fold (a long play or passage above
           them, reading/r7-3), the piles go in the picture's column, under the picture, so he never scrolls to answer. Only then. */
        if (!soSc && PV.L && PV.L.sortSide && $('#pvsc') && innerWidth >= 1100) { var sb = $('#sow .sobins'), ck = $('#sok');
          if (soSide || (ck && ck.getBoundingClientRect().bottom > innerHeight - 8)) { soSide = true; var hold = $('#soside');
            if (!hold) { hold = document.createElement('div'); hold.id = 'soside'; hold.className = 'soside'; $('#pvsc').insertAdjacentElement('afterend', hold); }
            hold.innerHTML = ''; if (sb) hold.appendChild(sb); } }
        $$('[data-so]').forEach(function (b) { b.onclick = function () { selS = +b.dataset.so; STAGE.tone([[600, .04, .06, 'sine']]); drawSo(); }; });
        $$('[data-sr]').forEach(function (b) { b.onclick = function (e) { if (selS >= 0) return; e.stopPropagation(); place[+b.dataset.sr] = -1; drawSo(); };   /* with a card picked, a tap anywhere on the pile places it */ });
        $$('[data-sb]').forEach(function (b) { b.onclick = function () { if (selS < 0) { PV.info('Tap a card first.'); return; } place[selS] = +b.dataset.sb; selS = -1; STAGE.tone([[700, .05, .08, 'triangle']]); drawSo(); }; });
        $('#sok').onclick = function (e) { if (place.indexOf(-1) >= 0) { PV.info('Put every card in a pile.'); return; }
          var ok = it.cards.every(function (c, i) { return place[i] === c[1]; });
          if (ok) $$('[data-sr]').forEach(function (b) { var c = it.cards[+b.dataset.sr]; if (c && c[2]) b.innerHTML = c[2]; });   /* a card with a gap (Word Study) shows its whole word once sorted right */
          finish(ok, place.slice(), e.currentTarget, it.why); };
      };
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="sortw" id="sow"></div>');
      soSc = it.places && it.places.length >= it.bins.length ? $('#pvspots') : null; if (soSc && $('#pvsc')) $('#pvsc').classList.add('asking');   /* after PV.show: the scene of THIS screen */
      drawSo(); return;
    }
    if (it.kind === 'wbuild') {   /* GRAMMAR: build a sentence from word tiles. Tap a tile to add it to the line; tap a word in the line to take it back; Check.
         it.n = the sentence ("Eli ran to the sukkah."); it.extra = decoy tiles (optional); it.alt = other right orders (optional); it.low = show the first word small (optional); it.want (filled in) = its words and marks in order; it.tiles (filled in) = shuffled tiles */
      var wt = it.want = String(it.n).match(PV.WTOK), cap = function (w) { return w.charAt(0).toUpperCase() + w.slice(1); },
        wtl = it.tiles = it.tiles || (function () { var b = wt.slice(), src, o; if (it.low) b[0] = b[0].toLowerCase(); src = b.concat(it.extra || []);
          do { o = PV.shuf(src.map(function (x, i) { return i; })); } while (o.length > 1 && o.map(function (i) { return src[i]; }).join(' ') === b.join(' '));
          it.tilesX = o.map(function (i) { return i >= b.length; }); return o.map(function (i) { return src[i]; }); })(), wl = [],   /* it.tilesX[i]: tile i is a decoy */
        oks = [wt.join(' ')].concat((it.alt || []).map(function (a) { return String(a).match(PV.WTOK).join(' '); })),   /* it.alt: other right orders; it.low: the first word's tile is shown small and the line gives it its capital */
        /* FIX-WBUILD-FIRST-CAP (REV-FIX-G3-67-ALTS): a sentence that starts with a name ('Shmuli will come back soon.') is not low, so its line
           never gave a capital and a right order of its own that opens with another word ('Soon Shmuli will come back.') could never be judged
           right. When one of its right orders opens with another word, a sentence tile put first takes its capital too. Never a decoy: a
           capitals lesson's small decoy ('on' for 'On Monday ...', low:false) put first stays small and wrong. */
        capF = !it.low && !!it.tilesX && oks.some(function (o) { return o.split(' ')[0] !== wt[0]; }),
        first = function (i, k) { return k ? wtl[i] : (it.low || (capF && !it.tilesX[i])) ? cap(wtl[i]) : wtl[i]; };
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div id="wbw"></div>');
      var wlock = false, drawW = function () {
        $('#wbw').innerHTML = '<p class="wbline">' + (wl.length ? wl.map(function (ti, k) { return '<button class="wbw' + (/^[.?!,]$/.test(wtl[ti]) ? ' wbp' : '') + '" data-wl="' + k + '">' + first(ti, k) + '</button>'; }).join('') : '<span class="wbph">Tap the words in order.</span>') + '</p>' +
          '<div class="wbtiles">' + wtl.map(function (t, i) { return '<button class="wbt' + (/^[.?!,]$/.test(t) ? ' wbp' : '') + '" data-wb="' + i + '"' + (wl.indexOf(i) >= 0 ? ' disabled' : '') + '>' + t + '</button>'; }).join('') + '</div>' +
          '<div style="text-align:right">' + (it.undo ? '<button class="trade" id="wbu" style="font-size:20px;padding:12px 22px;margin-right:10px;background:#fff;color:#333"' + (wl.length ? '' : ' disabled') + '>Undo</button>' : '') + '<button class="trade" id="wbk" style="font-size:22px;padding:12px 26px">Check</button></div>';
        $$('[data-wb]', $('#wbw')).forEach(function (b) { b.onclick = function () { if (wlock) return; wl.push(+b.dataset.wb); STAGE.tone([[520 + 30 * wl.length, .04, .07, 'sine']]); drawW();
          if (it.undo) { var nx = $('#wbw [data-wb]:not([disabled])') || $('#wbk'); if (nx) nx.focus(); } }; });   /* a keyboard boy stays on the tiles */
        $$('[data-wl]', $('#wbw')).forEach(function (b) { b.onclick = function () { wl.splice(+b.dataset.wl, 1); drawW(); }; });
        if (it.undo) $('#wbu').onclick = function () { if (wlock) return; wl.pop(); drawW(); };   /* it.undo (MONDAY QA, g4-11): an Undo that takes the last word back */
        $('#wbk').onclick = function (e) { if (wlock) return; if (!wl.length) { PV.info('Tap a word first.'); return; }
          var got = wl.map(function (i, k) { return first(i, k); }), wok = oks.indexOf(got.join(' ')) >= 0;
          if (wok && it.undo) { wlock = true; var ub = $('#wbu'); if (ub) ub.disabled = true; }   /* right and checked: Undo and the keys stop (fresh review, g4-11) */
          finish(wok, PV.wjoin(got), e.currentTarget, it.why); };
      };
      drawW();
      if (it.undo) { var wel = document.getElementById('wbw'), wkey = function (e) { if (document.getElementById('wbw') !== wel) { document.removeEventListener('keydown', wkey); return; }   /* keys: Backspace takes the last word back, Enter checks */
        if (wlock) return;
        if (e.key === 'Backspace' && wl.length) { e.preventDefault(); wl.pop(); drawW(); } else if (e.key === 'Enter' && e.target && !/BUTTON/.test(e.target.tagName)) { e.preventDefault(); $('#wbk').click(); } };
        if (PV._wkey) document.removeEventListener('keydown', PV._wkey); PV._wkey = wkey; document.addEventListener('keydown', wkey); }
      return;
    }
    if (it.kind === 'pick') {   /* choose the reason: big text buttons */
      /* L.shufPicks (Grade 3-5 math): the choices come in a new order each time, so the right one is never always first (MISTAKES 3c). it.keep keeps the order (Yes / No) */
      if (PV.L && PV.L.shufPicks && !it.keep && !it._sh && it.opts && it.opts.length > 2) { var po = it.opts.map(function (x, j) { return [x, j]; }).sort(function () { return Math.random() - .5; });
        it.right = po.map(function (x) { return x[1]; }).indexOf(it.right); it.opts = po.map(function (x) { return x[0]; }); it._sh = true; }
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="picks">' + it.opts.map(function (o, i) { return '<button class="pk" data-c="' + i + '">' + o + PV.hearBtn(o) + '</button>'; }).join('') + '</div>');
      $$('[data-c]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.c, ok = i === it.right; b.classList.add(ok ? 'pick' : 'nope'); finish(ok, i, b, it.why); }; });
      PV.wireHear();
      return;
    }
    if (it.kind === 'who' || it.kind === 'compare') {
      /* L.shufPicks also moves the people and the number cards, so the right one never stands in the same place each time (MISTAKES 3c, 85) */
      if (PV.L && PV.L.shufPicks && !it.keep && !it._sh && it.opts && it.opts.length > 2) { var wo = PV.shuf(it.opts.map(function (x, j) { return [x, j]; }));
        it.right = wo.map(function (x) { return x[1]; }).indexOf(it.right); it.opts = wo.map(function (x) { return x[0]; }); it._sh = true; }
      var cards = it.kind === 'who' ? it.opts.map(function (o, i) { return '<button class="card" data-c="' + i + '">' + (o.pic ? '<img src="' + o.pic + '" alt="' + o.name + '">' : '') + '<small>' + o.name + ' says</small><b>' + o.say + '</b>' + PV.hearBtn(o.name + ' says: ' + o.say) + '</button>'; })
        : it.opts.map(function (n, i) { return '<button class="card" data-c="' + i + '"><b class="num">' + n + '</b></button>'; });
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="cards' + (it.kind === 'who' ? ' who' + (it.opts.some(function (o) { return String(o.say).replace(/<[^>]+>/g, '').length > 14; }) ? ' long' : '') : '') + '" style="margin-top:14px">' + cards.join('') + '</div>');
      $$('[data-c]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.c, ok = i === it.right; b.classList.add(ok ? 'pick' : 'nope'); finish(ok, i, b, it.why); }; });
      PV.wireHear();
      return;
    }
    if (it.kind === 'sign') {   /* tap <, = or > between two numbers */
      var pa = it.pics ? '<div class="picbox" style="min-height:0">' + PV.pieces.apply(null, PV.hto(it.a).concat([6])) + '</div>' : '', pb = it.pics ? '<div class="picbox" style="min-height:0">' + PV.pieces.apply(null, PV.hto(it.b).concat([6])) + '</div>' : '';
      PV.show(sc, head + STAGE.say(it.say || 'Tap the right sign.') + '<div class="cmp' + (Math.max(it.a, it.b) >= 10000 ? ' bigs' : '') + '"><div>' + pa + '<b class="num">' + (it.la || PV.big(it.a)) + '</b></div><div class="signs">' + ['<', '=', '>'].map(function (g) { return '<button class="sg" data-g="' + g + '">' + g + '</button>'; }).join('') + '</div><div>' + pb + '<b class="num">' + (it.lb || PV.big(it.b)) + '</b></div></div>');
      var want = it.a > it.b ? '>' : it.a < it.b ? '<' : '=';
      $$('[data-g]').forEach(function (b) { b.onclick = function () { var ok = b.dataset.g === want; b.classList.add(ok ? 'pick' : 'nope'); finish(ok, b.dataset.g, b, it.why || PV.whyCmp(it.a, it.b)); }; });
      return;
    }
    if (it.kind === 'rank') {   /* tap the numbers from smallest to biggest */
      var got = [], sorted = it.nums.slice().sort(function (x, y) { return x - y; });
      PV.show(sc, head + STAGE.say(it.say || 'Tap from <em>smallest</em> to <em>biggest</em>.') + '<div class="cards" id="rk">' + it.nums.map(function (n, i) { return '<button class="card" data-r="' + i + '"><b class="num">' + PV.big(n) + '</b><small class="rk"></small></button>'; }).join('') + '</div><div class="slipline" id="rl"></div>');
      $$('[data-r]').forEach(function (b) { b.onclick = function () {
        if (b.classList.contains('pick')) return; got.push(it.nums[+b.dataset.r]); b.classList.add('pick'); $('.rk', b).textContent = '#' + got.length;
        $('#rl').innerHTML = got.map(function (n) { return '<span class="sl full" style="display:inline-grid;place-items:center">' + PV.big(n) + '</span>'; }).join(it.sep != null ? it.sep : '<b>&lt;</b>');   /* it.sep (Level K, K1M): what stands between the numbers, e.g. a comma before < is taught */
        if (got.length === it.nums.length) { var ok = got.join() === sorted.join(); finish(ok, got, b, ok ? '' : (it.why || 'Compare hundreds first, then tens. In order: <b>' + sorted.map(PV.big).join(' &lt; ') + '</b>.')); }
      }; });
      return;
    }
    if (it.kind === 'make') {   /* make the biggest or smallest number from 3 digit cards */
      var dg = it.digits.slice(), used = [], line = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div id="w"></div>');
      var drawM = function () {
        $('#w').innerHTML = '<div class="chartwrap"><div class="chart">' + PV.PLACE.map(function (p, i) { return '<div class="pl' + (i === line.length ? ' cur' : '') + '"><small>' + p + '</small><b>' + (line[i] == null ? '' : line[i]) + '</b></div>'; }).join('') + '</div>' +
          '<div class="tiles">' + dg.map(function (d, i) { return '<button class="tile" data-i="' + i + '"' + (used.indexOf(i) >= 0 ? ' disabled' : '') + '>' + d + '</button>'; }).join('') + '<button class="tile" data-i="x" aria-label="start again">↺</button></div>' +
          '<div class="st-nav" style="justify-content:center"><button class="st-go" id="mkck">Check</button></div></div>';
        $$('[data-i]', $('#w')).forEach(function (b) { b.onclick = function () { if (b.dataset.i === 'x') { used = []; line = []; drawM(); return; } if (line.length >= 3) return; used.push(+b.dataset.i); line.push(dg[+b.dataset.i]); drawM(); }; });
        $('#mkck').onclick = function (e) { if (line.length < 3) { PV.info('Use all three cards.'); return; } var v = +line.join(''); finish(v === it.n && line[0] !== 0, v, e.currentTarget, it.why); };
      };
      drawM(); return;
    }
    if (it.kind === 'hop') {   /* count up on a number line with +10 and +1 hops from it.from to it.to, then say how far */
      var at = it.from, hops = [];
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div id="hl"></div><div class="hopbtns"><button class="trade" data-h="10">Hop +10</button><button class="trade" data-h="1">Hop +1</button><button class="trade brk" data-h="u">Undo</button></div><div id="w"></div>');
      var drawH = function () {
        $('#hl').innerHTML = PV.hopline(it.from, it.to, at, hops);
        if (at === it.to && !$('#w').innerHTML) { if (!quiet) PV.info('You landed on ' + it.to + '! How far did you hop?'); PV.pad($('#w'), function (val, el) { finish(val === it.n, val, el, it.why || ('Add your hops: <b>' + it.n + '</b>.')); }); }
        if (at > it.to && !quiet) PV.info('Too far! Undo a hop.');
      };
      $$('[data-h]').forEach(function (b) { b.onclick = function () { if (at === it.to) return; var h = b.dataset.h; if (h === 'u') { if (hops.length) at -= hops.pop(); } else { hops.push(+h); at += +h; STAGE.tone([[500 + hops.length * 30, .06, .08, 'sine']]); } drawH(); }; });
      drawH(); return;
    }
    if (it.kind === 'discs') {   /* place-value discs to the millions (Singapore): tap a bin to lay a disc, tap a disc to take it back; trade 10 for 1 to the left, break 1 into 10 to the right. it.places 4-7, it.start [digits], it.counts, it.brk */
      var np = it.places || String(it.n).length, dv = (it.start || []).slice(), DL = 19, pw = function (i) { return Math.pow(10, np - 1 - i); };
      while (dv.length < np) dv.unshift(0);
      var dname = function (i) { return PV.PLACES7[7 - np + i]; }, dlab = function (i) { return PV.fmt(pw(i)); };
      PV.show(sc, head + STAGE.say(it.say || ('Make <em>' + PV.fmt(it.n) + '</em>.')) + (it.show || '') + '<div id="w"></div>');
      var drawDs = function () {
        var h = '<div class="dmat" style="--np:' + np + '"><div class="dbins">';
        for (var i = 0; i < np; i++) h += '<button class="dbin" data-da="' + i + '"' + (dv[i] >= DL ? ' disabled' : '') + ' aria-label="add a ' + dlab(i) + ' disc"><i class="disc dk' + (np - 1 - i) + '">' + dlab(i) + '</i></button>';
        h += '</div><div class="dcols">';
        for (var c = 0; c < np; c++) { var ds2 = ''; for (var k = 0; k < dv[c]; k++) ds2 += '<button data-dr="' + c + '" aria-label="take back a ' + dlab(c) + ' disc"><i class="disc dk' + (np - 1 - c) + '">' + dlab(c) + '</i></button>';
          h += '<div class="dcol' + (dv[c] > 9 ? ' over' : '') + '"><h3>' + dname(c) + '</h3><div class="dgrp">' + ds2 + '</div><div class="cnt">' + (it.counts || dv[c] > 9 ? dv[c] : '') + '</div></div>'; }
        h += '</div><div class="mat-act"><span>';
        for (var t = 1; t < np; t++) if (dv[t] >= 10) h += '<button class="trade" data-dt="' + t + '">Trade 10 × ' + dlab(t) + ' for 1 × ' + dlab(t - 1) + '</button> ';
        if (it.brk) for (var bk = 0; bk < np - 1; bk++) if (dv[bk] > 0 && dv[bk + 1] <= DL - 10) h += '<button class="trade brk" data-db="' + bk + '">Break a ' + dlab(bk) + '</button> ';
        h += '</span><button class="st-go" id="dck">Check</button></div></div>';
        $('#w').innerHTML = h;
        $$('[data-da]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.da; if (dv[i] >= DL) return; dv[i]++; STAGE.tone([[440 + 60 * (np - i), .05, .08, 'sine']]); drawDs(); }; });
        $$('[data-dr]').forEach(function (b) { b.onclick = function () { dv[+b.dataset.dr]--; drawDs(); }; });
        $$('[data-dt]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.dt; dv[i] -= 10; dv[i - 1]++; STAGE.tone([[700, .08], [940, .12]]); if (!quiet) PV.info('10 × ' + dlab(i) + ' = 1 × ' + dlab(i - 1) + '!'); drawDs(); }; });
        $$('[data-db]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.db; dv[i]--; dv[i + 1] += 10; STAGE.tone([[940, .08], [700, .12]]); drawDs(); }; });
        $('#dck').onclick = function (e) {
          var val = 0; for (var i = 0; i < np; i++) val += dv[i] * pw(i);
          if (dv.some(function (x) { return x > 9; }) && val === it.n) { PV.info('Right amount! Now trade 10 for 1.'); return; }
          var why = it.why; if (!why) { var want = String(it.n).padStart(np, '0'); for (var q = 0; q < np; q++) if (dv[q] !== +want[q]) { why = 'You have ' + dv[q] + ' ' + dname(q) + '. ' + PV.fmt(it.n) + ' needs <b>' + want[q] + ' ' + dname(q) + '</b>.'; break; } }
          finish(val === it.n, val, e.currentTarget, why || '');
        };
      };
      drawDs(); return;
    }
    if (it.kind === 'expr') {   /* EXPRESSIONS (Grade 4): it.t = a tree from PV.X (numbers, or { o, a, b, p }: p = in ( )). He taps the sign to do first (a part
         whose two sides are numbers: inside ( ) first, else left to right), writes what it makes, and the expression gets shorter, until one number is left. */
      var xt = JSON.parse(JSON.stringify(it.t)), xsel = null, xbad = false;
      var xget = function (t, p) { for (var q = 1; q < p.length; q++) t = t[p[q]]; return t; };
      var xok = function (t) { return typeof t === 'object' && typeof t.a === 'number' && typeof t.b === 'number'; };
      var xseq = function () { var t = JSON.parse(JSON.stringify(it.t)), out = [], first = function (u, p) { if (typeof u !== 'object') return null; if (xok(u)) return p; return first(u.a, p + 'a') || first(u.b, p + 'b'); };
        for (var g = 0; g < 20 && typeof t === 'object'; g++) { var p = first(t, 'r'), u = xget(t, p), v = PV.xval(u); out.push([p, String(v)]);
          if (p === 'r') t = v; else xget(t, p.slice(0, -1))[p.slice(-1)] = v; } return out; };
      it._steps = xseq();
      var xr = function (t, p) { if (typeof t !== 'object') return '<span class="xn">' + (t < 0 ? (p.slice(-1) === 'b' ? '(' + PV.signed(t) + ')' : PV.signed(t)) : PV.fmt(t)) + '</span>';   /* a negative after a sign sits in ( ) */
        var on = xsel === p, inner = t.o === '^' && typeof t.b === 'number' ? xr(t.a, p + 'a') + '<button class="xo xpow' + (on ? ' on' : '') + '" data-xo="' + p + '" aria-label="to the power of ' + t.b + '">' + t.b + '</button>'
          : xr(t.a, p + 'a') + '<button class="xo' + (on ? ' on' : '') + '" data-xo="' + p + '">' + t.o + '</button>' + xr(t.b, p + 'b');
        return '<span class="xg' + (on ? ' on' : '') + '">' + (t.p ? '<span class="xp">' + (t.p === 2 ? '[' : '(') + '</span>' : '') + inner + (t.p ? '<span class="xp">' + (t.p === 2 ? ']' : ')') + '</span>' : '') + '</span>'; };
      PV.show(sc, head + STAGE.say(it.say || 'Work it out, one part at a time.') + (it.show || '') + '<div class="xexp" id="xe"></div><div class="runline" id="rl"></div><div id="w"></div>');
      var drawX = function () {
        $('#xe').innerHTML = xr(xt, 'r');
        if (!quiet) $('#rl').innerHTML = xsel ? 'Write what this part makes.' : 'Tap the sign to do first.';
        $('#w').innerHTML = '';
        $$('#xe [data-xo]').forEach(function (b) { b.onclick = function () { if (xsel) return; var p = b.dataset.xo, u = xget(xt, p);
          if (!xok(u)) { finish(false, 'sign ' + u.o, b, it.whyFirst || ('Do the part in ( ) first. With no ( ), go from left to right. ' + (it.why || ''))); return; }
          STAGE.tone([[620, .05, .08, 'sine']]); xsel = p; drawX();
          PV.pad($('#w'), function (val, el) { var want = PV.xval(u), last = xsel === 'r';
            if (val !== want) { if (!quiet) { finish(false, val, el, (u.o === '^' ? PV.signed(u.a) + '<sup>' + u.b + '</sup>' : PV.signed(u.a) + ' ' + u.o + ' ' + PV.signed(u.b)) + ' = ' + PV.signed(want) + '. ' + (it.why || '')); return; } xbad = true; }
            if (it.onStep && val === want && !xbad) it.onStep(xsel, want);   /* it.onStep (g5 ord6, opt-in): the lesson shows each part as it is worked (the market bill) */
            if (last) { finish(!xbad && val === it.n, val, el, it.why); return; }
            xget(xt, xsel.slice(0, -1))[xsel.slice(-1)] = want; xsel = null; STAGE.tone([[700, .05, .08, 'sine']]); drawX(); }, 6, { neg: it.neg }); }; });
      };
      drawX(); if (it.on) PV.workOn(it, $('#xe'));   /* it.on (L68-REST 2026-12-22, check S1): the expression is written on its place in the scene (the market sign); the keypad stays in the card */
      return;
    }
    if (it.kind === 'barq') {   /* THE BAR MODEL WITH A LETTER (Grade 4): it.top = the whole bar (a number or the letter), it.parts = the parts below (numbers or the letter);
         he taps the sign that finds the letter (it.op, from it.a and it.b), then writes it. it.L = the letter (default n). */
      var bL = it.L || 'n', bst = 0, cell = function (v) { return v === bL ? '<b class="blet">' + bL + '</b>' : PV.fmt(v); };
      /* it.rows (compare, "times as many"): [[name, [boxes], total label or ''], ...]; each box is one same-size part, so 3 times as many is 3 boxes */
      var bmx = it.rows ? Math.max.apply(null, it.rows.map(function (r) { return r[1].length; }).concat([8])) : 0, bw = 'width:calc((100% - ' + 4 * (bmx - 1) + 'px) / ' + bmx + ')';
      var bar = it.rows ? '<div class="barq bqcmp">' + it.rows.map(function (r) { return '<div class="bqrow"><span class="bqn">' + r[0] + '</span><div class="bqbx">' +
          r[1].map(function (v) { return '<div class="bqp" style="' + bw + '">' + cell(v) + '</div>'; }).join('') + '</div><span class="bqt">' + (r[2] !== '' && r[2] != null ? '= ' + cell(r[2]) : '') + '</span></div>'; }).join('') + '</div>' :
        '<div class="barq"><div class="bqrow"><div class="bqtop">' + cell(it.top) + '</div></div><div class="bqrow">' +
        it.parts.map(function (v) { return '<div class="bqp">' + cell(v) + '</div>'; }).join('') + '</div></div>';
      PV.show(sc, head + STAGE.say(it.say || 'Find ' + bL + '.') + (it.show || '') + bar + '<div class="runline" id="rl"></div><div class="opbtns" id="bqo"></div><div id="w"></div>');
      if (it.on) PV.workOn(it, $('#rl').previousElementSibling);   /* it.on (L68-REST 2026-12-22, check S1): the bar lies on its place in the scene (the table by the jars) */
      var drawB = function () {
        if (!quiet) $('#rl').innerHTML = bst ? 'Work it out.' : 'Which sign finds ' + bL + '?';
        $('#bqo').innerHTML = bst ? '<div class="num" style="text-align:center">' + bL + ' = ' + PV.fmt(it.a) + ' ' + it.op + ' ' + PV.fmt(it.b) + '</div>' :
          ['+', '−', '×', '÷'].map(function (o) { return '<button class="pk bqsign" data-bo="' + o + '">' + o + '</button>'; }).join('');
        $$('[data-bo]').forEach(function (b) { b.onclick = function () { if (b.dataset.bo !== it.op) { finish(false, 'sign ' + b.dataset.bo, b, it.whyOp || it.why); return; }
          STAGE.tone([[620, .05, .08, 'sine']]); bst = 1; drawB(); PV.pad($('#w'), function (val, el) { finish(val === it.n, val, el, it.why); }, 6); }; });
      };
      drawB(); return;
    }
    /* PV.workOn(it, sel) (G4-FIX 2026-12-22, check S1): it.on = [x0, y0, x1, y1] in % of the scene picture (the order sheet, the packing
       list): the written work (sel: the long division, the two rows, the answer line) moves onto that place in the picture, shrunk to fit;
       the keypad and the step line stay in the task card. Under 700 px the work stays in the card (too small to read on a phone). */
    if (it.kind === 'mcol') {   /* MULTIPLY IN COLUMNS (Grade 4): it.a (2-4 digits) × it.b (1 digit). From the ones: he types the column's total, the digit times b plus what was
         carried (7 × 6 = 42: writes 2, carries 4); the last column writes its whole total. it._steps = the totals, for the test and the why. */
      var mD = String(it.a).split('').map(Number), mL = mD.length, mc = 0, mw = [], mcar = [], mk = mL - 1, mbuf = '', mbad = false;
      it._steps = []; (function () { var c = 0; for (var k = mL - 1; k >= 0; k--) { var t = mD[k] * it.b + c; it._steps.push(String(t)); c = Math.floor(t / 10); } })();
      PV.show(sc, head + STAGE.say(it.say || ('Multiply ' + PV.fmt(it.a) + ' × ' + it.b + ' in columns.')) + (it.show || '') + '<div id="w"></div>');
      var drawM = function () {
        var cells = function (arr, cls) { return '<div class="mrow ' + cls + '"><span></span>' + arr.map(function (x, k) { return '<span class="' + (mk >= 0 && k - 1 === mk ? 'cur' : '') + '">' + (x == null ? '' : x) + '</span>'; }).join('') + '</div>'; };
        var top = [null].concat(mD), car = [null].concat(mD.map(function (x, k) { return mcar[k] ? mcar[k] : null; })), bot = [null].concat(mD.map(function () { return null; }));
        bot[bot.length - 1] = it.b;
        var ans = [null].concat(mD.map(function () { return null; }));
        mw.forEach(function (v, j) { var k = mL - 1 - j; if (k === 0 && j === mL - 1) { var s2 = String(v); ans[1] = +s2.slice(-1); if (s2.length > 1) ans[0] = +s2.slice(0, -1); } else ans[k + 1] = v % 10; });
        var last = mk === 0, cur = mk >= 0 ? mD[mk] + ' × ' + it.b + (mc ? ' + ' + mc + ' carried' : '') + ' = <b class="tot">' + (mbuf || '?') + '</b>' : '';
        $('#w').innerHTML = '<div style="text-align:center"><div class="mcol">' + cells(car, 'mcar') + cells(top, '') + '<div class="mrow mx"><span>×</span>' + bot.map(function (x, k) { return '<span class="' + (mk >= 0 && k - 1 === mk ? 'cur' : '') + '">' + (x == null ? '' : x) + '</span>'; }).join('') + '</div>' + cells(ans, 'mans') + '</div></div>' + (mk < 0 ? '' :
          '<div class="arun">' + cur + '</div><div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button data-k="' + n + '">' + n + '</button>'; }).join('') + '<button data-k="del" aria-label="erase">⌫</button><button class="ck" data-k="ck">' + (last ? 'Check' : 'Write') + '</button></div>');
        PV.workOn(it, '.mcol');   /* it.on: the columns on the order slip in the picture (G4-FIX 2026-12-22) */
        $$('#w [data-k]').forEach(function (bt) { bt.onclick = function () { var kk = bt.dataset.k;
          if (kk === 'del') { mbuf = mbuf.slice(0, -1); drawM(); return; }
          if (kk !== 'ck') { if (mbuf.length < 3) mbuf = (mbuf === '0' ? '' : mbuf) + kk; drawM(); return; }
          if (!mbuf) { PV.info('Type a number first.'); return; }
          var want = mD[mk] * it.b + mc, v = +mbuf, wh = mD[mk] + ' × ' + it.b + ' = ' + mD[mk] * it.b + (mc ? ', plus ' + mc + ' carried = ' + want : '') + '.';
          if (v !== want && !quiet) { finish(false, v, bt, wh + (mk ? ' Write ' + want % 10 + ', carry ' + Math.floor(want / 10) + '.' : '')); return; }
          if (v !== want) { mbad = true; v = want; }
          mw.push(v); mbuf = '';
          if (mk === 0) { mk = -1; drawM(); finish(!mbad, mbad ? -1 : it.n, $('.mcol'), it.why || wh); return; }
          mc = Math.floor(v / 10); if (mk > 0 && mc) mcar[mk - 1] = mc; mk--; STAGE.tone([[560 + 40 * (mL - mk), .05, .08, 'sine']]); drawM(); }; });
      };
      drawM(); return;
    }
    if (it.kind === 'mul2') {   /* MULTIPLY BY 2 DIGITS, the standard way (Grade 5): it.a (2-4 digits) × it.b (2 digits). Row 1: a × the ones digit; row 2: a × the tens
         (a 0 holds the ones place); then he adds the two rows. it._steps = row 1, row 2, the total. */
      var mo = it.b % 10, mt = it.b - mo, mr = [it.a * mo, it.a * mt], mv = [], mi = 0, mbuf = '', mbad = false;
      it._steps = [String(mr[0]), String(mr[1]), String(it.a * it.b)];
      PV.show(sc, head + STAGE.say(it.say || ('Multiply ' + PV.fmt(it.a) + ' × ' + it.b + '.')) + (it.show || '') + '<div id="w"></div>');
      var drawM = function () {
        var line = function (t, cls, sign) { return '<div class="mrow ' + (cls || '') + '"><span class="ms">' + (sign || '') + '</span><span class="mn">' + t + '</span></div>'; };
        var cell = function (k) { return mv[k] != null ? PV.fmt(mv[k]) : k === mi ? '<b class="tot">' + (mbuf ? PV.fmt(mbuf) : '?') + '</b>' : ''; };
        var h = '<div class="areaw m2"><div class="mul2t">' + line(PV.fmt(it.a)) + line(String(it.b), 'mb', '×') +
          line(cell(0), 'mp' + (mi === 0 ? ' cur' : '')) + line(cell(1), 'mp' + (mi === 1 ? ' cur' : ''), '+') + line(mi >= 2 ? cell(2) : '', 'mt' + (mi === 2 ? ' cur' : '')) + '</div>';
        h += '<div class="arun">' + (mi === 0 ? PV.fmt(it.a) + ' × ' + mo + ' = ?' : mi === 1 ? PV.fmt(it.a) + ' × ' + mt + ' = ?' : PV.fmt(mv[0]) + ' + ' + PV.fmt(mv[1]) + ' = ?') + '</div>';
        h += '<div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button data-k="' + n + '">' + n + '</button>'; }).join('') + '<button data-k="del" aria-label="erase">⌫</button><button class="ck" data-k="ck">' + (mi === 2 ? 'Check' : 'Write') + '</button></div></div>';
        $('#w').innerHTML = h; PV.workOn(it, '.mul2t'); if (it.onStep) it.onStep(mi, mv);   /* it.onStep (L68-REST, g5 mul6): the lesson shows each row on its scene */
        $$('[data-k]', $('#w')).forEach(function (bt) { bt.onclick = function () { var kk = bt.dataset.k;
          if (kk === 'del') { mbuf = mbuf.slice(0, -1); drawM(); return; }
          if (kk !== 'ck') { if (mbuf.length < 7) mbuf = (mbuf === '0' ? '' : mbuf) + kk; drawM(); return; }
          if (!mbuf) { PV.info('Type a number first.'); return; }
          var want = it._steps[mi], wh = mi === 0 ? PV.fmt(it.a) + ' × ' + mo + ' = ' + PV.fmt(+want) + '.' : mi === 1 ? PV.fmt(it.a) + ' × ' + mt + ' = ' + PV.fmt(+want) + ': the 0 holds the ones place.' : 'Add the rows: ' + PV.fmt(mv[0]) + ' + ' + PV.fmt(mv[1]) + ' = ' + PV.fmt(+want) + '.';
          if (mbuf !== want && !quiet) { finish(false, +mbuf, bt, wh); return; }
          if (mbuf !== want) mbad = true;
          if (mi < 2) { mv[mi] = +want; mbuf = ''; mi++; STAGE.tone([[560 + 60 * mi, .05, .08, 'sine']]); drawM(); return; }
          finish(!mbad && +mbuf === it.n, +mbuf, bt, it.why || wh); }; });
      };
      drawM(); return;
    }
    if (it.kind === 'area2') {   /* THE AREA MODEL, 2 digits × 2 digits (Grade 4): it.a and it.b split into tens and ones; a 2 × 2 grid of four parts. He writes each part's
         product (tens × tens first), then adds the four. it._steps = the four products and the total. */
      var ga = [Math.floor(it.a / 10) * 10, it.a % 10].filter(function (x) { return x; }), gb = [Math.floor(it.b / 10) * 10, it.b % 10].filter(function (x) { return x; }), gp = [], gv = [], gi = 0, gbuf = '', gbad = false;
      gb.forEach(function (y) { ga.forEach(function (x) { gp.push([x, y]); }); });
      it._steps = gp.map(function (p) { return String(p[0] * p[1]); }).concat([String(it.a * it.b)]);
      PV.show(sc, head + STAGE.say(it.say || ('Multiply ' + it.a + ' × ' + it.b + ' in four parts.')) + (it.show || '') + '<div id="w"></div>');
      var drawG = function () {
        var h = '<div class="areaw a2">';
        gb.forEach(function (y, r) { h += '<div class="arow"><span class="aside">' + y + '</span>' + ga.map(function (x, c) { var k = r * ga.length + c;
          return '<div class="abox' + (k === gi ? ' cur' : '') + '" style="flex:' + (x >= 10 ? 3 : 1) + ';min-height:' + (y >= 10 ? 70 : 44) + 'px"><small>' + x + ' × ' + y + '</small><b>' + (gv[k] != null ? PV.fmt(gv[k]) : k === gi ? (gbuf || '?') : '') + '</b></div>'; }).join('') + '</div>'; });
        var last = gi >= gp.length;
        h += '<div class="arun">' + (last ? gv.map(PV.fmt).join(' + ') + ' = <b class="tot">' + (gbuf || '?') + '</b>' : gp[gi][0] + ' × ' + gp[gi][1] + ' = <b class="tot">' + (gbuf || '?') + '</b>') + '</div>';
        h += '<div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button data-k="' + n + '">' + n + '</button>'; }).join('') + '<button data-k="del" aria-label="erase">⌫</button><button class="ck" data-k="ck">' + (last ? 'Check' : 'Write') + '</button></div></div>';
        $('#w').innerHTML = h;
        $$('[data-k]', $('#w')).forEach(function (bt) { bt.onclick = function () { var kk = bt.dataset.k;
          if (kk === 'del') { gbuf = gbuf.slice(0, -1); drawG(); return; }
          if (kk !== 'ck') { if (gbuf.length < 5) gbuf = (gbuf === '0' ? '' : gbuf) + kk; drawG(); return; }
          if (!gbuf) { PV.info('Type a number first.'); return; }
          var want = it._steps[gi], wh = gi < gp.length ? gp[gi][0] + ' × ' + gp[gi][1] + ' = ' + PV.fmt(+want) + '.' : 'Add the four parts: ' + gv.map(PV.fmt).join(' + ') + ' = ' + PV.fmt(+want) + '.';
          if (gbuf !== want && !quiet) { finish(false, +gbuf, bt, wh); return; }
          if (gbuf !== want) gbad = true;
          if (gi < gp.length) { gv[gi] = +want; gbuf = ''; gi++; STAGE.tone([[560 + 50 * gi, .05, .08, 'sine']]); drawG(); return; }
          finish(!gbad && +gbuf === it.n, +gbuf, bt, it.why || wh); }; });
      };
      drawG(); return;
    }
    if (it.kind === 'qr') {   /* DIVIDE WITH A REMAINDER (Grade 4): it.a ÷ it.b = it.q R it.r. He writes the answer, then what is left over. it.n = 'q R r' (for the slip). */
      var qst = 0, qv = [], qbuf = '', qbad = false;
      it._steps = [String(it.q), String(it.r)];
      PV.show(sc, head + STAGE.say(it.say || ('Divide ' + PV.fmt(it.a) + ' ÷ ' + it.b + '.')) + (it.show || '') + '<div id="w"></div>');
      var drawQ = function () {
        var box = function (k) { return '<b class="qrb' + (k === qst ? ' cur' : '') + '">' + (qv[k] != null ? PV.fmt(qv[k]) : k === qst ? (qbuf || '?') : '&nbsp;') + '</b>'; };
        $('#w').innerHTML = '<div class="qrline">' + PV.fmt(it.a) + ' ÷ ' + it.b + ' = ' + box(0) + ' R ' + box(1) + '</div>' +
          (qst > 1 ? '' : '<div class="arun">' + (qst ? 'How many are left over?' : 'How many in each group?') + '</div><div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button data-k="' + n + '">' + n + '</button>'; }).join('') +
          '<button data-k="del" aria-label="erase">⌫</button><button class="ck" data-k="ck">' + (qst ? 'Check' : 'Write') + '</button></div>'); PV.workOn(it, '.qrline');
        $$('#w [data-k]').forEach(function (bt) { bt.onclick = function () { var kk = bt.dataset.k;
          if (kk === 'del') { qbuf = qbuf.slice(0, -1); drawQ(); return; }
          if (kk !== 'ck') { if (qbuf.length < 5) qbuf = (qbuf === '0' ? '' : qbuf) + kk; drawQ(); return; }
          if (!qbuf) { PV.info('Type a number first.'); return; }
          var want = it._steps[qst];
          if (qbuf !== want && !quiet) { finish(false, qst ? 'R ' + qbuf : qbuf, bt, it.why); return; }
          if (qbuf !== want) qbad = true;
          qv[qst] = +want; qbuf = ''; qst++;
          if (qst > 1) { drawQ(); finish(!qbad, qbad ? '' : it.n, $('.qrline'), it.why); return; }
          STAGE.tone([[640, .05, .08, 'sine']]); drawQ(); }; });
      };
      drawQ(); return;
    }
    if (it.kind === 'ldiv') {   /* LONG DIVISION BY 1 DIGIT (Grade 4): it.a (2-4 digits) ÷ it.b. For each place, from the left: he writes the answer digit (how many b's fit),
         the product shows, then he writes what is left after taking it away; the next digit comes down. A place where b does not fit gets a 0 in the answer.
         it._steps = [digit, left, digit, left, ...]; it.n = the answer, it.r = the remainder. */
      var lD = String(it.a).split('').map(Number), lL = lD.length, lsteps = [], li = 0, lcur = lD[0];
      while (lcur < it.b && li < lL - 1) { li++; lcur = lcur * 10 + lD[li]; }
      for (;;) { var qd = Math.floor(lcur / it.b), pr = qd * it.b, rm = lcur - pr; lsteps.push({ col: li, cur: lcur, qd: qd, pr: pr, rm: rm }); if (li >= lL - 1) break; li++; lcur = rm * 10 + lD[li]; }
      it._steps = []; lsteps.forEach(function (x) { it._steps.push(String(x.qd), String(x.rm)); });
      var lk = 0, lph = 0, lbuf = '', lbad = false;   /* lk = step, lph 0 = the answer digit, 1 = what is left */
      PV.show(sc, head + STAGE.say(it.say || ('Divide ' + PV.fmt(it.a) + ' ÷ ' + it.b + '.')) + (it.show || '') + '<div id="w"></div>');
      var drawL = function () {
        var cols = lL, row = function (cells, cls) { return '<div class="lrow ' + (cls || '') + '"><span class="ll">' + (cls === 'lm' ? '−' : '') + '</span>' + cells.map(function (c) { return '<span class="' + (c && c.on ? 'on' : '') + '">' + (c == null ? '' : c.t != null ? c.t : c) + '</span>'; }).join('') + '</div>'; };
        var at = function (num, end, on) { var s = String(num), a = []; for (var c = 0; c < cols; c++) a.push(null); for (var j = 0; j < s.length; j++) { var c2 = end - s.length + 1 + j; if (c2 >= 0) a[c2] = { t: s[j], on: on }; } return a; };
        var q = []; for (var c = 0; c < cols; c++) q.push(null);
        lsteps.forEach(function (x, k) { if (k < lk || (k === lk && lph > 0)) q[x.col] = { t: x.qd }; else if (k === lk) q[x.col] = { t: lbuf || '?', on: true }; });
        var h = '<div class="ldiv">' + row(q, 'lq') + '<div class="lrow ldd"><span class="ll">' + it.b + '</span>' + lD.map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</div>';
        lsteps.forEach(function (x, k) { if (k > lk) return;
          if (k < lk || lph > 0) { h += row(at(x.pr, x.col), 'lm'); h += row(k < lk || lph > 1 ? at(k < lsteps.length - 1 ? x.rm * 10 + lD[x.col + 1] : x.rm, k < lsteps.length - 1 ? x.col + 1 : x.col) : at(lbuf || '?', x.col, true), 'lr'); } });
        h += '</div>';
        var x = lsteps[lk], done = lk >= lsteps.length;
        var line = done ? '' : lph === 0 ? 'How many ' + it.b + 's fit in ' + x.cur + '?' : x.cur + ' − ' + x.pr + ' = ?';
        $('#w').innerHTML = h + (done ? '' : '<div class="arun">' + line + '</div><div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button data-k="' + n + '">' + n + '</button>'; }).join('') +
          '<button data-k="del" aria-label="erase">⌫</button><button class="ck" data-k="ck">' + (lk === lsteps.length - 1 && lph === 1 ? 'Check' : 'Write') + '</button></div>'); PV.workOn(it, '.ldiv');
        $$('#w [data-k]').forEach(function (bt) { bt.onclick = function () { var kk = bt.dataset.k;
          if (kk === 'del') { lbuf = lbuf.slice(0, -1); drawL(); return; }
          if (kk !== 'ck') { if (lbuf.length < 2) lbuf = (lbuf === '0' ? '' : lbuf) + kk; drawL(); return; }
          if (!lbuf) { PV.info('Type a number first.'); return; }
          var st = lsteps[lk], want = lph === 0 ? st.qd : st.rm, wh = lph === 0 ? it.b + ' × ' + st.qd + ' = ' + st.pr + (st.qd ? '' : '') + '. ' + (st.qd + 1) + ' × ' + it.b + ' = ' + (st.qd + 1) * it.b + ' is more than ' + st.cur + '. So ' + st.qd + '.' : st.cur + ' − ' + st.pr + ' = ' + st.rm + '.';
          if (+lbuf !== want && !quiet) { finish(false, +lbuf, bt, wh); return; }
          if (+lbuf !== want) lbad = true;
          lbuf = '';
          if (lph === 0) { lph = 1; STAGE.tone([[620, .05, .08, 'sine']]); drawL(); return; }
          lk++; lph = 0;
          if (lk >= lsteps.length) { drawL(); finish(!lbad, lbad ? -1 : it.n, $('.ldiv'), it.why || wh); return; }
          STAGE.tone([[700, .05, .08, 'sine']]); drawL(); }; });
      };
      drawL(); return;
    }
    if (it.kind === 'area') {   /* the area model (multiply by 1 digit, Grades 3-4): the number splits into its places; he writes each part's product, then adds the parts. it.a, it.b (1 digit) */
      var ap = String(it.a).split('').map(function (d, i2, arr) { return +d * Math.pow(10, arr.length - 1 - i2); }).filter(function (x) { return x; }), av = [], ai2 = 0, abuf = '', abad = false;
      it._steps = ap.map(function (x) { return String(x * it.b); }).concat([String(it.a * it.b)]);
      PV.show(sc, head + STAGE.say(it.say || ('Multiply ' + PV.fmt(it.a) + ' × ' + it.b + ' in parts.')) + (it.show || '') + '<div id="w"></div>');
      var drawA = function () {
        var h = '<div class="areaw"><div class="arow"><span class="aside">' + it.b + '</span>' + ap.map(function (x, k) {
          return '<div class="abox' + (k === ai2 ? ' cur' : '') + '" style="flex:' + (ap.length - k + 1) + '"><small>' + PV.fmt(x) + '</small><b>' + (av[k] != null ? PV.fmt(av[k]) : k === ai2 ? (abuf || '?') : '') + '</b></div>'; }).join('') + '</div>';
        var last = ai2 >= ap.length;
        h += '<div class="arun">' + (last ? av.map(PV.fmt).join(' + ') + ' = <b class="tot">' + (abuf || '?') + '</b>' : PV.fmt(ap[ai2]) + ' × ' + it.b + ' = <b class="tot">' + (abuf || '?') + '</b>') + '</div>';
        h += '<div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button data-k="' + n + '">' + n + '</button>'; }).join('') + '<button data-k="del" aria-label="erase">⌫</button><button class="ck" data-k="ck">Write</button></div></div>';
        $('#w').innerHTML = h;
        $$('[data-k]', $('#w')).forEach(function (bt) { bt.onclick = function () { var kk = bt.dataset.k;
          if (kk === 'del') { abuf = abuf.slice(0, -1); drawA(); return; }
          if (kk !== 'ck') { if (abuf.length < 6) abuf = (abuf === '0' ? '' : abuf) + kk; drawA(); return; }
          if (!abuf) { PV.info('Type a number first.'); return; }
          var want = it._steps[ai2], ok2 = abuf === want, wh = ai2 < ap.length ? it.b + ' × ' + PV.fmt(ap[ai2]) + ' = ' + PV.fmt(+want) + '.' : 'Add the parts: ' + av.map(PV.fmt).join(' + ') + ' = ' + PV.fmt(+want) + '.';
          if (!ok2 && !quiet) { finish(false, +abuf, bt, wh); return; }
          if (!ok2) abad = true;
          if (ai2 < ap.length) { av[ai2] = +abuf; abuf = ''; ai2++; STAGE.tone([[560 + 50 * ai2, .05, .08, 'sine']]); drawA(); return; }
          var got = +abuf; finish(!abad && got === it.n, got, bt, it.why || wh); }; });
      };
      drawA(); return;
    }
    if (it.kind === 'col') {   /* the column way: add or subtract big numbers place by place, from the ones. + : type the column's total (13 writes 3 and carries 1). − : when the top digit is smaller, tap Trade first (across zeros: each 0 becomes 9). it.a, it.b, it.op '+' or '-' */
      /* it.dp (G4-FIX 2026-12-22, decimals): it.a and it.b are whole numbers of tenths (dp 1) or hundredths (dp 2), written with their zeros
         (2.5 + 1.25 is 250 + 125, dp 2); the point stands in one line down every row; it.n is the decimal answer. */
      var dp = it.dp || 0, add = it.op !== '-' && it.op !== '−', As = String(it.a).padStart(dp + 1, '0'), Bs = String(it.b).padStart(dp + 1, '0'), L = Math.max(As.length, Bs.length);
      var A = As.padStart(L, ' ').split('').map(function (x) { return x === ' ' ? null : +x; }), B = Bs.padStart(L, ' ').split('').map(function (x) { return x === ' ' ? null : +x; });
      var T = A.map(function (x) { return x || 0; }), was = A.map(function () { return null; }), carry = A.map(function () { return 0; }), ans = [], c = L - 1, buf = '', bad = false;
      var cname = function (k) { var pos = L - 1 - k; return pos < dp ? (dp - pos === 1 ? 'tenths' : 'hundredths') : PV.PLACES7[6 - (pos - dp)]; },
        pt = function (k) { return dp && k === L - 1 - dp ? ' pt' : ''; };
      /* the steps (for the test and for the why): computed the same way he works */
      var steps = [], T0 = T.slice(), cr = 0;
      for (var k0 = L - 1; k0 >= 0; k0--) { var bt = B[k0] || 0;
        if (add) { var sm = T0[k0] + bt + cr; steps[k0] = { v: String(sm) }; cr = sm >= 10 && k0 ? 1 : 0; }
        else { var tr = T0[k0] < bt; if (tr) { var j0 = k0 - 1; while (j0 >= 0 && !T0[j0]) j0--; T0[j0]--; for (var z = j0 + 1; z < k0; z++) T0[z] = 9; T0[k0] += 10; } steps[k0] = { tr: tr, v: String(T0[k0] - bt) }; } }
      it._steps = steps.slice().reverse();
      PV.show(sc, head + STAGE.say(it.say || (add ? 'Add in columns.' : 'Subtract in columns.')) + (it.show || '') + '<div id="w"></div>');
      var drawC = function () {
        var cell = function (x, cls) { return '<span class="cc ' + (cls || '') + '">' + (/ pt$/.test(cls || '') ? '<span class="pd">' + (x == null || x === '' ? '&nbsp;' : x) + '<i class="dpt">.</i></span>' : x == null ? '' : x) + '</span>'; }, h = '<div class="colwrap"><div class="colgrid" style="--L:' + (L + 1) + '">';
        h += cell(''); for (var k = 0; k < L; k++) h += cell(add ? (carry[k] ? carry[k] : '') : (was[k] != null ? T[k] : ''), 'mk' + (k === c ? ' cur' : ''));
        h += cell(''); for (k = 0; k < L; k++) h += cell(A[k] == null ? '' : (!add && was[k] != null ? '<s>' + was[k] + '</s>' : A[k]), 'tp' + (k === c ? ' cur' : '') + pt(k));
        h += cell(add ? '+' : '−', 'op'); for (k = 0; k < L; k++) h += cell(B[k], 'bt' + (k === c ? ' cur' : '') + pt(k));
        h += cell(ans.extra != null ? ans.extra : '', 'an ln'); for (k = 0; k < L; k++) h += cell(k === c ? (buf || '?') : ans[k], 'an ln' + (k === c ? ' cur' : '') + (k > c && ans.lead > k ? ' lead' : '') + pt(k));
        /* ON THE SCENE (G4-FIX 2026-12-22, check S1): it.on = [x0, y0, x1, y1] in % of the scene picture (the account sheet, the fund board):
           the columns are written there, in the story's own book; the keypad stays beside it. Same steps, same checks. On a phone (under 700 px)
           the sheet in the picture is too small to read, so the columns stay in the task card. */
        if (it.on && !it._offScene && $('#pvspots') && window.innerWidth >= 700) { var bx = it._onBox || it.on;   /* a phone keeps the columns in the task card, big enough to read */ $('#pvspots').innerHTML = '<div class="pv-oncol" style="left:' + bx[0] + '%;top:' + bx[1] + '%;width:' + (bx[2] - bx[0]) + '%;height:' + (bx[3] - bx[1]) + '%">' + h + '</div></div>';
          if ($('#pvsc')) $('#pvsc').classList.add('asking'); h = '<div class="colwrap"><div class="colgrid" style="display:none">';
          /* never too small to read (fresh review 2026-12-22): under PV.ON_MIN px the place grows around its middle; past the whole picture, the columns stay in the card */
          var cg = $('#pvspots .pv-oncol .colgrid'), cfs = cg ? parseFloat(getComputedStyle(cg).fontSize) : 99;
          if (!it._onBox && cfs < (PV.ON_MIN || 16)) { var f = (PV.ON_MIN || 16) / cfs, ww = (bx[2] - bx[0]) * f, hh = (bx[3] - bx[1]) * f;
            if (ww > 100 || hh > 100) { it._offScene = true; $('#pvspots').innerHTML = ''; if ($('#pvsc')) $('#pvsc').classList.remove('asking'); }
            else { var cx = (bx[0] + bx[2]) / 2, cy = (bx[1] + bx[3]) / 2, x0 = Math.min(Math.max(0, cx - ww / 2), 100 - ww), y0 = Math.min(Math.max(0, cy - hh / 2), 100 - hh); it._onBox = [x0, y0, x0 + ww, y0 + hh]; }
            drawC(); return; } }
        h += '</div><div class="colside">' + (c >= 0 ? '<div class="colnow">' + cname(c) + '</div>' + (add ? '' : '<button class="trade" data-ctr="1">Trade 1 from the left</button>') : '') +
          '<div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button data-k="' + n + '">' + n + '</button>'; }).join('') + '<button data-k="del" aria-label="erase">⌫</button><button class="ck" data-k="ck">Write</button></div></div></div>';
        $('#w').innerHTML = h;
        var tb = $('[data-ctr]'); if (tb) tb.onclick = function () {
          var bt = B[c] || 0;
          if (T[c] >= bt) { PV.info(T[c] + ' is not less than ' + bt + '. No trade needed.'); return; }
          var j = c - 1; while (j >= 0 && !T[j]) j--; if (j < 0) return;
          for (var z = j; z < c; z++) if (was[z] == null) was[z] = T[z];
          T[j]--; for (z = j + 1; z < c; z++) T[z] = 9; if (was[c] == null) was[c] = T[c]; T[c] += 10;
          STAGE.tone([[940, .08], [700, .12]]); if (!quiet) PV.info(c - j > 1 ? 'No ' + cname(c - 1) + ' to trade. Go left: each 0 becomes 9.' : '1 ' + cname(c - 1).replace(/s$/, '') + ' = 10 ' + cname(c) + '.'); drawC(); };
        $$('[data-k]', $('#w')).forEach(function (b) { b.onclick = function () { var kk = b.dataset.k;
          if (kk === 'del') { buf = buf.slice(0, -1); drawC(); return; }
          if (kk !== 'ck') { if (buf.length < (add ? 2 : 1)) buf += kk; drawC(); return; }
          if (!buf) { PV.info('Type the ' + cname(c) + ' first.'); return; }
          var bt = B[c] || 0, cin = add && c < L - 1 ? carry[c] : 0, want, why2;
          if (add) { var sum = T[c] + bt + cin; want = String(sum); why2 = cname(c) + ': ' + T[c] + ' + ' + bt + (cin ? ' + 1 carried' : '') + ' = ' + sum + '.' + (sum >= 10 && c ? ' Write ' + sum % 10 + ', carry 1.' : ''); }
          else { var need = T[c] < bt; want = need ? null : String(T[c] - bt); why2 = need ? T[c] + ' is less than ' + bt + '. Trade 1 from the left first.' : cname(c) + ': ' + T[c] + ' − ' + bt + ' = ' + (T[c] - bt) + '.'; }
          var okc = buf === want;
          if (!okc && !quiet) { finish(false, buf, b, it.why ? why2 + ' ' + it.why : why2); return; }
          if (!okc) bad = true;
          var v = +buf; buf = '';
          if (add) { if (c > 0) { ans[c] = v % 10; if (v >= 10) carry[c - 1] = 1; } else { ans[c] = v % 10; if (v >= 10) ans.extra = Math.floor(v / 10); } }
          else ans[c] = v;
          STAGE.tone([[560 + 40 * (L - c), .05, .08, 'sine']]);
          c--;
          if (c < 0) { var got = +(String(ans.extra || '') + ans.join('')); if (dp) got = got / Math.pow(10, dp); if (!add) for (var lz = 0; lz < L - 1 - dp && ans[lz] === 0; lz++) ans[lz] = '';   /* no leading 0 in the answer (05,493 is 5,493) */ drawC(); finish(!bad && Math.abs(got - it.n) < 1e-9, got, b, it.why || ('The answer is <b>' + PV.fmt(it.n) + '</b>.')); return; }
          drawC(); }; });
      };
      drawC();
      /* FIX-SUB5-PHONE 2026-12-25: on a phone (390x844) the column tool's Write key started at y 841, under the bottom edge: he saw the keys
         but not the one that sends his answer. Once, when the tool first shows: scroll just enough to bring that key up, never past the
         top of the numbers (they stay in view). */
      setTimeout(function () { var ck = $('#w .colwrap [data-k="ck"]'), top = $('#w .colwrap'); if (!ck || !top) return;
        var over = ck.getBoundingClientRect().bottom + 12 - window.innerHeight, room = top.getBoundingClientRect().top - 8;
        if (over > 0 && room > 0) window.scrollBy({ top: Math.min(over, room), behavior: 'smooth' }); }, 60);
      return;
    }
    if (it.kind === 'pad') {
      PV.show(sc, head + STAGE.say(it.say) + '<div class="ask2"><div>' + (it.show || '') + '</div><div id="w"></div></div>');
      /* outside the check, answer by acting on the picture (tap the rows, the clock, the graph) instead of the keypad */
      if (it.act && !quiet && PV.act[it.act]) { PV.act[it.act](it, $('#w'), function (val, el) { finish(val === it.n, val, el, it.why || ('It is <b>' + it.n + '</b>.')); }); return; }
      PV.pad($('#w'), function (val, el) { finish(Math.abs(val - it.n) < 1e-9, val, el, it.why || ('It is <b>' + PV.signed(it.n) + '</b>.')); }, it.max, { neg: it.neg, dec: it.dec });
      return;
    }
    if (it.kind === 'digits') {   /* tap the digit that is worth it.worth */
      var ds = String(it.num).split('');
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="digits' + (ds.length > 3 ? ' bigd' : '') + '">' + ds.map(function (c, i) { return '<button class="dg" data-d="' + i + '">' + c + '</button>'; }).join('') + '</div>' +
        '<div class="digits lab">' + (ds.length > 3 ? PV.PLACES10.slice(10 - ds.length) : PV.PLACE.slice(3 - ds.length)).map(function (p) { return '<span>' + p + '</span>'; }).join('') + '</div>');
      $$('[data-d]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.d, ok = i === it.right; b.classList.add(ok ? 'pick' : 'nope'); finish(ok, i, b, it.why); }; });
      return;
    }
    if (it.kind === 'stretch') {   /* fill the slip ___ + ___ + ___ from worth tiles */
      var a3 = PV.hto(it.n), want = a3.map(function (d, i) { return d * [100, 10, 1][i]; }).filter(function (x) { return x; }), tiles = [];
      a3.forEach(function (d) { if (!d) return; [d, d * 10, d * 100].forEach(function (x) { if (tiles.indexOf(x) < 0) tiles.push(x); }); });
      if (it.under) tiles = tiles.filter(function (x) { return x < it.under; });   /* Level 1: no hundreds tiles (it.under 100) */
      tiles.sort(function () { return Math.random() - .5; });
      var slot = want.map(function () { return null; });
      PV.show(sc, head + STAGE.say(it.say || ('Stretch <em>' + it.n + '</em>.')) + (it.show || '<div class="num" style="text-align:center">' + it.n + '</div>') + '<div id="w"></div>');
      var drawS = function () {
        $('#w').innerHTML = '<div class="slipline">' + slot.map(function (x, i) { return '<button class="sl' + (x == null ? '' : ' full') + '" data-s="' + i + '">' + (x == null ? '?' : x) + '</button>'; }).join('<b>+</b>') + '</div>' +
          '<div class="tiles">' + tiles.map(function (x) { return '<button class="tile" data-v="' + x + '"' + (slot.indexOf(x) >= 0 ? ' disabled' : '') + '>' + x + '</button>'; }).join('') + '</div>' +
          '<div class="st-nav" style="justify-content:center"><button class="st-go" id="slck">Check</button></div>';
        $$('[data-s]', $('#w')).forEach(function (b) { b.onclick = function () { slot[+b.dataset.s] = null; drawS(); }; });
        $$('[data-v]', $('#w')).forEach(function (b) { b.onclick = function () { var k = slot.indexOf(null); if (k < 0) return; slot[k] = +b.dataset.v; STAGE.tone([[600, .05, .08, 'sine']]); drawS(); }; });
        $('#slck').onclick = function (e) {
          if (slot.indexOf(null) >= 0) { PV.info('Fill every part.'); return; }
          var ok = slot.slice().sort(function (x, y) { return x - y; }).join() === want.slice().sort(function (x, y) { return x - y; }).join(), why = '';
          if (!ok) { for (var i = 0; i < 3; i++) { var wi = a3[i] * [100, 10, 1][i]; if (wi && slot.indexOf(wi) < 0) { why = 'The ' + a3[i] + ' is in the ' + PV.PLACE[i] + '. It is worth <b>' + wi + '</b>.'; break; } }
            why += ' ' + it.n + ' = ' + want.join(' + ') + '.'; }
          finish(ok, slot.slice(), e.currentTarget, why);
        };
      };
      drawS(); return;
    }
    /* chart answers: read, words, order, trade, more10, count10 */
    var places = it.places || 3, show = it.show || '';
    if (it.kind === 'read') show = '<div class="picbox">' + PV.pieces(it.v[0], it.v[1], it.v[2], it.u || 9) + '</div>';
    PV.show(sc, head + STAGE.say(it.say) + '<div class="ask2' + (places > 7 ? ' stack' : '') + '"><div>' + show + '</div><div id="w"></div></div>');   /* 8-10 places: the words right above the chart, the chart on one line (MATH-G6) */
    var ch = PV.chart($('#w'), places, function (val, d, el) {
      var ok = val === it.n; if (!ok && !quiet) { var a = String(it.n).padStart(places, '0'); d.forEach(function (x, i) { if (x !== a[i]) ch.mark(i); }); }
      finish(ok, val, el, it.why || PV.whyNum(it.n, val));
    });
  };
  PV.lock = function () { $$('.pv-spot, #w .dmat button, #w .colwrap button, #spw button, .sortw button, .fainl button, #w button, .cards button, .chart .pl, .digits button, .signs button, .picks button, .hopbtns button').forEach(function (b) { if (b.id !== 'next') { b.disabled = true; b.style.pointerEvents = 'none'; } });
    [].forEach.call(document.querySelectorAll('.pv-task .keys'), function (kp) { kp.style.display = 'none'; }); };   /* L23-G3 review 8: the item is over, its number pad is shut; it goes so Next and the why stay in view at 768 */

  /* PRACTICE LADDER: levels [{name, n, gen()}]; a miss explains, then a fresh item at the same level (at most 2 fresh items a slot) */
  PV.ladder = function (sc, levels, done) {
    var li = 0, k = 0, fresh = 0, total = levels.reduce(function (s, l) { return s + l.n; }, 0), count = 0;
    var one = function () {
      if (li >= levels.length) { done(); return; }
      var L = levels[li], it = L.gen(k), tries = 0;
      var sig = function (o) { return JSON.stringify(o, function (key, v) { return key.charAt(0) === '_' || key === 'res' || key === 'right' ? undefined : key === 'opts' && Array.isArray(v) ? v.map(function (x) { return JSON.stringify(x); }).sort() : v; }); };   /* _steps etc. are added by the tool */
      /* FIX-SUB5-PHONE 2026-12-25: the choices' order is not part of the question. The page shuffles them when it shows them (L.shufPicks), so after a
         miss the same question (g4-math/sub5: trade across zeros in 50,000) came straight back, often in the same order: he could tap where the answer was. */
      while (tries++ < 8 && sig(it) === sig(window.__ai)) it = L.gen(k);   /* never the same item twice in a row */
      var head = '<p style="margin:0 0 4px;font-weight:800;color:#2e7a3c">' + L.name + '<span class="lvl">' + (count + 1) + ' of ' + total + '</span></p>';
      PV.ask(sc, it, 'learn', function (ok) {
        if (!ok) PV.log.practiceMiss++;
        if (ok || fresh >= 2) { fresh = 0; k++; count++; if (k >= L.n) { li++; k = 0; } }
        else fresh++;
        one();
      }, { head: head });
    };
    one();
  };

  /* THE GAME HALF (seat BLEND, PROMPT-V4 section 4): the lesson's game for today's skill, after a passed check.
     PV.half() is null when the lesson is the whole job; ready is true only when the game has the level (games/half.js). */
  PV.half = function () { return window.HALF && window.HALF.pick ? window.HALF.pick(null, (PV.L || {}).game) : null; };
  /* not ready yet: the game's name and picture, "Coming soon", and the lesson still ends with its stars */
  PV.soon = function (sc, h, fin) {
    PV.show(sc, STAGE.say('Next: <em>' + h.name + '</em>') +
      '<figure class="soon"><img src="' + h.pic + '" alt="' + h.alt + '"><figcaption>Coming soon</figcaption></figure>' +
      '<p class="soonline">Soon you will play it right here.</p>');
    PV.next('Finish', fin);
  };

  /* TEACH IT AGAIN (HoS 2026-12-20, docs/TEACH-PRACTICE-DEEPEN.md F3): he did not pass set A or B, so the game stays closed and the
     guide teaches it again before set C. A lesson's own L.reteach(sc, back) teaches it another way; without one, the lesson's
     learn and together screens play again. */
  PV.reteach = function (sc, back, m) { PV.inCheck = false;   /* m: the game's mistake when the send-back (PV.reteachFor) calls it */
    var L = PV.L || {};
    if (typeof L.reteach === 'function') { L.reteach(sc, back, m); return; }
    var ls = (L.screens || []).filter(function (x) { return x.sec === 'learn' || x.sec === 'together'; }), k = 0, realGo = PV.go, keep = window.__pv;
    if (!ls.length) { back(); return; }
    PV.go = function () { k++; if (k < ls.length) { window.__pv = { idx: -1, id: ls[k].id }; ls[k].run(ls[k]); } else { PV.go = realGo; window.__pv = keep; back(); } };
    var ph = (L.photos || [])[0];
    if (m) { window.__pv = { idx: -1, id: ls[0].id }; ls[0].run(ls[0]); return; }   /* from the send-back: its own first line already said "learn it again" */
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>. You can do it!') + (ph ? '<div class="scene"><img src="' + ph[0] + '" alt="' + ph[1] + '"></div>' : ''));
    PV.next('Show me', function () { window.__pv = { idx: -1, id: ls[0].id }; ls[0].run(ls[0]); });
  };

  /* THE SEND-BACK (F4, seat F-LOOP 2026-12-20): in his game he made the same mistake twice, so the game steps aside (games/half.js) and
     the lesson teaches that mistake: m = { mistake, skill, line }. The lesson's own teaching for that mistake, L.reteachFor[mistake](sc, back, m),
     if it has one; else its L.reteach(sc, back, m) ("another way"); else its learn and together screens again. Then one gold button back to
     the game. A lesson that knows its game's mistake keys writes them in reteachFor (the keys are the game's, named in its bank). */
  PV.reteachFor = function (m, back) {
    m = m || {}; var L = PV.L || {}, sc = { id: 'sendback', sec: 'learn', label: 'Learn it again' }, own = L.reteachFor && L.reteachFor[m.mistake];
    (PV.log.sendBack = PV.log.sendBack || []).push({ mistake: m.mistake || '', skill: m.skill || '' });
    var home = function () {
      PV.show(sc, STAGE.say('Now you have it. <em>Back to the game!</em>'));
      PV.next('Back to the game', back);
    };
    var teach = function () { if (typeof own === 'function') own(sc, home, m); else PV.reteach(sc, home, m); };
    PV.show(sc, STAGE.say((m.line ? m.line.replace(/[<>]/g, '') + ' ' : '') + 'Let\'s <em>learn it again</em>.'));
    PV.next('Show me', teach);
  };

  /* CHECK: 6 items, no hints, no live feedback; pass at 5 of 6; a fail shows what slipped and gives set B; a second fail teaches
     it again (PV.reteach) and gives set C. The game opens only after a pass. */
  /* the same question, whatever order its choices come in (no hint, pay or head; FRESH CHECK) */
  PV.qkey = function (x) { try { return JSON.stringify(x, function (k, v) { if (typeof v === 'function' || k.charAt(0) === '_' || /^(hint|hintBtn|pay|head|right|res|keepDraw|cheerWhat)$/.test(k)) return undefined; if (k === 'opts' && Array.isArray(v)) return v.map(function (o) { return JSON.stringify(o); }).sort(); return v; }) || ''; } catch (e) { return ''; } };
  PV.check = function (sc, makeSet, done) {
    /* THE LESSON PLAYER (docs/world-home/LESSON-PLAYER.md, HoS 2026-12-23 live test): opened inside the Royal Road (in=2), the lesson tells
       the player how the check went, {tl2:'done', right, of, passed}, so the player records that a signed-in 2.0 boy finished it (v2bFinished)
       and moves him up his ladder. Outside the player nothing is sent. */
    var ckEnd = { right: 0, of: 0, pass: false }, done0 = done;
    done = function () { try { if (window.parent !== window && /[?&]in=2(&|$)/.test(location.search)) window.parent.postMessage({ tl2: 'done', right: ckEnd.right, of: ckEnd.of, passed: ckEnd.pass, game: PV.log.game || 'none', gameAt: (function () { try { var h = PV.half(); return h && h.ready ? { id: h.game, skill: h.skill } : null; } catch (e) { return null; } })() }, location.origin); } catch (e) {} return done0.apply(this, arguments); };
    var mk0 = makeSet; makeSet = function () { var set, t = 0, J = function (x) { return JSON.stringify(x); };   /* never the same question twice in a row */
      /* and a new set never repeats a question of the set he just did (L23-VER 2026-12-22: len1's set B opened with set A's last question) */
      /* FRESH CHECK (Meir 2026-12-22: "a fresh check he does alone on something new"): of the sets drawn, keep the one with the fewest
         questions he was walked through in the warm-up, I do or we do (176 of 772 lessons drew one: g2-math times0 1 in 4, frac3b, fact1, cap1) */
      var best = null, bestN = Infinity, sh = PV._shown || {};
      do { set = mk0(); t++;
        var n = set.some(function (x, i) { return i && J(x) === J(set[i - 1]) || last.indexOf(K(x)) >= 0; }) ? 1e6 : set.filter(function (x) { return sh[PV.qkey(x)]; }).length;
        if (n < bestN) { best = set; bestN = n; } } while (t < 12 && bestN > 0);
      set = best;
      /* FIX-FRAC3B-PHONE 2026-12-25: a lesson whose check set is fixed (frac3b opens with 1/4 in 8) draws the same set every time, so when practice
         ended on that very question, the check opened with it straight back (he had just been shown its answer). Then put another question of
         the set first, one that is not the question just asked and makes no two the same in a row. */
      if (set.length > 1 && last.indexOf(K(set[0])) >= 0) for (var j = 1; j < set.length; j++) {
        if (last.indexOf(K(set[j])) >= 0) continue;
        var sw = set.slice(); sw[0] = set[j]; sw[j] = set[0];
        if (!sw.some(function (x, i) { return i && J(x) === J(sw[i - 1]); })) { set = sw; break; } }
      last = set.map(K); return set; };
    var K = function (x) { return (x && (x.short || '') + '|' + (x.say || x.q || '')) || ''; }, last = []; try { if (window.__ai) last = [K(window.__ai)]; } catch (e) {}   /* nor the question asked just before the check (div3: practice 25 ÷ 5, then check 25 ÷ 5) */
    var run = function (set, which) {
      var i = 0, res = [];
      var one = function () {
        if (i >= set.length) { STAGE.quiet(false); PV.inCheck = false; after(res, which); return; }
        var head = '<p style="margin:0 0 4px;font-weight:800;color:#3550a0">On your own · ' + (i + 1) + ' of ' + set.length + '</p>';
        PV.ask(sc, set[i], 'check', function (ok, it, ans) { res.push({ ok: ok, it: it, ans: ans }); i++; one(); }, { head: head });
      };
      one();
    };
    var after = function (res, which) {
      var right = res.filter(function (r) { return r.ok; }).length, pass = right >= res.length - 1;
      PV.log['check' + which] = right;
      ckEnd = { right: right, of: res.length, pass: !!pass };
      /* POOL-CHK-M58 12-23: a sort's n is a code of pile numbers ('10222' showed in real9's Look again); it shows nothing there, its reason names the piles */
      /* FIX-MISTAKES-KREAD 12-24: a sort now carries its real answer (ansText); when its reason already names the piles, it is not said twice */
      /* REV-M5 12-22: an item with no n (a point he plots, g5 cgrid6) showed 'undefined' here; its reason below names the answer */
      var slips = res.filter(function (r) { return !r.ok; }).map(function (r) { return '<li>' + (r.it.say || r.it.short || '').replace(/<[^>]+>/g, '') + ' <b>' + (r.it.kind === 'sort' && r.it.why ? '' : r.it.ansText != null ? r.it.ansText : r.it.kind === 'sort' ? '' : r.it.opts && typeof r.it.opts[r.it.right] === 'string' ? r.it.opts[r.it.right] : r.it.n != null ? r.it.n : '') + '</b><br><small>' + PV.whyOf(r.it, r.ans) + '</small></li>'; }).join('');
      PV.show(sc, STAGE.say(pass ? 'You got <em>' + right + ' of ' + res.length + '</em>. ' + STAGE.praise(which === 'A' ? 'mastery' : 'effort', { end: true }) : 'You got <em>' + right + ' of ' + res.length + '</em>. ' + PV.pick(['Let\'s look.', 'Let\'s look together.', 'Let\'s see what to fix.'])) +
        (slips ? '<div class="order"><b>Look again:</b><ul class="why">' + slips + '</ul></div>' : (PV.L && PV.L.scene ? '' : '<div class="big3">' + PV.pieces(1, 0, 0, 12) + '</div>')));   /* a scene lesson shows no stray hundred block (HoS 2026-12-20: nothing decorative) */
      if (pass) { STAGE.burst($('.st-cmd'), 30); STAGE.glow(); STAGE.tone([[523, .1], [659, .1], [784, .1], [1047, .34]]);   /* the check passed: the big celebration */ if (STAGE.passed) STAGE.passed(which, right, res.length);   /* the pass pays (src/V2Money.js) */
        var D = window.HALF && window.HALF.day; if (D) D.mark('learn');   /* the day (BLEND, PROMPT-V6 3.4): Learn is done; Play is done when the game (or Coming soon) hands back */
        var half = PV.half(), fin = function (how) {   /* how the game ended (games/half.js): 'done' or 'round' played it, 'exit' left early; no game, or Coming soon: 'none' / 'soon' */
          how = typeof how === 'string' ? how : half ? 'soon' : 'none'; PV.log.game = how === 'done' || how === 'round' ? 'played' : how;
          if (D && how !== 'exit') D.mark('play');   /* leaving the game early never marks Play done; his check is passed either way */
          done(which === 'A' ? 3 : 2); };   /* the handoff: part two is his game (games/half.js) */
        if (half && half.ready) PV.next('On to ' + half.name, function () { PV.log.half = half.game; window.HALF.open(half, fin); });
        else if (half) PV.next('On to ' + half.name, function () { PV.log.half = half.game + ':soon'; PV.soon(sc, half, fin); });
        else PV.next('Finish', fin); }
      else if (which === 'A') PV.next('Try a new set', function () { run(makeSet(), 'B'); });
      else if (which === 'B') PV.next('Learn it again', function () { PV.reteach(sc, function () { run(makeSet(), 'C'); }); });
      else { PV.log.stuck = true; if (window.TLS && TLS.note) TLS.note('stuck', {}); PV.next('Finish', function () { done(1); }); }   /* still not yet: his teacher sees it (TEACH-PRACTICE-DEEPEN F7) */
    };
    run(makeSet(), 'A');
  };
})();
