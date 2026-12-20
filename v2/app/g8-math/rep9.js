/* v2/app/g8-math/rep9.js: Level 8 Math, repeating decimals to fractions (MATH.NUM.L09.04 on the map; 8.NS.A.1, Pre-Algebra ch. 9).
   I can turn a repeating decimal into a fraction. Builds on g8-math real9 (rational numbers: decimals that end or repeat).
   Story (scene mode, HoS 2026-12-20): Reb Yehuda cuts boards for the new hall. 1 m cut into 3 equal pieces: each is 1 ÷ 3 m, and the
   tape reads 0.333... The yard stays on every screen with the board on it; the pieces he gets right go on the lumber pile.
   Model (traditional, RULES 18): long division shows why it repeats (the same remainder comes back). One digit repeats: over 9
   (0.777... = 7/9). Two digits repeat: over 99 (0.272727... = 27/99 = 3/11): times 100 lines the repeats up, take away x.
   A digit before the repeat: x = 0.1666..., 10x = 1.666..., 100x = 16.666..., take away: 90x = 15, x = 1/6.
   Acts (it.draw): 'barput' he cuts the board into b, sees a ÷ b written out, and taps the digits that repeat (the bar goes over
   them); 'times10' x and 10x (or 100x) in rows lined up at the point: he taps × 10 until the digits after the point match.
   Also pad (the top or bottom of a fraction), pick (the simplest fraction; what a bar means), who.
   Two-right test (PROMPT-V6 section 4): the bar is right at the first repeat or any later whole repeat of the same length; the
   simplest-fraction pick offers three different values; every key is worked again by docs/v2-all/program/l8-checks/chkl8d.js.
   Mistake met head-on: 0.272727... = 27/100 (treated as a decimal that ends). Big moment: five boards.
   Who's right? turn: Dovid (est9 Tzvi, pyth9 Avrumi). Oops: Tzvi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var bar = function (s) { return '<span style="border-top:3px solid currentColor;padding-top:2px">' + s + '</span>'; };
  /* 0.ddd... and 0.ababab... written out */
  var rep1 = function (d) { return '0.' + d + d + d + d + '...'; };
  var rep2 = function (ab) { return '0.' + ab + ab + ab + '...'; };
  var two = function () { var ab; do { ab = R(10, 98); } while (ab % 11 === 0 || gcd(ab, 99) === 1 && R(0, 1)); return ab; };   /* never 11, 22 ...: those are one digit repeating */
  var simple = function (a, b) { var g = gcd(a, b); return (a / g) + '/' + (b / g); };
  var ONE = [[1, 6, '0.1666...'], [1, 12, '0.08333...'], [1, 15, '0.0666...'], [2, 15, '0.1333...'], [1, 18, '0.0555...'], [7, 18, '0.3888...'], [1, 30, '0.0333...'], [7, 30, '0.2333...'], [1, 45, '0.0222...'], [5, 6, '0.8333...']];
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var I = {
    /* divide: which digits repeat? */
    div: function () { var c = PV.pick([[1, 3], [2, 3], [1, 9], [4, 9], [7, 9], [2, 11], [3, 11], [5, 11], [7, 11], [4, 33]]), a = c[0], b = c[1], q = a / b, rd = b % 11 === 0 ? Math.round(q * 99) : Math.round(q * 9);
      return { kind: 'pad', n: rd, max: 2, say: 'Divide. Which digits repeat?', show: Bs(a + ' ÷ ' + b), short: a + ' ÷ ' + b,
        why: a + ' ÷ ' + b + ' = ' + (b % 11 === 0 ? rep2(rd) : rep1(rd)) + '. The same remainder keeps coming back: <b>' + rd + '</b> repeats.' }; },
    /* one digit repeats: over 9 */
    one: function () { var d = R(1, 8);
      return { kind: 'pad', n: d, max: 1, say: 'What number goes on top?', show: Bs(rep1(d) + ' = ' + Q + '/9'), short: rep1(d), why: 'One digit repeats: ' + d + ' over 9. <b>' + d + '/9</b>.' }; },
    /* two digits repeat: over 99 */
    two: function () { var ab = two();
      return { kind: 'pad', n: ab, max: 2, say: 'What number goes on top?', show: Bs(rep2(ab) + ' = ' + Q + '/99'), short: rep2(ab), why: 'Two digits repeat: ' + ab + ' over 99. <b>' + ab + '/99</b>.' }; },
    /* the simplest fraction */
    simp: function () { var w = kb(2, 'sp'), t, b, s, x;
      if (w) { do { t = R(1, 8); } while (gcd(t, 9) === 1); b = 9; x = rep1(t); } else { do { t = two(); } while (gcd(t, 99) === 1); b = 99; x = rep2(t); }
      s = simple(t, b);
      return G4.shuf({ kind: 'pick', say: 'Which fraction is it, in simplest form?', show: Bs(x), opts: [s, simple(t, w ? 10 : 100), simple(t, 90)], right: 0, n: s, short: 'simplest ' + x,
        why: t + '/' + b + '. Divide top and bottom by ' + gcd(t, b) + ': <b>' + s + '</b>.' }); },
    /* what the bar means */
    bar: function () { var ab = two(), a = String(ab)[0], b2 = String(ab)[1];
      return G4.shuf({ kind: 'pick', say: 'What does the bar mean?', show: Bs('0.' + bar(String(ab))), opts: [rep2(ab), '0.' + a + b2 + b2 + b2 + b2 + b2 + '...', '0.' + ab], right: 0, n: rep2(ab), short: 'bar ' + ab,
        why: 'The bar sits over ' + ab + ': both digits repeat. <b>' + rep2(ab) + '</b>.' }); },
    /* a digit before the repeat: 1/? */
    mixed: function () { var o = ONE[R(0, ONE.length - 1)], top = o[0] !== 1;
      return { kind: 'pad', n: top ? o[0] : o[1], max: 2, say: top ? 'What number goes on top?' : 'What number goes on the bottom?', show: Bs(o[2] + ' = ' + (top ? Q + '/' + o[1] : '1/' + Q)), short: o[2],
        why: 'x = ' + o[2] + '. Times ' + (o[2].length > 9 ? '100 and times 1,000' : '10 and times 100') + ', take away, then simplify: <b>' + o[0] + '/' + o[1] + '</b>. Check: ' + o[0] + ' ÷ ' + o[1] + ' = ' + o[2] + '.' }; },
    /* check by dividing back */
    back: function () { var d = R(1, 8), g = gcd(d, 9);
      return { kind: 'pad', n: d, max: 1, say: 'Divide back. Which digit repeats?', show: Bs(d / g + '/' + 9 / g + ' = 0.' + Q + Q + Q + '...'), short: 'back ' + d + '/9',
        why: d / g + ' ÷ ' + 9 / g + ' = ' + rep1(d) + ': <b>' + d + '</b>.' }; }
  };
  var PIC = { scene: '/pics/m2-site-bg.webp', alt: 'A sunny building site beside a brick shul: the first walls of a new hall, bricks, boards and a cement mixer',
    done: '/pics/m2-site-hall-done.webp', doneAlt: 'The new hall finished, with a tiled entrance, and men and boys at the door in the evening light',
    dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', yehuda: '/pics/core-c45-cast-yehuda.webp' };
  var BOARD = '/pics/m2-cut-board.webp';
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  /* ---- the board on the yard: 1 m, cut into b equal pieces; the first 'take' pieces lifted. Box x 14..86 %, y 66..82 % ---- */
  var board = function (b, take, lab) { var h = '', W = 72, g = b > 1 ? Math.min(1.2, 8 / b) : 0, w = W / b;
    for (var i = 0; i < b; i++) { var up = i < take;
      h += '<div style="position:absolute;left:' + (14 + i * w + g / 2) + '%;top:' + (up ? 56 : 66) + '%;width:' + (w - g) + '%;height:16%;background:url(' + BOARD + ') ' + (b > 1 ? i / (b - 1) * 100 : 0) + '% 50%/' + b * 100 + '% 100% no-repeat;' +
        (up ? 'outline:3px solid #ffd23f;outline-offset:1px;' : '') + 'border-radius:2px;transition:top .3s"></div>'; }
    if (lab) h += '<div style="position:absolute;left:14%;top:84%;width:72%;text-align:center;font-weight:900;font-size:clamp(14px,2.2vw,22px);color:#fff;text-shadow:0 0 4px #2a1a08,0 0 2px #2a1a08">' + lab + '</div>';
    var host = $('#pvspots'); if (host) host.innerHTML = h; };
  /* a ÷ b to n digits after the point (long division), and where the repeat starts and how long it is */
  var divd = function (a, b, n) { var r = a % b, s = '', seen = {}, pre = -1, per = 0;
    for (var i = 0; i < n; i++) { if (pre < 0 && seen[r] !== undefined) { pre = seen[r]; per = i - seen[r]; } if (seen[r] === undefined) seen[r] = i; r *= 10; s += Math.floor(r / b); r %= b; }
    return { d: s, pre: pre, per: per }; };
  var dotted = function (a, b) { var o = divd(a, b, 10); return '0.' + o.d.slice(0, o.pre + 2 * o.per + (o.per === 1 ? 1 : 0)) + '...'; };
  /* put the bar: the digits of a ÷ b; he taps the first and the last digit that repeat (one tap for one digit); Check */
  var barAct = function (o) { var q = divd(o.a, o.b, 9), ans = q.d.substr(q.pre, q.per);
    var it = { kind: 'barput', act: true, drawn: 1, a: o.a, b: o.b, digits: q.d, pre: q.pre, per: q.per, ans: ans, say: o.say || 'Put the bar over the digits that repeat.',
      show: tell(o.story || ('Cut 1 m into ' + o.b + '. Take ' + o.a + (o.a === 1 ? ' piece.' : ' pieces.'))) + Bs(o.a + ' ÷ ' + o.b),
      short: 'bar ' + o.a + '/' + o.b, n: ans, pay: o.pay || (ans + ' repeats!'), who: o.who,
      why: o.a + ' ÷ ' + o.b + ' = 0.' + q.d + '... ' + (q.pre ? 'After ' + q.d.slice(0, q.pre) + ', ' : '') + '<b>' + ans + '</b> repeats.' };
    it.draw = function (sc, head, finish, quiet) { var s0 = -1, s1 = -1;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="pv-digs" id="dg"></div><div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="bpk">Check</button></div>');
      board(o.b, o.a, o.a + '/' + o.b + ' m'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var lo = function () { return Math.min(s0, s1); }, hi = function () { return Math.max(s0, s1); };
      var draw = function () { var h = '<span class="pv-dig0">0.</span>';
        for (var i = 0; i < q.d.length; i++) { var on = s0 >= 0 && i >= lo() && i <= hi(); h += '<button class="pv-dig' + (on ? ' on' : '') + '" data-dg="' + i + '" aria-label="digit ' + q.d[i] + '">' + q.d[i] + '</button>'; }
        $('#dg').innerHTML = h + '<span class="pv-dig0">...</span>';
        $('#rl').textContent = s0 < 0 ? 'Tap the first digit that repeats.' : quiet ? '' : 'Bar over ' + q.d.slice(lo(), hi() + 1) + '. Tap again to change.';
        $$('[data-dg]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.dg; if (s0 < 0 || s1 !== s0) { s0 = i; s1 = i; } else s1 = i; STAGE.tone([[500 + i * 30, .04, .06, 'sine']]); draw(); }; }); };
      $('#bpk').onclick = function () { if (s0 < 0) { PV.info('Tap a digit first.'); return; } var a = lo(), len = hi() - a + 1;
        var ok = len === q.per && a >= q.pre && (a - q.pre) % q.per === 0;
        finish(ok, q.d.slice(a, a + len), $('#bpk'), (ok ? '' : len !== q.per ? 'The repeat is ' + q.per + (q.per === 1 ? ' digit' : ' digits') + ' long. ' : 'Start where the repeat starts. ') + it.why); };
      draw(); };
    it.auto = function (wrong) { var a = q.pre, z = q.pre + q.per - 1 + (wrong ? 1 : 0); $('[data-dg="' + a + '"]').click(); setTimeout(function () { if (z !== a) $('[data-dg="' + z + '"]').click(); setTimeout(function () { $('#bpk').click(); }, 30); }, 30); };
    return it; };
  /* line up the repeats: x = 0.abab...; he times it by 10 until the digits after the point match; Check */
  var slideAct = function (o) { var q = divd(o.a, o.b, 12), per = q.per;
    var it = { kind: 'times10', act: true, drawn: 1, a: o.a, b: o.b, digits: q.d, per: per, ans: per, say: o.say || 'Times 10 until the repeats line up.',
      show: tell(o.story || 'The tape reads ' + dotted(o.a, o.b) + ' m.'), short: 'line up ' + dotted(o.a, o.b), n: (per === 1 ? '10x' : '100x'), who: o.who,
      pay: o.pay || (per === 1 ? '10x − x: over 9!' : '100x − x: over 99!'),
      why: (per === 1 ? '10x' : '100x') + ' = ' + q.d.slice(0, per) + '.' + q.d.slice(per, per + 4) + '... and x = 0.' + q.d.slice(0, 4) + '... Take away: ' + (per === 1 ? '9x' : '99x') + ' = ' + (+q.d.slice(0, per)) + '. <b>x = ' + (+q.d.slice(0, per)) + '/' + (per === 1 ? 9 : 99) + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var s = 0, P = ['x', '10x', '100x', '1,000x'];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="pv-rows" id="rw"></div><div class="hopbtns"><button class="trade" id="tlo" aria-label="divide by 10">÷ 10</button> <button class="trade" id="thi" aria-label="times 10">× 10</button></div><div class="hopbtns"><button class="trade" id="tck">Check</button></div>');
      board(1, 0, 'tape: ' + dotted(o.a, o.b) + ' m');
      var row = function (sh, name) { var ip = sh ? String(+q.d.slice(0, sh)) : '0', fr = q.d.slice(sh, sh + 7), h = '<div class="pv-row"><b>' + name + ' =</b>';
        for (var c = 4; c >= 1; c--) h += '<span>' + (ip.length >= c ? ip[ip.length - c] : '') + '</span>';
        h += '<i>.</i>'; for (var e = 0; e < fr.length; e++) h += '<span class="af">' + fr[e] + '</span>';
        return h + '<span>...</span></div>'; };
      var draw = function () { $('#rw').innerHTML = row(s, P[s]) + row(0, 'x'); $('#tlo').disabled = s === 0; $('#thi').disabled = s === 3; };
      $('#thi').onclick = function () { if (s < 3) s++; STAGE.tone([[440 + s * 110, .05, .08, 'triangle']]); draw(); };
      $('#tlo').onclick = function () { if (s > 0) s--; draw(); };
      $('#tck').onclick = function () { if (!s) { PV.info('Tap × 10 first.'); return; } finish(s === per, P[s], $('#tck'), (s === per ? '' : s < per ? 'Not lined up yet. ' : 'Too far. ' + P[per] + ' already lines up. ') + it.why); };
      draw(); };
    it.auto = function (wrong) { var k = per + (wrong ? 1 : 0), go = function () { if (k-- > 0) { $('#thi').click(); setTimeout(go, 30); } else $('#tck').click(); }; go(); };
    return it; };
  /* the fractions the board is cut into (b at most 12, so the pieces show) */
  var CUTS = [[1, 3], [2, 3], [1, 9], [4, 9], [7, 9], [2, 11], [3, 11], [5, 11], [7, 11], [1, 6], [5, 6], [1, 12], [5, 12], [2, 9], [8, 11]];
  var PURE = [[1, 3], [2, 3], [1, 9], [2, 9], [4, 9], [5, 9], [7, 9], [8, 9], [1, 11], [2, 11], [3, 11], [4, 11], [5, 11], [6, 11], [7, 11], [9, 11], [10, 11]];
  var lastC = {}, pickC = function (L, id) { var c; do { c = L[R(0, L.length - 1)]; } while (c === lastC[id] && L.length > 1); lastC[id] = c; return c; };
  I.cut = function () { var c = pickC(CUTS, 'cut'); return barAct({ a: c[0], b: c[1] }); };
  I.cutPre = function () { var c = pickC([[1, 6], [5, 6], [1, 12], [5, 12], [7, 12], [11, 12]], 'pre'); return barAct({ a: c[0], b: c[1] }); };   /* a digit before the repeat */
  I.line = function () { var c = pickC(PURE, 'line'); return slideAct({ a: c[0], b: c[1] }); };
  /* the short try (a game level follows): the bar, then line them up, then over 9 or 99 */
  var LEVELS = [
    { name: 'Why it repeats', n: 2, gen: function (k) { return [I.cut, I.line][k](); } },
    { name: 'Over 9', n: 2, gen: function (k) { return [I.cut, I.one][k](); } },
    { name: 'Over 99', n: 2, gen: function (k) { return [I.line, I.simp][k](); } }
  ];
  var checkSet = function () { return [I.cut(), I.one(), I.line(), I.simp(), I.cutPre(), I.line()]; };
  /* "I do" on the board: each step { line, b, take, lab } shows, one after another */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; board(1, 0, '1 m');
    var step = function () { if (k >= steps.length) { PV.next('Next', function () { PV.go(); }); return; } var o = steps[k++]; board(o.b, o.take || 0, o.lab);
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'One board, three pieces', run: function (sc) {
    PV.show(sc, STAGE.say('Cut a board with <em>Reb Yehuda</em>!') + '<p class="hline">1 m of board. Three equal pieces.</p><p class="hline">The tape reads 0.333... The 3s never stop!</p>');
    PV.next('Let\'s see why');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'One board, three pieces', run: function (sc) {
    PV.ask(sc, barAct({ a: 1, b: 3, story: 'Cut 1 m into 3. Take 1 piece.', pay: 'The 3 repeats!' }), 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 4, max: 1, say: 'Warm-up! What number goes on the bottom?', show: Bs('0.75 = 3/' + Q), short: '0.75', why: '0.75 = 75/100 = <b>3/4</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Warm-up! What kind of number is it?', show: Bs('0.121212...'), opts: ['Rational, not whole', 'Irrational', 'A whole number'], right: 0, n: 'rational', short: '0.1212 kind', why: 'It repeats, so it is a fraction: <b>rational</b>.' }), 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: why it repeats', run: function (sc) {
    demo(sc, 'Divide: the <em>remainder</em> comes back.', [
      { line: '1 m ÷ 3. Each piece gets 0.3 m.', b: 3, take: 1, lab: '0.3 m each, 0.1 m left' },
      { line: 'Cut the 0.1 m left into 3. 0.03 more each.', b: 3, take: 1, lab: '0.33 m each, 0.01 m left' },
      { line: 'The same 1 is left. Again and again.', b: 3, take: 1, lab: '0.333... m each' },
      { line: 'Same remainder, same digit: 0.333... forever.', b: 3, take: 1, lab: '1/3 m = 0.333... m' }]);
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: over 9', run: function (sc) {
    demo(sc, 'One digit repeats: put it <em>over 9</em>.', [
      { line: 'Cut 1 m into 9: 1/9 = 0.111...', b: 9, take: 1, lab: '1/9 = 0.111...' },
      { line: 'Take 7 pieces: 0.777... = 7/9.', b: 9, take: 7, lab: '7/9 = 0.777...' },
      { line: 'Take 3: 0.333... = 3/9 = 1/3.', b: 9, take: 3, lab: '3/9 = 1/3 = 0.333...' }]);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: line them up', run: function (sc) {
    G4.worked(sc, 'Two digits repeat: line them <em>up</em>.', [Bs('x = 0.272727...'), Bs('100x = 27.2727...'), Bs('99x = 27'), Bs('x = 27/99 = 3/11')],
      ['Call it x. Two digits repeat.', 'Times 100. The repeats line up.', 'Take away x. The repeats are gone.', 'Divide by 99. Simplify: 3/11.'], 'Line up the repeats, then take away.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: a digit first', run: function (sc) {
    G4.worked(sc, 'A digit <em>before</em> the repeat.', [Bs('x = 0.1666...'), Bs('10x = 1.666...'), Bs('100x = 16.666...'), Bs('90x = 15'), Bs('x = 15/90 = 1/6')],
      ['Call it x.', 'Times 10.', 'Times 100. The 6s line up.', 'Take away: the 6s are gone.', 'Divide, then simplify: 1/6.'], 'Line up the repeats, then take away.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which digits come back again?', false]; PV.ask(sc, I.cut(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Does it end, or repeat?', true];
    PV.ask(sc, { kind: 'who', say: '0.444... as a fraction? Who\'s right?', show: Bs('0.444...'),
      opts: [{ name: 'Avrumi', say: '4/10. One digit after the point.', pic: PIC.avrumi }, { name: 'Dovid', say: '4/9. One digit repeats: over 9.', pic: PIC.dovid }, { name: 'Tzvi', say: '1/4. The digit is 4.', pic: PIC.tzvi }], right: 1,
      why: 'It repeats, so over 9: <b>4/9</b>. Check: 4 ÷ 9 = 0.444... Avrumi wrote 0.4, which ends. Tzvi\'s 1/4 is 0.25.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Look after the point. Do they match?', true]; PV.ask(sc, I.line(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Over 9 or 99, then simplify.', true]; PV.ask(sc, I.simp(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five boards: line up the repeats, then write the fraction */
  var MY = [[5, 9, 5, 'top'], [9, 11, 9, 'top'], [2, 3, 2, 'top'], [5, 11, 11, 'bottom'], [1, 11, 11, 'bottom']], mi = 0, mst = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five boards', run: function bigRun(sc) {
    var m = MY[mi], hd = G4.bigHead(BOARD, 'A long wooden board', 'Five boards. Turn each tape into a fraction.'); window.__big = { ask: true }; STAGE.item();
    if (!mst) { PV.ask(sc, slideAct({ a: m[0], b: m[1], say: 'Board ' + (mi + 1) + ': times 10 until they line up.', who: 'Board ' + (mi + 1) }), 'learn', function (ok) { if (ok) mst = 1; bigRun(sc); }, hd); return; }
    var d = dotted(m[0], m[1]), top = m[3] === 'top';
    PV.ask(sc, { kind: 'pad', n: m[2], max: 2, say: 'Board ' + (mi + 1) + ': what number goes ' + (top ? 'on top?' : 'on the bottom?'), show: Bs(d + ' = ' + (top ? Q + '/' + m[1] : m[0] + '/' + Q)), short: 'board ' + (mi + 1), pay: m[0] + '/' + m[1] + ' m!',
      why: d + ' = ' + m[0] + '/' + m[1] + '. Check: ' + m[0] + ' ÷ ' + m[1] + ' = ' + d + ' <b>' + m[2] + '</b>.' },
      'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Board ' + (mi + 1), slip: m[0] + '/' + m[1] + ' m' }); mi++; mst = 0; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
    board(1, 0, 'tape: ' + d + ' m');   /* the board stays on the yard while he writes the fraction */
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.tzvi, 'Tzvi', '0.272727... = 27/100 ?'),
      opts: ['It repeats. Two digits repeat: put 27 over 99.', 'He should put 27 over 1,000 for three places.', 'Nothing. 27/100 is the same as 0.272727... here.'], right: 0, n: 'over 99',
      why: '27/100 is 0.27, and it stops. A repeat goes over 99.', pay: 'Repeats go over 9s!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 3, max: 1, say: 'Fix it. What number goes on top?', show: Bs('0.272727... = ' + Q + '/11'), short: 'fix', why: '27/99. Divide by 9: <b>3/11</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.one(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 8, max: 2, say: 'Which whole number goes in the box?', show: Bs('7 < √55 < ' + Q), short: '√55 above', why: '49 < 55 < 64: <b>8</b>.' },
      { kind: 'pad', n: 9, max: 2, neg: true, say: 'What is the square root?', show: Bs('√81 = ' + Q), short: '√81', why: '9 × 9 = 81: <b>9</b>.' },
      { kind: 'pad', n: 5, max: 2, neg: true, say: 'What is the missing power?', show: Bs('2³ × 2² = 2<sup style="color:#e0452b">?</sup>'), short: '2³ × 2²', why: '×: add the powers. 3 + 2 = <b>5</b>.' },
      { kind: 'pad', n: 2, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('5x − 3 = 2x + 3'), short: '5x − 3 = 2x + 3', why: '3x − 3 = 3. 3x = 6. x = <b>2</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'One digit repeats: over 9. Two digits repeat: <em>over 99</em>.', pic: PIC.done, alt: PIC.doneAlt, title: 'Your boards', home: 'Divide 1 by 7 by hand. When does it repeat?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    /* every piece he gets right goes on the lumber pile */
    grows: { pieces: [BOARD], size: 12, n: 24, at: (function () { var a = []; for (var i = 0; i < 24; i++) a.push([62 + (i % 3) * 12.5, 95 - Math.floor(i / 3) * 3.2]); return a; })() } },
    game: { game: 'sky-bridges', skill: 'MATH.NUM.L09.04' }, shufPicks: true, id: 'g8-rep9', skill: 'I can turn a repeating decimal into a fraction.', builds: 'Level 8: rational or irrational', grower: { label: 'Pieces cut', slots: 24 }, screens: S }); });
})();
