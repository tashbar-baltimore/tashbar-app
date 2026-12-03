// THE BUILDERS' YARD: the gate-2 sample (Games G-E5, docs/games/designs/G-E5.md, scene 1 "The Quarry Wagons", level B1).
// Look A (the HoS, 2026-12-03; docs/games/ART-BIBLE.md): a real 3D world whose surfaces are painted textures that repeat with no seam,
// one sun from the upper right, three depths. Everything on screen has a meaning: the yard's stone (slabs = hundreds, beams = tens,
// blocks = ones), the wagon he loads, the treadwheel hoist that lifts it, the gate course that grows from his loads, the new quarter
// on the hill. The numbers he reads are drawn by the page over the scene, never painted into a texture.
// URL: ?auto=1 plays as a made-up boy (one miss on purpose), ?flat=1 the flat version, ?calm=1 reduce motion.
// window.YARD: { state(), log } for the look harness (tools/screens/yard.js).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const Q = new URLSearchParams(location.search), AUTO = Q.has('auto'), FLAT = Q.has('flat'), CALM = Q.has('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const SLOW = Math.max(1, Number(Q.get('slow')) || 1);   /* ?slow=2: every move twice as long (the look harness, on a slow software GPU) */
const U = 0.24, SLAB = 10 * U, LEAD_MS = 3000;
const ORDERS = [352, 407, 861, 239, 574];
const LOG = []; const log = (k, v) => LOG.push(Object.assign({ t: Math.round(performance.now()), k }, v || {}));

/* ---------------- painted surfaces (seamless, made in code) ---------------- */
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h || w; return c; }
function wrapNoise(n, cells) { const g = []; for (let i = 0; i < cells * cells; i++) g.push(rnd()); const o = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const fx = x / n * cells, fy = y / n * cells, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const a = g[(y0 % cells) * cells + x0 % cells], b = g[(y0 % cells) * cells + (x0 + 1) % cells], c = g[((y0 + 1) % cells) * cells + x0 % cells], d = g[((y0 + 1) % cells) * cells + (x0 + 1) % cells];
    o[y * n + x] = a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy; } return o; }
function paint(n, base, spread, layers) { const c = cv(n), x = c.getContext('2d'), im = x.createImageData(n, n), L = layers.map(([cells, s]) => [wrapNoise(n, cells), s]);
  for (let i = 0; i < n * n; i++) { let v = 0; L.forEach(([l, s]) => { v += (l[i] - 0.5) * s; }); const k = i * 4; for (let j = 0; j < 3; j++) im.data[k + j] = base[j] + v * spread[j]; im.data[k + 3] = 255; }
  x.putImageData(im, 0, 0); return c; }
/* warm Jerusalem stone, the colour of every block in the yard */
const STONE = [222, 190, 140], STONE_S = [120, 105, 85];
function stoneFace(n, cells) {   /* one carved block face: chiselled edges, a soft hollow, light from the upper right */
  const c = paint(n, STONE, STONE_S, [[3, 0.7], [12, 0.5], [48, 0.35], [n / 2, 0.25]]), x = c.getContext('2d');
  for (let i = 0; i < 160; i++) { x.strokeStyle = `rgba(${rnd() < 0.5 ? '255,244,220' : '140,104,64'},${0.08 + rnd() * 0.1})`; x.lineWidth = 1; const px = rnd() * n, py = rnd() * n, a = -0.7 + rnd() * 0.3; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * 9, py + Math.sin(a) * 9); x.stroke(); }
  const cell = n / cells;
  for (let r = 0; r < cells; r++) for (let q = 0; q < cells; q++) { const X = q * cell, Y = r * cell, e = Math.max(2, cell * 0.07);
    const g = x.createLinearGradient(X, Y, X + cell, Y + cell); g.addColorStop(0, 'rgba(255,246,226,.30)'); g.addColorStop(0.5, 'rgba(255,246,226,0)'); g.addColorStop(1, 'rgba(90,60,30,.22)'); x.fillStyle = g; x.fillRect(X, Y, cell, cell);
    x.fillStyle = 'rgba(255,248,232,.55)'; x.fillRect(X, Y, cell, e * 0.6); x.fillRect(X + cell - e * 0.6, Y, e * 0.6, cell);
    x.fillStyle = 'rgba(96,64,34,.55)'; x.fillRect(X, Y + cell - e, cell, e); x.fillRect(X, Y, e, cell); }
  return c; }
function woodCanvas(n) { const c = paint(n, [150, 98, 54], [60, 42, 24], [[2, 0.5], [24, 0.35]]), x = c.getContext('2d');
  for (let i = 0; i < 5; i++) { x.fillStyle = 'rgba(60,32,12,.6)'; x.fillRect(0, i * n / 5, n, 2); }
  for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(70,38,14,${0.12 + rnd() * 0.18})`; x.lineWidth = 1; const py = rnd() * n; x.beginPath(); x.moveTo(0, py); x.bezierCurveTo(n / 3, py + 5, n * 2 / 3, py - 5, n, py); x.stroke(); }
  return c; }
function groundCanvas(n) {   /* packed earth and old paving of the yard */
  const c = paint(n, [196, 160, 112], [70, 60, 48], [[4, 0.6], [16, 0.4], [64, 0.3], [256, 0.25]]), x = c.getContext('2d');
  for (let i = 0; i < 900; i++) { const px = rnd() * n, py = rnd() * n, r = 1 + rnd() * 2.6; x.fillStyle = `rgba(${rnd() < 0.5 ? '120,92,60' : '236,214,176'},${0.25 + rnd() * 0.3})`; x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill(); }   /* gravel and stone chips */
  for (let i = 0; i < 14; i++) { const px = rnd() * n, py = rnd() * n, w = 30 + rnd() * 40, h = 24 + rnd() * 30;   /* a few chips of cut stone dropped in the dust */
    for (const [ox, oy] of [[0, 0], [-n, 0], [0, -n], [-n, -n]]) { x.fillStyle = 'rgba(228,204,160,.55)'; x.beginPath(); x.roundRect(px + ox, py + oy, w, h, 4); x.fill(); x.strokeStyle = 'rgba(130,98,62,.25)'; x.lineWidth = 1.5; x.stroke(); } }
  return c; }
function grassCanvas(n) { return paint(n, [150, 168, 92], [70, 70, 40], [[3, 0.6], [12, 0.45], [64, 0.3], [256, 0.3]]); }
function canvasCloth(n) { const c = paint(n, [246, 236, 214], [26, 26, 26], [[4, 0.4], [128, 0.4]]), x = c.getContext('2d');
  for (let i = 0; i < n; i += 4) { x.fillStyle = 'rgba(160,140,110,.07)'; x.fillRect(i, 0, 1, n); x.fillRect(0, i, n, 1); } return c; }
function skyCanvas() { const c = cv(16, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#4f8fd6'); g.addColorStop(0.45, '#8ec3ee'); g.addColorStop(0.62, '#d8ecf6'); g.addColorStop(0.7, '#f6ead2'); g.addColorStop(1, '#f6ead2'); x.fillStyle = g; x.fillRect(0, 0, 16, 512); return c; }
function cloudCanvas() { const c = cv(512, 256), x = c.getContext('2d');
  for (let i = 0; i < 26; i++) { const px = 90 + rnd() * 330, py = 120 + (rnd() - 0.5) * 70, r = 34 + rnd() * 52, g = x.createRadialGradient(px, py - r * 0.3, 2, px, py, r);
    g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.6, 'rgba(250,246,240,.7)'); g.addColorStop(1, 'rgba(240,236,230,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill(); }
  return c; }
function tex(c, rep) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }

/* ---------------- the renderer and the world ---------------- */
const stage = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, FLAT ? 1 : 2));
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = !FLAT; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
stage.appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xf3e6cc, 70, 230);
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 600);

const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ map: tex(skyCanvas()), side: THREE.BackSide, fog: false, depthWrite: false }));
scene.add(sky);
scene.add(new THREE.HemisphereLight(0xdcecff, 0xb89870, 0.95));
const sun = new THREE.DirectionalLight(0xfff1d6, 2.3); sun.position.set(26, 34, 14); sun.castShadow = !FLAT;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 5, far: 90 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
scene.add(sun); scene.add(sun.target); sun.target.position.set(0, 0, -3);

const T = { face: tex(stoneFace(512, 1)), slab: tex(stoneFace(1024, 10)), wall: tex(stoneFace(512, 1), [1, 1]),
  wood: tex(woodCanvas(256), [1, 1]), ground: tex(groundCanvas(1024), [6, 6]), grass: tex(grassCanvas(512), [20, 20]), cloth: tex(canvasCloth(256), [2, 2]) };
const M = {
  block: new THREE.MeshStandardMaterial({ map: T.face, roughness: 0.92 }),
  slab: new THREE.MeshStandardMaterial({ map: T.slab, roughness: 0.92 }),   /* one material per piece: one draw call (ART-BIBLE rule 10) */
  beam: new THREE.MeshStandardMaterial({ map: T.slab, roughness: 0.92 }),
  wall: new THREE.MeshStandardMaterial({ map: T.wall, color: 0xfff1dc, roughness: 0.95 }),
  wood: new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.85 }),
  iron: new THREE.MeshStandardMaterial({ color: 0x3a3430, roughness: 0.55, metalness: 0.6, map: tex(paint(64, [70, 64, 58], [30, 30, 30], [[4, 1]])) }),
  ground: new THREE.MeshStandardMaterial({ map: T.ground, roughness: 1 }), grass: new THREE.MeshStandardMaterial({ map: T.grass, roughness: 1 }),
  cloth: new THREE.MeshStandardMaterial({ map: T.cloth, roughness: 0.9, side: THREE.DoubleSide }),
  rope: new THREE.MeshStandardMaterial({ color: 0xb08d57, roughness: 0.9, map: tex(paint(64, [176, 141, 87], [40, 30, 20], [[8, 1]])) })
};
/* the carved 10 x 10 face on every side, cut to size: a slab's top is 10 x 10 blocks, its edges one row of 10; a beam's sides one row, its ends one block */
function carved(w, h, d) { const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, n = [w, h, d].map((x) => Math.round(x / U) / 10);
  const faceUV = [[n[2], n[1]], [n[2], n[1]], [n[0], n[2]], [n[0], n[2]], [n[0], n[1]], [n[0], n[1]]];   /* +x -x +y -y +z -z: (u, v) spans in units of the 10-block face */
  for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) { const i = f * 4 + v; uv.setXY(i, uv.getX(i) * faceUV[f][0], uv.getY(i) * faceUV[f][1]); }
  g.clearGroups(); return g; }
const G = { block: new THREE.BoxGeometry(U, U, U), beam: carved(SLAB, U, U), slab: carved(SLAB, U, SLAB) };
function mesh(geo, mat, x, y, z, cast) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast !== false && !FLAT; m.receiveShadow = !FLAT; scene.add(m); return m; }
function box(w, h, d, mat, x, y, z) { return mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z); }
/* many still pieces of one material drawn as ONE mesh (the draw-call budget, ART-BIBLE rule 10) */
function merged(parts, mat, parent) { const gs = parts.map(([g, pos, rot, scl]) => { const m = new THREE.Matrix4().compose(pos, new THREE.Quaternion().setFromEuler(rot || new THREE.Euler()), scl || new THREE.Vector3(1, 1, 1)); const c = g.clone(); c.applyMatrix4(m); return c.index ? c.toNonIndexed() : c; });
  const out = new THREE.Mesh(mergeGeometries(gs), mat); out.castShadow = out.receiveShadow = !FLAT; (parent || scene).add(out); return out; }
const V = (x, y, z) => new THREE.Vector3(x, y, z), E = (x, y, z) => new THREE.Euler(x || 0, y || 0, z || 0);
function instanced(geo, mat, list) { const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach(([x, y, z, ry], i) => { o.position.set(x, y, z); o.rotation.set(0, ry || 0, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = !FLAT; scene.add(m); return m; }

/* the ground: the yard's paving, grass beyond, the road the wagons come by */
const ground = mesh(new THREE.PlaneGeometry(60, 60), M.ground, 0, 0, -6, false); ground.rotation.x = -Math.PI / 2;
const far = mesh(new THREE.PlaneGeometry(500, 500), M.grass, 0, -0.02, -60, false); far.rotation.x = -Math.PI / 2;

/* the hill behind with the new quarter: houses going up in warm stone, the old city's flat-roofed towers far above it */
function hill(x, z, r, h, mat) { const g = new THREE.SphereGeometry(r, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2); const m = mesh(g, mat, x, 0, z, false); m.scale.y = h / r; return m; }
const hillMat = new THREE.MeshStandardMaterial({ map: tex(grassCanvas(512), [6, 3]), roughness: 1 });
hill(-70, -175, 80, 20, hillMat); hill(60, -190, 90, 26, hillMat); hill(0, -235, 110, 34, hillMat);
const houseMat = new THREE.MeshStandardMaterial({ map: tex(stoneFace(256, 2), [1, 1]), color: 0xf4e6cc, roughness: 0.95 });
const holeMat = new THREE.MeshStandardMaterial({ color: 0x6e4c30, roughness: 1 });
const goldMat = new THREE.MeshStandardMaterial({ map: tex(stoneFace(256, 4)), color: 0xe0b866, roughness: 0.8 });
const unit = new THREE.BoxGeometry(1, 1, 1), hs = [], ws = [], ts = [];
for (let i = 0; i < 26; i++) { const x = -50 + i * 4.0 + rnd() * 1.5, z = -40 - rnd() * 22, w = 2.6 + rnd() * 1.8; let h = 2.6 + rnd() * 3.2; if (i % 4 === 1) h *= 0.55;   /* some still half built */
  hs.push([unit, V(x, h / 2, z), null, V(w, h, 2.6)]); hs.push([unit, V(x, h + 0.12, z), null, V(w + 0.25, 0.24, 2.85)]);   /* walls and a parapet */
  for (const wx of [-0.2, 0.2]) { ws.push([unit, V(x + w * wx, h * 0.62, z + 1.31), null, V(0.4, 0.66, 0.04)]); hs.push([unit, V(x + w * wx, h * 0.62 - 0.38, z + 1.36), null, V(0.56, 0.1, 0.14)]); }   /* two shuttered windows with stone sills */
  if (i % 3 === 0) ws.push([unit, V(x, 0.55, z + 1.31), null, V(0.6, 1.1, 0.04)]); }   /* a door */
/* the old city on the far hill: one long wall with square towers and merlons, warm gold in the haze */
const WZ = -212, WB = 27; ts.push([unit, V(0, WB + 4, WZ), null, V(150, 8, 3)]);
for (let x = -74; x <= 74; x += 2.4) ts.push([unit, V(x, WB + 8.6, WZ + 1.2), null, V(1.2, 1.2, 0.6)]);
for (let i = 0; i < 9; i++) { const x = -68 + i * 17 + (rnd() - 0.5) * 4, h = 12 + rnd() * 5; ts.push([unit, V(x, WB + h / 2, WZ + 0.5), null, V(5.5, h, 5.5)]);
  for (const mx of [-2, 0, 2]) ts.push([unit, V(x + mx, WB + h + 0.6, WZ + 3.2), null, V(1.1, 1.2, 0.6)]); }
merged(hs, houseMat); merged(ws, holeMat); merged(ts, goldMat);

/* the gate course the loads build (behind the wagon): two piers and a course that rises with each right load */
const gate = new THREE.Group(); scene.add(gate); gate.position.set(0, 0, -9.5);
const course = []; const COURSE_ROWS = 14;
const courseStone = new THREE.BoxGeometry(1.18, 0.58, 1.3);
function laidRow(r) { const y = 0.3 + r * 0.6, parts = [];
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) parts.push([courseStone, V(side * (3.2 + k * 1.2 + (r % 2 ? 0.6 : 0)), 0, 0)]);
  const row = merged(parts, M.wall, gate); row.position.y = y; return [row]; }
for (let r = 0; r < 4; r++) course.push(laidRow(r));
/* the arch's wooden centering spans the opening: the courses he lays will close over it into the gate */
{ const ce = [], R = 2.5, N = 12; for (let i = 0; i < N; i++) { const a0 = Math.PI * i / N, a1 = Math.PI * (i + 1) / N, am = (a0 + a1) / 2, L = 2 * R * Math.sin(Math.PI / N / 2) + 0.04;
    for (const z of [-0.45, 0.45]) ce.push([new THREE.BoxGeometry(L, 0.16, 0.12), V(Math.cos(am) * R, 4.4 + Math.sin(am) * R, z), E(0, 0, am + Math.PI / 2)]);
    ce.push([new THREE.BoxGeometry(0.1, 0.1, 1.0), V(Math.cos(a0) * R, 4.4 + Math.sin(a0) * R, 0)]); }
  for (const x of [-2.4, 2.4]) ce.push([new THREE.BoxGeometry(0.16, 4.4, 0.16), V(x, 2.2, 0)]);
  ce.push([new THREE.BoxGeometry(5.0, 0.14, 0.14), V(0, 4.4, 0)]); merged(ce, M.wood, gate); }
/* scaffolding: plain poles and planks, lashed with rope */
const sc = []; for (const x of [-7.6, -2.2, 2.2, 7.6]) sc.push([new THREE.BoxGeometry(0.16, 6.2, 0.16), V(x, 3.1, -8.3)]);
for (const y of [2.6, 5.0]) sc.push([new THREE.BoxGeometry(15.6, 0.1, 0.9), V(0, y, -8.3)]);
for (const [x, z] of [[-9.4, -5.4], [-5.8, -5.4], [-9.4, -3.4], [-5.8, -3.4]]) sc.push([new THREE.BoxGeometry(0.12, 3.0, 0.12), V(x, 1.5, z)]);   /* the awning's posts */
/* the dispatch table under it, where he writes the slips: a trestle table, a bench, a ledger, the slip box */
for (const tx of [-8.6, -6.6]) sc.push([new THREE.BoxGeometry(0.1, 0.85, 1.0), V(tx, 0.42, -4.4)]);
sc.push([new THREE.BoxGeometry(2.6, 0.08, 1.2), V(-7.6, 0.88, -4.4)], [new THREE.BoxGeometry(2.2, 0.08, 0.36), V(-7.6, 0.5, -3.5)], [new THREE.BoxGeometry(0.08, 0.5, 0.3), V(-8.5, 0.25, -3.5)], [new THREE.BoxGeometry(0.08, 0.5, 0.3), V(-6.7, 0.25, -3.5)]);
sc.push([new THREE.BoxGeometry(0.5, 0.3, 0.4), V(-6.9, 1.07, -4.6)]);
merged(sc, M.wood);
/* the treadwheel hoist on the right: a great wooden wheel on a frame, a jib and a rope */
const hoist = new THREE.Group(); scene.add(hoist); hoist.position.set(8.4, 0, -7.0); hoist.scale.setScalar(0.8);
const wheel = new THREE.Group(); hoist.add(wheel); wheel.position.set(0, 2.2, 0);
const rim = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.12, 12, 48), M.wood); rim.castShadow = !FLAT; wheel.add(rim);
const rim2 = rim.clone(); rim2.position.z = 0.9; wheel.add(rim2);
const wp = []; for (let i = 0; i < 8; i++) wp.push([new THREE.BoxGeometry(4.0, 0.1, 0.1), V(0, 0, 0.45), E(0, 0, i * Math.PI / 8)]);
for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; wp.push([new THREE.BoxGeometry(0.12, 0.08, 1.0), V(Math.cos(a) * 2.0, Math.sin(a) * 2.0, 0.45), E(0, 0, a)]); }
merged(wp, M.wood, wheel);
[[-1.4, 0.2], [1.4, 0.2], [-1.4, 0.7], [1.4, 0.7]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.4, 0.18), M.wood); l.position.set(x * 0.8, 1.1, z); l.rotation.z = -x * 0.18; l.castShadow = !FLAT; hoist.add(l); });
const jib = new THREE.Mesh(new THREE.BoxGeometry(0.2, 6.4, 0.2), M.wood); jib.position.set(-1.6, 4.6, 0.45); jib.rotation.z = 0.55; jib.castShadow = !FLAT; hoist.add(jib);
const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), M.rope); hoist.add(rope);
const hook = new THREE.Group(); hoist.add(hook);
const hookPlank = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.1, 2.8), M.wood); hookPlank.castShadow = !FLAT; hook.add(hookPlank);
let hookY = 6.8; const JIB_X = -3.3;
function placeHook(y) { hookY = y; hook.position.set(JIB_X, y, 0.45); const top = 7.4; rope.position.set(JIB_X, (top + y) / 2 + 0.05, 0.45); rope.scale.y = Math.max(0.01, top - y); }
placeHook(6.8);
/* a canvas awning over the dispatch table on the left, moving in the breeze */
const awnGeo = new THREE.PlaneGeometry(4.2, 2.2, 16, 8), awn = mesh(awnGeo, M.cloth, -7.6, 3.1, -4.4);
/* the ledger, open on the table */ const ledger = box(0.7, 0.05, 0.5, M.cloth, -7.9, 0.95, -4.3); ledger.rotation.y = 0.2; awn.rotation.x = -Math.PI / 2 + 0.28;
const awnBase = awnGeo.attributes.position.array.slice();
/* drifting clouds */
const clouds = []; const cTex = tex(cloudCanvas());
for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cTex, transparent: true, depthWrite: false, fog: false })); s.position.set(-160 + i * 55 + rnd() * 20, 60 + rnd() * 30, -260 - rnd() * 60); s.scale.set(70 + rnd() * 30, 32 + rnd() * 10, 1); scene.add(s); clouds.push(s); }

/* the three stacks of the yard: slabs (hundreds) on the left, beams (tens) behind, blocks (ones) on the right */
const STACK = { h: new THREE.Vector3(-2.2, 0, -5.2), t: new THREE.Vector3(2.4, 0, -7.0), o: new THREE.Vector3(5.8, 0, 0.4) };   /* clear of the wagon's road in, to the hoist and out */
const L1 = [], L2 = [], L3 = [];
for (let i = 0; i < 9; i++) { const s = Math.floor(i / 3); L1.push([STACK.h.x + (s - 1) * (SLAB + 0.25), U / 2 + (i % 3) * U, STACK.h.z + (s === 1 ? -0.6 : 0), (rnd() - 0.5) * 0.08]); }
for (let i = 0; i < 18; i++) L2.push([STACK.t.x, U / 2 + Math.floor(i / 6) * (U + 0.03), STACK.t.z + (i % 6) * (U + 0.09) - 0.8, (rnd() - 0.5) * 0.03]);
for (let i = 0; i < 40; i++) L3.push([STACK.o.x + (i % 5) * (U + 0.05) - 0.5, U / 2 + Math.floor(i / 20) * (U + 0.01), STACK.o.z + (Math.floor(i / 5) % 4) * (U + 0.05) - 0.4, (rnd() - 0.5) * 0.3]);
instanced(G.slab, M.slab, L1); instanced(G.beam, M.beam, L2); instanced(G.block, M.block, L3);

/* the wagon: a flat bed with low sides, four spoked wheels with iron tyres */
const wagon = new THREE.Group(); scene.add(wagon);
const BED_W = 3.2, BED_D = 3.3, BED_Y = 0.95;
const bed = new THREE.Mesh(new THREE.BoxGeometry(BED_W, 0.16, BED_D), M.wood); bed.position.y = BED_Y; bed.castShadow = bed.receiveShadow = !FLAT; wagon.add(bed);
[[0, BED_D / 2], [0, -BED_D / 2]].forEach(([x, z]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(BED_W, 0.3, 0.08), M.wood); s.position.set(x, BED_Y + 0.22, z); s.castShadow = !FLAT; wagon.add(s); });
[-BED_W / 2, BED_W / 2].forEach((x) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, BED_D), M.wood); s.position.set(x, BED_Y + 0.22, 0); s.castShadow = !FLAT; wagon.add(s); });
const wheels = [];
[[-1.0, 1.75], [1.0, 1.75], [-1.0, -1.75], [1.0, -1.75]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x * 1.25, 0.55, z * 0.95); w.rotation.y = Math.PI / 2;
  const t = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 10, 32), M.iron); w.add(t);
  for (let i = 0; i < 6; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.06, 0.06), M.wood); sp.rotation.z = i * Math.PI / 6; w.add(sp); }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.16, 12), M.iron); hub.rotation.x = Math.PI / 2; w.add(hub);
  w.traverse((m) => { if (m.isMesh) m.castShadow = !FLAT; }); wagon.add(w); wheels.push(w); });
const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 2.2), M.wood); shaft.position.set(0, 0.8, BED_D / 2 + 1.0); shaft.rotation.x = 0.25; wagon.add(shaft);
const load = new THREE.Group(); wagon.add(load);
const FACE = Math.PI / 2;   /* the wagon's shaft points along +x, the way it rolls in; the wheels turn on their axles */
/* where each piece sits on the bed: slabs stack at the back, beams lie across the front, blocks in a tray at the front right */
function seat(kind, i) { const top = BED_Y + 0.08;
  if (kind === 'h') return new THREE.Vector3(-0.2, top + U / 2 + i * U, -0.35);
  if (kind === 't') return new THREE.Vector3(-0.2, top + U / 2 + Math.floor(i / 3) * U, 1.0 + (i % 3) * (U + 0.01));
  return new THREE.Vector3(1.32 + (i % 2) * (U + 0.01) - 0.12, top + U / 2 + Math.floor(i / 6) * U, 0.95 + (Math.floor(i / 2) % 3) * (U + 0.01)); }
const pieces = { h: [], t: [], o: [] };

/* ---------------- sound and voice ---------------- */
const SND = {}; ['game-sfx-stone-1', 'game-sfx-stone-2', 'game-sfx-stone-3', 'game-sfx-rise', 'game-sfx-soft-miss', 'game-sfx-sparkle', 'game-jingle-start'].forEach((n) => { const a = (window.YARD_SOUNDS || {})[n]; if (a) SND[n] = 'data:audio/mpeg;base64,' + a; });
function sfx(n, vol) { if (AUTO && !Q.has('sound')) return; const s = SND[n]; if (!s) return; try { const a = new Audio(s); a.volume = vol == null ? 0.7 : vol; a.play().catch(() => {}); } catch (e) {} }
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function words(n) { const h = Math.floor(n / 100), r = n % 100, out = []; if (h) out.push(ONES[h] + ' hundred'); if (r) out.push(r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + ONES[r % 10] : '')); return out.join(' '); }
function say(text) { log('say', { text }); try { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = 0.95; u.pitch = 1; speechSynthesis.speak(u); } catch (e) {} }

/* ---------------- the controls (button kit: window.TLK) ---------------- */
const ui = document.getElementById('ui'), slip = document.getElementById('slip'), slipN = document.getElementById('slipn'), why = document.getElementById('why');
const ROWS = [['h', 'Slabs', 'hundreds'], ['t', 'Beams', 'tens'], ['o', 'Blocks', 'ones']];
function tally(n) {   /* a count as tally marks (a 5 and then 4, like the design's pegs); 0 is an empty dashed ring; never a numeral */
  const S = '<svg viewBox="0 0 44 40" width="40" height="36" aria-hidden="true">';
  if (!n) return S + '<circle cx="22" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 4"/></svg>';
  const L = (x) => '<path d="M' + x + ' 9V31" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'; let h = '';
  if (n < 5) { for (let i = 0; i < n; i++) h += L(22 - (n - 1) * 2.75 + i * 5.5); return S + h + '</svg>'; }
  for (let i = 0; i < 4; i++) h += L(4 + i * 5.5); h += '<path d="M1.5 27L23.5 13" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
  for (let i = 0; i < n - 5; i++) h += L(29 + i * 4.5); return S + h + '</svg>'; }
function drawUI() {   /* under each place, ten pegs 0-9 marked as tallies (no numerals): one tap sets that place; Check at the end */
  const K = window.TLK; let h = '<div class="rows">';
  ROWS.forEach(([k, name, place]) => { const one = name.toLowerCase();
    h += '<div class="row" data-row="' + k + '"><span class="lab">' + name + '<small>' + place + '</small></span><div class="pegs">';
    for (let i = 0; i <= 9; i++) h += K.tool(tally(i), i + ' ' + (i === 1 ? one.replace(/s$/, '') : one), 'data-k="' + k + '" data-n="' + i + '"');
    h += '</div></div>'; });
  h += '</div><div class="go">' + K.main('Check', 'data-check="1"') + '</div>';
  ui.innerHTML = h; }
drawUI();
function setOpen(on) { ui.classList.toggle('open', on); ui.querySelectorAll('button').forEach((b) => { b.disabled = !on; }); }
function mark() { ui.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(!!cur && Number(b.dataset.n) === cur.n[b.dataset.k]))); }

/* ---------------- one load ---------------- */
let cur = null, busy = false; const anims = [];
function tween(ms, fn, done) { anims.push({ t0: performance.now(), ms: (CALM ? Math.min(ms, 120) : ms) * SLOW, fn, done }); }
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
function setCount(k, n) {
  if (!cur || busy) return; const list = pieces[k]; if (n === list.length) return;
  while (list.length > n) { const m = list.pop(); const from = m.position.clone(); tween(220, (p) => { m.position.lerpVectors(from, new THREE.Vector3(from.x, from.y + 1.2, from.z), p); m.scale.setScalar(Math.max(0.001, 1 - p)); }, () => load.remove(m)); }
  while (list.length < n) { const i = list.length, m = new THREE.Mesh(G[k === 'h' ? 'slab' : k === 't' ? 'beam' : 'block'], k === 'h' ? M.slab : k === 't' ? M.beam : M.block);
    m.castShadow = m.receiveShadow = !FLAT; const to = seat(k, i); wagon.updateMatrixWorld(true); const from = load.worldToLocal(STACK[k].clone().add(new THREE.Vector3(0, 1.4, 0))); m.position.copy(from); load.add(m); list.push(m);
    tween(260 + i * 25, (p) => { const e = ease(p); m.position.lerpVectors(from, to, e); m.position.y += Math.sin(p * Math.PI) * 1.4; }, () => { m.position.copy(to); }); }
  cur.n[k] = n; sfx('game-sfx-stone-' + (1 + (n % 3)), 0.55); mark(); log('peg', { place: k, n });
}
function built() { return cur.n.h * 100 + cur.n.t * 10 + cur.n.o; }
function next() {
  if (!ORDERS.length) return finish();
  const n = ORDERS.shift(); cur = { n: { h: 0, t: 0, o: 0 }, want: n, tries: 0 }; why.classList.remove('on');
  ['h', 't', 'o'].forEach((k) => { pieces[k].forEach((m) => load.remove(m)); pieces[k] = []; }); mark(); setOpen(false);
  const from = new THREE.Vector3(-16, 0, -0.4), to = new THREE.Vector3(0, 0, -0.4); wagon.position.copy(from); wagon.rotation.y = FACE;
  tween(900, (p) => { wagon.position.lerpVectors(from, to, ease(p)); wheels.forEach((w) => { w.rotation.x = -ease(p) * 32; }); });
  slipN.textContent = String(n); slip.classList.add('on'); log('item', { n }); say('Load ' + words(n) + '.');
  cur.shown = performance.now(); setTimeout(() => { if (cur && cur.want === n) { setOpen(true); cur.open = performance.now(); log('open', { n }); if (AUTO) autoplay(); } }, LEAD_MS);
}
const PLACE = { h: ['hundred', 'hundreds'], t: ['ten', 'tens'], o: ['one', 'ones'] };
const by = (k, n) => n + ' ' + PLACE[k][n === 1 ? 0 : 1];   /* "1 hundred", "0 tens", "7 ones" */
function digits(n) { return { h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10 }; }
function glow(k, on) { pieces[k].forEach((m) => { if (on && !m.userData.base) { m.userData.base = m.material; m.material = m.material.clone(); m.material.emissive = new THREE.Color(0xffa23a); m.material.emissiveIntensity = 0.6; }
  if (!on && m.userData.base) { m.material.dispose(); m.material = m.userData.base; m.userData.base = null; } }); }
function check() {
  if (!cur || busy) return; const g = built(), ok = g === cur.want, ms = Math.round(performance.now() - (cur.open || cur.shown)); log('answer', { n: cur.want, g, ok, ms, retry: cur.tries > 0 }); busy = true; setOpen(false);
  if (ok) { ['h', 't', 'o'].forEach((k) => glow(k, false)); why.classList.remove('on'); sfx('game-sfx-sparkle', 0.6); lift(cur.tries === 0, () => { busy = false; next(); }); return; }
  sfx('game-sfx-soft-miss', 0.6); cur.tries++;
  /* WHY, in a picture: the order and his load, place by place; the places that are off glow on the wagon; then he fixes it himself.
     A miss never lays a gate stone, and the same order comes back three loads later (the design: 3 and 8 items later in a round). */
  if (cur.tries === 1) ORDERS.splice(Math.min(3, ORDERS.length), 0, cur.want);
  const want = digits(cur.want), off = ['h', 't', 'o'].filter((k) => want[k] !== cur.n[k]);
  ['h', 't', 'o'].forEach((k) => glow(k, off.indexOf(k) >= 0));
  why.innerHTML = '<div><b>Order</b>' + ['h', 't', 'o'].map((k) => '<span class="' + (off.indexOf(k) >= 0 ? 'off' : '') + '">' + by(k, want[k]) + '</span>').join('') + '</div>'
    + '<div><b>Your load</b>' + ['h', 't', 'o'].map((k) => '<span class="' + (off.indexOf(k) >= 0 ? 'off' : '') + '">' + by(k, cur.n[k]) + '</span>').join('') + '</div>';
  why.classList.add('on');
  say('Your load is ' + words(g || 0) + '. ' + words(cur.want) + ' is ' + by('h', want.h) + ', ' + by('t', want.t) + ' and ' + by('o', want.o) + '.');
  setTimeout(() => { busy = false; setOpen(true); log('open', { n: cur.want, retry: true }); if (AUTO) autoplay(); }, CALM ? 600 : 2600);
}
function finish() {   /* the five orders are out: the gate course stands a little higher, the yard rests */
  log('end'); slip.classList.remove('on'); setOpen(false); ui.style.display = 'none'; sfx('game-jingle-start', 0.5);
  const end = document.getElementById('end'); if (end) { end.innerHTML = '<b>' + (course.length - 4) + ' courses laid on the gate</b>' + window.TLK.main('Load again', 'data-again="1"'); end.classList.add('on'); }
  const p0 = camera.position.clone(); tween(2400, (p) => { camera.position.lerpVectors(p0, new THREE.Vector3(p0.x, p0.y + 1.2, p0.z - 3), ease(p)); camera.lookAt(0, 2.6, -9); });
}
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-again]')) location.reload(); });
function lift(lay, done) {   /* the wagon rolls under the hoist, the treadwheel turns, the load rises and swings over to the gate, where it settles as a new course */
  const a = wagon.position.clone(), b = new THREE.Vector3(5.8, 0, -6.6);
  let top = BED_Y; load.children.forEach((m) => { top = Math.max(top, m.position.y + U / 2); });
  tween(800, (p) => { wagon.position.lerpVectors(a, b, ease(p)); wagon.rotation.y = FACE + 0.35 * ease(p); wheels.forEach((w) => { w.rotation.x = -32 - ease(p) * 10; }); }, () => {
    const HS = hoist.scale.y, hy = (top + 0.12) / HS;   /* the hook in the hoist's own (scaled) units, resting on top of the load */
    tween(350, (p) => placeHook(6.8 + (hy - 6.8) * ease(p)), () => {
      sfx('game-sfx-rise', 0.5); const y0 = load.position.y;
      tween(1100, (p) => { const e = ease(p); load.position.y = y0 + e * 3.4; wheel.rotation.z = -e * Math.PI * 1.5; placeHook(hy + e * 3.4 / HS); }, () => {
        /* swing: the load (and the hook) travel over the gate course and come down onto it */
        wagon.updateMatrixWorld(true); const w0 = new THREE.Vector3(); load.getWorldPosition(w0); scene.attach(load);
        const row = lay && course.length < COURSE_ROWS ? course.length : -1, gy = row >= 0 ? 0.3 + row * 0.6 : 2.4, g1 = new THREE.Vector3(0, gy + 0.2, -9.5);
        tween(900, (p) => { const e = ease(p); load.position.lerpVectors(w0, g1, e); load.position.y += Math.sin(p * Math.PI) * 1.2; load.scale.setScalar(1 - 0.85 * e); }, () => {
          ['h', 't', 'o'].forEach((k) => { pieces[k].forEach((m) => load.remove(m)); pieces[k] = []; }); wagon.add(load); load.position.set(0, 0, 0); load.scale.setScalar(1); load.rotation.set(0, 0, 0);
          if (row >= 0) { const r = laidRow(row); course.push(r); r.forEach((st) => { const y = st.position.y; st.position.y = y + 0.8; st.scale.set(1, 0.4, 1); tween(380, (p) => { st.position.y = y + 0.8 * (1 - ease(p)); st.scale.y = 0.4 + 0.6 * ease(p); }, () => sfx('game-sfx-stone-3', 0.6)); }); }
          tween(500, (p) => placeHook(hy + 3.4 / HS + (6.8 - hy - 3.4 / HS) * p));
          const c = wagon.position.clone(); tween(900, (p) => { wagon.position.lerpVectors(c, new THREE.Vector3(18, 0, -2), ease(p)); wagon.rotation.y = FACE + 0.35 - 0.35 * ease(p); wheels.forEach((w) => { w.rotation.x = -42 - ease(p) * 30; }); }, () => done());
        }); }); }); });
}
ui.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.check) return check(); setCount(b.dataset.k, Number(b.dataset.n)); });
/* a tap on a piece on the wagon takes that piece back */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown', (e) => { if (!cur || busy || !ui.classList.contains('open')) return; ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(load.children, false)[0]; if (!hit) return; const k = ['h', 't', 'o'].find((q) => pieces[q].indexOf(hit.object) >= 0); if (k) setCount(k, cur.n[k] - 1); });
addEventListener('keydown', (e) => { if (!cur || busy || !ui.classList.contains('open')) return; const k = { Digit1: 'h', Digit2: 't', Digit3: 'o', Numpad1: 'h', Numpad2: 't', Numpad3: 'o' }[e.code] || { 1: 'h', 2: 't', 3: 'o' }[e.key];   /* e.code: Shift+1 is "!" in e.key */ if (k) setCount(k, e.shiftKey ? Math.max(0, cur.n[k] - 1) : Math.min(9, cur.n[k] + 1)); if (e.key === 'Backspace') { const last = ['o', 't', 'h'].find((q) => cur.n[q] > 0); if (last) setCount(last, cur.n[last] - 1); } if (e.key === 'Enter') check(); });

/* a made-up boy for the look harness: reads the order and taps the pegs, with one miss on purpose (the second load) */
let autoN = 0;
function autoplay() { const n = cur.want, miss = cur.tries === 0 && autoN++ === 1, d = digits(n); if (miss) [d.t, d.o] = [d.o, d.t];
  ['h', 't', 'o'].forEach((k, i) => setTimeout(() => { const b = ui.querySelector('[data-k="' + k + '"][data-n="' + d[k] + '"]'); if (b) b.click(); }, 600 + i * 600));
  setTimeout(() => { const b = ui.querySelector('[data-check]'); if (b) b.click(); }, 600 + 3 * 600 + 300); }

/* ---------------- frame ---------------- */
function size() { const w = innerWidth, h = innerHeight, tall = h > w; renderer.setSize(w, h); camera.aspect = w / h; camera.fov = tall ? 52 : 40;
  /* the controls sit at the bottom: the picture's centre is lifted into the free part of the screen (a view offset, not a tilt) */
  camera.position.set(tall ? 1.4 : 0, tall ? 6.6 : 4.4, tall ? 21 : 15); camera.lookAt(tall ? 1.4 : 0, tall ? 2.0 : 2.2, tall ? -5 : -7);
  camera.setViewOffset(w, h, 0, Math.round(h * (tall ? 0.12 : 0.05)), w, h); camera.updateProjectionMatrix(); }
addEventListener('resize', size); size();
const t0 = performance.now(); let frames = 0, fpsT = t0; const fps = [];
function frame(now) {
  for (let i = anims.length - 1; i >= 0; i--) { const a = anims[i], p = Math.min(1, (now - a.t0) / a.ms); a.fn(p); if (p >= 1) { anims.splice(i, 1); if (a.done) a.done(); } }
  const t = (now - t0) / 1000;
  if (!CALM) { const pa = awnGeo.attributes.position; for (let i = 0; i < pa.count; i++) { const x = awnBase[i * 3], y = awnBase[i * 3 + 1]; pa.setZ(i, Math.sin(t * 1.6 + x * 1.3 + y * 0.8) * 0.06 * (1 + y)); } pa.needsUpdate = true;
    clouds.forEach((c, i) => { c.position.x += 0.012 * (1 + i % 3); if (c.position.x > 200) c.position.x = -200; }); }
  renderer.render(scene, camera); frames++; if (now - fpsT > 1000) { fps.push(Math.round(frames * 1000 / (now - fpsT))); frames = 0; fpsT = now; }
  requestAnimationFrame(frame); }
requestAnimationFrame(frame);
window.YARD = { log: LOG, dbg: () => { const v = new THREE.Vector3(); load.getWorldPosition(v); return { load: v.toArray().map((x) => +x.toFixed(2)), kids: load.children.length, parent: load.parent === wagon ? 'wagon' : 'scene', wagon: wagon.position.toArray().map((x) => +x.toFixed(2)), hookY }; }, state: () => ({ order: cur && cur.want, built: cur && built(), course: course.length, fps: fps.slice(), calls: renderer.info.render.calls, tris: renderer.info.render.triangles, open: ui.classList.contains('open'), orders: ORDERS.slice() }) };
setTimeout(() => { sfx('game-jingle-start', 0.5); next(); }, 600);
