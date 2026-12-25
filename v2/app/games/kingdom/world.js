/* v2/app/games/kingdom/world.js: KINGDOM DEFENSE, the village (seat ADV-KINGDOM, 2026-12-25).
   A green valley village before a storm: cobbled roads, houses and the shul on the hill, pines, a stream along the north with two floodgates.
   Six repair sites (two waves of three): a shed with no roof, a garden that needs sandbags round its edge, a floodgate with no wall.
   One world unit = one foot of a repair (a roof board is 1 by 1; a sandbag is 1 long).
   Library art only (RULES 17): models art/models/*.glb (the five kingdom models are made in code by tools/game-art/models.js), textures
   art/pics/game-tex-*.webp, the sky art/pics/game-race-pano-meadow.webp. Code adds only light, movement, rain and water. */
import GFX from '../../stage/gfx-kit.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
const THREE = GFX.THREE, { clamp, lerp } = GFX;

export const SITES = [   /* wave 0 then wave 1: [roof, wall, gate] */
  [{ kind: 'roof', x: -24, z: 18, az: 9.5, name: 'The Levy shed' }, { kind: 'wall', x: 22, z: 24, az: 14, name: 'The Katz garden' }, { kind: 'gate', x: -14, z: -44, az: -35.5, name: 'The west floodgate' }],
  [{ kind: 'roof', x: 26, z: -14, az: -5, name: 'The bakery shed' }, { kind: 'wall', x: -28, z: -16, az: -6, name: 'The shul garden' }, { kind: 'gate', x: 20, z: -44, az: -35.5, name: 'The east floodgate' }]
];
export const START = { x: 0, z: 42, h: Math.PI };   /* the cart starts at the barn, facing north (-z) */
export const BOUND = 62;
const STREAM_Z = -44;

export async function makeWorld(o) {
  const renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, 1, 0.3, 900);
  const Q = GFX.quality(renderer, { key: 'kingdom' });
  const texL = new THREE.TextureLoader();
  const tex = (u, r) => { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (r) t.repeat.set(r, r); return t; };

  /* ---------- sky and light: each night darker and wetter ---------- */
  const skyT = tex('/pics/game-race-pano-meadow.webp'); skyT.wrapS = THREE.MirroredRepeatWrapping; skyT.repeat.set(3, 1);
  const skyM = new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false, color: 0xffffff, transparent: true });
  /* REV-ADV-KINGDOM SHOULD 5: the top of the sky picture fades into the sky colour (light only), so there is no hard line on the title */
  skyM.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.a *= 1.0 - smoothstep(0.62, 0.97, vMapUv.y);'); };
  const sky = new THREE.Mesh(new THREE.CylinderGeometry(600, 600, 420, 40, 1, true), skyM); sky.position.y = 150; sky.renderOrder = -2; scene.add(sky);
  const MOOD = [   /* bg, fog, hemi sky, hemi ground, sun colour, sun power, sky tint */
    { bg: 0xbfd2e4, fog: 0xb4c6a6, hs: 0xffffff, hg: 0x6b8a4a, sun: 0xfff2dc, sp: 2.1, tint: 0xffffff },
    { bg: 0x9fb2c4, fog: 0xa9b8c6, hs: 0xdfe8f2, hg: 0x5b7440, sun: 0xffd9b0, sp: 1.5, tint: 0xc9d3de },
    { bg: 0x5d6b7c, fog: 0x66717f, hs: 0xb9c6d6, hg: 0x40553a, sun: 0xc9d6ff, sp: 0.9, tint: 0x8090a6 },
    { bg: 0x3b4656, fog: 0x485260, hs: 0x9fb0c6, hg: 0x34452f, sun: 0xb0c0e0, sp: 0.6, tint: 0x5f6c80 }];   /* the storm itself */
  scene.background = new THREE.Color(MOOD[0].bg); scene.fog = new THREE.Fog(MOOD[0].fog, 110, 520);
  const hemi = new THREE.HemisphereLight(MOOD[0].hs, MOOD[0].hg, 1.05); scene.add(hemi);
  const sun = new THREE.DirectionalLight(MOOD[0].sun, MOOD[0].sp); sun.position.set(40, 70, 30); scene.add(sun, sun.target);
  Q.shadowLight(sun, 70);
  let mood = 0, moodK = 0;
  const cA = new THREE.Color(), cB = new THREE.Color();
  function applyMood(k) { const a = MOOD[Math.floor(k)], b = MOOD[Math.min(MOOD.length - 1, Math.floor(k) + 1)], t = k - Math.floor(k);
    const mix = (x, y) => cA.set(x).lerp(cB.set(y), t).getHex();
    scene.background.set(mix(a.bg, b.bg)); scene.fog.color.set(mix(a.fog, b.fog)); hemi.color.set(mix(a.hs, b.hs)); hemi.groundColor.set(mix(a.hg, b.hg));
    sun.color.set(mix(a.sun, b.sun)); sun.intensity = lerp(a.sp, b.sp, t); skyM.color.set(mix(a.tint, b.tint)); }

  /* ---------- the land ---------- */
  const meadow = tex('/pics/game-tex-meadow.webp', 120), cobble = tex('/pics/game-tex-cobble.webp'), soil = tex('/pics/game-tex-trail.webp'), water = tex('/pics/game-tex-water.webp');
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600, 1, 1), new THREE.MeshStandardMaterial({ map: meadow, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const road = (x0, z0, x1, z1, w) => { const len = Math.hypot(x1 - x0, z1 - z0), t = cobble.clone(); t.needsUpdate = true; t.repeat.set(w / 4, len / 4);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshStandardMaterial({ map: t, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = -Math.atan2(x1 - x0, z1 - z0); m.position.set((x0 + x1) / 2, 0.02, (z0 + z1) / 2); m.receiveShadow = true; scene.add(m); };
  road(0, 52, 0, -36, 6); road(-46, 4, 46, 4, 5); road(-24, 4, -24, 10, 4); road(22, 4, 22, 14, 4); road(-14, -36, 20, -36, 4); road(26, 4, 26, -6, 4); road(-28, 4, -28, -8, 4);
  /* the stream, with a ditch the floodgates close */
  const streamM = new THREE.MeshStandardMaterial({ map: water, color: 0x9fc8de, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.92 });
  water.repeat.set(30, 2);
  const stream = new THREE.Mesh(new THREE.PlaneGeometry(400, 12), streamM); stream.rotation.x = -Math.PI / 2; stream.position.set(0, 0.05, STREAM_Z - 7); scene.add(stream);
  /* the flood: a sheet of water that rises from the stream in the storm and stops at the gates, walls and roofs he built */
  const floodM = new THREE.MeshStandardMaterial({ map: water, color: 0x8fb3c8, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.0, depthWrite: false });
  const flood = new THREE.Mesh(new THREE.PlaneGeometry(400, 60), floodM); flood.rotation.x = -Math.PI / 2; flood.position.set(0, 0.06, STREAM_Z - 30); scene.add(flood);

  /* ---------- models ---------- */
  const gl = new GLTFLoader(), M = {};
  const NAMES = ['game-house-2', 'game-shul-2', 'game-pine-2', 'game-rock-2', 'game-lantern-2', 'game-fern-2', 'game-guide', 'game-boy',
    'game-sandbag-2', 'game-board-2', 'game-cart-2', 'game-shed-2', 'game-floodgate-2', 'game-plank-2', 'game-crate-chute-2'];
  /* (named for v2/build.js: /models/game-house-2.glb /models/game-shul-2.glb /models/game-pine-2.glb /models/game-rock-2.glb /models/game-lantern-2.glb
     /models/game-fern-2.glb /models/game-guide.glb /models/game-boy.glb /models/game-sandbag-2.glb /models/game-board-2.glb /models/game-cart-2.glb
     /models/game-shed-2.glb /models/game-floodgate-2.glb /models/game-plank-2.glb /models/game-crate-chute-2.glb) */
  const load = (n) => new Promise((ok) => gl.load('/models/' + n + '.glb', (g) => ok(g.scene), undefined, () => ok(null)));
  (await Promise.all(NAMES.map(load))).forEach((m, i) => { M[NAMES[i]] = m || new THREE.Group(); M[NAMES[i]].traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } }); });
  const put = (n, x, z, ry = 0, s = 1, y = 0) => { const m = M[n].clone(true); m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s); scene.add(m); return m; };

  const solids = [];   /* circles the cart bumps into: { x, z, r } */
  /* houses along the roads, the shul on the hill to the east, the barn yard at the start */
  [[-12, 30, 0.2], [12, 32, -0.2], [-40, 18, 1.6], [40, 12, -1.5], [-12, -18, 0.1], [10, -22, -0.1], [-44, -22, 1.5], [42, -26, -1.4], [-6, 56, 3.1], [14, 50, 2.9]].forEach(([x, z, r]) => {
    put('game-house-2', x, z, r, 1.6); solids.push({ x, z, r: 5.2 }); });
  put('game-shul-2', 52, -2, -Math.PI / 2, 1.7); solids.push({ x: 52, z: -2, r: 8 });
  const crate = put('game-crate-chute-2', 6, 44, 0.3, 0.9); crate.traverse((c) => { if (c.name === 'chute') c.visible = false; }); solids.push({ x: 6, z: 44, r: 1.6 });
  /* pines and rocks round the edge, ferns by the roads (instanced: a Chromebook draws each kind once) */
  const rand = (() => { let s = 11; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
  const free = (x, z, r) => Math.abs(x) < BOUND + 30 && solids.every((s) => Math.hypot(s.x - x, s.z - z) > s.r + r) && SITES.flat().every((s) => Math.hypot(s.x - x, s.z - z) > 16 + r)
    && Math.abs(x) > 5 && Math.abs(z - 4) > 5 && !(z < STREAM_Z + 4 && z > STREAM_Z - 14);
  const pines = GFX.propsFromModel(scene, M['game-pine-2'], 90, Q), rocks = GFX.propsFromModel(scene, M['game-rock-2'], 30, Q), ferns = GFX.propsFromModel(scene, M['game-fern-2'], 60, Q);
  let np = 0, nr = 0, nf = 0;
  for (let t = 0; t < 2000 && np < 90; t++) { const a = rand() * 6.283, d = 30 + rand() * 60, x = Math.cos(a) * d, z = Math.sin(a) * d; if (!free(x, z, 3)) continue;
    const s = 1.4 + rand() * 1.2; pines.place(np++, x, 0, z, rand() * 6, s); if (Math.abs(x) < BOUND + 4 && Math.abs(z) < BOUND + 4) solids.push({ x, z, r: 1.3 * s }); }
  for (let t = 0; t < 600 && nr < 30; t++) { const x = (rand() - 0.5) * 140, z = (rand() - 0.5) * 140; if (!free(x, z, 2)) continue; const s = 0.8 + rand(); rocks.place(nr++, x, 0, z, rand() * 6, s); solids.push({ x, z, r: 1.2 * s }); }
  for (let t = 0; t < 600 && nf < 60; t++) { const x = (rand() - 0.5) * 130, z = (rand() - 0.5) * 130; if (!free(x, z, 0.5)) continue; ferns.place(nf++, x, 0, z, rand() * 6, 1 + rand() * 0.8); }

  /* ---------- the cart (him) ---------- */
  const cart = put('game-cart-2', START.x, START.z, START.h, 1.25);
  const wheels = []; cart.traverse((c) => { if (/^wheel/.test(c.name)) wheels.push(c); });
  const driver = put('game-boy', 0, 0, 0, 1.15); cart.add(driver); driver.position.set(0, 0, 2.35); driver.rotation.y = 0; driver.scale.setScalar(0.92);
  const load3 = new THREE.Group(); cart.add(load3);   /* what he carries: boards or sandbags, stacked in the bed */
  function cartLoad(kind, n) { load3.clear(); const m = kind === 'roof' || kind === 'gate' ? 'game-board-2' : 'game-sandbag-2', show = Math.min(n, 24);
    for (let i = 0; i < show; i++) { const b = M[m].clone(true); const lay = Math.floor(i / 6), k = i % 6;
      if (m === 'game-board-2') { b.scale.set(1.2, 1, 0.55); b.position.set(0, 0.7 + i * 0.07, -0.2); b.rotation.y = (i % 2) * 0.08; }
      else { b.scale.setScalar(0.55); b.position.set(-0.35 + (k % 2) * 0.7, 0.68 + lay * 0.28, -0.7 + Math.floor(k / 2) * 0.62); }
      load3.add(b); } }

  /* ---------- the sites ---------- */
  const siteG = SITES.map((wave) => wave.map((s) => { const g = new THREE.Group(); g.position.set(s.x, 0, s.z); scene.add(g); return g; }));
  const lanterns = SITES.map((wave) => wave.map((s) => { const l = put('game-lantern-2', s.x + 6.5, s.z + 6.5, 0, 1.6); l.visible = false; return l; }));
  /* a rectangle w by d (x by z), or an L with its back-right corner (c by r) cut out; corners in order round the edge, starting front left */
  const outline = (w, d, cut) => cut ? [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2 + cut.r], [w / 2 - cut.c, -d / 2 + cut.r], [w / 2 - cut.c, -d / 2], [-w / 2, -d / 2]] : [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]];
  const glowM = new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: 0.55, depthWrite: false, fog: false });
  const glows = SITES.map((wave) => wave.map((s) => { const r = new THREE.Mesh(new THREE.RingGeometry(3.2, 3.9, 40), glowM.clone()); r.rotation.x = -Math.PI / 2; r.position.set(s.x, 0.08, s.az); r.visible = false; scene.add(r); return r; }));
  /* a site's job laid out: shed / garden / gate at the size the job asks for (j from bank.js) */
  function buildSite(w, i, j) { const g = siteG[w][i]; g.clear(); const parts = { g, boards: [], bags: [], slots: [] };
    if (j.kind === 'roof') {   /* the shed's walls follow the roof's outline (a rectangle, or an L with its back-right corner cut out), laid from the library wall piece */
      const sh = M['game-shed-2'], piece = (n) => { const o = sh.getObjectByName(n); return o ? o.clone(true) : new THREE.Group(); }, H = 2.4;
      const cut = j.cut, P = outline(j.C, j.R, cut);
      for (let k = 0; k < P.length; k++) { const a = P[k], b = P[(k + 1) % P.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = -Math.atan2(b[1] - a[1], b[0] - a[0]);
        const w = piece('wall'); w.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2); w.rotation.y = ry; w.scale.set(len + 0.14, H, 1); g.add(w);
        const bm = piece('beam'); bm.position.set((a[0] + b[0]) / 2, H, (a[1] + b[1]) / 2); bm.rotation.y = ry; bm.scale.set(len + 0.2, 1, 1); g.add(bm); }
      const door = piece('door'); door.position.set(-j.C / 4, 0, j.R / 2 + 0.08); door.scale.set(2.2, 2.4, 1); g.add(door);
      parts.top = H + 0.02; parts.corners = P;
      parts.cells = []; for (let r = 0; r < j.R; r++) for (let c = 0; c < j.C; c++) { const inCut = cut && r >= j.R - cut.r && c >= j.C - cut.c; if (!inCut) parts.cells.push({ r, c, x: -j.C / 2 + c + 0.5, z: j.R / 2 - r - 0.5 }); }
      parts.cells.sort((a, b) => a.r - b.r || a.c - b.c);   /* row 1 is the front row (nearest him), laid left to right */
    } else if (j.kind === 'wall') {
      const L = j.L, W = j.W, cut = j.cut, inGarden = (x, z) => !(cut && x > L / 2 - cut.c && z < -W / 2 + cut.r);
      const bed = new THREE.Group(); g.add(bed);
      for (let x = 0; x < L; x++) for (let z = 0; z < W; z++) { const cx = -L / 2 + x + 0.5, cz = -W / 2 + z + 0.5; if (!inGarden(cx, cz)) continue;
        const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: soil, color: 0x9a7a5a, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
        s.rotation.x = -Math.PI / 2; s.position.set(cx, 0.03, cz); bed.add(s);
        if ((x + z) % 2 === 0) { const f = M['game-fern-2'].clone(true); f.scale.setScalar(0.45); f.position.set(cx, 0, cz); bed.add(f); } }
      /* the edge, one slot per foot, going round: the cart drops a bag on each slot it passes */
      const pts = outline(L, W, cut);
      for (let k = 0; k < pts.length; k++) { const a = pts[k], b = pts[(k + 1) % pts.length], len = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]));
        const dx = (b[0] - a[0]) / len, dz = (b[1] - a[1]) / len;
        for (let u = 0; u < len; u++) parts.slots.push({ x: a[0] + dx * (u + 0.5), z: a[1] + dz * (u + 0.5), ry: Math.atan2(dx, dz) + Math.PI / 2, side: k, bag: null }); }
      parts.corners = pts;
      const dot = new THREE.MeshBasicMaterial({ color: 0xfff6c8, transparent: true, opacity: 0.8, depthWrite: false });
      parts.slots.forEach((s) => { const d = new THREE.Mesh(new THREE.CircleGeometry(0.28, 10), dot); d.rotation.x = -Math.PI / 2; d.position.set(s.x, 0.05, s.z); g.add(d); s.dot = d; });
    } else {
      const gate = M['game-floodgate-2'].clone(true); g.add(gate); parts.gate = gate;
      const plank = M['game-plank-2'].clone(true); plank.visible = false; g.add(plank); parts.plank = plank;
      const pile = new THREE.Group(); pile.position.set(-6, 0, 3); g.add(pile); parts.pile = pile;
      for (let i = 0; i < Math.min(j.A, 40); i++) { const b = M['game-board-2'].clone(true); b.position.set((i % 2) * 1.1 - 0.55, 0.1 + Math.floor(i / 2) * 0.1, 0); pile.add(b); }
      const ditch = new THREE.Mesh(new THREE.PlaneGeometry(30, 4), new THREE.MeshStandardMaterial({ map: soil, color: 0x7a6a5a, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
      ditch.rotation.x = -Math.PI / 2; ditch.position.set(0, 0.03, 0); g.add(ditch);
      parts.gateW = 1;
    }
    return parts; }
  function setGate(parts, w, H) {   /* the posts slide to the plank's ends: the plank is w feet; the posts stand as tall as H rows */
    const L = parts.gate.getObjectByName('postL'), R = parts.gate.getObjectByName('postR');
    if (L && R) { L.position.x = -(w / 2 + 0.36); R.position.x = w / 2 + 0.36; L.scale.y = R.scale.y = (H + 0.5) / 2.4; }
    parts.gateW = w; parts.plank.visible = w > 0; parts.plank.scale.set(Math.max(0.1, w) / 1.3, 1, 1.4); parts.plank.position.set(0, 0.0, 0); }

  /* ---------- rain: short streaks in one LineSegments that follows the camera (light and movement only) ---------- */
  const RN = 1100, rp = new Float32Array(RN * 6), rgeo = new THREE.BufferGeometry(); rgeo.setAttribute('position', new THREE.BufferAttribute(rp, 3).setUsage(THREE.DynamicDrawUsage));
  for (let i = 0; i < RN; i++) { const x = (Math.random() - 0.5) * 80, y = Math.random() * 30, z = (Math.random() - 0.5) * 80; rp.set([x, y, z, x + 0.12, y + 0.9, z + 0.05], i * 6); }
  const rain = new THREE.LineSegments(rgeo, new THREE.LineBasicMaterial({ color: 0xd8e6f4, transparent: true, opacity: 0.0, depthWrite: false })); rain.frustumCulled = false; scene.add(rain);
  let rainK = 0, floodK = 0;
  const fx = GFX.fx(scene, camera, Q);

  const W = {
    renderer, scene, camera, Q, M, fx, cart, wheels, solids, siteG, lanterns, glows, buildSite, setGate, cartLoad, put,
    mood(k) { moodK = k; }, rain(k) { rainK = k; }, flood(k) { floodK = k; },
    resize() { const c = renderer.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); },
    tick(dt, t, noDraw) {
      mood = lerp(mood, moodK, clamp(dt * 1.4, 0, 1)); applyMood(mood);
      water.offset.x = (t * 0.02) % 1; water.offset.y = (t * 0.05) % 1;
      const ro = rain.material; ro.opacity = lerp(ro.opacity, rainK * (GFX.calm() ? 0.35 : 0.6), clamp(dt * 2, 0, 1)); rain.visible = ro.opacity > 0.02;
      if (rain.visible) { const n = Math.floor(RN * Math.max(0.15, rainK) * (Q.q === 0 ? 0.4 : 1)), fall = dt * (GFX.calm() ? 9 : 24); rgeo.setDrawRange(0, n * 2);
        for (let i = 0; i < n; i++) { const k = i * 6; rp[k + 1] -= fall; rp[k + 4] -= fall; if (rp[k + 1] < 0) { rp[k + 1] += 30; rp[k + 4] += 30; } }
        rgeo.attributes.position.needsUpdate = true; rain.position.set(camera.position.x, 0, camera.position.z - 14); }
      floodM.opacity = lerp(floodM.opacity, floodK > 0.02 ? 0.85 : 0, clamp(dt * 2, 0, 1)); flood.position.y = 0.06 + floodK * 0.9; flood.position.z = STREAM_Z - 30 + floodK * 12;   /* the stream swells up its bank toward the floodgates */
      glowM.opacity = 0.4 + 0.25 * Math.sin(t * 3);
      W.glows.flat().forEach((g) => { g.material.opacity = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 3)); });
      fx.tick(dt);
      if (!noDraw) renderer.render(scene, camera);
    }
  };
  addEventListener('resize', W.resize); W.resize();
  return W;
}
