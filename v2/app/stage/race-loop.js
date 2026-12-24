/* v2/app/stage/race-loop.js: THE SHARED RACE LOOP for 2.0 movement games (seat GFX-KIT; proof by COORD 2026-12-22, Meir 12:02 ET:
   "a real normal racing game, not a quiz with effects"). Built on gfx-kit.js (quality, fx, props, labels, meter, calm); it adds what
   the kit's lane steer() cannot do:
     - CONTINUOUS steering: hold a side (keys or touch) and he slides across the road, any place, not three fixed slots;
       bends push him outward, so he must steer through them; off the road (snow banks) slows him.
     - SPEED he controls: Up / W faster, Down / S slower, Space jumps (over rocks). No timer runs on his thinking.
     - A COURSE that changes: bends, dips and rises, and stretches with their own ground (o.segs[].theme), built once.
     - RIVALS (sprites from art/) he can pass and who can pass him; ROCKS to dodge or jump; ICE strips on the inside of
       some bends: a shortcut that is faster, next to the rocks.
     - DECISION GATES: the game gives a question card and 2-3 choices; the card shows far before the gate (about 9 s at
       cruising speed; braking gives more), each choice is a span across the road at a fixed place; the span he passes
       through is his answer. A neutral ring marks the span he is lined up with (it never shows the answer).
       Right: a boost (he really goes faster and passes rivals). Wrong: a skid, the right span lights, the game's
       short "why" shows; the game decides what comes back later (a fresh item).
   The game owns the skill: right or wrong is only the game's judge (o.pick). Code adds only movement, light and sparks;
   every person and thing seen is library art (RULES 17). Calm (reduced motion) turns off shake and FOV punch. */
import GFX from './gfx-kit.js';
import { GLTFLoader } from '../lib/GLTFLoader.js';
const THREE = GFX.THREE, { clamp, lerp, ease, calm } = GFX;
const DZ = 2, ROAD = 6.2, SPANS = [-3.7, 0, 3.7];

/* the course: heading h turns by seg.curve per unit; height follows seg.hill; samples every DZ units */
export function course(segs, bank = 0) {
  const X = [0], Y = [0], H = [0], T = [segs[0].theme], C = [0], ICE = [0];
  let h = 0, x = 0, y = 0;
  segs.forEach((g) => { for (let s = 0; s < g.len; s += DZ) {
    h = clamp(h + (g.curve || 0) * DZ, -0.55, 0.55); if (!g.curve) h *= 0.985;
    x += Math.sin(h) * DZ; y += (g.hill || 0) * DZ; X.push(x); Y.push(y); H.push(h); T.push(g.theme); C.push(g.curve || 0); ICE.push(g.ice ? Math.sign(g.curve || 1) : 0); } });
  const n = X.length, B = new Float32Array(n);   /* bank: the road tilts into a bend (o.bank > 0), smoothed so it eases in and out */
  if (bank) { for (let i = 0; i < n; i++) { let a = 0, m = 0; for (let k = -12; k <= 12; k++) { const j = i + k; if (j >= 0 && j < n) { a += C[j]; m++; } } B[i] = clamp(-a / m * bank, -0.22, 0.22); } }
  const at = (s) => { const f = clamp(s / DZ, 0, n - 1.001), i = f | 0, k = f - i;
    return { x: lerp(X[i], X[i + 1], k), y: lerp(Y[i], Y[i + 1], k), z: -s, h: lerp(H[i], H[i + 1], k), curve: C[i], ice: ICE[i], theme: T[i], bank: lerp(B[i], B[i + 1], k) }; };
  return { n, len: (n - 1) * DZ, at, X, Y, H, T, ICE, B };
}

/* a world point from a place along the course and a sideways offset */
function pt(c, s, off, up = 0) { const a = c.at(s); return new THREE.Vector3(a.x + Math.cos(a.h) * off, a.y + off * a.bank + up, -s + Math.sin(a.h) * off); }
export { pt, ROAD, SPANS, DZ };

export function race(o) {
  const box = o.box, canvas = o.canvas, segs = o.segs, C = course(segs, o.bank || 0), LOOK = o.look || null;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(58, 1, 0.1, LOOK ? 3200 : 900);
  scene.fog = new THREE.Fog(0xdbe9f2, 60, 300); scene.background = new THREE.Color(0x6a9ad8);
  const Q = GFX.quality(renderer, { key: o.key || 'race' }), M = GFX.meter(), F = GFX.fx(scene, camera, Q), L = GFX.labels(camera, box, { minPx: 52 });
  scene.add(new THREE.HemisphereLight(0xeef6ff, 0x8aa0b0, 1.35));
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.0); sun.position.set(30, 50, 20); scene.add(sun, sun.target);
  const TL = new THREE.TextureLoader();
  const tex = (u, r) => { const t = TL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (r) t.repeat.set(r[0], r[1]); return t; };
  /* the ground and the road: one ribbon per stretch of the same theme (its own picture), built once */
  const TH = o.themes;   /* theme -> { ground: '/pics/..', road: '/pics/..', fog: 0x.., sky: 0x.., pano: '/pics/..' } */
  function ribbon(i0, i1, half, lift, url, uvx, uvz) {
    const cols = 2, rows = i1 - i0, pos = [], uv = [], idx = [];
    for (let i = i0; i <= i1; i++) { const h = C.H[i], cx = C.X[i], cy = C.Y[i], z = -i * DZ;
      for (let j = 0; j <= cols; j++) { const off = -half + (2 * half * j) / cols; pos.push(cx + Math.cos(h) * off, cy + lift - (j === 1 ? 0 : (half > 20 ? 1.2 : 0)), z + Math.sin(h) * off); uv.push((j / cols) * uvx, (i * DZ) / uvz); } }
    for (let r = 0; r < rows; r++) for (let j = 0; j < cols; j++) { const a = r * (cols + 1) + j, b = a + cols + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex(url), roughness: 0.95, side: THREE.DoubleSide })); scene.add(m); return m; }
  let i0 = 0;
  if (!LOOK) for (let i = 1; i < C.n; i++) if (i === C.n - 1 || C.T[i] !== C.T[i0]) { const t = TH[C.T[i0]], e = Math.min(C.n - 1, i + 1);
    ribbon(i0, e, 90, -0.05, t.ground, 12, 24); ribbon(i0, e, ROAD + 0.6, 0.02, t.road, 4, 5); i0 = i; }
  /* ice strips: the shortcut on the inside of a bend */
  for (let i = 1; i < C.n; i++) if (C.ICE[i] && !C.ICE[i - 1]) { let e = i; while (e < C.n - 1 && C.ICE[e]) e++;
    const side = -C.ICE[i], g = []; for (let k = i; k <= e; k++) g.push(k);
    const pos = [], uv = [], idx = []; g.forEach((k, r) => { const h = C.H[k]; [side * (ROAD - 2.4), side * (ROAD - 0.2)].forEach((off, j) => { pos.push(C.X[k] + Math.cos(h) * off, C.Y[k] + off * C.B[k] + (LOOK ? 0.1 : 0.05), -k * DZ + Math.sin(h) * off); uv.push(j, k * DZ / 6); }); if (r) { const a = (r - 1) * 2; idx.push(a, a + 2, a + 1, a + 2, a + 3, a + 1); } });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    scene.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex(o.ice || '/pics/game-tex-ice.webp'), roughness: 0.25, metalness: 0.1, side: THREE.DoubleSide }))); i = e; }
  /* the sky picture all round */
  const pano = new THREE.Mesh(new THREE.CylinderGeometry(600, 600, 760, 48, 1, true), new THREE.MeshBasicMaterial({ map: tex(TH[segs[0].theme].pano, [3, 1]), side: THREE.BackSide, fog: false }));
  pano.position.y = 250; scene.add(pano); if (LOOK && LOOK.ownSky) pano.visible = false;

  /* the racer and the rivals: painted sprites from art/ (o.racer: back/left/right/air; o.rivals: [{ name, pic, pace }]) */
  const RT = {}; Object.keys(o.racer).forEach((k) => { if (typeof o.racer[k] === 'string') RT[k] = tex(o.racer[k]); });
  /* a soft round shadow on the ground under each racer (light and shade only, made here), so a picture sits on the road */
  const shTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    r.addColorStop(0, 'rgba(0,0,0,0.55)'); r.addColorStop(0.6, 'rgba(0,0,0,0.25)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const SHW = o.racer.shadow || 0, HOV = o.hover || 0, FL = o.flight || null;   /* FL (o.flight, opt-in, lab/race6): FREE FLIGHT: Up/Down climb and dive, rings at heights, the land below is a floor (near misses are safe) */   /* HOV: how high a hover craft floats */   /* width of the shadow (0: none, the first proof) */
  const shadow = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false })); m.scale.setScalar(SHW); m.visible = !!SHW; scene.add(m); return m; };
  const me = new THREE.Sprite(new THREE.SpriteMaterial({ map: RT.back })); me.center.set(0.5, 0); me.scale.set(o.racer.w || 1.75, o.racer.h || 2.33, 1); scene.add(me); me.visible = o.racer.craft ? false : !(LOOK && LOOK.ownRacers && !LOOK.someRacers); const meSh = shadow();
  const rivals = (o.rivals || []).map((r, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(r.pic), color: r.tint || 0xffffff })); sp.center.set(0.5, 0); sp.scale.set(o.racer.w ? o.racer.w * 0.95 : 1.65, o.racer.h ? o.racer.h * 0.95 : 2.2, 1); scene.add(sp); sp.visible = r.craft ? false : !(LOOK && LOOK.ownRacers && !LOOK.someRacers); sp.userData.sh = shadow();
    const tag = document.createElement('div'); tag.className = 'rl-tag'; tag.textContent = r.name; const pin = L.pin(tag, new THREE.Vector3(), { scale: false }); if (o.noTags) tag.style.display = 'none';
    return { ...r, sp, pin, s: 10 + i * 6, off: [-3, 3, 0][i % 3], v: 0, want: [-3, 3, 0][i % 3] }; });

  /* props: library models, instanced; rocks on the road are placed by the game's course (o.rocks: [s, off]) */
  let trailT = 0; const S0 = {}; const loader = new GLTFLoader(), P = { turbo: 0, wob: 0, s: 0, off: 0, v: 0, vo: 0, y: 0, vy: 0, air: false, boost: 0, skid: 0, lean: 0, place: 1, done: false, t: 0, hits: 0, ice: 0 };
  const ROCKS = (o.rocks || []).map(([s, off]) => ({ s, off, hit: false }));
  const load = (u) => new Promise((ok) => loader.load(u, (g) => ok(g.scene), undefined, () => ok(null)));
  Promise.all([load(o.tree || '/models/game-pine-snow-2.glb'), load(o.tree2 || '/models/game-pine-2.glb'), load('/models/game-rock-2.glb'), load(o.gateModel || '/models/game-gate.glb')]).then(([t1, t2, rk, gm]) => {
    if (LOOK) { if (gm) { const b = new THREE.Box3().setFromObject(gm), w = b.max.x - b.min.x || 1; G.model = gm; G.k = 3.1 / w; G.ready = true; G.list.forEach(addArches); } return; }
    const trees = [t1, t2].map((m) => m && GFX.propsFromModel(scene, m, 160, Q)), cnt = [0, 0];
    for (let s = 20; s < C.len; s += 9) { const a = C.at(s), k = a.theme === (o.lowTheme || 'meadow') || a.theme === 'village' ? 1 : 0, tr = trees[k]; if (!tr || cnt[k] >= 160) continue;
      [-1, 1].forEach((side) => { if (cnt[k] >= 160) return; const off = side * (ROAD + 3 + ((s * 7.31) % 1) * 14), p = pt(C, s, off); tr.place(cnt[k]++, p.x, p.y - 0.6, p.z, s, 0.9 + ((s * 3.7) % 1) * 0.8); }); }
    if (rk) { const R = GFX.propsFromModel(scene, rk, Math.max(1, ROCKS.length), Q); ROCKS.forEach((r, i) => { const p = pt(C, r.s, r.off); R.place(i, p.x, p.y, p.z, r.s, 1.5); }); }
    if (gm) { const b = new THREE.Box3().setFromObject(gm), w = b.max.x - b.min.x || 1; G.model = gm; G.k = 3.1 / w; G.ready = true; G.list.forEach(addArches); }
  });

  /* decision gates (o.gates: [s, ...]); o.ask(i) -> { card, items: [{ v }] } ; o.pick(i, item, k) -> { ok, why } */
  const G = { list: [], ready: false, model: null, k: 1, cur: null };
  (o.gates || []).forEach((s, i) => G.list.push({ s, i, q: null, pins: [], arches: [], sp: (o.spans && o.spans(i)) || SPANS, hy: [0, 0, 0] }));   /* o.spans(i): where this gate's three rings stand (proof 5: they move) */
  const GP = o.gatePic ? { tex: tex(o.gatePic.url), w: o.gatePic.w || 3.5, h: o.gatePic.h || 2.62 } : null;
  if (GP) { GP.tex.wrapS = GP.tex.wrapT = THREE.ClampToEdgeWrapping; GP.geo = new THREE.PlaneGeometry(GP.w, GP.h).translate(0, GP.h / 2, 0); GP.mat = new THREE.MeshBasicMaterial({ map: GP.tex, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }); }
  const PO = o.portals ? { cols: o.portals.cols || [0x2fd3ff, 0xff4fd8, 0xffb21f], r: o.portals.r || 1.5, y: o.portals.y || 1.9, ly: 4.35, lw: 3.3, lh: 1.75 } : null;
  if (PO && o.portals.pic) { const t = tex(o.portals.pic); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; const D = 2 * PO.r * 1.16;
    PO.pic = { geo: new THREE.PlaneGeometry(D, D), mat: new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, depthWrite: false, side: THREE.DoubleSide, fog: false }) }; }
  if (PO) { PO.ring = new THREE.TorusGeometry(PO.r, 0.13, 10, 40); PO.disc = new THREE.CircleGeometry(PO.r - 0.08, 32); PO.panel = new THREE.PlaneGeometry(PO.lw, PO.lh);
    PO.post = new THREE.CylinderGeometry(0.07, 0.07, PO.ly - PO.lh / 2 - PO.y - PO.r + 0.05, 6); }
  function paintLabel(cv, v, col, state) { const g = cv.getContext('2d'), W = cv.width, H = cv.height, c = '#' + col.toString(16).padStart(6, '0');
    g.clearRect(0, 0, W, H); g.fillStyle = state === 'right' ? '#1f9d55' : state === 'miss' ? '#7b7b7b' : '#fffdf6'; g.strokeStyle = state ? '#ffffff' : c; g.lineWidth = 22;
    const R = 46; g.beginPath(); g.moveTo(R + 11, 11); g.arcTo(W - 11, 11, W - 11, H - 11, R); g.arcTo(W - 11, H - 11, 11, H - 11, R); g.arcTo(11, H - 11, 11, 11, R); g.arcTo(11, 11, W - 11, 11, R); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = state ? '#ffffff' : '#1d2433'; let fs = Math.round(H * 0.66); g.font = '800 ' + fs + 'px system-ui, sans-serif'; while (fs > 40 && g.measureText(String(v)).width > W - 56) { fs -= 6; g.font = '800 ' + fs + 'px system-ui, sans-serif'; }   /* a long answer (10 × 10) shrinks to fit, never clipped */ g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(v), W / 2, H / 2 + H * 0.04); }
  function addPortals(g) { if (!g.q || g.arches.length) return; const a = C.at(g.s); g.wl = [];
    g.q.items.forEach((it, k) => { const col = PO.cols[k], grp = new THREE.Group(), base = pt(C, g.s, g.sp[k], g.hy[k]); grp.position.copy(base); grp.rotation.y = -a.h;
      const ring = PO.pic ? new THREE.Mesh(PO.pic.geo, PO.pic.mat.clone()) : new THREE.Mesh(PO.ring, new THREE.MeshBasicMaterial({ color: col, fog: false })); ring.position.y = PO.y; grp.add(ring);
      const glow = new THREE.Mesh(PO.disc, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, fog: false })); glow.position.y = PO.y; grp.add(glow);
      const post = new THREE.Mesh(PO.post, new THREE.MeshBasicMaterial({ color: 0x3a4250 })); post.position.y = PO.y + PO.r + PO.post.parameters.height / 2 - 0.03; grp.add(post);
      const cv = document.createElement('canvas'); cv.width = 384; cv.height = 204; paintLabel(cv, it.v, col); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      const lab = new THREE.Mesh(PO.panel, new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false, side: THREE.DoubleSide })); lab.position.y = o.portals.labelInRing ? PO.y : PO.ly; if (o.portals.labelInRing) { lab.scale.setScalar(o.portals.labelScale || 0.78); post.visible = false; }   /* o.portals.labelInRing: the answer sits inside its ring */
      if (o.portals.labelsOnTop) { lab.material.depthTest = false; lab.renderOrder = 20; } grp.add(lab);   /* o.portals.labelsOnTop: the rider and the scenery never hide an answer (Meir 11:32 PM) */
      if (o.portals.fiery && o.portals.fiery(g.i, k)) { ring.material.color.setHex(0xffe2b8); glow.material.color.setHex(0xff7a1a); glow.material.blending = THREE.AdditiveBlending; glow.scale.setScalar(1.12); glow.userData.fire = 1; }   /* a fiery ring: light and colour only */
      if (FL) { scene.add(grp); g.arches.push(grp); g.wl.push({ cv, t, v: it.v, col, ring, glow, lab }); return; }   /* in flight there is no ground path: the ring floats */
      /* the lit lane path: the last 46 m before the portal */
      const pos = [], idx = []; for (let j = 0, s0 = g.s - 46; s0 <= g.s; s0 += 2, j++) { const w = 0.2, k0 = g.sp[k];
        [-w, w].forEach((d) => { const q = pt(C, s0, k0 + d, 0.09); pos.push(q.x, q.y, q.z); }); if (j) idx.push((j - 1) * 2, j * 2, (j - 1) * 2 + 1, j * 2, j * 2 + 1, (j - 1) * 2 + 1); }
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pg.setIndex(idx);
      const path = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }));
      scene.add(grp); scene.add(path); g.arches.push(grp, path); g.wl.push({ cv, t, v: it.v, col, ring, glow, lab }); }); }
  function addArches(g) { if (PO) return addPortals(g); if (GP) { if (!g.q || g.arches.length) return; g.q.items.forEach((it, k) => { const m = new THREE.Mesh(GP.geo, GP.mat), p = pt(C, g.s, g.sp[k]); m.position.copy(p); m.rotation.y = -C.at(g.s).h; scene.add(m); g.arches.push(m); }); return; }
    if (!g.q || g.arches.length || !G.model) return; g.q.items.forEach((it, k) => { const m = G.model.clone(), p = pt(C, g.s, g.sp[k]); m.position.copy(p); m.rotation.y = C.at(g.s).h; m.scale.setScalar(G.k); scene.add(m); g.arches.push(m); }); }
  function open(g) { g.q = o.ask(g.i); if (!g.q) return; if (FL && o.heights) g.hy = o.heights(g.i, g.s, g.sp);   /* o.heights(i, s, spans): in flight, how high each ring flies (asked when it opens, so the land is known) */ g.q.items.forEach((it, k) => { const el = document.createElement('div'); el.className = 'gfx-plaque rl-plaque'; el.textContent = it.v;
      g.pins.push(L.pin(el, pt(C, g.s, g.sp[k], (o.plaqueY || 3.4) + g.hy[k]), { row: 'g' + g.i, minPx: o.minPx || 54 })); if (PO) el.style.display = 'none'; }); addArches(g); G.cur = g; g.openT = P.t; if (o.onCard) o.onCard(g.q, g.i); }
  const MID = HOV + (o.racer.h || 2.33) * 0.5;   /* o.ringHit (proof 7): the ring's middle against the rider's middle, true distance, so the hit matches the drawing */
  const dRing = (g, j) => o.ringHit ? Math.hypot(g.sp[j] - P.off, FL ? g.hy[j] + PO.y - (P.y + MID) : 0) : Math.hypot(g.sp[j] - P.off, FL ? (g.hy[j] - P.y) * 1.15 : 0), nearK = (g) => g.sp.reduce((b, x, j) => (dRing(g, j) < dRing(g, b) ? j : b), 0);   /* the ring he is lined up with (in flight: side AND height) */
  /* o.ringHit (proof 7): he answers only by flying THROUGH a ring after steering to it (o.deliberate); passing beside all three rings,
     or never touching a key, answers nothing: the page keeps the question (o.onNone) and nothing is scored */
  function none(g, why) { g.done = true; g.none = why; if (g.wl) g.wl.forEach((w) => { w.ring.material.color.setHex(0x8a8f99); w.glow.visible = false; });
    setTimeout(() => { g.pins.forEach((p) => L.drop(p)); }, 600); if (g.wl) setTimeout(() => { g.arches.forEach((m) => { scene.remove(m); if (m.isMesh) m.geometry.dispose(); }); }, o.ringGone || 700);
    if (o.onNone) o.onNone(g.i, why); }
  function cross(g) { const k = nearK(g), item = g.q.items[k];
    if (o.ringHit && PO) { const d = dRing(g, k); if (d > PO.r * o.ringHit) return none(g, 'outside'); if (o.deliberate && !g.moved) return none(g, 'still'); }
    const r = o.pick(g.i, item, k, g.pins[k].el, { held: g.inK === k ? P.t - g.inT : 0, open: P.t - (g.openT || 0) }) || {}; g.done = true; const at = pt(C, g.s, g.sp[k], 1 + g.hy[k]);
    if (r.ok && r.turbo && o.turbo && !o.turbo.bank) { P.turbo = o.turbo.sec || 1.6; S0.turbo = (S0.turbo || 0) + 1; }
    if (r.ok && r.bank && o.turbo && o.turbo.bank) { P.bank = Math.min(o.turbo.cap || 2, (P.bank || 0) + 1); }   /* proof 8: a right answer he earned banks a turbo; he fires it */
    if (!r.ok && o.wobble) { P.wob = 1.4; if (!(o.turbo && o.turbo.bank)) P.turbo = 0; P.boost = 0; }
    if (r.ok) { if (!o.noAutoBoost) P.boost = 1.4; F.sparks(at, 26); if (!calm()) F.fireworks && (P.streak = (P.streak || 0) + 1) % 3 === 0 && F.fireworks(pt(C, g.s + 30, 0, 2), 2); g.pins[k].el.classList.add('gfx-right'); }
    else { P.skid = o.noAutoBoost ? 0.5 : 1.0; P.v *= o.noAutoBoost ? 0.8 : 0.55; P.streak = 0; F.spray && F.spray(at, -1, 18); cam.shake(0.35); const rk = g.q.items.findIndex((x) => x.right); if (rk >= 0) g.pins[rk].el.classList.add('gfx-right'); g.pins[k].el.classList.add('rl-miss'); }
    if (g.wl) { const rk = g.q.items.findIndex((x) => x.right); g.wl.forEach((w, j) => { const st = j === rk ? 'right' : j === k && !r.ok ? 'miss' : ''; if (st) { paintLabel(w.cv, w.v, w.col, st); w.t.needsUpdate = true; } if (j !== rk) { w.ring.material.color.setHex(0x8a8f99); w.glow.visible = false; } }); }
    if (o.onResult) o.onResult(g.i, r);
    setTimeout(() => { g.pins.forEach((p) => L.drop(p)); }, 2600);
    if (g.wl) setTimeout(() => { g.arches.forEach((m) => { scene.remove(m); if (m.isMesh) m.geometry.dispose(); }); }, o.ringGone || 700); }   /* passed portals go away (o.ringGone: big rings go before the camera reaches them) */

  /* input: held keys and held touch; steering is continuous */
  const held = { l: 0, r: 0, up: 0, dn: 0, gas: 0, brake: 0 };
  /* o.pedals (proof 8, Meir 2:47 PM): Space (or number pad 0) HELD = gas; B (or number pad .) = brake; T, Enter or number pad + = fire a banked turbo */
  const PED = o.pedals ? { Space: 'jump', Numpad0: 'jump', KeyB: 'brake', NumpadDecimal: 'brake', KeyT: 'turbo', Enter: 'turbo', NumpadEnter: 'turbo', NumpadAdd: 'turbo' } : null; let touchU = 0, paused = false;
  /* keys: by the KEY'S PLACE first (e.code: the arrows, the number pad 4/6/8/2 whether Num Lock is on or off, A/D/W/S), then by
     its name (old browsers: 'Left'), then by its number (keyCode). Meir 2026-12-22: "the right and left on my keypad doesnt do anything". */
  const BYCODE = { ArrowLeft: 'l', Numpad4: 'l', KeyA: 'l', ArrowRight: 'r', Numpad6: 'r', KeyD: 'r', ArrowUp: 'up', Numpad8: 'up', KeyW: 'up', ArrowDown: 'dn', Numpad2: 'dn', KeyS: 'dn', Space: 'jump', Numpad0: 'jump', Numpad5: 'jump' };
  const BYKEY = { ArrowLeft: 'l', Left: 'l', a: 'l', A: 'l', ArrowRight: 'r', Right: 'r', d: 'r', D: 'r', ArrowUp: 'up', Up: 'up', w: 'up', W: 'up', ArrowDown: 'dn', Down: 'dn', s: 'dn', S: 'dn', ' ': 'jump', Spacebar: 'jump' };
  const BYNUM = { 37: 'l', 100: 'l', 65: 'l', 39: 'r', 102: 'r', 68: 'r', 38: 'up', 104: 'up', 87: 'up', 40: 'dn', 98: 'dn', 83: 'dn', 32: 'jump', 96: 'jump', 101: 'jump' };
  const kd = (e, on) => { if (/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '') || e.ctrlKey || e.metaKey || e.altKey) return;
    const act = (PED && PED[e.code]) || BYCODE[e.code] || BYKEY[e.key] || BYNUM[e.keyCode]; if (!act) return;
    if (act === 'turbo') { if (on && !e.repeat && !(document.activeElement && document.activeElement.tagName === 'BUTTON')) api.fireTurbo(); e.preventDefault(); return; }
    if (PED && act === 'jump') { held.gas = on; e.preventDefault(); return; }   /* o.pedals: Space is the gas pedal (held), not a jump */
    if (act === 'jump') { if (on && !e.repeat && !(document.activeElement && document.activeElement.tagName === 'BUTTON')) jump(); }
    else held[act] = on;
    if (typeof api !== 'undefined') api.lastKey = { code: e.code, key: e.key, keyCode: e.keyCode, act, on, t: performance.now() };
    e.preventDefault(); };   /* no page scroll from the arrows or Space */
  addEventListener('keydown', (e) => kd(e, 1), true); addEventListener('keyup', (e) => kd(e, 0), true);
  /* a lost window never leaves a key stuck down */
  const letGo = () => { held.l = held.r = held.up = held.dn = held.gas = held.brake = 0; touchU = 0; if (typeof touchV !== 'undefined') touchV = 0; };
  addEventListener('blur', letGo); document.addEventListener('visibilitychange', () => { if (document.hidden) letGo(); });
  /* the game holds the keyboard from the start, and again after any tap on it (in a frame too) */
  canvas.tabIndex = 0; canvas.style.outline = 'none';
  const grab = () => { try { window.focus(); canvas.focus({ preventScroll: true }); } catch (e) {} };
  grab(); setTimeout(grab, 300); box.addEventListener('pointerdown', grab, true);
  let touchV = 0, tDown = false;
  const pdown = (e) => { if (e.target !== canvas) return; tDown = true; const r = canvas.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; touchU = fx < 0.4 ? -1 : fx > 0.6 ? 1 : 0;
    if (FL) { touchV = fy < 0.42 ? 1 : fy > 0.62 ? -1 : 0; return; } if (!touchU) jump(); };   /* in flight: the top of the screen climbs, the bottom dives; a held finger can slide */
  canvas.addEventListener('pointerdown', pdown); canvas.addEventListener('pointermove', (e) => { if (tDown && FL) pdown(e); });
  addEventListener('pointerup', () => { touchU = touchV = 0; tDown = false; }); addEventListener('pointercancel', () => { touchU = touchV = 0; tDown = false; }); canvas.style.touchAction = 'none';
  function jump() { if (FL || P.air || P.done) return; P.air = true; P.vy = 8.5; }

  const cam = { pos: new THREE.Vector3(), aim: new THREE.Vector3(), first: true, shakeK: 0, fov: 58, shake(k) { if (!calm()) this.shakeK = Math.max(this.shakeK, k); } };
  function resize() { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); F.viewHeight && F.viewHeight(h); }
  addEventListener('resize', resize); resize();
  const CRUISE = o.cruise || 17, FAST = o.fast || 25, SLOW = 8;
  let lastTheme = null, stepT = 0;
  const api = { P, C, G, M, Q, paused: false, steerU: () => clamp((held.r - held.l) + touchU, -1, 1), vertU: () => clamp(held.up - held.dn + touchV, -1, 1),
    pause(on) { paused = on; api.paused = on; if (on) letGo(); }, rivals: () => rivals,
    pedal(k, on) { if (k === 'gas' || k === 'brake') held[k] = on ? 1 : 0; },
    fireTurbo() { if (paused || P.done || !(P.bank > 0)) return false; if (P.turbo > 0 && (P.turboLvl || 1) < 2) { P.bank--; P.turboLvl = 2; P.turbo = Math.max(P.turbo, (o.turbo.sec || 1.6)); }
      else if (P.turbo > 0) return false; else { P.bank--; P.turboLvl = 1; P.turbo = o.turbo.sec || 1.6; } S0.turbo = (S0.turbo || 0) + 1; if (o.onTurbo) o.onTurbo(P.turboLvl); return true; },
    gust() { const r = rivals.filter((x) => x.s > P.s && x.s - P.s < 45).sort((a, b) => a.s - b.s)[0]; if (!r) return null; r.slow = 1.8; return r.name; },
    skip() { const g = G.cur; if (g && g.q && !g.done) { none(g, 'skip'); return true; } return false; },   /* proof 8: Skip from the pause card: the question is left unattempted (the page brings it back) */
    aim(k) { const g = G.cur; if (g && g.q && !g.done && k >= 0 && k < g.q.items.length) { g.aimK = k; return true; } return false; }, place: () => P.place, stats: S0, scene, camera, renderer };

  /* the race keeps its own clock: a slow machine (software graphics, under 4 frames a second) still races, in steps of at most 0.05 s;
     only a long stop (a hidden tab, over 1.5 s) is a pause. The shared meter M still counts frame times. */
  let lastNow = 0;
  function frame(now) {
    M.tick(now); const ms = lastNow ? now - lastNow : 1000 / 60; lastNow = now;
    const dt = ms > 1500 ? 0 : Math.min(0.25, ms / 1000); Q.tick && Q.tick(dt);
    if (!paused && !P.done) for (let left = dt; left > 1e-6 && !P.done; left -= 0.05) step(Math.min(0.05, left));
    draw(dt); if (LOOK) LOOK.frame(ctx, dt); L.update(); F.tick(dt); renderer.render(scene, camera); requestAnimationFrame(frame);
  }
  function step(dt) {
    P.t += dt; let u = api.steerU(); const a = C.at(P.s);
    /* o.aim (proof 7): he CHOSE a ring by its answer tile (a tap, or keys 1 2 3): the craft flies to that ring; any arrow or finger takes over again */
    let aimV = 0; const ag = G.cur; if (ag && ag.aimK != null && !ag.done && ag.q && PO) { if (u || (FL && (held.up || held.dn || touchV))) ag.aimK = null; else { u = clamp((ag.sp[ag.aimK] - P.off) / 1.2, -1, 1); if (FL) aimV = clamp((ag.hy[ag.aimK] + PO.y - MID - P.y) / 1.0, -1, 1); ag.moved = true; } }
    /* speed: cruise, faster or slower by his hand; a boost after a right answer; a skid after a wrong one; the snow bank slows */
    const hiNow = FL ? (FL.hiAt ? FL.hiAt(P.s) : FL.hi || 9) : 0;   /* FL.hiAt(s) (proof 7): a low ceiling over a road, the open sky over the sea */
    let want = FL ? (o.cruiseNow ? o.cruiseNow() : CRUISE) : held.up ? FAST : held.dn ? SLOW : (o.cruiseNow ? o.cruiseNow() : CRUISE);
    if (FL && PED) want = held.brake ? (o.slow || 7) : held.gas ? FAST : want;   /* o.pedals: gas and brake are his own; nothing else changes his speed but a turbo he fires */
    else if (FL) want += clamp(-P.vy * (FL.trade || 1.4), -5, 9);   /* real flight: a dive trades height for speed, a climb costs speed */
    const offRoad = !FL && Math.abs(P.off) > ROAD, onIce = a.ice && Math.sign(-a.ice) === Math.sign(P.off) && Math.abs(P.off) > ROAD - 2.6;
    if (offRoad) want = Math.min(want, 9); if (onIce) want += 7; P.ice = onIce ? 1 : 0;
    P.boost = Math.max(0, P.boost - dt * 0.6); P.skid = Math.max(0, P.skid - dt);
    want += P.boost * 10; if (P.skid > 0) want = Math.min(want, 6);
    /* o.turbo.bank (proof 8): a fired turbo burns only while the next open ring is more than o.turbo.safe metres ahead; near a ring it waits
       (its time kept), so a turbo never eats the time he needs to read and steer */
    const nxt = G.cur && G.cur.q && !G.cur.done ? G.cur.s - P.s : 1e9, tSafe = !(o.turbo && o.turbo.bank) || nxt > (o.turbo.safe || 70); P.turboHeld = P.turbo > 0 && !tSafe;
    if (P.turbo > 0 && tSafe) { P.turbo = Math.max(0, P.turbo - dt); want += (o.turbo.add || 16) * (P.turboLvl || 1); if (!P.turbo) P.turboLvl = 0; trailT -= dt; if (o.turbo.trail && trailT <= 0 && (F.one || F.sparks)) {   /* off by default: code particles read as balls behind a picture craft; the boost look comes from Dot's boost pose */
        trailT = 0.03; const cs = o.turbo.cols || [0x4fb8ff, 0xffc23a];   /* two thin jets behind the fans, blue and gold */
        const f0 = pt(C, P.s, 0), f1 = pt(C, P.s + 1, 0), k = P.v * 0.8;   /* they fly on with him, a little slower: a short streak behind the fans, never in the camera */
        [-0.6, 0.6].forEach((d, n) => { const q = pt(C, P.s - 0.5, P.off + d, (o.hover || 0) + 0.7 + P.y); if (F.one) F.one(q.x, q.y, q.z, { vx: (f1.x - f0.x) * k, vy: 0.15, vz: (f1.z - f0.z) * k, g: 0, drag: 1, life: 0.3, s0: 0.07, s1: 0.01, color: cs[n], glow: 0.8, add: true }); else F.sparks(q, 1, cs[n]); }); } }
    if (P.wob > 0) { P.wob = Math.max(0, P.wob - dt); want = Math.min(want, 9); }
    P.v += (want - P.v) * ease(P.v < want ? (o.accel || 1.6) : 2.6, dt);
    /* steering: he slides where he holds; a bend pushes him outward (he must steer through it) */
    P.vo += (u * 9 - P.vo) * ease(9, dt);
    const pv = o.pushCap ? Math.min(P.v, o.pushCap) : P.v, push = a.curve * pv * pv * 0.55;   /* o.pushCap: at turbo speed a bend never pushes him off his answer */
    P.off = clamp(P.off + (P.vo - push) * dt, -(FL ? FL.wide || 9 : ROAD + 4), FL ? FL.wide || 9 : ROAD + 4);
    if (FL) { let v = clamp(held.up - held.dn + touchV + aimV, -1, 1) * (FL.rate || 5.5);
      if (o.level && !(held.up || held.dn || touchV || aimV)) v = clamp(((o.level.y || 0) - P.y) * (o.level.k || 1.4), -(o.level.max || 3), o.level.max || 3);   /* o.level: with no up/down held he eases back to the cruising height (the rings' height): never a forced dive */ P.vy += (v - P.vy) * ease(v ? 5 : 3.5, dt); P.y += P.vy * dt; if (P.y > hiNow) { P.y = FL.hiAt ? P.y + (hiNow - P.y) * ease(2.2, dt) : hiNow; P.vy = Math.min(P.vy, 0); }   /* under a lower ceiling (landing on a road) he glides down, never a jump */
      if (o.assist && G.cur && G.cur.q && !G.cur.done && G.cur.moved) { const g = G.cur, k = nearK(g), d = dRing(g, k), ah = g.s - P.s;   /* gentle help (proof 7): only on the ring he is already almost in, never a choice */
        if (ah > 0 && ah < 40 && !u && g.inK === k && P.t - g.inT > 0.4 && d < PO.r * 1.3 && d > PO.r * 0.25) {   /* never while he steers, only the ring he has been lined up with */ const e = ease(o.assist * (1 - ah / 40), dt); P.off += (g.sp[k] - P.off) * e; if (!(held.up || held.dn || touchV)) P.y += (g.hy[k] + PO.y - MID - P.y) * e; } }
      const fl = FL.floor ? FL.floor(P.s, P.off) : -1e9, lo = Math.max(fl + (FL.clear || 0.9), FL.lo == null ? -1e9 : FL.lo);   /* the land below (treetops, sea stacks, the ridge): never a crash, a cushion lifts him */
      if (P.y < lo) { const hard = P.vy < -2.5 || lo - P.y > 0.4; P.y = lo; P.vy = Math.max(P.vy, hard ? 3.2 : 0.6); if (hard && P.t - (P.nearT || -9) > 1.2) { P.nearT = P.t; S0.near = (S0.near || 0) + 1; cam.shake(0.18); if (o.onNear) o.onNear(fl, P.s); } } }
    P.lean = lerp(P.lean, clamp(u - push * 0.12 + (P.wob > 0 ? Math.sin(P.t * 15) * Math.min(1, P.wob) : 0), -1, 1), ease(P.wob > 0 ? 20 : 8, dt));   /* a wrong ring: a harmless wobble */
    if (!FL && P.air) { P.y += P.vy * dt; P.vy -= 24 * dt; if (P.y <= 0) { P.y = 0; P.air = false; F.spray && F.spray(pt(C, P.s, P.off), 1, 10); } }
    const s0 = P.s; P.s += P.v * dt;
    /* rocks: jump them or go round */
    ROCKS.forEach((r) => { if (!r.hit && s0 < r.s && P.s >= r.s && Math.abs(r.off - P.off) < 1.3 && P.y < 0.6) { r.hit = true; P.hits++; P.v *= 0.4; P.skid = 0.6; cam.shake(0.45); F.sparks(pt(C, r.s, r.off, 0.5), 14, 0xbfbfbf); if (o.onBump) o.onBump(); } });
    /* gates: the card opens far ahead; the span he passes through is his answer */
    G.list.forEach((g) => { if (!g.q && !g.done && P.s > g.s - (o.ahead || 160) && (!o.openNext || !g.i || G.list[g.i - 1].done)) { if (o.skipGate && o.skipGate(g.i, g.s)) { g.done = true; g.skip = true; } else open(g); }   /* o.skipGate(i, s): a page that places gates as he goes (proof 5's fluent lane) passes over a spot */ if (g.q && !g.done && s0 < g.s && P.s >= g.s) cross(g); });
    if (G.cur && !G.cur.done && (Math.abs(u) > 0.1 || (FL && (held.up || held.dn || touchV)))) G.cur.moved = true;   /* he steered while this question was up */
    G.list.forEach((g) => { if (g.q && !g.done) { const k = nearK(g); g.pins.forEach((p, j) => p.el.classList.toggle('rl-near', j === k && P.s > g.s - 70)); if (g === G.cur && k !== g.inK) { g.inK = k; g.inT = P.t; } } });
    /* rivals: steady pace, they steer to their own line and round rocks; he can pass them */
    rivals.forEach((r) => { const ra = C.at(r.s); r.slow = Math.max(0, (r.slow || 0) - dt);
      r.v += ((o.rivalBase || o.cruise || 17) * r.pace * (1 + 0.05 * Math.sin(P.t * 0.7 + r.s * 0.01)) * (r.slow > 0 ? 0.55 : 1) * (r.kick > 0 ? 1.3 : 1) - r.v) * ease(1.2, dt); r.kick = Math.max(0, (r.kick || 0) - dt);   /* r.kick (set by a page): a rival's own short push */
      const rock = ROCKS.find((x) => x.s > r.s && x.s - r.s < 25 && Math.abs(x.off - r.off) < 1.6); if (rock) r.want = rock.off > 0 ? rock.off - 2.6 : rock.off + 2.6; else if (Math.random() < dt * 0.15) r.want = [-3, 0, 3][(Math.random() * 3) | 0];
      r.off += (r.want - r.off) * ease(1.5, dt) - ra.curve * r.v * r.v * 0.02 * dt;
      if (FL) { if (r.wy == null || Math.random() < dt * 0.2) r.wy = o.rivalY ? o.rivalY[0] + Math.random() * (o.rivalY[1] - o.rivalY[0]) : (FL.lo || 0) + 1.5 + Math.random() * 4;   /* o.rivalY: the rivals' own height band (proof 8: above the rings, never in front of them) */ r.y = (r.y == null ? r.wy : r.y) + (r.wy - (r.y || 0)) * ease(0.8, dt); if (FL.floor) r.y = Math.max(r.y, FL.floor(r.s, r.off) + 1.4); r.off = clamp(r.off, -(FL.wide || 9), FL.wide || 9); } r.s = Math.min(C.len - 1, r.s + r.v * dt); });
    const was = P.place; P.place = 1 + rivals.filter((r) => r.s > P.s).length;
    if (was !== P.place && o.onPlace) { const by = rivals.filter((r) => (r.s > P.s) !== (r._ahead)); o.onPlace(P.place, was, by.map((r) => r.name)); }
    rivals.forEach((r) => { r._ahead = r.s > P.s; });
    const th = a.theme; if (th !== lastTheme) { lastTheme = th; const t = TH[th]; scene.fog.color.setHex(t.fog || 0xdbe9f2); scene.background.setHex(t.sky || 0x6a9ad8); if (o.onTheme) o.onTheme(th); }
    if (P.s >= C.len - 4) { P.done = true; if (o.onFinish) o.onFinish({ place: P.place, time: P.t, hits: P.hits }); }
    /* the snow (or dust) he throws up when he turns hard or brakes */
    stepT -= dt; if (stepT <= 0 && !P.air && (Math.abs(u) > 0.5 || held.dn) && F.spray) { stepT = 0.08; F.spray(pt(C, P.s, P.off), -Math.sign(u || 1), 5); }
  }
  const _lp = new THREE.Vector3();
  function draw(dt) {
    if (PO) G.list.forEach((g) => { if (!g.wl || g.done) return; const near = o.portals.labelInRing ? clamp((g.s - P.s - 3) / 5, 0, 1) : clamp((g.s - P.s - 14) / 14, 0, 1);   /* in its ring, the answer stays until the last 3 to 8 m */   /* the panel fades in the last metres (the HUD has the answers), so it never sweeps over the HUD */
      const nr = o.portals.nearRing ? clamp((g.s - P.s - o.portals.nearRing[0]) / o.portals.nearRing[1], o.portals.nearRing[2] || 0.25, 1) : 1;   /* o.portals.nearRing [m, over, floor] (proof 11): a ring he is about to fly through thins out, so it never fills the screen */
      g.wl.forEach((w, j) => { if (o.portals.nearRing) { w.ring.material.transparent = true; w.ring.material.opacity = nr; w.glow.visible = nr > 0.5; }
        if (o.portals.minPx) { const base = o.portals.labelScale || 0.78, d = Math.max(0.5, camera.position.distanceTo(w.lab.getWorldPosition(_lp))), px = PO.lh * base * box.clientHeight / (2 * d * Math.tan(camera.fov * Math.PI / 360)), mp = typeof o.portals.minPx === 'function' ? o.portals.minPx() : o.portals.minPx;
          const gap = g.sp.length > 1 ? Math.min(...g.sp.slice(1).map((x, q) => Math.abs(x - g.sp[q]))) : 99, cap = Math.max(base, Math.min(base * (o.portals.maxGrow || 4), 0.92 * gap / PO.lw));
          w.lab.scale.setScalar(px < mp ? Math.min(base * mp / px, cap) : base); }   /* never wider than the gap to the next lane, so answers never overlap */   /* o.portals.minPx (proof 11): a far answer grows until it is at least this tall on the screen, so he can read it at every distance */
        w.lab.material.opacity = near; w.lab.visible = near > 0.02; if (!calm()) w.glow.material.opacity = (w.glow.userData.fire ? 0.16 : 0.12) + (w.glow.userData.fire ? 0.16 : 0.08) * (0.5 + 0.5 * Math.sin(P.t * (w.glow.userData.fire ? 9 : 4) + j)); }); });
    const a = C.at(P.s), p = pt(C, P.s, P.off, P.y); me.position.copy(p);
    if (o.racer.roll) me.material.rotation = lerp(me.material.rotation, -P.lean * o.racer.roll, ease(10, dt));   /* a craft with one picture banks by tilting it */
    const tilt = o.racer.poseBySteer ? api.steerU() : P.lean;   /* o.racer.poseBySteer: the bank picture only while he steers (Meir 11:32 PM), never from a bend alone */
    me.material.map = P.air ? (RT.air || RT.back) : tilt < -0.35 ? (RT.left || RT.back) : tilt > 0.35 ? (RT.right || RT.back) : (P.boost > 0.3 && RT.boost) ? RT.boost : RT.back;   /* boost: after a right answer */
    if (FL) { me.position.y += HOV + (calm() ? 0 : Math.sin(P.t * 3.1) * 0.08); me.material.rotation = calm() ? 0 : -P.lean * (o.racer.roll || 0.1); }
    else if (SHW) { /* a kart: it tilts into the turn, bounces a little with speed, and its shadow stays on the ground (smaller in a jump) */
      me.material.rotation = calm() ? 0 : -P.lean * 0.13 - a.bank * 0.5;
      if (HOV) me.position.y += HOV + (calm() ? 0 : Math.sin(P.t * 3.1) * 0.07); else if (!P.air && !calm()) me.position.y += Math.abs(Math.sin(P.t * 17)) * 0.025 * Math.min(1, P.v / 18);
      const g0 = pt(C, P.s, P.off, 0.03); meSh.position.copy(g0); meSh.rotation.y = -a.h; meSh.scale.setScalar(SHW * Math.max(0.55, 1 - P.y * 0.12)); }
    rivals.forEach((r, ri) => { const q = pt(C, r.s, r.off, FL ? r.y || 0 : 0); r.sp.position.copy(q); if (HOV) r.sp.position.y += HOV + (calm() ? 0 : Math.sin(P.t * 2.7 + ri * 1.9) * 0.07); r.hov = r.sp.position.y - q.y; if (SHW) { r.sp.userData.sh.position.copy(q).add(new THREE.Vector3(0, 0.03, 0)); r.sp.userData.sh.rotation.y = -C.at(r.s).h; } r.pin.el.style.opacity = (r.s - P.s > -8 && r.s - P.s < 20 && Math.abs(r.off - P.off) < 2.6) ? 0 : 1; r.pin.at.copy(q).add(new THREE.Vector3(0, 2.3, 0)); });
    /* the camera: behind him along the course's heading, a little lower and wider when fast, leaning into a turn */
    const hh = a.h, back = (o.cam && o.cam.back || 7.2) - Math.min(1.5, P.boost), up = (o.cam && o.cam.up || 3.1), port = camera.aspect < 0.9;
    const bk = back + (port ? 2.4 : 0);   /* forward along the course is (sin h, 0, -cos h): the camera sits bk behind that */
    const want = new THREE.Vector3(p.x - Math.sin(hh) * bk, a.y + up + (port ? 1 : 0) + P.y * (FL ? 0.9 : 0.35) + (FL ? clamp(P.vy * 0.12, -0.6, 0.6) : 0), p.z + Math.cos(hh) * bk);
    const ahead = C.at(P.s + 14), aim = new THREE.Vector3(ahead.x + Math.cos(ahead.h) * P.off * 0.6, ahead.y + ((o.cam && o.cam.aimUp) || 1.2) + (FL ? P.y * 0.85 : 0), -(P.s + 14) + Math.sin(ahead.h) * P.off * 0.6); if (FL && o.cam && o.cam.pitch && !calm()) aim.y += clamp(P.vy || 0, -6, 6) * o.cam.pitch;   /* o.cam.pitch (opt-in): the view noses up in a climb, down in a dive */
    if (cam.first || calm()) { cam.pos.copy(want); cam.aim.copy(aim); cam.first = false; } else { cam.pos.lerp(want, ease(8, dt)); cam.aim.lerp(aim, ease(10, dt)); }
    camera.position.copy(cam.pos); if (cam.shakeK > 0) { cam.shakeK = Math.max(0, cam.shakeK - dt * 1.8); camera.position.x += (Math.random() - 0.5) * cam.shakeK * 0.5; camera.position.y += (Math.random() - 0.5) * cam.shakeK * 0.5; }
    camera.lookAt(cam.aim); if (!calm()) camera.rotateZ(-P.lean * ((o.cam && o.cam.roll) || 0.04));   /* o.cam.roll (proof 8, opt-in): the view banks more into a turn */
    const fw = calm() ? 58 : 56 + clamp((P.v - 12) * 0.6, 0, 14); cam.fov = lerp(cam.fov, port ? fw + 14 : fw, ease(3, dt)); camera.fov = cam.fov; camera.updateProjectionMatrix();
    pano.position.x = camera.position.x; pano.position.z = camera.position.z;
    sun.position.set(p.x + 30, p.y + 50, p.z + 20); sun.target.position.copy(p);
  }
  const ctx = { scene, camera, renderer, C, P, rivals, ROCKS, G, Q, F, L, M, TH, tex, load, pt: (s, off, up) => pt(C, s, off, up), cam, held, o };
  api.ctx = ctx; if (LOOK) LOOK.build(ctx);
  requestAnimationFrame(frame);
  window.__race = api;
  return api;
}
export default { race, course };
