/* v2/app/games/heist/world.js: THE GREAT HEIST MYSTERY, the harbour of Gull Point in 3D (three.js, 2.0's own copy in v2/app/lib).
   The detective WALKS the harbour (Dot's painted Sky Bridges boy, his walk poses, his lantern lighting the stones around him), Reb Ezra
   walks beside him, the camera follows from over the water. Each case has its own stretch of quay: three things to read (a crate, a boat, a
   post, a lantern, planks, a stone, a gate) and three doors or arches. Solving a case lights the lanterns along the next stretch.
   Stage 1 at dusk on the docks; stage 2 in night fog in the fish market (the arches are the thoughts); stage 3 a storm on the lighthouse
   pier: waves sweep over the stones, the witnesses wait at the stops, the great lamp waits at the end.
   The world never judges and never shows an answer: the game (HEISTBANK.judge) tells it what happened.
   RULES 17: every person and thing is library art (models and painted cut-outs); code adds only movement, light and sparks.
   Pictures and models named here (so v2/build.js copies them): /pics/game-tex-cobble.webp /pics/game-harbour-tex-paving.webp
   /pics/game-harbour-tex-limestone.webp /pics/game-tex-water.webp /pics/game-tex-granite.webp /pics/game-tex-planks.webp
   /pics/game-sky-dusk-1.webp /pics/game-sky-night-1.webp /pics/game-sky-gold-1.webp /pics/game-harbour-keeper.webp
   /pics/game-harbour-docker.webp /pics/game-harbour-boy-rope.webp /pics/game-harbour-pilot-front.webp /pics/case-note-paper.webp
   /pics/game-sky-boy-sheet-1.webp /pics/game-sky-boy-sheet-2.webp /pics/game-sky-guide-sheet-1.webp /pics/game-sky-guide-sheet-2.webp
   /models/game-house-2.glb /models/game-shul-2.glb /models/game-lantern-2.glb
   /models/game-crate-chute-2.glb /models/game-boat-2.glb /models/game-boat-3.glb /models/game-bollard-2.glb /models/game-gate-2.glb
   /models/game-plank-2.glb /models/game-stone-2.glb /models/game-rock-2.glb */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
import GFX from '../../stage/gfx-kit.js';

const { clamp, lerp } = GFX;
const AREA = 28;              /* one case = one stretch of quay this long */
const WALK = 6.2, REACH = 2.6; /* metres a second; how near he must stand to read or act */
const MOODS = {
  dusk: { sky: 'game-sky-dusk-1', fog: 0x6a5470, near: 30, far: 140, hemi: 0.75, sun: 0xffb87a, sunI: 1.25, lamp: 1.2, exp: 1.05 },
  fog: { sky: 'game-sky-night-1', fog: 0x26314a, near: 5, far: 34, hemi: 0.42, sun: 0x9fb4ff, sunI: 0.45, lamp: 1.9, exp: 1.15 },
  storm: { sky: 'game-sky-night-1', fog: 0x1d2433, near: 30, far: 170, hemi: 0.4, sun: 0xa9b8d8, sunI: 0.5, lamp: 1.7, exp: 1.1 },
  dawn: { sky: 'game-sky-gold-1', fog: 0xf0c9a0, near: 40, far: 200, hemi: 1.0, sun: 0xffd29a, sunI: 2.0, lamp: 0.6, exp: 1.0 }
};

export async function createHarbour(canvas, box) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(46, 1, 0.2, 1400);
  const Q = GFX.quality(renderer, { key: 'heist' }), M = GFX.meter();
  const TL = new THREE.TextureLoader(), maxA = renderer.capabilities.getMaxAnisotropy();
  const texC = {};
  function tex(name, rx, ry) { const k = name + rx + ry; if (texC[k]) return texC[k]; const t = TL.load('/pics/' + name + '.webp'); t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, maxA); t.repeat.set(rx || 1, ry || rx || 1); return (texC[k] = t); }
  const mat = (name, rx, ry, o) => new THREE.MeshStandardMaterial(Object.assign({ map: tex(name, rx, ry), roughness: 0.92, metalness: 0 }, o || {}));
  const loader = new GLTFLoader(), MODELS = {};
  const loadM = (n) => new Promise((ok) => loader.load('/models/' + n + '.glb', (g) => ok(g.scene), undefined, () => ok(new THREE.Group())));
  const names = ['game-house-2', 'game-shul-2', 'game-lantern-2', 'game-crate-chute-2', 'game-boat-2', 'game-boat-3', 'game-bollard-2', 'game-gate-2', 'game-plank-2', 'game-stone-2', 'game-rock-2'];
  (await Promise.all(names.map(loadM))).forEach((m, i) => { MODELS[names[i]] = m; m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); });
  const crateM = MODELS['game-crate-chute-2']; crateM.traverse((o) => { if (o.name === 'chute' || o.name === 'cords') o.visible = false; });
  function copy(n, s) { const m = MODELS[n].clone(true); if (s) m.scale.setScalar(s); return m; }
  const CUT = {};
  function cutout(pic, h) {   /* a painted library cut-out that turns to the camera (only round its upright axis) */
    const t = tex(pic, 1, 1); const im = t.image; const g = new THREE.Group();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.35, roughness: 1, side: THREE.DoubleSide }));
    const fit = () => { const iw = (t.image && t.image.width) || 1, ih = (t.image && t.image.height) || 2; m.scale.set(h * iw / ih, h, 1); m.position.y = h / 2; };
    fit(); if (!im || !im.width) { const iv = setInterval(() => { if (t.image && t.image.width) { clearInterval(iv); fit(); } }, 100); }
    m.castShadow = true; g.add(m); g.userData.face = true; return g;
  }

  /* ---------- sky, fog, light ---------- */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false }));
  scene.add(sky); scene.fog = new THREE.Fog(0x6a5470, 30, 140);
  const hemi = new THREE.HemisphereLight(0xbfd4ff, 0x3a2e22, 0.8); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffb87a, 1.2); sun.position.set(-30, 40, -40); scene.add(sun); scene.add(sun.target); Q.shadowLight(sun, 20);
  const lamp = new THREE.PointLight(0xffc477, 1.4, 11, 1.6); scene.add(lamp);   /* his lantern */
  const glowL = new THREE.PointLight(0xffd27a, 0, 9, 1.8); scene.add(glowL);   /* a door that opens, a clue that lights */
  const fx = GFX.fx(scene, camera, Q); fx.night = true;
  let mood = 'dusk';
  function setMood(m) { mood = m; const o = MOODS[m]; sky.material.map = tex(o.sky, 1, 1); sky.material.needsUpdate = true; scene.fog.color.setHex(o.fog);
    scene.fog.near = o.near; scene.fog.far = o.far; hemi.intensity = o.hemi; sun.color.setHex(o.sun); sun.intensity = o.sunI; lamp.intensity = o.lamp * W.lampBoost;
    renderer.toneMappingExposure = o.exp; renderer.setClearColor(o.fog); }

  /* ---------- the stage: built fresh for each stage run ---------- */
  let root = null, areas = [], kind = 1, minX = -10, maxX = 40, zLo = -3.2, zHi = 10.5, water = null, rain = null;
  const solid = [];   /* circles he walks around: { x, z, r } */
  function clearStage() { if (root) { scene.remove(root); root.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); } root = new THREE.Group(); scene.add(root); areas = []; solid.length = 0; labels.clear(); fx.clear(); }
  const labels = GFX.labels(camera, box, { ref: 15 });

  function ground(x0, x1, z0, z1, tname, y = 0) {
    const w = x1 - x0, d = z1 - z0, g = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(tname, w / 4, d / 4)); g.rotation.x = -Math.PI / 2; g.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); g.receiveShadow = true; root.add(g); return g; }
  function wall(x0, x1, z, h, tname) { const w = x1 - x0, b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.8), mat(tname, w / 3, h / 3)); b.position.set((x0 + x1) / 2, -h / 2 + 0.02, z); b.receiveShadow = true; root.add(b); return b; }
  function addWater(x0, x1, z0, z1) {
    const t = tex('game-tex-water', (x1 - x0) / 10, (z1 - z0) / 10);
    water = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0, 1, 1), new THREE.MeshStandardMaterial({ map: t, roughness: 0.25, metalness: 0.35, color: 0x9fb6c8 }));
    water.rotation.x = -Math.PI / 2; water.position.set((x0 + x1) / 2, -1.1, (z0 + z1) / 2); root.add(water); }
  function lanternPost(x, z, lit) { const l = copy('game-lantern-2', 1.05); l.position.set(x, 0, z); root.add(l);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd27a })); core.position.set(x, 2.1, z); core.visible = !!lit; root.add(core);   /* the flame's light */
    solid.push({ x, z, r: 0.45 }); return core; }

  /* one spot: the library thing a line is about, a soft ring of light on the stones, and the line itself (shown when he is near) */
  function spotThing(k, x, z) {
    let m;
    if (k === 'crate') { m = crateM.clone(true); m.scale.setScalar(0.32); solid.push({ x, z, r: 0.9 }); }
    else if (k === 'boat') { m = copy(Math.random() < 0.5 ? 'game-boat-2' : 'game-boat-3', 0.9); m.rotation.y = Math.PI / 2; m.position.y = -1.0; z = zLo - 2.6; m.userData.bob = true; }
    else if (k === 'post') { m = copy('game-bollard-2', 1.6); solid.push({ x, z, r: 0.5 }); }
    else if (k === 'lantern') { m = copy('game-lantern-2', 1.1); solid.push({ x, z, r: 0.45 }); const c = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd27a })); c.position.set(0, 2.2, 0); m.add(c); }
    else if (k === 'planks') { m = new THREE.Group(); for (let i = 0; i < 5; i++) { const p = copy('game-plank-2', 1.4); p.position.set((i % 2) * 0.15, 0.12 + i * 0.26, 0); p.rotation.y = (i % 2) * 0.12; m.add(p); } solid.push({ x, z, r: 1.0 }); }
    else if (k === 'stone') { m = copy('game-stone-2', 1.5); const r = copy('game-rock-2', 1.1); r.position.set(0.9, 0, 0.5); m.add(r); solid.push({ x, z, r: 1.0 }); }
    else if (k === 'gate') { m = copy('game-gate-2', 0.55); solid.push({ x: x - 1.1, z, r: 0.4 }, { x: x + 1.1, z, r: 0.4 }); }
    else m = new THREE.Group();
    m.position.x = x; m.position.z = z; root.add(m);
    return { m, x, z: k === 'boat' ? zLo + 0.6 : z, at: new THREE.Vector3(x, k === 'boat' ? 1.0 : k === 'gate' ? 2.6 : k === 'planks' ? 1.8 : 1.6, z) };
  }
  function ring(x, z, color = 0xffd27a) {
    const r = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.15, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, depthWrite: false, fog: false }));
    r.rotation.x = -Math.PI / 2; r.position.set(x, 0.04, z); r.renderOrder = 2; root.add(r); return r; }
  function pin(html, at, cls, tap) { const el = document.createElement('div'); el.className = 'hx-label ' + (cls || ''); el.innerHTML = html; return labels.pin(el, at, { tap: !!tap, minPx: cls && cls.indexOf('hx-door') >= 0 ? 34 : 26 }); }

  /* the quay stage (1 and 2): one stretch per case. items: the dealt cases (each with spots and doors) */
  function buildQuay(items, stageN) {
    kind = stageN; zLo = -3.2; zHi = 10.2; minX = -12; maxX = items.length * AREA - 6;
    const X1 = maxX + 30;
    ground(-40, X1, zLo, 16, stageN === 1 ? 'game-harbour-tex-paving' : 'game-tex-cobble').material.map.repeat.set((X1 + 40) / 2.2, (16 - zLo) / 2.2);
    wall(-40, X1, zLo - 0.4, 3, 'game-harbour-tex-limestone');
    addWater(-80, X1 + 60, -160, zLo - 0.4);
    /* the far shore and the open sea: boats moored out on the water, a breakwater line of rocks */
    for (let i = 0; i < Math.ceil((X1 + 40) / 18); i++) { const b = copy(i % 2 ? 'game-boat-2' : 'game-boat-3', 1); b.position.set(-30 + i * 18 + (i % 3) * 3, -1.0, zLo - 9 - (i % 3) * 6); b.rotation.y = 0.4 + i; b.userData.bob = true; root.add(b); }
    for (let i = 0; i < 40; i++) { const r = copy('game-rock-2', 2 + (i % 3)); r.position.set(-40 + i * ((X1 + 60) / 40), -1.2, -48 - (i % 4) * 2); r.rotation.y = i; root.add(r); }
    items.forEach((it, a) => {
      const X = a * AREA, A = { x: X, spots: [], doors: [], lamps: [], it };
      /* the houses behind: a close row of five; in stage 1 the first, middle and last have the case's doors */
      const HX = [-11.2, -5.6, 0, 5.6, 11.2];
      HX.forEach((o, k) => {
        const hx = X + o, house = copy((a % 3 === 1 && k === 2) ? 'game-shul-2' : 'game-house-2', k === 2 && a % 3 === 1 ? 1.0 : 1.15); house.position.set(hx, 0, 13.6 + (k % 2) * 0.5); house.rotation.y = Math.PI; root.add(house);
        if ((stageN === 1 || stageN === 4) && k % 2 === 0) { const d = it.doors[k / 2], dz = 10.9; A.doors.push({ x: hx, z: dz, at: new THREE.Vector3(hx, 3.2, dz), label: pin('<b>' + (k / 2 + 1) + '</b> ' + d.x, new THREE.Vector3(hx, 3.4, dz), 'hx-door', true), ring: ring(hx, dz - 0.6, 0x9fd8ff) }); }
        if (k % 2 === 1) { const c = crateM.clone(true); c.scale.setScalar(0.22); c.position.set(hx + 0.4, 0, 11.4); c.rotation.y = a + k; root.add(c); solid.push({ x: hx + 0.4, z: 11.4, r: 0.7 }); }
      });
      /* the quay edge: bollards, a moored boat, lanterns */
      for (let b = -3; b <= 3; b++) { if (b === 0) continue; const bo = copy('game-bollard-2', 1.3); bo.position.set(X + b * 4, 0, zLo + 0.35); root.add(bo); }
      { const mb = copy((a % 2) ? 'game-boat-2' : 'game-boat-3', 1); mb.rotation.y = Math.PI / 2 + 0.05; mb.position.set(X + 14, -1.0, zLo - 2.8); mb.userData.bob = true; root.add(mb); }
      if (stageN === 2) {   /* the thought arches across the market lane */
        for (let h = -1; h <= 1; h++) { const gx = X + h * 8, g = copy('game-gate-2', 1.0); g.position.set(gx, 0, 7.4); root.add(g); solid.push({ x: gx - 2.1, z: 7.4, r: 0.5 }, { x: gx + 2.1, z: 7.4, r: 0.5 });
          const d = it.doors[h + 1]; A.doors.push({ x: gx, z: 7.4, arch: true, at: new THREE.Vector3(gx, 4.1, 7.4), label: pin('<b>' + (h + 2) + '</b> I think: ' + d.x, new THREE.Vector3(gx, 4.4, 7.4), 'hx-door hx-think', true), ring: ring(gx, 7.4, 0x9fd8ff) }); }
      }
      /* the three things to read, spread along the quay */
      const SX = [-8.5, 0, 8.5], SZ = stageN !== 2 ? [3.4, 0.4, 4.2] : [1.6, -0.6, 2.4];
      it.spots.forEach((s, j) => { const T = spotThing(s.k, X + SX[j], SZ[j]); const r = ring(T.x, T.z);
        A.spots.push(Object.assign(T, { ring: r, read: false, label: pin('<span class="hx-q">' + (j + 1) + '</span><span class="hx-line">' + s.line + '</span>', T.at, 'hx-spot', true), letter: String.fromCharCode(65 + j) })); });
      /* lanterns along the quay edge: dark ahead, they light when the case before is solved */
      for (let l = 0; l < 3; l++) A.lamps.push(lanternPost(X - 10 + l * 10, zLo + 0.7, a === 0));
      areas.push(A);
    });
  }

  /* the pier stage (3): a stone breakwater out to the lighthouse; a witness at each stop; waves between */
  let tower = null, beam = null, beamL = null, waves = [];
  function buildPier(items) {
    kind = 3; zLo = -1.9; zHi = 1.9; minX = -10; maxX = items.length * AREA - 4;
    const X1 = maxX + 14;
    ground(-20, X1 + 4, -2.6, 2.6, 'game-tex-granite');
    for (let i = 0; i < (X1 + 24) / 3; i++) { const s = i % 2 ? 1 : -1, r = copy('game-rock-2', 2.2 + (i % 3) * 0.5); r.position.set(-20 + i * 3, -1.3, s * (3.4 + (i % 2))); r.rotation.y = i * 1.7; root.add(r); }
    ground(-60, 10, 2.6, 30, 'game-harbour-tex-paving', 0);   /* the town quay behind, where he came from */
    addWater(-200, X1 + 200, -200, 200); water.position.y = -0.9;
    for (let h = 0; h < 5; h++) { const house = copy('game-house-2', 1.15); house.position.set(-40 + h * 7, 0, 14); house.rotation.y = Math.PI; root.add(house); }
    /* the lighthouse: a tall limestone tower (a real texture on a plain shape) with the lantern room on top */
    tower = new THREE.Group(); const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 3.0, 17, 24), mat('game-harbour-tex-limestone', 3, 5)); tw.position.y = 8.5; tw.castShadow = true; tower.add(tw);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 0.6, 24), mat('game-tex-granite', 2, 1)); cap.position.y = 17.3; tower.add(cap);
    const lroom = copy('game-lantern-2', 2.6); lroom.position.y = 17.6; tower.add(lroom);
    beam = new THREE.Mesh(new THREE.ConeGeometry(4.5, 60, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    beam.rotation.z = Math.PI / 2; beam.position.set(30, 0, 0); const bp = new THREE.Group(); bp.position.y = 23.3; bp.add(beam); tower.add(bp); tower.userData.bp = bp;
    beamL = new THREE.PointLight(0xfff0c0, 0, 70, 1.2); beamL.position.y = 23; tower.add(beamL);
    tower.position.set(X1 - 2, 0, 0); root.add(tower); solid.push({ x: X1 - 2, z: 0, r: 3.1 });
    items.forEach((it, a) => {
      const X = a * AREA, A = { x: X, spots: [], doors: [], lamps: [], it };
      const pic = { keeper: 'game-harbour-keeper', rope: 'game-harbour-boy-rope', pilot: 'game-harbour-pilot-front', docker: 'game-harbour-docker', note: 'case-note-paper' }[it.who];
      const w = it.who === 'note' ? cutout(pic, 1.4) : cutout(pic, 1.85); w.position.set(X + 3, it.who === 'note' ? 0.6 : 0, 1.2); root.add(w); solid.push({ x: X + 3, z: 1.2, r: 0.6 });
      if (it.who === 'note') { const p = copy('game-bollard-2', 1.8); p.position.set(X + 3, 0, 1.35); root.add(p); }
      A.witness = { x: X + 3, z: 0.1, at: new THREE.Vector3(X + 3, 2.4, 1.2), cut: w, ring: ring(X + 3, -0.2), label: pin('<span class="hx-q">!</span> ' + it.name, new THREE.Vector3(X + 3, 2.5, 1.2), 'hx-spot hx-who', true) };
      for (let l = 0; l < 2; l++) A.lamps.push(lanternPost(X - 8 + l * 14, -2.1, a === 0));
      /* a wave place between this stop and the next (not before the first) */
      if (a > 0) waves.push({ x0: X - 16, x1: X - 8, t: Math.random() * 3, phase: 0, hit: false });
      areas.push(A);
    });
    /* rain for the storm (pooled points, one draw call) */
    const N = 1400, pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 60; pos[i * 3 + 1] = Math.random() * 24; pos[i * 3 + 2] = (Math.random() - 0.5) * 40; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    rain = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x9fb8dc, size: 0.06, transparent: true, opacity: 0.45, depthWrite: false })); rain.frustumCulled = false; root.add(rain);
  }

  /* ---------- the detective and Reb Ezra: Dot's painted Sky Bridges cast (GAMES-SKY-4 sheets: stand, walk x2, think, cheer, oops;
     Reb Ezra: stand, walk x2, point, clap), cut-outs that face the camera; code only picks the pose, flips the way he walks and bobs ---------- */
  function sheetSprite(pics, cells, h) {
    const maps = pics.map((n) => { const t = tex(n, 1, 1).clone(); t.repeat.set(1 / cells, 1); t.needsUpdate = true; return t; });
    const m = new THREE.MeshStandardMaterial({ map: maps[0], transparent: true, alphaTest: 0.4, roughness: 1, emissive: 0xffffff, emissiveMap: maps[0], emissiveIntensity: 0.35, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(h / 2, h), m); mesh.position.y = h / 2;
    const blob = new THREE.Mesh(new THREE.CircleGeometry(h * 0.2, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = 0.03; blob.scale.set(1.3, 0.7, 1);
    const g = new THREE.Group(); g.add(mesh); g.add(blob); let cur = -1;
    g.pose = (k) => { if (k === cur) return; cur = k; const sh = Math.floor(k / cells), c = k % cells, t = maps[sh]; t.offset.x = c / cells; m.map = t; m.emissiveMap = t; m.needsUpdate = true; };
    g.flip = (left) => { mesh.scale.x = left ? -1 : 1; };
    g.mesh = mesh; g.pose(0); return g;
  }
  const hero = sheetSprite(['game-sky-boy-sheet-1', 'game-sky-boy-sheet-2'], 4, 1.55); scene.add(hero);
  const guide = sheetSprite(['game-sky-guide-sheet-1', 'game-sky-guide-sheet-2'], 3, 1.85); scene.add(guide);
  const BOY = { stand: 0, w1: 1, w2: 2, think: 3, cheer: 4, oops: 5 }, EZRA = { stand: 0, w1: 1, w2: 2, point: 3, clap: 4 };
  const P = { x: 0, z: 2, face: 0, speed: 0, walkT: 0, target: null, push: 0, left: false, act: null, actT: 0 }, G = { x: -2, z: 4, face: 0, walkT: 0, speed: 0, left: false, act: null, actT: 0 };
  function poseOf(o, set, think) {   /* walking: stand, step, stand, step; a moment (cheer, oops, point, clap) holds about a second */
    if (o.actT > 0) return set[o.act];
    if (o.speed > 0.6) { const ph = Math.floor(o.walkT * 1.1) % 4; return ph === 1 ? set.w1 : ph === 3 ? set.w2 : set.stand; }
    return think && set.think != null ? set.think : set.stand;
  }

  /* ---------- camera: from over the water, a little behind, following him along the quay ---------- */
  const cam = { x: 0, y: 8, z: -14, lx: 0, ly: 1.4, lz: 3, shot: null };
  function aim(dt, snap) {
    const portrait = (box.clientHeight || 1) > (box.clientWidth || 1);
    const back = kind === 3 ? 11 : 12, up = kind === 3 ? 6 : 7, k = snap ? 1 : 1 - Math.exp(-3 * dt);
    const side = portrait ? 0 : W.side; if (camera.fov !== (portrait ? 60 : 46)) { camera.fov = portrait ? 60 : 46; camera.updateProjectionMatrix(); }
    let tx = P.x + 2.2 - side, ty = up * (portrait ? 1.5 : 1), tz = P.z - back * (portrait ? 1.35 : 1), lx = P.x + 1.5 - side, ly = 1.6, lz = P.z + (kind === 3 ? 0 : 4.2);
    if (cam.shot) { tx = cam.shot.p.x; ty = cam.shot.p.y; tz = cam.shot.p.z; lx = cam.shot.l.x; ly = cam.shot.l.y; lz = cam.shot.l.z; }
    cam.x = lerp(cam.x, tx, k); cam.y = lerp(cam.y, ty, k); cam.z = lerp(cam.z, tz, k); cam.lx = lerp(cam.lx, lx, k); cam.ly = lerp(cam.ly, ly, k); cam.lz = lerp(cam.lz, lz, k);
    camera.position.set(cam.x, cam.y, cam.z); camera.lookAt(cam.lx, cam.ly, cam.lz);
  }

  /* ---------- input state the game sets ---------- */
  const IN = { x: 0, z: 0 };
  function resize() { const w = box.clientWidth || innerWidth, h = box.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); fx.viewHeight(h); }
  addEventListener('resize', resize); resize();

  /* ---------- the frame loop ---------- */
  let last = 0, t = 0, flash = 0, sweep = 0, lit = false;
  const W = {
    THREE, camera, scene, renderer, Q, M, labels, fx, P, side: 3.2, areas: () => areas, waves: () => waves, kind: () => kind, paused: false, frozen: false, calm: GFX.calm(), lampBoost: 1, thinking: false, sparkle: 3.2,
    setMood, onFrame: null, onWave: null,
    build(stageN, items) { clearStage(); waves = []; tower = null; rain = null; if (stageN === 3) buildPier(items); else buildQuay(items, stageN);
      P.x = -8; P.z = stageN === 3 ? 0 : 1.5; P.face = 0; P.target = null; G.x = -10; G.z = stageN === 3 ? -0.8 : 4; cam.shot = null; setMood(stageN === 1 ? 'dusk' : stageN === 2 || stageN === 4 ? 'fog' : 'storm'); place(); aim(0, true); },
    input(x, z) { IN.x = x; IN.z = z; if (x || z) P.target = null; },
    arrived() { return !P.target; },
    put(x, z) { P.x = x; P.z = z; P.target = null; G.x = x - 2; G.z = z + 1; place(); },   /* the tests stand him somewhere (like flight's putPlane) */
    walkTo(x, z) { P.target = { x: clamp(x, minX, maxX), z: clamp(z, zLo, zHi) }; },
    groundAt(cx, cy) { const r = new THREE.Raycaster(), v = new THREE.Vector2((cx / box.clientWidth) * 2 - 1, -(cy / box.clientHeight) * 2 + 1); r.setFromCamera(v, camera);
      const p = new THREE.Vector3(); return r.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), p) ? p : null; },
    limit(x) { maxX = x; }, limits: () => ({ minX, maxX, zLo, zHi }),
    near(a) { const A = areas[a]; if (!A) return null; let best = null, bd = W.reach || REACH;
      A.spots.forEach((s, i) => { const d = Math.hypot(P.x - s.x, P.z - s.z); if (d < bd) { bd = d; best = { type: 'spot', i }; } });
      A.doors.forEach((s, i) => { const d = Math.hypot(P.x - s.x, P.z - (s.arch ? s.z : s.z - 0.6)); if (d < bd + (s.arch ? 0.4 : 0)) { bd = d; best = { type: 'door', i }; } });
      if (A.witness) { const d = Math.hypot(P.x - A.witness.x, P.z - A.witness.z); if (d < bd + 0.6) best = { type: 'witness', i: 0 }; }
      return best; },
    spotPos(a, i) { const s = areas[a].spots[i]; return { x: s.x, z: s.z }; },
    doorPos(a, i) { const d = areas[a].doors[i]; return { x: d.x, z: d.arch ? d.z - 1.2 : d.z - 0.9 }; },
    witnessPos(a) { const w = areas[a].witness; return { x: w.x - 1.4, z: w.z - 0.4 }; },
    readSpot(a, i, on) { const s = areas[a].spots[i]; s.label.el.classList.toggle('hx-open', !!on); if (on) s.read = true; s.label.el.classList.toggle('hx-read', s.read); },
    mark(a, i, ok) { const s = areas[a].spots[i]; s.ring.material.color.setHex(ok ? 0x7dffa8 : 0xff9a6a); s.label.el.classList.toggle(ok ? 'hx-ok' : 'hx-no', true);
      if (ok) { fx.sparks(s.at, 26, 0xffe28a); glowL.position.copy(s.at); glowL.intensity = 3; } else { fx.dust(new THREE.Vector3(s.x, 0.3, s.z), 10, 0xb9a98a); W.shake(0.25); } },
    unmark(a, i) { const s = areas[a].spots[i]; s.ring.material.color.setHex(0xffd27a); s.label.el.classList.remove('hx-no'); },
    trail(a, fromSpot, toDoor) {   /* a line of light on the stones from the clue to the door it points to (it never shows a door before the clue is found) */
      const s = areas[a].spots[fromSpot], d = areas[a].doors[toDoor], n = 14;
      for (let i = 1; i <= n; i++) { const k = i / (n + 1), x = lerp(s.x, d.x, k), z = lerp(s.z, d.arch ? d.z - 1 : d.z - 0.6, k);
        const dot = new THREE.Mesh(new THREE.CircleGeometry(0.22, 12), new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.85, depthWrite: false, fog: false }));
        dot.rotation.x = -Math.PI / 2; dot.position.set(x, 0.05, z); dot.renderOrder = 3; root.add(dot); (areas[a].trail = areas[a].trail || []).push(dot); }
    },
    door(a, i, ok) { const d = areas[a].doors[i]; d.ring.material.color.setHex(ok ? 0x7dffa8 : 0xff9a6a); d.label.el.classList.toggle(ok ? 'hx-ok' : 'hx-no', true);
      if (ok) { glowL.position.set(d.x, 2.2, d.z - 0.8); glowL.intensity = 6; fx.sparks(new THREE.Vector3(d.x, 2, d.z - 0.6), 40, 0xffe28a); fx.fireworks(new THREE.Vector3(d.x, 4, d.z + 2), W.calm ? 1 : 2, undefined, 0.7); }
      else { W.shake(0.35); fx.dust(new THREE.Vector3(d.x, 1.2, d.z - 0.6), 14, 0xb9a98a); } },
    undoor(a, i) { const d = areas[a].doors[i]; d.ring.material.color.setHex(0x9fd8ff); d.label.el.classList.remove('hx-no'); },
    witness(a, on) { const w = areas[a].witness; if (!w) return; w.label.el.classList.toggle('hx-open', !!on); w.label.hide = !!on;
      cam.shot = on ? { p: new THREE.Vector3(w.x - 1.2, 2.2, w.z - 6.5), l: new THREE.Vector3(w.x - 0.6, 0.6, w.z + 0.6) } : null; },
    solved(a) {   /* the lanterns of the next stretch light, one after another */
      const A = areas[a]; A.done = true; (A.trail || []).forEach((d) => { d.material.opacity = 0.25; }); A.spots.forEach((s) => s.label.el.classList.add('hx-done')); A.doors.forEach((d) => d.label.el.classList.add('hx-done')); if (A.witness) A.witness.label.el.classList.add('hx-done');
      const N = areas[a + 1]; if (N) N.lamps.forEach((c, k) => setTimeout(() => { c.visible = true; fx.sparks(c.position, 12, 0xffd27a); }, 250 + k * 280)); },
    focus(a) { areas.forEach((A, k) => { const on = k === a; A.spots.forEach((s) => { s.label.hide = !on; s.ring.visible = on; }); A.doors.forEach((d) => { d.label.hide = !on; d.ring.visible = on; }); if (A.witness) { A.witness.label.hide = !on; A.witness.ring.visible = on; } }); },
    moment(who, what) { const o = who === 'guide' ? G : P; o.act = what; o.actT = 1.1; },
    shot(p, l) { cam.shot = p ? { p, l } : null; },
    shake(s) { if (!W.calm) W._shake = Math.max(W._shake || 0, s); },
    lightTower(on) { lit = on; },
    lightning() { if (!W.calm) flash = 1; },
    towerX: () => (tower ? tower.position.x : 0),
    place
  };
  function place() { hero.position.set(P.x, 0, P.z); guide.position.set(G.x, 0, G.z); }

  function step(dt) {
    t += dt;
    /* he walks: keys (screen directions: left/right along the quay, up toward the houses) or toward a tapped place */
    let vx = IN.x, vz = IN.z;
    if (P.target) { const dx = P.target.x - P.x, dz = P.target.z - P.z, d = Math.hypot(dx, dz); if (d < 0.12) P.target = null; else { vx = dx / d; vz = dz / d; if (d < 0.6) { vx *= d / 0.6; vz *= d / 0.6; } } }
    const mag = Math.hypot(vx, vz), want = mag > 0.01 ? WALK * Math.min(1, mag) : 0;
    P.speed = lerp(P.speed, want, 1 - Math.exp(-12 * dt));
    if (mag > 0.01) { const f = Math.atan2(vx, vz); let d = f - P.face; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; P.face += d * (1 - Math.exp(-14 * dt)); }
    if (P.speed > 0.05 && mag > 0.01) { P.x += (vx / mag) * P.speed * dt; P.z += (vz / mag) * P.speed * dt; }
    if (P.push) { P.x -= P.push * dt * 5; P.push = Math.max(0, P.push - dt * 1.6); }
    P.x = clamp(P.x, minX, maxX); P.z = clamp(P.z, zLo, zHi);
    for (const s of solid) { const dx = P.x - s.x, dz = P.z - s.z, d = Math.hypot(dx, dz), r = s.r + 0.35; if (d < r && d > 0.0001) { P.x = s.x + dx / d * r; P.z = s.z + dz / d * r; } }
    P.walkT += P.speed * dt * 1.15; if (Math.abs(vx) > 0.2) P.left = vx < 0; P.actT = Math.max(0, P.actT - dt); hero.flip(P.left); hero.pose(poseOf(P, BOY, W.thinking)); hero.mesh.position.y = 1.55 / 2 + (P.speed > 0.6 ? Math.abs(Math.sin(P.walkT * Math.PI)) * 0.04 : 0);
    /* Reb Chaim keeps a step behind, on the house side */
    const gx = P.x - 2.2, gz = kind === 3 ? P.z - (P.z > 0 ? 1.4 : -1.4) : clamp(P.z + 1.6, zLo, zHi), gd = Math.hypot(gx - G.x, gz - G.z);
    const gs = gd > 0.3 ? Math.min(WALK * 1.05, gd * 2.2) : 0; G.speed = lerp(G.speed, gs, 1 - Math.exp(-8 * dt));
    if (gd > 0.05) { G.x += (gx - G.x) / gd * G.speed * dt; G.z += (gz - G.z) / gd * G.speed * dt; const f = Math.atan2(gx - G.x, gz - G.z); if (G.speed > 0.3) G.face = lerp(G.face, f, 0.15); }
    if (G.speed < 0.3) { let d = Math.atan2(P.x - G.x, P.z - G.z) - G.face; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; G.face += d * 0.08; }
    G.walkT += G.speed * dt * 1.0; if (G.speed > 0.3 && Math.abs(gx - G.x) > 0.05) G.left = gx < G.x; else if (G.speed <= 0.3) G.left = P.x < G.x; G.actT = Math.max(0, G.actT - dt); guide.flip(G.left); guide.pose(poseOf(G, EZRA, false)); guide.mesh.position.y = 1.85 / 2 + (G.speed > 0.6 ? Math.abs(Math.sin(G.walkT * Math.PI)) * 0.03 : 0);
    place();
    lamp.position.set(P.x + 0.4, 1.6, P.z - 0.2);
    glowL.intensity = Math.max(0, glowL.intensity - dt * 2.2);
    /* the world moves: boats bob, water drifts, labels face him; the spot rings breathe */
    if (water) { water.material.map.offset.x += dt * 0.012; water.material.map.offset.y += dt * 0.02 * (kind === 3 ? 3 : 1); }
    root.traverse((o) => { if (o.userData.bob) { o.position.y = -1.0 + Math.sin(t * 1.3 + o.position.x) * 0.12; o.rotation.z = Math.sin(t * 0.9 + o.position.x) * 0.05; }
      if (o.userData.face) o.rotation.y = Math.atan2(camera.position.x - o.position.x, camera.position.z - o.position.z); });
    const br = 0.45 + Math.sin(t * 3) * 0.15;
    areas.forEach((A) => { A.spots.forEach((s) => { if (s.ring.visible) s.ring.material.opacity = br; }); A.doors.forEach((d) => { if (d.ring.visible) d.ring.material.opacity = br * 0.8; }); });
    /* the storm: rain falls round him, lightning far off, waves sweep over the pier between stops */
    if (rain) { const p = rain.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * 22; if (y < 0) y += 24; p.setY(i, y); } p.needsUpdate = true; rain.position.set(P.x, 0, 0); }
    if (kind === 3) {
      if (!W.calm && Math.random() < dt * 0.06) flash = 1;
      waves.forEach((w) => { w.t += dt; const per = 4.2;
        if (w.t > per) { w.t = 0; w.hit = false; }
        const cx = (w.x0 + w.x1) / 2, rise = w.t > per - 1.0 && w.t < per - 0.2;   /* a warning: spray lifts on the sea side */
        if (rise && Math.random() < 0.6) fx.splash(new THREE.Vector3(cx + (Math.random() - 0.5) * 8, -0.6, 3.5), 3, 0xdcecff);
        if (w.t < 0.12 && !w.hit) { w.hit = true; for (let k = 0; k < 4; k++) fx.splash(new THREE.Vector3(w.x0 + Math.random() * (w.x1 - w.x0), 0.2, (Math.random() - 0.5) * 3), 14, 0xe8f6ff);
          if (P.x > w.x0 && P.x < w.x1 && W.onWave) W.onWave(w); } });
    }
    if (flash > 0) { flash = Math.max(0, flash - dt * 2.5); hemi.intensity = MOODS[mood].hemi + flash * 2.2; } else if (hemi.intensity !== MOODS[mood].hemi && mood) hemi.intensity = lerp(hemi.intensity, MOODS[mood].hemi, 0.1);
    if (tower) { const bp = tower.userData.bp; sweep += dt * (lit ? 0.9 : 0); bp.rotation.y = sweep; beam.material.opacity = lerp(beam.material.opacity, lit ? 0.16 : 0, 0.05); beamL.intensity = lerp(beamL.intensity, lit ? 30 : 0, 0.05); }
    /* the light dots of a trail glow softly */
    fx.tick(dt);
  }
  function keepIn() {   /* an open line near the edge slides in so every word shows; a door, arch or open line never hides under the case card */
    const w = box.clientWidth, cd = document.getElementById('card'), bx = box.getBoundingClientRect();
    const cr = cd && cd.firstElementChild ? cd.getBoundingClientRect() : null;
    for (const it of labels.list) { if (it.el.style.visibility === 'hidden' || it.sx == null) continue;
      const open = it.el.classList.contains('hx-open'), door = it.el.classList.contains('hx-door'); if (!open && !door) continue;
      const half = (it.pw || 0) / 2, hh = (it.el.offsetHeight || 0) * it.k / 2; let sx = open ? clamp(it.sx, half + 6, w - half - 6) : it.sx, sy = it.sy;
      if (cr) { const l = cr.left - bx.left, r = cr.right - bx.left, t = cr.top - bx.top, b = cr.bottom - bx.top;
        if (sx + half > l && sx - half < r && sy + hh > t && sy - hh < b) { sy = b + hh + 8; sx = Math.max(sx, half + 6); } }
      if (sx !== it.sx || sy !== it.sy) it.el.style.transform = `translate(-50%,-50%) translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(${it.k.toFixed(3)})`; } }
  function frame(now) {
    requestAnimationFrame(frame);
    M.tick(now); const dt = last ? Math.min(0.05, Math.max(0, (now - last) / 1000)) : 1 / 60; last = now; Q.tick(dt);   /* the meter skips slow frames as gaps; the world still moves on them (a slow Chromebook still walks) */
    if (!W.paused && !W.frozen) step(dt); else if (!W.paused) { /* frozen: only the camera and labels */ }
    aim(W.paused ? 0 : dt);
    if (W._shake && !W.paused) { camera.position.x += (Math.random() - 0.5) * W._shake; camera.position.y += (Math.random() - 0.5) * W._shake * 0.6; W._shake = Math.max(0, W._shake - dt * 1.5); }
    renderer.render(scene, camera); labels.update(); keepIn();
    if (W.onFrame && !W.paused) W.onFrame(dt);
  }
  requestAnimationFrame(frame);
  return W;
}
