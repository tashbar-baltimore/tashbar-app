/* v2/app/g6-math/prob7.js: Level 6 Math, probability: simple and compound events (MATH.STAT.L08.02 on the map; 7.SP.C.5-8, Harcourt ch. 23).
   I can find the chance of an event as a fraction, and count the outcomes of two events. Builds on g6-math fdp7 (fractions).
   Story (scene mode, 2026-12-21): the games booth at the Chanukah fair. A bag of marbles (m2-cut-marble-bag; each marble he taps is
   cut from that picture), the prize spinner (m2-cut-spinner, its equal parts coloured on its plain face) and two dreidels
   (m2-cut-dreidel-big). We only count marbles, parts and sides: no playing for money (no gambling words).
   He picks out every marble that wins (red; not blue; red or yellow), so the chance is the winners ÷ all of them; he puts the
   spinner's chance on the line from impossible (0) to certain (1); he taps every pair of the two dreidels that wins on the board
   of all 16 pairs (4 × 4: two at once, multiply).
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows): no big moment, oops or mixed review.
   Model (traditional): chance = the ways it can happen ÷ all the ways, as a fraction; 0 impossible, 1/2 as likely as not, 1 certain;
   two events: every outcome of one goes with every outcome of the other, so multiply (the board shows all of them); about how
   many times = the number of tries × the chance.
   Kinds: marbles, spinline, pairs (his own acts, worked by docs/v2-all/program/l6-checks/chkl6d.js), pad (the number of outcomes,
   about how many), who.
   Mistake met head-on: chance of red found as red to blue (3/5 for 3 red and 5 blue), in the Who's right turn.
   Who's right? turn: Avrumi (vol7 Binyamin, quad7 Avrumi in another unit year). */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-fair-ground-bg.webp', alt: 'The school yard at dusk set up for the Chanukah fair: three empty booths, string lights and a stage with a menorah',
    bag: '/pics/m2-cut-marble-bag.webp', spinner: '/pics/m2-cut-spinner.webp', dreidel: '/pics/m2-cut-dreidel-big.webp',
    tickets: '/pics/m2-cut-ticket-pile.webp', ticketsAlt: 'A small pile of red prize tickets',
    avrumi: '/pics/core-c45-cast-avrumi.webp', dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var LET = ['נ', 'ג', 'ה', 'ש'], NM = ['nun', 'gimmel', 'hei', 'shin'];
  var KEY = '<p style="text-align:center;font-size:17px;margin:2px 0">נ nun · ג gimmel · ה hei · ש shin</p>';
  var COL = { red: '#d9473b', blue: '#2f6fc0', green: '#3a9a4a', yellow: '#e8b52b' };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = PV.rnd(0, i), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  var ASP = 619 / 1100;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var panel = '<div style="position:absolute;left:2%;top:3%;width:96%;height:94%;border-radius:18px;background:rgba(255,250,235,.72);pointer-events:none"></div>';
  var lab = function (x, y, t) { return '<div class="pv-vlab" style="left:' + x + '%;top:' + y + '%">' + t + '</div>'; };
  var host = function (h) { var e = $('#pvspots'); if (e) e.innerHTML = h; };

  /* ---- the bag of marbles: each marble is cut from the bag picture (centre x, y and radius in its 512 px) ---- */
  var MB = { red: [462, 376, 27], blue: [325, 383, 28], green: [202, 368, 26], yellow: [282, 350, 25] };
  var marble = function (c, x, y, w, attr, cls) { var m = MB[c], d = 2 * m[2], tag = attr ? 'button' : 'div';
    return '<' + tag + ' class="pv-mb' + (cls ? ' ' + cls : '') + '" ' + (attr || '') + ' aria-label="a ' + c + ' marble" style="left:' + (x - w / 2) + '%;top:' + (y - w / 2 / ASP) + '%;width:' + w + '%;height:' + w / ASP + '%">' +
      '<img src="' + PIC.bag + '" alt="" style="width:' + 51200 / d + '%;left:' + (-(m[0] - m[2]) * 100 / d) + '%;top:' + (-(m[1] - m[2]) * 100 / d) + '%"></' + tag + '>'; };
  /* o = { list: [colour...], on: {i: 1}, tap } : the bag at the left, the marbles in two rows at the right */
  var marbles = function (o) { var h = panel + '<img src="' + PIC.bag + '" alt="" style="position:absolute;left:3%;top:22%;width:27%;pointer-events:none">', n = o.list.length, per = Math.ceil(n / 2), w = Math.min(8, 58 / per);
    o.list.forEach(function (c, i) { var r = i < per ? 0 : 1, k = r ? i - per : i;
      h += marble(c, 36 + w * 1.1 * (k + .5), r ? 66 : 38, w, o.tap ? 'data-mb="' + i + '"' : '', o.on && o.on[i] ? 'win' : ''); });
    host(h); };
  var EVB = [['red', function (c) { return c === 'red'; }], ['not blue', function (c) { return c !== 'blue'; }], ['red or yellow', function (c) { return c === 'red' || c === 'yellow'; }]];
  var bagAct = function (o) { o = o || {}; var k = o.k !== undefined ? o.k : kb(3, 'ev'), ev = EVB[k], cnt, list, w;
    do { cnt = { red: R(1, 4), blue: R(1, 4), green: R(0, 3), yellow: R(0, 3) }; list = []; Object.keys(cnt).forEach(function (c) { for (var i = 0; i < cnt[c]; i++) list.push(c); });
      w = list.filter(ev[1]).length; } while (list.length > 12 || list.length < 5 || w === 0 || w === list.length);
    shuffle(list); var T = list.length;
    var it = { kind: 'marbles', act: true, drawn: 1, list: list.slice(), ev: ev[0], win: w, all: T, ans: w + '/' + T, n: w + '/' + T, who: o.who,
      say: o.say || 'Pick one marble. Chance of ' + ev[0] + '?', show: tell('Tap every marble that wins: ' + ev[0] + '.'), short: 'Chance of ' + ev[0] + ': ' + w + ' of ' + T + ' marbles', pay: o.pay || w + ' of ' + T + ': ' + w + '/' + T + '!',
      why: ev[0] + ': ' + w + ' marbles win. ' + T + ' marbles in all. The chance: <b>' + w + '/' + T + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var on = {};
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="mbk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { marbles({ list: list, on: on, tap: true }); var c = Object.keys(on).length; $('#rl').textContent = c ? 'Winners: ' + c + ' of ' + T : 'Tap the marbles that win.';
        $$('[data-mb]').forEach(function (b) { b.onclick = function () { var i = b.dataset.mb; if (on[i]) delete on[i]; else on[i] = 1; STAGE.tone([[520, .04, .06, 'sine']]); draw(); }; }); };
      $('#mbk').onclick = function () { var keys = Object.keys(on); if (!keys.length) { PV.info('Tap the marbles that win first.'); return; }
        var ok = keys.length === w && keys.every(function (i) { return ev[1](list[+i]); });
        if (ok) $('#rl').innerHTML = 'Winners: ' + w + ' of ' + T + '. Chance: <b>' + w + '/' + T + '</b>';
        finish(ok, keys.length + '/' + T, $('#mbk'), (ok ? '' : 'Look again at each marble: is it ' + ev[0] + '? ') + it.why); };
      draw(); };
    it.auto = function (wrong) { var bad = wrong ? list.map(function (c, i) { return ev[1](c) ? -1 : i; }).filter(function (i) { return i >= 0; })[0] : -1;
      list.forEach(function (c, i) { if (ev[1](c) || i === bad) $('[data-mb="' + i + '"]').click(); }); $('#mbk').click(); };
    return it; };

  /* ---- the prize spinner: its plain face (centre 512, 451; radius about 296 of 1024) cut into n equal parts; the line from 0 to 1 ---- */
  var SPX = 3, SPW = 36, SPT = 14, FR = ['0', '1/4', '1/2', '3/4', '1'], FW = ['impossible', '', 'as likely as not', '', 'certain'];
  var spinner = function (parts) { var cx = SPX + SPW / 2, cy = SPT + SPW / ASP * 451 / 1024, r = SPW * 290 / 1024, n = parts.length, p = '';
    parts.forEach(function (c, i) { var a0 = (-90 + i * 360 / n) * Math.PI / 180, a1 = (-90 + (i + 1) * 360 / n) * Math.PI / 180;
      p += '<path d="M0 0 L' + Math.cos(a0).toFixed(4) + ' ' + Math.sin(a0).toFixed(4) + ' A1 1 0 0 1 ' + Math.cos(a1).toFixed(4) + ' ' + Math.sin(a1).toFixed(4) + ' Z" fill="' + COL[c] + '" stroke="#fff" stroke-width=".03"/>'; });
    return '<img src="' + PIC.spinner + '" alt="" style="position:absolute;left:' + SPX + '%;top:' + SPT + '%;width:' + SPW + '%;pointer-events:none">' +
      '<svg viewBox="-1 -1 2 2" style="position:absolute;left:' + (cx - r) + '%;top:' + (cy - r / ASP) + '%;width:' + 2 * r + '%;height:' + 2 * r / ASP + '%;pointer-events:none" role="img" aria-label="the spinner in ' + n + ' equal parts">' + p + '</svg>'; };
  /* o = { parts, at (0..4 or null), tap } */
  var spinLine = function (o) { var h = panel + spinner(o.parts), X0 = 47, W = 47, Y = 56;
    h += '<div style="position:absolute;left:' + X0 + '%;width:' + W + '%;top:' + (Y - .6) + '%;height:1.2%;background:#7a4a12;border-radius:4px;pointer-events:none"></div>';
    FR.forEach(function (f, i) { var x = X0 + W * i / 4;
      h += (o.tap ? '<button class="pv-cst' + (o.at === i ? ' on' : '') + '" data-cs="' + i + '"' : '<div class="pv-cst' + (o.at === i ? ' on' : '') + '"') + ' style="left:' + x + '%;top:' + Y + '%">' + f + (o.tap ? '</button>' : '</div>');
      if (FW[i]) h += lab(x, i === 2 ? Y - 14 : Y + 13, FW[i]); });
    host(h); };
  var spinAct = function (o) { o = o || {}; var n = PV.pick([4, 8]), v = o.v !== undefined ? o.v : kb(5, 'sv'), not = R(0, 1), wins = v * n / 4, parts = [], i;
    /* blue: the blue parts win; not green: every part that is not green wins */
    for (i = 0; i < wins; i++) parts.push(not ? PV.pick(['red', 'blue', 'yellow']) : 'blue');
    for (i = wins; i < n; i++) parts.push(not ? 'green' : PV.pick(['red', 'yellow', 'green']));
    shuffle(parts); var ev = not ? 'not green' : 'blue';
    var it = { kind: 'spinline', act: true, drawn: 1, parts: parts.slice(), ev: ev, ans: FR[v], n: FR[v] + (FW[v] ? ': ' + FW[v] : ''), who: o.who,
      say: o.say || 'Spin once. Chance of ' + ev + '?', show: tell('Count the parts that win: ' + ev + '. Tap the chance on the line.'), short: 'Spinner, ' + ev + ': ' + wins + ' of ' + n + ' parts', pay: o.pay || FR[v] + '!',
      why: ev + ': ' + wins + ' of ' + n + ' equal parts. The chance: ' + (wins + '/' + n !== FR[v] ? wins + '/' + n + ' = ' : '') + '<b>' + FR[v] + (FW[v] ? ', ' + FW[v] : '') + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var at = null;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="spk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { spinLine({ parts: parts, at: at, tap: true }); $('#rl').textContent = at === null ? 'Tap a spot on the line.' : 'Chance: ' + FR[at];
        $$('[data-cs]').forEach(function (b) { b.onclick = function () { at = +b.dataset.cs; STAGE.tone([[400 + at * 80, .05, .08, 'sine']]); draw(); }; }); };
      $('#spk').onclick = function () { if (at === null) { PV.info('Tap a spot on the line first.'); return; } finish(at === v, FR[at], $('#spk'), it.why); };
      draw(); };
    it.auto = function (wrong) { $('[data-cs="' + (wrong ? (v < 4 ? v + 1 : 3) : v) + '"]').click(); $('#spk').click(); };
    return it; };

  /* ---- two dreidels: the board of all 16 pairs (row: the first dreidel, column: the second) ---- */
  var EVP = function (s) { return [['both land the same', function (i, j) { return i === j; }], ['at least one is ' + NM[s], function (i, j) { return i === s || j === s; }],
    ['neither is ' + NM[s], function (i, j) { return i !== s && j !== s; }], ['the first is ' + NM[s], function (i) { return i === s; }], ['the two are different', function (i, j) { return i !== j; }]]; };
  /* o = { on: {'ij': 1}, tap, fill: how many rows to show (teach) } */
  var pairs = function (o) { var h = panel, X0 = 40, cw = 10.6, Y0 = 9, ch = 16.6, rows = o.fill === undefined ? 4 : o.fill;
    h += '<img src="' + PIC.dreidel + '" alt="" style="position:absolute;left:3%;top:22%;width:20%;pointer-events:none"><img src="' + PIC.dreidel + '" alt="" style="position:absolute;left:17%;top:30%;width:20%;pointer-events:none">';
    h += lab(X0 + cw * 3, Y0 - 3, 'second dreidel') + '<div class="pv-pcell hd" style="left:' + X0 + '%;top:' + Y0 + '%;width:' + cw + '%;height:' + ch + '%;font-size:12px">1st ↓<br>2nd →</div>';
    LET.forEach(function (l, j) { h += '<div class="pv-pcell hd" style="left:' + (X0 + cw * (j + 1)) + '%;top:' + Y0 + '%;width:' + cw + '%;height:' + ch + '%">' + l + '</div>'; });
    LET.forEach(function (a, i) { h += '<div class="pv-pcell hd" style="left:' + X0 + '%;top:' + (Y0 + ch * (i + 1)) + '%;width:' + cw + '%;height:' + ch + '%">' + a + '</div>';
      LET.forEach(function (b, j) { var k = '' + i + j, st = 'left:' + (X0 + cw * (j + 1)) + '%;top:' + (Y0 + ch * (i + 1)) + '%;width:' + cw + '%;height:' + ch + '%', in2 = '<span dir="rtl">' + a + b + '</span>';   /* in Hebrew order: the first dreidel's letter is read first (on the right) */
        if (i >= rows) h += '<div class="pv-pcell" style="' + st + '"></div>';
        else h += o.tap ? '<button class="pv-pcell' + (o.on[k] ? ' win' : '') + '" data-pr="' + k + '" aria-label="' + NM[i] + ' and ' + NM[j] + '" style="' + st + '">' + in2 + '</button>' : '<div class="pv-pcell' + (o.on && o.on[k] ? ' win' : '') + '" style="' + st + '">' + in2 + '</div>'; }); });
    host(h); };
  var pairAct = function (o) { o = o || {}; var s = R(0, 3), ev = EVP(s)[o.k !== undefined ? o.k : kb(5, 'pv')], win = [];
    for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) if (ev[1](i, j)) win.push('' + i + j);
    var w = win.length;
    var it = { kind: 'pairs', act: true, drawn: 1, ev: ev[0], win: win.slice(), ans: w, n: w + ' of 16', who: o.who,
      say: o.say || 'Two dreidels. Tap every pair: ' + ev[0] + '.', show: KEY, short: 'Two dreidels: ' + ev[0], pay: o.pay || w + ' of 16: ' + w + '/16!',
      why: ev[0] + ': ' + w + ' of the 16 pairs. The chance: <b>' + w + '/16</b>.' };
    it.draw = function (sc, head, finish, quiet) { var on = {};
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="prk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { pairs({ on: on, tap: true }); var c = Object.keys(on).length; $('#rl').textContent = c ? c + ' of 16 pairs' : 'Tap the pairs that win.';
        $$('[data-pr]').forEach(function (b) { b.onclick = function () { var k = b.dataset.pr; if (on[k]) delete on[k]; else on[k] = 1; STAGE.tone([[480, .04, .06, 'sine']]); draw(); }; }); };
      $('#prk').onclick = function () { var keys = Object.keys(on); if (!keys.length) { PV.info('Tap the pairs that win first.'); return; }
        var miss = win.filter(function (k) { return !on[k]; }), extra = keys.filter(function (k) { return win.indexOf(k) < 0; }), ok = !miss.length && !extra.length;
        if (ok) $('#rl').innerHTML = w + ' of 16 pairs. Chance: <b>' + w + '/16</b>';
        finish(ok, keys.length + ' of 16', $('#prk'), (ok ? '' : extra.length ? 'Some pairs you tapped do not win. ' : 'Some pairs that win are not tapped. ') + it.why); };
      draw(); };
    it.auto = function (wrong) { win.forEach(function (k, n) { if (!(wrong && n === 0)) $('[data-pr="' + k + '"]').click(); }); $('#prk').click(); };
    return it; };

  var I = {
    bag: function () { return bagAct(); },
    spin: function () { return spinAct(); },
    pairs: function () { return pairAct(); },
    /* how many outcomes for two events */
    outs: function () { var T = [['a dreidel', 4], ['a coin', 2], ['a number cube (1 to 6)', 6], ['a spinner with 3 equal parts', 3], ['a spinner with 5 equal parts', 5]], a = R(0, 4), b; do { b = R(0, 4); } while (b === a);
      if (R(0, 2) === 0) b = a;
      var n = T[a][1] * T[b][1];
      return { kind: 'pad', n: n, max: 2, say: 'How many outcomes in all?', show: tell('Spin or toss ' + T[a][0] + ' and ' + (b === a ? 'another one' : T[b][0]) + '.'), short: 'outcomes ' + T[a][1] + ' × ' + T[b][1],
        why: 'Each of the ' + T[a][1] + ' goes with each of the ' + T[b][1] + ': ' + T[a][1] + ' × ' + T[b][1] + ' = <b>' + n + '</b>.' }; },
    /* about how many times */
    expect: function () { if (R(0, 1)) { var t = R(2, 10) * 4, s = NM[R(0, 3)];
        return { kind: 'pad', n: t / 4, max: 2, say: 'About how many times ' + s + '?', show: tell('Spin a dreidel ' + t + ' times.'), short: 'expect ' + t + ' spins',
          why: 'The chance is 1/4. ' + t + ' ÷ 4 = <b>' + t / 4 + '</b>.' }; }
      var n = PV.pick([4, 5, 6, 8, 10]), g = R(1, n - 1), m = R(2, 6) * n;
      return { kind: 'pad', n: m * g / n, max: 2, say: 'About how many times green?', show: tell('A spinner has ' + n + ' equal parts. ' + g + (g === 1 ? ' is' : ' are') + ' green. Spin it ' + m + ' times.'), short: 'expect green ' + g + '/' + n + ' ' + m,
        why: 'The chance is ' + g + '/' + n + '. ' + m + ' ÷ ' + n + ' × ' + g + ' = <b>' + m * g / n + '</b>.' }; }
  };
  /* the short try (a game follows): acts in 5 of 6 */
  var LEVELS = [
    { name: 'Level 1: one pick', n: 2, gen: function (k) { return [I.bag, I.spin][k](); } },
    { name: 'Level 2: two at once', n: 2, gen: function (k) { return [I.pairs, I.bag][k](); } },
    { name: 'Level 3: about how many', n: 2, gen: function (k) { return [I.pairs, I.expect][k](); } }
  ];
  var checkSet = function () { return [I.bag(), I.spin(), I.pairs(), I.bag(), I.pairs(), I.expect()]; };
  /* "Watch me" at the booth: each step { line, draw: function } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9, as PV.reteach names them; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { var P5 = ['red', 'blue', 'blue', 'red', 'blue'];
    again(sc, back, 'Another way: one marble, <em>one part</em>.', [
      { draw: function () { marbles({ list: P5 }); }, line: '2 red and 3 blue marbles.' },
      { draw: function () { spinLine({ parts: P5 }); }, line: 'Make each marble one equal part: 5 parts.' },
      { draw: function () { spinLine({ parts: P5 }); }, line: '2 of the 5 parts are red.' },
      { draw: function () { marbles({ list: P5, on: { 0: 1, 3: 1 } }); }, line: 'Chance of red: 2 of 5 = 2/5.' }],
    I.bag, 'How many win? How many in all? Winners over all.'); };
  var S = [], bx = { stars: 1 }, D5 = ['red', 'blue', 'blue', 'red', 'blue'];
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Find the <em>chance</em>: from 0 to 1.') + '<p class="hline">The games booth at the Chanukah fair.</p>');
    marbles({ list: ['red', 'blue', 'green', 'yellow', 'blue', 'red', 'green', 'yellow'] });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 1, max: 1, say: 'Warm-up! Make it simple. Fill in the top.', show: B('4/8 = ' + Q + '/2'), short: '4/8', why: '4/8: divide top and bottom by 4: <b>1/2</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 75, max: 2, say: 'Warm-up! Change it to a percent.', show: B('3/4 = ' + Q + '%'), short: '3/4 to %', why: '3/4 = 75/100 = <b>75%</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the chance', run: function (sc) {
    demo(sc, 'Chance: <em>winners</em> ÷ all of them.', [
      { draw: function () { marbles({ list: D5 }); }, line: 'Pick one marble. Chance of red?' },
      { draw: function () { marbles({ list: D5, on: { 0: 1, 3: 1 } }); }, line: 'The red ones win: 2 marbles.' },
      { draw: function () { marbles({ list: D5, on: { 0: 1, 3: 1 } }); }, line: 'All the marbles: 5.' },
      { draw: function () { marbles({ list: D5, on: { 0: 1, 3: 1 } }); }, line: 'The chance of red is 2/5.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap each marble that wins. Then count all of them.', false]; PV.ask(sc, I.bag(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: 0 to 1', run: function (sc) {
    demo(sc, 'Every chance is from <em>0 to 1</em>.', [
      { draw: function () { spinLine({ parts: ['blue', 'yellow', 'blue', 'yellow'], at: 0 }); }, line: 'No red part. Red can\'t happen: 0.' },
      { draw: function () { spinLine({ parts: ['red', 'blue', 'yellow', 'blue'], at: 1 }); }, line: '1 red part of 4: 1/4.' },
      { draw: function () { spinLine({ parts: ['red', 'blue', 'red', 'blue'], at: 2 }); }, line: '2 red parts of 4: 1/2.' },
      { draw: function () { spinLine({ parts: ['red', 'red', 'red', 'red'], at: 4 }); }, line: 'All red. Red must happen: 1.' }]);
  } });
  S.push({ id: 'we2b', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the parts that win. Out of all the parts.', false]; PV.ask(sc, I.spin(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Out of how many marbles?', true];
    PV.ask(sc, { kind: 'who', say: '3 red, 5 blue. Chance of red? Who\'s right?', show: tell('Pick one marble from the bag.'),
      opts: [{ name: 'Dovid', say: '3/5. There are 3 red and 5 blue.', pic: PIC.dovid }, { name: 'Tzvi', say: '1/2. It is red or blue.', pic: PIC.tzvi }, { name: 'Avrumi', say: '3/8. 3 red of 8 marbles.', pic: PIC.avrumi }], right: 2,
      why: '3 red of 8 marbles in all: <b>3/8</b>. Dovid put red over blue. Tzvi counted colours, not marbles.', pay: 'Avrumi is right!' }, 'learn', PV.go);
    setTimeout(function () { marbles({ list: ['red', 'blue', 'blue', 'red', 'blue', 'blue', 'red', 'blue'] }); }, 30);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: two at once', run: function (sc) {
    demo(sc, 'Two dreidels: <em>multiply</em>.', [
      { draw: function () { pairs({ fill: 1 }); }, line: 'The first lands on nun. The second: 4 ways.' },
      { draw: function () { pairs({ fill: 4 }); }, line: 'Each of 4 sides goes with 4: 4 × 4 = 16 pairs.' },
      { draw: function () { pairs({ on: { '00': 1, '11': 1, '22': 1, '33': 1 } }); }, line: 'Both the same: 4 pairs.' },
      { draw: function () { pairs({ on: { '00': 1, '11': 1, '22': 1, '33': 1 } }); }, line: 'The chance: 4/16 = 1/4.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Go row by row. Does this pair win?', false]; PV.ask(sc, I.pairs(), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: about how many', run: function (sc) {
    demo(sc, 'About <em>how many</em> times?', [
      { draw: function () { spinLine({ parts: ['green', 'red', 'blue', 'yellow'], at: 1 }); }, line: 'Green: 1 part of 4. The chance is 1/4.' },
      { draw: function () { spinLine({ parts: ['green', 'red', 'blue', 'yellow'], at: 1 }); }, line: 'Spin it 40 times.' },
      { draw: function () { spinLine({ parts: ['green', 'red', 'blue', 'yellow'], at: 1 }); }, line: '40 ÷ 4 = 10. About 10 greens. Not always 10!' }]);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the chance first. Then spins × the chance.', true]; PV.ask(sc, I.expect(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Chance: <em>winners</em> ÷ all. Two at once: multiply.', pic: PIC.tickets, alt: PIC.ticketsAlt, title: 'The games booth', home: 'Toss a coin 20 times. Count the heads. Is it about 10?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.STAT.L08.02', lv: 'CH' }, shufPicks: true, id: 'g6-prob7', skill: 'I can find the chance of a pick, and count the pairs for two dreidels.', builds: 'Level 6: fractions, decimals and percents', grower: { label: 'Tickets', slots: 24 }, reteach: reteach, screens: S }); });
})();
