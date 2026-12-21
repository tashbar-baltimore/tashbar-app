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
    '.t3-ten{flex:0 0 9%;width:9%;position:relative}.t3-ten img{width:100%;aspect-ratio:1;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}' +
    '.t3-ten em{position:absolute;left:50%;top:55%;transform:translate(-50%,-50%);font:900 clamp(8px,1vw,13px)/1 system-ui,sans-serif;font-style:normal;color:#fff;background:rgba(122,62,0,.85);border-radius:6px;padding:1px 3px}' +
    '@keyframes t3in{from{transform:translateX(-30px);opacity:0}to{transform:none;opacity:1}}@keyframes t3p{50%{transform:scale(1.06)}}';
    document.head.appendChild(s); };
  var rowAt = function (i, k) { k = k || 5; return [i < k ? 5 : 42, 48 + (i < k ? i : i - k) * 9.6]; };
  var tagAt = function (i, k) { return k && i >= k ? i - k + 1 : i + 1; };   /* with a split each part has its own running total */
  /* o = { per, rows, tags (the running total at each row's end), tap (a row can be taken back), pile, fresh } */
  T3.tray = function (o) {
    if (!$('#pvspots')) PV.scenePieces({ slots: [], pieces: [ROLL] }, { n: 0, gone: {}, tap: '' });
    var host = $('#pvspots'); css();
    var h = '<div class="t3-tray"></div>';
    for (var i = 0; i < o.rows; i++) { var p = rowAt(i, o.split), rolls = '';
      for (var k = 0; k < o.per; k++) rolls += o.unit > 1 ? '<span class="t3-ten"><img src="' + PILE + '" alt=""><em>' + o.unit + '</em></span>' : '<img src="' + ROLL + '" alt="">';
      h += '<button class="t3-row' + (o.tap ? ' tap' : '') + (o.per ? '' : ' empty') + (i === o.fresh ? ' new' : '') + '" data-t3r="' + i + '" style="left:' + p[0] + '%;top:' + p[1] + '%"' + (o.tap ? '' : ' tabindex="-1"') + ' aria-label="row ' + (i + 1) + ' of ' + o.per + ' rolls">' + rolls + (o.tags ? '<b>' + o.per * tagAt(i, o.split) * (o.unit || 1) + '</b>' : '') + '</button>'; }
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
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + '<div class="runline" id="rl"></div><p class="hline" id="t3q" style="font-size:24px;font-weight:800" hidden>' + (o.mode === 'div' ? 'How many rows?' : 'How many rolls?') + '</p><div id="t3p" hidden></div>');
      var line = function () { if (quiet) return '';
        if (o.mode === 'div') return rows ? rows + (rows === 1 ? ' row' : ' rows') + (it.tags ? ': ' + rows * b + ' rolls.' : '.') : 'Put rows of ' + b + '. Stop at ' + o.total + '.';
        return rows ? rows + (rows === 1 ? ' row of ' : ' rows of ') + b + (o.unit > 1 ? ' bags.' : '.') : (goal ? 'Tap the rolls to put a row.' : 'No rows at all.'); };
      var ready = function () { return o.mode === 'div' ? rows * b >= o.total : rows === goal; };
      var draw = function (fresh) {
        T3.tray({ per: b, unit: o.unit, rows: rows, split: o.split, tags: !quiet && it.tags, tap: true, pile: rows < 10 && goal > 0, fresh: fresh });
        $('#rl').innerHTML = line();
        var pl = $('#t3pile'); if (pl) pl.onclick = function () {
          if (o.mode !== 'div' && rows >= goal) { PV.info('That is ' + goal + (goal === 1 ? ' row' : ' rows') + ' already.'); return; }
          if (o.mode === 'div' && rows * b >= o.total) { PV.info('You have ' + o.total + ' already.'); return; }
          rows++; STAGE.tone([[480 + rows * 30, .05, .08, 'triangle']]); draw(rows - 1); up(); };
        $$('.t3-row.tap').forEach(function (r) { r.onclick = function () { if (lock) { PV.info('First write how many.'); return; } if (rows <= 0) return; rows--; draw(); up(); }; });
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
      if (o.part && !o.partFirst) { if (wrong) { type(o.part[1] + 1); return; } type(o.part[1]); }
      type(wrong ? it.n + 1 : it.n); };
    return it;
  };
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
})();
