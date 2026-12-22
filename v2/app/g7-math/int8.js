/* v2/app/g7-math/int8.js: Level 7 Math, simple interest (MATH.ALG.L08.06 on the map; 7.RP.A.3, Pre-Algebra ch. 6).
   I can find simple interest. Builds on g7-math pct8 (percent of change).
   Story (scene mode, 2026-12-21): Moshe keeps his bar mitzvah money in a savings account; the bank pays interest each year. At the
   bank counter (m2-bank-counter-bg) the jar holds P; on the open savings book he builds one year's interest out of coin stacks
   (P × r), then taps how long on the timeline along the counter (months ÷ 12); the book shows one year × the years. To find the
   time, he builds one year and taps the year the interest reaches the goal.
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows): no big moment, oops or mixed review.
   RIBBIS: framed as a bank paying interest on savings. HoS 2026-12-20 answered the HOS QUESTION: interest may be taught; teach2
   says for a moment that a Jew may not charge a Jew interest (the issur of ribbis) without a heter iska, which a rav sets up.
   Model (traditional, RULES 18): I = P × r × t. P is the money put in, r the rate each year (5% = 0.05), t the time in years
   (6 months = ½ year). The total is P + I. Work backwards: r = I ÷ (P × t), t = I ÷ (P × r).
   Kinds: yearstack, yeargoal (his own acts), pad (total, rate), who.
   Two-right test (PROMPT-V6 section 4): P is a multiple of $100, so every answer is whole dollars; the three accounts earn three
   different amounts; every key is worked from the words on the screen by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: stopping at the interest, or taking one year only (the Who's right turn).
   Who's right? turn: Tzvi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { bank: '/pics/m2-bank-counter-bg.webp', bankAlt: 'A bank counter with an open savings book and a glass jar', scene: '/pics/coin-stacks-and-jar-sprouts.webp', alt: 'Stacks of coins growing taller from left to right with green sprouts, next to a glass jar full of coins',
    tzvi: '/pics/core-c45-cast-tzvi.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', dovid: '/pics/core-c45-cast-dovid.webp', binyamin: '/pics/core-c45-cast-binyamin.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var M = function (v) { return '$' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var PS = [100, 200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000], RS = [2, 3, 4, 5, 6, 8, 10];
  var acct = function () { return { p: PS[R(0, PS.length - 1)], r: RS[R(0, RS.length - 1)], t: R(1, 5) }; };
  var yrs = function (t) { return t === 1 ? '1 year' : t + ' years'; };
  var say3 = function (a) { return M(a.p) + ' at ' + a.r + '% a year for ' + yrs(a.t) + '.'; };
  /* ---- the bank counter (scene mode, 2026-12-21; m2-bank-counter-bg). The jar holds P. On the open savings book's left page he
     builds one year's interest out of coin stacks (m2-cut-coin-stack, each stack worth $d): P × r. Along the front of the counter, the
     timeline from ½ year to 5 years: he taps how long the money stays (months ÷ 12). The right page of the book shows the years and
     the interest: one year × the years. Simple interest: every year the bank adds the same stack, a percent of P only. ---- */
  var COIN = '/pics/m2-cut-coin-stack.webp', ASP = 619 / 1100;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var lab = function (x, y, t, big) { return '<div class="pv-vlab' + (big ? ' big' : '') + '" style="left:' + x + '%;top:' + y + '%">' + t + '</div>'; };
  var half = function (t) { var w = Math.floor(t); return (w ? w : '') + (t % 1 ? '½' : '') || '0'; };
  var yrsH = function (t) { return half(t) + (t <= 1 ? ' year' : ' years'); };
  var TL = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5], TX = function (t) { return 7 + (t - 0.5) / 4.5 * 86; };
  /* o = { P, d, pk (stacks built), at (time tapped or null), tap, ledger: lines for the right page, timeline: false to hide it } */
  var bank = function (o) { var h = lab(76.5, 27, 'In the jar: ' + M(o.P), true);
    for (var i = 0; i < o.pk; i++) { var c = i % 3, r = Math.floor(i / 3);
      h += '<img src="' + COIN + '" alt="" style="position:absolute;left:' + (33 + c * 5.6) + '%;top:' + (57 + r * 9) + '%;width:5.2%;pointer-events:none">'; }
    h += lab(40.5, 50, o.pk ? 'One year: ' + M(o.pk * o.d) : 'One year: $0');
    if ((o.ledger || []).length) h += '<div class="pv-ledger" style="top:54%">' + o.ledger.join('<br>') + '</div>';
    if (o.timeline !== false) { h += '<div style="position:absolute;left:' + TX(0.5) + '%;width:' + (TX(5) - TX(0.5)) + '%;top:89.4%;height:1.2%;background:#5a3308;border-radius:4px;pointer-events:none"></div>';
      TL.forEach(function (t) { var whole = t % 1 === 0, cls = 'pv-tlb' + (whole ? '' : ' hf') + (o.at === t ? ' on' : '');
        h += o.tap ? '<button class="' + cls + '" data-tl="' + t + '" aria-label="' + yrsH(t) + '" style="left:' + TX(t) + '%">' + half(t) + '</button>' : '<div class="' + cls + '" style="left:' + TX(t) + '%">' + half(t) + '</div>'; });
      h += lab(TX(0.5), 79, 'years'); }
    var e = $('#pvspots'); if (e) e.innerHTML = h; };
  /* an account whose one-year interest is k stacks of $d (2 to 6 stacks); even: the half year is whole dollars too */
  var DS = [5, 10, 20, 50];
  var acct2 = function (even) { var P, r, Y, d, k; do { P = PS[R(0, PS.length - 1)]; r = RS[R(0, RS.length - 1)]; Y = P * r / 100; d = 0;
      DS.forEach(function (x) { if (Y % x === 0 && Y / x >= 2 && Y / x <= 6) d = x; }); } while (!d || (even && Y % 2));
    k = Y / d; return { p: P, r: r, y: Y, d: d, k: k }; };
  var stepBtns = function (d) { return '<div class="hopbtns"><button class="trade" id="ysm" aria-label="take a stack away">− $' + d + '</button> <button class="trade" id="ysp" aria-label="add a stack">+ $' + d + '</button></div>'; };
  /* the act: how much interest? he builds one year, then taps how long */
  var stackAct = function (o) { o = o || {}; var a = acct2(o.months), mo = o.months ? PV.pick([6, 18, 30]) : 0, t = o.months ? mo / 12 : R(2, 5), I = a.y * t;
    var it = { kind: 'yearstack', act: true, drawn: 1, p: a.p, r: a.r, d: a.d, k: a.k, t: t, mo: mo, ans: I, n: M(I), who: o.who,
      say: o.say || 'How much interest?', show: tell(M(a.p) + ' at ' + a.r + '% a year for ' + (mo ? mo + ' months' : yrs(t)) + '.') + tell('Build one year with $' + a.d + ' stacks. Then tap how long.'),
      short: M(a.p) + ' at ' + a.r + '% for ' + (mo ? mo + ' months' : yrs(t)), pay: o.pay || M(I) + ' of interest!',
      why: 'One year: ' + a.r + '% of ' + M(a.p) + ' = ' + M(a.y) + '. ' + (mo ? mo + ' months = ' + half(t) + ' years. ' : '') + M(a.y) + ' × ' + half(t) + ' = <b>' + M(I) + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var pk = 0, at = null;
      PV.show(sc, head + STAGE.say(it.say) + it.show + stepBtns(a.d) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="ysk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var Y = pk * a.d;
        bank({ P: a.p, d: a.d, pk: pk, at: at, tap: true, ledger: at === null ? [] : [yrsH(at), M(Y) + ' × ' + half(at), '= ' + M(Y * at)] });
        $('#rl').textContent = at === null ? 'One year: ' + M(Y) + '. Tap how long on the counter.' : 'Interest: ' + M(Y) + ' × ' + half(at) + ' = ' + M(Y * at);
        $('#ysm').disabled = pk === 0; $('#ysp').disabled = pk === 6;
        $$('[data-tl]').forEach(function (b) { b.onclick = function () { at = +b.dataset.tl; STAGE.tone([[380 + at * 60, .05, .08, 'sine']]); draw(); }; }); };
      $('#ysp').onclick = function () { if (pk < 6) pk++; STAGE.tone([[660, .04, .06, 'triangle']]); draw(); };
      $('#ysm').onclick = function () { if (pk > 0) pk--; draw(); };
      $('#ysk').onclick = function () { if (!pk) { PV.info('Build one year first.'); return; } if (at === null) { PV.info('Tap how long on the counter.'); return; }
        var ok = pk === a.k && at === t;
        finish(ok, M(pk * a.d * at), $('#ysk'), (ok ? '' : pk !== a.k ? 'One year is ' + a.r + '% of ' + M(a.p) + '. ' : mo ? mo + ' months is ' + half(t) + ' years. ' : 'How many years? ') + it.why); };
      draw(); };
    it.auto = function (wrong) { for (var i = 0; i < a.k + (wrong ? (a.k < 6 ? 1 : -1) : 0); i++) $('#ysp').click(); $('[data-tl="' + t + '"]').click(); $('#ysk').click(); };
    return it; };
  /* the act: how long until it has earned G? he builds one year, then taps the year it reaches G */
  var goalAct = function (o) { o = o || {}; var a = acct2(false), t = R(2, 5), G = a.y * t;
    var it = { kind: 'yeargoal', act: true, drawn: 1, p: a.p, r: a.r, d: a.d, k: a.k, t: t, goal: G, ans: t, n: yrs(t), who: o.who,
      say: o.say || 'When has it earned ' + M(G) + '?', show: tell(M(a.p) + ' at ' + a.r + '% a year.') + tell('Build one year with $' + a.d + ' stacks. Then tap the year.'),
      short: M(a.p) + ' at ' + a.r + '%: when ' + M(G) + '?', pay: o.pay || yrs(t) + '!',
      why: 'One year: ' + a.r + '% of ' + M(a.p) + ' = ' + M(a.y) + '. ' + M(G) + ' ÷ ' + M(a.y) + ' = <b>' + yrs(t) + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { var pk = 0, at = null;
      PV.show(sc, head + STAGE.say(it.say) + it.show + stepBtns(a.d) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="ysk">Check</button></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { bank({ P: a.p, d: a.d, pk: pk, at: at, tap: true, ledger: ['Goal: ' + M(G)].concat(at === null ? [] : [yrsH(at)]) });
        $('#rl').textContent = 'One year: ' + M(pk * a.d) + (at === null ? '. Tap the year on the counter.' : '. ' + yrsH(at) + '.');
        $('#ysm').disabled = pk === 0; $('#ysp').disabled = pk === 6;
        $$('[data-tl]').forEach(function (b) { b.onclick = function () { at = +b.dataset.tl; STAGE.tone([[380 + at * 60, .05, .08, 'sine']]); draw(); }; }); };
      $('#ysp').onclick = function () { if (pk < 6) pk++; STAGE.tone([[660, .04, .06, 'triangle']]); draw(); };
      $('#ysm').onclick = function () { if (pk > 0) pk--; draw(); };
      $('#ysk').onclick = function () { if (!pk) { PV.info('Build one year first.'); return; } if (at === null) { PV.info('Tap the year on the counter.'); return; }
        var ok = pk === a.k && at === t;
        if (ok) bank({ P: a.p, d: a.d, pk: pk, at: at, ledger: ['Goal: ' + M(G), yrsH(t), M(a.y) + ' × ' + t + ' = ' + M(G)] });
        finish(ok, yrsH(at), $('#ysk'), (ok ? '' : pk !== a.k ? 'One year is ' + a.r + '% of ' + M(a.p) + '. ' : M(pk * a.d) + ' × ' + half(at) + ' = ' + M(pk * a.d * at) + ', not ' + M(G) + '. ') + it.why); };
      draw(); };
    it.auto = function (wrong) { for (var i = 0; i < a.k; i++) $('#ysp').click(); $('[data-tl="' + (wrong ? (t < 5 ? t + 1 : t - 1) : t) + '"]').click(); $('#ysk').click(); };
    return it; };
  var I = {
    stack: function () { return stackAct(); },
    stackM: function () { return stackAct({ months: true }); },
    goal: function () { return goalAct(); },
    /* the interest */
    int: function () { var a = acct(), i = a.p * a.r * a.t / 100;
      return { kind: 'pad', n: i, max: 4, say: 'How much interest?', show: tell(say3(a)) + Bs(kb(2, 'iw') ? 'I = ' + M(a.p) + ' × ' + a.r + '% × ' + a.t + ' = $' + Q : 'I = $' + Q), short: 'I ' + a.p,
        why: a.p + ' × 0.' + (a.r < 10 ? '0' + a.r : '1') + ' = ' + a.p * a.r / 100 + ' a year. × ' + a.t + ' = <b>' + M(i) + '</b>.' }; },
    /* the total */
    tot: function () { var a = acct(), i = a.p * a.r * a.t / 100;
      return { kind: 'pad', n: a.p + i, max: 5, say: 'How much is in the account then?', show: tell(say3(a)) + Bs('total = $' + Q), short: 'total ' + a.p,
        why: 'Interest: ' + a.p + ' × ' + a.r + '% × ' + a.t + ' = ' + i + '. ' + a.p + ' + ' + i + ' = <b>' + M(a.p + i) + '</b>.' }; },
    /* the rate */
    rate: function () { var a = acct(), i = a.p * a.r * a.t / 100;
      return { kind: 'pad', n: a.r, max: 2, say: 'What rate did the bank pay?', show: tell(M(a.p) + ' earned ' + M(i) + ' in ' + yrs(a.t) + '.') + Bs('r = ' + Q + '% a year'), short: 'rate',
        why: i + ' ÷ ' + a.t + ' = ' + i / a.t + ' a year. ' + i / a.t + ' ÷ ' + a.p + ' = <b>' + a.r + '%</b>.' }; },
    /* the years */
    time: function () { var a = acct(); a.t = R(2, 6); var i = a.p * a.r * a.t / 100;
      return { kind: 'pad', n: a.t, max: 2, say: 'How many years did it take?', show: tell(M(a.p) + ' at ' + a.r + '% a year earned ' + M(i) + '.') + Bs('t = ' + Q + ' years'), short: 'years',
        why: 'One year: ' + a.p * a.r / 100 + '. ' + i + ' ÷ ' + a.p * a.r / 100 + ' = <b>' + a.t + '</b> years.' }; },
    /* months */
    mon: function () { var a, mo; do { a = acct(); mo = PV.pick([6, 18, 30]); } while ((a.p * a.r * mo / 12) % 100);
      var i = a.p * a.r * mo / 1200;
      return { kind: 'pad', n: i, max: 4, say: 'How much interest? Months to years first.', show: tell(M(a.p) + ' at ' + a.r + '% a year for ' + mo + ' months.') + Bs(mo + ' months = ' + mo / 12 + ' years'), short: 'months ' + mo,
        why: mo + ' months = ' + mo / 12 + ' years. ' + a.p + ' × ' + a.r + '% = ' + a.p * a.r / 100 + ' a year. × ' + mo / 12 + ' = <b>' + M(i) + '</b>.' }; },
    /* which account earns the most? */
    best: function () { var A, e; do { A = [acct(), acct(), acct()]; e = A.map(function (a) { return a.p * a.r * a.t; }); } while (new Set(e).size < 3);
      var mx = Math.max.apply(null, e), L = ['Account A', 'Account B', 'Account C'];
      return { kind: 'pick', keep: true, say: 'Which account earns the most interest?', show: A.map(function (a, j) { return tell(L[j] + ': ' + say3(a)); }).join(''), opts: L, right: e.indexOf(mx), n: L[e.indexOf(mx)], short: 'best',
        why: A.map(function (a, j) { return 'ABC'[j] + ': ' + M(e[j] / 100); }).join(', ') + '. <b>' + L[e.indexOf(mx)] + '</b>.' }; }
  };
  /* the short try (a game follows): acts in 5 of 6 */
  var LEVELS = [
    { name: 'Level 1: the interest', n: 2, gen: function (k) { return [I.stack, I.tot][k](); } },
    { name: 'Level 2: how long', n: 2, gen: function (k) { return [I.stack, I.goal][k](); } },
    { name: 'Level 3: months', n: 2, gen: function (k) { return [I.goal, I.stackM][k](); } }
  ];
  var checkSet = function () { return [I.stack(), I.tot(), I.goal(), I.tot(), I.stackM(), I.goal()]; };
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
  var reteach = function (sc, back) {
    again(sc, back, 'Another way: <em>year by year</em>.', [
      { draw: function () { bank({ P: 400, d: 10, pk: 2, at: null }); }, line: '$400 in the jar. 5% a year is $20.' },
      { draw: function () { bank({ P: 420, d: 10, pk: 2, at: 1, ledger: ['Year 1', '+ $20'] }); }, line: 'Year 1: the bank adds $20. $420.' },
      { draw: function () { bank({ P: 440, d: 10, pk: 2, at: 2, ledger: ['Year 2', '+ $20'] }); }, line: 'Year 2: the same $20 again. $440.' },
      { draw: function () { bank({ P: 460, d: 10, pk: 2, at: 3, ledger: ['Year 3', '+ $20'] }); }, line: 'Year 3: $20 again. $460.' },
      { draw: function () { bank({ P: 460, d: 10, pk: 2, at: 3, ledger: ['3 years', '$20 × 3', '= $60'] }); }, line: 'Interest: $20 + $20 + $20 = $60.' }],
    I.stack, 'Each year the bank adds the same amount. Add it year by year.'); };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Find the <em>interest</em> a bank pays.') + '<p class="hline">Moshe puts his bar mitzvah money in the bank.</p>');
    bank({ P: 400, d: 10, pk: 2, ledger: [], timeline: false });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 10, max: 2, say: 'Warm-up! Find the percent.', show: Bs('5% of 200 = ' + Q), short: '5% of 200', why: '200 ÷ 100 × 5 = <b>10</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 25, max: 3, say: 'Warm-up! What percent up?', show: Bs('$20 → $25: ' + Q + '% up'), short: '20 to 25', why: 'Up 5. 5 ÷ 20 = <b>25%</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: interest', run: function (sc) {
    demo(sc, '<em>I = P × r × t</em>.', [
      { draw: function () { bank({ P: 400, d: 10, pk: 0, at: null }); }, line: '$400 in the jar. The bank pays 5% a year.' },
      { draw: function () { bank({ P: 400, d: 10, pk: 0, at: null }); }, line: 'Interest: the money the bank adds. I is the interest.' },
      { draw: function () { bank({ P: 400, d: 10, pk: 0, at: null }); }, line: 'P: the money in the jar. r: the percent a year. t: the years.' },
      { draw: function () { bank({ P: 400, d: 10, pk: 2, at: null }); }, line: 'One year: 5% of 400 = $20. Two $10 stacks.' },
      { draw: function () { bank({ P: 400, d: 10, pk: 2, at: 3, ledger: ['3 years', '$20 × 3', '= $60'] }); }, line: 'Three years: the same $20 each year.' },
      { draw: function () { bank({ P: 400, d: 10, pk: 2, at: 3, ledger: ['3 years', '$20 × 3', '= $60'] }); }, line: 'Interest: 20 × 3 = $60. Total: $460.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One year: the percent of P. Then tap the years.', false]; PV.ask(sc, I.stack(), 'learn', PV.go); } });
  /* HoS 2026-12-20: "Interest is perfectly acceptable to teach about, but it should be noted that Jews cannot charge interest without doing a heter
     iska ... teach about a heter iska also for a moment in the lesson, and ... the Isser of Ribis for a moment." */
  S.push({ id: 'teach3', sec: 'learn', label: 'The Torah\'s rule', run: function (sc) {
    G4.worked(sc, 'The Torah\'s rule: <em>ribbis</em>.', [Bs('No ribbis'), Bs('Heter iska')],
      ['A Jew may not charge a Jew interest. This is the issur of ribbis. Paying it is forbidden too.',
       'A rav can set up a heter iska. The lender then shares in the business. Then he may get more back. Ask a rav each time.'], 'No ribbis without a heter iska.');
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Interest, then add P.', true];
    PV.ask(sc, { kind: 'who', say: 'How much is in the account? Who\'s right?', show: tell('$500 at 4% a year for 2 years.'),
      opts: [{ name: 'Dovid', say: '$40. 500 × 4% × 2.', pic: PIC.dovid }, { name: 'Binyamin', say: '$520. One year only.', pic: PIC.binyamin }, { name: 'Tzvi', say: '$540. $500 + $40.', pic: PIC.tzvi }], right: 2,
      why: 'Interest: 500 × 0.04 × 2 = 40. Total: 500 + 40 = <b>$540</b>. Dovid stopped at the interest. Binyamin took one year.', pay: 'Tzvi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the interest, then add P.', true]; PV.ask(sc, I.tot(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: months and how long', run: function (sc) {
    demo(sc, 'Months? Change to <em>years</em>.', [
      { draw: function () { bank({ P: 400, d: 10, pk: 2, at: 1.5, ledger: ['1½ years', '$20 × 1½', '= $30'] }); }, line: '18 months = 1½ years. 20 × 1½ = $30.' },
      { draw: function () { bank({ P: 400, d: 10, pk: 2, at: null, ledger: ['Goal: $80'] }); }, line: 'When has it earned $80?' },
      { draw: function () { bank({ P: 400, d: 10, pk: 2, at: 4, ledger: ['Goal: $80', '4 years', '$20 × 4 = $80'] }); }, line: '$80 ÷ $20 a year = 4 years.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One year first. Then goal ÷ one year.', false]; PV.ask(sc, I.goal(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: '<em>I = P × r × t</em>. Total = P + I.', pic: PIC.scene, alt: PIC.alt, title: 'Moshe\'s savings', home: 'Ask a parent what percent a year a bank pays on savings.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.bank, alt: PIC.bankAlt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L08.06', lv: 'SI' }, shufPicks: true, id: 'g7-int8', skill: 'I can find simple interest.', builds: 'Level 7: percent of change', grower: { label: 'Coins', slots: 24 }, reteach: reteach, screens: S }); });
})();
