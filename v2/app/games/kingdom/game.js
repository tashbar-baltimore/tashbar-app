/* v2/app/games/kingdom/game.js: KINGDOM DEFENSE, the play (seat ADV-KINGDOM, 2026-12-25; GAMES-2-REBUILD.md adventure #19, Meir:
   "Kingdom Defense: Construction/strategy: defend community from storms/floods and fantastical obstacles by calculating repairs; no weapon-specific features").
   A storm is coming to the valley village. He drives the repair cart (gas, brake, steer) to each glowing job and does the math as the build:
     THE ROOF  (area): a shed with no roof. He loads boards (one board = 1 square foot), and they go down row by row. Too few: a hole. Too many: a pile.
     THE WALL  (perimeter): a garden by the stream. He loads sandbags (one bag = 1 foot), then DRIVES the cart round the edge; a bag drops on each foot.
     THE GATE  (a missing side): a pile of square boards must fill the floodgate, so many rows high. He stretches the plank to the width; the posts
               slide to its ends and the boards stack on it. Too narrow: boards left over. Too wide: a gap at the top.
   After each wave of three jobs the storm comes: rain, wind and the stream rising, and the camera goes to each thing he built; it holds, and its
   lantern lights. Three nights (Night 1 small, the squares marked; Night 2 bigger, two sides marked; Night 3 corners cut out, split the shape).
   Night 1 starts with "Watch me" for each job (Reb Yona the builder shows it, unpaid). A miss: the world shows it (the hole, the pile, the gap), one
   short line names the slip, How to do it shows the steps; he tries the same job again (practice, unpaid). A kind he missed comes back at the end of
   the night with new numbers. Nothing runs on a clock: the storm comes only when the jobs are done. Earned gear changes play: Fast wheels (after
   Night 1: a faster cart) and the Cart lantern (after Night 2: it lights the road in the big storm). Lanterns lit stay lit on the title village.
   Controls: arrows / WASD drive (up = gas, down = brake and back up), P / Esc pause; at a job, type the number (or the − and + buttons), Enter.
   Touch: Steer ◀ ▶, Gas, Brake; the number buttons. Money: STAGE.right / STAGE.wrong only; the server sets every amount. */
import GFX from '../../stage/gfx-kit.js';
import { makeWorld, SITES, START, BOUND } from './world.js';
const THREE = GFX.THREE, { clamp, lerp } = GFX;
const S = window.STAGE, K = window.GKIT, B = window.KINGDOMBANK;
const $ = (q) => document.querySelector(q);
const Q = new URLSearchParams(location.search);
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PIC = { open2: '/pics/dash-w6-sky-1.webp', open3: '/pics/game-race-pano-meadow.webp' };   /* scene 1 and the payoff are the village itself (villageShot) */
const SND = { click: 'game-sfx-click', board: 'sfx-place-1', board2: 'sfx-place-2', bag: 'sfx-drop-1', bag2: 'sfx-drop-2', bump: 'sfx-bump-1', rain: 'sfx-rain', thunder: 'sfx-thunder-1',
  water: 'game-sfx-water', wind: 'game-sfx-wind', lamp: 'game-sfx-sparkle', done: 'sfx-done-3', load: 'sfx-slide-1', post: 'game-sfx-stone-1', gear: 'sfx-level-2' };
/* (sound files named so v2/build.js copies them: /sounds/game-sfx-click.mp3 /sounds/sfx-place-1.mp3 /sounds/sfx-place-2.mp3 /sounds/sfx-drop-1.mp3 /sounds/sfx-drop-2.mp3
   /sounds/sfx-bump-1.mp3 /sounds/sfx-rain.mp3 /sounds/sfx-thunder-1.mp3 /sounds/game-sfx-water.mp3 /sounds/game-sfx-wind.mp3 /sounds/game-sfx-sparkle.mp3 /sounds/sfx-done-3.mp3
   /sounds/sfx-slide-1.mp3 /sounds/game-sfx-stone-1.mp3 /sounds/sfx-level-2.mp3 /sounds/game-music-kingdom.mp3 /sounds/game-music-boss.mp3) */
const WHAT = { roof: 'the roof', wall: 'the sandbag wall', gate: 'the floodgate' };
const HELD = { roof: 'The roof is dry!', wall: 'The garden stays dry!', gate: 'The gate holds the water!' };
const UNIT = { roof: 'boards', wall: 'bags', gate: 'feet' };

/* ---------------- saved progress (this device only; nothing about him leaves it) ---------------- */
const store = { get(k, d) { try { const v = localStorage.getItem('kd-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('kd-' + k, JSON.stringify(v)); } catch (e) {} } };
const gear = () => ({ wheels: store.get('best1', 0) >= 2, lamp: store.get('best2', 0) >= 2 });

const ui = $('#ui');
let W = null, lab = null, R = null, paused = false, last = 0, tAll = 0, camMode = 'drive', meter = GFX.meter();
const keys = {}, touch = { l: false, r: false, gas: false, brake: false };
const car = { x: START.x, z: START.z, h: START.h, v: 0 };
const say = (t) => S.speak(t);
const snd = (n, v) => K.sound(SND[n] || n, v == null ? 0.6 : v);
const loops = {};
function loopA(n) { if (loops[n]) return loops[n]; const a = new Audio('/sounds/' + n + '.mp3'); a.loop = true; a.volume = 0; loops[n] = a; return a; }
function setLoop(n, v) { const a = loopA(n), want = S.mute || paused ? 0 : v; a.volume = clamp(lerp(a.volume, want, 0.06), 0, 1);
  if (want > 0.01 && a.paused) { const p = a.play(); if (p && p.catch) p.catch(() => {}); } else if (want <= 0.01 && a.volume < 0.02 && !a.paused) a.pause(); }

/* ---------------- the title: the village and the three nights ---------------- */
function title() {
  K.hush(); R = null; paused = false; camMode = 'title'; W.mood(0); W.rain(0); W.flood(0);
  const best = [1, 2, 3].map((n) => store.get('best' + n, 0)), open = [true, best[0] >= 2, best[1] >= 2], g = gear();
  const lit = store.get('lit', 0);
  W.lanterns.flat().forEach((l, i) => { l.visible = i < lit; });
  const rec = Q.get('n') ? +Q.get('n') : open[2] && best[2] < 3 ? 3 : open[1] && best[1] < 3 ? 2 : 1;
  ui.innerHTML = `<div class="kd-title"><div class="kd-tcard">
      <h1>Kingdom Defense</h1><p class="kd-tline">A storm is coming. Measure, then build. Keep the village dry.</p>
      <div class="kd-nights" role="radiogroup" aria-label="Night">${B.NIGHTS.map((n, i) => `<button class="kd-night${n.id === rec ? ' on' : ''}" data-n="${n.id}" role="radio" aria-checked="${n.id === rec}" ${open[i] ? '' : 'disabled'}>
        <b>${esc(n.name)}</b><span>${['Area and edges, small', 'Bigger, two sides marked', 'Corners cut out'][i]}</span><i>${open[i] ? '★'.repeat(best[i]) + '☆'.repeat(3 - best[i]) : '2 stars on Night ' + i + ' opens it'}</i></button>`).join('')}</div>
      <p class="kd-gear">${lit ? '<span>🏮 ' + lit + ' lantern' + (lit === 1 ? '' : 's') + ' lit in the village</span>' : ''}${g.wheels ? '<span>Fast wheels</span>' : ''}${g.lamp ? '<span>Cart lantern</span>' : ''}</p>
      <button class="st-go" id="start">Start</button></div></div>`;
  ui.querySelectorAll('.kd-night').forEach((b) => b.onclick = () => { ui.querySelectorAll('.kd-night').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); });
  $('#start').onclick = () => { const n = +(ui.querySelector('.kd-night.on') || {}).dataset.n || 1; begin(n); };
}
let opened = false;
/* REV-ADV-KINGDOM SHOULD 4: the opening and the payoff show THIS village (its stream, houses and hills), drawn from the game's own 3D world, not a painting of somewhere else */
function villageShot(fallback) {
  try { const c = W.camera, p0 = c.position.clone(), q0 = c.quaternion.clone();
    c.position.set(-6, 24, 44); c.lookAt(2, 0, -14); W.renderer.render(W.scene, c);
    const url = W.renderer.domElement.toDataURL('image/jpeg', 0.86); c.position.copy(p0); c.quaternion.copy(q0); return url.length > 5000 ? url : fallback; }
  catch (e) { return fallback; } }
function begin(n) {
  if (!opened && !Q.get('skip')) { opened = true; K.opening({ title: 'Kingdom Defense', music: 'game-music-kingdom', scenes: [
    { bg: villageShot(PIC.open3), alt: 'Our village by the stream, under the hills', line: 'Our village sits by the stream, under the hills.' },
    { bg: PIC.open2, alt: 'A dark purple sky at dusk', line: 'Tonight a big storm comes. The stream will rise.' },
    { bg: PIC.open3, alt: 'Green hills and the town on the far hill', line: 'Measure each job. Build it exactly. Keep everyone dry!' }], onDone: () => run(n) }); }
  else run(n);
}

/* ---------------- a night ---------------- */
function run(n) {
  K.hush(); paused = false;
  const d = B.night(n, Q.get('seed') ? +Q.get('seed') + n : null), g = gear();
  R = { n, night: d.night, waves: d.waves, wave: 0, done: [false, false, false], cur: null, mode: 'drive', jobs: 0, first: 0, asked: 0, missedKinds: {}, sameMiss: {},
    extra: null, log: [], fast: g.wheels, lamp: g.lamp && n === 3, storm: 0 };
  S.mount({ grower: { label: 'Repairs', slots: 6 }, key: 'kingdom-' + n });
  Object.assign(car, { x: START.x, z: START.z, h: START.h, v: 0 }); camMode = 'drive'; camSnap = true;
  W.lanterns.flat().forEach((l) => { l.visible = false; }); W.siteG.flat().forEach((g) => g.clear());
  W.mood(n - 1); W.rain(n === 3 ? 0.25 : 0); W.flood(0);
  W.cart.getObjectByName('cart') && (W.cart.userData.lamp || addCartLamp());
  W.cart.userData.lampObj.visible = R.lamp;
  W.cartLoad('roof', 0);
  K.music.play('game-music-kingdom'); K.music.level(0);
  layout(); setWave(0);
  say(R.night.goal);
}
function addCartLamp() { const l = W.M['game-lantern-2'].clone(true); l.scale.setScalar(0.55); l.position.set(0.7, 0.6, 1.9); W.cart.add(l); W.cart.userData.lampObj = l; W.cart.userData.lamp = true;
  const pl = new THREE.PointLight(0xffd27a, 0, 22, 1.6); pl.position.set(0, 2.2, -3); W.cart.add(pl); W.cart.userData.light = pl; return l; }
function setWave(w) {
  R.wave = w; R.done = [false, false, false]; R.parts = [];
  const jobs = w < 2 ? R.waves[w] : R.extra;
  jobs.forEach((j, i) => { const si = w < 2 ? w : 0; R.parts[i] = j ? W.buildSite(si, siteIndex(j.kind), j) : null; });
  W.glows.flat().forEach((g) => { g.visible = false; });
  jobs.forEach((j) => { if (j) W.glows[w < 2 ? w : 0][siteIndex(j.kind)].visible = true; });
  if (w >= 2) R.done = R.done.map((x, i) => !jobs[i]);
  hud();
}
const siteIndex = (k) => ({ roof: 0, wall: 1, gate: 2 })[k];
function jobsNow() { return R.wave < 2 ? R.waves[R.wave] : R.extra; }
function siteOf(i) { return SITES[R.wave < 2 ? R.wave : 0][i]; }

/* ---------------- the screen ---------------- */
function layout() {
  ui.innerHTML = `<div class="kd-run">
      <div id="hud" class="kd-hud"></div>
      <div class="kd-top"><b id="nname"></b><span id="jobs"></span><button class="kd-pausebtn" id="pausebtn" aria-label="Pause">❚❚</button></div>
      <div class="kd-compass" id="compass" aria-hidden="true"><i>➤</i><span id="cdist"></span></div>
      <div class="kd-coach" id="coach" aria-live="polite"></div>
      <div class="kd-panel" id="panel" hidden></div>
      <div class="kd-touch" id="touch">
        <div class="kd-steer"><button data-k="l" aria-label="Steer left">◀</button><button data-k="r" aria-label="Steer right">▶</button></div>
        <div class="kd-pedals"><button data-k="brake" class="kd-brake">Brake</button><button data-k="gas" class="kd-gas">Gas</button></div>
      </div></div>`;
  ui.querySelectorAll('#touch button').forEach((b) => { const k = b.dataset.k, on = (v) => (e) => { e.preventDefault(); touch[k] = v; b.classList.toggle('on', v); };
    b.addEventListener('pointerdown', on(true)); b.addEventListener('pointerup', on(false)); b.addEventListener('pointerleave', on(false)); b.addEventListener('pointercancel', on(false)); });
  $('#pausebtn').onclick = () => pause(true);
  hud();
}
function hud() {
  const h = $('#hud'); if (!h || !R) return; h.innerHTML = S.hud(); S.wire();
  $('#nname').textContent = R.wave < 2 ? R.night.name : 'Once more';
  const jobs = jobsNow(), left = jobs.filter((j, i) => j && !R.done[i]).length;
  $('#jobs').textContent = R.mode === 'storm' ? 'The storm!' : left ? left + ' job' + (left === 1 ? '' : 's') + ' before the storm' : '';
}
function coach(t) { const c = $('#coach'); if (!c) return; c.textContent = t || ''; c.hidden = !t; }

/* ---------------- driving ---------------- */
let camSnap = true;
const camPos = new THREE.Vector3(), camAim = new THREE.Vector3(), wantP = new THREE.Vector3(), wantA = new THREE.Vector3();
function drive(dt) {
  const up = keys.ArrowUp || keys.KeyW || touch.gas, dn = keys.ArrowDown || keys.KeyS || touch.brake;
  const lt = keys.ArrowLeft || keys.KeyA || touch.l, rt = keys.ArrowRight || keys.KeyD || touch.r;
  const vmax = R && R.fast ? 11 : 8;
  if (up) car.v += 9 * dt; else if (dn) car.v -= (car.v > 0.2 ? 16 : 6) * dt; else car.v -= Math.sign(car.v) * Math.min(Math.abs(car.v), 5 * dt);
  car.v = clamp(car.v, -3.5, vmax);
  const turn = (lt ? 1 : 0) - (rt ? 1 : 0); car.h += turn * 1.9 * dt * Math.max(0.4, clamp(Math.abs(car.v) / 3, 0, 1)) * (car.v < -0.2 ? -1 : 1);   /* a cart turns a little even when nearly stopped, so he is never stuck facing a wall */
  car.x += Math.sin(car.h) * car.v * dt; car.z += Math.cos(car.h) * car.v * dt;
  /* bumps: houses, trees, rocks, the shed of a job; the edge of the valley */
  let hit = false;
  for (const s of W.solids) { const dx = car.x - s.x, dz = car.z - s.z, d = Math.hypot(dx, dz), r = s.r + 1.3; if (d < r && d > 0.001) { car.x = s.x + dx / d * r; car.z = s.z + dz / d * r; hit = true; } }
  if (R) jobsNow().forEach((j, i) => { if (!j || j.kind !== 'roof') return; const st = siteOf(i), r = Math.max(j.R, j.C) / 2 + 1.6, dx = car.x - st.x, dz = car.z - st.z, d = Math.hypot(dx, dz);
    if (d < r && d > 0.001) { car.x = st.x + dx / d * r; car.z = st.z + dz / d * r; hit = true; } });
  if (Math.abs(car.x) > BOUND || car.z > BOUND || car.z < -BOUND + 20) { car.x = clamp(car.x, -BOUND, BOUND); car.z = clamp(car.z, -BOUND + 20, BOUND); hit = true; }
  if (hit && Math.abs(car.v) > 2.5) { snd('bump', 0.35); car.v *= 0.35; } else if (hit) car.v *= 0.8;
  W.cart.position.set(car.x, 0, car.z); W.cart.rotation.y = car.h; W.wheels.forEach((w) => { w.rotation.x -= car.v * dt / 0.6; });
  W.cart.rotation.z = GFX.calm() ? 0 : Math.sin(tAll * 9) * 0.012 * Math.min(1, Math.abs(car.v) / 4);
}
function camera(dt) {
  const fw = new THREE.Vector3(Math.sin(car.h), 0, Math.cos(car.h)), port = W.camera.aspect < 0.9;
  if (camMode === 'drive' || camMode === 'lay') {
    const back = camMode === 'lay' ? 8 : 10 + (port ? 4 : 0), upH = camMode === 'lay' ? 11 : 5.6 + (port ? 3 : 0);
    wantP.set(car.x - fw.x * back, upH, car.z - fw.z * back); wantA.set(car.x + fw.x * 5, 0.8, car.z + fw.z * 5);
    if (camMode === 'lay' && R && R.cur) { const st = siteOf(siteIndex(R.cur.kind)); wantA.lerp(new THREE.Vector3(st.x, 0, st.z), 0.45); }
  } else if (camMode === 'build' || camMode === 'look') {
    const st = R.camAt; const j = R.cur, size = j ? (j.kind === 'roof' ? Math.max(j.R, j.C) : j.kind === 'wall' ? Math.max(j.L, j.W) : Math.max(j.ans + 3, j.H + 2, 7)) : 8;
    const h = 6 + size * (port ? 2.3 : 1.05);
    wantP.set(st.x + (j && j.kind === 'gate' ? 0 : -1), h, st.z + h * 0.82 + (port ? 2 : 0)); wantA.set(st.x + (j && j.kind === 'gate' ? -1.5 : 0) + (!port && camMode === 'build' ? size * 0.32 + 1.5 : 0), j && j.kind === 'gate' ? 1.4 : 0.6, st.z + (port ? size * 0.45 + 1 : 0));   /* the job sits left of the panel (above it on a phone) */
  } else if (camMode === 'sky') { wantP.set(-10, 46, 40); wantA.set(0, 0, -30);
  } else if (camMode === 'title') { const a = tAll * 0.05; wantP.set(Math.sin(a) * 70, 34, Math.cos(a) * 70); wantA.set(0, 0, -6); }
  const k = camSnap ? 1 : 1 - Math.exp(-(camMode === 'title' ? 2 : 4) * dt); camSnap = false;
  camPos.lerp(wantP, k); camAim.lerp(wantA, k); W.camera.position.copy(camPos); W.camera.lookAt(camAim);
}
/* the compass: the nearest open job */
function compass() {
  const c = $('#compass'); if (!c || !R) return; const jobs = jobsNow(); let best = null, bd = 1e9;
  jobs.forEach((j, i) => { if (!j || R.done[i]) return; const s = siteOf(i), d = Math.hypot(s.x - car.x, s.az - car.z); if (d < bd) { bd = d; best = s; } });
  const show = R.mode === 'drive' && best && bd > 9; c.hidden = !show; if (!show) return;
  /* REV-ADV-KINGDOM SHOULD 1: the arrow never points through a house: if the straight way is blocked within 24 m, it turns to the nearest clear way */
  const direct = Math.atan2(best.x - car.x, best.az - car.z), reach = Math.min(bd - 3, 24);
  const clear = (a) => { for (let d = 2; d <= reach; d += 1.5) { const x = car.x + Math.sin(a) * d, z = car.z + Math.cos(a) * d; if (W.solids.some((q) => q.r > 3 && Math.hypot(q.x - x, q.z - z) < q.r + 1.6)) return false; } return true; };
  let want = direct; if (!clear(direct)) for (let o = 0.17; o < 1.6; o += 0.17) { if (clear(direct + o)) { want = direct + o; break; } if (clear(direct - o)) { want = direct - o; break; } }
  const rel = want - car.h;
  c.querySelector('i').style.transform = `rotate(${(-rel * 180 / Math.PI - 90).toFixed(1)}deg)`; $('#cdist').textContent = best.name;
}
function arrive() {
  if (!R || R.mode !== 'drive') return; const jobs = jobsNow();
  jobs.forEach((j, i) => { if (!j || R.done[i] || R.mode !== 'drive') return; const s = siteOf(i);
    if (Math.hypot(s.x - car.x, s.az - car.z) < 3.8) openJob(i); });
}

/* ---------------- a job ---------------- */
function openJob(i) {
  const j = jobsNow()[i]; R.cur = j; R.curI = i; R.mode = 'build'; R.camAt = siteOf(i); camMode = 'build'; car.v = 0; R.dial = ''; R.tries = R.tries || {};
  W.glows.flat().forEach((g) => { g.visible = false; });
  if (!j.model) { if (!j.started) { j.started = true; R.asked++; S.item(); } }
  pinLabels(j, i); coach(''); hud();
  if (j.model) return watchMe(j, i);
  panel(j);
}
function pinLabels(j, i) {
  lab.clear(); const s = siteOf(i), V = (x, y, z) => new THREE.Vector3(s.x + x, y, s.z + z);
  const tag = (t, at, cls) => { const e = document.createElement('div'); e.className = 'kd-len ' + (cls || ''); e.textContent = t; lab.pin(e, at, { minPx: 30, scale: false, row: cls === 'kd-in' ? 'in' : undefined }); };   /* the two notch lengths never sit on each other */
  if (j.kind === 'roof') {
    if (!j.cut) { tag(j.C + ' ft', V(0, 2.6, j.R / 2 + 0.9)); tag(j.R + ' ft', V(-j.C / 2 - 1.1, 2.6, 0)); }
    else { tag(j.C + ' ft', V(0, 2.6, j.R / 2 + 0.9)); tag(j.R + ' ft', V(-j.C / 2 - 1.1, 2.6, 0)); tag((j.C - j.cut.c) + ' ft', V(-j.cut.c / 2, 2.6, -j.R / 2 - 0.9));
      tag((j.R - j.cut.r) + ' ft', V(j.C / 2 + 1.1, 2.6, j.cut.r / 2)); tag(j.cut.c + ' ft', V(j.C / 2 - j.cut.c / 2, 2.6, -j.R / 2 + j.cut.r - 0.8), 'kd-in'); tag(j.cut.r + ' ft', V(j.C / 2 - j.cut.c + 1.0, 2.6, -j.R / 2 + j.cut.r / 2), 'kd-in'); }
    if (j.marks) { R.parts[i].grid = grid(s, j); }
  } else if (j.kind === 'wall') {
    const L = j.L, Wd = j.W;
    if (j.labels === 'six') { const P = R.parts[i].corners; j.sides.forEach((len, k) => { const a = P[k], b = P[(k + 1) % P.length], mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
        const nx = Math.sign(Math.round(mx * 10) / 10 && (k === 1 || k === 3 ? 1 : 0) || 0); tag(len + ' ft', V(mx + (k === 1 ? 1.2 : k === 5 ? -1.2 : k === 3 ? 1.1 : 0), 0.4, mz + (k === 0 ? 1.1 : k === 4 ? -1.1 : k === 2 ? -0.9 : 0)), k === 2 || k === 3 ? 'kd-in' : ''); void nx; }); }
    else { tag(L + ' ft', V(0, 0.4, Wd / 2 + 1.1)); tag(Wd + ' ft', V(-L / 2 - 1.3, 0.4, 0)); if (j.labels === 'all') { tag(L + ' ft', V(0, 0.4, -Wd / 2 - 1.1)); tag(Wd + ' ft', V(L / 2 + 1.3, 0.4, 0)); } }
    if (j.marks) R.parts[i].slots.forEach((sl) => { sl.dot.material = sl.dot.material.clone(); sl.dot.material.opacity = 0.85; });
  } else {
    tag(j.A + ' boards', V(-6, 2.2, 3), 'kd-big'); tag(j.H + ' rows high', V(0, j.H + 1.3, 0)); W.setGate(R.parts[i], 0, j.H);
  }
}
function grid(s, j) {   /* Night 1: the board lines drawn faintly on the open roof, so he can see the rows */
  const g = new THREE.Group(), m = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }), y = 2.47, pts = [];
  for (let c = 0; c <= j.C; c++) pts.push(new THREE.Vector3(-j.C / 2 + c, y, -j.R / 2), new THREE.Vector3(-j.C / 2 + c, y, j.R / 2));
  for (let r = 0; r <= j.R; r++) pts.push(new THREE.Vector3(-j.C / 2, y, -j.R / 2 + r), new THREE.Vector3(j.C / 2, y, -j.R / 2 + r));
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), m)); g.position.set(s.x, 0, s.z); W.scene.add(g); return g;
}
function panel(j, model) {
  const p = $('#panel'); p.hidden = false; p.classList.remove('kd-mini');
  const verb = j.kind === 'gate' ? 'Set the plank' : 'Load', unit = UNIT[j.kind];
  p.innerHTML = `<div class="kd-ask"><b>${esc(siteOf(R.curI).name)}</b><p>${esc(j.ask)}</p><button class="kd-hear" aria-label="Hear it again">🔊</button></div>
    <div class="kd-dial" role="group" aria-label="${j.kind === 'gate' ? 'Plank width in feet' : 'How many to load'}">
      <button class="kd-step" data-d="-10" aria-label="10 less">−10</button><button class="kd-step" data-d="-1" aria-label="1 less">−1</button>
      <output id="dial" class="kd-num" tabindex="0" aria-live="polite">${R.dial || '?'}</output><span class="kd-unit">${unit}</span>
      <button class="kd-step" data-d="1" aria-label="1 more">+1</button><button class="kd-step" data-d="10" aria-label="10 more">+10</button></div>
    <div class="kd-go"><button class="st-go" id="go" ${R.dial ? '' : 'disabled'}>${verb}${R.dial ? ' ' + R.dial + (j.kind === 'gate' ? ' ft' : '') : ''}</button></div>`;
  p.querySelector('.kd-hear').onclick = () => say(j.say);
  p.querySelectorAll('.kd-step').forEach((b) => b.onclick = () => { if (model) return; const v = clamp((+R.dial || 0) + +b.dataset.d, 0, 199); setDial(v ? String(v) : ''); snd('click', 0.3); });
  $('#go').onclick = () => { if (!model) go(); };
  if (!model) say(j.say);
}
function setDial(v) { R.dial = String(v || ''); const o = $('#dial'), g = $('#go'), j = R.cur; if (!o) return; o.textContent = R.dial || '?';
  if (j && j.kind === 'gate' && R.parts[R.curI]) W.setGate(R.parts[R.curI], Math.min(+R.dial || 0, 30), j.H);   /* the plank stretches as he sets it; the posts slide to its ends */
  if (g) { g.disabled = !R.dial; g.textContent = (j.kind === 'gate' ? 'Set the plank' : 'Load') + (R.dial ? ' ' + R.dial + (j.kind === 'gate' ? ' ft' : '') : ''); } }

/* "Watch me" (Night 1, the first of each job): Reb Yona shows it, step by step; unpaid */
function watchMe(j, i) {
  panel(j, true); const p = $('#panel'), s = siteOf(i);
  const guide = W.put('game-guide', s.x - 3, s.z + 6, 0.4, 1.25); R.guide = guide;
  p.insertAdjacentHTML('afterbegin', '<div class="kd-watch"><b>Watch me</b> · Reb Yona the builder</div>');
  const ol = document.createElement('ol'); ol.className = 'demo kd-steps'; p.querySelector('.kd-ask').appendChild(ol);
  let k = 0; R.watch = { k: 0, of: j.how.length };
  const next = () => { if (!R || R.cur !== j) return; if (k < j.how.length) { const li = document.createElement('li'); li.textContent = j.how[k]; ol.appendChild(li); say(j.how[k]);
      R.watch.k = ++k; if (k === j.how.length - 1) setDial(String(j.ans)); later(GKIT_FAST() ? 0.3 : 2.6, next); }
    else { setDial(String(j.ans)); const g = $('#go'); if (g) { g.disabled = true; } later(0.6, () => build(j.ans, true)); } };
  later(0.4, next);
}
const GKIT_FAST = () => (window.GKIT_SPEED || 1) > 1;

/* the gold button: load, then build */
function go() {
  const j = R.cur, v = +R.dial; if (!v || R.mode !== 'build') return;
  snd('load', 0.5); $('#panel').hidden = true; R.log.push({ kind: j.kind, v, ans: j.ans, tries: j.tries || 0 }); build(v, false);
}
function build(v, model) {
  const j = R.cur, i = R.curI, parts = R.parts[i]; R.mode = 'anim'; R.anim = { v, model, t: 0, k: 0 };
  if (j.kind === 'roof') { W.cartLoad('roof', v); R.anim.left = v; R.anim.cells = parts.cells.slice(); R.anim.placed = []; coach(''); }
  else if (j.kind === 'wall') { W.cartLoad('wall', v); R.anim.left = v; lab.list.forEach((it) => { it.hide = true; }); if (model) { R.anim.auto = true; R.mode = 'lay'; camMode = 'lay'; const pn = $('#panel'); if (pn) pn.classList.add('kd-mini'); autoPath(j, i); }   /* REV-ADV-KINGDOM SHOULD 3: one line while his cart drives, so the bags show */ else { R.mode = 'lay'; camMode = 'lay'; coach('Drive round the edge. A bag drops on each foot.'); say('Drive round the edge. A bag drops on each foot.'); } }
  else { W.setGate(parts, v, j.H); snd('post', 0.6); R.anim.left = j.A; R.anim.need = v * j.H; R.anim.cells = []; for (let r = 0; r < j.H; r++) for (let c = 0; c < v; c++) R.anim.cells.push({ r, c, x: -v / 2 + c + 0.5, y: r + 0.55 }); R.anim.placed = []; }
  lab.list.forEach((it) => { if (it.el.classList.contains('kd-big') && j.kind === 'gate') it.hide = false; });
}
/* the roof and the gate fill row by row (each row a short beat, the count growing), from what he loaded */
function animate(dt) {
  const j = R.cur, a = R.anim, parts = R.parts[R.curI], st = siteOf(R.curI); if (!a) return;
  a.t += dt * (GKIT_FAST() ? 6 : 1); const every = 0.12;
  while (a.t > every) { a.t -= every;
    if (j.kind === 'roof') {
      if (a.left > 0 && a.cells.length) { const c = a.cells.shift(), b = W.M['game-board-2'].clone(true); b.position.set(c.x, parts.top, c.z); parts.g.add(b); a.placed.push(b); a.left--;
        snd(a.placed.length % 2 ? 'board' : 'board2', 0.35); W.cartLoad('roof', a.left);
        if (c.c === j.C - 1 || (j.cut && c.r >= j.R - j.cut.r && c.c === j.C - j.cut.c - 1)) coach('Row ' + (c.r + 1) + ': ' + a.placed.length + ' boards'); }
      else return finishBuild(a.left === 0 && !a.cells.length, a.cells.length ? 'hole' : a.left ? 'pile' : '', a);
    } else if (j.kind === 'gate') {
      if (a.left > 0 && a.cells.length) { const c = a.cells.shift(), b = W.M['game-board-2'].clone(true); b.rotation.x = Math.PI / 2; b.position.set(c.x, c.y, 0.05); parts.g.add(b); a.placed.push(b); a.left--;
        const pile = parts.pile; if (pile.children.length > a.left) pile.remove(pile.children[pile.children.length - 1]); snd(a.placed.length % 2 ? 'board' : 'board2', 0.35);
        if (c.c === a.v - 1) coach('Row ' + (c.r + 1) + ' of ' + j.H + ': ' + a.placed.length + ' boards'); }
      else return finishBuild(a.left === 0 && !a.cells.length, a.cells.length ? 'gap' : a.left ? 'pile' : '', a);
    }
  }
}
/* the wall: bags drop on each slot of the edge the cart passes (he drives); the guide's cart drives itself on "Watch me" */
function lay(dt) {
  const j = R.cur, a = R.anim, parts = R.parts[R.curI], st = siteOf(R.curI); if (!a) return;
  if (a.auto) followPath(dt);
  for (const sl of parts.slots) { if (sl.bag || a.left <= 0) continue; const d = Math.hypot(st.x + sl.x - car.x, st.z + sl.z - car.z);
    if (d < 2.3) { const b = W.M['game-sandbag-2'].clone(true); b.position.set(sl.x, 0, sl.z); b.rotation.y = sl.ry; parts.g.add(b); sl.bag = b; sl.dot.visible = false; a.left--;
      W.cartLoad('wall', a.left); snd(a.left % 2 ? 'bag' : 'bag2', 0.4); const n = parts.slots.filter((s) => s.bag).length; coach(n + ' bags down · ' + a.left + ' in the cart'); } }
  const empty = parts.slots.filter((s) => !s.bag).length;
  if (a.left <= 0 && empty) return finishBuild(false, 'gap', a);
  if (!empty) return finishBuild(a.left === 0, a.left ? 'pile' : '', a);
}
function autoPath(j, i) {   /* Watch me: the path just outside the edge, corner to corner */
  const st = siteOf(i), P = R.parts[i].corners, out = 1.2; const cx = P.reduce((s, p) => s + p[0], 0) / P.length, cz = P.reduce((s, p) => s + p[1], 0) / P.length;
  R.anim.path = P.concat([P[0]]).map((p) => ({ x: st.x + p[0] + Math.sign(p[0] - cx) * out, z: st.z + p[1] + Math.sign(p[1] - cz) * out }));
  const f = R.anim.path[0]; car.x = f.x; car.z = f.z + 3; R.anim.pk = 0;
}
function followPath(dt) {
  const a = R.anim, p = a.path[a.pk]; if (!p) return; const dx = p.x - car.x, dz = p.z - car.z, d = Math.hypot(dx, dz);
  if (d < 0.6) { a.pk++; return; } const want = Math.atan2(dx, dz); let dh = want - car.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
  car.h += clamp(dh, -3 * dt, 3 * dt); car.v = 4; car.x += Math.sin(car.h) * car.v * dt; car.z += Math.cos(car.h) * car.v * dt;
  W.cart.position.set(car.x, 0, car.z); W.cart.rotation.y = car.h; W.wheels.forEach((w) => { w.rotation.x -= car.v * dt / 0.6; });
}

/* the build is done: right (it holds), or the world shows the slip */
function finishBuild(ok, what, a) {
  const j = R.cur; R.anim = null; coach(''); car.v = 0; R.mode = 'result'; camMode = 'look'; R.camAt = siteOf(R.curI);
  if (j.model) { snd('done', 0.6); say('Now you!'); later(1.6, () => youNow(R.curI)); return; }
  if (ok) {
    j.ok = true; R.jobs++; if (!S.miss) R.first++;
    S.right($('#hud') || document.body, { what: WHAT[j.kind] }); snd('done', 0.7);
    const at = siteOf(R.curI); W.fx.sparks(new THREE.Vector3(at.x, 3, at.z), GFX.calm() ? 6 : 30);
    coach(j.kind === 'roof' ? j.ans + ' boards. The roof is closed!' : j.kind === 'wall' ? j.ans + ' bags. All the way round!' : j.H + ' rows of ' + j.ans + '. The gate is shut!');
    K.music.level(S.streak || 0); hud(); later(GKIT_FAST() ? 0.3 : 1.8, () => closeJob(true)); return;
  }
  /* a miss: the world shows it first */
  S.wrong($('#hud') || document.body); R.missedKinds[j.kind] = true; j.tries = (j.tries || 0) + 1;
  const v = R.log.length ? R.log[R.log.length - 1].v : 0, parts = R.parts[R.curI], st = siteOf(R.curI);
  if (what === 'hole' || what === 'gap') { const red = new THREE.MeshBasicMaterial({ color: 0xff5a4a, transparent: true, opacity: 0.6, depthWrite: false });
    (j.kind === 'wall' ? parts.slots.filter((s) => !s.bag).map((s) => [s.x, 0.25, s.z]) : (a.cells || []).map((c) => j.kind === 'roof' ? [c.x, parts.top + 0.05, c.z] : [c.x, c.y, 0.06])).forEach((p) => {
      const m = new THREE.Mesh(j.kind === 'gate' ? new THREE.PlaneGeometry(0.9, 0.9) : new THREE.PlaneGeometry(0.9, 0.9), red); if (j.kind !== 'gate') m.rotation.x = -Math.PI / 2; m.position.set(p[0], p[1], p[2]); parts.g.add(m); }); }
  if (what === 'pile' && j.kind !== 'gate') { const left = a.left || 0, m = j.kind === 'roof' ? 'game-board-2' : 'game-sandbag-2';
    for (let k = 0; k < Math.min(left, 20); k++) { const b = W.M[m].clone(true); b.position.set((j.kind === 'roof' ? -j.C / 2 - 2 : -j.L / 2 - 2.5) + (k % 3) * 0.4, 0.1 + Math.floor(k / 3) * (m === 'game-board-2' ? 0.1 : 0.4), (k % 2) * 0.5); parts.g.add(b); } }
  const line = B.why(j, v) + (what === 'pile' ? '' : '');
  const key = j.kind + ':' + line; R.sameMiss[key] = (R.sameMiss[key] || 0) + 1;
  later(GKIT_FAST() ? 0.1 : 0.9, () => {
    const h = K.miss({ line, host: $('.kd-run') || document.body, howTo: (hh) => howTo(j, hh), onGo: () => retry() });
    if (R.sameMiss[key] >= 2) { R.sameMiss[key] = 0; later(0.4, () => { if (K.state.miss && K.state.miss.open) { K.state.miss.how = true; howTo(j, h); } }); }   /* the same slip twice: the steps open by themselves */
  });
}
function howTo(j, h) {
  const d = document.createElement('div'); d.className = 'kd-how';
  d.innerHTML = '<h2>How to do it</h2><ol class="demo">' + j.how.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol><button class="st-go" id="howok">Got it</button>';
  const bar = document.querySelector('.gk-miss'); if (bar) bar.hidden = true;   /* one gold button on the screen */
  ui.appendChild(d); say(j.how.join(' ')); R.howOpen = true;
  d.querySelector('#howok').onclick = () => { d.remove(); R.howOpen = false; h.close(false); };
}
/* REV-ADV-KINGDOM SHOULD 2: right after Reb Yona shows a job, he does one of the same kind at the same place (new numbers), so his first own number comes in the first minute */
function youNow(i) {
  const old = R.cur; if (!old) return; let nj, t = 0;
  do { nj = B.make[old.kind](R.n, false); } while (++t < 40 && nj.ans === old.ans);
  nj.slips = nj.slips.filter((s, k, a) => s.v > 0 && s.v !== nj.ans && a.findIndex((q) => q.v === s.v) === k);
  jobsNow()[i] = nj; R.cur = nj; lab.clear(); W.cartLoad(old.kind, 0);
  if (R.guide) { W.scene.remove(R.guide); R.guide = null; }
  if (R.parts[i] && R.parts[i].grid) W.scene.remove(R.parts[i].grid); R.parts[i] = W.buildSite(R.wave < 2 ? R.wave : 0, i, nj);
  const s = siteOf(i); car.x = s.x; car.z = s.az; car.h = Math.PI; car.v = 0;
  openJob(i);
}
/* the same job again: clear what he built, the cart back by the job; practice now (unpaid) */
function retry() {
  const j = R.cur, i = R.curI;
  if (R.parts[i] && R.parts[i].grid) W.scene.remove(R.parts[i].grid); R.parts[i] = W.buildSite(R.wave < 2 ? R.wave : 0, i, j);
  const s = siteOf(i); car.x = s.x; car.z = s.az; car.h = Math.PI; car.v = 0;
  W.cartLoad(j.kind, 0); R.mode = 'build'; camMode = 'build'; R.dial = ''; pinLabels(j, i); panel(j);
}
function closeJob(ok) {
  const j = R.cur, i = R.curI; R.done[i] = true; R.cur = null; R.mode = 'drive'; camMode = 'drive'; lab.clear(); $('#panel').hidden = true; W.cartLoad('roof', 0);
  if (R.guide) { W.scene.remove(R.guide); R.guide = null; } if (R.parts[i] && R.parts[i].grid) { W.scene.remove(R.parts[i].grid); }
  const s = siteOf(i); car.x = s.x; car.z = s.az; car.h = Math.PI; car.v = 0;
  coach(''); hud();
  if (R.done.every(Boolean)) later(GKIT_FAST() ? 0.2 : 0.8, storm);
  else { W.glows.flat().forEach((g) => { g.visible = false; }); jobsNow().forEach((jj, k) => { if (jj && !R.done[k]) W.glows[R.wave < 2 ? R.wave : 0][k].visible = true; }); }
}

/* ---------------- the storm: rain, wind, the stream rising; each thing he built holds ---------------- */
function storm() {
  if (R.wave >= 2) return nightDone();
  R.mode = 'storm'; R.storm = 0; hud(); const w = R.wave, jobs = R.waves[w], fast = GKIT_FAST();
  W.mood(Math.min(3, R.n + 1)); W.rain(1); W.flood(0.4); snd('thunder', GFX.calm() ? 0.2 : 0.55); K.music.play('game-music-boss');
  R.cur = null; camMode = 'sky'; coach('Here comes the storm!'); say('Here comes the storm! The stream is rising.');   /* first the whole valley: dark sky, rain, the stream swelling */
  const stops = [0, 1, 2]; let k = 0;
  const show = () => { if (!R || R.mode !== 'storm') return; if (k >= stops.length) return calmAfter();
    const i = stops[k++]; R.camAt = SITES[w][i]; R.cur = jobs[i]; camMode = 'look'; W.flood(0.4 + 0.2 * k);
    later(fast ? 0.05 : 1.0, () => { if (!R || R.mode !== 'storm') return; const at = SITES[w][i]; W.fx.splash(new THREE.Vector3(at.x, 1.5, at.z), GFX.calm() ? 6 : 26);
      coach(HELD[jobs[i].kind]); say(HELD[jobs[i].kind]); W.lanterns[w][i].visible = true; snd('lamp', 0.5); });
    later(fast ? 0.25 : 3.0, show); };
  later(fast ? 0.2 : 3.2, show);
}
function calmAfter() {
  R.cur = null; W.rain(R.n === 3 ? 0.35 : 0.1); W.flood(0); W.mood(R.n - 1 + 0.4); K.music.play('game-music-kingdom'); coach('');
  const lit = Math.max(store.get('lit', 0), R.wave === 0 ? 3 : 6); store.set('lit', lit);
  if (R.wave === 0) { setWave(1); R.mode = 'drive'; camMode = 'drive'; say('The storm passed. Three new jobs!'); coach('Three new jobs!'); later(2, () => coach('')); hud(); return; }
  const missed = Object.keys(R.missedKinds);
  if (missed.length) { R.extra = ['roof', 'wall', 'gate'].map((k) => missed.indexOf(k) >= 0 ? Object.assign(B.make[k](R.n, false), { comeback: true }) : null);
    setWave(2); R.mode = 'drive'; camMode = 'drive'; say('One more try at a job you missed.'); coach('Once more: a job you missed, new numbers.'); hud(); return; }
  nightDone();
}
function nightDone() {
  R.mode = 'done'; camMode = 'title'; lab.clear(); coach(''); W.rain(0); W.mood(0.3); K.music.play(null);
  const of = R.asked || 1, frac = R.first / of, stars = frac >= 0.9 ? 3 : frac >= 0.65 ? 2 : 1;
  const was = store.get('best' + R.n, 0); if (stars > was) store.set('best' + R.n, stars);
  const g0 = R.n === 1 && was < 2 && stars >= 2 ? 'Fast wheels' : R.n === 2 && was < 2 && stars >= 2 ? 'Cart lantern' : '';
  R.earned = g0; if (g0) snd('gear', 0.6);
  K.payoff({ bg: villageShot(PIC.open3), alt: 'Our village, safe and dry after the storm', line: stars === 3 ? 'Every job right the first time. The village is dry!' : 'The village is dry. You kept everyone safe!', stars, go: 'Next', onDone: () => endCard(stars) });
}
function endCard(stars) {
  const back = Q.get('from') === 'lesson' || window.parent !== window;
  ui.innerHTML = '<div class="kd-end"><div class="kd-tcard"><h1>' + (stars === 3 ? 'All 3 stars!' : 'Night done') + '</h1>' + S.finish(stars) +
    '<p class="kd-tline">' + R.first + ' of ' + R.asked + ' jobs right the first time.</p>' + (R.earned ? '<p class="kd-earn">New: <b>' + esc(R.earned) + '</b>' + (R.earned === 'Fast wheels' ? ' (your cart drives faster)' : ' (it lights the road in the big storm)') + '</p>' : '') +
    (back ? '<button class="st-go" id="back">Back to the lesson</button><button class="kd-again" id="again">Play again</button>' : '<button class="st-go" id="again">Play again</button>') + '</div></div>';
  $('#again').onclick = () => title();
  if ($('#back')) $('#back').onclick = () => { K.hush(); window.parent.postMessage('half-done', location.origin); };
}

/* ---------------- pause ---------------- */
function pause(on) {
  if (!R || R.mode === 'done') return; paused = on; const old = $('#pause'); if (old) old.remove();
  if (on) { ui.insertAdjacentHTML('beforeend', '<div class="kd-pause" id="pause" role="dialog" aria-label="Paused"><div class="kd-tcard"><h1>Paused</h1><p class="kd-tline">Take your time. Nothing moves.</p><button class="st-go" id="resume">Keep going</button><button class="kd-again" id="quit">Choose a night</button></div></div>');
    $('#resume').onclick = () => pause(false); $('#quit').onclick = () => { paused = false; K.miss.close && document.querySelector('.gk-miss') && document.querySelector('.gk-miss').remove(); title(); }; $('#resume').focus(); }
  last = 0;
}

/* ---------------- timers that stop when paused ---------------- */
const timers = []; function later(s, f) { timers.push({ t: s, f }); }
function tickTimers(dt) { for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= dt; if (timers[i].t <= 0) { const f = timers[i].f; timers.splice(i, 1); f(); } } }

/* ---------------- input ---------------- */
addEventListener('keydown', (e) => {
  if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.mode !== 'done') { pause(!paused); e.preventDefault(); } return; }
  if (paused) return;
  if (R && R.mode === 'build' && R.cur && !R.cur.model && !document.querySelector('.gk-miss') && !R.howOpen) {
    if (/^(Digit|Numpad)[0-9]$/.test(e.code)) { const d = e.code.slice(-1); if ((R.dial + d).length <= 3) setDial(String(+(R.dial + d))); snd('click', 0.25); e.preventDefault(); return; }
    if (e.code === 'Backspace') { setDial(R.dial.slice(0, -1)); e.preventDefault(); return; }
    if ((e.code === 'Enter' || e.code === 'NumpadEnter') && R.dial) { go(); e.preventDefault(); return; }
    if (e.code === 'Minus' || e.code === 'NumpadSubtract') { setDial(String(Math.max(0, (+R.dial || 0) - 1) || '')); return; }
    if (e.code === 'Equal' || e.code === 'NumpadAdd') { setDial(String((+R.dial || 0) + 1)); return; }
  }
  if (/^(Arrow|Key[WASD]$|Space)/.test(e.code)) { keys[e.code === 'Space' ? 'ArrowUp' : e.code] = true; e.preventDefault(); }
});
addEventListener('keyup', (e) => { keys[e.code === 'Space' ? 'ArrowUp' : e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

/* ---------------- the frame loop ---------------- */
function step(dt, draw = true) {
  tAll += dt;
  if (!paused) {
    tickTimers(dt);
    if (R && (R.mode === 'drive' || (R.mode === 'lay' && !(R.anim && R.anim.auto)))) drive(dt);
    if (R && R.mode === 'drive') arrive();
    if (R && R.mode === 'anim') animate(dt);
    if (R && R.mode === 'lay') lay(dt);
    if (R && W.cart.userData.light) W.cart.userData.light.intensity = R.lamp ? 2.4 : 0;
    camera(dt); compass();
    document.body.classList.toggle('kd-building', !!(R && ['build', 'anim', 'result', 'storm'].indexOf(R.mode) >= 0));
    const moving = R && Math.abs(car.v) > 0.3 && (R.mode === 'drive' || R.mode === 'lay');
    setLoop(SND.rain, R && (R.mode === 'storm' || R.n === 3) ? (R.mode === 'storm' ? 0.5 : 0.18) : 0);
    setLoop(SND.wind, R && R.n >= 2 ? 0.12 + (R.mode === 'storm' ? 0.2 : 0) : 0);
    setLoop('game-sfx-step', 0);
    void moving;
  }
  if (draw) { lab.update(); W.tick(paused ? 0 : dt, tAll); } else W.tick(paused ? 0 : dt, tAll, true);
}
function frame(now) {
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now; meter.tick && meter.tick(now);
  if (!window.__kdManual) step(dt);
  requestAnimationFrame(frame);
}

/* ---------------- start ---------------- */
(async function () {
  W = await makeWorld({ canvas: $('#world') });
  lab = GFX.labels(W.camera, $('#labels'), { minPx: 26 });
  addCartLamp(); W.cart.userData.lampObj.visible = false;
  title(); requestAnimationFrame(frame);
  /* the tests drive the game through this (the real keys and buttons go through the same code) */
  window.__kingdom = { W, car, keys, meter, begin: (n) => { opened = true; run(n); }, step: (s, draw = true) => { const n = Math.ceil(s / 0.05); for (let k = 0; k < n; k++) step(0.05, draw && k === n - 1); },
    state: () => R && { mode: R.mode, n: R.n, wave: R.wave, done: R.done.slice(), first: R.first, asked: R.asked, jobs: R.jobs, cur: R.cur, curI: R.curI, dial: R.dial,
      x: car.x, z: car.z, h: car.h, v: car.v, paused, extra: !!R.extra, left: R.anim && R.anim.left, watch: R.watch, earned: R.earned,
      sites: jobsNow().map((j, i) => j && { kind: j.kind, x: siteOf(i).x, z: siteOf(i).az, done: R.done[i] }),
      slots: R.cur && R.cur.kind === 'wall' && R.parts[R.curI] ? R.parts[R.curI].slots.map((s) => ({ x: siteOf(R.curI).x + s.x, z: siteOf(R.curI).z + s.z, bag: !!s.bag })) : null },
    title, pause, setDial, go, storm: () => storm(), manual: (on) => { window.__kdManual = !!on; } };
})();
