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
const U = 0.18, SLAB = 10 * U, LEAD_MS = 3000;
/* five orders a visit: three digits, one with a 0 place; the made-up boy (?auto=1) always gets the same five so his pictures compare */
function makeOrders() { if (AUTO) return [352, 407, 861, 239, 574]; const out = [], R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  while (out.length < 5) { let h = R(1, 9), t = R(0, 9), o = R(0, 9); if (out.length === 1) { if (Math.random() < 0.5) t = 0; else o = 0; } if (t === o) continue; const n = h * 100 + t * 10 + o; if (out.indexOf(n) < 0) out.push(n); }
  return out; }
const ORDERS = makeOrders();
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
  for (let i = 0; i < 900; i++) { const px = rnd() * n, py = rnd() * n, r = 1 + rnd() * 2.6; x.fillStyle = `rgba(${rnd() < 0.5 ? '132,104,72' : '226,204,166'},${0.14 + rnd() * 0.2})`; x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill(); }   /* gravel and stone chips */
  return c; }
function ashlarCanvas(n) {   /* coursed walling: two courses of two blocks a tile, the joints staggered, lime mortar; one tile = 2.4 x 1.2 in the world */
  const c = paint(n, STONE, STONE_S, [[3, 0.6], [12, 0.45], [48, 0.3], [n / 2, 0.2]]), x = c.getContext('2d'), h = n / 2, m = Math.max(2, n / 128);
  for (let r = 0; r < 2; r++) { const off = r ? n / 4 : 0; for (let k = -1; k < 2; k++) { const X = off + k * n / 2, Y = r * h;
      const g = x.createLinearGradient(X, Y, X + n / 2, Y + h); g.addColorStop(0, 'rgba(255,246,226,.22)'); g.addColorStop(1, 'rgba(110,76,40,.16)'); x.fillStyle = g; x.fillRect(X, Y, n / 2, h);
      x.fillStyle = 'rgba(238,226,204,.95)'; x.fillRect(X, Y, n / 2, m); x.fillRect(X, Y, m, h);
      x.fillStyle = 'rgba(120,88,52,.35)'; x.fillRect(X + m, Y + h - m * 1.6, n / 2 - m, m * 0.8); } }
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
const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xf0e6d2, 90, 430);
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 600);

const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ map: tex(skyCanvas()), side: THREE.BackSide, fog: false, depthWrite: false }));
scene.add(sky);
scene.add(new THREE.HemisphereLight(0xdcecff, 0xb89870, 0.95));
const sun = new THREE.DirectionalLight(0xfff1d6, 2.3); sun.position.set(26, 34, 14); sun.castShadow = !FLAT;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 5, far: 90 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
scene.add(sun); scene.add(sun.target); sun.target.position.set(0, 0, -3);

const T = { face: tex(stoneFace(512, 1)), slab: tex(stoneFace(1024, 10)), wall: tex(stoneFace(512, 1), [1, 1]), ashlar: tex(ashlarCanvas(512), [1, 1]),
  wood: tex(woodCanvas(256), [1, 1]), ground: tex(groundCanvas(1024), [6, 6]), grass: tex(grassCanvas(512), [20, 20]), cloth: tex(canvasCloth(256), [2, 2]) };
const M = {
  block: new THREE.MeshStandardMaterial({ map: T.face, roughness: 0.92 }),
  slab: new THREE.MeshStandardMaterial({ map: T.slab, roughness: 0.92 }),   /* one material per piece: one draw call (ART-BIBLE rule 10) */
  beam: new THREE.MeshStandardMaterial({ map: T.slab, roughness: 0.92 }),
  wall: new THREE.MeshStandardMaterial({ map: T.wall, roughness: 0.92 }),
  wood: new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.85 }),
  iron: new THREE.MeshStandardMaterial({ color: 0x6a5e54, roughness: 0.6, metalness: 0.25, map: tex(paint(64, [70, 64, 58], [30, 30, 30], [[4, 1]])) }),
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

/* walling cut to size: the ashlar tile (2.4 x 1.2) repeats over each face by its real size, so no wall is a stretched picture */
function walled(w, h, d) { const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, f = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let k = 0; k < 6; k++) for (let v = 0; v < 4; v++) { const i = k * 4 + v; uv.setXY(i, uv.getX(i) * f[k][0] / 2.4, uv.getY(i) * f[k][1] / 1.2); } return g; }
const ASH = new THREE.MeshStandardMaterial({ map: T.ashlar, roughness: 0.94 });

/* the ground: the yard's packed earth, grass beyond */
const ground = mesh(new THREE.PlaneGeometry(60, 60), M.ground, 0, 0, -6, false); ground.rotation.x = -Math.PI / 2;
const far = mesh(new THREE.PlaneGeometry(500, 500), M.grass, 0, -0.02, -60, false); far.rotation.x = -Math.PI / 2;
/* the cobbled road the wagons come in by (from the left) and leave by (to the right, past the hoist) */
function cobbleCanvas(n) { const c = paint(n, [178, 152, 116], [34, 30, 24], [[4, 0.5], [32, 0.3]]), x = c.getContext('2d'), rows = 12;
  for (let r = 0; r < rows; r++) for (let k = 0; k < rows + 1; k++) { const cx = (k + (r % 2) * 0.5) * n / rows, cy = (r + 0.5) * n / rows, rw = n / rows * (0.46 + rnd() * 0.08), rh = n / rows * (0.42 + rnd() * 0.08);
    for (const ox of [0, -n, n]) { const g = x.createRadialGradient(cx + ox - rw * 0.3, cy - rh * 0.4, 1, cx + ox, cy, rw); g.addColorStop(0, 'rgba(222,202,168,.9)'); g.addColorStop(0.75, 'rgba(196,170,132,.9)'); g.addColorStop(1, 'rgba(140,114,82,.6)');
      x.fillStyle = g; x.beginPath(); x.ellipse(cx + ox, cy, rw, rh, 0, 0, Math.PI * 2); x.fill(); } }
  return c; }
const cob = new THREE.MeshStandardMaterial({ map: tex(cobbleCanvas(512), [20, 1]), roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -1 });
const road = mesh(new THREE.PlaneGeometry(48, 2.6), cob, -6, 0.004, -0.4, false); road.rotation.x = -Math.PI / 2;

/* the hills, the new quarter going up (houses with flat roofs, parapets, roof beams, a dome here and there, some half built), the old city's wall beyond */
function hill(x, z, r, h, mat) { const g = new THREE.SphereGeometry(r, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2); const m = mesh(g, mat, x, 0, z, false); m.scale.y = h / r; return m; }
const hillMat = new THREE.MeshStandardMaterial({ map: tex(grassCanvas(512), [6, 3]), roughness: 1 });
hill(-70, -175, 80, 20, hillMat); hill(60, -190, 90, 26, hillMat); hill(0, -235, 110, 34, hillMat);
const holeMat = new THREE.MeshStandardMaterial({ color: 0x5e4129, roughness: 1 });
const goldMat = new THREE.MeshStandardMaterial({ map: T.ashlar, color: 0xf0cf8a, roughness: 0.85 });
const unit = new THREE.BoxGeometry(1, 1, 1), hs = [], ws = [], vs = [], ts = [];
const dome = new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2);
for (let i = 0; i < 24; i++) { const x = -48 + i * 4.2 + rnd() * 1.4, z = -38 - rnd() * 22, w = 2.8 + rnd() * 1.8, d = 2.8; let h = 2.8 + rnd() * 2.4; const half = i % 5 === 1; if (half) h *= 0.6;
  hs.push([walled(w, h, d), V(x, h / 2, z)]);
  if (!half) { hs.push([walled(w + 0.2, 0.3, d + 0.2), V(x, h + 0.15, z)]);   /* parapet */
    for (let b = 0; b < 4; b++) vs.push([unit, V(x - w / 2 + 0.35 + b * (w - 0.7) / 3, h - 0.28, z + d / 2 + 0.12), null, V(0.12, 0.12, 0.3)]);   /* roof beams showing through the wall */
    if (i % 3 === 2) { const w2 = w * 0.55; hs.push([walled(w2, 1.8, d * 0.7), V(x + w * 0.18, h + 0.9, z - 0.3)]); }   /* an upper room */
    if (i % 4 === 0) hs.push([dome, V(x - w * 0.15, h + 0.25, z), null, V(w * 0.28, w * 0.24, w * 0.28)]); }
  else vs.push([unit, V(x + w / 2 + 0.3, h + 0.6, z + d / 2), null, V(0.1, 2.6, 0.1)], [unit, V(x, h + 1.7, z + d / 2 + 0.05), null, V(w + 0.8, 0.08, 0.6)]);   /* a pole and plank where it is still going up */
  for (const wx of [-0.22, 0.22]) { ws.push([unit, V(x + w * wx, h * 0.6, z + d / 2 + 0.01), null, V(0.42, 0.7, 0.04)]); hs.push([walled(0.6, 0.1, 0.16), V(x + w * wx, h * 0.6 - 0.4, z + d / 2 + 0.05)]); }
  if (i % 2 === 0) { ws.push([unit, V(x, 0.62, z + d / 2 + 0.01), null, V(0.7, 1.24, 0.04)]); hs.push([dome, V(x, 1.24, z + d / 2 + 0.02), null, V(0.35, 0.3, 0.02)]); } }
const WZ = -212, WB = 27; ts.push([walled(150, 8, 3), V(0, WB + 4, WZ)]);
for (let x = -74; x <= 74; x += 2.4) ts.push([unit, V(x, WB + 8.6, WZ + 1.2), null, V(1.2, 1.2, 0.6)]);
for (let i = 0; i < 9; i++) { const x = -68 + i * 17 + (rnd() - 0.5) * 4, h = 12 + rnd() * 5; ts.push([walled(5.5, h, 5.5), V(x, WB + h / 2, WZ + 0.5)]);
  for (const mx of [-2, 0, 2]) ts.push([unit, V(x + mx, WB + h + 0.6, WZ + 3.2), null, V(1.1, 1.2, 0.6)]); }
merged(hs, ASH); merged(ws, holeMat); merged(vs, M.wood); merged(ts, goldMat);

/* the gate the loads raise: two piers of cut stone; above the springing the courses step in over the wooden centering until they close */
const gate = new THREE.Group(); scene.add(gate); gate.position.set(0, 0, -9.5);
const course = []; const COURSE_ROWS = 13, AR = 2.2, SPRING = 3.2, CH = 0.45;   /* 13 courses: the 13th is the keystone */
const courseStone = new THREE.BoxGeometry(1.18, CH - 0.02, 1.3);
function rowY(r) { return CH / 2 + r * CH; }
function laidRow(r) { const y = rowY(r), inner = y < SPRING ? AR : Math.sqrt(Math.max(0, AR * AR - (y - SPRING) * (y - SPRING))), parts = [];
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) { const x = inner + 0.6 + k * 1.2 + (r % 2 ? 0.3 : 0); parts.push([courseStone, V(side * x, 0, 0)]); }
  if (inner < 0.75) parts.push([courseStone, V(0, 0, 0)]);   /* the keystone closes the arch */
  const row = merged(parts, M.wall, gate); row.position.y = y; return row; }
for (let r = 0; r < 7; r++) course.push(laidRow(r));
{ const ce = [], N = 14; for (let i = 0; i < N; i++) { const a0 = Math.PI * i / N, am = Math.PI * (i + 0.5) / N, L = 2 * AR * Math.sin(Math.PI / N / 2) + 0.04;
    for (const z of [-0.45, 0.45]) ce.push([new THREE.BoxGeometry(L, 0.16, 0.12), V(Math.cos(am) * (AR - 0.1), SPRING + Math.sin(am) * (AR - 0.1), z), E(0, 0, am + Math.PI / 2)]);
    ce.push([new THREE.BoxGeometry(0.1, 0.1, 1.0), V(Math.cos(a0) * (AR - 0.1), SPRING + Math.sin(a0) * (AR - 0.1), 0)]); }
  for (const x of [-AR + 0.2, AR - 0.2]) ce.push([new THREE.BoxGeometry(0.16, SPRING, 0.16), V(x, SPRING / 2, 0)]);
  ce.push([new THREE.BoxGeometry(AR * 2 - 0.2, 0.14, 0.14), V(0, SPRING, 0)]); merged(ce, M.wood, gate); }
/* scaffolding behind the gate (its planks never cross the arch), the awning's posts, the dispatch table, its bench, the slip box */
const sc = []; for (const x of [-7.8, -3.2, 3.2, 7.8]) sc.push([new THREE.BoxGeometry(0.16, 6.6, 0.16), V(x, 3.3, -10.9)]);
for (const y of [2.6, 5.0]) for (const sx of [-1, 1]) sc.push([new THREE.BoxGeometry(4.8, 0.1, 0.9), V(sx * 5.5, y, -10.9)]);
for (const [x, z] of [[-9.4, -5.4], [-5.8, -5.4], [-9.4, -3.4], [-5.8, -3.4]]) sc.push([new THREE.BoxGeometry(0.12, 3.0, 0.12), V(x, 1.5, z)]);
for (const tx of [-8.6, -6.6]) sc.push([new THREE.BoxGeometry(0.1, 0.85, 1.0), V(tx, 0.42, -4.4)]);
sc.push([new THREE.BoxGeometry(2.6, 0.08, 1.2), V(-7.6, 0.88, -4.4)], [new THREE.BoxGeometry(2.2, 0.08, 0.36), V(-7.6, 0.5, -3.5)], [new THREE.BoxGeometry(0.08, 0.5, 0.3), V(-8.5, 0.25, -3.5)], [new THREE.BoxGeometry(0.08, 0.5, 0.3), V(-6.7, 0.25, -3.5)]);
sc.push([new THREE.BoxGeometry(0.5, 0.3, 0.4), V(-6.9, 1.07, -4.6)]);
/* the treadwheel hoist on the right: a drum on its axle between two A-frames (outside the drum), a mast beside it, and a boom that swings */
const DRUM = V(9.6, 2.0, -6.4), DR = 1.8;
for (const z of [-7.15, -5.65]) { for (const dx of [-1.15, 1.15]) { const L = Math.hypot(dx, DR + 0.1); sc.push([new THREE.BoxGeometry(0.18, L, 0.18), V(DRUM.x + dx / 2, (DR + 0.1) / 2, z), E(0, 0, Math.atan2(dx, DR + 0.1))]); }
  sc.push([new THREE.BoxGeometry(2.6, 0.14, 0.14), V(DRUM.x, 0.5, z)]); }
const MAST = V(7.35, 7.0, -6.4);
sc.push([new THREE.BoxGeometry(0.26, MAST.y, 0.26), V(MAST.x, MAST.y / 2, MAST.z)], [new THREE.BoxGeometry(0.16, 2.6, 0.16), V(MAST.x + 0.75, 1.2, MAST.z), E(0, 0, 0.6)], [new THREE.BoxGeometry(0.16, 2.6, 0.16), V(MAST.x, 1.2, MAST.z + 0.75), E(-0.6, 0, 0)]);
merged(sc, M.wood);
const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.8, 10), M.iron); axle.rotation.x = Math.PI / 2; axle.position.copy(DRUM); scene.add(axle);
const wheel = new THREE.Group(); scene.add(wheel); wheel.position.copy(DRUM);
{ const wp = []; for (const z of [-0.4, 0.4]) wp.push([new THREE.TorusGeometry(DR, 0.1, 10, 48), V(0, 0, z)]);
  for (let i = 0; i < 8; i++) for (const z of [-0.4, 0.4]) wp.push([new THREE.BoxGeometry(DR * 2, 0.09, 0.09), V(0, 0, z), E(0, 0, i * Math.PI / 8)]);
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; wp.push([new THREE.BoxGeometry(0.1, 0.07, 0.9), V(Math.cos(a) * DR, Math.sin(a) * DR, 0), E(0, 0, a)]); }
  merged(wp, M.wood, wheel); }
const boom = new THREE.Group(); scene.add(boom); boom.position.copy(MAST);
const REACH = 4.3, TIP_Y = 1.6;
{ const jl = Math.hypot(REACH, TIP_Y), bp = [[new THREE.BoxGeometry(jl, 0.2, 0.2), V(-REACH / 2, TIP_Y / 2, 0), E(0, 0, -Math.atan2(TIP_Y, REACH))], [new THREE.BoxGeometry(0.3, 0.3, 0.3), V(0, 0, 0)],
    [new THREE.BoxGeometry(Math.hypot(REACH * 0.5, 1.2), 0.12, 0.12), V(-REACH * 0.25, -0.6 + 0.6 + TIP_Y * 0.25 - 0.35, 0), E(0, 0, Math.atan2(1.2 + TIP_Y * 0.5, REACH * 0.5))]];
  merged(bp, M.wood, boom); }
const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 6), M.rope); boom.add(rope);
const hook = new THREE.Group(); boom.add(hook);
const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 8, 16), M.iron); hook.add(ring);
const drumRope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6), M.rope); scene.add(drumRope);
{ const a = V(DRUM.x - 0.2, DRUM.y + 0.3, DRUM.z), b = MAST.clone(); drumRope.position.copy(a).add(b).multiplyScalar(0.5); drumRope.scale.y = a.distanceTo(b); drumRope.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); }
let hookY = 0.9;   /* the hook's height in the boom's frame (the mast top is 0) */
function placeHook(y) { hookY = y; hook.position.set(-REACH, y, 0); rope.position.set(-REACH, (TIP_Y + y) / 2, 0); rope.scale.y = Math.max(0.01, TIP_Y - y); }
placeHook(0.9);
const SLEW = -0.8;   /* the boom's swing from the loading place over the right pier of the gate */
/* the canvas awning over the table, moving in the breeze, and the ledger on it */
const awnGeo = new THREE.PlaneGeometry(4.2, 2.2, 16, 8), awn = mesh(awnGeo, M.cloth, -7.6, 3.1, -4.4); awn.rotation.x = -Math.PI / 2 + 0.28;
const ledger = box(0.7, 0.05, 0.5, M.cloth, -7.9, 0.95, -4.3); ledger.rotation.y = 0.2;
const awnBase = awnGeo.attributes.position.array.slice();
const clouds = []; const cTex = tex(cloudCanvas());
for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cTex, transparent: true, depthWrite: false, fog: false })); s.position.set(-160 + i * 55 + rnd() * 20, 60 + rnd() * 30, -260 - rnd() * 60); s.scale.set(70 + rnd() * 30, 32 + rnd() * 10, 1); scene.add(s); clouds.push(s); }

/* the yard's three stacks: slabs (hundreds) in low stacks of three on the left, beams (tens) behind them, blocks (ones) front right */
const STACK = { h: V(-2.2, 0, -5.2), t: V(-5.2, 0, -7.6), o: V(5.9, 0, 0.6) };
const L1 = [], L2 = [], L3 = [];
for (let i = 0; i < 9; i++) { const s = Math.floor(i / 3); L1.push([STACK.h.x + (s - 1) * (SLAB + 0.25), U / 2 + (i % 3) * U, STACK.h.z + (s === 1 ? -0.5 : 0), (rnd() - 0.5) * 0.08]); }
for (let i = 0; i < 24; i++) L2.push([STACK.t.x, U / 2 + Math.floor(i / 8) * (U + 0.02), STACK.t.z + (i % 8) * (U + 0.06) - 0.8, (rnd() - 0.5) * 0.03]);
for (let i = 0; i < 40; i++) L3.push([STACK.o.x + (i % 5) * (U + 0.04) - 0.4, U / 2 + Math.floor(i / 20) * (U + 0.01), STACK.o.z + (Math.floor(i / 5) % 4) * (U + 0.04) - 0.3, (rnd() - 0.5) * 0.3]);
instanced(G.slab, M.slab, L1); instanced(G.beam, M.beam, L2); instanced(G.block, M.block, L3);

/* the wagons: a flat bed with low sides on four spoked wheels, a pallet on the bed the hoist's sling takes. Two take turns, so the next order rolls in while the hoist works */
const BED_W = 3.2, BED_D = 3.3, BED_Y = 0.95, TOP = BED_Y + 0.14, FACE = Math.PI / 2;   /* FACE: the shaft points the way it rolls (+x) */
function makeWagon() {
  const g = new THREE.Group(), parts = [];
  parts.push([new THREE.BoxGeometry(BED_W, 0.16, BED_D), V(0, BED_Y, 0)]);
  for (const x of [-BED_W / 2, BED_W / 2]) for (const z of [BED_D / 2, -BED_D / 2]) parts.push([new THREE.BoxGeometry(0.09, 0.42, 0.09), V(x * 0.98, BED_Y + 0.25, z * 0.98)]);   /* a dray: a flat bed with corner stakes */
  for (const z of [BED_D / 2, -BED_D / 2]) parts.push([new THREE.BoxGeometry(BED_W, 0.06, 0.06), V(0, BED_Y + 0.42, z * 0.98)]);
  parts.push([new THREE.BoxGeometry(0.1, 0.1, 2.2), V(0, 0.8, BED_D / 2 + 1.0), E(0.25, 0, 0)], [new THREE.BoxGeometry(1.0, 0.08, 0.08), V(0, 0.55, BED_D / 2 + 2.0)]);
  for (const z of [1.66, -1.66]) parts.push([new THREE.BoxGeometry(BED_W + 0.2, 0.1, 0.1), V(0, 0.55, z)]);
  const body = merged(parts, M.wood, g), wheels = [];
  for (const [x, z] of [[-1.3, 1.66], [1.3, 1.66], [-1.3, -1.66], [1.3, -1.66]]) { const w = new THREE.Group(); w.position.set(x, 0.55, z); w.rotation.y = Math.PI / 2;
    const wp = [[new THREE.TorusGeometry(0.5, 0.06, 10, 32), V(0, 0, 0)], [new THREE.CylinderGeometry(0.12, 0.12, 0.16, 12), V(0, 0, 0), E(Math.PI / 2, 0, 0)]];
    for (let i = 0; i < 6; i++) wp.push([new THREE.BoxGeometry(0.96, 0.06, 0.06), V(0, 0, 0), E(0, 0, i * Math.PI / 6)]);
    merged(wp, M.wood, w); const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.035, 8, 32), M.iron); w.add(tyre); g.add(w); wheels.push(w); }
  const load = new THREE.Group(); g.add(load);
  const pallet = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.06, 3.0), M.wood); pallet.position.y = BED_Y + 0.11; pallet.castShadow = pallet.receiveShadow = !FLAT; load.add(pallet);
  scene.add(g); g.visible = false;
  return { g, wheels, load, pallet, pieces: { h: [], t: [], o: [] }, roll: 0 };
}
const WAGONS = [makeWagon(), makeWagon()]; let wagonN = 0;
/* where each place sits on the pallet, side by side and in view: slabs at the back, beams across the middle, blocks along the near side (the side the boy sees) */
function seat(kind, i) {
  if (kind === 'h') return V(0.2, TOP + U / 2 + i * (U + 0.04), -0.6);   /* a little gap: each slab reads as one flat of a hundred */
  if (kind === 't') return V(0.35, TOP + U / 2 + Math.floor(i / 5) * U, 0.55 + (i % 5) * (U + 0.01));
  return V(-1.15 + (i % 2) * (U + 0.02), TOP + U / 2, 0.55 + Math.floor(i / 2) * (U + 0.02)); }
function rollTo(w, to, heading, ms, done) {   /* the wheels turn as far as the wagon goes */
  const a = w.g.position.clone(), h0 = w.g.rotation.y, dist = a.distanceTo(to);
  tween(ms, (p) => { const e = ease(p); w.g.position.lerpVectors(a, to, e); w.g.rotation.y = h0 + (heading - h0) * Math.min(1, e * 1.6); w.wheels.forEach((x) => { x.rotation.x = -(w.roll + dist * e / 0.5); }); },
    () => { w.roll += dist / 0.5; if (done) done(); }); }

/* ---------------- sound and voice ---------------- */
const SND = {}; ['game-sfx-stone-1', 'game-sfx-stone-2', 'game-sfx-stone-3', 'game-sfx-rise', 'game-sfx-soft-miss', 'game-sfx-sparkle', 'game-jingle-start'].forEach((n) => { const a = (window.YARD_SOUNDS || {})[n]; if (a) SND[n] = 'data:audio/mpeg;base64,' + a; });
function sfx(n, vol) { if (AUTO && !Q.has('sound')) return; const s = SND[n]; if (!s) return; try { const a = new Audio(s); a.volume = vol == null ? 0.7 : vol; a.play().catch(() => {}); } catch (e) {} }
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function words(n) { if (!n) return 'zero'; const h = Math.floor(n / 100), r = n % 100, out = []; if (h) out.push(ONES[h] + ' hundred'); if (r) out.push(r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + ONES[r % 10] : '')); return out.join(' '); }
function say(text) { log('say', { text }); try { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = 0.95; u.pitch = 1; speechSynthesis.speak(u); } catch (e) {} }

/* ---------------- the controls (button kit: window.TLK; the pegs are the kit's quiet keys with a tally on them) ---------------- */
const ui = document.getElementById('ui'), slip = document.getElementById('slip'), slipN = document.getElementById('slipn'), why = document.getElementById('why');
const ROWS = [['h', 'Slabs', 'hundreds'], ['t', 'Beams', 'tens'], ['o', 'Blocks', 'ones']];
function tally(n) {   /* a count as tally marks (four strokes and a bar for 5, then up to 4 more); 0 is an empty dashed ring; never a numeral */
  const S = '<svg viewBox="0 0 44 40" class="tally" aria-hidden="true">';
  if (!n) return S + '<circle cx="22" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 4"/></svg>';
  const L = (x) => '<path d="M' + x + ' 8V32" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>'; let h = '';
  if (n < 5) { for (let i = 0; i < n; i++) h += L(22 - (n - 1) * 3 + i * 6); return S + h + '</svg>'; }
  for (let i = 0; i < 4; i++) h += L(3.5 + i * 5.5); h += '<path d="M1 28L23 12" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>';
  for (let i = 0; i < n - 5; i++) h += L(29.5 + i * 4.5); return S + h + '</svg>'; }
function peg(k, i, name) { const one = i === 1 ? name.toLowerCase().replace(/s$/, '') : name.toLowerCase();
  return window.TLK.quiet('', 'data-k="' + k + '" data-n="' + i + '" aria-label="' + i + ' ' + one + '"').replace('</button>', tally(i) + '</button>'); }
function drawUI() {
  let h = '<div class="rows">';
  ROWS.forEach(([k, name, place]) => { h += '<div class="row" data-row="' + k + '"><span class="lab">' + name + '<small>' + place + '</small></span><div class="pegs">';
    for (let i = 0; i <= 9; i++) h += peg(k, i, name); h += '</div></div>'; });
  h += '</div><div class="go">' + window.TLK.main('Check', 'data-check="1"') + '</div>';
  ui.innerHTML = h; ui.querySelectorAll('[title]').forEach((b) => b.removeAttribute('title')); }
drawUI();
function setOpen(on) { ui.classList.toggle('open', on); ui.querySelectorAll('button').forEach((b) => { b.disabled = !on; }); }
function mark() { ui.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(!!cur && Number(b.dataset.n) === cur.n[b.dataset.k]))); }

/* ---------------- one order ---------------- */
let cur = null, busy = false; const anims = [];
function tween(ms, fn, done) { anims.push({ t0: performance.now(), ms: (CALM ? Math.min(ms, 120) : ms) * SLOW, fn, done }); }
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const GEO = { h: G.slab, t: G.beam, o: G.block }, MAT = { h: M.slab, t: M.beam, o: M.block };
function setCount(k, n) {
  if (!cur || busy) return; const w = cur.w, list = w.pieces[k]; n = Math.max(0, Math.min(9, n)); if (n === list.length) return;
  if (cur.help) clearHelp();
  while (list.length > n) { const m = list.pop(); const from = m.position.clone(); tween(220, (p) => { m.position.lerpVectors(from, V(from.x, from.y + 1.0, from.z), p); m.scale.setScalar(Math.max(0.001, 1 - p)); }, () => w.load.remove(m)); }
  while (list.length < n) { const i = list.length, m = new THREE.Mesh(GEO[k], MAT[k]);
    m.castShadow = m.receiveShadow = !FLAT; const to = seat(k, i); w.g.updateMatrixWorld(true); const from = w.load.worldToLocal(STACK[k].clone().add(V(0, 1.2, 0))); m.position.copy(from); w.load.add(m); list.push(m);
    tween(240 + i * 22, (p) => { const e = ease(p); m.position.lerpVectors(from, to, e); m.position.y += Math.sin(p * Math.PI) * 1.2; }, () => { m.position.copy(to); }); }
  cur.n[k] = n; sfx('game-sfx-stone-' + (1 + (n % 3)), 0.55); mark(); log('peg', { place: k, n });
}
function built() { return cur.n.h * 100 + cur.n.t * 10 + cur.n.o; }
const LOADING = V(0, 0, -0.4), HOOKSPOT = V(MAST.x - REACH, 0, MAST.z);
let hoistBusy = false; const hoistQueue = [];
function next() {
  if (!ORDERS.length) { if (!hoistBusy) finish(); else hoistQueue.push(() => finish()); return; }
  const n = ORDERS.shift(), w = WAGONS[wagonN++ % 2];
  ['h', 't', 'o'].forEach((k) => { w.pieces[k].forEach((m) => w.load.remove(m)); w.pieces[k] = []; });
  cur = { n: { h: 0, t: 0, o: 0 }, want: n, tries: 0, w }; why.classList.remove('on'); slip.classList.remove('help'); mark(); setOpen(false);
  w.g.visible = true; w.g.position.set(-16, 0, LOADING.z); w.g.rotation.y = FACE; rollTo(w, LOADING, FACE, 1000);
  slipN.innerHTML = String(n).split('').map((d) => '<span>' + d + '</span>').join(''); slip.classList.add('on'); log('item', { n }); say('Load ' + words(n) + '.');
  cur.shown = performance.now(); setTimeout(() => { if (cur && cur.want === n && !cur.done) { setOpen(true); cur.open = performance.now(); log('open', { n }); if (AUTO) autoplay(); } }, LEAD_MS * Math.min(SLOW, 1.5));
}
const PLACE = { h: ['hundred', 'hundreds'], t: ['ten', 'tens'], o: ['one', 'ones'] };
const by = (k, n) => n + ' ' + PLACE[k][n === 1 ? 0 : 1];
function digits(n) { return { h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10 }; }
const ghostMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false }), edgeMat = new THREE.LineBasicMaterial({ color: 0x7a2600, transparent: true, opacity: 0.95 });
const EDGES = { h: new THREE.EdgesGeometry(G.slab), t: new THREE.EdgesGeometry(G.beam), o: new THREE.EdgesGeometry(G.block) };
const glowMat = {}; ['h', 't', 'o'].forEach((k) => { glowMat[k] = MAT[k].clone(); glowMat[k].color = new THREE.Color(0xffb27a); glowMat[k].emissive = new THREE.Color(0xff5a00); glowMat[k].emissiveIntensity = 0.55; });
function clearHelp() { const w = cur.w; (cur.ghosts || []).forEach((g) => w.load.remove(g)); cur.ghosts = []; ['h', 't', 'o'].forEach((k) => w.pieces[k].forEach((m) => { m.material = MAT[k]; }));
  why.classList.remove('on'); slip.classList.remove('help'); cur.help = false; }
function check() {
  if (!cur || busy) return; const g = built(); if (!g) return;   /* an empty wagon is not an answer */
  const ok = g === cur.want, ms = Math.round(performance.now() - (cur.open || cur.shown)); log('answer', { n: cur.want, g, ok, ms, retry: cur.tries > 0 }); setOpen(false);
  if (ok) { if (cur.help) clearHelp(); sfx('game-sfx-sparkle', 0.6); cur.done = true; const w = cur.w; send(w, true); return; }   /* a load he fixed is laid too; the order still comes back later */
  busy = true; sfx('game-sfx-soft-miss', 0.6); cur.tries++;
  /* WHY, as a picture on his own wagon: the pieces too many glow and the pieces missing stand as pale outlines in their places; the slip names each digit's place.
     A miss lays no stone; he fixes it himself; the same order comes back three loads later. */
  if (cur.tries === 1) ORDERS.splice(Math.min(3, ORDERS.length), 0, cur.want);
  const want = digits(cur.want), w = cur.w; cur.ghosts = []; cur.help = true;
  ['h', 't', 'o'].forEach((k) => { w.pieces[k].forEach((m, i) => { m.material = i >= want[k] ? glowMat[k] : MAT[k]; });
    for (let i = w.pieces[k].length; i < want[k]; i++) { const gm = new THREE.Mesh(GEO[k], ghostMat); gm.add(new THREE.LineSegments(EDGES[k], edgeMat)); gm.position.copy(seat(k, i)); gm.position.y += 0.02; w.load.add(gm); cur.ghosts.push(gm); } });   /* the missing pieces: pale, orange-edged, in their places */
  const off = ['h', 't', 'o'].filter((k) => want[k] !== cur.n[k]);
  why.innerHTML = ['h', 't', 'o'].map((k) => '<span class="' + (off.indexOf(k) >= 0 ? 'off' : '') + '">' + PLACE[k][1] + '</span>').join('');
  why.classList.add('on'); slip.classList.add('help');
  say(words(cur.want) + ' is ' + by('h', want.h) + ', ' + by('t', want.t) + ' and ' + by('o', want.o) + '. Fix the ' + off.map((k) => PLACE[k][1]).join(' and ') + '.');
  setTimeout(() => { busy = false; setOpen(true); log('open', { n: cur.want, retry: true }); if (AUTO) autoplay(); }, (CALM ? 600 : 2400) * SLOW);
}
/* the wagon goes to the hoist; once the sling takes its load it rolls away, and the next order's wagon is already on its way in */
function send(w, lay) {
  const go = () => { hoistBusy = true; const head = Math.atan2(HOOKSPOT.x - w.g.position.x, HOOKSPOT.z - w.g.position.z);
    rollTo(w, HOOKSPOT, head, 900, () => hoist(w, lay)); };
  setTimeout(() => next(), 900 * SLOW);
  if (hoistBusy) hoistQueue.push(go); else go();
}
function hoist(w, lay) {   /* the hook comes down to the sling, the treadwheel turns, the load rises, the boom swings over the gate, the load comes down and is laid as the next course */
  let top = TOP; w.load.children.forEach((m) => { if (m !== w.pallet) top = Math.max(top, m.position.y + U / 2); });
  const ringY = top + 0.7, sling = []; for (const [x, z] of [[-1.4, -1.45], [1.4, -1.45], [-1.4, 1.45], [1.4, 1.45]]) { const a = V(x, BED_Y + 0.12, z), b = V(0, ringY, 0), r = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 5), M.rope);
    r.position.copy(a).add(b).multiplyScalar(0.5); r.scale.y = a.distanceTo(b); r.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); w.load.add(r); sling.push(r); }
  const hy0 = hookY, hyDown = ringY - MAST.y;
  tween(450, (p) => placeHook(hy0 + (hyDown - hy0) * ease(p)), () => {
    hook.attach(w.load); sfx('game-sfx-rise', 0.5);
    const c = w.g.position.clone(); rollTo(w, V(18, 0, 2.5), Math.atan2(18 - c.x, 2.5 - c.z), 1300, () => { w.g.visible = false; });
    const row = lay && course.length < COURSE_ROWS ? course.length : -1, under = rowY(row >= 0 ? row : course.length) - CH / 2;   /* the pier's top as it stands */
    const hySet = under - (BED_Y + 0.08) + ringY - MAST.y + (row >= 0 ? 0 : 0.6);   /* the pallet's underside on the pier's top (a load that lays no stone stops just above it) */
    const hyUp = Math.min(TIP_Y - 0.25, Math.max(hyDown + 1.6, hySet + 0.5));
    tween(1000, (p) => { const e = ease(p); placeHook(hyDown + (hyUp - hyDown) * e); wheel.rotation.z = -e * Math.PI * 1.2; }, () => {
      tween(900, (p) => { boom.rotation.y = SLEW * ease(p); }, () => {
                tween(650, (p) => placeHook(hyUp + (hySet - hyUp) * ease(p)), () => {
          /* laid: the course stones settle out of the load as its pieces go into the wall */
          const fade = []; w.load.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.transparent = true; fade.push(m); } });
          let r = null; if (row >= 0) { r = laidRow(row); course.push(r); r.scale.y = 0.05; }
          sfx('game-sfx-stone-3', 0.6);
          tween(600, (p) => { fade.forEach((m) => { m.material.opacity = 1 - p; }); if (r) r.scale.y = 0.05 + 0.95 * ease(p); }, () => {
            fade.forEach((m) => m.material.dispose()); sling.forEach((s) => w.load.remove(s)); ['h', 't', 'o'].forEach((k) => { w.pieces[k].forEach((m) => w.load.remove(m)); w.pieces[k] = []; });
            w.g.add(w.load); w.load.position.set(0, 0, 0); w.load.rotation.set(0, 0, 0); w.pallet.material = M.wood;
            const hyA = hookY; tween(900, (p) => { const e = ease(p); boom.rotation.y = SLEW * (1 - e); placeHook(hyA + (0.9 - hyA) * e); }, () => {
              hoistBusy = false; const nx = hoistQueue.shift(); if (nx) nx(); }); }); }); }); }); });
}
function finish() {   /* the orders are out: the gate stands higher, the yard rests */
  log('end'); slip.classList.remove('on'); setOpen(false); ui.style.display = 'none'; sfx('game-jingle-start', 0.5);
  if (course.length < COURSE_ROWS) { const r = laidRow(COURSE_ROWS - 1); r.scale.y = 0.05; tween(500, (p) => { r.scale.y = 0.05 + 0.95 * ease(p); }); course.push(r); }   /* the master sets the keystone */
  const end = document.getElementById('end'); if (end) { end.innerHTML = '<b>The gate arch is closed</b>' + window.TLK.main('Load again', 'data-again="1"'); end.classList.add('on'); }
}
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-again]')) location.reload(); });
ui.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.check) return check(); setCount(b.dataset.k, Number(b.dataset.n)); });
/* a tap on a piece on the wagon takes that piece back */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown', (e) => { if (!cur || busy || !ui.classList.contains('open')) return; ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(cur.w.load.children, false)[0]; if (!hit) return; const k = ['h', 't', 'o'].find((q) => cur.w.pieces[q].indexOf(hit.object) >= 0); if (k) setCount(k, cur.n[k] - 1); });
addEventListener('keydown', (e) => { if (!cur || busy || !ui.classList.contains('open')) return; const k = { Digit1: 'h', Digit2: 't', Digit3: 'o', Numpad1: 'h', Numpad2: 't', Numpad3: 'o' }[e.code] || { 1: 'h', 2: 't', 3: 'o' }[e.key];   /* e.code: Shift+1 is "!" in e.key */
  if (k) setCount(k, e.shiftKey ? cur.n[k] - 1 : cur.n[k] + 1);
  if (e.key === 'Backspace') { const last = ['o', 't', 'h'].find((q) => cur.n[q] > 0); if (last) setCount(last, cur.n[last] - 1); }
  if (e.key === 'Enter') check(); });

/* a made-up boy for the look harness: one tap a place, with one miss on purpose (the second order: tens and ones swapped), fixed on the retry */
let autoN = 0;
function autoplay() { const n = cur.want, miss = cur.tries === 0 && autoN++ === 1, d = digits(n); if (miss) [d.t, d.o] = [d.o, d.t];
  ['h', 't', 'o'].forEach((k, i) => setTimeout(() => { const b = ui.querySelector('[data-k="' + k + '"][data-n="' + d[k] + '"]'); if (b && !b.disabled) b.click(); }, (500 + i * 450) * SLOW));
  setTimeout(() => { const b = ui.querySelector('[data-check]'); if (b && !b.disabled) b.click(); }, (500 + 3 * 450 + 250) * SLOW); }

/* ---------------- frame ---------------- */
const CAM = { x: 0 };   /* on a phone the camera follows the work: the wagon, then the hoist and the gate */
function size() { const w = innerWidth, h = innerHeight, tall = h > w; renderer.setSize(w, h); camera.aspect = w / h; camera.fov = tall ? 54 : 40;
  if (tall) { camera.position.set(CAM.x, 7.0, 20); camera.lookAt(CAM.x, 2.2, -5); camera.setViewOffset(w, h, 0, Math.round(h * 0.13), w, h); }
  else { camera.position.set(0.8, 4.6, 14.6); camera.lookAt(1.0, 2.8, -6.5); camera.setViewOffset(w, h, 0, Math.round(h * 0.07), w, h); }
  camera.updateProjectionMatrix(); }
addEventListener('resize', size); size();
let camGoal = 0;
const t0 = performance.now(); let frames = 0, fpsT = t0; const fps = [];
function frame(now) {
  for (let i = anims.length - 1; i >= 0; i--) { const a = anims[i], p = Math.min(1, (now - a.t0) / a.ms); a.fn(p); if (p >= 1) { anims.splice(i, 1); if (a.done) a.done(); } }
  const t = (now - t0) / 1000;
  if (innerHeight > innerWidth) { camGoal = hoistBusy ? 4.2 : 0.4; if (Math.abs(CAM.x - camGoal) > 0.01) { CAM.x += (camGoal - CAM.x) * Math.min(1, 0.05 / SLOW); size(); } }
  ghostMat.opacity = 0.6 + 0.2 * Math.sin(t * 5); edgeMat.opacity = 0.8 + 0.2 * Math.sin(t * 5);
  if (!CALM) { const pa = awnGeo.attributes.position; for (let i = 0; i < pa.count; i++) { const x = awnBase[i * 3], y = awnBase[i * 3 + 1]; pa.setZ(i, Math.sin(t * 1.6 + x * 1.3 + y * 0.8) * 0.06 * (1 + y)); } pa.needsUpdate = true;
    clouds.forEach((c, i) => { c.position.x += 0.012 * (1 + i % 3); if (c.position.x > 200) c.position.x = -200; }); }
  renderer.render(scene, camera); frames++; if (now - fpsT > 1000) { fps.push(Math.round(frames * 1000 / (now - fpsT))); frames = 0; fpsT = now; }
  requestAnimationFrame(frame); }
requestAnimationFrame(frame);
window.YARD = { log: LOG, state: () => ({ order: cur && cur.want, built: cur && built(), course: course.length, fps: fps.slice(), calls: renderer.info.render.calls, tris: renderer.info.render.triangles, open: ui.classList.contains('open'), orders: ORDERS.slice() }) };
setTimeout(() => { sfx('game-jingle-start', 0.5); next(); }, 600);
