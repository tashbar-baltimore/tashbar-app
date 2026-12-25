/* v2/app/games/jungle/world.js: THE JUNGLE VALLEY of Jungle Rescue (seat G-JUNGLE, 2026-12-24), in 3D (three.js, 2.0's own copy in v2/app/lib).
   A flooded jungle basin between green hills and a cliff of waterfalls. The flood plain IS the coordinate grid: the rescue map's lines lie
   on the water, a buoy floats at every crossing, number boards stand along the two axes. The rescue helicopter flies over it all the time;
   he flies it (the game hands this world his keys, stick or finger), lowers the winch, drops supply crates, follows flares.
   The world never judges: the game tells it what happened. Everything moves: the rotor, the water, the trees in the downwash, the
   waterfalls, birds, rain; the camera follows and leans with the helicopter; near things pass faster than the far hills.
   Code makes only shapes, light and movement (the helicopter is built from shapes in the colours of Dot's HOVER-ART-3 rescue helicopter,
   game-rescue-heli-back, until its 3D order JUNGLE-ART-1 comes); every picture is from art/.
   Pictures and models named here (so v2/build.js copies them): /pics/game-tex-meadow.webp /pics/game-tex-water.webp /pics/game-tex-granite.webp
   /pics/game-tex-bark.webp /pics/game-tex-planks.webp /pics/game-tex-cloth-white.webp /pics/game-falls-2.webp /pics/game-rescue-pano-storm.webp
   /models/game-house-2.glb /models/game-boy.glb /models/game-guide.glb /models/game-crate-chute-2.glb /models/game-eagle.glb
   /models/game-peak-2.glb /models/game-cloud.glb */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';

export const U = 6;   /* one grid step = 6 metres */
const CRUISE = 15, LOW = 8.5;
const MOODS = {
  day: { top: 0x3b7cc9, hor: 0xd8ecf0, fog: 0xbfd8d6, fogN: 90, fogF: 420, sun: 0xfff1d6, sunI: 3.0, hemi: 1.45, water: 0x6f9468 },
  gold: { top: 0x4a6aa8, hor: 0xffd7a6, fog: 0xe9c9a4, fogN: 80, fogF: 380, sun: 0xffc58a, sunI: 2.6, hemi: 1.25, water: 0x7c8a58 },
  storm: { top: 0x0f1626, hor: 0x2c3a4c, fog: 0x1f2a36, fogN: 40, fogF: 230, sun: 0x8fa6d0, sunI: 0.6, hemi: 0.62, water: 0x355048 }
};
function rnd(seed) { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
function vnoise(x, z) {   /* smooth value noise, 0..1 */
  const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi, u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  return h(xi, zi) * (1 - u) * (1 - v) + h(xi + 1, zi) * u * (1 - v) + h(xi, zi + 1) * (1 - u) * v + h(xi + 1, zi + 1) * u * v;
}
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export async function createWorld(canvas, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  let PR = Math.min(window.devicePixelRatio || 1, 1.5); renderer.setPixelRatio(PR);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1, 0.5, 2400);
  const texL = new THREE.TextureLoader();
  const tex = (u, r) => { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (r) t.repeat.set(r, r); return t; };
  const T = { meadow: tex('/pics/game-tex-meadow.webp', 46), water: tex('/pics/game-tex-water.webp', 26), granite: tex('/pics/game-tex-granite.webp', 3),
    bark: tex('/pics/game-tex-bark.webp'), planks: tex('/pics/game-tex-planks.webp'), cloth: tex('/pics/game-tex-cloth-white.webp'), falls: tex('/pics/game-falls-2.webp') };

  /* ---------- sky, sun, fog ---------- */
  const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0.35, 0.42, -1).normalize() }, sunC: { value: new THREE.Color() } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2000, 32, 16), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunC; varying vec3 vP; void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); float s = max(dot(vP, sunDir), 0.0); c += sunC * (pow(s, 600.0) * 2.0 + pow(s, 9.0) * 0.28); gl_FragColor = vec4(c, 1.0); }' }));
  scene.add(sky);
  const stormPano = new THREE.Mesh(new THREE.CylinderGeometry(900, 900, 700, 40, 1, true), new THREE.MeshBasicMaterial({ map: (() => { const t = tex('/pics/game-rescue-pano-storm.webp'); t.repeat.set(3, 1); return t; })(), side: THREE.BackSide, fog: false, transparent: true, opacity: 0.85, depthWrite: false }));
  stormPano.position.y = 200; stormPano.visible = false; scene.add(stormPano);
  scene.fog = new THREE.Fog(0xbfd8d6, 90, 420);
  const hemi = new THREE.HemisphereLight(0xdaf0ff, 0x3a4a22, 1.1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.6); sun.position.set(120, 160, -220); scene.add(sun);
  const flash = new THREE.PointLight(0xcfe0ff, 0, 900, 0); flash.position.set(0, 220, -120); scene.add(flash);

  /* ---------- the land: a flooded basin, jungle hills, a waterfall cliff to the north ---------- */
  function height(x, z) {
    const r = Math.max(Math.abs(x), z > 0 ? z * 0.55 : Math.abs(z)), edge = clamp((r - 40) / 50, 0, 1), e = edge * edge * (3 - 2 * edge);
    let h = -2 + e * (10 + vnoise(x * 0.018, z * 0.018) * 34 + vnoise(x * 0.06, z * 0.06) * 7);
    if (z < -95) h += clamp((-95 - z) / 25, 0, 1) * 46 * (0.75 + 0.25 * vnoise(x * 0.03, 3));   /* the cliff */
    if (r < 46) h += vnoise(x * 0.2, z * 0.2) * 0.6;
    return h;
  }
  const G = new THREE.PlaneGeometry(900, 900, 150, 150); G.rotateX(-Math.PI / 2);
  const pos = G.attributes.position, col = new Float32Array(pos.count * 3), c1 = new THREE.Color(), cMoss = new THREE.Color(0x3f6a2c), cDeep = new THREE.Color(0x1f3d1c), cRock = new THREE.Color(0x7d7564), cMud = new THREE.Color(0x6b5a3c);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = height(x, z); pos.setY(i, y);
    const s = Math.abs(height(x + 2, z) - height(x - 2, z)) + Math.abs(height(x, z + 2) - height(x, z - 2));
    c1.copy(y < 0.5 ? cMud : cMoss).lerp(cDeep, clamp(vnoise(x * 0.05, z * 0.05), 0, 1) * 0.6).lerp(cRock, clamp((s - 4) / 6, 0, 1));
    col[i * 3] = c1.r; col[i * 3 + 1] = c1.g; col[i * 3 + 2] = c1.b;
  }
  G.setAttribute('color', new THREE.BufferAttribute(col, 3)); G.computeVertexNormals();
  const land = new THREE.Mesh(G, new THREE.MeshLambertMaterial({ map: T.meadow, vertexColors: true })); scene.add(land);
  const waterMat = new THREE.MeshPhongMaterial({ map: T.water, color: 0x5f7f5a, shininess: 30, specular: 0x26302a });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), waterMat); water.rotation.x = -Math.PI / 2; water.position.y = 0; scene.add(water);

  /* waterfalls down the north cliff, with mist */
  const falls = [];
  [[-70, -118, 14, 44], [-20, -122, 22, 50], [48, -120, 12, 40], [100, -112, 9, 34]].forEach(([x, z, w, h]) => {
    const t = T.falls.clone(); t.needsUpdate = true; t.repeat.set(1, h / 18);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.92, depthWrite: false, fog: true }));
    m.position.set(x, h / 2 - 1, z + 9); m.rotation.x = -0.18; scene.add(m); falls.push(t);
  });

  /* ---------- the jungle: instanced trees on the hills, a few standing in the flood between crossings ---------- */
  const R = rnd(24);
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S3 = new THREE.Vector3(), E = new THREE.Euler();
  T.crown = T.meadow.clone(); T.crown.needsUpdate = true; T.crown.repeat.set(2.5, 2.5);   /* the meadow's clover leaves read as leaves on a crown */
  const crownG = (() => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i); const k = 0.82 + 0.3 * vnoise(V.x * 2.3 + 9, V.z * 2.3 + V.y * 1.7); p.setXYZ(i, V.x * k, V.y * k * (V.y < 0 ? 0.6 : 1), V.z * k); } g.computeVertexNormals(); return g; })(), trunkG = new THREE.CylinderGeometry(0.22, 0.42, 1, 6);
  const NT = 1700, crowns = new THREE.InstancedMesh(crownG, new THREE.MeshLambertMaterial({ map: T.crown, color: 0xffffff }), NT * 2), trunks = new THREE.InstancedMesh(trunkG, new THREE.MeshLambertMaterial({ map: T.bark, color: 0x8a7a66 }), NT);
  const treeAt = []; let ci = 0, ti = 0;
  const greens = [0x2f6b2a, 0x3d7d2f, 0x245a26, 0x4f8a35, 0x1d4d22, 0x5b8f3a, 0x37722d];
  function addTree(x, z, sc, sway) {
    const y = Math.max(height(x, z), -0.5), th = 5 * sc + R() * 4 * sc;
    M4.compose(V.set(x, y + th / 2, z), Q.identity(), S3.set(sc, th, sc)); trunks.setMatrixAt(ti++, M4);
    for (let k = 0; k < 2; k++) {
      const r = (2.2 + R() * 1.6) * sc * (k ? 0.75 : 1);
      E.set(R() * 0.4, R() * 6.28, R() * 0.4); Q.setFromEuler(E);
      M4.compose(V.set(x + (R() - 0.5) * sc * 1.6, y + th + r * (k ? 0.9 : 0.25), z + (R() - 0.5) * sc * 1.6), Q, S3.set(r, r * (0.62 + R() * 0.25), r));
      crowns.setMatrixAt(ci, M4); crowns.setColorAt(ci, c1.setHex(greens[Math.floor(R() * greens.length)]).multiplyScalar(0.85 + R() * 0.3)); ci++;
    }
    treeAt.push({ x, z, y: y + th, sway });
  }
  for (let n = 0; n < NT - 160 && ti < NT - 160; n++) {
    const a = R() * 6.283, d = 52 + Math.pow(R(), 0.7) * 300, x = Math.cos(a) * d, z = Math.sin(a) * d * 0.9 - 20;
    if (height(x, z) < 0.6) continue; if (z > 20 && z < 110 && Math.abs(x) < 95) continue;   /* nothing tall between the camera and the grid */
    addTree(x, z, 0.9 + R() * 1.1, false);
  }
  for (let n = 0; n < 900 && ti < NT; n++) {   /* trees in the flood, never near a crossing (the buoys stay clear) */
    const x = (R() - 0.5) * 84, z = (R() - 0.5) * 84, fx = x / U - Math.round(x / U), fz = z / U - Math.round(z / U);
    if (Math.abs(fx) < 0.36 || Math.abs(fz) < 0.36) continue; if (R() < 0.82) continue;
    addTree(x, z, 0.32 + R() * 0.18, true);
  }
  trunks.count = ti; crowns.count = ci; crowns.instanceColor.needsUpdate = true; scene.add(trunks, crowns);

  /* ---------- models ---------- */
  const loader = new GLTFLoader(), MODELS = {};
  const load = (n) => new Promise((ok) => loader.load('/models/' + n + '.glb', g => ok(MODELS[n] = g.scene), undefined, () => ok(null)));
  await Promise.all(['game-house-2', 'game-boy', 'game-guide', 'game-crate-chute-2', 'game-eagle', 'game-peak-2', 'game-cloud'].map(load));
  const fit = (obj, size, axis = 'x') => { const b = new THREE.Box3().setFromObject(obj), s = b.getSize(new THREE.Vector3()); obj.scale.multiplyScalar(size / (s[axis] || 1)); return obj; };
  if (MODELS['game-peak-2']) for (let i = 0; i < 14; i++) {   /* far ridges behind the hills */
    const p = MODELS['game-peak-2'].clone(), a = -2.6 + i * 0.4 + R() * 0.2, d = 470 + R() * 120; fit(p, 140 + R() * 90); p.position.set(Math.cos(a) * d, -10, Math.sin(a) * d * 0.8 - 60); p.rotation.y = R() * 6; scene.add(p);
  }
  const clouds = [];
  if (MODELS['game-cloud']) for (let i = 0; i < 12; i++) { const c = MODELS['game-cloud'].clone(); fit(c, 30 + R() * 40); c.position.set((R() - 0.5) * 700, 70 + R() * 50, -150 - R() * 350); scene.add(c); clouds.push(c); }

  /* ---------- the grid: lines on the water, a buoy at each crossing, number boards on the axes ---------- */
  let L = { min: 0, max: 10 }, cx = 5;
  const wx = (g) => (g - cx) * U, wz = (g) => -(g - cx) * U, gxOf = (x) => x / U + cx, gyOf = (z) => -z / U + cx;
  const gridG = new THREE.Group(); scene.add(gridG);
  const labelCache = {};
  function label(text, bg = '#e8602c', fg = '#fff') {
    const k = text + bg; if (labelCache[k]) return labelCache[k];
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    x.fillStyle = bg; x.beginPath(); x.roundRect ? x.roundRect(10, 18, 108, 92, 18) : x.rect(10, 18, 108, 92); x.fill(); x.lineWidth = 6; x.strokeStyle = 'rgba(0,0,0,.35)'; x.stroke();
    x.fillStyle = fg; x.font = '900 ' + (text.length > 2 ? 52 : 66) + 'px Andika, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 64, 66);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (labelCache[k] = t);
  }
  const buoyG = new THREE.CylinderGeometry(0.45, 0.55, 0.5, 10), buoyM = new THREE.MeshLambertMaterial({ color: 0xf08a2c, emissive: 0x3a1800 });
  let buoys = null;
  function buildGrid() {
    while (gridG.children.length) gridG.remove(gridG.children[0]);
    const pts = [], n0 = L.min, n1 = L.max;
    for (let i = n0; i <= n1; i++) { pts.push(wx(i), 0.12, wz(n0), wx(i), 0.12, wz(n1), wx(n0), 0.12, wz(i), wx(n1), 0.12, wz(i)); }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    gridG.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xe9fbff, transparent: true, opacity: 0.55 })));
    const ax0 = L.min < 0 ? 0 : n0, axM = new THREE.MeshBasicMaterial({ color: 0xffc83a, transparent: true, opacity: 0.9 }), span = (n1 - n0) * U + 4;
    const xa = new THREE.Mesh(new THREE.PlaneGeometry(span, 0.6), axM); xa.rotation.x = -Math.PI / 2; xa.position.set(wx((n0 + n1) / 2), 0.16, wz(ax0)); gridG.add(xa);
    const ya = new THREE.Mesh(new THREE.PlaneGeometry(0.6, span), axM); ya.rotation.x = -Math.PI / 2; ya.position.set(wx(ax0), 0.16, wz((n0 + n1) / 2)); gridG.add(ya);
    const nb = (n1 - n0 + 1) * (n1 - n0 + 1); buoys = new THREE.InstancedMesh(buoyG, buoyM, nb); let k = 0;
    for (let i = n0; i <= n1; i++) for (let j = n0; j <= n1; j++) { M4.compose(V.set(wx(i), 0.1, wz(j)), Q.identity(), S3.set(1, 1, 1)); buoys.setMatrixAt(k++, M4); }
    gridG.add(buoys);
    const post = new THREE.CylinderGeometry(0.18, 0.18, 4, 6), postM = new THREE.MeshLambertMaterial({ map: T.planks, color: 0x9a7a55 });
    const board = (text, x, z, bg) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: label(text, bg), depthWrite: false })); s.scale.set(4.2, 4.2, 1); s.position.set(x, 5.2, z); gridG.add(s);
      const p = new THREE.Mesh(post, postM); p.position.set(x, 2, z); gridG.add(p); };
    for (let i = n0; i <= n1; i++) {
      const t = i < 0 ? '\u2212' + (-i) : String(i);
      board(t, wx(i), wz(ax0) + (L.min < 0 ? 1.6 : 3.2), '#e8602c');                 /* across numbers, on the x axis */
      if (i !== ax0) board(t, wx(ax0) - (L.min < 0 ? 1.6 : 3.2), wz(i), '#2a7bd6');   /* one 0 at the corner (REV 12-24) */   /* up numbers, on the y axis */
    }
    const nameS = (t, x, z, bg) => { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const g = c.getContext('2d'); g.fillStyle = bg; g.beginPath(); g.roundRect ? g.roundRect(4, 8, 248, 80, 18) : g.rect(4, 8, 248, 80); g.fill();
      g.fillStyle = '#fff'; g.font = '900 46px Andika, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 128, 50); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, depthWrite: false })); s.scale.set(9, 3.4, 1); s.position.set(x, 7.5, z); gridG.add(s); };
    nameS('across \u2192', wx(n1) + 8, wz(ax0) + 3, '#e8602c'); nameS('up \u2191', wx(ax0) - 3, wz(n1) - 8, '#2a7bd6');
    if (L.min < 0) { nameS('river', wx(n0) - 9, wz(0), '#1b6f7a'); nameS('ridge', wx(0), wz(n0) + 8, '#6b5a3c'); }
  }

  /* the river and the ridge (four-quadrant levels): the x axis is a river channel, the y axis a log ridge, the base at (0, 0) */
  const quadG = new THREE.Group(); scene.add(quadG);
  function buildQuad() {
    while (quadG.children.length) quadG.remove(quadG.children[0]);
    if (L.min >= 0) return;
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(4, 4.4, 1, 24), new THREE.MeshLambertMaterial({ map: T.planks, color: 0xb59a76 })); pad.position.set(0, 0.3, 0); quadG.add(pad);
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.1, 32), new THREE.MeshBasicMaterial({ color: 0xffffff })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.82; quadG.add(ring);
    const lamp = new THREE.PointLight(0xffd27a, 30, 30, 1.6); lamp.position.set(0, 4, 0); quadG.add(lamp);
  }

  /* ---------- rooftops, camps and people at crossings ---------- */
  const spotG = new THREE.Group(); scene.add(spotG);
  const spots = {};   /* 'x,y' -> { g, people:[], kind } */
  const k2 = (x, y) => x + ',' + y;
  function person(kind) {
    const m = MODELS[kind === 'man' ? 'game-guide' : 'game-boy'];
    if (!m) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.9, 4, 8), new THREE.MeshLambertMaterial({ color: 0xffffff })); return b; }
    const p = m.clone(true); fit(p, kind === 'man' ? 2.5 : 1.9, 'y'); return p;   /* a little bigger than life, so he sees them from the air */
  }
  function addSpot(x, y, kind, folk) {
    const id = k2(x, y); removeSpot(x, y);
    const g = new THREE.Group(); g.position.set(wx(x), 0, wz(y)); const s = { g, people: [], kind, phase: R() * 6 };
    if (kind === 'roof') {
      if (MODELS['game-house-2']) { const h = MODELS['game-house-2'].clone(); fit(h, 3.4); h.position.y = -2.6; h.rotation.y = (R() < 0.5 ? 0 : Math.PI / 2); g.add(h); }
      else { const h = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2, 4), new THREE.MeshLambertMaterial({ color: 0xa8553a })); h.position.y = 0.8; g.add(h); }
    } else if (kind === 'camp') {
      const tent = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.2, 4), new THREE.MeshLambertMaterial({ map: T.cloth, color: 0xd9c08a })); tent.position.y = 1.4; tent.rotation.y = Math.PI / 4; g.add(tent);
      const isle = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 0.8, 12), new THREE.MeshLambertMaterial({ color: 0x6b5a3c })); isle.position.y = 0.1; g.add(isle);
    } else if (kind === 'rock') {
      const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8, 0), new THREE.MeshLambertMaterial({ map: T.granite, color: 0xc4beb0, emissive: 0x1c1a16 })); r.scale.y = 0.7; r.position.y = 0.4; g.add(r);
    }
    const top = kind === 'roof' ? 1.55 : kind === 'camp' ? 0.5 : 1.3;
    for (let i = 0; i < (folk || 0); i++) { const p = person(i === 0 && folk > 1 ? 'man' : 'boy'); p.position.set((i - (folk - 1) / 2) * 0.9, top, kind === 'roof' ? 0.9 : 1.6); g.add(p); s.people.push(p); }
    s.top = top; spotG.add(g); spots[id] = s; return s;
  }
  function removeSpot(x, y) { const s = spots[k2(x, y)]; if (s) { spotG.remove(s.g); delete spots[k2(x, y)]; } }
  function clearSpots() { Object.keys(spots).forEach(k => { spotG.remove(spots[k].g); delete spots[k]; }); }

  /* green smoke over a supplied camp, and the dotted rule line through the supplied points */
  const smokeT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const puffs = [];
  for (let i = 0; i < 90; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scene.add(s); puffs.push({ s, life: 0 }); }
  const smokers = [];
  function puff(x, y, z, color, size, up) { const p = puffs.find(p => p.life <= 0); if (!p) return; p.life = 1; p.s.visible = true; p.s.material.color.setHex(color); p.s.position.set(x, y, z); p.s.scale.setScalar(size); p.up = up; p.size = size; }
  const ruleLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: 0x7dff8a, dashSize: 1.2, gapSize: 0.8, linewidth: 2 })); scene.add(ruleLine);
  function setRuleLine(pts) {
    if (!pts || pts.length < 2) { ruleLine.visible = false; return; }
    ruleLine.geometry.dispose(); ruleLine.geometry = new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(wx(p[0]), 1.4, wz(p[1])))); ruleLine.computeLineDistances(); ruleLine.visible = true;
  }

  /* ---------- the rescue helicopter (shapes, Dot's rescue colours: white and rescue orange) ---------- */
  const heli = new THREE.Group(), body = new THREE.Group(); heli.add(body); scene.add(heli);
  const paintM = new THREE.MeshPhongMaterial({ color: 0xf26a1b, shininess: 70, specular: 0x553322 }), whiteM = new THREE.MeshPhongMaterial({ color: 0xf4f4f0, shininess: 80 }),
    darkM = new THREE.MeshPhongMaterial({ color: 0x2b2f36, shininess: 40 }), glassM = new THREE.MeshPhongMaterial({ color: 0x24435e, shininess: 140, specular: 0xbfe0ff, transparent: true, opacity: 0.88 });
  { /* the cabin: a long rounded body (not an egg), a pointed nose, a wide wrap-round windscreen, an orange lower half */
    const cab = new THREE.Mesh(new THREE.CapsuleGeometry(1.18, 2.6, 6, 18), whiteM); cab.rotation.x = Math.PI / 2; cab.scale.set(1, 1, 0.92); body.add(cab);
    const low = new THREE.Mesh(new THREE.CapsuleGeometry(1.2, 2.6, 6, 18, ), paintM); low.rotation.x = Math.PI / 2; low.scale.set(1.01, 1.01, 0.6); low.position.y = -0.45; body.add(low);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(1.0, 18, 12), whiteM); nose.scale.set(1, 0.82, 1.25); nose.position.set(0, -0.12, -2.05); body.add(nose);
    const glass = new THREE.Mesh(new THREE.SphereGeometry(1.08, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), glassM); glass.scale.set(1.0, 0.85, 1.35); glass.position.set(0, 0.05, -1.55); glass.rotation.x = -1.05; body.add(glass);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.0, 1.3), glassM); door.position.set(1.17, 0.25, -0.1); body.add(door);
    const door2 = door.clone(); door2.position.x = -1.17; body.add(door2);
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.48, 5.2, 12), paintM); boom.rotation.x = Math.PI / 2; boom.position.set(0, 0.35, 4.2); body.add(boom);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.5, 0.9), paintM); fin.position.set(0, 1.05, 6.6); fin.rotation.x = -0.35; body.add(fin);
    const stab = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.5), whiteM); stab.position.set(0, 0.45, 6.1); body.add(stab);
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(1.53, 0.09, 6, 30), paintM); stripe.rotation.y = Math.PI / 2; stripe.scale.set(1, 1, 1.75); stripe.position.y = 0.05; body.add(stripe);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.7, 10), darkM); mast.position.set(0, 1.65, 0); body.add(mast);
    const eng = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.4, 4, 10), whiteM); eng.rotation.x = Math.PI / 2; eng.position.set(0, 1.25, 0.8); body.add(eng);
    [-1, 1].forEach(s => { const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.6, 6), darkM); sk.rotation.x = Math.PI / 2; sk.position.set(s * 1.05, -1.55, 0); body.add(sk);
      [-0.8, 0.8].forEach(z => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 5), darkM); st.position.set(s * 0.95, -1.25, z); st.rotation.z = s * 0.35; body.add(st); }); });
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.12), darkM); arm.position.set(1.55, 0.8, -0.2); body.add(arm);
    const nav = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff3020 })); nav.position.set(0, 1.85, 6.9); body.add(nav); heli.userData.nav = nav;
  }
  const rotor = new THREE.Group(); rotor.position.set(0, 2.05, 0); body.add(rotor);
  for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 6.2), darkM); b.position.z = 3.1; const h = new THREE.Group(); h.rotation.y = i * Math.PI / 2; h.add(b); rotor.add(h); }
  const blur = new THREE.Mesh(new THREE.CircleGeometry(6.3, 40), new THREE.MeshBasicMaterial({ color: 0x1d2228, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide })); blur.rotation.x = -Math.PI / 2; blur.position.y = 2.06; body.add(blur);
  const tailR = new THREE.Group(); tailR.position.set(0.18, 1.0, 6.75); body.add(tailR);
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.6, 0.16), darkM); b.rotation.x = i * Math.PI / 2; tailR.add(b); }
  const lightS = new THREE.SpotLight(0xfff4d8, 0, 120, 0.42, 0.5, 1.2); lightS.position.set(0, -1, -1); heli.add(lightS); heli.add(lightS.target); lightS.target.position.set(0, -20, -9);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(5.5, 18, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1c8, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide })); beam.position.set(0, -10, -4.5); beam.rotation.x = 0.45; beam.visible = false; heli.add(beam);
  /* winch line and basket */
  const line = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 5), darkM); line.position.set(1.95, 0.8, -0.2); line.visible = false; body.add(line);
  const basket = new THREE.Group(); { const bb = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 2.0), new THREE.MeshLambertMaterial({ color: 0xf26a1b })); basket.add(bb);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.05, 5, 16), darkM); rim.rotation.x = Math.PI / 2; rim.scale.set(0.85, 1.2, 1); rim.position.y = 0.28; basket.add(rim); }
  basket.visible = false; scene.add(basket);
  /* shadow under the helicopter, and the aim ring at the crossing he would use */
  const shadowT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 4, 32, 32, 31); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(9, 12), new THREE.MeshBasicMaterial({ map: shadowT, transparent: true, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.2; scene.add(shadow);
  /* a faint line straight down from the helicopter to the water: from the camera's angle the helicopter looks further up the grid than the point under it */
  const plumb = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.55, depthWrite: false })); scene.add(plumb);
  const aim = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.75, 32), new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.95, depthWrite: false })); aim.rotation.x = -Math.PI / 2; aim.position.y = 0.3; scene.add(aim);
  /* coached guide: the column and the row of the answer glow (only when the game asks) */
  const guideM = new THREE.MeshBasicMaterial({ color: 0x7dff8a, transparent: true, opacity: 0.35, depthWrite: false });
  const gCol = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1), guideM), gRow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.6), guideM.clone());
  [gCol, gRow].forEach(m => { m.rotation.x = -Math.PI / 2; m.position.y = 0.2; m.visible = false; scene.add(m); });
  /* ripples of the downwash on the water */
  const ripG = new THREE.RingGeometry(0.8, 1.1, 28), ripples = [];
  for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(ripG, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.22; scene.add(m); ripples.push({ m, life: 0 }); }

  /* ---------- sparks, flares, crates, birds, rain ---------- */
  const NS = 260, spG = new THREE.BufferGeometry(), spP = new Float32Array(NS * 3), spC = new Float32Array(NS * 3), spV = [];
  for (let i = 0; i < NS; i++) { spV.push({ v: new THREE.Vector3(), life: 0 }); spP[i * 3 + 1] = -999; }
  spG.setAttribute('position', new THREE.BufferAttribute(spP, 3)); spG.setAttribute('color', new THREE.BufferAttribute(spC, 3));
  const sparks = new THREE.Points(spG, new THREE.PointsMaterial({ size: 0.7, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sparks.frustumCulled = false; scene.add(sparks);
  function burst(x, y, z, n, colors, speed = 12) {
    let k = 0; for (let i = 0; i < NS && k < n; i++) { const s = spV[i]; if (s.life > 0) continue; k++;
      s.life = 1 + Math.random() * 0.6; s.v.set((Math.random() - 0.5), Math.random() * 0.9 + 0.2, (Math.random() - 0.5)).normalize().multiplyScalar(speed * (0.4 + Math.random() * 0.8));
      spP[i * 3] = x; spP[i * 3 + 1] = y; spP[i * 3 + 2] = z; c1.setHex(colors[i % colors.length]); spC[i * 3] = c1.r; spC[i * 3 + 1] = c1.g; spC[i * 3 + 2] = c1.b; }
  }
  const flares = [];
  function flare(gx, gy, color = 0xff3b2a) {
    const x = wx(gx), z = wz(gy), m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), new THREE.MeshBasicMaterial({ color })), l = new THREE.PointLight(color, 60, 50, 1.5);
    m.position.set(x, 1, z); l.position.copy(m.position); scene.add(m, l); flares.push({ m, l, t: 0, x, z, color }); burst(x, 1, z, 20, [color, 0xffe08a], 6);
  }
  function clearFlares() { flares.forEach(f => scene.remove(f.m, f.l)); flares.length = 0; }
  const crates = [];
  function crate(gx, gy, own) {
    return new Promise(done => {
      const m = own || (MODELS['game-crate-chute-2'] ? MODELS['game-crate-chute-2'].clone(true) : new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), new THREE.MeshLambertMaterial({ map: T.planks })));
      if (!own) fit(m, 2.6, 'y'); m.position.copy(heli.position).add(V.set(0, -1.6, 0)); scene.add(m);
      crates.push({ m, from: m.position.clone(), to: new THREE.Vector3(wx(gx), 0.6, wz(gy)), t: 0, done });
    });
  }
  /* ---------- G-JUNGLE-2 (2026-12-25): two missions where the answer BUILDS something and the world tests it ----------
     THE RAFT (Stage 1, the 4th corner of a rectangle): three rescue barrels float at three corners, roped along two sides. He drops the
     4th barrel. Right: the last two ropes pull tight, the plank deck lays itself plank by plank, the family steps on and the raft sails
     to dry land. Wrong: the barrel bobs at his point, red ropes from its two neighbours show the slanted shape, then it sinks.
     THE ZIP LINE (Stage 3, the distance between two points on one line): hikers wait on a platform; a rescue tree stands on the same line.
     He picks the cable. The cable shoots across: too short drops into the river, too long sags into the water, the right one pulls tight
     and the hikers ride it across one by one. The world never judges: the game tells it right or wrong. */
  const ropeM = new THREE.MeshLambertMaterial({ color: 0xe8c060 }), redRopeM = new THREE.MeshBasicMaterial({ color: 0xff4a3a }), cableM = new THREE.MeshBasicMaterial({ color: 0xffc94a });
  const segG = new THREE.CylinderGeometry(1, 1, 1, 6), UPV = new THREE.Vector3(0, 1, 0);
  function stick(m, a, b, r) { const d = V.copy(b).sub(a), l = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(r, Math.max(0.01, l), r); if (l > 1e-4) m.quaternion.setFromUnitVectors(UPV, d.multiplyScalar(1 / l)); return m; }
  function barrelMesh() {
    const g = new THREE.Group(), b = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.7, 16), new THREE.MeshLambertMaterial({ color: 0xf26a1b }));
    g.add(b); [-0.5, 0.5].forEach(y => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.87, 0.09, 6, 18), new THREE.MeshLambertMaterial({ color: 0xffffff })); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); });
    return g;
  }
  const raftG = new THREE.Group(); scene.add(raftG);
  let rf = null; const sailing = [];
  function raftClear() { if (rf) { raftG.remove(rf.g); rf = null; } }
  function raftSet(corners) {
    raftClear(); const g = new THREE.Group(); raftG.add(g); rf = { g, corners, barrels: [], t: 0, bad: null };
    corners.forEach((q, i) => { const b = barrelMesh(); b.position.set(wx(q[0]), 0.55, wz(q[1])); b.userData.ph = i * 1.7; g.add(b); rf.barrels.push(b); });
    /* the two sides already roped: from the right-angle corner to each of the other two */
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { const a = corners[i], c = corners[j]; if (a[0] !== c[0] && a[1] !== c[1]) continue;
      g.add(stick(new THREE.Mesh(segG, ropeM), new THREE.Vector3(wx(a[0]), 1.1, wz(a[1])), new THREE.Vector3(wx(c[0]), 1.1, wz(c[1])), 0.09)); }
  }
  function raftDrop(gx, gy) { const b = barrelMesh(); return crate(gx, gy, b).then(() => b); }
  /* after the drop: ok = the raft closes and sails; else red ropes show the slanted shape and the barrel sinks. Resolves when the game may go on. */
  function raftClose(ok, gx, gy, barrel) {
    return new Promise(done => {
      if (!rf) { if (barrel) scene.remove(barrel); return done(); }
      const C = rf.corners, P4 = [gx, gy], pt = (q, y) => new THREE.Vector3(wx(q[0]), y, wz(q[1]));
      if (barrel) { scene.remove(barrel); barrel.position.set(wx(gx), 0.55, wz(gy)); barrel.userData.ph = 3; rf.g.add(barrel); rf.barrels.push(barrel); }
      if (ok) {
        if (rf.bad) { rf.g.remove(rf.bad.g); if (rf.bad.barrel) { rf.g.remove(rf.bad.barrel); rf.barrels.splice(rf.barrels.indexOf(rf.bad.barrel), 1); } rf.bad = null; }   /* a missed barrel never sails with the raft (REV SHOULD 6) */
        C.forEach(q => { if (q[0] === gx || q[1] === gy) rf.g.add(stick(new THREE.Mesh(segG, ropeM), pt(q, 1.1), pt(P4, 1.1), 0.09)); });
        const xs = C.map(q => q[0]).concat(gx), ys = C.map(q => q[1]).concat(gy), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        const deck = new THREE.Group(), w = (x1 - x0) * U, d = (y1 - y0) * U, n = Math.max(4, Math.round(d / 1.6)), pm = new THREE.MeshLambertMaterial({ map: T.planks, color: 0xd8b98a });
        deck.position.set((wx(x0) + wx(x1)) / 2, 0.95, (wz(y0) + wz(y1)) / 2); rf.g.add(deck);
        for (let i = 0; i < n; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, d / n * 0.86), pm); p.position.z = -d / 2 + (i + 0.5) * d / n; p.scale.x = 0.001; p.userData.at = i / n; deck.add(p); }
        const folk = []; for (let i = 0; i < 4; i++) { const p = person(i ? 'boy' : 'man'); p.position.set((i - 1.5) * 1.1, 0.15, 0); p.visible = false; deck.add(p); folk.push(p); }
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4, 6), darkM); pole.position.set(w / 2 - 0.6, 2, -d / 2 + 0.6); pole.visible = false; deck.add(pole);
        const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1), new THREE.MeshLambertMaterial({ color: 0xf26a1b, side: THREE.DoubleSide })); flag.position.set(0.8, 1.5, 0); pole.add(flag);
        burst(deck.position.x, 2, deck.position.z, 60, [0xffd23a, 0xff7a3d, 0xffffff], 10);
        rf.anim = { t: 0, deck, folk, pole, flag }; sailing.push(rf); rf = null; setTimeout(done, 1300);
      } else {
        const red = [C.find(q => q[0] === gx || q[1] === gy) || C[0]], bad = new THREE.Group();
        /* the two corners a 4th corner must join: the ends of the open side (they are not the right-angle corner) */
        const ends = C.filter(q => C.filter(o => o !== q && (o[0] === q[0] || o[1] === q[1])).length === 1);
        (ends.length === 2 ? ends : red).forEach(q => bad.add(stick(new THREE.Mesh(segG, redRopeM), pt(q, 1.1), pt(P4, 1.1), 0.1)));
        if (rf.bad) { rf.g.remove(rf.bad.g); if (rf.bad.barrel) { rf.g.remove(rf.bad.barrel); rf.barrels.splice(rf.barrels.indexOf(rf.bad.barrel), 1); } }
        rf.g.add(bad); rf.bad = { g: bad, barrel, t: 0 };
        setTimeout(done, 450);
      }
    });
  }
  function stepRaft(dt) {
    if (rf) { rf.barrels.forEach(b => { b.position.y = 0.55 + Math.sin(st.t * 2 + b.userData.ph) * 0.12; b.rotation.z = Math.sin(st.t * 1.4 + b.userData.ph) * 0.08; });
      if (rf.bad) { const B = rf.bad; B.t += dt; if (B.t > 1.6) { if (B.barrel) { B.barrel.position.y -= dt * 1.6; if (B.barrel.position.y < -2) { rf.g.remove(B.barrel); rf.barrels.splice(rf.barrels.indexOf(B.barrel), 1); B.barrel = null; } }
        B.g.visible = B.t < 2.6; if (B.t > 2.8 && !B.barrel) { rf.g.remove(B.g); rf.bad = null; } } } }
    for (let i = sailing.length - 1; i >= 0; i--) { const s = sailing[i], a = s.anim; a.t += dt;
      a.deck.children.forEach(p => { if (p.userData.at != null) p.scale.x = clamp((a.t * 1.6 - p.userData.at) * 3, 0.001, 1); });
      if (a.t > 0.9) { a.folk.forEach((p, k) => { p.visible = a.t > 0.9 + k * 0.2; const arm = p.getObjectByName && p.getObjectByName('armR'); if (arm) arm.rotation.z = 2.4 + Math.sin(st.t * 6 + k) * 0.5; }); a.pole.visible = true; a.flag.rotation.y = Math.sin(st.t * 5) * 0.3; }
      s.barrels.forEach(b => { b.position.y = 0.55 + Math.sin(st.t * 2 + b.userData.ph) * 0.1; });
      if (a.t > 2.6) { const v = (a.t - 2.6) * 7; s.g.position.x += dt * Math.min(18, v); s.g.position.y = Math.sin(st.t * 1.5) * 0.15; if (Math.random() < dt * 12) puff(a.deck.position.x + s.g.position.x - 4, 0.6, a.deck.position.z, 0xffffff, 1.6, 0.3); }
      if (a.t > 9) { raftG.remove(s.g); sailing.splice(i, 1); } }
  }

  const zipG = new THREE.Group(); scene.add(zipG);
  let zp = null; const NSEG = 18;
  function anchor(q, h, folk) {
    const g = new THREE.Group(); g.position.set(wx(q[0]), 0, wz(q[1]));
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, h + 1, 10), new THREE.MeshLambertMaterial({ map: T.bark, color: 0xb09a80 })); trunk.position.y = (h + 1) / 2 - 0.5; g.add(trunk);
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.3, 14), new THREE.MeshLambertMaterial({ map: T.planks, color: 0xd8b98a })); deck.position.y = h; g.add(deck);
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 0), new THREE.MeshLambertMaterial({ color: 0x2f6a2c, flatShading: true })); crown.position.set(0, h + 3.4, -1.6); crown.scale.set(0.8, 0.55, 0.8); g.add(crown);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.9, 0), new THREE.MeshLambertMaterial({ map: T.granite, color: 0xc4beb0 })); rock.scale.y = 0.55; rock.position.y = 0.2; g.add(rock);
    const people = []; for (let i = 0; i < (folk || 0); i++) { const p = person(i ? 'boy' : 'man'); p.scale.multiplyScalar(0.9); p.position.set((i - (folk - 1) / 2) * 0.95, h + 0.15, 0.6); g.add(p); people.push(p); }
    zipG.add(g); return { g, people, top: h + 1.6 };
  }
  function zipClear() { if (zp) { zipG.remove(zp.A.g, zp.B.g, zp.cab); zp = null; } }
  function zipSet(A, B) {
    zipClear(); const a = anchor(A, 7, 3), b = anchor(B, 6, 0), cab = new THREE.Group(); zipG.add(cab);
    const segs = []; for (let i = 0; i < NSEG; i++) { const m = new THREE.Mesh(segG, cableM); m.visible = false; cab.add(m); segs.push(m); }
    zp = { Aq: A, Bq: B, A: a, B: b, cab, segs, anim: null, riders: [] };
  }
  const zpt = (s, A, T2, sag, out) => out.copy(A).lerp(T2, s).setY(lerp(A.y, T2.y, s) - sag * 4 * s * (1 - s));
  function zipFire(len, ok) {
    return new Promise(done => {
      if (!zp) return done();
      const A = new THREE.Vector3(wx(zp.Aq[0]), zp.A.top, wz(zp.Aq[1])), B = new THREE.Vector3(wx(zp.Bq[0]), zp.B.top, wz(zp.Bq[1]));
      const d = A.distanceTo(new THREE.Vector3(B.x, A.y, B.z)) / U, dir = new THREE.Vector3(B.x - A.x, 0, B.z - A.z).normalize();
      const kind = ok ? 'ok' : len < d - 0.01 ? 'short' : 'long';
      const tip = kind === 'short' ? A.clone().addScaledVector(dir, len * U).setY(A.y - 0.5) : B.clone();
      /* the helicopter backs off to the side of the span (away from the camera) so it never hides the hikers' tree (REV MUST 2) */
      const along = Math.abs(B.x - A.x) > Math.abs(B.z - A.z), away = along ? new THREE.Vector3(A.x, 0, A.z - 2.6 * U) : new THREE.Vector3(A.x - 2.6 * U, 0, A.z);
      zp.anim = { t: 0, A, B, tip, kind, len, d, done, said: false, away };
      zp.riders = [];
    });
  }
  function stepZip(dt) {
    if (!zp || !zp.anim) return; const a = zp.anim; a.t += dt;
    if (a.t < 2.2) { const k = Math.min(1, dt * 3); heli.position.x = lerp(heli.position.x, a.away.x, k); heli.position.z = lerp(heli.position.z, a.away.z, k); st.vel.multiplyScalar(0.5); }   /* after a miss he picks again from where he is: the replies stay open */
    const e = Math.min(1, a.t / 0.8), T2 = a.A.clone().lerp(a.tip, e); let sag = 0.5;
    if (a.kind === 'short' && a.t > 0.8) { const f = Math.min(1, (a.t - 0.8) / 0.5); T2.y = lerp(a.tip.y, -0.4, f * f); sag = 0.5 + f * 1.5;
      if (!a.splash && f >= 1) { a.splash = 1; burst(T2.x, 0.6, T2.z, 40, [0xcfe9ff, 0xffffff], 7); } }
    if (a.kind === 'long' && a.t > 0.8) { const f = Math.min(1, (a.t - 0.8) / 0.6), full = Math.min(a.A.y + 0.6, 2.2 + (a.len - a.d) * 3.2); sag = lerp(0.5, full, f);
      if (!a.splash && f >= 1) { a.splash = 1; const m = new THREE.Vector3(); zpt(0.5, a.A, T2, sag, m); burst(m.x, 0.6, m.z, 40, [0xcfe9ff, 0xffffff], 7); } }
    if (a.kind === 'ok') sag = a.t < 0.8 ? 0.5 : lerp(0.5, 0.35, Math.min(1, (a.t - 0.8) * 3));
    const p0 = new THREE.Vector3(), p1 = new THREE.Vector3();
    for (let i = 0; i < NSEG; i++) { zpt(i / NSEG, a.A, T2, sag, p0); zpt((i + 1) / NSEG, a.A, T2, sag, p1); stick(zp.segs[i], p0, p1, 0.2); zp.segs[i].visible = true; }
    if (a.kind === 'ok' && a.t > 0.9) {
      if (!a.ding) { a.ding = 1; burst(a.B.x, a.B.y, a.B.z, 30, [0xffd23a, 0xffffff], 8); }
      zp.A.people.forEach((p, k) => { const s = clamp((a.t - 1.0 - k * 0.55) / 1.1, 0, 1); if (s <= 0) return;
        if (p.parent !== zipG) { zp.A.g.remove(p); zipG.add(p); }
        const at = new THREE.Vector3(); zpt(s, a.A, a.B, sag, at); p.position.set(at.x, at.y - 2.1, at.z); p.rotation.y = Math.atan2(a.B.x - a.A.x, a.B.z - a.A.z);
        const arm = p.getObjectByName && p.getObjectByName('armR'), arm2 = p.getObjectByName && p.getObjectByName('armL'); if (arm) arm.rotation.z = 3.0; if (arm2) arm2.rotation.z = -3.0;
        if (s >= 1 && !p.userData.landed) { p.userData.landed = 1; p.position.set(a.B.x + (k - 1) * 0.9, a.B.y - 1.45, a.B.z + 0.6); if (arm) arm.rotation.z = 2.4; burst(p.position.x, p.position.y + 1, p.position.z, 14, [0x7dff8a, 0xffffff], 5); } });
    }
    if (!a.said && a.t > (a.kind === 'ok' ? 1.4 : 1.5)) { a.said = true; a.done(); }
  }
  /* a glow along the line between two points (the zip model and help): the steps he counts */
  const gSpan = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.4, depthWrite: false })); gSpan.rotation.x = -Math.PI / 2; gSpan.position.y = 0.24; gSpan.visible = false; scene.add(gSpan);
  function span(a, b) { if (!a) { gSpan.visible = false; return; } const x0 = wx(a[0]), z0 = wz(a[1]), x1 = wx(b[0]), z1 = wz(b[1]);
    gSpan.scale.set(Math.max(1.4, Math.abs(x1 - x0)), Math.max(1.4, Math.abs(z1 - z0)), 1); gSpan.position.set((x0 + x1) / 2, 0.24, (z0 + z1) / 2); gSpan.visible = true; }

  const birds = [];
  function flock(dir = 1) {
    if (!MODELS['game-eagle'] || birds.length) return null;
    const z0 = heli.position.z + (Math.random() - 0.5) * 16, n = 3 + (Math.random() * 3 | 0);
    for (let i = 0; i < n; i++) { const b = MODELS['game-eagle'].clone(true); fit(b, 2.6, 'x'); b.position.set(-dir * (70 + i * 4), CRUISE + (Math.random() - 0.5) * 3, z0 + (i % 2 ? 3 : -3) * (i / 2 | 0)); b.rotation.y = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
      b.userData.v = dir * (13 + Math.random() * 2); b.userData.ph = Math.random() * 6; b.userData.wl = b.getObjectByName('wingL'); b.userData.wr = b.getObjectByName('wingR'); scene.add(b); birds.push(b); }
    return { z: z0 };
  }
  const NR = 1400, rainG = new THREE.BufferGeometry(), rainP = new Float32Array(NR * 6);
  for (let i = 0; i < NR; i++) { const x = (Math.random() - 0.5) * 120, y = Math.random() * 60, z = (Math.random() - 0.5) * 120; rainP.set([x, y, z, x + 0.3, y - 1.6, z], i * 6); }
  rainG.setAttribute('position', new THREE.BufferAttribute(rainP, 3));
  const rain = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ color: 0xaac4dd, transparent: true, opacity: 0.5 })); rain.visible = false; rain.frustumCulled = false; scene.add(rain);

  /* ---------- medicine kits drifting down the flood (optional; caught by flying through; the turbo he earned helps) ---------- */
  const kits = [];
  function kit(onCatch) {
    if (kits.length) return false;
    const g = new THREE.Group(), box = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 1.0), new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x332222 }));
    const crossM = new THREE.MeshBasicMaterial({ color: 0x2fbf5a }); const c1m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.62, 1.02), crossM), c2m = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.2, 1.02), crossM);
    const halo = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.1, 28), new THREE.MeshBasicMaterial({ color: 0x7dff8a, transparent: true, opacity: 0.7, depthWrite: false })); halo.rotation.x = -Math.PI / 2; halo.position.y = -0.4;
    g.add(box, c1m, c2m, halo); const dir = Math.random() < 0.5 ? 1 : -1, zRow = wz(L.min + 1 + Math.random() * (L.max - L.min - 2));
    g.position.set(wx(dir > 0 ? L.min : L.max) - dir * 16, CRUISE - 1, zRow); scene.add(g); kits.push({ g, dir, onCatch, t: 0 }); return true;
  }
  /* ---------- flight ---------- */
  const st = { vel: new THREE.Vector3(), input: new THREE.Vector2(), alt: CRUISE, altT: CRUISE, turbo: 0, busy: false, paused: false, calm: false, wind: new THREE.Vector3(), windOn: 0,
    gust: 0, gustT: 4, bump: 0, auto: null, attract: false, t: 0, mood: 'day', speed: 1, steer: 0, onBird: null, onLightning: null, light: 0, flashT: 6, rotorRate: 1 };
  heli.position.set(wx(L.min), CRUISE, wz(L.min) + 8);
  function nearest() { const gx = gxOf(heli.position.x), gy = gyOf(heli.position.z), rx = Math.round(gx), ry = Math.round(gy);
    const inside = rx >= L.min && rx <= L.max && ry >= L.min && ry <= L.max, d = Math.hypot(gx - rx, gy - ry); return { x: rx, y: ry, d, inside, ok: inside && d < 0.42, gx, gy }; }

  function setMood(m) {
    const M = MOODS[m] || MOODS.day; st.mood = m;
    skyU.top.value.setHex(M.top); skyU.hor.value.setHex(M.hor); skyU.sunC.value.setHex(M.sun); scene.fog.color.setHex(M.fog); scene.fog.near = M.fogN; scene.fog.far = M.fogF;
    sun.color.setHex(M.sun); sun.intensity = M.sunI; hemi.intensity = M.hemi; waterMat.color.setHex(M.water);
    const night = m === 'storm'; rain.visible = night && !st.calm; stormPano.visible = night; lightS.intensity = night ? 900 : 0; beam.visible = night; st.windOn = night ? 1 : 0;
    renderer.toneMappingExposure = night ? 1.25 : 1.18;
  }
  function setLevel(l) {
    L = { min: l.min, max: l.max }; cx = (l.min + l.max) / 2; st.flood = 0; kits.forEach(k => scene.remove(k.g)); kits.length = 0; buildGrid(); buildQuad(); clearSpots(); clearFlares(); setRuleLine(null); guide(null);
    heli.position.set(wx(l.min < 0 ? 0 : l.min), CRUISE, wz(l.min < 0 ? -1 : l.min) + 6); st.vel.set(0, 0, 0); setMood(l.mood || 'day');
  }
  function guide(g) {
    if (!g) { gCol.visible = gRow.visible = false; return; }
    const ax0 = L.min < 0 ? 0 : L.min;
    if (g.col != null) { const len = Math.abs(g.colTo - ax0) * U || 1; gCol.scale.set(1, len, 1); gCol.position.set(wx(g.col), 0.2, (wz(ax0) + wz(g.colTo)) / 2); gCol.visible = true; } else gCol.visible = false;
    if (g.row != null) { const len = Math.abs(g.rowTo - ax0) * U || 1; gRow.scale.set(len, 1, 1); gRow.position.set((wx(ax0) + wx(g.rowTo)) / 2, 0.2, wz(g.row)); gRow.visible = true; } else gRow.visible = false;
  }

  /* lower the winch onto a crossing: people climb in if the game says so; the helicopter holds still while it works (about 1.6 s) */
  function winch(gx, gy, take) {
    return new Promise(done => {
      st.busy = true; const s = spots[k2(gx, gy)], tx = wx(gx), tz = wz(gy), top = s ? s.top + 0.3 : 0.4;
      const job = { t: 0, tx, tz, top, s, take, done }; st.winch = job;
    });
  }
  function stepWinch(dt) {
    const j = st.winch; if (!j) return; j.t += dt;
    heli.position.x = lerp(heli.position.x, j.tx - 1.9, Math.min(1, dt * 6)); heli.position.z = lerp(heli.position.z, j.tz + 0.2, Math.min(1, dt * 6)); st.vel.multiplyScalar(0.8); st.altT = LOW + 2;
    const hookY = heli.position.y + 0.8, down = j.t < 0.7 ? j.t / 0.7 : j.t < 1.0 ? 1 : Math.max(0, 1 - (j.t - 1.0) / 0.6);
    const by = lerp(hookY - 0.5, j.top, down); basket.visible = true; basket.position.set(heli.position.x + 1.95 * Math.cos(heli.rotation.y), by, heli.position.z - 1.95 * Math.sin(heli.rotation.y));
    line.visible = true; const len = Math.max(0.1, hookY - by); line.scale.y = len; line.position.y = 0.8 - len / 2;
    if (j.t > 0.85 && !j.took) { j.took = true; if (j.s && j.take) { j.s.people.forEach(p => p.parent && p.parent.remove(p)); j.carried = j.s.people.length; j.s.people = []; for (let i = 0; i < j.carried; i++) { const p = person(i ? 'boy' : 'man'); p.scale.multiplyScalar(0.8); p.position.set((i - 0.5) * 0.4, 0.2, 0); basket.add(p); } } }
    if (j.t > 1.65) { basket.visible = false; line.visible = false; basket.children.slice(2).forEach(c => basket.remove(c)); st.winch = null; st.busy = false; st.altT = CRUISE; j.done(); }
  }

  /* fly by himself to a crossing (the model: across first, then up) */
  function autoTo(gx, gy) { return new Promise(done => { st.auto = { legs: [[gx, gyOf(heli.position.z)], [gx, gy]], i: 0, done }; }); }
  /* Skip on a demo: end the flight now (a leg can take many seconds where a machine draws few frames, and he asked to skip) */
  function stopAuto() { if (!st.auto) return; const a = st.auto; st.auto = null; st.vel.multiplyScalar(0.2); a.done(); }

  function resize() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();

  /* ---------- the loop ---------- */
  const camPos = new THREE.Vector3(0, 40, 60), camLook = new THREE.Vector3();
  let last = performance.now(), fpsT = 0, fpsN = 0, quality = 2; const fpsLog = [];
  function frame(now) {
    requestAnimationFrame(frame);
    let dt = Math.min(0.05, (now - last) / 1000); last = now; fpsT += (now - last) / 1000 || dt; fpsN++;
    st.t += dt;
    if (fpsN >= 60) { const fps = fpsN / Math.max(0.001, fpsT); fpsLog.push(Math.round(fps)); if (fpsLog.length > 30) fpsLog.shift(); fpsT = 0; fpsN = 0;
      if (fps < 26 && quality > 0) { quality--; PR = quality === 1 ? 1 : 0.75; renderer.setPixelRatio(PR); resize(); if (quality === 0) rain.geometry.setDrawRange(0, NR); } }
    if (!st.paused) step(dt);
    renderer.render(scene, camera);
  }
  function step(dt) {
    const t = st.t;
    { const want = (st.flood || 0) * 0.95; water.position.y = lerp(water.position.y, want, Math.min(1, dt * 0.8)); gridG.position.y = water.position.y; }
    T.water.offset.x += dt * 0.012; T.water.offset.y += dt * 0.007; falls.forEach(f => { f.offset.y += dt * 0.9; });
    rotor.rotation.y += dt * 38 * st.rotorRate; tailR.rotation.x += dt * 60; heli.userData.nav.visible = (t % 1.2) < 0.15;
    clouds.forEach(c => { c.position.x += dt * 1.5; if (c.position.x > 400) c.position.x = -400; });
    /* input -> velocity (inertia, a top speed, a burst while the turbo burns) */
    if (st.attract) { const a = t * 0.18; st.input.set(-Math.sin(a), -Math.cos(a)).multiplyScalar(0.6); }
    if (st.auto) { const leg = st.auto.legs[st.auto.i], dx = wx(leg[0]) - heli.position.x, dz = wz(leg[1]) - heli.position.z, d = Math.hypot(dx, dz);
      if (d < 0.6) { st.auto.i++; if (st.auto.i >= st.auto.legs.length) { const a = st.auto; st.auto = null; st.vel.multiplyScalar(0.2); a.done(); } }
      else st.input.set(dx / d * Math.min(1, d / 6), -dz / d * Math.min(1, d / 6)); }
    const top = (st.turbo > 0 ? 26 : 13) * st.speed * (st.calm ? 0.8 : 1);
    if (st.turbo > 0) st.turbo -= dt;
    if (!st.busy) {
      const ix = st.input.x, iz = -st.input.y, acc = 26;
      st.vel.x += ix * acc * dt; st.vel.z += iz * acc * dt;
      const drag = (ix || iz) ? 1.1 : 2.6; st.vel.multiplyScalar(Math.max(0, 1 - drag * dt));
      const sp = Math.hypot(st.vel.x, st.vel.z); if (sp > top) st.vel.multiplyScalar(top / sp);
    }
    /* storm wind: a steady push and gusts (the second job: hold the line); nothing in Calm */
    if (st.windOn && !st.calm && !st.busy) {
      st.gustT -= dt; if (st.gustT <= 0) { st.gust = 1; st.gustT = 5 + Math.random() * 5; st.wind.set((Math.random() - 0.5) * 2, 0, (Math.random() - 0.5) * 2).normalize(); }
      st.gust = Math.max(0, st.gust - dt * 0.6); const w = (0.9 + st.gust * 3.2) * st.windOn; st.vel.x += st.wind.x * w * dt * 4; st.vel.z += st.wind.z * w * dt * 4;
    }
    /* a gentle hover-snap: with no stick and no keys, within a third of a step of a buoy he settles onto it (a finger that lifts does not overshoot) */
    if (!st.busy && !st.auto && !st.attract && Math.hypot(st.input.x, st.input.y) < 0.05) { const n0 = nearest(); if (n0.inside && n0.d < 0.36) { const k = Math.min(1, dt * 5);
      st.vel.x = lerp(st.vel.x, (wx(n0.x) - heli.position.x) * 3, k); st.vel.z = lerp(st.vel.z, (wz(n0.y) - heli.position.z) * 3, k); } }
    heli.position.x += st.vel.x * dt; heli.position.z += st.vel.z * dt;
    const lim = (L.max - L.min) / 2 * U + 14; heli.position.x = clamp(heli.position.x, wx(cx) - lim, wx(cx) + lim); heli.position.z = clamp(heli.position.z, wz(cx) - lim, wz(cx) + lim);
    st.alt = lerp(st.alt, st.altT, Math.min(1, dt * 2.2)); heli.position.y = st.alt + Math.sin(t * 1.7) * 0.18 + st.bump * Math.sin(t * 30) * 0.3; st.bump = Math.max(0, st.bump - dt * 1.5);
    /* attitude: nose down into the speed, bank into the turn, face where he flies */
    const sp = Math.hypot(st.vel.x, st.vel.z);
    if (sp > 1.5) { const want = Math.atan2(-st.vel.x, -st.vel.z); let d = want - heli.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); heli.rotation.y += d * Math.min(1, dt * 2.4); st.steer = d; } else st.steer *= 0.9;
    body.rotation.x = lerp(body.rotation.x, -Math.min(0.32, sp * 0.02), Math.min(1, dt * 3));
    body.rotation.z = lerp(body.rotation.z, clamp(st.steer * 0.6, -0.4, 0.4) + st.bump * 0.2 * Math.sin(t * 13), Math.min(1, dt * 3));
    st.rotorRate = 1 + sp / 30;
    if (st.winch) stepWinch(dt);
    /* the ground under him: the shadow, the aim ring, the downwash */
    shadow.position.set(heli.position.x, 0.2, heli.position.z); shadow.rotation.z = heli.rotation.y; shadow.material.opacity = st.mood === 'storm' ? 0.25 : 0.8;
    plumb.position.set(heli.position.x, (heli.position.y - 1.6) / 2, heli.position.z); plumb.scale.y = Math.max(0.1, heli.position.y - 1.6); plumb.visible = !st.attract && !st.winch;
    const n = nearest(); aim.visible = n.inside && n.d < 0.7 && !st.attract && !st.auto; aim.position.set(wx(n.x), 0.3, wz(n.y)); aim.material.opacity = n.ok ? 0.95 : 0.35; aim.scale.setScalar(n.ok ? 1 + Math.sin(t * 8) * 0.06 : 0.85);
    if (Math.random() < dt * (st.alt < 12 ? 9 : 4)) { const r = ripples.find(r => r.life <= 0); if (r) { r.life = 1; r.m.position.set(heli.position.x + (Math.random() - 0.5) * 2, 0.22, heli.position.z + (Math.random() - 0.5) * 2); } }
    ripples.forEach(r => { if (r.life <= 0) return; r.life -= dt * 0.8; const s = 1 + (1 - r.life) * 6; r.m.scale.set(s, s, s); r.m.material.opacity = Math.max(0, r.life) * 0.35; });
    /* people wave, flares rise, smoke drifts, crates float down */
    Object.values(spots).forEach(s => s.people.forEach((p, i) => { const al = p.getObjectByName && p.getObjectByName('armR'), ar = p.getObjectByName && p.getObjectByName('armL'), w = Math.sin(t * 6 + s.phase + i);
      if (al) al.rotation.z = 2.4 + w * 0.5; if (ar && i % 2) ar.rotation.z = -2.4 - w * 0.5; p.position.y = s.top + Math.abs(Math.sin(t * 3 + i + s.phase)) * 0.12; p.rotation.y = Math.atan2(heli.position.x - (s.g.position.x + p.position.x), heli.position.z - (s.g.position.z + p.position.z)); }));
    flares.forEach(f => { f.t += dt; f.m.position.y = Math.min(26, 1 + f.t * 16); f.l.position.copy(f.m.position); f.l.intensity = 50 + Math.sin(t * 30) * 15; if (Math.random() < dt * 30) puff(f.m.position.x, f.m.position.y - 0.5, f.m.position.z, 0xffb0a0, 1.4, 1); });
    smokers.forEach(s => { if (Math.random() < dt * 5) puff(s.x + (Math.random() - 0.5), 2.2, s.z + (Math.random() - 0.5), s.c, 2.2, 3); });
    puffs.forEach(p => { if (p.life <= 0) return; p.life -= dt * 0.35; p.s.position.y += dt * p.up; p.s.position.x += dt * 1.2; p.s.scale.setScalar(p.size * (1 + (1 - p.life) * 2.5)); p.s.material.opacity = Math.max(0, p.life) * 0.55; if (p.life <= 0) p.s.visible = false; });
    for (let i = crates.length - 1; i >= 0; i--) { const c = crates[i]; c.t += dt / 1.15; const e = Math.min(1, c.t);
      c.m.position.lerpVectors(c.from, c.to, e); c.m.position.y = lerp(c.from.y, c.to.y, e * e * 0.6 + e * 0.4); c.m.rotation.z = Math.sin(st.t * 4) * 0.15 * (1 - e);
      if (c.t >= 1) { crates.splice(i, 1); burst(c.to.x, 1, c.to.z, 16, [0xfff2b0, 0xb5ff9a], 5); c.done(c.m); } }
    stepRaft(dt); stepZip(dt);
    /* birds cross his lane (bump = a wobble and a joke, never a crash, never an answer) */
    for (let i = birds.length - 1; i >= 0; i--) { const b = birds[i]; b.position.x += b.userData.v * dt; const f = Math.sin(t * 9 + b.userData.ph) * 0.5;
      if (b.userData.wl) b.userData.wl.rotation.z = f; if (b.userData.wr) b.userData.wr.rotation.z = -f;
      if (!b.userData.hit && b.position.distanceTo(heli.position) < 3.4) { b.userData.hit = true; st.bump = 1; st.vel.multiplyScalar(0.4); if (st.onBird) st.onBird(); }
      if (Math.abs(b.position.x) > 110) { scene.remove(b); birds.splice(i, 1); } }
    for (let i = kits.length - 1; i >= 0; i--) { const k = kits[i]; k.t += dt; k.g.position.x += k.dir * 4.2 * dt; k.g.position.y = CRUISE - 1 + Math.sin(k.t * 2) * 0.5; k.g.rotation.y += dt;
      if (k.g.position.distanceTo(heli.position) < 3.6) { burst(k.g.position.x, k.g.position.y, k.g.position.z, 40, [0x7dff8a, 0xffffff, 0xffd23a], 8); scene.remove(k.g); kits.splice(i, 1); k.onCatch && k.onCatch(); continue; }
      if (Math.abs(k.g.position.x - wx(cx)) > (L.max - L.min) / 2 * U + 20) { scene.remove(k.g); kits.splice(i, 1); } }
    /* sparks */
    for (let i = 0; i < NS; i++) { const s = spV[i]; if (s.life <= 0) continue; s.life -= dt; s.v.y -= 14 * dt;
      spP[i * 3] += s.v.x * dt; spP[i * 3 + 1] += s.v.y * dt; spP[i * 3 + 2] += s.v.z * dt; if (s.life <= 0) spP[i * 3 + 1] = -999; }
    spG.attributes.position.needsUpdate = true; spG.attributes.color.needsUpdate = true;
    /* rain follows him; lightning far off */
    if (rain.visible) { rain.position.set(heli.position.x, 0, heli.position.z); const a = rainG.attributes.position.array; for (let i = 0; i < NR; i++) { let y = a[i * 6 + 1] - dt * 38; if (y < 0) y += 60; a[i * 6 + 1] = y; a[i * 6 + 4] = y - 1.6; } rainG.attributes.position.needsUpdate = true; }
    if (st.mood === 'storm') { st.flashT -= dt; if (st.flashT <= 0 && !st.calm) { st.flashT = 6 + Math.random() * 7; st.light = 1; if (st.onLightning) st.onLightning(); } st.light = Math.max(0, st.light - dt * 3.5); flash.intensity = st.light * (st.light > 0.6 ? 9 : 3); hemi.intensity = MOODS.storm.hemi + st.light * 1.6; }
    /* the camera: behind (south of) him and above, lagging a little, leaning with the bank; higher on a narrow screen */
    const narrow = camera.aspect < 1, back = narrow ? 26 : 18, up = narrow ? 46 : 29;
    if (st.focus && st.focus.t > 0 && !st.attract) {   /* G-JUNGLE-2: a short shot of the raft or the cable while the world tests his answer */
      const f = st.focus; f.t -= dt;   /* a span that runs up the grid is shot from the side (east), so it lies across the screen, under the card */
      if (f.side) { camPos.lerp(V.set(f.x + f.back, f.h, f.z), Math.min(1, dt * 2.6)); camLook.lerp(new THREE.Vector3(f.x - f.lead, 0, f.z), Math.min(1, dt * 3)); }
      else { camPos.lerp(V.set(f.x, f.h, f.z + f.back), Math.min(1, dt * 2.6)); camLook.lerp(new THREE.Vector3(f.x, 0, f.z - f.lead), Math.min(1, dt * 3)); } }
    else if (st.attract) { const a = t * 0.05; camPos.lerp(V.set(Math.sin(a) * 90, 55, Math.cos(a) * 90 + 10), Math.min(1, dt * 0.8)); camLook.lerp(V.set(0, 4, -10), Math.min(1, dt)); }
    else { const lead = V.set(st.vel.x * 0.35, 0, st.vel.z * 0.35); camPos.lerp(new THREE.Vector3(heli.position.x + lead.x * 0.5, heli.position.y + up, heli.position.z + back + lead.z * 0.5), Math.min(1, dt * 3.2));
      camLook.lerp(new THREE.Vector3(heli.position.x + lead.x, 0, heli.position.z - (narrow ? 2 : 6) + lead.z), Math.min(1, dt * 4)); }
    camera.position.copy(camPos); camera.lookAt(camLook); camera.rotation.z += clamp(-st.vel.x * 0.004, -0.05, 0.05);
    camera.fov = lerp(camera.fov, st.turbo > 0 ? 62 : 50, Math.min(1, dt * 3)); camera.updateProjectionMatrix();
  }
  requestAnimationFrame(frame);

  /* ---------- what the game uses ---------- */
  const toScreen = (gx, gy, y = 2) => { const p = new THREE.Vector3(wx(gx), y, wz(gy)).project(camera); return { x: (p.x + 1) / 2 * canvas.clientWidth, y: (1 - p.y) / 2 * canvas.clientHeight, on: p.z < 1 && Math.abs(p.x) < 1 && Math.abs(p.y) < 1 }; };
  return {
    U, kit, flood: (f) => { st.flood = clamp(f, 0, 1); },
    setLevel, setMood, guide, flare, clearFlares, crate: (x, y) => crate(x, y), winch, autoTo, stopAuto, flock, burst: (gx, gy, n, cols, sp) => burst(wx(gx), 3, wz(gy), n || 40, cols || [0xffd23a, 0xff7a3d, 0x7dff8a, 0x4aa3ff], sp),
    addSpot, removeSpot, clearSpots, spot: (x, y) => spots[k2(x, y)], smoke: (gx, gy, color) => smokers.push({ x: wx(gx), z: wz(gy), c: color || 0x8aff9a }), clearSmoke: () => { smokers.length = 0; },
    ruleLine: setRuleLine, nearest, toScreen,
    raftSet, raftDrop, raftClose, raftClear, zipSet, zipFire, zipClear, span,
    focus: (ax, ay, bx, by, secs) => { const narrow = camera.aspect < 1, x = (wx(ax) + wx(bx)) / 2, z = (wz(ay) + wz(by)) / 2, s = Math.max(Math.abs(wx(bx) - wx(ax)), Math.abs(wz(by) - wz(ay)), 12);
      /* the span lies along the screen's long side: across the screen on a wide screen, up the screen on a phone (REV MUST 2) */
      const upSpan = Math.abs(wx(bx) - wx(ax)) < 0.1 && Math.abs(wz(by) - wz(ay)) > 0.1, acrossSpan = Math.abs(wz(by) - wz(ay)) < 0.1 && Math.abs(wx(bx) - wx(ax)) > 0.1;
      st.focus = { side: narrow ? acrossSpan : upSpan, x, z, t: secs || 3, h: narrow ? 30 + s * 1.45 : 18 + s * 0.75, back: narrow ? 6 + s * 0.3 : 18 + s * 0.65, lead: narrow ? 3 : 14 }; },
    input: (x, y) => st.input.set(clamp(x, -1, 1), clamp(y, -1, 1)),
    turbo: (s = 2.2) => { st.turbo = Math.max(st.turbo, 0) + s; burst(heli.position.x, heli.position.y, heli.position.z + 4, 30, [0xffd23a, 0xff7a3d], 9); },
    turboOn: () => st.turbo > 0,
    pause: (on) => { st.paused = !!on; if (on) st.input.set(0, 0); }, paused: () => st.paused,
    calm: (on) => { st.calm = !!on; rain.visible = st.mood === 'storm' && !st.calm; },
    attract: (on) => { st.attract = !!on; if (!on) st.input.set(0, 0); },
    speed: (s) => { st.speed = s; }, wind: (w) => { st.windOn = w; },
    busy: () => st.busy || !!st.auto,
    paint: (c) => { paintM.color.setHex({ orange: 0xf26a1b, green: 0x2f8a4a, blue: 0x2a5fc9, gold: 0xd9a21b }[c] || 0xf26a1b); },
    state: () => { const n = nearest(); return { gx: n.gx, gy: n.gy, x: n.x, y: n.y, ok: n.ok, speed: Math.hypot(st.vel.x, st.vel.z), alt: st.alt, busy: st.busy, paused: st.paused, turbo: st.turbo, fps: fpsLog.slice(-5), quality }; },
    put: (gx, gy) => { heli.position.x = wx(gx); heli.position.z = wz(gy); st.vel.set(0, 0, 0); },
    onBird: (f) => { st.onBird = f; }, onLightning: (f) => { st.onLightning = f; },
    level: () => L
  };
}
