/* v2/app/games/yard/world.js: THE BUILDERS' YARD 2.0, the yard in 3D (three.js, 2.0's own copy in v2/app/lib).
   A stone yard in late golden light outside the Golden City: cobbles, the city wall and towers on the hills, Jerusalem pines, the Stone Gate
   rising course by course, a timber crane with its rope and hook, the dispatch table, and the wagons he loads. The load is the base-ten
   picture, exact: a slab is a 10 x 10 face of carved blocks (one hundred), a beam ten blocks (one ten), a block one (one); slabs stand on
   edge fanned so every one shows, beams stand as poles, blocks in a row. The shared painted models (art/models) and textures (game-tex-*).
   The world never judges: the game tells it what happened.
   Pictures named here (so v2/build.js copies them): /pics/game-tex-cobble.webp /pics/game-tex-goldstone.webp /pics/game-tex-sandstone.webp
   /pics/game-tex-planks.webp /pics/game-tex-meadow.webp /pics/game-tex-rope.webp /pics/game-tex-gravel.webp /pics/game-tex-granite.webp
   /pics/game-tex-bark.webp /pics/game-tex-brass.webp
   /pics/game-e5-crane.webp /pics/game-e5-scaffold.webp /pics/game-e5-house-new.webp /pics/game-e5-gate-arch.webp /pics/game-far-goldencity-2b.webp /pics/game-e5-wagon-side.webp
   /pics/game-tex-dressed-stone.webp /pics/game-e5-reb-avraham.webp /pics/game-e5-workers.webp /pics/game-e5-family.webp /pics/game-e5-mule.webp /pics/game-far-goldencity-1.webp /pics/game-e5-title.webp
   /pics/dash-w1-far-1.webp /pics/dash-w1-far-2.webp /models/game-pine-2.glb /models/game-peak-2.glb /pics/game-wheel-wagon.webp /pics/game-tree-cypress-1.webp /pics/game-tree-cypress-2.webp /pics/game-tree-olive.webp /pics/dash-act-yehuda-1.webp /pics/dash-act-yehuda-3.webp /pics/dash-act-yehuda-4.webp /models/game-boy.glb /models/game-guide.glb /models/game-lantern-2.glb */
if (document.fonts && document.fonts.load) document.fonts.load('900 40px Andika');   /* rule 13 (FIX2): the words on the boards use Andika, the round a and g; load its bold face before the first board */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
import * as GFX from '../../stage/gfx-kit.js';   /* MONDAY section 2 (seat G-YARD): the shared kit's pooled fireworks and dust */

function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
function dig(n) { n = Number(n) || 0; return [Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10]; }

export async function createYard(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  let pr = Math.min(window.devicePixelRatio || 1, 1.5); renderer.setPixelRatio(pr);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(42, 1, 0.1, 1500);
  const TL = new THREE.TextureLoader(), maxA = renderer.capabilities.getMaxAnisotropy();
  function tex(name, rx, ry) { const t = TL.load('/pics/game-tex-' + name + '.webp'); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, maxA); t.repeat.set(rx || 1, ry || rx || 1); return t; }
  const mat = (name, rx, ry, o) => new THREE.MeshStandardMaterial(Object.assign({ map: tex(name, rx, ry), roughness: 0.88, metalness: 0 }, o || {}));
  /* a painted cut-out from art/ (GAME-E5): stands on its feet, always faces him; mirror: the picture turned left-right */
  function paint(file, h, aspect, mirror) { const t = TL.load('/pics/' + file + '.webp'); t.colorSpace = THREE.SRGBColorSpace; if (mirror) { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; }
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.08 })); sp.center.set(0.5, 0); sp.scale.set(h * aspect, h, 1); return sp; }
  function box(w, h, d, m, cast) { const x = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); x.castShadow = cast !== false; x.receiveShadow = true; return x; }

  /* ---------- sky and light: late golden afternoon ---------- */
  const skyU = { top: { value: new THREE.Color(0x4f7fc4) }, hor: { value: new THREE.Color(0xf6dcb4) }, glow: { value: new THREE.Color(0xffd79a) }, sunDir: { value: new THREE.Vector3(0.55, 0.22, -0.8).normalize() } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1300, 32, 16), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vP; void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.5)); float s = max(dot(vP, sunDir), 0.0); c += glow * (pow(s, 80.0) * 1.2 + pow(s, 5.0) * 0.25); gl_FragColor = vec4(c, 1.0); }' }));
  scene.add(sky);
  const DAYS = {
    K: { top: 0x5a9be0, hor: 0xe8f2ff, glow: 0xfff0c0, sx: 0.2, sy: 0.6, sun: 0xfff4e0, si: 2.4, hi: 1.2, fog: 0xe6eef5, wind: 0.4 },   /* bright noon (The Tiny Yard, YARD-K) */
    A: { top: 0x6f9fd8, hor: 0xffd9c8, glow: 0xffc8a0, sx: -0.7, sy: 0.12, sun: 0xffd0a8, si: 2.0, hi: 1.05, fog: 0xf3ddd2, wind: 0.6 },   /* early morning */
    B: { top: 0x4f7fc4, hor: 0xf6dcb4, glow: 0xffd79a, sx: 0.55, sy: 0.22, sun: 0xffe2b0, si: 2.6, hi: 1.15, fog: 0xf0dcc0, wind: 1 },     /* golden afternoon */
    E: { top: 0x3f86e0, hor: 0xd8ecff, glow: 0xfff4d0, sx: 0.2, sy: 0.75, sun: 0xfff6e6, si: 2.9, hi: 1.25, fog: 0xe6eef6, wind: 0.8 },   /* bright noon */
    C: { top: 0x6f88a8, hor: 0xdfe4e6, glow: 0xf0ead8, sx: 0.4, sy: 0.4, sun: 0xf2eee6, si: 2.0, hi: 1.3, fog: 0xdfe3e4, wind: 2.6 },     /* a windy day */
    J: { top: 0x4a6fb6, hor: 0xffcf9a, glow: 0xffb873, sx: 0.75, sy: 0.14, sun: 0xffc98a, si: 2.4, hi: 1.05, fog: 0xf2cfa8, wind: 1.2 },  /* late afternoon */
    dusk: { top: 0x2c3f86, hor: 0xff9a5c, glow: 0xffb060, sx: 0.55, sy: 0.05, sun: 0xff9d52, si: 1.7, hi: 0.8, fog: 0xe7a07a, wind: 0.7 } };
  scene.fog = new THREE.Fog(0xf0dcc0, 60, 420);
  const hemi = new THREE.HemisphereLight(0xdbe6ff, 0xa88a62, 1.15); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe2b0, 2.6); sun.position.set(18, 22, -10); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 70 }); sun.shadow.bias = -0.0005; scene.add(sun);

  /* ---------- the ground: cobbled yard, gravel road, meadow hills ---------- */
  const ground = new THREE.Mesh(new THREE.CircleGeometry(400, 64), mat('meadow', 90)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const yard = new THREE.Mesh(new THREE.CircleGeometry(19, 64), mat('cobble', 7)); yard.rotation.x = -Math.PI / 2; yard.position.y = 0.02; yard.receiveShadow = true; scene.add(yard);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(120, 3.6), mat('gravel', 30, 1)); road.rotation.x = -Math.PI / 2; road.position.set(-40, 0.015, 3.2); road.receiveShadow = true; scene.add(road);
  /* hills and the Golden City on them */
  const hillM = mat('meadow', 14);
  [[-80, -150, 70, 16], [40, -170, 90, 22], [150, -140, 60, 13], [-170, -120, 55, 12], [90, -230, 120, 30]].forEach(h => { const m = new THREE.Mesh(new THREE.SphereGeometry(h[2], 40, 14, 0, Math.PI * 2, 0, Math.PI / 2), hillM); m.scale.y = h[3] / h[2]; m.position.set(h[0], -0.5, h[1]); scene.add(m); });
  const city = new THREE.Group(); city.position.set(30, 20, -175); scene.add(city);
  const gold = mat('goldstone', 10, 1), goldT = mat('goldstone', 2, 3);
  { const wl = box(110, 7, 2.5, gold, false); wl.position.set(0, 3.5, 0); city.add(wl); }
  for (let i = -5; i <= 5; i++) { const t = box(6, 12, 6, goldT, false); t.position.set(i * 11, 6, 0); city.add(t); for (let k = -1; k <= 1; k += 2) { const c = box(1.6, 1.6, 6.4, goldT, false); c.position.set(i * 11 + k * 2.2, 12.8, 0); city.add(c); } }
  for (let i = -24; i <= 24; i++) { const c = box(1.2, 1.2, 2.6, gold, false); c.position.set(i * 2.3, 7.6, 0); city.add(c); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(7, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('goldstone', 3)); dome.position.set(-20, 12, -14); city.add(dome);
  const cityHouses = rnd(3); for (let i = 0; i < 26; i++) { const w = 4 + cityHouses() * 6, h = 4 + cityHouses() * 8, b = box(w, h, 5, goldT, false); b.position.set(-55 + cityHouses() * 110, h / 2, -6 - cityHouses() * 22); city.add(b); }
  /* RULES 17: the painted Golden City (GAME-E5, far layer) in place of the boxes; the right half (-2) waits on a HoS answer, so -1 is shown twice, the second turned left-right */
  { city.children.forEach(c => { c.visible = false; });
    const ct = TL.load('/pics/game-far-goldencity-1.webp'); ct.colorSpace = THREE.SRGBColorSpace;
    const ct2 = TL.load('/pics/game-far-goldencity-2b.webp'); ct2.colorSpace = THREE.SRGBColorSpace;   /* M3: its own right half (GAME-E5-4 line 4, no dome) */
    [[ct, -57], [ct2, 57]].forEach(([t, x]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(116, 116 * 208 / 1024), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, depthWrite: false, fog: false }));
      m.position.set(x, 116 * 208 / 1024 / 2 - 4, 0); city.add(m); }); }

  /* ---------- the shared models ---------- */
  const gl = new GLTFLoader();
  const load = u => new Promise(res => gl.load(u, g => res(g.scene), undefined, () => res(null)));
  const [pineS, peakS, boyS, guideS, lanS] = await Promise.all(['/models/game-pine-2.glb', '/models/game-peak-2.glb', '/models/game-boy.glb', '/models/game-guide.glb', '/models/game-lantern-2.glb'].map(load));
  function place(src, x, y, z, s, ry) { if (!src) return null; const o = src.clone(true); o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.y = ry || 0; o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); scene.add(o); return o; }
  const r = rnd(11), pines = [];   /* the pines sway in the wind (GREAT-GAMES 3: nothing on screen is still) */
  /* RULES 17: painted cypresses and olive trees (Pixabay, game-tree-*) in place of the low-poly cone pines; they sway at the foot (material.rotation) */
  const TREES = [['game-tree-cypress-1', 440 / 1100, 7.5], ['game-tree-cypress-2', 590 / 1100, 7], ['game-tree-olive', 780 / 791, 4.6]];
  [[-17, -8], [-21, -2], [-15, -16], [16, -14], [21, -5], [24, 4], [-26, 8], [12, -22], [-9, -24], [28, -18]].forEach((p, i) => { const T = TREES[i % 3], h = T[2] * (0.85 + r() * 0.35);
    const o = paint(T[0], h, T[1], r() < 0.5); o.position.set(p[0], 0, p[1]); scene.add(o); pines.push({ o, ph: i * 1.7 }); });
  /* RULES 17: the far mountains are a painted range from the library (dash-w1-far, Midbar Dash order 1), in place of the faceted grey peak models (GDIR: "read like pyramids");
     five panels on a ring behind the hills, each facing the yard; -1 and -2 join left to right */
  { const mt = ['/pics/dash-w1-far-1.webp', '/pics/dash-w1-far-2.webp'].map(f => { const t = TL.load(f); t.colorSpace = THREE.SRGBColorSpace; t.repeat.y = 0.74; t.offset.y = 0.26; return t; });   /* only the mountains: the desert floor of the painting is cut off */
    for (let i = 0; i < 6; i++) { const a = -1.25 + i * 0.5, d = 390, W = 260, H = W / 2;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H * 0.74), new THREE.MeshBasicMaterial({ map: mt[i % 2], transparent: true, alphaTest: 0.04, depthWrite: false, fog: false, color: 0xf4ece4 }));
      m.position.set(Math.sin(a) * d, 74, -Math.cos(a) * d); m.rotation.y = -a; m.renderOrder = -1; scene.add(m); } }

  /* the boy (his yard) by the wagon, the site foreman by the gate who calls the orders */
  /* RULES 17: the boy is a painted boy from the library (Midbar Dash Order 9, dash-act-yehuda: 4 poses a sheet, cells of 256), in place of the block model game-boy;
     he stands with a thumbs up, cheers or jumps for joy on a right load, sits and rubs his head, smiling, on a miss (GREAT-GAMES 6: a little funny) */
  const boy = new THREE.Group(); boy.position.set(-1.4, 0, -1.7); scene.add(boy);
  const POSE = {}, poseOf = (sheet, k) => { const t = TL.load('/pics/dash-act-yehuda-' + sheet + '.webp'); t.colorSpace = THREE.SRGBColorSpace; t.repeat.x = 0.25; t.offset.x = k * 0.25; return t; };
  [['idle', 4, 0], ['cheer', 3, 1], ['jump', 3, 2], ['wave', 3, 3], ['oops', 1, 2]].forEach(([n, sh, k]) => { POSE[n] = poseOf(sh, k); });
  const boyS2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: POSE.idle, transparent: true, alphaTest: 0.08 })); boyS2.center.set(0.5, 0.04); boyS2.scale.set(1.6, 1.6, 1); boy.add(boyS2);
  let boyPose = 'idle'; const pose = n => { if (boyPose !== n && POSE[n]) { boyPose = n; boyS2.material.map = POSE[n]; boyS2.material.needsUpdate = true; } };
  const foreman = new THREE.Group();
  foreman.position.set(4.6, 0, -6.5); foreman.add(paint('game-e5-reb-avraham', 2.05, 771 / 1429, true)); scene.add(foreman);   /* Reb Avraham, the master builder (GAME-E5), was a model from boxes */
  const workers = paint('game-e5-workers', 1.95, 1100 / 1194); workers.position.set(-3.6, 0, -7.0); scene.add(workers);
  if (window.STAGE && window.STAGE.calm && window.STAGE.calm()) { document.documentElement.classList.add('gk-still'); if (window.GKIT && window.GKIT.still) window.GKIT.still(true); }   /* REV G-YARD 1: game-kit.js keeps its own Calm flag; set it too, or its still() clears the class */   /* Calm reaches the kit (fewer sparks, one firework shell) */
  const FX = GFX.fx(scene, camera, null); let poof = 0;
  let farN = 0; const farV = new THREE.Vector3();
  const far = () => { farN++; const gw = new THREE.Vector3(); gateG.getWorldPosition(gw); farV.set(farN % 2 ? 0.45 : -0.45, 0.4, 0.5).unproject(camera).sub(camera.position).normalize().multiplyScalar(camera.position.distanceTo(gw) * 0.8).add(camera.position); farV.y -= 8.5; return farV.clone(); };   /* REV-G-YARD: aim by screen place, far off, so each burst is a small ring of sparkles in the sky beside the gate, under the order card and inside the screen at 1366 and 390 */
  const family = paint('game-e5-family', 1.9, 1036 / 1398); family.position.set(2.6, 0, -11.4); scene.add(family);   /* the family the new quarter is for, waiting beyond the gate */
  const mule = paint('game-e5-mule', 1.55, 997 / 921, true); mule.position.set(-11.5, 0, -1.2); scene.add(mule);
  const parts = o => { const p = {}; if (o) o.traverse(m => { if (m.name) p[m.name] = m; }); return p; };
  const boyP = parts(boy), foreP = parts(foreman);

  /* ---------- the Stone Gate: two piers that rise one stone per right load, then the lintel ---------- */
  /* the new quarter beyond the gate: one house rises for every 4 stones he lays (his work builds the city) */
  const quarter = [];
  { const wallQ = mat('goldstone', 2, 2), roofQ = mat('plaster', 1, 1), doorQ = mat('planks', 1, 1);
    [[-6.5, -12.5, 3.0, 3.0], [6.8, -13, 2.8, 3.4], [-10, -15.5, 3.6, 2.8], [10.5, -16, 3.2, 3.2], [3.6, -17.5, 3.8, 3.6]].forEach(([x, z, w, h]) => {
      const g = new THREE.Group(), pic = paint('game-e5-house-new', h * 1.25, 1, (x * 7 + z) % 2 > 0); g.add(pic);   /* M3: the painted new house (GAME-E5-4 line 6), some turned left-right */
      g.position.set(x, 0, z); g.scale.y = 0.001; g.visible = false; scene.add(g); quarter.push({ g, on: false, s: 0, x, z }); }); }
  function quarterTo(n) { quarter.forEach((q, i) => { const was = q.on; q.on = i < n; if (q.on) { q.g.visible = true; if (!was) dust(q.x, 0.3, q.z, 40); } }); }
  const gateG = new THREE.Group(); gateG.position.set(0, 0, -9); scene.add(gateG);
  const stoneM = mat('dressed-stone', 1, 1), stoneTop = new THREE.MeshStandardMaterial({ map: tex('goldstone', 1), color: 0xffe9a8, roughness: 0.6, metalness: 0.15, emissive: 0x332200 });
  /* GAME-E5-4: the footing is a row of the same dressed stones the gate is built of (was one long sandstone slab) */
  const foot = []; for (let i = 0; i < 6; i++) { const f = box(1.48, 0.4, 2.6, stoneM); f.position.set(-3.75 + i * 1.5, 0.2, 0); gateG.add(f); foot.push(f); }
  const COURSES = 9, SW = 1.5, SH = 0.62;
  let slots = [];   /* 20 stones: 9 courses x 2 piers, then the 2 lintel halves; in the Gate Raising the piers stand and 9 arch stones go up (archMode) */
  for (let c = 0; c < COURSES; c++) for (const side of [-1, 1]) slots.push({ x: side * 2.6 + (c % 2 ? 0.05 : -0.05) * side, y: 0.4 + SH / 2 + c * SH, w: SW, h: SH, d: 1.6 });
  slots.push({ x: -1.4, y: 0.4 + COURSES * SH + 0.35, w: 3.6, h: 0.7, d: 1.7 }, { x: 1.4, y: 0.4 + COURSES * SH + 0.35, w: 3.6, h: 0.7, d: 1.7 });
  const LINTEL = slots, PIER = slots.slice(0, COURSES * 2), ARCH = [];
  /* the Gate Raising (GREAT-GAMES 2, GDIR re-score: "the gate never becomes a gate"): a round arch over the two piers, 9 stones laid from both sides
     upward, the 9th the keystone at the top; ARCH order: left, right, left, right ... keystone */
  { const top = 0.4 + COURSES * SH, R = 2.6, N = 9, order = [0, 8, 1, 7, 2, 6, 3, 5, 4];
    order.forEach(k => { const a = Math.PI - (k + 0.5) * Math.PI / N, key = k === 4;
      ARCH.push({ x: Math.cos(a) * R, y: top + Math.sin(a) * R, w: key ? 1.05 : 0.88, h: key ? 0.95 : 0.72, d: 1.6, r: a - Math.PI / 2 }); }); }
  /* THREE MISSIONS (Meir 00:44: "three different missions ... a recognizable structure that grows"): each level builds one real thing from his loads, at the site under the crane.
     wall: count and bring blocks (Level K): a stone wall, 5 courses of 4, laid like bricks, then a gold top.
     tower: tens and ones (A, B, E): a tower 2 stones wide, 9 courses and 2 top stones, then its tiled roof goes on.
     bridge: add, take away, trade (the rest): two low ends, a 9-stone arch over the water, then the road on top. 20 stones each, like the gate. */
  const WALLS = [], TOWER = [], BRIDGE = [];
  for (let c = 0; c < 5; c++) for (let j = 0; j < 4; j++) WALLS.push({ x: -2.4 + j * 1.6 + (c % 2 ? 0.8 : 0) - (c % 2 && j === 3 ? 6.4 : 0), y: 0.4 + 0.36 + c * 0.72, w: 1.55, h: 0.7, d: 1.4 });
  for (let c = 0; c < 9; c++) for (const side of [-1, 1]) TOWER.push({ x: side * 0.78 + (c % 2 ? 0.08 : -0.08), y: 0.4 + SH / 2 + c * SH, w: 1.5, h: SH, d: 1.6 });
  TOWER.push({ x: -0.78, y: 0.4 + 9 * SH + 0.3, w: 1.6, h: 0.6, d: 1.8 }, { x: 0.78, y: 0.4 + 9 * SH + 0.3, w: 1.6, h: 0.6, d: 1.8 });
  { for (let c = 0; c < 2; c++) for (const side of [-1, 1]) BRIDGE.push({ x: side * 3.3, y: 0.1 + 0.8 + c * 1.6, w: 1.5, h: 1.58, d: 1.8 });   /* two tall ends; the road rests on them */
    const cy = 0.75, R = 2.55, N = 9; [0, 8, 1, 7, 2, 6, 3, 5, 4].forEach(k => { const a = Math.PI - (k + 0.5) * Math.PI / N; BRIDGE.push({ x: Math.cos(a) * R, y: cy + Math.sin(a) * R * 0.85, w: 0.95, h: 0.7, d: 1.8, r: a - Math.PI / 2 }); });
    const dy = 3.3 + 0.2; [-3, 3, -2, 2, -1, 1, 0].forEach(k => BRIDGE.push({ x: k * 1.12, y: dy, w: 1.1, h: 0.4, d: 2 })); }
  const BRIDGE2 = [];   /* the Quarry's big bridge (Meir: "a larger structure"): three piers, two arches of 5, a road of 4 long stones */
  { for (let c = 0; c < 2; c++) for (const x of [-4.6, 4.6, 0]) BRIDGE2.push({ x, y: 0.1 + 0.8 + c * 1.6, w: 1.4, h: 1.58, d: 1.8 });
    for (const [k, side] of [[0, -1], [0, 1], [4, -1], [4, 1], [1, -1], [1, 1], [3, -1], [3, 1], [2, -1], [2, 1]]) { const a = Math.PI - (k + 0.5) * Math.PI / 5, R = 1.55;   /* each arch springs between its two piers (inner faces 0.7 and 3.9 out) and its top meets the road */
      BRIDGE2.push({ x: side * 2.3 + Math.cos(a) * R, y: 1.4 + Math.sin(a) * R, w: 0.86, h: 0.58, d: 1.8, r: a - Math.PI / 2 }); }
    [-1, 1, -3, 3].forEach(k => BRIDGE2.push({ x: k * 1.35 * (Math.abs(k) === 3 ? 1.02 : 1), y: 3.5, w: 2.6, h: 0.4, d: 2 })); }
  const roofM = mat('rooftile', 2, 1), water = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.4), new THREE.MeshStandardMaterial({ map: tex('water', 2, 2), color: 0xa8c8c8, roughness: 0.3, metalness: 0.05 }));
  water.rotation.x = -Math.PI / 2; water.position.set(0, 0.06, 0); water.visible = false; gateG.add(water);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.2, 4), roofM); roof.rotation.y = Math.PI / 4; roof.position.set(0, 0.4 + 9 * SH + 0.6 + 1.1, 0); roof.visible = false; roof.castShadow = true; gateG.add(roof);
  let MISSION = null, crown = null, crownK = 0, crosser = null, crossK = 0, crossW = 4.8;
  function mission(kind) { MISSION = kind || null; slots = kind === 'tower' ? TOWER : kind === 'bridge' ? BRIDGE : kind === 'bridge2' ? BRIDGE2 : kind === 'wall' ? WALLS : LINTEL; gateTo(0);
    const wet = kind === 'bridge' || kind === 'bridge2'; foot.forEach(f => { f.visible = !wet; }); water.visible = wet; water.scale.x = kind === 'bridge2' ? 2 : 1; roof.visible = false; crown = null; if (crosser) { gateG.remove(crosser); crosser = null; } }
  function finish() {   /* the last stone is in: the roof drops on the tower; a gold top on the wall; the road on the bridge shines */
    if (!MISSION || laid.length < slots.length) return false; crownK = 0;
    if (MISSION === 'tower') { roof.visible = true; roof.scale.setScalar(0.01); crown = roof; }
    if ((MISSION === 'bridge' || MISSION === 'bridge2') && !crosser) { crossW = MISSION === 'bridge2' ? 6 : 4.8; crosser = paint('game-e5-mule', 1.7, 997 / 921); crosser.position.set(-crossW, 3.7, 0.1); gateG.add(crosser); crossK = 0; }   /* the first one over his bridge: the yard mule walks across the road he built */
    else laid.slice(MISSION === 'wall' ? -4 : MISSION === 'bridge2' ? -4 : -7).forEach(l => l.m.traverse(o => { if (o.isMesh && o.material === stoneM) o.material = capM; }));
    const v = new THREE.Vector3(); gateG.getWorldPosition(v); sparkle(v.x, 6, v.z + 1); sparkle(v.x - 2, 4, v.z + 1); sparkle(v.x + 2, 4, v.z + 1); return true; }
  const laid = []; let ARCHON = false;
  /* M3: the finished gate, painted (GAME-E5-4 line 5): when the keystone goes in, the painted gate stands where his stones were, and the family walks through it */
  const archPic = paint('game-e5-gate-arch', 9.6, 1536 / 1024); archPic.position.set(0, 0.3, 0.9); archPic.visible = false; gateG.add(archPic);
  /* wooden scaffold beside the gate */
  const plank = mat('planks', 1, 3);
  [-4.4, 4.4].forEach(x => { const sc = paint('game-e5-scaffold', 7.6, 1024 / 1536, x > 0); sc.position.set(x, 0, 0.2); gateG.add(sc); });   /* M3: the painted scaffold (GAME-E5-4 line 3) */

  /* ---------- the crane: a timber mast, a boom that slews, the rope and the hook ---------- */
  const crane = new THREE.Group(); crane.position.set(-6.2, 0, -4.6); scene.add(crane);
  const tower = paint('game-e5-crane', 9.6, 1024 / 1536); tower.position.set(0, 0, 0.3); crane.add(tower);   /* M3: the painted treadwheel crane (GAME-E5-4 line 2); its own wheel, so the code wheel is hidden; the boom stays in code */
  /* the treadwheel: the painted spoked wheel (game-wheel-wagon) on both faces of a wide drum; it turns while the crane hoists */
  const twPic = TL.load('/pics/game-wheel-wagon.webp'); twPic.colorSpace = THREE.SRGBColorSpace;
  const twFace = new THREE.MeshStandardMaterial({ map: twPic, emissiveMap: twPic, emissive: 0x806040, transparent: true, alphaTest: 0.4, roughness: 0.85, side: THREE.DoubleSide });
  const wheel = new THREE.Group(); wheel.position.set(0, 1.5, 0.9); crane.add(wheel); wheel.visible = false;
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.8, 28, 1, true), plank); drum.rotation.x = Math.PI / 2; drum.castShadow = true; wheel.add(drum);
  [-0.4, 0.4].forEach(z => { const f = new THREE.Mesh(new THREE.CircleGeometry(1.4, 32), twFace); f.position.z = z; wheel.add(f); });
  const slew = new THREE.Group(); slew.position.y = 8.8; crane.add(slew);
  const boom = box(9.5, 0.35, 0.35, plank); boom.position.x = 3.7; slew.add(boom);
  const ropeM = new THREE.MeshStandardMaterial({ map: tex('rope', 1, 6), roughness: 1 });
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6), ropeM); rope.geometry.translate(0, -0.5, 0); slew.add(rope);
  const hook = new THREE.Group(); slew.add(hook);
  const brass = mat('brass', 1, 1, { metalness: 0.6, roughness: 0.4 });
  const hk = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 16, Math.PI * 1.4), brass); hk.rotation.z = Math.PI * 0.8; hook.add(hk);
  const sling = new THREE.Group(); hook.add(sling);   /* the load hangs here while lifted */
  const crn = { arm: 7.4, drop: 3, slewA: 0.0 };
  function poseCrane() { slew.rotation.y = crn.slewA; rope.position.x = crn.arm; rope.scale.y = crn.drop; hook.position.set(crn.arm, -crn.drop - 0.2, 0); }
  poseCrane();

  /* dispatch table with its striped awning (an upgrade), lanterns */
  const table = new THREE.Group(); table.position.set(-6, 0, 3.6); table.rotation.y = 0.4; scene.add(table);
  const top = box(2.2, 0.1, 1.1, plank); top.position.y = 1.0; table.add(top); [[-1, -0.45], [-1, 0.45], [1, -0.45], [1, 0.45]].forEach(p => { const l = box(0.1, 1, 0.1, plank); l.position.set(p[0], 0.5, p[1]); table.add(l); });
  const awning = new THREE.Group(); table.add(awning);
  (function () { const c = document.createElement('canvas'); c.width = 256; c.height = 32; const x = c.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f4ead2' : '#2f6ea8'; x.fillRect(i * 32, 0, 32, 32); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const cl = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.6), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.9 }));
    cl.position.set(0, 2.5, 0.2); cl.rotation.x = -1.2; cl.castShadow = true; awning.add(cl); [[-1.4, -0.5], [1.4, -0.5]].forEach(p => { const pole = box(0.08, 2.7, 0.08, plank); pole.position.set(p[0], 1.35, p[1]); awning.add(pole); }); })();
  awning.visible = false;
  const lanterns = [place(lanS, -2.6, 0, -8.2, 1.4, 0), place(lanS, 2.6, 0, -8.2, 1.4, 0), place(lanS, -8, 0, 1, 1.3, 0)].filter(Boolean); lanterns.forEach(l => l.visible = false);
  const capM = stoneTop;

  /* ---------- the load: base-ten pieces drawn on carved stone ---------- */
  const goldImg = new Image(); goldImg.src = '/pics/game-tex-goldstone.webp';
  /* RULES 15 (HoS 2026-12-16: "the student knows right away which thing they push is the hundreds, is the tens, and ones"): each piece has
     its own shape, its own colour (slab red, beam blue, block yellow: the same on the buttons, the tallies and every picture) and its value
     painted big on it ("100", "10", "1"). The slab shows its 10 x 10 grid, the beam its 10 cells. */
  const KC = { slab: { fill: '#c8432f', ink: '#ffffff', side: 0xa83a28 }, beam: { fill: '#2f6ea8', ink: '#ffffff', side: 0x25588a }, block: { fill: '#f2b632', ink: '#3a2400', side: 0xd59a1c }, cube: { fill: '#6b8f3a', ink: '#ffffff', side: 0x557230 } };   /* cube: the thousand (The Quarry, YARD-3) */
  const VAL = { slab: '100', beam: '10', block: '1', cube: '1000' };
  function pieceTex(kind, glow, plain) {
    const nx = kind === 'slab' || kind === 'cube' ? 10 : 1, ny = kind === 'block' ? 1 : 10, u = kind === 'slab' || kind === 'cube' ? 26 : 64, c = document.createElement('canvas'); c.width = nx * u; c.height = ny * u; const x = c.getContext('2d');
    x.fillStyle = KC[kind].fill;   /* a wrong piece keeps its colour (it is still a beam); it glows red */ x.fillRect(0, 0, c.width, c.height);
    try { if (goldImg.complete && goldImg.naturalWidth) { x.globalAlpha = 0.22; x.drawImage(goldImg, 0, 0, c.width, c.height); x.globalAlpha = 1; } } catch (e) {}
    if (kind !== 'block') for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 2; x.strokeRect(i * u + 1, j * u + 1, u - 2, u - 2); }
    x.strokeStyle = 'rgba(0,0,0,.55)'; x.lineWidth = 6; x.strokeRect(3, 3, c.width - 6, c.height - 6);
    x.fillStyle = KC[kind].ink; x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 6; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (!plain) { x.save();
      /* YARD-R15: the slabs fan, so only each slab's right edge shows: the 100 sits in that strip, near the top, on every slab */
      if (kind === 'slab') { x.translate(c.width - 46, 34); x.font = '900 46px Andika, "Trebuchet MS", sans-serif'; }
      else if (kind === 'cube') { x.translate(c.width / 2, c.height / 2); x.font = '900 74px Andika, "Trebuchet MS", sans-serif'; }   /* the cube: 1000 big on every face */
      else { x.translate(c.width / 2, c.height / 2); if (kind === 'beam') { x.rotate(-Math.PI / 2); x.font = '900 60px Andika, "Trebuchet MS", sans-serif'; } else x.font = '900 52px Andika, "Trebuchet MS", sans-serif'; }
      x.strokeText(VAL[kind], 0, 4); x.fillText(VAL[kind], 0, 4); x.restore(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const PM = {};
  function pieceMats(glow) { const k = glow ? 'g' : 'n'; if (PM[k]) return PM[k];
    const em = {}, M = o => new THREE.MeshStandardMaterial(Object.assign(o, { roughness: 0.75 }, em));
    PM[k] = { slab: M({ map: pieceTex('slab', glow) }), beam: M({ map: pieceTex('beam', glow) }), block: M({ map: pieceTex('block', glow) }), cube: M({ map: pieceTex('cube', glow) }),
      pslab: M({ map: pieceTex('slab', glow, true) }), pbeam: M({ map: pieceTex('beam', glow, true) }),   /* back faces: no number, so a fallen piece never shows it mirrored */
      sslab: M({ color: KC.slab.side }), sbeam: M({ color: KC.beam.side }), sblock: M({ color: KC.block.side }) };
    return PM[k]; }
  goldImg.onload = () => { delete PM.n; delete PM.g; };
  const U = 0.12;   /* one block = 12 cm, so a slab is 1.2 m square */
  const geo = { cube: new THREE.BoxGeometry(10 * U, 10 * U, 10 * U), slab: new THREE.BoxGeometry(10 * U, 10 * U, U), beam: new THREE.BoxGeometry(U, 10 * U, U), block: new THREE.BoxGeometry(U, U, U) };
  function piece(kind, glow) { const m = pieceMats(glow), sd = m['s' + kind]; const faces = kind === 'cube' ? [m.cube, m.cube, m.cube, m.cube, m.cube, m.cube] : kind === 'block' ? [m.block, m.block, m.block, m.block, m.block, m.block] : [sd, sd, sd, sd, m[kind], m['p' + kind]]; if (kind === 'beam') { faces[0] = m.pbeam; faces[1] = m.pbeam; }   /* the number only on the front face: a fallen beam never shows a second 10 (YARD-R15-FIX) */ const o = new THREE.Mesh(geo[kind], faces); o.castShadow = true; o.receiveShadow = true; o.userData.kind = kind;
    if (glow === 'wrong') { const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo[kind]), new THREE.LineBasicMaterial({ color: 0xff1a1a })); e.scale.setScalar(1.04); o.add(e); }   /* red outline: wrong, an extra piece (MISTAKES 59) */
    if (glow) { const h = new THREE.Mesh(geo[kind], new THREE.MeshBasicMaterial({ color: glow === 'wrong' ? 0xff3020 : 0xffe14a, transparent: true, opacity: glow === 'wrong' ? 0.35 : 0.5, depthWrite: false, side: THREE.BackSide })); h.scale.set(1.35, 1.08, 1.35); o.add(h); }   /* gold halo: look here; the piece keeps its colour */
    return o; }
  /* a piece he left out: a glowing outline where it belongs (RULES 15: what was missing is seen) */
  function ghost(kind) {
    const fill = new THREE.MeshBasicMaterial({ color: KC[kind].fill, transparent: true, opacity: 0.28, depthWrite: false });
    const o = new THREE.Mesh(geo[kind], fill); o.renderOrder = 5;
    const halo = new THREE.Mesh(geo[kind], new THREE.MeshBasicMaterial({ color: 0xfff2a0, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.BackSide })); halo.scale.setScalar(1.18); o.add(halo);
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(geo[kind]), new THREE.LineBasicMaterial({ color: 0xfff6c0, transparent: true })); o.add(edge);
    o.userData.ghost = [fill, halo.material, edge.material]; return o;
  }
  /* YARD-R15: a tag over each pile, in the piece's colour, with its value, so every pile reads at a glance (it always faces him, never mirrored) */
  const TAGT = {};
  function tagTex(kind, text, miss) { const key = kind + text + (miss ? 'm' : ''); if (TAGT[key]) return TAGT[key];
    const c = document.createElement('canvas'), w = miss ? 300 : 200; c.width = w; c.height = 120; const x = c.getContext('2d');
    x.fillStyle = miss ? '#fffbe6' : KC[kind].fill; x.strokeStyle = miss ? KC[kind].fill : 'rgba(255,255,255,.95)'; x.lineWidth = miss ? 14 : 8;
    if (miss) x.setLineDash([22, 12]); x.beginPath(); x.roundRect(8, 8, w - 16, 104, 30); x.fill(); x.stroke(); x.setLineDash([]);
    let tx = w / 2;
    if (miss) { /* the missing piece drawn small, then +n */ x.fillStyle = KC[kind].fill; x.strokeStyle = '#2b1d10'; x.lineWidth = 3;
      if (kind === 'slab' || kind === 'cube') { x.fillRect(30, 26, 68, 68); x.strokeRect(30, 26, 68, 68); if (kind === 'cube') { x.strokeRect(42, 38, 44, 44); } } else if (kind === 'beam') { x.fillRect(54, 22, 20, 76); x.strokeRect(54, 22, 20, 76); } else { x.fillRect(48, 44, 32, 32); x.strokeRect(48, 44, 32, 32); }
      tx = 196; }
    x.fillStyle = miss ? '#2b1d10' : KC[kind].ink; x.font = '900 ' + (miss ? 80 : 84) + 'px Andika, "Trebuchet MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, tx, 66);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; TAGT[key] = t; return t; }
  function tag(kind, text, miss) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tagTex(kind, text, miss), depthTest: false, sizeAttenuation: !miss }));
    s.renderOrder = miss ? 12 : 10; s.userData.base = miss ? [0.125, 0.05] : [0.5, 0.3]; s.scale.set(s.userData.base[0], s.userData.base[1], 1); return s; }
  /* a load: slabs fanned on edge, beams standing, blocks in a row; returns the group and its width */
  let QQ = false;
  let NOTAG = false;   /* K8: no value tags over the piles (a '1' over his blocks reads as a number) */
  let BIG = 0;   /* Level K: bigger pieces, beams lying down (W.big) */
  function makeLoad(n, mark, want) {   /* want: the right load; then a place with too many has its extras marked to tumble off, too few has ghosts */
    const d = dig(n), r = want == null ? d : Array.isArray(want) ? want.slice() : dig(want), g = new THREE.Group(), fx = []; let x = 0;
    d[3] = Math.floor((Number(n) || 0) / 1000); if (want != null) r[3] = Array.isArray(want) ? want[3] || 0 : Math.floor((Number(want) || 0) / 1000);   /* the thousands (The Quarry): cubes, three to a stack */
    const put = (kind, p, i, glow) => { const real = i < d[p], o = real ? piece(kind, (want != null && i >= r[p]) ? 'wrong' : glow ? 'look' : false) : ghost(kind); g.add(o);
      if (!real) fx.push({ o, k: 'ghost' }); else if (want != null && i >= r[p]) fx.push({ o, k: 'fall', t: -0.7 - (i - r[p]) * 0.18 }); return o; };
    const cnt = p => Math.max(d[p], r[p]), span = [], tags = [];
    span[3] = [x];
    for (let i = 0; i < cnt(3); i++) { const p = put('cube', 3, i, mark && mark[3]); p.position.set(x + Math.floor(i / 3) * (10 * U + 0.06) + 5 * U, 5 * U + (i % 3) * (10 * U + 0.02), 0); }
    if (cnt(3)) x += Math.ceil(cnt(3) / 3) * (10 * U + 0.06); span[3][1] = x; if (cnt(3)) x += 0.3;
    span[0] = [x];
    for (let i = 0; i < cnt(0); i++) { const p = put('slab', 0, i, mark && mark[0]); p.position.set(x + 5 * U, 5 * U, -i * 0.05); p.rotation.y = -0.28; x += 0.42; }   /* each slab's red edge and 100 show: two slabs read as two */
    span[0][1] = x + (cnt(0) ? 10 * U - 0.42 : 0); if (cnt(0)) x += 0.85;   /* the last slab's right edge is at x + 0.78 */
    span[1] = [x];
    for (let i = 0; i < cnt(1); i++) { const p = put('beam', 1, i, mark && mark[1]); if (BIG) { p.position.set(x + 5 * U, U / 2 + i * (U + 0.03), 0); p.rotation.z = -Math.PI / 2; } else { p.position.set(x + U / 2, 5 * U, 0); x += U + 0.05; } }   /* Level K: beams lie down, as long as ten blocks (YARD-K) */
    if (BIG && cnt(1)) x += 10 * U;
    span[1][1] = x; if (cnt(1)) x += 0.2;
    span[2] = [x];
    for (let i = 0; i < cnt(2); i++) { const p = put('block', 2, i, mark && mark[2]); p.position.set(x + U / 2, U / 2, 0); x += U + 0.05; }
    span[2][1] = x;
    [['cube', 3], ['slab', 0], ['beam', 1], ['block', 2]].forEach(([kind, p]) => { if (!cnt(p)) return; const mid = (span[p][0] + span[p][1]) / 2;
      const keep = want == null ? d[p] : Math.min(d[p], r[p]); if (keep && !NOTAG) { const t = tag(kind, VAL[kind]);   /* a tag over the pieces that stay, clear of a +n marker (YARD-R15-FIX) */ const km = kind === 'slab' || kind === 'cube' || want == null || (BIG && kind === 'beam') ? mid : span[p][0] + keep * (U + 0.05) / 2; t.position.set(km, kind === 'cube' ? Math.min(3, cnt(3)) * (10 * U + 0.02) + 0.3 : kind === 'block' ? (want != null && r[p] > d[p] ? 0.72 : 0.5) : BIG && kind === 'beam' ? cnt(1) * (U + 0.03) + 0.3 : 10 * U + 0.3, 0.1); g.add(t); tags.push(t); }
      if (want != null && r[p] > d[p]) {   /* missing: a bright marker over the outlines, the piece and +n (RULES 15: what is missing is seen) */
        const gx = kind === 'cube' ? span[p][1] - 5 * U : kind === 'slab' ? span[p][1] - 0.3 : span[p][0] + (d[p] + (r[p] - d[p]) / 2) * (U + 0.05);
        const m = tag(kind, '+' + (r[p] - d[p]), true); m.position.set(BIG && kind === 'beam' ? mid : gx, kind === 'block' ? 0.3 : BIG && kind === 'beam' ? U / 2 + d[p] * (U + 0.03) : 5 * U, 0.35);   /* on the outline itself, in front */ m.userData.y0 = m.position.y; g.add(m); tags.push(m); fx.push({ o: m, k: 'mark' }); } });
    g.userData.w = x; g.userData.fx = fx; g.userData.tags = tags; g.userData.span = span; return g;
  }

  /* ---------- the wagons ---------- */
  /* RULES 17: the wagon wheels show a real spoked wooden wheel (Pixabay, game-wheel-wagon) on both faces, see-through between the spokes; the tread stays iron */
  const wheelPic = TL.load('/pics/game-wheel-wagon.webp'); wheelPic.colorSpace = THREE.SRGBColorSpace;
  const wheelFace = new THREE.MeshStandardMaterial({ map: wheelPic, emissiveMap: wheelPic, emissive: 0x806040, transparent: true, alphaTest: 0.4, roughness: 0.85, side: THREE.DoubleSide });
  const wheelM = mat('planks', 1, 1), ironM = new THREE.MeshStandardMaterial({ color: 0x3a3530, roughness: 0.6, metalness: 0.5 });
  /* GAME-E5-4 (graphics): the wagon's sides are the painted wagon (game-e5-wagon-side, 1100x733), cut in three: the left end with its shaft,
     the planks between (they stretch to any length), the right end; the same on the far side, the planks on the ends and the floor */
  const WS = TL.load('/pics/game-e5-wagon-side.webp'); WS.colorSpace = THREE.SRGBColorSpace;
  function wsMat(x0, x1, y0, y1) { const t = WS.clone(); t.repeat.set((x1 - x0) / 1100, (y1 - y0) / 733); t.offset.set(x0 / 1100, 1 - y1 / 733);
    return new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.35, roughness: 0.85, side: THREE.DoubleSide }); }
  const WSL = wsMat(50, 490, 236, 500), WSM = wsMat(490, 860, 236, 500), WSR = wsMat(860, 1047, 236, 500), WSP = wsMat(500, 850, 290, 380);
  const WTOP = 1.08, WK = 0.74 / 264;   /* the picture's top edge stands at 1.08; 264 picture rows make 0.74 (low sides: his load shows whole) */
  function wsPlane(m, wpx, x, z, ry) { const g = new THREE.Mesh(new THREE.PlaneGeometry(wpx, 264 * WK), m); g.position.set(x, WTOP - 132 * WK, z); if (ry) g.rotation.y = ry; g.castShadow = true; g.receiveShadow = true; return g; }
  function makeWagon(len) {
    const w = new THREE.Group(), bedL = len || 4.6, L = -bedL / 2, lw = 440 * WK, rw = 187 * WK, lx = L - 262 * WK, rx = L + bedL + 15 * WK, mid = (rx - rw) - (lx + lw);
    [0.75, -0.75].forEach(z => { w.add(wsPlane(WSL, lw, lx + lw / 2, z)); w.add(wsPlane(WSM, mid, lx + lw + mid / 2, z)); w.add(wsPlane(WSR, rw, rx - rw / 2, z)); });
    const bed = new THREE.Mesh(new THREE.PlaneGeometry(bedL, 1.5), WSP); bed.rotation.x = -Math.PI / 2; bed.position.y = 0.9; bed.receiveShadow = true; w.add(bed);
    [-1, 1].forEach(s => { const end = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.55), WSP); end.rotation.y = Math.PI / 2; end.position.set(s * bedL / 2, 0.85, 0); w.add(end); });
    [[L + 0.5, 1], [L + 0.5, -1], [-L - 0.5, 1], [-L - 0.5, -1]].forEach(p => { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.12, 20, 1, true), ironM); const face = new THREE.Mesh(new THREE.CircleGeometry(0.5, 28), wheelFace); face.rotation.x = -Math.PI / 2; face.position.y = 0.062; wh.add(face); const back = face.clone(); back.position.y = -0.062; back.rotation.x = Math.PI / 2; wh.add(back); wh.rotation.x = Math.PI / 2; wh.position.set(p[0], 0.5, p[1] * 0.85); wh.castShadow = true; w.add(wh);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.04, 6, 20), ironM); rim.position.copy(wh.position); w.add(rim); w.userData.wheels = (w.userData.wheels || []).concat([wh, rim]); });
    const cargo = new THREE.Group(); cargo.position.set(-bedL / 2 + 0.25, 0.92, 0); w.add(cargo); w.userData.cargo = cargo; w.userData.len = bedL;
    scene.add(w); return w;
  }
  /* number boards over wagons (for comparing and lining up) */
  function board(text, hot) { text = String(text).replace(/\d{4,}/g, m => m.replace(/\B(?=(\d{3})+(?!\d))/g, ','));   /* every number on a sign has its commas (M3 review 2: 4567 read as 4,567) */ const c = document.createElement('canvas'); c.width = 320; c.height = 140; const x = c.getContext('2d');
    x.fillStyle = hot === 'wrong' ? '#ffd9cf' : hot ? '#ffe07a' : '#fff3d8'; x.strokeStyle = '#6b4320'; x.lineWidth = 12; x.beginPath(); x.roundRect(8, 8, 304, 124, 26); x.fill(); x.stroke();
    x.fillStyle = '#2b1d10'; x.font = '900 ' + (String(text).length > 6 ? 70 : 92) + 'px Andika, "Trebuchet MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 160, 76, 284);
    if (hot === 'wrong') { const tw = Math.min(284, x.measureText(text).width); x.strokeStyle = '#c0392b'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(160 - tw / 2 - 6, 80); x.lineTo(160 + tw / 2 + 6, 72); x.stroke(); }   /* YARD-CS3-FIX2: his wrong number, crossed out on the wagon's own sign (RULES 15) */   /* big loads (754,320; '1: 754,320') fit the board */
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false })); s.scale.set(1.5, 0.66, 1); s.renderOrder = 9; return s; }

  let pay = null, fin = null;   /* the finale's prize (finaleStep) and its payoff (payoff()) */
  function finMake(kind) { if (kind !== 'stone') return kind === 'cart' ? paint('game-e5-little-cart', 2.4, 1) : paint('game-e5-mule', 2.6, 997 / 921, true);   /* the mule turned to face left: it comes in from the right, in open ground (the treadwheel stands on the left) */
    const g = new THREE.Group(), st = box(2.2, 1.0, 1.9, stoneM); st.position.y = 0.5; g.add(st);   /* the great stone: the gate's own dressed stone, bigger, on a rope from the crane */
    [-0.6, 0.6].forEach(x => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6), ropeM); r.position.set(x * 0.7, 1.6, 0); r.rotation.z = -x * 0.5; g.add(r); });
    const up = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 20, 6), ropeM); up.position.y = 2.3 + 10; g.add(up); return g; }
  let wagons = [];   /* { g, n, load, x, tx, board } */
  function clearWagons() { wagons.forEach(w => scene.remove(w.g)); wagons = []; }
  const LANE = { 1: [0], 2: [-2.7, 2.7], 3: [-4.6, 0, 4.6], 4: [-5.7, -1.9, 1.9, 5.7] };
  /* a tall screen (phone): two or more wagons stand in two rows, close to the camera, with big boards */
  const TALL = { 2: [[0, -2.5], [0, 2.3]], 3: [[-1.75, -2.5], [1.75, -2.5], [0, 2.3]], 4: [[-1.75, -2.5], [1.75, -2.5], [-1.75, 2.3], [1.75, 2.3]] };
  const tallNow = () => camera.aspect < 0.8;
  /* bring wagons in: nums = their loads (null = empty, he builds it); labels = boards (or none) */
  function wagonsIn(nums, labels) {
    clearWagons(); const tl = tallNow() && TALL[nums.length], xs = LANE[nums.length] || LANE[1], len = QQ && nums.length === 1 ? 7 : tl ? 3.0 : nums.length >= 3 ? 3.4 : 4.6;   /* The Quarry: one long wagon for four piles */
    nums.forEach((n, i) => { const g = makeWagon(len), w = { g, n: null, load: null, x: (tl ? tl[i][0] : xs[i]) - 26, tx: tl ? tl[i][0] : xs[i], z: tl ? tl[i][1] : nums.length > 1 ? -0.4 : 0.6 };
      g.position.set(w.x, 0, w.z); wagons.push(w); setLoad(i, n, null, (len < 4 ? 0.72 : 1) * (BIG || 1));   /* Level K: bigger pieces he can count (YARD-K) */
      if (labels && labels[i] != null) { w.board = board(String(labels[i])); w.board.position.set(0, 0.5, 0.85);   /* YARD-R15: the number sign hangs on the wagon's side, clear of the order card and the pile tags */ if (tl) { w.board.scale.set(2.4, 1.05, 1); } g.add(w.board); } });
    dust(-6, 0.2, 2.5, 20);
  }
  function setLoad(i, n, mark, scale, want) {
    const w = wagons[i]; if (!w) return; const cg = w.g.userData.cargo; if (w.load) cg.remove(w.load); w.n = n; w.tip = 0; w.g.rotation.x = 0; if (scale) w.scale = scale;   /* an empty wagon keeps its scale for the load he puts on */
    if ((n == null || n === 0) && !want) { w.load = null; return; }
    const L = makeLoad(n || 0, mark, want), s = scale || w.scale || 1; w.scale = s; L.scale.setScalar(s); const room = w.g.userData.len - 0.5; if (QQ) L.scale.setScalar(Math.min(s, 0.62, room / L.userData.w));   /* The Quarry: smaller all over, never squeezed (a cube stays a cube), three cubes high fit under the order */
    else if (L.userData.w * s > room) L.scale.x = room / L.userData.w;   /* The Quarry: smaller all over, never squeezed (a cube stays a cube) */ cg.add(L); w.load = L;
    L.userData.tags.forEach(t => t.scale.set(t.userData.base[0] / L.scale.x, t.userData.base[1] / L.scale.y, 1));
  }
  function relabel(i, text, hot) { const w = wagons[i]; if (!w) return; if (!w.board) { w.board = board(String(text)); w.board.position.set(0, 0.5, 0.85); if (tallNow() && TALL[wagons.length]) w.board.scale.set(2.4, 1.05, 1); w.g.add(w.board); }   /* K8: a wagon with no sign gets one after a miss */ const sc = w.board.scale.clone(), at = w.board.position.clone(); w.g.remove(w.board); w.board = board(text, hot); if (hot === 'wrong') w.wrongSeen = true; w.board.scale.copy(sc); w.board.position.copy(at);   /* YARD-K review: keep the sign where it hung (it was moved onto the load) */ w.g.add(w.board); }

  /* ---------- particles: dust and gold sparkle ---------- */
  function dotTex(rgb) { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); const g = x.createRadialGradient(16, 16, 0, 16, 16, 15); g.addColorStop(0, 'rgba(' + rgb + ',1)'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); }
  function pool(n, size, color, add) { const p = new Float32Array(n * 3), v = new Float32Array(n * 3), l = new Float32Array(n); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: dotTex(color), size, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); pts.frustumCulled = false; scene.add(pts); return { p, v, l, g, i: 0, n }; }
  const DU = pool(160, 0.5, '222,200,160'), GL = pool(90, 0.32, '255,214,90', true);
  function emit(P, x, y, z, k, sp, up) { for (let j = 0; j < k; j++) { const i = P.i++ % P.n; P.p[i * 3] = x + (Math.random() - 0.5) * 0.6; P.p[i * 3 + 1] = y; P.p[i * 3 + 2] = z + (Math.random() - 0.5) * 0.6;
    P.v[i * 3] = (Math.random() - 0.5) * sp; P.v[i * 3 + 1] = Math.random() * up; P.v[i * 3 + 2] = (Math.random() - 0.5) * sp; P.l[i] = 0.7 + Math.random() * 0.6; } }
  const dust = (x, y, z, k) => emit(DU, x, y, z, k || 14, 1.6, 0.9), sparkle = (x, y, z) => emit(GL, x, y, z, 50, 3, 4.5);
  function stepPool(P, dt, grav) { for (let i = 0; i < P.n; i++) { if (P.l[i] <= 0) { P.p[i * 3 + 1] = -99; continue; } P.l[i] -= dt; P.v[i * 3 + 1] -= grav * dt; P.p[i * 3] += P.v[i * 3] * dt; P.p[i * 3 + 1] += P.v[i * 3 + 1] * dt; P.p[i * 3 + 2] += P.v[i * 3 + 2] * dt; } P.g.attributes.position.needsUpdate = true; }

  /* ---------- the camera ---------- */
  const cam = { pos: new THREE.Vector3(0, 4.2, 10), look: new THREE.Vector3(0, 1.6, -2), tp: new THREE.Vector3(0, 4.2, 10), tl: new THREE.Vector3(0, 1.6, -2) };

  /* ---------- U1 (vol6): the crate that fills layer by layer (YARD-CS9 note 2, GDIR ingredient 1: the skill is the action) ----------
     The crate stands by the wagon, empty, while he works it out (it never fills as he builds, so it is never a counting game).
     When he sends, it fills with HIS number, one layer at a time, the running count on a sign by each layer (12, 24, ...).
     Short: the empty places glow. Too many: the extra cubes stack on top in red and tumble off (RULES 15). */
  let crate = null; const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const cubeM = new THREE.MeshStandardMaterial({ color: 0xd8b878, roughness: 0.75 }), cubeBad = new THREE.MeshStandardMaterial({ color: 0xe0553a, roughness: 0.7 });
  const holeM = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.6, depthWrite: false });
  function crateAt() { return tallNow() ? { x: 0.3, y: 1.15, z: -2.8 } : { x: 4.1, z: 0.4 };   /* a phone: on a trestle behind the wagon, so the wagon never hides it */ }
  function crateShow(l, w, h, hideH) {
    if (crate) { scene.remove(crate.g); crate = null; } if (!l) return;
    const c = Math.min(0.4, 2.6 / Math.max(l, w), 2 / h), g = new THREE.Group(), at = crateAt(); g.position.set(at.x, at.y || 0, at.z); g.rotation.y = tallNow() ? 0 : -0.35; scene.add(g);
    const X = l * c, Z = w * c, Y = h * c, base = box(X + 0.16, 0.1, Z + 0.16, plank); base.position.y = 0.05; g.add(base);
    const posts = new THREE.Group(); g.add(posts);
    if (at.y) [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(q => { const leg = box(0.12, at.y, 0.12, plank); leg.position.set(q[0] * X / 2, -at.y / 2, q[1] * Z / 2); g.add(leg); });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(q => { const p = box(0.07, Y + 0.05, 0.07, plank); p.position.set(q[0] * (X / 2 + 0.04), 0.1 + Y / 2, q[1] * (Z / 2 + 0.04)); posts.add(p); });
    [[X + 0.16, 0.06, 0.06, 0, 1], [X + 0.16, 0.06, 0.06, 0, -1], [0.06, 0.06, Z + 0.16, 1, 0], [0.06, 0.06, Z + 0.16, -1, 0]].forEach(r => { const b = box(r[0], r[1], r[2], plank); b.position.set(r[3] * (X / 2 + 0.04), 0.1 + Y + 0.03, r[4] * (Z / 2 + 0.04)); posts.add(b); });
    posts.visible = !hideH;   /* "how high?": the height is not shown until he answers */
    crate = { g, l, w, h, c, X, Z, posts, layers: [], tags: [], extra: null, holes: null, t: 0, run: false, fx: null, hideH };
  }
  function crateFill(n, perMs) {   /* returns how long the fill takes, in ms */
    if (!crate) return 0; const C = crate, ly = C.l * C.w, full = ly * C.h, geo = new THREE.BoxGeometry(C.c * 0.92, C.c * 0.92, C.c * 0.92), per = (perMs || 380) / 1000;
    C.layers.forEach(m => C.g.remove(m)); C.tags.forEach(t => C.g.remove(t)); if (C.extra) C.g.remove(C.extra); if (C.holes) C.g.remove(C.holes); C.layers = []; C.tags = []; C.extra = C.holes = null;
    const cell = (i, j, out) => { const a = i % C.l, b = Math.floor(i / C.l); out.position.set(-C.X / 2 + C.c * (a + 0.5), 0.1 + C.c * (j + 0.5), -C.Z / 2 + C.c * (b + 0.5)); };
    const dummy = new THREE.Object3D(), mk = (count, j, m) => { const im = new THREE.InstancedMesh(geo, m, ly); for (let i = 0; i < ly; i++) { cell(i, j, dummy); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); } im.count = count; im.castShadow = true; im.visible = false; im.userData.j = j; C.g.add(im); return im; };
    const good = Math.min(n, full), nL = Math.ceil(good / ly);
    for (let j = 0; j < nL; j++) { const m = mk(Math.min(ly, good - j * ly), j, cubeM); C.layers.push(m);
      const t = board(fmt(Math.min(good, (j + 1) * ly))); const tb = tallNow() ? 1.6 : 1; t.scale.set(0.62 * tb, 0.27 * tb, 1); t.position.set(C.X / 2 + 0.5 * tb, 0.1 + C.c * (j + 0.5), C.Z / 2); t.visible = false; t.userData.j = j; C.g.add(t); C.tags.push(t); }
    if (n < full) { const hm = new THREE.InstancedMesh(geo, holeM, full - good); let k = 0; for (let i = good; i < full; i++) { cell(i % ly, Math.floor(i / ly), dummy); dummy.updateMatrix(); hm.setMatrixAt(k++, dummy.matrix); } hm.visible = false; hm.renderOrder = 5; C.g.add(hm); C.holes = hm; }
    if (n > full) { const ex = Math.min(n - full, ly * 2), em = new THREE.InstancedMesh(geo, cubeBad, ex); for (let i = 0; i < ex; i++) { cell(i % ly, C.h + Math.floor(i / ly), dummy); dummy.updateMatrix(); em.setMatrixAt(i, dummy.matrix); } em.visible = false; C.g.add(em); C.extra = em; }
    C.posts.visible = true; C.t = 0; C.per = per; C.nL = nL; C.run = true; C.fx = { ghosts: n < full ? 1 : 0, marks: n < full ? 1 : 0, extras: n > full ? 1 : 0, fallen: 0 };
    return Math.round((nL + (n !== full ? 1.2 : 0.3)) * per * 1000);
  }
  function crateStep(dt) {
    const C = crate; if (!C || !C.run) return; C.t += dt; const fl = C.t / C.per;
    C.layers.forEach((m, j) => { const k = fl - j; if (k <= 0) return; if (!m.visible) { m.visible = true; C.tags[j].visible = true; } const e = Math.min(1, k); m.position.y = (1 - e) * (1 - e) * 0.8; });
    if (C.holes && fl > C.nL) { C.holes.visible = true; holeM.opacity = 0.45 + 0.4 * (0.5 + 0.5 * Math.sin(C.t * 6)); }
    if (C.extra && fl > C.nL) { C.extra.visible = true; const k = (fl - C.nL - 0.5) * 1.6; if (k > 0) { C.extra.position.set(k * 1.2, -k * k * 2.2, 0); C.extra.rotation.z = -k * 0.6; if (k > 1.3) { C.extra.visible = false; C.fx.fallen = 1; } } }
  }
  function shot(kind) {
    const tall = camera.aspect < 0.8;
    /* YARD-GDIR-5 (REV3: "at 1366 the growing arch is out of the picture while he plays"): in the Gate Raising a wide screen frames the
       whole arch under the order card while he loads (camera lower and further back), and the gate shot shows piers, arch and keystone */
    if (kind === 'cab' && CAB.big > 1) { if (tall) { cam.tp.set(0, 10.4, 7.6); cam.tl.set(0, 0, -1.6); } else { cam.tp.set(0.3, 8.0, 6.6); cam.tl.set(0.3, 0.3, -1.4); } return; }   /* Level K: closer, so he counts each block */
    if (kind === 'cab') { if (tall) { cam.tp.set(0, 12.6, 8.6); cam.tl.set(0, 0, -1.7); } else { cam.tp.set(0.3, 10.2, 8.4); cam.tl.set(0.3, 0.2, -1.6); } return; }   /* THE CRANE CAB (G-YARD-5): the stacks behind, his wagon in front, the hook between */
    if (ARCHON && !tall && (kind === 'wagon' || kind === 'wide')) { if (kind === 'wide' || wagons.length > 1) { cam.tp.set(0, 3, 17); cam.tl.set(0, 3.6, -4); } else { cam.tp.set(0.3, 3, 16); cam.tl.set(0.3, 3.6, -4); } return; }
    if (ARCHON && tall && kind === 'wagon' && wagons.length === 1) { cam.tp.set(0.3, 4, 17); cam.tl.set(0.3, 3.2, -4); return; }   /* YARD-GDIR-5-FIX note: on a phone the arch stays below the order card while he loads */
    if (ARCHON && kind === 'gate') { if (tall) { cam.tp.set(-1, 6.2, 9); cam.tl.set(0, 4.6, -9); } else { cam.tp.set(-1.5, 5.6, 7.5); cam.tl.set(0, 4.6, -9); } return; }
    if ((kind === 'wagon' || kind === 'wide') && tall && wagons.length > 1) { const k = wagons.length > 2 ? 1.08 : 0.86; cam.tp.set(0, 10.4 * k, 9.4 * k); cam.tl.set(0, 0, 0.5); }   /* YARD-PV-J2 phone 3: closer, so each wagon is wide enough to count its pieces (was 13.5, 11.5) */
    else if (kind === 'wagon' && tall && QQ) { cam.tp.set(0.6, 6.2, 15.5); cam.tl.set(0.6, -3.2, -0.8); }
    else if (kind === 'wagon' && tall && BIG >= 2) { cam.tp.set(0.3, 4.3, 9.6); cam.tl.set(0.3, 0.9, -0.8); }   /* Level K on a phone: closer, so he can count the blocks (YARD-K-FIX note) */
    else if (kind === 'wagon') { cam.tp.set(0.3, tall ? 5.6 : 4.4, tall ? 13 : 10.2); cam.tl.set(0.3, tall ? 0.8 : 1.1, -0.8); }
    else if (kind === 'wide' && !tall && BIG >= 2 && wagons.length > 1) { cam.tp.set(0, 5, 10.8); cam.tl.set(0, 0.7, -0.6); }   /* Level K (K8): close, so he can count each block */
    else if (kind === 'wide') { cam.tp.set(0, tall ? 11 : 6.2, tall ? 27 : 14.5); cam.tl.set(0, tall ? 1.6 : 2.2, -4); }
    else if (kind === 'crate') { if (tall) { cam.tp.set(0.3, 6.4, 12.5); cam.tl.set(0.3, 0.5, -1.4); } else { cam.tp.set(2.2, 3.8, 9.6); cam.tl.set(2.2, 0.8, -0.2); } }   /* U1 miss: the wagon and the crate */
    else if (kind === 'miss') { cam.tp.set(0.3, tall ? 5.2 : 3.6, tall ? 11.6 : 8.2);   /* a phone sees the whole wagon (YARD-R15) */ cam.tl.set(0.3, 0.5, -0.2); }   /* a wrong load: close on the wagon, the ground in view (RULES 15) */
    else if (kind === 'arch') { cam.tp.set(0.6, tall ? 5.2 : 3.8, tall ? 12.5 : 6.8); cam.tl.set(0, tall ? 4.8 : 4.6, -10); }   /* the raised gate, the family coming through it */
    else if (kind === 'gate') { cam.tp.set(-1.5, 4.8, 5.5); cam.tl.set(0, 3.2, -9); }
    else if (kind === 'title') { cam.tp.set(-9, 5.5, 14); cam.tl.set(0, 3, -7); }
  }
  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = camera.aspect < 0.8 ? 62 : 42; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize(); shot('title');

  /* ---------- the lift: hook down to a wagon, up, slew to the gate, the stone set ---------- */
  let lift = null, t = 0, last = performance.now(), slowT = 0, hoistSpeed = 1;
  /* ZOOM AND TRICKS (HoS 2026-12-18: "if you know the answer, you can zoom through ... do flips and tricks ... so the repetition isn't so great"):
     a quick first-try right answer makes the crane fly (zoomK) and its load does a trick on the way to the gate; never the same twice in a row,
     a bigger one every 4th in a row. Only real pieces move (RULES 17). Model: Snowline world.js. */
  let zoomK = 1, combo = 0, lastTrick = -1, nextBounce = 0, onTrick = () => {};
  const TRICKS = [{ n: 'Spin!', spin: 1 }, { n: 'Flip!', flip: 1 }, { n: 'Crane swing!', swing: 1 }, { n: 'Bounce!', bounce: 1 }, { n: 'Twirl!', spin: -1, flip: 1 }];
  function startTrick() { combo++; let tr;
    if (combo % 4 === 0) tr = { n: 'Big lift!', spin: 2, swing: 1, bounce: 1 };
    else { let k; do { k = Math.floor(Math.random() * TRICKS.length); } while (k === lastTrick); lastTrick = k; tr = TRICKS[k]; }
    if (lift) lift.trick = tr; nextBounce = tr.bounce ? 1 : 0; onTrick(tr.n, combo % 4 === 0); }
  /* MEIR 2026-12-24 00:44 ("the crane ... fails to physically catch its load and then magically turns it into an unrelated block"): the hook
     comes down over the middle of HIS load, four sling ropes take it, and the SAME pieces (his tens and ones, labels and all) are set into the
     wall; nothing is swapped for a stone. */
  let carried = null; const ropeG = new THREE.Group(); hook.add(ropeG); const bb = new THREE.Box3(), bv = new THREE.Vector3(), bc = new THREE.Vector3();
  function ropes(on, ld) { while (ropeG.children.length) ropeG.remove(ropeG.children[0]); if (!on) return;
    bb.setFromObject(ld); const inv = new THREE.Matrix4().copy(hook.matrixWorld).invert(), c = [];
    [[bb.min.x, bb.min.z], [bb.min.x, bb.max.z], [bb.max.x, bb.min.z], [bb.max.x, bb.max.z]].forEach(([x, z]) => c.push(new THREE.Vector3(x, bb.max.y, z).applyMatrix4(inv)));
    c.forEach(v => { const len = v.length(), r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, len, 5), ropeM); r.position.copy(v).multiplyScalar(0.5); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); ropeG.add(r); }); }
  function grip(ld) { ld.position.set(0, 0, 0); ld.updateMatrixWorld(true); hook.updateMatrixWorld(true);   /* centre his load under the hook, its top a little below it */
    bb.setFromObject(ld); bb.getCenter(bc); const inv = new THREE.Matrix4().copy(sling.matrixWorld).invert(), top = new THREE.Vector3(bc.x, bb.max.y, bc.z).applyMatrix4(inv);
    ld.position.set(-top.x, -top.y - 0.7, -top.z); ld.updateMatrixWorld(true); ropes(true, ld); }
  function setLoadInWall(i, gold) {   /* the wall slot gets a stone bed (so the wall reads as a wall) and HIS load set into its face */
    const s = slots[i]; if (!s || !carried) return null; const ld = carried; carried = null;
    const holder = new THREE.Group(); holder.position.set(s.x, s.y, 0); if (s.r) holder.rotation.z = s.r; gateG.add(holder); holder.updateMatrixWorld(true);
    const bed = box(s.w, s.h, s.d * 0.7, gold ? capM : stoneM); bed.position.z = -s.d * 0.15; holder.add(bed);
    holder.attach(ld); const q0 = ld.quaternion.clone(); ld.quaternion.identity(); ld.updateMatrixWorld(true);
    bb.setFromObject(ld); { const sz = new THREE.Vector3(); bb.getSize(sz); if (sz.y > sz.x * 1.05) ld.rotation.z = -Math.PI / 2; }   /* standing beams lie down along the wall, like courses of stone */
    const q1 = ld.quaternion.clone(); ld.updateMatrixWorld(true); bb.setFromObject(ld); const inv = new THREE.Matrix4().copy(holder.matrixWorld).invert(); bb.applyMatrix4(inv); bb.getSize(bv); bb.getCenter(bc);
    const f = Math.min(s.w * 0.94 / Math.max(bv.x, 1e-3), s.h * 0.9 / Math.max(bv.y, 1e-3), 1.6 / Math.max(bv.z, 1e-3));
    const to = { p: ld.position.clone().sub(bc).multiplyScalar(f).add(new THREE.Vector3(0, 0, s.d * 0.2 + bv.z * f * 0.5 - (bc.z - ld.position.z) * 0)), s: ld.scale.clone().multiplyScalar(f) };
    fits.push({ o: ld, p0: ld.position.clone(), s0: ld.scale.clone(), q0, q1, to, k: 0 }); ld.quaternion.copy(q0);
    laid.push({ m: holder, y: s.y, k: 0, load: true }); dust(s.x, s.y + 0.2, -9 + 1, 16); return holder; }
  const fits = [], trades = [];
  function trade(i, from) {   /* Meir 00:44: the trade is taught and seen: ten real pieces slide together and become the bigger one, on his wagon */
    const w = wagons[i], L = w && w.load; if (!L) return; const up = { block: 'beam', beam: 'slab' }[from]; if (!up) return;
    const big = L.children.filter(o => o.userData && o.userData.kind === up).pop(); if (!big) return;
    const flat = Math.abs(big.rotation.z) > 0.1, ten = [];
    for (let j = 0; j < 10; j++) { const o = piece(from, 'look');
      const p0 = from === 'block' ? (flat ? new THREE.Vector3(big.position.x - 4.5 * U + j * (U + 0.06), big.position.y, big.position.z + 0.02) : new THREE.Vector3(big.position.x + 1.5 * U + j * (U + 0.06), U / 2, 0.25)) : new THREE.Vector3(big.position.x + 0.6 + j * (U + 0.05), 5 * U, 0.25);
      const p1 = from === 'block' && flat ? new THREE.Vector3(big.position.x - 4.5 * U + j * U, big.position.y, big.position.z) : from === 'block' ? new THREE.Vector3(big.position.x, (j + 0.5) * U, big.position.z)
        : new THREE.Vector3(big.position.x - 4.5 * U + j * U, big.position.y, big.position.z);
      o.position.copy(p0); L.add(o); ten.push({ o, p0, p1 }); }
    big.visible = false; L.userData.tags.forEach(t => { t.visible = false; });
    trades.push({ L, big, ten, k: 0, w }); }
  function breakUp(i, to) {   /* the other way: one beam (or slab) splits into ten; nine stay on his wagon, the one he took lifts off */
    const w = wagons[i], L = w && w.load; if (!L) return; const up = { block: 'beam', beam: 'slab' }[to]; if (!up) return;
    const small = L.children.filter(o => o.userData && o.userData.kind === to).slice(-9); if (!small.length) return;
    const flat = BIG && to === 'block', a = small[0].position, ten = [];
    for (let j = 0; j < 10; j++) { const o = piece(to, 'look');
      const p0 = to === 'block' ? (flat ? new THREE.Vector3(a.x + j * U, a.y, a.z + 0.02) : new THREE.Vector3(a.x, (j + 0.5) * U, a.z + 0.02)) : new THREE.Vector3(a.x + j * U, a.y, a.z + 0.02);
      const p1 = j < small.length ? small[j].position.clone() : new THREE.Vector3(a.x + 4 * U, a.y + 12 * U, 0.3);
      o.position.copy(p0); L.add(o); ten.push({ o, p0, p1, gone: j >= small.length }); }
    small.forEach(o => { o.visible = false; }); L.userData.tags.forEach(t => { t.visible = false; });
    trades.push({ L, ten, small, k: 0, w, down: true }); }

  function liftTo(wi, onDone, onLifted) {
    if (carried) { if (carried.parent) carried.parent.remove(carried); carried = null; }   /* onLifted: the load is off the wagon (the next order may roll in while the crane swings) */
    if (lift) { const p = lift; lift = null; ropes(false); if (p.ld) { carried = p.ld; } if (p.onLifted) p.onLifted(); if (p.onDone) p.onDone(); if (carried && carried === p.ld) { sling.remove(carried); carried = null; } }   /* a quick boy: his last load goes straight into the wall */   /* a quick boy: the last stone is laid at once */
    const w = wagons[wi]; if (!w || !w.load) { if (onLifted) onLifted(); if (onDone) onDone(); return; }
    lift = { w, stage: 0, k: 0, onDone, onLifted };
  }
  function setStone(i, gold) {
    const s = slots[i]; if (!s) return null; const m = box(s.w, s.h, s.d, gold ? capM : stoneM); m.position.set(s.x, s.y + 1.2, 0); if (s.r) m.rotation.z = s.r; gateG.add(m); laid.push({ m, y: s.y, k: 0 }); dust(s.x, s.y + 0.2, -9 + 1, 16); return m;
  }
  function gateTo(n, gold) { while (laid.length > n) { const l = laid.pop(); gateG.remove(l.m); } for (let i = laid.length; i < Math.min(n, slots.length); i++) { setStone(i, gold && i >= slots.length - 2); laid[i].k = 1; laid[i].m.position.y = laid[i].y; } }

  let REST = false, FREEZE = false;   /* THE HAUL (haul.js): while he drives the quarry road the yard is hidden; it does not draw (Chromebook frame rate) */
  function loop(now) {
    requestAnimationFrame(loop);
    if (REST || FREEZE) { last = now; return; }   /* FREEZE: Pause (game.js): the yard holds still on its last picture */
    const raw = Math.min((now - last) / 1000, 0.25), dt = Math.min(raw, 0.05); last = now; t += dt;
    FX.viewHeight(canvas.clientHeight || innerHeight); FX.tick(dt);
    if (poof > 0) { poof = Math.max(0, poof - dt); workers.rotation.z = Math.sin(t * 16) * 0.1 * poof; }   /* raw: wagons and camera keep real time on a slow machine */
    /* the new quarter's houses rise (or sink at a new run) */
    quarter.forEach(q => { const want = q.on ? 1 : 0; if (Math.abs(q.s - want) > 0.002) { q.s += (want - q.s) * Math.min(1, raw * 1.6); q.g.scale.y = Math.max(0.001, q.s); if (!q.on && q.s < 0.01) q.g.visible = false; } });
    /* M3 review 3 (story): a finale's payoff in the world: the little cart or the mule crosses the yard before the gate; the cornerstone comes down onto the gate's corner */
    if (fin) { const o = fin.o; if (fin.ty != null) o.position.y += (fin.ty - o.position.y) * Math.min(1, raw * 2); if (fin.tx != null) { const dx = fin.tx - o.position.x; o.position.x += dx * Math.min(1, raw * 2); o.position.y = Math.abs(dx) > 0.05 ? Math.abs(Math.sin(t * 9)) * 0.06 : 0; } }
    if (pay) { pay.t += raw; const e = Math.min(1, pay.t / pay.dur), k = e * e * (3 - 2 * e);
      if (pay.stone) { pay.o.position.y = pay.y0 + (pay.y1 - pay.y0) * k; if (e >= 1 && !pay.hit) { pay.hit = true; pay.o.children.slice(1).forEach(c => { c.visible = false; }); dust(0, 0.5, -8.2, 30); kick = 0.6; } }   /* landed: the ropes let go */
      else { pay.o.position.x = pay.x0 + (pay.x1 - pay.x0) * k; pay.o.position.y = Math.abs(Math.sin(pay.t * 9)) * 0.06; }
      if (e >= 1 && (!pay.stone || pay.t > pay.dur + 8)) { scene.remove(pay.o); pay = null; } }
    wagons.forEach(w => { const dx = w.tx - w.x; w.x += dx * Math.min(1, raw * 2.4); w.g.position.x = w.x; if (w.tz != null) { w.z += (w.tz - w.z) * Math.min(1, raw * 2.4); w.g.position.z = w.z; } (w.g.userData.wheels || []).forEach(wh => { wh.rotation.y += 0; wh.rotation.z = -w.x / 0.5; }); });
    cabStep(raw);   /* THE CRANE CAB (G-YARD-5) */
    /* RULES 15: a wrong load shows itself. Ghosts pulse; extra pieces slide off the wagon and tumble to the ground; the wagon rocks. */
    wagons.forEach(w => { const L = w.load; if (!L || !L.userData.fx || !L.userData.fx.length) { if (w.tip) { w.tip = Math.max(0, w.tip - raw); w.g.rotation.x = Math.sin(t * 14) * 0.06 * w.tip; } return; }
      const sy = L.scale.y || 1, floor = -0.92 / sy;   /* the ground, from the cargo's floor */
      L.userData.fx.forEach(f => {
        if (f.k === 'ghost') { const a = 0.5 + 0.5 * Math.sin(t * 5); f.o.userData.ghost[0].opacity = 0.35 + 0.35 * a; f.o.userData.ghost[1].opacity = 0.3 + 0.5 * a; f.o.userData.ghost[2].opacity = 0.7 + 0.3 * a; f.o.scale.setScalar(1 + 0.12 * a); return; }
        if (f.k === 'mark') { f.o.position.y = f.o.userData.y0 + Math.abs(Math.sin(t * 3.2)) * 0.18 / sy; return; }
        if (f.k !== 'fall' || f.done) return;
        f.t += raw; if (f.t < 0) return;
        if (!f.v) { f.v = { x: 0.25 + Math.random() * 0.3, y: 1.4, z: 1.6 + Math.random() * 0.6 }; f.spin = { x: 2 + Math.random() * 3, z: (Math.random() - 0.5) * 4 }; w.tip = 1.2; SFX_FALL(); }
        for (let left = raw; left > 1e-4 && !(f.o.position.y < floor + 0.08 / sy && f.v.y < 0); left -= 0.05) { const dtt = Math.min(left, 0.05);   /* real time in small steps, so a slow machine sees the same fall (MISTAKES 29) */
          f.v.y -= 7 * dtt; f.o.position.x += f.v.x * dtt / sy; f.o.position.y += f.v.y * dtt / sy; f.o.position.z += f.v.z * dtt / sy;
          f.o.rotation.x += f.spin.x * dtt; f.o.rotation.z += f.spin.z * dtt; }
        if (f.o.position.y < floor + 0.08 / sy && f.v.y < 0) { f.o.position.y = floor + 0.08 / sy; f.done = true;
          /* YARD-R15: it lands face up, its number the right way round (beams and slabs lie along the ground, text left to right) */ f.o.rotation.set(-1.25, 0, f.o.userData.kind === 'beam' ? -Math.PI / 2 : 0); const wp = new THREE.Vector3(); f.o.getWorldPosition(wp); dust(wp.x, 0.15, wp.z, 18); }
      });
      if (w.tip) { w.tip = Math.max(0, w.tip - raw); w.g.rotation.x = Math.sin(t * 14) * 0.06 * w.tip; } });
    /* the crane */
    if (lift) {
      const L = lift, w = L.w, wp = new THREE.Vector3(); w.g.getWorldPosition(wp);
      const sp = hoistSpeed * zoomK, TR = L.trick;
      if (L.aim == null && w.load) { bb.setFromObject(w.load); bb.getCenter(bc); L.aim = { x: bc.x, z: bc.z }; L.dropT = Math.max(2.6, Math.min(7.6, slew.position.y - 0.2 - (bb.max.y + 0.75))); }   /* REV-FLAG-BUILD MUST 1: the hook comes down over HIS load and stops just above it (it was always 7.6 down, so the load was pulled through the wagon bed) */
      const ax = L.aim ? L.aim.x : wp.x, az = L.aim ? L.aim.z : wp.z, dT = L.dropT || 7.6;
      const to = { a: Math.atan2(-(az - crane.position.z), ax - crane.position.x), arm: Math.hypot(ax - crane.position.x, az - crane.position.z) };
      const gate = { a: Math.atan2(-(gateG.position.z - crane.position.z), gateG.position.x - crane.position.x), arm: Math.hypot(gateG.position.x - crane.position.x, gateG.position.z - crane.position.z) };
      L.k += raw * sp;   /* real time: the next order never waits on a slow machine (MISTAKES 29) */
      const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
      if (L.stage === 0) { const e = ease(L.k / 0.8); crn.slewA += (to.a - crn.slewA) * e; crn.arm += (to.arm - crn.arm) * e; crn.drop = 3 + e * (dT - 3); if (L.k > 0.9) { L.stage = 1; L.k = 0; const ld = w.load; w.load = null; poseCrane(); slew.updateMatrixWorld(true); sling.attach(ld); L.q0 = ld.quaternion.clone(); ropes(true, ld); L.ld = ld; L.d0 = crn.drop; dust(wp.x, 0.9, wp.z, 10); } }   /* gripped where it sits: the same pieces, no jump, no sinking */
      else if (L.stage === 1) { const e = ease(L.k / 0.7); crn.drop = L.d0 - e * (L.d0 - 2.2); if (L.k > 0.75) { L.stage = 2; L.k = 0; L.a0 = crn.slewA; L.r0 = crn.arm; if (L.onLifted) { const f = L.onLifted; L.onLifted = null; f(); } } }
      else if (L.stage === 2) { const e = ease(L.k / 0.9); crn.slewA = L.a0 + (gate.a - L.a0) * e + (TR && TR.swing ? Math.PI * 2 * e : 0); crn.arm = L.r0 + (gate.arm - L.r0) * e;
        if (TR && L.ld && L.q0) { L.ld.quaternion.copy(L.q0); if (TR.spin) L.ld.rotateY(TR.spin * Math.PI * 2 * e); if (TR.flip) L.ld.rotateX(Math.PI * 2 * e); }   /* the trick, on the way to the gate */
        if (L.k > 0.95) { L.stage = 3; L.k = 0; if (L.ld && L.q0) L.ld.quaternion.copy(L.q0); } }
      else if (L.stage === 3) { const e = ease(L.k / 0.5); crn.drop = 2.2 + e * 1.2; if (L.k > 0.55) { carried = L.ld; ropes(false); const done = L.onDone; lift = null; if (done) done(); if (carried === L.ld) { sling.remove(carried); carried = null; } } }   /* lay() sets this same load into the wall; nothing else takes it away */
      wheel.rotation.z += dt * 3 * sp;
      poseCrane();
    } else { crn.drop += (3 - crn.drop) * Math.min(1, dt * 1.5); poseCrane(); }
    /* stones settle into place */
    crateStep(raw);   /* real time, so a slow Chromebook still sees the crate fill on time */
    if (crosser && crossK < 1) { crossK = Math.min(1, crossK + dt / 4.5); crosser.position.x = -crossW + 2 * crossW * crossK; crosser.position.y = 3.7 + Math.abs(Math.sin(crossK * 30)) * 0.07; }
    if (crown && crownK < 1) { crownK = Math.min(1, crownK + dt / 0.9); const e = 1 - Math.pow(1 - crownK, 3); crown.scale.setScalar(Math.max(0.01, e)); crown.position.y = 0.4 + 9 * SH + 1.7 + (1 - e) * 3; }
    for (let j = trades.length - 1; j >= 0; j--) { const T = trades[j]; T.k = Math.min(1, T.k + dt / 1.8);
      if (T.down) { const e0 = Math.max(0, Math.min(1, (T.k - 0.2) / 0.6)), e = e0 * e0 * (3 - 2 * e0);
        T.ten.forEach((t, n) => { const d = Math.max(0, Math.min(1, e * 1.25 - n * 0.025)); t.o.position.lerpVectors(t.p0, t.p1, d); t.o.position.y += Math.sin(Math.PI * d) * 2 * U; if (t.gone) t.o.scale.setScalar(Math.max(0.01, 1 - d)); });
        if (T.k >= 1 || T.w.load !== T.L) { T.ten.forEach(t => T.L.remove(t.o)); T.small.forEach(o => { o.visible = true; }); T.L.userData.tags.forEach(t => { t.visible = true; }); trades.splice(j, 1); }
        continue; }   /* dt, not raw: on a slow Chromebook it still plays out, never skips */   /* 0-0.15 they stand in a row, 0.15-0.75 slide together, then they become one */
      const e0 = Math.max(0, Math.min(1, (T.k - 0.15) / 0.6)), e = e0 * e0 * (3 - 2 * e0);
      T.ten.forEach((t, n) => { const d = Math.max(0, Math.min(1, e * 1.25 - n * 0.025)); t.o.position.lerpVectors(t.p0, t.p1, d); t.o.position.y += Math.sin(Math.PI * d) * 2 * U; });
      if (T.k >= 0.8 && T.ten.length) { T.ten.forEach(t => T.L.remove(t.o)); T.ten.length = 0; T.big.visible = true; T.big.scale.setScalar(1.25); T.L.userData.tags.forEach(t => { t.visible = true; }); const v = new THREE.Vector3(); T.big.getWorldPosition(v); sparkle(v.x, v.y + 0.3, v.z); }
      if (!T.ten.length) T.big.scale.setScalar(1 + 0.25 * (1 - (T.k - 0.8) / 0.2));
      if (T.k >= 1 || T.w.load !== T.L) { T.ten.forEach(t => T.L.remove(t.o)); T.big.visible = true; T.big.scale.setScalar(1); T.L.userData.tags.forEach(t => { t.visible = true; }); trades.splice(j, 1); } }
    for (let j = fits.length - 1; j >= 0; j--) { const F = fits[j]; F.k = Math.min(1, F.k + raw * 3); const e = F.k * F.k * (3 - 2 * F.k); F.o.position.lerpVectors(F.p0, F.to.p, e); F.o.scale.lerpVectors(F.s0, F.to.s, e); F.o.quaternion.slerpQuaternions(F.q0, F.q1, e); if (F.k >= 1) fits.splice(j, 1); }   /* his load slides into its place in the wall */
    laid.forEach(l => { if (l.load && l.k < 1) { l.k = Math.min(1, l.k + dt * 4); return; } if (l.k < 1) { l.k = Math.min(1, l.k + dt * 2.2); l.m.position.y = l.y + (1 - l.k) * (1 - l.k) * 1.2; }
      else if (l.b > 0) { l.b = Math.max(0, l.b - dt * 1.6); l.m.position.y = l.y + Math.abs(Math.sin(l.b * Math.PI * 2)) * 0.5 * l.b; } });   /* Bounce! the new stone hops twice and settles */
    /* the boy and the foreman breathe; a cheer lifts the boy's arms */
    if (boyP.armL && boyP.armR) { const c = cheer > 0 ? 1 : 0; boyP.armL.rotation.z = c ? 2.6 : 0.05 + Math.sin(t * 1.6) * 0.03; boyP.armR.rotation.z = c ? -2.6 : -0.05 - Math.sin(t * 1.6) * 0.03; }
    pose(oops > 0 ? 'oops' : cheer > 0 ? (cheerK % 2 ? 'jump' : 'cheer') : walk ? 'wave' : 'idle');
    boy.position.y = cheer > 0 && boyPose === 'cheer' ? Math.abs(Math.sin(t * 9)) * 0.14 : Math.abs(Math.sin(t * 1.6)) * 0.015;
    if (foreP.armR) foreP.armR.rotation.z = talk > 0 ? -1.2 - Math.sin(t * 6) * 0.3 : -0.08;
    cheer = Math.max(0, cheer - dt); talk = Math.max(0, talk - dt);
    pines.forEach(p => { p.o.material.rotation = (Math.sin(t * 0.9 * (0.6 + wind * 0.4) + p.ph) * 0.03 + Math.sin(t * 2.3 + p.ph) * 0.008) * wind; });
    if (find && !find.ok && find.t > 1.2) { for (let k = 0; k < 40; k++) { proj.set(find.x, 0.2, find.z); proj.project(camera);   /* keep it where he can see it: on screen, above the panel, clear of the order card */
        if (Math.abs(proj.x) < 0.8 && proj.y > -0.3 && proj.y < 0.35) break; find.x = -6 + Math.random() * 12; find.z = -3 + Math.random() * 6; } find.ok = true; }
    if (find) { find.t += dt; if (Math.random() < dt * 14) emit(GL, find.x, 0.15, find.z, 4, 0.5, 2.2); }   /* the lost tool glints */
    workers.position.y = Math.abs(Math.sin(t * 1.6)) * 0.04; family.position.y = Math.abs(Math.sin(t * 0.9 + 1)) * 0.03; mule.scale.y = 1.55 * (1 + Math.sin(t * 1.1) * 0.012);   /* the painted people breathe and shift (GREAT-GAMES 3) */
    if (walk) { walk.t += raw; const P = walk.path, seg = Math.min(P.length - 2, Math.floor(walk.t / walk.leg)), f = Math.min(1, walk.t / walk.leg - seg);   /* the family walks in through the new arch */
      family.position.x = P[seg][0] + (P[seg + 1][0] - P[seg][0]) * f; family.position.z = P[seg][1] + (P[seg + 1][1] - P[seg][1]) * f;
      family.position.y = (Math.abs(family.position.z + 9) < 1.3 ? 0.4 : 0) + (walk.t < walk.leg * (P.length - 1) ? Math.abs(Math.sin(walk.t * 7)) * 0.07 : 0);   /* up over the gate's footing */ workers.position.y = Math.abs(Math.sin(t * 8)) * 0.12;
      if (Math.random() < raw * 6) emit(DU, family.position.x, 0.05, family.position.z, 2, 0.5, 0.3);
      if (Math.random() < raw * 10) emit(GL, 0, 0.4 + COURSES * SH + 2.6, -8.1, 3, 1.4, 1.6); }   /* the gold keystone glints over them */
    if (foreman) { foreman.scale.setScalar(talk > 0 ? 1 + Math.abs(Math.sin(t * 5)) * 0.03 : 1); foreman.rotation.y += ((talk > 0 ? -0.9 : -0.5 + Math.sin(t * 0.4) * 0.25) - foreman.rotation.y) * Math.min(1, dt * 3); foreman.position.y = Math.abs(Math.sin(t * 1.2)) * 0.015; }   /* he looks about, turns to the wagon when he calls an order */
    /* a miss: the boy scratches his head, the foreman shakes his (GREAT-GAMES 6: a little funny, never shaming) */
    if (oops > 0) { oops = Math.max(0, oops - raw); const o = Math.min(1, oops * 2);
      if (boyP.armR) boyP.armR.rotation.z = -2.7 * o + (-0.05) * (1 - o); if (boyP.head) boyP.head.rotation.z = 0.25 * o + Math.sin(t * 18) * 0.04 * o;
      if (foreP.head) foreP.head.rotation.y = Math.sin(t * 11) * 0.35 * o; }
    else { if (boyP.head) boyP.head.rotation.z = 0; if (foreP.head) foreP.head.rotation.y = 0; }
    if (Math.random() < dt * 2) emit(DU, -4 + Math.random() * 10, 0.05, -2 + Math.random() * 4, 2, 0.6, 0.3);   /* yard dust drifts */
    stepPool(DU, dt, 0.4); stepPool(GL, dt, 5);
    /* camera eases to its shot */
    cam.pos.lerp(cam.tp, Math.min(1, raw * 2)); cam.look.lerp(cam.tl, Math.min(1, raw * 2.4));
    camera.position.copy(cam.pos); if (kick > 0) { kick = Math.max(0, kick - raw); const a = kick * 0.5; camera.position.x += Math.sin(t * 70) * a * 0.12; camera.position.y += Math.cos(t * 55) * a * 0.1; } camera.lookAt(cam.look); sky.position.copy(camera.position);
    renderer.render(scene, camera);
    if (dt > 1 / 22) slowT += dt; else slowT = Math.max(0, slowT - dt * 0.5);
    if (slowT > 2.5 && pr > 0.6) { pr = Math.max(0.6, pr - 0.3); renderer.setPixelRatio(pr); if (pr <= 0.9) renderer.shadowMap.enabled = false; resize(); renderer.render(scene, camera); slowT = 0; }   /* draw again at once: a resize clears the canvas, and on a slow machine the next frame is long (M3 review: a flat beige screen at 390) */
  }
  /* ---------- THE CRANE CAB (G-YARD-5, GAME-DEPTH-AUDIT Yard L1-L2: "actual physical crane grab, carry and snap of same labelled block") ----------
     HE runs the yard's gantry crane: the trolley rides the bridge left and right, the bridge rolls between the supply stacks (behind) and his
     wagon (in front), the hook swings on its rope, comes down, and the pieces he grabs hang under it in the sling, with their running value
     over them (10, 20, 30). The world only moves and shows; game.js decides what each grab and drop means (change() on his load, as before). */
  const CAB = { on: false, kinds: [], stk: {}, x: 0, z: 0.6, vx: 0, vz: 0, ix: 0, iz: 0, tgt: null, onArr: null, hy: 0, hyT: 0, hk: null, sw: { x: 0, z: 0, vx: 0, vz: 0 }, held: { k: null, n: 0 }, big: 1, near: 0.35 };
  const CTOP = 4.9, CZS = -3.3, CZW = 0.6, CUP = 2.2;   /* the bridge's height; the stacks' row and the wagon's line (z); the hook's carry height */
  const rig = new THREE.Group(); rig.visible = false; scene.add(rig);
  const bark = mat('bark', 1, 2);
  [[-4.6, CZS - 0.9], [4.6, CZS - 0.9], [-4.6, CZW + 0.9], [4.6, CZW + 0.9]].forEach(([x, z]) => { const p = box(0.32, CTOP + 0.3, 0.32, bark); p.position.set(x, (CTOP + 0.3) / 2, z); rig.add(p); });   /* four timber posts */
  [-4.6, 4.6].forEach(x => { const r = box(0.3, 0.3, CZW - CZS + 2.1, plank); r.position.set(x, CTOP + 0.3, (CZS + CZW) / 2); rig.add(r); });   /* the two runway rails */
  const bridgeG = new THREE.Group(); bridgeG.position.y = CTOP + 0.15; rig.add(bridgeG);
  const brB = box(9.6, 0.34, 0.42, plank); bridgeG.add(brB);   /* the bridge he rolls */
  const trolley = new THREE.Group(); bridgeG.add(trolley);
  const trB = box(0.7, 0.36, 0.8, mat('brass', 1, 1, { metalness: 0.5, roughness: 0.45 })); trB.position.y = -0.3; trolley.add(trB);
  const cRope = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 6), ropeM); cRope.geometry.translate(0, -0.5, 0); rig.add(cRope);
  const cHook = new THREE.Group(); rig.add(cHook);
  { const hb = box(0.5, 0.22, 0.32, mat('brass', 1, 1, { metalness: 0.6, roughness: 0.4 })); cHook.add(hb); const hk2 = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 8, 16, Math.PI * 1.4), brass); hk2.rotation.z = Math.PI * 0.8; hk2.position.y = -0.3; cHook.add(hk2); }
  const cSling = new THREE.Group(); cSling.position.y = -0.55; cHook.add(cSling);   /* the pieces he grabbed hang here */
  const cRopes = new THREE.Group(); cHook.add(cRopes);
  const cnt = (function () { const c = document.createElement('canvas'); c.width = 256; c.height = 112; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false })); sp.renderOrder = 14; sp.scale.set(1.2, 0.52, 1); sp.visible = false; cHook.add(sp);
    return { sp, set(kind, text) { const x = c.getContext('2d'); x.clearRect(0, 0, 256, 112); if (!text) { sp.visible = false; return; } x.fillStyle = KC[kind].fill; x.strokeStyle = '#fff'; x.lineWidth = 8; x.beginPath(); x.roundRect(6, 6, 244, 100, 30); x.fill(); x.stroke();
      x.fillStyle = KC[kind].ink; x.font = '900 76px Andika, "Trebuchet MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 60, 230); t.needsUpdate = true; sp.visible = true; } }; })();
  const palletM = mat('planks', 1, 1);
  function stackMake(kind, x) {   /* a supply stack on a pallet: real pieces, its value tag over it; the pile never runs out */
    const g = new THREE.Group(), s = CAB.big * 1.3, pal = box(1.9, 0.5, 1.5, palletM); pal.position.y = 0.25; g.add(pal);
    const pile = new THREE.Group(); pile.position.y = 0.5; pile.scale.setScalar(s); g.add(pile); let top = 0;
    if (kind === 'slab') { for (let i = 0; i < 6; i++) { const p = piece('slab'); p.rotation.x = -Math.PI / 2; p.position.set(0, U / 2 + i * (U + 0.01), 0); pile.add(p); } top = 6 * (U + 0.01); }
    else if (kind === 'beam') { for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) { const p = piece('beam'); p.rotation.z = -Math.PI / 2; p.position.set(0, U / 2 + r * U, (i - (5 - r) / 2) * (U + 0.03)); pile.add(p); } top = 4 * U; }
    else if (kind === 'cube') { for (let i = 0; i < 2; i++) { const p = piece('cube'); p.position.set((i - 0.5) * 0.66 / s, 5 * U, 0); pile.add(p); } top = 10 * U; }
    else { for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) for (let j = 0; j < 4 - r; j++) { const p = piece('block'); p.position.set((i - 2) * (U + 0.02), U / 2 + r * U, (j - (3 - r) / 2) * (U + 0.02)); pile.add(p); } top = 3 * U; }
    const tg = tag(kind, VAL[kind]); tg.scale.set(0.9, 0.54, 1); tg.position.set(0, 0.5 + top * s + 0.75, 0); g.add(tg);
    g.position.set(x, 0, CZS); rig.add(g); return { g, x, z: CZS, top: 0.5 + top * s, kind };
  }
  function slingShow() { while (cSling.children.length) cSling.remove(cSling.children[0]); while (cRopes.children.length) cRopes.remove(cRopes.children[0]);
    const k = CAB.held.k, n = CAB.held.n; if (!k || !n) { cnt.set(null); return; }
    const s = CAB.big * 1.25, g = new THREE.Group(); g.scale.setScalar(s); cSling.add(g);
    for (let i = 0; i < n; i++) { const p = piece(k);
      if (k === 'slab') { p.rotation.x = -Math.PI / 2; p.position.set(0, -U / 2 - i * (U + 0.01), 0); }
      else if (k === 'beam') { p.rotation.z = -Math.PI / 2; p.position.set(0, -U / 2 - Math.floor(i / 5) * (U + 0.01), ((i % 5) - 2) * (U + 0.02)); }
      else if (k === 'cube') { p.position.set(0, -5 * U - i * 10 * U, 0); }
      else { p.position.set(((i % 5) - 2) * (U + 0.02), -U / 2 - Math.floor(i / 5) * (U + 0.01), 0); }
      g.add(p); }
    const yb = k === 'slab' ? -n * (U + 0.01) : k === 'beam' ? -Math.ceil(n / 5) * (U + 0.01) : k === 'cube' ? -n * 10 * U : -Math.ceil(n / 5) * (U + 0.01), hw = (k === 'slab' || k === 'beam' || k === 'cube' ? 5 * U : 2.5 * (U + 0.02)) * s;
    [[-hw, -0.2], [hw, -0.2], [-hw, 0.2], [hw, 0.2]].forEach(([x, z]) => { const v = new THREE.Vector3(x, -0.55, z * s), len = v.length(), r = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 5), ropeM); r.position.copy(v).multiplyScalar(0.5); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); cRopes.add(r); });
    cnt.sp.position.set(1.05, -0.55 + yb * s * 0.5, 0); cnt.set(k, String(n * Number(VAL[k])).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
  }
  function cabSpot(tg) { if (tg && typeof tg === 'object') return tg; if (tg === 'wagon') { const w = wagons[0]; return { x: w ? w.tx : 0, z: CZW }; } const st = CAB.stk[tg]; return st ? { x: st.x, z: st.z } : null; }
  function cabOver() {   /* what is under the hook: a stack's kind, 'wagon', or null */
    if (Math.abs(CAB.z - CZW) < 0.6) { const w = wagons[0]; if (w && Math.abs(CAB.x - w.tx) < (w.g.userData.len || 4.6) / 2 + 0.2) return 'wagon'; }
    if (Math.abs(CAB.z - CZS) < 0.6) for (const k of CAB.kinds) if (Math.abs(CAB.x - CAB.stk[k].x) < 0.85) return k;
    return null; }
  function cabFloor() { const o = cabOver(); if (o === 'wagon') { const w = wagons[0]; if (w && w.load) { bb.setFromObject(w.load); return Math.max(1.0, bb.max.y); } return 1.0; } if (o && CAB.stk[o]) return CAB.stk[o].top; return 0.2; }
  function cabWagonKind() {   /* the kind of piece on his wagon right under the hook (the nearest kind there if the hook is between piles) */
    const w = wagons[0], L = w && w.load; if (!L || !L.userData.span) return null; const v = new THREE.Vector3(CAB.x, 1, CAB.z); L.worldToLocal(v);
    const sp = L.userData.span, d = dig(w.n || 0); d[3] = Math.floor((w.n || 0) / 1000); const names = ['slab', 'beam', 'block', 'cube'];
    let best = null, bd = 1e9; [0, 1, 2, 3].forEach(p => { if (!d[p] || !sp[p]) return; const a = sp[p][0], b = sp[p][1], dd = v.x < a ? a - v.x : v.x > b ? v.x - b : 0; if (dd < bd) { bd = dd; best = names[p]; } }); return best; }
  function cabStops() {   /* REV-G-YARD-5B SHOULD-1: every stack, and each pile on his wagon (or the wagon's middle when it is empty), is a stop the keys settle on */
    const out = CAB.kinds.map(k => cabSpot(k)).filter(Boolean), w = wagons[0], L = w && w.load;
    if (L && L.userData.span && w.n) { const sp = L.userData.span, d = dig(w.n || 0); d[3] = Math.floor((w.n || 0) / 1000); L.updateMatrixWorld(true);
      [0, 1, 2, 3].forEach(p => { if (!d[p] || !sp[p]) return; const v = new THREE.Vector3((sp[p][0] + sp[p][1]) / 2, 1, 0); L.localToWorld(v); out.push({ x: Math.max(-4, Math.min(4, v.x)), z: CZW }); }); }
    if (out.length === CAB.kinds.length) { const c = cabSpot('wagon'); if (c) out.push(c); }
    return out; }
  function cabStep(raw) {
    if (!CAB.on) return;
    const sp = hoistSpeed, X0 = -4.0, X1 = 4.0;
    if (CAB.tgt) { const to = cabSpot(CAB.tgt); if (to) { const dx = to.x - CAB.x, dz = to.z - CAB.z, d = Math.hypot(dx, dz);
        const stepL = Math.hypot(CAB.vx, CAB.vz) * raw; if (d < 0.06 || (stepL >= d && d < 0.6)) { CAB.x = to.x; CAB.z = to.z; CAB.vx = CAB.vz = 0; const f = CAB.onArr, tg = CAB.tgt; CAB.tgt = null; CAB.onArr = null; if (f) f(tg); }
        else { const vmax = 9 * sp, want = Math.min(vmax, Math.sqrt(2 * 26 * sp * d) * 0.9); const wx = dx / (d || 1) * want, wz = dz / (d || 1) * want, a = 40 * sp * raw;
          CAB.vx += Math.max(-a, Math.min(a, wx - CAB.vx)); CAB.vz += Math.max(-a, Math.min(a, wz - CAB.vz)); } } }
    else { const vmax = 7 * sp, a = 30 * sp * raw; CAB.vx += Math.max(-a, Math.min(a, CAB.ix * vmax - CAB.vx)); CAB.vz += Math.max(-a, Math.min(a, CAB.iz * vmax - CAB.vz)); }
    const ox = CAB.vx, oz = CAB.vz; CAB.x = Math.max(X0, Math.min(X1, CAB.x + CAB.vx * raw)); CAB.z = Math.max(CZS, Math.min(CZW, CAB.z + CAB.vz * raw));
    if (CAB.x <= X0 || CAB.x >= X1) CAB.vx = 0; if (CAB.z <= CZS || CAB.z >= CZW) CAB.vz = 0;
    if (!CAB.tgt && !CAB.ix && !CAB.iz && !CAB.hk) {   /* let go of the keys near a stop: the bridge settles on it (no fiddly last centimetre) */
      let c = null, cd = 0.9; cabStops().forEach(k => { const d = Math.hypot(k.x - CAB.x, k.z - CAB.z); if (d < cd) { cd = d; c = k; } }); if (c && Math.hypot(CAB.vx, CAB.vz) < 2.5) { CAB.x += (c.x - CAB.x) * Math.min(1, raw * 6); CAB.z += (c.z - CAB.z) * Math.min(1, raw * 6); } }
    /* the hook swings on its rope: the trolley's push, a spring back, a little damping (STAGE calm: barely) */
    const S = CAB.sw, ax = (CAB.vx - ox) / Math.max(raw, 1e-3), az = (CAB.vz - oz) / Math.max(raw, 1e-3), calm = document.documentElement.classList.contains('gk-still') ? 0.2 : 1;
    for (let left = raw; left > 1e-4; left -= 0.02) { const h = Math.min(0.02, left); S.vx += (-S.x * 9 - S.vx * 2.6 - ax * 0.012 * calm) * h; S.vz += (-S.z * 9 - S.vz * 2.6 - az * 0.012 * calm) * h; S.x += S.vx * h; S.z += S.vz * h; }
    S.x = Math.max(-0.5, Math.min(0.5, S.x)); S.z = Math.max(-0.5, Math.min(0.5, S.z));
    /* the hook goes down to what is under it, and up again */
    const floor = cabFloor() + 0.62 + (CAB.held.n ? (CAB.held.k === 'slab' ? CAB.held.n * U : CAB.held.k === 'cube' ? CAB.held.n * 10 * U : Math.ceil(CAB.held.n / 5) * U) * CAB.big * 1.25 : 0), want = CAB.hyT ? floor : Math.max(CUP * 0.75, floor + 0.85);   /* up: just above what is under it, so where it hangs reads at a glance */
    const hs = 14 * sp; CAB.hy += Math.max(-hs * raw, Math.min(hs * raw, want - CAB.hy));
    if (CAB.hk && Math.abs(CAB.hy - want) < 0.04) { const f = CAB.hk; CAB.hk = null; f(); }
    bridgeG.position.z = CAB.z; trolley.position.x = CAB.x;
    const len = CTOP - CAB.hy; cHook.position.set(CAB.x + S.x * len * 0.35, CAB.hy, CAB.z + S.z * len * 0.35); cHook.rotation.set(S.z * 0.6, 0, -S.x * 0.6);
    cRope.position.set(CAB.x, CTOP - 0.2, CAB.z); const rv = new THREE.Vector3(cHook.position.x - CAB.x, cHook.position.y + 0.12 - (CTOP - 0.2), cHook.position.z - CAB.z);
    cRope.scale.y = rv.length(); cRope.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), rv.clone().normalize());
    if (CAB.ring) { CAB.ring.position.set(CAB.x, cabFloor() + 0.03, CAB.z); CAB.ring.visible = !CAB.hyT; CAB.ring.material.opacity = 0.35 + 0.25 * Math.sin(t * 6); }
  }
  CAB.ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.6, 32), new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: 0.5, depthWrite: false, depthTest: false })); CAB.ring.renderOrder = 8; CAB.ring.rotation.x = -Math.PI / 2; rig.add(CAB.ring);   /* where the hook will come down */
  const cabApi = {
    on(o) { o = o || {}; const kinds = (o.kinds || ['slab', 'beam', 'block']).slice(), key = kinds.join() + '/' + (o.big || 1);
      if (CAB.key !== key) { CAB.big = o.big || 1; CAB.kinds = kinds; Object.values(CAB.stk).forEach(s => rig.remove(s.g)); CAB.stk = {};
      const n = CAB.kinds.length, xs = n === 4 ? [-3.3, -1.1, 1.1, 3.3] : n === 3 ? [-2.4, 0, 2.4] : n === 2 ? [-1.4, 1.4] : [0];
      CAB.kinds.forEach((k, i) => { CAB.stk[k] = stackMake(k, xs[i]); }); CAB.key = key; }
      if (!CAB.on) { CAB.x = CAB.stk[CAB.kinds[0]].x; CAB.z = CZS; CAB.hy = CUP; } CAB.on = true; rig.visible = true; CAB.held = { k: null, n: 0 }; slingShow(); CAB.tgt = null; CAB.hk = null; CAB.hyT = 0; CAB.ix = CAB.iz = 0;
      boy.position.set(-5.4, 0, CZW + 1.2); },
    off() { CAB.on = false; rig.visible = false; CAB.tgt = CAB.onArr = CAB.hk = null; CAB.held = { k: null, n: 0 }; slingShow(); boy.position.set(-1.4, 0, -1.7); },
    isOn: () => CAB.on,
    drive(ix, iz) { const was = CAB.ix || CAB.iz; CAB.ix = ix || 0; CAB.iz = iz || 0; if (CAB.ix || CAB.iz) { CAB.tgt = null; CAB.onArr = null; return; }
      /* REV-G-YARD-5 SHOULD: keys let go: glide onto the stop just ahead (no overshoot at a low frame rate, a short tap still reaches the next stack) */
      if (!was || CAB.tgt) return; const v = Math.hypot(CAB.vx, CAB.vz), px = CAB.x + (v ? CAB.vx / v : 0) * 0.6, pz = CAB.z + (v ? CAB.vz / v : 0) * 0.6;
      let best = null, bd = 1.9; cabStops().forEach(c => { if (!c) return; const d = Math.hypot(c.x - px, c.z - pz); if (d < bd) { bd = d; best = c; } });
      if (!best && Math.abs(CAB.z - CZW) < 0.6) cabStops().forEach(c => { if (Math.abs(c.z - CZW) > 0.1) return; const d = Math.abs(c.x - px); if (!best || d < bd) { bd = d; best = c; } });   /* past the wagon's last pile: back onto it, never off into nowhere */
      if (best) { CAB.tgt = { x: best.x, z: best.z }; CAB.onArr = null; } },
    goXZ(x, z, cb) { CAB.tgt = { x: Math.max(-4, Math.min(4, x)), z: Math.max(CZS, Math.min(CZW, z)) }; CAB.onArr = cb || null; CAB.ix = CAB.iz = 0; },
    goTo(tg, cb) { if (!cabSpot(tg)) return false; CAB.tgt = tg; CAB.onArr = cb || null; CAB.ix = CAB.iz = 0; return true; },
    down(cb) { CAB.hyT = 1; CAB.hk = cb || null; }, up(cb) { CAB.hyT = 0; CAB.hk = cb || null; },
    hold(k, n) { CAB.held = { k: n ? k : null, n: n || 0 }; slingShow(); },
    over: cabOver, wagonKind: cabWagonKind,
    moving: () => !!CAB.tgt || Math.hypot(CAB.vx, CAB.vz) > 0.3,
    dust(tg) { const s = cabSpot(tg); if (s) dust(s.x, tg === 'wagon' ? 1.0 : 0.6, s.z, 10); },
    screenOf(tg) { const s = cabSpot(tg); if (!s) return null; proj.set(s.x, tg === 'wagon' ? 1.2 : (CAB.stk[tg] ? CAB.stk[tg].top : 1), s.z); proj.project(camera); const r = canvas.getBoundingClientRect(); return { x: r.left + (proj.x + 1) / 2 * r.width, y: r.top + (1 - proj.y) / 2 * r.height }; },
    pickAt(cx, cy) {   /* a tap in the yard: the stack or the wagon nearest the tap, if it is close */
      let best = null, bd = 1e9; CAB.kinds.concat(['wagon']).forEach(tg => { const p = cabApi.screenOf(tg); if (!p) return; const d = Math.hypot(p.x - cx, p.y - cy); if (d < bd) { bd = d; best = tg; } });
      return bd < Math.max(90, (canvas.clientWidth || innerWidth) * 0.12) ? best : null; },
    groundAt(cx, cy) { const r = canvas.getBoundingClientRect(), v = new THREE.Vector3(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1, 0.5).unproject(camera).sub(camera.position).normalize(); const k = (1.0 - camera.position.y) / v.y; return k > 0 ? { x: camera.position.x + v.x * k, z: camera.position.z + v.z * k } : null; },
    aim(x, z) { CAB.tgt = null; CAB.onArr = null; const dx = x - CAB.x, dz = z - CAB.z; CAB.ix = Math.abs(dx) > 0.15 ? Math.max(-1, Math.min(1, dx * 0.8)) : 0; CAB.iz = Math.abs(dz) > 0.15 ? Math.max(-1, Math.min(1, dz * 0.8)) : 0; },
    state: () => ({ on: CAB.on, x: +CAB.x.toFixed(2), z: +CAB.z.toFixed(2), hy: +CAB.hy.toFixed(2), down: !!CAB.hyT, over: cabOver(), held: Object.assign({}, CAB.held), swing: +Math.hypot(CAB.sw.x, CAB.sw.z).toFixed(3), kinds: CAB.kinds.slice(), moving: !!CAB.tgt || Math.hypot(CAB.vx, CAB.vz) > 0.3 })
  };
  let cheerK = 0, walk = null, oops = 0, gearLan = false, duskK = 0, wind = 1, find = null, DAY = DAYS.B, cheer = 0, talk = 0, kick = 0, SFX_FALL = () => {};
  requestAnimationFrame(loop);

  const proj = new THREE.Vector3();
  return {
    /* The Gate Raising looks like a different day (GREAT-GAMES 2): Erev Pesach, the sun going down; k = 0..1 how far the gate is raised: the sky deepens to sunset as he works */
    /* GREAT-GAMES 7: each chapter is a different day in the yard (A early morning, B golden afternoon, E bright noon, C a windy day, J late afternoon),
       and the Gate Raising is Erev Pesach at sunset: dusk(k), k = 0..1 how far the gate is raised */
    day(name) { DAY = DAYS[name] || DAYS.B; this.dusk(duskK); },
    cab: cabApi,
    rest(on) { REST = !!on; }, freeze(on) { FREEZE = !!on; },
    big(k) { BIG = k || 0; },
    noTags(on) { NOTAG = !!on; },
    quarry(on) { QQ = !!on; },   /* The Quarry: on a phone the wagon sits higher, clear of the four-piece panel */   /* Level K: the load's scale (0: normal) */
    dusk(k) { const D = DAYS.dusk, b = DAY, c = (x, y) => new THREE.Color(x).lerp(new THREE.Color(y), k);
      skyU.top.value.copy(c(b.top, D.top)); skyU.hor.value.copy(c(b.hor, D.hor)); skyU.glow.value.copy(c(b.glow, D.glow));
      skyU.sunDir.value.set(b.sx, b.sy + (D.sy - b.sy) * k, -0.8).normalize(); sun.color.copy(c(b.sun, D.sun)); sun.intensity = b.si + (D.si - b.si) * k;
      hemi.intensity = b.hi + (D.hi - b.hi) * k; scene.fog.color.copy(c(b.fog, D.fog)); wind = b.wind + (D.wind - b.wind) * k; duskK = k; lanterns.forEach(l => l.visible = gearLan || k > 0.5); },
    /* a lost tool glints somewhere in the yard once a run; a tap finds it (GREAT-GAMES 7: a surprise) */
    glint(on) { find = on ? { x: (Math.random() < 0.5 ? -1 : 1) * (3.4 + Math.random() * 2.4), z: -0.6 - Math.random() * 2.2, t: 0 } : null;   /* beside the wagon, above the panel */ },
    findAt(cx, cy) { if (!find) return false; proj.set(find.x, 0.2, find.z); proj.project(camera); const r = canvas.getBoundingClientRect(), x = r.left + (proj.x + 1) / 2 * r.width, y = r.top + (1 - proj.y) / 2 * r.height;
      if (Math.hypot(x - cx, y - cy) > 48) return false; sparkle(find.x, 0.2, find.z); find = null; return true; },
    follow() { cam.pos.x -= 5; cam.pos.z += 1.5; },   /* the camera rides in with the wagon (GREAT-GAMES 3: varied camera) */
    shot, wagonsIn, setLoad, breakUp, mission, finish, full() { return !!MISSION && laid.length >= slots.length; }, recross() { if (crosser) { crossK = 0; crosser.position.x = -crossW; return true; } return false; }, missionNow() { return MISSION; }, trade, trading() { return trades.length; }, relabel, liftTo, gateTo, clearWagons, quarterTo, houses() { return quarter.filter(q => q.on).length; },
    stones() { return laid.length; },
    /* the Gate Raising: piers up, the arch stones next (on), or the everyday gate with its lintel (off); never while stones are laid */
    archMode(on) { archPic.visible = false; MISSION = null; foot.forEach(f => { f.visible = true; }); water.visible = roof.visible = false; crown = null; gateTo(0); ARCHON = !!on; slots = on ? PIER.concat(ARCH) : LINTEL; if (!on) { walk = null; family.position.set(2.6, 0, -11.4); } },
    keyIn() { return ARCHON && laid.length >= slots.length; },
    /* M3 review 4 (suspense): during a finale the prize comes closer with each right order: the little cart rolls in from the right, the mule from the left,
       the cornerstone comes down on its rope over the gate's corner; payoff() then finishes it */
    finaleStep(kind, k) { k = Math.max(0, Math.min(1, k)); if (!fin || fin.kind !== kind) { this.finaleClear(); fin = { kind, o: finMake(kind) }; scene.add(fin.o); if (kind === 'stone') { fin.o.position.set(0, 12, -8.2); } else { fin.o.position.set(14, 0, -6); } }
      const far = tallNow() ? 6 : 9.5, near = tallNow() ? 2.6 : 4.6; if (kind === 'stone') fin.ty = tallNow() ? 2.6 - 1.9 * k : 2.2 - 1.3 * k; else fin.tx = far - (far - near) * k; },   /* the stone hangs between the piers, under the order card */   /* in view on a Chromebook and a phone: the stone hangs over the gate's corner, lower with each right order */
    finaleClear() { if (fin) scene.remove(fin.o); fin = null; if (pay) scene.remove(pay.o); pay = null; },
    payoff(kind) { if (!fin || fin.kind !== kind) this.finaleStep(kind, 1); const o = fin.o; fin = null; if (pay) scene.remove(pay.o); pay = null;
      if (kind === 'stone') { pay = { o, stone: true, t: 0, dur: 2.6, y0: o.position.y, y1: 0.4 }; return; }
      pay = { o, t: 0, dur: 6, x0: o.position.x, x1: -8 }; },   /* both cross to the left */   /* the cart's shaft leads it left; the mule faces right */
    walkIn() { if (!laid.some(l => l.load)) { archPic.visible = true; laid.forEach(l => { l.m.visible = false; }); }   /* Meir 00:44: the gate he built stays; the painted arch only when no load of his is in it */ family.position.set(1.2, 0, -12.6); walk = { t: 0, leg: 1.5, path: [[1.2, -12.6], [0, -10.6], [0, -7.4], [0.9, -5.6]] }; },
    zoom(on) { zoomK = on ? 1.9 : 1; if (!on) combo = 0; }, trick() { startTrick(); }, onTrick(f) { onTrick = f; }, zooming() { return zoomK > 1; },
    lay(gold, key) { const i = laid.length; if (i >= slots.length) return; if (ARCHON && i === slots.length - 1) { if (!key) return; gold = true; }   /* the keystone only on the winning load, always gold */ const m = carried ? setLoadInWall(i, gold) : setStone(i, gold); if (nextBounce && laid.length) { laid[laid.length - 1].b = 1; nextBounce = 0; } const s = slots[i]; sparkle(s.x, s.y + 0.4, -9 + 1); return m; },
    unlay() { const l = laid.pop(); if (!l) return; const m = l.m, y0 = m.position.y, r0 = m.rotation.z, t0 = performance.now();   /* RULES 20: a miss takes his last stone away: it slips off and drops, about half a second, no bounce */
      (function f(t) { const k = Math.min(1, (t - t0) / 450); m.position.y = y0 - 1.6 * k * k; m.rotation.z = r0 + 0.35 * k; if (k < 1) requestAnimationFrame(f); else gateG.remove(m); })(t0); },
    cheer() { cheer = 1.4; cheerK++; },
    /* MONDAY section 2 (G-YARD, 2026-12-22): a reward he sees. Fireworks over the gate at 3, 6, 10 in a row (then every 5); at 5 and 10 the
       crane drops its load a little hard and a cloud of dust puffs over the two builders, who wobble and blink (a funny moment with no words,
       for the youngest); a big volley when the gate is raised or a finale is won. Calm: the kit cuts the sparks to a quarter, no wobble. */
    burst(n) { const g = new THREE.Vector3(); gateG.getWorldPosition(g);
      if (n === 3 || n === 6 || n === 10 || (n > 10 && n % 5 === 0)) { const go = () => FX.fireworks(far(), n >= 10 ? 4 : n >= 6 ? 3 : 2, undefined, 0.3); if (innerWidth < 700) setTimeout(go, 700); else go(); }   /* phone: the camera moves to the next wagon first, so the rings go up where he is looking */
      if (n === 5 || n === 10) setTimeout(() => { const w = workers.position; FX.dust(new THREE.Vector3(w.x, 0.4, w.z + 0.6), 60, 0xe8dcc0); FX.dust(new THREE.Vector3(w.x + 0.6, 1.2, w.z + 0.6), 24, 0xf2ead8); if (!(window.STAGE && window.STAGE.calm && window.STAGE.calm())) poof = 1.6; }, 900); },
    party() { const g = new THREE.Vector3(); gateG.getWorldPosition(g); FX.fireworks(far(), 5, undefined, 0.3); setTimeout(() => FX.fireworks(far(), 4, [0xffffff, 0xffc21a, 0x2f8fff], 0.3), 1200); }, oops() { oops = 1.6; }, talk() { talk = 2.2; }, kick(k) { kick = k || 0.35; },   /* a small camera kick when a stone lands (GREAT-GAMES 5) */
    upgrades(u) { awning.visible = !!u.awning; gearLan = !!u.lanterns; lanterns.forEach(l => l.visible = gearLan || duskK > 0.5); hoistSpeed = u.fast ? 1.6 : 1; capM.color.set(u.gold ? 0xffd66b : 0xffe9a8); },
    /* where a wagon is on the screen (taps, sparks, coins) */
    screenOf(i) { const w = wagons[i]; if (!w) return null; w.g.getWorldPosition(proj); proj.y += 1.6; proj.project(camera); const r = canvas.getBoundingClientRect(); return { x: r.left + (proj.x + 1) / 2 * r.width, y: r.top + (1 - proj.y) / 2 * r.height }; },
    wagonAt(cx, cy) { let best = -1, bd = 1e9; wagons.forEach((w, i) => { const s = this.screenOf(i); const d = Math.abs(s.x - cx) + (cy == null ? 0 : Math.abs(s.y - cy)); if (d < bd) { bd = d; best = i; } }); return best; },
    count() { return wagons.length; },
    settled() { return cam.pos.distanceTo(cam.tp) < 0.35 && wagons.every(w => Math.abs(w.tx - w.x) < 0.08 && (w.tz == null || Math.abs(w.tz - w.z) < 0.08)); },   /* the wagons have rolled in and stopped (part 2: he counts only still loads) */
    busy() { return !!lift; },
    stats() { return { pr, stones: laid.length, wagons: wagons.map(w => w.n) }; },
    /* RULES 15: what his miss shows (the test reads it): ghosts where pieces are missing, extras that fell off */
    crate: crateShow, crateFill, crateFx() { return crate && crate.fx; },
    missFx() { const o = { ghosts: 0, extras: 0, fallen: 0, marks: 0, signs: wagons.filter(w => w.wrongSeen).length }; if (crate && crate.fx) ['ghosts', 'extras', 'fallen', 'marks'].forEach(k => { o[k] += crate.fx[k]; }); wagons.forEach(w => ((w.load && w.load.userData.fx) || []).forEach(f => { if (f.k === 'mark') { o.marks++; return; } if (f.k === 'ghost') o.ghosts++; else { o.extras++; if (f.done) o.fallen++; } })); return o; },
    onFall(f) { SFX_FALL = f || (() => {}); },
    /* RULES 15 for the wagon taps: the wagon he picked rocks; the deciding place glows on each load; lined-up wagons roll into the right order */
    rock(i) { const w = wagons[i]; if (w) { w.tip = 1.4; SFX_FALL(); } },
    markPlace(i, p) { const w = wagons[i]; if (!w || !w.n) return; const m = [false, false, false]; [].concat(p).forEach(q => { if (q >= 0) m[q] = true; }); setLoad(i, w.n, m); },
    reorder(order) { const spots = wagons.map(w => ({ x: w.tx, z: w.z })); order.forEach((wi, k) => { const w = wagons[wi]; if (!w) return; w.tx = spots[k].x; w.tz = spots[k].z; }); }
  };
}
