/* v2/app/games/flight/world.js: THE VALLEY of The Valley Flight (2.0, seat C-GEO), in 3D (three.js, 2.0's own copy in v2/app/lib).
   The valley floor IS a coordinate grid: Zeidy's fields are the squares, the hedges between them are the grid lines, the across road
   is the x axis and the up road is the y axis, each with number posts 0-10. Every crossing is a real point. Zeidy's red mail plane
   circles above; he drops crates and lanterns on crossings, flies through sky gates, and lands on shaped fields.
   The world never judges: the game tells it what happened.
   Pictures and models named here (so v2/build.js copies them): /pics/game-tex-meadow.webp /pics/game-tex-gravel.webp
   /pics/game-tex-planks.webp /pics/game-tex-brass.webp /pics/game-tex-cloth-white.webp /pics/game-tex-trail.webp /pics/game-tex-sand.webp
   /pics/game-tex-bark.webp /models/game-plane-2.glb /models/game-crate-chute-2.glb /models/game-pine-2.glb /models/game-rock-2.glb /models/game-peak-2.glb
   /models/game-house-2.glb /models/game-shul-2.glb /models/game-lantern-2.glb /models/game-cloud.glb /models/game-guide.glb
   /models/game-boy.glb /models/game-eagle.glb /models/game-boat-3.glb /pics/game-tex-water.webp (chapter 4, the flood) */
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
  function sprite(label, w, h, o) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: boardTex(label, 256 * w / h | 0, 256, o), depthWrite: false, fog: false })); s.scale.set(w, h, 1); s.userData.w = w; s.userData.h = h; s.userData.label = label; return s; }
  const posts = new THREE.Group(); gridG.add(posts);
  const postMat = new THREE.MeshStandardMaterial({ map: T.bark, color: 0x8a6a48 });
  /* REV-G-FLIGHT-3 MUST-F1/F2: every board is placed each frame on the camera's line of sight to its own spot on the ground, so on screen
     the up board k sits exactly level with row k and the across board k exactly under column k (a raised board no longer looks like the next
     row), the across boards hang below row 0 so (0, 0) and row 0 show, and the boards draw over the flood water (never hidden). */
  const BOARD_H = 2.6, BOARDS = [];
  const onTop = s => { s.material.depthTest = false; s.renderOrder = 20; return s; };
  function board(s, ground, cx, cy, drop) { s.center.set(cx, cy); onTop(s); posts.add(s); BOARDS.push({ s, p: new THREE.Vector3(...ground), drop: drop || 0 }); return s; }
  const stub = (x, z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.7, 6), postMat); m.position.set(x, 0.35, z); posts.add(m); };
  for (let k = 0; k <= N; k++) {
    board(sprite(String(k), 2.6, 2.6, { size: 0.74 }), [gx(k), 0, gz(0) + 1.2], 0.5, 1); stub(gx(k), gz(0) + 1.2);   /* top edge just below row 0, under its column */
    if (k) { board(sprite(String(k), 2.1, 2.1, { size: 0.74 }), [gx(0) - 1.2, 0, gz(k)], 1, 0.5); stub(gx(0) - 1.2, gz(k)); } }   /* right edge just left of column 0, level with its row */
  const acrossSign = innerWidth < 700 ? board(sprite('across →', 7.6, 2.4, { bg: '#fff6dc', size: 0.56 }), [gx(N / 2), 0, gz(0) + 1.2], 0.5, 1, 2.6 + 0.3)   /* phone: under the middle of the across numbers */
    : board(sprite('across →', 7.6, 2.4, { bg: '#fff6dc', size: 0.56 }), [gx(N) + 1.8, 0, gz(0) + 1.2], 0, 1);
  const upSign = board(sprite('up ↑', 4.4, 2.4, { bg: '#fff6dc', size: 0.56 }), [gx(0) - 1.2, 0, gz(N) - U * 0.8], 1, 0);
  const camUp = new THREE.Vector3(), camW = new THREE.Vector3(), tmpV = new THREE.Vector3();
  function placeBoards() {   /* Q = P + (C - P) * (h / C.y): the point at height h on the line from the camera to P projects onto P */
    camera.getWorldPosition(camW); camUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
    for (const B of BOARDS) { const P = posts.localToWorld(tmpV.copy(B.p)), k = BOARD_H / Math.max(1, camW.y);
      P.lerp(camW, k); if (B.drop) P.addScaledVector(camUp, -B.drop * (1 - k)); B.s.position.copy(posts.worldToLocal(P)); B.s.scale.setScalar(1).multiply(new THREE.Vector3(B.s.userData.w, B.s.userData.h, 1)).multiplyScalar(1 - k);
      if (B.s.center.x === 1 && B.s.center.y === 0.5) {   /* REV-G-FLIGHT-3-R2 SHOULD: far up numbers were 9-10 px on a phone; grow each to at least 17 px when its rows leave room (never past 0.92 of the gap to the next row) */
        const k0 = +B.s.userData.label, a = screenOf(new THREE.Vector3(gx(0), 0, gz(k0 - 1))), c = screenOf(new THREE.Vector3(gx(0), 0, gz(Math.min(N, k0 + 1)))), gap = Math.abs(a.y - c.y) / (k0 < N ? 2 : 1);
        const p1 = screenOf(B.s.getWorldPosition(tmpV)), p2 = screenOf(tmpV.addScaledVector(camUp, B.s.scale.y)), px = Math.abs(p1.y - p2.y), want = Math.min(gap * 0.92, Math.max(px, 17));
        if (px > 0 && want > px) B.s.scale.multiplyScalar(want / px); } } }

  /* ---------- the shared painted models ---------- */
  const gl = new GLTFLoader();
  const loadGLB = u => new Promise(res => gl.load(u, g => res(g.scene), undefined, () => res(null)));
  const names = ['plane-2', 'crate-chute-2', 'pine-2', 'rock-2', 'peak-2', 'house-2', 'shul-2', 'lantern-2', 'cloud', 'guide', 'boy', 'eagle', 'boat-3'];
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
  function rejoin() { const p = planeRoot.position; loopA = Math.atan2((p.z + 2) / 0.8, p.x);
    if (pilot) { const tan = flightTan || new THREE.Vector3(0, 0, -1); pilot.x = p.x; pilot.z = p.z; pilot.px = p.x; pilot.pz = p.z; pilot.h = Math.atan2(tan.x, -tan.z); } }

  /* ---------- PILOT (G-FLIGHT 12-23, GAME LOOP FIRST): he flies the plane himself ----------
     Arrows / WASD point the plane (up = away over the farm, right = right ...; two keys for a slant); a held finger flies it toward
     the finger. With nothing held it flies straight on. It never stops: the turn's answer is WHERE he flies (the gate he passes
     through, the crossing under him when he drops, the field under him when he lands). Low over the farm, it rises toward the
     sky gates. The world reports what is under the plane and which gate he passed; the game's judge decides right or wrong. */
  let pilot = null, flightTan = null, hooks = {}, keyV = { x: 0, z: 0 }, touchAt = null, goal = null;   /* goal (G-FLIGHT pace 12-23): the crossing, field or gate he tapped; the plane flies straight to it */
  const TURN = 3.2;   /* REV-G-FLIGHT2 2026-12-23: was 2.7; tighter loops back to a missed crossing */
  function bounds() { return topDown ? { x0: -21, x1: 21, z0: -13, z1: 31 } : { x0: -23, x1: 23, z0: -21, z1: 39 }; }
  function gateZ() { return topDown ? 27 : 36; }
  function overNow() { if (!pilot) return null; const x = pilot.x, z = pilot.z;
    for (const f of F) if (inPoly(x, z, f.xy)) return { type: 'field', i: f.key };
    if (!gridG.visible) return null;
    const gxv = x / U + 5, gyv = -z / U + 5, cx = Math.round(gxv), cy = Math.round(gyv);
    if (cx < 0 || cx > N || cy < 0 || cy > N || Math.hypot(gxv - cx, gyv - cy) > 0.6) return null;   /* the ring follows the nearest crossing under him */
    return { type: 'cross', x: cx, y: cy }; }
  let lastOver = '';
  function pilotStep(dt, t) {
    const P = pilot, B = bounds();
    let want = null;
    let turnK = 1, goK = 1;
    if (goalMark.visible) goalMark.scale.setScalar(still ? 1 : 1 + 0.18 * Math.sin(t * 7));
    if (touchAt) { const dx = touchAt.x - P.x, dz = touchAt.z - P.z; if (Math.hypot(dx, dz) > 1.2) want = Math.atan2(dx, -dz); }
    else if (keyV.x || keyV.z) want = Math.atan2(keyV.x, -keyV.z);
    else if (goal) { if (goal.type === 'gate') { const gz0 = gateZ(), side = P.z < gz0 ? 1 : -1;   /* line up in front of the gate on his side, then straight through */
        if (goal.side !== side) { goal.side = side; goal.lined = false; }
        if (!goal.lined && Math.hypot(goal.gx - P.x, gz0 - 7 * side - P.z) < 3) goal.lined = true;
        goal.x = goal.gx; goal.z = goal.lined ? gz0 + 5 * side : gz0 - 7 * side; }
      const dx = goal.x - P.x, dz = goal.z - P.z, d = Math.hypot(dx, dz);
      /* he tapped his answer: fly to it. Close by and facing away, the plane slows and turns tight, so it never circles round it */
      if (goal.type !== 'gate' && d < 0.9) { const g = goal; goal = null; goalMark.visible = false; if (hooks.arrive) hooks.arrive(g); }
      else { want = Math.atan2(dx, -dz); const e = Math.abs(Math.atan2(Math.sin(want - P.h), Math.cos(want - P.h))); if (d < 9 && e > 0.45) { turnK = 2.2; goK = 0.45; } } }
    const out = P.x < B.x0 || P.x > B.x1 || P.z < B.z0 || P.z > B.z1;
    if (out) want = Math.atan2(0 - P.x, -(8 - P.z));   /* past the edge of the valley: the plane turns back to the farm by itself */
    let turn = 0;
    if (want != null) { const d = Math.atan2(Math.sin(want - P.h), Math.cos(want - P.h)); turn = Math.max(-TURN * turnK * dt, Math.min(TURN * turnK * dt, d)); P.h += turn; }
    P.boost = Math.max(0, P.boost - dt / 1.6); P.bump = Math.max(0, P.bump - dt);
    /* REV-G-FLIGHT2 2026-12-23 (fresh review: a boy who knows every answer needed 10-25 s an answer, slower than paper): flying straight
       builds speed (up to 1.5x in about 1.2 s), any turn sheds it, so the trip to his answer is quick and the aim at it stays slow and exact */
    P.str = Math.max(0, Math.min(1, (P.str || 0) + (Math.abs(turn) < TURN * dt * 0.3 ? dt / 1.2 : -dt * 3)));
    const v = (still ? 6 : 8) * speedK * (1 + P.boost * 0.9) * (P.bump > 0 ? 0.45 : 1) * (1 + (still ? 0.2 : 0.5) * P.str) * goK;
    P.px = P.x; P.pz = P.z;
    P.x += Math.sin(P.h) * v * dt; P.z += -Math.cos(P.h) * v * dt;
    if (storm > 0.25 && !still) P.x += Math.sin(t * 0.45) * storm * 3.2 * dt;   /* the storm's crosswind pushes him: he steers against it */
    P.bank += ((dt ? -turn / dt * 0.22 : 0) - P.bank) * Math.min(1, dt * 6);
    const rise = topDown ? 0 : Math.max(0, Math.min(1, (P.z - 18) / 12)), y = 3.6 + rise * 2.6 + Math.sin(t * 2.1) * 0.25;
    const p = new THREE.Vector3(P.x, y, P.z), ah = p.clone().add(new THREE.Vector3(Math.sin(P.h), 0, -Math.cos(P.h)));
    placePlane(p, ah, Math.max(-0.8, Math.min(0.8, P.bank)));
    if (P.bump > 0) planeRoot.rotateZ(Math.sin(P.bump * 14) * 0.5 * P.bump);
    /* the sky gates: he passed through one when the line between last frame and this one crosses its ring */
    const gz0 = gateZ();
    if (G.length && (P.pz - gz0) * (P.z - gz0) <= 0 && P.pz !== P.z) { const k = (gz0 - P.pz) / (P.z - P.pz), xg = P.px + (P.x - P.px) * k;
      if (goal && goal.type === 'gate') { const g = G.find(q => q.key === goal.at.i); if (g && Math.abs(xg - g.g.position.x) < g.ring.geometry.parameters.radius * 1.3 && hooks.gate) { goal = null; hooks.gate(g.key); } }   /* flying to the gate he tapped: only that gate counts */
      else for (const g of G) { const r = g.ring.geometry.parameters.radius * 0.95; if (Math.abs(xg - g.g.position.x) < r && hooks.gate) { goal = null; goalMark.visible = false; hooks.gate(g.key); break; } } }
    /* the tailwind rings and the birds */
    for (let i = boosts.length - 1; i >= 0; i--) { const b = boosts[i]; if (Math.hypot(b.position.x - P.x, b.position.z - P.z) < 2.6) { turn_remove(b); boosts.splice(i, 1); P.boost = 1; burst(P.x, y, P.z, 40, 0x7fffd0, 3, 9); if (hooks.boost) hooks.boost(); } }
    if (flock && flock.pilot) { const f = flock; birds.forEach(b => { if (!f.hit && Math.hypot(b.position.x - P.x, b.position.z - P.z) < 2.3) { f.hit = true; P.bump = 1.1; kick = 0.6; burst(P.x, y + 0.5, P.z, 34, 0xffffff, 3, 7); if (hooks.bump) hooks.bump(); }
      f.near = Math.min(f.near, Math.hypot(b.position.x - P.x, b.position.z - P.z)); }); }
    const o = overNow(), ok = o ? o.type + (o.type === 'field' ? o.i : o.x + ',' + o.y) : '';
    if (ok !== lastOver) { lastOver = ok; aimRing.visible = !!(o && o.type === 'cross'); if (o && o.type === 'cross') aimRing.position.set(gx(o.x), 0.4, gz(o.y));
      F.forEach(f => { f.m.material.emissive = new THREE.Color(o && o.type === 'field' && o.i === f.key && !f.lit ? 0x2a2a10 : f.lit || 0); });
      if (hooks.over) hooks.over(o); }
  }
  function turn_remove(o) { if (o.parent) o.parent.remove(o); }
  /* the storm's dark clouds: low and drifting across the farm, so his route changes; flying into one jolts the plane (nothing lost) */
  const squalls = [];
  function addSqualls(n) { squalls.forEach(turn_remove); squalls.length = 0; if (!pilot || still) return; const B = bounds();
    for (let k = 0; k < n; k++) { const c = copy('cloud', 7.5); c.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.color = new THREE.Color(0x4a525e); o.material.transparent = true; o.material.opacity = 0.72; o.material.depthWrite = false; } });
      const dir = k % 2 ? 1 : -1, z = B.z0 + 6 + (B.z1 - B.z0 - 16) * (k + 0.5) / n + (Math.random() - 0.5) * 4;
      c.position.set(B.x0 + Math.random() * (B.x1 - B.x0), 3, z); c.userData = { dir, v: 1.6 + Math.random() * 1.6, hit: 0 }; turn.add(c); squalls.push(c);
      live.push({ obj: c, tick(dt) { if (!c.parent) return false; c.position.x += c.userData.dir * c.userData.v * dt; if (c.position.x > B.x1 + 10) c.position.x = B.x0 - 10; if (c.position.x < B.x0 - 10) c.position.x = B.x1 + 10;
        c.userData.hit = Math.max(0, c.userData.hit - dt);
        if (pilot && !c.userData.hit && Math.hypot(c.position.x - pilot.x, c.position.z - pilot.z) < 3.4) { c.userData.hit = 2.5; pilot.bump = 0.9; kick = 0.7; burst(pilot.x, 4, pilot.z, 30, 0xcfd8e4, 2, 8); if (hooks.bump) hooks.bump('cloud'); } } }); } }
  /* tailwind rings: green rings on the field middles (never on a crossing, never a gate); through one = a burst of speed */
  const boosts = [];
  const boostMat = new THREE.MeshBasicMaterial({ color: 0x5fffc4, transparent: true, opacity: 0.85 });
  function addBoosts(n) { boosts.forEach(turn_remove); boosts.length = 0; if (!pilot) return; const B = bounds();
    for (let k = 0; k < n; k++) { const fx_ = Math.floor(Math.random() * 9), fy = Math.floor(Math.random() * 9); const x = topDown ? (Math.random() - 0.5) * 30 : gx(fx_ + 0.5), z = topDown ? -8 + Math.random() * 24 : gz(fy + 0.5);
      if (x < B.x0 || x > B.x1 || z < B.z0 || z > B.z1) continue;
      const g = new THREE.Group(), r = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.18, 8, 28), boostMat); g.add(r); const gw = glow('green', 4.5); g.add(gw);
      g.position.set(x, 4.2, z); turn.add(g); boosts.push(g);
      live.push({ obj: g, tick(dt, t) { if (!g.parent) return false; r.rotation.y = t * 2.4; g.position.y = 4.2 + Math.sin(t * 3 + k) * 0.3; } }); } }

  /* ---------- the things of one turn ---------- */
  const turn = new THREE.Group(); scene.add(turn);
  const fx = new THREE.Group(); scene.add(fx);
  const live = [];   /* animated bits: { obj, tick(dt, t) -> false to drop } */
  function clearTurn() { for (const o of turn.children.slice()) { turn.remove(o); o.traverse(x => { if (x.material && x.material.map && x.material.map.isCanvasTexture) x.material.map.dispose(); }); } G.length = 0; F.length = 0; aimRing.visible = false; goal = null; goalMark.visible = false; boosts.length = 0; squalls.length = 0; lastOver = ''; }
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
    labels.forEach((lab, i) => { const g = new THREE.Group(); g.position.set(xs[i], 6, topDown ? 27 : 36);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(ph ? 3.4 : 3.9, 0.36, 10, 40), ringMat.clone()); g.add(ring);
      const b = sprite(lab, lab.length > 8 ? (ph ? 9.6 : 10) : lab.length > 3 ? 6.6 : 4.2, lab.length > 8 ? 2.6 : 3.0, { round: true, bg: '#fffaf0', edge: '#8a5a12', size: 0.6 }); b.position.set(0, 0, 0.2); g.add(b);

      turn.add(g); G.push({ g, ring, board: b, key: i, ph: Math.random() * 6 });
      live.push({ obj: g, tick(dt, t) { if (!g.parent) return false; if (!topDown) g.rotation.y = Math.sin(t * 0.8 + i) * 0.12; } }); });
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
  const goalMark = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.75, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide }));
  goalMark.rotation.x = -Math.PI / 2; goalMark.visible = false; scene.add(goalMark);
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
  function setStorm(s) { storm = Math.max(0, Math.min(1, s)); applyMood(); }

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

  /* ---------- the frame ---------- */
  let last = performance.now(), paused = false;
  function frame(now) {
    const dt0 = Math.min(0.25, (now - last) / 1000); last = now;   /* MEIR 885d17ab natural movement: real time down to 4 frames a second (at 0.05 a slow Chromebook sailed the boat in slow motion, 21 s for a 4.5 s route); 0.25 still stops a jump after a tab switch */ const t = (now - t0) / 1000;
    let dt = paused ? 0 : dt0; if (hitStop > 0) { hitStop -= dt0; dt = 0; } const dtP = Math.min(dt, 0.05);   /* dtP: what he steers and dodges (the plane in pilot, the birds) */
    if (prop) prop.rotation.z += dt0 * (paused ? 6 : 38);
    if (storm > 0.4 && !still && !paused && !flash && Math.random() < dt0 * 0.35 * storm) { flash = 1; if (onFlash) onFlash(); }   /* lightning far off: light only, never over his answer */
    if (flash > 0) { flash = Math.max(0, flash - dt0 * 3.5); hemi.intensity = M.hemi * (1 - storm * 0.45) + Math.sin(flash * Math.PI) * 2.4; skyU.top.value.setRGB(0.22 + flash * 0.6, 0.26 + flash * 0.6, 0.31 + flash * 0.6); if (!flash) applyMood(); }
    if (flight) { const f = flight; f.t = Math.min(1, f.t + dt / f.secs); const u = ease(f.t), p = f.curve.getPointAt(u), ah = f.curve.getPointAt(Math.min(1, u + 0.01)), tan = f.curve.getTangentAt(u), tan2 = f.curve.getTangentAt(Math.min(1, u + 0.04));
      const bank = Math.max(-0.7, Math.min(0.7, (tan.x * tan2.z - tan.z * tan2.x) * 18)); p.y += Math.sin(t * 30) * f.wobble * (1 - f.t);
      placePlane(p, f.t >= 1 ? p.clone().add(tan) : ah, bank);
      while (f.at.length && u >= f.at[0].u) f.at.shift().fn();
      if (f.t >= 1) { flightTan = tan.clone(); flight = null; rejoin(); f.done(); } }
    else if (pilot && !paused) pilotStep(dtP, t);   /* his own flying keeps the 0.05 s step: on a slow machine the plane he steers never jumps half a crossing in one frame */
    else if (pilot) { /* paused: the plane holds still */ }
    else { loopA += dt * 0.32 * speedK; const p = loopPos(loopA), ah = loopPos(loopA + 0.02); placePlane(p, ah, -0.32);
      if (trick) { trick.t = Math.min(1, trick.t + dt / 1.6); const k = Math.sin(trick.t * Math.PI), e = trick.t * trick.t * (3 - 2 * trick.t);   /* a trick for a run: a roll, a loop or a wing-over, never the same twice */
        if (trick.k === 0) planeRoot.rotateZ(e * Math.PI * 2); else if (trick.k === 1) { planeRoot.position.y += Math.sin(e * Math.PI) * 6; planeRoot.rotateX(-e * Math.PI * 2); } else { planeRoot.position.y += k * 4; planeRoot.rotateZ(k * 1.3); }
        if (trick.t >= 1) trick = null; } }
    if (flock && flock.pilot) { const f = flock; f.t += dtP; const k = f.t / f.secs; birds.forEach((b, i) => { b.visible = true; const side = i - 2; b.position.set(f.x0 + (f.x1 - f.x0) * k + Math.abs(side) * -1.4 * f.dir, 4 + Math.abs(side) * 0.3 + Math.sin(t * 8 + i) * 0.3, f.z + side * 1.8); b.rotation.y = f.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        b.traverse(o => { if (/wing/i.test(o.name)) o.rotation.z = Math.sin(t * 14 + i) * 0.6 * (/L/.test(o.name) ? 1 : -1); }); });
      if (k >= 1) { birds.forEach(b => { b.visible = false; }); const r = f.res, h = f.hit, near = f.near; flock = null; r({ hit: !!h, near }); } }
    else if (flock) { const f = flock; f.t += dt; birds.forEach((b, i) => { b.visible = true; const k = f.t / 2.6, side = i - 2; b.position.set(f.at.x - 30 + k * 60 + side * 1.5, f.at.y + Math.abs(side) * 0.8 + Math.sin(t * 8 + i) * 0.3, f.at.z + side * 2.2); b.rotation.y = Math.PI / 2; b.traverse(o => { if (/wing/i.test(o.name)) o.rotation.z = Math.sin(t * 14 + i) * 0.6 * (/L/.test(o.name) ? 1 : -1); }); });
      if (f.climb && !flight) { f.climb = Math.min(1, f.climb + dt * 1.5); planeRoot.position.y += Math.sin(f.climb * Math.PI) * 5; planeRoot.rotateX(-0.25 * Math.sin(f.climb * Math.PI)); }
      if (f.hit == null && f.t > 1.25) { f.hit = !f.climb; if (f.hit) { burst(planeRoot.position.x, planeRoot.position.y, planeRoot.position.z, 26, 0xffffff, 3, 6); kick = 0.6; } }
      if (f.t > 2.6) { birds.forEach(b => { b.visible = false; }); const r = f.res, h = f.hit; flock = null; r(!!h); } }
    if (gust > 0 && !flight) { gust = Math.max(0, gust - dt0 / 1.6); const g = Math.sin(gust * Math.PI); planeRoot.rotateZ(Math.sin(t * 13) * 0.55 * g); planeRoot.position.y += Math.sin(t * 9) * 1.8 * g; planeRoot.position.x += g * 3; }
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
    if (trick && !still) { const k = Math.sin(trick.t * Math.PI) * 0.22; camera.position.lerp(planeRoot.position, k); }   /* the camera swoops in for the trick */
    camera.lookAt(look); camera.updateMatrixWorld(true); placeBoards();
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  resize(); setMood('day'); placePlane(loopPos(0), loopPos(0.02), -0.3); requestAnimationFrame(frame);

  /* ---------- picking: what is under his finger ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  function toNdc(x, y) { const r = canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); }
  function screenOf(v) { const p = v.clone().project(camera), r = canvas.getBoundingClientRect(); return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height }; }
  function inPoly(x, z, xy) { let c = false; for (let i = 0, j = xy.length - 1; i < xy.length; j = i++) { const a = xy[i], b = xy[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
  function pickAt(x, y, houses) {   /* houses: a roof turn, where a tap on a drawn house is that house (MUST-F4); other turns pick the ground */
    for (const g of G) { const s = screenOf(g.g.position.clone()), e = screenOf(g.g.position.clone().add(new THREE.Vector3(3.6, 0, 0))), r = Math.max(36, Math.abs(e.x - s.x) * 1.15), b = screenOf(g.g.position.clone().add(new THREE.Vector3(0, 5.1, 0)));
      if (Math.hypot(x - s.x, y - s.y) < r ) return { type: 'gate', i: g.key }; }
    toNdc(x, y);
    /* MUST-F4: a house on a flood turn is drawn standing up, its red roof 1 to 1.5 rows above its crossing on the screen: a tap on the drawn
       house (roof, walls or the boy on it) is that house's crossing, tested before the ground under the finger */
    const RV = houses ? R4.filter(g => g.parent && g.visible) : [];
    if (RV.length) { const rh = ray.intersectObjects(RV, true)[0]; let o = rh && rh.object; while (o && !(o.userData && o.userData.p && o.userData.boy)) o = o.parent; if (o) return { type: 'cross', x: o.userData.p[0], y: o.userData.p[1], roof: 1 }; }
    const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(floorPlane, hit)) return null;
    for (const f of F) if (inPoly(hit.x, hit.z, f.xy)) return { type: 'field', i: f.key };
    const gxv = hit.x / U + 5, gyv = -hit.z / U + 5, cx = Math.round(gxv), cy = Math.round(gyv);
    if (cx < 0 || cx > N || cy < 0 || cy > N) return null;
    if (Math.hypot(gxv - cx, gyv - cy) > 0.48) return null;   /* between crossings: not a point */
    return { type: 'cross', x: cx, y: cy };
  }
  function planeScreen() { return screenOf(planeRoot.position.clone()); }


  /* ---------- chapter 4, THE FLOOD (G-FLIGHT rescue 12-24): the river is over the valley. A lake round the farm that rises with
     the stage, water on some fields inside (never on a point he needs, never on the two number roads), roofs with a boy waving on
     top, and the rescue boat that comes to a raft and takes him in. Library art only: game-tex-water, game-house-2, game-boy, game-boat-3. */
  const waterTex = tex('/pics/game-tex-water.webp', 1, 1);
  const waterMat = new THREE.MeshStandardMaterial({ map: waterTex, color: 0x9cc6d2, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.9, polygonOffset: true, polygonOffsetFactor: -3 });
  const lake = (() => { const sh = new THREE.Shape([new THREE.Vector2(-150, -150), new THREE.Vector2(150, -150), new THREE.Vector2(150, 150), new THREE.Vector2(-150, 150)]), e = N * U / 2 + 1.2;
    sh.holes.push(new THREE.Path([new THREE.Vector2(-e, -e), new THREE.Vector2(-e, e), new THREE.Vector2(e, e), new THREE.Vector2(e, -e)]));
    const geo = new THREE.ShapeGeometry(sh); geo.rotateX(-Math.PI / 2); { const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 14, p.getZ(i) / 14); }
    const m = new THREE.Mesh(geo, waterMat); m.visible = false; scene.add(m); return m; })();
  let floodK = 0, floodWant = 0;
  live.push({ obj: lake, tick(dt, t) { if (!lake.visible) return; floodK += (floodWant - floodK) * Math.min(1, dt * 1.5); lake.position.y = 0.04 + floodK * 1.1; waterTex.offset.set(Math.sin(t * 0.13) * 0.4, t * 0.025); } });
  function flood(on, k) { lake.visible = !!on; floodWant = on ? Math.max(0, Math.min(1, k || 0)) : 0; if (!on) floodK = 0; }
  /* water on fields inside the farm: about k of the squares, never near a point he needs (keep), never under a field, never on the roads */
  function wet(k, keep) { keep = keep || []; const r = rnd(Math.floor(Math.random() * 1e9)), out = [];
    for (let i = 1; i < N; i++) for (let j = 1; j < N; j++) {
      if (r() > k + ((i >= 8 || j >= 8) ? floodWant * 0.6 : 0)) continue; const cx = i + 0.5, cy = j + 0.5;   /* the far edge goes under first: the lake creeps in as it rises */
      if (keep.some(p => Math.abs(p[0] - cx) < 1.6 && Math.abs(p[1] - cy) < 1.6)) continue;
      if (F.some(f => [[0, 0], [-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].some(d => inPoly(gx(cx + d[0]), gz(cy + d[1]), f.xy)))) continue;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(U - 0.2, U - 0.2), waterMat); m.rotation.x = -Math.PI / 2; m.position.set(gx(cx), 0.09, gz(cy)); turn.add(m); out.push([i, j]); }
    return out; }
  /* a roof in the water at a point, a boy on it who waves; the house stands on the crossing, so the crossing IS the roof */
  function roofs(list) { return list.map((p, i) => { const g = new THREE.Group(), h = copy('house-2', 3.7); g.add(h);
      const ring = new THREE.Mesh(new THREE.CircleGeometry(2.3, 24), waterMat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.1; g.add(ring);
      const b = new THREE.Box3().setFromObject(h), top = b.max.y, boy = copy('boy', 1.8); boy.position.set(0, top - 0.35, 0); g.add(boy);
      let armR = null; boy.traverse(o => { if (/armR/.test(o.name)) armR = o; });
      g.position.set(gx(p[0]), 0, gz(p[1])); g.rotation.y = (i - 1) * 0.5; g.userData = { boy, top, p }; turn.add(g);
      live.push({ obj: g, tick(dt, t) { if (!g.parent) return false; if (armR && !g.userData.saved) armR.rotation.z = -2.4 + Math.sin(t * 7 + i) * 0.5; } });
      return g; }); }
  let R4 = [];
  /* where his drop went on a miss: an orange ring on that crossing, until the next turn (SHOULD, REV-G-FLIGHT-3-R3) */
  function missMark(p) { const m = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.6, 32), new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.95, depthTest: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(gx(p[0]), 0.25, gz(p[1])); m.renderOrder = 21; m.userData.miss = p.slice(); turn.add(m);
    live.push({ obj: m, tick(dt, t) { if (!m.parent) return false; const k = 1 + Math.sin(t * 6) * 0.12; m.scale.set(k, k, k); } }); return m; }
  /* the boat comes in to the raft; the boy on that roof climbs down into it; it sails off to the barn */
  function rescue(p) { const X = gx(p[0]), Z = gz(p[1]), roof = R4.find(g => g.userData.p[0] === p[0] && g.userData.p[1] === p[1]);
    const boat = copy('boat-3', 4.4); boat.position.set(X + 18, 0.1, Z + 6); turn.add(boat);
    let t = 0; return new Promise(res => { live.push({ obj: boat, tick(dt, tt) { if (!boat.parent) { res(); return false; } t += dt / (still ? 0.3 : 1.6); const k = Math.min(1, t);
      boat.position.set(X + 2.6 + 15.4 * (1 - ease(k)), 0.1 + Math.sin(tt * 3) * 0.08, Z + 1.4 + 4.6 * (1 - ease(k))); boat.rotation.y = -Math.PI / 2 + Math.sin(tt * 2) * 0.05;
      if (roof && k > 0.6) { const u = Math.min(1, (k - 0.6) / 0.4), by = roof.userData.boy; roof.userData.saved = 1; by.position.set(2.2 * u, (roof.userData.top - 0.35) * (1 - u) + 0.9 * u + Math.sin(u * Math.PI) * 1.2, 1.2 * u); }
      if (k >= 1) { burst(X + 2.6, 0.4, Z + 1.4, 26, 0xcfe8f0, 2, 6); res(); return false; } } }); }); }
  /* THE ROPE (G-FLIGHT depth, catalog 037+005): two roofs on one road; he sets the rope to the distance and fires it from the first roof.
     Right: it holds roof to roof and the boy on the other roof slides across. Too short: its end falls into the water before the roof.
     Too long: it reaches past the roof and sags into the water between them. Two straight pieces, start to middle and middle to end. */
  const ropeMat = new THREE.MeshLambertMaterial({ color: 0xffe2a0, emissive: 0x7a5a20 });   /* lit a little, so it shows at night and from the camera's height */
  function piece() { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1, 8), ropeMat); m.renderOrder = 5; return m; }
  function span(m, A, B2) { const d = B2.clone().sub(A), L = Math.max(0.001, d.length()); m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, L, 1);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
  function rope(a, b, len, ok) {
    const ra = R4.find(g => g.userData.p[0] === a[0] && g.userData.p[1] === a[1]), rb = R4.find(g => g.userData.p[0] === b[0] && g.userData.p[1] === b[1]);
    const ya = ra ? ra.userData.top + 0.2 : 3, yb = rb ? rb.userData.top + 0.2 : 3, A = new THREE.Vector3(gx(a[0]), ya, gz(a[1])), Bp = new THREE.Vector3(gx(b[0]), yb, gz(b[1]));
    const dir = Bp.clone().sub(A).setY(0).normalize(), gap = Math.hypot(Bp.x - A.x, Bp.z - A.z), want = len * U;
    const p1 = piece(), p2 = piece(); turn.add(p1); turn.add(p2); const E = A.clone(), M = A.clone();
    let t = 0; return new Promise(res => { live.push({ obj: p1, tick(dt) { if (!p1.parent) { res(); return false; } t += dt / (still ? 0.3 : 1);
      const shoot = Math.min(1, t / 0.7), reach = want * ease(shoot);   /* it flies out straight from his roof */
      E.copy(A).addScaledVector(dir, reach); E.y = ya + (yb - ya) * Math.min(1, reach / gap);
      let fallK = Math.max(0, Math.min(1, (t - 0.8) / 0.5));
      if (ok) { E.copy(Bp); fallK = 0; }
      if (!ok && want < gap) { E.y = E.y + (0.15 - E.y) * ease(fallK); }   /* too short: the end drops into the water */
      M.copy(A).lerp(E, 0.5); if (!ok && want > gap && fallK > 0) { E.copy(A).addScaledVector(dir, gap + (want - gap) * (1 - fallK)); E.y = yb; M.copy(A).lerp(E, 0.5); M.y = M.y + (0.15 - M.y) * ease(fallK); }   /* too long: slack, it sags into the water */
      span(p1, A, M); span(p2, M, E);
      if (ok && rb && t > 0.9) { const u = Math.min(1, (t - 0.9) / 0.9), by = rb.userData.boy; rb.userData.saved = 1;   /* he slides across, hand over hand */
        const w = Bp.clone().lerp(A, ease(u)); by.position.set(0, 0, 0); rb.worldToLocal(w); by.position.copy(w).add(new THREE.Vector3(0, -1.6, 0)); }
      if (t >= (ok ? 1.9 : 1.4)) { if (!ok) burst(E.x, 0.3, E.z, 18, 0xcfe8f0, 1.5, 5); else burst(A.x, ya, A.z, 30, 0xe8d29a, 2, 6); res(); return false; } } }); }); }
  /* THE RIVER (G-FLIGHT depth, catalog 026+028+045): the rain comes; the water fills the grid row by row up to the height he predicted,
     and the wall of sandbags he built along that row holds it; the rows above stay dry. */
  const riverMat = new THREE.MeshLambertMaterial({ color: 0x3a78b8, transparent: true, opacity: 0.82 });
  let riverRows = 0;
  function river(h) {
    for (let x = 0; x <= N; x++) { const g = crate('crate'); g.userData.chute.forEach(c => { c.visible = false; }); g.scale.setScalar(0.6); g.position.set(gx(x), 0, gz(h)); turn.add(g); }   /* his wall: along the row */
    const cells = []; for (let j = 0; j < h; j++) for (let i = 0; i < N; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(U, U), riverMat); m.rotation.x = -Math.PI / 2; m.position.set(gx(i + 0.5), 0.12, gz(j + 0.5)); m.visible = false; m.userData.row = j; turn.add(m); cells.push(m); }
    setStorm(0.7); riverRows = 0; let t = 0;
    return new Promise(res => { live.push({ obj: cells[0] || turn, tick(dt) { if (cells[0] && !cells[0].parent) { res(); return false; } t += dt / (still ? 0.25 : 1);
      const rows = Math.min(h, Math.floor(t * h / 1.6) + 1); if (rows !== riverRows) { riverRows = rows; cells.forEach(m => { m.visible = m.userData.row < rows; }); }
      if (t >= 2.1) { setStorm(0); burst(gx(5), 0.6, gz(h + 0.6), 40, 0xe8d29a, 3, 8); res(); return false; } } }); }); }
  function riverNow() { return riverRows; }
  /* THE SHELTER HILL (G-FLIGHT depth, catalog 057+036): every boy he saved stands on the hill by the shul, and stays (the count is kept
     on this computer). At most 30 are drawn (library boy), in rows in front of the shul; the newest one waves. */
  const shelterG = new THREE.Group(); scene.add(shelterG); let shelterN = 0;
  function shelter(n) { n = Math.max(0, Math.min(30, n | 0)); if (n === shelterN) return shelterN;
    while (shelterG.children.length > n) shelterG.remove(shelterG.children[shelterG.children.length - 1]);
    for (let i = shelterG.children.length; i < n; i++) { const b = copy('boy', 4.6), row = Math.floor(i / 6), col = i % 6, x = 39 + col * 2.8 + (row % 2) * 1.4, z = -21 - row * 2.2;   /* the open slope in front of the houses, facing the farm */
      b.position.set(x, hillH(x, z), z); b.rotation.y = -1.9; shelterG.add(b); }
    const last = shelterG.children[n - 1]; let armR = null; if (last && n > shelterN) last.traverse(o => { if (/armR/.test(o.name)) armR = o; });
    if (armR) { let t = 0; live.push({ obj: last, tick(dt) { t += dt; if (!last.parent || t > 3) { armR.rotation.z = 0; return false; } armR.rotation.z = -2.4 + Math.sin(t * 8) * 0.5; } }); }
    shelterN = n; return n; }
  /* the rope, on screen (for the test and a reviewer): where its two ends and middle are */
  function ropeNow() { const r = turn.children.filter(o => o.material === ropeMat); return r.length; }
  /* a boat waiting at a point (stage 3: how far must it go?) */
  function boatAt(p) { const b = copy('boat-3', 4.4), bg = glow('blue', 6); bg.position.y = 3; b.add(bg); b.position.set(gx(p[0]), 0.1, gz(p[1])); b.rotation.y = -Math.PI / 2; turn.add(b);
    const ring = new THREE.Mesh(new THREE.CircleGeometry(2.4, 24), waterMat); ring.rotation.x = -Math.PI / 2; ring.position.set(gx(p[0]), 0.1, gz(p[1])); turn.add(ring);
    live.push({ obj: b, tick(dt, t) { if (!b.parent) return false; b.position.y = 0.1 + Math.sin(t * 2.6) * 0.08; } }); return b; }
  /* sandbag corners for the wall (a crate with no chute, on the crossing) and the wall between them */
  function sandbag(p) { const g = crate('crate'); g.userData.chute.forEach(c => { c.visible = false; }); const gw = glow('gold', 5); gw.position.y = 2.2; g.add(gw); g.position.set(gx(p[0]), 0, gz(p[1])); turn.add(g); return g; }
  /* THREE MISSIONS (G-FLIGHT 12-25). PLAN: a fallen pine across one turn (library pine-2, laid down), the boat that sails his way, leg by
     leg along the lines (the jumps glow as it passes, so he can count them). BUILD: the wall between his sandbags rises when the island is
     closed, and a boy steps onto the dry island. */
  let boat3 = null;
  function fallen(p) { const g = new THREE.Group(), t = copy('pine-2', 5.2); t.rotation.z = Math.PI / 2 - 0.15; t.position.set(-1.6, 0.6, 0); g.add(t);
    const r = copy('rock-2', 1.2); r.position.set(1.2, 0, 0.8); g.add(r); const w = glow('red', 9); w.position.y = 2.2; g.add(w);   /* a red light: no way through here (seen at night) */
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 1, 12, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xff3a22, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 6; g.add(beam);   /* REV look 12-25: a red beam over the tree, readable on a phone at night */
    live.push({ obj: g, tick(dt, t) { if (!g.parent) return false; w.material.opacity = 0.6 + Math.sin(t * 4) * 0.35; } });
    g.position.set(gx(p[0]), 0, gz(p[1])); g.rotation.y = 0.7; turn.add(g); return g; }
  function sail(pts) { const b = boat3; if (!b) return Promise.resolve();
    const legs = []; for (let i = 1; i < pts.length; i++) legs.push([pts[i - 1], pts[i]]);
    return legs.reduce((pr, L) => pr.then(() => new Promise(res => { const a = L[0], z = L[1], n = Math.abs(z[0] - a[0]) + Math.abs(z[1] - a[1]); let t = 0, lit = 0;
      b.rotation.y = Math.atan2(gx(z[0]) - gx(a[0]), gz(z[1]) - gz(a[1]));   /* faces where it sails (the rescue boat: -x is -PI/2) */
      live.push({ obj: b, tick(dt) { if (!b.parent) { res(); return false; } t += dt / (still ? 0.05 : 0.45 * n); const k = Math.min(1, t), u = k * n;
        b.position.x = gx(a[0] + (z[0] - a[0]) * k); b.position.z = gz(a[1] + (z[1] - a[1]) * k);
        while (lit < Math.floor(u + 1e-6) && lit < n) { lit++; const q = [a[0] + Math.sign(z[0] - a[0]) * lit, a[1] + Math.sign(z[1] - a[1]) * lit], gw = glow('blue', 4.5); gw.position.set(gx(q[0]), 0.5, gz(q[1])); turn.add(gw);
          const p0 = [q[0] - Math.sign(z[0] - a[0]), q[1] - Math.sign(z[1] - a[1])], x0 = gx(p0[0]), z0 = gz(p0[1]), x1 = gx(q[0]), z1 = gz(q[1]), L = Math.hypot(x1 - x0, z1 - z0);   /* one bright piece of wake per jump: he counts them (lit the same day or night) */
          const wk = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.5, L - 0.7), 0.3, 1), new THREE.MeshBasicMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.95 })); wk.position.set((x0 + x1) / 2, 1, (z0 + z1) / 2); wk.rotation.y = -Math.atan2(z1 - z0, x1 - x0); turn.add(wk); }
        if (k >= 1) { res(); return false; } } }); })), Promise.resolve()); }
  function wallUp(C) { for (let i = 0; i < 4; i++) { const a = C[i], z = C[(i + 1) % 4], n = Math.abs(z[0] - a[0]) + Math.abs(z[1] - a[1]);
      for (let j = 1; j < n; j++) { const q = [a[0] + Math.sign(z[0] - a[0]) * j, a[1] + Math.sign(z[1] - a[1]) * j], g = crate('crate'); g.userData.chute.forEach(c => { c.visible = false; }); g.scale.setScalar(0.7); g.position.set(gx(q[0]), 0, gz(q[1])); turn.add(g); } }
    const cx = (C[0][0] + C[2][0]) / 2, cy = (C[0][1] + C[2][1]) / 2, boy = copy('boy', 1.8); boy.position.set(gx(cx), 0.2, gz(cy)); turn.add(boy);
    burst(gx(cx), 0.6, gz(cy), 40, 0xe8d29a, 3, 8); }
  return {
    fallen, sail, wallUp,
    flood, wet, roofs(l) { R4 = roofs(l); return R4; }, rescue, rope, ropeNow, river, riverNow, shelter, shelterNow: () => shelterN, boatAt(p) { boat3 = boatAt(p); return boat3; }, sandbag, floodNow: () => lake.visible ? floodWant : 0, roofsShown: () => R4.filter(g => g.parent).length,
    setMood, setStorm, resize, frameFor(top) { topFree = top; frameCam(); },
    pause(p) { paused = !!p; }, isPaused: () => paused, still(s) { still = !!s; }, speed(k) { speedK = k; }, lamps(on) { lampOn = on ? 1 : 0; applyMood(); },
    grid(on) { gridG.visible = on; farm.visible = true; if (topDown === !on) return; topDown = !on; frameCam(); },
    clear: clearTurn,
    flare, lantern, gates, fields, roads, path, people, burst, gx, gz, U,
    aim(p) { if (!p) { aimRing.visible = false; return; } aimRing.visible = true; aimRing.position.set(gx(p[0]), 0.4, gz(p[1])); },
    gatesShown: () => G.length, gatesAt: () => G.map(g => ({ x: g.g.position.x, z: g.g.position.z, key: g.key })), fieldsAt: () => F.map(f => ({ x: f.cx, z: f.cz, key: f.key })), fieldsShown: () => F.length, keysAt: () => G.map(g => g.key),
    gateLight(i, how) { const g = G[i]; if (!g) return; g.ring.material.emissive.set(how === 'right' ? 0x6a5000 : how === 'wrong' ? 0x000000 : 0x2a1c00); if (how === 'wrong') g.ring.material.color.set(0x8c8c8c); if (how === 'right') { const p = g.g.position; burst(p.x, p.y, p.z, 60, 0xffd23c, 6, 14); } },
    fieldLight(i, how) { const f = F[i]; if (!f) return; f.lit = how === 'right' ? 0x5a4a00 : 0; f.m.material.emissive = new THREE.Color(how === 'right' ? 0x5a4a00 : 0x000000); f.m.material.color.set(how === 'wrong' ? 0x9a9a8a : f.m.material.color.getHex()); f.ring.forEach(h => { h.material = h.material.clone(); h.material.emissive = new THREE.Color(how === 'right' ? 0x3a6a00 : 0x000000); }); },
    /* a drop over a crossing; the crate lands there (his answer), dust, a short freeze, a camera kick */
    async drop(p, what, ok) {
      const X = gx(p[0]), Z = gz(p[1]); let fell = null;
      if (pilot) { await fall(crate(what), planeRoot.position.clone().add(new THREE.Vector3(0, -1.2, 0)), new THREE.Vector3(X, 0, Z)); if (pilot) { if (!ok) pilot.bump = 0.5; else pilot.boost = Math.max(pilot.boost, 0.7); } return { x: X, z: Z }; }   /* the run can end while the crate falls */   /* he flew there himself: the crate falls from where he is */
      await fly([[X - 2, 12, Z + 26], [X, 9, Z + 3], [X + 1, 9.5, Z - 10], [X + 6, 15, Z - 28]], ok === false ? 2.6 : 2.1, { at: [{ u: 0.5, fn: () => { fell = fall(crate(what), planeRoot.position.clone().add(new THREE.Vector3(0, -1.2, 0)), new THREE.Vector3(X, 0, Z)); } }] });
      if (fell) await fell; return { x: X, z: Z };
    },
    houses,
    showCorners() { F.forEach(f => f.marks && f.marks()); },   /* G-FLIGHT: after a miss on square corners, the square corners are shown */
    trick(n) { if (!flight && !still && !trick) trick = { t: 0, k: n % 3 }; },
    land: () => { hitStop = still ? 0 : 0.09; kick = 0.5; },
    /* G-FLIGHT 12-22: a gust of wind (between turns only), lightning news for the thunder, fireworks over the farm (pooled sparks) */
    gust() { if (still) return false; gust = 1; kick = 0.5; return true; }, onLightning(fn) { onFlash = fn; },
    fireworks(n) { if (still) return; const C = [0xffd23c, 0xff6b6b, 0x6bc5ff, 0x9bff8a, 0xffffff];
      for (let k = 0; k < (n || 3); k++) setTimeout(() => { burst((Math.random() - 0.5) * 34, 22 + Math.random() * 8, -6 - Math.random() * 16, 55, C[(k + Math.floor(Math.random() * 5)) % 5], 5, 18); }, k * 260); },
    async through(i, ok) { const g = G[i]; if (!g) return; const p = g.g.position;
      if (pilot) { hitStop = still ? 0 : 0.07; kick = ok ? 0.4 : 0.25; if (ok) pilot.boost = 1; else { pilot.bump = 0.7; burst(p.x, p.y, p.z, 14, 0x9a9a9a, 1, 4); } await new Promise(r => setTimeout(r, still ? 100 : 450)); return; }
      if (ok) await fly([[p.x, p.y + 4, p.z + 18], [p.x, p.y, p.z], [p.x * 0.5, p.y + 8, p.z - 30]], 1.9, { at: [{ u: 0.5, fn: () => { hitStop = still ? 0 : 0.07; kick = 0.4; } }] });
      else await fly([[p.x, p.y + 4, p.z + 18], [p.x + 1.2, p.y - 0.5, p.z + 2], [p.x + 3, p.y + 2, p.z - 20]], 2.4, { wobble: 0.8, at: [{ u: 0.48, fn: () => { kick = 0.25; burst(p.x, p.y, p.z, 14, 0x9a9a9a, 1, 4); } }] }); },
    async touchdown(i, ok) { const f = F[i]; if (!f) return; let cx = f.cx, cz = f.cz;
      if (pilot) { cx = pilot.x; cz = pilot.z; const hx = Math.sin(pilot.h), hz = -Math.cos(pilot.h);   /* he lands where he is, along his own heading, then takes off again */
        if (ok) { await fly([[cx + hx * 3, 1.2, cz + hz * 3], [cx + hx * 6, 0.5, cz + hz * 6], [cx + hx * 9, 0.6, cz + hz * 9], [cx + hx * 14, 4, cz + hz * 14]], 1.8, { at: [{ u: 0.35, fn: () => { hitStop = still ? 0 : 0.09; kick = 0.5; burst(cx + hx * 6, 0.5, cz + hz * 6, 40, 0xd9c290, 3, 9); } }] }); pilot.boost = 1; }
        else await fly([[cx + hx * 3, 2.2, cz + hz * 3], [cx + hx * 7, 3.2, cz + hz * 7], [cx + hx * 12, 4.5, cz + hz * 12]], 1.6, { wobble: 0.6, at: [{ u: 0.4, fn: () => { kick = 0.25; burst(cx + hx * 4, 1, cz + hz * 4, 14, 0xb0a080, 1.5, 5); } }] });
        return; }
      if (ok) await fly([[cx, 10, cz + 30], [cx, 1.2, cz + 6], [cx, 0.5, cz], [cx, 0.6, cz - 5], [cx + 4, 14, cz - 30]], 2.9, { at: [{ u: 0.5, fn: () => { hitStop = still ? 0 : 0.09; kick = 0.5; burst(cx, 0.5, cz, 40, 0xd9c290, 3, 9); } }] });
      else await fly([[cx, 10, cz + 30], [cx, 2.4, cz + 4], [cx, 3.6, cz - 6], [cx - 6, 14, cz - 30]], 2.7, { wobble: 0.6, at: [{ u: 0.45, fn: () => { kick = 0.25; burst(cx, 1, cz, 14, 0xb0a080, 1.5, 5); } }] }); },
    /* G-FLIGHT 12-23: piloting */
    pilot(on) { if (!on) { pilot = null; touchAt = null; goal = null; goalMark.visible = false; keyV = { x: 0, z: 0 }; boosts.forEach(turn_remove); boosts.length = 0; aimRing.visible = false; lastOver = ''; return; }
      if (pilot) return; const p = planeRoot.position, B = bounds(); pilot = { x: Math.max(B.x0, Math.min(B.x1, p.x)), z: Math.max(B.z0, Math.min(B.z1, p.z)), px: p.x, pz: p.z, h: 0, bank: 0, boost: 0, bump: 0 }; lastOver = ''; },
    piloting: () => !!pilot, on(h) { hooks = h || {}; },
    keys(x, z) { keyV = { x, z }; if (x || z) { goal = null; goalMark.visible = false; } },
    /* G-FLIGHT pace 12-23: fly straight to what he tapped (a pickAt result); null clears it. A gate: through its middle, from his side */
    goTo(pk) { goal = null; goalMark.visible = false; if (!pk || !pilot) return false;
      if (pk.type === 'cross') goal = { type: 'cross', x: gx(pk.x), z: gz(pk.y), at: pk };
      else if (pk.type === 'field') { const f = F.find(q => q.key === pk.i); if (f) goal = { type: 'field', x: f.cx, z: f.cz, at: pk }; }
      else if (pk.type === 'gate') { const g = G.find(q => q.key === pk.i); if (g) goal = { type: 'gate', gx: g.g.position.x, x: g.g.position.x, z: gateZ(), at: pk }; }
      if (goal && goal.type !== 'gate') { goalMark.position.set(goal.x, 0.45, goal.z); goalMark.visible = true; }
      return !!goal; },
    goal: () => goal && goal.at,
    touch(sx, sy) { if (sx == null) { touchAt = null; return; } toNdc(sx, sy); const hit = new THREE.Vector3(); if (ray.ray.intersectPlane(floorPlane, hit)) touchAt = { x: hit.x, z: hit.z }; },
    over: overNow, boosts: addBoosts, squalls: addSqualls, bumpNow() { if (pilot) { pilot.bump = 1.1; kick = 0.6; } },
    pilotState: () => pilot && { x: pilot.x, z: pilot.z, h: pilot.h, boost: pilot.boost, bump: pilot.bump },
    /* test hook: put the plane at a spot (the robot flies straight there) */
    putPlane(x, z, h) { if (!pilot) return; pilot.x = pilot.px = x; pilot.z = pilot.pz = z; if (h != null) pilot.h = h; lastOver = '#'; if (hooks.steer) hooks.steer(); },
    /* birds that fly a lane across the farm while he flies: he steers round them (the second job); a bump only slows him */
    flockLane() { if (flock || !pilot || still) return null; const B = bounds(), dir = Math.random() < 0.5 ? 1 : -1, near = pilot.z + (Math.random() - 0.5) * 10, z = Math.max(B.z0 + 3, Math.min(B.z1 - 6, near));
      flock = { pilot: true, t: 0, secs: 5.5, dir, x0: dir > 0 ? B.x0 - 14 : B.x1 + 14, x1: dir > 0 ? B.x1 + 14 : B.x0 - 14, z, hit: false, near: 99 };
      return new Promise(res => { flock.res = res; }); },
    birds: sendBirds, climb, flying: () => !!flight || !!flock, flockLive: () => !!flock,
    boardsAt: () => BOARDS.map((B, i) => ({ i, label: B.s.userData.label, up: B.s.center.x === 1 && B.s.center.y === 0.5, across: B.s.center.x === 0.5 && B.s.center.y === 1 && !B.drop, top: B.s.material.depthTest === false && B.s.material.fog === false, at: screenOf(B.s.getWorldPosition(new THREE.Vector3())), px: Math.abs(screenOf(B.s.getWorldPosition(new THREE.Vector3())).y - screenOf(B.s.getWorldPosition(new THREE.Vector3()).addScaledVector(new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion), B.s.scale.y)).y), ground: screenOf(posts.localToWorld(B.p.clone())) })),   /* REV-G-FLIGHT-3: tests check each board against its line */
    missMark, missMarks: () => turn.children.filter(o => o.userData && o.userData.miss).map(o => o.userData.miss),
    roofScreen: () => R4.filter(g => g.parent && g.visible).map(g => { g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g.children[0]), top = screenOf(new THREE.Vector3((b.min.x + b.max.x) / 2, b.max.y - (b.max.y - b.min.y) * 0.18, (b.min.z + b.max.z) / 2));
      const cs = []; for (const X of [b.min.x, b.max.x]) for (const Y of [b.min.y, b.max.y]) for (const Z of [b.min.z, b.max.z]) cs.push(screenOf(new THREE.Vector3(X, Y, Z)));   /* the house's box on the screen, for a test that looks for the part of its roof he can see */
      return { p: g.userData.p.slice(), roof: top, ground: screenOf(new THREE.Vector3(g.position.x, 0, g.position.z)), box: { x0: Math.min(...cs.map(c => c.x)), x1: Math.max(...cs.map(c => c.x)), y0: Math.min(...cs.map(c => c.y)), y1: Math.max(...cs.map(c => c.y)) } }; }),
    pickAt, planeScreen, screenAtPoint(p) { return screenOf(new THREE.Vector3(gx(p[0]), 0, gz(p[1]))); },
    screenOfGate(i) { const g = G[i]; return g ? screenOf(g.g.position.clone()) : null; }, screenOfField(i) { const f = F[i]; return f ? screenOf(new THREE.Vector3(f.cx, 1, f.cz)) : null; }
  };
}
