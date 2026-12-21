/* v2/app/g4-math/unit5.js: Grade 4 Math, change big units to small: multiply, then add (customary, metric and time)
   (program.json Level 4 "Change units (customary and metric)", MATH.MEAS.L05.01; 4.MD.A.1-2).
   I can change big units to small units: multiply, then add. Builds on g3-math/unit3 (open each bar: 1 gallon is 4 quarts).
   TEACH, PRACTICE, DEEPEN (seat L-45-MEAS, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks;
   The Last Cable Car (levels U3, U4, U5: change units, two parts, compare) does the practice.
   The world: the same shul kitchen as Grade 3 unit3 (art L23-UNITS: scene, ruler, pretzels, quart jar), and for hours and minutes the
   pocket watch of the Cable Car game (cc-watch-face). Every big unit is a bar with its picture.
   THE ONE MOVE (2 ft 5 in to inches): open ONE foot to see what it holds (12 inches); open all of them at once: 2 x 12 = 24 (multiply);
   then slide the 5 inches in: 24 + 5 = 29 (add). Each tap is one step of the move.
   Compare (3 kg or 2,800 g): change the big one to the small unit first (the same opening), then compare.
   The mistake taught head-on (in the check): Dovid wrote 2 and 5 side by side (25), as if a foot were 10 inches.
   Teach it again, another way (L.reteach): open the feet one at a time with the count (12, 24, 36), then add the inches. */
(function () {
  var R = PV.rnd, F = PV.fmt;
  var $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var RULER = '/pics/g3-unit-ruler.webp', BAG = '/pics/g3-unit-pretzels.webp', JAR = '/pics/g3-unit-quart.webp', WATCH = '/pics/cc-watch-face.webp';
  var LOOK = { wood: ['#e2b878', '#b98142', '#7a4a1c'], water: ['#9fd3f2', '#4f9fd6', '#1f5f8f'], bag: ['#f1d29a', '#c99a4f', '#7a5422'], time: ['#f4e3b0', '#d8b25a', '#7a5a1c'] };
  /* [big, bigs, small, smalls, fact, most big units, short big, short small, picture, look] */
  var U = { ft: ['foot', 'feet', 'inch', 'inches', 12, 6, 'ft', 'in', RULER, 'wood'], yd: ['yard', 'yards', 'foot', 'feet', 3, 6, 'yd', 'ft', RULER, 'wood'],
    lb: ['pound', 'pounds', 'ounce', 'ounces', 16, 5, 'lb', 'oz', BAG, 'bag'], hr: ['hour', 'hours', 'minute', 'minutes', 60, 5, 'hr', 'min', WATCH, 'time'],
    min: ['minute', 'minutes', 'second', 'seconds', 60, 5, 'min', 'sec', WATCH, 'time'], m: ['meter', 'meters', 'centimeter', 'centimeters', 100, 6, 'm', 'cm', RULER, 'wood'],
    kg: ['kilogram', 'kilograms', 'gram', 'grams', 1000, 5, 'kg', 'g', BAG, 'bag'], L: ['liter', 'liters', 'milliliter', 'milliliters', 1000, 5, 'L', 'mL', JAR, 'water'] };
  var full = function (u, a, b) { var x = U[u]; return a + ' ' + (a === 1 ? x[0] : x[1]) + (b ? ' ' + F(b) + ' ' + (b === 1 ? x[2] : x[3]) : ''); };
  var two = function (u, a, b) { return a + ' ' + U[u][6] + (b ? ' ' + b + ' ' + U[u][7] : ''); };
  var css = function () { if ($('#u5css')) return; var s = document.createElement('style'); s.id = 'u5css'; s.textContent =
    '.u5-back{position:absolute;left:3%;right:3%;top:22%;bottom:3%;background:rgba(255,250,238,.93);border:3px solid #b98a4e;border-radius:14px;box-shadow:0 4px 10px rgba(0,0,0,.25)}' +
    '.u5-bar{position:absolute;box-sizing:border-box;border-radius:7px;padding:0;display:flex;align-items:center;justify-content:center;overflow:hidden;border:2px solid var(--d);background:linear-gradient(180deg,var(--a),var(--b));font:900 clamp(11px,1.4vw,18px)/1 system-ui,sans-serif;color:#2a1a08}' +
    '.u5-bar.shut{background:#fffaf0}.u5-bar.shut img{height:86%;max-width:40%;object-fit:contain;margin-right:6px}.u5-bar.tap{cursor:pointer;box-shadow:0 0 0 3px #e08a00;animation:u5p 1.3s ease-in-out infinite}' +
    '.u5-bar .u5-c{flex:1 1 0;align-self:stretch;border-right:1.5px solid var(--d)}.u5-bar .u5-c:last-child{border-right:0}.u5-bar.new{animation:u5in .35s ease-out}' +
    '.u5-bar b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-shadow:0 0 3px #fff,0 0 2px #fff}' +
    '.u5-lab{position:absolute;transform:translateY(-50%);font:900 clamp(10px,1.3vw,16px)/1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:6px;padding:2px 5px;white-space:nowrap;pointer-events:none}' +
    '.u5-sum{position:absolute;left:50%;top:25%;transform:translateX(-50%);font:900 clamp(12px,1.7vw,21px)/1 system-ui,sans-serif;color:#fff;background:#2e7a3c;border-radius:9px;padding:4px 10px;white-space:nowrap}' +
    '@keyframes u5in{from{transform:scaleX(.2);opacity:0}to{transform:none;opacity:1}}@keyframes u5p{50%{box-shadow:0 0 0 3px #ffcf5a}}';
    document.head.appendChild(s); };
  var host = function () { if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: ['/pics/kabc-pic-apple.webp'] }, { n: 0, gone: {}, tap: '' }); css(); if ($('#pvsc')) $('#pvsc').classList.add('asking'); return $('#pvspots'); };
  /* a big units of u and b small units. o = { open: how many big bars are open, added: the small part is in, tap: 'one' | 'all' | 'add', sum, fresh } */
  var bars = function (u, a, b, o) { o = o || {}; var x = U[u], L = LOOK[x[9]], h = host(); if (!h.clientHeight && !o.later) { var o2 = Object.assign({}, o, { later: 1 }); requestAnimationFrame(function () { if (h.isConnected) bars(u, a, b, o2); }); }   /* the first screen: the frame is not measured yet; draw again next frame */
    var W = h.clientWidth || 600, H = h.clientHeight || 340, rows = a + (b ? 1 : 0);
    var top = H * (o.sum ? .4 : .34), bot = H * .94, gap = 6, rh = Math.min(46, Math.floor((bot - top - gap * (rows - 1)) / rows)), lx = W * .07, nar = W < 520, bx = W * (nar ? .08 : .2), bw = W * (nar ? .5 : .56), y0 = top + ((bot - top) - (rows * rh + gap * (rows - 1))) / 2;
    var out = '<div class="u5-back"></div>' + (o.sum ? '<span class="u5-sum">' + o.sum + '</span>' : ''), open = o.open || 0;
    for (var i = 0; i < a; i++) { var y = Math.round(y0 + i * (rh + gap)), st = 'left:' + bx + 'px;top:' + y + 'px;width:' + bw + 'px;height:' + rh + 'px;--a:' + L[0] + ';--b:' + L[1] + ';--d:' + L[2], tap = i === open && (o.tap === 'one' || o.tap === 'all');
      if (i < open) { out += '<span class="u5-bar' + (o.fresh != null && i >= o.fresh ? ' new' : '') + '" style="' + st + '">'; if (x[4] <= 16) for (var j = 0; j < x[4]; j++) out += '<span class="u5-c"></span>';
        out += '<b>' + F(x[4]) + ' ' + x[7] + '</b></span>'; }
      else out += '<' + (tap ? 'button' : 'span') + ' class="u5-bar shut' + (tap ? ' tap' : '') + '"' + (tap ? ' data-u5="' + o.tap + '" aria-label="open"' : '') + ' style="' + st + '"><img src="' + x[8] + '" alt="">1 ' + x[0] + '</' + (tap ? 'button' : 'span') + '>';
      if (tap) out += '<span class="u5-lab" style="left:' + (bx + bw + 8) + 'px;top:' + (y + rh / 2) + 'px">' + (o.tap === 'one' ? 'Tap: open 1 ' + x[0] : 'Tap: open all ' + a) + '</span>'; }
    if (b) { var yb = Math.round(y0 + a * (rh + gap)), wb = Math.max(rh * 1.4, bw * Math.min(1, b / x[4])), tb = o.tap === 'add';
      out += '<' + (tb ? 'button' : 'span') + ' class="u5-bar' + (tb ? ' tap' : '') + (o.added ? ' new' : '') + '"' + (tb ? ' data-u5="add" aria-label="add the ' + b + ' ' + x[3] + '"' : '') + ' style="left:' + bx + 'px;top:' + yb + 'px;width:' + wb + 'px;height:' + rh + 'px;--a:' + L[0] + ';--b:' + L[1] + ';--d:' + L[2] + (o.added ? '' : ';opacity:.75;border-style:dashed') + '"><b>' + b + ' ' + x[7] + '</b></' + (tb ? 'button' : 'span') + '>';
      if (tb) out += '<span class="u5-lab" style="left:' + (bx + wb + 8) + 'px;top:' + (yb + rh / 2) + 'px">Tap: add the ' + b + ' ' + x[7] + '</span>'; }
    out += '<span class="u5-lab" style="left:' + lx + 'px;top:' + (y0 - 16) + 'px">' + two(u, a, b) + '</span>';
    h.innerHTML = out; };
  var type = function (id, v) { String(v).split('').forEach(function (d) { $('#' + id + ' [data-k="' + d + '"]').click(); }); $('#' + id + ' [data-k="ck"]').click(); };
  /* the steps of the move on the bars: open one, open all (multiply), add the small part (add); then calls ready() */
  var opener = function (u, a, b, quiet, ready, sumOf) { var x = U[u], st = { open: 0, added: false };
    var line = function () { if (quiet) return '';
      if (!st.open) return 'Open 1 ' + x[0] + '. See what is inside.';
      if (st.open < a) return '1 ' + x[0] + ' = ' + F(x[4]) + ' ' + x[3] + '. Now open all ' + a + '.';
      if (b && !st.added) return a + ' × ' + F(x[4]) + ' = ' + F(a * x[4]) + '. Now add the ' + b + ' ' + x[7] + '.';
      return b ? F(a * x[4]) + ' + ' + b + '. Add them.' : a + ' × ' + F(x[4]) + '. Multiply.'; };
    var draw = function (fresh) { var tap = !st.open ? 'one' : st.open < a ? 'all' : b && !st.added ? 'add' : null;
      bars(u, a, b, { open: st.open, added: st.added, tap: tap, fresh: fresh, sum: sumOf ? sumOf(st) : null }); $('#rl').innerHTML = line();
      $$('[data-u5]').forEach(function (el) { el.onclick = function () { var k = el.dataset.u5, f0 = st.open;
        if (k === 'one') st.open = 1; else if (k === 'all') st.open = a; else st.added = true;
        STAGE.tone([[520 + (st.added ? 220 : st.open * 30), .05, .09, 'triangle']]); draw(k === 'add' ? null : f0);
        if (st.open >= a && (!b || st.added)) ready(); }; }); };
    if (a === 1 && !b) { st.open = 0; }
    draw(); return st; };
  var auto = function () { for (var t = 0; t < 4 && $('[data-u5]'); t++) $('[data-u5]').click(); };

  /* THE ACT: a big and b small, all to the small unit */
  var act = function (u, a, b, o) { o = o || {}; var x = U[u], n = a * x[4] + b;
    var it = { kind: 'scene', act: true, drawn: 1, n: n, say: o.say || full(u, a, b) + '. How many ' + x[3] + '?', short: o.short || two(u, a, b),
      why: o.why || (a + ' × ' + F(x[4]) + ' = ' + F(a * x[4]) + '.' + (b ? ' Then add ' + b + ': <b>' + F(n) + '</b> ' + x[3] + '.' : ' <b>' + F(n) + '</b> ' + x[3] + '.')) };
    it.draw = function (sc, head, finish, quiet) { var padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><p class="hline" id="u5q" style="font-size:24px;font-weight:800" hidden>How many ' + x[3] + ' in all?</p><div id="u5p" hidden></div>');
      var show = function () { bars(u, a, b, { open: a, added: true, fresh: 0, sum: two(u, a, b) + ' = ' + F(n) + ' ' + x[7] }); };
      PV.pad($('#u5p'), function (val, el) { if (!o.guide) show(); finish(val === n, val, el, it.why); }, 5);
      if (o.guide) opener(u, a, b, quiet, function () { if (padOn) return; padOn = true; $('#u5p').hidden = false; $('#u5q').hidden = false; });
      else { bars(u, a, b, {}); $('#rl').innerHTML = quiet ? '' : 'Multiply, then add.'; $('#u5p').hidden = false; $('#u5q').hidden = false; } };   /* the taps teach once (Watch me, Together, first try); after that he types and the bars open to show why (fresh review unit5: cut clicks) */
    it.auto = function (wrong) { auto(); type('u5p', wrong ? n + 1 : n); };
    return it; };
  /* COMPARE: a big units against s small units. Open the big one (change it to the small unit), type what it is, then tap <, = or > */
  var cmp = function (u, a, s, sw, o) { o = o || {}; var x = U[u], big = a * x[4], g = big > s ? '>' : big < s ? '<' : '=', la = two(u, a, 0), lb = F(s) + ' ' + x[7];
    var L1 = sw ? lb : la, L2 = sw ? la : lb, gn = sw ? (g === '>' ? '<' : g === '<' ? '>' : '=') : g, sg = { '<': '&lt;', '>': '&gt;', '=': '=' };
    var F1 = sw ? F(s) + ' ' + x[3] : full(u, a, 0), F2 = sw ? full(u, a, 0) : F(s) + ' ' + x[3];
    var it = { kind: 'scene', act: true, drawn: 1, n: gn, say: o.say || 'Compare ' + F1 + ' and ' + F2 + '.', short: o.short || 'cmp ' + L1 + ' ' + L2,
      why: la + ' = ' + F(big) + ' ' + x[7] + '. So <b>' + L1 + ' ' + sg[gn] + ' ' + L2 + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var stage = 0;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><p class="hline" id="u5q" style="font-size:24px;font-weight:800" hidden>' + full(u, a, 0) + ' = how many ' + x[3] + '?</p><div id="u5p" hidden></div>' +
        '<div id="u5g" hidden style="text-align:center"><p class="hline">Tap the sign.</p><p class="hline" style="font-size:24px;font-weight:800">' + L1 + ' &nbsp;?&nbsp; ' + L2 + '</p>' +
        ['<', '=', '>'].map(function (k) { return '<button class="trade" data-u5g="' + k + '" style="font-size:30px;padding:8px 26px;margin:0 6px">' + sg[k] + '</button>'; }).join('') + '</div>');
      var sum = function (st) { return 'Compare with ' + lb; };
      PV.pad($('#u5p'), function (val, el) { if (val !== big) { it.res = la + ' is ' + F(big) + ' ' + x[3] + ', not ' + F(val) + '.'; finish(false, val, el, it.why); return; }
        stage = 1; bars(u, a, 0, { open: a, fresh: 0, sum: la + ' = ' + F(big) + ' ' + x[7] }); $('#u5p').hidden = true; $('#u5q').hidden = true; $('#u5g').hidden = false; $('#rl').innerHTML = quiet ? '' : la + ' = ' + F(big) + ' ' + x[7] + '. Now compare.';
        $$('[data-u5g]').forEach(function (bt) { bt.onclick = function () { if (stage !== 1) return; stage = 2; finish(bt.dataset.u5g === gn, bt.dataset.u5g, bt, it.why); }; }); }, 5);
      if (o.guide) opener(u, a, 0, quiet, function () { $('#u5p').hidden = false; $('#u5q').hidden = false; }, sum);
      else { bars(u, a, 0, { sum: quiet ? null : sum() }); $('#rl').innerHTML = quiet ? '' : 'Change ' + full(u, a, 0) + ' to ' + x[3] + ' first.'; $('#u5p').hidden = false; $('#u5q').hidden = false; } };
    it.auto = function (wrong) { auto(); type('u5p', big); var k = wrong ? (gn === '=' ? '<' : '=') : gn; $('[data-u5g="' + k + '"]').click(); };
    return it; };

  /* makers: never a Watch me or Together amount; never the same amount twice in a row */
  var last = '', amt = function (us, withB) { var u, a, b, t = 0; do { u = PV.pick(us); var x = U[u]; a = R(2, x[5]); b = withB ? R(1, Math.min(x[4] - 1, x[4] > 100 ? 950 : 59)) : 0;
      if (x[4] >= 1000 && withB) b = R(1, 19) * 50; } while ((u + a + b === last || (u === 'ft' && a === 2 && b === 5) || (u === 'ft' && a === 3 && b === 7) || (u === 'hr' && a === 2 && b === 15) || (u === 'm' && a === 4 && b === 30) || (u === 'ft' && a === 3 && b === 4)) && ++t < 50); last = u + a + b; return [u, a, b]; };
  var I = {
    two: function (us) { var p = amt(us || ['ft', 'lb', 'hr', 'min', 'yd'], true); return act(p[0], p[1], p[2]); },
    met: function () { var p = amt(['m', 'kg', 'L'], !!R(0, 2)); return act(p[0], p[1], p[2]); },
    down: function () { var p = amt(['m', 'kg', 'L', 'hr', 'lb'], false); return act(p[0], p[1], 0); },
    cmp: function (us) { var u = PV.pick(us || ['ft', 'lb', 'hr', 'm', 'kg']), x = U[u], a = R(2, 5), big = a * x[4], k = R(0, 2), d = x[4] >= 100 ? R(1, 9) * (x[4] / 10) : R(1, Math.min(9, x[4] - 1));
      var s = k === 0 ? big : k === 1 ? big + d : big - d; if (u === 'ft' && k) s = a * 10 + R(1, 9);   /* near 10 × a: the "10 inches in a foot" trap (4 ft or 45 in) */
      if (u === 'kg' && a === 3 && s === 2800) s = 2900; if (u === 'ft' && a === 4 && s === 45) s = 46; return cmp(u, a, s, !!R(0, 1)); },
    dovid: function () { var a, b, t = 0; do { a = R(2, 4); b = R(2, 9); } while (('ft' + a + b === last || (a === 2 && b === 5) || (a === 3 && b === 7) || (a === 3 && b === 4)) && ++t < 50); last = 'ft' + a + b;
      return act('ft', a, b, { say: 'Dovid: ' + a + ' feet ' + b + ' inches = ' + a + b + ' inches. That is wrong. How many inches is it really?', short: two('ft', a, b),
      why: 'A foot is 12 inches, not 10. ' + a + ' × 12 = ' + a * 12 + '. ' + a * 12 + ' + ' + b + ' = <b>' + (a * 12 + b) + '</b> inches.' }); }
  };
  var LEVELS = [
    { name: 'Multiply, then add', n: 2, gen: function (k) { if (k) return I.two(); var p = amt(['ft'], true); return act(p[0], p[1], p[2], { guide: true }); } },
    { name: 'Meters, grams, liters', n: 2, gen: function (k) { return k ? I.down() : I.met(); } },
    { name: 'Which is more?', n: 2, gen: function (k) { return k ? I.two() : I.cmp(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.two(['ft']), I.met(), I.dovid(), I.cmp(), I.two(['hr', 'min', 'lb']), I.down()];
      ks = set.map(function (x) { return x.short; }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };

  /* Watch me on the bars: steps { u, a, b, open, added, sum, line } */
  var demo = function (sc, title, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; bars(s.u, s.a, s.b, s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1600); };
    setTimeout(step, 400); };

  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: change big units to small. <em>Multiply, then add.</em>') + '<p class="hline">The tablecloth list says inches. The table is in feet.</p>');
    bars('ft', 3, 4, { open: 3, added: true, sum: '3 ft 4 in = 40 in' }); PV.next('Let\'s start');
  } });
  /* warm-up: Grade 3 unit3, one unit at a time */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, max: 2, say: 'Warm-up. 3 yards. How many feet?', short: '3 yd', keepDraw: function () { bars('yd', 3, 0, {}); },
      why: '1 yard = 3 feet. 3 × 3 = <b>9</b> feet.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: multiply, then add', run: function (sc) {
    demo(sc, 'Watch me: <em>2 ft 5 in</em>. How many inches?', [
      { u: 'ft', a: 2, b: 5, line: '2 feet and 5 inches.' },
      { u: 'ft', a: 2, b: 5, open: 1, line: 'I open 1 foot: 12 inches.' },
      { u: 'ft', a: 2, b: 5, open: 2, line: '2 feet: 2 × 12 = 24 inches.' },
      { u: 'ft', a: 2, b: 5, open: 2, added: true, line: 'Now add the 5: 24 + 5 = 29.' },
      { u: 'ft', a: 2, b: 5, open: 2, added: true, sum: '2 ft 5 in = 29 in', line: '<b>29 inches</b>. Not 25! A foot is 12 inches.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Open 1 foot. Open all. Then add.', false]; PV.ask(sc, act('ft', 3, 7, { guide: true }), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: more units', run: function (sc) {
    demo(sc, 'Watch me: <em>2 hr 15 min</em>. How many minutes?', [
      { u: 'hr', a: 2, b: 15, open: 1, line: '1 hour is 60 minutes.' },
      { u: 'hr', a: 2, b: 15, open: 2, line: '2 × 60 = 120 minutes.' },
      { u: 'hr', a: 2, b: 15, open: 2, added: true, sum: '2 hr 15 min = 135 min', line: '120 + 15 = <b>135 minutes</b>.' },
      { u: 'min', a: 1, b: 0, open: 1, line: 'More big units: 1 minute is 60 seconds.' },
      { u: 'lb', a: 1, b: 0, open: 1, line: '1 pound is 16 ounces.' },
      { u: 'L', a: 1, b: 0, open: 1, line: '1 liter is 1,000 milliliters.' },
      { u: 'kg', a: 1, b: 0, open: 1, line: '1 kilogram is 1,000 grams.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['1 meter is 100 centimeters. Multiply, then add.', false]; PV.ask(sc, act('m', 4, 30, { guide: true }), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: which is more?', run: function (sc) {
    demo(sc, 'Watch me: <em>3 kg</em> or <em>2,800 g</em>?', [
      { u: 'kg', a: 3, b: 0, sum: 'Compare with 2,800 g', line: 'Kilograms and grams. Change 3 kg to grams first.' },
      { u: 'kg', a: 3, b: 0, open: 3, sum: 'Compare with 2,800 g', line: '3 kg = 3 × 1,000 = 3,000 g.' },
      { u: 'kg', a: 3, b: 0, open: 3, sum: '3,000 g &gt; 2,800 g', line: '3,000 is more than 2,800. <b>3 kg is more</b>.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Change the feet to inches first.', false]; PV.ask(sc, cmp('ft', 4, 45, false, { guide: true }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Big to small: <em>multiply, then add</em>.', pic: U3.END ? U3.END.pic : '/pics/g3-kiddush-kitchen-wide.webp', alt: 'A shul kitchen with an empty wooden counter in front: a man fills an urn, two boys bring a water pitcher and a bag of pretzels', title: 'Ready for the kiddush', home: 'Measure a table in feet and inches. Change it to inches.' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: open the feet one at a time with the count (12, 24, 36), then add the inches. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s learn it again: <em>foot by foot</em>.') + '<ol class="demo" id="dmo"></ol>'); var k = 0;
    var steps = [{ open: 1, line: '1 foot: 12 inches.' }, { open: 2, line: '2 feet: 12 + 12 = 24.' }, { open: 3, line: '3 feet: 24 + 12 = 36.' },
      { open: 3, added: true, sum: '3 ft 4 in = 40 in', line: 'Add the 4 inches: 36 + 4 = <b>40</b>.' }];
    var one = function () { var s = steps[k++]; bars('ft', 3, 4, s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, ''));
      if (k < steps.length) PV.next('Next', one); else PV.next('Try again', function () { PV.ask(sc, I.two(['ft']), 'learn', function () { back(); }); }); };
    one();
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: U3.SCENE, reteach: reteach, grower: { label: 'Kiddush things', slots: 20 }, id: 'g4-unit5',
    game: { game: 'cable-car', skill: 'MATH.MEAS.L05.01', lv: 'U3,U4,U5' },
    skill: 'I can change big units to small units: multiply, then add.', builds: 'Grade 3: change units, one unit at a time', screens: S }); });
})();
