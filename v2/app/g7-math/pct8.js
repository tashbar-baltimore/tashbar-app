/* v2/app/g7-math/pct8.js: Level 7 Math, percent: proportion, equation, percent of change (MATH.ALG.L08.02 on the map; 7.RP.A.3, Pre-Algebra ch. 6).
   I can find a percent of change. Builds on prop8 (proportions) and Level 6 percents.
   Story (scene mode, 2026-12-21, seat L-68): Friday morning in the bakery (core-c45-p-bakery). On the counter lies a price bar: the
   whole price is 100%. He cuts it into equal parts (2, 4, 5 or 10: each part shows its percent, never its dollars), and:
   - percent of: shades the parts that make the percent, then works out what they cost and types it;
   - a sale: marks the parts that come off, then types the price that is left;
   - percent of change: the new price's bar lies under the start bar; he cuts the START bar until the change lines up with whole parts,
     then types the percent, with − for down.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: bar (act), pad (what percent, the whole), pick (which is the percent of change), who.
   Mistake met head-on: $20 to $25, so up 20% (he divided by the new price): the parts are always cut on the start bar.
   Two-right test: the act is checked by value; the "which percent" choices are three different answers. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/core-c45-p-bakery.webp', alt: 'Friday morning in a kosher bakery: a baker braids challah while boys pack boxes and trays of rolls come out of the oven',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var N = function (v) { return String(Math.round(v * 100) / 100); };
  var $$ = function (c) { return '$' + (c % 100 ? (c / 100).toFixed(2) : c / 100); };   /* cents to $4.50 or $8 */
  var $ = function (s) { return document.querySelector(s); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var HALO = 'paint-order:stroke;stroke:#fff;stroke-width:6px;stroke-linejoin:round';
  var KS = [1, 2, 4, 5, 10];
  var need = function (p) { p = Math.abs(p); return p % 25 === 0 && p % 50 ? 4 : p % 50 === 0 ? 2 : p % 20 === 0 ? 5 : 10; };
  /* ---- the price bar on the counter. o = { W, k, on: {i: 1}, mode, Nw, note, label } ---- */
  var bar = function (o) { var s = '<rect x="30" y="140" width="1040" height="462" rx="24" fill="rgba(255,250,235,.96)"/>', i, X0 = 110, top = o.mode === 'chg' ? 230 : 300, H = 90;
    var L = o.mode === 'chg' ? 860 / Math.max(1, o.Nw / o.W) : 860, pw = L / o.k;
    for (i = 0; i < o.k; i++) { var x = X0 + i * pw, on = o.on && o.on[i];
      s += '<g' + (o.tap ? ' data-pt="' + i + '" style="cursor:pointer;pointer-events:auto"' : '') + '><rect x="' + x + '" y="' + top + '" width="' + pw + '" height="' + H + '" fill="' + (on ? (o.mode === 'sale' ? '#f3b2a6' : '#f2a93b') : '#ffe6a8') + '" stroke="#7a4a1a" stroke-width="4"/>' +
        (on && o.mode === 'sale' ? '<line x1="' + (x + 8) + '" y1="' + (top + 8) + '" x2="' + (x + pw - 8) + '" y2="' + (top + H - 8) + '" stroke="#c0321a" stroke-width="6"/><line x1="' + (x + pw - 8) + '" y1="' + (top + 8) + '" x2="' + (x + 8) + '" y2="' + (top + H - 8) + '" stroke="#c0321a" stroke-width="6"/>' : '') + '</g>';
      if (o.k > 1) s += '<text x="' + (x + pw / 2) + '" y="' + (top - 14) + '" text-anchor="middle" font-size="' + (o.k > 5 ? 24 : 30) + '" fill="#7a4a1a">' + N(100 / o.k) + '%</text>'; }
    s += '<text x="' + (X0 - 12) + '" y="' + (top + 58) + '" text-anchor="end" font-size="30" fill="#2a1a08">' + (o.mode === 'chg' ? 'Start' : '') + '</text>';
    s += '<text x="' + (X0 + L / 2) + '" y="' + (top + H + 44) + '" text-anchor="middle" font-size="34" fill="#2a1a08" style="' + HALO + '">$' + N(o.W) + ' = 100%</text>';
    if (o.mode === 'chg') { var y2 = top + 170, L2 = L * o.Nw / o.W;
      s += '<rect x="' + X0 + '" y="' + y2 + '" width="' + L2 + '" height="' + H + '" fill="#cfe7f7" stroke="#1f6fb0" stroke-width="4"/>';
      var a = Math.min(L, L2), b = Math.max(L, L2);
      s += '<rect x="' + (X0 + a) + '" y="' + (L2 > L ? y2 : top) + '" width="' + (b - a) + '" height="' + H + '" fill="' + (L2 > L ? '#9fd8a8' : '#f3b2a6') + '" stroke="' + (L2 > L ? '#1f7a3a' : '#c0321a') + '" stroke-width="5" stroke-dasharray="' + (L2 > L ? '0' : '10 6') + '"/>';
      for (i = 1; X0 + i * pw <= X0 + b + 1; i++) s += '<line x1="' + (X0 + i * pw) + '" y1="' + top + '" x2="' + (X0 + i * pw) + '" y2="' + (y2 + H) + '" stroke="#7a4a1a" stroke-width="3" stroke-dasharray="6 6"/>';
      s += '<text x="' + (X0 - 12) + '" y="' + (y2 + 58) + '" text-anchor="end" font-size="30" fill="#2a1a08">Now</text><text x="' + (X0 + L2 / 2) + '" y="' + (y2 + H + 40) + '" text-anchor="middle" font-size="32" fill="#1f4a7a" style="' + HALO + '">$' + N(o.Nw) + '</text>'; }
    if (o.note) s += '<text x="550" y="590" text-anchor="middle" font-size="30" fill="#2a1a08">' + o.note + '</text>';
    var el = $('#pvspots'); if (el) el.innerHTML = '<svg viewBox="0 0 1100 620" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;font-weight:900;font-family:inherit" role="img" aria-label="a price bar cut into ' + o.k + ' parts">' + s + '</svg>'; };
  var GOODS = ['A challah', 'A bag of rolls', 'A box of rugelach', 'A cake', 'A babka', 'A tray of cookies'];
  /* the act. mode 'of' (p% of $W), 'sale' (p% off $W), 'chg' ($O to $Nw: the percent of change) */
  var barAct = function (mode) { var p, W, k, Nw, ans, g = PV.pick(GOODS);
    for (;;) { p = PV.pick(mode === 'chg' ? [10, 20, 25, 50, 75, -10, -20, -25, -50] : [10, 20, 25, 30, 40, 50, 60, 75, 80]); k = need(p); W = k * R(1, mode === 'chg' ? 8 : 12) * (k === 10 ? 1 : k === 5 ? 2 : k === 4 ? 2 : 3);
      if (mode === 'chg') { Nw = W * (100 + p) / 100; if (Nw % 1 || W < 4 || W > 60) continue; ans = p; break; }
      var part = W * p / 100; if (part % 1 || W < 8 || W > 120) continue; ans = mode === 'of' ? part : W - part; break; }
    var it = { kind: 'bar', act: true, drawn: 1, mode: mode, p: p, W: W, Nw: Nw, ans: ans, n: mode === 'chg' ? sg(p) + '%' : '$' + N(ans), pay: (mode === 'chg' ? (p > 0 ? 'Up ' : 'Down ') + Math.abs(p) + '%' : '$' + N(ans)) + '!',
      say: mode === 'of' ? p + '% of $' + W + '. How much is it?' : mode === 'sale' ? g + ' costs $' + W + '. It is ' + p + '% off. What does it cost now?' : g + ' went from $' + W + ' to $' + Nw + '. What is the percent of change?',
      show: tell(mode === 'chg' ? 'Cut the start bar into equal parts. Down is −.' : mode === 'sale' ? 'Cut the bar. Mark the parts that come off.' : 'Cut the bar. Shade ' + p + '%.'),
      short: mode === 'chg' ? '$' + W + ' to $' + Nw : p + '% ' + (mode === 'sale' ? 'off $' : 'of $') + W,
      why: mode === 'chg' ? 'The change is $' + Math.abs(Nw - W) + '. ÷ the start, $' + W + ': ' + Math.abs(Nw - W) + ' ÷ ' + W + ' = ' + N(Math.abs(Nw - W) / W) + '. ' + (p > 0 ? 'Up' : 'Down') + ': <b>' + sg(p) + '%</b>.'
        : p + '% of $' + W + ' is $' + N(W * p / 100) + '. ' + (mode === 'sale' ? '$' + W + ' − $' + N(W * p / 100) + ' = <b>$' + N(ans) + '</b>.' : '<b>$' + N(ans) + '</b>.') };
    it.draw = function (sc, head, finish) { var k = 1, on = {}, typed = '', neg = false, keys = '';
      for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-bk="' + (d % 10) + '">' + (d % 10) + '</button>';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="bf">Fewer parts</button><button class="trade" id="bm">More parts</button></div>' +
        '<div class="hopbtns">' + keys + (mode === 'chg' ? '<button class="trade pv-key" id="bkm">−</button>' : '') + '<button class="trade pv-key" id="bkb">⌫</button><button class="trade" id="bkk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var cnt = function () { return Object.keys(on).filter(function (i) { return on[i]; }).length; };
      var show = function () { bar({ W: W, k: k, on: on, mode: mode, Nw: Nw, tap: mode !== 'chg' && k > 1, note: mode === 'chg' ? '' : k > 1 ? (mode === 'sale' ? 'Off: ' : 'Shaded: ') + N(cnt() * 100 / k) + '%' : 'Cut it into equal parts.' });
        document.querySelectorAll('[data-pt]').forEach(function (t) { t.onclick = function () { on[t.dataset.pt] = !on[t.dataset.pt]; STAGE.tone([[520, .04, .08, 'sine']]); show(); }; });
        $('#rl').textContent = (mode === 'chg' ? 'Change: ' + (typed ? (neg ? '−' : '') + typed : '?') + '%' : (mode === 'sale' ? 'Now: $' : 'It is $') + (typed || '?')); };
      var setK = function (d) { return function () { var i = KS.indexOf(k) + d; if (i < 0 || i >= KS.length) return; k = KS[i]; on = {}; STAGE.tone([[400 + k * 30, .05, .08, 'sine']]); show(); }; };
      $('#bf').onclick = setK(-1); $('#bm').onclick = setK(1);
      document.querySelectorAll('[data-bk]').forEach(function (b) { b.onclick = function () { if (typed.length < 4) { typed += b.dataset.bk; show(); } }; });
      if ($('#bkm')) $('#bkm').onclick = function () { neg = !neg; show(); };
      $('#bkb').onclick = function () { typed = typed.slice(0, -1); show(); };
      $('#bkk').onclick = function () { if (!typed) { PV.info('Type the answer first.'); return; } var v = (neg ? -1 : 1) * +typed, ok = Math.abs(v - ans) < 1e-9;
        finish(ok, mode === 'chg' ? sg(v) + '%' : '$' + v, $('#bkk'), ok ? it.why : (mode === 'chg' && v === -ans ? 'Look at the bars: ' + (p > 0 ? 'it went up. ' : 'it went down: use −. ') : mode === 'chg' && Math.abs(v) === Math.round(Math.abs(Nw - W) / Nw * 100) ? 'Cut the START bar, not the new one. ' : v + ' is not it. ') + it.why); };
      show(); };
    it.auto = function (wrong) { var kk = need(p), i;
      for (i = 0; i < KS.indexOf(kk); i++) $('#bm').click();
      if (mode !== 'chg') for (i = 0; i < Math.abs(p) * kk / 100; i++) { var t = $('[data-pt="' + i + '"]'); if (t) t.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
      var v = wrong ? (mode === 'chg' ? -ans : ans + 1) : ans; String(Math.abs(v)).split('').forEach(function (c) { $('[data-bk="' + c + '"]').click(); }); if (v < 0) $('#bkm').click(); $('#bkk').click(); };
    return it; };
  var I = {
    /* p% of W */
    of: function () { for (;;) { var p = PV.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80]), W = R(4, 200), v = p * W / 100; if (Math.abs(v * 10 - Math.round(v * 10)) > 1e-9) continue;
        return { kind: 'pad', n: v, max: 4, dec: true, say: 'How much is that?', show: B(p + '% of ' + W + ' = ' + Q), short: p + '% of ' + W,
          why: p + '% is ' + p + '/100. ' + W + ' × ' + p + ' ÷ 100 = <b>' + N(v) + '</b>.' }; } },
    /* what percent is P of W? */
    what: function () { for (;;) { var W = PV.pick([20, 25, 40, 50, 80, 200, 300, 400, 500]), p = R(1, 19) * 5, P = W * p / 100; if (P % 1) continue;
        return { kind: 'pad', n: p, max: 2, say: 'What percent is it?', show: Bs(P + ' out of ' + W + ' = ' + Q + '%'), short: P + ' of ' + W,
          why: P + '/' + W + ' = n/100. ' + P + ' ÷ ' + W + ' = ' + N(P / W) + ' = <b>' + p + '%</b>.' }; } },
    /* P is p% of what? */
    whole: function () { for (;;) { var p = PV.pick([10, 20, 25, 40, 50, 75]), W = R(2, 60) * 4, P = p * W / 100; if (P % 1 || W > 240) continue;
        return { kind: 'pad', n: W, max: 3, say: 'What is the whole?', show: Bs(P + ' is ' + p + '% of ' + Q), short: P + ' is ' + p + '%',
          why: p + '% is ' + P + ', so 1% is ' + N(P / p) + '. 100% is <b>' + W + '</b>.' }; } },
    /* percent of change, on the keypad: a drop is minus */
    chg: function () { for (;;) { var O = R(2, 40) * 5, p = PV.pick([10, 20, 25, 30, 40, 50, 60, 75]) * (R(0, 2) ? 1 : -1), Nw = O * (100 + p) / 100; if (Nw % 1 || Nw <= 0) continue;
        return { kind: 'pad', n: p, max: 2, neg: true, say: 'Percent of change? Use − for down.', show: Bs('$' + O + ' to $' + Nw), short: O + ' to ' + Nw,
          why: 'The change: ' + Nw + ' − ' + O + ' = ' + sg(Nw - O) + '. ÷ the start: ' + sg(Nw - O) + ' ÷ ' + O + ' = <b>' + sg(p) + '%</b>.' }; } },
    /* a sale price */
    sale: function () { for (;;) { var c = R(8, 60) * 50, p = PV.pick([10, 20, 25, 30, 40, 50]), off = c * p / 100; if (off % 1) continue;
        return { kind: 'pad', n: (c - off) / 100, max: 4, dec: true, say: 'What is the sale price?', show: Bs($$(c) + ', ' + p + '% off'), short: $$(c) + ' ' + p + '% off',
          why: p + '% of ' + $$(c) + ' is ' + $$(off) + '. ' + $$(c) + ' − ' + $$(off) + ' = <b>' + $$(c - off) + '</b>.' }; } },
    /* which is the percent of change? */
    dir: function () { for (;;) { var O = R(2, 30) * 4, p = PV.pick([10, 20, 25, 50, 60, 75]) * (R(0, 1) ? 1 : -1), Nw = O * (100 + p) / 100, s = Math.abs(Nw - O) / Nw * 100;
        if (Nw % 1 || Nw <= 0 || Math.abs(s - Math.round(s)) > 1e-9 || s === Math.abs(p)) continue;
        var w = p > 0 ? 'Up ' : 'Down ', wo = p > 0 ? 'Down ' : 'Up ', opts = [w + Math.abs(p) + '%', w + s + '%', wo + Math.abs(p) + '%'];
        return G4.shuf({ kind: 'pick', say: 'Which is the percent of change?', show: Bs('$' + O + ' to $' + Nw), opts: opts, right: 0, n: opts[0], short: O + ' to ' + Nw,
          why: 'The change is ' + Math.abs(Nw - O) + '. ÷ the start, ' + O + ': <b>' + opts[0] + '</b>. ' + s + '% divides by the new price.' }); } }
  };
  var LEVELS = [
    { name: 'Level 1: percent of a price', n: 2, gen: function (k) { return [function () { return barAct('of'); }, function () { return barAct('chg'); }][k](); } },
    { name: 'Level 2: sales', n: 2, gen: function (k) { return [function () { return barAct('sale'); }, I.what][k](); } },
    { name: 'Level 3: up or down', n: 2, gen: function (k) { return [function () { return barAct('chg'); }, I.dir][k](); } }
  ];
  var checkSet = function () { return [barAct('of'), barAct('chg'), barAct('sale'), I.whole(), barAct('chg'), I.dir()]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var BR = function (o) { return function () { bar(o); }; };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  /* another way: write the change over the start as a fraction */
  var reteach = function (sc, back) { var C = { W: 8, Nw: 10, mode: 'chg' };
    again(sc, back, 'Another way: a <em>fraction</em> of the start.', [
      { draw: BR(Object.assign({ k: 1 }, C)), line: 'The challah went from $8 to $10.' },
      { draw: BR(Object.assign({ k: 1, note: 'Change: $2. Start: $8.' }, C)), line: 'It went up $2. It started at $8.' },
      { draw: BR(Object.assign({ k: 1, note: '2/8 = 1/4' }, C)), line: '2 out of 8 is 2/8. That is 1/4.' },
      { draw: BR(Object.assign({ k: 4, note: '1/4 = 25%' }, C)), line: '1/4 is 25%. Up 25%.' }],
    function () { return barAct('chg'); }, 'Change over start. Then make it out of 100.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('The challah price <em>went up</em>!') + '<p class="hline">Last week $8. This week $10.</p>');
    bar({ W: 8, Nw: 10, k: 1, mode: 'chg', note: 'What percent more?' }); PV.next('Let\'s find out');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 30, max: 2, say: 'Warm-up! Solve the proportion.', show: B('12/40 = n/100'), short: '12/40 = n/100', why: '40 × 2.5 = 100, so 12 × 2.5 = <b>30</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.25, max: 3, dec: true, say: 'Warm-up! Write it as a decimal.', show: B('1/4 = ' + Q), short: '1/4', why: '1 ÷ 4 = <b>0.25</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: percent of a price', run: function (sc) {
    demo(sc, 'Percent means <em>out of 100</em>.', [
      { draw: BR({ W: 80, k: 1, note: '25% of $80?' }), line: 'The whole bar is $80. That is 100%.' },
      { draw: BR({ W: 80, k: 4 }), line: 'Cut it into 4 equal parts. Each is 25%.' },
      { draw: BR({ W: 80, k: 4, on: { 0: 1 }, note: 'Shaded: 25%' }), line: 'Shade one part: 25%.' },
      { draw: BR({ W: 80, k: 4, on: { 0: 1 }, note: '$80 ÷ 4 = $20' }), line: '$80 ÷ 4 = $20. 25% of $80 is $20.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Cut so each part is a percent you need.', false]; PV.ask(sc, barAct('of'), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: a sale', run: function (sc) {
    demo(sc, 'A sale takes a percent <em>off</em>.', [
      { draw: BR({ W: 40, k: 10, mode: 'sale' }), line: 'A cake tray is $40. It is 30% off. Cut 10 parts.' },
      { draw: BR({ W: 40, k: 10, mode: 'sale', on: { 0: 1, 1: 1, 2: 1 }, note: 'Off: 30%' }), line: 'Each part is 10%, $4. Mark 3 parts off.' },
      { draw: BR({ W: 40, k: 10, mode: 'sale', on: { 0: 1, 1: 1, 2: 1 }, note: '7 parts left: 7 × $4 = $28' }), line: '7 parts are left: $28.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Mark the parts that come off. Count what is left.', false]; PV.ask(sc, barAct('sale'), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: percent of change', run: function (sc) {
    demo(sc, 'Change ÷ <em>start</em>.', [
      { draw: BR({ W: 8, Nw: 10, k: 1, mode: 'chg' }), line: 'Start: $8. Now: $10. The green piece is the change.' },
      { draw: BR({ W: 8, Nw: 10, k: 2, mode: 'chg' }), line: 'Cut the start bar in 2. The change does not fit.' },
      { draw: BR({ W: 8, Nw: 10, k: 4, mode: 'chg', note: 'The change is 1 part: 25%' }), line: 'Cut it in 4. The change is 1 part: 25%.' },
      { draw: BR({ W: 8, Nw: 6, k: 4, mode: 'chg', note: 'Down 1 part: −25%' }), line: '$8 down to $6 is 1 part less: −25%.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Cut the start bar until the change fits whole parts.', false]; PV.ask(sc, barAct('chg'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Divide the change by the start.', true];
    PV.ask(sc, { kind: 'who', say: '$20 to $25. Who\'s right?', show: Bs('$20 to $25'),
      opts: [{ name: 'Avrumi', say: 'Up 25%. 5 ÷ 20.', pic: PIC.avrumi }, { name: 'Binyamin', say: 'Up 20%. 5 ÷ 25.', pic: PIC.binyamin }, { name: 'Tzvi', say: 'Up 5%. It went up $5.', pic: PIC.tzvi }], right: 0,
      why: 'The change is 5. 5 ÷ 20 = 0.25: <b>up 25%</b>. Binyamin divided by 25, the new price. Tzvi wrote the $5 as 5%.', pay: 'Avrumi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Down? Then type −.', false]; PV.ask(sc, barAct('chg'), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Part ÷ whole.', true]; PV.ask(sc, I.what(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Percent of change: change ÷ <em>start</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your bakery prices', home: 'Find a price at home that went up or down. By what percent?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L08.02' }, shufPicks: true, id: 'g7-pct8', skill: 'I can find a percent of change.', builds: 'Proportions and percents', grower: { label: 'Bakery prices', slots: 24 }, reteach: reteach, screens: S }); });
})();
