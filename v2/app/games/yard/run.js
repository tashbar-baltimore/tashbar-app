/* v2/app/games/yard/run.js: THE DELIVERY RUN, the Builders' Yard's movement piece (seat G-YARD, MONDAY START HERE section 2 and
   "HUMOR, DANGER, SUSPENSE", Meir 2026-12-22). Every 4th stone a new house goes up in the new quarter, and its load has to get there:
   Yehuda rides the full wagon down the hill road himself. He steers (arrows / A D, tap a side, swipe) around rocks and the stubborn mule,
   hops the planks (Space, up, swipe up), and at the bottom three houses wait, each with a number on its door. He rides through the door of
   the number he built (the look-alikes beside it are the real mix-ups: 41 for 14, one ten off, one off). Then the house goes up.
   Built on the shared GFX kit (stage/gfx-kit.js: steer, input, chaseCam, fx, labels): no new engine. Only real pieces move (RULES 17):
   the wagon and the load are the yard's own, the trees, the mule, the houses and Yehuda are library pictures, the rocks and planks library models.
   Never a timer while he thinks: the road waits at the doors until he picks one; a bump or a wrong door costs nothing but a few seconds,
   never money (the server pays only the orders) and never his answer. Calm (GKIT.still / reduced motion): slower, two obstacles, no shake.
   Pictures and models named here (so v2/build.js copies them): /pics/game-e5-house-new.webp /pics/game-e5-mule.webp /pics/game-tree-cypress-1.webp
   /pics/game-tree-cypress-2.webp /pics/game-tree-olive.webp /pics/dash-act-yehuda-1.webp /pics/dash-act-yehuda-2.webp /pics/dash-act-yehuda-4.webp
   /models/game-rock.glb /models/game-plank.glb */
import * as THREE from '../../lib/three.module.min.js';
import { steer, input, chaseCam, fx as gfxFx, labels as gfxLabels } from '../../stage/gfx-kit.js';

const RX = 80, Z0 = 56, ZDOOR = -60, LANES = [-2.5, 0, 2.5];   /* the hill road: away from the yard, the Golden City ahead (it looks down -z) */
const calm = () => { try { if (window.GKIT && GKIT.still && GKIT.still()) return true; } catch (e) {} return document.documentElement.classList.contains('gk-still') || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };

/* the look-alike numbers on the other two doors: the mix-ups boys really make (digits swapped, one ten off, one off) */
export function lookAlikes(n) {
  n = Math.max(0, Math.round(Number(n) || 0)); const s = String(n), L = s.length, out = [];
  const add = x => { if (x >= 0 && x !== n && String(x).length === L && out.indexOf(x) < 0 && out.length < 2) out.push(x); };   /* the same number of digits: never a give-away by length (fresh review 1) */
  const swap = (a, b) => { const c = s.split(''); if (c[a] === c[b]) return; [c[a], c[b]] = [c[b], c[a]]; if (c[0] !== '0') add(Number(c.join(''))); };
  if (L >= 2) swap(L - 2, L - 1); if (L >= 3) swap(L - 3, L - 2);
  [10, -10, 100, -100, 1, -1, 2, -2, 3, -3, 20, -20].forEach(d => add(n + d));
  for (let k = 4; out.length < 2 && k < 40; k++) { add(n + k); add(n - k); }
  return out;
}

export function makeRun(C) {
  const { scene, camera, TL, paint, makeWagon, makeLoad, box, stoneM, gl, canvas } = C;
  const g = new THREE.Group(); g.visible = false; scene.add(g);
  const gravel = TL.load('/pics/game-tex-gravel.webp'); gravel.colorSpace = THREE.SRGBColorSpace; gravel.wrapS = gravel.wrapT = THREE.RepeatWrapping; gravel.repeat.set(3, 46);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(9, 150), new THREE.MeshStandardMaterial({ map: gravel, roughness: 0.95 })); road.rotation.x = -Math.PI / 2; road.position.set(RX, 0.03, (Z0 + ZDOOR) / 2 - 4); g.add(road);
  /* trees both sides, library pictures (they sway a little) */
  const trees = []; const TT = [['game-tree-cypress-1', 7.5, 0.42], ['game-tree-olive', 4.6, 1.25], ['game-tree-cypress-2', 7, 0.4]];
  for (let z = Z0 + 6, i = 0; z > ZDOOR + 14; z -= 8.5, i++) [-1, 1].forEach(s => { const T = TT[(i + (s > 0 ? 1 : 0)) % 3], o = paint(T[0], T[1], T[2], s > 0); o.position.set(RX + s * (7 + (i * 37 % 5)), 0, z); g.add(o); trees.push(o); });
  /* the three houses at the bottom of the hill, each with its door number (a crisp label, read by a screen reader too) */
  const houses = LANES.map(dx => { const h = paint('game-e5-house-new', 6.2, 1.05); h.position.set(RX + dx * 1.45, 0, ZDOOR - 5.5); g.add(h); return h; });
  [-1, 1].forEach(s => { const p = box(0.7, 3.2, 0.7, stoneM); p.position.set(RX + s * 4.3, 1.6, ZDOOR); g.add(p); });
  [-1.25, 1.25].forEach(s => { const p = box(0.5, 3.0, 0.5, stoneM); p.position.set(RX + s, 1.5, ZDOOR); g.add(p); });
  const lintel = box(9.3, 0.5, 0.8, stoneM); lintel.position.set(RX, 3.35, ZDOOR); g.add(lintel);
  /* Yehuda rides on the wagon, seen from behind (Midbar Dash Order 9 cells): balancing, landing, knocked back, pointing ahead */
  const POSE = {}, poseOf = (sheet, k) => { const t = TL.load('/pics/dash-act-yehuda-' + sheet + '.webp'); t.colorSpace = THREE.SRGBColorSpace; t.repeat.x = 0.25; t.offset.x = k * 0.25; return t; };
  [['ride', 4, 2], ['land', 4, 3], ['bump', 1, 1], ['point', 2, 1], ['slide', 1, 0]].forEach(([n, s, k]) => { POSE[n] = poseOf(s, k); });
  const rider = new THREE.Sprite(new THREE.SpriteMaterial({ map: POSE.ride, transparent: true, alphaTest: 0.08 })); rider.center.set(0.5, 0.04); rider.scale.set(1.7, 1.7, 1);
  let pose = 'ride'; const setPose = n => { if (pose !== n && POSE[n]) { pose = n; rider.material.map = POSE[n]; rider.material.needsUpdate = true; } };
  /* obstacles: library rocks and planks, and the mule who will not move */
  let rockS = null, plankS = null; const loadM = u => new Promise(res => gl.load(u, x => res(x.scene), undefined, () => res(null)));
  const ready = Promise.all([loadM('/models/game-rock.glb'), loadM('/models/game-plank.glb')]).then(([r, p]) => { rockS = r; plankS = p; });
  const fit = (o, w) => { const b = new THREE.Box3().setFromObject(o), s = new THREE.Vector3(); b.getSize(s); const k = w / Math.max(0.01, Math.max(s.x, s.z)); o.scale.multiplyScalar(k); const b2 = new THREE.Box3().setFromObject(o); o.position.y -= b2.min.y; return o; };
  function obstacle(kind) {
    if (kind === 'mule') { const m = paint('game-e5-mule', 1.9, 997 / 921, Math.random() < 0.5); return m; }
    const src = kind === 'rock' ? rockS : plankS;
    if (!src) { const b = box(kind === 'rock' ? 1.3 : 2.2, kind === 'rock' ? 0.9 : 0.25, kind === 'rock' ? 1.2 : 0.6, stoneM); b.position.y = kind === 'rock' ? 0.45 : 0.12; const w = new THREE.Group(); w.add(b); return w; }
    const o = src.clone(true), w = new THREE.Group(); w.add(o); fit(o, kind === 'rock' ? 1.5 : 2.3); if (kind === 'plank') o.rotation.y = Math.PI / 2; return w;
  }
  let F = null, cam = null, LB = null, lbBox = null, inp = null, R = null;
  /* a run: { n (his load), want (the number he built), onEvent(kind, info), onDone(result) } */
  async function start(o) {
    await ready;
    if (!F) { F = gfxFx(scene, camera, null); cam = chaseCam(camera, { back: 7.4, up: 4.4, look: 12, lookUp: 0.9, fov: 52, portraitBack: 0.6, portraitUp: 0.2 }); }
    if (!lbBox) { lbBox = document.createElement('div'); lbBox.className = 'yd-runlabels'; lbBox.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden'; document.body.appendChild(lbBox); LB = gfxLabels(camera, lbBox, { ref: 14 }); }
    const still = calm(), n = Math.round(Number(o.want) || 0), alike = lookAlikes(n), nums = [n].concat(alike).slice(0, 3);
    for (let i = nums.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [nums[i], nums[j]] = [nums[j], nums[i]]; }
    const wagon = makeWagon(2.6); wagon.rotation.y = Math.PI / 2; g.add(wagon);   /* the yard's own wagon, turned down the road */
    const cargo = wagon.userData.cargo; cargo.position.set(-0.35, 1.0, 0);   /* his load across the back of the bed, where he can see it from behind */
    if (o.n) { const L = makeLoad(o.n), w = L.userData.w || 1, s = Math.min(0.95, 1.6 / Math.max(0.5, w)), hold = new THREE.Group(); L.scale.setScalar(s); L.position.x = -w * s / 2; L.userData.tags.forEach(t => { t.visible = false; });
      hold.rotation.y = -Math.PI / 2; hold.add(L); cargo.add(hold); }
    rider.position.set(0.95, 0.9, 0); wagon.add(rider); setPose('ride');
    /* the course: rocks to steer around, planks to hop, the mule once; a free lane always (never a wall) */
    const obs = [], plan = still ? ['rock', 'plank'] : ['rock', 'plank', 'mule', 'rock', 'plank', 'rock', 'rock'].sort(() => Math.random() - 0.5).slice(0, 5 + (Math.random() * 2 | 0));   /* a different course every run */
    plan.forEach((k, i) => { const lane = (i * 2 + (Math.random() * 3 | 0)) % 3, o2 = obstacle(k), z = Z0 - 18 - i * (still ? 22 : 15 + Math.random() * 4);
      const lanes = k === 'plank' ? [0, 1, 2] : [lane]; lanes.forEach((l, j) => { const x = j ? obstacle(k) : o2; x.position.x += RX + LANES[l]; x.position.z = z; g.add(x); obs.push({ k, lane: l, z, o: x, hit: false, past: false }); }); });
    /* the door numbers */
    LB.clear(); const plaques = nums.map((v, i) => { const el = document.createElement('div'); el.className = 'yd-door'; el.textContent = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); if (el.textContent.length > 3) el.style.fontSize = el.textContent.length > 5 ? '34px' : '42px';   /* 4,577 and 12,345 fit three doors on a phone */ el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Door ' + v);
      el.onclick = () => { if (R && atDoors && chose < 0) { S.to(i); R.pick(); } };
      return LB.pin(el, new THREE.Vector3(RX + LANES[i], 3.95, ZDOOR), { minPx: el.textContent.length > 3 ? 44 : 60, row: 'doors', tap: true }); });
    plaques.forEach(p => { p.hide = true; });
    g.visible = true; const S = steer({ lanes: LANES, lane: 1, jumpV: 8.2, gravity: 22, onLand: () => { setPose('land'); landT = 0.35; F.dust({ x: RX + S.x, y: 0.1, z: zNow + 0.6 }, 14); if (R) R.onEvent('land'); } });
    let zNow = still ? Z0 - 40 : Z0, speed = 0, landT = 0, bumpT = 0, wob = 0, atDoors = false, chose = -1, outT = 0, t = 0, near = 0, bumps = 0, hops = 0;
    const top = still ? 9 : 15;
    inp && inp.off();
    inp = input({ el: canvas, tapHalves: true, left: () => { if (R && !R.done) { S.left(); R.onEvent('steer'); } }, right: () => { if (R && !R.done) { S.right(); R.onEvent('steer'); } },
      jump: () => { if (!R || R.done) return; if (atDoors) return R.pick(); if (S.jump()) { hops++; setPose('ride'); R.onEvent('hop'); } } });
    cam.snap();
    R = { o, onEvent: o.onEvent || (() => {}), done: false,
      tick(dt) {
        t += dt; if (R.done) { outT += dt; if (outT > 1.6) return finish(); }
        const doorWait = zNow < ZDOOR + 16 && chose < 0;   /* the road waits for his pick at the doors: no clock while he reads */
        if (doorWait && !atDoors) { atDoors = true; plaques.forEach(p => { p.hide = false; }); R.onEvent('doors', { want: n }); setPose('point'); }
        const want = doorWait ? Math.max(0, (zNow - (ZDOOR + 10)) * 1.2) : bumpT > 0 ? top * 0.45 : top;
        speed += (want - speed) * Math.min(1, dt * (doorWait ? 3 : 1.6)); zNow -= speed * dt;
        if (doorWait && zNow < ZDOOR + 10.2) zNow = ZDOOR + 10.2;
        S.tick(dt, 0); wagon.position.set(RX + S.x, S.y, zNow);
        wob = Math.max(0, wob - dt * 1.6); wagon.rotation.z = Math.sin(t * 16) * 0.07 * wob + S.lean * -0.06; wagon.rotation.x = Math.sin(t * 13) * 0.04 * wob;
        (wagon.userData.wheels || []).forEach(w => { w.rotation.z -= speed * dt / 0.5; });
        if (cargo.children[0]) cargo.children[0].position.y = Math.abs(Math.sin(t * 18)) * 0.08 * wob + (S.air ? 0.05 : 0);   /* the load hops, and stays on */
        landT = Math.max(0, landT - dt); bumpT = Math.max(0, bumpT - dt); if (!landT && !bumpT && pose !== 'point' && !R.done) setPose('ride');
                for (const b of obs) { if (b.past) continue; const dz = b.z - zNow;
          if (dz > 1.4) { b.past = true; if (!b.hit && Math.abs(LANES[b.lane] - S.x) < 3 && b.lane !== S.lane && b.k !== 'plank') { near++; R.onEvent('near', { k: b.k }); } continue; }
          if (Math.abs(dz) < 1.1 && b.lane === S.lane && !b.hit && !(b.k === 'plank' && S.y > 0.25) && !(b.k !== 'plank' && S.y > 1.1)) {
            b.hit = true; bumps++; bumpT = 0.6; wob = 1; setPose('bump'); cam.shake(0.5); F.dust({ x: RX + S.x, y: 0.3, z: zNow - 0.8 }, 24); if (b.k === 'mule') F.sparks({ x: RX + S.x, y: 1.4, z: zNow - 1 }, 8, 0xffffff);
            if (b.k !== 'plank') { const side = S.lane === 0 ? 1 : S.lane === 2 ? -1 : (Math.random() < 0.5 ? -1 : 1); S.to(S.lane + side); }   /* bounced to a free lane: harmless, he rides on */
            R.onEvent('bump', { k: b.k }); }
          if (b.k === 'plank' && Math.abs(dz) < 1.1 && S.y > 0.25 && !b.cleared) { b.cleared = true; F.sparks({ x: RX + S.x, y: 0.6, z: b.z }, 8); }
        }
        F.tick(dt); F.viewHeight(canvas.clientHeight);
        cam.update(dt, { x: atDoors ? S.x * 0.25 : S.x, y: S.y, z: zNow, ground: 0, lean: S.lean, speed: speed / 15, streak: 0, air: S.air }); camera.position.x += RX; camera.updateMatrixWorld();   /* the kit's camera works round x = 0: the road's offset moves its eye and its aim alike */
        LB.update();
      },
      pick() {   /* Enter / the Go button / riding forward at the doors: his pick is the lane he is in */
        if (!atDoors || chose >= 0) return; chose = S.lane; S.locked = true; const ok = nums[chose] === n;
        plaques.forEach((p, i) => { p.el.classList.toggle(i === chose ? (ok ? 'yes' : 'no') : 'dim', true); });
        if (ok) { R.done = true; setPose('land'); F.fireworks({ x: RX + LANES[chose] * 1.45, y: 3, z: ZDOOR - 6 }, 3); F.sparks({ x: RX + LANES[chose], y: 2.5, z: ZDOOR }, 30); R.onEvent('door', { ok: true, n, got: nums[chose] }); }
        else { R.onEvent('door', { ok: false, n, got: nums[chose] }); const right = nums.indexOf(n);   /* the right door lights; he rides over to it himself */
          plaques.forEach(p => p.el.classList.remove('dim')); if (R.wrong) plaques[right].el.classList.add('hint');   /* the right door glows only after a second miss (fresh review 2) */ S.locked = false; chose = -1; R.wrong = (R.wrong || 0) + 1; }
      },
      stats() { return { near, bumps, hops, doors: nums.slice(), want: n, lane: S.lane, at: atDoors, z: zNow, wrong: R.wrong || 0 }; } };
    R.S = S;
    function finish() { if (!R || R.fin) return; R.fin = true; const res = { near, bumps, hops, wrong: R.wrong || 0 }; const cb = o.onDone; stop(); if (cb) cb(res); }
    return R;
  }
  function stop() { if (inp) { inp.off(); inp = null; } if (LB) LB.clear(); g.children.slice().forEach(c => { if (c.userData.run) g.remove(c); }); g.visible = false; if (F) F.clear(); R = null; }
  const add0 = g.add.bind(g); let tagging = false;   /* what a run adds (its wagon, its rocks, planks and mule) is taken away when it ends; the road, trees and houses stay */
  g.add = function (...a) { if (tagging) a.forEach(x => { x.userData.run = true; }); return add0(...a); };
  return {
    async start(o) { await ready; tagging = true; try { return await start(o); } finally { tagging = false; } },
    active() { return !!R; }, tick(dt) { if (R) R.tick(dt); }, pick() { if (R) R.pick(); }, stop, state() { return R ? R.stats() : null; },
    left() { if (R && R.S) R.S.left(); }, right() { if (R && R.S) R.S.right(); }, jump() { if (R && R.S) R.S.jump(); }
  };
}
