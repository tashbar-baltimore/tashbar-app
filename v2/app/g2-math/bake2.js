/* v2/app/g2-math/bake2.js: the Grade 2 bakery world (g2-math/frac1; the game The Bakery, level B2), seat L-23 2026-12-21.
   The bakery counter (bake-counter-wide) with honey cakes from above (bake-cake-top) on it, as in the game. The math model is the cake itself:
   12 marks around its rim; a cut goes from the middle out to a mark. Equal parts = the cuts spaced evenly (halves: 6 marks apart,
   thirds: 4, fourths: 3).
   B2.cake(o)  draws cakes: o = { cakes: [{ cuts (marks 0-11), boxed (piece indexes), glow (a piece), marks (show the 12 marks), tap ('mark' | 'piece' | 'cake') }] }
   B2.cut(o)   the act: tap marks to cut from the middle; when he has o.n pieces he taps Done; fair if every piece is the same size.
   B2.box(o)   the act: the cake is cut in o.n; he taps o.k pieces into the box; Done.
   B2.big(o)   the act: two cakes, one cut in a parts, one in b; one piece of each glows; he taps the bigger piece.
   B2.demo(sc, title, steps) a Watch me: steps { cakes, line }. */
(function () {
  var B2 = window.B2 = {}, $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  B2.SCENE = { pic: '/pics/bake-counter-wide.webp', alt: 'A warm kosher bakery counter at sunset with shelves of challah, a glass case of rugelach and an empty middle space on the counter', work: true };
  B2.END = { pic: '/pics/bake-shabbos-street.webp', alt: 'A street on Friday at sunset, men and boys in kippahs walking home with white bakery boxes and challah' };
  B2.NAME = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'] };
  var css = function () { if ($('#b2css')) return; var s = document.createElement('style'); s.id = 'b2css'; s.textContent =
    '.b2-cake{position:absolute;overflow:visible;filter:drop-shadow(0 5px 8px rgba(0,0,0,.35))}.b2-cake .mk{cursor:pointer}.b2-cake .mk:hover{fill:rgba(242,183,5,.45)}' +
    '.b2-cake .pc{cursor:pointer}.b2-cake .pc:hover{fill:rgba(242,183,5,.25)}.b2-box{position:absolute;right:3%;bottom:6%;background:#fff;border:3px solid #b98a4e;border-radius:10px;padding:4px 10px;font-weight:900;color:#3a2510}' +
    '.b2-cake.tapc{cursor:pointer}';
    document.head.appendChild(s); };
  var host = function () { if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: ['/pics/kabc-pic-apple.webp'] }, { n: 0, gone: {}, tap: '' }); css(); if ($('#pvsc')) $('#pvsc').classList.add('asking'); return $('#pvspots'); };
  var tone = function (k) { STAGE.tone([[480 + k * 40, .05, .08, 'triangle']]); };
  var pt = function (m, r, c) { var a = (m * 30 - 90) * Math.PI / 180; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };
  /* the pieces between sorted cuts: [from mark, to mark] */
  B2.pieces = function (cuts) { var c = cuts.slice().sort(function (a, b) { return a - b; }), o = []; if (c.length < 2) return c.length ? [[c[0], c[0] + 12]] : [];
    for (var i = 0; i < c.length; i++) o.push([c[i], i + 1 < c.length ? c[i + 1] : c[0] + 12]); return o; };
  B2.fair = function (cuts, n) { var p = B2.pieces(cuts); return p.length === n && p.every(function (x) { return x[1] - x[0] === 12 / n; }); };
  B2.even = function (n, at) { var o = []; for (var i = 0; i < n; i++) o.push(((at || 0) + i * 12 / n) % 12); return o; };
  B2.cake = function (o) { var ck = window.innerWidth < 600 && $('#b2ck'), h = ck || host(); if (!ck && $('#b2ck')) $('#b2ck').style.display = 'none';
    var W = h.clientWidth || 600, H = ck ? Math.min(W * .8, 300) : (h.clientHeight || 340); if (ck) { h.style.height = H + 'px'; css(); }
    var n = o.cakes.length, S = Math.min(H * .86, (W * .9) / n), out = '';
    o.cakes.forEach(function (k, ci) { var x0 = (W - S * n) / 2 + ci * S, c = S / 2, R = S * .4, cuts = k.cuts || [], pcs = B2.pieces(cuts), svg = '';
      svg += '<image href="/pics/bake-cake-top.webp" x="0" y="0" width="' + S + '" height="' + S + '"/>';
      pcs.forEach(function (p, pi) { var a = pt(p[0], R, c), b = pt(p[1], R, c), large = p[1] - p[0] > 6 ? 1 : 0, d = 'M' + c + ' ' + c + ' L' + a.join(' ') + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + b.join(' ') + ' Z',
          on = (k.boxed || []).indexOf(pi) >= 0;
        svg += '<path class="' + (k.tap === 'piece' && !on ? 'pc' : '') + '" data-b2p="' + pi + '" d="' + d + '" fill="' + (on ? 'rgba(255,255,255,.75)' : k.glow === pi ? 'rgba(242,183,5,.45)' : 'rgba(0,0,0,0)') + '" stroke="none"/>';
        if (on) { var m = pt((p[0] + p[1]) / 2, R * .55, c); svg += '<text x="' + m[0] + '" y="' + (m[1] + S * .03) + '" font-size="' + S * .08 + '" text-anchor="middle" font-weight="900" fill="#2e7a3c">✓</text>'; } });
      cuts.forEach(function (m) { var e = pt(m, R + S * .02, c); svg += '<line x1="' + c + '" y1="' + c + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="#5a3214" stroke-width="' + S * .014 + '" stroke-linecap="round"/>'; });
      if (k.marks) for (var m = 0; m < 12; m++) { var q = pt(m, R + S * .06, c), on2 = cuts.indexOf(m) >= 0;
        svg += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + S * .032 + '" fill="' + (on2 ? '#5a3214' : '#fff') + '" stroke="#5a3214" stroke-width="2"/>';
        if (k.tap === 'mark' && !on2) svg += '<circle class="mk" data-b2m="' + m + '" cx="' + q[0] + '" cy="' + q[1] + '" r="' + S * .07 + '" fill="rgba(255,255,255,0)"/>'; }   /* a big tap area round each dot */
      out += '<svg class="b2-cake' + (k.tap === 'cake' ? ' tapc' : '') + '" data-b2c="' + ci + '" viewBox="0 0 ' + S + ' ' + S + '" style="left:' + x0 + 'px;top:' + (H - S) / 2 + 'px;width:' + S + 'px;height:' + S + 'px">' + svg + '</svg>'; });
    if (o.box != null) out += '<span class="b2-box">In the box: ' + o.box + '</span>';
    h.innerHTML = out; };
  var tapAll = function (sel, f) { $$(sel).forEach(function (b) { b.onclick = function () { f(b); }; }); };
  var click = function (el) { if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  /* CUT. o = { n, say, short, why }: he taps marks; each tap is a cut from the middle; Done. */
  B2.cut = function (o) { var n = o.n, w = B2.NAME[n][1];
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'b2-cut', n: n, ansText: n + ' equal parts', say: o.say || 'Cut the cake in ' + w + '.', short: o.short, why: o.why || w.charAt(0).toUpperCase() + w.slice(1) + ': <b>' + n + ' parts the same size</b>. Hop ' + 12 / n + ' dots for each cut.' };
    it.draw = function (sc, head, finish, quiet) { var cuts = [], done = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div id="b2ck" style="position:relative"></div><div class="hopbtns"><span class="rhint">Tap a dot to cut.</span><button class="trade" id="b2un">Undo</button><button class="trade" id="b2dn">Done</button></div><div class="runline" id="rl"></div>');
      var draw = function () { B2.cake({ cakes: [{ cuts: cuts, marks: true, tap: 'mark' }] }); var p = B2.pieces(cuts).length;
        if (!quiet) $('#rl').innerHTML = cuts.length < 2 ? (cuts.length ? '1 cut. Cut again.' : 'Cuts go from the middle.') : p + ' pieces.';
        tapAll('[data-b2m]', function (b) { if (done) return; var m = +b.getAttribute('data-b2m'); if (cuts.indexOf(m) >= 0 || cuts.length >= 6) return; cuts.push(m); tone(cuts.length); draw(); }); };
      $('#b2un').onclick = function () { if (done) return; cuts.pop(); draw(); };
      $('#b2dn').onclick = function () { if (done) return; var p = B2.pieces(cuts).length; if (p < 2 && !quiet) { PV.info('Cut it into pieces first.'); return; } done = true;
        it.res = p !== n ? 'That is ' + p + ' pieces. ' + w.charAt(0).toUpperCase() + w.slice(1) + ' are ' + n + '.' : B2.fair(cuts, n) ? null : 'The pieces are not the same size.'; finish(B2.fair(cuts, n), cuts.join(','), $('#b2dn'), it.why); };
      draw(); };
    it.auto = function (wrong) { var c = B2.even(n, PV.rnd(0, 2)); if (wrong) c[c.length - 1] = (c[c.length - 1] + 1) % 12; c.forEach(function (m) { click($('[data-b2m="' + m + '"]')); }); $('#b2dn').click(); };
    return it; };
  /* BOX. o = { n, k, say, short, why }: the cake is cut in n; he taps k pieces into the box; Done. */
  B2.box = function (o) { var n = o.n, k = o.k, nm = B2.NAME[n], cuts = B2.even(n, PV.rnd(0, 2));
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'b2-box', n: k, ansText: k + ' ' + (k === 1 ? nm[0] : nm[1]), say: o.say, short: o.short, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var got = [], done = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div id="b2ck" style="position:relative"></div><div class="hopbtns"><span class="rhint">Tap the pieces for the box.</span><button class="trade" id="b2dn">Done</button></div>');
      var draw = function () { B2.cake({ cakes: [{ cuts: cuts, boxed: got, tap: 'piece' }], box: got.length + ' of ' + n });
        tapAll('[data-b2p]', function (b) { if (done) return; var i = +b.getAttribute('data-b2p'), j = got.indexOf(i); if (j >= 0) got.splice(j, 1); else got.push(i); tone(got.length); draw(); }); };
      $('#b2dn').onclick = function () { if (done) return; if (!got.length && !quiet) { PV.info('Tap a piece first.'); return; } done = true;
        it.res = got.length === k ? null : 'You boxed ' + got.length + ' of the ' + n + ' pieces.'; finish(got.length === k, got.length, $('#b2dn'), it.why); };
      draw(); };
    it.auto = function (wrong) { var t = wrong ? (k === n ? k - 1 : k + 1) : k; for (var i = 0; i < t; i++) click($('[data-b2p="' + i + '"]')); $('#b2dn').click(); };
    return it; };
  /* BIGGER. o = { a, b, say, short, why }: two cakes, one cut in a and one in b; one piece of each glows; he taps the cake with the bigger piece. */
  B2.big = function (o) { var a = o.a, b = o.b, right = a < b ? 0 : 1;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'b2-big', n: right, ansText: 'one ' + B2.NAME[Math.min(a, b)][0], say: o.say || 'Which piece is bigger? Tap it.', short: o.short,
      why: o.why || 'One ' + B2.NAME[Math.min(a, b)][0] + ' is bigger than one ' + B2.NAME[Math.max(a, b)][0] + '. <b>Fewer parts, bigger parts.</b>' };
    it.draw = function (sc, head, finish, quiet) { PV.show(sc, head + STAGE.say(it.say) + '<div id="b2ck" style="position:relative"></div>');
      B2.cake({ cakes: [{ cuts: B2.even(a), glow: 0, tap: 'cake' }, { cuts: B2.even(b), glow: 0, tap: 'cake' }] });
      tapAll('[data-b2c]', function (el) { var i = +el.getAttribute('data-b2c'); it.res = i === right ? null : 'That piece is one ' + B2.NAME[i ? b : a][0] + '. It is smaller.'; finish(i === right, i, el, it.why); }); };
    it.auto = function (wrong) { click($('[data-b2c="' + (wrong ? 1 - right : right) + '"]')); };
    return it; };
  B2.demo = function (sc, title, steps, end) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; B2.cake({ cakes: s.cakes, box: s.box }); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1600); };
    setTimeout(step, 400); };
  css();
})();
