/* v2/app/games/jungle/world.js: THE JUNGLE RESCUE world (seat ADV-JUNGLE, 2026-12-24).
   One continuous valley the helicopter flies through, south to north (the camera looks down -z):
     the FLOOD MEADOW (stage 1, the first survey grid, the river on its east side) -> the WATERFALL GORGE (stage 2: cliffs, the river, camps
     on the banks, a fallen log and eagles to fly round) -> the WATERFALL (a 40 m climb in its mist) -> the STORM RIDGE (stage 3: the second
     survey grid on the plateau, peaks all round, rain, lightning and wind).
   Dot's library art only (RULES 17): the sky panoramas, the painted textures (meadow, cliff rock, granite, water, bark) and the library
   models (jungle tree, palm, fern, rock, lantern posts on the grid axes, crate with its parachute, eagle, the boy and the guide). Code adds
   only the shape of the land, movement, light, rings of light and sparks. Cost: one terrain mesh, instanced trees (fewer at low quality),
   one shadow light at most, no post passes. */
import GFX from '../../stage/gfx-kit.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
const THREE = GFX.THREE, { clamp, lerp } = GFX;

export const GRIDS = {
  find: { x0: -40, z0: -40, s: 10, h: 0 },        /* point (x, y) -> world (x0 + s*x, h, z0 - s*y) */
  storm: { x0: -40, z0: -875, s: 10, h: 40 }
};
export const ZONES = { gorge0: -165, fall: -830, end: -1110 };
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, z) { const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  return lerp(lerp(hash(ix, iz), hash(ix + 1, iz), ux), lerp(hash(ix, iz + 1), hash(ix + 1, iz + 1), ux), uz); }
const fbm = (x, z) => vnoise(x, z) * 0.6 + vnoise(x * 2.1, z * 2.1) * 0.28 + vnoise(x * 4.3, z * 4.3) * 0.12;

/* the river's middle at depth z */
export function riverX(z) {
  const meadow = 58 + 6 * Math.sin(z / 35), gorge = 14 * Math.sin((z + 150) / 70);
  return lerp(meadow, gorge, smooth(-140, -230, z));
}
/* the height of the land at (x, z) */
export function ground(x, z) {
  const m = fbm(x * 0.025, z * 0.025) * 14;
  /* the flood meadow: flat inside x -72..72, z 40..-150, rising to wooded hills */
  const dM = Math.max(Math.abs(x) - 72, z - 40, -150 - z, 0);
  const hMeadow = smooth(0, 70, dM) * (22 + m) + Math.max(0, Math.abs(x) - 130) * 0.45;
  /* the gorge: a floor 52 m wide along the river, then cliffs */
  const d = Math.abs(x - riverX(z));
  const hGorge = smooth(26, 44, d) * (46 + m * 1.3) + smooth(44, 130, d) * 22;
  /* the plateau above the falls: flat round the second grid, peaks behind */
  const dP = Math.max(Math.abs(x) - 70, -990 - z, z + 840, 0);
  const hPlat = 40 + smooth(0, 70, dP) * (34 + m * 2.2) + smooth(-990, -1080, z) * 40;
  let h = lerp(hMeadow, hGorge, smooth(-150, -195, z));
  h = lerp(h, hPlat, smooth(ZONES.fall + 4, ZONES.fall - 4, z));
  const base = z < ZONES.fall ? 40 : 0, dr = Math.abs(x - riverX(z));
  if (h < base + 3) h -= smooth(9, 3.5, dr) * 2.2;   /* the river's channel */
  return h;
}

export async function makeWorld(o) {
  const canvas = o.canvas;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 1, 0.5, 1400);
  const Q = GFX.quality(renderer, { key: 'jungle' });
  const texL = new THREE.TextureLoader();
  const tex = (u, r) => { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (r) t.repeat.set(r, r); return t; };

  /* ---------- sky: Dot's panoramas on a far cylinder, mirror-wrapped; the storm sky fades in on the ridge ---------- */
  const SKY = { day: { pano: '/pics/game-race-pano-forest.webp', fog: 0xbfd6d8, sky: 0x6f9fd3 }, storm: { pano: '/pics/game-rescue-pano-storm.webp', fog: 0x7d8898, sky: 0x4a5668 } };
  const skyMat = (p) => { const t = tex(p); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.set(4, 1); return new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, transparent: true, depthWrite: false }); };
  const skyGeo = new THREE.CylinderGeometry(1100, 1100, 760, 48, 1, true);
  const skyDay = new THREE.Mesh(skyGeo, skyMat(SKY.day.pano)), skyStorm = new THREE.Mesh(skyGeo, skyMat(SKY.storm.pano));
  skyDay.position.y = skyStorm.position.y = 230; skyStorm.material.opacity = 0; skyDay.renderOrder = -2; skyStorm.renderOrder = -1;
  scene.add(skyDay, skyStorm);
  scene.background = new THREE.Color(SKY.day.sky); scene.fog = new THREE.Fog(SKY.day.fog, 120, 560);

  /* ---------- light ---------- */
  const hemi = new THREE.HemisphereLight(0xdcecff, 0x4a5a2a, 1.05); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.1); sun.position.set(60, 120, 40); scene.add(sun, sun.target);
  Q.shadowLight(sun, 26);

  /* ---------- the land: one mesh, meadow paint on the flat, cliff rock on the steep (picked in the shader by the slope) ---------- */
  const W = 420, D = 1180, nx = 84, nz = 236, z0 = 60;
  const lg = new THREE.PlaneGeometry(W, D, nx, nz); lg.rotateX(-Math.PI / 2); lg.translate(0, 0, z0 - D / 2);
  const P = lg.attributes.position, colr = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), h = ground(x, z); P.setY(i, h);
    const k = 0.86 + fbm(x * 0.05 + 7, z * 0.05) * 0.3, wet = smooth(14, 5, Math.abs(x - riverX(z)));
    colr[i * 3] = k * (1 - wet * 0.18); colr[i * 3 + 1] = k; colr[i * 3 + 2] = k * (1 - wet * 0.1); }
  lg.setAttribute('color', new THREE.BufferAttribute(colr, 3)); lg.computeVertexNormals();
  const meadow = tex('/pics/game-tex-meadow.webp'), rock = tex('/pics/game-tex-cliffrock.webp'), granite = tex('/pics/game-tex-granite.webp');
  const landMat = new THREE.MeshLambertMaterial({ map: meadow, vertexColors: true, color: 0xb7d39a });
  landMat.onBeforeCompile = (sh) => {
    sh.uniforms.rockMap = { value: rock }; sh.uniforms.graniteMap = { value: granite };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * normal);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D rockMap; uniform sampler2D graniteMap; varying vec3 vWP; varying vec3 vWN;')
      .replace('#include <map_fragment>', `
        vec4 gG = texture2D(map, vWP.xz / 16.0) * vec4(0.78, 0.98, 0.62, 1.0);
        vec3 aN = abs(vWN); vec2 sideUv = (aN.x > aN.z ? vWP.zy : vWP.xy) / 22.0;
        vec4 gR = mix(texture2D(rockMap, sideUv), texture2D(graniteMap, sideUv * 0.8), smoothstep(30.0, 70.0, vWP.y));
        float steep = smoothstep(0.84, 0.62, vWN.y);
        vec4 ridge = texture2D(graniteMap, vWP.xz / 18.0) * vec4(0.9, 0.95, 0.9, 1.0);
        gG = mix(gG, mix(gG, ridge, 0.75), smoothstep(30.0, 38.0, vWP.y) * (0.55 + 0.45 * texture2D(rockMap, vWP.xz / 40.0).r));   /* the ridge: rock with grass between */
        diffuseColor *= mix(gG, gR, steep);`);
  };
  const land = new THREE.Mesh(lg, landMat); land.receiveShadow = true; scene.add(land);

  /* ---------- the river (a ribbon of moving water) and the waterfall ---------- */
  const waterT = tex('/pics/game-tex-water.webp'); waterT.repeat.set(1, 1);
  function ribbon(za, zb, y, w, step) {
    const pts = [], uv = [], idx = []; let n = 0;
    for (let z = za; z >= zb; z -= step) { const x = riverX(z); pts.push(x - w / 2, y, z, x + w / 2, y, z); uv.push(0, -z / 14, w / 14, -z / 14); n++; }
    for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }   /* faces up (seen from the helicopter) */
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; }
  const waterMat = new THREE.MeshLambertMaterial({ map: waterT, color: 0x9fd0d6, transparent: true, opacity: 0.92 });
  const river = new THREE.Mesh(ribbon(70, ZONES.fall + 1, -0.7, 13, 3), waterMat), river2 = new THREE.Mesh(ribbon(ZONES.fall - 2, -1110, 39.3, 11, 3), waterMat);
  scene.add(river, river2);
  const fallT = tex('/pics/game-tex-water.webp'); fallT.repeat.set(1, 3);
  const fallMat = new THREE.MeshLambertMaterial({ map: fallT, color: 0xe8f6ff, emissive: 0x6d8a96, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
  const fx0 = riverX(ZONES.fall), fall = new THREE.Mesh(new THREE.PlaneGeometry(15, 42, 1, 8), fallMat);
  fall.position.set(fx0, 19.5, ZONES.fall - 1.5); fall.rotation.x = -0.12; scene.add(fall);

  /* ---------- models ---------- */
  const gl = new GLTFLoader(), M = {};
  /* every file named in full, so v2/build.js copies it (the painted models also wear /pics/game-tex-bark.webp /pics/game-tex-brass.webp
     /pics/game-tex-planks.webp /pics/game-tex-cloth-white.webp, named inside their .glb) */
  const FILES = { 'game-jungle-tree-2': '/models/game-jungle-tree-2.glb', 'game-palm-2': '/models/game-palm-2.glb', 'game-fern-2': '/models/game-fern-2.glb',
    'game-rock-2': '/models/game-rock-2.glb', 'game-lantern-2': '/models/game-lantern-2.glb', 'game-crate-chute-2': '/models/game-crate-chute-2.glb',
    'game-eagle': '/models/game-eagle.glb', 'game-boy': '/models/game-boy.glb', 'game-guide': '/models/game-guide.glb' };
  const load = (u) => new Promise((ok) => gl.load(u, (g) => ok(g.scene), undefined, () => ok(null)));
  const names = Object.keys(FILES);
  (await Promise.all(names.map((n) => load(FILES[n])))).forEach((m, i) => { M[names[i]] = m; });
  const fix = (m) => { if (m) m.traverse((c) => { if (c.isMesh) { c.castShadow = false; c.receiveShadow = false; if (c.material && c.material.map) c.material.map.colorSpace = THREE.SRGBColorSpace; } }); return m; };
  Object.values(M).forEach(fix);

  /* trees: rainforest on the hills and the gorge walls, palms on the river banks, ferns round the meadow (never on a grid line) */
  let rs = 11; const R = () => { rs = (rs * 16807) % 2147483647; return (rs - 1) / 2147483646; };
  const inGrid = (x, z) => (x > -50 && x < 50 && z < -30 && z > -130) || (x > -50 && x < 50 && z < -865 && z > -965);
  /* instanced in chunks along the valley (CHUNK m deep): only the chunks near the helicopter are drawn (the fog hides the rest anyway) */
  const CHUNK = 160, chunks = [];
  function scatter(model, n, ok, sc) {
    if (!model) return; const by = {}; let tries = 0, made = 0;
    while (made < n && tries++ < n * 40) { const x = (R() - 0.5) * W * 0.96, z = z0 - R() * D * 0.95, h = ground(x, z);
      if (!ok(x, z, h)) continue; const c = Math.floor((z0 - z) / CHUNK); (by[c] = by[c] || []).push([x, h - 0.3, z, R() * 6.28, sc[0] + R() * (sc[1] - sc[0])]); made++; }
    for (const c in by) { const list = by[c], P2 = GFX.propsFromModel(scene, model, list.length, Q); list.forEach((v, i) => P2.place(i, ...v));
      chunks.push({ c: +c, z1: z0 - c * CHUNK, z2: z0 - (+c + 1) * CHUNK, P: P2, n: list.length }); } }
  const flatRiver = (x, z) => Math.abs(x - riverX(z)) < 9;
  scatter(M['game-jungle-tree-2'], 560, (x, z, h) => !flatRiver(x, z) && !inGrid(x, z) && !(Math.abs(x) < 80 && z > -150 && z < 45 && h < 1) && !(z < ZONES.fall && Math.abs(x) < 75 && z > -990 && h < 41) && Math.abs(x - riverX(z)) > (z < ZONES.gorge0 && z > ZONES.fall ? 31 : 20) && !(Math.abs(z - ZONES.fall) < 45 && Math.abs(x - riverX(z)) < 48), [1.5, 2.6]);
  scatter(M['game-palm-2'], 140, (x, z, h) => { const d = Math.abs(x - riverX(z)); return d > 8 && d < 22 && !inGrid(x, z) && Math.abs(z - ZONES.fall) > 45 && !(z < ZONES.gorge0 && z > ZONES.fall && d < 27); }, [2.2, 3.2]);
  scatter(M['game-fern-2'], 170, (x, z, h) => !inGrid(x, z) && !flatRiver(x, z) && h < 3 && z > -160, [1.4, 2.4]);
  /* the gorge floor: ferns and short palms along both walls, clear of the ring lane (rings are within 10 m of the river) */
  const gorgeEdge = (x, z) => { const d = Math.abs(x - riverX(z)); return z < ZONES.gorge0 - 10 && z > ZONES.fall + 50 && d > 15 && d < 25; };
  scatter(M['game-fern-2'], 150, gorgeEdge, [1.6, 2.8]);
  scatter(M['game-palm-2'], 50, (x, z) => gorgeEdge(x, z) && Math.abs(x - riverX(z)) > 19, [1.6, 2.2]);
  scatter(M['game-rock-2'], 120, (x, z, h) => { const d = Math.abs(x - riverX(z)); return d > 7 && d < 30; }, [1.5, 4]);

  /* ---------- the survey grids: painted lines on the ground, lantern posts with their numbers on the two axes ---------- */
  const labelBox = o.labels;
  const L = GFX.labels(camera, labelBox, { ref: 30, minPx: 0 });
  const grids = {};
  function makeGrid(key, every) {
    const G = GRIDS[key], N = 8, y = G.h + 0.12, w = 0.45, pos = [], col = [];
    const quad = (x1, z1, x2, z2, c, ww) => { const dx = x2 - x1, dz = z2 - z1, l = Math.hypot(dx, dz), px = -dz / l * ww / 2, pz = dx / l * ww / 2;
      pos.push(x1 + px, y, z1 + pz, x2 + px, y, z2 + pz, x1 - px, y, z1 - pz, x1 - px, y, z1 - pz, x2 + px, y, z2 + pz, x2 - px, y, z2 - pz);
      for (let k = 0; k < 6; k++) col.push(c[0], c[1], c[2]); };
    for (let i = 0; i <= N; i++) {
      const axis = i === 0, c = axis ? [1, 0.55, 0.12] : [1, 0.97, 0.82];
      quad(G.x0 + G.s * i, G.z0, G.x0 + G.s * i, G.z0 - G.s * N, c, axis ? 0.9 : w);   /* up lines */
      quad(G.x0, G.z0 - G.s * i, G.x0 + G.s * N, G.z0 - G.s * i, c, axis ? 0.9 : w); }   /* across lines */
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.78, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    mesh.renderOrder = 1; scene.add(mesh);
    const posts = [], labels = [];
    const post = (x, z) => { if (!M['game-lantern-2']) return; const p = M['game-lantern-2'].clone(); p.scale.setScalar(2.2); p.position.set(x, G.h, z); scene.add(p); posts.push(p); };
    for (let i = 0; i <= N; i++) {
      if (i % every && i !== N) continue;
      const ax = G.x0 + G.s * i, az = G.z0 + 5, ux = G.x0 - 5, uz = G.z0 - G.s * i;
      post(ax, az); if (i) post(ux, uz);
      const a = document.createElement('div'); a.className = 'jr-num jr-across'; a.textContent = i; labels.push(L.pin(a, new THREE.Vector3(ax, G.h + 4.6, az), { minPx: 30 }));
      if (i) { const u = document.createElement('div'); u.className = 'jr-num jr-up'; u.textContent = i; labels.push(L.pin(u, new THREE.Vector3(ux, G.h + 4.6, uz), { minPx: 30 })); }
    }
    const ta = document.createElement('div'); ta.className = 'jr-axis'; ta.textContent = 'across →'; labels.push(L.pin(ta, new THREE.Vector3(G.x0 + G.s * 8 + 12, G.h + 2, G.z0 + 5)));
    const tu = document.createElement('div'); tu.className = 'jr-axis'; tu.textContent = 'up ↑'; labels.push(L.pin(tu, new THREE.Vector3(G.x0 - 5, G.h + 9, G.z0 - G.s * 8 - 8)));
    /* the rulers: the across numbers ride along his row (a little ahead), the up numbers ride beside his column, so the axes are always in view */
    const ruler = { a: [], u: [] };
    for (let i = 0; i <= N; i++) { if (i % every) continue;
      const ra = document.createElement('div'); ra.className = 'jr-num jr-across jr-ruler'; ra.textContent = i; const la = L.pin(ra, new THREE.Vector3(G.x0 + G.s * i, G.h + 0.5, G.z0), { minPx: 26 }); la.hide = true; ruler.a.push({ l: la, i }); labels.push(la);
      const ru = document.createElement('div'); ru.className = 'jr-num jr-up jr-ruler'; ru.textContent = i; const lu = L.pin(ru, new THREE.Vector3(G.x0, G.h + 0.5, G.z0 - G.s * i), { minPx: 26 }); lu.hide = true; ruler.u.push({ l: lu, i }); labels.push(lu); }
    grids[key] = { mesh, posts, labels, ruler, on: false,
      follow(hx, hz) {   /* where his row and column are (kept inside the grid) */
        const row = clamp(hz - 16, G.z0 - G.s * N, G.z0 - 2), col = clamp(hx - 13, G.x0 + 2, G.x0 + G.s * N);
        const nearA = hz < G.z0 - 22, nearU = hx > G.x0 + 22;   /* the posts are far away: the ruler shows */
        ruler.a.forEach((r) => { r.l.at.set(G.x0 + G.s * r.i, G.h + 0.5, row); r.l.hide = !this.on || !nearA; });
        ruler.u.forEach((r) => { const z = G.z0 - G.s * r.i; r.l.at.set(col, G.h + 0.5, z); r.l.hide = !this.on || !nearU || (nearA && Math.abs(z - row) < 6); }); },
      show(on) { this.on = on; mesh.visible = on; posts.forEach((p) => { p.visible = on; }); labels.forEach((l) => { l.hide = !on || l.el.classList.contains('jr-ruler'); }); } };
    grids[key].show(false);
  }
  makeGrid('find', 1); grids.find.every = 1;
  const api = { renderer, scene, camera, Q, labels: L, grids, models: M, ground, riverX, GRIDS, ZONES };
  api.makeStormGrid = (every) => { if (grids.storm) { grids.storm.show(false); grids.storm.labels.forEach((l) => L.drop(l)); grids.storm.posts.forEach((p) => scene.remove(p)); scene.remove(grids.storm.mesh); }
    makeGrid('storm', every); grids.storm.every = every; };
  api.makeFindGrid = (every) => { if (grids.find.every === every) return; grids.find.show(false); grids.find.labels.forEach((l) => L.drop(l)); grids.find.posts.forEach((p) => scene.remove(p)); scene.remove(grids.find.mesh); makeGrid('find', every); grids.find.every = every; };
  api.worldOf = (key, x, y) => { const G = GRIDS[key]; return new THREE.Vector3(G.x0 + G.s * x, G.h, G.z0 - G.s * y); };
  api.pointOf = (key, wx, wz) => { const G = GRIDS[key]; return [(wx - G.x0) / G.s, (G.z0 - wz) / G.s]; };

  /* ---------- the eagles (the gorge's moving obstacles: fly round them; a bump only wobbles) ---------- */
  api.eagles = [];
  if (M['game-eagle']) for (let i = 0; i < 4; i++) { const e = M['game-eagle'].clone(); e.scale.setScalar(2.4); scene.add(e);
    const wings = []; e.traverse((c) => { if (/wing/i.test(c.name)) wings.push(c); });
    api.eagles.push({ m: e, wings, z: -260 - i * 130, ph: i * 1.7, y: 9 + (i % 2) * 7 }); }
  /* the fallen log across the gorge (a jungle tree on its side): climb over it */
  api.logs = [];
  if (M['game-jungle-tree-2']) [-380, -640].forEach((z, i) => { const t = M['game-jungle-tree-2'].clone(); t.rotation.z = Math.PI / 2 * (i ? -1 : 1); t.scale.setScalar(2.4);
    const x = riverX(z); t.position.set(x + (i ? 10 : -10), 6 + i * 4, z); scene.add(t); api.logs.push({ x, z, y: 6 + i * 4, r: 3.2 }); });

  /* ---------- the drop rings (light), the crate on its parachute, the people on the ground ---------- */
  const ringGeo = new THREE.TorusGeometry(3.4, 0.32, 10, 40);
  api.ring = (color) => { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92, fog: false })); scene.add(m); return m; };
  api.clone = (n, s) => { const m = M[n] ? M[n].clone() : new THREE.Group(); if (s) m.scale.setScalar(s); scene.add(m); return m; };
  api.part = (m, name) => { let f = null; m.traverse((c) => { if (!f && c.name === name) f = c; }); return f; };

  /* ---------- weather: the storm (sky, fog, light) and rain ---------- */
  const rainN = 900, rg = new THREE.BufferGeometry(), rp = new Float32Array(rainN * 6);
  rg.setAttribute('position', new THREE.BufferAttribute(rp, 3).setUsage(THREE.DynamicDrawUsage));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xc9d6e6, transparent: true, opacity: 0.45 })); rain.frustumCulled = false; rain.visible = false; scene.add(rain);
  for (let i = 0; i < rainN; i++) { rp[i * 6] = (R() - 0.5) * 80; rp[i * 6 + 1] = R() * 50; rp[i * 6 + 2] = (R() - 0.5) * 80; }
  let storm = 0, flash = 0;
  const cDay = new THREE.Color(SKY.day.fog), cStorm = new THREE.Color(SKY.storm.fog), bDay = new THREE.Color(SKY.day.sky), bStorm = new THREE.Color(SKY.storm.sky);
  api.setStorm = (k) => { storm = clamp(k, 0, 1); };
  api.flash = () => { if (!GFX.calm()) flash = 1; };
  api.storm = () => storm;

  /* ---------- the frame ---------- */
  let t = 0;
  api.tick = (dt, focus, wind) => {
    t += dt;
    for (const k of chunks) { const vis = k.z2 < focus.z + 70 && k.z1 > focus.z - 420; k.P.parts.forEach((p) => { p.mesh.visible = vis; }); }
    waterT.offset.y -= dt * 0.25; fallT.offset.y += dt * 1.4;
    skyStorm.material.opacity = storm; skyDay.material.opacity = 1;
    scene.fog.color.copy(cDay).lerp(cStorm, storm); scene.background.copy(bDay).lerp(bStorm, storm);
    scene.fog.near = lerp(120, 60, storm); scene.fog.far = lerp(560, 380, storm);
    flash = Math.max(0, flash - dt * 2.8);
    hemi.intensity = lerp(1.05, 0.42, storm) + flash * 2.4; sun.intensity = lerp(2.1, 0.35, storm) + flash * 1.6; hemi.color.setHex(storm > 0.5 ? 0xb8c6dc : 0xdcecff);
    sun.position.set(focus.x + 60, focus.y + 120, focus.z + 40); sun.target.position.copy(focus);
    skyDay.position.x = skyStorm.position.x = focus.x; skyDay.position.z = skyStorm.position.z = focus.z;
    rain.visible = storm > 0.05; if (rain.visible) { rain.material.opacity = 0.5 * storm;
      const wx = (wind || 0) * 0.9;
      for (let i = 0; i < rainN; i++) { const j = i * 6; let y = rp[j + 1] - dt * 38; let x = rp[j] + wx * dt * 8;
        if (y < -10) { y += 60; x = (R() - 0.5) * 80; rp[j + 2] = (R() - 0.5) * 80; } if (x > 40) x -= 80; if (x < -40) x += 80;
        rp[j] = x; rp[j + 1] = y; rp[j + 3] = x - wx * 0.5; rp[j + 4] = y + 1.6; rp[j + 5] = rp[j + 2]; }
      rain.position.set(focus.x, focus.y - 10, focus.z); rg.attributes.position.needsUpdate = true; }
    for (const e of api.eagles) { const x = riverX(e.z) + Math.sin(t * 0.35 + e.ph) * 22; e.m.position.set(x, e.y + Math.sin(t * 1.3 + e.ph) * 1.2, e.z + Math.cos(t * 0.35 + e.ph) * 6);
      e.m.rotation.y = Math.cos(t * 0.35 + e.ph) > 0 ? Math.PI / 2 : -Math.PI / 2; e.m.rotation.z = Math.sin(t * 0.35 + e.ph) * 0.2;
      e.wings.forEach((w, i) => { w.rotation.z = Math.sin(t * 7 + e.ph) * 0.5 * (i % 2 ? -1 : 1); }); }
  };
  api.resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  api.render = () => { renderer.render(scene, camera); L.update(); };
  return api;
}
