/* Midbar Dash: THE LOOK (part 2, HoS 2026-11-30: "over the top, high end, much more glossy, much more exciting").
   Everything here is drawing only; no learning, no content, no buttons (those stay in learn.js, data.js and the app's kit).
   - textures made in code once: glossy carved plaques (stone, gold, glowing), light (glow, sparkles, rays, sun burst, lens),
     soft clouds, the runner's soft shadow, sand grains, a vignette and colour grades;
   - Particles: one pool of sprites, capped, reused (never made and thrown away every frame); additive light where it is light;
   - Ground: the painted path (art/pics/dash-path) laid in true perspective as thin bands that scroll toward the boy;
   - Props: rocks, tents and boulders cut from the world pictures stream past on both sides at their depth.
   Works on WebGL and on the canvas fall-back (old Chromebooks). Reduce motion: fewer particles, no sway, no shimmer (game.js asks). */
(function (root) {
  'use strict';
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function rr(x, px, py, w, h, r) { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); }
  function lin(x, x0, y0, x1, y1, stops) { var g = x.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function rad(x, cx, cy, r0, r1, stops) { var g = x.createRadialGradient(cx, cy, r0, cx, cy, r1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function rng(s) { s = s || 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  /* a carved plaque: rim with a bevel, an inset face, a gloss sweep and a rim light. kind: stone | gold | glow */
  var PL = {
    stone: { rim: ['#FBE7BF', '#E2B877', '#A8713A'], face: ['#FFF8E8', '#F6E3BC', '#E9CC92'], edge: 'rgba(120,70,20,.55)', glow: null },
    gold: { rim: ['#FFF6C4', '#FFC93C', '#B86E00'], face: ['#FFF9D8', '#FFE48A', '#F3B83A'], edge: 'rgba(130,70,0,.6)', glow: 'rgba(255,200,60,.85)' },
    glow: { rim: ['#FFFBE6', '#FFE08A', '#E7A532'], face: ['#FFFFF6', '#FFF3C4', '#FFE08A'], edge: 'rgba(160,100,10,.45)', glow: 'rgba(255,214,90,.95)' }
  };
  function plaque(kind) { var P = PL[kind] || PL.stone, W = 320, H = 256, pad = 30, c = cv(W + pad * 2, H + pad * 2), x = c.getContext('2d'), R = rng(kind.length * 7 + 3), ox = pad, oy = pad;
    if (P.glow) { x.save(); x.shadowColor = P.glow; x.shadowBlur = 28; x.fillStyle = P.glow; rr(x, ox + 6, oy + 6, W - 12, H - 12, 44); x.fill(); x.restore(); }
    x.save(); x.shadowColor = 'rgba(60,25,0,.45)'; x.shadowBlur = 16; x.shadowOffsetY = 10; x.fillStyle = P.rim[2]; rr(x, ox, oy, W, H, 46); x.fill(); x.restore();
    x.fillStyle = lin(x, 0, oy, 0, oy + H, [[0, P.rim[0]], [0.45, P.rim[1]], [1, P.rim[2]]]); rr(x, ox, oy, W, H, 46); x.fill();
    /* bevel light from the top left, shade at the bottom right */
    x.save(); rr(x, ox, oy, W, H, 46); x.clip(); x.lineWidth = 10; x.strokeStyle = lin(x, ox, oy, ox + W, oy + H, [[0, 'rgba(255,255,255,.95)'], [0.45, 'rgba(255,255,255,.1)'], [0.55, 'rgba(0,0,0,.05)'], [1, 'rgba(70,30,0,.45)']]); rr(x, ox + 4, oy + 4, W - 8, H - 8, 42); x.stroke(); x.restore();
    /* stone grain */
    for (var i = 0; i < 260; i++) { x.fillStyle = R() < 0.5 ? 'rgba(255,255,255,.12)' : 'rgba(90,50,10,.08)'; x.fillRect(ox + 8 + R() * (W - 16), oy + 8 + R() * (H - 16), 1 + R() * 2.5, 1 + R() * 2.5); }
    /* the carved face: an inner shadow along its top edge (carved in), a light lip along the bottom */
    var fi = 22, fx = ox + fi, fy = oy + fi, fw = W - fi * 2, fh = H - fi * 2;
    x.fillStyle = lin(x, 0, fy, 0, fy + fh, [[0, P.face[0]], [0.55, P.face[1]], [1, P.face[2]]]); rr(x, fx, fy, fw, fh, 30); x.fill();
    x.save(); rr(x, fx, fy, fw, fh, 30); x.clip(); x.shadowColor = P.edge; x.shadowBlur = 14; x.shadowOffsetY = 6; x.lineWidth = 12; x.strokeStyle = P.edge; rr(x, fx - 6, fy - 6, fw + 12, fh + 12, 36); x.stroke(); x.restore();
    x.lineWidth = 2.5; x.strokeStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.moveTo(fx + 30, fy + fh + 1.5); x.lineTo(fx + fw - 30, fy + fh + 1.5); x.stroke();
    /* the gloss: a soft sweep over the top of the face, and a bright glint at the top-left corner */
    x.save(); rr(x, fx, fy, fw, fh, 30); x.clip(); x.fillStyle = lin(x, 0, fy, 0, fy + fh * 0.55, [[0, 'rgba(255,255,255,.75)'], [1, 'rgba(255,255,255,0)']]); x.beginPath(); x.ellipse(fx + fw * 0.45, fy - fh * 0.1, fw * 0.7, fh * 0.48, -0.08, 0, Math.PI * 2); x.fill(); x.restore();
    x.fillStyle = rad(x, ox + 46, oy + 30, 0, 34, [[0, 'rgba(255,255,255,.95)'], [1, 'rgba(255,255,255,0)']]); x.fillRect(ox, oy, 100, 70);
    return c; }
  function glow(col, s) { s = s || 256; var c = cv(s, s), x = c.getContext('2d'); x.fillStyle = rad(x, s / 2, s / 2, 0, s / 2, [[0, col || 'rgba(255,236,170,1)'], [0.25, 'rgba(255,200,80,.55)'], [0.6, 'rgba(255,170,40,.16)'], [1, 'rgba(255,160,40,0)']]); x.fillRect(0, 0, s, s); return c; }
  function soft(col, s) { s = s || 64; var c = cv(s, s), x = c.getContext('2d'); x.fillStyle = rad(x, s / 2, s / 2, 0, s / 2, [[0, col], [1, 'rgba(255,255,255,0)']]); x.fillRect(0, 0, s, s); return c; }
  /* a four-point sparkle with a hot center */
  function spark() { var s = 64, c = cv(s, s), x = c.getContext('2d'), m = s / 2; x.fillStyle = rad(x, m, m, 0, m * 0.5, [[0, 'rgba(255,255,255,1)'], [0.4, 'rgba(255,230,150,.6)'], [1, 'rgba(255,200,80,0)']]); x.fillRect(0, 0, s, s);
    [[1, 0.09], [0.09, 1]].forEach(function (k) { x.save(); x.translate(m, m); x.scale(k[0], k[1]); x.fillStyle = rad(x, 0, 0, 0, m, [[0, 'rgba(255,255,255,1)'], [0.5, 'rgba(255,236,170,.55)'], [1, 'rgba(255,210,100,0)']]); x.beginPath(); x.arc(0, 0, m, 0, 7); x.fill(); x.restore(); }); return c; }
  /* a sun burst: soft wedges of light from the middle (god rays, the gate bursting open) */
  function rays(n, s, col) { s = s || 512; var c = cv(s, s), x = c.getContext('2d'), m = s / 2, R = rng(n * 13);
    for (var i = 0; i < n; i++) { var a = (i / n) * Math.PI * 2 + R() * 0.2, w = 0.05 + R() * 0.09; x.fillStyle = rad(x, m, m, 0, m, [[0, col || 'rgba(255,240,190,.9)'], [0.5, 'rgba(255,214,120,.35)'], [1, 'rgba(255,200,90,0)']]);
      x.beginPath(); x.moveTo(m, m); x.arc(m, m, m * (0.7 + R() * 0.3), a - w, a + w); x.closePath(); x.fill(); } return c; }
  function ring() { var s = 256, c = cv(s, s), x = c.getContext('2d'), m = s / 2; x.lineWidth = 10; x.strokeStyle = 'rgba(255,230,140,.9)'; x.shadowColor = 'rgba(255,200,60,1)'; x.shadowBlur = 18; x.beginPath(); x.arc(m, m, m - 26, 0, 7); x.stroke();
    x.lineWidth = 3; x.strokeStyle = 'rgba(140,200,255,.8)'; x.beginPath(); x.arc(m, m, m - 40, 0, 7); x.stroke(); return c; }
  function streak() { var c = cv(16, 256), x = c.getContext('2d'); x.fillStyle = lin(x, 0, 0, 0, 256, [[0, 'rgba(255,255,255,0)'], [0.7, 'rgba(255,245,210,.85)'], [1, 'rgba(255,255,255,0)']]); x.fillRect(4, 0, 8, 256); return c; }
  function cloud(seed) { var w = 512, h = 200, c = cv(w, h), x = c.getContext('2d'), R = rng(seed);
    for (var i = 0; i < 26; i++) { var px = 70 + R() * (w - 140), py = 70 + R() * 60 - Math.sin((px / w) * Math.PI) * 40, r = 34 + R() * 52;
      x.fillStyle = rad(x, px, py, 0, r, [[0, 'rgba(255,250,240,.85)'], [0.6, 'rgba(255,236,214,.45)'], [1, 'rgba(255,220,190,0)']]); x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
    x.globalCompositeOperation = 'source-atop'; x.fillStyle = lin(x, 0, 0, 0, h, [[0, 'rgba(255,255,255,0)'], [0.6, 'rgba(255,190,120,.25)'], [1, 'rgba(240,140,90,.45)']]); x.fillRect(0, 0, w, h); return c; }
  function shadow() { var c = cv(128, 48), x = c.getContext('2d'); x.save(); x.scale(1, 48 / 128); x.fillStyle = rad(x, 64, 64, 0, 64, [[0, 'rgba(40,20,0,.55)'], [0.6, 'rgba(40,20,0,.22)'], [1, 'rgba(40,20,0,0)']]); x.fillRect(0, 0, 128, 128); x.restore(); return c; }
  function grain(col) { var c = cv(12, 12), x = c.getContext('2d'); x.fillStyle = col; x.beginPath(); x.ellipse(6, 6, 5, 4, 0.4, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.arc(4.5, 4.5, 1.6, 0, 7); x.fill(); return c; }
  function shard() { var c = cv(24, 24), x = c.getContext('2d'); x.fillStyle = lin(x, 0, 0, 24, 24, [[0, '#FFF8D0'], [0.5, '#FFCE45'], [1, '#C77B00']]); x.beginPath(); x.moveTo(3, 4); x.lineTo(20, 2); x.lineTo(22, 14); x.lineTo(9, 21); x.closePath(); x.fill(); return c; }
  /* the edges of the screen: a dark vignette (depth) and a gold one (a combo) */
  function vignette(col, inner) { var w = 512, h = 288, c = cv(w, h), x = c.getContext('2d'); x.save(); x.scale(1, h / w); x.fillStyle = rad(x, w / 2, w / 2, w * (inner || 0.32), w * 0.74, [[0, 'rgba(0,0,0,0)'], [1, col]]); x.fillRect(0, 0, w, w); x.restore(); return c; }
  /* a colour grade over the world: warm light from the top, a haze at the horizon */
  function grade(top, mid, bot) { var c = cv(64, 256), x = c.getContext('2d'); x.fillStyle = lin(x, 0, 0, 0, 256, [[0, top], [0.4, mid], [1, bot]]); x.fillRect(0, 0, 64, 256); return c; }
  function haze(col) { var c = cv(64, 128), x = c.getContext('2d'); x.fillStyle = lin(x, 0, 0, 0, 128, [[0, col.replace(/,[\d.]+\)$/, ',0)')], [0.22, col], [0.4, col], [1, col.replace(/,[\d.]+\)$/, ',0)')]]); x.fillRect(0, 0, 64, 128); return c; }

  function Textures(PX) { var T = {}, from = function (c) { return PX.Texture.from(c); };
    var lazy = { plaque: function () { return from(plaque('stone')); }, plaqueGold: function () { return from(plaque('gold')); }, plaqueGlow: function () { return from(plaque('glow')); },
      glow: function () { return from(glow()); }, glowBlue: function () { return from(glow('rgba(200,235,255,1)')); }, dot: function () { return from(soft('rgba(255,255,255,1)')); }, gold: function () { return from(soft('rgba(255,214,90,1)')); },
      dust: function () { return from(soft('rgba(226,186,128,.9)')); }, dustRed: function () { return from(soft('rgba(214,140,96,.9)')); }, spark: function () { return from(spark()); }, rays: function () { return from(rays(14)); }, burst: function () { return from(rays(22, 512, 'rgba(255,250,215,1)')); },
      ring: function () { return from(ring()); }, streak: function () { return from(streak()); }, shadow: function () { return from(shadow()); }, shard: function () { return from(shard()); },
      sand1: function () { return from(grain('#E7B978')); }, sand2: function () { return from(grain('#D49A55')); }, sand3: function () { return from(grain('#F6D7A2')); },
      cloud1: function () { return from(cloud(3)); }, cloud2: function () { return from(cloud(11)); }, cloud3: function () { return from(cloud(29)); },
      vig: function () { return from(vignette('rgba(60,25,0,.55)')); }, vigGold: function () { return from(vignette('rgba(255,190,50,.9)', 0.4)); } };
    Object.keys(lazy).forEach(function (k) { Object.defineProperty(T, k, { configurable: true, get: function () { var v = lazy[k](); Object.defineProperty(T, k, { value: v }); return v; } }); });
    T.grade = function (a, b, c) { return from(grade(a, b, c)); }; T.haze = function (col) { return from(haze(col)); }; return T; }

  /* ---- PARTICLES: one pool, a hard cap, light added (not painted over) ---- */
  function Particles(PX, layer, cap) { this.PX = PX; this.layer = layer; this.cap = cap || 160; this.live = []; this.pool = []; }
  Particles.prototype.add = function (o) { if (this.live.length >= this.cap) return null; var sp = this.pool.pop() || new this.PX.Sprite(); sp.texture = o.tex; sp.anchor.set(0.5); sp.visible = true; sp.alpha = o.a == null ? 1 : o.a; sp.rotation = o.rot || 0;
    sp.blendMode = o.add ? this.PX.BLEND_MODES.ADD : this.PX.BLEND_MODES.NORMAL; sp.tint = 0xFFFFFF; sp.position.set(o.x, o.y); this.layer.addChild(sp);
    var p = { sp: sp, vx: o.vx || 0, vy: o.vy || 0, g: o.g || 0, t: 0, life: o.life || 0.8, s0: o.s0 == null ? 1 : o.s0, s1: o.s1 == null ? (o.s0 == null ? 1 : o.s0) : o.s1, a0: sp.alpha, vr: o.vr || 0, drag: o.drag || 0, sy: o.sy || 1, fade: o.fade == null ? 1 : o.fade, w: o.w || 0 };
    sp.scale.set(p.s0, p.s0 * p.sy); this.live.push(p); return p; };
  Particles.prototype.update = function (dt) { for (var i = this.live.length - 1; i >= 0; i--) { var p = this.live[i], sp = p.sp; p.t += dt; var k = p.t / p.life;
      if (k >= 1) { sp.visible = false; this.layer.removeChild(sp); this.pool.push(sp); this.live.splice(i, 1); continue; }
      if (p.drag) { var d = Math.max(0, 1 - p.drag * dt); p.vx *= d; p.vy *= d; } p.vy += p.g * dt; sp.x += p.vx * dt; sp.y += p.vy * dt; sp.rotation += p.vr * dt;
      var s = p.s0 + (p.s1 - p.s0) * k; sp.scale.set(s, s * p.sy); sp.alpha = p.a0 * (p.fade ? (k < 0.15 && p.w ? k / 0.15 : 1 - Math.pow(k, 1.6)) : 1); } };
  Particles.prototype.clear = function () { var self = this; this.live.forEach(function (p) { p.sp.visible = false; self.layer.removeChild(p.sp); self.pool.push(p.sp); }); this.live = []; };

  /* ---- THE GROUND: the painted path in true perspective, as thin bands (cheap on canvas and on WebGL) ----
     The picture is laid down repeating along the path (two copies stacked, so a band never wraps). worldW = how wide the picture is in world units. */
  /* gl: with a graphics chip the bands are one mesh of true trapezoids (no steps at the edges); on the canvas fall-back, plain sprites */
  function Ground(PX, layer, n, gl) { this.PX = PX; this.layer = layer; this.n = n || 56; this.bands = []; this.base = null; this.gl = !!gl && !!PX.SimpleMesh; }
  Ground.prototype.set = function (img, worldW) { var w = Math.min(768, img.width), h = Math.round(img.height * w / img.width), c = cv(w, h * 2), x = c.getContext('2d'); x.drawImage(img, 0, 0, w, h); x.drawImage(img, 0, h, w, h);
    var px = x.getImageData(Math.round(w * 0.4), 0, Math.round(w * 0.2), h).data, r = 0, gg = 0, bb = 0, n = 0; for (var q = 0; q < px.length; q += 64) { r += px[q]; gg += px[q + 1]; bb += px[q + 2]; n++; } this.sand = [r / n, gg / n, bb / n];
    /* the sides of the picture fade into the plain sand around the path, so its edges never show */
    x.globalCompositeOperation = 'destination-out'; var fw = w * 0.16; x.fillStyle = lin(x, 0, 0, fw, 0, [[0, 'rgba(0,0,0,1)'], [1, 'rgba(0,0,0,0)']]); x.fillRect(0, 0, fw, h * 2);
    x.fillStyle = lin(x, w - fw, 0, w, 0, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,1)']]); x.fillRect(w - fw, 0, fw, h * 2); x.globalCompositeOperation = 'source-over';
    if (this.base) this.base.destroy(true); this.base = new this.PX.BaseTexture(c); this.tw = w; this.th = h; this.worldW = worldW; this.worldL = worldW * h / w;
    var self = this; this.bands.forEach(function (b) { b.destroy(); }); this.bands = []; if (this.mesh) { this.mesh.destroy(); this.mesh = null; }
    if (this.gl) { var N = this.n, vx = new Float32Array(N * 8), uv = new Float32Array(N * 8), ix = new Uint16Array(N * 6);
      for (var k = 0; k < N; k++) { var o = k * 4; ix.set([o, o + 1, o + 2, o + 1, o + 3, o + 2], k * 6); }
      this.mesh = new this.PX.SimpleMesh(new this.PX.Texture(this.base), vx, uv, ix); this.uvb = this.mesh.geometry.getBuffer('aTextureCoord'); this.layer.addChild(this.mesh); return; }
    for (var i = 0; i < this.n; i++) { var t = new this.PX.Texture(this.base, new this.PX.Rectangle(0, 0, w, 4)), s = new this.PX.Sprite(t); self.bands.push(s); self.layer.addChild(s); } };
  /* V: the camera; sy(z), zAt(y) and sx(x,z) from game.js; scroll: how far he has run (world units) */
  Ground.prototype.draw = function (V, zAt, sx, scroll, zFar) { if (!this.base) return; var y0 = V.hz + V.f * V.camH / zFar, y1 = V.h, n = this.bands.length;
    if (this.mesh) { var N = this.n, vx = this.mesh.vertices, uv = this.uvb.data, W2 = this.worldW / 2;
      for (var j = 0; j < N; j++) { var a0 = j / N, a1 = (j + 1) / N, yA = y0 + (y1 - y0) * a0 * a0, yB = y0 + (y1 - y0) * a1 * a1 + 0.5, zA = zAt(yA), zB = zAt(Math.min(yB, V.h + 40));
        var u0 = (-(zA + scroll) / this.worldL) % 1; if (u0 < 0) u0 += 1; var sp = Math.min(0.98, (zA - zB) / this.worldL), o = j * 8;
        vx[o] = sx(-W2, zA); vx[o + 1] = yA; vx[o + 2] = sx(W2, zA); vx[o + 3] = yA; vx[o + 4] = sx(-W2, zB); vx[o + 5] = yB; vx[o + 6] = sx(W2, zB); vx[o + 7] = yB;
        /* rows of the picture run toward him (far at the top of a band); the picture is stacked twice, so v in 0..1 is two pictures */
        var vt = u0 / 2, vb = (u0 + sp) / 2; uv[o] = 0; uv[o + 1] = vt; uv[o + 2] = 1; uv[o + 3] = vt; uv[o + 4] = 0; uv[o + 5] = vb; uv[o + 6] = 1; uv[o + 7] = vb; }
      this.uvb.update(); return; }
    for (var i = 0; i < n; i++) { var b = this.bands[i], k0 = i / n, k1 = (i + 1) / n;
      /* bands are thinner near the horizon (where a pixel is a lot of path) */
      var ya = y0 + (y1 - y0) * Math.pow(k0, 1.5), yb = y0 + (y1 - y0) * Math.pow(k1, 1.5) + 2, za = zAt(ya), zb = zAt(Math.min(yb, V.h + 40)), zm = (za + zb) / 2;
      var v0 = (-(za + scroll) / this.worldL) % 1, span = Math.min(0.98, (za - zb) / this.worldL); if (v0 < 0) v0 += 1;
      var t = b.texture; t.frame.y = v0 * this.th; t.frame.height = Math.max(0.5, span * this.th); t.frame.x = 0; t.frame.width = this.tw; t.updateUvs();
      var w = this.worldW * V.f / zm; b.width = w; b.height = yb - ya; b.x = sx(0, zm) - w / 2; b.y = ya; } };

  /* ---- PROPS beside the path, cut from the world pictures (crop boxes in data.js, PROPS) ---- */
  function cutProp(img, box, fadeBottom) { var c = cv(box[2], box[3]), x = c.getContext('2d'); x.drawImage(img, box[0], box[1], box[2], box[3], 0, 0, box[2], box[3]);
    x.globalCompositeOperation = 'destination-out';
    if (fadeBottom) { x.fillStyle = lin(x, 0, box[3] * (1 - fadeBottom), 0, box[3], [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.9)']]); x.fillRect(0, 0, box[2], box[3]); }
    var fw = box[2] * 0.1; x.fillStyle = lin(x, 0, 0, fw, 0, [[0, 'rgba(0,0,0,1)'], [1, 'rgba(0,0,0,0)']]); x.fillRect(0, 0, fw, box[3]); x.fillStyle = lin(x, box[2] - fw, 0, box[2], 0, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,1)']]); x.fillRect(box[2] - fw, 0, fw, box[3]); return c; }

  root.MD_LOOK = { Textures: Textures, Particles: Particles, Ground: Ground, cutProp: cutProp, cv: cv, rng: rng };
})(typeof window !== 'undefined' ? window : this);
