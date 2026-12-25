/* v2/app/games/river/game.js: THE RIVER RUN (2.0, seat G-WATER: docs/v2-all/MATH-FINISH-PROMPT.md section 3, plan in
   docs/v2-all/pieces/G-WATER-HANDOFF.md). An action game with a story; the practice and deepening of the fraction and decimal lessons.
   Story: the new Sefer Torah must reach the harbour shul. The spring flood washed every channel buoy away; Reb Shimon, the river
   keeper, roped the river with marker ropes marked like a number line. Yossi steers the river boat down, rope by rope: only the
   channel at the right place on the rope is deep. A wrong channel is shallow: the boat scrapes the sand and slows.
   THE MOVE IS THE MATH: the channel he steers through IS his answer (RIVERBANK.judge decides, never the screen). The look-alike
   channels sit where the lesson's own usual mistake lands. FOCUS-TRAINING: the second job is catching number crates between
   ropes; the pressure (river speed, how soon the rope comes) moves every 3 ropes toward about 8 of 10 right and starts only after
   4 of his first 5 are right; the skill never moves inside a run; "Calm water" turns the speed-up and the crates off.
   Money: only the lesson stage and the server (S.right / S.wrong; GameCore gameRight, gameStreak, gameBest). */
import { createWorld } from './world.js';

const B = window.RIVERBANK, HP = window.RIVERHELP, S = window.STAGE, K = window.GKIT, esc = HP.esc;
const $ = (q) => document.querySelector(q), ui = $('#ui');
const SP = (x) => S.speak(HP.spoken(x));
const DAY_RUNS = 5;   /* FOCUS-TRAINING 2.4: a short daily session, about 15 minutes (5 runs), that ends on its own */
const KEY = 'riverrun1', RUN = 12, PASS = 10, REVIEW = 3, FAST_MS = 4000, RAPIDS = 4;   /* RAPIDS: the last ropes of a run are white water (GREAT-GAMES 2: a rising stretch every run) */
const FROM = new URLSearchParams(location.search).get('from') === 'lesson';
let W = null, R = null, cur = null, armed = false;

/* ---------- what he keeps ---------- */
let P = load();
function load() { try { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, miss: {}, seen: false, calm: false, ropes: 0 }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
const GEAR = [   /* earned by marking a level; each one changes the run */
  { id: 'bell', lv: 'W1', name: 'The brass bell', what: 'It rings when you get 5 in a row.' },
  { id: 'oars', lv: 'W2', name: 'Long oars', what: 'Your boat gets to the rope faster.' },
  { id: 'flag', lv: 'W4', name: 'The keeper’s flag', what: 'You passed the whole Upper River.' }
];
const has = (g) => { const x = GEAR.find(x => x.id === g); return !!(x && P.lv[x.lv] && P.lv[x.lv].pass); };
const passed = (id) => !!(P.lv[id] && P.lv[id].pass);
const nextLevel = () => B.levels.find(l => !passed(l.id)) || B.levels[B.levels.length - 1];
const open = (l) => l.n === 0 || passed(B.levels[l.n - 1].id) || passed(l.id);

/* ---------- the people and places (all from art/: the harbour cast, PICTURES ONLY, RULES 17) ---------- */
/* the river paintings (orders GAME-RIVER-1 and -2): /pics/game-river-title.webp /pics/game-river-open-1.webp /pics/game-river-open-2.webp
   /pics/game-river-open-3.webp /pics/game-river-map.webp /pics/game-river-pay-c1.webp /pics/game-river-pay-c2.webp /pics/game-river-pay-c3.webp
   /pics/game-river-pay-c4.webp /pics/game-river-timber-yard.webp */
const PIC = { title: '/pics/game-river-title.webp', open1: '/pics/game-river-open-1.webp', flood: '/pics/game-river-open-2.webp', dock: '/pics/game-river-open-3.webp',
  map: '/pics/game-river-map.webp', yard: '/pics/game-river-timber-yard.webp',
  pay: { c1: '/pics/game-river-pay-c1.webp', c2: '/pics/game-river-pay-c2.webp', c3: '/pics/game-river-pay-c3.webp', c4: '/pics/game-river-pay-c4.webp' }, keeper: '/pics/game-harbour-keeper.webp',
  yossi: '/pics/game-harbour-pilot-front.webp', mendel: '/pics/game-harbour-docker.webp', men: '/pics/game-harbour-men-group.webp', boy: '/pics/game-harbour-boy-rope.webp' };
/* /sounds/sfx-splash-2.mp3 /sounds/sfx-splash-1.mp3 (the sudden rapids) */
const SOUND = { right: 'game-sfx-water', glide: 'game-sfx-glide', miss: 'game-sfx-soft-miss', bell: 'game-sfx-horn', page: 'game-sfx-page' };   /* /sounds/game-sfx-water.mp3 /sounds/game-sfx-glide.mp3 /sounds/game-sfx-horn.mp3 /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/game-sfx-sparkle.mp3 */
const MOOD = { W0: 'c1', W1: 'c1', W2: 'c2', W3: 'c3', W4: 'c4', W5: 'c5', W6: 'c6', W7: 'c7', W8: 'c8', W9: 'c9', W10: 'c10', W11: 'c11', W12: 'c12', W13: 'c13', W14: 'c14', W15: 'c15', W16: 'c16' };   /* chapter 2: bright noon, grey clouds, red evening */   /* review 1 (ingredient 7): each level its own stretch: morning pines, the golden bend, the misty narrows, the evening approach */
const LINE = {   /* Reb Shimon at the start of each level: what this stretch of river is */
  W0: 'The rope from 0 to 1 is cut in 10 tenths.',
  W1: 'One place on the rope can have two names.',
  W2: 'The river widens. The ropes run past 1 now.',
  W3: 'These ropes show tenths, hundredths and thousandths.',
  W4: 'Last stretch! Add the parts, then find the place.',
  W5: 'New job: carry wood for the new aron. Make the bottoms the same.',
  W6: 'Here we multiply. Tops times tops, bottoms times bottoms.',
  W7: 'Last stretch! Flip the number you divide by, then multiply.',
  W8: 'New job: bring oil for the shul lamps. Line up the points.',
  W9: 'Here we multiply decimals. Count the places after the point.',
  W10: 'Last stretch! Count the places. To divide, move both points.',
  W11: 'New job: bring new sefarim. Make each number out of 100.',
  W12: 'Last stretch! Divide the top by the bottom.',
  W13: 'New job: bring the old Sefer Torah home. Ropes go below zero.',
  W14: 'Times below zero. Find the sign first.',
  W15: 'Decimals below zero. Different signs: take away.',
  W16: 'Last stretch! The sign first, then times or divide.'
};
/* review 4 (ingredient 1): each level's payoff its own scene: far up the river, the bend, the keeper's rope, then the whole harbour (finale) */
const PAY = {   /* the river painting: a part of it for each level on the way, the chapter's own painting at its end (the people are in it) */
  W0: { bg: PIC.dock, focus: null, alt: 'The river boat at the dock, ready to go', who: [{ pic: PIC.keeper, alt: 'Reb Shimon cheering', side: 'right' }] },
  W1: { bg: PIC.title, focus: { x: 27, y: 75, zoom: 1.8 }, alt: 'The river boat on its way', who: [{ pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W2: { bg: PIC.title, focus: { x: 50, y: 57, zoom: 1.5 }, alt: 'The rope of floats across the wide river', who: [{ pic: PIC.keeper, alt: 'Reb Shimon cheering', side: 'right' }, { pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W3: { bg: PIC.title, focus: { x: 72, y: 28, zoom: 1.6 }, alt: 'The town and the shul in sight', who: [{ pic: PIC.boy, alt: 'A student pulling the rope', side: 'right' }, { pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W4: { bg: PIC.pay.c1, focus: null, alt: 'The men dance with the new Sefer Torah at the quay', who: [] },
  W5: { bg: PIC.yard, focus: null, alt: 'The timber yard by the river, the wood loaded', who: [{ pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W6: { bg: PIC.title, focus: { x: 35, y: 30, zoom: 1.5 }, alt: 'The green hills along the river', who: [{ pic: PIC.keeper, alt: 'Reb Shimon cheering', side: 'right' }, { pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W7: { bg: PIC.pay.c2, focus: null, alt: 'The men carry the wood in to build the aron', who: [] },
  W8: { bg: PIC.dock, focus: { x: 50, y: 60, zoom: 1.5 }, alt: 'The boat at the dock, loaded with oil', who: [{ pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W9: { bg: PIC.title, focus: { x: 53, y: 35, zoom: 1.8 }, alt: 'The lighthouse at the bend', who: [{ pic: PIC.boy, alt: 'A student pulling the rope', side: 'right' }, { pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W10: { bg: PIC.pay.c3, focus: null, alt: 'The shul windows lit with the new oil', who: [] },
  W11: { bg: PIC.title, focus: { x: 55, y: 50, zoom: 1.4 }, alt: 'The wide water near the town', who: [{ pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W12: { bg: PIC.pay.c4, focus: null, alt: 'The men put the new sefarim on the shelves', who: [] },
  W13: { bg: PIC.title, focus: { x: 53, y: 35, zoom: 1.8 }, alt: 'The lighthouse past the river mouth', who: [{ pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W14: { bg: PIC.title, focus: { x: 78, y: 30, zoom: 1.5 }, alt: 'The harbour town seen from the water', who: [{ pic: PIC.keeper, alt: 'Reb Shimon cheering', side: 'right' }, { pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W15: { bg: PIC.dock, focus: null, alt: 'The dock, almost home', who: [{ pic: PIC.boy, alt: 'A student pulling the rope', side: 'right' }, { pic: PIC.yossi, alt: 'Yossi waving', side: 'left' }] },
  W16: { bg: PIC.pay.c1, focus: null, alt: 'Home from the sea: the men dance at the quay', who: [] }
};
const STORY = {   /* the payoff line when a level is marked (12 words at most) */
  W0: 'You know tenths! The boat is ready to go.',
  W1: 'You passed the first ropes! The boat is on its way.',
  W2: 'Past the wide bend! The harbour is closer now.',
  W3: 'You passed the decimals! The shul is in sight.',
  W4: 'The Sefer Torah is home! The whole shul is dancing.',
  W5: 'You passed different bottoms! The wood is on its way.',
  W6: 'You passed multiply! The harbour is closer now.',
  W7: 'The wood is home! Now the shul can build the aron.',
  W8: 'You passed adding decimals! The oil is on its way.',
  W9: 'You passed multiply! The harbour is closer now.',
  W10: 'The oil is home! The shul lamps are lit.',
  W11: 'You passed percents! The sefarim are on their way.',
  W12: 'The sefarim are home! Next, out to the open sea.',
  W13: 'You passed below zero! The sea is calm.',
  W14: 'You passed times below zero! The harbour is close.',
  W15: 'You passed decimals below zero! Almost home.',
  W16: 'The old Sefer Torah is home from the sea! Everyone cheers.'
};

/* ---------- screens ---------- */
function go(label, id) { return '<button class="st-go" id="' + (id || 'go') + '">' + esc(label) + '</button>'; }
function title() {
  W.ride(false); K.music.stop();
  ui.innerHTML = '<div class="rv-title"><img class="rv-tpic" src="' + PIC.title + '" alt="The harbour town and its shul at the end of the river">' +
    '<h1>The River Run</h1><p class="rv-sub">Steer the boat to the right place on every rope.</p>' + go('Start') + '</div>';
  $('#go').onclick = () => { if (P.seen) return map(); P.seen = true; save(); story(map); };
}
function story(then) {
  K.opening({ title: 'The River Run', music: 'game-music-play', onDone: then, scenes: [
    { bg: PIC.open1, alt: 'The men of the shul wait on the steps', line: 'The harbour shul is waiting for its new Sefer Torah.', who: [] },
    { bg: PIC.flood, alt: 'The river after a big flood, a float torn loose', line: 'The big flood washed away every sign on the river.', who: [] },
    { bg: PIC.dock, alt: 'The river boat at the dock, a rope of floats across the river', line: 'Reb Shimon put number ropes across the river.', who: [{ pic: PIC.keeper, alt: 'Reb Shimon, the river keeper', side: 'left' }, { pic: PIC.yossi, alt: 'Yossi, the pilot', side: 'right' }] }
  ] });
}
function stars(n) { return '<span class="rv-stars">' + [1, 2, 3].map(i => '<b class="' + (i <= n ? 'on' : '') + '">★</b>').join('') + '</span>'; }
function map() {
  if (W.rival) W.rival(false); W.clear(); if (W.lockOff) W.lockOff(); if (W.hbOff) W.hbOff(); ['#lockpad', '#hbpad'].forEach(q => { const e = $(q); if (e) e.remove(); });
  W.ride(false); K.music.play('game-music-play'); W.goal(chOf(nextLevel().id).lv.filter(l => passed(l.id)).length / chOf(nextLevel().id).lv.length);
  const nx = nextLevel(), ch = chOf(nx.id);
  /* the way down the river: a stop per level, the boat at his place, the harbour shul at the end (the painted map, order GAME-RIVER-1 item 7, replaces this) */
  /* FOCUS-TRAINING 2.4 (review 3): the day's session ends on its own: after 5 rides the map offers no new ride (a student sent from a lesson still gets his level) */
  const rest = !FROM && P.day && P.day.d === new Date().toDateString() && P.day.runs >= DAY_RUNS;
  const here = ch.lv.indexOf(nx), path = '<div class="rv-path" aria-label="Your way down the river">' + ch.lv.map((l, i) => '<span class="rv-stop' + (passed(l.id) ? ' done' : '') + (l === nx ? ' here' : '') + '"><i></i><small>' + esc(l.short) + '</small></span>').join('<b class="rv-water"></b>') +
    '<b class="rv-water"></b><img class="rv-port" src="/pics/game-harbour-shul-front.webp" alt="The harbour shul at the end of the river"></div>';
  ui.innerHTML = '<img class="rv-mapbg" src="' + PIC.map + '" alt="The map of the river down to the harbour"><div class="rv-map"><div class="rv-mapcard"><h2>' + esc(ch.name) + '</h2>' + path + (P.cargo ? '<p class="rv-cargo">Crates for the shul: <b>' + P.cargo + '</b></p>' : '') + (P.hb && P.hb.wall ? '<p class="rv-cargo">Crates on the harbour wall: <b>' + P.hb.wall + '</b></p>' : '') + '<ol class="rv-levels">' +
    ch.lv.map(l => '<li class="' + (passed(l.id) ? 'done' : open(l) ? 'open' : 'shut') + (l.id === nx.id ? ' here' : '') + '"><button class="rv-lv" data-lv="' + l.id + '"' + (open(l) ? '' : ' disabled') + '>' +
      '<b>' + esc(l.name) + '</b><span>' + esc(l.short) + '</span>' + stars((P.lv[l.id] || {}).stars || 0) + '</button></li>').join('') + '</ol>' +
    '<div class="rv-mapgo">' + (rest ? '<p class="rv-rest">That is ' + DAY_RUNS + ' rides today. The river opens again tomorrow.</p>' : go('Ride: ' + nx.name)) + '<label class="rv-calm"><input type="checkbox" id="calm"' + (P.calm ? ' checked' : '') + '> Calm water</label></div>' +
    '<ul class="rv-gear">' + GEAR.map(g => '<li class="' + (has(g.id) ? 'on' : '') + '"><b>' + esc(g.name) + '</b><span>' + esc(has(g.id) ? g.what : 'Pass ' + B.level(g.lv).name + ' to earn it.') + '</span></li>').join('') + '</ul></div></div>';
  if (rest) { ui.querySelectorAll('.rv-lv').forEach(b => { b.disabled = true; }); return; }
  $('#go').onclick = () => start(nx.id);
  ui.querySelectorAll('.rv-lv').forEach(b => { b.onclick = () => start(b.dataset.lv); });
  $('#calm').onchange = (e) => { P.calm = e.target.checked; save(); };
}

/* ---------- the run ---------- */
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pickRun(id) {
  const L = B.level(id), ord = shuffle(L.items.map((_, i) => i)), prev = B.levels.slice(0, L.n), q = [];
  const nRev = prev.length ? REVIEW : 0;
  /* review 2: every run climbs: easy ropes first, the hardest last (a third of each, shuffled inside its step) */
  const tier = [1, 2, 3].map(h => ord.filter(i => (L.items[i].h || 1) === h)), pick = [];
  for (let k = 0; pick.length < RUN - nRev && k < ord.length * 3; k++) { const t = tier[k % 3]; if (t.length) pick.push(t.shift()); }
  for (let k = 0; pick.length < RUN - nRev; k++) pick.push(ord[k % ord.length]);
  pick.sort((x, y) => (L.items[x].h || 1) - (L.items[y].h || 1)).forEach(i => q.push({ lv: id, i }));
  for (let k = 0; k < nRev; k++) {   /* earlier levels come back, his misses weigh most */
    const w = prev.map(l => ({ l, w: 1 + (P.miss[l.id] || 0) * 3 })), tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, pick = w[0].l;
    for (const x of w) { r -= x.w; if (r <= 0) { pick = x.l; break; } }
    q.splice(2 + k * 4, 0, { lv: pick.id, i: Math.floor(Math.random() * pick.items.length), review: true });
  }
  return q.slice(0, RUN);
}
function start(id) {
  const L = B.level(id); K.hush();
  R = { lv: id, q: pickRun(id), k: 0, right: 0, asked: 0, again: [], streak: 0, best: 0, answers: [], slips: {}, pressure: 0, bumps: 0, dodges: 0, rocks: 0, flown: 0, c0: W.clock(), stg: 0, res: 0, resN: 0, st: {}, stars: [], bank: 0, fired: 0 };
  if (W.deck) W.deck(0); if (W.crew) W.crew(0);
  S.mount({ grower: { label: 'River', slots: RUN }, key: 'river' });
  if (W.dockOff) W.dockOff();
  W.cargo({ c1: 'torah', c2: 'wood', c3: 'oil', c4: 'books', c5: 'torah' }[chOf(id).id] || 'wood'); W.setMood(MOOD[id] || 'c1'); W.calm(P.calm); W.speed(speedNow()); W.ride(true);
  K.music.play('game-music-play'); K.music.level(0);
  ui.innerHTML = '<div class="rv-run"><div id="hud"></div><div class="rv-card" id="card"></div><div class="rv-why" id="why" hidden></div><div class="rv-hint" id="hint" hidden></div>' +
    '<button class="st-go rv-row" id="row" hidden aria-label="Row through the channel you are in">Row ▲</button><button class="rv-pz" id="pz" type="button" aria-label="Pause"><i class="rv-pzi"></i>Pause</button></div>';
  $('#row').onclick = () => { W.row(); $('#row').hidden = true; };
  $('#pz').onclick = () => pause(true);
  hud();
  card('<div class="rv-intro"><img src="' + PIC.keeper + '" alt="Reb Shimon"><p>' + HP.nums(LINE[id] || '') + '</p></div>');
  SP(LINE[id] || '');
  const run = R; setTimeout(() => { if (R === run) next(); }, 3000);
  if (W.rival) W.rival(false);
  if (W.rival && !P.calm) { W.rival(true, speedNow() * RIVAL); setTimeout(() => { if (R === run) say(PIC.mendel, pick(FUN.rival.start)); }, 3300); }   /* G-WATER pass 2: the race to the harbour (not in Calm water: Calm turns the drama down) */
}
const RIVAL = 0.93;   /* Reb Mendel's barge: a little slower than Yossi's cruising boat, so steady right answers win the race */
function speedNow() { return (P.calm ? 8 : 9 + (R ? R.pressure : 0) * 1.6) + (has('oars') ? 1.2 : 0); }
function hud() { const h = $('#hud'); if (!h) return; h.innerHTML = S.hud() + '<div class="rv-tag" id="tag"></div>'; S.wire(); tag(); home(); }
/* review 1 (ingredients 1 and 8): the harbour shul at the end of the bar grows nearer with every rope and every marked level */
function home() { const g = document.querySelector('#hud .st-grow'); if (!g || !R) return; const ch = chOf(R.lv), done = ch.lv.filter(l => passed(l.id)).length, f = Math.min(1, (done + R.asked / RUN) / ch.lv.length);
  W.goal(R.asked / RUN);   /* MONDAY 2026-12-22: the shul on the 3D horizon comes visibly closer rope by rope in every run; the bar shows the chapter */
  const im = document.createElement('img'); im.className = 'rv-home'; im.src = '/pics/game-harbour-shul-front.webp'; im.alt = 'The harbour shul, ' + Math.round(f * 100) + '% of the way';
  im.style.height = Math.round((innerWidth < 600 ? 30 : 26) + 22 * f) + 'px'; im.style.filter = 'brightness(' + (0.75 + 0.4 * f).toFixed(2) + ')'; g.appendChild(im); }
function tag() { const t = $('#tag'); if (t && R) t.textContent = (R.stg ? 'Stage ' + R.stg + ' of 3 · ' + stageName(R.stg) + ' · ' : '') + (R.stg === 2 ? '' : 'Rope ') + Math.min(RUN, R.asked + 1) + ' of ' + RUN + (R.streak >= 3 ? ' · ' + R.streak + ' in a row' : '') + (R.crates ? ' · crates: ' + R.crates : '') + raceTag(); }
function raceTag() { const r = W && W.race && W.race(); return !r || !R || R.stg === 2 ? '' : r.lead > 0 ? ' · You are ahead!' : ' · Reb Mendel is ahead'; }
function card(html) { const c = $('#card'); if (c) { c.innerHTML = html; c.style.visibility = ''; } }

/* ---------- G-WATER rapids mission (Meir 00:46 ET: one 5-minute mission in 3 stages that truly differ) ----------
   Stage 1 The Rope Bridges: steer to the place on each rope. Stage 2 Flood Rescue (after the flood surge): three crates float
   in the channels at once; he steers into the crate with the answer (a moving target, not a rope). Stage 3 The Gorge: the fast
   water to the harbour. A stage star only for 3 of 4 right on the first try (skill, never time). */
const stageName = (k) => (k === 3 && R && !P.calm ? gorgeOf(R.lv).name : STAGES[k - 1].name);
const STAGES = [{ name: 'The Rope Bridges' }, { name: 'Flood Rescue' }, { name: 'The Gorge' }];
function stageNow() { return R.rapids || (R.k >= RUN - rapidsN() + 1) ? 3 : R.asked >= SURGE_AT ? 2 : 1; }
function stageCheck() { const s = stageNow(); if (s === R.stg) return; const was = R.stg; R.stg = s; if (was) stageStar(was); tag();
  if (s === 2 && W.rival && !P.calm) { W.rival(false); setTimeout(() => { if (R) say(PIC.mendel, 'My logs! The flood took my logs! Go on, I will catch up.'); }, 2600); }   /* the crates get the river to themselves */
  if (s === 3 && R.bank) setTimeout(() => { if (R) hint('You have ' + R.bank + (R.bank === 1 ? ' boost' : ' boosts') + '. Tap 🚀 or press B before a rope comes close.'); }, 3200);
  if (s === 3 && was === 2 && W.rival && !P.calm) { W.rival(true, speedNow() * RIVAL); setTimeout(() => { if (R) say(PIC.mendel, 'I got my logs back! Race you to the harbour!'); }, 1600); }
  if (W.flood) W.flood(s === 2 && !P.calm);   /* the flood: brown water, rain, a stronger current */
  if (s === 2) { setTimeout(() => { if (R && R.stg === 2) { S.banner('<b>Stage 2: Flood rescue!</b> Crates in the water. Catch the one with the answer.', true); SP('Stage 2. Flood rescue! Steer to the crate with the answer, then row.'); } }, 300); } }
/* G-WATER-9 the fork (Meir 19:43 ET: a route choice he earns, with a real reward). Between stages an island splits the river.
   Fast water is open only when he got the stage star he just played for (skill, never time); it has two rocks to steer past, and
   if he gets by both without a bump he banks a boost (and, before the gorge, pulls ahead of Reb Mendel). Calm water is safe and
   gives nothing. No answer is judged here and nothing pays: money stays with the ropes and the server. */
function forkDue() { if (!R || P.calm || !W.fork || !R.stg || R.forking) return 0;
  const dueA = R.again.some(a => a.at <= R.k);
  if (R.stg === 1 && R.asked >= SURGE_AT && !R.fk2) return 2;
  if (R.stg === 2 && !dueA && R.k === RUN - rapidsN() && !R.rapids && !R.fk3) return 3;
  return 0; }
function fork(to) { const run = R, was = to - 1, sc = R.st[was] || [0, 0], open = !!(sc[1] && sc[0] >= Math.min(3, sc[1])), c = $('#card');
  R['fk' + to] = 1; R.forking = 1; cur = null; armed = false; if (c) c.style.visibility = 'hidden';
  const f = R.fork = R.fork || []; const rec = { to, open, side: null, hits: 0 }; f.push(rec);
  S.banner('<b>A fork!</b> ' + (open ? 'Your star opened the rocky way.' : 'The rocky way is shut.'), true);   /* short: it fits a 390 screen */
  SP(open ? 'A fork! Hold left for the rocky way: rocks and a boost. Hold right for the calm way.' : 'A fork! The rocky way is shut. Get the star next time. Hold right.');
  hint(open ? '⬅ Rocky way    Calm way ➡' : 'Hold right: the calm way ➡'); boostBtn();
  const b0 = R.bumps;
  W.fork(open, k => { if (R !== run) return;
    if (k === 'shut') { hint('Logs block the rocky way. Hold right ➡'); K.sound(SOUND.miss, 0.2); }
    if (k === 'calm' && !rec.echo) early(900);
    if (k === 'fast') { R.decs = (R.decs || 0) + 1; rec.side = 'fast'; K.sound('sfx-whoosh-2', 0.6); S.banner('<b>The rocky way!</b> Steer past the rocks.', true);
      setTimeout(() => { if (R === run) W.snag(); }, 300); setTimeout(() => { if (R !== run) return; W.snag(); if (!rec.echo) early(150); }, 1500); }   /* the crate check comes once both rocks are on the water, so its crates float past them */
    else if (k === 'calm') { R.decs = (R.decs || 0) + 1; rec.side = 'calm'; hint('The calm way. Safe and slow.'); if (to === 3 && W.rival) W.rivalBack(-8); }
    else if (k === 'past') { const t0 = Date.now(); (function wait() { if (R !== run) return; if (rec.side === 'fast' && W.stats().rocks.length && Date.now() - t0 < 9000) return setTimeout(wait, 150); done(); })(); } });
  function done() { rec.hits = R.bumps - b0; R.forking = 0; boostBtn();
      if (rec.side === 'fast' && !rec.hits && R.bank < 3) { R.bank++; boostBtn(); if (to === 3 && W.rival) W.rivalBack(16); S.banner('<b>🚀 You got past the rocks!</b> A boost for you' + (to === 3 ? ', and you pulled ahead.' : '.'), true); K.sound('game-sfx-sparkle', 0.5); }
      else if (rec.side === 'fast' && !rec.hits) { if (to === 3 && W.rival) W.rivalBack(16); S.banner('<b>You got past the rocks!</b>' + (to === 3 ? ' You pulled ahead.' : ''), true); }   /* three boosts is the most he can hold */
      else if (rec.side === 'fast') S.banner('<b>Bump!</b> No boost this time.', true);
      const c2 = $('#card'); if (c2) c2.style.visibility = '';
      if (rec.echo) return;   /* the crate check that came with the fork calls the next rope */
      setTimeout(() => { if (R === run) whenClear(next); }, 700); }
  /* G-WATER-11 pace with real math (the fork ride is no longer empty): once he picks a side, the crate check on a rope he got right earlier
     (spaced recall) shows at once and its two crates wait just past the island. He reads and thinks while he rides the channel; the boat still
     eases up and waits at the crates until he rows (no clock), then the next rope rises close. */
  function early(ms) { const old = R.asked < RUN && (R.got || []).slice(0, -1).filter(x => !x.recalled && echoPair(x))[0]; if (!old) return;
    rec.echo = 1; old.recalled = 1;
    setTimeout(() => { if (R !== run) return; const c3 = $('#card'); if (c3) c3.style.visibility = ''; const fs = W.forkState();
      const rk = W.stats().rocks.filter(r => r.d > 0).map(r => r.d + 16);   /* the crates float past the rocks of the rocky way: he never has to hit a rock to reach one */
      echo(old, true, Math.max(30, (fs ? fs.d : 20) + 24, ...rk)); }, ms); } }
/* G-WATER-9 THE CARGO CHECK (Meir 19:43 ET + 12-25: several real choices a ride, much faster practice). After a right rope two crates float
   in: the same number as his answer written another way, and the same kind of number made from one of the rope's wrong answers
   (0.7: '7/10' and '6/10'; 3/4: '0.75' and '0.5'; 2 1/4: '9/4' and '7/4'). The boat eases up and waits until he rows (no clock); the
   first one ever is Watch me (the gold crate, the reason said). Nothing pays: money stays with the ropes and the server. Exact: every
   pair is checked by value before it is shown. */
function numOf(k) { let s = String(k).replace(/\u2212/g, '-').trim(), m, pc = 1; if (/%$/.test(s)) { s = s.slice(0, -1); pc = 100; }
  if ((m = /^(-?)(\d+) (\d+)\/(\d+)$/.exec(s))) return (m[1] ? -1 : 1) * (+m[2] + +m[3] / +m[4]) / pc;
  if ((m = /^(-?\d+)\/(\d+)$/.exec(s))) return +m[1] / +m[2] / pc;
  if ((m = /^(-?\d+) - (\d+)$/.exec(s))) return (+m[1] - +m[2]) / pc;   /* '1 − 4' */
  if (/^-?\d+(\.\d+)?$/.test(s)) return +s / pc; return NaN; }
function otherForm(k) { let s = String(k).replace(/\u2212/g, '-').trim(), m; const neg = s[0] === '-' ? '\u2212' : ''; if (neg) s = s.slice(1);
  const dec = v => { for (let p = 1; p <= 2; p++) { const n = Math.round(v * 10 ** p); if (Math.abs(n / 10 ** p - v) < 1e-9) return (neg ? '\u2212' : '') + String(+(n / 10 ** p).toFixed(p)); } return null; };
  if ((m = /^(\d+)%$/.exec(s))) return dec(+m[1] / 100);
  if ((m = /^(\d+)\.(\d{1,2})$/.exec(s))) { const w = +m[1], n = +m[2], d = 10 ** m[2].length; if (!n) return null; return neg + (w ? w + ' ' : '') + n + '/' + d; }
  if ((m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return neg + (+m[1] * +m[3] + +m[2]) + '/' + m[3];
  if ((m = /^(\d+)\/(\d+)$/.exec(s))) { const n = +m[1], d = +m[2]; if (!n) return null; if (n >= d && n % d) return neg + Math.floor(n / d) + ' ' + (n % d) + '/' + d;
    if ([2, 4, 5, 10, 20, 25, 50, 100].indexOf(d) >= 0) return dec(n / d); return d * 2 <= 24 ? neg + n * 2 + '/' + d * 2 : null; }
  if (/^\d+$/.test(s) && neg) { const v = (neg ? -1 : 1) * +s, k = 4; return String(v + k).replace('-', '\u2212') + ' \u2212 ' + k; }   /* integers (W13-W16): −3 = 1 − 4; the look-alike takes 4 from a wrong answer */
  return null; }
function denOf(x) { const m = /\/(\d+)$/.exec(x); return m ? m[1] : 'd' + ((/\.(\d+)/.exec(x) || ['', ''])[1].length); }   /* the two crates look alike: same bottom number, or as many decimal places */
function shapeOf(x) { return / \u2212 /.test(x) ? 'e' : /\//.test(x) ? (/ /.test(x) ? 'm' : 'f') : 'd'; }
function echoPair(it) { if (!it || !it.v || !it.v.right) return null; const right = it.v.right, good = otherForm(right), rv = numOf(right);
  if (!good || !isFinite(rv) || Math.abs(numOf(good) - rv) > 1e-9) return null;
  const bad = shuffle((it.keys || []).filter(k => k !== right)).map(k => ({ k, f: otherForm(k) })).find(o => o.f && o.f !== good && shapeOf(o.f) === shapeOf(good) && denOf(o.f) === denOf(good) && isFinite(numOf(o.f)) && Math.abs(numOf(o.f) - rv) > 1e-9 && Math.abs(numOf(o.f) - numOf(o.k)) < 1e-9);
  return bad ? { right, good, bad: bad.f, badOf: bad.k } : null; }
/* G-WATER-12 (proof 6): two academic answers on one stretch of river. After a right rope the cargo check can be two rows of crates:
   "Catch the 2 crates that are 3/4." Row 1 holds one equal form (6/8) and a look-alike; row 2, 14 m behind on the same stretch, holds a
   different equal form (0.75) and its own look-alike. Each row is its own choice, judged alone; the boat eases up to each row and waits
   unless he is rowing on. Forms: each has a tag, so a look-alike is made from a wrong channel by the same change (same shape, same bottom). */
function formsOf(k) { let s = String(k).replace(/\u2212/g, '-').trim(), m; const neg = s[0] === '-' ? '-' : ''; if (neg) s = s.slice(1); const out = [], N = neg ? '\u2212' : '';
  const dec = v => { for (let p = 1; p <= 2; p++) { const n = Math.round(v * 10 ** p); if (Math.abs(n / 10 ** p - v) < 1e-9) return N + String(+(n / 10 ** p).toFixed(p)); } return null; };
  const add = (t, f) => { if (f && out.every(o => o.f !== f)) out.push({ t, f }); };
  if ((m = /^(\d+)%$/.exec(s))) { add('dec', dec(+m[1] / 100)); if (+m[1] % 100) add('hund', N + m[1] + '/100'); return out; }
  if ((m = /^(\d+)\.(\d{1,2})$/.exec(s))) { const w = +m[1], n = +m[2], d = 10 ** m[2].length; if (!n) return out; add('frac', N + (w ? w + ' ' : '') + n + '/' + d); if (d === 10) add('frac100', N + (w ? w + ' ' : '') + n * 10 + '/100'); return out; }
  if ((m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) { const w = +m[1], n = +m[2], d = +m[3]; add('imp', N + (w * d + n) + '/' + d); if (d * 2 <= 24) add('x2m', N + w + ' ' + n * 2 + '/' + d * 2); if ([2, 4, 5, 10, 20, 25, 50, 100].indexOf(d) >= 0) add('decm', dec(w + n / d)); return out; }
  if ((m = /^(\d+)\/(\d+)$/.exec(s))) { const n = +m[1], d = +m[2]; if (!n) return out; if (n >= d && n % d) add('mix', N + Math.floor(n / d) + ' ' + (n % d) + '/' + d);
    if ([2, 4, 5, 10, 20, 25, 50, 100].indexOf(d) >= 0) add('dec', dec(n / d)); if (d * 2 <= 24) add('x2', N + n * 2 + '/' + d * 2); if (d * 3 <= 24) add('x3', N + n * 3 + '/' + d * 3); return out; }
  if (/^\d+$/.test(s) && neg) { const v = -s; add('m4', String(v + 4).replace('-', '\u2212') + ' \u2212 4'); add('m6', String(v + 6).replace('-', '\u2212') + ' \u2212 6'); return out; }
  return out; }
/* the classic slip for each form, used for row 2 when no wrong channel of the rope makes a look-alike of that form:
   4.8 = 4 80/100, not 4 8/100; 1/4 = 0.25, not 0.14; 3/4 = 6/8, not 5/8; 7/4 = 1 3/4, not 3 1/4; 1 2/3 = 5/3, not 3/3; −3 = 1 − 4, not 4 − 1 */
function slipOf(t, f) { let m; const neg = /^\u2212/.test(f) ? '\u2212' : '', s = f.replace(/^\u2212/, '');
  if (t === 'frac' && (m = /^(?:(\d+) )?(\d+)\/(10|100)$/.exec(s))) return neg + (m[1] ? m[1] + ' ' : '') + m[2] + '/' + m[3] + '0';
  if (t === 'frac100' && (m = /^(?:(\d+) )?(\d)0\/100$/.exec(s))) return neg + (m[1] ? m[1] + ' ' : '') + m[2] + '/100';
  if ((t === 'dec' || t === 'decm') && (m = /^(\d+)\.(\d+)$/.exec(s))) return null;
  if ((t === 'x2' || t === 'x3') && (m = /^(\d+)\/(\d+)$/.exec(s))) { const k = t === 'x2' ? 2 : 3, n = +m[1] / k; return neg + (n + k) + '/' + m[2]; }
  if (t === 'x2m' && (m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return neg + m[1] + ' ' + (+m[2] / 2 + 2) + '/' + m[3];
  if (t === 'mix' && (m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return neg + m[2] + ' ' + m[1] + '/' + m[3];
  if ((t === 'm4' || t === 'm6') && (m = /^(\d+) \u2212 (\d+)$/.exec(f))) return m[2] + ' \u2212 ' + m[1];
  return null; }
function decSlip(right) { let m; const s = String(right).replace(/\u2212/g, '-'); if (s[0] === '-') return null;   /* 1/4 read as 0.14, 1 3/5 as 1.35 */
  if ((m = /^(?:(\d+) )?(\d)\/(\d)$/.exec(s))) return (m[1] || '0') + '.' + m[2] + m[3]; return null; }
function lookAlike(it, g, used) { const right = it.v.right, rv = numOf(right);
  for (const k of shuffle((it.keys || []).filter(k => k !== right))) { const b = formsOf(k).find(o => o.t === g.t);
    if (b && !used.has(b.f) && shapeOf(b.f) === shapeOf(g.f) && denOf(b.f) === denOf(g.f) && isFinite(numOf(b.f)) && Math.abs(numOf(b.f) - rv) > 1e-9 && Math.abs(numOf(b.f) - numOf(k)) < 1e-9) return { bad: b.f, badOf: k }; }
  const b = /^dec/.test(g.t) ? decSlip(right) : slipOf(g.t, g.f), bv = b && numOf(b);   /* no wrong channel fits: the classic slip for that form */
  if (b && !used.has(b) && b !== g.f && shapeOf(b) === shapeOf(g.f) && isFinite(bv) && Math.abs(bv - rv) > 1e-9) return { bad: b, badOf: shapeOf(String(right)) === 'd' ? fmtN(bv) : null, slip: true };
  return null; }
/* the cargo plan after a right rope: 1 or 2 rows, each a different equal form with its own look-alike (the first row is the old one when it exists) */
function echoPlan(it) { if (!it || !it.v || !it.v.right) return null; const right = it.v.right, rv = numOf(right); if (!isFinite(rv)) return null;
  const gf = formsOf(right).filter(o => isFinite(numOf(o.f)) && Math.abs(numOf(o.f) - rv) < 1e-9), rows = [], used = new Set(), one = echoPair(it);
  if (one) { rows.push(Object.assign({ t: (gf.find(o => o.f === one.good) || {}).t }, one)); used.add(one.good); used.add(one.bad); }
  for (const g of gf) { if (rows.length >= 2) break; if (rows.some(r => r.t === g.t || r.good === g.f) || used.has(g.f)) continue;
    const la = lookAlike(it, g, used); if (la) { rows.push(Object.assign({ right, good: g.f, t: g.t }, la)); used.add(g.f); used.add(la.bad); } }
  return rows.length ? rows : null; }
function echo(it, back, dist) { const plan = echoPlan(it); if (!plan || !R) return whenClear(next); const p = plan[0], first = !P.echoT;
  let rows = !first && !back && plan.length > 1 ? plan : null;   /* G-WATER-12: two rows on one stretch once he has had the Watch me (not after a fork: that one stays one row) */
  const one = () => shuffle([{ key: p.good, label: p.good, glow: first }, { key: p.bad, label: p.bad }]);
  let put = rows && W.crateWave(shuffle([{ key: rows[0].good, label: rows[0].good }, { key: rows[0].bad, label: rows[0].bad }]).concat(shuffle([{ key: rows[1].good, label: rows[1].good, row: 1 }, { key: rows[1].bad, label: rows[1].bad, row: 1 }])), dist || 22);
  if (!put) { rows = null; put = W.crateWave(one(), dist || 22); }
  if (!put) return whenClear(next);
  R.echo = { it, p, first, rows, row: 0 }; if (cur) cur.echo = true;
  card('<div class="rv-q"><div class="rv-qt"><small>' + (first ? 'Watch me' : 'Cargo check') + '</small><h2>' + (rows ? 'Catch the 2 crates that are ' : 'Catch the crate that is ') + HP.nums(esc(p.right)) + '.</h2></div></div>');
  SP((rows ? 'Catch the 2 crates that are ' : 'Catch the crate that is ') + p.right + '.');
  if (first) hint('Watch me: ' + p.right + ' = ' + p.good + '. The gold crate. Steer to it, then row.'); }
function echoCaught(key) { const e = R.echo, run = R, p = e.rows ? e.rows[e.row] : e.p; const more = e.rows && e.row === 0; if (more) e.row = 1; else R.echo = null;
  let said = '';   /* REV-RIVER-FLAG-6 SHOULD 2: the miss and floated-by lines are said aloud, then the next prompt (never over each other) */
  if (key == null) { said = more ? 'It floated by.' : 'It floated by. The next rope is coming.'; hint(more ? 'It floated by. One more crate is coming.' : said); }
  else { R.decs = (R.decs || 0) + 1; if (!e.first) { R.echoN = (R.echoN || 0) + 1; } else { P.echoT = 1; save(); }
    if (key === p.good) { if (!e.first) R.echoR = (R.echoR || 0) + 1; K.sound('game-sfx-sparkle', 0.5); R.saved = (R.saved || 0) + 1; if (W.deck) W.deck(Math.min(4, R.saved)); S.banner('<b>Cargo in!</b> ' + HP.nums(p.right + ' = ' + p.good), true); }
    else { K.sound(SOUND.miss, 0.35); R.echoX = (R.echoX || 0) + 1; said = p.bad + (p.badOf ? ' is ' + p.badOf + ', not ' : ' is not ') + p.right + '. ' + p.right + ' = ' + p.good + '.'; hint(said); } }
  if (more) { const q = e.rows[1]; card('<div class="rv-q"><div class="rv-qt"><small>Cargo check</small><h2>1 more crate that is ' + HP.nums(esc(q.right)) + '.</h2></div></div>'); tag(); SP((said ? said + ' ' : '') + '1 more crate that is ' + q.right + '.'); return; }   /* G-WATER-12: row 2 is already on the water; no new prompt is spoken over the banner */
  tag(); R.quick = 1; const go = () => { if (R === run) next(); };
  if (said) S.speakThen(HP.spoken(said), go, { min: key == null ? 900 : 150 }); else setTimeout(go, 150); }   /* straight on: the next rope rises right away (close, already in reading range) */
function stageStar(s) { const sc = R.st[s] || [0, 0]; if (sc[1] && sc[0] >= Math.min(3, sc[1])) { R.stars.push(s); P.stageStars = (P.stageStars || 0) + 1; save();
    setTimeout(() => { if (R) S.banner('<b>⭐ Stage ' + s + ' star!</b> ' + sc[0] + ' of ' + sc[1] + ' right on the first try.', true); }, 1200); } }
function spawnWave(it) {
  const right = B.judge(it.lv, it.i, '').right, first = !P.waveT, list = shuffle(it.gates.slice()).slice(0, 3).map(g => ({ key: g.key, label: g.label, glow: first && g.key === right }));
  if (!W.crateWave(list, 38)) { R.wave = null; return W.spawnGate(it, 1); }   /* no crates free: an ordinary rope, and it counts (never marked Watch me) */
  if (first && !it.helped) { it.helped = true; it.waveDemo = true; S.paid = true; }   /* the first wave ever: Watch me, the gold crate; it does not count */
  armed = true; it.t0 = performance.now(); R.wave = it;
  if (first) { const lab = (it.gates.find(g => g.key === right) || {}).label || right; hint('Watch me: the gold crate is ' + lab + '. Steer to it, then row.'); SP('Watch me. The gold crate is the answer. Steer to it, then row.'); }
  else if (!R.waveTold) { R.waveTold = 1; hint('Steer to the crate with the answer. Then row.'); }
}
/* the banked boost: earned by first-try catches, fired with B or the button before a rope comes close (never into a rope he is reading: it only cuts the ride up to it) */
function boostBtn() { const r = $('.rv-run') || document.querySelector('.rv-run'); if (!r || !R) return; let b = document.getElementById('boost');
  if (!b) { b = document.createElement('button'); b.id = 'boost'; b.type = 'button'; b.className = 'rv-boost'; b.onclick = fireBoost; r.appendChild(b); }
  b.hidden = !R.bank || !!R.forking; b.textContent = '🚀 Boost ×' + R.bank; b.setAttribute('aria-label', 'Boost. You have ' + R.bank + '. Key B.'); }
function fireBoost() { if (!R || !R.bank || W.isPaused()) return; if (!W.boost()) { hint('Boost before the rope comes close.'); return; }
  R.bank--; R.fired++; K.sound('sfx-whoosh-2', 0.6); hint('Boost!'); boostBtn(); }
addEventListener('keydown', e => { if ((e.key === 'b' || e.key === 'B') && R && !(e.target.closest && e.target.closest('input,textarea'))) { e.preventDefault(); fireBoost(); } });
function caught(key) {
  if (R && R.echo) return echoCaught(key);
  if (key != null && R && R.wave) R.decs = (R.decs || 0) + 1;
  const it = R && R.wave; if (!it || it !== cur || it.ok != null) return; R.wave = null;
  if (key == null) { hint('They floated away! Catch one crate. Here they come again.'); SP('They floated away. Catch one crate.'); const run = R; setTimeout(() => { if (R === run && cur === it) spawnWave(it); }, 1500); return; }   /* he let them all go: nothing judged, no pay */
  const v = B.judge(it.lv, it.i, key); armed = false; P.taught = 1; it.ok = v.ok; it.v = v; it.chosen = key;
  if (v.ok) { if (it.waveDemo) { P.waveT = 1; save(); } K.sound('game-sfx-sparkle', 0.5); R.saved = (R.saved || 0) + 1; if (W.deck) W.deck(R.saved);
    if (!it.helped && !it.again && !it.more && R.bank < 3) { R.bank++; setTimeout(boostBtn, 300); S.banner('<b>Crate saved!</b> 🚀 You earned a boost for the gorge.', true); } }   /* a first-try catch banks a boost (cap 3) */
  else { K.sound(SOUND.miss, 0.35); W.speed(speedNow() * 0.45); setTimeout(() => { if (R) W.speed(speedNow()); }, 2600); say(PIC.keeper, 'Stones! That crate is full of stones. The boat is heavy.'); }   /* the wrong crate weighs the boat down for a moment */
  passedRope(v.ok);
}
function next() {
  if (!R || !$('#why')) return;
  $('#why').hidden = true; W.pause(false);
  { const f = forkDue(); if (f) return fork(f); }
  let it = null, again = false, more = false, fromQ = false;
  const due = R.again.findIndex(a => a.at <= R.k);
  if (due >= 0 && !(cur && R.again[due].it.lv === cur.lv && R.again[due].it.i === cur.i && R.k < R.q.length)) { const a = R.again.splice(due, 1)[0]; it = a.it; again = !a.more && !a.sub; more = !!a.more; }
  else if (R.k < R.q.length) { const x = R.q[R.k]; it = B.item(x.lv, x.i); it.review = x.review; R.k++; fromQ = true; }
  else if (R.again.length) { const a = R.again.shift(); it = a.it; again = !a.more && !a.sub; more = !!a.more; }
  else return finish();
  if (!again && !more && R.k === RUN - rapidsN() + 1 && !R.rapids) rapidsStart();
  else if (R.rapids && !R.rapids.done && !R.creaked && !P.calm) { R.creaked = 1; say(PIC.keeper, pick(FUN.creak)); }   /* before this rope rises (river-fun-rev1 MUST 1-3: short, seen, not in Calm) */   /* the old rope creaks in the fast water: the right channel is the safe way through */
  if (!again && !more && !it.review && it.lv === R.lv && !(P.lvT && P.lvT[R.lv]) && (!R.teach || (R.teach === 1 && R.asked === 0)) && it.kind !== 'spot') {   /* teach on a find-the-place rope */
    const L = B.level(it.lv), sp = L.items.map((_, j) => j).filter(j => L.items[j].kind === 'spot');
    if (sp.length) it = B.item(it.lv, sp[Math.floor(Math.random() * sp.length)]); }
  if (R.rapids && !R.rapids.done && !P.calm && !again && !more) {   /* the gorge: every rope is a find-the-place rope (same level, same bank), so the man is found on the number line;
       the right place is spread left / middle / right across the gorge (some levels' banks lean one way) */
    const L = B.level(it.lv), used = new Set(R.q.filter(x => x.lv === it.lv && x.i !== it.i).map(x => x.i)), gU = R.gUsed = R.gUsed || [], gP = R.gPos = R.gPos || [0, 0, 0];
    const posOf = j => { const t = B.item(it.lv, j), k = t.keys.indexOf(B.judge(it.lv, j, '').right), m = t.keys.length; return m < 2 ? 1 : Math.round(k / (m - 1) * 2); };
    const sp = L.items.map((_, j) => j).filter(j => L.items[j].kind === 'spot'), fresh = sp.filter(j => !used.has(j) && gU.indexOf(it.lv + '#' + j) < 0), arr = fresh.length ? fresh : sp;
    if (arr.length) { const lo = Math.min(...arr.map(j => gP[posOf(j)])), best = arr.filter(j => gP[posOf(j)] === lo), j = best[Math.floor(Math.random() * best.length)], rv = it.review;
      gU.push(it.lv + '#' + j); gP[posOf(j)]++; it = B.item(it.lv, j); it.review = rv; } }
  it.again = again; it.more = more; cur = it; armed = false; S.item(); if (again) S.paid = true;
  /* G-WATER pass 4 (TEACH, PRACTICE, DEEPEN; GAMES-2-REBUILD "explicit teaching before the independent check"): the first time he
     plays a level, rope 1 is "Watch me" (the rope with its right place and the steps, before he steers) and rope 2 is "Together"
     (the counting steps on the card; he finds the place). Neither counts or pays; a fresh rope takes each one's place. */
  const fresh = !again && !more && !it.review && it.lv === R.lv && !(P.lvT && P.lvT[R.lv]);
  if (fresh && !R.teach) { R.teach = 1; it.watch = true; }
  else if (fresh && R.teach === 1 && R.asked === 0) { R.teach = 2; it.together = true; it.helped = true; S.paid = true; }   /* a rope that comes back does not pay twice */
  stageCheck();
  /* proof 9 (REV-RIVER-FLAG-8 MUST-1): the lock is a planned slot, once a run. It takes a new rope from the run's list (never a rope that
     comes back, a cargo check, a Watch me or a Together), on stage 2's second rope or later (the stage's own line is said first). If none
     came by then, it takes the last new rope before the gorge, in stage 1 or 2. Misses, cargo checks and twins waiting do not hold it back. */
  if (R.stg === 2 && R.lk0 == null) R.lk0 = R.asked;
  if (!R.lockDone && W.lock && fromQ && !it.watch && !it.together && R.stg <= 2 && ((R.stg === 2 && R.asked > R.lk0) || R.k === RUN - rapidsN())) { const lt = lockItem(it); if (lt) { R.lockDone = 1; return lockTurn(lt); } }
  it.rescue = R.stg === 3 && !P.calm && it.kind === 'spot' && !it.watch && !it.together;
  if (it.rescue) gorgeMarks(it);
  const wave = R.stg === 2 && !it.watch && !it.together && it.gates.length >= 2;
  const p0 = HP.prompt(it), lvl = B.level(it.lv), tog = it.together ? togetherSteps(it) : null;
  const p = wave ? { tag: 'Flood rescue', html: p0.html.replace(/^Steer to the answer:|^Steer to/, 'Catch the crate:'), say: p0.say.replace(/^Steer to the answer:|^Steer to/, 'Catch the crate:') } : p0;
  card('<div class="rv-q"><div class="rv-qt"><small>' + esc(it.watch ? 'Watch me' : it.together ? 'Together' : it.rescue && !again && !more && !it.twin ? 'Gorge rescue' : wave && !again && !more && !it.review ? p.tag : again ? 'Again: ' + p.tag : it.twin ? 'Twin rope: the same place' : more ? 'One more like it' : it.review ? 'Review: ' + lvl.name : p.tag) + '</small><h2>' + p.html + '</h2>' +
    (it.from && !tog && !wave ? '<p class="rv-from"><i class="rv-fromdot"></i>Start at the light on ' + HP.nums(esc(it.from.label)) + '.</p>' : '') +
    (it.rescue ? '<p class="rv-from">A man is stuck in the spray at this place.' + (it.shade ? ' Count the marks.' : '') + '</p>' : '') +
    (tog ? '<ol class="rv-tog">' + tog.map(x => '<li>' + HP.nums(x) + '</li>').join('') + '</ol>' : '') + '</div>' +
    '<button class="rv-hear" id="hear" aria-label="Hear it again">🔊</button><button class="rv-how" id="how">How to do it</button></div>');
  $('#hear').onclick = () => SP(tog ? p.say + ' ' + tog.join(' ') : p.say);
  $('#how').onclick = () => howTo(it);
  SP((tog ? 'Together. ' + p.say + ' ' + tog.join(' ') : p.say) + (it.from && !wave ? ' Start at the light.' : '') + (it.rescue ? ' A man is stuck there.' : ''));
  if (it.shade && !R.shadeTold) { R.shadeTold = 1; setTimeout(() => { if (R) S.banner('<b>Shadow!</b> Count the marks.', true); }, 900); }
  if (it.fog && !it.shade && !R.fogTold) { R.fogTold = 1; setTimeout(() => { if (R) S.banner('<b>Sea fog!</b> Only the end boards show. Count the marks.', true); }, 900); }
  W.speed(speedNow()); if (W.rivalSpeed) W.rivalSpeed(speedNow() * RIVAL);
  if (wave) { R.wave = it; setTimeout(() => { if (cur === it && R) spawnWave(it); }, 700); }
  else setTimeout(() => { if (cur === it && R) { const q = R.quick; R.quick = 0; W.spawnGate(it, it.rescue ? null : R.asked === 0 && !again && !more ? 0 : 1 + (R.k % 3), q); } }, R.quick ? 60 : R.stg === 3 ? 200 : 350);   /* Reb Shimon waits at the first rope; the river's people at the others */
}
/* the rapids: the last ropes of every run. Win them with at most one miss: the harbour hears the boat's horn */
/* G-WATER gorge progression (rotation 07:00): each chapter's gorge is its own place, and its rope shows fewer numbers as the year goes on,
   so the number line does more of the work: c1 every board, c2 every other board, c3-c5 only the ends and 0 (he counts the marks).
   In every gorge a man is stuck in the spray at the rope's right place: he is found only by the number line. */
const GORGE = { c1: { name: 'The Rocky Gorge', rock: 0x8d9198, show: 'all' }, c2: { name: 'The Red Canyon', rock: 0xb0644a, show: 'half' },
  c3: { name: 'The Dark Gorge', rock: 0x3f434c, show: 'ends' }, c4: { name: 'The Sea Cliffs', rock: 0xd6ccb4, show: 'ends' }, c5: { name: 'The Storm Cliffs', rock: 0x55657a, show: 'ends' } };
const gorgeOf = (id) => GORGE[chOf(id).id] || GORGE.c1;
function gorgeMarks(it) { const g = gorgeOf(R.lv), full = it.line.full, lo = it.line.lo, hi = it.line.hi; if (g.show === 'all') return;
  if ((hi - lo) / it.line.tick > 40) return;   /* REV-GORGE-2: the small marks of a long rope are not drawn, so it keeps its own boards (there is nothing to count) */
  const end = m => Math.abs(m.v - lo) < 1e-9 || Math.abs(m.v - hi) < 1e-9 || Math.abs(m.v) < 1e-9;
  /* REV-GORGE-3: the boards sit where the rope's own steps make sense: on a rope of 1/d steps a board every d marks (quarters: at each whole number),
     or the biggest step of 5 or fewer that divides d (eighths: halves, twelfths: thirds); tenths, hundredths and whole ropes every 5 as before */
  const tk = it.line.tick, many = (hi - lo) / tk > 5, dI = Math.round(1 / tk), unit = dI > 1 && Math.abs(1 / tk - dI) < 1e-6;
  const BST = unit ? [5, 4, 3, 2, 1].find(b => dI % b === 0) : 5, N = Math.round((hi - lo) / tk), z0 = lo < 0 && hi > 0 ? Math.round(-lo / tk) : 0;
  /* REV-GORGE-4 SHOULD 1 + 3: one rule per rope: a board every k marks, evenly from the ends and through 0, at most 7 boards on a phone
     (11 on a wide screen); on a 1/d rope k is a whole number of steps when that fits, else the biggest k of 5 or fewer that fits */
  const cap = innerWidth < 700 ? 7 : 11, fits = k => k >= 1 && N % k === 0 && z0 % k === 0 && N / k + 1 <= cap;
  let K = 0; if (unit) for (let k = BST; k <= N && !K; k += BST) if (fits(k) && N / k >= 3) K = k;   /* whole steps, if that leaves at least 4 boards */
  if (!K) K = [5, 4, 3, 2, 10].find(fits) || 0; if (!K && unit) for (let k = BST; k <= N && !K; k += BST) if (fits(k)) K = k; if (!K) K = BST;
  const five = m => { const q = (m.v - lo) / tk; return Math.abs(q - Math.round(q)) < 1e-6 && Math.round(q) % K === 0; };
  const marks = full.filter((m, j) => end(m) || (!many && g.show === 'half' && j % 2 === 0) || (many && five(m)));
  if (many) { const gcd = (a, b) => b ? gcd(b, a % b) : a, bs = K * tk, d = Math.round(1 / tk);
    /* REV-GORGE-3 MUST 2: the exact decimals of the board spacing (0.25: 2, 0.125: 3), never rounded (1.25 showed as 1.3) */
    const dp = (() => { let k = 0; while (k < 7 && Math.abs(bs * 10 ** k - Math.round(bs * 10 ** k)) > 1e-7) k++; return k; })();
    const fracRope = full.some(m => m.label.indexOf('/') >= 0), decRope = !fracRope && full.some(m => m.label.indexOf('.') >= 0);
    /* REV-GORGE-4 SHOULD 2: a decimal rope whose board spacing has no short decimal (thirtieths) keeps its own boards: no '4/15' on a decimal rope */
    if (dp > 3 && decRope) it.line.marks.forEach(m => { if (!marks.some(x => Math.abs(x.v - m.v) < 1e-9)) marks.push(m); });
    else {
    /* fractions when the rope or the question is in fractions; the rope's own style: reduced unless it writes 2/4 */
    const frac = !decRope && (fracRope || /\d\/\d/.test(it.t || '') || dp > 3), raw = full.some(m => { const f = /(\d+)\/(\d+)/.exec(m.label); return f && gcd(+f[1], +f[2]) > 1; });
    const lab = v => { const neg = v < -1e-9 ? '−' : ''; v = Math.abs(v);
      if (frac) { const n = Math.round(v * d), w = Math.floor(n / d), r = n % d; const c = raw ? 1 : gcd(r, d) || 1; return neg + (w ? w : '') + (r ? (w ? ' ' : '') + r / c + '/' + d / c : (w ? '' : '0')); }   /* reduced: 2 1/2, not 2 2/4 */
      return neg + String(+v.toFixed(dp)); };
    for (let q = 0; q <= N; q += K) { const v = lo + q * tk; if (!marks.some(m => Math.abs(m.v - v) < 1e-9)) marks.push({ v, label: lab(v) }); } }
    marks.sort((x, y) => x.v - y.v); }
  const has = (L, m) => L.some(x => Math.abs(x.v - m.v) < 1e-9);
  if (marks.length !== it.line.marks.length || it.line.marks.some(m => !has(marks, m))) it.line = Object.assign({}, it.line, { marks });
  if (full.some(m => !has(marks, m))) { it.fog = true; it.shade = true; } }
function rapidsStart() { R.rapids = { got: 0, miss: 0, done: false }; const g = gorgeOf(R.lv); W.rapids(!P.calm, isBoss(R.lv), P.calm ? null : g.rock); K.music.play('game-music-boss'); const boss = isBoss(R.lv);
  S.banner('<b>Stage 3: ' + g.name + '!</b>'); SP(g.name + '! ' + (boss ? 'Six' : 'Four') + ' ropes in fast water. A man is stuck at the right place on each rope. Steer to him.'); }
const chOf = (id) => B.chapters.find(c => c.levels.indexOf(id) >= 0) || B.chapters[0];
const isBoss = (id) => { const c = chOf(id); return c.levels[c.levels.length - 1] === id; };
function rapidsN() { return R && isBoss(R.lv) ? 6 : RAPIDS; }   /* the chapter's last level is the boss: the gorge, longer and wilder */
function rapidsStep(ok) { const r = R && R.rapids; if (!r || r.done) return; if (ok) r.got++; else r.miss++; W.gorgeStep();
  if (r.got + r.miss >= rapidsN() || r.miss > 1) { r.done = true; r.won = r.miss <= 1; W.rapids(false); K.music.play('game-music-play');
    if (r.won) { K.sound(SOUND.bell, 0.6); S.banner('<b>You got through the fast water!</b>'); } } }
/* zoom and tricks (HoS 2026-12-18): a right rope he knew quickly zooms him through, and a trick name pops by the boat; never the same twice in a row */
const TRICKS = ['Good steering!', 'Fast and right!', 'Well done!', 'Great!', 'Right place!', 'Nice turn!'];
let lastTrick = -1;
function trick() { if (!R) return; let k; do { k = Math.floor(Math.random() * TRICKS.length); } while (k === lastTrick); lastTrick = k; R.tricks = (R.tricks || 0) + 1;
  const p = W.boatScreen() || { x: innerWidth / 2, y: innerHeight * 0.7 }, d = document.createElement('div'); d.className = 'rv-trick'; d.textContent = TRICKS[k];
  d.style.left = p.x + 'px'; d.style.top = (p.y - 90) + 'px'; document.body.appendChild(d); K.sound('sfx-whoosh-2', 0.4); setTimeout(() => d.remove(), 1200); }
function hint(t) { const h = $('#hint'); if (!h) return; h.hidden = false; h.textContent = t; setTimeout(() => { if (h.textContent === t) h.hidden = true; }, 4500); }
/* review 5: "Show me how" shows the rope itself: 0 to 1 (or 3), its marks, the right place in green, his choice in red */
function ropePic(it, v, pre) {
  if (!it || !it.line) return '';
  const L = it.line, W = 520, x = (val) => 20 + (val - L.lo) / (L.hi - L.lo) * (W - 40), n = Math.round((L.hi - L.lo) / L.tick);
  const r = it.gates.find(q => v && q.key === v.right), c = v && !v.ok && !pre ? it.gates.find(q => q.key === it.chosen) : null, gp = pre && groupsOf(it);
  let g = '', said = 'The rope from ' + L.lo + ' to ' + L.hi + (n <= 40 ? ', ' + n + ' parts' : '');
  /* G-WATER QA FIX (Dot 2026-12-22): before a miss, THIS rope: its parts grouped for the target's bottom (1/4 on twelfths: 4 groups of 3), the way from 0 lit */
  if (gp) { for (let k = 0; k * gp.g < gp.n * Math.ceil(L.hi); k++) { const a = x(L.lo + k * gp.g * L.tick), b = x(L.lo + (k + 1) * gp.g * L.tick); if (b > W - 19) break;
      g += '<rect x="' + a + '" y="44" width="' + (b - a) + '" height="32" rx="6" fill="' + (k % 2 ? '#e8d9b8' : '#f6ecd4') + '"/>'; }
    said += ', cut in groups of ' + gp.g; }
  if (pre && r && L.lo <= 0 && r.v !== 0) { const z = x(Math.max(L.lo, 0)); g += '<line x1="' + z + '" y1="60" x2="' + x(r.v) + '" y2="60" stroke="#f0b429" stroke-width="13" stroke-linecap="round"/>'; said += ', the way from 0 lit'; }
  g += '<line x1="20" y1="60" x2="' + (W - 20) + '" y2="60" stroke="#6b4a2b" stroke-width="5" stroke-linecap="round"/>';
  if (n <= 40) for (let k = 0; k <= n; k++) { const xx = x(L.lo + k * L.tick), big = gp && k % gp.g === 0; g += '<line x1="' + xx + '" y1="' + (big ? 44 : 50) + '" x2="' + xx + '" y2="' + (big ? 76 : 70) + '" stroke="#6b4a2b" stroke-width="' + (big ? 4 : 3) + '"/>'; }
  (L.full || L.marks).forEach(m => { g += '<text x="' + x(m.v) + '" y="98" font-size="22" text-anchor="middle" fill="#1d3550" font-weight="700">' + esc(m.label) + '</text>'; });
  if (c) { g += '<circle cx="' + x(c.v) + '" cy="60" r="11" fill="#c8452f"/><text x="' + x(c.v) + '" y="30" font-size="20" text-anchor="middle" fill="#c8452f" font-weight="700">' + esc(c.label) + '</text>'; said += ', your choice red'; }
  if (r) { g += '<circle cx="' + x(r.v) + '" cy="60" r="12" fill="#2e9b47"/><text x="' + x(r.v) + '" y="' + (c && Math.abs(x(c.v) - x(r.v)) < 70 ? 12 : 30) + '" font-size="20" text-anchor="middle" fill="#2e9b47" font-weight="700">' + esc(r.label) + '</text>'; said += ', the right place green'; }
  return '<svg class="rv-ropepic" viewBox="0 0 ' + W + ' 108" role="img" aria-label="' + esc(said) + '">' + g + '</svg>';
}
/* the target is a plain fraction a/b and the rope's parts are smaller (twelfths for 1/4): group them, g parts to one 1/b */
function groupsOf(it) { const m = /^Steer to (\d+)\/(\d+)\.$/.exec(it.t || ''), L = it.line; if (!m || !L) return null; const n = Math.round(1 / L.tick), b = +m[2];
  return Math.abs(n * L.tick - 1) < 1e-9 && n % b === 0 && n / b > 1 ? { a: +m[1], b: b, n: n, g: n / b } : null; }
function fmtN(x) { return String(+(+x).toFixed(6)).replace('-', '\u2212'); }
/* the steps for THIS rope, from the item itself: the size of a mark, the target counted out (or grouped), then the bank's own rule line */
function ropeSteps(it, pv) {
  const L = it.line, r = L && it.gates.find(q => q.key === pv.right); if (!r) return null;
  const n1 = Math.round(1 / L.tick), frac = /\//.test(pv.right + it.t), out = ['Each mark on this rope is ' + (frac && n1 > 1 && Math.abs(n1 * L.tick - 1) < 1e-9 ? '1/' + n1 : fmtN(L.tick)) + '.'];
  const gp = groupsOf(it);
  if (gp) out.push('1/' + gp.b + ' is ' + gp.g + ' marks.' + (gp.a > 1 ? ' So ' + gp.a + '/' + gp.b + ' is ' + gp.a + ' × ' + gp.g + ' = ' + gp.a * gp.g + ' marks.' : ''));
  else if (it.from) { const k = Math.round((r.v - it.from.v) / L.tick);   /* G-WATER pass 4: adding is a jump from the first number */
    out.push('Start at the light on ' + it.from.label + '.'); if (k) out.push('Count ' + Math.abs(k) + (Math.abs(k) === 1 ? ' mark' : ' marks') + (k > 0 ? ' on.' : ' back.')); }
  else if (L.lo <= 0 && L.hi >= 0) { const k = (r.v - 0) / L.tick; if (Math.abs(k - Math.round(k)) < 1e-6 && Math.abs(k) >= 1 && Math.abs(k) <= 40) out.push('Count ' + Math.abs(Math.round(k)) + (Math.abs(Math.round(k)) === 1 ? ' mark' : ' marks') + (k < 0 ? ' to the left of 0.' : ' from 0.')); }
  out.push('This one: ' + pv.rule); return out;
}
/* "Together": the steps that find the place (the size of a mark, what to count), without the answer line */
function togetherSteps(it) { const pv = B.judge(it.lv, it.i, ''), st = ropeSteps(it, pv); const out = (st || []).filter(x => x.indexOf('This one:') !== 0 && !(it.from && x.indexOf('Each mark') === 0));   /* a jump rope: the two jump steps only, so the rope stays in view */
  return out.length ? out : HP.steps(it.lv).slice(0, 2); }
function howTo(it, after, v) {
  W.pause(true);
  const w = $('#why'); w.hidden = false; w.className = 'rv-why';
  /* the same mistake twice: teach that mistake, then this rope worked out (its own rule line) */
  const pre = !v && it.ok == null, pv = pre ? B.judge(it.lv, it.i, '') : v;
  if (pre) { it.helped = true; S.paid = true; }   /* QA FIX: help showed the place, so this rope pays nothing and does not count; a fresh one like it follows */
  const tk = v && v.slip ? HP.teach(it.lv, v.slip) : null, own = pre ? ropeSteps(it, pv) : null, lines = tk ? tk.concat(['This one: ' + v.rule]) : own || HP.steps(it.lv);
  w.innerHTML = '<h3>' + (it.watch && pre ? 'Watch me' : 'How to do it') + '</h3>' + ropePic(it, pv, pre) + '<ol>' + lines.map(s => '<li>' + HP.nums(s) + '</li>').join('') + '</ol>' +
    (it.watch && pre ? '<p class="rv-watchgo">Now steer to that place on the rope.</p>' : '') + (FROM && after && R && R.sendBack ? '<div class="rv-whygo"><button class="rv-plain" id="tolesson">Back to the lesson</button>' + go('Next rope', 'gotit') + '</div>' : '<div class="rv-whygo">' + go('Got it', 'gotit') + '</div>');
  SP((it.watch && pre ? 'Watch me. ' : '') + lines.join(' ') + (it.watch && pre ? ' Now steer to that place on the rope.' : '')); setTimeout(() => { const g = $('#gotit'); if (g) try { g.focus({ preventScroll: true }); } catch (e) {} }, 0);
  $('#gotit').onclick = () => { K.hush(); w.hidden = true; if (!(R && R.paused)) W.pause(false); if (after) after(); };
  const tl = $('#tolesson'); if (tl) tl.onclick = backToLesson;
}
function choose(lane) {
  if (!armed || !cur || !W.gatesUp() || cur.ok != null) return;
  const keys = W.keys(), it = cur, chosen = keys[lane]; if (chosen == null) return;
  const v = B.judge(it.lv, it.i, chosen);          /* THE JUDGE decides, never the screen */
  armed = false; P.taught = 1; const h = $('#hint'); if (h) h.hidden = true;
  const flew = W.flew && W.flew(), fast = v.ok && !it.again && ((it.t0 && performance.now() - it.t0 < FAST_MS) || flew);   /* fluency: he rowed straight through without stopping */
  if (v.ok && flew && !it.again && R) R.flown++;
  if (fast) setTimeout(() => trick(), 650);
  W.commit(lane, v.ok, keys.indexOf(v.right), fast);
  K.sound(SOUND.glide, 0.35);
  it.ok = v.ok; it.v = v; it.chosen = chosen; it.lane = lane;
}
function spot() { let p = cur && cur.lane != null ? W.screenOf(cur.lane) : W.boatScreen(); const d = document.createElement("div"); p = p || { x: innerWidth / 2, y: innerHeight / 2 };
  d.style.cssText = 'position:fixed;width:2px;height:2px;left:' + p.x + 'px;top:' + p.y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); return d; }
function pressure() {   /* every 3 ropes: toward about 8 of 10 right; only after 4 of his first 5 */
  const a = R.answers; if (a.length < 5 || a.length % 3) return;
  if (a.slice(0, 5).filter(Boolean).length < 4 && !R.pressureOn) return; R.pressureOn = true;
  const last = a.slice(-3).filter(Boolean).length;
  R.pressure = Math.max(0, Math.min(3, R.pressure + (last === 3 ? 1 : last <= 1 ? -1 : 0)));
  W.speed(speedNow());
  if (last === 3 && !P.calm) S.banner('<b>Faster water!</b>', true);
}
/* review 2 (ingredient 7): one surprise each run: the twin rope. Right after the 5th rope, a second rope asks for the SAME place
   by another name (3/4 then 6/8; 9/4 then 2 1/4; 0.5 then 0.50 or 5 tenths; 2/8 + 4/8 then 5/8 + 1/8). An extra rope: it never counts against him. */
function rightV(lv, i) { const x = B.item(lv, i), r = B.judge(lv, i, '').right, g = x.gates.find(g => g.key === r); return g ? g.v : NaN; }
function twin(it) {
  const v = rightV(it.lv, it.i), L = B.level(it.lv), c = L.items.map((_, j) => j).filter(j => j !== it.i && L.items[j].t !== it.t && Math.abs(rightV(it.lv, j) - v) < 1e-9);
  if (!c.length) return;
  R.twin = true; const t = B.item(it.lv, c[Math.floor(Math.random() * c.length)]); t.twin = true;
  R.again.push({ at: R.k, it: t, more: true });
  setTimeout(() => { S.banner('<b>Twin rope!</b> The same place, another name.', true); SP('Twin rope! The same place, another name.'); }, 700);
}
/* ---------- G-WATER-DEPTH (River proof 8) THE LOCK: a second way to use the same skill. The river climbs here. He pours water into the lock
   one mark at a time (and can let one out) until it is at the answer, read on the gauge's marks; the far gate opens only at the level of the river
   above, and the water lifts the boat. The answer is judged by the bank like a rope (the level he set is a channel's number, or no channel at all). */
function lockFits(it) { const L = it && it.line; if (!L || it.from || /biggest|greatest|smallest|%|percent/.test(it.t || '') || Math.abs(L.lo) > 1e-9 || !(L.tick > 0)) return false;
  const max = Math.round((L.hi - L.lo) / L.tick), v = rightV(it.lv, it.i), n = v / L.tick;
  return Math.abs(max * L.tick - (L.hi - L.lo)) < 1e-9 && max >= 4 && max <= 24 && Math.abs(n - Math.round(n)) < 1e-6 && n >= 1.5 && n < max && Math.abs(v - Math.round(v)) > 1e-9; }
function lockItem(it) { const pend = new Set(R.again.filter(a => a.it.lv === it.lv).map(a => a.it.i));   /* never the same question as a rope still to come back */
  if (lockFits(it) && !pend.has(it.i)) return it;
  const L = B.level(it.lv), used = new Set(R.q.filter(x => x.lv === it.lv).map(x => x.i).concat([...pend])), ok = L.items.map((_, j) => j).filter(j => j !== it.i && !used.has(j) && lockFits(B.item(it.lv, j)));
  if (!ok.length) ok.push(...L.items.map((_, j) => j).filter(j => j !== it.i && !pend.has(j) && lockFits(B.item(it.lv, j))));   /* a small bank: one already in the run, never one still to come back */
  if (!ok.length) return null; const t = B.item(it.lv, ok[Math.floor(Math.random() * ok.length)]); t.review = it.review; return t; }
let lockDec = false;   /* a decimal rope: the lock speaks in decimals (0.1, 1.2), never 12/10 */
function stepWord(tk) { if (lockDec) return fmtN(tk); const d = Math.round(1 / tk); return d > 1 && Math.abs(d * tk - 1) < 1e-9 ? '1/' + d : fmtN(tk); }
function levelText(n, tk) { if (lockDec) return fmtN(Math.round(n * tk * 1000) / 1000); const d = Math.round(1 / tk); return d > 1 && Math.abs(d * tk - 1) < 1e-9 ? fracText(n, d) : fmtN(Math.round(n * tk * 1000) / 1000); }
function fracText(n, d) { if (n % d === 0) return String(n / d); return n > d ? Math.floor(n / d) + ' ' + (n % d) + '/' + d : n + '/' + d; }   /* 7/4 is said and shown as 1 3/4, as the bank writes it */
function lockTurn(it) { const run = R, L = it.line, tk = L.tick, need = Math.round(rightV(it.lv, it.i) / tk);
  lockDec = /\./.test(B.judge(it.lv, it.i, '').right);
  const first = !P.lockT; it.lock = true; if (first) { it.lockTog = true; it.helped = true; S.paid = true; }   /* the first lock ever: Together (the steps on the card; it does not count) */
  cur = it; armed = false; S.item(); hud();
  const p0 = HP.prompt(it), sw = x => x.replace(/^Steer to the answer:|^Steer to the one equal to|^Steer to/, 'Fill the lock to').replace(/ as a (decimal|fraction|percent)(?=\W*$)/, ''),   /* plain words: "Fill the lock to 2/3.", never "to the one equal to" */ html = sw(p0.html), sayL = sw(p0.say);
  const tog = first ? ['Each mark is ' + stepWord(tk) + '.', 'Pour ' + need + (need === 1 ? ' mark.' : ' marks.') + ' Count them on the gauge.'] : null;
  card('<div class="rv-q"><div class="rv-qt"><small>' + (first ? 'Together: the lock' : 'The lock') + '</small><h2>' + html + '</h2>' +
    (tog ? '<ol class="rv-tog">' + tog.map(x => '<li>' + HP.nums(x) + '</li>').join('') + '</ol>' : '<p class="rv-from rv-lktip">Pour one mark at a time. The far gate opens at the right level.</p>') + '</div>' +
    '<button class="rv-hear" id="hear" aria-label="Hear it again">🔊</button><button class="rv-how" id="how">How to do it</button></div>');
  $('#hear').onclick = () => SP(sayL + (tog ? ' ' + tog.join(' ') : ''));
  $('#how').onclick = () => howTo(it);
  const pad = document.createElement('div'); pad.className = 'rv-lk'; pad.id = 'lockpad';
  pad.innerHTML = '<button class="rv-lkb" id="lkdn" type="button" aria-label="Let one mark of water out">▼ Let out</button><button class="rv-lkb" id="lkup" type="button" aria-label="Pour one mark of water in">Pour ▲</button>' +
    '<button class="st-go rv-lko" id="lkgo" type="button">Open the gate</button>';
  $('.rv-run').appendChild(pad); pad.querySelectorAll('button').forEach(b => { b.disabled = true; });
  R.lockOn = { it, need, tk, run, done: false };
  S.whenQuiet(() => { if (R === run && R.lockOn) SP(sayL + (tog ? ' ' + tog.join(' ') : '') + (first ? '' : ' Pour one mark at a time.')); }, 900, 4000);   /* never over a line still being said (a twin or stage line starts up to 0.7 s late) */
  if (!P.lockTold) { P.lockTold = 1; S.banner('<b>The lock!</b> The river climbs here.', true); }
  W.lock(L, k => { if (R !== run) return;
    if (k === 'ready') { pad.querySelectorAll('button').forEach(b => { b.disabled = false; }); hint('Tap Pour, or press ↑. ↓ lets one out.'); }
    if (k === 'past') { const lp = $('#lockpad'); if (lp) lp.remove(); } });
  $('#lkup').onclick = () => lockStep(1); $('#lkdn').onclick = () => lockStep(-1); $('#lkgo').onclick = () => lockGo(); }
function lockStep(dn) { const o = R && R.lockOn; if (!o || o.done || W.isPaused()) return; const st = W.lockState(); if (!st || !st.ready) return;
  const n0 = st.n, n = W.lockPour(dn); if (n !== n0) K.sound(dn > 0 ? 'sfx-splash-1' : SOUND.glide, 0.35); else if (dn > 0) hint('The lock is full.'); }
function lockGo() { const o = R && R.lockOn; if (!o || o.done || W.isPaused()) return; const st = W.lockState(); if (!st || !st.ready) return;
  o.done = true; const it = o.it, run = o.run, lvl = st.n * o.tk, g = it.gates.find(q => Math.abs(q.v - lvl) < 1e-9);
  const v = B.judge(it.lv, it.i, g ? g.key : ''), ok = !!(g && v.ok);
  const said = 'The lock is at ' + levelText(st.n, o.tk) + '.';
  const vv = Object.assign({}, v, { ok, why: ok ? v.why : said + ' ' + (g ? v.why : v.rule) });
  it.ok = ok; it.v = vv; it.chosen = g ? g.key : null; P.taught = 1;
  const lp = $('#lockpad'); if (lp) lp.querySelectorAll('button').forEach(b => { b.disabled = true; });
  if (ok) { if (it.lockTog) { P.lockT = 1; save(); } W.lockOpen(); S.banner('<b>The gate opens!</b> ' + HP.nums(levelText(st.n, o.tk)) + ' is the level of the river above.', true); R.lockOn = null; passedRope(true, true); return; }
  K.sound(SOUND.miss, 0.35); W.lockSet(o.need); S.banner('<b>Not yet.</b> ' + HP.nums(said), true);
  setTimeout(() => { if (R !== run) return; W.lockOpen(); }, 1200); R.lockOn = null; passedRope(false, true); }
addEventListener('keydown', e => { const o = R && R.lockOn; if (!o || o.done || (e.target.closest && e.target.closest('input,textarea'))) return;
  const up = e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.code === 'Numpad8', dn = e.key === 'ArrowDown' || e.key === 's' || e.key === 'S' || e.code === 'Numpad2';
  const go = (e.key === ' ' || e.key === 'Enter' || e.code === 'Numpad5') && !(e.target.closest && e.target.closest('button'));
  if (up || dn || go || e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.code === 'Numpad4' || e.code === 'Numpad6') { e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return; if (up) lockStep(1); else if (dn) lockStep(-1); else if (go) lockGo(); } }, true);
function passedRope(ok) {
  const it = cur; if (!it || !R) return;
  const counts = !it.again && !it.more && !it.helped;
  if (!it.watch) R.decs = (R.decs || 0) + 1;   /* G-WATER-9 pace: a choice he made (never an idle let-go, never a Watch me) */
  if (counts) { R.asked++; R.answers.push(ok ? 1 : 0); const sc = R.st[R.stg] = R.st[R.stg] || [0, 0]; sc[1]++; if (ok) sc[0]++; }
  if (it.helped && !it.again && !it.more && !it.subbed) { it.subbed = true;   /* a comparable fresh rope takes its place, and that one counts */
    const L = B.level(it.lv), inRun = new Set(R.q.filter(x => x.lv === it.lv).map(x => x.i)), same = L.items.map((_, i) => i).filter(i => i !== it.i && !inRun.has(i) && B.item(it.lv, i).kind === it.kind);
    const pool = same.length ? same : L.items.map((_, i) => i).filter(i => i !== it.i), j = pool[Math.floor(Math.random() * pool.length)];
    R.again.push({ at: R.k + 1, it: B.item(it.lv, j), sub: true }); }
  if (it.rescue) { if (counts) R.resN++; if (ok) { if (counts) R.res++; setTimeout(() => { if (R) say(PIC.keeper, it.helped ? 'He is safe. Next time, find him with no help.' : 'You got him! He is on the boat.'); }, 700);
    if (counts) setTimeout(() => { if (R) { S.banner('<b>Rescued!</b> ' + R.res + ' of ' + rapidsN() + ' men are on the boat.', true); K.sound('game-sfx-sparkle', 0.5); } }, 1300); }   /* G-WATER-9: every rescue is counted out loud on the screen */
    else setTimeout(() => { if (R) say(PIC.keeper, 'He was at the other place. He waits for the next rope.'); }, 700); }   /* a rescue only counts when he found the place himself */
  if (ok && it.together) { P.lvT = P.lvT || {}; P.lvT[it.lv] = 1; save(); setTimeout(() => { if (R) { S.banner('<b>Now you!</b> No help this time.', true); SP('Now you! No help this time.'); } }, 500); }
  if (ok) {
    if (counts) R.right++;
    if (counts && !it.watch) (R.got = R.got || []).push(it);   /* right ropes, for the old-rope cargo check after a fork */
    R.streak++; R.best = Math.max(R.best, R.streak); P.ropes++;
    S.right(spot()); K.sound(SOUND.right, 0.6); K.music.level(R.streak); setTimeout(hud, 460);
    if (R.streak === 5 && has('bell')) { K.sound(SOUND.bell, 0.5); S.banner('<b>Ding!</b> 5 in a row', true); }
    if (counts) { pressure(); rapidsStep(true); }
    if (counts && R.asked === 5 && !R.twin) twin(it);
    else if (!it.watch && R.asked < RUN && !(counts && R.asked === SURGE_AT && !R.surged) && echoPlan(it)) R.echoAt = it;   /* G-WATER-9 the cargo check: a quick second choice after every right rope (it replaces the old one-crate job) */   /* the surge brings its own crate (rev1 MUST 4) */
    if (!P.calm && W.fastWater && R.asked < RUN && !(R.crate && R.crate.it === it && Math.random() < 0.5)) setTimeout(() => { if (R && W.fastWater() && !P.fastTold) { P.fastTold = 1; hint('Your right answer opened fast water. Steer into it!'); } }, 200);   /* G-WATER pass 2: a right answer drives the boat: fast water opens to one side */
    if ((!R.crate || R.crate.it !== it) && R.echoAt !== it) { if (R.stg !== 2 && !P.calm && !(R.rapids && !R.rapids.done) && R.asked < RUN && Math.random() < 0.75) setTimeout(() => { const n = R && W.rocks ? W.rocks(rockKind()) : R && W.snag() ? 1 : 0; if (n) { R.rocks += n; if (!P.rockTold) { P.rockTold = 1; hint(n > 1 ? 'Rocks! Find the way between them.' : 'A rock! Steer around it.'); } } }, 300); }   /* between ropes: rocks to steer around (no score); the formation changes as the run goes on */
    const run = R; save(); tag();
    if (counts && R.asked === SURGE_AT && !P.calm && !R.surged && !R.rapids) return surge(() => { if (R === run) whenClear(next); });   /* danger between ropes: never while a rope waits */
    if (counts && (R.asked === 2 || R.asked === 4 || R.asked === 8) && !R.rapids) setTimeout(() => { if (R === run) bankLine(); }, 700);
    if (counts && R.asked >= 3 && R.asked <= 9 && !R.gulled && !P.calm && W.gull && Math.random() < 0.45) setTimeout(() => { if (R === run && W.gull()) R.gulled = 1; }, 1200);   /* the gull steals Reb Mendel's lunch, once a run */
    if (R.echoAt === it) { R.echoAt = null; setTimeout(() => { if (R === run) echo(it); }, 450); return; }
    setTimeout(() => { if (R === run) whenClear(next); }, 380);   /* after the rocks (300 ms) are on the water, so the rope rises behind them */   /* rapids mission: less dead time between ropes */
    return;
  }
  /* a miss: the boat scraped the shallows; one line why, with the rope showing every channel's place */
  if (!it.again) P.miss[it.lv] = (P.miss[it.lv] || 0) + 1;
  R.streak = 0; S.wrong(spot()); if (counts && W.rivalGain) W.rivalGain(8); K.music.level(0); setTimeout(hud, 160);
  if (counts) { pressure(); rapidsStep(false); }
  const slip = it.v.slip || 'other'; R.slips[it.lv + ':' + slip] = (R.slips[it.lv + ':' + slip] || 0) + 1;
  P.slips = P.slips || {}; P.slips[it.lv + ':' + slip] = (P.slips[it.lv + ':' + slip] || 0) + 1;   /* which look-alike caught him, kept for the teacher's view (F-LOOP F7 reads it) */
  R.sendBack = R.slips[it.lv + ':' + slip] >= 2;   /* the same mistake twice: the teaching for that mistake (F4 lands later in game-kit) */
  if (!it.again) {   /* the same rope 2 later, then a new one like it 6 later */
    const L = B.level(it.lv), inRun = new Set(R.q.filter(x => x.lv === it.lv).map(x => x.i)), fresh = L.items.map((_, i) => i).filter(i => i !== it.i && !inRun.has(i));
    const j = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : (it.i + 1) % L.items.length;
    R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i) }, { at: R.k + 6, it: B.item(it.lv, j), more: true });
  }
  /* review 3-4: the question stays up while he reads why */
  const run = R, on = () => { if (R === run) { W.free(); const c = $('#card'); if (c) c.style.visibility = ''; setTimeout(() => { if (R === run) whenClear(next); }, 1300); } };
  const line = it.v.why;
  K.miss({ line, go: R.sendBack ? 'Show me how' : 'Next rope', onGo: R.sendBack ? () => howTo(it, on, it.v) : on, howTo: R.sendBack ? null : (h) => { h.close(true); howTo(it, on, it.v); } });
  save(); tag();
}
/* ---------- HUMOR, DANGER, SUSPENSE (Meir 2026-12-22: "sudden rapids, a creaking bridge with a safe way out") ----------
   Between ropes only (never while a rope waits for his choice): once a run the water turns white with no warning, he holds on (a crate
   may come down in it: the same academic catch), then it calms. In the fast water the old rope creaks and the keeper says the right
   channel is the safe way through. The river's people say warm, funny things, never about a miss. Calm water: no sudden rapids. */
const SURGE_AT = 4;   /* G-WATER rapids mission: the flood surge opens stage 2 */ //   /* after the 6th rope: the middle of the run, before the fast water at the end */
const FUN = {
  surge: ['Sudden rapids! Hold the boat steady!', 'White water! Keep steering!', 'Whoa! The water is so fast!'],
  surgeOut: ['Whew! You got through the rapids!', 'The water is calm again.', 'That was fast water! Keep going.'],
  splash: [[PIC.boy, 'Splash! Now the keeper is all wet!'], [PIC.keeper, 'Splash! I wanted a bath, but not now!'], [PIC.boy, 'Whee! Can I ride next time?']],   /* rev2 SHOULD 3: one laugh in the rapids */
  rock: ['Bonk! That rock did not move. Rocks never do!', 'Oops! Hello, rock. Goodbye, rock!', 'Bump! Steer around the next one.'],
  creak: ['Creak! The old rope groans. Find the safe channel.', 'Hear the rope creak? The right channel is safe.'],
  bank: [[PIC.keeper, 'My hat almost blew into the river!'], [PIC.men, 'We cheer so loud, the fish can hear!'], [PIC.boy, 'I rowed once. I went in circles!'], [PIC.keeper, 'The ducks say you row better than me.'], [PIC.men, 'Look! The shul is getting closer!'], [PIC.boy, 'Can I ride next time? Please?'], [PIC.keeper, 'A fish jumped! I think it was cheering.'], [PIC.men, 'Our shul will be so happy!'], [PIC.boy, 'I counted the ropes. You are fast!'], [PIC.keeper, 'I sneezed and scared a duck. Oops!']]
};
FUN.rival = {   /* Reb Mendel the timber man: warm and funny, never about a wrong answer */
  start: ['Race you to the harbour, Yossi!', 'My logs and I will get there first!', 'Ready? Row, row, row!'],
  passed: ['Hey! You passed me! Nice rowing!', 'Wow, you are fast! My logs are too heavy.', 'You are ahead! I need longer oars.'],
  lost: ['Excuse me! Logs coming through!', 'I am ahead now. Catch me if you can!', 'Here I go! Keep rowing, Yossi!'],
  bump: ['Bump! Sorry, Yossi!', 'Oops! Boats are not for hugging!'],
  gull: ['Hey! That gull took my lunch!', 'Come back, gull! That is my sandwich!', 'The gull wants my lunch more than I do!'] };
FUN.fast = ['Fast water! Zoom!', 'You found the fast water!', 'Whoosh! Your right answer made you fast!', 'Fast water! Look at you go!'];
const ROCKS = { early: ['one'], mid: ['one', 'pair', 'slalom'], late: ['pair', 'slalom', 'chicane'] };
function rockKind() { const pool = R.asked < 3 ? ROCKS.early : R.asked < 7 ? ROCKS.mid : ROCKS.late; let k; do { k = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && k === R.lastRock); R.lastRock = k; R.forms = R.forms || {}; R.forms[k] = (R.forms[k] || 0) + 1; return k; }
const lastFun = new Map();
function pick(a) { let x; do { x = a[Math.floor(Math.random() * a.length)]; } while (a.length > 1 && x === lastFun.get(a)); lastFun.set(a, x); return x; }   /* never the same line twice in a row */
function say(pic, line) {   /* a short bubble at the river's edge; aria-live, never spoken over a rope's question */
  if (!R || !line || W.gatesUp()) return;
  if (pic === PIC.mendel && cur && cur.rescue && cur.ok == null) return;   /* REV-GORGE-2: his barge is hidden on a rescue rope, so he says nothing */ const old = document.querySelector('.rv-say'); if (old) old.remove();
  const d = document.createElement('div'); d.className = 'rv-say'; d.setAttribute('role', 'status'); d.setAttribute('aria-live', 'polite');
  d.innerHTML = '<img src="' + pic + '" alt=""><p>' + esc(line) + '</p>'; document.body.appendChild(d);
  const cd = document.getElementById('card'); if (innerWidth <= 600 && cd) { const r = cd.getBoundingClientRect(); if (r.height) d.style.top = Math.round(r.bottom + 8) + 'px'; }   /* rev2 SHOULD 1: on a phone, always below the question card, never on it */
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 400); }, 2800);
  const gone = setInterval(() => { if (!d.isConnected) return clearInterval(gone); if (W.gatesUp()) { d.remove(); clearInterval(gone); } }, 100); }   /* never up while a rope waits for him */
function bankLine() { const b = pick(FUN.bank); say(b[0], b[1]); }
function surge(then) {   /* the sudden rapids: about 5 seconds of white water between ropes, then calm */
  R.surged = 1; R.surges = (R.surges || 0) + 1; const run = R, it = cur;
  K.sound('sfx-splash-2', 0.7); W.rapids(true, false); S.banner('<b>' + pick(FUN.surge) + '</b>', true);
  setTimeout(() => { if (R === run && !R.forking) { const f = pick(FUN.splash); say(f[0], f[1]); } }, 2600);   /* a laugh in the white water (rev2 SHOULD 3) */
  setTimeout(() => { if (R === run) then(); }, 1800);   /* G-WATER-10 pace: the white water carries him on to the fork (no 5 s wait first) */
  setTimeout(() => { if (R !== run) return; if (!R.rapids) W.rapids(false); K.sound('sfx-splash-1', 0.5); if (!forkDue() && !R.forking) say(PIC.keeper, pick(FUN.surgeOut)); }, 5200); }   /* REV-RIVER-FLAG-1 SHOULD: no rapids line on top of the fork */
function whenClear(fn) { const t0 = Date.now(); (function wait() { if (!R) return; if (((W.crateAhead ? W.crateAhead() : W.logAhead()) && Date.now() - t0 < 9000) || (document.querySelector('.st-banner') && Date.now() - t0 < 700)) return setTimeout(wait, 150); fn(); })(); }   /* G-WATER-9 flow: rocks never hold the next rope back (it rises behind them); a banner holds it at most 0.7 s */
/* THE SECOND JOB (FOCUS-TRAINING 2.1, review 1: it must be an academic answer): after a right rope, a crate floats down with a number.
   He catches it only if it equals the answer he just steered to (6/8 for 3/4, 0.70 for 0.7, 9/4 for 2 1/4), and steers around a
   look-alike (the rope's own wrong channels). No money: crates are cargo for the shul, counted and kept. */
function sameAs(k) { let m;
  if ((m = /^(\d+) (\d+)\/(\d+)$/.exec(k))) return (+m[1] * +m[3] + +m[2]) + '/' + m[3];
  if ((m = /^(\d+)\/(\d+)$/.exec(k))) return +m[2] * 2 <= 24 ? (+m[1] * 2) + '/' + (+m[2] * 2) : null;
  if ((m = /^\d+\.(\d+)$/.exec(k))) return m[1].length < 3 ? k + '0' : null;
  return null; }
function crate(it) { const right = it.v.right, eqv = sameAs(right), bad = it.keys.filter(k => k !== right);
  const good = eqv && Math.random() < 0.55, label = good ? eqv : bad[Math.floor(Math.random() * bad.length)]; if (!label) return;
  if (W.crate(label, good)) { R.crate = { label, right, good, it };
    card('<div class="rv-q"><div class="rv-qt"><small>Crate coming</small><h2>Catch it only if it is ' + HP.nums(right) + '.</h2></div></div>');   /* the card names the crate job while it floats */
    SP('Catch the crate only if it equals your answer.'); if (!P.crateTold) { P.crateTold = 1; hint('Steer into it, or steer around it: hold left or right.'); } } }
function bumped(hit, good, label) { if (!R) return; const c = R.crate || { right: '' };
  if (hit && good) { R.crates = (R.crates || 0) + 1; P.cargo = (P.cargo || 0) + 1; K.sound('game-sfx-sparkle', 0.5); S.banner('<b>Crate caught!</b> ' + HP.nums(label + ' = ' + c.right), true); }
  else if (hit) { R.crateMiss = (R.crateMiss || 0) + 1; K.sound(SOUND.miss, 0.35); hint(label + ' is not ' + c.right + '. Skip that one.'); }
  else if (good) hint(label + ' was ' + c.right + '. Catch it next time!');
  else { R.skips = (R.skips || 0) + 1; S.banner('<b>Right! You let it go by.</b>', true); }
  save(); tag(); }

/* G-WATER-DEPTH (proof 8) THE HARBOUR: at the dock he puts the crates of the run's right answers up on the harbour wall, each one at
   its place on the wall's measured line (only the whole numbers are written there). No money: the crates are cargo for the shul. */
function denV(v) { for (let d = 1; d <= 12; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; }
function lcm(a, b) { const g = (x, y) => (y ? g(y, x % y) : x); return a / g(a, b) * b; }
function harbourPlan(gl) { const got = gl || (R && R.got) || [], seen = new Set(), c = [];
  got.forEach(it => { const v = rightV(it.lv, it.i), label = B.judge(it.lv, it.i, '').right, d = denV(v);
    if (!(v > 0) || !d || d === 1 || v > 3 || seen.has(String(v))) return; seen.add(String(v)); c.push({ v, label, d }); });
  const tall = innerWidth / innerHeight < 0.8; let best = null;
  for (let s = 0; s < c.length; s++) { const pick = [c[s]];
    for (let j = 0; j < c.length && pick.length < 3; j++) { if (j === s) continue; const t = pick.concat([c[j]]), L = t.reduce((m, x) => lcm(m, x.d), 1), hi = Math.max(1, Math.ceil(Math.max(...t.map(x => x.v)) - 1e-9)), n = hi * L;
      const gap = Math.max(2, Math.ceil(n * (tall ? 0.24 : 0.11))), ks = t.map(x => Math.round(x.v * L)).sort((a, b) => a - b);
      if (L <= 12 && n <= 24 && ks.every((k, q) => !q || k - ks[q - 1] >= gap)) pick.push(c[j]); }
    if (pick.length >= 2 && (!best || pick.length > best.length)) best = pick; }
  if (!best) return null; const L = best.reduce((m, x) => lcm(m, x.d), 1), hi = Math.max(1, Math.ceil(Math.max(...best.map(x => x.v)) - 1e-9));
  return { L, n: hi * L, line: { lo: 0, hi, tick: 1 / L }, crates: best.map(x => ({ label: x.label, k: Math.round(x.v * L) })) }; }
function harbourTurn(pl) { const run = R; R.hb = { pl, i: 0, first: 0, run, busy: false, missed: false }; if (W.rival) W.rival(false);
  W.harbour(pl.line, pl.n); const touchy = matchMedia('(pointer: coarse)').matches;
  card('<div class="rv-q"><div class="rv-qt"><small>The harbour</small><h2 id="hbq"></h2><p class="rv-from rv-hbhow">' + (touchy ? 'Tap its place on the wall. Or use ◀ ▶.' : 'Tap its place on the wall. Or use ← →. ↑ ↓ jump 1 whole.') + '</p></div></div>'); const c = $('#card'); if (c) c.style.visibility = '';
  const pad = document.createElement('div'); pad.id = 'hbpad'; pad.className = 'rv-lk';
  pad.innerHTML = '<button class="rv-lkb" id="hbl" type="button" aria-label="Move the crate back one mark">◀ Back</button><button class="rv-lkb" id="hbr" type="button" aria-label="Move the crate on one mark">On ▶</button><button class="st-go rv-lko" id="hbgo" type="button">Put it here</button>';
  ($('.rv-run') || document.body).appendChild(pad); const bo = document.getElementById('boost'); if (bo) bo.remove(); $('#hbl').onclick = () => hbStep(-1); $('#hbr').onclick = () => hbStep(1); $('#hbgo').onclick = () => hbGo();
 SP('The harbour! Put each crate in its place. Put ' + pl.crates[0].label + ' on the wall.'); hbNext(); }
function hbNext(say) { const h = R && R.hb; if (!h) return; const cr = h.pl.crates[h.i]; if (say) SP('Put ' + cr.label + ' on the wall.');
  const q = $('#hbq'); if (q) q.innerHTML = 'Put ' + HP.nums(cr.label) + ' on the wall.' + (h.missed ? '<span class="rv-hbtip">Each mark is ' + HP.nums(/\./.test(cr.label) ? fmtN(Math.round(1000 / h.pl.L) / 1000) : '1/' + h.pl.L) + '.</span>' : '');
  W.hbHook(cr.label, 0); h.busy = false; }
function hbStep(dk) { const h = R && R.hb; if (!h || h.busy || W.isPaused()) return; W.hbMove(dk); K.sound('sfx-tick', 0.25); }
function hbGo() { const h = R && R.hb; if (!h || h.busy || W.isPaused()) return; const st = W.hbState(); if (!st || !st.hook) return; h.busy = true;
  const cr = h.pl.crates[h.i], at = st.k, ok = at === cr.k, i = W.hbDrop(), L = h.pl.L, run = h.run;
  const dec = /\./.test(cr.label), spot = at === 0 ? '0' : at % L === 0 ? String(at / L) : dec ? fmtN(Math.round(at / L * 1000) / 1000) : fracText(at, L), unit = dec ? fmtN(Math.round(1000 / L) / 1000) : '1/' + L;
  if (ok) { h.first++; P.hb = P.hb || { runs: 0, best: 0 }; P.hb.wall = (P.hb.wall || 0) + 1; save(); K.sound('game-sfx-sparkle', 0.5); S.banner('<b>Right!</b> ' + HP.nums(cr.label) + ' goes there.', true); h.say = 'Right! ' + cr.label + ' goes there.'; }
  else { h.missed = true; K.sound(SOUND.miss, 0.35); S.banner('<b>Not there.</b> That spot is ' + HP.nums(spot) + '.', true); h.say = 'Not there. That spot is ' + spot + '. Each mark is ' + unit + '. ' + cr.label + ' is ' + cr.k + ' marks.';
    setTimeout(() => { if (R !== run) return; W.hbFix(i, cr.k); }, 900); }
  S.speakThen(HP.spoken(h.say), () => { if (R !== run) return; h.i++; if (h.i < h.pl.crates.length) return hbNext(true);
    const all = h.pl.crates.length; P.hb = P.hb || { runs: 0, best: 0 }; P.hb.runs++; const isBest = h.first > P.hb.best; P.hb.best = Math.max(P.hb.best, h.first); save();
    const lp = $('#hbpad'); if (lp) lp.remove(); S.banner('<b>The cargo is on the wall!</b> ' + h.first + ' of ' + all + ' right the first time.' + (isBest && P.hb.runs > 1 ? ' A new best!' : ''), true);
    S.speakThen(HP.spoken('The cargo is on the wall! ' + h.first + ' of ' + all + ' right the first time.'), () => { if (R !== run) return; R.hb = null; W.hbOff(); finish(); }, { min: 2600 }); }, { min: ok ? 1100 : 2400 }); }
addEventListener('pointerdown', e => { const h = R && R.hb; if (!h || h.busy || W.isPaused() || (e.target && e.target.closest && e.target.closest('button,.rv-q,.gk-miss'))) return;
  const k = W.hbPick(e.clientX, e.clientY); if (k != null) K.sound('sfx-tick', 0.25); });
addEventListener('keydown', e => { const h = R && R.hb; if (!h) return; if (e.target.closest && e.target.closest('input,textarea')) return;
  const l = e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.code === 'Numpad4', r = e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D' || e.code === 'Numpad6';
  const go = (e.key === ' ' || e.key === 'Enter' || e.code === 'Numpad5') && !(e.target.closest && e.target.closest('button'));
  const up = e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.code === 'Numpad8', dn = e.key === 'ArrowDown' || e.key === 's' || e.key === 'S' || e.code === 'Numpad2';
  if (l || r || go || up || dn) { e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat && go) return; if (l) hbStep(-1); else if (r) hbStep(1); else if (up) hbStep(h.pl.L); else if (dn) hbStep(-h.pl.L); else if (go) hbGo(); } }, true);   /* ↑ ↓ jump one whole (L marks): a whole on the wall is L marks */
function finish() {
  /* MONDAY 2026-12-22 (G-WATER): the run ends at the dock: the shul close, the boat glides in, then the payoff */
  if (R && !R.docked && W.arrive) { const run = R; R.docked = true; R.raceEnd = W.race ? W.race() : null; cur = null; armed = false; const c = $('#card'); if (c) c.style.visibility = 'hidden'; hint('The dock! The shul is right there.');
    SP('The dock! The shul is right there.'); W.arrive(() => { if (R === run) finish(); }); return; }
  if (R && R.docked && !R.hbDone && W.harbour) { R.hbDone = 1; const pl = harbourPlan(); if (pl) return harbourTurn(pl); }
  if (R && R.stg && !R.starDone) { R.starDone = 1; stageStar(R.stg); }
  if (W.flood) W.flood(false);
  const r = R, secs = Math.round(W.clock() - r.c0); if (!r.raceEnd && W.race) r.raceEnd = W.race(); if (W.rival) W.rival(false); R = null; cur = null; W.ride(false); W.rapids(false); W.clear(); W.dockOff && W.dockOff(); K.music.stop();
  const n = Math.max(1, r.asked), ok = r.right, need = Math.ceil(PASS * n / RUN), pass = ok >= need, st = ok >= n ? 3 : pass ? 2 : 1, old = P.lv[r.lv] || {};
  const rec = pass && (!old.time || secs < old.time), hadTime = !!old.time;   /* the race: his own best time for this stretch (a passed run only) */
  P.lv[r.lv] = { pass: old.pass || pass, best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, st), time: rec ? secs : old.time };
  if (pass && P.miss[r.lv]) P.miss[r.lv] = Math.max(0, P.miss[r.lv] - 2);
  const won = !!(r.raceEnd && r.raceEnd.lead > 0); if (r.raceEnd) { P.races = (P.races || 0) + 1; if (won) P.raceWins = (P.raceWins || 0) + 1; }
  const today = new Date().toDateString(); if (!P.day || P.day.d !== today) P.day = { d: today, runs: 0 }; P.day.runs++;
  const dayDone = P.day.runs >= DAY_RUNS;
  save();
  const L = B.level(r.lv), gear = GEAR.find(g => g.lv === r.lv && pass && !old.pass);
  const html = '<h2>' + (pass ? 'You passed!' : 'Good run!') + '</h2>' + S.finish(st).replace('</b> on the River', '</b> ropes right') +
    '<p class="rv-res">' + ok + ' of ' + n + ' ropes right on the first try' + (r.best >= 4 ? ' · best: ' + Math.min(r.best, n) + ' in a row' : '') + '.</p>' +
    '<p class="rv-res2">' + (pass ? 'You passed ' + esc(L.name) + '. The boat goes on!' : 'Get ' + need + ' of ' + n + ' right to pass. Ride it again!') + '</p>' +
    '<p class="rv-chal' + (rec ? ' done' : '') + '">' + (rec && hadTime ? '⏱ New best time! ' + clockOf(secs) : rec ? '⏱ Your time: ' + clockOf(secs) + '. Beat it next ride!' : '⏱ Time: ' + clockOf(secs) + (old.time ? ' · your best: ' + clockOf(old.time) : '')) +
      (r.flown ? ' · ropes you rowed right through: ' + r.flown : '') + (r.dodges ? ' · rocks you steered around: ' + r.dodges : '') + '</p>' +
    (r.raceEnd ? '<p class="rv-chal' + (won ? ' done' : '') + '">' + (won ? '🏁 You beat Reb Mendel to the harbour!' : '🏁 Reb Mendel got there first. Race him again!') + (P.raceWins ? ' · races you won: ' + P.raceWins : '') + (r.boosts ? ' · fast water: ' + r.boosts : '') + '</p>' : '') +
    (r.rapids ? '<p class="rv-chal' + (r.rapids.won ? ' done' : '') + '">' + (r.rapids.won ? '✓ You got through the fast water.' : 'The fast water was too hard this time. Try again next run!') + '</p>' : '') +
    '<p class="rv-chal' + (r.stars.length === 3 ? ' done' : '') + '">' + STAGES.map((g, i) => (r.stars.indexOf(i + 1) >= 0 ? '⭐ ' : '☆ ') + (i === 2 && !P.calm ? gorgeOf(r.lv).name : g.name)).join(' · ') + '</p>' +
    (r.resN ? '<p class="rv-chal done">Men you found in the spray on the first try: ' + r.res + ' of ' + r.resN + '</p>' : '') +
    (r.saved ? '<p class="rv-chal done">Crates you saved from the flood: ' + r.saved + (r.fired ? ' · boosts you used: ' + r.fired : '') + '</p>' : '') +
    (r.crates ? '<p class="rv-chal done">Crates for the shul: ' + r.crates + (r.skips ? ' · crates you let go by: ' + r.skips : '') + '</p>' : '') +
    (dayDone && !FROM ? '<p class="rv-chal done">That is today’s river. Well done! Come back tomorrow.</p>' : '') +
    (gear ? '<div class="rv-newgear"><small>You keep</small><b>' + esc(gear.name) + '</b><span>' + esc(gear.what) + '</span></div>' : '');
  const end = () => endCard(r, html, pass, dayDone);
  if (pass) { ui.innerHTML = ''; const pay = PAY[r.lv] || PAY.W4; K.payoff({ bg: pay.bg, focus: pay.focus, alt: pay.alt, who: pay.who,
    line: STORY[r.lv] || 'You passed!', stars: st, go: 'Next', onDone: end }); }
  else { K.sound(SOUND.miss, 0.5); end(); SP('Good run! Get ' + need + ' right to pass. Ride it again!'); }
}
function clockOf(t) { return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
function endCard(r, html, pass, dayDone) {
  if (dayDone && !FROM) { ui.innerHTML = '<div class="rv-end"><div class="rv-endcard">' + html + '<div class="rv-endbtns">' + go('The river') + '</div></div></div>'; $('#go').onclick = map; return; }
  const btns = FROM ? go('Back to the lesson') + '<button class="rv-plain" id="again">' + (pass ? 'Ride on' : 'Ride it again') + '</button>'
    : go(pass ? 'Next' : 'Ride it again') + '<button class="rv-plain" id="tomap">The river</button>';
  ui.innerHTML = '<div class="rv-end"><div class="rv-endcard">' + html + '<div class="rv-endbtns">' + btns + '</div></div></div>';
  if (FROM) { $('#go').onclick = backToLesson; $('#again').onclick = () => start(pass ? nextLevel().id : r.lv); return; }
  $('#go').onclick = () => pass ? map() : start(r.lv);
  $('#tomap').onclick = map;
}
function backToLesson() { K.hush(); window.parent.postMessage('half-done', location.origin); }

/* ---------- input: HE PILOTS THE BOAT (G-WATER 12-22, GAME LOOP FIRST) ----------
   Hold Left / Right (or A / D, or hold the left or right side of the water) to steer; the current pushes the boat, so he keeps
   steering. Up / W rows hard (and on through the next rope); Down / S back-paddles. Space, Enter or the Row button rows on
   through the rope. The channel he is in when he crosses the line before the rope is his answer: no tap and then autopilot. */
const held = { l: 0, r: 0, up: 0, dn: 0, pl: 0, pr: 0 };
function feed() { if (!W) return; W.input((held.r || held.pr ? 1 : 0) - (held.l || held.pl ? 1 : 0), held.up, held.dn); }
const NUMPAD = { Numpad4: 'l', Numpad6: 'r', Numpad8: 'up', Numpad2: 'dn' };   /* G-WATER pass 4: the number pad steers too (4 and 6), 5 rows */
const KMAP = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'dn', s: 'dn', S: 'dn' };
addEventListener('keydown', e => {
  if (!R || !W || (e.target.closest && e.target.closest('input,textarea'))) return;   /* rev1 MUST: a clicked button never takes the steering away */
  const k = NUMPAD[e.code] || KMAP[e.key]; if (k) { e.preventDefault(); held[k] = 1; feed(); return; }
  if ((e.key === ' ' || e.key === 'Enter' || e.code === 'Numpad5') && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); W.row(); }
});
addEventListener('keyup', e => { const k = NUMPAD[e.code] || KMAP[e.key]; if (k) { held[k] = 0; feed(); } });
addEventListener('blur', () => { Object.keys(held).forEach(k => { held[k] = 0; }); feed(); });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && e.detail > 0) b.blur(); });   /* a mouse click lets go of the button, so Space rows again */
const touches = new Map();
function touchFeed() { held.pl = held.pr = 0; touches.forEach(d => { if (d < 0) held.pl = 1; else held.pr = 1; }); feed(); }
$('#world').addEventListener('pointerdown', e => {
  if (!R || !W) return;
  const b = W.boatScreen(); touches.set(e.pointerId, e.clientX < (b ? b.x : innerWidth / 2) ? -1 : 1); touchFeed();
  try { e.target.setPointerCapture(e.pointerId); } catch (x) {}
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => $('#world').addEventListener(t, e => { if (touches.delete(e.pointerId)) touchFeed(); }));
/* the Row button: up while a rope waits for him (or is coming and he has not rowed on) */
setInterval(() => { const r = $('#row'); if (!r || !W) return; const sh = !!(R && ((armed && cur && cur.ok == null) || R.echo) && !W.isPaused() && !W.stats().go);   /* the cargo check rows with the same button */ if (r.hidden === sh) r.hidden = !sh; }, 150);

/* ---------- start ---------- */
(async function () {
  W = await createWorld($('#world'));
  W.onPass(ok => passedRope(ok)); W.onBump(bumped);
  W.onCommit(l => { if (l >= 0) choose(l); });
  if (W.onWave) W.onWave(caught);
  if (W.onFast) {
    W.onFast(hit => { if (!R) return; if (hit) { R.boosts = (R.boosts || 0) + 1; K.sound('sfx-whoosh-2', 0.55); S.banner('<b>' + pick(FUN.fast) + '</b>', true); } else R.boostMiss = (R.boostMiss || 0) + 1; });
    W.onRival(k => { if (!R) return; tag(); if (k === 'passed') { R.overtakes = (R.overtakes || 0) + 1; K.sound('game-sfx-sparkle', 0.4); if (!W.gatesUp()) S.banner('<b>You passed Reb Mendel!</b>', true); }
      if (k !== 'bump' || Math.random() < 0.6) { const now = Date.now(); if (now - (R.rivalSaid || 0) > 6000) { R.rivalSaid = now; say(PIC.mendel, pick(FUN.rival[k])); } } });
    W.onGull(() => { if (!R) return; R.gulls = (R.gulls || 0) + 1; say(PIC.mendel, pick(FUN.rival.gull)); });
  }
  W.onSnag(k => { if (!R) return;
    if (k === 'rock') { R.bumps++; K.sound(SOUND.miss, 0.25); if (!P.calm && Math.random() < 0.5) say(PIC.keeper, pick(FUN.rock)); }
    else if (k === 'dodged') { R.dodges++; K.sound('sfx-swish-1', 0.35); if (R.dodges === 1 || R.dodges % 3 === 0) S.banner('<b>Nice steering!</b>', true); }
    else if (k === 'bank') K.sound(SOUND.miss, 0.15); });
  W.onNear(() => { if (!cur || cur.ok != null) return; armed = true; cur.t0 = performance.now(); if (cur.watch && !cur.helped) setTimeout(() => { if (cur && cur.watch && !cur.helped && cur.ok == null && R) howTo(cur); }, 300);   /* Watch me: the rope is in view behind the box */ if (!P.taught) hint(matchMedia('(pointer: coarse)').matches ? 'Hold the left or right side of the water to steer. Then tap Row.' : cur.kind === 'pick' ? 'Steer to the right number. Then row!' : 'Steer to the right place on the rope. Then row!');
    const it = cur, nudge = () => { if (cur !== it || it.ok != null || !R) return; if (!W.isPaused()) { SP(it.say); hint(it.kind === 'pick' ? 'Steer to the right number. Then row.' : 'Steer to the right place. Then row.'); } setTimeout(nudge, 12000); };
    setTimeout(nudge, 12000); });
  window.__river = { pause: (on) => pause(on), W, B, hp: (got) => harbourPlan(got), lf: (lv, i) => lockFits(B.item(lv, i)), er: (lv, i) => { const it = B.item(lv, i); it.v = B.judge(lv, i, ''); const r = echoPlan(it); return r && r.map(p => Object.assign({ rv: numOf(p.right), gv: numOf(p.good), bv: numOf(p.bad), bov: numOf(p.badOf), gs: shapeOf(p.good), bs: shapeOf(p.bad), bov: p.badOf == null ? numOf(p.bad) : numOf(p.badOf) }, p)); }, ep: (lv, i) => { const it = B.item(lv, i); it.v = B.judge(lv, i, ''); const p = echoPair(it); return p && Object.assign({ rv: numOf(p.right), gv: numOf(p.good), bv: numOf(p.bad), bov: numOf(p.badOf) }, p); }, gm: (lv, i) => { const it = B.item(lv, i), was = R.lv; R.lv = lv; gorgeMarks(it); R.lv = was; return { t: it.t, kind: it.kind, show: gorgeOf(lv).show, tick: it.line && it.line.tick, lo: it.line && it.line.lo, hi: it.line && it.line.hi, marks: it.line ? it.line.marks.map(m => [m.v, m.label]) : [] }; }, state: () => ({ R, cur: cur && { lv: cur.lv, i: cur.i, keys: W.keys(), kind: cur.kind }, armed, P, stage: S.state() }), choose, start, map, title };
  document.body.classList.add('rv-ready');
  const q = new URLSearchParams(location.search), want = B.level(q.get('lv') || '') || B.levels.find(l => l.skill === q.get('skill'));
  if (want) { P.seen = true; save(); start(want.id); } else title();
})();

/* ---------- G-WATER pass 3 review (2026-12-23, session_01JPKZXDSYPw7HZBdZUg2t7c) ----------
   1. Keyboard: focus stays in the box that is open (the miss bar, How to do it, Pause, the end-of-run screen); Tab never reaches the
      HUD or the river behind it (Word Tower QA finding, the same in the River).
   2. Pause (GAMES-2-REBUILD universal features): the Pause button, P, or leaving the tab: the boat, Reb Mendel's barge, the clock and
      his steering stop; a cover hides the rope; Keep going / Escape goes on from the same rope. The break never counts. */
function openBox() { return [].filter.call(document.querySelectorAll('.rv-pause, #why:not([hidden]), .gk-miss, .gk-pay'), b => b.getClientRects().length > 0)[0]; }
addEventListener('keydown', e => {
  const bx = openBox();
  if (e.key === 'Tab' && bx) { const bs = [].filter.call(bx.querySelectorAll('button'), b => !b.disabled && b.getClientRects().length > 0); if (!bs.length) return;
    const i = bs.indexOf(document.activeElement); e.preventDefault(); bs[e.shiftKey ? (i <= 0 ? bs.length - 1 : i - 1) : (i < 0 || i === bs.length - 1 ? 0 : i + 1)].focus(); return; }
  if (!R || !$('.rv-run') || document.querySelector('.gk-pay')) return;
  if (e.key === 'p' || e.key === 'P' || (e.key === 'Escape' && R.paused)) { e.preventDefault(); pause(!R.paused); }
}, true);
document.addEventListener('visibilitychange', () => { if (document.hidden && R && $('.rv-run') && !R.paused) pause(true); });
function pause(on) {
  if (!R || !$('.rv-run') || !!R.paused === !!on || (on && document.querySelector('.gk-pay'))) return;
  R.paused = !!on; Object.keys(held).forEach(k => { held[k] = 0; }); feed();
  if (R.paused) { R.boxPaused = W.isPaused(); W.pause(true); K.hush(); K.music.play(null);
    const d = document.createElement('div'); d.className = 'rv-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Paused');
    d.innerHTML = '<div><h3>Paused</h3><p>Take a break. Your boat waits right here.</p><button class="st-go" id="pzgo">Keep going</button></div>';
    document.body.appendChild(d); $('#pzgo').onclick = () => pause(false); try { $('#pzgo').focus({ preventScroll: true }); } catch (e) {} return; }
  const pz = document.querySelector('.rv-pause'); if (pz) pz.remove();
  if (!R.boxPaused) W.pause(false);   /* an open How to do it keeps the river still until Got it */
  K.music.play('game-music-play'); K.music.level(R.streak || 0);
}
