/* v2/app/g7-math/prop8.js: Level 7 Math, unit rates, proportions, proportional tables (MATH.ALG.L08.01 on the map; 7.RP.A.1-2, Pre-Algebra ch. 6).
   I can find a unit rate and solve a proportion. Builds on Level 6 ratios and on rat8b (dividing decimals).
   Story (scene mode, 2026-12-21, seat L-68): shopping for the trip in the grocery aisle (core-math-alg0702-today). On the shelf: a pack
   (its pieces and its price tag) and a price table under it, two rows: how many, and the price. He chooses what to do to BOTH rows
   (÷ a number or × a number, typed) and each choice adds a column, until he reaches the number asked; that column's price is a "?",
   and he works it out and types it. The same table grows a challah recipe (challahs and cups of flour).
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: table (act), pick (the better buy; is the table proportional), pad (y = kx), who.
   Mistake met head-on: 6 rolls cost $4.20, so 10 cost $8.20 (he added $4 for 4 more rolls): the Who's right and the wrong path's why.
   Two-right test: the table act is checked by value; the three deals always have three different prices for one; a table is
   proportional or not, and only one "Yes" k fits every row. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/core-math-alg0702-today.webp', alt: 'Two boys in a grocery aisle compare a small and a big box of cereal',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Bs = function (t) { return B('<span style="font-size:.68em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var $$ = function (c) { return '$' + (c / 100).toFixed(2); };   /* cents to $4.20 */
  var N = function (v) { return String(Math.round(v * 100) / 100); };
  var $ = function (s) { return document.querySelector(s); };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var FR = function (t, b) { return '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05"><span>' + t + '</span><span style="border-top:3px solid currentColor;padding:0 4px">' + b + '</span></span>'; };
  var TAB = function (xs, ys) { var td = 'style="border:2px solid #e3cf9e;padding:4px 14px;text-align:center"';
    return '<table style="margin:6px auto;border-collapse:collapse;font-size:24px;background:#fff"><tr><th ' + td + '>x</th>' + xs.map(function (x) { return '<td ' + td + '>' + N(x) + '</td>'; }).join('') + '</tr><tr><th ' + td + '>y</th>' + ys.map(function (y) { return '<td ' + td + '>' + N(y) + '</td>'; }).join('') + '</tr></table>'; };
  var ITEMS = [['rolls', 'roll'], ['bottles', 'bottle'], ['pens', 'pen'], ['apples', 'apple'], ['packs', 'pack']];
  /* ---- the shelf and its table (scene mode) ---- */
  var GOODS = [['rolls', 'roll', '/pics/kabc-pic-bun.webp'], ['bottles of water', 'bottle', '/pics/cn-food-water.webp'], ['apples', 'apple', '/pics/cn-food-apple.webp'],
    ['muffins', 'muffin', '/pics/cn-food-muffin.webp'], ['pretzels', 'pretzel', '/pics/cn-food-pretzel.webp'], ['juice boxes', 'juice box', '/pics/cn-food-juice.webp']];
  var CHALLAH = '/pics/braided-challah-sesame.webp', CUP = '/pics/kabc-pic-cup.webp';
  var HALO = 'paint-order:stroke;stroke:#fff;stroke-width:6px;stroke-linejoin:round';
  var CX = function (c) { return 330 + c * 215; };
  /* o = { icon, icon2, cnt: [..], amt: [.. or null], ops: ['÷ 6', ..], money, pack: n pieces, ask: column with "?", note } */
  var shelf = function (o) { var s = '<rect x="30" y="140" width="1040" height="462" rx="24" fill="rgba(255,250,235,.96)"/>', i, n = Math.min(o.pack || 0, 12), w = 52;
    for (i = 0; i < n; i++) s += '<image href="' + o.icon + '" x="' + (70 + i * w) + '" y="156" width="' + (w - 4) + '" height="' + (w - 4) + '"/>';
    if (o.tag) s += '<g><rect x="' + (78 + n * w) + '" y="162" width="' + (o.tag.length * 19 + 30) + '" height="44" rx="10" fill="#ffe08a" stroke="#b5541c" stroke-width="3"/><text x="' + (93 + n * w) + '" y="194" font-size="30" fill="#2a1a08">' + o.tag + '</text></g>';
    s += '<image href="' + o.icon + '" x="62" y="262" width="70" height="70"/><text x="200" y="308" text-anchor="middle" font-size="26" fill="#3a2a1a">' + o.lab1 + '</text>';
    s += (o.icon2 ? '<image href="' + o.icon2 + '" x="62" y="392" width="70" height="70"/>' : '<text x="97" y="446" text-anchor="middle" font-size="58" fill="#1f7a3a">$</text>') + '<text x="200" y="438" text-anchor="middle" font-size="26" fill="#3a2a1a">' + o.lab2 + '</text>';
    o.cnt.forEach(function (c, k) { var x = CX(k), a = o.amt[k], ask = k === o.ask;
      s += '<rect x="' + (x - 88) + '" y="262" width="176" height="74" rx="14" fill="#fff" stroke="' + (ask ? '#e0452b' : '#5a3a1a') + '" stroke-width="' + (ask ? 6 : 4) + '"/><text x="' + x + '" y="314" text-anchor="middle" font-size="42" fill="#2a1a08">' + N(c) + '</text>';
      s += '<rect x="' + (x - 88) + '" y="392" width="176" height="74" rx="14" fill="' + (ask ? '#fff4d6' : '#fff') + '" stroke="' + (ask ? '#e0452b' : '#5a3a1a') + '" stroke-width="' + (ask ? 6 : 4) + '"/><text x="' + x + '" y="444" text-anchor="middle" font-size="42" fill="' + (ask && a == null ? '#e0452b' : '#2a1a08') + '">' + (a == null ? '?' : o.money ? $$(Math.round(a * 100)) : N(a)) + '</text>';
      if (k) { var op = o.ops[k - 1], x0 = CX(k - 1) + 60, x1 = x - 60;
        s += '<path d="M' + x0 + ' 256 Q' + (x0 + x1) / 2 + ' 214 ' + x1 + ' 256" fill="none" stroke="#1f6fb0" stroke-width="5"/><polygon points="' + x1 + ',258 ' + (x1 - 16) + ',246 ' + (x1 - 4) + ',238" fill="#1f6fb0"/><text x="' + (x0 + x1) / 2 + '" y="226" text-anchor="middle" font-size="30" fill="#1f6fb0" style="' + HALO + '">' + op + '</text>';
        s += '<path d="M' + x0 + ' 472 Q' + (x0 + x1) / 2 + ' 514 ' + x1 + ' 472" fill="none" stroke="#1f6fb0" stroke-width="5"/><polygon points="' + x1 + ',470 ' + (x1 - 16) + ',482 ' + (x1 - 4) + ',490" fill="#1f6fb0"/><text x="' + (x0 + x1) / 2 + '" y="530" text-anchor="middle" font-size="30" fill="#1f6fb0" style="' + HALO + '">' + op + '</text>'; } });
    if (o.note) s += '<text x="550" y="588" text-anchor="middle" font-size="30" fill="#2a1a08">' + o.note + '</text>';
    var el = $('#pvspots'); if (el) el.innerHTML = '<svg viewBox="0 0 1100 620" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;font-weight:900;font-family:inherit" role="img" aria-label="a price table with ' + o.cnt.length + ' columns">' + s + '</svg>'; };
  /* the act. 'unit': how much for one; 'scale': how much for t; 'recipe': cups of flour for t challahs */
  var tableAct = function (mode) { var g, q, c, t, a, money = mode !== 'recipe', per;
    if (mode === 'recipe') { for (;;) { q = PV.pick([2, 4, 5]); a = R(1, 6); t = R(2, 12); per = a / q; if (t !== q && a !== q && Math.abs(per * 100 - Math.round(per * 100)) < 1e-9) break; } c = a; }
    else { g = PV.pick(GOODS); q = R(mode === 'unit' ? 3 : 2, mode === 'unit' ? 12 : 8); per = R(mode === 'unit' ? 4 : 10, mode === 'unit' ? 80 : 90) * 5 / 100; c = Math.round(per * q * 100) / 100;
      t = 1; if (mode === 'scale') do { t = R(2, 15); } while (t === q); }
    var ans = Math.round(per * t * 100) / 100, unit = mode === 'recipe' ? null : g;
    var it = { kind: 'table', act: true, drawn: 1, mode: mode, q: q, c: c, t: t, ans: ans, n: money ? '$' + ans.toFixed(2) : N(ans) + ' cups', pay: (money ? '$' + ans.toFixed(2) : N(ans) + ' cups') + '!',
      say: mode === 'recipe' ? a + ' cup' + (a > 1 ? 's' : '') + ' of flour make ' + q + ' challahs. How many cups for ' + t + '?' : q + ' ' + g[0] + ' cost $' + c.toFixed(2) + '. How much for ' + (t === 1 ? 'one?' : t + '?'),
      show: tell(t === 1 ? 'Do the same to both rows.' : 'Do the same to both rows. Get to ' + t + '.'),
      short: mode === 'recipe' ? a + ' cups for ' + q + ', ' + t + ' challahs' : q + ' for $' + c.toFixed(2) + ', ' + t,
      why: (mode === 'recipe' ? 'For one challah: ' + a + ' ÷ ' + q + ' = ' + N(per) + ' cups. ' : 'For one: $' + c.toFixed(2) + ' ÷ ' + q + ' = $' + per.toFixed(2) + '. ') +
        (t === 1 ? '<b>' + it_n() + '</b>.' : 'For ' + t + ': ' + (money ? '$' + per.toFixed(2) : N(per)) + ' × ' + t + ' = <b>' + it_n() + '</b>.') };
    function it_n() { return money ? '$' + ans.toFixed(2) : N(ans) + ' cups'; }
    it.draw = function (sc, head, finish) { var cnt = [q], amt = [c], ops = [], typed = '', phase = 0;
      var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-tk="' + (d % 10) + '">' + (d % 10) + '</button>';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="tbt">' + keys + '<button class="trade pv-key" id="tkd">.</button><button class="trade pv-key" id="tkb">⌫</button>' +
        '<button class="trade" id="tdv">÷ both</button><button class="trade" id="tml">× both</button><button class="trade" id="tun">Undo</button><button class="trade" id="tkk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var last = cnt.length - 1, at = cnt[last] === t;
        shelf({ icon: mode === 'recipe' ? CHALLAH : g[2], icon2: mode === 'recipe' ? CUP : null, lab1: mode === 'recipe' ? 'challahs' : g[0].split(' ')[0], lab2: mode === 'recipe' ? 'cups' : 'price', money: money,
          pack: q, tag: mode === 'recipe' ? a + ' cups' : '$' + c.toFixed(2), cnt: cnt, amt: amt.map(function (v, k) { return k === last && at && k ? null : v; }), ops: ops, ask: at && last ? last : -1 });
        phase = at && last ? 1 : 0;
        $('#tdv').style.display = $('#tml').style.display = phase ? 'none' : ''; $('#tkk').style.display = phase ? '' : 'none'; $('#tkd').style.display = phase ? '' : 'none';
        $('#rl').textContent = phase ? (t === 1 ? 'One' : t) + ': ' + (money ? '$' : '') + (typed || '?') + (money ? '' : ' cups') : typed ? 'Do it to both rows: × ' + typed + ' or ÷ ' + typed + '?' : 'Type a number. Then × both or ÷ both.'; };
      document.querySelectorAll('[data-tk]').forEach(function (k) { k.onclick = function () { if (typed.length < 5) { typed += k.dataset.tk; draw(); } }; });
      $('#tkd').onclick = function () { if (typed.indexOf('.') < 0) { typed += typed ? '.' : '0.'; draw(); } };
      $('#tkb').onclick = function () { typed = typed.slice(0, -1); draw(); };
      var apply = function (mul) { return function () { var v = +typed; if (!typed || !v || v % 1 || v < 2) { PV.info('Type a whole number, 2 or more.'); return; }
        var nc = mul ? cnt[cnt.length - 1] * v : cnt[cnt.length - 1] / v; if (nc % 1) { PV.info('That is not a whole number of ' + (mode === 'recipe' ? 'challahs' : g[0]) + '.'); return; }
        if (cnt.length >= 4 || nc > 60) { PV.info('Undo a step. There is no room.'); return; }
        cnt.push(nc); amt.push(Math.round(per * nc * 100) / 100); ops.push((mul ? '× ' : '÷ ') + v); typed = ''; STAGE.tone([[500 + cnt.length * 60, .05, .08, 'sine']]); draw(); }; };
      $('#tdv').onclick = apply(false); $('#tml').onclick = apply(true);
      $('#tun').onclick = function () { if (cnt.length > 1) { cnt.pop(); amt.pop(); ops.pop(); typed = ''; draw(); } };
      $('#tkk').onclick = function () { if (!typed) { PV.info('Work out the ?. Type it.'); return; } var v = +typed, ok = Math.abs(v - ans) < 0.001;
        finish(ok, money ? '$' + v.toFixed(2) : N(v) + ' cups', $('#tkk'), ok ? it.why : (Math.abs(v - (c + (t - q))) < 0.001 ? 'Adding does not keep it the same. Multiply. ' : v + ' is not it. ') + it.why); };
      draw(); };
    it.auto = function (wrong) { var key = function (s) { String(s).split('').forEach(function (ch) { if (ch === '.') $('#tkd').click(); else $('[data-tk="' + ch + '"]').click(); }); };
      if (t === 1) { key(q); $('#tdv').click(); } else if (t % q === 0) { key(t / q); $('#tml').click(); } else { key(q); $('#tdv').click(); key(t); $('#tml').click(); }
      var v = wrong ? Math.round((ans + (t > q ? 1 : 0.5)) * 100) / 100 : ans; key(money ? v.toFixed(2) : N(v)); $('#tkk').click(); };
    return it; };
  var I = {
    /* the price for one */
    rate: function () { var c = R(4, 80) * 5, q = R(3, 12), it = PV.pick(ITEMS);
      return { kind: 'pad', n: c / 100, max: 3, dec: true, say: 'How much for one? Use the dot.', show: Bs(q + ' ' + it[0] + ' for ' + $$(c * q)), short: q + ' for ' + $$(c * q),
        why: $$(c * q) + ' ÷ ' + q + ' = <b>' + $$(c) + '</b> for one ' + it[1] + '.' }; },
    /* the better buy: three deals, three different prices for one */
    buy: function () { for (;;) { var it = PV.pick(ITEMS), qs = [], cs = [], c0 = R(15, 250);
        while (qs.length < 3) { var q = R(2, 24); if (qs.indexOf(q) < 0) qs.push(q); }
        cs = [c0, c0 + R(2, 25), c0 + R(27, 60)];   /* the first is the cheapest for one */
        var deals = qs.map(function (q, i) { return q + ' ' + it[0] + ' for ' + $$(q * cs[i]); });
        if (new Set(deals).size < 3) continue;
        return G4.shuf({ kind: 'pick', say: 'Which is the better buy?', show: '<div class="tstory">Find the price for one ' + it[1] + '.</div>', opts: deals, right: 0, n: deals[0], short: 'better buy ' + it[0],
          why: 'For one: ' + qs.map(function (q, i) { return $$(cs[i]); }).join(', ') + '. <b>' + deals[0] + '</b> costs least for one.' }); } },
    /* a/b = n/d */
    solve: function () { for (;;) { var b = R(2, 12), a = R(1, 15), d = R(2, 40), n = a * d / b; if (d === b || n % 1 || n < 1 || n > 200 || a === b) continue;
        return { kind: 'pad', n: n, max: 3, say: 'Solve the proportion. What is n?', show: B(FR(a, b) + ' = ' + FR('n', d)), short: a + '/' + b + ' = n/' + d,
          why: (d % b === 0 ? 'The bottom × ' + d / b + ', so the top × ' + d / b + ': ' + a + ' × ' + d / b : a + ' × ' + d + ' ÷ ' + b + ' = ' + a * d + ' ÷ ' + b) + ' = <b>' + n + '</b>.' }; } },
    /* is the table proportional? */
    prop: function () { for (;;) { var xs = [], k = PV.pick([2, 3, 4, 5, 6, 7, 8, 1.5, 2.5]), yes = R(0, 1), c = yes ? 0 : R(1, 5);
        while (xs.length < 3) { var x = R(1, 10); if (xs.indexOf(x) < 0) xs.push(x); } xs.sort(function (u, v) { return u - v; });
        var ys = xs.map(function (x) { return k * x + c; }), k1 = Math.round(ys[0] / xs[0] * 100) / 100, k2 = k + (R(0, 1) || k < 2 ? 1 : -1);
        var no = 'No: y ÷ x changes', ky = 'Yes: k is ' + N(yes ? k : k1) + ', so y = ' + N(yes ? k : k1) + 'x', kw = 'Yes: k is ' + N(yes ? k2 : k) + ', so y = ' + N(yes ? k2 : k) + 'x';
        if (ky === kw) continue;
        var opts = yes ? [ky, no, kw] : [no, ky, kw];
        /* the two-right test, by value: only the right choice fits every row */
        var fits = function (o) { if (o === no) return !yes; var kk = +o.split('= ')[1].replace('x', ''); return xs.every(function (x, i) { return Math.abs(kk * x - ys[i]) < 1e-9; }); };
        if (opts.filter(fits).length !== 1 || !fits(opts[0])) continue;
        return G4.shuf({ kind: 'pick', say: 'Is the table proportional?', show: TAB(xs, ys), opts: opts, right: 0, n: opts[0], short: 'table ' + ys.join(','),
          why: 'y ÷ x: ' + xs.map(function (x, i) { return N(ys[i] / x); }).join(', ') + '. ' + (yes ? 'Always ' + N(k) + ': <b>y = ' + N(k) + 'x</b>.' : 'Not the same: <b>not proportional</b>.') }); } },
    /* y = kx: find k */
    k: function () { var x = R(2, 12), k = R(3, 20) / 2, y = k * x;
      return { kind: 'pad', n: k, max: 3, dec: true, say: 'y = kx. What is k?', show: Bs('x = ' + x + ', y = ' + N(y)), short: 'x ' + x + ', y ' + N(y), why: 'k = y ÷ x = ' + N(y) + ' ÷ ' + x + ' = <b>' + N(k) + '</b>.' }; },
    /* a recipe grows */
    story: function () { for (;;) { var a = R(1, 6), b = PV.pick([2, 3, 4, 5]), c = R(2, 12), v = a * c / b; if (c === b || Math.abs(v * 10 - Math.round(v * 10)) > 1e-9 || v > 60) continue;
        return { kind: 'pad', n: Math.round(v * 10) / 10, max: 3, dec: true, say: 'How many cups of flour?', show: '<div class="tstory">' + a + ' cup' + (a > 1 ? 's' : '') + ' of flour make ' + b + ' challahs. Abba bakes ' + c + ' challahs.</div>' + B(FR(a, b) + ' = ' + FR('n', c)), short: a + ' cups for ' + b,
          why: 'For one challah: ' + a + ' ÷ ' + b + ' = ' + N(a / b) + ' cups. For ' + c + ': ' + N(a / b) + ' × ' + c + ' = <b>' + N(v) + '</b> cups.' }; } }
  };
  var LEVELS = [
    { name: 'Level 1: the price for one', n: 2, gen: function (k) { return [function () { return tableAct('unit'); }, function () { return tableAct('scale'); }][k](); } },
    { name: 'Level 2: the better buy, the recipe', n: 2, gen: function (k) { return [I.buy, function () { return tableAct('recipe'); }][k](); } },
    { name: 'Level 3: proportional or not', n: 2, gen: function (k) { return [I.prop, function () { return tableAct('scale'); }][k](); } }
  ];
  var checkSet = function () { return [tableAct('unit'), tableAct('scale'), I.buy(), tableAct('recipe'), I.prop(), tableAct('scale')]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var ROLL = { icon: GOODS[0][2], lab1: 'rolls', lab2: 'price', money: true };
  var SH = function (o) { return function () { shelf(Object.assign({}, ROLL, o)); }; };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  /* another way: count up by the pack (twice the pack, then half a pack) */
  var reteach = function (sc, back) { again(sc, back, 'Another way: count by <em>packs</em>.', [
      { draw: SH({ pack: 4, tag: '$3.00', cnt: [4], amt: [3], ops: [] }), line: '4 rolls cost $3.00. How much for 10?' },
      { draw: SH({ pack: 4, tag: '$3.00', cnt: [4, 8], amt: [3, 6], ops: ['× 2'] }), line: 'Two packs: 8 rolls cost $6.00.' },
      { draw: SH({ pack: 4, tag: '$3.00', cnt: [4, 8, 2], amt: [3, 6, 1.5], ops: ['× 2', '÷ 4'] }), line: 'Half a pack: 2 rolls cost $1.50.' },
      { draw: SH({ pack: 4, tag: '$3.00', cnt: [4, 8, 2], amt: [3, 6, 1.5], ops: ['× 2', '÷ 4'], note: '8 + 2 = 10 rolls: $6.00 + $1.50 = $7.50' }), line: '8 rolls and 2 rolls: $6.00 + $1.50 = $7.50.' }],
    function () { return tableAct('scale'); }, 'Get to one first. Then multiply.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('How much for <em>one</em>?') + '<p class="hline">6 rolls cost $4.20. We need 10.</p>');
    shelf(Object.assign({}, ROLL, { pack: 6, tag: '$4.20', cnt: [6], amt: [4.2], ops: [], note: 'How much for 10 rolls?' })); PV.next('Let\'s find out');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.9, max: 2, dec: true, say: 'Warm-up! Divide.', show: B('3.60 ÷ 4 = ' + Q), short: '3.60 ÷ 4', why: '36 ÷ 4 = 9. <b>0.9</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up! Make them equal.', show: B(FR(3, 5) + ' = ' + FR(Q, 20)), short: '3/5 = ?/20', why: '5 × 4 = 20, so 3 × 4 = <b>12</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the price for one', run: function (sc) {
    demo(sc, 'A <em>unit rate</em> is the price for one.', [
      { draw: SH({ pack: 4, tag: '$3.60', cnt: [4], amt: [3.6], ops: [] }), line: '4 rolls cost $3.60.' },
      { draw: SH({ pack: 4, tag: '$3.60', cnt: [4, 1], amt: [3.6, null], ops: ['÷ 4'], ask: 1 }), line: 'Get to 1 roll: ÷ 4. Do it to both rows.' },
      { draw: SH({ pack: 4, tag: '$3.60', cnt: [4, 1], amt: [3.6, 0.9], ops: ['÷ 4'], note: 'The unit rate: $0.90 a roll' }), line: '$3.60 ÷ 4 = $0.90. One roll costs $0.90.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide both rows by how many are in the pack.', false]; PV.ask(sc, tableAct('unit'), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: the better buy', run: function (sc) {
    G4.worked(sc, 'The better buy costs <em>less for one</em>.', [Bs('12 bowls for $3.00'), Bs('$3.00 ÷ 12 = $0.25'), Bs('20 bowls for $4.40'), Bs('$4.40 ÷ 20 = $0.22'), Bs('$0.22 < $0.25')],
      ['The small box.', 'One bowl costs $0.25.', 'The big box.', 'One bowl costs $0.22.', 'The big box is the better buy.'], 'Find the price for one. The smaller price wins.');
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the price for one in each deal.', true]; PV.ask(sc, I.buy(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: how much for 10', run: function (sc) {
    demo(sc, 'Do the same to <em>both</em> rows.', [
      { draw: SH({ pack: 6, tag: '$4.20', cnt: [6], amt: [4.2], ops: [] }), line: '6 rolls cost $4.20. How much for 10?' },
      { draw: SH({ pack: 6, tag: '$4.20', cnt: [6, 1], amt: [4.2, 0.7], ops: ['÷ 6'] }), line: 'First get to 1: ÷ 6. One roll: $0.70.' },
      { draw: SH({ pack: 6, tag: '$4.20', cnt: [6, 1, 10], amt: [4.2, 0.7, null], ops: ['÷ 6', '× 10'], ask: 2 }), line: 'Then × 10 to get 10 rolls.' },
      { draw: SH({ pack: 6, tag: '$4.20', cnt: [6, 1, 10], amt: [4.2, 0.7, 7], ops: ['÷ 6', '× 10'], note: '$0.70 × 10 = $7.00' }), line: '$0.70 × 10 = $7.00.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Find the price for one roll first.', true];
    PV.ask(sc, { kind: 'who', say: '6 rolls cost $4.20. 10 rolls cost?', show: Bs('6 for $4.20. 10 for ?'),
      opts: [{ name: 'Avrumi', say: '$8.20. 4 more rolls, $4 more.', pic: PIC.avrumi }, { name: 'Binyamin', say: '$7.00. $0.70 each, × 10.', pic: PIC.binyamin }, { name: 'Tzvi', say: '$2.52. 4.20 × 6 ÷ 10.', pic: PIC.tzvi }], right: 1,
      why: 'One roll: $4.20 ÷ 6 = $0.70. Ten: <b>$7.00</b>. Avrumi added $4 for 4 more rolls. Tzvi turned it upside down.', pay: 'Binyamin is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Get to 1 first. Then multiply.', false]; PV.ask(sc, tableAct('scale'), 'learn', PV.go); } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: proportional', run: function (sc) {
    G4.worked(sc, 'Proportional: y ÷ x is <em>the same</em>.', [TAB([1, 2, 3], [4, 8, 12]), TAB([1, 2, 3], [4, 8, 12]) + Bs('y = 4x'), TAB([1, 2, 3], [5, 9, 13]), TAB([1, 2, 3], [5, 9, 13]) + Bs('5, 4.5, 4.33...')],
      ['4 ÷ 1, 8 ÷ 2, 12 ÷ 3: all 4.', 'It is proportional: y = 4x. k is 4.', 'Now 5, 9, 13.', '5 ÷ 1 is 5. 9 ÷ 2 is 4.5. Not the same.'], 'Same y ÷ x in every row: y = kx.');
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find y ÷ x in every row.', true]; PV.ask(sc, I.prop(), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Get to 1 challah first.', false]; PV.ask(sc, tableAct('recipe'), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Find the price for <em>one</em>. Do the same to both rows.', pic: PIC.scene, alt: PIC.alt, title: 'Your better buys', home: 'At the store, find the price for one of something your family buys.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L08.01' }, shufPicks: true, id: 'g7-prop8', skill: 'I can find a unit rate and solve a proportion.', builds: 'Ratios, and dividing decimals', grower: { label: 'Better buys', slots: 24 }, reteach: reteach, screens: S }); });
})();
