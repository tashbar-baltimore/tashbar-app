/* v2/app/g1-math/bworld.js: the Builders' Yard world for lessons (seat L-K1, 2026-12-21): the sunny building yard, the same place as the
   Builders' Yard game (games/yard). One world for the Grade 1 lessons that open the yard's tens and ones (count20, tens1-4, pv1, addt, cmp,
   tenml, takt, add3n, story); each lesson does its own act in it. A beam is 10 blocks stuck together; a block is 1 (the game's words).
   - BW.build(n, o): he taps the beam pile and the block pile to build n (tap a piece to take it back), then Done.
   - BW.read(t, k, o): a load of t beams and k blocks; he taps the beams (10, 20, ...) and the blocks (count on), then types how many.
   - BW.fill(parts, o): a number sentence with empty boxes he types into (o.load shows a load); 47 = [4] tens [7] ones, 40 + 7, ...
   - BW.more(a, b, o): two loads; he taps the one that is more (o.fewer: fewer).
   - BW.change(t, k, dt, o): 10 more / 10 less: he puts on or takes off beams, then types the new number.
   - BW.join(a, b, o): he moves the second load's beams and blocks onto the first, then types the total.
   - BW.three(a, b, c, o): three piles of blocks; he taps the two that make 10 (they become a beam), then types the total.
   - BW.story(say, start, ch, o): a story; he puts on (ch > 0) or takes off (ch < 0) blocks, then types how many now.
   - BW.watch(sc, title, steps) "My turn. Just watch." (each step: o for BW.draw, or f, and line); BW.again(back) for the reteach screens.
   Pictures: g1-building-yard-bg, mkt-cube (a block; a beam is 10 of them). The number is written on the yard's chalkboard. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var Q = 0;
  var B = window.BW = {
    SCENE: { pic: '/pics/g1-building-yard-bg.webp', alt: 'A sunny building yard with a chalkboard, stacks of bricks and boards, a sand pile and a yellow digger', work: true },
    CUBE: '/pics/mkt-cube.webp', W: 2.4, GAP: 3.9, BASE: 93
  };
  var css = function () { if ($('#bwcss')) return; var s = document.createElement('style'); s.id = 'bwcss'; s.textContent =
    '.bw-beam,.bw-blk{position:absolute;width:' + B.W + '%;border:0;padding:0;transform:translate(-50%,-100%);pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.4))}' +
    '.bw-beam{aspect-ratio:1/10;background:url(' + B.CUBE + ') 0 0/100% 10% repeat-y;outline:2px solid rgba(90,40,10,.55);border-radius:3px}' +
    '.bw-blk{aspect-ratio:1;background:url(' + B.CUBE + ') center/100% no-repeat}' +
    '.bw-beam.tap,.bw-blk.tap{pointer-events:auto;cursor:pointer}.bw-beam.gone,.bw-blk.gone{opacity:.22}.bw-beam.new,.bw-blk.new{outline:3px solid #ffd23f}' +
    '.bw-beam i,.bw-blk i{position:absolute;left:50%;top:-4px;transform:translate(-50%,-100%);font:900 clamp(12px,1.25vw,15px)/1 system-ui,sans-serif;font-style:normal;color:#fff;background:#2d6cdf;border-radius:7px;padding:2px 4px;white-space:nowrap}' +
    '.bw-beam i.hi{top:-22px}.bw-blk i{top:50%;transform:translate(-50%,-50%);background:none;text-shadow:0 0 3px #000,0 0 2px #000}' +
    '.bw-pile{position:absolute;transform:translate(-50%,-100%);border:0;padding:0;background:none;cursor:pointer;filter:drop-shadow(0 0 8px #ffd23f)}' +
    '.bw-pile span{position:absolute;left:50%;bottom:-2px;transform:translate(-50%,100%);font:900 clamp(13px,1.3vw,16px)/1.2 system-ui,sans-serif;color:#fff;background:rgba(60,40,20,.85);border-radius:8px;padding:1px 7px;white-space:nowrap}' +
    '.bw-chalk{position:absolute;left:5.2%;top:27%;width:15.3%;height:21%;display:flex;align-items:center;justify-content:center;font:700 clamp(14px,3vw,38px)/1 "Comic Sans MS","Chalkboard SE",system-ui,sans-serif;color:#fff;text-shadow:0 0 2px rgba(255,255,255,.6);pointer-events:none;white-space:nowrap}' +
    '.bw-chalk.sm{font-size:clamp(12px,1.7vw,21px);white-space:normal;text-align:center;line-height:1.2}' +
    '.bw-plank{position:absolute;top:93.5%;height:3.6%;border-radius:4px;background:#8a5a2b url(/pics/game-tex-planks.webp) center/cover;z-index:0;box-shadow:0 3px 6px rgba(0,0,0,.4);pointer-events:none}' +
    '.bw-eqs{position:absolute;top:72%;transform:translate(-50%,-50%);font:900 clamp(26px,5vw,60px)/1 system-ui,sans-serif;color:#fff;text-shadow:0 0 6px #000,0 0 3px #000;pointer-events:none}' +
    '.bw-load{position:absolute;border:0;padding:0;background:transparent;border-radius:12px;transform:translateY(-100%)}.bw-load.tap{cursor:pointer}.bw-load.on{outline:4px solid #ffd23f}' +
    '.bw-lab{position:absolute;transform:translate(-50%,0);font:900 clamp(14px,1.8vw,22px)/1.2 system-ui,sans-serif;color:#fff;background:rgba(45,108,223,.9);border-radius:9px;padding:1px 9px;pointer-events:none}' +
    '.bw-eq{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;font:900 clamp(22px,3vw,34px)/1.2 system-ui,sans-serif;margin:8px 0}' +
    '.bw-box{min-width:56px;min-height:50px;border:3px dashed #2d6cdf;border-radius:10px;background:#fff;font:inherit;color:#1d3f8a;cursor:pointer}.bw-box.on{border-style:solid;box-shadow:0 0 0 4px #ffd23f}' +
    '.bw-keys{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:420px;margin:0 auto}.bw-keys .key{min-width:54px;min-height:54px;font-size:26px}';
    document.head.appendChild(s); };
  var host = function (h) { css(); var el = $('#pvspots'); if (el) el.innerHTML = h; if ($('#pvsc')) $('#pvsc').classList.add('asking'); };
  var click = function (el) { if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  /* one load: t beams then k blocks (blocks in columns of 5, bottom up); x = left edge; o.tap, o.gone {b:[], k:[]}, o.tags {b: n, k: n}, o.newb, o.newk, o.id */
  B.width = function (t, k) { return t * B.GAP + Math.ceil(k / 5) * (B.W + .5) + 1; };
  B.load = function (t, k, x, o) { o = o || {}; var h = '', i, gb = (o.gone || {}).b || [], gk = (o.gone || {}).k || [], tb = (o.tags || {}).b || 0, tk = (o.tags || {}).k || 0, id = o.id || 0;
    for (i = 0; i < t; i++) h += '<button class="bw-beam' + (o.tap ? ' tap' : '') + (gb.indexOf(i) >= 0 ? ' gone' : '') + (i >= t - (o.newb || 0) ? ' new' : '') + '" data-bb="' + id + ',' + i + '" aria-label="a beam" style="left:' + (x + i * B.GAP + B.W / 2) + '%;top:' + B.BASE + '%">' + (i < tb ? '<i' + (i % 2 ? ' class="hi"' : '') + '>' + (i + 1) * 10 + '</i>' : '') + '</button>';
    var x0 = x + t * B.GAP + .6, w = o.big || B.W;
    for (i = 0; i < k; i++) { var c = Math.floor(i / 5), r = i % 5;
      h += '<button class="bw-blk' + (o.tap ? ' tap' : '') + (gk.indexOf(i) >= 0 ? ' gone' : '') + (i >= k - (o.newk || 0) ? ' new' : '') + '" data-bk="' + id + ',' + i + '" aria-label="a block" style="width:' + w + '%;left:' + (x0 + c * (w + .5) + w / 2) + '%;top:' + (B.BASE - r * w * 2) + '%">' + (i < tk ? '<i>' + ((o.from != null ? o.from : t * 10) + i + 1) + '</i>' : '') + '</button>'; }
    return h; };
  B.piles = function () { return '<button class="bw-pile" id="bwbeam" aria-label="put a beam" style="left:85%;top:86%;width:' + B.W + '%"><div class="bw-beam" style="position:static;transform:none;width:100%"></div><span>10</span></button>' +
    '<button class="bw-pile" id="bwblk" aria-label="put a block" style="left:93%;top:86%;width:' + (B.W * 1.4) + '%"><div class="bw-blk" style="position:static;transform:none;width:100%"></div><span>1</span></button>'; };
  B.chalk = function (t) { return t == null ? '' : '<div class="bw-chalk' + (String(t).length > 4 ? ' sm' : '') + '">' + t + '</div>'; };
  /* B.draw({ board, loads: [{ t, k, x, ...load options }], piles, labs: [[text, x]] }) */
  B.draw = function (o) { o = o || {}; var h = B.chalk(o.board);
    (o.loads || []).forEach(function (l, i) { var x = l.x != null ? l.x : (o.loads.length === 1 ? 50 - B.width(l.t, l.k) / 2 : i ? 58 : 27);
      if (l.btn != null) h += '<button class="bw-load tap' + (l.on ? ' on' : '') + '" data-bl="' + l.btn + '" aria-label="this load" style="left:' + (x - 1) + '%;top:' + (B.BASE + 1) + '%;width:' + (B.width(l.t, l.k) + 1.5) + '%;height:52%"></button>';
      h += B.load(l.t, l.k, x, { tap: l.tap, gone: l.gone, tags: l.tags, newb: l.newb, newk: l.newk, id: i, from: l.from });
      if (l.lab != null) h += '<span class="bw-lab" style="left:' + (x + B.width(l.t, l.k) / 2) + '%;top:' + (B.BASE - 56) + '%">' + l.lab + '</span>'; });
    if (o.piles) h += B.piles();
    host(h); };
  /* the number keys, for the acts that type a number (or fill boxes) */
  var keys = function () { var h = '<div class="bw-keys keys">'; [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach(function (k) { h += '<button class="key" data-bn="' + k + '">' + k + '</button>'; });
    return h + '<button class="key" data-bn="del" aria-label="erase">⌫</button><button class="ck key" data-bn="ck">Check</button></div>'; };
  /* boxes: parts like ['47 = ', 4, ' tens ', 7, ' ones'] (numbers are the boxes); returns a controller */
  var boxes = function (parts, wrap, onDone) { var ans = parts.filter(function (p) { return typeof p === 'number'; }), got = ans.map(function () { return ''; }), cur = 0;
    var draw = function () { var bi = 0; wrap.innerHTML = '<div class="bw-eq">' + parts.map(function (p) { if (typeof p !== 'number') return '<span>' + p + '</span>'; var i = bi++;
        return '<button class="bw-box' + (i === cur ? ' on' : '') + '" data-bf="' + i + '" aria-label="box ' + (i + 1) + '">' + (got[i] || '&nbsp;') + '</button>'; }).join('') + '</div>' + keys();
      $$('[data-bf]').forEach(function (b) { b.onclick = function () { cur = +b.dataset.bf; draw(); }; });
      $$('[data-bn]').forEach(function (b) { b.onclick = function () { var k = b.dataset.bn;
        if (k === 'del') { got[cur] = got[cur].slice(0, -1); draw(); return; }
        if (k === 'ck') { if (got.some(function (g) { return g === ''; })) { PV.info('Fill every box first.'); return; } onDone(got.map(Number), ans, b); return; }
        if (got[cur].length < 3) { got[cur] = (got[cur] === '0' ? '' : got[cur]) + k; if (ans.length > 1 && got[cur].length >= String(ans[cur]).length && cur < ans.length - 1 && got[cur + 1] === '') cur++; draw(); } }; }); };
    draw(); return ans; };
  var typeIn = function (vals) { vals.forEach(function (v, i) { click($('[data-bf="' + i + '"]')); String(v).split('').forEach(function (c) { click($('[data-bn="' + c + '"]')); }); }); click($('[data-bn="ck"]')); };
  var same = function (a, b) { return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); };
  var num = function (n) { return n; };
  /* BUILD n from the piles */
  B.build = function (n, o) { o = o || {}; var T = Math.floor(n / 10), K = n % 10;
    var it = { kind: 'bwbuild', q: ++Q, act: true, drawn: 1, n: n, say: o.say || ('Build ' + n + '. Tap the beams and blocks.'), short: o.short || 'build ' + n,
      why: o.why || (n + ' is ' + T + ' ten' + (T === 1 ? '' : 's') + ' and ' + K + ' one' + (K === 1 ? '' : 's') + ': <b>' + T + ' beam' + (T === 1 ? '' : 's') + ' and ' + K + ' block' + (K === 1 ? '' : 's') + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var t = 0, k = 0;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="bwok">Done</button></div>');
      var draw = function () { B.draw({ board: o.board === false ? null : n, loads: [{ t: t, k: k, x: 30, tap: true }], piles: true });
        $('#rl').textContent = quiet ? '' : (t || k ? t + ' beam' + (t === 1 ? '' : 's') + ', ' + k + ' block' + (k === 1 ? '' : 's') : 'Tap a pile to put one.');
        $('#bwbeam').onclick = function () { if (t >= 9) { PV.info('That is too many beams.'); return; } t++; STAGE.tone([[420, .06, .1, 'triangle']]); draw(); };
        $('#bwblk').onclick = function () { if (k >= 9) { PV.info('10 blocks make a beam. Put a beam.'); return; } k++; STAGE.tone([[640, .05, .08, 'triangle']]); draw(); };
        $$('[data-bb]').forEach(function (b) { b.onclick = function () { t--; draw(); }; }); $$('[data-bk]').forEach(function (b) { b.onclick = function () { k--; draw(); }; }); };
      $('#bwok').onclick = function () { if (!t && !k) { PV.info('Put some beams and blocks first.'); return; } finish(t === T && k === K, t * 10 + k, $('#bwok'), it.why); };
      draw(); };
    it.auto = function (wrong) { var i; for (i = 0; i < T; i++) click($('#bwbeam')); for (i = 0; i < (wrong ? (K + 1) % 10 : K); i++) click($('#bwblk')); if (wrong && K === 9) click($('#bwbeam')); click($('#bwok')); };
    return it; };
  /* READ a load: tap each beam (10, 20, ...) and each block (count on), then type how many */
  B.read = function (t, k, o) { o = o || {}; var n = t * 10 + k;
    var it = { kind: 'bwread', q: ++Q, act: true, drawn: 1, n: n, say: o.say || 'How many blocks in all? Tap to count.', short: o.short || 'read ' + t + ',' + k,
      why: o.why || ('Count the beams by tens' + (t ? ': ' + Array.apply(null, Array(t)).map(function (x, i) { return (i + 1) * 10; }).join(', ') : '') + '. Then count on the blocks. <b>' + n + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var tb = 0, tk = 0, wrap;
      PV.show(sc, head + STAGE.say(it.say) + '<div id="bwpad"></div>'); wrap = $('#bwpad');
      var draw = function () { B.draw({ board: o.board, loads: [{ t: t, k: k, tap: true, tags: { b: tb, k: tk } }] });
        $$('[data-bb]').forEach(function (b) { b.onclick = function () { if (tb < t) { tb++; if (!quiet) STAGE.speak(String(tb * 10)); } draw(); }; });
        $$('[data-bk]').forEach(function (b) { b.onclick = function () { if (tk < k) { tk++; if (!quiet) STAGE.speak(String(t * 10 + tk)); } draw(); }; }); };
      draw(); boxes([n], wrap, function (g, a, b) { finish(g[0] === n, g[0], b, it.why); }); };
    it.auto = function (wrong) { var i; for (i = 0; i < t; i++) click($('[data-bb]')); for (i = 0; i < k; i++) click($('[data-bk]')); typeIn([wrong ? n + 10 : n]); };
    return it; };
  /* FILL the boxes of a number sentence (o.load: [t, k] shows that load) */
  B.fill = function (parts, o) { o = o || {}; var ans = parts.filter(function (p) { return typeof p === 'number'; });
    var it = { kind: 'bwfill', q: ++Q, act: true, drawn: 1, n: ans.join(','), say: o.say || 'Fill in the boxes.', short: o.short || parts.join(''), why: o.why || 'The boxes: <b>' + ans.join(', ') + '</b>.' };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + '<div id="bwpad"></div>');
      B.draw({ board: o.board, loads: o.load ? [{ t: o.load[0], k: o.load[1], tags: o.tags }] : [] });
      boxes(parts, $('#bwpad'), function (g, a, b) { finish(same(g, a), g.join(','), b, it.why); }); };
    it.auto = function (wrong) { typeIn(wrong ? ans.map(function (a, i) { return i === ans.length - 1 ? a + 1 : a; }) : ans); };
    return it; };
  /* WHICH IS MORE: two loads with their numbers; tap one */
  B.more = function (a, b, o) { o = o || {}; var fewer = !!o.fewer, t = (a > b) !== fewer ? 0 : 1;
    var it = { kind: 'bwmore', q: ++Q, act: true, drawn: 1, n: t, say: o.say || ('Which is ' + (fewer ? 'fewer' : 'more') + '? Tap it.'), short: o.short || 'more ' + a + ',' + b + (fewer ? 'f' : ''),
      why: o.why || ((Math.floor(a / 10) !== Math.floor(b / 10) ? 'Look at the beams first: ' + Math.floor(a / 10) + ' and ' + Math.floor(b / 10) + '.' : 'The beams are the same. Look at the blocks: ' + a % 10 + ' and ' + b % 10 + '.') + ' <b>' + [a, b][t] + '</b> is ' + (fewer ? 'fewer' : 'more') + '.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say));
      B.draw({ loads: [{ t: Math.floor(a / 10), k: a % 10, btn: 0, lab: o.nolab ? null : a }, { t: Math.floor(b / 10), k: b % 10, btn: 1, lab: o.nolab ? null : b }] });
      $$('[data-bl]').forEach(function (el) { el.onclick = function () { el.classList.add('on'); finish(+el.dataset.bl === t, [a, b][+el.dataset.bl], el, it.why); }; }); };
    it.auto = function (wrong) { click($('[data-bl="' + (wrong ? 1 - t : t) + '"]')); };
    return it; };
  /* PICK: two loads with their numbers; he taps load t (say and why come from the lesson) */
  B.pick = function (a, b, t, o) { var it = { kind: 'bwpick', q: ++Q, act: true, drawn: 1, n: t, say: o.say, short: o.short || 'pick ' + a + ',' + b + ':' + t, why: o.why };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say));
      B.draw({ board: o.board, loads: [{ t: Math.floor(a / 10), k: a % 10, btn: 0, lab: a }, { t: Math.floor(b / 10), k: b % 10, btn: 1, lab: b }] });
      $$('[data-bl]').forEach(function (el) { el.onclick = function () { el.classList.add('on'); finish(+el.dataset.bl === t, [a, b][+el.dataset.bl], el, it.why); }; }); };
    it.auto = function (wrong) { click($('[data-bl="' + (wrong ? 1 - t : t) + '"]')); };
    return it; };
  /* SAME ON BOTH SIDES: a + b on the left; c and d0 blocks on the right. He puts on (pile) or takes off (tap) the last group's blocks
     until both sides are the same, then Done. The answer is d = a + b - c. o.say, o.why from the lesson. */
  B.drawEq = function (a, b, c, d, o) { o = o || {}; var h = B.chalk(o.board), g = function (k, x, lab, extra) { extra = extra || {}; extra.big = 3.6; return B.load(0, k, x, extra) + '<span class="bw-lab" style="left:' + (x + Math.max(1, Math.ceil(k / 5)) * 4 / 2 + .6) + '%;top:' + (B.BASE - 44) + '%">' + lab + '</span>'; };
    h += '<div class="bw-plank" style="left:23%;width:29%"></div><div class="bw-plank" style="left:57%;width:29%"></div><span class="bw-eqs" style="left:54.5%">=</span>';
    h += g(a, 25, a) + g(b, 39, b) + g(c, 59, c) + g(d, 73, o.q ? '?' : d, { tap: o.tap, id: 3, newk: o.newk || 0 });
    if (o.piles) h += B.piles(); host(h); };
  B.eq = function (a, b, c, d0, o) { o = o || {}; var s = a + b, d = s - c;
    var it = { kind: 'bweq', q: ++Q, act: true, drawn: 1, n: d, say: o.say || (a + ' + ' + b + ' = ' + c + ' + ?. Make both sides the same.'), short: o.short || 'eq ' + a + b + c + ':' + d0,
      why: o.why || ('Left: ' + a + ' + ' + b + ' = ' + s + '. Right: ' + c + ' + ' + d + ' = ' + s + '. <b>' + d + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var k = d0;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="bwok">Done</button></div>');
      var draw = function () { B.drawEq(a, b, c, k, { board: o.board || (a + '+' + b + '=' + c + '+?'), tap: true, piles: true, q: !k });
        $('#bwbeam').style.display = 'none'; $('#rl').textContent = quiet ? '' : (k ? 'The right side: ' + c + ' + ' + k + '.' : 'Tap the pile to put blocks on the right.');
        $('#bwblk').onclick = function () { if (k >= 9) { PV.info('That is too many.'); return; } k++; STAGE.tone([[640, .05, .08, 'triangle']]); draw(); };
        $$('[data-bk^="3,"]').forEach(function (el) { el.onclick = function () { k--; STAGE.tone([[360, .05, .08, 'triangle']]); draw(); }; }); };
      $('#bwok').onclick = function () { finish(k === d, k, $('#bwok'), it.why); };
      draw(); };
    it.auto = function (wrong) { var want = wrong ? (d === 9 ? 8 : d + 1) : d, k = d0; while (k < want) { click($('#bwblk')); k++; } while (k > want) { click($('[data-bk^="3,"]')); k--; } click($('#bwok')); };
    return it; };
  /* SIGN: two loads; he puts >, < or = between the numbers on the chalkboard */
  B.sign = function (a, b, o) { o = o || {}; var s = a > b ? '>' : a < b ? '<' : '=';
    var it = { kind: 'bwsign', q: ++Q, act: true, drawn: 1, n: s, say: o.say || 'Which sign goes between them? Tap it.', short: o.short || 'sign ' + a + ',' + b,
      why: o.why || ((Math.floor(a / 10) !== Math.floor(b / 10) ? 'Beams first: ' + Math.floor(a / 10) + ' and ' + Math.floor(b / 10) + '.' : a === b ? 'Same beams, same blocks.' : 'Same beams. Blocks: ' + a % 10 + ' and ' + b % 10 + '.') + ' <b>' + a + ' ' + s + ' ' + b + '</b>. The open side faces the bigger number.') };
    it.draw = function (sc, head, finish) { PV.show(sc, head + STAGE.say(it.say) + '<div class="hopbtns"><button class="trade" data-bs="&gt;" aria-label="greater than">&gt;</button><button class="trade" data-bs="&lt;" aria-label="less than">&lt;</button><button class="trade" data-bs="=" aria-label="equal">=</button></div>');
      var draw = function (m) { B.draw({ board: a + ' ' + (m || '?') + ' ' + b, loads: [{ t: Math.floor(a / 10), k: a % 10, lab: a }, { t: Math.floor(b / 10), k: b % 10, lab: b }] }); };
      draw(); $$('[data-bs]').forEach(function (el) { el.onclick = function () { var m = el.dataset.bs; draw(m.replace('>', '&gt;').replace('<', '&lt;')); finish(m === s, m, el, it.why); }; }); };
    it.auto = function (wrong) { click($('[data-bs="' + (wrong ? (s === '=' ? '>' : s === '>' ? '<' : '=') : s) + '"]')); };
    return it; };
  /* 10 MORE / 10 LESS (dt beams on or off), then type the new number */
  B.change = function (t, k, dt, o) { o = o || {}; var n = t * 10 + k, end = n + dt * 10, d = Math.abs(dt);
    var it = { kind: 'bwchange', q: ++Q, act: true, drawn: 1, n: end, say: o.say || (dt > 0 ? (d === 1 ? 'Put on 1 beam. How many now?' : 'Put on ' + d + ' beams. How many now?') : (d === 1 ? 'Take off 1 beam. How many now?' : 'Take off ' + d + ' beams. How many now?')), short: o.short || 'chg ' + n + (dt > 0 ? '+' : '') + dt * 10,
      why: o.why || ((dt > 0 ? 'Each beam is 10 more' : 'Each beam is 10 less') + '. Only the tens change: ' + n + ' → <b>' + end + '</b>.' + (k ? (k === 1 ? ' The 1 block stays.' : ' The ' + k + ' blocks stay.') : '')) };
    it.draw = function (sc, head, finish, quiet) { var add = 0, gone = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div id="bwpad"></div>');
      var draw = function () { B.draw({ board: n, loads: [{ t: t + add, k: k, x: 30, tap: dt < 0, gone: { b: gone }, newb: add }], piles: dt > 0 });
        if (dt > 0) $('#bwbeam').onclick = function () { if (add >= 3) { PV.info('That is too many.'); return; } add++; STAGE.tone([[420, .06, .1, 'triangle']]); draw(); };
        if (dt > 0) $('#bwblk').onclick = function () { PV.info('This time, put beams.'); };
        $$('[data-bb]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.bb.split(',')[1]; var j = gone.indexOf(i); if (j >= 0) gone.splice(j, 1); else gone.push(i); STAGE.tone([[360, .06, .1, 'triangle']]); draw(); }; }); };
      draw(); boxes([end], $('#bwpad'), function (g, a, b) { var moved = dt > 0 ? add : -gone.length;
        if (moved !== dt) { PV.info(dt > 0 ? 'Put on the beams first.' : 'Take off the beams first.'); if (!quiet) return; }
        finish(g[0] === end && moved === dt, g[0], b, it.why); }); };
    it.auto = function (wrong) { var i; for (i = 0; i < d; i++) click(dt > 0 ? $('#bwbeam') : $('[data-bb="0,' + (t - 1 - i) + '"]')); typeIn([wrong ? n : end]); };
    return it; };
  /* JOIN: move the second load onto the first (beams with beams, blocks with blocks), then type the total */
  B.join = function (a, b, o) { o = o || {}; var ta = Math.floor(a / 10), ka = a % 10, tb = Math.floor(b / 10), kb = b % 10, n = a + b;
    var it = { kind: 'bwjoin', q: ++Q, act: true, drawn: 1, n: n, say: o.say || (a + ' + ' + b + '. Tap the ' + b + '. Put them with the ' + a + '. How many now?'), short: o.short || 'join ' + a + '+' + b,
      why: o.why || ('Beams with beams: ' + ta + ' + ' + tb + ' = ' + (ta + tb) + ' tens. Blocks with blocks: ' + ka + ' + ' + kb + ' = ' + (ka + kb) + '. <b>' + n + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var mb = 0, mk = 0;
      PV.show(sc, head + STAGE.say(it.say) + '<div id="bwpad"></div>');
      var draw = function () { B.draw({ board: a + '+' + b, loads: [{ t: ta + mb, k: ka + mk, x: 24, newb: mb, newk: mk }, { t: tb - mb, k: kb - mk, x: 64, tap: true }] });
        $$('[data-bb]').forEach(function (el) { if (el.dataset.bb.charAt(0) === '1') el.onclick = function () { mb++; STAGE.tone([[420, .06, .1, 'triangle']]); draw(); }; });
        $$('[data-bk]').forEach(function (el) { if (el.dataset.bk.charAt(0) === '1') el.onclick = function () { mk++; STAGE.tone([[640, .05, .08, 'triangle']]); draw(); }; }); };
      draw(); boxes([n], $('#bwpad'), function (g, x, bt) { if ((mb < tb || mk < kb) && !quiet) { PV.info('First tap every piece on the right to move it.'); return; } finish(g[0] === n, g[0], bt, it.why); }); };
    it.auto = function (wrong) { var i; for (i = 0; i < tb; i++) click($('[data-bb^="1,"]')); for (i = 0; i < kb; i++) click($('[data-bk^="1,"]')); typeIn([wrong ? n + 1 : n]); };
    return it; };
  /* THREE piles of blocks: tap the two that make 10 (they become a beam), then type the total */
  B.three = function (v, o) { o = o || {}; var n = v[0] + v[1] + v[2], pair = null, i, j;
    for (i = 0; i < 3 && !pair; i++) for (j = i + 1; j < 3; j++) if (v[i] + v[j] === 10) { pair = [i, j]; break; }
    var rest = 3 - pair[0] - pair[1];
    var it = { kind: 'bwthree', q: ++Q, act: true, drawn: 1, n: n, say: o.say || (v.join(' + ') + '. Tap two that make 10.'), short: o.short || 'three ' + v.join('+'),
      why: o.why || (v[pair[0]] + ' + ' + v[pair[1]] + ' = 10, a beam. 10 + ' + v[rest] + ' = <b>' + n + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var pick = [], done = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div id="bwpad"></div>');
      var draw = function () { var loads = done ? [{ t: 1, k: 0, x: 26, newb: 1, lab: 10 }, { t: 0, k: v[rest], x: 56, lab: v[rest] }] :
          v.map(function (x, q) { return { t: 0, k: x, x: 20 + q * 22, btn: q, on: pick.indexOf(q) >= 0, lab: x }; });
        B.draw({ board: v.join('+'), loads: loads }); $('#rl').textContent = quiet ? '' : (done ? 'A beam of 10! Now how many in all?' : '');
        $$('[data-bl]').forEach(function (el) { el.onclick = function () { if (done) return; var q = +el.dataset.bl, at = pick.indexOf(q); if (at >= 0) pick.splice(at, 1); else pick.push(q);
          if (pick.length === 2) { if (v[pick[0]] + v[pick[1]] === 10) { done = true; STAGE.tone([[520, .06, .1, 'triangle'], [780, .08, .12, 'triangle']]); } else { PV.info(v[pick[0]] + ' + ' + v[pick[1]] + ' is not 10. Try two others.'); pick = []; } }
          draw(); }; }); };
      draw(); boxes([n], $('#bwpad'), function (g, x, b) { if (!done && !quiet) { PV.info('First tap two that make 10.'); return; } finish(g[0] === n, g[0], b, it.why); }); };
    it.auto = function (wrong) { click($('[data-bl="' + pair[0] + '"]')); click($('[data-bl="' + pair[1] + '"]')); typeIn([wrong ? n - 1 : n]); };
    return it; };
  /* STORY: put on (ch > 0) or take off (ch < 0) blocks, then type how many now */
  B.story = function (say, start, ch, o) { o = o || {}; var end = start + ch;
    var it = { kind: 'bwstory', q: ++Q, act: true, drawn: 1, n: end, say: say, short: o.short || 'story ' + start + (ch > 0 ? '+' : '') + ch,
      why: o.why || (ch > 0 ? 'More came, so put on ' + ch + ': ' + start + ' + ' + ch + ' = <b>' + end + '</b>.' : 'Some went away, so take off ' + (-ch) + ': ' + start + ' − ' + (-ch) + ' = <b>' + end + '</b>.') };
    it.draw = function (sc, head, finish, quiet) { var k = start, gone = [];
      PV.show(sc, head + STAGE.say(it.say) + '<div id="bwpad"></div>');
      var draw = function () { B.draw({ loads: [{ t: 0, k: k, x: 34, tap: true, gone: { k: gone } }], piles: true });
        $('#bwbeam').style.display = 'none';
        $('#bwblk').onclick = function () { if (k >= 20) return; k++; STAGE.tone([[640, .05, .08, 'triangle']]); draw(); };
        $$('[data-bk]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.bk.split(',')[1]; if (i >= start) { k--; } else { var j = gone.indexOf(i); if (j >= 0) gone.splice(j, 1); else gone.push(i); } STAGE.tone([[360, .06, .1, 'triangle']]); draw(); }; }); };
      draw(); boxes([end], $('#bwpad'), function (g, x, b) { var now = k - gone.length; if (now !== end && g[0] === end && !quiet) { PV.info('Show it with the blocks too.'); return; } finish(g[0] === end && now === end, g[0], b, it.why); }); };
    it.auto = function (wrong) { var i; if (ch > 0) for (i = 0; i < ch; i++) click($('#bwblk')); else for (i = 0; i < -ch; i++) click($('[data-bk="0,' + (start - 1 - i) + '"]')); typeIn([wrong ? start - ch : end]); };
    return it; };
  B.watch = function (sc, title, steps, done) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0; $('#nav').innerHTML = ''; var show = function (s) { if (s.o) B.draw(s.o); if (s.f) s.f(); };
    if (steps[0]) show(steps[0]);
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', done || function () { PV.go(); }); return; }
      var s = steps[k++]; show(s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line);
      setTimeout(step, s.wait || 1700); };
    setTimeout(step, 500); };
  B.again = function (back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    return { we: function () { window.__pv = { idx: -1, id: 'we9' }; }, back: function () { window.__pv = keep; back(); } }; };
  B.num = num;
})();
