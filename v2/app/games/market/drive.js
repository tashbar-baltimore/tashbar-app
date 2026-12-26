/* v2/app/games/market/drive.js: THE RUN DOWN MARKET STREET (seat G-MARKET, MONDAY 2026-12-22 "GAME LOOP FIRST": "a real normal racing
   game, not a quiz with effects"). Between shops the game is a real little race he drives himself:
     - Shmuli runs the wagon down the stone street. HE STEERS across 3 lanes (Up/Down or W/S, or tap a lane) and HOPS (Space, swipe up,
       or the Hop button) over low things. Nothing drives for him: leave the wagon alone and it runs into the goat.
     - The street changes every stretch: a goat standing in a lane (too tall to hop: steer round it), pumpkins rolling off a stall (hop
       or steer), a row of ducklings crossing from lane to lane (watch where they go), apples spilled on the street to pick up (each one a
       short burst of speed). More of them and a faster street as the run goes on; the last three are "before the clock strikes".
     - THE RACE: Dovi the bakery boy rides his bike to Zeidy's door with the challos. You see him on the street when he is close, you pass
       him (or he passes you), and his bike shows on the strip at the top. A bump slows Shmuli; a clean run and apples speed him up.
     - THE SKILL DRIVES IT (MONDAY "fit the skill into the choices: the route, the lane, the boost"): a first-try right errand gives the next
       stretch a boost ("Shmuli runs!"); the rush errand right the first time opens the SHORTCUT through the alley (a much shorter stretch).
       A miss gives no boost and rolls the wagon back a shop, so that stretch is run again while Dovi rides on. A slow, careful boy loses
       nothing: there is no clock while he thinks (the race only moves while he drives), and speed of answering never decides the race.
     - Humor and harmless danger: the goat bleats and trots off after a bump, the pumpkin bounces away, Dovi wobbles at the ducks and
       rings his bell, "Close one!" on a near miss. Never at a wrong answer (wrong answers happen at the shop, not here).
     - Calm / reduced motion: a slower street, fewer things on it, no shake and no sparks; the steering stays.
   Shared kit: the lane slide, lean and hop are GFX.steer, the frame meter is GFX.meter (v2/app/stage/gfx-kit.js, seat GFX-KIT), loaded
   when the page can; a small copy of the same two below keeps the run going if it cannot. Drawn on one canvas, low resolution, pictures
   only from the library (RULES 17: code adds only movement, light and sparks):
   /pics/mkt-shmuli-pull.webp /pics/bake-bike.webp /pics/kabc-pic-goat.webp /pics/kabc-pic-ducks-cut.webp /pics/kabc-pic-pumpkin.webp
   /pics/kabc-pic-apple.webp, and the level's own street painting.
   Sounds: /sounds/royal-step-gravel-1.mp3 /sounds/royal-step-gravel-2.mp3 (his steps, GAMES 2.0) /sounds/sfx-bump-1.mp3 /sounds/sfx-jump-1.mp3 /sounds/sfx-pop-2.mp3 /sounds/sfx-whoosh.mp3 /sounds/sfx-bell-1.mp3
   /sounds/sfx-animal-goats.mp3 /sounds/sfx-boing-1.mp3 /sounds/game-sfx-wind.mp3.
   Used by game.js through window.MKDRIVE.run(o, done); v2/tests/market.js checks steering, the race and the frame rate. */
(function () {
  var PIC = { me: '/pics/mkt-shmuli-pull.webp', rival: '/pics/bake-bike.webp', goat: '/pics/kabc-pic-goat.webp', ducks: '/pics/kabc-pic-ducks-cut.webp',
    pumpkin: '/pics/kabc-pic-pumpkin.webp', apple: '/pics/kabc-pic-apple.webp', door: '/pics/mkt-zeidy-door.webp' };   /* G-MARKET pass 2: Zeidy at his door at the end of the last stretch */
  var IMG = {}; Object.keys(PIC).forEach(function (k) { var i = new Image(); i.src = PIC[k]; IMG[k] = i; });
  var K = function () { return window.GKIT; };
  function still() { var k = K(); return !!(k && k.still && k.still()) || document.documentElement.classList.contains('gk-still'); }
  function snd(n, v) { var k = K(); if (k && k.sound) k.sound(n, v); }
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };

  /* the shared kit when it loads; the same lane slide / hop and meter in a few lines when it cannot */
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

  var D = window.MKDRIVE = { log: [], stats: { stretches: 0, steers: 0, hops: 0, bumps: 0, near: 0, apples: 0, passed: 0, passedBy: 0, shortcuts: 0, boosts: 0,
      turbos: 0, bells: 0, missions: 0, corners: 0, cornerRight: 0, cornerWrong: 0, picks: 0, pickRight: 0, pickWrong: 0, cornerWaits: 0, fastSecs: 0, slowSecs: 0 },
    running: false, paused: false, fps: [], legs: [], race: null, corner: null, kit: function () { return !!GFX; } };
  /* GAMES 2.0 (2026-12-24): PAUSE. game.js calls D.pause(true/false); while paused the street, Dovi, the corner and every timer stand
     still and no key or tap does anything; Keep going resumes the very same frame (nothing is earned or lost by pausing). */
  D.pause = function (on) { D.paused = !!on; if (D._held) { D._held.fast = 0; D._held.slow = 0; } };
  function note(e) { D.log.push(e); if (D.log.length > 400) D.log.shift(); }
  D.reset = function () { D.log = []; D.fps = []; D.legs = []; Object.keys(D.stats).forEach(function (k) { D.stats[k] = 0; }); };

  /* ---------- the stretch: what is on the street ---------- */
  /* lanes 0 (far side of the street) .. 2 (near side). Things never block all three lanes at once. */
  function deal(o, L) {
    var T = [], k = o.k, n = 0, x = 16, CX = o.cx || -99, gap = Math.max(8, 13 - k * 0.6 - (o.final ? 1.5 : 0)), calm = o.calm, kinds = ['goat', 'pumpkin', 'ducks'];
    var last = -1, lastLane = -1;
    while (x < L - 9) {
      var kind = kinds[(Math.random() * kinds.length) | 0]; if (kind === kinds[last] && Math.random() < 0.6) kind = kinds[(kinds.indexOf(kind) + 1) % 3];
      last = kinds.indexOf(kind);
      var lane; do { lane = (Math.random() * 3) | 0; } while (lane === lastLane && Math.random() < 0.7); lastLane = lane;
      if ((!calm || n % 2 === 0) && (x < CX - 11 || x > CX + 16)) {   /* THE CORNER: nothing on the street just before and at the corner */
        if (kind === 'goat') T.push({ kind: 'goat', x: x, lane: lane, w: 1.4, tall: true });
        else if (kind === 'pumpkin') T.push({ kind: 'pumpkin', x: x + 4, lane: lane, w: 1.0, roll: 3 + Math.min(4, k * 0.5) });   /* rolls toward him */
        else { var from = lane === 1 ? (Math.random() < 0.5 ? 0 : 2) : lane; T.push({ kind: 'ducks', x: x, lane: from, ly: from, dir: from === 0 ? 1 : -1, w: 2.0, waddle: 0.55 + k * 0.03 }); }
        /* apples (REV-G-MARKET-7 SHOULD 2): at every other thing only, a short row in the thing's OWN lane just before it,
           so picking them up means staying in that lane a little longer and then steering away in time: a real choice */
        if (n % 2 === 1) { var al = kind === 'ducks' ? from : lane, ax = x - 9 + Math.random();
          for (var a = 0; a < 3; a++) T.push({ kind: 'apple', x: ax + a * 1.3, lane: al, w: 0.8, low: true }); }
      }
      n++; x += gap + Math.random() * 4;
    }
    return T;
  }

  /* ---------- the canvas ---------- */
  var cv = null, cx = null, hopBtn = null, hint = null, offIn = null, ctl = null;
  function mount(play) {
    if (!cv || !cv.isConnected) {
      cv = document.createElement('canvas'); cv.className = 'mk-drive'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Shmuli runs the wagon down Market Street. Steer with the arrow keys or tap a lane.');
      cx = cv.getContext('2d'); var sc = play.querySelector('#scene'); if (sc && sc.nextSibling) play.insertBefore(cv, sc.nextSibling); else play.appendChild(cv);
      hopBtn = document.createElement('button'); hopBtn.className = 'mk-hop'; hopBtn.type = 'button'; hopBtn.textContent = 'Hop'; hopBtn.setAttribute('aria-label', 'Hop over it'); play.appendChild(hopBtn);
      hint = document.createElement('div'); hint.className = 'mk-dhint'; play.appendChild(hint);
      /* GAMES 2.0: the pedals and the earned tools, for touch (the keys do the same: hold right arrow / left arrow, T, B) */
      ctl = document.createElement('div'); ctl.className = 'mk-ctl';
      ctl.innerHTML = '<button type="button" class="mk-pedal mk-slow" aria-label="Slow down (hold)">Slow</button><button type="button" class="mk-pedal mk-fast" aria-label="Run faster (hold)">Fast</button>' +
        '<button type="button" class="mk-tool mk-bell" aria-label="Ring the wagon bell" hidden>Bell</button><button type="button" class="mk-tool mk-turbo" aria-label="Fire a turbo">Turbo <b>0</b></button>';
      play.appendChild(ctl);
    }
  }
  var RES = 1;   /* the world's resolution: drops on a slow machine (the people and things stay the same size) */
  function size() { var r = cv.getBoundingClientRect(), w = Math.max(200, Math.round(r.width * RES)), h = Math.max(150, Math.round(r.height * RES));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return { w: w, h: h, k: RES }; }

  /* ---------- one stretch ---------- */
  /* o: { k (stretch number), run, bg (painting), boost 0|1|2, short (the alley), final, rival (Dovi, in shops), at (shop he leaves from),
         speed (test speed-up), first (the very first stretch: show how to steer) } ; done({ rival, secs, bumps, apples }) */
  D.run = function (o, done) {
    var play = document.getElementById('play'); if (!play) return done({ rival: o.rival, secs: 0 });
    mount(play); var calm = still(); o.calm = calm;
    var bg = new Image(); bg.src = o.bg;
    var pr = play.getBoundingClientRect(), phone = pr.height > pr.width * 1.1;   /* REV-G-MARKET: a phone street runs a little slower */
    var C = o.corner || null, L = o.short ? 46 : 84, v0 = (phone ? 0.85 : 1) * (o.lvl2 ? 14 : 11.5) * (1 + 0.035 * o.k) * (o.final ? 1.08 : 1) * (calm ? 0.8 : 1);
    var boost = o.boost === 2 ? 1.42 : o.boost === 1 ? 1.3 : 1, T0 = 84 / ((o.lvl2 ? 14 : 11.5) * (1 + 0.035 * o.k) * (calm ? 0.8 : 1));   /* seconds a plain clean stretch takes */
    var CM = C ? (o.cmode || 'corner') : null;   /* G-MARKET DEPTH: 'corner' (mission 2, the way), 'stall' (mission 1, Zeidy's parcel), 'gate' (mission 3, a turbo) */
    if (C) o.cx = Math.round(L * (CM === 'corner' ? 0.55 : 0.5));
    var things = deal(o, L), me = 0, spd = v0 * boost, slow = 0, burst = 0, t = 0, SPEED = o.speed || 1, shake = 0;
    var rival = o.rival, rvBase = (o.mission === 3 ? 1.15 : 0.95) / T0;   /* G-MARKET DEPTH: measured so a boy who never holds Go loses, and Go with right gates wins */   /* Dovi rides a steady bike: about 0.86 of a shop in the time a plain stretch takes; on the race home (mission 3) he pedals harder, so holding Go and dodging both matter (REV-G-MARKET-7 SHOULD 1) */
    var S = (GFX && GFX.steer ? GFX.steer : steer0)({ lanes: [0, 1, 2], lane: o.lane == null ? 1 : o.lane, slide: 12, jumpV: o.springs ? 8.6 : 7.2, gravity: 26, onLand: function () { snd('sfx-pop-2', 0.25); } });
    var M = (GFX && GFX.meter ? GFX.meter : meter0)();
    /* GAMES 2.0: the gas and brake he holds, the turbo he banked (first-try errands) and fires himself, the bell he earned (races won) */
    var held = D._held = { fast: 0, slow: 0 }, turbo = Math.max(0, o.turbo | 0), tb = 0, bellOk = !!o.bell, bellUsed = false, springs = !!o.springs;
    /* GAMES 2.0 MISSIONS: one small street goal a stretch, his choice to try (never needed, never about the errands): pick up 3 apples,
       no bumps, or pass Dovi when he is ahead. Five missions done earn SPRING WHEELS (he can hop even the goat). */
    var behind = (o.rival || 0) > (o.at || 0) + 0.05, MS = [{ id: 'clean', t: 'No bumps on this street' }].concat(behind ? [{ id: 'pass', t: 'Pass Dovi' }] : []);
    /* G-MARKET-5 (2026-12-25; REV-G-MARKET-G2 SHOULD 'missions can be done without skill'): on a corner stretch the mission IS the skill:
       read Zeidy's sign and pick the right way before the wagon has to stop and wait for him. */
    if (o.ms) { MS = MS.filter(function (x) { return o.ms.indexOf(x.id) >= 0; }); if (!MS.length) MS = [{ id: 'clean', t: 'No bumps on this street' }]; }   /* ADOPTED 19:43: each mission keeps its own kind of street goal */
    if (C && CM === 'corner') MS = [{ id: 'sure', t: 'Pick the right way before the wagon stops' }];
    var mis = o.k >= 1 && !o.short ? MS[(Math.random() * MS.length) | 0] : null, misDone = false, passedHere = 0;
    var cs = C ? { demo: !!(o.pre && o.preDemo), idle: 0, pulse: 0, at: [], x: o.cx, shown: false, chose: false, passed: false, wait: false, settle: 0, glow: 0, banner: '', bannerT: 0, lane: -1, ok: null } : null;
    D.corner = cs ? { mode: CM, kind: C.kind, right: C.right, ask: C.ask, shown: false, waiting: false, passed: false, ok: null } : null;
    var stepT = 0, stepN = 0;
    var sparks = [], words = [], stats = { bumps: 0, apples: 0, near: 0 }, rivalLane = 0, rivalWob = 0, rivalGo = 0, wasAhead = null, finished = false, homeSaid = false, tightSaid = false;
    D.running = true; D.paused = false; D.stats.stretches++; if (o.short) { D.stats.shortcuts++; note('shortcut'); } if (o.boost) { D.stats.boosts++; note('boost' + o.boost); }
    play.classList.add('mk-driving'); cv.classList.remove('out'); hopBtn.hidden = false;
    var line = o.mline ? o.mline : o.short ? 'The shortcut! Through the alley!' : o.boost === 2 ? 'Shmuli races ahead!' : o.boost ? 'First try! Shmuli runs faster!' : o.final ? 'Faster now: the clock is ticking toward four!' : '';
    var touch = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
    if (!line && turbo) line = 'You have ' + (turbo === 1 ? 'a turbo' : '2 turbos') + '. Fire one when the street is clear!';
    if (o.newSprings) line = 'Spring wheels! Now you can hop right over a goat.';
    if (!line && o.again && C) line = 'Once more: new numbers.';
    if (!line && mis) line = 'Goal: ' + mis.t + '!';
    hint.innerHTML = o.first ? (touch ? '<b>Steer:</b> tap a lane. <b>Hop:</b> Hop. <b>Hold</b> Fast or Slow.' : '<b>Steer:</b> ↑ ↓ <b>Hop:</b> Space. <b>Hold</b> → faster, ← slower. <b>T</b> turbo.') : line ? '<b>' + line + '</b>' : '';
    if (o.pre && o.first && window.STAGE && STAGE.speak) STAGE.speak(touch ? 'Tap a lane to steer. Hold Fast to go faster.' : 'Press up and down to steer. Hold the right arrow to go faster.');   /* K1-MARKET: the first stretch's how-to is said, not only shown (K1-AUDITION 3a SHOULD-5) */
    hint.classList.toggle('on', !!hint.innerHTML); clearTimeout(hint._t); hint._t = setTimeout(function () { hint.classList.remove('on'); }, o.first ? 5500 / SPEED : (o.mline ? 4200 : 2400) / SPEED);
    var tBtn = ctl.querySelector('.mk-turbo'), bBtn = ctl.querySelector('.mk-bell');
    function tools() { tBtn.querySelector('b').textContent = turbo; tBtn.classList.toggle('ready', turbo > 0); tBtn.classList.toggle('on', tb > 0); tBtn.disabled = turbo <= 0;
      bBtn.hidden = !bellOk || !!(cs && cs.shown && !cs.passed); bBtn.disabled = bellUsed; }   /* the bell steps aside while the corner signs are up */
    ctl.hidden = false; tools();
    if (o.boost || o.short) snd('sfx-whoosh', 0.45);
    D.race = { rival: rival, me: o.at, L: L };

    /* ---------- his controls ---------- */
    function up() { if (S.lane > 0) { S.to(S.lane - 1); D.stats.steers++; note('steer'); } }
    function down() { if (S.lane < 2) { S.to(S.lane + 1); D.stats.steers++; note('steer'); } }
    function hop() { if (S.jump()) { D.stats.hops++; note('hop'); snd('sfx-jump-1', 0.35); } }   /* a hop is not a pick: at a corner only ↑ ↓, → or a tap on a sign picks (REV-G-MARKET-G2 SHOULD 1) */
    /* THE CORNER: any steer, tap or hop after the signs come into view is his own pick; standing at the corner he has a moment to settle */
    function chose() { if (cs && cs.shown && !cs.passed) { cs.chose = true; cs.settle = 0.9; } }
    /* K1-MARKET: the pre-reader corner. How to pick, said in words; Watch me: the hand on the right sign, then the wagon steers there by itself */
    function preHow() { return touch ? 'Tap a sign.' : 'Up, down, then right arrow.'; }   /* REV-K1-MARKET SHOULD: short (the ask + this, at most 12 words) */
    /* REV-K1-MARKET MUST-1: on the pre-reader street a new line never cuts the one he is hearing; it waits until the voice is quiet */
    function sayQ(t) { if (!window.STAGE || !STAGE.speak) return; if (o.pre && STAGE.whenQuiet) STAGE.whenQuiet(function () { if (!finished) STAGE.speak(t); }, 0, 9000); else STAGE.speak(t); }
    function preHand(i) { var hd = document.getElementById('mkphand'); cs && (cs.hand = i);
      if (i < 0 || !cs || !cs.at[i]) { if (hd) hd.remove(); return; }
      if (!hd) { hd = document.createElement('div'); hd.id = 'mkphand'; hd.className = 'mk-phand tap'; hd.setAttribute('aria-hidden', 'true'); document.body.appendChild(hd); }
      var r = cv.getBoundingClientRect(), k = r.width / cv.width; hd.style.left = Math.round(r.left + cs.at[i].x * k) + 'px'; hd.style.top = Math.round(r.top + cs.at[i].y * k) + 'px'; }
    function demoCorner() { var go = function () { if (finished || cs.passed) return; preHand(C.right);
        setTimeout(function () { if (finished || cs.passed) return; if (S.lane !== C.right) S.to(C.right); cs.chose = true; cs.settle = 0.9; D.stats.preDemo = (D.stats.preDemo || 0) + 1; note('pre-demo'); }, 1500 / SPEED); };
      if (window.STAGE && STAGE.whenQuiet) STAGE.whenQuiet(go, 400, 9000); else go(); }
    function fire() { if (finished || D.paused || turbo <= 0) return; turbo--; tb = Math.min(5, tb + 2.6); D.stats.turbos++; note('turbo');
      snd('sfx-whoosh', 0.55); say(tb > 3 ? 'Double turbo!' : 'Turbo!', g0().px + g0().ppm * 2, g0().h * 0.5, true); spark(g0().px, laneY(g0(), S.x) - g0().hS * 0.4, 16, '120,200,255'); tools(); }
    function bell() { if (finished || D.paused || !bellOk || bellUsed) return; bellUsed = true; D.stats.bells++; note('bell'); snd('sfx-bell-1', 0.6);
      var best = null; things.forEach(function (th) { if (th.off || th.got || th.kind === 'apple') return; var dx = th.x - me, l = th.kind === 'ducks' ? th.ly : th.lane;
        if (dx > 0 && dx < 14 && Math.abs(l - S.x) < 0.8 && (!best || dx < best.x - me)) best = th; });
      var g = g0(); if (best) { best.off = 0.01; best.shoo = true; note('shoo-' + best.kind); say(best.kind === 'goat' ? 'Ding ding! The goat steps aside!' : best.kind === 'ducks' ? 'Ding ding! The ducks waddle away!' : 'Ding ding! The pumpkin rolls aside!', g.px + g.ppm * 3, g.h * 0.5); }
      else say('Ding ding!', g.px + g.ppm, g.h * 0.55); tools(); }
    function key(e) { if (finished || e.ctrlKey || e.metaKey || e.altKey || D.paused) return; var k = e.key; if (cs && cs.demo && cs.shown && !cs.passed && /^Arrow|^[wsadWSAD ]$|Enter/.test(k)) { e.preventDefault(); return; }   /* K1-MARKET: Watch me is shown, not played */
      if (k === 'ArrowUp' || k === 'w' || k === 'W') { up(); chose(); e.preventDefault(); }
      else if (k === 'ArrowDown' || k === 's' || k === 'S') { down(); chose(); e.preventDefault(); }
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') { held.fast = 1; held.slow = 0; if (cs && cs.shown && !cs.passed && !e.repeat) { chose(); if (cs.wait) cs.settle = 0; } e.preventDefault(); }   /* once the signs show, a fresh press of Go takes the way he is in (G-MARKET-5: before, only after the wagon stopped, so a boy already in the right way could not go on without stopping) */
      else if (k === 'ArrowLeft' || k === 'a' || k === 'A') { held.slow = 1; held.fast = 0; e.preventDefault(); }
      else if (k === 't' || k === 'T' || k === 'Shift') { fire(); e.preventDefault(); }
      else if (k === 'b' || k === 'B') { bell(); e.preventDefault(); }
      else if (k === ' ' || k === 'Enter') { hop(); e.preventDefault(); } }
    function keyUp(e) { var k = e.key; if (k === 'ArrowRight' || k === 'd' || k === 'D') held.fast = 0; if (k === 'ArrowLeft' || k === 'a' || k === 'A') held.slow = 0; }
    function blur() { held.fast = 0; held.slow = 0; }
    var pFast = ctl.querySelector('.mk-fast'), pSlow = ctl.querySelector('.mk-slow');
    function pedal(b, on) { return function (e) { if (D.paused || (on && cs && cs.demo && cs.shown && !cs.passed)) return; if (e && e.preventDefault) e.preventDefault(); if (on) { held[b] = 1; held[b === 'fast' ? 'slow' : 'fast'] = 0; if (b === 'fast' && cs && cs.shown && !cs.passed) { chose(); if (cs.wait) cs.settle = 0; } } else held[b] = 0; }; }
    pFast.onpointerdown = pedal('fast', 1); pFast.onpointerup = pFast.onpointerleave = pFast.onpointercancel = pedal('fast', 0);
    pSlow.onpointerdown = pedal('slow', 1); pSlow.onpointerup = pSlow.onpointerleave = pSlow.onpointercancel = pedal('slow', 0);
    tBtn.onclick = function () { fire(); }; bBtn.onclick = function () { bell(); };
    var px0 = 0, py0 = 0, pt0 = 0;
    function pdown(e) { if (D.paused) return; px0 = e.clientX; py0 = e.clientY; pt0 = performance.now(); }
    function pup(e) { if (D.paused || (cs && cs.demo && cs.shown && !cs.passed)) return; var dy = e.clientY - py0, dx = e.clientX - px0;
      if (dy < -40 && Math.abs(dy) > Math.abs(dx)) return hop();   /* a swipe up hops */
      if (Math.abs(dy) > 40) return dy > 0 ? down() : up();
      var r = cv.getBoundingClientRect(), fy = (e.clientY - r.top) / r.height, best = 0, bd = 9;   /* a tap on a lane goes to that lane */
      for (var i = 0; i < 3; i++) { var d = Math.abs(fy - LY[i]); if (d < bd) { bd = d; best = i; } }
      if (cs && cs.shown && !cs.passed && cs.boards) { bd = 9; cs.boards.forEach(function (b, i) { var d = Math.abs((e.clientY - r.top) * (cv.height / r.height) - b); if (d < bd) { bd = d; best = i; } }); chose(); }   /* a tap on a sign picks its way */
      else if (fy < LY[0] - 0.12) return;
      if (best !== S.lane) { S.to(best); D.stats.steers++; note('steer'); } chose(); }
    addEventListener('keydown', key); addEventListener('keyup', keyUp); addEventListener('blur', blur); cv.addEventListener('pointerdown', pdown); cv.addEventListener('pointerup', pup);
    hopBtn.onclick = function () { hop(); };

    /* ---------- the world on the screen ---------- */
    var LY = [0.715, 0.815, 0.925];   /* lane lines as parts of the height (the stone street in every Market Street painting) */
    var LS = [0.84, 0.93, 1.04];   /* things farther away are a little smaller */
    function geo() { var z = size(), portrait = z.h > z.w * 1.1;
      if (portrait) { LY = [0.66, 0.765, 0.875]; } else LY = [0.715, 0.815, 0.925];
      var hS = Math.min(z.h * (portrait ? 0.15 : 0.24), z.w * 0.32), view = portrait ? 23 : 27;   /* REV-G-MARKET: a wider view on a phone, so a young boy sees things in time */
      return { w: z.w, h: z.h, k: z.k, hS: hS, ppm: z.w / view, px: z.w * (portrait ? 0.24 : 0.2) }; }
    var gLast = null; function g0() { return gLast || (gLast = geo()); }
    function laneY(g, l) { var i = Math.floor(clamp(l, 0, 1.999)), f = l - i; return g.h * (LY[i] + (LY[Math.min(2, i + 1)] - LY[i]) * f); }
    function laneS(l) { var i = Math.floor(clamp(l, 0, 1.999)), f = l - i; return LS[i] + (LS[Math.min(2, i + 1)] - LS[i]) * f; }
    function pic(img, x, yFoot, h, o2) { if (!img.complete || !img.naturalWidth) return; var w = h * img.naturalWidth / img.naturalHeight;
      cx.save(); cx.translate(x, yFoot); if (o2 && o2.rot) cx.rotate(o2.rot); if (o2 && o2.flip) cx.scale(-1, 1); if (o2 && o2.alpha != null) cx.globalAlpha = o2.alpha;
      cx.drawImage(img, -w / 2, -h, w, h); cx.restore(); }
    function shadow(x, y, w) { cx.save(); cx.globalAlpha = 0.22; cx.fillStyle = '#000'; cx.beginPath(); cx.ellipse(x, y, w / 2, w / 9, 0, 0, 6.283); cx.fill(); cx.restore(); }
    function spark(x, y, n, col) { if (calm) return; for (var i = 0; i < n && sparks.length < 60; i++) { var a = Math.random() * 6.283, s = 60 + Math.random() * 140;
      sparks.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, life: 0.6 + Math.random() * 0.3, col: col || '255,214,90' }); } }
    function say(text, x, y, big) { words.forEach(function (w) { if (w.life > 0.3 && Math.abs(w.y - y) < 36) y = w.y - 38; }); words.push({ text: text, x: x, y: y, life: 1.1, big: !!big }); }
    function bgDraw(g, scroll) {
      if (!bg.complete || !bg.naturalWidth) { cx.fillStyle = '#c9b48f'; cx.fillRect(0, 0, g.w, g.h); return; }
      var k = Math.max(g.w / bg.naturalWidth, g.h / bg.naturalHeight), w = bg.naturalWidth * k, h = bg.naturalHeight * k, y = (g.h - h) / 2;
      var off = ((scroll % (2 * w)) + 2 * w) % (2 * w), sh0 = (g.w - w) / 2, i0 = Math.floor((off - sh0) / w);   /* G-MARKET 12-24: start at the copy that covers the left edge, */
      for (var i = i0; i * w - off + sh0 < g.w; i++) { var x = i * w - off + sh0;   /* and draw until the right edge is covered (a tall phone left a gap that the dusk tint filled) */   /* every other copy is mirrored, so the street runs on without a seam */
        if (((i % 2) + 2) % 2) { cx.save(); cx.translate(x + w, y); cx.scale(-1, 1); cx.drawImage(bg, 0, 0, w, h); cx.restore(); } else cx.drawImage(bg, x, y, w, h); }
      /* shade over the street (light only): the painting's own planters and stalls step back, so what is on the street stands out */
      var sh = cx.createLinearGradient(0, g.h * (LY[0] - 0.12), 0, g.h); sh.addColorStop(0, 'rgba(40,24,8,0)'); sh.addColorStop(0.3, 'rgba(40,24,8,0.36)'); sh.addColorStop(1, 'rgba(40,24,8,0.5)');
      cx.fillStyle = sh; cx.fillRect(0, g.h * (LY[0] - 0.12), g.w, g.h);
      if (o.final) { cx.fillStyle = 'rgba(120,40,70,0.22)'; cx.fillRect(0, 0, g.w, g.h); }   /* the light goes toward Shabbos */
    }

    function bump(th, g, sx, sy) { if (th.hit) return; th.hit = true; stats.bumps++; D.stats.bumps++; note('bump-' + th.kind);
      slow = 0.9; shake = calm ? 0 : 0.35; rivalGo = 1.4;   /* while Shmuli picks himself up, Dovi pedals on hard: a bump can let him pass */ snd('sfx-bump-1', 0.4);
      var L2 = th.kind === 'goat' ? ['Oof! Sorry, goat!', 'Baa! The goat is not moving!', 'Bonk! That goat is stubborn!'] : th.kind === 'pumpkin' ? ['Boing! A bouncy pumpkin!', 'Oops! Pumpkin!'] : ['Quack! Excuse us, ducks!', 'Whoa, ducklings!'];
      say(L2[(Math.random() * L2.length) | 0], sx, sy - g.hS * 1.1);
      if (th.kind === 'goat') { th.off = 1; snd('sfx-animal-goats', 0.35); } else if (th.kind === 'pumpkin') { th.off = 1; th.vy = -6; snd('sfx-boing-1', 0.35); } else th.off = 1; }

    var raf = 0;
    function frame(now) {
      if (!cv.isConnected) return stop(true);
      var dt = M.tick(now) * SPEED; if (!dt || D.paused) { raf = requestAnimationFrame(frame); return; }   /* paused: the very same frame stays on the screen */
      t += dt; var g = gLast = geo();
      if (RES > 0.6 && M.frames > 40 && M.fps < 38) RES = RES > 0.8 ? 0.75 : 0.6;   /* slow machine: the world draws at lower resolution */
      /* speed: his boost, a bump slows him, an apple is a short burst; it eases back */
      slow = Math.max(0, slow - dt); burst = Math.max(0, burst - dt); tb = Math.max(0, tb - dt); if (!tb && tBtn.classList.contains('on')) tools();
      if (held.fast) D.stats.fastSecs += dt; if (held.slow) D.stats.slowSecs += dt;
      /* SOUND THAT FOLLOWS HIM (HoS 2:53 PM): Shmuli's steps on the cobbles, quicker as he runs faster (pedals, turbo, apples), none while he
         stands at the corner or is in the air; quiet, and softer still while a voice is speaking, so it never covers the words */
      stepT -= dt * Math.max(0, spd) / 4.5; if (stepT <= 0 && !S.air && spd > 1.5) { stepT = 1; var talk = window.speechSynthesis && speechSynthesis.speaking;
        snd(stepN++ % 2 ? 'royal-step-gravel-2' : 'royal-step-gravel-1', (talk ? 0.05 : 0.13) * Math.min(1.3, spd / v0)); }
      var pedalK = held.fast ? 1.3 : held.slow ? 0.5 : 1;
      /* THE CORNER: the signs come into view, Zeidy's list says which way; the wagon slows, and stops at the corner until HE picks a way */
      var cEase = 1, cDist = cs ? cs.x - me : 99, STOP = 3.4;   /* he stops a few steps before the signs, so he sees all three clear of the wagon */
      if (cs && !cs.shown && cDist < (g.w - g.px) / g.ppm - 1.5) { cs.shown = true; if (CM === 'corner') D.stats.corners++; else D.stats.picks = (D.stats.picks || 0) + 1; note(CM); cs.banner = C.ask; cs.bannerT = 99; D.corner.shown = true; clearTimeout(hint._t); hint.classList.remove('on');   /* the ask banner and the steer hint never sit on top of each other */
        sayQ(cs.demo ? 'Watch me. ' + C.ask : o.pre ? C.ask.replace(/ Steer to it!$/, '') + ' ' + preHow() : C.ask); snd('sfx-bell-1', 0.3); }
      if (cs && cs.shown && !cs.passed) {
        if (!bBtn.hidden) tools();
        if (cs.chose && cs.settle > 0) cs.settle = Math.max(0, cs.settle - dt);
        var waitHere = !cs.chose || cs.settle > 0;
        if (waitHere && cDist < 14) cEase = Math.max(0.12, (cDist - STOP) / 10) * (held.fast && cs.chose ? 2 : 1);
        if (!cs.chose && cDist <= STOP + 0.1) { if (!cs.wait) { cs.wait = true; cs.waited = true; D.stats.cornerWaits++; note('corner-wait'); D.corner.waiting = true; } me = Math.min(me, cs.x - STOP); spd = 0; cEase = 0; }
        else if (cs.wait && !waitHere) { cs.wait = false; D.corner.waiting = false; }
        else if (cs.wait && cs.chose && cDist <= STOP + 0.1) { me = Math.min(me, cs.x - STOP); spd = 0; cEase = 0; }
      }
      if (o.pre && cs && cs.shown && !cs.passed) {   /* K1-MARKET (K1-AUDITION 3a SHOULD-1, -2) */
        if (cs.demo && cs.wait && !cs.demoGo) { cs.demoGo = 1; demoCorner(); }
        if (!cs.demo && cs.wait && !cs.chose) { cs.idle += dt; if (cs.idle > 10 && !(window.speechSynthesis && speechSynthesis.speaking)) { cs.idle = 0; cs.pulse = 2.4; D.stats.preAsks = (D.stats.preAsks || 0) + 1; note('pre-ask'); if (window.STAGE && STAGE.speak) STAGE.speak(C.ask + ' ' + preHow()); } }
        else cs.idle = 0; }
      if (cs && cs.pulse > 0) cs.pulse = Math.max(0, cs.pulse - dt);
      if (cs && cs.look > 0) { cs.look = Math.max(0, cs.look - dt); cEase = 0; spd = 0; D.corner.still = cs.look > 0; }   /* after a wrong way the wagon stands still a moment, so the glowing sign stays in view while the banner says why */
      var target = v0 * boost * pedalK * (tb > 0 ? 1.6 : 1) * (slow > 0 ? 0.45 : 1) * (burst > 0 ? 1.15 : 1) * cEase, endEase = me > L - 6 ? Math.max(0.35, (L - me) / 6) : 1;
      spd += (target * endEase - spd) * (1 - Math.exp(-4 * dt)); if (cEase === 0) spd = 0; me += spd * dt;
      if (cs && cs.shown && !cs.passed && me >= cs.x) { cs.passed = true; var ln = Math.round(S.x); cs.lane = ln; cs.ok = ln === C.right; D.corner.passed = true; D.corner.ok = cs.ok; D.corner.waiting = false; D.corner.lane = ln;
        var bx = g.px, by = laneY(g, C.right);
        if (mis && mis.id === 'sure' && !misDone && cs.ok && !cs.waited) missionDone(g);
        if (CM !== 'corner') { D.stats[cs.ok ? 'pickRight' : 'pickWrong'] = (D.stats[cs.ok ? 'pickRight' : 'pickWrong'] || 0) + 1; note(CM + (cs.ok ? '-right' : '-wrong'));
          if (cs.ok) { cs.banner = C.yes; cs.bannerT = 2.2; burst = 1.2; spark(bx, by - g.hS * 0.5, 22, CM === 'gate' ? '120,200,255' : '255,214,90');
            if (CM === 'gate') { turbo++; tools(); say('Turbo charged!', bx + g.ppm * 3, g.h * 0.5, true); snd('game-sfx-crystal', 0.55); }
            else { say('Into the wagon!', bx + g.ppm * 3, g.h * 0.5, true); snd('sfx-pop-2', 0.5); snd('game-sfx-sparkle', 0.4); } }
          else { cs.banner = C.why(ln); cs.bannerT = 3.6; cs.glow = 3.6; cs.look = 2.4; say(CM === 'gate' ? 'No turbo this time.' : 'Not on Zeidy\'s list!', bx + g.ppm * 3, g.h * 0.5); snd('sfx-boing-1', 0.3);
            if (window.STAGE && STAGE.speak) STAGE.speak(C.why(ln)); } }
        else if (cs.ok) { D.stats.cornerRight++; note('corner-right'); L = Math.max(me + 9, L - 12); cs.banner = C.yes; cs.bannerT = 2.2; say('Shortcut!', bx + g.ppm * 3, g.h * 0.5, true); spark(bx, by - g.hS * 0.5, 22); snd('sfx-bell-1', 0.5); snd('sfx-whoosh', 0.4); }
        else if (CM === 'corner') { D.stats.cornerWrong++; note('corner-wrong'); L += 8; cs.banner = C.why(ln); cs.bannerT = 3.6; cs.glow = 3.6; cs.look = 2.8; say('The long way round!', bx + g.ppm * 3, g.h * 0.5); snd('sfx-boing-1', 0.3);
          if (window.STAGE && STAGE.speak) STAGE.speak(C.why(ln)); } }
      if (cs && cs.passed && cs.demo && !cs.nowYou) { cs.nowYou = 1; preHand(-1); if (window.STAGE && STAGE.speak) setTimeout(function () { if (!finished) sayQ('Now you pick the way at the next one.'); }, 1200); }
      if (cs && cs.passed && bellOk && bBtn.hidden && cs.bannerT < 0.5) tools();
      if (cs && cs.passed) { cs.bannerT = Math.max(0, cs.bannerT - dt); cs.glow = Math.max(0, cs.glow - dt); }
      S.tick(dt);
      /* Dovi: steady, a little help when far behind and a little brake when far ahead, so the race stays close and exciting;
         he is still beaten by a clean run and first-try errands (the test plays both) */
      var gap = rival - (o.at + me / L), rv = rvBase * (gap < -1.5 ? 1.2 : gap > 1.5 ? 0.8 : gap < 0 && gap > -0.6 ? 1.15 : 1) * (rivalWob > 0 ? 0.5 : 1) * (rivalGo > 0 ? 2.2 : 1);
      if (cs && ((cs.shown && !cs.passed) || cs.look > 0)) rv *= Math.min(1, cEase);   /* no clock while he thinks at the corner: Dovi waits too */
      if (cs && CM !== 'corner' && cs.shown && !cs.passed && cs.wait && !cs.chose) rv = 0;   /* no clock while he thinks: Dovi waits at the gate too */
      rival += rv * dt; rivalGo = Math.max(0, rivalGo - dt); rivalWob = Math.max(0, rivalWob - dt);
      var mine = o.at + me / L, ahead = rival > mine; if (wasAhead !== null && ahead !== wasAhead && Math.abs(rival - mine) < 0.3) {
        if (!ahead) { D.stats.passed++; passedHere++; note('pass'); say('You passed Dovi!', g.px + g.ppm * 2, g.h * 0.55, true); snd('sfx-bell-1', 0.4); spark(g.px + g.ppm * 2, g.h * 0.6, 14); }
        else { D.stats.passedBy++; note('passed-by'); say('Dovi zooms past! Catch him!', g.px + g.ppm * 3, g.h * 0.55); snd('sfx-bell-1', 0.5); } }
      wasAhead = ahead;
      /* the street */
      var sx0 = shake > 0 ? (Math.random() - 0.5) * 10 * shake : 0; shake = Math.max(0, shake - dt);
      cx.setTransform(1, 0, 0, 1, sx0, 0); bgDraw(g, (o.at * 60 + me) * g.ppm * 0.2);   /* the painting drifts slowly behind (far away); the street things rush past */
      /* G-MARKET pass 2 (2026-12-23): THE HOME STRETCH. Zeidy's door comes into sight at the end of the street and grows as he comes;
         when Dovi is close it is neck and neck, said once (no clock: the race still moves only while he drives) */
      if (o.home && IMG.door.complete && IMG.door.naturalWidth) { var dx = g.px + (L + 3 - me) * g.ppm;
        if (dx < g.w * 1.6) { var dh = g.h * 0.42, dw = dh * IMG.door.naturalWidth / IMG.door.naturalHeight, dy = laneY(g, 0) - dh * 0.98;
          cx.save(); cx.shadowColor = 'rgba(255,214,120,0.9)'; cx.shadowBlur = calm ? 0 : 24 * g.k; cx.fillStyle = '#4a2f18'; cx.fillRect(dx - 6 * g.k, dy - 6 * g.k, dw + 12 * g.k, dh + 12 * g.k); cx.restore();
          cx.drawImage(IMG.door, dx, dy, dw, dh);
          if (!homeSaid && dx < g.w * 0.95) { homeSaid = true; note('home'); say('Zeidy is at the door!', Math.min(dx + dw / 2, g.w * 0.6), Math.max(g.h * 0.3, dy - 10 * g.k), true); snd('sfx-bell-1', 0.45); } } }
      if (o.home && !tightSaid && me > L * 0.45 && Math.abs(rival - (o.at + me / L)) < 0.25) { tightSaid = true; D.stats.tight = (D.stats.tight || 0) + 1; note('neck'); say('Neck and neck with Dovi! Go, Shmuli!', g.w * 0.5, g.h * 0.3, true); }
      var draw = [];
      var myY = laneY(g, S.x), myS = laneS(S.x), myH = g.hS * myS, hop = S.y * g.hS * 0.55;
      things.forEach(function (th) {
        if (th.kind === 'pumpkin' && !th.off) th.x -= th.roll * dt;
        if (th.kind === 'ducks' && !th.off) { th.ly += th.dir * th.waddle * dt; if (th.ly < 0 || th.ly > 2) { th.dir *= -1; th.ly = clamp(th.ly, 0, 2); } }
        if (th.off) { th.off += dt; if (th.kind === 'pumpkin') { th.vy += 18 * dt; } }
        var l = th.kind === 'ducks' ? th.ly : th.lane, x = g.px + (th.x - me) * g.ppm; if (x < -g.w * 0.3 || x > g.w * 1.3) return;
        if (th.got || (th.off && th.off > 1.6)) return;
        /* meeting him: hit, a near miss, or an apple picked up */
        var dx = th.x - me, dl = Math.abs(l - S.x), over = S.air && S.y > 0.45 && (!th.tall || springs);
        if (!th.off && Math.abs(dx) < (th.w + 1.2) / 2) {
          if (th.kind === 'apple') { if (dl < 0.55) { th.got = true; stats.apples++; D.stats.apples++; note('apple'); burst = 0.8; snd('sfx-pop-2', 0.35); spark(x, laneY(g, l) - g.hS * 0.2, 6, '255,120,90'); if (stats.apples % 5 === 0) say(stats.apples + ' apples!', x, laneY(g, l) - g.hS); return; } }
          else if (dl < 0.5 && !over) bump(th, g, x, laneY(g, l));
          else if (!th.near && dl < 1.05) { th.near = true; if (over) { note('hop-over'); say(th.kind === 'ducks' ? 'Hop! Over the ducklings!' : 'Hop! Right over it!', x, laneY(g, l) - g.hS); spark(x, laneY(g, l) - g.hS * 0.3, 10); }
            else { stats.near++; D.stats.near++; note('near'); say('Close one!', x, laneY(g, l) - g.hS * 1.05); spark(x, laneY(g, l) - g.hS * 0.4, 8); } } }
        draw.push({ l: l, f: function () {
          var y = laneY(g, l), s = laneS(l), h = g.hS * s * (th.kind === 'goat' ? 0.7 : th.kind === 'ducks' ? 0.6 : th.kind === 'pumpkin' ? 0.42 : 0.25);
          var ox = th.off ? th.off * g.ppm * (th.kind === 'goat' ? 2.5 : 4) : 0, oy = th.kind === 'pumpkin' && th.off ? Math.min(0, -th.off * 120 + th.off * th.off * 140) : 0;
          shadow(x + ox, y, h * (th.kind === 'ducks' ? 2.6 : 0.9));
          var rot = th.kind === 'pumpkin' ? -(th.x * 1.6 + (th.off || 0) * 8) : th.kind === 'ducks' ? Math.sin(t * 9) * 0.06 : th.kind === 'apple' ? Math.sin(t * 3 + th.x) * 0.15 : 0;
          pic(IMG[th.kind], x + ox, y + oy - (th.kind === 'apple' ? h * 0.1 + Math.abs(Math.sin(t * 4 + th.x)) * h * 0.25 : 0), h, { rot: rot, alpha: th.off ? Math.max(0, 1 - th.off / 1.6) : 1 }); } });
      });
      /* Dovi on the street when he is close */
      var rx = g.px + (rival - mine) * L * g.ppm;
      things.forEach(function (th) { if (th.kind === 'ducks' && !th.off && Math.abs(th.ly - rivalLane) < 0.6 && Math.abs((th.x - me) * g.ppm + g.px - rx) < g.ppm * 1.5 && !th.rv) {
        th.rv = true; rivalWob = 0.7; note('dovi-ducks'); say('Dovi wobbles: "Whoa, ducks!"', rx, laneY(g, rivalLane) - g.hS * 1.2); snd('sfx-bell-1', 0.35); } });
      if (rx > -g.w * 0.4 && rx < g.w * 1.4) draw.push({ l: rivalLane, f: function () { var y = laneY(g, rivalLane), h = g.hS * laneS(rivalLane) * 0.92;
        shadow(rx, y, h * 1.1); pic(IMG.rival, rx, y + Math.sin(t * 14) * 1.5, h, { rot: rivalWob > 0 ? Math.sin(t * 30) * 0.12 : 0 }); } });
      var signs = [];   /* the signs are drawn last: nothing on the street (Dovi, a goat) ever covers an answer */
      /* THE CORNER: three sign boards, one on each way; the one he is steering to has a blue edge, the right one glows after a wrong pick */
      if (cs && cs.shown && window.MKCORNER) { var bx2 = g.px + (cs.x - me) * g.ppm, gapY = (LY[1] - LY[0]) * g.h, bh = Math.min(gapY * 0.94, g.hS * 0.62), wide = /^(coins|pgraph|bgraph|cups|where|inch|cm)$|^coinsq$/.test(C.kind), bw = Math.min(bh * (wide ? 3.8 : 2.4), g.w * (g.h > g.w * 1.1 ? (wide ? 0.56 : 0.4) : (wide ? 0.3 : 0.24)));
        if (CM !== 'corner') { var clear = g.px + g.hS * 0.5; if (bx2 < clear) bx2 = clear; if (cs.passed && cs.bannerT <= 0) bx2 = -9e9; }   /* REV-G-MARKET-DEPTH SHOULD-1: the crates and gate posts stay just ahead of Shmuli and his wagon, never over them; they go when the line after the pick ends */
        if (bx2 > -bw && bx2 < g.w + bw) { cs.boards = [0, 1, 2].map(function (i) { return laneY(g, i) - bh * 0.62; });
          [0, 1, 2].forEach(function (i) { signs.push({ l: i, f: function () { var y = cs.boards[i], st = { mine: !cs.passed && Math.round(S.x) === i, glow: cs.glow > 0 && i === C.right, dim: cs.passed && i !== C.right && cs.ok };
            cx.save(); cx.fillStyle = '#5a3a14'; cx.fillRect(bx2 - 3 * g.k, y, 6 * g.k, laneY(g, i) - y); cx.restore();   /* the post */
            MKCORNER.draw(cx, C, i, bx2 + bw * 0.55, y, bw, bh, st); cs.at[i] = { x: bx2 + bw * 0.55, y: y };
            if (cs.pulse > 0 && !cs.passed) { cx.save(); cx.globalAlpha = 0.5 + 0.5 * Math.abs(Math.sin(cs.pulse * 5)); cx.lineWidth = 6; cx.strokeStyle = '#ffd65a'; cx.strokeRect(bx2 + bw * 0.55 - bw / 2 - 7, y - bh / 2 - 7, bw + 14, bh + 14); cx.restore(); }   /* K1-MARKET: every sign pulses on the re-ask */
          } }); }); if (cs.hand >= 0) preHand(cs.hand); } }
      /* Shmuli and the wagon */
      draw.push({ l: S.x + 0.01, f: function () { shadow(g.px, myY, myH * (S.air ? 0.6 : 0.9));
        pic(IMG.me, g.px, myY - hop + (S.air ? 0 : Math.abs(Math.sin(t * 11)) * -3), myH, { rot: S.lean * 0.08 + (slow > 0.5 && !calm ? Math.sin(t * 40) * 0.05 : 0) }); } });
      draw.sort(function (a, b) { return a.l - b.l; }).forEach(function (d) { d.f(); }); signs.forEach(function (d) { d.f(); });
      /* speed lines of light behind him when he is boosted */
      if (!calm && (boost > 1 || burst > 0 || tb > 0 || held.fast)) { cx.save(); cx.strokeStyle = 'rgba(255,255,255,0.5)'; cx.lineWidth = 2 * g.k;
        for (var i = 0; i < 4; i++) { var yy = myY - myH * (0.25 + i * 0.17), xx = g.px - myH * 0.6 - ((t * 900 + i * 70) % 120); cx.beginPath(); cx.moveTo(xx, yy); cx.lineTo(xx - 50 * g.k, yy); cx.stroke(); } cx.restore(); }
      /* sparks and words */
      cx.save(); cx.globalCompositeOperation = 'lighter';
      sparks = sparks.filter(function (p) { p.life -= dt; p.vy += 260 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.life <= 0) return false;
        cx.fillStyle = 'rgba(' + p.col + ',' + Math.min(1, p.life * 1.6).toFixed(2) + ')'; cx.beginPath(); cx.arc(p.x, p.y, 3.2 * g.k, 0, 6.283); cx.fill(); return true; });
      cx.restore();
      words = words.filter(function (w) { w.life -= dt; if (w.life <= 0) return false; cx.save(); cx.globalAlpha = Math.min(1, w.life * 2.5);
        var fs = Math.round((w.big ? 34 : 26) * Math.max(0.75, Math.min(1.2, g.w / 1100)) * (g.k < 1 ? g.k : 1)); cx.font = '800 ' + fs + 'px system-ui, sans-serif'; cx.textAlign = 'center';
        var x = clamp(w.x, cx.measureText(w.text).width / 2 + 8, g.w - cx.measureText(w.text).width / 2 - 8), y = w.y - (1.1 - w.life) * 30;
        cx.lineWidth = 6; cx.strokeStyle = 'rgba(60,30,10,0.85)'; cx.strokeText(w.text, x, y); cx.fillStyle = w.big ? '#ffd65a' : '#fff'; cx.fillText(w.text, x, y); cx.restore(); return true; });
      /* the mission chip (top left) and its payoff */
      if (mis && !misDone && (mis.id === 'apples' ? stats.apples >= 3 : mis.id === 'pass' ? passedHere > 0 : false)) missionDone(g);
      if (mis && (!cs || !cs.shown || cs.passed) && !hint.classList.contains('on')) {   /* the start line says the mission first; then the chip keeps it */ var mt = misDone ? 'Goal done! ✓' : mis.id === 'apples' ? 'Goal: 3 apples (' + Math.min(3, stats.apples) + '/3)' : mis.id === 'clean' ? (stats.bumps ? 'Goal: no bumps ✗' : 'Goal: no bumps') : mis.id === 'sure' ? (cs && cs.passed ? 'Goal: right way, no stop ✗' : 'Goal: right way, no stop') : 'Goal: pass Dovi';
        cx.save(); var mf = Math.round(Math.max(15, Math.min(20, g.w / 60))); cx.font = '800 ' + mf + 'px system-ui, sans-serif'; var mw = cx.measureText(mt).width + 24, my = g.h > g.w * 1.1 ? g.h * 0.215 : g.h * 0.215;
        cx.fillStyle = misDone ? 'rgba(20,110,50,0.9)' : 'rgba(40,24,8,0.82)'; cx.beginPath(); cx.roundRect ? cx.roundRect(10, my, mw, mf + 16, 10) : cx.rect(10, my, mw, mf + 16); cx.fill();
        cx.fillStyle = misDone ? '#fff' : '#ffd65a'; cx.textBaseline = 'top'; cx.fillText(mt, 22, my + 8); cx.restore(); }
      /* THE CORNER's line: Zeidy's list (stays up until he has passed the corner), then what he picked */
      if (cs && cs.shown && cs.banner && (cs.bannerT > 0)) { var fs2 = Math.round(Math.max(17, Math.min(26, g.w / 44))), pad2 = 12, maxW = g.w - 40;
        cx.save(); cx.font = '800 ' + fs2 + 'px system-ui, sans-serif'; var wl = [], cur2 = '';
        cs.banner.split(' ').forEach(function (wd) { var tt = cur2 ? cur2 + ' ' + wd : wd; if (cx.measureText(tt).width > maxW - 2 * pad2 && cur2) { wl.push(cur2); cur2 = wd; } else cur2 = tt; }); wl.push(cur2);
        var tip = cs.wait && !cs.chose ? (touch ? 'Tap a sign to go that way.' : 'Steer with ↑ ↓ to pick a way. → goes.') : '';
        var bw3 = Math.min(maxW, Math.max.apply(null, wl.map(function (x) { return cx.measureText(x).width; })) + 2 * pad2), bh3 = wl.length * fs2 * 1.25 + 2 * pad2 - fs2 * 0.25 + (tip ? fs2 * 1.05 : 0), bx3 = (g.w - bw3) / 2, by3 = g.h * (g.h > g.w * 1.1 ? 0.3 : 0.24);
        cx.fillStyle = cs.passed ? (cs.ok ? 'rgba(20,90,40,0.92)' : 'rgba(120,50,10,0.92)') : 'rgba(40,24,8,0.9)'; cx.beginPath(); cx.roundRect ? cx.roundRect(bx3, by3, bw3, bh3, 14) : cx.rect(bx3, by3, bw3, bh3); cx.fill();
        cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'top'; wl.forEach(function (x, i) { cx.fillText(x, g.w / 2, by3 + pad2 + i * fs2 * 1.25); });
        if (tip) { cx.font = '700 ' + Math.round(fs2 * 0.8) + 'px system-ui, sans-serif'; cx.fillStyle = '#ffd65a'; cx.fillText(tip, g.w / 2, by3 + pad2 + wl.length * fs2 * 1.25); }
        cx.restore(); }
      /* the finish of the stretch: the next shop */
      if (me >= L) return stop(false);
      D.race = { rival: rival, me: mine, L: L, lane: S.lane, fps: M.fps };
      if (typeof o.onTick === 'function') o.onTick(D.race);
      raf = requestAnimationFrame(frame);
    }
    function missionDone(g) { misDone = true; D.stats.missions++; note('mission-' + mis.id); snd('game-sfx-crystal', 0.5); say('Goal done!', g.px + g.ppm * 3, g.h * 0.45, true); spark(g.px, laneY(g, S.x) - g.hS * 0.5, 18, '120,255,150'); }
    function stop(gone) { if (finished) return; var hd0 = document.getElementById('mkphand'); if (hd0) hd0.remove(); if (mis && mis.id === 'clean' && !misDone && !stats.bumps && !gone && gLast) missionDone(gLast); finished = true; cancelAnimationFrame(raf); D.running = false;
      removeEventListener('keydown', key); removeEventListener('keyup', keyUp); removeEventListener('blur', blur); held.fast = held.slow = 0; ctl.hidden = true; cv.removeEventListener('pointerdown', pdown); cv.removeEventListener('pointerup', pup); hopBtn.onclick = null; hopBtn.hidden = true;
      var rep = M.report(); D.fps.push(rep); note('arrive');
      var res = { rival: rival, secs: t, bumps: stats.bumps, apples: stats.apples, near: stats.near, lane: S.lane, fps: rep, turbo: turbo, corner: cs ? { ok: cs.ok, lane: cs.lane, mode: CM, demo: !!cs.demo } : null, mission: mis ? { id: mis.id, done: misDone } : null };
      D.legs.push({ boost: o.boost || 0, turbo: D.stats.turbos, corner: cs ? cs.ok : null, short: !!o.short, secs: +t.toFixed(2), bumps: stats.bumps, apples: stats.apples, calm: calm });
      if (gone) return;
      cv.classList.add('out'); hint.classList.remove('on');
      setTimeout(function () { play.classList.remove('mk-driving'); done(res); }, 260 / SPEED);
    }
    raf = requestAnimationFrame(frame);
  };
})();
