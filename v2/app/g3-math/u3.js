/* v2/app/g3-math/u3.js: the world of the Grade 3 change-units lesson (unit3; seat L-23, 2026-12-21).
   The students get the shul kitchen ready for the kiddush. Every big unit is a bar; opened, it shows the small units inside it
   (1 gallon opens into 4 quarts, 1 foot into 12 inches). Big to small: open each bar and count on (times). Small to big: lay bars of
   the small units until you reach the amount (divide). The bars are the units table drawn: one bar a column.
   Art: order L23-UNITS (docs/art-orders/L23-UNITS.md), placed 2026-12-21: scene g3-kiddush-kitchen-wide; beside each big bar its own picture
   (g3-unit-gallon, -quart, -pint, -pretzels, -ruler). The bars stay colored strips (water, wood, pretzel tan): they are the units drawn.
   F: [big one, big many, small one, small many, how many small in one big, the most big units asked, look].
   U3.show(f, k, o)  draws k bars of f: o.open (how many are open), o.tags (running totals), o.fresh (the bar just opened).
   U3.down(o)        the act, big to small: tap each bar to open it (the tag counts on), then type how many small units.
   U3.up(o)          the act, small to big: lay bars of the small units until o.n small, Done, then type how many big units.
   U3.demo(sc, title, steps) a Watch me: steps { f, k, open, tags, line }. */
(function () {
  var $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var U3 = window.U3 = {};
  U3.F = [['foot', 'feet', 'inch', 'inches', 12, 5, 'wood'], ['yard', 'yards', 'foot', 'feet', 3, 6, 'wood'], ['gallon', 'gallons', 'quart', 'quarts', 4, 6, 'water'],
    ['quart', 'quarts', 'pint', 'pints', 2, 6, 'water'], ['pound', 'pounds', 'ounce', 'ounces', 16, 4, 'bag']];
  U3.SCENE = { pic: '/pics/g3-kiddush-kitchen-wide.webp', alt: 'A shul kitchen with an empty wooden counter in front: a man fills an urn, two boys bring a water pitcher and a bag of pretzels', work: true };
  /* the unit's own picture beside each big bar (order L23-UNITS, placed 2026-12-21) */
  var ICON = { foot: '/pics/g3-unit-ruler.webp', yard: '/pics/g3-unit-ruler.webp', gallon: '/pics/g3-unit-gallon.webp', quart: '/pics/g3-unit-quart.webp', pint: '/pics/g3-unit-pint.webp', pound: '/pics/g3-unit-pretzels.webp' };   /* full paths: the site build copies only pictures written out in full */
  U3.END = { pic: '/pics/g3-kiddush-kitchen-wide.webp', alt: 'A shul kitchen with an empty wooden counter in front: a man fills an urn, two boys bring a water pitcher and a bag of pretzels' };
  var LOOK = { wood: ['#e2b878', '#b98142', '#7a4a1c'], water: ['#9fd3f2', '#4f9fd6', '#1f5f8f'], bag: ['#f1d29a', '#c99a4f', '#7a5422'], milk: ['#fffdf6', '#f1e7d4', '#a08a66'] };
  /* U3.PIC: a lesson may set pictures for its units ({ quart: '/pics/...', cup: ... }, full paths); a shut bar then shows the big one, an open bar its small ones (g2-math/cap1) */
  U3.PIC = null;
  var css = function () { if ($('#u3css')) return; var s = document.createElement('style'); s.id = 'u3css'; s.textContent =
    '.u3-back{position:absolute;left:3%;right:3%;top:22%;bottom:3%;background:rgba(255,250,238,.93);border:3px solid #b98a4e;border-radius:14px;box-shadow:0 4px 10px rgba(0,0,0,.25)}' +
    '.u3-bar{position:absolute;box-sizing:border-box;border-radius:7px;padding:0;display:flex;overflow:hidden;border:2px solid var(--d)}' +
    '.u3-bar.shut{background:linear-gradient(180deg,var(--a),var(--b));cursor:pointer}.u3-bar.shut:not(:disabled):hover{filter:brightness(1.07)}' +
    '.u3-bar.empty{background:none;border-style:dashed;opacity:.6}' +
    '.u3-bar .u3-c{flex:1 1 0;background:linear-gradient(180deg,var(--a),var(--b));border-right:1.5px solid var(--d)}.u3-bar .u3-c:last-child{border-right:0}' +
    '.u3-bar.new .u3-c{animation:u3in .35s ease-out}.u3-im{display:block;height:92%;max-width:96%;margin:auto;object-fit:contain;pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}' +
    '.u3-big{position:absolute;transform:translateY(-50%);font:900 clamp(10px,1.35vw,17px)/1 system-ui,sans-serif;color:#3a2510;text-align:right;white-space:nowrap}' +
    '.u3-tag{position:absolute;transform:translateY(-50%);font:900 clamp(10px,1.3vw,16px)/1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:6px;padding:2px 5px;white-space:nowrap;pointer-events:none}' +
    '.u3-goal{position:absolute;left:50%;top:26%;transform:translateX(-50%);font:900 clamp(12px,1.6vw,20px)/1 system-ui,sans-serif;color:#fff;background:#2e7a3c;border-radius:9px;padding:4px 10px;white-space:nowrap}' +
    '@keyframes u3in{from{transform:scaleY(.2);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(s); };
  var host = function () { if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: ['/pics/kabc-pic-apple.webp'] }, { n: 0, gone: {}, tap: '' }); css(); if ($('#pvsc')) $('#pvsc').classList.add('asking'); return $('#pvspots'); };
  var pl = U3.pl = function (k, f, big) { return k + ' ' + (big ? (k === 1 ? f[0] : f[1]) : (k === 1 ? f[2] : f[3])); };
  /* k bars of f; o = { open, tags, fresh, rows (rows drawn, the rest empty dashed places), tapShut, goal } */
  U3.show = function (f, k, o) { o = o || {}; var h = host(), W = h.clientWidth || 600, H = h.clientHeight || 340, rows = Math.max(o.rows || k, k, 1), L = LOOK[f[6]];
    var top = H * (o.goal ? .36 : .27), bot = H * .93, gap = 6, rh = Math.min(U3.PIC ? 66 : 44, Math.floor((bot - top - gap * (rows - 1)) / rows)), lx = W * .06, lw = W * .2, bx = lx + lw + 8, bw = W * .58;
    var y0 = top + ((bot - top) - (rows * rh + gap * (rows - 1))) / 2, out = '<div class="u3-back"></div>', open = o.open || 0;
    if (o.goal) out += '<span class="u3-goal">' + o.goal + '</span>';
    for (var i = 0; i < rows; i++) { var y = Math.round(y0 + i * (rh + gap)), st = 'left:' + bx + 'px;top:' + y + 'px;width:' + bw + 'px;height:' + rh + 'px;--a:' + L[0] + ';--b:' + L[1] + ';--d:' + L[2];
      if (i >= k) { out += '<span class="u3-bar empty" style="' + st + '"></span>'; continue; }
      out += '<span class="u3-big" style="left:' + lx + 'px;width:' + lw + 'px;top:' + (y + rh / 2) + 'px">' + ((U3.PIC || ICON)[f[0]] ? '<img src="' + (U3.PIC || ICON)[f[0]] + '" alt="" style="height:' + Math.max(18, rh) + 'px;max-width:' + (lw * .45) + 'px;object-fit:contain;vertical-align:middle;margin-right:3px">' : '') + '1 ' + f[0] + '</span>';
      if (i < open) { out += '<span class="u3-bar' + (o.fresh === i ? ' new' : '') + '" style="' + st + '">'; for (var j = 0; j < f[4]; j++) out += '<span class="u3-c">' + (U3.PIC && U3.PIC[f[2]] ? '<img class="u3-im" src="' + U3.PIC[f[2]] + '" alt="">' : '') + '</span>'; out += '</span>';
        if (o.tags) out += '<span class="u3-tag" style="left:' + (bx + bw + 8) + 'px;top:' + (y + rh / 2) + 'px">' + (i + 1) * f[4] + '</span>'; }
      else out += '<' + (o.tapShut ? 'button' : 'span') + ' class="u3-bar shut" data-u3b="' + i + '" style="' + st + '"' + (o.tapShut ? ' aria-label="open this ' + f[0] + '"' : '') + '>' + (U3.PIC && U3.PIC[f[0]] ? '<img class="u3-im" src="' + U3.PIC[f[0]] + '" alt="">' : '') + '</' + (o.tapShut ? 'button' : 'span') + '>'; }
    h.innerHTML = out; };
  var padHtml = function (q) { return '<div class="runline" id="rl"></div><p class="hline" id="u3q" style="font-size:24px;font-weight:800" hidden>' + q + '</p><div id="u3p" hidden></div>'; };
  var type = function (v) { String(v).split('').forEach(function (d) { $('#u3p [data-k="' + d + '"]').click(); }); $('#u3p [data-k="ck"]').click(); };
  /* BIG TO SMALL. o = { f, k, tags (count on for him), say, short, why } */
  U3.down = function (o) { var f = o.f, k = o.k, n = k * f[4];
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'units-down', n: n, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var open = 0, padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + padHtml('How many ' + f[3] + '?'));
      var draw = function (fresh) { U3.show(f, k, { open: open, tags: o.tags && !quiet, fresh: fresh, tapShut: true });
        if (!quiet) $('#rl').innerHTML = open ? pl(open, f, true) + (o.tags ? ': ' + open * f[4] + ' ' + f[3] + '.' : '.') : 'Tap each ' + f[0] + ' to open it.';
        $$('button[data-u3b]').forEach(function (b) { b.onclick = function () { if (+b.dataset.u3b !== open) { $('button[data-u3b="' + open + '"]').click(); return; } open++;
          STAGE.tone([[460 + open * 40, .05, .08, 'triangle']]); draw(open - 1); up(); }; }); };
      var up = function () { if (padOn || open < k) return; padOn = true; $('#u3p').hidden = false; $('#u3q').hidden = false; };
      PV.pad($('#u3p'), function (val, el) { finish(val === n, val, el, it.why); }, 3);
      draw(); };
    it.auto = function (wrong) { var t = 0; while ($('button[data-u3b]') && t++ < 12) $('button[data-u3b]').click(); type(wrong ? n + 1 : n); };
    return it; };
  /* SMALL TO BIG. o = { f, k, tags, say, short, why }: n = k × f[4] small units; he lays bars until n, taps Done, then types k */
  U3.up = function (o) { var f = o.f, k = o.k, n = k * f[4], MAX = U3.PIC ? Math.max(k + 1, 4) : Math.max(k + 2, 6);   /* with pictures: fewer rows, bigger pictures (cap1 review round 2) */
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'units-up', n: k, say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var laid = 0, stop = false, padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">' +
        '<button class="trade" id="u3add" style="font-size:20px;padding:10px 18px">+ 1 ' + f[0] + '</button><button class="trade" id="u3back" style="font-size:20px;padding:10px 14px" hidden>− 1</button>' +
        '<button class="trade" id="u3dn" style="font-size:20px;padding:10px 22px">Done</button></div>' + padHtml('How many ' + f[1] + '?'));
      var draw = function (fresh) { U3.show(f, laid, { open: laid, tags: o.tags && !quiet, fresh: fresh, rows: Math.min(MAX, laid + 1), goal: pl(n, f, false) });
        $('#u3back').hidden = stop || !laid;
        if (!quiet) $('#rl').innerHTML = laid ? pl(laid, f, true) + (o.tags ? ': ' + laid * f[4] + ' ' + f[3] + '.' : '.') : 'Add 1 ' + f[0] + ' at a time. Stop at ' + n + ' ' + f[3] + '.'; };
      $('#u3add').onclick = function () { if (stop) return; if (laid >= MAX) { PV.info('That is too many. Tap Done.'); return; } laid++; STAGE.tone([[460 + laid * 40, .05, .08, 'triangle']]); draw(laid - 1); };
      $('#u3back').onclick = function () { if (stop || !laid) return; laid--; draw(); };
      $('#u3dn').onclick = function () { if (stop) return; if (!laid) { PV.info('Lay some ' + f[1] + ' first.'); return; } stop = true;
        $('#u3add').hidden = true; $('#u3back').hidden = true; $('#u3dn').hidden = true;
        if (laid * f[4] !== n) { it.res = pl(laid, f, true) + ' is ' + pl(laid * f[4], f, false) + ', not ' + n + '.'; draw(); finish(false, laid, $('#rl'), it.why); return; }
        draw(); padOn = true; $('#u3p').hidden = false; $('#u3q').hidden = false; };
      PV.pad($('#u3p'), function (val, el) { finish(val === k, val, el, it.why); }, 2);
      draw(); };
    it.auto = function (wrong) { for (var i = 0; i < k; i++) $('#u3add').click(); $('#u3dn').click(); type(wrong ? k + 1 : k); };
    return it; };
  /* Watch me: each step draws bars and says one short line */
  U3.demo = function (sc, title, steps, end) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; U3.show(s.f, s.k, s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1500); };
    setTimeout(step, 400); };
})();
