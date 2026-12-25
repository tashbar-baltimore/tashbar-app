/* v2/app/games/city/world.js: CITY RESCUE, the city (seat ADV-CITY, 2026-12-25). A top-down city the rescue truck drives through freely
   (no lanes): streets on a grid, rowhouse roofs, sidewalks, trees and lamps, a harbour on the south edge. Plain 2D canvas, drawn each
   frame only where the camera looks (a Chromebook draws about 15 blocks), lit at night by a light layer at half size (headlights, lamps,
   the fire, the light bar), with snow, rain and flood water. Three districts, each its own weather and time:
     0 Hydrant Row (snow, night)   1 The Shelter Depot (rain, dusk, flooded streets)   2 Harbor Low Streets (flood, dawn)
   The world is the map: 1 map centimeter is CM world units, so the ruler on the curb and the scale bar on the screen are true.
   API (window.CITYWORLD.create(canvas)): district(n), update(dt, input), render(), truck, objs, inter(i,j), P, SW, CM, NX, NY, fx(...),
   onStreet(x,y), stats (frames, draw ms). Nothing here knows the math; game.js puts the objects (ruler, fire, depot ...) in objs. */
(function () {
  var P = 300, SW = 72, CM = 64, NX = 6, NY = 5;   /* block pitch, street width, one map cm, intersections 0..NX by 0..NY */
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  var DIST = [
    { name: 'Hydrant Row', dark: 0.74, tint: '8,14,38', snow: true, roof: ['#e9eef5', '#dfe6ef', '#f2f5f9'], wall: '#7a4a3a', street: '#3b4150', walk: '#c9cfd8', water: 0 },
    { name: 'The Shelter Depot', dark: 0.6, tint: '14,22,40', rain: true, roof: ['#6d5a4e', '#5b4f49', '#7b5d48', '#4f5866', '#6a6f78'], wall: '#8a5a44', street: '#30353f', walk: '#8d939c', water: 1 },
    { name: 'Harbor Low Streets', dark: 0.34, tint: '60,40,70', dawn: true, roof: ['#8b5e4a', '#6f6a64', '#9a6b4f', '#5d6b78', '#7c7f86'], wall: '#9a6a4c', street: '#3a3f48', walk: '#9aa0a8', water: 2 }
  ];

  function create(cv) {
    var g = cv.getContext('2d', { alpha: false }), lc = document.createElement('canvas'), lg = lc.getContext('2d');
    var W = { P: P, SW: SW, CM: CM, NX: NX, NY: NY, d: 0, D: DIST[0], t: 0, calm: false, quality: 1, stats: { frames: 0, ms: 0, slow: 0 },
      truck: { x: P, y: P, h: 0, v: 0, steer: 0, bank: 0, boost: 0, cargo: 0, cargoMax: 1, slow: 0, siren: true, ladder: false, gold: false, bumped: 0 },
      cam: { x: P, y: P, z: 1, snap: true }, objs: {}, blocks: [], lots: [], trees: [], lamps: [], water: [], parts: [], drops: [] };
    W.inter = function (i, j) { return { x: i * P, y: j * P }; };
    /* ---------- the district: blocks, lots (rowhouses), trees, lamps, flood water ---------- */
    W.district = function (n) {
      W.d = n; W.D = DIST[n]; var r = rng(1234 + n * 977); W.blocks = []; W.lots = []; W.trees = []; W.lamps = []; W.water = []; W.parts = []; W.objs = {};
      for (var i = 0; i < NX; i++) for (var j = 0; j < NY; j++) {
        var x0 = i * P + SW / 2, y0 = j * P + SW / 2, s = P - SW, b = { x: x0, y: y0, w: s, h: s, i: i, j: j };
        if (n === 2 && j === NY - 1) { b.harbour = true; }   /* the harbour: the south row is water and piers */
        W.blocks.push(b);
        if (b.harbour) continue;
        /* rowhouses round the block: a ring of lots, each its own roof colour, a chimney, a back garden */
        var walk = 16, ix = x0 + walk, iy = y0 + walk, is = s - 2 * walk, depth = 74;
        var per = 4 + Math.floor(r() * 2), lw = is / per;
        for (var k = 0; k < per; k++) {
          W.lots.push({ x: ix + k * lw, y: iy, w: lw - 2, h: depth, c: W.D.roof[Math.floor(r() * W.D.roof.length)], ch: r(), side: 0, b: b, candle: r() < 0.22 });
          W.lots.push({ x: ix + k * lw, y: iy + is - depth, w: lw - 2, h: depth, c: W.D.roof[Math.floor(r() * W.D.roof.length)], ch: r(), side: 2, b: b, candle: r() < 0.22 });
        }
        var per2 = 2, lh = (is - 2 * depth) / per2;
        for (k = 0; k < per2; k++) {
          W.lots.push({ x: ix, y: iy + depth + k * lh, w: depth, h: lh - 2, c: W.D.roof[Math.floor(r() * W.D.roof.length)], ch: r(), side: 3, b: b });
          W.lots.push({ x: ix + is - depth, y: iy + depth + k * lh, w: depth, h: lh - 2, c: W.D.roof[Math.floor(r() * W.D.roof.length)], ch: r(), side: 1, b: b });
        }
        b.yard = { x: ix + depth + 6, y: iy + depth + 6, w: is - 2 * depth - 12, h: is - 2 * depth - 12 };
        for (k = 0; k < 3; k++) W.trees.push({ x: b.yard.x + 14 + r() * (b.yard.w - 28), y: b.yard.y + 14 + r() * (b.yard.h - 28), r: 13 + r() * 9, c: r() });
        W.trees.push({ x: x0 + 8, y: y0 + 8, r: 10, c: r() }); W.trees.push({ x: x0 + s - 8, y: y0 + s - 8, r: 10, c: r() });
      }
      for (i = 0; i <= NX; i++) for (j = 0; j <= NY; j++) { W.lamps.push({ x: i * P + SW / 2 + 6, y: j * P + SW / 2 + 6 }); W.lamps.push({ x: i * P + P / 2, y: j * P - SW / 2 - 6 }); }
      W.truck.slow = 0;
    };
    W.inBlock = function (x, y, pad) { pad = pad || 0;
      var i = Math.floor(x / P), j = Math.floor(y / P), lx = x - i * P, ly = y - j * P;
      if (i < 0 || j < 0 || i >= NX || j >= NY) return true;
      return lx > SW / 2 - pad && lx < P - SW / 2 + pad && ly > SW / 2 - pad && ly < P - SW / 2 + pad; };
    W.onStreet = function (x, y) { return !W.inBlock(x, y, 0) && x >= -SW / 2 && y >= -SW / 2 && x <= NX * P + SW / 2 && y <= NY * P + SW / 2; };
    W.depthAt = function (x, y) { var dmax = 0; W.water.forEach(function (w) { if (x > w.x && x < w.x + w.w && y > w.y && y < w.y + w.h) dmax = Math.max(dmax, w.deep); }); return dmax; };

    /* ---------- the truck: gas, brake, reverse, steer; it slides along walls, never through them ---------- */
    W.update = function (dt, I) {
      W.t += dt; var T = W.truck;
      var max = T.boost > 0 ? 330 : I.crawl ? 55 : 215, dep = W.depthAt(T.x, T.y);
      if (dep > 0 && !T.highWheels) max = Math.min(max, dep > 1 ? 60 : 120);
      if (T.slow > 0) max = Math.min(max, T.slow);
      if (I.lock) max = 0;
      if (I.gas && !I.lock) T.v += (T.v < 0 ? 520 : I.crawl ? 130 : 260) * dt;   /* Shift: a gentle crawl for stopping on a mark */
      else if (I.brake) T.v -= (T.v > 0 ? 520 : 140) * dt;
      else T.v -= Math.sign(T.v) * Math.min(Math.abs(T.v), 150 * dt);
      T.v = clamp(T.v, I.lock ? 0 : -70, max + (T.v > max ? 0 : 0)); if (T.v > max) T.v = Math.max(max, T.v - 600 * dt);
      var grip = clamp(Math.abs(T.v) / 70, 0, 1), turn = (I.right ? 1 : 0) - (I.left ? 1 : 0);
      T.steer = lerp(T.steer, turn, clamp(dt * 10, 0, 1));
      T.h += T.steer * grip * 2.5 * dt * (T.v < 0 ? -1 : 1);
      T.bank = lerp(T.bank, T.steer * grip, clamp(dt * 6, 0, 1));
      if (T.boost > 0) T.boost -= dt;
      var nx = T.x + Math.cos(T.h) * T.v * dt, ny = T.y + Math.sin(T.h) * T.v * dt;
      /* two circles (front, back) against the blocks: push out, lose speed, a bump */
      var hit = false;
      for (var pass = 0; pass < 2; pass++) [-13, 13].forEach(function (o) {
        var cx = nx + Math.cos(T.h) * o, cy = ny + Math.sin(T.h) * o, rad = 11;
        W.blocks.forEach(function (b) { if (cx < b.x - 30 || cx > b.x + b.w + 30 || cy < b.y - 30 || cy > b.y + b.h + 30) return;
          var qx = clamp(cx, b.x, b.x + b.w), qy = clamp(cy, b.y, b.y + b.h), dx = cx - qx, dy = cy - qy, dd = dx * dx + dy * dy;
          if (dd < rad * rad) { var L = Math.sqrt(dd) || 0.001; if (dd < 0.0001) { dx = 0; dy = -1; L = 1; } var push = rad - L; nx += dx / L * push; ny += dy / L * push; hit = true; } });
      });
      nx = clamp(nx, -SW / 2 + 12, NX * P + SW / 2 - 12); ny = clamp(ny, -SW / 2 + 12, NY * P + SW / 2 - 12);
      if (hit) { if (Math.abs(T.v) > 60 && W.t - T.bumped > 0.5) { T.bumped = W.t; W.onBump && W.onBump(); W.fx('dust', T.x + Math.cos(T.h) * 22, T.y + Math.sin(T.h) * 22, 6); } T.v *= Math.pow(0.2, dt * 6); }
      T.x = nx; T.y = ny;
      /* weather and wheel spray */
      if (Math.abs(T.v) > 60 && !W.calm && Math.random() < dt * 30) { if (dep > 0) W.fx('splash', T.x - Math.cos(T.h) * 22, T.y - Math.sin(T.h) * 22, 2); else if (W.D.snow) W.fx('snowpuff', T.x - Math.cos(T.h) * 22, T.y - Math.sin(T.h) * 22, 1); }
      if (T.boost > 0 && !W.calm && Math.random() < dt * 40) W.fx('spark', T.x - Math.cos(T.h) * 24, T.y - Math.sin(T.h) * 24, 2);
      for (var k = W.parts.length - 1; k >= 0; k--) { var p = W.parts[k]; p.t += dt; if (p.t > p.life) { W.parts.splice(k, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - dt * (p.drag || 0); p.vy *= 1 - dt * (p.drag || 0); }
      /* the camera follows, a little ahead of the truck */
      var ax = T.x + Math.cos(T.h) * T.v * 0.45, ay = T.y + Math.sin(T.h) * T.v * 0.45, C = W.cam;
      if (C.snap) { C.x = ax; C.y = ay; C.snap = false; } else { var f = clamp(dt * (W.calm ? 2.5 : 4), 0, 1); C.x = lerp(C.x, ax, f); C.y = lerp(C.y, ay, f); }
      C.m = C.m || 1; C.m += (W.zoom - C.m) * clamp(dt * 2.5, 0, 1); C.z = (C.base || 1) * C.m;
      if (W.focus) { C.x = lerp(C.x, W.focus.x, clamp(dt * 3, 0, 1)); C.y = lerp(C.y, W.focus.y, clamp(dt * 3, 0, 1)); }
    };
    /* ---------- effects: a capped pool (Calm: none) ---------- */
    W.fx = function (kind, x, y, n) {
      if (W.calm && kind !== 'spray') return; var cap = W.quality > 0.6 ? 420 : 180;
      for (var i = 0; i < n && W.parts.length < cap; i++) {
        var a = Math.random() * Math.PI * 2, s = Math.random();
        var p = { kind: kind, x: x, y: y, vx: Math.cos(a) * s * 40, vy: Math.sin(a) * s * 40, t: 0, life: 0.8, r: 3, drag: 1.5 };
        if (kind === 'smoke') { p.vx = 8 + Math.random() * 14; p.vy = -10 - Math.random() * 18; p.life = 3 + Math.random() * 2; p.r = 10 + Math.random() * 10; p.drag = 0.2; }
        if (kind === 'flame') { p.vx = (Math.random() - 0.5) * 20; p.vy = -20 - Math.random() * 30; p.life = 0.6 + Math.random() * 0.5; p.r = 5 + Math.random() * 7; }
        if (kind === 'steam') { p.vx = 10 + Math.random() * 10; p.vy = -18 - Math.random() * 14; p.life = 2.4; p.r = 12 + Math.random() * 8; p.drag = 0.3; }
        if (kind === 'spray') { p.life = 0.5; p.r = 2.5; p.drag = 0; }
        if (kind === 'spark') { p.vx = Math.cos(a) * (60 + 140 * s); p.vy = Math.sin(a) * (60 + 140 * s); p.life = 0.5 + s * 0.4; p.r = 2; p.c = ['#ffd54a', '#fff3b0', '#ff9f43', '#7fd3ff'][i % 4]; }
        if (kind === 'confetti') { p.vx = Math.cos(a) * (80 + 160 * s); p.vy = Math.sin(a) * (80 + 160 * s); p.life = 1.2 + s; p.r = 3; p.c = ['#ffd54a', '#ff6b6b', '#4dabf7', '#69db7c', '#ffffff'][i % 5]; p.drag = 1.2; }
        if (kind === 'splash') { p.life = 0.5; p.r = 2.5; p.vx *= 2; p.vy *= 2; }
        if (kind === 'snowpuff' || kind === 'dust') { p.life = 0.7; p.r = 5; }
        if (kind === 'ring') { p.vx = p.vy = 0; p.life = 1.1; p.r = 6; }
        W.parts.push(p);
      }
    };
    W.spray = function (x0, y0, x1, y1) { if (W.parts.length > 400) return; var p = { kind: 'spray', x: x0, y: y0, vx: (x1 - x0) * 2 + (Math.random() - 0.5) * 30, vy: (y1 - y0) * 2 + (Math.random() - 0.5) * 30, t: 0, life: 0.5, r: 2.2, drag: 0 }; W.parts.push(p); };

    /* ---------- drawing ---------- */
    var Wd = 0, Hd = 0, dpr = 1;
    W.resize = function () { dpr = Math.min(window.devicePixelRatio || 1, W.quality > 0.6 ? 1.5 : 1); Wd = cv.clientWidth || innerWidth; Hd = cv.clientHeight || innerHeight;
      cv.width = Math.round(Wd * dpr); cv.height = Math.round(Hd * dpr); lc.width = Math.ceil(Wd / 2); lc.height = Math.ceil(Hd / 2);
      W.cam.base = clamp(Math.max(Wd, Hd) / 860, 0.62, 1.9); W.cam.z = W.cam.base * (W.cam.m || 1); };
    W.zoom = 1;   /* the game asks for a wider look (the whole ruler street) with W.zoom < 1; the camera eases to it */
    W.toScreen = function (x, y) { var C = W.cam; return { x: (x - C.x) * C.z + Wd / 2, y: (y - C.y) * C.z + Hd / 2 }; };
    function rect(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
    function roundRect(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    function view() { var C = W.cam, hw = Wd / 2 / C.z + 60, hh = Hd / 2 / C.z + 60; return { x0: C.x - hw, x1: C.x + hw, y0: C.y - hh, y1: C.y + hh }; }
    function vis(v, x, y, w, h) { return x + w > v.x0 && x < v.x1 && y + h > v.y0 && y < v.y1; }
    function drawGround(v) {
      var D = W.D;
      rect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0, D.street);
      /* lane lines and crosswalks */
      g.strokeStyle = D.snow ? 'rgba(255,255,255,.18)' : 'rgba(255,214,90,.55)'; g.lineWidth = 2; g.setLineDash([16, 14]);
      for (var j = 0; j <= NY; j++) { var y = j * P; if (y < v.y0 - 40 || y > v.y1 + 40) continue; g.beginPath(); g.moveTo(Math.max(v.x0, -SW), y); g.lineTo(Math.min(v.x1, NX * P + SW), y); g.stroke(); }
      for (var i = 0; i <= NX; i++) { var x = i * P; if (x < v.x0 - 40 || x > v.x1 + 40) continue; g.beginPath(); g.moveTo(x, Math.max(v.y0, -SW)); g.lineTo(x, Math.min(v.y1, NY * P + SW)); g.stroke(); }
      g.setLineDash([]);
      g.fillStyle = D.snow ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.28)';
      for (i = 0; i <= NX; i++) for (j = 0; j <= NY; j++) { var cx = i * P, cy = j * P; if (!vis(v, cx - SW, cy - SW, 2 * SW, 2 * SW)) continue;
        for (var k = -3; k <= 3; k++) { g.fillRect(cx + k * 9 - 3, cy - SW / 2 - 16, 6, 12); g.fillRect(cx + k * 9 - 3, cy + SW / 2 + 4, 6, 12); g.fillRect(cx - SW / 2 - 16, cy + k * 9 - 3, 12, 6); g.fillRect(cx + SW / 2 + 4, cy + k * 9 - 3, 12, 6); } }
      if (D.snow) { /* snow along the curbs, ploughed in the middle */
        g.fillStyle = 'rgba(240,246,255,.55)';
        W.blocks.forEach(function (b) { if (!vis(v, b.x - 14, b.y - 14, b.w + 28, b.h + 28)) return; g.fillRect(b.x - 12, b.y - 12, b.w + 24, 10); g.fillRect(b.x - 12, b.y + b.h + 2, b.w + 24, 10); g.fillRect(b.x - 12, b.y, 10, b.h); g.fillRect(b.x + b.w + 2, b.y, 10, b.h); });
      }
    }
    function drawWater(v) {
      var t = W.t;
      W.water.forEach(function (w) { if (!vis(v, w.x, w.y, w.w, w.h)) return;
        g.fillStyle = w.deep > 1 ? 'rgba(48,96,140,.82)' : 'rgba(70,120,160,.55)'; roundRect(w.x, w.y, w.w, w.h, 18); g.fill();
        g.strokeStyle = 'rgba(200,230,255,.35)'; g.lineWidth = 1.5;
        for (var k = 0; k < 4; k++) { var rx = w.x + ((k * 97 + t * 14) % w.w), ry = w.y + ((k * 53 + t * 9) % w.h); g.beginPath(); g.ellipse(rx, ry, 10 + (t * 6 + k * 5) % 14, 4 + (t * 3 + k) % 5, 0, 0, Math.PI * 2); g.stroke(); }
      });
    }
    function drawBlock(b, v) {
      var D = W.D;
      if (b.harbour) { /* the harbour: deep water, wooden piers, small boats */
        g.fillStyle = '#1f4f6e'; g.fillRect(b.x - SW / 2, b.y + 10, b.w + SW, b.h + SW);
        g.strokeStyle = 'rgba(190,225,255,.25)'; g.lineWidth = 2; for (var k = 0; k < 5; k++) { var yy = b.y + 30 + k * 40 + Math.sin(W.t + k + b.i) * 4; g.beginPath(); g.moveTo(b.x - SW / 2, yy); for (var xx = 0; xx <= b.w + SW; xx += 30) g.lineTo(b.x - SW / 2 + xx, yy + Math.sin(xx / 30 + W.t * 2 + k) * 3); g.stroke(); }
        g.fillStyle = '#7a5a3c'; g.fillRect(b.x + b.w / 2 - 12, b.y - 6, 24, b.h * 0.55);
        g.fillStyle = '#e8e2d4'; g.save(); g.translate(b.x + b.w / 2 + 40, b.y + b.h * 0.35 + Math.sin(W.t * 1.3 + b.i) * 2); g.beginPath(); g.ellipse(0, 0, 30, 11, 0.1, 0, Math.PI * 2); g.fill(); g.fillStyle = '#c0392b'; g.fillRect(-8, -5, 16, 10); g.restore();
        return;
      }
      g.fillStyle = D.walk; g.fillRect(b.x, b.y, b.w, b.h);
      g.fillStyle = D.snow ? '#eef3f8' : '#55703f'; g.fillRect(b.yard.x - 6, b.yard.y - 6, b.yard.w + 12, b.yard.h + 12);
    }
    function drawLot(L) {
      var sh = 7, wall = L.wall || (L.wall = ['#8e4b3a', '#7d4536', '#9a5a40', '#6f4a3f', '#8a5d48'][Math.floor(L.ch * 5)]);
      /* the front wall on the street side (rowhouse brick), with its windows: the city has colour even under snow */
      var fx = L.x, fy = L.y, fw = L.w, fh = L.h, F = 9;
      if (L.side === 0) { fh = F; fy = L.y - F + 2; } else if (L.side === 2) { fy = L.y + L.h - 2; fh = F; } else if (L.side === 3) { fw = F; fx = L.x - F + 2; } else { fx = L.x + L.w - 2; fw = F; }
      g.fillStyle = wall; g.fillRect(fx, fy, fw, fh);
      g.fillStyle = L.candle && W.powerOut ? '#ffcf6b' : (W.powerOut ? '#2a2f3d' : '#ffd98a');
      var nwin = Math.max(2, Math.floor((L.side % 2 ? fh : fw) / 14));
      for (var q = 0; q < nwin; q++) { var u = (q + 0.5) / nwin; if (L.side % 2) g.fillRect(fx + 2, fy + fh * u - 2, fw - 4, 4); else g.fillRect(fx + fw * u - 2, fy + 2, 4, fh - 4); }
      g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(L.x + sh, L.y + sh, L.w, L.h);
      g.fillStyle = L.c; g.fillRect(L.x, L.y, L.w, L.h);
      /* the ridge of the roof and its two slopes */
      var horiz = L.side === 0 || L.side === 2;
      g.fillStyle = 'rgba(0,0,0,.12)'; if (horiz) g.fillRect(L.x, L.y + L.h / 2, L.w, L.h / 2); else g.fillRect(L.x + L.w / 2, L.y, L.w / 2, L.h);
      g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.5; g.beginPath(); if (horiz) { g.moveTo(L.x + 3, L.y + L.h / 2); g.lineTo(L.x + L.w - 3, L.y + L.h / 2); } else { g.moveTo(L.x + L.w / 2, L.y + 3); g.lineTo(L.x + L.w / 2, L.y + L.h - 3); } g.stroke();
      g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; g.strokeRect(L.x + 0.5, L.y + 0.5, L.w - 1, L.h - 1);
      var cx = L.x + L.w * (0.2 + L.ch * 0.6), cy = horiz ? L.y + L.h * 0.25 : L.y + L.h * (0.2 + L.ch * 0.6), ccx = horiz ? cx : L.x + L.w * 0.25;
      g.fillStyle = '#5a3a2e'; g.fillRect(ccx - 5, cy - 5, 10, 10); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(ccx - 3, cy - 3, 6, 6);
      if (L.lit) { g.fillStyle = 'rgba(255,214,120,.9)'; g.fillRect(L.x + L.w / 2 - 6, L.y + L.h / 2 - 4, 12, 8); }
    }
    function drawTree(t) {
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.arc(t.x + 5, t.y + 5, t.r, 0, Math.PI * 2); g.fill();
      var gr = g.createRadialGradient(t.x - t.r * 0.3, t.y - t.r * 0.3, 2, t.x, t.y, t.r);
      if (W.D.snow) { gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#dfe9f2'); gr.addColorStop(1, '#7d93a8'); }
      else { gr.addColorStop(0, t.c > 0.5 ? '#7fb35a' : '#6aa36b'); gr.addColorStop(1, '#2f5a33'); }
      g.fillStyle = gr; g.beginPath(); g.arc(t.x, t.y, t.r, 0, Math.PI * 2); g.fill();
    }
    function drawTruck() {
      var T = W.truck, t = W.t;
      g.save(); g.translate(T.x, T.y); g.rotate(T.h);
      g.fillStyle = 'rgba(0,0,0,.35)'; roundRect(-22 + 5, -11 + 6, 48, 24, 5); g.fill();
      g.save(); g.scale(1, 1 - Math.abs(T.bank) * 0.06); g.rotate(T.bank * 0.04);
      /* wheels, body, cab, ladder, light bar */
      g.fillStyle = '#1b1b1f'; [[-15, -12], [-15, 9], [11, -12], [11, 9]].forEach(function (w) { g.fillRect(w[0], w[1], 9, 4); });
      g.fillStyle = T.gold ? '#b7202a' : '#c62828'; roundRect(-23, -10, 46, 20, 5); g.fill();
      g.fillStyle = T.gold ? '#f3c443' : '#f0f0f0'; g.fillRect(-23, -2, 34, 3);
      g.fillStyle = '#8f1d1d'; roundRect(10, -9, 13, 18, 4); g.fill();
      g.fillStyle = '#9fd3ff'; roundRect(16, -7, 5, 14, 2); g.fill();
      if (T.ladder) { g.fillStyle = '#d9d9d9'; g.fillRect(-20, -5, 28, 2); g.fillRect(-20, 3, 28, 2); for (var k = -19; k < 8; k += 5) g.fillRect(k, -5, 1.6, 10); }
      /* cargo on the bed: one small crate per pallet loaded */
      if (T.cargo > 0) { var n = Math.min(T.cargo, 8); for (k = 0; k < n; k++) { g.fillStyle = k % 2 ? '#c8a06a' : '#b88a52'; g.fillRect(-21 + (k % 4) * 7.5, k < 4 ? -8 : 1, 6.5, 6.5); g.strokeStyle = 'rgba(0,0,0,.35)'; g.strokeRect(-21 + (k % 4) * 7.5, k < 4 ? -8 : 1, 6.5, 6.5); } }
      var on = T.siren && Math.floor(t * 6) % 2 === 0;
      g.fillStyle = on ? '#ff3b3b' : '#4dabf7'; g.fillRect(8, -8, 3, 7); g.fillStyle = on ? '#4dabf7' : '#ff3b3b'; g.fillRect(8, 1, 3, 7);
      g.restore(); g.restore();
    }
    function drawParts(v, layer) {
      for (var i = 0; i < W.parts.length; i++) { var p = W.parts[i], k = p.t / p.life; if (p.x < v.x0 || p.x > v.x1 || p.y < v.y0 || p.y > v.y1) continue;
        if (layer === 'low' && !(p.kind === 'splash' || p.kind === 'snowpuff' || p.kind === 'dust' || p.kind === 'ring')) continue;
        if (layer === 'high' && (p.kind === 'splash' || p.kind === 'snowpuff' || p.kind === 'dust' || p.kind === 'ring')) continue;
        var a = 1 - k;
        if (p.kind === 'smoke') { g.fillStyle = 'rgba(60,60,66,' + (0.45 * a) + ')'; g.beginPath(); g.arc(p.x, p.y, p.r * (1 + k * 1.6), 0, 7); g.fill(); }
        else if (p.kind === 'steam') { g.fillStyle = 'rgba(235,240,248,' + (0.5 * a) + ')'; g.beginPath(); g.arc(p.x, p.y, p.r * (1 + k), 0, 7); g.fill(); }
        else if (p.kind === 'flame') { g.fillStyle = k < 0.4 ? 'rgba(255,230,120,' + a + ')' : 'rgba(255,120,40,' + a + ')'; g.beginPath(); g.arc(p.x, p.y, p.r * (1 - k * 0.6), 0, 7); g.fill(); }
        else if (p.kind === 'spray' || p.kind === 'splash') { g.fillStyle = 'rgba(190,225,255,' + (0.85 * a) + ')'; g.fillRect(p.x - p.r / 2, p.y - p.r / 2, p.r, p.r); }
        else if (p.kind === 'snowpuff') { g.fillStyle = 'rgba(255,255,255,' + (0.7 * a) + ')'; g.beginPath(); g.arc(p.x, p.y, p.r * (1 + k), 0, 7); g.fill(); }
        else if (p.kind === 'dust') { g.fillStyle = 'rgba(200,190,170,' + (0.6 * a) + ')'; g.beginPath(); g.arc(p.x, p.y, p.r * (1 + k), 0, 7); g.fill(); }
        else if (p.kind === 'ring') { g.strokeStyle = 'rgba(255,230,120,' + a + ')'; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.y, 8 + k * 40, 0, 7); g.stroke(); }
        else { g.fillStyle = p.c || '#ffd54a'; g.globalAlpha = a; g.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); g.globalAlpha = 1; }
      }
    }
    /* the light layer: darkness with holes, then coloured glows added on top */
    function drawLights(v, lights) {
      var C = W.cam, D = W.D, s = 0.5, dk = W.dayFade == null ? D.dark : D.dark * W.dayFade;
      lg.setTransform(1, 0, 0, 1, 0, 0); lg.globalCompositeOperation = 'source-over'; lg.clearRect(0, 0, lc.width, lc.height);
      lg.fillStyle = 'rgba(' + D.tint + ',' + dk + ')'; lg.fillRect(0, 0, lc.width, lc.height);
      lg.globalCompositeOperation = 'destination-out';
      lights.forEach(function (L) { var p = W.toScreen(L.x, L.y), r = L.r * C.z; if (p.x < -r || p.y < -r || p.x > Wd + r || p.y > Hd + r) return;
        var gr = lg.createRadialGradient(p.x * s, p.y * s, 0, p.x * s, p.y * s, r * s); gr.addColorStop(0, 'rgba(0,0,0,' + (L.a || 0.9) + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        lg.fillStyle = gr; if (L.cone != null) { lg.beginPath(); lg.moveTo(p.x * s, p.y * s); lg.arc(p.x * s, p.y * s, r * s, L.cone - 0.42, L.cone + 0.42); lg.closePath(); lg.fill(); } else lg.fillRect(p.x * s - r * s, p.y * s - r * s, r * 2 * s, r * 2 * s); });
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(lc, 0, 0, cv.width, cv.height);
      if (W.calm) return;
      g.globalCompositeOperation = 'lighter';
      lights.forEach(function (L) { if (!L.c) return; var p = W.toScreen(L.x, L.y), r = L.r * C.z * 0.8; if (p.x < -r || p.y < -r || p.x > Wd + r || p.y > Hd + r) return;
        var gr = g.createRadialGradient(p.x * dpr, p.y * dpr, 0, p.x * dpr, p.y * dpr, r * dpr); gr.addColorStop(0, L.c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect((p.x - r) * dpr, (p.y - r) * dpr, 2 * r * dpr, 2 * r * dpr); });
      g.globalCompositeOperation = 'source-over';
    }
    function drawWeather() {
      if (W.calm) return; var D = W.D, n = W.quality > 0.6 ? 140 : 60;
      while (W.drops.length < n) W.drops.push({ x: Math.random() * Wd, y: Math.random() * Hd, s: 0.4 + Math.random() * 0.6 });
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (D.snow) { g.fillStyle = 'rgba(255,255,255,.85)'; W.drops.forEach(function (d) { d.y += 40 * d.s / 60 * 1.2; d.x += Math.sin(W.t + d.s * 9) * 0.4 - 0.25; if (d.y > Hd) { d.y = -4; d.x = Math.random() * Wd; } if (d.x < 0) d.x += Wd; g.beginPath(); g.arc(d.x, d.y, 1 + d.s * 1.6, 0, 7); g.fill(); }); }
      else if (D.rain) { g.strokeStyle = 'rgba(190,210,240,.45)'; g.lineWidth = 1; g.beginPath(); W.drops.forEach(function (d) { d.y += 14 * d.s + 6; d.x -= 2; if (d.y > Hd) { d.y = -10; d.x = Math.random() * (Wd + 60); } g.moveTo(d.x, d.y); g.lineTo(d.x - 3, d.y + 10 * d.s + 4); }); g.stroke(); }
    }
    W.render = function () {
      var t0 = performance.now(); if (!Wd) W.resize();
      var C = W.cam, v = view(), O = W.objs;
      g.setTransform(C.z * dpr, 0, 0, C.z * dpr, (Wd / 2 - C.x * C.z) * dpr, (Hd / 2 - C.y * C.z) * dpr);
      drawGround(v); drawWater(v);
      W.blocks.forEach(function (b) { if (vis(v, b.x - SW / 2, b.y, b.w + SW, b.h + SW)) drawBlock(b, v); });
      if (W.drawUnder) W.drawUnder(g, v);
      drawParts(v, 'low');
      W.trees.forEach(function (t) { if (vis(v, t.x - 30, t.y - 30, 60, 60) && t.x) { /* drawn after the roofs */ } });
      W.lots.forEach(function (L) { if (vis(v, L.x, L.y, L.w + 8, L.h + 8)) drawLot(L); });
      W.trees.forEach(function (t) { if (vis(v, t.x - 30, t.y - 30, 60, 60)) drawTree(t); });
      if (W.drawMid) W.drawMid(g, v);
      drawTruck();
      drawParts(v, 'high');
      if (W.drawOver) W.drawOver(g, v);
      /* lights: lamps (dimmed where the power is out), headlights, the light bar, whatever the game adds */
      var T = W.truck, lights = [];
      if (!W.powerOut) W.lamps.forEach(function (l) { if (vis(v, l.x - 80, l.y - 80, 160, 160)) lights.push({ x: l.x, y: l.y, r: 70, a: 0.75, c: W.D.snow ? 'rgba(255,220,160,.10)' : 'rgba(255,210,140,.12)' }); });
      if (W.powerOut) W.lots.forEach(function (L) { if (L.candle && vis(v, L.x - 40, L.y - 40, L.w + 80, L.h + 80)) lights.push({ x: L.x + L.w / 2, y: L.side === 0 ? L.y - 6 : L.y + L.h + 6, r: 34, a: 0.6, c: 'rgba(255,190,90,.18)' }); });
      lights.push({ x: T.x + Math.cos(T.h) * 18, y: T.y + Math.sin(T.h) * 18, r: 170, cone: T.h, a: 0.95 });
      lights.push({ x: T.x, y: T.y, r: 60, a: 0.7 });
      if (T.siren) { var on = Math.floor(W.t * 6) % 2 === 0; lights.push({ x: T.x, y: T.y, r: 60, a: 0.3, c: on ? 'rgba(255,40,40,.35)' : 'rgba(60,140,255,.35)' }); }
      (W.extraLights || []).forEach(function (l) { lights.push(l); });
      if (W.D.dark > 0) drawLights(v, lights);
      drawWeather();
      if (W.drawScreen) { g.setTransform(dpr, 0, 0, dpr, 0, 0); W.drawScreen(g, Wd, Hd); }
      var ms = performance.now() - t0; W.stats.frames++; W.stats.ms += ms; if (ms > 28) W.stats.slow++;
      /* adaptive quality: a slow machine gets fewer drops and sparks and a smaller canvas */
      if (W.stats.frames % 120 === 0) { var avg = W.stats.ms / 120; W.stats.avg = avg; W.stats.ms = 0; if (avg > 14 && W.quality > 0.5) { W.quality = 0.5; W.drops.length = 0; W.resize(); } }
    };
    W.lit = function (x, y) { return W.lots.filter(function (L) { return Math.abs(L.x + L.w / 2 - x) < 140 && Math.abs(L.y + L.h / 2 - y) < 140; }).forEach(function (L) { L.lit = true; }); };
    W.district(0); W.resize();
    window.addEventListener('resize', function () { W.resize(); });
    return W;
  }
  window.CITYWORLD = { create: create, P: P, SW: SW, CM: CM, NX: NX, NY: NY, DIST: DIST };
})();
