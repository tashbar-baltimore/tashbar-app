/* v2/app/lab/trail2/game.js: THE TRAIL RIDERS, GAMES 2.0 SLICE (seat G-MOTO, session_01T5wrcnEi6xHWFwsXspDD8g, 2026-12-24).
   Baseline: games/trail at claude/v2-all c3a1431 (+ the MOTO1 placement). Same bank, judge, help and money path; what is new:
   - CONTROLS for every level (Meir Dec 23 2:46-2:53 PM ET): hold → / D / Ride = gas, hold ← / A / Brake = brake, Space / ↑ / Hop = hop,
     T / Enter / numpad + / Turbo = fire a turbo, P / Esc / ⏸ = take a break (everything stops; Resume goes on from exactly there).
   - TURBO he earns and fires: each first-try right answer he did alone (no coached jump, no "How to do it" first) charges one cell (3 at
     most). It burns only on the open trail; when the boards come up it waits, so it never eats his thinking time. Two at once = double.
   - SOUND: the library motor and wind follow his speed (pitch and loudness), drop while a line is spoken, off with the stage's mute.
   - THREE LEVELS THAT PLAY DIFFERENTLY (Meir Dec 23 6:40 PM ET, year-long levels; data in SLICE below):
       R1 Ribbon Ridge (new learner): Zaidy's coached first jump (Watch, then Together), no rocks before jump 3.
       R4 Coin Creek (growing): THE COIN RUN: the sign gives an amount, coins hang over the open trail, he hops to grab them; the coins he
          holds ARE the jump: exactly the amount lands, too little splashes short into the creek, too much flies past the landing.
       H2 Speed Switchbacks (older): COUSIN DOVI races him to the summit farm on the bakery bike at a steady pace. Dovi waits while the
          boards are up, a card is open or he takes a break, so thinking never costs him the race; riding, right answers and the turbos
          they earn put him ahead, idling lets Dovi ride away, a miss costs only the bump.
   Baseline header follows.
   v2/app/games/trail/game.js: THE TRAIL RIDERS (2.0, seat G-MOTO: docs/v2-all/MATH-FINISH-PROMPT.md section 3, plan and decisions in
   docs/v2-all/pieces/G-MOTO-HANDOFF.md). An action game with a story; the practice of the Grade 2 measurement, time and money lessons.
   Story: Zaidy's Tomchei Shabbos boxes must reach the families on the far hills before Shabbos. The storm closed the road; only the
   old trail over the hills is open, a jump at every gap. Before each jump the student works out one problem on the gate's card.
   THE MOVE IS THE MATH: the ramp board he rides IS his answer (TRAILBANK.judge decides, never the screen). The bike takes off with that
   answer's speed: the right one lands on the landing ramp, a smaller one falls short into the sand pit, a bigger one overshoots.
   The look-alike boards are the lesson's own usual mistakes. FOCUS-TRAINING: the second job is the flag after a right jump: hop to grab it
   only if it is the same as the answer he just rode (0 to 7 for 7 inches, 20 after 3 for 3:20, 1 quarter + 3 pennies for 28¢), let a
   look-alike go by. The pressure (the bike creeps toward the ramp while he thinks, rides faster) moves every 3 jumps toward about 8 of 10
   right and starts only after 4 of his first 5; the skill never moves inside a run; "Calm ride" turns the pressure and the flags off.
   Money: only the lesson stage and the server (S.right / S.wrong; GameCore gameRight, gameStreak, gameBest). */
import { createWorld } from './world.js';

const B = window.TRAILBANK, HP = window.TRAILHELP, S = window.STAGE, K = window.GKIT, esc = HP.esc;
const $ = (q) => document.querySelector(q), ui = $('#ui');
const SP = (x) => S.speak(HP.spoken(x));
const DAY_RUNS = 5;   /* FOCUS-TRAINING 2.4: a short daily session that ends on its own */
const KEY = 'trailriders2-lab', RUN = 10, PASS = 8, REVIEW = 2, FAST_MS = 5000, BOSS_N = 3;
const FROM = new URLSearchParams(location.search).get('from') === 'lesson';
let W = null, R = null, cur = null, armed = false;

/* ---------- what he keeps ---------- */
let P = load();
function load() { try { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, miss: {}, seen: false, calm: false, jumps: 0 }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
const GEAR = [   /* earned by passing a level; each one changes the ride */
  { id: 'tires', lv: 'R1', name: 'Knobby tires', what: 'Your bike rides faster between jumps.' },
  { id: 'horn', lv: 'R3', name: 'The trail horn', what: 'It honks when you get 5 in a row.' },
  { id: 'flag', lv: 'R5', name: 'The rider’s flag', what: 'You rode the whole Lower Trail.' },
  { id: 'lamp', lv: 'H2', name: 'The headlamp', what: 'Your bike rides faster between jumps.' },
  { id: 'bell', lv: 'H4', name: 'The summit bell', what: 'You rode the whole High Trail.' }
];
/* THE SLICE: what changes the play in each proof level (the rest of the levels keep the baseline loop, with the new controls) */
const SLICE = {
  R1: { mode: 'coach', tag: 'New rider', what: 'Zaidy shows you the first jump. Then you do one together.', rocksFrom: 2 },
  R4: { mode: 'coins', tag: 'Coin Run', what: 'Grab coins to make the amount. Your coins power the jump!' },
  H2: { mode: 'rival', tag: 'Race Dovi', what: 'Race cousin Dovi to the summit farm. Right answers earn turbos.' }
};
const modeOf = (id) => (SLICE[id] || {}).mode || '';
const CV = { q: 25, d: 10, n: 5, p: 1 }, CNAME = { q: 'quarter', d: 'dime', n: 'nickel', p: 'penny' };
const TURBO_CAP = 3, TURBO_SEC = 2.4;
const has = (g) => { const x = GEAR.find(x => x.id === g); return !!(x && P.lv[x.lv] && P.lv[x.lv].pass); };
const passed = (id) => !!(P.lv[id] && P.lv[id].pass);
const chOf = (id) => B.chapters.find(c => c.levels.indexOf(id) >= 0) || B.chapters[0];
/* two chapters: The Lower Trail (Grade 2) and The High Trail (Grades 6-7); each opens at its own first level */
const curCh = () => B.chapters.find(c => c.id === P.ch) || B.chapters[0];
const nextLevel = (ch) => { const c = ch || curCh(); return c.levels.map(id => B.level(id)).find(l => !passed(l.id)) || B.level(c.levels[c.levels.length - 1]); };
const open = (l) => { if (SLICE[l.id]) return true;   /* the proof levels are open in the lab */
  const c = chOf(l.id), k = c.levels.indexOf(l.id); return k <= 0 || passed(c.levels[k - 1]) || passed(l.id); };
const isBoss = (id) => { const c = chOf(id); return c.levels[c.levels.length - 1] === id; };

/* ---------- the people and places (all from art/, PICTURES ONLY; stand-ins until order MOTO1 arrives) ---------- */
/* /pics/emek-haelah-valley-view.webp /pics/core-math-ops0502-today.webp /pics/core-f-cast-zaidy.webp /pics/moto-zaidy.webp /pics/moto-rider-side.webp /pics/moto-title.webp /pics/moto-map.webp /pics/moto-open-1.webp /pics/moto-open-2.webp /pics/moto-open-3.webp /pics/g2m-coin-quarter.webp
   /pics/g2m-coin-dime.webp /pics/g2m-coin-nickel.webp /pics/g2m-coin-penny.webp /pics/game-tex-planks.webp */
const PIC = { valley: '/pics/emek-haelah-valley-view.webp', boxes: '/pics/core-math-ops0502-today.webp', zaidy: '/pics/moto-zaidy.webp', rider: '/pics/moto-rider-side.webp', title: '/pics/moto-title.webp', map: '/pics/moto-map.webp',
  open1: '/pics/moto-open-1.webp', open2: '/pics/moto-open-2.webp', open3: '/pics/moto-open-3.webp' };   /* Dot's MOTO1 kit (in art/ since 12-21) */
/* /sounds/sfx-launch.mp3 /sounds/game-sfx-wind.mp3 /sounds/sfx-pop-1.mp3 /sounds/sfx-combo-1.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-land.mp3 /sounds/sfx-right-5.mp3 */
const SOUND = { right: 'game-sfx-sparkle', go: 'sfx-whoosh-2', miss: 'game-sfx-soft-miss', horn: 'game-sfx-horn', land: 'game-sfx-stone-2' };   /* /sounds/game-sfx-sparkle.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/game-sfx-horn.mp3 /sounds/game-sfx-stone-2.mp3 /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3 /sounds/game-sfx-soft-miss.mp3 */
const LINE = {   /* Zaidy at the start of each level: what this stretch of trail asks */
  R1: 'Ribbon Ridge! Measure each ribbon in inches.',
  R2: 'Pine Hollow! Now measure in centimeters.',
  R3: 'Clock Tower Hill! Read each clock to 5 minutes.',
  R4: 'Coin Creek! Hop to grab coins. Make the amount on the sign.',
  R5: 'Red Canyon! Make change from one dollar.',
  H1: 'Ratio Ridge! Multiply both rows the same way.',
  H2: 'Speed Switchbacks! Cousin Dovi wants a race. Find the rate for one first.',
  H3: 'Percent Pass! Change the percent to a decimal.',
  H4: 'The Summit! Divide the change by the start.'
};
const STORY = {   /* the payoff line when he passes a level (12 words at most) */
  R1: 'Over Ribbon Ridge! The first boxes are on their way.',
  R2: 'Through Pine Hollow! Three families have their boxes.',
  R3: 'Up Clock Tower Hill, right on time!',
  R4: 'Across Coin Creek! You counted every coin right.',
  R5: 'Every box is home before Shabbos! The whole town thanks you.',
  H1: 'Over Ratio Ridge! The high farms have their boxes.',
  H2: 'Up the switchbacks at a steady speed!',
  H3: 'Through Percent Pass! Every price worked out right.',
  H4: 'On the summit! The mountain town has its Shabbos boxes.'
};
const PAY = {
  R1: { bg: PIC.valley, focus: { x: 30, y: 70, zoom: 1.6 }, alt: 'The green valley below the ridge' },
  R2: { bg: PIC.valley, focus: { x: 60, y: 55, zoom: 1.5 }, alt: 'The fields and pines of the hollow' },
  R3: { bg: PIC.valley, focus: { x: 75, y: 35, zoom: 1.6 }, alt: 'The far hill with the town on top' },
  R4: { bg: PIC.valley, focus: { x: 45, y: 45, zoom: 1.3 }, alt: 'The whole valley in the sun' },
  R5: { bg: PIC.boxes, focus: null, alt: 'Zaidy and the boys with the Shabbos boxes' },
  H1: { bg: PIC.valley, focus: { x: 70, y: 30, zoom: 1.7 }, alt: 'The high fields under the peaks' },
  H2: { bg: PIC.valley, focus: { x: 20, y: 40, zoom: 1.5 }, alt: 'The road winding up the hill' },
  H3: { bg: PIC.valley, focus: { x: 55, y: 30, zoom: 1.4 }, alt: 'The pass between the hills' },
  H4: { bg: PIC.boxes, focus: null, alt: 'Zaidy and the boys with the Shabbos boxes' }
};

/* ---------- screens ---------- */
function go(label, id) { return '<button class="st-go" id="' + (id || 'go') + '">' + esc(label) + '</button>'; }
function title() {
  W.clear(); K.music.stop(); boards(null);
  ui.innerHTML = '<div class="tr-title"><img class="tr-tpic" src="' + PIC.title + '" alt="A boy on a trail bike on a hilltop, the green valley and the hill town below">' +
    '<h1>The Trail Riders</h1><p class="tr-sub">Work out each jump. Ride the right ramp.</p>' + go('Start') + '</div>';
  $('#go').onclick = () => { if (P.seen) return map(); P.seen = true; save(); story(map); };
}
function story(then) {
  K.opening({ title: 'The Trail Riders', music: 'game-music-play', onDone: then, scenes: [
    { bg: PIC.open1, alt: 'Zaidy and three boys pack Shabbos boxes at a long table', line: 'Zaidy packed Shabbos boxes for the families on the hills.', who: [] },
    { bg: PIC.open2, alt: 'A big tree fallen across the muddy road', line: 'The storm closed the road. Only the hill trail is open.', who: [{ pic: PIC.zaidy, alt: 'Zaidy', side: 'left' }] },
    { bg: PIC.open3, alt: 'Zaidy straps the crate of boxes on the bike at the trail gate', line: 'Work out each jump. Then ride the right ramp!', who: [] }
  ] });
}
function stars(n) { return '<span class="tr-stars">' + [1, 2, 3].map(i => '<b class="' + (i <= n ? 'on' : '') + '">★</b>').join('') + '</span>'; }
function map() {
  W.clear(); boards(null); K.music.play('game-music-play');
  const nx = nextLevel(), ch = chOf(nx.id);
  const rest = !FROM && P.day && P.day.d === new Date().toDateString() && P.day.runs >= DAY_RUNS;
  const chs = '<div class="tr-chap" role="group" aria-label="Which trail">' + B.chapters.map(c => '<button class="' + (c === ch ? 'on' : '') + '" data-ch="' + c.id + '" aria-pressed="' + (c === ch) + '">' + esc(c.name) + ' · ' + esc(c.who) + '</button>').join('') + '</div>';
  const path = '<div class="tr-path" aria-label="Your way along the trail">' + ch.levels.map(id => B.level(id)).map(l => '<span class="tr-stop' + (passed(l.id) ? ' done' : '') + (l === nx ? ' here' : '') + '"><i></i><small>' + esc(l.name) + '</small></span>').join('') + '</div>';
  ui.innerHTML = '<img class="tr-mapbg" src="' + PIC.map + '" alt="A painted map of the trail over the hills to the hill town"><div class="tr-map"><div class="tr-mapcard">' + chs + '<h2>' + esc(ch.name) + '</h2>' + path +
    (P.flags ? '<p class="tr-kept">Flags you grabbed: <b>' + P.flags + '</b></p>' : '') +
    '<ol class="tr-levels">' + ch.levels.map(id => B.level(id)).map(l => '<li class="' + (passed(l.id) ? 'done' : open(l) ? 'open' : 'shut') + (l.id === nx.id ? ' here' : '') + '"><button class="tr-lv" data-lv="' + l.id + '"' + (open(l) ? '' : ' disabled') + '>' +
      '<b>' + esc(l.name) + (SLICE[l.id] ? ' <em class="t2-new">' + esc(SLICE[l.id].tag) + '</em>' : '') + '</b><span>' + esc(SLICE[l.id] ? SLICE[l.id].what : l.short) + '</span>' + stars((P.lv[l.id] || {}).stars || 0) + '</button></li>').join('') + '</ol>' +
    '<div class="tr-mapgo">' + (rest ? '<p class="tr-rest">That is ' + DAY_RUNS + ' rides today. The trail opens again tomorrow.</p>' : go('Ride: ' + nx.name)) + '<label class="tr-calm"><input type="checkbox" id="calm"' + (P.calm ? ' checked' : '') + '> Calm ride</label></div>' +
    '<ul class="tr-gear">' + GEAR.filter(g => ch.levels.indexOf(g.lv) >= 0).map(g => '<li class="' + (has(g.id) ? 'on' : '') + '"><b>' + esc(g.name) + '</b><span>' + esc(has(g.id) ? g.what : 'Pass ' + B.level(g.lv).name + ' to earn it.') + '</span></li>').join('') + '</ul></div></div>';
  ui.querySelectorAll('.tr-chap button').forEach(b => { b.onclick = () => { P.ch = b.dataset.ch; save(); map(); }; });
  if (rest) { ui.querySelectorAll('.tr-lv').forEach(b => { b.disabled = true; }); return; }
  $('#go').onclick = () => start(nx.id);
  ui.querySelectorAll('.tr-lv').forEach(b => { b.onclick = () => start(b.dataset.lv); });
  $('#calm').onchange = (e) => { P.calm = e.target.checked; save(); };
}

/* ---------- the run ---------- */
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pickRun(id) {
  const L = B.level(id), c = chOf(id), prev = c.levels.slice(0, c.levels.indexOf(id)).map(x => B.level(x)), nRev = prev.length ? REVIEW : 0, q = [];
  /* every run climbs: plain first, the hardest last (a third of each); inside a step the kinds take turns */
  const tier = [1, 2, 3].map(h => shuffle(L.items.map((_, i) => i).filter(i => (L.items[i].h || 1) === h))), pick = [];
  for (let k = 0; pick.length < RUN - nRev && k < 300; k++) { const t = tier[Math.min(2, Math.floor(k * 3 / (RUN - nRev)))]; if (t.length) pick.push(t.shift()); else { const o = tier.find(x => x.length); if (!o) break; pick.push(o.shift()); } }
  pick.sort((x, y) => (L.items[x].h || 1) - (L.items[y].h || 1)).forEach(i => q.push({ lv: id, i }));
  for (let k = 0; k < nRev; k++) {   /* earlier levels come back, his misses weigh most */
    const w = prev.map(l => ({ l, w: 1 + (P.miss[l.id] || 0) * 3 })), tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, pk = w[0].l;
    for (const x of w) { r -= x.w; if (r <= 0) { pk = x.l; break; } }
    q.splice(2 + k * 4, 0, { lv: pk.id, i: Math.floor(Math.random() * pk.items.length), review: true });
  }
  return q.slice(0, RUN);
}
function start(id) {
  const L = B.level(id); K.hush(); K.mistakes.reset(); P.ch = chOf(id).id;
  const md = modeOf(id), coachNow = md === 'coach' && !P.coachDone;
  R = { md, tb: 0, tbFired: 0, coins: 0, rivalOn: false, lv: id, q: pickRun(id), k: 0, right: 0, asked: 0, again: [], streak: 0, best: 0, answers: [], pressure: 0, flags: 0, skips: 0, boxes: 0, fs: 0, fbest: 0, surAt: 3 + Math.floor(Math.random() * 3), surprised: false, xing: false };
  S.mount({ grower: { label: 'Trail', slots: RUN }, key: 'trail' });
  W.flatOdd(md === 'coins'); W.setMood(id); W.begin(); W.speed(speedNow()); W.rocks(md !== 'coins' && md !== 'coach'); W.rival(md === 'rival', 0); W.rivalHold(true);
  if (coachNow) { const L1 = B.level(id), easy = L1.items.map((x, i) => i).filter(i => (L1.items[i].h || 1) === 1 && L1.items[i].kind === L1.items[0].kind); R.q.unshift({ lv: id, i: easy[1] || 1, coach: 'together' }); R.q.unshift({ lv: id, i: easy[0] || 0, coach: 'watch' }); } K.music.play('game-music-play'); K.music.level(0);
  ui.innerHTML = '<div class="tr-run"><div id="hud"></div><div class="tr-card" id="card"></div><div class="tr-why" id="why" hidden></div><div class="tr-hint" id="hint" hidden></div></div>';
  hud(); boards(null); pads(); pauseBtn(); turboUI();
  card('<div class="tr-intro"><img src="' + PIC.zaidy + '" alt="Zaidy"><p>' + HP.nums(LINE[id] || '') + '</p></div>');
  SP(LINE[id] || '');
  const run = R; setTimeout(() => { if (R === run) next(); }, 2600);
}
function speedNow() { return (P.calm ? 6 : 7 + (R ? R.pressure : 0) * 1.3) + (has('tires') || has('lamp') ? 1.2 : 0); }
function creepNow() { return P.calm || !R || R.md === 'coins' || (cur && cur.coach) ? 0 : [0, 0.45, 0.8, 1.2][R.pressure] || 0; }
function hud() { const h = $('#hud'); if (!h) return; h.innerHTML = S.hud() + '<div class="tr-tag" id="tag"></div>'; S.wire(); tag(); }
function tag() { const t = $('#tag'); if (t && R) t.textContent = (cur && cur.coach ? (cur.coach === 'watch' ? 'Watch Zaidy' : 'Together') : 'Jump ' + Math.min(RUN, R.asked + 1) + ' of ' + RUN) + (R.boxes ? ' · boxes: ' + R.boxes : '') + (R.flags ? ' · flags: ' + R.flags : '');   /* the streak is the stage's own (one count on the screen) */ }
function card(html) { const c = $('#card'); if (c) { c.innerHTML = html; c.style.visibility = ''; } }

/* the three ramp boards, hung on the gate over the trail (on a narrow screen, in a row under the card) */
function boards(it) {
  let b = $('#boards'); if (!it) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'boards'; b.className = 'tr-boards'; document.body.appendChild(b); }
  if (it.coin) b.innerHTML = '<button class="tr-board t2-coinjump" data-i="0" aria-label="Jump with your coins"><span>Jump!</span></button>';   /* never his total: counting his coins is the skill */
  else b.innerHTML = it.boards.map((x, i) => '<button class="tr-board' + (it.coach === 'watch' ? (it.keys[i] === it.coachKey ? ' t2-show' : ' t2-dim') : '') + '" data-i="' + i + '"' + (it.coach === 'watch' && it.keys[i] !== it.coachKey ? ' disabled' : '') + ' aria-label="Ramp ' + (i + 1) + ': ' + esc(HP.spoken(x.key)) + '"><span>' + HP.nums(x.key) + '</span></button>').join('');
  b.querySelectorAll('.tr-board').forEach(x => { x.onclick = () => choose(+x.dataset.i); });
  b.classList.remove('shown'); requestAnimationFrame(() => b.classList.add('shown'));
}
function placeBoards() {
  const b = $('#boards'), g = W && W.gateScreen();
  if (b && g && !b.classList.contains('dock')) {
    const w = Math.min(innerWidth - 16, Math.max(380, (g.r.x - g.l.x) * 1.35)), x = Math.max(8, Math.min(innerWidth - 8 - w, g.c.x - w / 2));
    const cd = $('#card'), cb = cd ? cd.getBoundingClientRect().bottom : 0; b.style.left = x + 'px'; b.style.width = w + 'px'; b.style.top = Math.max(cb + 26, g.c.y - 6) + 'px';
  }
  const f = $('#flag'), fs = W && W.flagScreen();
  if (f) { if (fs) { f.style.left = fs.x + 'px'; f.style.top = fs.y + 'px'; f.hidden = false; } else f.remove(); }
  requestAnimationFrame(placeBoards);
}

function next() {
  if (!R || !$('#why')) return;
  $('#why').hidden = true; W.pause(false);
  let it = null, again = false, more = false;
  const due = R.again.findIndex(a => a.at <= R.k);
  if (due >= 0) { const a = R.again.splice(due, 1)[0]; it = a.it; again = !a.more; more = !!a.more; }
  else if (R.k < R.q.length) { const x = R.q[R.k]; it = B.item(x.lv, x.i); it.review = x.review; it.coach = x.coach; R.k++; }
  else if (R.again.length) { const a = R.again.shift(); it = a.it; again = !a.more; more = !!a.more; }
  else return finish();
  if (!again && !more && R.k === RUN - BOSS_N + 1 && !R.boss) bossStart();
  it.again = again; it.more = more; cur = it; armed = false; S.item(); if (again || it.coach) S.paid = true;   /* a jump that comes back, or one Zaidy coaches, does not pay */
  if (it.coach) { const j = B.judge(it.lv, it.i, ''); it.coachKey = j.right; it.coachRule = j.rule; }   /* Zaidy knows the answer; the page item never holds it */
  if (R.md === 'coins' && it.lv === R.lv && it.kind === 'coins') return coinNext(it, again, more);
  const p = HP.prompt(it), lvl = B.level(it.lv);
  if (R.md === 'coach' && R.asked >= (SLICE[R.lv].rocksFrom || 2)) W.rocks(true);
  if (it.coach) return coachNext(it, p);
  card('<div class="tr-q"><div class="tr-qt"><small>' + esc(again ? 'Again: ' + p.tag : more ? 'One more like it' : it.review ? 'Review: ' + lvl.name : p.tag) + '</small>' + p.html + '</div>' +
    '<div class="tr-qbtns"><button class="tr-hear" id="hear" aria-label="Hear it again">🔊</button><button class="tr-how" id="how">How to do it</button></div></div>');
  $('#hear').onclick = () => SP(p.say);
  $('#how').onclick = () => howTo(it);
  SP(p.say);
  W.speed(speedNow()); W.approach(); boards(null);
  if (!P.rideTold) hint('Hold Ride ▶ (or the → key) to ride. Hop over rocks!');
  const it2 = cur; setTimeout(function idle() { if (cur !== it2 || armed || !R) return; if (W.speedNow() < 0.3 && !W.isPaused()) hint('Hold Ride ▶ to ride.'); else if (!P.rideTold) { P.rideTold = 1; save(); } setTimeout(idle, 6000); }, 6000);
}
/* the canyon: the last jumps of the chapter's last level, in fast water's place: the walls close in, the music rises */
/* review 1 (ingredient 2): every level ends on a rising stretch, the big jumps; the chapter's last level is the canyon */
function bossStart() { const c = isBoss(R.lv); R.boss = { got: 0, miss: 0 }; W.canyon(true); W.speed(speedNow() + 1.5); K.music.play('game-music-boss');
  const top = chOf(R.lv).id === 'c2', nm = top ? 'The summit jumps!' : 'The canyon jumps!';
  S.banner(c ? '<b>' + nm + '</b> ' + BOSS_N + ' big jumps to the town' : '<b>The big jumps!</b> ' + BOSS_N + ' jumps to the next hill'); SP(c ? nm + ' Three big jumps to the town.' : 'The big jumps! Three jumps to the next hill.'); }
function bossStep(ok) { const r = R && R.boss; if (!r || r.done) return; if (ok) r.got++; else r.miss++;
  if (r.got + r.miss >= BOSS_N) { r.done = true; r.won = r.miss === 0; K.music.play('game-music-play'); if (r.won) { K.sound(SOUND.horn, 0.6); W.burst(60); S.banner('<b>You made all the big jumps!</b>'); } } }
/* THE SURPRISE (review 2: one a level): once a run, after a right jump in the middle of the level, an animal steps onto the trail.
   The bike brakes, Zaidy says one funny line, it walks off, and the ride goes on. No question waits on it and it costs no time. */
/* /pics/kabc-pic-goat.webp /pics/kabc-pic-rabbit-cut.webp /pics/kabc-pic-hen-cut.webp /pics/kabc-pic-ducks-cut.webp /pics/kabc-pic-turtle.webp */
const ANIMAL = {
  goat: { pic: '/pics/kabc-pic-goat.webp', size: 2.0, foot: 0.04, banner: 'A goat on the trail!', say: 'A goat on the trail! Excuse me, goat!', after: 'Baa!', sound: 'sfx-animal-goats' },
  rabbit: { pic: '/pics/kabc-pic-rabbit-cut.webp', size: 1.3, foot: 0.1, hop: true, walk: 0.9, banner: 'A rabbit!', say: 'A rabbit! He is faster than my bike!', after: 'Bye, rabbit!' },
  hen: { pic: '/pics/kabc-pic-hen-cut.webp', size: 1.4, foot: 0.1, stay: 2.0, banner: 'A hen on the trail!', say: 'A hen! She is in no hurry at all.', after: 'Thank you, hen!' },
  ducks: { pic: '/pics/kabc-pic-ducks-cut.webp', size: 2.2, foot: 0.32, banner: 'Ducks crossing!', say: 'Ducks! One, two, three. Okay, now we can go.', after: 'Bye, ducks!' },
  turtle: { pic: '/pics/kabc-pic-turtle.webp', size: 1.5, foot: 0.19, stay: 1.8, walk: 3.4, banner: 'A turtle on the trail!', say: 'A turtle! This could take a while.', after: 'Thank you, turtle!' }
};
const SURPRISE = { R1: 'goat', R2: 'rabbit', R3: 'hen', R4: 'ducks', R5: 'turtle', H1: 'goat', H2: 'rabbit', H3: 'hen', H4: 'turtle' };
function surprise() {
  const a = ANIMAL[SURPRISE[R.lv] || 'goat'], run = R;
  if (!W.cross(a.pic, a, () => { if (R !== run) return; R.xing = false; S.banner('<b>' + esc(a.after) + '</b>', true); })) return false;
  R.xing = true; R.surprised = true; S.banner('<b>' + esc(a.banner) + '</b>', true); SP(a.say); if (a.sound) setTimeout(() => K.sound(a.sound, 0.5), 900);
  return true;
}
const TRICKS = ['Big air!', 'Clean landing!', 'Smooth!', 'Right on!', 'Nice jump!', 'Perfect ramp!'];
let lastTrick = -1;
function trick() { if (!R) return; let k; do { k = Math.floor(Math.random() * TRICKS.length); } while (k === lastTrick); lastTrick = k;
  const p = W.bikeScreen(), d = document.createElement('div'); d.className = 'tr-trick'; d.textContent = TRICKS[k];
  d.style.left = p.x + 'px'; d.style.top = (innerWidth < 700 ? p.y + 40 : p.y - 80) + 'px';   /* on a phone, under the bike: never over the boards */ document.body.appendChild(d); setTimeout(() => d.remove(), 1200); }
function hint(t) { const h = $('#hint'); if (!h) return; h.hidden = false; h.textContent = t; setTimeout(() => { if (h.textContent === t) h.hidden = true; }, 4500); }
function howTo(it, after, v) {
  W.pause(true); if (it && it.ok == null) it.helped = true;
  const w = $('#why'); w.hidden = false; w.className = 'tr-why';
  const tk = v && v.slip ? HP.teach(it.lv, v.slip) : null, lines = tk ? tk.concat(['This one: ' + v.rule]) : HP.steps(it.lv);
  w.innerHTML = '<h3>How to do it</h3><div class="tr-whypic">' + HP.prompt(it).html + '</div><ol>' + lines.map(s => '<li>' + HP.nums(s) + '</li>').join('') + '</ol><div class="tr-whygo">' + go(after ? 'Ride on' : 'Got it', 'gotit') + '</div>';
  SP(lines.join(' '));
  $('#gotit').onclick = () => { K.hush(); w.hidden = true; W.pause(false); if (after) after(); };
}
function choose(i) {
  if (!armed || !cur || cur.ok != null || W.isPaused()) return;
  if (cur.coin) return coinJump();
  const it = cur, chosen = it.keys[i]; if (chosen == null) return;
  const v = B.judge(it.lv, it.i, chosen);          /* THE JUDGE decides, never the screen */
  armed = false; P.taught = 1; const h = $('#hint'); if (h) h.hidden = true;
  const bs = document.querySelectorAll('.tr-board'); bs.forEach((x, k) => { x.disabled = true; x.classList.toggle('picked', k === i); });
  it.ok = v.ok; it.v = v; it.chosen = chosen; it.fast = v.ok && !it.again && it.t0 && performance.now() - it.t0 < FAST_MS; snd('go', 0.5);
  W.commit(v.land); K.sound(SOUND.go, 0.4);
}
function spot() { const p = W.bikeScreen(), d = document.createElement('div'); d.style.cssText = 'position:fixed;width:2px;height:2px;left:' + p.x + 'px;top:' + p.y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); return d; }
function pressure() {   /* every 3 jumps: toward about 8 of 10 right; only after 4 of his first 5 */
  const a = R.answers; if (a.length < 5 || a.length % 3) return;
  if (a.slice(0, 5).filter(Boolean).length < 4 && !R.pressureOn) return; R.pressureOn = true;
  const last = a.slice(-3).filter(Boolean).length;
  R.pressure = Math.max(0, Math.min(3, R.pressure + (last === 3 ? 1 : last <= 1 ? -1 : 0)));
  W.speed(speedNow());
  if (last === 3 && !P.calm) S.banner('<b>Faster!</b> The trail speeds up.', true);
}
function reveal(v) {   /* every board shows what it was: the right one green, his red */
  document.querySelectorAll('.tr-board').forEach((x, k) => { const key = cur.keys[k]; x.classList.toggle('right', key === v.right); x.classList.toggle('wrong', key === cur.chosen && !v.ok); });
}
function landed(ok, land) {
  const it = cur; if (!it || !R) return;
  const counts = !it.again && !it.more && !it.coach;
  if (it.coach === 'together') { P.coachDone = 1; save(); }
  if (counts) { R.asked++; R.answers.push(ok ? 1 : 0); }
  W.progress(R.asked / RUN);   /* the town on the hilltop comes nearer with every jump */
  reveal(it.v);
  if (ok) {
    if (counts) { R.right++; R.fs++; R.fbest = Math.max(R.fbest, R.fs); }
    R.streak++; R.best = Math.max(R.best, R.streak); P.jumps = (P.jumps || 0) + 1;
    if (counts && !it.helped && R.tb < TURBO_CAP) { R.tb++; turboUI(true); }   /* earned alone, first try: one turbo cell */
    if (it.coach || !counts) S.paid = true; else S.right(spot()); K.sound(SOUND.right, 0.6); K.music.level(R.streak); setTimeout(hud, 460);
    if (it.fast) trick();
    if (!it.more) W.deliver(); if (!still()) snd('land', 0.5);   /* this family's box: a first-try jump, or the missed jump come back */
    if (R.streak === 3 || R.streak === 6 || R.streak === 10) W.burst(R.streak * 6);   /* a bigger burst at the milestones */
    if (R.streak === 5 && has('horn')) { K.sound(SOUND.horn, 0.5); S.banner('<b>Honk!</b> 5 in a row', true); }
    if (counts) { pressure(); bossStep(true); }
    setTimeout(() => boards(null), 700);
    const sur = counts && !R.surprised && !R.boss && R.asked >= R.surAt && R.asked < RUN - BOSS_N && (() => surprise())();
    if (!sur && !P.calm && it.eq && R.asked < RUN && Math.random() < 0.7) setTimeout(() => flag(it), 500);
    const run = R; save(); tag(); setTimeout(() => { if (R === run) whenClear(next); }, 1500);
    return;
  }
  /* a miss: the bike landed short in the sand or overshot into the rough; one line why, the boards show what each one was */
  if (!it.again && !it.coach) P.miss[it.lv] = (P.miss[it.lv] || 0) + 1;
  R.streak = 0; if (counts) R.fs = 0; if (!it.coach) S.wrong(spot()); snd('bump', 0.6); K.music.level(0); K.sound(SOUND.land, 0.5); setTimeout(hud, 160);
  if (counts) { pressure(); bossStep(false); }
  const slip = it.v.slip || 'other';
  P.slips = P.slips || {}; P.slips[it.lv + ':' + slip] = (P.slips[it.lv + ':' + slip] || 0) + 1;   /* which look-alike caught him, kept for the teacher's view (F-LOOP F7) */
  if (!it.again && !it.coach) {   /* the same jump 2 later, then a new one like it 5 later */
    const L = B.level(it.lv), inRun = new Set(R.q.filter(x => x.lv === it.lv).map(x => x.i)), fresh = L.items.map((_, i) => i).filter(i => i !== it.i && !inRun.has(i) && L.items[i].kind === L.items[it.i].kind);
    const j = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : (it.i + 1) % L.items.length;
    R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i) }, { at: R.k + 5, it: B.item(it.lv, j), more: true });
  }
  const run = R, on = () => { if (R === run) { W.free(); setTimeout(() => { if (R === run) whenClear(next); }, 900); } };
  /* the same mistake twice: the lesson teaches that mistake (F4, GKIT.sameTwice); on its own, our own "How to do it" for it */
  const lv = B.level(it.lv);
  const sent = K.sameTwice(slip, { skill: lv.skill, line: it.v.why, onBack: () => { W.pause(false); on(); },
    fallback: (done) => howTo(it, done, it.v) });
  if (sent) { W.pause(true); save(); tag(); return; }
  K.miss({ line: it.v.why, go: 'Ride on', onGo: on, howTo: (h) => { h.close(true); howTo(it, on, it.v); } });
  save(); tag();
}
function whenClear(fn) { const t0 = Date.now(); (function wait() { if (!R) return; if ((document.querySelector('.st-banner') || $('#flag') || R.xing) && Date.now() - t0 < 9000) return setTimeout(wait, 150); fn(); })(); }
/* THE SECOND JOB: after a right jump, a flag on the trail with the same answer by another name, or a look-alike. Hop to grab it only if it
   is the same as the answer he just rode. No money: flags are kept and counted. */
function flag(it) {
  if (!R) return; const good = Math.random() < 0.55, label = good ? it.eq.good : it.eq.bad;
  if (!W.flag(label, good)) return;
  const f = document.createElement('div'); f.id = 'flag'; f.className = 'tr-flag'; f.hidden = true; f.innerHTML = '<span>' + HP.nums(label) + '</span>'; document.body.appendChild(f);
  R.flag = { label, right: it.v.right };
  card('<div class="tr-q"><div class="tr-qt"><small>Flag ahead</small><p class="tr-qline">Grab it only if it is the same as ' + HP.nums(it.v.right) + '.</p></div></div>');
  SP('Grab the flag only if it is the same as your answer.');
  if (!P.flagTold) { P.flagTold = 1; hint('Tap to hop and grab it. Or let it go by.'); }
}
function passFlag(hit, good, label) { if (!R) return; const c = R.flag || { right: '' }; const f = $('#flag'); if (f) f.remove();
  if (hit && good) { R.flags++; P.flags = (P.flags || 0) + 1; K.sound('game-sfx-sparkle', 0.5); S.banner('<b>Flag!</b> ' + HP.nums(label + ' is ' + c.right), true); }
  else if (hit) { K.sound(SOUND.miss, 0.35); hint(label + ' is not ' + c.right + '. Let that one go by.'); }
  else if (good) hint(label + ' was the same as ' + c.right + '. Grab it next time!');
  else { R.skips++; S.banner('<b>Right! You let it go by.</b>', true); }
  save(); tag(); }

function finish() {
  const r = R, gap = W.rivalGap(); R = null; cur = null; W.clear(); W.canyon(false); W.rival(false); W.clearCoins(); K.music.stop(); boards(null); audio.idle();
  const pk = $('#pads'); if (pk) pk.remove(); const pb = $('#pausebtn'); if (pb) pb.remove();
  if (r.md === 'rival' && gap != null && r.rivalOn) { r.beat = gap < 0; if (r.beat) P.beatDovi = (P.beatDovi || 0) + 1; }
  const n = Math.max(1, r.asked), ok = r.right, need = Math.ceil(PASS * n / RUN), pass = ok >= need, st = ok >= n ? 3 : pass ? 2 : 1, old = P.lv[r.lv] || {};
  P.lv[r.lv] = { pass: old.pass || pass, best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, st) };
  if (pass && P.miss[r.lv]) P.miss[r.lv] = Math.max(0, P.miss[r.lv] - 2);
  const today = new Date().toDateString(); if (!P.day || P.day.d !== today) P.day = { d: today, runs: 0 }; P.day.runs++;
  const dayDone = P.day.runs >= DAY_RUNS;
  save();
  const L = B.level(r.lv), gear = GEAR.find(g => g.lv === r.lv && pass && !old.pass);
  const html = '<h2>' + (pass ? 'You passed!' : 'Good ride!') + '</h2>' + S.finish(st) +
    '<p class="tr-res">' + ok + ' of ' + n + ' jumps right on the first try' + (r.fbest >= 4 && r.fbest < ok ? ' · best: ' + r.fbest + ' first tries in a row' : '') + '.</p>' +
    (r.boxes ? '<p class="tr-res2">Shabbos boxes you brought home: <b>' + r.boxes + '</b></p>' : '') +
    '<p class="tr-res2">' + (pass ? 'You passed ' + esc(L.name) + '. The boxes go on!' : 'Get ' + need + ' of ' + n + ' right to pass. Ride it again!') + '</p>' +
    (r.boss ? '<p class="tr-chal' + (r.boss.won ? ' done' : '') + '">' + (r.boss.won ? '✓ You made all the big jumps.' : 'The big jumps were hard this time. Try again next ride!') + '</p>' : '') +
    (r.md === 'rival' && r.rivalOn ? '<p class="tr-chal' + (r.beat ? ' done' : '') + '">' + (r.beat ? '✓ You beat cousin Dovi to the summit farm!' : 'Dovi got there first this time. Ride it again!') + '</p>' : '') +
    (r.tbFired ? '<p class="tr-res2">Turbos you fired: <b>' + r.tbFired + '</b></p>' : '') +
    (r.flags ? '<p class="tr-chal done">Flags you grabbed: ' + r.flags + (r.skips ? ' · look-alikes you let go by: ' + r.skips : '') + '</p>' : '') +
    (dayDone && !FROM ? '<p class="tr-chal done">That is today’s trail. Well done! Come back tomorrow.</p>' : '') +
    (gear ? '<div class="tr-newgear"><small>You keep</small><b>' + esc(gear.name) + '</b><span>' + esc(gear.what) + '</span></div>' : '');
  const end = () => endCard(r, html, pass, dayDone);
  if (pass) { ui.innerHTML = ''; const pay = PAY[r.lv] || PAY.R1; K.payoff({ bg: pay.bg, focus: pay.focus, alt: pay.alt, who: [{ pic: PIC.zaidy, alt: 'Zaidy cheering', side: 'right' }],
    line: STORY[r.lv] || 'You passed!', stars: st, go: 'Next', onDone: end }); }
  else { K.sound(SOUND.miss, 0.5); end(); SP('Good ride! Get ' + need + ' right to pass. Ride it again!'); }
}
function endCard(r, html, pass, dayDone) {
  if (dayDone && !FROM) { ui.innerHTML = '<div class="tr-end"><div class="tr-endcard">' + html + '<div class="tr-endbtns">' + go('The trail') + '</div></div></div>'; $('#go').onclick = map; return; }
  const btns = FROM ? go('Back to the lesson') + '<button class="tr-plain" id="again">' + (pass ? 'Ride on' : 'Ride it again') + '</button>'
    : go(pass ? 'Next' : 'Ride it again') + '<button class="tr-plain" id="tomap">The trail</button>';
  ui.innerHTML = '<div class="tr-end"><div class="tr-endcard">' + html + '<div class="tr-endbtns">' + btns + '</div></div></div>';
  if (FROM) { $('#go').onclick = backToLesson; $('#again').onclick = () => start(pass ? nextLevel(chOf(r.lv)).id : r.lv); return; }
  $('#go').onclick = () => pass ? map() : start(r.lv);
  $('#tomap').onclick = map;
}
function backToLesson() { K.hush(); window.parent.postMessage('half-done', location.origin); }

/* ---------- input (GAME LOOP FIRST, MONDAY 2026-12-22): HE rides. Hold Right (or D, or the Ride button) to ride, let go to roll to a stop;
   Space / Up / the Hop button / a tap on the trail hops (rocks and flags); tap a board (or keys 1-3) to pick the ramp ---------- */
const RIDE_KEYS = ['ArrowRight', 'd', 'D'], BRAKE_KEYS = ['ArrowLeft', 'a', 'A'];
addEventListener('keydown', e => {
  if (R && (e.key === 'p' || e.key === 'P' || e.key === 'Escape')) { e.preventDefault(); if (!e.repeat) breakToggle(); return; }
  if (R && W.isPaused() && $('#t2pause')) return;
  if (R && RIDE_KEYS.includes(e.key)) { e.preventDefault(); W.gas(true); firstGas(); return; }
  if (R && BRAKE_KEYS.includes(e.key)) { e.preventDefault(); W.brake(true); return; }
  if (R && (e.key === 't' || e.key === 'T' || e.key === 'Enter' || e.code === 'NumpadAdd') && !(document.activeElement && document.activeElement.tagName === 'BUTTON' && e.key === 'Enter')) { if (!e.repeat) fireTurbo(); e.preventDefault(); return; }
  if (R && cur && cur.coin && (e.key === 'Backspace' || e.key === 'Delete')) { e.preventDefault(); dropCoin(); return; }
  if (R && (e.key === ' ' || e.key === 'ArrowUp')) { e.preventDefault(); W.hop(); return; }
  if (armed && cur) { const d = parseInt(e.key, 10); if (d >= 1 && d <= 3) { e.preventDefault(); choose(d - 1); } }
});
addEventListener('keyup', e => { if (W && RIDE_KEYS.includes(e.key)) W.gas(false); if (W && BRAKE_KEYS.includes(e.key)) W.brake(false); });
addEventListener('blur', () => { if (W) { W.gas(false); W.brake(false); } });
$('#world').addEventListener('pointerdown', () => { if (R && W && !W.isPaused()) W.hop(); });
function pads() {   /* the on-screen Ride (hold) and Hop buttons, for a Chromebook touch screen or a phone */
  const ui = $('#ui'); if (!ui || $('#pads')) return;
  const p = document.createElement('div'); p.id = 'pads'; p.className = 'tr-pads';
  p.innerHTML = '<button class="tr-pad tr-hop" id="hopbtn" aria-label="Hop">Hop</button><button class="tr-pad t2-brake" id="brakebtn" aria-label="Hold to brake">◀ Brake</button>' +
    '<button class="tr-pad t2-turbo" id="turbobtn" aria-label="Fire a turbo" disabled><i class="t2-cells"></i>Turbo</button><button class="tr-pad tr-ride" id="ridebtn" aria-label="Hold to ride">Ride ▶</button>';
  ui.appendChild(p);
  const hold = (b, f) => { const on = (e) => { e.preventDefault(); if (W.isPaused() && $('#t2pause')) return; f(true); b.classList.add('on'); }, off = () => { f(false); b.classList.remove('on'); };
    b.addEventListener('pointerdown', on); ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => b.addEventListener(t, off)); };
  hold($('#ridebtn'), (x) => { W.gas(x); if (x) firstGas(); }); hold($('#brakebtn'), (x) => W.brake(x));
  $('#turbobtn').addEventListener('click', (e) => { e.preventDefault(); fireTurbo(); });
  $('#hopbtn').addEventListener('pointerdown', (e) => { e.preventDefault(); if (!(W.isPaused() && $('#t2pause'))) W.hop(); });
}
function onRock(cleared) {   /* never at a wrong answer: rocks are about riding, not about the math */
  if (!R) return;
  if (cleared) { if (!P.rockTold) { P.rockTold = 1; save(); } return; }
  K.sound(SOUND.miss, 0.25); R.bumps = (R.bumps || 0) + 1;
  if (R.bumps === 1) S.banner('<b>Bump!</b> Hold on, boxes!', true);
  if (!P.rockTold) hint('Hop over rocks: Space, or the Hop button.');
}

/* ================= GAMES 2.0 SLICE: the coached jump, the coin run, cousin Dovi, turbo, the break, sound ================= */
const still = () => (K.still ? K.still() : matchMedia('(prefers-reduced-motion: reduce)').matches);
function rideOn(it) {   /* the ride to the next gate, as in the baseline next() */
  W.speed(speedNow()); W.approach(); boards(null); tag();
  if (!P.rideTold) hint('Hold Ride ▶ (or the → key) to ride.');
  setTimeout(function idle() { if (cur !== it || armed || !R) return; if (W.speedNow() < 0.3 && !W.isPaused()) hint('Hold Ride ▶ to ride.'); else if (!P.rideTold) { P.rideTold = 1; save(); } setTimeout(idle, 6000); }, 6000);
}
/* R1: Zaidy's coached first jump. Watch: he says every step and lights the right ramp (only that one can be picked). Together: the first
   step only, all three ramps. Neither one pays, counts or charges a turbo; then he rides alone. */
function coachNext(it, p) {
  const w = it.coach === 'watch', st = HP.steps(it.lv) || [], lines = w ? st.slice(0, 2).concat([it.coachRule || '', 'So ride the ramp that says ' + it.coachKey + '.']) : [st[0] || 'Find where the ribbon starts and ends.', 'Now you pick the ramp.'];
  card('<div class="tr-q"><div class="tr-qt"><small>' + (w ? 'Watch Zaidy' : 'Now together') + '</small>' + p.html + '</div>' +
    '<div class="t2-coach"><img src="' + PIC.zaidy + '" alt="Zaidy"><ol>' + lines.filter(Boolean).map(s => '<li>' + HP.nums(s) + '</li>').join('') + '</ol></div>' +
    '<div class="tr-qbtns"><button class="tr-hear" id="hear" aria-label="Hear it again">🔊</button></div></div>');
  const say = lines.filter(Boolean).join(' '); $('#hear').onclick = () => SP(say); SP(say); rideOn(it);
}
/* R4: THE COIN RUN. The amount on the sign (the bank item's own total); the coins it takes (fewest) plus two look-alikes hang over the open
   trail. He hops to grab. The card shows the coins he holds as pictures (he counts them: no running total). The coins are the jump. */
function fewest(n) { const o = []; ['q', 'd', 'n', 'p'].forEach(c => { while (n >= CV[c]) { o.push(c); n -= CV[c]; } }); return o; }
function countUp(cs) { let t = 0; return cs.map(c => (t += CV[c])).join(', '); }
function coinStream(T) { const need = fewest(T), extra = shuffle(['q', 'd', 'n', 'p'].filter(k => k !== need[0])).slice(0, 2), all = shuffle(need.concat(extra));
  return all.slice(0, 12); }
function coinNext(it, again, more) {
  const T = parseInt(B.judge(it.lv, it.i, '').right, 10); it.coin = { T, have: 0, got: [] };   /* the amount: the bank item's own total */
  card('<div class="tr-q"><div class="tr-qt"><small>' + esc(again ? 'Again: Coin Run' : more ? 'One more like it' : 'Coin Run') + '</small><p class="tr-qline">Make <b class="tr-x">' + T + '¢</b>. Hop to grab coins.</p>' +
    '<div class="t2-gotlbl">Your coins:</div><div class="tr-coins t2-got" id="got"><span class="t2-none">none yet</span></div></div>' +
    '<div class="tr-qbtns"><button class="tr-hear" id="hear" aria-label="Hear it again">🔊</button><button class="tr-how" id="how">How to do it</button><button class="tr-how" id="drop">Give one back</button></div></div>');
  const say = 'Make ' + T + ' cents. Hop to grab coins.'; $('#hear').onclick = () => SP(say); $('#how').onclick = () => howTo(it); $('#drop').onclick = dropCoin; SP(say);
  rideOn(it); const n = W.coins(coinStream(T)); it.coin.n = n;
  if (!P.coinTold) { P.coinTold = 1; save(); hint('Hop (Space) under a coin to grab it. Brake to stop and count.'); }
}
function gotUI() { const g = $('#got'), c = cur && cur.coin; if (!g || !c) return; g.innerHTML = c.got.length ? HP.coins(c.got.slice().sort((a, b) => CV[b] - CV[a])) : '<span class="t2-none">none yet</span>'; if (armed) boards(cur); }
function onCoin(k) { if (!R || !cur || !cur.coin || cur.ok != null) return; cur.coin.got.push(k); cur.coin.have += CV[k]; snd('coin', 0.6); gotUI(); }
function dropCoin() { const c = cur && cur.coin; if (!c || cur.ok != null || !c.got.length) return; const k = c.got.pop(); c.have -= CV[k]; snd('drop', 0.4); gotUI(); hint('You gave back a ' + CNAME[k] + '.'); }
function coinJump() {
  const it = cur, c = it.coin, T = c.T, h = c.have, ok = h === T, land = ok ? 'ok' : h < T ? 'short' : 'over';
  const v = { ok, land, right: T + '¢', slip: ok ? null : h < T ? 'coinshort' : 'coinover',
    why: ok ? '' : h < T ? 'You had ' + h + '¢. You need ' + (T - h) + '¢ more.' : 'You had ' + h + '¢. That is ' + (h - T) + '¢ too much.',
    rule: 'Take the biggest coin that still fits. Count on: ' + countUp(fewest(T)) + '.' };
  armed = false; P.taught = 1; it.ok = ok; it.v = v; it.chosen = h + '¢'; it.fast = ok && !it.again && it.t0 && performance.now() - it.t0 < 14000;
  W.clearCoins(); W.commit(land); snd('go', 0.5);
  if (!ok) setTimeout(() => { if (cur === it) S.banner('<b>' + esc(v.why) + '</b>', true); }, 300);
}
function coinBoards() { const it = cur; if (!it || !it.coin || it.ok != null || !R) return;
  if (W.coinsLeft().length && W.mode() !== 'wait') return setTimeout(coinBoards, 150);
  armed = true; it.t0 = performance.now(); boards(it); if (!P.coinJumpTold) { P.coinJumpTold = 1; save(); hint('Count your coins. Then tap Jump.'); } }
/* H2: cousin Dovi. Starts when HE first rides; waits while the boards are up, at the waiting line, with any card or a break open */
function firstGas() { if (!R || R.md !== 'rival' || R.rivalOn) return; R.rivalOn = true; W.rival(true, doviSpeed()); S.banner('<b>Go!</b> Race Dovi to the summit farm!', true); SP('Go! Race Dovi to the farm!'); }
/* Dovi rides at about a steady rider's average pace. Measured 2026-12-24 (robot, every answer right at once, gas held): Dovi at 7.2 fell
   about 12 m behind a jump, at 9.5 he gained about 12 m a jump, so even is about 8.4 (1.04 x the rider's top). He rides a hair under it:
   a steady rider stays close, the turbos his right answers earn decide it, idling loses. He follows the trail's speed (pressure, gear). */
function doviSpeed() { return speedNow() * 1.15 * 1.0; }
function raceTick() { if (R && R.md === 'rival' && R.rivalOn) {
    const hold = W.isPaused()   /* fair: he rides while the bike rolls to the gate and stops when it waits there */ || W.mode() === 'wait' || !!document.querySelector('.gk-miss') || R.xing || !cur || (cur.ok == null && W.mode() === 'go');
    W.rivalHold(hold); W.rivalSpeed(doviSpeed()); const g = W.rivalGap(), el = $('#t2race'); R.gap = g;
    if (el) { const m = Math.round(Math.abs(g)); el.textContent = g > 0.5 ? 'Dovi is ' + m + ' m ahead' : g < -0.5 ? 'You lead by ' + m + ' m' : 'Neck and neck!'; el.className = 't2-race' + (g < -0.5 ? ' lead' : ''); }
    const lb = $('#t2dovi'), p = W.rivalScreen(); if (lb && p) { lb.style.left = p.x + 'px'; lb.style.top = p.y + 'px'; lb.hidden = false; } }
  else { const lb = $('#t2dovi'); if (lb) lb.hidden = true; }
  if (R) audio.tick(W.speedNow(), W.turboBurning());
  requestAnimationFrame(raceTick); }
/* TURBO: cells earned alone on the first try; he fires one (T, Enter, numpad +, the Turbo button); a second while one burns = double */
function turboUI(gain) { const b = $('#turbobtn'); if (!b || !R) return; b.disabled = !R.tb; b.querySelector('.t2-cells').innerHTML = [0, 1, 2].map(i => '<b class="' + (i < R.tb ? 'on' : '') + '"></b>').join('');
  b.setAttribute('aria-label', 'Fire a turbo, ' + R.tb + ' ready');
  if (gain) { b.classList.remove('gain'); void b.offsetWidth; b.classList.add('gain'); snd('ready', 0.35); if (!P.turboTold) { P.turboTold = 1; save(); hint('Turbo ready! Press T or the Turbo button on the open trail.'); } } }
function fireTurbo() { if (!R || W.isPaused() || R.tb < 1) return; const dbl = W.turboLeft() > 0; W.turbo(dbl ? 2 : 1, TURBO_SEC); R.tb--; R.tbFired++; turboUI(); snd('boost', 0.7);
  S.banner('<b>' + (dbl ? 'Double turbo!' : 'Turbo!') + '</b>' + (W.mode() === 'ride' || W.mode() === 'roll' ? '' : ' It fires on the open trail.'), true); }
/* THE BREAK: one button; everything stops and goes on from exactly here; no points for it, nothing lost */
function pauseBtn() { if ($('#pausebtn')) return; const b = document.createElement('button'); b.id = 'pausebtn'; b.className = 't2-pausebtn'; b.setAttribute('aria-label', 'Take a break'); b.textContent = '⏸ Break';
  b.onclick = breakToggle; $('#ui').appendChild(b);
  if (!$('#t2race')) { const r = document.createElement('div'); r.id = 't2race'; r.className = 't2-race'; r.hidden = !(R && R.md === 'rival'); $('#ui').appendChild(r); }
  else $('#t2race').hidden = !(R && R.md === 'rival');
  if (!$('#t2dovi')) { const d = document.createElement('div'); d.id = 't2dovi'; d.className = 't2-dovi'; d.textContent = 'Dovi'; d.hidden = true; document.body.appendChild(d); } }
function breakToggle() { if (!R) return; const o = $('#t2pause');
  if (o) { o.remove(); const why = $('#why'); W.pause(!!(why && !why.hidden)); audio.pause(false); K.music.play(R.boss && !R.boss.done ? 'game-music-boss' : 'game-music-play'); return; }
  W.pause(true); W.gas(false); W.brake(false); document.querySelectorAll('.tr-pad.on').forEach(x => x.classList.remove('on')); K.hush(); audio.pause(true); K.music.stop();
  const d = document.createElement('div'); d.id = 't2pause'; d.className = 't2-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Taking a break');
  d.innerHTML = '<div class="t2-pausecard"><h2>Taking a break</h2><p>Everything waits for you here.</p><div class="tr-endbtns">' + go('Ride on', 'resume') + '<button class="tr-plain" id="pmap">The trail map</button></div></div>';
  $('#ui').appendChild(d); $('#resume').onclick = breakToggle; $('#pmap').onclick = quitRun; setTimeout(() => $('#resume') && $('#resume').focus({ preventScroll: true }), 30); }
function quitRun() { const o = $('#t2pause'); if (o) o.remove(); R = null; cur = null; armed = false; W.pause(false); W.clear(); W.canyon(false); W.rival(false); W.clearCoins(); boards(null); audio.idle(); K.miss.close && document.querySelector('.gk-miss') && document.querySelector('.gk-miss').remove();
  ['#pads', '#pausebtn', '#t2race'].forEach(q => { const e = $(q); if (e) e.remove(); }); map(); }
/* SOUND (Meir 2:49 / 2:53 PM ET): library recordings only; the motor and the wind follow his speed; the turbo roars; drop under speech */
const audio = (() => { let ac = null, master = null, paused = false; const buf = {}, L = {}, last = {};
  const FILES = { motor: '/sounds/sfx-launch.mp3', wind: '/sounds/game-sfx-wind.mp3', go: '/sounds/sfx-whoosh-2.mp3', bump: '/sounds/sfx-bump-1.mp3', land: '/sounds/sfx-land.mp3',
    coin: '/sounds/sfx-pop-1.mp3', drop: '/sounds/sfx-pop-1.mp3', boost: '/sounds/sfx-launch.mp3', ready: '/sounds/sfx-combo-1.mp3', right: '/sounds/sfx-right-5.mp3' };
  const load = (k) => fetch(FILES[k]).then(r => r.arrayBuffer()).then(a => ac.decodeAudioData(a)).then(b => { buf[k] = b; }).catch(() => {});
  const loop = (k) => { if (!buf[k] || L[k]) return; const src = ac.createBufferSource(), g = ac.createGain(); src.buffer = buf[k]; src.loop = true; g.gain.value = 0; src.connect(g).connect(master); src.start(); L[k] = { src, g }; };
  const speaking = () => { try { return speechSynthesis.speaking; } catch (e) { return false; } };
  const A = { stats: { plays: 0, rate: 0 },
    start() { if (ac) return; try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0.8; master.connect(ac.destination);
      Promise.all(Object.keys(FILES).map(load)).then(() => { loop('motor'); loop('wind'); }); } catch (e) { ac = null; } },
    play(k, g = 1) { if (!ac || !buf[k] || S.mute || paused) return; const now = performance.now(); if (last[k] && now - last[k] < 110) return; last[k] = now;
      const src = ac.createBufferSource(), gn = ac.createGain(); src.buffer = buf[k]; gn.gain.value = g * (speaking() ? 0.35 : 1); src.connect(gn).connect(master); src.start(); A.stats.plays++; },
    tick(v, turbo) { if (!ac || !L.motor) return; const q = S.mute || paused ? 0 : speaking() ? 0.3 : 1, sp = Math.min(1.8, v / 9);
      L.motor.src.playbackRate.value = 0.5 + sp * 0.45 + (turbo ? 0.3 : 0); L.motor.g.gain.value = (0.04 + sp * 0.08 + (turbo ? 0.1 : 0)) * q;
      L.wind.src.playbackRate.value = 0.6 + sp * 0.5; L.wind.g.gain.value = (sp * 0.12 + (turbo ? 0.1 : 0)) * q; A.stats.rate = +L.motor.src.playbackRate.value.toFixed(2); },
    idle() { Object.values(L).forEach(l => { l.g.gain.value = 0; }); },
    pause(on) { paused = !!on; if (on) A.idle(); } };
  return A; })();
const snd = (k, g) => audio.play(k, g);
addEventListener('pointerdown', () => audio.start(), { once: true }); addEventListener('keydown', () => audio.start(), { once: true });

/* ---------- start ---------- */
(async function () {
  W = await createWorld($('#world'));
  W.onLanded(landed); W.onFlag(passFlag); W.onRock(onRock);
  W.onDelivered(() => { if (!R) return; R.boxes++; tag(); });
  W.onCoin(onCoin); requestAnimationFrame(raceTick);
  W.onNear(() => { if (!cur || cur.ok != null || !R) return; if (cur.coin) return coinBoards(); armed = true; cur.t0 = performance.now(); boards(cur); W.creep(creepNow());
    if (!P.taught) hint('Tap the ramp with the right answer. Keep riding to it.');
    const it = cur, nudge = () => { if (cur !== it || it.ok != null || !R) return; if (!W.isPaused()) { SP(it.say); hint('Tap the ramp with the right answer.'); } setTimeout(nudge, 14000); };
    setTimeout(nudge, 14000); });
  requestAnimationFrame(placeBoards);
  window.__trail = { W, B, audio, state: () => ({ R, cur: cur && { lv: cur.lv, i: cur.i, keys: cur.keys, kind: cur.kind, coach: cur.coach, coin: cur.coin, right: B.judge(cur.lv, cur.i, '').right }, armed, P, stage: S.state(), meter: W.meter(), mode: W.mode(), x: W.x(), speed: W.speedNow(), turbo: W.turboLeft(), gap: W.rivalGap(), coinsLeft: W.coinsLeft(), paused: W.isPaused() }), choose, start, map, title, fireTurbo, breakToggle, dropCoin };
  document.body.classList.add('tr-ready');
  const q = new URLSearchParams(location.search), want = B.level(q.get('lv') || '') || B.levels.find(l => l.skill === q.get('skill'));
  if (want) { P.seen = true; save(); start(want.id); } else title();
})();
