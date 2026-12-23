/* v2/app/games/cable-car/run.js: THE CABLE RUN (seat G-CABLE, MONDAY 2026-12-22 "GAME LOOP FIRST": "a real normal racing game, not a
   quiz with effects"). Between two stops of the trip HE DRIVES the cable car across the valley:
     - THE CAR IS HIS. It hangs on one of three cable lines. Up / Down (W S, or the arrow pads, or a swipe) moves it to the line above or
       below; holding Go (Space, Right, D, or the Go pad) pushes it faster. It swings on its grip like a real car: speeding up, braking,
       changing lines and the wind all swing it, and too big a swing is a "Whoa!" wobble that slows it right down.
     - THE VALLEY CHANGES ALL THE WAY: wind gusts sweep one line at a time (see the streaks, move off that line, or ease off Go); the stop's
       keepsakes float along the lines to catch (pine cones on the Peak run, apples on the Farm run, ...), each a little tailwind; the place
       he left slides away and the next one comes in.
     - THE RACE: Bunk Gimmel rides the high line to the same stop. Their car moves only while his does (no clock: a boy who stops to think
       loses nothing), so the race is won by catching keepsakes, riding through the wind well, and the switch towers.
     - THE SKILL IS THE ROUTE (MONDAY "fit the skill into the choices: the route, the lane, the boost"): three switch towers on every run.
       Before each one a calm card asks a job from the stop he just finished (review of what he mastered), and each cable line ends in a
       sign: the right answer and the two mistakes boys really make on it (CABLEBANK.choices, judged only by CABLEBANK.judge). The line he
       rides through the switch IS his answer. The right line is the downhill shortcut (a rush of speed past Bunk Gimmel); a mistake line
       is the long way round, while the right sign glows green and the card shows why in one short line. The car waits at the switch until
       he takes a line (Go, or tap a sign): there is never a timer while he thinks. Three right in a row opens the EXPRESS (a bigger rush).
     - Humor (warm, never at a wrong answer): Shloimy's sandwich in the wind, Yossi catching a pine cone through the window, Bunk Gimmel's
       counselor tipping his hat.
     - Calm / reduced motion: no wind, no streaks or sparks, a smaller swing and a slower line; the steering and the race stay.
   PICTURES (RULES 17; Dot's ChatGPT art only): cc-car (his car; Bunk Gimmel's is the same car in blue), cc-keepsakes (GAME-MEAS-2 #4),
   the two places' paintings, the watch (game.js face). Code draws only the cable lines, light, wind streaks and sparks.
   SOUNDS: /sounds/sfx-whoosh.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/sfx-coin-1.mp3 /sounds/sfx-boing-1.mp3 /sounds/sfx-bell-1.mp3
   /sounds/sfx-arcade-up-1.mp3 /sounds/game-sfx-wind.mp3 /sounds/game-sfx-crystal.mp3 /sounds/game-sfx-soft-miss.mp3 /sounds/game-sfx-glide.mp3
   /sounds/game-sfx-sparkle.mp3 /sounds/game-jingle-chapter.mp3
   Money: never here. game.js's o.right / o.wrong call STAGE.right / STAGE.wrong (the server's rates).
   Used by game.js: window.CABLERUN.run(o, done). Tests: v2/tests/cable-car.js (the run section) drive it with CABLERUN.debug. */
(function () {
  'use strict';
  var KEEP = [['pine cone', 'pine cones'], ['treehouse key', 'treehouse keys'], ['lake stone', 'lake stones'], ['apple', 'apples'], ['pennant', 'pennants'],
    ['shell', 'shells'], ['coil of rope', 'coils of rope'], ['brass bell', 'brass bells'], ['toy cable car', 'toy cable cars']];
  var CAR = '/pics/cc-car.webp', KEEPS = '/pics/cc-keepsakes.webp';
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function K() { return window.GKIT || { sound: function () {}, still: function () { return false; } }; }
  function snd(n, v) { try { K().sound(n, v); } catch (e) {} }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[k]; a[k] = t; } return a; }
  var LINES = {
    wobble: ['Whoa! The wind shook the car. Move to a line with no wind.', 'Whoa! The car swings. Slow down in the wind.', 'The car is safe. Stay out of the wind.'],
    near: ['You moved out of the wind!', 'Good! The wind missed us.'],
    keep: ['Yossi caught it through the window!', 'You caught one!', 'Got it! Shloimy counts them.'],
    pass: ['We passed Bunk Gimmel!', 'We are ahead of Bunk Gimmel!', 'Past Bunk Gimmel! Baruch waves.'],
    passed: ['Bunk Gimmel is ahead. Catch them!', 'Bunk Gimmel passed us. Catch them!'],
    express: ['Three right in a row! The express line!', 'The express line! Zoom!'],
    short: ['Right line! The shortcut!', 'Right line! Zoom!', 'You got it! Down the shortcut!'],
    wait: ['Take your time. Pick a line, then Go.'],
    win: ['We beat Bunk Gimmel to the stop!', 'First to the stop! Bunk Gimmel cheers for us.'],
    lose: ['Bunk Gimmel got there first. Try again next run!', 'Bunk Gimmel was a little faster this time.']
  };
  var lastLine = {};
  function line(k) { var a = LINES[k] || [''], t; do { t = a[Math.floor(Math.random() * a.length)]; } while (a.length > 1 && t === lastLine[k]); lastLine[k] = t; return t; }

  var api = { active: null };
  /* o: { host, from, to (levels), fromPic, toPic ([src, alt, pos]), n (switches), make() -> job, face(o), hands(svg, total), thing(job) -> [src, alt],
          item(), right(el, job), wrong(el, job, j) -> { twice }, teach(job, again, resume), hud (html), streak() -> number } */
  api.run = function (o, done) {
    var still = !!K().still(), host = o.host, n = o.n || 3, keepI = clamp(o.from.n | 0, 0, 8), keepName = KEEP[keepI];
    host.innerHTML = '<div class="cr-root' + (still ? ' calm' : '') + '" tabindex="-1">' +
      '<div class="cr-bg"><img class="cr-a" src="' + o.fromPic[0] + '" alt="' + esc(o.fromPic[1]) + '" style="object-position:' + o.fromPic[2] + '"><img class="cr-b" src="' + o.toPic[0] + '" alt="' + esc(o.toPic[1]) + '" style="object-position:' + o.toPic[2] + '"></div>' +
      '<canvas class="cr-cv" aria-hidden="true"></canvas>' +
      '<div class="cr-rival" aria-label="Bunk Gimmel\u2019s blue cable car"><img src="' + CAR + '" alt=""></div><b class="cr-rtag" aria-hidden="true">Bunk Gimmel</b>' +
      '<div class="cr-picks"></div><div class="cr-signs"></div>' +
      '<div class="cr-car" aria-label="Our red cable car"><img src="' + CAR + '" alt=""></div>' +
      '<header class="cc-top">' + (o.hud || '') + '</header>' +
      '<div class="cr-keep" aria-live="polite"><i class="cr-kpic" style="--k:' + keepI + '"></i><b>0</b><span>' + esc(keepName[1]) + '</span></div>' +
      '<section class="cr-ask" hidden aria-live="polite"></section>' +
      '<div class="cr-say" role="status"></div>' +
      '<div class="cr-strip" aria-hidden="true"><span>' + esc(o.from.name) + '</span><div><i class="cr-me"></i><i class="cr-them"></i></div><span>' + esc(o.to.name) + '</span></div>' +
      '<div class="cr-ctl cr-lr"><button type="button" class="cr-up" aria-label="Up one line">\u25B2</button><button type="button" class="cr-dn" aria-label="Down one line">\u25BC</button></div>' +
      '<div class="cr-ctl cr-gr"><button type="button" class="cr-go" aria-label="Go: hold to ride faster; at a switch, take this line">Go</button><em class="cr-hint" hidden>Pick a line.<br>Then Go!</em></div>' +
      '</div>';
    var root = host.querySelector('.cr-root'), cv = root.querySelector('.cr-cv'), cx = cv.getContext('2d'), carEl = root.querySelector('.cr-car'), rivEl = root.querySelector('.cr-rival'),
      signsEl = root.querySelector('.cr-signs'), picksEl = root.querySelector('.cr-picks'), askEl = root.querySelector('.cr-ask'), sayEl = root.querySelector('.cr-say'),
      imgB = root.querySelector('.cr-b'), bgEl = root.querySelector('.cr-bg'), hintEl = root.querySelector('.cr-hint'), meEl = root.querySelector('.cr-me'), themEl = root.querySelector('.cr-them'),
      keepB = root.querySelector('.cr-keep b'), rtag = root.querySelector('.cr-rtag'), keepS = root.querySelector('.cr-keep span');
    var W = 0, H = 0, PR = Math.min(window.devicePixelRatio || 1, 1), phone = false, LY = [0.42, 0.57, 0.72], RY = 0.27, CW = 110;
    function size() { var r = root.getBoundingClientRect(); W = r.width; H = r.height; phone = W <= 700;
      LY = phone ? [0.40, 0.53, 0.66] : [0.395, 0.57, 0.745]; RY = phone ? 0.30 : 0.30;
      CW = clamp(Math.min(W * (phone ? 0.2 : 0.085), H * 0.15), 64, 128); cv.width = Math.round(W * PR); cv.height = Math.round(H * PR);
      carEl.style.width = CW + 'px'; rivEl.style.width = Math.round(CW * 0.85) + 'px'; }
    size(); var onResize = function () { size(); }; addEventListener('resize', onResize);

    /* ---------- the track: n stretches, each ending at a switch tower, then the last stretch to the stop ---------- */
    var U = function () { return W; };   /* world units are screen widths, read each frame (a turned phone keeps working) */
    var SEG = still ? 2.1 : 2.5, track = [], END = 0;
    function addStretch(x) {   /* a stretch of line: wind, keepsakes, then its switch tower */
      var i = track.length, st = { a: x, sw: x + SEG, gusts: [], picks: [] }, gl = still ? 0 : (i === 0 ? 1 : 2);
      for (var g = 0; g < gl; g++) { var g0 = x + 0.5 + g * 0.9 + rnd(0, 0.2); st.gusts.push({ lane: Math.floor(Math.random() * 3), a: g0, b: g0 + rnd(0.55, 0.75) }); }
      for (var p = 0; p < 4; p++) st.picks.push({ x: x + 0.35 + p * 0.45 + rnd(-0.05, 0.05), lane: Math.floor(Math.random() * 3), got: false, el: null });
      track.push(st); END = st.sw + 1.45; return st;
    }
    for (var i = 0, x = 0.4; i < n; i++) x = addStretch(x).sw + 0.55;
    var MAXSW = n + 2;   /* a miss brings one more switch tower (the job comes again as a new one), at most two more */
    var S = { s: 0, v: 0, lane: 1, y: LY[1], th: 0, om: 0, held: false, rival: 0.55, phase: 'ride', k: 0, job: null, ch: null, rights: 0, misses: 0, run: 0,
      kept: 0, boost: 0, boostV: 0, wob: 0, waitT: 0, ahead: false, fx: [], t: 0, loopT: 0, shortT: 0, inGust: -1, gustSaid: false, over: false, frames: 0, slow: 0, fps: 60, lastNow: 0, hist: [] };
    S.ahead = S.s > S.rival;

    /* ---------- input: keyboard, the pads, a swipe, a tap on a sign ---------- */
    function lane(d) { if (S.phase !== 'ride' && S.phase !== 'wait' && S.phase !== 'ask') return; var nl = clamp(S.lane + d, 0, 2); if (nl === S.lane) return; S.lane = nl; S.om += d * (still ? 0.6 : 1.6); snd('sfx-whoosh-2', 0.25); }
    function toLane(l) { if (l === S.lane) return; lane(l - S.lane); }
    function go(on) { var fresh = on && !S.held; S.held = !!on; if (fresh && (S.phase === 'wait' || (S.phase === 'ask' && S.armedAt && Date.now() - S.armedAt > 600))) { if (S.phase === 'ask') S.phase = 'wait'; commitSoon(); } }   /* review rev6: holding Go never passes a switch; only a NEW press after the signs are up (or a tap on a sign) takes a line */
    function key(e, down) {
      if (S.over || S.paused) return; var k = e.key;
      if (down && /^(ArrowUp|w|W)$/.test(k)) { e.preventDefault(); lane(-1); }
      else if (down && /^(ArrowDown|s|S)$/.test(k)) { e.preventDefault(); lane(1); }
      else if (down && /^[123]$/.test(k)) { e.preventDefault(); toLane(+k - 1); }
      else if (/^(ArrowRight|d|D| |Enter)$/.test(k)) { e.preventDefault(); if (!down || !e.repeat) go(down); }
    }
    var kd = function (e) { key(e, true); }, ku = function (e) { key(e, false); };
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    var upB = root.querySelector('.cr-up'), dnB = root.querySelector('.cr-dn'), goB = root.querySelector('.cr-go');
    upB.onclick = function () { lane(-1); upB.blur(); }; dnB.onclick = function () { lane(1); dnB.blur(); };
    goB.addEventListener('pointerdown', function (e) { e.preventDefault(); go(true); goB.classList.add('on'); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { goB.addEventListener(t, function () { go(false); goB.classList.remove('on'); }); });
    var sw0 = null; cv.addEventListener('pointerdown', function (e) { sw0 = { x: e.clientX, y: e.clientY }; });
    cv.addEventListener('pointerup', function (e) { if (!sw0) return; var dy = e.clientY - sw0.y, dx = e.clientX - sw0.x; sw0 = null; if (Math.abs(dy) > 30 && Math.abs(dy) > Math.abs(dx)) lane(dy < 0 ? -1 : 1); });

    function say(t, ms) { if (!t) return; sayEl.textContent = t; sayEl.classList.remove('on'); void sayEl.offsetWidth; sayEl.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(function () { sayEl.classList.remove('on'); }, ms || 2400); }

    /* ---------- the switch tower: the job, the three signs ---------- */
    function ask() {
      var e = o.make(); S.job = e; var c = window.CABLEBANK.choices(e); S.ch = shuffle(c.slice());
      S.phase = 'ask'; S.going = false; S.k0 = Date.now(); S.armedAt = 0; o.item && o.item();
      var head = '', lead = 'Switch tower ' + (S.k + 1) + ' of ' + n + '. ', pic = '';
      if (e.kind === 'read') { head = 'What time is it? Ride to that time.'; pic = o.face({ label: 'The watch shows ' + e.ans, small: true }); }
      else if (e.kind === 'set') head = 'The car leaves at <b>' + esc(e.ans) + '</b>. Find the watch that shows it.';
      else if (e.kind === 'later') head = esc(e.ask.replace(' Set the end.', '')) + ' <b>When does it end?</b>';
      else if (e.kind === 'long') head = esc(e.ask);
      else if (e.kind === 'cmp') head = '<b class="cr-big">' + esc(e.left) + ' ? ' + esc(e.right) + '</b><small>Change to ' + esc(window.CABLEBANK.U[e.u][3]) + ' first.</small>';
      else { head = '<b class="cr-big">' + esc(e.ask) + '</b>'; var th = o.thing && o.thing(e); if (th) pic = '<img class="cr-thing" src="' + th[0] + '" alt="' + esc(th[1]) + '">'; }
      askEl.innerHTML = '<div class="cr-qpic">' + pic + '</div><div class="cr-qtx"><em>' + esc(lead) + '</em><p>' + head + '</p></div><p class="cr-why" hidden></p>';
      askEl.hidden = false; askEl.classList.remove('ok', 'no');
      if (e.kind === 'read') { var sv = askEl.querySelector('svg'); if (sv) o.hands(sv, (e.h % 12) * 60 + e.m); }
      signsEl.innerHTML = S.ch.map(function (c, i) {
        var inner = c.clock ? o.face({ label: 'A watch at ' + c.label, small: true }) : '<b>' + esc(c.label) + '</b>';
        return '<button type="button" class="cr-sign' + (c.clock ? ' w' : '') + (e.kind === 'cmp' ? ' sg' : '') + '" data-i="' + i + '" aria-label="Line ' + (i + 1) + ': ' + esc(c.label) + '">' + inner + '</button>';
      }).join('');
      Array.prototype.forEach.call(signsEl.children, function (b, i) {
        var c = S.ch[i]; if (c.clock) { var sv2 = b.querySelector('svg'); if (sv2) o.hands(sv2, (c.clock[0] % 12) * 60 + c.clock[1]); }
        b.onclick = function () { if (S.phase !== 'ask' && S.phase !== 'wait') return; toLane(i); b.blur(); if (S.phase === 'wait') commitSoon(); };
      });
      var spk = e.kind === 'read' ? 'What time is it on the watch? Ride to that time.' : e.kind === 'set' ? 'The car leaves at ' + e.ans + '. Find the watch that shows it.' :
        e.kind === 'later' ? e.say.replace(/ Turn the hands to the end time\.$/, ' When does it end? Ride to that time.') : e.kind === 'cmp' ? e.say.replace(/ Tap <, = or >\.$/, ' Which line: less, the same, or more?') : e.say + ' Ride to the right answer.';
      try { window.STAGE && window.STAGE.speak && window.STAGE.speak(spk); } catch (er) {}
      snd('game-sfx-glide', 0.35);
    }
    function commitSoon() { if (S.phase === 'wait') { S.phase = 'ask'; S.going = true; hintEl.hidden = true; S.v = Math.max(S.v, 0.18); } }
    function commit() {
      var c = S.ch[S.lane], e = S.job, j = window.CABLEBANK.judge(e, c.v), el = signsEl.children[S.lane]; hintEl.hidden = true;
      Array.prototype.forEach.call(signsEl.children, function (b, i) { b.classList.add(i === S.lane ? 'took' : 'off'); b.disabled = true; });
      var why = askEl.querySelector('.cr-why');
      if (j.ok) {
        S.rights++; S.run++; askEl.classList.add('ok'); el.classList.add('ok'); o.right && o.right(el, e);
        var ex = S.run >= 3 && S.run % 3 === 0; S.phase = 'short'; S.shortT = ex ? 1.9 : 1.3; S.express = ex;
        snd('game-sfx-crystal', 0.6); snd(ex ? 'sfx-arcade-up-1' : 'sfx-whoosh', 0.5); say(line(ex ? 'express' : 'short'), 1800);
        burst(W * 0.3 + CW * 0.5, S.y * H + CW * 0.6, ex ? 46 : 26);
      } else {
        S.misses++; S.run = 0; askEl.classList.add('no'); el.classList.add('no');
        S.ch.forEach(function (c2, i) { if (c2.ok) signsEl.children[i].classList.add('right'); });   /* the mistake is seen: the right sign glows */
        why.hidden = false; why.innerHTML = '<b>' + esc(e.ans) + '</b> ' + esc(j.why) + ' <button type="button" class="cr-how">How to do it</button>';
        var hw = why.querySelector('.cr-how'); hw.onclick = function () { pause(); o.teach(e, false, resume); };
        var r = o.wrong ? o.wrong(el, e, j) || {} : {}; S.twice = !!r.twice;
        S.phase = 'loop'; S.loopT = still ? 2.6 : 3.2; snd('game-sfx-soft-miss', 0.5);
      }
    }
    function afterSwitch() {
      var tw = S.twice; S.twice = false; S.k++; S.phase = 'ride'; S.job = null;
      if (S.k >= track.length && S.rights < n && track.length < MAXSW) addStretch(track[track.length - 1].sw + 0.55);
      setTimeout(function () { if (S.phase !== 'ask' && S.phase !== 'wait') { askEl.hidden = true; signsEl.innerHTML = ''; } }, 700);
      if (tw) { pause(); o.teach(S.lastJob, true, resume); }
    }
    function pause() { S.paused = true; }
    function resume() { S.paused = false; S.lastNow = 0; try { root.focus({ preventScroll: true }); } catch (e) {} }

    /* ---------- sparks: one small pooled set, drawn on the canvas (none in Calm) ---------- */
    function burst(px, py, k) { if (still) return; for (var i = 0; i < k && S.fx.length < 120; i++) S.fx.push({ x: px, y: py, vx: rnd(-260, 260), vy: rnd(-300, 80), t: rnd(0.5, 0.9), c: i % 3 }); }

    /* ---------- the frame ---------- */
    var raf = 0;
    function cableY(l, wx) {   /* the line's height at world x: it sags between towers every 1.2 screens */
      var base = (l < 0 ? RY : LY[l]) * H, span = 1.2, u = ((wx % span) + span) % span / span, sag = (l < 0 ? 0.012 : 0.022) * H;
      return base + sag * 4 * u * (1 - u);
    }
    function frame(now) {
      raf = requestAnimationFrame(frame); if (S.over) return;
      var dt = S.lastNow ? Math.min(0.05, (now - S.lastNow) / 1000) : 1 / 60; S.lastNow = now;
      if (dt > 0) { var ms = dt * 1000; S.frames++; S.hist.push(ms); if (S.hist.length > 90) S.hist.shift(); if (ms > 34) S.slow++;
        if (S.frames % 30 === 0) { var av = S.hist.reduce(function (a, b) { return a + b; }, 0) / S.hist.length; S.fps = Math.round(1000 / av);
          if (S.fps < 38 && PR > 0.55) { PR = Math.max(0.5, PR - 0.25); size(); } } }   /* a slow Chromebook: the lines and sparks draw at a lower resolution; the signs never do */
      if (S.paused) return draw();
      step(dt); draw();
    }
    function step(dt) {
      S.t += dt; var st = track[S.k], cruise = still ? 0.24 : 0.30, push = still ? 0.36 : 0.46, want = S.held ? push : cruise;
      if (S.boost > 0) { S.boost -= dt; want += S.boostV; }
      if (S.wob > 0) { S.wob -= dt; want = 0.1; }
      /* the switch: the job comes up early; the car eases to a stop before the switch unless he is holding Go */
      if (st && S.phase === 'ride' && S.s >= st.sw - 1.7) ask();
      var stopAt = st ? st.sw - 0.14 : 1e9;
      if (st && (S.phase === 'ask' || S.phase === 'wait')) {
        if (S.going) want = Math.max(want, cruise);
        else if (S.phase !== 'wait' && S.s >= stopAt - 0.35) { want = Math.max(0.05, (stopAt - S.s) * 1.6); if (stopAt - S.s < 0.01) { S.phase = 'wait'; S.v = 0; S.waitT = 0; } }
        if (!S.armedAt && !S.held) S.armedAt = Date.now();   /* a new press counts only once Go was let go after the signs came up */
        if (S.phase === 'wait') { want = 0; S.waitT += dt; if (S.waitT > 1.2 && hintEl.hidden) hintEl.hidden = false; }
        if (S.s >= st.sw && S.phase === 'ask') { S.lastJob = S.job; commit(); }
      }
      if (S.phase === 'short') { want = (S.express ? 1.25 : 0.95); S.shortT -= dt; if (S.shortT <= 0) afterSwitch(); }
      if (S.phase === 'loop') { want = 0.1; S.loopT -= dt; if (S.loopT <= 0) afterSwitch(); }
      if (S.phase === 'arrive') want = Math.max(0.05, (END - S.s) * 1.2);
      var acc = want > S.v ? 0.9 : 1.4, dv = clamp(want - S.v, -acc * dt, acc * dt); S.v += dv;
      if (S.phase === 'wait') S.v = 0;
      var ds = S.v * dt; S.s += ds;
      /* Bunk Gimmel rides only while we do (no clock while he thinks); the long way round lets them gain, the shortcut leaves them behind */
      var moving = S.v > 0.02 || S.phase === 'loop';
      if (moving) S.rival += (S.phase === 'loop' ? 0.34 : 0.32) * dt * (still ? 0.8 : 1);
      if (S.rival > END) S.rival = END;
      var ah = S.s > S.rival; if (ah !== S.ahead && S.t > 1) { S.ahead = ah; say(line(ah ? 'pass' : 'passed')); if (ah) snd('sfx-bell-1', 0.4); }
      /* the swing: a damped pendulum, pushed by speeding up and slowing down, a change of line and the wind */
      var force = -dv / Math.max(dt, 1e-3) * 0.9, gust = 0, inG = -1;
      if (st) st.gusts.forEach(function (g, gi) { if (S.s >= g.a && S.s <= g.b) { if (g.lane === S.lane) { gust = Math.sin(S.t * 9) * (S.held ? 9 : 6); inG = gi; } else if (Math.abs(g.lane - S.lane) === 1 && !g.near) { g.near = true; if (S.s > g.a + 0.2 && Math.random() < 0.35) say(line('near'), 1400); } } });
      if (inG >= 0 && S.inGust !== inG) snd('game-sfx-wind', 0.45); S.inGust = inG;
      S.om += (-14 * S.th - 2.2 * S.om + force + gust) * dt; S.th += S.om * dt; S.th = clamp(S.th, -0.6, 0.6);
      if (Math.abs(S.th) > (still ? 0.55 : 0.36) && S.wob <= 0 && S.phase === 'ride') { S.wob = 1.1; S.om *= 0.4; snd('sfx-boing-1', 0.45); say(line('wobble')); }
      /* the line: the car slides to the line he chose */
      S.y += (LY[S.lane] - S.y) * Math.min(1, dt * 7);
      /* keepsakes */
      if (st) st.picks.forEach(function (p) { if (!p.got && p.lane === S.lane && Math.abs(p.x - S.s) < 0.035) { p.got = true; S.kept++; keepB.textContent = S.kept; keepS.textContent = S.kept === 1 ? keepName[0] : keepName[1]; S.boost = 1.0; S.boostV = 0.14; snd('sfx-coin-1', 0.45); burst(W * 0.3, S.y * H + CW * 0.4, 14); if (S.kept === 1 || Math.random() < 0.3) say(line('keep'), 1500); if (p.el) p.el.classList.add('got'); } });
      if (!st && S.phase === 'ride') { S.phase = 'arrive'; }
      if (S.phase === 'arrive' && END - S.s < 0.01) finish();
      /* sparks */
      for (var i = S.fx.length - 1; i >= 0; i--) { var f = S.fx[i]; f.t -= dt; if (f.t <= 0) { S.fx.splice(i, 1); continue; } f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 600 * dt; }
    }
    function sx(wx) { return W * 0.3 + (wx - S.s) * W; }
    function draw() {
      var c = cx; c.setTransform(PR, 0, 0, PR, 0, 0); c.clearRect(0, 0, W, H);
      var pr = clamp(S.s / END, 0, 1); imgB.style.opacity = String(clamp((pr - 0.3) / 0.45, 0, 1));
      bgEl.style.transform = 'translate3d(' + (-pr * 6).toFixed(2) + '%,0,0) scale(1.12)';
      /* the cables: towers every 1.2 screens; each line a gentle sag */
      c.lineCap = 'round';
      for (var l = -1; l < 3; l++) {
        c.strokeStyle = l < 0 ? 'rgba(30,34,48,.55)' : 'rgba(28,30,40,.9)'; c.lineWidth = l < 0 ? 2 : 3.2; c.beginPath();
        var w0 = S.s - 0.3 - ((S.s - 0.3) % 1.2 + 1.2) % 1.2;
        for (var wx = w0; sx(wx) < W + 10; wx += 1.2) { var x0 = sx(wx), x1 = sx(wx + 1.2), y0 = cableY(l, wx + 1e-4); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, y0 + (l < 0 ? 0.024 : 0.044) * H, x1, y0); }
        c.stroke();
      }
      /* wind: streaks across the line that has a gust */
      var st = track[S.k];
      if (st && !still) st.gusts.forEach(function (g) {
        var a = sx(g.a), b = sx(g.b); if (b < 0 || a > W) return; var y = LY[g.lane] * H; c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; c.beginPath();
        for (var q = 0; q < 14; q++) { var px = a + ((q * 97 + S.t * 520) % Math.max(1, b - a)), py = y - 0.03 * H + ((q * 37) % 100) / 100 * 0.16 * H; c.moveTo(b - (px - a), py); c.lineTo(b - (px - a) + 26, py); }
        c.stroke();
      });
      /* speed lines on the shortcut */
      if ((S.phase === 'short') && !still) { c.strokeStyle = S.express ? 'rgba(255,215,90,.8)' : 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath();
        for (var q2 = 0; q2 < 10; q2++) { var yy = S.y * H + (q2 - 5) * 9 + CW * 0.4, xx = W * 0.3 - 40 - ((q2 * 53 + S.t * 900) % 220); c.moveTo(xx, yy); c.lineTo(xx - 60, yy); } c.stroke(); }
      for (var i = 0; i < S.fx.length; i++) { var f = S.fx[i]; c.fillStyle = ['#ffd75a', '#ffffff', '#ff8a5c'][f.c]; c.globalAlpha = Math.min(1, f.t * 2); c.fillRect(f.x - 3, f.y - 3, 6, 6); } c.globalAlpha = 1;
      /* his car: hangs from the line, swings on its grip; dips down the shortcut, climbs the long way round */
      var dip = S.phase === 'short' ? Math.sin(Math.PI * clamp(1 - S.shortT / (S.express ? 1.9 : 1.3), 0, 1)) * 0.08 * H : 0;
      var lift = S.phase === 'loop' ? -Math.sin(Math.PI * clamp(1 - S.loopT / 3.2, 0, 1)) * 0.06 * H : 0;
      var cy0 = S.y * H + (cableY(S.lane, S.s) - LY[S.lane] * H) + dip + lift;
      carEl.style.transform = 'translate3d(' + (W * 0.3 - CW * 0.47).toFixed(1) + 'px,' + cy0.toFixed(1) + 'px,0) rotate(' + (S.th * 57.3).toFixed(2) + 'deg)';
      carEl.classList.toggle('wob', S.wob > 0);
      /* Bunk Gimmel on the high line */
      var rx = sx(S.rival); rivEl.style.transform = 'translate3d(' + (rx - CW * 0.34).toFixed(1) + 'px,' + cableY(-1, S.rival).toFixed(1) + 'px,0) rotate(' + (Math.sin(S.t * 1.7) * 4).toFixed(1) + 'deg)';
      var rv = rx > -CW && rx < W + CW; rivEl.style.visibility = rv ? 'visible' : 'hidden'; rtag.style.visibility = rv ? 'visible' : 'hidden';
      rtag.style.transform = 'translate3d(' + Math.min(rx - 50, W - 104).toFixed(1) + 'px,' + (cableY(-1, S.rival) - 30).toFixed(1) + 'px,0)';
      /* the strip: where we are, where they are */
      meEl.style.left = (pr * 100).toFixed(1) + '%'; themEl.style.left = (clamp(S.rival / END, 0, 1) * 100).toFixed(1) + '%';
      /* keepsakes on the lines */
      if (st) st.picks.forEach(function (p) {
        var px = sx(p.x); if (!p.el) { if (px > W + 60) return; p.el = document.createElement('i'); p.el.className = 'cr-pick'; p.el.style.setProperty('--k', keepI); picksEl.appendChild(p.el); }
        if (px < -80) { p.el.remove(); p.el = null; p.x = -9; return; }
        p.el.style.transform = 'translate3d(' + (px - 24).toFixed(1) + 'px,' + (LY[p.lane] * H + CW * 0.25 + Math.sin(S.t * 3 + p.x * 9) * 5).toFixed(1) + 'px,0)';
      });
      /* the signs: they hang where each line ends at the switch, and wait at the right edge until the tower comes into view */
      if (st && signsEl.children.length) {
        var swx = sx(st.sw) + CW * 1.15, bw = signsEl.children[0].offsetWidth || 120;
        Array.prototype.forEach.call(signsEl.children, function (b, i) {
          var bx = Math.min(swx, W - bw - (phone ? 6 : 18)), by = LY[i] * H + 10;
          b.style.transform = 'translate3d(' + bx.toFixed(1) + 'px,' + by.toFixed(1) + 'px,0)'; b.classList.toggle('mine', i === S.lane);
        });
      }
    }
    function finish() {
      if (S.over) return; S.over = true; cancelAnimationFrame(raf); removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('resize', onResize);
      var won = S.s >= S.rival - 1e-6; askEl.hidden = true; signsEl.innerHTML = '';
      try { var KS = JSON.parse(localStorage.getItem('cc-keeps') || '{}') || {}; KS[keepI] = (KS[keepI] || 0) + S.kept; localStorage.setItem('cc-keeps', JSON.stringify(KS)); } catch (e) {}
      var res = { rights: S.rights, misses: S.misses, won: won, kept: S.kept, keep: S.kept === 1 ? keepName[0] : keepName[1], fps: S.fps, slow: S.slow, frames: S.frames };
      api.last = res;
      root.insertAdjacentHTML('beforeend', '<div class="cr-done' + (won ? ' won' : '') + '" role="status"><b>' + esc(line(won ? 'win' : 'lose')) + '</b><span><i class="cr-kpic" style="--k:' + keepI + '"></i>' + S.kept + ' ' + esc(res.keep) + ' caught</span></div>');
      snd(won ? 'game-sfx-sparkle' : 'game-sfx-glide', 0.5); if (won) burst(W * 0.5, H * 0.45, 60);
      var t0 = performance.now(); (function fade(now) { draw(); if (now - t0 < 900) requestAnimationFrame(fade); })(t0);
      setTimeout(function () { api.active = null; done(res); }, still ? 900 : 2100);
    }
    api.active = S;
    api.debug = { state: function () { return { s: S.s, v: S.v, lane: S.lane, phase: S.phase, k: S.k, rival: S.rival, rights: S.rights, misses: S.misses, kept: S.kept, th: S.th, wob: S.wob > 0, fps: S.fps, slow: S.slow, frames: S.frames, end: END, choices: S.ch ? S.ch.map(function (c) { return { label: c.label, ok: c.ok }; }) : null, kind: S.job && S.job.kind, ahead: S.ahead }; },
      lane: toLane, go: go, right: function () { var i = (S.ch || []).findIndex(function (c) { return c.ok; }); if (i >= 0) toLane(i); return i; },
      wrong: function () { var i = (S.ch || []).findIndex(function (c) { return !c.ok; }); if (i >= 0) toLane(i); return i; }, track: track };
    snd('game-jingle-chapter', 0.45); say('Our car! \u25B2 \u25BC moves it up and down. Hold Go to ride faster.', 3200);
    try { root.focus({ preventScroll: true }); } catch (e) {}
    raf = requestAnimationFrame(frame);
  };
  window.CABLERUN = api;
})();
