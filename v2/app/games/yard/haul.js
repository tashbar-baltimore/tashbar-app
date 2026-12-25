/* v2/app/games/yard/haul.js: THE HAUL (seat G-YARD, MONDAY 2026-12-22 "GAME LOOP FIRST": "a real normal racing game, not a quiz with
   effects"). After every third order the yard sends him out with a load: HE DRIVES the mule wagon up the quarry road himself.
     - He steers across 3 lanes (Up/Down or W/S, a tap on a lane, a swipe) and HOPS (Space, swipe up, or the Hop button) over low stones.
       Nothing drives for him: leave the wagon alone and the mule walks into the goat.
     - The road changes every haul: a goat standing in a lane (too tall to hop: steer round it), stones on the road (hop or steer), a goat
       that wanders across, stones rolling down on the hill hauls, apples the mule loves (each one a short trot), more and faster as the
       run goes on. His own best haul rides beside him as a faint wagon he can pass.
     - THE SKILL IS THE ROUTE (MONDAY "fit the skill into the choices: the route, the lane, the boost"): the wagon carries a load of
       blocks, beams and slabs, shown big on the "Your load" card the whole way. At the end the road splits to three building sites,
       each sign with the number it needs (the near misses boys really make: 34 and 43, 14 and 4, 7 and 8). The mule stops at the fork
       and waits as long as he needs: no clock while he counts. He steers to the site that needs his load and says Go. The right site:
       the load is delivered. A wrong site: the builder there shakes his head, he goes round and tries again; a second miss shows the
       answer on the card and lights the right sign.
     - First-try orders before the haul, and every 3 apples on the road, put a TROT in his bag (Games 2.0, HoS Dec 23 2:33 PM: "turbo or any
       speed reward is banked and fired by him, never automatic"): he fires it himself (the Trot button, the right arrow or D, a swipe right)
       when the road is clear; the mule trots for a few seconds. A trot he keeps rides to his next haul. A clean, fast set of three opens the quarry shortcut.
     - Humor and harmless danger: the goat bleats and trots off after a bump, a stone bounces away, the mule's ears flick on a near
       miss. Never a word about his answers while he drives.
     - Calm / reduced motion: a slower road, fewer things on it, no shake and no sparks; the steering stays.
   Shared kit: the lane slide, lean and hop are GFX.steer, the frame meter GFX.meter (v2/app/stage/gfx-kit.js), loaded when the page
   can; a small copy of the same two keeps the haul going if it cannot. One canvas over the yard; the 3D yard rests while he drives.
   Pictures only from the library (RULES 17: code adds only movement, light and sparks):
   /pics/game-e5-mule.webp /pics/game-e5-wagon-side.webp /pics/game-e5-quarry.webp /pics/game-far-goldencity-2b.webp /pics/kabc-pic-goat.webp
   /pics/game-sky-rocks.webp /pics/kabc-pic-apple.webp /pics/game-e5-house-new.webp /pics/game-tex-cobble.webp /pics/game-tex-planks.webp /pics/game-tex-dressed-stone.webp
   Sounds: /sounds/sfx-bump-1.mp3 /sounds/sfx-jump-1.mp3 /sounds/sfx-pop-2.mp3 /sounds/sfx-whoosh.mp3 /sounds/sfx-animal-goats.mp3
   /sounds/sfx-animal-horse.mp3 /sounds/sfx-bell-1.mp3 /sounds/sfx-wrong-1.mp3
   Used by game.js through window.YDHAUL.run(o, done); v2/tests/yard-haul.js checks steering, the fork and the frame rate. */
(function () {
  var PIC = { mule: '/pics/game-e5-mule.webp', wagon: '/pics/game-e5-wagon-side.webp', bg: '/pics/game-e5-quarry.webp', far: '/pics/game-far-goldencity-2b.webp',
    goat: '/pics/kabc-pic-goat.webp', rocks: '/pics/game-sky-rocks.webp', apple: '/pics/kabc-pic-apple.webp', house: '/pics/game-e5-house-new.webp',
    cobble: '/pics/game-tex-cobble.webp', planks: '/pics/game-tex-planks.webp', curb: '/pics/game-tex-dressed-stone.webp' };
  var IMG = {}; function preload() { if (IMG.mule) return; Object.keys(PIC).forEach(function (k) { var i = new Image(); i.src = PIC[k]; IMG[k] = i; }); }
  var K = function () { return window.GKIT; };
  function still() { var k = K(); return !!(k && k.still && k.still()) || document.documentElement.classList.contains('gk-still') || !!(window.STAGE && window.STAGE.calm && window.STAGE.calm()); }
  function snd(n, v) { var k = K(); if (k && k.sound) k.sound(n, v); }
  function speak(t) { try { if (window.STAGE && window.STAGE.speak) window.STAGE.speak(t); } catch (e) {} }
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };

  var GFX = null;
  try { import('../../stage/gfx-kit.js').then(function (m) { GFX = m; }).catch(function () {}); } catch (e) {}
  function steer0(o) { var S = { lanes: o.lanes, lane: o.lane, x: o.lanes[o.lane], y: 0, vy: 0, air: false, lean: 0, locked: false };
    S.left = function () { if (S.lane > 0) { S.lane--; return true; } return false; };
    S.right = function () { if (S.lane < S.lanes.length - 1) { S.lane++; return true; } return false; };
    S.to = function (l) { S.lane = clamp(l | 0, 0, S.lanes.length - 1); };
    S.jump = function (v) { if (S.air) return false; S.vy = v || o.jumpV; S.air = true; return true; };
    S.tick = function (dt) { var dx = S.lanes[S.lane] - S.x; S.x += dx * (1 - Math.exp(-(o.slide || 11) * dt)); S.lean += (clamp(dx, -1, 1) - S.lean) * (1 - Math.exp(-10 * dt));
      if (S.air) { S.y += S.vy * dt; S.vy -= (o.gravity || 24) * dt; if (S.y <= 0) { var f = -S.vy; S.y = 0; S.vy = 0; S.air = false; if (o.onLand) o.onLand(f); } } return S; };
    return S; }
  function meter0() { var M = { frames: 0, fps: 60, slow: 0, worst: 0, gaps: 0, last: 0, hist: [] };
    M.tick = function (now) { if (M.last) { var ms = now - M.last; if (ms > 250) { M.gaps++; M.last = now; return 0; } M.frames++; M.hist.push(ms); if (M.hist.length > 120) M.hist.shift();
        if (ms > 34) M.slow++; if (ms > M.worst) M.worst = ms; M.fps = Math.round(1000 * M.hist.length / M.hist.reduce(function (a, b) { return a + b; }, 0)); }
      var dt = M.last ? Math.min(0.05, (now - M.last) / 1000) : 1 / 60; M.last = now; return dt; };
    M.report = function () { return { fps: M.fps, frames: M.frames, slowFrames: M.slow, worstMs: Math.round(M.worst), gaps: M.gaps }; };
    return M; }

  var D = window.YDHAUL = { log: [], stats: { hauls: 0, steers: 0, hops: 0, bumps: 0, near: 0, apples: 0, ghostPassed: 0, shortcuts: 0, boosts: 0, forkRight: 0, forkWrong: 0, forkFirst: 0, forkLanes: [0, 0, 0] },
    running: false, fps: [], legs: [], state: null, preload: preload };
  function note(e) { D.log.push(e); if (D.log.length > 400) D.log.shift(); }
  D.reset = function () { D.log = []; D.fps = []; D.legs = []; Object.keys(D.stats).forEach(function (k) { D.stats[k] = k === 'forkLanes' ? [0, 0, 0] : 0; }); };

  /* ---------- the load and the three sites (pure: the test calls it) ---------- */
  /* range: the biggest number the level works with (10, 20, 99, 999). Returns { n, picks: [3 numbers, shuffled fairly] } */
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  D.deal = function (range, last) {
    var n, lo, hi, near = [], tries = 0;
    if (range <= 10) { lo = 1; hi = 10; } else if (range <= 20) { lo = 11; hi = 20; } else if (range <= 99) { lo = 12; hi = 99; } else { lo = 102; hi = 999; }
    var want = ri(0, 2), redeal = 0;   /* its rank among the three signs is chosen first; a load that cannot give that rank (20 is always the biggest) is dealt again */
    for (;;) { tries = 0;
    do { n = ri(lo, hi); tries++; } while ((n === last || (range > 20 && range <= 99 && n % 10 === 0)) && tries < 40);   /* never the same load twice; 2-digit loads have ones (so 34/43 is a real choice) */
    var inR = function (x) { return x >= (range <= 10 ? 1 : range <= 20 ? 1 : 10) && x <= (range <= 10 ? 10 : range <= 20 ? 20 : range <= 99 ? 99 : 999) && x !== n; };
    if (range <= 10) { near = shuffle([n - 1, n + 1]).concat(shuffle([n - 2, n + 2])); }
    else if (range <= 20) { near = [n - 10].concat(shuffle([n - 1, n + 1]), shuffle([n + 2, n - 2])); }   /* 14 and 4: the beam forgotten */
    else if (range <= 99) { var t = Math.floor(n / 10), o = n % 10, rev = o * 10 + t; near = (o && o !== t ? [rev] : []).concat(shuffle([n + 10, n - 10]), shuffle([n + 1, n - 1])); }   /* 34 and 43 */
    else { var h = Math.floor(n / 100), tt = Math.floor(n / 10) % 10, oo = n % 10; near = (tt !== oo ? [h * 100 + oo * 10 + tt] : []).concat(tt !== h && tt ? [tt * 100 + h * 10 + oo] : [], shuffle([n + 100, n - 100]), shuffle([n + 10, n - 10])); }
    /* the right number is not always the middle one in size (a guess at the middle number must not pass): pick its rank first, then a pair of near misses that gives it */
    if (range <= 10) near = near.concat([n - 3, n + 3]);
    var pool = []; near.forEach(function (x) { if (inR(x) && pool.indexOf(x) < 0) pool.push(x); });
    var pairs = [];
    for (var i = 0; i < pool.length; i++) for (var j = i + 1; j < pool.length; j++) { var p3 = [n, pool[i], pool[j]], rank = p3.filter(function (x) { return x < n; }).length; pairs.push({ p: p3, rank: rank, pri: i + j }); }
    if (++redeal > 30 || pairs.some(function (pp) { return pp.rank === want; })) break; }
    pairs = shuffle(pairs).sort(function (a, b) { return (a.rank === want ? 0 : 100) + a.pri - ((b.rank === want ? 0 : 100) + b.pri); });
    var picks = pairs.length ? pairs[0].p : [n];
    while (picks.length < 3) { var x = ri(lo, hi); if (picks.indexOf(x) < 0) picks.push(x); }
    return { n: n, picks: shuffle(picks) };
  };

  /* the load as the yard shows it (RULES 15 colours: slab red, beam blue, block yellow), no number on it: he counts the pieces.
     Blocks stand in rows of 5 (easy to count for the youngest); beams stand up; slabs are 10 x 10. A tight viewBox, so it scales. */
  D.loadSvg = function (n) {
    var h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10, u = 10, g = 1.4, x = 0, s = '', H = 10 * u, big = n <= 20 && !h;
    var U = big ? 16 : u;   /* the youngest: bigger blocks */
    function sq(x0, y0, w, hh, c, e) { return '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + hh + '" rx="1.5" fill="' + c + '" stroke="' + e + '" stroke-width="1.2"/>'; }
    /* slabs fan out like the yard's (each one's edge shows, 18 apart), so a big load stays narrow and its beams and blocks stay big enough to count (rev1 MUST) */
    for (var i = 0; i < h; i++) { var sx0 = x + i * 18; s += '<g>'; if (i < h - 1) s += '<rect x="' + sx0 + '" y="0" width="' + (10 * u - g) + '" height="' + (10 * u - g) + '" fill="' + (i % 2 ? '#d4523c' : '#c8432f') + '"/>';   /* the slabs behind: solid, each edge bold */
      else for (var r = 0; r < 10; r++) for (var c = 0; c < 10; c++) s += sq(sx0 + c * u, r * u, u - g, u - g, '#c8432f', '#7a2416');
      s += '<rect x="' + sx0 + '" y="0" width="' + (10 * u - g) + '" height="' + (10 * u - g) + '" fill="none" stroke="#3d0d04" stroke-width="3.2"/></g>'; }
    if (h) x += (h - 1) * 18 + 10 * u + 8;
    if (h && (t || o)) x += 6;
    for (i = 0; i < t; i++) { for (r = 0; r < 10; r++) s += sq(x, r * (big ? U : u), (big ? U : u) - g, (big ? U : u) - g, '#2f6ea8', '#173f66'); x += (big ? U : u) + 7; }
    if (t && o) x += 8;
    var HH = big ? 10 * U : H, cols = Math.ceil(o / 5);
    for (i = 0; i < o; i++) { var col = Math.floor(i / 5), row = i % 5; s += sq(x + col * (U + 5), HH - (row + 1) * (U + 3) + 3, U - g, U - g, '#f2b632', '#9a6a08'); }
    x += cols * (U + 5);
    var W = Math.max(x, U * 2);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ' + (W + 8) + ' ' + (HH + 8) + '" width="' + (W + 8) * 2 + '" height="' + (HH + 8) * 2 + '">' + s + '</svg>';
  };

  /* ---------- what is on the road ---------- */
  /* lanes 0 (far side) .. 2 (near side). Things never block all three lanes at once. kind: goat (tall), rock (low), apple */
  function deal(o, L) {
    var T = [], k = o.k, n = 0, x = 16, gap = Math.max(9, 14 - k * 0.7), calm = o.calm, hill = o.kind === 'hill', wander = o.kind === 'goats';
    var last = '', lastLane = -1;
    while (x < L - 8) {
      var kind = Math.random() < (wander ? 0.6 : 0.42) ? 'goat' : 'rock'; if (kind === last && Math.random() < 0.5) kind = kind === 'goat' ? 'rock' : 'goat'; last = kind;
      var lane; if (!calm && (n === 0 || (lastLane !== 1 && Math.random() < 0.5))) lane = 1;   /* the middle lane he starts in: a boy who never steers meets about half of them (review: more at stake) */
      else do { lane = (Math.random() * 3) | 0; } while (lane === lastLane && Math.random() < 0.7); lastLane = lane;
      if (!calm || n % 2 === 0) {
        if (kind === 'goat') T.push({ kind: 'goat', x: x, lane: lane, ly: lane, w: 1.4, tall: true, dir: wander && n % 2 ? (lane === 2 ? -1 : 1) : 0, walk: 0.45 });
        else T.push({ kind: 'rock', x: x + (hill ? 6 : 0), lane: lane, ly: lane, w: 1.0, roll: hill ? 2.5 + Math.min(3, k * 0.4) : 0, r: (Math.random() * 3) | 0 });
        if (Math.random() < 0.75) { var al = (lane + 1 + ((Math.random() * 2) | 0)) % 3, ax = x - 2 + Math.random() * 3;   /* apples in another lane: a real choice */
          for (var a = 0; a < 3; a++) T.push({ kind: 'apple', x: ax + a * 1.3, lane: al, ly: al, w: 0.8, low: true }); }
      }
      n++; x += gap + Math.random() * 4;
    }
    return T;
  }

  /* ---------- the canvas and its buttons ---------- */
  var cv = null, cx = null, trotBtn = null, hopBtn = null, goBtn = null, hint = null, card = null, root = null;
  function mount() {
    if (cv && cv.isConnected) return;
    root = document.createElement('div'); root.className = 'yh-root'; document.body.appendChild(root);
    cv = document.createElement('canvas'); cv.className = 'yh-cv'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'He drives the mule wagon up the quarry road. Steer with the up and down arrow keys or tap a lane.');
    cx = cv.getContext('2d'); root.appendChild(cv);
    card = document.createElement('div'); card.className = 'yh-load'; root.appendChild(card);
    hint = document.createElement('div'); hint.className = 'yh-hint'; hint.setAttribute('aria-live', 'polite'); root.appendChild(hint);
    hopBtn = document.createElement('button'); hopBtn.className = 'yh-hop'; hopBtn.type = 'button'; hopBtn.textContent = 'Hop'; hopBtn.setAttribute('aria-label', 'Hop over the stone'); root.appendChild(hopBtn);
    trotBtn = document.createElement('button'); trotBtn.className = 'yh-trot'; trotBtn.type = 'button'; trotBtn.hidden = true; root.appendChild(trotBtn);
    goBtn = document.createElement('button'); goBtn.className = 'st-go yh-go'; goBtn.type = 'button'; goBtn.textContent = 'Go!'; goBtn.hidden = true; root.appendChild(goBtn);
  }
  var RES = 1;
  function size() { var r = cv.getBoundingClientRect(), w = Math.max(200, Math.round(r.width * RES)), h = Math.max(150, Math.round(r.height * RES));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return { w: w, h: h, k: RES }; }

  /* ---------- one haul ----------
     o: { k (haul number), range (the level's biggest number; 0: no fork), boost 0|1|2, short, ghost (his best seconds) , kind 'road'|'hill'|'goats',
          first (show how to steer), sites [3 names], last (the load before), speed (test speed-up), robot (test: steers and answers by itself: 'right'|'wrong') }
     done({ secs, bumps, apples, near, fork: { n, tries, right }, ghostPassed }) */
  /* Pause (game.js): the road, the mule, the stones and every next step wait; he comes back to the same spot */
  D.paused = false; var held = [];
  function later(f, ms) { return setTimeout(function g() { if (D.paused) held.push(g); else f(); }, ms); }
  D.pause = function (on) { D.paused = !!on; if (!D.paused) held.splice(0).forEach(function (f) { f(); }); };
  D.run = function (o, done) {
    preload(); mount(); var calm = still(); o.calm = calm;
    var SPEED = o.speed || 1, phone = innerHeight > innerWidth * 1.1;
    var L = o.short ? 40 : 66, v0 = (phone ? 0.85 : 1) * 8.5 * (1 + 0.04 * Math.min(8, o.k)) * (o.kind === 'hill' ? 1.12 : 1) * (calm ? 0.8 : 1);
    var boost = 1, trots = Math.min(3, o.boost || 0), trot = 0, TROT_S = 2.6, appleBag = 0;   /* nothing speeds him up by itself: a trot waits in his bag until he fires it */
    var things = deal(o, L), me = 0, spd = v0 * boost * 0.4, slow = 0, burst = 0, t = 0, shake = 0, phase = 'drive', stopAt = L + 2.5, forkX = L + (phone ? 6.8 : 9);
    function signX(j) { return forkX + (2 - j) * (innerHeight > innerWidth * 1.1 ? 1.6 : 3.4); }   /* the far site a little farther on: each sign stands by its own lane (a phone: closer, so all three show) */
    var deal1 = o.range ? D.deal(o.range, o.last) : null, fork = deal1 ? { n: deal1.n, picks: deal1.picks, tries: 0, gone: [], glow: false, right: false } : null;
    var S = (GFX && GFX.steer ? GFX.steer : steer0)({ lanes: [0, 1, 2], lane: 1, slide: 12, jumpV: 7.2, gravity: 26, onLand: function () { snd('sfx-pop-2', 0.25); } });
    var M = (GFX && GFX.meter ? GFX.meter : meter0)();
    var driveSecs = 0, sparks = [], words = [], stats = { bumps: 0, apples: 0, near: 0 }, ghost = o.ghost || 0, ghostWas = null, ghostPassed = false, finished = false, roll = null;
    D.running = true; D.stats.hauls++; if (o.short) { D.stats.shortcuts++; note('shortcut'); } if (o.boost) { D.stats.boosts++; note('boost' + o.boost); }
    document.body.classList.add('yh-on'); root.classList.remove('out'); root.hidden = false; hopBtn.hidden = false; goBtn.hidden = true;
    /* the load card: the pieces, no number (he counts them) */
    var svg = fork ? D.loadSvg(fork.n) : '';
    var loadImg = null; if (svg) { loadImg = new Image(); loadImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }
    card.innerHTML = fork ? '<small>Your load</small>' + svg.replace('<svg', '<svg class="yh-svg" aria-hidden="true"') + '<b class="yh-num" hidden></b>' : '<small>Your load</small><span class="yh-stones">Gate stones</span>';
    card.classList.remove('yh-count'); card.hidden = false;
    var touch = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
    var line = o.short ? 'The quarry shortcut!' : trots ? (trots === 1 ? 'You have a trot!' : 'You have ' + trots + ' trots!') + (touch ? ' Tap Trot when the road is clear.' : ' Press → when the road is clear.') : o.kind === 'hill' ? 'Down the hill! Stones are rolling!' : o.kind === 'goats' ? 'The goats are out!' : '';
    function tell(html, ms) { hint.innerHTML = html; hint.classList.toggle('on', !!html); clearTimeout(hint._t); if (ms) hint._t = later(function () { hint.classList.remove('on'); }, ms / SPEED); }
    tell(o.first ? (touch ? '<b>Drive the wagon!</b> Tap a lane to steer. Tap Hop over stones.' + (trots ? ' Tap Trot to go fast.' : '') : '<b>Drive the wagon!</b> ↑ ↓ to steer. Space to hop over stones.' + (trots ? ' → to trot.' : '')) : line ? '<b>' + line + '</b>' : '', o.first ? 4200 : 2600);
    speak(o.first ? 'Drive the wagon! Steer around the goats. Hop over the stones.' + (trots ? ' You have a trot. Use it when the road is clear.' : '') : line);
    if (o.short) snd('sfx-whoosh', 0.45); trotShow();
    D.state = { phase: phase, lane: S.lane, me: 0, L: L, fork: fork && { picks: fork.picks.slice(), gone: [], n: undefined } };

    /* ---------- his controls ---------- */
    function steerTo(l) { if (finished || phase === 'roll' || phase === 'done') return; if (l !== S.lane && l >= 0 && l <= 2) { if (fork && fork.gone.indexOf(l) >= 0 && phase === 'fork') { tell('That site is done. Pick another.', 1500); return; } S.to(l); D.stats.steers++; note('steer'); } }
    function up() { steerTo(S.lane - 1); }
    function down() { steerTo(S.lane + 1); }
    function hop() { if (phase !== 'drive') return; if (S.jump()) { D.stats.hops++; note('hop'); snd('sfx-jump-1', 0.35); } }
    function fire() { if (phase !== 'drive' || trot > 0 || !trots || finished) return; trots--; trot = TROT_S; D.stats.trots = (D.stats.trots || 0) + 1; note('trot');
      snd('sfx-whoosh', 0.5); snd('sfx-animal-horse', 0.25); var g = geo(); say(trots ? 'Trot! (' + trots + ' left)' : 'Trot!', g.px + g.ppm * 2.4, laneY(g, S.x) - g.hS * 1.75, true); if (!calm) spark(g.px - g.ppm * 0.6, laneY(g, S.x) - g.hS * 0.25, 12, '255,214,90'); trotShow(); }
    function trotShow() { trotBtn.hidden = !trots || phase !== 'drive'; trotBtn.disabled = trot > 0; trotBtn.innerHTML = 'Trot!<small>' + trots + '</small>'; trotBtn.setAttribute('aria-label', 'Trot: ' + trots + ' in your bag'); }
    function go() { if (phase !== 'fork') return; if (fork.gone.indexOf(S.lane) >= 0) return; phase = 'roll'; roll = { lane: S.lane, t: 0, from: me }; goBtn.hidden = true; note('go-' + S.lane); }
    function key(e) { if (finished || D.paused || e.ctrlKey || e.metaKey || e.altKey) return; var k = e.key;
      if (k === 'ArrowUp' || k === 'w' || k === 'W') { up(); e.preventDefault(); }
      else if (k === 'ArrowDown' || k === 's' || k === 'S') { down(); e.preventDefault(); }
      else if (k === 'ArrowRight' || k === 'd' || k === 'D' || k === 't' || k === 'T') { if (phase === 'fork') go(); else fire(); e.preventDefault(); }   /* → fires a trot from his bag (at the fork it is Go) */
      else if (k === ' ' || k === 'Enter') { if (e.target && e.target.tagName === 'BUTTON') return;   /* Space on a focused button presses that button */
        if (phase === 'fork') go(); else hop(); e.preventDefault(); } }
    var px0 = 0, py0 = 0;
    function pdown(e) { px0 = e.clientX; py0 = e.clientY; }
    function pup(e) { if (D.paused) return; var dy = e.clientY - py0, dx = e.clientX - px0;
      if (dy < -40 && Math.abs(dy) > Math.abs(dx)) return phase === 'fork' ? go() : hop();   /* a swipe up hops (or goes, at the fork) */
      if (dx > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) return phase === 'fork' ? go() : fire();   /* a swipe right: trot */
      if (Math.abs(dy) > 40) return dy > 0 ? down() : up();
      var r = cv.getBoundingClientRect(), fy = (e.clientY - r.top) / r.height, best = 0, bd = 9;   /* a tap on a lane (or its sign) goes to that lane */
      for (var i = 0; i < 3; i++) { var d = Math.abs(fy - LY[i]); if (d < bd) { bd = d; best = i; } }
      if (phase === 'fork') { var g = geo(); for (var j = 0; j < 3; j++) { var sx = g.px + (signX(j) - me) * g.ppm, sy = laneY(g, j) - g.hS * 0.55; if (Math.abs(e.clientX - r.left - sx / g.k) < g.hS * 0.7 / g.k && Math.abs(e.clientY - r.top - sy / g.k) < g.hS * 0.45 / g.k) best = j; } }
      else if (fy < LY[0] - 0.14) return;
      steerTo(best); }
    addEventListener('keydown', key); cv.addEventListener('pointerdown', pdown); cv.addEventListener('pointerup', pup);
    hopBtn.onclick = function () { hop(); hopBtn.blur(); }; goBtn.onclick = function () { go(); }; trotBtn.onclick = function () { fire(); trotBtn.blur(); };

    /* ---------- the world on the screen ---------- */
    var LY = [0.6, 0.73, 0.87], LS = [0.82, 0.92, 1.04];
    function geo() { var z = size(), portrait = z.h > z.w * 1.1;
      LY = portrait ? [0.6, 0.7, 0.81] : [0.66, 0.78, 0.91];
      var hS = Math.min(z.h * (portrait ? 0.12 : 0.22), z.w * 0.22), view = portrait ? 17 : 30;
      return { w: z.w, h: z.h, k: z.k, hS: hS, ppm: z.w / view, px: z.w * (portrait ? 0.38 : 0.36), portrait: portrait }; }
    function laneY(g, l) { var i = Math.floor(clamp(l, 0, 1.999)), f = l - i; return g.h * (LY[i] + (LY[Math.min(2, i + 1)] - LY[i]) * f); }
    function laneS(l) { var i = Math.floor(clamp(l, 0, 1.999)), f = l - i; return LS[i] + (LS[Math.min(2, i + 1)] - LS[i]) * f; }
    function pic(img, x, yFoot, h, o2, src) { if (!img || !img.complete || !img.naturalWidth) return 0; var sw = src ? src[2] : img.naturalWidth, sh = src ? src[3] : img.naturalHeight, w = h * sw / sh;
      cx.save(); cx.translate(x, yFoot); if (o2 && o2.rot) cx.rotate(o2.rot); if (o2 && o2.flip) cx.scale(-1, 1); if (o2 && o2.alpha != null) cx.globalAlpha = o2.alpha;
      if (src) cx.drawImage(img, src[0], src[1], sw, sh, -w / 2, -h, w, h); else cx.drawImage(img, -w / 2, -h, w, h); cx.restore(); return w; }
    function shadow(x, y, w) { cx.save(); cx.globalAlpha = 0.24; cx.fillStyle = '#000'; cx.beginPath(); cx.ellipse(x, y, w / 2, w / 9, 0, 0, 6.283); cx.fill(); cx.restore(); }
    function spark(x, y, n, col) { if (calm) return; for (var i = 0; i < n && sparks.length < 70; i++) { var a = Math.random() * 6.283, s = 60 + Math.random() * 140;
      sparks.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, life: 0.6 + Math.random() * 0.3, col: col || '255,214,90' }); } }
    function say(text, x, y, big) { words.forEach(function (w) { if (w.life > 0.3 && Math.abs(w.y - y) < 36) y = w.y - 38; }); words.push({ text: text, x: x, y: y, life: 1.2, big: !!big }); }
    var pat = {};
    function texFill(name, g) { if (!pat[name] && IMG[name].complete && IMG[name].naturalWidth) pat[name] = cx.createPattern(IMG[name], 'repeat'); return pat[name]; }
    function bgDraw(g, scroll) {
      var bg = IMG.bg; if (!bg.complete || !bg.naturalWidth) { cx.fillStyle = '#d8c39a'; cx.fillRect(0, 0, g.w, g.h); }
      else { var k = Math.max(g.w * (g.portrait ? 1 : 1.55) / bg.naturalWidth, (g.h * LY[0]) / (bg.naturalHeight * 0.78)),   /* wide screens: a haul scrolls about half a screen, so the painting is 1.55 screens wide and its mirror join stays off the screen (review: mirror seam) */
           w = bg.naturalWidth * k, h = bg.naturalHeight * k, y = g.h * LY[0] - h * 0.86;
        var off = ((scroll % (2 * w)) + 2 * w) % (2 * w), i0 = Math.floor(-off / w) - 1;
        for (var i = i0; i * w - off < g.w; i++) { var x = i * w - off;   /* every other copy mirrored: the quarry runs on without a seam */
          if (((i % 2) + 2) % 2) { cx.save(); cx.translate(x + w, y); cx.scale(-1, 1); cx.drawImage(bg, 0, 0, w, h); cx.restore(); } else cx.drawImage(bg, x, y, w, h); }
        if (y > 0) { cx.fillStyle = '#e9c48f'; cx.fillRect(0, 0, g.w, y + 1); var far = IMG.far; if (far.complete && far.naturalWidth) { var fh = Math.min(y + 4, g.w * far.naturalHeight / far.naturalWidth); cx.drawImage(far, 0, y + 2 - fh, g.w, fh); } } }
      /* the road: the library's cobbles, moving under him; darker at the edges so the lanes read */
      var top = g.h * (LY[0] - 0.075), p = texFill('cobble', g);
      cx.save(); cx.beginPath(); cx.rect(0, top, g.w, g.h - top); cx.clip();
      if (p) { var sc = g.hS / 520; cx.translate(-((me * g.ppm) % (1024 * sc)), top); cx.scale(sc, sc); cx.fillStyle = p; cx.fillRect(0, 0, (g.w + 2048 * sc) / sc, (g.h - top) / sc + 4); }
      else { cx.fillStyle = '#b79a72'; cx.fillRect(0, top, g.w, g.h - top); }
      cx.restore();
      var cb = texFill('curb'); cx.save(); cx.fillStyle = cb || '#cdb48a'; var ch = Math.max(8, g.h * 0.022); cx.translate(-((me * g.ppm) % 512), top - ch); cx.fillRect(0, 0, g.w + 1024, ch); cx.restore();   /* a dressed-stone curb along the road */
      cx.fillStyle = 'rgba(70,40,10,0.35)'; cx.fillRect(0, top - 2 * g.k, g.w, 3 * g.k);
      var sh = cx.createLinearGradient(0, top, 0, g.h); sh.addColorStop(0, 'rgba(60,36,10,0.45)'); sh.addColorStop(0.12, 'rgba(60,36,10,0.08)'); sh.addColorStop(0.9, 'rgba(60,36,10,0.12)'); sh.addColorStop(1, 'rgba(60,36,10,0.4)');
      cx.fillStyle = sh; cx.fillRect(0, top, g.w, g.h - top);
      cx.save(); cx.strokeStyle = 'rgba(255,244,220,0.6)'; cx.lineWidth = 4 * g.k; cx.setLineDash([22 * g.k, 18 * g.k]); cx.lineDashOffset = me * g.ppm;   /* the lane lines */
      for (var l = 0; l < 2; l++) { var yy = (laneY(g, l) + laneY(g, l + 1)) / 2 + g.hS * 0.08; cx.beginPath(); cx.moveTo(0, yy); cx.lineTo(g.w, yy); cx.stroke(); } cx.restore();
    }
    function rig(g, x, yFoot, h, alpha, lean, load) {   /* the mule faces the road; the wagon behind it (the painting turned so its shaft reaches the mule) */
      var mw = h * IMG.mule.naturalWidth / (IMG.mule.naturalHeight || 1) || h, wh = h * 0.95, ww = wh * 1100 / 733;
      var wx = x - mw * 0.42 - ww * 0.42, bob = calm ? 0 : Math.abs(Math.sin(t * 9)) * h * 0.02;
      shadow(wx, yFoot, ww * 0.95); shadow(x, yFoot, mw * 0.8);
      pic(IMG.wagon, wx, yFoot - bob * 0.5, wh, { flip: true, alpha: alpha, rot: lean * 0.03 });
      if (load && loadImg && loadImg.complete && loadImg.naturalWidth) { var lw = ww * 0.66, lh = Math.min(wh * 0.85, lw * loadImg.naturalHeight / loadImg.naturalWidth), lw2 = lh * loadImg.naturalWidth / loadImg.naturalHeight;
        cx.save(); if (alpha != null) cx.globalAlpha = alpha; cx.drawImage(loadImg, wx - lw2 / 2, yFoot - wh * 0.5 - lh - bob * 0.5, lw2, lh); cx.restore(); }
      else if (load) { cx.save(); cx.globalAlpha = alpha == null ? 1 : alpha; cx.fillStyle = '#e7c98a'; cx.strokeStyle = '#7a5a2a'; for (var i = 0; i < 3; i++) { cx.fillRect(wx - ww * 0.25 + i * ww * 0.17, yFoot - wh * 0.62 - wh * 0.22, ww * 0.15, wh * 0.22); cx.strokeRect(wx - ww * 0.25 + i * ww * 0.17, yFoot - wh * 0.62 - wh * 0.22, ww * 0.15, wh * 0.22); } cx.restore(); }
      pic(IMG.mule, x, yFoot - bob, h, { alpha: alpha, rot: lean * 0.05 });
    }

    function bump(th, g, sx, sy) { if (th.hit) return; th.hit = true; stats.bumps++; D.stats.bumps++; note('bump-' + th.kind);
      slow = calm ? 0.9 : 1.4; shake = calm ? 0 : 0.35; snd('sfx-bump-1', 0.4);
      var L2 = th.kind === 'goat' ? ['Baa! Sorry, goat!', 'Oof! A stubborn goat!', 'The goat says: not my road!'] : ['Bonk! A bumpy stone!', 'Clunk! The wagon wobbles!'];
      say(L2[(Math.random() * L2.length) | 0], sx, sy - g.hS * 1.15);
      if (th.kind === 'goat') { th.off = 1; snd('sfx-animal-goats', 0.35); } else { th.off = 1; th.vy = -6; } }

    var raf = 0;
    function frame(now) {
      if (!cv.isConnected) return stop(true);
      if (D.paused) { raf = requestAnimationFrame(frame); return; }   /* held still; the meter's gap check makes the first frame back a fresh start */
      var dt = M.tick(now) * SPEED; if (!dt) { raf = requestAnimationFrame(frame); return; }
      t += dt; var g = geo();
      if (RES > 0.6 && M.frames > 40 && M.fps < 38) RES = RES > 0.8 ? 0.75 : 0.6;   /* slow machine: the road draws at lower resolution */
      slow = Math.max(0, slow - dt); burst = Math.max(0, burst - dt); if (trot > 0) { trot = Math.max(0, trot - dt); if (!trot) trotShow(); }
      /* speed: he drives the road; at the fork the mule stops and waits for him */
      var target = v0 * boost * (slow > 0 ? 0.45 : 1) * (trot > 0 ? 1.5 : 1);
      if (phase === 'drive' && me > L - 7 && fork) target *= Math.max(0.25, (stopAt - me) / 9);
      if (phase === 'drive') { spd += (target - spd) * (1 - Math.exp(-3 * dt)); me += spd * dt;
        if (me >= (fork ? stopAt : L + 6)) { driveSecs = t; if (fork) { me = stopAt; phase = 'fork'; spd = 0; atFork(); } else return arrive(); } }
      else if (phase === 'roll') { roll.t += dt; me = roll.from + Math.min(1, roll.t / 1.0) * (signX(roll.lane) - 2.4 - roll.from); if (roll.t >= 1.05) judge(); }
      else if (phase === 'back') { roll.t += dt; me = roll.from - Math.min(1, roll.t / 1.1) * (roll.from - stopAt); if (roll.t >= 1.15) { phase = 'fork'; me = stopAt; if (fork.glow) tell('<b>Steer to ' + fork.n + '.</b> Then Go!', 0); goBtn.hidden = false; } }
      if (o.robot && phase === 'fork') robotFork();
      if (o.robot && phase === 'drive') robotDrive();
      S.tick(dt);
      var sx0 = shake > 0 ? (Math.random() - 0.5) * 10 * shake : 0; shake = Math.max(0, shake - dt);
      cx.setTransform(1, 0, 0, 1, sx0, 0); bgDraw(g, me * g.ppm * 0.18);
      var draw = [], myY = laneY(g, S.x), myH = g.hS * laneS(S.x), hopY = S.y * g.hS * 0.55;
      things.forEach(function (th) {
        if (th.roll && !th.off) th.x -= th.roll * dt;
        if (th.dir && !th.off) { th.ly += th.dir * th.walk * dt; if (th.ly < 0 || th.ly > 2) { th.dir *= -1; th.ly = clamp(th.ly, 0, 2); } }
        if (th.off) { th.off += dt; if (th.vy != null) th.vy += 18 * dt; }
        var l = th.ly, x = g.px + (th.x - me) * g.ppm; if (x < -g.w * 0.3 || x > g.w * 1.3) return;
        if (th.got || (th.off && th.off > 1.6)) return;
        var dx = th.x - me, dl = Math.abs(l - S.x), over = S.air && S.y > 0.45 && !th.tall;
        if (phase === 'drive' && !th.off && Math.abs(dx) < (th.w + 1.3) / 2) {
          if (th.kind === 'apple') { if (dl < 0.55) { th.got = true; stats.apples++; D.stats.apples++; note('apple'); appleBag++; if (appleBag % 3 === 0 && trots < 3) { trots++; trotShow(); var gg = geo(); say('3 apples: a trot in your bag!', gg.px + gg.ppm * 2, laneY(gg, S.x) - gg.hS * 1.4, true); snd('sfx-bell-1', 0.3); } snd('sfx-pop-2', 0.35); spark(x, laneY(g, l) - g.hS * 0.2, 6, '255,120,90'); if (stats.apples === 1 || stats.apples % 4 === 0) say(stats.apples === 1 ? 'Crunch! The mule loves apples!' : stats.apples + ' apples! Yum!', x, laneY(g, l) - g.hS); return; } }
          else if (dl < 0.5 && !over) bump(th, g, x, laneY(g, l));
          else if (!th.near && dl < 1.05) { th.near = true; if (over) { note('hop-over'); say('Hop! Right over it!', x, laneY(g, l) - g.hS); spark(x, laneY(g, l) - g.hS * 0.3, 10); }
            else { stats.near++; D.stats.near++; note('near'); say(th.kind === 'goat' ? 'Close one! The goat blinks.' : 'Close one!', x, laneY(g, l) - g.hS * 1.05); spark(x, laneY(g, l) - g.hS * 0.4, 8); } } }
        draw.push({ l: l, f: function () {
          var y = laneY(g, l), s = laneS(l), h = g.hS * s * (th.kind === 'goat' ? 0.78 : th.kind === 'rock' ? 0.36 : 0.24);
          var ox = th.off ? th.off * g.ppm * (th.kind === 'goat' ? 2.5 : 3) : 0, oy = th.vy != null && th.off ? Math.min(0, -th.off * 120 + th.off * th.off * 140) : 0;
          shadow(x + ox, y, h * (th.kind === 'goat' ? 0.9 : 1.3));
          var rot = th.kind === 'rock' ? (th.roll ? -(th.x * 1.4) : 0) + (th.off || 0) * 4 : th.kind === 'apple' ? Math.sin(t * 3 + th.x) * 0.15 : (th.dir ? Math.sin(t * 8) * 0.05 : 0);
          if (th.kind === 'rock') pic(IMG.rocks, x + ox, y + oy, h, { rot: rot, alpha: th.off ? Math.max(0, 1 - th.off / 1.6) : 1 }, [th.r * 366, 0, 366, 366]);
          else pic(IMG[th.kind], x + ox, y + oy - (th.kind === 'apple' ? h * 0.1 + Math.abs(Math.sin(t * 4 + th.x)) * h * 0.25 : 0), h, { rot: rot, flip: th.kind === 'goat' && th.off > 0, alpha: th.off ? Math.max(0, 1 - th.off / 1.6) : 1 }); } });
      });
      /* the fork: three sites, each with the number it needs */
      if (fork && me > L - 30) for (var j = 0; j < 3; j++) (function (j) { var sx = g.px + (signX(j) - me) * g.ppm; if (sx > g.w * 1.4) return;
        draw.push({ l: j - 0.02, f: function () { var y = laneY(g, j), s = laneS(j), gone = fork.gone.indexOf(j) >= 0, lit = fork.glow && fork.picks[j] === fork.n, done = fork.right && roll && roll.lane === j;
          pic(IMG.house, sx + g.hS * 0.78 * s, y - g.hS * 0.04, g.hS * 0.62 * s, { alpha: gone ? 0.45 : 1 });
          var pw = g.hS * 0.72 * s, ph = g.hS * 0.42 * s, py = y - g.hS * 0.62 * s;
          cx.save(); if (gone) cx.globalAlpha = 0.45; cx.fillStyle = '#5b3a1c'; cx.fillRect(sx - 3 * g.k, py, 6 * g.k, y - py);   /* the post */
          var p = texFill('planks'); cx.fillStyle = p || '#c99a5b'; cx.strokeStyle = lit || done ? '#ffd65a' : '#5b3a1c'; cx.lineWidth = (lit || done ? 6 : 3) * g.k;
          if ((lit || done) && !calm) { cx.shadowColor = 'rgba(255,214,90,0.95)'; cx.shadowBlur = 24 * g.k; }
          cx.beginPath(); if (cx.roundRect) cx.roundRect(sx - pw / 2, py - ph / 2, pw, ph, 8 * g.k); else cx.rect(sx - pw / 2, py - ph / 2, pw, ph); cx.fill(); cx.stroke(); cx.shadowBlur = 0;
          cx.fillStyle = 'rgba(255,248,232,0.86)'; cx.fillRect(sx - pw / 2 + 5 * g.k, py - ph / 2 + 5 * g.k, pw - 10 * g.k, ph - 10 * g.k);
          cx.font = '900 ' + Math.round(ph * 0.64) + 'px Andika, system-ui, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#3a2410'; cx.fillText(String(fork.picks[j]), sx, py + ph * 0.04);
          if (gone) { cx.strokeStyle = '#b3261e'; cx.lineWidth = 5 * g.k; cx.beginPath(); cx.moveTo(sx - pw * 0.4, py - ph * 0.3); cx.lineTo(sx + pw * 0.4, py + ph * 0.3); cx.stroke(); }
          cx.restore(); } }); })(j);
      /* his best haul: a faint wagon he can pass */
      if (ghost && phase === 'drive') { var gp = Math.min(L, (t / ghost) * L), gx = g.px + (gp - me) * g.ppm, ahead = me > gp;
        if (ghostWas === false && ahead && !ghostPassed && t > 1) { ghostPassed = true; D.stats.ghostPassed++; note('ghost-pass'); say('You passed your best haul!', g.px + g.ppm * 2, g.h * 0.42, true); snd('sfx-bell-1', 0.4); spark(g.px + g.ppm, g.h * 0.5, 14); }
        ghostWas = ahead;
        if (gx > -g.w * 0.3 && gx < g.w * 1.3) draw.push({ l: 0.0, f: function () { rig(g, gx, laneY(g, 0) - g.hS * 0.02, g.hS * laneS(0) * 0.9, 0.32, 0, false); } }); }
      /* the mule wagon */
      draw.push({ l: S.x + 0.01, f: function () { rig(g, g.px, myY - hopY, myH, null, S.lean + (slow > 0.5 && !calm ? Math.sin(t * 40) * 0.6 : 0), true); } });
      draw.sort(function (a, b) { return a.l - b.l; }).forEach(function (d) { d.f(); });
      if (!calm && trot > 0 && phase === 'drive') { cx.save(); cx.strokeStyle = 'rgba(255,255,255,0.5)'; cx.lineWidth = 2 * g.k;   /* dust lines behind a trotting mule */
        for (var i = 0; i < 4; i++) { var yy = myY - myH * (0.15 + i * 0.15), xx = g.px - myH * 1.9 - ((t * 900 + i * 70) % 120); cx.beginPath(); cx.moveTo(xx, yy); cx.lineTo(xx - 50 * g.k, yy); cx.stroke(); } cx.restore(); }
      cx.save(); cx.globalCompositeOperation = 'lighter';
      sparks = sparks.filter(function (p) { p.life -= dt; p.vy += 260 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.life <= 0) return false;
        cx.fillStyle = 'rgba(' + p.col + ',' + Math.min(1, p.life * 1.6).toFixed(2) + ')'; cx.beginPath(); cx.arc(p.x, p.y, 3.2 * g.k, 0, 6.283); cx.fill(); return true; });
      cx.restore();
      words = words.filter(function (w) { w.life -= dt; if (w.life <= 0) return false; cx.save(); cx.globalAlpha = Math.min(1, w.life * 2.5);
        var fs = Math.round((w.big ? 34 : 26) * Math.max(0.75, Math.min(1.2, g.w / 1100))); cx.font = '800 ' + fs + 'px Andika, system-ui, sans-serif'; cx.textAlign = 'center';
        var x = clamp(w.x, cx.measureText(w.text).width / 2 + 8, g.w - cx.measureText(w.text).width / 2 - 8), y = w.y - (1.2 - w.life) * 30;
        cx.lineWidth = 6; cx.strokeStyle = 'rgba(60,30,10,0.85)'; cx.strokeText(w.text, x, y); cx.fillStyle = w.big ? '#ffd65a' : '#fff'; cx.fillText(w.text, x, y); cx.restore(); return true; });
      D.state = { phase: phase, lane: S.lane, me: me, L: L, fps: M.fps, spd: spd, trot: trot, trots: trots, slow: slow, signs: fork ? [0, 1, 2].map(function (j) { return { x: Math.round((g.px + (signX(j) - me) * g.ppm) / g.k), y: Math.round((laneY(g, j) - g.hS * 0.62 * laneS(j)) / g.k) }; }) : null, fork: fork && { picks: fork.picks.slice(), gone: fork.gone.slice(), tries: fork.tries, glow: fork.glow }, things: things.filter(function (th) { return !th.got && !th.off && th.x > me - 1 && th.x < me + 14; }).map(function (th) { return { kind: th.kind, x: +(th.x - me).toFixed(1), lane: Math.round(th.ly) }; }) };
      if (finished) return;
      raf = requestAnimationFrame(frame);
    }
    /* the robot (tests only): it steers away from goats and stones it cannot hop, picks the right site (or one wrong first) */
    var rbT = 0;
    function robotDrive() { var ahead = things.filter(function (th) { return !th.off && !th.got && th.kind !== 'apple' && th.x - me > 0.5 && th.x - me < 6; });
      var bad = [0, 0, 0]; ahead.forEach(function (th) { bad[Math.round(th.ly)] += th.kind === 'goat' ? 2 : 1; });
      if (bad[S.lane]) { var best = S.lane, bv = 9; for (var l = 0; l < 3; l++) { var v = bad[l] * 3 + Math.abs(l - S.lane); if (v < bv) { bv = v; best = l; } } if (best !== S.lane) steerTo(best); else if (ahead.some(function (th) { return th.kind === 'rock' && th.x - me < 2.2; })) hop(); } }
    function robotFork() { rbT += 1; if (rbT < 8) return; rbT = 0; var want = fork.picks.indexOf(fork.n);
      if (o.robot === 'wrong' && fork.tries === 0) want = [0, 1, 2].filter(function (l) { return l !== want; })[0];
      if (S.lane !== want) steerTo(want); else go(); }
    function atFork() { note('fork'); goBtn.hidden = false; hopBtn.hidden = true; trot = 0; trotShow(); snd('sfx-animal-horse', 0.3);
      tell('<b>Which site needs your load?</b> Steer to it. Then Go!', 0); speak('Whoa! Which site needs your load? Count it. Steer to that site. Then press Go.');
      card.classList.add('yh-ask'); }
    function judge() {
      var l = roll.lane, got = fork.picks[l]; fork.tries++; D.stats.forkLanes[l]++;
      if (got === fork.n) { fork.right = true; phase = 'done'; D.stats.forkRight++; if (fork.tries === 1) D.stats.forkFirst++; note('fork-right'); snd('sfx-bell-1', 0.45); snd('sfx-pop-2', 0.4);
        var g = geo(); spark(g.px + g.ppm * 1.2, laneY(g, l) - g.hS, 22); var site = (o.sites && o.sites[l]) || 'the site';
        say(fork.tries === 1 ? 'Delivered! Just right!' : 'Delivered!', g.px + g.ppm, laneY(g, l) - g.hS * 1.35, true);
        var bm = stats.bumps === 0 ? ' No bumps: a smooth haul! &#11088;' : ' ' + stats.bumps + (stats.bumps === 1 ? ' bump. Steer round it next time!' : ' bumps. Steer round them next time!');
        if (stats.bumps === 0) { D.stats.smooth = (D.stats.smooth || 0) + 1; note('smooth'); }
        tell('<b>' + fork.n + ' for ' + site + '!</b>' + (fork.tries === 1 ? ' A trot for your next haul!' : '') + bm, 0); speak(fork.n + '. Delivered to ' + site + '!' + (stats.bumps === 0 ? ' No bumps! A smooth haul!' : ' Steer round the goats next time!'));
        card.querySelector('.yh-num') && (card.querySelector('.yh-num').textContent = fork.n, card.querySelector('.yh-num').hidden = false);
        later(arrive, 1500 / SPEED); return; }
      D.stats.forkWrong++; note('fork-wrong'); fork.gone.push(l); snd('sfx-wrong-1', 0.35); shake = calm ? 0 : 0.25;
      var g2 = geo(); say('Not this site!', g2.px + g2.ppm, laneY(g2, l) - g2.hS * 1.3);
      if (fork.tries >= 2 || fork.gone.length >= 2) { fork.glow = true; var nb = card.querySelector('.yh-num'); if (nb) { nb.textContent = '= ' + fork.n; nb.hidden = false; } card.classList.add('yh-count');
        tell('<b>This site needs ' + got + '. Your load is ' + fork.n + '.</b>', 0); speak('This site needs ' + got + '. Count your load: it is ' + fork.n + '. Steer to ' + fork.n + '.'); }
      else { tell('<b>This site needs ' + got + '.</b> Count your load again.', 0); speak('This site needs ' + got + '. Count your load again.'); }
      phase = 'back'; roll = { lane: l, t: 0, from: me };
      var free = [0, 1, 2].filter(function (x) { return fork.gone.indexOf(x) < 0; }); if (free.indexOf(S.lane) < 0) S.to(free[0]);
    }
    function arrive() { if (finished) return; stop(false); }
    function stop(gone) { if (finished) return; finished = true; cancelAnimationFrame(raf); D.running = false;
      removeEventListener('keydown', key); cv.removeEventListener('pointerdown', pdown); cv.removeEventListener('pointerup', pup); hopBtn.onclick = goBtn.onclick = trotBtn.onclick = null; trotBtn.hidden = true;
      var rep = M.report(); D.fps.push(rep); note('arrive');
      var res = { secs: +t.toFixed(2), bumps: stats.bumps, apples: stats.apples, near: stats.near, ghostPassed: ghostPassed, trots: trots, fork: fork && { n: fork.n, tries: fork.tries, right: fork.right, first: fork.right && fork.tries === 1 }, fps: rep, driveSecs: driveSecs };
      D.legs.push({ k: o.k, kind: o.kind, boost: o.boost || 0, short: !!o.short, secs: res.secs, bumps: stats.bumps, apples: stats.apples, calm: calm, fork: res.fork });
      tell('', 0); card.classList.remove('yh-ask', 'yh-count');
      if (gone) { document.body.classList.remove('yh-on'); return; }
      root.classList.add('out');
      later(function () { root.hidden = true; document.body.classList.remove('yh-on'); done(res); }, 300 / SPEED);
    }
    raf = requestAnimationFrame(frame);
  };
})();
