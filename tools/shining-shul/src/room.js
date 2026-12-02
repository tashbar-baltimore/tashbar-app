// THE SHINING SHUL: the room. The shul picture (art/pics ss-shul-dawn, crossfading to ss-shul-sun as the light climbs) fills the screen like a
// stage set; on it, in three.js: the lamps' glow (each right moment lights one), drifting dust in the light, the chazzan at the amud once the
// minyan is here, a burst of sparkles on a right answer, and the big moment: the windows blaze and sunbeams fall into the room.
// Cheap for a Chromebook: one orthographic camera, unlit sprites and planes only, no shadows, pixel ratio at most 1.25, nothing made each frame.
import * as THREE from 'three';
import { pic } from '../../midbar-3d/src/art.js';

export const V = { t: 0, sun: 0, light: 0, lit: [], blaze: 0, chazzan: 0, zoom: 1, panX: 0, panY: 0, gold: 0 };
export let renderer = null, camera = null;
let scene = null, bgD = null, bgS = null, chz = null, motes = null, goldVeil = null;
const W = 16, H = 9;   // the picture is 1600x900: 1 unit = 100 px
const px = (x, y) => [x / 100 - W / 2, H / 2 - y / 100];
/* where the light lives in the picture (pixels of the 1600x900 original) */
export const LAMPS = [[466, 300, 1.6], [1158, 300, 1.6], [806, 92, 2.0], [806, 640, 4.2], [480, 760, 3.6], [1130, 760, 3.6]];
const WINDOWS = [[110, 260, 1.9, 4.6], [285, 315, 1.3, 3.2], [1335, 315, 1.3, 3.2], [1500, 260, 1.9, 4.6]];
const glows = [], wins = [], beams = [], bursts = [];

function tex(src) { const t = new THREE.Texture(src); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return tex(c); }
/* a frame of the effects sheet (ss-fx: ring, sparkles, sunbeam, glow), or a soft glow made in code if the picture is not here */
function fx(i) {
  const im = pic('ss-fx');
  if (im) return canvasTex(256, 256, (x) => { const fw = im.naturalWidth / 4; x.drawImage(im, fw * i + 6, 6, fw - 12, im.naturalHeight - 12, 0, 0, 256, 256); });
  return canvasTex(128, 128, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,230,160,1)'); g.addColorStop(0.35, 'rgba(255,180,80,.55)'); g.addColorStop(1, 'rgba(255,150,40,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
}
const add = (map, op) => new THREE.SpriteMaterial({ map, transparent: true, opacity: op || 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false });

export function initRoom(el) {
  renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(1.25, window.devicePixelRatio || 1)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  el.appendChild(renderer.domElement);
  scene = new THREE.Scene(); scene.background = new THREE.Color(0x24140a);
  camera = new THREE.OrthographicCamera(-8, 8, 4.5, -4.5, 0.1, 50); camera.position.set(0, 0, 10);
  const dawn = pic('ss-shul-dawn'), sun = pic('ss-shul-sun');
  const plane = (im, z, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: im ? tex(im) : null, color: im ? 0xffffff : 0x6a3c1c, transparent: op < 1, opacity: op, depthWrite: false })); m.position.z = z; scene.add(m); return m; };
  bgD = plane(dawn, 0, 1);
  if (!dawn) { const g = canvasTex(64, 256, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a2414'); gr.addColorStop(0.6, '#7a4a22'); gr.addColorStop(1, '#4a2a14'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }); bgD.material.map = g; bgD.material.color.set(0xffffff); }
  bgS = plane(sun, 0.01, 0); bgS.visible = !!sun;
  const glowT = fx(3), beamT = fx(2);
  LAMPS.forEach(([x, y, s]) => { const sp = new THREE.Sprite(add(glowT)); const [X, Y] = px(x, y); sp.position.set(X, Y, 1); sp.scale.set(s, s * 0.8, 1); scene.add(sp); glows.push(sp); });
  WINDOWS.forEach(([x, y, w, h]) => { const sp = new THREE.Sprite(add(glowT)); const [X, Y] = px(x, y); sp.position.set(X, Y, 1.1); sp.scale.set(w * 1.6, h * 1.2, 1); scene.add(sp); wins.push(sp);
    const b = new THREE.Sprite(add(beamT)); b.position.set(X + (X < 0 ? 2.4 : -2.4), Y - 2.2, 1.2); b.scale.set(x < 800 ? 6 : -6, 6, 1); scene.add(b); beams.push(b); });
  /* the chazzan at the amud, in front of the bimah (fades in when the minyan is here) */
  const cz = pic('ss-chazzan');
  if (cz) { const h = 4.2, w = h * cz.naturalWidth / cz.naturalHeight; chz = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(cz), transparent: true, opacity: 0, depthWrite: false }));
    const [X, Y] = px(880, 800); chz.position.set(X, Y + h / 2, 0.5); scene.add(chz); }
  /* dust floating in the light */
  const N = 140, pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * W; pos[i * 3 + 1] = (Math.random() - 0.5) * H; pos[i * 3 + 2] = 2; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  motes = new THREE.Points(g, new THREE.PointsMaterial({ size: 3, sizeAttenuation: false, color: 0xffd890, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(motes);
  /* sparkle bursts (a small pool, reused) */
  const sparkT = fx(1); for (let i = 0; i < 4; i++) { const sp = new THREE.Sprite(add(sparkT)); sp.position.z = 3; sp.userData.t = 9; scene.add(sp); bursts.push(sp); }
  /* the gold pause: the room goes soft gold while he is shown how */
  goldVeil = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, H * 2), new THREE.MeshBasicMaterial({ color: 0xffc860, transparent: true, opacity: 0, depthWrite: false })); goldVeil.position.z = 4; scene.add(goldVeil);
  resize(); window.addEventListener('resize', resize);
}
/* the picture covers the screen (like a photo on a wall), zoomed in a little more on a tall phone so the bimah stays in the middle */
function resize() { if (!renderer) return; const w = window.innerWidth, h = window.innerHeight; renderer.setSize(w, h, false); frame(); }
function frame() { const a = window.innerWidth / Math.max(1, window.innerHeight); let vw = W, vh = W / a; if (vh > H) { vh = H; vw = H * a; }
  vw /= V.zoom; vh /= V.zoom; const cx = Math.max(-W / 2 + vw / 2, Math.min(W / 2 - vw / 2, V.panX)), cy = Math.max(-H / 2 + vh / 2, Math.min(H / 2 - vh / 2, V.panY));
  camera.left = cx - vw / 2; camera.right = cx + vw / 2; camera.top = cy + vh / 2; camera.bottom = cy - vh / 2; camera.updateProjectionMatrix(); }
export function burst(i) { const b = bursts.find((s) => s.userData.t > 1) || bursts[0]; const L = LAMPS[Math.max(0, Math.min(LAMPS.length - 1, i))]; const [X, Y] = px(L[0], L[1]); b.position.set(X, Y, 3); b.userData.t = 0; }
export function burstAt(x, y) { const b = bursts.find((s) => s.userData.t > 1) || bursts[0]; const [X, Y] = px(x, y); b.position.set(X, Y, 3); b.userData.t = 0; }
const k = (dt, r) => 1 - Math.exp(-dt * r);
export function stepRoom(dt, reduce) {
  V.t += dt;
  bgS.material.opacity += (V.sun - bgS.material.opacity) * k(dt, 1.2);
  glows.forEach((g, i) => { const on = V.lit[i] ? 1 : 0, flick = reduce ? 0 : 0.06 * Math.sin(V.t * 2.3 + i * 1.7); g.material.opacity += ((on ? 0.85 + flick : 0.05) - g.material.opacity) * k(dt, 2.5); });
  wins.forEach((w, i) => { w.material.opacity += (V.blaze * (0.9 + (reduce ? 0 : 0.08 * Math.sin(V.t * 1.3 + i))) - w.material.opacity) * k(dt, 1.5); });
  beams.forEach((b) => { b.material.opacity += (V.blaze * 0.75 - b.material.opacity) * k(dt, 1.0); });
  if (chz) chz.material.opacity += (V.chazzan - chz.material.opacity) * k(dt, 2);
  goldVeil.material.opacity += (V.gold * 0.28 - goldVeil.material.opacity) * k(dt, 5);
  if (!reduce) { const p = motes.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + dt * (0.05 + (i % 5) * 0.02), x = p.getX(i) + Math.sin(V.t * 0.5 + i) * dt * 0.05; if (y > H / 2) y = -H / 2; p.setXY(i, x, y); } p.needsUpdate = true; }
  motes.material.opacity = 0.18 + 0.4 * Math.max(V.light, V.blaze);
  bursts.forEach((b) => { const t = b.userData.t; if (t > 1) { b.visible = false; return; } b.visible = true; b.userData.t += dt / 1.1; const s = 1 + t * 2.4; b.scale.set(s, s, 1); b.material.opacity = (1 - t) * (reduce ? 0.6 : 1); });
  frame();
}
export function render() { renderer.render(scene, camera); }
/* adaptive quality: below 45 frames a second, draw fewer pixels */
let fpsT = 0, fpsN = 0, scale = 1;
export function quality(dt) { fpsT += dt; fpsN++; if (fpsT < 2) return; const f = fpsN / fpsT; fpsT = 0; fpsN = 0;
  if (f < 45 && scale > 0.6) { scale -= 0.15; renderer.setPixelRatio(Math.min(1.25, window.devicePixelRatio || 1) * scale); resize(); } }
