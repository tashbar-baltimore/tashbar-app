// Midbar 3D: his camp. A self-contained 3D home base where the light a boy earns by reading builds and decorates his own camp.
// mountCamp({ THREE, renderer, container, art, state, kit, onBuild, onLeave, options }) -> { update(dt), dispose(), ready, setLight(n), getState(), debug }
// No money, no school dollars, nothing for sale, no other boys. Light is earned only by reading in the game; here it is only spent on his own camp.
import * as THREE0 from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { ITEMS, MAX_LEVEL, lanternSpots } from './campitems.js';

export { ITEMS as CAMP_ITEMS, MAX_LEVEL as CAMP_MAX_LEVEL };
export const RUNNERS = ['ari', 'yehuda', 'mendel', 'tzvi'];
/** The library pictures the camp uses (art/pics/<name>.webp). Pass them in `art` as name -> HTMLImageElement or data URI. Missing ones are skipped. */
export const CAMP_ART = ['dash-props-camp-1', 'dash-props-camp-2', 'dash-props-oasis-1', 'dash-props-oasis-2', 'dash-treasure-2', 'dash-fx-1', 'dash-fx-2',
  'dash-w1-sky-1', 'dash-w1-sky-2', 'dash-w6-sky-1', 'dash-w6-sky-2', 'dash-w1-far-1', 'dash-w1-far-2', 'dash-w1-dunes-1', 'dash-w1-dunes-2',
  ...RUNNERS.flatMap((r) => [`dash-run-${r}-1`, `dash-run-${r}-2`, `dash-moves-${r}-1`, `dash-moves-${r}-2`])];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const easeOutBack = (t) => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const loadImg = (src) => new Promise((res) => { if (!src) return res(null); if (typeof src !== 'string') { if (src.complete && src.naturalWidth) return res(src); src.onload = () => res(src); src.onerror = () => res(null); return; }
  const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });

export function mountCamp(opts) {
  const THREE = opts.THREE || THREE0;
  const container = opts.container, artIn = opts.art || {}, O = opts.options || {};
  const state = opts.state || { light: 0, built: {}, runner: 'ari' };
  state.built = state.built || {};
  const onBuild = opts.onBuild || (() => true), onLeave = opts.onLeave || (() => {});
  const KIT = opts.kit;   // the app's button kit (window.TLK): every button here comes from it
  let overview = false;   // "Whole camp": the camera rises to show all of it (handy on a phone)
  const runner = RUNNERS.includes(state.runner) ? state.runner : 'ari';
  let rnd = (() => { let s = 2468; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

  /* ---------------- renderer, scene, camera ---------------- */
  const ownRenderer = !opts.renderer;
  const renderer = opts.renderer || new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  if (!renderer.domElement.parentNode) container.appendChild(renderer.domElement);
  renderer.domElement.style.display = 'block'; renderer.domElement.style.touchAction = 'none';
  const maxScale = O.maxPixelRatio || 1.25; let renderScale = Math.min(window.devicePixelRatio || 1, maxScale);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const size = () => ({ w: Math.max(1, container.clientWidth), h: Math.max(1, container.clientHeight) });
  let { w: VW, h: VH } = size();
  renderer.setPixelRatio(renderScale); renderer.setSize(VW, VH);

  const scene = new THREE.Scene();
  const FOG = new THREE.Color(0xf4bd78);
  scene.background = new THREE.Color(0x6f9fe0); scene.fog = new THREE.Fog(FOG.clone(), 70, 330);
  const camera = new THREE.PerspectiveCamera(36, VW / VH, 0.3, 1200);
  const sun = new THREE.DirectionalLight(0xffd29a, 2.6);
  sun.castShadow = true; sun.shadow.mapSize.set(O.shadowSize || 2048, O.shadowSize || 2048);
  Object.assign(sun.shadow.camera, { left: -21, right: 21, top: 19, bottom: -19, near: 5, far: 140 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xa8c8ff, 0xe09a55, 1.25); scene.add(hemi);
  const fireLight = new THREE.PointLight(0xff9a40, 0, 11, 1.7); fireLight.position.set(0, 1.2, 0); scene.add(fireLight);   // always present (no shader recompiles)

  /* ---------------- post: bloom + the HD-2D grade (tilt-shift, sun shafts, filmic curve, vignette) — the same look as the run ---------------- */
  const rt = new THREE.WebGLRenderTarget(VW * renderScale, VH * renderScale, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, rt); composer.setPixelRatio(renderScale); composer.setSize(VW, VH);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(VW / 2, VH / 2), 0.5, 0.55, 0.9); composer.addPass(bloom);
  const finalPass = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(VW, VH) }, uTime: { value: 0 }, uSun: { value: new THREE.Vector3(0.2, 0.9, 1) },
      uFocus: { value: 0.5 }, uBand: { value: 0.3 }, uExposure: { value: 1.0 }, uNight: { value: 0 }, uFlash: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uFocus, uBand, uExposure, uNight, uFlash; uniform vec3 uSun; varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
      float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ v += a*noise(p); p = p*2.03 + 7.1; a *= 0.5; } return v; }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
      vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
      void main(){
        vec2 uv = vUv;
        float d = uv.y - uFocus;
        float blur = smoothstep(uBand, uBand + 0.3, d) * 1.7 + smoothstep(uBand + 0.05, uBand + 0.32, -d) * 2.2;
        vec3 col = texture2D(tDiffuse, uv).rgb;
        if (blur > 0.05) { vec2 px = blur / uRes; vec3 acc = col; float w = 1.0;
          for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398 + 0.39; vec2 o = vec2(cos(a), sin(a)) * px * (1.0 + mod(float(i),2.0)*0.9);
            acc += texture2D(tDiffuse, uv + o).rgb; w += 1.0; } col = acc / w; }
        if (uSun.z > 0.0) {
          vec2 sv = (uv - uSun.xy) * vec2(uRes.x/uRes.y, 1.0); float r = length(sv), ang = atan(sv.y, sv.x);
          float rays = fbm(vec2(ang * 5.0, uTime * 0.05)) * fbm(vec2(ang * 11.0 + 3.0, uTime * 0.03));
          float fall = exp(-r * 1.8) * smoothstep(0.0, 0.05, r);
          vec3 rc = mix(vec3(1.0, 0.72, 0.38), vec3(1.0, 0.45, 0.35), uNight);
          col += rc * rays * fall * 0.4 * uSun.z * (1.0 - uNight * 0.5);
          col += rc * exp(-r * 7.0) * 0.18 * uSun.z;
        }
        col *= uExposure;
        col = aces(col * 1.05);
        float l = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(l), col, 1.12 + uNight * 0.08);
        col *= mix(vec3(1.03, 1.0, 0.95), vec3(0.93, 0.94, 1.12), uNight);
        vec2 q = uv - 0.5; col *= 1.0 - dot(q, q) * (0.55 + uNight * 0.35);
        col += vec3(1.0, 0.85, 0.5) * uFlash;
        col = toSRGB(col);
        col += (hash(uv * uRes + uTime) - 0.5) / 255.0;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  composer.addPass(finalPass);

  /* ---------------- textures painted in code ---------------- */
  const T = {}, disposables = [];
  const tex = (canvas, srgb = true, rep) => { const t = new THREE.CanvasTexture(canvas); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } disposables.push(t); return t; };
  function sandCanvas() {
    const S = 256, c = cv(S, S), x = c.getContext('2d'), im = x.createImageData(S, S);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const r = Math.sin((i * 0.9 + j * 0.35 + Math.sin(j * 0.11) * 6) * (Math.PI * 2 / S) * 9) * 0.5 + 0.5;
      const nn = Math.abs((Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1), k = 0.9 + r * 0.08 + nn * 0.05, o = (j * S + i) * 4;
      im.data[o] = 236 * k; im.data[o + 1] = 168 * k; im.data[o + 2] = 98 * k; im.data[o + 3] = 255;
    } x.putImageData(im, 0, 0); return c;
  }
  function sandstoneCanvas(bump) {
    const W = 256, H = 256, c = cv(W, H), x = c.getContext('2d'), rows = 4, bh = H / rows;
    x.fillStyle = bump ? '#808080' : '#c89660'; x.fillRect(0, 0, W, H);
    for (let r = 0; r < rows; r++) { let at = (r % 2) * -30; while (at < W) { const bw = 50 + rnd() * 40, y = r * bh, tone = 150 + rnd() * 40;
      x.fillStyle = bump ? `rgb(${tone},${tone},${tone})` : `hsl(${28 + rnd() * 8},${45 + rnd() * 12}%,${60 + rnd() * 10}%)`; x.fillRect(at + 2, y + 2, bw - 4, bh - 4);
      for (let k = 0; k < 16; k++) { x.fillStyle = bump ? 'rgba(90,90,90,.3)' : `rgba(${rnd() < 0.5 ? '120,70,30' : '255,230,180'},.2)`; x.fillRect(at + 3 + rnd() * (bw - 8), y + 3 + rnd() * (bh - 8), 2 + rnd() * 5, 1 + rnd() * 2); }
      at += bw; } }
    return c;
  }
  function wellStoneCanvas() {
    const c = cv(256, 128), x = c.getContext('2d'); x.fillStyle = '#6e5a46'; x.fillRect(0, 0, 256, 128);
    for (let r = 0; r < 3; r++) { let at = (r % 2) * -20; while (at < 256) { const w = 34 + rnd() * 22, y = r * 43;
      const g = x.createLinearGradient(0, y, 0, y + 40); const l = 68 + rnd() * 10; g.addColorStop(0, `hsl(32,30%,${l + 8}%)`); g.addColorStop(1, `hsl(28,28%,${l - 12}%)`);
      x.fillStyle = g; x.beginPath(); x.roundRect ? x.roundRect(at + 3, y + 3, w - 6, 37, 9) : x.rect(at + 3, y + 3, w - 6, 37); x.fill(); at += w; } }
    return c;
  }
  function woodCanvas(base, dark) {
    const c = cv(64, 256), x = c.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, 64, 256);
    for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(${dark},${0.15 + rnd() * 0.25})`; x.lineWidth = 1 + rnd() * 2; x.beginPath(); const xx = rnd() * 64; x.moveTo(xx, 0);
      for (let y = 0; y <= 256; y += 16) x.lineTo(xx + Math.sin(y * 0.05 + i) * 2, y); x.stroke(); }
    return c;
  }
  function stripeCanvas(bands, weave = true, rot = false) {   // bands: [[css, width], ...] across the width
    const tot = bands.reduce((a, b) => a + b[1], 0), W = 256, H = 64, c = cv(W, H), x = c.getContext('2d'); let at = 0;
    for (const [col, w] of bands) { const pw = (w / tot) * W; x.fillStyle = col; x.fillRect(at, 0, pw + 1, H); at += pw; }
    if (weave) { for (let j = 0; j < H; j += 2) { x.fillStyle = `rgba(0,0,0,${0.05 + (j % 4 ? 0.05 : 0)})`; x.fillRect(0, j, W, 1); }
      for (let i = 0; i < 1400; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,240,210'},.08)`; x.fillRect(rnd() * W, rnd() * H, 3, 1); } }
    if (!rot) return c;
    const r = cv(H, W), rx = r.getContext('2d'); rx.translate(H, 0); rx.rotate(Math.PI / 2); rx.drawImage(c, 0, 0); return r;
  }
  function rugCanvas(main, border, motif) {
    const W = 256, H = 170, c = cv(W, H), x = c.getContext('2d');
    x.fillStyle = border; x.fillRect(0, 0, W, H); x.fillStyle = '#efdcb6'; x.fillRect(10, 10, W - 20, H - 20); x.fillStyle = main; x.fillRect(18, 18, W - 36, H - 36);
    x.fillStyle = border; for (let i = 0; i < 18; i++) { x.fillRect(24 + i * 12, 24, 6, 6); x.fillRect(24 + i * 12, H - 30, 6, 6); }
    const dm = (cx, cy, s, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(cx, cy - s); x.lineTo(cx + s * 1.4, cy); x.lineTo(cx, cy + s); x.lineTo(cx - s * 1.4, cy); x.closePath(); x.fill(); };
    dm(W / 2, H / 2, 40, motif); dm(W / 2, H / 2, 26, '#efdcb6'); dm(W / 2, H / 2, 14, border); dm(W * 0.2, H / 2, 16, motif); dm(W * 0.8, H / 2, 16, motif);
    for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,240,210'},.06)`; x.fillRect(rnd() * W, rnd() * H, 2, 1); }
    return c;
  }
  function glowCanvas(soft) {
    const c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    if (soft) { g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,.55)'); g.addColorStop(0.5, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); }
    else { g.addColorStop(0, '#fff'); g.addColorStop(0.25, 'rgba(255,210,120,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); }
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c;
  }
  function flameCanvas() {
    const c = cv(64, 128), x = c.getContext('2d');
    const g = x.createRadialGradient(32, 92, 2, 32, 80, 60); g.addColorStop(0, 'rgba(255,255,230,1)'); g.addColorStop(0.25, 'rgba(255,220,110,.95)'); g.addColorStop(0.55, 'rgba(255,120,30,.7)'); g.addColorStop(1, 'rgba(200,40,0,0)');
    x.fillStyle = g; x.beginPath(); x.moveTo(32, 4); x.bezierCurveTo(52, 50, 62, 80, 52, 106); x.quadraticCurveTo(32, 128, 12, 106); x.bezierCurveTo(2, 80, 12, 50, 32, 4); x.fill(); return c;
  }
  function ringCanvas() {
    const c = cv(256, 256), x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 60, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,230,150,0)'); g.addColorStop(0.55, 'rgba(255,220,130,.18)'); g.addColorStop(0.8, 'rgba(255,240,190,1)'); g.addColorStop(0.88, 'rgba(255,200,90,.6)'); g.addColorStop(1, 'rgba(255,180,60,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = 'rgba(255,250,220,.9)'; x.lineWidth = 3; x.setLineDash([14, 12]); x.beginPath(); x.arc(128, 128, 84, 0, 7); x.stroke(); return c;
  }
  function orbCanvas(mark) {
    const c = cv(128, 128), x = c.getContext('2d'); let g = x.createRadialGradient(52, 46, 4, 64, 64, 60);
    g.addColorStop(0, '#fffdf0'); g.addColorStop(0.25, '#ffe58a'); g.addColorStop(0.7, '#f0a020'); g.addColorStop(0.95, '#b8640a'); g.addColorStop(1, 'rgba(160,80,0,0)');
    x.fillStyle = g; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(48, 40, 16, 10, -0.6, 0, 7); x.fill();
    if (mark) { x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#8a4a06'; x.lineWidth = 16; const draw = () => { x.beginPath();
        if (mark === '+') { x.moveTo(64, 38); x.lineTo(64, 90); x.moveTo(38, 64); x.lineTo(90, 64); } else { x.moveTo(40, 74); x.lineTo(64, 48); x.lineTo(88, 74); x.moveTo(64, 50); x.lineTo(64, 94); } x.stroke(); };
      draw(); x.strokeStyle = '#fffbe8'; x.lineWidth = 9; draw(); }
    return c;
  }
  function blobCanvas() { const c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(0.6, 'rgba(0,0,0,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; }
  function puffCanvas() { const c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(235,190,130,.9)'); g.addColorStop(0.5, 'rgba(220,170,110,.45)'); g.addColorStop(1, 'rgba(200,150,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; }
  function floorCanvas() {   // the packed sand of the camp, darker and warmer than the dunes, with a worn ring around the fire
    const S = 512, c = cv(S, S), x = c.getContext('2d'); let g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, 'rgba(150,80,30,.0)'); g.addColorStop(0.12, 'rgba(140,70,25,.32)'); g.addColorStop(0.2, 'rgba(150,80,30,.12)'); g.addColorStop(0.65, 'rgba(160,90,40,.14)'); g.addColorStop(1, 'rgba(160,90,40,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 900; i++) { const a = rnd() * 7, r = Math.sqrt(rnd()) * S * 0.45; x.fillStyle = `rgba(${rnd() < 0.5 ? '120,60,20' : '255,220,170'},${0.05 + rnd() * 0.06})`;
      x.beginPath(); x.ellipse(S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r, 2 + rnd() * 4, 1 + rnd() * 2, rnd() * 3, 0, 7); x.fill(); }
    return c;
  }
  function soilCanvas() { const c = cv(128, 128), x = c.getContext('2d'); x.fillStyle = '#6b4024'; x.fillRect(0, 0, 128, 128);
    for (let r = 0; r < 4; r++) { const g = x.createLinearGradient(0, r * 32, 0, r * 32 + 32); g.addColorStop(0, '#4a2a14'); g.addColorStop(0.5, '#7d4c2a'); g.addColorStop(1, '#4a2a14'); x.fillStyle = g; x.fillRect(0, r * 32 + 4, 128, 24); }
    for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? '30,15,5' : '150,100,60'},.3)`; x.fillRect(rnd() * 128, rnd() * 128, 2, 2); } return c; }
  function hayCanvas() { const c = cv(128, 128), x = c.getContext('2d'); x.fillStyle = '#d9b45a'; x.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 500; i++) { x.strokeStyle = `rgba(${rnd() < 0.5 ? '150,110,30' : '255,235,150'},.6)`; x.lineWidth = 1; x.beginPath(); const a = rnd() * 7, px = rnd() * 128, py = rnd() * 128; x.moveTo(px, py); x.lineTo(px + Math.cos(a) * 10, py + Math.sin(a) * 4); x.stroke(); } return c; }
  function trimCanvas() { const c = cv(256, 32), x = c.getContext('2d'); x.fillStyle = '#d6a03c'; x.fillRect(0, 0, 256, 18); x.fillStyle = '#9a2e1e'; x.fillRect(0, 6, 256, 5);
    for (let i = 0; i < 64; i++) { x.fillStyle = i % 2 ? '#e8c36a' : '#c98f2c'; x.fillRect(i * 4, 18, 2, 10 + (i % 3) * 2); } return c; }

  /* ---------------- painted pictures from the art library ---------------- */
  const IMG = {};
  async function loadArt() { await Promise.all(Object.keys(artIn).map(async (k) => { IMG[k] = await loadImg(artIn[k]); })); }
  const joined = (base, n = 2) => { const ims = []; for (let i = 1; i <= n; i++) { const im = IMG[base + '-' + i]; if (!im) return null; ims.push(im); }
    const c = cv(ims.reduce((a, im) => a + im.naturalWidth, 0), ims[0].naturalHeight), x = c.getContext('2d'); let at = 0; ims.forEach((im) => { x.drawImage(im, at, 0); at += im.naturalWidth; }); return c; };
  function pieces(c, minGap = 10) {   // split a sheet of separate things on a clear background into tight boxes, left to right
    const { width: W, height: H } = c, d = c.getContext('2d').getImageData(0, 0, W, H).data, col = new Uint8Array(W);
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y += 2) if (d[(y * W + x) * 4 + 3] > 40) { col[x] = 1; break; }
    const runs = []; let s = -1, gap = 0;
    for (let x = 0; x <= W; x++) { if (x < W && col[x]) { if (s < 0) s = x; gap = 0; } else if (s >= 0) { if (++gap > minGap || x === W) { runs.push([s, x - gap + 1]); s = -1; gap = 0; } } }
    return runs.filter((r) => r[1] - r[0] > 20).map(([x0, x1]) => { let y0 = H, y1 = 0;
      for (let y = 0; y < H; y++) for (let x = x0; x < x1; x += 2) if (d[(y * W + x) * 4 + 3] > 40) { if (y < y0) y0 = y; if (y > y1) y1 = y; break; }
      const o = cv(x1 - x0 + 4, y1 - y0 + 3); o.getContext('2d').drawImage(c, x0, y0, x1 - x0, y1 - y0 + 1, 2, 2, x1 - x0, y1 - y0 + 1); return o; });
  }
  const PICS = {};   // name -> { tex, aspect }
  const putPic = (name, c) => { if (c) PICS[name] = { tex: tex(c), aspect: c.width / c.height }; };
  function cutArt() {
    const oasis = joined('dash-props-oasis'); if (oasis) { const p = pieces(oasis); ['palm', 'palmS', 'tentP', 'rock', 'grass', 'shrub'].forEach((n, i) => putPic(n, p[i])); }
    const camp = joined('dash-props-camp'); if (camp) { const p = pieces(camp); ['jars', 'dates', 'rugs', 'firePot', 'crate', 'stool'].forEach((n, i) => putPic(n, p[i])); }
    const tr = IMG['dash-treasure-2'] && (() => { const c = cv(IMG['dash-treasure-2'].naturalWidth, IMG['dash-treasure-2'].naturalHeight); c.getContext('2d').drawImage(IMG['dash-treasure-2'], 0, 0); return c; })();
    if (tr) { const p = pieces(tr); putPic('lantern', p[0]); putPic('skin', p[1]); }
    const run = joined(`dash-run-${runner}`), moves = joined(`dash-moves-${runner}`);
    if (run) { T.run = tex(run); T.run.repeat.set(1 / 10, 1); T.runAspect = run.width / 10 / run.height; }
    if (moves) { T.moves = tex(moves); T.moves.repeat.set(1 / 6, 1); T.movesAspect = moves.width / 6 / moves.height; }
    const fx = joined('dash-fx'); if (fx) { const s = fx.width / 4, o = cv(s, fx.height); o.getContext('2d').drawImage(fx, 3 * s, 0, s, fx.height, 0, 0, s, fx.height); T.sunOrb = tex(o); }
  }
  if (!PICS.lantern) { /* filled after load */ }

  /* ---------------- materials and shared shapes (the kit the item builders use) ---------------- */
  const M = {}, G = {};
  const std = (o) => { const m = new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.9, metalness: 0 }, o)); disposables.push(m); return m; };
  function makeMaterials() {
    const wood = tex(woodCanvas('#9a6a3a', '70,35,10'), true, [1, 1]), woodD = tex(woodCanvas('#6a4020', '40,18,5'), true, [1, 1]);
    M.wood = std({ map: wood, color: 0xe8d0b0 }); M.woodDark = std({ map: woodD, color: 0xe0c8a8 }); M.log = std({ map: wood, color: 0xd8b898 });
    const ss = tex(sandstoneCanvas(false), true, [2, 1]), sb = tex(sandstoneCanvas(true), false, [2, 1]);
    M.sandstone = std({ map: ss, bumpMap: sb, bumpScale: 2, color: 0xffe6c8 });
    const ss2 = tex(sandstoneCanvas(false), true, [4, 1]), sb2 = tex(sandstoneCanvas(true), false, [4, 1]); M.sandstoneRound = std({ map: tex(wellStoneCanvas(), true, [4, 1]), side: THREE.DoubleSide, color: 0xfff4e8 });
    M.stone = std({ color: 0xb79a7c, flatShading: true }); M.ash = std({ color: 0x3a2a22, roughness: 1 });
    M.rope = std({ color: 0xc9a46a }); M.metal = std({ color: 0x3b3430, metalness: 0.6, roughness: 0.45 });
    M.water = new THREE.MeshStandardMaterial({ color: 0x2f86a8, roughness: 0.08, metalness: 0.35, emissive: 0x0b3f55, emissiveIntensity: 0.5 }); disposables.push(M.water);
    const goat = tex(stripeCanvas([['#7a5638', 9], ['#ecdcb8', 1.6], ['#7a5638', 3], ['#a63a26', 1], ['#7a5638', 3], ['#ecdcb8', 1.6]]), true, [3, 2]);
    M.goat = std({ map: goat, side: THREE.DoubleSide, color: 0xfff0e0 }); M.goatIn = std({ map: goat, side: THREE.DoubleSide, color: 0xb8a490 });
    const red = tex(stripeCanvas([['#a63a2a', 3], ['#ead6ab', 1.6], ['#d4a043', 0.7], ['#ead6ab', 1.6]]), true, [4, 2]);
    M.redTent = std({ map: red, side: THREE.DoubleSide, color: 0xfff0e0 }); M.redIn = std({ map: red, side: THREE.DoubleSide, color: 0x9a8070 });
    M.trim = std({ map: tex(trimCanvas(), true, [5, 1]), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
    M.rug = std({ map: tex(rugCanvas('#9c2f24', '#2d4f7c', '#d9a441')) }); M.rug2 = std({ map: tex(rugCanvas('#2d4f7c', '#9c2f24', '#e8c36a')) });
    M.cushA = std({ map: tex(stripeCanvas([['#b23a2c', 3], ['#e8c36a', 1]], true), true, [2, 1]) });
    M.cushB = std({ map: tex(stripeCanvas([['#2f5d8c', 3], ['#efdcb6', 1]], true), true, [2, 1]) });
    M.cushC = std({ map: tex(stripeCanvas([['#d9a441', 3], ['#8f2c1f', 1]], true), true, [2, 1]) });
    M.canopy = std({ map: tex(stripeCanvas([['#efdcb6', 2], ['#2f5d8c', 1]]), true, [4, 1]), side: THREE.DoubleSide });
    M.clayRoof = std({ map: tex(stripeCanvas([['#b5552e', 2], ['#8e3c1e', 0.5]], false, true), true, [1, 3]), color: 0xffe0d0 });
    M.soil = std({ map: tex(soilCanvas()) }); M.hay = std({ map: tex(hayCanvas(), true, [2, 2]) });
    M.leaf = std({ color: 0x5c9a32, flatShading: true }); M.leafDark = std({ color: 0x3f7a28, flatShading: true });
    M.flower = std({ color: 0xffffff, emissive: 0x221100 }); M.pom = std({ color: 0xc0262a, roughness: 0.5 });
    M.bulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.8, 0.45), toneMapped: false }); disposables.push(M.bulb);
    M.camelA = std({ color: 0xd9a466 }); M.camelB = std({ color: 0xc58f55 }); M.dark = std({ color: 0x1d120c, roughness: 0.4 });
    M.blanketA = std({ map: tex(stripeCanvas([['#2f4f8f', 3], ['#e8c36a', 1], ['#b23a2c', 2], ['#e8c36a', 1]], true, false), true, [1, 1]), side: THREE.DoubleSide });
    M.blanketB = std({ map: tex(stripeCanvas([['#3f7a3a', 3], ['#efdcb6', 1], ['#b23a2c', 1.5], ['#efdcb6', 1]], true, false), true, [1, 1]), side: THREE.DoubleSide });
    M.cloth = {}; for (const [k, c] of Object.entries({ red: 0xc0392b, blue: 0x2f6fb0, gold: 0xe8b23a, green: 0x3f9a4a, white: 0xf4ecdc })) M.cloth[k] = std({ color: c, side: THREE.DoubleSide, roughness: 0.8 });
    M.pennant = std({ color: 0xffffff, side: THREE.DoubleSide });
    G.unitCyl = new THREE.CylinderGeometry(1, 1, 1, 8).translate(0, 0.5, 0); G.post = G.unitCyl;
    G.stone = new THREE.DodecahedronGeometry(0.22, 0);
    G.logH = new THREE.CylinderGeometry(0.24, 0.24, 1.9, 10).rotateZ(Math.PI / 2);
    G.logS = new THREE.CylinderGeometry(0.09, 0.09, 0.9, 7).rotateZ(Math.PI / 2);
    G.hay = new THREE.SphereGeometry(0.75, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.6, 0.8);
    G.sprout = new THREE.ConeGeometry(0.09, 0.3, 5); G.sprout.translate(0, 0.15, 0);
    G.flower = new THREE.IcosahedronGeometry(0.075, 0); G.bulb = new THREE.SphereGeometry(0.045, 6, 4);
    G.cushion = new THREE.SphereGeometry(0.5, 14, 8).scale(1, 0.38, 0.72).translate(0, 0.17, 0);
    G.pennant = new THREE.BufferGeometry(); G.pennant.setAttribute('position', new THREE.Float32BufferAttribute([-0.13, 0, 0, 0.13, 0, 0, 0, -0.26, 0], 3)); G.pennant.computeVertexNormals();
    G.plane = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
    Object.values(G).forEach((g) => disposables.push(g));
    T.glow = tex(glowCanvas(true)); T.spark = tex(glowCanvas(false)); T.flame = tex(flameCanvas()); T.ring = tex(ringCanvas()); T.orb = tex(orbCanvas());
    T.orbPlus = tex(orbCanvas('+')); T.orbUp = tex(orbCanvas('^')); T.blob = tex(blobCanvas(), false); T.puff = tex(puffCanvas());
  }

  const up = new THREE.Vector3(0, 1, 0), tv = new THREE.Vector3(), tq = new THREE.Quaternion(), ts = new THREE.Vector3(1, 1, 1);
  const shadowy = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
  const billMats = new Map();
  const K = {
    THREE, M, G, rnd: () => rnd(),
    mat4: (x, y, z, ry = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(tv.set(x, y, z), tq.setFromAxisAngle(up, ry), ts.set(sx, sy, sz)),
    beamMat(ax, ay, az, bx, by, bz, r) { const a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz), d = b.clone().sub(a), L = d.length();
      return new THREE.Matrix4().compose(a, new THREE.Quaternion().setFromUnitVectors(up, d.normalize()), new THREE.Vector3(r, L, r)); },
    beam(ax, ay, az, bx, by, bz, r, mat) { const m = shadowy(new THREE.Mesh(G.unitCyl, mat)); m.applyMatrix4(K.beamMat(ax, ay, az, bx, by, bz, r)); if (r < 0.02) m.castShadow = false; return m; },
    cyl(rt, rb, h, mat, seg = 10) { const g = new THREE.CylinderGeometry(rt, rb, h, seg).translate(0, h / 2, 0); disposables.push(g); return shadowy(new THREE.Mesh(g, mat)); },
    box(w, h, d, mat) { const g = new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0); disposables.push(g); return shadowy(new THREE.Mesh(g, mat)); },
    mesh: (geo, mat) => shadowy(new THREE.Mesh(geo, mat)),
    inst(geo, mat, mats, cols) { const m = shadowy(new THREE.InstancedMesh(geo, mat, mats.length)); mats.forEach((x, i) => m.setMatrixAt(i, x));
      if (cols) cols.forEach((c, i) => m.setColorAt(i, new THREE.Color(c))); m.computeBoundingSphere(); return m; },
    strip(x0, z0, x1, z1, top, mat, n = 10) { const pos = [], uv = [], idx = [], L = Math.hypot(x1 - x0, z1 - z0);
      for (let i = 0; i <= n; i++) { const t = i / n, x = lerp(x0, x1, t), z = lerp(z0, z1, t), h = top(x, z); pos.push(x, 0, z, x, h, z); uv.push(t * L / 2, 0, t * L / 2, h / 2); if (i < n) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); disposables.push(g);
      return shadowy(new THREE.Mesh(g, mat)); },
    bill(name, h, o = {}) {   // a painted picture standing in the 3D camp, turning to face the camera, casting a real shadow
      const P = PICS[name]; if (!P) return new THREE.Group();
      let mats = billMats.get(name);
      if (!mats) { mats = { m: new THREE.MeshBasicMaterial({ map: P.tex, transparent: true, alphaTest: 0.35, color: 0xfff2e0, side: THREE.DoubleSide }),
        d: new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: P.tex, alphaTest: 0.5 }) }; billMats.set(name, mats); disposables.push(mats.m, mats.d); }
      const m = new THREE.Mesh(G.plane, mats.m); m.customDepthMaterial = mats.d; m.castShadow = !o.noShadow;
      m.scale.set(h * P.aspect * (o.flip ? -1 : 1), h, 1); m.userData.bill = true; m.position.y = -0.02 * h; return m;
    },
    glow(color, size, o = {}) { const mat = new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(color).multiplyScalar(1.6), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 });
      disposables.push(mat); const s = new THREE.Sprite(mat); s.scale.set(size, size, 1); s.userData.glow = { base: o.base || 0, night: o.night || 0, flick: o.flick ?? 0.08, ph: rnd() * 9 }; return s; },
    cushion(s, mat) { const m = shadowy(new THREE.Mesh(G.cushion, mat)); m.scale.setScalar(s / 0.5 * 0.5); return m; },
    fire(scale) {
      const g = new THREE.Group(), fl = [];
      for (let i = 0; i < 5; i++) { const mat = new THREE.SpriteMaterial({ map: T.flame, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, color: new THREE.Color(1.6, 1.15, 0.75) }); disposables.push(mat);
        const s = new THREE.Sprite(mat); s.center.set(0.5, 0.05); g.add(s); fl.push({ s, ph: rnd() * 9, x: (rnd() - 0.5) * 0.35 * scale, z: (rnd() - 0.5) * 0.3 * scale, k: i === 0 ? 1.25 : 0.65 + rnd() * 0.4 }); }
      const core = K.glow(0xff9030, 1.9 * scale, { base: 0.45, night: 0.2, flick: 0.25 }); core.position.y = 0.5 * scale; g.add(core);
      const embers = []; for (let i = 0; i < 8; i++) { const mat = new THREE.SpriteMaterial({ map: T.spark, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, color: new THREE.Color(1.8, 0.9, 0.4) }); disposables.push(mat);
        const s = new THREE.Sprite(mat); g.add(s); embers.push({ s, t: rnd(), sp: 0.6 + rnd() * 0.5, x: (rnd() - 0.5) * 0.5, z: (rnd() - 0.5) * 0.5 }); }
      g.userData.fire = scale;
      g.userData.tick = (t, dt) => {
        fl.forEach((f) => { const n = Math.sin(t * 9 + f.ph) * 0.12 + Math.sin(t * 17 + f.ph * 2) * 0.08; const h = (0.95 + n) * f.k * scale;
          f.s.scale.set(h * 0.55, h, 1); f.s.position.set(f.x + Math.sin(t * 5 + f.ph) * 0.03, 0.05, f.z); });
        embers.forEach((e) => { e.t += dt * e.sp * 0.6; if (e.t > 1) { e.t -= 1; e.x = (rnd() - 0.5) * 0.5; e.z = (rnd() - 0.5) * 0.5; }
          e.s.position.set(e.x * scale + Math.sin(t * 3 + e.x * 20) * 0.15, 0.3 + e.t * 2.4 * scale, e.z * scale); const k = 0.11 * (1 - e.t) * scale; e.s.scale.set(k, k, 1); e.s.material.opacity = 1 - e.t; });
      };
      return g;
    },
    lanternPost() { const g = new THREE.Group();
      g.add(K.beam(0, 0, 0, 0, 2.3, 0, 0.06, M.woodDark)); g.add(K.beam(0, 2.2, 0, 0.5, 2.2, 0, 0.035, M.woodDark)); g.add(K.beam(0, 1.85, 0, 0.32, 2.2, 0, 0.025, M.woodDark));
      const ln = K.bill('lantern', 0.55); ln.position.set(0.5, 1.48, 0); g.add(ln);
      const gl = K.glow(0xffc060, 1.3, { night: 0.9, base: 0.2 }); gl.position.set(0.5, 1.72, 0.05); g.add(gl);
      const st = []; for (let i = 0; i < 4; i++) st.push(K.mat4(Math.cos(i * 1.7) * 0.18, 0.03, Math.sin(i * 1.7) * 0.18, i, 0.6, 0.45, 0.6)); g.add(K.inst(G.stone, M.stone, st)); return g; },
    flagPole(color, h) { const g = new THREE.Group(); g.add(K.beam(0, 0, 0, 0, h, 0, 0.05, M.woodDark));
      const knob = shadowy(new THREE.Mesh(G.flower, M.cloth.gold)); knob.position.y = h + 0.03; knob.scale.setScalar(1.1); g.add(knob);
      const fw = 1.15, fh = 0.72, geo = new THREE.PlaneGeometry(fw, fh, 12, 4).translate(fw / 2, 0, 0); disposables.push(geo);
      const f = shadowy(new THREE.Mesh(geo, M.cloth[color])); f.position.set(0.04, h - fh / 2 - 0.08, 0); g.add(f);
      const base = geo.attributes.position.array.slice(), ph = rnd() * 6;
      g.userData.tick = (t) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = base[i * 3], y = base[i * 3 + 1], k = x / fw;
        p.setZ(i, Math.sin(x * 4.2 - t * 5.5 + ph) * 0.13 * k); p.setY(i, y - k * k * 0.08 + Math.sin(x * 3 - t * 4 + ph) * 0.03 * k); } p.needsUpdate = true; geo.computeVertexNormals(); };
      return g; },
    pennants(list) { const pal = [0xc0392b, 0x2f6fb0, 0xe8b23a, 0xf4ecdc]; return K.inst(G.pennant, M.pennant, list.map((p) => K.mat4(p.x, p.y, p.z, 0)), list.map((p) => pal[p.c])); },
    pomBush(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); const l = [], f = [];
      for (let i = 0; i < 7; i++) l.push(K.mat4((rnd() - 0.5) * 0.7, 0.35 + rnd() * 0.45, (rnd() - 0.5) * 0.5, rnd() * 3, 0.35 + rnd() * 0.15, 0.3 + rnd() * 0.12, 0.35));
      for (let i = 0; i < 6; i++) f.push(K.mat4((rnd() - 0.5) * 0.75, 0.3 + rnd() * 0.55, 0.1 + rnd() * 0.25, 0, 0.11, 0.11, 0.11));
      const sg = new THREE.IcosahedronGeometry(1, 1); disposables.push(sg); g.add(K.inst(sg, M.leafDark, l)); g.add(K.inst(sg, M.pom, f)); g.add(K.beam(0, 0, 0, 0, 0.4, 0, 0.05, M.woodDark)); return g; },
    camel({ blanket = 'A', sit = false }) {   // a friendly camel built from simple shapes; faces +x
      const g = new THREE.Group(), body = new THREE.Group(), fur = blanket === 'A' ? M.camelA : M.camelB; g.add(body);
      const ell = (sx, sy, sz, x, y, z, mat = fur) => { const m = shadowy(new THREE.Mesh(K.sphG, mat)); m.scale.set(sx, sy, sz); m.position.set(x, y, z); return m; };
      body.add(ell(0.95, 0.5, 0.42, 0, 1.5, 0)); body.add(ell(0.48, 0.42, 0.34, -0.05, 1.86, 0));
      const bl = shadowy(new THREE.Mesh(K.blanketG, blanket === 'A' ? M.blanketA : M.blanketB)); bl.position.set(0.05, 1.5, 0); bl.scale.set(1, 1.08, 0.92); body.add(bl);
      const neck = new THREE.Group(); neck.position.set(0.78, 1.62, 0); body.add(neck);
      neck.add(shadowy(new THREE.Mesh(K.neckG, fur)));
      neck.add(ell(0.3, 0.16, 0.15, 0.85, 0.82, 0)); neck.add(ell(0.16, 0.12, 0.13, 1.08, 0.75, 0));
      for (const s of [-1, 1]) { neck.add(ell(0.035, 0.035, 0.035, 0.95, 0.88, s * 0.12, M.dark)); const ear = ell(0.04, 0.09, 0.03, 0.68, 1.0, s * 0.09); ear.rotation.z = 0.3; neck.add(ear); }
      const tail = new THREE.Group(); tail.position.set(-0.93, 1.62, 0); body.add(tail); tail.add(K.beam(0, 0, 0, -0.1, -0.55, 0, 0.035, fur)); tail.add(ell(0.05, 0.1, 0.05, -0.1, -0.6, 0, M.woodDark));
      if (!sit) { for (const [x, z] of [[0.55, 0.2], [0.55, -0.2], [-0.55, 0.2], [-0.55, -0.2]]) { g.add(K.beam(x, 1.3, z, x + (x > 0 ? 0.04 : -0.04), 0.06, z, 0.09, fur)); g.add(ell(0.13, 0.06, 0.12, x + (x > 0 ? 0.06 : -0.02), 0.05, z, fur)); } }
      else { body.position.y = -0.82; for (const [x, z] of [[0.35, 0.28], [-0.35, 0.3], [0.35, -0.28], [-0.35, -0.3]]) g.add(K.beam(x - 0.4, 0.13, z, x + 0.45, 0.13, z, 0.11, fur)); }
      const ph = rnd() * 6;
      g.userData.tick = (t) => { neck.rotation.z = Math.sin(t * 0.7 + ph) * 0.06 + (sit ? 0.1 : 0); neck.rotation.y = Math.sin(t * 0.33 + ph) * 0.25; tail.rotation.x = Math.sin(t * 2.2 + ph) * 0.35; };
      return g;
    },
  };
  K.sphG = new THREE.SphereGeometry(1, 16, 12); disposables.push(K.sphG);
  K.blanketG = new THREE.CylinderGeometry(0.5, 0.5, 0.8, 18, 1, true, 0, Math.PI).rotateZ(Math.PI / 2); disposables.push(K.blanketG);
  K.neckG = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.35, -0.05, 0), new THREE.Vector3(0.6, 0.3, 0), new THREE.Vector3(0.72, 0.78, 0)]), 12, 0.15, 8); disposables.push(K.neckG);

  /* ---------------- the ground: flat camp sand, dunes rising all around ---------------- */
  function H(x, z) {
    const r = Math.hypot(x, z), a = Math.atan2(z, x);
    const rip = 0.03 * Math.sin(x * 1.3 + z * 0.4) * smooth(2, 8, r);
    const near = smooth(20, 36, r) * (1.4 + 0.9 * Math.sin(a * 5 + 1.3) + 0.5 * Math.sin(a * 11 - 0.4));
    const far = smooth(45, 120, r) * (6 + 3.5 * Math.sin(a * 3 + 0.4) + 2 * Math.sin(a * 7 + 2));
    return rip + Math.max(0, near) + far;
  }
  function makeGround() {
    const NR = 70, NA = 120, pos = [], nor = [], uv = [], col = [], idx = [], v = new THREE.Vector3(), e = 0.3;
    for (let i = 0; i <= NR; i++) { const r = i === 0 ? 0 : 0.5 + Math.pow(i / NR, 1.9) * 320;
      for (let j = 0; j <= NA; j++) { const a = (j / NA) * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r, h = H(x, z); pos.push(x, h, z);
        v.set(H(x - e, z) - H(x + e, z), 2 * e, H(x, z - e) - H(x, z + e)).normalize(); nor.push(v.x, v.y, v.z); uv.push(x / 7, z / 7);
        const crest = clamp(h * 0.05, 0, 0.25); col.push(1 + crest * 0.15, 0.97 + crest * 0.08, 0.93); } }
    for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + 1, c = a + NA + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); disposables.push(g);
    const sand = tex(sandCanvas(), true, [1, 1]); M.ground = new THREE.MeshLambertMaterial({ map: sand, vertexColors: true }); disposables.push(M.ground);
    const m = new THREE.Mesh(g, M.ground); m.receiveShadow = true; scene.add(m);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(36, 36).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: tex(floorCanvas()), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    fl.position.y = 0.01; fl.receiveShadow = true; fl.renderOrder = -1; scene.add(fl); disposables.push(fl.geometry, fl.material);
  }

  /* ---------------- the painted horizon: sky (golden afternoon -> dusk with stars), far hills, dunes ---------------- */
  let sky, bands = [];
  function makeSky() {
    const A = joined('dash-w1-sky'), B = joined('dash-w6-sky');
    const ta = A ? tex(A) : null, tb = B ? tex(B) : null;
    const R = 600, segs = 64, a0 = -Math.PI * 0.62, a1 = Math.PI * 0.62, pos = [], uvs = [], idx = [], yB = -60, hgt = 560;
    for (let i = 0; i <= segs; i++) { const t = i / segs, a = lerp(a0, a1, t); pos.push(Math.sin(a) * R, yB, -Math.cos(a) * R, Math.sin(a) * R, yB + hgt, -Math.cos(a) * R); uvs.push(t, 0, t, 1);
      if (i < segs) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); disposables.push(g);
    const mat = new THREE.ShaderMaterial({ depthWrite: false, fog: false, side: THREE.DoubleSide,
      uniforms: { mA: { value: ta }, mB: { value: tb }, has: { value: new THREE.Vector2(ta ? 1 : 0, tb ? 1 : 0) }, k: { value: 0 }, time: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform sampler2D mA, mB; uniform vec2 has; uniform float k, time; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
        void main(){
          vec2 uv = vec2(vUv.x, 0.06 + vUv.y * 0.9);
          vec3 ga = mix(vec3(1.0,0.78,0.45), vec3(0.45,0.62,0.95), smoothstep(0.1,0.8,vUv.y)), gb = mix(mix(vec3(1.0,0.66,0.45), vec3(0.62,0.42,0.72), smoothstep(0.09,0.16,vUv.y)), vec3(0.14,0.13,0.4), smoothstep(0.14,0.45,vUv.y));
          vec3 a = has.x > 0.5 ? lin(texture2D(mA, uv).rgb) : lin(ga);
          vec3 b = has.y > 0.5 ? mix(lin(texture2D(mB, vec2(uv.x, 0.3 + vUv.y * 0.7)).rgb), lin(gb), 0.55) : lin(gb);
          vec3 c = mix(a, b, smoothstep(0.0, 0.7, k));
          float night = smoothstep(0.55, 1.0, k);
          c = mix(c, c * vec3(0.45, 0.42, 0.7) + vec3(0.01, 0.01, 0.05), night * smoothstep(0.1, 0.35, vUv.y) * 0.8);
          vec2 q = vUv * vec2(1400.0, 650.0), g = floor(q); float s = h(g); vec2 o = vec2(h(g + 3.1), h(g + 7.7)) * 0.6 + 0.2; float star = step(0.993, s) * smoothstep(0.32, 0.0, length(fract(q) - o)) * smoothstep(0.115, 0.17, vUv.y);
          star *= 0.6 + 0.4 * sin(time * 2.0 + s * 80.0);
          c += vec3(1.0, 0.95, 0.85) * star * night * 1.4;
          gl_FragColor = vec4(c, 1.0);
        }` });
    disposables.push(mat); sky = new THREE.Mesh(g, mat); sky.renderOrder = -20; sky.frustumCulled = false; scene.add(sky);
    const LayerFrag = `uniform sampler2D map; uniform vec3 haze, tint; uniform float amount, bottom; varying vec2 vUv;
      void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.02) discard; float hz = amount + (1.0 - smoothstep(0.0, bottom, vUv.y)) * (1.0 - amount);
        gl_FragColor = vec4(mix(c.rgb * tint, haze, clamp(hz, 0.0, 1.0)), c.a); }`;
    const band = (c, R2, a0b, a1b, yBot, hh, rep, o) => { if (!c) return; const t = tex(c); t.wrapS = THREE.RepeatWrapping;
      const pos2 = [], uv2 = [], id2 = [], sg = 48; for (let i = 0; i <= sg; i++) { const tt = i / sg, a = lerp(a0b, a1b, tt); pos2.push(Math.sin(a) * R2, yBot, -Math.cos(a) * R2, Math.sin(a) * R2, yBot + hh, -Math.cos(a) * R2); uv2.push(tt * rep, 0, tt * rep, 1); if (i < sg) { const k = i * 2; id2.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
      const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos2, 3)); g2.setAttribute('uv', new THREE.Float32BufferAttribute(uv2, 2)); g2.setIndex(id2); disposables.push(g2);
      const m2 = new THREE.ShaderMaterial({ uniforms: { map: { value: t }, haze: { value: FOG.clone() }, tint: { value: new THREE.Color(1, 1, 1) }, amount: { value: o.haze }, bottom: { value: o.bottom } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: LayerFrag, transparent: true, depthWrite: false, side: THREE.DoubleSide });
      disposables.push(m2); const mesh = new THREE.Mesh(g2, m2); mesh.renderOrder = o.order; mesh.frustumCulled = false; mesh.userData.baseHaze = o.haze; scene.add(mesh); bands.push(mesh); };
    band(joined('dash-w1-far'), 460, -1.7, 1.7, -30, 140, 2, { haze: 0.4, bottom: 0.45, order: -19 });
    band(joined('dash-w1-dunes'), 360, -1.8, 1.8, -18, 80, 3, { haze: 0.15, bottom: 0.3, order: -18 });
  }
  let sunGlow;
  function makeSun() { if (!T.sunOrb) return; sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.sunOrb, color: new THREE.Color(2.4, 1.8, 1.1), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
    disposables.push(sunGlow.material); sunGlow.renderOrder = -15; scene.add(sunGlow); }

  /* ---------------- scenery around the camp (not buildable): grass, rocks, shrubs, far palms ---------------- */
  function makeScenery() {
    const free = (x, z) => ITEMS.every((it) => Math.hypot(x - it.pos[0], z - it.pos[1]) > it.r + 1.6) && Math.hypot(x, z) > 5.5;
    const place = (name, h, x, z, f) => { const b = K.bill(name, h, { flip: f }); b.position.set(x, H(x, z) - 0.05, z); scene.add(b); };
    let n = 0; for (let i = 0; i < 400 && n < 34; i++) { const a = rnd() * Math.PI * 2, r = 6 + Math.pow(rnd(), 0.8) * 16, x = Math.cos(a) * r * 1.15, z = Math.sin(a) * r * 0.9;
      if (!free(x, z)) continue; n++; const k = rnd(); place(k < 0.6 ? 'grass' : k < 0.85 ? 'shrub' : 'rock', k < 0.6 ? 0.45 + rnd() * 0.3 : k < 0.85 ? 0.7 + rnd() * 0.4 : 0.6 + rnd() * 0.6, x, z, rnd() < 0.5); }
    for (const [x, z, h] of [[-30, -26, 7], [-36, -16, 5.5], [27, -30, 6.5], [34, -22, 5], [-20, -34, 6], [12, -40, 7.5], [40, -10, 5], [-42, -6, 6]]) place(h > 6 ? 'palm' : 'palmS', h, x, z, x > 0);
    for (const [x, z, h] of [[-19, 6, 1.6], [18, 9, 1.3], [-14, -16, 1.8], [12, -17, 1.4]]) place('rock', h, x, z, x > 0);
  }

  /* ---------------- slots: an empty glowing spot for every item, and the built things ---------------- */
  const slots = new Map();
  const root = new THREE.Group(); scene.add(root);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false }); disposables.push(hitMat);
  function makeSlots() {
    for (const it of ITEMS) {
      const s = { it, level: state.built[it.id] | 0, group: null, topY: 1.5, x: it.pos[0], z: it.pos[1] };
      const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: T.ring, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(1.4, 1.1, 0.6) }));
      disposables.push(ring.geometry, ring.material); ring.position.set(s.x, 0.04, s.z); ring.scale.setScalar(it.r * 1.7); ring.renderOrder = 2; scene.add(ring); s.ring = ring;
      const orb = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.orbPlus, transparent: true, depthWrite: false, depthTest: false, fog: false })); disposables.push(orb.material); orb.renderOrder = 5; scene.add(orb); s.orb = orb;
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(1.5, 1.1, 0.5), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false })); disposables.push(halo.material); halo.renderOrder = 4; scene.add(halo); s.halo = halo;
      const hit = new THREE.Mesh(new THREE.CylinderGeometry(it.r, it.r, 1, 12).translate(0, 0.5, 0), hitMat); disposables.push(hit.geometry); hit.position.set(s.x, 0, s.z); hit.userData.slot = it.id; scene.add(hit); s.hit = hit;
      slots.set(it.id, s); if (s.level) placeItem(s, s.level, false);
    }
  }
  function placeItem(s, level, animate) {
    if (s.group) { s.old = s.group; s.oldT = 0; }
    const g = s.it.build(K, level); g.userData.level = level;
    if (!s.it.absolute) g.position.set(s.x, 0, s.z);
    root.add(g); s.group = g; s.level = level;
    const box = new THREE.Box3().setFromObject(g); s.topY = Math.max(1.2, isFinite(box.max.y) ? box.max.y : 1.5);
    if (s.it.id === 'lanterns') s.topY = 2.6;
    s.hit.scale.y = s.topY; g.traverse((o) => { if (o.isMesh && o.castShadow === undefined) o.castShadow = true; });
    if (animate) { s.rise = 0; g.position.y = -s.topY * 1.05; g.scale.set(0.85, 0.6, 0.85); if (s.old) s.old.visible = false; }
    else if (s.old) { root.remove(s.old); s.old = null; }
    collect(); rebuildGrid();
  }

  /* lists of animated things, refreshed when the camp changes */
  let bills = [], glows = [], ticks = [], fires = [];
  function collect() { bills = []; glows = []; ticks = []; fires = [];
    scene.traverse((o) => { if (o.userData.bill) bills.push(o); if (o.userData.glow) glows.push(o); if (o.userData.tick) ticks.push(o); if (o.userData.fire) fires.push(o); }); }

  /* ---------------- walking: a coarse grid over the camp, A* around what is built ---------------- */
  const GR = { x0: -16, z0: -14, cell: 0.5, nx: 64, nz: 56 }; let grid = new Uint8Array(GR.nx * GR.nz);
  function blockers() { const out = [];
    for (const s of slots.values()) { if (!s.level) continue; const r = s.it.block[s.level - 1]; if (s.it.id === 'lanterns') { lanternSpots(s.level).forEach(([x, z]) => out.push([x, z, 0.3])); continue; } if (r > 0) out.push([s.x, s.z, r]); }
    return out; }
  function rebuildGrid() { grid.fill(0); const bl = blockers();
    for (let j = 0; j < GR.nz; j++) for (let i = 0; i < GR.nx; i++) { const x = GR.x0 + (i + 0.5) * GR.cell, z = GR.z0 + (j + 0.5) * GR.cell;
      if (Math.abs(x) > 15.5 || z < -13.5 || z > 13.5) { grid[j * GR.nx + i] = 1; continue; }
      for (const [bx, bz, r] of bl) if ((x - bx) ** 2 + ((z - bz) ** 2) < (r + 0.35) ** 2) { grid[j * GR.nx + i] = 1; break; } } }
  const cellOf = (x, z) => [clamp(Math.floor((x - GR.x0) / GR.cell), 0, GR.nx - 1), clamp(Math.floor((z - GR.z0) / GR.cell), 0, GR.nz - 1)];
  const center = (i, j) => [GR.x0 + (i + 0.5) * GR.cell, GR.z0 + (j + 0.5) * GR.cell];
  function nearestFree(i, j) { if (!grid[j * GR.nx + i]) return [i, j]; for (let r = 1; r < 30; r++) { let best = null, bd = 1e9;
    for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue; const a = i + di, b = j + dj;
      if (a < 0 || b < 0 || a >= GR.nx || b >= GR.nz || grid[b * GR.nx + a]) continue; const d = di * di + dj * dj; if (d < bd) { bd = d; best = [a, b]; } } if (best) return best; } return [i, j]; }
  function los(a, b) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.2); for (let k = 0; k <= n; k++) { const t = k / n, [i, j] = cellOf(lerp(a[0], b[0], t), lerp(a[1], b[1], t)); if (grid[j * GR.nx + i]) return false; } return true; }
  function findPath(fx, fz, tx, tz) {
    let [si, sj] = nearestFree(...cellOf(fx, fz)), [gi, gj] = nearestFree(...cellOf(tx, tz));
    const N = GR.nx * GR.nz, gS = new Float32Array(N).fill(1e9), came = new Int32Array(N).fill(-1), open = [[0, si, sj]], closed = new Uint8Array(N);
    gS[sj * GR.nx + si] = 0;
    while (open.length) { let bi = 0; for (let k = 1; k < open.length; k++) if (open[k][0] < open[bi][0]) bi = k; const [, i, j] = open.splice(bi, 1)[0], id = j * GR.nx + i;
      if (closed[id]) continue; closed[id] = 1; if (i === gi && j === gj) break;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj) continue; const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= GR.nx || b >= GR.nz) continue;
        const nid = b * GR.nx + a; if (grid[nid] || closed[nid]) continue; if (di && dj && (grid[j * GR.nx + a] || grid[b * GR.nx + i])) continue;
        const ng = gS[id] + (di && dj ? 1.414 : 1); if (ng < gS[nid]) { gS[nid] = ng; came[nid] = id; open.push([ng + Math.hypot(gi - a, gj - b), a, b]); } } }
    const pts = []; let id = gj * GR.nx + gi; if (came[id] < 0 && id !== sj * GR.nx + si) return [[tx, tz]];
    while (id >= 0) { pts.unshift(center(id % GR.nx, Math.floor(id / GR.nx))); id = came[id]; }
    const end = grid[cellOf(tx, tz)[1] * GR.nx + cellOf(tx, tz)[0]] ? pts[pts.length - 1] : [tx, tz]; pts[pts.length - 1] = end;
    const out = []; let cur = [fx, fz]; let k = 0;   // pull the string: keep only the turns he needs
    while (k < pts.length) { let far = k; for (let m = pts.length - 1; m > k; m--) if (los(cur, pts[m])) { far = m; break; } cur = pts[far]; out.push(cur); k = far + 1; }
    return out;
  }

  /* ---------------- the boy ---------------- */
  const BOY_H = 1.75;
  const boy = { x: 2.0, z: 2.6, path: [], speed: 3.6, dir: 1, walkT: 0, moving: false, hop: 0, face: 'us', mesh: null, shadow: null, cheer: 0, dist: 0 };
  function makeBoy() {
    const mat = new THREE.MeshBasicMaterial({ map: T.moves || null, transparent: true, alphaTest: 0.4, color: 0xffffff, side: THREE.DoubleSide, fog: false }); disposables.push(mat);
    const m = new THREE.Mesh(G.plane, mat); m.castShadow = true; if (T.moves) m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: T.moves, alphaTest: 0.5 });
    scene.add(m); boy.mesh = m;
    boy.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: T.blob, transparent: true, depthWrite: false, color: 0x2a1405, opacity: 0.8 }));
    disposables.push(boy.shadow.geometry, boy.shadow.material); boy.shadow.renderOrder = 1; scene.add(boy.shadow);
    if (!T.moves) m.visible = false;
  }
  function walkTo(x, z) { boy.path = findPath(boy.x, boy.z, x, z); }
  function updateBoy(dt, t) {
    if (boy.path.length) { const [tx, tz] = boy.path[0], dx = tx - boy.x, dz = tz - boy.z, d = Math.hypot(dx, dz), step = boy.speed * dt;
      if (d <= step) { boy.x = tx; boy.z = tz; boy.path.shift(); } else { boy.x += (dx / d) * step; boy.z += (dz / d) * step; boy.vx = dx / d; boy.vz = dz / d; }
      boy.moving = true; boy.dist += step; if (Math.floor(boy.dist / 0.9) !== Math.floor((boy.dist - step) / 0.9)) puff(boy.x, 0.1, boy.z, 1, 0.5); }
    else boy.moving = false;
    if (boy.cheer > 0) boy.cheer -= dt;
    const m = boy.mesh; if (!m.visible) return;
    let map = T.moves, frame = 5, aspect = T.movesAspect || 0.6, hop = 0, rotZ = 0;
    // camera-relative direction: walking away shows his back (the run), walking toward us shows his happy face with a skip
    const toward = boy.moving ? (boy.vz * Math.cos(camYaw) + boy.vx * Math.sin(camYaw)) : 1;
    if (boy.moving && toward < 0.35 && T.run) { map = T.run; aspect = T.runAspect; frame = Math.floor(boy.dist / 0.32) % 10; hop = Math.abs(Math.sin(boy.dist * 4.9)) * 0.05; }
    else if (boy.moving) { frame = 5; hop = Math.abs(Math.sin(boy.dist * 3.4)) * 0.22; rotZ = Math.sin(boy.dist * 3.4) * 0.05; }
    else { frame = 5; hop = boy.cheer > 0 ? Math.abs(Math.sin(boy.cheer * 9)) * 0.45 : Math.sin(t * 2.2) * 0.012; }
    if (m.material.map !== map) { m.material.map = map; if (m.customDepthMaterial) m.customDepthMaterial.map = map; m.material.needsUpdate = true; }
    map.offset.x = frame / (map === T.run ? 10 : 6);
    const bh = BOY_H * 301 / 293, flip = boy.moving && map === T.run && boy.vx < -0.6 ? 1 : 1;
    m.scale.set(bh * aspect * flip, bh * (1 + (boy.moving ? 0 : Math.sin(t * 2.2) * 0.006)), 1);
    m.position.set(boy.x, hop, boy.z);
    m.rotation.set(0, Math.atan2(camera.position.x - boy.x, camera.position.z - boy.z), 0); m.rotateZ(rotZ);
    boy.shadow.position.set(boy.x, 0.03, boy.z); const ss = 1 - hop * 0.5; boy.shadow.scale.set(1.05 * ss, 1, 0.62 * ss);
  }

  /* ---------------- particles: dust, sparkles, light orbs ---------------- */
  const parts = [];
  function spawn(map, x, y, z, o) { const mat = new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, color: o.color || new THREE.Color(1, 1, 1), fog: false });
    const s = new THREE.Sprite(mat); s.position.set(x, y, z); s.scale.setScalar(o.size); scene.add(s);
    parts.push(Object.assign({ s, t: 0, life: 1, vx: 0, vy: 0, vz: 0, grow: 1, drag: 1.5, grav: 0 }, o)); }
  function puff(x, y, z, n, size = 1) { for (let i = 0; i < n; i++) { const a = rnd() * 7, sp = (0.4 + rnd()) * size;
    spawn(T.puff, x, y, z, { size: 0.5 * size, life: 0.7 + rnd() * 0.5, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: 0.3 + rnd() * 0.5, grow: 2.2, op: 0.55 }); } }
  function sparkle(x, y, z, n, spread = 1) { for (let i = 0; i < n; i++) { const a = rnd() * 7;
    spawn(T.spark, x + Math.cos(a) * spread * rnd(), y + rnd() * spread, z + Math.sin(a) * spread * rnd(), { add: true, color: new THREE.Color(2, 1.6, 0.8), size: 0.25 + rnd() * 0.3, life: 0.8 + rnd() * 0.9, vy: 0.8 + rnd() * 1.6, vx: (rnd() - 0.5) * 0.8, vz: (rnd() - 0.5) * 0.8, grow: 0.3, drag: 0.6, op: 1 }); } }
  function flyOrb(from, to, delay) { spawn(T.orb, from.x, from.y, from.z, { add: false, size: 0.42, life: 0.75, delay, fly: { from: from.clone(), to: to.clone(), arc: 2 + rnd() * 1.5, side: (rnd() - 0.5) * 2 }, op: 1, grow: 1, drag: 0 }); }
  function updateParts(dt) { for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i];
      if (p.delay > 0) { p.delay -= dt; p.s.visible = false; continue; } p.s.visible = true; p.t += dt; const k = p.t / p.life;
      if (k >= 1) { scene.remove(p.s); p.s.material.dispose(); parts.splice(i, 1); if (p.fly) { sparkle(p.fly.to.x, p.fly.to.y, p.fly.to.z, 3, 0.5); AU.tick(); } continue; }
      if (p.fly) { const e = k * k * (3 - 2 * k); p.s.position.lerpVectors(p.fly.from, p.fly.to, e); p.s.position.y += Math.sin(Math.PI * e) * p.fly.arc; p.s.position.x += Math.sin(Math.PI * e) * p.fly.side; p.s.scale.setScalar(0.42 * (1 - k * 0.4)); continue; }
      p.vx *= Math.exp(-p.drag * dt); p.vz *= Math.exp(-p.drag * dt); p.vy = p.vy * Math.exp(-p.drag * dt) - p.grav * dt;
      p.s.position.x += p.vx * dt; p.s.position.y += p.vy * dt; p.s.position.z += p.vz * dt; p.s.scale.setScalar(p.size * (1 + (p.grow - 1) * k)); p.s.material.opacity = p.op * (1 - k) * Math.min(1, p.t * 8); } }

  /* ---------------- sound: a soft chime from WebAudio (no files) ---------------- */
  const AU = (() => { let ctx = null, muted = !!O.muted; const ok = () => { if (muted) return null; try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) { ctx = null; } return ctx; };
    const tone = (f, t0, dur, vol, type = 'sine') => { const c = ok(); if (!c) return; const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; const s = c.currentTime + t0;
      g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(vol, s + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, s + dur); o.connect(g).connect(c.destination); o.start(s); o.stop(s + dur + 0.05); };
    return { wake: ok, tap: () => tone(880, 0, 0.12, 0.05, 'triangle'), tick: () => tone(1320 + rnd() * 300, 0, 0.12, 0.02),
      chime: () => { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => { tone(f, i * 0.09, 1.2, 0.08); tone(f * 2, i * 0.09, 0.6, 0.02, 'triangle'); }); },
      rumble: () => { const c = ok(); if (!c) return; const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * 0.9, c.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2); const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; const g = c.createGain(); g.gain.value = 0.12;
        n.buffer = b; n.connect(f).connect(g).connect(c.destination); n.start(); },
      set muted(v) { muted = v; } }; })();

  /* ---------------- screen: light, the card, the hint (plain DOM; the game restyles it with the app kit) ---------------- */
  const css = `
.mc-hud{position:absolute;inset:0;pointer-events:none;font-family:'Trebuchet MS','Segoe UI',system-ui,sans-serif;color:#3a1f06;user-select:none;-webkit-user-select:none}
.mc-hud *{box-sizing:border-box}
.mc-pill{position:absolute;display:flex;align-items:center;gap:10px;padding:8px 18px 8px 10px;border-radius:999px;background:linear-gradient(#fff7e6,#ffe2a8);font-weight:900;font-size:30px;box-shadow:0 4px 0 #b57a2a,0 10px 24px rgba(80,40,0,.35);border:3px solid #fff3d0}
.mc-orb{display:inline-block;flex:none;width:36px;height:36px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fffbe8,#ffd25c 45%,#e98a12 75%);box-shadow:0 0 16px #ffc640}
.mc-light{left:16px;top:14px}.mc-light.bump{animation:mcbump .5s}
@keyframes mcbump{40%{transform:scale(1.15)}}
.mc-camp{left:50%;top:14px;transform:translateX(-50%);flex-direction:column;gap:4px;padding:8px 20px 10px;font-size:17px;letter-spacing:.06em;text-transform:uppercase;color:#8a5a20;border-radius:20px}
.mc-bar{width:180px;height:14px;border-radius:9px;background:#e9c98e;box-shadow:inset 0 2px 3px rgba(90,50,0,.35);overflow:hidden}
.mc-bar i{display:block;height:100%;background:linear-gradient(#ffe38a,#f0a020);border-radius:9px;transition:width .8s}
.mc-hud .tlk{pointer-events:auto}.mc-hud .mc-card:not(.on) .tlk{pointer-events:none;visibility:hidden}
.mc-top{position:absolute;right:16px;top:14px;display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;max-width:60%}
.mc-hint{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);white-space:nowrap;font-size:24px;font-weight:900;padding:10px 24px;border-radius:999px;background:rgba(255,247,230,.92);box-shadow:0 4px 0 #b57a2a,0 10px 24px rgba(80,40,0,.3);transition:opacity .4s}
.mc-hint.off{opacity:0}
.mc-card{position:absolute;left:50%;top:50%;width:min(440px,92%);transform:translate(-50%,-50%) scale(.6);opacity:0;pointer-events:none;transition:transform .35s cubic-bezier(.3,1.5,.5,1),opacity .25s;text-align:center;
  background:linear-gradient(#fffaf0,#ffe9bf);border:4px solid #fff3d0;border-radius:30px;padding:22px 22px 24px;box-shadow:0 8px 0 #b57a2a,0 24px 60px rgba(60,25,0,.45)}
.mc-card.on{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto}
.mc-card h2{margin:0;font-size:40px;line-height:1.05;color:#5a2e06}
.mc-pips{display:flex;gap:10px;justify-content:center;margin:12px 0 4px}
.mc-pips b{width:26px;height:26px;border-radius:50%;background:#ecd3a3;box-shadow:inset 0 2px 3px rgba(90,50,0,.35)}
.mc-pips b.on{background:radial-gradient(circle at 40% 35%,#fffbe8,#ffd25c 45%,#e98a12 75%);box-shadow:0 0 10px #ffc640}
.mc-pips b.next{background:#fff6d8;box-shadow:0 0 0 3px #f0a020,0 0 14px #ffc640;animation:mcpulse 1s infinite alternate}
@keyframes mcpulse{to{box-shadow:0 0 0 3px #f0a020,0 0 22px #ffb020}}
.mc-says{font-size:26px;font-weight:800;margin:10px 0 6px;color:#3a1f06}
.mc-cost{display:inline-flex;align-items:center;gap:10px;font-size:32px;font-weight:900;margin:8px 0 16px;padding:4px 18px 4px 8px;border-radius:999px;background:#fff3d6}
.mc-need{font-size:22px;font-weight:800;color:#8a4a06;margin:0 0 14px}
.mc-row{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
@media (max-width:560px){.mc-pill{font-size:24px;padding:6px 14px 6px 8px}.mc-orb{width:30px;height:30px}.mc-camp{top:74px;font-size:14px}.mc-bar{width:150px}
  .mc-card{top:auto;bottom:80px;transform:translate(-50%,40px) scale(.9)}.mc-card.on{transform:translate(-50%,0) scale(1)}.mc-card h2{font-size:34px}.mc-says{font-size:23px}
  .mc-hint{font-size:20px;bottom:auto;top:136px}.mc-top{top:auto;bottom:84px;left:0;right:0;justify-content:center;max-width:none}}
`;
  const hud = document.createElement('div'); hud.className = 'mc-hud';
  hud.innerHTML = `<style>${css}</style>
    <div class="mc-pill mc-light"><i class="mc-orb"></i><span class="mc-n">0</span></div>
    <div class="mc-pill mc-camp"><span>My camp</span><div class="mc-bar"><i></i></div></div>
    <div class="mc-top">${KIT.quiet('🔭 Whole camp', '', 'mc-view')}${KIT.main('Go run!', '', 'mc-leave')}</div>
    <div class="mc-hint">Tap a glowing spot to build!</div>
    <div class="mc-card" role="dialog" aria-live="polite"></div>`;
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
  container.appendChild(hud);
  const $ = (s) => hud.querySelector(s), elN = $('.mc-n'), elLight = $('.mc-light'), elBar = $('.mc-bar i'), elHint = $('.mc-hint'), elCard = $('.mc-card');
  $('.mc-leave').addEventListener('click', () => { AU.tap(); onLeave(); });
  const elView = $('.mc-view'); elView.addEventListener('click', () => { AU.tap(); overview = !overview; pan.set(0, 0); elView.textContent = overview ? '🏃 Back to me' : '🔭 Whole camp'; });
  let shownLight = state.light | 0, cardId = null;
  const totalLevels = () => [...slots.values()].reduce((a, s) => a + s.level, 0), maxLevels = ITEMS.length * MAX_LEVEL;
  function refreshHud() { elBar.style.width = Math.round(totalLevels() / maxLevels * 100) + '%';
    const can = [...slots.values()].some((s) => s.level < MAX_LEVEL && state.light >= s.it.cost[s.level]); elHint.textContent = totalLevels() === 0 ? 'Tap a glowing spot to build!' : can ? 'Tap a glowing spot to build!' : 'Read in a run to earn more light!';
    elHint.classList.toggle('off', !!cardId || hintOff); }
  let hintOff = false;
  function openCard(id) {
    const s = slots.get(id); if (!s) return; cardId = id; const it = s.it, lv = s.level, max = lv >= MAX_LEVEL;
    const pips = Array.from({ length: MAX_LEVEL }, (_, i) => `<b class="${i < lv ? 'on' : i === lv ? 'next' : ''}"></b>`).join('');
    if (max) elCard.innerHTML = `<h2>${it.name}</h2><div class="mc-pips">${pips}</div><div class="mc-says">Your ${it.name.toLowerCase()} is all done!</div><div class="mc-row">${KIT.main('OK', '', 'mc-ok')}</div>`;
    else { const cost = it.cost[lv], can = state.light >= cost;
      elCard.innerHTML = `<h2>${it.name}</h2><div class="mc-pips">${pips}</div><div class="mc-says">${it.says[lv]}</div>
        <div class="mc-cost"><i class="mc-orb"></i>${cost}</div>${can ? '' : `<div class="mc-need">You need ${cost - state.light} more light.<br>Read in a run to earn it!</div>`}
        <div class="mc-row">${KIT.quiet('Not now', '', 'mc-no')}${can ? KIT.main(lv ? 'Make it better!' : 'Build it!', '', 'mc-yes') : KIT.main('Go run!', '', 'mc-go')}</div>`; }
    const on = (c, f) => { const b = elCard.querySelector(c); if (b) b.addEventListener('click', (e) => { e.stopPropagation(); f(); }); };
    on('.mc-ok', closeCard); on('.mc-no', () => { AU.tap(); closeCard(); }); on('.mc-go', () => { AU.tap(); closeCard(); onLeave(); }); on('.mc-yes', () => { closeCard(); build(id); });
    elCard.classList.add('on'); refreshHud();
  }
  function closeCard() { cardId = null; elCard.classList.remove('on'); refreshHud(); }

  /* ---------------- building: his light flies in, the thing rises from the sand ---------------- */
  const seq = [];   // timed steps
  let shake = 0, flash = 0, focus = null, focusT = 0;
  function build(id) {
    const s = slots.get(id); if (!s || s.level >= MAX_LEVEL || s.busy) return false; const lv = s.level + 1, cost = s.it.cost[s.level];
    if (state.light < cost) return false;
    if (onBuild(id, lv, cost) === false) return false;
    state.light -= cost; state.built[id] = lv; s.busy = true; focus = s; focusT = 3.2; hintOff = true;
    const from = new THREE.Vector3(boy.x, 1.3, boy.z), to = new THREE.Vector3(s.x, Math.min(2, s.topY * 0.5), s.z);
    const n = clamp(Math.round(cost / 6), 6, 16); for (let i = 0; i < n; i++) flyOrb(from, to, i * 0.045);
    boy.cheer = 0; AU.wake();
    seq.push({ at: 0.75 + n * 0.045, f: () => { placeItem(s, lv, true); puff(s.x, 0.2, s.z, 16, 1.6); AU.rumble(); shake = 0.25; } });
    seq.push({ at: 1.2 + n * 0.045, f: () => { AU.chime(); sparkle(s.x, 0.5, s.z, 40, s.it.r); flash = 0.25; } });
    seq.push({ at: 2.3 + n * 0.045, f: () => { s.busy = false; boy.cheer = 1.2; hintOff = false; refreshHud(); } });
    seq.forEach((q) => { if (q.t0 == null) q.t0 = clock; });
    return true;
  }

  /* ---------------- input: tap to walk or open a slot; drag to look around ---------------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null, pan = new THREE.Vector2(0, 0);
  const el = renderer.domElement;
  function pick(cx, cy) { const r = el.getBoundingClientRect(); ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects([...[...slots.values()].map((s) => s.hit), ...[...slots.values()].filter((s) => s.orb.visible).map((s) => s.orb)], false);
    if (hits.length) { const o = hits[0].object; for (const s of slots.values()) if (s.hit === o || s.orb === o) return { slot: s }; }
    const p = new THREE.Vector3(); if (ray.ray.intersectPlane(new THREE.Plane(up, 0), p)) return { ground: p }; return null; }
  function onDown(e) { AU.wake(); down = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, moved: false }; el.setPointerCapture && el.setPointerCapture(e.pointerId); }
  function onMove(e) { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (Math.hypot(dx, dy) > 10) down.moved = true;
    if (down.moved) { const k = 18 / Math.max(VW, VH) * (VW < VH ? 1.6 : 1); pan.set(clamp(down.px - dx * k, -9, 9), clamp(down.py - dy * k, -7, 7)); } }
  function onUp(e) { if (!down) return; const d = down; down = null; if (d.moved) return; tap(e.clientX, e.clientY); }
  function tap(cx, cy) {
    if (cardId) { closeCard(); return; }
    const h = pick(cx, cy); if (!h) return;
    if (h.slot) { const s = h.slot; AU.tap(); const a = Math.atan2(boy.z - s.z, boy.x - s.x), rr = s.it.r + 0.6; walkTo(s.x + Math.cos(a) * rr, s.z + Math.sin(a) * rr); openCard(s.it.id); return; }
    walkTo(h.ground.x, h.ground.z); spawn(T.ring, h.ground.x, 0.08, h.ground.z, { add: true, size: 0.9, life: 0.5, grow: 0.3, op: 0.8, color: new THREE.Color(1.5, 1.2, 0.7) });
  }
  el.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
  const onKey = (e) => { if (e.key === 'Escape' && cardId) closeCard(); }; window.addEventListener('keydown', onKey);

  /* ---------------- dusk: the more he builds, the later it gets (lanterns light up) ---------------- */
  let night = 0, nightOverride = O.night ?? null; const FOG_DAY = new THREE.Color(0xf4bd78), FOG_SET = new THREE.Color(0xe98a62), FOG_DUSK = new THREE.Color(0x9a7aa8);
  const nightTarget = () => nightOverride != null ? nightOverride : smooth(0.08, 1, totalLevels() / maxLevels) * 0.85;
  const SUN = new THREE.Vector3(); let camYaw = 0;
  function applyNight(k) {
    const a = smooth(0, 0.55, k), b = smooth(0.45, 1, k);
    SUN.set(-0.55, lerp(0.36, 0.1, k), -0.8).normalize();
    sun.color.setRGB(1, lerp(0.82, 0.62, a), lerp(0.6, 0.48, a)).lerp(new THREE.Color(1, 0.66, 0.6), b * 0.5);
    sun.intensity = lerp(2.6, 2.0, a) * lerp(1, 0.45, b);
    hemi.color.set(0xa8c8ff).lerp(new THREE.Color(0xd8a8b0), a).lerp(new THREE.Color(0x8c90e8), b); hemi.groundColor.set(0xe09a55).lerp(new THREE.Color(0xb06048), a).lerp(new THREE.Color(0x805060), b);
    hemi.intensity = lerp(1.25, 1.1, a) * lerp(1, 1.2, b);
    const fc = FOG_DAY.clone().lerp(FOG_SET, a).lerp(FOG_DUSK, b); scene.fog.color.copy(fc);
    bands.forEach((m) => { m.material.uniforms.haze.value.copy(fc); m.material.uniforms.tint.value.setRGB(1, lerp(1, 0.8, a), lerp(1, 0.85, a)).lerp(new THREE.Color(0.5, 0.45, 0.75), b); });
    if (sky) sky.material.uniforms.k.value = k;
    const tint = new THREE.Color(0xfff2e0).lerp(new THREE.Color(0xffdcc8), a).lerp(new THREE.Color(0xc8b4c8), b);
    billMats.forEach((v) => v.m.color.copy(tint));
    if (boy.mesh) boy.mesh.material.color.setRGB(1, 1, 1).lerp(new THREE.Color(0xd8c8d8), b);
    M.ground.color.setRGB(1, 1, 1).lerp(new THREE.Color(0xa8a0e0), b * 0.9);
    finalPass.uniforms.uNight.value = b; finalPass.uniforms.uExposure.value = lerp(1.0, 0.95, b);
    bloom.strength = lerp(0.45, 0.6, b); bloom.threshold = lerp(0.9, 0.82, b);
    M.bulb.color.setRGB(1, 0.8, 0.45).multiplyScalar(lerp(1.1, 2.0, b));
  }

  /* ---------------- camera: a diorama view from the front, following him a little; drag to look around ---------------- */
  const camT = new THREE.Vector3(0, 0, -1), camP = new THREE.Vector3(); let ov = 0;
  function placeCamera(dt, snap) {
    const portrait = VW < VH, aspect = VW / VH;
    // landscape: a low, wide diorama view with the sky above the dunes; portrait: higher, so the camp's depth fills the tall screen
    ov = snap ? (overview ? 1 : 0) : lerp(ov, overview ? 1 : 0, 1 - Math.exp(-dt * 2.5));   // "Whole camp": rise smoothly to see everything
    const fov = lerp(portrait ? 58 : 40, portrait ? 64 : 46, ov), hgt = lerp(portrait ? 11 : 8.2, portrait ? 34 : 19, ov), back = lerp(portrait ? 19 : 17.5, portrait ? 26 : 24, ov), ahead = 12, lookY = portrait ? 0 : 0.6;
    camera.fov = fov; camera.aspect = aspect;
    const follow = (portrait ? 0.8 : 0.25) * (1 - ov);
    const want = new THREE.Vector3(lerp(0, boy.x, follow) + pan.x, 0, lerp(0, boy.z, portrait ? 0.45 : 0.15) + pan.y);
    if (focus && focusT > 0 && !overview) { const k = portrait ? 0.8 : 0.45; want.x = lerp(want.x, focus.x, k); want.z = lerp(want.z, focus.z + (portrait ? 2 : 1), k); }
    want.x = clamp(want.x, portrait ? -10 : -6, portrait ? 10 : 6); want.z = clamp(want.z, -7, 5);
    camT.lerp(want, snap ? 1 : 1 - Math.exp(-dt * 2.2));
    camP.set(camT.x, hgt, camT.z + back);
    camera.position.copy(camP); if (shake > 0) camera.position.add(new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, 0).multiplyScalar(shake * 0.4));
    camera.lookAt(camT.x, lookY, camT.z - ahead); camera.updateProjectionMatrix(); camYaw = 0;
    finalPass.uniforms.uFocus.value = portrait ? 0.45 : 0.42; finalPass.uniforms.uBand.value = portrait ? 0.3 : 0.26;
  }

  /* ---------------- per frame ---------------- */
  let clock = 0, ready = false, fpsAcc = 0, fpsN = 0, lowT = 0;
  const wp = new THREE.Vector3(), pq = new THREE.Quaternion(), yq = new THREE.Quaternion();
  function update(dt, noRender) {
    if (!ready) return;
    const rdt = Math.min(0.05, Math.max(0, dt || 0)); clock += rdt; const t = clock;
    if (!O.fixedQuality) { fpsAcc += rdt; fpsN++; if (fpsAcc > 1) { const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; if (fps < 40 && renderScale > 0.75) { if (++lowT > 2) { lowT = 0; renderScale = Math.max(0.75, renderScale - 0.15); resize(true); } } else lowT = 0; } }
    for (let i = seq.length - 1; i >= 0; i--) if (clock - seq[i].t0 >= seq[i].at) { const q = seq.splice(i, 1)[0]; q.f(); }
    // light counter
    if (shownLight !== state.light) { const d = state.light - shownLight; shownLight += Math.sign(d) * Math.max(1, Math.ceil(Math.abs(d) * rdt * 4)); if (Math.sign(state.light - shownLight) !== Math.sign(d)) shownLight = state.light; elN.textContent = shownLight; if (d < 0) elLight.classList.add('bump'); } else elLight.classList.remove('bump');
    // dusk comes slowly
    night = lerp(night, nightTarget(), 1 - Math.exp(-rdt * (nightOverride != null ? 6 : 0.6))); applyNight(night);
    updateBoy(rdt, t);
    if (focusT > 0) focusT -= rdt;
    placeCamera(rdt, false);
    shake = Math.max(0, shake - rdt * 1.2); flash = Math.max(0, flash - rdt * 1.1); finalPass.uniforms.uFlash.value = flash * 0.25;
    // rising things
    for (const s of slots.values()) {
      if (s.rise != null) { s.rise += rdt / 1.15; const k = Math.min(1, s.rise), e = easeOutBack(k);
        s.group.position.y = -s.topY * 1.05 * (1 - e); const sq = 1 + Math.sin(k * Math.PI) * 0.12; s.group.scale.set(lerp(0.85, 1, e) / Math.sqrt(sq), lerp(0.6, 1, e) * sq, lerp(0.85, 1, e) / Math.sqrt(sq));
        if (rnd() < 0.5 && k < 0.8) puff(s.x + (rnd() - 0.5) * s.it.r * 2, 0.1, s.z + (rnd() - 0.5) * s.it.r * 2, 1, 1.2);
        if (k >= 1) { s.rise = null; s.group.position.y = 0; s.group.scale.set(1, 1, 1); if (s.old) { root.remove(s.old); s.old = null; } } }
      // slot markers: an empty spot glows with a light orb and a plus; a built thing that can grow shows a small orb with an arrow
      const can = s.level < MAX_LEVEL && state.light >= s.it.cost[s.level], empty = s.level === 0, show = !s.busy && s.level < MAX_LEVEL && (empty || can);
      s.ring.visible = empty && !s.busy; s.ring.material.opacity = (can ? 0.6 : 0.3) + Math.sin(t * 3 + s.x) * 0.12; s.ring.rotation.y = t * 0.3;
      s.orb.visible = show; s.halo.visible = show && can;
      const by = (empty ? 1.4 : s.topY + 0.7) + Math.sin(t * 2.4 + s.x) * 0.15, sz = empty ? (can ? 0.85 : 0.7) : 0.62;
      s.orb.material.map = empty ? T.orbPlus : T.orbUp; s.orb.material.opacity = can ? 1 : 0.6; s.orb.position.set(s.x, by, s.z); s.orb.scale.setScalar(sz * (1 + Math.sin(t * 4 + s.z) * 0.04));
      s.halo.position.copy(s.orb.position); s.halo.scale.setScalar(sz * 2.4);
      if (show && can && rnd() < rdt * 2.5) sparkle(s.x + (rnd() - 0.5) * s.it.r * 1.4, 0.2, s.z + (rnd() - 0.5) * s.it.r * 1.4, 1, 0.3);
    }
    // painted pictures face the camera
    for (const b of bills) { b.getWorldPosition(wp); const yaw = Math.atan2(camera.position.x - wp.x, camera.position.z - wp.z);
      if (b.parent && b.parent !== scene) { b.parent.getWorldQuaternion(pq); yq.setFromAxisAngle(up, yaw); b.quaternion.copy(pq.invert().multiply(yq)); } else b.rotation.set(0, yaw, 0); }
    for (const o of ticks) o.userData.tick(t, rdt, night);
    const nb = smooth(0.35, 0.95, night);
    for (const g of glows) { const d = g.userData.glow; g.material.opacity = clamp(d.base + d.night * nb, 0, 1.2) * (1 + Math.sin(t * 11 + d.ph) * d.flick * 0.5 + Math.sin(t * 23 + d.ph * 2) * d.flick * 0.5); }
    const camp = slots.get('campfire'); fireLight.intensity = camp && camp.level ? (4 + camp.level * 2) * lerp(0.7, 1.3, nb) * (1 + Math.sin(t * 13) * 0.08 + Math.sin(t * 29) * 0.05) : 0;
    updateParts(rdt);
    // sun, shadows
    sun.position.copy(camT).addScaledVector(SUN, 70); sun.target.position.copy(camT); sun.target.updateMatrixWorld();
    if (sunGlow) { const sp = camera.position.clone().addScaledVector(SUN.clone().setY(SUN.y * 0.9).normalize(), 560); sunGlow.position.copy(sp); const ss = lerp(170, 230, night); sunGlow.scale.set(ss, ss, 1);
      sunGlow.material.color.setRGB(2.4, lerp(1.8, 1.0, night), lerp(1.1, 0.7, night)); }
    const sp = camera.position.clone().addScaledVector(SUN, 500).project(camera);
    finalPass.uniforms.uSun.value.set(sp.x * 0.5 + 0.5, sp.y * 0.5 + 0.5, sp.z < 1 && Math.abs(sp.x) < 1.6 && sp.y < 1.8 ? 1 - night * 0.6 : 0);
    finalPass.uniforms.uTime.value = t; if (sky) sky.material.uniforms.time.value = t;
    sky && sky.position.set(camera.position.x, 0, camera.position.z); bands.forEach((m) => m.position.set(camera.position.x * 0.9, 0, camera.position.z * 0.5));
    if (!noRender) composer.render(rdt);
  }
  function resize(keep) { const s = size(); VW = s.w; VH = s.h; renderer.setPixelRatio(renderScale); renderer.setSize(VW, VH); composer.setPixelRatio(renderScale); composer.setSize(VW, VH);
    camera.aspect = VW / VH; camera.updateProjectionMatrix(); finalPass.uniforms.uRes.value.set(VW * renderScale, VH * renderScale); if (!keep) placeCamera(0, true); }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resize()) : null; if (ro) ro.observe(container); else window.addEventListener('resize', resize);

  const readyP = (async () => {
    await loadArt(); makeMaterials(); cutArt(); makeGround(); makeSky(); makeSun(); makeScenery(); makeSlots(); makeBoy(); collect(); rebuildGrid();
    night = nightTarget(); applyNight(night); shownLight = state.light | 0; elN.textContent = shownLight; refreshHud(); resize(); ready = true;
  })();

  function dispose() {
    ready = false; el.removeEventListener('pointerdown', onDown); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('keydown', onKey);
    if (ro) ro.disconnect(); else window.removeEventListener('resize', resize); hud.remove();
    scene.traverse((o) => { if (o.geometry && !disposables.includes(o.geometry)) o.geometry.dispose(); if (o.material && !disposables.includes(o.material)) [].concat(o.material).forEach((m) => m.dispose()); });
    disposables.forEach((d) => d.dispose && d.dispose()); rt.dispose(); composer.dispose && composer.dispose();
    if (ownRenderer) { renderer.dispose(); renderer.domElement.remove(); }
  }
  return {
    update, dispose, ready: readyP,
    setLight(n) { state.light = Math.max(0, n | 0); refreshHud(); },
    getState: () => ({ light: state.light, built: Object.assign({}, state.built), runner }),
    debug: { advance: (sec) => { for (let i = 0; i < Math.round(sec * 60); i++) update(1 / 60, true); }, clock: () => clock, scene, slots, boy, camera, walkTo, openCard, closeCard, build, tap: (id) => { const s = slots.get(id); if (s) { const p = new THREE.Vector3(s.x, 0.8, s.z).project(camera); const r = el.getBoundingClientRect(); tap(r.left + (p.x * 0.5 + 0.5) * r.width, r.top + (-p.y * 0.5 + 0.5) * r.height); } },
      setNight: (k) => { nightOverride = k; }, setPan: (x, z) => pan.set(x, z), audio: AU, renderer },
  };
}
