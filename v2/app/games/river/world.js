/* v2/app/games/river/world.js: THE RIVER of The River Run (2.0, seat G-WATER), in 3D (three.js, 2.0's own copy in v2/app/lib).
   He rides the river boat from behind, down a valley river between pines and rocks, far peaks in the haze. Across the river float
   the keeper's marker ropes: each rope IS a number line (a real rope, cork floats at every mark, plank boards with the numbers at the
   labelled marks). The channels are lantern floats at their TRUE places on the rope; he steers through one.
   The world never judges: the game tells it what happened (commit(lane, ok, rightLane, fast)).
   Pictures and models named here (so v2/build.js copies them): /pics/game-tex-water.webp /pics/game-tex-meadow.webp
   /pics/game-tex-gravel.webp /pics/game-tex-rope.webp /pics/game-tex-planks.webp /pics/game-tex-bark.webp /pics/game-tex-sand.webp
   /pics/game-tex-lacquer.webp /pics/game-river-tex-buoy.webp /pics/game-river-pano-day.webp /pics/game-river-cargo-wood.webp
   /pics/game-river-cargo-oil.webp /pics/game-river-cargo-books.webp /models/game-boat-3.glb /pics/kkriyah-torah.webp /models/game-pine-2.glb /models/game-rock-2.glb /models/game-peak-2.glb
   /models/game-lantern-2.glb */
if (document.fonts && document.fonts.load) document.fonts.load('900 40px Andika');
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';

const MOODS = {   /* sky top, horizon, fog, sun colour and strength, hemi light, water tint, trees, rocks */
  c1: { top: 0x3b78c9, hor: 0xd8e8f2, fog: 0xcfe2ea, sun: 0xfff2d8, sunI: 2.4, hemi: 1.1, water: 0x4f8fa0, trees: 0.9, rocks: 0.4 },
  c2: { top: 0x4a6fb0, hor: 0xffdcb4, fog: 0xf0dccb, sun: 0xffcf98, sunI: 2.0, hemi: 0.95, water: 0x4a7d92, trees: 0.6, rocks: 0.8 },
  c3: { top: 0x2f5f9e, hor: 0xd6e2ea, fog: 0xc4d3dc, sun: 0xf4f0e6, sunI: 1.6, hemi: 0.9, water: 0x3d6f80, trees: 0.4, rocks: 1.2, near: 22, far: 160 },
  c5: { top: 0x2f6fd6, hor: 0xe6f2ff, fog: 0xd8ecf4, sun: 0xffffff, sunI: 2.6, hemi: 1.15, water: 0x3f8f9c, trees: 1.0, rocks: 0.5 },
  c6: { top: 0x5d6f86, hor: 0xc9d2da, fog: 0xbfc9d1, sun: 0xe8eef2, sunI: 1.4, hemi: 1.05, water: 0x46707e, trees: 0.8, rocks: 0.9, near: 34, far: 220 },
  c7: { top: 0x2b3d7a, hor: 0xff9f7a, fog: 0xe0a890, sun: 0xff9a60, sunI: 1.7, hemi: 0.85, water: 0x405e80, trees: 0.6, rocks: 0.7 },
  c8: { top: 0x8a9fc0, hor: 0xf2e2d8, fog: 0xe6dcd6, sun: 0xffe2c4, sunI: 1.8, hemi: 1.0, water: 0x587f94, trees: 0.8, rocks: 0.6, near: 26, far: 180 },   /* chapter 3: dawn mist, */
  c9: { top: 0x2a74c4, hor: 0xcfe9e0, fog: 0xc8e2dc, sun: 0xfff6e0, sunI: 2.5, hemi: 1.1, water: 0x2f8a8c, trees: 1.0, rocks: 0.7 },   /* green afternoon, */
  c10: { top: 0x1d2a5a, hor: 0xc98ab0, fog: 0xb78aa0, sun: 0xffb27a, sunI: 1.5, hemi: 0.8, water: 0x364f75, trees: 0.5, rocks: 0.9 },   /* purple dusk */
  c11: { top: 0x3f86d8, hor: 0xf4ecd0, fog: 0xe8e2cc, sun: 0xfff0c8, sunI: 2.3, hemi: 1.1, water: 0x3a92a8, trees: 0.5, rocks: 0.5 },   /* chapter 4: the wide sunny mouth, */
  c12: { top: 0x23305e, hor: 0xffb070, fog: 0xe6a684, sun: 0xff9050, sunI: 1.6, hemi: 0.85, water: 0x3a5a80, trees: 0.4, rocks: 0.8 },   /* sunset at the sea */
  c13: { top: 0x2a6fd0, hor: 0xd9eef6, fog: 0xcfe6ee, sun: 0xffffff, sunI: 2.4, hemi: 1.1, water: 0x2a7fa8, trees: 0.3, rocks: 0.6 },   /* chapter 5: the open sea, bright, */
  c14: { top: 0x48607c, hor: 0xc2ccd6, fog: 0xb8c4ce, sun: 0xe6eef4, sunI: 1.4, hemi: 1.0, water: 0x3a6478, trees: 0.3, rocks: 1.0, near: 30, far: 200 },   /* grey squall, */
  c15: { top: 0x3570b8, hor: 0xf0e2c0, fog: 0xe4dcc4, sun: 0xfff0cc, sunI: 2.1, hemi: 1.05, water: 0x2f86a0, trees: 0.3, rocks: 0.6 },   /* golden afternoon, */
  c16: { top: 0x1b2450, hor: 0xff9a6a, fog: 0xd89880, sun: 0xff8848, sunI: 1.5, hemi: 0.8, water: 0x34507a, trees: 0.3, rocks: 0.8 },   /* the last sunset */
  c4: { top: 0x3a4f8f, hor: 0xffc999, fog: 0xe8c9b0, sun: 0xffbf80, sunI: 1.9, hemi: 0.9, water: 0x4a6f8a, trees: 0.7, rocks: 0.6 }
};
const RW = 9, RA = 8.2, WAIT = 12, AGROUND = 7.5, COMMIT = 10, LAT = 7.5;   /* COMMIT: the line before the rope where the channel he is in becomes his answer (before the sand bar); LAT: how fast he slides sideways when he steers */   /* AGROUND: a wrong channel's sand bar stops the boat here, every channel's number in view */   /* WAIT: how far before the rope the boat stops and waits for his choice (close enough to read every mark) */   /* the river's half width; the rope's half length (where 'lo' and 'hi' sit) */
function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }

export async function createWorld(canvas) {
  /* MONDAY 2026-12-22 (G-WATER): the river BENDS. Every lit material bends the far world sideways (more the farther it is), so the
     valley curves left and right between ropes; at a rope the bend eases to 0, so the rope and its channels stay true and straight. */
  const bendU = { value: 0 };
  THREE.Material.prototype.onBeforeCompile = function (sh) { if (sh.vertexShader.indexOf('#include <project_vertex>') < 0) return; sh.uniforms.uBend = bendU;
    sh.vertexShader = 'uniform float uBend;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  float bz = clamp(-mvPosition.z, 0.0, 250.0); mvPosition.x += uBend * bz * bz;\n  gl_Position = projectionMatrix * mvPosition;'); };
  /* G-WATER rapids (frame time): MSAA multiplies the fill cost; keep it only where the machine has room (a real GPU and more than 4 cores) */
  const lowEnd = (navigator.hardwareConcurrency || 4) <= 4 || /[?&]lite=1/.test(location.search) || (() => { try { const g = document.createElement('canvas').getContext('webgl'), e = g && g.getExtension('WEBGL_debug_renderer_info'); return !!(e && /swiftshader|llvmpipe|software/i.test(g.getParameter(e.UNMASKED_RENDERER_WEBGL))); } catch (x) { return false; } })();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowEnd, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const pr = Math.min(window.devicePixelRatio || 1, 1.5); renderer.setPixelRatio(pr);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(56, 1, 0.1, 1400);
  const texL = new THREE.TextureLoader();
  function tex(u, rx, ry) { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(lowEnd ? 2 : 8, renderer.capabilities.getMaxAnisotropy()); if (rx) t.repeat.set(rx, ry || rx); return t; }
  const T = { water: tex('/pics/game-tex-water.webp', 4, 30), meadow: tex('/pics/game-tex-meadow.webp'), gravel: tex('/pics/game-tex-gravel.webp'), rope: tex('/pics/game-tex-rope.webp', 30, 1),
    planks: tex('/pics/game-tex-planks.webp'), bark: tex('/pics/game-tex-bark.webp', 1, 3), sand: tex('/pics/game-tex-sand.webp', 2, 2), lacquer: tex('/pics/game-tex-lacquer.webp'), buoy: tex('/pics/game-river-tex-buoy.webp') };

  /* ---------- sky and light ---------- */
  const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0.35, 0.3, -1).normalize() } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vP; void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); float s = max(dot(vP, sunDir), 0.0); c += glow * (pow(s, 60.0) * 0.9 + pow(s, 6.0) * 0.18); if (vP.y < 0.0) c = hor; gl_FragColor = vec4(c, 1.0); }' }));
  sky.renderOrder = -10; scene.add(sky);
  /* the far hills (GAME-RIVER-1 item 6): a painted strip all round the horizon, behind the peaks, its sky clear so the sky shows through */
  { const pt = texL.load('/pics/game-river-pano-day.webp'); pt.colorSpace = THREE.SRGBColorSpace; pt.wrapS = THREE.RepeatWrapping; pt.repeat.set(6, 1);
    const pano = new THREE.Mesh(new THREE.CylinderGeometry(800, 800, 160, 64, 1, true), new THREE.MeshBasicMaterial({ map: pt, transparent: true, side: THREE.BackSide, depthWrite: false, fog: false }));
    pano.position.y = 50; pano.renderOrder = -9; scene.add(pano); }
  const hemi = new THREE.HemisphereLight(0xe4efff, 0x8a9a6a, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(30, 50, -40); scene.add(sun);
  scene.fog = new THREE.Fog(0xcfe2ea, 50, 320);

  /* ---------- the valley: banks rise from the water's edge, in chunks that stream past ---------- */
  let M = MOODS.c1, Tr = 0;
  function bankH(x, s) { const a = Math.abs(x); if (a < RW) return -1.2; const k = Math.min((a - RW) / 26, 1.5); return -1.2 + Math.pow(k, 1.4) * 18 + Math.sin(s * 0.05 + x * 0.3) * 0.8 * Math.min(1, (a - RW) / 4); }
  const CL = 40, CN = 8, CW = 150;
  const groundMat = new THREE.MeshStandardMaterial({ map: T.meadow, roughness: 0.95, vertexColors: true });
  const chunks = [];
  for (let c = 0; c < CN; c++) { const g = new THREE.PlaneGeometry(CW, CL, 60, 16); g.rotateX(-Math.PI / 2); g.translate(0, 0, -CL / 2);
    g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3));
    const m = new THREE.Mesh(g, groundMat); m.userData.s0 = -1e9; scene.add(m); chunks.push(m); }
  function buildChunk(m, s0) {
    const g = m.geometry, p = g.attributes.position, uv = g.attributes.uv, col = g.attributes.color, base = m.userData.base || (m.userData.base = p.array.slice());
    for (let i = 0; i < p.count; i++) { const x = base[i * 3], lz = base[i * 3 + 2], s = s0 - lz, y = bankH(x, s), a = Math.abs(x);
      p.setY(i, y); uv.setXY(i, s / 9, x / 9);
      const wet = a < RW + 2.2 ? 0.62 : a < RW + 4 ? 0.82 : 1;   /* the wet gravel edge, darker */
      col.setXYZ(i, wet, wet * (a < RW + 3 ? 0.92 : 1), wet * (a < RW + 3 ? 0.8 : 0.9)); }
    p.needsUpdate = true; uv.needsUpdate = true; col.needsUpdate = true; g.computeVertexNormals(); m.userData.s0 = s0; }
  function placeChunks(force) { const first = Math.floor((Tr - 20) / CL) * CL, want = []; for (let c = 0; c < CN; c++) want.push(first + c * CL);
    const free = chunks.filter(m => force || want.indexOf(m.userData.s0) < 0);
    want.forEach(s0 => { if (!force && chunks.some(m => m.userData.s0 === s0)) return; const m = free.shift(); if (m) buildChunk(m, s0); });
    chunks.forEach(m => { m.position.z = -(m.userData.s0 - Tr); }); }

  /* ---------- the water: the painted water texture flowing toward him, with a gentle swell ---------- */
  const waterMat = new THREE.MeshStandardMaterial({ map: T.water, color: 0x9fd0dc, roughness: 0.25, metalness: 0.15, transparent: true, opacity: 0.94 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(RW * 2 + 6, 340, 24, 60), waterMat); water.rotation.x = -Math.PI / 2; water.position.set(0, -0.05, -150); scene.add(water);
  const wBase = water.geometry.attributes.position.array.slice();
  const sandMat = new THREE.MeshStandardMaterial({ map: T.sand, color: 0xe9d6a8, roughness: 1, transparent: true, opacity: 0 });   /* a shallow sand bar, shown under a wrong channel */
  const sandBar = new THREE.Mesh(new THREE.CircleGeometry(1.35, 24), sandMat); sandBar.rotation.x = -Math.PI / 2; scene.add(sandBar);

  /* ---------- the shared painted models ---------- */
  const gl = new GLTFLoader();
  const loadGLB = u => new Promise(res => gl.load(u, g => res(g.scene), undefined, () => res(null)));
  const [boatS, pineS, rockS, peakS, lanS] = await Promise.all(['/models/game-boat-3.glb', '/models/game-pine-2.glb', '/models/game-rock-2.glb', '/models/game-peak-2.glb', '/models/game-lantern-2.glb'].map(loadGLB));
  function fit(o, size) { if (!o) return null; const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()), k = size / Math.max(sz.x, sz.y, sz.z, 1e-3); o.scale.multiplyScalar(k); o.updateMatrixWorld(true);
    const b2 = new THREE.Box3().setFromObject(o); o.position.y -= b2.min.y; o.position.x -= (b2.min.x + b2.max.x) / 2; o.position.z -= (b2.min.z + b2.max.z) / 2; const g = new THREE.Group(); g.add(o); return g; }
  function instanced(root, n, size, tweak) {
    const parts = []; if (!root) return { set() {}, hide() {}, done() {}, parts };
    const g = fit(root, size); g.updateMatrixWorld(true);
    g.traverse(o => { if (o.isMesh) { const mat = o.material.clone(); if (tweak) tweak(mat); const im = new THREE.InstancedMesh(o.geometry, mat, n); im.frustumCulled = false; scene.add(im); parts.push({ im, local: o.matrixWorld.clone() }); } });
    const tmp = new THREE.Matrix4();
    return { parts, set(i, m4) { parts.forEach(p => { tmp.multiplyMatrices(m4, p.local); p.im.setMatrixAt(i, tmp); }); }, done() { parts.forEach(p => { p.im.instanceMatrix.needsUpdate = true; }); },
      hide(i) { tmp.makeScale(0, 0, 0); parts.forEach(p => p.im.setMatrixAt(i, tmp)); } };
  }
  const NP = 140, NR = 46;
  /* review 4 (ingredient 7): each stretch its own place: W2 the old lock (gate leaves on both banks), W3 an eagle over the mist, W4 the harbour town's first houses */
  const [houseS, lockS, eagleS] = await Promise.all(['/models/game-house-2.glb', '/models/game-lockgate-2.glb', '/models/game-eagle.glb'].map(loadGLB));
  const houses = instanced(houseS, 12, 1), locks = instanced(lockS, 4, 1);
  const eagle = eagleS ? fit(eagleS, 3.2) : null; if (eagle) { eagle.visible = false; scene.add(eagle); }
  const land = [];
  { const r = rnd(555); for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1; land.push({ k: 'house', i, x: side * (RW + 5 + r() * 9), off: i * 24 + r() * 10, sc: 5 + r() * 2, rot: (side > 0 ? -1.2 : 1.2) + r() * 0.5, s: 0 }); }
    for (let i = 0; i < 4; i++) { const side = i % 2 ? 1 : -1; land.push({ k: 'lock', i, x: side * (RW + 0.6), off: 40 + Math.floor(i / 2) * 140, sc: 6, rot: side > 0 ? Math.PI : 0, s: 0 }); } }
  function placeLand() {
    const mood = M === MOODS.c2 || M === MOODS.c5 || M === MOODS.c8 || M === MOODS.c11 || M === MOODS.c13 ? 'c2' : M === MOODS.c3 || M === MOODS.c6 || M === MOODS.c9 || M === MOODS.c14 || M === MOODS.c15 ? 'c3' : M === MOODS.c4 || M === MOODS.c7 || M === MOODS.c10 || M === MOODS.c12 || M === MOODS.c16 ? 'c4' : 'c1';   /* chapter 2 meets the same places again */
    for (const p of land) { const set = p.k === 'house' ? houses : locks, on = (p.k === 'house' && mood === 'c4') || (p.k === 'lock' && mood === 'c2');
      if (!on) { set.hide(p.i); continue; }
      if (!p.s || p.s < Tr - 25) p.s = (p.s ? p.s + (p.k === 'house' ? 300 : 280) : Tr + p.off);
      e.set(0, p.rot, 0); q.setFromEuler(e); v3.set(p.x, bankH(p.x, p.s) - 0.2, -(p.s - Tr)); s3.set(p.sc, p.sc, p.sc); m4.compose(v3, q, s3); set.set(p.i, m4); }
    houses.done(); locks.done();
    if (eagle) { eagle.visible = mood === 'c3' || mood === 'c4'; const a = st.clock * 0.35; eagle.position.set(Math.sin(a) * 12, 9.5 + Math.sin(a * 2) * 1.2, -34 + Math.cos(a) * 10); eagle.rotation.set(0, -a + Math.PI / 2, Math.sin(a) * 0.3); }
  }
  /* review 10 (ingredient 3): the pines sway in the wind, each one a little out of step */
  const windU = { value: 0 };
  const sway = m => { m.onBeforeCompile = sh => { sh.uniforms.uWind = windU; sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n#ifdef USE_INSTANCING\n float ph = instanceMatrix[3][0] * 0.13 + instanceMatrix[3][2] * 0.07;\n#else\n float ph = 0.0;\n#endif\n float hy = max(transformed.y, 0.0); transformed.x += sin(uWind * 1.6 + ph) * 0.05 * hy * hy; transformed.z += cos(uWind * 1.1 + ph) * 0.02 * hy * hy;'); }; };
  const pines = instanced(pineS, NP, 1, sway), rocks = instanced(rockS, NR, 1), peaks = instanced(peakS, 12, 1, m => { m.fog = false; });
  /* review 2 (ingredient 2): the gorge is a real place: tall rock walls close in at both edges of the river while it lasts */
  const NWALL = 56, walls = instanced(rockS && rockS.clone(), NWALL, 1, m => { if (m.color) m.color.multiplyScalar(0.75); }), wall = [], gorge = { on: false, k: 0, kTo: 0 };
  { const r = rnd(97); for (let i = 0; i < NWALL; i++) { const side = i % 2 ? 1 : -1; wall.push({ i, side, x: side * (RW + 1.2 + r() * 2.2), off: Math.floor(i / 2) * 5.2 + r() * 2, w: 3.5 + r() * 2.5, h: 7 + r() * 9, rot: r() * 6.28, s: 0 }); } }
  function placeWalls() { gorge.k += (gorge.kTo - gorge.k) * 0.02;
    for (const p of wall) {
      if (!gorge.on) { walls.hide(p.i); continue; }
      if (p.s < Tr - 20) p.s += NWALL / 2 * 5.2 + 4;
      /* REV-GORGE-2 MUST 2: at a rope the gorge opens into a pool (the walls ease back 4 m within 9 m of the rope), so on a phone the
         rock never covers the end boards ('−5' read as '5'); eased, so nothing pops when the rope is gone */
      const dz = G && !G.done ? Math.abs(p.s - G.s) : 99; p.open = (p.open || 0) + ((dz < 9 ? 4 * (1 - dz / 9 * 0.6) : 0) - (p.open || 0)) * 0.08;
      e.set(0, p.rot, 0); q.setFromEuler(e); v3.set(p.x - p.side * 2.2 * gorge.k + p.side * p.open, bankH(p.x, p.s) - 1.2, -(p.s - Tr)); s3.set(p.w, p.h, p.w); m4.compose(v3, q, s3); walls.set(p.i, m4);
    }
    walls.done();
  }
  /* review 2 (ingredient 1): the harbour shul on the horizon, nearer with every rope he gets right (/pics/game-harbour-shul-front.webp) */
  const goalT = texL.load('/pics/game-harbour-shul-front.webp'); goalT.colorSpace = THREE.SRGBColorSpace;
  const goal = new THREE.Sprite(new THREE.SpriteMaterial({ map: goalT, transparent: true, fog: false })); goal.center.set(0.5, 0.08); scene.add(goal);
  const goalSt = { p: 0, now: 0 };
  /* the dock at the end of every run (planks and posts from the library textures) */
  const dock = { g: new THREE.Group(), s: 0, on: false, done: null };
  { const pm = new THREE.MeshStandardMaterial({ map: T.planks, roughness: 0.9 }), deck = new THREE.Mesh(new THREE.BoxGeometry(5, 0.35, 12), pm); deck.position.set(5.6, 0.55, 0); dock.g.add(deck);
    const pg = new THREE.CylinderGeometry(0.22, 0.26, 2.4, 8), lm = new THREE.MeshStandardMaterial({ map: T.bark, roughness: 0.9 });
    for (let k = 0; k < 4; k++) [3.3, 7.9].forEach(x => { const p = new THREE.Mesh(pg, lm); p.position.set(x, 0.3, -5.4 + k * 3.6); dock.g.add(p); });
    dock.g.visible = false; scene.add(dock.g); }
  /* G-WATER-DEPTH (River proof 8) THE LOCK: between the rope bridges and the flood the river climbs. Stone walls, two plank gates and a
     gauge on the far gate with a mark for each step of the rope (whole numbers written, the rest counted). He pours water in one mark
     at a time (and can let one out); the far gate opens only when the lock is at the level of the river above, and the water lifts the boat. */
  const LH = 4.4;   /* the gauge's height from 0 to its top number */
  const lk = { g: new THREE.Group(), on: false, s: 0, n: 0, max: 8, k: 0, lift: 0, ready: false, free: false, rearK: 0, frontK: 0, cb: null, gauge: null, water: null, float: null, front: [], rear: [] };
  { const sm = new THREE.MeshStandardMaterial({ map: T.gravel, color: 0x8f9296, roughness: 0.95 }), pm = new THREE.MeshStandardMaterial({ map: T.planks, roughness: 0.85 });
    [-1, 1].forEach(sd => { const w = new THREE.Mesh(new THREE.BoxGeometry(1.8, 7.4, 23), sm); w.position.set(sd * (RW - 0.1), 1.6, 0); w.castShadow = w.receiveShadow = true; lk.g.add(w);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.35, 23.4), sm); cap.position.set(sd * (RW - 0.1), 5.4, 0); lk.g.add(cap); });
    const door = (sd, z, list) => { const piv = new THREE.Group(); piv.position.set(sd * (RW - 1), 0, z); const m = new THREE.Mesh(new THREE.BoxGeometry(RW - 1, 6.2, 0.5), pm); m.position.set(-sd * (RW - 1) / 2, 1.9, 0); piv.add(m);
      for (let b = 0; b < 3; b++) { const bar = new THREE.Mesh(new THREE.BoxGeometry(RW - 1.2, 0.22, 0.6), sm); bar.position.set(-sd * (RW - 1) / 2, 0 + b * 2, 0); piv.add(bar); }
      piv.userData.sd = sd; lk.g.add(piv); list.push(piv); };
    [-1, 1].forEach(sd => { door(sd, -11.4, lk.front); door(sd, 11.4, lk.rear); });
    lk.water = new THREE.Mesh(new THREE.BoxGeometry(RW * 2 - 3.6, 1, 22.4), new THREE.MeshStandardMaterial({ map: T.water, color: 0x7fc2d6, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.93 }));
    lk.g.add(lk.water);
    lk.gauge = new THREE.Mesh(new THREE.PlaneGeometry(3.3, LH + 1.2), new THREE.MeshBasicMaterial({ transparent: true, depthTest: false }));
    lk.gauge.position.set(-5.5, LH / 2 - 0.02, -11.1); lk.gauge.renderOrder = 8; lk.g.add(lk.gauge);
    lk.float = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), new THREE.MeshBasicMaterial({ color: 0xf28c28, depthTest: false, transparent: true })); lk.float.renderOrder = 10; lk.float.position.set(-5.5 + 1.25, 0, -10.9); lk.g.add(lk.float);
    lk.fill = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1), new THREE.MeshBasicMaterial({ color: 0x2f8fd6, transparent: true, opacity: 0.72, depthTest: false })); lk.fill.renderOrder = 9; lk.fill.position.set(-5.5 + 0.4, 0, -11.0); lk.g.add(lk.fill);   /* the water in the gauge's tube: he reads its top against the marks */
    lk.g.visible = false; scene.add(lk.g); }
  /* the gauge: 0 at the river's level, the top number at LH; a mark for every step, the whole numbers written (and the top) */
  function gaugeTex(line) { const w = 330, h = Math.round(330 * (LH + 1.2) / 3.3), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = '#f6ecd2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6b4a22'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
    const yOf = v => h - (0.6 + (v - line.lo) / (line.hi - line.lo) * LH) / (LH + 1.2) * h, n = Math.round((line.hi - line.lo) / line.tick);
    g.strokeStyle = '#2b1a08'; g.lineWidth = 6; g.beginPath(); g.moveTo(w * 0.62, yOf(line.lo)); g.lineTo(w * 0.62, yOf(line.hi)); g.stroke();
    for (let i = 0; i <= n; i++) { const v = line.lo + i * line.tick, whole = Math.abs(v - Math.round(v)) < 1e-9, y = yOf(v);
      g.lineWidth = whole ? 8 : 5; g.beginPath(); g.moveTo(w * (whole ? 0.44 : 0.52), y); g.lineTo(w * 0.8, y); g.stroke();
      if (whole || i === n) drawNum(g, ((line.full || []).find(m => Math.abs(m.v - v) < 1e-9) || {}).label || fmtV(v), w * 0.24, y, 62, '#2b1a08', w * 0.4); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function fmtV(v) { return String(Math.round(v * 1000) / 1000); }
  /* G-WATER-DEPTH (proof 8) THE HARBOUR: at the dock the crates go up on the harbour wall, each one at its place on the wall's measured line.
     The wall is set once in front of the stopped boat (the world no longer moves there), sized to the screen so a phone sees all of it. */
  const hb = { g: null, on: false, n: 0, w: 0, cs: 0, k: 0, hx: 0, hook: null, arrow: null, put: [], cb: null };
  function hbX(k) { return -hb.w / 2 + k / hb.n * hb.w; }
  function wallTex(line, n, w, h, big) { const cw = 1024, ch = Math.round(cw * h / w), c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d');
    g.fillStyle = '#f6ecd2'; g.fillRect(0, 0, cw, ch); g.strokeStyle = '#6b4a22'; g.lineWidth = 12; g.strokeRect(6, 6, cw - 12, ch - 12);
    const pad = cw * 0.04, xOf = k => pad + k / n * (cw - 2 * pad), y = ch * 0.3;
    g.strokeStyle = '#2b1a08'; g.lineWidth = 7; g.beginPath(); g.moveTo(xOf(0), y); g.lineTo(xOf(n), y); g.stroke();
    for (let k = 0; k <= n; k++) { const v = line.lo + k * line.tick, whole = Math.abs(v - Math.round(v)) < 1e-9; g.lineWidth = whole ? 9 : 5; g.beginPath(); g.moveTo(xOf(k), y - ch * (whole ? 0.2 : 0.13)); g.lineTo(xOf(k), y + ch * (whole ? 0.2 : 0.13)); g.stroke();
      if (whole) drawNum(g, fmtV(v), xOf(k), ch * 0.72, cw * (big ? 0.075 : 0.045), '#2b1a08', cw * 0.2); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function hbCrate(label) { const m = new THREE.Group(), box = new THREE.Sprite(new THREE.SpriteMaterial({ map: crateT, transparent: true, depthTest: false, depthWrite: false })); box.center.set(0.5, 0); box.scale.set(hb.cs, hb.cs, 1); box.renderOrder = 11; m.add(box);
    const bd = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.7), new THREE.MeshBasicMaterial({ map: boardTex(label, 300, 210), transparent: true, depthTest: false, depthWrite: false })); bd.scale.setScalar(hb.cs * 0.86); bd.position.set(0, hb.cs * 0.5, 0.02); bd.renderOrder = 12; m.add(bd);
    hb.g.add(m); return m; }
  function hbOff() { if (!hb.g) return; scene.remove(hb.g); hb.g.traverse(o => { if (o.material) { if (o.material.map && o.material.map !== crateT && o.material.map !== T.planks) o.material.map.dispose(); o.material.dispose(); } if (o.geometry) o.geometry.dispose(); }); hb.g = null; hb.on = false; hb.put = []; hb.hook = null; }
  function placeHarbour(dt) { if (!hb.on) return; const e = Math.min(1, dt * 9);
    if (hb.hook) { hb.hx += (hbX(hb.k) - hb.hx) * e; hb.hook.position.x = hb.hx; hb.arrow.position.x = hb.hx; hb.rope.position.x = hb.hx; }
    hb.put.forEach(p => { p.x += (hbX(p.k) - p.x) * Math.min(1, dt * (p.slow ? 2.2 : 9)); p.y += (0 - p.y) * Math.min(1, dt * 7); p.m.position.set(p.x, hb.top + p.y, 0); }); }
  function placeLock(dt) { if (!lk.on) { lk.lift += (0 - lk.lift) * Math.min(1, dt * 1.5); return; }
    const d = lk.s - Tr; lk.g.position.z = -d;
    lk.k += (lk.n / lk.max - lk.k) * Math.min(1, dt * 3.2);
    const top = lk.k * LH; lk.water.scale.y = Math.max(0.05, top + 0.4); lk.water.position.y = (top + 0.4) / 2 - 0.42; lk.float.position.y = top - 0.02; lk.fill.visible = top > 0.01; lk.fill.scale.y = Math.max(0.001, top); lk.fill.position.y = -0.02 + top / 2;
    if (!lk.free && d < -5.5) { Tr = lk.s + 5.5; st.speed = 0; if (!lk.ready) { lk.ready = true; if (lk.cb) lk.cb('ready'); } }
    if (!lk.free && d < 6) { st.xTo = 0; st.auto = Math.max(st.auto, 0.3); }   /* the boat lies in the middle of the lock, clear of the gauge */
    if (lk.ready) lk.rearK = Math.min(1, lk.rearK + dt * 0.9);
    if (lk.free) lk.frontK = Math.min(1, lk.frontK + dt * 0.7);
    lk.rear.forEach(p => { p.rotation.y = p.userData.sd * (1 - lk.rearK) * 1.35; }); lk.front.forEach(p => { p.rotation.y = -p.userData.sd * lk.frontK * 1.35; });
    if (d > -8) lk.lift = top; else lk.lift += (0 - lk.lift) * Math.min(1, dt * 0.6);
    if (lk.free && lk.frontK < 0.85 && d < -5.5) { Tr = lk.s + 5.5; st.speed = 0; }
    if (d < -16) { lk.on = false; lk.g.visible = false; if (lk.cb) lk.cb('past'); } }
  /* G-WATER-9 the fork (Meir 19:43 ET: a route choice he earns): a rock island splits the river. Left: Fast water (rocks to steer past,
     open only when he earned the stage star; a log jam shuts it otherwise). Right: Calm water. The boat eases up and waits until he
     steers to one side: no clock on a thinking boy. Library models and textures only (game-rock-2.glb, planks, the plank board). */
  const fk = { g: new THREE.Group(), on: false, s: 0, side: 0, open: false, cb: null, told: false, jam: null, signs: [] };
  { const isl = (rockS && fit(rockS.clone(), 9)) || new THREE.Group(); isl.position.set(0, -0.9, 0); isl.scale.z *= 3; isl.scale.x *= 0.62; fk.g.add(isl);
    for (let i = 0; i < 2; i++) { const r = (rockS && fit(rockS.clone(), 3.2)) || new THREE.Group(); r.position.set(i ? 1.4 : -1.3, -0.3, i ? -7 : 6.5); fk.g.add(r); }
    const pm = new THREE.MeshStandardMaterial({ map: T.planks, roughness: 0.9 }); fk.jam = new THREE.Group();
    for (let k = 0; k < 4; k++) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 6.6, 10), pm); lg.rotation.z = Math.PI / 2 + (k - 1.5) * 0.12; lg.position.set(-5.6, 0.1 + (k % 2) * 0.35, 4.5 - k * 0.7); fk.jam.add(lg); }
    fk.g.add(fk.jam); fk.g.visible = false; scene.add(fk.g); }
  function forkSigns() { fk.signs.forEach(m => { fk.g.remove(m); if (m.material.map) m.material.map.dispose(); }); fk.signs = [];
    [['Rocky way', -5.4, fk.open ? '#2e9b47' : '#c8452f'], ['Calm way', 5.4, null]].forEach(([t, x, e]) => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.2), new THREE.MeshBasicMaterial({ map: boardTex(t, 420, 150, false, e), transparent: true, depthTest: false, fog: false }));
      b.renderOrder = 5; b.position.set(x * 0.85, 4.2, 9); b.scale.setScalar(1.7 * BS()); fk.g.add(b); fk.signs.push(b); }); }
  function placeFork(dt) { if (!fk.on) return; const d = fk.s - Tr; fk.g.position.z = -d;
    /* REV-RIVER-FLAG-1 MUST: only his own fresh steering chooses: the current does not move the boat here (drift 0 above), a key already held when
       the fork came does not count (he lets go first), and he must hold a side about 0.4 s while the island is in view */
    if (!fk.side && st.inX === 0) fk.fresh = true;
    if (fk.fresh && st.inX && st.auto <= 0) fk.pushed = st.inX;   /* the side he last steered toward himself */
    const wantX = st.x < -2.4 ? -1 : st.x > 2.4 ? 1 : 0;
    if (!fk.side && d < 40 && wantX && fk.pushed === wantX) { const want = wantX;
      if (want === -1 && !fk.open) { if (!fk.told) { fk.told = true; if (fk.cb) fk.cb('shut'); } }
      else if (want) { fk.side = want; st.xTo = want * 5; st.auto = 1.2; if (want < 0) { st.zoom = 1.6; st.kick = 0.3; foam(st.x, -1, 40, 2.4, 2.4); } if (fk.cb) fk.cb(want < 0 ? 'fast' : 'calm'); }
      }
    if (!fk.side && d < 16) { Tr = fk.s - 16; st.speed = 0; }
    { const k = 1.7 * BS() * (1 + Math.max(0, Math.min(1.4, (d - 16) / 30))); fk.signs.forEach(b => b.scale.setScalar(k)); }   /* REV-RIVER-FLAG-1 SHOULD: the signs read from far off too */   /* he waits at the island until he picks a side */
    if (fk.side) { const lim = fk.side < 0 ? [-RW + 1.6, -2.6] : [2.6, RW - 1.6]; if (d < 12 && d > -10) st.x = Math.max(lim[0], Math.min(lim[1], st.x)); }   /* the island keeps him in his channel */
    if (fk.side && d < -6) { fk.on = false; fk.g.visible = false; if (fk.cb) fk.cb('past'); } }
  function placeDock() { if (!dock.on) return; const d = dock.s - Tr; dock.g.position.z = -d;
    if (d < 7 && st.ride) { st.ride = false; st.speed = 0; foam(st.x + 1.5, -1, 30, 2, 1.6); const f = dock.done; dock.done = null; if (f) setTimeout(f, 1100); } }
  function placeGoal() { goalSt.now += (goalSt.p - goalSt.now) * 0.03; const k = goalSt.now, d = 330 - 190 * k, h = 26 + 40 * k;
    goal.position.set(bendU.value * Math.min(d * d, 62500), -2, -d); const asp = goalT.image && goalT.image.width ? goalT.image.width / goalT.image.height : 1.2; goal.scale.set(h * asp, h, 1);
    goal.material.opacity = 0.75 + 0.25 * k; }
  const props = [];
  function seedProps() { props.length = 0; const r = rnd(4321 + (M === MOODS.c2 ? 7 : M === MOODS.c3 ? 13 : 0));
    for (let i = 0; i < NP; i++) { const side = r() < 0.5 ? -1 : 1, x = side * (RW + 4 + Math.pow(r(), 0.8) * 44); props.push({ k: 'pine', i, x, s: Tr - 15 + r() * 300, sc: 5 + r() * 6, rot: r() * 6.28, on: r() < M.trees }); }
    for (let i = 0; i < NR; i++) { const side = r() < 0.5 ? -1 : 1, edge = r() < 0.5, x = side * (edge ? RW + 0.4 + r() * 1.6 : RW + 3 + r() * 30); props.push({ k: 'rock', i, x, s: Tr - 15 + r() * 300, sc: edge ? 1.2 + r() * 1.6 : 1.5 + r() * 4, rot: r() * 6.28, on: r() < M.rocks + 0.1 }); }
    for (let i = 0; i < 12; i++) { const a = -1.25 + i * 0.23 + r() * 0.1; props.push({ k: 'peak', i, far: true, x: Math.sin(a) * 520, z: -Math.cos(a) * 520, sc: 120 + r() * 120, rot: r() * 6.28, on: true }); } }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  function placeProps() {
    for (const p of props) {
      if (!p.far && p.s < Tr - 20) p.s += 300;   /* passed: it moves far ahead again */
      const set = p.k === 'pine' ? pines : p.k === 'rock' ? rocks : peaks;
      if (!p.on) { set.hide(p.i); continue; }
      const z = p.far ? p.z : -(p.s - Tr), y = p.far ? -12 : bankH(p.x, p.s) - (p.k === 'rock' ? 0.3 : 0.1);
      e.set(0, p.rot, 0); q.setFromEuler(e); v3.set(p.x, y, z); s3.set(p.sc, p.sc, p.sc); m4.compose(v3, q, s3); set.set(p.i, m4);
    }
    pines.done(); rocks.done(); peaks.done(); placeWalls(); placeGoal(); placeLand();
  }

  /* ---------- the boat, from behind ---------- */
  const boat = fit(boatS, 4.2) || new THREE.Group(); scene.add(boat);
  boat.rotation.y = Math.PI;   /* the model's bow is toward +z: turn it to face down the river (-z) */
  const boatRoot = new THREE.Group(); boatRoot.add(boat); scene.add(boatRoot);
  const cargoSt = {}, deckC = [], deckP = []; deckP.n = 0;
  /* review 1 (ingredient 1): the goal rides with him: the new Sefer Torah stands on the deck at the stern, where he can see it the whole way (/pics/kkriyah-torah.webp) */
  { const bb = new THREE.Box3().setFromObject(boat), t = texL.load('/pics/kkriyah-torah.webp'); t.colorSpace = THREE.SRGBColorSpace;
    const torah = cargoSt.torah = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })); torah.scale.set(1.5, 1.5, 1);
    torah.position.set(0, bb.min.y + (bb.max.y - bb.min.y) * 0.42 + 0.55, bb.max.z - 0.75); torah.center.set(0.5, 0.1); boatRoot.add(torah);
    const ct = texL.load('/pics/game-river-cargo-books.webp'); ct.colorSpace = THREE.SRGBColorSpace;   /* the rescued crates (the same painted crate art) */
    for (let i = 0; i < 4; i++) { const c = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true })); c.scale.set(0.85, 0.85, 1); c.center.set(0.5, 0.1);
      c.position.set((i % 2 ? 0.55 : -0.55), bb.min.y + (bb.max.y - bb.min.y) * 0.42 + 0.5 + (i > 1 ? 0.62 : 0), bb.max.z - 1.9); c.visible = false; boatRoot.add(c); deckC.push(c); }
    /* chapters 2-4: the wood for the new aron, barrels of olive oil for the lamps, crates of new sefarim (the GAME-RIVER-2 cut-outs) */
    const at = torah.position.clone();
    [['wood', '/pics/game-river-cargo-wood.webp'], ['oil', '/pics/game-river-cargo-oil.webp'], ['books', '/pics/game-river-cargo-books.webp']].forEach(([k, u]) => {
      const tx = texL.load(u); tx.colorSpace = THREE.SRGBColorSpace;
      const sp = cargoSt[k] = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true })); sp.scale.set(1.25, 1.25, 1); sp.center.set(0.5, 0.1);
      sp.position.copy(at); sp.visible = false; boatRoot.add(sp); }); }
  /* the wake: foam drops behind and beside the boat */
  const NW = 160, wakeG = new THREE.BufferGeometry(), wakeP = new Float32Array(NW * 3), wakeV = []; for (let i = 0; i < NW; i++) wakeV.push({ x: 0, y: -5, z: 0, vx: 0, vz: 0, life: 0 });
  wakeG.setAttribute('position', new THREE.BufferAttribute(wakeP, 3));
  const wake = new THREE.Points(wakeG, new THREE.PointsMaterial({ color: 0xffffff, size: 0.22, transparent: true, opacity: 0.85, depthWrite: false })); scene.add(wake);
  let wakeI = 0; function foam(x, z, n, spread, up) { for (let k = 0; k < n; k++) { const w = wakeV[wakeI++ % NW]; w.x = x + (Math.random() - 0.5) * spread; w.z = z + Math.random() * 0.5; w.y = 0.05; w.vx = (Math.random() - 0.5) * spread * 1.5; w.vz = 2 + Math.random() * 2; w.vy = (up || 0) * (0.5 + Math.random()); w.life = 0.6 + Math.random() * 0.6; } }

  /* ---------- crates: the second job (review 1: it must be academic). A crate floats down between ropes with a number on its board;
     he steers into it only when it equals his last answer, and steers around a look-alike. The game says which is which. ---------- */
  const logMat = new THREE.MeshStandardMaterial({ map: T.bark, roughness: 0.9 });
  const crateT = texL.load('/pics/game-river-cargo-books.webp'); crateT.colorSpace = THREE.SRGBColorSpace;   /* review 10: the painted crates of sefarim (GAME-RIVER-2), not a box drawn in code */
  const snags = []; for (let i = 0; i < 5; i++) {   /* G-WATER pass 2: up to 3 rocks in a formation, plus room for the one before it to float away */
   const m = (rockS && fit(rockS.clone(), 2.6)) || new THREE.Group(); m.visible = false; scene.add(m); snags.push({ m, s: 0, x: 0, live: false, hit: false, told: false }); }
  function waveS() { let m = null; for (const l of logs) if (l.live && l.wave && !l.wave.done && (m == null || l.s < m)) m = l.s; return m; }
  /* G-WATER rapids, the flood: muddy water, a stronger current, rain (one small Points cloud, only while the flood is on) */
  const rainG = new THREE.BufferGeometry(), RN = 600, rp = new Float32Array(RN * 6);   /* each drop is a short slanted streak */
  for (let i = 0; i < RN; i++) { const x = (Math.random() - 0.5) * 40, y = Math.random() * 16, z = -Math.random() * 50 + 6; rp.set([x, y, z, x + 0.12, y + 0.7, z], i * 6); }
  rainG.setAttribute('position', new THREE.BufferAttribute(rp, 3));
  const rain = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ color: 0xdfe7ee, transparent: true, opacity: 0.55, depthWrite: false })); rain.visible = false; scene.add(rain);
  const logs = []; for (let i = 0; i < 4; i++) {   /* G-WATER rapids mission: a flood wave is three crates at once */ const m = new THREE.Group(), box = new THREE.Sprite(new THREE.SpriteMaterial({ map: crateT, transparent: true })); box.scale.set(1.9, 1.9, 1); box.center.set(0.5, 0.15); box.position.y = 0; m.add(box);
    const bd = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.33), new THREE.MeshBasicMaterial({ transparent: true })); bd.position.set(0, 1.75, 0); m.add(bd);
    m.visible = false; scene.add(m); logs.push({ m, bd, s: 0, x: 0, live: false, hit: false }); }

  /* ---------- G-WATER pass 2 (2026-12-23): THE RACE, FAST WATER, ROCK FORMATIONS, THE GULL ----------
     The rival: Reb Mendel the timber man races his barge of logs to the harbour (library cut-outs: game-harbour-docker on the wood
     cargo, the same boat model as Yossi's). He never makes a thinking boy hurry: his barge moves only while Yossi's boat is moving, so
     a boy who stops to think at a rope loses nothing; a right answer he rows straight through, a fast-water boost he steers into and
     rowing hard win ground; a scrape on the sand or a rock costs a little. The race keeps close (he eases when far ahead, pushes when far
     behind), so it is decided near the dock. It never decides a pass: only RIVERBANK.judge does. */
  const rv = { on: false, s: 0, x: -4.5, v: 9, root: new THREE.Group(), lead: 0, told: 0, bump: 0, gull: null, off: 0 };
  { const rb = (boatS && fit(boatS.clone(), 4.4)) || new THREE.Group(); rb.rotation.y = Math.PI; rv.root.add(rb);
    const bb = new THREE.Box3().setFromObject(rb), top = bb.max.y * 0.62;
    const wt = texL.load('/pics/game-river-cargo-wood.webp'); wt.colorSpace = THREE.SRGBColorSpace;
    const wood = new THREE.Sprite(new THREE.SpriteMaterial({ map: wt, transparent: true })); wood.scale.set(1.5, 1.5, 1); wood.center.set(0.5, 0.1); wood.position.set(0.35, top, 0.2); rv.root.add(wood);
    const mt = texL.load('/pics/game-harbour-docker.webp'); mt.colorSpace = THREE.SRGBColorSpace;
    const man = rv.man = new THREE.Sprite(new THREE.SpriteMaterial({ map: mt, transparent: true })); man.scale.set(1.15, 2.4, 1); man.center.set(0.5, 0.05); man.position.set(-0.45, top, -0.6); rv.root.add(man);
    rv.root.visible = false; scene.add(rv.root); }
  /* the fast water: after a right answer a tongue of fast water opens ahead, a little to one side; he steers into it to surge */
  const fastT = (function () { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 128, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(210,250,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 256);
    g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 10; g.lineCap = 'round'; for (let y = 30; y < 256; y += 64) { g.beginPath(); g.moveTo(24, y + 26); g.lineTo(64, y); g.lineTo(104, y + 26); g.stroke(); }
    const tx = new THREE.CanvasTexture(c); tx.wrapT = THREE.RepeatWrapping; return tx; })();
  const fast = { m: new THREE.Mesh(new THREE.PlaneGeometry(3.2, 12), new THREE.MeshBasicMaterial({ map: fastT, transparent: true, depthWrite: false, color: 0xeaffff })), s: 0, x: 0, live: false, hit: false };
  fast.m.rotation.x = -Math.PI / 2; fast.m.visible = false; scene.add(fast.m);
  let onFast = () => {}, onRival = () => {}, onGull = () => {};
  /* the gull (once a run, not in Calm): it swoops down onto Reb Mendel's barge and flies off with his lunch */
  const GULL = ['/pics/game-harbour-gull-up.webp', '/pics/game-harbour-gull-down.webp'].map(u => { const x = texL.load(u); x.colorSpace = THREE.SRGBColorSpace; return x; });
  const gullS = new THREE.Sprite(new THREE.SpriteMaterial({ map: GULL[0], transparent: true })); gullS.scale.set(1.6, 1.1, 1); gullS.visible = false; scene.add(gullS);
  function placeRival(dt) {
    if (!rv.on) return;
    const moving = st.ride && !st.paused && st.speed > 2 && !dock.on;   /* he moves only while Yossi moves: no clock on a thinking boy */
    const gap = rv.s - Tr, ease = gap > 45 ? 0.78 : gap > 25 ? 0.9 : gap < -35 ? 1.12 : gap < -15 ? 1.04 : 1;
    if (moving) rv.s += rv.v * ease * (1 + st.rapids * 0.25) * dt;
    /* never over a rope he is still deciding: while a rope waits, a barge that is ahead is drawn already through it (it IS ahead);
       after he crosses, it eases back no faster than his boat moves, so it looks as if it waited. The race itself uses rv.s only. */
    const deciding = G && !G.done && G.chosen < 0 && G.near, ahead = rv.s - Tr > -1;
    if (deciding && ahead) rv.off = Math.max(rv.off, G.s + 7 - rv.s);
    else if (rv.off > 0) rv.off = Math.max(0, rv.off - Math.max(0, st.speed) * dt);
    const d = rv.s + rv.off - Tr, want = st.x > 0.5 ? -4.6 : st.x < -0.5 ? 4.6 : rv.x;   /* he keeps to the other side of the river */
    rv.x += (want - rv.x) * Math.min(1, dt * 0.6);
    rv.bump = Math.max(0, rv.bump - dt);
    rv.root.visible = d > -14 && d < 130 && !(G && G.res && !G.done && G.chosen < 0);   /* REV-GORGE MUST 1: on a rescue rope nobody else is on the water until he commits (the only man is the one in the spray) */
    rv.root.position.set(rv.x, Math.sin(st.clock * 2.1 + 1) * 0.07 + (rv.bump > 0 ? Math.sin(rv.bump * 40) * 0.1 : 0), -d);
    rv.root.rotation.z = Math.sin(st.clock * 1.5) * 0.03; rv.man.material.rotation = rv.bump > 0 ? Math.sin(rv.bump * 30) * 0.15 : 0;
    if (rv.root.visible && rv.off <= 0 && !(G && !G.done && G.near) && d < 3 && d > -3 && Math.abs(rv.x - st.x) < 2.8 && rv.bump <= 0) { rv.bump = 0.6; st.bump = 0.4; st.vx = Math.sign(st.x - rv.x || 1) * LAT * 0.7; foam((rv.x + st.x) / 2, -d, 24, 1.4, 1.4); onRival('bump'); }   /* a harmless bump, boat to boat */
    const dt0 = rv.s - Tr, lead = dt0 < -2 ? 1 : dt0 > 2 ? -1 : rv.lead;   /* 1: Yossi is ahead (the true race, not the drawn place) */
    if (lead !== rv.lead) { const was = rv.lead; rv.lead = lead; if (was !== 0) onRival(lead > 0 ? 'passed' : 'lost'); }
    if (rv.gull) { const g = rv.gull; g.t += dt; const k = g.t / 4.2, flap = Math.floor(g.t * 7) % 2;
      gullS.material.map = GULL[flap]; gullS.visible = k < 1 && rv.root.visible;   /* REV-GORGE-2: no gull over a hidden barge */
      const land = Math.min(1, k * 2.2), away = Math.max(0, (k - 0.55) / 0.45);
      gullS.position.set(rv.x + (1 - land) * 9 + away * -10, 2.6 + (1 - land) * 5 + away * 6 - (k > 0.45 && k < 0.55 ? 0.6 : 0), -d - 0.4 - away * 8);
      if (!g.said && k > 0.5) { g.said = true; rv.bump = 0.5; onGull(); }
      if (k >= 1) { rv.gull = null; gullS.visible = false; } }
  }
  function placeFast(dt) {
    if (!fast.live) return; const d = fast.s - Tr; fastT.offset.y = (fastT.offset.y + dt * 2.2) % 1;
    fast.m.position.set(fast.x, 0.06, -d); fast.m.material.opacity = 0.85 + Math.sin(st.clock * 8) * 0.15;
    if (Math.random() < 0.5) foam(fast.x + (Math.random() - 0.5) * 2, -d + (Math.random() - 0.5) * 8, 1, 0.6, 0.6);
    if (!fast.hit && d < 6 && d > -6 && Math.abs(fast.x - st.x) < 2.1) { fast.hit = true; st.zoom = 1.8; st.kick = 0.3; foam(st.x, -1, 50, 2.4, 2.6); onFast(true); }
    if (d < -8) { fast.live = false; fast.m.visible = false; if (!fast.hit) onFast(false); } }


  /* ---------- the marker rope: a number line across the river ---------- */
  function boardTex(label, w, h, big, edge) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = '#f6ecd2'; g.fillRect(0, 0, w, h); g.strokeStyle = edge || '#6b4a22'; g.lineWidth = edge ? h * 0.12 : Math.max(6, h * 0.06); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth);
    drawNum(g, label, w / 2, h / 2, h * (big ? 0.62 : 0.6), '#2b1a08', w * 0.84);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  /* a number as written: 3/4 stacked, 2 1/4 with a stacked part, 0.45 plain */
  function drawNum(g, s, cx, cy, size, col, maxW) {
    g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle';
    const m = /^(-?\d+ )?(-?\d+)\/(\d+)$/.exec(String(s));
    if (!m) {   /* REV-RIVER-FLAG-2 MUST: a repeating digit (written with U+0305) gets a thick, plain bar drawn over it; the combining mark itself was a faint dash */
      const bar = []; let plain = ''; for (const ch of String(s)) { if (ch === '\u0305') { if (plain.length) bar.push(plain.length - 1); } else plain += ch; } s = plain;
      g.font = '900 ' + size + 'px Andika, system-ui, sans-serif'; const tw = g.measureText(s).width; if (maxW && tw > maxW) { size *= maxW / tw; g.font = '900 ' + size + 'px Andika, system-ui, sans-serif'; } g.fillText(s, cx, cy + size * 0.04);
      if (bar.length) { const w0 = g.measureText(s).width, x0 = cx - w0 / 2; bar.forEach(i => { const a = g.measureText(s.slice(0, i)).width, w = g.measureText(s[i]).width; g.fillRect(x0 + a + w * 0.06, cy - size * 0.64, w * 0.88, Math.max(5, size * 0.1)); }); }
      return; }
    const fs = size * 0.56, whole = m[1] ? m[1].trim() : '';
    g.font = '900 ' + fs + 'px Andika, system-ui, sans-serif';
    const fw = Math.max(g.measureText(m[2]).width, g.measureText(m[3]).width);
    let x = cx;
    if (whole) { g.font = '900 ' + size * 0.8 + 'px Andika, system-ui, sans-serif'; const ww = g.measureText(whole).width; x = cx + (ww + 8) / 2; g.fillText(whole, cx - (fw + 8) / 2, cy + size * 0.03); g.font = '900 ' + fs + 'px Andika, system-ui, sans-serif'; }
    g.fillText(m[2], x, cy - fs * 0.52); g.fillText(m[3], x, cy + fs * 0.6); g.fillRect(x - fw / 2 - 4, cy - size * 0.04, fw + 8, Math.max(4, size * 0.07));
  }
  const ropeMat = new THREE.MeshStandardMaterial({ map: T.rope, color: 0xd9b98a, roughness: 0.9, transparent: true });
  const archMat = new THREE.MeshStandardMaterial({ color: 0xffc23a, emissive: 0x6a4200, roughness: 0.4 });
  const ringGeo = new THREE.TorusGeometry(1.15, 0.1, 8, 40), ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false });
  const tickGeo = new THREE.CylinderGeometry(0.07, 0.07, 1.0, 6), tickMat = new THREE.MeshStandardMaterial({ color: 0xf6efe0, roughness: 0.7 });
  const deepMat = new THREE.MeshStandardMaterial({ map: T.water, color: 0x1f4f6a, roughness: 0.3, transparent: true, opacity: 0.55, depthWrite: false });
  const corkMat = new THREE.MeshStandardMaterial({ map: T.buoy, color: 0xffffff, roughness: 0.6, transparent: true });   /* the painted river float (GAME-RIVER-1 item 8) */
  const floatMat = new THREE.MeshStandardMaterial({ map: T.buoy, color: 0xffffff, roughness: 0.7, transparent: true });   /* the painted river float */
  const lanTpl = lanS ? fit(lanS, 1.9) : null;
  /* the people of the river (painted cut-outs from art/, RULES 17): one stands on the bank at each rope and cheers a right channel */
  const PPL = ['/pics/game-harbour-keeper.webp', '/pics/game-harbour-docker.webp', '/pics/game-harbour-boy-rope.webp', '/pics/game-harbour-men-group.webp'].map(u => { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; return t; });
  function person(k, side) { const t = PPL[k % PPL.length], sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })), h = k === 3 ? 3.4 : 3.1, asp = t.image && t.image.width ? t.image.width / t.image.height : 0.45;
    sp.scale.set(h * asp, h, 1); sp.position.set(side * (RW + 2.6 + (k === 3 ? 1.6 : 0)), bankH(side * (RW + 2.6), 0) + h / 2 - 0.1, -0.6); sp.userData = { h, y0: sp.position.y }; return sp; }
  { const bb = new THREE.Box3().setFromObject(boat);
    /* G-WATER gorge rescue: up to 3 men he pulled from the spray stand on the deck (the same river people cut-outs) */
    for (let i = 0; i < 3; i++) { const sp = person(i === 1 ? 1 : 2, 1); sp.scale.multiplyScalar(0.42); sp.position.set(i === 0 ? -0.95 : i === 1 ? 0.95 : 0, bb.min.y + (bb.max.y - bb.min.y) * 0.42 + 0.5 + sp.scale.y / 2, bb.max.z - (i === 2 ? 2.6 : 1.35)); sp.visible = false; boatRoot.add(sp); deckP.push(sp); }
  }
  let G = null;   /* the gate (rope) coming: { s, item, group, lanes: [{ x, v, key, label }], chosen, done, mist } */
  function xOf(v, line) { return -RA + (v - line.lo) / (line.hi - line.lo) * RA * 2; }
  function flowS() { let m = -1e9; snags.forEach(l => { if (l.live && !l.hit) m = Math.max(m, l.s); }); if (fast.live) m = Math.max(m, fast.s); return m; }
  function spawnGate(it, who, quick) {
    if (G) killGate(); st.go = false;   /* a new rope: he rows on through it only once it is up */
    const g = new THREE.Group(), line = it.line, s = Math.max(Tr + (quick ? 31 : 40), flowS() + 16);   /* G-WATER-9 flow: the rope rises behind any rocks still ahead, so he steers through them and on to it, no waiting */   /* rotation 07:00: the next rope rises closer (was 52 m): less riding to it, the same reading time at it */
    /* the rope itself, slack between two posts on the banks */
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-RW - 2, 1.3, 0), new THREE.Vector3(-RA - 0.6, 0.45, 0), new THREE.Vector3(0, 0.4, 0), new THREE.Vector3(RA + 0.6, 0.45, 0), new THREE.Vector3(RW + 2, 1.3, 0)]);
    const rope = new THREE.Mesh(new THREE.TubeGeometry(curve, 96, 0.22, 8, false), ropeMat.clone()); g.add(rope);
    if (it.twin) { rope.material.map = null; rope.material.color.setHex(0xffc23a); rope.material.emissive.setHex(0x8a5a00); rope.material.needsUpdate = true; }   /* review 3: the twin rope is gold */
    [-1, 1].forEach(sd => { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 2.6, 8), logMat); post.position.set(sd * (RW + 2), 0.3, 0); g.add(post); });
    /* a cork float at every mark; a plank board with the number at every labelled mark */
    const corks = [], boards = [];
    const n = Math.round((line.hi - line.lo) / line.tick);
    /* MONDAY 2026-12-22 (G-WATER): the rope reads as a true number line: a thick rope, a stake at every mark (a ruler's ticks), and
       label plaques as big as the gap between labelled marks allows */
    const labX = line.marks.map(m => xOf(m.v, line)).sort((a, b) => a - b); let gap = 99; for (let k = 1; k < labX.length; k++) gap = Math.min(gap, labX[k] - labX[k - 1]);
    const PL = Math.max(0.7, Math.min(BS() > 1.2 ? 1 : 1.4, gap / (1.9 * BS() * 1.5)));
    /* REV-GORGE-2 MUST 1: a rope with more marks than fit (over 40) still gets its number boards and their corks; only the small
       unlabelled marks are left out (before, nothing at all was drawn: W9 '0.35 × 10' on 0 to 5 by 0.05 showed three bare arches) */
    for (let k = 0; k <= n; k++) { const v = line.lo + k * line.tick, lab = line.marks.find(m => Math.abs(m.v - v) < 1e-9); if (!lab && n > 40) continue;
      const ck = new THREE.Mesh(new THREE.CylinderGeometry(lab ? 0.34 : 0.26, lab ? 0.34 : 0.26, lab ? 0.75 : 0.6, 12), corkMat.clone()); ck.rotation.x = Math.PI / 2; ck.position.set(xOf(v, line), 0.4, 0);
      if (!lab) { const tk = new THREE.Mesh(tickGeo, tickMat); tk.position.set(xOf(v, line), 0.95, 0.05); g.add(tk); } g.add(ck); corks.push(ck); if (it.twin) { ck.material.color.setHex(0xffd24a); ck.material.map = null; ck.material.needsUpdate = true; }
      if (lab) { const b = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.33), new THREE.MeshBasicMaterial({ map: boardTex(lab.label, 300, 210), transparent: true })); b.scale.setScalar(BS() * PL); const E = RA + 1.6 - 2 * 0.95 * BS() * PL * 1.08 + 0.95 * BS() * PL; b.position.set(Math.max(-E, Math.min(E, xOf(v, line))), 1.35 + 0.7 * BS() * PL, 0.05); g.add(b); boards.push(b);   /* review 6: an end board stays on a phone screen */
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.4, 6), logMat); stick.position.set(xOf(v, line), 1.0, 0); g.add(stick); } }
    /* the channels: a lantern float on each side of the channel; 'pick' channels carry a board with the number */
    const lanes = it.gates.map((c, i) => ({ key: c.key, label: c.label, v: c.v, x: it.kind === 'pick' ? [-4.6, 0, 4.6][i] : xOf(c.v, line) }));
    /* review 2: the two lanterns of a channel stay clear of the next channel and of every number board's stick */
    const near = it.kind === 'pick' ? [] : lanes.map(o => o.x).concat(line.marks.map(m => xOf(m.v, line)));
    const room = (x, sd) => { let r = 0.75; near.forEach(o => { const d = (o - x) * sd; if (d > 0.05) r = Math.min(r, d * 0.36); }); return Math.max(0.26, r); };
    const lanG = lanes.map(l => { const lg = new THREE.Group(); lg.position.x = l.x;
      const dl = room(l.x, -1), dr = room(l.x, 1);
      /* review 5: each channel is ONE gate: a gold arch from lantern to lantern, so two channels never read as a row of posts */
      { const rad = (dl + dr) / 2, arch = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.07, 6, 18, Math.PI), archMat); arch.position.set((dr - dl) / 2, 2.05, 0.3); lg.add(arch); }
      [-dl, dr].forEach(dx => { const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.46, 0.6, 14), floatMat); fl.position.set(dx, 0.15, 0.3); lg.add(fl);
        if (lanTpl) { const L = lanTpl.clone(); L.position.set(dx, 0.45, 0.3); lg.add(L); } });
      /* the channel's deep water: a dark lane on the river at the channel's place, before and behind the rope (the lane moves with
         the channel when a 'pick' channel slides to its true place). All look the same until he steers: then the right one stays deep
         and the wrong ones show their sand. */
      { const dm = deepMat.clone(); dm.userData.deep = 1; const dp = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(0.9, dl + dr - 0.2), 30, 1, 1), dm); dp.rotation.x = -Math.PI / 2; dp.position.set((dr - dl) / 2, 0.06, -11); dp.renderOrder = 1; lg.add(dp); l.deep = dp; }
      if (it.kind === 'pick') { const b = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6), new THREE.MeshBasicMaterial({ map: boardTex(l.label, 360, 240, true), transparent: true })); b.scale.setScalar(Math.max(1, BS() * 1.25)); b.position.set(0, 3.2 + 0.8 * (Math.max(1, BS() * 1.25) - 1), 0.5); lg.add(b); l.board = b; }
      g.add(lg); return lg; });
    const side = Math.random() < 0.5 ? -1 : 1, ppl = who == null ? null : person(who, side); if (ppl) g.add(ppl);
    g.position.z = -(s - Tr); scene.add(g);
    sandMat.opacity = 0;
    /* the neutral ring: it marks the channel he is lined up with, the same white on every channel (it never shows the answer) */
    const ring = new THREE.Mesh(ringGeo, ringMat); ring.rotation.x = -Math.PI / 2; ring.position.set(0, 0.12, 2.2); ring.visible = false; ring.renderOrder = 2; g.add(ring);
    /* G-WATER pass 4: an adding rope has a lit start buoy at its first number; he sails the jump from it (the move that is the skill) */
    let buoy = null;
    if (it.from && it.kind === 'spot') { buoy = new THREE.Group(); const bx = xOf(it.from.v, line);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 12), new THREE.MeshStandardMaterial({ color: 0xffc23a, emissive: 0xc77a00, emissiveIntensity: 0.9, roughness: 0.4 }));
      ball.position.set(0, 0, 0); buoy.add(ball);
      const fb = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.33), new THREE.MeshBasicMaterial({ map: boardTex(it.from.label, 300, 210, false, '#e0a400'), transparent: true }));
      fb.scale.setScalar(BS() * 1.05); fb.position.set(0, 1.5 * BS(), 0); buoy.add(fb);
      buoy.position.set(bx, 0.55, 1.4); g.add(buoy); }
    const res = it.rescue && it.kind === 'spot' ? rescueAdd(g) : null;
    G = { s, it, group: g, ppl, res, cheer: 0, rope, corks, boards, lanes, lanG, chosen: -1, done: false, near: false, mist: it.kind === 'pick' ? 1 : 0, tags: [], line, ring, buoy };
    setMist(G.mist);
    return lanes.length;
  }
  /* G-WATER gorge rescue: a man is stuck on a log raft in the spray just past the rope, at the rope's right place. The spray hides him
     until the boat commits, so he can only be found by the number line; a right channel pulls him aboard, a wrong one shows where he was */
  const sprayT = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.35, 'rgba(240,246,250,0.95)'); gr.addColorStop(0.8, 'rgba(235,243,248,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  function rescueAdd(g) {
    /* REV-GORGE-3 MUST 1: he stands in the right channel, right under its arch at the rope (he was 5.5 behind it, and from a boat off to one side he looked to be under the next arch) */
    const RZ = 0.9; const man = person(2, 1); man.position.set(0, 1.75, RZ); man.visible = false; man.userData.y0 = 1.75;
    const raft = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.32, 1.4), logMat); raft.position.set(0, 0.05, RZ); raft.visible = false;
    const spray = new THREE.Mesh(new THREE.PlaneGeometry(RW * 2 + 4, 5.5), new THREE.MeshBasicMaterial({ map: sprayT, transparent: true, depthWrite: false, opacity: 1 })); spray.position.set(0, 2.1, -3.2); spray.renderOrder = 3;
    g.add(man); g.add(raft); g.add(spray); return { man, raft, spray, fade: 0, fly: 0, x: 0 };
  }
  function ringReach(i) { let r = 1.6; G.lanG.forEach((o, j) => { if (j !== i) r = Math.min(r, Math.abs(o.position.x - G.lanG[i].position.x) / 2 + 0.05); }); return Math.max(0.5, r); }   /* the ring shows only when he is really in a channel */
  function nearLane() { if (!G || G.done) return -1; let b = -1, bd = 1e9; G.lanG.forEach((o, i) => { const dd = Math.abs(o.position.x - st.x); if (dd < bd) { bd = dd; b = i; } }); return b; }
  function setMist(k) { if (!G) return; const o = 1 - k * 0.85; G.rope.material.opacity = o; G.corks.forEach(c => { c.material.opacity = o; }); G.boards.forEach(b => { b.material.opacity = o; }); }
  function aboard() { deckP.n = Math.min(3, deckP.n + 1); deckP.forEach((d, i) => { d.visible = i < deckP.n; }); }
  function killGate() { if (!G) return; if (G.res && G.res.fly > 0 && G.res.fly < 1) aboard(); scene.remove(G.group); G.group.traverse(o => { if (o.geometry && o.geometry !== tickGeo && o.geometry !== ringGeo) o.geometry.dispose(); if (o.material && o.material.map && o.material.map.isCanvasTexture) o.material.map.dispose(); if (o.material && o.material.userData.deep) o.material.dispose(); }); G = null; }
  /* after he steers: every channel slides to its true place on the rope and shows its number (the rope teaches) */
  function reveal(rightLane) {
    if (!G) return; const line = G.line;
    /* review 6: every revealed board fits on the screen and takes the lowest row where it touches no other board */
    const half = 0.95 * BS() * 1.08, edge = RA + 1.6 - 2 * half, place = G.lanes.map((l, i) => { const lx = xOf(l.v, line); return { i, lx, cx: Math.max(-edge, Math.min(edge, lx)) }; }).sort((p, q) => p.cx - q.cx), rows = [];
    place.forEach(p => { let r = 0; while (rows[r] != null && p.cx - rows[r] < 2 * half) r++; rows[r] = p.cx; p.row = r; });
    const rowOf = {}, cxOf = {}; place.forEach(p => { rowOf[p.i] = p.row; cxOf[p.i] = p.cx - p.lx; });
    G.lanes.forEach((l, i) => { l.to = xOf(l.v, line);
      const t = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.33), new THREE.MeshBasicMaterial({ map: boardTex(l.label, 300, 210, false, i === rightLane ? '#2e9b47' : i === G.chosen ? '#c8452f' : null), transparent: true, opacity: 0, depthTest: false }));
      t.renderOrder = 5; t.scale.setScalar(BS()); t.position.set(cxOf[i], 2.5 + BS() * (1.4 + rowOf[i] * 1.45), 0.4); G.lanG[i].add(t); G.tags.push(t); if (l.board) l.board.visible = false;
      t.userData.right = i === rightLane; });
    /* review 9 (the pile-up): a rope board a channel now stands on gives way to the channel's own number */
    G.boards.forEach(b => { if (G.lanes.some(l => Math.abs(l.to - b.position.x) < 1.5 * BS())) b.visible = false; });
    G.lanes.forEach((l, i) => { if (!l.deep) return; const m = l.deep.material;
      if (i === rightLane) { m.color.setHex(0x0f3a55); m.opacity = 0.75; } else { m.map = T.sand; m.color.setHex(0xe2cc94); m.opacity = 0.55; m.needsUpdate = true; } });
    G.reveal = 0;
  }

  /* ---------- the run ---------- */
  const st = { speed: 0, want: 10, ride: false, paused: false, x: 0, xTo: 0, bump: 0, slow: 0, zoom: 0, frames: 0, clock: 0, calm: false, rapids: 0, rapidsTo: 0,
    vx: 0, inX: 0, hard: false, brake: false, go: false, auto: 0, drift: 0, edge: 0, minNear: 99 };   /* G-WATER 12-22 GAME LOOP FIRST: he pilots the boat (inX: his steering, hard: rowing hard, go: he rowed on at this rope) */
  let onWave = null, onNear = () => {}, onPass = () => {}, onBump = () => {}, onCommit = () => {}, onSnag = () => {};
  function setMood(ch) { M = MOODS[ch] || MOODS.c1; skyU.top.value.setHex(M.top); skyU.hor.value.setHex(M.hor); skyU.glow.value.setHex(M.sun); scene.fog.color.setHex(M.fog);
    land.forEach(p => { p.s = 0; }); scene.fog.near = M.near || 50; scene.fog.far = M.far || 320; sun.color.setHex(M.sun); sun.intensity = M.sunI; hemi.intensity = M.hemi; waterMat.color.setHex(M.water).lerp(new THREE.Color(0xffffff), 0.45); seedProps(); placeChunks(true); }
  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 70 : 56; camera.updateProjectionMatrix();
    /* the whole rope (both banks' boards) in view when the boat waits at it, also on a narrow phone: pull the camera back */
    const half = Math.tan(camera.fov * Math.PI / 360) * camera.aspect, need = (RA + 1.6) / half;
    cam.k = Math.max(1, (need - AGROUND) / 9.5); cam.fx = camera.aspect < 0.8 ? 0.15 : 0.7;
    cam.push = Math.max(0, Math.min(3, AGROUND + 9.5 * cam.k - need * 1.08)); }   /* MONDAY 2026-12-22: at the rope the camera moves in as far as the whole rope still fits */
  const cam = { k: 1, fx: 0.7, push: 0, f: 0 };
  const BS = () => Math.min(1.7, Math.pow(cam.k, 0.9));   /* boards grow when the camera pulls back (a phone), so the numbers stay readable */
  addEventListener('resize', resize);
  let last = performance.now(); const ar = { k: 1, sum: 0, n: 0 };
  function frame(now) {
    const raw = now - last, dt = Math.min(0.05, raw / 1000); last = now; st.frames++;
    /* G-WATER rapids: adaptive resolution. The scene is bound by pixels (water, banks, sky are lit per pixel): when frames take
       over 40 ms (under 25 fps), draw fewer pixels, down to 55%; step back up when there is room. Fast machines keep full quality. */
    if (!st.paused && raw < 1000) { ar.sum += raw; ar.n++; if (ar.n >= 24) { const avg = ar.sum / ar.n; ar.sum = ar.n = 0;
      const to = avg > 40 ? Math.max(0.55, ar.k * 0.8) : avg < 22 && ar.k < 1 ? Math.min(1, ar.k * 1.12) : ar.k;
      if (Math.abs(to - ar.k) > 0.01) { ar.k = to; renderer.setPixelRatio(pr * ar.k); resize(); } } }
    if (!st.paused) {
      st.clock += dt;
      const wait = st.rapids > 0.5 ? COMMIT + 0.8 : WAIT;   /* in the rapids the boat never quite stops: it keeps drifting toward the rope until just before the line */
      if (st.hard) st.go = true;   /* rowing hard toward a rope means he rows on through it: a fluent boy never stops */
      const wv = waveS(), WW = 9;   /* G-WATER rapids: the boat eases up to a flood wave and waits until he rows, like a rope */
      const hold = wv != null && !st.go ? Math.max(0.08, Math.min(1, (wv - Tr - WW) / 18)) : G && G.stuck && !G.freed ? 0 : G && !G.done && G.chosen < 0 && !st.go ? Math.max(st.rapids > 0.5 ? 0.04 : 0.08, Math.min(1, (G.s - Tr - wait) / 18)) : 1;   /* he has not rowed on: the boat eases up to the rope and waits, no clock while he thinks */   /* he has not steered yet: the boat eases up to the rope and waits */
      st.rapids += (st.rapidsTo - st.rapids) * Math.min(1, dt * 0.8);
      { const atRope = G && !G.done && G.s - Tr < 36, want = atRope || dock.on ? 0 : Math.sin(Tr * 0.012) * 0.0007 * (1 + st.rapids * 0.6); bendU.value += (want - bendU.value) * Math.min(1, dt * (want === 0 ? 1.6 : 0.5)); }
      const cruise = G && !G.done && G.chosen < 0 && G.s - Tr > 34 && !st.calm ? 1.3 : 1;   /* G-WATER-9 flow: open water between ropes goes by quicker */
      const target = st.ride ? st.want * (1 + st.rapids * 0.35) * hold * cruise * (st.slow > 0 ? 0.35 : 1) * (st.zoom > 0 ? 1.6 : 1) * (st.hard ? 1.3 : 1) * (st.brake ? 0.4 : 1) : 0;
      st.speed += (target - st.speed) * Math.min(1, dt * (st.slow > 0 ? 6 : 1.6));
      st.slow -= dt; st.zoom -= dt; if (st.zoom > 0 && G && !G.done && G.near && G.chosen < 0) st.zoom = 0;   /* a boost never eats reading time */
      Tr += st.speed * dt;
      /* HE STEERS: holding a side slides the boat; the current pushes it off line (more in white water, none in Calm water, little
         while he waits at a rope so it never pulls him out of a channel while he thinks); the bank bumps and slows him */
      if (st.auto > 0 || (G && G.stuck && !G.freed) || dock.on) { st.auto -= dt; st.vx = 0; st.drift = 0; st.x += (st.xTo - st.x) * Math.min(1, dt * 3.2); }
      else {
        const sp = Math.min(1, st.speed / 6), atRope = G && !G.done && G.s - Tr < 30 ? 0.3 : 1;
        st.drift = st.calm || (fk.on && !fk.side) ? 0 : ((Math.sin(Tr * 0.031) * 0.8 + Math.sin(Tr * 0.013 + 1.3) * 0.5) * (1 + st.rapids * 1.6 + (st.flood ? 1.1 : 0)) - st.x * 0.12) * sp * atRope;   /* rev1: the current pushes, but never pins him to a bank */
        const fine = G && !G.done && G.near && G.chosen < 0 ? 0.5 : 1;   /* rev1: finer steering at a rope, where channels can sit close */
        st.vx += (st.inX * LAT * fine - st.vx) * Math.min(1, dt * 7);
        st.x += (st.vx + st.drift) * dt;
        const lim = RW - 1.7; st.edge -= dt;
        if (Math.abs(st.x) > lim) { st.x = Math.sign(st.x) * lim; st.vx = 0; if (st.speed > 3 && st.edge <= 0) { st.edge = 0.9; st.bump = 0.4; st.slow = 0.35; foam(st.x + Math.sign(st.x) * 1.2, -0.5, 16, 1, 1.2); onSnag('bank'); } }
        st.xTo = st.x;
      }
      /* the gate: armed when near enough to read; passed when the boat reaches the rope */
      if (G && !G.done) { const d = G.s - Tr;
        if (!G.near && d < 30) { G.near = true; st.minNear = 99; onNear(); }
        if (G.near && G.chosen < 0) { st.minNear = Math.min(st.minNear, st.speed);
          const ln = nearLane(); G.ring.visible = ln >= 0 && Math.abs(G.lanG[ln].position.x - st.x) < ringReach(ln); if (G.ring.visible) { G.ring.position.x = G.lanG[ln].position.x; const k = (1 + Math.sin(st.clock * 5) * 0.06) * Math.max(1, BS()); G.ring.scale.set(k, k, k); }
          if (d <= COMMIT && !G.stuck) { st.go = false; onCommit(ln); if (G.chosen < 0) { Tr = G.s - COMMIT; st.speed = 0; } else G.ring.visible = false; } }   /* the channel he is in at the line is his answer */
        if (G.chosen >= 0 && G.ok && d <= 0.5) { G.done = true; G.boards.concat(G.tags).forEach(o => { o.visible = false; }); G.lanes.forEach(l => { if (l.board) l.board.visible = false; }); if (G.buoy) G.buoy.visible = false; if (G.ppl) G.ppl.visible = true; onPass(true); }   /* through: the number boards drop away so they never fill the camera */
        if (G.chosen >= 0 && !G.ok && d <= AGROUND) { G.done = true; G.stuck = true; Tr = G.s - AGROUND; st.speed = 0; st.bump = 0.6; foam(st.x, -1.2, 30, 2.2, 1.4); onPass(false); } }
      if (G && G.stuck && !G.freed) { Tr = G.s - AGROUND; st.speed = 0; }
      if (st.flood) { const a = rainG.attributes.position.array; for (let i = 1; i < a.length; i += 6) { a[i] -= dt * 22; if (a[i] < 0) a[i] += 16; a[i + 3] = a[i] + 0.7; } rainG.attributes.position.needsUpdate = true; rain.position.x = st.x; }
      if (wv != null && !st.go && wv - Tr < WW) { Tr = wv - WW; st.speed = 0; }
      if (G && G.buoy) G.buoy.position.y = 0.55 + Math.sin(st.clock * 2.6) * 0.09;   /* the start buoy bobs */
      if (G && !G.done && G.chosen < 0 && !st.go && G.s - Tr < (st.rapids > 0.5 ? COMMIT + 0.8 : WAIT)) { Tr = G.s - (st.rapids > 0.5 ? COMMIT + 0.8 : WAIT); st.speed = 0; }
      if (G && st.rapids > 0.3) G.group.rotation.z = Math.sin(st.clock * 2.6) * 0.03 * st.rapids;   /* the rope swings in the white water */
      windU.value = st.clock;
      if (G && G.ppl) { if (G.slump > 0) { G.slump -= dt; G.ppl.position.y = G.ppl.userData.y0 - 0.22 * Math.min(1, G.slump * 2); G.ppl.material.rotation = 0.1 * Math.min(1, G.slump * 2); } else if (G.cheer > 0) { G.cheer -= dt; G.ppl.position.y = G.ppl.userData.y0 + Math.abs(Math.sin(G.cheer * 9)) * 0.45; G.ppl.material.rotation = Math.sin(G.cheer * 12) * 0.08; } else { G.ppl.position.y = G.ppl.userData.y0 + Math.sin(st.clock * 1.5) * 0.03; G.ppl.material.rotation = 0; } }
      if (G) { G.group.position.z = -(G.s - Tr);
        if (G.reveal != null && G.reveal < 1) { G.reveal = Math.min(1, G.reveal + dt * 1.4); setMist((G.mist || 0) * (1 - G.reveal));
          G.lanes.forEach((l, i) => { G.lanG[i].position.x += (l.to - G.lanG[i].position.x) * Math.min(1, dt * 4); G.tags[i].material.opacity = Math.min(1, G.reveal * 1.6); }); }
        if (G.res) { const r = G.res; if (r.fade > 0 && r.fade < 1) { r.fade = Math.min(1, r.fade + dt * 1.6); r.spray.material.opacity = 1 - r.fade; }
          r.man.position.y = r.man.userData.y0 + (r.ok ? 0 : Math.abs(Math.sin(st.clock * 6)) * 0.15);   /* if he was missed, he waves */
          if (r.ok && G.s - Tr < 3 && !r.fly) { r.fly = 1e-3; }   /* the boat reaches him: he steps aboard */
          if (r.fly > 0 && r.fly < 1) { r.fly = Math.min(1, r.fly + dt * 3); r.man.position.x += (st.x - r.man.position.x) * Math.min(1, dt * 8); r.man.position.y = r.man.userData.y0 + Math.sin(r.fly * Math.PI) * 1.6;
            if (r.fly >= 1) { r.man.visible = false; aboard(); foam(st.x, -0.5, 14, 1, 1); } } }
        if (G.s - Tr < (G.ok ? -5 : -14)) killGate(); }
      /* river rocks he steers around */
      for (const L of snags) { if (!L.live) continue; const d = L.s - Tr; L.m.position.set(L.x, -0.35 + Math.sin(st.clock * 1.5 + L.s) * 0.03, -d);
        if (!L.hit && d < 1.4 && d > -1.4 && Math.abs(L.x - st.x) < 1.8) { L.hit = true; st.slow = 0.8; st.bump = 0.6; st.vx = Math.sign(st.x - L.x || 1) * LAT * 0.8; foam(L.x, -0.8, 30, 1.6, 1.8); onSnag('rock'); }
        if (!L.hit && d < -1.4 && !L.told) { L.told = true; onSnag('dodged'); }
        if (d < -12) { L.live = false; L.m.visible = false; } }
      /* logs */
      for (const L of logs) { if (!L.live) continue; const d = L.s - Tr; L.m.position.set(L.x + Math.sin(st.clock * 0.7 + L.s) * 0.2, -0.05 + Math.sin(st.clock * 2 + L.s) * 0.06, -d); L.m.rotation.z = Math.sin(st.clock * 1.4 + L.s) * 0.05;
        if (L.wave) { if (!L.hit && !L.wave.done && d < 1.2 && d > -1.2 && Math.abs(L.x - st.x) < 2.1) { L.hit = true; L.wave.done = true; L.m.visible = false; foam(L.x, -1, 34, 1.8, 1.8);
            logs.forEach(o => { if (o.wave === L.wave && o !== L) o.gone = true; }); if (waveS() != null && !st.hard) st.go = false; if (onWave) onWave(L.key); }   /* G-WATER-12: another row waits: the boat eases up to it again unless he is rowing hard */
          else if (!L.wave.done && d < -1.6 && logs.filter(o => o.wave === L.wave).every(o => o.s - Tr < -1.6)) { L.wave.done = true; logs.forEach(o => { if (o.wave === L.wave) o.gone = true; });   /* the row he let go by sinks, as the other crate does after a hit, so row 2 stays clear */
            if (waveS() != null && !st.hard) st.go = false; if (onWave) onWave(null); }   /* he caught none: no answer */
          if (L.gone) { L.m.position.y -= 0.6; L.m.visible = d > -3 && L.m.position.y > -2; }
          if (d < -12) { L.live = false; L.m.visible = false; L.wave = null; L.gone = false; } continue; }
        if (!L.hit && d < 1.2 && d > -1.2 && Math.abs(L.x - st.x) < 1.9) { L.hit = true; L.m.visible = false; if (!L.good) { st.slow = 0.9; st.bump = 0.5; } foam(L.x, -1, 30, 1.6, 1.6); onBump(true, L.good, L.label); }
        if (!L.hit && d < -1.2 && !L.told) { L.told = true; onBump(false, L.good, L.label); }
        if (d < -12) { L.live = false; L.m.visible = false; } }
      placeRival(dt); placeFast(dt);
      placeChunks(false); placeProps(); placeDock(); placeFork(dt); placeLock(dt); placeHarbour(dt);
      /* water flows toward him and swells */
      T.water.offset.y = -Tr / 340 * 30 * 1;
      const wp = water.geometry.attributes.position; for (let i = 0; i < wp.count; i++) { const x = wBase[i * 3], y = wBase[i * 3 + 1]; wp.setZ(i, (Math.sin(x * 0.6 + st.clock * 1.6 + y * 0.2) * 0.07 + Math.sin(y * 0.35 - st.clock * 2.2) * 0.06) * (1 + st.rapids * 3.5)); }
      if (st.rapids > 0.3 && Math.random() < st.rapids * 0.9) foam((Math.random() - 0.5) * RW * 1.8, -8 - Math.random() * 30, 6, 1.2, 0.8);   /* white water all over the rapids */
      wp.needsUpdate = true;
      /* the wake */
      if (st.speed > 1) foam(st.x + (Math.random() < 0.5 ? -1 : 1) * 1.1, 1.6, st.speed > 9 ? 3 : 1, 0.4, 0);
      for (let i = 0; i < NW; i++) { const w = wakeV[i]; if (w.life > 0) { w.life -= dt; w.x += w.vx * dt; w.z += (w.vz + st.speed * 0.2) * dt; w.y += (w.vy || 0) * dt; w.vy = (w.vy || 0) - 4 * dt; if (w.y < 0.02) { w.y = 0.02; w.vy = 0; } } else w.y = -5;
        wakeP[i * 3] = w.x; wakeP[i * 3 + 1] = w.y; wakeP[i * 3 + 2] = w.z; }
      wakeG.attributes.position.needsUpdate = true;
      if (sandMat.opacity > 0 && G == null) sandMat.opacity = Math.max(0, sandMat.opacity - dt);
      if (G && G.sandX != null) sandBar.position.set(G.sandX * 0.9, 0.02, G.group.position.z + AGROUND - 1.2);
    }
    /* the boat bobs and leans into its turn */
    const lean = st.auto > 0 ? (st.xTo - st.x) * 0.08 : (st.vx + st.drift) * 0.035;
    st.bump = Math.max(0, st.bump - dt);
    boatRoot.position.set(st.x, lk.lift + Math.sin(st.clock * 2.4) * 0.06 + (st.bump > 0 ? Math.sin(st.bump * 40) * 0.08 : 0), 0);
    boatRoot.rotation.set(Math.sin(st.clock * 1.7) * 0.02 + (st.zoom > 0 ? -0.04 : 0), 0, -lean + Math.sin(st.clock * 1.3) * 0.02);
    st.kick = Math.max(0, (st.kick || 0) - dt);
    { const fw = G && !G.done && G.near && st.rapids < 0.5 ? 1 : 0; cam.f += (fw - cam.f) * Math.min(1, dt * 1.5); }
    camera.position.set(st.x * cam.fx, lk.lift + 4.4 * cam.k - 0.4 * cam.f + Math.sin(st.kick * 30) * st.kick * 0.25, 9.5 * cam.k - cam.push * cam.f - st.kick * 1.2); camera.lookAt(st.x * cam.fx * 0.7, lk.lift + 1.2 - 0.2 * cam.f, -16);
    /* REV-GORGE-4 MUST (phone): a channel's number board is never cut by the screen edge ('−4.5' read as '4.5'): slide it in, whole */
    if (G && !G.done && G.tags.length) { camera.updateMatrixWorld(); const w = canvas.clientWidth || innerWidth, v = new THREE.Vector3(), pad = 6;
      G.tags.forEach(t => { if (!t.visible) return; t.getWorldPosition(v); const hw = 0.95 * t.scale.x, a = v.clone(), b = v.clone(); a.x -= hw; b.x += hw; a.project(camera); b.project(camera);
        if (a.z > 1 || b.z > 1) return; const L = (a.x + 1) / 2 * w, Rt = (b.x + 1) / 2 * w, ppu = (Rt - L) / (2 * hw); if (!(ppu > 0)) return;
        if (L < pad) t.position.x += (pad - L) / ppu; else if (Rt > w - pad) t.position.x -= (Rt - w + pad) / ppu; }); }
    const r0 = performance.now(); renderer.render(scene, camera); st.rMs = (st.rMs || 0) * 0.9 + (performance.now() - r0) * 0.1; st.jMs = (st.jMs || 0) * 0.9 + (r0 - now) * 0.1;
    requestAnimationFrame(frame);
  }
  resize(); setMood('c1'); requestAnimationFrame(frame);

  return {
    setMood, resize,
    speed(v) { st.want = v; }, ride(on) { st.ride = !!on; if (!on) st.speed = 0; }, calm(on) { st.calm = !!on; },
    pause(on) { st.paused = !!on; last = performance.now(); }, isPaused: () => st.paused,
    spawnGate, gatesUp: () => !!(G && !G.done && G.near), lanes: () => (G && !G.done ? G.lanes.length : 0), keys: () => (G ? G.lanes.map(l => l.key) : []),
    /* he chose a lane: the boat steers there; on a wrong one the water is shallow (a sand bar shows) and the boat scrapes and slows */
    commit(lane, ok, rightLane, fast) { if (!G || G.chosen >= 0) return; G.chosen = lane; G.ok = ok; st.xTo = G.lanG[lane].position.x * 0.98; st.auto = 1.1; st.go = false; if (G.ring) G.ring.visible = false;
      if (ok && fast) st.zoom = 1.4;
      if (!ok) { G.sandX = G.lanes[lane].x; sandMat.opacity = 0.75; G.right = rightLane; G.slump = 1.4; }   /* the bank group slumps for a moment */
      else { G.cheer = 2.2; const lx = G.lanes[lane].x; setTimeout(() => { foam(lx - 0.75, -11, 26, 0.5, 3.2); foam(lx + 0.75, -11, 26, 0.5, 3.2); }, 250); setTimeout(() => { foam(st.x, -1, 40, 2.4, 2.2); st.kick = 0.35; }, 600); }
      if (G.res) { const r = G.res, x = G.lanes[rightLane].x; r.x = x; r.man.position.x = x; r.raft.position.x = x; r.man.visible = r.raft.visible = true; r.fade = 1e-3; r.ok = ok; }
      reveal(rightLane); },
    gateDist: () => (G ? G.s - Tr : null),
    clear() { killGate(); sandMat.opacity = 0; fast.live = false; fast.m.visible = false; snags.forEach(l => { l.live = false; l.m.visible = false; }); },
    /* after a miss: he rows off the sand and through the right channel (no new answer: the game already counted the miss) */
    free() { if (!G || !G.stuck || G.freed) return; G.freed = true; st.xTo = G.lanes[G.right].x * 0.98; st.slow = 0.8; st.auto = 3; },
    laneAt(cx) { if (!G || G.done) return -1; let best = -1, bd = 1e9; G.lanes.forEach((l, i) => { const p = screenAt(G.lanG[i].position.x, G.group.position.z); const d = Math.abs(p.x - cx); if (d < bd) { bd = d; best = i; } }); return best; },
    screenOf(i) { if (!G || !G.lanG[i]) return null; return screenAt(G.lanG[i].position.x, G.group.position.z); },
    boatScreen() { return screenAt(st.x, -1); },
    steer(dir) { st.vx = dir * LAT; return true; },   /* one nudge (older callers); held steering is input() */
    /* his controls, every frame they change: x -1 / 0 / 1 (held left, nothing, held right), hard = rowing hard (Up), brake = back-paddling (Down) */
    input(x, hard, brake) { st.inX = x; st.hard = !!hard; st.brake = !!brake; },
    row() { st.go = true; },   /* he rows on through the rope (Row button, Space, Enter) */
    linedUp: nearLane, waiting: () => !!(G && !G.done && G.near && G.chosen < 0 && st.speed < 0.6), flew: () => st.minNear > 4,
    onCommit(f) { onCommit = f; }, onSnag(f) { onSnag = f; },
    /* a river rock to steer around between ropes (no score: a bump just slows the boat) */
    snag() { if (st.calm) return false; const L = snags.find(l => !l.live); if (!L) return false; L.live = true; L.hit = false; L.told = false; L.s = Tr + 42;
      L.x = Math.max(-RW + 2.2, Math.min(RW - 2.2, st.x + (Math.random() - 0.5) * 2)); L.m.visible = true; return true; },
    /* a crate with a number: good = it equals his last answer (catch it), else a look-alike (steer around it) */
    /* G-WATER rapids mission, stage 2 (Flood rescue): three crates float in the three channels at once, each with a number;
       the one he steers into is his answer (onWave(key)); if he lets all three go by, onWave(null) and nothing is judged */
    /* G-WATER-12 two rows on one stretch: items may carry row 0/1; each row is its own wave (its own answer), row 1 floats ROW2 m behind row 0 */
    crateWave(list, dist) { st.go = false; logs.forEach(l => { if (l.live && l.wave && l.wave.done && (l.hit || l.gone || l.s - Tr < -1.6)) { l.live = false; l.m.visible = false; l.wave = null; l.gone = false; } });   /* a row that is over gives its crates back at once */
      const free = logs.filter(l => !l.live); if (free.length < list.length) return false; const ws = [{ done: false }, { done: false }], ROW2 = 14;
      const rowOf = list.map(c => c.row || 0), nIn = r => rowOf.filter(x => x === r).length, at = list.map((c, i) => rowOf.slice(0, i).filter(x => x === rowOf[i]).length);
      list.forEach((c, i) => { const L = free[i], r = rowOf[i], n = nIn(r); L.live = true; L.hit = false; L.told = true; L.gone = false; L.wave = ws[r]; L.key = c.key; L.label = c.label; L.good = false; L.s = Tr + (dist || 60) + r * ROW2; L.x = (n === 2 ? [-3.4, 3.4] : [-4.6, 0, 4.6])[at[i]];
        if (L.bd.material.map) L.bd.material.map.dispose(); L.bd.material.map = boardTex(c.label, 300, 210, false, c.glow ? '#e0a400' : null); L.bd.material.needsUpdate = true; L.bd.scale.setScalar(1.5 * BS()); L.bd.position.y = 1.4 + 0.7 * BS(); L.m.visible = true; });
      return true; },
    waveLanes: () => logs.filter(l => l.live && l.wave && !l.wave.done).map(l => ({ key: l.key, x: l.x, d: l.s - Tr })),
    waveSeen: () => logs.filter(l => l.live && l.wave).map(l => ({ key: l.key, d: +(l.s - Tr).toFixed(1), shown: l.m.visible, done: !!l.wave.done })),   /* test read: crates still on the water, done rows included */
    onWave(f) { onWave = f; },
    crate(label, good) { if (st.calm) return false; const L = logs.find(l => !l.live); if (!L) return false; L.live = true; L.hit = false; L.told = false; L.good = !!good; L.label = label; L.s = Tr + 40;
      L.x = Math.max(-RW + 2.5, Math.min(RW - 2.5, st.x + (Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.5 ? 0 : 3)));
      if (L.bd.material.map) L.bd.material.map.dispose(); L.bd.material.map = boardTex(label, 300, 210); L.bd.material.needsUpdate = true; L.bd.scale.setScalar(1.5 * BS()); L.bd.position.y = 1.4 + 0.7 * BS(); L.m.visible = true; return true; },
    crateAhead: () => logs.some(l => l.live && l.s - Tr > -1),
    logAhead: () => logs.some(l => l.live && l.s - Tr > -1) || snags.some(l => l.live && l.s - Tr > -1) || (fast.live && fast.s - Tr > -2),
    /* G-WATER pass 2: rock formations that change (never the same one twice in a row): 'one' in his line, 'pair' a gap he must find,
       'slalom' one then the other side, 'chicane' three in turn. Returns how many rocks it placed. */
    rocks(kind) { if (st.calm) return 0; const free = snags.filter(l => !l.live), lim = RW - 2.4, cl = v => Math.max(-lim, Math.min(lim, v));
      const put = (s, x) => { const L = free.shift(); if (!L) return 0; L.live = true; L.hit = false; L.told = false; L.s = Tr + s; L.x = cl(x); L.m.visible = true; return 1; };
      const side = Math.random() < 0.5 ? -1 : 1, x0 = cl(st.x + (Math.random() - 0.5) * 1.5);
      if (kind === 'pair') { const gap = cl((Math.random() - 0.5) * 9); return put(44, gap - 2.6) + put(44, gap + 2.6) + (Math.abs(gap) < 4 ? put(44, gap - side * 5.4) : 0); }
      if (kind === 'slalom') return put(40, x0) + put(52, cl(x0 + side * 4.2));
      if (kind === 'chicane') return put(38, x0) + put(48, cl(x0 + side * 3.8)) + put(58, cl(x0 - side * 0.4));
      return put(42, x0); },
    /* the fast water: a right answer opens it, 2.5 to 4.5 m to one side, about 2.5 s ahead */
    fastWater() { if (st.calm || fast.live) return false; const side = st.x > 4 ? -1 : st.x < -4 ? 1 : (Math.random() < 0.5 ? -1 : 1);
      fast.x = Math.max(-RW + 2.4, Math.min(RW - 2.4, st.x + side * (2.5 + Math.random() * 2))); fast.s = Tr + 30; fast.live = true; fast.hit = false; fast.m.visible = true; return true; },
    onFast(f) { onFast = f; }, onRival(f) { onRival = f; }, onGull(f) { onGull = f; },
    /* the race: on at the start of a run (he pushes off a little ahead), off at the end; lead() > 0 when Yossi is ahead */
    rival(on, v) { rv.on = !!on; rv.root.visible = !!on; if (on) { rv.off = 0; rv.s = Tr + 22; rv.x = -4.6; rv.lead = -1; rv.v = v || rv.v; rv.gull = null; } else { gullS.visible = false; rv.gull = null; } },
    rivalSpeed(v) { rv.v = v; },
    rivalGain(m) { if (rv.on) rv.s += m; },   /* a scrape on the sand: he slips by while Yossi pushes off (never time while he thinks) */
    race: () => (rv.on ? { gap: Tr - rv.s, lead: rv.lead, x: rv.x, visible: rv.root.visible } : null),
    gull() { if (!rv.on || st.calm || rv.gull || (G && G.res && !G.done && G.chosen < 0)) return false; const d = rv.s - Tr; if (d < 6 || d > 60) return false; rv.gull = { t: 0, said: false }; return true; },
    onNear(f) { onNear = f; }, onPass(f) { onPass = f; }, onBump(f) { onBump = f; },
    clock: () => st.clock, zooming: () => st.zoom > 0,
    /* the rapids (the run's last stretch): faster water, white caps, the sky darker */
    /* the shul's place: 0 at the top of the river, 1 at the harbour */
    /* review 5: each rope passed in the gorge, its walls close in a little more */
    gorgeStep() { gorge.kTo = Math.min(1, gorge.kTo + 0.2); },
    cargo(k) { if (cargoSt.torah) cargoSt.torah.visible = k === 'torah'; if (cargoSt.wood) cargoSt.wood.visible = k === 'wood'; if (cargoSt.oil) cargoSt.oil.visible = k === 'oil'; if (cargoSt.books) cargoSt.books.visible = k === 'books'; },
    fork(open, cb) { fk.open = !!open; fk.cb = cb; fk.side = 0; fk.told = false; fk.fresh = false; fk.pushed = 0; fk.on = true; fk.s = Tr + 52; fk.jam.visible = !fk.open; forkSigns(); fk.g.visible = true; st.ride = true; st.xTo = 0; st.auto = 1.4; },
    forkState: () => (fk.on ? { d: fk.s - Tr, side: fk.side, open: fk.open } : null),
    /* the lock (proof 8): line = the rope's own line { lo, hi, tick }; cb('ready') when the boat is inside, cb('past') when it has left */
    lock(line, cb) { killGate(); lk.max = Math.round((line.hi - line.lo) / line.tick); lk.n = 0; lk.k = 0; lk.ready = false; lk.free = false; lk.rearK = 0; lk.frontK = 0; lk.cb = cb;
      if (lk.gauge.material.map) lk.gauge.material.map.dispose(); lk.gauge.material.map = gaugeTex(line); lk.gauge.material.needsUpdate = true;
      lk.s = Tr + 40; lk.on = true; lk.g.visible = true; st.xTo = 0; st.auto = 1.6; },
    lockPour(dn) { if (!lk.on || !lk.ready || lk.free) return lk.n; const n = Math.max(0, Math.min(lk.max, lk.n + dn)); if (n !== lk.n) { lk.n = n; if (dn > 0) foam(-3, lk.g.position.z - 10.6, 18, 3, 1.4); } return lk.n; },
    lockSet(n) { if (lk.on) lk.n = Math.max(0, Math.min(lk.max, n)); },
    lockOpen() { if (lk.on) lk.free = true; },
    lockOff() { lk.on = false; lk.g.visible = false; lk.cb = null; lk.n = 0; lk.k = 0; },   /* a new run never meets an old lock */
    /* THE HARBOUR: harbour(line, n) builds the wall with n marks; hbHook(label) hangs the next crate; hbMove(dk) moves it one mark; hbDrop() puts it down */
    harbour(line, n) { hbOff(); camera.updateMatrixWorld(); const D = 11, hh = D * Math.tan(camera.fov * Math.PI / 360), hw = hh * camera.aspect, tall = camera.aspect < 0.8;
      hb.n = n; hb.w = Math.min(hw * 2 * 0.86, hh * 2 * 1.5) * (1 - 0.08); hb.cs = hb.w * (tall ? 0.22 : 0.1); const W2 = hb.w / (1 - 0.08), ph = W2 * (tall ? 0.2 : 0.1);
      hb.g = new THREE.Group(); hb.g.position.copy(new THREE.Vector3(0, -hh * (tall ? 0.04 : 0.3), -D).applyMatrix4(camera.matrixWorld)); hb.g.quaternion.copy(camera.quaternion);
      const wood = new THREE.Mesh(new THREE.PlaneGeometry(W2 * 1.04, ph * 1.6 + hh), new THREE.MeshBasicMaterial({ map: T.planks, color: 0xb08a5a, transparent: true, depthTest: false, depthWrite: false })); wood.position.set(0, -ph * 0.8 - hh / 2 + ph * 0.3, -0.05); wood.renderOrder = 9; hb.g.add(wood);
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(W2, ph), new THREE.MeshBasicMaterial({ map: wallTex(line, n, W2, ph, tall), transparent: true, depthTest: false, depthWrite: false })); plate.position.set(0, -ph * 0.3 + ph * 0.0, 0); plate.renderOrder = 10; hb.g.add(plate); hb.plate = plate; hb.wood = wood;
      hb.top = ph * 0.2 + ph * 0.02; hb.lineY = 0;
      const ag = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1, 1, 0), new THREE.Vector3(1, 1, 0), new THREE.Vector3(0, 0, 0)]); ag.setIndex([0, 2, 1]);
      hb.arrow = new THREE.Mesh(ag, new THREE.MeshBasicMaterial({ color: 0xf5a623, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })); hb.arrow.scale.setScalar(hb.cs * 0.22); hb.arrow.position.set(0, hb.top + 0.02 * hb.cs, 0.03); hb.arrow.renderOrder = 13; hb.g.add(hb.arrow);
      hb.rope = new THREE.Mesh(new THREE.PlaneGeometry(0.06 * hb.cs, hh), new THREE.MeshBasicMaterial({ map: T.rope, color: 0x8a6a3a, transparent: true, depthTest: false, depthWrite: false })); hb.rope.position.set(0, hb.top + hb.cs * 0.75 + hb.cs + hh / 2, -0.01); hb.rope.renderOrder = 10; hb.g.add(hb.rope);
      hb.arrow.visible = hb.rope.visible = false; scene.add(hb.g); hb.on = true; return true; },
    hbHook(label, k) { if (!hb.on) return; hb.k = k || 0; hb.hx = hbX(hb.k); hb.hook = hbCrate(label); hb.hook.position.set(hb.hx, hb.top + hb.cs * 0.75, 0); hb.arrow.visible = hb.rope.visible = true; },
    hbMove(dk) { if (!hb.hook) return hb.k; hb.k = Math.max(0, Math.min(hb.n, hb.k + dk)); return hb.k; },
    hbDrop() { if (!hb.hook) return null; const m = hb.hook, p = { m, k: hb.k, x: hb.hx, y: hb.cs * 0.75 }; hb.put.push(p); hb.hook = null; hb.arrow.visible = hb.rope.visible = false; return hb.put.length - 1; },
    /* a tap on the wall: the mark nearest the tap (he still reads the line; the crate goes only where he taps) */
    hbPick(cx, cy) { if (!hb.on || !hb.hook) return null; const r = canvas.getBoundingClientRect(), rc = new THREE.Raycaster();
      rc.setFromCamera(new THREE.Vector2((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
      const h = rc.intersectObjects([hb.plate, hb.wood], false)[0]; if (!h) return null; const x = hb.g.worldToLocal(h.point.clone()).x;
      const k = Math.round((x + hb.w / 2) / hb.w * hb.n); if (k < 0 || k > hb.n) return null; hb.k = k; return k; },
    hbAt(k) { if (!hb.on) return null; const v = new THREE.Vector3(hbX(k), -0.1 * (hb.plate.geometry.parameters.height), 0); hb.g.localToWorld(v); v.project(camera); const r = canvas.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; },   /* test read: where mark k is on the screen */
    hbFix(i, k) { const p = hb.put[i]; if (p) { p.k = k; p.slow = true; } },
    hbOff,
    hbState: () => (hb.on ? { n: hb.n, k: hb.k, hook: !!hb.hook, put: hb.put.map(p => ({ k: p.k, x: +p.x.toFixed(2) })) } : null),
    lockState: () => (lk.on ? { d: lk.s - Tr, n: lk.n, max: lk.max, k: lk.k, ready: lk.ready, free: lk.free, lift: lk.lift, front: lk.frontK } : null),
    tagBoxes() { if (!G || G.done) return []; const w = canvas.clientWidth || innerWidth, v = new THREE.Vector3(); return G.tags.filter(t => t.visible && t.material.opacity > 0.3).map(t => { t.getWorldPosition(v); const hw = 0.95 * t.scale.x, a = v.clone(), b = v.clone(); a.x -= hw; b.x += hw; a.project(camera); b.project(camera); return [Math.round((a.x + 1) / 2 * w), Math.round((b.x + 1) / 2 * w)]; }); },
    rivalBack(d) { if (rv.on) rv.s -= d; },
    dockOff() { dock.on = false; dock.g.visible = false; },
    goal(p) { goalSt.p = Math.max(0, Math.min(1.1, p)); },
    /* MONDAY 2026-12-22 (G-WATER): the end of a run: the shul looms close and the boat glides in to the dock, then the payoff */
    arrive(done) { killGate(); goalSt.p = 1.1; dock.s = Tr + 46; dock.on = true; dock.g.visible = true; st.ride = true; st.want = Math.max(st.want, 9); st.xTo = 1.2;
      let fired = false; const fin = () => { if (fired) return; fired = true; done && done(); };
      dock.done = fin; setTimeout(fin, 7000); },
    /* the flood (stage 2): brown water, grey sky, rain, a stronger push from the current */
    flood(on) { st.flood = !!on; rain.visible = !!on; waterMat.color.setHex(on ? 0xd9ad6c : M.water); waterMat.roughness = on ? 0.6 : 0.25; waterMat.emissive.setHex(on ? 0x6b4a22 : 0x000000); waterMat.emissiveIntensity = on ? 0.55 : 1; scene.fog.near = on ? 22 : (M.near || 50); scene.fog.far = on ? 170 : (M.far || 320); hemi.intensity = M.hemi * (on ? 0.75 : 1); const c = new THREE.Color(M.fog); if (on) c.lerp(new THREE.Color(0x6f747a), 0.55); scene.fog.color.copy(c);
      skyU.top.value.setHex(M.top); skyU.hor.value.setHex(M.hor); if (on) { skyU.top.value.lerp(new THREE.Color(0x4a5563), 0.6); skyU.hor.value.lerp(new THREE.Color(0x8a9096), 0.7); skyU.glow.value.lerp(new THREE.Color(0x9aa2aa), 0.8); } else skyU.glow.value.setHex(M.sun); sun.intensity = M.sunI * (on ? 0.5 : 1); },
    /* rescued crates ride on the deck: up to 4 show, stacked by the Torah */
    deck(n) { deckC.forEach((c, i) => { c.visible = i < n; }); },
    crew(n) { deckP.n = n; deckP.forEach((d, i) => { d.visible = i < n; }); },
    rescueState: () => (G && G.res ? { shown: G.res.man.visible, x: G.res.x, spray: G.res.spray.material.opacity, aboard: deckP.n } : { aboard: deckP.n }),
    /* a banked boost he fires: a surge of speed up to the next rope (never once he is reading a rope, never at a crate wave) */
    boost() { if ((G && !G.done && G.near && G.chosen < 0) || waveS() != null || st.paused) return false; st.zoom = 2.2; st.kick = 0.4; foam(st.x, -1, 60, 2.6, 2.8); return true; },
    rapids(on, boss, rock) { st.rapidsTo = on ? 1 : 0;
      const was = gorge.on; gorge.on = !!(on && (boss || rock != null));
      if (gorge.on && rock != null) walls.parts.forEach(p => { p.im.material.color.setHex(rock); });   /* G-WATER gorge: each chapter's gorge its own rock (grey, red, black, pale, slate) */ if (gorge.on && !was) { gorge.k = gorge.kTo = 0; wall.forEach(p => { p.s = Tr + 14 + p.off; });   /* the walls are there as the gorge starts */ }
      sun.intensity = M.sunI * (gorge.on ? 0.55 : 1); hemi.intensity = M.hemi * (gorge.on ? 0.7 : 1); const c = new THREE.Color(M.fog); if (on) c.lerp(new THREE.Color(0x8c9aa6), 0.45); scene.fog.color.copy(c); skyU.hor.value.setHex(M.hor); if (on) skyU.hor.value.lerp(new THREE.Color(0x9aa8b4), 0.4); },
    stats: () => ({ lowEnd, rMs: st.rMs, jMs: st.jMs, res: ar.k, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, frames: st.frames, speed: st.speed, Tr, x: st.x, vx: st.vx, drift: st.drift, go: st.go, near: G && !G.done && G.near ? G.s - Tr : null, lined: nearLane(), lanes: G ? G.lanes.map(l => ({ key: l.key, x: l.x })) : [], chosen: G ? G.chosen : -1, fast: fast.live ? { x: fast.x, d: fast.s - Tr } : null, rocks: snags.filter(l => l.live).map(l => ({ x: l.x, d: l.s - Tr })), rival: rv.on ? { d: rv.s - Tr, x: rv.x, lead: rv.lead } : null, boat: !!boatS, models: [boatS, pineS, rockS, peakS, lanS].map(Boolean) })
  };
  function screenAt(x, z) { const p = new THREE.Vector3(x, 0.5, z).project(camera), r = canvas.getBoundingClientRect(); return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height }; }
}
