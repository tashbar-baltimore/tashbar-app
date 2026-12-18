// THE 3D WORLD: renderer, light, the HD-2D grade (bloom, depth of field, sun shafts, the storm), the ground, the painted backdrop,
// the props beside the path (instanced painted billboards) and each world's own place (oasis, canyon, rope bridge, tall dunes, springs, camp).
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { joined, crop } from './art.js';

export const LANE = 2.8, LANES = [-LANE, 0, LANE];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
let seed = 12345; export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export function tex(canvas, srgb = true) { const t = new THREE.CanvasTexture(canvas); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

/* ---------------- each world's place ---------------- */
export const THEMES = {
  W1: { name: 'oasis', sky: 'dash-w1-sky', far: 'dash-w1-far', dunes: 'dash-w1-dunes', mid: 'dash-w1-mid', midArc: [0.05, 0.85], props: 'oasis', path: 'dash-path', ground: 'sand',
    fog: 0xf4bd78, fogN: 45, fogF: 260, bg: 0x6f9fe0, sun: 0xffd29a, sunI: 2.6, hemi: [0xa8c8ff, 0xe09a55, 1.25], sunAz: -0.62, sunEl: 0.30, sand: [236, 168, 98], prop: 0xfff2e0, wall: 0xffe6c8, water: 'pool', tint: [1.03, 1.0, 0.95] },
  W2: { name: 'canyon', sky: 'dash-w2-sky', far: 'dash-w2-far', dunes: 'dash-w2-dunes', mid: 'dash-w2-mid', props: 'canyon', path: 'dash-path', ground: 'canyon',
    fog: 0xf2a874, fogN: 40, fogF: 230, bg: 0xf0a060, sun: 0xffc890, sunI: 2.7, hemi: [0xffd0a0, 0xc05a30, 1.15], sunAz: -0.3, sunEl: 0.42, sand: [226, 140, 86], prop: 0xffe8d8, wall: 0xffc8a8, tint: [1.05, 0.98, 0.92] },
  W3: { name: 'bridge', sky: 'dash-w3-sky', far: 'dash-w3-far', mid: 'dash-w3-mid', props: 'bridge', path: 'dash-bridge-path', ground: 'gorge',
    fog: 0xcfe0e8, fogN: 30, fogF: 220, bg: 0x8cc4f0, sun: 0xfff0d0, sunI: 2.4, hemi: [0xbfe0ff, 0x9a8a6a, 1.35], sunAz: -0.5, sunEl: 0.5, sand: [206, 176, 136], prop: 0xf4f8f0, wall: 0xf0e6d8, bridge: 1, tint: [0.98, 1.0, 1.03] },
  W4: { name: 'dunes', sky: 'dash-w4-sky', far: 'dash-w4-far', mid: 'dash-w4-mid', props: 'dunes', path: 'dash-path', ground: 'tall',
    fog: 0xf0a868, fogN: 50, fogF: 280, bg: 0x6a8ad0, sun: 0xffb070, sunI: 2.9, hemi: [0x9ab0f0, 0xe08040, 1.05], sunAz: -0.75, sunEl: 0.16, sand: [238, 160, 88], prop: 0xffe4c8, wall: 0xffd8b0, tint: [1.07, 0.98, 0.9] },
  W5: { name: 'springs', sky: 'dash-w5-sky', far: 'dash-w5-far', mid: 'dash-w5-mid', props: 'springs', path: 'dash-path', ground: 'springs',
    fog: 0xd6e8d0, fogN: 40, fogF: 240, bg: 0x7ab8f0, sun: 0xffe2b0, sunI: 2.5, hemi: [0xb8dcff, 0x88a060, 1.3], sunAz: -0.45, sunEl: 0.38, sand: [222, 182, 120], prop: 0xf8fff0, wall: 0xf4ecd8, water: 'springs', tint: [0.99, 1.02, 1.0] },
  W6: { name: 'camp', sky: 'dash-w6-sky', far: 'dash-w6-far', mid: 'dash-w6-mid', props: 'camp', path: 'dash-path', ground: 'sand',
    fog: 0x8a6488, fogN: 35, fogF: 210, bg: 0x40306a, sun: 0xffa070, sunI: 1.8, hemi: [0x8a80d0, 0x705070, 1.0], sunAz: -0.1, sunEl: 0.08, sand: [196, 146, 128], prop: 0xd8c0c8, wall: 0xe8c8c0, lanterns: 1, tint: [0.98, 0.95, 1.06] },
};

/* ---------------- renderer, light, post ---------------- */
export const V = { q: 2, scale: 1, t: 0 };
export let renderer, scene, camera, composer, bloom, finalPass, sun, hemi, doorLight, lampLight, theme = THEMES.W1, wid = 'W1';
export const T = {};   // shared textures and materials
const FinalShader = {
  uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uStorm: { value: 0 }, uHaze: { value: 0 }, uSun: { value: new THREE.Vector3(0.3, 0.6, 1) }, uFocus: { value: 0.42 },
    uExposure: { value: 1.0 }, uGold: { value: 0 }, uDark: { value: 0 }, uNight: { value: 0 }, uLamp: { value: new THREE.Vector2(0.5, 0.35) }, uDof: { value: 1 }, uTint: { value: new THREE.Vector3(1.03, 1, 0.95) }, uRay: { value: 0.45 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform vec2 uRes, uLamp; uniform float uTime, uStorm, uHaze, uFocus, uExposure, uGold, uDark, uDof, uRay, uNight; uniform vec3 uSun, uTint; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ v += a*noise(p); p = p*2.03 + 7.1; a *= 0.5; } return v; }
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
    vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
    void main(){
      vec2 uv = vUv; vec3 col = texture2D(tDiffuse, uv).rgb;
      float d = uv.y - uFocus; float blur = (smoothstep(0.17, 0.52, d) * 3.2 + smoothstep(0.30, 0.48, -d) * 1.6) * uDof;
      if (blur > 0.05) { vec2 px = blur / uRes; vec3 acc = col; float w = 1.0;
        for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398 + 0.39; vec2 o = vec2(cos(a), sin(a)) * px * (1.0 + mod(float(i),2.0)*0.9); acc += texture2D(tDiffuse, uv + o).rgb; w += 1.0; }
        col = acc / w; }
      if (uSun.z > 0.0) { vec2 sv = (uv - uSun.xy) * vec2(uRes.x/uRes.y, 1.0); float r = length(sv), ang = atan(sv.y, sv.x);
        float rays = fbm(vec2(ang * 5.0, uTime * 0.05)) * fbm(vec2(ang * 11.0 + 3.0, uTime * 0.03));
        col += vec3(1.0, 0.72, 0.38) * rays * exp(-r * 1.6) * smoothstep(0.0, 0.05, r) * uRay * uSun.z; col += vec3(1.0, 0.8, 0.5) * exp(-r * 7.0) * 0.2 * uSun.z; }
      col *= uExposure; col += vec3(1.0, 0.78, 0.35) * uGold;
      col = aces(col * 1.05); float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.12); col *= uTint;
      if (uStorm > 0.01) { vec2 sp = uv * vec2(uRes.x/uRes.y, 1.0);
        float n = fbm(sp * 3.0 + vec2(uTime * 0.9, uTime * 0.35)) * 0.65 + fbm(sp * 7.0 - vec2(uTime * 1.7, -uTime * 0.6)) * 0.35;
        float edge = max(1.0 - uv.y * 2.4, pow(abs(uv.x - 0.5) * 2.0, 2.2) * 0.9 - uv.y * 0.15);
        float body = edge * (0.3 + uStorm * 1.2) + (n - 0.5) * 0.8;
        float m = smoothstep(0.42, 0.56, body) * 0.75 + smoothstep(0.56, 0.9, body) * 0.25;
        float rim = smoothstep(0.38, 0.5, body) * (1.0 - smoothstep(0.5, 0.64, body));
        vec3 sand = mix(vec3(0.30, 0.16, 0.07), vec3(0.80, 0.52, 0.27), smoothstep(0.25, 0.8, n)); sand += vec3(0.55, 0.35, 0.15) * rim;
        float grains = step(0.992, hash(floor(sp * vec2(90.0, 300.0) + vec2(uTime * 160.0, uTime * 25.0)))) * smoothstep(0.1, 0.6, m);
        sand *= 0.75 + fbm(sp * 1.6 + vec2(uTime * 0.5, -uTime * 0.2)) * 0.5;
        col = mix(col, sand, m * 0.96) + vec3(0.5, 0.35, 0.18) * grains; }
      /* RULES 16 suspense: the storm builds on screen as its meter fills (the sky darkens, dust thickens, sand streaks blow across); each right door clears it */
      if (uHaze > 0.01) { float top = smoothstep(0.35, 0.95, uv.y); col = mix(col, col * vec3(0.46, 0.36, 0.30), uHaze * 0.8 * top);
        col = mix(col, vec3(0.62, 0.44, 0.27), uHaze * 0.14);
        vec2 q = uv * vec2(uRes.x / uRes.y, 1.0); float gx = q.x * 9.0 - uTime * 7.0 + hash(vec2(floor(q.y * 200.0), 3.0)) * 9.0;
        float sk = hash(vec2(floor(gx), floor(q.y * 200.0))), taper = sin(fract(gx) * 3.14159);
        float streak = step(0.993 - uHaze * 0.02, sk) * taper * taper * (0.35 + 0.65 * abs(uv.x - 0.5) * 2.0); col += vec3(0.50, 0.37, 0.20) * streak * uHaze * 0.55; }
      if (uNight > 0.001) { vec2 lp = (uv - uLamp) * vec2(uRes.x / uRes.y, 1.0); float pool = 1.0 - smoothstep(0.12, 0.8, length(lp));
        col *= mix(1.0, 0.3 + 0.7 * pool, uNight); col += vec3(0.015, 0.02, 0.05) * uNight * (1.0 - pool); }
      vec2 q = uv - 0.5; col *= 1.0 - dot(q, q) * 0.55; col = mix(col, vec3(0.03, 0.02, 0.02), uDark);
      col = toSRGB(col); col += (hash(uv * uRes + uTime) - 0.5) / 255.0; gl_FragColor = vec4(col, 1.0);
    }`,
};
let rt;
export function initScene(stage) {
  renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  V.scale = Math.min(window.devicePixelRatio || 1, 1.25);
  renderer.setPixelRatio(V.scale); renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);
  scene = new THREE.Scene(); scene.background = new THREE.Color(0x6f9fe0); scene.fog = new THREE.Fog(0xf4bd78, 45, 260);
  camera = new THREE.PerspectiveCamera(52, innerWidth / innerHeight, 0.1, 900);
  sun = new THREE.DirectionalLight(0xffd29a, 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);   // the ONE shadow light
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 40, bottom: -40, near: 1, far: 160 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  hemi = new THREE.HemisphereLight(0xa8c8ff, 0xe09a55, 1.25); scene.add(hemi);
  doorLight = new THREE.PointLight(0xffc860, 0, 18, 1.6); scene.add(doorLight);   // always present (no shader recompiles); lit when a right door opens
  lampLight = new THREE.PointLight(0xffb560, 0, 15, 1.4); scene.add(lampLight);   // his lantern on the night run (no shadow)
  rt = new THREE.WebGLRenderTarget(innerWidth * V.scale, innerHeight * V.scale, { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, rt); composer.setPixelRatio(V.scale);
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.55, 0.55, 0.92); composer.addPass(bloom);
  finalPass = new ShaderPass(FinalShader); composer.addPass(finalPass);
  makeTextures();
}
export function resize() {
  renderer.setPixelRatio(V.scale); renderer.setSize(innerWidth, innerHeight); composer.setPixelRatio(V.scale); composer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); finalPass.uniforms.uRes.value.set(innerWidth * V.scale, innerHeight * V.scale);
}
/* adaptive quality for a cheap Chromebook: 2 everything; 1 no depth blur, smaller shadows; 0 no bloom, plain shadows, lower resolution */
export function setQuality(q) {
  V.q = q; finalPass.uniforms.uDof.value = q >= 2 ? 1 : 0; bloom.enabled = q >= 1;
  const ms = q >= 2 ? 2048 : 1024; if (sun.shadow.mapSize.x !== ms) { sun.shadow.mapSize.set(ms, ms); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  renderer.shadowMap.type = q >= 1 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
}

/* ---------------- real textures (RULES 17): library pictures replace the code-made ones as soon as they are here ---------------- */
function meanRGB(c) { try { const k = cv(1, 1), x = k.getContext('2d'); x.drawImage(c, 0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]]; } catch (e) { return null; } }
export function realTextures() {
  const put = (t, b) => { const j = t && joined(b); if (!j) return null; t.image = j; t.needsUpdate = true; return j; };
  const st = put(T.wallMat.map, 'game-tex-sandstone'); if (st) put(T.wallMat.bumpMap, 'game-tex-sandstone');
  const wd = put(T.woodTex, 'game-tex-planks'); if (wd) { const t = tex(wd); t.wrapS = t.wrapT = THREE.RepeatWrapping; T.darkWood.map = t; T.darkWood.color.set(0x8a5a38); T.darkWood.needsUpdate = true; T.woodMat.color.set(0xe0b890); }
  if (put(T.ripple, 'game-tex-water')) T.waterMat.color.set(0xd8f6ff);
  put(T.rockTex, 'game-tex-canyon');
  const rp = joined('game-tex-rope'); if (rp) { const t = tex(rp); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 60); t.rotation = Math.PI / 2; T.rope.map = t; T.rope.color.set(0xffffff); T.rope.needsUpdate = true; }
  const sd = joined('game-tex-sand'); T.sandPic = sd ? { c: sd, m: meanRGB(sd) } : null;
}
/* a library picture standing in the world (RULES 17): a cut from a picture sheet on a plane, its feet on the ground; null while the picture is not here */
const PICM = {}; let SD = null;   /* the game's data, kept from setWorld */
export function picMesh(pic, box, h, col) { const key = pic + ':' + box.join(','); let t = PICM[key];
  if (!t) { const c = crop(pic, box); if (!c) return null; t = PICM[key] = { t: tex(c), a: c.width / c.height }; }
  const m = billboard(t.t, h, t.a, { color: col || theme.prop }); scene.remove(m); return m; }
/* the rock he jumps on this world's path: the world's own rock picture */
export function rockPick() { if (!SD) return null; const key = theme.props, list = (SD.props[PROP_SETS[key] || key] || []).filter((p) => p.rock); return list[0] || SD.props.oasis.find((p) => p.rock); }
export const PIC = { chest: ['dash-treasure', [43, 74, 438, 382]], lantern: ['dash-treasure', [1161, 29, 231, 455]], jar: ['dash-props-camp', [157, 129, 191, 205]], post: ['dash-props-bridge', [1500, 40, 304, 330]] };
/* the ground: the library sand picture tinted to this world's sand colour (code-made sand only while it has not arrived) */
function groundTex(rgb) { const P = T.sandPic; if (!P || !P.m) return { t: tex(sandCanvas(rgb)), col: null };
  const t = tex(P.c), f = (i) => Math.min(1.6, (rgb[i] || P.m[i]) / Math.max(1, P.m[i])); return { t, col: new THREE.Color(f(0), f(1), f(2)) }; }

/* ---------------- textures made in code ---------------- */
function radial(stops, s = 128) { const c = cv(s, s), x = c.getContext('2d'), g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); stops.forEach((st) => g.addColorStop(st[0], st[1])); x.fillStyle = g; x.fillRect(0, 0, s, s); return c; }
function sandCanvas(rgb) {
  const S = 256, c = cv(S, S), x = c.getContext('2d'), im = x.createImageData(S, S);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const r = Math.sin((i * 0.9 + j * 0.35 + Math.sin(j * 0.11) * 6) * (Math.PI * 2 / S) * 9) * 0.5 + 0.5, nn = Math.abs((Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1);
    const k = 0.9 + r * 0.08 + nn * 0.05, o = (j * S + i) * 4; im.data[o] = rgb[0] * k; im.data[o + 1] = rgb[1] * k; im.data[o + 2] = rgb[2] * k; im.data[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); return c;
}
/* dressed stone: big irregular blocks with soft chisel marks (not bricks); a grey copy is the bump */
function stoneCanvas(bump) {
  const W = 512, c = cv(W, W), x = c.getContext('2d'); seed = 777; x.fillStyle = bump ? '#5a5a5a' : '#c99560'; x.fillRect(0, 0, W, W);
  const rows = [0, 92, 190, 268, 370, 452, 512];
  for (let r = 0; r < rows.length - 1; r++) { let at = -rnd() * 120; const y = rows[r], bh = rows[r + 1] - rows[r];
    while (at < W) { const bw = 110 + rnd() * 140, tone = bump ? 140 + rnd() * 50 : 0;
      const g = x.createLinearGradient(at, y, at + bw * 0.4, y + bh);
      if (bump) { x.fillStyle = `rgb(${tone},${tone},${tone})`; } else { const h = 26 + rnd() * 10, s = 42 + rnd() * 14, l = 56 + rnd() * 12; g.addColorStop(0, `hsl(${h},${s}%,${l + 8}%)`); g.addColorStop(1, `hsl(${h},${s}%,${l - 6}%)`); x.fillStyle = g; }
      const rr = 10; x.beginPath(); x.moveTo(at + 4 + rr, y + 4); x.arcTo(at + bw - 4, y + 4, at + bw - 4, y + bh - 4, rr); x.arcTo(at + bw - 4, y + bh - 4, at + 4, y + bh - 4, rr); x.arcTo(at + 4, y + bh - 4, at + 4, y + 4, rr); x.arcTo(at + 4, y + 4, at + bw - 4, y + 4, rr); x.fill();
      for (let k = 0; k < 26; k++) { x.fillStyle = bump ? `rgba(${rnd() < 0.5 ? 70 : 200},${rnd() < 0.5 ? 70 : 200},128,.22)` : `rgba(${rnd() < 0.5 ? '110,60,25' : '255,232,190'},.16)`; x.beginPath(); x.ellipse(at + 10 + rnd() * (bw - 20), y + 8 + rnd() * (bh - 16), 2 + rnd() * 9, 1 + rnd() * 3, rnd() * 3, 0, 7); x.fill(); }
      if (!bump && rnd() < 0.3) { x.strokeStyle = 'rgba(90,50,20,.25)'; x.lineWidth = 1.5; x.beginPath(); const sx = at + 20 + rnd() * (bw - 40); x.moveTo(sx, y + 6); x.lineTo(sx + (rnd() - 0.5) * 30, y + bh * 0.6); x.stroke(); }
      at += bw; } }
  return c;
}
function woodCanvas() { const c = cv(256, 64), x = c.getContext('2d'); x.fillStyle = '#8a5a2c'; x.fillRect(0, 0, 256, 64);
  for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(${rnd() < 0.5 ? '60,30,10' : '190,130,70'},.35)`; x.lineWidth = 1 + rnd() * 2; x.beginPath(); const y = rnd() * 64; x.moveTo(0, y); x.bezierCurveTo(80, y + (rnd() - 0.5) * 10, 170, y + (rnd() - 0.5) * 10, 256, y); x.stroke(); }
  x.fillStyle = 'rgba(40,20,5,.5)'; [30, 226].forEach((nx) => { x.beginPath(); x.arc(nx, 32, 4, 0, 7); x.fill(); }); return c; }
function rippleCanvas() { const c = cv(256, 256), x = c.getContext('2d'); x.fillStyle = '#4fb4d8'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) { x.strokeStyle = `rgba(255,255,255,${0.12 + rnd() * 0.3})`; x.lineWidth = 1 + rnd() * 2; x.beginPath(); const cx = rnd() * 256, cy = rnd() * 256; x.ellipse(cx, cy, 8 + rnd() * 26, 2 + rnd() * 4, 0, 0, Math.PI); x.stroke(); }
  return c; }
/* falling water: streaks of white over clear blue (it scrolls down) */
function fallCanvas() { const c = cv(128, 512), x = c.getContext('2d'); x.fillStyle = 'rgba(170,220,245,.55)'; x.fillRect(0, 0, 128, 512);
  for (let i = 0; i < 140; i++) { const sx = rnd() * 128, w = 1 + rnd() * 4, y = rnd() * 512, l = 40 + rnd() * 200, g = x.createLinearGradient(0, y, 0, y + l); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, `rgba(255,255,255,${0.35 + rnd() * 0.6})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(sx, y, w, l); x.fillRect(sx, y - 512, w, l); }
  const e = x.createLinearGradient(0, 0, 128, 0); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(0.14, 'rgba(0,0,0,0)'); e.addColorStop(0.86, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = e; x.fillRect(0, 0, 128, 512); return c; }
/* rock grain for the gorge walls (light, so the layer colours show through) */
function rockCanvas() { const c = cv(256, 256), x = c.getContext('2d'); x.fillStyle = '#e8e0d8'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(${rnd() < 0.5 ? '90,60,40' : '255,250,240'},${0.12 + rnd() * 0.2})`; x.lineWidth = 1 + rnd() * 3; x.beginPath(); const y = rnd() * 256; x.moveTo(0, y); x.bezierCurveTo(85, y + (rnd() - 0.5) * 14, 170, y + (rnd() - 0.5) * 14, 256, y + (rnd() - 0.5) * 6); x.stroke(); }
  for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? '70,45,30' : '255,245,230'},${0.1 + rnd() * 0.2})`; x.fillRect(rnd() * 256, rnd() * 256, 1 + rnd() * 3, 1 + rnd() * 2); } return c; }
function makeTextures() {
  T.spark = tex((() => { const c = radial([[0, '#fff'], [0.25, 'rgba(255,210,120,.9)'], [1, 'rgba(0,0,0,0)']], 64), x = c.getContext('2d'); x.globalCompositeOperation = 'lighter'; x.fillStyle = 'rgba(255,230,160,.8)'; x.fillRect(30, 4, 4, 56); x.fillRect(4, 30, 56, 4); return c; })());
  T.glow = tex(radial([[0, 'rgba(255,255,255,1)'], [0.3, 'rgba(255,220,150,.55)'], [1, 'rgba(255,180,80,0)']]));
  T.ring = tex((() => { const c = cv(128, 128), x = c.getContext('2d'); x.strokeStyle = 'rgba(255,240,200,.9)'; x.lineWidth = 6; x.shadowColor = '#ffd27a'; x.shadowBlur = 12; x.beginPath(); x.arc(64, 64, 50, 0, 7); x.stroke(); return c; })());
  T.ball = tex((() => { const c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(52, 46, 4, 64, 64, 60); g.addColorStop(0, '#fffdf0'); g.addColorStop(0.25, '#ffe58a'); g.addColorStop(0.7, '#f0a020'); g.addColorStop(0.95, '#b8640a'); g.addColorStop(1, 'rgba(160,80,0,0)');
    x.fillStyle = g; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(48, 40, 16, 10, -0.6, 0, 7); x.fill(); return c; })());
  T.puff = tex(radial([[0, 'rgba(225,180,120,.9)'], [0.5, 'rgba(210,160,100,.45)'], [1, 'rgba(200,150,90,0)']]));
  T.mist = tex(radial([[0, 'rgba(255,255,255,.75)'], [0.5, 'rgba(240,248,255,.35)'], [1, 'rgba(240,248,255,0)']]));
  T.blob = tex(radial([[0, 'rgba(0,0,0,.55)'], [0.6, 'rgba(0,0,0,.25)'], [1, 'rgba(0,0,0,0)']]), false);
  T.shaft = tex((() => { const c = cv(64, 256), x = c.getContext('2d'), g = x.createLinearGradient(0, 256, 0, 0); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256);
    const s = x.createLinearGradient(0, 0, 64, 0); s.addColorStop(0, 'rgba(0,0,0,1)'); s.addColorStop(0.3, 'rgba(0,0,0,0)'); s.addColorStop(0.7, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = s; x.fillRect(0, 0, 64, 256); return c; })());
  const ss = tex(stoneCanvas(false)), sb = tex(stoneCanvas(true), false); ss.wrapS = ss.wrapT = sb.wrapS = sb.wrapT = THREE.RepeatWrapping;
  T.wallMat = new THREE.MeshStandardMaterial({ map: ss, bumpMap: sb, bumpScale: 3, roughness: 0.9, color: 0xffe6c8 });
  T.gildMat = new THREE.MeshStandardMaterial({ map: ss, bumpMap: sb, bumpScale: 2, roughness: 0.45, metalness: 0.55, color: 0xffd070, emissive: 0x3a2000 });
  const wd = tex(woodCanvas()); wd.wrapS = wd.wrapT = THREE.RepeatWrapping; T.woodTex = wd;
  T.woodMat = new THREE.MeshStandardMaterial({ map: wd, color: 0xc08a5a, roughness: 0.8 });
  T.darkWood = new THREE.MeshStandardMaterial({ color: 0x5a3416, roughness: 0.85 });
  T.goldMat = new THREE.MeshStandardMaterial({ color: 0xffc040, roughness: 0.3, metalness: 0.8, emissive: 0x402800 });
  const rp = tex(rippleCanvas()); rp.wrapS = rp.wrapT = THREE.RepeatWrapping; rp.repeat.set(6, 6); T.ripple = rp;
  T.waterMat = new THREE.MeshPhongMaterial({ map: rp, color: 0x9fe4ff, specular: 0xffffff, shininess: 90, transparent: true, opacity: 0.88, emissive: 0x0a3a50 });
  T.rope = new THREE.MeshStandardMaterial({ color: 0xb08850, roughness: 1 });
  const ft = tex(fallCanvas()); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; T.fallTex = ft;
  T.fallMat = new THREE.MeshBasicMaterial({ map: ft, transparent: true, depthWrite: false, color: new THREE.Color(1.2, 1.3, 1.4), side: THREE.DoubleSide });
  const rk = tex(rockCanvas()); rk.wrapS = rk.wrapT = THREE.RepeatWrapping; T.rockTex = rk;
  T.cliffMat = new THREE.MeshStandardMaterial({ vertexColors: true, map: rk, roughness: 0.95, flatShading: true, side: THREE.DoubleSide });
  T.planeGeo = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
}

/* ---------------- billboards: painted pictures standing in the 3D world, casting real shadows ---------------- */
export function billboard(map, h, aspect, opts = {}) {
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.3, color: opts.color || 0xfff2e0, fog: opts.fog !== false, side: THREE.DoubleSide });
  const m = new THREE.Mesh(T.planeGeo, mat); m.scale.set(h * aspect, h, 1); m.castShadow = opts.shadow !== false;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5 }); scene.add(m); return m;
}
export const faceCam = (m, k = 1) => { m.rotation.y = Math.atan2(camera.position.x - m.position.x, camera.position.z - m.position.z) * k; };

/* ---------------- particles: gold light (added) and sand (soft) ---------------- */
const parts = [];
export function spawn(texr, pos, o = {}) {
  let p = parts.find((q) => !q.alive && q.add === !!o.add);
  if (!p) { if (parts.length > (V.q >= 1 ? 240 : 120)) return null; const mat = new THREE.SpriteMaterial({ map: texr, transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: !o.add });
    p = { s: new THREE.Sprite(mat), add: !!o.add }; scene.add(p.s); parts.push(p); }
  p.alive = true; p.s.visible = true; p.s.material.map = texr; p.s.position.copy(pos);
  p.v = o.v ? o.v.clone() : new THREE.Vector3(); p.g = o.g ?? 0; p.life = p.max = o.life || 1; p.s0 = o.s0 ?? 0.5; p.s1 = o.s1 ?? 1.5; p.a = o.a ?? 1;
  p.s.material.color.copy(o.color || new THREE.Color(1, 1, 1)); p.s.material.rotation = o.rot ?? rnd() * 6.28; p.spin = o.spin ?? 0; p.drag = o.drag ?? 0.98; return p;
}
export function goldBurst(pos, big = 1) {
  spawn(T.glow, pos, { add: 1, life: 0.55, s0: 1.0 * big, s1: 4.2 * big, color: new THREE.Color(1.5, 1.15, 0.7) });
  spawn(T.ring, pos, { add: 1, life: 0.7, s0: 0.6 * big, s1: 6 * big, color: new THREE.Color(1.2, 1.1, 0.9) });
  const n = Math.round((V.q >= 1 ? 26 : 12) * big);
  for (let i = 0; i < n; i++) { const a = rnd() * 6.28, u = rnd() * 2 - 0.6, sp = 3 + rnd() * 6;
    spawn(T.spark, pos, { add: 1, life: 0.7 + rnd() * 0.8, s0: 0.25 + rnd() * 0.3, s1: 0.1, v: new THREE.Vector3(Math.cos(a) * sp, u * sp + 2, Math.sin(a) * sp * 0.6 + 2), g: -6, color: new THREE.Color(2.6, 2.0, 1.1), drag: 0.96 }); }
}
export function sandPuff(pos, n = 10, big = 1, col) {
  for (let i = 0; i < n; i++) { const a = rnd() * 6.28, sp = (1 + rnd() * 3) * big;
    spawn(T.puff, pos.clone().add(new THREE.Vector3((rnd() - 0.5) * 0.6, rnd() * 0.3, (rnd() - 0.5) * 0.6)), { life: 0.7 + rnd() * 0.6, s0: 0.4 * big, s1: (1.3 + rnd() * 1.4) * big, a: 0.6,
      v: new THREE.Vector3(Math.cos(a) * sp, 0.8 + rnd() * 1.5, Math.sin(a) * sp * 0.5), g: -0.6, color: col || new THREE.Color(1, 0.9, 0.78), drag: 0.93 }); }
}
export function partsTick(dt) {
  for (const p of parts) { if (!p.alive) continue; p.life -= dt; if (p.life <= 0) { p.alive = false; p.s.visible = false; continue; }
    const k = 1 - p.life / p.max; p.v.multiplyScalar(Math.pow(p.drag, dt * 60)); p.v.y += p.g * dt; p.s.position.addScaledVector(p.v, dt);
    const sc = lerp(p.s0, p.s1, 1 - Math.pow(1 - k, 2)); p.s.scale.set(sc, sc, 1);
    p.s.material.opacity = p.a * (k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85) * smooth(1.5, 4.5, p.s.position.distanceTo(camera.position)); p.s.material.rotation += p.spin * dt; }
}
export function partsClear() { parts.forEach((p) => { p.alive = false; p.s.visible = false; }); }

/* ---------------- the ground of each world ---------------- */
/* THE BIG MOMENTS' GROUND: the dune slide's long drop (World 4) and the gaps of the waterfall leap (World 5) */
export const FX = { slide: null, leaps: [] };
const ramp = (u, b) => (u <= 0 ? 0 : u < b ? (u * u) / (2 * b) : u - b / 2);
export function dropAt(z) { const s = FX.slide; if (!s) return 0; const u = s.zs - z; return -s.k * (ramp(u, 10) - ramp(u - (s.zs - s.ze), 10)); }
export function leapAt(z, m = 0) { for (const L of FX.leaps) if (z < L.edge + m && z > L.back - m) return L; return null; }
export function H(x, z) {
  let h = H0(x, z); const L = leapAt(z, 4);
  if (L) { const ax = Math.abs(x), mz = smooth(L.edge + 0.6, L.edge - 0.6, z) * smooth(L.back - 0.6, L.back + 0.6, z), mc = smooth(L.edge + 4, L.edge, z) * smooth(L.back - 4, L.back, z);
    const cliff = lerp(-9.6, 9 + 1.4 * Math.sin(z * 0.7 + x * 0.3) + 0.8 * Math.sin(z * 1.9 - x), smooth(9.2, 11.5, ax));
    h = ax < 9.2 ? lerp(h, cliff, mz) : lerp(h, Math.max(h, cliff), mc); }
  return h + dropAt(z);
}
function H0(x, z) {
  const ax = Math.abs(x), s = Math.sign(x) || 1, g = theme.ground;
  if (g === 'gorge') {   /* the rope bridge: the river far down; the rock walls are their own mesh (gorgeWalls); flat land behind their rims */
    const c = smooth(23.5, 28, ax) * (44 + 2 * Math.sin(z * 0.05 + s) + 1.5 * Math.sin(z * 0.11 - x * 0.07));
    return -34 + c + 0.6 * Math.sin(z * 0.07 + x * 0.1);
  }
  if (g === 'canyon') {   /* red rock walls rising close beside the path, in layers */
    const wallH = 15 + 6 * Math.sin(z * 0.045 + s * 1.3) + 3 * Math.sin(z * 0.13 + s), c = smooth(7.8, 11.5, ax + 0.9 * Math.sin(z * 0.21 + s * 2)) * wallH;
    const ter = c - 0.55 * Math.sin(c * 2.6); return Math.max(0, ter) + smooth(4.6, 6.5, ax) * 0.3 + smooth(30, 60, ax) * 14;
  }
  let near = smooth(5.0, 11, ax) * (1.1 + 0.8 * Math.sin(z * 0.065 + s * 1.7 + x * 0.09) + 0.5 * Math.sin(z * 0.16 - x * 0.21 + 1.3)) * (0.7 + ax * 0.05);
  let far = smooth(14, 46, ax) * (5 + 3.5 * Math.sin(z * 0.025 + x * 0.04 + s) + 1.5 * Math.sin(z * 0.06 - x * 0.08));
  const ripple = smooth(4.4, 6, ax) * 0.06 * Math.sin(x * 2.3 + z * 0.9);
  if (g === 'tall') { near *= 1.7; far = smooth(12, 40, ax) * (11 + 7 * Math.sin(z * 0.02 + x * 0.035 + s) + 3 * Math.sin(z * 0.05 - x * 0.07)); }
  if (g === 'springs') {   /* terraced ledges, pools of spring water sitting in them */
    const step = smooth(6.5, 8, ax) * 0.9 + smooth(12, 13.5, ax) * 1.6 + smooth(19, 20.5, ax) * 2.2 + smooth(28, 40, ax) * 6;
    const pz = ((z % 30) + 30) % 30, pool = (s > 0 ? pz < 13 : pz > 15 && pz < 28) ? smooth(3.5, 1.2, Math.hypot((ax - 9.5) / 2.4, ((s > 0 ? pz - 6.5 : pz - 21.5)) / 4.6) * 3) : 0;
    return step + 0.15 * Math.sin(z * 0.3 + x) * smooth(7, 9, ax) - pool * 1.4 + ripple;
  }
  let h = Math.max(0, near) + far + ripple;
  if (theme.water === 'pool') { const pz = ((z % 90) + 90) % 90; if (s < 0 && pz < 30) h -= smooth(1.0, 0.0, Math.hypot((ax - 13) / 5.5, (pz - 15) / 11)) * 2.6; }   /* the oasis pool beside the path */
  return h;
}
function groundColor(x, h, out, z) {
  const g = theme.ground, ax = Math.abs(x);
  if (g === 'canyon') { const red = smooth(0.4, 3, h), band = 0.5 + 0.5 * Math.sin(h * 1.7); out[0] = lerp(1.0, 0.95 + band * 0.08, red); out[1] = lerp(0.97, 0.55 + band * 0.12, red); out[2] = lerp(0.93, 0.42 + band * 0.08, red); return; }
  if (g === 'gorge') { const band = 0.5 + 0.5 * Math.sin(h * 0.9), top = smooth(6, 9, h); out[0] = lerp(0.95 + band * 0.08, 0.86, top); out[1] = lerp(0.6 + band * 0.08, 0.84, top); out[2] = lerp(0.45 + band * 0.06, 0.55, top); if (h < -30) { out[0] = 0.62; out[1] = 0.72; out[2] = 0.62; } return; }
  if (h > 2.5 && ax > 9 && ax < 16 && leapAt(z, 4)) { const band = 0.5 + 0.5 * Math.sin(h * 1.3); out[0] = 0.86 + band * 0.08; out[1] = 0.74 + band * 0.06; out[2] = 0.6; return; }
  if (g === 'springs') { const grass = smooth(0.6, 1.2, h) * (0.5 + 0.5 * Math.sin(x * 0.7 + h * 3)); out[0] = lerp(1.0, 0.7, grass); out[1] = lerp(0.97, 1.08, grass); out[2] = lerp(0.93, 0.62, grass); if (h < 0.1) { out[0] *= 0.8; out[1] *= 0.85; } return; }
  const crest = clamp(h * 0.06, 0, 0.25), side = smooth(4, 7, ax); out[0] = 1.0 + crest * 0.2; out[1] = 0.97 + crest * 0.1 - side * 0.03; out[2] = 0.93 - side * 0.05;
}
const CH_LEN = 40, CH_N = 7, XS = (() => { const a = []; for (let i = -44; i <= 44; i++) { const t = i / 44; a.push(Math.sign(t) * Math.pow(Math.abs(t), 1.55) * 95); } return a; })(), ZN = 32;
const chunks = []; let groundMat;
function makeChunk() {
  const g = new THREE.BufferGeometry(), nx = XS.length, nv = nx * (ZN + 1);
  ['position', 'normal', 'color'].forEach((k) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(nv * 3), 3))); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(nv * 2), 2));
  const idx = []; for (let j = 0; j < ZN; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.push(a, b, c, b, d, c); } g.setIndex(idx);
  const m = new THREE.Mesh(g, groundMat); m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m;
}
const tmpC = [0, 0, 0];
function fillChunk(m, z0) {
  m.z0 = z0; const g = m.geometry, p = g.attributes.position.array, n = g.attributes.normal.array, uv = g.attributes.uv.array, col = g.attributes.color.array, nx = XS.length, e = 0.25, v = new THREE.Vector3();
  for (let j = 0; j <= ZN; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, x = XS[i], z = z0 - (j / ZN) * CH_LEN, h = H(x, z); p[k * 3] = x; p[k * 3 + 1] = h; p[k * 3 + 2] = z;
    v.set(H(x - e, z) - H(x + e, z), 2 * e, H(x, z - e) - H(x, z + e)).normalize(); n[k * 3] = v.x; n[k * 3 + 1] = v.y; n[k * 3 + 2] = v.z;
    uv[k * 2] = x / 7; uv[k * 2 + 1] = z / 7; groundColor(x, h - dropAt(z), tmpC, z); col[k * 3] = tmpC[0]; col[k * 3 + 1] = tmpC[1]; col[k * 3 + 2] = tmpC[2];
  }
  ['position', 'normal', 'uv', 'color'].forEach((k) => { g.attributes[k].needsUpdate = true; }); g.computeBoundingSphere();
}

/* ---------------- the painted backdrop: sky, far hills, dunes, the world's middle picture (bands that travel with the camera) ---------------- */
const layers = [];
const LayerShader = { vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D map; uniform vec3 haze, tint; uniform float amount, bottom; varying vec2 vUv;
    void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.02) discard; float h = amount + (1.0 - smoothstep(0.0, bottom, vUv.y)) * (1.0 - amount); gl_FragColor = vec4(mix(c.rgb * tint, haze, clamp(h, 0.0, 1.0)), c.a); }` };
function band(map, R, a0, a1, yBot, height, repeat, opts = {}) {
  const segs = 48, pos = [], uvs = [], idx = [];
  for (let i = 0; i <= segs; i++) { const t = i / segs, a = lerp(a0, a1, t), x = Math.sin(a) * R, z = -Math.cos(a) * R; pos.push(x, yBot, z, x, yBot + height, z); uvs.push(t * repeat, 0, t * repeat, 1); if (i < segs) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx);
  map.wrapS = THREE.RepeatWrapping;
  const mat = opts.plain ? new THREE.MeshBasicMaterial({ map, fog: false, side: THREE.DoubleSide, depthWrite: false })
    : new THREE.ShaderMaterial({ uniforms: { map: { value: map }, haze: { value: new THREE.Color(theme.fog) }, tint: { value: new THREE.Color(opts.tint || 0xffffff) }, amount: { value: opts.haze || 0 }, bottom: { value: opts.bottom || 0.2 } },
      vertexShader: LayerShader.vertexShader, fragmentShader: LayerShader.fragmentShader, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = opts.order || -10; scene.add(m); layers.push(m); return m;
}
/* a sky drawn in code when its picture is not here */
function skyCanvas() { const c = cv(512, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512), b = new THREE.Color(theme.bg), f = new THREE.Color(theme.fog);
  g.addColorStop(0, '#' + b.getHexString()); g.addColorStop(0.75, '#' + b.clone().lerp(f, 0.7).getHexString()); g.addColorStop(1, '#' + f.getHexString()); x.fillStyle = g; x.fillRect(0, 0, 512, 512); return c; }

/* ---------------- props beside the path: one instanced mesh per painted prop kind ---------------- */
const PROP_SETS = { dunes: 'oasis', springs: 'bridge' };
let kinds = [], items = [], dummy = new THREE.Object3D();
function propKinds(D) {
  const key = theme.props, list = (D.props[PROP_SETS[key] || key] || []).slice();
  if (key === 'springs') list.push(...D.props.oasis.slice(0, 2));   /* springs: ferns, mossy stones, bushes, and palms */
  if (key === 'dunes') { for (let i = list.length - 1; i >= 0; i--) if (i === 2 || i === 6) list.splice(i, 1); }   /* tall dunes: no tents */
  const out = [];
  list.forEach((p, i) => { const c = crop(p.pic, p.box); if (!c) return;
    const t = tex(c), h = p.h * 2.24, mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.35, color: theme.prop, side: THREE.DoubleSide });
    const mesh = new THREE.InstancedMesh(T.planeGeo, mat, 90); mesh.castShadow = true; mesh.frustumCulled = false; mesh.count = 0;
    mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 }); scene.add(mesh);
    out.push({ mesh, tex: t, aspect: c.width / c.height, h: [h * 0.8, h * 1.25], w: p.wt || (p.far ? 2.5 : 1.5), side: p.far ? [7, 32] : [5.4, 22], rock: !!p.rock, sway: !!p.sway, pic: p.pic, box: p.box }); });
  return out;
}
function pickKind() { const tot = kinds.reduce((a, k) => a + k.w, 0); let r = rnd() * tot; for (const k of kinds) { if ((r -= k.w) <= 0) return k; } return kinds[0]; }
function placeItem(it, z) {
  if (leapAt(z, 5)) z = leapAt(z, 5).back - 6;   /* nothing stands in a waterfall's gap */
  const k = pickKind(); if (!k) return; let s = rnd() < 0.5 ? -1 : 1, ax = lerp(k.side[0], k.side[1], Math.pow(rnd(), 1.4));
  if (theme.ground === 'gorge') ax = 5.6 + rnd() * 1.2;          /* on the bridge: things stand on its edge platforms only */
  if (theme.ground === 'canyon') ax = Math.min(ax, 7.4);          /* in the canyon: between the path and the rock walls */
  it.k = k; it.x = s * ax; it.z = z; it.h = lerp(k.h[0], k.h[1], rnd()); it.flip = rnd() < 0.5 ? -1 : 1; it.y = theme.ground === 'gorge' ? 0 : H(it.x, z) - 0.08 * it.h; it.ph = rnd() * 6;
  if (theme.ground === 'springs' && it.y < 0.02 && it.k.h[1] > 4) placeItem(it, z - 3);   /* never a palm in a pool */
}
export function propRocks() { return kinds.filter((k) => k.rock); }

/* ---------------- each world's extras: the bridge, water, lanterns, mist, the canyon's sky glow ---------------- */
let extra = [], planks = null, posts = null, ropes = [], water = [], lanterns = null, lposts = [], lglow = [], mist = [], pathMesh = null, cliffs = [];
const NPL = 96, PLK = 0.72;
function clearWorld() { COLLAPSE.on = false; COLLAPSE.z = 1e9; FX.slide = null; FX.leaps.length = 0; cliffs.forEach((m) => scene.remove(m)); cliffs = [];
  [...chunks, ...layers, ...extra, ...kinds.map((k) => k.mesh), ...water, ...ropes, ...lglow, ...mist].forEach((m) => { scene.remove(m); if (m.geometry && m.geometry !== T.planeGeo) m.geometry.dispose(); });
  kinds.forEach((k) => k.tex.dispose()); chunks.length = layers.length = 0; extra = []; kinds = []; items = []; planks = posts = lanterns = null; lposts = []; ropes = []; water = []; lglow = []; mist = []; if (pathMesh) { scene.remove(pathMesh); pathMesh = null; }
}
export function setWorld(w, D) { SD = D;
  clearWorld(); wid = w; theme = THEMES[w] || THEMES.W1; seed = 4242 + w.charCodeAt(1) * 31;
  scene.background = new THREE.Color(theme.bg); scene.fog.color.set(theme.fog); scene.fog.near = theme.fogN; scene.fog.far = theme.fogF;
  sun.color.set(theme.sun); sun.intensity = theme.sunI; hemi.color.set(theme.hemi[0]); hemi.groundColor.set(theme.hemi[1]); hemi.intensity = theme.hemi[2];
  T.wallMat.color.set(theme.wall); finalPass.uniforms.uTint.value.set(...theme.tint); finalPass.uniforms.uRay.value = w === 'W6' ? 0.25 : 0.45;
  T.sunDir = new THREE.Vector3(theme.sunAz, theme.sunEl, -1).normalize(); T.lightDir = new THREE.Vector3(-0.85, Math.max(0.3, theme.sunEl + 0.18), 0.18).normalize();
  const gt = groundTex(theme.sand), sand = gt.t; sand.wrapS = sand.wrapT = THREE.RepeatWrapping;
  if (groundMat) { if (groundMat.map) groundMat.map.dispose(); groundMat.dispose(); }
  groundMat = new THREE.MeshLambertMaterial({ map: sand, vertexColors: true }); if (gt.col) groundMat.color.copy(gt.col);
  for (let i = 0; i < CH_N; i++) { const m = makeChunk(); fillChunk(m, 20 - i * CH_LEN); chunks.push(m); }
  /* the backdrop */
  const pic = (b) => { const j = b && joined(b); return j ? tex(j) : null; };
  const az = Math.atan2(T.sunDir.x, -T.sunDir.z), L = 2.9;
  band(pic(theme.sky) || tex(skyCanvas()), 560, az - 0.47 * L, az + 0.53 * L, -36, 560 * L / 2, 1, { plain: true, order: -20 });
  const far = pic(theme.far); if (far) band(far, 470, -1.9, 1.9, theme.ground === 'gorge' ? -40 : -24, 150, 2, { haze: 0.42, bottom: 0.45, tint: 0xffe0d0, order: -19 });
  const dn = pic(theme.dunes); if (dn) band(dn, 380, -1.9, 1.9, -22, 95, 3, { haze: 0.18, bottom: 0.3, order: -18 });
  const mid = theme.ground === 'gorge' ? null : pic(theme.mid); if (mid) { const a = theme.midArc || [-1.9, 1.9]; band(mid, 300, a[0], a[1], theme.ground === 'gorge' ? -44 : theme.ground === 'canyon' ? -6 : -12, 60, theme.midArc ? 1 : 2, { haze: 0.28, bottom: 0.32, order: -17 }); }
  /* the sun: a flare that the bloom turns into real glare */
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(2.6, 1.9, 1.1).multiplyScalar(w === 'W6' ? 0.6 : 1), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  sunGlow.renderOrder = -15; scene.add(sunGlow); extra.push(sunGlow); T.sunGlow = sunGlow;
  /* the path */
  const pathI = joined(theme.path);
  if (theme.ground !== 'gorge') {
    let pt; if (pathI) { pt = tex(pathI); } else { const c = cv(256, 256), x = c.getContext('2d'); x.fillStyle = '#e9a85e'; x.fillRect(0, 0, 256, 256); x.fillStyle = 'rgba(140,80,30,.35)'; for (let i = 0; i < 60; i++) { x.beginPath(); x.ellipse(i % 2 ? 85 : 171, i * 4.3, 5, 3, 0, 0, 7); x.fill(); } pt = tex(c); }
    pt.wrapT = THREE.RepeatWrapping;
    const am = cv(256, 4), ax = am.getContext('2d'), ag = ax.createLinearGradient(0, 0, 256, 0); ag.addColorStop(0, '#000'); ag.addColorStop(0.08, '#fff'); ag.addColorStop(0.92, '#fff'); ag.addColorStop(1, '#000'); ax.fillStyle = ag; ax.fillRect(0, 0, 256, 4);
    const PW = (LANE * 2) / 0.67, PL = 320; pathMesh = new THREE.Mesh(new THREE.PlaneGeometry(PW, PL, 1, 320).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: pt, alphaMap: tex(am, false), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, color: w === 'W6' ? 0xd8b8b8 : 0xfff0e0 }));
    pt.repeat.set(1, PL / PW); pathMesh.receiveShadow = true; pathMesh.renderOrder = -1; pathMesh.position.y = 0.01; pathMesh.tileLen = PW; scene.add(pathMesh);
  }
  /* props */
  kinds = propKinds(D); for (let i = 0; i < 80; i++) { const it = {}; placeItem(it, 12 - i * 3.0 - rnd() * 3); items.push(it); }
  /* World 3: a swaying rope bridge of planks, posts and ropes over the gorge; mist below */
  if (theme.bridge) {
    planks = new THREE.InstancedMesh(new THREE.BoxGeometry(10.4, 0.16, PLK * 0.86), T.woodMat, NPL); planks.castShadow = planks.receiveShadow = true; planks.frustumCulled = false; scene.add(planks); extra.push(planks);
    posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.16, 1.7, 7).translate(0, 0.6, 0), T.darkWood, 48); posts.castShadow = true; posts.frustumCulled = false; scene.add(posts); extra.push(posts);
    [-1, 1].forEach((s) => [1.15, 0.55].forEach((y) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 260, 5).rotateX(Math.PI / 2), T.rope); r.s = s; r.y0 = y; scene.add(r); ropes.push(r); }));
    const river = new THREE.Mesh(new THREE.PlaneGeometry(90, 600).rotateX(-Math.PI / 2), T.waterMat.clone()); river.material.color.set(0x7fd6ff); river.material.opacity = 1; river.position.y = -32.5; river.follow = 1; scene.add(river); water.push(river);
    for (let i = 0; i < 14; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.mist, transparent: true, depthWrite: false, opacity: 0.55, fog: false })); m.scale.set(30, 12, 1); m.ox = (rnd() - 0.5) * 22; m.oz = -rnd() * 160; m.oy = -14 - rnd() * 16; scene.add(m); mist.push(m); }
    gorgeWalls();
  }
  /* World 1's pool and World 5's springs: one water sheet that shows wherever the ground dips under it */
  if (theme.water) { [-1, 1].forEach((s) => { if (theme.water === 'pool' && s > 0) return; const wm = new THREE.Mesh(new THREE.PlaneGeometry(40, 400).rotateX(-Math.PI / 2), T.waterMat); wm.springs = theme.water === 'springs'; wm.position.set(s * 25.4, theme.water === 'pool' ? -0.25 : -0.05, 0); wm.follow = 1; wm.receiveShadow = true; scene.add(wm); water.push(wm); }); }
  /* World 6: lanterns along the path in the dusk */
  if (theme.lanterns) {
    /* RULES 17: the painted lantern post from dash-props-bridge (lantern hangs toward the path); the code post and box only while it has not arrived */
    lposts = []; for (let i = 0; i < 24; i++) { const m = picMesh(PIC.post[0], PIC.post[1], 2.4, 0xffffff); if (!m) break; if (i % 2 === 1) m.scale.x *= -1; scene.add(m); extra.push(m); lposts.push(m); }
    if (!lposts.length) { lanterns = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.045, 0.06, 2.0, 6).translate(0, 1.0, 0), T.woodMat, 24); lanterns.castShadow = true; lanterns.frustumCulled = false; scene.add(lanterns); extra.push(lanterns); }
    for (let i = 0; i < 24; i++) { const g = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(2.4, 1.5, 0.6), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); g.scale.set(2.2, 2.2, 1); scene.add(g); lglow.push(g);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.22), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.5, 0.7) })); g.box = box; box.visible = !lposts.length; scene.add(box); extra.push(box); }
  }
}

/* World 3's gorge: real rock walls in layers of red and sandstone, ledges (some mossy), waterfalls pouring from the rims into the river.
   Built once per side (periodic along the path) and shared by three copies that leapfrog as he runs. */
const LZC = 240;
function cliffX(sd, y, z) { const ph = sd > 0 ? 1.7 : 0.4, w = (k) => Math.sin(z * 6.2832 * k / LZC + ph * k), b = Math.floor((y + 37) / 5.6), f = (y + 37) / 5.6 - b;
  return 15.2 + 1.3 * w(3) + 0.7 * w(7) + 0.35 * w(17) + b * 0.9 + smooth(0.8, 0.95, f) * 1.1 + 0.25 * f + 0.35 * Math.sin(z * 0.9 + b * 2.1) * (1 - f) + 0.12 * Math.sin(z * 3.1 + y * 1.7); }
const PAL = [[0.78, 0.36, 0.22], [0.94, 0.62, 0.4], [0.68, 0.3, 0.2], [0.97, 0.74, 0.52], [0.82, 0.42, 0.26], [0.9, 0.55, 0.34], [0.64, 0.28, 0.2], [0.95, 0.68, 0.46]];
function cliffGeo(sd) {
  const NZ = 120, NY = 54, pos = [], col = [], uv = [], idx = [];
  for (let j = 0; j <= NZ; j++) { const z = -j * LZC / NZ;
    for (let i = 0; i <= NY; i++) { const y = -37 + i * (49 / NY), b = Math.floor((y + 37) / 5.6), f = (y + 37) / 5.6 - b; let x = cliffX(sd, y, z); if (i === NY) x += 20;
      pos.push(sd * x, y, z); uv.push(z / 9, y / 9); const c = PAL[b % PAL.length], ledge = f > 0.84, moss = ledge && Math.sin(z * 0.21 + b * 1.7) > 0.35, sp = 0.92 + 0.08 * Math.sin(z * 2.3 + y * 5.1);
      if (moss) col.push(0.62 * sp, 0.74 * sp, 0.4 * sp); else col.push(c[0] * sp * (ledge ? 1.06 : 1), c[1] * sp * (ledge ? 1.06 : 1), c[2] * sp * (ledge ? 0.9 : 1)); } }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NY; i++) { const a = j * (NY + 1) + i, b = a + 1, c = a + NY + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/* a ribbon of falling water hugging a cliff face from the rim to the river */
function fallGeo(sd, zf, w) { const pos = [], uv = [], idx = [], N = 30;
  for (let i = 0; i <= N; i++) { const y = 11 - i * (44 / N); [-1, 1].forEach((e) => { const z = zf + e * w / 2; pos.push(sd * (cliffX(sd, y, z) - 0.45), y, z); uv.push((e + 1) / 2, y / 14); }); if (i < N) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g; }
function gorgeWalls() {
  [-1, 1].forEach((sd) => { const g = cliffGeo(sd), falls = (sd > 0 ? [-55, -170] : [-110, -215]).map((zf) => fallGeo(sd, zf, 3.4 + rnd() * 2));
    for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(g, T.cliffMat); m.receiveShadow = true; m.frustumCulled = false; scene.add(m); cliffs.push(m);
      falls.forEach((fg, q) => { const f = new THREE.Mesh(fg, T.fallMat); f.renderOrder = 1; m.add(f); const zf = sd > 0 ? [-55, -170][q] : [-110, -215][q];
        [0, 1].forEach((e) => { const ms = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.mist, transparent: true, depthWrite: false, opacity: 0.8 })); ms.scale.set(10, 6, 1); ms.position.set(sd * 14.5, -31 + e * 3, zf + (e - 0.5) * 2); m.add(ms); }); }); } });
}
/* THE NIGHT RUN (World 6): the light goes; only his lantern's pool of light stays (n = 0 day ... 1 night) */
const NIGHT_FOG = new THREE.Color(0x141030), NIGHT_BG = new THREE.Color(0x070818), tc = new THREE.Color();
let nightWas = 0;
export function nightApply(n, x, y, z) {
  if (n < 0.001 && nightWas < 0.001) return; nightWas = n;
  sun.intensity = theme.sunI * (1 - 0.9 * n); hemi.intensity = theme.hemi[2] * (1 - 0.82 * n);
  scene.fog.color.set(theme.fog).lerp(NIGHT_FOG, n); scene.fog.far = lerp(theme.fogF, 70, n); scene.fog.near = lerp(theme.fogN, 6, n); scene.background.set(theme.bg).lerp(NIGHT_BG, n);
  layers.forEach((m) => { if (m.material.uniforms) { m.material.uniforms.tint.value.setScalar(1 - 0.85 * n); m.material.uniforms.haze.value.copy(scene.fog.color); } else m.material.color.setScalar(1 - 0.8 * n); });
  if (T.sunGlow) T.sunGlow.material.opacity = 1 - n;
  lglow.forEach((g) => { g.material.opacity = 1 - 0.85 * n; });
  lampLight.intensity = 14 * n; lampLight.position.set(x + 0.4, y + 2.2, z - 0.8); finalPass.uniforms.uNight.value = n * 0.92;
}
/* ---------------- every frame: the world follows him ---------------- */
let lastFill = 0;
export function envTick(pz, t) {
  dummy.scale.set(1, 1, 1);
  let filled = 0;   /* at most one ground chunk refilled a frame (no stall) */
  chunks.forEach((m) => { if (!filled && m.z0 - CH_LEN > pz + 25) { const minZ = Math.min(...chunks.map((c) => c.z0)); fillChunk(m, minZ - CH_LEN); filled = 1; } }); lastFill = filled;
  items.forEach((it) => { if (it.z > pz + 14) placeItem(it, pz - 200 - rnd() * 30); });
  if (pathMesh) { pathMesh.position.z = Math.floor(pz / pathMesh.tileLen) * pathMesh.tileLen - 120;
    const bent = !!(FX.slide || FX.leaps.length); if (bent || pathMesh.bent) { const pa = pathMesh.geometry.attributes.position, zo = pathMesh.position.z; for (let i = 0; i < pa.count; i++) pa.setY(i, bent ? pathY(pa.getZ(i) + zo) : 0); pa.needsUpdate = true; pathMesh.bent = bent; } }
  if (cliffs.length) { const base = Math.ceil((pz + 40) / LZC) * LZC; cliffs.forEach((m, i) => { m.position.z = base - (i % 3) * LZC; }); }
  T.fallTex.offset.y = t * 1.6;
  const gapNear = FX.leaps.some((L) => L.back > pz - 260 && L.edge < pz + 40);
  water.forEach((w) => { if (w.follow) w.position.z = pz - 100; if (w.springs) w.visible = !gapNear; });
  T.ripple.offset.set(t * 0.02, -t * 0.05);
  if (planks) { const base = Math.floor(pz / PLK) + 14; for (let i = 0; i < NPL; i++) { const z = (base - i) * PLK; const dz = drop(z); dummy.position.set(Math.sin(z * 3.1) * dz * 0.08, bridgeY(z, t) - 0.08 - dz, z); dummy.rotation.set(dz * 0.05 * Math.sin(z * 1.7), 0, Math.sin(z * 0.7) * 0.012 + Math.sin(t * 1.3 + z * 0.05) * 0.015 + dz * 0.04 * Math.sin(z * 2.3)); dummy.scale.set(1, 1, 1); dummy.updateMatrix(); planks.setMatrixAt(i, dummy.matrix); } planks.instanceMatrix.needsUpdate = true;
    const pb = Math.floor(pz / 6) + 2; for (let i = 0; i < 24; i++) { const z = (pb - i) * 6; [-1, 1].forEach((s, k) => { const dz = drop(z); dummy.position.set(s * 5.1, bridgeY(z, t) - dz, z); dummy.rotation.set(0, 0, s * dz * 0.03); dummy.updateMatrix(); posts.setMatrixAt(i * 2 + k, dummy.matrix); }); } posts.instanceMatrix.needsUpdate = true;
    ropes.forEach((r) => r.position.set(r.s * 5.1, bridgeY(pz, t) + r.y0, Math.min(pz + 30, COLLAPSE.z) - 130));
    mist.forEach((m) => { m.position.set(m.ox + Math.sin(t * 0.1 + m.oz) * 4, m.oy, pz + ((m.oz - pz * 0.02) % 160 + 160) % 160 - 150); }); }
  if (lanterns || lposts.length) { const lb = Math.floor(pz / 11) + 1; for (let i = 0; i < 12; i++) { const z = (lb - i) * 11 - 3; [-1, 1].forEach((s, k) => { const x = s * 4.9, g = lglow[i * 2 + k];
    if (lanterns) { dummy.position.set(x, H(x, z), z); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); lanterns.setMatrixAt(i * 2 + k, dummy.matrix); g.position.set(x, H(x, z) + 1.9, z); }
    else { const m = lposts[i * 2 + k]; m.position.set(x - s * 0.35, H(x, z) - 0.15, z); g.position.set(x - s * 0.85, H(x, z) + 1.2, z + 0.05); }
    const f = (lanterns ? 1.3 : 1.0) + 0.15 * Math.sin(t * 7 + i * 3 + k); g.scale.set(f, f, 1); g.box.position.copy(g.position); }); } if (lanterns) lanterns.instanceMatrix.needsUpdate = true; }
}
/* THE BRIDGE COLLAPSE (World 3's big moment): behind the line, planks and posts drop away into the gorge */
export const COLLAPSE = { on: false, z: 1e9 };
const drop = (z) => (z > COLLAPSE.z ? Math.pow((z - COLLAPSE.z) * 1.3, 1.6) : 0);
/* the bridge's planks sway a little under him */
export function bridgeY(z, t) { return theme.bridge ? Math.sin(t * 1.6 + z * 0.09) * 0.07 : 0; }
export function groundY(x, z, t) { if (theme.bridge) return bridgeY(z, t); const L = leapAt(z);
  if (L && Math.abs(x) < 4.3 && z > L.front && z < L.edge) return -9.6 + dropAt(z);
  return (Math.abs(x) < 4.3 ? 0 : Math.max(0, H0(x, z))) + dropAt(z); }
/* where the path's surface is (hidden under the water in a leap's gap and its ledges) */
export function pathY(z) { const L = leapAt(z); return (L && z > L.back - 0.2 ? -40 : 0) + dropAt(z); }
/* the moments changed the ground ahead: refill those ground chunks and stand the props there again */
export function groundRefresh(z0, z1) { chunks.forEach((m) => { if (m.z0 >= z1 - 2 && m.z0 - CH_LEN <= z0 + 2) fillChunk(m, m.z0); }); items.forEach((it) => { if (it.k && it.z <= z0 + 4 && it.z >= z1 - 4) placeItem(it, it.z); }); }
/* the props face the camera (instance matrices), then draw */
export function propsTick(t) {
  const cx = camera.position.x, cz = camera.position.z;
  kinds.forEach((k) => { k.n = 0; });
  items.forEach((it) => { const k = it.k; if (!k || k.n >= 90) return; const rot = Math.atan2(cx - it.x, cz - it.z); dummy.position.set(it.x, it.y, it.z); dummy.rotation.set(0, rot, k.sway ? Math.sin(t * 1.1 + it.ph) * 0.025 : 0);
    dummy.scale.set(it.h * k.aspect * it.flip, it.h, 1); dummy.updateMatrix(); k.mesh.setMatrixAt(k.n++, dummy.matrix); });
  kinds.forEach((k) => { k.mesh.count = k.n; k.mesh.instanceMatrix.needsUpdate = true; });
  const dy = dropAt(camera.position.z - 260); layers.forEach((m) => { m.position.set(camera.position.x * 0.97, dy, camera.position.z); });
  if (T.sunGlow) { const sp = camera.position.clone().addScaledVector(T.sunDir, 520); T.sunGlow.position.copy(sp); T.sunGlow.scale.set(150, 150, 1); }
}
/* the camp at the end of a run: tents and palms around a ring of lanterns */
/* My Camp's 3D view (2.0): take his camp away before it is built again (each piece carries .camp) */
export function campClear() { extra = extra.filter((m) => { if (!m.camp) return true; scene.remove(m); if (m.geometry && m.geometry !== T.planeGeo) m.geometry.dispose(); return false; }); }
export function buildCamp(z, D, built, next) { const n0 = extra.length; buildCamp0(z, D, built, next); for (let i = n0; i < extra.length; i++) extra[i].camp = 1; }
function buildCamp0(z, D, built, next) {
  const put = (pic, box, x, zz, h, flip) => { const c = crop(pic, box); if (!c) return; const m = billboard(tex(c), h, c.width / c.height, { color: theme.prop }); m.position.set(x, H(x, zz) - 0.1, zz); if (flip) m.scale.x *= -1; m.camp = 1; extra.push(m); };
  /* My Camp (2.0): the boy's own camp, the pieces he built with his light (main.js CAMP); the lantern path always; the full camp only at the World 6 finale */
  if (built) { const O = D.props.oasis; put(O[2].pic, O[2].box, -3.2, z - 17, 2.6);   /* his first tent, always, where the end camera sees it */
    built.forEach((b) => { const s = D.props[b.set][b.i]; put(s.pic, s.box, b.x, z + b.dz, b.h, b.flip); });
    /* the NEXT piece he can build stands there as a faint glowing ghost: something to come back for */
    if (next) { const s = D.props[next.set][next.i]; put(s.pic, s.box, next.x, z + next.dz, next.h, next.flip); const g = extra[extra.length - 1];
      if (g && g.camp) { g.material.transparent = true; g.material.opacity = 0.45; g.material.color = new THREE.Color(1.6, 1.3, 0.8); g.castShadow = false; }
      const ring = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(2.0, 1.4, 0.5), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
      ring.position.set(next.x, groundY(next.x, z + next.dz, 0) + 0.3, z + next.dz); ring.scale.set(2.6, 1.2, 1); scene.add(ring); extra.push(ring); }
    for (let k = 0; k < 8; k++) { const zz = z + 10 - k * 4; [-4.6, 4.6].forEach((x) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(2.2, 1.5, 0.7), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); s.position.set(x, groundY(x, zz, 0) + 1.6, zz); s.scale.set(2, 2, 1); scene.add(s); extra.push(s); }); }
    return; }
  const O = D.props.oasis; put(O[2].pic, O[2].box, -7.5, z - 6, 3.4); put(O[2].pic, O[2].box, 8, z - 9, 3.0, 1); put(O[2].pic, O[2].box, -11, z - 16, 3.2, 1); put(O[0].pic, O[0].box, -5.6, z - 2, 7.5); put(O[0].pic, O[0].box, 6, z - 4, 7.0, 1); put(O[1].pic, O[1].box, -9, z - 11, 4.2);
  const C = D.props.camp; put(C[3].pic, C[3].box, -3.6, z - 8, 1.4); put(C[0].pic, C[0].box, 4.2, z - 7, 1.8); put(C[1].pic, C[1].box, 3.8, z - 10, 1.0);
  for (let k = 0; k < 8; k++) { const zz = z + 10 - k * 4; [-4.6, 4.6].forEach((x) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(2.2, 1.5, 0.7), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); s.position.set(x, groundY(x, zz, 0) + 1.6, zz); s.scale.set(2, 2, 1); scene.add(s); extra.push(s); }); }
}
export function addExtra(m) { extra.push(m); }
export function sunScreen() { const sp = camera.position.clone().addScaledVector(T.sunDir, 520), sc = sp.project(camera); return sc; }
