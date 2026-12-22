/* v2/app/games/harbour/fx.js: THE HARBOUR PILOT's effects layer (seat G-HARBOUR, MONDAY section 2). One 2D canvas, ONE pooled and capped
   particle list (the same idea as GFX.fx in stage/gfx-kit.js, without three.js, so the lock game stays light on a slow Chromebook):
   spray where the water pours, a splash at the gate, the overflow when he fills too high, sand when the boat scrapes, snow and rain
   for the winter and storm chapters, and fireworks over the shul. Code draws only light and drops (RULES 17: no person or thing).
   The loop runs only while something is alive (no timers of its own while he thinks). Calm (GKIT.still) keeps a few drops, no fireworks
   storm, no weather. HBFX.count() and HBFX.fps() are read by the test. */
(function () {
  var cv = null, cx = null, P = [], CAP = 260, live = false, weather = null, last = 0, fpsAvg = 60, frames = 0, slow = 0;
  function calm() { try { return !!(window.GKIT && window.GKIT.still && window.GKIT.still()); } catch (e) { return false; } }
  function fit() { if (!cv) return; var r = cv.getBoundingClientRect(); if (cv.width !== Math.round(r.width) || cv.height !== Math.round(r.height)) { cv.width = Math.round(r.width); cv.height = Math.round(r.height); } }
  function mount(canvas) { cv = canvas; cx = cv.getContext('2d'); P.length = 0; weather = null; fit(); }
  function rel(el) { if (!cv || !el) return { x: 0, y: 0, w: 0, h: 0 }; var a = cv.getBoundingClientRect(), b = el.getBoundingClientRect(); return { x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height }; }
  function add(o) { if (P.length >= (calm() ? 40 : CAP)) return; P.push(o); }
  var COL = { water: ['#cfeaff', '#9fd2f5', '#ffffff', '#6db7e8'], sand: ['#c9a46a', '#a5814b', '#e0c28c'], fire: ['#ffd34d', '#ff8a3d', '#ff5d73', '#7fe08a', '#7ab8ff', '#ffffff'], gold: ['#ffd34d', '#fff3b0', '#ffb800'] };
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  /* spray: drops thrown up from a line (x, y, width), falling back with gravity */
  function spray(x, y, w, n, o) { o = o || {}; n = calm() ? Math.min(6, n) : n; for (var i = 0; i < n; i++) add({ k: 'd', x: x + Math.random() * w, y: y, vx: (Math.random() - 0.5) * (o.spread || 160), vy: -(o.up || 220) * (0.4 + Math.random() * 0.8),
    g: o.g || 620, r: 2 + Math.random() * (o.big || 3), life: 0.6 + Math.random() * 0.6, t: 0, c: pick(COL[o.col || 'water']) }); go(); }
  /* the overflow: a sheet of water over the right wall, falling down its face */
  function spill(x, y, n) { n = calm() ? 6 : n || 40; for (var i = 0; i < n; i++) add({ k: 'd', x: x + Math.random() * 10, y: y + Math.random() * 6, vx: 60 + Math.random() * 120, vy: -60 + Math.random() * 60, g: 900, r: 2 + Math.random() * 3, life: 0.9 + Math.random() * 0.5, t: 0, c: pick(COL.water) }); go(); }
  function firework(x, y, n) { if (calm()) { spray(x, y, 10, 8, { col: 'gold', up: 120 }); return; } n = n || 46; var c = pick(COL.fire), c2 = pick(COL.fire);
    for (var i = 0; i < n; i++) { var a = (i / n) * Math.PI * 2, s = 160 + Math.random() * 90; add({ k: 's', x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 140, r: 2.4, life: 1.1 + Math.random() * 0.5, t: 0, c: i % 3 ? c : c2 }); } go(); }
  /* a show over a point: several bursts in a row (the loop places them; no timers while he thinks: only at the end of a run or on a big cheer) */
  function show(x, y, w, n) { n = n || 5; for (var i = 0; i < n; i++) add({ k: 'f', x: x + (Math.random() - 0.5) * w, y: y + 120 + Math.random() * 40, vx: 0, vy: -320 - Math.random() * 60, g: 260, r: 2, life: 0.55 + i * 0.28, t: -i * 0.28, c: '#fff3b0', pop: 1 }); go(); }
  function setWeather(w) { weather = calm() ? null : w; if (weather) go(); }
  function go() { if (live || !cv) return; live = true; last = 0; requestAnimationFrame(loop); }
  function loop(now) {
    if (!cv || !cv.isConnected) { live = false; P.length = 0; return; }
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; if (last) { var ms = now - last; if (ms < 250) { frames++; fpsAvg = fpsAvg * 0.95 + (1000 / ms) * 0.05; if (ms > 34) slow++; } } last = now;
    if (calm()) { weather = null; for (var q = P.length - 1; q >= 0; q--) if (P[q].k === 'w' || P[q].k === 'r') P.splice(q, 1); }   /* Calm turned on mid-run: the weather stops at once */
    fit(); var W = cv.width, H = cv.height; cx.clearRect(0, 0, W, H);
    if (weather === 'snow' && Math.random() < 0.5) add({ k: 'w', x: Math.random() * W, y: -6, vx: (Math.random() - 0.5) * 30, vy: 40 + Math.random() * 30, g: 0, r: 1.5 + Math.random() * 2.5, life: H / 50, t: 0, c: '#ffffff' });
    if (weather === 'rain') for (var j = 0; j < 2; j++) add({ k: 'r', x: Math.random() * W * 1.2, y: -10, vx: -120, vy: 700 + Math.random() * 200, g: 0, r: 1, life: H / 650, t: 0, c: 'rgba(210,225,240,.55)' });
    for (var i = P.length - 1; i >= 0; i--) { var p = P[i]; p.t += dt; if (p.t < 0) continue; if (p.t > p.life || p.y > H + 20) { if (p.pop) firework(p.x, p.y); P.splice(i, 1); continue; }
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; var a = p.k === 'w' || p.k === 'r' ? 1 : Math.max(0, 1 - p.t / p.life);
      cx.globalAlpha = a; cx.fillStyle = p.c; cx.strokeStyle = p.c;
      if (p.k === 'r') { cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * 0.02, p.y - p.vy * 0.02); cx.stroke(); }
      else { cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill(); } }
    cx.globalAlpha = 1;
    if (P.length || weather) requestAnimationFrame(loop); else { live = false; cx.clearRect(0, 0, W, H); }
  }
  window.HBFX = { mount: mount, rel: rel, spray: spray, spill: spill, firework: firework, show: show, weather: setWeather,
    count: function () { return P.length; }, fps: function () { return { fps: Math.round(fpsAvg), frames: frames, slow: slow }; }, cap: function () { return CAP; } };
})();
