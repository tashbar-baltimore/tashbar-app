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
   /pics/game-tex-skin.webp /pics/game-tex-hair.webp /pics/game-tex-beard.webp /pics/game-tex-cloth-white.webp /pics/game-tex-cloth-dark.webp
   /pics/game-tex-wool-black.webp /pics/game-tex-leather.webp /pics/game-face-boy.webp /pics/game-face-guide.webp
   /models/game-pine-2.glb /models/game-peak-snow-2.glb /models/game-lantern-2.glb
   /models/game-house-2.glb /models/game-gate-2.glb /models/game-crystal.glb /models/game-eagle.glb /models/game-rock-2.glb */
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

  /* ---------- sky and light: a gold morning that turns to evening as the road nears the market ---------- */
  const DAY = { top: new THREE.Color(0x3d7fd0), hor: new THREE.Color(0xcfe8fb), glow: new THREE.Color(0xfff0c8), fog: new THREE.Color(0xd8ecfa), sun: new THREE.Color(0xfff0d0), hemi: new THREE.Color(0xdbeaff) };
  const EVE = { top: new THREE.Color(0x4a4f9a), hor: new THREE.Color(0xffc48a), glow: new THREE.Color(0xffa860), fog: new THREE.Color(0xf6c9a0), sun: new THREE.Color(0xffb070), hemi: new THREE.Color(0xffd2b0) };
  const STORM = { top: new THREE.Color(0x3a4658), hor: new THREE.Color(0x9aa8b8) };
  const skyU = { top: { value: DAY.top.clone() }, hor: { value: DAY.hor.clone() }, glow: { value: DAY.glow.clone() }, sunDir: { value: new THREE.Vector3(0.45, 0.25, -0.86).normalize() } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2000, 32, 16), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vP; void main(){ float h = clamp(vP.y * 1.4 + 0.08, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.55)); float s = max(dot(vP, sunDir), 0.0); c += glow * (pow(s, 90.0) * 1.4 + pow(s, 6.0) * 0.35); if (vP.y < 0.0) c = mix(c, hor * 1.02, clamp(-vP.y * 3.0, 0.0, 1.0)); gl_FragColor = vec4(c, 1.0); }' }));
  sky.renderOrder = -10; scene.add(sky);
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
  const clouds = [], rc = rnd(7);
  for (let i = 0; i < 26; i++) { const k = 1 + (i % 4), far = i < 12, s = far ? 60 + rc() * 70 : 14 + rc() * 16;
    const c = sprite('/pics/ycb-cloud-' + k + '.webp', s, s * 0.6, { fog: true, opacity: far ? 0.95 : 0.85 });
    c.position.set(-120 + rc() * 420, far ? -30 + rc() * 40 : -14 - rc() * 16, far ? -260 - rc() * 200 : -6 - rc() * 50); c.userData.v = 0.4 + rc() * 0.8; seaG.add(c); clouds.push(c); }

  /* ---------- the shared models ---------- */
  const gl = new GLTFLoader(), MODELS = {};
  const load = u => new Promise(res => gl.load('/models/' + u + '.glb', g => res(g.scene), undefined, () => res(null)));
  await Promise.all(['game-pine-2', 'game-peak-snow-2', 'game-lantern-2', 'game-house-2', 'game-gate-2', 'game-crystal', 'game-eagle', 'game-rock-2'].map(async n => { MODELS[n] = await load(n); }));
  /* a model at height h (its own proportions kept) */
  function model(n, h, shadow) { const src = MODELS[n]; if (!src) return new THREE.Group(); const o = src.clone(true);
    const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()); o.scale.setScalar(h / Math.max(0.01, sz.y));
    o.traverse(m => { if (m.isMesh) { m.castShadow = shadow !== false; m.receiveShadow = true; } }); return o; }

  /* far snowy peaks in the haze */
  const rp = rnd(19);
  for (let i = 0; i < 10; i++) { const pk = model('game-peak-snow-2', 70 + rp() * 70, false); pk.position.set(-200 + i * 70 + rp() * 30, -55, -460 - rp() * 160); pk.rotation.y = rp() * 6; scene.add(pk); }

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
    if (!far) for (let i = 0; i < 3; i++) { const rk = model('game-rock-2', 0.5 + r() * 0.5); rk.position.set((r() - 0.5) * (len - 2), 0, sz * 0.6 + r() * 0.3); rk.rotation.y = r() * 6; g.add(rk); }
    g.userData.len = len; return g;
  }
  /* a rock spire: the middle landing of a two-part span and the Great Gap's piers */
  function spire(seed) { const g = new THREE.Group(), r = rnd(seed);
    const cap = mesh(new THREE.CylinderGeometry(1.25, 1.1, 0.5, 16), meadowM); cap.position.y = -0.25; g.add(cap);
    const col = mesh(new THREE.CylinderGeometry(1.1, 0.12, 12, 14), graniteM); col.position.y = -6.5; col.rotation.z = (r() - 0.5) * 0.05; g.add(col);
    const rk = model('game-rock-2', 0.6); rk.position.set(0.5, 0, -0.6); g.add(rk);
    g.userData.len = 2.4; g.userData.spire = true; return g; }

  /* landmarks, so every island is a different place: a house, a mill, a well, a stone gate, lamps */
  const plaster = mat('plaster', 2, 2), roof = mat('rooftile', 2, 1), planks = mat('planks', 1, 2), water = mat('water', 1, 1);
  const sails = [];
  const sway = [];   /* GDIR movement: the island pines sway in the wind */
  function pine(h) { const p = model('game-pine-2', h); p.userData.ph = Math.random() * 6; sway.push(p); if (sway.length > 60) sway.shift(); return p; }
  function landmark(isl, kind, r) {
    const sh = -(isl.userData.len || 9) * 0.2, add = (o, x, z, ry) => { o.position.set(x + sh, 0, z); o.rotation.y = ry || 0; isl.add(o); grow(o); return o; };
    if (kind === 'house') { add(model('game-house-2', 2.9), 0.6, -1.0, 0.35); add(pine(3.6), -1.9, -1.3); }
    else if (kind === 'mill') { const m = new THREE.Group(), tw = mesh(new THREE.CylinderGeometry(0.62, 0.9, 3.1, 18), plaster); tw.position.y = 1.55; m.add(tw);
      const cp = mesh(new THREE.ConeGeometry(0.88, 1.1, 18), roof); cp.position.y = 3.65; m.add(cp);
      const s = new THREE.Group(); s.position.set(0, 3.0, 0.95); for (let k = 0; k < 4; k++) { const a = new THREE.Group(); a.rotation.z = k * Math.PI / 2; const sp = mesh(new THREE.BoxGeometry(0.12, 2.3, 0.08), planks); sp.position.y = 1.15; a.add(sp);
        const cl = mesh(new THREE.BoxGeometry(0.55, 1.6, 0.04), plaster); cl.position.set(0.32, 1.35, 0); a.add(cl); s.add(a); } m.add(s); sails.push(s);
      m.scale.setScalar(0.8); add(m, 0.8, -1.4); add(pine(3.2), -2, -1.2); }
    else if (kind === 'well') { const w = new THREE.Group(), ring = mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.75, 20, 1, true), graniteM); ring.position.y = 0.37; w.add(ring);
      const wat = mesh(new THREE.CircleGeometry(0.58, 20), water); wat.rotation.x = -Math.PI / 2; wat.position.y = 0.5; w.add(wat);
      [-0.55, 0.55].forEach(dx => { const p = mesh(new THREE.BoxGeometry(0.1, 1.5, 0.1), planks); p.position.set(dx, 1.05, 0); w.add(p); });
      const rf = mesh(new THREE.BoxGeometry(1.5, 0.08, 0.9), roof); rf.position.y = 1.85; w.add(rf); add(w, -0.4, -0.9); add(pine(3.4), 1.8, -1.4); }
    else if (kind === 'gate') { add(model('game-gate-2', 2.7), 0.3, -1.0); add(pine(3.0), -2.1, -1.2); add(pine(3.8), 2.3, -1.5); }
    else if (kind === 'lamps') { add(model('game-lantern-2', 1.7), -1.2, -0.8); add(model('game-lantern-2', 1.7), 1.2, -0.8); add(pine(3.8), 0, -1.6); }
    else { add(pine(3.6), -1, -1.2); add(pine(2.8), 1.4, -0.9); }
  }
  /* nothing pops in: a new piece grows in over a quarter second */
  const grows = [];
  function grow(o) { const s0 = o.scale.clone(); o.scale.multiplyScalar(0.001); grows.push({ o, s: s0, t: 0 }); }

  /* the background: islands far off and in the middle depths, never in the band where he aims */
  const back = new THREE.Group(); scene.add(back); const rb = rnd(5);
  for (let i = 0; i < 9; i++) { const len = 9 + rb() * 12, isl = island(len, 7, 100 + i, true); isl.position.set(-60 + i * 34 + rb() * 14, -26 + rb() * 6, -110 - rb() * 120); isl.scale.setScalar(0.8 + rb() * 0.7);
    if (rb() < 0.6) { const h = model(rb() < 0.5 ? 'game-house-2' : 'game-pine-2', 3, false); h.position.set(0, 0, -1); isl.add(h); } back.add(isl); }

  /* ---------- the road: near island, the gap, the far landing ---------- */
  const road = new THREE.Group(); scene.add(road);
  let islands = [], edge = 0, far = null, farX = 0, gap = null, islN = 0;
  const SETTINGS = ['house', 'mill', 'well', 'gate', 'lamps', 'house', 'well', 'mill', 'gate', 'lamps'];
  function startRoad() {
    while (road.children.length) road.remove(road.children[0]);
    bridges.length = 0; spans.length = 0; islands = []; edge = 0; far = null; gap = null; islN = 0;
    const home = island(11, 4.4, 1); home.position.set(-5.5, 0, 0); road.add(home); islands.push(home); landmark(home, 'house', rnd(2));
    edge = 0; boyX = -1.6; guideX = -4.2; cartX = -0.9; road.add(cart);
  }

  /* the builder's cart: a low wooden cart stacked with blue and gold planks, rolled to each new edge */
  const lac = T('lacquer', 0.5, 1);
  const plankMat = c => new THREE.MeshStandardMaterial({ color: c, map: lac, roughness: 0.5, metalness: 0.05, emissive: c, emissiveIntensity: 0.06 });
  const cart = new THREE.Group(), cwheels = [];
  { const bed = mesh(new THREE.BoxGeometry(1.9, 0.2, 1.1), planks); bed.position.set(0, 0.6, 0); cart.add(bed);
    for (let k = 0; k < 3; k++) { const p = mesh(new THREE.BoxGeometry(1.8 - k * 0.14, 0.15, 0.9), plankMat(k % 2 ? GOLD : BLUE)); p.position.set(0, 0.78 + k * 0.16, 0); cart.add(p); }
    const h = mesh(new THREE.BoxGeometry(0.9, 0.09, 0.09), planks); h.position.set(-1.25, 0.82, 0); h.rotation.z = -0.35; cart.add(h);
    [-0.6, 0.6].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.12, 18), planks); w.rotation.x = Math.PI / 2; w.position.set(0, 0.33, z); cart.add(w); cwheels.push(w); }); }
  cart.position.z = -1.55;

  /* the boy, Reb Ezra the bridge master, and the villagers who follow the road */
  /* ---------- the people: rounded, painted-toy figures with faces, built here and moved by a rig (walk, think, cheer, oops, shrug, point).
     Every figure faces +z; parts: body (the hips), head, armL/armR (shoulders), legL/legR (hips) ---------- */
  /* PAINT: what is painted on the people, from order GAMES-SKY-2 (art/CATALOG.md): cloth, wool, skin, hair, beard and leather
     textures, each tinted by the part's colour (art bible, Look A, rule 2: the shape is built here, what he sees on it is painted) */
  const PAINT = { cloth: 'cloth-white', pants: 'cloth-dark', coat: 'wool-black', skin: 'skin', hair: 'hair', beard: 'beard', shoes: 'leather', plain: 'plaster' };
  const SM = {}; const sm = (c, r, kind) => { const key = c + ':' + (r || 0.7) + ':' + (kind || 'cloth');
    return SM[key] || (SM[key] = new THREE.MeshStandardMaterial({ color: c, map: T(PAINT[kind || 'cloth'], 1, 1), roughness: r || 0.7 })); };
  /* a light colour for the dark textures (trousers, kippahs) so the tint keeps its brightness */
  const lift = (c, k) => new THREE.Color(c).lerp(new THREE.Color(0xffffff), k).getHex();
  const light = c => { const x = new THREE.Color(c); return x.r * 0.3 + x.g * 0.59 + x.b * 0.11 > 0.45; };
  const SKIN = 0xffffff, SKIN2 = 0xf3e2d6;
  const cap = (r, l, c, kind) => mesh(new THREE.CapsuleGeometry(r, l, 6, 12), sm(c, 0.7, kind));
  const ball = (r, c, w, h, kind) => mesh(new THREE.SphereGeometry(r, 20, 14, 0, w || Math.PI * 2, 0, h || Math.PI), sm(c, 0.7, kind));
  /* the face: a painted face sheet from order GAMES-SKY-2 (three faces side by side) laid on the front of the head; the mood picks the third.
     Boy: happy, thinking, "oh!". Guide: warm smile, eager, proud. */
  const FACES = {};
  function face(head, R, o) {
    const file = '/pics/game-face-' + (o.hat ? 'guide' : 'boy') + '.webp';
    const t = TL.load(file); t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(1 / 3, 1); FACES[file] = (FACES[file] || 0) + 1;   /* one texture per figure (its own third); the browser loads the file once */
    const w = 1.05, g = new THREE.SphereGeometry(R * 1.012, 20, 14, Math.PI / 2 - w / 2, w, 1.08, 1.03);
    const m = mesh(g, new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.08, roughness: 0.75, depthWrite: false }));
    m.castShadow = false; m.renderOrder = 2; head.add(m);
    const smile = new THREE.Object3D(), oh = new THREE.Object3D();   /* kept for the rig: visible flags pick the face */
    let cur = -1; const pick = mood => { const i = o.hat ? (mood === 'point' ? 1 : mood === 'cheer' ? 2 : 0)
      : (mood === 'oops' ? 2 : mood === 'think' || mood === 'shrug' ? 1 : 0); if (i !== cur) { cur = i; t.offset.x = i / 3; } };
    pick('idle'); return { smile, oh, f: m, pick };
  }
  function person(o) {
    const H = o.h || 1.5, k = H / 1.5, root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const hip = 0.52 * k; body.position.y = hip;
    const legL = new THREE.Group(), legR = new THREE.Group();
    [[legL, 1], [legR, -1]].forEach(([g, s]) => { g.position.set(s * 0.085 * k, 0, 0); body.add(g);
      const l = cap(0.075 * k, 0.3 * k, lift(o.pants, 0.55), 'pants'); l.position.y = -0.22 * k; g.add(l);
      const sh = ball(0.085 * k, o.shoes || 0xc8a890, 0, 0, 'shoes'); sh.scale.set(1, 0.6, 1.5); sh.position.set(0, -0.47 * k, 0.04 * k); g.add(sh); });
    const coat = o.coat;
    const tor = coat ? mesh(new THREE.CylinderGeometry(0.17 * k, 0.27 * k, 0.72 * k, 18), sm(lift(coat, 0.75), 0.85, 'coat')) : cap(0.17 * k, 0.2 * k, o.shirt);
    tor.position.y = coat ? 0.18 * k : 0.22 * k; body.add(tor);
    if (!coat) { const b = mesh(new THREE.CylinderGeometry(0.172 * k, 0.172 * k, 0.07 * k, 18), sm(lift(o.pants, 0.55), 0.7, 'pants')); b.position.y = 0.03 * k; body.add(b);
      [-1, 1].forEach(s => { for (let j = 0; j < 2; j++) { const tz = mesh(new THREE.CylinderGeometry(0.008 * k, 0.008 * k, 0.24 * k, 4), sm(0xf8f6ee)); tz.position.set(s * (0.16 + j * 0.02) * k, -0.1 * k, (j ? 0.03 : -0.02) * k); body.add(tz); } }); }
    else { const col = mesh(new THREE.CylinderGeometry(0.09 * k, 0.12 * k, 0.08 * k, 14), sm(0xf8f6ee)); col.position.y = 0.55 * k; body.add(col); }
    const sy = (coat ? 0.48 : 0.4) * k, armL = new THREE.Group(), armR = new THREE.Group();
    [[armL, 1], [armR, -1]].forEach(([g, s]) => { g.position.set(s * (coat ? 0.22 : 0.2) * k, sy, 0); body.add(g);
      const a = coat ? mesh(new THREE.CapsuleGeometry(0.055 * k, 0.24 * k, 6, 12), sm(lift(coat, 0.75), 0.85, 'coat')) : cap(0.055 * k, 0.24 * k, o.shirt); a.position.y = -0.16 * k; g.add(a);
      const hd = ball(0.055 * k, SKIN, 0, 0, 'skin'); hd.position.y = -0.36 * k; g.add(hd); });
    const head = new THREE.Group(); head.position.y = sy + 0.05 * k; body.add(head);
    const R = (coat ? 0.19 : 0.23) * k, hs = ball(R, SKIN, 0, 0, 'skin'); hs.position.y = R; head.add(hs);
    [-1, 1].forEach(s => { const e = ball(R * 0.22, SKIN2, 0, 0, 'skin'); e.position.set(s * R * 0.95, R, 0); head.add(e); });
    const hc = o.hair || 0x3a2416, hair = light(hc) ? ball(R * 1.06, lift(hc, 0.3), Math.PI * 2, Math.PI * 0.55, 'beard') : ball(R * 1.06, lift(hc, 0.6), Math.PI * 2, Math.PI * 0.55, 'hair'); hair.position.y = R; hair.rotation.x = -0.35; head.add(hair);
    const F = face(hs, R, o); hs.userData.face = F;
    if (o.hat) { const br = mesh(new THREE.CylinderGeometry(R * 1.55, R * 1.55, 0.03 * k, 24), sm(lift(0x16161a, 0.75), 0.5, 'coat')); br.position.y = R * 1.75; head.add(br);
      const cr = mesh(new THREE.CylinderGeometry(R * 0.95, R * 1.0, R * 0.8, 24), sm(lift(0x16161a, 0.75), 0.5, 'coat')); cr.position.y = R * 2.15; head.add(cr);
      const bd = ball(R * 0.72, 0xffffff, Math.PI * 2, Math.PI, 'beard'); bd.scale.set(1.0, 1.05, 0.72); bd.position.set(0, -R * 0.98, R * 0.42); head.add(bd);   /* the beard hangs below the painted smile */
      [-1, 1].forEach(s => { const g = mesh(new THREE.TorusGeometry(R * 0.2, R * 0.025, 6, 16), sm(0x8a6a3a, 0.4, 'plain')); g.position.set(s * R * 0.36, R * 1.1, R * 0.98); hs.parent.add(g); }); }
    else { const kp = ball(R * 0.62, lift(o.kippah || 0x23366e, 0.5), Math.PI * 2, Math.PI * 0.3, 'pants'); kp.position.y = R * 1.42; kp.rotation.x = -0.25; head.add(kp); }
    root.userData.rig = { body, head, armL, armR, legL, legR, F, k, hip, a: { lx: 0, rx: 0, lz: 0, rz: 0, hx: 0, hz: 0, hy: 0, bx: 0 } };
    root.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = false; } });
    return root;
  }
  /* the rig: each mood sets target angles, and the figure eases to them (no snapping); a walk swings arms and legs */
  function pose(F, mood, t, dt, ph) {
    const g = F.userData.rig, a = g.a, T = { lx: 0, rx: 0, lz: 0.08, rz: -0.08, hx: 0, hz: 0, hy: 0, bx: 0 }; let bob = 0, legs = 0;
    if (mood === 'walk') { const s = Math.sin(ph); legs = s * 0.65; T.lx = -s * 0.6; T.rx = s * 0.6; T.bx = 0.08; bob = Math.abs(Math.cos(ph)) * 0.05; }
    else if (mood === 'cheer') { T.lz = 2.7; T.rz = -2.7; T.hx = -0.2; bob = Math.abs(Math.sin(t * 9)) * 0.22; }
    else if (mood === 'oops') { T.lx = -2.5; T.rx = -2.5; T.lz = 0.9; T.rz = -0.9; T.hx = 0.25; T.hy = Math.sin(t * 13) * 0.35; T.bx = 0.15; }
    else if (mood === 'shrug') { T.lz = 0.9; T.rz = -0.9; T.lx = -0.6; T.rx = -0.6; T.hz = Math.sin(t * 3) * 0.15; }
    else if (mood === 'think') { T.rx = -2.3; T.rz = 0.55; T.hz = 0.14; T.hx = -0.08; T.lz = 0.12; legs = Math.max(0, Math.sin(t * 5)) * 0.12; }
    else if (mood === 'climb') { const s = Math.sin(t * 8); T.lx = -2.7 + s * 0.45; T.rx = -2.7 - s * 0.45; T.lz = 0.15; T.rz = -0.15; legs = s * 0.55; T.hx = -0.2; }
    else if (mood === 'point') { T.rx = -1.45; T.rz = -0.35; T.hx = Math.sin(t * 5) * 0.1; T.hy = -0.3; }
    else { T.lz = 0.1 + Math.sin(t * 1.7) * 0.04; T.rz = -0.1 - Math.sin(t * 1.7) * 0.04; T.hy = Math.sin(t * 0.6) * 0.25; T.hz = Math.sin(t * 0.9) * 0.05;
      /* SKY-R15 note (people stand still between moves): every 7 s or so a small life move, different for each person (t is offset per person) */
      const c = (t % 7.3) / 7.3;
      if (c < 0.1) { const k = Math.sin(c / 0.1 * Math.PI); T.bx = -0.06 * k; T.hz = 0.12 * k; bob = 0.04 * k; legs = 0.18 * k; }   /* shifts his weight */
      else if (c > 0.42 && c < 0.56) { const k = Math.sin((c - 0.42) / 0.14 * Math.PI); T.rx = -2.5 * k; T.rz = 0.35 * k; T.hx = -0.15 * k; T.hy = 0.35 * k; }   /* shades his eyes and looks across the gap */
      else if (c > 0.78 && c < 0.84) bob = Math.abs(Math.sin((c - 0.78) / 0.06 * Math.PI)) * 0.1; }   /* a little bounce on his toes */
    const e = Math.min(1, dt * 11); for (const n in T) a[n] += (T[n] - a[n]) * e;
    g.armL.rotation.set(a.lx, 0, a.lz); g.armR.rotation.set(a.rx, 0, a.rz);
    g.legL.rotation.x = mood === 'think' ? 0 : legs; g.legR.rotation.x = mood === 'think' ? -legs : -legs;
    g.head.rotation.set(a.hx, a.hy, a.hz); g.body.rotation.x = a.bx;
    const br = mood === 'walk' ? 0 : Math.sin(t * 2.2) * 0.012; g.body.scale.set(1 - br, 1 + br, 1 - br);
    g.body.position.y = g.hip + bob;
    g.F.smile.visible = mood !== 'oops'; g.F.oh.visible = mood === 'oops'; if (g.F.pick) g.F.pick(mood);
    return bob;
  }
  const boy = person({ shirt: 0x5f8a3e, pants: 0x2c3140, hair: 0x2a1a10, kippah: 0x2b4a9a }), guide = person({ h: 1.8, coat: 0x1c1c22, pants: 0x1c1c22, hair: 0xe9e5dc, hat: true });
  scene.add(boy); scene.add(guide);
  let boyX = -1.6, guideX = -4.2, cartX = -0.9, walk = null, cheer = 0, talk = 0, shiver = 0, oops = 0, shrug = 0, waiting = false, hop = 0;

  /* ---------- a new gap. Its width comes from a range, never from the answer; for a whole the card shows (7 + ? = 10, 11 − 8, 24 ÷ 6)
     the plank size is the whole's, so the part he knows already lies there as a stub ---------- */
  const crystal = model('game-crystal', 0.9); crystal.visible = false; scene.add(crystal);
  function newGap(it, kind) {
    const a = it.a, b = it.b, op = it.op, r = Math.random;
    const w = (kind === 'spire' ? 4.2 + r() * 1.6 : 5.2 + r() * 2.6) * (camera.aspect < 0.8 ? 0.72 : 1);   /* a phone gets shorter gaps, so the builder and his beam fill the screen (review 2) */
    const whole = op === '+?' ? b : op === '-' ? a : op === '÷' ? a : null, stub = op === '+?' ? a : op === '-' ? b : 0;
    gap = { w, it, whole, stub, u: whole ? w / whole : 0, x0: edge, kind, beam: null, stubG: null };
    if (far) road.remove(far);
    far = kind === 'spire' ? spire(Math.floor(r() * 1e6)) : island(kind === 'market' ? 13 : 8 + r() * 3, 4.4, Math.floor(r() * 1e6));
    farX = edge + w + far.userData.len / 2; far.position.set(farX + 4, -1.5, 0); road.add(far); slideT = 0;
    if (kind === 'market') market(far); else if (kind !== 'spire') { islN++; landmark(far, SETTINGS[islN % SETTINGS.length]); }
    if (stub > 0 && gap.u) { gap.stubG = beamOf(stub, () => BLUE, gap.u); gap.stubG.position.set(edge, 0, 0); road.add(gap.stubG); }
    crystal.visible = !!wantCrystal; crystal.position.set(edge + w / 2, 1.5, 0.2); crystal.userData = { k: 0, s0: crystal.userData.s0 || crystal.scale.x }; crystal.scale.setScalar(crystal.userData.s0);
    mist.position.set(edge + w / 2, -5.6, 0.5); buildSafety(edge, w);
    return gap;
  }
  let wantCrystal = false, slideT = 1;
  /* the market island at the end of the Great Gap: the stalls, the lamps and the waterfall */
  const lamps = [];
  function market(isl) {
    const len = isl.userData.len;
    const h1 = model('game-house-2', 3.1); h1.position.set(-3.2, 0, -1.3); h1.rotation.y = 0.3; isl.add(h1);
    const h2 = model('game-house-2', 2.6); h2.position.set(3.6, 0, -1.4); h2.rotation.y = -0.4; isl.add(h2);
    [[-0.6, GOLD], [1.6, BLUE]].forEach(([x, c]) => { const aw = mesh(new THREE.BoxGeometry(1.7, 0.08, 0.9), plankMat(c)); aw.position.set(x, 1.45, -0.6); aw.rotation.x = 0.25; isl.add(aw);
      [-0.75, 0.75].forEach(dx => { const p = mesh(new THREE.BoxGeometry(0.08, 1.45, 0.08), planks); p.position.set(x + dx, 0.72, -0.25); isl.add(p); });
      const tb = mesh(new THREE.BoxGeometry(1.5, 0.12, 0.6), planks); tb.position.set(x, 0.78, -0.5); isl.add(tb); });
    lamps.length = 0;
    for (let i = 0; i < 8; i++) { const l = model('game-lantern-2', 1.3); l.position.set(-len / 2 + 1 + i * (len - 2) / 7, 0, 1.4); isl.add(l);
      const glow = sprite('/pics/game-tex-goldstone.webp', 0.01, 0.01); glow.material = glowMat.clone(); glow.position.set(0, 1.25, 0); glow.scale.set(1.6, 1.6, 1); glow.visible = false; l.add(glow); lamps.push(glow); }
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
  for (let i = 0; i < 5; i++) { const m = sprite('/pics/ycb-cloud-' + (1 + i % 4) + '.webp', 6 + i, 3.6 + i * 0.5, { opacity: 0.7, fog: true }); m.position.set((i - 2) * 2.4, -i * 0.6, -1 - i * 0.4); mist.add(m); }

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
  const NET_Y = -2.6, safety = new THREE.Group(); scene.add(safety); let net = null;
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
      if (D.k >= 0.5) { go('fall'); fallJob = { g: J.g, k: 0.25 }; SND.fall(); shake = 0.25; D.vy = 2.2; J.onFall && J.onFall('short'); } }
    else if (D.ph === 'fall') { D.vy -= 15 * raw; D.y += D.vy * raw; D.x += 0.5 * raw; D.mood = 'oops';
      const ny = netAt(D.x); if (D.y <= ny) { D.y = ny; net.k = 0; net.amp0 = 0.6; go('bounce'); SND.boing(); emit(DU, D.x, ny, 0.3, 14, 2, 1);
        showRight(J.x0, Math.round(J.need / J.u), J.u, j => J.colour(j) === RED ? GOLD : J.colour(j)); } }
    else if (D.ph === 'bounce') { D.y = netAt(D.x) + Math.max(0, Math.sin(D.k * 10)) * 0.45 * Math.exp(-D.k * 3.5); D.mood = D.k < 0.55 ? 'oops' : 'shrug'; D.face = 0.4;
      if (D.k >= 1.05) { go('net'); D.xn = D.x; D.xl = edge + 0.42; D.dn = Math.max(0.35, (D.xn - D.xl) / 3); } }
    else if (D.ph === 'net') { const e = ease(Math.min(1, D.k / D.dn)); D.x = D.xn + (D.xl - D.xn) * e; D.y = netAt(D.x); D.mood = 'walk'; D.face = -Math.PI / 2; if (D.k >= D.dn) go('climb'); }
    else if (D.ph === 'climb') { const e = Math.min(1, D.k / 1.25), y0 = netAt(D.xl); D.x = D.xl; D.y = y0 + (0.02 - y0) * e; D.mood = 'climb'; D.face = -Math.PI / 2; if (D.k >= 1.25) { go('home'); talk = 1.2; } }
    else if (D.ph === 'home') { const e = ease(Math.min(1, D.k / 0.6)); D.x = D.xl + (D.xa - D.xl) * e; D.y = deckY(D.x); D.mood = D.k < 0.6 ? 'walk' : 'shrug'; D.face = D.k < 0.6 ? -Math.PI / 2 : 0.45;
      if (D.k >= 1.1) { drop = null; shrug = 0.6; shot('gap'); J.onDone('short'); } }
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
    spans.forEach(sp => { const on = boyX > sp.x0 && boyX < sp.x0 + sp.len; if (sp.k > 2.6 && !on && sp.still) return;
      sp.k += dt; sp.amp = sp.S * (1 - Math.exp(-3.2 * sp.k) * Math.cos(15 * sp.k)) + (on && walk ? 0.05 * Math.sin(Math.PI * (boyX - sp.x0) / sp.len) : 0);
      sp.still = sp.k > 2.6 && !on;
      sp.items.forEach(it => { if (it.post) return; it.o.position.y = it.by + sagAt(sp, it.bx); if (it.plank) it.o.rotation.z = -sp.amp * Math.PI / sp.len * Math.cos(Math.PI * (it.bx - sp.x0) / sp.len); });
      sp.ropes.forEach(r => { const a = r.geo.attributes.position; for (let i = 0; i < a.count; i++) a.array[i * 3 + 1] = r.base[i * 3 + 1] + sagAt(sp, r.base[i * 3]); a.needsUpdate = true; }); }); }
  let hitStop = 0, shake = 0;

  /* ---------- building: the count, then land, tip and fall, or stick out ---------- */
  let job = null, countSpeed = 1, ticker = null;
  /* v: what he typed; r: THE JUDGE's answer; onDone(kind) kind = 'land' | 'short' | 'long' */
  /* look = true: the friend's beam in "Check the beam" (3G re-review): laid across the gap so the boy sees it reach, fall short or stick out; it never falls and is not a bridge */
  function build(v, r, onDone, look, onFall) {
    if (!gap) return;   /* no gap open (a road just reset): nothing to build on */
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
    const dur = Math.min(1.05, 0.06 * shown + 0.15) / countSpeed;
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
  let stormD = 8, stormOn = false, flashT = 0, gust = 0;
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
  const eagle = model('game-eagle', 1.2); eagle.visible = false; scene.add(eagle);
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
    else if (kind === 'gap' && gap) frame(gap.x0 + gap.w / 2 - (tall ? 1.1 : 0.8), gap.w + (tall ? 3.4 : 11), band - 0.5);
    else if (kind === 'cross') frame(boyX + 3, tall ? 10 : 16, band - 0.5);
    else if (kind === 'react' && gap) { const cx = gap.x0 + Math.min(gap.w * 0.45, 3) - (tall ? 0.2 : 0); frame(cx, tall ? 6.4 : 10, 0); cam.tp.y = 1.1 + cam.tp.z * 0.06; cam.tl.y = tall ? -1.0 : -0.8; }
    else if (kind === 'rim' && gap) { frame(gap.x0 + gap.w * 0.7, tall ? 7.5 : 12, 0); cam.tp.y = 1.4 + cam.tp.z * 0.06; cam.tl.y = tall ? -0.6 : -0.3; }
    else if (kind === 'wide') frame(edge + 4, tall ? 22 : 34, 0.05);
    else if (kind === 'finale' && far) { cam.tp.set(far.position.x - 4, 7, 24); cam.tl.set(far.position.x + 1, 2.5, 0); }
  }
  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = camera.aspect < 0.8 ? 58 : 40; camera.updateProjectionMatrix(); shot(shotKind); }
  addEventListener('resize', resize);

  /* ---------- sounds of the world (made in code; the game may also play recorded ones) ---------- */
  const SND = { tick() {}, thunk() {}, fall() {}, thunder() {}, chime() {}, step() {}, creak() {}, boing() {} };

  /* ---------- the loop ---------- */
  let t = 0, last = performance.now(), slowT = 0, dusk = 0, duskT = 0, darkT = 0;
  function cross(onDone) {   /* he walks over his beam to the far side, by the edge where the next gap opens (his cart rolls after him) */
    const fx = far ? farX : edge, fl = far ? far.userData.len : 0, kind = gap && gap.kind;
    const x1 = !far ? edge : kind === 'spire' ? fx - 0.2 : kind === 'market' ? fx - fl / 2 + 3 : fx + fl / 2 - 2.4;
    walk = { k: 0, x0: boyX, x1, onDone, g0: guideX }; shot('cross'); }
  function loop(now) {
    requestAnimationFrame(loop);
    const raw = Math.min((now - last) / 1000, 0.25), dt = Math.min(raw, 0.05); last = now;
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
    if (drop) stepDrop(raw); if (tip) stepTip(raw); stepNet(dt);
    if (hollow.children.length) { hollow.userData.t += dt; const pulse = 0.65 + 0.35 * Math.sin(hollow.userData.t * 5); hollow.children.forEach(c => { const o = c.userData.o; if (c.isSprite) c.material.opacity = (o || 0.75) * pulse; else if (c.material && c.material.opacity < 1 && !c.isLineSegments) c.material.opacity = o ? o * (0.8 + 0.2 * pulse) : 0.2 + 0.18 * pulse; }); }
    /* the walk across */
    if (walk) { walk.k += raw / (Math.max(1.1, (walk.x1 - walk.x0) / 5.5)); const e = ease(walk.k); boyX = walk.x0 + (walk.x1 - walk.x0) * e; guideX = walk.g0 + (walk.x1 - 2.6 - walk.g0) * ease(walk.k - 0.15);
      cartX = boyX + 0.75; shot('cross');
      if (walk.k >= 1.15) { const W = walk; walk = null; arrive(); W.onDone && W.onDone(); } }
    const ph = t * 11, bm = drop ? drop.mood : walk ? 'walk' : cheer > 0 ? 'cheer' : oops > 0 ? 'oops' : shrug > 0 ? 'shrug' : waiting ? 'think' : 'idle';
    pose(boy, bm, t, dt, ph); pose(guide, walk && walk.k > 0.15 && walk.k < 1.12 ? 'walk' : talk > 0 ? 'point' : 'idle', t + 1.3, dt, ph + 1.2);
    hop = Math.max(0, hop - dt * 2.6); const hy = Math.sin(Math.min(1, hop / 0.6) * Math.PI) * 0.5 * (hop > 0 ? 1 : 0);
    if (drop) { boy.position.set(drop.x, drop.y, 0.2); boy.rotation.y += (drop.face - boy.rotation.y) * Math.min(1, dt * 10); }
    else { boy.position.set(boyX + (oops > 0 ? -Math.min(0.5, (1.6 - oops) * 1.2) : 0), deckY(boyX) + hy, 0.2);
    boy.rotation.y += ((walk ? Math.PI / 2 : bm === 'think' ? 0.75 : 0.45) - boy.rotation.y) * Math.min(1, dt * 8) + (shiver > 0 ? Math.sin(t * 50) * 0.05 : 0); }
    guide.position.set(guideX, deckY(guideX), -0.6); guide.rotation.y += ((walk && walk.k < 1.12 ? Math.PI / 2 : 0.6) - guide.rotation.y) * Math.min(1, dt * 6);
    cart.position.x = cartX; cart.position.y = deckY(cartX); cwheels.forEach(w => w.rotation.y = -cartX / 0.33);
    oops = Math.max(0, oops - dt); shrug = Math.max(0, shrug - dt);
    cheer = Math.max(0, cheer - dt); talk = Math.max(0, talk - dt); shiver = Math.max(0, shiver - dt);
    /* the crystal over the gap bobs and turns; taken, it flies to the boy */
    if (crystal.visible) { const c = crystal.userData; if (c.take) { c.k += dt * 1.6; crystal.position.lerp(new THREE.Vector3(boyX, 1.6, 0.4), Math.min(1, dt * 6)); crystal.scale.multiplyScalar(0.97); if (c.k > 1) { crystal.visible = false; crystal.scale.setScalar(crystal.userData.s0 || 1); } }
      else if (c.lose) { c.k += dt; crystal.position.y += dt * 2.5; crystal.material && (crystal.material.opacity = 1 - c.k); if (c.k > 1.2) crystal.visible = false; }
      else { crystal.position.y = 1.5 + Math.sin(t * 2) * 0.15; crystal.rotation.y += dt * 1.5; if (t % 0.3 < dt) emit(CR, crystal.position.x, crystal.position.y, crystal.position.z, 2, 0.5, 0.6); } }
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
    scene.fog.color.copy(DAY.fog).lerp(EVE.fog, duskT); sun.color.copy(DAY.sun).lerp(EVE.sun, duskT); hemi.color.copy(DAY.hemi).lerp(EVE.hemi, duskT);
    sun.intensity = 2.7 - near * 1.2; skyU.sunDir.value.set(0.45, 0.25 - duskT * 0.17, -0.86).normalize();
    sun.position.set(boyX + 14, 22 - duskT * 12, 12); sun.target.position.set(boyX + 4, 0, 0);
    /* lamps, sails, clouds, falls, growing pieces, the eagle, the rainbow, the walkers */
    sails.forEach(s => s.rotation.z -= dt * 1.7);
    sway.forEach(p => { p.rotation.z = Math.sin(t * 1.4 + p.userData.ph) * 0.035 + Math.sin(t * 3.1 + p.userData.ph) * 0.01 + (gust > 0 ? Math.sin(t * 6) * 0.05 : 0); p.rotation.x = Math.sin(t * 1.1 + p.userData.ph) * 0.02; });
    clouds.forEach(c => { c.position.x += c.userData.v * dt; if (c.position.x > camera.position.x + 260) c.position.x -= 520; });
    seaM.map.offset.x += dt * 0.004; if (falls) falls.offset.y += dt * 0.6;
    for (let i = grows.length - 1; i >= 0; i--) { const g = grows[i]; g.t += raw * 4; g.o.scale.copy(g.s).multiplyScalar(Math.max(0.001, ease(g.t))); if (g.t >= 1) grows.splice(i, 1); }
    if (eagle.visible) { const a = t * 0.5; eagle.position.set(boyX + 3 + Math.cos(a) * 7, 5 + Math.sin(t) * 0.6, -3 + Math.sin(a) * 4); eagle.rotation.y = -a; eagle.rotation.z = 0.3; }
    if (rainbow.material.opacity > 0 && rainbow.material.opacity < 0.55) rainbow.material.opacity += dt * 0.25;
    walkers.forEach(w => { w.k += raw * w.v; let x = w.x0 + Math.max(0, w.k) * 2.2, done = false; if (far && x > far.position.x - 1 + w.end) { x = far.position.x - 1 + w.end; done = true; }
      w.o.position.x = x; w.o.position.y = deckY(x); w.o.rotation.y += ((done ? 0.3 : Math.PI / 2) - w.o.rotation.y) * Math.min(1, dt * 5); pose(w.o, done ? 'cheer' : w.k > 0 ? 'walk' : 'idle', t + w.x0, dt, w.k * 6 * 1.8 + w.x0); });
    stepPool(DU, dt, 1); stepPool(GL, dt, 4); stepPool(CR, dt, -0.3);
    cam.pos.lerp(cam.tp, Math.min(1, raw * 2.2)); cam.look.lerp(cam.tl, Math.min(1, raw * 2.6));
    camera.position.copy(cam.pos); camera.lookAt(cam.look);
    if (shake > 0.002) { camera.position.x += (Math.random() - 0.5) * shake; camera.position.y += (Math.random() - 0.5) * shake; shake *= Math.exp(-dt * 9); }
    sky.position.copy(camera.position);
    seaG.position.x = camera.position.x * 0.9;
    back.position.x = camera.position.x * 0.6;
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
  let railsOn = false, lampsOn = false;
  const ropeM = new THREE.MeshStandardMaterial({ map: T('rope', 8, 1), roughness: 1 });
  function railsFor(g, x0, len) {
    if (!railsOn && !lampsOn) return;
    if (railsOn) [-0.7, 0.7].forEach(z => { const r = mesh(new THREE.CylinderGeometry(0.035, 0.035, len, 6), ropeM, false); r.rotation.z = Math.PI / 2; r.position.set(len / 2, 0.75, z); g.add(r);
      for (let x = 0; x <= len + 0.01; x += Math.max(0.8, len / 6)) { const p = mesh(new THREE.BoxGeometry(0.07, 0.8, 0.07), planks, false); p.position.set(x, 0.4, z); g.add(p); } });
    if (lampsOn) { const l = model('game-lantern-2', 1.1); l.position.set(len, 0.15, 0.85); g.add(l); const gl2 = new THREE.Sprite(glowMat.clone()); gl2.scale.set(1.4, 1.4, 1); gl2.position.set(len, 1.2, 0.85); g.add(gl2); }
  }

  startRoad(); resize(); shot('title');
  requestAnimationFrame(loop);
  const proj = new THREE.Vector3();
  return {
    shot, newGap, build, fix, cross, look: (v, r, cb) => build(v, r, cb, true),
    reset() { walk = null; job = null; fallJob = null; drop = null; tip = null; startRoad();   /* a new road: the old road's walk or beam never lands on it (G6) */ stormOn = false; stormD = 9; dusk = 0; gust = 0; rainbow.material.opacity = 0; walkers.forEach(w => scene.remove(w.o)); walkers.length = 0; crystal.visible = false; while (hollow.children.length) hollow.remove(hollow.children[0]); },
    gap() { return gap && { w: gap.w, kind: gap.kind, whole: gap.whole, stub: gap.stub }; },
    set band(v) { band = v; if (shotKind === 'gap' || shotKind === 'cross') shot(shotKind); }, get band() { return band; },
    /* the storm: on/off, how far behind him (2 close .. 10 far) */
    storm(on, d) { stormOn = on; if (d != null) stormD = Math.max(1.6, Math.min(12, d)); return stormD; },
    surge() { stormD = 2.6; flashT = 0.25; darkT = 1.5; gust = 3; SND.thunder(); },
    flash() { flashT = 0.25; SND.thunder(); },
    gust(n) { gust = n; }, gustStep() { if (gust > 0) gust--; return gust; },
    dusk(k) { dusk = Math.max(0, Math.min(1, k)); },
    /* the crystal over the next gap (a fast right answer takes it) */
    crystalNext(on) { wantCrystal = on; },
    grab() { if (!crystal.visible || crystal.userData.take || crystal.userData.lose) return false; crystal.userData.take = true; crystal.userData.k = 0; emit(CR, crystal.position.x, crystal.position.y, 0.2, 30, 3, 3); SND.chime(); return true; },
    lose() { if (!crystal.visible) return; crystal.userData.lose = true; crystal.userData.k = 0; },
    cheer() { cheer = 1.4; }, talk() { talk = 2.2; }, wait(on) { waiting = !!on; },
    upgrades(u) { railsOn = !!u.rails; lampsOn = !!u.lamps; countSpeed = u.fast ? 1.7 : 1; eagle.visible = !!u.eagle; goldBeams = !!u.gold; },
    /* the finale: the market's lamps light, one for each crystal; the villagers cross his road; a rainbow over the Great Gap */
    finale(nLamps) {
      lamps.forEach((l, i) => setTimeout(() => { l.visible = i < Math.max(1, nLamps); if (l.visible) SND.chime(); }, 300 + i * 260));
      rainbow.position.set(far ? far.position.x - 8 : boyX, -6, -14); rainbow.material.opacity = 0.01;
      const who = [{ h: 1.8, coat: 0x2a2630, pants: 0x1c1c22, hair: 0x5a4030, hat: true }, { shirt: 0x3b6fc4, pants: 0x2c3140, kippah: 0x1d2a55 }, { h: 1.75, coat: 0x23262e, pants: 0x1c1c22, hair: 0x9a8a7a, hat: true },
        { shirt: 0xe08a2e, pants: 0x3a3226, hair: 0xb07a3a, kippah: 0x2b4a9a }, { h: 1.25, shirt: 0x7a4ab0, pants: 0x2c3140, hair: 0x2a1a10, kippah: 0x6a2a2a }];
      who.forEach((n, i) => { const o = person(n); o.rotation.y = Math.PI / 2; o.position.set(boyX - 14 - i * 2.2, 0, 0.2 - (i % 2) * 0.9); scene.add(o); walkers.push({ o, x0: o.position.x, k: -i * 0.25, v: 1.2, end: 3 + i * 1.3 }); });
      emit(GL, boyX, 1, 0.5, 120, 6, 6); cheer = 3;
    },
    sounds(s) { Object.assign(SND, s); },
    screenOf(what) { let p; if (what === 'boy') p = new THREE.Vector3(boyX, 1.8, 0); else if (gap) p = new THREE.Vector3(gap.x0 + gap.w, 0.3, 0); else p = new THREE.Vector3(boyX + 2, 1, 0);
      proj.copy(p).project(camera); const r = canvas.getBoundingClientRect(); return { x: r.left + (proj.x + 1) / 2 * r.width, y: r.top + (1 - proj.y) / 2 * r.height }; },
    busy() { return !!(job || walk || fallJob || drop || tip); },
    stats() { return { pr, edge, boyX, stormD, drops, tips, dropPh: drop && drop.ph, gap: gap && { w: gap.w, kind: gap.kind }, bridges: bridges.length, calls: renderer.info.render.calls }; }
  };
}
