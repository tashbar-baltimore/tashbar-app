// MORNING EXPRESS: THE 3D WORLD. A snowy mountain railway before dawn: sky that turns from night to sunrise, far peaks, pines,
// falling snow, the track with its snow sheds and the Sunrise Trestle, the village and its shul, and the train itself.
// Speed for a cheap Chromebook: pixel ratio capped at 1.25, one shadow light, instanced trees, sleepers and snow, nothing made every frame.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
let seed = 9001; export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/* ---------------- the layout of one level along the track (x grows to the right; the engine runs to the right) ---------------- */
export const TRACKS = [-4.2, 0, 4.2];          // the three tracks into a snow shed (left, middle, right as he sees them)
export const JGAP = 58, J0 = 70, SHED = 16;     // junction spacing, the first junction, shed length
export const SIG = 26;                          // the signal stands this far before a shed: the train waits there until he picks
export const CAR = 6.4;                         // one car's length on the track
export function layout(nJ, nW) {
  const J = []; for (let i = 0; i < nJ; i++) J.push(J0 + i * JGAP);
  const tr0 = J[nJ - 1] + SHED + 46, step = 11, W = []; for (let i = 0; i < nW; i++) W.push(tr0 + 14 + i * step);
  const tr1 = W[nW - 1] + 22, village = tr1 + 46;
  return { J, tr0, tr1, W, village, end: village + 30 };
}

export const V = { q: 2, t: 0, sun: 0, reduce: false };
export let renderer, scene, camera, composer, bloom;
let sunLight, hemi, skyMat, sunDisk, snowPts, starPts, L = null, root = null, fpsT = 0, fpsN = 0;
const MAT = {};

export function initWorld(el) {
  renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(1.25, window.devicePixelRatio || 1));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el.appendChild(renderer.domElement);
  scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x1a2246, 0.0065);
  camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.5, 1800);
  hemi = new THREE.HemisphereLight(0x8fa8ff, 0x2a2a48, 0.9); scene.add(hemi);
  sunLight = new THREE.DirectionalLight(0xbfd0ff, 1.4); sunLight.castShadow = true; sunLight.shadow.mapSize.set(1024, 1024);
  const sc = sunLight.shadow.camera; sc.left = -40; sc.right = 40; sc.top = 30; sc.bottom = -30; sc.near = 1; sc.far = 220; sunLight.shadow.bias = -0.0008;
  scene.add(sunLight); scene.add(sunLight.target);
  makeSky(); makeStars(); makeSnow(); makeMaterials();
  composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(512, 288), 0.6, 0.5, 0.9); composer.addPass(bloom); composer.addPass(new OutputPass());
  resize(); window.addEventListener('resize', resize);
}
export function resize() { if (!renderer) return; const w = window.innerWidth, h = window.innerHeight; renderer.setSize(w, h); composer.setSize(w, h); camera.aspect = w / h;
  camera.fov = w / h < 1 ? 62 : 46; camera.updateProjectionMatrix(); bloom.resolution.set(Math.round(w / 2), Math.round(h / 2)); }
/* adaptive quality: below 45 frames a second, lower the resolution, then drop the bloom; climb back when there is room */
export function quality(dt) { fpsT += dt; fpsN++; if (fpsT < 2) return; const fps = fpsN / fpsT; fpsT = 0; fpsN = 0;
  if (fps < 45 && V.q > 0) V.q--; else if (fps > 57 && V.q < 2) V.q++;
  const pr = Math.min(1.25, window.devicePixelRatio || 1) * (V.q === 0 ? 0.7 : V.q === 1 ? 0.85 : 1); if (Math.abs(renderer.getPixelRatio() - pr) > 0.01) { renderer.setPixelRatio(pr); resize(); }
  bloom.enabled = V.q > 0; }

/* ---------------- sky: a gradient dome that goes from night to sunrise as V.sun goes 0 -> 1 ---------------- */
function makeSky() {
  skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uSun: { value: 0 }, uDir: { value: new THREE.Vector3(0.85, 0.05, -0.5) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform float uSun; uniform vec3 uDir; varying vec3 vP;
      void main(){ float h = clamp(vP.y, -0.1, 1.0); float s = uSun;
        vec3 night = mix(vec3(0.10,0.12,0.30), vec3(0.015,0.02,0.07), smoothstep(0.0,0.6,h));
        vec3 dawn = mix(vec3(0.98,0.58,0.42), vec3(0.22,0.26,0.62), smoothstep(0.0,0.45,h));
        vec3 col = mix(night, dawn, s * 0.95);
        float d = max(dot(normalize(vP), normalize(uDir)), 0.0);
        col += vec3(1.0,0.55,0.3) * pow(d, 6.0) * (0.25 + s * 1.1) * (1.0 - smoothstep(0.0, 0.5, h));
        col += vec3(1.0,0.85,0.6) * pow(d, 60.0) * s * 1.5;
        gl_FragColor = vec4(col, 1.0); }` });
  const m = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), skyMat); m.renderOrder = -2; scene.add(m);
  sunDisk = new THREE.Mesh(new THREE.CircleGeometry(38, 32), new THREE.MeshBasicMaterial({ color: 0xffe2a8, fog: false, transparent: true, opacity: 0 })); scene.add(sunDisk);
}
function makeStars() {
  const n = 900, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, e = 0.12 + rnd() * 1.3, r = 1300; p[i * 3] = Math.cos(a) * Math.cos(e) * r; p[i * 3 + 1] = Math.sin(e) * r; p[i * 3 + 2] = Math.sin(a) * Math.cos(e) * r; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  starPts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.9 })); scene.add(starPts);
}
function makeSnow() {
  const n = 1400, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (rnd() - 0.5) * 120; p[i * 3 + 1] = rnd() * 40; p[i * 3 + 2] = (rnd() - 0.5) * 90; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const c = cv(32, 32), x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  snowPts = new THREE.Points(g, new THREE.PointsMaterial({ map: tex(c), size: 0.35, transparent: true, depthWrite: false, opacity: 0.85 })); scene.add(snowPts);
}
function makeMaterials() {
  MAT.snow = new THREE.MeshStandardMaterial({ color: 0xe8eeff, roughness: 0.9, vertexColors: true });
  MAT.rock = new THREE.MeshStandardMaterial({ color: 0x4a4f66, roughness: 1, flatShading: true });
  MAT.peak = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true, vertexColors: true });
  MAT.pine = new THREE.MeshStandardMaterial({ color: 0x1d4a3a, roughness: 0.9, flatShading: true });
  MAT.pineSnow = new THREE.MeshStandardMaterial({ color: 0xf0f4ff, roughness: 0.9, flatShading: true });
  MAT.trunk = new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: 1 });
  MAT.wood = new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 0.85 });
  MAT.woodDark = new THREE.MeshStandardMaterial({ color: 0x2e1d12, roughness: 0.9 });
  MAT.rail = new THREE.MeshStandardMaterial({ color: 0x9aa4b8, roughness: 0.35, metalness: 0.8 });
  MAT.sleeper = new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: 1 });
  MAT.green = new THREE.MeshStandardMaterial({ color: 0x2f8a5a, roughness: 0.4, metalness: 0.2, emissive: 0x0a2416 });
  MAT.brass = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.3, metalness: 0.9 });
  MAT.black = new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.6, metalness: 0.5 });
  MAT.red = new THREE.MeshStandardMaterial({ color: 0xa3262a, roughness: 0.5, metalness: 0.2 });
  MAT.cream = new THREE.MeshStandardMaterial({ color: 0xf2e3c4, roughness: 0.6 });
  MAT.lamp = new THREE.MeshBasicMaterial({ color: 0xffd27a });
  MAT.window = new THREE.MeshBasicMaterial({ color: 0xffc463 });
  MAT.windowOff = new THREE.MeshStandardMaterial({ color: 0x1b2238, roughness: 0.4 });
  MAT.house = new THREE.MeshStandardMaterial({ color: 0x6b4a34, roughness: 0.9 });
  MAT.roof = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, roughness: 0.9 });
  MAT.stone = new THREE.MeshStandardMaterial({ color: 0x8a8578, roughness: 0.95 });
}

/* ---------------- the ground: a long strip along the track; it drops into a deep valley under the trestle ---------------- */
export function groundY(x) { if (!L) return 0; return -58 * smooth(L.tr0 - 6, L.tr0 + 30, x) * (1 - smooth(L.tr1 - 30, L.tr1 + 6, x)); }
function makeGround() {
  const x0 = -120, x1 = L.end + 160, nx = Math.round((x1 - x0) / 4), nz = 40, z0 = -150, z1 = 70, g = new THREE.PlaneGeometry(1, 1, nx, nz);
  const p = g.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5, x = x0 + u * (x1 - x0), z = z0 + v * (z1 - z0);
    const off = Math.abs(z) < 10 ? 0 : (Math.abs(z) - 10);
    let y = groundY(x) * (Math.abs(z) < 30 ? 1 : 1 - smooth(30, 80, Math.abs(z)) * 0.6) + (z < -10 ? off * 0.55 + Math.sin(x * 0.05) * 4 * smooth(10, 40, -z) : off * 0.08) + (Math.sin(x * 0.21 + z * 0.13) + Math.sin(x * 0.07 - z * 0.3)) * 0.35 * smooth(6, 14, Math.abs(z));
    p.setXYZ(i, x, y, z); const s = 0.86 + rnd() * 0.1; col[i * 3] = s * 0.93; col[i * 3 + 1] = s * 0.96; col[i * 3 + 2] = s; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, MAT.snow); m.receiveShadow = true; root.add(m);
}
function makePeaks() {
  const g = new THREE.ConeGeometry(1, 1, 7, 3), p = g.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 0.5; p.setXYZ(i, p.getX(i) * (0.9 + rnd() * 0.2), p.getY(i), p.getZ(i) * (0.9 + rnd() * 0.2)); const snow = y > 0.45 ? 1 : 0.35; col[i * 3] = 0.3 + 0.62 * snow; col[i * 3 + 1] = 0.32 + 0.62 * snow; col[i * 3 + 2] = 0.42 + 0.58 * snow; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  const n = 60, im = new THREE.InstancedMesh(g, MAT.peak, n), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const far = i < 30, h = far ? 160 + rnd() * 220 : 70 + rnd() * 110; o.position.set(-200 + rnd() * (L.end + 500), groundY(0) + h / 2 - 20, far ? -420 - rnd() * 260 : -170 - rnd() * 140); o.scale.set(h * (0.7 + rnd() * 0.5), h, h * (0.7 + rnd() * 0.5)); o.rotation.y = rnd() * 6; o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
  root.add(im);
}
function makePines() {
  const cone = new THREE.ConeGeometry(1, 2.2, 7), cap = new THREE.ConeGeometry(0.62, 1.0, 7), trunk = new THREE.CylinderGeometry(0.16, 0.2, 0.9, 5);
  cap.translate(0, 0.75, 0); trunk.translate(0, -1.4, 0);
  const pts = []; for (let i = 0; i < 520; i++) { const x = -100 + rnd() * (L.end + 200), side = rnd() < 0.62 ? -1 : 1, z = side * (11 + rnd() * (side < 0 ? 70 : 34));
    if (x > L.tr0 - 10 && x < L.tr1 + 10 && Math.abs(z) < 40) continue; if (x > L.village - 30 && x < L.village + 40 && z < 0 && z > -40) continue;
    if (L.J.some((j) => x > j - 4 && x < j + SHED + 4 && Math.abs(z) < 14)) continue; pts.push([x, z, 1.4 + rnd() * 2.2]); }
  const mk = (geo, mat, shadow) => { const im = new THREE.InstancedMesh(geo, mat, pts.length), o = new THREE.Object3D();
    pts.forEach((q, i) => { o.position.set(q[0], groundY(q[0]) + 1.5 * q[2] + gy(q[0], q[1]), q[1]); o.scale.setScalar(q[2]); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = shadow; root.add(im); };
  mk(cone, MAT.pine, true); mk(cap, MAT.pineSnow, false); mk(trunk, MAT.trunk, false);
}
function gy(x, z) { const off = Math.abs(z) < 10 ? 0 : Math.abs(z) - 10; return z < -10 ? off * 0.55 + Math.sin(x * 0.05) * 4 * smooth(10, 40, -z) : off * 0.08; }

/* ---------------- the track: where the train is at x, given which track it took at each junction ---------------- */
export const ROUTE = { pick: [] };   // ROUTE.pick[j] = track index (0-2) taken at junction j, or -1 (still on the main line)
export function trackZ(x) {
  if (!L) return 0;
  for (let j = 0; j < L.J.length; j++) { const a = L.J[j]; if (x < a - SIG + 4 || x > a + SHED + 12) continue; const t = ROUTE.pick[j]; if (t === undefined || t < 0) return 0;
    const z = TRACKS[t]; return z * smooth(a - SIG + 4, a - 8, x) * (1 - smooth(a + SHED, a + SHED + 12, x)); }
  return 0;
}
export function trackY(x) { return L && x > L.tr0 - 6 && x < L.tr1 + 6 ? 0 : groundY(x); }   // on the trestle the rails stay level
function addRails(list, z, x0, x1, curve) {
  // one track from x0 to x1; curve(x) gives its z; rails as thin boxes along short segments, sleepers instanced later
  const seg = 2; for (let x = x0; x < x1; x += seg) { const xa = x, xb = Math.min(x1, x + seg), za = curve(xa), zb = curve(xb); list.push([xa, za, xb, zb]); }
}
function makeTrack() {
  const segs = [];
  const main = (x) => 0; addRails(segs, 0, -90, L.end + 60, main);
  L.J.forEach((a) => { [0, 2].forEach((t) => { const z = TRACKS[t]; addRails(segs, z, a - SIG + 4, a + SHED + 12, (x) => z * smooth(a - SIG + 4, a - 8, x) * (1 - smooth(a + SHED, a + SHED + 12, x))); }); });
  const n = segs.length, rail = new THREE.BoxGeometry(1, 0.16, 0.12), ri = new THREE.InstancedMesh(rail, MAT.rail, n * 2), sl = new THREE.InstancedMesh(new THREE.BoxGeometry(0.4, 0.14, 2.3), MAT.sleeper, n), o = new THREE.Object3D();
  segs.forEach((s, i) => { const dx = s[2] - s[0], dz = s[3] - s[1], len = Math.hypot(dx, dz), yaw = -Math.atan2(dz, dx), xm = (s[0] + s[2]) / 2, zm = (s[1] + s[3]) / 2, y = trackY(xm) + 0.25;
    [-0.72, 0.72].forEach((w, k) => { o.position.set(xm - Math.sin(yaw) * w * 0, y + 0.08, zm + w); o.rotation.set(0, yaw, 0); o.scale.set(len + 0.02, 1, 1); o.updateMatrix(); ri.setMatrixAt(i * 2 + k, o.matrix); });
    o.position.set(xm, y - 0.05, zm); o.scale.set(1, 1, 1); o.updateMatrix(); sl.setMatrixAt(i, o.matrix); });
  ri.receiveShadow = true; sl.receiveShadow = true; root.add(ri); root.add(sl);
  // the ballast bed under the main line (not on the trestle)
  const bed = new THREE.Mesh(new THREE.BoxGeometry(L.tr0 + 90, 0.3, 3.4), new THREE.MeshStandardMaterial({ color: 0x5c5a66, roughness: 1 })); bed.position.set((L.tr0 - 90) / 2, 0.02, 0); bed.receiveShadow = true; root.add(bed);
  const bed2 = bed.clone(); bed2.scale.x = (L.end + 60 - L.tr1) / (L.tr0 + 90); bed2.position.set((L.tr1 + L.end + 60) / 2, 0.02, 0); root.add(bed2);
}

/* ---------------- a word board (Hebrew in Frank Ruhl Libre) ---------------- */
export function boardTex(he, state) {
  const c = cv(768, 320), x = c.getContext('2d'), on = state === 'gold', off = state === 'off', glow = state === 'glow';
  x.fillStyle = off ? '#3b3b46' : on ? '#7a4a12' : '#2a1a10'; x.beginPath(); x.roundRect(6, 6, 756, 308, 36); x.fill();
  x.fillStyle = off ? '#8c8c96' : on ? '#ffe7a6' : glow ? '#fff2c8' : '#f8ecd2'; x.beginPath(); x.roundRect(26, 26, 716, 268, 26); x.fill();
  if (glow || on) { x.strokeStyle = '#ffb627'; x.lineWidth = 14; x.beginPath(); x.roundRect(20, 20, 728, 280, 30); x.stroke(); }
  x.fillStyle = off ? '#5d5d66' : '#2b1608'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
  let fs = 150; x.font = '700 ' + fs + 'px MXHeb, "Frank Ruhl Libre", "Noto Serif Hebrew", serif'; while (x.measureText(he).width > 660 && fs > 60) { fs -= 6; x.font = '700 ' + fs + 'px MXHeb, "Frank Ruhl Libre", "Noto Serif Hebrew", serif'; }
  x.fillText(he, 384, 172);
  return tex(c);
}
function board(he, w, h) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: boardTex(he, ''), transparent: true, color: 0xd8d8d8 })); m.userData.he = he; return m; }
export function setBoard(m, state) { if (m.userData.state === state) return; m.userData.state = state; const t = m.material.map; m.material.map = boardTex(m.userData.he, state); if (t) t.dispose(); m.material.color.setScalar(state === 'off' ? 0.5 : state === 'gold' || state === 'glow' ? 0.98 : 0.85); }
export function setBoardText(m, he) { m.userData.he = he; m.userData.state = '?'; setBoard(m, ''); }

/* ---------------- a snow shed: three identical square openings; a word board and a signal lamp over each ---------------- */
export const SHEDS = [];
function makeShed(a) {
  const g = new THREE.Group(); g.position.set(a, 0, 0);
  const wall = (w, h, d, x, y, z, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || MAT.wood); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  wall(SHED, 0.6, 15.5, SHED / 2, 6.6, 0); wall(SHED + 1, 1.2, 16.4, SHED / 2, 7.4, 0, MAT.roof);   // roof and its snow
  wall(SHED, 6.4, 0.6, SHED / 2, 3.2, -7.6); wall(SHED, 6.4, 0.6, SHED / 2, 3.2, 7.6);             // side walls
  [-6.25, -2.1, 2.1, 6.25].forEach((z) => wall(0.7, 6.4, 1.2, 0, 3.2, z, MAT.woodDark));        // posts between the three openings
  wall(0.7, 1.6, 15.5, 0, 5.6, 0, MAT.woodDark);                                                  // beam over the openings
  const dark = new THREE.Mesh(new THREE.PlaneGeometry(15, 5), new THREE.MeshBasicMaterial({ color: 0x07070c })); dark.rotation.y = -Math.PI / 2; dark.position.set(SHED - 0.5, 2.5, 0); g.add(dark);
  const s = { x: a, g, boards: [], lamps: [], buffers: [], snow: [] };
  TRACKS.forEach((z, t) => { const b = board('', 4.05, 1.62); b.position.set(-0.42, 5.6, z); b.rotation.y = -Math.PI / 2; b.userData.pick = t; g.add(b); s.boards.push(b);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false })); lamp.position.set(-0.9, 6.95, z); g.add(lamp); s.lamps.push(lamp);
    const sn = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 3.6), MAT.roof); sn.position.set(0.4, 8.1, z); g.add(sn); s.snow.push(sn); });
  root.add(g); SHEDS.push(s); return s;
}
/* a tall wooden trestle over the valley; the lantern posts for the word-by-word run */
export const LANTERNS = [];
function makeTrestle() {
  const len = L.tr1 - L.tr0, n = Math.round(len / 6), deck = new THREE.Mesh(new THREE.BoxGeometry(len + 8, 0.5, 4.2), MAT.wood); deck.position.set((L.tr0 + L.tr1) / 2, 0, 0); deck.receiveShadow = true; root.add(deck);
  const legG = new THREE.BoxGeometry(0.45, 1, 0.45), legs = new THREE.InstancedMesh(legG, MAT.woodDark, (n + 1) * 14), o = new THREE.Object3D(); let k = 0;
  for (let i = 0; i <= n; i++) { const x = L.tr0 + i * (len / n), h = -groundY(x) + 2; [-2.2, 2.2].forEach((z) => { o.position.set(x, -h / 2, z * (1 + h / 120)); o.rotation.set(z > 0 ? 0.06 : -0.06, 0, 0); o.scale.set(1, h, 1); o.updateMatrix(); legs.setMatrixAt(k++, o.matrix);
      }); for (let y = -4; y > -h + 2; y -= 7) { o.position.set(x, y, 0); o.rotation.set(Math.PI / 2, 0, 0); o.scale.set(0.8, 4.6 + (-y) / 60, 0.8); o.updateMatrix(); legs.setMatrixAt(k++, o.matrix); } }
  legs.count = k; legs.castShadow = true; root.add(legs);
  L.W.forEach((x, i) => { const pair = [];
    [[-3.1, 5.6], [3.1, 1.2]].forEach((pz, t) => { const g = new THREE.Group(); g.position.set(x, 0, pz[0]);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, pz[1] + 0.5, 0.3), MAT.woodDark); post.position.y = (pz[1] + 0.5) / 2; g.add(post);
      const b = board('', 3.8, 1.6); b.position.set(0, pz[1] + 1.05, 0); b.userData.pick = t; g.add(b);
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false })); glow.position.set(0, pz[1] + 2.1, 0); g.add(glow);
      root.add(g); pair.push({ g, b, glow }); });
    LANTERNS.push(pair); });
}
/* the village at the end: houses with snowy roofs and the shul whose windows light up when the minyan arrives */
export const VILLAGE = { windows: [] };
function makeVillage() {
  const v = L.village;
  const plat = new THREE.Mesh(new THREE.BoxGeometry(26, 0.9, 4), MAT.stone); plat.position.set(v + 4, 0.45, -4.2); plat.receiveShadow = true; root.add(plat);
  const house = (x, z, w, h, d, win) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MAT.house); b.position.set(x, h / 2 + gy(x, z), z); b.castShadow = true; b.receiveShadow = true; root.add(b);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, w * 0.75, h * 0.55, 4, 1), MAT.roof); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, d / w); r.position.set(x, h + h * 0.27 + gy(x, z), z); root.add(r);
    for (let i = 0; i < win; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), MAT.window); m.position.set(x - w / 2 + (i + 0.5) * (w / win), h * 0.55 + gy(x, z), z + d / 2 + 0.02); root.add(m); } };
  [[-22, -24], [-10, -30], [26, -26], [40, -36], [-34, -40], [52, -22]].forEach((q, i) => house(v + q[0], q[1], 7 + (i % 3), 5 + (i % 2), 6, 2));
  // the shul: plain, tall windows, a flat snowy roof
  const sx = v + 8, sz = -20, b = new THREE.Mesh(new THREE.BoxGeometry(18, 9, 10), MAT.stone); b.position.set(sx, 4.5 + gy(sx, sz), sz); b.castShadow = true; b.receiveShadow = true; root.add(b);
  const top = new THREE.Mesh(new THREE.BoxGeometry(19, 0.8, 11), MAT.roof); top.position.set(sx, 9.3 + gy(sx, sz), sz); root.add(top);
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.2), MAT.windowOff); m.position.set(sx - 7 + i * 3.5, 4.8 + gy(sx, sz), sz + 5.03); root.add(m); VILLAGE.windows.push(m); }
  const door = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.6), MAT.woodDark); door.position.set(sx, 1.8 + gy(sx, sz), sz + 5.04); root.add(door);
  VILLAGE.light = new THREE.PointLight(0xffb85a, 0, 40, 2); VILLAGE.light.position.set(sx, 5, sz + 8); root.add(VILLAGE.light);
}
export function lightShul(t) { VILLAGE.windows.forEach((m, i) => { m.material = t > (i + 1) / 6 ? MAT.window : MAT.windowOff; }); VILLAGE.light.intensity = 60 * t; }
/* the station where every run starts: a platform, a lamp post and a little hut */
function makeStation() {
  const plat = new THREE.Mesh(new THREE.BoxGeometry(30, 0.9, 4), MAT.stone); plat.position.set(-6, 0.45, -4.2); plat.receiveShadow = true; root.add(plat);
  const hut = new THREE.Mesh(new THREE.BoxGeometry(8, 4.5, 5), MAT.house); hut.position.set(-12, 2.25, -10); hut.castShadow = true; root.add(hut);
  const r = new THREE.Mesh(new THREE.BoxGeometry(9, 0.7, 6), MAT.roof); r.position.set(-12, 4.8, -10); root.add(r);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), MAT.window); w.position.set(-12, 2.4, -7.48); root.add(w);
  [-16, 2].forEach((x) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 4.2, 6), MAT.black); p.position.set(x, 2.5, -5.6); root.add(p);
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), MAT.lamp); l.position.set(x, 4.7, -5.6); root.add(l); });
}

/* ---------------- the train: an engine (boiler, cab, chimney, brass, a headlamp) and word cars with a board on each side ---------------- */
export const TRAIN = { engine: null, cars: [], steam: [], head: null };
function wheelSet(g, xs, r) { const geo = new THREE.CylinderGeometry(r, r, 0.25, 14); geo.rotateX(Math.PI / 2); xs.forEach((x) => [-0.95, 0.95].forEach((z) => { const w = new THREE.Mesh(geo, MAT.black); w.position.set(x, r, z); g.add(w); })); }
function makeEngine() {
  const g = new THREE.Group(), add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
  const boiler = new THREE.CylinderGeometry(1.05, 1.05, 4.6, 18); boiler.rotateZ(Math.PI / 2); add(boiler, MAT.green, 0.9, 2.05, 0);
  [-0.6, 0.9, 2.4].forEach((x) => { const b = new THREE.CylinderGeometry(1.1, 1.1, 0.14, 18); b.rotateZ(Math.PI / 2); add(b, MAT.brass, x, 2.05, 0); });
  add(new THREE.CylinderGeometry(0.32, 0.45, 1.5, 12), MAT.black, 2.3, 3.6, 0); add(new THREE.CylinderGeometry(0.55, 0.36, 0.4, 12), MAT.black, 2.3, 4.45, 0);
  add(new THREE.SphereGeometry(0.45, 12, 8), MAT.brass, 1.0, 3.1, 0);
  add(new THREE.BoxGeometry(2.4, 3.0, 2.5), MAT.green, -2.4, 2.6, 0); add(new THREE.BoxGeometry(2.8, 0.25, 2.9), MAT.black, -2.4, 4.2, 0);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.9), MAT.window); win.position.set(-2.4, 3.1, 1.26); g.add(win); const win2 = win.clone(); win2.position.z = -1.26; win2.rotation.y = Math.PI; g.add(win2);
  add(new THREE.BoxGeometry(7.4, 0.5, 2.3), MAT.black, -0.4, 0.95, 0);
  const cow = new THREE.ConeGeometry(1.1, 1.4, 4); cow.rotateZ(-Math.PI / 2); cow.rotateX(Math.PI / 4); const c = add(cow, MAT.red, 3.7, 0.75, 0); c.scale.set(1, 0.7, 1);
  const lampG = new THREE.CylinderGeometry(0.34, 0.34, 0.5, 12); lampG.rotateZ(Math.PI / 2); add(lampG, MAT.black, 3.25, 2.95, 0);
  const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.3, 14), new THREE.MeshBasicMaterial({ color: 0xfff1c0, toneMapped: false })); lamp.rotation.y = Math.PI / 2; lamp.position.set(3.52, 2.95, 0); g.add(lamp);
  wheelSet(g, [-2.6, -0.9, 0.8, 2.4], 0.75);
  const head = new THREE.SpotLight(0xffe7b0, 140, 70, 0.42, 0.5, 1.6); head.position.set(3.5, 3, 0); head.target.position.set(30, 0, 0); g.add(head); g.add(head.target);
  TRAIN.head = head; TRAIN.engine = g; root.add(g); return g;
}
export function makeCar(he) {
  const g = new THREE.Group(), add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
  add(new THREE.BoxGeometry(5.6, 2.4, 2.4), MAT.cream, 0, 2.3, 0); add(new THREE.BoxGeometry(5.9, 0.35, 2.7), MAT.red, 0, 3.65, 0); add(new THREE.BoxGeometry(5.8, 0.4, 2.5), MAT.red, 0, 1.05, 0);
  wheelSet(g, [-1.8, 1.8], 0.55);
  const b = board(he, 4.4, 1.85); b.position.set(0, 2.35, 1.23); g.add(b);
  const b2 = board(he, 4.4, 1.85); b2.position.set(0, 2.35, -1.23); b2.rotation.y = Math.PI; g.add(b2);
  g.userData.boards = [b, b2]; root.add(g); TRAIN.cars.push(g); return g;
}
export function clearCars() { TRAIN.cars.forEach((c) => { root.remove(c); c.traverse((m) => { if (m.material && m.material.map) m.material.map.dispose(); }); }); TRAIN.cars.length = 0; }
/* steam puffs: a fixed pool of sprites, reused */
function makeSteam() {
  const c = cv(64, 64), x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const t = tex(c); for (let i = 0; i < 36; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0 })); s.userData = { life: 0 }; scene.add(s); TRAIN.steam.push(s); }
}
let puffI = 0;
export function puff(x, y, z, big, gold) { const s = TRAIN.steam[puffI++ % TRAIN.steam.length]; s.position.set(x, y, z); s.userData = { life: 1, vy: big ? 2.2 : 1.6, vx: -1.5 - Math.random(), g: big ? 2.6 : 1.4 }; s.scale.setScalar(big ? 1.6 : 0.9);
  s.material.color.set(gold ? 0xffd27a : 0xffffff); }
function stepSteam(dt) { TRAIN.steam.forEach((s) => { const u = s.userData; if (u.life <= 0) { s.material.opacity = 0; return; } u.life -= dt * 0.7; s.position.y += u.vy * dt; s.position.x += u.vx * dt; s.scale.addScalar(u.g * dt); s.material.opacity = Math.max(0, u.life) * 0.55; }); }

/* ---------------- build a level's world ---------------- */
export function buildLevel(nJ, nW) {
  if (root) { scene.remove(root); root.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); }
  SHEDS.length = 0; LANTERNS.length = 0; VILLAGE.windows.length = 0; TRAIN.cars.length = 0; ROUTE.pick = [];
  seed = 9001; L = layout(nJ, nW); root = new THREE.Group(); scene.add(root);
  makeGround(); makePeaks(); makePines(); makeTrack(); L.J.forEach(makeShed); makeTrestle(); makeVillage(); makeStation(); makeEngine();
  if (!TRAIN.steam.length) makeSteam();
  return L;
}

/* ---------------- each frame: sky by the sunrise, snow falling around the camera, steam, the light following the train ---------------- */
export function stepWorld(dt, focus) {
  V.t += dt; const s = V.sun;
  skyMat.uniforms.uSun.value = s; const sd = new THREE.Vector3(0.82, -0.08 + s * 0.2, -0.56).normalize(); skyMat.uniforms.uDir.value.copy(sd);
  sunDisk.position.copy(camera.position).addScaledVector(sd, 1300); sunDisk.lookAt(camera.position); sunDisk.material.opacity = smooth(0.82, 1, s);
  starPts.material.opacity = 0.9 * (1 - smooth(0.3, 0.85, s)); starPts.position.copy(camera.position);
  scene.fog.color.setRGB(lerp(0.1, 0.62, s), lerp(0.13, 0.48, s), lerp(0.28, 0.52, s)); scene.fog.density = lerp(0.0062, 0.0042, s);
  hemi.color.setRGB(lerp(0.55, 1.0, s), lerp(0.65, 0.82, s), lerp(1.0, 0.75, s)); hemi.intensity = lerp(0.8, 1.15, s);
  sunLight.color.setRGB(lerp(0.75, 1.0, s), lerp(0.82, 0.74, s), lerp(1.0, 0.52, s)); sunLight.intensity = lerp(1.2, 2.6, s);
  sunLight.position.set(focus.x - 60, 70 + s * 10, focus.z + 40 - s * 70); sunLight.target.position.copy(focus);
  renderer.toneMappingExposure = lerp(1.0, 1.15, s);
  const p = snowPts.geometry.attributes.position, a = p.array; for (let i = 1; i < a.length; i += 3) { a[i] -= dt * (2.2 + (i % 7) * 0.15); if (a[i] < -4) a[i] += 44; a[i - 1] += Math.sin(V.t + i) * dt * 0.3; }
  p.needsUpdate = true; snowPts.position.set(camera.position.x - 10, Math.min(camera.position.y, 30) - 18, 0);
  stepSteam(dt);
}
export function render() { if (V.q > 0) composer.render(); else renderer.render(scene, camera); }
export function level() { return L; }
