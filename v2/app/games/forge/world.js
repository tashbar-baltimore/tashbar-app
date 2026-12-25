/* v2/app/games/forge/world.js: WORDSMITH'S FORGE, the smith's courtyard (seat ADV-FORGE, 2026-12-25).
   A village in the hills: a cobbled courtyard with the forge at its back (the hearth, the anvil, three racks of word parts: front parts
   on the left, base words at the back, endings on the right), houses round it where the villagers wait, a stream to the east.
   Each chapter repairs one thing in the village, piece by piece, with the words he forges: the bridge over the stream (planks),
   the mill wheel (paddles), the village gate (stones), the road lamps (lanterns).
   Library art only (RULES 17): models art/models/*.glb (the forge pieces are made in code by tools/game-art/models.js), textures
   art/pics/game-tex-*.webp, the sky art/pics/game-race-pano-meadow.webp. Code adds only light, glow and movement. */
import GFX from '../../stage/gfx-kit.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
const THREE = GFX.THREE, { clamp, lerp } = GFX;

export const ANVIL = { x: 0, z: -4 }, HEARTH = { x: 2.6, z: -10 };
export const RACKS = { pre: { x: -7.5, z: -4, ry: Math.PI / 2, name: 'Front parts' }, base: { x: -3.2, z: -10.4, ry: 0, name: 'Base words' }, suf: { x: 7.5, z: -4, ry: -Math.PI / 2, name: 'Endings' } };
export const FOLK = [   /* where the villagers wait (the spot he walks to), by their houses */
  { x: -13, z: 7, name: 'Reb Shimon', man: true }, { x: 13, z: 7, name: 'Moshe', man: false }, { x: -8, z: 15, name: 'Reb Aharon', man: true },
  { x: 8, z: 15, name: 'Dovid', man: false }, { x: -15, z: -7, name: 'Reb Ezra', man: true }, { x: 15, z: -7, name: 'Reb Yaakov', man: true }];
export const MACHINE = {   /* where each chapter's thing is fixed (the spot he walks to, and where the pieces go) */
  bridge: { x: 21, z: 3.5, name: 'The bridge' }, wheel: { x: 21, z: -14, name: 'The mill wheel' }, arch: { x: 0, z: 26, name: 'The village gate' }, lamps: { x: -3, z: 24, name: 'The road lamps' } };
export const START = { x: 0, z: 4, h: Math.PI };
export const BOUND = 30;
const STREAM_X = 27;

export async function makeWorld(o) {
  const renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(52, 1, 0.2, 700);
  const Q = GFX.quality(renderer, { key: 'forge' });
  const texL = new THREE.TextureLoader();
  const tex = (u, r) => { const t = texL.load(u); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); if (r) t.repeat.set(r, r); return t; };

  /* ---------- sky and light: morning, noon, golden afternoon, evening (the lamps chapter) ---------- */
  const skyT = tex('/pics/game-race-pano-meadow.webp'); skyT.wrapS = THREE.MirroredRepeatWrapping; skyT.repeat.set(3, 1);
  const skyM = new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false });
  const sky = new THREE.Mesh(new THREE.CylinderGeometry(480, 480, 360, 40, 1, true), skyM); sky.position.y = 120; sky.renderOrder = -2; scene.add(sky);
  const MOOD = [
    { bg: 0xc4d8ea, fog: 0xbfd0b6, hs: 0xffffff, hg: 0x6b8a4a, sun: 0xfff2dc, sp: 2.0, tint: 0xffffff },
    { bg: 0xbcd4ec, fog: 0xc0d2c0, hs: 0xffffff, hg: 0x6f8f4c, sun: 0xffffff, sp: 2.3, tint: 0xffffff },
    { bg: 0xe6cfae, fog: 0xd8c2a0, hs: 0xfff0d8, hg: 0x6d7a44, sun: 0xffc98a, sp: 1.9, tint: 0xffe2bc },
    { bg: 0x4a4f72, fog: 0x4f5470, hs: 0x9aa4c8, hg: 0x3a4030, sun: 0xffa36a, sp: 0.55, tint: 0x8088b0 }];
  scene.background = new THREE.Color(MOOD[0].bg); scene.fog = new THREE.Fog(MOOD[0].fog, 70, 380);
  const hemi = new THREE.HemisphereLight(MOOD[0].hs, MOOD[0].hg, 1.05); scene.add(hemi);
  const sun = new THREE.DirectionalLight(MOOD[0].sun, MOOD[0].sp); sun.position.set(30, 50, 24); scene.add(sun, sun.target);
  Q.shadowLight(sun, 45);
  let mood = 0, moodK = 0; const cA = new THREE.Color(), cB = new THREE.Color();
  function applyMood(k) { const a = MOOD[Math.floor(k)], b = MOOD[Math.min(MOOD.length - 1, Math.floor(k) + 1)], t = k - Math.floor(k), mix = (x, y) => cA.set(x).lerp(cB.set(y), t).getHex();
    scene.background.set(mix(a.bg, b.bg)); scene.fog.color.set(mix(a.fog, b.fog)); hemi.color.set(mix(a.hs, b.hs)); hemi.groundColor.set(mix(a.hg, b.hg));
    sun.color.set(mix(a.sun, b.sun)); sun.intensity = lerp(a.sp, b.sp, t); skyM.color.set(mix(a.tint, b.tint)); }

  /* ---------- the land ---------- */
  const meadow = tex('/pics/game-tex-meadow.webp', 90), cobble = tex('/pics/game-tex-cobble.webp'), water = tex('/pics/game-tex-water.webp');
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.MeshStandardMaterial({ map: meadow, roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const flat = (x, z, w, d, t, rep, y = 0.02) => { const tt = t.clone(); tt.needsUpdate = true; tt.repeat.set(w / rep, d / rep);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tt, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; scene.add(m); return m; };
  flat(0, 2, 36, 30, cobble, 4);            /* the courtyard */
  flat(0, 26, 6, 20, cobble, 4);            /* the road south, through the gate */
  flat(19, 3.5, 8, 4.5, cobble, 4);         /* the lane to the bridge */
  flat(19, -14, 8, 4, cobble, 4);           /* the lane to the mill */
  water.repeat.set(2, 30);
  const streamM = new THREE.MeshStandardMaterial({ map: water, color: 0x9fc8de, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.93 });
  const stream = new THREE.Mesh(new THREE.PlaneGeometry(9, 300), streamM); stream.rotation.x = -Math.PI / 2; stream.position.set(STREAM_X, 0.05, 0); scene.add(stream);

  /* ---------- models ---------- */
  const gl = new GLTFLoader(), M = {};
  const NAMES = ['game-house-2', 'game-shul-2', 'game-pine-2', 'game-rock-2', 'game-fern-2', 'game-guide', 'game-boy', 'game-lantern-2', 'game-stone-2', 'game-plank-2', 'game-board-2',
    'game-shed-2', 'game-anvil-2', 'game-hearth-2', 'game-rack-2', 'game-bar-2', 'game-chisel-2', 'game-wheel-2'];
  /* (named for v2/build.js: /models/game-house-2.glb /models/game-shul-2.glb /models/game-pine-2.glb /models/game-rock-2.glb /models/game-fern-2.glb /models/game-guide.glb
     /models/game-boy.glb /models/game-lantern-2.glb /models/game-stone-2.glb /models/game-plank-2.glb /models/game-board-2.glb /models/game-shed-2.glb /models/game-anvil-2.glb
     /models/game-hearth-2.glb /models/game-rack-2.glb /models/game-bar-2.glb /models/game-chisel-2.glb /models/game-wheel-2.glb;
     the paintings the forge models wear, by uri: /pics/game-tex-leather.webp /pics/game-tex-bark.webp /pics/game-tex-dressed-stone.webp /pics/game-tex-planks.webp /pics/game-tex-plaster.webp) */
  const load = (n) => new Promise((ok) => gl.load('/models/' + n + '.glb', (g) => ok(g.scene), undefined, () => ok(null)));
  (await Promise.all(NAMES.map(load))).forEach((m, i) => { M[NAMES[i]] = m || new THREE.Group(); M[NAMES[i]].traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } }); });
  const put = (n, x, z, ry = 0, s = 1, y = 0, parent = scene) => { const m = M[n].clone(true); m.position.set(x, y, z); m.rotation.y = ry; if (typeof s === 'number') m.scale.setScalar(s); else m.scale.set(s[0], s[1], s[2]); parent.add(m); return m; };
  const solids = [];   /* circles he bumps into: { x, z, r } */

  /* the forge: a back wall and two short side walls from the shed kit, the hearth, the anvil, the racks */
  const shed = M['game-shed-2'], piece = (n) => { const p = shed.getObjectByName(n); return p ? p.clone(true) : new THREE.Group(); };
  [[0, -13, 0, 16], [-8, -9.5, Math.PI / 2, 7], [8, -9.5, Math.PI / 2, 7]].forEach(([x, z, ry, len]) => { const w = piece('wall'); w.position.set(x, 0, z); w.rotation.y = ry; w.scale.set(len, 3.6, 1.4); scene.add(w);
    const b = piece('beam'); b.position.set(x, 3.6, z); b.rotation.y = ry; b.scale.set(len + 0.3, 1.6, 1.6); scene.add(b); });
  for (let z = -12.6; z <= -6; z += 0.9) solids.push({ x: -8, z, r: 0.35 }, { x: 8, z, r: 0.35 });   /* the side walls */
  const hearth = put('game-hearth-2', HEARTH.x, HEARTH.z, 0, 1.1); solids.push({ x: HEARTH.x, z: HEARTH.z, r: 1.7 }, { x: HEARTH.x - 2.1, z: HEARTH.z, r: 0.6 });
  const coals = hearth.getObjectByName('coals'); const coalM = []; if (coals) coals.traverse((c) => { if (c.isMesh) { c.material = c.material.clone(); c.material.emissive = new THREE.Color(0xff5a1a); c.material.emissiveIntensity = 0.8; coalM.push(c.material); } });
  const fire = new THREE.PointLight(0xff8a3a, 3.2, 14, 1.6); fire.position.set(HEARTH.x, 2.2, HEARTH.z + 1); scene.add(fire);
  const anvil = put('game-anvil-2', ANVIL.x, ANVIL.z, 0, 1.25); solids.push({ x: ANVIL.x, z: ANVIL.z, r: 0.85 });
  const ANVIL_TOP = 0.95 * 1.25;
  const racks = {};
  for (const k in RACKS) { const r = RACKS[k]; const m = put('game-rack-2', r.x, r.z, r.ry, 1.2); solids.push({ x: r.x, z: r.z, r: 0.9 });
    const g = new THREE.Group(); g.position.set(r.x, 0, r.z); g.rotation.y = r.ry; g.scale.setScalar(1.2); scene.add(g); racks[k] = { m, g, bars: [] }; }
  /* the smith (Reb Yona) stands by the hearth; he shows each kind of job once */
  const smith = put('game-guide', HEARTH.x - 3.4, HEARTH.z + 3, 0.5, 1.2);

  /* the houses round the courtyard and the shul up the hill */
  [[-17, 14, Math.PI / 2], [17, 14, -Math.PI / 2], [-12, 22, 0.2], [12, 22, -0.2], [-21, -2, Math.PI / 2], [21, -2, -Math.PI / 2], [-14, -18, 0.1], [12, -20, 0], [34, -14, -Math.PI / 2]].forEach(([x, z, ry]) => {
    put('game-house-2', x - Math.sign(x) * 2.6, z, ry, 1.5); solids.push({ x: x - Math.sign(x) * 2.6, z, r: 4.2 }); });
  put('game-shul-2', -30, 6, Math.PI / 2, 1.6);
  const folk = FOLK.map((f, i) => { const m = put(f.man ? 'game-guide' : 'game-boy', f.x, f.z - 0.2, Math.atan2(-f.x, 2 - f.z), f.man ? 1.2 : 1.15); solids.push({ x: f.x, z: f.z - 0.2, r: 0.55 }); return m; });

  /* pines and rocks round the village, ferns by the walls (instanced) */
  const rand = (() => { let s = 23; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
  const keepOut = [[0, 2, 20], [0, 26, 5], [21, 3.5, 6], [21, -14, 6], [-30, 6, 9]];
  const free = (x, z, r) => solids.every((s) => Math.hypot(s.x - x, s.z - z) > s.r + r) && keepOut.every(([a, b, d]) => Math.hypot(a - x, b - z) > d + r) && Math.abs(x - STREAM_X) > 6 && !(Math.abs(x) < 4 && z > 10);
  const pines = GFX.propsFromModel(scene, M['game-pine-2'], 80, Q), rocks = GFX.propsFromModel(scene, M['game-rock-2'], 24, Q), ferns = GFX.propsFromModel(scene, M['game-fern-2'], 50, Q);
  let np = 0, nr = 0, nf = 0;
  for (let t = 0; t < 3000 && np < 80; t++) { const a = rand() * 6.283, d = 26 + rand() * 50, x = Math.cos(a) * d, z = Math.sin(a) * d; if (!free(x, z, 3)) continue; pines.place(np++, x, 0, z, rand() * 6, 1.4 + rand() * 1.2); }
  for (let t = 0; t < 900 && nr < 24; t++) { const x = (rand() - 0.5) * 90, z = (rand() - 0.5) * 90; if (Math.hypot(x, z - 2) < 22 || !free(x, z, 2)) continue; rocks.place(nr++, x, 0, z, rand() * 6, 0.8 + rand()); }
  for (let t = 0; t < 900 && nf < 50; t++) { const x = (rand() - 0.5) * 70, z = (rand() - 0.5) * 70; if (Math.hypot(x, z - 2) < 18.5 || !free(x, z, 0.5)) continue; ferns.place(nf++, x, 0, z, rand() * 6, 1 + rand() * 0.8); }

  /* ---------- him: the boy, with what he carries ---------- */
  const boy = put('game-boy', START.x, START.z, START.h, 1.15);
  const hands = new THREE.Group(); hands.position.set(0, 1.0, 0.42); boy.add(hands);
  const arms = []; boy.traverse((c) => { if (/arm/i.test(c.name)) arms.push(c); });

  /* ---------- the machines (one per chapter); each has six places for the pieces he forges ---------- */
  const mach = {};
  /* the bridge: stone ends on both banks, six planks across */
  { const g = new THREE.Group(); g.position.set(STREAM_X, 0, MACHINE.bridge.z); scene.add(g);
    [-6.2, 6.2].forEach((x) => { for (let k = 0; k < 2; k++) put('game-stone-2', x, -1 + k * 2, 0, [1.6, 1.4, 1.6], 0, g); });
    const spots = Array.from({ length: 6 }, (_, k) => ({ x: -4.5 + k * 1.8, z: 0 }));
    mach.bridge = { g, spots, add(k) { const p = put('game-plank-2', spots[k].x, spots[k].z, Math.PI / 2, [2.8, 2.4, 5.0], 0.3, g); return p; }, wake: null }; }
  /* the mill wheel by the mill, turning about its axle once all six paddles are on */
  { const g = new THREE.Group(); g.position.set(STREAM_X - 2.6, 0, MACHINE.wheel.z); scene.add(g);
    const w = put('game-wheel-2', 0, 0, 0, 1.0, 0, g); const hub = w.getObjectByName('wheel') || w;
    const spots = Array.from({ length: 6 }, (_, k) => ({ a: k / 6 * Math.PI * 2 }));
    mach.wheel = { g, hub, spots, add(k) { const p = M['game-board-2'].clone(true); const a = spots[k].a; p.scale.set(0.72, 1, 1.6); p.rotation.x = -a; p.position.set(0, Math.sin(a) * 2.1, Math.cos(a) * 2.1); hub.add(p); return p; }, spin: 0 }; }
  /* the village gate: two stone piers, three stones each, and a beam over the top */
  { const g = new THREE.Group(); g.position.set(MACHINE.arch.x, 0, MACHINE.arch.z + 2); scene.add(g);
    const spots = [[-3.4, 0], [3.4, 0], [-3.4, 1], [3.4, 1], [-3.4, 2], [3.4, 2]];
    mach.arch = { g, spots, add(k) { const [x, l] = spots[k]; const p = put('game-stone-2', x, 0, (l % 2) * 0.3, [1.8, 2.4, 1.6], l * 0.84, g); return p; },
      beam: null, wake() { if (!this.beam) this.beam = put('game-plank-2', 0, 0, 0, [6.4, 3, 3], 2.6, g); } }; }
  /* the road lamps: six posts along the road south; each forged lamp is hung and lit */
  { const g = new THREE.Group(); scene.add(g); const spots = Array.from({ length: 6 }, (_, k) => ({ x: k % 2 ? 3.6 : -3.6, z: 10 + k * 3.2 }));
    const glowT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 2, 32, 32, 32);
      r.addColorStop(0, 'rgba(255,220,140,1)'); r.addColorStop(0.4, 'rgba(255,190,90,.45)'); r.addColorStop(1, 'rgba(255,170,60,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();   /* a soft glow (light, not a thing) */
    mach.lamps = { g, spots, add(k) { const p = put('game-lantern-2', spots[k].x, spots[k].z, 0, 1.5, 0, g);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.setScalar(2.6); s.position.set(spots[k].x, 2.2, spots[k].z); g.add(s); return p; } }; }
  const pieces = { bridge: [], wheel: [], arch: [], lamps: [] };
  function machineReset() { for (const k in pieces) { pieces[k].forEach((p) => p.parent && p.parent.remove(p)); pieces[k] = []; }
    mach.lamps.g.children.slice().forEach((c) => { if (c.isSprite) mach.lamps.g.remove(c); }); if (mach.arch.beam) { mach.arch.g.remove(mach.arch.beam); mach.arch.beam = null; } mach.wheel.spin = 0; }
  function machineAdd(kind) { const k = pieces[kind].length; if (k >= 6) return null; const p = mach[kind].add(k); pieces[kind].push(p); return p; }

  /* glow rings: where a villager waits with an order, where the machine is */
  const ringM = new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: 0.55, depthWrite: false, fog: false });
  const ring = (x, z, r = 1.5) => { const m = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.45, 40), ringM); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.06, z); m.visible = false; scene.add(m); return m; };
  const folkRings = FOLK.map((f) => ring(f.x, f.z + 1.3)), machRings = {}; for (const k in MACHINE) machRings[k] = ring(MACHINE[k].x, MACHINE[k].z, 2);
  const anvilRing = ring(ANVIL.x, ANVIL.z + 1.8, 1.2);
  const rackRings = {}; for (const k in RACKS) { const r = RACKS[k]; rackRings[k] = ring(r.x + Math.sin(r.ry) * 1.8, r.z + Math.cos(r.ry) * 1.8, 1.1); }

  const fx = GFX.fx(scene, camera, Q);
  const W = {
    renderer, scene, camera, Q, M, fx, boy, hands, arms, smith, folk, solids, racks, mach, pieces, machineAdd, machineReset, folkRings, machRings, anvilRing, rackRings, put, ANVIL_TOP, anvil, fire,
    mood(k) { moodK = k; }, snapMood(k) { moodK = mood = k; applyMood(k); },
    resize() { const c = renderer.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); },
    tick(dt, t, noDraw) {
      mood = lerp(mood, moodK, clamp(dt * 1.2, 0, 1)); applyMood(mood);
      water.offset.y = (t * 0.08) % 1;
      const flick = GFX.calm() ? 0 : 0.25 * Math.sin(t * 13) + 0.15 * Math.sin(t * 7.3); fire.intensity = 3.2 + flick * 2; coalM.forEach((m) => { m.emissiveIntensity = 0.8 + flick; });
      ringM.opacity = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 3));
      if (mach.wheel.spin) mach.wheel.hub.rotation.x += dt * mach.wheel.spin;
      fx.tick(dt);
      if (!noDraw) renderer.render(scene, camera);
    }
  };
  addEventListener('resize', W.resize); W.resize();
  return W;
}
