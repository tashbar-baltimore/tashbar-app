/* v2/app/games/switch-yard/kit.js: THE WORLD KIT, 2.0's copy of 1.0's game kit (src/GameKitStage.html on main, 2026-12-14), for The
   Switch Yard 2.0 (seat 3G, port of 1.0's row G-E3). Changes from 1.0, nothing else: three.js and GLTFLoader come from 2.0's own copy in
   /lib/; the import is a plain import() (no eval); the textures gravel (the yard's ballast) and cobble come from 1.0's Switch Yard branch
   (claude/work-game-G-E3-1). The painted set it loads (named here so v2/build.js copies them): /pics/game-tex-sand.webp
   /pics/game-tex-goldstone.webp /pics/game-tex-brick.webp /pics/game-tex-planks.webp /pics/game-tex-canyon.webp /pics/game-tex-granite.webp
   /pics/game-tex-meadow.webp /pics/game-tex-trail.webp /pics/game-tex-water.webp /pics/game-tex-plaster.webp /pics/game-tex-slate.webp
   /pics/game-tex-brass.webp /pics/game-tex-snow.webp /pics/game-tex-rooftile.webp /pics/game-tex-gravel.webp /pics/game-tex-cobble.webp */
/* GameKitStage.html: THE WORLD of the game kit (games master prompt 2.0, Part 4, gate 0 b; board row G-KIT; Look A, picked by the HoS
   2026-12-03: "a real 3D world with painted surfaces", docs/games/ART-BIBLE.md). One engine for every game, on top of the game core.
   - three.js 0.160.0 (MIT) is served from our own site, /vendor/three/three.module.min.js, and loaded only when a game opens (TLStage.ready()).
   - Nothing is ever a plain coloured shape (Art Bible 1.2): every material the stage makes wears a painted texture, named by id
     (TLStage.TEX). Each id wears its real painting from the painted set (art/pics/game-tex-*.webp, TLStage.FILES, GAME-TEX-1) once
     it loads; until then, or if it fails, the stage paints a seamless stand-in in code. A game names the id and changes no line.
   - One sun, one direction, real shadows (Art Bible 1.5); a sky dome painted for the mood (day, gold, dusk, night with stars);
     far, middle and near depths are the game's to place.
   - Cut-outs (people, animals) always face the camera; their see-through edges are bled so they never get a dark rim.
   - Painted models: stage.model('game-lantern-2') gives the library model (art/models), loaded with three.js's GLTFLoader from our own site.
   - Answer plates: big text painted on a plate, sized in screen pixels (B4: 48 px; the kit's own rule 60 px for 2.5 s), measured
     every frame by stage.px(plate).
   - Smooth (B7): frames are counted; on a slow machine the stage first drops to 1 pixel per pixel and no shadows, then tells the
     game (opts.onSlow) so it can turn to its flat version. Reduce motion is read from the core (api.reduce).
   - The check log: stage.stats() gives frames a second, draw calls, triangles, and every plain (untextured) mesh in view.
   API: TLStage.ready() -> Promise(THREE or null); TLStage.make(el, opts) -> Promise(stage or a flat stage {flat: true, ctx}).
   The 3D canvas fades in on its first frame; with opts.hold it stays hidden until the game calls S.show().
   opts: { mood: 'day'|'gold'|'dusk'|'night', fov, reduce, onSlow(), shadows: true, shine: false (true: metals reflect a soft painted room) }.
   stage.sun is the sun, so a small indoor scene can tighten its shadow box (stage.sun.shadow.camera). */
(function () {
  var W = window; if (W.TLStage) return;
  var SRC = '/lib/three.module.min.js', loading = null;
  /* the painted models (art/models/<id>.glb, docs/games/ART-KIT.md): three.js's own GLTFLoader, from our own site, loaded the first
     time a game asks for a model; each model file is fetched once a page and cloned for every use */
  var GLTF = '/lib/GLTFLoader.js', gltfMod = null, models = {};
  function loadModel(id) {
    if (!/^[a-z0-9-]+$/.test(id || '')) return Promise.resolve(null);
    if (!gltfMod) { gltfMod = import(GLTF); gltfMod.catch(function () { gltfMod = null; }); }
    if (!models[id]) { models[id] = gltfMod.then(function (m) { return new Promise(function (res) { new m.GLTFLoader().load('/models/' + id + '.glb', function (g) { res(g.scene); }, null, function () { res(null); }); }); }, function () { return null; });
      models[id].then(function (sc) { if (!sc) delete models[id]; }); }
    return models[id];
  }
  function ready() {
    if (loading) return loading;   /* a failed load is not kept: the next game tries again */
    loading = new Promise(function (res) {
      try { var c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) return res(null); } catch (e) { return res(null); }
      var done = false, t = setTimeout(function () { if (!done) { done = true; res(null); } }, 12000);
      try { import(SRC).then(function (m) { if (!done) { done = true; clearTimeout(t); W.THREE_KIT = m; res(m); } }, function () { if (!done) { done = true; clearTimeout(t); res(null); } }); }
      catch (e) { done = true; clearTimeout(t); res(null); }
    });
    loading.then(function (m) { if (!m) loading = null; });
    return loading;
  }

  /* ---------- painted surfaces, seamless (stand-ins until GAME-TEX-1) ---------- */
  var seed = 11; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h || w; return c; }
  function wrapNoise(n, cells, s) { var g = [], o = new Float32Array(n * n), i, x, y; for (i = 0; i < cells * cells; i++) g.push(rnd());
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) { var fx = x / n * cells, fy = y / n * cells, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      var a = g[(y0 % cells) * cells + x0 % cells], b = g[(y0 % cells) * cells + (x0 + 1) % cells], c = g[((y0 + 1) % cells) * cells + x0 % cells], d = g[((y0 + 1) % cells) * cells + (x0 + 1) % cells];
      o[y * n + x] = (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy) * s; } return o; }
  function noise(n, base, layers, extra) { var c = cv(n), x = c.getContext('2d'), im = x.createImageData(n, n), L = layers.map(function (l) { return wrapNoise(n, l[0], l[1]); }), i, v, k;
    for (i = 0; i < n * n; i++) { v = 0; L.forEach(function (l) { v += l[i]; }); k = i * 4; im.data[k] = base[0] + v * base[3]; im.data[k + 1] = base[1] + v * base[4]; im.data[k + 2] = base[2] + v * base[5]; im.data[k + 3] = 255; }
    x.putImageData(im, 0, 0); if (extra) extra(x, n); return c; }
  /* a stroke drawn three times (shifted by the tile's size) so it wraps across the edges */
  function wrapped(x, n, draw) { [-n, 0, n].forEach(function (dx) { [-n, 0, n].forEach(function (dy) { x.save(); x.translate(dx, dy); draw(); x.restore(); }); }); }
  function blocks(n, rows, base, mortar, light) { var c = noise(n, base, [[4, 0.5], [32, 0.35], [128, 0.2]]), x = c.getContext('2d'), rh = n / rows, r;
    for (r = 0; r < rows; r++) { var y = r * rh, ws = [], tot = 0, k, at = rnd() * n;   /* a row of blocks that adds up to exactly one tile, shifted, so it wraps */
      while (tot < n - 90) { var w0 = 90 + rnd() * 130; ws.push(w0); tot += w0; } for (k = 0; k < ws.length; k++) ws[k] *= n / tot;
      for (k = 0; k < ws.length; k++) { var w = ws[k], bx = at % n;
        var tint = 'rgba(' + (rnd() < 0.5 ? light : '80,50,30') + ',' + (rnd() * 0.12).toFixed(2) + ')';   /* chosen once, so every wrapped copy is the same */
        wrapped(x, n, function () { x.strokeStyle = mortar; x.lineWidth = 6; x.strokeRect(bx + 3, y + 3, w - 6, rh - 6);
          var g = x.createLinearGradient(0, y, 0, y + rh); g.addColorStop(0, 'rgba(' + light + ',.30)'); g.addColorStop(0.15, 'rgba(' + light + ',0)'); g.addColorStop(0.85, 'rgba(40,20,5,0)'); g.addColorStop(1, 'rgba(40,20,5,.30)'); x.fillStyle = g; x.fillRect(bx + 3, y + 3, w - 6, rh - 6);
          x.fillStyle = tint; x.fillRect(bx + 4, y + 4, w - 8, rh - 8); });
        at += w; } } return c; }
  var PAINT = {
    sand: function () { return noise(512, [214, 172, 112, 50, 40, 26], [[4, 0.5], [16, 0.35], [64, 0.25], [256, 0.2]], function (x, n) { var i, s;
      for (i = 0; i < 40; i++) { var y = (i / 40) * n + rnd() * 6, ph = rnd() * 6; x.strokeStyle = 'rgba(' + (rnd() < 0.5 ? '255,226,170' : '150,90,40') + ',' + (0.08 + rnd() * 0.1).toFixed(2) + ')'; x.lineWidth = 1.5 + rnd() * 2; x.beginPath();
        for (s = 0; s <= 32; s++) { var px = s / 32 * n, py = y + Math.sin(s / 32 * Math.PI * 4 + ph) * 5; if (s) x.lineTo(px, py); else x.moveTo(px, py); } x.stroke(); } }); },
    stone: function () { return blocks(512, 5, [196, 150, 98, 60, 44, 30], 'rgba(96,62,32,.85)', '255,232,190'); },
    brick: function () { return blocks(512, 8, [168, 84, 56, 50, 30, 22], 'rgba(220,205,180,.9)', '255,210,180'); },
    wood: function () { return noise(256, [128, 80, 40, 50, 30, 16], [[2, 0.4], [32, 0.3]], function (x, n) { var i; for (i = 0; i < 4; i++) { x.fillStyle = 'rgba(40,20,5,.55)'; x.fillRect(i * n / 4 + n / 8, 0, 3, n); }
      for (i = 0; i < 60; i++) { var px = rnd() * n; x.strokeStyle = 'rgba(60,30,10,' + (0.1 + rnd() * 0.2).toFixed(2) + ')'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, 0); x.bezierCurveTo(px + 6, n / 3, px - 6, n * 2 / 3, px, n); x.stroke(); } }); },
    rock: function () { return noise(256, [176, 104, 62, 80, 60, 40], [[4, 0.5], [16, 0.4], [64, 0.3]], function (x, n) { var i; for (i = 0; i < 26; i++) { var y = rnd() * n; x.strokeStyle = 'rgba(' + (rnd() < 0.5 ? '90,50,25' : '250,210,160') + ',' + (0.15 + rnd() * 0.2).toFixed(2) + ')'; x.lineWidth = 1 + rnd() * 3; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(n / 3, y + 8, n * 2 / 3, y - 8, n, y); x.stroke(); } }); },
    granite: function () { return noise(256, [128, 128, 132, 70, 70, 74], [[8, 0.4], [64, 0.4], [256, 0.4]]); },
    meadow: function () { return noise(512, [86, 140, 58, 50, 60, 30], [[4, 0.5], [16, 0.35], [64, 0.3], [256, 0.3]], function (x, n) { var i; for (i = 0; i < 1400; i++) { var px = rnd() * n, py = rnd() * n, col = 'rgba(' + (rnd() < 0.5 ? '170,210,110' : '40,90,30') + ',.35)', ex = px + (rnd() - 0.5) * 3, ey = py - 4 - rnd() * 5; wrapped(x, n, function () { x.strokeStyle = col; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke(); }); } }); },
    trail: function () { return noise(512, [170, 130, 88, 50, 40, 30], [[4, 0.5], [32, 0.35], [128, 0.3]], function (x, n) { var i; for (i = 0; i < 260; i++) { var px = rnd() * n, py = rnd() * n, r = 2 + rnd() * 5, col = 'rgba(' + (rnd() < 0.5 ? '120,90,60' : '230,205,170') + ',.5)', rot = rnd() * 3; wrapped(x, n, function () { x.fillStyle = col; x.beginPath(); x.ellipse(px, py, r, r * 0.7, rot, 0, 7); x.fill(); }); } }); },
    water: function () { return noise(256, [44, 112, 150, 40, 50, 50], [[4, 0.5], [16, 0.4], [64, 0.2]], function (x, n) { var i; for (i = 0; i < 70; i++) { var px = rnd() * n, py = rnd() * n, w = 10 + rnd() * 30, col = 'rgba(220,245,255,' + (0.15 + rnd() * 0.25).toFixed(2) + ')'; wrapped(x, n, function () { x.strokeStyle = col; x.lineWidth = 1.5; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + w / 2, py - 3, px + w, py); x.stroke(); }); } }); },
    plaster: function () { return noise(256, [226, 214, 190, 30, 28, 24], [[4, 0.5], [32, 0.3], [128, 0.25]]); },
    slate: function () { return blocks(256, 8, [74, 82, 96, 40, 40, 44], 'rgba(30,34,42,.9)', '200,210,230'); },
    brass: function () { return noise(256, [184, 142, 64, 70, 54, 24], [[2, 0.5], [8, 0.3], [64, 0.2]], function (x, n) { var i; for (i = 0; i < 90; i++) { var y = rnd() * n; x.strokeStyle = 'rgba(255,236,170,' + (0.05 + rnd() * 0.1).toFixed(2) + ')'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, y); x.lineTo(n, y); x.stroke(); } }); },
    snow: function () { return noise(256, [236, 242, 250, 20, 18, 14], [[4, 0.5], [32, 0.4], [128, 0.3]]); },
    roof: function () { return blocks(256, 6, [150, 64, 44, 50, 26, 20], 'rgba(70,24,16,.9)', '255,190,160'); }
  };
  PAINT.gravel = function () { return noise(256, [128, 118, 104, 60, 56, 50], [[8, 0.4], [64, 0.5], [256, 0.5]]); };   /* railway ballast (The Switch Yard) */
  PAINT.cobble = function () { return noise(256, [150, 138, 120, 50, 46, 40], [[4, 0.4], [16, 0.5], [128, 0.3]]); };
  var TEX = Object.keys(PAINT);
  /* the painted set (GAME-TEX-1, art/pics, docs/games/ART-KIT.md): each stand-in id wears its real painting once the file arrives;
     until then, or if it fails to load, the painted stand-in stays, so a game never sees a blank surface */
  var FILES = { sand: 'game-tex-sand.webp', stone: 'game-tex-goldstone.webp', brick: 'game-tex-brick.webp', wood: 'game-tex-planks.webp',
    rock: 'game-tex-canyon.webp', granite: 'game-tex-granite.webp', meadow: 'game-tex-meadow.webp', trail: 'game-tex-trail.webp',
    water: 'game-tex-water.webp', plaster: 'game-tex-plaster.webp', slate: 'game-tex-slate.webp', brass: 'game-tex-brass.webp',
    snow: 'game-tex-snow.webp', roof: 'game-tex-rooftile.webp', gravel: 'game-tex-gravel.webp', cobble: 'game-tex-cobble.webp' };
  var real = {};   /* id -> a loaded Image, shared by every stage on the page */
  function realImg(id, done) {
    if (!FILES[id] || typeof Image === 'undefined') return;
    var r = real[id]; if (!r) { r = real[id] = { img: new Image(), ok: false, fns: [] }; r.img.decoding = 'async';
      r.img.onload = function () { r.ok = true; r.fns.forEach(function (f) { try { f(r.img); } catch (e) {} }); r.fns = []; };
      r.img.onerror = function () { r.fns = []; }; r.img.src = '/pics/' + FILES[id]; }
    if (r.ok) done(r.img); else r.fns.push(done);
  }
  TEX.forEach(function (id, i) { var f = PAINT[id]; PAINT[id] = function () { var keep = seed; seed = 1000 + i * 7919; try { return f(); } finally { seed = keep; } }; });   /* the same picture every time */
  /* the sky dome, painted top to horizon for the mood; night gets its stars from the stage, not the dome */
  var MOODS = { day: ['#4f8fd0', '#9cc8ec', '#f4e7c8'], gold: ['#5c7fb8', '#f0b870', '#ffe2a8'], dusk: ['#1f2d5a', '#7a5a8c', '#f0a070'], night: ['#050a1c', '#0f1d3f', '#263a62'] };
  var SUN = { day: ['#fff4dc', 2.2, [30, 40, 20]], gold: ['#ffd49a', 2.0, [40, 18, 10]], dusk: ['#ffb08a', 1.2, [40, 10, 0]], night: ['#b8c8ff', 1.0, [-20, 30, 10]] };
  function skyCanvas(mood) { var m = MOODS[mood] || MOODS.day, c = cv(8, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, m[0]); g.addColorStop(0.42, m[1]); g.addColorStop(0.5, m[2]); g.addColorStop(1, m[2]); x.fillStyle = g; x.fillRect(0, 0, 8, 512); return c; }
  function glow(n, rgb) { var c = cv(n), x = c.getContext('2d'), g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(' + rgb + ',1)'); g.addColorStop(0.35, 'rgba(' + rgb + ',.6)'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); return c; }
  /* a cut-out's see-through pixels take the colour beside them, so it has no dark rim when small */
  function bleed(c) { var w = c.width, h = c.height, x = c.getContext('2d'), im = x.getImageData(0, 0, w, h), d = im.data, b = cv(w, h), bx = b.getContext('2d'), i;
    bx.filter = 'blur(6px)'; for (i = 0; i < 4; i++) bx.drawImage(c, 0, 0); bx.filter = 'none'; bx.drawImage(c, 0, 0); var bd = bx.getImageData(0, 0, w, h).data;
    for (i = 0; i < d.length; i += 4) if (d[i + 3] < 250 && bd[i + 3] > 0) { d[i] = bd[i]; d[i + 1] = bd[i + 1]; d[i + 2] = bd[i + 2]; }   /* image data is not premultiplied: take the blurred colour as it is */
    x.putImageData(im, 0, 0); return c; }

  /* ---------- the flat stage: when there is no 3D (no WebGL, three.js not reachable) ---------- */
  function flatStage(el, opts) {
    var c = cv(2, 2); c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'display:block;width:100%;height:100%'; el.appendChild(c);
    var x = c.getContext('2d'), mood = opts.mood || 'day', S = { flat: true, canvas: c, ctx: x, mood: mood, frame: null, alive: true, tex: function (id) { return (cache2d[id] = cache2d[id] || PAINT[id]()); } };
    var cache2d = {};
    S.paint = function () { var r = el.getBoundingClientRect(), dpr = Math.min(W.devicePixelRatio || 1, 2); c.width = Math.max(2, Math.round(r.width * dpr)); c.height = Math.max(2, Math.round(r.height * dpr));
      x.drawImage(skyCanvas(mood), 0, 0, 8, 256, 0, 0, c.width, c.height * 0.62);
      var g = x.createPattern(S.tex(opts.ground || 'sand'), 'repeat'); x.fillStyle = g; x.fillRect(0, c.height * 0.6, c.width, c.height * 0.4);
      if (S.frame) S.frame(x, c.width, c.height); };
    S.start = function () { S.paint(); }; S.stop = function () {}; S.stats = function () { return { flat: true, fps: 0, calls: 0, tris: 0, plain: [] }; };
    S.destroy = function () { S.alive = false; W.removeEventListener('resize', S.paint); if (c.parentNode) c.parentNode.removeChild(c); };
    W.addEventListener('resize', S.paint); return S;
  }

  /* ---------- the 3D stage ---------- */
  function make(el, opts) {
    opts = opts || {};
    if (el && el.style) { var m0 = MOODS[opts.mood] || MOODS.day; el.style.backgroundImage = 'linear-gradient(' + m0[0] + ' 0%,' + m0[1] + ' 42%,' + m0[2] + ' 50%,' + m0[2] + ' 100%)'; }   /* review 14 (G-E1X): while three.js and the world load, the mood's own sky shows at once, never a flat blue screen */
    return (opts.flat ? Promise.resolve(null) : ready()).then(function (T) {
      if (!el) throw new Error('TLStage.make needs an element');
      if (!T) return flatStage(el, opts);
      try { return build3d(T, el, opts); } catch (e) { try { console.warn('TLStage: 3D did not start, flat version', e); } catch (e2) {} return flatStage(el, opts); }
    });
  }
  function build3d(T, el, opts) {

      var r0 = el.getBoundingClientRect(), mood = opts.mood || 'day', reduce = !!opts.reduce;
      var renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(W.devicePixelRatio || 1, 2)); renderer.setSize(Math.max(2, r0.width), Math.max(2, r0.height));
      renderer.outputColorSpace = T.SRGBColorSpace; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
      renderer.shadowMap.enabled = opts.shadows !== false; renderer.shadowMap.type = T.PCFSoftShadowMap;
      var canvas = renderer.domElement; canvas.setAttribute('aria-hidden', 'true'); canvas.style.cssText = 'display:block;width:100%;height:100%;opacity:0' + (reduce ? '' : ';transition:opacity .45s ease'); el.appendChild(canvas);   /* hidden until its first frame is drawn, then it fades in over the painted sky */
      var scene = new T.Scene(), camera = new T.PerspectiveCamera(opts.fov || 55, Math.max(2, r0.width) / Math.max(2, r0.height), 0.1, 900);
      var cache = {}, mats = [], frameFns = [], alive = true, raf = 0, last = 0, t0 = 0;
      var S = { THREE: T, scene: scene, camera: camera, renderer: renderer, canvas: canvas, flat: false, mood: mood, reduce: reduce, time: 0, slow: 0 };
      function texOf(id) { if (!PAINT[id]) throw new Error('TLStage: no texture "' + id + '" (TLStage.TEX)'); if (!cache[id]) { var t = new T.CanvasTexture(PAINT[id]()); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); cache[id] = t;
        t.users = []; realImg(id, function (img) { if (!alive) return; var cv0 = t.source.data, c2 = cv0 && cv0.getContext && cv0.getContext('2d');
          if (c2 && (cv0.width !== img.width || cv0.height !== img.height)) { c2.clearRect(0, 0, cv0.width, cv0.height); c2.drawImage(img, 0, 0, cv0.width, cv0.height); } else t.source.data = img;
          t.needsUpdate = true; t.users.forEach(function (u) { u.needsUpdate = true; }); }); }   /* every material's copy shares this picture, so all of them switch at once. The painting is drawn into the drawn texture's own canvas at its size: three.js (r160) sizes a texture once, at its first upload, so a 1024 px painting put in its place after the first frame did not fit and never showed (and copies a game made itself change too) */ return cache[id]; }
      /* a material always wears a texture; rx, ry: how many times it repeats */
      S.mat = function (id, rx, ry, o) { o = o || {}; var base = texOf(id), t = base.clone(); t.needsUpdate = true; base.users.push(t); t.repeat.set(rx || 1, ry || rx || 1);
        var m = new T.MeshStandardMaterial({ map: t, roughness: o.rough == null ? 0.92 : o.rough, metalness: o.metal || 0, side: o.side || T.FrontSide }); if (o.tint) m.color.set(o.tint); mats.push(m); return m; };
      S.mesh = function (geo, id, rx, ry, o) { var m = new T.Mesh(geo, S.mat(id, rx, ry, o)); m.castShadow = !(o && o.noShadow); m.receiveShadow = true; return m; };
      S.box = function (w, h, d, id, scale) { var k = scale || 2; return S.mesh(new T.BoxGeometry(w, h, d), id, Math.max(1, w / k), Math.max(1, h / k)); };
      /* a painted model by its library id: a Promise of a fresh copy that casts and takes shadows, or null if it cannot load
         (the game keeps what it drew in code) */
      S.model = function (id) { return loadModel(id).then(function (sc) { if (!sc || !alive) return null; var o = sc.clone(true); o.traverse(function (k) { if (k.isMesh) { k.castShadow = true; k.receiveShadow = true; } }); return o; }); };
      S.ground = function (id, size, k) { var g = new T.PlaneGeometry(size, size, 1, 1), m = S.mesh(g, id, size / (k || 6), size / (k || 6), { noShadow: true }); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; scene.add(m); return m; };
      /* the sky dome and the sun (one light, one direction, for the whole scene) */
      var skyT = new T.CanvasTexture(skyCanvas(mood)); skyT.colorSpace = T.SRGBColorSpace;
      var sky = new T.Mesh(new T.SphereGeometry(800, 24, 12), new T.MeshBasicMaterial({ map: skyT, side: T.BackSide, depthWrite: false, fog: false })); sky.renderOrder = -10; scene.add(sky); S.skyDome = sky;
      if (opts.shine) {   /* shine: a soft painted room around the world for metals to reflect (brass, a bell), so metal reads as metal */
        var ec = cv(256, 128), ex = ec.getContext('2d'), eg = ex.createLinearGradient(0, 0, 0, 128), mm = MOODS[mood] || MOODS.day;
        eg.addColorStop(0, mm[0]); eg.addColorStop(0.45, '#fff4dc'); eg.addColorStop(0.55, mm[2]); eg.addColorStop(1, '#2a2018'); ex.fillStyle = eg; ex.fillRect(0, 0, 256, 128);
        [[40, 40], [128, 34], [210, 44]].forEach(function (q) { var rg = ex.createRadialGradient(q[0], q[1], 0, q[0], q[1], 26); rg.addColorStop(0, 'rgba(255,250,235,1)'); rg.addColorStop(1, 'rgba(255,250,235,0)'); ex.fillStyle = rg; ex.fillRect(0, 0, 256, 128); });
        var et = new T.CanvasTexture(ec); et.mapping = T.EquirectangularReflectionMapping; et.colorSpace = T.SRGBColorSpace;
        var pm = new T.PMREMGenerator(renderer), env = pm.fromEquirectangular(et); scene.environment = env.texture; S.envTarget = env; et.dispose(); pm.dispose();
      }
      var sv = SUN[mood] || SUN.day, sun = new T.DirectionalLight(sv[0], sv[1]); sun.position.set(sv[2][0], sv[2][1], sv[2][2]); sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048); var sc = sun.shadow.camera; sc.left = -40; sc.right = 40; sc.top = 40; sc.bottom = -40; sc.near = 1; sc.far = 160; sc.updateProjectionMatrix(); sun.shadow.bias = -0.0005; S.sun = sun;
      scene.add(sun); scene.add(sun.target); scene.add(new T.HemisphereLight(mood === 'night' ? '#6f86c8' : MOODS[mood][1], mood === 'night' ? '#3a3448' : '#6a5030', mood === 'night' ? 1.3 : 0.9));   /* night: a moonlit fill, so shaded sides never go black */ S.sun = sun;
      scene.fog = new T.Fog(MOODS[mood][2], 90, 420);
      /* the sun follows a point (the boy), so shadows stay sharp where he is */
      S.follow = function (v) { sun.position.set(v.x + sv[2][0], v.y + sv[2][1], v.z + sv[2][2]); sun.target.position.copy(v); };
      if (mood === 'night') { var n = 700, pos = new Float32Array(n * 3), i; for (i = 0; i < n; i++) { var th = rnd() * Math.PI * 2, ph = Math.acos(0.15 + rnd() * 0.85), rr = 760; pos[i * 3] = rr * Math.sin(ph) * Math.cos(th); pos[i * 3 + 1] = rr * Math.cos(ph); pos[i * 3 + 2] = rr * Math.sin(ph) * Math.sin(th); }
        var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pos, 3)); var st = new T.CanvasTexture(glow(32, '255,250,230')); st.colorSpace = T.SRGBColorSpace;
        var stars = new T.Points(pg, new T.PointsMaterial({ map: st, size: 6, sizeAttenuation: false, transparent: true, depthWrite: false, fog: false })); scene.add(stars); S.stars = stars; }
      /* a cut-out that always faces the camera (people, animals, plants): a picture or canvas, h world units tall, standing on its feet */
      S.cutout = function (img, h) { var c = img instanceof HTMLCanvasElement ? img : (function () { var k = cv(img.naturalWidth || img.width, img.naturalHeight || img.height); k.getContext('2d').drawImage(img, 0, 0); return k; })();
        bleed(c); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; var sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.08 }));
        sp.scale.set(h * c.width / c.height, h, 1); sp.center.set(0.5, 0); return sp; };
      /* an answer plate: the word or letter painted big on a plate of a texture; .px() is its text's height on screen now */
      S.plate = function (text, o) { o = o || {}; var w = o.w || 2.4, h = o.h || 1.4, c = cv(512, Math.round(512 * h / w)), x = c.getContext('2d'), pat = x.createPattern(PAINT[o.tex || 'plaster'](), 'repeat');
        x.fillStyle = pat; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = 'rgba(120,80,30,.9)'; x.lineWidth = 14; x.strokeRect(7, 7, c.width - 14, c.height - 14);
        var fs = c.height * 0.62; x.font = '700 ' + fs + 'px ' + (o.font || "'Frank Ruhl Libre','Trebuchet MS',serif"); x.textAlign = 'center'; x.textBaseline = 'middle'; if (o.rtl) x.direction = 'rtl';
        var mw = x.measureText(text).width; if (mw > c.width * 0.86) { fs *= c.width * 0.86 / mw; x.font = '700 ' + fs + 'px ' + (o.font || "'Frank Ruhl Libre','Trebuchet MS',serif"); }
        x.fillStyle = o.ink || '#2a1606'; x.fillText(text, c.width / 2, c.height / 2);   /* dark ink on a light plaque: the clearest thing on screen (Art Bible 1.6) */
        var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, roughness: 0.8, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: o.glow == null ? 0.75 : o.glow }));   /* lit from within, so it reads in every mood */ m.castShadow = true;
        m.userData.plate = { text: text, textH: h * fs * 0.72 / c.height }; mats.push(m.material); return m; };
      var v3 = new T.Vector3(), v4 = new T.Vector3();
      S.px = function (obj) { var p = obj.userData.plate; if (!p) return 0; obj.getWorldPosition(v3); v4.copy(v3); v4.y += p.textH * obj.scale.y; v3.project(camera); v4.project(camera);
        if (v3.z > 1 || v3.z < -1) return 0; return Math.abs(v4.y - v3.y) / 2 * canvas.clientHeight; };
      S.onFrame = function (fn) { frameFns.push(fn); };
      function resize() { var r = el.getBoundingClientRect(); if (!r.width || !r.height) return; renderer.setSize(r.width, r.height); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); }
      W.addEventListener('resize', resize);
      /* frames: counted; a slow machine first loses fine pixels and shadows, then the game is told (it may turn to its flat version) */
      var fr = { n: 0, ms: 0, worst: 0, win: [], calls: 0, tris: 0 };
      function loop(now) { if (!alive) return; raf = requestAnimationFrame(loop); var dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now; if (!t0) t0 = now; S.time += reduce ? dt * 0.5 : dt;
        for (var i = 0; i < frameFns.length; i++) try { frameFns[i](dt, S.time); } catch (e) { console.error('TLStage frame', e); }
        var a = performance.now(); renderer.render(scene, camera); var ms = performance.now() - a; if (!opts.hold && canvas.style.opacity === '0') canvas.style.opacity = '1';   /* opts.hold: the game shows the canvas itself (S.show()), e.g. once its library models are in */
        fr.n++; if (dt) { fr.win.push(dt * 1000); if (fr.win.length > 90) fr.win.shift(); } fr.calls = Math.max(fr.calls, renderer.info.render.calls); fr.tris = Math.max(fr.tris, renderer.info.render.triangles); void ms;
        if (fr.win.length === 90 && now - t0 > 3000) { var avg = fr.win.reduce(function (p, q) { return p + q; }, 0) / 90;
          if (avg > 34 && S.slow === 0) { S.slow = 1; renderer.setPixelRatio(1); renderer.shadowMap.enabled = false; mats.forEach(function (m) { m.needsUpdate = true; }); resize(); fr.win = []; t0 = now; }
          else if (avg > 34 && S.slow === 1) { S.slow = 2; fr.win = []; if (opts.onSlow) try { opts.onSlow(); } catch (e) {} } } }
      S.show = function () { canvas.style.opacity = '1'; };
      S.start = function () { if (!raf) raf = requestAnimationFrame(loop); };
      S.stop = function () { cancelAnimationFrame(raf); raf = 0; last = 0; };
      /* the check log: frames a second, draw calls, triangles, and every plain (untextured) mesh in view */
      S.stats = function () { var plain = []; scene.traverseVisible(function (o) { if (!(o.isMesh || o.isSprite || o.isPoints)) return; [].concat(o.material).forEach(function (m) { if (m && !m.map) plain.push((o.name || o.type) + ' ' + (m.color ? '#' + m.color.getHexString() : '')); }); });
        var avg = fr.win.length ? fr.win.reduce(function (p, q) { return p + q; }, 0) / fr.win.length : 0; return { flat: false, fps: avg ? +(1000 / avg).toFixed(1) : 0, calls: fr.calls, tris: fr.tris, plain: plain, slow: S.slow }; };
      S.destroy = function () { alive = false; S.stop(); if (S.envTarget) { S.envTarget.dispose(); S.envTarget = null; } W.removeEventListener('resize', resize); scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); }); });
        Object.keys(cache).forEach(function (k) { cache[k].dispose(); }); if (sun.shadow.map) sun.shadow.map.dispose(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {}   /* give the WebGL context back: a browser keeps only about 16 */ if (canvas.parentNode) canvas.parentNode.removeChild(canvas); };
      camera.position.set(0, 3, 10); camera.lookAt(0, 1.5, 0);
      return S;
  }
  W.TLStage = { ready: ready, make: make, TEX: TEX, FILES: FILES, MOODS: Object.keys(MOODS), paint: function (id) { return PAINT[id](); }, src: SRC };
})();
