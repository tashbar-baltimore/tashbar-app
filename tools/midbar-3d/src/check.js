// THE LOOK CHECKS (Game Kit plan, section 5; HoS 2026-12-03: "I don't need to ask you 1,000 times to fix it").
// When a test switches them on (MD3.check(true)), the game writes down what a boy would hear and see, in game seconds:
// every recorded sound and English line, every gate and when he reaches it, how big and how clear the door letters are on the
// screen, any plain shape drawn in code that is on screen, the draw calls, and every "new thing" (for the variety rule).
// tools/game-check/check.js plays the game and turns this log into the report. Off for boys: nothing is recorded.
import * as THREE from 'three';

export const CK = { on: false, ev: [], gates: [], shapes: {}, frames: 0, maxCalls: 0, maxTris: 0, now: () => 0,
  reset() { this.ev = []; this.gates = []; this.shapes = {}; this.frames = 0; this.maxCalls = 0; this.maxTris = 0; },
  add(k, o) { if (this.on) this.ev.push(Object.assign({ k, t: +this.now().toFixed(2) }, o || {})); },
  /* something new for the boy (a new place, look, danger, event); the variety rule counts these */
  fresh(what) { this.add('new', { what: typeof what === 'string' ? what : String(what && (what.name || what.kind || what.id) || JSON.stringify(what)) }); } };

const ray = new THREE.Raycaster(), v = new THREE.Vector3(), v2 = new THREE.Vector3(), fr = new THREE.Frustum(), pm = new THREE.Matrix4();
const LETTER_H = 0.46;   /* the letter's height on a door, as a share of the door's height */
function shown(o) { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; }
function inside(o, root) { for (let p = o; p; p = p.parent) if (p === root) return true; return false; }
/* a plain shape drawn in code: a mesh with no picture on it and no special shader (glows and light shafts are not shapes) */
function plain(m) { const ms = Array.isArray(m.material) ? m.material : [m.material];
  return ms.some((x) => x && !x.map && !x.isShaderMaterial && !x.isSpriteMaterial && x.blending !== THREE.AdditiveBlending && x.visible !== false && !(x.transparent && x.opacity < 0.05) && !x.wireframe); }

/* each drawn frame: the doors ahead (size on screen, anything in front), plain shapes on screen (once a game second), the draw calls */
export function ckFrame(scene, camera, renderer, walls, P, DH) {
  if (!CK.on) return; CK.frames++; const W = renderer.domElement.clientWidth, H = renderer.domElement.clientHeight, t = CK.now();
  /* every draw of this frame (the game may draw more than once a frame), then start counting again */
  renderer.info.autoReset = false; const info = renderer.info.render; CK.maxCalls = Math.max(CK.maxCalls, info.calls); CK.maxTris = Math.max(CK.maxTris, info.triangles); renderer.info.reset();
  walls.forEach((w) => { const g = CK.gates.find((x) => x.w === w); if (!g || g.arrive != null) return;
    const front = w.z + 0.75, dist = P.z - front; if (dist < 0.5) { g.arrive = t; CK.add('arrive', { n: g.n }); return; }
    if (w.cleared || !w.doors.length || dist > 70) return;
    let minPx = 1e9; const hid = [];
    w.doors.forEach((d) => { if (!d.door) return; d.door.getWorldPosition(v); v.z += 0.1; const top = v2.copy(v); top.y += DH * LETTER_H / 2; const a = v.clone(); a.y -= DH * LETTER_H / 2;
      a.project(camera); top.project(camera); const px = Math.abs(top.y - a.y) / 2 * H, off = Math.abs(a.x) > 1 || a.z > 1 || top.y > 1; minPx = Math.min(minPx, off ? 0 : px);
      ray.camera = camera; ray.set(camera.position, v.clone().sub(camera.position).normalize()); const far = camera.position.distanceTo(v); ray.far = far - 0.4;
      const hit = ray.intersectObjects(scene.children, true).find((h) => shown(h.object) && !inside(h.object, d.slot) && !(h.object.material && h.object.material.blending === THREE.AdditiveBlending) && !h.object.isSprite);
      if (hit) hid.push(hit.object.userData.ck || hit.object.name || hit.object.geometry && hit.object.geometry.type || 'thing'); });
    g.samples.push([+t.toFixed(2), Math.round(minPx), hid.length ? hid.join('+') : '']); });
  if (Math.floor(t) !== CK.lastSec) { CK.lastSec = Math.floor(t); camera.updateMatrixWorld(); pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); fr.setFromProjectionMatrix(pm);
    scene.traverse((o) => { if (!(o.isMesh || o.isInstancedMesh) || !shown(o) || !plain(o)) return; if (!o.frustumCulled && !o.isInstancedMesh) { /* always drawn: check its box */ }
      try { if (o.geometry && !o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); if (!fr.intersectsObject(o)) return; } catch (e) { return; }
      o.getWorldPosition(v); if (v.distanceTo(camera.position) > 160) return;
      const ms = Array.isArray(o.material) ? o.material[0] : o.material, key = (o.userData.ck || o.geometry.type.replace('Geometry', '')) + ' #' + (ms.color ? ms.color.getHexString() : '?');
      CK.shapes[key] = (CK.shapes[key] || 0) + 1; }); }
}
export function ckGate(w, n, item, clip) { if (!CK.on) return; CK.gates.push({ w, n, item, clip, made: +CK.now().toFixed(2), samples: [] }); CK.add('gate', { n, item, clip: clip || '' }); }
/* the log a test reads (walls left out) */
export function ckReport() { return { ev: CK.ev, gates: CK.gates.map((g) => ({ n: g.n, item: g.item, clip: g.clip, made: g.made, arrive: g.arrive, samples: g.samples })), shapes: CK.shapes, maxCalls: CK.maxCalls, maxTris: CK.maxTris, frames: CK.frames }; }
