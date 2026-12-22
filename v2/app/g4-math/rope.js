/* v2/app/g4-math/rope.js: the Grade 4 fractions unit world (seat L-45-G4FRAC, 2026-12-21): the river rope.
   The scene is the River Run's own dock (game-river-open-3: a rope of red floats across the river), so the lesson and its game
   (The River Run, levels W1, W2, W4) use one model: a rope across the water, posts at the wholes, floats at every equal part.
   The rope he taps IS the fraction: the float he taps is the answer (TEACH-PRACTICE-DEEPEN 1b, "the picture is the math").
   Used by efr5 (equal fractions, compare), mix5 (mixed numbers), afr5 (add and take away). Loaded after g4.js.
   RO.draw(o) draws the rope on the scene; RO.act(o) is a lesson's own act (it.draw / it.auto, drawn: 1); RO.watch plays a "Watch me". */
(function () {
  var RO = window.RO = {};
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  RO.SCENE = { pic: '/pics/game-river-open-3.webp', alt: 'A wooden dock on the river in the morning, a small river boat tied up, and a rope of red floats across the water',
    grows: { pieces: ['/pics/game-river-cargo-wood.webp', '/pics/game-river-cargo-oil.webp', '/pics/game-river-cargo-books.webp'], size: 6, n: 16, path: [[5, 91], [95, 91], 0] } };
  /* never the same numbers as one of the last few questions (MISTAKES 3f: the same question twice in a row) */
  var recent = [];
  RO.fresh = function (make) { var v, k, t = 0; do { v = make(); k = JSON.stringify(v); } while (recent.indexOf(k) >= 0 && ++t < 40); recent.push(k); if (recent.length > 4) recent.shift(); return v; };
  /* a mixed number in html, the fraction small and stacked (never "2 3/4" on one line, which reads like 23/4) */
  RO.mn = function (w, a, b) { return '<span style="display:inline-flex;align-items:center;gap:4px;vertical-align:middle">' + (w ? w : '') + (a ? '<span style="display:inline-flex;flex-direction:column;font-size:.62em;line-height:1.05;text-align:center"><span style="border-bottom:3px solid currentColor;padding:0 2px">' + a + '</span><span>' + b + '</span></span>' : '') + '</span>'; };
  RO.big = function (h) { return '<div class="num" style="text-align:center;font-size:44px">' + h + '</div>'; };
  /* k parts of d as words for the screen: 7/4 (frac) or 1 3/4 (mixed, in html) */
  RO.mixOf = function (k, d) { var w = Math.floor(k / d), a = k % d; return a ? RO.mn(w || '', a, d) : String(w); };
  /* the same inside the rope's picture (svg text): the whole number big, the fraction smaller beside it */
  RO.smix = function (k, d) { var w = Math.floor(k / d), a = k % d; return a ? (w ? w + '<tspan dx="5" font-size="70%">' + a + '/' + d + '</tspan>' : a + '/' + d) : String(w); };
  RO.mixSay = function (k, d) { var w = Math.floor(k / d), a = k % d; return a ? (w ? w + ' and ' : '') + a + '/' + d : String(w); };

  /* THE ROPE, in a box over the water. viewBox 1000 x 180 (the box keeps that shape on the 16:9 picture).
     o = { W: wholes (1-3), d: parts in a whole, old: a coarser cut drawn as gold marks above (efr5), labels: k/d under each float,
           tap: floats can be tapped, boat: where his boat is (in d parts), start: where the boat set out (afr5: hops drawn),
           flag: { k, text } a yellow flag at k (in d parts), boatText: words under his boat, ghost: index of a faded mark (watch me) } */
  var X = function (o, k) { return 50 + 900 * k / (o.W * o.d); };
  var css = function () { if ($('#rocss')) return; var s = document.createElement('style'); s.id = 'rocss'; s.textContent =
    '.ro-box{position:absolute;left:3%;width:94%;top:27%;height:40%}.ro-box svg{width:100%;height:100%;display:block;overflow:visible}' +
    '.ro-hit{cursor:pointer;outline:none}.ro-hit:hover circle,.ro-hit:focus circle{fill:rgba(255,216,74,.38)}' +
    '.ro-t{font:900 30px system-ui,sans-serif;fill:#fff;stroke:#1d2b3a;stroke-width:6px;paint-order:stroke}' +
    '.ro-s{font:800 19px system-ui,sans-serif;fill:#fff;stroke:#1d2b3a;stroke-width:5px;paint-order:stroke}' +
    '.ro-g{font:900 20px system-ui,sans-serif;fill:#ffe38a;stroke:#5a3c00;stroke-width:5px;paint-order:stroke}' +
    '.ro-a{font:900 26px system-ui,sans-serif;fill:#fff2b0;stroke:#5a1e00;stroke-width:6px;paint-order:stroke}' +
    '@media (min-width:1000px){#rop .padbox{height:58px;font-size:40px}#rop .keys button{height:44px;font-size:26px}#rop .keys{gap:6px}#rop .chartwrap{gap:6px}}' +
    '@media (max-width:700px){.ro-s{font-size:34px;stroke-width:7px}.ro-t{font-size:52px;stroke-width:9px}.ro-a{font-size:44px;stroke-width:9px}.ro-g{font-size:34px;stroke-width:7px}}';
    document.head.appendChild(s); };
  RO.svg = function (o) {
    var n = o.W * o.d, y = 116, h = '<filter id="robl"><feGaussianBlur stdDeviation="5"/></filter><rect x="8" y="14" width="984" height="206" rx="22" fill="rgba(12,42,72,.3)"/>' +
      '<rect x="118" y="88" width="830" height="56" rx="26" fill="rgb(118,156,180)" filter="url(#robl)"/>';   /* water over the painted rope, so only his floats show */
    h += '<line x1="40" y1="' + y + '" x2="960" y2="' + y + '" stroke="#5a3c1c" stroke-width="13" stroke-linecap="round"/><line x1="40" y1="' + y + '" x2="960" y2="' + y + '" stroke="#e2cd9a" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 5"/>';
    if (o.start != null && o.boat != null && o.boat !== o.start) {   /* the hops, one arc per part */
      var dir = o.boat > o.start ? 1 : -1;
      for (var j = o.start; j !== o.boat; j += dir) { var a = X(o, j), b = X(o, j + dir); h += '<path d="M' + a + ' ' + (y - 8) + ' Q' + (a + b) / 2 + ' ' + (y - 58) + ' ' + b + ' ' + (y - 8) + '" fill="none" stroke="#ffd84a" stroke-width="4" stroke-dasharray="7 5"/>'; }
    }
    if (o.old) for (var q = 1; q < o.W * o.old; q++) { if (q % o.old === 0) continue; var xq = 50 + 900 * q / (o.W * o.old);
      h += '<path d="M' + xq + ' ' + (y - 20) + ' l-12 -15 l12 -15 l12 15 z" fill="#ffd84a" stroke="#6a4a00" stroke-width="2"/>' + (o.oldLabels ? '<text class="ro-g" x="' + xq + '" y="' + (y - 38) + '" text-anchor="middle">' + q + '/' + o.old + '</text>' : ''); }
    for (var k = 0; k <= n; k++) { var x = X(o, k);
      if (k % o.d === 0) { h += '<rect x="' + (x - 8) + '" y="' + (y - 34) + '" width="16" height="66" rx="4" fill="#7a4f26" stroke="#3a220e" stroke-width="3"/><text class="ro-t" x="' + x + '" y="' + (y + 92) + '" text-anchor="middle">' + k / o.d + '</text>'; continue; }
      h += '<circle class="f" cx="' + x + '" cy="' + y + '" r="14" fill="' + (k === o.ghost ? '#ffd84a' : '#d93a2b') + '" stroke="#fff3d8" stroke-width="3"/>';
      if (o.labels && !(o.oldLabels && n > 8 && k % 2)) h += '<text class="ro-s" x="' + x + '" y="' + (y + (n > 8 && k % 2 ? 68 : 40)) + '" text-anchor="middle">' + (o.lab ? o.lab(k) : k + '/' + o.d) + '</text>';
    }
    if (o.tap) for (k = 1; k <= n; k++) h += '<g class="ro-hit" data-rf="' + k + '" tabindex="0" role="button" aria-label="float ' + k + '"><circle cx="' + X(o, k) + '" cy="' + y + '" r="' + Math.min(44, 450 / n) + '" fill="transparent"/></g>';
    if (o.flag) { var fx = X(o, o.flag.k); h += '<line x1="' + fx + '" y1="' + (y - 6) + '" x2="' + fx + '" y2="' + (y - 62) + '" stroke="#3a220e" stroke-width="4"/><path d="M' + fx + ' ' + (y - 62) + ' l34 10 l-34 10 z" fill="#ffd84a" stroke="#6a4a00" stroke-width="2"/>' +
      (o.flag.text ? '<text class="ro-g" x="' + (fx + 6) + '" y="' + (y - 70) + '" text-anchor="middle">' + o.flag.text + '</text>' : ''); }
    var boat = function (k, ghost) { var bx = X(o, k); return '<g transform="translate(' + bx + ' ' + y + ') scale(1.3) translate(' + (-bx) + ' ' + (-y) + ')"' + (ghost ? ' opacity=".45"' : '') + '><path d="M' + (bx - 26) + ' ' + (y - 30) + ' h52 l-9 16 h-34 z" fill="#2f7a46" stroke="#123a20" stroke-width="3"/><rect x="' + (bx - 12) + '" y="' + (y - 50) + '" width="24" height="20" rx="3" fill="#f6e3b0" stroke="#6b4a22" stroke-width="3"/><line x1="' + bx + '" y1="' + (y - 14) + '" x2="' + bx + '" y2="' + (y - 4) + '" stroke="#123a20" stroke-width="3"/></g>'; };
    if (o.start != null && o.boat !== o.start) h += boat(o.start, o.boat != null);   /* where the boat is now; faded once he has moved it */
    if (o.boat != null) h += boat(o.boat) + (o.boatText ? '<text class="ro-a" x="' + Math.max(70, Math.min(930, X(o, o.boat))) + '" y="' + (y - 78) + '" text-anchor="middle">' + o.boatText + '</text>' : '');
    return '<div class="ro-box"><svg viewBox="0 0 1000 226" preserveAspectRatio="xMidYMid meet" role="img" aria-label="a rope across the river, ' + o.W + (o.W > 1 ? ' wholes' : ' whole') + ', each cut in ' + o.d + '">' + h + '</svg></div>';
  };
  RO.put = function (o) { css(); var host = $('#pvspots'); if (!host) return; host.innerHTML = RO.svg(o); if ($('#pvsc')) $('#pvsc').classList.add('asking'); };

  /* THE ACT: he taps the float where the answer is. o = { W, d, ans (index), start, flag, old, help (float labels and the gold marks),
     say, show, short, why, pay, text(k): words for the float he tapped (under his boat),
     then: { kind: 'pad', q, n } (a number to write after the right float: the top, or the wholes) or { kind: 'sign', left, right, want } }.
     In the check (quiet) the labels and gold marks are hidden: the rope, its posts and the floats only. */
  RO.act = function (o) {
    var it = { kind: 'scene', act: true, drawn: 1, say: o.say, short: o.short, why: o.why, pay: o.pay, n: o.then && o.then.kind === 'pad' ? o.then.n : o.ans };
    var txt = o.text || function (k) { return k + '/' + o.d; };
    var base = function (quiet) { return { W: o.W, d: o.d, old: quiet ? 0 : o.old, oldLabels: !!o.old && o.help && !quiet, labels: o.help && !quiet, lab: o.lab, start: o.start, flag: o.flag }; };
    it.draw = function (sc, head, finish, quiet) {
      PV.show(sc, head + STAGE.say(o.say) + '<div id="rosh">' + (o.show || '') + '</div><div class="runline" id="rl">' + (quiet ? (o.qline || 'Tap the float.') : (o.line || 'Tap the float.')) + '</div><p class="hline" id="roq" style="font-size:24px;font-weight:800;margin:6px 0" hidden></p><div id="rop" hidden></div>');
      var b = base(quiet); b.tap = true; RO.put(b);
      $$('[data-rf]').forEach(function (g) { var go = function () {
        var k = +g.getAttribute('data-rf'), s = base(quiet); s.boat = k; s.boatText = txt(k); RO.put(s); STAGE.tone([[420 + k * 18, .05, .09, 'triangle']]);
        if (k !== o.ans) { finish(false, txt(k).replace(/<[^>]+>/g, ''), $('#rl'), o.why); return; }
        if (!o.then) { finish(true, txt(k), $('#rl'), o.why); return; }
        var t = o.then; $('#roq').hidden = false; $('#roq').innerHTML = t.q || 'Now tap the sign.'; if (t.kind === 'pad') { if ($('#rosh')) $('#rosh').hidden = true; $$('.pv-task .hintwrap, .pv-task p.hintline').forEach(function (e) { e.hidden = true; }); }   /* the tap's help goes; the keypad and Next stay inside 768 (re-review) */ $('#rop').hidden = false; $('#rl').innerHTML = '';
        if (t.kind === 'pad') PV.pad($('#rop'), function (val, el) { finish(val === t.n, val, el, o.why); }, 2);
        else { $('#rop').innerHTML = '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px"><b class="num" style="font-size:36px">' + t.left + '</b><div class="signs" style="display:flex;flex-direction:row;gap:8px;flex-wrap:nowrap">' + ['<', '=', '>'].map(function (g2) { return '<button class="sg" data-g="' + g2 + '">' + g2 + '</button>'; }).join('') + '</div><b class="num" style="font-size:36px">' + t.right + '</b></div>';
          $$('#rop [data-g]').forEach(function (bt) { bt.onclick = function () { var ok = bt.dataset.g === t.want; bt.classList.add(ok ? 'pick' : 'nope'); $$('#rop [data-g]').forEach(function (z) { z.disabled = true; }); finish(ok, bt.dataset.g, bt, o.why); }; }); }
      }; g.onclick = go; g.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
    };
    it.auto = function (wrong) {
      var t = o.then, tapW = wrong && !t, k = tapW ? (o.ans === 1 ? 2 : o.ans - 1) : o.ans;
      var el = $('[data-rf="' + k + '"]'); if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (!t || tapW) return;
      if (t.kind === 'pad') { String(wrong ? t.n + 1 : t.n).split('').forEach(function (c) { $('#rop [data-k="' + c + '"]').click(); }); $('#rop [data-k="ck"]').click(); }
      else { var g = wrong ? ['<', '=', '>'].filter(function (s) { return s !== t.want; })[0] : t.want; $('#rop [data-g="' + g + '"]').click(); }
    };
    return it;
  };

  /* "Watch me" on the rope: "My turn. Just watch." then one short line at a time, the rope changing with each (PV.sceneDemo's shape).
     steps: [{ line, rope: {...RO.svg options} }]; end: the button after it. */
  RO.watch = function (sc, title, steps, end, done, tap) {   /* tap: a Next button between the steps (the reteach, which runs on the check screen) */
    PV.show(sc, (tap ? '' : '<p class="demo-mine">My turn. Just watch.</p>') + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    $('#nav').innerHTML = ''; RO.put(steps[0].rope);
    var k = 0, step = function () {
      if (k >= steps.length) { PV.next(end || 'Your turn! I will help', done || function () { PV.go(); }); return; }
      var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line.replace(/<[^>]+>/g, ''));
      RO.put(s.rope); if (s.rope.boat != null) STAGE.tone([[520, .05, .08, 'triangle']]);
      if (tap && k < steps.length) PV.next('Next', step); else setTimeout(step, tap ? 0 : 1700); };
    setTimeout(step, tap ? 0 : 500);
  };
})();
