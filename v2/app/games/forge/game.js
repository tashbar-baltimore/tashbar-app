/* v2/app/games/forge/game.js: WORDSMITH'S FORGE, the play (seat ADV-FORGE, 2026-12-25; GAMES-2-REBUILD.md adventure #13, Meir:
   "Wordsmith's Forge: Crafting adventure: roots/prefixes/suffixes/spelling construct equipment; use in distinct missions").
   He is the smith's helper. He walks the courtyard (arrows / WASD), and the villagers ask for what they need. Three jobs, three different
   things his hands do, and each one IS the word skill:
     BUILD  a villager says what he needs ("a word that means not safe"). He walks to the racks (front parts, base words, endings), takes the
            parts that mean it, and joins them at the anvil. Wrong parts forge the wrong word, and the villager says why.
     STAMP  a hot bar comes in: base + ending (happy + ly). He stamps the whole word, letter by letter, with the right change at the join.
     SPLIT  a broken tool comes in with a long word on it. He moves the chisel and cuts it at its joins (un | kind | ly).
   Each word forged right is carried to the chapter's repair and fitted: planks for the bridge, paddles for the mill wheel, stones for the
   village gate, lamps for the road. Four chapters from the Words Books units (bank.js). Chapter 1 starts with Reb Yona showing each kind once
   (Watch me, unpaid). A miss: the anvil shows what he made, one short line names the slip, How to do it shows the steps, and he does the
   same job again (practice, unpaid); the same slip twice opens the steps; a kind he missed comes back at the end with a new word.
   Earned gear changes play: Big tongs (after Chapter 1: carry three parts, not two) and Quick boots (after Chapter 2: he walks faster).
   Controls: arrows / WASD walk; at a rack, 1-6 take a part (Backspace puts the last one back); at the anvil Enter joins; stamping: type the
   letters, Backspace, Enter; splitting: left / right move the chisel, Space cuts, Enter checks. P / Esc pause (Esc only, while stamping: P is a letter). Touch: the buttons.
   Money: STAGE.right / STAGE.wrong only; the server sets every amount. */
import GFX from '../../stage/gfx-kit.js';
import { makeWorld, ANVIL, RACKS, FOLK, MACHINE, START, BOUND } from './world.js';
const THREE = GFX.THREE, { clamp, lerp } = GFX;
const S = window.STAGE, K = window.GKIT, B = window.FORGEBANK;
const $ = (q) => document.querySelector(q);
const Q = new URLSearchParams(location.search);
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FAST = () => (window.GKIT_SPEED || 1) > 1;
const PIC = { open1: '/pics/old-carpentry-workshop.webp', open2: '/pics/glowing-hot-metal-bar-mill.webp', open3: '/pics/game-race-pano-meadow.webp', end: '/pics/game-race-pano-meadow.webp' };
const SND = { click: 'game-sfx-click', take: 'sfx-slide-1', put: 'sfx-place-1', strike: 'game-sfx-stone-1', ring: 'sfx-bell-2', ring2: 'sfx-bell-3', fit: 'sfx-place-2', done: 'sfx-done-3', step: 'game-sfx-step', gear: 'sfx-level-2', water: 'game-sfx-water', sparkle: 'game-sfx-sparkle' };
/* (sound files named so v2/build.js copies them: /sounds/game-sfx-click.mp3 /sounds/sfx-slide-1.mp3 /sounds/sfx-place-1.mp3 /sounds/sfx-place-2.mp3 /sounds/game-sfx-stone-1.mp3
   /sounds/sfx-bell-2.mp3 /sounds/sfx-bell-3.mp3 /sounds/sfx-done-3.mp3 /sounds/game-sfx-step.mp3 /sounds/sfx-level-2.mp3 /sounds/game-sfx-water.mp3 /sounds/game-sfx-sparkle.mp3
   /sounds/game-music-play.mp3) */
const KIND = { build: 'Build', stamp: 'Stamp', split: 'Split' };
const PIECE = { bridge: 'plank', wheel: 'paddle', arch: 'stone', lamps: 'lamp' };
const COL = { pre: 'fg-pre', base: 'fg-base', suf: 'fg-suf' };

/* ---------------- saved progress (this device only; nothing about him leaves it) ---------------- */
const store = { get(k, d) { try { const v = localStorage.getItem('fg-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('fg-' + k, JSON.stringify(v)); } catch (e) {} } };
const gear = () => ({ tongs: store.get('best1', 0) >= 2, boots: store.get('best2', 0) >= 2 });
const fromUnit = () => { const u = Q.get('unit') || Q.get('skill'); if (!u) return 0;   /* a lesson link: ?skill=WS.G5.U21 (HALF) or ?unit=g5-ws21 */ const c = B.CH.find((ch) => ch.units.indexOf(u) >= 0); return c ? c.id : 0; };

const ui = $('#ui');
let W = null, lab = null, R = null, paused = false, last = 0, tAll = 0, camMode = 'title', camSnap = true;
const keys = {}, touch = { l: false, r: false, u: false, d: false };
const me = { x: START.x, z: START.z, h: START.h, v: 0 };
const say = (t) => S.speak(t);
const snd = (n, v) => K.sound(SND[n] || n, v == null ? 0.6 : v);

/* ---------------- the title: the forge and the four chapters ---------------- */
function title() {
  K.hush(); R = null; paused = false; camMode = 'title'; camSnap = true; lab && lab.clear(); W.machineReset(); hideRings(); W.snapMood(0);
  const best = B.CH.map((c) => store.get('best' + c.id, 0)), lessonCh = fromUnit(), open = B.CH.map((c, i) => i === 0 || best[i - 1] >= 2 || lessonCh === c.id), g = gear();
  const rec = lessonCh || (Q.get('ch') ? +Q.get('ch') : [3, 2, 1].map((i) => i).find((i) => open[i] && best[i] < 3) + 1 || 1);
  ui.innerHTML = `<div class="fg-title"><div class="fg-tcard">
      <h1>Wordsmith’s Forge</h1><p class="fg-tline">Forge the words the village needs. Every word fixes something.</p>
      <div class="fg-chs" role="radiogroup" aria-label="Chapter">${B.CH.map((c, i) => `<button class="fg-ch${c.id === rec ? ' on' : ''}" data-n="${c.id}" role="radio" aria-checked="${c.id === rec}" ${open[i] ? '' : 'disabled'}>
        <b>${esc(c.name)}</b><span>${['Fix the bridge', 'Fix the mill wheel', 'Fix the village gate', 'Light the road'][i]}</span><i>${open[i] ? '★'.repeat(best[i]) + '☆'.repeat(3 - best[i]) : '2 stars before it opens'}</i></button>`).join('')}</div>
      <p class="fg-gear">${g.tongs ? '<span>Big tongs</span>' : ''}${g.boots ? '<span>Quick boots</span>' : ''}</p>
      <button class="st-go" id="start">Start</button></div></div>`;
  ui.querySelectorAll('.fg-ch').forEach((b) => b.onclick = () => { ui.querySelectorAll('.fg-ch').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); });
  $('#start').onclick = () => { const n = +(ui.querySelector('.fg-ch.on') || {}).dataset.n || 1; begin(n); };
}
let opened = false;
function begin(n) {
  if (!opened && !Q.get('skip')) { opened = true; K.opening({ title: 'Wordsmith’s Forge', music: 'game-music-play', scenes: [
    { bg: PIC.open1, alt: 'An old workshop with tools on the walls', line: 'This is Reb Yona’s forge. You are his helper.' },
    { bg: PIC.open2, alt: 'A glowing hot metal bar', line: 'Here we forge words from their parts.' },
    { bg: PIC.open3, alt: 'Green hills and a village', line: 'Every word you forge fixes something in the village.' }], onDone: () => run(n) }); }
  else run(n);
}

/* ---------------- a chapter ---------------- */
function run(n) {
  K.hush(); paused = false; lab.clear();
  const d = B.round(n, Q.get('seed') ? +Q.get('seed') + n : null), g = gear();
  R = { n, ch: d.ch, rounds: d.rounds, round: 0, jobs: d.rounds[0].slice(), done: [false, false, false], at: [0, 1, 2], job: null, jobI: -1, mode: 'walk',
    carry: [], plate: false, cap: g.tongs ? 3 : 2, speed: g.boots ? 7.5 : 5.2, first: 0, asked: 0, right: 0, missed: {}, same: {}, extra: false, log: [], earned: '' };
  S.mount({ grower: { label: 'Repairs', slots: 6 }, key: 'forge-' + n });
  Object.assign(me, { x: START.x, z: START.z, h: START.h, v: 0 }); camMode = 'walk'; camSnap = true;
  W.machineReset(); W.snapMood(n - 1);
  K.music.play('game-music-play'); K.music.level(0);
  layout(); setRound(0); hangRacks(null);
  say(R.ch.goal); coach(R.ch.goal); later(4, () => { if (R && R.mode === 'walk' && !R.job) coach(''); });
}
function setRound(r) {
  R.round = r; R.jobs = r < 2 ? R.rounds[r].slice() : R.extraJobs; R.done = R.jobs.map((j) => !j);
  R.at = r === 0 ? [0, 1, 2] : r === 1 ? [3, 4, 5] : [1, 3, 5];   /* which villager holds each order */
  hud(); rings();
}
const jobFolk = (i) => FOLK[R.at[i]];
function hideRings() { W.folkRings.forEach((r) => { r.visible = false; }); for (const k in W.machRings) W.machRings[k].visible = false; W.anvilRing.visible = false; for (const k in W.rackRings) W.rackRings[k].visible = false; }
function rings() {
  hideRings(); if (!R) return;
  if (!R.job) R.jobs.forEach((j, i) => { if (j && !R.done[i]) W.folkRings[R.at[i]].visible = true; });
  else if (R.plate) W.machRings[R.ch.machine].visible = true;
  else if (R.job.kind === 'build' && R.carry.length < needCount()) { for (const k in W.rackRings) W.rackRings[k].visible = R.job.parts.some((p) => p.k === k); if (R.carry.length) W.anvilRing.visible = true; }
  else W.anvilRing.visible = true;
}
const needCount = () => R.job ? R.job.parts.length : 0;

/* ---------------- the screen ---------------- */
function layout() {
  ui.innerHTML = `<div class="fg-run">
      <div id="hud" class="fg-hud"></div>
      <div class="fg-top"><b id="cname"></b><span id="jobs"></span><button class="fg-pausebtn" id="pausebtn" aria-label="Pause">❚❚</button></div>
      <div class="fg-order" id="order" hidden></div>
      <div class="fg-compass" id="compass" aria-hidden="true"><i>➤</i><span id="cdist"></span></div>
      <div class="fg-coach" id="coach" aria-live="polite" hidden></div>
      <div class="fg-hands" id="handsbar" hidden></div>
      <div class="fg-panel" id="panel" hidden></div>
      <div class="fg-touch" id="touch">
        <div class="fg-pad"><button data-k="u" aria-label="Walk forward">▲</button><button data-k="l" aria-label="Turn left">◀</button><button data-k="d" aria-label="Walk back">▼</button><button data-k="r" aria-label="Turn right">▶</button></div>
      </div></div>`;
  ui.querySelectorAll('#touch button').forEach((b) => { const k = b.dataset.k, on = (v) => (e) => { e.preventDefault(); touch[k] = v; b.classList.toggle('on', v); };
    b.addEventListener('pointerdown', on(true)); b.addEventListener('pointerup', on(false)); b.addEventListener('pointerleave', on(false)); b.addEventListener('pointercancel', on(false)); });
  $('#pausebtn').onclick = () => pause(true);
  hud();
}
function hud() {
  const h = $('#hud'); if (!h || !R) return; h.innerHTML = S.hud(); S.wire();
  $('#cname').textContent = R.round < 2 ? 'Chapter ' + R.n + ': ' + R.ch.name : 'Once more';
  const left = R.jobs.filter((j, i) => j && !R.done[i]).length;
  $('#jobs').textContent = R.mode === 'wake' ? '' : W.pieces[R.ch.machine].length + ' of 6 ' + PIECE[R.ch.machine] + 's' + (left ? ' · ' + left + ' order' + (left === 1 ? '' : 's') + ' waiting' : '');
}
function coach(t) { const c = $('#coach'); if (!c) return; c.textContent = t || ''; c.hidden = !t; }
function orderCard() {
  const o = $('#order'); if (!o) return; const j = R && R.job;
  if (!j || R.mode === 'wake') { o.hidden = true; return; }
  const who = R.jobI >= 0 ? jobFolk(R.jobI).name : 'Reb Yona';
  o.hidden = false;
  o.innerHTML = `<b>${esc(who)}</b><span>${j.kind === 'build' ? esc(j.need) : j.kind === 'stamp' ? 'Stamp: <em>' + esc(j.parts.map((p) => p.t).join(' + ')) + '</em>' : 'Cut it into its parts: <em>' + esc(j.word) + '</em>'}</span>` +
    (R.plate ? `<i>Take it to ${esc(MACHINE[R.ch.machine].name.toLowerCase())}.</i>` : '');
}
function handsBar() {
  const h = $('#handsbar'); if (!h) return;
  if (!R || (!R.carry.length && !R.plate) || R.mode !== 'walk') { h.hidden = true; return; }
  h.hidden = false;
  h.innerHTML = R.plate ? '<span class="fg-chip fg-gold">' + esc(R.job.word) + '</span>' : 'In your hands: ' + R.carry.map((p) => '<span class="fg-chip ' + COL[p.k] + '">' + esc(p.t) + '</span>').join('') + '<em>' + R.carry.length + ' of ' + R.cap + '</em>';
}

/* ---------------- the racks: bars hang on the pegs with their part pinned on them ---------------- */
let rackLabels = [];
function hangRacks(job) {
  rackLabels.forEach((it) => lab.drop(it)); rackLabels = [];
  const all = job && job.racks ? job.racks : (() => { const r = B.rackFor(R.ch); return { pre: r.pre.slice(0, 6), base: r.base.slice(0, 6), suf: r.suf.slice(0, 6) }; })();
  for (const k in RACKS) { const rk = W.racks[k]; rk.g.clear(); rk.bars = [];
    rk.g.updateMatrixWorld(true);
    (all[k] || []).slice(0, 6).forEach((p, i) => { const b = W.M['game-bar-2'].clone(true); b.rotation.z = Math.PI / 2; b.position.set(-1.0 + i * 0.4, 0.9, 0.1); rk.g.add(b);
      const e = document.createElement('button'); e.className = 'fg-part ' + COL[k]; e.innerHTML = '<i>' + (i + 1) + '</i>' + esc(p.t); e.setAttribute('aria-label', 'Take ' + p.t);
      e.onclick = () => take(k, i);
      const at = new THREE.Vector3(-1.0 + i * 0.4, 1.75 + (i % 2) * 0.32, 0.2).applyMatrix4(rk.g.matrixWorld);
      const it = lab.pin(e, at, { minPx: 30, row: 'rack-' + k, tap: true }); it.part = p; it.rk = k; it.ri = i; it.bar = b; rackLabels.push(it); rk.bars.push({ p, b, it }); }); }
}
function nearRack() { for (const k in RACKS) { const r = RACKS[k], fx = r.x + Math.sin(r.ry) * 1.8, fz = r.z + Math.cos(r.ry) * 1.8; if (Math.hypot(me.x - fx, me.z - fz) < 2.0) return k; } return null; }
function take(k, i) {
  if (!R || paused || R.mode !== 'walk' || !R.job || R.job.kind !== 'build' || R.plate || nearRack() !== k) { if (R && R.mode === 'walk' && nearRack() !== k) coach('Walk up to the ' + RACKS[k].name.toLowerCase() + ' rack.'); return; }
  const bar = W.racks[k].bars[i]; if (!bar || bar.taken) return;
  if (R.carry.length >= R.cap) { coach('Your hands are full. Go to the anvil.'); return; }
  bar.taken = true; bar.b.visible = false; bar.it.el.classList.add('fg-gone');
  R.carry.push(Object.assign({}, bar.p, { from: bar })); snd('take', 0.5); showHands(); handsBar(); rings();
  coach(bar.p.t + (bar.p.mean ? ' means ' + bar.p.mean + '.' : '.'));
}
function putBack() { const p = R.carry.pop(); if (!p) return; p.from.taken = false; p.from.b.visible = true; p.from.it.el.classList.remove('fg-gone'); snd('put', 0.4); showHands(); handsBar(); rings(); }
function showHands() { W.hands.clear();
  if (R && R.plate) { const b = W.M['game-bar-2'].clone(true); b.scale.set(0.9, 1.4, 1.6); heat(b, 0xffc23a, 1.2); W.hands.add(b); return; }
  if (R && (R.job && (R.job.kind !== 'build') && R.mode === 'walk' && !R.atAnvil)) { const b = W.M['game-bar-2'].clone(true); b.scale.set(0.9, 1.2, 1.2); heat(b, R.job.kind === 'stamp' ? 0xff6a1a : 0x000000, R.job.kind === 'stamp' ? 1.0 : 0); W.hands.add(b); return; }
  (R ? R.carry : []).forEach((p, i) => { const b = W.M['game-bar-2'].clone(true); b.scale.set(0.8, 1, 1); b.position.set(0, i * 0.16, 0); W.hands.add(b); }); }
function heat(obj, color, k) { obj.traverse((c) => { if (c.isMesh) { c.material = c.material.clone(); c.material.emissive = new THREE.Color(color); c.material.emissiveIntensity = k; } }); }

/* ---------------- walking ---------------- */
function walk(dt) {
  const up = keys.ArrowUp || keys.KeyW || touch.u, dn = keys.ArrowDown || keys.KeyS || touch.d, lt = keys.ArrowLeft || keys.KeyA || touch.l, rt = keys.ArrowRight || keys.KeyD || touch.r;
  const want = up ? R.speed : dn ? -2.4 : 0; me.v = lerp(me.v, want, clamp(dt * 8, 0, 1));
  me.h += ((lt ? 1 : 0) - (rt ? 1 : 0)) * 2.6 * dt;
  me.x += Math.sin(me.h) * me.v * dt; me.z += Math.cos(me.h) * me.v * dt;
  for (const s of W.solids) { const dx = me.x - s.x, dz = me.z - s.z, d = Math.hypot(dx, dz), r = s.r + 0.45; if (d < r && d > 0.001) { me.x = s.x + dx / d * r; me.z = s.z + dz / d * r; } }
  me.x = clamp(me.x, -BOUND, 31.5); me.z = clamp(me.z, -BOUND, BOUND + 6);
  if (me.x > 22.5 && me.x < 31.5 && (Math.abs(me.z - MACHINE.bridge.z) > 2.2 || W.pieces.bridge.length < 6)) me.x = 22.5;   /* the stream: only the bridge crosses it */
  if (me.z < -12.4 && Math.abs(me.x) < 8.3) me.z = -12.4;   /* the forge's back wall */
  placeBoy(dt);
}
function placeBoy(dt) {
  W.boy.position.set(me.x, 0, me.z); W.boy.rotation.y = me.h;
  const sw = Math.abs(me.v) > 0.3 && !GFX.calm() ? Math.sin(tAll * 11) * 0.5 : 0; W.arms.forEach((a, i) => { a.rotation.x = R && (R.carry.length || R.plate) ? -1.1 : (i % 2 ? sw : -sw); });
  W.boy.position.y = Math.abs(me.v) > 0.3 && !GFX.calm() ? Math.abs(Math.sin(tAll * 11)) * 0.05 : 0;
  stepT -= dt * Math.abs(me.v); if (stepT < 0) { stepT = 1.6; snd('step', 0.18); }
}
let stepT = 0;
const camPos = new THREE.Vector3(), camAim = new THREE.Vector3(), wantP = new THREE.Vector3(), wantA = new THREE.Vector3();
function camera(dt) {
  const port = W.camera.aspect < 0.9, fw = new THREE.Vector3(Math.sin(me.h), 0, Math.cos(me.h));
  if (camMode === 'walk') { const rk = R && R.job && R.job.kind === 'build' && !R.plate ? nearRack() : null;
    if (rk) { const r = RACKS[rk], nx = Math.sin(r.ry), nz = Math.cos(r.ry); wantP.set(r.x + nx * (port ? 10 : 5.4), port ? 5.6 : 3.4, r.z + nz * (port ? 10 : 5.4)); wantA.set(r.x, port ? 0.9 : 1.4, r.z); }
    else { const back = port ? 8.5 : 6.5, up = port ? 5.6 : 4.0; wantP.set(me.x - fw.x * back, up, me.z - fw.z * back); wantA.set(me.x + fw.x * 3, 1.1, me.z + fw.z * 3); } }
  else if (camMode === 'anvil') { if (port) { wantP.set(ANVIL.x, 5.8, ANVIL.z + 5.6); wantA.set(ANVIL.x, W.ANVIL_TOP - 1.3, ANVIL.z + 0.4); } else { wantP.set(ANVIL.x - 0.9, 3.2, ANVIL.z + 3.9); wantA.set(ANVIL.x + 1.1, W.ANVIL_TOP, ANVIL.z); } }   /* the anvil sits left of the panel (above it on a phone) */
  else if (camMode === 'machine') { const m = MACHINE[R.ch.machine], c = W.mach[R.ch.machine].g.position; wantP.set(m.x - 6, 7, m.z + 12); wantA.set(c.x, 1.5, c.z); if (R.ch.machine === 'lamps') { wantP.set(1, 9, 40); wantA.set(0, 1.5, 16); } }
  else if (camMode === 'title') { const a = tAll * 0.06; wantP.set(Math.sin(a) * 26, 14, 4 + Math.cos(a) * 26); wantA.set(0, 1, -2); }
  const k = camSnap ? 1 : 1 - Math.exp(-(camMode === 'title' ? 2 : 4.5) * dt); camSnap = false;
  camPos.lerp(wantP, k); camAim.lerp(wantA, k); W.camera.position.copy(camPos); W.camera.lookAt(camAim);
}
/* the compass: where to go next */
function target() {
  if (!R || R.mode !== 'walk') return null;
  if (!R.job) { let best = null, bd = 1e9; R.jobs.forEach((j, i) => { if (!j || R.done[i]) return; const f = jobFolk(i), d = Math.hypot(f.x - me.x, f.z + 1.3 - me.z); if (d < bd) { bd = d; best = { x: f.x, z: f.z + 1.3, name: f.name }; } }); return best; }
  if (R.plate) return MACHINE[R.ch.machine];
  if (R.job.kind === 'build' && R.carry.length < needCount()) { let best = null, bd = 1e9; for (const k in RACKS) { if (!R.job.parts.some((p) => p.k === k)) continue; const r = RACKS[k], fx = r.x + Math.sin(r.ry) * 1.8, fz = r.z + Math.cos(r.ry) * 1.8, d = Math.hypot(fx - me.x, fz - me.z); if (d < bd) { bd = d; best = { x: fx, z: fz, name: r.name }; } } return best; }
  return { x: ANVIL.x, z: ANVIL.z + 1.8, name: 'The anvil' };
}
function compass() {
  const c = $('#compass'); if (!c || !R) return; const t = target(); const d = t ? Math.hypot(t.x - me.x, t.z - me.z) : 0;
  const show = !!t && d > 3; c.hidden = !show; if (!show) return;
  const rel = Math.atan2(t.x - me.x, t.z - me.z) - me.h; c.querySelector('i').style.transform = `rotate(${(-rel * 180 / Math.PI - 90).toFixed(1)}deg)`; $('#cdist').textContent = t.name;
}
function arrive() {
  if (!R || R.mode !== 'walk') return;
  if (!R.job) { R.jobs.forEach((j, i) => { if (!j || R.done[i] || R.job) return; const f = jobFolk(i); if (Math.hypot(f.x - me.x, f.z + 1.3 - me.z) < 1.9) takeOrder(i); }); return; }
  if (R.plate) { const m = MACHINE[R.ch.machine]; if (Math.hypot(m.x - me.x, m.z - me.z) < 2.6) fit(); return; }
  if (Math.hypot(ANVIL.x - me.x, ANVIL.z + 1.8 - me.z) < 1.4) { if (!R.nearAnvil) { R.nearAnvil = true; atAnvil(); } } else R.nearAnvil = false;
}

/* ---------------- an order ---------------- */
function takeOrder(i) {
  const j = R.jobs[i]; R.job = j; R.jobI = i; R.carry = []; R.plate = false; R.tries = 0; me.v = 0;
  const f = jobFolk(i), m = W.folk[R.at[i]]; m.rotation.y = Math.atan2(me.x - f.x, me.z - f.z);
  if (j.watch) return watchMe(j, i);
  if (!j.started) { j.started = true; R.asked++; S.item(); }
  snd('click', 0.4);
  const line = j.kind === 'build' ? j.need : j.kind === 'stamp' ? 'My bar needs its word. Stamp it at the anvil!' : 'My tool broke. Cut the word into its parts!';
  say(line); coach(j.kind === 'build' ? 'Take the parts from the racks.' : 'Take it to the anvil.');
  hangRacks(j.kind === 'build' ? j : null); orderCard(); handsBar(); showHands(); rings(); hud();
}
function atAnvil() {
  const j = R.job; if (!j || R.plate) return;
  if (j.kind === 'build') { if (!R.carry.length) { coach('First take the parts from the racks.'); return; } openPanel('build'); }
  else openPanel(j.kind);
}

/* the anvil: the bar lies on it, its letters pinned along it */
let anvilBar = null, letterTags = [], chisel = null;
function anvilShow(word, color, kInt) {
  anvilClear(); const n = Math.max(word.length, 3), len = n * 0.24 + 0.3;
  anvilBar = W.M['game-bar-2'].clone(true); anvilBar.scale.set(len, 1.3, 1.6); anvilBar.position.set(ANVIL.x - 0.05, W.ANVIL_TOP, ANVIL.z + 0.02); heat(anvilBar, color, kInt); W.scene.add(anvilBar);
  anvilBar.userData.len = len; return anvilBar; }
const letterX = (i, n) => ANVIL.x - 0.05 - (n * 0.24) / 2 + 0.12 + i * 0.24;
function pinLetters(word, cls) {
  letterTags.forEach((t) => lab.drop(t)); letterTags = [];
  word.split('').forEach((ch, i) => { const e = document.createElement('div'); e.className = 'fg-let ' + (cls ? cls(i) : ''); e.textContent = ch;
    letterTags.push(lab.pin(e, new THREE.Vector3(letterX(i, word.length), W.ANVIL_TOP + 0.3, ANVIL.z + 0.2), { minPx: 34, scale: false })); }); }
function anvilClear() { if (anvilBar) { W.scene.remove(anvilBar); anvilBar = null; } letterTags.forEach((t) => lab.drop(t)); letterTags = []; if (chisel) { W.scene.remove(chisel); chisel = null; } }

function openPanel(kind) {
  const j = R.job; R.mode = kind; R.atAnvil = true; camMode = 'anvil'; me.v = 0; standAtAnvil(); showHands(); coach(''); handsBar();
  const p = $('#panel'); p.hidden = false;
  if (kind === 'build') {
    const sorted = sortParts(R.carry);
    anvilShow(sorted.map((q) => q.t).join(''), 0xff6a1a, 0.9); pinLetters('', null);
    p.innerHTML = `<h2>${esc(j.need)}</h2><div class="fg-join">${sorted.map((q) => '<span class="fg-chip ' + COL[q.k] + '">' + esc(q.t) + '</span>').join('<b>+</b>')}</div>
      <button class="st-go" id="join">Join them</button><button class="fg-link" id="back">Go back to the racks</button>`;
    $('#join').onclick = () => joinBuild(); $('#back').onclick = () => leaveAnvil();
    say('Join them?');
  } else if (kind === 'stamp') {
    R.typed = ''; anvilShow(j.word, 0xff6a1a, 1.0); pinStamp();
    p.innerHTML = `<h2>Stamp the word: ${esc(j.parts.map((q) => q.t).join(' + '))}</h2><div class="fg-typed" id="typed" aria-live="polite"></div>
      <div class="fg-keys" id="fgkeys">${'abcdefghijklmnopqrstuvwxyz'.split('').map((c) => '<button data-c="' + c + '">' + c + '</button>').join('')}<button data-c="del" class="fg-wide" aria-label="Rub out">⌫</button></div>
      <button class="st-go" id="stampgo" disabled>Done</button>`;
    p.querySelectorAll('#fgkeys button').forEach((b) => b.onclick = () => stampKey(b.dataset.c));
    $('#stampgo').onclick = () => checkStamp(); stampShow();
    say('Stamp ' + j.parts.map((q) => q.t).join(' plus ') + '.');
  } else {
    R.cuts = []; R.chi = 1; anvilShow(j.word, 0x000000, 0); pinLetters(j.word, null);
    chisel = W.M['game-chisel-2'].clone(true); chisel.scale.setScalar(0.9); W.scene.add(chisel); placeChisel();
    p.innerHTML = `<h2>Cut <em>${esc(j.word)}</em> into its parts.</h2><p class="fg-small">${j.parts.length} parts: ${j.parts.length - 1} cut${j.parts.length > 2 ? 's' : ''}.</p>
      <div class="fg-cutpad"><button id="cl" aria-label="Chisel left">◀</button><button id="cut" class="fg-cutbtn">Cut</button><button id="cr" aria-label="Chisel right">▶</button></div>
      <button class="st-go" id="splitgo" disabled>Done</button>`;
    $('#cl').onclick = () => moveChisel(-1); $('#cr').onclick = () => moveChisel(1); $('#cut').onclick = () => cutHere(); $('#splitgo').onclick = () => checkSplit();
    say('Find the base word. Cut around it.');
  }
  orderCard(); hud();
}
function leaveAnvil() { R.mode = 'walk'; handsBar(); R.atAnvil = false; camMode = 'walk'; $('#panel').hidden = true; anvilClear(); me.z = ANVIL.z + 3.4; me.h = 0; R.nearAnvil = true; showHands(); rings(); }
function standAtAnvil() { me.x = ANVIL.x + 1.35; me.z = ANVIL.z + 0.7; me.h = Math.atan2(ANVIL.x - me.x, ANVIL.z - me.z); me.v = 0; placeBoy(0); }   /* beside the anvil, so the camera sees the bar */
const ORDER = { pre: 0, base: 1, suf: 2 };
const sortParts = (a) => a.slice().sort((x, y) => ORDER[x.k] - ORDER[y.k] || a.indexOf(x) - a.indexOf(y));

/* BUILD: the parts he brought join into a word */
function joinBuild() {
  const j = R.job, got = sortParts(R.carry), word = got.map((q) => q.t).join(''), ok = word === j.word;
  $('#panel').hidden = true; R.mode = 'forging';
  hammer(3, () => { anvilShow(word, ok ? 0xffc23a : 0x8a2a1a, ok ? 1.1 : 0.7); pinLetters(word, ok ? () => 'fg-ok' : (i) => 'fg-bad');
    R.log.push({ word: j.word, kind: 'build', got: word });
    if (ok) return rightJob(word);
    missJob(B.why(j, got), () => { R.carry.forEach((q) => { q.from.taken = false; q.from.b.visible = true; q.from.it.el.classList.remove('fg-gone'); }); R.carry = []; leaveAnvil(); coach('Take the parts again.'); handsBar(); }); });
}
/* STAMP: he types the whole word; each letter is stamped onto the hot bar */
function pinStamp() { const j = R.job; pinLetters(j.word.replace(/./g, ' '), () => 'fg-slot'); }
function stampShow() { const t = R.typed, j = R.job; letterTags.forEach((it, i) => { it.el.textContent = t[i] || ''; it.el.className = 'fg-let gfx-label ' + (t[i] ? 'fg-ok' : 'fg-slot'); });
  const ty = $('#typed'); if (ty) ty.textContent = t || ' '; const g = $('#stampgo'); if (g) g.disabled = !t.length; }
function stampKey(c) { if (!R || R.mode !== 'stamp') return; if (c === 'del') R.typed = R.typed.slice(0, -1); else if (R.typed.length < R.job.word.length + 3) { R.typed += c; snd('strike', 0.25); W.fx.sparks(new THREE.Vector3(letterX(Math.min(R.typed.length - 1, R.job.word.length - 1), R.job.word.length), W.ANVIL_TOP + 0.15, ANVIL.z), GFX.calm() ? 2 : 6); }
  const n = Math.max(R.job.word.length, R.typed.length); if (letterTags.length !== n) pinLetters(' '.repeat(n), () => 'fg-slot');
  stampShow(); }
function checkStamp() {
  const j = R.job, t = R.typed, ok = t === j.word; $('#panel').hidden = true; R.mode = 'forging'; R.log.push({ word: j.word, kind: 'stamp', got: t });
  hammer(2, () => { anvilShow(ok ? j.word : t, ok ? 0xffc23a : 0x8a2a1a, ok ? 1.1 : 0.7);
    pinLetters(ok ? j.word : t, ok ? () => 'fg-ok' : (i) => (t[i] === j.word[i] ? 'fg-ok' : 'fg-bad'));
    if (ok) return rightJob(j.word);
    missJob(B.why(j, t), () => { openPanel('stamp'); }); });
}
/* SPLIT: the chisel sits between two letters; a cut there splits the bar */
function placeChisel() { if (!chisel) return; const n = R.job.word.length, x = (letterX(R.chi - 1, n) + letterX(R.chi, n)) / 2; chisel.position.set(x, W.ANVIL_TOP + 0.2, ANVIL.z + 0.02); }
function moveChisel(d) { if (!R || R.mode !== 'split') return; R.chi = clamp(R.chi + d, 1, R.job.word.length - 1); placeChisel(); snd('click', 0.2); }
function cutHere() { if (!R || R.mode !== 'split') return; const i = R.cuts.indexOf(R.chi);
  if (i >= 0) R.cuts.splice(i, 1); else { R.cuts.push(R.chi); snd('strike', 0.5); W.fx.sparks(chisel.position.clone(), GFX.calm() ? 3 : 14); }
  const word = R.job.word, cuts = R.cuts.slice().sort((a, b) => a - b);
  letterTags.forEach((it, k) => { const shift = cuts.filter((c) => c <= k).length; it.at.x = letterX(k, word.length) + shift * 0.12 - cuts.length * 0.06; it.el.classList.toggle('fg-cutL', cuts.indexOf(k) >= 0); });
  $('#splitgo').disabled = !R.cuts.length; }
function checkSplit() {
  const j = R.job, cuts = R.cuts.slice().sort((a, b) => a - b), ok = cuts.length === j.cuts.length && cuts.every((c, i) => c === j.cuts[i]);
  $('#panel').hidden = true; R.mode = 'forging'; R.log.push({ word: j.word, kind: 'split', got: cuts.join(',') });
  const pieces = []; let a = 0; cuts.concat([j.word.length]).forEach((c) => { pieces.push(j.word.slice(a, c)); a = c; });
  hammer(1, () => { if (chisel) { W.scene.remove(chisel); chisel = null; }
    if (ok) { pinLetters(j.word, (i) => 'fg-' + (j.parts[pieceOf(i, cuts)] || {}).k); coach(j.parts.map((p) => p.t + (p.k === 'base' ? ' (base word)' : '')).join(' | ')); return rightJob(pieces.join(' | ')); }
    pinLetters(j.word, (i) => 'fg-bad'); missJob(B.why(j, cuts), () => { openPanel('split'); }); });
}
const pieceOf = (i, cuts) => cuts.filter((c) => c <= i).length;
function hammer(n, then) { let k = 0; const hit = () => { if (!R) return; snd('strike', 0.6); W.fx.sparks(new THREE.Vector3(ANVIL.x, W.ANVIL_TOP + 0.2, ANVIL.z), GFX.calm() ? 4 : 22);
  if (++k < n) later(FAST() ? 0.02 : 0.32, hit); else later(FAST() ? 0.05 : 0.45, then); }; hit(); }

/* right: the word glows gold; it is his to carry to the repair */
function rightJob(word) {
  const j = R.job; R.mode = 'result'; j.ok = true; R.right++; const firstTry = !R.tries; if (firstTry) R.first++;
  S.right($('#hud') || document.body, { what: j.word }); snd('ring', 0.6); K.music.level(S.streak || 0); hud();
  coach(j.kind === 'split' ? coachText() : j.word + '!'); say(j.word + '!');
  later(FAST() ? 0.1 : 1.4, () => { anvilClear(); $('#panel').hidden = true; R.atAnvil = false; R.carry = []; camMode = 'walk'; R.mode = 'walk'; me.z = ANVIL.z + 3.0; me.h = 0;
    if (R.round >= 2 || W.pieces[R.ch.machine].length >= 6) { finishJob(); return; }
    R.plate = true; showHands(); handsBar(); orderCard(); rings();  coach('Take it to ' + MACHINE[R.ch.machine].name.toLowerCase() + '.'); });
}
const coachText = () => R.job.parts.map((p) => p.t).join(' | ');
function missJob(line, again) {
  const j = R.job; R.mode = 'result'; R.tries++; R.missed[j.kind] = true; S.wrong($('#hud') || document.body); snd('strike', 0.3);
  R.lastLine = line;
  const key = j.kind + ':' + line; R.same[key] = (R.same[key] || 0) + 1;
  later(FAST() ? 0.1 : 0.9, () => {
    const h = K.miss({ line, host: $('.fg-run') || document.body, howTo: (hh) => howTo(j, hh), onGo: () => { anvilClear(); again(); } });
    if (R.same[key] >= 2) { R.same[key] = 0; later(0.4, () => { if (K.state.miss && K.state.miss.open) { K.state.miss.how = true; howTo(j, h); } }); }
  });
}
function howTo(j, h) {
  const d = document.createElement('div'); d.className = 'fg-how';
  d.innerHTML = '<h2>How to do it</h2><ol class="demo">' + j.how.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol><button class="st-go" id="howok">Got it</button>';
  const bar = document.querySelector('.gk-miss'); if (bar) bar.hidden = true;
  ui.appendChild(d); say(j.how.join(' ')); R.howOpen = true;
  d.querySelector('#howok').onclick = () => { d.remove(); R.howOpen = false; h.close(false); };
}
/* the word is fitted into the repair */
function fit() {
  R.plate = false; R.mode = 'fit'; showHands(); handsBar(); hideRings(); camMode = 'machine';
  const p = W.machineAdd(R.ch.machine), n = W.pieces[R.ch.machine].length; snd('fit', 0.7);
  if (p) { const at = new THREE.Vector3(); p.getWorldPosition(at); W.fx.sparks(at.add(new THREE.Vector3(0, 1, 0)), GFX.calm() ? 5 : 24); }
  if (R.ch.machine === 'lamps') snd('sparkle', 0.5);
  const line = n + ' of 6 ' + PIECE[R.ch.machine] + 's. ' + (n === 6 ? 'All done!' : 'Good!'); coach(line); say(line); hud();
  later(FAST() ? 0.1 : 1.8, () => { camMode = 'walk'; R.mode = 'walk'; finishJob(); });
}
function finishJob() {
  R.done[R.jobI] = true; R.job = null; R.jobI = -1; R.carry = []; orderCard(); handsBar(); showHands(); hangRacks(null); hud();
  if (R.done.every(Boolean)) later(FAST() ? 0.1 : 0.6, nextRound); else { rings(); coach('Next order!'); later(2, () => { if (R && R.mode === 'walk' && !R.job) coach(''); }); }
}
function nextRound() {
  if (R.round === 0) { setRound(1); say('Three new orders!'); coach('Three new orders!'); later(2.5, () => { if (R && !R.job) coach(''); }); return; }
  if (R.round === 1) { const missed = Object.keys(R.missed);
    if (missed.length) { const used = {}; R.log.forEach((l) => { used[l.word] = 1; });
      R.extraJobs = ['build', 'stamp', 'split'].map((k) => missed.indexOf(k) >= 0 && (R.ch.set[k] || []).length ? Object.assign(B.make(R.n, k, used), { comeback: true }) : null);
      if (R.extraJobs.some(Boolean)) { setRound(2); say('One more try at a job you missed.'); coach('Once more: a job you missed, a new word.'); return; } } }
  wake();
}
/* the chapter's repair comes alive */
function wake() {
  R.mode = 'wake'; hideRings(); camMode = 'machine'; hud(); orderCard(); coach(R.ch.fix); say(R.ch.fix); snd('done', 0.7);
  const m = W.mach[R.ch.machine]; if (R.ch.machine === 'wheel') { m.spin = GFX.calm() ? 0.25 : 0.9; snd('water', 0.5); } if (m.wake) m.wake();
  const c = m.g.position; W.fx.sparks(new THREE.Vector3(c.x, 2.5, c.z), GFX.calm() ? 8 : 40);
  later(FAST() ? 0.2 : 3.5, chapterDone);
}
function chapterDone() {
  R.mode = 'done'; lab.clear(); rackLabels = []; coach(''); K.music.play(null);
  const of = R.asked || 1, frac = R.first / of, stars = frac >= 0.9 ? 3 : frac >= 0.65 ? 2 : 1;
  const was = store.get('best' + R.n, 0); if (stars > was) store.set('best' + R.n, stars);
  R.earned = R.n === 1 && was < 2 && stars >= 2 ? 'Big tongs' : R.n === 2 && was < 2 && stars >= 2 ? 'Quick boots' : ''; if (R.earned) snd('gear', 0.6);
  K.payoff({ bg: PIC.end, alt: 'The village in the hills', line: stars === 3 ? 'Every word right the first time. The village thanks you!' : R.ch.fix, stars, go: 'Next', onDone: () => endCard(stars) });
}
function endCard(stars) {
  const back = Q.get('from') === 'lesson' || window.parent !== window;
  ui.innerHTML = '<div class="fg-end"><div class="fg-tcard"><h1>' + (stars === 3 ? 'All 3 stars!' : 'Chapter done') + '</h1>' + S.finish(stars) +
    '<p class="fg-tline">' + R.first + ' of ' + R.asked + ' words right the first time.</p>' + (R.earned ? '<p class="fg-earn">New: <b>' + esc(R.earned) + '</b>' + (R.earned === 'Big tongs' ? ' (carry three parts at once)' : ' (you walk faster)') + '</p>' : '') +
    (back ? '<button class="st-go" id="back">Back to the lesson</button><button class="fg-link" id="again">Play again</button>' : '<button class="st-go" id="again">Play again</button>') + '</div></div>';
  $('#again').onclick = () => title();
  if ($('#back')) $('#back').onclick = () => { K.hush(); window.parent.postMessage('half-done', location.origin); };
}

/* ---------------- Watch me: Reb Yona does one of each kind first (Chapter 1; unpaid) ---------------- */
function watchMe(j, i) {
  R.mode = 'watch'; R.watchN = (R.watchN || 0) + 1; camMode = 'anvil'; hideRings(); standAtAnvil();
  const steps = []; const line = (t) => steps.push(() => { coach(t); say(t); });
  W.smith.position.set(ANVIL.x - 1.4, 0, ANVIL.z + 1.2); W.smith.rotation.y = Math.PI * 0.75;
  if (j.kind === 'build') { line('Watch me. ' + j.need.replace('I need', 'He needs')); j.parts.forEach((p) => line(p.t + ' means ' + (p.mean || 'the base word') + '.'));
    steps.push(() => { anvilShow(j.word, 0xff6a1a, 0.9); hammer(3, () => { if (!R || R.mode !== 'watch') return; anvilShow(j.word, 0xffc23a, 1.1); pinLetters(j.word, () => 'fg-ok'); }); }); line(j.parts.map((p) => p.t).join(' + ') + ' = ' + j.word + '.'); }
  else if (j.kind === 'split') { line('Watch me. I find the base word first.'); steps.push(() => { anvilShow(j.word, 0, 0); pinLetters(j.word, null); });
    line('The base word is ' + j.parts.find((p) => p.k === 'base').t + '.'); steps.push(() => { pinLetters(j.word, (k) => 'fg-' + j.parts[pieceOf(k, j.cuts)].k); snd('strike', 0.5); }); line(j.parts.map((p) => p.t).join(' | ') + '.'); }
  else { line('Watch me. ' + j.parts.map((p) => p.t).join(' + ') + '.'); steps.push(() => { anvilShow(j.word, 0xff6a1a, 1); pinLetters(j.word, () => 'fg-ok'); }); line(j.rule); }
  let k = 0; const nx = () => { if (!R || R.mode !== 'watch') return; if (k < steps.length) { steps[k++](); later(FAST() ? 0.05 : 2.4, nx); return; }
    anvilClear(); W.smith.position.set(-0.8 + 2.6 - 3.4, 0, -10 + 3); W.smith.rotation.y = 0.5; coach('Now you!'); say('Now you!');
    const used = {}; R.log.forEach((l) => { used[l.word] = 1; }); used[j.word] = 1;
    const nj = B.make(R.n, j.kind, used); R.jobs[i] = nj; R.log.push({ word: j.word, kind: j.kind, watch: true });
    R.mode = 'walk'; camMode = 'walk'; R.job = null; takeOrder(i); };
  nx();
}

/* ---------------- pause ---------------- */
function pause(on) {
  if (!R || R.mode === 'done') return; paused = on; const old = $('#pause'); if (old) old.remove();
  if (on) { ui.insertAdjacentHTML('beforeend', '<div class="fg-pause" id="pause" role="dialog" aria-label="Paused"><div class="fg-tcard"><h1>Paused</h1><p class="fg-tline">Take your time. Nothing moves.</p><button class="st-go" id="resume">Keep going</button><button class="fg-link" id="quit">Choose a chapter</button></div></div>');
    $('#resume').onclick = () => pause(false); $('#quit').onclick = () => { paused = false; const m = document.querySelector('.gk-miss'); if (m) m.remove(); anvilClear(); title(); }; $('#resume').focus(); }
  last = 0;
}

/* ---------------- timers that stop when paused ---------------- */
const timers = []; function later(s, f) { timers.push({ t: s, f }); }
function tickTimers(dt) { for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= dt; if (timers[i].t <= 0) { const f = timers[i].f; timers.splice(i, 1); f(); } } }

/* ---------------- input ---------------- */
addEventListener('keydown', (e) => {
  if ((e.code === 'KeyP' && !(R && R.mode === 'stamp' && !paused)) || e.code === 'Escape') { if (R && R.mode !== 'done') { pause(!paused); e.preventDefault(); } return; }   /* while stamping, P is a letter (Esc still pauses) */
  if (paused || !R || document.querySelector('.gk-miss:not([hidden])') || R.howOpen) return;
  if (R.mode === 'stamp') { if (/^Key[A-Z]$/.test(e.code)) { stampKey(e.code.slice(3).toLowerCase()); e.preventDefault(); return; }
    if (e.code === 'Backspace') { stampKey('del'); e.preventDefault(); return; } if ((e.code === 'Enter' || e.code === 'NumpadEnter') && R.typed) { checkStamp(); e.preventDefault(); } return; }
  if (R.mode === 'split') { if (e.code === 'ArrowLeft' || e.code === 'KeyA') moveChisel(-1); else if (e.code === 'ArrowRight' || e.code === 'KeyD') moveChisel(1); else if (e.code === 'Space') cutHere();
    else if ((e.code === 'Enter' || e.code === 'NumpadEnter') && R.cuts.length) checkSplit(); else return; e.preventDefault(); return; }
  if (R.mode === 'build') { if (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space') { joinBuild(); e.preventDefault(); } else if (e.code === 'Backspace' || /^Arrow/.test(e.code)) { leaveAnvil(); e.preventDefault(); } return; }
  if (R.mode === 'walk') {
    const rk = nearRack();
    if (rk && /^(Digit|Numpad)[1-6]$/.test(e.code)) { take(rk, +e.code.slice(-1) - 1); e.preventDefault(); return; }
    if (rk && e.code === 'Backspace') { putBack(); e.preventDefault(); return; }
  }
  if (/^(Arrow|Key[WASD]$)/.test(e.code)) { keys[e.code] = true; e.preventDefault(); }
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

/* ---------------- the frame loop ---------------- */
function step(dt, draw = true) {
  tAll += dt;
  if (!paused) {
    tickTimers(dt);
    if (R && R.mode === 'walk') { walk(dt); arrive(); }
    camera(dt); compass();
    document.body.classList.toggle('fg-working', !!(R && R.mode !== 'walk'));
    const nr = R && R.mode === 'walk' && R.job && R.job.kind === 'build' ? nearRack() : null;
    const cc = $('#coach'); if (cc) cc.classList.toggle('fg-under', !!nr);   /* at a rack, the parts are the instruction: the coach line steps aside */
    rackLabels.forEach((it) => { it.el.classList.toggle('fg-near', nr === it.rk); const f = RACKS[it.rk]; it.hide = !R || R.mode !== 'walk' || Math.hypot(me.x - f.x, me.z - f.z) > 10; });   /* a rack's parts show when he is near it */
  }
  if (draw) { lab.update(); W.tick(paused ? 0 : dt, tAll); } else W.tick(paused ? 0 : dt, tAll, true);
}
function frame(now) {
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
  if (!window.__fgManual) step(dt);
  requestAnimationFrame(frame);
}

/* ---------------- start ---------------- */
(async function () {
  W = await makeWorld({ canvas: $('#world') });
  lab = GFX.labels(W.camera, $('#labels'), { minPx: 24 });
  title(); requestAnimationFrame(frame);
  /* the tests drive the game through this (the real keys and buttons go through the same code) */
  window.__forge = { W, me, keys, begin: (n) => { opened = true; run(n); }, step: (s, draw = true) => { const n = Math.ceil(s / 0.05); for (let k = 0; k < n; k++) step(0.05, draw && k === n - 1); },
    state: () => R && { mode: R.mode, n: R.n, round: R.round, done: R.done.slice(), first: R.first, asked: R.asked, right: R.right, job: R.job && { kind: R.job.kind, word: R.job.word, parts: R.job.parts, cuts: R.job.cuts, watch: R.job.watch },
      jobs: R.jobs.map((j, i) => j && { kind: j.kind, word: j.word, x: jobFolk(i).x, z: jobFolk(i).z + 1.3, done: R.done[i] }), carry: R.carry.map((p) => p.t), plate: R.plate, cap: R.cap, speed: R.speed,
      x: me.x, z: me.z, h: me.h, paused, pieces: W.pieces[R.ch.machine].length, machine: R.ch.machine, earned: R.earned, chi: R.chi, cuts: R.cuts, typed: R.typed, lastLine: R.lastLine,
      racks: Object.fromEntries(Object.keys(RACKS).map((k) => [k, { x: RACKS[k].x + Math.sin(RACKS[k].ry) * 1.8, z: RACKS[k].z + Math.cos(RACKS[k].ry) * 1.8, parts: W.racks[k].bars.map((b) => b.p.t) }])),
      anvil: { x: ANVIL.x, z: ANVIL.z + 1.8 }, mach: { x: MACHINE[R.ch.machine].x, z: MACHINE[R.ch.machine].z } },
    title, pause, manual: (on) => { window.__fgManual = !!on; } };
})();
