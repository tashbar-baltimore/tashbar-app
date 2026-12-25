/* v2/app/games/snowline/world.js: THE SLOPE of Snowline 2.0, in 3D (three.js, 2.0's own copy in v2/app/lib).
   He is inside a real mountain: a trail down a snowy valley, banks of snowy pines and granite (the shared painted models in art/models),
   far peaks in the haze, falling snow, his own ski tracks, the painted skier from behind (art/pics/snow-skier-*), and gates: two striped
   poles and a painted board with the word. Each slope (chapter) is its own place (mood): morning, forest, ridge, frozen lake, glacier,
   fence line, moguls, night bowl, icefall, high traverse, cornice, long descent.
   The world never judges: the game tells it what happened (commit(lane, ok, rightLane)).
   Pictures named here (so v2/build.js copies them): /pics/game-tex-snow.webp /pics/game-tex-ice.webp /pics/game-tex-granite.webp
   /pics/game-tex-bark.webp /pics/game-tex-meadow.webp /pics/game-tex-brass.webp /pics/game-tex-planks.webp
   /pics/snow-skier-back.webp /pics/snow-skier-left.webp /pics/snow-skier-right.webp
   /pics/snow-gate-board.webp /pics/snow-gate-poles.webp /pics/snow-gate-flags.webp (order SNOW3: the gates are painted, RULES 17)
   /models/game-pine-snow-2.glb /models/game-peak-snow-2.glb /models/game-rock-2.glb /models/game-lantern-2.glb */
if (document.fonts && document.fonts.load) document.fonts.load('900 40px Andika');   /* rule 13 (FIX2): the words on the boards use Andika, the round a and g; load its bold face before the first board */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';

const MOODS = {   /* sky top, sky horizon, fog, sun colour, sun strength, hemi, trees (0-1), rocks, lanterns, bumps, ice, fence, banks, stars */
  c1: { top: 0x3f7fd0, hor: 0xd6e6f7, fog: 0xd2e2f2, sun: 0xfff4e0, sunI: 2.3, hemi: 1.1, trees: 0.8, rocks: 0.25, lan: 0, bump: 0.3, banks: 1 },
  c2: { top: 0x3a6fb8, hor: 0xcfe0ee, fog: 0xc7d8e6, sun: 0xfff1d6, sunI: 2.0, hemi: 1.0, trees: 1.0, rocks: 0.15, lan: 1, bump: 0.25, banks: 1.2 },
  c3: { top: 0x2f63b5, hor: 0xdce8f5, fog: 0xd8e4f0, sun: 0xffffff, sunI: 2.6, hemi: 1.1, trees: 0.35, rocks: 0.8, lan: 0, bump: 0.5, banks: 1.6 },
  c4: { top: 0x5b86c4, hor: 0xe3ecf5, fog: 0xdbe6f1, sun: 0xfff6e8, sunI: 2.1, hemi: 1.1, trees: 0.5, rocks: 0.2, lan: 0, bump: 0.1, banks: 0.25, ice: 1 },
  c5: { top: 0x4a74b8, hor: 0xffe2c0, fog: 0xf1e2d0, sun: 0xffd9a8, sunI: 2.2, hemi: 1.0, trees: 0.15, rocks: 0.5, lan: 0, bump: 0.35, banks: 1.4, blue: 1 },
  c6: { top: 0x46739f, hor: 0xd9e2ea, fog: 0xd0dae3, sun: 0xf6f2ea, sunI: 1.7, hemi: 1.05, trees: 0.55, rocks: 0.2, lan: 0, bump: 0.3, banks: 1, fence: 1 },
  c7: { top: 0x3c78c8, hor: 0xd9e8f6, fog: 0xd4e3f1, sun: 0xfff4e0, sunI: 2.3, hemi: 1.1, trees: 0.6, rocks: 0.2, lan: 0, bump: 1.6, banks: 1 },
  c8: { top: 0x0b1530, hor: 0x2b3f6b, fog: 0x1d2a49, sun: 0x9fb4ff, sunI: 0.55, hemi: 0.45, trees: 0.8, rocks: 0.2, lan: 1, bump: 0.3, banks: 1.2, stars: 1, night: 1 },
  c9: { top: 0x3d4f8f, hor: 0xf0b8a0, fog: 0xc9b4b8, sun: 0xffc49a, sunI: 1.6, hemi: 0.85, trees: 0.2, rocks: 0.6, lan: 1, bump: 0.4, banks: 1.8, blue: 1 },
  c10: { top: 0x2a5aa8, hor: 0xdfe9f5, fog: 0xdde7f2, sun: 0xffffff, sunI: 2.6, hemi: 1.1, trees: 0.3, rocks: 0.7, lan: 0, bump: 0.3, banks: 2.2, drop: 1 },
  c11: { top: 0x3b6bb0, hor: 0xe6eef7, fog: 0xe0e9f3, sun: 0xfff8ec, sunI: 2.4, hemi: 1.1, trees: 0.4, rocks: 0.5, lan: 0, bump: 0.3, banks: 2.0 },
  c12: { top: 0x34508f, hor: 0xffc99a, fog: 0xf0d2bd, sun: 0xffc184, sunI: 2.1, hemi: 0.95, trees: 0.9, rocks: 0.3, lan: 1, bump: 0.35, banks: 1.1 }
};

function noise(x, s) { return Math.sin(x * 0.21 + s * 0.043) * 0.5 + Math.sin(x * 0.07 - s * 0.031) * 0.8 + Math.sin(s * 0.11 + x * 0.5) * 0.18; }
function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }

export async function createWorld(canvas, opt) {
  opt = opt || {};
  /* SKI (The Cedar Peak Cup, seat G-SKI, MONDAY 2026-12-22 section 2): the course bends, mogul rows to jump, a pull to steer against.
     Only with opt.ski (Cedar Peak, and Snowline since G-SNOW 2026-12-22). */
  const FREE = !!opt.free;   /* G-SNOW GAME LOOP FIRST (2026-12-22): he steers across the gate line himself; the gate he skis through is his answer */
  const CLEAR = !!opt.clear;   /* CEDAR-PEAK-2 (opt-in; Snowline does not set it): the pines and rocks stand further from the trail, so none stands in front of the gates he reads, the coach or the finish */
  const SKI = !!opt.ski, CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const bend = { cur: 0, tgt: 0 }, bendU = { value: 0 }, BL = 60;
  function bx(z) { if (!SKI || !bend.cur) return 0; const d = Math.max(0, -z); return d < BL ? bend.cur * (d / BL) * (d / BL) : bend.cur * (1 + 2 * (d - BL) / BL); }   /* how far the course has curved sideways at z (metres ahead) */
  function bendMat(m) { if (!SKI) return; m.onBeforeCompile = sh => { sh.uniforms.uBend = bendU; sh.vertexShader = 'uniform float uBend;\n' + sh.vertexShader.replace('#include <project_vertex>',
    'vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n mvPosition = instanceMatrix * mvPosition;\n#endif\nvec4 bwp = modelMatrix * mvPosition; float bd = max(0.0, -bwp.z);\n' +
    'bwp.x += bd < ' + BL + '.0 ? uBend * (bd / ' + BL + '.0) * (bd / ' + BL + '.0) : uBend * (1.0 + 2.0 * (bd - ' + BL + '.0) / ' + BL + '.0);\nmvPosition = viewMatrix * bwp;\ngl_Position = projectionMatrix * mvPosition;'); };
    m.customProgramCacheKey = () => 'skibend'; m.needsUpdate = true; }
  /* another game on this slope (The Cedar Peak Cup, seat G-SKI) may name its own rider, rival and guide; Snowline keeps its own */
  const PIC = Object.assign({ back: '/pics/snow-skier-back.webp', left: '/pics/snow-skier-left.webp', right: '/pics/snow-skier-right.webp', air: '/pics/snow-skier-air.webp', sled: '/pics/snow-sled.webp', guide: '/pics/snow-nosson.webp', guideAsp: 591 / 1014, sledTint: 0xffffff }, opt.pics || {});
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  let pr = Math.min(window.devicePixelRatio || 1, 1.5); renderer.setPixelRatio(pr);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 1400);
  /* SKI: the shared 3D kit (v2/app/stage/gfx-kit.js, seat GFX-KIT): adaptive quality (world only), the meter, pooled sprays and fireworks */
  const GK = SKI ? await import('../../stage/gfx-kit.js').then(m => m.default || m).catch(() => null) : null;
  const GQ = GK ? GK.quality(renderer, { key: opt.qkey || 'cedarpeak' }) : null, GM = GK ? GK.meter() : null, GF = GK ? GK.fx(scene, camera, GQ) : null;
  if (GQ) pr = renderer.getPixelRatio();
  const texL = new THREE.TextureLoader();
  function tex(u, rep) { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (rep) t.repeat.set(rep, rep); return t; }
  const T = { snow: tex('/pics/game-tex-snow.webp'), ice: tex('/pics/game-tex-ice.webp'), granite: tex('/pics/game-tex-granite.webp') };

  /* ---------- sky, sun, stars ---------- */
  const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0.3, 0.25, -1).normalize() } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vP; void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); float s = max(dot(vP, sunDir), 0.0); c += glow * (pow(s, 60.0) * 0.9 + pow(s, 6.0) * 0.18); if (vP.y < 0.0) c = hor; gl_FragColor = vec4(c, 1.0); }'
  }));
  sky.renderOrder = -10; scene.add(sky);
  const starG = new THREE.BufferGeometry(), sp = []; const r0 = rnd(7);
  for (let i = 0; i < 900; i++) { const a = r0() * Math.PI * 2, y = 0.08 + r0() * 0.9, r = Math.sqrt(1 - y * y); sp.push(Math.cos(a) * r * 1100, y * 1100, Math.sin(a) * r * 1100); }
  starG.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starG, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85 }));
  scene.add(stars);

  const hemi = new THREE.HemisphereLight(0xdfeaff, 0xb9c8de, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(30, 50, -40); scene.add(sun);
  scene.fog = new THREE.Fog(0xd0e0f0, 45, 300);
  /* the far mountains: a painted panorama all round the horizon (art/pics/snow-pano-day|dusk|night, order SNOW2-PICS-1);
     its bottom fades to haze, so it meets the slope's fog. Day, sunset or night by the slope's mood. */
  const PANO = { day: '/pics/snow-pano-day.webp', dusk: '/pics/snow-pano-dusk.webp', night: '/pics/snow-pano-night.webp' }, panoT = {};
  const panoMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, transparent: true, opacity: 0 });
  const pano = new THREE.Mesh(new THREE.CylinderGeometry(900, 900, 720, 64, 1, true), panoMat); pano.renderOrder = -1; scene.add(pano);
  function panoFor(m) { return m.night ? 'night' : (m.blue || m === MOODS.c12) ? 'dusk' : 'day'; }
  function setPano(k) { const done = t => { panoMat.map = t; panoMat.opacity = 1; panoMat.needsUpdate = true; };
    if (panoT[k]) return done(panoT[k]);
    texL.load(PANO[k], t => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); t.anisotropy = 4; panoT[k] = t; if (panoFor(M) === k) done(t); }); }

  /* ---------- the ground: chunks of valley that stream past ---------- */
  let M = MOODS.c1, Tr = 0;   /* Tr = how far he has skied (m) */
  function bankH(x) { const a = Math.abs(x), b = M.banks; let h = 0;
    if (a > 5.5) h += Math.pow(Math.min((a - 5.5) / 30, 1.4), 1.6) * 16 * b;
    if (M.drop && x > 7) h = -Math.pow(Math.min((x - 7) / 25, 1.6), 1.4) * 22;   /* the high traverse: the mountain drops away on the right */
    if (M.ice && a > 9) h = Math.min(h, -0.35) * 0 - 0.35 + Math.max(0, a - 34) * 0.4;
    return h; }
  function H(x, s) { return bankH(x) + noise(x, s) * M.bump * (Math.abs(x) < 6 ? 0.55 : 1) + Math.sin(s * 0.012) * 0.0; }
  const CL = 40, CN = 7, CW = 150, segX = 60, segZ = 20;
  const snowMat = new THREE.MeshStandardMaterial({ map: T.snow, color: 0xffffff, roughness: 0.92, metalness: 0, vertexColors: true });
  const chunks = [];
  for (let c = 0; c < CN; c++) {
    const g = new THREE.PlaneGeometry(CW, CL, segX, segZ); g.rotateX(-Math.PI / 2); g.translate(0, 0, -CL / 2);
    g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3));
    const m = new THREE.Mesh(g, snowMat); m.userData.s0 = -1e9; scene.add(m); chunks.push(m);
  }
  function buildChunk(m, s0) {
    const g = m.geometry, p = g.attributes.position, uv = g.attributes.uv, col = g.attributes.color, base = m.userData.base || (m.userData.base = p.array.slice());
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3], lz = base[i * 3 + 2], s = s0 - lz, y = H(x, s);
      p.setY(i, y); uv.setXY(i, s / 11, x / 7);   /* groomed lines run downhill, like a real piste */
      const a = Math.abs(x); let k = 1 - Math.min(Math.max((y + 2) / 14, 0), 1) * 0.12;   /* hollows a touch bluer, the trail a touch whiter */
      if (a < 5) k = 1.0;
      const blue = M.blue ? 0.06 : 0;
      col.setXYZ(i, k * (0.93 - blue), k * (0.96 - blue * 0.4), k * 1.0);
    }
    p.needsUpdate = true; uv.needsUpdate = true; col.needsUpdate = true; g.computeVertexNormals(); m.userData.s0 = s0;
  }
  function placeChunks(force) {
    const first = Math.floor((Tr - 20) / CL) * CL;
    const want = []; for (let c = 0; c < CN; c++) want.push(first + c * CL);
    const free = chunks.filter(m => force || want.indexOf(m.userData.s0) < 0);
    want.forEach(s0 => { if (!force && chunks.some(m => m.userData.s0 === s0)) return; const m = free.shift(); if (m) buildChunk(m, s0); });
    chunks.forEach(m => { m.position.z = -(m.userData.s0 - Tr); });
  }
  /* frozen lake: a sheet of ice on each side of the trail */
  const iceMat = new THREE.MeshStandardMaterial({ map: T.ice, color: 0xcfe6ff, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.95 });
  T.ice.repeat.set(12, 30);
  const ice = new THREE.Mesh(new THREE.PlaneGeometry(220, 320), iceMat); ice.rotation.x = -Math.PI / 2; ice.position.set(0, -0.25, -140); scene.add(ice);

  /* ---------- the shared painted models, drawn as instances ---------- */
  const gl = new GLTFLoader();
  function loadGLB(u) { return new Promise(res => gl.load(u, g => res(g.scene), undefined, () => res(null))); }
  const [pineS, peakS, rockS, lanS] = await Promise.all(['/models/game-pine-snow-2.glb', '/models/game-peak-snow-2.glb', '/models/game-rock-2.glb', '/models/game-lantern-2.glb'].map(loadGLB));
  function instanced(root, n, tweak) {
    const parts = []; if (!root) return { set() {}, hide() {}, count: 0, parts };
    root.updateMatrixWorld(true);
    root.traverse(o => { if (o.isMesh) { const mat = o.material.clone(); if (tweak) tweak(mat); const im = new THREE.InstancedMesh(o.geometry, mat, n); im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(im); parts.push({ im, local: o.matrixWorld.clone() }); } });
    const tmp = new THREE.Matrix4();
    return { count: n, parts, set(i, m4) { parts.forEach(p => { tmp.multiplyMatrices(m4, p.local); p.im.setMatrixAt(i, tmp); }); }, done() { parts.forEach(p => { p.im.instanceMatrix.needsUpdate = true; }); },
      hide(i) { tmp.makeScale(0, 0, 0); parts.forEach(p => p.im.setMatrixAt(i, tmp)); } };
  }
  const NP = 150, NR = 40, NL = 16;
  const pines = instanced(pineS, NP), rocks = instanced(rockS, NR), lans = instanced(lanS, NL, m => { if (m.emissive && /core|glow/i.test(m.name || '')) m.emissiveIntensity = 2; });
  const peaks = instanced(peakS, 14, m => { m.fog = false; });
  /* each prop: a spot on the mountain (x, s), a size and a turn; when he passes it, it moves far ahead again */
  const props = [];
  function seedProps() {
    props.length = 0; const r = rnd(1234 + (M.seed || 0));
    for (let i = 0; i < NP; i++) { const side = r() < 0.5 ? -1 : 1; const x = side * (CLEAR ? 12.5 + Math.pow(r(), 0.8) * 41 : 7.5 + Math.pow(r(), 0.8) * 46); props.push({ kind: 'pine', i, x, s: Tr - 15 + r() * 260, sc: 1.6 + r() * 2.4, rot: r() * 6.28, on: r() < M.trees * (Math.abs(x) < 14 ? 0.9 : 1) }); }
    for (let i = 0; i < NR; i++) { const side = r() < 0.5 ? -1 : 1; props.push({ kind: 'rock', i, x: side * (CLEAR ? 11.5 + r() * 25 : 6.6 + r() * 30), s: Tr - 15 + r() * 260, sc: 1 + r() * 2.8, rot: r() * 6.28, on: r() < M.rocks + 0.05 }); }
    for (let i = 0; i < NL; i++) props.push({ kind: 'lan', i, x: (i % 2 ? 1 : -1) * 6.2, s: Tr + 8 + Math.floor(i / 2) * 32, sc: 1.25, rot: 0, on: !!M.lan || lanternsOn });
  }
  /* the painted slope (order SNOW2-PICS-2, review 2 "two styles"): when the painted pines and rocks are in art/, they stand as boards that face
     the camera in place of the models; until then (or if one is missing) the models stay. Never blocks the start. */
  const SPR = { pine: ['/pics/snow-pine-a.webp', '/pics/snow-pine-b.webp', '/pics/snow-pine-c.webp'], rock: ['/pics/snow-rock-a.webp', '/pics/snow-rock-b.webp'] };
  let spr = null;
  Promise.all([].concat(SPR.pine, SPR.rock).map(u => texL.loadAsync(u))).then(ts => {
    ts.forEach(t => { t.colorSpace = THREE.SRGBColorSpace; });
    const mats = ts.map(t => new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.1, depthWrite: true }));
    const make = (n, from, cnt) => Array.from({ length: n }, (_, i) => { const k = from + i % cnt, sp = new THREE.Sprite(mats[k]); sp.center.set(0.5, 0.02); sp.userData.asp = ts[k].image.width / ts[k].image.height; sp.visible = false; scene.add(sp); return sp; });
    spr = { pine: make(NP, 0, 3), rock: make(NR, 3, 2) };
  }).catch(() => { spr = null; });
  let airT = null; texL.loadAsync(PIC.air).then(t => { t.colorSpace = THREE.SRGBColorSpace; airT = t; }).catch(() => {});
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), sc3 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  /* GDIR change 6 (movement): a pine beside the trail shakes and drops its snow as he skis past (the painted pine moves; the snow is an effect) */
  let fxReady = false;
  function drawProps() {
    for (const p of props) {
      if (p.s < Tr - 12) { p.s += p.kind === 'lan' ? 32 * NL / 2 : 270; p.shook = false; p.sh = 0; }
      const set = p.kind === 'pine' ? pines : p.kind === 'rock' ? rocks : lans, sp = spr && spr[p.kind] ? spr[p.kind][p.i] : null;
      if (!p.on || (p.kind === 'pine' && M.drop && p.x > 8) || (M.ice && p.kind !== 'lan' && Math.abs(p.x) > 9 && Math.abs(p.x) < 34)) { set.hide(p.i); if (sp) sp.visible = false; continue; }
      const z = -(p.s - Tr), bo = bx(z);
      if (sp) { set.hide(p.i); const hh = p.sc * (p.kind === 'pine' ? 3.3 : 1.1); sp.scale.set(hh * sp.userData.asp, hh, 1); sp.position.set(p.x + bo, H(p.x, p.s) - 0.15, z); sp.visible = true;
        if (p.kind === 'pine' && fxReady && Math.abs(p.x) < 12) {
          if (!p.shook && z > -4 && z < 1) { p.shook = true; p.sh = 1; puff(p.x - Math.sign(p.x) * hh * 0.12, H(p.x, p.s) + hh * 0.7, z, 16, 0.45, -Math.sign(p.x) * 0.3); }
          if (p.sh > 0.01) { sp.position.x += Math.sin(performance.now() / 22) * 0.07 * p.sh * hh / 5; p.sh *= 0.93; } }
        continue; }
      q.setFromAxisAngle(up, p.rot); v3.set(p.x + bo, H(p.x, p.s) - (p.kind === 'rock' ? 0.25 * p.sc : 0.05), z); sc3.setScalar(p.sc);
      m4.compose(v3, q, sc3); set.set(p.i, m4);
    }
    pines.done(); rocks.done(); lans.done();
  }
  function placePeaks() {
    const r = rnd(99);
    for (let i = 0; i < 14; i++) { const a = -1.25 + i / 13 * 2.5 + (r() - 0.5) * 0.12, d = 520 + r() * 260, s = 14 + r() * 22;
      q.setFromAxisAngle(up, r() * 6.28); v3.set(Math.sin(a) * d, -30 - r() * 20, -Math.cos(a) * d); sc3.set(s * (1 + r() * 0.6), s * (0.9 + r() * 0.7), s); m4.compose(v3, q, sc3); peaks.set(i, m4); }
    peaks.done();
  }
  placePeaks();

  /* fence line (avalanche fence): posts and slats on both banks, made once, they stream like props */
  const fenceMat = new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-planks.webp'), color: 0xd9c2a6, roughness: 0.9 });   /* RULES 17: painted planks, not a plain colour (1G 2026-12-17) */
  const fence = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 1.5, 6), fenceMat, 30); fence.frustumCulled = false; scene.add(fence);

  /* ---------- the skier (the painted boy from behind) and his shadow ---------- */
  const skT = { back: texL.load(PIC.back), left: texL.load(PIC.left), right: texL.load(PIC.right) };
  Object.values(skT).forEach(t => { t.colorSpace = THREE.SRGBColorSpace; });
  const skMat = new THREE.MeshBasicMaterial({ map: skT.back, transparent: true, alphaTest: 0.08, fog: false, depthWrite: false });
  const skier = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), skMat); skier.renderOrder = 5; scene.add(skier);
  /* GDIR change 4 (suspense): in the final stretch the painted supply sled races beside him, behind while he leads, closing in (and passing) when he misses */
  const sledT = texL.load(PIC.sled); sledT.colorSpace = THREE.SRGBColorSpace;
  const sledM = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: sledT, color: PIC.sledTint, transparent: true, alphaTest: 0.08, fog: false, depthWrite: false }));
  sledM.renderOrder = 4; sledM.visible = false; scene.add(sledM); const sl = { lead: null, x: 3, z: 6, side: 0 };
  function blobTex(a, k) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 2, 32, 32, 31); g.addColorStop(0, 'rgba(40,55,90,' + a + ')'); if (k) g.addColorStop(k, 'rgba(40,55,90,' + a * 0.85 + ')'); g.addColorStop(1, 'rgba(40,55,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }
  const groundBlob = blobTex(0.55), airBlob = blobTex(0.75, 0.6), shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.4), new THREE.MeshBasicMaterial({ map: groundBlob, transparent: true, depthWrite: false, depthTest: false })); shadow.renderOrder = 4; shadow.rotation.x = -Math.PI / 2; scene.add(shadow);

  /* his ski tracks: two grooves behind him */
  const TRK = 90, trk = []; const trkG = new THREE.BufferGeometry(); const trkP = new Float32Array(TRK * 2 * 2 * 3); trkG.setAttribute('position', new THREE.BufferAttribute(trkP, 3));
  const trkIdx = []; for (let k = 0; k < 2; k++) for (let i = 0; i < TRK - 1; i++) { const a = (k * TRK + i) * 2; trkIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } trkG.setIndex(trkIdx);
  const tracks = new THREE.Mesh(trkG, new THREE.MeshBasicMaterial({ color: 0x9fb2cf, transparent: true, opacity: 0.55, depthWrite: false })); tracks.frustumCulled = false; scene.add(tracks);

  /* ---------- particles: falling snow, and spray from his skis ---------- */
  function dotTex() { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); const g = x.createRadialGradient(16, 16, 0, 16, 16, 15); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); }
  const DT = dotTex();
  const FN = 700, fallP = new Float32Array(FN * 3); const rf = rnd(5);
  for (let i = 0; i < FN; i++) { fallP[i * 3] = (rf() - 0.5) * 60; fallP[i * 3 + 1] = rf() * 22; fallP[i * 3 + 2] = -rf() * 60 + 8; }
  const fallG = new THREE.BufferGeometry(); fallG.setAttribute('position', new THREE.BufferAttribute(fallP, 3));
  const fall = new THREE.Points(fallG, new THREE.PointsMaterial({ map: DT, size: 0.22, transparent: true, depthWrite: false, opacity: 0.9 })); fall.frustumCulled = false; scene.add(fall);
  const SN = 260, sprP = new Float32Array(SN * 3), sprV = new Float32Array(SN * 3), sprL = new Float32Array(SN); let sprI = 0;
  const sprG = new THREE.BufferGeometry(); sprG.setAttribute('position', new THREE.BufferAttribute(sprP, 3));
  const spray = new THREE.Points(sprG, new THREE.PointsMaterial({ map: DT, size: 0.3, transparent: true, depthWrite: false, color: 0xf4f8ff })); spray.frustumCulled = false; scene.add(spray);
  function puff(x, y, z, n, power, dir) { for (let k = 0; k < n; k++) { const i = sprI++ % SN; sprP[i * 3] = x + (Math.random() - 0.5) * 0.6; sprP[i * 3 + 1] = y + 0.1; sprP[i * 3 + 2] = z + (Math.random() - 0.5) * 0.6;
    sprV[i * 3] = (Math.random() - 0.5) * 3 * power + (dir || 0) * 3; sprV[i * 3 + 1] = 1.5 + Math.random() * 3 * power; sprV[i * 3 + 2] = 2 + Math.random() * 3; sprL[i] = 0.6 + Math.random() * 0.6; } }
  fxReady = true;   /* the pines may drop snow now that the spray exists */

  /* sparkles (gold) when a pole goes in */
  const GN = 80, glP = new Float32Array(GN * 3), glV = new Float32Array(GN * 3), glL = new Float32Array(GN); let glI = 0;
  const glG = new THREE.BufferGeometry(); glG.setAttribute('position', new THREE.BufferAttribute(glP, 3));
  const glit = new THREE.Points(glG, new THREE.PointsMaterial({ map: DT, size: 0.35, transparent: true, depthWrite: false, color: 0xffd45a, blending: THREE.AdditiveBlending })); glit.frustumCulled = false; scene.add(glit);
  function sparkle(x, y, z) { for (let k = 0; k < 40; k++) { const i = glI++ % GN; glP[i * 3] = x; glP[i * 3 + 1] = y; glP[i * 3 + 2] = z; const a = Math.random() * 6.28, b = Math.random() * 3;
    glV[i * 3] = Math.cos(a) * b; glV[i * 3 + 1] = 2 + Math.random() * 4; glV[i * 3 + 2] = Math.sin(a) * b; glL[i] = 0.9 + Math.random() * 0.5; } }

  /* ---------- the gates: two striped poles and a painted board with the word ---------- */
  /* RULES 17 (order SNOW3): the poles and flags are the painted pictures, each cut from its cell and standing as a board that faces him,
     like the painted pines (they load with the title, long before the first gate) */
  function cell(url, n, k) { const t = texL.load(url); t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(1 / n, 1); t.offset.set(k / n, 0); t.anisotropy = 4; return t; }
  const poleGeo = new THREE.PlaneGeometry(0.85, 3.4); poleGeo.translate(0, 1.7, 0);   /* a 256 x 1024 cell: the pole stands in its middle */
  const poleMats = [0, 1].map(k => new THREE.MeshBasicMaterial({ map: cell('/pics/snow-gate-poles.webp', 2, k), transparent: true, alphaTest: 0.35, side: THREE.DoubleSide }));
  const flagTex = [0, 1].map(k => cell('/pics/snow-gate-flags.webp', 2, k));
  const boardImg = new Image(); boardImg.src = '/pics/snow-gate-board.webp';   /* the painted board; the word is written on it below */
  const BW = 3.5, BH = 1.3;
  function boardTex(word, state) {
    const c = document.createElement('canvas'); c.width = 768; c.height = 288; const x = c.getContext('2d');
    if (boardImg.complete && boardImg.naturalWidth) {   /* the painted board (SNOW3 item 2): snow on top, the word on its pale face */
      x.drawImage(boardImg, 0, 0, 768, 288);
      if (state) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = state === 'right' ? 'rgba(255,196,40,.5)' : state === 'crystal' ? 'rgba(70,175,255,.62)' : 'rgba(95,95,105,.5)'; x.fillRect(0, 0, 768, 288); x.globalCompositeOperation = 'source-over'; }
      let fs = 185; x.font = '800 ' + fs + 'px Andika, "Trebuchet MS", system-ui, sans-serif'; while (x.measureText(word).width > 640 && fs > 56) { fs -= 6; x.font = '800 ' + fs + 'px Andika, "Trebuchet MS", system-ui, sans-serif'; }
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = state === 'dim' ? '#4a443c' : '#2b1d10'; x.fillText(word, 384, 166);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
    }
    const r = 38; x.beginPath(); x.moveTo(r, 8); x.arcTo(760, 8, 760, 262, r); x.arcTo(760, 262, 8, 262, r); x.arcTo(8, 262, 8, 8, r); x.arcTo(8, 8, 760, 8, r); x.closePath();
    const g = x.createLinearGradient(0, 0, 0, 270);
    if (state === 'right') { g.addColorStop(0, '#ffe07a'); g.addColorStop(1, '#e0a72a'); } else if (state === 'dim') { g.addColorStop(0, '#c9c2b4'); g.addColorStop(1, '#a9a194'); }
    else { g.addColorStop(0, '#fff7e6'); g.addColorStop(1, '#efdcb8'); }
    x.fillStyle = g; x.fill(); x.lineWidth = 14; x.strokeStyle = state === 'right' ? '#a86a00' : '#7a5230'; x.stroke();
    x.globalAlpha = 0.08; x.fillStyle = '#5a3a1a'; for (let i = 0; i < 7; i++) x.fillRect(20, 40 + i * 32, 728, 3); x.globalAlpha = 1;
    let fs = 170; x.font = '800 ' + fs + 'px Andika, "Trebuchet MS", system-ui, sans-serif'; while (x.measureText(word).width > 680 && fs > 60) { fs -= 6; x.font = '800 ' + fs + 'px Andika, "Trebuchet MS", system-ui, sans-serif'; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = state === 'dim' ? '#6d665b' : '#2b1d10'; x.fillText(word, 384, 142);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  let G = null;   /* the set of gates now on the slope */
  /* GDIR change 6 (movement): Reb Nosson (painted cut-out, snow-nosson) stands beside every third gate and hops when he skis the right one */
  const nosM = new THREE.SpriteMaterial({ map: texL.load(PIC.guide, t => { t.colorSpace = THREE.SRGBColorSpace; }), transparent: true, alphaTest: 0.1 });
  const nos = new THREE.Sprite(nosM); nos.center.set(0.5, 0.01); nos.scale.set(2.5 * PIC.guideAsp, 2.5, 1); nos.visible = false; scene.add(nos);
  let gateN = 0, nosS = 0, nosX = 0, nosT0 = -9;
  const planted = [];
  const flagGeo = new THREE.PlaneGeometry(0.75, 0.75); flagGeo.translate(0.3, 0, 0);   /* a square cell: the pennant blows to the right */
  let goldPoles = false, lanternsOn = false;
  function lanesFor(n) { return n === 2 ? [-2.6, 2.6] : n === 3 ? [-4.1, 0, 4.1] : [-5.4, -1.8, 1.8, 5.4]; }
  let crystalNext = false, white = false;   /* J4 review 1, the mid-run twists: crystal boards; a whiteout where the boards come out of the snow late */
  function spawnGates(words) {
    clearGates();
    const xs = lanesFor(words.length), s = Tr + (st.zoom ? 40 : 48), grp = new THREE.Group(); scene.add(grp);
    if (FREE && opt.randStart && !CALM) st.tx = 0.62 * xs[Math.floor(Math.random() * xs.length)];   /* 0.62: past the half-way to that gate, so his line is on it, but he stays in the phone shot */   /* G-SNOW 12-23 (loop rev1 SHOULD 1): his line comes up on a random gate (or, with 2 gates, either one), never always the middle, so every answer is steered; only games that pass randStart (Snowline), Cedar Peak unchanged */
    const gates = words.map((w, i) => {
      const gg = new THREE.Group(); gg.position.x = xs[i];
      const l = new THREE.Mesh(poleGeo, poleMats[i % 2]), r = new THREE.Mesh(poleGeo, poleMats[i % 2]); l.position.x = -BW / 2 + 0.05; r.position.x = BW / 2 - 0.05;
      const bm = new THREE.MeshBasicMaterial({ map: boardTex(w, crystalNext ? 'crystal' : undefined), transparent: true, fog: white, toneMapped: false });
      const board = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), bm); board.position.y = 2.95;
      gg.add(l, r, board); grp.add(gg);
      return { w, x: xs[i], g: gg, board, bm };
    });
    G = { grp, gates, s, chosen: -1, ok: null, right: -1, passed: false, born: performance.now() }; st.go = false; st.clip = 0;
    gateN++; if (gateN % 3 === 1) { nos.visible = true; nosS = s - 1.2; nosX = xs[xs.length - 1] + BW / 2 + 1.7; nosT0 = -9; nosM.color.setScalar(M.night ? 0.45 : 1); }
    if (M.night) gates.forEach(g => { g.bm.color.setScalar(0.25); });
    return G;
  }
  function clearGates() { if (!G) return; scene.remove(G.grp); G.gates.forEach(g => { g.bm.map.dispose(); g.bm.dispose(); g.board.geometry.dispose(); }); G = null; }
  const plantGeo = new THREE.PlaneGeometry(0.55, 2.2); plantGeo.translate(0, 1.1, 0);
  function plantPole(x, s) {   /* the painted pole and flag (SNOW3 items 3, 4): blue, or the red one warmed to gold on a golden run */
    const k = goldPoles ? 0 : 1, tint = goldPoles ? 0xffd27a : 0xffffff;
    const p = new THREE.Mesh(plantGeo, new THREE.MeshBasicMaterial({ map: poleMats[k].map, color: tint, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide }));
    const f = new THREE.Mesh(flagGeo, new THREE.MeshBasicMaterial({ map: flagTex[k], color: tint, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide })); f.position.set(-0.05, 1.85, 0.01); p.add(f);
    const o = { m: p, x, s, t: 0 }; scene.add(p); planted.push(o); while (planted.length > 24) { const d = planted.shift(); scene.remove(d.m); }
    return o;
  }

  /* snow mounds to steer around, between gates (a bump costs speed, never money): one may sit behind the gate he chose */
  const moundGeo = new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), moundMat = new THREE.MeshStandardMaterial({ map: T.snow, color: 0xffffff, roughness: 0.85 });   /* RULES 17: the painted snow */
  const mounds = []; let onBump = null, onJump = null;
  const bank = new THREE.Mesh(moundGeo, new THREE.MeshStandardMaterial({ map: T.snow, color: 0xffffff, emissive: 0xdfe9f7, emissiveIntensity: 0.12, roughness: 0.95 })); bank.visible = false; bank.renderOrder = 4; scene.add(bank);   /* the snowbank he tumbles into (painted snow texture) */
  /* WS7 (real obstacles, RULES 17): most obstacles are a painted rock from the library (snow-rock-a/b) half sunk in a drift; the rest a snow mound.
     A rock is a harder stop than a mound (he hits it, tumbles and pushes off slowly), never money */
  let rockMats = null; Promise.all(['/pics/snow-rock-a.webp', '/pics/snow-rock-b.webp'].map(u => texL.loadAsync(u))).then(ts => { rockMats = ts.map(t => { t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.1, depthWrite: true }); m.userData = { asp: t.image.width / t.image.height }; return m; }); }).catch(() => {});
  function addMound(x, s) { const rock = !!rockMats && Math.random() < 0.65;
    const m = new THREE.Mesh(moundGeo, moundMat); m.scale.set(rock ? 1.5 : 1.25, rock ? 0.4 : 0.75, rock ? 1.2 : 1.1);
    if (rock) { const mt = rockMats[Math.floor(Math.random() * rockMats.length)], sp = new THREE.Sprite(mt), hh = 1.9; sp.center.set(0.5, 0.08); sp.scale.set(hh * mt.userData.asp, hh, 1); sp.position.set(0, 0.05, 0); const g = new THREE.Group(); g.add(m); g.add(sp); scene.add(g); const o = { m: g, x, s, done: false, rock: true }; mounds.push(o); return o; }
    scene.add(m); const o = { m, x, s, done: false }; mounds.push(o); return o; }
  function clearMounds() { mounds.splice(0).forEach(o => scene.remove(o.m)); }
  /* a jump ramp (earned by clean gates): a snow wedge rising away from him, a striped pole each side; ride over it and he flies */
  const rampGeo = new THREE.BoxGeometry(2.4, 0.55, 3.6, 4, 2, 6); const rampMat = new THREE.MeshStandardMaterial({ map: T.snow, color: 0xeef5ff, emissive: 0x3f7fd0, emissiveIntensity: 0.12, roughness: 0.8 });   /* J4 review 1: a packed-snow kicker, not a plank slab */   /* RULES 17: painted planks; a faint blue glow keeps it seen */   /* a blue kicker he sees from far off (re-review: the ramp was hard to see) */
  function addRamp(x, s) { const g = new THREE.Group(), w = new THREE.Mesh(rampGeo, rampMat); w.rotation.x = 0.32; w.position.y = 0.45; g.add(w);
    [-1.35, 1.35].forEach((dx, k) => { const p = new THREE.Mesh(poleGeo, poleMats[k]); p.position.x = dx; p.scale.y = 0.9; g.add(p); });
    scene.add(g); const o = { m: g, x, s, done: false, ramp: true }; mounds.push(o); return o; }
  /* ---------- the run: speed, steering, the camera ---------- */
  const st = { thr: 1, x: 0, tx: 0, vx: 0, speed: 0, want: 13, tuck: false, hold: false, last: performance.now(), t: 0, lean: 0, frames: 0, slowT: 0, paused: false, ride: false, stumble: 0, cf: 0.6, air: 0, zoom: 0, combo: 0, trick: null, hold: 0, go: false, clip: 0 };
  let onPass = null, onNear = null, onTrick = null, onCross = null, onLand = null, onPlough = null;
  /* ZOOM AND TRICKS (HoS 2026-12-18: "if you know the answer, you can zoom through ... do flips and tricks ... so the repetition isn't so great"):
     a quick right gate (the game says fast) tucks him to the gate at speed and brings the next gate up sooner; through the gate he jumps and
     does a trick, never the same one twice in a row; 4 quick gates in a row: a big double spin. The painted air pose moves; nothing is drawn. */
  const TRICKS = [{ n: 'Spin!', spin: 1 }, { n: 'Flip!', spin: -1, hi: 1.25 }, { n: 'Twist!', twist: 1 }, { n: 'Grab!', grab: 1, hi: 1.15 }];
  let lastTrick = -1;
  function startTrick() { st.combo++; let t; if (st.combo >= 4 && st.combo % 4 === 0) t = { n: 'Big spin!', spin: 2, hi: 1.5 };
    else { let k; do { k = Math.floor(Math.random() * TRICKS.length); } while (k === lastTrick); lastTrick = k; t = TRICKS[k]; }
    st.trick = Object.assign({ k: 0, dur: t.spin === 2 ? 1.15 : 0.85 }, t); if (onTrick) onTrick(t.n, st.combo); }

  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = camera.aspect < 0.8 ? 70 : camera.aspect < 1.2 ? 60 : 50; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();

  function setMood(ch) {
    M = MOODS[ch] || MOODS.c1; M.seed = parseInt(String(ch).slice(1), 10) || 1;
    skyU.top.value.setHex(M.top); skyU.hor.value.setHex(M.hor); skyU.glow.value.setHex(M.sun);
    scene.fog.color.setHex(M.fog); scene.fog.near = M.night ? 25 : 45; scene.fog.far = M.night ? 170 : 300;
    sun.color.setHex(M.sun); sun.intensity = M.sunI; hemi.intensity = M.hemi;
    hemi.color.setHex(M.night ? 0x5a6fa8 : 0xdfeaff); hemi.groundColor.setHex(M.night ? 0x2a3350 : 0xb9c8de);
    sun.position.set(M.night ? -40 : 30, M.night ? 60 : 45, -60); skyU.sunDir.value.copy(sun.position).normalize();
    stars.visible = !!M.stars; ice.visible = !!M.ice; fence.visible = !!M.fence; setPano(panoFor(M)); peaks.parts.forEach(p => { p.im.visible = false; });   /* the painted range replaces the code-built peaks */
    renderer.toneMappingExposure = M.night ? 1.25 : 1.0;
    peaks.parts.forEach(p => { p.im.material.color.set(0xffffff).lerp(new THREE.Color(M.hor), M.night ? 0.75 : 0.5); });
    placeChunks(true); seedProps(); drawProps(); clearMounds();
  }
  function updateFence() { if (!M.fence) return; for (let i = 0; i < 30; i++) { const side = i % 2 ? 1 : -1, s = Tr - 10 + (Math.floor(i / 2) * 7 + 1000 - (Tr % 7)) % 105; const x = side * 9;
      q.setFromAxisAngle(up, 0); v3.set(x, H(x, s) + 0.75, -(s - Tr)); sc3.set(1, 1, 1); m4.compose(v3, q, sc3); fence.setMatrixAt(i, m4); } fence.instanceMatrix.needsUpdate = true; }

  function frame(now) {
    requestAnimationFrame(frame);
    let dt = Math.min((now - st.last) / 1000, 0.05); st.last = now; if (st.paused) dt = 0; st.t += dt;
    /* speed: glide; while the gates are up and he has not chosen, a steady cruise (7 m/s) so he can read; only in the last few metres,
       if he still has not chosen, slow and stop in front of them and wait (review 1, point 4: he used to brake almost to a stop at every gate) */
    let want = st.ride ? st.want * (st.tuck ? 1.3 : 1) * st.thr : 4;   /* thr: his own throttle (CEDAR-PEAK-2, opt-in: 1 unless the game sets it) */
    if (st.zoom && G && G.chosen >= 0 && !G.passed) want = Math.max(want, st.want * 1.9);   /* he knew it: he zooms to the gate */
    if (FREE && st.go && G && G.chosen < 0) { want = Math.max(want, st.want * st.thr);   /* thr is 1 unless the game sets it (CEDAR-PEAK-2) */   /* he pushed on: no slowing, he skis the line he is on */
      if (G.s - Tr < 12 && Math.abs(st.tx - st.x) > 0.6) want = Math.min(want, 2.5); }   /* still carving across to his gate near the line: he slows, so he gets there */
    else if (G && G.chosen < 0) { const d = G.s - Tr; if (d < 40) want = Math.min(want, 7); if (d < 14) want = Math.min(want, 2.2 + (d - 9.5) * 1.1); if (d < 9.5) want = 0; }
    st.speed += (want - st.speed) * Math.min(1, dt * 2.2); Tr += st.speed * dt;
    if (G && G.chosen < 0 && !(FREE && st.go) && G.s - Tr < 8) { if (st.speed > 1) puff(st.x, H(st.x, Tr), 0, 14, 0.8, 0); Tr = G.s - 8; st.speed = 0; }   /* a snow-spray stop; never past a gate he has not chosen */
    /* FREE: held steering (keys, a held side of the slope). While the gates wait, his line moves across them, never further than the outer poles */
    if (FREE && st.hold && !st.paused) { const up = G && !G.passed && G.chosen < 0, xs = up ? G.gates.map(g => g.x) : null,
      lo = up ? Math.min.apply(null, xs) - BW / 2 + 0.3 : -5.4, hi = up ? Math.max.apply(null, xs) + BW / 2 - 0.3 : 5.4;
      st.tx = Math.max(lo, Math.min(hi, (Math.abs(st.tx - st.x) > 2.5 ? st.x : st.tx) + st.hold * (PK.fine ? 1.6 : 7.5) * dt)); }
    /* FREE: the gate line. The gate nearest his skis is the one he skis through; the game asks the judge (onCross). Off the board's
       middle, he clips a pole: a wobble and less speed, never the answer. If the game will not take it yet, he stops at the line. */
    if (FREE && G && G.chosen < 0 && G.s - Tr < 1.6) {
      let li = 0; G.gates.forEach((g, i) => { if (Math.abs(g.x - st.x) < Math.abs(G.gates[li].x - st.x)) li = i; });
      const off = Math.abs(G.gates[li].x - st.x) > BW / 2 - 0.35; if (onCross) onCross(li, off);
      if (G && G.chosen < 0) { Tr = G.s - 1.6; st.speed = 0; st.go = false; }
      else if (off) { st.clip = 1; st.speed *= 0.6; st.stumble = Math.max(st.stumble || 0, 0.5); puff(st.x, H(st.x, Tr) + 0.6, 0, 22, 1.0, 0); } }
    /* steering */
    const dodge = mounds.some(o => !o.done && !o.ramp && o.s - Tr < 26 && o.s > Tr), ax = (st.tx - st.x) * (dodge ? 16 : 9) - st.vx * (dodge ? 5.6 : 4.2);   /* a mound close ahead: he steers out of its way snappily (also on a slow screen) */ st.vx += ax * dt; st.x += st.vx * dt;
    st.lean += ((Math.abs(st.vx) > 0.9 ? Math.sign(st.vx) : 0) - st.lean) * Math.min(1, dt * 8);
    skMat.map = (st.air > 0 || st.trick) && airT ? airT : st.lean < -0.4 ? skT.left : st.lean > 0.4 ? skT.right : skT.back;
    const img = skMat.map.image, asp = img && img.width ? img.width / img.height : 0.6, hgt = st.tuck ? 1.45 : 1.75;
    const gy = H(st.x, Tr); skier.scale.set(hgt * asp, hgt, 1); skier.position.set(st.x, gy + hgt / 2 - 0.05 + Math.sin(st.t * 7) * 0.015, 0);
    if (SKI) { st.sq = Math.max(0, (st.sq || 0) - dt * 4);   /* G-SKI-5 NATURAL MOTION: knees bend on a landing or a grab and spring back; he crouches at speed */
      const crouch = Math.max(0, Math.min(0.1, (st.speed - 14) * 0.02)), k = 1 - 0.2 * Math.sin(Math.min(1, st.sq) * Math.PI) - crouch; skier.scale.y *= k; skier.position.y -= hgt * (1 - k) / 2;
      if (PK.fine && st.speed > 2.5 && Math.random() < dt * 8) puff(st.x + (Math.random() - 0.5) * 0.6, gy, 0, 4, 0.6, 0);
      if (PK.fine && st.speed > 2.5 && onPlough && Math.abs(st.tx - (st.ptx == null ? st.tx : st.ptx)) > 0.01 && st.t - (st.plT || -9) > 0.9) { st.plT = st.t; onPlough(); } st.ptx = st.tx; }   /* G-SKI-6: a step on the line edges the skis: the scrape (Cedar Peak only sets onPlough) */   /* snowplough spray as he checks speed for the line */
    if (sl.lead == null) sledM.visible = false; else {   /* he leads: the sled is behind him (z > 0, toward the camera, at most 1.6 on a phone, 0.6 on a wide screen, so it stays in the shot); it gains as the clock runs */
      const im = sledT.image, sa = im && im.width ? im.width / im.height : 2.65, ph = camera.aspect < 0.8, sh = ph ? 0.95 : 1.15, side = sh * sa / 2 + (ph ? 0.35 : 1.5), tz = Math.max(-9, Math.min(ph ? -3.2 : 0, sl.lead * 7))   /* review 15 SMALL 5: phone: closer beside him and further up, so the whole sled is in the shot */, skX = skier.position.x;   /* J4 review 3 MUST 7: a lane from where he really is (a tumble moves him), on a side kept until he crosses to it */
      if (!sl.side) sl.side = st.x > 0.6 ? -1 : 1; var fl = ph ? 0.8 : 3; if ((sl.side > 0 && skX > fl) || (sl.side < 0 && skX < -fl)) sl.side = -sl.side;   /* review 15 SMALL 5: on a phone it went half off the left edge: it crosses to the open side sooner */
      const cross = Math.abs(sl.x - skX) < side * 0.85, tx = skX + sl.side * side * (st.tumble > 0 ? 1.4 : 1),   /* more room while he tumbles */ tz2 = cross ? Math.min(tz, -5) : tz;   /* changing sides, it runs ahead up the slope, never across him */   /* SNOW-STORY-1 (3G2): on a phone it was half off the right edge: closer beside him, a little further ahead */
      sl.z += (tz2 - sl.z) * Math.min(1, dt * (cross ? 3 : 1.6)); sl.x += (tx - sl.x) * Math.min(1, dt * (cross && sl.z > -4 ? 0.3 : 2.5));
      sledM.visible = true; sledM.scale.set(sh * sa, sh, 1); sledM.position.set(sl.x, H(sl.x, Tr - sl.z) + sh / 2 - 0.08 + Math.abs(Math.sin(st.t * 9)) * 0.04, sl.z);
      if (sl.oops > 0) { sl.oops = Math.max(0, sl.oops - dt / 2.0); const ph = 1 - sl.oops, sd = sl.side || 1;   /* SKI: the Pine Ridge racer shows off, hops, and lands in the snow (a harmless tumble), then pops up */
        if (ph < 0.3) { sledM.position.y += Math.sin(ph / 0.3 * Math.PI) * 1.1; sledM.rotation.z = CALM ? 0 : -sd * ph / 0.3 * 2.4; }
        else if (ph < 0.75) { if (!sl.plop) { sl.plop = 1; const p0 = { x: sl.x, y: H(sl.x, Tr - sl.z) + 0.3, z: sl.z }; if (GF) GF.splash(p0, CALM ? 10 : 40, 0xffffff); else puff(sl.x, p0.y, sl.z, 40, 1.6, 0); }
          sledM.rotation.z = CALM ? 0 : -sd * 1.45; sledM.position.y -= sh * 0.42; }
        else { sledM.rotation.z *= 0.8; sledM.position.y -= sh * 0.42 * (1 - (ph - 0.75) / 0.25); }
        if (!sl.oops) { sledM.rotation.z = 0; sl.plop = 0; } }
    }
    if (st.air > 0) { const k0 = st.air; st.air = Math.max(0, st.air - dt / (st.airDur || 1.35)); const ph = 1 - st.air; skier.position.y += Math.sin(ph * Math.PI) * (st.airH || 1.6); skier.rotation.z = Math.sin(ph * Math.PI * 2) * 0.16;
      if (k0 > 0 && st.air === 0) { puff(st.x, gy, 0, 30, 1.3, 0); st.sq = 1; if (onLand) onLand((st.airH || 1) > 1.2); } }
    if (st.tumble > 0) { st.tumble = Math.max(0, st.tumble - dt / 2.2); const ph = 1 - st.tumble, side = st.x > 0 ? -1 : 1;
      const tip = ph < 0.25 ? ph / 0.25 : ph < 0.75 ? 1 : 1 - (ph - 0.75) / 0.25, e = tip * tip * (3 - 2 * tip);   /* over, a moment in the bank, back up */
      skier.rotation.z = side * 1.6 * e; skier.position.y -= 0.3 * e; skier.position.x += side * 0.3 * e;
      const b = Math.min(1, ph / 0.2) * (ph > 0.85 ? 1 - (ph - 0.85) / 0.15 : 1); bank.position.set(st.x + side * 0.75, gy - 0.1, -0.15); bank.scale.set(1.1 * b, 0.85 * b, 0.8 * b); bank.visible = b > 0.02;
      if (ph > 0.24 && ph < 0.28 && !st.tumbled) { st.tumbled = true; puff(st.x + side * 0.4, gy + 0.4, 0, 34, 1.8, 0); } if (st.tumble === 0) { st.tumbled = false; bank.visible = false; skier.rotation.z = 0; } }
    else if (st.stumble > 0) { st.stumble = Math.max(0, st.stumble - dt * 0.9); const k = st.stumble; skier.rotation.z = Math.sin(k * 14) * 0.5 * k; skier.position.y -= 0.35 * Math.sin(k * Math.PI); } else if (!(st.air > 0)) skier.rotation.z = SKI && !CALM ? Math.max(-0.2, Math.min(0.2, -st.vx * 0.05)) : 0;   /* G-SKI-5: he leans into the carve */
    if (st.trick && !(st.tumble > 0)) { const tr = st.trick; tr.k = Math.min(1, tr.k + dt / tr.dur); const e = tr.k, up = Math.sin(e * Math.PI);
      skier.position.y += up * 1.3 * (tr.hi || 1);
      if (tr.spin) skier.rotation.z = tr.spin * (1 - Math.cos(e * Math.PI)) * Math.PI;   /* one whole turn (two for the big spin), slow at take-off and landing */
      if (tr.twist) skier.scale.x *= Math.cos(e * Math.PI * 2);   /* turns round in the air and back */
      if (tr.grab) skier.rotation.z = Math.sin(e * Math.PI) * 0.45;
      if (e >= 1) { st.trick = null; skier.rotation.z = 0; puff(st.x, gy, 0, 30, 1.3, 0); } }

    { const up = st.air > 0 ? Math.sin((1 - st.air) * Math.PI) : 0; const sz = 0.2 - up * 1.1; shadow.position.set(st.x + 0.1, H(st.x + 0.1, Tr - sz) + 0.06, sz); shadow.scale.set(1 - up * 0.2, 1 - up * 0.45, 1); shadow.material.map = up > 0.05 ? airBlob : groundBlob; }   /* in the air his shadow stays on the snow: the gap shows the jump */
    if (Math.abs(st.vx) > 1.2 && st.speed > 3 && Math.random() < 0.6) puff(st.x, gy, 0.5, 2, 0.6, -Math.sign(st.vx));
    /* tracks */
    if (!trk.length || Tr - trk[trk.length - 1].s > 0.6) { trk.push({ x: st.x, s: Tr }); if (trk.length > TRK) trk.shift(); }
    for (let k = 0; k < 2; k++) for (let i = 0; i < TRK; i++) { const p = trk[Math.max(0, trk.length - TRK + i)] || { x: st.x, s: Tr }, off = k ? 0.16 : -0.16, z = -(p.s - Tr), y = H(p.x + off, p.s) + 0.03, a = ((k * TRK + i) * 2) * 3;
      trkP[a] = p.x + off - 0.045; trkP[a + 1] = y; trkP[a + 2] = z; trkP[a + 3] = p.x + off + 0.045; trkP[a + 4] = y; trkP[a + 5] = z; }
    trkG.attributes.position.needsUpdate = true;
    placeChunks(false); drawProps(); updateFence();
    ice.position.z = -140 + ((Tr * 1) % 10); T.ice.offset.y = 0;
    /* gates */
    if (G) {
      const z = -(G.s - Tr), d = G.s - Tr; G.grp.position.z = z; G.grp.position.x = bx(z);
      G.gates.forEach(g => { g.g.position.y = H(g.x, G.s); g.g.visible = d > -3;   /* gone before the camera reaches it */ if (M.night && G.right < 0) { const b = Math.max(0.25, Math.min(1, 2.2 - d / 30));   /* the lantern run: each board glows in as he comes near, readable when he may choose */ g.bm.color.setScalar(b); } });
      if (FREE && G.chosen < 0 && G.near) { const ll = this_lineLane(); G.gates.forEach((g, i) => { const k = i === ll ? 1.14 + (CALM ? 0 : Math.abs(Math.sin(st.t * 4)) * 0.04) : 1; g.board.scale.set(k, k, 1); }); }   /* review SHOULD: the gate his line is on grows a little */
      if (G.ok === false && G.right >= 0) { const g = G.gates[G.right]; const k = 1 + Math.abs(Math.sin(st.t * 9)) * 0.16; g.board.scale.set(k, k, 1); }
      if (onNear && !G.near && d < (camera.aspect < 0.8 ? 30 : 36)) { G.near = true; onNear(); }   /* a phone zooms in on far gates, so they read from 30 m */
      if (!G.passed && G.chosen >= 0 && d < 0.4) {
        G.passed = true; const g = G.gates[G.chosen];
        if (G.ok) { plantPole(g.x + BW / 2 + 0.3, G.s - 0.2); puff(st.x, gy, 0, 26, 1.4, 0); sparkle(g.x, gy + 2.6, z); if (st.zoom && !(st.air > 0)) startTrick(); else st.combo = 0; if (nos.visible && Math.abs(nosS - G.s) < 3) nosT0 = st.t; }
        else { puff(st.x, gy, 0, 70, 2.2, 0); st.tumble = 1; st.speed *= 0.3; bank.visible = true; bank.scale.set(0.2, 0.1, 0.2); }   /* GDIR 1: a miss: he tumbles into a soft snowbank (painted snow), skis up, then gets up */
        if (onPass) onPass(G.ok);
      }
      if (d < -14 && G.passed) clearGates();
    }
    if (nos.visible) { const nd = nosS - Tr, ht = st.t - nosT0, hop = ht < 0.9 ? Math.abs(Math.sin(ht / 0.9 * Math.PI * 2)) * 0.55 : 0;   /* two happy hops */
      nos.position.set(nosX + bx(-nd), H(nosX, nosS) - 0.1 + hop, -nd); if (nd < -6) nos.visible = false; }
    for (let k = mounds.length - 1; k >= 0; k--) { const o = mounds[k]; o.m.position.set(o.x + bx(-(o.s - Tr)), H(o.x, o.s) - 0.1, -(o.s - Tr)); if (SKI) o.m.visible = o.s - Tr > -2;
      if (o.slide && o.grow < 1) { o.grow = Math.min(1, o.grow + dt / 1.3); const e = o.grow, z = -(o.s - Tr), sx = o.from + (o.x - o.from) * Math.min(1, e * 1.3);   /* SKI snow slide: powder pours down the side slope onto his lane and piles up */
        o.m.scale.set(1.9 * e, 1.15 * e, 1.5 * e); if (GF) { const at = { x: sx + bx(z), y: H(sx, o.s) + 0.6 + (1 - e) * 4.5, z }; if (!CALM) GF.splash(at, 9, 0xf7fbff); if (Math.random() < (CALM ? 0.25 : 0.6)) GF.dust(at, CALM ? 2 : 5, 0xffffff); } else puff(sx, H(sx, o.s) + 1, z, 6, 1.4, -Math.sign(o.from)); }
      if (o.ramp) { o.m.position.y = H(o.x, o.s); if (!o.done && Tr >= o.s + 1.2) { o.done = true; const on = Math.abs(st.x - o.x) < 1.5; if (on) { st.air = 1; st.airDur = 1.35; st.airH = 1.6; st.speed = Math.max(st.speed, 12); } if (onJump) onJump(on); } }
      else if (!o.done && Tr >= o.s - 0.9) { o.done = true; const hit = Math.abs(st.x - o.x) < 1.35;
        if (hit) { st.speed *= o.rock ? 0.2 : 0.35; st.stumble = Math.max(st.stumble, o.rock ? 0.8 : 0.55); puff(o.x, H(o.x, o.s) + 0.5, 0, 36, 1.5, 0); if (!o.rock) o.m.scale.y = 0.25; }
        if (onBump) onBump(hit, !!o.rock, Math.abs(st.x - o.x)); }   /* SKI: how close he came (a near miss is a cheer) */
      if (o.s < Tr - 12) { scene.remove(o.m); mounds.splice(k, 1); } }
    /* past a gate with no mound ahead, he glides back to the middle (with a mound, he must steer himself) */
    if ((!G || (G.passed && G.s - Tr < -6)) && !mounds.some(o => !o.done) && !(SKI && seg) && !st.hold && !PK.on) st.tx = 0;
    if (SKI) skiStep(dt, gy); if (SKI && (PK.on || PK.list.length)) pkStep(dt);
    planted.forEach(p => { p.m.position.set(p.x + bx(-(p.s - Tr)), H(p.x, p.s), -(p.s - Tr)); p.t += dt; const f = p.m.children[0]; if (f) f.rotation.y = Math.sin(p.t * 6 + p.x) * 0.35; if (p.t < 0.35) p.m.scale.y = Math.max(0.05, p.t / 0.35); else p.m.scale.y = 1; });
    /* particles */
    for (let i = 0; i < FN; i++) { fallP[i * 3 + 1] -= dt * (1.4 + (i % 7) * 0.12); fallP[i * 3] += Math.sin(st.t + i) * dt * 0.4; fallP[i * 3 + 2] += st.speed * dt * 0.9;
      if (fallP[i * 3 + 1] < -1 || fallP[i * 3 + 2] > 10) { fallP[i * 3 + 1] = 6 + Math.random() * 16; fallP[i * 3 + 2] = -Math.random() * 60; fallP[i * 3] = st.x + (Math.random() - 0.5) * 60; } }
    fallG.attributes.position.needsUpdate = true;
    for (let i = 0; i < SN; i++) { if (sprL[i] <= 0) { sprP[i * 3 + 1] = -99; continue; } sprL[i] -= dt; sprV[i * 3 + 1] -= 9 * dt; sprP[i * 3] += sprV[i * 3] * dt; sprP[i * 3 + 1] += sprV[i * 3 + 1] * dt; sprP[i * 3 + 2] += (sprV[i * 3 + 2] + st.speed * 0.5) * dt; }
    sprG.attributes.position.needsUpdate = true;
    for (let i = 0; i < GN; i++) { if (glL[i] <= 0) { glP[i * 3 + 1] = -99; continue; } glL[i] -= dt; glV[i * 3 + 1] -= 6 * dt; glP[i * 3] += glV[i * 3] * dt; glP[i * 3 + 1] += glV[i * 3 + 1] * dt; glP[i * 3 + 2] += (glV[i * 3 + 2] + st.speed) * dt; }
    glG.attributes.position.needsUpdate = true;
    /* camera behind him, lower in a tuck; further back on a tall phone so every gate shows */
    const tall = camera.aspect < 0.8, back = tall ? 9.5 : 7.2, high = (st.tuck ? 2.6 : 3.3) + (tall ? 1.4 : 0);
    /* between gates a phone follows him closer, so after an outer gate he never rides at the edge of the screen (smoothed, no jump) */
    const choosing = tall && G && !G.passed && G.chosen < 0; st.cf += ((tall ? (choosing ? (FREE ? 0.7 : 0) : 0.8) : 0.6) - st.cf) * Math.min(1, dt * 4);   /* review 9 MUST 3: on a phone the camera faces the middle while he decides, so both outer boards stay on screen */
    st.lf = st.lf == null ? 0.45 : st.lf + ((choosing ? 0 : 0.45) - st.lf) * Math.min(1, dt * 4);   /* once he has chosen, the other gates need not stay in view (re-review: half off the edge after an outer gate) */
    const cx = st.x * st.cf;
    camera.position.set(cx, gy + high, back); camera.lookAt(st.x * st.lf + bend.cur * 0.22, gy + 1.2, -16); if (SKI && !CALM && bend.cur) camera.rotateZ(-bend.cur * 0.004);   /* SKI: he looks into the turn and the view banks with it */   /* the camera stays put in a jump: he rises above his shadow on the snow */
    /* a tall phone: zoom in on gates that are still far (54 degrees at 20 m or more), out to 76 at the stop (10 m), so the gate
       words read big while he decides and all three whole boards show when he waits (at a fixed 70 the far words were about 16 px and the outer boards were cut off at the stop) */
    { const gd = G && !G.passed ? G.s - Tr : 99, base = tall ? 76 : camera.aspect < 1.2 ? 60 : 50, far = tall ? 54 : base - 10,
        want = gd >= 99 ? (tall ? 62 : base) : base - (base - far) * Math.max(0, Math.min(1, (gd - 10) / 10)) + (SKI && gd >= 99 && !CALM ? Math.max(0, Math.min(9, (st.speed - 13) * 0.7)) : 0);   /* G-SKI-5: speed widens the view (turbo, steep runs), never while gates wait */   /* review 2: on a computer too, far gates zoom in so the words read big */
      if (Math.abs(camera.fov - want) > 0.05) { camera.fov += (want - camera.fov) * Math.min(1, dt * 4); camera.updateProjectionMatrix(); } }
    sky.position.copy(camera.position); stars.position.copy(camera.position); pano.position.set(camera.position.x, camera.position.y + 140, camera.position.z);
    renderer.render(scene, camera);
    /* a slow machine: fewer pixels (judged on time, not frames) */
    if (GQ) { GM.tick(now); GQ.tick(dt); GF.viewHeight(canvas.clientHeight); GF.tick(dt); }
    else if (dt > 0) { if (dt > 1 / 22) st.slowT += dt; else st.slowT = Math.max(0, st.slowT - dt * 0.5); if (st.slowT > 2.5 && pr > 0.6) { pr = Math.max(0.6, pr - 0.3); renderer.setPixelRatio(pr); resize(); st.slowT = 0; } }
    st.frames++; if (dt > 0) st.fpsE = st.fpsE ? st.fpsE * 0.97 + 0.03 / dt : 1 / dt;
  }
  /* ---------- SKI: the bends, the mogul rows, the pull (only with opt.ski) ---------- */
  let seg = null, onMogul = null, onWide = null, wideT = 0;
  const moguls = [], MOGN = 56, mogMat = new THREE.MeshStandardMaterial({ map: T.snow, color: 0xf2f7ff, emissive: 0x6f93c8, emissiveIntensity: 0.1, roughness: 0.85 });
  const mogIM = SKI ? new THREE.InstancedMesh(moundGeo, mogMat, MOGN) : null;
  /* opt.edge (Cedar Peak, ski-g1-rev2 MUST 1): striped course poles every 7 m down both edges, so a bend reads as a turn; opt.goal: a picture
     waiting at the finish (the new ambulance) that he skis toward in the final stretch (MUST 2). Painted library art only (RULES 17). */
  const EDGE = SKI && opt.edge ? [] : null, EDGE_N = 15, EDGE_D = 7;
  if (EDGE) for (let i = 0; i < EDGE_N * 2; i++) { const m = new THREE.Mesh(poleGeo, poleMats[i % 2]); m.scale.set(0.55, 0.5, 1); scene.add(m); EDGE.push(m); }
  let goalS = null, goalF = null; if (SKI && opt.goal) texL.loadAsync(opt.goal).then(tx => { tx.colorSpace = THREE.SRGBColorSpace; goalS = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, alphaTest: 0.1, fog: false })); goalS.center.set(0.5, 0.02); const a = tx.image.width / tx.image.height, hh = 2.6; goalS.scale.set(hh * a, hh, 1); goalS.visible = false; scene.add(goalS); }).catch(() => {});
  if (SKI) { [snowMat, iceMat, fenceMat].forEach(bendMat); mogIM.frustumCulled = false; mogIM.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(mogIM); }
  /* a stretch of course: len metres, the bend B (metres sideways at 60 m ahead; + right), shape 'c' one turn or 's' two, rows of moguls */
  function segment(o) { if (!SKI) return null; const s0 = Tr, len = o.len || 46, k = CALM ? 0.55 : 1;
    seg = { s0, len, B: (o.B || 0) * k, shape: o.shape || 'c', rows: [] };
    const n = o.moguls || 0; for (let r = 0; r < n; r++) seg.rows.push({ s: s0 + 16 + (len - 26) * (n > 1 ? r / (n - 1) : 0.5), done: false });
    moguls.push.apply(moguls, seg.rows); return seg; }
  function skiStep(dt, gy) {
    if (EDGE) { const s0 = Math.ceil(Tr / EDGE_D) * EDGE_D; for (let i = 0; i < EDGE_N; i++) { const s = s0 + i * EDGE_D, z = -(s - Tr), b = bx(z); [-1, 1].forEach((sd, k) => { const m = EDGE[i * 2 + k], x = sd * 7.7; m.position.set(x + b, H(x, s) - 0.05, z); m.rotation.y = 0; }); } }
    if (goalS) { if (goalF == null) goalS.visible = false; else { const z = -(70 - 58 * goalF), x = 9.2;   /* beyond the edge poles, never behind a gate board */ goalS.visible = true; goalS.position.set(x + bx(z), H(x, Tr - z), z); } }
    if (seg) { const u = (Tr - seg.s0) / seg.len; if (u >= 1) seg = null; else bend.tgt = seg.B * (seg.shape === 's' ? Math.sin(u * Math.PI * 2) : Math.sin(u * Math.PI)); }
    if (!seg || (G && !G.passed)) bend.tgt = 0;   /* the course runs straight while gates are up: nothing moves while he reads and chooses */
    bend.cur += (bend.tgt - bend.cur) * Math.min(1, dt * 2.2); if (Math.abs(bend.cur) < 0.01 && !bend.tgt) bend.cur = 0; bendU.value = bend.cur;
    /* the pull: a turn carries him to its outside; he steers into it. Brushing the bank costs speed, never money */
    if (st.ride && !st.paused && bend.cur) { st.tx -= bend.cur * 0.1 * Math.min(1.3, st.speed / 13) * dt; st.tx = Math.max(-7.4, Math.min(7.4, st.tx));
      if (Math.abs(bend.cur) > 2 && Math.random() < Math.abs(bend.cur) * 0.05) { if (GF) GF.spray({ x: st.x, y: gy, z: 0.2 }, -Math.sign(bend.cur), 6); else puff(st.x, gy, 0.4, 3, 1.0, -Math.sign(bend.cur)); } }   /* snow sprays off his skis in a turn */
    wideT = Math.max(0, wideT - dt);
    if (Math.abs(st.x) > 6.6 && !wideT && st.ride) { wideT = 1.4; const sd = Math.sign(st.x); st.speed *= 0.55; st.stumble = Math.max(st.stumble, 0.6); st.tx = sd * 3.4; st.vx = -sd * 2; puff(st.x + sd * 0.6, gy + 0.3, 0, 40, 1.6, -sd); if (onWide) onWide(); }
    /* mogul rows: in the air he clears one; on the ground he bounces over it and slows */
    let n = 0; for (let k = moguls.length - 1; k >= 0; k--) { const r = moguls[k], z = -(r.s - Tr);
      if (!r.done && Tr >= r.s - 0.3) { r.done = true; const clear = st.air > 0;
        if (clear) { if (GF) GF.sparks({ x: st.x, y: gy + 1.4, z: -0.5 }, 16, 0xbfe3ff); else sparkle(st.x, gy + 1.2, 0); puff(st.x, gy, 0, 18, 1.2, 0); }
        else { st.air = 1; st.airDur = 0.42; st.airH = 0.55; st.speed *= 0.8; puff(st.x, gy, 0, 26, 1.4, 0); }
        if (onMogul) onMogul(clear); }
      if (r.s < Tr - 10) { moguls.splice(k, 1); continue; } if (z > 1.5) continue;   /* a row he has passed is gone (never between him and the camera) */
      for (let i = 0; i < 7 && n < MOGN; i++) { const x = -6 + i * 2 + ((Math.floor(r.s) % 2) ? 0.5 : -0.5); q.identity(); v3.set(x + bx(z), H(x, r.s) - 0.12, z); sc3.set(1.0, 0.85, 0.8); m4.compose(v3, q, sc3); mogIM.setMatrixAt(n++, m4); } }
    for (let i = n; i < MOGN; i++) { m4.makeScale(0, 0, 0); mogIM.setMatrixAt(i, m4); } mogIM.instanceMatrix.needsUpdate = true;
  }
  /* ---------- G-SKI-5 (Cedar Peak only, opt-in: Snowline never calls these): THE PATROL FIELD and THE TRAIL MARKER LINE ----------
     field(list): base-ten pieces (h a hundred flat, t a ten rod, o a one cube) stand on the snow ahead; he steers over one and it is his
     (onGrab), or jumps / steers past it. line(spec): a number line painted across the course (one tick a number, labels he is given); where
     his skis cross it is his number (onLine). fine(on): precision steering on the line: a tap moves one tick, a held key moves slowly. The
     pieces are the math model itself (a flat of 100 squares, a rod of 10, one cube), drawn from their squares like the Yard's pieces. */
  const PK = { on: false, list: [], onGrab: null, line: null, onLine: null, fine: 0, reach: 1 };
  function pieceTex(cols, rows, hex) { const c = document.createElement('canvas'), u = 26; c.width = cols * u + 4; c.height = rows * u + 4; const g = c.getContext('2d');
    g.fillStyle = hex; g.fillRect(0, 0, c.width, c.height); g.strokeStyle = 'rgba(20,30,60,0.55)'; g.lineWidth = 2;
    for (let i = 0; i <= cols; i++) { g.beginPath(); g.moveTo(2 + i * u, 2); g.lineTo(2 + i * u, 2 + rows * u); g.stroke(); }
    for (let j = 0; j <= rows; j++) { g.beginPath(); g.moveTo(2, 2 + j * u); g.lineTo(2 + cols * u, 2 + j * u); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(2, 2, cols * u, 5); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  const PCS = {};
  function pieceMesh(kind) {
    if (!PCS[kind]) { const d = kind === 'h' ? [10, 10, '#f2b544', 1.7, 1.7] : kind === 't' ? [10, 1, '#5cc8a8', 2.1, 0.32] : [1, 1, '#ff8a5c', 0.5, 0.5];
      PCS[kind] = { geo: new THREE.BoxGeometry(d[3], d[4], kind === 'o' ? 0.5 : 0.16), mat: new THREE.MeshStandardMaterial({ map: pieceTex(d[0], d[1], d[2]), roughness: 0.6, emissive: 0x222222, emissiveIntensity: 0.25 }) }; }
    const g = new THREE.Group(), m = new THREE.Mesh(PCS[kind].geo, PCS[kind].mat); m.rotation.x = -0.35; m.position.y = kind === 'h' ? 1.15 : kind === 't' ? 0.7 : 0.55; g.add(m);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(kind === 'h' ? 1.0 : kind === 't' ? 1.1 : 0.4, 16), new THREE.MeshBasicMaterial({ color: 0x9fb4d8, transparent: true, opacity: 0.35, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.04; g.add(sh);
    g.userData.box = m; return g; }
  function field(list) { clearField(); PK.on = true; list.forEach(p => { const m = pieceMesh(p.kind); scene.add(m); PK.list.push({ m, kind: p.kind, x: p.x, s: Tr + p.d, done: false, t: Math.random() * 6 }); }); return PK.list.length; }
  function clearField() { PK.list.splice(0).forEach(o => scene.remove(o.m)); PK.on = !!PK.line; }
  function lineTex(spec) { const n = spec.hi - spec.lo, c = document.createElement('canvas'); c.width = 2048; c.height = 160; const g = c.getContext('2d');
    g.fillStyle = 'rgba(28,52,96,0.88)'; g.fillRect(0, 54, 2048, 22); const X = v => 40 + (v - spec.lo) / n * 1968;
    for (let v = spec.lo; v <= spec.hi; v++) { const big = v % 10 === 0, x = X(v); g.fillStyle = big ? '#10284f' : '#2c4a7c'; g.fillRect(x - (big ? 5 : 2.5), big ? 10 : 30, big ? 10 : 5, big ? 110 : 66); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function labelSprite(txt, gold) { const c = document.createElement('canvas'); c.width = 256; c.height = 112; const g = c.getContext('2d');
    g.fillStyle = gold ? '#ffd451' : '#ffffff'; g.strokeStyle = '#10284f'; g.lineWidth = 8; const r = 22; g.beginPath(); g.roundRect(6, 6, 244, 100, r); g.fill(); g.stroke();
    g.fillStyle = '#10284f'; g.font = '800 64px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 128, 60);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.scale.set(1.5, 0.66, 1); sp.renderOrder = 9; return sp; }
  const LW = 10.8;
  function lineX(v) { const L = PK.line; return -LW / 2 + (v - L.lo) / (L.hi - L.lo) * LW; }
  function lineAt(x) { const L = PK.line; return Math.max(L.lo, Math.min(L.hi, L.lo + Math.round((x + LW / 2) / LW * (L.hi - L.lo)))); }
  function line(spec) { clearLine(); const g = new THREE.Group(), strip = new THREE.Mesh(new THREE.PlaneGeometry(LW + 0.6, 0.95), new THREE.MeshBasicMaterial({ map: lineTex(spec), transparent: true, depthWrite: false }));
    strip.rotation.x = -Math.PI / 2; strip.position.y = 0.06; strip.renderOrder = 5; g.add(strip); PK.line = Object.assign({ g, s: Tr + spec.d, done: false, labs: [] }, spec); if (spec.start != null) st.tx = Math.max(-LW / 2, Math.min(LW / 2, lineX(spec.start)));   /* REV-G-SKI-5 MUST-1: his skis go to the gold flag; each tap is one mark from it, and standing still crosses on the start (wrong) */
    { const n = spec.hi - spec.lo + 1, pg = new THREE.InstancedMesh(new THREE.BoxGeometry(0.09, 1, 0.09), new THREE.MeshBasicMaterial({ color: 0x10284f }), n), M4 = new THREE.Matrix4();   /* a peg for every number: tallest at the tens, taller at the fives */
      for (let k = 0; k < n; k++) { const v = spec.lo + k, hh = v % 10 === 0 ? 0.75 : v % 5 === 0 ? 0.45 : 0.26; M4.makeScale(v % 10 === 0 ? 1.6 : 1, hh, v % 10 === 0 ? 1.6 : 1); M4.setPosition(lineX(v), hh / 2, 0); pg.setMatrixAt(k, M4); } g.add(pg); }
    (spec.labels || []).forEach(v => { const sp = labelSprite(String(v), false); sp.position.set(lineX(v), 1.15, 0); g.add(sp); PK.line.labs.push(sp); });
    if (spec.start != null) { const sp = labelSprite(String(spec.start), true); sp.position.set(lineX(spec.start), 2.0, 0); g.add(sp); const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 6), new THREE.MeshBasicMaterial({ color: 0xffb300 })); pin.position.set(lineX(spec.start), 0.75, 0); g.add(pin); }
    const mk = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 3), new THREE.MeshBasicMaterial({ color: 0xff3b6b, depthTest: false })); mk.rotation.x = Math.PI; mk.position.y = 0.5; mk.renderOrder = 10; g.add(mk); PK.line.mk = mk;
    scene.add(g); PK.on = true; return true; }
  function clearLine() { if (PK.line) scene.remove(PK.line.g); PK.line = null; PK.fine = 0; PK.on = PK.list.length > 0; }
  function pkStep(dt) {
    for (let k = PK.list.length - 1; k >= 0; k--) { const o = PK.list[k], z = -(o.s - Tr); o.t += dt; o.m.position.set(o.x + bx(z), H(o.x, o.s) - 0.05, z); o.m.visible = z < 2 && !o.done;
      if (o.m.userData.box) o.m.userData.box.position.y = (o.kind === 'h' ? 1.15 : o.kind === 't' ? 0.7 : 0.55) + Math.sin(o.t * 2.2) * 0.06;
      if (!o.done && Tr >= o.s - 0.5) { o.done = true; const got = Math.abs(st.x - o.x) < (o.kind === 't' ? 1.25 : o.kind === 'h' ? 1.05 : 0.85) * PK.reach && st.air <= 0; if (got) { puff(o.x, H(o.x, o.s) + 0.6, 0, 10, 0.9, 0); st.sq = Math.max(st.sq || 0, 0.6); if (PK.onGrab) PK.onGrab(o); } }
      if (o.s < Tr - 8) { scene.remove(o.m); PK.list.splice(k, 1); } }
    if (PK.list.length === 0 && !PK.line) PK.on = false;
    const L = PK.line; if (L) { const z = -(L.s - Tr); L.g.position.set(bx(z), H(0, L.s), z); const aim = PK.fine ? st.tx : st.x; L.mk.position.x = lineX(lineAt(aim)); L.mk.visible = !L.done;   /* the marker shows the mark he is steering to */
      if (PK.fine && Math.abs(st.tx - st.x) < 0.5) st.x += (st.tx - st.x) * Math.min(1, dt * 6);   /* on the line his skis settle onto the mark */
      if (!L.done && Tr >= L.s) { L.done = true; const v = lineAt(aim); if (PK.onLine) PK.onLine(v, lineX(v)); }
      if (L.s < Tr - 10) clearLine(); }
  }
  function this_lineLane() { if (!G) return -1; const ax = FREE && G.chosen < 0 && !G.passed ? st.tx : st.x; let li = 0; G.gates.forEach((g, i) => { if (Math.abs(g.x - ax) < Math.abs(G.gates[li].x - ax)) li = i; }); return li; }
  /* FIX-SNOWLINE-STEER: while the gates wait, the gate that grows is the one his skis are heading to (st.tx), not the one they are passing:
     held, his target runs up to 2.5 ahead of his skis, so he let go on the middle gate and slid on through the next one */
  function jump() { if (!SKI || st.paused || !st.ride || st.air > 0 || st.tumble > 0 || st.trick) return false; st.air = 1; st.airDur = 0.75; st.airH = 1.05; puff(st.x, H(st.x, Tr), 0, 14, 1.1, 0); return true; }

  setMood('c1'); requestAnimationFrame(frame);

  return {
    setMood, spawnGates,
    ride(on) { st.ride = !!on; },
    tuck(on) { st.tuck = !!on; },
    /* CEDAR-PEAK-2 (opt-in, inert unless called): his throttle (speed up, slow down, a turbo he fires), the gates taken away unanswered (a skip),
       and where he is on the screen (a finger steers toward itself) */
    throttle(m) { st.thr = Math.max(0.3, Math.min(2, +m || 1)); }, dropGates() { clearGates(); },
    meScreen() { const p = new THREE.Vector3(); skier.getWorldPosition(p); p.project(camera); const r = canvas.getBoundingClientRect(); return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height }; },
    pause(on) { st.paused = !!on; }, isPaused() { return st.paused; },
    speed(v) { st.want = v; }, want() { return st.want; },
    gold(on) { goldPoles = !!on; },
    crystal(on) { crystalNext = !!on; },
    whiteout(on) { white = !!on; if (white) { scene.fog.near = 18; scene.fog.far = 64; } else { scene.fog.near = M.night ? 25 : 45; scene.fog.far = M.night ? 170 : 300; } },
    lanterns(on) { lanternsOn = !!on; props.forEach(p => { if (p.kind === 'lan') p.on = !!M.lan || lanternsOn; }); },
    /* FREE (G-SNOW GAME LOOP FIRST): hold(-1|0|1) steers while held; aim(i) steers his line to gate i (a tap on a board, a number key; it
       is not an answer: only the gate line is); go() pushes on through the gates once he can read them; onCross(lane, clipped) at the line */
    hold(d) { const was = st.hold; st.hold = st.paused ? 0 : d > 0 ? 1 : d < 0 ? -1 : 0;
      /* FIX-SNOWLINE-STEER: he lets go, and his skis settle on the board of the gate that grew, never on the line between two gates */
      if (PK.fine && PK.line && was && !st.hold) st.tx = lineX(lineAt(st.tx));   /* G-SKI-5: let go on the line: his skis settle on the nearest tick */
      if (FREE && was && !st.hold && G && !G.passed && G.chosen < 0) { const g = G.gates[this_lineLane()]; if (g) st.tx = Math.max(g.x - BW / 2 + 0.3, Math.min(g.x + BW / 2 - 0.3, st.tx)); } }, aim(i) { if (st.paused || !G || G.chosen >= 0 || !G.gates[i]) return false; st.tx = G.gates[i].x; return true; },
    go() { if (!FREE || !G || G.chosen >= 0 || !G.near || st.paused) return false; st.go = true; st.ride = true; return true; }, going() { return !!st.go; },
    onCross(f) { onCross = f; }, free: FREE, lineLane() { return this_lineLane(); },
    onPass(f) { onPass = f; }, onNear(f) { onNear = f; }, onTrick(f) { onTrick = f; }, zooming() { return !!st.zoom; },
    gatesUp() { return !!(G && G.chosen < 0); },
    lanes() { return G ? G.gates.length : 0; },
    /* he chose lane i; the game already asked the judge: ok, and the right lane */
    commit(i, ok, right, fast) {
      if (!G || G.chosen >= 0) return false; G.chosen = i; G.ok = ok; st.tx = G.gates[i].x; st.ride = true; st.zoom = ok && fast ? 1 : 0; if (!ok) st.combo = 0;
      if (!ok) { G.right = right; G.gates.forEach((g, k) => { g.bm.map.dispose(); g.bm.map = boardTex(g.w, k === right ? 'right' : 'dim'); g.bm.color.setScalar(1); g.bm.needsUpdate = true; }); }
      else { const g = G.gates[i]; g.bm.map.dispose(); g.bm.map = boardTex(g.w, 'right'); g.bm.needsUpdate = true; }
      return true;
    },
    /* where a gate is on the screen (for the tap, the sparks and the coin) */
    screenOf(i) { if (!G || !G.gates[i]) return null; const g = G.gates[i]; const p = new THREE.Vector3(); g.board.getWorldPosition(p); p.project(camera);
      const r = canvas.getBoundingClientRect(); return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height }; },
    laneAt(cx) { if (!G) return -1; let best = -1, bd = 1e9; G.gates.forEach((g, i) => { const s = this.screenOf(i); const d = Math.abs(s.x - cx); if (d < bd) { bd = d; best = i; } }); return best; },
    center() { st.tx = 0; },
    /* a mound behind the gate he chose, in its lane: after the gate he steers around it */
    mound(gap) { if (!G || G.chosen < 0) return null; return addMound(G.gates[G.chosen].x, G.s + (gap || 22)); },
    ramp(gap) { if (!G || G.chosen < 0) return null; return addRamp(G.gates[G.chosen].x, G.s + (gap || 20)); },
    sled(lead) { if (lead == null) sl.lead = null; else { if (sl.lead == null) { const sd = camera.aspect < 0.8 ? 2.3 : 2.7; sl.z = 6; sl.side = st.x > 0.6 ? -1 : 1; sl.x = st.x + sl.side * sd; } sl.lead = lead; } },   /* the final-stretch sled: his lead (0-1), or null to hide it */
    onJump(f) { onJump = f; }, inAir() { return st.air > 0; }, clock() { return st.t; },   /* the world's own seconds: stop while paused, slow on a slow screen (the race uses it) */
    /* steer a lane's width left (-1) or right (1); only between gates, never while the gates wait for his choice */
    steer(dir) { if (G && !G.passed) return false; if (PK.fine && PK.line) { st.tx = lineX(lineAt(st.tx) + dir); return true; } st.tx = Math.max(-5.4, Math.min(5.4, st.tx + dir * 3.2)); return true; },
    field, clearField, kicker(x, d) { if (!SKI) return null; const o = addRamp(x || 0, Tr + (d || 15)); o.kick = 1; return o; }, onLand(f) { onLand = f; }, onPlough(f) { onPlough = SKI ? f : null; }, onGrab(f) { PK.onGrab = f; }, reach(m) { PK.reach = Math.max(1, Math.min(1.6, +m || 1)); }, fieldLeft() { return PK.list.filter(o => !o.done).length; }, line, clearLine, onLine(f) { PK.onLine = f; }, __pkList() { return PK.list.filter(o => !o.done).map(o => ({ kind: o.kind, x: o.x, s: o.s })); }, fine(on) { PK.fine = on ? 1 : 0; if (on && PK.line) st.tx = PK.line.start != null ? lineX(PK.line.start) : lineX(lineAt(st.x)); }, lineAt(x) { return PK.line ? lineAt(x == null ? st.x : x) : null; }, lineX(v) { return PK.line ? lineX(v) : null; }, pk() { return { on: PK.on, left: PK.list.filter(o => !o.done).length, line: PK.line ? { lo: PK.line.lo, hi: PK.line.hi, d: PK.line.s - Tr, done: PK.line.done, at: lineAt(PK.fine ? st.tx : st.x) } : null, fine: PK.fine }; },
    moundAhead() { return mounds.some(o => !o.done); },
    onBump(f) { onBump = f; }, clearMounds,
    /* SKI (opt.ski): a bending stretch with mogul rows; is it still running (the gates wait); a jump; his mogul and bank events */
    segment, segActive() { return !!(seg && seg.s0 + seg.len - Tr > 12); }, jump, onMogul(f) { onMogul = f; }, onWide(f) { onWide = f; },
    /* SKI humor and danger (MONDAY 2026-12-22): the Pine Ridge racer's show-off tumble (only while he is in view); a snow slide that pours
       onto his lane ahead, between gates only, so he steers around it (a near miss is a cheer, a hit only a stumble: never money, never the answer) */
    goal(f) { goalF = f == null ? null : Math.max(0, Math.min(1, f)); },   /* the finish picture: null hides it; 0 far ahead, 1 right beside him */
    rivalOops() { if (!SKI || sl.lead == null || !sledM.visible || sl.oops > 0) return false; sl.oops = 1; return true; },
    slide(gap) { if (!SKI || (G && !G.passed)) return null; const lane = Math.max(-3.2, Math.min(3.2, Math.round(st.x / 3.2) * 3.2)), sd = lane ? Math.sign(lane) : (Math.random() < 0.5 ? -1 : 1);
      const m = new THREE.Mesh(moundGeo, moundMat); m.scale.set(0.01, 0.01, 0.01); scene.add(m); const o = { m, x: lane, s: Tr + (gap || 34), done: false, slide: true, grow: 0, from: sd * 12 }; mounds.push(o); return o; },
    /* G-SNOW: a gust drops snow on him between gates (a harmless puff, a little wobble); never while gates wait, never in Calm */
    poof() { if (!SKI || CALM || !st.ride || st.paused || st.air > 0 || (G && !G.passed)) return false; const gy = H(st.x, Tr);
      if (GF) GF.spray({ x: st.x, y: gy + 2.4, z: -0.2 }, 0, 12); puff(st.x, gy + 2.1, 0.2, 34, 0.7, 0); st.stumble = Math.max(st.stumble || 0, 0.35); st.speed *= 0.9; return true; },
    bendNow() { return bend.cur; }, fps() { return GM ? GM.fps : Math.round(st.fpsE || 0); }, meter() { return GM ? Object.assign(GM.report(), { q: GQ.q }) : null; },
    /* a reward he earned (a streak milestone, a section, a race): fireworks over the slope ahead; never on a miss, never over the gates */
    cheer(big) { if (!GF) return; const y = H(st.x, Tr + 18); GF.fireworks({ x: st.x, y: y + 2, z: -18 }, big ? 4 : 2); }, moguls() { return moguls.filter(r => !r.done).map(r => r.s - Tr); },
    stats() { return { x: st.x, tx: st.tx, thr: st.thr, frames: st.frames, pr, speed: st.speed, Tr, sled: sledM.visible, gates: G ? G.gates.map(g => g.w) : [], chosen: G ? G.chosen : -1 }; }
  };
}
