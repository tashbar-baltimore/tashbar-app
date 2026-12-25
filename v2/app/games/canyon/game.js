/* v2/app/games/canyon/game.js: CANYON WINGS, the play (seat ADV-CANYON, 2026-12-24; GAMES-2-REBUILD.md adventure #16, Meir 00:51 ET:
   "Canyon Wings: stunt-plane canyon obstacles and increasing maneuvers powered by mental math").
   He flies Zeidy's red plane down a winding red-rock canyon the whole time. The math is the flying:
     a question shows; three rings of light come up the canyon, each with a number; he steers through the ring with the answer.
     A first-try right answer banks one POWER (up to 3), spent on a turbo or a stunt. Each leg has a stunt spot, and each leg's stunt is bigger:
       Leg 1 THE RED NARROWS: the barrel roll through the Red Arch;  Leg 2 ARCH ALLEY: the knife edge through the Needle (two pillars
       close together);  Leg 3 THE HOODOO RUN (sunset, gusts of wind): the loop over the Great Arch.
     With a stunt banked he presses Space (Stunt) at the spot and the plane flies it; with none he flies round, and the card says how to earn one.
   A miss names his mistake (made 10 but kept all 5, lost the zero, added instead of times ...) and the How to do it shows the head-math way;
   that question comes back once at the end of the leg, unpaid. A ring he never steered for is not an answer: it comes back.
   Controls (HoS 2:47 PM ET, the flight rule for every racing game): Space = hold to fly faster, release = cruise; Shift / B = slow down to think
   (hold); arrows / WASD = steer left, right, up, down; T = turbo, X / Enter = stunt (both spend power he banked with first-try answers, when he
   chooses; a turbo never eats the time for the next ring: it cannot start close to one and cuts out before one); 
   P / Esc = pause. Touch: the stick, Gas, Slow, Turbo, Stunt. (No tap-to-answer: he steers every answer.) Pause stops everything.
   Money: STAGE.right / STAGE.wrong only; the server sets every amount. */
import GFX from '../../stage/gfx-kit.js';
import { makeWorld, canyonX, ground, FLOOR } from './world.js';
const THREE = GFX.THREE, { clamp, lerp, ease } = GFX;
const S = window.STAGE, K = window.GKIT, B = window.CANYONBANK;
const $ = (q) => document.querySelector(q);
const Q = new URLSearchParams(location.search);
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PIC = { open1: '/pics/dash-open-w2-1.webp', open2: '/pics/dash-great-gate-2-1.webp', open3: '/pics/dash-open-w4-1.webp', end: '/pics/dash-open-w2-2.webp' };
const SND = { air: 'game-sfx-wind', water: 'game-sfx-water', bump: 'sfx-bump-1', boost: 'sfx-launch', ring: 'sfx-whoosh-2', stunt: 'sfx-whoosh',
  leg: 'sfx-fanfare-1', click: 'game-sfx-click', right: 'sfx-right-5' };
/* (the sound files, named so v2/build.js copies them: /sounds/game-sfx-wind.mp3 /sounds/game-sfx-water.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-launch.mp3
   /sounds/sfx-whoosh-2.mp3 /sounds/sfx-whoosh.mp3 /sounds/sfx-fanfare-1.mp3 /sounds/game-sfx-click.mp3 /sounds/sfx-right-5.mp3
   /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3) */
const LEGS = [
  { name: 'Leg 1 · The Red Narrows', goal: 'Fly through the ring with the answer.', stunt: 'roll', spot: 'The Red Arch', trick: 'barrel roll' },
  { name: 'Leg 2 · Arch Alley', goal: 'The rings are high and low now. Steer up and down too.', stunt: 'knife', spot: 'The Needle', trick: 'knife edge' },
  { name: 'Leg 3 · The Hoodoo Run', goal: 'Wind pushes you. Steer round the rock pillars.', stunt: 'loop', spot: 'The Great Arch', trick: 'loop' }
];
const GAP = 165;   /* the rings come up this far ahead (about 8 seconds at cruise, 16 slowed down) */
const SLOT = 13;   /* the rings sit at u = -13, 0, 13 across the canyon */

/* ---------------- the page ---------------- */
const ui = $('#ui');
let W = null, fx = null, meter = GFX.meter();
const P = { mission: Q.get('m') || null, calm: K.still(), from: Q.get('from') || '' };
const pl = { z: 0, u: 0, y: 14, vu: 0, vy: 0, speed: 0, bank: 0, pitch: 0, roll: 0, turbo: 0, wob: 0, charges: 0, stunt: null };
const keys = {}; const touch = { sx: 0, sy: 0, slow: false, gas: false };
let R = null, paused = false, last = 0;
const sounds = {};
function loopA(n) { if (sounds[n]) return sounds[n]; const a = new Audio('/sounds/' + n + '.mp3'); a.loop = true; a.volume = 0; sounds[n] = a; return a; }
function setLoop(n, v, rate) { const a = loopA(n); const want = S.mute || paused ? 0 : v; a.volume = clamp(lerp(a.volume, want, 0.08), 0, 1); if (rate) { try { a.playbackRate = rate; } catch (e) {} }
  if (want > 0.01 && a.paused) { const p = a.play(); if (p && p.catch) p.catch(() => {}); } else if (want <= 0.01 && a.volume < 0.02 && !a.paused) a.pause(); }
const snd = (n, v) => K.sound(SND[n] || n, v == null ? 0.6 : v);
const say = (t) => S.speak(t);
const X = () => canyonX(pl.z) + pl.u;   /* the plane's world x */

/* ---------------- the title: choose the mission ---------------- */
function bestOf(id) { try { return +(localStorage.getItem('cw-best-' + id) || 0); } catch (e) { return 0; } }
function stuntsAll() { try { return +(localStorage.getItem('cw-stunts') || 0); } catch (e) { return 0; } }
function title() {
  K.hush(); R = null; paused = false;
  const rec = P.mission || (bestOf('K') >= 2 ? (bestOf('A') >= 2 ? 'S' : 'A') : 'K');
  ui.innerHTML = `<div class="cw-title"><div class="cw-tcard">
      <h1>Canyon Wings</h1><p class="cw-tline">Fly the red plane down the canyon. Work it out in your head. Fly through the right ring.</p>
      <div class="cw-missions" role="radiogroup" aria-label="Mission">${B.missions.map((m) => `<button class="cw-mis${m.id === rec ? ' on' : ''}" data-m="${m.id}" role="radio" aria-checked="${m.id === rec}">
        <b>${m.name}</b><span>${m.grade}</span><em>${'★'.repeat(bestOf(m.id))}${'☆'.repeat(3 - bestOf(m.id))}</em></button>`).join('')}</div>
      <p class="cw-log">${stuntsAll() ? 'Stunts you have flown: <b>' + stuntsAll() + '</b>' : 'Right the first time earns power: for a turbo, a roll, a knife edge, a loop.'}</p>
      <button class="st-go cw-start" id="go">Start the flight</button>
      <p class="cw-keys"><span>Space</span> faster · <span>Shift</span> slow · <span>← → ↑ ↓</span> steer · <span>T</span> turbo · <span>X</span> stunt · <span>P</span> pause</p>
    </div></div>`;
  let pick = rec;
  ui.querySelectorAll('.cw-mis').forEach((b) => { b.onclick = () => { pick = b.dataset.m; ui.querySelectorAll('.cw-mis').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
  $('#go').onclick = () => { snd('click', 0.4); P.mission = pick; if (Q.get('skipopen') === '1' || window.__cwSeenOpen) begin(); else opening(); };
}
function opening() {
  window.__cwSeenOpen = true;
  K.opening({ title: 'Canyon Wings', music: 'game-music-play', scenes: [
    { bg: PIC.open1, line: 'The red canyon. Long, deep and winding.', alt: 'Tall red canyon walls and a path between them' },
    { bg: PIC.open2, line: 'Fly down it in Zeidy\u2019s red plane.', alt: 'A great gate in the red canyon' },
    { bg: PIC.open3, line: 'Work it out in your head. Fly through the right ring.', alt: 'Desert dunes in the evening light' }], onDone: begin });
}

/* ---------------- a run ---------------- */
function begin() {
  const M = B.mission(P.mission), deal = B.deal(M.id);
  R = { M, deal, leg: 0, k: 0, items: deal.legs[0].slice(), cur: null, first: 0, asked: 0, misses: 0, slips: {}, retry: [], state: 'fly', rings: null, steered: false,
    log: [], gt: 0, wait: [], stunts: 0, stuntTry: 0, spot: null, finish: null, wind: 0, lastZ: 0, pillars: [] };
  const total = deal.legs.reduce((n, l) => n + l.filter((it) => !it.model).length, 0); R.total = total;
  S.mount({ grower: { label: 'Rings', slots: total }, key: 'canyon-' + M.id });
  Object.assign(pl, { z: 0, u: 0, y: 14, vu: 0, vy: 0, speed: M.cruise, bank: 0, pitch: 0, roll: 0, turbo: 0, wob: 0, charges: 0, stunt: null });
  camSnap = true; W.setLeg(0);
  ui.innerHTML = `<div class="cw-run">
      <div id="hud"></div>
      <div class="cw-top"><div class="cw-stage" id="stg"></div><button class="cw-pause" id="pz" aria-label="Pause">⏸</button></div>
      <div class="cw-card" id="card" aria-live="polite"></div>
      <div class="cw-coach" id="coach" hidden></div>
      <div class="cw-side"><div class="cw-turbo" id="tb" aria-label="Power banked"></div><div class="cw-wind" id="wind" hidden><i>➜</i><span>wind</span></div></div>
      <div class="cw-radio" id="radio" hidden></div>
      <div class="cw-pad" id="pad">
        <div class="cw-stick" id="stick" aria-label="Steer"><i id="knob"></i></div>
        <div class="cw-btns"><button class="cw-b cw-stunt" id="bs">Stunt</button><button class="cw-b cw-tbtn" id="bt">Turbo</button><button class="cw-b cw-brake" id="bb">Slow</button><button class="cw-b cw-gas" id="bg">Gas</button></div>
      </div></div>`;
  wirePad(); hud();
  $('#pz').onclick = () => pause(true);
  K.music.play('game-music-play'); K.music.level(0);
  startLeg(0);
}
function hud() { const h = $('#hud'); if (!h) return; h.innerHTML = S.hud(); S.wire();
  const tb = $('#tb'); if (tb) tb.innerHTML = '<b>Power</b>' + [0, 1, 2].map((i) => '<i class="' + (i < pl.charges ? 'on' : '') + '"></i>').join('') + (pl.turbo > 0 ? '<em>TURBO!</em>' : '');
  const bt = $('#bt'); if (bt) bt.disabled = !(pl.charges > 0) || pl.turbo > 0;
  const bs = $('#bs'); if (bs) bs.disabled = !(pl.charges > 0) || !R || !R.spot; }
function startLeg(n) {
  R.leg = n; R.k = 0; R.items = R.deal.legs[n].slice(); R.retry = []; R.cur = null; R.stuntDone = false;
  const L = LEGS[n]; $('#stg').innerHTML = '<b>' + L.name + '</b><span>' + L.goal + '</span>';
  banner(L.name.split(' · ')[1], L.goal); snd('leg', 0.45); W.setLeg(n);
  if (n === 2) K.music.play('game-music-boss');
  later(n ? 1.2 : 0.6, next); hud();
}
function banner(a, b) { const d = document.createElement('div'); d.className = 'cw-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(() => d.remove(), 2600); }
function card(h) { const c = $('#card'); if (c) c.innerHTML = h; }
function coach(t) { const c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }
function sayBtn(t) { return '<button class="cw-say" data-say="' + esc(t) + '" aria-label="Hear it again">🔊</button>'; }
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.cw-say'); if (b) say(b.dataset.say); });

/* the next question of this leg; after the third, the leg's stunt spot; after the last (and the ones that come back), the next leg */
function next() {
  if (!R || R.state === 'done') return;
  if (R.k === 3 && !R.stuntDone) { R.stuntDone = true; return stuntSpot(); }
  if (R.k >= R.items.length) { if (R.retry.length) { R.items.push(...R.retry); R.retry = []; } else return legDone(); }
  const it = R.cur = R.items[R.k]; it.tries = it.tries || 0; R.steered = false; R.aim = null;
  if (!it.model) { R.asked++; S.item(); if (it.tries) { S.miss = true; S.prevMiss = true; } }   /* a question that comes back after a miss: practice, not a first try */
  R.tq = R.gt;
  card('<p class="cw-ask"><span class="cw-num">' + esc(it.q) + '</span></p><p class="cw-q">' + (it.model ? 'Watch me work it out.' : 'Fly through the ring with the answer.') + '</p>' + sayBtn(it.say));
  placeRings(it);
  if (it.model) { R.state = 'model'; R.modelK = 0; const st = B.watch(it); const show = (i) => { if (R.state !== 'model' || R.items[R.k] !== it) return; R.modelK = i; coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(st[i])); if (i + 1 < st.length) later(2.6, () => show(i + 1)); };
    show(0); say('Watch me. ' + st.join(' ')); R.aim = it.chutes.indexOf(it.ans); }
  else { R.state = 'fly'; coach(it.coach ? '<b>Together:</b> ' + esc(B.howTo(it).slice(0, -1).join(' ')) : ''); say(it.say); }
}

/* ---------------- the rings ---------------- */
function placeRings(it) {
  clearRings();
  const z = Math.min(pl.z - GAP - (pl.turbo > 0 ? pl.turbo * 36 : 0), R.lastZ - 130);   /* a turbo never eats the time to think */
  const hs = R.leg === 0 ? [13, 13, 13] : R.leg === 1 ? [[7, 20, 13], [20, 8, 14], [12, 20, 7]][R.k % 3] : [[9, 17, 25], [24, 10, 16], [15, 25, 9]][R.k % 3];
  /* never a ring right in front of where he is: every answer is a move he makes (and holding still never answers by luck) */
  const fy0 = ground(canyonX(z), z), ph = pl.y - ground(canyonX(pl.z), pl.z);
  if (hs.some((h, i) => Math.abs((i - 1) * SLOT - pl.u) < 7 && Math.abs(h - ph) < 7)) { const up = ph < 17 ? 1 : -1; for (let i = 0; i < 3; i++) hs[i] = clamp(hs[i] + up * 9, 6, 32); }
  const list = it.chutes.map((v, i) => { const u = (i - 1) * SLOT, x = canyonX(z) + u, y = fy0 + hs[i];
    const m = W.ring(0xffc93a); m.position.set(x, y, z);
    const el = document.createElement('div'); el.className = 'cw-ringnum'; el.textContent = v;   /* not a button: he steers to answer (a tap would fly it for him) */
    const lab = W.labels.pin(el, new THREE.Vector3(x, y, z), { minPx: 40, row: 'rings' });
    return { v, m, lab, u, y, z }; });
  R.rings = { list, z, passed: false }; R.lastZ = z;
  /* the leg's scenery round the rings: an arch over them in Arch Alley, pillars between them on the Hoodoo Run */
  R.deco = [];
  if (R.leg === 1) { const a = W.clone('game-canyon-arch-2', 2.3); a.position.set(canyonX(z - 25), ground(canyonX(z - 25), z - 25) - 1, z - 25); R.deco.push(a); }
  if (R.leg === 2) [-0.5, 0.5].forEach((f, i) => { const u = f * SLOT, pz = z + 45 + i * 25, p = W.clone('game-canyon-pillar-2', 1.05); p.position.set(canyonX(pz) + u, ground(canyonX(pz) + u, pz) - 0.5, pz); R.deco.push(p); R.pillars.push({ u, z: pz, r: 3.2 }); });   /* weave between them on the way to the rings */
}
function clearRings() { if (!R || !R.rings) return; R.rings.list.forEach((r) => { W.drop(r.m); W.labels.drop(r.lab); }); R.rings = null; }

function ringPass() {
  const rs = R.rings; if (!rs || rs.passed || pl.z > rs.z) return;
  rs.passed = true; const it = R.cur;
  let hit = -1; rs.list.forEach((r, i) => { if (Math.hypot(pl.u - r.u, pl.y - r.y) < 5.2) hit = i; });
  const keepDeco = R.deco; later(4, () => keepDeco.forEach((d) => W.drop(d)));
  if (it.model) { clearRings(); coach('That is how. <b>Now you fly!</b>'); say('That is how. Now you fly.'); fx.sparks(new THREE.Vector3(X(), pl.y, pl.z), 26, 0xffd66a); R.k++; later(1.2, next); return; }
  if (hit < 0 || !R.steered) {   /* missed every ring, or never steered (an idle boy): not an answer; it comes back */
    coach(hit < 0 ? 'Missed the rings. It comes back. Steer into one!' : 'Steer into a ring to answer. It comes back.');
    it.tries = Math.max(it.tries || 0, 1); R.retry.push(it); R.items.splice(R.k, 1); clearRings();   /* a skipped ring comes back, not as a first try */ later(1.4, () => { coach(''); next(); }); return; }
  const v = rs.list[hit].v, j = B.judge(it, v), el = rs.list[hit].lab.el;
  snd('ring', 0.5); fx.sparks(rs.list[hit].m.position, 30, j.ok ? 0xffd66a : 0x9ec9ff);
  if (j.ok) { right(el); clearRings(); R.k++; later(0.6, next); return; }
  /* a miss: the right ring turns green and stays, the card shows the whole sum, the plane slows; the next question waits for Got it */
  const good = rs.list.find((r) => r.v === it.ans); rs.list.forEach((r) => { r.m.material.color.setHex(0x3fe07a); r.m.visible = r === good; r.lab.el.classList.toggle('cw-good', r === good); r.lab.el.style.display = r === good ? '' : 'none'; });
  const keep = R.rings; R.rings = null; later(4, () => keep.list.forEach((r) => { W.drop(r.m); W.labels.drop(r.lab); }));
  card('<p class="cw-ask"><span class="cw-num cw-shown">' + esc(it.q) + ' = ' + it.ans + '</span></p><p class="cw-q">Not ' + esc(String(v)) + '.</p>');
  R.state = 'miss'; wrong(el, j, it); if (!it.back) { it.back = true; R.retry.push(Object.assign({}, it, { tries: 1, coach: true })); }
  R.k++;
}

/* ---------------- the stunt spots ---------------- */
function stuntSpot() {
  const L = LEGS[R.leg], z = Math.min(pl.z - GAP - 40, R.lastZ - 150), cx = canyonX(z), gy = ground(cx, z);
  const deco = [];
  if (L.stunt === 'roll') { const a = W.clone('game-canyon-arch-2', 1.25); a.position.set(cx, gy - 1, z); deco.push(a); R.pillars.push({ u: -11.2, z, r: 3.4 }, { u: 11.2, z, r: 3.4 }); }   /* clear under it: 15 m high, 22 m wide */
  if (L.stunt === 'knife') [-3.6, 3.6].forEach((u) => { const p = W.clone('game-canyon-pillar-2', 1.15); p.position.set(cx + u + Math.sign(u) * 3.2, ground(cx + u, z) - 0.5, z); deco.push(p); R.pillars.push({ u: u + Math.sign(u) * 3.2, z, r: 5.6, needle: true }); });   /* wings level, the gap is too narrow: only the knife edge fits */
  if (L.stunt === 'loop') { const a = W.clone('game-canyon-arch-2', 1.6); a.position.set(cx, gy - 1, z); deco.push(a); R.pillars.push({ u: -14.4, z, r: 4 }, { u: 14.4, z, r: 4 }); }
  R.spot = { z, deco, y: L.stunt === 'roll' ? gy + 8 : L.stunt === 'knife' ? gy + 12 : gy + 10, done: false };
  R.cur = null; R.state = 'fly';
  const can = pl.charges > 0;
  card('<p class="cw-ask">Stunt ahead: <b>' + L.spot + '</b></p><p class="cw-q">' + (can ? 'Wait for NOW. Then press <b>X</b> or <b>Stunt</b>.' : 'No power. Fly round it. Right the first time gives power.') + '</p>');
  say(can ? 'Stunt ahead. Wait for now.' : 'Stunt ahead. Fly round it.'); hud();
}
function stunt() {
  if (!R || paused || !R.spot || R.spot.done || R.spot.armed || pl.stunt) return;
  if (pl.charges <= 0) { coach('No power. Right the first time gives power.'); return; }
  const d = pl.z - R.spot.z, lead = LEAD[LEGS[R.leg].stunt];
  if (d > lead + WIN) { coach('Too soon! Press when it says NOW.'); snd('bump', 0.3); return; }   /* a timed skill: the NOW window */
  if (d < lead - 2) { coach('Too late! Next time press at NOW.'); return; }
  pl.charges--; R.stuntTry++; R.spot.armed = true; stuntFire(); hud();
}
const WIN = 30;   /* the NOW window: the last 30 m before the stunt starts */
const LEAD = { roll: 26, knife: 22, loop: 18 };   /* how far before the spot each stunt starts, so it happens right there */
function stuntFire() {
  const kind = LEGS[R.leg].stunt;
  R.spot.fired = true; card(''); pl.stunt = { kind, t: 0, y: R.spot.y, z0: pl.z, dur: kind === 'loop' ? 2.8 : kind === 'knife' ? 1.6 : 1.5 }; snd('stunt', 0.6); coach('');
}
function spotPass() {
  const sp = R.spot; if (!sp || sp.done || pl.z > sp.z - 6) return;
  sp.done = true; const flown = !!(sp.armed && (pl.stunt || R.flewStunt)); R.flewStunt = false;
  if (flown) { R.stunts++; addStunts(1); banner(LEGS[R.leg].trick.replace(/^./, (c) => c.toUpperCase()) + '!', 'Stunt ' + R.stunts + ' of 3'); fx.fireworks(new THREE.Vector3(X(), pl.y + 6, pl.z - 20), 2); snd('right', 0.5); }
  const keep = sp.deco; later(5, () => keep.forEach((d) => W.drop(d)));
  R.spot = null; hud(); later(0.8 + (pl.stunt ? (1 - pl.stunt.t) * pl.stunt.dur : 0), next);   /* the next question waits for the stunt to finish */
}
function turbo() {
  if (!R || paused || pl.turbo > 0 || pl.charges <= 0 || pl.stunt || R.state === 'model') return;
  if (R.rings && !R.rings.passed && pl.z - R.rings.z < 115) { coach('Turbo after this ring.'); return; }
  if (R.spot && !R.spot.done && pl.z - R.spot.z < 150) { coach('Save it for the stunt!'); return; }
  pl.charges--; pl.turbo = 2.6; snd('boost', 0.55); camShake = 0.3; hud();
}
function addStunts(n) { try { localStorage.setItem('cw-stunts', String(stuntsAll() + n)); } catch (e) {} }

/* ---------------- right and wrong (the shared stage pays and cheers; a first try banks a stunt) ---------------- */
function right(el) {
  S.right(el || $('#card'), { what: 'the gate' });
  if (!R.cur.tries) { R.first++; if (!R.cur.coach) pl.charges = Math.min(3, pl.charges + 1); }   /* power only from an unaided answer */
  R.log.push({ leg: R.leg, kind: R.cur.kind, ok: true, first: !R.cur.tries, ms: Math.round((R.gt - R.tq) * 1000) });
  coach(''); K.music.level(S.streak || 0); W.lamp((S.streak || 0) >= 3); hud();
}
function wrong(el, j, it) {
  R.misses++; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1; it.tries = (it.tries || 0) + 1;
  R.log.push({ leg: R.leg, kind: it.kind, ok: false, slip: j.slip, ms: Math.round((R.gt - R.tq) * 1000) });
  S.wrong(el || $('#card')); pl.wob = 1; W.lamp(false);
  const h = K.miss({ line: j.why, host: $('.cw-run') || document.body, howTo: (hh) => howTo(it, hh), onGo: () => { if (R && R.state === 'miss') { R.state = 'fly'; later(0.3, next); } } });
  if (R.slips[j.slip] === 2 && h) howTo(it, h);   /* the same mistake twice: the steps open by themselves before he goes on */
  hud();
}
function howTo(it, h) {
  const steps = B.howTo(it), d = document.createElement('div'); d.className = 'cw-how';
  d.innerHTML = '<h2>' + esc(it.q) + ' = ' + it.ans + '</h2><ol>' + steps.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol><button class="st-go" id="howok">Got it</button>';
  const bar = document.querySelector('.gk-miss'); if (bar) bar.hidden = true;   /* one gold button on the screen */
  ui.appendChild(d); say(steps.join(' ')); paused = true; R.howOpen = true; d.querySelector('#howok').onclick = () => { d.remove(); paused = false; R.howOpen = false; last = 0; h.close(false); };
}
function radioLine(t) { const r = $('#radio'); if (!r) return; r.hidden = false; r.textContent = t; clearTimeout(r._t); r._t = setTimeout(() => { r.hidden = true; }, 1800); }

function legDone() {
  coach(''); card('<p class="cw-ask">' + ['The Red Narrows: done!', 'Arch Alley: done!', 'The Hoodoo Run: done!'][R.leg] + '</p>');
  fx.fireworks(new THREE.Vector3(X(), pl.y, pl.z - 30), 3); snd('leg', 0.55);
  if (R.leg < 2) { R.state = 'between'; later(1.4, () => startLeg(R.leg + 1)); }
  else { /* the finish: the great sandstone gate across the canyon */
    const z = pl.z - 170, g = W.gate(7.5); g.position.set(canyonX(z), ground(canyonX(z), z) - 0.5, z); g.rotation.y = 0; R.finish = { z, g };
    card('<p class="cw-ask">Fly through the finish gate!</p>'); R.state = 'finish'; }
}

/* ---------------- the end ---------------- */
function finish() {
  R.state = 'done'; K.music.play(null); pl.z -= 60; pl.y = ground(canyonX(pl.z), pl.z) + 14; camSnap = true;   /* past the gate: the end card stands over the canyon
  */
  const pct = R.first / R.total, stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1;
  try { if (stars > bestOf(R.M.id)) localStorage.setItem('cw-best-' + R.M.id, String(stars)); } catch (e) {}
  const mins = R.gt / 60, dpm = R.log.length / Math.max(0.5, mins);
  window.__cwEnd = { stars, first: R.first, total: R.total, stunts: R.stunts, decisionsPerMin: +dpm.toFixed(1), log: R.log.slice(), slips: Object.assign({}, R.slips) };
  K.payoff({ bg: PIC.end, alt: 'The red canyon at sunset', line: 'You flew the whole canyon!' + (R.stunts ? ' ' + R.stunts + ' stunt' + (R.stunts === 1 ? '' : 's') + '.' : ''), stars, go: 'Next', onDone: () => endCard(stars) });
}
function endCard(stars) {
  const lesson = P.from === 'lesson';
  ui.innerHTML = '<div class="cw-end"><div class="cw-tcard"><h1>' + (stars === 3 ? 'All 3 stars!' : 'Flight done') + '</h1>' + S.finish(stars) +
    '<p class="cw-tline">' + R.first + ' of ' + R.total + ' right the first time · ' + R.stunts + ' of 3 stunts · ' + stuntsAll() + ' stunts in all</p>' +
    (lesson ? '<button class="st-go" id="back">Back to the lesson</button><button class="cw-plain" id="again">Fly again</button>' : '<button class="st-go" id="again">Fly again</button><button class="cw-plain" id="home">Choose a mission</button>') + '</div></div>';
  $('#again').onclick = () => begin();
  if ($('#home')) $('#home').onclick = () => title();
  if ($('#back')) $('#back').onclick = () => { K.hush(); window.parent.postMessage('half-done', location.origin); };
}

/* ---------------- pause ---------------- */
function pause(on) {
  if (!R || R.state === 'done' || on === paused) return; paused = on;
  let p = $('#pause'); if (p) p.remove();
  if (on) { p = document.createElement('div'); p.id = 'pause'; p.className = 'cw-pausebox';
    p.innerHTML = '<div class="cw-tcard"><h1>Paused</h1><p class="cw-tline">Take a break. Nothing moves until you come back.</p><button class="st-go" id="resume">Keep flying</button>' +
      '<label class="cw-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (less shaking and sparkles)</label><button class="cw-plain" id="quit">Choose a mission</button></div>';
    ui.appendChild(p); $('#resume').onclick = () => pause(false); $('#quit').onclick = () => { paused = false; title(); };
    $('#calm').onchange = (e) => { K.still(e.target.checked); P.calm = e.target.checked; };
    try { speechSynthesis.cancel(); } catch (e) {} }
  last = 0;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });

/* ---------------- input ---------------- */
const CODE = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ShiftLeft: 'slow', ShiftRight: 'slow', KeyB: 'slow', Space: 'gas' };
addEventListener('keydown', (e) => {
  if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.state !== 'done' && !R.howOpen) { pause(!paused); e.preventDefault(); } return; }
  if (paused || !R) return;
  const c = CODE[e.code]; if (c) { keys[c] = true; if (c !== 'slow' && c !== 'gas') { R.steered = true; R.aim = null; } e.preventDefault(); }
  if (e.code === 'KeyT') turbo();
  if (e.code === 'KeyX' || (e.code === 'Enter' && !(e.target && e.target.tagName === 'BUTTON'))) { stunt(); e.preventDefault(); }
});
addEventListener('keyup', (e) => { const c = CODE[e.code]; if (c) keys[c] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
function wirePad() {
  /* no touch screen: no stick; the buttons stay small and show their keys */
  if (!(navigator.maxTouchPoints > 0) && !('ontouchstart' in window)) { $('#pad').classList.add('cw-mouse');
    [['#bs', 'X'], ['#bt', 'T'], ['#bb', 'Shift'], ['#bg', 'Space']].forEach(([q, k]) => { const b = $(q); if (b) b.insertAdjacentHTML('beforeend', '<small>' + k + '</small>'); }); }
  const st = $('#stick'), kn = $('#knob'); let id = null;
  const set = (e) => { const r = st.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; const dx = clamp((e.clientX - cx) / (r.width / 2), -1, 1), dy = clamp((e.clientY - cy) / (r.height / 2), -1, 1);
    touch.sx = Math.abs(dx) > 0.15 ? dx : 0; touch.sy = Math.abs(dy) > 0.2 ? -dy : 0; kn.style.transform = 'translate(' + dx * 34 + 'px,' + dy * 34 + 'px)'; if ((touch.sx || touch.sy) && R) { R.steered = true; R.aim = null; } };
  st.addEventListener('pointerdown', (e) => { id = e.pointerId; st.setPointerCapture(id); set(e); e.preventDefault(); });
  st.addEventListener('pointermove', (e) => { if (e.pointerId === id) set(e); });
  const end = (e) => { if (e.pointerId !== id) return; id = null; touch.sx = touch.sy = 0; kn.style.transform = ''; };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  const hold = (b, k) => { b.addEventListener('pointerdown', (e) => { touch[k] = true; b.classList.add('on'); b.setPointerCapture(e.pointerId); e.preventDefault(); });
    const off = () => { touch[k] = false; b.classList.remove('on'); }; b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off); };
  hold($('#bb'), 'slow'); hold($('#bg'), 'gas');
  $('#bs').onclick = stunt; $('#bt').onclick = turbo;
}

/* ---------------- the flight ---------------- */
function fly(dt) {
  let side = (keys.r ? 1 : 0) - (keys.l ? 1 : 0) + touch.sx, climb = (keys.u ? 1 : 0) - (keys.d ? 1 : 0) + touch.sy;
  const slow = keys.slow || touch.slow;
  const floorY = ground(canyonX(pl.z), pl.z);
  /* steering to a ring (a tapped number, 1 2 3, or the Watch-me flight) */
  if (R.rings && R.aim != null && !R.rings.passed) { const r = R.rings.list[R.aim]; side = clamp((r.u - pl.u) * 0.3, -1, 1); climb = clamp((r.y - pl.y) * 0.25, -1, 1); }
  /* speed: cruise; Space for faster; Slow to think; the turbo only when he chooses it */
  const gas = keys.gas || touch.gas;
  let want = R.M.cruise; if (gas) want = R.M.cruise + 12; if (slow) want = 10; if (R.state === 'model') want = Math.min(want, 16); if (R.state === 'miss') want = 8;
  if (pl.turbo > 0) { pl.turbo -= dt; want = R.M.cruise + 26; if (R.rings && !R.rings.passed && pl.z - R.rings.z < 95) pl.turbo = 0; if (pl.turbo <= 0) { pl.turbo = 0; hud(); } }   /* cuts out before a ring */
  pl.speed = lerp(pl.speed, want, ease(slow ? 2.2 : pl.turbo > 0 ? 2.5 : 1.4, dt));
  const sp = R.spot;
  if (sp && !sp.done && !sp.armed && pl.charges > 0) { const d = pl.z - sp.z, lead = LEAD[LEGS[R.leg].stunt], now = d <= lead + WIN && d >= lead - 2;
    if (now !== sp.now) { sp.now = now; if (now) coach(''); card(now ? '<p class="cw-ask"><span class="cw-now">NOW!</span> Press <b>X</b> or <b>Stunt</b>.</p>' : '<p class="cw-ask">Stunt ahead: <b>' + LEGS[R.leg].spot + '</b></p><p class="cw-q">Wait for NOW. Then press <b>X</b> or <b>Stunt</b>.</p>'); if (now) say('Now!'); } }
  /* the stunt: once armed, the plane lines itself up with the spot and flies it there */
  if (sp && sp.armed && !pl.stunt && !sp.done && !sp.fired) { pl.u = lerp(pl.u, 0, ease(3, dt)); pl.y = lerp(pl.y, sp.y, ease(3, dt)); pl.vu = pl.vy = 0; side = climb = 0;
    if (pl.z - sp.z <= LEAD[LEGS[R.leg].stunt]) stuntFire(); }
  if (pl.stunt) { const s = pl.stunt; s.t += dt / s.dur; const k = clamp(s.t, 0, 1);
    pl.u = lerp(pl.u, 0, ease(5, dt)); pl.vu = 0;
    if (s.kind === 'roll') { pl.y = lerp(pl.y, s.y, ease(4, dt)); pl.roll = (1 - Math.cos(k * Math.PI)) * Math.PI; }
    if (s.kind === 'knife') { pl.y = lerp(pl.y, s.y, ease(4, dt)); pl.roll = Math.sin(clamp(k * 1.1, 0, 1) * Math.PI) * Math.PI / 2 * (k < 0.85 ? 1 : 1); }
    if (s.kind === 'loop') { const a = k * Math.PI * 2; pl.y = s.y + (1 - Math.cos(a)) * 16; pl.z = s.z0 - Math.sin(a) * 16 - k * 34; pl.pitch = a; }
    if (Math.random() < dt * 30) W.puff(new THREE.Vector3(X(), pl.y - 0.6, pl.z + 3));
    if (s.t >= 1) { pl.stunt = null; pl.roll = 0; pl.pitch = 0; R.flewStunt = true; }
  } else {
    pl.vu = lerp(pl.vu, side * 16, ease(3, dt)); pl.u += pl.vu * dt;
    pl.vy = lerp(pl.vy, climb * 11, ease(3, dt)); pl.y += pl.vy * dt;
  }
  /* wind on the Hoodoo Run */
  let wind = 0; if (R.leg === 2 && !pl.stunt) { const tt = R.gt; wind = (Math.sin(tt * 0.6) * 0.7 + Math.sin(tt * 1.7 + 1) * 0.3) * (2.2 + (R.M.id === 'S' ? 2 : R.M.id === 'A' ? 1 : 0)); pl.u += wind * dt; }
  R.wind = wind;
  if (!(pl.stunt && pl.stunt.kind === 'loop')) pl.z -= pl.speed * dt;
  if (sp && sp.armed && !sp.done && !sp.fired && !pl.stunt && pl.z < sp.z + LEAD[LEGS[R.leg].stunt] - 0.01 && pl.z > sp.z) stuntFire();
  /* the canyon: the walls push back softly, the floor and the rims hold him in */
  const lim = FLOOR - 6.5; if (Math.abs(pl.u) > lim) { pl.u = Math.sign(pl.u) * lim; if (Math.abs(pl.vu) > 6) bump('wall'); pl.vu *= -0.3; }
  const fy = ground(X(), pl.z) + 3; if (pl.y < fy) { pl.y = fy; if (pl.vy < -5) bump('ground'); pl.vy = 0; }
  pl.y = Math.min(pl.y, floorY + (pl.stunt ? 60 : 40));
  /* the pillars (Hoodoo Run, the Needle): a bump only wobbles and slows */
  if (!pl.stunt && !(sp && sp.armed && !sp.done)) for (const p of R.pillars) if (Math.abs(pl.z - p.z) < 3 && Math.abs(pl.u - p.u) < p.r + 1.5) { pl.u += Math.sign(pl.u - p.u || 1) * 2.5; bump('pillar'); }
  /* the look */
  pl.bank = lerp(pl.bank, -pl.vu * 0.05 - wind * 0.04, ease(5, dt)); if (!pl.stunt) pl.pitch = lerp(pl.pitch, pl.vy * 0.03, ease(4, dt));
  pl.wob = Math.max(0, pl.wob - dt * 1.5);
  ringPass(); spotPass();
  if (R.state === 'finish' && R.finish && pl.z < R.finish.z) finish();
  /* clean up old pillars */
  R.pillars = R.pillars.filter((p) => p.z < pl.z + 40);
}
function bump(kind) {
  if (pl.wob > 0.4) return; pl.wob = 1; camShake = 0.5; snd('bump', 0.5); pl.speed *= 0.7;
  radioLine(kind === 'pillar' ? 'Steer round the rock pillars.' : kind === 'wall' ? 'Stay away from the walls.' : 'Fly higher!');
}

/* ---------------- the camera: behind the plane, along the canyon ---------------- */
let camSnap = true, camShake = 0; const camPos = new THREE.Vector3(), camAim = new THREE.Vector3(), cw = new THREE.Vector3(), ca = new THREE.Vector3();
function camera(dt) {
  const port = W.camera.aspect < 0.9, lp = pl.stunt && pl.stunt.kind === 'loop', back = (port ? 22 : 15) + (lp ? 18 : 0), up = (port ? 7.5 : 5) + (lp ? 8 : 0);
  const zb = pl.z + back, za = pl.z - 34;
  cw.set(canyonX(zb) + pl.u * 0.8, (lp ? pl.stunt.y + 14 : pl.y) + up, zb); ca.set(canyonX(za) + pl.u * 0.6, pl.y + 1, za);
  if (camSnap || P.calm) { camPos.copy(cw); camAim.copy(ca); camSnap = false; } else { camPos.lerp(cw, ease(4, dt)); camAim.lerp(ca, ease(5, dt)); }
  const gmin = Math.max(ground(camPos.x, camPos.z), ground(camPos.x, camPos.z - 5)) + 3; if (camPos.y < gmin) camPos.y = gmin;
  W.camera.position.copy(camPos);
  if (camShake > 0 && !P.calm) { camShake = Math.max(0, camShake - dt * 1.8); W.camera.position.x += (Math.random() - 0.5) * camShake; W.camera.position.y += (Math.random() - 0.5) * camShake; }
  W.camera.lookAt(camAim); W.camera.rotateZ(P.calm ? 0 : -pl.bank * 0.12);
  const fov = (port ? 72 : 60) + (P.calm ? 0 : clamp((pl.speed - 20) * 0.5, -3, 9)); if (Math.abs(W.camera.fov - fov) > 0.05) { W.camera.fov = lerp(W.camera.fov, fov, ease(3, dt)); W.camera.updateProjectionMatrix(); }
}

/* ---------------- the frame ---------------- */
function later(sec, f) { const run = R; R.wait.push({ t: sec, f, run }); }   /* game-time waits: they stop when he pauses */
function sim(dt) {
  R.gt += dt;
  for (let i = R.wait.length - 1; i >= 0; i--) { const w = R.wait[i]; w.t -= dt; if (w.t <= 0) { R.wait.splice(i, 1); if (w.run === R && R.state !== 'done') w.f(); } }
  fly(dt);
}
function frame(now) {
  requestAnimationFrame(frame);
  meter.tick(now); let dt = last ? clamp((now - last) / 1000, 0, 0.05) : 0; if (now - last > 1000) dt = 0; last = now;
  if (paused || !R || R.state === 'done') dt = 0;
  if (W.Q) W.Q.tick(dt || 1 / 60);
  if (R && dt) { sim(dt);
    setLoop(SND.air, 0.28, 0.75 + pl.speed / 45);
    setLoop(SND.water, clamp(1 - (pl.y - ground(X(), pl.z)) / 25, 0, 1) * 0.25);
    const wi = $('#wind'); if (wi) { wi.hidden = Math.abs(R.wind) < 0.8; wi.firstChild.style.transform = 'scaleX(' + (R.wind < 0 ? -1 : 1) + ')'; }
  } else { setLoop(SND.air, 0); setLoop(SND.water, 0); }
  /* the plane: along the canyon, banked, pitched, rolling in a stunt */
  const pg = W.plane, x = X(), dx = canyonX(pl.z - 4) - canyonX(pl.z + 4);
  pg.position.set(x, pl.y + (pl.stunt ? 0 : Math.sin(now / 500) * 0.15), pl.z);
  pg.rotation.set(0, 0, 0); pg.rotation.order = 'YXZ'; pg.rotation.y = Math.atan2(dx, -8); pg.rotation.x = -pl.pitch; pg.rotation.z = pl.bank + pl.roll + Math.sin(now / 70) * 0.05 * pl.wob;
  if (Math.hypot(W.camera.position.x - x, W.camera.position.z - pl.z) > 90) camSnap = true;
  camera(dt || 0);
  fx.tick(dt || 0); W.tick(dt || 0, pg.position, pl.speed);
  W.render();
}

/* ---------------- boot ---------------- */
async function boot() {
  W = await makeWorld({ canvas: $('#world'), labels: $('#labels') });
  fx = GFX.fx(W.scene, W.camera, W.Q);
  const rs = () => { W.resize(); fx.viewHeight(W.renderer.domElement.clientHeight); }; addEventListener('resize', rs); rs();
  title();
  requestAnimationFrame(frame);
  if (Q.get('m') && Q.get('go') === '1') { P.mission = Q.get('m'); begin(); }
  /* for the tests and the Chromebook log */
  window.__canyon = {
    B, W, pl, keys, touch,
    state: () => R && { leg: R.leg, state: R.state, k: R.k, of: R.items.length, cur: R.cur, first: R.first, misses: R.misses, stunts: R.stunts, charges: pl.charges, turbo: pl.turbo, spot: R.spot && { z: R.spot.z, y: R.spot.y },
      rings: R.rings && R.rings.list.map((r) => ({ v: r.v, u: r.u, y: r.y, z: r.z })), paused, steered: R.steered, wind: R.wind, log: R.log.length, z: pl.z, u: pl.u, y: pl.y, speed: pl.speed },
    begin: (m) => { P.mission = m || 'K'; begin(); },
    stunt, turbo, pause,
    step: (secs, h) => { const n = Math.round(secs * 30); for (let i = 0; i < n; i++) { if (h) h(i); if (R && !paused && R.state !== 'done') sim(1 / 30); } },
    meter: () => meter.report(), quality: () => W.Q.q
  };
}
boot();
