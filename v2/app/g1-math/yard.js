/* v2/app/g1-math/yard.js: the Grade 1 facts unit world (seat L-K1, 2026-12-20): the sukkah yard. One world for the unit
   (MATH-FINISH-PROMPT section 4.1); each lesson does its own act in it.
   - YARD.stones: stepping stones 1 to 20 on the grass (two rows of ten) are the number line. YARD.hop(a, by): he taps each stone
     Eli lands on (by < 0 hops back, by > 0 hops on). YARD.slip(a, by): Eli counted the stone he stood on; he taps where Eli should land.
     YARD.watch(sc, title, a, steps): "My turn. Just watch." on the stones, one line at a time ({ to: stone, line }).
   - YARD.fruit(o): the scene kind with pieces (put or take): o.slots, o.pieces, o.size; YARD.tray(n, x0, y0) gives a tray of n places
     in rows of 5 (two rows make a ten frame), YARD.row(n, x0, y, dx) a single row.
   Stand-in art until the yard kit (order G1-YARD) comes: the rock picture for the stones, Eli's cast picture for Eli, the K picture
   cut-outs for the fruit. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var STONE = '/pics/g1y-stone.webp', ELI = '/pics/g1y-eli-hop.webp';
  var Y = window.YARD = {
    SCENE: { pic: '/pics/g1-sukkah-yard-bg.webp', alt: 'A sunny autumn backyard with a wooden sukkah frame on the right and green grass in front', work: true },
    APPLE: '/pics/kabc-pic-apple.webp', PEAR: '/pics/kabc-pic-pear.webp', PUMPKIN: '/pics/kabc-pic-pumpkin.webp', GRAPES: '/pics/kabc-pic-grapes.webp',
    TRAY: '/pics/g1y-tray.webp', CRATE: '/pics/g1y-crate.webp', APPLEBOX: '/pics/g1y-apple-box.webp', PUMPKINS: '/pics/g1y-pumpkin-pile.webp', PEARBASKET: '/pics/g1y-pear-basket.webp', GRAPEBASKET: '/pics/g1y-grape-basket.webp'
  };
  var css = Y.css = function () { if ($('#yardcss')) return; var s = document.createElement('style'); s.id = 'yardcss'; s.textContent =
    '.cb-stone{position:absolute;width:8.4%;transform:translate(-50%,-50%);background:none;border:0;padding:0;cursor:pointer}' +
    '.cb-stone img{width:88%;margin:0 auto;display:block;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))}' +
    '.cb-stone b{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font:900 clamp(12px,2.1vw,24px)/1 system-ui,sans-serif;color:#fff;text-shadow:0 0 3px #222,0 0 2px #222}' +
    '.cb-stone i{position:absolute;right:-8%;top:-18%;font:900 clamp(9px,1.3vw,14px)/1.5 system-ui,sans-serif;font-style:normal;background:#2d6cdf;color:#fff;border-radius:50%;width:1.5em;text-align:center}' +
    '.cb-stone.st img{filter:drop-shadow(0 0 6px #ffd23f) drop-shadow(0 0 3px #ffd23f)}.cb-stone.hit img{filter:drop-shadow(0 0 6px #4fc3ff) drop-shadow(0 0 3px #4fc3ff)}' +
    '.cb-stone.bad img{filter:drop-shadow(0 0 6px #e5484d) drop-shadow(0 0 3px #e5484d)}' +
    '.cb-eli{position:absolute;width:5%;z-index:2;aspect-ratio:1;object-fit:cover;object-position:top;border-radius:50%;border:3px solid #ffd23f;transform:translate(-50%,-50%);transition:left .3s,top .3s;pointer-events:none;box-shadow:0 2px 4px rgba(0,0,0,.4)}' +
    '.yd-tag{position:absolute;transform:translate(-50%,-50%);font:900 clamp(11px,1.6vw,18px)/1.2 system-ui,sans-serif;color:#fff;background:rgba(60,40,20,.78);border-radius:8px;padding:1px 7px;pointer-events:none;white-space:nowrap}';
    document.head.appendChild(s); };
  /* ---- the stones on the grass: 1 to 10 in the back row, 11 to 20 in the front row ---- */
  var at = Y.at = function (v) { var r = v <= 10 ? 0 : 1, c = (v - 1) % 10; return [9 + c * 8.6, r ? 88 : 63]; };
  var seq = Y.seq = function (a, by) { var s = [], d = by < 0 ? -1 : 1; for (var i = 1; i <= Math.abs(by); i++) s.push(a + d * i); return s; };
  /* o = { from (gold), eli (where Eli stands), hits [in order], wrong {v: 1} (red), tap } */
  var stones = Y.stones = function (o) { css();
    var h = '';
    for (var v = 1; v <= 20; v++) { var p = at(v), hi = (o.hits || []).indexOf(v), cls = v === o.from ? ' st' : hi >= 0 ? ' hit' : (o.wrong || {})[v] ? ' bad' : '';
      h += '<button class="cb-stone' + cls + '" data-stn="' + v + '"' + (o.tap ? '' : ' tabindex="-1"') + ' style="' + (o.tap ? '' : 'pointer-events:none;') + 'left:' + p[0] + '%;top:' + p[1] + '%" aria-label="stone ' + v + '">' +
        '<img src="' + STONE + '" alt=""><b>' + v + '</b>' + (hi >= 0 ? '<i>' + (hi + 1) + '</i>' : '') + '</button>'; }
    if (o.eli) { var q = at(o.eli); h += '<img class="cb-eli" src="' + ELI + '" alt="Eli" style="left:' + q[0] + '%;top:' + (q[1] - 9) + '%">'; }
    var host = $('#pvspots'); if (host) host.innerHTML = h;
  };
  Y.why = function (a, by) { var b = Math.abs(by); return 'Eli is on ' + a + '. Do not count it. Hop ' + (by < 0 ? 'back ' : '') + seq(a, by).join(', ') + '. He lands on <b>' + (a + by) + '</b>.'; };
  /* HOP on the stones: Eli is on a; he taps the stone of each hop. Tapping the stone Eli is on, or skipping one, is a miss. */
  Y.hop = function (a, by, say, qsay, why) {
    var k = Math.abs(by), d = by < 0 ? -1 : 1, s = by < 0 ? ' − ' : ' + ';
    var it = { kind: 'stones', act: true, drawn: 1, from: a, by: by, n: a + by, say: say || (a + s + k + '. Eli is on ' + a + '. Hop ' + (by < 0 ? 'back ' : '') + k + '.'), qsay: qsay, short: a + s + k, why: why || Y.why(a, by) };
    it.draw = function (sc, head, finish, quiet) { var hits = [];
      PV.show(sc, head + STAGE.say((quiet && it.qsay) || it.say) + '<div class="runline" id="rl">Tap each stone he lands on.</div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { stones({ from: a, eli: hits.length ? hits[hits.length - 1] : a, hits: hits, tap: true });
        $$('.cb-stone').forEach(function (b) { b.onclick = function () { var v = +b.dataset.stn, want = a + d * (hits.length + 1);
          if (v !== want) { finish(false, v, b, (v === a ? 'Eli is on ' + a + ' already. Do not count it. ' : '') + it.why); return; }
          hits.push(v); STAGE.tone([[600 + hits.length * 80, .04, .06, 'triangle']]); draw();
          if (!quiet) $('#rl').textContent = hits.join(', ') + (hits.length < k ? '…' : '');
          if (hits.length === k) finish(true, v, $('[data-stn="' + v + '"]'), it.why); }; }); };
      draw(); };
    it.auto = function (wrong) { if (wrong) { $('[data-stn="' + a + '"]').click(); return; } for (var h = 1; h <= k; h++) $('[data-stn="' + (a + d * h) + '"]').click(); };
    return it;
  };
  /* ELI'S SLIP: he counted the stone he stood on. His hops show in red; he taps where Eli should have landed. */
  Y.slip = function (a, by) { var k = Math.abs(by), s = by < 0 ? ' − ' : ' + ', wrongHits = [a].concat(seq(a, by).slice(0, k - 1)), land = a + by;
    var it = { kind: 'stones', act: true, drawn: 1, n: land, say: a + s + k + '. Eli said ' + wrongHits.join(', ') + '. Oops!', short: 'Eli ' + a + s + k, why: 'Eli counted ' + a + ', the stone he was on. Hop ' + seq(a, by).join(', ') + '. Land on <b>' + land + '</b>.' };
    it.draw = function (sc, head, finish) { var w = {}; wrongHits.forEach(function (v) { w[v] = 1; });
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">Tap where Eli should land.</div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      stones({ from: a, eli: wrongHits[k - 1], wrong: w, tap: true });
      $$('.cb-stone').forEach(function (b) { b.onclick = function () { var v = +b.dataset.stn; finish(v === land, v, b, it.why); }; }); };
    it.auto = function (wrong) { $('[data-stn="' + (wrong ? (land === 20 ? 19 : land + 1) : land) + '"]').click(); };
    return it;
  };
  /* "Watch me" on the stones: plays by itself, one line at a time; then the button `end` (default "Your turn! I will help") */
  Y.watch = function (sc, title, a, steps, done, end) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var hits = [], k = 0; stones({ from: a, eli: a, hits: hits }); $('#nav').innerHTML = '';
    var step = function () { if (k >= steps.length) { PV.next(end || 'Your turn! I will help', done || function () { PV.go(); }); return; }
      var s = steps[k++]; if (s.to) { hits.push(s.to); STAGE.tone([[600 + hits.length * 80, .04, .06, 'triangle']]); }
      stones({ from: a, eli: hits.length ? hits[hits.length - 1] : a, hits: hits });
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line); setTimeout(step, 1500); };
    setTimeout(step, 600); };
  /* ---- pieces he puts or takes in the yard (the scene kind with op) ---- */
  Y.tray = function (n, x0, y0, dx, dy) { var s = []; dx = dx || 7.4; dy = dy || 12; for (var i = 0; i < n; i++) { var r = Math.floor(i / 5), c = i % 5; s.push([x0 + c * dx + (r >= 2 ? 5 * dx + 4 : 0), y0 + (r % 2) * dy]); } return s; };
  Y.row = function (n, x0, y, dx) { var s = []; for (var i = 0; i < n; i++) s.push([x0 + i * (dx || 7.6), y]); return s; };
  /* a wooden tray drawn under 10 places made by Y.tray(10, x0, y0, dx, dy), with a name tag above it (it.underHtml) */
  Y.trayBox = function (x0, y0, dx, dy, label, size, pic) { var sz = (size || 6.4) * 2, top = y0 - sz / 2 - 3, h = dy + sz + 6;
    return '<div style="position:absolute;left:' + (x0 - dx / 2 - 1.6) + '%;top:' + (top - 1) + '%;width:' + (5 * dx + 3.2) + '%;height:' + (h + 2) + '%;background:url(' + (pic || Y.TRAY) + ') center/100% 100% no-repeat;pointer-events:none"></div>' +
      (label ? '<span class="yd-tag" style="left:' + (x0 + 2 * dx) + '%;top:' + (top - 4) + '%">' + label + '</span>' : ''); };
  Y.fruit = function (o) { css(); o.kind = 'scene'; if (o.frame == null) o.frame = true; o.size = o.size || 6.4; return o; };
  /* a "teach it again" helper: names the screens as PV.reteach does (the test robot reads them), then hands back */
  Y.again = function (back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    return { we: function () { window.__pv = { idx: -1, id: 'we9' }; }, back: function () { window.__pv = keep; back(); } }; };
})();
