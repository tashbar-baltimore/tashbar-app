/* v2/app/games/case/world.js: THE CASE FILES 2.0, Lanternford in 3D (three.js, 2.0's own copy in v2/app/lib).
   Dusk, two weeks before Pesach. A cobbled street between plaster, brick and tiled houses with lit windows; twenty lanterns down the street,
   dark until he cracks a document: each right answer lights the next one and he walks on to it with Reb Tzvi. At the end of the street stands
   the chapter's place (the market stalls, the post office, the Herald's print house, Town Hall with its clock tower, the print shop, the
   records house) and, in chapter 7, the river and the Lantern Bridge. No words in the world. The world never judges: the game tells it.
   Pictures named here (so v2/build.js copies them): /pics/game-tex-cobble.webp /pics/game-tex-plaster.webp /pics/game-tex-brick.webp
   /pics/game-tex-rooftile.webp /pics/game-tex-slate.webp /pics/game-tex-planks.webp /pics/game-tex-granite.webp /pics/game-tex-water.webp
   /pics/game-tex-sandstone.webp /pics/game-tex-brass.webp /pics/game-tex-meadow.webp /pics/game-sky-dusk-1.webp
   /pics/game-e4-reb-tzvi.webp /pics/game-e4-boys.webp /pics/game-e4-baker.webp /pics/game-e4-clerk.webp /pics/game-e4-reb-ephraim.webp
   /pics/game-e4-tzedakah-box.webp (GAME-E4-2: the painted people and the box, cut-outs that always face the camera)
   /models/game-lantern-2.glb /models/game-house-2.glb /models/game-shul-2.glb /models/game-pine-2.glb
   /models/game-boat-2.glb */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
import { fx as gfxFx, meter as gfxMeter } from '../../stage/gfx-kit.js';   /* G-CASE: the shared pooled sparks and fireworks (one draw call, Calm cuts them) */

function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }

export async function createTown(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  let pr = Math.min(window.devicePixelRatio || 1, 1.5); renderer.setPixelRatio(pr);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(48, 1, 0.1, 1200);
  const TL = new THREE.TextureLoader(), maxA = renderer.capabilities.getMaxAnisotropy();
  function tex(name, rx, ry) { const t = TL.load('/pics/game-tex-' + name + '.webp'); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, maxA); t.repeat.set(rx || 1, ry || rx || 1); return t; }
  const mat = (name, rx, ry, o) => new THREE.MeshStandardMaterial(Object.assign({ map: tex(name, rx, ry), roughness: 0.9, metalness: 0 }, o || {}));
  function box(w, h, d, m, cast) { const x = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); x.castShadow = cast !== false; x.receiveShadow = true; return x; }

  /* ---------- sky and light: dusk ---------- */
  const skyT = TL.load('/pics/game-sky-dusk-1.webp'); skyT.colorSpace = THREE.SRGBColorSpace;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false }));
  scene.add(sky);
  scene.fog = new THREE.Fog(0x3b3556, 40, 190);
  const hemi = new THREE.HemisphereLight(0x8d90c8, 0x4a3828, 1.25); scene.add(hemi);
  const moon = new THREE.DirectionalLight(0xffc89a, 1.25); moon.position.set(-20, 26, -40); moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024); Object.assign(moon.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 }); moon.shadow.bias = -0.0006; scene.add(moon); scene.add(moon.target);

  /* ---------- the street: runs from z = 8 toward -z ---------- */
  const LEN = 96, STEP = 4.2;          /* lantern k stands at z = -k * STEP */
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 260), mat('meadow', 50)); ground.rotation.x = -Math.PI / 2; ground.position.set(0, -0.02, -60); ground.receiveShadow = true; scene.add(ground);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(7, LEN + 20), mat('cobble', 3, 40)); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, -LEN / 2 + 8); road.receiveShadow = true; scene.add(road);
  const walkM = mat('granite', 1, 40);
  [-1, 1].forEach(s => { const w = box(2.2, 0.16, LEN + 20, walkM, false); w.position.set(s * 4.6, 0.08, -LEN / 2 + 8); scene.add(w); });

  /* houses on both sides: boxes with plaster or brick, tiled or slate roofs, lit windows (shown only if the painted house below fails to load) */
  const walls = [mat('plaster', 2, 1.4), mat('brick', 2, 1.5), mat('plaster', 2, 1.4, { color: 0xf0d9b8 }), mat('sandstone', 2, 1.4)];
  const roofs = [mat('rooftile', 3, 2), mat('slate', 3, 2)];
  const winOn = new THREE.MeshStandardMaterial({ color: 0xffd58a, emissive: 0xffb54a, emissiveIntensity: 1.3, roughness: 0.6 });
  const doorM = mat('planks', 1, 2), frameM = new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 0.8 });
  const rr = rnd(7), houses = new THREE.Group(); scene.add(houses);
  function roof(w, d, m) { const g = new THREE.Group(), h = w * 0.42; const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 0.3, 0); sh.lineTo(0, h); sh.lineTo(w / 2 + 0.3, 0); sh.lineTo(-w / 2 - 0.3, 0);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: d + 0.6, bevelEnabled: false }); geo.translate(0, 0, -(d + 0.6) / 2); const r = new THREE.Mesh(geo, m); r.castShadow = true; g.add(r); return g; }
  /* the painted house fronts (GAME-E4-3, from J5, REV1 graphics): about half the houses wear one, square so it never stretches;
     the painting glows a little so its lit windows read at dusk */
  /* /pics/game-e4-housefront-1.webp /pics/game-e4-housefront-2.webp /pics/game-e4-housefront-3.webp (named in full for the build) */
  const fronts = [1, 2, 3].map(n => { const t = TL.load('/pics/game-e4-housefront-' + n + '.webp'); t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.28, roughness: 0.85, metalness: 0 }); });
  const signT = TL.load('/pics/game-e4-sign-bakery.webp'); signT.colorSpace = THREE.SRGBColorSpace;
  const signM = new THREE.MeshStandardMaterial({ map: signT, emissiveMap: signT, emissive: 0xffffff, emissiveIntensity: 0.3, side: THREE.DoubleSide, transparent: true, alphaTest: 0.05 });
  function house(x, z, side, w, h, d) {
    const painted = rr() < 0.5; if (painted) h = w;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; g.userData = { w, h, d }; houses.add(g);
    const wm = walls[Math.floor(rr() * walls.length)], body = box(w, h, d, wm); body.position.y = h / 2; g.add(body);
    const rf = roof(w, d, roofs[Math.floor(rr() * roofs.length)]); rf.position.y = h; g.add(rf);
    const ch = box(0.5, 1.4, 0.5, walls[1]); ch.position.set(w * 0.25, h + w * 0.3, -d * 0.2); g.add(ch);
    if (painted) { g.userData.painted = true; const fi = rr() < 0.18 ? 2 : rr() < 0.5 ? 0 : 1, f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fronts[fi]); f.position.set(0, h / 2, d / 2 + 0.03); f.receiveShadow = true; g.add(f);
      /* the bakery front gets its hanging loaf sign, out from the wall so it faces down the street (/pics/game-e4-sign-bakery.webp) */
      if (fi === 2) { const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), signM); sg.rotation.y = Math.PI / 2; sg.position.set(w * 0.42, h * 0.72, d / 2 + 0.7); g.add(sg); }
      return g; }
    const door = box(1.0, 1.9, 0.12, doorM); door.position.set(-w * 0.22, 0.95, d / 2 + 0.05); g.add(door);
    for (let fl = 0; fl < Math.floor(h / 2.6); fl++) for (let k = 0; k < 2; k++) {
      if (fl === 0 && k === 0) continue;
      const lit = rr() < 0.75, wn = box(0.8, 1.0, 0.08, lit ? winOn : frameM, false); wn.position.set((k ? 1 : -1) * w * 0.24, 1.5 + fl * 2.5, d / 2 + 0.05); g.add(wn);
      const sill = box(1.0, 0.1, 0.18, frameM, false); sill.position.set(wn.position.x, wn.position.y - 0.56, d / 2 + 0.08); g.add(sill);
    }
    return g;
  }
  for (const side of [-1, 1]) { let z = 6; while (z > -LEN + 6) { const w = 4.2 + rr() * 2.2, h = 4.4 + rr() * 3.2, d = 5 + rr() * 2; house(side * (6.2 + d / 2), z - w / 2, side, w, h, d); z -= w + 0.25 + rr() * 0.6; } }

  /* ---------- the shared models ---------- */
  const gl = new GLTFLoader(), load = u => new Promise(res => gl.load(u, g => res(g.scene), undefined, () => res(null)));
  const [lanS, shulS, pineS, boatS, house2S] = await Promise.all(['/models/game-lantern-2.glb', '/models/game-shul-2.glb', '/models/game-pine-2.glb', '/models/game-boat-2.glb', '/models/game-house-2.glb'].map(load));
  function place(src, x, y, z, s, ry, parent) { if (!src) return null; const o = src.clone(true); o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.y = ry || 0; o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); (parent || scene).add(o); return o; }
  /* the painted people (GAME-E4-2): a flat cut-out that turns to face the camera, a soft shadow at its feet (no 3D stand-in men, art bible rule 7) */
  const faces = [], shadowT = (function () { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 31); g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  function cut(name, h, aspect, x, y, z, parent) { const t = TL.load(name.charAt(0) === '/' ? name : '/pics/game-e4-' + name + '.webp');   /* a full path: a library picture (RULES 17) */ t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxA;
    const g = new THREE.Group(), w = h * aspect, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: 0xece2d2, transparent: true, alphaTest: 0.1 }));
    m.geometry.translate(0, h / 2, 0); g.add(m);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, w * 0.35), new THREE.MeshBasicMaterial({ map: shadowT, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.02; g.add(sh);
    g.position.set(x, y, z); (parent || scene).add(g); faces.push(g); g.userData.fig = m; g.userData.sh = sh; return g; }
  const parts = o => { const p = {}; if (o) o.traverse(m => { if (m.name) p[m.name] = m; }); return p; };

  /* ---------- twenty lanterns: dark until he finds a clue ---------- */
  const N = 20, lanterns = [];
  const glowT = (function () { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 31); g.addColorStop(0, 'rgba(255,230,160,1)'); g.addColorStop(0.35, 'rgba(255,190,90,.55)'); g.addColorStop(1, 'rgba(255,160,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const postM = mat('planks', 1, 3), brassM = mat('brass', 1, 1, { metalness: 0.6, roughness: 0.4 });
  for (let k = 0; k < N; k++) {
    const side = k % 2 ? 1 : -1, x = side * 3.9, z = -k * STEP - 2;
    let o = place(lanS, x, 0, z, 1.5, side < 0 ? 0 : Math.PI), headY = 3.2;
    if (!o) { o = new THREE.Group(); o.position.set(x, 0, z); const p = box(0.14, 3, 0.14, postM); p.position.y = 1.5; o.add(p); const hd = box(0.45, 0.55, 0.45, brassM); hd.position.y = 3.2; o.add(hd); scene.add(o); }
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), new THREE.MeshStandardMaterial({ color: 0x4a4030, emissive: 0xffb347, emissiveIntensity: 0 }));
    core.position.set(x, headY, z); scene.add(core);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); halo.scale.set(2.6, 2.6, 1); halo.position.copy(core.position); scene.add(halo);
    if (o) o.traverse(m => { if (m.isMesh && m.material && m.material.emissive) { m.material = m.material.clone(); m.material.emissiveIntensity = 0; m.userData.glow = true; } });
    lanterns.push({ o, core, halo, x, z, on: 0, want: 0, flick: 0 });
  }
  /* a few real lights ride with the newest lit lanterns (twenty point lights would be too slow) */
  const LIGHTS = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight(0xffb45a, 0, 11, 1.6); scene.add(l); return l; });

  /* ---------- the chapter's place at the end of the street ---------- */
  const endZ = -N * STEP - 10, placeG = new THREE.Group(); placeG.position.set(0, 0, endZ); scene.add(placeG);
  const sandM = mat('sandstone', 3, 2), slateM = roofs[1], tileM = roofs[0], plasterM = walls[0], brickM = walls[1], plankM = mat('planks', 2, 1);
  /* GAME-E4-4 (G-CASE 2026-12-22): each hall wears its painted front (3:2), so the box is as tall as the painting is (h = w / 1.5) and the
     code door and windows are not drawn (RULES 17). /pics/game-e4-front-post.webp /pics/game-e4-front-herald.webp
     /pics/game-e4-front-townhall.webp /pics/game-e4-front-print.webp (named in full for the build) */
  function hall(w, h, d, wm, rm, front) { if (front) h = w / 1.5;
    const g = new THREE.Group(); const b = box(w, h, d, wm); b.position.y = h / 2; g.add(b); const r = roof(w, d, rm); r.rotation.y = Math.PI / 2; r.position.y = h; r.scale.set(d / w, 1, w / d); g.add(r);
    if (front) { const t = TL.load('/pics/game-e4-front-' + front + '.webp'); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxA;
      const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.32, roughness: 0.9 }));
      f.position.set(0, h / 2, d / 2 + 0.07); f.receiveShadow = true; g.add(f); return g; }
    const dr = box(1.6, 2.6, 0.15, doorM); dr.position.set(0, 1.3, d / 2 + 0.06); g.add(dr);
    for (let k = -1; k <= 1; k += 2) for (let f = 0; f < 2; f++) { const wn = box(1, 1.3, 0.1, winOn, false); wn.position.set(k * w * 0.3, 2 + f * 2.6, d / 2 + 0.06); if (wn.position.y < h - 0.8) g.add(wn); } return g; }
  function stall(x, z, col) { const g = new THREE.Group(); g.position.set(x, 0, z); const top = box(2.4, 0.12, 1.2, plankM); top.position.y = 1; g.add(top);
    [[-1.1, -0.5], [-1.1, 0.5], [1.1, -0.5], [1.1, 0.5]].forEach(p => { const l = box(0.1, 2.4, 0.1, plankM); l.position.set(p[0], 1.2, p[1]); g.add(l); });
    const c = document.createElement('canvas'); c.width = 256; c.height = 32; const cx = c.getContext('2d'); for (let i = 0; i < 8; i++) { cx.fillStyle = i % 2 ? '#f4ead2' : col; cx.fillRect(i * 32, 0, 32, 32); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const aw = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.5), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide })); aw.position.set(0, 2.4, 0.2); aw.rotation.x = -1.15; g.add(aw);
    const crateM = mat('planks', 1, 1); for (let i = 0; i < 3; i++) { const cr = box(0.5, 0.4, 0.5, crateM); cr.position.set(-0.7 + i * 0.7, 1.26, 0); g.add(cr); } return g; }
  /* the Lantern Bridge over the river (chapter 7) */
  const river = new THREE.Group(); river.position.set(0, 0, endZ + 2); scene.add(river);
  const waterT = tex('water', 12, 3), water = new THREE.Mesh(new THREE.PlaneGeometry(200, 16), new THREE.MeshStandardMaterial({ map: waterT, color: 0x5a6fa0, roughness: 0.25, metalness: 0.2 }));
  water.rotation.x = -Math.PI / 2; water.position.set(0, -0.6, -6); river.add(water);
  const bridge = new THREE.Group(); river.add(bridge);
  { const arch = new THREE.Mesh(new THREE.TorusGeometry(8, 0.9, 10, 40, Math.PI), sandM); arch.rotation.y = Math.PI / 2; arch.scale.set(1, 0.26, 1); arch.position.set(0, -2.3, -6);   /* its top stays under the deck (CASE-ART review: an orange hump) */ arch.castShadow = true; bridge.add(arch);
    const deck = box(5, 0.4, 17, mat('cobble', 2, 6)); deck.position.set(0, 0.9, -6); bridge.add(deck);
    [-1, 1].forEach(s => { const rail = box(0.3, 0.8, 17, sandM); rail.position.set(s * 2.6, 1.5, -6); bridge.add(rail); }); }
  const bridgeLamps = [];
  for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, z = -1 - Math.floor(i / 2) * 5; const c = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshStandardMaterial({ color: 0x4a4030, emissive: 0xffb347, emissiveIntensity: 0 })); c.position.set(s * 2.6, 2.7, z); river.add(c);
    const p = box(0.12, 1.2, 0.12, brassM); p.position.set(s * 2.6, 2.1, z); river.add(p); bridgeLamps.push(c); }
  const boat = place(boatS, -9, -0.6, -4, 1.2, 0.6, river);
  /* chapter 7: Reb Ephraim waits on the bridge; the missing box shows when the last lantern is lit */
  cut('reb-ephraim', 2.05, 733 / 1100, 1.75, 1.1, -1.4, river); const tbox = cut('tzedakah-box', 0.8, 1, 0.8, 1.1, -0.9, river); tbox.visible = false;
  const boxGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 })); boxGlow.scale.set(2.2, 2.2, 1); boxGlow.position.y = 0.45; tbox.add(boxGlow);   /* the found box glows, so it reads from the end view (CASE-ART3 note) */
  /* the post office and the newspaper office wear their painted shop signs (GAME-E4-3, J5's last unused pictures); these halls face
     the boy at the street's end, so the sign hangs flat on the front above the door (a sign out from the wall would be edge-on)
     /pics/game-e4-sign-post.webp /pics/game-e4-sign-herald.webp (named in full for the build) */
  function frontSign(name, d, z0, y) { const t = TL.load('/pics/game-e4-sign-' + name + '.webp'); t.colorSpace = THREE.SRGBColorSpace;
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.3, transparent: true, alphaTest: 0.05 }));
    sg.position.set(0, y || 3.75, z0 + d / 2 + 0.14); placeG.add(sg); }
  /* soft edges for a painted backdrop: white in the middle, fading to clear at every edge (so it melts into the dusk sky, never a billboard) */
  function feather() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), d = x.createImageData(128, 128);
    for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const e = Math.min(i, 127 - i, j, 127 - j) / 128, k = Math.min(1, e / 0.22), v = Math.round(255 * k * k * (3 - 2 * k)), o = (j * 128 + i) * 4; d.data[o] = d.data[o + 1] = d.data[o + 2] = v; d.data[o + 3] = 255; }
    x.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); return t; }
  const PLACES = {
    c1: () => { [[-3.6, 0], [0, -1.6], [3.6, 0]].forEach(s => cut('stall', 2.4, 1100 / 733, s[0], 0, s[1], placeG));   /* the painted market stall /pics/game-e4-stall.webp (GAME-E4-3; REV2 graphics), not code stripes */ cut('baker', 2.0, 733 / 1100, -4.6, 0, 0.2, placeG); },
    c2: () => { const h = hall(9, 5.5, 6, brickM, slateM, 'post'); h.position.z = -4; placeG.add(h); frontSign('post', 6, -4, 7.0);   /* the painted front has its own door and windows, so the sign rides on the roof's edge */ cut('/pics/kabc-pic-mailbox.webp', 1.5, 1, 3.2, 0, -0.4, placeG);   /* the post box: the library's painted mailbox, not a red box (RULES 17) */  cut('clerk', 2.0, 733 / 1100, -3.6, 0, 0.8, placeG); },
    c3: () => { const h = hall(10, 7.5, 7, plasterM, tileM, 'herald'); h.position.z = -4; placeG.add(h); frontSign('herald', 7, -4, 7.7); cut('press', 2.0, 1, -3.4, 0, 0, placeG);   /* the painted press /pics/game-e4-press.webp (GAME-E4-3), not a brass box */ },
    c4: () => { const h = hall(12, 7, 8, sandM, slateM, 'townhall'); h.position.z = -6; placeG.add(h); const tw = box(3, 17, 3, sandM); tw.position.set(0, 8.5, -6);   /* tall enough that the clock clears the hall's roof */ placeG.add(tw);
      /* the clock face: the library's painted clock (kabc-pic-clock-nohands, RULES 17); code turns its two hands */
      const ct = TL.load('/pics/kabc-pic-clock-nohands.webp'); ct.colorSpace = THREE.SRGBColorSpace;
      const face = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshStandardMaterial({ map: ct, transparent: true, alphaTest: 0.1, emissive: 0xffd88a, emissiveMap: ct, emissiveIntensity: 0.45 })); face.position.set(0, 14.6, -4.47); placeG.add(face);
      const handM = new THREE.MeshBasicMaterial({ color: 0x2a1a0a });
      [[0.07, 0.62], [0.05, 0.9]].forEach((d, k) => { const hg = new THREE.Group(), hm = new THREE.Mesh(new THREE.PlaneGeometry(d[0], d[1]), handM); hm.position.y = d[1] / 2 - 0.06; hg.add(hm); hg.position.set(0, 14.6, -4.44); hg.userData.clockHand = k ? 12 : 1; placeG.add(hg); });
      const cap = new THREE.Mesh(new THREE.ConeGeometry(2.3, 2.6, 4), slateM); cap.rotation.y = Math.PI / 4; cap.position.set(0, 18.3, -6); placeG.add(cap); },
    c5: () => { const h = hall(11, 6, 7, brickM, tileM, 'print'); h.position.z = -4; placeG.add(h); },   /* the paper stacks (plain code boxes) are gone: the painted shop window shows the press and the posters */
    c6: () => { if (shulS) place(shulS, 0, 0, -13, 2.2, 0, placeG); else { const h = hall(12, 6, 8, sandM, slateM); h.position.z = -13; placeG.add(h); } cut('reb-ephraim', 2.05, 733 / 1100, 2.6, 0, -2, placeG); },
    /* c7: the painted Lantern Bridge (GAME-E4-4 /pics/game-e4-bridge.webp) stands as the backdrop beyond the river, so the street ends on
       the bridge Reb Tzvi's town knows (REV4 MUST 1: the street end was only the code torus and deck) */
    c7: () => { const t = TL.load('/pics/game-e4-bridge.webp'); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxA;
      const bd = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: t, alphaMap: feather(), transparent: true, depthWrite: false, fog: false })); bd.position.set(0, 10, -44);   /* big enough that its edges sit behind the houses and its sky meets the dusk sky */ placeG.add(bd); }
  };
  let chapter = null;
  function setChapter(ch) {
    if (chapter === ch) return; chapter = ch;
    while (placeG.children.length) { const o = placeG.children[0], k = faces.indexOf(o); if (k >= 0) faces.splice(k, 1); placeG.remove(o); }
    (PLACES[ch] || PLACES.c1)();
    river.visible = ch === 'c7'; placeG.position.z = ch === 'c7' ? endZ - 18 : endZ;
  }
  /* pines behind the houses, and two by the river */
  const pr2 = rnd(19); for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1; place(pineS, s * (16 + pr2() * 14), 0, 4 - pr2() * 110, 2.4 + pr2() * 1.6, pr2() * 6); }
  if (house2S) { place(house2S, -14, 0, endZ - 22, 1.6, 0.4); place(house2S, 14, 0, endZ - 24, 1.6, -0.5); }
  /* the street's houses: the shared painted house (Look A: lit cross-barred windows, a plank door, a tile roof) in place of the code-drawn
     boxes (CASE-1-FIX review), sized to each lot and tinted four ways so the street is not one house over and over; the boxes stay if it fails to load */
  if (house2S) {
    const tints = [0xffffff, 0xf3d6b0, 0xe8c9c0, 0xd9dfe6].map(c => { const m = {}; return { c, m }; });
    houses.children.forEach((g, i) => { const u = g.userData; if (!u.w || u.painted) return; const t = tints[i % tints.length];
      g.children.forEach(c => { c.visible = false; });
      const o = house2S.clone(true); o.scale.set(u.w / 4, u.h / 4.7, u.d / 4);
      o.traverse(m => { if (!m.isMesh) return; m.castShadow = true; m.receiveShadow = true;
        if (m.material && /plaster/.test(m.material.name || '') && t.c !== 0xffffff) { const k = m.material.uuid; if (!t.m[k]) { t.m[k] = m.material.clone(); t.m[k].color.setHex(t.c); } m.material = t.m[k]; } });
      g.add(o); });
  }

  /* ---------- Reb Tzvi and the boy walk the street together ---------- */
  const guide = cut('reb-tzvi', 2.1, 733 / 1100, 1.3, 0, 3), boy = cut('boys', 1.7, 1, -0.6, 0, 3.4);
  const gP = parts(guide), bP = parts(boy);
  const walk = { z: 4, tz: 4, pace: 1, zoom: 1 };   /* zoom: he knew it fast, so they dash (ZOOM AND TRICKS, HoS 2026-12-18) */
  /* TRICKS (HoS 2026-12-18: "do flips and tricks ... so the repetition isn't so great"): moves of the painted cut-outs already in the street,
     at most 0.9 s, never the same twice in a row; every 4th quick right answer in a row is the big one. Nothing new is drawn (RULES 17). */
  const TRICKS = [{ n: 'Spin!', who: 'boy', spin: 1 }, { n: 'Hop!', who: 'boy', hop: 0.75 }, { n: 'Hat tip!', who: 'guide', bow: 1 }, { n: 'Twirl!', who: 'guide', spin: 1 }, { n: 'Wiggle!', who: 'boy', wig: 1 }];
  const tr = { k: -1, t0: 0, d: 0.9, big: false }; let lastTrick = -1, combo = 0, trickLog = [];   /* pace: his streak makes Reb Tzvi and the boys walk faster, then jog (GDIR change 5, Movement) */

  /* ---------- sparks: gold when a lantern lights ---------- */
  const SP = (function () { const n = 120, p = new Float32Array(n * 3), v = new Float32Array(n * 3), l = new Float32Array(n), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: glowT, size: 0.35, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); pts.frustumCulled = false; scene.add(pts); return { p, v, l, g, n, i: 0 }; })();
  /* ---------- smoke: grey, slow, when a miss puffs the next lantern out (RULES 15) ---------- */
  const SM = (function () { const n = 80, p = new Float32Array(n * 3), v = new Float32Array(n * 3), l = new Float32Array(n), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: glowT, size: 1.0, color: 0x8a8a92, transparent: true, opacity: 0.85, depthWrite: false })); pts.frustumCulled = false; scene.add(pts); return { p, v, l, g, n, i: 0 }; })();
  function puff(x, y, z) { for (let j = 0; j < 40; j++) { const i = SM.i++ % SM.n; SM.p[i * 3] = x + (Math.random() - 0.5) * 0.3; SM.p[i * 3 + 1] = y; SM.p[i * 3 + 2] = z + (Math.random() - 0.5) * 0.3; SM.v[i * 3] = (Math.random() - 0.5) * 0.9; SM.v[i * 3 + 1] = 0.6 + Math.random() * 0.9; SM.v[i * 3 + 2] = (Math.random() - 0.5) * 0.9; SM.l[i] = 1.2 + Math.random() * 0.8; } }
  function sparkle(x, y, z) { for (let j = 0; j < 40; j++) { const i = SP.i++ % SP.n; SP.p[i * 3] = x; SP.p[i * 3 + 1] = y; SP.p[i * 3 + 2] = z; SP.v[i * 3] = (Math.random() - 0.5) * 3; SP.v[i * 3 + 1] = Math.random() * 3.5; SP.v[i * 3 + 2] = (Math.random() - 0.5) * 3; SP.l[i] = 0.6 + Math.random() * 0.6; } }

  /* ---------- the camera ---------- */
  const cam = { pos: new THREE.Vector3(0, 3.2, 12), look: new THREE.Vector3(0, 2, -10), tp: new THREE.Vector3(0, 3.2, 12), tl: new THREE.Vector3(0, 2, -10) };
  let mode = 'title';
  function shot(kind) { mode = kind; }
  const AHEAD = 12.5;
  function aim() {
    const tall = camera.aspect < 0.8, z = walk.z;
    if (mode === 'title') { cam.tp.set(-2.2, 4.4, z + 9); cam.tl.set(0.6, 2.6, z - 14); }
    else if (mode === 'walk') { cam.tp.set(0.4, tall ? 3.6 : 2.7, z + (tall ? 7.5 : 5.2)); cam.tl.set(0, tall ? -0.6 : 2.1, z - 9);   /* tall screens: the people sit higher, clear of a two-line document (CASE-ART review) */ }
    if (mode === 'walk' && tr.big && tr.k >= 0) { const k = (performance.now() - tr.t0) / 1000 / tr.d;   /* CASE-ZOOM note: the camera swoops in on the Super sleuth trick so the move itself is seen, then eases back */
      if (k < 1) { const a = Math.sin(Math.PI * Math.min(1, k * 1.15)); cam.tp.z -= a * 9; cam.tp.y -= a * (tall ? 1.2 : 0.8); cam.tp.x += a * 1.4; cam.tl.y += a * (tall ? 1.6 : -0.4); cam.tl.z -= a * 3.5; } }
    else if (mode === 'end') { cam.tp.set(0, 5.5, endZ + 26); cam.tl.set(0, 3.5, endZ - 4); }
    else if (mode === 'map') { cam.tp.set(10, 22, z + 6); cam.tl.set(0, 0, z - 30); }
  }
  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = camera.aspect < 0.8 ? 64 : 48; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();

  let t = 0, last = performance.now(), slowT = 0, cheer = 0, talk = 0, sway = 0, lit = 0, shake = 0, slump = 0;
  let dark = 0, darkT = 0;   /* the big clue: the street darkens, the newest lantern burns brighter (GDIR change 4, Suspense) */
  const visitors = [];   /* a witness steps into the street beside the walkers, says his line, and goes (GDIR change 7, New) */
  /* G-CASE: on a wide screen the walkers' spot is behind the desk, so the witness steps out farther up the street and bigger (stands above the desk) */
  function visit(name, aspect, h) { if (!guide) return; const wide = camera.aspect >= 0.8, dz = wide ? 13 : 1.6, k = wide ? 1.9 : 1;
    const g = cut(name, (h || 2.0) * k, aspect || 733 / 1100, 5.2 * k, 0, walk.z - AHEAD - dz); visitors.push({ g, t: 0, dz, k }); }
  /* a case note: Reb Tzvi holds up a paper; it flutters up toward the boy's view and away (CASE-1-FIX2 review: the note happens in the town) */
  /* the painted pinned note (GAME-E4-3, /pics/game-e4-note.webp) in place of a plain cream square (J5 REV1); a false note is the same paper, red with shame */
  const noteT = TL.load('/pics/game-e4-note.webp'); noteT.colorSpace = THREE.SRGBColorSpace;
  const noteM = new THREE.MeshStandardMaterial({ map: noteT, emissiveMap: noteT, emissive: 0xffffff, emissiveIntensity: 0.35, side: THREE.DoubleSide, transparent: true, alphaTest: 0.05 }), flying = [];
  function note() { if (!guide) return; const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), noteM.clone()); m.position.set(guide.position.x + 0.35, 2.0, guide.position.z); scene.add(m); flying.push({ m, a: 0 }); talk = 2.2; cheer = 1.0; }
  /* a miss: the false note is torn from the boy's hand and blows away up the street, tumbling (RULES 15: the mistake is seen in the town) */
  const falseM = new THREE.MeshStandardMaterial({ map: noteT, color: 0xffc4b4, emissive: 0x7a2a1a, emissiveIntensity: 0.2, side: THREE.DoubleSide, transparent: true, alphaTest: 0.05 });
  /* it starts big, in front of the walkers (between them and the camera), so the eye catches it, then blows away past them (CASE-GDIR-1 review) */
  /* G-CASE (MONDAY 2026-12-22, suspense and movement): THE RUNAWAY NOTE. In the big clue a gust snatches the case note out of
     Reb Tzvi's hand and it tumbles down the street, just out of reach. Each right answer brings the walkers a dash closer; a miss is a
     funny gust that lifts it higher and further (nothing he has is lost); the last right answer catches it: it swoops up to his view,
     spins and bursts in sparks and fireworks. Never a timer: the note only moves when he answers. */
  const chaseM = noteM.clone(); chaseM.side = THREE.FrontSide;   /* REV4: the back showed as a red slab in a gust; the flutter never turns it past edge-on (below) */ const ch$ = { m: null, gap: 0, tgap: 0, gust: 0, catch: -1, steps: 0, caught: 0, gusts: 0 };
  function chase(on, force) { if (!on && !force && ch$.catch >= 0) return;   /* a run that ends lets the catch finish (it is the win) */
    if (ch$.m) { scene.remove(ch$.m); ch$.m = null; } ch$.catch = -1; if (!on) return;
    ch$.m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), chaseM); ch$.m.renderOrder = 4; scene.add(ch$.m); ch$.gap = ch$.tgap = 7; ch$.gust = 1.2; ch$.steps = 0; }
  function chaseTo(left) { if (!ch$.m || ch$.catch >= 0) return; ch$.steps++;
    if (left <= 0) { ch$.catch = 0; return; } ch$.tgap = Math.max(1.2, Math.min(ch$.tgap, 1.2 + left * 1.9)); }
  function gust() { if (!ch$.m || ch$.catch >= 0) return; ch$.tgap = Math.min(10, ch$.tgap + 2.6); ch$.gust = 1.6; ch$.gusts++; }
  function chaseTick(raw) { const m = ch$.m; if (!m) return;
    ch$.gap += (ch$.tgap - ch$.gap) * Math.min(1, raw * 2.4); ch$.gust = Math.max(0, ch$.gust - raw * 0.9);
    const tall = camera.aspect < 0.8, baseZ = walk.z + (tall ? -2.5 : -4.5), wob = calmNow() ? 0.3 : 1;
    if (ch$.catch >= 0) { ch$.catch += raw; const k = Math.min(1, ch$.catch / 0.9), e = 1 - Math.pow(1 - k, 3);   /* the catch: it swoops to his view and spins */
      m.position.set((1 - e) * m.position.x, (tall ? 3.6 : 2.85) + Math.sin(k * Math.PI) * 0.6, (baseZ - ch$.gap) * (1 - e) + (cam.pos.z - 8) * e);   /* caught a little way in front of him, never in his face */
      m.rotation.set(0, 0, (1 - e) * 0.4 + k * Math.PI * 4);   /* it spins in his view, face on */ m.scale.setScalar(1 + e * 0.15);
      if (k >= 1) { const at = m.position.clone(); at.z -= 2; FX.sparks(at, 18, 0xffe9a8); FX.fireworks(new THREE.Vector3(0, 3, walk.z - 22), 4); ch$.caught++; chase(false, true); }
      return; }
    const g = ch$.gust;
    m.position.set(0.4 + Math.sin(t * 1.3) * 1.4 * wob + Math.sin(t * 7) * g * 0.6, (tall ? 3.3 : 3.35) + Math.sin(t * 2.4) * 0.3 * wob + g * 1.4, baseZ - ch$.gap - g * 0.8);
    m.rotation.set(Math.sin(t * 3.1) * 0.6 * wob + Math.sin(t * 9) * g * 0.5, Math.sin(t * 1.7) * 0.8, Math.sin(t * 4.3) * 0.45 * wob + Math.sin(t * 6) * g * 0.9);
    if (g > 0.6 && Math.random() < 0.3) FX.dust(m.position, 2, 0xfff1c8); }
  function calmNow() { return /[?&]calm=1(&|$)/.test(location.search) || document.documentElement.classList.contains('gk-still') || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  const FX = gfxFx(scene, camera, null); FX.night = true;
  function blow() { if (!boy) return; const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), falseM.clone()); m.position.set(boy.position.x + 0.8, 2.2, boy.position.z + 5); scene.add(m); flying.push({ m, a: 0, blow: true, z0: m.position.z }); }
  let ALT = null;
  const MET = gfxMeter();   /* MEASURE: frame timing for the pace log and the Chromebook check */
  function loop(now) {
    requestAnimationFrame(loop);
    if (window.__cfHold) { last = now; return; }   /* G-CASE Games 2.0: a break holds the picture (nothing moves, nothing is drawn) */
    MET.tick(now);
    const raw = Math.min((now - last) / 1000, 0.25), dt = Math.min(raw, 0.05); last = now; t += dt;
    if (ALT) { const A = ALT; A.tick(raw); if (ALT === A) renderer.render(A.scene, A.camera); return; }   /* G-CASE-3: the catch can end the chase inside its own tick (ALT back to null): no render of a gone scene */   /* THE NOTE CHASE (chase.js) borrows this renderer while a run is on: one WebGL context */
    for (let i = visitors.length - 1; i >= 0; i--) { const v = visitors[i]; v.t += raw; const tx = (v.t < 4.2 ? 2.6 : 7) * v.k, mv = Math.abs(tx - v.g.position.x) > 0.05;
      v.g.position.x += (tx - v.g.position.x) * Math.min(1, raw * 2.2); v.g.position.z = walk.z - AHEAD - v.dz; v.g.position.y = mv ? Math.abs(Math.sin(t * 8)) * 0.07 : 0;
      if (v.t > 6) { scene.remove(v.g); const k = faces.indexOf(v.g); if (k >= 0) faces.splice(k, 1); visitors.splice(i, 1); } }
    dark += (darkT - dark) * Math.min(1, raw * 1.5); hemi.intensity = 1.25 * (1 - 0.6 * dark); moon.intensity = 1.25 * (1 - 0.55 * dark); scene.fog.near = 40 - 28 * dark; scene.fog.far = 190 - 130 * dark; sky.material.color.setScalar(1 - 0.62 * dark); renderer.toneMappingExposure = 1.1 - 0.4 * dark;
    /* lanterns glow up, a miss makes the newest one flicker */
    lanterns.forEach((L, k) => { L.on += (L.want - L.on) * Math.min(1, raw * 3); let f = L.on;
      if (L.flick > 0) { L.flick -= dt; f *= 0.45 + 0.55 * Math.abs(Math.sin(t * 31 + k)); }
      L.core.material.emissiveIntensity = f * 2.6; L.halo.material.opacity = f * 0.9; L.halo.scale.setScalar(2.2 + f * 0.6 + Math.sin(t * 3 + k) * 0.08 + (k === lit - 1 ? dark * (1.4 + Math.sin(t * 5) * 0.25) : 0)); });
    const on = lanterns.filter(L => L.want > 0); LIGHTS.forEach((l, i) => { const L = on[on.length - 1 - i]; if (L) { l.position.set(L.x, 3.1, L.z); l.intensity = 9 * L.on; } else l.intensity = 0; });
    bridgeLamps.forEach((c, i) => { c.material.emissiveIntensity += ((chapter === 'c7' && lit >= N ? 2.4 : chapter === 'c7' ? 0.15 : 0) - c.material.emissiveIntensity) * Math.min(1, raw * 2); });
    waterT.offset.x += dt * 0.01;
    placeG.children.forEach(o => { if (o.userData.clockHand) o.rotation.z = -t * 0.05 * o.userData.clockHand - (o.userData.clockHand === 1 ? 1.2 : 0); });
    /* the two walk to the lantern */
    walk.z += (walk.tz - walk.z) * Math.min(1, raw * 1.6 * walk.pace * walk.zoom); const moving = Math.abs(walk.tz - walk.z) > 0.05;
    /* the two walk ahead of the camera, far enough up the street to stand above the document panel (CASE-1-FIX review: Reb Tzvi was only a hat behind it) */
    const deckY = z => chapter === 'c7' && z < endZ + 4.6 ? 1.1 : 0, onBridge = chapter === 'c7' && walk.z - AHEAD < endZ + 4.6;
    /* on the bridge the two step to the left, so Reb Ephraim and the found box stand clear on the right (CASE-ART2 review) */
    if (guide) guide.position.x += ((onBridge ? -1.75 : 1.3) - guide.position.x) * Math.min(1, raw * 2);
    if (boy) boy.position.x += ((onBridge ? -0.55 : -0.6) - boy.position.x) * Math.min(1, raw * 2);   /* on the Lantern Bridge they walk on its deck (CASE-ART review) */
    if (guide) { guide.position.z = walk.z - AHEAD - 0.4; guide.position.y = deckY(guide.position.z) + (moving ? Math.abs(Math.sin(t * 7 * walk.pace)) * 0.05 * walk.pace : 0); }
    if (boy) { boy.position.z = walk.z - AHEAD; boy.position.y = deckY(boy.position.z) + (cheer > 0 ? Math.abs(Math.sin(t * 9)) * 0.2 : moving ? Math.abs(Math.sin(t * 8 * walk.pace + 1)) * 0.06 * walk.pace : 0); }
    if (bP.armL && bP.armR) { const c = cheer > 0; bP.armL.rotation.z = c ? 2.6 : 0.05 + Math.sin(t * 1.6) * 0.03; bP.armR.rotation.z = c ? -2.6 : -0.05 - Math.sin(t * 1.6) * 0.03; }
    if (gP.armR) gP.armR.rotation.z = talk > 0 ? -1.2 - Math.sin(t * 6) * 0.3 : -0.08;
    cheer = Math.max(0, cheer - dt); talk = Math.max(0, talk - dt); sway = Math.max(0, sway - dt); shake = Math.max(0, shake - dt); slump = Math.max(0, slump - dt);
    for (let i = flying.length - 1; i >= 0; i--) { const f = flying[i]; f.a += dt; const k = f.a / 2.2;
      if (f.blow) { f.m.position.y = 2.2 + Math.sin(f.a * 2.2) * 0.9 + f.a * 0.5; f.m.position.z -= dt * (f.a < 0.35 ? 1 : 7.5); f.m.position.x += Math.sin(f.a * 4) * dt * 2.2; f.m.rotation.x += dt * 5; }
      else if (k < 0.3) f.m.position.y = 2.0 + k * 1.5; else { f.m.position.y += dt * 1.4; f.m.position.z += dt * 5; f.m.position.x += Math.sin(f.a * 5) * dt; }
      f.m.rotation.z = Math.sin(f.a * 6) * 0.4; f.m.rotation.y += dt * 2; f.m.material.opacity = k < 0.7 ? 1 : Math.max(0, 1 - (k - 0.7) / 0.3);
      if (k >= 1) { scene.remove(f.m); f.m.geometry.dispose(); f.m.material.dispose(); flying.splice(i, 1); } }
    for (let i = 0; i < SP.n; i++) { if (SP.l[i] <= 0) { SP.p[i * 3 + 1] = -99; continue; } SP.l[i] -= dt; SP.v[i * 3 + 1] -= 4 * dt; SP.p[i * 3] += SP.v[i * 3] * dt; SP.p[i * 3 + 1] += SP.v[i * 3 + 1] * dt; SP.p[i * 3 + 2] += SP.v[i * 3 + 2] * dt; } SP.g.attributes.position.needsUpdate = true;
    for (let i = 0; i < SM.n; i++) { if (SM.l[i] <= 0) { SM.p[i * 3 + 1] = -99; continue; } SM.l[i] -= dt; SM.p[i * 3] += SM.v[i * 3] * dt; SM.p[i * 3 + 1] += SM.v[i * 3 + 1] * dt; SM.p[i * 3 + 2] += SM.v[i * 3 + 2] * dt; SM.v[i * 3] *= 0.98; SM.v[i * 3 + 2] *= 0.98; } SM.g.attributes.position.needsUpdate = true;
    if (tbox) tbox.visible = chapter === 'c7' && lit >= N; if (tbox && tbox.visible) boxGlow.material.opacity = 0.6 + Math.sin(t * 2.5) * 0.25;
    /* Reb Tzvi shakes his head at a miss: a quick side-to-side tilt; the boy's shoulders drop for a moment */
    /* a clear head shake: three swings side to side, the figure tilts and steps a little each way */
    if (guide) { const sh = shake > 0 ? Math.sin(t * 15) * Math.min(1, shake) : 0; guide.userData.fig.rotation.z = shake > 0 ? sh * 0.17 : talk > 0 ? Math.sin(t * 6) * 0.03 : 0; guide.userData.fig.position.x = sh * 0.12; }
    if (boy && slump > 0) boy.position.y -= 0.12 * Math.min(1, slump * 2);
    aim(); cam.pos.lerp(cam.tp, Math.min(1, raw * 1.8)); cam.look.lerp(cam.tl, Math.min(1, raw * 2.2));
    camera.position.copy(cam.pos); if (sway > 0) camera.position.x += Math.sin(t * 22) * 0.08 * sway; camera.lookAt(cam.look);
    const wp = new THREE.Vector3(); faces.forEach(g => { g.getWorldPosition(wp); g.userData.fig.rotation.y = Math.atan2(camera.position.x - wp.x, camera.position.z - wp.z); });
    /* the trick plays on top of the walk: spin and twirl turn the cut-out, hop lifts it, the hat tip bows Reb Tzvi, the wiggle rocks the boys */
    if (boy) { boy.userData.fig.rotation.z = 0; } if (guide) guide.userData.fig.rotation.x = 0;
    if (tr.k >= 0) { const k = (performance.now() - tr.t0) / 1000 / tr.d;
      if (k >= 1) tr.k = -1;
      else { const T = tr.big ? { who: 'both', spin: 2, hop: 1.1 } : TRICKS[tr.k], arc = Math.sin(Math.PI * k);
        [T.who === 'guide' ? null : boy, T.who === 'boy' ? null : guide].forEach(g => { if (!g) return; const f = g.userData.fig;
          if (T.spin) f.rotation.y += k * Math.PI * 2 * T.spin; if (T.hop) g.position.y += arc * T.hop; if (T.wig) f.rotation.z = Math.sin(k * Math.PI * 6) * 0.22 * arc; if (T.bow) f.rotation.x = -arc * 0.45; }); } }
    sky.position.copy(camera.position); moon.position.set(camera.position.x - 20, 26, camera.position.z - 40); moon.target.position.set(camera.position.x, 0, camera.position.z - 10);
    chaseTick(raw); FX.viewHeight(canvas.clientHeight || innerHeight); FX.tick(dt);
    renderer.render(scene, camera);
    if (dt > 1 / 22) slowT += dt; else slowT = Math.max(0, slowT - dt * 0.5);
    if (slowT > 2.5 && pr > 0.6) { pr = Math.max(0.6, pr - 0.3); renderer.setPixelRatio(pr); if (pr <= 0.9) renderer.shadowMap.enabled = false; resize(); slowT = 0; }
  }
  requestAnimationFrame(loop);
  setChapter('c1');

  return {
    shot, setChapter, renderer,
    alt(a) { ALT = a || null; if (!ALT) resize(); },   /* the chase's scene in place of the town (null: back to the town) */
    /* n lanterns lit; he and Reb Tzvi stand by the newest one */
    light(n, sparks) { n = Math.max(0, Math.min(N, n)); const before = lit; lit = n; lanterns.forEach((L, k) => L.want = k < n ? 1 : 0); walk.tz = n ? lanterns[n - 1].z + 2.5 : 4;
      if (sparks && n > before) { const L = lanterns[n - 1]; sparkle(L.x, 3.2, L.z); } },
    lit() { return lit; },
    flicker() { const L = lanterns[Math.max(0, lit - 1)]; if (L) L.flick = 1.1; sway = 0.6; },
    /* a miss in the town (RULES 15): the lantern he was walking to puffs out in smoke, the newest one sputters, the false note blows
       away up the street, Reb Tzvi shakes his head and the boy's shoulders drop. Funny, never frightening; nothing he has is lost. */
    /* the lantern that puffs out is the one by the walkers, where his eye is (CASE-GDIR-1 review), never a lit one */
    miss() { let L = null; if (guide) lanterns.forEach((q, k) => { if (k >= lit && (!L || Math.abs(q.z - guide.position.z) < Math.abs(L.z - guide.position.z))) L = q; }); L = L || lanterns[Math.min(N - 1, lit)]; const P = lanterns[Math.max(0, lit - 1)]; if (L) { puff(L.x, 3.2, L.z); if (L.want === 0) L.on = 0.9; L.flick = 0.8; }   /* it flares, sputters and goes out */ if (P && lit) P.flick = 1.4;
      blow(); shake = 1.3; slump = 0.9; sway = 0.5; },
    crew(v) { if (guide) guide.visible = v; if (boy) boy.visible = v; },   /* REV3: on a wide screen the cast stands big beside the desk, so the small pair in the street hides */
    chase, chaseTo, gust, chasing() { return !!ch$.m && ch$.catch < 0 ? +ch$.tgap.toFixed(2) : ch$.catch >= 0 ? 'catch' : 0; },
    /* a milestone (a streak name, a case note, the case closed): fireworks over the street ahead (the GFX kit's pooled shells) */
    fireworks(n) { FX.fireworks(new THREE.Vector3(0, 3.5, walk.z - 24), n || 3); }, fxLive() { return FX.live; }, fps() { return MET.fps; }, meter() { return MET.report(); }, chaseLog() { return { caught: ch$.caught, gusts: ch$.gusts, steps: ch$.steps }; },
    cheer() { cheer = 1.4; }, talk() { talk = 2.2; }, note, visit, visitors: () => visitors.length, dark(k) { darkT = k || 0; }, pace(streak) { walk.pace = Math.min(2.2, 1 + (streak || 0) * 0.15); },
    zoom(on) { walk.zoom = on ? 1.8 : 1; if (!on) combo = 0; }, zooming() { return walk.zoom > 1; },
    trick() { combo++; tr.big = combo >= 4 && combo % 4 === 0; let k = 0; if (!tr.big) { do { k = Math.floor(Math.random() * TRICKS.length); } while (k === lastTrick); lastTrick = k; }
      tr.k = k; tr.t0 = performance.now(); tr.d = tr.big ? 1.0 : 0.85; const n = tr.big ? 'Super sleuth!' : TRICKS[k].n; trickLog.push(n);
      if (tr.big && boy) sparkle(boy.position.x, 2.4, boy.position.z); return n; }, tricks() { return trickLog.slice(); }, paceNow() { return walk.pace; }, darkness() { return dark; },
    stats() { return { pr, lit, chapter }; }
  };
}
