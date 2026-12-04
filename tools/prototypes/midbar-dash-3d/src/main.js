// Midbar Dash HD-2D test run. A real-time 3D desert with the painted Midbar Dash pictures standing in it as billboards.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const Q = new URLSearchParams(location.search);
const TEST = Q.has('test');                 // fixed 1/60 steps (screenshots)
const AUTO = Q.get('auto');                 // autopilot plan, e.g. "RRWRRRRR" (R right door, W wrong first)
const ART = window.HD_ART;

/* ---------------- tuning ---------------- */
const LANE = 2.8, LANES = [-LANE, 0, LANE];
const WALL_GAP = 88, FIRST_WALL = -80, N_WALLS = 10;
const DW = 2.15, DH = 3.2, WH = 4.7, WT = 1.5;      // door width/height, wall height/thickness
const BOY_H = 1.75;
const LETTERS = [['ב', 'Beis'], ['כ', 'Kaf'], ['מ', 'Mem'], ['ש', 'Shin'], ['ל', 'Lamed']];
const SUN_DIR = new THREE.Vector3(-0.62, 0.30, -1).normalize();   // toward the sun: ahead and to the left, low
const LIGHT_DIR = new THREE.Vector3(-0.85, 0.48, 0.18).normalize();   // the light itself comes low from the left, so walls and doors catch it and shadows stretch across the path
const FOG_COL = new THREE.Color(0xf4bd78);

/* ---------------- helpers ---------------- */
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
async function joined(base, n = 2) {
  const ims = await Promise.all(Array.from({ length: n }, (_, i) => loadImg(ART[n === 1 ? base : base + '-' + (i + 1)])));
  const w = ims.reduce((a, im) => a + im.naturalWidth, 0), c = cv(w, ims[0].naturalHeight), x = c.getContext('2d'); let at = 0;
  ims.forEach((im) => { x.drawImage(im, at, 0); at += im.naturalWidth; }); return c;
}
function crop(src, b, pad = 4) { const c = cv(b[2] + pad * 2, b[3] + pad); c.getContext('2d').drawImage(src, b[0], b[1], b[2], b[3], pad, pad, b[2], b[3]); return c; }
function tex(canvas, srgb = true) { const t = new THREE.CanvasTexture(canvas); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const rnd = (() => { let s = 12345; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

/* ---------------- renderer ---------------- */
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
let renderScale = Math.min(window.devicePixelRatio || 1, 1.25);
renderer.setPixelRatio(renderScale);
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x6f9fe0);
scene.fog = new THREE.Fog(FOG_COL, 45, 260);
const camera = new THREE.PerspectiveCamera(52, innerWidth / innerHeight, 0.1, 900);

/* light: a low warm sun with long shadows, a blue sky fill, a warm bounce */
const sun = new THREE.DirectionalLight(0xffd29a, 2.6);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 40, bottom: -40, near: 1, far: 160 });
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
scene.add(sun, sun.target);
scene.add(new THREE.HemisphereLight(0xa8c8ff, 0xe09a55, 1.25));
const doorLight = new THREE.PointLight(0xffc860, 0, 18, 1.6); scene.add(doorLight);   // always present (no shader recompiles); lit when a right door opens

/* ---------------- post: bloom + HD-2D grade (tilt-shift depth of field, god rays, storm, vignette) ---------------- */
const rt = new THREE.WebGLRenderTarget(innerWidth * renderScale, innerHeight * renderScale, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, rt);
composer.setPixelRatio(renderScale);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.55, 0.55, 0.92);
composer.addPass(bloom);
const FinalShader = {
  uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(innerWidth, innerHeight) }, uTime: { value: 0 }, uStorm: { value: 0 },
    uSun: { value: new THREE.Vector3(0.3, 0.6, 1) }, uFocus: { value: 0.42 }, uExposure: { value: 1.0 }, uGold: { value: 0 }, uDark: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uStorm, uFocus, uExposure, uGold, uDark; uniform vec3 uSun; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ v += a*noise(p); p = p*2.03 + 7.1; a *= 0.5; } return v; }
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
    vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
    void main(){
      vec2 uv = vUv;
      // tilt-shift depth of field: the far horizon and the nearest ground go soft, the play band stays sharp
      float d = uv.y - uFocus;
      float blur = smoothstep(0.17, 0.52, d) * 3.2 + smoothstep(0.30, 0.48, -d) * 1.6;
      vec3 col = texture2D(tDiffuse, uv).rgb;
      if (blur > 0.05) {
        vec2 px = blur / uRes; vec3 acc = col; float w = 1.0;
        for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398 + 0.39; vec2 o = vec2(cos(a), sin(a)) * px * (1.0 + mod(float(i),2.0)*0.9);
          acc += texture2D(tDiffuse, uv + o).rgb; w += 1.0; }
        col = acc / w;
      }
      // sun shafts: soft rays fanning out of the sun's place on the screen
      if (uSun.z > 0.0) {
        vec2 sv = (uv - uSun.xy) * vec2(uRes.x/uRes.y, 1.0); float r = length(sv), ang = atan(sv.y, sv.x);
        float rays = fbm(vec2(ang * 5.0, uTime * 0.05)) * fbm(vec2(ang * 11.0 + 3.0, uTime * 0.03));
        float fall = exp(-r * 1.6) * smoothstep(0.0, 0.05, r);
        col += vec3(1.0, 0.72, 0.38) * rays * fall * 0.45 * uSun.z;
        col += vec3(1.0, 0.8, 0.5) * exp(-r * 7.0) * 0.2 * uSun.z;
      }
      col *= uExposure;
      col += vec3(1.0, 0.78, 0.35) * uGold;
      // grade: filmic curve, warm highlights, gentle saturation
      col = aces(col * 1.05);
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, 1.12);
      col *= vec3(1.03, 1.0, 0.95);
      // the sandstorm behind him: a brown churning wall rising from the bottom and the edges
      if (uStorm > 0.01) {
        vec2 sp = uv * vec2(uRes.x/uRes.y, 1.0);
        float n = fbm(sp * 3.0 + vec2(uTime * 0.9, uTime * 0.35)) * 0.65 + fbm(sp * 7.0 - vec2(uTime * 1.7, -uTime * 0.6)) * 0.35;
        float edge = max(1.0 - uv.y * 2.4, pow(abs(uv.x - 0.5) * 2.0, 2.2) * 0.9 - uv.y * 0.15);
        float body = edge * (0.3 + uStorm * 1.2) + (n - 0.5) * 0.8;
        float m = smoothstep(0.42, 0.56, body) * 0.75 + smoothstep(0.56, 0.9, body) * 0.25;
        float rim = smoothstep(0.38, 0.5, body) * (1.0 - smoothstep(0.5, 0.64, body));
        vec3 sand = mix(vec3(0.30, 0.16, 0.07), vec3(0.80, 0.52, 0.27), smoothstep(0.25, 0.8, n));
        sand += vec3(0.55, 0.35, 0.15) * rim;
        float grains = step(0.992, hash(floor(sp * vec2(90.0, 300.0) + vec2(uTime * 160.0, uTime * 25.0)))) * smoothstep(0.1, 0.6, m);
        float billow = fbm(sp * 1.6 + vec2(uTime * 0.5, -uTime * 0.2));
        sand *= 0.75 + billow * 0.5;
        col = mix(col, sand, m * 0.96) + vec3(0.5, 0.35, 0.18) * grains;
      }
      // vignette
      vec2 q = uv - 0.5; col *= 1.0 - dot(q, q) * 0.55;
      col = mix(col, vec3(0.03, 0.02, 0.02), uDark);
      col = toSRGB(col);
      col += (hash(uv * uRes + uTime) - 0.5) / 255.0;   // dither (no banding in the sky)
      gl_FragColor = vec4(col, 1.0);
    }`,
};
const finalPass = new ShaderPass(FinalShader);
composer.addPass(finalPass);

/* ---------------- world state ---------------- */
const P = { x: 0, z: 0, y: 0, vy: 0, lane: 1, speed: 0, base: 13.5, lean: 0, fall: 0, fallT: 0, knock: 0, land: 0, air: false, lock: -1, stumble: 0 };
const G = { phase: 'title', t: 0, orbs: 0, streak: 0, best: 0, storm: 0.18, walls: [], wi: 0, slowT: 0, timeScale: 1, shake: 0, swoop: 0, gold: 0,
  rights: 0, wrongs: 0, endT: 0, events: [], camRoll: 0, fps: 0 };
window.__hd = { P, G, events: G.events, warp: (i, d) => warp(i, d), info: () => JSON.stringify(renderer.info.render), cam: () => camera.position.toArray().map((v) => +v.toFixed(2)) };
const ev = (name) => { G.events.push({ name, t: +G.t.toFixed(2), z: +P.z.toFixed(1) }); };

let T = {};       // textures
let props = [], orbs = [], rocks = [], parts = [], chunks = [], layers = [];
let boy, boyShadow, pathMesh, sunFlare, sunGlow, campBuilt = false;

/* ---------------- ground: dunes rising on both sides of the path ---------------- */
function H(x, z) {
  const ax = Math.abs(x), s = Math.sign(x) || 1;
  const near = smooth(5.0, 11, ax) * (1.1 + 0.8 * Math.sin(z * 0.065 + s * 1.7 + x * 0.09) + 0.5 * Math.sin(z * 0.16 - x * 0.21 + 1.3)) * (0.7 + ax * 0.05);
  const far = smooth(14, 46, ax) * (5 + 3.5 * Math.sin(z * 0.025 + x * 0.04 + s) + 1.5 * Math.sin(z * 0.06 - x * 0.08));
  const ripple = smooth(4.4, 6, ax) * 0.06 * Math.sin(x * 2.3 + z * 0.9);
  return Math.max(0, near) + far + ripple;
}
const CH_LEN = 40, CH_N = 6, XS = (() => { const a = []; for (let i = -40; i <= 40; i++) { const t = i / 40; a.push(Math.sign(t) * Math.pow(Math.abs(t), 1.55) * 95); } return a; })(), ZN = 32;
function makeChunk() {
  const g = new THREE.BufferGeometry(), nx = XS.length, nv = nx * (ZN + 1);
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nv * 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nv * 3), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(nv * 2), 2));
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(nv * 3), 3));
  const idx = []; for (let j = 0; j < ZN; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.push(a, b, c, b, d, c); }
  g.setIndex(idx);
  const m = new THREE.Mesh(g, T.groundMat); m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m;
}
function fillChunk(m, z0) {
  m.z0 = z0; const g = m.geometry, p = g.attributes.position.array, n = g.attributes.normal.array, uv = g.attributes.uv.array, col = g.attributes.color.array, nx = XS.length;
  const e = 0.25, v = new THREE.Vector3();
  for (let j = 0; j <= ZN; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, x = XS[i], z = z0 - (j / ZN) * CH_LEN, h = H(x, z);
    p[k * 3] = x; p[k * 3 + 1] = h; p[k * 3 + 2] = z;
    v.set(H(x - e, z) - H(x + e, z), 2 * e, H(x, z - e) - H(x, z + e)).normalize(); n[k * 3] = v.x; n[k * 3 + 1] = v.y; n[k * 3 + 2] = v.z;
    uv[k * 2] = x / 7; uv[k * 2 + 1] = z / 7;
    const crest = clamp(h * 0.06, 0, 0.25), side = smooth(4, 7, Math.abs(x));
    col[k * 3] = 1.0 + crest * 0.2; col[k * 3 + 1] = 0.97 + crest * 0.1 - side * 0.03; col[k * 3 + 2] = 0.93 - side * 0.05;
  }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.attributes.uv.needsUpdate = g.attributes.color.needsUpdate = true;
  g.computeBoundingSphere();
}

/* sand: warm ripples painted in code, matching the painted path */
function sandCanvas() {
  const S = 256, c = cv(S, S), x = c.getContext('2d'), im = x.createImageData(S, S);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const r = Math.sin((i * 0.9 + j * 0.35 + Math.sin(j * 0.11) * 6) * (Math.PI * 2 / S) * 9) * 0.5 + 0.5;
    const g = (Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1, nn = Math.abs(g);
    const k = 0.9 + r * 0.08 + nn * 0.05, o = (j * S + i) * 4;
    im.data[o] = 236 * k; im.data[o + 1] = 168 * k; im.data[o + 2] = 98 * k; im.data[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); return c;
}

/* sandstone for the walls: courses of blocks, mortar, chips; a grey copy is the bump */
function sandstoneCanvas(bump) {
  const W = 512, Hh = 512, c = cv(W, Hh), x = c.getContext('2d'), rows = 8, bh = Hh / rows;
  x.fillStyle = bump ? '#808080' : '#d9a66a'; x.fillRect(0, 0, W, Hh);
  for (let r = 0; r < rows; r++) {
    let at = (r % 2) * -48; while (at < W) {
      const bw = 80 + rnd() * 70, y = r * bh;
      const tone = bump ? 150 + rnd() * 40 : null;
      x.fillStyle = bump ? `rgb(${tone},${tone},${tone})` : `hsl(${28 + rnd() * 8},${48 + rnd() * 12}%,${58 + rnd() * 10}%)`;
      x.fillRect(at + 3, y + 3, bw - 6, bh - 6);
      if (!bump) { const gr = x.createLinearGradient(0, y, 0, y + bh); gr.addColorStop(0, 'rgba(255,235,190,.35)'); gr.addColorStop(1, 'rgba(120,60,20,.25)'); x.fillStyle = gr; x.fillRect(at + 3, y + 3, bw - 6, bh - 6); }
      for (let k = 0; k < 40; k++) { x.fillStyle = bump ? `rgba(${rnd() < 0.5 ? 60 : 210},${rnd() < 0.5 ? 60 : 210},128,.25)` : `rgba(${rnd() < 0.5 ? '120,70,30' : '255,230,180'},.18)`; x.fillRect(at + 4 + rnd() * (bw - 10), y + 4 + rnd() * (bh - 10), 2 + rnd() * 6, 1 + rnd() * 3); }
      at += bw;
    }
  }
  if (!bump) { x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgba(230,200,160,0.15)'; x.fillRect(0, 0, W, Hh); }
  return c;
}

/* ---------------- the painted backdrop: sky, far mountains, dunes, oasis (bands around the camera) ---------------- */
const LayerShader = {
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D map; uniform vec3 haze, tint; uniform float amount, bottom; varying vec2 vUv;
    void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.02) discard; float h = amount + (1.0 - smoothstep(0.0, bottom, vUv.y)) * (1.0 - amount);
      gl_FragColor = vec4(mix(c.rgb * tint, haze, clamp(h, 0.0, 1.0)), c.a); }`,
};
function band(map, R, a0, a1, yBot, height, repeat, opts = {}) {
  const segs = 48, pos = [], uvs = [], idx = [];
  for (let i = 0; i <= segs; i++) { const t = i / segs, a = lerp(a0, a1, t), x = Math.sin(a) * R, z = -Math.cos(a) * R;
    pos.push(x, yBot, z, x, yBot + height, z); uvs.push(t * repeat, 0, t * repeat, 1); if (i < segs) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx);
  map.wrapS = THREE.RepeatWrapping;
  const mat = opts.plain ? new THREE.MeshBasicMaterial({ map, fog: false, side: THREE.DoubleSide, depthWrite: false })
    : new THREE.ShaderMaterial({ uniforms: { map: { value: map }, haze: { value: FOG_COL.clone() }, tint: { value: new THREE.Color(opts.tint || 0xffffff) }, amount: { value: opts.haze || 0 }, bottom: { value: opts.bottom || 0.2 } },
      vertexShader: LayerShader.vertexShader, fragmentShader: LayerShader.fragmentShader, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = opts.order || -10; scene.add(m); layers.push(m); return m;
}

/* ---------------- billboards: painted pictures standing in the 3D world, casting real shadows ---------------- */
const planeGeo = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
function billboard(map, h, aspect, opts = {}) {
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.3, color: opts.color || 0xfff2e0, fog: true, side: THREE.DoubleSide });
  const m = new THREE.Mesh(planeGeo, mat); m.scale.set(h * aspect, h, 1);
  m.castShadow = opts.shadow !== false;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5 });
  scene.add(m); return m;
}
const faceCam = (m) => { m.rotation.y = Math.atan2(camera.position.x - m.position.x, camera.position.z - m.position.z); };

/* ---------------- props beside the path ---------------- */
const PROP_KINDS = [ // box on the joined oasis sheet (2200x440), height in world units, weight
  { b: [49, 15, 267, 408], h: [5.5, 7.5], w: 3, side: [6.5, 30] },          // tall palm
  { b: [440, 175, 220, 248], h: [3.2, 4.4], w: 2, side: [6, 26] },          // small palm
  { b: [755, 235, 323, 188], h: [2.6, 3.2], w: 1.2, side: [9, 28] },         // tent
  { b: [1168, 251, 230, 172], h: [1.2, 2.2], w: 1.6, side: [5.6, 24] },      // rock
  { b: [1571, 285, 164, 138], h: [0.6, 0.9], w: 2.5, side: [4.6, 14] },      // grass
  { b: [1909, 255, 215, 168], h: [0.9, 1.3], w: 1.6, side: [5, 18] },        // shrub
];
function pickKind() { const tot = PROP_KINDS.reduce((a, k) => a + k.w, 0); let r = rnd() * tot; for (const k of PROP_KINDS) { if ((r -= k.w) <= 0) return k; } return PROP_KINDS[0]; }
function placeProp(m, z) {
  const k = pickKind(), s = rnd() < 0.5 ? -1 : 1, ax = lerp(k.side[0], k.side[1], Math.pow(rnd(), 1.4)), h = lerp(k.h[0], k.h[1], rnd());
  m.material.map = k.tex; m.customDepthMaterial.map = k.tex; m.material.needsUpdate = true; m.customDepthMaterial.needsUpdate = true;
  m.scale.set(h * k.aspect * (rnd() < 0.5 ? -1 : 1), h, 1); m.position.set(s * ax, H(s * ax, z) - 0.08 * h, z); m.kind = k;
}

/* ---------------- walls with three doors ---------------- */
function boxUV(g, ox, oy, oz, scale) {   // world-space UVs so the sandstone never stretches and pieces line up
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + ox, y = p.getY(i) + oy, z = p.getZ(i) + oz, ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    uv.setXY(i, (ax > 0.5 ? z : x) / scale, (ay > 0.5 ? z : y) / scale); }
}
function piece(list, w, h, d, x, y, z) { const g = new THREE.BoxGeometry(w, h, d); boxUV(g, x, y, z, 3.2); g.translate(x, y, z); list.push(g); }
function letterDoorCanvas(letter) {
  const W = 512, Hh = 768, c = cv(W, Hh), x = c.getContext('2d'), src = T.plaqueStone, b = [14, 74, 654, 365], k = 110, kd = 120;
  // nine-slice the painted stone plaque into a tall door face
  const sx = [b[0], b[0] + k, b[0] + b[2] - k, b[0] + b[2]], sy = [b[1], b[1] + k, b[1] + b[3] - k, b[1] + b[3]], dx = [0, kd, W - kd, W], dy = [0, kd, Hh - kd, Hh];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) x.drawImage(src, sx[i], sy[j], sx[i + 1] - sx[i], sy[j + 1] - sy[j], dx[i], dy[j], dx[i + 1] - dx[i], dy[j + 1] - dy[j]);
  // a warm hollow behind the letter, then the letter carved: dark brown with a light lip
  const gr = x.createRadialGradient(W / 2, Hh * 0.48, 20, W / 2, Hh * 0.48, 260); gr.addColorStop(0, 'rgba(255,240,205,.55)'); gr.addColorStop(1, 'rgba(255,240,205,0)'); x.fillStyle = gr; x.fillRect(0, 0, W, Hh);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 400px 'Frank Ruhl Libre', 'Noto Serif Hebrew', 'David', serif`;
  x.fillStyle = 'rgba(255,236,200,.9)'; x.fillText(letter, W / 2 + 5, Hh * 0.5 + 7);
  x.fillStyle = '#3d2208'; x.fillText(letter, W / 2, Hh * 0.5);
  return c;
}
function signCanvas(name) {
  const W = 1024, Hh = 400, c = cv(W, Hh), x = c.getContext('2d'), b = [696, 75, 657, 362];
  x.drawImage(T.plaquesAll, b[0], b[1], b[2], b[3], 0, 0, W, Hh);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `900 210px 'Trebuchet MS', 'Segoe UI', 'Arial Rounded MT Bold', sans-serif`;
  x.fillStyle = 'rgba(255,245,200,.85)'; x.fillText(name, W / 2 + 4, Hh / 2 + 10);
  x.fillStyle = '#3a1f06'; x.fillText(name, W / 2, Hh / 2 + 4);
  return c;
}
function buildWall(i, z) {
  const target = LETTERS[i % LETTERS.length], others = LETTERS.filter((l) => l !== target);
  const pick = [target, others[(i * 2 + 1) % others.length], others[(i * 3 + 2) % others.length]];
  if (pick[1] === pick[2]) pick[2] = others[(i + 3) % others.length];
  const order = [0, 1, 2].sort(() => rnd() - 0.5), letters = order.map((k) => pick[k]), right = letters.indexOf(target);
  const grp = new THREE.Group(); grp.position.z = z; scene.add(grp);
  const gs = [], bot = -7, edges = [-60, LANES[0] - DW / 2, LANES[0] + DW / 2, LANES[1] - DW / 2, LANES[1] + DW / 2, LANES[2] - DW / 2, LANES[2] + DW / 2, 60];
  for (let k = 0; k < edges.length; k += 2) { const a = edges[k], b2 = edges[k + 1]; piece(gs, b2 - a, WH - bot, WT, (a + b2) / 2, (WH + bot) / 2, 0); }
  LANES.forEach((lx) => {
    piece(gs, DW, WH - DH, WT, lx, (WH + DH) / 2, 0);                               // lintel
    piece(gs, DW + 0.9, 0.32, WT + 0.4, lx, DH + 0.16, 0);                          // carved beam over the door
    [-1, 1].forEach((s) => { piece(gs, 0.42, DH + 0.1, WT + 0.3, lx + s * (DW / 2 + 0.2), (DH + 0.1) / 2, 0); });  // pillars
  });
  for (let x = -58; x <= 58; x += 1.7) piece(gs, 0.95, 0.75, WT + 0.08, x, WH + 0.37, 0);   // battlements
  piece(gs, 64 * 2, 0.22, WT + 0.25, 0, WH - 0.1, 0);                                       // a ledge under them
  const wall = new THREE.Mesh(mergeGeometries(gs), T.wallMat); wall.castShadow = wall.receiveShadow = true; grp.add(wall);
  // the sign on top: the letter's NAME in English
  const sTex = tex(signCanvas(target[1])), sign = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.1), new THREE.MeshBasicMaterial({ map: sTex, transparent: true, alphaTest: 0.2, color: 0xd9c6a8 }));
  sign.position.set(0, WH + 1.9, WT / 2 + 0.1); grp.add(sign);
  const post = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.6, 0.3), T.wallMat); post.position.set(0, WH + 1.75, WT / 2 - 0.1); post.castShadow = true; grp.add(post);
  // three doors on hinges, and what is behind each one
  const doors = letters.map((L, k) => {
    const lx = LANES[k], hinge = new THREE.Group(); hinge.position.set(lx - DW / 2, 0, WT / 2 - 0.12); grp.add(hinge);
    const faceMat = new THREE.MeshStandardMaterial({ map: tex(letterDoorCanvas(L[0])), roughness: 0.75, metalness: 0.0 });
    const mats = [T.woodMat, T.woodMat, T.woodMat, T.woodMat, faceMat, T.woodMat];
    const door = new THREE.Mesh(new THREE.BoxGeometry(DW, DH, 0.16), mats); door.position.set(DW / 2, DH / 2, 0); door.castShadow = true; hinge.add(door);
    const isRight = k === right;
    const inside = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), new THREE.MeshBasicMaterial(isRight ? { color: new THREE.Color(1.35, 0.98, 0.52), fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false } : { color: new THREE.Color(0.01, 0.008, 0.006), fog: false }));
    inside.position.set(lx, DH / 2, -WT / 2 + 0.2); grp.add(inside);
    if (isRight) { // a shaft of light that spills out when it opens
      const shaft = new THREE.Mesh(new THREE.PlaneGeometry(DW * 1.25, 7).rotateX(-Math.PI / 2).translate(0, 0.04, 3.5), new THREE.MeshBasicMaterial({ map: T.shaftTex, color: new THREE.Color(1.3, 0.95, 0.5), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      shaft.position.set(lx, 0, WT / 2); grp.add(shaft);
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(DW * 1.1, DH * 1.4).translate(0, DH * 0.7, 0), new THREE.MeshBasicMaterial({ map: T.beamTex, color: new THREE.Color(1.0, 0.75, 0.4), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      beam.position.set(lx, 0, WT / 2 + 0.6); grp.add(beam);
      return { hinge, door, faceMat, lane: k, right: true, open: 0, target: 0, shaft, beam, inside };
    }
    return { hinge, door, faceMat, lane: k, right: false, open: 0, target: 0, shut: false };
  });
  return { i, z, grp, doors, right, name: target[1], letter: target[0], passed: false, cleared: false, shown: false };
}

/* ---------------- particles (gold light: additive; sand: soft) ---------------- */
function spawn(texr, pos, o = {}) {
  let p = parts.find((q) => !q.alive && q.add === !!o.add);
  if (!p) { if (parts.length > 220) return; const mat = new THREE.SpriteMaterial({ map: texr, transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: !o.add });
    p = { s: new THREE.Sprite(mat), add: !!o.add }; scene.add(p.s); parts.push(p); }
  p.alive = true; p.s.visible = true; p.s.material.map = texr; p.s.position.copy(pos);
  p.v = o.v ? o.v.clone() : new THREE.Vector3(); p.g = o.g ?? 0; p.life = p.max = o.life || 1; p.s0 = o.s0 ?? 0.5; p.s1 = o.s1 ?? 1.5; p.a = o.a ?? 1;
  p.s.material.color.copy(o.color || new THREE.Color(1, 1, 1)); p.s.material.rotation = o.rot ?? rnd() * 6.28; p.spin = o.spin ?? 0; p.drag = o.drag ?? 0.98;
  return p;
}
function goldBurst(pos, big = 1) {
  spawn(T.fx.burst, pos, { add: 1, life: 0.55, s0: 1.0 * big, s1: 4.2 * big, color: new THREE.Color(1.5, 1.15, 0.7), spin: 1 });
  spawn(T.fx.ring, pos, { add: 1, life: 0.7, s0: 0.6 * big, s1: 6 * big, color: new THREE.Color(1.2, 1.1, 0.9) });
  for (let i = 0; i < 26 * big; i++) {
    const a = rnd() * 6.28, u = rnd() * 2 - 0.6, sp = 3 + rnd() * 6;
    spawn(T.fx.spark, pos, { add: 1, life: 0.7 + rnd() * 0.8, s0: 0.25 + rnd() * 0.3, s1: 0.1, v: new THREE.Vector3(Math.cos(a) * sp, u * sp + 2, Math.sin(a) * sp * 0.6 + 2), g: -6, color: new THREE.Color(2.6, 2.0, 1.1), drag: 0.96 });
  }
}
function sandPuff(pos, n = 10, big = 1) {
  for (let i = 0; i < n; i++) { const a = rnd() * 6.28, sp = (1 + rnd() * 3) * big;
    spawn(T.puff, pos.clone().add(new THREE.Vector3((rnd() - 0.5) * 0.6, rnd() * 0.3, (rnd() - 0.5) * 0.6)), { life: 0.7 + rnd() * 0.6, s0: 0.4 * big, s1: (1.3 + rnd() * 1.4) * big, a: 0.6,
      v: new THREE.Vector3(Math.cos(a) * sp, 0.8 + rnd() * 1.5, Math.sin(a) * sp * 0.5), g: -0.6, color: new THREE.Color(1, 0.9, 0.78), drag: 0.93 }); }
}

/* ---------------- sound: a little synth (no files) ---------------- */
const AU = (() => {
  let ctx = null, wind = null, windGain = null, master = null;
  const on = () => { if (ctx) return; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    AU.noise = buf; wind = ctx.createBufferSource(); wind.buffer = buf; wind.loop = true; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = 0.7;
    windGain = ctx.createGain(); windGain.gain.value = 0; wind.connect(bp).connect(windGain).connect(master); wind.start(); } catch (e) { ctx = null; } };
  const tone = (f, t0, dur, type = 'sine', vol = 0.2) => { if (!ctx) return; const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; const t = ctx.currentTime + t0;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05); };
  const noise = (dur, f, vol) => { if (!ctx) return; const s = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = AU.noise; lp.type = 'lowpass'; lp.frequency.value = f;
    const t = ctx.currentTime; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(lp).connect(g).connect(master); s.start(t); s.stop(t + dur); };
  return { on,
    chime: (n = 0) => { [0, 4, 7, 12, 16].forEach((s, i) => tone(523.25 * Math.pow(2, (s + n) / 12), i * 0.06, 0.9, 'sine', 0.16)); tone(1046.5, 0, 1.2, 'triangle', 0.05); },
    orb: (k) => tone(880 * Math.pow(2, (k % 8) / 12), 0, 0.25, 'sine', 0.12),
    thud: () => { noise(0.35, 400, 0.6); if (ctx) { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.3); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35); o.connect(g).connect(master); o.start(t); o.stop(t + 0.4); } },
    whoosh: () => noise(0.18, 1800, 0.12), jump: () => tone(392, 0, 0.18, 'triangle', 0.1),
    fanfare: () => { [0, 4, 7, 12, 7, 12, 16, 19].forEach((s, i) => tone(392 * Math.pow(2, s / 12), i * 0.11, 0.7, 'triangle', 0.13)); },
    wind: (v) => { if (windGain) windGain.gain.setTargetAtTime(v, ctx.currentTime, 0.3); } };
})();

/* ---------------- loading ---------------- */
async function load() {
  const ff = new FontFace('Frank Ruhl Libre', `url(${ART.font})`, { weight: '700' }); try { await ff.load(); document.fonts.add(ff); } catch (e) { /* serif fallback */ }
  const [run, moves, propsC, plaques, fx, dust, sky, far, mid, dunes, pathI] = await Promise.all([joined('dash-run-ari'), joined('dash-moves-ari'), joined('dash-props-oasis'), joined('dash-plaques'),
    joined('dash-fx'), joined('dash-run-dust'), joined('dash-w1-sky'), joined('dash-w1-far'), joined('dash-w1-mid'), joined('dash-w1-dunes'), joined('dash-path', 1)]);
  T.plaqueStone = plaques; T.plaquesAll = plaques;
  const mk = (c, srgb = true) => tex(c, srgb);
  T.run = mk(run); T.run.repeat.set(1 / 10, 1);
  T.moves = mk(moves); T.moves.repeat.set(1 / 6, 1);
  PROP_KINDS.forEach((k) => { const c = crop(propsC, k.b); k.tex = mk(c); k.aspect = c.width / c.height; });
  const cell = (c, i, n = 4) => { const s = c.width / n; const o = cv(s, c.height); o.getContext('2d').drawImage(c, i * s, 0, s, c.height, 0, 0, s, c.height); return mk(o); };
  T.fx = { burst: cell(fx, 0), spark: cell(fx, 1), ring: cell(fx, 2), orb: cell(fx, 3), streak: cell(dust, 0), swirl: cell(dust, 1), flare: cell(dust, 2), halo: cell(dust, 3) };
  // a single soft spark (the sparkles cell has several; make one in code for particles)
  { const c = cv(64, 64), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.25, 'rgba(255,210,120,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    x.globalCompositeOperation = 'lighter'; x.fillStyle = 'rgba(255,230,160,.8)'; x.fillRect(30, 4, 4, 56); x.fillRect(4, 30, 56, 4); T.fx.spark = mk(c); }
  { const c = cv(128, 128), x = c.getContext('2d'); let g = x.createRadialGradient(52, 46, 4, 64, 64, 60); g.addColorStop(0, '#fffdf0'); g.addColorStop(0.25, '#ffe58a'); g.addColorStop(0.7, '#f0a020'); g.addColorStop(0.95, '#b8640a'); g.addColorStop(1, 'rgba(160,80,0,0)');
    x.fillStyle = g; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(48, 40, 16, 10, -0.6, 0, 7); x.fill(); T.ball = mk(c); }
  { const c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(225,180,120,.9)'); g.addColorStop(0.5, 'rgba(210,160,100,.45)'); g.addColorStop(1, 'rgba(200,150,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); T.puff = mk(c); }
  { const c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(0.6, 'rgba(0,0,0,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); T.blob = mk(c, false); }
  { const c = cv(64, 256), x = c.getContext('2d'), g = x.createLinearGradient(0, 256, 0, 0); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256);
    const s = x.createLinearGradient(0, 0, 64, 0); s.addColorStop(0, 'rgba(0,0,0,1)'); s.addColorStop(0.3, 'rgba(0,0,0,0)'); s.addColorStop(0.7, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = s; x.fillRect(0, 0, 64, 256);
    T.shaftTex = mk(c); T.beamTex = T.shaftTex; }
  // materials
  const sand = mk(sandCanvas()); sand.wrapS = sand.wrapT = THREE.RepeatWrapping;
  T.groundMat = new THREE.MeshLambertMaterial({ map: sand, vertexColors: true });
  const ss = mk(sandstoneCanvas(false)), sb = mk(sandstoneCanvas(true), false); ss.wrapS = ss.wrapT = sb.wrapS = sb.wrapT = THREE.RepeatWrapping;
  T.wallMat = new THREE.MeshStandardMaterial({ map: ss, bumpMap: sb, bumpScale: 2.5, roughness: 0.92, color: 0xffe6c8 });
  T.woodMat = new THREE.MeshStandardMaterial({ color: 0x7a4a22, roughness: 0.8 });
  const pathT = mk(pathI); pathT.wrapT = THREE.RepeatWrapping;
  const am = cv(256, 4), ax = am.getContext('2d'), ag = ax.createLinearGradient(0, 0, 256, 0); ag.addColorStop(0, '#000'); ag.addColorStop(0.08, '#fff'); ag.addColorStop(0.92, '#fff'); ag.addColorStop(1, '#000'); ax.fillStyle = ag; ax.fillRect(0, 0, 256, 4);
  const alphaT = mk(am, false);
  const PW = (LANE * 2) / 0.67, PL = 320;
  pathMesh = new THREE.Mesh(new THREE.PlaneGeometry(PW, PL, 1, 1).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: pathT, alphaMap: alphaT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, color: 0xfff0e0 }));
  pathT.repeat.set(1, PL / PW); pathMesh.receiveShadow = true; pathMesh.renderOrder = -1; pathMesh.position.y = 0.01; pathMesh.tileLen = PW; scene.add(pathMesh);
  // backdrop bands (they travel with the camera, like a painted horizon)
  const skyT = mk(sky), farT = mk(far), midT = mk(mid), duneT = mk(dunes);
  const az = Math.atan2(SUN_DIR.x, -SUN_DIR.z), L = 2.9;
  band(skyT, 560, az - 0.47 * L, az + 0.53 * L, -36, 560 * L / 2, 1, { plain: true, order: -20 });
  band(farT, 470, -1.9, 1.9, -24, 150, 2, { haze: 0.42, bottom: 0.45, tint: 0xffe0d0, order: -19 });
  band(duneT, 380, -1.9, 1.9, -22, 95, 3, { haze: 0.18, bottom: 0.3, order: -18 });
  T.oasis = band(midT, 300, 0.05, 0.85, -12, 60, 1, { haze: 0.28, bottom: 0.32, order: -17 });
  // sun: a flare that the bloom turns into real glare
  sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.fx.orb, color: new THREE.Color(2.6, 1.9, 1.1), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  sunFlare = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.fx.flare, color: new THREE.Color(1.6, 1.2, 0.8), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  sunGlow.renderOrder = sunFlare.renderOrder = -15; scene.add(sunGlow, sunFlare);
  // ground
  for (let i = 0; i < CH_N; i++) { const m = makeChunk(); fillChunk(m, 20 - i * CH_LEN); chunks.push(m); }
  // props
  for (let i = 0; i < 70; i++) { const k = PROP_KINDS[0], m = billboard(k.tex, 1, 1); placeProp(m, 10 - i * 3.6 - rnd() * 3); props.push(m); }
  // the boy and his shadows
  boy = billboard(T.run, BOY_H * 301 / 293, 148 / 301, { color: 0xffffff }); boy.material.alphaTest = 0.4; boy.material.fog = false;
  boyShadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: T.blob, transparent: true, depthWrite: false, color: 0x2a1405, opacity: 0.85 }));
  boyShadow.renderOrder = 0; scene.add(boyShadow);
  // walls
  for (let i = 0; i < N_WALLS; i++) G.walls.push({ i, z: FIRST_WALL - i * WALL_GAP, built: null });
  ensureWalls(); layOrbsAndRocks();
}
function ensureWalls() { G.walls.forEach((w) => { if (!w.built && w.z > P.z - 230 && !w.gone) w.built = buildWall(w.i, w.z); if (w.built && w.z > P.z + 30) { scene.remove(w.built.grp); w.built = null; w.gone = true; } }); }

/* light orbs over the path, and a few rocks to hop (with orbs arcing over them) */
function orb(x, y, z) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.ball, color: new THREE.Color(1.25, 1.15, 1.0), transparent: true, depthWrite: false, fog: false }));
  s.scale.set(0.8, 0.8, 1); s.position.set(x, y, z); s.renderOrder = 2; scene.add(s);
  const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.fx.orb, color: new THREE.Color(1.8, 1.3, 0.6), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
  h.scale.set(3.2, 3.2, 1); h.renderOrder = 1; s.add(h); orbs.push({ s, x, y, z, got: false, ph: rnd() * 6 }); }
function layOrbsAndRocks() {
  for (let w = 0; w <= N_WALLS; w++) {
    const z0 = (w === 0 ? -14 : FIRST_WALL - (w - 1) * WALL_GAP - 10), span = w === 0 ? FIRST_WALL + 14 + 18 : -WALL_GAP + 30;
    const lane = (w * 2) % 3, z1 = z0 + span * 0.15;
    for (let k = 0; k < 6; k++) orb(LANES[lane], 1.25, z1 - k * 2.6);
    if (w > 0 && w < N_WALLS) { // a rock in another lane, with an arc of orbs over it
      const rl = (lane + 1) % 3, rz = z0 + span * 0.6, kind = PROP_KINDS[3], r = billboard(kind.tex, 1.0, kind.aspect); r.position.set(LANES[rl], 0, rz); rocks.push({ m: r, lane: rl, z: rz, hit: false });
      for (let k = -2; k <= 2; k++) orb(LANES[rl], 1.3 + (1 - (k * k) / 5) * 1.7, rz + k * 2.2);
    }
  }
}

/* ---------------- camp at the end ---------------- */
function buildCamp(z) {
  campBuilt = true; const put = (ki, x, zz, h, flip) => { const k = PROP_KINDS[ki], m = billboard(k.tex, h, k.aspect); m.position.set(x, H(x, zz) - 0.1, zz); if (flip) m.scale.x *= -1; props.push(m); m.camp = true; };
  put(2, -7.5, z - 6, 3.4); put(2, 8, z - 9, 3.0, 1); put(2, -11, z - 16, 3.2, 1); put(2, 12.5, z - 20, 3.6);
  put(0, -5.4, z - 2, 7.5); put(0, 5.8, z - 4, 7.0, 1); put(1, -9, z - 11, 4.2); put(0, 10, z - 14, 8); put(0, -4.8, z - 24, 6.6, 1); put(1, 5.5, z - 26, 4);
  put(5, -4.6, z - 1, 1.2); put(5, 4.8, z + 1, 1.1, 1); put(4, -3.8, z - 5, 0.8);
  // a ring of lanterns of light along the path into camp
  for (let k = 0; k < 8; k++) { const zz = z + 10 - k * 4; [-4.6, 4.6].forEach((x) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.fx.orb, color: new THREE.Color(2.2, 1.5, 0.7), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); s.position.set(x, 1.6, zz); s.scale.set(2, 2, 1); scene.add(s); }); }
}

/* ---------------- input ---------------- */
const input = { left: 0, right: 0, jump: 0 };
addEventListener('keydown', (e) => {
  if (G.phase === 'title' || G.phase === 'end') { if (['Space', 'Enter', 'ArrowUp'].includes(e.code)) start(); return; }
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = 1; else if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = 1; else if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) input.jump = 1; else return;
  e.preventDefault();
});
let touch0 = null;
addEventListener('pointerdown', (e) => { touch0 = { x: e.clientX, y: e.clientY, t: performance.now() }; AU.on(); });
addEventListener('pointerup', (e) => {
  if (!touch0) return; const dx = e.clientX - touch0.x, dy = e.clientY - touch0.y; touch0 = null;
  if (G.phase !== 'run') { if (e.target.closest && e.target.closest('button')) return; return; }
  if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) input.left = 1; else input.right = 1; } else input.jump = 1;
});
document.getElementById('go').addEventListener('click', (e) => { e.stopPropagation(); start(); });
document.getElementById('again').addEventListener('click', (e) => { e.stopPropagation(); location.reload(); });

function start() { if (G.phase === 'end') { location.reload(); return; } AU.on(); G.phase = 'run'; P.speed = 4; document.body.classList.add('playing'); ev('start'); }

/* ---------------- game update ---------------- */
function curWall() { return G.walls.find((w) => w.built && !w.built.cleared && w.z < P.z + 1); }
function laneOf(x) { return x < -LANE / 2 ? 0 : x > LANE / 2 ? 2 : 1; }
function autopilot() {
  if (!AUTO || G.phase !== 'run' || P.fall > 0) return;
  const w = curWall(); let want = null;
  if (w && w.z > P.z - 34) { const plan = AUTO[w.i] || 'R', wb = w.built;
    if (plan === 'W' && !w.triedWrong) want = (wb.right + 1) % 3; else want = wb.right; }
  else { const o = orbs.find((q) => !q.got && q.z < P.z - 3 && q.z > P.z - 26); if (o) want = laneOf(o.x); }
  const r = rocks.find((q) => !q.hit && q.z < P.z - 1 && q.z > P.z - 6 && q.lane === P.lane); if (r && !P.air && r.z > P.z - 4.2) input.jump = 1;
  if (want != null && P.lock < 0) { if (want < P.lane) input.left = 1; else if (want > P.lane) input.right = 1; }
}
function update(dt) {
  G.t += dt; const t = G.t;
  autopilot();
  if (G.phase === 'run') {
    // lanes
    if (P.fall <= 0 && P.lock < 0) {
      if (input.left && P.lane > 0) { P.lane--; AU.whoosh(); }
      if (input.right && P.lane < 2) { P.lane++; AU.whoosh(); }
    }
    if (input.jump && !P.air && P.fall <= 0) { P.vy = 9.2; P.air = true; P.takeoff = 0.1; AU.jump(); sandPuff(new THREE.Vector3(P.x, 0.1, P.z), 5, 0.6); }
    // speed: gently faster through the run; the storm drives him on
    const want = P.fall > 0 ? 0 : P.base + Math.min(3.5, G.rights * 0.45);
    P.speed = lerp(P.speed, want, 1 - Math.exp(-dt * (P.speed < want ? 1.2 : 6)));
    if (P.knock > 0) { P.z += P.knock * dt; P.knock = Math.max(0, P.knock - dt * 14); }
    P.z -= P.speed * dt;
    const tx = LANES[P.lane], dx = tx - P.x; P.x += dx * (1 - Math.exp(-dt * 11)); P.lean = clamp(dx / LANE, -1, 1);
    if (P.air) { P.y += P.vy * dt; P.vy -= 24 * dt; if (P.y <= 0) { P.y = 0; P.air = false; P.land = 0.12; sandPuff(new THREE.Vector3(P.x, 0.1, P.z), 6, 0.7); } }
    P.land = Math.max(0, P.land - dt); P.takeoff = Math.max(0, (P.takeoff || 0) - dt);
    if (P.fall > 0) { P.fall -= dt; if (P.fall <= 0) { const w = P.fallWall; if (w) { const d = w.doors[w.tried]; d.target = 0; d.shut = true; } P.lock = -1; ev('getup'); } }
    P.stumble = Math.max(0, P.stumble - dt);
    // walls
    const w = curWall();
    if (w) {
      const wb = w.built, front = w.z + WT / 2, dist = P.z - front;
      if (!wb.shown && dist < 70) { wb.shown = true; showPrompt(wb.name); ev('wall-near-' + w.i); }
      if (wb.shown && !wb.hidPill && dist < 16) { wb.hidPill = true; hidePrompt(); }   // close up, the big sign on the wall says it
      if (P.lock < 0 && dist < Math.max(3.2, P.speed * 0.42) && P.fall <= 0) {
        const lane = laneOf(P.x), d = wb.doors[lane]; P.lock = lane; P.lane = lane;
        if (d.right) { d.target = 1.75; wb.cleared = true; onRight(w, d); }
        else if (d.shut) { onBump(w, d, true); P.bumpT = 0.75; }
        else { d.target = 1.2; onWrong(w, d); w.triedWrong = true; }
      }
      if (!wb.cleared && P.z < front + 0.55) { P.z = front + 0.55; }
    }
    if (P.lock >= 0) { const lw = G.walls.find((q) => q.built && Math.abs(q.z - P.z) < 14); if (!lw || P.z < lw.z - WT) P.lock = -1; }
    // orbs
    for (const o of orbs) { if (o.got) continue; if (Math.abs(o.z - P.z) < 0.9 && Math.abs(o.x - P.x) < 1.0 && Math.abs(o.y - (P.y + 1.1)) < 1.1) { o.got = true; o.s.visible = false; G.orbs++; G.orbRun = (G.orbRun || 0) + 1; AU.orb(G.orbRun);
      spawn(T.fx.burst, o.s.position, { add: 1, life: 0.3, s0: 0.5, s1: 1.5, color: new THREE.Color(1.1, 0.85, 0.5) }); for (let i = 0; i < 6; i++) spawn(T.fx.spark, o.s.position, { add: 1, life: 0.5, s0: 0.25, s1: 0.05, v: new THREE.Vector3((rnd() - 0.5) * 5, rnd() * 4, (rnd() - 0.5) * 3), color: new THREE.Color(2.4, 1.9, 1) }); hud(); } }
    // rocks
    for (const r of rocks) { if (r.hit) continue; if (Math.abs(r.z - P.z) < 0.5 && Math.abs(r.m.position.x - P.x) < 1.0) { r.hit = true; if (P.y < 0.55) { P.stumble = 0.5; P.speed *= 0.45; G.shake = 0.35; sandPuff(new THREE.Vector3(P.x, 0.3, P.z), 10); AU.thud(); G.storm = Math.min(1, G.storm + 0.08); ev('rock-hit'); } else ev('rock-jump'); } }
    // the storm creeps up; right doors push it back
    G.storm = clamp(G.storm + dt * 0.012, 0, 1);
    // camp
    const last = G.walls[N_WALLS - 1];
    if (!campBuilt && P.z < last.z + 40) buildCamp(last.z - 70);
    if (last.cleared && P.z < last.z - 62) endRun();
  } else if (G.phase === 'end') {
    G.endT += dt; if (G.endT > 2.2) document.body.classList.add('ended'); P.speed = lerp(P.speed, 0, 1 - Math.exp(-dt * 2.5)); P.z -= P.speed * dt; P.x += (0 - P.x) * (1 - Math.exp(-dt * 3));
    G.storm = Math.max(0, G.storm - dt * 0.6); G.gold = Math.max(0, G.gold - dt * 0.5);
    if (G.endT > 0.6 && G.endT < 7 && rnd() < dt * 22) spawn(T.fx.spark, new THREE.Vector3(P.x + (rnd() - 0.5) * 12, 6 + rnd() * 3, P.z - 3 - rnd() * 8), { add: 1, life: 2.4, s0: 0.6, s1: 0.2, v: new THREE.Vector3(0, -1.5, 0), color: new THREE.Color(2.6, 2.0, 1.0) });
  } else { P.z -= 0; }
  input.left = input.right = input.jump = 0;
  G.gold = Math.max(0, G.gold - dt * 1.2); G.shake = Math.max(0, G.shake - dt);
  doorsTick(dt); partsTick(dt); recycle();
  AU.wind(G.phase === 'run' ? G.storm * G.storm * 0.35 : 0);
}
function onRight(w, d) {
  G.streak++; G.best = Math.max(G.best, G.streak); G.rights++; G.storm = Math.max(0, G.storm - 0.22); G.gold = 0.12;
  w.cleared = true; w.built.passX = LANES[d.lane]; const pos = new THREE.Vector3(LANES[d.lane], 1.6, w.z + WT / 2 + 0.3); goldBurst(pos, G.streak >= 5 ? 1.25 : 1); AU.chime(Math.min(G.streak, 5) * 2);
  doorLight.position.set(LANES[d.lane], 2.0, w.z + WT / 2 + 1.2); doorLight.intensity = 14;
  if (G.streak === 5 || G.streak === 8) { G.slowT = 1.3; ev('slowmo'); }
  if (G.streak >= 3) ev('streak-' + G.streak);
  ev('right-' + w.i); hidePrompt(); hud(); praise(G.streak);
}
function onWrong(w, d) {
  G.streak = 0; G.wrongs++; G.storm = Math.min(1, G.storm + 0.3); hud();
  setTimeout(() => {}, 0);
  P.wrongPending = { w: w.built, d }; P.wrongT = 0.18; ev('wrong-' + w.i);
}
function onBump(w, d, soft) { P.fall = soft ? 0.7 : 1.15; P.fallWall = null; P.knock = soft ? 8 : 9; G.shake = 0.45; AU.thud(); sandPuff(new THREE.Vector3(P.x, 0.4, w.z + WT / 2 + 0.6), 12); d.thud = 0.4; G.storm = Math.min(1, G.storm + 0.05); ev('bump-' + w.i); }
function doorsTick(dt) {
  if (P.wrongPending) { P.wrongT -= dt; if (P.wrongT <= 0) { const { w, d } = P.wrongPending; P.wrongPending = null; w.tried = d.lane; P.fall = 1.5; P.fallWall = w; P.knock = 12; P.speed = 0; P.hitGround = false; G.shake = 0.6; AU.thud();
    sandPuff(new THREE.Vector3(LANES[d.lane], 0.5, w.z + WT / 2 + 0.6), 18, 1.2); } }
  doorLight.intensity *= Math.exp(-dt * 1.2);
  G.walls.forEach((wl) => { const w = wl.built; if (!w) return; w.doors.forEach((d) => {
    d.open += (d.target - d.open) * (1 - Math.exp(-dt * (d.target < d.open ? 7 : 3.6)));
    d.hinge.rotation.y = d.open;
    if (d.thud > 0) { d.thud -= dt; d.hinge.position.x = LANES[d.lane] - DW / 2 + Math.sin(G.t * 70) * 0.05 * d.thud; }
    if (d.shut && !d.dim) { d.dim = true; d.faceMat.color.set(0x8a7462); }
    if (d.right && d.inside && P.z < w.z + WT / 2) d.inside.material.opacity = Math.max(0, d.inside.material.opacity - dt * 4);
    if (d.right && d.shaft) { const k = clamp(d.open / 1.6, 0, 1); d.shaft.material.opacity = k * 0.6; d.beam.material.opacity = k * 0.55 * (0.85 + 0.15 * Math.sin(G.t * 9)); }
  }); });
}
function partsTick(dt) { for (const p of parts) { if (!p.alive) continue; p.life -= dt; if (p.life <= 0) { p.alive = false; p.s.visible = false; continue; }
  const k = 1 - p.life / p.max; p.v.multiplyScalar(Math.pow(p.drag, dt * 60)); p.v.y += p.g * dt; p.s.position.addScaledVector(p.v, dt);
  const sc = lerp(p.s0, p.s1, 1 - Math.pow(1 - k, 2)); p.s.scale.set(sc, sc, 1); p.s.material.opacity = p.a * (k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85) * smooth(1.5, 4.5, p.s.position.distanceTo(camera.position)); p.s.material.rotation += p.spin * dt; } }
function recycle() {
  chunks.forEach((m) => { if (m.z0 - CH_LEN > P.z + 25) { const minZ = Math.min(...chunks.map((c) => c.z0)); fillChunk(m, minZ - CH_LEN); } });
  props.forEach((m) => { if (!m.camp && m.position.z > P.z + 14) { placeProp(m, P.z - 200 - rnd() * 30); if (campBuilt && m.position.z < G.walls[N_WALLS - 1].z - 80) m.visible = false; } });
  pathMesh.position.z = Math.floor(P.z / pathMesh.tileLen) * pathMesh.tileLen - 120;
  ensureWalls();
}
function endRun() { G.phase = 'end'; G.endT = 0; G.gold = 0.9; AU.fanfare(); goldBurst(new THREE.Vector3(P.x, 2, P.z - 3), 2.2); ev('end');
  document.getElementById('endOrbs').textContent = G.orbs; document.body.classList.add('over'); hidePrompt(); }

/* test hook: jump ahead to just before wall i (screenshots in a slow headless browser) */
function warp(i, d = 30) {
  G.walls.forEach((w) => { if (w.i < i) { if (w.built) scene.remove(w.built.grp); w.built = null; w.gone = true; } });
  P.z = G.walls[i].z + d; P.lock = -1; P.fall = 0; P.speed = P.base; G.rights = i; camPos.set(P.x, 3.5, P.z + 7.6);
  props.forEach((m, k) => { if (!m.camp) placeProp(m, P.z + 10 - k * 3.6 - rnd() * 3); }); recycle(); ensureWalls();
}
/* ---------------- HUD ---------------- */
const $ = (id) => document.getElementById(id);
function hud() { $('orbN').textContent = G.orbs; $('streak').textContent = G.streak >= 2 ? G.streak + ' in a row!' : ''; $('streak').classList.toggle('on', G.streak >= 2); }
function showPrompt(name) { $('findName').textContent = name; $('find').classList.add('on'); }
function hidePrompt() { $('find').classList.remove('on'); }
function praise(n) { const words = ['', 'Yes!', 'Great!', 'On fire!', 'Amazing!', 'Unstoppable!']; const el = $('praise'); el.textContent = words[Math.min(n, 5)] || 'Unstoppable!'; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }

/* ---------------- draw: the boy, the camera, the light ---------------- */
const camPos = new THREE.Vector3(0, 3.6, 8), camLook = new THREE.Vector3(), tmp = new THREE.Vector3();
function draw(dt, rdt) {
  const t = G.t;
  // boy frame
  let map = T.run, frame = 0, aspect = 148 / 301, rot = 0, sy = 1, sx = 1, fallY = 0;
  if (G.phase === 'end' && G.endT > 0.5) { map = T.moves; frame = 5; aspect = 203 / 301; sy = 1 + Math.abs(Math.sin(G.endT * 6)) * 0.03; }
  else if (P.fall > 0 && P.fallWall) {   // knocked back: flies, tips over onto the sand, lies there a moment, gets up
    const tf = 1.5 - P.fall; map = T.moves; aspect = 203 / 301; frame = tf < 0.42 ? 3 : 4;
    rot = tf < 0.42 ? smooth(0, 0.42, tf) * 1.3 : tf < 1.05 ? 1.3 : 1.3 * (1 - smooth(1.05, 1.4, tf)); fallY = tf < 0.42 ? Math.sin(Math.PI * tf / 0.42) * 0.75 : 0;
    if (tf >= 0.42 && !P.hitGround) { P.hitGround = true; G.shake = 0.35; sandPuff(new THREE.Vector3(P.x - 0.6, 0.15, P.z), 14, 1); AU.thud(); } }
  else if (P.fall > 0) { map = T.moves; frame = 4; aspect = 203 / 301; rot = 0.35 * Math.sin(Math.PI * clamp(P.fall / 0.7, 0, 1)); sy = 0.95; }
  else if (P.air) { map = T.moves; frame = P.takeoff > 0 ? 2 : 3; aspect = 203 / 301; }
  else if (P.land > 0) { map = T.moves; frame = 4; aspect = 203 / 301; sy = 0.94; sx = 1.04; }
  else if (Math.abs(P.lean) > 0.28) { map = T.moves; frame = P.lean < 0 ? 0 : 1; aspect = 203 / 301; }
  else if (G.phase === 'title') { frame = 0; }
  else { frame = Math.floor((P.distRun = (P.distRun || 0) + P.speed * dt) / 0.55) % 10; if (P.stumble > 0) rot = Math.sin(P.stumble * 20) * 0.15; }
  if (boy.material.map !== map) { boy.material.map = map; boy.customDepthMaterial.map = map; }
  map.offset.x = frame / (map === T.run ? 10 : 6);
  const bh = BOY_H * 301 / 293; boy.scale.set(bh * aspect * sx, bh * sy, 1);
  boy.position.set(P.x, P.y + fallY + (G.phase === 'run' && !P.air && P.fall <= 0 ? Math.abs(Math.sin(t * 15)) * 0.04 : 0), P.z);
  boy.rotation.set(0, 0, 0); boy.rotation.y = Math.atan2(camera.position.x - P.x, camera.position.z - P.z) * 0.6; boy.rotateZ(rot);
  boyShadow.position.set(P.x, 0.03, P.z); const ss = 1.0 - P.y * 0.25; boyShadow.scale.set(1.1 * ss, 1, 0.6 * ss); boyShadow.material.opacity = 0.75 * (1 - P.y * 0.3);
  // billboards face the camera
  props.forEach(faceCam); rocks.forEach((r) => faceCam(r.m));
  orbs.forEach((o) => { if (o.got) return; o.s.position.y = o.y + Math.sin(t * 3 + o.ph) * 0.12; const k = 0.8 + Math.sin(t * 6 + o.ph) * 0.04; o.s.scale.set(k, k, 1); });
  // camera: behind and above; leans into lane changes; swoops low on a streak; shakes on a bang
  const swoopWant = G.phase === 'run' && G.streak >= 3 ? 1 : 0; G.swoop = lerp(G.swoop, swoopWant, 1 - Math.exp(-rdt * 1.6));
  let want;
  if (G.phase === 'end') { const k = smooth(0, 3, G.endT); want = tmp.set(P.x + lerp(0, 2.2, k), lerp(3.4, 1.7, k), P.z + lerp(7.5, 5.2, k)); camLook.set(P.x - k * 0.4, lerp(1.3, 1.6, k), P.z - 10); }
  else if (G.phase === 'title') { want = tmp.set(1.6, 2.6, P.z + 6.5); camLook.set(-0.6, 1.5, P.z - 12); }
  else { want = tmp.set(P.x * 0.82 + P.lean * -0.25, lerp(3.5, 1.85, G.swoop) + P.y * 0.25, P.z + lerp(7.6, 5.6, G.swoop)); camLook.set(P.x * 0.9, lerp(1.25, 1.55, G.swoop) + P.y * 0.3, P.z - 10); }
  // through a doorway the camera ducks low and lines up with him, so it never clips the wall
  let dip = 0, dipX = P.x; G.walls.forEach((w) => { if (w.built && w.built.passX != null) { const k = 1 - smooth(2.2, 6, Math.abs(want.z - w.z)); if (k > dip) { dip = k; dipX = w.built.passX; } } });
  if (dip > 0) { want.y = lerp(want.y, 2.25, dip); want.x = lerp(want.x, dipX, dip); }
  camPos.lerp(want, 1 - Math.exp(-rdt * (G.phase === 'end' ? 2 : 7)));
  G.dip = dip;
  if (dip > 0.5) { camPos.x = lerp(camPos.x, dipX, dip); camPos.y = Math.min(camPos.y, lerp(3.4, 2.5, dip)); }
  camera.position.copy(camPos);
  if (G.shake > 0) camera.position.add(new THREE.Vector3((rnd() - 0.5), (rnd() - 0.5), 0).multiplyScalar(G.shake * 0.5));
  camera.lookAt(camLook);
  G.camRoll = lerp(G.camRoll, -P.lean * 0.06, 1 - Math.exp(-rdt * 6)); camera.rotateZ(G.camRoll);
  const baseFov = Math.max(52, 2 * Math.atan(0.7 / camera.aspect) * 180 / Math.PI); const fovW = baseFov + G.swoop * 8 + (G.slowT > 0 ? -6 : 0) + Math.min(5, (P.speed - 13) * 0.6); camera.fov = lerp(camera.fov, fovW, 1 - Math.exp(-rdt * 3)); camera.updateProjectionMatrix();
  // the backdrop rides with the camera
  layers.forEach((m) => { m.position.set(camera.position.x * 0.97, 0, camera.position.z); });
  // sun, shadows
  const sp = camera.position.clone().addScaledVector(SUN_DIR, 520); sunGlow.position.copy(sp); sunGlow.scale.set(150, 150, 1); sunFlare.position.copy(sp); sunFlare.scale.set(260, 260, 1);
  sunFlare.material.rotation = Math.sin(t * 0.3) * 0.05;
  sun.target.position.set(P.x, 0, P.z - 18); sun.position.copy(sun.target.position).addScaledVector(LIGHT_DIR, 80);
  // post
  const sc = sp.clone().project(camera), u = finalPass.uniforms;
  u.uSun.value.set(sc.x * 0.5 + 0.5, sc.y * 0.5 + 0.5, sc.z < 1 ? 1 - (G.dip || 0) * 0.9 : 0); u.uTime.value = t; u.uStorm.value = G.phase === 'title' ? 0.0 : smooth(0.1, 0.9, G.storm);
  u.uGold.value = G.gold * 0.3 + (G.slowT > 0 ? 0.02 : 0); u.uFocus.value = 0.40;
  bloom.strength = 0.55 + G.gold * 0.8 + (G.slowT > 0 ? 0.15 : 0) + (G.phase === 'end' ? 0.3 : 0);
}

/* ---------------- loop ---------------- */
let last = performance.now(), fpsAcc = 0, fpsN = 0, lowT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  let rdt = Math.min(0.05, (now - last) / 1000); last = now; if (TEST) rdt = 1 / 60;
  fpsAcc += rdt; fpsN++; if (fpsAcc > 1) { G.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; if (!TEST && G.fps < 40 && renderScale > 0.7) { if (++lowT > 2) { lowT = 0; renderScale = Math.max(0.7, renderScale - 0.15); resize(); } } else lowT = 0; }
  if (G.slowT > 0) { G.slowT -= rdt; G.timeScale = lerp(G.timeScale, 0.25, 1 - Math.exp(-rdt * 10)); } else G.timeScale = lerp(G.timeScale, 1, 1 - Math.exp(-rdt * 4));
  const dt = rdt * G.timeScale;
  const n = TEST ? (window.__hd.steps || 1) : 1; for (let k = 0; k < n; k++) update(dt); draw(dt * n, rdt * n);
  composer.render(rdt);
}
function resize() {
  renderer.setPixelRatio(renderScale); renderer.setSize(innerWidth, innerHeight); composer.setPixelRatio(renderScale); composer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); finalPass.uniforms.uRes.value.set(innerWidth * renderScale, innerHeight * renderScale);
}
addEventListener('resize', resize);
load().then(() => { resize(); document.body.classList.add('ready'); requestAnimationFrame(frame); if (Q.has('go')) start(); });
