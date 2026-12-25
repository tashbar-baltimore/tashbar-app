/* v2/app/games/empire/world.js: the market town, seen from above, drawn on one canvas (built on Ancient Expedition's engine).
   A tile map per place (cobbles, dirt edges, shop buildings seen as roofs), cached to an offscreen canvas; the boy walks with real
   acceleration and slides along walls; stalls, wagons, lamp posts, a fountain; a crowd of shoppers who walk where the game sends
   them (to his stall when his price is right); dust and coins from a capped pool; lamp light at the evening market.
   window.EMPWORLD.create(canvas) gives the world; the game adds its own drawing hooks. */
(function () {
  var T = 48, NX = 40, NY = 26;
  var SAND = 0, ROCK = 1, FLOOR = 2, DARK = 3, WATER = 4;
  var CH = [
    { name: 'The Stand', sand: ['#cdbb98', '#c4b08a', '#d6c6a4'], rock: '#9a5b3c', roof: ['#b5523b', '#8e6b4a', '#a0603e'], floor: '#bfb4a2', tint: 'rgba(255,230,170,.06)', dark: 0, storm: 0 },
    { name: 'The Shop', sand: ['#c9b48e', '#bfa983', '#d3c09c'], rock: '#7d4f39', roof: ['#5d7a8c', '#a5503a', '#6f6a5a'], floor: '#b8ab95', tint: null, dark: 0, storm: 0 },
    { name: 'The Marketplace', sand: ['#a89676', '#9c8a6b', '#b3a283'], rock: '#5b3a2a', roof: ['#6b3a2e', '#3f5566', '#5a4c3c'], floor: '#a3967f', tint: 'rgba(255,150,70,.10)', dark: 0.64, storm: 0 }
  ];
  function create(cv) {
    var g = cv.getContext('2d'), W = { T: T, NX: NX, NY: NY, t: 0, calm: false, ch: 0, grid: [], objs: [], cam: { x: 0, y: 0, z: 1, snap: true }, extraLights: [] };
    var me = W.me = { x: T * 3, y: T * 3, vx: 0, vy: 0, h: 0, r: 13, step: 0, run: 0, lantern: false };
    var parts = [], MAXP = 260, quality = 1, slowFrames = 0, tileCv = document.createElement('canvas'), lightCv = document.createElement('canvas');
    var seed = 1; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

    /* ---------- the map ---------- */
    function at(i, j) { return i < 0 || j < 0 || i >= NX || j >= NY ? ROCK : W.grid[j * NX + i]; }
    function set(i, j, v) { if (i > 0 && j > 0 && i < NX - 1 && j < NY - 1) W.grid[j * NX + i] = v; }
    W.solidTile = function (i, j) { var v = at(i, j); return v === ROCK || v === WATER; };
    W.chamber = function (n, sd) {
      W.ch = n; seed = sd || (1234 + n * 77); W.grid = []; W.objs = []; var C = CH[n];
      for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) W.grid.push(i === 0 || j === 0 || i === NX - 1 || j === NY - 1 ? ROCK : n === 1 ? ROCK : SAND);
      /* the square: cobbles in the middle, a ring of shop buildings (roofs from above) round the edge, lamp posts, a fountain */
      var inset = n === 0 ? 5 : n === 1 ? 4 : 2;
      for (j = 1; j < NY - 1; j++) for (i = 1; i < NX - 1; i++) { var edge = Math.min(i, j, NX - 1 - i, NY - 1 - j); W.grid[j * NX + i] = edge <= 1 ? ROCK : edge < inset ? SAND : FLOOR; }
      for (var k = 0; k < (n === 0 ? 10 : 6); k++) { var bx = 2 + Math.floor(rnd() * (NX - 8)), by = 2 + Math.floor(rnd() * (NY - 7)); if (Math.min(bx, by) < inset) rect(bx, by, 3 + Math.floor(rnd() * 2), 2, ROCK); }
      if (n > 0) { var fx0 = Math.floor(NX / 2), fy0 = Math.floor(NY / 2); W.objs.push({ t: 'fountain', x: fx0 * T, y: fy0 * T, r: 40, solid: true, keep: true }); }
      for (k = 0; k < 14; k++) { var lx = 3 + Math.floor(rnd() * (NX - 6)), ly = 3 + Math.floor(rnd() * (NY - 6)); W.objs.push({ t: 'lamp', x: (lx + 0.5) * T, y: (ly + 0.5) * T, r: 7, solid: true }); }
      for (k = 0; k < (n + 1) * 5; k++) { var sx = 3 + Math.floor(rnd() * (NX - 6)), sy = 3 + Math.floor(rnd() * (NY - 6)); W.objs.push({ t: 'stall', x: (sx + 0.5) * T, y: (sy + 0.5) * T, r: 26, solid: true, c: ['#c0392b', '#2e86c1', '#27ae60', '#d68910', '#8e44ad'][k % 5], deco: true }); }
      me.x = T * 3.5; me.y = T * 3.5; set(3, 3, FLOOR); clearAround(me.x, me.y, 1);
      /* every open tile joins up: a pocket the rocks closed gets a corridor dug back to the start */
      for (var guard = 0; guard < 40; guard++) { var dist = W.reach(me.x, me.y), lone = null;
        for (var jj = 1; jj < NY - 1 && !lone; jj++) for (var ii = 1; ii < NX - 1; ii++) if (W.free(ii, jj) && dist[ii + ',' + jj] == null) { lone = [ii, jj]; break; }
        if (!lone) break;
        var ai = lone[0], aj = lone[1]; while (ai !== 3 || aj !== 3) { if (dist[ai + ',' + aj] != null) break; if (W.solidTile(ai, aj) || !W.free(ai, aj)) clearAround((ai + 0.5) * T, (aj + 0.5) * T, 0); if (ai !== 3) ai += ai < 3 ? 1 : -1; else aj += aj < 3 ? 1 : -1; } }
      W.people = []; for (k = 0; k < 22 + n * 12; k++) { var pi, pj, tries = 0; do { pi = 2 + Math.floor(rnd() * (NX - 4)); pj = 2 + Math.floor(rnd() * (NY - 4)); } while (!W.free(pi, pj) && ++tries < 40); W.people.push(person((pi + 0.5) * T, (pj + 0.5) * T)); }
      W.cam.snap = true; parts = []; bakeTiles();
    };
    function blob(ci, cj, rad, v) { for (var j = -rad; j <= rad; j++) for (var i = -rad; i <= rad; i++) if (i * i + j * j <= rad * rad + rnd() * 2) set(ci + i, cj + j, v); }
    function rect(x, y, w, h, v) { for (var j = y; j < y + h; j++) for (var i = x; i < x + w; i++) set(i, j, v); }
    function floorOf() { return FLOOR; }
    function clearAround(x, y, rad) { var ci = Math.floor(x / T), cj = Math.floor(y / T);
      for (var j = -rad; j <= rad; j++) for (var i = -rad; i <= rad; i++) if (W.solidTile(ci + i, cj + j)) set(ci + i, cj + j, floorOf());
      W.objs = W.objs.filter(function (o) { return !(o.solid && !o.keep && Math.abs(o.x - x) < (rad + 0.6) * T && Math.abs(o.y - y) < (rad + 0.6) * T); }); }
    W.clearAround = function (x, y, rad) { clearAround(x, y, rad); bakeTiles(); };
    function person(x, y) { return { x: x, y: y, tx: x, ty: y, h: 0, step: rnd() * 9, wait: rnd() * 3, c: ['#2c3e50', '#34495e', '#5d4037', '#1b4f72', '#4a235a', '#145a32'][Math.floor(rnd() * 6)], hat: rnd() < 0.5, buy: null }; }
    W.person = person;
    W.rebake = function () { bakeTiles(); };

    /* reachable tiles from the explorer (for placing a find, the Watch-me walk and the tests) */
    function blockedObj(i, j) { var x = (i + 0.5) * T, y = (j + 0.5) * T; return W.objs.some(function (o) { return o.solid && Math.hypot(o.x - x, o.y - y) < o.r + 22; }); }
    W.free = function (i, j) { return !W.solidTile(i, j) && !blockedObj(i, j); };
    W.reach = function (x, y) { var si = Math.floor(x / T), sj = Math.floor(y / T), dist = {}, q = [[si, sj]]; dist[si + ',' + sj] = 0;
      while (q.length) { var c = q.shift(), dd = dist[c[0] + ',' + c[1]];
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var a = c[0] + d[0], b = c[1] + d[1], k = a + ',' + b; if (dist[k] == null && W.free(a, b)) { dist[k] = dd + 1; q.push([a, b]); } }); }
      return dist; };
    W.path = function (x0, y0, x1, y1) { var si = Math.floor(x0 / T), sj = Math.floor(y0 / T), ei = Math.floor(x1 / T), ej = Math.floor(y1 / T), prev = {}, q = [[si, sj]], k0 = si + ',' + sj; prev[k0] = null;
      while (q.length) { var c = q.shift(); if (c[0] === ei && c[1] === ej) break;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var a = c[0] + d[0], b = c[1] + d[1], k = a + ',' + b; if (prev[k] === undefined && (W.free(a, b) || (a === ei && b === ej))) { prev[k] = c; q.push([a, b]); } }); }
      var out = [], k = ei + ',' + ej; if (prev[k] === undefined) return null; var cur = [ei, ej];
      while (cur) { out.unshift({ x: (cur[0] + 0.5) * T, y: (cur[1] + 0.5) * T }); cur = prev[cur[0] + ',' + cur[1]]; }
      out[out.length - 1] = { x: x1, y: y1 }; return out; };
    /* a place for the next find: reachable, open around it, lo..hi tiles away */
    W.spot = function (lo, hi, room) {
      var dist = W.reach(me.x, me.y), c = [];
      Object.keys(dist).forEach(function (k) { var d = dist[k]; if (d < lo || d > hi) return; var p = k.split(',').map(Number);
        if (p[0] < room + 1 || p[1] < room + 1 || p[0] > NX - room - 2 || p[1] > NY - room - 2) return; c.push(p); });
      if (!c.length) Object.keys(dist).forEach(function (k) { var p = k.split(',').map(Number); if (p[0] > room && p[1] > room && p[0] < NX - room - 1 && p[1] < NY - room - 1 && dist[k] > 3) c.push(p); });
      var p = c[Math.floor(rnd() * c.length)] || [8, 8]; var x = (p[0] + 0.5) * T, y = (p[1] + 0.5) * T;
      clearAround(x, y, room); bakeTiles(); return { x: x, y: y };
    };

    /* ---------- the explorer: walk, slide along walls ---------- */
    function hits(x, y) { var r = me.r;
      for (var j = Math.floor((y - r) / T); j <= Math.floor((y + r) / T); j++) for (var i = Math.floor((x - r) / T); i <= Math.floor((x + r) / T); i++) {
        if (!W.solidTile(i, j)) continue; var nx = Math.max(i * T, Math.min(x, i * T + T)), ny = Math.max(j * T, Math.min(y, j * T + T)); if ((nx - x) * (nx - x) + (ny - y) * (ny - y) < r * r) return true; }
      for (var k = 0; k < W.objs.length; k++) { var o = W.objs[k]; if (o.solid && Math.hypot(o.x - x, o.y - y) < o.r + r) return true; }
      return false; }
    W.hits = hits;
    W.update = function (dt, I) {
      W.t += dt; I = I || {};
      var ax = (I.right ? 1 : 0) - (I.left ? 1 : 0), ay = (I.down ? 1 : 0) - (I.up ? 1 : 0);
      if (I.jx != null) { ax = I.jx; ay = I.jy; }
      var m = Math.hypot(ax, ay); if (m > 1) { ax /= m; ay /= m; m = 1; }
      var top = (I.slow ? 70 : 165) * (me.run > 0 ? 1.75 : 1) * (W.sandSlow ? 0.8 : 1);
      if (I.lock) { ax = ay = 0; m = 0; }
      var k = Math.min(1, dt * (m > 0 ? 9 : 12));
      me.vx += (ax * top - me.vx) * k; me.vy += (ay * top - me.vy) * k;
      if (W.wind && !W.calm) { me.vx += W.wind * dt * 18; }
      var nx = me.x + me.vx * dt, ny = me.y + me.vy * dt;
      if (!hits(nx, me.y)) me.x = nx; else { me.vx = 0; if (W.onBump && Math.abs(nx - me.x) > 2) W.onBump(); }
      if (!hits(me.x, ny)) me.y = ny; else me.vy = 0;
      var sp = Math.hypot(me.vx, me.vy); if (sp > 8) { me.h = Math.atan2(me.vy, me.vx); me.step += sp * dt / 18; if (Math.random() < dt * sp / 40) fx('step', me.x - Math.cos(me.h) * 6, me.y - Math.sin(me.h) * 6, 1); }
      me.speed = sp; if (me.run > 0) { me.run -= dt; if (Math.random() < dt * 30) fx('dust', me.x, me.y, 1); }
      (W.people || []).forEach(function (q) { var dx = q.tx - q.x, dy = q.ty - q.y, d = Math.hypot(dx, dy), sp = q.fast ? 120 : 55;
        if (d > 4) { q.x += dx / d * Math.min(d, sp * dt); q.y += dy / d * Math.min(d, sp * dt); q.h = Math.atan2(dy, dx); q.step += dt * 6; }
        else { q.wait -= dt; if (q.wait <= 0 && !q.buy) { var a = rnd() * 6.28, rr = 60 + rnd() * 200; q.tx = Math.max(T * 2, Math.min((NX - 2) * T, q.x + Math.cos(a) * rr)); q.ty = Math.max(T * 2, Math.min((NY - 2) * T, q.y + Math.sin(a) * rr)); q.wait = 1 + rnd() * 4; } } });
      for (var i = parts.length - 1; i >= 0; i--) { var p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.97; p.vy *= 0.97; if (p.t === 'rock') p.vy += 300 * dt; }
      if (CH[W.ch].storm && !W.calm && quality > 0.5) for (var s = 0; s < 4; s++) fx('sand', W.cam.x - innerWidth / W.cam.z * 0.6, W.cam.y + (Math.random() - 0.5) * innerHeight / W.cam.z * 1.2, 1);
    };
    function fx(t, x, y, n) { n = Math.ceil(n * quality);
      for (var i = 0; i < n && parts.length < MAXP; i++) { var a = Math.random() * 6.28, s = Math.random();
        var p = { t: t, x: x, y: y, vx: Math.cos(a) * s * 60, vy: Math.sin(a) * s * 60, life: 0.6 + Math.random() * 0.5, max: 1, r: 3 };
        if (t === 'step') { p.vx = p.vy = 0; p.life = 3; p.r = 3; }
        if (t === 'sand') { p.vx = 260 + Math.random() * 160; p.vy = 20 + Math.random() * 30; p.life = 2.5; p.r = 1.6; }
        if (t === 'gold') { p.vy = -40 - s * 80; p.life = 1.2; p.r = 3; }
        if (t === 'rock') { p.vx *= 1.5; p.vy = -120 - s * 100; p.life = 1; p.r = 5; }
        if (t === 'confetti') { p.vx *= 3; p.vy = -100 - s * 160; p.life = 1.6; p.r = 4; p.c = ['#f1c40f', '#e67e22', '#2ecc71', '#3498db', '#ecf0f1'][i % 5]; }
        p.max = p.life; parts.push(p); } }
    W.fx = fx;

    /* ---------- drawing ---------- */
    function bakeTiles() {
      var C = CH[W.ch]; tileCv.width = NX * T; tileCv.height = NY * T; var b = tileCv.getContext('2d'), s2 = 99, X = NX * T, Y = NY * T;
      var r2 = function () { s2 = (s2 * 16807) % 2147483647; return (s2 - 1) / 2147483646; };
      var hex = function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; };
      var c0 = hex(C.sand[1]), c1 = hex(C.sand[2]), ph = W.ch * 1.7;
      /* the ground: soft dune light and shade from slow waves, in 8-px cells */
      for (var y = 0; y < Y; y += 8) for (var x = 0; x < X; x += 8) {
        var n = (Math.sin(x * 0.006 + ph) + Math.sin(y * 0.009 + x * 0.003) + Math.sin((x - y) * 0.004 + 2 * ph) + 3) / 6;
        b.fillStyle = 'rgb(' + Math.round(c0[0] + (c1[0] - c0[0]) * n) + ',' + Math.round(c0[1] + (c1[1] - c0[1]) * n) + ',' + Math.round(c0[2] + (c1[2] - c0[2]) * n) + ')'; b.fillRect(x, y, 8, 8); }
      /* packed earth: wheel ruts from the wagons, a few weeds at the edges, and grit */
      b.strokeStyle = 'rgba(110,75,40,.22)'; b.lineWidth = 3;
      for (var ru = 0; ru < 6; ru++) { var ry = (2 + ru * 4.2) * T, rx0 = r2() * X * 0.3; for (var tr = 0; tr < 2; tr++) { b.beginPath(); for (x = rx0; x <= X; x += 24) { var wy = ry + tr * 14 + Math.sin(x * 0.01 + ru) * 8; if (x === rx0) b.moveTo(x, wy); else b.lineTo(x, wy); } b.stroke(); } }
      for (var wd = 0; wd < 160; wd++) { var gx = r2() * X, gy = r2() * Y; b.strokeStyle = 'rgba(90,120,50,.55)'; b.lineWidth = 1.5; for (var bl = 0; bl < 4; bl++) { b.beginPath(); b.moveTo(gx, gy); b.lineTo(gx + (bl - 1.5) * 2.5, gy - 5 - r2() * 3); b.stroke(); } }
      for (var k = 0; k < 2600; k++) { b.fillStyle = 'rgba(80,50,20,' + (0.06 + r2() * 0.12) + ')'; b.fillRect(r2() * X, r2() * Y, 2, 2); }
      for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) { var v = at(i, j); x = i * T; y = j * T;
        if (v === FLOOR) { b.fillStyle = C.floor; b.fillRect(x, y, T, T); b.strokeStyle = 'rgba(60,45,30,.28)'; b.lineWidth = 1.2;
          for (var cy2 = 0; cy2 < 4; cy2++) for (var cx2 = 0; cx2 < 4; cx2++) { b.beginPath(); b.ellipse(x + cx2 * 12 + (cy2 % 2) * 6 + 3, y + cy2 * 12 + 6, 5.2, 4.6, 0, 0, 7); b.stroke(); }
          b.fillStyle = 'rgba(255,240,210,' + r2() * 0.12 + ')'; b.fillRect(x + 2, y + 2, T - 4, T / 2 - 4);
          if (r2() < 0.2) { b.strokeStyle = 'rgba(40,25,10,.35)'; b.beginPath(); b.moveTo(x + r2() * T, y); b.lineTo(x + r2() * T, y + T); b.stroke(); }
          if (at(i, j + 1) !== FLOOR && at(i, j + 1) !== ROCK) { b.fillStyle = 'rgba(0,0,0,.12)'; b.fillRect(x, y + T, T, 5); } }
        if (v === WATER) { var gr = b.createRadialGradient(x + T / 2, y + T / 2, 4, x + T / 2, y + T / 2, T * 0.9); gr.addColorStop(0, '#2b8fc0'); gr.addColorStop(1, 'rgba(70,180,215,.0)'); b.fillStyle = '#3aa5d2'; b.beginPath(); b.arc(x + T / 2, y + T / 2, T * 0.72, 0, 7); b.fill(); } }
      /* buildings: roofs from above, a ridge, tiles, a chimney, a shadow on the street below */
      var roofs = C.roof;
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) { if (at(i, j) !== ROCK) continue; x = i * T; y = j * T; var rc = roofs[(Math.floor(i / 3) + Math.floor(j / 2)) % roofs.length];
        b.fillStyle = rc; b.fillRect(x, y, T, T);
        b.strokeStyle = 'rgba(0,0,0,.18)'; b.lineWidth = 1; for (var q = 6; q < T; q += 8) { b.beginPath(); b.moveTo(x, y + q); b.lineTo(x + T, y + q); b.stroke(); }
        if (at(i, j + 1) !== ROCK) { b.fillStyle = 'rgba(0,0,0,.30)'; b.fillRect(x, y + T, T, 12); b.fillStyle = '#e9dcc0'; b.fillRect(x + 6, y + T - 10, T - 12, 10); b.fillStyle = '#5b3a24'; b.fillRect(x + T / 2 - 6, y + T - 10, 12, 10); }
        if (at(i, j - 1) !== ROCK) { b.fillStyle = 'rgba(255,255,255,.18)'; b.fillRect(x, y, T, 4); }
        if (r2() < 0.12) { b.fillStyle = '#6d5a4a'; b.fillRect(x + 10, y + 10, 10, 10); } }
    }
    function drawObj(o) {
      var x = o.x, y = o.y;
      if (o.t === 'lamp') { g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.arc(x + 4, y + 5, 8, 0, 7); g.fill(); g.fillStyle = '#2d2d2d'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.fillStyle = CH[W.ch].dark ? '#ffe28a' : '#d8d0b0'; g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill(); }
      else if (o.t === 'fountain') { g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.arc(x + 6, y + 8, 42, 0, 7); g.fill(); g.fillStyle = '#bdb6a6'; g.beginPath(); g.arc(x, y, 40, 0, 7); g.fill(); g.fillStyle = '#4aa3c9'; g.beginPath(); g.arc(x, y, 32, 0, 7); g.fill();
        g.strokeStyle = 'rgba(255,255,255,' + (0.4 + 0.3 * Math.sin(W.t * 3)) + ')'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 12 + (W.t * 14) % 18, 0, 7); g.stroke(); g.fillStyle = '#d9d2c2'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
      else if (o.t === 'stall') { drawStall(x, y, o.c, o.lvl || 0, o.goods); }
      else if (o.t === 'wagon') { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - 34, y - 14, 76, 40); g.fillStyle = '#8b5a2b'; g.fillRect(x - 38, y - 20, 70, 38);
        g.fillStyle = '#a97142'; g.fillRect(x - 34, y - 16, 62, 30); for (var c = 0; c < 6; c++) { g.fillStyle = c % 2 ? '#c8873e' : '#b4702c'; g.fillRect(x - 30 + (c % 3) * 19, y - 12 + Math.floor(c / 3) * 13, 16, 11); }
        g.fillStyle = '#3b2a1a'; g.beginPath(); g.arc(x - 24, y + 20, 7, 0, 7); g.arc(x + 18, y + 20, 7, 0, 7); g.fill(); g.strokeStyle = '#6b4a2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 32, y); g.lineTo(x + 52, y); g.stroke(); }
    }
    function drawStall(x, y, col, lvl, goods) {
      var w = 52 + lvl * 16, h = 36 + lvl * 6;
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - w / 2 + 5, y - h / 2 + 7, w, h);
      g.fillStyle = '#7a5230'; g.fillRect(x - w / 2, y - h / 2 + 8, w, h - 8);
      for (var c = 0; c < 4 + lvl * 2; c++) { g.fillStyle = ['#e74c3c', '#f39c12', '#27ae60', '#f1c40f', '#d35400'][(c + (goods || 0)) % 5]; g.beginPath(); g.arc(x - w / 2 + 9 + (c % (2 + lvl)) * (w - 18) / Math.max(1, 1 + lvl), y + 4 + Math.floor(c / (2 + lvl)) * 9, 4, 0, 7); g.fill(); }
      for (var s2 = 0; s2 < 6 + lvl * 2; s2++) { g.fillStyle = s2 % 2 ? '#fdf2e0' : col; g.fillRect(x - w / 2 + s2 * w / (6 + lvl * 2), y - h / 2, w / (6 + lvl * 2) + 0.5, 12); }
      g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x - w / 2, y - h / 2 + 12, w, 3);
    }
    W.drawStall = function (gg, x, y, col, lvl, goods) { var keep = g; g = gg; drawStall(x, y, col, lvl, goods); g = keep; };
    function drawPerson(q) { var x = q.x, y = q.y, st = Math.sin(q.step) * 4;
      g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(x + 3, y + 5, 10, 7, 0, 0, 7); g.fill();
      g.save(); g.translate(x, y); g.rotate(q.h); g.fillStyle = '#3b3027'; g.beginPath(); g.ellipse(st, -4, 4, 3, 0, 0, 7); g.ellipse(-st, 4, 4, 3, 0, 0, 7); g.fill();
      g.fillStyle = q.c; g.beginPath(); g.ellipse(0, 0, 7, 10, 0, 0, 7); g.fill(); g.fillStyle = '#e0b48c'; g.beginPath(); g.arc(1, 0, 5, 0, 7); g.fill();
      g.fillStyle = q.hat ? '#1a1a1a' : '#24426e'; g.beginPath(); g.arc(1, 0, q.hat ? 6.5 : 3.2, 0, 7); g.fill(); g.restore();
      if (q.coin) { g.fillStyle = '#f1c40f'; g.beginPath(); g.arc(x, y - 16, 4, 0, 7); g.fill(); } }
    function drawMe() {
      var x = me.x, y = me.y, h = me.h, bob = Math.sin(me.step * 3) * (me.speed > 8 ? 1 : 0);
      g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(x + 4, y + 6, 15, 11, 0, 0, 7); g.fill();
      g.save(); g.translate(x, y); g.rotate(h);
      /* legs (a stride), the backpack, the shoulders in a khaki shirt, the arms, the wide-brimmed hat */
      var st = Math.sin(me.step * 3) * (me.speed > 8 ? 7 : 0);
      g.fillStyle = '#5b4632'; g.beginPath(); g.ellipse(st, -6, 6, 4, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(-st, 6, 6, 4, 0, 0, 7); g.fill();
      g.fillStyle = '#8e5b2f'; g.fillRect(-15, -8, 8, 16);
      g.fillStyle = '#b9a272'; g.beginPath(); g.ellipse(-1, 0, 9, 13, 0, 0, 7); g.fill();
      g.fillStyle = '#e2b48a'; g.beginPath(); g.arc(6, -12 + st * 0.3, 3.5, 0, 7); g.fill(); g.beginPath(); g.arc(6, 12 - st * 0.3, 3.5, 0, 7); g.fill();
      g.fillStyle = '#6d4c2c'; g.beginPath(); g.arc(1, bob * 0.3, 11, 0, 7); g.fill(); g.fillStyle = '#86603a'; g.beginPath(); g.arc(1, bob * 0.3, 7, 0, 7); g.fill();
      g.strokeStyle = '#3e2a17'; g.lineWidth = 2; g.beginPath(); g.arc(1, bob * 0.3, 7, 0, 7); g.stroke();
      if (me.lantern) { g.fillStyle = '#ffd36b'; g.beginPath(); g.arc(9, 13, 4, 0, 7); g.fill(); }
      g.restore();
    }
    function resize() { var dpr = Math.min(2, window.devicePixelRatio || 1) * (quality < 0.7 ? 0.75 : 1), w = innerWidth, h = innerHeight;
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px'; }
      W.dpr = dpr; }
    W.toScreen = function (x, y) { return { x: (x - W.cam.x) * W.cam.z + innerWidth / 2, y: (y - W.cam.y) * W.cam.z + innerHeight / 2 }; };
    var lastT = 0;
    W.render = function () {
      var now = performance.now(), fdt = lastT ? now - lastT : 16; lastT = now;
      if (fdt > 40) slowFrames++; else slowFrames = Math.max(0, slowFrames - 1);
      if (slowFrames > 40 && quality > 0.5) { quality = 0.5; slowFrames = 0; }
      resize(); var w = innerWidth, h = innerHeight, C = CH[W.ch];
      var zt = (w < 600 ? 0.8 : 1.22) * (W.zoom || 1); W.cam.z += (zt - W.cam.z) * 0.1;
      var tx = me.x + me.vx * 0.25, ty = me.y + me.vy * 0.25;
      if (W.focus) { tx = tx * 0.45 + W.focus.x * 0.55; ty = ty * 0.45 + W.focus.y * 0.55; }   /* near a find: the find comes to the middle */
      if (W.camDy) ty += W.camDy / W.cam.z;   /* on a phone the card covers the bottom: show the world higher */
      if (W.cam.snap) { W.cam.x = tx; W.cam.y = ty; W.cam.z = zt; W.cam.snap = false; } else { W.cam.x += (tx - W.cam.x) * 0.08; W.cam.y += (ty - W.cam.y) * 0.08; }
      var hw = w / 2 / W.cam.z, hh = h / 2 / W.cam.z, mg = T * (W.focus ? 3 : 1); W.cam.x = Math.max(hw - mg, Math.min(NX * T - hw + mg, W.cam.x)); W.cam.y = Math.max(hh - mg, Math.min(NY * T - hh + mg + (W.camDy || 0) / W.cam.z, W.cam.y));
      if (NX * T < hw * 2) W.cam.x = NX * T / 2; if (NY * T < hh * 2) W.cam.y = NY * T / 2;
      g.setTransform(W.dpr, 0, 0, W.dpr, 0, 0); g.fillStyle = C.rock; g.fillRect(0, 0, w, h);
      g.save(); g.translate(w / 2, h / 2); if (W.cam.shake > 0) { if (!W.calm) g.translate((Math.random() - 0.5) * 12 * W.cam.shake, (Math.random() - 0.5) * 12 * W.cam.shake); W.cam.shake -= 0.02; } g.scale(W.cam.z, W.cam.z); g.translate(-W.cam.x, -W.cam.y);
      g.drawImage(tileCv, 0, 0);
      if (C.storm === 0 && W.ch === 0) { /* oasis shimmer */ g.strokeStyle = 'rgba(255,255,255,' + (0.2 + 0.15 * Math.sin(W.t * 2)) + ')'; g.lineWidth = 2; }
      for (var i = 0; i < parts.length; i++) { var p = parts[i]; if (p.t !== 'step') continue; g.fillStyle = 'rgba(90,60,25,' + (0.25 * p.life / p.max) + ')'; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      if (W.drawUnder) W.drawUnder(g);
      W.objs.forEach(function (o) { drawObj(o); });
      (W.people || []).forEach(drawPerson);
      drawMe();
      if (W.drawOver) W.drawOver(g);
      for (i = 0; i < parts.length; i++) { p = parts[i]; if (p.t === 'step') continue; var al = Math.min(1, p.life / p.max * 1.4);
        g.fillStyle = p.t === 'sand' ? 'rgba(240,200,140,' + 0.5 * al + ')' : p.t === 'gold' ? 'rgba(255,215,80,' + al + ')' : p.t === 'rock' ? 'rgba(110,80,50,' + al + ')' : p.c ? p.c : 'rgba(225,195,140,' + 0.6 * al + ')';
        g.beginPath(); g.arc(p.x, p.y, p.r * (p.t === 'dust' ? 2 - al : 1), 0, 7); g.fill(); }
      g.restore();
      /* the evening market: lamp light, his stall and every lit thing the game names */
      if (C.dark) {
        var lw = Math.ceil(w / 2), lh = Math.ceil(h / 2); if (lightCv.width !== lw || lightCv.height !== lh) { lightCv.width = lw; lightCv.height = lh; }
        var L = lightCv.getContext('2d'); L.globalCompositeOperation = 'source-over'; L.clearRect(0, 0, lw, lh); L.fillStyle = 'rgba(6,4,2,' + (W.calm ? C.dark * 0.8 : C.dark) + ')'; L.fillRect(0, 0, lw, lh);
        L.globalCompositeOperation = 'destination-out';
        var hole = function (x, y, r, a) { var s = W.toScreen(x, y), rr = r * W.cam.z / 2, gg = L.createRadialGradient(s.x / 2, s.y / 2, rr * 0.2, s.x / 2, s.y / 2, rr); gg.addColorStop(0, 'rgba(0,0,0,' + a + ')'); gg.addColorStop(1, 'rgba(0,0,0,0)'); L.fillStyle = gg; L.beginPath(); L.arc(s.x / 2, s.y / 2, rr, 0, 7); L.fill(); };
        hole(me.x, me.y, 260, 0.9);
        W.objs.forEach(function (o) { if (o.t === 'lamp') hole(o.x, o.y, 170, 0.8); if (o.t === 'stall' && !o.deco) hole(o.x, o.y, 150, 0.7); });
        W.extraLights.forEach(function (l) { hole(l.x, l.y, l.r, l.a == null ? 0.9 : l.a); });
        g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(lightCv, 0, 0, cv.width, cv.height); g.setTransform(W.dpr, 0, 0, W.dpr, 0, 0);
        g.globalCompositeOperation = 'lighter'; var s0 = W.toScreen(me.x, me.y), gr = g.createRadialGradient(s0.x, s0.y, 10, s0.x, s0.y, 200 * W.cam.z); gr.addColorStop(0, 'rgba(255,160,60,.18)'); gr.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
      }
      if (C.tint && !W.calm) { g.fillStyle = C.tint; g.fillRect(0, 0, w, h); }
      if (false) { var vg = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.max(w, h) * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(60,30,0,.25)'); g.fillStyle = vg; g.fillRect(0, 0, w, h); }
      if (W.drawScreen) W.drawScreen(g, w, h);
    };
    W.CH = CH; W.quality = function () { return quality; };
    W.chamber(0);
    return W;
  }
  window.EMPWORLD = { create: create, T: T, NX: NX, NY: NY };
})();
