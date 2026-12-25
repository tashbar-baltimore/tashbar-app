/* v2/app/games/harbour/run.js: THE RIVER STRETCH between two locks (seat G-HARBOUR, MONDAY "GAME LOOP FIRST", Meir 2026-12-22:
   "a real normal racing game, not a quiz with effects"). He PILOTS the work boat himself, in 3D, from behind:
     - hold Left / Right (arrows, A D, the side of the screen, or the big arrow buttons): the boat slides anywhere across the river;
       a cross-current and the river's bends push it, so he must keep steering. Up / W more steam, Down / S slower (more time to read).
     - rocks to dodge (a hit: a bump and the boat slows), the stone walls scrape;
     - THE SHORTCUT: a calm lane behind a line of rocks by one bank, lit by two lanterns: faster, no current, if he can thread its mouth;
     - his own GHOST: the boat of his best time on this kind of stretch, to race;
     - THE BUOY GATE (when the game gives one, channel.js, FOCUS-TRAINING): three spans across the river, each with a buoy board;
       ONE is the number he just made in another true form, TWO are its real slips. The span he crosses is his answer.
       Right: a real boost (the boat surges, he passes his ghost). Wrong: a bump, the true span lights green, one plain line why.
   The skill gives the advantage: a lock right the FIRST time = full steam on the next stretch; the true buoy = the boost.
   No clock on his thinking: the buoys show from the start of the stretch, and he can slow down to read. Calm: the game never calls this.
   The game owns right and wrong (ch.buoys[i].ok, made by channel.js); this file only moves, lights and splashes.
   Pictures and models named here (so v2/build.js copies them): /models/game-boat-3.glb /models/game-rock-2.glb /models/game-pine-2.glb
   /models/game-lantern-2.glb /models/game-lockgate-2.glb /pics/game-tex-water.webp /pics/game-harbour-tex-limestone.webp
   /pics/game-tex-meadow.webp /pics/game-river-pano-day.webp /pics/game-harbour-pilot-back.webp */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';

const RW = 8.6, SPAN = 4.9, GATE = 150, LEN_G = 186, LEN_P = 100, GAP = 60;   /* GAP: buoy gates one after another, about 4-5 s apart, the next ask shown 0.6 s after a gate (G-HARBOUR 12-23 14:40: one decision per 15-20 s of river was too slow) */   /* a stretch with no buoy gate is short (G-HARBOUR 12-23: about 2/3 of before), the math stays the main thing */
const MOOD = {   /* sky, fog, water tint, sun: by chapter (c6 snow, c7 storm) */
  c1: [0x6aa6e0, 0xd8e8f0, 0x5d9db0, 2.3], c2: [0x5e98da, 0xdde8ee, 0x5a96aa, 2.3], c3: [0x7aa0d0, 0xe8dccb, 0x55889c, 2.0], c4: [0x5a8fd6, 0xe4e6e0, 0x4f8ea4, 2.2],
  c5: [0x6aa0dc, 0xe6e2d4, 0x5592a6, 2.2], c6: [0x9aaabb, 0xdfe5ea, 0x587d8c, 1.5], c7: [0x46557a, 0x9aa4b4, 0x3e5f78, 1.1]
};
function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

let W = null;   /* the one world, made once per page and reused by every stretch (one WebGL context) */
async function world() {
  if (W) return W;
  const canvas = document.createElement('canvas'); canvas.className = 'hb-run-cv'; canvas.setAttribute('aria-hidden', 'true');
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(60, 1, 0.1, 420);
  scene.fog = new THREE.Fog(0xd8e8f0, 70, 260); scene.background = new THREE.Color(0x6aa6e0);
  const hemi = new THREE.HemisphereLight(0xeef6ff, 0x6b7a60, 1.2), sun = new THREE.DirectionalLight(0xfff2d8, 2.3); sun.position.set(20, 40, 10); scene.add(hemi, sun);
  const TL = new THREE.TextureLoader();
  const tex = (u, rx, ry) => { const t = TL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (rx) t.repeat.set(rx, ry || rx); return t; };
  const T = { water: tex('/pics/game-tex-water.webp'), stone: tex('/pics/game-harbour-tex-limestone.webp'), meadow: tex('/pics/game-tex-meadow.webp') };
  const pano = TL.load('/pics/game-river-pano-day.webp'); pano.colorSpace = THREE.SRGBColorSpace;
  const sky = new THREE.Mesh(new THREE.CylinderGeometry(380, 380, 160, 32, 1, true), new THREE.MeshBasicMaterial({ map: pano, side: THREE.BackSide, fog: false, transparent: true, opacity: 0.9 }));
  sky.position.y = 40; scene.add(sky);
  const gl = new GLTFLoader(), load = (u) => new Promise((res) => gl.load(u, (g) => res(g.scene), undefined, () => res(null)));
  const [boatS, rockS, pineS, lanS, gateS, bolS, houseS, shulS] = await Promise.all(['/models/game-boat-3.glb', '/models/game-rock-2.glb', '/models/game-pine-2.glb', '/models/game-lantern-2.glb', '/models/game-lockgate-2.glb',
    '/models/game-bollard-2.glb', '/models/game-house-2.glb', '/models/game-shul-2.glb'].map(load));
  function fit(o, size) { if (!o) return new THREE.Group(); o = o.clone(true); const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()); o.scale.multiplyScalar(size / Math.max(sz.x, sz.y, sz.z, 1e-3)); o.updateMatrixWorld(true);
    const b2 = new THREE.Box3().setFromObject(o); o.position.y -= b2.min.y; o.position.x -= (b2.min.x + b2.max.x) / 2; o.position.z -= (b2.min.z + b2.max.z) / 2; const g = new THREE.Group(); g.add(o); return g; }
  function inst(root, n, size) {   /* one InstancedMesh per part of a model */
    const parts = [], g = fit(root, size); g.updateMatrixWorld(true);
    g.traverse((o) => { if (o.isMesh) { const im = new THREE.InstancedMesh(o.geometry, o.material, n); im.frustumCulled = false; scene.add(im); parts.push({ im, local: o.matrixWorld.clone() }); } });
    const tmp = new THREE.Matrix4(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
    return { set(i, m) { parts.forEach((p) => { tmp.multiplyMatrices(m, p.local); p.im.setMatrixAt(i, tmp); }); }, hide(i) { parts.forEach((p) => p.im.setMatrixAt(i, zero)); },
      done() { parts.forEach((p) => { p.im.instanceMatrix.needsUpdate = true; }); } };
  }
  const boat = new THREE.Group(), hull = fit(boatS, 3.6); hull.rotation.y = Math.PI; boat.add(hull); scene.add(boat);
  { const bb = new THREE.Box3().setFromObject(hull), pt = TL.load('/pics/game-harbour-pilot-back.webp'); pt.colorSpace = THREE.SRGBColorSpace;   /* Yossi the pilot at the stern, the same boy as in the locks */
    const pilot = new THREE.Sprite(new THREE.SpriteMaterial({ map: pt, transparent: true })); pilot.center.set(0.5, 0); pilot.scale.set(0.55, 1.1, 1); pilot.position.set(0, bb.max.y * 0.28, bb.max.z - 0.35); boat.add(pilot); }
  const ghost = fit(boatS, 3.6); ghost.rotation.y = Math.PI; const ghostG = new THREE.Group(); ghostG.add(ghost); scene.add(ghostG);
  ghost.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.35; o.material.depthWrite = false; } });
  const rocks = inst(rockS, 40, 2.2), pines = inst(pineS, 90, 7), lanterns = inst(lanS, 10, 2.2);
  const lockgate = fit(gateS, RW * 2 + 2); scene.add(lockgate);
  const bollards = inst(bolS, 12, 0.9), houses = inst(houseS, 4, 9), shul = fit(shulS, 11); scene.add(shul); shul.visible = false;
  for (let i = 0; i < 12; i++) bollards.hide(i); for (let i = 0; i < 4; i++) houses.hide(i); bollards.done(); houses.done();
  /* spray: a small pool of drops (code draws only light and drops) */
  const NP = 120, pg = new THREE.BufferGeometry(), pp = new Float32Array(NP * 3), pv = new Float32Array(NP * 3), pl = new Float32Array(NP), pc = new Float32Array(NP * 3);
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pg.setAttribute('color', new THREE.BufferAttribute(pc, 3));
  const dc = document.createElement('canvas'); dc.width = dc.height = 32; { const g = dc.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.6, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); }
  const drops = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.34, map: new THREE.CanvasTexture(dc), vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false })); drops.frustumCulled = false; scene.add(drops);
  W = { canvas, renderer, scene, camera, hemi, sun, sky, T, boat, ghostG, rocks, pines, lanterns, lockgate, bollards, houses, shul, drops, pp, pv, pl, pc, pg, meshes: [], spans: [], dockM: [] };
  return W;
}

/* a buoy board: the number as written (81/100 stacked, 60%, 0.810), big and dark on cream */
function board(text, edge) {
  const c = document.createElement('canvas'); c.width = 384; c.height = 192; const g = c.getContext('2d');
  g.fillStyle = '#f8eed6'; g.fillRect(0, 0, 384, 192); g.lineWidth = 16; g.strokeStyle = edge || '#d9472b'; g.strokeRect(8, 8, 368, 176);
  g.fillStyle = '#21160a'; g.textAlign = 'center'; g.textBaseline = 'middle'; const m = /^(\d+)\/(\d+)$/.exec(text);
  if (m) { g.font = '900 64px Andika, system-ui, sans-serif'; g.fillText(m[1], 192, 62); g.fillText(m[2], 192, 136); const w = Math.max(g.measureText(m[1]).width, g.measureText(m[2]).width); g.fillRect(192 - w / 2 - 6, 96, w + 12, 8); }
  else { let s = 112; g.font = '900 ' + s + 'px Andika, system-ui, sans-serif'; const tw = g.measureText(text).width; if (tw > 330) { s *= 330 / tw; g.font = '900 ' + s + 'px Andika, system-ui, sans-serif'; } g.fillText(text, 192, 102); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* THE QUAY RULER (G-HARBOUR 12-24, stage 3 "docking"): the quay's edge is a number line from 0 to 1, a long mark at every tenth,
   short marks at the hundredths when the order is in hundredths. Only 0 and 1 are written: where 0.65 is, he works out. */
function ruler(step) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 160; const g = c.getContext('2d');
  g.fillStyle = '#f4e7c8'; g.fillRect(0, 0, 2048, 160); g.fillStyle = '#3a2510'; g.fillRect(0, 0, 2048, 10);
  const X = (k) => 24 + (2000 * k) / 1000;
  for (let k = 0; k <= 1000; k += step < 100 ? 10 : 100) { const big = k % 100 === 0, half = k % 50 === 0; g.fillRect(X(k) - (big ? 5 : 2), 10, big ? 10 : 4, big ? 120 : half ? 70 : 46); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

/* run one stretch in host. ch: a channel from HBCHAN.make, a list of them (one buoy gate each, GAP apart, no shortcut), or null (a stretch with no gate). o: { ch: 'c1'.., steam: bool, pressure: 0..2,
   best: seconds or 0 (the ghost), onHit(b), onDone({ caught, buoy, time, hits, shortcut }) } */
export async function run(host, ch, o) {
  o = o || {}; const w = await world();
  if (!w || !host.isConnected) { if (o.onDone) o.onDone({ caught: null, buoy: null, time: 0, hits: 0, skipped: true }); return null; }
  const chs = !ch ? [] : Array.isArray(ch) ? ch.filter(Boolean) : [ch], multi = chs.length > 1;
  const G = multi ? chs.map((c, i) => 80 + i * GAP) : chs.length ? [GATE] : [];   /* where each gate stands */
  ch = chs[0] || null;
  const { renderer, scene, camera } = w, r = rnd((Math.random() * 1e9) | 0), dk = o.dock || null, L = dk ? LEN_P + 10 : multi ? G[G.length - 1] + 26 : ch ? LEN_G : LEN_P;
  const md = MOOD[o.chapter] || MOOD.c1; scene.background.setHex(md[0]); scene.fog.color.setHex(md[1]); w.sun.intensity = md[3]; w.hemi.intensity = o.chapter === 'c7' ? 0.8 : 1.2;
  /* the river's line: gentle bends (the boat's x is across the river from this line) */
  const A1 = 4 + r() * 3, F1 = 0.018 + r() * 0.01, P1 = r() * 6, A2 = 1.5 + r() * 1.5, F2 = 0.05, P2 = r() * 6;
  const cx = (s) => A1 * Math.sin(s * F1 + P1) + A2 * Math.sin(s * F2 + P2), hd = (s) => A1 * F1 * Math.cos(s * F1 + P1) + A2 * F2 * Math.cos(s * F2 + P2);
  const bend = (s) => -A1 * F1 * F1 * Math.sin(s * F1 + P1) - A2 * F2 * F2 * Math.sin(s * F2 + P2);
  const drift = (s) => 1.7 * Math.sin(s * 0.045 + P2 * 2) * (0.6 + 0.2 * (o.pressure || 0));   /* the cross-current */
  /* the water, the walls and the land: ribbons along the line, rebuilt for each stretch */
  w.meshes.forEach((m) => { scene.remove(m); m.geometry.dispose(); m.material.dispose(); }); w.meshes = [];
  function ribbon(a, b, y0, y1, map, rx, rz, tint) {
    const pos = [], uv = [], idx = [], N = Math.ceil((L + 120) / 3);
    for (let i = 0; i <= N; i++) { const s = -30 + i * 3, c = cx(s); pos.push(c + a, y0, -s, c + b, y1, -s); uv.push(0, s / rz, rx, s / rz); }
    for (let i = 0; i < N; i++) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, color: tint || 0xffffff, roughness: 0.9, side: THREE.DoubleSide })); scene.add(m); w.meshes.push(m); return m; }
  const water = ribbon(-RW - 1, RW + 1, 0, 0, w.T.water, 3, 14, md[2]); water.material.roughness = 0.25; water.material.metalness = 0.1;
  ribbon(-RW, -RW, 0, 1.6, w.T.stone, 1, 4, 0xe8e0d0); ribbon(RW, RW, 1.6, 0, w.T.stone, 1, 4, 0xe8e0d0);
  ribbon(-RW - 70, -RW, 1.6, 1.6, w.T.meadow, 10, 14, o.chapter === 'c6' ? 0xf2f6fa : 0xffffff); ribbon(RW, RW + 70, 1.6, 1.6, w.T.meadow, 10, 14, o.chapter === 'c6' ? 0xf2f6fa : 0xffffff);
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), SC = new THREE.Vector3();
  const place = (im, i, s, x, sc, ry) => { E.set(0, ry || 0, 0); Q.setFromEuler(E); M4.compose(V.set(cx(s) + x, x > RW || x < -RW ? 1.6 : 0, -s), Q, SC.set(sc, sc, sc)); im.set(i, M4); };
  for (let i = 0; i < 90; i++) { const side = i % 2 ? 1 : -1; place(w.pines, i, -20 + r() * (L + 100), side * (RW + 2.5 + r() * 24), 0.7 + r() * 0.6, r() * 6); } w.pines.done();
  /* rocks to dodge (none near the gate), the shortcut behind a line of rocks */
  const sg = r() < 0.5 ? -1 : 1, S1 = multi ? -99 : (ch ? 52 : 26) + r() * (ch ? 10 : 8), S2 = multi ? -98 : S1 + (ch ? 46 : 40), rk = [];   /* gates one after another leave no room for the shortcut */   /* the shortcut fits inside the shorter plain stretch */
  for (let s = S1 + 3; s < S2 - 2; s += 6.5) rk.push({ s, x: sg * 3.6, wall: 1 });
  for (let i = 0; i < 9; i++) { const s = 24 + i * ((ch ? G[G.length - 1] - 22 : L - 30) - 24) / 9 + r() * 6; if (s > S1 - 6 && s < S2 + 4) continue; if (G.some((g) => s > g - 16 && s < g + 8)) continue; rk.push({ s, x: (r() * 2 - 1) * (RW - 2.2) }); }   /* no rock just before a gate: the choice is the buoy, not a dodge */
  rk.forEach((k, i) => place(w.rocks, i, k.s, k.x, k.wall ? 0.75 : 0.85 + r() * 0.3, r() * 6)); for (let i = rk.length; i < 40; i++) w.rocks.hide(i); w.rocks.done();
  let li = 0; if (!multi) { place(w.lanterns, li++, S1 - 1, sg * 3.6, 1); place(w.lanterns, li++, S2, sg * 3.6, 1); }
  /* the buoy gate: three spans; a lantern between them; a board over each span */
  w.spans.forEach((m) => { scene.remove(m); m.material.map.dispose(); m.material.dispose(); }); w.spans = [];
  chs.forEach((c, gi) => { (multi ? [-0.5, 0.5] : [-1.5, -0.5, 0.5, 1.5]).forEach((k) => place(w.lanterns, li++, G[gi], k * SPAN, 1.2));
    c.buoys.forEach((b, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: board(b.t), fog: false })); sp.scale.set(4.5, 2.25, 1); sp.position.set(cx(G[gi]) + (i - 1) * SPAN, 4.3, -G[gi]); sp.userData.g = gi; scene.add(sp); w.spans.push(sp); }); });
  for (; li < 10; li++) w.lanterns.hide(li); w.lanterns.done();
  w.lockgate.position.set(cx(L), 0, -L); w.lockgate.rotation.y = 0; w.lockgate.visible = !dk;
  /* STAGE 3, THE HARBOUR: a stone quay across the end of the river, its edge a number line; bollards at the tenths; the town behind */
  w.dockM.forEach((m) => { scene.remove(m); m.geometry.dispose(); if (m.material.map && m.material.map !== w.T.stone) m.material.map.dispose(); m.material.dispose(); }); w.dockM = [];
  for (let i = 0; i < 12; i++) w.bollards.hide(i); for (let i = 0; i < 4; i++) w.houses.hide(i); w.shul.visible = false;
  const QS = L - 3, QX0 = -RW + 1.3, QX1 = RW - 1.3, qx = (k) => cx(QS) + QX0 + (QX1 - QX0) * k / 1000;   /* the quay face; where a berth k (thousandths) stands */
  const dkStep = dk ? (dk.k % 100 ? 10 : 100) : 100, HD = dkStep < 100 ? 7 : 13, qPut = (im, i, x, s, y, sc, ry) => { E.set(0, ry || 0, 0); Q.setFromEuler(E); M4.compose(V.set(x, y, -s), Q, SC.set(sc, sc, sc)); im.set(i, M4); };
  let flagOk = null, flagYou = null, mark = null, okBar = null, youBar = null; const boxes = [];
  if (dk) {
    const qm = new THREE.Mesh(new THREE.BoxGeometry(RW * 2 + 8, 1.9, 14), new THREE.MeshStandardMaterial({ map: w.T.stone, color: 0xe8e0d0, roughness: 0.9 })); qm.position.set(cx(QS), 0.65, -(QS + 7)); scene.add(qm); w.dockM.push(qm);
    const rm = new THREE.Mesh(new THREE.PlaneGeometry((QX1 - QX0) * 2048 / 2000, 0.95), new THREE.MeshBasicMaterial({ map: ruler(dkStep), fog: false })); rm.position.set(cx(QS) + (QX0 + QX1) / 2 + (QX1 - QX0) * 0 , 1.05, -QS + 0.02); scene.add(rm); w.dockM.push(rm);
    for (let i = 0; i <= 10; i++) qPut(w.bollards, i, qx(i * 100), QS + 0.9, 1.6, i % 5 ? 0.7 : 1); w.bollards.done();
    (dkStep < 100 ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => [i * 100, i === 10 ? '1' : i ? '0.' + i : '0']) : [[0, '0'], [500, '0.5'], [1000, '1']]).forEach(([k, t]) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: board(t, '#1d4f86'), fog: false })); const sm = dkStep < 100; sp.scale.set(sm ? 1.3 : 2.4, sm ? 0.65 : 1.2, 1); sp.position.set(qx(k), sm ? 2.7 : 3.6, -(QS + 0.9)); scene.add(sp); w.dockM.push(sp); });
    const nh = 1 + Math.min(3, Math.floor((dk.town || 0) / 3));   /* the town grows: a new house on the quay for every 3 deliveries he has made (all runs) */
    [[-7, 0.2], [7.5, -0.3], [-15, 0.5], [15, -0.6]].forEach(([x, ry], i) => { if (i < nh) qPut(w.houses, i, cx(QS) + x, QS + 12 + (i > 1 ? 4 : 0), 1.6, 1, ry); }); w.houses.done();
    w.shul.visible = true; w.shul.position.set(cx(QS) + 0.5, 1.6, -(QS + 17)); w.shul.rotation.y = 0;
    const fl = (t, edge) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: board(t, edge), fog: false })); sp.scale.set(dkStep < 100 ? 1.7 : 2.2, dkStep < 100 ? 0.85 : 1.1, 1); sp.visible = false; scene.add(sp); w.dockM.push(sp); return sp; };
    flagOk = fl(dk.t, '#2e9e4f'); flagYou = fl(dk.t, '#7a7a7a');
    mark = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 1.25), new THREE.MeshBasicMaterial({ color: 0xf2b705, fog: false })); mark.position.set(0, 1.0, -QS + 0.05); mark.visible = false; scene.add(mark); w.dockM.push(mark);
    const bar = (c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 1.3), new THREE.MeshBasicMaterial({ color: c, fog: false })); m.position.set(0, 1.0, -QS + 0.04); m.visible = false; scene.add(m); w.dockM.push(m); return m; };
    okBar = bar(0x2e9e4f); youBar = bar(0x8a8a8a);   /* after a try: green where the berth is, grey where he tied up */   /* where his boat is on the line (no number) */
    const ct = new THREE.TextureLoader().load('/pics/game-e5-crate-front.webp'); ct.colorSpace = THREE.SRGBColorSpace;
    for (let i = 0; i < 4; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true })); sp.center.set(0.5, 0); sp.scale.set(1.3, 1.3, 1); sp.visible = false; scene.add(sp); w.dockM.push(sp); boxes.push(sp); }
  }

  /* the screen: the canvas, the card with the buoys, the arrows */
  const d = document.createElement('div'); d.className = 'hb-run'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'The river: steer the boat');
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const askH = (c, gi) => '<div class="hb-run-ask">' + (multi ? '<small class="hb-run-gn">Gate ' + (gi + 1) + ' of ' + chs.length + '</small> ' : '') + esc(c.ask.replace('Steer to it!', 'Steer through it!')) + '</div><div class="hb-run-buoys">' + c.buoys.map((b, i) => '<span><small>' + ['Left', 'Middle', 'Right'][i] + '</small> <b>' + esc(b.t) + '</b></span>').join('') + '</div>';
  d.innerHTML = '<div class="hb-run-top"><div id="rask">' + (dk ? '<div class="hb-run-ask"><small class="hb-run-gn">Delivery ' + dk.n + ' of ' + dk.of + '</small> ' + esc(dk.ask) + '<div class="hb-run-dmsg" id="rdmsg"></div></div>' : ch ? askH(ch, 0) : '<div class="hb-run-ask">Steer up the river to the next lock!</div>') + '</div>' +
    '<div class="hb-run-hud"><span id="rtime">0.0 s</span>' + (o.best ? '<span>Your best: ' + o.best.toFixed(1) + ' s</span>' : '') + (o.steam ? '<span class="steam">Full steam</span>' : '') + '</div></div>' +
    '<div class="hb-run-why" hidden></div>' +
    '<div class="hb-run-pad"><button class="hb-run-b" data-k="L" aria-label="Steer left">\u25c0</button><button class="hb-run-b" data-k="D" aria-label="Slower">\u25bc</button><button class="hb-run-b" data-k="U" aria-label="More steam">\u25b2</button><button class="hb-run-b" data-k="R" aria-label="Steer right">\u25b6</button>' + (dk ? '<button class="st-go hb-run-tie" id="rtie" hidden>Tie up</button>' : '') + '</div>';
  d.insertBefore(w.canvas, d.firstChild); if (dk) d.classList.add('dock'); host.appendChild(d);
  const tEl = d.querySelector('#rtime'), why = d.querySelector('.hb-run-why');
  /* input: keys held, pointer held on a side or on a button */
  let side = 0; const held = { L: 0, R: 0, U: 0, D: 0 }, KEYS = { ArrowLeft: 'L', a: 'L', A: 'L', ArrowRight: 'R', d: 'R', D: 'R', ArrowUp: 'U', w: 'U', W: 'U', ArrowDown: 'D', s: 'D', S: 'D' };
  const kd = (e) => { if (run.paused) return; if (dockKey(e)) return; const k = KEYS[e.key]; if (k) { held[k] = 1; e.preventDefault(); } }, ku = (e) => { const k = KEYS[e.key]; if (k) { held[k] = 0; e.preventDefault(); } };
  const blur = () => { held.L = held.R = held.U = held.D = 0; side = 0; };   /* a lost keyup (he switched windows) never leaves the boat steering */
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku); window.addEventListener('blur', blur); document.addEventListener('visibilitychange', blur);
  d.querySelectorAll('.hb-run-b').forEach((b) => { const k = b.dataset.k; b.onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); if (dockBtn(k, true)) return; held[k] = 1; try { b.setPointerCapture(e.pointerId); } catch (x) {} };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => { held[k] = 0; dockBtn(k, false); }; });
  w.canvas.onpointerdown = (e) => { const rc = w.canvas.getBoundingClientRect(), f = (e.clientX - rc.left) / rc.width; if (dockBtn(f < 0.5 ? 'L' : 'R', true)) { const up = () => { dockBtn('L', false); w.canvas.removeEventListener('pointerup', up); }; w.canvas.addEventListener('pointerup', up); return; } side = f < 0.4 ? -1 : f > 0.6 ? 1 : 0; try { w.canvas.setPointerCapture(e.pointerId); } catch (x) {} };
  w.canvas.onpointermove = (e) => { if (!side) return; const rc = w.canvas.getBoundingClientRect(), f = (e.clientX - rc.left) / rc.width; side = f < 0.5 ? -1 : 1; };
  w.canvas.onpointerup = w.canvas.onpointercancel = () => { side = 0; };
  /* the boat's state */
  const base = [9.5, 11, 12.5][clamp(o.pressure | 0, 0, 2)] * (o.steam ? 1.2 : 1), st = { s: 0, x: 0, vx: 0, v: base * 0.6, t: 0, boost: 0, kick: 0, hits: 0, cut: false, cutSaid: false, gate: !ch, gi: 0, hitAt: -9, lean: 0 };
  /* DOCKING: at the quay he moves the boat one mark at a time (← → a small mark, Shift or PageUp/PageDown a tenth; the buttons and the sides
     of the screen the same, held to repeat), then ties up (↑, Enter, Space or the Tie up button). Where he ties up is his answer. */
  const dok = dk ? { phase: 'come', dv: 0, tries: 0, first: null, rep: null } : null, tieB = d.querySelector('#rtie');
  function nudge(n) { if (!dok || dok.phase !== 'line') return; dok.dv = clamp(dok.dv + n * dkStep, 0, 1000); dok.moved = true; }
  function tie() { if (!dok || dok.phase !== 'line') return; dok.phase = 'go'; if (tieB) tieB.hidden = true; }
  function dockKey(e) { if (!dok || dok.phase !== 'line') return false; const k = e.key, big = e.shiftKey || /^Page/.test(k);
    if (/^(ArrowLeft|a|A|PageDown)$/.test(k)) nudge(-(big && dkStep < 100 ? 10 : 1)); else if (/^(ArrowRight|d|D|PageUp)$/.test(k)) nudge(big && dkStep < 100 ? 10 : 1);
    else if (/^(ArrowUp|w|W|Enter| )$/.test(k)) { if (!e.repeat) tie(); } else return false; e.preventDefault(); return true; }
  function dockBtn(k, on) { if (!dok) return false; clearInterval(dok.rep); dok.rep = null; if (!on || dok.phase !== 'line') return false;
    if (k === 'U') { tie(); return true; } if (k === 'D') return true; const n = k === 'L' ? -1 : 1; nudge(n); let t0 = 0; dok.rep = setInterval(() => { if (++t0 > 3) nudge(n); }, 110); return true; }
  if (tieB) tieB.onclick = tie;
  let robot = null, done = false, last = performance.now(), np = 0, fpsT = 0, fpsN = 0;
  function splash(x, s, n, col, up) { const c = new THREE.Color(col || 0xdff2ff); for (let i = 0; i < n; i++) { const k = np++ % 120; w.pp[k * 3] = cx(s) + x + (Math.random() - 0.5) * 1.6; w.pp[k * 3 + 1] = 0.3; w.pp[k * 3 + 2] = -s + (Math.random() - 0.5);
    w.pv[k * 3] = (Math.random() - 0.5) * 5; w.pv[k * 3 + 1] = (up || 4) * (0.5 + Math.random()); w.pv[k * 3 + 2] = (Math.random() - 0.5) * 3; w.pl[k] = 0.7 + Math.random() * 0.5; w.pc[k * 3] = c.r; w.pc[k * 3 + 1] = c.g; w.pc[k * 3 + 2] = c.b; } }
  function say(t, ok) { why.hidden = false; why.className = 'hb-run-why ' + (ok ? 'ok' : 'no'); why.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { why.hidden = true; }, ok ? 1800 : 3600); }
  function resize() { const wd = d.clientWidth || 800, ht = d.clientHeight || 500; renderer.setSize(wd, ht, false); camera.aspect = wd / ht; camera.fov = wd < 600 ? 72 : 60; camera.updateProjectionMatrix(); }
  resize(); window.addEventListener('resize', resize);
  return new Promise((resolve) => {
    let result = { caught: null, buoy: null, gates: [] };
    function dSay(t, ok) { const m = d.querySelector('#rdmsg'); if (m) { m.textContent = t; m.className = 'hb-run-dmsg' + (ok === true ? ' ok' : ok === false ? ' no' : ''); } }   /* at the quay every line goes in the order card: nothing covers the boat or the line */
    function dockSay() { dSay(dok.tries ? 'Try again. Move the boat to ' + dk.t + ', then tie up.' : 'Move the boat to ' + dk.t + '. Then tie up.'); }
    function dockFrame(dt) {
      const hold = QS - HD;
      if (dok.phase === 'come') { if (st.s >= hold) { st.s = hold; st.v = 0; dok.phase = 'line'; dok.dv = clamp(Math.round(((cx(st.s) + st.x - qx(0)) / (qx(1000) - qx(0))) * 1000 / dkStep) * dkStep, 0, 1000); if (tieB) tieB.hidden = false; dockSay(); } return; }
      if (robot && robot.dock != null && dok.phase === 'line') { dok.dv = robot.dock; dok.moved = true; }
      const tx = qx(dok.dv) - cx(st.s); st.x += (tx - st.x) * Math.min(1, dt * 9); st.vx = 0;
      if (dok.phase === 'line') { st.s = hold; st.v = 0; st.t -= dt; if (robot && robot.dock != null && Math.abs(tx - st.x) < 0.05) { robot.dock = null; tie(); } return; }
      if (dok.phase === 'go') { st.v = 5; if (st.s >= QS - 2.4) { st.s = QS - 2.4; st.v = 0; judge(); } return; }
      if (dok.phase === 'back') { st.v = -5; if (st.s <= hold) { st.s = hold; st.v = 0; dok.phase = 'line'; if (tieB) tieB.hidden = false; dockSay(); } return; }
      if (dok.phase === 'wait' || dok.phase === 'done') { st.v = 0; st.s = QS - 2.4; }
    }
    function judge() {
      const ok = dok.dv === dk.k; dok.tries++; if (dok.first == null) dok.first = ok; result.dock = { first: dok.first, tries: dok.tries, at: dok.dv };
      st.kick = ok ? 0 : 1; splash(st.x, st.s + 2, ok ? 40 : 24, ok ? 0xffd34d : 0xffffff, ok ? 7 : 5); if (o.onDock) o.onDock(ok, dok.dv);
      flagOk.position.set(qx(dk.k), dkStep < 100 ? 4.6 : 5.1, -(QS + 0.9)); okBar.position.x = qx(dk.k); okBar.visible = true;
      if (ok) { dok.phase = 'done'; flagOk.visible = true; flagYou.visible = false; youBar.visible = false;
        boxes.forEach((b, i) => { b.position.set(qx(dk.k) + [-0.7, 0.7, 0, 1.6][i], 1.6 + (i === 2 ? 1.25 : 0), -(QS + 2.4 + (i === 3 ? 1 : 0))); b.visible = true; });
        dSay(dk.yes, true); setTimeout(() => finish(false), 1900); return; }
      dok.phase = 'wait'; flagYou.material.map.dispose(); flagYou.material.map = board(dk.fmt(dok.dv), '#7a7a7a'); flagYou.material.needsUpdate = true; flagYou.position.set(qx(dok.dv), dkStep < 100 ? 3.6 : 4.8 - 0.0, -(QS + 1.4)); flagYou.visible = true; youBar.position.x = qx(dok.dv); youBar.visible = true;
      if (dok.tries >= 1) flagOk.visible = true;   /* the right berth lights after a miss: he sees where it was, then goes there himself */
      dSay(dk.why(dok.dv), false); setTimeout(() => { if (!done) dok.phase = 'back'; }, 2600);
    }
    function frame(now) {
      if (done) return; if (!d.isConnected) return finish(true);
      if (run.paused) { last = now; requestAnimationFrame(frame); return; }   /* Pause: nothing moves, the clock stands */
      const ts = +run.timeScale, dt = Math.min(0.05, Math.max(0, (now - last) / 1000)) * (ts > 0 && ts < 10 ? ts : 1); last = now; fpsT += dt; fpsN++;
      if (fpsT > 2) { if (fpsN / fpsT < 28 && renderer.getPixelRatio() > 0.7) { renderer.setPixelRatio(renderer.getPixelRatio() * 0.8); resize(); } fpsT = 0; fpsN = 0; }
      /* input to steering: a robot (tests) steers like a boy, toward its target */
      let steer = held.R - held.L || side, thr = held.U - held.D;
      if (steer || thr > 0 || robot) st.acted = true;   /* his own choice for the next gate: he steered, or pressed ahead */
      if (robot) { const tx = robot.x != null ? robot.x : robot.lane != null ? (robot.lane - 1) * SPAN : st.x; steer = Math.abs(tx - st.x) > 0.3 ? Math.sign(tx - st.x) : 0; thr = robot.thr || 0; }
      st.vx += (steer * 8 - st.vx) * Math.min(1, dt * 7);                     /* responsive: full sideways speed in about a tenth of a second */
      st.cut = st.s > S1 && st.s < S2 && sg * st.x > 4.8;
      const push = clamp((st.cut ? 0 : drift(st.s)) - bend(st.s) * Math.min(st.v, base * 1.35) ** 2 * 2.5, -4, 4);   /* never more than half his steering: he can always hold his line */   /* the cross-current and the bend push him outward (a boost does not push harder than full steam: G-HARBOUR 12-23, gates close together) */
      st.x = clamp(st.x + (st.vx + push) * dt, -RW + 1.3, RW - 1.3);
      if (Math.abs(st.x) >= RW - 1.31 && st.s - st.hitAt > 1.2) { st.hitAt = st.s; st.v *= 0.8; splash(st.x + Math.sign(st.x) * 0.8, st.s, 10); }   /* the wall scrapes */
      const target = base * (thr > 0 ? 1.35 : thr < 0 ? 0.5 : 1) * (st.cut ? 1.3 : 1) * (st.boost > 0 ? 1.6 : 1);
      st.v += (target - st.v) * Math.min(1, dt * (st.boost > 0 ? 3 : 1.4)); st.boost -= dt; st.s += st.v * dt; st.t += dt;
      /* G-HARBOUR 12-24 (no idle credit, MONDAY 05:01): the boat never drifts through a gate on its own. If he has not steered since the
         last gate, it holds just before the buoys (the clock stops) until he steers into the gap he chose, or presses up to go on. */
      if (!st.acted && st.gi < chs.length && st.s >= G[st.gi] - 12) { st.s = G[st.gi] - 12; st.v = 0; st.t -= dt; st.holdSaid = (st.holdSaid || 0) - dt; if (!(st.holdSaid > 0)) { st.holdSaid = 1.5; say('Steer into the gap you choose (\u2190 \u2192), or press \u2191 to go.', true); } } st.kick = Math.max(0, st.kick - dt * 2);
      if (dok) dockFrame(dt);
      if (st.cut && !st.cutSaid) { st.cutSaid = true; say('The shortcut! Calm water, more speed.', true); if (o.onShort) o.onShort(); }
      /* rocks */
      for (const k of rk) if (!k.hit && Math.abs(k.s - st.s) < 1.5 && Math.abs(k.x - st.x) < (k.wall ? 1.1 : 1.6)) { k.hit = 1; st.hits++; st.v *= 0.35; st.kick = 1; splash(st.x, st.s + 1, 24, 0xffffff, 6); if (o.onRock) o.onRock(); say(st.hits === 1 ? 'Bump! Steer around the rocks.' : 'Bump!', false); }
      /* the buoy gate: the span he crosses is his answer */
      if (st.gi < chs.length && st.s >= G[st.gi]) { const gi = st.gi++, c = chs[gi]; st.gate = true; const lane = clamp(Math.round(st.x / SPAN) + 1, 0, 2), b = c.buoys[lane];
        result.gates.push({ caught: !!b.ok, buoy: b, lane, x: +st.x.toFixed(1), v: +st.v.toFixed(1) }); if (!gi) Object.assign(result, { caught: !!b.ok, buoy: b, lane });
        const right = c.buoys.findIndex((x) => x.ok); w.spans.filter((sp) => sp.userData.g === gi).forEach((sp, i) => { sp.material.map.dispose(); sp.material.map = board(c.buoys[i].t, i === right ? '#2e9e4f' : i === lane ? '#7a7a7a' : '#d9472b'); sp.material.needsUpdate = true; });
        d.querySelectorAll('.hb-run-buoys span').forEach((x, i) => x.classList.add(i === right ? 'true' : 'lure'));
        if (b.ok) { st.boost = multi && st.gi < chs.length ? 1.2 : 2.2; splash(st.x, st.s, 40, 0xffd34d, 7); say(b.w, true); } else { st.v *= 0.3; st.kick = 1; splash(st.x, st.s, 26, 0xffffff, 5); say(b.w, false); }
        if (o.onHit) o.onHit(b, gi); st.acted = !!(held.L || held.R || side); st.holdSaid = 0;
        /* the next gate's question comes up as soon as he has seen this one's answer */
        if (st.gi < chs.length) { const nx = st.gi; setTimeout(() => { if (done) return; const a = d.querySelector('#rask'); if (a) a.innerHTML = askH(chs[nx], nx); why.hidden = true; if (o.onAsk) o.onAsk(chs[nx], nx); }, 600); } }
      /* the boat, the ghost, the camera */
      const bx = cx(st.s) + st.x, h = hd(st.s); st.lean += ((-st.vx - push) * 0.035 - st.lean) * Math.min(1, dt * 5);
      w.boat.position.set(bx, 0.05 + Math.sin(st.t * 2.2) * 0.06, -st.s); w.boat.rotation.set(Math.sin(st.t * 1.7) * 0.02 + (st.boost > 0 ? -0.06 : 0), -Math.atan(h) - st.vx * 0.03, st.lean);
      const gs = o.best ? clamp(L * st.t / o.best, 0, L) : -100; w.ghostG.visible = !!o.best && gs > 0 && gs < L - 2; w.ghostG.position.set(cx(gs) + sg * -2.4, 0.05, -gs); w.ghostG.rotation.y = -Math.atan(hd(gs));
      const sh = st.kick * 0.25 * Math.sin(st.t * 60), fovPush = st.boost > 0 ? 6 : 0;
      /* at the harbour the camera stops at the waiting spot, rises, and keeps the whole quay edge (0 to 1) on screen */
      /* tenths: an overview of the whole quay (0 to 1, count the bollards); hundredths: closer, following the boat, the small marks big enough to count */
      const ph = d.clientWidth < 600, qf = dok ? clamp((st.s - (QS - HD - 20)) / 14, 0, 1) : 0, bx0 = cx(st.s) + st.x;
      const cp = [cx(st.s - 9) + st.x * 0.75 + sh, 4.2, -st.s + 9.5], cl = [cx(st.s + 14) + st.x * 0.6, 1.2, -st.s - 14];
      const qp = dkStep >= 100 ? [cx(QS), ph ? 7.6 : 6.2, -(QS - HD) + (ph ? 10 : 2)] : [bx0 * (ph ? 1 : 0.6) + cx(QS) * (ph ? 0 : 0.4), ph ? 4.6 : 5, -(QS - HD) + 3.6];
      const ql = dkStep >= 100 ? [cx(QS), 1.0, -QS] : [qp[0], 1.5, -QS];
      camera.position.set(cp[0] + (qp[0] - cp[0]) * qf, cp[1] + (qp[1] - cp[1]) * qf, cp[2] + (qp[2] - cp[2]) * qf);
      camera.lookAt(cl[0] + (ql[0] - cl[0]) * qf, cl[1] + (ql[1] - cl[1]) * qf, cl[2] + (ql[2] - cl[2]) * qf);
      if (mark) { mark.visible = !!dok && dok.phase !== 'come'; mark.position.x = cx(st.s) + st.x; }
      if (Math.abs(camera.fov - ((d.clientWidth < 600 ? 72 : 60) + fovPush)) > 0.3) { camera.fov += (((d.clientWidth < 600 ? 72 : 60) + fovPush) - camera.fov) * 0.1; camera.updateProjectionMatrix(); }
      w.sky.position.set(camera.position.x, 40, camera.position.z);
      if (w.spans.length) w.spans.forEach((sp) => { const op = clamp((G[sp.userData.g] - (st.s - 9.5) - 6) / 9, 0, 1); sp.material.opacity = op; sp.material.transparent = op < 1; sp.visible = op > 0.02; });   /* the boards fade before the camera reaches them */
      w.T.water.offset.y = -st.t * 0.12; w.T.water.offset.x = Math.sin(st.t * 0.4) * 0.03;
      if (st.v > 6 && Math.random() < dt * 14) splash(st.x + (Math.random() - 0.5) * 1.2, st.s - 1.6, 2, 0xffffff, 2);   /* the wake */
      for (let k = 0; k < 120; k++) { if (w.pl[k] <= 0) { w.pp[k * 3 + 1] = -50; continue; } w.pl[k] -= dt; w.pv[k * 3 + 1] -= 14 * dt; w.pp[k * 3] += w.pv[k * 3] * dt; w.pp[k * 3 + 1] += w.pv[k * 3 + 1] * dt; w.pp[k * 3 + 2] += w.pv[k * 3 + 2] * dt; }
      w.pg.attributes.position.needsUpdate = true; w.pg.attributes.color.needsUpdate = true;
      tEl.textContent = st.t.toFixed(1) + ' s';
      renderer.render(scene, camera);
      if (st.s >= L - 3) return finish(false);
      requestAnimationFrame(frame);
    }
    function finish(gone) {
      if (done) return; done = true; document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); window.removeEventListener('resize', resize); window.removeEventListener('blur', blur); document.removeEventListener('visibilitychange', blur);
      const out = Object.assign({ time: +st.t.toFixed(1), hits: st.hits, shortcut: st.cutSaid, beat: !!(o.best && st.t < o.best) }, result);
      if (gone) { resolve(out); return; }
      setTimeout(() => { d.remove(); if (o.onDone) o.onDone(out); resolve(out); }, 450);
    }
    api.drive = (t) => { robot = t; }; api.state = () => ({ dock: dok ? { k: dk.k, dv: dok.dv, phase: dok.phase, tries: dok.tries, first: dok.first, step: dkStep } : null, acted: !!st.acted, s: st.s, x: st.x, v: st.v, L, gate: G[Math.min(st.gi, G.length - 1)] || GATE, gates: G.length, gi: st.gi, hits: st.hits, last: result.gates[result.gates.length - 1] || null, boost: +st.boost.toFixed(2), cut: st.cut, t: st.t, base, rocks: rk.map((k) => ({ s: k.s, x: k.x, wall: !!k.wall })), sg, S1, S2, right: st.gi < chs.length ? chs[st.gi].buoys.findIndex((b) => b.ok) : -1, gated: st.gi > 0, cam: camera.position.toArray().map((v) => +v.toFixed(1)), spans: w.spans.map((sp) => [sp.visible, +sp.material.opacity.toFixed(2)].concat(sp.position.toArray().map((v) => +v.toFixed(1)))) });
    api.finish = () => finish(false); api.el = d;
    requestAnimationFrame((t) => { last = t; frame(t); });
  });
}
const api = {};
run.timeScale = 1;
window.HBRUN = { run: (host, ch, o) => { run(host, ch, o); return api; }, api, setTimeScale: (k) => { run.timeScale = k; }, setPaused: (on) => { run.paused = !!on; }, ready: true };
