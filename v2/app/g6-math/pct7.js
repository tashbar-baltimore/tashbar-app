/* v2/app/g6-math/pct7.js: Level 6 Math, percent of a number, a sale price and a total with tax (MATH.ALG.L07.03 on the map; 6.RP.A.3c).
   I can find a percent of a number, a sale price and a total with tax. Builds on g6-math fdp7 (a percent as a decimal and a fraction).
   No interest here: interest is ribbis, taught with its halacha in g7-math int8.
   Story (scene mode, 2026-12-21, seat L-68): the bakery counter (bake-counter-wide), the week before Rosh Hashanah. A honey cake on a long
   tray (bake-sheet-tray) is the whole price, 100%. It is cut in 10 equal pieces (each 10%) or in 4 (each 25%). He taps the pieces for
   the percent asked; for a sale he taps the pieces taken off and sees what is left to pay. He taps the cake that costs least of three.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows): today, warm-ups, Watch me then Together for each way, a short try of 6, the check.
   Model: the percent bar, here the cake cut in 10 or 4 (drawn cut lines on the real picture); the method (RULES 18): change the percent to a
   decimal and multiply; a sale takes the part off; tax adds it on.
   Kinds: part (act: a percent of a price), off (act: a sale), least (act: the lowest of three), pad (any percent; a total with
   Maryland's 6% tax; maaser, a Torah Math word problem), who.
   Two-right test: a percent is a whole number of pieces, so one count of pieces only is right; the three final prices in "least" are at
   least $1 apart. Mistake met head-on: 25% off $60 is $35 (he took away 25 dollars). Who's right turn: Dovid. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/bake-counter-wide.webp', alt: 'A warm kosher bakery counter at sunset with shelves of challah and a glass case of rugelach',
    tray: '/pics/bake-sheet-tray.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var ASP = 619 / 1100, TA = 344 / 1100;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var money = function (v) { v = Math.round(v * 100) / 100; return '$' + (v % 1 ? v.toFixed(2) : String(v)); };
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var host = function (h) { var el = $('#pvspots'); if (el) el.innerHTML = '<div style="position:absolute;left:2%;top:3%;width:96%;height:94%;border-radius:18px;background:rgba(255,250,235,.72);pointer-events:none"></div>' + h; };
  /* one honey cake on its tray at left x, top y, width w (in %); the cake is 8-92.7% across the picture and 11-87% down.
     o = { parts, sel: [i], gone: true (sel are taken off), tap, lab: true (each piece shows its price), P } */
  var cake = function (x, y, w, o) { var h = w * TA / ASP, cx = x + w * 0.08, cw = w * 0.847, cy = y + h * 0.11, ch = h * 0.76, pw = cw / o.parts, s = '';
    s += '<img src="' + PIC.tray + '" alt="" style="position:absolute;left:' + x + '%;top:' + y + '%;width:' + w + '%;pointer-events:none">';
    for (var i = 0; i < o.parts; i++) { var on = (o.sel || []).indexOf(i) >= 0, cls = 'pv-cpc' + (on ? (o.gone ? ' gone' : ' on') : ''),
        st = 'left:' + (cx + pw * i) + '%;top:' + cy + '%;width:' + pw + '%;height:' + ch + '%', t = (o.lab || (on && !o.hide)) && o.P ? money(o.P / o.parts) : '';
      s += o.tap ? '<button class="' + cls + '" data-pc="' + i + '" aria-label="piece ' + (i + 1) + '" style="' + st + '">' + t + '</button>' : '<div class="' + cls + '" style="' + st + '">' + t + '</div>'; }
    return s; };
  var whole = function (P, parts, sel, gone, tap, lab, note, hide) { host(cake(5, 10, 90, { parts: parts, sel: sel, gone: gone, tap: tap, lab: lab, P: P, hide: hide }) +
    '<div class="pv-vlab big" style="left:50%;top:68%">The whole cake: 100% = ' + money(P) + '</div>' + (note ? '<div class="pv-vlab big" style="left:50%;top:82%">' + note + '</div>' : '')); };
  /* the act: tap the pieces. mode 'of': the percent asked; mode 'off': the part taken off in a sale */
  var partAct = function (mode, parts) { parts = parts || (R(0, 2) ? 10 : 4);
    var k = parts === 10 ? R(1, 9) : R(1, 3), p = k * 100 / parts, P = parts === 10 ? R(2, 20) * 10 : R(2, 20) * 4, part = r2(P * p / 100), pay = r2(P - part);
    while (parts === 10 && (k === 5) && R(0, 1)) k = R(1, 9), p = k * 10, part = r2(P * p / 100), pay = r2(P - part);
    var it = { kind: mode === 'off' ? 'off' : 'part', act: true, drawn: 1, parts: parts, P: P, p: p, k: k, ans: k,
      n: mode === 'off' ? money(pay) : money(part), say: mode === 'off' ? 'The cake costs ' + money(P) + '. Today: ' + p + '% off.' : 'Find ' + p + '% of ' + money(P) + '.',
      show: tell(mode === 'off' ? 'Tap the part taken off.' : 'The cake is cut in ' + parts + ' equal pieces. Tap ' + p + '%.'),
      short: mode === 'off' ? p + '% off ' + money(P) : p + '% of ' + money(P), pay: mode === 'off' ? 'He pays ' + money(pay) + '!' : money(part) + '!',
      why: 'Each piece is ' + 100 / parts + '%: ' + money(P) + ' ÷ ' + parts + ' = ' + money(P / parts) + '. ' + p + '% is ' + k + (k > 1 ? ' pieces' : ' piece') + ': <b>' + money(part) + '</b>' +
        (mode === 'off' ? ' off. He pays ' + money(P) + ' − ' + money(part) + ' = <b>' + money(pay) + '</b>.' : '.') };
    it.draw = function (sc, head, finish) { var sel = [], stage = 0, typed = '';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="pbt"><button class="trade" id="pck">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () {
        whole(P, parts, sel, mode === 'off', !stage, false, '', true);
        $('#rl').textContent = sel.length ? (mode === 'off' ? 'Taken off: ' + sel.length + (sel.length > 1 ? ' pieces' : ' piece') : 'You took ' + sel.length + (sel.length > 1 ? ' pieces' : ' piece')) : 'Tap the pieces.';
        $$('[data-pc]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.pc, j = sel.indexOf(i); if (j >= 0) sel.splice(j, 1); else sel.push(i); STAGE.tone([[400 + sel.length * 30, .05, .08, 'sine']]); draw(); }; }); };
      /* step 2: the dollars, on a small keypad */
      var money2 = function () { stage = 1; draw();
        $('#rl').innerHTML = (mode === 'off' ? 'He pays: ' : p + '% of ' + money(P) + ': ') + '<b id="pty">$?</b>';
        var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-pk="' + (d % 10) + '">' + (d % 10) + '</button>';
        $('#pbt').innerHTML = keys + '<button class="trade pv-key" id="pkb">⌫</button><button class="trade" id="pkk">Check</button>';
        var line = function () { $('#pty').textContent = '$' + (typed || '?'); };
        $$('[data-pk]').forEach(function (b) { b.onclick = function () { if (typed.length < 4) { typed += b.dataset.pk; line(); } }; });
        $('#pkb').onclick = function () { typed = typed.slice(0, -1); line(); };
        $('#pkk').onclick = function () { if (!typed) { PV.info('Type the dollars first.'); return; } var v = +typed, want = mode === 'off' ? pay : part;
          finish(v === want, '$' + v, $('#pkk'), v === want ? it.why : '$' + v + ' is not it. ' + it.why); }; };
      $('#pck').onclick = function () { if (!sel.length) { PV.info('Tap a piece first.'); return; }
        if (sel.length !== k) { finish(false, sel.length, $('#pck'), sel.length + (sel.length > 1 ? ' pieces are ' : ' piece is ') + sel.length * 100 / parts + '%, not ' + p + '%. ' + it.why); return; }
        STAGE.tone([[660, .05, .1, 'sine']]); money2(); };
      draw(); };
    it.auto = function (wrong) { var c = wrong ? (k < parts - 1 ? k + 1 : k - 1) : k; for (var i = 0; i < c; i++) $('[data-pc="' + i + '"]').click(); $('#pck').click();
      if (wrong) return; String(mode === 'off' ? pay : part).split('').forEach(function (d) { $('[data-pk="' + d + '"]').click(); }); $('#pkk').click(); };
    return it; };
  /* the act: three cakes, each its own price and sale; tap the one that costs least */
  var leastAct = function () { for (;;) { var sh = [], i;
    for (i = 0; i < 3; i++) { var P = R(8, 20) * 4, p = i === 2 ? 0 : [10, 20, 25, 50][R(0, 3)]; sh.push({ P: P, p: p, f: r2(P * (100 - p) / 100) }); }
    sh.sort(function () { return Math.random() - .5; });
    var f = sh.map(function (s) { return s.f; }).sort(function (a, b) { return a - b; }); if (f[1] - f[0] < 1 || f[2] - f[1] < 1) continue;
    var w = sh.map(function (s) { return s.f; }).indexOf(f[0]), nm = ['Cake A', 'Cake B', 'Cake C'];
    var it = { kind: 'least', act: true, drawn: 1, cakes: sh, ans: w, n: nm[w], say: 'Which cake costs the least?', show: tell('Find what each one costs today.'), short: 'least',
      why: sh.map(function (s, j) { return nm[j] + ' ' + money(s.f); }).join(', ') + '. <b>' + nm[w] + '</b>.', pay: nm[w] + '!' };
    it.draw = function (sc, head, finish) {
      PV.show(sc, head + STAGE.say(it.say) + it.show); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var h = ''; sh.forEach(function (s, j) { var y = 7 + j * 30;
        h += cake(4, y, 50, { parts: 1, P: 0 }) + '<div class="pv-vlab big" style="left:76%;top:' + (y + 14) + '%">' + nm[j] + ': ' + money(s.P) + (s.p ? ', ' + s.p + '% off' : ', no sale') + '</div>' +
          '<button class="pv-grp" data-lc="' + j + '" aria-label="' + nm[j] + '" style="left:3%;top:' + (y - 1) + '%;width:94%;height:27%"></button>'; });
      host(h);
      $$('[data-lc]').forEach(function (b) { b.onclick = function () { b.classList.add('on'); finish(+b.dataset.lc === w, nm[+b.dataset.lc], b, it.why); }; }); };
    it.auto = function (wrong) { $('[data-lc="' + (wrong ? (w + 1) % 3 : w) + '"]').click(); };
    return it; } };
  var I = {
    part: function () { return partAct('of'); },
    off: function () { return partAct('off'); },
    least: function () { return leastAct(); },
    /* any percent: change it to a decimal and multiply */
    any: function () { for (;;) { var p = [5, 15, 20, 30, 35, 40, 60, 80, 12, 45][R(0, 9)], N = R(2, 30) * 20, v = r2(N * p / 100); if (v % 1) continue;
      return { kind: 'pad', n: v, max: 3, say: 'Find ' + p + '% of ' + N + '.', show: B(p + '% of ' + N + ' = ?'), short: p + '% of ' + N,
        why: p + '% = ' + p / 100 + '. ' + p / 100 + ' × ' + N + ' = <b>' + v + '</b>.' }; } },
    /* a total with Maryland's 6% tax */
    tax: function () { var P = [5, 10, 15, 20, 25, 30, 40, 50, 60, 80][R(0, 9)], t = r2(P * 0.06), tot = r2(P + t);
      return { kind: 'pad', n: tot, max: 5, dec: true, say: 'What is the total with tax?', show: tell('A honey cake costs ' + money(P) + '. The tax is 6%.'), short: money(P) + ' + 6%',
        why: '6% of ' + money(P) + ' is 0.06 × ' + P + ' = ' + money(t) + '. ' + money(P) + ' + ' + money(t) + ' = <b>' + money(tot) + '</b>.' }; },
    /* Torah Math: maaser is 10% of what he earns */
    maaser: function () { var N = R(3, 40) * 10, keep = R(0, 1);
      return { kind: 'pad', n: keep ? N * 9 / 10 : N / 10, max: 3, say: keep ? 'How much does he keep?' : 'How much is his maaser?', show: tell('Dovi earned $' + N + ' shoveling snow. He gives 10% as maaser.'), short: 'maaser of $' + N,
        why: '10% of $' + N + ' is $' + N / 10 + '.' + (keep ? ' $' + N + ' − $' + N / 10 + ' = <b>$' + N * 9 / 10 + '</b>.' : ' <b>$' + N / 10 + '</b>.') }; }
  };
  var LEVELS = [
    { name: 'Level 1: a percent of a price', n: 2, gen: function (k) { return [function () { return partAct('of', 10); }, function () { return partAct('of', 4); }][k](); } },
    { name: 'Level 2: sales and tax', n: 2, gen: function (k) { return [I.off, I.tax][k](); } },
    { name: 'Level 3: the best price', n: 2, gen: function (k) { return [I.least, PV.rnd(0, 1) ? I.any : I.maaser][k](); } }
  ];
  var checkSet = function () { return [partAct('of', 10), partAct('of', 4), I.off(), I.least(), I.tax(), I.off()]; };
  var S = [], bx = { stars: 1 };
  /* "Watch me" at the counter: each step { line, draw: function } */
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
  var reteach = function (sc, back) { again(sc, back, 'Another way: price <em>each piece</em>.', [
      { draw: function () { whole(50, 10, [], false, false, false); }, line: 'The whole cake costs $50.' },
      { draw: function () { whole(50, 10, [], false, false, true); }, line: '10 equal pieces: $50 ÷ 10 = $5 each.' },
      { draw: function () { whole(50, 10, [0, 1, 2], false, false, true, '3 pieces: $15'); }, line: 'Each piece is 10%. 30% is 3 pieces.' },
      { draw: function () { whole(50, 10, [0, 1, 2], false, false, true, '3 pieces: $15'); }, line: '3 × $5 = $15.' }],
    function () { return partAct('of', 10); }, 'Each piece is 10%. Count the pieces you need.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Percent: a part out of <em>100</em>.') + '<p class="hline">Before Rosh Hashanah, the bakery sells honey cake.</p>');
    whole(40, 10, [], false, false, false);
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 75, max: 2, say: 'Warm-up! Change it to a percent.', show: B('3/4 = ?%'), short: '3/4 to %', why: '3/4 = 75/100 = <b>75%</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.06, max: 3, dec: true, say: 'Warm-up! Change it to a decimal.', show: B('6% = ?'), short: '6% to decimal', why: '2 places left: <b>0.06</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: a percent of a price', run: function (sc) {
    demo(sc, 'Find <em>10%</em> first.', [
      { draw: function () { whole(60, 10, [], false, false, false); }, line: 'The whole cake is 100%: $60.' },
      { draw: function () { whole(60, 10, [], false, false, true); }, line: '10 equal pieces. Each is 10%: $60 ÷ 10 = $6.' },
      { draw: function () { whole(60, 10, [0, 1, 2], false, false, true, '3 pieces: $18'); }, line: '30% is 3 pieces: 3 × $6 = $18.' },
      { draw: function () { whole(60, 4, [0], false, false, true, '1 piece: $15'); }, line: 'Cut in 4: each piece is 25%. 25% of $60 = $15.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['10 pieces: each one is 10%.', false]; PV.ask(sc, partAct('of', 10), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['4 pieces: each one is 25%.', false]; PV.ask(sc, partAct('of', 4), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: a sale', run: function (sc) {
    demo(sc, 'A sale: take the part <em>off</em>.', [
      { draw: function () { whole(60, 4, [], false, false, false); }, line: 'The cake costs $60. Today: 25% off.' },
      { draw: function () { whole(60, 4, [0], true, false, true, 'Off: $15'); }, line: '25% is 1 piece of 4: $15 off.' },
      { draw: function () { whole(60, 4, [0], true, false, true, 'He pays $45'); }, line: 'He pays $60 − $15 = $45.' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['25% is not 25 dollars.', true];
    PV.ask(sc, { kind: 'who', say: '$60, 25% off. Who\'s right?', show: tell('A honey cake costs $60. Today: 25% off.'),
      opts: [{ name: 'Tzvi', say: '$60 − $25 = $35.', pic: PIC.tzvi }, { name: 'Dovid', say: '25% is 1/4. $60 ÷ 4 = $15 off. $45.', pic: PIC.dovid }, { name: 'Avrumi', say: '25% of $60 is $15. He pays $15.', pic: PIC.avrumi }], right: 1,
      why: '25% of $60 is $15 off. $60 − $15 = <b>$45</b>. Tzvi took off 25 dollars. Avrumi forgot to take it off.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the pieces for the percent off.', false]; PV.ask(sc, I.off(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: tax', run: function (sc) {
    demo(sc, 'Tax: add the part <em>on</em>.', [
      { draw: function () { whole(20, 10, [], false, false, false); }, line: 'A cake costs $20. The tax is 6%.' },
      { draw: function () { whole(20, 10, [], false, false, false, '6% = 0.06'); }, line: '6% = 0.06.' },
      { draw: function () { whole(20, 10, [], false, false, false, '0.06 × 20 = $1.20'); }, line: '0.06 × $20 = $1.20 tax.' },
      { draw: function () { whole(20, 10, [], false, false, false, '$20 + $1.20 = $21.20'); }, line: 'He pays $20 + $1.20 = $21.20.' }]);
  } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['0.06 times the price. Add it on.', true]; PV.ask(sc, I.tax(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Percent to decimal, then <em>times</em>.', pic: PIC.scene, alt: PIC.alt, title: 'The honey cakes are sold', home: 'Find a sale sign. Work out the new price.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L07.03', lv: 'PU' }, shufPicks: true, id: 'g6-pct7', skill: 'I can find a percent of a number, a sale price and a total with tax.', builds: 'Level 6: fractions, decimals and percents', grower: { label: 'Cakes sold', slots: 24 }, reteach: reteach, screens: S }); });
})();
