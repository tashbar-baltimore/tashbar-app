/* v2/app/games/jungle/game.js: THE JUNGLE RESCUE, the play (seat ADV-JUNGLE, 2026-12-24; GAMES-2-REBUILD.md adventure #2, Meir 00:51 ET:
   "Jungle Rescue: helicopter rescue, storms, waterfalls, coordinate navigation/supply calculations; safely fictional").
   He flies a rescue helicopter the whole time. The math is the flying:
     Stage 1 FIND (the flood meadow): the radio gives (x, y); he flies across, then up, and lowers the hoist on that crossing.
     Stage 2 SUPPLY (the waterfall gorge): he flies up the river; each camp needs equal groups of supplies; he flies through the drop
             ring with the right amount and the crate parachutes down to the camp. Eagles and fallen logs to fly round or climb over.
     Stage 3 STORM (the ridge above the falls): rain, lightning and wind; a clue moves from a camp's point; he works out where the hikers
             went and holds the hoist steady over it while the wind pushes him.
   Controls (Meir 2:47 PM ET): Space = hold to fly forward (gas), release = hover (stages 1, 3) or cruise (stage 2); B / Shift = brake
   (and back up slowly); arrows / A D = slide left and right; arrows / W S = up and down; T = turbo, banked by first-try right answers and
   used when he chooses; H / Enter = hoist; 1 2 3 = steer to a drop ring; P / Esc = pause. Touch: the stick, Gas, Brake, Turbo, Hoist.
   Nothing times his thinking: the helicopter hovers while he works it out, an idle boy earns nothing (a ring only counts after he steers),
   pause stops everything. Money: the stage's STAGE.right / STAGE.wrong only; the server sets every amount. */
import GFX from '../../stage/gfx-kit.js';
import { makeWorld, riverX, ground, GRIDS, ZONES } from './world.js';
const THREE = GFX.THREE, { clamp, lerp, ease } = GFX;
const S = window.STAGE, K = window.GKIT, B = window.JUNGLEBANK;
const $ = (q) => document.querySelector(q);
const Q = new URLSearchParams(location.search);
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PIC = { heli: '/pics/game-rescue-heli-back.webp', hoist: '/pics/game-rescue-hoist.webp', base: '/pics/game-rescue-base.webp', storm: '/pics/game-rescue-pano-storm.webp',
  gorge: '/pics/dash-w3b-far-1.webp', hills: '/pics/dash-w3-far-1.webp', wings: '/pics/game-rescue-wings.webp' };
const SND = { rotor: 'game-sfx-wind', water: 'game-sfx-water', rain: 'sfx-rain', thunder: 'sfx-thunder-1', bump: 'sfx-bump-1', turbo: 'sfx-launch', ring: 'sfx-whoosh-2',
  drop: 'sfx-drop-1', lift: 'game-sfx-rise', rescue: 'sfx-right-5', stage: 'sfx-fanfare-1', click: 'game-sfx-click', hoist: 'sfx-slide-1' };
/* (the sound files, named so v2/build.js copies them: /sounds/game-sfx-wind.mp3 /sounds/game-sfx-water.mp3 /sounds/sfx-rain.mp3 /sounds/sfx-thunder-1.mp3
   /sounds/sfx-bump-1.mp3 /sounds/sfx-launch.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/sfx-drop-1.mp3 /sounds/game-sfx-rise.mp3 /sounds/sfx-right-5.mp3
   /sounds/sfx-fanfare-1.mp3 /sounds/game-sfx-click.mp3 /sounds/sfx-slide-1.mp3 /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3) */
const STAGES = [
  { key: 'find', name: 'Stage 1 · The Flood Meadow', goal: 'Find the hikers. Fly to their point and lower the hoist.', cruise: 0, max: 15, side: 11 },
  { key: 'supply', name: 'Stage 2 · The Waterfall Gorge', goal: 'Drop supplies. Fly through the ring with the right amount.', cruise: 9, max: 20, side: 12 },
  { key: 'storm', name: 'Stage 3 · The Storm Ridge', goal: 'The storm is here. Work out where they went. Hold steady.', cruise: 0, max: 13, side: 10 }
];
const RADIO = {   /* the pilot's radio: short, warm, a little funny (never over a question: it shows between turns, no voice) */
  find: ['Base here. Nice and steady, pilot.', 'They waved a sandwich at us. They are hungry!', 'The river is high today. Good thing you fly.', 'Base here. Tea is warm when you land.'],
  supply: ['That crate had their socks. Very important.', 'Camp says thank you! And: more granola, please.', 'An eagle is looking at you. Wave back.', 'Low log ahead. Climb over it.'],
  storm: ['Wind from the west. Hold her steady.', 'Thunder is loud, but you are safe up there.', 'They see your lights! They are cheering.']
};

/* ---------------- the page ---------------- */
const ui = $('#ui'), stageBox = $('#labels');
let W = null, cam = null, fx = null, meter = GFX.meter();
const P = { mission: Q.get('m') || null, calm: K.still(), from: Q.get('from') || '' };
const heli = { x: 0, y: 14, z: 18, vx: 0, vz: 0, vy: 0, agl: 14, bank: 0, pitch: 0, wob: 0, turbo: 0, bank3: 0, sprite: null, shadow: null };
const keys = {}; const touch = { sx: 0, sy: 0, gas: false, brake: false };
let R = null;            /* the run */
let paused = false, started = false, last = 0;
const sounds = {};
function loop(n, v) { if (sounds[n]) return sounds[n]; const a = new Audio('/sounds/' + n + '.mp3'); a.loop = true; a.volume = 0; sounds[n] = a; return a; }
function setLoop(n, v, rate) { const a = loop(n); const want = S.mute || paused ? 0 : v; a.volume = clamp(lerp(a.volume, want, 0.08), 0, 1); if (rate) { try { a.playbackRate = rate; } catch (e) {} }
  if (want > 0.01 && a.paused) { const p = a.play(); if (p && p.catch) p.catch(() => {}); } else if (want <= 0.01 && a.volume < 0.02 && !a.paused) a.pause(); }
const snd = (n, v) => K.sound(SND[n] || n, v == null ? 0.6 : v);
function say(t) { S.speak(t); }

/* ---------------- the title: choose the mission ---------------- */
function bestOf(id) { try { return +(localStorage.getItem('jr-best-' + id) || 0); } catch (e) { return 0; } }
function rescuedAll() { try { return +(localStorage.getItem('jr-rescued') || 0); } catch (e) { return 0; } }
function title() {
  K.hush(); R = null; started = false; paused = false;
  const rec = P.mission || (bestOf('T') >= 2 ? (bestOf('P') >= 2 ? 'C' : 'P') : 'T');
  ui.innerHTML = `<div class="jr-title"><div class="jr-tcard">
      <img class="jr-tpic" src="${PIC.heli}" alt="The rescue helicopter">
      <h1>Jungle Rescue</h1><p class="jr-tline">Fly the rescue helicopter. Your math finds the hikers, drops the supplies and beats the storm.</p>
      <div class="jr-missions" role="radiogroup" aria-label="Mission">${B.missions.map((m) => `<button class="jr-mis${m.id === rec ? ' on' : ''}" data-m="${m.id}" role="radio" aria-checked="${m.id === rec}">
        <b>${m.name}</b><span>${m.grade}</span><em>${'★'.repeat(bestOf(m.id))}${'☆'.repeat(3 - bestOf(m.id))}</em></button>`).join('')}</div>
      <p class="jr-log">${rescuedAll() ? 'Hikers you have rescued so far: <b>' + rescuedAll() + '</b>' : 'Three stages: the meadow, the waterfall gorge, the storm ridge.'}</p>
      <button class="st-go jr-start" id="go">Start the mission</button>
      <p class="jr-keys"><span>Space</span> fly forward · <span>B</span> brake · <span>← →</span> slide · <span>↑ ↓</span> up, down · <span>H</span> hoist · <span>T</span> turbo · <span>P</span> pause</p>
    </div></div>`;
  let pick = rec;
  ui.querySelectorAll('.jr-mis').forEach((b) => { b.onclick = () => { pick = b.dataset.m; ui.querySelectorAll('.jr-mis').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
  $('#go').onclick = () => { snd('click', 0.4); P.mission = pick; if (Q.get('skipopen') === '1' || window.__jrSeenOpen) begin(); else opening(); };
}
function opening() {
  window.__jrSeenOpen = true;
  K.opening({ title: 'Jungle Rescue', music: 'game-music-play', scenes: [
    { bg: PIC.base, line: 'Rain all night. A camp group is lost in the jungle.', alt: 'The rescue base and its helipad' },
    { bg: PIC.gorge, line: 'The river is high. The trails are under water.', alt: 'The waterfall gorge' },
    { bg: PIC.storm, line: 'A storm is coming. Fly fast, think clearly.', alt: 'Storm clouds' }], onDone: begin });
}

/* ---------------- a run ---------------- */
function begin() {
  const M = B.mission(P.mission); const deal = B.deal(M.id);
  R = { M, deal, stage: 0, k: 0, items: deal.find, cur: null, first: 0, asked: 0, rescued: 0, misses: 0, slips: {}, retry: [], again: 0,
    state: 'fly', hoist: null, rings: null, steered: false, t0: performance.now(), dec: [], idle: 0, wind: 0, gust: 0, banner: 0, radioT: 12, log: [] };
  const total = deal.find.length + deal.supply.length + deal.storm.length;
  S.mount({ grower: { label: 'Rescued', slots: total }, key: 'jungle-' + M.id });
  W.makeFindGrid(M.every); W.grids.find.show(true);
  heli.x = 0; heli.z = 18; heli.y = ground(0, 18) + 14; heli.agl = 14; heli.vx = heli.vz = heli.vy = 0; heli.turbo = 0; heli.bank3 = 0; heli.wob = 0;
  cam.snap(); camMap.snap(); W.setStorm(0);
  ui.innerHTML = `<div class="jr-run">
      <div id="hud"></div>
      <div class="jr-top"><div class="jr-stage" id="stg"></div><button class="jr-pause" id="pz" aria-label="Pause">⏸</button></div>
      <div class="jr-card" id="card" aria-live="polite"></div>
      <div class="jr-coach" id="coach" hidden></div>
      <div class="jr-where" id="where" hidden></div>
      <div class="jr-side"><div class="jr-turbo" id="tb" aria-label="Turbo"></div><div class="jr-wind" id="wind" hidden><i>➜</i><span>wind</span></div></div>
      <div class="jr-radio" id="radio" hidden></div>
      <div class="jr-pad" id="pad">
        <div class="jr-stick" id="stick" aria-label="Slide and climb"><i id="knob"></i></div>
        <div class="jr-btns">
          <button class="jr-b jr-hoist" id="bh">Hoist</button><button class="jr-b jr-tbtn" id="bt">Turbo</button>
          <button class="jr-b jr-brake" id="bb">Brake</button><button class="jr-b jr-gas" id="bg">Gas</button>
        </div>
      </div></div>`;
  wirePad(); hud();
  $('#pz').onclick = () => pause(true);
  K.music.play('game-music-play'); K.music.level(0);
  startStage(0);
}
function hud() { const h = $('#hud'); if (!h) return; h.innerHTML = S.hud(); S.wire();
  const tb = $('#tb'); if (tb) tb.innerHTML = '<b>Turbo</b>' + [0, 1, 2].map((i) => '<i class="' + (i < heli.bank3 ? 'on' : '') + '"></i>').join('') + (heli.turbo > 0 ? '<em>GO!</em>' : '');
  const bt = $('#bt'); if (bt) bt.disabled = !(heli.bank3 > 0) || heli.turbo > 0;
  const bh = $('#bh'); if (bh) bh.hidden = !R || STAGES[R.stage].key === 'supply'; }

function startStage(n) {
  R.stage = n; R.k = 0; const st = STAGES[n]; coach(''); if (cam) { cam.snap(); camMap.snap(); } R.auto = null; if (R.state === 'model') R.state = 'fly'; R.items = R.deal[st.key].slice(); R.cur = null; R.rings = null; R.retry = [];
  $('#stg').innerHTML = '<b>' + st.name + '</b><span>' + st.goal + '</span>';
  banner(st.name.split(' · ')[1], st.goal); snd('stage', 0.45);
  if (st.key === 'supply') { R.state = 'enter'; card('<p class="jr-ask">Fly north into the gorge.</p><p class="jr-q">Hold <b>Space</b> or <b>Gas</b> to fly forward.</p>'); W.grids.find.show(false); }
  else if (st.key === 'storm') { R.state = 'fly'; W.makeStormGrid(R.M.every); W.grids.storm.show(true); K.music.play('game-music-boss'); next(); }
  else { R.state = 'fly'; next(); }
  hud();
}
function banner(a, b) { const d = document.createElement('div'); d.className = 'jr-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(() => d.remove(), 2600); }
function card(h) { const c = $('#card'); if (c) c.innerHTML = h; }
function coach(t) { const c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }

/* the next item of this stage (a missed supply drop comes back once, at the end of the stage) */
function next() {
  const st = STAGES[R.stage];
  if (R.k >= R.items.length) { if (R.retry.length) { R.items.push(...R.retry); R.retry = []; } else return stageDone(); }
  const it = R.cur = R.items[R.k]; it.tries = it.tries || 0; R.steered = false; R.asked++; S.item(); R.tq = R.gt || 0;
  if (it.tries) { S.miss = true; S.prevMiss = true; }   /* a drop that comes back after a miss: practice, not a first try (no pay, no turbo) */
  if (st.key === 'supply') {
    card('<p class="jr-ask">' + esc(it.ask) + '</p><p class="jr-q">' + esc(it.q) + ' <span class="jr-hint">Fly through that ring.</span></p>' + sayBtn(it.say));
    placeRings(it);
    coach(it.coach ? 'Slow down with <b>Brake</b> to think. Then steer into the ring.' + (it.kind === 'mul' ? ' ' + it.a + ' groups of ' + it.b + '.' : '') : '');
  } else {
    card('<p class="jr-ask">' + esc(it.ask) + '</p>' + (it.q ? '<p class="jr-q">' + esc(it.q) + '</p>' : '<p class="jr-q">Fly there. Press <b>H</b> or <b>Hoist</b>.</p>') + sayBtn(it.say));
    if (it.model) modelRun(it);
    else coach(it.coach ? coachLine(it) : '');
  }
  say(it.say);
}
function sayBtn(t) { return '<button class="jr-say" data-say="' + esc(t) + '" aria-label="Hear it again">🔊</button>'; }
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.jr-say'); if (b) say(b.dataset.say); });
function coachLine(it) {
  const p = here();
  if (it.stage === 'storm' && !it.workedOut) return 'Start at the camp ' + B.pt(it.from[0], it.from[1]) + '. ' + (it.dx ? (it.dx > 0 ? 'Across: ' + it.from[0] + ' + ' + it.dx + '.' : 'Back: ' + it.from[0] + ' − ' + (-it.dx) + '.') : '') + (it.dy ? ' Up: ' + it.from[1] + ' + ' + it.dy + '.' : '');
  if (Math.abs(p[0] - it.x) > 0.3) return 'First <b>across</b> to ' + it.x + ' ' + (p[0] < it.x ? '→' : '←') + ' (use the slide keys)';
  if (Math.abs(p[1] - it.y) > 0.3) return 'Now <b>up</b> to ' + it.y + ' ↑ (hold <b>Space</b>; <b>Brake</b> backs up)';
  return 'You are on ' + B.pt(it.x, it.y) + '. Lower the <b>hoist</b>!';
}
/* the I-do: the helicopter flies the first point itself, across then up, and says each step */
function modelRun(it) {
  R.state = 'model'; const G = GRIDS.find;
  R.auto = [{ x: G.x0, z: G.z0, say: 'Watch me. Start at the corner, (0, 0).' }, { x: G.x0 + G.s * it.x, z: G.z0, say: 'Across first: ' + it.x + '.' },
    { x: G.x0 + G.s * it.x, z: G.z0 - G.s * it.y, say: 'Then up: ' + it.y + '.' }];
  R.autoK = 0; coach(R.auto[0].say); say(R.auto[0].say);
}

/* ---------------- stage 2: the drop rings ---------------- */
function placeRings(it) {
  clearRings();
  const z = Math.min(heli.z - 85, (R.lastRingZ || heli.z) - 60), x0 = riverX(z), y = ground(x0, z) + 11;
  if (z < ZONES.fall + 40) { R.items.splice(R.k, 1); return next(); }   /* no room left before the falls: the drop waits for another flight */
  const rings = it.chutes.map((v, i) => { const m = W.ring(0xffc93a); m.position.set(x0 + (i - 1) * 10, y, z); const el = document.createElement('button'); el.className = 'jr-ringnum'; el.textContent = v; el.dataset.i = i;
    el.onclick = () => aimAt(i); const lab = W.labels.pin(el, new THREE.Vector3(x0 + (i - 1) * 10, y, z), { minPx: 38, row: 'rings', tap: true }); return { v, m, lab, x: x0 + (i - 1) * 10, y, z }; });
  R.rings = { list: rings, z, passed: false }; R.lastRingZ = z; R.aim = null;
  /* the camp on the bank: the guide and two boys, waiting */
  const side = (R.k % 2 ? 1 : -1), cx = x0 + side * 19, cz = z - 8, gy = ground(cx, cz);
  R.camp = { x: cx, z: cz, y: gy, people: [W.clone('game-guide', 2.2), W.clone('game-boy', 2.2), W.clone('game-boy', 2.2)] };
  R.camp.people.forEach((m, i) => { m.position.set(cx + (i - 1) * 2.4, gy, cz); m.rotation.y = side > 0 ? -1.2 : 1.2; });
}
function clearRings() { if (!R || !R.rings) return; R.rings.list.forEach((r) => { W.scene.remove(r.m); W.labels.drop(r.lab); }); R.rings = null; }
function aimAt(i) { if (!R || !R.rings) return; R.aim = i; R.steered = true; }
function ringPass() {
  const it = R.cur, rs = R.rings; if (!rs || rs.passed) return;
  if (heli.z > rs.z) return;
  rs.passed = true;
  let hit = -1; rs.list.forEach((r, i) => { if (Math.hypot(heli.x - r.x, heli.y - r.y) < 4.6) hit = i; });
  const camp = R.camp;
  if (hit < 0 || !R.steered) {   /* missed every ring, or never steered (an idle boy): not an answer; it comes back */
    coach('Missed the rings. That camp comes back. Steer into one!'); R.retry.push(it); R.items.splice(R.k, 1); clearRings(); later(1.4, () => { if (R.cur === it) { coach(''); next(); } }); return; }
  const v = rs.list[hit].v, j = B.judge(it, v), el = rs.list[hit].lab.el;
  R.dec.push(performance.now()); snd('ring', 0.5); fx.sparks(rs.list[hit].m.position, 26, j.ok ? 0xffd66a : 0x9ec9ff);
  dropCrate(camp, j.ok);
  if (j.ok) { right(el, 'the drop'); camp.cheer = 2.4; radio('supply'); }
  else { wrong(el, j, it); if (!it.back) { it.back = true; const again = Object.assign({}, it, { tries: 1 }); R.retry.push(again); } }
  clearRings(); R.k++; later(j.ok ? 0.7 : 0.3, () => { if (R.stage === 1) next(); });
}
function dropCrate(camp, ok) {
  const c = W.clone('game-crate-chute-2', 2); c.position.set(heli.x, heli.y - 2, heli.z);
  R.crates = R.crates || []; R.crates.push({ m: c, to: camp, t: 0, ok }); snd('drop', 0.5);
}

/* ---------------- stages 1 and 3: the hoist ---------------- */
function here() { const key = STAGES[R.stage].key === 'storm' ? 'storm' : 'find'; return W.pointOf(key, heli.x, heli.z); }
function hoist() {
  if (!R || R.state === 'model' || R.hoist || paused) return;
  const st = STAGES[R.stage]; if (st.key === 'supply' || !R.cur) return;
  const speed = Math.hypot(heli.vx, heli.vz);
  const p = here(), cx = Math.round(p[0]), cy = Math.round(p[1]), off = Math.hypot(p[0] - cx, p[1] - cy) * GRIDS[st.key].s;
  if (cx < 0 || cy < 0 || cx > B.GRID || cy > B.GRID) { coach('Fly over the grid first.'); return; }
  if (speed > 4.5) { coach('Slow down first: <b>Brake</b>, then hoist.'); return; }
  if (off > 3.2) { coach('Line up on a crossing (where two lines meet).'); return; }
  R.steered = true;
  const G = GRIDS[st.key]; R.hoist = { t: 0, phase: 'down', at: [cx, cy], wx: G.x0 + G.s * cx, wz: G.z0 - G.s * cy, gy: G.h, len: 0, boy: null, judged: null, hold: 0 };
  snd('hoist', 0.5);
}
function hoistTick(dt) {
  const h = R.hoist; if (!h) return; const st = STAGES[R.stage];
  const drop = heli.y - 1.6 - (h.gy + 0.6);
  const drift = Math.hypot(heli.x - h.wx, heli.z - h.wz);
  if (h.phase === 'down') { h.len = Math.min(drop, h.len + dt * 24);
    if (st.key === 'storm' && drift > 4.2) { h.phase = 'up'; h.blown = true; coach('The wind pushed you off! Hold steady over the point.'); }
    else if (h.len >= drop - 0.05) { h.hold += dt; if (h.hold > (st.key === 'storm' ? 0.9 : 0.15)) {
      const it = R.cur, j = B.judge(it, h.at[0] + ',' + h.at[1]); h.judged = j; h.phase = 'up';
      if (j.ok) { h.boy = W.clone('game-boy', 1.6); h.boy.position.set(heli.x, h.gy, heli.z); fx.sparks(new THREE.Vector3(heli.x, h.gy + 1, heli.z), 30); right(null, 'the rescue'); snd('lift', 0.5); }
      else { wrong(null, j, it); } } } }
  else { h.len = Math.max(0, h.len - dt * (h.boy ? 16 : 26));
    if (h.boy) { h.boy.position.set(heli.x, heli.y - 1.6 - h.len - 1.4, heli.z); const a = W.part(h.boy, 'armL'), b = W.part(h.boy, 'armR'); if (a) a.rotation.z = 2.6 + Math.sin(performance.now() / 120) * 0.3; if (b) b.rotation.z = -2.6 - Math.sin(performance.now() / 120) * 0.3; }
    if (h.len <= 0) { if (h.boy) W.scene.remove(h.boy); const j = h.judged; R.hoist = null;
      if (j && j.ok) { R.rescued++; addRescued(1); radio(st.key); R.k++; R.cur = null; coach(''); later(0.5, next); }   /* no point to hoist for until the next radio call */
      else if (j && R.cur) { if (R.cur.tries >= 2) { R.cur.coach = true; R.cur.workedOut = R.cur.tries >= 3; } } } }
}

/* ---------------- right and wrong (the shared stage pays and cheers; the turbo bank fills on a first try) ---------------- */
function right(el, what) {
  S.right(el || $('#card'), { what });
  if (R.cur && !R.cur.tries) { R.first++; heli.bank3 = Math.min(3, heli.bank3 + 1); }
  R.log.push({ stage: STAGES[R.stage].key, ok: true, first: !R.cur.tries, ms: Math.round(((R.gt || 0) - R.tq) * 1000) });
  K.music.level(S.streak || 0); hud();
}
function wrong(el, j, it) {
  R.misses++; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1; it.tries = (it.tries || 0) + 1;
  R.log.push({ stage: STAGES[R.stage].key, ok: false, slip: j.slip, ms: Math.round(((R.gt || 0) - R.tq) * 1000) });
  S.wrong(el || $('#card'));
  const host = $('.jr-run') || document.body;
  K.miss({ line: j.why, host, at: 'top', howTo: (h) => howTo(it, h), onGo: () => { if (STAGES[R.stage].key !== 'supply') coach(coachLine(it)); } });
  hud();
}
function howTo(it, h) {
  const steps = B.howTo(it), d = document.createElement('div'); d.className = 'jr-how';
  d.innerHTML = '<h2>How to do it</h2><ol>' + steps.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol><button class="st-go" id="howok">Got it</button>';
  ui.appendChild(d); say(steps.join(' ')); paused = true; d.querySelector('#howok').onclick = () => { d.remove(); paused = false; h.close(false); };
}
function radio(k) { const a = RADIO[k]; if (!a || !$('#radio')) return; R.rad = (R.rad || 0) + 1; if (R.rad % 2) return; const r = $('#radio'); r.hidden = false; r.textContent = '📻 ' + a[(R.rad / 2) % a.length | 0]; clearTimeout(r._t); r._t = setTimeout(() => { r.hidden = true; }, 2600); }
function addRescued(n) { try { localStorage.setItem('jr-rescued', String(rescuedAll() + n)); } catch (e) {} }

function stageDone() {
  const st = STAGES[R.stage]; coach(''); card('<p class="jr-ask">' + (R.stage === 0 ? 'Every hiker in the meadow is safe!' : R.stage === 1 ? 'Every camp has its supplies!' : 'The last hikers are safe!') + '</p>');
  fx.fireworks(new THREE.Vector3(heli.x, heli.y, heli.z - 20), 3); snd('stage', 0.55);
  if (R.stage === 0) { R.state = 'between'; later(1.6, () => startStage(1)); }
  else if (R.stage === 1) { R.state = 'climb'; clearRings(); card('<p class="jr-ask">Climb the waterfall to the ridge!</p><p class="jr-q">Hold <b>Space</b>. The helicopter climbs with the land.</p>'); }
  else finish();
}

/* ---------------- the end ---------------- */
function finish() {
  R.state = 'done'; K.music.play(null);
  const total = R.deal.find.length + R.deal.supply.length + R.deal.storm.length, pct = R.first / total, stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1;
  try { if (stars > bestOf(R.M.id)) localStorage.setItem('jr-best-' + R.M.id, String(stars)); } catch (e) {}
  const mins = (R.gt || 0) / 60, dpm = R.log.length / Math.max(0.5, mins);
  window.__jrEnd = { stars, first: R.first, total, decisionsPerMin: +dpm.toFixed(1), log: R.log.slice(), slips: Object.assign({}, R.slips) };
  K.payoff({ bg: PIC.base, alt: 'The rescue base', line: 'Every hiker is home safe. Great flying, pilot!', stars, go: 'Next', onDone: () => endCard(stars) });
}
function endCard(stars) {
  const lesson = P.from === 'lesson';
  ui.innerHTML = '<div class="jr-end"><div class="jr-tcard">' + (stars === 3 ? '<img class="jr-wings" src="' + PIC.wings + '" alt="Gold pilot wings">' : '') +
    '<h1>' + (stars === 3 ? 'Gold wings!' : 'Mission done') + '</h1>' + S.finish(stars) +
    '<p class="jr-tline">' + R.first + ' of ' + window.__jrEnd.total + ' right on the first try · ' + rescuedAll() + ' hikers rescued in all</p>' +
    (lesson ? '<button class="st-go" id="back">Back to the lesson</button><button class="jr-plain" id="again">Fly again</button>' : '<button class="st-go" id="again">Fly again</button><button class="jr-plain" id="home">Choose a mission</button>') + '</div></div>';
  $('#again').onclick = () => begin();
  if ($('#home')) $('#home').onclick = () => title();
  if ($('#back')) $('#back').onclick = () => { K.hush(); window.parent.postMessage('half-done', location.origin); };
}

/* ---------------- pause ---------------- */
function pause(on) {
  if (!R || R.state === 'done' || on === paused) return; paused = on;
  let p = $('#pause'); if (p) p.remove();
  if (on) { p = document.createElement('div'); p.id = 'pause'; p.className = 'jr-pausebox';
    p.innerHTML = '<div class="jr-tcard"><h1>Paused</h1><p class="jr-tline">Take a break. Nothing moves until you come back.</p><button class="st-go" id="resume">Keep flying</button>' +
      '<label class="jr-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (less shaking and sparkles)</label><button class="jr-plain" id="quit">Choose a mission</button></div>';
    ui.appendChild(p); $('#resume').onclick = () => pause(false); $('#quit').onclick = () => { paused = false; title(); };
    $('#calm').onchange = (e) => { K.still(e.target.checked); P.calm = e.target.checked; };
    try { speechSynthesis.cancel(); } catch (e) {} }
  last = 0;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });

/* ---------------- input ---------------- */
const CODE = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', Space: 'gas', KeyB: 'brake', ShiftLeft: 'brake', ShiftRight: 'brake', KeyX: 'brake' };
addEventListener('keydown', (e) => {
  if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.state !== 'done') { pause(!paused); e.preventDefault(); } return; }
  if (paused || !R) return;
  const c = CODE[e.code]; if (c) { keys[c] = true; if (c !== 'gas' && c !== 'brake') R.steered = true; if (R.rings && (c === 'l' || c === 'r')) R.aim = null; e.preventDefault(); }
  if (e.code === 'KeyH' || (e.code === 'Enter' && !(e.target && e.target.tagName === 'BUTTON'))) { hoist(); e.preventDefault(); }
  if (e.code === 'KeyT') turbo();
  const n = { Digit1: 0, Digit2: 1, Digit3: 2, Numpad1: 0, Numpad2: 1, Numpad3: 2 }[e.code]; if (n != null && R.rings) aimAt(n);
});
addEventListener('keyup', (e) => { const c = CODE[e.code]; if (c) keys[c] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
function turbo() { if (!R || paused || heli.turbo > 0 || heli.bank3 <= 0 || R.hoist) return; heli.bank3--; heli.turbo = 2.6; snd('turbo', 0.55); cam.shake(0.3); hud(); }
function wirePad() {
  const st = $('#stick'), kn = $('#knob'); let id = null, cx = 0, cy = 0;
  const set = (e) => { const r = st.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; const dx = clamp((e.clientX - cx) / (r.width / 2), -1, 1), dy = clamp((e.clientY - cy) / (r.height / 2), -1, 1);
    touch.sx = Math.abs(dx) > 0.15 ? dx : 0; touch.sy = Math.abs(dy) > 0.2 ? -dy : 0; kn.style.transform = 'translate(' + dx * 34 + 'px,' + dy * 34 + 'px)'; if (touch.sx && R) { R.steered = true; R.aim = null; } };
  st.addEventListener('pointerdown', (e) => { id = e.pointerId; st.setPointerCapture(id); set(e); e.preventDefault(); });
  st.addEventListener('pointermove', (e) => { if (e.pointerId === id) set(e); });
  const end = (e) => { if (e.pointerId !== id) return; id = null; touch.sx = touch.sy = 0; kn.style.transform = ''; };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  const hold = (b, k) => { b.addEventListener('pointerdown', (e) => { touch[k] = true; b.classList.add('on'); b.setPointerCapture(e.pointerId); e.preventDefault(); });
    const off = () => { touch[k] = false; b.classList.remove('on'); }; b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off); };
  hold($('#bg'), 'gas'); hold($('#bb'), 'brake');
  $('#bt').onclick = turbo; $('#bh').onclick = hoist;
}

/* ---------------- the flight ---------------- */
function fly(dt) {
  const st = STAGES[R.stage], key = st.key;
  let side = (keys.r ? 1 : 0) - (keys.l ? 1 : 0) + touch.sx, climb = (keys.u ? 1 : 0) - (keys.d ? 1 : 0) + touch.sy;
  const gas = keys.gas || touch.gas, brake = keys.brake || touch.brake;
  /* the I-do: autopilot */
  if (R.state === 'model' && R.auto) { const a = R.auto[R.autoK], dx = a.x - heli.x, dz = a.z - heli.z, d = Math.hypot(dx, dz);
    if (d < 1.2) { R.autoK++; if (R.autoK >= R.auto.length) { R.state = 'fly'; R.auto = null; coach('<b>Now lower the hoist</b>: press <b>H</b> or <b>Hoist</b>.'); say('Now lower the hoist.'); R.cur.model = false; R.cur.coach = true; }
      else { coach(R.auto[R.autoK].say); say(R.auto[R.autoK].say); } }
    else { heli.vx = lerp(heli.vx, clamp(dx * 1.2, -9, 9), ease(3, dt)); heli.vz = lerp(heli.vz, clamp(dz * 1.2, -9, 9), ease(3, dt)); }
    side = 0; }
  else if (R.rings && R.aim != null && !R.rings.passed) { const tx = R.rings.list[R.aim].x, ty = R.rings.list[R.aim].y; side = clamp((tx - heli.x) * 0.35, -1, 1); climb = clamp((ty - heli.y) * 0.3, -1, 1); }
  const auto = R.state === 'model';
  /* forward: gas to the stage's top speed, release to its cruise (hover in stages 1 and 3), brake to a stop and slowly back */
  let fwd = st.cruise; if (R.state === 'enter' || R.state === 'climb' || R.state === 'between') fwd = key === 'supply' || R.state === 'climb' ? 4 : 0;
  if (gas) fwd = st.max; if (brake) fwd = Math.abs(heli.vz) < 2 && st.cruise === 0 ? -5 : (key === 'supply' ? 2.5 : 0);
  if (heli.turbo > 0) { heli.turbo -= dt; fwd = st.max + 14; if (heli.turbo <= 0) hud(); }
  if (R.hoist) { fwd = 0; side *= 0.6; }
  if (!auto) heli.vz = lerp(heli.vz, -fwd, ease(gas || heli.turbo > 0 ? 1.6 : 2.4, dt));
  if (!auto) heli.vx = lerp(heli.vx, side * st.side, ease(2.6, dt));
  /* wind in the storm (and a breeze for the Pilot and the Captain in the meadow): gusts push him; he steers against them */
  let wind = 0; if (key === 'storm' || (key === 'find' && R.M.wind > 0.5)) { const tt = performance.now() / 1000; wind = (Math.sin(tt * 0.7) * 0.7 + Math.sin(tt * 1.9 + 1) * 0.3) * (key === 'storm' ? 3.2 + R.M.wind * 2.5 : 1.6);
    heli.x += wind * dt * (R.hoist ? 0.75 : 1); }
  R.wind = wind;
  heli.x += heli.vx * dt; heli.z += heli.vz * dt;
  /* the height: hold his height above the land (looking a little ahead so cliffs and the waterfall lift him) */
  heli.agl = clamp(heli.agl + climb * dt * 9, 5, 34);
  const ahead = Math.max(ground(heli.x, heli.z), ground(heli.x, heli.z - 14), ground(heli.x, heli.z - 28) - 4);
  let want = ahead + heli.agl;
  heli.vy = lerp(heli.vy, (want - heli.y) * 2.2, ease(4, dt)); heli.y += heli.vy * dt;
  const floor = ground(heli.x, heli.z) + 3; if (heli.y < floor) { heli.y = floor; if (heli.vy < -4) bump('ground'); heli.vy = 0; }
  /* the valley's sides: the gorge walls push him back softly */
  if (heli.z < ZONES.gorge0 && heli.z > ZONES.fall) { const rx = riverX(heli.z), lim = 23; if (Math.abs(heli.x - rx) > lim) { heli.x = rx + Math.sign(heli.x - rx) * lim; if (Math.abs(heli.vx) > 4) bump('wall'); heli.vx *= -0.3; } }
  else heli.x = clamp(heli.x, -85, 85);
  heli.z = Math.min(heli.z, 40); if (key === 'find') heli.z = Math.max(heli.z, R.state === 'fly' || R.state === 'model' ? -150 : -10000);
  if (key === 'storm') heli.z = clamp(heli.z, -990, ZONES.fall - 20);
  /* logs and eagles in the gorge */
  for (const l of W.logs) if (Math.abs(heli.z - l.z) < 3 && Math.abs(heli.x - l.x) < 24 && heli.y < l.y + l.r + 1.5 && heli.y > l.y - l.r - 1.5) { heli.z = l.z + 3.2; heli.vz = 2; heli.agl = Math.min(34, heli.agl + 6); bump('log'); }
  for (const e of W.eagles) { const p = e.m.position; if (Math.hypot(heli.x - p.x, heli.y - p.y, heli.z - p.z) < 3.6 && !(e.cool > 0)) { e.cool = 3; bump('eagle'); fx.sparks(p, 16, 0xd9b38c); } e.cool = (e.cool || 0) - dt; }
  /* bank and pitch, for the look */
  heli.bank = lerp(heli.bank, -heli.vx * 0.022 - wind * 0.03, ease(5, dt)); heli.pitch = lerp(heli.pitch, heli.vz * 0.01, ease(4, dt));
  heli.wob = Math.max(0, heli.wob - dt * 1.5);
  /* stage moves: into the gorge, up the falls, onto the ridge */
  if (key === 'supply' && R.state === 'enter' && heli.z < ZONES.gorge0 + 10) { R.state = 'fly'; next(); }
  if (key === 'supply' && R.state === 'climb') { W.setStorm(clamp((ZONES.fall + 60 - heli.z) / 90, 0, 1)); if (heli.z < ZONES.fall - 30) startStage(2); }
  if (key === 'supply') ringPass();
  if (key === 'storm') W.setStorm(1);
}
function bump(kind) {
  if (heli.wob > 0.4) return; heli.wob = 1; cam.shake(0.5); snd('bump', 0.5);
  if (kind === 'eagle') radioLine('The eagle says: watch where you fly!'); else if (kind === 'log') radioLine('Bonk! Climb over the logs.'); else if (kind === 'wall') radioLine('Easy! Stay over the river.');
}
function radioLine(t) { const r = $('#radio'); if (!r) return; r.hidden = false; r.textContent = '📻 ' + t; clearTimeout(r._t); r._t = setTimeout(() => { r.hidden = true; }, 1800); }

/* ---------------- the frame ---------------- */
/* game-time waits: they stop when he pauses, and belong to this run only */
function later(sec, f) { const run = R; R.wait = R.wait || []; R.wait.push({ t: sec, f, run }); }
function sim(dt, now) {
  R.gt = (R.gt || 0) + dt;   /* game time: what the decisions per minute and the answer times are measured in */
  if (R.wait) for (let i = R.wait.length - 1; i >= 0; i--) { const w = R.wait[i]; w.t -= dt; if (w.t <= 0) { R.wait.splice(i, 1); if (w.run === R && R.state !== 'done') w.f(); } }
  fly(dt); hoistTick(dt);
    /* crates fall on their parachutes to the camp; the camp cheers */
    if (R.crates) for (let i = R.crates.length - 1; i >= 0; i--) { const c = R.crates[i]; c.t += dt; const k = Math.min(1, c.t / 2.2);
      c.m.position.x = lerp(c.m.position.x, c.to.x, ease(1.5, dt)); c.m.position.z = lerp(c.m.position.z, c.to.z + 3, ease(1.5, dt)); c.m.position.y = lerp(c.m.position.y, c.to.y, ease(1.1, dt));
      c.m.rotation.z = Math.sin(c.t * 2) * 0.12; if (c.t > 6) { W.scene.remove(c.m); R.crates.splice(i, 1); } void k; }
    if (R.camp && R.camp.cheer > 0) { R.camp.cheer -= dt; R.camp.people.forEach((m, i) => { const a = W.part(m, 'armL'), b = W.part(m, 'armR'), w = Math.sin(now / 110 + i) * 0.4; if (a) a.rotation.z = 2.5 + w; if (b) b.rotation.z = -2.5 - w; m.position.y = R.camp.y + Math.abs(Math.sin(now / 160 + i)) * 0.5; }); }
}

let tick = 0, camDown = 0, camMap = null; const camA = new THREE.Vector3(), camQ = new THREE.Quaternion();
function frame(now) {
  requestAnimationFrame(frame);
  meter.tick(now); let dt = last ? clamp((now - last) / 1000, 0, 0.05) : 0; if (now - last > 1000) dt = 0; last = now;   /* its own clock: a slow frame still moves (the meter's gap rule is for its log) */
  if (paused || !R || R.state === 'done') dt = 0;
  if (W.Q) W.Q.tick(dt || 1 / 60);
  if (R && dt) { sim(dt, now);
    if (R.state === 'fly' && R.cur && R.cur.coach && STAGES[R.stage].key !== 'supply' && !R.hoist && (tick++ % 10 === 0)) coach(coachLine(R.cur));
    if (STAGES[R.stage].key !== 'supply' && R.M.readout && !R.hoist) { const p = here(), w = $('#where'); if (w) { const cx = Math.round(p[0]), cy = Math.round(p[1]), on = Math.hypot(p[0] - cx, p[1] - cy) < 0.32;
        w.hidden = !(p[0] > -0.6 && p[1] > -0.6 && p[0] < 8.6 && p[1] < 8.6); w.innerHTML = on ? 'You are on <b>' + B.pt(cx, cy) + '</b>' : 'across ' + p[0].toFixed(1) + ', up ' + p[1].toFixed(1); } }
    else if ($('#where')) $('#where').hidden = true;
    const wi = $('#wind'); if (wi) { wi.hidden = Math.abs(R.wind) < 0.6; wi.firstChild.style.transform = 'scaleX(' + (R.wind < 0 ? -1 : 1) + ')'; }
    /* sound: the rotor (the wind recording, pitched by speed), the water near the river and falls, the rain in the storm */
    const sp = Math.hypot(heli.vx, heli.vz); setLoop(SND.rotor, 0.32, 0.85 + sp / 40);
    setLoop(SND.water, clamp(1 - Math.abs(heli.z - ZONES.fall) / 140, 0, 1) * 0.5 + clamp(1 - Math.abs(heli.x - riverX(heli.z)) / 40, 0, 1) * 0.08);
    setLoop(SND.rain, W.storm() * 0.4);
    if (W.storm() > 0.8 && Math.random() < dt * 0.12) { W.flash(); setTimeout(() => snd('thunder', 0.5), 400 + Math.random() * 900); }
    /* the downwash on the water and the meadow */
    if (Math.random() < dt * 14 && heli.y - ground(heli.x, heli.z) < 14 && !P.calm) { const g = ground(heli.x, heli.z), wet = Math.abs(heli.x - riverX(heli.z)) < 7;
      fx[wet ? 'splash' : 'dust'](new THREE.Vector3(heli.x + (Math.random() - 0.5) * 5, g + 0.2, heli.z + (Math.random() - 0.5) * 5), wet ? 4 : 3, wet ? 0xe8f6ff : 0xcfe0a8); }
    if (Math.abs(heli.z - ZONES.fall) < 40 && Math.random() < dt * 20) fx.splash(new THREE.Vector3(riverX(ZONES.fall) + (Math.random() - 0.5) * 12, 1, ZONES.fall + 2), 6);
  } else if (!R) { setLoop(SND.rotor, 0); setLoop(SND.water, 0); setLoop(SND.rain, 0); }
  else { setLoop(SND.rotor, 0); setLoop(SND.rain, 0); setLoop(SND.water, 0); }
  /* the look: the helicopter (Dot's painting) banks and bobs; its shadow on the land; the hoist line and basket */
  const s = heli.sprite, bob = Math.sin(now / 420) * 0.25;
  s.position.set(heli.x, heli.y + bob, heli.z); s.material.rotation = heli.bank + Math.sin(now / 90) * 0.06 * heli.wob;
  const g = ground(heli.x, heli.z); heli.shadow.position.set(heli.x, g + 0.25, heli.z); const hh = heli.y - g; heli.shadow.scale.setScalar(clamp(1.3 - hh / 60, 0.5, 1.2)); heli.shadow.material.opacity = clamp(0.4 - hh / 70, 0.06, 0.35);
  const H = R && R.hoist; heli.line.visible = heli.basket.visible = !!H;
  if (H) { const y0 = heli.y - 1.6, y1 = y0 - H.len; heli.line.geometry.attributes.position.setXYZ(0, heli.x, y0, heli.z); heli.line.geometry.attributes.position.setXYZ(1, heli.x, y1, heli.z); heli.line.geometry.attributes.position.needsUpdate = true; heli.basket.position.set(heli.x, y1 - 0.6, heli.z); }
  camDown = lerp(camDown, R && STAGES[R.stage].key !== 'supply' && R.state !== 'climb' ? 1 : 0, 0.04);
  if (Math.hypot(W.camera.position.x - heli.x, W.camera.position.z - heli.z) > 80) { cam.snap(); camMap.snap(); }   /* after a long pause or a skip the camera jumps to the helicopter */
  const tt = { x: heli.x, y: heli.y, z: heli.z, ground: heli.y - 4, lean: clamp(heli.vx / 12, -1, 1), speed: clamp(Math.abs(heli.vz) / 30, 0, 1), streak: 0 };
  camMap.update(dt || 0, tt); camA.copy(W.camera.position); camQ.copy(W.camera.quaternion);
  if (R) { const gk = STAGES[R.stage].key === 'storm' ? 'storm' : 'find'; if (W.grids[gk] && W.grids[gk].on) W.grids[gk].follow(heli.x, heli.z); }
  cam.update(dt || 0, tt);
  if (camDown > 0.001) { W.camera.position.lerp(camA, camDown); W.camera.quaternion.slerp(camQ, camDown); }
  { const c = W.camera.position, gmin = Math.max(ground(c.x, c.z), ground(c.x, c.z - 6)) + 3; if (c.y < gmin) c.y = gmin; }   /* never inside a cliff */
  fx.tick(dt || 0); W.tick(dt || 0, heli.sprite.position, R ? R.wind : 0);
  W.render();
}

/* ---------------- boot ---------------- */
async function boot() {
  W = await makeWorld({ canvas: $('#world'), labels: stageBox });
  cam = GFX.chaseCam(W.camera, { back: 17, up: 6.5, look: 26, lookUp: 1.5, fov: 58, follow: 4, portraitBack: 8, portraitUp: 4, maxRoll: 0.05 });
  camMap = GFX.chaseCam(W.camera, { back: 20, up: 22, look: 20, lookUp: -10, fov: 58, follow: 4, portraitBack: 10, portraitUp: 8, maxRoll: 0.02, punch: 2 });   /* stages 1 and 3: higher, looking down on the grid like a map */
  fx = GFX.fx(W.scene, W.camera, W.Q);
  const tl = new THREE.TextureLoader(); const ht = tl.load(PIC.heli); ht.colorSpace = THREE.SRGBColorSpace;
  heli.sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: ht, transparent: true, alphaTest: 0.05 })); heli.sprite.scale.set(7.2, 5.4, 1); heli.sprite.center.set(0.5, 0.42); W.scene.add(heli.sprite);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(3.2, 24), new THREE.MeshBasicMaterial({ color: 0x0c1a10, transparent: true, opacity: 0.35, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.renderOrder = 2; heli.shadow = sh; W.scene.add(sh);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 1, 0], 3));
  heli.line = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0x2a2a2a })); heli.line.frustumCulled = false; W.scene.add(heli.line);
  const bt = tl.load(PIC.hoist); bt.colorSpace = THREE.SRGBColorSpace; bt.repeat.set(1, 0.3); bt.offset.set(0, 0.0);
  heli.basket = new THREE.Sprite(new THREE.SpriteMaterial({ map: bt, transparent: true, alphaTest: 0.05 })); heli.basket.scale.set(3.2, 2.4 * 1.2, 1); W.scene.add(heli.basket);
  const rs = () => { W.resize(); fx.viewHeight(W.renderer.domElement.clientHeight); }; addEventListener('resize', rs); rs();
  title();
  requestAnimationFrame(frame);
  if (Q.get('m') && Q.get('go') === '1') { P.mission = Q.get('m'); begin(); }
  /* for the tests and the Chromebook log */
  window.__jungle = {
    B, W, heli, keys, touch,
    state: () => R && { stage: STAGES[R.stage].key, state: R.state, k: R.k, of: R.items.length, cur: R.cur, first: R.first, misses: R.misses, rescued: R.rescued, hoist: !!R.hoist, rings: R.rings && R.rings.list.map((r) => ({ v: r.v, x: r.x, y: r.y, z: r.z })), paused, steered: R.steered, bank: heli.bank3, turbo: heli.turbo, wind: R.wind, log: R.log.length },
    begin: (m) => { P.mission = m || 'T'; begin(); },
    put: (x, z) => { heli.x = x; heli.z = z; heli.vx = heli.vz = 0; },
    goPoint: (x, y) => { const key = STAGES[R.stage].key === 'storm' ? 'storm' : 'find', G = GRIDS[key]; heli.x = G.x0 + G.s * x; heli.z = G.z0 - G.s * y; heli.vx = heli.vz = 0; R.steered = true; },
    hoist, aim: aimAt, pause, warp: (n) => { clearRings(); if (n === 1) { heli.z = -120; heli.x = 0; } if (n === 2) { heli.z = ZONES.fall - 40; heli.y = 60; W.setStorm(1); } startStage(n); if (n === 1) { heli.z = ZONES.gorge0 + 5; } },
    step: (secs, h) => { const n = Math.round(secs * 30); for (let i = 0; i < n; i++) { if (h) h(i); if (R && !paused && R.state !== 'done') sim(1 / 30, performance.now()); } },
    meter: () => meter.report(), quality: () => W.Q.q
  };
}
boot();
