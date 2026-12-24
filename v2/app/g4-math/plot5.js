/* v2/app/g4-math/plot5.js: Grade 4 Math, line plots: make one, then find the mode, the median and the range
   (program.json Level 4 "Median, mode, line plots and graphs", MATH.STAT.L05.01; 4.MD.B.4, 6.SP.B.5 begun).
   I can make a line plot and find its mode, median and range. Builds on g2-math/data1 and the bar graphs of Level 3.
   TEACH, PRACTICE, DEEPEN (seat L-45-DNA, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks;
   The Sky Bridges (level PL: mode, median, range, taller than) does the practice.
   Story: the school garden. The Glen Avenue Crew measures the bean seedlings; the boy with the clipboard marks an X for each one.
   THE PICTURE IS THE MATH: the line plot lies on the soil of the garden bed in the scene. Every question is a move on it:
     make   - he puts one X over each seedling's height, in the order of the list (a wrong height says so; in the check it goes there);
     mode   - he taps the tallest stack;
     median - he crosses off one X from each end (tap the lowest or the highest stack) until one is left, then taps its height;
     range  - he taps the shortest and the tallest seedling; the board writes the take-away; he types it;
     taller - he taps every stack taller than a height; the board counts the X's he lit.
   Two-right test: the mode is always one height (no tie); median sets have an odd number of seedlings, and their median is never
   the middle of the number line nor the mode (so the slips "middle of the line" and "the tallest stack" are wrong).
   The mistake taught head-on (in the check): Dovid says the median is the middle of the number line.
   Teach it again, another way (L.reteach): the heights as a row of cards in order; the two end cards go away together until one is left.
   Art: core-math-stat0501-today (scene, Glen Avenue Crew), bean-seed-to-seedling-stages (Done). */
(function () {
  var R = PV.rnd, B = G4.big;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var SCENE = { pic: '/pics/core-math-stat0501-today.webp', alt: 'Boys in the school garden measure bean seedlings with a ruler while a friend marks Xs on a clipboard', work: true };
  var END = { pic: '/pics/bean-seed-to-seedling-stages.webp', alt: 'Bean seeds at different stages of growing, lying in a row on a white table' };
  var sum = function (c) { return c.reduce(function (a, b) { return a + b; }, 0); };
  var list = function (d) { var o = []; d.c.forEach(function (k, i) { for (var j = 0; j < k; j++) o.push(d.lo + i); }); return o; };
  var modeOf = function (d) { var m = Math.max.apply(null, d.c); return d.c.filter(function (k) { return k === m; }).length === 1 ? d.lo + d.c.indexOf(m) : null; };
  var medOf = function (d) { var l = list(d); return l.length % 2 ? l[(l.length - 1) / 2] : null; };
  /* a data set: heights lo..lo+5 cm, counts c[0..5] (at most 4 in a stack). o.n: [min, max] seedlings; o.odd: a fair median (see the top) */
  var data = function (o) { o = o || {}; var nn = o.n || [7, 11];
    for (;;) { var lo = R(3, 8), c = [0, 0, 0, 0, 0, 0].map(function (_, i) { return R(0, i === 0 || i === 5 ? 2 : 4); }), d = { lo: lo, c: c }, n = sum(c), L = list(d);
      if (!L.length || L[L.length - 1] - L[0] < 3 || n < nn[0] || n > nn[1] || modeOf(d) == null) continue;
      if (o.odd) { var md = medOf(d); if (md == null || md === modeOf(d) || md === lo + 2 || md === lo + 3) continue; }
      return d; } };

  /* THE BOARD on the garden bed: ticks lo..lo+5, X's stacked over each. st = { c: counts shown, gone: {i: crossed}, lit: {i: 1}, glow: i, cap: text } */
  var css = function () { if ($('#p5css')) return; var s = document.createElement('style'); s.id = 'p5css'; s.textContent =
    '.p5-cap{position:absolute;right:2%;bottom:43.5%;font:900 clamp(13px,1.9vw,24px)/1 system-ui,sans-serif;color:#fff;background:rgba(80,40,10,.85);border-radius:10px;padding:5px 10px}' +
    '.p5-board{position:absolute;left:21%;right:1.5%;top:58%;bottom:1.5%;background:rgba(255,253,244,.94);border:3px solid #8a6a2a;border-radius:14px;box-shadow:0 4px 10px rgba(0,0,0,.3)}' +
    '.p5-board svg{width:100%;height:100%;display:block}.p5-col{cursor:pointer}.p5-col:hover rect{fill:rgba(45,108,223,.08)}' +
    '.p5-list{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}.p5-list span{font:800 20px system-ui,sans-serif;padding:4px 10px;border-radius:10px;background:#fff8e8;border:2px solid #c9a46a}' +
    '.p5-list span.done{opacity:.35;text-decoration:line-through}.p5-list span.next{background:#2d6cdf;color:#fff;border-color:#2d6cdf}' +
    '.p5-rb{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.p5-rb button{min-width:54px;font:800 20px system-ui,sans-serif;padding:8px 10px;border-radius:12px;border:2px solid #c9a46a;background:#fff8e8;cursor:pointer}' +
    '.p5-row{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:8px 0}.p5-row span{font:900 22px system-ui,sans-serif;min-width:34px;text-align:center;padding:6px 4px;border-radius:10px;background:#e8f6e8;border:2px solid #6aa96a;transition:opacity .3s}' +
    '.p5-row span.gone{opacity:.25;text-decoration:line-through}.p5-row span.mid{background:#ffe08a;border-color:#d9a400}';
    document.head.appendChild(s); };
  var X0 = 62, DX = 95, BASE = 150;
  var board = function (d, st) {
    var host = $('#pvspots'); if (!host) return; css(); st = st || {};
    var c = st.c || d.c, h = '<svg viewBox="0 0 600 200" role="img" aria-label="a line plot of seedling heights">';
    h += '<line x1="20" y1="' + BASE + '" x2="580" y2="' + BASE + '" stroke="#3a2510" stroke-width="3"/>';
    for (var i = 0; i < 6; i++) { var x = X0 + i * DX, lit = st.lit && st.lit[i];
      h += '<g class="p5-col" data-col="' + i + '" role="button" aria-label="' + (d.lo + i) + ' centimeters"><rect x="' + (x - 44) + '" y="4" width="88" height="194" rx="10" fill="' + (lit ? 'rgba(255,200,40,.35)' : 'transparent') + '"/>';
      h += '<line x1="' + x + '" y1="' + (BASE - 8) + '" x2="' + x + '" y2="' + (BASE + 8) + '" stroke="#3a2510" stroke-width="3"/><text x="' + x + '" y="' + (BASE + 32) + '" text-anchor="middle" font-size="26" font-weight="900" fill="#2a1a08">' + (d.lo + i) + '</text>';
      for (var j = 0; j < c[i]; j++) { var gone = st.gone && st.gone[i] > j ? 1 : 0, glow = st.glow === i && !gone;
        h += '<text x="' + x + '" y="' + (BASE - 12 - j * 34) + '" text-anchor="middle" font-size="34" font-weight="900" fill="' + (gone ? '#b9b0a0' : glow ? '#d97a00' : '#2e7d3b') + '"' + (glow ? ' stroke="#ffd24a" stroke-width="2"' : '') + '>X</text>';
        if (gone) h += '<line x1="' + (x - 16) + '" y1="' + (BASE - 22 - j * 34) + '" x2="' + (x + 16) + '" y2="' + (BASE - 22 - j * 34) + '" stroke="#c0392b" stroke-width="4"/>'; }
      h += '</g>'; }
    h += '<text x="590" y="196" text-anchor="end" font-size="15" fill="#5a4630">height (cm)</text>';
    host.innerHTML = '<div class="p5-board">' + h + '</svg></div>' + (st.cap ? '<div class="p5-cap">' + st.cap + '</div>' : ''); if ($('#pvsc')) $('#pvsc').classList.add('asking');
  };
  var cols = function (cb) { $$('.p5-col').forEach(function (g) { g.onclick = function () { cb(+g.getAttribute('data-col')); }; }); };
  /* which X's are left when he crosses from the ends: gone[i] counts crossed in column i (from the top) */
  var left = function (d, gone) { var o = []; d.c.forEach(function (k, i) { for (var j = (gone[i] || 0); j < k; j++) o.push(i); }); return o; };
  var heights = function (d) { var a = []; for (var i = 0; i < 6; i++) a.push(d.lo + i); return a; };

  /* THE ACT on the board (kind 'scene' with its own draw: a move in the picture) */
  var act = function (o) {
    var d = o.d, it = { kind: 'scene', act: true, drawn: 1, tag: Math.random().toString(36).slice(2, 8), say: o.say, short: o.short, why: o.why, pay: o.pay, n: o.ans };
    it.draw = function (sc, head, finish, quiet) {
      var ask = o.ask, done = false;
      var end = function (ok, ans, el) { if (done) return; done = true; $$('.p5-rb button, .p5-col').forEach(function (x) { x.style.pointerEvents = 'none'; }); finish(ok, ans, el, it.why); };
      if (ask === 'make') {
        var L = o.order, k = 0, c = [0, 0, 0, 0, 0, 0], guide = !quiet && !!it.hint;   /* Together refuses a wrong height; practice and the check let it land */
        PV.show(sc, head + STAGE.say(it.say) + '<div class="p5-list" id="p5l"></div><div class="runline" id="rl"></div>');
        var drawM = function () { board(d, { c: c }); $('#p5l').innerHTML = L.map(function (v, i) { return '<span class="' + (i < k ? 'done' : i === k && !quiet ? 'next' : '') + '">' + v + '</span>'; }).join('');
          $('#rl').innerHTML = quiet ? 'Tap above each height, in order.' : k < L.length ? 'Next seedling: <b>' + L[k] + ' cm</b>. Tap above ' + L[k] + '.' : '';
          cols(function (i) { if (k >= L.length) return; var v = d.lo + i;
            if (v !== L[k] && guide) { STAGE.tone([[300, .06, .1, 'triangle']]); PV.info('This seedling is ' + L[k] + ' cm. Tap above ' + L[k] + '.'); return; }
            c[i]++; k++; STAGE.tone([[520 + k * 25, .05, .08, 'triangle']]); drawM();
            if (k === L.length) end(c.every(function (n, j) { return n === d.c[j]; }), c.join(','), $('#p5l')); }); };
        drawM(); return;
      }
      if (ask === 'mode') {
        PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">Tap the stack on the board.</div>');
        board(d); cols(function (i) { board(d, { lit: (function () { var l = {}; l[i] = 1; return l; })() }); end(d.lo + i === o.ans, d.lo + i, $('#pvspots')); }); return;
      }
      if (ask === 'median') {
        var gone = it._gone = {}, n0 = sum(d.c), ends = { lo: 0, hi: 0 };
        PV.show(sc, head + (o.show || '') + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div id="p5mq" hidden><p class="hline">The median is:</p><div class="p5-rb" id="p5rb">' +
          heights(d).map(function (v) { return '<button data-md="' + v + '">' + v + ' cm</button>'; }).join('') + '</div></div>');
        var drawD = function () { var l = left(d, gone), one = l.length === 1 ? l[0] : l.length === 2 && l[0] === l[1] ? l[0] : -1;
          board(d, { gone: gone, glow: l.length === 1 ? l[0] : -1 }); if (l.length === 1) $('#p5mq').hidden = false;
          $('#rl').innerHTML = quiet ? (n0 - l.length ? 'Crossed off: ' + (n0 - l.length) + '. ' : '') + 'Tap a stack to cross off. Then tap the median.' : l.length === 1 ? 'One is left: the middle seedling.' : (n0 - l.length ? 'Crossed off: ' + (n0 - l.length) + '. ' : '') + 'Cross off one from each end: tap the lowest stack, then the highest.';
          cols(function (i) { var l2 = left(d, gone); if (l2.length <= 1) return;
            if (i !== l2[0] && i !== l2[l2.length - 1]) { STAGE.tone([[300, .06, .1, 'triangle']]); if (!quiet) PV.info('Cross off from the ends: the lowest or the highest stack.'); return; }
            /* one from each end in turn (re-review: only from the low end left a glowing X that is not the median) */
            var lowOk = i === l2[0] && ends.lo <= ends.hi, hiOk = i === l2[l2.length - 1] && ends.hi <= ends.lo;
            if (!lowOk && !hiOk) { STAGE.tone([[300, .06, .1, 'triangle']]); if (!quiet) PV.info('Now cross off one from the other end.'); return; }
            if (lowOk) ends.lo++; else ends.hi++;
            gone[i] = (gone[i] || 0) + 1; STAGE.tone([[640 - (n0 - l2.length) * 20, .05, .08, 'triangle']]); drawD(); }); void one; };
        drawD();
        $$('[data-md]').forEach(function (b) { b.onclick = function () { end(+b.dataset.md === o.ans, +b.dataset.md, b); }; });
        return;
      }
      if (ask === 'range') {
        var pick = [];
        PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">Tap the shortest seedling, then the tallest.</div><div id="p5pad" hidden></div>');
        var drawR = function () { var lit = {}; pick.forEach(function (i) { lit[i] = 1; });
          board(d, { lit: lit, cap: pick.length === 2 ? (d.lo + Math.max(pick[0], pick[1])) + ' − ' + (d.lo + Math.min(pick[0], pick[1])) + ' = ?' : '' });
          cols(function (i) { if (pick.length >= 2 || !d.c[i] || pick[0] === i) return; pick.push(i); STAGE.tone([[560, .05, .08, 'triangle']]); drawR();
            if (pick.length === 2) { $('#p5pad').hidden = false; $('#rl').innerHTML = 'How many centimeters?'; } }); };
        drawR();
        PV.pad($('#p5pad'), function (v, el) { end(v === o.ans, v, el); }, 2);
        return;
      }
      if (ask === 'taller') {
        var lit = {};
        PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="p5-rb"><button id="p5done">Done</button></div>');
        var drawT = function () { var n = 0; for (var i in lit) n += d.c[i];
          board(d, { lit: lit, cap: Object.keys(lit).length ? n + ' seedlings' : '' });
          $('#rl').innerHTML = 'Tap each stack taller than ' + o.v + ' cm. Then tap Done.';
          cols(function (i) { if (lit[i]) delete lit[i]; else lit[i] = 1; STAGE.tone([[560, .05, .08, 'triangle']]); drawT(); }); };
        drawT();
        $('#p5done').onclick = function () { var n = 0; for (var i in lit) n += d.c[i]; end(n === o.ans && Object.keys(lit).every(function (i) { return +i > o.v - d.lo; }), n, $('#p5done')); };
        return;
      }
    };
    /* the test robot plays it with real taps */
    it.auto = function (wrong) {
      var tapc = function (i) { var g = $('[data-col="' + i + '"]'); if (g) g.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
      if (o.ask === 'make') { var L = o.order.slice(); if (wrong) { L[0] = L[0] === d.lo ? d.lo + 1 : d.lo; } L.forEach(function (v) { tapc(v - d.lo); }); return; }
      if (o.ask === 'mode') { tapc(wrong ? (o.ans - d.lo + 1) % 6 : o.ans - d.lo); return; }
      if (o.ask === 'median') { for (var g = 0; g < 30 && $('#p5mq').hidden; g++) { var lf = left(d, it._gone); tapc(g % 2 ? lf[lf.length - 1] : lf[0]); }   /* cross off from both ends until one is left */ $('[data-md="' + (wrong ? (o.ans === d.lo ? d.lo + 1 : o.ans - 1) : o.ans) + '"]').click(); return; }
      if (o.ask === 'range') { var Lr = list(d); tapc(Lr[0] - d.lo); tapc(Lr[Lr.length - 1] - d.lo); String(wrong ? o.ans + 1 : o.ans).split('').forEach(function (ch) { $('[data-k="' + ch + '"]').click(); }); $('[data-k="ck"]').click(); return; }
      if (o.ask === 'taller') { o.cols.forEach(function (i) { tapc(i); }); if (wrong) tapc(o.v - d.lo); $('#p5done').click(); }
    };
    return it;
  };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var I = {
    make: function (d) { d = d || data({ n: [5, 8] }); var L = shuf(list(d));
      return act({ ask: 'make', d: d, order: L, ans: d.c.map(function (k, i) { return k ? (d.lo + i) + ' cm: ' + k : ''; }).filter(Boolean).join(', '), say: 'Put one X for each seedling.', short: 'make the plot of ' + L.length, pay: 'Every seedling has its X!',
        why: 'One X over each height: ' + d.c.map(function (k, i) { return k ? (d.lo + i) + ' cm: ' + k : ''; }).filter(Boolean).join(', ') + '.' }); },
    mode: function (d) { d = d || data(); var m = modeOf(d);
      return act({ ask: 'mode', d: d, ans: m, say: 'Which height has the most seedlings?', short: 'mode', pay: 'The mode is ' + m + ' cm!',
        why: 'The tallest stack is over ' + m + '. The mode is <b>' + m + ' cm</b>.' }); },
    median: function (d, show) { d = d || data({ odd: true }); var l = list(d), md = medOf(d), k = (l.length - 1) / 2;
      return act({ ask: 'median', d: d, ans: md, show: show, say: show ? 'Find the real median.' : 'What is the median, the middle seedling?', short: 'median of ' + l.length, pay: 'The middle seedling!',
        why: 'Cross off ' + k + ' from each end: ' + l.map(function (v, i) { return i === k ? '<b>' + v + '</b>' : v; }).join(', ') + '. The median is <b>' + md + ' cm</b>.' }); },
    range: function (d) { d = d || data(); var l = list(d), hi = l[l.length - 1], lo = l[0];
      return act({ ask: 'range', d: d, ans: hi - lo, say: 'What is the range?', short: 'range', pay: 'Range: ' + (hi - lo) + ' cm!',
        why: 'Tallest ' + hi + ', shortest ' + lo + ': ' + hi + ' − ' + lo + ' = <b>' + (hi - lo) + ' cm</b>.' }); },
    taller: function (d) { d = d || data(); var i0 = R(1, 3), v = d.lo + i0, cl = [], n = 0; for (var i = i0 + 1; i < 6; i++) if (d.c[i]) { cl.push(i); n += d.c[i]; }
      if (!cl.length) return I.taller();
      return act({ ask: 'taller', d: d, v: v, cols: cl, ans: n, say: 'How many seedlings are taller than ' + v + ' cm?', short: 'taller than ' + v, pay: n + ' are taller!',
        why: 'Only the stacks to the right of ' + v + ': <b>' + n + '</b> seedlings. ' + v + ' cm itself is not taller.' }); },
    dovid: function () { var d = data({ odd: true }), mid = d.lo + 2.5;
      return I.median(d, G4.oopsShow('/pics/core-f-cast-dovid.webp', 'Dovid', 'The middle of the line: ' + String(mid).replace('.5', '½') + '?')); }
  };

  /* "Watch me" on the board: each step sets the board and says one short line */
  var watch = function (sc, title, d, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0, step = function () {
      if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line); STAGE.tone([[560, .05, .08, 'triangle']]);
      board(s.d || d, s); setTimeout(step, s.wait || 1700); };
    $('#nav').innerHTML = ''; board(d, steps[0].pre || {}); setTimeout(step, 500);
  };
  var HD = { lo: 4, c: [1, 2, 3, 1, 0, 1] };   /* 8 seedlings: 4, 5, 5, 6, 6, 6, 7, 9; mode 6, range 5 */
  var MD = { lo: 3, c: [1, 1, 1, 1, 2, 3] };   /* 9 seedlings: 3, 4, 5, 6, 7, 7, 8, 8, 8; median 7 (the 5th), mode 8, the line's middle 5½ */

  var LEVELS = [
    { name: 'Make it, find the mode', n: 2, gen: function (k) { return k ? I.mode() : I.make(); } },
    { name: 'The median', n: 2, gen: function () { return I.median(); } },
    { name: 'Range and taller', n: 2, gen: function (k) { return k ? I.taller() : I.range(); } }
  ];
  var checkSet = function () { return shuf([I.make(), I.mode(), I.range(), I.taller()]).slice(0, 3).concat([I.median(), I.dovid(), I.mode()]); };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>mode</em>, <em>median</em> and <em>range</em>.') + '<p class="hline">An X on the board for each seedling.</p>');
    board(HD); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(2, 5), b = a + R(2, 4), c = b + R(1, 3), e = c + R(2, 4), f = e + R(1, 5);
    PV.ask(sc, { kind: 'pad', n: c, max: 2, say: 'Warm-up. Which number is in the middle?', show: B(a + ', ' + b + ', ' + c + ', ' + e + ', ' + f), short: 'middle of 5', why: 'Two on each side: <b>' + c + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: make the plot', run: function (sc) {
    var c = [0, 0, 0, 0, 0, 0], st = function (i, line) { c = c.slice(); c[i]++; return { c: c, line: line, wait: 1300 }; };
    watch(sc, 'Watch me put an X for <em>each seedling</em>.', HD, [
      { c: c, line: 'Heights: 5, 6, 4, 6, 7, 5, 9, 6.', pre: { c: c } }, st(1, '5 cm: an X over 5.'), st(2, '6 cm: an X over 6.'), st(0, '4 cm: an X over 4.'),
      st(2, '6 again: the X goes on top.'), st(3, '7.'), st(1, '5.'), st(5, '9.'), st(2, '6. Eight seedlings, eight X\'s.')]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look at the blue number. Tap the board above it.', false]; PV.ask(sc, I.make(data({ n: [5, 6] })), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: mode and range', run: function (sc) {
    watch(sc, 'The <em>mode</em> and the <em>range</em>.', HD, [
      { line: 'The tallest stack is over 6.', lit: { 2: 1 } }, { line: 'Most seedlings are 6 cm. The <b>mode</b> is 6.', lit: { 2: 1 }, cap: 'mode: 6 cm' },
      { line: 'Shortest seedling: 4. Tallest: 9.', lit: { 0: 1, 5: 1 } }, { line: '9 − 4 = 5. The <b>range</b> is 5 cm.', lit: { 0: 1, 5: 1 }, cap: '9 − 4 = 5' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the stack with the most X\'s.', false]; PV.ask(sc, I.mode(), 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the X farthest left, then the X farthest right.', false]; PV.ask(sc, I.range(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: the median', run: function (sc) {
    var g = function (o) { return o; };
    watch(sc, 'The <em>median</em> is the middle <em>seedling</em>.', MD, [
      g({ line: 'Nine seedlings.' }), g({ line: 'Cross off the lowest and the highest.', gone: { 0: 1, 5: 1 } }), g({ line: 'Again. And again.', gone: { 0: 1, 1: 1, 2: 1, 5: 3 } }),
      g({ line: 'Once more. One is left!', gone: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 3 }, glow: 4 }), g({ line: 'The median is <b>7 cm</b>. Not the middle of the line!', gone: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 3 }, glow: 4, cap: 'median: 7 cm' })]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Cross off one from each end until one is left.', false]; PV.ask(sc, I.median(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Mode: the <em>most</em>. Median: the <em>middle</em>. Range: tallest minus shortest.', pic: END.pic, alt: END.alt, title: 'Our seedling plot', home: 'Ask five people how many brothers and sisters they have. Find the median.' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: the heights as cards in a row, in order; the two end cards go away together until one is left */
  var reteach = function (sc, back) {
    var L = list(MD), k = 0, n = (L.length - 1) / 2;
    PV.show(sc, STAGE.say('Let\'s see it <em>another way</em>: in a row.') + '<div class="p5-row" id="p5row"></div><ol class="demo" id="dmo"></ol>'); css(); board(MD);
    var row = function () { $('#p5row').innerHTML = L.map(function (v, i) { return '<span class="' + (i < k || i >= L.length - k ? 'gone' : k === n && i === n ? 'mid' : '') + '">' + v + '</span>'; }).join(''); };
    var lines = ['The nine seedlings, shortest to tallest.', 'The two end cards go away together.', 'Again.', 'Again.', 'One card is left. The median is the middle card: <b>7 cm</b>.'];
    var one = function () { row(); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + lines[k] + '</li>'); STAGE.speak(lines[k]);
      if (k < n) PV.next('Next', function () { k++; one(); });
      else PV.next('Try again', function () { PV.ask(sc, I.median(), 'learn', function () { back(); }); }); };
    one();
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g4-plot5', skill: 'I can make a line plot and find its mode, median and range.', builds: 'Reading and making bar graphs (Level 3)', game: { game: 'sky-bridges', skill: 'MATH.STAT.L05.01', lv: 'PL' }, grower: { label: 'Seedlings', slots: 40 }, screens: S }); });
})();
