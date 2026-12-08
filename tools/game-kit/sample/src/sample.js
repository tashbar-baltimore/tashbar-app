// THE LOOK SAMPLES (Game Kit plan, Phase 1; docs/games/GAME-KIT-PLAN.md section 3). One 32-second run of World 1, the same path,
// the same three gates, the same boy, drawn two ways, so the HoS picks the look by seeing it:
//   ?look=A  a real 3D world: ground, dunes, walls, towers, doors and rocks are 3D shapes with painted surfaces that repeat
//            seamlessly (made from the school's painted wall picture), lit by one sun with real shadows; the camera may move.
//   ?look=B  a painted world for one fixed camera: every picture is seen straight on, the camera never turns.
// Both follow docs/games/ART-BIBLE.md. Pictures come from the shared art library (packed in by build.js). Nothing is saved.
// window.KIT: go(t) draws the moment t seconds into the run (for recording a video frame by frame), check() the look-check numbers.
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const LOOK = /look=b/i.test(location.search) ? 'B' : 'A', RUN_S = 32, SPEED = 9.5, LANES = [-3.1, 0, 3.1];
const DW = 2.55, DH = 4.0, WH = 5.6, WT = 1.5, BOY_H = 1.75;
/* the letter's height on a door, as a share of the door (measured from the font when the doors are drawn; the look check uses it) */
let GLYPH = 0.45;
const HEB = "'KitHeb','Frank Ruhl Libre',serif", LAT = "'Trebuchet MS','Segoe UI',system-ui,Arial,sans-serif";
/* the three gates: where, which doors, which one is right (the same in both looks) */
const GATES = [{ z: -80, say: 'Beis', doors: ['א', 'ג', 'בּ'], ok: 2 }, { z: -170, say: 'Gimmel', doors: ['ג', 'ד', 'ה'], ok: 0 }, { z: -258, say: 'Dalet', doors: ['ה', 'ד', 'ב'], ok: 1 }];

/* ---------------- pictures from the art library (assets.js) ---------------- */
const IMG = {};
function load(name) { return new Promise((res) => { const s = (window.KIT_ASSETS || {})[name]; if (!s) return res(null); const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = 'data:image/webp;base64,' + s; }); }
async function loadAll(bases) { for (const b of bases) { const n = (window.KIT_ASSETS || {})[b] ? [b] : [b + '-1', b + '-2']; const ims = await Promise.all(n.map(load)); if (ims.every(Boolean)) IMG[b] = ims; } }
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function joined(b) { const p = IMG[b]; if (!p) return null; if (p._j) return p._j; const c = cv(p.reduce((a, im) => a + im.naturalWidth, 0), p[0].naturalHeight), x = c.getContext('2d'); let at = 0; p.forEach((im) => { x.drawImage(im, at, 0); at += im.naturalWidth; }); return (p._j = c); }
function crop(b, r) { const j = joined(b), c = cv(r[2], r[3]); c.getContext('2d').drawImage(j, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); return bleed(c); }
/* a cut-out's see-through pixels take the colour of the picture next to them, so it never gets a dark rim when seen small */
function bleed(c) { if (c._bled) return c; const w = c.width, h = c.height, x = c.getContext('2d'), im = x.getImageData(0, 0, w, h), d = im.data;
  const b = cv(w, h), bx = b.getContext('2d'); bx.filter = 'blur(6px)'; for (let i = 0; i < 4; i++) bx.drawImage(c, 0, 0); bx.filter = 'none'; bx.drawImage(c, 0, 0); const bd = bx.getImageData(0, 0, w, h).data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 250) { const a = bd[i + 3] || 1; d[i] = bd[i] * 255 / a; d[i + 1] = bd[i + 1] * 255 / a; d[i + 2] = bd[i + 2] * 255 / a; }
  x.putImageData(im, 0, 0); c._bled = 1; return c; }
function tex(c, wrap) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ---------------- painted surfaces that repeat with no seam (Look A) ---------------- */
/* soft noise that wraps around (so the texture tiles) */
function wrapNoise(n, cells, s) { const g = []; for (let i = 0; i < cells * cells; i++) g.push(rnd()); const o = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const fx = x / n * cells, fy = y / n * cells, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const a = g[(y0 % cells) * cells + x0 % cells], b = g[(y0 % cells) * cells + (x0 + 1) % cells], c = g[((y0 + 1) % cells) * cells + x0 % cells], d = g[((y0 + 1) % cells) * cells + (x0 + 1) % cells];
    o[y * n + x] = (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy) * s; } return o; }
function noiseCanvas(n, base, layers, extra) { const c = cv(n, n), x = c.getContext('2d'), im = x.createImageData(n, n), L = layers.map(([cells, s]) => wrapNoise(n, cells, s));
  for (let i = 0; i < n * n; i++) { let v = 0; L.forEach((l) => { v += l[i]; }); const k = i * 4; im.data[k] = base[0] + v * base[3]; im.data[k + 1] = base[1] + v * base[4]; im.data[k + 2] = base[2] + v * base[5]; im.data[k + 3] = 255; }
  x.putImageData(im, 0, 0); if (extra) extra(x, n); return c; }
/* sand: warm grain with wind ripples */
function sandCanvas() { return noiseCanvas(512, [206, 124, 50, 56, 40, 18], [[4, 0.5], [16, 0.35], [64, 0.25], [256, 0.2]], (x, n) => {
  for (let k = 0; k < 2; k++) for (let i = 0; i < 46; i++) { const y = (i / 46) * n + rnd() * 6; x.strokeStyle = `rgba(${rnd() < 0.5 ? '255,226,170' : '150,90,40'},${0.08 + rnd() * 0.1})`; x.lineWidth = 1.5 + rnd() * 2.5; x.beginPath();
    for (let s = 0; s <= 16; s++) { const px = s / 16 * n, py = y + Math.sin(s / 16 * Math.PI * 2 * 2 + i) * 5; s ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); } }); }
/* sandstone blocks: a running bond of blocks, each painted with a patch of the school's wall picture, light from the top left */
function stoneCanvas() { const n = 1024, c = cv(n, n), x = c.getContext('2d'), src = joined('dash-wall-stone'), rows = 6, rh = n / rows;
  x.fillStyle = '#7a4a22'; x.fillRect(0, 0, n, n);
  for (let r = 0; r < rows; r++) { let at = -rnd() * 160; const y = r * rh;
    while (at < n) { const w = 130 + rnd() * 170, bx = Math.min(at + w, n) - at; const block = (dx) => { const g = 5;
        const sx = 60 + rnd() * 1700, sy = 290 + rnd() * 120; x.save(); x.beginPath(); x.roundRect(dx + g, y + g, w - 2 * g, rh - 2 * g, 10); x.clip();
        if (src) x.drawImage(src, sx, sy, 90, 60, dx, y, w, rh); x.fillStyle = `rgba(${rnd() < 0.5 ? '255,210,150' : '120,70,30'},${rnd() * 0.18})`; x.fillRect(dx, y, w, rh);
        const hl = x.createLinearGradient(dx, y, dx, y + rh); hl.addColorStop(0, 'rgba(255,235,190,.35)'); hl.addColorStop(0.12, 'rgba(255,235,190,0)'); hl.addColorStop(0.86, 'rgba(80,40,10,0)'); hl.addColorStop(1, 'rgba(80,40,10,.38)'); x.fillStyle = hl; x.fillRect(dx, y, w, rh); x.restore(); };
      block(at); if (at + w > n) block(at - n); if (at < 0) block(at + n); at += w; void bx; } }
  return c; }
/* wooden doors: planks with grain and iron bands */
function woodCanvas() { const c = noiseCanvas(256, [120, 72, 36, 50, 30, 16], [[2, 0.4], [32, 0.3]], (x, n) => { for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(40,20,5,.55)'; x.fillRect(i * n / 4, 0, 3, n); }
  for (let i = 0; i < 60; i++) { x.strokeStyle = `rgba(60,30,10,${0.1 + rnd() * 0.2})`; x.lineWidth = 1; const px = rnd() * n; x.beginPath(); x.moveTo(px, 0); x.bezierCurveTo(px + 6, n / 3, px - 6, n * 2 / 3, px, n); x.stroke(); } }); return c; }
/* rough desert rock */
function rockCanvas() { return noiseCanvas(256, [176, 104, 62, 80, 60, 40], [[4, 0.5], [16, 0.4], [64, 0.3]], (x, n) => { for (let i = 0; i < 26; i++) { const y = rnd() * n; x.strokeStyle = `rgba(${rnd() < 0.5 ? '90,50,25' : '250,210,160'},${0.15 + rnd() * 0.2})`; x.lineWidth = 1 + rnd() * 3; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(n / 3, y + 8, n * 2 / 3, y - 8, n, y); x.stroke(); } }); }
/* the path: the school's painted path (pebble lines, footprints), the painted rocks at its edges left out; tiles along the run */
function pathCanvas() { const img = joined('dash-path'); if (!img) return null; const k = img.width / 1024, c = cv(768, 1024), x = c.getContext('2d'), H = img.height;
  const put = (sx, sw, dx, dw) => x.drawImage(img, sx * k, 0, sw * k, H, dx, 0, dw, 1024); put(395, 230, 0, 204); put(282, 108, 200, 108); put(400, 210, 304, 160); put(626, 108, 460, 108); put(420, 230, 564, 204);
  const e = x.createLinearGradient(0, 0, 768, 0); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(0.1, 'rgba(0,0,0,0)'); e.addColorStop(0.9, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = e; x.fillRect(0, 0, 768, 1024); return c; }
function radial(stops, n = 128) { const c = cv(n, n), x = c.getContext('2d'), g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); stops.forEach(([a, b]) => g.addColorStop(a, b)); x.fillStyle = g; x.fillRect(0, 0, n, n); return c; }

/* ---------------- the door: the school's plaque picture with the letter carved in, big ---------------- */
function plaque(x, W, Hh, kind) { const src = joined('dash-plaques'), b = [[14, 74, 654, 365], [696, 75, 657, 362], [1380, 76, 654, 361]][kind], k = 110, kd = 96;
  const sx = [b[0], b[0] + k, b[0] + b[2] - k, b[0] + b[2]], sy = [b[1], b[1] + k, b[1] + b[3] - k, b[1] + b[3]], dx = [0, kd, W - kd, W], dy = [0, kd, Hh - kd, Hh];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) x.drawImage(src, sx[i], sy[j], sx[i + 1] - sx[i], sy[j + 1] - sy[j], dx[i], dy[j], dx[i + 1] - dx[i], dy[j + 1] - dy[j]); }
function doorCanvas(letter) { const W = 384, Hh = 564, c = cv(W, Hh), x = c.getContext('2d'); plaque(x, W, Hh, 0);
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.direction = 'rtl'; let fs = Hh * 0.8; x.font = `700 ${fs}px ${HEB}`;
  let m = x.measureText('ב'); const gh = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, want = Hh * 0.6; fs *= want / gh; x.font = `700 ${fs}px ${HEB}`; m = x.measureText(letter);
  const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight; if (w > W * 0.8) { fs *= W * 0.8 / w; x.font = `700 ${fs}px ${HEB}`; }
  m = x.measureText('ב'); GLYPH = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / Hh * 0.86; const base = Hh / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  x.fillStyle = 'rgba(255,240,205,.95)'; x.fillText(letter, W / 2 + 5, base + 6); x.fillStyle = '#3d2208'; x.fillText(letter, W / 2, base); return c; }
function roomCanvas(ok) { const j = joined('dash-door-rooms'); if (!j) return null; const i = ok ? 1 : 2, c = cv(256, 575); c.getContext('2d').drawImage(j, i * 512, 96, 512, 575, 0, 0, 256, 575); return c; }

/* ---------------- the stage ---------------- */
const W = window.innerWidth, H = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(W, H); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = LOOK === 'A'; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(LOOK === 'A' ? 58 : 52, W / H, 0.1, 1200);
const far = new THREE.Group(); scene.add(far);   /* the far pictures travel with the camera (they are at the horizon) */
const sway = [], gates = [], dust = [];
let boy, boyT, blob;

/* a picture standing up, facing +z (toward the camera); its bottom centre at the origin */
const TEXC = new WeakMap();
function flat(c, w, h, o = {}) { let t = c.isTexture ? c : TEXC.get(c); if (!t) { t = tex(c); TEXC.set(c, t); } const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: o.alpha || 0.4, depthWrite: true, fog: o.fog !== false, side: THREE.DoubleSide }));
  m.geometry.translate(0, h / 2, 0); if (o.lit) { m.material = new THREE.MeshLambertMaterial({ map: t, transparent: true, alphaTest: o.alpha || 0.4, side: THREE.DoubleSide }); } return m; }
/* a painted backdrop on a slice of a circle around the camera, so it is always seen straight on */
function arc(c, r, deg, y, h, o = {}) { const t = tex(c); const g = new THREE.CylinderGeometry(r, r, h, 64, 1, true, Math.PI - deg / 2 * Math.PI / 180, deg * Math.PI / 180);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, side: THREE.BackSide, fog: false }));
  t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; m.position.y = y + h / 2; m.renderOrder = o.order || 0; far.add(m); return m; }
const PROPC = {};
function prop(i, h) { const b = PROPBOX[i]; return { c: PROPC[i] || (PROPC[i] = crop('dash-props-oasis', b)), w: h * b[2] / b[3], h }; }

function sky() {
  const s = joined('dash-w1-sky'); const sc = cv(s.width, s.height); sc.getContext('2d').drawImage(s, 0, 0);
  const px = sc.getContext('2d').getImageData(s.width / 2, s.height - 20, 1, 1).data, hz = new THREE.Color(`rgb(${px[0]},${px[1]},${px[2]})`);
  scene.background = hz; scene.fog = new THREE.Fog(hz, LOOK === 'A' ? 90 : 70, LOOK === 'A' ? 430 : 330);
  if (LOOK === 'A') { arc(s, 600, 120, -60, 640, { order: -3 }); arc(joined('dash-w1-far'), 520, 110, -30, 200, { order: -2 }); arc(joined('dash-w1-dunes'), 420, 100, -18, 110, { order: -1 }); arc(joined('dash-w1-mid'), 330, 70, -10, 82, { order: 0 }); }
  else { const add = (c, w, h, y, z, ord) => { const m = flat(c, w, h, { fog: false, alpha: 0.05 }); m.position.set(0, y, z); m.renderOrder = ord; far.add(m); };
    add(s, 1700, 850, -330, -620, -4); add(joined('dash-w1-far'), 1300, 325, -60, -560, -3); add(joined('dash-w1-dunes'), 980, 245, -38, -470, -2); add(joined('dash-w1-mid'), 700, 175, -26, -380, -1); }
}

/* ---- Look A: the 3D world ---- */
function groundA() {
  const sand = tex(sandCanvas(), true); const g = new THREE.PlaneGeometry(900, 900, 220, 260); g.rotateX(-Math.PI / 2); const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 250; p.setY(i, hA(x, z)); p.setZ(i, z); uv.setXY(i, x / 9, z / 9); }
  g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: sand, roughness: 1 })); m.receiveShadow = true; scene.add(m);
  const pc = pathCanvas(); if (pc) { const t = tex(pc, true); t.wrapS = THREE.ClampToEdgeWrapping; t.repeat.set(1, 900 / 11); const r = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 900), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 1, depthWrite: false }));
    r.rotation.x = -Math.PI / 2; r.position.set(0, 0.02, -200); r.receiveShadow = true; scene.add(r); }
  return hA;
}
/* the ground's height: flat along the path, dunes rising on both sides */
function hA(x, z) { const side = Math.max(0, Math.abs(x) - 7); if (!side) return 0; const s = side * side / (side + 8);
  return Math.min(s, 9) * 0.45 + (Math.sin(z * 0.06 + x * 0.13) * 0.5 + 0.5) * Math.min(1, side / 10) * 3.2 + Math.sin(z * 0.023 - x * 0.05) * Math.min(1, side / 25) * 4 + Math.sin(z * 0.17 + x * 0.31) * Math.min(1, side / 8) * 0.5; }
/* a box whose faces carry the stone at world scale (so blocks line up across pieces); 1 texture = 9 units wide, 6 rows of blocks over 4.7 units */
const STONE_U = 9, STONE_V = 4.7;
function stoneBox(list, w, h, d, x, y, z) { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)); uv.setXY(i, (ax > 0.5 ? Z : X) / STONE_U, (ay > 0.5 ? Z : Y) / STONE_V); } list.push(g); }
function merge(list) { /* plain merge of BoxGeometries (all indexed, same attributes) */
  let nv = 0, ni = 0; list.forEach((g) => { nv += g.attributes.position.count; ni += g.index.count; }); const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni); let v = 0, k = 0;
  list.forEach((g) => { pos.set(g.attributes.position.array, v * 3); nor.set(g.attributes.normal.array, v * 3); uv.set(g.attributes.uv.array, v * 2); g.index.array.forEach((a) => { idx[k++] = a + v; }); v += g.attributes.position.count; });
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); o.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); o.setIndex(new THREE.BufferAttribute(idx, 1)); return o; }
let STONE, WOOD, ROCK;
function gateA(G, i) {
  const grp = new THREE.Group(); grp.position.z = G.z; scene.add(grp); const L = [], half = 26;
  /* the wall with three openings, a stone ledge, battlements on top, two towers beside the doors and two at the ends */
  const edges = [-half]; LANES.forEach((x) => edges.push(x - DW / 2 - 0.15, x + DW / 2 + 0.15)); edges.push(half);
  for (let k = 0; k < edges.length; k += 2) { const a = edges[k], b = edges[k + 1]; stoneBox(L, b - a, WH + 2, WT, (a + b) / 2, WH / 2 - 1, 0); }
  LANES.forEach((x) => stoneBox(L, DW + 0.3, WH - DH, WT, x, DH + (WH - DH) / 2, 0));
  stoneBox(L, half * 2, 0.32, WT + 0.4, 0, WH + 0.16, 0);
  for (let x = -half + 0.5; x < half; x += 1.7) stoneBox(L, 0.95, 0.85, WT, x, WH + 0.32 + 0.42, 0);
  [[-5.4, 7.2, 2.4], [5.4, 7.2, 2.4], [-14, 6.4, 2.8], [14, 6.4, 2.8]].forEach(([x, h, s]) => { stoneBox(L, s, h + 2, s, x, h / 2 - 1, 0.3); stoneBox(L, s + 0.4, 0.35, s + 0.4, x, h + 0.18, 0.3);
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) stoneBox(L, 0.7, 0.8, 0.7, x + dx * (s / 2 - 0.15), h + 0.75, 0.3 + dz * (s / 2 - 0.15)); });
  const wall = new THREE.Mesh(merge(L), STONE); wall.castShadow = wall.receiveShadow = true; grp.add(wall);
  /* the doors: wood, the plaque with the letter, hinged on the left, the room behind */
  const doors = G.doors.map((ch, k) => { const x = LANES[k], hinge = new THREE.Group(); hinge.position.set(x - DW / 2, 0, WT / 2 - 0.25); grp.add(hinge);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(DW, DH, 0.18), WOOD); slab.position.set(DW / 2, DH / 2, 0); slab.castShadow = true; hinge.add(slab);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(DW * 0.86, DH * 0.86), new THREE.MeshStandardMaterial({ map: tex(doorCanvas(ch)), transparent: true, alphaTest: 0.3, roughness: 0.8 })); pl.position.set(DW / 2, DH / 2, 0.1); hinge.add(pl);
    const rc = roomCanvas(k === G.ok); if (rc) { const room = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), new THREE.MeshBasicMaterial({ map: tex(rc) })); room.position.set(x, DH / 2, -WT / 2 + 0.02); grp.add(room); }
    return { hinge, pl, x }; });
  return { G, grp, doors, i };
}
/* rocks: 3D, rough, painted rock surface; all in one shape so they cost one draw */
function rocksA(h) { const list = [];
  const one = (x, z, sc, sy) => { let g = new THREE.IcosahedronGeometry(1, 3); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g); const p = g.attributes.position, s1 = rnd() * 9, s2 = rnd() * 9, s3 = rnd() * 9, uv = [], ry = rnd() * 6, c = Math.cos(ry), sn = Math.sin(ry), y0 = h(x, z);
    for (let k = 0; k < p.count; k++) { const v = new THREE.Vector3().fromBufferAttribute(p, k), f = 0.78 + 0.18 * Math.sin(v.x * 3.1 + s1) * Math.sin(v.y * 2.7 + s2) + 0.12 * Math.sin(v.z * 4.3 + s3) + 0.05 * Math.sin(v.x * 11 + v.z * 9); v.multiplyScalar(f); v.y = Math.max(v.y * sy, -0.3);
      uv.push((v.x + v.z) * 0.6 * sc, v.y * 0.9 * sc); const X = (v.x * c - v.z * sn) * sc * 1.2, Z = (v.x * sn + v.z * c) * sc; p.setXYZ(k, x + X, y0 + v.y * sc + 0.1 * sc, z + Z); }
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); list.push(g); };
  for (let i = 0; i < 46; i++) { const side = rnd() < 0.5 ? -1 : 1, x = side * (8.5 + rnd() * 26), z = 25 - rnd() * 440; if (GATES.some((G) => Math.abs(z - G.z) < 4)) continue;
    const s = 0.5 + rnd() * 1.5; one(x, z, s, 0.6); if (rnd() < 0.6) { one(x + (rnd() - 0.5) * 2.5 * s, z + (rnd() - 0.5) * 2 * s, s * 0.5, 0.7); one(x + (rnd() - 0.5) * 3 * s, z + (rnd() - 0.5) * 2 * s, s * 0.3, 0.8); } }
  for (let i = 0; i < 90; i++) { const side = rnd() < 0.5 ? -1 : 1, x = side * (5.6 + rnd() * 2.5), z = 25 - rnd() * 440; if (GATES.some((G) => Math.abs(z - G.z) < 3)) continue; one(x, z, 0.12 + rnd() * 0.2, 0.6); }
  const m = new THREE.Mesh(mergeAny(list), ROCK); m.castShadow = m.receiveShadow = true; scene.add(m); }
function mergeAny(list) { let nv = 0, ni = 0; list.forEach((g) => { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; });
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni); let v = 0, k = 0;
  list.forEach((g) => { pos.set(g.attributes.position.array, v * 3); nor.set(g.attributes.normal.array, v * 3); uv.set(g.attributes.uv.array, v * 2); const n = g.attributes.position.count;
    if (g.index) g.index.array.forEach((a) => { idx[k++] = a + v; }); else for (let i = 0; i < n; i++) idx[k++] = v + i; v += n; });
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); o.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); o.setIndex(new THREE.BufferAttribute(idx, 1)); return o; }
const PROPBOX = [[49, 15, 267, 408], [440, 175, 220, 248], [755, 235, 323, 188], [1168, 251, 230, 172], [1571, 285, 164, 138], [1909, 255, 215, 168]];
/* palms and tents: painted cut-outs that turn to face the camera (they cast real shadows); grass and bushes: two crossed painted cards each, all one draw */
function plantsA(h) {
  for (let i = 0; i < 44; i++) { const side = i % 2 ? -1 : 1, x = side * (8 + rnd() * 24), z = 25 - i * 10 - rnd() * 4, kind = rnd() < 0.7 ? 0 : rnd() < 0.7 ? 1 : 2;
    if (GATES.some((G) => Math.abs(z - G.z) < 6)) continue; const P = prop(kind, kind === 0 ? 7 + rnd() * 2.5 : kind === 1 ? 4.5 : 3.2), m = flat(P.c, P.w, P.h, { lit: true });
    m.position.set(x, h(x, z) - 0.15, z); m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: m.material.map, alphaTest: 0.5 }); scene.add(m); sway.push({ m, face: true, ph: rnd() * 6, amp: kind < 2 ? 0.02 : 0 });
    if (kind === 0 && rnd() < 0.5) { const Q = prop(1, 3.5 + rnd()), n = flat(Q.c, Q.w, Q.h, { lit: true }), xx = x + side * (1.5 + rnd() * 2); n.position.set(xx, h(xx, z - 1.5) - 0.1, z - 1.5); scene.add(n); sway.push({ m: n, face: true, ph: rnd() * 6, amp: 0.025 }); } }
  const J = bleed(joined('dash-props-oasis')), JW = J.width, JH = J.height, pos = [], uv = [], idx = [];
  const card = (x, y, z, kind, hgt, ang) => { const b = PROPBOX[kind], w = hgt * b[2] / b[3], u0 = b[0] / JW, u1 = (b[0] + b[2]) / JW, v0 = 1 - (b[1] + b[3]) / JH, v1 = 1 - b[1] / JH;
    for (const a of [ang, ang + Math.PI / 2]) { const dx = Math.cos(a) * w / 2, dz = Math.sin(a) * w / 2, k = pos.length / 3; pos.push(x - dx, y, z - dz, x + dx, y, z + dz, x + dx, y + hgt, z + dz, x - dx, y + hgt, z - dz); uv.push(u0, v0, u1, v0, u1, v1, u0, v1); idx.push(k, k + 1, k + 2, k, k + 2, k + 3); } };
  for (let i = 0; i < 260; i++) { const side = rnd() < 0.5 ? -1 : 1, x = side * (5.4 + Math.pow(rnd(), 1.6) * 30), z = 25 - rnd() * 440; if (GATES.some((G) => Math.abs(z - G.z) < 3)) continue;
    const kind = rnd() < 0.85 ? 4 : 5; card(x, h(x, z) - 0.08, z, kind, (kind === 4 ? 0.8 : 0.7) * (0.7 + rnd() * 0.7), rnd() * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);   /* lit like the ground, from above */
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex(J), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xf2e6d2 })); scene.add(m); }   /* unlit: a card seen from behind never turns dark */

/* ---- Look B: the painted world for one camera ---- */
function groundB() {
  BLOB = radial([[0, 'rgba(60,30,5,.45)'], [0.6, 'rgba(60,30,5,.2)'], [1, 'rgba(60,30,5,0)']]);
  const sand = tex(sandCanvas(), true); sand.repeat.set(900 / 9, 900 / 9); const g = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshBasicMaterial({ map: sand })); g.rotation.x = -Math.PI / 2; g.position.z = -250; scene.add(g);
  const pc = pathCanvas(); if (pc) { const t = tex(pc, true); t.wrapS = THREE.ClampToEdgeWrapping; t.repeat.set(1, 900 / 11); const r = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 900), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.set(0, 0.02, -250); scene.add(r); }
  /* side scenery: painted strips (rocks and grass, dunes, the oasis) standing straight on, like a paper theatre; their ends fade out.
     Everything that does not move is put together by picture, so the whole set costs a few draws. */
  const near = fade(joined('dash-w1-near')), dunes = fade(joined('dash-w1-dunes')), mid = fade(joined('dash-w1-mid')), J = bleed(joined('dash-props-oasis')), B = {};
  const put = (c, box, w, h, x, y, z) => { const L = B[c.id = c.id || Math.random()] = B[c.id] || { c, r: [] }; L.r.push({ box, w, h, x, y, z }); };
  for (let z = 30, i = 0; z > -420; z -= 10 + rnd() * 8, i++) { const side = i % 2 ? -1 : 1;
    put(near, null, 18, 18 * 384 / 2048, side * (14 + rnd() * 3), -0.2, z);
    if (i % 3 === 0) put(dunes, null, 70, 70 * 512 / 2048, side * (40 + rnd() * 10), -3, z - 30);
    if (i % 5 === 2) put(mid, null, 60, 60 * 512 / 2048, side * (45 + rnd() * 10), -1.5, z - 50); }
  for (let i = 0; i < 70; i++) { const side = i % 2 ? -1 : 1, x = side * (7.5 + rnd() * 16), z = 25 - i * 6.3 - rnd() * 3, kind = rnd() < 0.5 ? 0 : rnd() < 0.4 ? 1 : rnd() < 0.5 ? 2 : rnd() < 0.5 ? 3 : 5;
    if (GATES.some((G) => Math.abs(z - G.z) < 5)) continue; const hh = kind === 0 ? 7 + rnd() * 2 : kind === 1 ? 4.5 : kind === 2 ? 3 : kind === 3 ? 1.6 : 1.1, P = prop(kind, hh);
    if (kind < 2) { const m = flat(P.c, P.w, P.h); m.position.set(x, -0.1, z); scene.add(m); sway.push({ m, ph: rnd() * 6, amp: 0.02 }); } else put(J, PROPBOX[kind], P.w, P.h, x, -0.1, z);
    put(BLOB, null, P.w * 0.8, P.w * 0.3, x, 0.03, z); }
  Object.values(B).forEach((L) => { const pos = [], uv = [], idx = [], W = L.c.width, Hh = L.c.height, ground = L.c === BLOB;
    L.r.forEach((r) => { const k = pos.length / 3, u0 = r.box ? r.box[0] / W : 0, u1 = r.box ? (r.box[0] + r.box[2]) / W : 1, v0 = r.box ? 1 - (r.box[1] + r.box[3]) / Hh : 0, v1 = r.box ? 1 - r.box[1] / Hh : 1;
      if (ground) pos.push(r.x - r.w / 2, r.y, r.z + r.h / 2, r.x + r.w / 2, r.y, r.z + r.h / 2, r.x + r.w / 2, r.y, r.z - r.h / 2, r.x - r.w / 2, r.y, r.z - r.h / 2);
      else pos.push(r.x - r.w / 2, r.y, r.z, r.x + r.w / 2, r.y, r.z, r.x + r.w / 2, r.y + r.h, r.z, r.x - r.w / 2, r.y + r.h, r.z);
      uv.push(u0, v0, u1, v0, u1, v1, u0, v1); idx.push(k, k + 1, k + 2, k, k + 2, k + 3); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    scene.add(new THREE.Mesh(g, ground ? new THREE.MeshBasicMaterial({ map: tex(L.c), transparent: true, depthWrite: false }) : new THREE.MeshBasicMaterial({ map: tex(L.c), transparent: true, alphaTest: 0.3 }))); }); }
/* a painted strip whose two ends fade out, so no picture edge is ever seen */
function fade(c) { const o = cv(c.width, c.height), x = o.getContext('2d'); x.drawImage(c, 0, 0); const e = x.createLinearGradient(0, 0, c.width, 0); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(0.12, 'rgba(0,0,0,0)'); e.addColorStop(0.88, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = e; x.fillRect(0, 0, c.width, c.height); return bleed(o); }
let BLOB = null, WOODC = null;
/* the painted wall picture straight on, with three doorways; the doors lift up into the wall */
function gateB(G, i) {
  const grp = new THREE.Group(); grp.position.z = G.z; scene.add(grp); const pic = joined('dash-wall-stone'), solid = 0.637, Hp = WH / solid, TW = Hp * 4, half = 30;
  const t = tex(pic); t.wrapS = THREE.RepeatWrapping; const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.45 });
  const pos = [], uv = [], idx = []; const rect = (a, b, ya) => { const k = pos.length / 3; [[a, ya], [b, ya], [b, Hp], [a, Hp]].forEach(([x, y]) => { pos.push(x, y, 0); uv.push(x / TW, Math.max(0, y) / Hp); }); idx.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  const edges = [-half]; LANES.forEach((x) => edges.push(x - DW / 2 - 0.1, x + DW / 2 + 0.1)); edges.push(half);
  for (let k = 0; k < edges.length; k += 2) rect(edges[k], edges[k + 1], -1.2); LANES.forEach((x) => rect(x - DW / 2 - 0.1, x + DW / 2 + 0.1, DH));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); grp.add(new THREE.Mesh(g, mat));
  const doors = G.doors.map((ch, k) => { const x = LANES[k]; const rc = roomCanvas(k === G.ok); if (rc) { const room = flat(rc, DW + 0.2, DH); room.position.set(x, 0, -0.6); grp.add(room); }
    const pl = flat(doorCanvas(ch), DW + 0.2, DH, { alpha: 0.3 }); pl.position.set(x, 0, 0.04); grp.add(pl);
    const back = flat(WOODC || (WOODC = woodCanvas()), DW + 0.2, DH, { alpha: 0 }); back.position.set(0, 0, -0.02); pl.add(back); return { pl, x }; });
  return { G, grp, doors, i };
}

function blobMesh(w, d) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex(radial([[0, 'rgba(60,30,5,.45)'], [0.6, 'rgba(60,30,5,.2)'], [1, 'rgba(60,30,5,0)']])), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; return m; }

/* the boy: the school's painted running sheet (Ari), always facing the camera */
function boyMake() { const j = joined('dash-run-ari'); boyT = tex(j); boyT.repeat.set(1 / 10, 1); const fw = 148, fh = 301, w = BOY_H * fw / 293;
  boy = new THREE.Mesh(new THREE.PlaneGeometry(w, BOY_H * fh / 293), new THREE.MeshBasicMaterial({ map: boyT, transparent: true, alphaTest: 0.35 })); boy.geometry.translate(0, BOY_H * fh / 293 / 2 - BOY_H * 8 / 293, 0); scene.add(boy);
  blob = blobMesh(1.1, 0.5); scene.add(blob); }
/* drifting sand in the light (motion that is not him) */
function dustMake() { const t = tex(radial([[0, 'rgba(255,236,200,.8)'], [1, 'rgba(255,236,200,0)']], 32)); for (let i = 0; i < 40; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: 0.5, depthWrite: false })); s.scale.setScalar(0.12 + rnd() * 0.15); scene.add(s); dust.push({ s, x: (rnd() - 0.5) * 24, y: 0.5 + rnd() * 4, z: -rnd() * 40, v: 0.5 + rnd() }); } }

/* ---------------- one moment of the run ---------------- */
const pz = (t) => -SPEED * t + 6;
function laneAt(t) { /* he reads, then moves to the right door 3 s before it, and back to the middle after */
  let x = 0; GATES.forEach((G) => { const ta = (6 - G.z) / SPEED, a = ta - 3.0, b = ta - 2.2, c = ta + 0.6, d = ta + 1.6, tx = LANES[G.ok]; const s = (u) => u * u * (3 - 2 * u);
    if (t >= a && t < b) x = s((t - a) / (b - a)) * tx; else if (t >= b && t < c) x = tx; else if (t >= c && t < d) x = tx * (1 - s((t - c) / (d - c))); }); return x; }
let ground = () => 0, sun, lastPrompt = '', lastFl = -1;
function draw(t) {
  const z = pz(t), x = laneAt(t), y = ground(x, z);
  boy.position.set(x, y + Math.abs(Math.sin(t * 9.5)) * 0.07, z); boyT.offset.x = Math.floor(t * 14) % 10 / 10; blob.position.set(x, y + 0.03, z);
  /* the camera: Look A swings in from high on the side, then follows, a little to the side at the second gate; Look B never turns */
  /* reading the doors: the camera leans in (narrower view) from 5 s before each gate until he chooses, so the letters are big */
  let lean = 0; GATES.forEach((G) => { const ta = (6 - G.z) / SPEED, u = t < ta - 5.2 ? 0 : t < ta - 3.8 ? (t - ta + 5.2) / 1.4 : t < ta - 0.3 ? 1 : t < ta + 0.6 ? 1 - (t - ta + 0.3) / 0.9 : 0; lean = Math.max(lean, u * u * (3 - 2 * u)); });
  const fov = (LOOK === 'A' ? 56 : 52) - lean * (LOOK === 'A' ? 17 : 16); if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
  if (LOOK === 'A') { const intro = Math.max(0, 1 - t / 3.2), e = intro * intro * (3 - 2 * intro), g2 = Math.max(0, 1 - Math.abs(t - (6 - GATES[1].z) / SPEED + 6.5) / 2.5), side = g2 * g2 * 2.6;
    camera.position.set(x * 0.45 + e * 7 + side, y + 3.2 + e * 3.2 - lean * 0.4, z + 7.4 - e * 1.5); camera.lookAt(x * 0.5 + side * 0.3, y + 1.9 + lean * 0.5, z - 10 + e * 2); }
  else { camera.position.set(0, 3.4, z + 7.6); camera.lookAt(0, 2.4 + lean * 0.5, z - 20); }
  boy.quaternion.copy(camera.quaternion);
  far.position.set(camera.position.x, 0, camera.position.z);
  sway.forEach((s) => { if (s.face) { s.m.rotation.y = Math.atan2(camera.position.x - s.m.position.x, camera.position.z - s.m.position.z); } s.m.rotation.z = Math.sin(t * 1.3 + s.ph) * s.amp; });
  dust.forEach((d) => { d.s.position.set(d.x + Math.sin(t * 0.7 + d.v * 5) * 0.8 + t * d.v * 0.6 % 6, d.y + Math.sin(t + d.v) * 0.3, z - ((d.z - t * 2 * d.v) % 40 + 40) % 40 - 2); });
  if (sun) { sun.position.set(x - 30, 45, z + 10); sun.target.position.set(x, 0, z - 12); }
  /* the doors: the right one opens as he gets there */
  /* through the door: a burst of warm light while the camera passes the wall; when it clears, the wall is behind him */
  let fl = 0; gates.forEach((g) => { const ta = (6 - g.G.z) / SPEED, u = t < ta - 0.1 ? 0 : t < ta + 0.25 ? (t - ta + 0.1) / 0.35 : t < ta + 0.9 ? 1 : t < ta + 1.5 ? 1 - (t - ta - 0.9) / 0.6 : 0; fl = Math.max(fl, u); g.grp.visible = t < ta + 0.6; });
  if (Math.abs(fl - lastFl) > 0.005) { lastFl = fl; document.getElementById('flash').style.opacity = fl.toFixed(3); }
  let prompt = ''; gates.forEach((g) => { const ta = (6 - g.G.z) / SPEED; if (t > ta - 7.5 && t < ta + 0.3) prompt = g.G.say;
    g.doors.forEach((d, k) => { const open = k === g.G.ok ? Math.min(1, Math.max(0, (t - (ta - 0.75)) / 0.45)) : 0; const e = open * open * (3 - 2 * open);
      if (LOOK === 'A') d.hinge.rotation.y = -e * 1.75; else { d.pl.position.y = e * 1.2; d.pl.material.opacity = 1 - e; d.pl.children[0].material.opacity = 1 - e; d.pl.children[0].material.transparent = true; } }); });   /* B: the door rises a little and fades away */
  if (prompt !== lastPrompt) { lastPrompt = prompt; const el = document.getElementById('ask'); el.style.opacity = prompt ? 1 : 0; if (prompt) el.querySelector('b').textContent = prompt; }
  renderer.render(scene, camera);
  /* the look check: how tall the letters are on the screen, and whether the boy stands in front of one */
  if (CK.on) { const i = renderer.info.render; CK.calls = Math.max(CK.calls, i.calls); CK.tris = Math.max(CK.tris, i.triangles);
    const bb = new THREE.Box3().setFromObject(boy), corners = [], v = new THREE.Vector3(); for (const X of [bb.min.x, bb.max.x]) for (const Y of [bb.min.y, bb.max.y]) corners.push(v.set(X, Y, bb.max.z).clone().project(camera));
    const bx0 = Math.min(...corners.map((c) => c.x)), bx1 = Math.max(...corners.map((c) => c.x)), by0 = Math.min(...corners.map((c) => c.y)), by1 = Math.max(...corners.map((c) => c.y));
    gates.forEach((g) => { const ta = (6 - g.G.z) / SPEED; if (t < ta - 7 || t > ta - 0.6) return; const d = LANES[g.G.ok], a = new THREE.Vector3(d, DH / 2 - GLYPH * DH / 2, g.G.z + WT / 2).project(camera), b = new THREE.Vector3(d, DH / 2 + GLYPH * DH / 2, g.G.z + WT / 2).project(camera);
      const px = (b.y - a.y) / 2 * H, hid = a.x > bx0 && a.x < bx1 && b.y > by0 && a.y < by1; (CK.g[g.i] = CK.g[g.i] || []).push([+(ta - t).toFixed(2), Math.round(px), hid ? 1 : 0]); }); }
}
const CK = { on: false, g: {}, calls: 0, tris: 0 };

/* ---------------- start ---------------- */
(async () => {
  await loadAll(['dash-w1-sky', 'dash-w1-far', 'dash-w1-dunes', 'dash-w1-mid', 'dash-w1-near', 'dash-props-oasis', 'dash-wall-stone', 'dash-plaques', 'dash-door-rooms', 'dash-run-ari', 'dash-path']);
  try { await document.fonts.load(`700 80px ${HEB}`, 'אבג'); } catch (e) { /* the fallback font is fine */ }
  sky();
  if (LOOK === 'A') { STONE = new THREE.MeshStandardMaterial({ map: tex(stoneCanvas(), true), roughness: 0.92 }); WOOD = new THREE.MeshStandardMaterial({ map: tex(woodCanvas(), true), roughness: 0.85 }); ROCK = new THREE.MeshStandardMaterial({ map: tex(rockCanvas(), true), roughness: 0.95 });
    ground = groundA(); rocksA(ground); plantsA(ground); GATES.forEach((G, i) => gates.push(gateA(G, i)));
    scene.add(new THREE.HemisphereLight(0xffe7c4, 0xb87a40, 1.25)); sun = new THREE.DirectionalLight(0xffd8a0, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 140 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun, sun.target); }
  else { groundB(); GATES.forEach((G, i) => gates.push(gateB(G, i))); }
  boyMake(); dustMake();
  document.getElementById('look').textContent = LOOK === 'A' ? 'Look A: a real 3D world' : 'Look B: a painted world, one camera';
  let t0 = null, fixed = /frames/.test(location.search);
  if (fixed) document.body.classList.add('frames');
  window.KIT = { look: LOOK, runS: RUN_S, go(t) { draw(t); return true; }, fixed(on) { fixed = on; },
    check() { const i = renderer.info.render; return { calls: i.calls, tris: i.triangles }; }, ck(on) { CK.on = on; }, ckReport() { return CK; } };
  document.body.dataset.ready = '1';
  const loop = (ms) => { if (!fixed) { if (t0 == null) t0 = ms; draw(((ms - t0) / 1000) % RUN_S); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
