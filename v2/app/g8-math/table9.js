/* v2/app/g8-math/table9.js: Level 8 Math, two-way tables (MATH.STAT.L09.02 on the map; 8.SP.A.4, Pre-Algebra ch. 12).
   I can fill in a two-way table and compare its rows with percents. Builds on g8-math data9 (comparing two groups of data).
   Story (scene mode, 2026-12-21): the class trip sign-up board stands on the yard by the new hall; every boy in Grades 7 and 8
   gives a slip, the zoo or the science museum. He puts each slip on its card (row AND column), and for a row percent he taps the
   part and then the total to divide by. Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows): no big moment, oops or mixed review.
   Model (traditional, RULES 18): rows and columns add to their totals; a missing number is a total minus the others; a row
   percent is the part ÷ the row total × 100; compare the rows' percents: a big difference means the grade and the choice go
   together (an association), the same percent means they do not.
   Kinds: pad (a missing number, a percent), pick (is there a link, and which way), who.
   Two-right test (PROMPT-V6 section 4): totals are 10, 20, 25 or 50 so every percent is whole; the link pick uses rows whose zoo
   percents are equal or 25 points or more apart, so one choice is right; every key is worked from the table's cells (one unknown,
   solved from the rows and columns) by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: dividing by the wrong total (the column, not the row).
   Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows): no big moment, oops or mixed review.
   Who's right? turn: Dovid (data9 Avrumi). */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/m2-site-bg.webp', alt: 'A sunny building site beside a brick shul: the first walls of a new hall, bricks, boards and a cement mixer',
    bus: '/pics/m2-cut-trip-bus.webp', busAlt: 'A yellow school bus with boys boarding and sitting in the windows',
    dovid: '/pics/core-c45-cast-dovid.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var td = 'style="border:2px solid #c9a86b;padding:6px 9px;text-align:center;font-size:17px"', th = 'style="border:2px solid #c9a86b;padding:6px 9px;text-align:center;font-size:15px;background:#fbefd6"';
  /* c = [[g7 zoo, g7 museum], [g8 zoo, g8 museum]]; hide: cells shown as ? ('00', '01', '0t', '10', '11', '1t', 't0', 't1', 'tt'); blank: cells left empty */
  var tw = function (c, hide, blank) { var v = { '00': c[0][0], '01': c[0][1], '10': c[1][0], '11': c[1][1] }; v['0t'] = v['00'] + v['01']; v['1t'] = v['10'] + v['11']; v.t0 = v['00'] + v['10']; v.t1 = v['01'] + v['11']; v.tt = v['0t'] + v['1t'];
    var cell = function (k) { return '<td ' + td + ' data-c="' + k + '">' + ((hide || []).indexOf(k) >= 0 ? Q : (blank || []).indexOf(k) >= 0 ? '' : v[k]) + '</td>'; };
    return '<table data-table="tw" style="margin:6px auto;border-collapse:collapse;background:#fff"><tr><th ' + th + '></th><th ' + th + '>Zoo</th><th ' + th + '>Museum</th><th ' + th + '>Total</th></tr>' +
      '<tr><th ' + th + '>Grade 7</th>' + cell('00') + cell('01') + cell('0t') + '</tr><tr><th ' + th + '>Grade 8</th>' + cell('10') + cell('11') + cell('1t') + '</tr><tr><th ' + th + '>Total</th>' + cell('t0') + cell('t1') + cell('tt') + '</tr></table>'; };
  var TOT = [10, 20, 25, 50];
  /* a table with row totals from TOT */
  var mk = function () { var a = TOT[R(0, 3)], b = TOT[R(0, 3)], x = R(1, a - 1), y = R(1, b - 1); return [[x, a - x], [y, b - y]]; };
  var V = function (c, k) { var t = tw(c); return +t.match(new RegExp('data-c="' + k + '">(\\d+)<'))[1]; };
  var KEYS = ['00', '01', '10', '11', '0t', '1t', 't0', 't1'];
  /* ---- the sign-up board on the yard (scene mode, 2026-12-21). The cork board (m2-cut-survey-board) has six cards: rows Grade 7 and
     Grade 8, columns Zoo, Museum, Total; the column totals sit on the ledge below. Sort: sign-up slips come one at a time and he taps
     the card each one belongs on (its row AND its column); the count on that card goes up. Row %: he taps the part, then the total
     to divide by, and the percent appears (the row total is right; the column total is the mistake met head-on). ---- */
  var BRD = '/pics/m2-cut-survey-board.webp', ASP = 619 / 1100;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var BH = 90, BWd = BH * ASP * 676 / 650, BL = 99 - BWd, BT = 2, CX = [[50, 225], [250, 425], [452, 627]], CY = [[144, 272], [301, 428]];
  var bx_ = function (px) { return BL + px / 676 * BWd; }, by_ = function (py) { return BT + py / 650 * BH; };
  /* the cells by key: '00' '01' '0t' / '10' '11' '1t' on the cards; 't0' 't1' 'tt' on the ledge */
  var spot = function (k) { if (k[0] === 't') { var c = k[1] === 't' ? 2 : +k[1]; return [(bx_(CX[c][0]) + bx_(CX[c][1])) / 2, by_(452), bx_(CX[c][1]) - bx_(CX[c][0]), 8]; }
    var r = +k[0], c2 = k[1] === 't' ? 2 : +k[1]; return [(bx_(CX[c2][0]) + bx_(CX[c2][1])) / 2, (by_(CY[r][0]) + by_(CY[r][1])) / 2, bx_(CX[c2][1]) - bx_(CX[c2][0]), by_(CY[r][1]) - by_(CY[r][0])]; };
  var vals = function (c) { var v = { '00': c[0][0], '01': c[0][1], '10': c[1][0], '11': c[1][1] }; v['0t'] = v['00'] + v['01']; v['1t'] = v['10'] + v['11']; v.t0 = v['00'] + v['10']; v.t1 = v['01'] + v['11']; v.tt = v['0t'] + v['1t']; return v; };
  var ALLK = ['00', '01', '0t', '10', '11', '1t', 't0', 't1', 'tt'];
  /* o = { v: values by key (a number, '?' or ''), tap: [keys], on: { key: 'blue'|'red'|'gold' } } */
  var board = function (o) { var h = '<img src="' + BRD + '" alt="" style="position:absolute;left:' + BL + '%;top:' + BT + '%;width:' + BWd + '%;height:' + BH + '%;pointer-events:none;filter:drop-shadow(0 3px 4px rgba(0,0,0,.35))">';
    ['Zoo', 'Museum', 'Total'].forEach(function (t, c) { h += '<div class="pv-tlab" style="left:' + (bx_(CX[c][0]) + bx_(CX[c][1])) / 2 + '%;top:' + by_(118) + '%">' + t + '</div>'; });
    ['Grade 7', 'Grade 8', 'Total'].forEach(function (t, r) { h += '<div class="pv-tlab row" style="left:' + (BL - 1) + '%;top:' + (r < 2 ? (by_(CY[r][0]) + by_(CY[r][1])) / 2 : by_(452)) + '%">' + t + '</div>'; });
    ALLK.forEach(function (k) { var p = spot(k), v = o.v[k] === undefined ? '' : o.v[k], cl = (o.on && o.on[k]) || '', tap = o.tap && o.tap.indexOf(k) >= 0;
      h += '<' + (tap ? 'button data-tk="' + k + '" aria-label="cell ' + k + '"' : 'div') + ' class="pv-tcell' + (k[0] === 't' ? ' ledge' : '') + (cl ? ' ' + cl : '') + (tap ? ' tap' : '') + '" style="left:' + (p[0] - p[2] / 2) + '%;top:' + (p[1] - p[3] / 2) + '%;width:' + p[2] + '%;height:' + p[3] + '%">' +
        (v === '?' ? '<b style="color:#e0452b">?</b>' : v) + '</' + (tap ? 'button' : 'div') + '>'; });
    var host = $('#pvspots'); if (host) host.innerHTML = h; };
  var G = ['Grade 7', 'Grade 8'], C = ['Zoo', 'Museum'];
  /* the act: sign-up slips onto the board */
  var sortAct = function (o) { o = o || {}; var slips = o.slips || (function () { var a = [], n = 5; for (var i = 0; i < n; i++) a.push([PV.rnd(0, 1), PV.rnd(0, 1)]); if (a.every(function (q) { return q[0] === a[0][0] && q[1] === a[0][1]; })) a[4] = [1 - a[0][0], 1 - a[0][1]]; return a; })(), cnt = [[0, 0], [0, 0]];
    slips.forEach(function (s) { cnt[s[0]][s[1]]++; });
    var it = { kind: 'tsort', act: true, drawn: 1, slips: slips.map(function (s) { return s.slice(); }), ans: cnt[0][0] + ',' + cnt[0][1] + ',' + cnt[1][0] + ',' + cnt[1][1], n: 'every slip in its row and column', who: o.who,
      say: o.say || 'Put each slip on its card.', show: tell(o.story || 'Each boy gives a slip: his grade and his choice.'), short: 'sort ' + slips.length, pay: o.pay || 'Every slip in its place!',
      why: 'Find the row for his grade, then the column for his choice. The card where they meet gets the slip.' };
    it.draw = function (sc, head, finish, quiet) { var k = 0, c = [[0, 0], [0, 0]];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="pv-slip" id="tsl"></div><div class="runline" id="rl"></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var v = {}; ALLK.forEach(function (x) { v[x] = x[0] !== 't' && x[1] !== 't' ? c[+x[0]][+x[1]] : ''; });
        board({ v: v, tap: ['00', '01', '10', '11'] }); var s = slips[k];
        $('#tsl').innerHTML = s ? '<span>' + G[s[0]] + '</span><span>' + C[s[1]] + '</span>' : ''; $('#rl').textContent = k >= slips.length ? 'Every slip is on its card.' : 'Slip ' + (k + 1) + ' of ' + slips.length + '. Tap its card.';
        $$('[data-tk]').forEach(function (b) { b.onclick = function () { var r = +b.dataset.tk[0], cc = +b.dataset.tk[1], s2 = slips[k];
          if (r !== s2[0] || cc !== s2[1]) { finish(false, b.dataset.tk, b, 'This slip is ' + G[s2[0]] + ' and ' + C[s2[1]] + ': the ' + G[s2[0]] + ' row, the ' + C[s2[1]] + ' column.'); return; }
          c[r][cc]++; k++; STAGE.tone([[420 + k * 40, .05, .08, 'sine']]); if (k === slips.length) { draw(); finish(true, it.ans, b, it.why); } else draw(); }; }); };
      draw(); };
    it.auto = function (wrong) { var go = function (k) { var s = slips[k]; if (!s) return; var key = wrong && k === 1 ? (1 - s[0]) + '' + s[1] : s[0] + '' + s[1]; $('[data-tk="' + key + '"]').click(); if (!(wrong && k === 1)) setTimeout(function () { go(k + 1); }, 15); }; go(0); };
    return it; };
  /* the act: what percent of a grade chose one place? tap the part, then the total to divide by */
  var rowAct = function (o) { o = o || {}; var c = o.c || mk(), r = o.r === undefined ? kb(2, 'ra') : o.r, j = o.j === undefined ? kb(2, 'rj2') : o.j, v = vals(c);
    /* M8-FIX2 rev3: the column total never equals the row total, so the wrong total never gives the same number */
    if (!o.c) while (v['t' + j] === v[r + 't']) { c = mk(); v = vals(c); }
    var part = c[r][j], tot = v[r + 't'], pct = part * 100 / tot;
    var it = { kind: 'trow', act: true, drawn: 1, c: c.map(function (x) { return x.slice(); }), r: r, j: j, ans: r + '' + j + ',' + r + 't', n: pct + '%', who: o.who,
      say: o.say || 'What percent of ' + G[r] + ' chose the ' + C[j].toLowerCase() + '?', show: tell('Tap the part. Then tap the total to divide by.'), short: 'row ' + r + j, pay: o.pay || 'Right part, right total!',   /* M8-FIX2 rev2: no number in the cheer; the pad after asks him the percent */
      why: 'Of ' + G[r] + ': divide by the ' + G[r] + ' total. ' + part + ' ÷ ' + tot + ' × 100 = <b>' + pct + '%</b>.' };
    it.draw = function (sc, head, finish, quiet) { var got = [];
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div>'); if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { var on = {}; if (got[0]) on[got[0]] = 'blue'; if (got[1]) on[got[1]] = 'gold';
        board({ v: v, tap: got.length < 2 ? ALLK : [], on: on });
        $('#rl').innerHTML = !got.length ? 'Tap the part.' : got.length === 1 ? 'Now tap the total to divide by.' : v[got[0]] + ' ÷ ' + v[got[1]] + ' × 100 = ?';   /* M8-FIX2 (REV-M8): he works the percent himself (it.then) */
        $$('[data-tk]').forEach(function (b) { b.onclick = function () { got.push(b.dataset.tk); STAGE.tone([[440, .05, .08, 'sine']]); draw();
          if (got.length === 2) finish(got[0] === r + '' + j && got[1] === r + 't', got.join(','), b, it.why); }; }); };
      draw(); };
    it.auto = function (wrong) { $('[data-tk="' + r + j + '"]').click(); setTimeout(function () { $('[data-tk="' + (wrong ? 't' + j : r + 't') + '"]').click(); }, 15); };
    it.then = { kind: 'pad', n: pct, max: 3, say: 'Now work out the percent.', show: Bs(part + ' ÷ ' + tot + ' × 100 = ' + Q + '%'), short: 'row % ' + part + '/' + tot,
      why: part + ' ÷ ' + tot + ' = ' + part / tot + '. × 100 = <b>' + pct + '%</b>.' };
    return it; };
  var I = {
    sort: function () { return sortAct(); },
    row: function () { return rowAct(); },
    /* a missing number (inside or a total) */
    cell: function () { var c = mk(), k = KEYS[kb(8, 'cl')], hide = [k];
      /* blank the cells that would give it away twice? no: one ? and every other number shown */
      return { kind: 'pad', n: V(c, k), max: 2, say: 'Find the missing number.', show: tw(c, hide), short: 'cell ' + k,
        why: (k.indexOf('t') >= 0 && k !== 'tt' ? 'Add across or down: ' : 'Total minus the other: ') + '<b>' + V(c, k) + '</b>.' }; },
    /* the grand total, with the totals row blank */
    total: function () { var c = mk();
      return { kind: 'pad', n: V(c, 'tt'), max: 3, say: 'How many boys in all?', show: tw(c, ['tt'], ['t0', 't1']), short: 'all',
        why: V(c, '0t') + ' + ' + V(c, '1t') + ' = <b>' + V(c, 'tt') + '</b>.' }; },
    /* a row percent */
    rel: function () { var c = mk(), r = kb(2, 'rl'), j = kb(2, 'rj'), g = r ? 'Grade 8' : 'Grade 7', ch = j ? 'the museum' : 'the zoo', part = c[r][j], tot = c[r][0] + c[r][1];
      return { kind: 'pad', n: part * 100 / tot, max: 3, say: 'What percent of ' + g + ' chose ' + ch + '?', show: tw(c) + Bs(Q + '%'), short: 'row % ' + g,
        why: part + ' of the ' + tot + ' ' + g + ' boys. ' + part + ' ÷ ' + tot + ' × 100 = <b>' + part * 100 / tot + '%</b>.' }; },
    /* a column percent: of the zoo boys, how many in Grade 8? */
    col: function () { var c, j, r, tot; do { c = mk(); j = kb(2, 'cj'); r = R(0, 1); tot = c[0][j] + c[1][j]; } while ((c[r][j] * 100) % tot);
      var ch = j ? 'the museum' : 'the zoo', g = r ? 'Grade 8' : 'Grade 7';
      return { kind: 'pad', n: c[r][j] * 100 / tot, max: 3, say: (j ? 'Museum' : 'Zoo') + ' boys: what percent are ' + g + '?', show: tw(c) + Bs(Q + '%'), short: 'col % ' + ch,
        why: c[r][j] + ' of the ' + tot + ' boys who chose ' + ch + '. ' + c[r][j] + ' ÷ ' + tot + ' × 100 = <b>' + c[r][j] * 100 / tot + '%</b>.' }; },
    /* is there a link? */
    assoc: function () { var a = TOT[R(1, 3)], b = TOT[R(1, 3)], k = kb(3, 'as'), p, q;
      if (k === 2) { p = q = PV.pick([20, 40, 60, 80]); } else { do { p = R(1, 9) * 10; q = R(1, 9) * 10; } while (Math.abs(p - q) < 30 || (k === 0) !== (p > q) || (a * p) % 100 || (b * q) % 100); }
      var c = [[a * p / 100, a - a * p / 100], [b * q / 100, b - b * q / 100]], O = ['Yes: a bigger percent of Grade 7 chose the zoo.', 'Yes: a bigger percent of Grade 8 chose the zoo.', 'No: about the same percent.'];
      return { kind: 'pick', keep: true, say: 'Is grade linked to the choice?', show: tw(c), opts: O, right: k, n: O[k], short: 'link',
        why: 'Grade 7: ' + c[0][0] + ' of ' + a + ' = ' + p + '% zoo. Grade 8: ' + c[1][0] + ' of ' + b + ' = ' + q + '% zoo. <b>' + O[k] + '</b>' }; }
  };
  /* the short try (a game follows): acts in 4 of 6 */
  var LEVELS = [
    { name: 'Level 1: fill the board', n: 2, gen: function (k) { return [I.sort, I.row][k](); } },
    { name: 'Level 2: row percents', n: 2, gen: function (k) { return [I.cell, I.row][k](); } },
    { name: 'Level 3: is there a link?', n: 2, gen: function (k) { return [I.row, I.assoc][k](); } }
  ];
  var checkSet = function () { return [I.sort(), I.row(), I.cell(), I.row(), I.assoc(), I.row()]; };   /* M8-FIX2 (REV-M8): one slip-sort; on every row percent he taps part and total, then works the percent himself */
  /* "Watch me" on the board: each step { line, b: board() options } */
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; board(steps[0].b);
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; board(o.b);
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1800); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  /* teach it again, another way (L.reteach): screen ids teach9, then we9, as PV.reteach names them; then back to set C */
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>out of 10</em>.', [
      { b: { v: TV, on: { '00': 'blue', '0t': 'gold' } }, line: 'Grade 7: 18 of 30 boys chose the zoo.' },
      { b: { v: TV, on: { '00': 'blue', '0t': 'gold' } }, line: '30 boys is 3 groups of 10. 18 is 3 groups of 6.' },
      { b: { v: TV, on: { '00': 'blue', '0t': 'gold' } }, line: 'So 6 in every 10: 60%.' }],
    I.row, 'Which row? Its part over its total.'); };
  var S = [], bx = { stars: 1 }, TRIP = [[18, 12], [6, 14]];
  var TV = vals(TRIP), only = function (keys, extra) { var o = {}; keys.forEach(function (k) { o[k] = TV[k]; }); for (var k in extra || {}) o[k] = extra[k]; return o; };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Zoo or <em>museum</em>? Fill the board.') + '<p class="hline">Each boy in Grades 7 and 8 picks one.</p>');
    board({ v: {} });
    PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Warm-up! What percent?', show: Bs('12 of 20 = ' + Q + '%'), short: '12 of 20', why: '12 ÷ 20 = 0.6 = <b>60%</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 20, max: 2, say: 'Warm-up! How many boys in all?', show: tell('9 boys chose the zoo. 11 chose the museum.') + Bs('9 + 11 = ' + Q), short: 'total 9+11', why: '9 + 11 = <b>20</b>. That is the total.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: fill the board', run: function (sc) {
    demo(sc, 'Rows and <em>columns</em>.', [
      { b: { v: { '00': 1 }, on: { '00': 'blue' } }, line: 'A slip: Grade 7, the zoo. Grade 7 row, Zoo column. That card.' },
      { b: { v: only(['00', '01', '10', '11']) }, line: 'Every slip in its card: 18, 12, 6, 14.' },
      { b: { v: only(['00', '01', '10', '11', '0t', '1t']), on: { '0t': 'gold', '1t': 'gold' } }, line: 'Each row adds across: 18 + 12 = 30. 6 + 14 = 20.' },
      { b: { v: TV, on: { t0: 'gold', t1: 'gold', tt: 'gold' } }, line: 'Each column adds down: 24 and 26. Every boy: 50.' }]);
  } });
  S.push({ id: 'we1s', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['His grade gives the row. His choice gives the column.', false]; PV.ask(sc, I.sort(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: a missing number', run: function (sc) {
    demo(sc, 'A missing number: <em>take away</em>.', [
      { b: { v: only(['00', '0t', '10', '11', '1t', 't0', 't1', 'tt'], { '01': '?' }) }, line: 'One card is missing.' },
      { b: { v: only(['00', '0t', '10', '11', '1t', 't0', 't1', 'tt'], { '01': '?' }), on: { '00': 'blue', '0t': 'gold' } }, line: 'Grade 7 has 30 boys. 18 chose the zoo.' },
      { b: { v: TV, on: { '01': 'blue', '0t': 'gold' } }, line: 'The rest chose the museum: 30 − 18 = 12.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Total minus the part you know.', false]; PV.ask(sc, I.cell(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: row percents', run: function (sc) {
    demo(sc, 'Percent of a <em>row</em>.', [
      { b: { v: TV, on: { '00': 'blue' } }, line: 'What percent of Grade 7 chose the zoo? The part: 18.' },
      { b: { v: TV, on: { '00': 'blue', '0t': 'gold' } }, line: 'Of Grade 7: divide by the Grade 7 total, 30.' },
      { b: { v: TV, on: { '00': 'blue', '0t': 'gold' } }, line: '18 ÷ 30 × 100 = 60%.' },
      { b: { v: TV, on: { '10': 'blue', '1t': 'gold' } }, line: 'Grade 8: 6 ÷ 20 × 100 = 30%.' }]);
  } });
  S.push({ id: 'we3r', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Of Grade 7 or Grade 8? Use that row\'s total.', false]; PV.ask(sc, I.row(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Of Grade 8: use the Grade 8 total.', true];
    PV.ask(sc, { kind: 'who', say: 'What percent of Grade 8 chose the museum? Who\'s right?', show: tw([[10, 10], [5, 15]]),
      opts: [{ name: 'Binyamin', say: '60%. 15 of the 25 museum boys.', pic: PIC.binyamin }, { name: 'Dovid', say: '75%. 15 of the 20 Grade 8 boys.', pic: PIC.dovid }, { name: 'Tzvi', say: '15%. 15 boys.', pic: PIC.tzvi }], right: 1,
      why: '"Of Grade 8": divide by the Grade 8 total. 15 ÷ 20 × 100 = <b>75%</b>.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Watch me: is there a link?', run: function (sc) {
    demo(sc, 'Compare the rows: a <em>link</em>?', [
      { b: { v: TV, on: { '00': 'blue', '0t': 'gold' } }, line: 'Grade 7: 60% chose the zoo.' },
      { b: { v: TV, on: { '10': 'blue', '1t': 'gold' } }, line: 'Grade 8: only 30%.' },
      { b: { v: TV }, line: 'Very different: grade and choice go together. That is a link. Its math name is an association.' }   /* LOOK-M8: the 8.SP.4 word */,
      { b: { v: TV }, line: 'If the percents were about the same, no link.' }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the zoo percent in each row.', true]; PV.ask(sc, I.assoc(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Divide by the <em>row total</em>. Compare the rows.', pic: PIC.bus, alt: PIC.busAlt, title: 'Off on the trip', home: 'Ask your family: tea or coffee? Make a table.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.STAT.L09.02' }, shufPicks: true, id: 'g8-table9', skill: 'I can fill in a two-way table and compare its rows.', builds: 'Level 8: box plots and spread', grower: { label: 'Slips', slots: 24 }, reteach: reteach, screens: S }); });
})();
