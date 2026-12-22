/* Kindergarten Numbers, Unit 14 "Counting to 100 by ones and by tens": a calm 3D country train station.
   A plain green engine (no face) pulls flat cars. Every full car carries TEN wooden crates in two rows of five (a ten-frame on wheels),
   so ten, twenty, thirty... is one car, two cars, three cars. A car can also be part full (forty-seven: four full cars and a car with seven).
   A waiting car stands on the track to the right: he taps it and it rolls in and couples on. Above each car a big number sign can show
   how many crates there are so far (10, 20, 30...). The train slides left as it grows, so the newest car always stands in the same place.
   ES module: import { mount } from './train14.js'. */
import * as THREE from 'three';

const FAST = /[?&]fast=1/.test(location.search);
const T = ms => FAST ? Math.min(ms, 60) : ms;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const tween = (ms, fn) => new Promise(res => { const t0 = performance.now(), d = T(ms); (function f() { const t = Math.min(1, (performance.now() - t0) / d); fn(ease(t), t); if (t < 1) requestAnimationFrame(f); else res(); })(); });
const wait = ms => new Promise(r => setTimeout(r, T(ms)));

/* a number of any size drawn digit by digit (U5.num draws one numeral) */
export const digits = n => String(n).split('').map(d => window.U5 ? U5.num(+d) : d).join('');

export function mount(host, opt) {
  opt = Object.assign({ band: null, kids: ['avi', 'mendy'] }, opt || {});
  host.classList.add('p6world');
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, FAST ? 1 : 2)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !FAST; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement); renderer.domElement.className = 'p6canvas';
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#DCEBF5');
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  scene.add(new THREE.HemisphereLight('#FFF8EC', '#9FB58A', 1.3));
  const sun = new THREE.DirectionalLight('#FFEBCC', 2.0); sun.position.set(-6, 12, 7); sun.castShadow = !FAST;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 7, bottom: -7, near: 1, far: 40 }); sun.shadow.radius = 6; sun.shadow.bias = -0.0006; scene.add(sun);
  const loader = new THREE.TextureLoader();
  function tex(files, fn) { const list = [].concat(files); (function next(i) { if (i >= list.length) return; loader.load('art/' + list[i], t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; fn(t); }, undefined, () => next(i + 1)); })(0); }
  const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };

  /* the station: soft grass, a painted country station all around (order N14; the garden until it comes), a stone platform, the track */
  const grassM = new THREE.MeshStandardMaterial({ color: '#B9D39A', roughness: 0.95 }); tex(['garden-ground.jpg'], t => { grassM.map = rep(t, 14, 14); grassM.color.set('#FFFFFF'); grassM.needsUpdate = true; });
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), grassM); grass.rotation.x = -Math.PI / 2; grass.position.y = -0.02; grass.receiveShadow = true; scene.add(grass);
  if (!FAST) tex(['station-panorama.jpg', 'garden-panorama.jpg'], t => { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1;   /* once, the right way round: the open hill in the middle */ const R = 26, span = 2.8, H = R * span / 2 * t.image.height / t.image.width;
    const back = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 96, 1, true, Math.PI - span / 2, span), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, color: '#F2F2F2' }));
    back.position.set(0, H * 0.23, 16); scene.add(back); });   /* the painted platform and track (the bottom quarter) sink below the ground: only one track shows, ours */
  const stoneM = new THREE.MeshStandardMaterial({ color: '#D9D4CC', roughness: 0.9 }); tex(['platform-stone.jpg', 'stone-top.jpg'], t => { stoneM.map = rep(t, 16, 2); stoneM.color.set('#FFFFFF'); stoneM.needsUpdate = true; });
  const platform = new THREE.Mesh(new THREE.BoxGeometry(60, 0.3, 2.4), stoneM); platform.position.set(0, 0.15, -2.4); platform.receiveShadow = true; scene.add(platform);
  const railM = new THREE.MeshStandardMaterial({ color: '#8B8F96', roughness: 0.4, metalness: 0.6 }), sleeperM = new THREE.MeshStandardMaterial({ color: '#8A6A4C', roughness: 0.9 });
  const ballast = new THREE.Mesh(new THREE.BoxGeometry(60, 0.06, 1.5), new THREE.MeshStandardMaterial({ color: '#BDB3A6', roughness: 1 })); ballast.position.y = 0.03; ballast.receiveShadow = true; scene.add(ballast);
  [-0.42, 0.42].forEach(z => { const r = new THREE.Mesh(new THREE.BoxGeometry(60, 0.08, 0.07), railM); r.position.set(0, 0.17, z); scene.add(r); });
  const sleeperG = new THREE.BoxGeometry(0.22, 0.07, 1.25); for (let x = -30; x <= 30; x += 0.7) { const s = new THREE.Mesh(sleeperG, sleeperM); s.position.set(x, 0.09, 0); s.receiveShadow = true; scene.add(s); }

  /* the boys on the platform (painted) */
  const kids = opt.kids.map(who => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.05, visible: false, toneMapped: false }));
    m.onBeforeRender = () => m.quaternion.copy(camera.quaternion); scene.add(m);
    const k = { who, m, pose(p) { loader.load('art/' + who + '-' + p + '.png', t => { t.colorSpace = THREE.SRGBColorSpace; m.material.map = t; m.material.visible = true; m.material.needsUpdate = true; const H = 2.3; m.scale.set(H * t.image.width / t.image.height, H, 1); }, undefined, () => { if (p !== 'idle') k.pose('idle'); }); } };
    k.pose('idle'); return k; });

  /* ---------------- the train ---------------- */
  const CL = 2.05, CRATE = 0.3, CG = 0.33;   /* car length; crate size; crate step */
  const train = new THREE.Group(); scene.add(train);
  const wheelM = new THREE.MeshStandardMaterial({ color: '#3B3F47', roughness: 0.5, metalness: 0.4 }), wheelG = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
  function wheels(g, len) { [-len / 2 + 0.35, len / 2 - 0.35].forEach(x => [-0.45, 0.45].forEach(z => { const w = new THREE.Mesh(wheelG, wheelM); w.rotation.x = Math.PI / 2; w.position.set(x, 0.38, z); g.add(w); })); }
  /* the engine: plain shapes, no face */
  const engine = new THREE.Group(); train.add(engine);
  { const green = new THREE.MeshStandardMaterial({ color: '#3E8E5A', roughness: 0.5 }), dark = new THREE.MeshStandardMaterial({ color: '#2E3440', roughness: 0.6 }), red = new THREE.MeshStandardMaterial({ color: '#C2453A', roughness: 0.6 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 1.1), dark); base.position.y = 0.55; engine.add(base);
    const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.3, 24), green); boiler.rotation.z = Math.PI / 2; boiler.position.set(-0.35, 1.08, 0); boiler.castShadow = true; engine.add(boiler);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.15, 1.05), green); cab.position.set(0.65, 1.2, 0); cab.castShadow = true; engine.add(cab);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 1.2), red); roof.position.set(0.65, 1.82, 0); engine.add(roof);
    const chim = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.45, 16), dark); chim.position.set(-0.75, 1.65, 0); engine.add(chim);
    wheels(engine, 2.2); }
  const carM = new THREE.MeshStandardMaterial({ color: '#B5543F', roughness: 0.6 }), crateM = new THREE.MeshStandardMaterial({ color: '#D9B47E', roughness: 0.8 });
  tex(['wood-crate.jpg', 'wood-plank.jpg'], t => { crateM.map = t; crateM.color.set('#FFFFFF'); crateM.needsUpdate = true; });
  const crateG = new THREE.BoxGeometry(CRATE, CRATE, CRATE);
  function makeCar() { const g = new THREE.Group(); const bed = new THREE.Mesh(new THREE.BoxGeometry(CL - 0.15, 0.16, 1.05), carM); bed.position.y = 0.6; bed.castShadow = bed.receiveShadow = true; g.add(bed);
    [-1, 1].forEach(s => { const lip = new THREE.Mesh(new THREE.BoxGeometry(CL - 0.15, 0.14, 0.06), carM); lip.position.set(0, 0.74, s * 0.5); g.add(lip); });
    wheels(g, CL - 0.15); const slots = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const a = new THREE.Object3D(); a.position.set((c - 2) * CG, 0.68 + CRATE / 2, (r ? 0.19 : -0.19)); g.add(a); slots.push(a); }
    return { g, slots, crates: [] }; }
  function fill(car, k) { while (car.crates.length < k) { const b = new THREE.Mesh(crateG, crateM); b.castShadow = true; car.slots[car.crates.length].add(b); car.crates.push(b); } }
  let cars = [];   /* cars behind the engine, in order */
  let waiting = null;
  const carX = i => 2.15 + i * CL;   /* inside the train group: the engine at 0, car i behind it to the right */
  let anchor = 0;   /* world x where the newest car stands */
  function placeTrain() { train.position.x = anchor - carX(Math.max(0, cars.length - 1)); }

  /* ---------------- number signs over the cars, and tap spots ---------------- */
  const layer = document.createElement('div'); layer.className = 'p6layer'; host.appendChild(layer);
  const spots = new Map(), tags = new Map();
  function spot(id, obj, o) { let d = spots.get(id); if (!d) { d = { el: document.createElement('div') }; d.el.className = 'tspot ' + (o.cls || ''); d.el.dataset.id = id; layer.appendChild(d.el); spots.set(id, d); } d.obj = obj; d.r = o.r || 0.5; d.y = o.y || 0; d.min = o.min || 64; return d.el; }
  function unspot(id) { const d = spots.get(id); if (d) { d.el.remove(); spots.delete(id); } }
  layer.addEventListener('pointerdown', e => { const s = e.target.closest('.tspot'); if (!s || !api.onTap) return; NK.unlock(); api.onTap(s.dataset.id, s, e); });
  function tag(i, n) { let d = tags.get(i); if (!d) { d = { el: document.createElement('div') }; d.el.className = 'ttag'; layer.appendChild(d.el); tags.set(i, d); }
    d.obj = cars[i].g; d.el.innerHTML = n == null ? '<b>?</b>' : digits(n); d.el.style.display = ''; }
  function untag(i) { const d = tags.get(i); if (d) { d.el.remove(); tags.delete(i); } }
  const v = new THREE.Vector3(), v2 = new THREE.Vector3();
  function place() {
    spots.forEach(d => { if (!d.obj.parent || !d.obj.visible) { d.el.style.display = 'none'; return; }
      d.obj.getWorldPosition(v); v.y += d.y; v2.copy(v); v.project(camera); const cx = (v.x + 1) / 2 * Wd, cy = (1 - v.y) / 2 * Hh; v2.x += d.r; v2.project(camera);
      const size = Math.max(d.min, ((v2.x + 1) / 2 * Wd - cx) * 2), out = cx < 0 || cx > Wd || cy < 0 || cy > Hh; d.el.style.display = out ? 'none' : ''; d.el.style.width = d.el.style.height = size + 'px'; d.el.style.left = (cx - size / 2) + 'px'; d.el.style.top = (cy - size / 2) + 'px'; });
    tags.forEach(d => { if (!d.obj.parent) { d.el.style.display = 'none'; return; } d.obj.getWorldPosition(v); v.y += 1.25; v.project(camera); const cx = (v.x + 1) / 2 * Wd, cy = (1 - v.y) / 2 * Hh;
      const out = cx < 20 || cx > Wd - 20; d.el.style.visibility = out ? 'hidden' : ''; d.el.style.left = cx + 'px'; d.el.style.top = cy + 'px'; });
  }

  /* ---------------- camera ---------------- */
  let Wd = 1, Hh = 1, narrow = false, kidsOn = true; const DIR = new THREE.Vector3(0, 0.42, 0.9).normalize(), V = 32; let dist = 14; const center = new THREE.Vector3(0, 0.9, 0);
  function band() { const b = typeof opt.band === 'function' ? opt.band() : opt.band; return b || [0, Hh]; }
  function layout() {
    anchor = narrow ? -0.6 : 0.4; placeTrain(); if (waiting) waiting.g.position.x = anchor + (narrow ? 2.4 : 3.2);
    kids.forEach((k, i) => { k.m.position.set(narrow ? (i ? 1.7 : -1.7) : (i ? 4.6 : -4.6), 1.45, -2.6); k.m.visible = kidsOn && (!narrow || i === 0); });
    center.x = narrow ? 0.2 : 0;
  }
  function fit() {
    Wd = host.clientWidth || innerWidth; Hh = host.clientHeight || innerHeight; renderer.setSize(Wd, Hh, false); narrow = Wd < Hh * 0.95 || Wd < 700; layout();
    const span = narrow ? 5.6 : 11, needH = narrow ? 3.6 : 3.4;
    const [b0, b1] = band(), bc = (b0 + b1) / 2, bh = Math.max(120, b1 - b0), fullH = Hh + 2 * Math.abs(Hh / 2 - bc), tn = Math.tan(THREE.MathUtils.degToRad(V / 2));
    dist = Math.max(span * fullH / (2 * Wd * tn), needH * fullH / (2 * tn * bh));
    camera.aspect = Wd / fullH; camera.fov = V; camera.setViewOffset(Wd, fullH, 0, fullH / 2 - bc, Wd, Hh); camera.updateProjectionMatrix();
  }
  let alive = true;
  function frame() { if (!alive) return; requestAnimationFrame(frame); camera.position.copy(center).addScaledVector(DIR, dist); camera.lookAt(center); camera.updateMatrixWorld(); renderer.render(scene, camera); place(); }

  const api = {
    spot, unspot, tween, narrow: () => narrow,
    showKids(on) { kidsOn = on; layout(); },   /* off while a board hangs over them */
    /* the train with `tens` full cars and, if ones > 0, one more car holding `ones` crates (no animation) */
    set(tens, ones) { cars.forEach(c => train.remove(c.g)); cars = []; [...tags.keys()].forEach(untag); api.wait(false);
      const n = tens + (ones ? 1 : 0); for (let i = 0; i < n; i++) { const c = makeCar(); c.g.position.x = carX(i); train.add(c.g); fill(c, i < tens ? 10 : ones); cars.push(c); } placeTrain(); },
    cars: () => cars.length, full: () => cars.filter(c => c.crates.length === 10).length, ones: () => { const l = cars[cars.length - 1]; return l && l.crates.length < 10 ? l.crates.length : 0; },
    total: () => cars.reduce((s, c) => s + c.crates.length, 0),
    /* a full car waits on the track to the right; he taps it to bring it in */
    wait(on) { if (waiting) { scene.remove(waiting.g); waiting = null; } unspot('car'); if (!on) return; waiting = makeCar(); fill(waiting, 10); scene.add(waiting.g); layout(); spot('car', waiting.g, { cls: 'hint', r: 1.1, y: 0.7, min: 96 }); },
    async rollIn() { if (!waiting) return; unspot('car'); const w = waiting; waiting = null; NK.sound.pop();
      const x0 = w.g.position.x, i = cars.length, t0 = train.position.x, t1 = anchor - carX(i);
      await tween(700, e => { w.g.position.x = x0 + (t1 + carX(i) - x0) * e; train.position.x = t0 + (t1 - t0) * e; });
      scene.remove(w.g); w.g.position.x = carX(i); train.add(w.g); cars.push(w); placeTrain(); },
    /* one more crate on the last (part full) car, or a new car */
    async addCrate() { let l = cars[cars.length - 1]; if (!l || l.crates.length === 10) { l = makeCar(); l.g.position.x = carX(cars.length); train.add(l.g); cars.push(l); const t0 = train.position.x, t1 = anchor - carX(cars.length - 1); await tween(400, e => { train.position.x = t0 + (t1 - t0) * e; }); }
      fill(l, l.crates.length + 1); const b = l.crates[l.crates.length - 1]; NK.sound.pop(); await tween(260, e => { b.position.y = (1 - e) * 0.8; }); },
    async takeCrate() { const l = cars[cars.length - 1]; if (!l || !l.crates.length) return; const b = l.crates.pop(); await tween(240, e => { b.position.y = e * 0.8; b.scale.setScalar(1 - e); }); b.parent.remove(b);
      if (!l.crates.length) { train.remove(l.g); cars.pop(); untag(cars.length); placeTrain(); } },
    /* the last car leaves (rolls off to the right) */
    async dropCar() { const c = cars.pop(); if (!c) return; untag(cars.length); const x0 = c.g.position.x; await tween(450, e => { c.g.position.x = x0 + e * 3; c.g.scale.setScalar(1 - e * 0.6); }); train.remove(c.g); c.g.scale.setScalar(1);
      const t0 = train.position.x, t1 = anchor - carX(Math.max(0, cars.length - 1)); await tween(350, e => { train.position.x = t0 + (t1 - t0) * e; }); if (waiting) layout(); },
    tag(i, n) { if (cars[i]) tag(i, n); }, untag, untagAll() { [...tags.keys()].forEach(untag); },
    async bumpCar(i) { const c = cars[i]; if (!c) return; await tween(380, (e, t) => c.crates.forEach(b => { b.position.y = Math.sin(Math.PI * t) * 0.35; })); },
    async bumpCrates(i, say) { const c = cars[i]; if (!c) return; for (let j = 0; j < c.crates.length; j++) { const b = c.crates[j]; await tween(220, (e, t) => { b.position.y = Math.sin(Math.PI * t) * 0.3; }); b.position.y = 0; if (say) await say(j); } },
    /* slide so car i stands where the newest car stands (to show an older car) */
    async look(i) { const t0 = train.position.x, t1 = anchor - carX(Math.max(0, Math.min(i, cars.length - 1))); await tween(500, e => { train.position.x = t0 + (t1 - t0) * e; }); },
    async home() { await api.look(cars.length - 1); },
    wait2: wait, fit, destroy() { alive = false; renderer.dispose(); }
  };
  fit(); addEventListener('resize', fit); requestAnimationFrame(frame);
  return api;
}
