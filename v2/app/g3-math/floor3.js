/* v2/app/g3-math/floor3.js: the world of the Grade 3 area-and-perimeter unit (meas3a, per3; seat L-23, 2026-12-21).
   The boys get the sukkah ready: they cover the floor with square mats (1 foot on a side) and lay boards along its edge.
   Area is how many mats cover the floor (rows times mats in a row); perimeter is how many feet of boards go all the way around.
   Art: order L23-SUKKAH (docs/art-orders/L23-SUKKAH.md), in the library and placed 2026-12-21: scene g3-sukkah-floor-wide, mat g3-sukkah-mat,
   board g3-sukkah-board.
   F3.show(r, c, o)  draws the floor: o.mats (how many rows are covered; true = all), o.cells (a count laid one by one), o.boards [top, right, bottom, left],
                     o.labels (side lengths), o.q (the side marked ?).
   F3.area(o)        the act: mode 'rows' (tap a row to lay a whole row; then how many mats), mode 'one' (tap each square; then how many),
                     mode 'side' (lay rows of c until o.total, Done, then how many rows).
   F3.per(o)         the act: tap each side to lay its board (the line adds the feet), then how many feet in all.
   F3.demo(sc, title, steps) a Watch me: steps { r, c, mats, cells, boards, labels, line }. */
(function () {
  var $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var MAT = '/pics/g3-sukkah-mat.webp', BOARD = '/pics/g3-sukkah-board.webp';   /* L23-SUKKAH-2 (mat) and L23-SUKKAH-3 (board), placed 2026-12-21 */
  var F3 = window.F3 = {};
  F3.SCENE = { pic: '/pics/g3-sukkah-floor-wide.webp', alt: 'Inside a sukkah with an empty wooden floor: a man carries straw mats, two boys carry a long board, fruit and paper chains hang up', work: true };
  F3.END = { pic: '/pics/g3-sukkah-floor-wide.webp', alt: 'Inside a sukkah with an empty wooden floor: a man carries straw mats, two boys carry a long board, fruit and paper chains hang up' };
  var css = function () { if ($('#f3css')) return; var s = document.createElement('style'); s.id = 'f3css'; s.textContent =
    '.f3-back{position:absolute;left:3%;right:3%;top:24%;bottom:3%;background:rgba(255,248,232,.9);border:3px solid #b98a4e;border-radius:14px;box-shadow:0 4px 10px rgba(0,0,0,.25)}' +
    '.f3-cell{position:absolute;box-sizing:border-box;border:1.5px dashed rgba(122,62,0,.45);background:none;padding:0}' +
    '.f3-cell.on{border:1.5px solid #8a5a1c;background:linear-gradient(135deg,#f3d98d,#dcb35a);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}' +
    '.f3-cell.on img{width:100%;height:100%;display:block}.f3-cell.tap{cursor:pointer}.f3-cell.new{animation:f3in .3s ease-out}' +
    '.f3-row{position:absolute;background:none;border:0;padding:0;cursor:pointer}' +
    '.f3-bd{position:absolute;box-sizing:border-box;border:2px dashed #2e7a3c;border-radius:6px;background:rgba(46,122,60,.08);padding:0;cursor:pointer}' +
    '.f3-bd.on{border:1px solid #7a4a1c;border-radius:3px;background:url(' + BOARD + ') 0 0/100% 100%;cursor:default}' +
    '.f3-bd:not(.on)::before{content:"";position:absolute;inset:-12px}' +
    '.f3-lb{position:absolute;transform:translate(-50%,-50%);font:900 clamp(10px,1.4vw,18px)/1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:8px;padding:2px 6px;white-space:nowrap;pointer-events:none}' +
    '.f3-ft{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:900 clamp(9px,1.1vw,14px)/1 system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000;pointer-events:none}' +
    '.f3-lb.q{background:#e0452b;color:#fff}.f3-tag{position:absolute;transform:translateY(-50%);font:900 clamp(9px,1.2vw,15px)/1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:6px;padding:1px 4px;pointer-events:none}' +
    '@keyframes f3in{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(s); };
  var host = function () { if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: ['/pics/kabc-pic-apple.webp'] }, { n: 0, gone: {}, tap: '' }); css(); if ($('#pvsc')) $('#pvsc').classList.add('asking'); return $('#pvspots'); };
  /* the floor's place in px inside the scene: room for the side labels and the boards */
  var geo = function (r, c) { var h = host(), W = h.clientWidth || 600, H = h.clientHeight || 340, m = Math.max(W * .1, 62), aw = Math.min(W * .7, W - 2 * m), ah = H * .56, s = Math.floor(Math.min(aw / c, ah / r));
    return { s: s, x: Math.round(m + (aw - c * s) / 2), y: Math.round(H * .3 + (ah - r * s) / 2), W: W, H: H }; };
  /* o = { mats: rows covered (true = all), cells: count laid one by one, boards: [t, r, b, l], labels: true, q: 'w' | 'h', tapRows, tapCells, tapSides, tags, fresh } */
  F3.show = function (r, c, o) { o = o || {}; var g = geo(r, c), s = g.s, h = '<div class="f3-back"></div>', full = o.mats === true ? r : (o.mats || 0), bt = Math.max(9, Math.round(s * .28));
    for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) { var k = i * c + j, on = i < full || (o.cells != null && k < o.cells); if (!on && o.grid === false) continue;
      h += '<' + (o.tapCells && !on ? 'button' : 'span') + ' class="f3-cell' + (on ? ' on' : '') + (o.tapCells && !on ? ' tap' : '') + (o.fresh === i || o.freshCell === k ? ' new' : '') + '" data-f3c="' + k + '" style="left:' + (g.x + j * s) + 'px;top:' + (g.y + i * s) + 'px;width:' + s + 'px;height:' + s + 'px"' + (o.tapCells && !on ? ' aria-label="lay a mat"' : '') + '>' + (on && MAT ? '<img src="' + MAT + '" alt="">' : '') + '</' + (o.tapCells && !on ? 'button' : 'span') + '>'; }
    if (o.tapRows) for (var i2 = 0; i2 < r; i2++) if (i2 >= full) h += '<button class="f3-row" data-f3r="' + i2 + '" style="left:' + g.x + 'px;top:' + (g.y + i2 * s) + 'px;width:' + c * s + 'px;height:' + s + 'px" aria-label="lay row ' + (i2 + 1) + '"></button>';
    if (o.tags) for (var i3 = 0; i3 < full; i3++) h += '<span class="f3-tag" style="left:' + (g.x + c * s + 6) + 'px;top:' + (g.y + i3 * s + s / 2) + 'px">' + (i3 + 1) * c + '</span>';
    if (o.boards) { var B = [[g.x, g.y - bt - 2, c * s, bt, 0], [g.x + c * s + 2, g.y, bt, r * s, 1], [g.x, g.y + r * s + 2, c * s, bt, 0], [g.x - bt - 2, g.y, bt, r * s, 1]];
      B.forEach(function (b, n) { var on = o.boards[n], tg = (Array.isArray(o.tapSides) ? o.tapSides[n] : o.tapSides) && !on ? 'button' : 'span';
        h += '<' + tg + ' class="f3-bd' + (on ? ' on' : '') + (b[4] ? ' v' : '') + '" data-f3s="' + n + '" style="left:' + b[0] + 'px;top:' + b[1] + 'px;width:' + b[2] + 'px;height:' + b[3] + 'px' + (b[4] && on ? ';transform:none' : '') + '"' + (tg === 'button' ? ' aria-label="lay a board on this side"' : '') + '></' + tg + '>'; }); }
    if (o.labels) { var off = bt + 16;
      h += '<span class="f3-lb' + (o.q === 'w' ? ' q' : '') + '" style="left:' + (g.x + c * s / 2) + 'px;top:' + (g.y - off) + 'px">' + (o.q === 'w' ? '?' : c) + ' ft</span>';
      h += '<span class="f3-lb' + (o.q === 'h' ? ' q' : '') + '" style="left:' + Math.max(24, g.x - off - 8) + 'px;top:' + (g.y + r * s / 2) + 'px">' + (o.q === 'h' ? '?' : r) + ' ft</span>';
      if (o.labels === 'all') { h += '<span class="f3-lb' + (o.q === 'w' ? ' q' : '') + '" style="left:' + (g.x + c * s / 2) + 'px;top:' + (g.y + r * s + off) + 'px">' + (o.q === 'w' ? '?' : c) + ' ft</span>';
        h += '<span class="f3-lb' + (o.q === 'h' ? ' q' : '') + '" style="left:' + Math.min(g.W - 24, g.x + c * s + off + 8) + 'px;top:' + (g.y + r * s / 2) + 'px">' + (o.q === 'h' ? '?' : r) + ' ft</span>'; } }
    host().innerHTML = h; };
  var padHtml = function (q) { return '<div class="runline" id="rl"></div><p class="hline" id="f3q" style="font-size:24px;font-weight:800" hidden>' + q + '</p><div id="f3p" hidden></div>'; };
  var type = function (v) { String(v).split('').forEach(function (d) { $('#f3p [data-k="' + d + '"]').click(); }); $('#f3p [data-k="ck"]').click(); };
  /* AREA. o = { r, c, mode 'rows' | 'one' | 'side', total (side), tags, say, short, why } */
  F3.area = function (o) { var r = o.r, c = o.c, side = o.mode === 'side', n = side ? r : r * c;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'area', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var rows = 0, cells = 0, padOn = false, stop = false, R0 = side ? 9 : r;
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + (side ? '<div style="text-align:right"><button class="trade" id="f3dn" style="font-size:22px;padding:10px 24px">Done</button></div>' : '') +
        padHtml(side ? 'How many feet is the ? side?' : 'How many mats?'));
      var line = function () { if (quiet) return '';
        if (o.mode === 'one') return cells ? cells + (cells === 1 ? ' mat.' : ' mats.') : 'Tap a square to lay a mat.';
        if (side) return rows ? rows + (rows === 1 ? ' row of ' : ' rows of ') + c + (o.tags ? ': ' + rows * c + ' mats.' : '.') : 'Lay rows of ' + c + '. Stop at ' + o.total + '.';
        return rows ? rows + (rows === 1 ? ' row of ' : ' rows of ') + c + (o.tags ? ': ' + rows * c + ' mats.' : '.') : 'Tap a row to lay its mats.'; };
      var draw = function (fresh, freshCell) {
        if (o.mode === 'one') F3.show(r, c, { cells: cells, tapCells: true, freshCell: freshCell });
        else F3.show(side ? Math.max(rows + 1, 2) > 9 ? 9 : Math.max(rows + 1, 2) : r, c, { mats: rows, tapRows: !stop, tags: !quiet && o.tags, fresh: fresh, labels: side, q: side ? 'h' : null });
        $('#rl').innerHTML = line();
        $$('[data-f3r]').forEach(function (b) { b.onclick = function () { if (stop) return; if (!side && rows >= r) return; if (side && rows >= 9) { PV.info('The floor is full.'); return; }
          rows++; STAGE.tone([[480 + rows * 30, .05, .08, 'triangle']]); draw(rows - 1); up(); }; });
        $$('[data-f3c].tap').forEach(function (b) { b.onclick = function () { cells++; STAGE.tone([[420 + cells * 12, .04, .06, 'triangle']]); draw(null, cells - 1); up(); }; });
      };
      var up = function () { if (padOn) return; if (side ? !stop : (o.mode === 'one' ? cells < n : rows < r)) return; padOn = true; $('#f3p').hidden = false; $('#f3q').hidden = false; };
      if (side) $('#f3dn').onclick = function () { if (stop) return; if (!rows) { PV.info('Lay rows first.'); return; } stop = true;
        if (rows * c !== o.total) { it.res = rows + (rows === 1 ? ' row of ' : ' rows of ') + c + ' is ' + rows * c + ' mats, not ' + o.total + '.'; draw(); finish(false, rows * c, $('#f3dn'), it.why); return; }
        $('#f3dn').hidden = true; draw(); up(); };
      PV.pad($('#f3p'), function (val, el) { stop = true; finish(val === n, val, el, it.why); }, 2);
      draw(); };
    it.auto = function (wrong) { var t = 0;
      if (o.mode === 'one') { while ($('[data-f3c].tap') && t++ < 120) $('[data-f3c].tap').click(); }
      else { var want = side ? r : r; while ($$('[data-f3r]').length && t++ < 12) { var cur = $$('.f3-cell.on').length / c; if (cur >= want) break; $('[data-f3r]').click(); } if (side) $('#f3dn').click(); }
      type(wrong ? n + 1 : n); };
    return it; };
  /* PERIMETER. o = { r, c, say, short, why, area (show the mats laid), mode: 'two' (one long and one short board; the other two follow; he adds it 2 times) | 'feet' (tap each foot of board all the way around) } */
  F3.per = function (o) { var r = o.r, c = o.c, n = 2 * (r + c), L = [c, r, c, r];
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'per', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var on = [0, 0, 0, 0], got = [], padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + padHtml('How many feet of boards?'));
      var two = o.mode === 'two', feet = o.mode === 'feet', lit = [], need = feet ? n : two ? 2 : 4;
      var draw = function () {
        if (feet) { F3.show(r, c, { mats: true, labels: 'all' }); var g = geo(r, c), s = g.s, bt = Math.max(9, Math.round(s * .28)), h = '', q = 0;
          [[c, 0], [r, 1], [c, 2], [r, 3]].forEach(function (sd) { for (var j = 0; j < sd[0]; j++) { var x, y, w, hh, v = sd[1] % 2;
            if (sd[1] === 0) { x = g.x + j * s; y = g.y - bt - 2; } else if (sd[1] === 1) { x = g.x + c * s + 2; y = g.y + j * s; } else if (sd[1] === 2) { x = g.x + (c - 1 - j) * s; y = g.y + r * s + 2; } else { x = g.x - bt - 2; y = g.y + (r - 1 - j) * s; }
            w = v ? bt : s; hh = v ? s : bt; var at = lit.indexOf(q), tg = at < 0 ? 'button' : 'span';
            h += '<' + tg + ' class="f3-bd' + (at < 0 ? '' : ' on') + (v ? ' v' : '') + '" data-f3f="' + q + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + hh + 'px"' + (tg === 'button' ? ' aria-label="lay one foot of board"' : '') + '>' + (at < 0 ? '' : '<span class="f3-ft">' + (at + 1) + '</span>') + '</' + tg + '>'; q++; } });
          $('#pvspots').insertAdjacentHTML('beforeend', h);
          if (!quiet) $('#rl').innerHTML = lit.length >= n ? 'Every foot is laid.' : lit.length ? lit.length + (lit.length === 1 ? ' foot.' : ' feet.') : 'Tap each foot of board.';
          $$('button[data-f3f]').forEach(function (b) { b.onclick = function () { lit.push(+b.dataset.f3f); STAGE.tone([[420 + lit.length * 25, .04, .06, 'triangle']]); draw(); up(); }; });
          return; }
        F3.show(r, c, { mats: o.area === false ? 0 : true, boards: on, tapSides: two ? on.map(function (x, k) { return !x && !on[(k + 2) % 4]; }) : true, labels: 'all' });
        if (!quiet) $('#rl').innerHTML = two ? (got.length === 2 ? got.join(' + ') + ' = ' + (got[0] + got[1]) + '. The other 2 sides are the same.' : got.length ? got[0] + ' + ...' : 'Tap one long side. Then one short side.')
          : got.length ? got.join(' + ') + (got.length === 4 ? '' : ' ...') : 'Tap each side to lay a board.';
        $$('[data-f3s]').forEach(function (b) { if (b.tagName !== 'BUTTON') return; b.onclick = function () { var k = +b.dataset.f3s; if (on[k]) return; on[k] = 1; got.push(L[k]);
          if (two && got.length === 2) on = [1, 1, 1, 1]; STAGE.tone([[520 + got.length * 70, .05, .08, 'triangle']]); draw(); up(); }; }); };
      var up = function () { if (padOn || (feet ? lit.length : got.length) < need) return; padOn = true; $('#f3p').hidden = false; $('#f3q').hidden = false; };
      PV.pad($('#f3p'), function (val, el) { finish(val === n, val, el, it.why); }, 2);
      draw(); };
    it.auto = function (wrong) { var t = 0; while ($('button[data-f3f]') && t++ < 60) $('button[data-f3f]').click();
      for (var k = 0; k < 4; k++) { var b = $('button[data-f3s="' + k + '"]'); if (b) b.click(); } type(wrong ? n + 1 : n); };
    return it; };
  /* Watch me on the floor: each step draws a state and says one short line */
  F3.demo = function (sc, title, steps, end) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; F3.show(s.r, s.c, s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1500); };
    setTimeout(step, 400); };
})();
