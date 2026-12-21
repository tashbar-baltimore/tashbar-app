/* v2/app/g6-math/stat7.js: Level 6 Math, mean, median, mode, range, outliers and the box plot (MATH.STAT.L07.01 on the map; 6.SP.B.4-5).
   I can find the mean, median, mode and range, and read a box plot. Builds on g4-math plot5 (mode and median on a line plot).
   Story (scene mode, 2026-12-21, seat L-68): the class mishnayos chart (core-math-stat0401-today): each boy's column holds one paper
   scroll (px-scroll) for each mishnah he learned this month. He evens the columns out by moving scrolls (the mean), lines them up
   shortest to tallest and taps the middle one (the median), taps a column with the number that shows up most (the mode), taps the
   tallest and the shortest and types the range, taps the column far from all the others (the outlier); reads a box plot.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows). Kinds: chart (acts), pad (mean, median of an even count, box plot), who.
   Two-right test: the mode has one number that shows up most; the range has one tallest and one shortest; the outlier is at least
   3 times the spread of the others away; the order act's columns all differ.
   Mistake met head-on: the median read from the middle column before it is in order (the order act never has the middle in place). */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-stat0401-today.webp', alt: 'Boys stand proudly by a chart made of rows of small paper scroll stickers',
    avrumi: '/pics/core-c45-cast-avrumi.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var srt = function (a) { return a.slice().sort(function (x, y) { return x - y; }); };
  var sum = function (a) { return a.reduce(function (s, v) { return s + v; }, 0); };
  var med = function (a) { var s = srt(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  var cards = function (a) { return '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">' + a.map(function (v) { return '<span style="display:inline-block;min-width:44px;padding:8px 6px;border:3px solid #3a2510;border-radius:8px;background:#fffaf0;font-weight:800;font-size:26px;text-align:center">' + v + '</span>'; }).join('') + '</div>'; };
  var list = function (a) { return '<div class="tstory">Mishnayos learned: ' + a.join(', ') + '.</div>'; };
  /* numbers with a whole-number mean: m plus steps that add to 0 */
  var meanSet = function (n) { for (;;) { var m = R(5, 14), d = [], i; for (i = 0; i < n - 1; i++) d.push(R(-4, 4)); d.push(-sum(d)); if (Math.abs(d[n - 1]) > 5) continue; var a = d.map(function (x) { return m + x; }); if (a.some(function (v) { return v < 1; })) continue; return { a: a, m: m }; } };
  var I = {
    mean: function () { var s = meanSet(R(4, 5));
      return { kind: 'pad', n: s.m, max: 2, say: 'What is the mean?', show: list(s.a), short: 'mean of ' + s.a.join(','), why: 'Add them: ' + sum(s.a) + '. Divide by ' + s.a.length + ': <b>' + s.m + '</b>.' }; },
    /* the median: odd counts; even counts take the middle two (half allowed) */
    median: function (even) { var n = even ? [4, 6][R(0, 1)] : [5, 7][R(0, 1)], a = []; for (var i = 0; i < n; i++) a.push(R(2, 20)); a = mix(a); var v = med(a);
      return { kind: 'pad', n: v, max: 3, dec: v % 1 !== 0, say: 'What is the median?', show: list(a), short: 'median of ' + a.join(','),
        why: 'In order: ' + srt(a).join(', ') + '. ' + (n % 2 ? 'The middle one: <b>' + v + '</b>.' : 'Halfway between the middle two: <b>' + v + '</b>.') }; },
    mode: function () { for (;;) { var a = [], i, n = R(6, 7); for (i = 0; i < n; i++) a.push(R(2, 12)); var c = {}; a.forEach(function (v) { c[v] = (c[v] || 0) + 1; });
      var top = Math.max.apply(null, Object.keys(c).map(function (k) { return c[k]; })), ms = Object.keys(c).filter(function (k) { return c[k] === top; }); if (top < 2 || ms.length !== 1) continue;
      return { kind: 'pad', n: +ms[0], max: 2, say: 'What is the mode?', show: list(a), short: 'mode of ' + a.join(','), why: ms[0] + ' shows up ' + top + ' times, more than any other: <b>' + ms[0] + '</b>.' }; } },
    range: function () { var a = [], n = R(5, 7); for (var i = 0; i < n; i++) a.push(R(2, 25)); a = mix(a); var hi = Math.max.apply(null, a), lo = Math.min.apply(null, a);
      if (hi === lo) a[0] = lo + 3, hi = Math.max.apply(null, a);
      return { kind: 'pad', n: hi - lo, max: 2, say: 'What is the range?', show: list(a), short: 'range of ' + a.join(','), why: 'Biggest − smallest: ' + hi + ' − ' + lo + ' = <b>' + (hi - lo) + '</b>.' }; },
    /* the outlier: far from all the others (high or low) */
    outlier: function () { for (;;) { var base = R(10, 20), a = [], i; for (i = 0; i < 5; i++) a.push(base + R(-3, 3)); var hi = Math.max.apply(null, a), lo = Math.min.apply(null, a), up = R(0, 1), o = up ? hi + 3 * (hi - lo) + R(2, 8) : lo - 3 * (hi - lo) - R(1, 3);
      if (hi === lo || o < 0 || o === hi || o === lo) continue; var all = mix(a.concat([o])), opts = [String(o), String(hi), String(lo)];
      return G4.shuf({ kind: 'pick', say: 'Which number is the outlier?', show: list(all), opts: opts, right: 0, n: String(o), short: 'outlier',
        why: 'The others are ' + lo + ' to ' + hi + '. <b>' + o + '</b> is far away from all of them.' }); } },
    /* a missing number from the mean */
    miss: function () { var s = meanSet(4), x = s.a.pop();
      return { kind: 'pad', n: x, max: 2, say: 'What is the fourth number?', show: '<div class="tstory">4 boys have a mean of ' + s.m + '. Three learned ' + s.a.join(', ') + '.</div>', short: 'missing, mean ' + s.m,
        why: 'All 4 add to 4 × ' + s.m + ' = ' + 4 * s.m + '. ' + 4 * s.m + ' − ' + sum(s.a) + ' = <b>' + x + '</b>.' }; },
    /* a box plot: read it from the number line */
    box: function () { var v = srt([0, 0, 0, 0, 0].map(function () { return R(1, 19); })); for (var i = 1; i < 5; i++) if (v[i] <= v[i - 1]) v[i] = v[i - 1] + 1; if (v[4] > 20) return I.box();
      var ask = R(0, 2), n = [v[2], v[4] - v[0], v[3] - v[1]][ask];
      return { kind: 'pad', n: n, max: 2, say: ['What is the median?', 'What is the range?', 'How long is the box on the line?'][ask], show: boxplot(v), short: 'box ' + v.join(','),
        why: ['The line inside the box: <b>' + v[2] + '</b>.', 'Ends ' + v[4] + ' and ' + v[0] + ': ' + v[4] + ' − ' + v[0] + ' = <b>' + n + '</b>.', 'The box goes ' + v[1] + ' to ' + v[3] + ': <b>' + n + '</b>.'][ask] }; },
    /* Torah Math: pesukim in five parshiyos of Bereishis */
    parsha: function () { var P = [['Bereishis', 146], ['Noach', 153], ['Lech Lecha', 126], ['Vayeira', 147], ['Chayei Sarah', 105], ['Toldos', 106], ['Vayeitzei', 148], ['Vayishlach', 153], ['Vayeishev', 112], ['Mikeitz', 146], ['Vayigash', 106], ['Vayechi', 85]];
      var s = R(0, 7), five = P.slice(s, s + 5), a = five.map(function (p) { return p[1]; }), rg = R(0, 1), n = rg ? Math.max.apply(null, a) - Math.min.apply(null, a) : med(a);
      return { kind: 'pad', n: n, max: 3, say: rg ? 'What is the range?' : 'What is the median?', show: '<div class="tstory">Pesukim in each parsha: ' + five.map(function (p) { return p[0] + ' ' + p[1]; }).join(', ') + '.</div>', short: 'parshiyos ' + five[0][0],
        why: rg ? Math.max.apply(null, a) + ' − ' + Math.min.apply(null, a) + ' = <b>' + n + '</b>.' : 'In order: ' + srt(a).join(', ') + '. The middle: <b>' + n + '</b>.' }; }
  };
  /* the box plot on a number line 0-20: whiskers to the ends, the box from the 2nd to the 4th number, a line at the median */
  var boxplot = function (v) { var x = function (t) { return 10 + t * 15; }, h = '<svg width="320" height="96" viewBox="0 0 320 96" role="img" aria-label="a box plot on a number line from 0 to 20">';
    h += '<line x1="10" y1="70" x2="310" y2="70" stroke="#3a2510" stroke-width="2"/>';
    for (var t = 0; t <= 20; t++) h += '<line x1="' + x(t) + '" y1="66" x2="' + x(t) + '" y2="' + (t % 2 ? 72 : 76) + '" stroke="#3a2510" stroke-width="' + (t % 2 ? 1 : 2) + '"/>' + (t % 2 ? '' : '<text x="' + x(t) + '" y="92" font-size="13" font-weight="700" text-anchor="middle" fill="#3a2510">' + t + '</text>');
    h += '<line x1="' + x(v[0]) + '" y1="32" x2="' + x(v[1]) + '" y2="32" stroke="#7a4a12" stroke-width="3"/><line x1="' + x(v[3]) + '" y1="32" x2="' + x(v[4]) + '" y2="32" stroke="#7a4a12" stroke-width="3"/>';
    h += '<line x1="' + x(v[0]) + '" y1="22" x2="' + x(v[0]) + '" y2="42" stroke="#7a4a12" stroke-width="3"/><line x1="' + x(v[4]) + '" y1="22" x2="' + x(v[4]) + '" y2="42" stroke="#7a4a12" stroke-width="3"/>';
    h += '<rect x="' + x(v[1]) + '" y="14" width="' + (x(v[3]) - x(v[1])) + '" height="36" fill="#f6d79a" stroke="#7a4a12" stroke-width="3"/><line x1="' + x(v[2]) + '" y1="14" x2="' + x(v[2]) + '" y2="50" stroke="#e0452b" stroke-width="4"/>';
    for (t = 0; t < 5; t++) h += '<line x1="' + x(v[t]) + '" y1="50" x2="' + x(v[t]) + '" y2="66" stroke="#7a4a12" stroke-width="1" stroke-dasharray="3 3"/>';
    return '<div style="text-align:center" data-box="' + v.join(',') + '">' + h + '</svg></div>'; };
  /* ---- the mishnayos chart (scene mode, 2026-12-21, seat L-68): each boy's column holds one paper scroll (px-scroll) for each mishnah
     he learned this month. He evens the columns out by moving scrolls (the mean), lines the columns up shortest to tallest and taps
     the middle one (the median), taps a column with the number that shows up most (the mode), taps the tallest and the shortest and
     types how far apart they are (the range), and taps the column far from all the others (the outlier). ---- */
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var ASP = 620 / 1100, SCROLL = '/pics/px-scroll.webp', NAMES = ['Avi', 'Eli', 'Tzvi', 'Moshe', 'Shuey', 'Yossi', 'Dovi'];
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  /* cols: [{ v, name, on, dim }]; top: tallest value to fit; note */
  var chart = function (cols, top, note) { var el = $('#pvspots'); if (!el) return; var n = cols.length, cw = 88 / n, step = 62 / Math.max(top, 8), ih = step / .62, iw = Math.min(cw * .8, ih * ASP * 749 / 800), h = '';
    h += '<div style="position:absolute;left:2%;top:2%;width:96%;height:96%;border-radius:18px;background:rgba(255,250,235,.9);pointer-events:none"></div>';
    h += '<div style="position:absolute;left:4%;width:92%;top:80%;border-top:4px solid #5a3a1a;pointer-events:none"></div>';
    cols.forEach(function (c, i) { var x = 6 + cw * (i + .5);
      h += '<button class="pv-col' + (c.on ? ' on' : '') + (c.dim ? ' dim' : '') + '" data-col="' + i + '" style="left:' + (x - cw * .45) + '%;width:' + (cw * .9) + '%;top:' + (78 - step * Math.max(c.v, 1) - ih * .6) + '%;height:' + (step * Math.max(c.v, 1) + ih * .6 + 2) + '%" aria-label="' + c.name + ', ' + c.v + '"></button>';
      for (var j = 0; j < c.v; j++) h += '<img src="' + SCROLL + '" alt="" style="position:absolute;left:' + (x - iw / 2) + '%;top:' + (80 - step * (j + 1) - ih * .38) + '%;width:' + iw + '%;pointer-events:none' + (c.dim ? ';opacity:.45' : '') + '">';
      h += '<div class="pv-vlab" style="left:' + x + '%;top:' + (78 - step * c.v - ih * .75) + '%">' + c.v + '</div>';
      h += '<div class="pv-vlab" style="left:' + x + '%;top:85%;background:#fff6dc">' + c.name + '</div>'; });
    if (note) h += '<div class="pv-vlab big" style="left:50%;top:94%">' + note + '</div>';
    el.innerHTML = h; };
  var named = function (a) { var nm = mix(NAMES).slice(0, a.length); return a.map(function (v, i) { return { v: v, name: nm[i] }; }); };
  /* the act. mode: 'even' (mean), 'order' (median), 'most' (mode), 'far' (range), 'out' (outlier) */
  var chartAct = function (mode) { var a, cols, top, ans, it = { kind: 'chart', act: true, drawn: 1, mode: mode };
    if (mode === 'even') { for (;;) { var s = meanSet(R(4, 5)); a = s.a; if (Math.max.apply(null, a) <= 12 && Math.min.apply(null, a) >= 1 && new Set(a).size > 1) break; }
      ans = s.m; it.say = 'Even out the columns. How many each?'; it.show = tell('Tap a column to take a scroll. Tap another to give it.');
      it.why = 'All together: ' + sum(a) + '. Shared by ' + a.length + ': ' + sum(a) + ' ÷ ' + a.length + ' = <b>' + ans + '</b> each. That is the mean.'; }
    else if (mode === 'order') { for (;;) { a = []; var n = [5, 7][R(0, 1)]; while (a.length < n) { var v = R(1, 12); if (a.indexOf(v) < 0) a.push(v); } if (srt(a)[(n - 1) / 2] !== a[(n - 1) / 2]) break; }
      ans = med(a); it.say = 'Find the median.'; it.show = tell('Tap the columns from shortest to tallest. Then tap the middle one.');
      it.why = 'In order: ' + srt(a).join(', ') + '. The middle one: <b>' + ans + '</b>.'; }
    else if (mode === 'most') { for (;;) { a = []; var n2 = R(6, 7); for (var i = 0; i < n2; i++) a.push(R(2, 12)); var c = {}; a.forEach(function (v) { c[v] = (c[v] || 0) + 1; });
        var tp = Math.max.apply(null, Object.keys(c).map(function (k) { return c[k]; })), ms = Object.keys(c).filter(function (k) { return c[k] === tp; }); if (tp >= 2 && ms.length === 1) { ans = +ms[0]; it.times = tp; break; } }
      it.say = 'Find the mode. Tap a column with it.'; it.show = tell('The mode is the number that shows up most.');
      it.why = ans + ' shows up ' + it.times + ' times, more than any other: <b>' + ans + '</b>.'; }
    else if (mode === 'far') { for (;;) { a = []; var n3 = R(5, 6); for (var i3 = 0; i3 < n3; i3++) a.push(R(1, 12)); var hi = Math.max.apply(null, a), lo = Math.min.apply(null, a);
        if (hi - lo >= 3 && a.filter(function (v) { return v === hi; }).length === 1 && a.filter(function (v) { return v === lo; }).length === 1) break; }
      ans = Math.max.apply(null, a) - Math.min.apply(null, a); it.say = 'Find the range.'; it.show = tell('Tap the tallest and the shortest. Then type how far apart.');
      it.why = 'Tallest − shortest: ' + Math.max.apply(null, a) + ' − ' + Math.min.apply(null, a) + ' = <b>' + ans + '</b>.'; }
    else { for (;;) { a = []; for (var i4 = 0; i4 < 5; i4++) a.push(R(6, 9)); var h4 = Math.max.apply(null, a), l4 = Math.min.apply(null, a), d4 = h4 - l4; if (d4 < 1) continue;
        var dn = l4 - 3 * d4 - 1 >= 1 && R(0, 1), o = dn ? R(1, l4 - 3 * d4 - 1) : h4 + 3 * d4 + R(1, 3); a.splice(R(0, 5), 0, o); ans = o; it.lo = l4; it.hi = h4; break; }
      it.say = 'Find the outlier. Tap it.'; it.show = tell('An outlier is far from all the others.');
      it.why = 'The others are ' + it.lo + ' to ' + it.hi + '. <b>' + ans + '</b> is far from all of them.'; }
    cols = named(a); top = Math.max(12, Math.max.apply(null, a)); it.a = a; it.ans = ans; it.n = String(ans); it.short = mode + ' ' + a.join(','); it.pay = mode === 'even' ? ans + ' each!' : ans + '!';
    it.draw = function (sc, head, finish) { var cs = cols.map(function (c) { return { v: c.v, name: c.name }; }), held = -1, line = [], picks = [], typed = '', phase = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="cbt">' + (mode === 'even' ? '<button class="trade" id="ck">Check</button>' : '') + '</div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var info = function (t) { $('#rl').textContent = t; };
      var paint = function (note) { chart(cs, top, note); $$('[data-col]').forEach(function (b) { b.onclick = function () { tap(+b.dataset.col); }; }); };
      var keypad = function () { var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-ck="' + (d % 10) + '">' + (d % 10) + '</button>';
        $('#cbt').innerHTML = keys + '<button class="trade pv-key" id="ckb">⌫</button><button class="trade" id="ckk">Check</button>';
        $$('[data-ck]').forEach(function (b) { b.onclick = function () { if (typed.length < 2) { typed += b.dataset.ck; info('Range: ' + typed); } }; });
        $('#ckb').onclick = function () { typed = typed.slice(0, -1); info('Range: ' + (typed || '?')); };
        $('#ckk').onclick = function () { if (!typed) { PV.info('Type the range first.'); return; } var v = +typed; finish(v === ans, String(v), $('#ckk'), v === ans ? it.why : v + ' is not it. ' + it.why); }; };
      var tap = function (i) { STAGE.tone([[500 + i * 30, .04, .08, 'sine']]);
        if (mode === 'even') { if (held < 0) { if (cs[i].v < 1) return; held = i; cs[i].on = true; info(cs[i].name + ': take 1. Now tap who gets it.'); }
          else if (held === i) { cs[i].on = false; held = -1; info('Put back.'); }
          else { cs[held].v--; cs[held].on = false; cs[i].v++; info(cs[held].name + ' gave 1 to ' + cs[i].name + '.'); held = -1; } paint(); return; }
        if (mode === 'order') { if (phase === 0) { var rest = cs.filter(function (c) { return !c.dim; }), lo = Math.min.apply(null, rest.map(function (c) { return c.v; }));
            if (cs[i].dim) return; if (cs[i].v !== lo) { PV.info('Not yet. Find the shortest one left.'); return; }
            line.push(cs[i]); cs[i].dim = true; if (line.length === cs.length) { cs = line.map(function (c) { return { v: c.v, name: c.name }; }); phase = 1; paint('Shortest to tallest'); info('Now tap the middle one.'); return; }
            paint(); info('In order: ' + line.map(function (c) { return c.v; }).join(', ')); return; }
          var mid = (cs.length - 1) / 2; finish(i === mid, String(cs[i].v), $('#rl'), i === mid ? it.why : cs[i].v + ' is not the middle one. ' + it.why); return; }
        if (mode === 'most') { finish(cs[i].v === ans, String(cs[i].v), $('#rl'), cs[i].v === ans ? it.why : cs[i].v + ' shows up ' + cs.filter(function (c) { return c.v === cs[i].v; }).length + (cs.filter(function (c) { return c.v === cs[i].v; }).length > 1 ? ' times. ' : ' time. ') + it.why); return; }
        if (mode === 'out') { finish(cs[i].v === ans, String(cs[i].v), $('#rl'), cs[i].v === ans ? it.why : cs[i].v + ' is close to the others. ' + it.why); return; }
        /* far: two taps, then the keypad */
        if (phase) return; if (picks.indexOf(i) >= 0) { picks.splice(picks.indexOf(i), 1); cs[i].on = false; paint(); return; }
        picks.push(i); cs[i].on = true; paint();
        if (picks.length === 2) { var vs = picks.map(function (k) { return cs[k].v; }), hi = Math.max.apply(null, it.a), lo2 = Math.min.apply(null, it.a);
          if (Math.max.apply(null, vs) !== hi || Math.min.apply(null, vs) !== lo2) { finish(false, vs.join(' and '), $('#rl'), 'Those are not the tallest and the shortest. ' + it.why); return; }
          phase = 1; info('Range: ?'); keypad(); } };
      if (mode === 'even') $('#ck').onclick = function () { var lv = cs.every(function (c) { return c.v === cs[0].v; });
        finish(lv, lv ? cs[0].v + ' each' : 'not even', $('#ck'), lv ? it.why : 'The columns are not even yet. ' + it.why); };
      paint(); info(mode === 'far' ? 'Tap two columns.' : ''); };
    it.auto = function (wrong) { var click = function (i) { var b = $('[data-col="' + i + '"]'); if (b) b.click(); }, vals = function () { return $$('[data-col]').map(function (b) { return +b.getAttribute('aria-label').split(', ')[1]; }); };
      if (mode === 'even') { if (wrong) { $('#ck').click(); return; } var guard = 0; while (guard++ < 80) { var v = vals(), hi = v.indexOf(Math.max.apply(null, v)), lo = v.indexOf(Math.min.apply(null, v)); if (v[hi] === v[lo]) break; click(hi); click(lo); }
        $('#ck').click(); return; }
      if (mode === 'order') { var s = srt(it.a); s.forEach(function (x) { var v3 = vals(); for (var k = 0; k < v3.length; k++) { var b = $('[data-col="' + k + '"]'); if (v3[k] === x && !b.classList.contains('dim')) { click(k); break; } } });
        var m = (it.a.length - 1) / 2; click(wrong ? m + 1 : m); return; }
      var v4 = vals();
      if (mode === 'most' || mode === 'out') { var idx = v4.findIndex(function (x) { return wrong ? x !== ans : x === ans; }); click(idx); return; }
      var hiI = v4.indexOf(Math.max.apply(null, v4)), loI = v4.indexOf(Math.min.apply(null, v4));
      if (wrong) { var other = v4.findIndex(function (x, k) { return k !== hiI && k !== loI; }); click(hiI); click(other); return; }
      click(hiI); click(loI); String(ans).split('').forEach(function (d) { $('[data-ck="' + d + '"]').click(); }); $('#ckk').click(); };
    return it; };
  var LEVELS = [
    { name: 'Level 1: even them out', n: 2, gen: function (k) { return [function () { return chartAct('even'); }, I.mean][k](); } },
    { name: 'Level 2: the middle', n: 2, gen: function (k) { return [function () { return chartAct('order'); }, function () { return I.median(true); }][k](); } },
    { name: 'Level 3: most, and the box plot', n: 2, gen: function (k) { return [function () { return chartAct('most'); }, I.box][k](); } }
  ];
  var checkSet = function () { return [chartAct('even'), chartAct('order'), chartAct('most'), chartAct('far'), chartAct('out'), I.box()]; };
  var S = [], bx = { stars: 1 };
  /* "Watch me" on the chart: each step { line, draw: function } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var C = function (vals, names, note, on) { return function () { chart(vals.map(function (v, i) { return { v: v, name: names[i], on: on && on.indexOf(i) >= 0 }; }), 12, note); }; };
  var N5 = ['Avi', 'Eli', 'Tzvi', 'Moshe', 'Shuey'];
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>cross off</em> from both ends.', [
      { draw: C([9, 3, 11, 6, 4], N5, '9, 3, 11, 6, 4'), line: 'The median is the middle. Order first.' },
      { draw: C([3, 4, 6, 9, 11], ['Eli', 'Shuey', 'Moshe', 'Avi', 'Tzvi'], '3, 4, 6, 9, 11'), line: 'Shortest to tallest: 3, 4, 6, 9, 11.' },
      { draw: C([3, 4, 6, 9, 11], ['Eli', 'Shuey', 'Moshe', 'Avi', 'Tzvi'], 'Cross off 3 and 11. Then 4 and 9.', [0, 4]), line: 'Cross off one from each end. Again.' },
      { draw: C([3, 4, 6, 9, 11], ['Eli', 'Shuey', 'Moshe', 'Avi', 'Tzvi'], 'The median is 6', [2]), line: 'One is left in the middle: 6.' }],
    function () { return chartAct('order'); }, 'Shortest first. Then the middle one.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('One number for the <em>whole</em> chart?') + '<p class="hline">Each scroll is one mishnah learned this month.</p>');
    C([7, 12, 9, 7, 5], N5)(); PV.next('Let\'s find it');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 42, max: 2, say: 'Warm-up! Add them.', show: B('8 + 11 + 6 + 17 = ' + Q), short: '8 + 11 + 6 + 17', why: '8 + 11 = 19. 19 + 6 = 25. 25 + 17 = <b>42</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6.5, max: 2, dec: true, say: 'Warm-up! What is halfway from 6 to 7?', show: B('6 . . . ' + Q + ' . . . 7'), short: 'halfway 6, 7', why: '(6 + 7) ÷ 2 = <b>6.5</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the mean', run: function (sc) {
    demo(sc, 'The mean <em>evens</em> them out.', [
      { draw: C([7, 12, 9, 7, 5], N5, '7, 12, 9, 7, 5'), line: 'Five boys. Not the same.' },
      { draw: C([8, 10, 8, 8, 6], N5, 'Tall ones give to short ones', [1, 2]), line: 'The tall columns give scrolls to the short ones.' },
      { draw: C([8, 8, 8, 8, 8], N5, '8 each'), line: 'Now all are the same: 8 each.' },
      { draw: C([8, 8, 8, 8, 8], N5, '40 ÷ 5 = 8'), line: 'Or add them all: 40. Divide by 5 boys: 8.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Take from the tallest. Give to the shortest.', false]; PV.ask(sc, chartAct('even'), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: the median', run: function (sc) {
    demo(sc, 'The median is the <em>middle</em>, in order.', [
      { draw: C([7, 12, 9, 7, 5], N5, 'Not in order'), line: 'The middle column is 9. But they are not in order.' },
      { draw: C([5, 7, 7, 9, 12], ['Shuey', 'Avi', 'Moshe', 'Tzvi', 'Eli'], '5, 7, 7, 9, 12'), line: 'Line them up, shortest to tallest.' },
      { draw: C([5, 7, 7, 9, 12], ['Shuey', 'Avi', 'Moshe', 'Tzvi', 'Eli'], 'The median is 7', [2]), line: 'The middle one is 7. Not 9!' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Put them in order first.', true];
    PV.ask(sc, { kind: 'who', say: 'Find the median. Who\'s right?', show: list([2, 9, 4, 8, 5]),
      opts: [{ name: 'Avrumi', say: 'The middle one is 4', pic: PIC.avrumi }, { name: 'Tzvi', say: '2, 4, 5, 8, 9. It is 5', pic: PIC.tzvi }, { name: 'Binyamin', say: '9 − 2 = 7', pic: PIC.binyamin }], right: 1,
      why: 'In order: 2, 4, 5, 8, 9. The middle: <b>5</b>. Avrumi did not order them. Binyamin found the range.', pay: 'Tzvi put them in order!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Shortest first. Then the middle one.', false]; PV.ask(sc, chartAct('order'), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: mode, range, outlier', run: function (sc) {
    demo(sc, 'Mode, range and <em>outlier</em>.', [
      { draw: C([8, 9, 9, 10, 11], ['Shuey', 'Avi', 'Moshe', 'Tzvi', 'Eli'], 'Mode: 9', [1, 2]), line: 'The mode shows up most. 9 shows up twice.' },
      { draw: C([8, 9, 9, 10, 11], ['Shuey', 'Avi', 'Moshe', 'Tzvi', 'Eli'], 'Range: 11 − 8 = 3', [0, 4]), line: 'The range: tallest take away shortest. 11 − 8 = 3.' },
      { draw: C([8, 9, 9, 10, 11, 1], ['Shuey', 'Avi', 'Moshe', 'Tzvi', 'Eli', 'Dovi'], 'Outlier: 1', [5]), line: 'Dovi was sick: 1. Far from all the others. An outlier.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the tallest and the shortest. Take away.', false]; PV.ask(sc, chartAct('far'), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which column is far from all the rest?', false]; PV.ask(sc, chartAct('out'), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: the box plot', run: function (sc) {
    var bp = function (note) { return function () { var el = $('#pvspots'); if (el) el.innerHTML = '<div style="position:absolute;left:2%;top:2%;width:96%;height:96%;border-radius:18px;background:rgba(255,250,235,.92);pointer-events:none"></div><div style="position:absolute;left:8%;top:14%;width:84%">' +
      boxplot([2, 6, 9, 12, 18]).replace('width="320" height="96"', 'width="100%"') + '</div><div class="pv-vlab big" style="left:50%;top:88%">' + note + '</div>'; }; };
    demo(sc, 'A box plot shows <em>five</em> numbers.', [
      { draw: bp('Ends: 2 and 18'), line: 'The two ends: the smallest, 2, and the biggest, 18.' },
      { draw: bp('Red line: the median, 9'), line: 'The red line is the median: 9.' },
      { draw: bp('The box: 6 to 12'), line: 'The box goes from 6 to 12. The middle half is in it.' }]);
  } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find each line on the number line.', true]; PV.ask(sc, I.box(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Mean: even out. Median: the middle.', pic: PIC.scene, alt: PIC.alt, title: 'The mishnayos chart', home: 'Ask 5 people how many brothers they have. Find the median.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.STAT.L07.01', lv: 'SD' }, shufPicks: true, id: 'g6-stat7', skill: 'I can find the mean, median, mode and range, and read a box plot.', builds: 'Level 4: mode and median on a line plot', grower: { label: 'Charts read', slots: 24 }, reteach: reteach, screens: S }); });
})();
