/* v2/app/games/market/corner.js: THE CORNER (Games 2.0 slice, seat G-MARKET, session_016N866rhmc2oJoKqatpmZEA, 2026-12-24).
   GAMES-2-REBUILD.md "Year-long mastery play": every level changes the PLAY, not only the questions. On the street between shops the
   road forks at a corner into 3 ways, each with a sign. Zeidy's list names the one he needs, in this shop's own skill, and HE STEERS the
   wagon to it: the skill is the move.
     K   (the ribbon shop)       three ribbons hang over the ways: "the LONGEST ribbon" / "the SHORTEST ribbon" (compare by looking)
     1   (the ribbon counter)    each ribbon lies on its cubes: "a ribbon 6 cubes long" (count the cubes, end to end)
     1   (the tower clock)       three clocks on posts: "the baker opens at 3:30" (read the hands)
     1   (the fruit stall)       three purses of pennies, nickels and dimes: "the purse with 35¢" (count the coins)
     1-2 (the sign-maker)        three shape signs: "the sign with 5 sides" (count the sides)
     2   (rulers, clock, coins)  a ruler under each ribbon (inches or centimeters), 5-minute clocks, purses with quarters
   Right way: the shortcut (the rest of the stretch is shorter) and sparks; wrong way: the long way round, and the banner says plainly
   what he picked and what Zeidy needs while the right sign glows (RULES 15: the world shows what was wrong). It is play, not a check:
   nothing here is scored for mastery; the errands at the shops stay the only judged answers.
   No clock while he thinks: the wagon slows when the corner comes into view and STOPS before it until he has picked a way himself
   (drive.js). An idle boy never passes a corner. The right sign is in a different way each time (never always the middle).
   Pictures only from the library (RULES 17): mkt-ribbon, mkt-cube, kabc-pic-clock-nohands, g2m-coin-*; code draws the sign board,
   the clock's hands, the ruler's marks and the shape (the math model), as game.js does. Used by drive.js (window.MKCORNER). */
(function () {
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var PIC = { ribbon: '/pics/mkt-ribbon.webp', cube: '/pics/mkt-cube.webp', clock: '/pics/kabc-pic-clock-nohands.webp',
    apple: '/pics/kabc-pic-apple.webp', pear: '/pics/kabc-pic-pear.webp', cup: '/pics/kabc-pic-milk.webp', pint: '/pics/px-milk.webp', quart: '/pics/px-pitcher.webp',
    p: '/pics/g2m-coin-penny.webp', n: '/pics/g2m-coin-nickel.webp', d: '/pics/g2m-coin-dime.webp', q: '/pics/g2m-coin-quarter.webp' };
  var IMG = {}; Object.keys(PIC).forEach(function (k) { var i = new Image(); i.src = PIC[k]; IMG[k] = i; });
  var CV = { p: 1, n: 5, d: 10, q: 25 };
  var SHAPE = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon' };
  var T = function (h, m) { return h + ':' + ('0' + m).slice(-2); };
  var lastRight = -1;
  /* which corner each shop has (by level id); shops with none keep the plain street */
  var BY = { 'k-long': 'longest', 'c-meas': 'cubes', 'm2-inch': 'inch', 'm2-cm': 'cm', 'c-clock': 'clock', 'm2-clock': 'clock5', 'k1-final': 'clock', 'm2-final': 'clock5',
    'c-coins': 'coins', 'm2-coins': 'coinsq', 'm2-change': 'coinsq', 'c-shapes': 'shapes', 'm2-shapes': 'shapes',
    'k-where': 'where', 'c-graph': 'pgraph', 'm2-graph': 'bgraph', 'm2-cap': 'cups' };
  var LEVEL = { longest: 'K', where: 'K', cubes: '1', clock: '1', coins: '1', shapes: '1', pgraph: '1', inch: '2', cm: '2', clock5: '2', coinsq: '2', bgraph: '2', cups: '2' };
  var JV = { cup: 1, pint: 2, quart: 4 };
  /* place the right answer in a way different from last time; the others in the other two */
  function lanes(right, wrong) { var r; do { r = rnd(0, 2); } while (r === lastRight); lastRight = r;
    var o = [null, null, null]; o[r] = right; var w = shuf(wrong), j = 0; for (var i = 0; i < 3; i++) if (!o[i]) o[i] = w[j++]; return { opts: o, right: r }; }
  function three(lo, hi, gapMin) { var a = []; while (a.length < 3) { var v = rnd(lo, hi); if (a.every(function (x) { return Math.abs(x - v) >= (gapMin || 1); })) a.push(v); } return a; }
  function coinsFor(total, set, most) {   /* a purse that makes total from the coins of this grade, biggest first with some variety; few enough coins to see each one */
    for (var tries = 0; tries < 40; tries++) { var left = total, out = [];
      set.forEach(function (c, i) { var most = Math.floor(left / CV[c]); var n = i === set.length - 1 ? most : rnd(Math.max(0, most - 1), most); for (var k = 0; k < n; k++) out.push(c); left -= n * CV[c]; });
      if (!left && out.length <= (most || 6) && out.length >= 2) return out; }
    return null; }
  function make(levelId) {
    var kind = BY[levelId]; if (!kind) return null;
    var c = { kind: kind, level: LEVEL[kind] };
    if (kind === 'longest') {
      var L = three(3, 9, 2), most = Math.random() < 0.6, best = most ? Math.max.apply(null, L) : Math.min.apply(null, L);
      var p = lanes(best, L.filter(function (x) { return x !== best; }));
      c.opts = p.opts.map(function (n) { return { len: n }; }); c.right = p.right;
      c.ask = 'Zeidy needs the ' + (most ? 'LONGEST' : 'SHORTEST') + ' ribbon. Steer to it!';
      c.why = function (i) { return 'That ribbon is ' + (most ? 'shorter' : 'longer') + '. Look: the glowing one is the ' + (most ? 'longest' : 'shortest') + '.'; };
      c.yes = most ? 'The longest ribbon! Zeidy\'s way!' : 'The shortest ribbon! Zeidy\'s way!';
    } else if (kind === 'cubes' || kind === 'inch' || kind === 'cm') {
      var n = rnd(kind === 'cubes' ? 3 : 3, kind === 'cubes' ? 8 : 9), w = shuf([n - 2, n - 1, n + 1, n + 2].filter(function (x) { return x >= 2 && x <= (kind === 'cubes' ? 9 : 10); })).slice(0, 2);
      var q = lanes(n, w), u = kind === 'cubes' ? ' cubes' : kind === 'inch' ? ' inches' : ' centimeters';
      c.opts = q.opts.map(function (v) { return { len: v, ruler: kind !== 'cubes', unit: kind === 'cm' ? 'cm' : kind === 'inch' ? 'in' : '' }; }); c.right = q.right;
      c.ask = 'Zeidy needs a ribbon ' + n + u + ' long. Steer to it!';
      c.why = function (i) { return 'That ribbon is ' + c.opts[i].len + u + ' long. Zeidy needs ' + n + u + '.'; };
      c.yes = n + u + '! Just right!';
    } else if (kind === 'clock' || kind === 'clock5') {
      var h = rnd(1, 12), m = kind === 'clock' ? (Math.random() < 0.5 ? 0 : 30) : rnd(1, 11) * 5;
      var near = function (x) { return (x + 10) % 12 + 1; };   /* x -> x-1 on the dial (1 -> 12) */
      var wr = kind === 'clock' ? [{ h: h % 12 + 1, m: m }, { h: near(h), m: m }, { h: h, m: 30 - m }] : [{ h: h % 12 + 1, m: m }, { h: h, m: (m + 30) % 60 }, { h: near(h), m: m }];
      wr = shuf(wr).slice(0, 2); if (wr[0].h === wr[1].h && wr[0].m === wr[1].m) wr[1] = { h: near(near(h)), m: m };
      var r2 = lanes({ h: h, m: m }, wr); c.opts = r2.opts; c.right = r2.right;
      var who = ['the baker', 'the fish shop', 'the bookstore', 'the shoemaker'][rnd(0, 3)];
      c.ask = 'Zeidy says ' + who + ' opens at ' + T(h, m) + '. Steer to that clock!';
      c.why = function (i) { return 'That clock says ' + T(c.opts[i].h, c.opts[i].m) + '. ' + who.charAt(0).toUpperCase() + who.slice(1) + ' opens at ' + T(h, m) + '.'; };
      c.yes = T(h, m) + '! You read the clock!';
    } else if (kind === 'coins' || kind === 'coinsq') {
      var set = kind === 'coins' ? ['d', 'n', 'p'] : ['q', 'd', 'n', 'p'], tot, purse, ws = [];
      for (var t2 = 0; t2 < 60 && (!purse || ws.length < 2); t2++) { tot = kind === 'coins' ? rnd(4, 9) * 5 + (Math.random() < 0.3 ? rnd(1, 3) : 0) : rnd(6, 18) * 5;
        var mostC = kind === 'coins' ? 6 : 5; purse = coinsFor(tot, set, mostC); ws = [];
        if (purse) shuf(kind === 'coins' ? [-10, -5, 5, 10, -1, 1] : [-25, -10, -5, 5, 10, 25]).some(function (d) { var v = tot + d; if (v < 3) return false; var pp = coinsFor(v, set, mostC); if (pp) ws.push({ coins: pp, v: v }); return ws.length >= 2; }); }
      var r3 = lanes({ coins: purse, v: tot }, ws); c.opts = r3.opts; c.right = r3.right;
      c.ask = 'Zeidy\'s purse has ' + tot + '¢ in it. Steer to that purse!';
      c.why = function (i) { return 'That purse has ' + c.opts[i].v + '¢. Zeidy\'s purse has ' + tot + '¢.'; };
      c.yes = tot + '¢! You counted it right!';
    } else if (kind === 'shapes') {
      var s = rnd(3, 6), others = shuf([3, 4, 5, 6].filter(function (x) { return x !== s; })).slice(0, 2), r4 = lanes(s, others);
      c.opts = r4.opts.map(function (v) { return { sides: v }; }); c.right = r4.right;
      c.ask = 'Zeidy needs the sign with ' + s + ' sides. Steer to it!';
      c.why = function (i) { return 'That sign has ' + c.opts[i].sides + ' sides. Zeidy needs ' + s + ' sides.'; };
      c.yes = s + ' sides: a ' + SHAPE[s] + '! Zeidy\'s way!';
    }
    else if (kind === 'where') {   /* K: where is it? the pear above / below / beside / between the apples (the lesson's own words) */
      var W = ['above', 'below', 'beside', 'between'], wd = W[rnd(0, 3)], r5 = lanes(wd, shuf(W.filter(function (x) { return x !== wd; })).slice(0, 2));
      c.opts = r5.opts.map(function (x) { return { where: x }; }); c.right = r5.right;
      c.ask = 'Bubby wants the pear ' + wd.toUpperCase() + (wd === 'between' ? ' the apples' : ' the apple') + '. Steer to it!';
      c.why = function (i) { var x = c.opts[i].where; return 'There the pear is ' + x + (x === 'between' ? ' the apples' : ' the apple') + '. Bubby wants it ' + wd + '.'; };
      c.yes = 'The pear is ' + wd + (wd === 'between' ? ' the apples!' : ' the apple!');
    } else if (kind === 'pgraph' || kind === 'bgraph') {   /* a picture graph row of fruit (Grade 1) or a bar on a scale (Grade 2): which one shows N? */
      var FR = ['apple', 'pear'], fr = FR[rnd(0, 1)], N = three(2, kind === 'pgraph' ? 7 : 9, 1), want = N[rnd(0, 2)], r6 = lanes(want, N.filter(function (x) { return x !== want; }));
      c.opts = r6.opts.map(function (v) { return { n: v, fruit: fr, bar: kind === 'bgraph' }; }); c.right = r6.right;
      c.ask = 'Zeidy sold ' + want + ' ' + fr + 's. Steer to the ' + (kind === 'pgraph' ? 'row' : 'bar') + ' that shows ' + want + '!';
      c.why = function (i) { return 'That ' + (kind === 'pgraph' ? 'row' : 'bar') + ' shows ' + c.opts[i].n + '. Zeidy sold ' + want + '.'; };
      c.yes = want + ' ' + fr + 's! You read the graph!';
    } else if (kind === 'cups') {   /* Grade 2: cups, pints, quarts. Which way has N cups of milk? */
      var SETS = { 2: [['pint'], ['cup', 'cup']], 3: [['pint', 'cup'], ['cup', 'cup', 'cup']], 4: [['quart'], ['pint', 'pint'], ['pint', 'cup', 'cup']], 5: [['quart', 'cup'], ['pint', 'pint', 'cup']], 6: [['quart', 'pint'], ['pint', 'pint', 'pint']] };
      var cn = rnd(2, 6), mk = function (v) { var o = SETS[v]; return { jugs: o[rnd(0, o.length - 1)], v: v }; };
      var others = shuf([2, 3, 4, 5, 6].filter(function (x) { return x !== cn && Math.abs(x - cn) <= 2; })).slice(0, 2);
      var r7 = lanes(mk(cn), others.map(mk)); c.opts = r7.opts; c.right = r7.right;
      c.ask = 'Zeidy needs ' + cn + ' cups of milk. Steer to the way that has ' + cn + ' cups!';
      c.why = function (i) { return 'That way has ' + c.opts[i].v + ' cups. Zeidy needs ' + cn + '. (1 pint = 2 cups, 1 quart = 4 cups.)'; };
      c.yes = cn + ' cups! Just enough milk!';
    }
    return c;
  }
  /* ---------- drawing one sign board (x, y = the middle of the board; w, h = its size) ---------- */
  function rr(cx, x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
  function img(cx, k, x, y, w, h) { var i = IMG[k]; if (i && i.complete && i.naturalWidth) cx.drawImage(i, x, y, w, h); }
  function draw(cx, c, i, x, y, w, h, st) {
    var o = c.opts[i], x0 = x - w / 2, y0 = y - h / 2;
    cx.save();
    if (st.glow) { cx.shadowColor = 'rgba(255,214,90,1)'; cx.shadowBlur = 26; }
    cx.fillStyle = st.dim ? 'rgba(255,246,224,0.55)' : '#fff6e0'; rr(cx, x0, y0, w, h, Math.min(14, h * 0.18)); cx.fill(); cx.shadowBlur = 0;
    cx.lineWidth = st.glow ? 6 : st.mine ? 5 : 3; cx.strokeStyle = st.glow ? '#f5b400' : st.mine ? '#2f7fd6' : '#7a4a1e'; cx.stroke();
    var pad = h * 0.12;
    if (c.kind === 'longest' || c.kind === 'cubes' || c.kind === 'inch' || c.kind === 'cm') {
      var max = c.kind === 'longest' ? 9 : c.kind === 'cubes' ? 9 : 10, unit = (w - 2 * pad) / max, rx = x0 + pad, rh = c.kind === 'longest' ? h * 0.42 : h * 0.3;
      var ry = c.kind === 'longest' ? y - rh / 2 : y0 + pad;
      img(cx, 'ribbon', rx, ry, unit * o.len, rh);
      if (c.kind === 'longest') { cx.strokeStyle = '#7a4a1e'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(rx, y0 + pad * 0.6); cx.lineTo(rx, y0 + h - pad * 0.6); cx.stroke(); }   /* the ends line up at the start */
      if (c.kind === 'cubes') for (var k = 0; k < o.len; k++) img(cx, 'cube', rx + k * unit, ry + rh + 2, unit - 1, Math.min(unit - 1, h - rh - pad * 2 - 2));
      if (o.ruler) { var by = ry + rh + 3, bh = h - (by - y0) - pad * 0.5; cx.fillStyle = '#f4d58d'; cx.fillRect(rx, by, unit * max, bh); cx.strokeStyle = '#5a3a14'; cx.lineWidth = 1.5;
        cx.font = '700 ' + Math.max(10, Math.round(bh * 0.5)) + 'px system-ui, sans-serif'; cx.textAlign = 'center'; cx.fillStyle = '#3a2208';
        for (var t = 0; t <= max; t++) { var tx = rx + t * unit; cx.beginPath(); cx.moveTo(tx, by); cx.lineTo(tx, by + bh * 0.38); cx.stroke(); if (t % (unit < 14 ? 2 : 1) === 0) cx.fillText(String(t), tx, by + bh * 0.92); } }
    } else if (c.kind === 'clock' || c.kind === 'clock5') {
      var d = h - 2 * pad * 0.6, cxx = x, cyy = y; img(cx, 'clock', cxx - d / 2, cyy - d / 2, d, d);
      var hr = ((o.h % 12) + o.m / 60) * 30 * Math.PI / 180, mn = o.m * 6 * Math.PI / 180;
      cx.lineCap = 'round'; cx.strokeStyle = '#2e1d0e';
      cx.lineWidth = Math.max(3, d * 0.06); cx.beginPath(); cx.moveTo(cxx, cyy); cx.lineTo(cxx + Math.sin(hr) * d * 0.22, cyy - Math.cos(hr) * d * 0.22); cx.stroke();
      cx.lineWidth = Math.max(2, d * 0.035); cx.beginPath(); cx.moveTo(cxx, cyy); cx.lineTo(cxx + Math.sin(mn) * d * 0.36, cyy - Math.cos(mn) * d * 0.36); cx.stroke();
      cx.fillStyle = '#b86b00'; cx.beginPath(); cx.arc(cxx, cyy, Math.max(2, d * 0.03), 0, 6.283); cx.fill();
    } else if (c.kind === 'coins' || c.kind === 'coinsq') {
      var cs = o.coins, n2 = cs.length, cd = Math.min(h - 1.4 * pad, (w - 2 * pad) / Math.max(3, n2 * 0.92 + 0.08)), sx = x - (cd * 0.92 * (n2 - 1) + cd) / 2;
      cs.forEach(function (cc, j) { var s = cd * (cc === 'q' ? 1 : cc === 'n' ? 0.92 : cc === 'p' ? 0.84 : 0.78); img(cx, cc, sx + j * cd * 0.92 + (cd - s) / 2, y - s / 2, s, s); });
    } else if (c.kind === 'shapes') {
      var R = (h - 2 * pad) / 2, sd = o.sides, rot = sd === 4 ? Math.PI / 4 : -Math.PI / 2;
      cx.beginPath(); for (var v = 0; v < sd; v++) { var a = rot + v * 2 * Math.PI / sd, px = x + Math.cos(a) * R * (sd === 4 ? 1.15 : 1), py = y + Math.sin(a) * R * (sd === 4 ? 1.15 : 1); if (v) cx.lineTo(px, py); else cx.moveTo(px, py); }
      cx.closePath(); cx.fillStyle = '#c98a3e'; cx.fill(); cx.lineWidth = 3; cx.strokeStyle = '#5a3a14'; cx.stroke();
    }
    else if (c.kind === 'where') {   /* the apple in the middle; the pear where this sign says */
      var u2 = (h - pad) * (o.where === 'above' || o.where === 'below' ? 0.5 : 0.7), ax = x - u2 / 2, ay = y - u2 / 2, pear = function (px, py) { img(cx, 'pear', px, py, u2, u2); }, apple = function (px, py) { img(cx, 'apple', px, py, u2, u2); };
      if (o.where === 'above') { apple(ax, ay + u2 / 2); pear(ax, ay - u2 / 2); }
      else if (o.where === 'below') { apple(ax, ay - u2 / 2); pear(ax, ay + u2 / 2); }
      else if (o.where === 'beside') { apple(ax - u2 * 0.6, ay); pear(ax + u2 * 0.6, ay); }
      else { apple(ax - u2 * 1.15, ay); pear(ax, ay); apple(ax + u2 * 1.15, ay); }
    } else if (c.kind === 'pgraph') {   /* a picture-graph row: N fruit, one per box, from the left */
      var cell = Math.min((w - 2 * pad) / 7, h - 2 * pad), gx = x0 + pad;
      cx.strokeStyle = 'rgba(122,74,30,.45)'; cx.lineWidth = 1; for (var q2 = 0; q2 < 7; q2++) { cx.strokeRect(gx + q2 * cell, y - cell / 2, cell, cell); if (q2 < o.n) img(cx, o.fruit, gx + q2 * cell + 2, y - cell / 2 + 2, cell - 4, cell - 4); }
    } else if (c.kind === 'bgraph') {   /* a bar on a 0-10 scale with its numbers (read across the top of the bar) */
      var sx2 = x0 + pad, sw = w - 2 * pad, top = y0 + pad * 0.6, bh2 = h * 0.3, unit2 = sw / 10;
      cx.fillStyle = '#e8743b'; cx.fillRect(sx2, top + 2, unit2 * o.n, bh2); cx.strokeStyle = '#5a3a14'; cx.lineWidth = 1.5; cx.strokeRect(sx2, top + 2, unit2 * o.n, bh2);
      cx.font = '800 ' + Math.max(12, Math.round(Math.min(h * 0.26, unit2 * 0.55))) + 'px system-ui, sans-serif'; cx.textAlign = 'center'; cx.fillStyle = '#3a2208';
      for (var t3 = 0; t3 <= 10; t3++) { var tx3 = sx2 + t3 * unit2; cx.strokeStyle = 'rgba(90,58,20,.35)'; cx.beginPath(); cx.moveTo(tx3, top); cx.lineTo(tx3, top + bh2 + 6); cx.stroke(); if (t3 % (unit2 < 14 ? 2 : 1) === 0) cx.fillText(String(t3), tx3, top + bh2 + h * 0.3); }
    } else if (c.kind === 'cups') {
      var js = o.jugs, jh = h - 2 * pad, jx = x - (js.length * jh * 0.8) / 2; js.forEach(function (j, q) { var s3 = jh * (j === 'quart' ? 1 : j === 'pint' ? 0.85 : 0.68); img(cx, j, jx + q * jh * 0.8, y + jh / 2 - s3, s3 * 0.8, s3); });
    }
    cx.restore();
  }
  window.MKCORNER = { make: make, draw: draw, BY: BY, kinds: function () { return Object.keys(LEVEL); } };
})();
