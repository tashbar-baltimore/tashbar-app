/* v2/app/lab/sky1/flight-look.js (Sky Command 1, from lab/race12's copy: o.stackOffs moves the sea rocks out of the boat lanes, o.gateS stands the finish gateway at the summit, o.noEagle drops the crossing eagle (the race has its own); o.cheap lights the ground per vertex on a weak GPU; o.passHalf widens the pass floor; proof 9: o.alias lets a level add its own stretches on the same land shapes: CANYON (red rock, like the pass), STORM (snowy pass under a storm sky), DUSK (the village at evening); from race8's, which is from race7's, proof 7, from race6's: adds ROADS, o.roads, and the ceiling L.hiAt). THE LAND UNDER THE HOVER RUN'S FREE FLIGHT (seat G-HOVER-FLIGHT, Meir 2026-12-22 9:46 PM P2 and 11:32 PM fix 3:
   "free flight over forests, ocean cliffs and mountain passes ... safe near misses, depth, humor, suspense").
   It only draws and tells the loop where the land is; the play (steering, rings, scoring) stays in stage/race-loop.js (o.flight).
     - ONE LAND, three stretches (the course's themes): FOREST (a pine valley; the treetops are the floor when he skims low),
       COAST (the sea far below, a cliff wall on the right, sea rocks rising in his path), PASS (rock walls closing in, a ridge to climb over).
     - floor(s, off): how high the land (or a treetop, or a sea rock) stands under a point of his flight, so a skim is a near miss, never a crash.
     - Dot's library art only: Dot's sky panoramas (RACE-ART-1), textures (GAME-TEX-1, G-E1G) and models (pines, rocks, eagle,
       houses and the shul at the end). Shaped ground with a painted texture, like race-look's valley; no person or thing drawn in code.
   Cost: one ground mesh per stretch, instanced trees and rocks (fewer at lower quality), no shadows, no post passes. */
import GFX from '../../stage/gfx-kit.js';
const THREE = GFX.THREE, { clamp, lerp, calm } = GFX;

/* a small fixed noise (no random: the same land every race, so a test sees the same thing) */
const hash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const n1 = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };

export function flightLook(o = {}) {
  const L = { ownSky: true, ownRacers: false, stats: {} };
  let C = null, zones = [];   /* [{ th, s0, s1 }] */
  const W = o.ridges || [];    /* the pass: ridges to climb over [{ s, h, w }] (h: the crest above the flight line) */
  const STACKS = [];           /* the coast: sea rocks [{ s, off, top, r }] */
  const TREES = [];            /* the forest: pines [{ s, off, top }] (kept by s for the floor) */
  const BY = new Map();        /* s bucket (8 units) -> things near that place */
  const SEA = o.sea == null ? -7.5 : o.sea;
  const AL = o.alias || {}, base = (th) => AL[th] || th;   /* proof 9: a level's own stretch uses a known land shape */
  const zoneAt = (s) => { for (const z of zones) if (s >= z.s0 && s < z.s1) return z.th; return zones.length ? zones[zones.length - 1].th : 'forest'; };
  /* each stretch's shape of land, as height above the flight line; blended over 50 units where two stretches meet */
  const hills = (s, off, a0, k) => { const a = Math.max(0, Math.abs(off) - a0); return a ** 1.05 * k + n1(s * 0.012 + Math.sign(off) * 7) * Math.min(1, a / 30) * 9; };
  const SHAPE = {
    forest: (s, off) => -6.2 + n1(s * 0.03 + off * 0.05) * 1.6 + hills(s, off, 24, 0.12),
    /* the coast: open sea to the left (and under him), a cliff wall standing on the right with grassy tops */
    coast: (s, off) => { const f0 = 17 + n1(s * 0.031) * 5 + n1(s * 0.11) * 1.6;   /* REV-SKY-COMMAND-P4 MUST 1: a cliff with buttresses and coves, not one smooth slab (outward only: his lane keeps 17) */
      if (off <= f0) return SEA - 3;
      const up = Math.min(1, (off - f0) / (3.2 + n1(s * 0.07) * 2.5)) ** 0.6, top = 15 + n1(s * 0.04) * 7 + n1(s * 0.17 + 3) * 3;
      const r = up * top, ledge = Math.sin(r * 0.85 + n1(s * 0.06) * 6) * 1.1 * Math.min(1, up * 2) * (1 - up * 0.6);   /* ledges and overhangs break the face into rock steps */
      return SEA + r + ledge + Math.max(0, off - f0 - 4) * 0.12 + n1(s * 0.05 + off * 0.09) * Math.min(1, Math.max(0, off - f0 - 3) / 3) * 2.4; },
    /* the pass: rock walls close in on both sides, and ridges cross it (he must climb over) */
    pass: (s, off) => { const a = Math.abs(off); let h = -6 + Math.min(48, 0.55 * Math.max(0, a - (o.passHalf || 10)) ** 1.4) + n1(s * 0.04 + off * 0.07) * 1.4;
      W.forEach((r) => { const d = (s - r.s) / r.w; h = Math.max(h, r.h - d * d * 9); }); return h; },
    village: (s, off) => -6 + hills(s, off, 25, 0.1) + n1(s * 0.02) * 0.8,
    /* proof 7: a ROAD (o.roads[theme]): a flat road under his hover line, a grass verge, then the land rises into wooded hills */
    road: (s, off) => { const a = Math.abs(off); return -0.9 + (a < 9 ? 0 : (a - 9) ** 1.25 * 0.42) + n1(s * 0.03 + off * 0.05) * Math.min(1, Math.max(0, a - 10.5) / 6) * 1.6 + hills(s, off, 26, 0.12); } };
  const RD = o.roads || {}, shapeOf = (th) => (RD[th] ? SHAPE.road : SHAPE[base(th)] || SHAPE.forest);
  /* how much "road" is under this place (0 to 1): the ceiling is low over a road, open over the sea and the pass; he glides down onto the village road */
  const roadness = (s) => { let r = 0; zones.forEach((z) => { if (!RD[z.th]) return; if (s >= z.s0 && s < z.s1) r = Math.max(r, z.s0 > 0 ? clamp((s - z.s0) / 90, 0, 1) : 1); else if (s >= z.s1 && s < z.s1 + 24) r = Math.max(r, 1 - (s - z.s1) / 24); }); return r; };
  L.hiAt = (s) => lerp(o.hi == null ? 7.5 : o.hi, land(s, 0) + 0.9 + (o.roadHop == null ? 2.4 : o.roadHop), roadness(s));
  L.roadAt = (s) => roadness(s) > 0.5;
  function land(s, off) {
    const th = zoneAt(s), z = zones.find((q) => q.th === th) || zones[0], f = shapeOf(th);
    let h = f(s, off);
    const i = zones.indexOf(z), cb = i > 0 && o.coastBlend && (base(zones[i - 1].th) === 'coast' || base(th) === 'coast'), B = cb ? lerp(60, o.coastBlend, clamp((Math.abs(off) - 12) / 14, 0, 1) ** 2) : 50;   /* REV-SKY-COMMAND-P5 MUST 2: no step where the floor meets the walls (was 60 or 240 on one line) */   /* the gorge floor meets the water quickly (no rock floor with a puddle); the walls still lower slowly */   /* beside the sea the walls rise slowly, like a headland, never a block standing in the water */
    const wob = cb ? 10 + n1(off * 0.11 + z.s0) * 12 + n1(off * 0.31) * 5 : 0;   /* an uneven shore: the land comes out of the water in coves and points, never along one straight line */
    if (z && i > 0 && s - z.s0 < B + wob) { const g = shapeOf(zones[i - 1].th), k = clamp((s - z.s0 - wob) / B, 0, 1);
      h = lerp(g(s, off), h, k * k * (3 - 2 * k)); if (cb) h += Math.sin(k * Math.PI) * (1.4 + n1(s * 0.21 + off * 0.17) * 1.8) * Math.min(1, Math.max(0, n1(s * 0.09 - off * 0.13) + 0.25)); }   /* rocks and humps on the way up out of the sea */
    return h; }
  /* the floor the loop asks for: the land, the treetops and the sea rocks near this point */
  L.floor = (s, off) => { let h = land(s, off); const b = Math.floor(s / 8);
    for (let k = b - 1; k <= b + 1; k++) { const list = BY.get(k); if (!list) continue;
      for (const t of list) { const ds = t.s - s, dx = t.off - off, d = Math.hypot(ds * 0.6, dx); if (d < t.r) h = Math.max(h, t.top - (d / t.r) ** 2 * 1.2); } }
    return h; };
  const put = (t) => { const k = Math.floor(t.s / 8); if (!BY.has(k)) BY.set(k, []); BY.get(k).push(t); };

  L.build = (ctx) => {
    const { scene, tex, load, Q, TH } = ctx; C = ctx.C;
    /* the stretches, from the course's themes */
    let th = C.T[0], s0 = 0; for (let i = 1; i < C.n; i++) if (C.T[i] !== th || i === C.n - 1) { zones.push({ th, s0, s1: i * 2 }); th = C.T[i]; s0 = i * 2; }
    zones[zones.length - 1].s1 = 1e9; L.zones = zones;
    /* sea rocks on the coast and pines in the forest, placed first (the floor knows them before anything is drawn) */
    zones.forEach((z) => { if (base(z.th) === 'coast') for (let s = z.s0 + 40, i = 0; s < Math.min(z.s1, C.len) - 20; s += 34 + hash(s) * 26, i++) {
        const SO = o.stackOffs || [-5.5, 4.5, -1.5, 6.5, -7, 1.5], off = SO[i % SO.length] + (hash(s + 3) - 0.5) * 2, top = -3.2 + hash(s + 7) * 3.4; const t = { s, off, top, r: 2.6, kind: 'stack' }; STACKS.push(t); put(t); }
      if (base(z.th) === 'pass' && !(o.bare || {})[z.th]) for (let s = z.s0 + 8, j = 0; s < Math.min(z.s1, C.len); s += 5, j++) { const off = (j % 2 ? 1 : -1) * ((o.passHalf || 10) + 2 + hash(s) * 16), g = land(s, off), sc = 1.3 + hash(s * 5) * 0.9;
        TREES.push({ s, off, base: g, sc, top: g + sc * (L.treeH || 3.2), r: 1.4, kind: 'snow' }); }
      if (base(z.th) === 'forest' || base(z.th) === 'village') for (let s = z.s0 + 6; s < Math.min(z.s1, C.len); s += 3.2) { for (let j = 0; j < 3; j++) {
        let off = (hash(s * 1.7 + j * 31) - 0.5) * 2 * (j ? 40 : 12); if (RD[z.th] && Math.abs(off) < 12) off = Math.sign(off || 1) * (12 + Math.abs(off) * 1.4);   /* never on the road */ const g = land(s, off), tall = hash(s + j * 9) > 0.86 && Math.abs(off) < 9 ? 1.65 : 1, sc = (1.4 + hash(s * 3 + j) * 1.1) * tall;
        const t = { s, off, base: g, sc, top: g + sc * (L.treeH || 3.2), r: 1.5 * sc / 1.6, kind: 'tree' }; TREES.push(t); if (Math.abs(off) < 14) put(t); } } });
    /* 1. the ground: one mesh per stretch, its own texture (o.ground: theme -> url), heights from land() */
    const G0 = o.ground || {}, ROW = 4, HALF = o.half || 110, COLS = 30, LEN = C.len, cE = C.at(LEN - 2);
    /* past the finish line the land goes on straight (the village and the shul he sees ahead) */
    const px = (s, off, up = 0) => { if (s <= LEN - 2) return ctx.pt(s, off, up); const d = s - (LEN - 2); return new THREE.Vector3(cE.x + Math.sin(cE.h) * d + Math.cos(cE.h) * off, cE.y + up, -s + Math.sin(cE.h) * off); }; L.px = px;
    const UVS = o.uvScale || {}, TINT = o.tint || {};
    zones.forEach((z) => { const a0 = Math.max(0, z.s0 - 2), a1 = z.s1 === 1e9 ? LEN + 400 : Math.min(LEN + 400, z.s1 + 2), pos = [], uv = [], idx = [], col = []; let rows = 0;
      const us = UVS[z.th] || UVS[base(z.th)] || 9, tf = TINT[z.th] || TINT[base(z.th)];   /* a cliff's rock bands at a real size; a tint shades grass tops, wet feet, a storm's dark rock */
      for (let s = a0; s <= a1; s += ROW, rows++) {
        for (let j = 0; j <= COLS; j++) { const u = j / COLS * 2 - 1, off = Math.sign(u) * Math.abs(u) ** 1.8 * HALF, q = px(s, off, land(s, off));
          pos.push(q.x, q.y, q.z); const hh = land(s, off) + 6; uv.push((off + Math.sign(off) * Math.max(0, hh)) / us, s / us); if (tf) col.push(...tf(s, off, land(s, off), SEA)); } }   /* a steep wall gets its own texture length (no stretched stones) */
      for (let r = 0; r < rows - 1; r++) for (let j = 0; j < COLS; j++) { const a = r * (COLS + 1) + j, b = a + COLS + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); if (tf) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
      const mp = tex(G0[z.th] || '/pics/game-tex-meadow.webp'); if ((o.groundTurn || {})[z.th]) { mp.center.set(0.5, 0.5); mp.rotation = Math.PI / 2; }   /* a layered cliff texture: its layers run along the wall, not up it */
      const vc = !!tf, m = new THREE.Mesh(g, o.cheap ? new THREE.MeshLambertMaterial({ map: mp, side: THREE.DoubleSide, vertexColors: vc }) : new THREE.MeshStandardMaterial({ map: mp, roughness: 0.95, side: THREE.DoubleSide, vertexColors: vc })); scene.add(m); });   /* o.cheap (Sky Command): a weak GPU lights the same painted ground per vertex */
    /* 1b. the roads (proof 7): Dot's track texture with its kerbs (the forest road), cobbles (the village road), laid on the land with its banking */
    zones.forEach((z) => { const R0 = RD[z.th]; if (!R0) return; const a0 = Math.max(0, z.s0), a1 = z.s1 === 1e9 ? LEN + 90 : Math.min(LEN - 2, z.s1 + 6);   /* the last road runs on past the finish, under the place his plane stops */
      const strip = (o0, o1, url, rep, lift) => { const pos = [], uv = [], idx = []; let rows = 0;
        for (let s = a0; s <= a1; s += 2, rows++) [o0, o1].forEach((off, j) => { const q = px(s, off, land(s, off) + lift); pos.push(q.x, q.y, q.z); uv.push(j * rep[0], s / rep[1]); });
        for (let r = 0; r < rows - 1; r++) { const a = r * 2; idx.push(a, a + 2, a + 1, a + 2, a + 3, a + 1); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
        const m = new THREE.Mesh(g, new (o.cheap ? THREE.MeshLambertMaterial : THREE.MeshStandardMaterial)(Object.assign({ map: tex(url), side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }, o.cheap ? {} : { roughness: 0.9 }))); scene.add(m); };
      strip(-8, 8, R0.road, [1, 16], 0.05); if (R0.kerb) { strip(-8.9, -8, R0.kerb, [1, 4], 0.07); strip(8, 8.9, R0.kerb, [1, 4], 0.07); } });
    /* 2. the sea: a wide plane under the coast, its painted water sliding slowly (the tide), with a little shine */
    const cz = zones.find((z) => base(z.th) === 'coast');
    if (cz) { const len = Math.min(cz.s1, C.len) - cz.s0 + 200, c = C.at(cz.s0 + len / 2 - 100), t = tex(o.water || '/pics/game-tex-water.webp', [40, len / 12]);
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(1800, len).rotateX(-Math.PI / 2), (o.cheap ? new THREE.MeshPhongMaterial({ map: t, shininess: 60, specular: 0x334455, color: 0xcfe6ff }) : new THREE.MeshStandardMaterial({ map: t, roughness: 0.25, metalness: 0.15, color: 0xcfe6ff })));
      const SF = o.seaFog || {}, sfU = { value: new THREE.Color(SF[cz.th] != null ? SF[cz.th] : 0x2f86b8) };   /* REV-SKY-COMMAND-P4 MUST 2: far water fades to the painted sea's blue, not the white haze */
      sea.material.onBeforeCompile = (sh) => { sh.uniforms.seaFogColor = sfU; sh.fragmentShader = 'uniform vec3 seaFogColor;\n' + sh.fragmentShader.replace('#include <fog_fragment>', THREE.ShaderChunk.fog_fragment.replace('fogColor', 'seaFogColor')); };
      sea.position.set(c.x, c.y + SEA, -(cz.s0 + len / 2 - 100)); scene.add(sea); L.sea = { mesh: sea, t, s0: cz.s0 - 100, s1: cz.s0 + len - 100, fog: sfU, fogs: SF }; }
    /* the storm (REV-SKY-COMMAND-P4 MUST 3): rain streaks round the plane, a low murk drifting along the canyon rims, lightning that lights the rock (light only, never over his answer) */
    const sz = zones.find((z) => z.th === 'storm');
    if (sz && o.storm) { const N = o.cheap ? 500 : 900, a = new Float32Array(N * 6), seed = [];
      for (let i = 0; i < N; i++) { const x = (hash(i * 1.3) - 0.5) * 90, y = hash(i * 2.7) * 40, z = (hash(i * 3.1) - 0.5) * 90; seed.push(x, y, z); a.set([x, y, z, x + 0.25, y + 1.6, z], i * 6); }
      const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(a, 3));
      const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xc9d6e6, transparent: true, opacity: 0, depthWrite: false, fog: false })); rain.frustumCulled = false; scene.add(rain);
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; const cx = cv.getContext('2d'), gr = cx.createRadialGradient(32, 32, 2, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 64, 64);
      const mt = new THREE.CanvasTexture(cv), mist = [], mm = new THREE.SpriteMaterial({ map: mt, color: 0xb4bcc8, transparent: true, opacity: 0.42, depthWrite: false });
      for (let s = sz.s0 + 30, i = 0; s < Math.min(sz.s1, C.len) - 10; s += 16, i++) { const side = i % 2 ? 1 : -1, off = side * ((o.passHalf || 10) + 3 + hash(s) * 10), y = Math.max(land(s, off) + 3, 11.5 + hash(s + 4) * 4);   /* above his flying height, over the walls: never across an answer */
        const sp = new THREE.Sprite(mm); const k = 26 + hash(s + 9) * 22; sp.scale.set(k * 1.8, k * 0.7, 1); sp.position.copy(ctx.pt(s, off, y)); sp.userData = { s, off, y, ph: hash(s) * 6 }; scene.add(sp); mist.push(sp); }
      const bolt = new THREE.AmbientLight(0xdfe8ff, 0); scene.add(bolt);
      L.storm = { rain, seed, mist, bolt, flash: 0, next: 3 + hash(sz.s0) * 3, n: 0, s0: sz.s0, s1: sz.s1 }; L.stats.storm = { mist: mist.length, rain: N }; }
    /* 3. the sky: Dot's panorama for each stretch, cross-fading (o.skies: theme -> url) */
    const geo = new THREE.CylinderGeometry(700, 700, 700, 48, 1, true); L.skies = {};
    Object.keys(o.skies || {}).forEach((k, i) => { const t = tex(o.skies[k]); t.wrapS = THREE.MirroredRepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(4, 1);
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, transparent: true, opacity: 0, depthWrite: false })); m.renderOrder = -10 + i; m.visible = false; scene.add(m); L.skies[k] = m; });
    /* the far coastline across the sea: Dot's harbour headlands (transparent sky), standing on the horizon on the sea side */
    if (cz && o.farCoast) o.farCoast.forEach((u, i) => { const t = tex(u); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; const c = C.at(cz.s0 + 150 + i * 300);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(520, 130), new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false, depthWrite: false, alphaTest: 0.02 }));
      m.position.set(c.x - 420, c.y + SEA + 42, -(cz.s0 + 150 + i * 300)); m.rotation.y = Math.PI / 2; m.renderOrder = -4; scene.add(m); });
    /* 4. models: pines, sea rocks, the eagle, the village and the shul past the finish line */
    Promise.all([load('/models/game-pine-2.glb'), load('/models/game-pine-snow-2.glb'), load('/models/game-rock-2.glb'),
      load('/models/game-eagle.glb'), load('/models/game-house-2.glb'), load('/models/game-shul-2.glb'), load('/models/game-gate-2.glb')]).then(([pine, pineS, rock, eagle, house, shul, gate]) => {
      const hOf = (m) => { const b = new THREE.Box3().setFromObject(m); return { h: b.max.y - b.min.y, w: b.max.x - b.min.x, y0: b.min.y }; };
      /* proof 7 (Meir 10:12: "blocky cone trees"): Dot's PAINTED pines (o.treeSheets: a sheet of cut-out trees side by side) stand in place of the
         low-poly models: one flat painted tree per place, facing along the course, all of a kind in ONE mesh (one draw) */
      const SH = o.treeSheets || {};
      const sheetTrees = (list, sh) => { const t = tex(sh.url); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1, 1); const pos = [], uv = [], idx = [];
        list.sort((a, b) => Math.abs(a.off) - Math.abs(b.off)).forEach((tr, n) => {
          const f = Math.floor(hash(tr.s * 2.3 + tr.off) * sh.frames) % sh.frames, H = (tr.top - tr.base) / (sh.fill || 0.9), W = H * (sh.aspect || 1), a = C.at(tr.s), rx = Math.cos(a.h), rz = Math.sin(a.h);
          const b0 = ctx.pt(tr.s, tr.off, tr.base - H * (sh.foot || 0.05)), u0 = f / sh.frames, u1 = (f + 1) / sh.frames, k = n * 4;
          pos.push(b0.x - rx * W / 2, b0.y, b0.z - rz * W / 2, b0.x + rx * W / 2, b0.y, b0.z + rz * W / 2, b0.x + rx * W / 2, b0.y + H, b0.z + rz * W / 2, b0.x - rx * W / 2, b0.y + H, b0.z - rz * W / 2);
          uv.push(u0, 0, u1, 0, u1, 1, u0, 1); idx.push(k, k + 1, k + 2, k, k + 2, k + 3); });
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
        scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.45, side: THREE.DoubleSide, color: 0xf2f2f2 }))); L.stats.paintedTrees = (L.stats.paintedTrees || 0) + pos.length / 12; };
      if (SH.tree) sheetTrees(TREES.filter((t) => t.kind === 'tree'), SH.tree); if (SH.snow) sheetTrees(TREES.filter((t) => t.kind === 'snow'), SH.snow);
      [[pine, (t) => t.kind === 'tree' && !SH.tree], [pineS, (t) => t.kind === 'snow' && !SH.snow]].forEach(([m, f]) => { const list = TREES.filter(f); if (!m || !list.length) return;
        const hp = hOf(m), k = (L.treeH || 3.2) / hp.h, P1 = GFX.propsFromModel(scene, m, list.length, Q);
        /* near trees first (low i): quality 0 drops the far ones */
        list.sort((a, b) => Math.abs(a.off) - Math.abs(b.off)).forEach((t, i) => { const p = ctx.pt(t.s, t.off, t.base); P1.place(i, p.x, p.y - hp.y0 * k * t.sc, p.z, t.s, k * t.sc); }); });
      if (rock && STACKS.length) { const hr = hOf(rock), R1 = GFX.propsFromModel(scene, rock, STACKS.length * 2, Q);
        STACKS.forEach((t, i) => { const sc = (t.top - (SEA - 1)) / hr.h; if (o.laneClear) t.off = Math.sign(t.off || 1) * Math.max(Math.abs(t.off), o.laneClear + hr.w * sc * 0.65);   /* the boulder's near edge stays outside his flying lane */ const p = ctx.pt(t.s, t.off, SEA - 1); R1.place(i, p.x, p.y - hr.y0 * sc, p.z, t.s, sc); t.r = Math.max(2.2, hr.w * sc * 0.45);
          const q = ctx.pt(t.s + 9, t.off + (t.off > 0 ? 4 : -4), SEA - 1), s2 = sc * 0.5; R1.place(STACKS.length + i, q.x, q.y - hr.y0 * s2, q.z, t.s * 2, s2); }); }
      /* Dot's sea stacks (HOVER-ART-5): a standing painting beside each sea rock, outside the flight lanes, so the floor and the near misses stay the rocks' own */
      if (o.stackPic && STACKS.length) { const t = tex(o.stackPic); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; const mat = new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.05 });
        STACKS.forEach((st, i) => { const side = st.off > 0 ? 1 : -1, h = 9 + (st.top - SEA) * 1.2 + hash(st.s + 11) * 5, q = ctx.pt(st.s + 5, st.off + side * (11 + hash(st.s) * 6), SEA - 0.4);
          const sp = new THREE.Sprite(mat); sp.center.set(0.5, 0.04); sp.scale.set(h * 0.6, h, 1); sp.position.copy(q); scene.add(sp); }); L.stats.stacks = STACKS.length; }
      /* no 3D far peaks: Dot's painted skies carry the far mountains (low-poly peaks read as crude rocks next to them) */
      /* the destination: the village and the shul in the valley past the pass, and the finish gateway he flies through */
      const end = C.len - 4;
      if (house) { const hh = hOf(house), list = []; for (let i = 0; i < 9; i++) list.push([end - 60 + i * 22, (i % 2 ? 1 : -1) * (14 + hash(i) * 9)]);
        const H1 = GFX.propsFromModel(scene, house, list.length, Q); list.forEach(([s, off], i) => { const k = 5 / hh.h, g = Math.min(land(s, off), land(s - 2.5, off - 2.5), land(s + 2.5, off - 2.5), land(s - 2.5, off + 2.5), land(s + 2.5, off + 2.5)), p = px(s, off, g); H1.place(i, p.x, p.y - hh.y0 * k, p.z, Math.PI * (off > 0 ? 0.5 : -0.5), k); }); }
      if (shul) { const hs = hOf(shul), k = 11 / hs.h, s = end + 140, p = px(s, 0, land(s, 0)); const m = shul.clone(); m.scale.setScalar(k); m.position.set(p.x, p.y - hs.y0 * k, p.z); scene.add(m); }
      if (gate) { const hg = hOf(gate), k = 13 / hg.w, gs = o.gateS || end - 26, p = ctx.pt(gs, 0, land(gs, 0)); const m = gate.clone(); m.scale.setScalar(k); m.position.set(p.x, p.y, p.z); m.rotation.y = C.at(gs).h; scene.add(m); L.finish = m; }   /* he flies through (or over) the finish gateway 22 m before the end, and sees the village beyond */
      if (eagle && !o.noEagle) { const he = hOf(eagle), k = 2.6 / (he.w || 1); L.eagle = eagle.clone(); L.eagle.scale.setScalar(k); L.eagle.visible = false; scene.add(L.eagle); }
      L.ready = true; });
  };

  /* each frame: the sky follows the stretch he is in, the tide slides, the eagle crosses in the pass, spray when he skims the sea */
  let sprayT = 0, eagleT = 0;
  L.frame = (ctx, dt) => {
    const { P, F, camera } = ctx; if (!C) return; const th = zoneAt(P.s);
    const sk = L.skies, want = sk[th] ? th : Object.keys(sk)[0];
    Object.keys(sk).forEach((k) => { const m = sk[k], to = k === want ? 1 : 0; m.material.opacity += (to - m.material.opacity) * Math.min(1, dt * 1.2); if (k === want && m.material.opacity > 0.97) m.material.opacity = 1;
      m.visible = m.material.opacity > 0.01; m.renderOrder = k === want ? -5 : -10; m.position.set(camera.position.x, camera.position.y + 170, camera.position.z); });
    if (L.sea && !calm()) { L.sea.t.offset.y -= dt * 0.012; L.sea.t.offset.x = Math.sin(P.t * 0.3) * 0.02; }
    if (L.storm) { const S = L.storm, inS = th === 'storm', cp = camera.position, a = S.rain.geometry.attributes.position.array;
      S.rain.material.opacity += ((inS ? (calm() ? 0.3 : 0.55) : 0) - S.rain.material.opacity) * Math.min(1, dt * 1.5); S.rain.visible = S.rain.material.opacity > 0.01;
      if (S.rain.visible) { S.t = (S.t || 0) + dt; for (let i = 0, n = S.seed.length / 3; i < n; i++) { const fall = (S.seed[i * 3 + 1] - S.t * (calm() ? 14 : 30)) % 40, y = cp.y - 14 + (fall < 0 ? fall + 40 : fall), x = cp.x + S.seed[i * 3] + S.t * 3 % 1, z = cp.z + S.seed[i * 3 + 2];
          a[i * 6] = x; a[i * 6 + 1] = y; a[i * 6 + 2] = z; a[i * 6 + 3] = x + 0.3; a[i * 6 + 4] = y + 1.7; a[i * 6 + 5] = z; } S.rain.geometry.attributes.position.needsUpdate = true; }
      S.mist.forEach((m) => { const u = m.userData; m.visible = Math.abs(u.s - P.s) < 320; if (m.visible && !calm()) { u.ph += dt * 0.25; m.position.copy(ctx.pt(u.s + Math.sin(u.ph) * 6, u.off + Math.cos(u.ph * 0.7) * 3, u.y)); } });
      /* lightning: far off, every few seconds in the storm; the rock lights up and fades; the thunder is the game's (o.onLightning) */
      if (inS && !calm()) { S.next -= dt; if (S.next <= 0) { S.n++; S.flash = 1; S.next = 3.5 + hash(S.n * 7.7) * 4.5; if (o.onLightning) o.onLightning(); L.stats.lightning = S.n; } }
      if (S.flash > 0) { S.flash = Math.max(0, S.flash - dt * 3.2); } S.bolt.intensity = S.flash > 0.6 ? 2.6 : S.flash * 3.2; }
    if (L.sea && L.sea.fogs) { const want = L.sea.fogs[th] != null ? L.sea.fogs[th] : null; if (want != null) L.sea.fog.value.lerp(new THREE.Color(want), Math.min(1, dt * 0.8)); }
    /* skimming the waves: a white spray under him (a reward for daring, never a penalty) */
    sprayT -= dt; if (base(th) === 'coast' && F.splash && sprayT <= 0 && P.y - SEA < 3.2) { sprayT = 0.06; const q = ctx.pt(P.s - 2, P.off, SEA + 0.05); F.splash(q, 3); L.stats.skim = (L.stats.skim || 0) + 0.06;   /* seconds of low flight over the sea */ }
    /* the eagle: in the pass it glides across ahead of him now and then (it never touches him) */
    if (L.eagle) { eagleT -= dt; const e = L.eagle;
      if (base(th) === 'pass' && eagleT <= 0 && !e.visible) { e.visible = true; e.userData = { s: P.s + 70, off: -26, y: P.y + 4, t: 0 }; eagleT = 16; if (o.onEagle) o.onEagle(); }
      if (e.visible) { const u = e.userData; u.t += dt; u.off += dt * 9; u.s += P.v * dt * 0.6; const p = ctx.pt(u.s, u.off, u.y + Math.sin(u.t * 2) * 0.6); e.position.copy(p); e.rotation.y = -Math.PI / 2 + C.at(u.s).h; e.rotation.z = Math.sin(u.t * 3) * 0.12;
        if (u.off > 30) e.visible = false; } }
  };
  return L;
}
export default { flightLook };
