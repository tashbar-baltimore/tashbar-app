/* v2/app/games/flight/world.js: THE VALLEY of The Valley Flight (2.0, seat C-GEO), in 3D (three.js, 2.0's own copy in v2/app/lib).
   The valley floor IS a coordinate grid: Zeidy's fields are the squares, the hedges between them are the grid lines, the across road
   is the x axis and the up road is the y axis, each with number posts 0-10. Every crossing is a real point. Zeidy's red mail plane
   circles above; he drops crates and lanterns on crossings, flies through sky gates, and lands on shaped fields.
   The world never judges: the game tells it what happened.
   Pictures and models named here (so v2/build.js copies them): /pics/game-tex-meadow.webp /pics/game-tex-gravel.webp
   /pics/game-tex-planks.webp /pics/game-tex-brass.webp /pics/game-tex-cloth-white.webp /pics/game-tex-trail.webp /pics/game-tex-sand.webp
   /pics/game-tex-bark.webp /models/game-plane-2.glb /models/game-crate-chute-2.glb /models/game-pine-2.glb /models/game-rock-2.glb /models/game-peak-2.glb
   /models/game-house-2.glb /models/game-shul-2.glb /models/game-lantern-2.glb /models/game-cloud.glb /models/game-guide.glb
   /models/game-boy.glb /models/game-eagle.glb */
if (document.fonts && document.fonts.load) document.fonts.load('900 40px Andika');
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';

const U = 4, N = 10;   /* one field = U metres; the grid runs 0-10 both ways */
const gx = x => (x - 5) * U, gz = y => -(y - 5) * U;
const MOODS = {   /* sky top, horizon, fog, sun colour and strength, hemi light */
  day: { top: 0x3f7fd0, hor: 0xdbeaf4, fog: 0xd3e4ee, sun: 0xfff3dc, sunI: 2.5, hemi: 1.15, dark: 0 },
  gold: { top: 0x4c70b4, hor: 0xffdcb0, fog: 0xf2dcc4, sun: 0xffcf96, sunI: 2.1, hemi: 1.0, dark: 0 },
  storm: { top: 0x47566b, hor: 0xb7c0c8, fog: 0xaab4be, sun: 0xd6dde6, sunI: 1.0, hemi: 0.8, dark: 0 },
  night: { top: 0x0d1838, hor: 0x2f3f6b, fog: 0x1f2b4c, sun: 0x9fb4ff, sunI: 0.55, hemi: 0.55, dark: 1 }
};
function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export async function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(48, 1, 0.5, 2000);
  const texL = new THREE.TextureLoader();
  function tex(u, rx, ry) { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (rx) t.repeat.set(rx, ry || rx); return t; }
  const T = { meadow: tex('/pics/game-tex-meadow.webp'), gravel: tex('/pics/game-tex-gravel.webp'), planks: tex('/pics/game-tex-planks.webp'), brass: tex('/pics/game-tex-brass.webp'),
    cloth: tex('/pics/game-tex-cloth-white.webp'), trail: tex('/pics/game-tex-trail.webp'), sand: tex('/pics/game-tex-sand.webp'), bark: tex('/pics/game-tex-bark.webp') };

  /* ---------- sky and light ---------- */
  const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0.4, 0.35, -1).normalize() } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vP; void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.5)); float s = max(dot(vP, sunDir), 0.0); c += glow * (pow(s, 60.0) * 0.9 + pow(s, 6.0) * 0.2); if (vP.y < 0.0) c = hor; gl_FragColor = vec4(c, 1.0); }' }));
  sky.renderOrder = -10; scene.add(sky);
  const hemi = new THREE.HemisphereLight(0xe4efff, 0x7a8f5a, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(40, 70, 30); scene.add(sun);
  scene.fog = new THREE.Fog(0xd3e4ee, 120, 700);

  /* ---------- the valley floor: rolling hills outside, the flat farm in the middle ---------- */
  function hillH(x, z) { const r = Math.max(Math.abs(x), Math.abs(z)); if (r < 34) return 0; const k = (r - 34) / 60; return Math.pow(Math.min(k, 2.2), 1.6) * 22 + Math.sin(x * 0.07) * Math.cos(z * 0.06) * 3 * Math.min(1, k * 2); }
  const gg = new THREE.PlaneGeometry(520, 520, 120, 120); gg.rotateX(-Math.PI / 2);
  { const p = gg.attributes.position, uv = gg.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, hillH(x, z) - 0.05); uv.setXY(i, x / 10, z / 10); } gg.computeVertexNormals(); }
  const ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ map: T.meadow, color: 0xb8d6a0, roughness: 1 })); scene.add(ground);

  /* Zeidy's fields: one square each, crops in rows that alternate (wheat gold, green, clover), so every square reads as one field */
  const farm = new THREE.Group(); scene.add(farm);
  const CROPS = [0xe9d48a, 0x9fd17a, 0xc7e08c, 0xd9c070, 0x86c06c];
  { const r = rnd(77); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(U - 0.3, U - 0.3), new THREE.MeshStandardMaterial({ map: T.meadow, color: CROPS[Math.floor(r() * CROPS.length)], roughness: 1 }));
      m.rotation.x = -Math.PI / 2; m.rotation.z = r() < 0.5 ? 0 : Math.PI / 2; m.position.set(gx(i + 0.5), 0.02, gz(j + 0.5)); farm.add(m); } }
  /* the hedges: the grid lines, dark green; the two roads are wider, gravel: the axes */
  const gridG = new THREE.Group(); scene.add(gridG);
  const hedgeMat = new THREE.MeshStandardMaterial({ map: T.meadow, color: 0x3d6b34, roughness: 1 });
  for (let k = 1; k <= N; k++) {
    const a = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.5, N * U), hedgeMat); a.position.set(gx(k), 0.25, gz(N / 2)); gridG.add(a);
    const b = new THREE.Mesh(new THREE.BoxGeometry(N * U, 0.5, 0.32), hedgeMat); b.position.set(gx(N / 2), 0.25, gz(k)); gridG.add(b); }
  const roadMat = new THREE.MeshStandardMaterial({ map: T.gravel, color: 0xe8dcc0, roughness: 1 });
  const roadX = new THREE.Mesh(new THREE.PlaneGeometry(N * U + 8, 1.6), roadMat); roadX.rotation.x = -Math.PI / 2; roadX.position.set(gx(N / 2) + 2, 0.06, gz(0)); gridG.add(roadX);
  const roadY = new THREE.Mesh(new THREE.PlaneGeometry(1.6, N * U + 8), roadMat); roadY.rotation.x = -Math.PI / 2; roadY.position.set(gx(0), 0.065, gz(N / 2) - 2); gridG.add(roadY);
  /* every crossing: a small stone, so he sees where a point can be */
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.8 });
  const stones = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.48, 0.8, 10), stoneMat, (N + 1) * (N + 1)); { const m = new THREE.Matrix4(); let k = 0; for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { m.makeTranslation(gx(i), 0.4, gz(j)); stones.setMatrixAt(k++, m); } } gridG.add(stones);

  /* number boards on posts along both roads (the numbers he reads are always the biggest thing on the floor) */
  function boardTex(label, w, h, o) { o = o || {};
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = o.bg || '#f6ecd2'; if (o.round) { g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, h * 0.22); g.fill(); } else g.fillRect(0, 0, w, h);
    g.strokeStyle = o.edge || '#6b4a22'; g.lineWidth = Math.max(6, h * 0.07); if (o.round) { g.beginPath(); g.roundRect(g.lineWidth / 2 + 4, g.lineWidth / 2 + 4, w - g.lineWidth - 8, h - g.lineWidth - 8, h * 0.2); g.stroke(); } else g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth);
    g.fillStyle = o.ink || '#2b1a08'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = h * (o.size || 0.62); g.font = '900 ' + size + 'px Andika, system-ui, sans-serif'; while (g.measureText(label).width > w * 0.86 && size > 10) { size -= 2; g.font = '900 ' + size + 'px Andika, system-ui, sans-serif'; }
    g.fillText(label, w / 2, h / 2 + size * 0.04);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function sprite(label, w, h, o) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: boardTex(label, 256 * w / h | 0, 256, o), depthWrite: false, fog: false })); s.scale.set(w, h, 1); return s; }
  const posts = new THREE.Group(); gridG.add(posts);
  const postMat = new THREE.MeshStandardMaterial({ map: T.bark, color: 0x8a6a48 });
  for (let k = 0; k <= N; k++) {
    const sx = sprite(String(k), 3, 3, { size: 0.74 }); sx.position.set(gx(k), 2.8, gz(0) + 2.8); posts.add(sx);
    const px = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.4, 6), postMat); px.position.set(gx(k), 0.7, gz(0) + 2.6); posts.add(px);
    if (k) { const sy = sprite(String(k), 2.3, 2.3, { size: 0.74 }); sy.position.set(gx(0) - 2.8, 2.4, gz(k));   /* REV-G-FLIGHT: on the slant the rows are closer than 3 m on screen; smaller boards keep 8, 9, 10 apart */ posts.add(sy);
      const py = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.4, 6), postMat); py.position.set(gx(0) - 2.6, 0.7, gz(k)); posts.add(py); } }
  const acrossSign = sprite('across →', 7.6, 2.4, { bg: '#fff6dc', size: 0.56 }); acrossSign.position.set(gx(N) + 7, 2.2, gz(0) + 1); posts.add(acrossSign);
  /* REV-G-FLIGHT (12-22): on a phone the camera cuts the sign off past 10, so there it sits under the middle of the across numbers */
  if (innerWidth < 700) { acrossSign.position.set(gx(N / 2), 1.2, gz(0) + 5.4); }
  const upSign = sprite('up ↑', 4.4, 2.4, { bg: '#fff6dc', size: 0.56 }); upSign.position.set(gx(0) - 3, 4.6, gz(N) - 3); posts.add(upSign);

  /* ---------- the shared painted models ---------- */
  const gl = new GLTFLoader();
  const loadGLB = u => new Promise(res => gl.load(u, g => res(g.scene), undefined, () => res(null)));
  const names = ['plane-2', 'crate-chute-2', 'pine-2', 'rock-2', 'peak-2', 'house-2', 'shul-2', 'lantern-2', 'cloud', 'guide', 'boy', 'eagle'];
  const MD = {}; (await Promise.all(names.map(n => loadGLB('/models/game-' + n + '.glb')))).forEach((s, i) => { MD[names[i]] = s; });
  function fit(o, size) { if (!o) return new THREE.Group(); const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()), k = size / Math.max(sz.x, sz.y, sz.z, 1e-3); o.scale.multiplyScalar(k); o.updateMatrixWorld(true);
    const b2 = new THREE.Box3().setFromObject(o); o.position.y -= b2.min.y; o.position.x -= (b2.min.x + b2.max.x) / 2; o.position.z -= (b2.min.z + b2.max.z) / 2; const g = new THREE.Group(); g.add(o); return g; }
  const copy = (n, size) => fit(MD[n] ? MD[n].clone(true) : null, size);
  /* the valley round the farm: pines, rocks, peaks, the village with its shul (north-east, past the roads' ends) */
  { const r = rnd(9);
    for (let i = 0; i < 90; i++) { const a = r() * Math.PI * 2, d = 40 + r() * 120, x = Math.cos(a) * d, z = Math.sin(a) * d; if (x > 20 && x < 70 && z < -20 && z > -75) continue; const p = copy('pine-2', 6 + r() * 7); p.position.set(x, hillH(x, z) - 0.2, z); p.rotation.y = r() * 6; scene.add(p); }
    for (let i = 0; i < 20; i++) { const a = r() * Math.PI * 2, d = 36 + r() * 100, x = Math.cos(a) * d, z = Math.sin(a) * d; const p = copy('rock-2', 2 + r() * 5); p.position.set(x, hillH(x, z) - 0.4, z); p.rotation.y = r() * 6; scene.add(p); }
    for (let i = 0; i < 14; i++) { const a = -Math.PI * 0.95 + i * 0.14 + r() * 0.05, d = 420 + r() * 120, p = copy('peak-2', 140 + r() * 120); p.position.set(Math.cos(a) * d, -10, Math.sin(a) * d); p.traverse(o => { if (o.material) o.material.fog = false; }); scene.add(p); }
    [[34, -34], [44, -30], [40, -44], [52, -38], [30, -48], [48, -52]].forEach((q, i) => { const h = copy('house-2', 7); h.position.set(q[0], hillH(q[0], q[1]), q[1]); h.rotation.y = -0.6 + i * 0.4; scene.add(h); });
    const shul = copy('shul-2', 13); shul.position.set(58, hillH(58, -50), -50); shul.rotation.y = -0.8; scene.add(shul); }
  const clouds = []; for (let i = 0; i < 9; i++) { const c = copy('cloud', 14 + i % 3 * 6); c.position.set(-160 + i * 40, 46 + (i % 4) * 7, -60 - (i % 3) * 50); c.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.92; } }); scene.add(c); clouds.push(c); }

  /* ---------- the plane ---------- */
  const plane = copy('plane-2', 8.5), planeRoot = new THREE.Group(); planeRoot.add(plane); scene.add(planeRoot);
  let prop = null; plane.traverse(o => { if (o.name === 'prop') prop = o; });
  const lampL = new THREE.PointLight(0xffd27a, 0, 18); lampL.position.set(0, 2, 2); planeRoot.add(lampL);   /* the wing lamps: on with a streak, on at night */
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(2.6, 20), new THREE.MeshBasicMaterial({ color: 0x1c2a14, transparent: true, opacity: 0.22, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; scene.add(shadow);

  /* where the plane is: a calm loop round the farm, or a flight along a curve (a drop, a gate, a landing) */
  let loopA = 0, loopH = 12, loopR = 24, trick = null, flight = null, still = false, hitStop = 0, kick = 0, t0 = performance.now(), speedK = 1;
  let gust = 0, flash = 0, onFlash = null;   /* G-FLIGHT 12-22: a wind gust rocks the plane; lightning in the storm (both off in Calm) */
  function loopPos(a) { return new THREE.Vector3(Math.cos(a) * loopR, loopH + Math.sin(a * 2) * 1.2, Math.sin(a) * loopR * 0.5 + 8); }   /* low and in front, so the plane is never under the card */
  function placePlane(p, ahead, bankX) {
    planeRoot.position.copy(p); const d = ahead.clone().sub(p); if (d.lengthSq() < 1e-6) return;
    planeRoot.rotation.set(0, 0, 0); planeRoot.lookAt(p.clone().add(d)); planeRoot.rotateZ(bankX || 0);
    shadow.position.set(p.x, 0.08, p.z); shadow.material.opacity = Math.max(0.05, 0.3 - p.y * 0.012); }
  /* fly(points, secs, opts): a curve through the points; opts.at [{u, fn}] fire on the way; resolves at the end, then the plane rejoins its loop */
  function fly(points, secs, o) { o = o || {};
    return new Promise(res => { const pts = [planeRoot.position.clone()].concat(points.map(p => new THREE.Vector3(p[0], p[1], p[2])));
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      flight = { curve, t: 0, secs: secs / (still ? 4 : 1), at: (o.at || []).slice(), done: res, wobble: o.wobble || 0, ground: !!o.ground }; }); }
  function rejoin() { const p = planeRoot.position; loopA = Math.atan2((p.z + 2) / 0.8, p.x); }

  /* ---------- the things of one turn ---------- */
  const turn = new THREE.Group(); scene.add(turn);
  const fx = new THREE.Group(); scene.add(fx);
  const live = [];   /* animated bits: { obj, tick(dt, t) -> false to drop } */
  function clearTurn() { for (const o of turn.children.slice()) { turn.remove(o); o.traverse(x => { if (x.material && x.material.map && x.material.map.isCanvasTexture) x.material.map.dispose(); }); } G.length = 0; F.length = 0; aimRing.visible = false; }
  function glowTex(rgb) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(' + rgb + ',1)'); gr.addColorStop(0.35, 'rgba(' + rgb + ',.55)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }
  const GLOW = { red: glowTex('255,80,50'), blue: glowTex('70,150,255'), gold: glowTex('255,210,90'), green: glowTex('90,230,120'), white: glowTex('255,255,255') };
  function glow(col, size) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW[col], blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.set(size, size, 1); return s; }
  /* a flare on a crossing: a glowing pot, a light, smoke that rises and drifts */
  function flare(p, col) {
    const g = new THREE.Group(); g.position.set(gx(p[0]), 0, gz(p[1]));
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 0.7, 10), new THREE.MeshStandardMaterial({ map: T.brass, color: 0x8a6a3a })); pot.position.y = 0.35; g.add(pot);
    const gl1 = glow(col, 6); gl1.position.y = 1.4; g.add(gl1);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.9, 14, 12, 1, true), new THREE.MeshBasicMaterial({ color: col === 'red' ? 0xff3a22 : 0x2f86ff, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 7; g.add(beam);
    const disc = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.5, 28), new THREE.MeshBasicMaterial({ color: col === 'red' ? 0xff3a22 : 0x2f86ff, transparent: true, opacity: 0.9, depthWrite: false })); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.9; g.add(disc);
    const light = new THREE.PointLight(col === 'red' ? 0xff5533 : 0x4f9bff, 30, 16); light.position.y = 2; g.add(light);
    const smoke = []; for (let i = 0; i < 14; i++) { const s = glow('white', 1.6); s.material.opacity = 0; s.material.blending = THREE.NormalBlending; s.material.color = new THREE.Color(col === 'red' ? 0xff8a70 : 0x8ab8ff); g.add(s); smoke.push({ s, t: i / 14 }); }
    turn.add(g);
    live.push({ obj: g, tick(dt, t) { if (!g.parent) return false; gl1.scale.setScalar(5.6 + Math.sin(t * 9) * 0.8); beam.material.opacity = 0.38 + Math.sin(t * 5) * 0.08; light.intensity = 24 + Math.sin(t * 13) * 6;
      smoke.forEach(k => { k.t = (k.t + dt * 0.35) % 1; k.s.position.set(Math.sin(k.t * 6 + t) * 0.6 + k.t * 2.5, 1.4 + k.t * 9, -k.t * 1.5); k.s.scale.setScalar(1.2 + k.t * 4); k.s.material.opacity = 0.55 * (1 - k.t) * Math.min(1, k.t * 6); }); } });
    return g; }
  function lantern(p, lit) { const l = copy('lantern-2', 3.2); l.position.set(gx(p[0]), 0, gz(p[1])); const gw = glow('gold', lit === false ? 0 : 4); gw.position.y = 3; l.add(gw); turn.add(l); return l; }
  /* houses at points, each with its letter board on a pole (grid5: "what is at this point?") */
  function houses(list) { list.forEach(h => { const g = new THREE.Group(), m = copy('house-2', 2.6); g.add(m);
      const b = sprite(h[2], 2.4, 2.4, { size: 0.8, bg: '#fff6dc' }); b.position.set(0, 4.4, 0); g.add(b);
      g.position.set(gx(h[0]), 0, gz(h[1])); turn.add(g); }); }
  /* sky gates: brass rings on the near side, each with its board; G holds them for picking */
  const G = [];
  const ringMat = new THREE.MeshStandardMaterial({ map: T.brass, color: 0xd9b25a, metalness: 0.5, roughness: 0.4, emissive: 0x2a1c00 });
  function gates(labels) {
    const n = labels.length, ph = camera.aspect < 0.8, xs = n === 3 ? (ph ? [-12.5, 0, 12.5] : [-16, 0, 16]) : labels.map((_, i) => (i - (n - 1) / 2) * 12);
    /* PILOT: the rings stand in the sky south of the farm at changing places (a little nearer or farther, a little left or right),
       so he steers to the one he chose; the labels' order is the game's shuffle, so no place is always right */
    const jit = PIL.on ? labels.map(() => [(Math.random() - 0.5) * (ph ? 2 : 6), 0]) : labels.map(() => [0, 0]);   /* one row (REV1: no z jitter, so a diagonal path never crosses a nearer ring's line first); the across numbers stay clear */
    labels.forEach((lab, i) => { const g = new THREE.Group(); g.position.set(xs[i] + jit[i][0], 6, (topDown ? 27 : 36) + jit[i][1]);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(ph ? 4.2 : 3.9, 0.36, 10, 40), ringMat.clone()); g.add(ring);
      const k = ph ? 1.3 : 1, bw = (lab.length > 10 ? 12.5 : lab.length > 8 ? 10 : lab.length > 3 ? 6.6 : 4.2) * (lab.length > 10 && ph ? 0.95 : k), bh = (lab.length > 8 ? 2.6 : 3.0) * k;   /* REV1: Perpendicular fits; bigger on a phone */
      const b = sprite(lab, bw, bh, { round: true, bg: '#fffaf0', edge: '#8a5a12', size: lab.length > 10 ? 0.5 : 0.6 }); b.position.set(0, 0, 0.2); g.add(b);

      turn.add(g); G.push({ g, ring, board: b, key: i, ph: Math.random() * 6, r: ph ? 4.2 : 3.9 });
      live.push({ obj: g, tick(dt, t) { if (!g.parent) return false; if (!topDown) g.rotation.y = Math.sin(t * 0.8 + i) * 0.12; } }); });
    if (PIL.on && PIL.z > (topDown ? 21 : 30)) { PIL.tgt = { x: PIL.x * 0.7, z: topDown ? 17 : 27 }; PIL.hold = false; PIL.noRing = 0.5; }   /* new rings while he is down by them: the plane swings back up over the farm, so he flies down through the one he picks */
  }
  /* fields: shaped plots of a different crop, hedged round, side boards and square-corner marks when the turn asks for them */
  const F = [];
  const fieldMat = col => new THREE.MeshStandardMaterial({ map: T.trail, color: col, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 });
  function fieldAt(f, cx, cz, size, o) {
    const S = o.shapes[f.k], pts = S.p.map(q => [(q[0] - 50) * size / 100, (q[1] - 50) * size / 100]), a = (f.turn || 0) * Math.PI / 180, sg = f.flip ? -1 : 1;
    let xy = pts.map(q => [q[0] * sg, q[1]]).map(q => [q[0] * Math.cos(a) - q[1] * Math.sin(a), q[0] * Math.sin(a) + q[1] * Math.cos(a)]);
    const mx = xy.reduce((s, q) => s + q[0], 0) / xy.length, my = xy.reduce((s, q) => s + q[1], 0) / xy.length; xy = xy.map(q => [q[0] - mx + cx, q[1] - my + cz]);
    const shape = new THREE.Shape(xy.map(q => new THREE.Vector2(q[0], -q[1])));
    const geo = new THREE.ShapeGeometry(shape); geo.rotateX(-Math.PI / 2);
    { const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 6, p.getZ(i) / 6); }
    const g = new THREE.Group(), m = new THREE.Mesh(geo, fieldMat(o.col || 0xf2d78a)); m.position.y = 0.12; g.add(m);
    const ring = []; xy.forEach((q, i) => { const r = xy[(i + 1) % xy.length], dx = r[0] - q[0], dz = r[1] - q[1], L = Math.hypot(dx, dz);
      const h = new THREE.Mesh(new THREE.BoxGeometry(L, 0.9, 0.5), hedgeMat); h.position.set((q[0] + r[0]) / 2, 0.45, (q[1] + r[1]) / 2); h.rotation.y = -Math.atan2(dz, dx); g.add(h); ring.push(h);
      if (o.labels && S.L) { const nx = -(dz / L), nz = dx / L, cxm = (q[0] + r[0]) / 2, czm = (q[1] + r[1]) / 2, side = ((cxm - cx) * nx + (czm - cz) * nz) > 0 ? 1 : -1;
        /* boards just outside the hedges; small fields get small boards close in, so a board is always nearer its own field */
        const inner = size < 20, dd = inner ? 1.25 : 2.2, b = sprite(S.L[i] + (inner ? '' : ' m'), inner ? 2.0 : 3.6, inner ? 1.25 : 1.7, { size: 0.66 });
        b.position.set(cxm + nx * side * dd, 1.6, czm + nz * side * dd); g.add(b); } });
    const cornerMark = (i) => { const p0 = xy[i], p1 = xy[(i + 1) % xy.length], p2 = xy[(i + xy.length - 1) % xy.length], u = [p1[0] - p0[0], p1[1] - p0[1]], v = [p2[0] - p0[0], p2[1] - p0[1]], lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1]), s = 1.3;
      const c = [p0[0] + (u[0] / lu + v[0] / lv) * s, p0[1] + (u[1] / lu + v[1] / lv) * s];
      const mk = new THREE.Mesh(new THREE.BoxGeometry(s * 1.05, 0.25, s * 1.05), new THREE.MeshStandardMaterial({ map: T.planks, color: 0xffffff })); mk.position.set((p0[0] + c[0]) / 2, 0.3, (p0[1] + c[1]) / 2); mk.rotation.y = -Math.atan2(u[1], u[0]); g.add(mk); };
    if (o.corners !== false) (S.RA || []).forEach(cornerMark);
    turn.add(g); return { g, m, ring, xy, cx, cz, marks: () => (S.RA || []).forEach(cornerMark) }; }
  function fields(list, o) { const n = list.length, size = n === 1 ? 30 : 11.5, xs = n === 1 ? [0] : [-15.5, 0, 15.5];
    list.forEach((f, i) => { const r = fieldAt(f, xs[i], n === 1 ? 2 : 4, size, Object.assign({ col: [0xf2d78a, 0xd8e8a0, 0xf6c99a][i % 3] }, o)); r.key = i; F.push(r); }); }
  function roads(d) { const g = new THREE.Group(), a = d.turn * Math.PI / 180, mk = (ang, off) => { const r = new THREE.Mesh(new THREE.PlaneGeometry(44, 2.6), new THREE.MeshStandardMaterial({ map: T.gravel, color: 0xeadfc4, polygonOffset: true, polygonOffsetFactor: -2 }));
      r.rotation.x = -Math.PI / 2; r.rotation.z = ang; r.position.set(-Math.sin(ang) * off, 0.14, -Math.cos(ang) * off); g.add(r); };
    if (d.k === 0) { mk(a, -6); mk(a, 6); } else { mk(a, 0); mk(a + (d.k === 1 ? 90 : d.cross) * Math.PI / 180, 0); }
    g.position.set(0, 0, 3); turn.add(g); return g; }
  /* the aim ring for a drop: where the crate will fall; it never says the point (that is his answer) */
  const aimRing = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.45, 32), new THREE.MeshBasicMaterial({ color: 0xffd23c, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide }));
  aimRing.rotation.x = -Math.PI / 2; aimRing.visible = false; scene.add(aimRing);
  /* the path that shows why: across first, then up (green boards laid on the floor, one jump at a time) */
  const pathMat = new THREE.MeshBasicMaterial({ color: 0x2ee86a, transparent: true, opacity: 0.9, depthWrite: false });
  function path(pts, col) { const g = new THREE.Group(); turn.add(g); let k = 0; const segs = [];
    for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); if (!n) continue;
      const diag = a[0] !== b[0] && a[1] !== b[1], steps = diag ? 1 : n;
      for (let s = 0; s < steps; s++) { const p = [a[0] + (b[0] - a[0]) * s / steps, a[1] + (b[1] - a[1]) * s / steps], q = [a[0] + (b[0] - a[0]) * (s + 1) / steps, a[1] + (b[1] - a[1]) * (s + 1) / steps];
        const x0 = gx(p[0]), z0 = gz(p[1]), x1 = gx(q[0]), z1 = gz(q[1]), L = Math.hypot(x1 - x0, z1 - z0);
        const m = new THREE.Mesh(new THREE.BoxGeometry(L - 0.3, 0.3, 1.1), col ? new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9 }) : pathMat); m.position.set((x0 + x1) / 2, 0.95, (z0 + z1) / 2); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); m.visible = false; g.add(m); segs.push(m); } }
    segs.forEach((m, i) => setTimeout(() => { m.visible = true; }, still ? 0 : 140 + i * 150)); return g; }

  /* ---------- effects: sparks, dust, a crate on a chute ---------- */
  const NP = 220, pG = new THREE.BufferGeometry(), pP = new Float32Array(NP * 3), pC = new Float32Array(NP * 3), pV = []; for (let i = 0; i < NP; i++) pV.push({ life: 0 });
  pG.setAttribute('position', new THREE.BufferAttribute(pP, 3)); pG.setAttribute('color', new THREE.BufferAttribute(pC, 3));
  const parts = new THREE.Points(pG, new THREE.PointsMaterial({ size: 0.55, vertexColors: true, transparent: true, depthWrite: false })); scene.add(parts); let pI = 0;
  function burst(x, y, z, n, col, up, spread) { const c = new THREE.Color(col); for (let k = 0; k < n; k++) { const p = pV[pI++ % NP]; p.x = x; p.y = y; p.z = z; p.vx = (Math.random() - 0.5) * spread; p.vz = (Math.random() - 0.5) * spread; p.vy = up * (0.4 + Math.random()); p.life = 1; p.c = c; } }
  function crate(what) {   /* the library's crate on its chute (game-crate-chute-2); a lantern hangs from a plain chute */
    const g = new THREE.Group(), m = copy('crate-chute-2', 7.8), chute = []; m.traverse(o => { if (o.name === 'chute') chute.push(o); });
    if (what === 'lantern') { m.traverse(o => { if (o.name === 'crate') o.visible = false; }); const l = copy('lantern-2', 3.2); g.add(l); }
    g.add(m); g.userData.chute = chute; return g; }
  /* drop: the crate (or lantern) falls from the plane to the crossing he chose; resolves when it lands */
  function fall(obj, from, to) { turn.add(obj); obj.position.copy(from); const secs = still ? 0.3 : 1.5;
    return new Promise(res => { let t = 0; live.push({ obj, tick(dt) { t += dt / secs; const k = Math.min(1, t); obj.position.set(from.x + (to.x - from.x) * k + Math.sin(t * 9) * 0.3 * (1 - k), from.y + (to.y - from.y) * (1 - Math.pow(1 - k, 1.6)), from.z + (to.z - from.z) * k); obj.rotation.y = Math.sin(t * 5) * 0.25 * (1 - k);
      if (k >= 1) { obj.userData.chute.forEach(c => { c.visible = false; }); res(); return false; } } }); }); }
  /* people: Zeidy's men walk in to the crate and wave (library models; their arms are parts) */
  function people(at, n) { const out = []; for (let i = 0; i < n; i++) { const p = copy(i ? 'boy' : 'guide', i ? 1.5 : 1.9), side = i ? -1 : 1; p.position.set(at.x + side * 6, 0, at.z + 3); p.lookAt(at.x, 0, at.z); turn.add(p);
      let armR = null, armL = null; p.traverse(o => { if (/armR/.test(o.name)) armR = o; if (/armL/.test(o.name)) armL = o; });
      let t = 0; live.push({ obj: p, tick(dt) { if (!p.parent) return false; t += dt; const k = Math.min(1, t / 1.2); p.position.x = at.x + side * (6 - 3.6 * k); p.position.y = Math.abs(Math.sin(t * 9)) * 0.12 * (1 - k);
        if (armR) armR.rotation.z = k >= 1 ? -2.4 + Math.sin(t * 8) * 0.4 : 0; if (armL && k >= 1) armL.rotation.z = 2.4 + Math.sin(t * 8 + 1) * 0.4; } }); out.push(p); } return out; }

  /* ---------- birds: the second job, a flock that crosses in front of the plane; he taps the plane to climb over them ---------- */
  const birds = []; for (let i = 0; i < 5; i++) { const b = copy('eagle', 1.8); b.visible = false; scene.add(b); birds.push(b); }
  let flock = null;
  function sendBirds() { if (flock || flight) return null; const a = loopA + 0.9, p = loopPos(a); flock = { t: 0, at: p, hit: null, climb: 0 };
    return new Promise(res => { flock.res = res; }); }
  function climb() { if (!flock || flock.climb) return false; flock.climb = 1; return true; }

  /* ---------- weather and light ---------- */
  let M = MOODS.day, storm = 0, lampOn = 0;
  const rain = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xdfeaf6, size: 0.9, transparent: true, opacity: 0.0, depthWrite: false }));
  { const a = new Float32Array(900 * 3); for (let i = 0; i < 900; i++) { a[i * 3] = (Math.random() - 0.5) * 120; a[i * 3 + 1] = Math.random() * 60; a[i * 3 + 2] = (Math.random() - 0.5) * 120; } rain.geometry.setAttribute('position', new THREE.BufferAttribute(a, 3)); } scene.add(rain);
  const stormClouds = []; for (let i = 0; i < 6; i++) { const c = copy('cloud', 46); c.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.color = new THREE.Color(0x58606c); o.material.transparent = true; o.material.opacity = 0.95; } }); c.visible = false; scene.add(c); stormClouds.push(c); }
  function applyMood() { const m = M, s = storm, mix = (a, b) => new THREE.Color(a).lerp(new THREE.Color(b), s);
    skyU.top.value.copy(mix(m.top, 0x39424f)); skyU.hor.value.copy(mix(m.hor, 0x8d969f)); skyU.glow.value.set(m.sun).multiplyScalar(1 - s);
    scene.fog.color.copy(mix(m.fog, 0x7f8892)); scene.fog.near = 120 - s * 60; scene.fog.far = 700 - s * 380;
    sun.color.set(m.sun); sun.intensity = m.sunI * (1 - s * 0.75); hemi.intensity = m.hemi * (1 - s * 0.45);   /* G-FLIGHT: the storm darkens the farm as it comes */
    rain.material.opacity = s > 0.12 ? Math.min(0.85, (s - 0.12) * 1.3) : 0;   /* G-FLIGHT: the rain is there from the start of the storm level */
    stormClouds.forEach((c, i) => { c.visible = s > 0.02; c.position.set(-100 + i * 42, 38 + (i % 2) * 6, -260 + s * 190 + (i % 3) * 14); });
    lampL.intensity = (lampOn || m.dark) ? 40 : 0; }
  function setMood(k) { M = MOODS[k] || MOODS.day; storm = 0; applyMood(); }
  function setStorm(s) { storm = Math.max(0, Math.min(1, s)); PIL.wind = storm > 0.05 ? 3 + storm * 7 : 0; applyMood(); }

  /* ---------- camera: the whole farm in view, numbers readable, the card above ---------- */
  const look = new THREE.Vector3(0, 0, 6), camBase = new THREE.Vector3(); let topFree = 0.3, topDown = false;   /* shapes are judged from straight above: a slanted view bends square corners */
  function frameCam() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight, asp = w / h; camera.aspect = asp; camera.fov = asp < 0.8 ? 56 : 42;
    const off = Math.round(topFree * h * 0.92); camera.setViewOffset(w, h, 0, -off, w, h); camera.updateProjectionMatrix();   /* the picture starts below the card */
    const tdC = [[-22, 0, -14], [22, 0, -14], [-22, 0, 31], [22, 0, 31]].map(c => new THREE.Vector3(...c));
    const dir = topDown ? new THREE.Vector3(0, 1, 0.12).normalize() : new THREE.Vector3(0, asp < 0.8 ? 1.0 : 0.72, asp < 0.8 ? 0.9 : 1).normalize(), corners = [[-26, 0, 26], [24, 0, 26], [-26, 0, -22], [24, 0, -22], [asp < 0.8 ? -16 : -20, 10, 36], [asp < 0.8 ? 16 : 20, 10, 36], [-20, 1.5, 36], [20, 1.5, 36]].map(c => new THREE.Vector3(...c));
    if (topDown) corners.splice(0, corners.length, ...tdC);
    const yHi = 0.97 - 2 * topFree * 0.92; let best = null;
    for (let d = 24; d < 300 && !best; d += 1.5) for (let lz = -12; lz <= 20; lz += 1) {
      look.set(0, 0, lz); camera.position.copy(look).addScaledVector(dir, d); camera.lookAt(look); camera.updateMatrixWorld(true);
      let ok = true, hi = -9, lo = 9; for (const c of corners) { const p = c.clone().project(camera); if (Math.abs(p.x) > 0.97) { ok = false; break; } hi = Math.max(hi, p.y); lo = Math.min(lo, p.y); }
      if (ok && hi < yHi && lo > -0.97) { const bal = Math.abs((yHi - hi) - (lo + 0.97)); if (!best || bal < best.bal) best = { d, lz, bal }; } }
    if (best) { look.set(0, 0, best.lz); camera.position.copy(look).addScaledVector(dir, best.d); camera.lookAt(look); camera.updateMatrixWorld(true); }
    camBase.copy(camera.position); }
  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); frameCam(); }
  addEventListener('resize', resize);

  /* ---------- THE RIVAL (G-FLIGHT 12-23): Eli's plane races him to the farm. It circles north of the farm (never over the numbers
     or the rings) and moves only when the game says (a crate a turn): no clock ever runs on his thinking. Until Dot's yellow
     crop duster (order FLIGHT-ART-2 #8) comes, it is the library plane painted yellow. */
  const eli = copy('plane-2', 6.5), eliRoot = new THREE.Group(); eliRoot.add(eli); eliRoot.visible = false; scene.add(eliRoot);
  eli.traverse(o => { const c = o.isMesh && o.geometry && o.geometry.attributes.color; if (!c) return; o.geometry = o.geometry.clone(); const a = o.geometry.attributes.color;   /* the red parts turn yellow (the model's colours are per vertex) */
    for (let i = 0; i < a.count; i++) { const r = a.getX(i), g = a.getY(i), b = a.getZ(i); if (r > 0.3 && g < r * 0.45 && b < r * 0.45) a.setXYZ(i, Math.min(1, r * 1.1), r * 0.62, r * 0.04); } a.needsUpdate = true; });
  let eliProp = null; eli.traverse(o => { if (o.name === 'prop') eliProp = o; });
  const ELI = { on: false, a: 0, want: 0, roll: 0 };
  function eliPos(a) { return new THREE.Vector3(33 + Math.cos(a) * 5, 10 + Math.sin(a * 3) * 1, 2 + Math.sin(a) * 13); }   /* east of the farm, in view at 1366; never over the numbers or the rings */
  function eliTick(dt) { if (!ELI.on) return; ELI.a += (ELI.want - ELI.a) * Math.min(1, dt * 1.2) + dt * 0.05; const p = eliPos(ELI.a), ah = eliPos(ELI.a + 0.03);
    eliRoot.position.copy(p); eliRoot.rotation.set(0, 0, 0); eliRoot.lookAt(ah); eliRoot.rotateZ(-0.35);
    if (ELI.roll > 0) { ELI.roll = Math.max(0, ELI.roll - dt / 1.4); eliRoot.rotateZ((1 - ELI.roll) * Math.PI * 2); }
    if (eliProp) eliProp.rotation.z += dt * 38; }

  /* ---------- PILOT (G-FLIGHT, GAME LOOP FIRST 2026-12-23; Meir: "a real normal racing game, not a quiz with effects"):
     he flies the plane himself the whole run. Arrow keys / WASD (Right = across bigger, Up = up bigger: the grid's own two
     directions), or drag on the farm (the plane chases his finger; a tap flies it there). The plane speeds up, drifts, banks into
     its turns; the storm's wind pushes it sideways; birds cross the farm and bump it. The crossing his shadow is over when he drops
     is his answer; the ring he flies through is his answer; the field he is over when he lands is his answer. Nothing flies for him. */
  const PIL = { on: false, pz: 0, noRing: 0, windOn: false, x: 0, z: 26, vx: 0, vz: 0, ix: 0, iz: 0, tgt: null, hold: false, wind: 0, boost: 0, hdg: Math.PI, bank: 0, max: 15, inRing: -1, bump: 0 };
  const XMIN = gx(0) - 5, XMAX = gx(N) + 5, ZMIN = gz(N) - 5, ZMAX = gz(0) + 21;   /* south past the rings (z 36-38.5) */
  let onRing = null, onBump = null, pflock = null, aimMode = false;
  function nearCross(x, z) { const gxv = x / U + 5, gyv = -z / U + 5, cx = Math.round(gxv), cy = Math.round(gyv);
    if (cx < 0 || cx > N || cy < 0 || cy > N || Math.hypot(gxv - cx, gyv - cy) > 0.42) return null; return [cx, cy]; }
  function pilotTick(dt, t) {
    let ax = PIL.ix, az = PIL.iz;
    if (PIL.tgt && !ax && !az) { const dx = PIL.tgt.x - PIL.x, dz = PIL.tgt.z - PIL.z, d = Math.hypot(dx, dz);
      if (d < 0.3) { if (!PIL.hold) PIL.tgt = null; } else { const want = Math.min(1, d / 4); ax = dx / d * want; az = dz / d * want; } }
    const L = Math.hypot(ax, az); if (L > 1) { ax /= L; az /= L; }
    if (PIL.boost > 0) PIL.boost = Math.max(0, PIL.boost - dt);
    const max = PIL.max * speedK * (PIL.boost > 0 ? 1.45 : 1), rate = L > 0.05 ? 4.5 : 3.6;
    /* let go over a crossing on a drop turn: the plane settles onto the crossing he is already over (where he flew, never the answer) */
    if (aimMode && L < 0.05 && !PIL.tgt) { const cx = Math.max(0, Math.min(N, Math.round(PIL.x / U + 5))), cy = Math.max(0, Math.min(N, Math.round(-PIL.z / U + 5)));
      ax = Math.max(-1, Math.min(1, (gx(cx) - PIL.x) * 0.3)); az = Math.max(-1, Math.min(1, (gz(cy) - PIL.z) * 0.3)); }
    PIL.vx += (ax * max - PIL.vx) * Math.min(1, dt * rate); PIL.vz += (az * max - PIL.vz) * Math.min(1, dt * rate);
    if (PIL.wind && PIL.windOn && !still) PIL.vx += PIL.wind * (0.75 + Math.sin(t * 0.9) * 0.45) * dt;   /* the storm pushes him toward the east; he holds against it */
    PIL.x += PIL.vx * dt; PIL.z += PIL.vz * dt;
    const nx = camera.aspect < 0.8 ? (topDown ? 20 : 14) : 99, xa = Math.max(-nx, topDown ? -21 : XMIN), xb = Math.min(nx, topDown ? 21 : XMAX), za = topDown ? -13 : ZMIN, zb = topDown ? 31 : ZMAX;   /* the shapes view looks straight down and shows less: he stays in it */
    if (PIL.x < xa) { PIL.x = xa; PIL.vx = Math.max(0, PIL.vx); } if (PIL.x > xb) { PIL.x = xb; PIL.vx = Math.min(0, PIL.vx); }
    if (PIL.z < za) { PIL.z = za; PIL.vz = Math.max(0, PIL.vz); } if (PIL.z > zb) { PIL.z = zb; PIL.vz = Math.min(0, PIL.vz); }
    const sp = Math.hypot(PIL.vx, PIL.vz); let turnRate = 0;
    if (sp > 0.9) { const want = Math.atan2(PIL.vx, PIL.vz); let d = want - PIL.hdg; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      const step = d * Math.min(1, dt * 7); PIL.hdg += step; turnRate = dt > 0 ? step / dt : 0; }
    PIL.bank += (Math.max(-0.75, Math.min(0.75, -turnRate * 0.22)) - PIL.bank) * Math.min(1, dt * 6);
    const alt = 7 + Math.sin(t * 1.7) * 0.25 - Math.min(1.2, sp * 0.03), p = new THREE.Vector3(PIL.x, alt, PIL.z);
    placePlane(p, p.clone().add(new THREE.Vector3(Math.sin(PIL.hdg), -sp * 0.004, Math.cos(PIL.hdg))), PIL.bank + (still ? 0 : Math.sin(t * 2.3) * 0.03));
    /* rings: flying THROUGH one (crossing its line inside the hoop, either way) is his answer; brushing past does not count, and
       the rings stand in one straight row, so a path never crosses one ring's line on the way to another */
    if (PIL.noRing > 0) PIL.noRing -= dt;   /* REV1 MUST: a bird bump or a gust never carries him through a ring (only his own steering answers) */
    else for (const g of G) { const q = g.g.position, r = (g.r || 3.6) * 0.85;
      if ((PIL.pz < q.z - 0.05) !== (PIL.z < q.z - 0.05) && Math.abs(PIL.x - q.x) < r && onRing) { PIL.inRing = g.key; onRing(g.key); break; } }
    PIL.pz = PIL.z;
    /* where a crate would land: the crossing right under his shadow (it shows where he is, never which crossing is right) */
    if (aimMode) { const c = nearCross(PIL.x, PIL.z); if (c) { aimRing.visible = true; aimRing.position.set(gx(c[0]), 0.4, gz(c[1])); } else aimRing.visible = false; }
    if (dropLine) { dropLine.visible = aimMode; dropLine.position.set(PIL.x, alt / 2, PIL.z); dropLine.scale.y = alt; }
  }
  const dropLine = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 6), new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.55, depthWrite: false })); dropLine.visible = false; scene.add(dropLine);
  /* birds across the farm (the second job, FOCUS-TRAINING): a flock flies over in a line; he flies round it or gets bumped */
  function pilotBirds(dt, t) { const f = pflock; if (!f) return; f.t += dt; const L = 110, k = f.t / f.secs;
    birds.forEach((b, i) => { if (i >= f.n) { b.visible = false; return; } b.visible = true; const side = i - (f.n - 1) / 2;
      b.position.set(f.dir * (-L / 2 + k * L) + side * 2.2 * f.dir, 7 + Math.abs(side) * 0.5 + Math.sin(t * 8 + i) * 0.3, f.z + side * 1.6); b.rotation.y = f.dir * Math.PI / 2;
      b.traverse(o => { if (/wing/i.test(o.name)) o.rotation.z = Math.sin(t * 14 + i) * 0.6 * (/L/.test(o.name) ? 1 : -1); });
      if (!f.hit && Math.hypot(b.position.x - PIL.x, b.position.z - PIL.z) < 2.6) { f.hit = true;
        const dx = PIL.x - b.position.x, dz = PIL.z - b.position.z, d = Math.hypot(dx, dz) || 1; PIL.vx = dx / d * 14 + f.dir * 6; PIL.vz = -Math.abs(dz / d) * 10 - 3; PIL.noRing = 0.9;
        burst(PIL.x, 7, PIL.z, 30, 0xffffff, 3, 7); kick = 0.6; hitStop = still ? 0 : 0.06; if (onBump) onBump(); } });
    if (k >= 1) { birds.forEach(b => { b.visible = false; }); const r = f.res, h = f.hit; pflock = null; r(!h); } }

  /* ---------- the frame ---------- */
  let last = performance.now(), paused = false;
  function frame(now) {
    const dt0 = Math.min(0.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
    let dt = paused ? 0 : dt0; if (hitStop > 0) { hitStop -= dt0; dt = 0; }
    if (prop) prop.rotation.z += dt0 * (paused ? 6 : 38);
    if (storm > 0.4 && !still && !paused && !flash && Math.random() < dt0 * 0.35 * storm) { flash = 1; if (onFlash) onFlash(); }   /* lightning far off: light only, never over his answer */
    if (flash > 0) { flash = Math.max(0, flash - dt0 * 3.5); hemi.intensity = M.hemi * (1 - storm * 0.45) + Math.sin(flash * Math.PI) * 2.4; skyU.top.value.setRGB(0.22 + flash * 0.6, 0.26 + flash * 0.6, 0.31 + flash * 0.6); if (!flash) applyMood(); }
    if (flight) { const f = flight; f.t = Math.min(1, f.t + dt / f.secs); const u = ease(f.t), p = f.curve.getPointAt(u), ah = f.curve.getPointAt(Math.min(1, u + 0.01)), tan = f.curve.getTangentAt(u), tan2 = f.curve.getTangentAt(Math.min(1, u + 0.04));
      const bank = Math.max(-0.7, Math.min(0.7, (tan.x * tan2.z - tan.z * tan2.x) * 18)); p.y += Math.sin(t * 30) * f.wobble * (1 - f.t);
      placePlane(p, f.t >= 1 ? p.clone().add(tan) : ah, bank);
      while (f.at.length && u >= f.at[0].u) f.at.shift().fn();
      if (f.t >= 1) { flight = null; rejoin(); if (PIL.on) { PIL.x = planeRoot.position.x; PIL.z = planeRoot.position.z; PIL.vx = tan.x * 6; PIL.vz = tan.z * 6; PIL.hdg = Math.atan2(tan.x, tan.z); } f.done(); } }
    else { if (PIL.on) pilotTick(dt, t); else { loopA += dt * 0.32 * speedK; const p = loopPos(loopA), ah = loopPos(loopA + 0.02); placePlane(p, ah, -0.32); }
      if (trick) { trick.t = Math.min(1, trick.t + dt / 1.6); const k = Math.sin(trick.t * Math.PI), e = trick.t * trick.t * (3 - 2 * trick.t);   /* a trick for a run: a roll, a loop or a wing-over, never the same twice */
        if (trick.k === 0) planeRoot.rotateZ(e * Math.PI * 2); else if (trick.k === 1) { planeRoot.position.y += Math.sin(e * Math.PI) * 6; planeRoot.rotateX(-e * Math.PI * 2); } else { planeRoot.position.y += k * 4; planeRoot.rotateZ(k * 1.3); }
        if (trick.t >= 1) trick = null; } }
    if (flock) { const f = flock; f.t += dt; birds.forEach((b, i) => { b.visible = true; const k = f.t / 2.6, side = i - 2; b.position.set(f.at.x - 30 + k * 60 + side * 1.5, f.at.y + Math.abs(side) * 0.8 + Math.sin(t * 8 + i) * 0.3, f.at.z + side * 2.2); b.rotation.y = Math.PI / 2; b.traverse(o => { if (/wing/i.test(o.name)) o.rotation.z = Math.sin(t * 14 + i) * 0.6 * (/L/.test(o.name) ? 1 : -1); }); });
      if (f.climb && !flight) { f.climb = Math.min(1, f.climb + dt * 1.5); planeRoot.position.y += Math.sin(f.climb * Math.PI) * 5; planeRoot.rotateX(-0.25 * Math.sin(f.climb * Math.PI)); }
      if (f.hit == null && f.t > 1.25) { f.hit = !f.climb; if (f.hit) { burst(planeRoot.position.x, planeRoot.position.y, planeRoot.position.z, 26, 0xffffff, 3, 6); kick = 0.6; } }
      if (f.t > 2.6) { birds.forEach(b => { b.visible = false; }); const r = f.res, h = f.hit; flock = null; r(!!h); } }
    if (pflock && !paused) pilotBirds(dt, t);
    if (ELI.on && !paused) eliTick(dt);
    if (gust > 0 && !flight) { gust = Math.max(0, gust - dt0 / 1.6); const g = Math.sin(gust * Math.PI); planeRoot.rotateZ(Math.sin(t * 13) * 0.55 * g); planeRoot.position.y += Math.sin(t * 9) * 1.8 * g; if (!PIL.on) planeRoot.position.x += g * 3; }
    if (storm > 0 && !flight && !still) { planeRoot.position.y += Math.sin(t * 6.5) * storm * 0.7; planeRoot.rotateZ(Math.sin(t * 4.3) * storm * 0.18); }   /* the storm bumps the plane */
    for (let i = live.length - 1; i >= 0; i--) if (live[i].tick(dt, t) === false) live.splice(i, 1);
    for (let i = 0; i < NP; i++) { const p = pV[i]; if (p.life > 0) { p.life -= dt0 * 1.2; p.vy -= dt0 * 6; p.x += p.vx * dt0; p.y += p.vy * dt0; p.z += p.vz * dt0; pP.set([p.x, Math.max(0.1, p.y), p.z], i * 3); pC.set([p.c.r * p.life, p.c.g * p.life, p.c.b * p.life], i * 3); } else pP.set([0, -50, 0], i * 3); }
    pG.attributes.position.needsUpdate = true; pG.attributes.color.needsUpdate = true;
    clouds.forEach((c, i) => { c.position.x += dt * (1.2 + i % 3 * 0.5) * (1 + storm * 3 + gust * 8); if (c.position.x > 200) c.position.x = -200; });
    if (rain.material.opacity > 0) { const a = rain.geometry.attributes.position.array; for (let i = 0; i < a.length; i += 3) { a[i + 1] -= dt * 40; a[i] += dt * 6; if (a[i + 1] < 0) a[i + 1] += 60; } rain.geometry.attributes.position.needsUpdate = true; }
    if (aimRing.visible) { const s = 1 + Math.sin(t * 6) * 0.12; aimRing.scale.set(s, s, s); }
    G.forEach((g, i) => { g.g.position.y = 6 + Math.sin(t * 1.6 + i * 2) * 0.4; if (topDown) { g.g.quaternion.copy(camera.quaternion); } });
    camera.position.copy(camBase); if (kick > 0 && !still) { camera.position.x += (Math.random() - 0.5) * kick; camera.position.y += (Math.random() - 0.5) * kick; kick = Math.max(0, kick - dt0 * 3); } else kick = 0;
    camera.position.x += Math.sin(t * 0.15) * 0.8;
    if (PIL.on && !still) { const fx2 = PIL.x * 0.1, fz2 = (PIL.z - 6) * 0.05; camera.position.x += fx2; camera.position.z += fz2; look.x = fx2; }   /* the camera leans a little after him; the whole farm stays in view */
    else look.x = 0;
    if (trick && !still) { const k = Math.sin(trick.t * Math.PI) * 0.22; camera.position.lerp(planeRoot.position, k); }   /* the camera swoops in for the trick */
    camera.lookAt(look);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  resize(); setMood('day'); placePlane(loopPos(0), loopPos(0.02), -0.3); requestAnimationFrame(frame);

  /* ---------- picking: what is under his finger ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  function toNdc(x, y) { const r = canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); }
  function screenOf(v) { const p = v.clone().project(camera), r = canvas.getBoundingClientRect(); return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height }; }
  function inPoly(x, z, xy) { let c = false; for (let i = 0, j = xy.length - 1; i < xy.length; j = i++) { const a = xy[i], b = xy[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
  function pickAt(x, y) {
    for (const g of G) { const s = screenOf(g.g.position.clone()), e = screenOf(g.g.position.clone().add(new THREE.Vector3(3.6, 0, 0))), r = Math.max(36, Math.abs(e.x - s.x) * 1.15), b = screenOf(g.g.position.clone().add(new THREE.Vector3(0, 5.1, 0)));
      if (Math.hypot(x - s.x, y - s.y) < r ) return { type: 'gate', i: g.key }; }
    toNdc(x, y); const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(floorPlane, hit)) return null;
    for (const f of F) if (inPoly(hit.x, hit.z, f.xy)) return { type: 'field', i: f.key };
    const gxv = hit.x / U + 5, gyv = -hit.z / U + 5, cx = Math.round(gxv), cy = Math.round(gyv);
    if (cx < 0 || cx > N || cy < 0 || cy > N) return null;
    if (Math.hypot(gxv - cx, gyv - cy) > 0.48) return null;   /* between crossings: not a point */
    return { type: 'cross', x: cx, y: cy };
  }
  function planeScreen() { return screenOf(planeRoot.position.clone()); }

  return {
    setMood, setStorm, resize, frameFor(top) { topFree = top; frameCam(); },
    pause(p) { paused = !!p; }, isPaused: () => paused, still(s) { still = !!s; }, speed(k) { speedK = k; }, lamps(on) { lampOn = on ? 1 : 0; applyMood(); },
    grid(on) { gridG.visible = on; farm.visible = true; if (topDown === !on) return; topDown = !on; frameCam(); },
    clear: clearTurn,
    flare, lantern, gates, fields, roads, path, people, burst, gx, gz, U,
    aim(p) { if (!p) { aimRing.visible = false; return; } aimRing.visible = true; aimRing.position.set(gx(p[0]), 0.4, gz(p[1])); },
    gatesShown: () => G.length, fieldsShown: () => F.length, keysAt: () => G.map(g => g.key),
    gateLight(i, how) { const g = G[i]; if (!g) return; g.ring.material.emissive.set(how === 'right' ? 0x6a5000 : how === 'wrong' ? 0x000000 : 0x2a1c00); if (how === 'wrong') g.ring.material.color.set(0x8c8c8c); if (how === 'right') { const p = g.g.position; burst(p.x, p.y, p.z, 60, 0xffd23c, 6, 14); } },
    fieldLight(i, how) { const f = F[i]; if (!f) return; f.m.material.emissive = new THREE.Color(how === 'right' ? 0x5a4a00 : 0x000000); f.m.material.color.set(how === 'wrong' ? 0x9a9a8a : f.m.material.color.getHex()); f.ring.forEach(h => { h.material = h.material.clone(); h.material.emissive = new THREE.Color(how === 'right' ? 0x3a6a00 : 0x000000); }); },
    /* a drop over a crossing; the crate lands there (his answer), dust, a short freeze, a camera kick */
    async drop(p, what, ok) {
      const X = gx(p[0]), Z = gz(p[1]); let fell = null;
      await fly([[X - 2, 12, Z + 26], [X, 9, Z + 3], [X + 1, 9.5, Z - 10], [X + 6, 15, Z - 28]], ok === false ? 2.6 : 2.1, { at: [{ u: 0.5, fn: () => { fell = fall(crate(what), planeRoot.position.clone().add(new THREE.Vector3(0, -1.2, 0)), new THREE.Vector3(X, 0, Z)); } }] });
      if (fell) await fell; return { x: X, z: Z };
    },
    houses,
    showCorners() { F.forEach(f => f.marks && f.marks()); },   /* G-FLIGHT: after a miss on square corners, the square corners are shown */
    trick(n) { if (!flight && !still && !trick) trick = { t: 0, k: n % 3 }; },
    land: () => { hitStop = still ? 0 : 0.09; kick = 0.5; },
    /* G-FLIGHT 12-22: a gust of wind (between turns only), lightning news for the thunder, fireworks over the farm (pooled sparks) */
    gust() { if (still) return false; gust = 1; kick = 0.5; if (PIL.on) { PIL.vx += 16; PIL.vz = Math.min(PIL.vz, 0) - Math.random() * 4; PIL.noRing = 1.2; } return true; }, onLightning(fn) { onFlash = fn; },
    /* ---------- PILOT (G-FLIGHT GAME LOOP FIRST): he flies; the game reads where he is ---------- */
    pilot(on) { planeRoot.scale.setScalar(on ? 1.35 : 1);   /* REV1: bigger while he flies, so he sees where he is against the numbers */
      PIL.on = !!on; PIL.ix = PIL.iz = 0; PIL.tgt = null; aimMode = false; aimRing.visible = false; dropLine.visible = false;
      if (on) { PIL.x = 0; PIL.z = gz(3); PIL.pz = PIL.z; PIL.vx = PIL.vz = 0; PIL.hdg = Math.PI; }   /* he starts over the middle of the farm, on screen at every size */
 else if (pflock) { birds.forEach(b => { b.visible = false; }); const r = pflock.res; pflock = null; r(true); } },
    piloting: () => PIL.on,
    input(ix, iz) { PIL.ix = ix; PIL.iz = iz; if (ix || iz) { PIL.tgt = null; if (!PIL.moved) PIL.moved = performance.now(); } },
    steerTo(p, hold) { if (p && hold && !PIL.moved) PIL.moved = performance.now(); PIL.tgt = p ? { x: Math.max(XMIN, Math.min(XMAX, p.x)), z: Math.max(ZMIN, Math.min(ZMAX, p.z)) } : null; PIL.hold = !!hold; },
    floorAt(x, y) { toNdc(x, y); const hit = new THREE.Vector3(); return ray.ray.intersectPlane(floorPlane, hit) ? { x: hit.x, z: hit.z } : null; },
    pilotCross: () => nearCross(PIL.x, PIL.z),
    fieldUnder() { for (const f of F) if (inPoly(PIL.x, PIL.z, f.xy)) return f.key; return null; },
    aimMode(on) { aimMode = !!on; if (!on) { aimRing.visible = false; dropLine.visible = false; } },
    windOn(on) { PIL.windOn = !!on; }, moved: () => PIL.moved, clearMoved() { PIL.moved = 0; },
    boost(s) { if (!still) PIL.boost = Math.max(PIL.boost, s || 2); },
    onRing(fn) { onRing = fn; }, onBump(fn) { onBump = fn; },
    /* the crate falls from where the plane is to the crossing he dropped on; the plane flies on (nothing flies for him) */
    dropHere(p, what) { const X = gx(p[0]), Z = gz(p[1]); return fall(crate(what), planeRoot.position.clone().add(new THREE.Vector3(0, -1.2, 0)), new THREE.Vector3(X, 0, Z)).then(() => ({ x: X, z: Z })); },
    /* through a ring: right = a flash, sparks and a boost; wrong = the plane bounces off the ring's board and slows (Midbar Dash: the wrong door) */
    ringHit(i, ok) { const g = G[i]; if (!g) return; const q = g.g.position;
      if (ok) { hitStop = still ? 0 : 0.07; kick = 0.4; burst(q.x, q.y, q.z, 40, 0xffd23c, 5, 12); if (!still) PIL.boost = 2.2; }
      else { kick = 0.3; burst(q.x, q.y, q.z, 16, 0x9a9a9a, 1, 4); const dx = PIL.x - q.x, dz = PIL.z - q.z, d = Math.hypot(dx, dz) || 1; PIL.vx = dx / d * 9; PIL.vz = Math.abs(dz / d) * -9 - 4; PIL.boost = 0; } },
    flock(n) { if (pflock || !PIL.on || still) return null; const dir = Math.random() < 0.5 ? 1 : -1, z = Math.max(ZMIN + 4, Math.min(ZMAX - 4, PIL.z + (Math.random() - 0.5) * 16));
      pflock = { t: 0, secs: 6.5, dir, z, n: Math.max(3, Math.min(5, n || 4)), hit: false }; return new Promise(res => { pflock.res = res; }); },
    ringPos(i) { const g = G[i]; return g ? { x: g.g.position.x, z: g.g.position.z } : null; }, fieldPos(i) { const f = F[i]; return f ? { x: f.cx, z: f.cz } : null; },
    rival(on) { ELI.on = !!on && !!MD['plane-2']; eliRoot.visible = ELI.on; ELI.a = ELI.want = 0; ELI.roll = 0; },
    rivalStep(n) { ELI.want += 0.55 * (n || 1); }, rivalCheer() { if (!still) ELI.roll = 1; },
    pilotState: () => ({ on: PIL.on, x: PIL.x, z: PIL.z, vx: PIL.vx, vz: PIL.vz, boost: PIL.boost, wind: PIL.wind, cross: nearCross(PIL.x, PIL.z), ring: PIL.inRing, birds: !!pflock }),
    fireworks(n) { if (still) return; const C = [0xffd23c, 0xff6b6b, 0x6bc5ff, 0x9bff8a, 0xffffff];
      for (let k = 0; k < (n || 3); k++) setTimeout(() => { burst((Math.random() - 0.5) * 34, 22 + Math.random() * 8, -6 - Math.random() * 16, 55, C[(k + Math.floor(Math.random() * 5)) % 5], 5, 18); }, k * 260); },
    async through(i, ok) { const g = G[i]; if (!g) return; const p = g.g.position;
      if (ok) await fly([[p.x, p.y + 4, p.z + 18], [p.x, p.y, p.z], [p.x * 0.5, p.y + 8, p.z - 30]], 1.9, { at: [{ u: 0.5, fn: () => { hitStop = still ? 0 : 0.07; kick = 0.4; } }] });
      else await fly([[p.x, p.y + 4, p.z + 18], [p.x + 1.2, p.y - 0.5, p.z + 2], [p.x + 3, p.y + 2, p.z - 20]], 2.4, { wobble: 0.8, at: [{ u: 0.48, fn: () => { kick = 0.25; burst(p.x, p.y, p.z, 14, 0x9a9a9a, 1, 4); } }] }); },
    async touchdown(i, ok) { const f = F[i]; if (!f) return; const cx = f.cx, cz = f.cz;
      if (ok) await fly([[cx, 10, cz + 30], [cx, 1.2, cz + 6], [cx, 0.5, cz], [cx, 0.6, cz - 5], [cx + 4, 14, cz - 30]], 2.9, { at: [{ u: 0.5, fn: () => { hitStop = still ? 0 : 0.09; kick = 0.5; burst(cx, 0.5, cz, 40, 0xd9c290, 3, 9); } }] });
      else await fly([[cx, 10, cz + 30], [cx, 2.4, cz + 4], [cx, 3.6, cz - 6], [cx - 6, 14, cz - 30]], 2.7, { wobble: 0.6, at: [{ u: 0.45, fn: () => { kick = 0.25; burst(cx, 1, cz, 14, 0xb0a080, 1.5, 5); } }] }); },
    birds: sendBirds, climb, flying: () => !!flight || !!flock, flockLive: () => !!flock,
    pickAt, planeScreen, screenAtPoint(p) { return screenOf(new THREE.Vector3(gx(p[0]), 0, gz(p[1]))); },
    screenOfGate(i) { const g = G[i]; return g ? screenOf(g.g.position.clone()) : null; }, screenOfField(i) { const f = F[i]; return f ? screenOf(new THREE.Vector3(f.cx, 1, f.cz)) : null; }
  };
}
