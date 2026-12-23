/* v2/app/games/trail/world.js: THE TRAIL of The Trail Riders (2.0, seat G-MOTO), in 3D (three.js, 2.0's own copy in v2/app/lib), seen
   from the side. The rider rolls along a dirt trail over hills; before every jump a wooden gate stands over the trail with the three ramp
   boards (the game puts the boards on the screen, on the gate). He rides the board he picks: the bike takes off from the ramp lip with
   that much speed and flies over the gap. The right answer lands on the landing ramp; a smaller one falls short into the sand pit; a
   bigger one overshoots the landing and skids into the rough. Pines, rocks and far peaks from the shared painted models; the painted
   hills strip all round the horizon; each level its own light; the last level is the red canyon at sunset.
   The world never judges: the game tells it what happened (commit(land, fast)).
   The rider is a painted cut-out from art/ (a stand-in until the trail-bike picture of order MOTO1 arrives).
   Pictures and models named here (so v2/build.js copies them): /pics/game-tex-meadow.webp /pics/game-tex-gravel.webp /pics/game-tex-sand.webp
   /pics/game-tex-planks.webp /pics/game-tex-bark.webp /pics/game-tex-canyon.webp /pics/game-river-pano-day.webp /pics/bake-bike.webp
   /models/game-pine-2.glb /models/game-rock-2.glb /models/game-peak-2.glb
   /models/game-house-2.glb /models/game-shul-2.glb /models/game-crate-chute-2.glb
   MONDAY humor and suspense (seat G-MOTO, session_01CJTs1dWh2xQj9JWjiAMBQE): /pics/game-harbour-gull-up.webp /pics/game-harbour-gull-down.webp
   /pics/game-sky-eagle-1.webp /pics/game-e5-mule.webp (library cut-outs, shared with The Harbour Pilot, The Sky Bridges and The Builders' Yard) */
if (document.fonts && document.fonts.load) document.fonts.load('900 40px Andika');
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
import * as GFX from '../../stage/gfx-kit.js';   /* the shared kit (seat GFX-KIT): adaptive quality, frame meter, pooled effects */

const MOODS = {   /* sky top, horizon, fog, sun colour and strength, hemi light, ground tint, trees, canyon walls */
  R1: { top: 0x3b78c9, hor: 0xd8e8f2, fog: 0xcfe2ea, sun: 0xfff2d8, sunI: 2.4, hemi: 1.1, grass: 0xbfd89a, trees: 1.0, wall: 0 },   /* morning on the meadow */
  R2: { top: 0x2a74c4, hor: 0xcfe9e0, fog: 0xc8e2dc, sun: 0xfff6e0, sunI: 2.5, hemi: 1.1, grass: 0x9fc884, trees: 1.4, wall: 0 },   /* the pine hollow */
  R3: { top: 0x4a6fb0, hor: 0xffdcb4, fog: 0xf0dccb, sun: 0xffcf98, sunI: 2.1, hemi: 0.95, grass: 0xc9cf8a, trees: 0.8, wall: 0 },   /* golden afternoon */
  R4: { top: 0x8a9fc0, hor: 0xf2e2d8, fog: 0xe6dcd6, sun: 0xffe2c4, sunI: 1.9, hemi: 1.0, grass: 0xb8c88e, trees: 0.7, wall: 0.4, creek: 1 },   /* hazy creek: water in every gap */
  /* chapter 2, The High Trail: higher, cooler, fewer trees, rock walls closing in as he climbs to the summit at sunset */
  H1: { top: 0x2f6fc0, hor: 0xdbe9f5, fog: 0xd4e4ef, sun: 0xffffff, sunI: 2.5, hemi: 1.1, grass: 0xa9c58e, trees: 0.6, wall: 0 },
  H2: { top: 0x3a6db8, hor: 0xe4ecf2, fog: 0xdbe3ea, sun: 0xfff4e4, sunI: 2.3, hemi: 1.05, grass: 0xb3c497, trees: 0.4, wall: 0.3 },
  H3: { top: 0x4c6aa6, hor: 0xf1e4d6, fog: 0xe7ddd2, sun: 0xffe0b8, sunI: 2.1, hemi: 1.0, grass: 0xc2c4a0, trees: 0.25, wall: 0.5 },
  H4: { top: 0x2b3a6e, hor: 0xffc890, fog: 0xe8c0a0, sun: 0xffa868, sunI: 1.9, hemi: 0.9, grass: 0xbfb48a, trees: 0.15, wall: 0.7 },
  R5: { top: 0x23305e, hor: 0xffb070, fog: 0xe6a684, sun: 0xff9050, sunI: 1.8, hemi: 0.85, grass: 0xd8a070, trees: 0.2, wall: 1 }    /* the red canyon at sunset */
};
export const SEG = 46, GAP = 8, LIP = 1.5, WAITU = -12, GATEU = -6;   /* one jump every SEG; the bike waits WAITU before the lip; the gate stands at GATEU */
const START = 40;
export const JX = j => START + j * SEG;
function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/* the trail's height at x: rolling bumps, then at each jump the ramp, the pit and the landing */
/* G-MOTO upgrade (MONDAY section 2, "climb"): the whole trail climbs toward the town on the hilltop; every height below rides on rise(x) */
export const CL = 0.05;
const rise = x => CL * Math.max(0, x);
function H(x) { return rise(x) + H0(x); }
function H0(x) {
  const j = Math.round((x - START - 4) / SEG), u = x - JX(j);
  let base = 0.22 * Math.sin(x * 0.31) + 0.14 * Math.sin(x * 0.13 + 1.7);
  base *= 1 - ss(-16, -10, u) * (1 - ss(GAP + 8, GAP + 14, u));   /* flat around every jump */
  if (u >= -3.5 && u <= 0) return base + LIP * ss(-3.5, 0, u);
  if (u > 0 && u < GAP) return -1.7 * Math.sin(Math.PI * u / GAP);
  if (u >= GAP && u <= GAP + 2) return base + 1.1;
  if (u > GAP + 2 && u < GAP + 7) return base + 1.1 * (1 - ss(GAP + 2, GAP + 7, u));
  return base;
}

export async function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const Q = GFX.quality(renderer, { key: 'trail' }), MET = GFX.meter();   /* the world drops resolution on a slow Chromebook; the boards (DOM) never do */
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(46, 1, 0.1, 1600);
  const F = GFX.fx(scene, camera, Q);
  const texL = new THREE.TextureLoader();
  function tex(u, rx, ry) { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (rx) t.repeat.set(rx, ry || rx); return t; }
  const T = { meadow: tex('/pics/game-tex-meadow.webp', 10, 6), gravel: tex('/pics/game-tex-gravel.webp', 12, 1), sand: tex('/pics/game-tex-sand.webp', 2, 1), planks: tex('/pics/game-tex-planks.webp', 1, 2),
    bark: tex('/pics/game-tex-bark.webp', 1, 3), canyon: tex('/pics/game-tex-canyon.webp', 8, 1) };

  /* ---------- sky, the painted hills strip, light, fog ---------- */
  const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0.5, 0.35, -1).normalize() } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1300, 32, 16), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vP; void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); float s = max(dot(vP, sunDir), 0.0); c += glow * pow(s, 24.0) * 0.6; gl_FragColor = vec4(c, 1.0); }' }));
  sky.renderOrder = -10; scene.add(sky);
  const panoT = texL.load('/pics/game-river-pano-day.webp'); panoT.colorSpace = THREE.SRGBColorSpace; panoT.wrapS = THREE.RepeatWrapping; panoT.repeat.set(5, 1);
  const pano = new THREE.Mesh(new THREE.CylinderGeometry(700, 700, 180, 64, 1, true), new THREE.MeshBasicMaterial({ map: panoT, side: THREE.BackSide, transparent: true, fog: false, depthWrite: false }));
  pano.position.y = 60; pano.renderOrder = -9; scene.add(pano);
  const hemi = new THREE.HemisphereLight(0xdfefff, 0x5a6a3a, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(30, 50, 40); scene.add(sun); scene.add(sun.target);
  scene.fog = new THREE.Fog(0xcfe2ea, 60, 420);

  /* ---------- the ground: chunks of one jump each, recycled as he rides ---------- */
  const ZR = [-46, -32, -22, -15, -10, -6.5, -4.2, -3, -2.3, -1.2, 0, 1.2, 2.3, 3, 4.2, 6.5, 9, 13];
  function backHill(x, z) { const d = -z - 3; return rise(x) + 0.2 + d * 0.22 + 1.6 * Math.sin(x * 0.045 + z * 0.09) * ss(0, 14, d) + 0.6 * Math.sin(x * 0.11 - z * 0.2) * ss(2, 10, d); }
  function groundY(x, z) {
    const az = Math.abs(z), h = H(x);
    if (az <= 2.3) return h;
    if (z > 0) return h + (rise(x) - 3.2 - h) * ss(2.3, 6.5, z) - 0.1;   /* in front: down below the trail, so the pit shows */
    return h + (backHill(x, z) - h) * ss(2.3, 5, az);
  }
  const groundMat = new THREE.MeshStandardMaterial({ map: T.meadow, color: 0xbfd89a, roughness: 1 });
  const trailMat = new THREE.MeshStandardMaterial({ map: T.gravel, color: 0xd6c2a0, roughness: 1 });
  const NXS = 92, chunks = [];
  function chunkGeo(nz, zs) { const g = new THREE.BufferGeometry(), pos = new Float32Array((NXS + 1) * nz * 3), uv = new Float32Array((NXS + 1) * nz * 2), idx = [];
    for (let i = 0; i < NXS; i++) for (let k = 0; k < nz - 1; k++) { const a = i * nz + k, b = (i + 1) * nz + k; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.userData.zs = zs; return g; }
  function fill(m, x0, lift, fn) { const g = m.geometry, zs = g.userData.zs, nz = zs.length, p = g.attributes.position.array, uv = g.attributes.uv.array;
    for (let i = 0; i <= NXS; i++) { const x = x0 + i * SEG / NXS; for (let k = 0; k < nz; k++) { const n = i * nz + k; p[n * 3] = x; p[n * 3 + 1] = fn(x, zs[k]) + lift; p[n * 3 + 2] = zs[k]; uv[n * 2] = x / 46 * (lift ? 12 : 10) / 12 * (lift ? 1 : 2.6); uv[n * 2 + 1] = zs[k] / (lift ? 4 : 12); } }
    g.attributes.position.needsUpdate = true; g.attributes.uv.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }
  const TZ = [-2.0, -1, 0, 1, 2.0];
  for (let c = 0; c < 6; c++) {
    const gm = new THREE.Mesh(chunkGeo(ZR.length, ZR), groundMat), tm = new THREE.Mesh(chunkGeo(TZ.length, TZ), trailMat);
    scene.add(gm); scene.add(tm); chunks.push({ gm, tm, k: -999 });
  }
  function placeChunks(bx) { const k0 = Math.floor((bx - 30) / SEG);
    for (let k = k0; k < k0 + 6; k++) { if (chunks.some(c => c.k === k)) continue; const c = chunks.find(c => c.k < k0 || c.k >= k0 + 6); if (!c) break; c.k = k;
      fill(c.gm, k * SEG, 0, groundY); fill(c.tm, k * SEG, 0.04, (x) => H(x)); } }

  /* ---------- the jumps: ramp boards, the landing, the sand in the pit, the gate over the trail (the boards hang on it) ---------- */
  const plankMat = new THREE.MeshStandardMaterial({ map: T.planks, color: 0xd9b98a, roughness: 0.9 }), barkMat = new THREE.MeshStandardMaterial({ map: T.bark, color: 0x9a7a58, roughness: 1 });
  const sandMat = new THREE.MeshStandardMaterial({ map: T.sand, color: 0xead6a6, roughness: 1 });
  function strip(u0, u1, step, w, mat) { const n = Math.max(2, Math.round((u1 - u0) / step)), g = new THREE.PlaneGeometry(1, 1, n, 1); const m = new THREE.Mesh(g, mat); m.userData = { u0, u1, n, w }; return m; }
  function shape(m, X) { const { u0, u1, n, w } = m.userData, p = m.geometry.attributes.position.array;
    for (let i = 0; i <= n; i++) for (let r = 0; r < 2; r++) { const v = r * (n + 1) + i, x = X + u0 + (u1 - u0) * i / n; p[v * 3] = x; p[v * 3 + 1] = H(x) + 0.09; p[v * 3 + 2] = r ? w : -w; }
    m.geometry.attributes.position.needsUpdate = true; m.geometry.computeVertexNormals(); m.geometry.computeBoundingSphere(); }
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x3f8fc4, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.88 });
  /* a family's house: the shared library model game-house-2 (RULES 17: things are real pictures or library models); filled once the
     models load. A delivered box lights it up (code adds only light: a warm glow on its own copy of the materials) */
  function makeHouse() { return { g: new THREE.Group(), mats: [], lit: 0, want: 0 }; }
  const jumps = [];
  for (let s = 0; s < 3; s++) {
    const g = new THREE.Group(), up = strip(-3.5, 0, 0.25, 1.6, plankMat), land = strip(GAP, GAP + 7, 0.3, 1.8, plankMat), pit = strip(0.5, GAP - 0.5, 0.4, 1.9, sandMat);
    [up, land, pit].forEach(m => { m.geometry.rotateX(0); scene.add(m); });
    const gate = new THREE.Group();
    const post = (z) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 3.8, 10), barkMat); p.position.set(0, 1.9, z); gate.add(p); };
    post(-2.6); post(2.6);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 5.8, 10), barkMat); beam.rotation.x = Math.PI / 2; beam.position.set(0, 3.7, 0); gate.add(beam);
    scene.add(gate); g.add(gate);
    /* Coin Creek: water in the gap (R4 only) */
    const water = new THREE.Mesh(new THREE.PlaneGeometry(GAP - 0.6, 4.2), waterMat); water.rotation.x = -Math.PI / 2; water.visible = false; scene.add(water);
    /* a family's house beside every landing: a right jump drops their Shabbos box at the door and the windows light up */
    const house = makeHouse(); scene.add(house.g);
    jumps.push({ up, land, pit, gate, water, house, j: -1 });
  }
  function placeJump(j) { const s = jumps.find(x => x.j === j) || jumps.reduce((a, b) => (a.j < b.j ? a : b)); if (s.j === j) return; s.j = j; const X = JX(j);
    shape(s.up, X); shape(s.land, X); shape(s.pit, X); s.pit.position.y = 0; s.gate.position.set(X + GATEU, H(X + GATEU), 0);
    s.water.visible = !!M.creek || st.canyon; s.water.position.set(X + GAP / 2, rise(X + GAP / 2) - 0.75, 0);
    const hx = X + GAP + 11; s.house.g.position.set(hx, groundY(hx, -6.2) - 0.1, -6.2); s.house.g.rotation.y = 0.12; s.house.lit = s.house.want = 0; glow(s.house, 0); }
  function glow(h, k) { h.mats.forEach(m => { if (m.emissive) { m.emissive.setHex(0xffb24a); m.emissiveIntensity = k * 0.32; } }); }
  const jumpAt = j => jumps.find(x => x.j === j);

  /* ---------- the shared painted models: pines, rocks, far peaks (recycled as he rides) ---------- */
  const gl = new GLTFLoader();
  const loadGLB = u => new Promise(res => gl.load(u, g => res(g.scene), undefined, () => res(null)));
  const [pineS, rockS, peakS, houseS, shulS, crateS] = await Promise.all(['/models/game-pine-2.glb', '/models/game-rock-2.glb', '/models/game-peak-2.glb', '/models/game-house-2.glb', '/models/game-shul-2.glb', '/models/game-crate-chute-2.glb'].map(loadGLB));
  function fit(o, size) { if (!o) return null; const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()), k = size / Math.max(sz.x, sz.y, sz.z, 1e-3); o.scale.multiplyScalar(k); o.updateMatrixWorld(true);
    const b2 = new THREE.Box3().setFromObject(o); o.position.y -= b2.min.y; o.position.x -= (b2.min.x + b2.max.x) / 2; o.position.z -= (b2.min.z + b2.max.z) / 2; const g = new THREE.Group(); g.add(o); return g; }
  function instanced(root, n, size) {
    const parts = []; if (!root) return { set() {}, hide() {}, done() {}, parts };
    const g = fit(root, size); g.updateMatrixWorld(true);
    g.traverse(o => { if (o.isMesh) { const im = new THREE.InstancedMesh(o.geometry, o.material, n); im.frustumCulled = false; scene.add(im); parts.push({ im, local: o.matrixWorld.clone() }); } });
    const tmp = new THREE.Matrix4();
    return { parts, set(i, m4) { parts.forEach(p => { tmp.multiplyMatrices(m4, p.local); p.im.setMatrixAt(i, tmp); }); }, done() { parts.forEach(p => { p.im.instanceMatrix.needsUpdate = true; }); },
      hide(i) { tmp.makeScale(0, 0, 0); parts.forEach(p => p.im.setMatrixAt(i, tmp)); } };
  }
  function fillHouse(h, src, size, own) { if (!src) return; const o = fit(src.clone(true), size); if (own) o.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); h.mats.push(m.material); } }); h.g.add(o); }
  jumps.forEach(s => fillHouse(s.house, houseS, 3.6, true));
  const NP = 90, NR = 40, NK = 8, SPAN = 260;
  const pines = instanced(pineS, NP, 1), rocks = instanced(rockS, NR, 1), peaks = instanced(peakS, NK, 1);
  const deco = [], dr = rnd(77);
  for (let i = 0; i < NP; i++) deco.push({ set: pines, i, x: dr() * SPAN, z: -(5 + dr() * 40), s: 4 + dr() * 5, r: dr() * 6, keep: dr() });
  for (let i = 0; i < NR; i++) { const front = i % 4 === 0; deco.push({ set: rocks, i, x: dr() * SPAN, z: front ? 5 + dr() * 5 : -(3.4 + dr() * 20), s: front ? 0.8 + dr() : 1 + dr() * 2.5, r: dr() * 6, keep: 0, rock: 1 }); }
  for (let i = 0; i < NK; i++) deco.push({ set: peaks, i, x: dr() * SPAN * 2.5, z: -(380 + dr() * 160), s: 120 + dr() * 70, r: dr() * 6, keep: 0, far: 1 });
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  function placeDeco(bx) {
    for (const d of deco) {
      const span = d.far ? SPAN * 2.5 : SPAN; while (d.x < bx - (d.far ? 300 : 40)) d.x += span;
      const show = d.far || d.rock || d.keep < M.trees / 1.4;
      if (!show) { d.set.hide(d.i); continue; }
      const y = d.far ? -30 : groundY(d.x, d.z) - 0.15;
      m4.compose(v3.set(d.x, y, d.z), q4.setFromAxisAngle(s3.set(0, 1, 0), d.r), s3.set(d.s, d.s, d.s)); d.set.set(d.i, m4);
    }
    pines.done(); rocks.done(); peaks.done();
  }
  /* the red canyon (the chapter's last level): a tall painted rock wall behind the trail */
  const wallG = new THREE.PlaneGeometry(SPAN * 1.6, 40, 120, 12), wallMat = new THREE.MeshStandardMaterial({ map: T.canyon, color: 0xd88a60, roughness: 1, transparent: true, opacity: 0 });
  { const p = wallG.attributes.position.array, r = rnd(9); for (let i = 0; i < p.length; i += 3) { const x = p[i], y = p[i + 1]; p[i + 2] = 3 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.19 + y * 0.1) + r() * 0.8; p[i + 1] = y + 4 * Math.sin(x * 0.05); } wallG.computeVertexNormals(); }
  const wall = new THREE.Mesh(wallG, wallMat); wall.position.set(0, 14, -30); scene.add(wall);

  /* ---------- the rider (a painted cut-out from art/), his shadow, dust and sand ---------- */
  const bikeT = texL.load('/pics/bake-bike.webp'); bikeT.colorSpace = THREE.SRGBColorSpace;
  const BH = 2.4, BW = BH * 800 / 600;
  const bike = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({ map: bikeT, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide }));
  bike.geometry.translate(0, BH / 2 - 0.06, 0); bike.renderOrder = 5; bike.position.z = 0.4; scene.add(bike);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.scale.set(1.4, 0.5, 1); scene.add(shadow);
  /* dust, sand and creek water: the kit's one pooled, capped particle system */
  function puff(x, y, n, spread, up, color) { if (still) return; const at = { x, y, z: 0.4 };
    if (color === 0x9fd4f0) F.splash(at, n); else F.dust(at, Math.max(1, Math.round(n * 0.6)), color || 0xd9c49a); }

  /* ---------- the flag (the second job): a post with a board the game labels; he hops to grab it ---------- */
  const flagPost = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 4.2, 8), barkMat); flagPost.visible = false; scene.add(flagPost);

  /* ---------- the town on the hilltop: where the boxes go. It comes nearer with every jump he makes (W.progress) ---------- */
  const town = new THREE.Group(), TZ0 = -78;
  { const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ map: T.meadow, color: 0x9fc07a, roughness: 1 }));   /* a shape under a real-picture texture (RULES 17) */
    hill.scale.set(30, 13, 16); town.add(hill); town.userData.hill = hill;
    [[-14, 1], [-8, 0], [-1.5, 1], [5, 0], [11.5, 1], [-4.5, 0], [8, 0]].forEach(([x, big], i) => {
      const z = 2 + (i % 3) * 2.5, top = 13 * Math.sqrt(Math.max(0, 1 - (x / 30) ** 2 - (z / 16) ** 2)) - 0.5;
      const h = makeHouse(); fillHouse(h, houseS, big ? 6.5 : 5.4); h.g.position.set(x, top, z); h.g.rotation.y = (i % 2 ? 0.3 : -0.25); town.add(h.g); });
    const shul = makeHouse(); fillHouse(shul, shulS, 9); shul.g.position.set(1.5, 12.3, -1); town.add(shul.g);
    town.scale.setScalar(1.25); town.position.z = TZ0; scene.add(town); }
  const tw = { p: 0, show: 0, x: 0 };
  function townFrame(dt) {
    const dz = camera.position.z - TZ0, half = Math.tan(camera.fov * Math.PI / 360) * dz * camera.aspect;
    tw.show += (tw.p - tw.show) * Math.min(1, dt * 1.2);
    const off = half * (1.12 - 0.8 * tw.show) + Math.min(14, half * 0.12);   /* at the start just past the right edge; by the last jump well on the screen */
    town.position.x = camera.position.x + off; town.position.y = rise(town.position.x) - 4;
    town.visible = !M.wall || M.wall < 1;
  }

  /* ---------- bursts: the kit's sparks and fireworks at milestones (fewer in Calm; none with reduced motion) ---------- */
  function burst(x, y, n, power) { if (still) return; const at = { x, y, z: 0 }; if (n > 40) F.fireworks({ x: x + 2, y: y - 2, z: -4 }, 3); else F.sparks(at, n); }

  /* ---------- the delivery: after a clean landing, the box flies from the basket to the family's door; their windows light up ---------- */
  const flyBox = new THREE.Group(); flyBox.visible = false; scene.add(flyBox);   /* the library crate (its chute hidden) */
  if (crateS) { const c = fit(crateS.clone(true), 0.8); c.traverse(o => { if (/chute|cord/i.test(o.name || '')) o.visible = false; }); flyBox.add(c); }
  const dv = { t: -1, a: new THREE.Vector3(), b: new THREE.Vector3(), house: null };
  function deliver() { const s = jumpAt(st.j); if (!s) return; const h = s.house; dv.house = h; dv.t = 0; dv.a.set(st.x, H(st.x) + 1.4, 0.4); dv.b.copy(h.g.position).add(new THREE.Vector3(0, 0.5, 1.6)); flyBox.visible = true; }
  function boxFrame(dt) {
    if (dv.t >= 0) { dv.t += dt / 0.85; const k = Math.min(1, dv.t); flyBox.position.lerpVectors(dv.a, dv.b, k); flyBox.position.y += 3.2 * 4 * k * (1 - k); flyBox.rotation.set(k * 5, k * 3, 0);
      if (k >= 1) { dv.t = -1; flyBox.visible = false; dv.house.want = 1; puff(dv.b.x, dv.b.y, 8, 1.5, 1.5); burst(dv.b.x, dv.b.y + 1.5, 18, 3.2); if (cb.delivered) cb.delivered(); } }
    jumps.forEach(s => { const h = s.house; if (h.lit !== h.want) { h.lit += Math.sign(h.want - h.lit) * Math.min(Math.abs(h.want - h.lit), dt * 2); glow(h, h.lit); } });
  }

  /* ---------- MONDAY (humor, danger, suspense): the top box on the basket. It wobbles as he rides (more while the bike creeps under
     pressure), shakes on a landing, and on a miss it tumbles out, bounces and hops back into the basket: a harmless tumble. ---------- */
  const BASKET = new THREE.Vector3(0.95, 1.9, 0.06), cargo = new THREE.Group();
  if (crateS) { const c = fit(crateS.clone(true), 0.6); c.traverse(o => { if (/chute|cord/i.test(o.name || '')) o.visible = false; }); c.position.y -= 0.02; cargo.add(c); }
  const wob = { a: 0, out: null, back: null };
  function cargoAttach() { if (cargo.parent) cargo.parent.remove(cargo); bike.add(cargo); cargo.position.copy(BASKET); cargo.rotation.set(0, 0, 0); wob.out = wob.back = null; }
  function cargoTumble(land) { if (still || !crateS) return; const p = cargo.getWorldPosition(new THREE.Vector3()); bike.remove(cargo); scene.add(cargo); cargo.position.copy(p);
    wob.out = { vx: land === 'over' ? 4.2 : 1.6, vy: 5.5, spin: land === 'over' ? -9 : 7, rest: false }; }
  function cargoBack() { if (!wob.out) return; wob.out = null; wob.back = { t: 0, a: cargo.position.clone(), r: cargo.rotation.z }; }
  const tmpV = new THREE.Vector3();
  function cargoFrame(dt) {
    if (wob.out) { const o = wob.out; if (!o.rest) { o.vy -= 18 * dt; cargo.position.x += o.vx * dt; cargo.position.y += o.vy * dt; cargo.rotation.z += o.spin * dt;
        const g = (M.creek || st.canyon) && H(cargo.position.x) < rise(cargo.position.x) - 0.6 ? rise(cargo.position.x) - 0.7 : H(cargo.position.x) + 0.28;
        if (cargo.position.y < g && o.vy < 0) { cargo.position.y = g; o.vy = -o.vy * 0.38; o.vx *= 0.5; o.spin *= 0.45; puff(cargo.position.x, g, 6, 1, 1.2, g < H(cargo.position.x) ? 0x9fd4f0 : 0xd9c49a);
          if (Math.abs(o.vy) < 1.2) { o.rest = true; cargo.rotation.z = Math.round(cargo.rotation.z / (Math.PI / 2)) * (Math.PI / 2); } } } return; }
    if (wob.back) { const b = wob.back; b.t += dt / 0.55; const k = Math.min(1, b.t); bike.localToWorld(tmpV.copy(BASKET)); cargo.position.lerpVectors(b.a, tmpV, k); cargo.position.y += 2.2 * 4 * k * (1 - k); cargo.rotation.z = b.r * (1 - k);
      if (k >= 1) { cargoAttach(); wob.a = 0.3; } return; }
    const base = st.mode === 'wait' ? 0.03 + st.creep * 0.09 : st.air ? 0.1 : st.mode === 'brake' ? 0.14 : 0.02;
    wob.a *= Math.exp(-dt * 2.2); const a = still ? 0 : Math.min(0.45, wob.a + base);
    cargo.rotation.z = a * Math.sin(st.t * 11); cargo.position.x = BASKET.x + a * 0.25 * Math.sin(st.t * 7); cargo.position.y = BASKET.y + Math.abs(a) * 0.15 * Math.abs(Math.sin(st.t * 11));
  }

  /* ---------- MONDAY: one surprise per level, between jumps (never while he is working out a jump); the game asks for it after a right
     landing and waits for it to end. A gull wants a ride; an eagle swoops over; a mule stands on the trail; rocks roll across (the bike
     stops and waits: danger that suits his age); the creek splashes the box. Library cut-outs and models only. ---------- */
  function cut(url, w, h, frames) { const t = texL.load(url); t.colorSpace = THREE.SRGBColorSpace; if (frames > 1) t.repeat.set(1 / frames, 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.08, side: THREE.DoubleSide, depthWrite: false }));
    m.visible = false; m.renderOrder = 6; scene.add(m); return { m, t }; }
  const GULL = [cut('/pics/game-harbour-gull-up.webp', 1.5, 1.5), cut('/pics/game-harbour-gull-down.webp', 1.5, 1.5)];
  const EAGLE = cut('/pics/game-sky-eagle-1.webp', 4.6, 4.6, 2), MULE = cut('/pics/game-e5-mule.webp', 3.4, 3.14);
  const ROCKS = []; for (let i = 0; i < 4; i++) { const r = rockS ? fit(rockS.clone(true), 0.9 + i * 0.25) : null; if (r) { r.visible = false; scene.add(r); ROCKS.push(r); } }
  const sp = { kind: null, t: 0, done: null, x: 0 };
  function surprise(kind, done) {
    if (still || sp.kind) { if (done) setTimeout(done, 300); return; }
    sp.kind = kind; sp.t = 0; sp.done = done; sp.x = st.x;
    if (kind === 'mule' || kind === 'rocks') { st.mode = 'brake'; st.brakeAt = st.x + (kind === 'mule' ? 4.5 : 5); }
    if (kind === 'mule') { MULE.m.visible = true; MULE.m.scale.x = -1; MULE.m.position.set(st.x + 8.5, H(st.x + 8.5) + 1.5, 0.1); }
    if (kind === 'rocks') ROCKS.forEach((r, i) => { r.visible = true; r.userData = { x: st.x + 8 + i * 1.3, z: -14 - i * 2.5, vy: 0, y: 0, d: 0.35 * i }; });
    if (kind === 'splash') { puff(st.x + 0.9, H(st.x) + 1.8, 40, 4, 5, 0x9fd4f0); wob.a = 0.45; }
  }
  function surpriseEnd() { const d = sp.done; sp.kind = null; sp.done = null; GULL.forEach(g => { g.m.visible = false; }); EAGLE.m.visible = false; MULE.m.visible = false; ROCKS.forEach(r => { r.visible = false; });
    if (st.mode === 'brake') { st.mode = 'roll'; st.speed = 1.5; } if (d) d(); }
  function surpriseFrame(dt) {
    if (!sp.kind) return; sp.t += dt; const t = sp.t, bx = st.x, by = H(st.x);
    if (sp.kind === 'gull') {   /* swoops in, sits on the top box for a moment, then off it goes */
      const f = Math.floor(t * 7) % 2, g = GULL[f], o = GULL[1 - f]; o.m.visible = false; g.m.visible = true;
      bike.localToWorld(tmpV.copy(BASKET)); tmpV.y += 0.55;
      if (t < 1.3) { const k = t / 1.3; g.m.position.set(tmpV.x + 12 * (1 - k), tmpV.y + 7 * (1 - k) * (1 - k), 0.5); g.m.scale.x = -1; }
      else if (t < 3.2) { GULL[1].m.visible = false; GULL[0].m.visible = false; const s = GULL[t % 0.6 < 0.45 ? 1 : 0]; s.m.visible = true; s.m.position.set(tmpV.x, tmpV.y, 0.5); s.m.scale.x = -1; wob.a = Math.max(wob.a, 0.12); }
      else { const k = (t - 3.2) / 1.2; g.m.position.set(tmpV.x + 9 * k, tmpV.y + 6 * k, 0.5); g.m.scale.x = 1; if (k >= 1) surpriseEnd(); }
      return; }
    if (sp.kind === 'eagle') {   /* glides low over the rider from the right, its two frames in turn */
      const k = t / 2.6; EAGLE.m.visible = true; EAGLE.t.offset.x = Math.floor(t * 3) % 2 ? 0.5 : 0; EAGLE.m.scale.x = -1;
      EAGLE.m.position.set(bx + 16 - 30 * k, by + 4.2 + 3 * Math.abs(k - 0.5) * 2, -1.5); if (k >= 1) surpriseEnd(); return; }
    if (sp.kind === 'mule') {   /* stands on the trail; after a moment it walks off it, toward the hills */
      const m = MULE.m; if (t > 1.8) { const k = Math.min(1, (t - 1.8) / 1.6); m.position.z = 0.1 - 7 * k; m.position.x = sp.x + 8.5 + 1.5 * k; m.position.y = groundY(m.position.x, m.position.z) + 1.5 + Math.abs(Math.sin(t * 9)) * 0.12; if (k >= 1) surpriseEnd(); }
      return; }
    if (sp.kind === 'rocks') {   /* they roll down the hill behind and across the trail ahead of him; he waits; then the way is clear */
      let all = true; ROCKS.forEach(r => { const u = r.userData; if (t < u.d) { all = false; return; } u.z += 9 * dt; r.position.set(u.x, 0, u.z); u.vy -= 20 * dt; u.y += u.vy * dt;
        const g = groundY(u.x, u.z) + 0.35; if (u.y < g) { u.y = g; u.vy = Math.abs(u.vy) * 0.45 + 2.2; if (u.z > -3 && u.z < 3) puff(u.x, g, 5, 1.2, 1.2, 0xc9b38a); } r.position.y = u.y; r.rotation.x += 6 * dt;
        if (u.z < 9) all = false; });
      if (t > 0.5 && t < 1.8 && !still) st.kick = Math.max(st.kick || 0, 0.12);
      if (all || t > 4) surpriseEnd(); return; }
    if (sp.kind === 'splash') { if (t > 1.4) surpriseEnd(); }
  }

  /* ---------- MONDAY: the last crossing before Shabbos. The big jumps at the end of each level cross the river (water in the gap) and the
     sky goes on toward sunset with each big jump (dusk 0 to 1): suspense without a clock while he thinks ---------- */
  const DUSK = { top: new THREE.Color(0x1d2550), hor: new THREE.Color(0xff9a5a), sun: new THREE.Color(0xff8a48), fog: new THREE.Color(0xdc9e7e) };
  const dk = { want: 0, now: 0 }, cA = new THREE.Color(), cB = new THREE.Color();
  function duskFrame(dt) { if (Math.abs(dk.want - dk.now) < 0.002) return; dk.now += (dk.want - dk.now) * Math.min(1, dt * 1.5); const k = dk.now * 0.85;
    skyU.top.value.copy(cA.set(M.top).lerp(DUSK.top, k)); skyU.hor.value.copy(cA.set(M.hor).lerp(DUSK.hor, k)); skyU.glow.value.copy(cA.set(M.sun).lerp(DUSK.sun, k));
    scene.fog.color.copy(cA.set(M.fog).lerp(DUSK.fog, k)); sun.color.copy(cB.set(M.sun).lerp(DUSK.sun, k)); sun.intensity = M.sunI * (1 - 0.3 * k); hemi.intensity = M.hemi * (1 - 0.25 * k); }

  /* ---------- state ---------- */
  let M = MOODS.R1, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st = { x: 0, y: 0, vy: 0, air: false, speed: 7, base: 7, ride: false, paused: false, mode: 'idle', j: -1, target: 0, fly: null, land: null, tilt: 0, crash: 0, hopY: 0, hopV: 0, flag: null, canyon: false, t: 0, creep: 0 };
  const cb = { near: null, landed: null, flag: null, delivered: null };
  function setMood(id) { M = MOODS[id] || MOODS.R1; dk.want = dk.now = 0; skyU.top.value.set(M.top); skyU.hor.value.set(M.hor); skyU.glow.value.set(M.sun); scene.fog.color.set(M.fog);
    sun.color.set(M.sun); sun.intensity = M.sunI; hemi.intensity = M.hemi; groundMat.color.set(M.grass); wallMat.opacity = M.wall; wall.visible = M.wall > 0; pano.visible = M.wall < 1; jumps.forEach(j => { j.water.visible = !!M.creek || st.canyon; }); placeDeco(st.x); }

  /* ---------- the camera: from the side, a little above; wide enough to see the gate, the ramp and the gap ---------- */
  let narrow = false;
  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); F.viewHeight(h); camera.aspect = w / h; narrow = w / h < 0.9; camera.fov = narrow ? 58 : 44; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize);
  const cam = { x: 0, y: 3, look: new THREE.Vector3() };
  function camGoal() { const X = st.j >= 0 ? JX(st.j) : st.x + 12;
    let fx; if (st.mode === 'wait' || st.mode === 'ride') fx = narrow ? Math.min(st.x + 3.2, X + GATEU) : Math.min(st.x + 9, X - 3); else if (st.mode === 'brake') fx = st.x + (narrow ? 4.5 : 6);   /* MONDAY: he sees what stopped him */
    else fx = st.x + (narrow ? 2.5 : 5);
    return fx; }

  /* ---------- the loop ---------- */
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; st.t += dt; MET.tick(now);
    if (st.stop > 0) st.stop -= dt; else if (!st.paused) step(dt);
    if (st.kick > 0) st.kick = Math.max(0, st.kick - dt * 1.4);
    /* bike on screen */
    const gy = H(st.x), y = st.air ? st.y : gy + st.hopY;
    bike.position.set(st.x, y, 0.4);
    const slope = Math.atan2(H(st.x + 0.6) - H(st.x - 0.6), 1.2);
    const want = st.air ? (st.fly ? st.fly.pitch : 0) : st.crash > 0 ? Math.sin(st.t * 18) * 0.25 * st.crash : slope;
    st.tilt += (want - st.tilt) * Math.min(1, dt * 8); bike.rotation.z = st.tilt;
    if (!st.air && st.ride && !st.paused && st.speed > 0.5 && Math.random() < 0.5) puff(st.x - 1.1, gy + 0.1, 1, 0.6, 0.8, M.wall ? 0xd89a70 : 0xd9c49a);
    shadow.position.set(st.x, Math.max(gy, H(st.x)) + 0.06, 0.4); const above = Math.max(0, y - gy); shadow.scale.set(1.4 / (1 + above * 0.25), 0.5 / (1 + above * 0.25), 1); shadow.material.opacity = 0.25 / (1 + above * 0.4);
    /* camera */
    const fx = camGoal(), dist = narrow ? 17 : 21, cy = Math.max(H(fx), rise(fx)) + (narrow ? 4.2 : 3.6);
    cam.x += (fx - cam.x) * Math.min(1, dt * 3.2); cam.y += (cy - cam.y) * Math.min(1, dt * 2.5);
    camera.position.set(cam.x, cam.y + 1.6 - (st.kick || 0) * Math.sin(st.t * 40) * 0.6, dist); cam.look.set(cam.x, cam.y - (narrow ? 0.4 : 0.6), 0); camera.lookAt(cam.look);
    sky.position.copy(camera.position); pano.position.x = camera.position.x; pano.position.z = camera.position.z; pano.position.y = camera.position.y + 56;
    sun.position.set(camera.position.x + 30, 50, 40); sun.target.position.set(camera.position.x, 0, 0);
    if (wall.visible) { wall.position.x = cam.x; wall.position.y = 14 + rise(cam.x); }
    townFrame(dt);
    F.tick(dt); boxFrame(dt); cargoFrame(dt); surpriseFrame(dt); duskFrame(dt); Q.tick(dt);
    placeChunks(st.x);
    if (Math.floor(st.t * 4) !== Math.floor((st.t - dt) * 4)) placeDeco(st.x);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  function step(dt) {
    const X = st.j >= 0 ? JX(st.j) : 1e9;
    if (st.crash > 0) st.crash = Math.max(0, st.crash - dt * 0.8);
    /* the hop (the second job) */
    if (st.hopV || st.hopY > 0) { st.hopV -= 22 * dt; st.hopY += st.hopV * dt; if (st.hopY <= 0) { st.hopY = 0; st.hopV = 0; } }
    if (st.flag && !st.flag.done && st.x > st.flag.x - 0.6) { st.flag.done = true; const hit = st.hopY > 0.6; if (cb.flag) cb.flag(hit, st.flag.good, st.flag.label); }
    if (st.flag && st.x > st.flag.x + 12) { st.flag = null; flagPost.visible = false; }
    if (st.mode === 'ride') {   /* ride to the waiting place before the gate */
      const wx = X + WAITU; st.speed += (st.base - st.speed) * Math.min(1, dt * 2);
      const left = wx - st.x; if (left < 6) st.speed = Math.max(1.2, Math.min(st.speed, left * 1.3));
      st.x += st.speed * dt;
      if (st.x >= wx - 0.05) { st.x = Math.max(st.x, wx); st.mode = 'wait'; st.speed = 0; if (cb.near) cb.near(); }
      return;
    }
    if (st.mode === 'wait') {   /* waiting for his board; under pressure the bike creeps on (never past the ramp foot) */
      if (st.creep > 0 && st.x < X - 4.5) st.x += st.creep * dt; return; }
    if (st.mode === 'go') {   /* off to the lip with the speed he chose */
      st.speed = Math.min(st.speed + 22 * dt, 14); st.x += st.speed * dt;
      if (st.x >= X) launch(X); return; }
    if (st.mode === 'air') {
      const f = st.fly; f.t += dt; const k = Math.min(1, f.t / f.dur);
      st.x = f.x0 + (f.x1 - f.x0) * k; st.y = f.y0 + (f.y1 - f.y0) * k + f.arc * 4 * k * (1 - k);
      f.pitch = 0.35 - 0.7 * k;
      if (k >= 1) touch(f); return; }
    if (st.mode === 'stuck') return;
    if (st.mode === 'brake') { const left = st.brakeAt - st.x; st.speed = Math.max(0, Math.min(st.speed, left * 1.6)); st.x += st.speed * dt; return; }   /* MONDAY: stop for the surprise */
    if (st.mode === 'roll') {   /* rolling on after a jump, toward the next gate when the game says so */
      st.speed += (st.base * 0.8 - st.speed) * Math.min(1, dt * 1.5); st.x += st.speed * dt; return; }
  }
  function launch(X) {
    const land = st.land, x1 = land === 'ok' ? X + GAP + 1.4 : land === 'short' ? X + GAP * 0.52 : X + GAP + 10.5;
    const y1 = H(x1) + 0.02, dur = land === 'over' ? 1.25 : land === 'short' ? 0.75 : 1.0, arc = land === 'over' ? 4.2 : land === 'short' ? 1.6 : 3.0;
    st.mode = 'air'; st.air = true; st.fly = { t: 0, dur, x0: X, y0: H(X) + 0.02, x1, y1, arc, pitch: 0.35, land };
    puff(X, H(X), 10, 2, 2);
  }
  function touch(f) {
    st.air = false; st.fly = null; st.x = f.x1;
    if (f.land === 'ok') { puff(st.x, H(st.x), 26, 4, 3); st.mode = 'roll'; st.speed = st.base; if (!still) { st.stop = 0.09; st.kick = 0.35; } wob.a = 0.35; }   /* review 1 (feel): a hit-stop and a camera kick on a clean landing */
    else if (f.land === 'short') { cargoTumble('short'); if (M.creek || st.canyon) { st.x = Math.min(st.x, JX(st.j) + GAP * 0.5); puff(st.x, rise(st.x) - 0.6, 40, 5, 5, 0x9fd4f0); } else puff(st.x, H(st.x), 34, 4, 4, 0xead6a6); st.mode = 'stuck'; st.speed = 0; st.crash = 1; }
    else { cargoTumble('over'); puff(st.x, H(st.x), 30, 5, 3, 0x9a8a60); st.mode = 'stuck'; st.speed = 0; st.crash = 1; }
    if (cb.landed) cb.landed(f.land === 'ok', f.land);
  }

  cargoAttach();
  resize(); setMood('R1'); placeChunks(0); placeDeco(0); requestAnimationFrame(frame);

  const proj = new THREE.Vector3();
  function screenOf(x, y, z) { proj.set(x, y, z || 0).project(camera); const r = canvas.getBoundingClientRect(); return { x: r.left + (proj.x + 1) / 2 * r.width, y: r.top + (1 - proj.y) / 2 * r.height }; }
  return {
    setMood, resize,
    /* a new run: the bike at the start, jump 0 ahead */
    begin() { if (sp.kind) { sp.done = null; surpriseEnd(); } cargoAttach(); dk.want = dk.now = 0; tw.p = tw.show = 0; dv.t = -1; flyBox.visible = false; st.x = 0; st.j = -1; st.mode = 'idle'; st.air = false; st.speed = 0; st.crash = 0; st.flag = null; flagPost.visible = false; jumps.forEach(s => { s.j = -1; }); chunks.forEach(c => { c.k = -999; }); placeChunks(0); placeDeco(0); cam.x = 8; },
    /* the next jump: lay it out and ride to its gate; onNear when the bike waits there */
    approach() { st.j = st.j < 0 ? 0 : Math.max(st.j + 1, Math.ceil((st.x - START + 14) / SEG)); placeJump(st.j); placeJump(st.j + 1); st.mode = 'ride'; st.ride = true; if (st.speed < 2) st.speed = 2; return st.j; },
    /* his board: off the lip with that answer's speed */
    commit(land) { st.land = land; st.mode = 'go'; st.creep = 0; },
    /* after a miss: the bike is pulled out and set back on the trail past the jump */
    free() { if (st.mode !== 'stuck') return; cargoBack(); const X = JX(st.j); st.x = Math.max(st.x, X + GAP + 4); st.crash = 0; st.mode = 'roll'; st.speed = 2; puff(st.x, H(st.x), 8, 2, 2); },
    ride(on) { st.ride = !!on; if (!on && st.mode === 'roll') st.speed = 0; },
    speed(s) { st.base = s; }, creep(s) { st.creep = s; },
    pause(p) { st.paused = !!p; }, isPaused: () => st.paused,
    canyon(on) { st.canyon = !!on; jumps.forEach(j => { j.water.visible = !!M.creek || st.canyon; }); if (!on) dk.want = 0; },
    /* MONDAY: the sky toward sunset over the big jumps (0 to 1), a surprise between jumps (done when it ends), what is happening now */
    dusk(k) { dk.want = Math.max(0, Math.min(1, k)); }, surprise, busy: () => !!sp.kind || !!wob.back,
    /* the gate's beam on the screen: the game hangs the three boards there */
    gateScreen() { if (st.j < 0) return null; const X = JX(st.j) + GATEU, y = H(X) + 3.7; return { l: screenOf(X - 2.9, y, 0), r: screenOf(X + 2.9, y, 0), c: screenOf(X, y, 0) }; },
    bikeScreen() { return screenOf(st.x, (st.air ? st.y : H(st.x)) + 1.2, 0.4); },
    /* the flag: on the flat after this jump; onFlag(hit, good, label) as he passes it */
    flag(label, good) { const x = st.x + 14; if (st.j >= 0 && x > JX(st.j + 1) + WAITU - 6) return false; st.flag = { x, label, good, done: false }; flagPost.position.set(x, H(x) + 2.1, 0.2); flagPost.visible = true; return true; },
    flagScreen() { return st.flag && !st.flag.done ? screenOf(st.flag.x, H(st.flag.x) + 4.0, 0.2) : null; },
    hop() { if (st.air || st.hopY > 0 || st.mode === 'stuck') return false; st.hopV = 8.5; puff(st.x - 0.6, H(st.x), 6, 1, 1.5); return true; },
    mode: () => st.mode, x: () => st.x,
    /* frame timing for the tests and the Chromebook log (fps, slow frames, idle gaps) and the quality level 2/1/0 */
    meter: () => Object.assign(MET.report(), { q: Q.q }),
    /* how far along the run he is (0 to 1): the town on the hilltop comes nearer */
    progress(p) { tw.p = Math.max(0, Math.min(1, p)); }, resetTown() { tw.p = tw.show = 0; },
    /* a milestone (3, 6, 10 in a row, the big jumps made): sparks over the bike */
    burst(n) { burst(st.x + 1, (st.air ? st.y : H(st.x)) + 3.2, n || 30, n > 40 ? 6 : 4.5); },
    /* the game says when this landing brings a family its box (not on the extra practice jumps) */
    deliver() { setTimeout(deliver, 250); },
    onDelivered(f) { cb.delivered = f; },
    onNear(f) { cb.near = f; }, onLanded(f) { cb.landed = f; }, onFlag(f) { cb.flag = f; },
    clear() { if (sp.kind) { sp.done = null; surpriseEnd(); } st.mode = 'idle'; st.ride = false; st.flag = null; flagPost.visible = false; }
  };
}
