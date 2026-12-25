/* v2/app/games/sky-bridges/world.js: THE SKY BRIDGES 2.0, the world in 3D (three.js, 2.0's own copy in v2/app/lib).
   Floating meadow islands above a gold sea of cloud, painted cumulus drifting below, snowy peaks far off. The boy builds the road from
   island to island for the villagers: THE NUMBER HE ANSWERS IS THE LENGTH OF THE BEAM. The beam grows out of his cart plank by plank (the
   count), and the gap is exactly the answer wide: a right beam lands on the far rim, a short one tips and falls (the missing planks stay as
   a glowing hollow), a long one sticks out past the rim with every extra plank red. The first number's planks are blue, the second's gold
   (the card's colours); times beams are groups, divide beams are groups of the divisor.
   The world never judges: the game tells it what happened, with THE JUDGE's answer.
   Pictures and models named here (so v2/build.js copies them): /pics/game-tex-meadow.webp /pics/game-tex-trail.webp
   /pics/game-tex-cliffrock.webp /pics/game-tex-planks.webp /pics/game-tex-lacquer.webp /pics/game-tex-rope.webp /pics/game-tex-granite.webp
   /pics/game-tex-plaster.webp /pics/game-tex-rooftile.webp /pics/game-tex-water.webp /pics/game-tex-goldstone.webp
   /pics/ycb-cloud-1.webp /pics/ycb-cloud-2.webp /pics/ycb-cloud-3.webp /pics/ycb-cloud-4.webp /pics/game-cloudsea-1.webp /pics/game-cloudsea-2.webp
   /pics/game-falls-2.webp /pics/game-tex-brick.webp
   M4 places (SKY-M4 rev2): /pics/game-sky-day-2.webp /pics/game-sky-gold-2.webp /pics/game-sky-dusk-2.webp /pics/game-sky-night-2.webp /pics/game-tex-snow.webp
   /pics/game-sky-shul.webp (GAMES-SKY-6, 2026-12-18: the painted shul replaced the library model game-shul-2.glb; GAMES-SKY-5 replaced the library peaks, lanterns, houses, crystal and eagle with painted cut-outs) */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';

function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
export const BLUE = 0x2a74c8, GOLD = 0xf2b433, RED = 0xd9472b, WOOD = 0xc9a275;

export async function createSky(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  let pr = Math.min(window.devicePixelRatio || 1, 1.5); renderer.setPixelRatio(pr);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.2, 2500);
  const TL = new THREE.TextureLoader(), maxA = renderer.capabilities.getMaxAnisotropy(), TX = {};
  function tex(file, rx, ry) { const t = TL.load(file); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, maxA); t.repeat.set(rx || 1, ry || rx || 1); return t; }
  const T = (name, rx, ry) => tex('/pics/game-tex-' + name + '.webp', rx, ry);
  const mat = (name, rx, ry, o) => new THREE.MeshStandardMaterial(Object.assign({ map: T(name, rx, ry), roughness: 0.9, metalness: 0 }, o || {}));
  function mesh(g, m, cast) { const x = new THREE.Mesh(g, m); x.castShadow = cast !== false; x.receiveShadow = true; return x; }
  function sprite(file, w, h, o) { if (!TX[file]) { TX[file] = TL.load(file); TX[file].colorSpace = THREE.SRGBColorSpace; }
    const s = new THREE.Sprite(new THREE.SpriteMaterial(Object.assign({ map: TX[file], transparent: true, depthWrite: false }, o || {}))); s.scale.set(w, h, 1); return s; }

  /* ---------- painted cut-outs (RULES 17; order GAMES-SKY-4, HoS image account): every person, the cart, the pines and the rocks
     are painted pictures on flat panels that always face the camera. Code only moves them (pose by mood, walk bob, sway). ---------- */
  THREE.Cache.enabled = true;   /* one download per sheet, however many cells use it */
  function cellTex(file, n, i) { const key = file + '#' + n + '#' + i; if (TX[key]) return TX[key];
    const t = TL.load(file); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, maxA); t.repeat.set(1 / n, 1); t.offset.set(i / n, 0); return (TX[key] = t); }
  /* one cell of a sheet as a panel: cw x ch pixels at s world units a pixel, its bottom at y = 0 less the cell's empty foot rows */
  const cutMats = [];   /* the painted cut-outs are unlit: night tints them by hand */
  const placeTint = new THREE.Color(1, 1, 1);   /* M4: each chapter's own light reaches the painted islands, people and clouds */
  function cellPanel(file, n, i, s, cw, ch, foot, tint) {
    const g = new THREE.PlaneGeometry(cw * s, ch * s); g.translate(0, ch * s / 2 - foot * s, 0);
    const m = new THREE.MeshBasicMaterial({ map: cellTex(file, n, i), transparent: true, alphaTest: 0.1, side: THREE.DoubleSide, color: tint || 0xffffff }); m.userData.base0 = new THREE.Color(tint || 0xffffff); m.userData.base = m.userData.base0.clone().multiply(placeTint); m.color.copy(m.userData.base); cutMats.push(m);
    const x = new THREE.Mesh(g, m); x.castShadow = false; x.receiveShadow = false; return x; }
  const blobG = new THREE.CircleGeometry(0.5, 20), blobM = new THREE.MeshBasicMaterial({ color: 0x1a2410, transparent: true, opacity: 0.22, depthWrite: false });
  function blob(w) { const b = new THREE.Mesh(blobG, blobM); b.rotation.x = -Math.PI / 2; b.scale.set(w, w * 0.45, 1); b.position.y = 0.02; return b; }
  /* a person: frames = { name: [file, cells, index] }, pick(mood, ph) names the frame. h = the stand frame's height in world units */
  function figure(o) {
    const root = new THREE.Group(), pivot = new THREE.Group(); root.add(pivot); root.add(blob(o.h * 0.42));
    const s = o.h / o.px, panels = {};
    for (const k in o.frames) { const [f, n, i] = o.frames[k]; const p = cellPanel(f, n, i, s, 256, 512, o.foot || 24); p.visible = false; pivot.add(p); panels[k] = p; }
    root.userData.rig = { cut: true, pivot, panels, cur: null, pick: o.pick, tilt: 0, ph0: Math.random() * 7 };
    return root;
  }
  const BOY1 = '/pics/game-sky-boy-sheet-1.webp', BOY2 = '/pics/game-sky-boy-sheet-2.webp', GD1 = '/pics/game-sky-guide-sheet-1.webp', GD2 = '/pics/game-sky-guide-sheet-2.webp';
  const VIL1 = '/pics/game-sky-villagers-1.webp', VIL2 = '/pics/game-sky-villagers-2.webp';
  const step2 = ph => Math.sin(ph) > 0 ? 'walk1' : 'walk2';
  function boyFig() { return figure({ h: 1.45, px: 394, frames: { stand: [BOY1, 4, 0], walk1: [BOY1, 4, 1], walk2: [BOY1, 4, 2], think: [BOY1, 4, 3], cheer: [BOY2, 4, 0], oops: [BOY2, 4, 1], climb: [BOY2, 4, 2] },
    pick: (m, ph) => m === 'walk' ? step2(ph) : m === 'think' || m === 'cheer' || m === 'oops' || m === 'climb' ? m : 'stand' }); }
  function guideFig() { return figure({ h: 1.8, px: 255, frames: { stand: [GD1, 3, 0], walk1: [GD1, 3, 1], walk2: [GD1, 3, 2], point: [GD2, 3, 0], clap: [GD2, 3, 1], kneel: [GD2, 3, 2] },
    pick: (m, ph) => m === 'walk' ? step2(ph) : m === 'point' ? 'point' : m === 'cheer' ? 'clap' : m === 'kneel' ? 'kneel' : 'stand' }); }
  /* the four villagers of the finale: a young father, a boy of about 7, an older man in a black hat, a young man with glasses (walk, wave) */
  function villagerFig(k) { const f = k < 2 ? VIL1 : VIL2, j = (k % 2) * 2, px = [365, 365, 374, 374][k], h = [1.75, 1.75, 1.8, 1.75][k];
    return figure({ h, px, foot: 26, frames: { walk: [f, 4, j], wave: [f, 4, j + 1] }, pick: m => m === 'cheer' ? 'wave' : 'walk' }); }
  /* the cart (loaded), a pine, a rock */
  const CART = '/pics/game-sky-cart.webp', PINES = '/pics/game-sky-pines.webp', ROCKS = '/pics/game-sky-rocks.webp';
  const PINE_H = [321, 321, 216], ROCK_W = [322, 240, 194];
  function pinePanel(h, i) { const s = h / PINE_H[i], p = cellPanel(PINES, 3, i, s, 366, 366, 25); const g = new THREE.Group(); g.add(p); g.add(blob(h * 0.28)); return g; }
  function rockPanel(w, i) { const s = w / ROCK_W[i], p = cellPanel(ROCKS, 3, i, s, 366, 366, 26); const g = new THREE.Group(); g.add(p); return g; }
  /* GAMES-SKY-5 (RULES 17): the village houses, the lamp posts, the crystal, the eagle and the far peaks are painted cut-outs (no library models left) */
  const HOUSES = '/pics/game-sky-houses.webp', LAMPS = '/pics/game-sky-lamps.webp', CRYS = '/pics/game-sky-crystal.webp', EAG1 = '/pics/game-sky-eagle-1.webp', EAG2 = '/pics/game-sky-eagle-2.webp', PEAKS = '/pics/game-sky-peaks.webp', SHUL = '/pics/game-sky-shul.webp';
  let houseN = 0;
  function housePanel(h, i) { if (i == null) i = houseN++ % 3; const p = cellPanel(HOUSES, 3, i, h / 305, 366, 366, 17); const g = new THREE.Group(); g.add(p); g.add(blob(h * 1.0)); return g; }
  /* a lamp post: cell 1 dark, cell 2 lit; g.userData.lit(true) swaps in the lit lantern */
  function lampPanel(h, lit) { const s = h / 468, off = cellPanel(LAMPS, 2, 0, s, 512, 512, 23), on = cellPanel(LAMPS, 2, 1, s, 512, 512, 23), g = new THREE.Group();
    g.add(off); g.add(on); g.add(blob(h * 0.22)); g.userData.lit = v => { on.visible = !!v; off.visible = !v; }; g.userData.lit(lit); return g; }
  /* the village shul (GAMES-SKY-6): cell 1 by day, cell 2 with every window lit gold (the finale lights them all); 414 px of building over a 27-row foot */
  const shuls = [];
  function shulPanel(h) { const s = h / 414, day = cellPanel(SHUL, 2, 0, s, 512, 512, 27), lit = cellPanel(SHUL, 2, 1, s, 512, 512, 27), g = new THREE.Group();
    g.add(day); g.add(lit); g.add(blob(h * 1.05)); g.userData.lit = v => { lit.visible = !!v; day.visible = !v; }; g.userData.lit(false); shuls.push(g); if (shuls.length > 12) shuls.shift(); return g; }

  /* ---------- sky and light: a gold morning that turns to evening as the road nears the market ---------- */
  const DAY = { top: new THREE.Color(0x3d7fd0), hor: new THREE.Color(0xcfe8fb), glow: new THREE.Color(0xfff0c8), fog: new THREE.Color(0xd8ecfa), sun: new THREE.Color(0xfff0d0), hemi: new THREE.Color(0xdbeaff) };
  const EVE = { top: new THREE.Color(0x4a4f9a), hor: new THREE.Color(0xffc48a), glow: new THREE.Color(0xffa860), fog: new THREE.Color(0xf6c9a0), sun: new THREE.Color(0xffb070), hemi: new THREE.Color(0xffd2b0) };
  const STORM = { top: new THREE.Color(0x3a4658), hor: new THREE.Color(0x9aa8b8) };
  const skyU = { top: { value: DAY.top.clone() }, hor: { value: DAY.hor.clone() }, glow: { value: DAY.glow.clone() }, sunDir: { value: new THREE.Vector3(0.45, 0.25, -0.86).normalize() } };
  const NIGHT = { top: new THREE.Color(0x0b1430), hor: new THREE.Color(0x2b3558), fog: new THREE.Color(0x26304e), hemi: new THREE.Color(0x8fa0d8), sea: new THREE.Color(0x4a5574), bolt: new THREE.Color(0xdfe6ff), cut: new THREE.Color(0x5a6488) };   /* THE STORM GATE */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2000, 32, 16), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vP; void main(){ float h = clamp(vP.y * 1.4 + 0.08, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.55)); float s = max(dot(vP, sunDir), 0.0); c += glow * (pow(s, 90.0) * 1.4 + pow(s, 6.0) * 0.35); if (vP.y < 0.0) c = mix(c, hor * 1.02, clamp(-vP.y * 3.0, 0.0, 1.0)); gl_FragColor = vec4(c, 1.0); }' }));
  sky.renderOrder = -10; scene.add(sky);
  /* the painted sky (art: game-sky-day-1, game-sky-gold-1, game-sky-dusk-1): a far backdrop square to the camera, in front of the gradient dome;
     it moves from day to gold to dusk as the road nears the market (k 0..1), and the storm darkens it */
  const skyPic = f => { const t = TL.load(f); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const backU = { a: { value: skyPic('/pics/game-sky-day-1.webp') }, b: { value: skyPic('/pics/game-sky-gold-1.webp') }, c: { value: skyPic('/pics/game-sky-dusk-1.webp') }, d: { value: skyPic('/pics/game-sky-night-1.webp') }, e: { value: skyPic('/pics/lightning.webp') }, bolt: { value: 0 }, k: { value: 0 }, storm: { value: 0 }, night: { value: 0 } };
  const skyC = {}; ['a', 'b', 'c', 'd'].forEach((k, i) => { skyC['/pics/game-sky-' + ['day-1', 'gold-1', 'dusk-1', 'night-1'][i] + '.webp'] = backU[k].value; });
  const skyBack = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.ShaderMaterial({ uniforms: backU, depthWrite: false, depthTest: false, fog: false,
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform sampler2D a; uniform sampler2D b; uniform sampler2D c; uniform sampler2D d; uniform sampler2D e; uniform float bolt; uniform float k; uniform float storm; uniform float night; varying vec2 vU; void main(){ vec3 x = texture2D(a, vU).rgb, y = texture2D(b, vU).rgb, z = texture2D(c, vU).rgb; vec3 col = k < 0.5 ? mix(x, y, k * 2.0) : mix(y, z, k * 2.0 - 1.0); col = mix(col, texture2D(d, vU).rgb, night); col = mix(col, texture2D(e, vU).rgb * 1.3, bolt); col = mix(col, col * vec3(0.55, 0.58, 0.68), storm); gl_FragColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0); }' }));
  skyBack.renderOrder = -9; skyBack.frustumCulled = false; scene.add(skyBack); const _skyDir = new THREE.Vector3();
  scene.fog = new THREE.Fog(DAY.fog.clone(), 70, 520);
  const hemi = new THREE.HemisphereLight(DAY.hemi.clone(), 0x9a8a70, 1.2); scene.add(hemi);
  const sun = new THREE.DirectionalLight(DAY.sun.clone(), 2.7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 16, bottom: -16, near: 1, far: 90 }); sun.shadow.bias = -0.0006; scene.add(sun); scene.add(sun.target);

  /* the sea of cloud far below, and painted cumulus drifting at every depth */
  const seaG = new THREE.Group(); scene.add(seaG);
  const seaM = new THREE.MeshBasicMaterial({ color: 0xffffff, map: tex('/pics/game-cloudsea-1.webp', 6, 1), transparent: true, fog: true, depthWrite: false });
  seaM.map.wrapS = THREE.MirroredRepeatWrapping;   /* the cloud sea's tiles meet mirrored: no seam line drifting across the sky (REV4 review 2, 'a light band at 1366') */
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3000, 900), seaM); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -60, -300); seaG.add(sea);
  const seaFill = new THREE.Mesh(new THREE.PlaneGeometry(3000, 1400), new THREE.MeshBasicMaterial({ color: 0xf4efe6, fog: true })); seaFill.rotation.x = -Math.PI / 2; seaFill.position.set(0, -62, -200); seaG.add(seaFill);
  const clouds = [], rc = rnd(7), nearMats = [];   /* M4: the cloud sea follows the chapter's light and the night too */
  for (let i = 0; i < 26; i++) { const k = 1 + (i % 4), far = i < 12, s = far ? 60 + rc() * 70 : 14 + rc() * 16;
    const c = sprite('/pics/ycb-cloud-' + k + '.webp', s, s * 0.6, { fog: true, opacity: far ? 0.95 : 0.85 });
    c.position.set(-120 + rc() * 420, far ? -30 + rc() * 40 : -14 - rc() * 16, far ? -260 - rc() * 200 : -6 - rc() * 50); c.userData.v = 0.4 + rc() * 0.8; seaG.add(c); clouds.push(c); nearMats.push(c.material); }
  /* SKY-GDIR-4 (graphics 3 -> 4): under the road the pale cloud sea read as ~40% plain white haze at 1366. A middle layer of the shaded painted
     cumulus (ycb-cloud) now billows up under the gap, out of the fog, so the drop below the road is painted clouds with light and shadow. */
  const rm = rnd(11), midMats = [], midC = new THREE.Color();
  for (let i = 0; i < 20; i++) { const k = 1 + (i % 4), s = 38 + rm() * 34;
    const c = sprite('/pics/ycb-cloud-' + k + '.webp', s, s * 0.6, { fog: false, opacity: 1 });
    c.position.set(-80 + i * 21 + rm() * 14, -40 - rm() * 14, -55 - rm() * 70); c.userData.v = 0.3 + rm() * 0.5; seaG.add(c); clouds.push(c); midMats.push(c.material); }

  /* ---------- the shared models ---------- */
  const gl = new GLTFLoader(), MODELS = {};
  const load = u => new Promise(res => gl.load('/models/' + u + '.glb', g => res(g.scene), undefined, () => res(null)));
  await Promise.all([].map(async n => { MODELS[n] = await load(n); }));
  /* a model at height h (its own proportions kept) */
  function model(n, h, shadow) { const src = MODELS[n]; if (!src) return new THREE.Group(); const o = src.clone(true);
    const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()); o.scale.setScalar(h / Math.max(0.01, sz.y));
    o.traverse(m => { if (m.isMesh) { m.castShadow = shadow !== false; m.receiveShadow = true; } }); return o; }

  /* far snowy peaks in the haze */
  const rp = rnd(19);
  /* a painted band (game-sky-peaks), two rows of it, in the haze; it keeps pace with the camera like the far islands, so the range never runs out */
  const peaks = new THREE.Group(); scene.add(peaks);
  [[0, -470, 1, 0xdfe9f6], [520, -500, 0.8, 0xe8eef8], [-520, -500, 0.85, 0xe8eef8], [1040, -470, 1, 0xdfe9f6], [-1040, -470, 1, 0xdfe9f6]].forEach(([x, z, k, tint]) => {
    const m = new THREE.MeshBasicMaterial({ map: TL.load(PEAKS), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false, color: tint }); m.map.colorSpace = THREE.SRGBColorSpace; m.userData.base0 = new THREE.Color(tint); m.userData.base = new THREE.Color(tint); cutMats.push(m);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1100 * 0.6 * k, 275 * 0.6 * k), m); p.position.set(x * 0.6, -100 + 40 * k, z); p.renderOrder = -8; peaks.add(p); });

  /* ---------- islands ---------- */
  const meadowM = mat('meadow', 3, 1), soilM = mat('trail', 3, 1), rockM = mat('cliffrock', 3, 2), graniteM = mat('granite', 2, 4);
  function island(len, depth, seed, far) {
    const g = new THREE.Group(), r = rnd(seed), sx = len / 2, sz = depth / 2;
    const top = mesh(new THREE.CylinderGeometry(1, 0.97, 0.7, 30), meadowM, !far); top.scale.set(sx, 1, sz); top.position.y = -0.35; g.add(top);
    const soil = mesh(new THREE.CylinderGeometry(0.97, 0.86, 1.3, 30), soilM, !far); soil.scale.set(sx, 1, sz); soil.position.y = -1.35; g.add(soil);
    const cg = new THREE.ConeGeometry(0.86, 1, 32, 8), pa = cg.attributes.position, kind = Math.floor(r() * 3), lean = (r() - 0.5) * 0.5;
    for (let i = 0; i < pa.count; i++) { const y = pa.getY(i); if (y > 0.49 || y < -0.49) continue; const h = 0.5 - y; let n = 1 + (r() - 0.5) * 0.24; if (kind === 1) n *= 1 + 0.3 * Math.sin(h * Math.PI);
      pa.setX(i, pa.getX(i) * n + (kind === 2 ? lean * h : 0)); pa.setZ(i, pa.getZ(i) * n); pa.setY(i, y + (r() - 0.5) * 0.05); }
    cg.computeVertexNormals();
    const under = mesh(cg, rockM, !far), dpt = Math.max(3, len * 0.7) * (0.75 + r() * 0.6); under.rotation.x = Math.PI; under.scale.set(sx, dpt, sz); under.position.y = -2 - dpt / 2; g.add(under);
    /* rocks on the rim and hanging roots of grass */
    if (!far) for (let i = 0; i < 3; i++) { const rk = rockPanel(1.5 * (0.5 + r() * 0.5), Math.floor(r() * 3)); rk.position.set((r() - 0.5) * (len - 2), 0, sz * 0.6 + r() * 0.3); g.add(rk); }
    g.userData.len = len; return g;
  }
  /* a rock spire: the middle landing of a two-part span and the Great Gap's piers */
  function spire(seed) { const g = new THREE.Group(), r = rnd(seed);
    const cap = mesh(new THREE.CylinderGeometry(1.25, 1.1, 0.5, 16), meadowM); cap.position.y = -0.25; g.add(cap);
    const col = mesh(new THREE.CylinderGeometry(1.1, 0.12, 12, 14), graniteM); col.position.y = -6.5; col.rotation.z = (r() - 0.5) * 0.05; g.add(col);
    const rk = rockPanel(1.5 * (0.6), Math.floor(Math.random() * 3)); rk.position.set(0.5, 0, -0.6); g.add(rk);
    g.userData.len = 2.4; g.userData.spire = true; return g; }

  /* landmarks, so every island is a different place: a house, a mill, a well, a grove, lamps */
  const plaster = mat('plaster', 2, 2), roof = mat('rooftile', 2, 1), planks = mat('planks', 1, 2), water = mat('water', 1, 1);
  const sails = [];
  const sway = [];   /* GDIR movement: the island pines sway in the wind */
  function pine(h) { const p = pinePanel(h, Math.floor(Math.random() * 3)); p.userData.ph = Math.random() * 6; sway.push(p); if (sway.length > 60) sway.shift(); return p; }
  function landmark(isl, kind, r) {
    const sh = -(isl.userData.len || 9) * 0.2, add = (o, x, z, ry) => { o.position.set(x + sh, 0, z); o.rotation.y = ry || 0; isl.add(o); grow(o); return o; };
    if (kind === 'house') { add(housePanel(2.9), 0.6, -1.0); add(pine(3.6), -1.9, -1.3); }
    else if (kind === 'shul') { const sp = add(shulPanel(3.0), 0.4, -1.2); if (placeLit) sp.userData.lit(true); add(pine(3.4), -2.1, -1.3); }   /* SKY-GDIR-2 (RULES 17): the code-built mill and well are gone; library model and painted cut-outs only */
    else if (kind === 'rocks') { add(rockPanel(1.3, 1), -0.9, -0.9); add(rockPanel(0.9, 0), 0.7, -0.6); add(pine(3.8), 1.7, -1.5); add(pine(3.0), -2.1, -1.4); }
    else if (kind === 'grove') { add(pine(3.4), -1.6, -1.3); add(pine(4.4), 0.2, -1.7); add(pine(3.0), 1.9, -1.2); add(rockPanel(1.1, 0), -0.6, -0.5); add(rockPanel(0.8, 2), 1.1, -0.4); }   /* the code-drawn stone gate looked out of place (HoS 2026-12-17): a grove of painted pines and rocks */
    else if (kind === 'lamps') { add(lampPanel(1.9, placeLit), -1.2, -0.8); add(lampPanel(1.9, placeLit), 1.2, -0.8); add(pine(3.8), 0, -1.6); }
    else { add(pine(3.6), -1, -1.2); add(pine(2.8), 1.4, -0.9); }
  }
  /* nothing pops in: a new piece grows in over a quarter second */
  const grows = [];
  function grow(o) { const s0 = o.scale.clone(); o.scale.multiplyScalar(0.001); grows.push({ o, s: s0, t: 0 }); }

  /* the background: islands far off and in the middle depths, never in the band where he aims */
  const back = new THREE.Group(); scene.add(back); const rb = rnd(5);
  for (let i = 0; i < 9; i++) { const len = 9 + rb() * 12, isl = island(len, 7, 100 + i, true); isl.position.set(-60 + i * 34 + rb() * 14, -26 + rb() * 6, -110 - rb() * 120); isl.scale.setScalar(0.8 + rb() * 0.7);
    if (rb() < 0.6) { const h = rb() < 0.5 ? housePanel(3, Math.floor(rb() * 3)) : pinePanel(3, Math.floor(rb() * 3)); h.position.set(0, 0, -1); isl.add(h); } back.add(isl); }

  /* ---------- the road: near island, the gap, the far landing ---------- */
  const road = new THREE.Group(); scene.add(road);
  let islands = [], edge = 0, far = null, farX = 0, gap = null, islN = 0;
  const SETTINGS0 = ['house', 'shul', 'rocks', 'grove', 'lamps', 'house', 'rocks', 'shul', 'grove', 'lamps'];
  let SETTINGS = SETTINGS0, placeLit = false;
  function startRoad() {
    while (road.children.length) road.remove(road.children[0]);
    bridges.length = 0; spans.length = 0; islands = []; edge = 0; far = null; gap = null; islN = 0;
    const home = island(11, 4.4, 1); home.position.set(-5.5, 0, 0); road.add(home); islands.push(home); landmark(home, SETTINGS[0], rnd(2));
    edge = 0; boyX = -1.6; guideX = boyX - gOff(); cartX = -0.9; road.add(cart);
  }

  /* the builder's cart: a low wooden cart stacked with blue and gold planks, rolled to each new edge */
  const lac = T('lacquer', 0.5, 1);
  const plankMat = c => new THREE.MeshStandardMaterial({ color: c, map: lac, roughness: 0.5, metalness: 0.05, emissive: c, emissiveIntensity: 0.06 });
  const cart = new THREE.Group(), cwheels = [];   /* the painted cart (GAMES-SKY-4), its handle toward the boy */
  { const p = cellPanel(CART, 2, 0, 2.1 / 452, 512, 512, 35); p.scale.x = -1; cart.add(p); cart.add(blob(1.9)); }
  cart.position.z = -1.55;

  /* the boy, Reb Ezra the bridge master, and the villagers who follow the road */
  /* ---------- the people: painted cut-outs (GAMES-SKY-4: the boy, Reb Ezra, four villagers); figure() above builds them, poseCut() moves them ---------- */
  /* a painted cut-out's pose: the mood picks the painted frame; code adds only the bob, a lean and the small life moves */
  function poseCut(F, g, mood, t, dt, ph) {
    const fr = g.pick(mood, ph); let bob = 0, tilt = 0;
    if (mood === 'walk') { bob = Math.abs(Math.sin(ph)) * 0.05; tilt = Math.sin(ph) * 0.025; }
    else if (mood === 'cheer') bob = Math.abs(Math.sin(t * 9)) * 0.18;
    else if (mood === 'oops') tilt = Math.sin(t * 13) * 0.05;
    else if (mood === 'climb') bob = Math.sin(t * 8) * 0.04;
    else { const c = ((t + g.ph0) % 7.3) / 7.3;   /* every 7 s or so: shift the weight, or a little bounce on the toes */
      if (c < 0.1) tilt = Math.sin(c / 0.1 * Math.PI) * 0.06; else if (c > 0.78 && c < 0.84) bob = Math.abs(Math.sin((c - 0.78) / 0.06 * Math.PI)) * 0.1; }
    if (g.cur !== fr && g.panels[fr]) { if (g.cur) g.panels[g.cur].visible = false; g.panels[fr].visible = true; g.cur = fr; }
    g.tilt += (tilt - g.tilt) * Math.min(1, dt * 12);
    const flip = Math.sin(F.rotation.y) < -0.2 ? -1 : 1, br = mood === 'walk' ? 0 : Math.sin(t * 2.2) * 0.012;
    g.pivot.rotation.set(0, Math.atan2(camera.position.x - F.position.x, camera.position.z - F.position.z) - F.rotation.y, g.tilt * flip);   /* always square to the camera */ g.pivot.scale.set(flip * (1 - br), 1 + br, 1); g.pivot.position.y = bob;
    return bob;
  }
  function pose(F, mood, t, dt, ph) { return poseCut(F, F.userData.rig, mood, t, dt, ph); }
  const boy = boyFig(), guide = guideFig();   /* painted (GAMES-SKY-4) */
  scene.add(boy); scene.add(guide);
  /* SKY-M4 look: on a phone Reb Ezra stands closer behind the boy, so he stays on the screen */
  const gOff = () => camera.aspect < 0.8 ? 1.25 : 2.6;
  let boyX = -1.6, guideX = -1.6 - gOff(), cartX = -0.9, walk = null, cheer = 0, talk = 0, shiver = 0, oops = 0, shrug = 0, waiting = false, hop = 0;

  /* ---------- a new gap. Its width comes from a range, never from the answer; for a whole the card shows (7 + ? = 10, 11 − 8, 24 ÷ 6)
     the plank size is the whole's, so the part he knows already lies there as a stub ---------- */
  const crystal = new THREE.Group(), crysCalm = cellPanel(CRYS, 2, 0, 0.9 / 417, 512, 512, 48), crysShine = cellPanel(CRYS, 2, 1, 0.9 / 417, 512, 512, 48);
  crysShine.visible = false; crystal.add(crysCalm); crystal.add(crysShine); crystal.visible = false; scene.add(crystal);
  const crysFade = o => [crysCalm, crysShine].forEach(p => { p.material.opacity = o; });
  function newGap(it, kind) {
    const a = it.a, b = it.b, op = it.op, r = Math.random;
    const w = (kind === 'spire' ? 4.2 + r() * 1.6 : 5.2 + r() * 2.6) * (camera.aspect < 0.8 ? 0.72 : 1);   /* a phone gets shorter gaps, so the builder and his beam fill the screen (review 2) */
    const whole = op === '+?' ? b : op === '-' ? a : op === '÷' ? a : null, stub = op === '+?' ? a : op === '-' ? b : 0;
    dash.plan = null;   /* review sky-dash-rev1: a plan never carries to a crossing it was not made for */
    gap = { w, it, whole, stub, u: whole ? w / whole : 0, x0: edge, kind, beam: null, stubG: null };
    if (far) road.remove(far);
    far = kind === 'spire' ? spire(Math.floor(r() * 1e6)) : island(kind === 'market' ? 13 : 8 + r() * 3, 4.4, Math.floor(r() * 1e6));
    farX = edge + w + far.userData.len / 2; far.position.set(farX + 4, -1.5, 0); road.add(far); slideT = 0;
    if (kind === 'market') market(far); else if (kind !== 'spire') { islN++; landmark(far, SETTINGS[islN % SETTINGS.length]); }
    if (stub > 0 && gap.u) { gap.stubG = beamOf(stub, () => BLUE, gap.u); gap.stubG.position.set(edge, 0, 0); road.add(gap.stubG); }
    crystal.visible = !!wantCrystal; crystal.position.set(edge + w / 2, 1.5, 0.2); crystal.userData = { k: 0, s0: crystal.userData.s0 || crystal.scale.x }; crystal.scale.setScalar(crystal.userData.s0); crysFade(1); crysShine.visible = false; crysCalm.visible = true;
    mist.position.set(edge + w / 2, -5.6, 0.5); buildSafety(edge, w);
    return gap;
  }
  let wantCrystal = false, slideT = 1;
  /* the market island at the end of the Great Gap: the stalls, the lamps and the waterfall */
  const lamps = [];
  function market(isl) {
    const len = isl.userData.len;
    const h1 = housePanel(3.1, 0); h1.position.set(-3.2, 0, -1.3); isl.add(h1);
    const h2 = shulPanel(3.0); h2.position.set(3.6, 0, -1.4); isl.add(h2);   /* the market's shul: its windows light in the finale */
    [[-0.6, GOLD], [1.6, BLUE]].forEach(([x, c]) => { const aw = mesh(new THREE.BoxGeometry(1.7, 0.08, 0.9), plankMat(c)); aw.position.set(x, 1.45, -0.6); aw.rotation.x = 0.25; isl.add(aw);
      [-0.75, 0.75].forEach(dx => { const p = mesh(new THREE.BoxGeometry(0.08, 1.45, 0.08), planks); p.position.set(x + dx, 0.72, -0.25); isl.add(p); });
      const tb = mesh(new THREE.BoxGeometry(1.5, 0.12, 0.6), planks); tb.position.set(x, 0.78, -0.5); isl.add(tb); });
    lamps.length = 0;
    for (let i = 0; i < 8; i++) { const l = lampPanel(1.45, false); l.position.set(-len / 2 + 1 + i * (len - 2) / 7, 0, 1.4); isl.add(l);
      const glow = sprite('/pics/game-tex-goldstone.webp', 0.01, 0.01); glow.material = glowMat.clone(); glow.position.set(0, 1.25, 0); glow.scale.set(1.6, 1.6, 1); glow.visible = false; glow.userData.post = l; l.add(glow); lamps.push(glow); }
    const fm = new THREE.MeshBasicMaterial({ map: tex('/pics/game-falls-2.webp', 1, 5), transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.95 });
    const fw = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 30), fm); fw.position.set(len * 0.25, -15, 2.25); isl.add(fw); falls = fm.map;
  }
  let falls = null;

  /* soft light: the glow of a lamp, a crystal, a missing piece */
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 31);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffc860, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  /* mist in the gorge, below the beam's line */
  const mist = new THREE.Group(); scene.add(mist);
  for (let i = 0; i < 5; i++) { const m = sprite('/pics/ycb-cloud-' + (1 + i % 4) + '.webp', 6 + i, 3.6 + i * 0.5, { opacity: 0.7, fog: true }); m.position.set((i - 2) * 2.4, -i * 0.6, -1 - i * 0.4); mist.add(m); nearMats.push(m.material); }

  /* ---------- the beam: planks of one size, in groups and colours ---------- */
  const plankG = new THREE.BoxGeometry(1, 0.32, 1.5), edgeG = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 0.32, 1.5));
  const pm = { [BLUE]: plankMat(BLUE), [GOLD]: plankMat(GOLD), [RED]: plankMat(RED), [WOOD]: plankMat(WOOD) };
  let goldBeams = false;
  /* n planks of size u; colour(j) for each; returns a group whose x runs 0..n*u; planks hidden (count shows them) */
  function beamOf(n, colour, u, hidden) {
    const g = new THREE.Group(), gap01 = u > 0.12 ? 0.1 : u > 0.06 ? 0.05 : 0;
    for (let j = 0; j < n; j++) { const c = colour(j), m = mesh(plankG, goldBeams && c !== RED ? pm[c].clone() : pm[c]); if (goldBeams && c !== RED) { m.material.metalness = 0.5; m.material.roughness = 0.3; }
      m.scale.x = Math.max(0.02, u * (1 - gap01)); m.position.x = (j + 0.5) * u; m.visible = !hidden; m.userData.plank = true;
      if (u > 0.12) { m.rotation.y = (Math.random() - 0.5) * 0.06; m.position.y = (Math.random() - 0.5) * 0.03; m.scale.z = 0.94 + Math.random() * 0.1; } g.add(m); }
    g.userData.n = n; g.userData.u = u; return g;
  }
  /* the colour of plank j of what he typed (v), knowing THE JUDGE's answer (r) */
  function colourer(it, v, r) {
    const a = it.a, b = it.b, op = it.op;
    if (op === '+') return j => j >= r ? RED : j < a ? BLUE : GOLD;
    if (op === '+?' || op === '-') return j => j >= r ? RED : GOLD;
    if (op === '×') return j => j >= r ? RED : (Math.floor(j / Math.max(1, b)) % 2 ? BLUE : GOLD);
    if (op === '÷') return j => j >= a ? RED : (Math.floor(j / Math.max(1, b)) % 2 ? BLUE : GOLD);
    return () => GOLD;
  }
  /* a hollow: the missing planks, see-through with a glowing orange rim */
  const hollow = new THREE.Group(); scene.add(hollow);
  function showHollow(x0, n, u, colour) {
    while (hollow.children.length) hollow.remove(hollow.children[0]);
    for (let j = 0; j < Math.min(n, 120); j++) { const m = new THREE.MeshStandardMaterial({ color: colour(j), transparent: true, opacity: 0.28, depthWrite: false, emissive: colour(j), emissiveIntensity: 0.5 });
      const p = new THREE.Mesh(plankG, m); p.scale.x = u * 0.9; p.position.set(x0 + (j + 0.5) * u, 0, 0); hollow.add(p);
      if (n <= 40) { const e = new THREE.LineSegments(edgeG, new THREE.LineBasicMaterial({ color: 0xff8a2a })); e.scale.x = u * 0.9; e.position.copy(p.position); hollow.add(e); } }
    const gs = new THREE.Sprite(glowMat.clone()); gs.material.color.set(0xff7a3a); gs.scale.set(n * u + 1.6, 2, 1); gs.position.set(x0 + n * u / 2, 0.1, 0.9); hollow.add(gs); hollow.userData.t = 0;
  }
  /* the red frame round the extra planks of a long beam */
  function showExtra(x0, n, u) { while (hollow.children.length) hollow.remove(hollow.children[0]);
    const gs = new THREE.Sprite(glowMat.clone()); gs.material.color.set(0xff3a2a); gs.scale.set(n * u + 1.4, 1.8, 1); gs.position.set(x0 + n * u / 2, 0.1, 0.9); hollow.add(gs); hollow.userData.t = 0; }
  /* the right length, after a miss (HoS 2026-12-16, rule 15): the whole right beam as a glowing gold outline in the card's colours,
     so he sees what was missing or extra (gold outline = look here; red stays for wrong: MISTAKES 59) */
  function showRight(x0, n, u, colour) {
    while (hollow.children.length) hollow.remove(hollow.children[0]);
    /* SKY-R15 review: plank by plank, strong enough to count against a bright sky (after a long miss there is no dark net behind it) */
    for (let j = 0; j < Math.min(n, 120); j++) { const m = new THREE.MeshStandardMaterial({ color: colour(j), transparent: true, opacity: 0.6, depthWrite: false, emissive: colour(j), emissiveIntensity: 0.45 });
      const p = new THREE.Mesh(plankG, m); p.userData.o = 0.62; p.scale.x = u * 0.84; p.position.set(x0 + (j + 0.5) * u, 0, 0); hollow.add(p);
      if (n <= 60) [0.84, 0.9].forEach(k => { const e = new THREE.LineSegments(edgeG, new THREE.LineBasicMaterial({ color: k < 0.88 ? 0xffd24a : 0x7a4a00 })); e.scale.set(u * k, k / 0.84, k / 0.84); e.position.copy(p.position); hollow.add(e); }); }
    const gs = new THREE.Sprite(glowMat.clone()); gs.material.color.set(0xffc860); gs.userData.o = 0.4; gs.scale.set(n * u + 1.2, 1.4, 1); gs.position.set(x0 + n * u / 2, 0.1, -0.6); hollow.add(gs); hollow.userData.t = 0;
  }
  /* the safety net under every gap and the rope ladder up the near cliff (HoS 2026-12-16, rule 15: "the people can fall off the bridge ...
     and then have to climb back up"): a short beam gives way, he drops into the net, bounces, dusts off and climbs back. Never hurt. */
  const NET_Y = -2.6, safety = new THREE.Group(); scene.add(safety); let net = null, netS = 0, netOn = false;   /* HoS 2026-12-17: the little net hanging under every gap looked silly: it stays folded away and snaps open only to catch him */
  safety.visible = false;
  function netAt(x) { if (!net) return NET_Y; const u = (x - net.x0) / net.len; return NET_Y - (u <= 0 || u >= 1 ? 0 : (0.3 + net.amp) * Math.sin(Math.PI * u)); }
  function buildSafety(x0, len) {
    while (safety.children.length) { const c = safety.children[0]; safety.remove(c); if (c.geometry && c.geometry !== rungG && c.geometry !== tieG) c.geometry.dispose(); }
    net = { x0: x0 + 0.05, len: Math.max(0.5, len - 0.1), amp: 0, amp0: 0, k: 9, ropes: [], cross: [] };
    for (let z = -0.9; z <= 1.36; z += 0.45) net.ropes.push(ropeAlong(safety, net.x0, net.len, NET_Y, z, 0.028, ropeBind));
    for (let x = net.x0 + 0.4; x < net.x0 + net.len - 0.2; x += 0.45) { const c = mesh(rungG, ropeBind, false); c.scale.set(0.45, 2.3 / 0.55, 0.45); c.rotation.x = Math.PI / 2; c.position.set(x, NET_Y, 0.23); safety.add(c); net.cross.push(c); }
    [net.x0, net.x0 + net.len].forEach(x => [-0.9, 1.35].forEach(z => { const t = mesh(tieG, ropeBind, false); t.position.set(x, NET_Y / 2, z); safety.add(t); }));
    /* the ladder: two ropes and wooden rungs down the near cliff */
    [-0.05, 0.5].forEach(z => { const r = mesh(tieG, ropeBind, false); r.scale.y = 1.1; r.position.set(x0 + 0.14, NET_Y / 2 - 0.15, z); safety.add(r); });
    for (let y = -0.25; y > NET_Y; y -= 0.32) { const g = mesh(rungG, planks, false); g.rotation.x = Math.PI / 2; g.position.set(x0 + 0.14, y, 0.22); safety.add(g); }
    stepNet(0);
  }
  const rungG = new THREE.CylinderGeometry(0.04, 0.04, 0.55, 6), tieG = new THREE.CylinderGeometry(0.03, 0.03, -NET_Y, 5);
  function stepNet(dt) { if (!net) return; if (net.k > 3 && dt) return; net.k += dt; net.amp = net.amp0 * Math.exp(-3 * net.k) * Math.cos(13 * net.k);
    net.ropes.forEach(r => { const a = r.geo.attributes.position; for (let i = 0; i < a.count; i++) a.array[i * 3 + 1] = netAt(r.base[i * 3]) + (r.base[i * 3 + 1] - NET_Y); a.needsUpdate = true; });
    net.cross.forEach(c => c.position.y = netAt(c.position.x)); }
  let drop = null, tip = null, drops = 0, tips = 0;
  /* a short beam: he walks out to its end, it creaks and gives way, he drops into the net, bounces, walks to the ladder and climbs home */
  function startDrop(J) {
    const end = J.x0 + J.n * J.u, xb = Math.max(edge + 0.25, end - 0.3);
    drop = { J, ph: 'out', k: 0, xa: boyX, xb, x: boyX, y: deckY(boyX), dur: Math.max(0.6, (xb - boyX) / 3.4), mood: 'walk', face: Math.PI / 2, vy: 0 };
    oops = 0; shrug = 0; drops++; shot('react'); SND.step(); }
  function stepDrop(raw) {
    const D = drop, J = D.J; D.k += raw; const go = ph => { D.ph = ph; D.k = 0; };
    if (D.ph === 'out') { const e = ease(Math.min(1, D.k / D.dur)); D.x = D.xa + (D.xb - D.xa) * e; D.y = 0; D.mood = 'walk'; D.face = Math.PI / 2; if (D.k >= D.dur) { go('creak'); SND.creak(); } }
    else if (D.ph === 'creak') { D.mood = 'oops'; D.face = 0.4; J.g.rotation.z = -D.k * 0.12 + Math.sin(D.k * 46) * 0.015; D.y = Math.min(0, (D.x - J.x0) * Math.sin(J.g.rotation.z));
      if (D.k > 0.15 && !netOn) { netOn = true; SND.creak(); }
      if (D.k >= 0.5) { go('fall'); fallJob = { g: J.g, k: 0.25 }; SND.fall(); shake = 0.25; D.vy = 2.2; J.onFall && J.onFall('short'); } }
    else if (D.ph === 'fall') { D.vy -= 15 * raw; D.y += D.vy * raw; D.x += 0.5 * raw; D.mood = 'oops';
      const ny = netAt(D.x); if (D.y <= ny) { D.y = ny; net.k = 0; net.amp0 = 0.6; go('bounce'); SND.boing(); emit(DU, D.x, ny, 0.3, 14, 2, 1);
        showRight(J.x0, Math.round(J.need / J.u), J.u, j => J.colour(j) === RED ? GOLD : J.colour(j)); } }
    else if (D.ph === 'bounce') { D.y = netAt(D.x) + Math.max(0, Math.sin(D.k * 10)) * 0.45 * Math.exp(-D.k * 3.5); D.mood = D.k < 0.55 ? 'oops' : 'shrug'; D.face = 0.4;
      if (D.k >= 1.05) { go('net'); D.xn = D.x; D.xl = edge + 0.42; D.dn = Math.max(0.35, (D.xn - D.xl) / 3); } }
    else if (D.ph === 'net') { const e = ease(Math.min(1, D.k / D.dn)); D.x = D.xn + (D.xl - D.xn) * e; D.y = netAt(D.x); D.mood = 'walk'; D.face = -Math.PI / 2; if (D.k >= D.dn) go('climb'); }
    else if (D.ph === 'climb') { const e = Math.min(1, D.k / 1.25), y0 = netAt(D.xl); D.x = D.xl; D.y = y0 + (0.02 - y0) * e; D.mood = 'climb'; D.face = -Math.PI / 2; if (D.k >= 1.25) { go('home'); talk = 1.2; } }
    else if (D.ph === 'home') { const e = ease(Math.min(1, D.k / 0.6)); D.x = D.xl + (D.xa - D.xl) * e; D.y = deckY(D.x); D.mood = D.k < 0.6 ? 'walk' : 'shrug'; D.face = D.k < 0.6 ? -Math.PI / 2 : 0.45;
      if (D.k >= 1.1) { drop = null; netOn = false; shrug = 0.6; shot('gap'); J.onDone('short'); } }
  }
  /* a long beam: it sticks out past the far rim with its extra planks red, teeters on the rim, and slides off into the cloud */
  function startTip(J) { tip = { J, k: 0, rim: J.x0 + J.need, vy: 0 }; tips++; shrug = 3; shot('rim'); J.onFall && J.onFall('long'); }
  function stepTip(raw) {
    const T = tip, J = T.J, g = J.g; T.k += raw;
    if (T.k < 1.7) { const th = -(0.07 + 0.09 * Math.sin(T.k * 7)) * Math.min(1, T.k * 2.5), d = J.x0 - T.rim;   /* the heavy far end dips, the near end lifts off the cart */
      g.rotation.z = th; g.position.x = T.rim + Math.cos(th) * d; g.position.y = Math.sin(th) * d; if ((T.k > 0.2 && T.k - raw <= 0.2) || (T.k > 1.1 && T.k - raw <= 1.1)) SND.creak(); }
    else { if (!T.gone) { T.gone = true; while (hollow.children.length) hollow.remove(hollow.children[0]); SND.fall(); shake = 0.2; }
      T.vy -= 16 * raw; g.position.y += T.vy * raw; g.position.x -= 0.6 * raw; g.rotation.z += raw * 0.5;
      if (T.k > 2.1 && !T.shown) { T.shown = true; showRight(J.x0, Math.round(J.need / J.u), J.u, j => J.colour(j) === RED ? GOLD : J.colour(j)); }
      if (T.k > 3.0) { road.remove(g); if (gap && gap.beam === g) gap.beam = null; tip = null; shot('gap'); J.onDone('long'); } }
  }
  const bridges = [];   /* beams laid: rails and lamps follow the gear */
  /* a laid span hangs like a real rope bridge: it drops in, sags, bounces and settles; the boy, the guide and the cart walk on the curve */
  const spans = [], ropeBind = new THREE.MeshStandardMaterial({ color: 0xffffff, map: T('rope', 1, 1), roughness: 1 });
  function sagAt(sp, x) { const u = (x - sp.x0) / sp.len; return u <= 0 || u >= 1 ? 0 : -sp.amp * Math.sin(Math.PI * u); }
  function deckY(x) { for (let i = spans.length - 1; i >= 0; i--) { const sp = spans[i]; if (x > sp.x0 && x < sp.x0 + sp.len) return sagAt(sp, x); } return 0; }
  function ropeAlong(parent, x0, len, y, z, r, m) { const pts = []; for (let i = 0; i <= 24; i++) pts.push(new THREE.Vector3(x0 + len * i / 24, y, z));
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, r, 5, false), o = new THREE.Mesh(geo, m); o.castShadow = false; parent.add(o);
    return { o, geo, base: Float32Array.from(geo.attributes.position.array) }; }
  function hang(groups, x0, len) {
    const sp = { x0, len, S: Math.min(0.36, 0.045 * len + 0.04), amp: 0, k: 0, items: [], ropes: [], own: [] };
    groups.forEach(g => g && g.children.forEach(c => { if (c.isMesh || c.isGroup || c.isSprite) sp.items.push({ o: c, bx: g.position.x + c.position.x, by: c.position.y, plank: !!c.userData.plank }); }));
    [-0.8, 0.8].forEach(z => { sp.ropes.push(ropeAlong(road, x0, len, 0.13, z, 0.045, ropeBind));
      [x0 - 0.15, x0 + len + 0.15].forEach(x => { const p = mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.7, 8), planks); p.position.set(x, 0.2, z); road.add(p); sp.own.push(p); sp.items.push({ o: p, bx: x, by: 0.2, post: true }); }); });
    sp.ropes.forEach(r => sp.own.push(r.o));
    spans.push(sp); while (spans.length > 8) { const o = spans.shift(); o.own.forEach(m => { road.remove(m); if (m.geometry) m.geometry.dispose(); }); } return sp; }
  function stepSpans(dt) {
    spans.forEach(sp => { const on = boyX > sp.x0 && boyX < sp.x0 + sp.len; if (sp.k > 2.6 && !on && sp.still && !sp.falling) return;
      if (sp.creak && walk && on) {   /* G-SKY: the old bridge gives way plank by plank BEHIND him (never under him); he always makes it */
        const back = sp.items.find(it => it.plank && !it.fall && it.bx < boyX - 0.75);
        if (back) { back.fall = { vy: 0.6, spin: (Math.random() - 0.5) * 5 }; sp.falling = (sp.falling || 0) + 1; if (Math.random() < 0.5) SND.creak(); } }
      sp.k += dt; sp.amp = sp.S * (1 - Math.exp(-3.2 * sp.k) * Math.cos(15 * sp.k)) + (on && walk ? 0.05 * Math.sin(Math.PI * (boyX - sp.x0) / sp.len) : 0);
      sp.still = sp.k > 2.6 && !on;
      sp.items.forEach(it => { if (it.post) return;
        if (it.fall) { if (!it.o.visible) return; it.fall.vy -= 16 * dt; it.o.position.y += it.fall.vy * dt; it.o.rotation.z += it.fall.spin * dt; if (it.o.position.y < -26) { it.o.visible = false; sp.falling--; } return; }
        it.o.position.y = it.by + sagAt(sp, it.bx); if (it.plank) it.o.rotation.z = -sp.amp * Math.PI / sp.len * Math.cos(Math.PI * (it.bx - sp.x0) / sp.len); });
      sp.ropes.forEach(r => { const a = r.geo.attributes.position; for (let i = 0; i < a.count; i++) a.array[i * 3 + 1] = r.base[i * 3 + 1] + sagAt(sp, r.base[i * 3]); a.needsUpdate = true; }); }); }
  let hitStop = 0, shake = 0;

  /* ---------- building: the count, then land, tip and fall, or stick out ---------- */
  let job = null, countSpeed = 1, ticker = null;
  /* ZOOM AND TRICKS (HoS 2026-12-18: "if you know the answer, you can zoom through ... do flips and tricks"): a quick right answer
     counts the planks and walks him over faster, and he does a trick on the way, never the same one twice in a row */
  let zoom = false, paused = false, trick = null, lastTrick = -1, combo = 0, onTrickF = null, trailT = 0;
  const TRICKS = [{ n: 'Spin!', y: 1, hi: 0.7 }, { n: 'Flip!', z: 1, hi: 1.1 }, { n: 'Cartwheel!', z: -1, hi: 0.5 }, { n: 'Twist!', tw: 1, hi: 0.9 }, { n: 'High jump!', hi: 1.8, tuck: 1 }];
  const BIG = { n: 'Double flip!', z: 2, hi: 1.9 };
  function startTrick() { combo++; let T;
    if (combo % 4 === 0) T = BIG; else { let i; do i = Math.floor(Math.random() * TRICKS.length); while (i === lastTrick); lastTrick = i; T = TRICKS[i]; }
    trick = { T, k: 0 }; hop = 0; onTrickF && onTrickF(T.n); }
  const qT = new THREE.Quaternion(), vT = new THREE.Vector3(), zAx = new THREE.Vector3(0, 0, 1), yAx = new THREE.Vector3(0, 1, 0);
  /* v: what he typed; r: THE JUDGE's answer; onDone(kind) kind = 'land' | 'short' | 'long' */
  /* look = true: the friend's beam in "Check the beam" (3G re-review): laid across the gap so the boy sees it reach, fall short or stick out; it never falls and is not a bridge */
  function build(v, r, onDone, look, onFall) {
    if (!gap) return;   /* no gap open (a road just reset): nothing to build on */
    if (walk) { walk.then = () => build(v, r, onDone, look, onFall); return; }   /* he answered while still walking over: the beam goes out once he is at the edge */
    let it = gap.it; const w = gap.w; v = Math.max(0, Math.floor(Number(v) || 0)); r = Number(r);
    const same = v === r, U = it.unit || 1;
    if (U > 1) {   /* times tens: a plank is a ten, so 3 × 40 is 12 planks in 3 groups of 4 */
      v = v < r ? Math.floor(v / U) : Math.ceil(v / U); r = r / U;   /* short stays short, long stays long */ it = Object.assign({}, it, it.a % U === 0 && it.a >= U ? { a: it.a / U } : { b: it.b / U }); }
    if (gap.beam) { road.remove(gap.beam); gap.beam = null; }
    while (hollow.children.length) hollow.remove(hollow.children[0]);
    if (look && r === 0 && !gap.whole) return onDone('skip');
    if (r === 0 && !gap.whole) {   /* a zero answer: no planks at all; the far island glides in to meet his */
      gap.zero = true; job = { kind: 'zero', k: 0, v, onDone }; return; }
    let u, x0 = gap.x0, n = v, start = 0;
    if (gap.whole) { u = gap.u; start = gap.stub; x0 = gap.x0 + start * u; }   /* a stub lies there already: his planks go on from it */
    else u = w / r;
    const plain = it.op === '÷' ? Math.min(n * it.b, Math.ceil((w * 2.2) / u)) : Math.min(n, Math.ceil((w * 2.2) / u) - start);
    const colour = colourer(it, v, it.op === '÷' ? r : r), cf = it.op === '÷' ? colour : (j => colour(j)), shown = Math.max(0, plain);
    const g = beamOf(shown, it.op === '÷' ? cf : (j => cf(j)), u, true); g.position.set(x0, 0, 0); road.add(g); gap.beam = g;
    const right = it.op === '÷' ? Number(r) * it.b : (gap.whole ? gap.whole - start : r), len = shown * u, need = gap.whole ? (gap.whole - start) * u : w;
    const res = Math.abs(len - need) < 1e-6 && same ? 'land' : len < need - 1e-6 ? 'short' : same ? 'land' : 'long';
    const dur = Math.min(1.05, 0.06 * shown + 0.15) / countSpeed / (zoom ? 1.7 : 1);
    job = { kind: 'count', g, n: shown, k: 0, dur, res, onDone, onFall, u, x0, right, need, colour: cf, v, look: !!look };
    tick(true);
  }
  /* after a miss, the right beam: laid quickly with its true colours */
  function fix(r, onDone) {
    if (!gap) return;
    const it = gap.it; while (hollow.children.length) hollow.remove(hollow.children[0]);
    if (gap.beam) { road.remove(gap.beam); gap.beam = null; }
    if (Number(r) === 0 && !gap.whole) { gap.zero = true; job = { kind: 'zero', k: 0, v: 0, onDone }; return; }
    const v = it.op === '÷' ? Number(r) : Number(r); build(v, r, onDone); job.dur *= 0.6;
  }
  function tick(first) { SND.tick(first ? 0 : (job ? job.shownN || 0 : 0)); }

  /* ---------- the storm: it creeps in from behind while a gap is open; right answers push it back ---------- */
  const storm = new THREE.Group(); scene.add(storm);
  /* the storm wall: painted cumulus darkened to slate, piled from the deck to high over his head; its front edge sits at storm.x */
  for (let i = 0; i < 14; i++) { const w = 10 + (i % 4) * 3, c = sprite('/pics/ycb-cloud-' + (1 + i % 4) + '.webp', w, w * 0.62, { color: i % 3 ? 0x3c4456 : 0x58617a, fog: false, opacity: 0.97 });
    c.position.set(-w * 0.18 - (i % 3) * 3, -2 + Math.floor(i / 3) * 2.4, -1.8 - (i % 2) * 2.5); storm.add(c); }
  const rainM = new THREE.LineBasicMaterial({ color: 0x9fb4cc, transparent: true, opacity: 0.5 });
  { const pts = []; const rr = rnd(9); for (let i = 0; i < 160; i++) { const x = -10 + rr() * 10, y = -7 + rr() * 12, z = -1 + rr() * 4; pts.push(x, y, z, x - 0.25, y - 1.1, z); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); const rain = new THREE.LineSegments(g, rainM); storm.add(rain); storm.userData.rain = rain; }
  let stormD = 8, stormOn = false, flashT = 0, gust = 0, nightOn = false, nightT = 0, boltT = 3;
  const flash = new THREE.PointLight(0xdfe8ff, 0, 60); scene.add(flash);

  /* ---------- particles: dust, gold sparkle, crystal light ---------- */
  function dotTex(rgb) { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); const g = x.createRadialGradient(16, 16, 0, 16, 16, 15); g.addColorStop(0, 'rgba(' + rgb + ',1)'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); }
  function pool(n, size, color, add) { const p = new Float32Array(n * 3), v = new Float32Array(n * 3), l = new Float32Array(n); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: dotTex(color), size, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); pts.frustumCulled = false; scene.add(pts); return { p, v, l, g, i: 0, n }; }
  const DU = pool(200, 0.5, '230,215,185'), GL = pool(160, 0.34, '255,214,90', true), CR = pool(80, 0.4, '150,230,255', true);
  function emit(P, x, y, z, k, sp, up) { for (let j = 0; j < k; j++) { const i = P.i++ % P.n; P.p[i * 3] = x + (Math.random() - 0.5) * 0.6; P.p[i * 3 + 1] = y; P.p[i * 3 + 2] = z + (Math.random() - 0.5) * 0.6;
    P.v[i * 3] = (Math.random() - 0.5) * sp; P.v[i * 3 + 1] = Math.random() * up; P.v[i * 3 + 2] = (Math.random() - 0.5) * sp; P.l[i] = 0.7 + Math.random() * 0.7; } }
  function stepPool(P, dt, grav) { for (let i = 0; i < P.n; i++) { if (P.l[i] <= 0) { P.p[i * 3 + 1] = -999; continue; } P.l[i] -= dt; P.v[i * 3 + 1] -= grav * dt; P.p[i * 3] += P.v[i * 3] * dt; P.p[i * 3 + 1] += P.v[i * 3 + 1] * dt; P.p[i * 3 + 2] += P.v[i * 3 + 2] * dt; } P.g.attributes.position.needsUpdate = true; }

  /* ---------- the eagle (gear) and the rainbow (the finale) ---------- */
  const eagle = new THREE.Group(), eagleF = [[EAG1, 0], [EAG1, 1], [EAG2, 0], [EAG2, 1]].map(([f, i]) => { const p = cellPanel(f, 2, i, 1.9 / 420, 512, 512, 0); p.position.y = -1.9 * 256 / 420 + 0.0; p.visible = false; eagle.add(p); return p; });
  eagleF[1].visible = true; eagle.visible = false; scene.add(eagle);
  const perch = { on: false, k: 0 }; let eagleGear = false;
  const rainbow = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
    ['#ff5a4a', '#ff9a3a', '#ffe04a', '#5ad06a', '#4aa0ff', '#7a5aff'].forEach((col, i) => g.addColorStop(i / 5, col)); x.fillStyle = g; x.fillRect(0, 0, 8, 128);
    const m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const r = new THREE.Mesh(new THREE.RingGeometry(14, 16.5, 64, 1, 0, Math.PI), m);
    const uv = r.geometry.attributes.uv, pos = r.geometry.attributes.position; for (let i = 0; i < uv.count; i++) { const d = Math.hypot(pos.getX(i), pos.getY(i)); uv.setXY(i, 0.5, (d - 14) / 2.5); }
    scene.add(r); return r; })();
  /* villagers who cross his road at the end: Reb Ezra leads, families follow */
  const walkers = [];

  /* ---------- the camera: the gap always in the open band between the card and the keypad ---------- */
  const cam = { pos: new THREE.Vector3(0, 4, 18), look: new THREE.Vector3(0, 0, 0), tp: new THREE.Vector3(0, 4, 18), tl: new THREE.Vector3(0, 0, 0) };
  let shotKind = 'title', band = 0.5;
  function frame(cx, width, up) {   /* fit `width` around cx; up = how far below the middle of the screen the deck sits (-0.5..0.5) */
    const vf = camera.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect), d = (width / 2) / Math.tan(hf / 2) + 2;
    const lift = Math.tan(vf / 2) * d * up * 2;
    cam.tp.set(cx, 3.2 + d * 0.16, d); cam.tl.set(cx, lift + 0.2, 0); }
  function shot(kind) {
    shotKind = kind; const tall = camera.aspect < 0.8;
    if (kind === 'title') { cam.tp.set(-12, 6, 22); cam.tl.set(4, 0.5, -6); }
    else if (kind === 'gap' && gap) frame(gap.x0 + gap.w / 2 - (tall ? 1.1 : 0.8), tall ? gap.w * 0.85 + 2.2 : gap.w + 11, band - 0.5);   /* G-SKY 3 (sky-dash-rev1 feel 3): a phone frames the gap tighter, so the boy and his crystals are about a quarter bigger */
    else if (kind === 'cross') frame(boyX + (tall ? 2.4 : 3), tall ? 8 : 16, band - 0.5);
    else if (kind === 'react' && gap) { const cx = gap.x0 + Math.min(gap.w * 0.45, 3) - (tall ? 0.2 : 0); frame(cx, tall ? 6.4 : 10, 0); cam.tp.y = 1.1 + cam.tp.z * 0.06; cam.tl.y = tall ? -1.0 : -0.8; }
    else if (kind === 'rim' && gap) { frame(gap.x0 + gap.w * 0.7, tall ? 7.5 : 12, 0); cam.tp.y = 1.4 + cam.tp.z * 0.06; cam.tl.y = tall ? -0.6 : -0.3; }
    else if (kind === 'wide') frame(edge + 4, tall ? 22 : 34, 0.05);
    else if (kind === 'finale') { const mk = far || islands[islands.length - 1]; if (!mk) return;   /* he has landed by now, so the market is the last island, not `far` (the finale shot never ran before 2026-12-17) */
      if (tall) { frame(boyX - 4, 7, 0); cam.tp.y = 2.4 + cam.tp.z * 0.08; cam.tl.y = 1.2; }   /* a phone: close on him and the villagers coming to cheer */
      else { cam.tp.set(mk.position.x - 4, 7, 24); cam.tl.set(mk.position.x + 1, 2.5, 0); } }
  }
  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = camera.aspect < 0.8 ? 58 : 40; camera.updateProjectionMatrix(); shot(shotKind); }
  addEventListener('resize', resize);

  /* ---------- sounds of the world (made in code; the game may also play recorded ones) ---------- */
  const SND = { tick() {}, thunk() {}, fall() {}, thunder() {}, chime() {}, step() {}, creak() {}, boing() {} };

  /* ---------- the loop ---------- */
  let t = 0, last = performance.now(), slowT = 0, dusk = 0, duskT = 0, darkT = 0;
  function cross(onDone, early) {   /* he walks over his beam to the far side, by the edge where the next gap opens (his cart rolls after him) */
    const fx = far ? farX : edge, fl = far ? far.userData.len : 0, kind = gap && gap.kind;
    const x1 = !far ? edge : kind === 'spire' ? fx - 0.2 : kind === 'market' ? fx - fl / 2 + 3 : fx + fl / 2 - 2.4;
    walk = { k: 0, x0: boyX, x1, onDone, early: !!early && !creakNext, g0: guideX, z: zoom, creak: creakNext };   /* the creaking bridge: the next fact waits until he has landed, so he sees it */ shot('cross');
    if (creakNext && spans.length) { spans[spans.length - 1].creak = true; shake = calm() ? 0 : 0.2; SND.creak(); }
    if (!walk.creak && kind !== 'market') dashLay(boyX, x1); else { dash.plan = null; dash.items.forEach(o => { o.g.visible = false; }); dash.items = []; }
    walk.dash = dash.items.length > 0;
    creakNext = false; if (zoom && !walk.creak && !walk.dash) startTrick(); else if (!zoom) combo = 0; }
  /* G-SKY (MONDAY section 2, danger with a safe way out): the next crossing is an old creaking bridge. He runs, the planks drop
     into the cloud behind him, and he leaps the last stretch onto the island. Only ever after a right beam: the answer is his way out. */
  let creakNext = false, leapT = 0;
  /* G-SKY 2 (MONDAY "GAME LOOP FIRST": he moves himself, no tap and then autopilot): THE SKY DASH. Every crossing is his to run.
     Space, the up arrow or a tap on the sky: he jumps. Holding the right arrow (or a finger on the sky): he sprints; the left arrow slows him.
     HIS ANSWER LAYS OUT THE RUN (the skill is the advantage): a quick first-try right beam carries 3 crystals in a gold arc, a first-try
     right 2, a beam he had to fix none. On some crossings the wind rolls a stone at him: jump it (Hup!) or it bumps him (a comic stumble,
     nothing lost). On a zoom crossing his jump IS the trick. Nothing here runs while he thinks: the dash is only between facts, and doing
     nothing still walks him over (never blocks). */
  const dash = { items: [], jy: 0, jv: 0, sprint: 0, plan: null, pairs2: true, jumps: 0, caught: 0, cleared: 0, bumps: 0, runs: 0, offered: 0, heat: 0, pairs: 0 };
  /* G-SKY 3 (sky-dash-rev1 suspense 3): the stones answer his jumping. Each stone he clears heats the wind (heat 0-3): the next stone rolls
     faster, and at full heat (and every other stone at heat 2) two stones roll at him together (one big jump clears both). A bump cools it by one. Only between facts, never
     while he thinks, nothing lost; Calm keeps one slow stone. */
  let stumble = 0, onDashF = null;
  const dashCry = [0, 1, 2].map(() => { const g = new THREE.Group(); g.add(cellPanel(CRYS, 2, 1, 0.95 / 417, 512, 512, 48)); g.visible = false; scene.add(g); return g; });
  const dashRock = new THREE.Group(), dashRockIn = rockPanel(0.8, 1); dashRockIn.position.y = -0.33; dashRock.add(dashRockIn); dashRock.visible = false; scene.add(dashRock);
  const dashRock2 = new THREE.Group(), dashRockIn2 = rockPanel(0.7, 2); dashRockIn2.position.y = -0.3; dashRock2.add(dashRockIn2); dashRock2.visible = false; scene.add(dashRock2);
  function dashLay(x0, x1) {   /* lay the plan out along his path: everything sits in the first 55% of the walk, so it is done before the next fact comes */
    dash.items.forEach(o => { o.g.visible = false; }); dash.items = []; const P = dash.plan; dash.plan = null; if (!P) return;
    const L = x1 - x0; if (L < 5) return; dash.runs++;
    const n = Math.min(3, P.crystals || 0), mid = x0 + L * 0.33, sp = 1.3;   /* review sky-dash-rev1: a fixed 1.3 m apart, so short bridges still make a real arc */
    Array.from({ length: n }, (_, i) => mid + (i - (n - 1) / 2) * sp).forEach((x, i) => { const g = dashCry[i], h = n === 3 && i === 1 ? 2.4 : 2.0; g.position.set(x, deckY(x) + h, 0.25); g.visible = true; g.scale.setScalar(1); dash.items.push({ kind: 'cry', g, x, h, k: 0 }); dash.offered++; });
    if (P.rock) { const x = x0 + L * (n ? 0.62 : 0.45); dashRock.position.set(x, deckY(x) + 0.33, 0.3); dashRock.rotation.z = 0; dashRock.visible = true; dash.items.push({ kind: 'rock', g: dashRock, x, vx: 0, vy: 0, k: 0, go: false });
      if (!calm() && dash.pairs2 && (dash.heat >= 3 || (dash.heat === 2 && dash.runs % 2)) && x + 1.1 < x1 - 0.5) { const x2 = x + 1.1; dashRock2.position.set(x2, deckY(x2) + 0.3, 0.3); dashRock2.rotation.z = 0; dashRock2.visible = true; dash.pairs++; dash.items.push({ kind: 'rock', g: dashRock2, x: x2, vx: 0, vy: 0, k: 0, go: false, two: true }); } }
  }
  function dashJump() { if (!walk || drop) return false; if (dash.jy > 0.05) return false; dash.jv = calm() ? 5.4 : 6.4; dash.jumps++; SND.step();
    if (walk.z && !trick && !walk.tricked) { walk.tricked = true; startTrick(); } return true; }
  function stepDash(raw) {
    if (dash.jy > 0 || dash.jv > 0) { dash.jv -= 17 * raw; dash.jy = Math.max(0, dash.jy + dash.jv * raw); if (dash.jy === 0) { dash.jv = 0; emit(DU, boyX, 0.1, 0.4, 6, 1, 0.6); } }
    stumble = Math.max(0, stumble - raw);
    for (const o of dash.items) { if (o.done && o.kind === 'cry') { if (!o.g.visible) continue; o.k += raw * 2.2; o.g.position.lerp(vT.set(boyX, deckY(boyX) + 1.3, 0.4), Math.min(1, raw * 9)); o.g.scale.setScalar(Math.max(0.05, 1 - o.k)); if (o.k >= 1) o.g.visible = false; continue; }
      if (o.kind === 'cry') { if (o.miss) { o.k += raw; o.g.position.y += raw * 1.6; o.g.scale.setScalar(Math.max(0.05, 1 - o.k)); if (o.k > 1) { o.g.visible = false; o.done = true; } continue; }
        o.g.position.y = deckY(o.x) + o.h + Math.sin(t * 3 + o.x) * 0.08;
        const lift = boy.position.y - deckY(boyX);
        if (walk && Math.abs(boyX - o.x) < 0.85 && lift + 1.65 >= o.h) { o.done = true; dash.caught++; emit(CR, o.x, o.g.position.y, 0.3, 22, 2.6, 2.4); SND.chime(); onDashF && onDashF('catch'); }
        else if (!walk || boyX > o.x + 0.8) { o.miss = true; o.k = 0; onDashF && onDashF('pass'); }
        continue; }
      /* the stone: it starts rolling at him once he is on his way; a jump clears it, else it bumps him and flies off into the cloud */
      if (!o.go && walk && boyX > o.x - (calm() ? 5 : 6.5)) { o.go = true; o.vx = calm() ? -1.6 : -(2.6 + 0.35 * dash.heat); if (!o.two) { SND.creak(); onDashF && onDashF(dash.items.some(q => q.two) ? 'stone2' : 'stone'); } }
      if (o.go && !o.done) { o.x += o.vx * raw; o.g.position.x = o.x; o.g.position.y = deckY(o.x) + 0.33 + Math.abs(Math.sin(t * 9)) * 0.06; o.g.rotation.z -= o.vx * raw / 0.33;
        const lift = boy.position.y - deckY(boyX);
        if (Math.abs(boyX - o.x) < 0.5) { if (lift > 0.38) { o.done = 'clear'; dash.cleared++; o.vy = 1; SND.boing(); if (!o.two) { dash.heat = Math.min(3, dash.heat + 1); onDashF && onDashF(dash.items.some(q => q.two) ? 'clear2' : 'clear'); } }
          else { o.done = 'bump'; dash.bumps++; if (!o.two) dash.heat = Math.max(0, dash.heat - 1); o.vx = 4; o.vy = 5; oops = 0.9; stumble = 0.55; if (!calm()) shake = 0.25; SND.thunk(); emit(DU, o.x, 0.2, 0.4, 14, 2, 1.2); onDashF && onDashF('bump'); } } }
      else if (o.done) { o.vy -= 14 * raw; o.x += o.vx * raw * (o.done === 'clear' ? 1 : 1); o.g.position.x = o.x; o.g.position.y += o.vy * raw; o.g.rotation.z -= 6 * raw; if (o.g.position.y < -9) o.g.visible = false; }
      if (!walk && !o.done && o.go) { o.done = 'clear'; o.vy = 1; } }
    if (!walk && dash.items.length && dash.items.every(o => !o.g.visible)) dash.items = [];
  }
  function calm() { return !!(window.GKIT && GKIT.still && GKIT.still()) || calmNight; }
  function loop(now) {
    requestAnimationFrame(loop);
    const raw = Math.min((now - last) / 1000, 0.25), dt = Math.min(raw, 0.05); last = now;
    if (paused) { renderer.render(scene, camera); return; }   /* GAMES 2.0 Pause / Take a break: the world stands still, exactly where it was */
    if (hitStop > 0) { hitStop -= raw; renderer.render(scene, camera); return; }   /* the landing freezes for a beat: you feel it hit */
    t += dt; stepSpans(dt);
    /* the far landing slides out of the haze into place */
    if (far && slideT < 1) { slideT = Math.min(1, slideT + raw * 1.6); const e = ease(slideT); far.position.x = farX + 4 * (1 - e); far.position.y = -1.5 * (1 - e); }
    if (far && gust > 0 && slideT >= 1 && !(gap && gap.beam)) { far.position.y = Math.sin(t * 2.1) * 0.22; far.rotation.z = Math.sin(t * 1.4) * 0.02; }
    else if (far && slideT >= 1) { far.position.y *= 0.9; far.rotation.z *= 0.9; }
    /* the count: planks grow out of the cart one by one, with a rising tick */
    if (job && job.kind === 'count') {
      job.k += raw; const sh = Math.min(job.n, Math.floor(job.n * Math.min(1, job.k / job.dur)) + (job.k > 0 ? 1 : 0));
      if (sh !== job.shownN) { for (let j = job.shownN || 0; j < sh; j++) job.g.children[j].visible = true; job.shownN = sh; if (job.n <= 30 || sh % 3 === 0) SND.tick(sh / Math.max(1, job.n)); }
      if (job.k >= job.dur + 0.12) {
        const J = job; job = null;
        if (J.look) { if (J.res === 'short') {}   /* the friend's short beam just stops short: no glowing count of the missing planks, he still works the fact (2L review) */
          else if (J.res === 'long') showExtra(J.x0 + J.need, Math.round((J.n * J.u - J.need) / J.u), J.u); SND.thunk(); J.onDone(J.res); }
        else if (J.res === 'land') { SND.thunk(); emit(DU, gap.x0 + gap.w, 0.1, 0.5, 18, 2, 1); emit(GL, gap.x0 + gap.w / 2, 0.4, 0.5, 40, 3, 3);
          bridges.push(J.g); if (gap.stubG) bridges.push(gap.stubG); railsFor(J.g, J.x0, J.n * J.u); hang([J.g, gap.stubG], gap.x0, gap.w);
          hitStop = 0.12; shake = 0.38; hop = 0.6; J.onDone('land'); }
        else if (J.res === 'short') { SND.thunk(); startDrop(J); }   /* rule 15: he walks out on it and it gives way (no glowing count yet: he sees the gap) */
        else { const extra = Math.round((J.n * J.u - J.need) / J.u); showExtra(J.x0 + J.need, extra, J.u); J.g.rotation.z = 0.0; SND.thunk(); shake = 0.15; startTip(J); }
      }
    } else if (job && job.kind === 'zero') {
      job.k += raw; const e = ease(job.k / 0.9); if (far) { far.position.x = farX - gap.w * e; }
      if (job.k > 1) { const J = job; job = null; farX -= gap.w; gap.w = 0; SND.thunk(); shake = 0.25; if (!J.v) hop = 0.6; emit(DU, gap.x0, 0.1, 0.5, 20, 2, 1);
        if (J.v > 0) {   /* the answer was 0: no plank was needed, so every plank he typed is extra, laid red over the far island */
          const n = Math.min(J.v, 14), u = 0.55, g = beamOf(n, () => RED, u); g.position.set(gap.x0, 0.02, 0); road.add(g); gap.beam = g; showExtra(gap.x0, n, u); }
        J.onDone(J.v === 0 ? 'land' : 'long'); }
    }
    /* a short beam tips over its end and falls into the cloud */
    if (fallJob) { fallJob.k += dt; const g = fallJob.g; g.rotation.z = -Math.min(1.3, fallJob.k * fallJob.k * 2.2); g.position.y = -Math.max(0, fallJob.k - 0.35) * Math.max(0, fallJob.k - 0.35) * 18;
      if (fallJob.k > 0.5 && !fallJob.boom) { fallJob.boom = true; shake = 0.4; }
      if (fallJob.k > 1.6) { road.remove(g); if (gap && gap.beam === g) gap.beam = null; fallJob = null; } }
    netS += ((netOn ? 1 : 0) - netS) * Math.min(1, dt * (netOn ? 9 : 3)); safety.visible = netS > 0.02; safety.scale.set(1, 1, Math.max(0.02, netS)); safety.position.z = 0.23 * (1 - netS);
    if (drop) stepDrop(raw); if (tip) stepTip(raw); stepNet(dt);
    if (hollow.children.length) { hollow.userData.t += dt; const pulse = 0.65 + 0.35 * Math.sin(hollow.userData.t * 5); hollow.children.forEach(c => { const o = c.userData.o; if (c.isSprite) c.material.opacity = (o || 0.75) * pulse; else if (c.material && c.material.opacity < 1 && !c.isLineSegments) c.material.opacity = o ? o * (0.8 + 0.2 * pulse) : 0.2 + 0.18 * pulse; }); }
    /* the walk across */
    if (walk) { walk.k += raw / (Math.max(0.85, (walk.x1 - walk.x0) / (walk.dash ? 4.6 : 7.5))) * (walk.z ? (walk.dash ? 1.35 : 1.8) * (walk.z2 ? 1.35 : 1) : walk.creak ? 1.15 : 1) * (dash.sprint > 0 ? 1.5 : dash.sprint < 0 ? 0.55 : 1) * (stumble > 0 ? 0.3 : 1);
      if (walk.dash && walk.z && !walk.tricked && walk.k > 0.5 && !trick) { walk.tricked = true; startTrick(); }   /* a zoom crossing still gets its trick if he never jumped */
      if (walk.creak && walk.k >= 0.72 && !walk.leapt) { walk.leapt = true; leapT = 0.0001; SND.boing(); }   /* the leap over the last planks */
      if (walk.creak && walk.k >= 0.97 && !walk.landed) { walk.landed = true; emit(DU, walk.x1, 0.1, 0.4, 26, 2.6, 1.4); if (!calm()) { shake = 0.42; hitStop = 0.08; } SND.thunk(); }   /* GDIR feel (3): a quicker walk, about 1.5 s from landing to the next fact */ const e = walk.dash ? Math.min(1, walk.k) : ease(walk.k);   /* the Sky Dash: an even run he can time his jumps on */ boyX = walk.x0 + (walk.x1 - walk.x0) * e; guideX = walk.g0 + (walk.x1 - gOff() - walk.g0) * ease(walk.k - 0.15);
      cartX = boyX + 0.75; shot('cross'); if ((walk.z || starsOn) && (trailT -= raw) <= 0) { trailT = 0.06; emit(walk.z ? GL : CR, boyX - 0.3, 0.5, 0.2, 2, 0.4, 1); }   /* zoom: a gold trail behind him */
      if (walk.early && walk.k >= 0.55 && !walk.came) { const f = walk.onDone; walk.onDone = null; walk.came = true; arrive(); f && f(); }   /* GDIR feel: the next fact comes up while he is still crossing */
      if (walk && walk.k >= 1.02) { const W = walk; walk = null; if (!W.came) arrive(); W.onDone && W.onDone(); W.then && W.then(); } }   /* arrive once: a second arrive would swallow the new gap */
    const ph = t * 11, bm = drop ? drop.mood : walk ? 'walk' : cheer > 0 ? 'cheer' : oops > 0 ? 'oops' : shrug > 0 ? 'shrug' : waiting ? 'think' : 'idle';
    pose(boy, bm, t, dt, ph); pose(guide, walk && walk.k > 0.15 && walk.k < 1.12 ? 'walk' : drop && (drop.ph === 'climb' || drop.ph === 'net') ? 'kneel' : talk > 0 ? 'point' : 'idle', t + 1.3, dt, ph + 1.2);   /* Reb Ezra kneels at the top of the ladder to help him up */
    hop = Math.max(0, hop - dt * 2.6); let hy = Math.sin(Math.min(1, hop / 0.6) * Math.PI) * 0.5 * (hop > 0 ? 1 : 0);
    if (leapT > 0) { leapT += raw / 0.42; hy += Math.sin(Math.min(1, leapT) * Math.PI) * (calm() ? 0.6 : 1.5); if (leapT >= 1) leapT = 0; }
    if (drop) { boy.position.set(drop.x, drop.y, 0.2); boy.rotation.y += (drop.face - boy.rotation.y) * Math.min(1, dt * 10); }
    else { if (boy.userData.ry != null) { boy.rotation.set(0, boy.userData.ry, 0); boy.userData.ry = null; }   /* the trick's turn is undone before the walk turns him */
    boy.position.set(boyX + (oops > 0 ? -Math.min(0.5, (1.6 - oops) * 1.2) : 0), deckY(boyX) + hy + dash.jy, 0.2);
    boy.rotation.y += ((walk ? Math.PI / 2 : bm === 'think' ? 0.75 : 0.45) - boy.rotation.y) * Math.min(1, dt * 8) + (shiver > 0 ? Math.sin(t * 50) * 0.05 : 0);
    if (trick) { trick.k += raw / 0.85; const T = trick.T, k = Math.min(1, trick.k), e = ease(k), arc = Math.sin(k * Math.PI);
      boy.userData.ry = boy.rotation.y; boy.position.y += arc * T.hi;
      if (T.z) qT.setFromAxisAngle(zAx, -T.z * e * Math.PI * 2); else if (T.y) qT.setFromAxisAngle(yAx, e * Math.PI * 2); else if (T.tw) qT.setFromAxisAngle(yAx, Math.sin(k * Math.PI * 3) * 0.9); else qT.identity();
      boy.quaternion.premultiply(qT); vT.set(0, 0.9, 0).applyQuaternion(qT); boy.position.x += -vT.x; boy.position.y += 0.9 - vT.y;   /* he turns about his middle, not his feet */
      if (T.tuck) boy.scale.set(1, 1 - 0.25 * arc, 1);
      if (trick.k >= 1) { boy.scale.set(1, 1, 1); trick = null; emit(GL, boy.position.x, 0.4, 0.2, 12, 2, 2); } } }
    stepDash(raw);
    guide.position.set(guideX, deckY(guideX) + (trick ? Math.abs(Math.sin(trick.k * Math.PI * 2)) * 0.35 : 0), -0.6);   /* Reb Ezra hops along with his trick */ guide.rotation.y += ((walk && walk.k < 1.12 ? Math.PI / 2 : 0.6) - guide.rotation.y) * Math.min(1, dt * 6);
    cart.position.x = cartX; cart.position.y = deckY(cartX); cwheels.forEach(w => w.rotation.y = -cartX / 0.33);
    oops = Math.max(0, oops - dt); shrug = Math.max(0, shrug - dt);
    cheer = Math.max(0, cheer - dt); talk = Math.max(0, talk - dt); shiver = Math.max(0, shiver - dt);
    /* the crystal over the gap bobs and turns; taken, it flies to the boy */
    if (crystal.visible) { const c = crystal.userData; if (c.take) { c.k += dt * 1.6; crystal.position.lerp(new THREE.Vector3(boyX, 1.6, 0.4), Math.min(1, dt * 6)); crystal.scale.multiplyScalar(0.97); if (c.k > 1) { crystal.visible = false; crystal.scale.setScalar(crystal.userData.s0 || 1); } }
      else if (c.lose) { c.k += dt; crystal.position.y += dt * 2.5; crysFade(Math.max(0, 1 - c.k)); if (c.k > 1.2) crystal.visible = false; }
      else { crystal.position.y = 1.5 + Math.sin(t * 2) * 0.15; const tw = Math.sin(t * 5.5) > 0.55; crysShine.visible = tw; crysCalm.visible = !tw; crystal.scale.setScalar((crystal.userData.s0 || 1) * (1 + Math.sin(t * 3) * 0.05)); if (t % 0.3 < dt) emit(CR, crystal.position.x, crystal.position.y, crystal.position.z, 2, 0.5, 0.6); } }
    /* the storm */
    if (stormOn) { const tx = boyX - stormD; storm.position.x += (tx - storm.position.x) * Math.min(1, raw * 1.5); storm.position.y = 0; storm.visible = true;
      const r = storm.userData.rain, p = r.geometry.attributes.position; for (let i = 0; i < p.count; i += 2) { let y = p.getY(i) - raw * 14, y2 = p.getY(i + 1) - raw * 14; if (y < -7) { y += 12; y2 += 12; } p.setY(i, y); p.setY(i + 1, y2); } p.needsUpdate = true;
      if (stormD < 3.2 && !shiver) shiver = 0.4; }
    else { storm.position.x += (boyX - 30 - storm.position.x) * Math.min(1, raw); }
    if (flashT > 0) { flashT -= dt; flash.position.set(storm.position.x, 6, 4); flash.intensity = flashT > 0.15 ? 60 : flashT > 0.08 ? 0 : 40; } else flash.intensity = 0;
    darkT = Math.max(0, darkT - dt);
    /* the light: day to evening; the storm darkens the sky when close */
    duskT += (dusk - duskT) * Math.min(1, dt * 0.8);
    const near = stormOn ? Math.max(0, Math.min(1, (6 - stormD) / 4)) * 0.45 + (darkT > 0 ? 0.3 : 0) : 0;
    skyU.top.value.copy(DAY.top).lerp(EVE.top, duskT).lerp(STORM.top, near); skyU.hor.value.copy(DAY.hor).lerp(EVE.hor, duskT).lerp(STORM.hor, near * 0.7); skyU.glow.value.copy(DAY.glow).lerp(EVE.glow, duskT);
    scene.fog.color.copy(DAY.fog).lerp(EVE.fog, duskT); sun.color.copy(DAY.sun).lerp(EVE.sun, duskT); hemi.color.copy(DAY.hemi).lerp(EVE.hemi, duskT); sun.color.multiply(placeTint); hemi.color.multiply(placeTint); scene.fog.color.lerp(placeTint, 0.25).multiply(placeTint);
    nightT += ((nightOn ? 1 : 0) - nightT) * Math.min(1, dt * 1.6);   /* THE STORM GATE: night falls, lightning now and then */
    if (nightT > 0.002) { const bl = Math.max(0, flashT) * 2.4 * nightT;   /* night tints the sky, fog and cloud sea; a bolt lights them for a blink */
      skyU.top.value.lerp(NIGHT.top, nightT); skyU.hor.value.lerp(NIGHT.hor, nightT); scene.fog.color.lerp(NIGHT.fog, nightT * 0.85).lerp(NIGHT.bolt, bl); hemi.color.lerp(NIGHT.hemi, nightT);
      seaM.color.copy(placeTint).lerp(NIGHT.sea, nightT * 0.8).lerp(NIGHT.bolt, bl); seaFill.material.color.set(0xf4efe6).lerp(NIGHT.sea, nightT * 0.85).lerp(NIGHT.bolt, bl);
      cutMats.forEach(m => m.color.copy(m.userData.base).lerp(NIGHT.cut, nightT * (calmNight ? 0.78 : 0.55)).lerp(NIGHT.bolt, bl * 0.5)); }
    else if (nightT > 0) { nightT = 0; seaM.color.copy(placeTint); seaFill.material.color.set(0xf4efe6).multiply(placeTint); cutMats.forEach(m => m.color.copy(m.userData.base)); }
    midC.copy(placeTint).lerp(EVE.fog, duskT * 0.5); if (nightT > 0.002) midC.lerp(NIGHT.sea, nightT * 0.8).lerp(NIGHT.bolt, Math.max(0, flashT) * 2.4 * nightT); midMats.forEach(m => m.color.copy(midC)); nearMats.forEach(m => m.color.copy(midC));   /* the middle cumulus follow dusk and night (they are out of the fog) */
    if (comet) { comet.k += dt; comet.x += dt * 34; comet.y -= dt * 6; emit(CR, comet.x, comet.y, -10, 3, 0.3, 0.2); if (comet.k > 1.2) comet = null; }
    if (nightOn && !calmNight) { boltT -= dt; if (boltT <= 0) { boltT = 3.5 + Math.random() * 3; flashT = 0.25; SND.thunder(); } }
    sun.intensity = (2.7 - near * 1.2) * (1 - nightT * (calmNight ? 0.92 : 0.8)); hemi.intensity = 1.2 * (1 - nightT * (calmNight ? 0.8 : 0.68));   /* the Star Bridge is a real night (SKY-M4 rev2) */   /* SKY-M4 review: the Storm Gate's islands go dark too */ skyU.sunDir.value.set(0.45, 0.25 - duskT * 0.17, -0.86).normalize();
    sun.position.set(boyX + 14, 22 - duskT * 12, 12); sun.target.position.set(boyX + 4, 0, 0);
    /* lamps, sails, clouds, falls, growing pieces, the eagle, the rainbow, the walkers */
    sails.forEach(s => s.rotation.z -= dt * 1.7);
    sway.forEach(p => { p.rotation.z = Math.sin(t * 1.4 + p.userData.ph) * 0.035 + Math.sin(t * 3.1 + p.userData.ph) * 0.01 + (gust > 0 ? Math.sin(t * 6) * 0.05 : 0); p.rotation.x = Math.sin(t * 1.1 + p.userData.ph) * 0.02; });
    clouds.forEach(c => { c.position.x += c.userData.v * dt; if (c.position.x > camera.position.x + 260) c.position.x -= 520; });
    seaM.map.offset.x += dt * 0.004; if (falls) falls.offset.y += dt * 0.6;
    for (let i = grows.length - 1; i >= 0; i--) { const g = grows[i]; g.t += raw * 4; g.o.scale.copy(g.s).multiplyScalar(Math.max(0.001, ease(g.t))); if (g.t >= 1) grows.splice(i, 1); }
    if (perch.on || perch.k > 0) {   /* G-SKY humour: the eagle sits on Reb Ezra's hat; it flaps off when the boy lands a beam */
      perch.k = Math.max(0, Math.min(1, perch.k + (perch.on ? 1 : -1) * raw * 1.6)); eagle.visible = true;
      const hx = guideX - 0.2, hyy = deckY(guideX) + 1.98, e = ease(perch.k), fx = boyX + 10, fyy = 9;
      eagle.position.set(fx + (hx - fx) * e, fyy + (hyy - fyy) * e + (perch.on && perch.k >= 1 ? Math.abs(Math.sin(t * 1.3)) * 0.04 : 0), -0.55);
      const sc = 0.85 + 0.15 * (1 - e); eagle.scale.set(sc * (perch.on ? -1 : 1), sc, sc);
      const cell = perch.k >= 1 ? (Math.floor(t * 0.7) % 5 === 0 ? 0 : 1) : [0, 2][Math.floor(t * 8) % 2]; eagleF.forEach((p, i) => { p.visible = i === cell; });
      if (!perch.on && perch.k <= 0) eagle.visible = eagleGear; }
    else if (eagle.visible) { const a = t * 0.5; eagle.position.set(boyX + 3 + Math.cos(a) * 7, 5 + Math.sin(t) * 0.6, -3 + Math.sin(a) * 4); eagle.scale.x = Math.sin(a) < 0 ? 1 : -1;   /* the painting faces right: flip it when it flies left */
      const fr = Math.floor(t * 6) % 6, cell = [0, 1, 2, 1, 1, 1][fr]; eagleF.forEach((p, i) => { p.visible = i === cell; }); }
    if (rainbow.material.opacity > 0 && rainbow.material.opacity < 0.55) rainbow.material.opacity += dt * 0.25;
    walkers.forEach(w => { w.k += raw * w.v; let x = w.x0 + Math.max(0, w.k) * 2.2, done = false; if (far && x > far.position.x - 1 + w.end) { x = far.position.x - 1 + w.end; done = true; }
      w.o.position.x = x; w.o.position.y = deckY(x); w.o.rotation.y += ((done ? 0.3 : Math.PI / 2) - w.o.rotation.y) * Math.min(1, dt * 5); pose(w.o, done ? 'cheer' : w.k > 0 ? 'walk' : 'idle', t + w.x0, dt, w.k * 6 * 1.8 + w.x0); });
    stepPool(DU, dt, 1); stepPool(GL, dt, 4); stepPool(CR, dt, -0.3);
    cam.pos.lerp(cam.tp, Math.min(1, raw * 2.2)); cam.look.lerp(cam.tl, Math.min(1, raw * 2.6));
    camera.position.copy(cam.pos); camera.lookAt(cam.look);
    if (shake > 0.002) { camera.position.x += (Math.random() - 0.5) * shake; camera.position.y += (Math.random() - 0.5) * shake; shake *= Math.exp(-dt * 9); }
    sky.position.copy(camera.position);
    /* FIX-SKY-LEVELS (MONDAY FIX-PLAY-K1 gap e): the painted sky turns with the way the camera looks (yaw only). It stood straight ahead
       along -z, so a camera looking sideways (the end card) saw its edge and the orange dome glow beyond it. In play the camera looks along -z: no change. */
    camera.getWorldDirection(_skyDir); const skyYaw = Math.atan2(-_skyDir.x, -_skyDir.z);
    skyBack.rotation.set(0, skyYaw, 0); skyBack.position.set(camera.position.x - Math.sin(skyYaw) * 1800, camera.position.y + 250, camera.position.z - Math.cos(skyYaw) * 1800); backU.k.value = duskT; backU.storm.value = near; backU.night.value = nightT; backU.bolt.value = nightT * Math.max(0, flashT) * 3.2;
    seaG.position.x = camera.position.x * 0.9;
    back.position.x = camera.position.x * 0.6;
    peaks.position.x = camera.position.x * 0.92;
    renderer.render(scene, camera);
    if (dt > 1 / 22) slowT += dt; else slowT = Math.max(0, slowT - dt * 0.5);
    if (slowT > 2.5 && pr > 0.6) { pr = Math.max(0.6, pr - 0.3); renderer.setPixelRatio(pr); if (pr <= 0.9) renderer.shadowMap.enabled = false; resize(); renderer.render(scene, camera); slowT = 0; }   /* SKY-R15 review: a resize clears the canvas; draw again at once so no frame shows an empty sky */
  }
  let fallJob = null;
  /* the far landing becomes his: the road moves on */
  function arrive() {
    if (!far) return; islands.push(far); edge = far.position.x + far.userData.len / 2; far = null; gap = null;
    cartX = edge - 0.9; while (islands.length > 6) { const o = islands.shift(); road.remove(o); }
    while (bridges.length > 12) { const b = bridges.shift(); road.remove(b); }
  }
  /* rope rails along a laid beam (gear) */
  let railsOn = false, lampsOn = false, starsOn = false, beaconOn = false, fireworksOn = false, cometOn = false, comet = null, calmNight = false;   /* M4: gear for chapters 6-9 is light only (RULES 17: code draws movement, light and effects) */
  const ropeM = new THREE.MeshStandardMaterial({ map: T('rope', 8, 1), roughness: 1 });
  function railsFor(g, x0, len) {
    if (beaconOn) { const bc = new THREE.Sprite(glowMat.clone()); bc.material.color.set(0x9fe6ff); bc.material.opacity = 0.55; bc.scale.set(0.9, 7, 1); bc.position.set(len, 3.2, -0.2); g.add(bc); }   /* gear: a beacon of light shines up from every bridge he finishes */
    if (!railsOn && !lampsOn) return;
    if (railsOn) [-0.7, 0.7].forEach(z => { const r = mesh(new THREE.CylinderGeometry(0.035, 0.035, len, 6), ropeM, false); r.rotation.z = Math.PI / 2; r.position.set(len / 2, 0.75, z); g.add(r);
      for (let x = 0; x <= len + 0.01; x += Math.max(0.8, len / 6)) { const p = mesh(new THREE.BoxGeometry(0.07, 0.8, 0.07), planks, false); p.position.set(x, 0.4, z); g.add(p); } });
    if (lampsOn) { const l = lampPanel(1.25, true); l.position.set(len, 0.15, 0.85); g.add(l); const gl2 = new THREE.Sprite(glowMat.clone()); gl2.scale.set(1.4, 1.4, 1); gl2.position.set(len, 1.2, 0.85); g.add(gl2); }
  }

  startRoad(); resize(); shot('title');
  requestAnimationFrame(loop);
  const proj = new THREE.Vector3();
  return {
    shot, newGap, build, fix, cross, look: (v, r, cb) => build(v, r, cb, true),
    reset() { dash.plan = null; dash.items.forEach(o => { o.g.visible = false; }); dash.items = []; dash.jy = dash.jv = 0; dash.sprint = 0; stumble = 0; creakNext = false; leapT = 0; perch.on = false; perch.k = 0; zoom = false; combo = 0; trick = null; walk = null; job = null; fallJob = null; drop = null; tip = null; nightOn = false; calmNight = false; comet = null; netOn = false; startRoad();   /* a new road: the old road's walk or beam never lands on it (G6) */ stormOn = false; stormD = 9; dusk = 0; gust = 0; rainbow.material.opacity = 0; walkers.forEach(w => scene.remove(w.o)); walkers.length = 0; crystal.visible = false; while (hollow.children.length) hollow.remove(hollow.children[0]); },
    gap() { return gap && { w: gap.w, kind: gap.kind, whole: gap.whole, stub: gap.stub }; },
    set band(v) { band = v; if (shotKind === 'gap' || shotKind === 'cross') shot(shotKind); }, get band() { return band; },
    /* the storm: on/off, how far behind him (2 close .. 10 far) */
    storm(on, d) { stormOn = on; if (d != null) stormD = Math.max(1.6, Math.min(12, d)); return stormD; },
    surge() { stormD = 2.6; flashT = 0.25; darkT = 1.5; gust = 3; SND.thunder(); },
    flash() { flashT = 0.25; SND.thunder(); },
    night(on) { nightOn = !!on; boltT = 2.5; },
    gust(n) { gust = n; }, gustStep() { if (gust > 0) gust--; return gust; },
    dusk(k) { dusk = Math.max(0, Math.min(1, k)); },
    /* the crystal over the next gap (a fast right answer takes it) */
    crystalNext(on) { wantCrystal = on; },
    grab() { if (!crystal.visible || crystal.userData.take || crystal.userData.lose) return false; crystal.userData.take = true; crystal.userData.k = 0; emit(CR, crystal.position.x, crystal.position.y, 0.2, 30, 3, 3); SND.chime(); return true; },
    lose() { if (!crystal.visible) return; crystal.userData.lose = true; crystal.userData.k = 0; },
    creak() { creakNext = true; },
    /* G-SKY 2, the Sky Dash: the game lays out the next crossing from his answer; the player jumps and sprints */
    dashNext(plan) { dash.plan = plan || null; }, dashPairs(on) { dash.pairs2 = !!on; },   /* GAMES 2.0 stages: two stones at once only in the last stage */
 jump: dashJump, sprint(d) { dash.sprint = d; }, onDash(f) { onDashF = f; },
    crossing() { return !!(walk && !drop); },
    dashStats() { return { heat: dash.heat, pairs: dash.pairs, jumps: dash.jumps, caught: dash.caught, cleared: dash.cleared, bumps: dash.bumps, runs: dash.runs, offered: dash.offered, live: dash.items.map(o => ({ kind: o.kind, x: +o.x.toFixed(2), done: o.done || false, vis: o.g.visible })), jy: dash.jy }; },   /* G-SKY: the next crossing is the creaking bridge */
    perch(on) { perch.on = !!on; }, perched() { return perch.on; },
    burst(big) {   /* G-SKY: a milestone firework over the far island (gold and crystal light; Calm: one small one) */
      const fx = (far ? far.position.x : boyX + 6), n = calm() ? 1 : big ? 4 : 2;
      for (let i = 0; i < n; i++) setTimeout(() => { emit(i % 2 ? CR : GL, fx + (i % 2 ? 3 : -3) + Math.random() * 2, 6 + Math.random() * 2.5, -5, big ? 44 : 30, 6, 2); SND.chime(); }, i * 230); },
    zoom(on) { zoom = !!on; }, zooming() { return zoom; },
    /* GAMES 2.0, the banked Sky Boost (HoS 2026-12-23: a speed reward is saved up and fired by him, never automatic, never in his answer time):
       fired on a crossing, he speeds over with a trick; fired again on the same crossing (a second charge), a Double boost. 0: nothing to boost now. */
    boost() { if (!walk || drop || walk.creak || walk.k >= 0.92) return 0; if (walk.z2) return 0; if (walk.z) { walk.z2 = true; if (!trick) startTrick(); return 2; }
      walk.z = true; zoom = true; if (!trick && !walk.tricked) { walk.tricked = true; startTrick(); } return 1; },
    pause(on) { paused = !!on; }, isPaused() { return paused; }, onTrick(f) { onTrickF = f; },
    cheer() { cheer = 1.4; }, talk() { talk = 2.2; }, wait(on) { waiting = !!on; },
    upgrades(u) { railsOn = !!u.rails; lampsOn = !!u.lamps; starsOn = !!u.stars; beaconOn = !!u.beacon; fireworksOn = !!u.fireworks; cometOn = !!u.comet; countSpeed = u.fast ? 1.7 : 1; eagleGear = !!u.eagle; eagle.visible = eagleGear; goldBeams = !!u.gold; },
    /* the finale: the market's lamps light, one for each crystal; the villagers cross his road; a rainbow over the Great Gap */
    finale(nLamps) {
      shuls.forEach(g => g.userData.lit(true));   /* the shul's windows glow gold for the finale */
      lamps.forEach((l, i) => setTimeout(() => { l.visible = i < Math.max(1, nLamps); if (l.userData.post) l.userData.post.userData.lit(l.visible); if (l.visible) SND.chime(); }, 300 + i * 260));
      rainbow.position.set(far ? far.position.x - 8 : boyX, -6, -14); rainbow.material.opacity = 0.01;
      [0, 1, 2, 3].forEach(i => { const o = villagerFig(i); o.rotation.y = Math.PI / 2; o.position.set(boyX - 14 - i * 2.2, 0, 0.2 - (i % 2) * 0.9); scene.add(o); walkers.push({ o, x0: o.position.x, k: -i * 0.25, v: 1.2, end: 3 + i * 1.3 }); });
      emit(GL, boyX, 1, 0.5, 120, 6, 6); cheer = 3;
      if (fireworksOn) [0, 1, 2, 3, 4].forEach(i => setTimeout(() => { const fx = (far ? far.position.x : boyX + 6) + (i % 2 ? 4 : -4) + Math.random() * 3; emit(i % 2 ? CR : GL, fx, 7 + Math.random() * 3, -6, 40, 7, 3); SND.chime && SND.chime(); }, 900 + i * 650));   /* gear: fireworks over the market */
    },
    comet() { if (cometOn && !comet) comet = { x: boyX - 18, y: 12, k: 0 }; },   /* gear: a shooting star crosses the sky on a run of 5 */
    calm(on) { calmNight = !!on; },
    /* M4 (SKY-M4 rev2, GREAT-GAMES 7): each chapter is its own place: its own painted skies, island tops, light and dressing */
    place(p) { p = p || {}; const sk = p.sky || ['day-1', 'gold-1', 'dusk-1', 'night-1'];
      ['a', 'b', 'c', 'd'].forEach((k, i) => { const f = '/pics/game-sky-' + sk[i] + '.webp'; backU[k].value = skyC[f] || (skyC[f] = skyPic(f)); });
      const top = p.top || 'meadow'; if (meadowM.userData.top !== top) { meadowM.userData.top = top; meadowM.map = top === 'snow' ? T(top, 1, 1) : T(top, 3, 1); if (meadowM.emissive) meadowM.emissive.set(top === 'snow' ? 0x5a6478 : 0x000000);   /* SKY-M4 look: snow keeps its own light at dusk, so it reads as snow, not grey gravel */ meadowM.needsUpdate = true; }
      placeTint.set(p.tint || 0xffffff); cutMats.forEach(m => { if (m.userData.base0) m.userData.base.copy(m.userData.base0).multiply(placeTint); m.color.copy(m.userData.base); });
      seaM.color.copy(placeTint); SETTINGS = p.settings || SETTINGS0; placeLit = !!p.lit; },
    sounds(s) { Object.assign(SND, s); },
    screenOf(what) { let p; if (what === 'boy') p = new THREE.Vector3(boyX, 1.8, 0); else if (gap) p = new THREE.Vector3(gap.x0 + gap.w, 0.3, 0); else p = new THREE.Vector3(boyX + 2, 1, 0);
      proj.copy(p).project(camera); const r = canvas.getBoundingClientRect(); return { x: r.left + (proj.x + 1) / 2 * r.width, y: r.top + (1 - proj.y) / 2 * r.height }; },
    busy() { return !!(job || walk || fallJob || drop || tip); },
    stats() { return { perch: { on: perch.on, k: perch.k, vis: eagle.visible, x: eagle.position.x, y: eagle.position.y, gx: guideX, cells: eagleF.map(p => p.visible) }, pr, edge, boyX, stormD, drops, tips, dropPh: drop && drop.ph, gap: gap && { w: gap.w, kind: gap.kind }, bridges: bridges.length, calls: renderer.info.render.calls }; }
  };
}
