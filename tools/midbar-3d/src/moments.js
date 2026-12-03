// THE BIG MOMENTS in 3D (design doc section 4), each opened only by reading: the canyon chase (a boulder rolls after him; 4 doors; the
// side cave), the dune slide (three slopes split by rock ridges, a flag with a word on each), the waterfall leap (three landing ledges,
// each with a word plaque; a wrong one tips him into the pool), the night lantern run (all doors glow the same; the right one blazes only
// after he goes through), and the FINALES at the end of a world: the Great Gate opens and the freed friend runs out (W1-3), Zeidy's
// lantern on a rock (W4), the water jars filled at the spring (W5), and the great camp cheering (W6). What an answer MEANS stays in main.js.
import * as THREE from 'three';
import { LANE, LANES, lerp, smooth, rnd, tex, cv, T, scene, doorLight, spawn, goldBurst, sandPuff, groundY, faceCam, FX, dropAt, groundRefresh, theme, buildCamp, buildOasis, waterGeo } from './scene.js';
import { P, R, WT, shake, doorCanvas, cheerSprite, fitText } from './play.js';
import { joined } from './art.js';
import { AU } from './audio.js';

const M = { objs: [], boulder: null, gap: 0, fin: null, lamp: null };
const keep = (m) => { scene.add(m); M.objs.push(m); return m; };
const rockMat = () => T.rockM || (T.rockM = new THREE.MeshStandardMaterial({ color: 0xb87a4e, roughness: 0.95, flatShading: true }));
function lumpy(r, d, k = 0.22) { const g = new THREE.IcosahedronGeometry(r, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + k * (Math.sin(x * 2.1 + y * 1.3) * Math.sin(z * 1.7 - x) + 0.4 * Math.sin(y * 4.1 + z * 3.3)); p.setXYZ(i, x * n, y * n, z * n); } g.computeVertexNormals(); return g; }
function glowSprite(col, s) { const g = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); g.scale.set(s, s, 1); return g; }

/* a new run: everything from the last run's moments goes */
export function momentsReset() {
  M.objs.forEach((m) => { scene.remove(m); m.traverse((o) => { if (o.geometry && o.geometry !== T.planeGeo) o.geometry.dispose(); }); }); M.objs = []; M.boulder = null; M.fin = null;
  const bent = FX.slide || FX.leaps.length || FX.flat; FX.slide = null; FX.leaps.length = 0; FX.flat = null; if (bent) groundRefresh(1e9, -1e9);
  Object.assign(R, { cut: null, look: 0, nightWant: 0, night: 0, carry: null, fade: 0, sliding: false, fin: null, finPose: '', friendsClose: 0, leapCam: 0 });
  AU.loop('rumble', 0); AU.loop('hiss', 0); AU.loop('roar', 0); R.friends.forEach((f) => { f.m.visible = true; });
  if (!M.lamp) { M.lamp = new THREE.Group(); const box = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.18), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.6, 0.7) })); const top = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.12, 6), T.darkWood); top.position.y = 0.18; M.lamp.add(box, top, glowSprite(new THREE.Color(2.4, 1.5, 0.6), 1.6)); scene.add(M.lamp); }
  M.lamp.visible = false;
}

/* ---------------- THE CANYON CHASE (World 2) ---------------- */
export function chaseStart() {
  const b = new THREE.Mesh(lumpy(2.3, 3), new THREE.MeshStandardMaterial({ color: 0xc0603e, roughness: 0.95, flatShading: true })); b.castShadow = true; keep(b);
  M.boulder = b; M.gap = 19; R.look = R.reduce ? 0 : 2.4; AU.loop('rumble', 0.35); b.position.set(0, 2.2 + dropAt(P.z), P.z + M.gap);
}
export function chaseGate(ok) { if (!M.boulder) return; if (ok) { M.gap = Math.min(21, M.gap + 4.5); R.boost = Math.min(0.5, R.boost + 0.07); } }
/* the side cave: he ducks in, the boulder thunders past and smashes; then he runs on */
export function chaseEnd(done) {
  const zc = P.z - 36, x = -7.9, y = groundY(x, zc, R.t), g = new THREE.Group(); g.position.set(x, y, zc); keep(g);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(2.6, 20, 0, Math.PI).scale(1, 1.25, 1).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1a0c06 })); mouth.position.x = 0.15; g.add(mouth);
  for (let k = 0; k <= 8; k++) { const a = (k / 8) * Math.PI, r = new THREE.Mesh(lumpy(0.75 + rnd() * 0.3, 1), rockMat()); r.position.set(0.3, Math.sin(a) * 3.3, Math.cos(a) * 2.8); r.castShadow = true; g.add(r); }
  R.cut = { k: 'cave', zc, ph: 0, t: 0, done };
}
function caveTick(dt) {
  const c = R.cut, b = M.boulder;
  if (c.ph === 0) { const near = smooth(c.zc + 16, c.zc + 2, P.z); P.x = lerp(P.x, -6.6, near * (1 - Math.exp(-dt * 6))); P.speed = lerp(P.speed, 12, 1 - Math.exp(-dt * 2)); P.z -= P.speed * dt; if (P.z <= c.zc) { P.z = c.zc; P.speed = 0; c.ph = 1; c.t = 0; AU.whoosh(); } }
  else if (c.ph === 1) { c.t += dt; if (b) { b.position.z -= 26 * dt; b.position.x = lerp(b.position.x, 0, dt * 3); b.rotation.x -= 26 * dt / 2.3; b.position.y = 2.2 + dropAt(b.position.z); if (Math.abs(b.position.z - P.z) < 3) shake(0.3);
      if (b.position.z < c.zc - 16) { const at = b.position.clone(); b.visible = false; M.boulder = null; shake(0.9); AU.crash(); AU.loop('rumble', 0); for (let k = 0; k < 4; k++) sandPuff(at.clone().add(new THREE.Vector3((rnd() - 0.5) * 3, -1, (rnd() - 0.5) * 3)), 16, 2.2, new THREE.Color(1, 0.7, 0.55));
        for (let k = 0; k < 10; k++) { const r = new THREE.Mesh(lumpy(0.4 + rnd() * 0.6, 0), rockMat()); r.position.set(at.x + (rnd() - 0.5) * 5, groundY(at.x, at.z, R.t) + 0.3, at.z + (rnd() - 0.5) * 4); r.castShadow = true; keep(r); r.position.x = Math.max(-7, Math.min(7, r.position.x)); if (Math.abs(r.position.x) < 4.3) r.position.x = (r.position.x < 0 ? -1 : 1) * (4.6 + rnd()); }
        c.ph = 2; c.t = 0; if (c.done) c.done(); } } else { c.ph = 2; c.t = 0; } }
  else if (c.ph === 2) { c.t += dt; if (c.t > 0.8) { P.x = lerp(P.x, LANES[P.lane], 1 - Math.exp(-dt * 5)); P.speed = lerp(P.speed, R.base, 1 - Math.exp(-dt * 1.5)); P.z -= P.speed * dt; if (Math.abs(P.x - LANES[P.lane]) < 0.25) R.cut = null; } }
  P.y = groundY(P.x, P.z, R.t); P.lean = 0;
}

/* ---------------- THE DUNE SLIDE (World 4): the path drops down a huge dune face ---------------- */
export function slideStart() { FX.slide = { zs: P.z - 12, ze: P.z - 612, k: 0.3 }; groundRefresh(P.z, P.z - 420); R.boost = 0.25; R.sliding = true; AU.loop('hiss', 0.13); }
export function slideEnd() { if (!FX.slide) return; FX.slide.ze = Math.min(FX.slide.zs - 20, P.z - 26); groundRefresh(P.z - 10, P.z - 420); R.boost = 0; R.sliding = false; AU.loop('hiss', 0); }
export const onSlope = () => !!(R.sliding && FX.slide && P.z < FX.slide.zs && P.z > FX.slide.ze);
/* the flags: a pole and a word flag on each slope; rock ridges split the slopes */
export function buildFlags(w, d, c) {
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.4, 6).translate(0, 2.2, 0), T.darkWood); pole.position.x = -1.0; pole.castShadow = true; d.slot.add(pole);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 5).rotateZ(Math.PI / 2), T.darkWood); bar.position.set(0, 4.3, 0); d.slot.add(bar);
  const ft = tex(doorCanvas(c, false, false)), fm = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.8, side: THREE.DoubleSide, transparent: true, alphaTest: 0.3 }), flag = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.62).translate(0, -1.31, 0), fm);
  flag.position.set(0, 4.25, 0.05); flag.castShadow = true; d.slot.add(flag); d.door = flag; d.faceMat = fm; d.disp.push(ft, flag.geometry, pole.geometry, bar.geometry);
}
export function buildRidges(w) { [-1.5, -0.5, 0.5, 1.5].forEach((k) => { const r = new THREE.Mesh(lumpy(1, 1, 0.3), rockMat()); r.scale.set(0.55, 0.95, 8); r.position.set(k * LANE, 0.1, -7.5); r.castShadow = true; w.grp.add(r); w.disp.push(r.geometry); }); }

/* ---------------- THE WATERFALL LEAP (World 5): a gap, a pool far below, a waterfall, three landing ledges ---------------- */
export const GAP = 18;
export function buildLedges(w, d, c, i) {
  const pil = new THREE.Mesh(new THREE.BoxGeometry(2.4, 11, 4.6), T.wallMat); pil.position.set(0, -5.5, -1.55); pil.castShadow = pil.receiveShadow = true; d.slot.add(pil);
  [-1, 1].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 4.9, 6).translate(0, 2.45, 0), T.darkWood); p.position.set(s * 1.05, 0, -2.8); p.castShadow = true; d.slot.add(p); d.disp.push(p.geometry); });
  const ft = tex(doorCanvas(c, false, false)), fm = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.8, transparent: true, alphaTest: 0.3 }), pl = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 2.92), fm);
  pl.position.set(0, 3.45, -2.75); pl.castShadow = true; d.slot.add(pl); d.door = pl; d.faceMat = fm; d.disp.push(ft, pl.geometry, pil.geometry);
}
export function buildGap(w) {
  const L = { edge: w.z + WT / 2 + GAP, front: w.z + WT / 2, back: w.z - 3.85 }, dy = dropAt(w.z), g = w.grp; FX.leaps.push(L); w.leap = L; groundRefresh(L.edge + 6, L.back - 6);
  const pool = new THREE.Mesh(waterGeo(new THREE.PlaneGeometry(22, GAP + 9), 22, GAP + 9).rotateX(-Math.PI / 2), T.waterMat); pool.position.set(0, -8.3, (L.edge + L.back) / 2 - w.z); g.add(pool);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(9, 10.5, 1.2), T.wallMat); lip.position.set(0, -5.05, L.edge - w.z - 0.6); lip.receiveShadow = true; g.add(lip);
  const sd = w.z % 2 < 1 ? -1 : 1, fall = new THREE.Mesh(new THREE.PlaneGeometry(6, 19).rotateY(-sd * Math.PI / 2), T.fallMat); fall.position.set(sd * 9.3, 1.2, (L.edge + L.front) / 2 - w.z); fall.renderOrder = 1; g.add(fall);
  for (let k = 0; k < 3; k++) { const ms = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.mist, transparent: true, depthWrite: false, opacity: 0.85 })); ms.scale.set(9, 5, 1); ms.position.set(sd * (7.5 - k), -7.4 + k, fall.position.z + (k - 1) * 2.5); g.add(ms); }
  w.disp.push(pool.geometry, lip.geometry, fall.geometry); g.position.y = dy;
}
export const waterY = (z) => -8.3 + dropAt(z);

/* ---------------- THE NIGHT RUN (World 6) ---------------- */
export function nightStart() { R.nightWant = 1; }
export function nightEnd() { R.nightWant = 0; }

/* ---------------- every frame ---------------- */
export function momentsTick(dt) {
  const b = M.boulder;
  if (b && !(R.cut && R.cut.k === 'cave')) { M.gap = Math.max(7, M.gap - dt * (P.fall > 0 ? 2.6 : 0.8)); b.position.set(lerp(b.position.x, P.x * 0.5, dt * 2), 2.2 + dropAt(P.z + M.gap), P.z + M.gap); b.rotation.x -= Math.max(4, P.speed) * dt / 2.3;
    if (rnd() < dt * 9) sandPuff(new THREE.Vector3(b.position.x + (rnd() - 0.5) * 3, b.position.y - 1.9, b.position.z + 1), 2, 1.6, new THREE.Color(1, 0.72, 0.55));
    AU.loop('rumble', 0.18 + 0.35 * smooth(20, 7, M.gap)); if (M.gap < 9.5 && rnd() < dt * 4) shake(0.15); }
  if (R.look > 0) R.look -= dt;
  if (R.fade > 0) R.fade = Math.max(0, R.fade - dt * 2.2);
  if (onSlope() && P.fall <= 0 && !P.air && rnd() < dt * 40) sandPuff(new THREE.Vector3(P.x + (rnd() - 0.5) * 0.5, P.y + 0.1, P.z + 0.4), 1, 0.8);
  if (FX.leaps.length) { let near = 1e9; FX.leaps.forEach((L) => { near = Math.min(near, Math.abs(P.z - (L.edge + L.front) / 2)); }); AU.loop('roar', 0.22 * smooth(60, 10, near)); }
  R.night = lerp(R.night || 0, R.nightWant || 0, 1 - Math.exp(-dt * 1.6));
  if (M.fin) finTick(dt);
}
/* the cut-scene owns him (the cave, a finale): true = play.js leaves his running alone this frame */
export function owns(dt) { if (R.cut && R.cut.k === 'cave') { caveTick(dt); return true; } if (M.fin && M.fin.ph !== 'done') { finMove(dt); return true; } return false; }
export function lampDraw() { const on = R.carry === 'lantern' || (R.night || 0) > 0.05; M.lamp.visible = on && !R.ride; if (on) M.lamp.position.set(P.x + 0.42, P.y + 0.95 + Math.sin(R.t * 9) * 0.03, P.z - 0.15); }

/* ---------------- THE FINALES ---------------- */
function gateGroup(n, z) {
  const src = joined('dash-great-gate-' + n); const g = new THREE.Group(); g.position.set(0, dropAt(z), z); keep(g);
  const B = { 1: [894, 516, 259, 436, 0.95], 2: [870, 394, 324, 582, 1], 3: [864, 466, 316, 334, 0.55] }[n] || [894, 516, 259, 436, 0.95], DWm = 3.5, GW = DWm * 2048 / B[2], GH = GW / 2, sc = GW / 2048;
  const hole = (x, w) => { const rx = B[2] / 2, ry = rx * B[4]; x.beginPath(); x.moveTo(B[0] - w, B[1] + B[3] + 2); x.lineTo(B[0] - w, B[1] + ry); x.ellipse(B[0] + rx, B[1] + ry, rx + w, ry + w, 0, Math.PI, 0); x.lineTo(B[0] + B[2] + w, B[1] + B[3] + 2); x.closePath(); };
  const bottom = (B[1] + B[3]) * sc;   /* the door's sill sits on the ground */
  if (src) { const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'destination-out'; hole(x, -2); x.fill();
    const t = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(GW, GH), new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.4, roughness: 0.9 })); m.position.set(0, GH / 2 - (GH - bottom), 0.4); m.castShadow = true; g.add(m);
    /* the two door leaves, cut from the painting, on hinges */
    [0, 1].forEach((k) => { const lc = document.createElement('canvas'); lc.width = Math.ceil(B[2] / 2); lc.height = B[3]; const lx = lc.getContext('2d'); lx.save(); lx.translate(-B[0] - k * B[2] / 2, -B[1]); hole(lx, 0); lx.clip(); lx.drawImage(src, 0, 0); lx.restore();
      const lt = tex(lc), lw = DWm / 2, lh = B[3] * sc, leaf = new THREE.Mesh(new THREE.PlaneGeometry(lw, lh).translate(k ? -lw / 2 : lw / 2, lh / 2, 0), new THREE.MeshStandardMaterial({ map: lt, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 }));
      const hg = new THREE.Group(); hg.position.set(k ? DWm / 2 : -DWm / 2, 0, 0.42); hg.add(leaf); g.add(hg); g['leaf' + k] = hg; }); }
  else { const m = new THREE.Mesh(new THREE.BoxGeometry(16, 7, 1.2), T.wallMat); m.position.y = 3.5; g.add(m); }
  /* the stone wall either side, and the gold light inside */
  const half = theme.bridge ? 7 : 60, wallH = Math.min(GH * 0.55, 7); [-1, 1].forEach((s) => { const a = GW * 0.42, wm = new THREE.Mesh(new THREE.BoxGeometry(half - a, wallH, 1.4), T.wallMat); wm.position.set(s * (a + (half - a) / 2), wallH / 2 - (theme.bridge ? 1 : 0), -0.4); wm.castShadow = true; g.add(wm); });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(DWm + 0.4, B[3] * sc + 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.7, 1.0), fog: false })); back.position.set(0, (B[3] * sc) / 2, -0.6); g.add(back);
  const sb = glowSprite(new THREE.Color(2.2, 1.6, 0.8), 1); sb.position.set(0, 2.5, -1.5); g.add(sb); g.sunb = sb; return g;
}
/* ---------------- THE OASIS PALACE (HoS 2026-12-02: "the end of the level gets to this beautiful oasis palace ... a treasure chest in the middle of the palace at the end of all the walls") ----------------
   Past the last wall: a gateway in the palace's outer wall, a stone courtyard with two long pools and palms, the palace with its columned porch, and in the middle the treasure chest.
   The letters he freed on this run fly into the chest, one by one. Made in code (stone, tile and gold): no faces, no symbols. */
/* each world's palace has its own jewel colour (HoS 2026-12-03: "different palaces"): the turquoise tiles of the palace pictures turn ruby, sapphire, amethyst ... */
const PAL_HUE = { W1: null, W2: 352, W3: 222, W4: 280, W5: 135, W6: 28 };
function tinted(base, hue) {
  const j = joined(base); if (!j || hue == null) return j; const k = 'tint_' + base + hue; if (T[k]) return T[k];
  const c = cv(j.width, j.height), x = c.getContext('2d'); x.drawImage(j, 0, 0); const im = x.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), v = mx, s = mx ? (mx - mn) / mx : 0; if (s < 0.28 || v < 0.12 || mx === r) continue;
    let h = mx === g ? 60 * ((b - r) / (mx - mn)) + 120 : 60 * ((r - g) / (mx - mn)) + 240; if (h < 160 || h > 215) continue;
    h = (hue + (h - 185) + 360) % 360; const f = (n) => { const kk = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(kk, 4 - kk, 1)); }; d[i] = f(5) * 255; d[i + 1] = f(3) * 255; d[i + 2] = f(1) * 255; }
  x.putImageData(im, 0, 0); return (T[k] = c);
}
/* a painted picture standing in the world (its clear parts let the 3D world show through) */
function picPlane(c, w, x, y, zz, g) { const t = tex(c), h = w * c.height / c.width, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.45 })); m.position.set(x, y + h / 2, zz); g.add(m); return m; }
function palaceGroup(z, wid) {
  const g = new THREE.Group(), y0 = groundY(0, z, 0) + dropAt(z); g.position.set(0, y0, z); keep(g);
  const hue = PAL_HUE[wid] == null ? null : PAL_HUE[wid], gateP = tinted('dash-palace-gateway', hue), frontP = tinted('dash-palace-front', hue), roomP = joined('dash-treasure-room');
  const stone = T.palStone || (T.palStone = new THREE.MeshStandardMaterial({ color: 0xf3dcb0, roughness: 0.85 })), pale = T.palPale || (T.palPale = new THREE.MeshStandardMaterial({ color: 0xfaecd0, roughness: 0.7 })),
    tile = new THREE.MeshStandardMaterial({ color: hue == null ? 0x2f9fb0 : new THREE.Color().setHSL(hue / 360, 0.55, 0.42), roughness: 0.4, emissive: hue == null ? 0x06303a : new THREE.Color().setHSL(hue / 360, 0.6, 0.08) }), gold = T.goldMat;
  T.palTile = tile; const
    inner = T.palIn || (T.palIn = new THREE.MeshStandardMaterial({ color: 0xf6d9a0, roughness: 0.8, emissive: 0x4a2a08, side: THREE.DoubleSide })), rug = T.palRug || (T.palRug = new THREE.MeshStandardMaterial({ color: 0xa8202a, roughness: 0.9, emissive: 0x2a0406 }));
  const box = (w, h, d, x, y, zz, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || stone); b.position.set(x, y, zz); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
  const crenel = (w, x, y, zz, d) => { const n = Math.max(2, Math.round(w / 1.2)); for (let k = 0; k < n; k++) box(0.6, 0.6, d || 0.9, x - w / 2 + (k + 0.5) * w / n, y + 0.3, zz); };
  /* the outer wall and its open gateway (the last wall: it stands open for him) */
  const gz = 8;
  if (gateP) {   /* the painted gateway (order 9), its opening cut out; stone sides inside the opening give it depth */
    picPlane(gateP, 22, 0, -0.1, gz + 0.66, g); [-1, 1].forEach((sd) => box(0.3, 6.9, 1.3, sd * 4.2, 3.45, gz)); box(8.7, 0.3, 1.3, 0, 6.95, gz);
  } else {
    [-1, 1].forEach((sd) => { box(9, 4.2, 1.2, sd * 7.3, 2.1, gz); box(9, 0.35, 1.3, sd * 7.3, 3.4, gz + 0.02, tile); crenel(9, sd * 7.3, 4.2, gz);
      box(1.5, 7.2, 1.6, sd * 3.1, 3.6, gz); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), gold); cap.position.set(sd * 3.1, 7.55, gz); g.add(cap); });
    box(7.7, 1.0, 1.5, 0, 6.7, gz); box(7.7, 0.3, 1.6, 0, 6.1, gz + 0.02, tile);
  }
  /* the courtyard: pale stone floor, two long pools, low side walls */
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 22).rotateX(-Math.PI / 2), pale); fl.position.set(0, 0.04, -2); fl.receiveShadow = true; g.add(fl);
  [-1, 1].forEach((sd) => { const pool = new THREE.Mesh(waterGeo(new THREE.PlaneGeometry(2.6, 13), 2.6, 13, 4).rotateX(-Math.PI / 2), T.waterMat); pool.position.set(sd * 5.4, 0.25, -1); g.add(pool);
    box(3.0, 0.25, 13.4, sd * 5.4, 0.1, -1, tile); box(0.8, 2.6, 22, sd * 10.2, 1.3, -2); });   /* (no crenels here: they ran across the courtyard) */
  /* the palace: its front with a tall open doorway, a porch of columns with gold tops, two stories, corner towers */
  const fz = -12.5, back = -26, H1 = 8, DW = 4.6, DH = 6.2;
  [-1, 1].forEach((sd) => { box((19 - DW) / 2, H1, 0.8, sd * (DW / 2 + (19 - DW) / 4), H1 / 2, fz); });
  box(DW, H1 - DH, 0.8, 0, DH + (H1 - DH) / 2, fz); box(DW + 0.6, 0.35, 1.0, 0, DH + 0.15, fz + 0.05, gold);
  box(19.4, 0.5, 1.2, 0, H1 + 0.1, fz, tile); crenel(19, 0, H1 + 0.35, fz, 0.8);
  [-1, 1].forEach((sd) => { box(0.8, H1, fz - back, sd * 9.5, H1 / 2, (fz + back) / 2); });
  box(19, H1, 0.8, 0, H1 / 2, back); box(19, 0.5, fz - back, 0, H1 + 0.2, (fz + back) / 2);
  if (frontP) {   /* the painted palace front (order 9): towers, columns, tiles, its open doorway cut out so he rides straight in */
    picPlane(frontP, 40, 0, -1.0, fz + 0.5, g); [-1, 1].forEach((sd) => box(0.3, 5.3, 0.9, sd * 2.25, 2.65, fz + 0.05, pale)); box(4.8, 0.3, 0.9, 0, 5.35, fz + 0.05, gold);
  } else {
    box(9, 3.2, 6, 0, H1 + 2.05, (fz + back) / 2); box(9.3, 0.4, 6.3, 0, H1 + 3.7, (fz + back) / 2, tile); crenel(9, 0, H1 + 3.9, (fz + back) / 2 + 3, 0.7);
    [0, 1, 2, 5, 6, 7].forEach((k) => { const x = -8.05 + k * 2.3, c = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 6.4, 12), pale); c.position.set(x, 3.2, fz + 2.2); c.castShadow = true; g.add(c);
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.4, 0.95), gold); t.position.set(x, 6.55, fz + 2.2); g.add(t); });
    [-1, 1].forEach((sd) => { box(7.4, 0.9, 1.4, sd * 5.8, 7.2, fz + 2.2); box(7.6, 0.25, 1.5, sd * 5.8, 6.75, fz + 2.22, tile); });
    [-1, 1].forEach((sd) => { box(3.2, 12, 3.2, sd * 11.2, 6, fz - 1.5); box(3.5, 0.5, 3.5, sd * 11.2, 10.2, fz - 1.5, tile); crenel(3.2, sd * 11.2, 12, fz + 0.1, 0.6); crenel(3.2, sd * 11.2, 12, fz - 3.1, 0.6);
      [0, 1, 2].forEach((k) => box(0.7, 1.1, 0.15, sd * 11.2, 3 + k * 2.8, fz + 0.12, T.darkWood)); });
  }
  /* THE TREASURE ROOM inside: warm walls, a red carpet from the door, a band of blue tile and gold, lamps along the walls, a raised step for the chest */
  const ifl = new THREE.Mesh(new THREE.PlaneGeometry(18.2, fz - back).rotateX(-Math.PI / 2), inner); ifl.position.set(0, 0.06, (fz + back) / 2); ifl.receiveShadow = true; g.add(ifl);
  const cr = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 26).rotateX(-Math.PI / 2), rug); cr.position.set(0, 0.08, fz + 2); g.add(cr);
  [-1, 1].forEach((sd) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(fz - back, H1), inner); w.rotation.y = -sd * Math.PI / 2; w.position.set(sd * 9.05, H1 / 2, (fz + back) / 2); g.add(w);
    box(0.12, 0.5, fz - back, sd * 9.0, roomP ? 2.65 : 3.2, (fz + back) / 2, tile); box(0.12, 0.18, fz - back, sd * 9.0, roomP ? 3.0 : 3.55, (fz + back) / 2, gold);
    for (let k = 0; k < 4; k++) { const lz = fz - 2 - k * 3.2, l = glowSprite(new THREE.Color(2.4, 1.6, 0.7), 2.2); l.position.set(sd * 8.3, 4.6, lz); g.add(l); const hold = box(0.5, 0.6, 0.5, sd * 8.75, 4.2, lz, gold); hold.castShadow = false; } });
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(18.2, H1), inner); bw.position.set(0, H1 / 2, back + 0.45); g.add(bw); box(18.2, 0.5, 0.12, 0, 3.2, back + 0.5, tile); box(18.2, 0.18, 0.12, 0, 3.55, back + 0.5, gold);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(18.2, fz - back).rotateX(Math.PI / 2), inner); ceil.position.set(0, H1 - 0.05, (fz + back) / 2); g.add(ceil);
  box(5.2, 0.3, 3.8, 0, 0.15, back + 5.5, gold); box(5, 0.26, 3.6, 0, 0.43, back + 5.5, tile);
  if (roomP) {   /* the painted treasure room (order 9) as the far wall: its lamps, shelves of scrolls and jars and its stone step; the 3D floor and walls take its colours */
    const c = cv(1536, 676); c.getContext('2d').drawImage(roomP, roomP.width * 0.125, 0, roomP.width * 0.75, roomP.height * 0.66, 0, 0, 1536, 676); picPlane(c, 18.2, 0, 0, back + 0.66, g);
    inner.color.set(0xe8b064); inner.emissive.set(0x3a1e04); }   /* the painted treasure room (order 9): lamps, shelves of scrolls and jars, the carpet to the dais */
  g.chestZ = z + back + 5.5; g.roomZ = z + fz; g.y0 = y0;
  return g;
}
function chestBig(x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, z); keep(g);
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.15, 1.35), T.woodMat); body.position.y = 0.6; body.castShadow = true; g.add(body);
  [-0.7, 0.7].forEach((bx) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.2, 1.42), T.goldMat); b.position.set(bx, 0.6, 0); g.add(b); });
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.35, 2.0), T.palTile); base.position.y = -0.1; base.receiveShadow = true; g.add(base);
  const hinge = new THREE.Group(); hinge.position.set(0, 1.18, -0.675); g.add(hinge);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 2.0, 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2), T.woodMat); lid.position.set(0, 0, 0.675); lid.castShadow = true; hinge.add(lid);
  const lb = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.14, 1.4), T.goldMat); lb.position.set(0, 0.02, 0.675); hinge.add(lb);
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.08), T.goldMat); lock.position.set(0, 0.95, 0.7); g.add(lock);
  const glow = glowSprite(new THREE.Color(2.4, 1.8, 0.7), 0.1); glow.position.y = 1.5; g.add(glow);
  g.hinge = hinge; g.glow = glow;
  /* the painted chest (order 9): closed, and open full of gold when the letters come */
  const sh = joined('dash-chest-sheet');
  if (sh) { const k = sh.width / 2048, cut = (b) => { const c = cv(Math.round(b[2] * k), Math.round(b[3] * k)); c.getContext('2d').drawImage(sh, b[0] * k, b[1] * k, b[2] * k, b[3] * k, 0, 0, c.width, c.height); return c; };
    const P2 = [cut([56, 196, 924, 724]), cut([1076, 26, 922, 894])], mats = P2.map((c) => new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: 0.4 })), W0 = 2.7;
    g.children.forEach((o) => { if (o !== glow) o.visible = false; });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mats[0]); m.position.z = 0.4; g.add(m);
    g.setOpen = (o) => { const c = P2[o ? 1 : 0], w = W0 * c.width / P2[0].width, h = w * c.height / c.width; m.material = mats[o ? 1 : 0]; m.scale.set(w, h, 1); m.position.y = h / 2 - 0.02; };
    g.setOpen(false); }
  return g;
}
function letterSprite(h) { const c = cv(256, 256), x = c.getContext('2d'); const gr = x.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,240,190,.95)'); gr.addColorStop(0.6, 'rgba(255,200,90,.55)'); gr.addColorStop(1, 'rgba(255,170,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  fitText(x, h, 128, 132, 200, 170, true, '#5a2c00'); const t = tex(c), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); s.scale.set(1.3, 1.3, 1); s.tx = t; return s; }

/* kind: 'gate' (W1-3: o.great, o.friend), 'lantern' (W4), 'water' (W5), 'camp' (W6: o.crowd, o.D). hooks: o.say(text key), o.join(), done() */
export function finaleStart(kind, o, done) {
  const z = P.z - 44, F = { kind, o, done, z, t: 0, ph: 'run', stopZ: z + 6, parts: [] }; M.fin = F; R.fin = F; P.lane = 1;
  R.orbs.forEach((q) => { q.got = true; q.s.visible = false; }); R.rocks.forEach((q) => { q.hit = true; q.grp.visible = false; }); R.chests.forEach((q) => { q.done = true; q.g.visible = false; });
  if (kind === 'gate') { F.g = gateGroup(o.great || 1, z); F.stopZ = z + 7.5; if (o.friend) { const f = cheerSprite(o.friend, o.D); if (f) { f.visible = false; keep(f); F.friend = f; } } }
  else if (kind === 'lantern') { const r = new THREE.Mesh(lumpy(0.85, 2), rockMat()); r.scale.set(1.2, 0.8, 1); r.position.set(-2.0, groundY(-2, z, 0) + 0.35, z); r.castShadow = true; keep(r);
    const L = new THREE.Group(); const box = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.46, 0.34), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.7, 0.7) })); const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.22, 6), T.goldMat); cap.position.y = 0.34;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 12), T.goldMat); ring.position.y = 0.5; L.add(box, cap, ring); L.glow = glowSprite(new THREE.Color(2.6, 1.7, 0.6), 3); L.add(L.glow); L.position.set(-2.0, r.position.y + 0.95, z); keep(L); F.lan = L; F.stopZ = z + 1.2; }
  else if (kind === 'water') { const pool = new THREE.Mesh(waterGeo(new THREE.CircleGeometry(4.2, 28), 8.4, 8.4, 5).rotateX(-Math.PI / 2), T.waterMat); pool.position.set(-7.2, groundY(-7, z, 0) + 0.08, z - 1); keep(pool);
    const rk = new THREE.Mesh(lumpy(1.6, 2), rockMat()); rk.position.set(-9.2, groundY(-9, z, 0) + 1.2, z - 3.2); rk.scale.set(1, 1.6, 1); rk.castShadow = true; keep(rk);
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.6), T.fallMat); sp.position.set(-8.0, groundY(-8, z, 0) + 1.4, z - 2.4); sp.rotation.y = 0.6; keep(sp);
    const prof = [[0, 0], [0.32, 0], [0.48, 0.25], [0.52, 0.6], [0.4, 0.95], [0.22, 1.08], [0.24, 1.25], [0.3, 1.3]].map((q) => new THREE.Vector2(q[0], q[1])), jg = new THREE.LatheGeometry(prof, 16), jm = new THREE.MeshStandardMaterial({ color: 0xe0a070, roughness: 0.8, emissive: 0x3a1a08, side: THREE.DoubleSide });
    F.jars = [0, 1, 2].map((k) => { const j = new THREE.Mesh(jg, jm), x = -1.7 - k * 0.95; j.position.set(x, groundY(x, z, 0), z - 0.4 - k * 0.5); j.castShadow = true; keep(j);
      const wv = new THREE.Mesh(new THREE.CircleGeometry(0.2, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.7, 1.4, 1.9) })); wv.add(glowSprite(new THREE.Color(0.4, 0.9, 1.4), 0.9)); wv.position.set(0, 0.1, 0); wv.visible = false; j.add(wv); return { j, wv, lvl: 0 }; });
    F.spring = new THREE.Vector3(-8.0, groundY(-8, z, 0) + 2.4, z - 2.4); F.stopZ = z + 1.4; }
  else if (kind === 'palace') { R.ride = !!o.ride; const cz = z - 3; FX.flat = { z0: cz + 11, z1: cz - 28, w: 13.5 }; groundRefresh(cz + 16, cz - 33); F.g = palaceGroup(cz, o.wid); buildOasis(cz, o.D); F.chest = chestBig(0, F.g.y0 + 0.56, F.g.chestZ); F.stopZ = F.g.chestZ + 2.7;
    F.lets = (o.letters || []).slice(0, 12).map((h) => { const sp = letterSprite(h); sp.visible = false; keep(sp); return sp; }); }
  else if (kind === 'camp') { buildCamp(z - 6, o.D); R.friends.forEach((f) => { f.m.visible = false; }); const crowd = []; const zs = glowSprite(new THREE.Color(1.6, 1.2, 0.7), 9); zs.position.set(0, groundY(0, z, 0) + 2, z - 2.5); keep(zs);
    const zc = joined('dash-zeidy'); if (zc) { const t = tex(zc); t.repeat.set(0.25, 1); t.offset.x = 0.75; const m = new THREE.Mesh(T.planeGeo, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide })); m.scale.set(2.3, 2.3, 1); m.position.set(0, groundY(0, z - 2, 0) - 0.05, z - 2); keep(m); crowd.push({ m, ph: 0, h: 2.3 }); }
    (o.crowd || []).forEach((id, i) => { const f = cheerSprite(id, o.D); if (!f) return; keep(f); const x = (i % 2 ? 1 : -1) * (1.7 + Math.floor(i / 2) * 1.5); f.position.set(x, groundY(x, z - 1.4, 0), z - 1.4 - Math.floor(i / 2) * 0.6); crowd.push({ m: f, ph: i * 1.3 + 0.7, h: f.scale.y }); });
    F.crowd = crowd; F.stopZ = z + 2.4; }
}
function finMove(dt) {
  const F = M.fin; if (F.kind === 'palace' && P.z < F.g.roomZ + 4) { doorLight.position.set(0, F.g.y0 + 4.5, P.z - 4); doorLight.intensity = 30 * smooth(F.g.roomZ + 4, F.g.roomZ - 2, P.z); } P.x = lerp(P.x, 0, 1 - Math.exp(-dt * 6)); P.lean = 0;
  if (F.ph === 'run') { const left = P.z - F.stopZ; P.speed = lerp(P.speed, Math.max(2.5, Math.min(R.base, left * 1.4)), 1 - Math.exp(-dt * 3)); P.z -= P.speed * dt; P.dist += P.speed * dt; if (P.z <= F.stopZ) { P.z = F.stopZ; P.speed = 0; F.ph = 'act'; F.t = 0; finAct(F); } }
  else { P.speed = 0; }
  P.y = groundY(P.x, P.z, R.t);
}
function finAct(F) {
  if (F.kind === 'gate') { AU.gateOpen(); R.gold = 0.6; }
  if (F.kind === 'camp') { AU.cheer(); AU.fanfare(); F.o.say('allHome'); }
  if (F.kind === 'lantern') AU.chime();
  if (F.kind === 'palace') { AU.gateOpen(); R.gold = 0.5; F.o.say('palace'); }
}
function finTick(dt) {
  const F = M.fin; F.t += dt; const t = F.t;
  if (F.g && F.g.sunb) { const k = F.ph === 'act' || F.ph === 'done' ? smooth(0, 1.2, t) : 0; F.g.sunb.scale.setScalar(2 + k * 22); F.g.sunb.material.rotation += dt * 0.3; }
  if (F.ph === 'run') return;
  if (F.kind === 'gate') {
    const op = smooth(0, 1.3, t) * 1.9; if (F.g.leaf0) { F.g.leaf0.rotation.y = -op; F.g.leaf1.rotation.y = op; }
    if (t < 1.4) { doorLight.position.set(0, groundY(0, F.z, 0) + 2.2, F.z + 2); doorLight.intensity = 25 * smooth(0, 1, t); }
    if (F.friend) { const f = F.friend;
      const k = smooth(0.9, 2.5, t); f.visible = t > 0.8; const fz = lerp(F.z - 0.8, P.z - 1.7, k), fx = lerp(0, 1.25, k); f.position.set(fx, groundY(fx, fz, R.t) + (k < 1 && !R.reduce ? Math.abs(Math.sin(t * 11)) * 0.25 : 0), fz);
      if (t > 2.6) f.position.y = groundY(fx, fz, R.t) + (R.reduce ? 0 : Math.abs(Math.sin(t * 7)) * 0.18); faceCam(f); }
    if (t > 0.9 && !F.said) { F.said = 1; F.o.say('gateOpen'); }
    if (t > 2.6 && !F.met) { F.met = 1; R.finPose = 'cheer'; goldBurst(new THREE.Vector3(P.x + 0.6, P.y + 1.4, P.z - 0.8), 1.5); AU.cheer(); AU.fanfare(); R.gold = 0.4; F.o.say('friend'); }
    if (t > 5.4 && F.ph === 'act') { F.ph = 'done'; R.finPose = ''; if (F.friend) F.friend.visible = false; F.o.join(); R.friendsClose = 1; finish(F); }
  }
  else if (F.kind === 'lantern') {
    const L = F.lan, k = smooth(0.7, 1.9, t); L.glow.scale.setScalar(3 + Math.sin(t * 8) * 0.3 + smooth(0, 0.7, t) * 2);
    if (t < 1.95) { const a = new THREE.Vector3(-2.0, groundY(-2, F.z, 0) + 1.3, F.z), b2 = new THREE.Vector3(P.x + 0.42, P.y + 0.95, P.z - 0.15); L.position.lerpVectors(a, b2, k); L.position.y += Math.sin(k * Math.PI) * 1.4; if (k > 0 && rnd() < dt * 30) spawn(T.spark, L.position, { add: 1, life: 0.6, s0: 0.3, s1: 0.05, color: new THREE.Color(2.4, 1.8, 0.9) }); }
    else if (!F.got) { F.got = 1; L.visible = false; R.carry = 'lantern'; goldBurst(new THREE.Vector3(P.x + 0.4, P.y + 1.1, P.z - 0.2), 1.3); AU.lantern(); R.finPose = 'cheer'; R.gold = 0.4; F.o.say('lanternGot'); }
    if (t > 4.4 && F.ph === 'act') { F.ph = 'done'; R.finPose = ''; finish(F); }
  }
  else if (F.kind === 'water') {
    F.jars.forEach((J, k) => { const t0 = 0.4 + k * 1.1; if (t > t0 && t < t0 + 0.95) { if (rnd() < dt * 45) { const to = J.j.position.clone().add(new THREE.Vector3(0, 1.3, 0)), v = to.clone().sub(F.spring).multiplyScalar(1 / 0.55); v.y += 0.55 * 9 / 2;
        spawn(T.glow, F.spring.clone().add(new THREE.Vector3(0, 0, (rnd() - 0.5) * 0.2)), { add: 1, life: 0.55, s0: 0.35, s1: 0.25, v, g: -9, color: new THREE.Color(0.5, 1.0, 1.6), drag: 1 }); }
        J.wv.visible = true; J.lvl = smooth(t0 + 0.15, t0 + 0.95, t); J.wv.position.y = 0.2 + J.lvl * 1.05; J.wv.scale.setScalar(1 + Math.sin(J.lvl * Math.PI) * 1.3); if (!J.snd) { J.snd = 1; AU.fill(k); } }
      if (t > t0 + 0.95 && !J.full) { J.full = 1; goldBurst(J.j.position.clone().add(new THREE.Vector3(0, 1.4, 0)), 0.6); AU.chime(); } });
    if (t > 3.9 && !F.got) { F.got = 1; R.finPose = 'cheer'; R.gold = 0.4; AU.fanfare(); F.o.say('jarsFull'); }
    if (t > 6.0 && F.ph === 'act') { F.ph = 'done'; R.finPose = ''; finish(F); }
  }
  else if (F.kind === 'palace') {
    doorLight.position.set(0, F.g.y0 + 4.5, F.g.chestZ + 3); doorLight.intensity = 30;
    const C = F.chest, open = smooth(0.5, 1.4, t); if (C.setOpen) { if ((open > 0.4) !== !!C.isOpen) { C.isOpen = open > 0.4; C.setOpen(C.isOpen); } } else C.hinge.rotation.x = -open * 1.9; C.glow.scale.setScalar(0.1 + open * 5 + Math.sin(t * 6) * 0.3 * open);
    const top = C.position.clone().add(new THREE.Vector3(0, 1.3, 0)), n = F.lets.length, gap = n > 8 ? 0.28 : 0.42;
    F.lets.forEach((sp, k) => { const t0 = 1.3 + k * gap, u = (t - t0) / 1.1; if (u < 0) return; if (u >= 1) { if (sp.visible) { sp.visible = false; goldBurst(top, 0.35); AU.chime(); } return; }
      sp.visible = true; const a = (k / Math.max(1, n - 1) - 0.5) * 2.6, from = new THREE.Vector3(a * 3.2, P.y + 4.6 + Math.abs(a) * 0.4, P.z - 1.5), e = u * u * (3 - 2 * u);
      sp.position.lerpVectors(from, top, e); sp.position.y += Math.sin(e * Math.PI) * 1.6; sp.scale.setScalar(1.3 - e * 0.7); });
    const end = 1.3 + n * gap + 1.2;
    if (t > end && !F.got) { F.got = 1; R.ride = false; R.finPose = 'cheer'; goldBurst(top, 1.4); AU.fanfare(); R.gold = 0.5; F.o.say(n ? 'chestFull' : 'palaceDone'); }
    if (t > end + 2.4 && F.ph === 'act') { F.ph = 'done'; finish(F); }
  }
  else if (F.kind === 'camp') {
    F.crowd.forEach((c) => { c.m.position.y = groundY(c.m.position.x, c.m.position.z, R.t) + (R.reduce ? 0 : Math.abs(Math.sin(t * 6 + c.ph)) * 0.3); faceCam(c.m); });
    if (!R.reduce && rnd() < dt * 3) goldBurst(new THREE.Vector3((rnd() - 0.5) * 6, P.y + 2.5 + rnd() * 2, F.z - 1 - rnd() * 3), 0.5);
    if (t > 1.6 && !F.c2) { F.c2 = 1; AU.cheer(); }
    if (t > 5.0 && F.ph === 'act') { F.ph = 'done'; finish(F); }
  }
}
function finish(F) { const d = F.done; F.done = null; R.fin = null; if (F.kind !== 'camp' && F.kind !== 'palace') M.fin = null; if (d) d(); }
/* the finale's camera: true when it sets want/look (a side view of him and his friend, the lantern, the jars or the crowd) */
export function finCam(want, look, base) {
  const F = M.fin; if (F && F.kind === 'palace' && F.ph === 'run') { const inR = smooth(F.g.roomZ + 6, F.g.roomZ - 1, P.z); want.set(P.x * 0.5, base + lerp(5.4, 3.4, inR), P.z + lerp(7.0, 4.6, inR));   /* above the gateway wall's battlements, then down under the palace doorway */ look.set(0, base + lerp(2.2, 1.8, inR), P.z - 9); return true; }
  if (!F || F.ph === 'run') return false;
  if (F.kind === 'gate' && F.t < 2.4) { want.set(1.6, base + 2.4, P.z + 6.2); look.set(0, base + 2.6, F.z); return true; }
  if (F.kind === 'camp') { want.set(P.x + 1.6, base + 2.5, P.z + 5.2); look.set(0, base + 1.5, P.z - 4); return true; }
  if (F.kind === 'palace') { const k = smooth(0, 2.5, F.t); want.set(lerp(0.6, 1.6, k), base + lerp(3.4, 3.7, k), P.z + lerp(4.6, 3.6, k)); look.set(0, base + 1.4, P.z - 2.8); return true; }
  if (F.kind === 'gate') { want.set(P.x + 0.7, base + 1.9, P.z - 7.2); look.set(P.x + 0.6, base + 1.3, P.z - 0.8); return true; }
  if (F.kind === 'water') { want.set(P.x + 3.0, base + 3.6, P.z - 4.4); look.set(P.x - 1.8, base + 0.7, P.z - 0.8); return true; }
  want.set(P.x + 3.6, base + 2.3, P.z - 4.8); look.set(P.x - 1.2, base + 1.2, P.z - 0.4); return true;
}
