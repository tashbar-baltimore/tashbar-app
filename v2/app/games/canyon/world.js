/* v2/app/games/canyon/world.js: THE CANYON WINGS world (seat ADV-CANYON, 2026-12-24).
   One long winding red-rock canyon the stunt plane flies down (the camera looks down -z). The canyon never runs out: the land is
   four chunks of 300 m that move ahead of the plane as it flies (the same land every time at the same place, so a question that
   comes back has room). Three legs: the RED NARROWS (morning), ARCH ALLEY (noon, great stone arches over the canyon), the HOODOO RUN
   (sunset, rock pillars and gusts of wind).
   Dot's library art only (RULES 17): the canyon sky panorama, the painted textures (canyon rock, sand, water) and the library models
   (Zeidy's red plane, the sandstone gate, rocks, the canyon arch and pillar). Code adds only the shape of the land, light, rings of
   light and sparks. Cost: 4 land chunks (about 11k triangles each), instanced rocks and pillars, one shadow light at most, no post passes. */
import GFX from '../../stage/gfx-kit.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
const THREE = GFX.THREE, { clamp, lerp } = GFX;

const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, z) { const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  return lerp(lerp(hash(ix, iz), hash(ix + 1, iz), ux), lerp(hash(ix, iz + 1), hash(ix + 1, iz + 1), ux), uz); }
const fbm = (x, z) => vnoise(x, z) * 0.6 + vnoise(x * 2.1, z * 2.1) * 0.28 + vnoise(x * 4.3, z * 4.3) * 0.12;

export const FLOOR = 22;   /* half the width of the canyon floor (m); the plane flies inside +-FLOOR */
/* the canyon's middle at depth z */
export function canyonX(z) { return 26 * Math.sin(z / 190) + 11 * Math.sin(z / 71 + 1.3); }
/* the height of the land at (x, z): a sandy floor with a creek, terraced red walls, mesa tops, far buttes */
export function ground(x, z) {
  const d = Math.abs(x - canyonX(z)), m = fbm(x * 0.03, z * 0.03);
  let h = (m - 0.5) * 1.2;
  const raw = smooth(FLOOR - 1, FLOOR + 14, d) * (58 + m * 14) + smooth(FLOOR + 14, FLOOR + 40, d) * 8;
  const step = Math.floor(raw / 9) * 9 + smooth(0.55, 1, (raw / 9) % 1) * 9;   /* the ledges of the red rock */
  h += lerp(raw, step, 0.65);
  h += smooth(150, 230, d) * (20 + fbm(x * 0.012, z * 0.012) * 50);   /* far buttes */
  h -= smooth(4.5, 1.5, d) * 1.4;   /* the creek */
  return h;
}

export async function makeWorld(o) {
  const canvas = o.canvas;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.5, 1500);
  const Q = GFX.quality(renderer, { key: 'canyon' });
  const texL = new THREE.TextureLoader();
  const tex = (u, r) => { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (r) t.repeat.set(r, r); return t; };

  /* ---------- sky: Dot's canyon panorama on a far cylinder; the light walks from morning to sunset leg by leg ---------- */
  const skyT = tex('/pics/game-race-pano-canyon.webp'); skyT.wrapS = THREE.MirroredRepeatWrapping; skyT.repeat.set(4, 1);
  const sky = new THREE.Mesh(new THREE.CylinderGeometry(1200, 1200, 800, 48, 1, true), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false }));
  sky.position.y = 250; sky.renderOrder = -2; scene.add(sky);
  const TIMES = [   /* fog, sky behind, hemi sky, hemi ground, sun colour, sun power, sky tint */
    { fog: 0xe9c7a4, bg: 0x8fb6dc, hs: 0xfff0dc, hg: 0x8a4a2a, sun: 0xfff1d6, sp: 2.2, tint: 0xffffff },
    { fog: 0xf0d2b0, bg: 0x86b4e2, hs: 0xffffff, hg: 0x9a5a34, sun: 0xffffff, sp: 2.5, tint: 0xffffff },
    { fog: 0xf0a878, bg: 0xf0a070, hs: 0xffd2a8, hg: 0x7a3a26, sun: 0xffb070, sp: 2.0, tint: 0xffc9a0 }];
  scene.background = new THREE.Color(TIMES[0].bg); scene.fog = new THREE.Fog(TIMES[0].fog, 140, 620);

  const hemi = new THREE.HemisphereLight(TIMES[0].hs, TIMES[0].hg, 1.0); scene.add(hemi);
  const sun = new THREE.DirectionalLight(TIMES[0].sun, TIMES[0].sp); scene.add(sun, sun.target);
  Q.shadowLight(sun, 24);

  /* ---------- the land: four chunks that move ahead of the plane ---------- */
  const CH = 300, WID = 380, NX = 76, NZ = 75;
  const sand = tex('/pics/game-tex-sand.webp'), rock = tex('/pics/game-tex-canyon.webp');
  const landMat = new THREE.MeshLambertMaterial({ map: sand, vertexColors: true });
  landMat.onBeforeCompile = (sh) => {
    sh.uniforms.rockMap = { value: rock };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * normal);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D rockMap; varying vec3 vWP; varying vec3 vWN;')
      .replace('#include <map_fragment>', `
        vec4 gS = texture2D(map, vWP.xz / 14.0);
        vec3 aN = abs(vWN); vec2 sideUv = vec2(aN.x > aN.z ? vWP.z : vWP.x, vWP.y) / 26.0;
        vec4 gR = texture2D(rockMap, sideUv);
        vec4 gTop = mix(gS, texture2D(rockMap, vWP.xz / 60.0), 0.45) * vec4(1.0, 0.86, 0.74, 1.0);   /* the mesa tops: red sand over rock */
        float steep = smoothstep(0.86, 0.6, vWN.y);
        vec4 gF = mix(gS, gTop, smoothstep(14.0, 40.0, vWP.y));
        diffuseColor *= mix(gF, gR, steep);`);
  };
  const waterT = tex('/pics/game-tex-water.webp');
  const waterMat = new THREE.MeshLambertMaterial({ map: waterT, color: 0xa8d4d0, transparent: true, opacity: 0.9 });
  const land = [];
  function buildLand(c) {
    const z1 = -c.k * CH + 20, g = c.mesh.geometry, P = g.attributes.position, col = g.attributes.color.array;
    for (let i = 0; i < P.count; i++) { const ix = i % (NX + 1), iz = Math.floor(i / (NX + 1)), z = z1 - (CH + 20) + iz * (CH + 20) / NZ, cx = canyonX(z), x = cx + (ix / NX - 0.5) * WID, h = ground(x, z);
      P.setXYZ(i, x, h, z); const k = 0.86 + fbm(x * 0.05 + 7, z * 0.05) * 0.28; col[i * 3] = k; col[i * 3 + 1] = k * 0.97; col[i * 3 + 2] = k * 0.95; }
    P.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); g.computeBoundingBox();
    /* the creek: a ribbon down the middle */
    const W = c.water.geometry.attributes.position;
    for (let j = 0; j <= 50; j++) { const z = z1 - j * (CH + 20) / 50, x = canyonX(z); W.setXYZ(j * 2, x - 3.2, -0.35, z); W.setXYZ(j * 2 + 1, x + 3.2, -0.35, z); }
    W.needsUpdate = true; c.water.geometry.computeBoundingSphere();
    if (c.props) placeProps(c);
  }
  function waterGeo() { const pts = new Float32Array(51 * 2 * 3), uv = [], idx = [];
    for (let j = 0; j <= 50; j++) { uv.push(0, j * 1.6, 1, j * 1.6); if (j < 50) { const a = j * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pts, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(51 * 2 * 3).fill(0).map((v, i) => (i % 3 === 1 ? 1 : 0)), 3)); return g; }
  for (let i = 0; i < 4; i++) {
    const g = new THREE.PlaneGeometry(1, 1, NX, NZ); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3));
    const mesh = new THREE.Mesh(g, landMat); mesh.receiveShadow = true; scene.add(mesh);
    const water = new THREE.Mesh(waterGeo(), waterMat); scene.add(water);
    land.push({ k: -1, mesh, water, props: null });
  }

  /* ---------- models ---------- */
  const gl = new GLTFLoader(), M = {};
  /* every file named in full, so v2/build.js copies it (the painted models also wear /pics/game-tex-goldstone.webp /pics/game-tex-granite.webp
     /pics/game-tex-canyon.webp /pics/game-tex-lacquer.webp /pics/game-tex-brass.webp, named inside their .glb) */
  const FILES = { 'game-plane-2': '/models/game-plane-2.glb', 'game-gate-2': '/models/game-gate-2.glb', 'game-rock-2': '/models/game-rock-2.glb',
    'game-canyon-arch-2': '/models/game-canyon-arch-2.glb', 'game-canyon-pillar-2': '/models/game-canyon-pillar-2.glb', 'game-fern-2': '/models/game-fern-2.glb', 'game-eagle': '/models/game-eagle.glb' };
  const load = (u) => new Promise((ok) => gl.load(u, (g) => ok(g.scene), undefined, () => ok(null)));
  const names = Object.keys(FILES);
  (await Promise.all(names.map((n) => load(FILES[n])))).forEach((m, i) => { M[names[i]] = m; });
  Object.values(M).forEach((m) => { if (m) m.traverse((c) => { if (c.isMesh) { c.castShadow = false; c.receiveShadow = false; if (c.material && c.material.map) c.material.map.colorSpace = THREE.SRGBColorSpace; } }); });
  /* the rocks wear the red canyon colour here */
  if (M['game-rock-2']) M['game-rock-2'].traverse((c) => { if (c.isMesh) { c.material = c.material.clone(); c.material.color.setHex(0xd9906a); } });
  if (M['game-fern-2']) M['game-fern-2'].traverse((c) => { if (c.isMesh) { c.material = c.material.clone(); c.material.color.setHex(0xa8b070); } });   /* desert scrub */

  /* props per land chunk: rocks on the floor and the ledges, scrub, hoodoo pillars up on the rims (instanced; moved with the chunk) */
  const PROPS = [['game-rock-2', 34, [1.4, 4.5]], ['game-fern-2', 26, [1.2, 2.2]], ['game-canyon-pillar-2', 7, [0.9, 1.6]]];
  let rs = 11; const R = () => { rs = (rs * 16807) % 2147483647; return (rs - 1) / 2147483646; };
  function placeProps(c) {
    rs = 1000 + c.k * 7919; const z1 = -c.k * CH;
    c.props.forEach(({ P, n, sc, id }) => { let made = 0, tries = 0;
      while (made < n && tries++ < n * 30) { const z = z1 - R() * CH, cx = canyonX(z), u = (R() - 0.5) * 2 * (id === 'game-canyon-pillar-2' ? 150 : 110), x = cx + u, d = Math.abs(u), h = ground(x, z);
        if (id === 'game-canyon-pillar-2' && d < FLOOR + 40) continue;   /* pillars stand on the rims (the Hoodoo Run's own pillars stand in the canyon) */
        if (id !== 'game-canyon-pillar-2' && d < 7) continue;   /* not in the creek */
        if (id === 'game-fern-2' && (d > FLOOR + 3 && h < 50)) continue;   /* scrub on the floor and the mesa tops */
        P.place(made++, x, h - 0.3, z, R() * 6.28, sc[0] + R() * (sc[1] - sc[0])); }
      for (let i = made; i < n; i++) P.place(i, 0, -999, 0, 0, 0.001); });   /* none left at the origin */
  }
  land.forEach((c) => { c.props = PROPS.filter(([id]) => M[id]).map(([id, n, sc]) => ({ id, n, sc, P: GFX.propsFromModel(scene, M[id], n, Q) })); });
  function keepLand(z) {   /* the chunk the plane is in, one behind, two ahead (rows run far to near, so the land faces up) */
    const k0 = Math.max(0, Math.floor((-z - 60) / CH)), want = [k0, k0 + 1, k0 + 2, k0 + 3];
    const free = land.filter((c) => want.indexOf(c.k) < 0);
    want.forEach((k) => { if (!land.some((c) => c.k === k)) { const c = free.shift(); c.k = k; buildLand(c); } });
  }

  /* ---------- the plane (Zeidy's red bush plane, flown as a stunt plane) ---------- */
  const plane = new THREE.Group(); scene.add(plane);
  let prop = null;
  if (M['game-plane-2']) { const p = M['game-plane-2'].clone(); const b = new THREE.Box3().setFromObject(p), s = new THREE.Vector3(); b.getSize(s);
    p.scale.setScalar(8.5 / Math.max(s.x, s.z)); p.position.y = -s.y * 8.5 / Math.max(s.x, s.z) * 0.45; plane.add(p); p.traverse((c) => { if (c.name === 'prop') prop = c; }); }
  const lamp = new THREE.PointLight(0xffd27a, 0, 24); lamp.position.set(0, 2, 3); plane.add(lamp);
  /* the smoke trail of a stunt: small soft puffs */
  const trailN = 60, trail = []; const puffGeo = new THREE.SphereGeometry(0.7, 6, 4);
  for (let i = 0; i < trailN; i++) { const m = new THREE.Mesh(puffGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; scene.add(m); trail.push({ m, t: 0 }); }
  let trailK = 0;

  /* ---------- the gates (Dot's sandstone gate, big), the rings of light, the arches and the hoodoo pillars of the course ---------- */
  const ringGeo = new THREE.TorusGeometry(4.2, 0.42, 10, 40);
  const L = GFX.labels(camera, o.labels, { ref: 30, minPx: 0 });
  const api = { renderer, scene, camera, Q, labels: L, models: M, ground, canyonX, plane, CH };
  api.gate = (s) => { const g = M['game-gate-2'] ? M['game-gate-2'].clone() : new THREE.Group(); g.scale.setScalar(s || 3.2); scene.add(g); return g; };
  api.ring = (color) => { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92, fog: false })); scene.add(m); return m; };
  api.clone = (n, s) => { const m = M[n] ? M[n].clone() : new THREE.Group(); if (s) m.scale.setScalar(s); scene.add(m); return m; };
  api.drop = (m) => { if (m) scene.remove(m); };
  api.part = (m, name) => { let f = null; m.traverse((c) => { if (!f && c.name === name) f = c; }); return f; };
  api.puff = (p) => { const t = trail[trailK++ % trailN]; t.m.position.copy(p); t.m.visible = true; t.t = 1; t.m.scale.setScalar(1); };
  api.lamp = (on) => { lamp.intensity = on ? 2.2 : 0; };
  /* the eagles: two circle high over each leg (scenery, and something to look at; they never block a gate) */
  api.eagles = [];
  if (M['game-eagle']) for (let i = 0; i < 3; i++) { const e = M['game-eagle'].clone(); e.scale.setScalar(2.2); scene.add(e); const wings = []; e.traverse((c) => { if (/wing/i.test(c.name)) wings.push(c); }); api.eagles.push({ m: e, wings, ph: i * 2.1 }); }

  /* ---------- the light of the leg ---------- */
  let tod = 0, todWant = 0; api.setLeg = (n) => { todWant = clamp(n, 0, 2); };
  const cA = new THREE.Color(), cB = new THREE.Color();
  const mixC = (k, f) => { const i = Math.min(1, Math.floor(k)), j = Math.min(2, i + 1), t = k - i; return cA.setHex(TIMES[i][f]).lerp(cB.setHex(TIMES[j][f]), t); };

  /* ---------- the frame ---------- */
  let t = 0;
  api.tick = (dt, focus, speed) => {
    t += dt; keepLand(focus.z);
    tod = lerp(tod, todWant, clamp(dt * 0.4, 0, 1));
    scene.fog.color.copy(mixC(tod, 'fog')); scene.background.copy(mixC(tod, 'bg')); hemi.color.copy(mixC(tod, 'hs')); hemi.groundColor.copy(mixC(tod, 'hg'));
    sun.color.copy(mixC(tod, 'sun')); sky.material.color.copy(mixC(tod, 'tint'));
    sun.intensity = lerp(TIMES[Math.min(1, Math.floor(tod))].sp, TIMES[Math.min(2, Math.floor(tod) + 1)].sp, tod % 1);
    sun.position.set(focus.x + lerp(60, -90, tod / 2), focus.y + lerp(120, 60, tod / 2), focus.z + 40); sun.target.position.copy(focus);
    sky.position.x = focus.x; sky.position.z = focus.z;
    waterT.offset.y += dt * 0.3;
    if (prop) prop.rotation.z += dt * (30 + (speed || 0) * 1.2);
    for (const p of trail) if (p.t > 0) { p.t -= dt * 0.7; p.m.material.opacity = Math.max(0, p.t) * 0.75; p.m.scale.setScalar(1 + (1 - p.t) * 2.2); if (p.t <= 0) p.m.visible = false; }
    api.eagles.forEach((e, i) => { const a = t * 0.25 + e.ph, z = focus.z - 160 - i * 70; e.m.position.set(canyonX(z) + Math.sin(a) * 40, 62 + i * 6, z + Math.cos(a) * 30);
      e.m.rotation.y = -a; e.wings.forEach((w, j) => { w.rotation.z = Math.sin(t * 5 + i) * 0.35 * (j % 2 ? -1 : 1); }); });
  };
  api.resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  api.render = () => { renderer.render(scene, camera); L.update(); };
  keepLand(0);
  return api;
}
