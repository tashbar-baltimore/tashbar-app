/* v2/app/g3-math/tray3.js: the Grade 3 times-and-divide unit's world (seat L-23, 2026-12-21): Tzvi Hirsch's bakery tray.
   He puts the rolls on the tray in rows; the rows are the times fact (3 × 4 is 3 rows of 4). Generalized from seat L-45's tray
   (v2/app/g4-math/fact12.js) for facts to 10 × 10: up to 10 rows of up to 10, in two columns of 5 rows.
   Art: the kit L45-BAKE (g4-bake-sheet-top, g4-bake-roll-top, g4-bake-box-top) when it arrives; until then bake-counter-wide (the scene),
   kabc-pic-bun (one roll), px-bun (the pile he taps) and a plain helper tray panel.
   T3.SCENE: the scene for PV.run. T3.tray(o): draw the tray. T3.act(o): an act he does on the tray (it.draw / it.auto). T3.demo: Watch me. */
(function () {
  var $ = PV.$, $$ = PV.$$;
  var ROLL = '/pics/kabc-pic-bun.webp', PILE = '/pics/px-bun.webp';
  var T3 = window.T3 = { ROLL: ROLL, PILE: PILE };
  T3.SCENE = { pic: '/pics/bake-counter-wide.webp', alt: 'A warm bakery counter with shelves of challah, a glass case of rugelach and a big tray in front', work: true };
  T3.END = { pic: '/pics/bake-shabbos-street.webp', alt: 'Men and boys walk home on Friday with white bakery boxes and challah while the bakery window glows' };
  var css = function () { if ($('#t3css')) return; var s = document.createElement('style'); s.id = 't3css'; s.textContent =
    '.t3-tray{position:absolute;left:3%;right:19%;top:45%;bottom:2.5%;background:rgba(255,248,232,.93);border:3px solid #b98a4e;border-radius:14px;box-shadow:0 4px 10px rgba(0,0,0,.25)}' +
    '.t3-row{position:absolute;width:37%;height:8.6%;display:flex;flex-wrap:nowrap;align-items:center;gap:.6%;background:none;border:0;padding:0;cursor:default}' +
    '.t3-row.tap{cursor:pointer}.t3-row img{flex:0 0 7.6%;width:7.6%;aspect-ratio:1;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}' +
    '.t3-row.new img{animation:t3in .35s ease-out}.t3-row.empty{border:2px dashed rgba(122,62,0,.45);border-radius:8px}' +
    '.t3-row b{margin-left:4px;font:900 clamp(10px,1.35vw,18px)/1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:8px;padding:2px 5px}' +
    '.t3-pile{position:absolute;right:2.5%;top:52%;width:14%;background:none;border:0;padding:0;cursor:pointer;animation:t3p 1.4s ease-in-out infinite}' +
    '.t3-pile img{width:100%;filter:drop-shadow(0 3px 4px rgba(0,0,0,.4))}.t3-pile span{display:block;font:800 clamp(10px,1.2vw,15px)/1.1 system-ui,sans-serif;color:#fff;text-shadow:0 0 3px #000,0 0 2px #000;text-align:center}' +
    '.t3-ten{flex:0 0 10.4%;width:10.4%;position:relative}.t3-ten img{width:100%;aspect-ratio:1;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}' +
    '.t3-ten em{position:absolute;left:50%;top:88%;transform:translate(-50%,-50%);font:900 clamp(7px,.85vw,12px)/1 system-ui,sans-serif;font-style:normal;color:#fff;background:rgba(122,62,0,.85);border-radius:6px;padding:1px 3px}' +
    '.t3-row.t3-sm{height:4.9%;width:60%}.t3-row.t3-sm img{flex:0 0 auto;width:auto;height:100%}.t3-back{position:absolute;right:2.5%;top:80%;width:14%;font:800 clamp(10px,1.2vw,15px)/1.1 system-ui,sans-serif;background:#fff6e0;border:2px solid #b98a4e;border-radius:10px;padding:4px 2px;cursor:pointer;color:#7a3e00}' +
    '@keyframes t3in{from{transform:translateX(-30px);opacity:0}to{transform:none;opacity:1}}@keyframes t3p{50%{transform:scale(1.06)}}';
    document.head.appendChild(s); };
  var rowAt = function (i, k) { if (k === 'col') return [5, 46.5 + i * 5.45]; k = k || 5; return [i < k ? 5 : 42, 48 + (i < k ? i : i - k) * 9.6]; };   /* 'col': one column of up to 9 short rows (sq1: a square looks square) */
  var tagAt = function (i, k) { return k && k !== 'col' && i >= k ? i - k + 1 : i + 1; };   /* with a split each part has its own running total */
  /* o = { per, rows, tags (the running total at each row's end), tap (a row can be taken back), pile, fresh } */
  T3.tray = function (o) {
    if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: [ROLL] }, { n: 0, gone: {}, tap: '' });
    var host = $('#pvspots'); css();
    var h = '<div class="t3-tray"></div>';
    for (var i = 0; i < o.rows; i++) { var p = rowAt(i, o.split), rolls = '';
      for (var k = 0; k < o.per; k++) rolls += o.unit > 1 ? '<span class="t3-ten"><img src="' + PILE + '" alt=""><em>' + o.unit + '</em></span>' : '<img src="' + ROLL + '" alt="">';
      h += '<button class="t3-row' + (o.split === 'col' ? ' t3-sm' : '') + (o.tap ? ' tap' : '') + (o.per ? '' : ' empty') + (i === o.fresh ? ' new' : '') + '" data-t3r="' + i + '" style="left:' + p[0] + '%;top:' + p[1] + '%"' + (o.tap ? '' : ' tabindex="-1"') + ' aria-label="row ' + (i + 1) + ' of ' + o.per + ' rolls">' + rolls + (o.tags ? '<b>' + o.per * tagAt(i, o.split) * (o.unit || 1) + '</b>' : '') + '</button>'; }
    if (o.back && o.rows > 0) h += '<button class="t3-back" id="t3back" aria-label="take a row back">− 1 row</button>';
    if (o.pile) h += '<button class="t3-pile" id="t3pile" aria-label="put a row of ' + o.per + ' rolls"><img src="' + PILE + '" alt=""><span>' + (o.unit > 1 ? 'A row of ' + o.per + ' bags' : 'A row of ' + o.per) + '</span></button>';
    host.innerHTML = h;
    if ($('#pvsc')) $('#pvsc').classList.add('asking');
  };
  /* THE ACT. mode 'times': a × b is a rows of b; he puts the rows, then writes how many rolls.
     mode 'div': n ÷ b; he puts rows of b until there are n rolls, then writes how many rows.
     mode 'fix': someone put `start` rows for a × b; he puts the rows they missed (or takes back extra), then writes a × b.
     o.tags: running totals at the row ends (Watch me, Together, the first tries; never in the check). */
  T3.act = function (o) {
    var b = o.b, goal = o.mode === 'div' ? o.n : o.a;
    var it = { kind: 'scene', act: true, drawn: 1, unit: o.unit, mode: o.mode, a: o.a, b: b, short: o.short, say: o.say, qsay: o.qsay, why: o.why, n: o.n, pay: o.pay, tags: o.tags };
    it.draw = function (sc, head, finish, quiet) {
      var rows = o.start || 0, padOn = false, lock = !!o.partFirst;   /* o.partFirst: the keypad asks the part before he moves a row (9s: 10 rows first) */
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + '<div class="runline" id="rl"></div>' + (o.mode === 'div' ? '<div style="text-align:right"><button class="trade" id="t3dn" style="font-size:22px;padding:10px 24px">Done</button></div>' : '') + '<p class="hline" id="t3q" style="font-size:24px;font-weight:800" hidden>' + (o.mode === 'div' ? 'How many rows?' : 'How many rolls?') + '</p><div id="t3p" hidden></div>');
      var line = function () { if (quiet) return '';
        if (o.mode === 'div' && o.timesLine) return rows ? rows + ' × ' + b + ' = ' + rows * b + (rows * b >= o.total ? '.' : '. Not ' + o.total + ' yet.') : '? × ' + b + ' = ' + o.total;   /* the times fact, backwards (div2) */
        if (o.mode === 'div') return rows ? rows + (rows === 1 ? ' row' : ' rows') + (it.tags ? ': ' + rows * b + ' rolls.' : '.') : 'Put rows of ' + b + '. Stop at ' + o.total + '.';
        return rows ? rows + (rows === 1 ? ' row of ' : ' rows of ') + b + (o.unit > 1 ? ' bags.' : '.') : (goal ? 'Tap the rolls to put a row.' : 'No rows at all.'); };
      var stop = false, ready = function () { return o.mode === 'div' ? stop : rows === goal; };   /* div: he says Done himself (review L-23 r1: the keypad no longer shows up when the rows reach n) */
      var draw = function (fresh) {
        T3.tray({ per: b, unit: o.unit, rows: rows, split: o.split, tags: !quiet && it.tags, tap: true, back: true, pile: (o.mode === 'div' || rows < 10) && goal > 0, fresh: fresh });
        $('#rl').innerHTML = line();
        var pl = $('#t3pile'); if (pl) pl.onclick = function () {
          if (o.mode !== 'div' && rows >= goal) { PV.info('That is ' + goal + (goal === 1 ? ' row' : ' rows') + ' already.'); return; }
          if (stop) return; if (rows >= (o.split === 'col' ? 9 : 10)) { PV.info('The tray is full.'); return; }
          rows++; STAGE.tone([[480 + rows * 30, .05, .08, 'triangle']]); draw(rows - 1); up(); };
        var back = function () { if (lock) { PV.info('First write how many.'); return; } if (stop || rows <= 0) return; rows--; draw(); up(); };
        $$('.t3-row.tap').forEach(function (r) { r.onclick = back; }); if ($('#t3back')) $('#t3back').onclick = back;
        if ($('#t3dn')) $('#t3dn').onclick = function () { if (stop) return; if (lock) { PV.info('First write how many.'); return; } if (!rows) { PV.info('Put rows first.'); return; }
          stop = true; if (rows * b !== o.total) { $$('.t3-row, #t3pile, #t3back').forEach(function (r) { r.style.pointerEvents = 'none'; }); it.res = rows + (rows === 1 ? ' row of ' : ' rows of ') + b + (rows === 1 ? ' makes ' : ' make ') + rows * b + ', not ' + o.total + '.'; finish(false, rows * b, $('#t3dn'), it.why); return; }
          $('#t3dn').hidden = true; up(); };
      };
      var up = function () { if (padOn || !ready()) return; padOn = true; $('#t3p').hidden = false; $('#t3q').hidden = false; };
      var part = !!o.part; if (part) $('#t3q').innerHTML = o.part[0];
      var mkPad = function () { PV.pad($('#t3p'), function (val, el) {
        if (part) { if (val !== o.part[1]) { $$('.t3-row, #t3pile').forEach(function (r) { r.style.pointerEvents = 'none'; }); finish(false, val, el, it.why); return; }
          part = false; if (o.partFirst) { lock = false; padOn = false; $('#t3p').hidden = true; $('#t3q').hidden = true; if (o.after) $('#rl').innerHTML = o.after; }
          $('#t3q').innerHTML = (o.mode === 'div' ? 'How many rows?' : 'Now all the rolls. How many?'); STAGE.tone([[700, .05, .08, 'triangle']]); mkPad(); up(); return; }
        $$('.t3-row, #t3pile').forEach(function (r) { r.style.pointerEvents = 'none'; }); finish(val === it.n, val, el, it.why); }, 3); };
      mkPad(); if (o.partFirst) { padOn = true; $('#t3p').hidden = false; $('#t3q').hidden = false; }
      draw(); up();
    };
    it.auto = function (wrong) { var rows = o.start || 0, t = 0, type = function (v) { String(v).split('').forEach(function (d) { $('#t3p [data-k="' + d + '"]').click(); }); $('#t3p [data-k="ck"]').click(); };
      if (o.partFirst) { if (wrong) { type(o.part[1] + 1); return; } type(o.part[1]); }
      while (rows > goal && t++ < 20) { $('.t3-row.tap').click(); rows--; }
      while ((o.mode === 'div' ? rows * b < o.total : rows < goal) && t++ < 20) { $('#t3pile').click(); rows++; }
      if (o.mode === 'div') $('#t3dn').click();
      if (o.part && !o.partFirst) { if (wrong) { type(o.part[1] + 1); return; } type(o.part[1]); }
      type(wrong ? it.n + 1 : it.n); };
    return it;
  };
  /* SHARE: n rolls into k rows (k plates or boxes, one for each). The rows start empty; he taps a row to give it one roll, and no row may
     get ahead of the others by more than one (one for each, round and round). When the rolls are gone, he writes how many in each row.
     o = { k, n, say, short, why, tags (the count at each row's end) } */
  var rowsHtml = function (cnt, tap, tags) { var h = '<div class="t3-tray"></div>';
    cnt.forEach(function (c, i) { var p = rowAt(i), rolls = '';
      for (var j = 0; j < c; j++) rolls += '<img src="' + ROLL + '" alt="">';
      h += '<button class="t3-row empty' + (tap ? ' tap' : '') + '" data-t3s="' + i + '" style="left:' + p[0] + '%;top:' + p[1] + '%;' + (tap ? '' : 'pointer-events:none') + '" aria-label="plate ' + (i + 1) + '">' + rolls + (tags && c ? '<b>' + c + '</b>' : '') + '</button>'; });
    return h; };
  T3.showRows = function (cnt) { if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: [ROLL] }, { n: 0, gone: {}, tap: '' }); css(); $('#pvspots').innerHTML = rowsHtml(cnt, false, true); };
  T3.share = function (o) { var k = o.k, n = o.n, q = n / k;
    var it = { kind: 'scene', act: true, drawn: 1, mode: 'share', k: k, n: q, short: o.short, say: o.say, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var cnt = [], left = n, padOn = false; for (var i = 0; i < k; i++) cnt.push(0);
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + '<p class="tf-cue">Tap a plate to give it one roll.</p><div class="runline" id="rl"></div><p class="hline" id="t3q" style="font-size:24px;font-weight:800" hidden>How many on each plate?</p><div id="t3p" hidden></div>');
      var draw = function () {
        if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: [ROLL] }, { n: 0, gen: {}, gone: {}, tap: '' }); css();
        $('#pvspots').innerHTML = rowsHtml(cnt, left > 0, !quiet && o.tags);
        if ($('#pvsc')) $('#pvsc').classList.add('asking');
        $('#rl').innerHTML = left ? left + ' rolls left' : 'The rolls are gone.';
        $$('[data-t3s]').forEach(function (r) { r.onclick = function () { var i = +r.dataset.t3s, lo = Math.min.apply(null, cnt);
          if (left <= 0) return; if (cnt[i] > lo) { PV.info('Give every plate one first.'); return; }
          if (lo >= 1 && left >= k && cnt.every(function (c) { return c === lo; })) { for (var j = 0; j < k; j++) cnt[j]++; left -= k; } else { cnt[i]++; left--; }   /* after his first round, a tap deals one to every plate (review L-23 r1) */
          STAGE.tone([[500 + (n - left) * 15, .05, .08, 'triangle']]); draw(); up(); }; }); };
      var up = function () { if (padOn || left > 0) return; padOn = true; $('#t3p').hidden = false; $('#t3q').hidden = false; };
      PV.pad($('#t3p'), function (val, el) { finish(val === q, val, el, it.why); }, 2);
      draw(); };
    it.auto = function (wrong) { var t = 0; while ($('[data-t3s].tap') && t < 200) { $('[data-t3s="' + (t % k) + '"]').click(); t++; }
      String(wrong ? q + 1 : q).split('').forEach(function (d) { $('#t3p [data-k="' + d + '"]').click(); }); $('#t3p [data-k="ck"]').click(); };
    return it; };
  /* Watch me on the tray: each step puts rows to `to` and says one short line. */
  T3.demo = function (sc, title, per, steps, end, split, unit) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var rows = 0, k = 0; $('#nav').innerHTML = ''; T3.tray({ per: per, rows: 0, split: split, unit: unit });
    var step = function () {
      if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, ''));
      var to = s.to == null ? rows : s.to;
      var one = function () { if (rows > to) { rows--; T3.tray({ per: per, rows: rows, split: split, unit: unit, tags: true }); setTimeout(one, 380); return; } if (rows < to) { rows++; STAGE.tone([[480 + rows * 30, .05, .08, 'triangle']]); T3.tray({ per: per, rows: rows, split: split, unit: unit, tags: true, fresh: rows - 1 }); setTimeout(one, 380); return; }
        T3.tray({ per: per, rows: rows, split: split, unit: unit, tags: true }); setTimeout(step, 1100); };
      one(); };
    setTimeout(step, 500);
  };

  /* PATTERNS (pat1): one row a day. A row is bags of 10 and rolls, its total on its badge. The new row starts as a copy of the row before (faded);
     he adds rolls (+1) or bags (+10) until it follows the rule, taps a row to take the last one back, then Check.
     vals: the totals, null = the row he builds. */
  var patRow = function (v, i, o) { var y = 47 + i * 10.2, t = Math.floor(v / 10), r = v % 10, h = '';
    for (var a = 0; a < t; a++) h += '<span class="t3-pt' + '' + '"><img src="' + PILE + '" alt=""><em>10</em></span>';
    for (var b = 0; b < r; b++) h += '<img src="' + ROLL + '" alt="">';
    return '<button class="t3-row t3-prow' + (o && o.cls ? ' ' + o.cls : '') + '" data-t3d="' + i + '" style="left:4%;top:' + y + '%"' + (o && o.tap ? '' : ' tabindex="-1"') + ' aria-label="day ' + (i + 1) + ': ' + (v == null ? 'empty' : v) + '">' +
      '<i>' + (i + 1) + '</i>' + h + (o && o.hide ? '<b>?</b>' : o && o.base != null && v > o.base ? '<b>' + o.base + ' <span style="color:#2e7a3c">+ ' + (v - o.base) + '</span> = ' + v + '</b>' : '<b>' + v + '</b>') + '</button>'; };
  var patCss = function () { css(); if ($('#t3pcss')) return; var s = document.createElement('style'); s.id = 't3pcss'; s.textContent =
    '.t3-prow{width:76%;gap:.4%}.t3-prow img{flex:0 0 3.6%;width:3.6%}.t3-prow i{font:800 clamp(8px,1vw,13px)/1 system-ui,sans-serif;font-style:normal;color:#7a3e00;width:4%;flex:0 0 4%}' +
    '.t3-pt{flex:0 0 5%;width:5%;position:relative}.t3-pt img{width:100%;aspect-ratio:1}.t3-pt em{position:absolute;left:50%;top:86%;transform:translate(-50%,-50%);font:900 clamp(6px,.75vw,11px)/1 system-ui,sans-serif;font-style:normal;color:#fff;background:rgba(122,62,0,.85);border-radius:5px;padding:0 2px}' +
    '.t3-prow .add,.t3-prow img.add{outline:2px solid #2e7a3c;outline-offset:-1px;border-radius:50%}.t3-prow.build{border:2px dashed #2e7a3c;border-radius:8px;cursor:pointer}' +
    '.t3-pile.p10{top:74%}.t3-pile.p1{top:50%;width:11%}';
    document.head.appendChild(s); };
  T3.patShow = function (vals, o) { o = o || {}; if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: [ROLL] }, { n: 0, gone: {}, tap: '' }); patCss();
    var h = '<div class="t3-tray"></div>'; vals.forEach(function (v, i) { if (v != null) h += patRow(v, i, { hide: o.hide === i }); }); $('#pvspots').innerHTML = h;
    if ($('#pvsc')) $('#pvsc').classList.add('asking'); };
  /* o = { vals, at (the row he builds), want, rule '+d' | '×2', say, short, why, from (the row it copies; default at-1) } */
  T3.pat = function (o) { var it = { kind: 'scene', act: true, drawn: 1, mode: 'pat', n: o.want, short: o.short, say: o.say, why: o.why };
    it.draw = function (sc, head, finish, quiet) { var from = o.from != null ? o.from : o.at - 1, base = o.vals[from], cur = base, hist = [], done = false;
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + '<div class="runline" id="rl"></div><div style="text-align:right"><button class="trade" id="t3ck" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var draw = function () { if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: [ROLL] }, { n: 0, gone: {}, tap: '' }); patCss();
        var h = '<div class="t3-tray"></div>';
        o.vals.forEach(function (v, i) { if (i === o.at) h += patRow(cur, i, { base: base, tap: true, cls: 'build' }); else if (v != null) h += patRow(v, i); });
        h += '<button class="t3-pile p1" id="t3p1" aria-label="add 1 roll"><img src="' + ROLL + '" alt=""><span>+1</span></button><button class="t3-pile p10" id="t3p10" aria-label="add a bag of 10"><img src="' + PILE + '" alt=""><span>+10</span></button>';
        $('#pvspots').innerHTML = h; if ($('#pvsc')) $('#pvsc').classList.add('asking');
        if (!quiet) $('#rl').innerHTML = 'Day ' + (o.at + 1) + ': ' + cur + (cur > base ? ' (you put ' + (cur - base) + ' more)' : '');
        var add = function (k) { if (done) return; if (cur + k > 99) { PV.info('That is too many.'); return; } cur += k; hist.push(k); STAGE.tone([[460 + (cur % 20) * 20, .05, .08, 'triangle']]); draw(); };
        $('#t3p1').onclick = function () { add(1); }; $('#t3p10').onclick = function () { add(10); };
        $$('.t3-prow.build').forEach(function (r) { r.onclick = function () { if (done || !hist.length) return; cur -= hist.pop(); draw(); }; }); };
      $('#t3ck').onclick = function () { if (done) return; if (cur === base && !quiet) { PV.info('Put more rolls first.'); return; } done = true;
        it.res = cur === o.want ? '' : 'Your row has ' + cur + '. ' + o.rule + ' makes ' + o.want + '.'; finish(cur === o.want, cur, $('#t3ck'), it.why); };
      draw(); };
    it.auto = function (wrong) { var d = o.want - o.vals[o.from != null ? o.from : o.at - 1], t = 0;
      while (d >= 10 && t++ < 20) { $('#t3p10').click(); d -= 10; } while (d > 0 && t++ < 40) { $('#t3p1').click(); d--; }
      if (wrong) $('#t3p1').click(); $('#t3ck').click(); };
    return it; };
  /* Watch me: steps { vals, at (a row being built, shown green), line } */
  T3.patDemo = function (sc, title, steps, end) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var k = 0;
    var step = function () { if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; T3.patShow(s.vals); if (s.at != null && s.base != null) { var rows = $$('.t3-prow'); rows[s.at] && (rows[s.at].outerHTML = patRow(s.vals[s.at], s.at, { base: s.base, cls: 'build' })); }
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, '')); setTimeout(step, 1500); };
    setTimeout(step, 400); };
})();
