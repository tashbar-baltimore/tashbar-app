/* v2/app/games/cable-car/game.js: THE LAST CABLE CAR (board row C-MEAS, the measurement game; HoS 2026-12-20).
   STORY: the bunk's big trip, one day, from the snowy peak down through the treehouses, the lake, the farm, the fair and the island to the
   dock. He carries Rebbe's watch and keeps the trip on time; the last cable car home leaves at 6:45. The day moves on as he works: the light
   goes from morning to dusk stop by stop, and the finale is the last car, at dusk.
   THE SKILL IS THE ACTION: he turns the hands of the watch (set it to the minute; wind it on from the start to the end), reads it, works out
   how long a job took, and changes the units of what the bunk carries (rope, juice, apples, sand, water) by typing the amount.
   THE MISS (RULES 15, 20; GREAT-GAMES 6): what he wants is the trail marker moving on to the next stop. A miss sends it back one flag and the
   job comes again as a new one; the world shows what was right first (the hands swing to the right time and glow; the hop to the hour; the
   units table), one short line, "How to do it" for the steps. The same slip twice opens the teaching (the steps, one at a time), and from a
   lesson, "Back to the lesson".
   ZOOM AND TRICKS (docs/v2-all/ZOOM-AND-TRICKS.md): a quick first-try right answer zooms the place in and plays one trick, a different one
   each time (light rays, leaves, a ring of light, sparks). No money for speed.
   PICTURES (RULES 17): library paintings g1-cable-car-mountain-bg, g1-treehouse-village-bg, g1-mirror-lake-bg, g1-harvest-market-bg,
   g1-fair-carousel-bg, g1-lighthouse-island-bg; the things he measures wood-board-grain-lines, tape-measure-hook, bake-scale,
   cn-food-water. Its own cast and things (order GAME-MEAS-1, placed 2026-12-21): cc-title (the start and the map), cc-open-1..3 (the
   story), cc-rebbe-poses-1..4 (Rebbe Adler beside the card: the watch, thumbs up, thinking, cheering), cc-bunk-walk (the bunk walks one
   step a job: the progress), cc-bunk-cheer (the payoff), cc-car (glides on the peak; at dusk it comes in job by job), cc-watch-face,
   cc-hand-hour, cc-hand-minute (the watch he turns), cc-jugs, cc-rope, cc-apples-sack (gallons/quarts/pints, feet/yards, pounds).
   Code draws only light, the numbers he reads, the green answer hands and band, and the trail dots.
   SOUND: /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3 /sounds/game-sfx-step.mp3 /sounds/game-sfx-click.mp3 /sounds/game-sfx-crystal.mp3
   /sounds/game-sfx-sparkle.mp3 /sounds/game-sfx-glide.mp3 /sounds/game-jingle-start.mp3 /sounds/game-jingle-summit.mp3 /sounds/game-jingle-chapter.mp3
   /sounds/game-sfx-soft-miss.mp3 /sounds/game-sfx-wind.mp3
   Money: the stage shows the server's rates (STAGE.item / right / wrong); the page never sets an amount. Right or wrong: only CABLEBANK.judge.
   THE HANDOFF (games/half.js): ?skill=<code>&lv=T1,T2,T3&from=lesson plays those stops in a row (6 jobs each), then the payoff and the end
   card, whose gold button is "Back to the lesson" (posts 'half-done'). */
(function () {
  'use strict';
  var B = window.CABLEBANK, S = window.STAGE, K = window.GKIT, $ = function (q, r) { return (r || document).querySelector(q); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var P = {
    peak: ['/pics/g1-cable-car-mountain-bg.webp', 'A snowy mountain slope with pine trees and red cable cars on a cable', '72% 40%', 'morning'],
    trees: ['/pics/g1-treehouse-village-bg.webp', 'Three treehouses in big oak trees joined by rope bridges', '50% 40%', 'late'],
    lake: ['/pics/g1-mirror-lake-bg.webp', 'A still lake reflecting green hills, with a small wooden dock', '60% 50%', 'noon'],
    farm: ['/pics/g1-harvest-market-bg.webp', 'A farm stand in a field with crates of apples, pumpkins and hay bales', '40% 55%', 'after'],
    fair: ['/pics/g1-fair-carousel-bg.webp', 'A fair field with a carousel and a striped booth under pennant flags', '40% 50%', 'after2'],
    beach: ['/pics/g1-lighthouse-island-bg.webp', 'A sandy island beach by the sea', '78% 60%', 'golden'],
    light: ['/pics/g1-lighthouse-island-bg.webp', 'A red-and-white lighthouse on the rocks of the island', '25% 30%', 'golden2'],
    dock: ['/pics/g1-mirror-lake-bg.webp', 'The wooden dock on the lake in the evening', '12% 55%', 'evening'],
    dusk: ['/pics/g1-cable-car-mountain-bg.webp', 'The mountain at dusk, the red cable cars on the cable', '80% 30%', 'dusk'],
    home: ['/pics/cc-title.webp', 'A red cable car over the valley; Rebbe Adler and the three boys wave from its window', '62% 40%', 'none']
  };
  var THING = { ft: ['/pics/wood-board-grain-lines.webp', 'A long wooden board'], yd: ['/pics/cc-rope.webp', 'A long straight rope with a knot at each end'],
    gal: ['/pics/cc-jug-gallon.webp', 'A big glass gallon jug of apple juice'], qt: ['/pics/cc-jug-quart.webp', 'A small glass quart bottle of apple juice'],   /* GAME-MEAS-2, placed 2026-12-23 */
    lb: ['/pics/cc-apples-sack.webp', 'A sack full of red apples'],
    m: ['/pics/tape-measure-hook.webp', 'A measuring tape'], km: ['/pics/tape-measure-hook.webp', 'A measuring tape'], kg: ['/pics/bake-scale.webp', 'A scale with a dial'],
    L: ['/pics/cn-food-water.webp', 'A bottle of water'] };   /* hours and minutes: no picture (a watch with no hands would look broken) */
  var FACE = '/pics/cc-watch-face.webp', HOUR = '/pics/cc-hand-hour.webp', MINUTE = '/pics/cc-hand-minute.webp';
  /* the cast (GAME-MEAS-1): Rebbe Adler's four poses and the bunk */
  var REBBE = { watch: ['/pics/cc-rebbe-poses-1.webp', 'Rebbe Adler holds up his pocket watch'], yes: ['/pics/cc-rebbe-poses-2.webp', 'Rebbe Adler gives a thumbs up'],
    think: ['/pics/cc-rebbe-poses-3.webp', 'Rebbe Adler thinks, his hand on his chin'], cheer: ['/pics/cc-rebbe-poses-4.webp', 'Rebbe Adler cheers, both arms up'] };
  var WALK = '/pics/cc-bunk-walk.webp', CHEER = '/pics/cc-bunk-cheer.webp', CAR = '/pics/cc-car.webp';
  /* the watch: cc-watch-face (1024 x 1024; dial centre 509, 609; its painted marks end 302 from the centre) drawn so the centre is at
     CX, CY and the marks end 136 out; the square VX, VY, VS shows the whole watch, ring and all */
  var CX = 251, CY = 289, VX = 26, VY = 30, VS = 450, FS = 136 / 302;
  var Q = new URLSearchParams(location.search), FROM = Q.get('from') === 'lesson', ZOOM = 6, ZOOMW = 11;
  var STARS = {}; try { STARS = JSON.parse(localStorage.getItem('cc-stars') || '{}') || {}; } catch (e) {}
  var seen = false; try { seen = localStorage.getItem('cc-seen') === '1'; } catch (e) {}
  var R = null, cur = null, armed = false, seq = 0, typed = '', watch = null, trick = 0;
  var ui = function () { return document.getElementById('ui'); };

  /* ---------- the watch: an SVG over the painted face; code draws the marks, the numbers and the hands ---------- */
  function face(o) {
    o = o || {}; var fw = (1024 * FS).toFixed(1), s = '<svg class="cc-watch' + (o.small ? ' small' : '') + '" viewBox="' + VX + ' ' + VY + ' ' + VS + ' ' + VS + '" role="img" aria-label="' + esc(o.label || 'A watch') + '"><image href="' + FACE + '" x="' + (CX - 509 * FS).toFixed(1) + '" y="' + (CY - 609 * FS).toFixed(1) + '" width="' + fw + '" height="' + fw + '"/>';
    for (var i = 1; i <= 12; i++) { var b = i * 30 * Math.PI / 180; s += '<text x="' + (CX + 95 * Math.sin(b)).toFixed(1) + '" y="' + (CY - 95 * Math.cos(b) + 11).toFixed(1) + '" text-anchor="middle" font-size="31" font-weight="800" fill="#3a2510" font-family="Andika,system-ui,sans-serif">' + i + '</text>'; }
    s += '<path class="cc-arc" d="" fill="none" stroke="rgba(46,158,79,.55)" stroke-width="16" stroke-linecap="round"/>';
    s += '<g class="cc-ghost" opacity="0"><line class="gh" x1="' + CX + '" y1="' + CY + '" x2="' + CX + '" y2="' + (CY - 70) + '" stroke="#2e9e4f" stroke-width="11" stroke-linecap="round"/><line class="gm" x1="' + CX + '" y1="' + CY + '" x2="' + CX + '" y2="' + (CY - 118) + '" stroke="#2e9e4f" stroke-width="7" stroke-linecap="round"/></g>';
    s += hand('hh', HOUR, 72 / 577, 922) + hand('mh', MINUTE, 120 / 915, 945);   /* painted hands: pivot hole at (128, 922) and (128, 945), tips 577 and 915 above it */
    s += '<circle cx="' + CX + '" cy="' + CY + '" r="7" fill="#b08a3e" stroke="#6b4f1d" stroke-width="2"/></svg>';
    return s;
  }
  function hands(svg, total, which) {   /* total: minutes after 12:00 (0..719); which: '' (the real hands) or 'ghost' */
    var m = ((total % 60) + 60) % 60, h = ((total % 720) + 720) % 720 / 60;
    var am = m * 6, ah = h * 30, sel = which === 'ghost' ? ['.gm', '.gh'] : ['.mh', '.hh'];
    $(sel[0], svg).setAttribute('transform', 'rotate(' + am + ' ' + CX + ' ' + CY + ')');
    $(sel[1], svg).setAttribute('transform', 'rotate(' + ah + ' ' + CX + ' ' + CY + ')');
  }
  function arc(svg, from, to) {   /* the minutes he has wound, as a green band on the rim (one lap at most) */
    var p = $('.cc-arc', svg); if (to <= from) { p.setAttribute('d', ''); return; }
    var span = Math.min(to - from, 59.9), a0 = (from % 60) * 6 * Math.PI / 180, a1 = ((from % 60) + span) * 6 * Math.PI / 180, r = 146;
    p.setAttribute('d', 'M' + (CX + r * Math.sin(a0)).toFixed(1) + ' ' + (CY - r * Math.cos(a0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (span > 30 ? 1 : 0) + ' 1 ' + (CX + r * Math.sin(a1)).toFixed(1) + ' ' + (CY - r * Math.cos(a1)).toFixed(1));
  }
  var tot = function (h, m) { return (h % 12) * 60 + m; };
  /* turning the hands: drag the long hand (the short hand follows, like a real watch), or the short hand alone */
  function wire(svg, start, onMove, fwd) {   /* fwd (minutes later): the hands only go on from the start, never back past it */
    var W = { total: start, start: start, svg: svg, u: 0 }, drag = null, lastTick = 0;
    var ang = function (ev) { var r = svg.getBoundingClientRect(), x = ev.clientX - (r.left + r.width * (CX - VX) / VS), y = ev.clientY - (r.top + r.height * (CY - VY) / VS);
      return { a: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, d: Math.sqrt(x * x + y * y) / (r.width / VS) }; };
    var set = function (t) { t = ((t % 720) + 720) % 720; var du = ((t - W.total + 360 + 720) % 720) - 360; if (fwd) { if (W.u + du < 0) { du = -W.u; t = W.start; } W.u += du; } if (t === W.total) return; W.total = t; hands(svg, t); if (Date.now() - lastTick > 45) { lastTick = Date.now(); K.sound('game-sfx-click', 0.25); } if (onMove) onMove(t); };
    svg.addEventListener('pointerdown', function (ev) { if (!armed) return; ev.preventDefault(); var p = ang(ev), hA = ((W.total % 720) / 60) * 30, d = Math.abs(((p.a - hA + 540) % 360) - 180);
      drag = p.d < 78 && d < 25 ? 'h' : 'm'; try { svg.setPointerCapture(ev.pointerId); } catch (e) {} move(ev); });
    var move = function (ev) { if (!drag || !armed) return; var p = ang(ev);
      if (drag === 'm') { var nm = Math.round(p.a / 6) % 60, om = W.total % 60, dm = ((nm - om + 90) % 60) - 30; set(W.total + dm); }
      else { var nh = Math.round((p.a - (W.total % 60) / 2) / 30); set((((nh % 12) + 12) % 12) * 60 + W.total % 60); } };
    svg.addEventListener('pointermove', move);
    svg.addEventListener('pointerup', function () { drag = null; }); svg.addEventListener('pointercancel', function () { drag = null; });
    W.nudge = function (d) { if (armed) set(W.total + d); };
    hands(svg, start); return W;
  }

  /* ---------- the screen ---------- */
  function hand(cls, src, k, py) { return '<image class="' + cls + '" href="' + src + '" x="' + (CX - 128 * k).toFixed(1) + '" y="' + (CY - py * k).toFixed(1) + '" width="' + (256 * k).toFixed(1) + '" height="' + (1024 * k).toFixed(1) + '"/>'; }
  /* the weather of each place (light only): snow on the mountain, glints on the water, seeds drifting over the fields */
  var AMB = { peak: 'snow', dusk: 'snow', lake: 'glint', dock: 'glint', beach: 'glint', light: 'glint', trees: 'seeds', farm: 'seeds', fair: 'seeds', home: 'none' };
  function bgHtml(lv) { var p = P[lv.place]; return '<div class="cc-place"><img class="cc-bg" src="' + p[0] + '" alt="' + esc(p[1]) + '" style="object-position:' + p[2] + '"><i class="cc-amb a-' + AMB[lv.place] + '"></i><i class="cc-amb b a-' + AMB[lv.place] + '"></i><i class="cc-light l-' + p[3] + '"></i><i class="cc-fx"></i></div>'; }
  /* the people of a stop: Rebbe Adler beside the card (his pose says what is happening), the bunk on the trail at the bottom (one step a
     job: a miss walks them back), and the cable car: gliding on the peak; at dusk it comes in job by job (the last car home) */
  function cast(l) {
    /* rev2 suspense: in every stop a car comes in on the cable on the last 3 jobs, one step a right answer (at dusk, over the whole stop) */
    return (l.place === 'peak' ? '<img class="cc-car glide" src="' + CAR + '" alt="A red cable car on its cable">' : '') +
      '<img class="cc-car come" src="' + CAR + '" alt="The cable car comes in on its cable">' +
      '<img class="cc-rebbe" src="' + REBBE.watch[0] + '" alt="' + esc(REBBE.watch[1]) + '">' +
      '<div class="cc-walk"><img src="' + WALK + '" alt="Yossi, Shloimy and Baruch walk along the trail"></div>';
  }
  function pose(k) { var r = $('.cc-rebbe'); if (!r || r.dataset.p === k) return; r.dataset.p = k; r.src = REBBE[k][0]; r.alt = REBBE[k][1]; r.classList.remove('pop'); void r.offsetWidth; r.classList.add('pop'); }
  var RUSH = 3;
  function walk() { var root = $('.cc-root'); if (!root || !R) return; var p = Math.min(1, R.done / R.lv.jobs), q = R.lv.boss ? p : Math.max(0, R.done - (R.lv.jobs - RUSH)) / RUSH;
    root.style.setProperty('--cc-p', p.toFixed(3)); root.style.setProperty('--cc-q', Math.min(1, q).toFixed(3)); }
  function trail() {
    var l = R.lv, h = ''; for (var i = 0; i < l.jobs; i++) h += '<i class="' + (i < R.done ? 'on' : '') + (i === R.done ? ' here' : '') + '"></i>';
    return '<div class="cc-trail"><b>' + esc(l.name) + '</b><span class="cc-dots" role="img" aria-label="' + R.done + ' of ' + l.jobs + ' jobs done">' + h + '<em class="cc-flag"></em></span>' +
      (R.rush && R.done < l.jobs ? '<em class="cc-left">' + (R.skyOn ? 'The next stop in ' : 'The car comes in ') + (l.jobs - R.done) + (l.jobs - R.done === 1 ? ' job' : ' jobs') + '</em>' : '') +
      (R.path.length > 1 ? '<small>Stop ' + (R.pi + 1) + ' of ' + R.path.length + '</small>' : '') + '</div>';
  }
  function redrawTrail() { var t = $('.cc-trail'); if (t) t.outerHTML = trail(); walk(); }
  /* rev2 5 (feel): a right units answer acts on the picture: the big units appear one by one, each with the small units it holds counted on
     (3 gallons: 4, 8, 12 quarts); on a compare, the bigger amount grows. */
  function proof(e) {
    var card = $('.cc-card'); if (!card) return false;
    if (e.kind === 'cmp') { var c = card.querySelector('.cc-cmp'); if (!c) return false; c.classList.add(e.ans === '<' ? 'big-r' : e.ans === '>' ? 'big-l' : 'same'); c.querySelector('.cc-q').textContent = e.ans; return true; }
    if (!/^(down|up|two)$/.test(e.kind) || !(e.k >= 1 && e.k <= 12)) return false;
    var x = B.U[e.u], h = '';
    for (var i = 1; i <= e.k; i++) h += '<span style="animation-delay:' + (i * 0.14).toFixed(2) + 's">' + '<i>1 ' + x[6] + '</i><b>' + B.fmt(i * x[4]) + ' ' + x[7] + '</b></span>';
    if (e.kind === 'two') h += '<span class="plus" style="animation-delay:' + ((e.k + 1) * 0.14).toFixed(2) + 's"><b>+ ' + B.fmt(e.r) + ' ' + x[7] + '</b></span>';
    var d = document.createElement('div'); d.className = 'cc-proof'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = h; card.querySelector('.cc-work').appendChild(d); return true;
  }
  function amountHtml(e) {
    if (e.kind === 'cmp') return '<div class="cc-cmp"><span>' + esc(e.left) + '</span><span class="cc-q">?</span><span>' + esc(e.right) + '</span></div>';
    var th = THING[e.u] || ['', ''];
    return '<div class="cc-amt">' + (th[0] ? '<img src="' + th[0] + '" alt="' + esc(th[1]) + '">' : '') + '<b>' + esc(e.ask.replace(/\.$/, '')) + '</b></div>';
  }
  /* the units table he fills (the lesson's model): big units over the small ones they hold; the cell with ? is his answer, typed into it.
     The first job of a stop shows every column; after that only 1 and his column, so he multiplies (or divides) instead of adding on. */
  function fill(e) {
    var x = B.U[e.u], k = e.k, all = R && R.done === 0 && k <= 6 && e.kind !== 'up',   /* rev2: on small to big the full table gives the answer away (count the columns) */ cols = all ? Array.from({ length: k }, function (_, i) { return i + 1; }) : k > 2 ? [1, '…', k] : k === 2 ? [1, 2] : [1];
    var top = '', bot = '';
    cols.forEach(function (c) { var me = c === k, gap = c === '…';
      top += '<td class="' + (gap ? 'gap' : me ? 'me' : '') + '">' + (gap ? '…' : me && e.kind === 'up' ? '<span class="cc-cell">?</span>' : c) + '</td>';
      bot += '<td class="' + (gap ? 'gap' : me ? 'me' : '') + '">' + (gap ? '…' : me ? (e.kind === 'up' ? B.fmt(e.small) : '<span class="cc-cell">?</span>') : B.fmt(c * x[4])) + '</td>'; });
    var plus = e.kind === 'two' ? '<p class="cc-plus" hidden>then add ' + B.fmt(e.r) + ' ' + x[3] + '</p>' : '';
    return '<div class="cc-fill"><table><tr><th>' + x[1] + '</th>' + top + '</tr><tr><th>' + x[3] + '</th>' + bot + '</tr></table>' + plus + '</div>';
  }
  function padHtml(e) {
    var k = ''; ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0'].forEach(function (d) { k += '<button type="button" class="cc-key' + (d === 'del' ? ' del' : '') + '" data-k="' + d + '" aria-label="' + (d === 'del' ? 'Take back' : d) + '">' + (d === 'del' ? '⌫' : d) + '</button>'; });
    return '<div class="cc-pad"><div class="cc-out" aria-live="polite"><span class="cc-typed"></span><small>' + esc(e.kind === 'read' ? '' : e.unit || '') + '</small></div><div class="cc-keys">' + k + '</div></div>';
  }
  function jobHtml(e) {
    var tool = '';
    if (e.kind === 'set' || e.kind === 'later') tool = '<div class="cc-tool"><figure class="cc-wfig">' + face({ label: 'Rebbe\'s watch. Drag the long hand.' }) + (e.kind === 'later' ? '<figcaption>Start ' + B.T(e.sh, e.sm) + '</figcaption>' : '') + '</figure>' +
      '<div class="cc-nudge"><button type="button" class="cc-n" data-n="-1" aria-label="Back one minute">−1</button><span>minute</span><button type="button" class="cc-n" data-n="1" aria-label="On one minute">+1</button></div></div>';
    else if (e.kind === 'read') tool = '<div class="cc-tool"><figure class="cc-wfig">' + face({ label: 'Rebbe\'s watch' }) + '</figure></div>';
    else if (e.kind === 'long') tool = '<div class="cc-tool cc-twotool">' + [['Start', e.sh, e.sm], ['End', e.h, e.m]].map(function (x) { return '<figure class="cc-wfig sm"><figcaption><b>' + x[0] + '</b> ' + B.T(x[1], x[2]) + '</figcaption>' + face({ small: true, label: x[0] + ' ' + B.T(x[1], x[2]) }) + '</figure>'; }).join('') + '</div>';
    else tool = '<div class="cc-tool">' + amountHtml(e) + (e.kind === 'cmp' ? '' : fill(e)) + '</div>';
    var act = e.kind === 'set' || e.kind === 'later' ? '<button type="button" class="st-go cc-go" id="cc-go">Set</button>' :
      e.kind === 'cmp' ? '<div class="cc-signs">' + e.opts.map(function (o) { return '<button type="button" class="cc-sign" data-s="' + o + '" aria-label="' + ({ '<': 'less than', '=': 'the same as', '>': 'more than' })[o] + '">' + o + '</button>'; }).join('') + '</div>' :
      padHtml(e) + '<button type="button" class="st-go cc-go" id="cc-go">Go</button>';
    return '<section class="cc-card k-' + e.kind + '">' + S.say(esc(e.say)) + '<div class="cc-work">' + tool + '<div class="cc-act">' + act + '</div></div></section>';
  }
  function screen() {
    var l = R.lv; skyStop();
    ui().innerHTML = '<div class="cc-root' + (l.boss ? ' boss' : '') + (R.skyOn ? ' cc-sky' : '') + '">' + bgHtml(l) + cast(l) + (R.skyOn ? '<div class="cc-skybox"></div>' : '') + '<header class="cc-top">' + S.hud() + trail() + '</header><main class="cc-main"></main></div>';
    S.wire(); walk(); if (R.skyOn) skyMount();
  }

  /* ---------- a run: one stop, or the lesson's stops in a row ---------- */
  function startRun(path, i) {
    var sky = skyCan(), total = sky ? 0 : path.length - 1; path.forEach(function (l) { total += l.jobs; });   /* G-CABLE: one job on each ride between stops (the Sky Line: a review job inside the next stop instead) */
    R = { path: path, pi: i || 0, lv: path[i || 0], done: 0, misses: 0, slips: {}, taught: 0, t0: Date.now(), ride: null, rideN: 0, skyOn: sky, express: !!EXPRESS };
    S.mount({ grower: { label: 'Whole trip', slots: total }, key: 'cable-car' });   /* rev2: the dots are this stop; the bar is the whole trip */
    screen(); K.music.play(R.lv.boss ? 'game-music-boss' : 'game-music-play'); K.sound('game-jingle-start', 0.5);
    S.banner('<b>' + esc(R.lv.name) + '</b>'); setTimeout(next, 900);
  }
  function next() {
    var l = R.lv; if (!R.ride && R.done >= l.jobs) { if (R.sky) { if (!R.arriving) { R.arriving = true; armed = false; cur = null; $('.cc-main').innerHTML = ''; R.sky.arrive(); } return; } return stopDone(); }
    cur = R.ride ? rideJob() : B.make(l.id, R.done); typed = ''; seq++; S.item(); R.tJob = Date.now();
    /* the Sky Line: on every stop after the first, job 4 is a review from the stop before (what he just mastered) */
    if (R.skyOn && R.pi > 0 && R.done === 3 && !l.boss) { var pv = R.path[R.pi - 1]; cur = B.make(pv.id, Math.floor(Math.random() * 24)); cur.review = pv.name; cur.say = 'A job from ' + pv.name + '. ' + cur.say; }
    /* rev2 7: a surprise on every second stop of a trip: Rebbe's watch stopped, and he sets it by the station clock (the same skill: set the watch) */
    var surprise = !R.ride && !l.boss && R.pi % 2 === 1 && R.done === 2 && (cur.kind === 'set' || cur.kind === 'read');
    if (surprise) { var sh = (cur.h + 5) % 12 + 1; cur = { kind: 'set', h: cur.h, m: cur.m, sh: sh, sm: cur.m === 35 ? 20 : 35, surprise: true, ask: 'Set the watch to ' + cur.ans + '.',
      say: 'Oh no! The watch stopped. The station clock says ' + cur.ans + '. Set the watch.', ans: cur.ans }; }
    /* rev3 7: on units stops the surprise is a visitor who needs help with the same job */
    var visitor = !R.ride && !l.boss && !surprise && !R.visited && R.pi % 2 === 1 && R.done === 2 && /^(down|up|two)$/.test(cur.kind);
    if (visitor) { R.visited = true; cur.visitor = true; cur.say = (VISIT[l.place] || 'A man on the trail needs help.') + ' ' + cur.say; }   /* rev5: once a stop, a line for its place */
    if (cur.kind === 'cmp') { cur.step = 1; cur.conv = B.conv(cur); cur.conv.say = cur.say.replace(/ Tap <, = or >\.$/, '') + ' ' + cur.conv.say; }   /* G-CABLE: change to the small unit first */
    if (R.sky) { cur.station = cur.kind === 'set' || (cur.kind === 'later' && R.done % 2 === 0) || cur.step === 1; armed = false;
      if (cur.station) { $('.cc-main').innerHTML = ''; R.sky.station(); skyCue(); return; }   /* the car docks; onDock shows the job */
      return gateJob(); }
    showCard();
  }
  /* the cues of a job: the boss light, a visitor, the stopped watch, the last stretch, the doors */
  function cues() {
    var l = R.lv;
    if (l.boss && !R.ride) { var dk = R.done / l.jobs; var lt = $('.cc-light'); if (lt) lt.style.opacity = String(0.55 + dk * 0.4); }
    if (cur.visitor) { S.banner('<b>Someone needs help!</b>'); K.sound('game-sfx-sparkle', 0.4); }
    if (cur.surprise) { S.banner('<b>The watch stopped!</b>'); K.sound('game-sfx-soft-miss', 0.4); }
    if (!R.ride && l.jobs - R.done <= RUSH && !R.rush) {   /* the last stretch of every stop: the car is coming (no timer: it comes one step a right answer) */
      R.rush = true; document.querySelector('.cc-root').classList.add('rush'); redrawTrail();
      if (!l.boss) { K.music.play('game-music-boss'); K.sound('game-sfx-glide', 0.5); bubble(pickLine(R.skyOn ? 'near' : 'rush')); }   /* rev4: the red tag and Rebbe say it; no banner over the jar or the bubble */
      else bubble('The last car is in sight. Three more jobs!'); }
    if (!R.ride && l.boss && l.jobs - R.done === 1) { K.sound('game-sfx-glide', 0.5); bubble(pickLine('doors')); }   /* the finale's last job: the doors are open */
  }
  /* the job on its card (no Sky Line, or at a station) */
  function showCard() {
    var l = R.lv;
    var m = $('.cc-main'); m.classList.remove('gate'); m.innerHTML = cur.step === 1 ? cmp1Html(cur) : jobHtml(cur); S.wire(); pose(/^(set|later|read|long)$/.test(cur.kind) ? 'watch' : 'think');
    cues();
    var svg = $('.cc-card .cc-watch');
    if (cur.kind === 'set' || cur.kind === 'later') {
      var st = tot(cur.sh, cur.sm); watch = wire(svg, st, cur.kind === 'later' ? function () { arc(svg, st, st + watch.u); } : null, cur.kind === 'later');
      document.querySelectorAll('.cc-n').forEach(function (b) { b.onclick = function () { watch.nudge(+b.dataset.n); }; });
    } else if (cur.kind === 'read') { hands(svg, tot(cur.h, cur.m)); watch = null; }
    else if (cur.kind === 'long') { var ws = document.querySelectorAll('.cc-twotool .cc-watch'); hands(ws[0], tot(cur.sh, cur.sm)); hands(ws[1], tot(cur.h, cur.m)); watch = null; }
    else watch = null;
    document.querySelectorAll('.cc-key').forEach(function (b) { b.onclick = function () { key(b.dataset.k); }; });
    wireSigns();
    var go = $('#cc-go'); if (go) go.onclick = function () { if (!armed) return; if (cur.kind === 'set' || cur.kind === 'later') { var t = watch.total, h = Math.floor(t / 60) || 12; answer({ h: h, m: t % 60 }, go); } else if (typed) answer(typed, go); };
    showTyped(); armed = true; S.speak((cur.lead ? cur.lead + ' ' : '') + job().say);
  }
  function key(k) { if (!armed) return; if (k === 'del') typed = typed.slice(0, -1); else if (typed.length < 5) typed += k; K.sound('game-sfx-click', 0.3); showTyped(); }
  function showTyped() {
    var o = $('.cc-typed'); if (!o) return; var t = typed;
    if (job().kind === 'read') t = typed.length >= 3 ? typed.slice(0, -2) + ':' + typed.slice(-2) : typed;
    else if (+typed >= 1000) t = B.fmt(+typed);
    o.textContent = t || ' '; o.parentNode.classList.toggle('empty', !typed); var c = $('.cc-cell'); if (c && job().kind !== 'two') { c.textContent = t || '?'; c.classList.toggle('in', !!typed); } var g = $('#cc-go'); if (g && job().kind !== 'set' && job().kind !== 'later') g.disabled = !typed;
  }
  /* G-CABLE: every job by keyboard too: the watch (arrow keys a minute, with Shift 5 minutes; Enter sets), the signs (< = >), the pad */
  addEventListener('keydown', function (ev) { if (!armed || !cur || cur.gate) return; var e = job(), go0 = $('#cc-go');
    if (e.kind === 'set' || e.kind === 'later') { var d = /^Arrow(Up|Right)$/.test(ev.key) ? 1 : /^Arrow(Down|Left)$/.test(ev.key) ? -1 : 0;
      if (d && watch) { ev.preventDefault(); watch.nudge(d * (ev.shiftKey ? 5 : 1)); } else if (ev.key === 'Enter' && go0) { ev.preventDefault(); go0.click(); } return; }
    if (e.kind === 'cmp') { var sg = { '<': '<', ',': '<', '>': '>', '.': '>', '=': '=' }[ev.key], sb = sg && document.querySelector('.cc-sign[data-s="' + sg + '"]'); if (sb) { ev.preventDefault(); sb.click(); } return; }
    if (/^[0-9]$/.test(ev.key)) key(ev.key); else if (ev.key === 'Backspace' || ev.key === 'Delete') key('del'); else if (ev.key === 'Enter') { ev.preventDefault(); if (go0 && !go0.disabled) go0.click(); } });

  function answer(v, el) {
    armed = false; var j = B.judge(job(), v), quick = (Date.now() - R.tJob) / 1000 < (cur.kind === 'set' || cur.kind === 'later' || cur.kind === 'long' ? ZOOMW : ZOOM);
    if (!j.ok && cur.kind === 'cmp' && cur.step === 2) { var ux = B.U[cur.u][3];   /* rev4: the strip already has both in the small unit */
      j.why = cur.ans === '=' ? 'They are the same: ' + B.fmt(cur.a) + ' ' + ux + '. ' + (cur.gate ? 'Take the = cable.' : 'Tap =.') : B.fmt(cur.a) + ' ' + ux + ' is ' + (cur.ans === '>' ? 'more' : 'less') + ' than ' + B.fmt(cur.b) + '. ' + (cur.gate ? 'Take the ' + cur.ans + ' cable.' : 'Tap ' + cur.ans + '.'); }
    if (j.ok && cur.step === 1) {   /* the first step of a compare: the table fills in, then both amounts go on the strip */
      K.sound('game-sfx-crystal', 0.5); var c1 = $('.cc-cell'); if (c1) { c1.textContent = B.fmt(+cur.conv.ans); c1.className = 'cc-cell ok'; } proof(cur.conv); setTimeout(step2, 1500); return; }
    if (j.ok) {
      var first = !S.miss; S.right(el); K.sound('game-sfx-crystal', 0.6); K.music.level(S.streak);
      if (watch && $('.cc-card .cc-watch')) { $('.cc-card .cc-watch').classList.add('ok'); }
      var cd = $('.cc-card') || $('.cr-job'); if (cd) cd.classList.add('ok');
      if (cur.gate) { var bl = $('.cr-bal'); if (bl) bl.classList.add(cur.ans === '>' ? 'tip-l' : cur.ans === '<' ? 'tip-r' : 'tip-eq');   /* the balance tips to the heavier side */
        R.sky.clear(cur.pick, first); R.done++; redrawTrail(); skyCheer(first); setTimeout(next, first && quick ? 650 : 900); return; }   /* the Sky Line: the car rides on, the next job comes while it rides */
      if (R.sky && cur.station) { R.sky.depart(); setTimeout(function () { if (R && R.sky) R.sky.resize(); }, 950); }
      if (R.ride) { pose('yes'); var pr = proof(cur); setTimeout(rideOn, pr ? 1800 : 900); return; }   /* the ride's job: the car rides on */
      R.done++; redrawTrail(); pose('yes'); K.sound('game-sfx-step', 0.5);
      var wk = $('.cc-walk'); if (wk) { wk.classList.remove('hop'); void wk.offsetWidth; wk.classList.add('hop'); }
      /* rev3 5: the scene pushes in a little on every right answer; on every 3 in a row the Rebbe and the boys cheer */
      var rt = $('.cc-root'); if (rt) { rt.classList.remove('kick'); void rt.offsetWidth; rt.classList.add('kick'); }
      if (S.streak && S.streak % 3 === 0) { pose('cheer'); bubble(pickLine(S.streak === 9 ? 'nine' : S.streak === 6 ? 'six' : S.streak === 3 ? 'three' : 'more')); if (wk) wk.classList.add('cheer'); K.sound('game-sfx-sparkle', 0.5); setTimeout(function () { var w2 = $('.cc-walk'); if (w2) w2.classList.remove('cheer'); }, 900); }   /* rev2 6: the boys jump on a right answer */
      if (first && quick) zoom();
      var shown = proof(cur);
      setTimeout(next, shown ? 2000 : first && quick ? 1300 : 900);   /* G-CABLE: quicker on to the next job */
    } else {
      S.wrong(el); R.misses++; R.stopMiss = (R.stopMiss || 0) + 1; if (cur.gate) { R.sky.miss(cur.pick, window.__cable.lane()); gateRight(j); } else showRight(j); pose('think');
      if (R.done > 0 && !R.ride && !cur.cost) { cur.cost = 1; R.done--; setTimeout(redrawTrail, 350); }   /* the cost: the marker goes back one flag */
      var twice = (R.slips[j.slip] = (R.slips[j.slip] || 0) + 1) >= 2 && j.slip !== 'other';   /* rev2: every repeat of a mistake goes back to the teaching */
      var go = $('#cc-go'); if (go) go.style.visibility = 'hidden';
      setTimeout(function () {
        K.miss({ line: j.why, at: matchMedia('(max-width:700px)').matches ? 'top' : 'bottom', howTo: function (h) { h.close(true); teach(job(), false); },   /* rev6: close quietly, so the card teaches the job he missed (not the next one) */
          onGo: function () { if (R.sky && cur.gate) R.sky.reopen(); if (twice) teach(job(), true); else goOn(); } });
      }, 650);
    }
  }
  /* the world shows the right answer: the hands swing there and glow; the hop to the hour; the units table */
  function showRight(j) {
    var e = job();
    var svg = $('.cc-card .cc-watch'), c = $('.cc-card'); c.classList.add('miss');
    if (e.kind === 'set' || e.kind === 'later') { var g = $('.cc-ghost', svg); g.setAttribute('opacity', '1'); hands(svg, tot(e.h, e.m), 'ghost'); svg.classList.add('show'); }
    else if (e.kind === 'read') { var o = $('.cc-out'); if (o) o.insertAdjacentHTML('beforeend', '<em class="cc-was">' + esc(e.ans) + '</em>'); }
    else if ($('.cc-fill')) { var cl = $('.cc-cell'), f = $('.cc-fill'); if (cl) { cl.textContent = e.kind === 'two' ? B.fmt(e.k * B.U[e.u][4]) : e.ans; cl.className = 'cc-cell ok'; }   /* the table shows the right number */
      var pl = $('.cc-plus'); if (pl) pl.hidden = false; f.insertAdjacentHTML('beforeend', '<b class="cc-step">' + esc(B.steps(e).slice(-1)[0]) + '</b>'); }
    else { var w = $('.cc-tool'); if (w) w.insertAdjacentHTML('beforeend', model(e)); }
  }
  /* the picture of the math: the hop to the hour (time), or the units table (1, 2, 3 big over the small they hold) */
  function model(e) {
    if (e.kind === 'long') { var up = 60 - e.sm, cross = e.sm + e.n >= 60;
      return '<div class="cc-hops">' + (cross ? '<span>' + B.T(e.sh, e.sm) + '</span><i>+' + up + '</i><span>' + B.T(e.h, 0) + '</span><i>+' + e.m + '</i><span>' + B.T(e.h, e.m) + '</span><b>= ' + e.n + ' minutes</b>' :
        '<span>' + B.T(e.sh, e.sm) + '</span><i>+' + e.n + '</i><span>' + B.T(e.h, e.m) + '</span><b>= ' + e.n + ' minutes</b>') + '</div>'; }
    if (e.kind === 'cmp' || e.kind === 'down' || e.kind === 'up' || e.kind === 'two') { var x = B.U[e.u], k = e.kind === 'cmp' ? Math.max(1, Math.floor(e.a / x[4])) : e.k || 3, cols = k <= 4 ? [] : [1, 2, 0, k], td = '', tb = '';   /* rev5: the table ends at the real amount */
      if (!cols.length) for (var i = 1; i <= k; i++) cols.push(i);
      cols.forEach(function (c) { td += '<td>' + (c || '\u2026') + '</td>'; tb += '<td>' + (c ? B.fmt(c * x[4]) : '\u2026') + '</td>'; });
      return '<div class="cc-table"><table><tr><th>' + x[6] + '</th>' + td + '</tr><tr><th>' + x[7] + '</th>' + tb + '</tr></table><b>' + esc(B.steps(e).slice(-1)[0]) + '</b></div>'; }
    return '';
  }
  /* the teaching: the steps one at a time, with the picture; from a lesson, the way back to it */
  function teach(e, again) {
    R.taught++; var st = B.steps(e), d = document.createElement('div'); d.className = 'cc-teach'; d.setAttribute('role', 'dialog');
    var pic = (e.kind === 'set' || e.kind === 'later' || e.kind === 'read') ? face({ label: 'The watch at ' + e.ans }) : model(e);
    d.innerHTML = '<div class="cc-tbox"><img class="cc-trebbe" src="' + REBBE.think[0] + '" alt="' + esc(REBBE.think[1]) + '"><h2>' + (again ? 'Let\'s look at it again.' : 'How to do it') + '</h2><div class="cc-tpic">' + pic + '</div><ol>' + st.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<div class="cc-tgo">' + (FROM && again ? '<button type="button" class="cc-back">Back to the lesson</button>' : '') + '<button type="button" class="st-go">Got it</button></div></div>';
    document.body.appendChild(d); var sv = $('.cc-tpic .cc-watch', d); if (sv) hands(sv, tot(e.h, e.m));
    var lis = d.querySelectorAll('li'), k = 0, iv = setInterval(function () { if (k >= lis.length) return clearInterval(iv); lis[k].classList.add('on'); S.speak(st[k]); k++; }, 1500);
    lis[0].classList.add('on'); S.speak(st[0]); k = 1;
    d.querySelector('.st-go').onclick = function () { clearInterval(iv); K.hush(); d.remove(); if (R.sky && cur && cur.gate) R.sky.reopen(); goOn(); };
    var bk = d.querySelector('.cc-back'); if (bk) bk.onclick = function () { clearInterval(iv); backToLesson(); };
  }
  var TRICKS = ['rays', 'leaves', 'ring', 'sparks'];
  function zoom() {
    var p = $('.cc-place'); if (!p || K.still()) return; var t = TRICKS[trick++ % TRICKS.length];
    p.classList.remove('zoom'); void p.offsetWidth; p.classList.add('zoom'); var fx = $('.cc-fx'); fx.className = 'cc-fx t-' + t; void fx.offsetWidth; fx.classList.add('go');
    K.sound(t === 'leaves' ? 'game-sfx-wind' : t === 'ring' ? 'game-sfx-glide' : 'game-sfx-sparkle', 0.45);
    setTimeout(function () { p.classList.remove('zoom'); fx.classList.remove('go'); }, 1400);
  }

  /* ---------- G-CABLE (MONDAY section 2, 2026-12-22): compare in two steps, the ride between stops, Rebbe's warm humor ---------- */
  function job() { return cur && cur.step === 1 ? cur.conv : cur; }   /* the job he is answering now (a compare's first step is its own job) */
  function goOn() { if (cur && cur.kind === 'cmp' && cur.step === 1) step2(); else { if (R && R.sky && cur && cur.station) R.sky.depart(); next(); } }
  /* a compare, step 1: both amounts at the top, and the lesson's move first: change the big unit to the small one (the table, the pad) */
  function cmp1Html(e) {
    return jobHtml(e.conv).replace('<section class="cc-card k-', '<section class="cc-card k-cmp1 k-').replace('<div class="cc-work">',
      '<div class="cc-cmp cc-cmptop" aria-label="' + esc(e.left + ' compared with ' + e.right) + '"><span>' + esc(e.left) + '</span><span class="cc-q">?</span><span>' + esc(e.right) + '</span></div><div class="cc-work">');
  }
  /* step 2: both amounts on one measuring strip, in the same small unit, then he taps the sign */
  function step2() {
    if (!cur || cur.kind !== 'cmp') return next(); cur.step = 2; seq++; typed = '';
    if (R.sky) { R.sky.depart(); cur.station = false; return gateJob(); }   /* the Sky Line: step 2 is on the cables, <, = and > */
    var x = B.U[cur.u], mx = Math.max(cur.a, cur.b), bar = function (lab, n, cls) { return '<div class="cc-bar ' + cls + '"><span>' + esc(lab) + '</span><i style="--w:' + (100 * n / mx).toFixed(1) + '%"><b>' + B.fmt(n) + ' ' + esc(x[3]) + '</b></i></div>'; };
    $('.cc-main').innerHTML = jobHtml(cur).replace('<div class="cc-work">', '<div class="cc-strip" role="img" aria-label="' + esc(B.fmt(cur.a) + ' ' + x[3] + ' and ' + B.fmt(cur.b) + ' ' + x[3]) + '">' +
      bar(cur.left, cur.a, 'l') + bar(cur.right, cur.b, 'r') + '</div><div class="cc-work">');
    S.wire(); wireSigns(); armed = true; K.sound('game-sfx-glide', 0.3);
    S.speak('Now both are in ' + x[3] + '. ' + B.fmt(cur.a) + ' and ' + B.fmt(cur.b) + '. Tap less than, the same, or more than.');
  }
  function wireSigns() { document.querySelectorAll('.cc-sign').forEach(function (b) { b.onclick = function () { if (armed) answer(b.dataset.s, b); }; }); }
  /* Rebbe's lines: warm, true, never about a wrong answer; a bubble by him (1366), the top of the screen on a phone; never spoken over a job */
  var LINES = {
    three: ['Three in a row! My watch is impressed.', 'Three right. We are ahead of time!', 'Three! Keep that pace.'],
    six: ['Six in a row! At this pace we will be early.', 'Six! Early? That never happens on a trip!', 'Six right. The car driver will be surprised.'],
    nine: ['Nine in a row! Maybe you should keep the watch.', 'Nine! I will tell your parents about this.', 'Nine right. A real trip leader!'],
    more: ['Still going! Every job right.', 'What a run. Keep it up!', 'The whole bunk is watching you work.'],
    near: ['I can see the next stop!', 'The next stop is close. Hold on!', 'Almost there. Hold your bags!'],
    rush: ['Here comes the car! Everyone hold your bags.', 'The car is coming. Nobody leave a sandwich behind!', 'I hear the cable. The car is close!'],
    doors: ['The doors are open. One more job and we ride!', 'Last job, then everyone in!']
  };
  var lastLine = '';
  function pickLine(k) { var a = LINES[k] || [], t = a[Math.floor(Math.random() * a.length)] || ''; if (t === lastLine && a.length > 1) t = a[(a.indexOf(t) + 1) % a.length]; lastLine = t; return t; }
  function bubble(t) {
    if (!t) return; var old = $('.cc-bubble'); if (old) old.remove(); var root = $('.cc-root'); if (!root) return;
    var b = document.createElement('div'); b.className = 'cc-bubble'; b.setAttribute('role', 'status'); b.textContent = t; root.appendChild(b);
    setTimeout(function () { b.classList.add('out'); setTimeout(function () { b.remove(); }, 400); }, 3200);
  }
  /* THE RIDE: between two stops the bunk rides the cable car. The world slides by (the place he leaves, the place he comes to), the car
     sways on its cable, and half way something happens (a gust of wind, a bump at a tower, the car slows): the car stops, safe, and Rebbe
     needs one job from the stop he just finished before it rides on (a review of what he just mastered). No timer: it waits for him. */
  var RIDES = [
    { cls: 'gust', banner: 'Whoa! A gust of wind!', lead: 'A gust of wind! The car stops to stay safe.', line: 'Hold on to your hats! Mine is staying put.' },
    { cls: 'bump', banner: 'Bump! A cable tower.', lead: 'Bump! The car stops at a tower.', line: 'Just a bump. The cable is strong.' },
    { cls: 'slow', banner: 'The car slows down.', lead: 'The car slows down and stops.', line: 'Shloimy left his sandwich at the last stop. It can take the next car!' }];
  function rideJob() { var e = B.make(R.ride.from.id, Math.floor(Math.random() * 24)); e.rescue = true; e.lead = R.ride.said ? '' : R.ride.ev.lead + ' One job, then we ride on.'; R.ride.said = 1; return e; }
  function ride(n) {
    var l = R.lv, ev = RIDES[R.rideN++ % RIDES.length], calm = K.still(); R.ride = { to: n, from: l, ev: ev }; armed = false; cur = null;
    var a = P[l.place], b = P[n.place];
    ui().innerHTML = '<div class="cc-root cc-rideroot">' +
      '<div class="cc-pan"><img src="' + a[0] + '" alt="' + esc(a[1]) + '" style="object-position:' + a[2] + '"><img src="' + b[0] + '" alt="' + esc(b[1]) + '" style="object-position:' + b[2] + '"></div>' +
      '<i class="cc-light l-' + b[3] + '"></i><i class="cc-amb a-' + AMB[n.place] + '"></i>' +
      '<div class="cc-hang"><img class="cc-rcar" src="' + CAR + '" alt="The red cable car rides the cable to the next stop"></div>' +
      '<img class="cc-rebbe" src="' + REBBE.watch[0] + '" alt="' + esc(REBBE.watch[1]) + '">' +
      '<header class="cc-top">' + S.hud() + '<div class="cc-trail"><b>' + esc(l.name) + ' \u2192 ' + esc(n.name) + '</b></div></header><main class="cc-main"></main></div>';
    S.wire(); K.sound('game-jingle-chapter', 0.5); K.sound('game-sfx-glide', 0.5);
    var root = $('.cc-rideroot'); void root.offsetWidth; root.classList.add('go1');
    setTimeout(function () {   /* half way: the event; the car stops, safe */
      if (!R || R.ride === null || !$('.cc-rideroot')) return; root.classList.add('ev-' + ev.cls); var tb = $('.cc-rideroot .cc-trail'); if (tb) { tb.classList.add('alert'); tb.innerHTML = '<b>' + esc(ev.banner) + '</b>'; }   /* on the scene, never over the job */
      root.insertAdjacentHTML('beforeend', '<div class="cc-rlabel" role="status">' + esc(ev.lead) + '</div>');
      K.sound(ev.cls === 'gust' ? 'game-sfx-wind' : 'game-sfx-soft-miss', 0.5); pose('think');
      var phone = matchMedia('(max-width:700px)').matches;
      setTimeout(function () { bubble(ev.line); root.classList.add('carded'); next(); }, calm ? 200 : phone ? 1800 : 900);
    }, calm ? 400 : 2300);
  }
  function rideOn() {
    var root = $('.cc-rideroot'), rd = R.ride; if (!root || !rd) return; armed = false; pose('cheer');
    root.classList.remove('ev-' + rd.ev.cls); root.classList.add('go2'); var rl = $('.cc-rlabel'); if (rl) rl.remove(); var tb2 = $('.cc-rideroot .cc-trail'); if (tb2) { tb2.classList.remove('alert'); tb2.innerHTML = '<b>' + esc(rd.from.name) + ' \u2192 ' + esc(rd.to.name) + '</b>'; } $('.cc-main').innerHTML = ''; K.sound('game-sfx-glide', 0.55);
    bubble('We ride on! Next stop: ' + rd.to.name + '.');
    setTimeout(function () {   /* the car comes in at the next stop */
      var n = rd.to, d = document.createElement('div'); d.className = 'cc-move';
      d.innerHTML = '<img src="' + P[n.place][0] + '" alt="' + esc(P[n.place][1]) + '" style="object-position:' + P[n.place][2] + '"><div class="cc-mwalk"><img src="' + WALK + '" alt="The bunk walks out of the car at the next stop"></div><div class="cc-mbox"><p>' + esc(rd.from.name) + ': done!</p><h2>Next: ' + esc(n.name) + '</h2><button type="button" class="st-go">Go on</button></div>';
      document.body.appendChild(d); K.sound('game-sfx-step', 0.5);
      d.querySelector('.st-go').onclick = function () { d.remove(); R.ride = null; R.pi++; R.lv = n; R.done = 0; R.slips = {}; R.rush = false; R.stopMiss = 0; R.visited = false; screen(); K.music.play(n.boss ? 'game-music-boss' : 'game-music-play'); next(); };
    }, K.still() ? 300 : 2000);
  }
  /* G-CABLE (rev4 item 8, progress he keeps): every stop he finishes sends a postcard of its own place (the stop's painting). The end card
     shows the trip's postcards (a new one flips in), and the map keeps them all: "Postcards: 4 of 9". */
  /* GAME-MEAS-2 #4 (placed 2026-12-23): a keepsake from every stop, in the stops' order (pinecone, treehouse key, lake stone, apple,
     pennant, shell, rope, bell, the little red cable car), one cell of /pics/cc-keepsakes.webp */
  var KEEP = ['A pinecone', 'A little treehouse key', 'A smooth lake stone', 'A red apple', 'A striped pennant', 'A sea shell', 'A coil of rope', 'A brass bell', 'A little red cable car'];
 function keep(l, cls) { return '<span class="cc-keep ' + (cls || '') + '" role="img" aria-label="' + esc(KEEP[l.n] || '') + '" style="background-position:' + (l.n * 12.5) + '% 0"></span>'; }
  function card(l, cls) { var p = P[l.place]; return '<figure class="cc-pc ' + (cls || '') + '"><i style="background-image:url(' + p[0] + ');background-position:' + p[2] + '"></i><figcaption>' + esc(l.name) + '</figcaption></figure>'; }
  function cardsHtml(path, fresh) {
    return '<div class="cc-pcs" aria-label="Postcards from this trip">' + path.map(function (l, i) { var nw = fresh.indexOf(l.id) >= 0;
      return card(l, (nw ? 'new' : '') + '" style="--i:' + i).replace('</figcaption>', '</figcaption>' + (nw ? '<em>New!</em>' : '')); }).join('') + '</div>' +
      (fresh.length ? '<p class="cc-pcline">' + (fresh.length === 1 ? 'A new postcard for your trip!' : fresh.length + ' new postcards for your trip!') + '</p>' : '');
  }
  function bagHtml() { var got = B.levels.filter(function (l) { return STARS[l.id]; }).length;
    return '<div class="cc-bag"><b>Postcards: ' + got + ' of ' + B.levels.length + '</b><span>' + B.levels.map(function (l) { return STARS[l.id] ? card(l, 'mini') : '<figure class="cc-pc mini none" aria-label="Not yet"><i></i></figure>'; }).join('') + '</span></div>'; }

  /* ---------- THE SKY LINE (seat G-CABLE, MONDAY "GAME LOOP FIRST" 2026-12-23): he pilots the car (run.js); the cable he is on at
     the switch tower is his answer. Watch-setting, winding on and the units table stay at stations, where the car docks. ---------- */
  var EXPRESS = Q.get('express') === '1';
  function skyCan() { return !/[?&]flat=1\b/.test(location.search) && !!(window.CCRUN && window.CCRUN.ready); }
  function starsAll() { var t = 0; Object.keys(STARS).forEach(function (k) { t += STARS[k] || 0; }); return t; }
  /* upgrades he earns with stars (never money): each one changes how the car plays */
  var UPG = [{ k: 'grip', at: 3, name: 'Steady grip', does: 'The wind pushes the car less.' }, { k: 'quick', at: 6, name: 'Quick switch', does: 'The car slides between cables faster.' },
    { k: 'horn', at: 10, name: 'Brass horn', does: 'Honk (H) and the gull flies off the cable.' }];
  function upgrades() { var t = starsAll(), o = {}; UPG.forEach(function (u) { o[u.k] = t >= u.at; }); return o; }
  function skyStop() { if (R && R.sky) { try { R.sky.stop(); } catch (e) {} R.sky = null; } }
  function skyMount() {
    var box = $('.cc-skybox'), RUN = window.CCRUN; if (!box || !RUN || !RUN.ready) { R.skyOn = false; $('.cc-root').classList.remove('cc-sky'); return; }
    R.sky = RUN.mount(box, { place: R.lv.place, far: P[R.lv.place][0], express: R.express, upg: upgrades(), still: function () { return K.still(); },
      onPick: function (j) { if (!armed || !cur || !cur.gate) return; cur.pick = j; answer(B.val(job(), cur.vals[j]), $('.cr-job')); },
      onDock: function () { if (cur && cur.station) { K.sound('game-sfx-step', 0.5); showCard(); if (R.sky) R.sky.resize(); } },
      onArrive: function () { R.arriving = false; stopDone(); },
      onEvent: function (k) { var snd = { gust: ['game-sfx-wind', 0.6], gull: ['game-sfx-soft-miss', 0.5], near: ['game-sfx-glide', 0.35], pass: ['game-sfx-sparkle', 0.55], boost: ['game-sfx-crystal', 0.6], horn: ['game-sfx-click', 0.6] }[k];
        if (snd) K.sound(snd[0], snd[1]); R.ev = R.ev || {}; R.ev[k] = (R.ev[k] || 0) + 1; } });
    if (!R.sky) { R.skyOn = false; $('.cc-root').classList.remove('cc-sky'); return; }
    if (R.express) { $('.cc-root').classList.add('cc-xp'); setTimeout(function () { if (R && R.sky) R.sky.say('\u26a1 Express line: faster cars, stronger wind, more gulls!', null, 2400); }, 900); }
  }
  function gateJob() {
    var e = job(), d = B.deal(e); cur.gate = true; cur.station = false; cur.vals = d.vals; cur.show = d.show;   /* the cables, left to right (bank.js deal) */
    var mn = $('.cc-main'); mn.classList.add('gate'); mn.innerHTML = panelHtml(e); S.wire(); cues();
    var ws = document.querySelectorAll('.cr-job .cc-watch');
    if (e.kind === 'read') hands(ws[0], tot(e.h, e.m)); else if (e.kind === 'later') hands(ws[0], tot(e.sh, e.sm)); else if (e.kind === 'long') { hands(ws[0], tot(e.sh, e.sm)); hands(ws[1], tot(e.h, e.m)); }
    watch = null; R.sky.gate(cur.show, R.lv.boss && R.lv.jobs - R.done === 1); R.sky.resize(); pose('watch'); armed = true; R.tJob = Date.now();
    S.speak((cur.lead ? cur.lead + ' ' : '') + e.say.replace(/ Set the end\.| Turn the hands to the end time\./, ' What time does it end?').replace(/ Tap <, = or >\./, ''));
  }
  /* the job panel over the sky: the words, the watch or the amounts, and the ask in big letters; the answers are the plaques */
  function panelHtml(e) {
    var tool = '', ask = e.ask;
    if (e.kind === 'read') { tool = '<figure class="cc-wfig cr-w">' + face({ small: true, label: 'Rebbe\'s watch' }) + '</figure>'; ask = 'What time is it?'; }
    else if (e.kind === 'later') { tool = '<figure class="cc-wfig cr-w">' + face({ small: true, label: 'Start ' + B.T(e.sh, e.sm) }) + '<figcaption><b>Start</b> ' + B.T(e.sh, e.sm) + '</figcaption></figure>'; ask = B.T(e.sh, e.sm) + ' + ' + e.d + ' min = ?'; }
    else if (e.kind === 'long') { tool = [['Start', e.sh, e.sm], ['End', e.h, e.m]].map(function (x) { return '<figure class="cc-wfig cr-w sm"><figcaption><b>' + x[0] + '</b> ' + B.T(x[1], x[2]) + '</figcaption>' + face({ small: true, label: x[0] + ' ' + B.T(x[1], x[2]) }) + '</figure>'; }).join(''); ask = 'How many minutes?'; }
    else if (e.kind === 'cmp') { var x = B.U[e.u], mx = Math.max(e.a, e.b), bar = function (lab, n, cls) { return '<div class="cc-bar ' + cls + '"><span>' + esc(lab) + '</span><i style="--w:' + (100 * n / mx).toFixed(1) + '%"><b>' + B.fmt(n) + ' ' + esc(x[3]) + '</b></i></div>'; };
      tool = '<p class="cr-two"><b>' + esc(e.left) + (e.left.indexOf(x[3]) < 0 ? ' = ' + B.fmt(e.a) + ' ' + esc(x[3]) : '') + '</b><b>' + esc(e.right) + '</b></p>' + (e.u === 'lb' || e.u === 'kg' ? '<img class="cr-bal" src="/pics/cc-balance.webp" alt="A brass balance scale">' : ''); ask = e.left + ' ? ' + e.right; }
    else { var th = THING[e.u] || ['', '']; tool = th[0] ? '<img class="cr-thing" src="' + th[0] + '" alt="' + esc(th[1]) + '">' : ''; ask = e.ask.replace(/\.$/, ''); }
    var said = e.say.replace(/ Set the end\.| Turn the hands to the end time\./, ' What time does it end?').replace(/ Tap <, = or >\./, ' Which sign?');
    return '<section class="cr-job k-' + e.kind + '">' + S.say(esc(said)) + '<div class="cr-tool">' + tool + '</div><p class="cr-ask">' + esc(ask) + '</p>' +
      '<p class="cr-hint">' + (matchMedia('(max-width:760px)').matches ? 'Steer onto your answer\'s cable.' : 'Steer onto the cable with your answer. Go!') + '</p></section>';
  }
  /* a miss on the cables: the panel shows the right answer and its picture (the hop to the hour, the units table) */
  function gateRight() {
    var e = job(), p = $('.cr-job'); if (!p) return; p.classList.add('miss');
    var ans = /^(down|up|two)$/.test(e.kind) ? B.fmt(+e.ans) + ' ' + (e.unit || '') : e.kind === 'long' ? e.ans + ' minutes' : e.ans;
    p.insertAdjacentHTML('beforeend', '<p class="cr-right">' + (e.kind === 'cmp' ? B.fmt(e.a) + ' ' + e.ans + ' ' + B.fmt(e.b) : 'It is <b>' + esc(ans) + '</b>') + '</p>' + (e.kind === 'long' || /^(down|up|two)$/.test(e.kind) ? model(e) : ''));
    var ws = p.querySelectorAll('.cc-watch'); if (e.kind === 'later' && ws[0]) { var g = $('.cc-ghost', ws[0]); g.setAttribute('opacity', '1'); hands(ws[0], tot(e.h, e.m), 'ghost'); }
  }
  /* a station: the car docks and the job is done on its card */
  function skyCue() { var t = cur.surprise ? 'Station stop! The watch stopped.' : cur.step === 1 ? 'Station stop: change the units first.' : cur.kind === 'set' ? 'Station stop: set the watch.' : 'Station stop: turn the hands on.'; R.sky.say(t, null, 2000); }
  function skyCheer(first) {
    K.sound('game-sfx-crystal', 0.6); K.music.level(S.streak); pose('yes');
    if (S.streak && S.streak % 3 === 0) { pose('cheer'); bubble(pickLine(S.streak === 9 ? 'nine' : S.streak === 6 ? 'six' : S.streak === 3 ? 'three' : 'more')); K.sound('game-sfx-sparkle', 0.5); }
    else if (first) R.sky.say(['Right cable!', 'Clack! Switch set.', 'That\'s the one!', 'Smooth ride!', 'Spot on!'][R.done % 5], true, 900);
  }
  /* between two stops of a lesson's trip: the car has come in at the station; on to the next stop's own line */
  function skyNextStop(n) {
    var from = R.lv, d = document.createElement('div'); d.className = 'cc-move';
    d.innerHTML = '<img src="' + P[n.place][0] + '" alt="' + esc(P[n.place][1]) + '" style="object-position:' + P[n.place][2] + '"><div class="cc-mwalk"><img src="' + WALK + '" alt="The bunk walks to the next cable car"></div><div class="cc-mbox">' + keep(from, 'big') + '<p>' + esc(from.name) + ': done! A keepsake for your bag.</p><h2>Next line: ' + esc(n.name) + '</h2><button type="button" class="st-go">Ride on</button></div>';
    document.body.appendChild(d); K.sound('game-sfx-step', 0.5);
    d.querySelector('.st-go').onclick = function () { d.remove(); R.pi++; R.lv = n; R.done = 0; R.slips = {}; R.rush = false; R.stopMiss = 0; R.visited = false; R.arriving = false; screen(); K.music.play(n.boss ? 'game-music-boss' : 'game-music-play'); S.banner('<b>' + esc(n.name) + '</b>'); setTimeout(next, 700); };
  }
  /* ---------- the end of a stop, of a run ---------- */
  function stars(trip) { var m = trip ? R.misses : (R.stopMiss || 0); return m === 0 ? 3 : m <= 2 ? 2 : 1; }   /* rev5: a stop's stars count its own misses; the end card the trip's */
  var VISIT = { farm: 'A farmer at the stand needs help.', fair: 'A man at the booth needs help.', beach: 'A man on the beach needs help.', light: 'The lighthouse keeper needs help.', dock: 'A man on the dock needs help.' };
  function stopDone() {
    var l = R.lv, s = stars(); R.t0stars = R.t0stars == null ? starsAll() : R.t0stars; if (s === 3 && STARS[l.id] !== 3) R.newExpress = l.name; if (!STARS[l.id]) (R.cards = R.cards || []).push(l.id);   /* G-CABLE: a new postcard from this stop */
    STARS[l.id] = Math.max(STARS[l.id] || 0, s); try { localStorage.setItem('cc-stars', JSON.stringify(STARS)); } catch (e) {}
    K.sound('game-jingle-chapter', 0.6); pose('cheer');
    if (R.pi + 1 < R.path.length) {   /* on to the next stop of the lesson's trip */
      if (R.skyOn) return skyNextStop(R.path[R.pi + 1]);
      ride(R.path[R.pi + 1]);
      return;
    }
    skyStop();
    var last = R.lv, line = last.boss ? 'We made the last cable car home!' : 'Right on time. Well done!';
    K.music.play(null); K.sound('game-jingle-summit', 0.6);
    var pp = P[last.place];
    K.payoff({ bg: last.boss ? '/pics/cc-open-3.webp' : pp[0], alt: last.boss ? 'The last red cable car glows at the top station at dusk' : pp[1], line: line, stars: s, go: 'Next', onDone: endCard,
      who: [{ pic: CHEER, alt: 'Yossi, Shloimy and Baruch jump and cheer', side: 'left' }, { pic: REBBE.cheer[0], alt: REBBE.cheer[1], side: 'right' }] });
  }
  function endCard() {
    var s = stars(true), l = R.lv, nxt = B.levels[l.n + 1], t1 = starsAll(), got = UPG.filter(function (u) { return R.t0stars < u.at && t1 >= u.at; });
    var unlock = (got.length ? '<p class="cc-unlock">New for your car: <b>' + esc(got.map(function (u) { return u.name; }).join(', ')) + '</b>. ' + esc(got[0].does) + '</p>' : '') + (R.newExpress && !FROM ? '<p class="cc-unlock">\u26a1 Express line open: <b>' + esc(R.newExpress) + '</b></p>' : '');
    ui().innerHTML = '<div class="cc-root">' + bgHtml(l) + '<main class="cc-end st-card"><h1>' + esc(R.path.length > 1 ? 'The trip is on time!' : l.name + ': done!') + '</h1>' + S.finish(s) + cardsHtml(R.path, R.cards || []) + '<div class="cc-keeps" aria-label="Keepsakes from this trip">' + R.path.map(function (x) { return keep(x, (R.cards || []).indexOf(x.id) >= 0 ? 'new' : ''); }).join('') + '</div>' + unlock +
      '<p class="cc-endgo">' + (FROM ? '<button type="button" class="st-go" id="go">Back to the lesson</button>' : '<button type="button" class="st-go" id="go">' + (nxt && open(nxt) ? 'Next stop: ' + esc(nxt.name) : 'The map') + '</button>') +
      '<button type="button" class="cc-again" id="again">Play again</button></p></main></div>';
    $('#go').onclick = function () { if (FROM) return backToLesson(); if (nxt && open(nxt)) startRun([nxt]); else map(); };
    $('#again').onclick = function () { startRun(R.path, 0); };
  }
  function backToLesson() { try { K.hush(); } catch (e) {} K.music.stop(); window.parent.postMessage('half-done', location.origin); }

  /* ---------- the map (played on its own): the trip's stops, stars, the next stop ---------- */
  function open(l) { if (!l) return false; if (/^(T1|U1|U3)$/.test(l.id)) return true; if (l.boss) return !!(STARS.T3 && STARS.U2); var p = B.levels[l.n - 1]; return !!STARS[p.id]; }
  function map() {
    K.music.play('game-music-play'); var nextL = B.levels.filter(function (l) { return open(l) && !STARS[l.id]; })[0] || B.levels[0];
    ui().innerHTML = '<div class="cc-root cc-maproot">' + bgHtml({ place: 'home' }) + '<header class="cc-top cc-title"><h1>The Last Cable Car</h1><p>Keep the trip on time. The last car home leaves at 6:45.</p>' + bagHtml() + '</header>' +
      '<main class="cc-map">' + B.levels.map(function (l) { var p = P[l.place], o = open(l), s = STARS[l.id] || 0;
        return '<button type="button" class="cc-stop' + (o ? '' : ' locked') + (l === nextL ? ' next' : '') + '" data-lv="' + l.id + '"' + (o ? '' : ' disabled') + '><i style="background-image:url(' + p[0] + ');background-position:' + p[2] + '"></i><b>' + esc(l.name) + '</b>' + (s ? keep(l, 'mini') : '') + '<small>' + esc(l.does) + '</small><span class="cc-st">' + [1, 2, 3].map(function (k) { return '<em class="' + (k <= s ? 'on' : '') + '">★</em>'; }).join('') + '</span></button>'; }).join('') +
      '</main><footer class="cc-mapgo"><button type="button" class="cc-again" id="story">Watch the story</button><button type="button" class="st-go" id="start">Start: ' + esc(nextL.name) + '</button></footer></div>';
    document.querySelectorAll('.cc-stop').forEach(function (b) { b.onclick = function () { EXPRESS = false; startRun([B.level(b.dataset.lv)]); }; });
    /* the Sky Line: the car's upgrades (earned with stars) and the Express lines (a stop with 3 stars), one row under the title */
    if (window.CCRUN) { var t = starsAll(), xs = B.levels.filter(function (l) { return STARS[l.id] === 3; });
      $('.cc-title').insertAdjacentHTML('beforeend', '<div class="cc-upg" aria-label="Your cable car">' + UPG.map(function (u) { var on = t >= u.at;
        return '<span class="' + (on ? 'on' : '') + '" title="' + esc(u.does) + '">' + (on ? '\u2714 ' : '') + esc(u.name) + (on ? '' : ' <small>' + u.at + '\u2605</small>') + '</span>'; }).join('') +
        xs.map(function (l) { return '<button type="button" class="cc-express" data-lv="' + l.id + '">\u26a1 Express: ' + esc(l.name) + '</button>'; }).join('') + '</div>');
      document.querySelectorAll('.cc-express').forEach(function (b) { b.onclick = function () { EXPRESS = true; startRun([B.level(b.dataset.lv)]); }; }); }
    $('#start').onclick = function () { EXPRESS = false; startRun([nextL]); };
    $('#story').onclick = function () { story(map); };
  }
  function story(done) {
    K.opening({ title: 'The Last Cable Car', music: 'game-music-play', scenes: [
      { bg: '/pics/cc-open-1.webp', alt: 'Morning at the cable car station: Rebbe Adler counts the three boys as they climb into the red car', phone: 62, line: 'Our bunk\'s big trip! Up the mountain by cable car.' },
      { bg: '/pics/cc-open-2.webp', alt: 'By the lake, Rebbe Adler hands his pocket watch to Yossi', phone: 62, line: 'You carry Rebbe\'s watch. You keep the trip on time.' },
      { bg: '/pics/cc-open-3.webp', alt: 'The top station at dusk, the last red cable car glowing at the platform', phone: 72, line: 'The last cable car home leaves at 6:45!' }],
      onDone: function () { try { localStorage.setItem('cc-seen', '1'); } catch (e) {} seen = true; done(); } });
  }

  /* ---------- start ---------- */
  function boot() {
    var code = Q.get('skill') || '', named = (Q.get('lv') || '').split(',').map(function (x) { return B.level(x.trim()); }).filter(Boolean), rung = code ? B.rung(code) : [];
    var path = named.length ? named : rung.length ? [rung[0]] : null;
    if (path) { S.mount({ key: 'cable-car' }); ui().innerHTML = '<div class="cc-root">' + bgHtml(path[0]) + '<main class="cc-start st-card"><h1>' + esc(path[0].name) + '</h1><p>' + esc(path[0].does) + '</p><button type="button" class="st-go" id="go">Start</button></main></div>';
      /* rev2 1: a boy who comes from a lesson sees the story once too (it has Skip) */
      $('#go').onclick = function () { if (seen) startRun(path, 0); else story(function () { startRun(path, 0); }); }; return; }
    S.mount({ key: 'cable-car' });
    ui().innerHTML = '<div class="cc-root">' + bgHtml({ place: 'home' }) + '<main class="cc-start st-card"><h1>The Last Cable Car</h1><p>Keep the trip on time.</p><button type="button" class="st-go" id="go">Start</button></main></div>';
    $('#go').onclick = function () { if (seen) map(); else story(map); };
  }
  window.__cable = {
    state: function () { return { R: R && { lv: R.lv.id, done: R.done, jobs: R.lv.jobs, misses: R.misses, taught: R.taught, path: R.path.map(function (l) { return l.id; }), pi: R.pi }, cur: cur, armed: armed, seq: seq,
      end: !!$('.cc-end'), move: !!$('.cc-move'), ride: !!(R && R.ride), step: cur && cur.step, teach: !!$('.cc-teach'), miss: !!$('.gk-miss'), payoff: !!$('.gk-pay') }; },
    /* a test plays like a boy: the watch is turned to { h, m }, a number is typed, a sign is tapped */
    send: function (v) { if (!armed) return false;
      if (cur.kind === 'set' || cur.kind === 'later') { watch.total = tot(v.h, v.m); hands(watch.svg, watch.total); $('#cc-go').click(); }
      else if (cur.kind === 'cmp' && cur.step !== 1) { var b = document.querySelector('.cc-sign[data-s="' + v + '"]'); if (b) b.click(); }
      else { typed = String(v).replace(/[^0-9]/g, ''); showTyped(); $('#cc-go').click(); } return true; },
    sky: function () { return R && R.sky ? R.sky.state() : null; },
    meter: function () { return R && R.sky ? R.sky.meter() : null; },
    drive: function (t) { if (R && R.sky) R.sky.drive(t); },
    lane: function () { if (!cur || !cur.gate) return -1; var e = job(); for (var i = 0; i < 3; i++) if (B.judge(e, B.val(e, cur.vals[i])).ok) return i; return -1; },
    right: function () { var e = job(); return e && (e.kind === 'set' || e.kind === 'later' ? { h: e.h, m: e.m } : e.kind === 'read' ? e.ans.replace(':', '') : e.ans); },
    B: B
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
