/* v2/app/games/rally/world.js: THE WORLD of Midbar Rally (2.0, seat G-RALLY; GAMES-2-REBUILD.md adventure #3, "Ground racing: dunes,
   cliffs, shortcuts, math facts, rival racers, vehicle customization").
   A real 3D desert course in three.js (2.0's own copy in v2/app/lib), built once per mission from the level's plan:
     - the ground is one sand surface that follows the course: a racing line with rolling dunes and big crests he really flies off,
       rising into dune walls on both sides; in the canyon the walls are red rock (art/pics/game-tex-canyon) and close in;
     - FORKS: the course splits into three sand channels between dune ridges, each entered through a carved sandstone gate
       (art/pics/dash-gate); the number on each gate is a crisp DOM label (GFX.labels), never painted into the picture;
     - CRYSTAL ROWS (the canyon): rows of real 3D crystals (art/models/game-crystal.glb) lying across one lane;
     - STORM WALLS (the sandstorm): towering walls of blowing sand (art/pics/dash-sandstorm-*) across the course;
     - the craft he drives and the three rival craft are library art (art/pics/game-hover-*), each a cut-out that leans into a turn,
       bobs on its fans, throws sand and casts a soft shadow; nothing he sees is drawn in code (RULES 17): code adds movement, light,
       sand and sparks only.
   Physics: speed is his (hold gas, let go to cruise, brake to stop), steering slides across the channel at any speed, the craft
   follows the ground and leaves it off a crest (gravity brings it back: big air, a landing thump); rivals race on their own lines
   and are rubber-banded so a boy who stops to think is never left far behind (thinking time costs nothing).
   The world never judges an answer: game.js asks it what he did (which gate, how many rows) and tells it what to show. */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
import GFX from '../../stage/gfx-kit.js';
const { clamp, lerp, ease, calm } = GFX;

export const LANES = [-6, 0, 6], ROAD = 9.5, HOVER = 0.75;
const DS = 2;                                   /* one ground row every 2 m along the course */
const COLS = [-95, -74, -58, -45, -35, -27, -21, -16.5, -13, -11, -9.5, -8, -6.5, -5, -3.5, -2, -1, 0, 1, 2, 3.5, 5, 6.5, 8, 9.5, 11, 13, 16.5, 21, 27, 35, 45, 58, 74, 95];
const CHUNK = 50;                               /* rows per ground chunk (100 m): culled on its own */
const PIC = (n) => '/pics/' + n + '.webp';
/* every library file this world names, spelled out so v2/build.js copies it into the site */
export const ART = ['/pics/game-race-pano-canyon.webp', '/pics/game-tex-sand.webp', '/pics/game-tex-canyon.webp', '/pics/dash-gate.webp', '/pics/dash-gate-gold.webp',
  '/pics/dash-sandstorm-1.webp', '/pics/dash-sandstorm-2.webp', '/pics/game-race-finish-arch.webp', '/pics/dash-props-oasis-1.webp', '/pics/dash-props-oasis-2.webp',
  '/pics/dash-props-canyon-1.webp', '/pics/dash-props-canyon-2.webp', '/models/game-rock-2.glb', '/models/game-crystal.glb'];
const R = Math.random;

/* ---------------------------------------------------------------- the course */
/* plan: [{ kind:'start'|'fork'|'rows'|'storm'|'jump'|'finish', at: metres, ... }], themes: [{ from, theme:'dunes'|'canyon'|'storm'|'camp' }] */
function buildCourse(plan, themes, len) {
  const n = Math.ceil(len / DS) + 2, X = new Float32Array(n), Z = new Float32Array(n), H = new Float32Array(n), Y = new Float32Array(n), T = new Array(n);
  let h = 0, x = 0, z = 0;
  const themeAt = (s) => { let t = themes[0].theme; for (const th of themes) if (s >= th.from) t = th.theme; return t; };
  const forks = plan.filter((p) => p.kind === 'fork'), jumps = plan.filter((p) => p.kind === 'jump'), walls = plan.filter((p) => p.kind === 'storm');
  for (let i = 0; i < n; i++) {
    const s = i * DS; let curve = 0.0105 * Math.sin(s / 210 + 0.6) + 0.006 * Math.sin(s / 77 + 2.1);
    /* straight through a fork, a crystal run, a storm wall and the start: he must see where he is going */
    for (const f of forks) if (s > f.at - 120 && s < f.at + 70) curve *= 0.15;
    for (const w of walls) if (s > w.at - 90 && s < w.at + 10) curve *= 0.3;
    if (s < 90) curve = 0;
    if (themeAt(s) === 'canyon') curve *= 0.7;
    h = clamp(h + curve * DS, -0.75, 0.75); x += Math.sin(h) * DS; z -= Math.cos(h) * DS;
    X[i] = x; Z[i] = z; H[i] = h; T[i] = themeAt(s);
    /* the racing line rolls over dunes; a crest he flies off after every fork and at each jump */
    let y = 2.6 * Math.sin(s / 95) + 1.4 * Math.sin(s / 41 + 1.3) + 0.6 * Math.sin(s / 17 + 0.4);
    if (s < 60) y *= s / 60;
    for (const f of forks) { const d = s - f.at; if (d > -60 && d < 50) y = lerp(y, 0, clamp(1 - Math.abs(d - 0) / 60, 0, 1)); }
    Y[i] = y;
  }
  /* crests: a smooth ramp up, then the ground falls away (he leaves it at speed) */
  const crest = (s, at, hgt, up) => { const d = s - at; if (d < -up || d > 26) return 0; if (d <= 0) { const k = (d + up) / up; return hgt * k * k * (3 - 2 * k); } const k = d / 26; return hgt * (1 - k) * (1 - k) * (1 - k); };
  const can = themes.find((th) => th.theme === 'canyon'), canEnd = can ? (themes[themes.indexOf(can) + 1] || { from: len }).from : 0;
  const canyonK = (s) => can ? clamp((s - can.from) / 45, 0, 1) * clamp((canEnd - s) / 45, 0, 1) : 0;   /* the walls rise and fall away, never a cut */
  const C = {
    len, n, X, Z, H, Y, T, forks, jumps, walls, themeAt, canyonK,
    crests: jumps.map((j) => ({ at: j.at, h: j.h || 3.2, up: j.up || 22 })).concat(forks.map((f) => ({ at: f.at + 62, h: 2.6, up: 20 }))),
    at(s) { const f = clamp(s / DS, 0, n - 1.001), i = f | 0, k = f - i;
      return { x: lerp(X[i], X[i + 1], k), z: lerp(Z[i], Z[i + 1], k), h: lerp(H[i], H[i + 1], k), y: lerp(Y[i], Y[i + 1], k), theme: T[i] }; },
    /* height of the ground at distance s and side offset u (u > 0 is to his right) */
    ground(s, u) {
      const c = C.at(s); let y = c.y; for (const k of C.crests) y += crest(s, k.at, k.h, k.up) * clamp(1.4 - Math.abs(u) / 14, 0, 1);
      const a = Math.abs(u), ck = canyonK(s);
      if (ck > 0 && a > 12) { const k = a - 12; y += ck * (Math.min(k * 2.6 + k * k * 0.18, 46) + 2 * Math.sin(s / 13 + u / 5)); }
      if (ck < 1 && a > ROAD) { const k = a - ROAD; y += (1 - ck) * (k * 0.2 + k * k * 0.0035 + (k > 5 ? 2.6 * Math.sin(s / 31 + u / 11) * Math.min(1, (k - 5) / 12) + 4.5 * Math.sin(s / 83 + u / 23 + 1) * Math.min(1, (k - 5) / 30) : 0)); }
      /* the dune ridges between the three channels of a fork */
      for (const f of C.forks) { const d = s - f.at; if (d > -2 && d < 46) { const e = clamp(Math.min(d + 2, 46 - d) / 8, 0, 1);
        for (const r of [-3, 3]) { const q = Math.abs(u - r); if (q < 1.6) y += 2.3 * e * (1 - (q / 1.6) * (q / 1.6)); } } }
      return y;
    },
    /* the world point at (s, u, up) */
    pt(s, u, up = 0, out) { const c = C.at(s), v = out || new THREE.Vector3(); v.set(c.x + Math.cos(c.h) * u, C.ground(s, u) + up, c.z + Math.sin(c.h) * u); return v; },
    side(s) { const c = C.at(s); return { cx: Math.cos(c.h), cz: Math.sin(c.h), fx: Math.sin(c.h), fz: -Math.cos(c.h) }; }
  };
  return C;
}

/* ---------------------------------------------------------------- the world */
export async function makeWorld(canvas, box, o) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, 1, 0.3, 900);
  const Q = GFX.quality(renderer, { key: 'rally' }), M = GFX.meter();
  const SKY = new THREE.Color(0x2d71cf), FOG_DAY = new THREE.Color(0xe9c99a), FOG_STORM = new THREE.Color(0xc79a62);
  scene.background = SKY.clone(); scene.fog = new THREE.Fog(FOG_DAY.clone(), 90, 420);
  const DUSK = o.sky === 'dusk';   /* the later levels race into the evening: warm low sun, a rose sky */
  if (DUSK) { FOG_DAY.set(0xe8a77c); }
  const hemi = new THREE.HemisphereLight(DUSK ? 0xffc9a0 : 0xfff1d6, DUSK ? 0x7a4a5a : 0xb07a45, DUSK ? 0.9 : 1.05); scene.add(hemi);
  const sun = new THREE.DirectionalLight(DUSK ? 0xffa060 : 0xffe2b0, DUSK ? 2.4 : 2.1); sun.position.set(30, 60, 20); scene.add(sun); scene.add(sun.target);
  Q.shadowLight(sun, 14);

  const texL = new THREE.TextureLoader(), cache = {};
  const tex = (name, rep) => { const k = name + (rep ? ':r' : ''); if (cache[k]) return cache[k];
    const t = texL.load(PIC(name)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } return (cache[k] = t); };
  const gltf = new GLTFLoader(), load = (n) => new Promise((ok) => gltf.load('/models/' + n + '.glb', (g) => ok(g.scene), undefined, () => ok(null)));

  /* the sky: a painted panorama of mesas around the whole horizon (art/pics/game-race-pano-canyon), mirror-wrapped */
  const pt = tex('game-race-pano-canyon'); pt.wrapS = THREE.MirroredRepeatWrapping; pt.repeat.set(4, 1);
  const pano = new THREE.Mesh(new THREE.CylinderGeometry(620, 620, 300, 48, 1, true), new THREE.MeshBasicMaterial({ map: pt, side: THREE.BackSide, fog: false, depthWrite: false }));
  pano.position.y = 110; pano.renderOrder = -2; scene.add(pano);

  const C = buildCourse(o.plan, o.themes, o.len);
  const W = { C, scene, camera, renderer, Q, M, LANES };

  /* ---------- the ground: chunks of one sand surface (and red rock walls in the canyon) ---------- */
  const sandT = tex('game-tex-sand', true), rockT = tex('game-tex-canyon', true);
  const sandM = new THREE.MeshLambertMaterial({ map: sandT, vertexColors: true }), rockM = new THREE.MeshLambertMaterial({ map: rockT, vertexColors: true });
  const nc = COLS.length, v3 = new THREE.Vector3();
  for (let r0 = 0; r0 < C.n - 1; r0 += CHUNK) {
    const r1 = Math.min(C.n - 1, r0 + CHUNK), rows = r1 - r0 + 1;
    const pos = new Float32Array(rows * nc * 3), uv = new Float32Array(rows * nc * 2), col = new Float32Array(rows * nc * 3), uvR = new Float32Array(rows * nc * 2);
    for (let r = 0; r < rows; r++) { const s = (r0 + r) * DS, c = C.at(s);
      for (let j = 0; j < nc; j++) { const u = COLS[j], k = (r * nc + j);
        C.pt(s, u, 0, v3); pos[k * 3] = v3.x; pos[k * 3 + 1] = v3.y; pos[k * 3 + 2] = v3.z;
        uv[k * 2] = u / 7; uv[k * 2 + 1] = s / 7;
        uvR[k * 2] = s / 22; uvR[k * 2 + 1] = (v3.y - c.y) / 16;
        /* light and shade: the channel a little darker where many wheels... (no wheels: fans) blew it smooth; far dunes paler in the haze */
        const a = Math.abs(u), shade = a < ROAD ? 0.93 + 0.04 * Math.sin(s / 5 + u) : 1 - Math.min(0.18, Math.max(0, (C.ground(s + 2, u) - C.ground(s - 2, u))) * 0.05);
        col[k * 3] = shade; col[k * 3 + 1] = shade * 0.98; col[k * 3 + 2] = shade * 0.95; } }
    const idxS = [], idxR = [];
    for (let r = 0; r < rows - 1; r++) { const s = (r0 + r) * DS, canyon = C.canyonK(s + 1) > 0.3;
      for (let j = 0; j < nc - 1; j++) { const a = r * nc + j, b = a + 1, c2 = a + nc, d = c2 + 1, wall = canyon && Math.max(Math.abs(COLS[j]), Math.abs(COLS[j + 1])) > 12.5;
        (wall ? idxR : idxS).push(a, b, c2, b, d, c2); } }
    const mk = (idx, uvs, mat) => { if (!idx.length) return; const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.setIndex(idx); g.computeVertexNormals(); g.computeBoundingSphere(); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; scene.add(m); };
    mk(idxS, uv, sandM); mk(idxR, uvR, rockM);
  }

  /* ---------- scenery cut-outs: palms, tents, rocks, desert bushes (art/pics/dash-props-*), one merged mesh per sheet per stretch ---------- */
  const SHEETS = {   /* [x0, y0, x1, y1] of each prop in its 1100 x 440 sheet, and its height in metres */
    'dash-props-oasis-1': [[49, 15, 317, 423, 11], [440, 175, 660, 423, 6.5], [755, 235, 1079, 423, 6]],
    'dash-props-oasis-2': [[68, 251, 298, 423, 2.6], [464, 285, 637, 423, 1.3], [809, 255, 1024, 423, 1.9]],
    'dash-props-canyon-1': [[91, 15, 276, 423, 16], [444, 235, 656, 423, 3.2], [813, 306, 1020, 423, 1.4]],
    'dash-props-canyon-2': [[74, 239, 293, 423, 1.8], [429, 228, 672, 423, 1.6], [775, 232, 1058, 423, 2.2]]
  };
  const sheetMat = {}; for (const k in SHEETS) sheetMat[k] = new THREE.MeshLambertMaterial({ map: tex(k), alphaTest: 0.45, side: THREE.DoubleSide });
  const SET = { dunes: [['dash-props-oasis-1', 0, 0.35], ['dash-props-oasis-1', 1, 0.2], ['dash-props-oasis-2', 0, 0.2], ['dash-props-oasis-2', 1, 0.25], ['dash-props-oasis-2', 2, 0.12], ['dash-props-canyon-2', 0, 0.1]],
    canyon: [['dash-props-canyon-1', 0, 0.3], ['dash-props-canyon-1', 1, 0.25], ['dash-props-canyon-1', 2, 0.25], ['dash-props-canyon-2', 2, 0.2], ['dash-props-canyon-2', 1, 0.08]],
    storm: [['dash-props-canyon-2', 0, 0.4], ['dash-props-oasis-2', 0, 0.35], ['dash-props-canyon-1', 2, 0.25]],
    camp: [['dash-props-oasis-1', 2, 0.5], ['dash-props-oasis-1', 0, 0.5]] };
  const pickW = (list) => { let t = R() * list.reduce((a, b) => a + b[2], 0); for (const e of list) { if ((t -= e[2]) <= 0) return e; } return list[0]; };
  for (let s0 = 0; s0 < C.len; s0 += 120) {
    const quads = {};
    for (let s = s0; s < Math.min(C.len, s0 + 120); s += 7 + R() * 6) {
      const th = C.canyonK(s) > 0.5 ? 'canyon' : C.at(s).theme === 'canyon' ? 'dunes' : C.at(s).theme, set = SET[th] || SET.dunes;
      for (const sideK of [-1, 1]) { if (R() < 0.35) continue;
        const e = pickW(set), [x0, y0, x1, y1, hm] = SHEETS[e[0]][e[1]];
        const near = C.canyonK(s) > 0.5 ? 11 + R() * 1.5 : ROAD + 2.5 + Math.pow(R(), 1.6) * 34, u = sideK * near, base = C.pt(s, u, -0.15), sd = C.side(s);
        const hh = hm * (0.8 + R() * 0.45), ww = hh * (x1 - x0) / (y1 - y0), q = quads[e[0]] = quads[e[0]] || [];
        const yaw = (R() - 0.5) * 0.5, cx = Math.cos(yaw) * sd.cx - Math.sin(yaw) * sd.fx, cz = Math.cos(yaw) * sd.cz - Math.sin(yaw) * sd.fz;
        q.push([base.x, base.y, base.z, cx, cz, ww, hh, x0 / 1100, 1 - y1 / 440, x1 / 1100, 1 - y0 / 440]); } }
    for (const k in quads) { const L = quads[k], P = new Float32Array(L.length * 12), U = new Float32Array(L.length * 8), I = [];
      L.forEach((q, i) => { const [x, y, z, cx, cz, w, h, u0, v0, u1, v1] = q, hw = w / 2, o4 = i * 4;
        P.set([x - cx * hw, y, z - cz * hw, x + cx * hw, y, z + cz * hw, x + cx * hw, y + h, z + cz * hw, x - cx * hw, y + h, z - cz * hw], i * 12);
        U.set([u0, v0, u1, v0, u1, v1, u0, v1], i * 8); I.push(o4, o4 + 1, o4 + 2, o4, o4 + 2, o4 + 3); });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I);
      g.computeVertexNormals(); const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 1, 0);   /* lit from above like the ground */
      g.computeBoundingSphere(); const m = new THREE.Mesh(g, sheetMat[k]); m.castShadow = false; scene.add(m); }
  }

  /* rocks (art/models/game-rock-2.glb) scattered on the dunes beside the channel */
  const rockM2 = await load('game-rock-2');
  if (rockM2) { const nR = 120, rp = GFX.propsFromModel(scene, rockM2, nR, Q); let i = 0;
    for (let s = 40; s < C.len && i < nR; s += 30) for (const sk of [-1, 1]) { if (i >= nR || R() < 0.3) continue;
      const u = sk * (ROAD + 1.5 + R() * 14), p = C.pt(s + R() * 20, u, -0.3); rp.place(i++, p.x, p.y, p.z, R() * 6.28, 0.7 + R() * 1.8); } rp.show(i); }

  /* ---------- the fork gates (art/pics/dash-gate, glowing gold: dash-gate-gold) ---------- */
  const gateT = tex('dash-gate'), gateGold = tex('dash-gate-gold');
  const gateGeo = new THREE.PlaneGeometry(1, 1); gateGeo.translate(0, 0.5, 0);
  W.gates = C.forks.map((f) => LANES.map((u, li) => {
    const m = new THREE.Mesh(gateGeo, new THREE.MeshLambertMaterial({ map: gateT, alphaTest: 0.4, transparent: true, side: THREE.DoubleSide }));
    const p = C.pt(f.at, u, -0.2), c = C.at(f.at); m.position.copy(p); m.rotation.y = -c.h; m.scale.set(5.6, 5.6, 1); scene.add(m);
    return { mesh: m, lane: li, at: f.at, u, top: C.pt(f.at, u, 4.62), state: 'stand', t: 0 }; }));
  W.gateGlow = (fi, li) => { const g = W.gates[fi] && W.gates[fi][li]; if (!g) return; g.mesh.material.map = gateGold; g.mesh.material.needsUpdate = true; g.state = 'glow'; g.t = 0; };
  W.gateSink = (fi, li) => { const g = W.gates[fi] && W.gates[fi][li]; if (!g) return; g.state = 'sink'; g.t = 0; };

  /* ---------- crystal rows (art/models/game-crystal.glb) ---------- */
  const crystalM = await load('game-crystal');
  const MAXC = 220, cr = crystalM ? GFX.propsFromModel(scene, crystalM, MAXC, null) : null;
  W.rows = [];   /* { at, lane, n, got, gone } */
  W.setRows = (rows) => { W.rows = rows.map((r) => Object.assign({ got: false, gone: false, spin: R() * 6 }, r)); placeRows(0); };
  function placeRows(t) { if (!cr) return; let i = 0;
    for (const r of W.rows) { if (r.got || r.gone) continue; const u0 = LANES[r.lane], w = Math.min(4.8, 0.7 * r.n);
      for (let k = 0; k < r.n && i < MAXC; k++) { const u = u0 - w / 2 + (r.n === 1 ? w / 2 : (w * k) / (r.n - 1)), p = C.pt(r.at, u, 0.55 + 0.18 * Math.sin(t * 3 + k + r.spin));
        cr.place(i++, p.x, p.y, p.z, t * 1.6 + k, 1.45); } if (!calm() && R() < 0.08) { const q = C.pt(r.at, u0 + (R() - 0.5) * w, 1.2 + R()); F.sparks(q, 2, 0x9fe8ff); } }
    cr.show(i); }

  /* ---------- storm walls (art/pics/dash-sandstorm-1/-2) ---------- */
  const stormT = [tex('dash-sandstorm-1'), tex('dash-sandstorm-2')];
  W.walls = C.walls.map((w, i) => { const g = new THREE.Group(), c = C.at(w.at);
    for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(110, 38), new THREE.MeshBasicMaterial({ map: stormT[(i + k) % 2], transparent: true, depthWrite: false, fog: false, opacity: 0.96, side: THREE.DoubleSide }));
      m.position.set((k - 1) * 22, 13 + k * 1.5, -k * 3); m.scale.x = k === 1 ? -1 : 1; g.add(m); }
    g.position.copy(C.pt(w.at, 0, -1)); g.rotation.y = -c.h; scene.add(g); return { g, at: w.at, open: false, t: 0 }; });
  W.wallOpen = (i) => { const w = W.walls[i]; if (w && !w.open) { w.open = true; w.t = 0; } };

  /* ---------- the finish arch (art/pics/game-race-finish-arch) ---------- */
  const fin = o.plan.find((p) => p.kind === 'finish');
  if (fin) { const m = new THREE.Mesh(gateGeo, new THREE.MeshLambertMaterial({ map: tex('game-race-finish-arch'), alphaTest: 0.4, side: THREE.DoubleSide }));
    m.position.copy(C.pt(fin.at, 0, -0.2)); m.rotation.y = -C.at(fin.at).h; m.scale.set(22, 14, 1); scene.add(m); }

  /* ---------- the craft: his and the rivals' (art/pics/game-hover-*) ---------- */
  const shadowT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 31);
    g.addColorStop(0, 'rgba(40,20,0,0.55)'); g.addColorStop(1, 'rgba(40,20,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();   /* a soft shadow: light, not a thing */
  const shadowGeo = new THREE.PlaneGeometry(1, 1); shadowGeo.rotateX(-Math.PI / 2);
  function craft(skin) {
    const mats = {}; for (const k in skin) { mats[k] = new THREE.SpriteMaterial({ map: tex(skin[k]), fog: true }); }
    const sp = new THREE.Sprite(mats.back); sp.center.set(0.5, 0.04); sp.scale.set(2.55, 3.4, 1); scene.add(sp);
    const sh = new THREE.Mesh(shadowGeo, new THREE.MeshBasicMaterial({ map: shadowT, transparent: true, depthWrite: false })); sh.scale.set(3.2, 1, 3.6); scene.add(sh);
    return { sp, sh, mats, skin, pose: 'back', s: 0, u: 0, y: 0, vy: 0, v: 0, us: 0, air: false, airT: 0, lean: 0, bob: R() * 6,
      setPose(p) { if (!this.mats[p]) p = 'back'; if (p !== this.pose) { this.pose = p; this.sp.material = this.mats[p]; } } };
  }
  W.player = craft(o.skin);
  W.rivals = (o.rivals || []).map((r, i) => Object.assign(craft({ back: r.pic }), { name: r.name, base: r.speed, s: 46 + i * 9, u: LANES[(i + 1) % 3], lane: (i + 1) % 3, want: LANES[(i + 1) % 3], wobble: 0 }));
  W.setSkin = (skin) => { const p = W.player; for (const k in p.mats) p.mats[k].dispose(); p.mats = {}; for (const k in skin) p.mats[k] = new THREE.SpriteMaterial({ map: tex(skin[k]), fog: true }); p.pose = ''; p.setPose('back'); };

  /* ---------- effects and labels ---------- */
  const F = W.fx = GFX.fx(scene, camera, Q);
  W.labels = GFX.labels(camera, box, { ref: 14, minPx: 46 });
  const lab = new THREE.Vector3();

  /* ---------- driving ---------- */
  const IN = W.input = { gas: false, brake: false, left: false, right: false, aim: null };   /* aim: a lane he chose by tapping or typing */
  const P = W.player;
  W.cfg = { vmax: 25, cruise: 9, turbo: 38, slow: 1 };
  W.turbo = 0; W.bog = 0; W.hold = null;   /* hold: { at } stop the craft before this point (a choice not made yet, a closed wall) */
  W.lock = null;                           /* { from, to, lane }: walls of the channel he entered */
  W.dist = 0; W.time = 0; W.paused = false;
  W.events = [];
  const emit = (e) => { W.events.push(e); };

  function drive(dt) {
    const cfg = W.cfg, slow = cfg.slow, vmax = cfg.vmax * slow;
    let want = IN.gas ? vmax : cfg.cruise * Math.min(1, slow + 0.2);
    if (IN.brake) want = 0;
    if (W.turbo > 0) { want = cfg.turbo * Math.max(0.75, slow); W.turbo = Math.max(0, W.turbo - dt); }
    if (W.bog > 0) { want = Math.min(want, 6); W.bog = Math.max(0, W.bog - dt); }
    if (Math.abs(P.u) > ROAD && C.canyonK(P.s) < 0.5) want = Math.min(want, 10);   /* soft sand off the channel */
    /* a stop he must not drive through: ease to a halt just before it */
    if (W.hold) { const left = W.hold.at - P.s; if (left < 80) W.turbo = 0; if (left < 60) want = Math.min(want, Math.max(0, Math.sqrt(Math.max(0, left - 4) * 2 * 9))); if (left < 3.5) { P.v = Math.min(P.v, 0.5); } }
    const acc = want > P.v ? (W.turbo > 0 ? 22 : IN.gas ? 11 : 4) : IN.brake ? 26 : 8;
    P.v = P.v + clamp(want - P.v, -acc * dt, acc * dt);
    /* steering: a slide across the channel at any speed (he can line up while stopped), leaning into it */
    const st = (IN.right ? 1 : 0) - (IN.left ? 1 : 0);
    let tu = null; if (IN.aim != null && !st) tu = LANES[IN.aim];
    const maxU = 7.5 + 4.5 * clamp(P.v / 20, 0, 1);
    if (st) P.us = lerp(P.us, st * maxU, ease(9, dt)); else if (tu != null) P.us = lerp(P.us, clamp((tu - P.u) * 3.2, -maxU, maxU), ease(9, dt)); else P.us = lerp(P.us, 0, ease(7, dt));
    P.u += P.us * dt;
    const canyon = C.canyonK(P.s) > 0.5, lim = canyon ? 10.5 : ROAD + 2.5;
    if (Math.abs(P.u) > lim) { P.u = Math.sign(P.u) * lim; P.us *= -0.3; }
    if (W.lock && P.s >= W.lock.from && P.s <= W.lock.to) { const c = LANES[W.lock.lane]; if (Math.abs(P.u - c) > 2.0) { P.u = c + Math.sign(P.u - c) * 2.0; P.us *= -0.3; } }
    P.lean = lerp(P.lean, clamp(P.us / 9, -1, 1), ease(8, dt));
    const s0 = P.s; P.s = Math.min(C.len - 1, P.s + P.v * dt); W.dist += P.s - s0;
    /* the ground and the air */
    const g = C.ground(P.s, P.u) + HOVER;
    if (!P.air) { const vyG = (g - P.y) / Math.max(dt, 1e-3); if (P.y > g + 0.05 && vyG < -2) { P.air = true; P.airT = 0; } else { P.vy = clamp(vyG, -30, 30); P.y = g; } }
    if (P.air) { P.vy -= 24 * dt; P.y += P.vy * dt; P.airT += dt;
      if (P.y <= g) { const hard = -P.vy; P.y = g; P.air = false; emit({ t: 'land', air: P.airT, hard });
        if (P.airT > 0.35) { F.dust(C.pt(P.s, P.u, 0.2), Math.min(40, 10 + P.airT * 30), 0xe0bf8a); shake(Math.min(1, P.airT * 0.8)); } P.vy = 0; } }
    else if (P.vy > 4 && P.v > 14) { /* a crest at speed: lift off */ const ahead = C.ground(P.s + P.v * 0.12, P.u) + HOVER; if (ahead < P.y - 0.15) { P.air = true; P.airT = 0; emit({ t: 'air' }); } }
    /* sand thrown by the fans */
    if (!P.air && P.v > 6 && !calm()) { W._spray = (W._spray || 0) + dt * (P.v / 4 + (W.bog > 0 ? 18 : 0));
      while (W._spray > 1) { W._spray -= 1; const at = C.pt(P.s - 1.2, P.u + (R() - 0.5) * 1.6, 0.15); F.spray(at, R() < 0.5 ? -1 : 1, W.bog > 0 ? 5 : 2, 0xe6c58f); } }
    if (W.turbo > 0 && !calm()) F.sparks(C.pt(P.s - 1.6, P.u, 0.9), 2, 0x9fe8ff);
  }

  function rivals(dt) {
    for (const r of W.rivals) {
      const gap = P.s - r.s, band = clamp(gap / 140, -0.35, 0.45);   /* the rubber band: never runs away from a boy who stops to think */
      let want = r.base * (1 + band); if (P.v < 2 && gap < 0) want = Math.min(want, 9);   /* he stopped to think: the pack eases off too */
      for (const w of W.walls) if (!w.open && r.s < w.at && w.at - r.s < 30) want = Math.min(want, Math.max(0, (w.at - 4 - r.s) * 0.9));   /* a rival waits at a closed storm wall too */
      if (W.walls.some((w) => !w.open && r.s < w.at && w.at - r.s < 6)) { r.waitT = (r.waitT || 0) + dt; if (r.waitT > (r.patience || (r.patience = 2.2 + R() * 2.5))) { r.waitT = 0; r.patience = 0; r.s += 7; } }   /* it gets through on its own clock */
      r.v = lerp(r.v || r.base, want, ease(1.2, dt)); r.s = Math.min(C.len - 2, r.s + r.v * dt);
      if (R() < dt * 0.25) { r.lane = (R() * 3) | 0; r.want = LANES[r.lane]; }
      if (Math.abs(r.s - P.s) < 6 && Math.abs(r.want - P.u) < 2.2) r.want = LANES[(r.lane + 1) % 3];   /* no rival parks on his line */
      const du = r.want - r.u; r.us = clamp(du * 2, -6, 6); r.u += r.us * dt;
      r.y = C.ground(r.s, r.u) + HOVER; r.lean = lerp(r.lean || 0, clamp(r.us / 6, -1, 1), ease(6, dt));
      /* a friendly bump: both wobble, no harm */
      if (Math.abs(r.s - P.s) < 2.4 && Math.abs(r.u - P.u) < 1.7 && !P.air) { const d = Math.sign(P.u - r.u) || 1; P.us += d * 7; r.us -= d * 7; r.u -= d * 0.4; r.wobble = 0.6; P.wob = 0.6; emit({ t: 'bump', who: r.name }); }
      r.wobble = Math.max(0, r.wobble - dt);
    }
  }

  /* ---------- the camera: behind and above, leaning into turns, wider when fast ---------- */
  const cam = { pos: new THREE.Vector3(), aim: new THREE.Vector3(), first: true, fov: 62, shake: 0, orbit: 0 };
  function shake(k) { if (!calm()) cam.shake = Math.max(cam.shake, k); }
  W.shake = shake;
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  function camera_(dt) {
    const port = innerHeight > innerWidth, back = (port ? 11.5 : 9) + P.v * 0.06, up = (port ? 5.8 : 4.6) + (P.air ? 0.6 : 0);
    if (W.title) {   /* the title: a slow sweep around the craft at the start line */
      cam.orbit += dt * 0.18; const c = C.at(P.s), a = cam.orbit, r = 12;
      tmp.set(c.x + Math.sin(a) * r, P.y + 3.2 + Math.sin(a * 0.7), c.z + Math.cos(a) * r); tmp2.set(c.x, P.y + 1.2, c.z - 4);
      cam.pos.lerp(tmp, ease(2, dt)); cam.aim.lerp(tmp2, ease(3, dt)); if (cam.first) { cam.pos.copy(tmp); cam.aim.copy(tmp2); cam.first = false; } }
    else {
      const sb = Math.max(0, P.s - back), c = C.at(sb), sd = C.side(sb);
      tmp.set(c.x + sd.cx * P.u * 0.72, Math.max(C.ground(sb, P.u * 0.72), P.y - 1.2) + up, c.z + sd.cz * P.u * 0.72);
      const ah = C.at(P.s + 20), sa = C.side(P.s + 20); tmp2.set(ah.x + sa.cx * P.u * 0.5, lerp(C.ground(P.s + 20, P.u * 0.5), P.y, 0.5) + 1.0, ah.z + sa.cz * P.u * 0.5);
      if (cam.first || calm()) { cam.pos.copy(tmp); cam.aim.copy(tmp2); cam.first = false; } else { cam.pos.lerp(tmp, ease(7, dt)); cam.aim.lerp(tmp2, ease(9, dt)); } }
    camera.position.copy(cam.pos);
    if (cam.shake > 0) { cam.shake = Math.max(0, cam.shake - dt * 2.2); camera.position.x += (R() - 0.5) * cam.shake * 0.6; camera.position.y += (R() - 0.5) * cam.shake * 0.5; }
    camera.lookAt(cam.aim); if (!calm() && !W.title) camera.rotateZ(-P.lean * 0.05);
    const fw = calm() ? 62 : 60 + clamp((P.v - 10) * 0.55, 0, 16) + (W.turbo > 0 ? 6 : 0); cam.fov = lerp(cam.fov, port ? fw + 12 : fw, ease(3, dt));
    camera.fov = cam.fov; camera.updateProjectionMatrix();
    pano.position.x = camera.position.x; pano.position.z = camera.position.z;
    const p = C.pt(P.s, P.u); sun.position.set(p.x + 30, p.y + (DUSK ? 22 : 55), p.z + (DUSK ? -40 : 18)); sun.target.position.copy(p);
  }

  /* ---------- the storm: fog thickens and turns ochre ---------- */
  W.storm = 0; let stormK = 0;
  const TINT = new THREE.Color(0xd9a56e), WHITE = new THREE.Color(1, 1, 1), BASE = DUSK ? new THREE.Color(0xffb08a) : WHITE;
  function weather(dt) { stormK = lerp(stormK, W.storm, ease(0.8, dt)); scene.fog.color.copy(FOG_DAY).lerp(FOG_STORM, stormK);
    pano.material.color.copy(BASE).lerp(TINT, stormK * 0.9); scene.background.copy(SKY).multiply(pano.material.color);   /* the sky above the panorama stays the panorama's own top colour */
    scene.fog.near = lerp(90, 14, stormK); scene.fog.far = lerp(420, 150, stormK); hemi.intensity = lerp(1.05, 0.85, stormK); }

  /* ---------- draw ---------- */
  function place(cf, t) {
    const sp = cf.sp, p = C.pt(cf.s, cf.u); const y = cf === P ? P.y : cf.y;
    const bob = calm() ? 0 : Math.sin(t * 5 + cf.bob) * 0.06 + (cf.wob ? Math.sin(t * 30) * cf.wob * 0.15 : 0);
    sp.position.set(p.x, y - HOVER + 0.35 + bob, p.z);
    if (cf !== P) { const d = camera.position.distanceTo(sp.position); sp.material.opacity = clamp((d - 4) / 6, 0, 1); sp.material.transparent = true; sp.visible = d > 4; }   /* a rival passing right by the camera fades, never fills the screen */
    sp.material.rotation = -(cf.lean || 0) * (cf === P && cf.mats.left ? 0.06 : 0.16) + (cf.wobble ? Math.sin(t * 28) * 0.08 : 0);
    const gy = C.ground(cf.s, cf.u); cf.sh.position.set(p.x, gy + 0.06, p.z); cf.sh.rotation.y = -C.at(cf.s).h;
    const lift = Math.max(0, y - HOVER - gy), k = 1 / (1 + lift * 0.18); cf.sh.scale.set(3.2 * k, 1, 3.6 * k); cf.sh.material.opacity = k;
    if (cf.wob) cf.wob = Math.max(0, cf.wob - 1 / 60);
  }
  let t = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    let dt = M.tick(now); if (W.paused) { dt = 0; }
    Q.tick(dt); t += dt; W.time += dt;
    if (!W.paused) {
      if (!W.title && W.live) { drive(dt); rivals(dt); }
      else if (W.title) { P.y = C.ground(P.s, P.u) + HOVER; for (const r of W.rivals) r.y = C.ground(r.s, r.u) + HOVER; }
      /* poses: lean art when he steers, the boost art in a turbo */
      P.setPose(W.turbo > 0 ? 'boost' : P.lean < -0.35 ? 'left' : P.lean > 0.35 ? 'right' : 'back');
      for (const g of W.gates.flat()) { if (g.state === 'sink') { g.t += dt; g.mesh.position.y -= dt * 3.2; g.mesh.rotation.z = Math.sin(g.t * 14) * 0.03; if (g.t > 1.6) { g.mesh.visible = false; g.state = 'gone'; } }
        if (g.state === 'glow') { g.t += dt; const k = 1 + 0.06 * Math.sin(g.t * 9); g.mesh.scale.set(5.6 * k, 5.6 * k, 1); } }
      for (const w of W.walls) { if (w.open) { w.t += dt; w.g.children.forEach((m, k) => { m.position.x += (k - 1 || (k === 0 ? -1 : 1)) * dt * 24; m.position.y += dt * 3; m.material.opacity = Math.max(0, 0.96 - w.t * 0.9); }); if (w.t > 1.2) w.g.visible = false; }
        else w.g.children.forEach((m, k) => { m.position.x += Math.sin(t * 0.8 + k * 2) * dt * 0.8; }); }
      placeRows(t);
      weather(dt);
      F.tick(dt);
    }
    place(P, t); for (const r of W.rivals) place(r, t);
    camera_(dt || 0.0001);
    W.labels.update();
    if (W.onFrame) W.onFrame(dt);
    renderer.render(scene, camera);
  }
  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); F.viewHeight(h); }
  addEventListener('resize', resize); resize();
  P.s = 34; P.u = 0; P.y = C.ground(34, 0) + HOVER; for (const r of W.rivals) { r.y = C.ground(r.s, r.u) + HOVER; r.v = 0; }
  requestAnimationFrame(frame);

  /* what game.js may ask */
  W.lab = (s, u, up) => C.pt(s, u, up, lab).clone();
  W.place = () => { let n = 1; for (const r of W.rivals) if (r.s > P.s) n++; return n; };
  W.laneOf = (u) => { let b = 0; for (let i = 1; i < 3; i++) if (Math.abs(u - LANES[i]) < Math.abs(u - LANES[b])) b = i; return b; };
  W.burst = (s, u, color) => { const p = C.pt(s, u, 1.5); F.sparks(p, 40, color || 0xffd66a); };
  W.fireworks = () => { F.fireworks(C.pt(P.s + 18, 0, 0), 4); };
  W.sand = (s, u, n) => { F.dust(C.pt(s, u, 0.3), n || 30, 0xd9b27a); };
  window.__rallyWorld = W;
  return W;
}
