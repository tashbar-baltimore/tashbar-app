/* Sky Command: the earned planes' paint. Recolors only the red parts of the ONE approved model (art/models/game-plane-2.glb):
   its vertex colors, flat colors and texture pixels. This is a repaint, not a new plane model; the earned planes' own models are
   still owed (docs/art-orders/G-HOVER-SKY.md rows 4-6, a model builder's job). Same rule as the race page's repaint(). */
import GFX from '../../stage/gfx-kit.js';
const THREE = GFX.THREE, cache = new Map();
const red = (r, g, b) => r > g + 0.18 && r > b + 0.18;
export function paintPlane(root, tint) {
  const tc = new THREE.Color(tint);
  root.traverse((o) => { if (!o.isMesh || !o.material) return; const m = o.material = o.material.clone();
    const vc = o.geometry && o.geometry.attributes.color;
    if (vc) { o.geometry = o.geometry.clone(); const a = o.geometry.attributes.color; for (let i = 0; i < a.count; i++) { const r = a.getX(i), g = a.getY(i), b = a.getZ(i); if (red(r, g, b)) { const l = Math.min(1.25, r * 1.35); a.setXYZ(i, tc.r * l, tc.g * l, tc.b * l); } } a.needsUpdate = true; }
    if (!m.map) { if (red(m.color.r, m.color.g, m.color.b)) m.color.copy(tc); return; }
    const img = m.map.image; if (!img || !img.width) return;
    let t = cache.get(img); if (!t) { const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, cv.width, cv.height), p = d.data;
      for (let i = 0; i < p.length; i += 4) { const r = p[i] / 255, g = p[i + 1] / 255, b = p[i + 2] / 255; if (!red(r, g, b)) continue; const l = Math.min(1.25, r * 1.35); p[i] = Math.min(255, tc.r * 255 * l); p[i + 1] = Math.min(255, tc.g * 255 * l); p[i + 2] = Math.min(255, tc.b * 255 * l); }
      x.putImageData(d, 0, 0); t = m.map.clone(); t.image = cv; t.needsUpdate = true; cache.set(img, t); }
    m.map = t; });
}
