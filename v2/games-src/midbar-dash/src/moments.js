// THE BIG MOMENTS in 3D (design doc section 4), each opened only by reading: the canyon chase (a boulder rolls after him; 4 doors; the
// side cave), the dune slide (three slopes split by rock ridges, a flag with a word on each), the waterfall leap (three landing ledges,
// each with a word plaque; a wrong one tips him into the pool), the night lantern run (all doors glow the same; the right one blazes only
// after he goes through), and the FINALES at the end of a world: the Great Gate opens and the freed friend runs out (W1-3), Zeidy's
// lantern on a rock (W4), the water jars filled at the spring (W5), and the great camp cheering (W6). What an answer MEANS stays in main.js.
import * as THREE from 'three';
import { LANE, LANES, lerp, smooth, rnd, tex, T, scene, doorLight, spawn, goldBurst, sandPuff, groundY, faceCam, FX, dropAt, groundRefresh, theme, buildCamp, picMesh, rockPick, PIC } from './scene.js';
import { P, R, WT, shake, doorCanvas, cheerSprite, orbLine } from './play.js';
import { joined } from './art.js';
import { AU } from './audio.js';

const M = { objs: [], boulder: null, gap: 0, fin: null, lamp: null, herd: [], hawk: null };
const keep = (m) => { scene.add(m); M.objs.push(m); return m; };
/* RULES 17: rocks, the cave's rim and the boulder wear the library canyon rock (game-tex-canyon via T.rockTex; code-made until it arrives) */
const rockMat = () => T.rockM || (T.rockM = new THREE.MeshStandardMaterial({ map: T.rockTex, color: 0xe0a884, roughness: 0.95, flatShading: true }));
function lumpy(r, d, k = 0.22) { const g = new THREE.IcosahedronGeometry(r, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + k * (Math.sin(x * 2.1 + y * 1.3) * Math.sin(z * 1.7 - x) + 0.4 * Math.sin(y * 4.1 + z * 3.3)); p.setXYZ(i, x * n, y * n, z * n); } g.computeVertexNormals(); return g; }
function glowSprite(col, s) { const g = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); g.scale.set(s, s, 1); return g; }

/* a new run: everything from the last run's moments goes */
export function momentsReset() {
  M.objs.forEach((m) => { scene.remove(m); m.traverse((o) => { if (o.geometry && o.geometry !== T.planeGeo) o.geometry.dispose(); }); }); M.objs = []; M.boulder = null; M.fin = null; M.herd = []; M.hawk = null;
  const bent = FX.slide || FX.leaps.length; FX.slide = null; FX.leaps.length = 0; if (bent) groundRefresh(1e9, -1e9);
  Object.assign(R, { cut: null, look: 0, nightWant: 0, night: 0, carry: null, fade: 0, sliding: false, fin: null, finPose: '', friendsClose: 0, leapCam: 0 });
  AU.loop('rumble', 0); AU.loop('hiss', 0); AU.loop('roar', 0); R.friends.forEach((f) => { f.m.visible = true; });
  if (!M.lamp) { M.lamp = new THREE.Group(); const box = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.18), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.6, 0.7) })); const top = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.12, 6), T.darkWood); top.position.y = 0.18; M.lamp.add(box, top, glowSprite(new THREE.Color(2.4, 1.5, 0.6), 1.6)); scene.add(M.lamp); }
  M.lamp.visible = false;
}

/* ---------------- THE CANYON CHASE (World 2) ---------------- */
export function chaseStart() {
  const b = new THREE.Mesh(lumpy(2.3, 3), new THREE.MeshStandardMaterial({ map: T.rockTex, color: 0xe89a78, roughness: 0.95, flatShading: true })); b.castShadow = true; keep(b);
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
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(22, GAP + 9).rotateX(-Math.PI / 2), T.waterMat); pool.position.set(0, -8.3, (L.edge + L.back) / 2 - w.z); g.add(pool);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(9, 10.5, 1.2), T.wallMat); lip.position.set(0, -5.05, L.edge - w.z - 0.6); lip.receiveShadow = true; g.add(lip);
  const sd = w.z % 2 < 1 ? -1 : 1, fall = new THREE.Mesh(new THREE.PlaneGeometry(6, 19).rotateY(-sd * Math.PI / 2), T.fallMat); fall.position.set(sd * 9.3, 1.2, (L.edge + L.front) / 2 - w.z); fall.renderOrder = 1; g.add(fall);
  for (let k = 0; k < 3; k++) { const ms = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.mist, transparent: true, depthWrite: false, opacity: 0.85 })); ms.scale.set(9, 5, 1); ms.position.set(sd * (7.5 - k), -7.4 + k, fall.position.z + (k - 1) * 2.5); g.add(ms); }
  w.disp.push(pool.geometry, lip.geometry, fall.geometry); g.position.y = dy;
}
export const waterY = (z) => -8.3 + dropAt(z);

/* ---------------- THE NIGHT RUN (World 6) ---------------- */
export function nightStart() { R.nightWant = 1; }
export function nightEnd() { R.nightWant = 0; }


/* ---------------- THE EARLY WORLD EVENTS (2.0: something new in the first 20 seconds) ---------------- */
/* an animal sheet (6 frames in a row) on a flat card standing in the world */
function animal(base, h) { const j = joined(base); if (!j) return null; const t = tex(j); t.repeat.set(1 / 6, 1);
  const m = new THREE.Mesh(T.planeGeo, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, color: theme.prop || 0xffffff }));
  m.scale.set(h * (j.width / 6) / j.height, h, 1); keep(m); return m; }
/* a herd of gazelles bounds across the path ahead of him, left to right, and is gone */
export function herdStart() { const z = P.z - 44, n = 3; let ok = false;
  for (let k = 0; k < n; k++) { const hh = 3.0 - k * 0.25, m = animal('dash-gazelle-run', hh); if (!m) break; ok = true;
    M.herd.push({ m, x: -21 - k * 2.6 - rnd() * 1.2, z: z - k * 3 + rnd(), f: rnd() * 6, ph: rnd() * 6.28, h: hh }); }
  return ok; }
/* a hawk swoops in over his head, flies ahead and drops a line of light into one lane: follow it */
export function hawkStart(lane) { const m = animal('dash-hawk-fly', 2.6); if (!m) return false; const x = LANES[lane];
  M.hawk = { m, x, t: 0, f: 0, sx: P.x * 0.4, trail: false }; m.position.set(P.x, P.y + 6.5, P.z + 5); AU.whoosh && AU.whoosh(); return true; }
export function eventsInfo() { return { herd: M.herd.map((g) => [g.m.position.x, g.m.position.y, g.m.position.z, g.m.visible]), hawk: M.hawk && M.hawk.m.position.toArray() }; }
function eventsTick(dt) {
  M.herd = M.herd.filter((g) => { g.x += dt * 9; g.f += dt * 13; const path = groundY(0, g.z, 0), ground = groundY(g.x, g.z, 0); g.m.visible = ground - path < 4;   /* never up a cliff */
    g.m.position.set(g.x, ground + g.h * 0.5 + Math.abs(Math.sin(g.ph + g.x * 0.55)) * 0.45, g.z); g.m.material.map.offset.x = (Math.floor(g.f) % 6) / 6;
    if (rnd() < dt * 6) sandPuff(new THREE.Vector3(g.x - 0.4, ground + 0.15, g.z), 2, 0.9);
    if (Math.abs(g.x) < 12 && rnd() < dt * 5) AU.hoof(Math.floor(g.f));
    if (g.x > 18) { g.m.visible = false; return false; } return true; });
  const h = M.hawk; if (!h) return; h.t += dt; h.f += dt * 10; h.m.material.map.offset.x = (Math.floor(h.f) % 6) / 6; const base = dropAt(P.z);
  let tx, ty, tz;
  if (h.t < 1.6) { const k = smooth(0, 1.6, h.t); tx = lerp(h.sx, h.x, k); ty = base + lerp(6.5, 3.4, k); tz = P.z - lerp(-5, 13, k); }
  else if (h.t < 4.2) { tx = h.x; ty = base + 3.2 + Math.sin(h.t * 3) * 0.25; tz = P.z - 13; if (!h.trail) { h.trail = true; orbLine(h.x, P.z - 26, 6, 2.6); } }
  else { const k = smooth(4.2, 6, h.t); tx = h.x; ty = base + lerp(3.2, 14, k); tz = P.z - lerp(13, 40, k); if (h.t > 6) { h.m.visible = false; M.hawk = null; return; } }
  h.m.position.set(tx, ty, tz);
}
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
  if (M.herd.length || M.hawk) eventsTick(dt);
}
/* the cut-scene owns him (the cave, a finale): true = play.js leaves his running alone this frame */
export function owns(dt) { if (R.cut && R.cut.k === 'cave') { caveTick(dt); return true; } if (M.fin && M.fin.ph !== 'done') { finMove(dt); return true; } return false; }
export function lampDraw() { const on = R.carry === 'lantern' || (R.night || 0) > 0.05; M.lamp.visible = on && !R.ride;
  if (on && !M.lampPic) { const pm = picMesh(PIC.lantern[0], PIC.lantern[1], 0.42, 0xffffff); if (pm) { M.lampPic = pm; pm.position.y = -0.2; pm.castShadow = false; M.lamp.children.forEach((c) => { if (c.isMesh) c.visible = false; }); M.lamp.add(pm); } }   /* RULES 17: the brass lantern picture */ if (on) M.lamp.position.set(P.x + 0.42, P.y + 0.95 + Math.sin(R.t * 9) * 0.03, P.z - 0.15); }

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
/* kind: 'gate' (W1-3: o.great, o.friend), 'lantern' (W4), 'water' (W5), 'camp' (W6: o.crowd, o.D). hooks: o.say(text key), o.join(), done() */
export function finaleStart(kind, o, done) {
  const z = P.z - 44, F = { kind, o, done, z, t: 0, ph: 'run', stopZ: z + 6, parts: [] }; M.fin = F; R.fin = F; P.lane = 1;
  R.orbs.forEach((q) => { q.got = true; q.s.visible = false; }); R.rocks.forEach((q) => { q.hit = true; q.grp.visible = false; }); R.chests.forEach((q) => { q.done = true; q.g.visible = false; });
  if (kind === 'gate') { F.g = gateGroup(o.great || 1, z); F.stopZ = z + 7.5; if (o.friend) { const f = cheerSprite(o.friend, o.D); if (f) { f.visible = false; keep(f); F.friend = f; } } }
  else if (kind === 'lantern') { const rp = rockPick(), rpm = rp && picMesh(rp.pic, rp.box, 0.95); let r; if (rpm) { r = rpm; r.position.set(-2.0, groundY(-2, z, 0) - 0.05, z); r.position.y += 0.35; } else { r = new THREE.Mesh(lumpy(0.85, 2), rockMat()); r.scale.set(1.2, 0.8, 1); r.position.set(-2.0, groundY(-2, z, 0) + 0.35, z); } r.castShadow = true; keep(r);
    const L = new THREE.Group(); const box = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.46, 0.34), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.7, 0.7) })); const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.22, 6), T.goldMat); cap.position.y = 0.34;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 12), T.goldMat); ring.position.y = 0.5; const lp = picMesh(PIC.lantern[0], PIC.lantern[1], 0.8, 0xffffff); if (lp) { lp.position.y = -0.3; L.add(lp); } else L.add(box, cap, ring); L.glow = glowSprite(new THREE.Color(2.6, 1.7, 0.6), 3); L.add(L.glow); L.position.set(-2.0, r.position.y + 0.95, z); keep(L); F.lan = L; F.stopZ = z + 1.2; }
  else if (kind === 'water') { const pool = new THREE.Mesh(new THREE.CircleGeometry(4.2, 28).rotateX(-Math.PI / 2), T.waterMat); pool.position.set(-7.2, groundY(-7, z, 0) + 0.08, z - 1); keep(pool);
    const rq = rockPick(), rkp = rq && picMesh(rq.pic, rq.box, 2.6); let rk; if (rkp) { rk = rkp; rk.position.set(-9.2, groundY(-9, z, 0) - 0.1, z - 3.2); } else { rk = new THREE.Mesh(lumpy(1.6, 2), rockMat()); rk.position.set(-9.2, groundY(-9, z, 0) + 1.2, z - 3.2); rk.scale.set(1, 1.6, 1); } rk.castShadow = true; keep(rk);
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.6), T.fallMat); sp.position.set(-8.0, groundY(-8, z, 0) + 1.4, z - 2.4); sp.rotation.y = 0.6; keep(sp);
    const prof = [[0, 0], [0.32, 0], [0.48, 0.25], [0.52, 0.6], [0.4, 0.95], [0.22, 1.08], [0.24, 1.25], [0.3, 1.3]].map((q) => new THREE.Vector2(q[0], q[1])), jg = new THREE.LatheGeometry(prof, 16), jm = new THREE.MeshStandardMaterial({ color: 0xe0a070, roughness: 0.8, emissive: 0x3a1a08, side: THREE.DoubleSide });
    F.jars = [0, 1, 2].map((k) => { const j = picMesh(PIC.jar[0], PIC.jar[1], 1.3, 0xffffff) || new THREE.Mesh(jg, jm), x = -1.7 - k * 0.95;   /* RULES 17: the clay jar picture */ j.position.set(x, groundY(x, z, 0), z - 0.4 - k * 0.5); j.castShadow = true; keep(j);
      const wv = new THREE.Mesh(new THREE.CircleGeometry(0.2, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.7, 1.4, 1.9) })); wv.add(glowSprite(new THREE.Color(0.4, 0.9, 1.4), 0.9)); wv.position.set(0, 0.1, 0); wv.visible = false; j.add(wv); return { j, wv, lvl: 0 }; });
    F.spring = new THREE.Vector3(-8.0, groundY(-8, z, 0) + 2.4, z - 2.4); F.stopZ = z + 1.4; }
  else if (kind === 'camp') { buildCamp(z - 6, o.D); R.friends.forEach((f) => { f.m.visible = false; }); const crowd = []; const zs = glowSprite(new THREE.Color(1.6, 1.2, 0.7), 9); zs.position.set(0, groundY(0, z, 0) + 2, z - 2.5); keep(zs);
    const zc = joined('dash-zeidy'); if (zc) { const t = tex(zc); t.repeat.set(0.25, 1); t.offset.x = 0.75; const m = new THREE.Mesh(T.planeGeo, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide })); m.scale.set(2.3, 2.3, 1); m.position.set(0, groundY(0, z - 2, 0) - 0.05, z - 2); keep(m); crowd.push({ m, ph: 0, h: 2.3 }); }
    (o.crowd || []).forEach((id, i) => { const f = cheerSprite(id, o.D); if (!f) return; keep(f); const x = (i % 2 ? 1 : -1) * (1.7 + Math.floor(i / 2) * 1.5); f.position.set(x, groundY(x, z - 1.4, 0), z - 1.4 - Math.floor(i / 2) * 0.6); crowd.push({ m: f, ph: i * 1.3 + 0.7, h: f.scale.y }); });
    F.crowd = crowd; F.stopZ = z + 2.4; }
}
function finMove(dt) {
  const F = M.fin; P.x = lerp(P.x, 0, 1 - Math.exp(-dt * 6)); P.lean = 0;
  if (F.ph === 'run') { const left = P.z - F.stopZ; P.speed = lerp(P.speed, Math.max(2.5, Math.min(R.base, left * 1.4)), 1 - Math.exp(-dt * 3)); P.z -= P.speed * dt; P.dist += P.speed * dt; if (P.z <= F.stopZ) { P.z = F.stopZ; P.speed = 0; F.ph = 'act'; F.t = 0; finAct(F); } }
  else { P.speed = 0; }
  P.y = groundY(P.x, P.z, R.t);
}
function finAct(F) {
  if (F.kind === 'gate') { AU.gateOpen(); R.gold = 0.6; }
  if (F.kind === 'camp') { AU.cheer(); AU.fanfare(); F.o.say('allHome'); }
  if (F.kind === 'lantern') AU.chime();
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
  else if (F.kind === 'camp') {
    F.crowd.forEach((c) => { c.m.position.y = groundY(c.m.position.x, c.m.position.z, R.t) + (R.reduce ? 0 : Math.abs(Math.sin(t * 6 + c.ph)) * 0.3); faceCam(c.m); });
    if (!R.reduce && rnd() < dt * 3) goldBurst(new THREE.Vector3((rnd() - 0.5) * 6, P.y + 2.5 + rnd() * 2, F.z - 1 - rnd() * 3), 0.5);
    if (t > 1.6 && !F.c2) { F.c2 = 1; AU.cheer(); }
    if (t > 5.0 && F.ph === 'act') { F.ph = 'done'; finish(F); }
  }
}
function finish(F) { const d = F.done; F.done = null; R.fin = null; if (F.kind !== 'camp') M.fin = null; if (d) d(); }
/* the finale's camera: true when it sets want/look (a side view of him and his friend, the lantern, the jars or the crowd) */
export function finCam(want, look, base) {
  const F = M.fin; if (!F || F.ph === 'run') return false;
  if (F.kind === 'gate' && F.t < 2.4) { want.set(1.6, base + 2.4, P.z + 6.2); look.set(0, base + 2.6, F.z); return true; }
  if (F.kind === 'camp') { want.set(P.x + 1.6, base + 2.5, P.z + 5.2); look.set(0, base + 1.5, P.z - 4); return true; }
  if (F.kind === 'gate') { want.set(P.x + 0.7, base + 1.9, P.z - 7.2); look.set(P.x + 0.6, base + 1.3, P.z - 0.8); return true; }
  if (F.kind === 'water') { want.set(P.x + 3.0, base + 3.6, P.z - 4.4); look.set(P.x - 1.8, base + 0.7, P.z - 0.8); return true; }
  want.set(P.x + 3.6, base + 2.3, P.z - 4.8); look.set(P.x - 1.2, base + 1.2, P.z - 0.4); return true;
}
