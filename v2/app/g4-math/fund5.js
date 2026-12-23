/* v2/app/g4-math/fund5.js: the world of the Grade 4 place value unit (pv5a, pv5b, pv5c, pv5d; seat L-45-PV, 2026-12-21).
   The new shul is going up. Its building fund board stands beside it (the delivered picture core-math-pv0501-today).
   On the board the money is counted with discs: a disc is $100,000, $10,000, $1,000, $100, $10 or $1, one column for each place.
   The discs he lays, moves and compares ARE the number (TEACH-PRACTICE-DEEPEN 1b: the picture is the math), so the scene is
   `work: true`: nothing grows on its own. The discs are the math tool (like a place chart), drawn on the picture, not decoration.
   F5.board(o)  draws the board on the scene: o.rows [[6 digits], [6 digits]?], o.names (row names), o.glow [columns], o.digits (show the digits
                under each row: true, or a list of rows), o.dim [columns], o.mark {row: column} (a red ring: "this place").
   F5.make(o)   ACT: he lays discs to make o.n (from words or digits), taps a disc to take it back, then Done.
   F5.tap(o)    ACT: he taps a column on the board (the place of a digit, the first place two numbers differ).
   F5.move(o)   ACT (pv5b): 10 times / ÷ 10: he taps each column of the top row and its discs go one place left (or right) into the row below.
   F5.write(o)  he reads the board and writes the number (keypad; the board stays in the scene).
   F5.demo(sc, title, steps, end) Watch me on the board: each step { rows, glow, digits, line } shows by itself. */
(function () {
  var F5 = window.F5 = {}, $ = PV.$, $$ = PV.$$, F = PV.fmt;
  F5.SCENE = { pic: '/pics/core-math-pv0501-today.webp', alt: 'Two boys look up at a tall fundraising board beside the new shul being built', work: true };
  F5.VAL = [100000, 10000, 1000, 100, 10, 1];
  F5.LAB = ['100,000', '10,000', '1,000', '100', '10', '1'];
  F5.NAME = ['hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'ones'];
  F5.ONE = ['hundred thousand', 'ten thousand', 'thousand', 'hundred', 'ten', 'one'];
  F5.dig = function (n) { var s = String(n); while (s.length < 6) s = '0' + s; return s.split('').map(Number); };
  F5.val = function (d) { var v = 0; for (var i = 0; i < 6; i++) v += d[i] * F5.VAL[i]; return v; };
  F5.pl = function (k, i) { return k + ' ' + (k === 1 ? F5.ONE[i] : F5.NAME[i]); };
  /* digits as he writes them: no zeros in front, a comma before the thousands */
  F5.shown = function (d) { var s = '', lead = true; for (var i = 0; i < 6; i++) { if (lead && !d[i] && i < 5) { s += ' '; continue; } lead = false; s += d[i]; } return s; };
  var css = function () { if ($('#f5css')) return; var s = document.createElement('style'); s.id = 'f5css'; s.textContent =
    '.f5-b{position:absolute;left:2%;right:2%;top:27%;bottom:2.5%;background:rgba(255,252,242,.95);border:3px solid #8a6a3a;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,.3);display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:minmax(0,1fr);overflow:hidden}' +
    '.f5-c{display:flex;flex-direction:column;align-items:stretch;border-left:2px dashed #d9c79e;min-width:0;padding:0 1px}.f5-c:first-child{border-left:0}' +
    '.f5-c.cm{border-left:4px solid #8a6a3a}.f5-c.glow{background:rgba(255,214,64,.5)}.f5-c.dim{opacity:.35}' +
    '.f5-h{font:800 clamp(8px,1.15vw,15px)/1.15 system-ui,sans-serif;color:#5a3e1b;text-align:center;white-space:nowrap;padding:2px 0;border-bottom:2px solid #e8dcc0}' +
    '.f5-c button.f5-h{background:#fff1c9;border:0;border-bottom:2px solid #e8dcc0;cursor:pointer}' +
    '.f5-r{flex:1;display:flex;flex-direction:column;min-height:0}.f5-r+.f5-r{border-top:2px solid #c9b48e}' +
    '.f5-st{flex:1;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:2px;min-height:0;background:none;border:0;padding:2px;cursor:default}' +
    '.f5-st.tap{cursor:pointer}.f5-st.tap:hover{background:rgba(31,122,255,.12)}' +
    '.f5-st i{display:block;width:clamp(9px,1.75vw,23px);aspect-ratio:1;border-radius:50%;box-shadow:inset 0 -2px 0 rgba(0,0,0,.25),0 1px 1px rgba(0,0,0,.25)}' +
    '.f5-st i.new{animation:f5in .4s ease-out}.f5-b.r3 .f5-st i{width:clamp(6px,1.15vw,15px)}.f5-b.r3 .f5-d{font-size:clamp(11px,1.6vw,22px)}.f5-st.over{background:rgba(224,69,43,.18)}.f5-st.moved{opacity:.28}' +
    '.f5-st i.k0{background:#1f8a8a}.f5-st i.k1{background:#8a5cc8}.f5-st i.k2{background:#d0533c}.f5-st i.k3{background:#2e9a5a}.f5-st i.k4{background:#4a8fd8}.f5-st i.k5{background:#e0a020}' +
    '.f5-d{font:900 clamp(13px,2.3vw,30px)/1.1 system-ui,sans-serif;color:#1d3b6a;text-align:center;border-top:2px solid #e8dcc0;min-height:1.15em;position:relative}' +
    '.f5-c:nth-child(3) .f5-d.cmd::after{content:",";position:absolute;right:-.12em}' +
    '.f5-n{position:absolute;left:3px;font:800 clamp(8px,1vw,13px)/1 system-ui,sans-serif;color:#fff;background:#5a3e1b;border-radius:6px;padding:2px 5px;z-index:1}' +
    '.f5-c.ring .f5-d{outline:3px solid #e0452b;outline-offset:-3px;border-radius:6px}' +
    '.f5-keys{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0}.f5-keys button{display:flex;align-items:center;gap:6px;justify-content:center;font:800 18px/1 system-ui,sans-serif;white-space:nowrap;padding:9px 6px;border-radius:12px;border:2px solid #c9b48e;background:#fff;cursor:pointer}' +
    '.f5-keys button i{width:20px;height:20px;border-radius:50%;flex:0 0 20px}.f5-keys i.k0{background:#1f8a8a}.f5-keys i.k1{background:#8a5cc8}.f5-keys i.k2{background:#d0533c}.f5-keys i.k3{background:#2e9a5a}.f5-keys i.k4{background:#4a8fd8}.f5-keys i.k5{background:#e0a020}' +
    '.f5-cnt{display:flex;flex-wrap:wrap;gap:5px;align-items:center;justify-content:center;margin:0 0 6px}.f5-cnt span{font:800 16px/1 system-ui,sans-serif;color:#5a3e1b;width:100%;text-align:center}.f5-cnt button{min-width:36px;padding:7px 0;font:800 18px/1 system-ui,sans-serif;border-radius:10px;border:2px solid #c9b48e;background:#fffaf0;cursor:pointer}.f5-cnt button.on{background:#ffd34d;border-color:#e07a1f}' +
    '#rl.f5-run{font-size:clamp(15px,1.5vw,20px);line-height:1.3}@media (max-width:700px){.f5-keys button{font-size:13px;padding:8px 3px;gap:3px}.f5-keys button i{width:14px;height:14px;flex-basis:14px}.f5-b{top:18%}}' +
    '@keyframes f5in{from{transform:scale(.2);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(s); };
  /* the board: o.rows (1 or 2 rows of 6 digits), o.names, o.glow, o.dim, o.digits, o.mark, o.tap ('add' | 'take' | 'col' | 'row0'), o.fresh {row: [cols]} */
  F5.board = function (o) { if (window.PV && PV.inCheck && o && o.glow) { var oc = {}; for (var qc in o) oc[qc] = o[qc]; oc.glow = Array.isArray(o.glow) ? [] : null; o = oc; }   /* the check gives no hints: nothing lit */
    var host = $('#pvspots'); if (!host) return; css(); var rows = o.rows || [[0, 0, 0, 0, 0, 0]], h = '<div class="f5-b' + (rows.length > 2 ? ' r3' : '') + '" id="f5b">';
    var showD = function (r) { return o.digits === true || (Array.isArray(o.digits) && o.digits.indexOf(r) >= 0); };
    for (var c = 0; c < 6; c++) {
      var cls = 'f5-c' + (c === 3 ? ' cm' : '') + ((o.glow || []).indexOf(c) >= 0 ? ' glow' : '') + ((o.dim || []).indexOf(c) >= 0 ? ' dim' : '') + (o.mark && o.mark.c === c ? ' ring' : '');
      h += '<div class="' + cls + '">' + (o.tap === 'col' ? '<button class="f5-h" data-f5c="' + c + '" aria-label="the ' + F5.NAME[c] + '">' + F5.LAB[c] + '</button>' : '<div class="f5-h">' + F5.LAB[c] + '</div>');
      rows.forEach(function (d, r) { if (!d) return; var ds = '', fr = (o.fresh && o.fresh[r]) || [], tapS = o.tap === 'take' && r === (o.takeRow || 0) || o.tap === 'row0' && r === 0 && d[c] > 0;
        for (var k = 0; k < d[c]; k++) ds += '<i class="k' + c + (fr.indexOf(c) >= 0 ? ' new' : '') + '"></i>';
        var lead = c < 5 && d.slice(0, c + 1).every(function (x) { return !x; });   /* no 0 written in front of a number */
        h += '<div class="f5-r">' + (c === 0 && o.names && o.names[r] ? '<span class="f5-n">' + o.names[r] + '</span>' : '') +
          '<button class="f5-st' + (tapS ? ' tap' : '') + (o.faded && (o.faded[r] || []).indexOf(c) >= 0 ? ' moved' : '') + (d[c] > 9 ? ' over' : '') + '" data-f5s="' + r + '-' + c + '"' + (tapS ? '' : ' tabindex="-1"') + ' aria-label="' + d[c] + ' ' + F5.NAME[c] + '">' + ds + '</button>' +
          (showD(r) ? '<div class="f5-d' + (d[0] || d[1] || d[2] ? ' cmd' : '') + '">' + (lead ? '' : d[c]) + '</div>' : '') + '</div>'; });
      h += '</div>';
    }
    host.innerHTML = h + '</div>';
    if ($('#pvsc')) $('#pvsc').classList.add('asking');
  };
  var tone = function (k) { STAGE.tone([[440 + k * 40, .05, .08, 'triangle']]); };
  var keyHtml = function (idp) { var h = '<div class="f5-keys" id="' + idp + '">'; for (var c = 0; c < 6; c++) h += '<button data-f5k="' + c + '" aria-label="lay a ' + F5.LAB[c] + ' disc"><i class="k' + c + '"></i>+ ' + F5.LAB[c] + '</button>'; return h + '</div>'; };
  var goBtn = function (id, t) { return '<div style="display:flex;justify-content:flex-end"><button class="st-go" id="' + id + '">' + (t || 'Done') + '</button></div>'; };
  var typeIn = function (host, v) { String(v).split('').forEach(function (d) { var b = host.querySelector('[data-k="' + d + '"]'); if (b) b.click(); }); var ck = host.querySelector('[data-k="ck"]'); if (ck) ck.click(); };

  /* MAKE: o = { n, say, show, short, why, start [6], names, pay }. He taps a disc button (below the task) to lay a disc in its column on the
     board, taps a column on the board to take one back, then Done. A column holds at most 9 (10 of them make 1 to the left). */
  F5.make = function (o) {
    var it = { kind: 'scene', act: true, drawn: 1, n: F(o.n), say: o.say, show: o.show, short: o.short || 'make ' + F(o.n), why: o.why || F5.whyOf(o.n), pay: o.pay };
    it.draw = function (sc, head, finish, quiet) {
      var d = (o.start || [0, 0, 0, 0, 0, 0]).slice(), stop = false, fresh = [];
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + keyHtml('f5k') + '<div class="f5-cnt" id="f5n" style="display:none"></div><div class="runline f5-run" id="rl"></div>' + goBtn('f5dn'));
      /* a place is picked: he can set how many of it in one tap (no 7 taps for 7 discs; the count is the thinking) */
      var cur = -1, strip = function () { var n = $('#f5n'); if (cur < 0 || stop) { n.style.display = 'none'; return; } n.style.display = '';
        n.innerHTML = '<span>How many ' + F5.LAB[cur] + 's?</span>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (k) { return '<button data-f5n="' + k + '"' + (d[cur] === k ? ' class="on"' : '') + '>' + k + '</button>'; }).join('');
        $$('#f5n [data-f5n]').forEach(function (b) { b.onclick = function () { if (stop) return; var k = +b.dataset.f5n; fresh = k > d[cur] ? [cur] : []; d[cur] = k; tone(6 - cur); draw(); }; }); };
      var draw = function () { F5.board({ rows: [d], names: o.names, tap: stop ? '' : 'take', fresh: { 0: fresh }, digits: false }); fresh = [];
        if (!quiet && !stop) $('#rl').innerHTML = F5.val(d) ? 'On the board: ' + d.map(function (k, c) { return k ? F5.pl(k, c) : ''; }).filter(Boolean).join(', ') + '.' : 'Tap a disc to put it on the board.';
        $$('#f5b .f5-st.tap').forEach(function (b) { b.onclick = function () { if (stop) return; var c = +b.dataset.f5s.split('-')[1]; if (d[c]) { d[c]--; tone(1); draw(); } }; }); strip(); };
      $$('#f5k [data-f5k]').forEach(function (b) { b.onclick = function () { if (stop) return; var c = +b.dataset.f5k; cur = c; if (d[c] >= 9) { PV.info('9 is the most in one place. 10 of them make 1 in the place to the left.'); return; } d[c]++; fresh = [c]; tone(6 - c); draw(); }; });
      $('#f5dn').onclick = function (e) { if (stop) return; var v = F5.val(d);
        if (!v) { PV.info('Put the discs on the board first.'); return; }
        stop = true; $('#f5k').style.pointerEvents = 'none'; draw(); finish(v === o.n, F(v), e.currentTarget, o.why || F5.whyOf(o.n, d)); };
      draw(); };
    it.auto = function (wrong) { var S = o.start || [0, 0, 0, 0, 0, 0], W = F5.dig(o.n);
      for (var c = 0; c < 6; c++) { for (var k = S[c]; k < W[c]; k++) $('#f5k [data-f5k="' + c + '"]').click(); for (var j = W[c]; j < S[c]; j++) $('#f5b [data-f5s="0-' + c + '"]').click(); }
      if (wrong) { if (W[5] < 9) $('#f5k [data-f5k="5"]').click(); else $('#f5b [data-f5s="0-5"]').click(); }
      $('#f5dn').click(); };
    return it;
  };
  /* the "How to do it" line for a number: its places, and the empty places get a 0 */
  F5.whyOf = function (n, got) { var W = F5.dig(n), parts = [], zero = [];
    var first = W.findIndex(function (x) { return x; });
    for (var c = first; c < 6; c++) { if (W[c]) parts.push(F5.pl(W[c], c)); else zero.push(F5.NAME[c]); }
    var s = F(n) + ' is ' + parts.join(', ') + (zero.length ? '. No ' + zero.join(', no ') + ': write 0 there' : '') + '.';
    if (got) { for (var q = 0; q < 6; q++) if (got[q] !== W[q]) { s = 'You put ' + F5.pl(got[q], q) + '. ' + F(n) + ' needs <b>' + F5.pl(W[q], q) + '</b>. ' + s; break; } }
    return s.replace(F(n) + ' is', '<b>' + F(n) + '</b> is');
  };

  /* TAP a column: o = { rows, names, digits, ans (the right column), say, show, short, why, pay, n (what he found, for the record) } */
  F5.tap = function (o) {
    var it = { kind: 'scene', act: true, drawn: 1, n: o.n != null ? o.n : F5.LAB[o.ans], say: o.say, show: o.show, short: o.short, why: o.why, pay: o.pay };
    it.draw = function (sc, head, finish, quiet) {
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + '<div class="runline" id="rl">' + (quiet ? '' : (o.cue || 'Tap a place on the board.')) + '</div>');
      F5.board({ rows: o.rows, names: o.names, digits: o.digits != null ? o.digits : true, tap: 'col' });
      $$('#f5b [data-f5c]').forEach(function (b) { b.onclick = function () { var c = +b.dataset.f5c; $$('#f5b [data-f5c]').forEach(function (x) { x.disabled = true; });
        F5.board({ rows: o.rows, names: o.names, digits: o.digits != null ? o.digits : true, glow: [c] }); finish(c === o.ans, F5.LAB[c], b, o.why); }; }); };
    it.auto = function (wrong) { $('#f5b [data-f5c="' + (wrong ? (o.ans + 1) % 6 : o.ans) + '"]').click(); };
    return it;
  };

  /* WRITE: he reads the board and writes the number. o = { d [6], names, say, short, why, pay } (a keypad question; the board stays) */
  F5.write = function (o) { var v = F5.val(o.d);
    return { kind: 'pad', n: v, max: 7, say: o.say || 'Write the number on the board.', short: o.short || 'write ' + F(v), why: o.why || F5.whyOf(v), pay: o.pay,
      keepDraw: function () { F5.board({ rows: [o.d], names: o.names, digits: false }); } }; };

  /* MOVE (pv5b): o = { n (top row), dir: 'left' (10 times) | 'right' (÷ 10), say, short, why, ask (the keypad question after), names }.
     The top row is what the class raised. He taps each column of the top row: its discs go one place left (or right) into the second row.
     When every column is moved, he writes the new number. */
  F5.move = function (o) {
    var L = o.dir !== 'right', top = F5.dig(o.n), goal = L ? o.n * 10 : o.n / 10;
    var it = { kind: 'scene', act: true, drawn: 1, n: goal, ansText: F(goal), say: o.say, short: o.short || (L ? '10 × ' : '÷ 10 ') + F(o.n), why: o.why, pay: o.pay };
    it.draw = function (sc, head, finish, quiet) {
      var bot = [0, 0, 0, 0, 0, 0], left = top.map(function (k) { return k > 0; }), padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><p class="hline" id="f5q" style="font-size:24px;font-weight:800" hidden>' + (o.ask || 'What number is in the bottom row?') + '</p><div id="f5p" hidden></div>');
      var draw = function (fr) { var rest = left.some(Boolean);
        F5.board({ rows: [top, bot], names: o.names || ['Gave', L ? '10 times' : '÷ 10'], tap: rest ? 'row0' : '', fresh: { 1: fr || [] }, digits: [0], faded: { 0: top.map(function (k, c) { return k && !left[c] ? c : -1; }) } });
        if (!quiet) $('#rl').innerHTML = rest ? (L ? 'Tap each place. Its discs move one place left.' : 'Tap each place. Its discs move one place right.') : (L ? 'Every disc moved one place left.' : 'Every disc moved one place right.');
        $$('#f5b .f5-st.tap').forEach(function (b) { b.onclick = function () { var c = +b.dataset.f5s.split('-')[1]; if (!left[c]) return;
          var to = L ? c - 1 : c + 1;
          if (to < 0) { PV.info('The board has no place to the left of the hundred thousands.'); return; }
          if (to > 5) { PV.info('A 1 cannot be cut into ten parts here. Only numbers that end in 0 here.'); return; }
          bot[to] = top[c]; left[c] = false; STAGE.tone([[520, .06], [700 + to * 20, .1]]); draw([to]); up(); }; }); };
      var up = function () { if (padOn || left.some(Boolean)) return; padOn = true; $('#f5p').hidden = false; $('#f5q').hidden = false; };
      PV.pad($('#f5p'), function (val, el) { finish(val === goal, val, el, it.why); }, 6);
      draw(); up(); };
    it.auto = function (wrong) { for (var c = 0; c < 6; c++) if (top[c]) { var b = $('#f5b [data-f5s="0-' + c + '"]'); if (b) b.click(); } typeIn($('#f5p'), wrong ? goal + 1 : goal); };
    return it;
  };

  /* COMPARE (pv5c): o = { a, b, names, say, short, why, pay }. Two rows on the board. He taps the first place (from the left) where
     the two rows are different, then the sign. A place that is the same gives a line, not a miss; the sign decides. */
  F5.cmp = function (o) {
    var A = F5.dig(o.a), Bd = F5.dig(o.b), w = o.a < o.b ? 0 : o.a === o.b ? 1 : 2, place = [0, 1, 2, 3, 4, 5].filter(function (c) { return A[c] !== Bd[c]; })[0];
    var it = { kind: 'scene', act: true, drawn: 1, n: ['<', '=', '>'][w], say: o.say, short: o.short || F(o.a) + ' ? ' + F(o.b), why: o.why || F5.whyCmp(o.a, o.b), pay: o.pay };
    it.draw = function (sc, head, finish, quiet) { var got = place == null, names = o.names || ['Top', 'Bottom'];
      PV.show(sc, head + STAGE.say(it.say) + '<div class="num" style="text-align:center;font-size:clamp(24px,3vw,36px)">' + F(o.a) + ' <span style="color:#e0452b">?</span> ' + F(o.b) + '</div>' +
        '<div class="runline f5-run" id="rl"></div><div style="display:' + (got ? 'flex' : 'none') + ';gap:12px;justify-content:center" id="f5sg">' +
        ['&lt;', '=', '&gt;'].map(function (t, i) { return '<button class="trade" data-f5sg="' + i + '" style="font-size:30px;padding:8px 26px" aria-label="' + ['less than', 'equal to', 'more than'][i] + '">' + t + '</button>'; }).join('') + '</div>');
      var draw = function () { F5.board({ rows: [A, Bd], names: names, digits: true, tap: got ? '' : 'col', glow: got && place != null ? [place] : [] });
        $('#rl').innerHTML = quiet ? '' : got ? (place != null ? 'The ' + F5.NAME[place] + ': ' + A[place] + ' and ' + Bd[place] + '. Tap the sign.' : 'Every place is the same. Tap the sign.') : 'Start at the left. Tap the first place that is different.';
        $$('#f5b [data-f5c]').forEach(function (e) { e.onclick = function () { var c = +e.dataset.f5c;
          if (c !== place && quiet) { got = true; $$('#f5b [data-f5c]').forEach(function (x) { x.disabled = true; }); finish(false, 'place ' + F5.LAB[c], e, it.why); return; }   /* the check: no help, a wrong place is a miss */
          if (c !== place) { PV.info(A[c] === Bd[c] ? 'Both have ' + A[c] + ' there. Look one place to the right.' : 'Start at the left. A place before it is different.'); return; }
          got = true; $('#f5sg').style.display = 'flex'; tone(6); draw(); }; }); };
      $$('#f5sg [data-f5sg]').forEach(function (e) { e.onclick = function () { $$('#f5sg [data-f5sg]').forEach(function (x) { x.disabled = true; }); finish(+e.dataset.f5sg === w, ['<', '=', '>'][+e.dataset.f5sg], e, it.why); }; });
      draw(); };
    it.auto = function (wrong) { if (place != null) $('#f5b [data-f5c="' + place + '"]').click(); $('#f5sg [data-f5sg="' + (wrong ? (w + 1) % 3 : w) + '"]').click(); };
    return it;
  };
  F5.whyCmp = function (a, b) { var A = F5.dig(a), Bd = F5.dig(b), c = [0, 1, 2, 3, 4, 5].filter(function (k) { return A[k] !== Bd[k]; })[0];
    if (c == null) return 'Every place is the same: <b>' + F(a) + ' = ' + F(b) + '</b>.';
    var big = A[c] > Bd[c];
    return 'Look from the left. The ' + F5.NAME[c] + ' are different: ' + A[c] + ' and ' + Bd[c] + '. So <b>' + F(a) + (big ? ' &gt; ' : ' &lt; ') + F(b) + '</b>.'; };
  /* WATCH ME on the board: steps [{ rows, names, glow, digits, mark, line }], each shows by itself */
  F5.demo = function (sc, title, steps, end) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; F5.board(s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, s.wait || 1900); };
    setTimeout(step, 400); };
})();
