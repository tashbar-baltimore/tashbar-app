/* v2/app/games/yard/game.js: THE BUILDERS' YARD 2.0, the game (HoS 2026-12-15: every game rebuilt in 2.0 "with a whole nother level of
   excitement, of function, of graphics, of upgrades, of purpose ... immersive ... real").
   Story: families are moving into the Golden City's new quarter before Pesach. The yard is his: every site's order comes to him, he makes up
   the load (stone slabs = hundreds, beams = tens, blocks = ones) or writes the slip, and the crane lifts exactly what he sent onto the Stone
   Gate, one stone per right load. The quarter grows on his plan, site by site.
   THE SKILL IS THE MOVE: he builds the number with his own hands, writes it with its 0s, compares and lines up real loads.
   PART TWO OF EVERY CORE SKILL (G00): one level per step of the four Grade 2 place-value rungs, in ladder order. A run COMPLEMENTS the
   lesson (the same steps: How to do it and the WHY are the lesson's words), REVIEWS (4 of 20 orders from levels he already passed, the most
   missed first), REINFORCES (a miss lights the wrong places on his own load, draws the right load place by place, and the order comes back
   3 and 8 orders later). Money: only the school server pays (src/GameCore.js re-checks every answer with the same 1.0 answer rule): with a boy signed in, each run is a
   server round (stage/server.js gcStart / gcSave) and the jar shows what it paid; with none, the jar is a PREVIEW. Right or wrong: only YARDBANK.judge says.
   LAUNCH (HoS 2026-12-18): when lessons/LESSONS.json lists lessons with a rung, the yard offers only the levels of those rungs (?all=1: every level). */
import { createYard } from './world.js';

const B = window.YARDBANK, H = window.YARDHELP, S = window.STAGE, esc = H.esc, dig = H.dig, fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const KEY = 'yard2', RUN = 20, REVIEW = 4, PASS = 17, RACE = 10, RACE_PASS = 9;
/* a finale for every yard (M3 review, GREAT-GAMES 2: each chapter its own big level). c1 is The Gate Raising (the arch, after every site);
   the others come when every site of their own yard is built. Paid by the server as that chapter's boss round (GameCore 'boss', lv = chapter). */
const FK = { c00: 'cart', c0: 'mule', c2: 'stone' };   /* each finale's prize in the yard (W.finaleStep, W.payoff) */
const BOSS = {
  c00: { n: 8, pass: 7, name: 'The Little Cart', tag: 'Before sundown', go: 'Load the little cart!', open: ['The little cart leaves at sundown!', 'Load 7 of 8 before the sun sets.'], win: 'The little cart is off!', winSay: 'The little cart is off! The children have their toys.', lose: 'The sun went down!' },
  c0: { n: 8, pass: 7, name: 'The Mule Cart', tag: 'Before sundown', go: 'Load the mule cart!', open: ['The mule cart leaves at sundown!', 'Load 7 of 8 before the sun sets.'], win: 'The mule cart is off!', winSay: 'The mule cart is off! The yard is ready for the big stones.', lose: 'The sun went down!' },
  c1: { n: RACE, pass: RACE_PASS, name: 'The Gate Raising', tag: 'The big day', go: 'Raise the gate!', open: ['The Gate Raising! Orders from every site.', 'Get ' + RACE_PASS + ' of ' + RACE + ' right to raise the gate.'], win: 'The gate is raised!', winSay: 'The gate is raised! The family is home for Pesach.', lose: 'Almost raised!' },
  c2: { n: 10, pass: 9, name: 'The Great Cornerstone', tag: 'The quarry’s big day', go: 'Cut the cornerstone!', open: ['The great cornerstone! The city gate needs the biggest stone in the land.', 'Get 9 of 10 before dark.'], win: 'The cornerstone is set!', winSay: 'The great cornerstone is set in the gate!', lose: 'Dark came too soon!' } };
const Y_CH = { c00: 'The Tiny Yard', c0: 'The Little Yard', c2: 'The Quarry' };
/* K OR OLDER (Meir 00:44: "distinguish K/older remedial mode"): an older boy who needs a Level K skill gets the same math, pieces and wall,
   but not the little-children story: ?older=1, a Grade 1-8 lesson that opened the game, or a boy who already passed a Grade 2 or higher level */
const OLDER_Q = (() => { if (/[?&]older=1(&|$)/.test(location.search)) return true; try { return window.parent !== window && /\/g[1-8]-/.test(parent.location.pathname); } catch (e) { return false; } })();
const olderNow = () => OLDER_Q || B.levels.some(l => (l.ch === 'c1' || l.ch === 'c2') && P.lv[l.id] && P.lv[l.id].pass);
const bossOf = race => race === true ? 'c1' : race;   /* start(null, true) is still The Gate Raising */
const SITES = { A1: 'the tool shed', A2: 'the mule stable', A3: 'the water trough', A4: 'the yard fence', A5: 'the gatekeeper’s hut', A6: 'the woodshed', A7: 'the scale house', A8: 'the rope store', AW: 'the book shelf', A9: 'the tool rack', B1: 'the first house', B2: 'the second house', B3: 'the third house', B4: 'the fourth house', E1: 'the well', E2: 'the well house roof', E3: 'the bakery oven',
  C1: 'the market hall', C2: 'the market roof', J1: 'the street of houses', J2: 'the scaffold tower', J3: 'the stonecutter’s bench', J4: 'the new Beis Midrash', D1: 'the market stalls', D2: 'the cobbler’s shop', D3: 'the school house', D4: 'the water tower', Q1: 'the quarry face', Q2: 'the stone scales', Q3: 'the quarry ramp',
  /* M3 seat (fresh review yard-m3-all): every level has a site, so every run ends, the plan opens and the opening names it */
  K8: 'the sand pile', K9: 'the wagon line', K1: 'the sand box', K2: 'the toy shelf', K3: 'the little cart', K6: 'the swing', K7: 'the bench', K4: 'the bird house', K5: 'the garden steps',
  D5: 'the shul steps', D6: 'the spice shop', D7: 'the fruit stand', W3: 'the mail box', W1: 'the post office', W2: 'the inn', R1: 'the milestone', R2: 'the road sign', R3: 'the toll house', R4: 'the weigh bridge',
  Q4: 'the stone sled', Q5: 'the cutting shed', Q6: 'the quarry office', Q7: 'the big pulley', Q8: 'the rock drill', Q9: 'the stone saw', X1: 'the pay table',
  X2: 'the order board', X3: 'the plan room', V1: 'the sharing tables', V2: 'the crate stacks', V3: 'the lime kiln', V4: 'the wagon line', V5: 'the long shed', V6: 'the great store',
  M1: 'the number gate', M2: 'the tall tower', M3: 'the counting house', M4: 'the round yard', M5: 'the adding mill', M6: 'the taking-away mill', M7: 'the lookout',
  N1: 'the two-row wall', Z1: 'the riddle stone', G1: 'the meeting hall', U1: 'the cube store', U2: 'the map wall', U3: 'the measuring post', U4: 'the screw bins' };
/* a level added later without a site still gets one (never 'undefined') */
const OLD_SITES = { K8: 'the gravel pile', K1: 'the tool chest', K2: 'the supply shelf', K3: 'the cart shed', K6: 'the work bench', K7: 'the yard bench', K4: 'the lookout post' };   /* an older boy's Level K sites: yard work, not toys */
const siteOf = id => (OLD_SITES[id] && olderNow() ? OLD_SITES[id] : SITES[id]) || 'the new site';
/* THREE MISSIONS (Meir 00:44): Level K counts and brings blocks for a wall; tens and ones (A, B, E) build a tower; adding, taking away and trading build a bridge */
const missionOf = id => { const L = id && B.level(id); if (!L) return 'wall'; return L.ch === 'c00' ? 'wall' : (L.ch === 'c0' || /^[BE]\d/.test(id)) ? 'tower' : L.ch === 'c2' ? 'bridge2' : 'bridge'; };
const MISSION = { wall: { a: 'a wall around', stones: 'Wall stones', done: 'The wall is finished!' }, tower: { a: 'a tower by', stones: 'Tower stones', done: 'The tower is finished! Up goes the roof.' }, bridge: { a: 'a bridge to', stones: 'Bridge stones', done: 'The bridge is finished! Here comes the mule.' }, bridge2: { a: 'a big bridge to', stones: 'Big bridge stones', done: 'The big bridge is finished! Here comes the mule.' } };
const jobOf = id => MISSION[missionOf(id)].a + ' ' + siteOf(id);
const GEAR = [   /* things he keeps: a rung mastered upgrades his yard, and they change the game */
  { id: 'awning', rung: 'MATH.PV.L03.02', name: 'A striped awning', what: 'Shade over your dispatch table.' },
  { id: 'lanterns', rung: 'MATH.PV.L03.03', build: 'bridge', name: 'Yard lanterns', what: 'Lanterns light the gate and the yard.' },
  { id: 'fast', rung: 'MATH.PV.L03.01', build: 'tower', name: 'A second treadwheel', what: 'Your crane drives and lifts faster.' },
  { id: 'gold', rung: 'MATH.PV.L03.04', build: 'bridge2', name: 'Golden capstones', what: 'The gate’s top stones shine gold.' }
];

let P = load();
/* LAUNCH (HoS 2026-12-18, first 2.0 launch set): the yard offers only the rungs of the lessons a boy can open (lessons/LESSONS.json, each row's
   "rung") in the plan, Next and the Gate Raising; an empty or missing list, or ?all=1 (the review page), offers every level. */
let ONLY = null;
async function launchRungs() {
  if (new URLSearchParams(location.search).get('all') === '1') return null;
  try { const j = await (await fetch('/lessons/LESSONS.json', { cache: 'no-cache' })).json(); const r = (j.lessons || []).map(l => l && l.rung).filter(Boolean);
    return r.length ? new Set(r) : null; } catch (e) { return null; }
}
function load() { try { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, miss: {}, race: false, loads: 0, seen: false }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
const passed = id => !!(P.lv[id] && P.lv[id].pass);
function has(g) { const x = GEAR.find(x => x.id === g); return !!(x && ((x.build && P.built && P.built[x.build]) || (B.masters[x.rung] || []).every(passed))); }   /* a machine comes with a mastered rung or his first finished build of its kind (Meir 00:44: unlock machinery) */
function gear() { const u = {}; GEAR.forEach(g => u[g.id] = has(g.id)); const pw = typeof preWins === 'function' ? preWins() : 0; if (pw >= 3) u.fast = true; if (pw >= 6) u.lanterns = true; if (pw >= 10) u.gold = true; return u; }   /* K1-YARD: his own right loads earn them too */
/* The Little Yard (chapter c0, Level 1) is on his ladder only once he came for it (a Level 1 lesson's game half) or played it */
function ladder() { const small = P.small || B.levels.some(l => l.ch === 'c0' && P.lv[l.id]), tiny = P.tiny || B.levels.some(l => l.ch === 'c00' && P.lv[l.id]);   /* The Tiny Yard (c00, Level K) the same way (YARD-K) */
  return B.levels.filter(l => ONLY ? ONLY.has(l.skill) : (small || l.ch !== 'c0') && (tiny || l.ch !== 'c00')); }
function nextLevel() { const L = ladder(); return L.find(l => !passed(l.id)) || L[L.length - 1]; }
const allDone = () => ladder().every(l => passed(l.id));
/* the finale he is ready for: a small yard (or the Quarry) whose sites on his ladder are all built and whose finale he has not won; then The Gate Raising after every site */
function bossDue() { const L = ladder(); for (const ch of ['c00', 'c0', 'c2']) { const own = L.filter(l => l.ch === ch); if (own.length && own.every(l => passed(l.id)) && !(P.boss || {})[ch]) return ch; }
  return allDone() && !P.race ? 'c1' : null; }
const QUARRY = id => /^(Q[1-57-9]|U3)$/.test(id || '');   /* Q6 (two-step stories, answers below 100): no cubes */   /* The Quarry (YARD-3): numbers to 9,999, a fourth piece, the cube = 1000 */
const SMALL = id => /^(A[235689]|K\d|Q6|X1|V4|U2)$/.test(id || '');   /* numbers below 100: no slabs on the panel (The Little Yard, The Tiny Yard) */

/* sounds of the yard: recorded files from art/sounds (GREAT-GAMES 9: never made in code). Named here so v2/build.js copies them:
   /sounds/game-sfx-stone-2.mp3 /sounds/game-sfx-stone-3.mp3 /sounds/sfx-thunk.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-place-1.mp3 /sounds/sfx-drop-1.mp3
   /sounds/game-sfx-carve.mp3 /sounds/game-sfx-lever.mp3 /sounds/sfx-streak-1.mp3 /sounds/sfx-streak-2.mp3 /sounds/sfx-streak-3.mp3 /sounds/sfx-streak-4.mp3
   /sounds/sfx-streak-5.mp3 /sounds/game-jingle-summit.mp3 /sounds/game-sfx-crystal.mp3; music: /sounds/game-music-city.mp3 /sounds/game-music-boss.mp3 */
const SFX = (function () {
  const C = {};
  function p(n, v) { if (S.mute) return; try { const a = (C[n] = C[n] || new Audio('/sounds/' + n + '.mp3')).cloneNode(); a.volume = v == null ? 0.7 : v; a.play().catch(() => {}); } catch (e) {} }
  return { fall() { p('sfx-thunk', 0.8); setTimeout(() => p('sfx-bump-1', 0.6), 240); }, stone(big) { p(big ? 'game-sfx-stone-3' : 'game-sfx-stone-2', 0.8); }, block(up) { p(up ? 'sfx-place-1' : 'sfx-drop-1', 0.45); },
    chisel() { p('game-sfx-carve', 0.55); }, creak() { p('game-sfx-lever', 0.5); }, clank() { p('game-sfx-couple', 0.6); }, water() { p('game-sfx-water', 0.55); }, horn() { p('game-sfx-horn', 0.5); }, step() { p('game-sfx-step', 0.5); }, streak(n) { p('sfx-streak-' + Math.max(1, Math.min(5, n - 1)), 0.55); }, jingle(n) { p(n, 0.75); } };
})();
/* the yard's music: the Golden City loop while he works, fuller as the streak climbs; the boss loop in the Gate Raising (GREAT-GAMES 9) */
const MUSIC = (function () {
  const T = {}, want = { n: null, v: 0.22 }; let on = null;
  function el(n) { if (!T[n]) { const a = new Audio('/sounds/' + n + '.mp3'); a.loop = true; a.volume = 0; T[n] = a; } return T[n]; }
  function fade(a, v) { clearInterval(a._f); a._f = setInterval(() => { const d = v - a.volume; if (Math.abs(d) < 0.03) { a.volume = v; clearInterval(a._f); if (!v) a.pause(); } else a.volume += Math.sign(d) * 0.03; }, 60); }
  function play(n) { want.n = n; if (S.mute) n = null; if (on === n) return; if (on) fade(T[on], 0); on = n; if (!n) return; const a = el(n); a.play().then(() => fade(a, want.v)).catch(() => { on = null; }); }
  function check() { if (S.mute) { if (on) { fade(T[on], 0); on = null; } } else if (want.n && on !== want.n) play(want.n); }   /* the mute button stops it; sound on starts it again */
  addEventListener('pointerdown', () => setTimeout(check, 0));
  return { play, check, now: () => want.n, level(streak) { want.v = 0.2 + Math.min(streak, 10) * 0.018; if (on) fade(T[on], want.v); }, stop() { play(null); } };
})();

const $ = s => document.querySelector(s), ui = $('#ui');
let W = null, R = null, cur = null, armed = false, seq = 0, inp = null, afterMiss = null;

/* ---------- Pause / Take a break (HoS 2026-12-23 2:33 PM: every game has one obvious Pause; time stops, exact resume, no points from it) ----------
   The yard, the wagon haul, the rush bell, the voice, the music and every next step wait; he comes back to the same order, his load as he left it. */
const PZ = { on: false, at: 0, wait: [], music: null };
function later(f, ms) { return setTimeout(function g() { if (PZ.on) PZ.wait.push(g); else f(); }, ms); }   /* a step that comes due during a break runs when he comes back */
function canPause() { return !!($('.yd-run') || (window.YDHAUL && YDHAUL.running)) && !$('.gk-pay'); }
function pause(on) {
  on = !!on; if (PZ.on === on || (on && !canPause())) return;
  PZ.on = on; document.body.classList.toggle('yd-paused', on); if (W && W.freeze) W.freeze(on); if (window.YDHAUL && YDHAUL.pause) YDHAUL.pause(on);
  if (on) { PZ.at = performance.now(); PZ.music = MUSIC.now(); MUSIC.play(null); try { S.speak(''); if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    const d = document.createElement('div'); d.className = 'yd-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Paused');
    d.innerHTML = '<div><h3>Paused</h3><p>Take a break. Your load waits right here.</p><button class="st-go" id="pzgo">Keep building</button></div>';
    document.body.appendChild(d); d.querySelector('#pzgo').onclick = () => pause(false); d.querySelector('#pzgo').focus(); return; }
  const d = $('.yd-pause'); if (d) d.remove(); const gone = performance.now() - PZ.at;
  if (cur && cur.t0) cur.t0 += gone;   /* the break is not thinking time: the rush bell and a fast load count only the time he played */
  if (PZ.music) MUSIC.play(PZ.music);
  const w = PZ.wait.splice(0); w.forEach(f => f());
  const h = $('#hear'); if (armed && h && h.onclick && !(window.YDHAUL && YDHAUL.running)) h.onclick();   /* back from a break: hear the order again */
  const b = $('#ydpz'); if (b) b.blur();
}
(function () { const b = document.createElement('button'); b.id = 'ydpz'; b.className = 'yd-pz'; b.type = 'button'; b.setAttribute('aria-label', 'Pause');
  b.innerHTML = '<i class="yd-pzi"></i>Pause'; b.onclick = () => pause(true); document.body.appendChild(b);
  /* phone: Pause sits just under the order card, whatever its height, so it never covers the question */
  const place = () => { const c = $('#card'); b.style.top = innerWidth <= 700 && c && !document.body.classList.contains('yh-on') ? Math.round(c.getBoundingClientRect().bottom + 8) + 'px' : ''; };
  const ro = new ResizeObserver(place); const mo = new MutationObserver(() => { const c = $('#card'); if (c && !c._pz) { c._pz = 1; ro.observe(c); } place(); }); mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); if (ui) mo.observe(ui, { childList: true }); addEventListener('resize', place); })();
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (PZ.on) { if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') pause(false); else if (e.key !== 'Tab' && !(e.key === 'Enter' || e.key === ' ') ) e.preventDefault(); e.stopImmediatePropagation(); return; }
  if ((e.key === 'p' || e.key === 'P') && canPause()) { pause(true); e.preventDefault(); e.stopImmediatePropagation(); } }, true);   /* first, before the yard's and the haul's own keys */
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });   /* he leaves the tab: the yard waits */
S.mount({ grower: { label: 'Gate stones', slots: RUN }, key: 'yard' });
function go(label, id, dis) { return '<button class="st-go" id="' + (id || 'go') + '"' + (dis ? ' disabled' : '') + '>' + esc(label) + '</button>'; }
function bubble(lines) { return '<div class="yd-say"><img class="yd-guide" src="/pics/game-e5-reb-avraham.webp" alt="Reb Avraham, the master builder"><div class="yd-bubble"><small>Reb Avraham</small>' + lines.map(l => '<p>' + esc(l) + '</p>').join('') + '</div></div>'; }   /* the guide who speaks (GAME-E5): his painting beside every line he says */

/* ---------- 1. the opening ---------- */
function title() {
  W.shot('title'); W.clearWagons(); if (W.cab) W.cab.off(); if (W.mission) W.mission(null); W.gateTo(Math.min(18, P.loads)); W.upgrades(gear());
  const first = !P.seen;
  const lines = first ? ['I am Reb Avraham, the master builder.'] : ['Welcome back to your yard!', 'The sites are waiting for their loads.'];   /* the story itself is shown (story()), not read here */
  ui.innerHTML = '<div class="yd-title"><img class="yd-titlepic" src="/pics/game-e5-title.webp" alt="A stone yard at golden hour: a timber crane lifts a slab over wagons of stone"><h1>The Builders’ Yard</h1><p class="yd-sub">Build every load just right.</p>' + bubble(lines) +
    '<div class="yd-pieces">' + [[0, 'a slab = 100'], [1, 'a beam = 10'], [2, 'a block = 1']].map(x => '<figure>' + legend(x[0]) + '<figcaption>' + x[1] + '</figcaption></figure>').join('') + '</div>' + go(first ? 'Start' : 'To the plan') + (first ? '' : '<button class="yd-plain" id="story">The story</button>') + '</div>';
  S.speak(lines.join(' '));
  $('#go').onclick = () => { P.seen = true; save(); first ? story(() => start(nextLevel().id)) : plan(); };
  if (!first) $('#story').onclick = () => story(title);
}
/* the opening, shown, not read (GREAT-GAMES 1, GDIR change 2): three painted scenes that play by themselves with Reb Avraham's voice, Skip always there (GKIT, seat GSHARED) */
function story(then) {
  ui.innerHTML = ''; S.speak(''); MUSIC.play('game-music-city');
  if (!window.GKIT) return then();
  GKIT.opening({ title: 'The Builders’ Yard', onDone: then, scenes: [
    { bg: '/pics/game-e5-title.webp', focus: { x: 84, y: 35, zoom: 1.9 }, alt: 'The new quarter going up behind the yard, scaffolds on its walls', line: 'Families are moving to the new quarter before Pesach.',
      who: [{ pic: '/pics/game-e5-family.webp', alt: 'A father and his son walking to the new quarter', side: 'right', h: 56 }] },
    { bg: '/pics/game-e5-title.webp', focus: { x: 48, y: 62, zoom: 2.1 }, alt: 'Wagons loaded with big blocks of stone', line: 'Every family needs a house. Every house needs stone.',
      who: [{ pic: '/pics/game-e5-reb-avraham.webp', alt: 'Reb Avraham, the master builder', side: 'left', flip: true }] },
    { bg: '/pics/game-e5-title.webp', alt: 'The stone yard, the wagons ready', line: 'The yard is yours. Load every wagon just right!',
      who: [{ pic: '/pics/game-e5-workers.webp', alt: 'Two stone workers ready to load', side: 'left', h: 58 }, { pic: '/pics/game-e5-mule.webp', alt: 'The mule that pulls the wagon', side: 'right', h: 40 }] }] });
}
/* the title legend: each piece big enough to know at a glance (YARD-ART note 3: the block was a 6-pixel dot); the block is drawn larger than to scale, said so by its size next to the beam */
function legend(p) { const col = ['#c8432f', '#2f6ea8', '#f2b632'][p], edge = ['#7a2416', '#173f66', '#9a6a08'][p], c = (x, y) => '<rect x="' + (x * 6) + '" y="' + (y * 6) + '" width="5" height="5" fill="' + col + '"/>';
  let r = ''; const nx = p === 0 ? 10 : 1, ny = p === 2 ? 1 : 10; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) r += c(x, y);
  const w = nx * 6 - 1, h = ny * 6 - 1, px = p === 2 ? 30 : 66;
  return '<svg class="yd-leg" viewBox="-1 -1 ' + (w + 2) + ' ' + (h + 2) + '" height="' + px + '" width="' + Math.round(px * (w + 2) / (h + 2)) + '" aria-hidden="true">' + r + '<rect x="-0.5" y="-0.5" width="' + (w + 1) + '" height="' + (h + 1) + '" fill="none" stroke="' + edge + '" stroke-width="1"/></svg>'; }
function pic(h, t, o) { return H.loadSvg(h * 100 + t * 10 + o).replace(/<text[^>]*>[^<]*<\/text>/g, '').replace('width="', 'class="yd-mini" width="'); }

/* ---------- 2. the plan of the new quarter ---------- */
function label(t, x, y) { const w = t.split(' '); let a = t, b = ''; if (t.length > 14) { const m = Math.ceil(w.length / 2); a = w.slice(0, m).join(' '); b = w.slice(m).join(' '); }
  return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="15" font-weight="800" fill="#4a3318">' + esc(a) + (b ? '<tspan x="' + x + '" dy="17">' + esc(b) + '</tspan>' : '') + '</text>'; }
function plan() {
  W.shot('wide'); W.clearWagons(); if (W.cab) W.cab.off(); if (W.mission) W.mission(null); W.gateTo(Math.min(18, P.loads)); W.upgrades(gear()); S.speak('');
  const nx = nextLevel(), race = bossDue(), BS = race && BOSS[race];
  const LD = ladder(), rows = Math.ceil(LD.length / 5), PH = 180 + (rows - 1) * 190;
  const pts = LD.map((l, i) => ({ x: 90 + (i % 5) * 160, y: 110 + Math.floor(i / 5) * 190 }));
  let svg = '<svg class="yd-plan" viewBox="0 0 820 ' + PH + '" role="img" aria-label="The plan of the new quarter"><rect x="0" y="0" width="820" height="' + PH + '" rx="26" fill="#f6ead0"/>' +
    '<path d="' + Array.from({ length: rows - 1 }, (x, r) => 'M 20 ' + (205 + r * 190) + ' H 800').join(' ') + '" stroke="#d8c39a" stroke-width="34" stroke-linecap="round"/>';
  LD.forEach((l, i) => {
    const p = pts[i], done = passed(l.id), here = l.id === nx.id && !race, st = P.lv[l.id] || {};
    svg += '<g class="yd-site' + (here ? ' here' : '') + '" data-lv="' + l.id + '" tabindex="0" role="button" aria-label="' + esc(siteOf(l.id)) + '">' +
      '<rect x="' + (p.x - 62) + '" y="' + (p.y - 62) + '" width="124" height="112" rx="16" fill="' + (done ? '#fff7df' : '#efe3c8') + '" stroke="' + (here ? '#e0452b' : '#b89a66') + '" stroke-width="' + (here ? 6 : 3) + '" stroke-dasharray="' + (done ? '0' : '8 6') + '"/>' +
      '<g opacity="' + (done ? 1 : 0.32) + '"><path d="M' + (p.x - 34) + ' ' + (p.y + 12) + ' V' + (p.y - 16) + ' L' + p.x + ' ' + (p.y - 44) + ' L' + (p.x + 34) + ' ' + (p.y - 16) + ' V' + (p.y + 12) + ' Z" fill="' + (done ? '#e9c98a' : 'none') + '" stroke="#7a4f2c" stroke-width="4" stroke-dasharray="' + (done ? '0' : '7 5') + '"/>' + (done ? '<rect x="' + (p.x - 8) + '" y="' + (p.y - 8) + '" width="16" height="20" fill="#7a4f2c"/><rect x="' + (p.x + 12) + '" y="' + (p.y - 16) + '" width="12" height="11" fill="#ffd54a"/>' : '') + '</g>' +
      label(siteOf(l.id), p.x, p.y + 30) +
      (st.stars ? '<text x="' + p.x + '" y="' + (p.y - 44) + '" text-anchor="middle" font-size="18" fill="#e0a200">' + '★'.repeat(st.stars) + '</text>' : '') + '</g>';
  });
  svg += '</svg>';
  const gearL = GEAR.map(g => '<li class="' + (has(g.id) ? 'on' : '') + '"><b>' + esc(g.name) + '</b><span>' + esc(has(g.id) ? g.what : 'Finish ' + (B.masters[g.rung] || []).join(', ')) + '</span></li>').join('');
  ui.innerHTML = '<div class="yd-planpage"><div class="yd-plancol">' + svg + '</div><div class="yd-side">' +
    bubble([race ? (race === 'c1' ? 'Every site is built. Now raise the gate!' : BS.open[0]) : 'Next order: ' + siteOf(nx.id) + '.']) +
    '<div class="yd-next"><small>' + esc(race ? BS.tag : nx.id) + '</small><b>' + esc(race ? BS.name : nx.name.split(': ')[1] || nx.name) + '</b><span>' + P.loads + ' loads sent</span></div>' +
    go(race ? BS.go : 'Start the order') + '<h3>Your yard</h3><ul class="yd-gear">' + gearL + (P.finds ? '<li class="on"><b>Lost tools found</b><span>' + P.finds + '</span></li>' : '') + '</ul></div></div>';
  S.speak(race ? (race === 'c1' ? 'Every site is built. Now raise the gate!' : BS.open[0]) : 'Next order: ' + siteOf(nx.id) + '.');
  $('#go').onclick = () => race ? start(null, race) : start(nx.id);
  ui.querySelectorAll('.yd-site').forEach(g => { g.onclick = g.onkeydown = e => { if (e.type === 'keydown' && e.key !== 'Enter') return; const id = g.dataset.lv, k = LD.findIndex(l => l.id === id); if (passed(id) || k === 0 || passed(LD[k - 1].id) || id === nx.id) start(id); }; });
}

/* ---------- 3. a run ---------- */
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pickRun(lv, race) {
  const q = [], deck = {}, last = {}, pick = id => { const n = B.level(id).count;   /* a shuffled deck per level: every order once before any comes again, never the same one twice in a row (M3 review: K1 dealt 'Build 6' four times) */
    if (!deck[id] || !deck[id].length) { deck[id] = shuffle(Array.from({ length: n }, (x, j) => j)); if (n > 1 && deck[id][deck[id].length - 1] === last[id]) deck[id].unshift(deck[id].pop()); }
    const i = deck[id].pop(); last[id] = i; return { lv: id, i }; };
  if (race) { const ch = bossOf(race), done = B.levels.filter(l => (ch === 'c1' || l.ch === ch) && passed(l.id)), own = ladder().filter(l => l.ch === ch), ids = (done.length >= 3 ? done : ch === 'c1' || !own.length ? ladder() : own).map(l => l.id),   /* M3 review 3: the finale deals from every level he has passed in that yard (the Quarry's columns, division, eighths too), not only the ones his lesson opened */ nB = BOSS[ch].n, step = Math.max(1, Math.floor(ids.length / nB)), off = Math.floor(Math.random() * ids.length); for (let k = 0; k < nB; k++) q.push(pick(ids[(off + k * step) % ids.length]));
    const sq = shuffle(q), at = it => B.levels.findIndex(l => l.id === it.lv), last = sq.slice().sort((x, y) => at(x) - at(y)).slice(-2); return sq.filter(x => last.indexOf(x) < 0).concat(last); }   /* the last two orders are the hardest (M3 review 4, suspense) */   /* spread over the yard's sites: every site before any comes twice */
  const L = B.level(lv), lad = ladder().map(l => l.id), ord = B.order || B.levels.map(l => l.id), at = ord.indexOf(lv), before = (at > 0 ? ord.slice(0, at) : []).map(id => B.level(id)), prev = before.filter(l => passed(l.id)).slice(-6).concat(before.filter(l => !passed(l.id)).slice(-3)).filter((l, k, a) => a.indexOf(l) === k), nRev = prev.length ? REVIEW : 0;
  /* earlier skills come back mixed in (TEACH, PRACTICE, DEEPEN), only from EARLIER lessons in lesson order (B.order): the last six he passed and the last three before this one, even if he came straight from a lesson and never played them; never a later lesson or grade */
  for (let k = 0; k < RUN - nRev; k++) q.push(pick(lv));
  { /* a climb inside the level (fresh review 3, ingredient 11 e): smaller numbers first, bigger ones at the end, shuffled within groups of four so it never feels the same */
    const size = x => { const it = B.item(x.lv, x.i); return Math.max.apply(null, (it.d || []).map(v => Math.abs(Number(v)) || 0)); };
    q.sort((x, y) => size(x) - size(y)); for (let g = 0; g < q.length; g += 4) { const part = shuffle(q.slice(g, g + 4)); q.splice(g, part.length, ...part); } }
  for (let k = 0; k < nRev; k++) { const w = prev.map(l => ({ l, w: 1 + (P.miss[l.id] || 0) * 3 })), tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, pk = w[0].l;
    for (const x of w) { r -= x.w; if (r <= 0) { pk = x.l; break; } } q.splice(3 + k * 4, 0, Object.assign(pick(pk.id), { review: true })); }
  return q.slice(0, RUN);
}
/* each yard opens with its own short story, shown, not read (M3 review: story 2 in the Tiny Yard, the Little Yard and the Quarry); once, then from 'The story' */
const T0 = '/pics/game-e5-title.webp';
const CH_STORY = {
  c00: [{ bg: T0, focus: { x: 84, y: 35, zoom: 1.9 }, alt: 'The new quarter on the hill behind the yard', line: 'The children of the new quarter need a sand box and toys.', who: [{ pic: '/pics/game-e5-family.webp', alt: 'A father and his son', side: 'right', h: 56 }] },
    { bg: T0, focus: { x: 48, y: 62, zoom: 2.1 }, alt: 'Small blocks of stone on a wagon', line: 'Count the blocks just right. The little cart takes them home!', who: [{ pic: '/pics/game-e5-reb-avraham.webp', alt: 'Reb Avraham, the master builder', side: 'left', flip: true }, { pic: '/pics/game-e5-little-cart.webp', alt: 'A small red hand cart with toy blocks', side: 'right', h: 40 }] },
    { bg: T0, focus: { x: 70, y: 58, zoom: 2 }, alt: 'The yard at golden hour, ready for the next load', line: 'Get every load right, and the children get their sand box!', who: [{ pic: '/pics/game-e5-family.webp', alt: 'A father and his son', side: 'right', h: 56 }] }],
  c0: [{ bg: T0, focus: { x: 30, y: 50, zoom: 1.8 }, alt: 'The yard with its crane and wagons', line: 'First, fix the yard: a stable, a shed, a fence.', who: [{ pic: '/pics/game-e5-mule.webp', alt: 'The mule that pulls the wagon', side: 'right', h: 40 }] },
    { bg: T0, focus: { x: 48, y: 62, zoom: 2.1 }, alt: 'Beams and blocks on a wagon', line: 'Beams of ten and blocks of one. Load them just right!', who: [{ pic: '/pics/game-e5-workers.webp', alt: 'Two stone workers ready to load', side: 'left', h: 58 }] },
    { bg: T0, focus: { x: 62, y: 38, zoom: 1.9 }, alt: 'The crane lifting a stone in the yard', line: 'Every right load fixes the yard. Then the big stones come!', who: [{ pic: '/pics/game-e5-reb-avraham.webp', alt: 'Reb Avraham, the master builder', side: 'left', flip: true }] }],
  c2: [{ bg: '/pics/game-e5-quarry.webp', alt: 'A stone quarry in the hills, big blocks ready, the golden city far away', line: 'The great gate needs the biggest stones in the land.', who: [{ pic: '/pics/game-e5-reb-avraham.webp', alt: 'Reb Avraham, the master builder', side: 'left', flip: true }] },
    { bg: '/pics/game-e5-quarry.webp', focus: { x: 40, y: 65, zoom: 1.6 }, alt: 'Big square blocks of stone in the quarry', line: 'Here a cube is a thousand blocks. Cut every load right!', who: [{ pic: '/pics/game-e5-workers.webp', alt: 'Two stone workers ready to cut stone', side: 'right', h: 58 }] },
    { bg: '/pics/game-e5-quarry.webp', focus: { x: 72, y: 38, zoom: 1.8 }, alt: 'The golden city far away, where the gate will stand', line: 'Each right load is a stone for the great gate.', who: [{ pic: '/pics/game-e5-gate-arch.webp', alt: 'The finished city gate with its round arch', side: 'right', h: 52 }] }] };
function start(id, race) {
  { const ch = !race && id && B.level(id) && B.level(id).ch; if (ch && CH_STORY[ch] && !(P.chSeen || {})[ch] && window.GKIT && !FROM && !(ch === 'c00' && olderNow())) { (P.chSeen = P.chSeen || {})[ch] = true; save(); ui.innerHTML = ''; S.speak(''); GKIT.opening({ title: Y_CH[ch] || 'The Builders’ Yard', onDone: () => start(id), scenes: CH_STORY[ch] }); return; } }
  MUSIC.play(race ? 'game-music-boss' : 'game-music-city'); if (W) { W.day(race ? 'B' : id.charAt(0)); W.big(id === 'K5' ? 1.5 : /^K/.test(id) ? 2.4 : 0); W.quarry(QUARRY(id));   /* Level K: big pieces he can count; up to 9 beams stack lower */ W.dusk(race ? 0.35 : 0); W.glint(false); }
  race = race ? bossOf(race) : false; const BS = race && BOSS[race];
  if (W) { if (race && FK[race]) W.finaleStep(FK[race], 0); else W.finaleClear(); }
  R = { lv: id, race: race, practice: !!(id && passed(id)), glintAt: race ? -1 : 6 + Math.floor(Math.random() * 7), q: pickRun(id, race), k: 0, right: 0, asked: 0, again: [], streak: 0, best: 0, answers: [], answers2: [] };
  S.mount({ grower: { label: race ? BS.name.replace(/^The /, '') : MISSION[missionOf(id)].stones, slots: race ? BS.n : RUN }, key: 'yard', lesson: false });
  if (window.TLS) { const run = R; TLS.gameStart('yard').then(h => { if (!h) return; run.srv = h; S.rates.preview = false; if (R === run) hud(); }); }   /* a boy signed in: this run is a server round */
  W.archMode(race === 'c1'); if (race === 'c1') W.gateTo(18); else W.mission(missionOf(id)); R.base = W.stones();   /* the Gate Raising: the piers stand; each right load sets an arch stone, the 9th the keystone */
  W.quarterTo(0); W.upgrades(gear()); W.shot('wagon'); W.clearWagons(); if (W.cab) W.cab.off();
  ui.innerHTML = '<div class="yd-run"><div id="hud"></div><div class="yd-card" id="card"></div><div class="yd-panel" id="panel"></div><div class="yd-trade" id="trade" hidden></div><div class="yd-why" id="why" hidden></div></div>';
  hud();
  const L = id && B.level(id), lines = race ? BS.open.slice() : ['Today: build ' + jobOf(id) + '.', L.name.split(': ')[1] ? 'The job: ' + L.name.split(': ')[1] + '.' : ''];
  if (FROM === true) { FROM = 'on'; lines.unshift('You learned it in the lesson. Now build with it!'); }   /* the bridge from the lesson, once */
  $('#card').innerHTML = '<div class="yd-intro">' + bubble(lines.filter(Boolean)) + '</div>';
  S.speak(lines.join(' ')); W.talk();
  const run = R; later(() => { if (R === run) next(); }, 3200);
}
const RUSH_MS = 25000;   /* a rush order: beat the bell (25 seconds) for a gold stone; late is still right */
function hud() { const h = $('#hud'); if (!h) return; h.innerHTML = S.hud(); S.wire(); }   /* a late timer (after a miss or a load) may come when the run's screen is already gone */

/* REV-FLAG-BUILD MUST 3 (three stages that differ in what he does), for a 'build' job (he makes a number with slabs, beams and blocks):
   Part 1, orders 1-7, LOAD IT: he puts the pieces on (as before); the base goes up.
   Part 2, orders 8-14, CHECK THE WAGONS: the crew loaded three wagons (the order and two real near misses, no signs on the wagons);
     he reads the pieces and sends the one the order needs (tap it, or 1, 2, 3); the walls go up.
   Part 3, orders 15-20, FIX THE LOAD: the crew loaded it wrong (a near miss is on his wagon); he puts on and takes off pieces until it is
     the order; the top goes on. Same judge, same server check (what he sends is a number); a help card or a miss works as in part 1. */
const STAGES = [null, { n: 1, name: 'Load it', say: 'Part 1: load it. Put the pieces on for each order.' },
  { n: 2, name: 'Check the wagons', say: 'The base is done! Part 2: check the wagons. The crew loaded three. Send the one the order needs.' },
  { n: 3, name: 'Fix the load', say: 'The walls are up! Part 3: fix the load. The crew made mistakes. Fix each load before it goes up.' }];
function nearOf(n, k) {   /* real near misses of n: tens and ones swapped, one ten or one hundred off, one block off (Level K: 1 or 2 off) */
  const out = [], add = x => { if (x > 0 && x !== n && x < 1000 && (n > 10 || x <= 10) && out.indexOf(x) < 0) out.push(x); }, g = dig(n);
  if (n <= 10) { [n + 1, n - 1, n + 2, n - 2].forEach(add); }
  else { if (g[1] !== g[2]) add(g[0] * 100 + g[2] * 10 + g[1]); if (n >= 100 && g[0] !== g[1]) add(g[1] * 100 + g[0] * 10 + g[2]); add(n + 10); add(n - 10); if (n >= 100) { add(n + 100); add(n - 100); } add(n + 1); add(n - 1); }
  const first = out.slice(0, 3), rest = out.slice(3); return shuffle(first).concat(shuffle(rest)).slice(0, k); }
function stageOf(it, again) {
  it.pick = it.fix = null; if (!R || R.race) return;
  const st = R.k <= 7 ? 1 : R.k <= 14 ? 2 : 3;
  if (st !== R.stg) { const first = !R.stg; R.stg = st; if (!first) { S.banner('<b>Part ' + st + ': ' + STAGES[st].name + '</b>'); if (W.party) W.party(); later(() => S.speak(STAGES[st].say), 300); } }
  if (again || it.op !== 'build' || KEYPAD(it.lv) || /^(K3|D5)$/.test(it.lv)) return;
  const n = Number(B.judge(it.lv, it.i, '__').right); if (!(n > 0 && n < 1000)) return;
  if (st === 2) { const nm = nearOf(n, 2); if (nm.length === 2) it.pick = shuffle([n].concat(nm)); }
  else if (st === 3) { const nm = nearOf(n, 1); if (nm.length) it.fix = nm[0]; }
}
function next() {
  afterMiss = null; if (!R || !$('#why')) return;
  if (R.haulDue && window.YDHAUL) { R.haulDue = false; return haul(); }
  $('#why').hidden = true; $('#panel').style.visibility = $('#card').style.visibility = '';
  let it = null, again = false;
  const due = R.again.findIndex(a => a.at <= R.k);
  const pz = preNext();
  if (pz) it = pz;
  else if (due >= 0) { const a = R.again.splice(due, 1)[0]; it = a.it; again = a.like ? 'like' : true; }
  else if (R.k < R.q.length) { const x = R.q[R.k]; it = B.item(x.lv, x.i); it.review = x.review; it.own = x.own; R.k++; }
  else if (R.again.length) { const a = R.again.shift(); it = a.it; again = a.like ? 'like' : true; }
  else return finish();
  if (R.race && R.race !== 'c1') { W.dusk(Math.min(0.95, 0.15 + 0.8 * (R.k - 1) / BOSS[R.race].n)); if (R.k === BOSS[R.race].n - 2 && !R.last) { R.last = true; S.banner('<b>The sun is going down!</b> Two more loads.'); W.talk(); } }   /* the sun sets with every order: the finale's rising tension (M3 review) */
  it.again = again; cur = it; seq++; S.item(); if (again || it.demo || it.together) S.paid = true;   /* K1-YARD: Watch me and Together never pay */
  if (it.demo || it.together) it.pick = it.fix = null; else stageOf(it, again);   /* REV-FLAG-BUILD MUST 3: three stages, three different jobs with the same skill: load it, check the crew's wagons, fix the crew's load */
  it.rush = !it.demo && !it.together && !again && R.k > 0 && R.k % 5 === 0 && (R.race || R.practice || it.review);   /* GREAT-GAMES 2: never a timer on a skill he is still learning: only review orders, a level he passed, the Gate Raising */ it.t0 = performance.now();
  const sh = H.show(it), op = it.op, d = it.d; if (sh.ear && (S.mute || !('speechSynthesis' in window) || !speechSynthesis.getVoices().length)) {   /* no voice to hear it: show 'Build 624' (YARD-PV-J2) */
  sh.html = sh.quiet; sh.tag = 'Order'; }
  sh.html = commas(sh.html);   /* M3 review 2: 5443 reads 5,443 on every card */
  const tag = it.pick ? 'Check the wagons' : it.fix != null ? 'Fix it! The crew loaded ' + fmt(it.fix) : again ? (again === 'like' ? 'One more like it: ' : 'Again: ') + (sh.tag || '') : it.own ? 'On your own: ' + (sh.tag || '') : it.review ? 'Review: ' + (sh.tag || '') : sh.tag || '';
  $('#card').innerHTML = (it.rush ? '<div class="yd-rush"><b>Rush order!</b><span><i style="animation-duration:' + RUSH_MS + 'ms"></i></span></div>' : '') + '<div class="yd-q"><div class="yd-qt"><small>' + esc(tag) + '</small><h2>' + sh.html.replace('{in}', KEYPAD(it.lv) ? '<span class="yd-slot" id="slot">\u2003</span>' : it.lv === 'K3' || it.lv === 'D5' ? '<span class="yd-slot">?</span>' : op === 'part' || op === 'big' ? '<span class="yd-slot" id="slot">?</span>' : op === 'place' || op === 'join' || op === 'jump' || op === 'est' || op === 'near' || op === 'sum' ? '<span class="yd-slot">?</span>' : '') + '</h2></div>' +
    '<button class="yd-hear" id="hear" aria-label="Hear it again">🔊</button><button class="yd-how" id="how">How to do it</button></div>';
  $('#card').classList.toggle('yd-muted', !!S.mute);
  $('#hear').onclick = () => S.speak(sh.say); $('#how').onclick = () => { it.helped = true; howTo(it); };   /* How to do it turns zoom off for this order */
  if (!preOn(it)) S.speak((it.rush ? 'Rush order! ' : '') + (it.fix != null ? 'The crew loaded ' + it.fix + '. Fix it. ' : '') + sh.say + (it.pick ? ' Which wagon has it?' : '')); W.talk();
  if (R.k === 1 && !R.right && !R.nudged) { const run = R, at = R.k; later(() => {   /* a clear first action (Meir 00:44): his very first order, 5 s with no touch: the + buttons glow, nothing said, no answer shown */
    if (R !== run || R.k !== at || R.touched) return; R.nudged = true; document.querySelectorAll('.yd-pm[data-d="1"]').forEach(b => b.classList.add('yd-nudge')); }, 5000); } if (it.rush) SFX.creak();
  /* the wagons for this order */
  W.crate(it.lv === 'U1' ? d[1] : null, d[2], d[3], d[0] === 2);   /* U1: the empty crate by the wagon (YARD-CS9 note 2) */
  W.noTags(it.lv === 'K8'); if (R && R.race) W.big(it.lv === 'K5' ? 1.5 : /^K/.test(it.lv) ? 2.4 : 0);   /* a finale mixes levels: Level K pieces and its close camera per order (review 5) */
  if (KEYPAD(it.lv)) W.wagonsIn([0], it.lv === 'U4' ? ['?'] : null);   /* M3 review 3 (skill): U1 and U4 are answered on the keypad from the crate or the plot, never with base-ten pieces */
  else if (it.pick) W.wagonsIn(it.pick, it.pick.map((x, j) => 'Wagon ' + (j + 1)));   /* part 2: three loads, no signs: he reads the pieces */
  else if (op === 'build' || op === 'est' || op === 'near' || op === 'sum') W.wagonsIn([0]);   /* YARD-R: R1/R2 are a build too (he loads the rounded number), never a two-wagon tap */
  else if (op === 'place' || op === 'join') W.wagonsIn([0]);
  else if (op === 'jump') W.wagonsIn([d[0]], [d[0]]);
  else if (op === 'part') W.wagonsIn([d[0]], [d[0]]);
  else if (op === 'which' || op === 'stretch') W.wagonsIn([d[0]], [op === 'which' ? null : d[0]]);
  else if (op === 'has') W.wagonsIn([d[2], d[3], d[4]], d[0] === 3 ? null : [d[2], d[3], d[4]]);   /* K8: no signs, he counts */
  else if (op === 'cmp') W.wagonsIn([d[0], d[1]], [d[0], d[1]]);
  else if (op === 'hop') W.wagonsIn([d[0], d[1]], [d[0], d[1]]);
  else if (op === 'div') W.wagonsIn([d[0] < 1000 ? d[0] : 0], [fmt(d[0])]);   /* the load to share; from 1,000 only its sign (a tower of cubes would stand behind the order card) */
  else if (op === 'order') { if (d.every((x, i) => !i || Number(d[i - 1]) <= Number(x))) d.push(d.shift());   /* never already in order (YARD-R15): he must see them roll into line */
    W.wagonsIn(d.map(x => x < 1000 ? x : 0), d.map(fmt)); }   /* big loads (M3): only their signs */
  else if (op === 'big') W.wagonsIn([0], ['?']);   /* the wagon carries his number: '?' until he sends (YARD-CS6 note) */   /* The Big Numbers: he writes the number on the slip */
  W.shot(op === 'order' || op === 'has' || it.pick ? 'wide' : 'wagon');
  if (seq % 3 === 0 && op !== 'order' && op !== 'has' && !it.pick) W.follow();
  if (!R.race && !again && R.k === RUN - 4 && !R.last) { R.last = true; MUSIC.play('game-music-boss'); S.banner('<b>The last loads!</b> The families are coming.'); W.talk(); }   /* GREAT-GAMES 2: a rising stretch at the end of every run, never a timer */
  if (R.k === R.glintAt) W.glint(true); else if (R.k === R.glintAt + 3) W.glint(false);   /* a lost tool glints for three orders */
  R.preLast = null; panel(it);
  armed = true;
  document.body.classList.toggle('yd-pre', preOn(it)); if (!preOn(it)) document.body.classList.remove('yd-watch'); preHand(null);
  if (preOn(it)) { preCard(it); if (it.demo) preDemo(it); else if (it.together) preGuide(it); }
}

/* ---------- K1-YARD: THE PRE-READER YARD (K1-GAME-OVERHAUL.md, Meir 2026-12-25: "a child learning ABC cannot be assumed to read") ----------
   On the Level K load orders (K1 count, K2 ten and some more, K4/K6/K7 put together and take away, K5 count by tens), and on any load level
   with ?pre=1 (a first-grade boy working at K level), the yard needs no reading:
   - the order is a picture: the number and its pieces in ten-frames (blocks; a beam is ten), said aloud; the big ear says it again;
   - only the stacks he needs stand in the yard (K1: blocks; a beam stack only when the number is 10 or more);
   - WATCH ME (the first time he meets the level, and again after the same mistake twice): the crane loads a small order by itself, one piece
     at a time, the voice counting each piece as it lands and a big number rising over the wagon; a hand shows each touch; nothing to press,
     nothing scored, nothing paid;
   - TOGETHER: a new order; the hand shows the next touch (the stack, the wagon, Send); a wrong load is not a miss: the voice says what is
     wrong and he fixes it; not scored, not paid;
   - then his own new orders, scored as always (judge, server, money unchanged). Every piece that lands is counted aloud with its number over
     the wagon. A miss says "You have 8. The order is 7. 1 block too many." and he goes on; the same mistake twice brings Watch me back.
   - EARNED: 3 right on his own (first try) = a faster crane; 6 = yard lanterns; 10 = golden capstones. Never for Watch me, Together, a helped
     or a repeated order. Muted: the picture, the hand and the counting number still show every step.
   ?pre=0 turns it off (the older checks). */
const PREQ = new URLSearchParams(location.search).get('pre');
function preLv(lv) { return PREQ !== '0' && !CAB_OFF && (/^K[124567]$/.test(lv) || PREQ === '1'); }
function preOn(it) { return !!(it && !(R && R.race) && preLv(it.lv) && cabFor(it)); }
function preWins() { const p = P.pre || {}; return Object.keys(p).reduce((a, k) => a + (p[k].wins || 0), 0); }
function preAns(it) { return Number(B.judge(it.lv, it.i, '__').right); }
function preCost(it) { const a = preAns(it), c = it.op === 'jump' ? Math.abs(Number(it.d[1])) : a, pcs = Math.floor(c / 10) + c % 10; return Math.abs(pcs - 3) + (it.lv === 'K1' && a > 5 ? 3 : 0); }
function preNext() {   /* Watch me, then Together, before his first own order of a level (and again after a reteach) */
  if (!R || R.race || R.k >= R.q.length) return null; const x = R.q[R.k]; if (!x || !preLv(x.lv) || !cabFor(B.item(x.lv, x.i))) return null;
  P.pre = P.pre || {}; const st = P.pre[x.lv] = P.pre[x.lv] || { seen: 0, wins: 0 };
  if (R.preStep == null) R.preStep = st.seen ? 'done' : 'demo';
  if (R.preStep === 'demo') { R.preStep = 'together'; return preItem(x.lv, 'demo', x.i); }
  if (R.preStep === 'together') { R.preStep = 'done'; st.seen = 1; save(); return preItem(x.lv, 'together', x.i); }
  return null; }
function preItem(lv, mode, avoid) { const n = B.level(lv).count, c = [];
  for (let i = 0; i < n; i++) { if (i === avoid || (mode === 'together' && i === R.preDemoI)) continue; const it = B.item(lv, i); if (cabFor(it)) c.push(it); }
  if (!c.length) return null; let it;
  if (mode === 'demo') { c.sort((a, b) => preCost(a) - preCost(b)); it = c[0]; R.preDemoI = it.i; } else { const easy = c.filter(o => preCost(o) <= 3); const pool = easy.length ? easy : c; it = pool[Math.floor(Math.random() * pool.length)]; }
  it = B.item(lv, it.i); it[mode] = true; return it; }
function preFrame(n, cls) { let h = ''; const f = Math.max(1, Math.ceil(n / 10)); for (let j = 0; j < f; j++) { h += '<span class="yd-tf">'; for (let k = 0; k < 10; k++) h += '<i class="' + (j * 10 + k < n ? cls : '') + '"></i>'; h += '</span>'; } return h; }
function prePieces(n, cls, lv) { if (lv === 'K1' || n < 10) return '<span class="yd-pp">' + preFrame(n, cls) + '</span>'; const t = Math.floor(n / 10), o = n % 10; return '<span class="yd-pp">' + ('<b class="yd-pbeam ' + cls + '"></b>').repeat(t) + (o ? preFrame(o, cls) : '') + '</span>'; }
function preOrder(it) { const a = preAns(it), d = it.d, pl = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  if (it.op === 'jump') { const s0 = Number(d[0]), c = Number(d[1]), m = Math.abs(c);
    return { html: prePieces(s0, 'on', it.lv) + '<span class="yd-pop">' + (c > 0 ? '+' : '\u2212') + '</span>' + prePieces(m, c > 0 ? 'add' : 'take', it.lv),
      say: 'You have ' + s0 + '. ' + (c > 0 ? 'Put on ' + m + ' more.' : 'Take away ' + m + '.') }; }
  if (it.fix != null) return { html: prePieces(Number(it.fix), 'on', it.lv) + '<span class="yd-pop">→</span><span class="yd-pn">' + a + '</span>', say: 'The crew loaded ' + it.fix + '. Make it ' + a + '.' };   /* part 3, Fix it: the crew's load, then his number */
  return { html: '<span class="yd-pn">' + a + '</span>' + prePieces(a, 'on', it.lv), say: it.lv === 'K1' || a < 10 ? 'Load ' + pl(a, 'block') + '.' : 'Load ' + a + '. A beam is ten.' }; }
function preQuiet(f) { const t0 = Date.now(), s0 = seq; (function w() { if (seq !== s0) return; if (!S.mute && window.speechSynthesis && speechSynthesis.speaking && Date.now() - t0 < 7000) return later(w, 200); f(); })(); }   /* never cut a line that is playing (the level's opening line) */
function preSay(t, done) {   /* say a line, then go on when it is said (muted or no voice: a reading time) */
  const n = String(t).split(/\s+/).length, read = 700 + n * 380, u = S.speak(t); let fired = false; const go = () => { if (fired) return; fired = true; if (done) done(); };
  if (u) { u.onend = u.onerror = () => later(go, 250); setTimeout(go, read + 2600); } else setTimeout(go, read); }
function preCard(it) {   /* the order as a picture; the tag is a picture too (an eye: watch; two hands: together) */
  const o = preOrder(it); it.preSay = o.say; document.body.classList.add('yd-pre'); document.body.classList.toggle('yd-watch', !!it.demo);
  $('#card').innerHTML = '<div class="yd-q yd-preq"><div class="yd-qt">' + (it.demo ? '<small class="yd-ptag"><i class="yd-peye"></i>Watch me</small>' : it.together ? '<small class="yd-ptag"><i class="yd-phands"></i>Together</small>' : '') +
    '<h2 class="yd-porder">' + o.html + '</h2></div><button class="yd-hear yd-bighear" id="hear" aria-label="Hear it again">🔊</button></div>';
  $('#hear').onclick = () => S.speak(o.say); R.preLast = inp ? inp.m * 1000 + inp.h * 100 + inp.t * 10 + inp.o : 0;   /* what is on the wagon now (a jump's start, the crew's load): counting starts from here */
  if (!it.demo) preQuiet(() => S.speak(o.say)); }
function preBubble(n, say) { const sp = W.screenOf(0) || { x: innerWidth / 2, y: innerHeight * 0.45 }, b = document.createElement('div'); b.className = 'yd-bub'; b.textContent = n;
  b.style.left = sp.x + 'px'; b.style.top = Math.max(90, sp.y - 70) + 'px'; document.body.appendChild(b); setTimeout(() => b.remove(), 1300); if (say) S.speak(String(n)); }
function preCounted(n) { if (!cur || !preOn(cur) || R.preLast == null || n === R.preLast) return; R.preLast = n; preBubble(n, true); }
function preHand(x, y) { let h = $('#ydhand'); if (x == null) { if (h) h.remove(); return; } if (!h) { h = document.createElement('div'); h.id = 'ydhand'; h.className = 'yd-hand'; h.setAttribute('aria-hidden', 'true'); document.body.appendChild(h); }
  h.style.left = x + 'px'; h.style.top = y + 'px'; h.classList.remove('tap'); void h.offsetWidth; h.classList.add('tap'); }
function preAt(tg) { const p = W.cab.screenOf(tg); if (p) preHand(p.x, p.y); }
function preAtEl(sel) { const e = $(sel); if (!e) return; const r = e.getBoundingClientRect(); preHand(r.left + r.width / 2, r.top + r.height / 2); }
function preIdle(f) { const run = R, s0 = seq; (function w() { if (R !== run || seq !== s0) return; if (CABS.busy || CABS.q.length || W.cab.moving()) return later(w, 120); later(f, 350); })(); }
function preDemo(it) {   /* WATCH ME: the crane does it, one piece at a time, counted aloud; then Send is shown; nothing scored */
  armed = false; const run = R, s0 = seq, live = () => R === run && seq === s0, a = preAns(it), d = it.d;
  const steps = []; if (it.op === 'jump') { const c = Number(d[1]), m = Math.abs(c); for (let k = 0; k < Math.floor(m / 10); k++) steps.push({ k: 't', up: c > 0 }); for (let k = 0; k < m % 10; k++) steps.push({ k: 'o', up: c > 0 }); }
  else { for (let k = 0; k < (it.lv === 'K1' ? 0 : Math.floor(a / 10)); k++) steps.push({ k: 't', up: true }); for (let k = 0; k < (it.lv === 'K1' ? a : a % 10); k++) steps.push({ k: 'o', up: true }); }
  preQuiet(() => preSay('Watch me. ' + it.preSay, () => { let i = 0;
    (function step() { if (!live()) return; if (i >= steps.length) return fin(); const p = steps[i++];
      if (p.up) { preAt(KN[p.k]); cabGet(p.k); preIdle(() => { if (!live()) return; preAt('wagon'); cabDrop(); preIdle(step); }); }
      else { preAt('wagon'); cabLift(p.k); preIdle(() => { if (!live()) return; preAt(KN[p.k]); cabDrop(true); preIdle(step); }); } })();
    function fin() { preAtEl('#send'); later(() => { if (!live()) return; preHand(null); SFX.block(true); W.cheer && W.cheer(); preSay(a + '. Just right! Now you.', () => { if (live()) next(); }); }, 700); } })); }
function preGuide(it) {   /* TOGETHER: the hand shows the next touch until the load is right, then Send */
  const run = R, s0 = seq; (function g() { if (R !== run || seq !== s0 || !cur || !cur.together) return preHand(null);
    if (armed && !CABS.busy && !W.cab.moving()) { const n = inp.m * 1000 + inp.h * 100 + inp.t * 10 + inp.o, a = preAns(it), h = CABS.held;
      if (h.n) preAt('wagon'); else if (n === a) preAtEl('#send'); else if (n > a) preAt('wagon'); else { const need = a - n; preAt(KN[need >= 10 && cabKinds(it).indexOf('t') >= 0 ? 't' : 'o']); } }
    later(g, 900); })(); }
function preFix(it, val) {   /* TOGETHER, a wrong load: not a miss; say what is wrong, keep his load, he fixes it */
  const n = Number(val), a = preAns(it), k = Math.abs(n - a), w = it.lv === 'K1' || k < 10 ? (k === 1 ? 'block' : 'blocks') : 'beams';
  S.speak('You have ' + n + '. The order is ' + a + '. ' + (n > a ? 'Take ' + k + ' off.' : 'Put on ' + k + ' more.')); SFX.block(false); armed = true; cabSync(); }
function preDone(it) { armed = false; preHand(null); SFX.block(true); W.cheer && W.cheer(); preSay('Just right! Now you do one.', () => { if (cur === it) next(); }); }
function preRight(it) { if (!preOn(it) || it.again || it.helped || it.demo || it.together) return; P.pre = P.pre || {}; const st = P.pre[it.lv] = P.pre[it.lv] || { seen: 1, wins: 0 }; const before = preWins(); st.wins++; save();
  const u = [[3, 'fast', 'A faster crane!'], [6, 'lanterns', 'Lanterns for your yard!'], [10, 'gold', 'Golden stones for your gate!']].find(x => before < x[0] && preWins() >= x[0]);
  if (u) { W.upgrades(gear()); later(() => { S.banner('<b>' + u[2] + '</b>'); SFX.block(true); S.speak('You earned it! ' + u[2]); }, 1500); } }

/* ---------- THE HAUL (haul.js; MONDAY "GAME LOOP FIRST", seat G-YARD 2026-12-22) ----------
   After every third order he drives the mule wagon out of the yard himself: steer, hop, goats and stones, apples, his best haul to pass.
   The skill is the route: at the fork he steers to the site whose number is his load (the pieces on the card; the near misses boys make).
   First tries before it make the mule trot; three fast first tries open the quarry shortcut. Nothing here is paid or judged by the server:
   the orders stay the run's only answers (pay, mastery and progress unchanged). ?haul=0 turns it off. */
const QUARRY_CH = lv => { const L = B.level(lv); return !L || L.ch === 'c2'; };   /* rev1: the haul's fork reads a load (counting and place value): not in The Quarry (Grades 3-5 skills) */
const HAUL_ON = () => /[?&]haul=1(&|$)/.test(location.search);   /* Meir 00:44 ("no pointless donkey lane signs"): the flagship mission is the crane and the build; the road trip only with ?haul=1 */
const HAUL_KINDS = ['road', 'goats', 'hill'], RANGE = {}, HAUL_SITES = ['the well', 'the bakery oven', 'the new house', 'the woodshed', 'the mule stable', 'the yard fence', 'the tool shed', 'the water trough', 'the gatekeeper’s hut'];
function haulRange(lv) {   /* the biggest number the level works with: its loads are read in that range (K: to 10 or 20; Grade 1: to 99; Grade 2 up: to 999) */
  if (RANGE[lv] != null) return RANGE[lv]; const L = B.level(lv); let mx = 0;
  if (L) for (let i = 0; i < Math.min(L.count, 60); i++) { const it = B.item(lv, i), a = String(B.judge(lv, i, '__').right); [a].concat((it.d || []).map(String)).forEach(x => { if (/^\d+$/.test(x)) mx = Math.max(mx, Number(x)); }); }
  return (RANGE[lv] = mx <= 10 ? 10 : mx <= 20 ? 20 : mx <= 99 ? 99 : 999);
}
function haul() {
  const run = R, q = (R.hq || []).splice(0), firsts = q.filter(x => x.first).length, fasts = q.filter(x => x.fast).length;
  const k = R.hauls = (R.hauls || 0) + 1, kind = HAUL_KINDS[(k - 1) % 3], short = firsts >= 3 && fasts >= 3, lv = (cur && cur.lv) || R.lv;
  P.haul = P.haul || { best: {} }; const ghost = !short && P.haul.best[kind] || 0;
  armed = false; S.speak(''); W.rest(true);
  const robot = window.__YARD_ROBOT || null;
  document.querySelectorAll('.yd-trick').forEach(e => e.remove());   /* rev1: no yard streak pill over the road */
  const fb = (R.forkBoost ? 1 : 0) + (R.trotBank || 0); R.forkBoost = false; R.trotBank = 0;   /* a first-try delivery last haul puts a trot in his bag (rev1: a right site is an advantage); trots he kept ride along */
  window.YDHAUL.run({ k, kind, range: haulRange(lv), boost: Math.min(3, (firsts >= 3 ? 2 : firsts === 2 ? 1 : 0) + fb), short, ghost, first: !P.haulSeen, sites: shuffle(HAUL_SITES.slice()).slice(0, 3), last: R.lastLoad,
    robot: robot && robot.fork, speed: robot ? robot.speed || 3 : 1 }, res => {
    W.rest(false); if (R !== run) return;
    P.haulSeen = true; R.lastLoad = res.fork && res.fork.n; R.forkBoost = !!(res.fork && res.fork.first); R.trotBank = res.trots || 0; (R.haulLog = R.haulLog || []).push(res);
    if (!short && res.driveSecs && (!P.haul.best[kind] || res.driveSecs < P.haul.best[kind])) P.haul.best[kind] = +res.driveSecs.toFixed(2);
    save(); next();
  });
}

/* ---------- the panel: what his hands do for each kind of order ---------- */
const KEYPAD = lv => lv === 'U1' || lv === 'U4';
function panel(it) {
  const op = it.op, p = $('#panel');
  p.classList.remove('yd-pmiss'); inp = { op, v: '', m: 0, h: 0, t: 0, o: 0, picks: [] };
  CABS.on = false; CABS.held = { k: null, n: 0, from: null }; CABS.q = []; CABS.hist = []; CABS.busy = false; if (W.cab && !cabFor(it)) W.cab.off();
  if (it.pick) { p.innerHTML = '<div class="yd-tapw">Which wagon has the order? Count its pieces.</div><div class="yd-tiles">' + it.pick.map((x, j) => '<button class="yd-tile yd-wpick" data-i="' + j + '">Wagon ' + (j + 1) + '</button>').join('') + '</div>';
    p.querySelectorAll('.yd-wpick').forEach(b => { b.disabled = true; b.onclick = () => { if (armed && it.ready) send(String(it.pick[+b.dataset.i]), b); }; });
    const t0 = performance.now(), wake = () => { if (cur !== it) return; if (W.settled() || performance.now() - t0 > 4000) { it.ready = true; p.querySelectorAll('.yd-wpick').forEach(b => { b.disabled = false; }); } else later(wake, 120); }; later(wake, 120); return; }   /* REV-FLAG-BUILD fix review: the wagons roll in first; he answers only when the loads stand still to count */   /* part 2 */
  if (it.fix != null) { const g = dig(it.fix); inp.h = g[0]; inp.t = g[1]; inp.o = g[2]; }   /* part 3: the crew's wrong load is on his wagon */
  if (op === 'jump' || op === 'hop') { const g = dig(it.d[0]); inp.m = Math.floor(Number(it.d[0]) / 1000); inp.h = g[0]; inp.t = g[1]; inp.o = g[2]; inp.start = Number(it.d[0]); }
  if (op === 'part') { const g = dig(it.d[0]); g[it.d[1]] = 0; inp.h = g[0]; inp.t = g[1]; inp.o = g[2]; inp.start = inp.known = g[0] * 100 + g[1] * 10 + g[2]; }
  if (KEYPAD(it.lv)) { inp.kp = true;
    p.innerHTML = '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
  } else if (cabFor(it)) { cabPanel(it, p);
  } else if (op === 'build' || op === 'est' || op === 'near' || op === 'sum' || op === 'place' || op === 'join' || op === 'jump' || op === 'hop' || op === 'part') {
    p.innerHTML = '<div class="yd-pegs' + (QUARRY(it.lv) ? ' yd-four' : '') + '">' + (QUARRY(it.lv) ? [['Cubes', 'thousands', 'm']] : []).concat([['Slabs', 'hundreds', 'h'], ['Beams', 'tens', 't'], ['Blocks', 'ones', 'o']]).filter(r => !(SMALL(it.lv) && r[2] === 'h') && !(it.lv === 'K3' && r[2] === 't'))   /* K3 (YARD-K review): no beam row: the beam comes only from ten blocks */.map(r =>
      '<div class="yd-peg yd-k' + r[2] + '" data-k="' + r[2] + '"><button class="yd-pname" data-k="' + r[2] + '" aria-label="' + r[0] + ': ' + VALSAY[r[2]] + ' each"><i class="yd-ico yd-' + r[2] + '"></i><small>' + r[0].toLowerCase().slice(0, -1) + '</small><b>' + VALN[r[2]] + '</b></button><button class="yd-pm" data-k="' + r[2] + '" data-d="-1" aria-label="One less ' + r[0] + '">−</button><span class="yd-tally" id="tal-' + r[2] + '"></span><button class="yd-pm" data-k="' + r[2] + '" data-d="1" aria-label="One more ' + r[0] + '">+</button></div>').join('') + '</div>' + go('Send the load', 'send', true);
    p.querySelectorAll('.yd-pm').forEach(b => b.onclick = () => { if (armed) { if (R) R.touched = true; document.querySelectorAll('.yd-nudge').forEach(x => x.classList.remove('yd-nudge')); change(b.dataset.k, +b.dataset.d); } });
    p.querySelectorAll('.yd-pname').forEach(b => b.onclick = () => S.speak(VALSAY[b.dataset.k]));   /* tap the piece's name: it says its value */
    tally();
  } else if (op === 'div' && /^V[356]$/.test(it.lv)) {   /* M3 seat (GREAT-GAMES 10): long division ON a board. He writes each answer digit over its place; the board does
       that digit's work in front of him (times, take away, bring down) from HIS digit, so a digit too big or too small shows at once; the left over is what his work leaves */
    const A = String(it.d[0]).split('').map(Number), b = Number(it.d[1]); let s0 = 0, part = A[0]; while (s0 < A.length - 1 && part < b) { s0++; part = part * 10 + A[s0]; }
    inp.ld = { A, b, s0, q: [] };
    p.innerHTML = '<div class="yd-ld"><div class="yd-ldq"><span class="yd-ldb"></span>' + A.map((x, j) => '<span class="yd-cc' + (j >= s0 ? ' yd-cslot' : '') + '" id="ldq-' + j + '"></span>').join('') + '</div>' +
      '<div class="yd-ldn"><span class="yd-ldb">' + b + '</span>' + A.map((x, j) => '<span class="yd-cc" id="lda-' + j + '">' + x + '</span>').join('') + '</div><div class="yd-ldw" id="ldw"></div></div>' +
      '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
    ldShow();
  } else if (op === 'div') {   /* division (V1-V3): two slips, how many each and what is left over (the lessons' q R r) */
    inp.parts = ['', '']; inp.at = 0; const lab = it.lv === 'V1' ? ['Each load', 'Left over'] : ['Answer', 'Left over'];
    p.innerHTML = '<div class="yd-piles yd-div">' + lab.map((l, i) => (i ? '<i class="yd-plus">R</i>' : '') + '<button class="yd-pile' + (i ? '' : ' on') + '" data-i="' + i + '"><b>' + l + '</b><span class="yd-slot" id="pile-' + i + '">?</span></button>').join('') + '</div>' +
      '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-pile').forEach(b => b.onclick = () => { if (armed) pileAt(+b.dataset.i); });
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
  } else if (op === 'stretch') {   /* the wagon's load in three piles: he writes what each pile is worth (3 slabs: 300) */
    const g = dig(it.d[0]), small = Number(it.d[0]) < 100; inp.parts = [small ? '0' : '', '', '']; inp.at = small ? 1 : 0;   /* below 100: beams and blocks only */
    p.innerHTML = '<div class="yd-piles">' + [['Slabs', 'h'], ['Beams', 't'], ['Blocks', 'o']].map((r, i) => (small && !i) ? '' : (i > (small ? 1 : 0) ? '<i class="yd-plus">+</i>' : '') +
      '<button class="yd-pile' + (i === inp.at ? ' on' : '') + '" data-i="' + i + '"><b>' + r[0] + '</b><span class="yd-pileset">' + (g[i] ? ('<i class="yd-ico yd-' + r[1] + '"></i>').repeat(g[i]) : '<em>none: type 0</em>') + '</span><span class="yd-slot" id="pile-' + i + '">?</span></button>').join('') + '</div>' +
      '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-pile').forEach(b => b.onclick = () => { if (armed) pileAt(+b.dataset.i); });
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
  } else if (op === 'big' && (it.lv === 'M5' || it.lv === 'M6')) {   /* M3 seat (GREAT-GAMES 10): add and take away in columns ON a column board: he fills the answer from the ones column left, and each trade happens in front of him (a carried 1 flies up; a broken ten crosses out the digit) */
    const a = String(it.d[0]), b = String(it.d[1]), n = Math.max(a.length, b.length) + (it.lv === 'M5' ? 1 : 0), A = a.padStart(n, ' '), Bs = b.padStart(n, ' ');
    inp.cols = { n, a: a.split('').reverse().map(Number), b: b.split('').reverse().map(Number), add: it.lv === 'M5', typed: [] };
    const cell = (r, i, ch) => '<span class="yd-cc" id="cc-' + r + '-' + i + '">' + (ch === ' ' ? '' : ch) + '</span>';
    const row = (r, str, sign) => '<div class="yd-crow"><span class="yd-csg">' + (sign || '') + '</span>' + str.split('').map((ch, j) => cell(r, n - 1 - j, ch)).join('') + '</div>';
    p.innerHTML = '<div class="yd-cols' + (n > 6 ? ' yd-cwide' : '') + '"><div class="yd-crow yd-ctr"' + (it.lv === 'M6' ? ' hidden' : '') + '><span class="yd-csg"></span>' + Array.from({ length: n }, (_, j) => cell('c', n - 1 - j, '')).join('') + '</div>' + row('a', A) + row('b', Bs, it.lv === 'M5' ? '+' : '−') +
      '<div class="yd-crow yd-cans"><span class="yd-csg"></span>' + Array.from({ length: n }, (_, j) => '<span class="yd-cc yd-cslot" id="cc-s-' + (n - 1 - j) + '"></span>').join('') + '</div><div class="yd-chint" id="chint">Start with the ones ↑</div></div>' +
      '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
    colsShow(); colNeed(); colsShow();   /* a break the ones column needs waits for his tap at once */
  } else if (op === 'big' && it.lv === 'G1') {   /* M3 seat (GREAT-GAMES 10): GCF and LCM the lesson's way: two rows (each number's factors, or its skip-counts); he taps the number both rows share that the order asks for */
    const [k, a, b] = it.d.map(Number), lcm = k === 1, fac = n => Array.from({ length: n }, (_, j) => j + 1).filter(j => n % j === 0);
    const gcd = (x, y) => y ? gcd(y, x % y) : x, L = a * b / gcd(a, b), rowOf = n => lcm ? Array.from({ length: Math.min(16, Math.floor(L / n) + 2) }, (_, j) => n * (j + 1)) : fac(n);   /* the counts go a little past the LCM, so the answer is never the last one shown */
    const row = n => '<div class="yd-grow"><b>' + n + '</b>' + rowOf(n).map(v => '<button class="yd-gn" data-v="' + v + '">' + v + '</button>').join('') + '</div>';
    inp.g1 = { pick: null };
    p.innerHTML = '<div class="yd-g1"><div class="yd-ghead">' + (lcm ? 'Count by ' + a + ' and by ' + b + '. Tap the smallest number in both.' : 'What goes into ' + a + '? Into ' + b + '? Tap the biggest in both.') + '</div>' + row(a) + row(b) + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-gn').forEach(x => x.onclick = () => { if (!armed) return; inp.g1.pick = +x.dataset.v; inp.v = x.dataset.v; p.querySelectorAll('.yd-gn').forEach(y => y.classList.toggle('on', +y.dataset.v === inp.g1.pick)); const sl = $('#slot'); if (sl) sl.textContent = inp.v; W.relabel(0, inp.v); SFX.chisel(); $('#send').disabled = false; });
  } else if (op === 'big' && it.lv === 'Z1') {   /* M3 seat: find n ON a part-whole bar: he sees if n is the whole or a part (whole: add the parts; part: take away), then writes n */
    const [k, a, b] = it.d.map(Number), seg = (t, w, cls) => '<span class="yd-zs ' + (cls || '') + '" style="flex:' + w + '">' + t + '</span>';
    const whole = k === 0 ? 'n' : k === 1 ? b : k === 2 ? b : 'n', parts = k === 0 ? [seg(a, a), seg(b, b)] : k === 1 ? [seg(a, a), seg('n', b - a, 'yd-zn')] : k === 2 ? Array.from({ length: a }, () => seg('n', 1, 'yd-zn')) : Array.from({ length: a }, () => seg(b, 1));
    p.innerHTML = '<div class="yd-zbar"><div class="yd-zw' + (whole === 'n' ? ' yd-zn' : '') + '">' + whole + '</div><div class="yd-zp">' + parts.join('') + '</div></div>' +
      '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
  } else if (op === 'big' && it.lv === 'N1') {   /* M3 seat (GREAT-GAMES 10): multiply in two rows ON the column board: Row 1 (times the ones), Row 2 (times the tens: its 0 is already there), then add; each row from the right */
    const a = String(it.d[0]), b = String(it.d[1]), n = a.length + b.length; inp.rows = { n, r: [[], [0], []], at: 0 };
    const cell = (id, ch) => '<span class="yd-cc" id="' + id + '">' + (ch === ' ' ? '' : ch) + '</span>';
    const line = (sg, str) => '<div class="yd-crow"><span class="yd-csg">' + sg + '</span>' + str.padStart(n, ' ').split('').map((ch, j) => cell('', ch)).join('') + '</div>';
    const slots = (r, sg) => '<div class="yd-crow yd-nrow" data-r="' + r + '"><span class="yd-csg">' + sg + '</span>' + Array.from({ length: n }, (_, j) => '<span class="yd-cc yd-cslot" id="nr-' + r + '-' + (n - 1 - j) + '"></span>').join('') + '</div>';
    p.innerHTML = '<div class="yd-cols yd-n1">' + line('', a) + line('×', b) + '<div class="yd-cline"></div>' + slots(0, '') + slots(1, '+') + '<div class="yd-cline"></div>' + slots(2, '') + '<div class="yd-chint" id="chint">Row 1: ' + a + ' × ' + b.slice(-1) + '</div></div>' +
      '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Next row', 'send', true);
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
    p.querySelectorAll('.yd-nrow').forEach(r => r.onclick = () => { if (armed) { inp.rows.at = +r.dataset.r; rowsShow(); } });
    rowsShow();
  } else if (op === 'big' && it.lv === 'X3') {   /* M3 seat (GREAT-GAMES 10): the right order ON a step board: he taps the sign to do first, writes what that part makes, and the expression shrinks; a sign out of order is the miss */
    const m = /<b>(.*?)<\/b>/.exec(H.show(it).html), toks = (m ? m[1] : '').match(/\d+|[+−×÷()\[\]]/g) || [];
    inp.xs = { toks: toks.map(t => /\d/.test(t) ? Number(t) : t), at: -1, steps: 0 };
    p.innerHTML = '<div class="yd-xs"><div class="yd-xse" id="xse"></div><div class="yd-xsh" id="xsh"></div></div>' + '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Next step', 'send', true);
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
    xsShow();
  } else if (op === 'big' && /^M[1247]$/.test(it.lv)) {   /* M3 seat (GREAT-GAMES 10, 5): big numbers ON a place chart: each digit he types slides in from the right, the others move up a place; under every digit H T O and under every group its period, so he sees where each digit lands */
    inp.rack = true;
    p.innerHTML = '<div class="yd-rack" id="rack"></div>' + '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
    rackShow();
  } else if (op === 'big') {   /* M1-M6: one slip and the keypad, up to 7 digits; the card's slot shows it with its commas */
    p.innerHTML = '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
  } else if (op === 'part-keypad') {
    p.innerHTML = '<div class="yd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => '<button class="yd-key" data-k="' + k + '">' + k + '</button>').join('') + '</div>' + go('Send the slip', 'send', true);
    p.querySelectorAll('.yd-key').forEach(b => b.onclick = () => key(b.dataset.k));
  } else if (op === 'order') {
    p.innerHTML = '<div class="yd-tapw">Tap the wagons, smallest first.</div>' + go('Send them in this order', 'send', true);
  } else if (op === 'has') {
    p.innerHTML = '<div class="yd-tapw">Tap the right wagon.</div>';
  } else if (op === 'cmp') {
    p.innerHTML = '<div class="yd-tapw">Tap the bigger load.</div><button class="yd-tile" id="same">The same</button>';
    $('#same').onclick = () => send('=', $('#same'));
  } else if (op === 'which') {
    const ico = { hundreds: 'h', tens: 't', ones: 'o' }, nm = { hundreds: 'slabs', tens: 'beams', ones: 'blocks' };
    p.innerHTML = '<div class="yd-tiles yd-pieces">' + H.choices(it).map(c => '<button class="yd-tile" data-c="' + esc(c) + '"><i class="yd-ico yd-' + ico[c] + '"></i><span>' + esc(c) + '<small>' + nm[c] + '</small></span></button>').join('') + '</div>';
    p.querySelectorAll('.yd-tile').forEach(b => b.onclick = () => send(b.dataset.c, b));
  } else {
    const ch = H.choices(it);
    p.innerHTML = '<div class="yd-tiles' + (op === 'cmp' ? ' yd-signs' : '') + '">' + ch.map(c => '<button class="yd-tile" data-c="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>';
    p.querySelectorAll('.yd-tile').forEach(b => b.onclick = () => send(b.dataset.c, b));
  }
  if (it.lv === 'U4') { p.insertAdjacentHTML('afterbegin', H.plot(it.d));   /* g5 conv6: the line plot sits over his keypad; he taps a column to mark it as he counts */
    p.querySelectorAll('.yd-lpc').forEach(c => c.onclick = () => { c.classList.toggle('yd-lpon'); SFX.chisel(); W.talk(); }); }   /* g5 conv6: the line plot sits over his builder */
  const s = $('#send'); if (s) s.onclick = () => sendNow();
}
/* one piece on or off the wagon. Past 9 or below 0 the pieces trade, in front of him: that trade is the skill */
/* ---------- THE CRANE CAB (G-YARD-5; GAME-DEPTH-AUDIT Yard L1 "actual physical crane grab, carry and snap", L2 "one coherent build adventure") ----------
   On a load order HE runs the gantry crane: drive it over a stack (arrows, drag in the yard, or tap the stack or its button), grab pieces
   (Space / Grab; hold to keep grabbing: the value over the sling counts on, 10, 20, 30), carry them to his wagon and drop them in; on his
   wagon the hook lifts pieces off again (taking one when he has none breaks a bigger piece, as before). Each piece that lands or leaves is one
   change() on his load, so the judge, the trades, the server check and the pay are exactly as before. Undo puts back his last drop or lift.
   ?cab=0: the old + / - panel (kept for comparison). Not in the finales, the keypad levels, The Quarry, K3 or D5. */
const CAB_OFF = /[?&]cab=0(&|$)/.test(location.search);
const CABS = { on: false, held: { k: null, n: 0, from: null }, q: [], hist: [], busy: false, upT: null, rep: 0, told: false };
const KN = { m: 'cube', h: 'slab', t: 'beam', o: 'block' }, NK = { cube: 'm', slab: 'h', beam: 't', block: 'o' };
function cabFor(it) { if (CAB_OFF || !W || !W.cab || !it || !R || R.race || it.pick || KEYPAD(it.lv) || QUARRY(it.lv) || /^(K3|D5|U\d)$/.test(it.lv)) return false;
  return /^(build|est|near|sum|place|join|jump|part)$/.test(it.op); }
function cabKinds(it) { if (preOn(it)) { const need = Math.max(Number(it.d[0]) || 0, preAns(it)); return it.lv !== 'K1' && need >= 10 ? ['t', 'o'] : ['o']; }   /* K1-YARD: only the stacks he needs */
  return ['h', 't', 'o'].filter(k => !(SMALL(it.lv) && k === 'h')); }
function cabPanel(it, p) {
  CABS.on = true; const ks = cabKinds(it), phone = innerWidth < 700;
  W.cab.on({ kinds: ks.map(k => KN[k]), big: /^K/.test(it.lv) ? 1.5 : 1 }); W.shot('cab');
  p.innerHTML = '<div class="yd-cab"><div class="yd-cabk">' + ks.map(k => '<div class="yd-ck yd-k' + k + '"><button class="yd-cget" data-k="' + k + '" aria-label="Crane a ' + KN[k] + ': ' + VALSAY[k] + '"><i class="yd-ico yd-' + k + '"></i><small>' + KN[k] + '</small><b>' + VALN[k] + '</b></button><span class="yd-tally" id="tal-' + k + '"></span></div>').join('') + '</div>' +
    '<div class="yd-cabb"><button class="yd-cact" id="cact" type="button">Grab</button><button class="yd-cundo" id="cundo" type="button" disabled aria-label="Undo">↶ Undo</button></div></div>' + go('Send the load', 'send', true) +
    '<div class="yd-chelp" id="chelp">' + (phone ? 'Tap a stack to grab. Tap the wagon to drop.' : 'Drive: ← → ↑ ↓ or drag · Space: grab / drop · tap a stack or the wagon') + '</div>';
  p.querySelectorAll('.yd-cget').forEach(b => b.onclick = () => { if (!armed) return; cabTouch(); cabGet(b.dataset.k); });
  $('#cact').onclick = () => { if (armed) { cabTouch(); cabAct(); } }; $('#cundo').onclick = () => { if (armed) cabUndo(); };
  tally();
  if (preOn(it)) CABS.told = true;   /* K1-YARD: Watch me shows it instead of a long line */
  if (!CABS.told) { CABS.told = true; later(() => { if (CABS.on) tradeSay('You run the crane! Grab pieces from a stack. Drop them in your wagon.'); }, 900); }
}
function cabTouch() { if (R) R.touched = true; document.querySelectorAll('.yd-nudge').forEach(x => x.classList.remove('yd-nudge')); }
function cabSync() {   /* the buttons say what the crane will do next; Send waits until the sling is empty */
  const h = CABS.held, b = $('#cact'), u = $('#cundo'), s = $('#send'); if (!b) return; const ov = W.cab.over();
  b.textContent = h.n ? (h.from === 'wagon' ? 'Put back' : 'Drop in wagon') : ov === 'wagon' ? 'Lift off' : 'Grab';
  if (u) u.disabled = !(CABS.hist.length || h.n); if (s) s.disabled = h.n ? true : loadShut();   /* REV-G-YARD-5 M1: an empty sling opens Send again by the load (put back never calls tally) */
  document.querySelectorAll('.yd-cget').forEach(x => x.classList.toggle('on', W.cab.over() === KN[x.dataset.k])); }
function cabJob(f) { CABS.q.push(f); if (!CABS.busy) cabRun(); }
function cabRun() { clearTimeout(CABS.upT); const f = CABS.q.shift(); if (!f) { CABS.busy = false; CABS.upT = later(() => { if (!CABS.q.length && !CABS.busy && CABS.on) W.cab.up(() => cabSync()); }, 380); cabSync(); return; }
  CABS.busy = true; const seqAt = seq; f(() => { if (seq !== seqAt || !CABS.on) { CABS.busy = false; CABS.q = []; return; } cabSync(); cabRun(); }); }
function cabAt(tg, then) {   /* the crane goes to tg (a stack name or 'wagon') if it is not there, then the hook goes down */
  const st = W.cab.state(); if (st.over === tg && st.down && !st.moving) return then();
  W.cab.up(() => W.cab.goTo(tg, () => W.cab.down(then))); }
function cabGet(k) {   /* grab one piece of kind k from its stack */
  const h = CABS.held;
  if (h.n && (h.k !== k || h.from === 'wagon')) cabDrop();   /* the other pieces go first: into the wagon (or back where they came from) */
  cabJob(done => { const hh = CABS.held; if (hh.n && (hh.k !== k || hh.from === 'wagon')) return done();
    if (hh.n >= 10) { tradeSay('The sling holds ten.'); return done(); }
    cabAt(KN[k], () => { CABS.held = { k, n: (CABS.held.k === k ? CABS.held.n : 0) + 1, from: 'stack' }; W.cab.hold(KN[k], CABS.held.n); SFX.block(true); later(done, 110); }); }); }
function cabDrop(back) {   /* the sling's pieces into his wagon, one by one; pieces he lifted off go back to their stack (back), or onto the wagon if he drove them over it */
  cabJob(done => { const h = CABS.held; if (!h.n) return done();
    if (h.from === 'wagon' && (back || W.cab.over() !== 'wagon')) return cabAt(KN[h.k], () => { const lh = CABS.hist[CABS.hist.length - 1]; if (lh && lh.d < 0) lh.closed = true; CABS.held = { k: null, n: 0, from: null }; W.cab.hold(null, 0); W.cab.dust(KN[h.k]); SFX.block(false); later(done, 160); });
    cabAt('wagon', () => { const k = h.k, n = h.n, back = h.from === 'wagon'; CABS.held = { k: null, n: 0, from: null }; W.cab.hold(null, 0);
      let i = 0; (function one() { if (!CABS.on) return done(); change(k, 1); i++; if (i < n) later(one, 70); else { W.cab.dust('wagon'); if (back) { const last = CABS.hist[CABS.hist.length - 1]; if (last && last.k === k && last.d < 0) { last.n -= n; if (last.n <= 0) CABS.hist.pop(); } } else CABS.hist.push({ k, n, d: 1 }); later(done, 120); } })(); }); }); }
function cabLift(k) {   /* the hook takes one piece off his wagon: the kind under the hook (or k) */
  cabJob(done => { const h = CABS.held; if (h.n && h.from !== 'wagon') return done();
    const go = () => { const kn = k ? KN[k] : W.cab.wagonKind(); if (!kn) { tradeSay('Your wagon is empty.'); return done(); } const kk = NK[kn];
      if (CABS.held.n >= 10) return done(); const tot = inp.m * 1000 + inp.h * 100 + inp.t * 10 + inp.o; if (!tot) return done();
      const before = [inp.m, inp.h, inp.t, inp.o].join(); change(kk, -1); if ([inp.m, inp.h, inp.t, inp.o].join() === before) return done();   /* a lock (K3, D5) or nothing to take */
      CABS.held = { k: kk, n: (CABS.held.k === kk ? CABS.held.n : 0) + 1, from: 'wagon' }; W.cab.hold(kn, CABS.held.n);
      const last = CABS.hist[CABS.hist.length - 1]; if (last && last.k === kk && last.d < 0 && !last.closed) last.n++; else CABS.hist.push({ k: kk, n: 1, d: -1 }); later(done, 160); };
    const st = W.cab.state(); if (st.over === 'wagon' && st.down && !st.moving) go(); else W.cab.up(() => (st.over === 'wagon' ? W.cab.down(go) : W.cab.goTo('wagon', () => W.cab.down(go)))); }); }
function cabAct(byKey) {   /* the big button does what it says (Grab, Drop in wagon, Put back, Lift off); Space works by where the hook is: over a stack it grabs one more, over the wagon it drops or lifts */
  const ov = W.cab.over(), h = CABS.held;
  if (byKey && h.n && ov && ov !== 'wagon' && h.from === 'stack' && KN[h.k] === ov) return cabGet(h.k);
  if (byKey && h.n && ov === 'wagon' && h.from === 'wagon') return cabLift(h.k);
  if (h.n) return cabDrop(h.from === 'wagon' && (!byKey || ov !== 'wagon'));   /* the button says what it does: Drop in wagon, or Put back what he lifted off */
  if (ov && ov !== 'wagon') { if (h.n && h.from === 'wagon') return cabDrop(); return cabGet(NK[ov]); }
  if (ov === 'wagon') { if (h.n && h.from !== 'wagon') return cabDrop(); return cabLift(h.n ? h.k : null); }
  if (h.n) return cabDrop();
  tradeSay(innerWidth < 700 ? 'Tap a stack to grab a piece.' : 'Drive the crane over a stack first.'); }
function cabUndo() {   /* the sling empties back to its stack; or his last drop / lift is put back as it was */
  if (CABS.busy) return; const h = CABS.held;
  if (h.n && h.from === 'stack') { CABS.held = { k: null, n: 0, from: null }; W.cab.hold(null, 0); return cabSync(); }
  if (h.n && h.from === 'wagon') { for (let i = 0; i < h.n; i++) change(h.k, 1); CABS.held = { k: null, n: 0, from: null }; W.cab.hold(null, 0); const last = CABS.hist[CABS.hist.length - 1]; if (last && last.d < 0) { last.n -= h.n; if (last.n <= 0) CABS.hist.pop(); } return cabSync(); }
  const last = CABS.hist.pop(); if (!last) return; for (let i = 0; i < last.n; i++) change(last.k, -last.d); cabSync(); }
const VALN = { m: '1000', h: '100', t: '10', o: '1' }, VALSAY = { m: 'one thousand', h: 'one hundred', t: 'ten', o: 'one' };
const UP = { o: 't', t: 'h', h: 'm' }, DOWN = { t: 'o', h: 't', m: 'h' }, NAME = { m: 'cube', h: 'slab', t: 'beam', o: 'block' };   /* h to m only in The Quarry */
function change(k, d) {
  if (cur && cur.lv === 'D5' && d < 0 && inp.h * 100 + inp.t * 10 + inp.o - VALN[k] < inp.start) return;   /* count up (D5): the pieces he started with stay; he only puts on */
  if (cur && cur.lv === 'K3' && (k !== 'o' || (d < 0 && inp.t * 10 + inp.o <= inp.start))) return;   /* make ten (YARD-K review, MISTAKES 67): his k blocks stay; he only puts blocks on until ten trade into a beam */
  /* trades chain like real pieces: 99 + 1 (ten blocks make a beam, then ten beams make a slab), 100 - 1 (a slab breaks, then a beam) (YARD-2) */
  let tr = null, dn = null;
  if (d > 0 && inp[k] === 9) {
    const chain = []; let j = k; while (j && inp[j] === 9) { chain.push(j); j = UP[j]; }
    if (!j || (SMALL(cur && cur.lv) && j === 'h') || (j === 'm' && !QUARRY(cur && cur.lv))) return;
    chain.forEach(x => { inp[x] = 0; }); inp[j]++;
    tr = NAME[chain[chain.length - 1]];   /* the world shows the trade: ten real pieces slide into one */
    tradeSay(chain.map(x => 'Ten ' + NAME[x] + 's make one ' + NAME[UP[x]] + '!').join(' '));
  } else if (d < 0 && inp[k] === 0) {
    const chain = []; let j = k; while (j && inp[j] === 0) { chain.push(j); j = UP[j]; }
    if (!j || (j === 'm' && !QUARRY(cur && cur.lv))) return;
    inp[j]--; chain.forEach(x => { inp[x] = 9; });
    dn = NAME[chain[0]];   /* the world shows it: one splits into ten, he takes one */
    tradeSay(chain.slice().reverse().map(x => 'One ' + NAME[UP[x]] + ' breaks into ten ' + NAME[x] + 's!').join(' '));
  } else inp[k] += d;
  SFX.block(d > 0); tally(); if (tr && W.trade) { W.trade(0, tr); later(() => SFX.clank(), 1350); } else if (dn && W.breakUp) { W.breakUp(0, dn); SFX.clank(); }   /* the ten click into one */
}
function tradeSay(t, say, big) { S.speak(say || t); const c = $('#trade'); if (c && inp && inp.cols && innerWidth < 600) return;   /* phone: the column board shows the trade itself; the bubble would cover its answer row (M3 review) */ if (c) { c.textContent = t; c.classList.toggle('yd-sign', !!big); c.hidden = false; clearTimeout(c._t); c._t = later(() => { c.hidden = true; }, 2200); } }
function loadShut() { const n = inp.m * 1000 + inp.h * 100 + inp.t * 10 + inp.o; return inp.start !== undefined ? n === inp.start && inp.op !== 'part' : !n; }
function tally() {
  ['m', 'h', 't', 'o'].forEach(k => { const n = inp[k], el = $('#tal-' + k); if (el) el.innerHTML = n ? ('<i class="yd-ico yd-' + k + '"></i>').repeat(n) : '<em>none</em>'; });
  const n = inp.m * 1000 + inp.h * 100 + inp.t * 10 + inp.o; W.setLoad(0, n); preCounted(n); if (inp.op === 'hop' || (cur && /^K/.test(cur.lv) && inp.start !== undefined)) W.relabel(0, String(n));   /* Level K (YARD-K review): the sign says what is on the wagon now */   /* J4: his sign shows the load he has now (YARD-1-FIX) */ const s = $('#send'); if (s) s.disabled = loadShut(); if (CABS.on) cabSync();   /* E2: a missing part can be 0 (101 = 100 + ? + 1): he sends the load as it is */
}
function pileAt(i) { inp.at = i; document.querySelectorAll('.yd-pile').forEach(b => b.classList.toggle('on', +b.dataset.i === i)); }
function key(k) {
  if (!armed) return;
  if (inp.rows) { const Q = inp.rows, r = Q.r[Q.at]; if (k === '⌫') { if (r.length > (Q.at === 1 ? 1 : 0)) r.pop(); } else if (r.length < Q.n) r.push(Number(k)); rowsShow(); SFX.chisel(); return; }
  if (inp.xs) { const X = inp.xs; if (X.at < 0) { xsShow('Tap the sign to do first.'); return; } X.v = k === '⌫' ? (X.v || '').slice(0, -1) : ((X.v || '') + k).slice(0, 5); xsShow(); SFX.chisel(); return; }
  if (inp.ld) { const L = inp.ld; if (k === '⌫') L.q.pop(); else if (L.q.length < L.A.length - L.s0) L.q.push(Number(k)); ldShow(); SFX.chisel();
    const s = $('#send'); if (s) s.disabled = L.q.length < L.A.length - L.s0; return; }
  if (inp.op === 'stretch' || inp.op === 'div') { const i = inp.at, v = inp.parts[i];
    inp.parts[i] = k === '⌫' ? v.slice(0, -1) : v.length < (inp.op === 'div' ? 4 : 3) ? (v === '0' ? '' : v) + k : v;
    $('#pile-' + i).textContent = inp.parts[i] || '?'; SFX.chisel();
    const s = $('#send'); if (s) s.disabled = inp.parts.some(x => x === ''); return; }
  if (inp.cols) { const c = inp.cols;   /* column board: digits go in from the ones column left */
    /* M3 review 2 (skill): HE makes each trade. Add: a column of 10 or more lights the box up top and waits for his 1. Take away: a top digit too small waits for him to tap the next digit to break it */
    if (c.need && k !== '⌫') { if (c.need.kind === 'carry' && k === '1') { colTrade(c.need.col - 1); c.need = null; colNeed(); } else { const h = $('#chint'); if (h) { h.hidden = false; h.textContent = c.need.kind === 'carry' ? 'Ten or more! Write the 1 up top.' : 'Too few on top. Tap the ' + c.need.lend + ' to break it.'; h.classList.remove('yd-cshake'); void h.offsetWidth; h.classList.add('yd-cshake'); } SFX.block(false); } return; }
    if (k === '⌫') { if (c.need) { c.need = null; colNeed(); } c.typed.pop(); colNeed(true); } else if (c.typed.length < c.n) { const was = c.typed.length; c.typed.push(Number(k)); colNeed(); }
    inp.v = c.typed.slice().reverse().join('').replace(/^0+(?=\d)/, ''); colsShow(); if (k !== '⌫') W.talk();   /* the foreman turns and nods at each digit (c2 movement) */ W.relabel(0, inp.v ? fmt(inp.v) : '?');   /* the wagon's sign grows with his number */
    const sl = $('#slot'); if (sl) sl.textContent = inp.v ? fmt(inp.v) : '?'; SFX.chisel();
    const s = $('#send'); if (s) s.disabled = !c.typed.length || !!c.need; return; }
  if (k === '⌫') inp.v = inp.v.slice(0, -1); else if (inp.v.length < (inp.op === 'big' ? (cur && cur.lv === 'M7' ? 10 : 7) : 4)) inp.v = (inp.v === '0' ? '' : inp.v) + k;
  const sl = $('#slot'); if (sl) sl.textContent = inp.v ? fmt(inp.v) : inp.kp ? '\u2003' : '?'; SFX.chisel(); if (inp.kp && cur && cur.lv === 'U4') W.relabel(0, inp.v || '?'); if (inp.rack) { rackShow(k !== '⌫'); W.relabel(0, inp.v ? fmt(inp.v) : '?'); }
  const s = $('#send'); if (s) s.disabled = !inp.v;
}
/* the column board's trades, from the numbers on the board (never from his digits): add carries a 1 when a column makes 10 or more;
   take away breaks the next place when the top is too small (across zeros each 0 becomes 9), shown when he reaches that column */
function colPlan(c) { const carry = [], top = c.a.slice(), brk = []; let ci = 0;
  for (let i = 0; i < c.n; i++) { if (c.add) { const su = (c.a[i] || 0) + (c.b[i] || 0) + ci; ci = su >= 10 ? 1 : 0; carry[i + 1] = ci; }
    else if ((top[i] || 0) < (c.b[i] || 0)) { let j = i + 1; while (j < c.n && !top[j]) j++; if (j < c.n) { brk[i] = []; top[j]--; brk[i].push([j, top[j]]); for (let k = j - 1; k > i; k--) { top[k] = 9; brk[i].push([k, 9]); } top[i] += 10; brk[i].push([i, top[i]]); } } }
  return { carry, brk }; }
function colsShow() { const c = inp.cols; if (!c) return; const at = c.typed.length;
  const hi = $('#chint'); if (hi) hi.hidden = at > 0 && !c.need;
  for (let i = 0; i < c.n; i++) { const s = $('#cc-s-' + i); if (s) { s.textContent = i < at ? c.typed[i] : ''; s.classList.toggle('on', i === at); }
    ['a', 'b', 'c'].forEach(r => { const e = $('#cc-' + r + '-' + i); if (e) e.classList.toggle('yd-cnow', i === at); }); } }
/* what the board waits for from him next: the 1 he carries (add) or the digit he breaks (take away); back: after ⌫, only clear what no longer applies */
function colNeed(back) { const c = inp.cols; if (!c) return; const pl = colPlan(c), at = c.typed.length;
  document.querySelectorAll('.yd-cneed').forEach(e => { e.classList.remove('yd-cneed'); e.onclick = null; });
  if (back) { if (c.add) { for (let j = at + 1; j <= c.n; j++) { const e = $('#cc-c-' + j); if (e) { e.textContent = ''; e.classList.remove('yd-cfly'); } } } return; }
  if (c.add && at > 0 && pl.carry[at] && !($('#cc-c-' + at) || {}).textContent) c.need = { kind: 'carry', col: at };
  else if (!c.add && at < c.n && pl.brk[at] && !($('#cc-a-' + pl.brk[at][0][0]) || { dataset: {} }).dataset.was) c.need = { kind: 'break', col: at, lend: c.a[pl.brk[at][0][0]] };
  if (!c.need) { const h = $('#chint'); if (h) { h.textContent = 'Start with the ones ↑'; h.hidden = at > 0; } return; }
  const e = c.need.kind === 'carry' ? $('#cc-c-' + c.need.col) : $('#cc-a-' + pl.brk[c.need.col][0][0]); if (!e) return;
  e.classList.add('yd-cneed'); if (c.need.kind === 'carry') e.textContent = '';
  else e.onclick = () => { if (!armed || !c.need) return; colTrade(c.need.col - 1); c.need = null; colNeed(); colsShow(); const s = $('#send'); if (s) s.disabled = !c.typed.length; };
  const h = $('#chint'); if (h) { h.hidden = false; h.textContent = c.need.kind === 'carry' ? 'Ten or more! Write the 1 up top.' : 'Too few on top. Tap the ' + c.need.lend + ' to break it.'; }
  S.speak(h ? h.textContent : ''); if (c.need.kind === 'carry') { const ct = $('.yd-ctr'); if (ct) ct.hidden = false; } }
function colTrade(i, quiet) { const c = inp.cols, pl = colPlan(c);
  if (c.add && pl.carry[i + 1]) { const e = $('#cc-c-' + (i + 1)); if (e && !e.textContent) { e.textContent = '1'; e.classList.add('yd-cfly'); tradeSay('Ten ' + PLACE[i] + ' make one ' + PLACE1[i + 1] + '!'); SFX.block(true); } }
  if (!c.add && pl.brk[i + 1]) pl.brk[i + 1].forEach(([j, v]) => { const e = $('#cc-a-' + j); if (e && !e.dataset.was) { e.dataset.was = e.textContent; e.innerHTML = '<s>' + e.textContent + '</s><sup>' + v + '</sup>'; e.classList.add('yd-cfly'); } });
  if (!c.add && pl.brk[i + 1] && !quiet) { tradeSay('One ' + PLACE1[pl.brk[i + 1][0][0]] + ' breaks into ten ' + PLACE[pl.brk[i + 1][0][0] - 1] + '!'); SFX.block(false); } }
const PLACE = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands', 'millions'], PLACE1 = ['one', 'ten', 'hundred', 'thousand', 'ten thousand', 'hundred thousand', 'million'];
/* the long-division work from his digits: each step's part, times, left; then the left over */
function ldWork(L) { const steps = []; let part = Number(L.A.slice(0, L.s0 + 1).join('')), j = L.s0;
  for (let k = 0; k < L.q.length; k++, j++) { const t = L.q[k] * L.b, left = part - t; steps.push({ part, t, left, col: j, down: j + 1 < L.A.length ? L.A[j + 1] : null }); part = left * 10 + (j + 1 < L.A.length ? L.A[j + 1] : 0); }
  const last = steps[steps.length - 1]; return { steps, left: last ? last.left : part }; }
function ldShow() { const L = inp.ld, w = ldWork(L), at = L.s0 + L.q.length, done = L.q.length === L.A.length - L.s0, st = w.steps[w.steps.length - 1];
  L.A.forEach((x, j) => { const q = $('#ldq-' + j); if (q) { q.textContent = j >= L.s0 && j < at ? L.q[j - L.s0] : ''; q.classList.toggle('on', j === at && !done); }
    const a = $('#lda-' + j); if (a) a.classList.toggle('yd-cnow', j === at && !done); });
  const cur = st ? st.left * 10 + (st.down || 0) : Number(L.A.slice(0, L.s0 + 1).join(''));
  const bad = st && (st.left < 0 || st.left >= L.b);   /* only numbers, no colour of right or wrong except an impossible left over: the lesson's check step (too big? too small?) is his to see */
  const el = $('#ldw'); if (!el) return;
  el.innerHTML = (st ? '<div class="yd-ldl">' + L.q[L.q.length - 1] + ' × ' + L.b + ' = ' + st.t + ' &nbsp;·&nbsp; ' + st.part + ' − ' + st.t + ' = <b' + (bad ? ' class="yd-ldbad"' : '') + '>' + st.left + '</b></div>' : '') +
    (done ? '<div class="yd-ldl yd-ldr">Left over: <b' + (bad ? ' class="yd-ldbad"' : '') + '>' + w.left + '</b></div>' : '<div class="yd-ldl">' + (st ? 'Bring down ' + st.down + '. ' : '') + 'How many ' + L.b + 's in <b>' + cur + '</b>?</div>');
  W.relabel(0, L.q.length ? L.q.join('') + (done ? ' R ' + (w.left < 0 ? '?' : w.left) : '') : fmt(L.A.join('')));   /* never a negative left over on the sign (M3 review 2) */
}
/* the place chart: groups of three from the right (ones, thousands, millions, billions), H T O under each digit; at least the ones group shows */
const PERIOD = ['ones', 'thousands', 'millions', 'billions'];
function rackShow(added) { const el = $('#rack'); if (!el) return; const v = inp.v || '', n = Math.max(3, Math.ceil(v.length / 3) * 3), d = v.padStart(n, ' ').split('');
  let h = ''; for (let g = n / 3 - 1; g >= 0; g--) { const at = n - (g + 1) * 3;
    h += '<div class="yd-rg"><div class="yd-rd">' + [0, 1, 2].map(k => { const c = d[at + k], last = added && at + k === n - 1; return '<span class="yd-cc' + (c === ' ' ? ' yd-rempty' : '') + (last ? ' yd-cfly' : '') + '">' + (c === ' ' ? '' : c) + '</span>'; }).join('') + '</div>' +
      '<div class="yd-rl">' + ['H', 'T', 'O'].map(x => '<i>' + x + '</i>').join('') + '</div><div class="yd-rp">' + PERIOD[g] + '</div></div>'; }
  el.innerHTML = h; }
/* the step board: which sign comes first (innermost brackets; in them × ÷ before + −, left to right) */
const XP = { '×': 2, '÷': 2, '+': 1, '−': 1 };
function xsFirst(t) { let lo = 0, hi = t.length; for (let i = 0; i < t.length; i++) { if (t[i] === '(' || t[i] === '[') lo = i + 1; if (t[i] === ')' || t[i] === ']') { hi = i; break; } }
  let best = -1; for (let i = lo; i < hi; i++) if (XP[t[i]] && (best < 0 || XP[t[i]] > XP[t[best]])) best = i; return best; }
function xsCalc(a, o, b) { return o === '×' ? a * b : o === '÷' ? a / b : o === '+' ? a + b : a - b; }
function xsAll(t) { t = t.slice(); for (let g = 0; g < 20 && t.length > 1; g++) { const i = xsFirst(t); if (i < 0) break; t.splice(i - 1, 3, xsCalc(t[i - 1], t[i], t[i + 1])); for (let j = 0; j < t.length - 2; j++) if ((t[j] === '(' || t[j] === '[') && typeof t[j + 1] === 'number' && (t[j + 2] === ')' || t[j + 2] === ']')) t.splice(j, 3, t[j + 1]); } return t[0]; }
function xsShow(say) { const X = inp.xs, el = $('#xse'); if (!el) return;
  el.innerHTML = X.toks.map((t, i) => XP[t] ? '<button class="yd-xop' + (i === X.at ? ' on' : '') + '" data-i="' + i + '">' + t + '</button>' : i === X.at - 1 || i === X.at + 1 ? '<span class="yd-xn on">' + t + '</span>' : '<span class="yd-xn">' + t + '</span>').join('');
  if (X.at >= 0) { const sl = document.createElement('span'); sl.className = 'yd-xv'; sl.textContent = '= ' + (X.v || '?'); el.appendChild(sl); }
  el.querySelectorAll('.yd-xop').forEach(b => b.onclick = () => xsTap(+b.dataset.i));
  const one = X.toks.length === 1; $('#xsh').textContent = say || (one ? 'Done! Send it.' : X.at < 0 ? 'Tap the sign to do first.' : 'What does it make?');
  const s = $('#send'); if (s) { s.textContent = one ? 'Send the slip' : 'Next step'; s.disabled = !(one || (X.at >= 0 && X.v)); }
  W.relabel(0, one ? fmt(X.toks[0]) : '?'); }
function xsTap(i) { if (!armed) return; const X = inp.xs, want = xsFirst(X.toks);
  if (i === want || (X.toks[i] === X.toks[want] && XP[X.toks[i]] && false)) { X.at = i; X.v = ''; SFX.block(true); xsShow(); return; }
  /* out of order: the miss (RULES 15: what his order would have made, on the wagon sign) */
  const t = X.toks.slice(); let wrong = null; if (typeof t[i - 1] === 'number' && typeof t[i + 1] === 'number') { t.splice(i - 1, 3, xsCalc(t[i - 1], t[i], t[i + 1])); wrong = xsAll(t); }
  const right = xsAll(X.toks); if (wrong == null || wrong === right || !Number.isInteger(wrong) || wrong < 0) wrong = right + 1;
  send(String(wrong), $('#send')); }
function xsNext() { const X = inp.xs; if (X.toks.length === 1) return send(String(X.toks[0]), $('#send'));
  if (X.at < 0 || !X.v) return; const t = X.toks; t.splice(X.at - 1, 3, Number(X.v));
  for (let j = 0; j < t.length - 2; j++) if ((t[j] === '(' || t[j] === '[') && typeof t[j + 1] === 'number' && (t[j + 2] === ')' || t[j + 2] === ']')) t.splice(j, 3, t[j + 1]);
  X.at = -1; X.v = ''; X.steps++; SFX.stone && SFX.stone(false); xsShow(); }
function rowsShow() { const Q = inp.rows, b = String(cur.d[1]);
  Q.r.forEach((r, k) => { for (let i = 0; i < Q.n; i++) { const e = $('#nr-' + k + '-' + i); if (e) { e.textContent = i < r.length ? r[i] : ''; e.classList.toggle('on', k === Q.at && i === r.length); } } });
  document.querySelectorAll('.yd-nrow').forEach(r => r.classList.toggle('yd-nnow', +r.dataset.r === Q.at));
  const hi = $('#chint'); if (hi) hi.textContent = Q.at === 0 ? 'Row 1: ' + cur.d[0] + ' × ' + b.slice(-1) : Q.at === 1 ? 'Row 2: ' + cur.d[0] + ' × ' + b.slice(0, -1) + '0' : 'Add the two rows';
  const s = $('#send'); if (s) { s.textContent = Q.at < 2 ? 'Next row' : 'Send the slip'; s.disabled = !(Q.r[Q.at].length > (Q.at === 1 ? 1 : 0)); }
  const v = Q.r[2].slice().reverse().join(''); W.relabel(0, v ? fmt(Number(v)) : '?'); }
function orderTap(i) {
  if (!armed) return; const at = inp.picks.indexOf(i);
  if (at >= 0) inp.picks.splice(at); else inp.picks.push(i);
  document.querySelectorAll('.yd-tile').forEach(b => { const k = inp.picks.indexOf(+b.dataset.i); b.classList.toggle('on', k >= 0); b.dataset.n = k >= 0 ? k + 1 : ''; });
  cur.d.forEach((n, j) => { const k = inp.picks.indexOf(j); W.relabel(j, (k >= 0 ? (k + 1) + ': ' : '') + fmt(n), k >= 0); });
  $('#send').disabled = inp.picks.length !== 4;
}
function sendNow() {
  if (!inp) return; const op = inp.op;
  if (inp.kp) return send(String(Number(inp.v)), $('#send'));
  if (op === 'build' || op === 'est' || op === 'near' || op === 'sum' || op === 'place' || op === 'join' || op === 'jump') return send(String(inp.m * 1000 + inp.h * 100 + inp.t * 10 + inp.o), $('#send'));
  if (op === 'part') return send(String(inp.h * 100 + inp.t * 10 + inp.o - inp.known), $('#send'));
  if (op === 'hop') { const k = inp.m * 1000 + inp.h * 100 + inp.t * 10 + inp.o - inp.start; inp.made = inp.start + k; return send(k ? (k > 0 ? '+' : '-') + Math.abs(k) : '0', $('#send')); }   /* the jump is read from what he did */
  if (inp.rows) { const Q = inp.rows; if (Q.at < 2) { Q.at++; return rowsShow(); } return send(String(Number(Q.r[2].slice().reverse().join('') || '0')), $('#send')); }
  if (inp.xs) return xsNext();
  if (op === 'div' && inp.ld) { const w = ldWork(inp.ld); return send(Number(inp.ld.q.join('')) + ' R ' + (w.left < 0 ? '?' : w.left), $('#send')); }
  if (op === 'div') return send(Number(inp.parts[0]) + ' R ' + Number(inp.parts[1]), $('#send'));
  if (op === 'stretch') return send(inp.parts.map(Number).filter(x => x).join(' + ') || '0', $('#send'));
  if (op === 'order') return send(inp.picks.map(i => cur.d[i]).join(', '), $('#send'));
  return send(String(Number(inp.v)), $('#send'));
}
/* C1 compare (YARD-PV-J2, MISTAKES 118): tapping a wagon alone was nearly a coin flip, so after the right wagon he taps the place that
   decides (slabs, beams or blocks; the order changes each time, MISTAKES 119). Paid only when both are right; a wrong place is a miss. */
function cmpTap(i) {
  const d = cur.d, sign = i === 0 ? (d[0] === d[1] ? '<' : '>') : '<', key = d[0] > d[1] ? '>' : d[0] < d[1] ? '<' : '=';
  if (cur.decided) return;   /* a second tap on a wagon never skips the place (YARD-PV-J2-FIX) */
  if (sign !== key) return send(sign, null);
  /* four places (M3 review 2: Q2 compares to 9,999, so the thousands can decide): cubes, slabs, beams, blocks; a smaller compare offers only its own places */
  const x = String(d[0]).padStart(4, '0').split('').map(Number), y = String(d[1]).padStart(4, '0').split('').map(Number); let p = 0; while (p < 3 && x[p] === y[p]) p++;
  const k = 4 - String(Math.max(d[0], d[1])).length, opts = [0, 1, 2, 3].filter(q => q >= k).sort(() => Math.random() - .5);   /* a 2-digit compare offers only beams and blocks */
  const ico = ['m', 'h', 't', 'o'], nm = ['cubes', 'slabs', 'beams', 'blocks'], val = ['1000', '100', '10', '1'];
  W.rock(i); cur.decided = true;
  const pn = $('#panel');
  pn.innerHTML = '<div class="yd-tapw">Yes! Which place shows it is bigger?</div><div class="yd-tiles yd-pieces">' + opts.map(q => '<button class="yd-tile" data-q="' + q + '"><i class="yd-ico yd-' + ico[q] + '"></i><span>' + nm[q] + '<small>' + val[q] + '</small></span></button>').join('') + '</div>';
  S.speak('Which place shows it is bigger?');
  pn.querySelectorAll('.yd-tile').forEach(b => b.onclick = () => { const ok = +b.dataset.q === p; if (!ok) cur.badPlace = nm[p]; send(ok ? sign : (key === '>' ? '<' : '>'), b); });
}
/* he sent it: THE JUDGE decides */
function send(val, el) {
  if (!armed || !cur) return; armed = false;
  const it = cur, v = B.judge(it.lv, it.i, val), op = it.op;
  if (it.demo) return;
  if (it.together) return v.ok ? preDone(it) : preFix(it, val);   /* K1-YARD Together: never scored */
  if (it.lv === 'R4' && v.ok && !it.checked) return checkDov(it, val, el);   /* est2: his estimate is right; now he says if Dov's answer is close to it */
  it.sent = val; it.right = v.right;
  if (R && R.answers2 !== undefined && R.answers2.length < 40) R.answers2.push({ lv: it.lv, d: it.d, g: String(val), ok: !!v.ok && !it.helped && !it.again, ms: Math.round(performance.now() - (it.t0 || performance.now())), h: it.helped ? 1 : 0 });   /* for the server's re-check */
  document.querySelectorAll('#panel button').forEach(b => b.disabled = true);
  if (el && el.classList) el.classList.add(v.ok ? 'ok' : 'no');
  if (v.ok) right(it, el); else miss(it, el);
}
/* R4 (est2): Dov's answer close to his estimate (within one ten or hundred) is about right; far off is wrong. The estimate decides, not a guess */
function checkDov(it, val, el) { const d = it.d, est = Number(val), close = Math.abs(d[3] - est) <= d[2], pn = $('#panel'); it.checked = true;
  if (el && el.classList) el.classList.add('ok'); SFX.block(true); W.setLoad(0, est); W.relabel(0, fmt(est)); const sl = $('#card .yd-slot, #slot'); if (sl) sl.textContent = fmt(est);
  pn.innerHTML = '<div class="yd-tapw">Your estimate: <b>' + fmt(est) + '</b>. Dov says <b>' + fmt(d[3]) + '</b>.</div><div class="yd-tiles"><button class="yd-tile" data-y="1"><span>Close: he may be right</span></button><button class="yd-tile" data-y="0"><span>Far off: he is wrong</span></button></div>';
  S.speak('Your estimate is ' + est + '. Dov says ' + d[3] + '. Is he close?'); armed = true;
  pn.querySelectorAll('.yd-tile').forEach(b => b.onclick = () => { if (!armed) return; const ok = (b.dataset.y === '1') === close; it.checked2 = true;
    if (!ok) it.badCheck = 'Dov says ' + fmt(d[3]) + '. Your estimate is ' + fmt(est) + '. ' + fmt(d[3]) + (close ? ' is close, so he may be right.' : ' is far off, so he is wrong.');
    if (ok) return send(val, b); armed = false; it.sent = val; it.right = String(est); R.answers2 && R.answers2.length < 40 && R.answers2.push({ lv: it.lv, d: it.d, g: String(val), ok: false, ms: 0, h: 0 }); b.classList.add('no'); miss(it, b); }); }
function proofLane(it) { const op = it.op, d = it.d;
  if (it.pick) return it.pick.map(String).indexOf(String(it.right));   /* part 2: the crane takes the wagon he sent */
  if (op === 'has') return [d[2], d[3], d[4]].map(String).indexOf(it.right);
  if (op === 'cmp') return d[0] >= d[1] ? 0 : 1;
  if (op === 'order') return d.indexOf(Math.max.apply(null, d));
  return 0; }
function right(it, el) {
  const op = it.op;
  const helped = it.helped && !it.again && !R.race;   /* REV-FLAG-BUILD MUST 2: an order he answered after How to do it is not 'right the first time' (no pass, stars or unlock from it); a fresh order of the same job takes its place, on his own */
  if (!it.again && !helped) { R.right++; R.answers.push(1); } preRight(it);
  if (helped) { R.answers.push(0); if ((R.swaps || 0) < 8) { R.swaps = (R.swaps || 0) + 1; const n = B.level(it.lv).count, taken = new Set(R.q.map(x => x.lv + ':' + x.i)); let j = it.i; for (let t = 0; t < 40 && (j === it.i || taken.has(it.lv + ':' + j)); t++) j = Math.floor(Math.random() * n); R.q.splice(Math.min(R.q.length, R.k + 2), 0, { lv: it.lv, i: j, own: true }); } }
  if (R.race && FK[R.race]) W.finaleStep(FK[R.race], R.right / BOSS[R.race].pass);   /* the prize comes closer with each right order (M3 review 4, suspense) */
  R.streak++; R.best = Math.max(R.best, R.streak); P.loads++;
  if (op === 'place' || op === 'join' || op === 'jump') W.setLoad(0, Number(it.right)); if (op === 'part') W.setLoad(0, Number(it.d[0])); if (op === 'jump') W.relabel(0, String(it.right)); if (op === 'big') W.relabel(0, fmt(it.right), true); if (op === 'hop') { W.setLoad(0, Number(it.d[1])); W.relabel(0, String(it.d[1])); tradeSay('That was ' + it.right + '!'); } if (op === 'cmp') tradeSay(it.d[0] + ' ' + it.right + ' ' + it.d[1], H.missSay(it, it.right), true);   /* YARD-3A: the sign of her Lesson 16, after every right tap */   /* the proof: the load of his slip */
  S.right(spot(proofLane(it))); W.cheer(); if (W.burst) W.burst(R.streak); if (R.streak > 1) setTimeout(() => SFX.streak(R.streak), 180); MUSIC.level(R.streak);   /* a streak chime that climbs with each one in a row (GREAT-GAMES 5) */ setTimeout(hud, 460);
  const lane = proofLane(it), run = R; SFX.creak();
  const fill = it.lv === 'U1' ? W.crateFill(Number(it.right) * (it.d[0] === 2 ? it.d[1] * it.d[2] : 1), 300) : 0;   /* the crate fills, layer by layer, before the crane takes the load */
  const fast = !it.again && !it.helped && it.t0 && performance.now() - it.t0 < FAST_MS && !R.race;   /* ZOOM (HoS 2026-12-18): he knew it, the crane flies; no money for speed (the server pays only for right) */
  W.zoom(!!fast); if (fast) later(() => { if (R === run) W.trick(); }, 300);
  if (!R.race && !it.again && HAUL_ON() && !QUARRY_CH(it.lv)) { (R.hq = R.hq || []).push({ first: !it.helped, fast: !!fast }); if (R.right % 3 === 0) R.haulDue = true; }   /* THE HAUL: every third order he drives the load out himself */
  const boom = R.streak === 3 || R.streak === 6 || R.streak === 10 || (R.streak > 10 && R.streak % 5 === 0); quietPop = boom;   /* REV-G-YARD: a milestone is the fireworks plus one line (the praise); no streak name, no trick name on top */
  const nm = STREAK[R.streak]; if (nm && !boom) later(() => trickPop(nm, true), 700);
  /* GREAT-GAMES 5 (GDIR): an ordinary stone does not stop him: the crane takes the load and the next wagon rolls in while it swings; the camera goes to the gate only for the big stones (gold, a new house, halfway, the Gate Raising) */
  const gold = it.rush && performance.now() - it.t0 < RUSH_MS, nS = W.stones() + 1, last = !R.race && W.missionNow && W.missionNow() && nS === 20, big = R.race || gold || last || nS % 4 === 0 || nS === 10;
  const lay = () => { W.lay(gold, R.race === 'c1' && R.right >= RACE_PASS); if (last && W.finish()) { W.cheer(); if (W.party) W.party(); SFX.stone(true); const m = W.missionNow(); later(() => { if (m === 'bridge' || m === 'bridge2') SFX.water(); else if (m === 'tower') SFX.horn(); else SFX.jingle('game-sfx-sparkle'); }, 700); }   /* the project is finished: roof, gold top or road; cheer and fireworks */ SFX.stone(big); if (R.race === 'c1') W.dusk(0.35 + 0.65 * Math.min(1, R.right / RACE_PASS)); W.kick(big ? 0.45 : 0.25); };
  if (!big && !R.race && (R.shown || 0) < 3) { R.shown = (R.shown || 0) + 1;   /* REV-FLAG-BUILD MUST 1: his first loads of a run, he watches the crane carry HIS pieces up and across and set them in the build; the next wagon waits */
    later(() => { if (R !== run) return; $('#card').style.visibility = $('#panel').style.visibility = 'hidden'; W.shot('wide');
      W.liftTo(lane, () => { if (R !== run) return; lay(); W.quarterTo(Math.floor(W.stones() / 4)); later(() => { if (R !== run) return; W.shot('wagon'); later(() => { if (R === run) next(); }, 700); }, 700); }); }, 250 + fill); save(); return; }
  if (!big) { later(() => { if (R !== run) return; $('#card').style.visibility = $('#panel').style.visibility = 'hidden';
      W.liftTo(lane, () => { if (R !== run) return; lay(); W.quarterTo(Math.floor(W.stones() / 4)); }, () => later(() => { if (R === run) next(); }, fast ? 40 : 120)); }, (fast ? 120 : 250) + fill); save(); return; }
  later(() => { if (R !== run) return; $('#card').style.visibility = $('#panel').style.visibility = 'hidden'; W.shot('gate'); W.liftTo(lane, () => { if (R !== run) return; lay();
      let hold = R.race ? 1500 : 650; /* YARD-GDIR-5: hold on each new arch stone for a beat */ if (!R.race) { const n = W.stones(); W.quarterTo(Math.floor(n / 4)); if (gold || n % 4 === 0 || n === 10) hold = 2400; if (last) { hold = 3600; S.speak(MISSION[W.missionNow()].done); } else if (gold) S.speak('Just in time! A gold stone!'); else if (n === 10) S.speak('Halfway! Look, the new houses are going up.'); else if (n % 4 === 0) S.speak('A new house is up!'); } later(() => { if (R !== run) return; W.shot('wagon'); later(() => { if (R === run) next(); }, 1100); }, hold); }); }, 500 + fill);
  save();
}
/* ZOOM AND TRICKS (HoS 2026-12-18): a right first try within FAST_MS of the order coming up (and without How to do it) zooms the crane and earns a trick;
   its name pops by him; a streak name at 3, 6, 10 and 15 in a row (words rotate, never "Grade"); the foreman waves at a big trick */
const FAST_MS = 6000, STREAK = { 3: '3 in a row!', 6: 'On fire!', 10: 'Unstoppable!', 15: 'Master builder!' };
let quietPop = false;
function trickPop(name, streak) { const d = document.createElement('div'); d.className = 'yd-trick' + (streak ? ' yd-streakpop' : ''); d.textContent = name; document.body.appendChild(d); if (!streak) SFX.chisel(); later(() => d.remove(), 1100); }
function miss(it, el) {
  W.zoom(false);
  const op = it.op, a = it.right;
  if (!it.again) { R.answers.push(0); P.miss[it.lv] = (P.miss[it.lv] || 0) + 1; }
  R.streak = 0; MUSIC.level(0); S.wrong(el); W.oops();
  if (!it.again && !R.race && W.stones() > R.base) { W.unlay(); if (S.filled > 0) { S.filled--; S.fresh = false; } }   /* RULES 20 (HoS 2026-12-18): a miss costs the last stone he laid this run; the order comes back and he earns it again. Never a stone from an earlier day. The Gate Raising keeps its arch: there one miss already costs the keystone (9 of 10). */
  later(hud, 160);
  if (!it.again) { const n = B.level(it.lv).count, taken = new Set(R.q.map(x => x.lv + ':' + x.i).concat(R.again.map(x => x.it.lv + ':' + x.it.i))); let j = it.i; for (let t = 0; t < 40 && (j === it.i || taken.has(it.lv + ':' + j)); t++) j = Math.floor(Math.random() * n);   /* never an order already in this run */   /* at most two more: the same order soon, then a new order of the same job */
    R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i) }, { at: R.k + 7, it: B.item(it.lv, j), like: true }); }   /* REV-G-YARD-5 SHOULD: the sibling is a new order, labelled 'One more like it' */
  let loadLine = '';
  /* his own load, the wrong places lit */
  if (it.pick) { const r = it.pick.map(String), k = r.indexOf(String(it.sent)), rk = r.indexOf(String(a)); r.forEach((x, j) => W.relabel(j, fmt(x), j === k ? 'wrong' : j === rk ? true : undefined)); if (k >= 0) W.rock(k); W.shot('wide');   /* part 2: every wagon shows its number now; his crossed out, the right one lit */
    const md = dig(Number(it.sent)), rd = dig(Number(a)), nm = ['slab', 'beam', 'block'], need = [0, 1, 2].filter(p => md[p] !== rd[p]).map(p => rd[p] + ' ' + nm[p] + (rd[p] === 1 ? '' : 's')); loadLine = (k >= 0 ? 'Wagon ' + (k + 1) + ' has ' : 'That is ') + fmt(it.sent) + '. ' + fmt(a) + ' has ' + need.join(', ') + '.'; }
  else if (op === 'build' || op === 'est' || op === 'near' || op === 'sum' || op === 'place' || op === 'join' || op === 'jump' || op === 'part' || op === 'hop') {
    const mine = op === 'hop' ? (inp.made || 0) : (Number(it.sent) || 0) + (op === 'part' ? inp.known || 0 : 0), want = op === 'part' || op === 'hop' ? Number(it.d[op === 'hop' ? 1 : 0]) : Number(a), md = dig(mine), rd = dig(want);
    /* RULES 15 (HoS 2026-12-16: "the mistake somehow should be visible"): his load stays; extra pieces tumble off the wagon, missing ones glow where they belong */
    if (it.lv === 'K3' && mine < want) { md[2] = mine; md[1] = 0; rd[1] = 0; rd[2] = want; }   /* make ten (YARD-K): short of the beam is blocks missing, never "1 beam missing, 7 blocks too many" */
    if (it.lv === 'U1') { W.crateFill(mine * (it.d[0] === 2 ? it.d[1] * it.d[2] : 1), 380); W.shot('crate'); }   /* U1: his number fills the crate; short leaves glowing places, too many spill off the top */
    else if (it.lv === 'U4') { W.relabel(0, String(mine), 'wrong'); W.shot('miss'); }   /* U4: his number crossed out on the wagon's sign; the line says how to read the plot */
    else if (mine < 10000 && want < 10000) { W.setLoad(0, mine, null, undefined, it.lv === 'K3' && mine < want ? rd : want); W.shot('miss');
      md[3] = Math.floor(mine / 1000); rd[3] = Math.floor(want / 1000);   /* The Quarry: the cubes first */
      const nm = ['slab', 'beam', 'block', 'cube'], bits = [3, 0, 1, 2].filter(p => md[p] !== rd[p]).map(p => { const k = Math.abs(md[p] - rd[p]); return k + ' ' + nm[p] + (k > 1 ? 's' : '') + (md[p] > rd[p] ? ' too many' : ' missing'); });
      if (bits.length) loadLine = bits.join(', ') + '.'; loadLine = loadLine && loadLine.charAt(0).toUpperCase() + loadLine.slice(1); }
    if (op === 'jump' && mine < 10000) W.relabel(0, fmt(mine), 'wrong');   /* the sign shows HIS number crossed out, never the start number (YARD-PV-J2, MISTAKES 120) */
    if (op === 'jump' && want < 1000) { const x = it.d[0], y = Math.abs(it.d[1]), o1 = x % 10, t1 = Math.floor(x / 10) % 10, o2 = y % 10, t2 = Math.floor(y / 10) % 10;   /* YARD-3A: name the trade he skipped, not only the pieces */
      let step = '';
      if (it.d[1] < 0) { const bo = o1 < o2, bt = t1 - (bo ? 1 : 0) < t2; step = bt && bo ? 'Break a slab, then a beam' : bt ? 'Break a slab into 10 beams first' : bo ? 'Break a beam into 10 blocks first' : ''; }
      else { const co = o1 + o2 >= 10, ct = t1 + t2 + (co ? 1 : 0) >= 10; step = co && ct ? 'Trade blocks for a beam, beams for a slab' : co ? 'Trade 10 blocks for a beam' : ct ? 'Trade 10 beams for a slab' : ''; }
      /* REV-G-YARD-5B SHOULD-2: name the trade only when his load is the skipped trade (off by 10, 100 or 110 the trade's way); any other miss keeps its pieces line */
      const off = mine - want, skipped = it.d[1] < 0 ? [10, 100, 110, 90].includes(off) : [-10, -100, -110, -90].includes(off);
      if (step && (skipped || !loadLine)) loadLine = step + ': ' + want + '.'; }   /* one short line, 10 words or fewer (YARD-PV-J2: the step and the equation together were 11); the order card keeps the sum */
    if (op === 'est' || op === 'near' || op === 'sum' || it.lv === 'D5') loadLine = H.missSay(it, a);   /* an estimate miss says the rounding: 48 is about 50. 31 is about 30. 50 + 30 = 80. */
  }
  /* RULES 15 for the wagon taps and the read-it kinds: the world shows it, the line stays one sentence */
  const d = it.d, place = (n, a, b) => { const x = dig(a), y = dig(b); for (let p = 0; p < 3; p++) if (x[p] !== y[p]) return p; return -1; };
  if (op === 'cmp') { const p = Math.floor(d[0] / 1000) !== Math.floor(d[1] / 1000) ? 3 : place(0, d[0] % 1000, d[1] % 1000);   /* the thousands (cubes) are mask 3 */ if (p >= 0) { W.markPlace(0, p); W.markPlace(1, p); } W.relabel(d[0] >= d[1] ? 0 : 1, String(d[0] >= d[1] ? d[0] : d[1]), true); if (it.sent !== '=') W.rock((it.sent === '>') !== !!it.badPlace ? 0 : 1);   /* a wrong place rocks the wagon he picked (its sign was sent flipped) */ loadLine = it.badPlace ? 'Look left to right. The ' + it.badPlace + ' decide.' : a === '=' ? 'They are the same: ' + fmt(d[0]) + '.' : d[0] + ' ' + a + ' ' + d[1] + ': ' + H.missSay(it, a); }
  if (op === 'has' && d[0] === 3) { const r = [d[2], d[3], d[4]].map(String), k = r.indexOf(String(it.sent)); r.forEach((x, j) => W.relabel(j, x, j === k ? 'wrong' : x === String(a) ? true : undefined)); if (k >= 0) W.rock(k); loadLine = H.missSay(it, a); }   /* K8: every wagon shows its count; his crossed out, the right one lit */
  else if (op === 'has') { [0, 1, 2].forEach(j => W.markPlace(j, d[0])); const r = [d[2], d[3], d[4]].map(String), k = r.indexOf(String(it.sent)); if (k >= 0) W.rock(k); W.relabel(r.indexOf(String(a)), String(a), true); loadLine = H.missSay(it, a); }
  if (op === 'order') { const ord = d.map((n, j) => j).sort((x, y) => d[x] - d[y]); W.reorder(ord); ord.forEach((j, k) => W.relabel(j, (k + 1) + ': ' + fmt(d[j]), true)); W.shot('wide'); loadLine = H.missSay(it, a); }
  if (op === 'which') { const s0 = String(d[0]); W.markPlace(0, 3 - s0.length + d[1]); loadLine = H.missSay(it, a); }
  if (op === 'div' || op === 'big') { W.rock(0); loadLine = H.missSay(it, a);
    if (op === 'big') { const mine = Number(it.sent), want = Number(a);   /* YARD-CS3-FIX2 (RULES 15): the mistake is seen in the world, not only read */
      if (mine >= 0 && mine < 10000 && want < 10000 && mine === Math.floor(mine) && want === Math.floor(want)) { W.setLoad(0, mine, null, undefined, want); W.shot('miss'); W.relabel(0, fmt(it.sent), 'wrong'); }   /* his load, extras tumble off, ghosts where pieces are missing */
      else W.relabel(0, fmt(it.sent), 'wrong'); } }   /* too big for blocks: his number stays crossed out on the wagon's sign; the right one is on the card */
  if (op === 'stretch') { const g = dig(d[0]), mine = String(it.sent || '').split(' + ').map(Number); W.markPlace(0, [0, 1, 2].filter(p => g[p] * [100, 10, 1][p] && mine.indexOf(g[p] * [100, 10, 1][p]) < 0)); W.rock(0); loadLine = H.missSay(it, a); }
  if (it.badCheck) loadLine = it.badCheck;   /* R4: the estimate was right; the close-or-far call was not */
  const board = boardMiss(it, a); if (board && !loadLine) loadLine = H.missSay(it, a);
  if (board && loadLine.indexOf('\n') >= 0) { const ls = loadLine.split('\n'), row = inp.rows ? [0, 1, 2].find(k => document.querySelector('[id^="nr-' + k + '-"].yd-cbad')) : undefined; loadLine = ls[row != null ? row : ls.length - 1]; }   /* one line: the board shows the rest (fresh review c) */   /* M3 review 2: a board level keeps its board on screen, his wrong digits lit; the card is one short line */
  const h = H.howTo(it), w = $('#why'); w.hidden = false; if (!board) $('#panel').style.visibility = 'hidden';
  const said = (op === 'build' || op === 'est' || op === 'near' || op === 'sum' || op === 'place' || op === 'join' || op === 'jump') && it.sent ? 'You sent ' + it.sent + '. ' : op === 'hop' && inp.made != null ? 'You made ' + inp.made + '. ' : (op === 'stretch' || op === 'div') && it.sent ? 'You wrote ' + it.sent + '. ' : op === 'big' && it.sent ? 'You wrote ' + fmt(it.sent) + '. ' : '';
  loadLine = loadLine && commas(loadLine);
  if (loadLine) {   /* the wagon shows it: one short line, then on (the steps stay behind How to do it) */
    w.classList.add('yd-short'); w.innerHTML = '<div class="yd-missline"><h3>' + (loadLine.indexOf('\n') >= 0 ? loadLine.split('\n').map(l => '<span class="yd-step">' + esc(l) + '</span>').join('') : esc(loadLine)) + '</h3>' + go('Got it', 'gotit') + '</div>';
    S.speak((preOn(it) && it.sent ? 'You have ' + it.sent + '. The order is ' + a + '. ' : '') + loadLine);
  } else {
    w.classList.remove('yd-short');
    w.innerHTML = '<div class="yd-whyrow"><div class="yd-whytext"><div class="yd-whypic">' + H.why(it, a) + '</div><h3>' + commas(esc(said) + esc(H.missSay(it, a))) + '</h3></div></div>' + go('Got it', 'gotit');
    S.speak(said + H.missSay(it, a));
  }
  /* TEACH, PRACTICE, DEEPEN (HoS 2026-12-20): the same mistake twice in a run sends him back to the teaching. Until the shared send-back to the lesson lands (F4), the level's own teaching card opens before he goes on */
  /* the same KIND of mistake (his miss line with its numbers taken out, e.g. '# beams missing'), every time it comes again (fresh review: not any two misses, not only once) */
  const kind = it.lv + '|' + (it.badPlace || '') + '|' + String(loadLine || H.missSay(it, a)).replace(/\d[\d,]*/g, '#');
  R.mk = R.mk || {}; const twice = (R.mk[kind] = (R.mk[kind] || 0) + 1) >= 2;
  const run = R; let gone = false; const on = () => { if (gone || R !== run) return; gone = true; if (twice && preOn(it)) { R.preStep = 'demo'; R.mk[kind] = 0; afterMiss = null; return next(); }   /* K1-YARD: the same mistake twice: Watch me again, then Together, then a new order */
    if (twice) { afterMiss = () => { afterMiss = null; next(); }; return howTo(it, true); } afterMiss = null; next(); };
  $('#gotit').onclick = on; afterMiss = on;   /* How to do it over a miss must still move him on (MISTAKES 20) */
  save();
}
/* M3 review 2 (GREAT-GAMES mistakes): on a work board the miss is seen ON the board. The keypad goes, the board stays, and each digit he wrote that is not right is lit red */
/* every number of 4 or more digits in the text (never inside a tag) gets its commas */
function commas(h) { return String(h).replace(/(^|>)([^<]*)/g, (m, a, t) => a + t.replace(/(^|[^\d.,])(\d{4,})(?![\d.])/g, (x, p, n) => p + fmt(n))); }
function boardMiss(it, a) { const pn = $('#panel'), d = it.d, bad = id => { const e = $('#' + id); if (e) e.classList.add('yd-cbad'); };
  if (!(inp.cols || inp.ld || inp.rows || inp.xs || inp.g1 || it.lv === 'Z1' || it.lv === 'U4')) return false;   /* U4: the line plot stays up on a miss (review 5) */
  pn.classList.add('yd-pmiss');
  if (inp.cols) { const r = String(a).split('').reverse(); inp.cols.typed.forEach((x, i) => { if (String(x) !== (r[i] || '0')) bad('cc-s-' + i); }); }
  if (inp.ld) { const L = inp.ld, rq = String(Math.floor(d[0] / d[1])).padStart(L.A.length - L.s0, '0'); L.q.forEach((x, k) => { if (String(x) !== rq[k]) bad('ldq-' + (L.s0 + k)); });
    const r = $('.yd-ldr b'); if (r && ldWork(L).left !== d[0] % d[1]) r.classList.add('yd-ldbad'); }
  if (inp.rows) { const x = Number(d[0]), y = String(d[1]), want = [x * Number(y.slice(-1)), x * Number(y.slice(0, -1) || 0) * 10, x * Number(y)].map(v => String(v).split('').reverse());
    inp.rows.r.forEach((r, k) => r.forEach((v, i) => { if (String(v) !== (want[k][i] || '0')) bad('nr-' + k + '-' + i); })); }
  if (inp.g1) pn.querySelectorAll('.yd-gn').forEach(b => { if (+b.dataset.v === inp.g1.pick) b.classList.add('yd-cbad'); else if (String(b.dataset.v) === String(a)) b.classList.add('yd-gok'); });
  return true; }
function partHow(it) {   /* How to do it for part 2 and part 3 (fix review SHOULD 1): the steps of THIS job, with this order's numbers */
  if (!(it.pick || it.fix != null)) return null;
  const r = Number(B.judge(it.lv, it.i, '__').right), n = r <= 10 ? (r % 9) + 1 + (r % 9 + 1 === r ? 1 : 0) : r % 100 >= 50 ? r - 41 : r + 41, g = dig(n),   /* an example with other numbers, never this order's answer */ nm = ['slab', 'beam', 'block'], parts = [0, 1, 2].filter(p => g[p] || (n <= 10 && p === 2)).map(p => g[p] + ' ' + nm[p] + (g[p] === 1 ? '' : 's')).join(', ');
  return it.pick ? { steps: ['For example, ' + fmt(n) + ' is ' + parts + '.', 'Count each wagon: slabs, then beams, then blocks.', 'Send the wagon that matches.'] }
    : { steps: ['For example, ' + fmt(n) + ' is ' + parts + '.', 'Count what the crew put on.', 'Put on what is missing. Take off what is extra.'] }; }
function howTo(it, again) {
  const h = (!again && partHow(it)) || H.howTo(it), w = $('#why'); w.hidden = false; $('#panel').style.visibility = 'hidden';
  w.classList.remove('yd-short'); w.innerHTML = '<h3>' + (again ? 'Let us learn it again.' : 'How to do it') + '</h3>' + (again ? '<div class="yd-whypic">' + H.why(it, it.right) + '</div>' : '') + '<ol>' + h.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' + (again ? '<p class="yd-ex">' + commas(esc(H.missSay(it, it.right))) + '</p>' : h.example ? '<p class="yd-ex">' + esc(h.example) + '</p>' : '') + (again || !R || R.race ? '' : '<p class="yd-res2">Then one like it comes, for you to do on your own.</p>') + go('Got it', 'gotit');
  S.speak((again ? 'Let us learn it again. ' : '') + h.steps.join(' ')); $('#gotit').onclick = () => { w.hidden = true; $('#panel').style.visibility = ''; if (afterMiss) afterMiss(); };
}
function spot(i) { const d = document.createElement('div'), sp = W.screenOf(Math.max(0, i)) || { x: innerWidth / 2, y: innerHeight / 2 }; d.style.cssText = 'position:fixed;width:2px;height:2px;left:' + sp.x + 'px;top:' + sp.y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); return d; }

/* ---------- 4. the end of a run ---------- */
let FROM = false;   /* true: opened by a lesson (games/half.js); 'on' after the bridge line */
function backToLesson() { try { S.speak(''); if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {} window.parent.postMessage('half-done', location.origin); }
function finish() {
  const r0 = R; if (r0 && r0.srv && window.TLS && !r0.settled) {   /* the server pays the run; the card shows what it paid */
    r0.settled = true; R = null; cur = null; armed = false;
    let done = false; const go2 = res => { if (done) return; done = true; if (res && typeof res.cents === 'number') { S.cents = res.cents; } else S.rates.preview = true; R = r0; finish(); };
    TLS.gameSave('yard', r0.srv, { mode: r0.race ? 'boss' : 'play', lv: r0.race ? r0.race : r0.lv, answers: r0.answers2, score: r0.right }).then(go2); setTimeout(() => go2(null), 6000); return;
  }
  const r = R; R = null; cur = null; armed = false;
  const n = r.race ? BOSS[r.race].n : RUN, ok = r.race ? Math.min(r.right, n) : r.right; let html, say, win;
  MUSIC.stop();
  if (r.race) {
    const BS = BOSS[r.race]; win = ok >= BS.pass; if (win) { if (r.race === 'c1') P.race = true; else (P.boss = P.boss || {})[r.race] = true; } if (win) SFX.jingle('game-jingle-summit');
    if (r.race === 'c1') {
      html = '<h2>' + (win ? 'The gate is raised!' : 'Almost raised!') + '</h2>' + S.finish(win ? 3 : ok >= 7 ? 2 : 1) + '<p class="yd-res">' + ok + ' of ' + n + ' right' + (win ? '. The family is home for Pesach!' : '. You need ' + RACE_PASS + '. Try again.') + '</p>';
      say = win ? 'The gate is raised! The family is home for Pesach.' : 'Almost! Try the gate raising again.';
    } else {
      const FP = { c00: ['game-e5-little-cart', 'The little red cart full of toy blocks'], c0: ['game-e5-mule', 'The mule ready to pull the cart'], c2: ['game-e5-gate-arch', 'The stone gate with its great stones'] }[r.race];   /* M3: the finale's own picture (GAME-E5-4) */
      html = (win && FP ? '<img class="yd-endpic" src="/pics/' + FP[0] + '.webp" alt="' + FP[1] + '">' : '') + '<h2>' + (win ? BS.win : BS.lose) + '</h2>' + S.finish(win ? (ok === n ? 3 : 2) : 1) + '<p class="yd-res">' + Math.min(ok, n) + ' of ' + n + ' right' + (win ? '.' : '. You need ' + BS.pass + '. Try again.') + '</p>';
      say = win ? BS.winSay : BS.lose + ' Try again.'; }
  } else {
    const stars = ok >= 19 ? 3 : ok >= PASS ? 2 : 1, pass = ok >= PASS, old = P.lv[r.lv] || {};
    const before = GEAR.filter(g => has(g.id)).map(g => g.id);
    const rec = r.best >= 5 && r.best > (old.rec || 0) && (old.rec || 0) > 0;   /* a record to beat (G-YARD, as in the Switch Yard): his own best in a row on this site, from 5; never money */
    P.lv[r.lv] = { pass: old.pass || pass, best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, stars), rec: Math.max(old.rec || 0, r.best) };
    if (rec && W.party) later(() => W.party(), 900);
    if (pass && P.miss[r.lv]) P.miss[r.lv] = Math.max(0, P.miss[r.lv] - 2);
    if (pass && !r.race) { const b = P.built = P.built || {}, m = missionOf(r.lv); b[m] = (b[m] || 0) + 1; }   /* his finished builds, all year */
    const got = GEAR.filter(g => has(g.id) && before.indexOf(g.id) < 0);
    win = pass; if (pass) SFX.jingle('game-jingle-summit');
    html = '<h2>' + (pass ? 'Site built!' : 'Good work!') + '</h2>' + S.finish(stars) +
      '<p class="yd-res">' + ok + ' of ' + n + ' loads right the first time' + (rec ? '' : r.best >= 5 ? ' · best: ' + r.best + ' in a row' : '') + '.</p>' + (rec ? '<p class="yd-rec">New record! ' + r.best + ' in a row!</p>' : (old.rec || 0) >= 5 && r.best < old.rec ? '<p class="yd-res2">Your record: ' + old.rec + ' in a row.</p>' : '') +
      '<p class="yd-res2">' + (pass ? esc(jobOf(r.lv).replace(/^./, c => c.toUpperCase())) + ' is built.' : 'Get ' + PASS + ' of ' + n + ' to build ' + esc(jobOf(r.lv)) + '. Try again!') + '</p>' +
      (pass && !r.race ? (() => { const b = P.built || {}; const say = (k, one, many) => b[k] ? b[k] + ' ' + (b[k] === 1 ? one : many) : ''; return '<p class="yd-res2 yd-built">Your builds: ' + [say('wall', 'wall', 'walls'), say('tower', 'tower', 'towers'), say('bridge', 'bridge', 'bridges'), say('bridge2', 'big bridge', 'big bridges')].filter(Boolean).join(' · ') + '</p>'; })() : '') +
      got.map(g => '<div class="yd-newgear"><small>New for your yard</small><b>' + esc(g.name) + '</b><span>' + esc(g.what) + '</span></div>').join('');
    say = (rec ? 'New record! ' + r.best + ' in a row! ' : '') + (pass ? 'Site built! ' + got.map(g => 'New for your yard: ' + g.name + '.').join(' ') : 'Good work! Get ' + PASS + ' right to build it. Try again!');
  }
  save(); W.upgrades(gear());
  /* the payoff is shown, not told (GDIR): the keystone is in, the camera pulls back, the family walks in through the new gate; then the card */
  if (r.race === 'c1' && win) { let shown = false; const show = () => { if (shown) return; shown = true; endCard(r, html, say, win); };
    ui.innerHTML = '<div class="yd-walk"><button class="yd-plain" id="skip">Skip</button></div>'; $('#skip').onclick = show;
    W.clearWagons(); if (W.cab) W.cab.off(); W.shot('arch'); W.walkIn(); W.cheer(); if (W.party) W.party(); S.speak('The keystone is in! Here comes the family.'); later(show, 6500); return; }
  if (r.race && r.race !== 'c1' && win) { let shown = false; const show = () => { if (shown) return; shown = true; endCard(r, html, say, win); };   /* M3 review 3 (story): the payoff happens in the yard before the card */
    ui.innerHTML = '<div class="yd-walk"><button class="yd-plain" id="skip">Skip</button></div>'; $('#skip').onclick = show;
    W.clearWagons(); if (W.cab) W.cab.off(); W.shot('gate'); W.payoff(FK[r.race]); W.cheer(); if (W.party) W.party();
    S.speak(r.race === 'c00' ? 'The little cart is full! Off it goes.' : r.race === 'c0' ? 'The mule is ready! Off to work.' : 'The cornerstone is set!'); later(show, 5200); return; }
  if (!r.race && win && W.missionNow && W.missionNow()) { let shown = false; const show = () => { if (shown) return; shown = true; endCard(r, html, say, win); };   /* the project stands finished before the card: the crew sets any stone still missing */
    const was = W.full(); ui.innerHTML = '<div class="yd-walk"><button class="yd-plain" id="skip">Skip</button></div>'; $('#skip').onclick = show;
    W.clearWagons(); if (W.cab) W.cab.off(); W.shot('gate'); if (!was) { W.gateTo(20); W.finish(); S.speak(MISSION[W.missionNow()].done); SFX.stone(true); } const walk = W.recross && W.recross(); if (walk) { SFX.step(); S.speak(MISSION[W.missionNow()].done); } W.cheer(); later(show, walk ? 5000 : was ? 2600 : 4200); return; }
  endCard(r, html, say, win);
}
function endCard(r, html, say, win) {
  W.shot('gate');
  if (FROM) {   /* from a lesson: the gold button takes him back to it; he may play on first */
    ui.innerHTML = '<div class="yd-end"><div class="yd-endcard">' + html + '<div class="yd-endbtns">' + go('Back to the lesson') + '<button class="yd-plain" id="toplan">' + (win ? 'Play on' : 'Try again') + '</button></div></div></div>';
    S.speak(say);
    $('#go').onclick = backToLesson;
    $('#toplan').onclick = () => { if (!win) return r.race ? start(null, r.race) : start(r.lv); const nx = B.levels.find(l => l.skill === B.level(r.lv).skill && !(P.lv[l.id] || {}).pass); start((nx || nextLevel()).id); };
    return;
  }
  ui.innerHTML = '<div class="yd-end"><div class="yd-endcard">' + html + '<div class="yd-endbtns">' + go(win ? 'Next' : 'Try again') + '<button class="yd-plain" id="toplan">The plan</button></div></div></div>';
  S.speak(say);
  $('#go').onclick = () => { if (!win) return r.race ? start(null, r.race) : start(r.lv); return bossDue() ? plan() : start(nextLevel().id); };
  $('#toplan').onclick = plan;
}

/* ---------- input: tap a wagon (has, order), keys ---------- */
$('#world').addEventListener('pointerdown', e => {
  if (W && W.findAt(e.clientX, e.clientY)) { const tools = ['hammer', 'saw', 'chisel', 'mallet', 'rope']; P.finds = (P.finds || 0) + 1; SFX.jingle('game-sfx-crystal'); tradeSay('You found the lost ' + tools[(P.finds - 1) % tools.length] + '!'); save(); return; }
  if (!armed || !cur) return; const i = W.wagonAt(e.clientX, e.clientY); if (i < 0) return;
  if (cur.pick) { if (cur.ready) send(String(cur.pick[i]), null); }
  else if (cur.op === 'has') send(String(cur.d[2 + i]), null);
  else if (cur.op === 'cmp') cmpTap(i);
  else if (cur.op === 'order') orderTap(i);
});
addEventListener('keydown', e => {
  if (!armed || !inp) return;
  if (/^[0-9]$/.test(e.key) && $('.yd-pad')) { key(e.key); e.preventDefault(); }
  else if (e.key === 'Backspace' && $('.yd-pad')) { key('⌫'); e.preventDefault(); }
  else if (/^[1-4]$/.test(e.key) && (cur.pick || cur.op === 'has' || cur.op === 'order' || cur.op === 'cmp') && +e.key <= W.count()) { const i = +e.key - 1;
    if (cur.pick) { if (cur.ready) send(String(cur.pick[i]), null); } else if (cur.op === 'has') send(String(cur.d[2 + i]), null); else if (cur.op === 'order') orderTap(i); else cmpTap(i); }
  else if (CABS.on && /^(ArrowLeft|ArrowRight|ArrowUp|ArrowDown|a|d|w|s|A|D|W|S)$/.test(e.key)) { CKEY[e.key.length > 1 ? e.key : e.key.toLowerCase()] = 1; cabKeys(); cabTouch(); e.preventDefault(); }   /* THE CRANE CAB: arrows (and WASD) drive it */
  else if (CABS.on && e.key === ' ') { e.preventDefault(); const now = performance.now(); if (e.repeat && now - CABS.rep < 230) return; CABS.rep = now; cabTouch();
    if (e.repeat) { const ov = W.cab.over(), h = CABS.held; if (ov && ov !== 'wagon' && (!h.n || h.from === 'stack')) cabGet(NK[ov]); else if (ov === 'wagon' && (!h.n || h.from === 'wagon')) cabLift(h.n ? h.k : null); } else cabAct(true); }   /* hold Space: keep grabbing (or lifting) */
  else if (CABS.on && (e.key === 'Backspace' || e.key === 'z' || e.key === 'Z')) { cabUndo(); e.preventDefault(); }
  else if (e.key === 'Enter') { const s = $('#send'); if (s && !s.disabled) sendNow(); }
  else if ($('.yd-peg') && /^(ArrowLeft|ArrowRight|ArrowUp|ArrowDown|\+|-|=)$/.test(e.key)) {   /* keyboard and number pad (Meir 00:44): left and right pick the pieces, up and + put one on, down and - take one off */
    const pegs = [...document.querySelectorAll('.yd-peg')]; if (!pegs.length) return; let at = pegs.findIndex(g => g.classList.contains('yd-kon')); if (at < 0) at = pegs.length - 1;
    if (e.key === 'ArrowLeft') at = Math.max(0, at - 1); else if (e.key === 'ArrowRight') at = Math.min(pegs.length - 1, at + 1);
    else { const b = pegs[at].querySelector('.yd-pm[data-d="' + (/^(ArrowUp|\+|=)$/.test(e.key) ? '1' : '-1') + '"]'); if (b) b.click(); }
    pegs.forEach((g, i) => g.classList.toggle('yd-kon', i === at)); e.preventDefault(); }
});

const CKEY = {};
function cabKeys() { if (!W || !W.cab) return; const x = (CKEY.ArrowRight || CKEY.d ? 1 : 0) - (CKEY.ArrowLeft || CKEY.a ? 1 : 0), z = (CKEY.ArrowDown || CKEY.s ? 1 : 0) - (CKEY.ArrowUp || CKEY.w ? 1 : 0); W.cab.drive(x, z); later(cabSync, 50); }
addEventListener('keyup', e => { const k = e.key.length > 1 ? e.key : e.key.toLowerCase(); if (CKEY[k]) { delete CKEY[k]; cabKeys(); } });
addEventListener('blur', () => { Object.keys(CKEY).forEach(k => delete CKEY[k]); if (W && W.cab) W.cab.drive(0, 0); });
/* THE CRANE CAB by touch and mouse: drag in the yard and the crane follows; a tap on a stack grabs from it, a tap on the wagon drops there (or lifts the piece he tapped) */
const CDRAG = { id: null, x: 0, y: 0, moved: false };
$('#world').addEventListener('pointerdown', e => { if (!CABS.on || !armed || PZ.on) return; CDRAG.id = e.pointerId; CDRAG.x = e.clientX; CDRAG.y = e.clientY; CDRAG.moved = false; });
addEventListener('pointermove', e => { if (CDRAG.id !== e.pointerId || !CABS.on) return; if (!CDRAG.moved && Math.hypot(e.clientX - CDRAG.x, e.clientY - CDRAG.y) < 12) return; CDRAG.moved = true; cabTouch(); const g = W.cab.groundAt(e.clientX, e.clientY); if (g) W.cab.aim(g.x, g.z); });
addEventListener('pointerup', e => { if (CDRAG.id !== e.pointerId) return; CDRAG.id = null; if (!CABS.on || !armed) return; W.cab.drive(0, 0);
  if (CDRAG.moved) return cabSync(); const tg = W.cab.pickAt(e.clientX, e.clientY); if (!tg) return; cabTouch();
  if (tg !== 'wagon') return CABS.held.n && CABS.held.from === 'wagon' ? cabDrop(true) : cabGet(NK[tg]);
  if (CABS.held.n && CABS.held.from !== 'wagon') return cabDrop();
  if (CABS.held.n) return cabLift(CABS.held.k);   /* holding pieces he lifted off: a tap on the wagon lifts one more of them */
  const g = W.cab.groundAt(e.clientX, e.clientY); if (g) { W.cab.up(() => W.cab.goXZ(g.x, 0.6, () => { cabLift(null); })); } else cabLift(null); });
(async function () {
  ONLY = await launchRungs();
  W = await createYard($('#world')); W.onFall(() => SFX.fall()); W.onTrick((n, big) => { if (!quietPop) trickPop(n); if (big) W.talk(); });
  window.__yard = { W, B, state: () => ({ seq, R, cur: cur && { lv: cur.lv, i: cur.i, op: cur.op, d: cur.d, demo: !!cur.demo, together: !!cur.together, pick: cur.pick || null, fix: cur.fix == null ? null : cur.fix }, armed, P, stage: S.state() }), send, start, plan, title, sendNow, key, orderTap, cmpTap, inp: () => inp };
  const q = new URLSearchParams(location.search), rung = B.levels.filter(l => l.skill === q.get('skill'));   /* the handoff from a 2.0 lesson (games/half.js) */
  FROM = q.get('from') === 'lesson' && window.parent !== window;
  const own = (q.get('lv') || '').split(',').map(x => B.level(x.trim())).filter(Boolean);   /* a lesson names its own levels (half.js lv: 'A3' or 'A4,A2'): the first not yet passed */
  let want = own.find(l => !(P.lv[l.id] || {}).pass) || own[0] || rung.find(l => !(P.lv[l.id] || {}).pass) || rung[0];
  if (want && ONLY && !ONLY.has(want.skill)) ONLY.add(want.skill);   /* a link that names a level opens it (the review copy's other lessons); the plan, Next and the Gate Raising offer only the authorized rungs */   /* the first level of his rung he has not built yet */
  if (want) { P.seen = true; if (want.ch === 'c0') P.small = true; if (want.ch === 'c00') P.tiny = true; save(); start(want.id); } else title();
})();
