/* v2/app/games/flight/game.js: THE VALLEY FLIGHT (2.0, seat C-GEO; design card docs/v2-all/pieces/C-GEO.md). An action game with a
   story; the practice and deepening of g4-math/grid5 (points on a grid) and g4-math/shp5 (sorting shapes).
   Story: the river took the bridge to Zeidy's farm, and the simcha is tonight. Zeidy's red mail plane flies everything in. From the sky
   the farm is a grid: the fields are squares, the two roads have number posts. Drop each crate on its point; land on the right field.
   THE MOVE IS THE MATH: the crossing he drops on, the gate he flies through, the field he lands on IS his answer (FLIGHTBANK.judge
   decides, never the screen). The wrong gates and fields are the lesson's own slips. GAME LOOP FIRST (G-FLIGHT 12-23): HE FLIES THE
   PLANE: arrows / WASD or a held finger steer it, it never stops; he flies through the gate he picks, drops when the crossing is
   under him, lands on the field under him; tailwind rings give a burst of speed; a right answer gives a tailwind, a miss a wobble.
   FOCUS-TRAINING: the second job is the birds that fly a lane across the farm while he flies (steer round them; a bump only slows
   him); the pressure (the plane's speed, how often birds come) moves
   every 3 turns toward about 8 of 10 right, only after 4 of his first 5; the skill never moves inside a run; "Calm sky" turns it off.
   Money: only the lesson stage and the server (S.right / S.wrong; GameCore gameRight, gameStreak, gameBest). */
import { createWorld } from './world.js';

const B = window.FLIGHTBANK, HP = window.FLIGHTHELP, S = window.STAGE, K = window.GKIT, esc = HP.esc;
const $ = (q) => document.querySelector(q), ui = $('#ui');
const SP = (x) => S.speak(HP.spoken(x));
const KEY = 'valleyflight1', RUN = 12, PASS = 10, REVIEW = 3, RETEACH = 4, FAST_MS = 9000;   /* G-FLIGHT 12-23: he flies there himself now, so 'fast' allows the flight */
const FROM = new URLSearchParams(location.search).get('from') === 'lesson';
let W = null, R = null, cur = null, armed = false, aimAt = null;

/* ---------- what he keeps ---------- */
let P = load();
function load() { try { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, miss: {}, seen: false, calm: false, drops: 0 }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
const GEAR = [   /* earned by finishing a level; each one changes the flight */
  { id: 'lamps', lv: 'G2', name: 'Wing lamps', what: 'They light up when you get 5 in a row.' },
  { id: 'engine', lv: 'G4', name: 'The new engine', what: 'The plane flies faster between drops.' },
  { id: 'flag', lv: 'F4', name: 'Zeidy’s flag', what: 'The whole farm is ready for the simcha.' }
];
const has = (g) => { const x = GEAR.find(x => x.id === g); return !!(x && passed(x.lv)); };
function passed(id) { return !!(P.lv[id] && P.lv[id].pass); }
const nextLevel = () => B.levels.find(l => !passed(l.id)) || B.levels[B.levels.length - 1];
const open = (l) => l.n === 0 || passed(B.levels[l.n - 1].id) || passed(l.id) || B.levels[l.n - 1].ch !== l.ch;   /* every chapter opens by itself: shp5 never waits on grid5, geo3 (Grade 3) never waits on either */

/* ---------- pictures (library stand-ins until order GAME-FLIGHT-1 comes: docs/art-orders/QUEUE.md) and sounds ---------- */
const PIC = { title: '/pics/game-flight-title.webp', bridge: '/pics/game-flight-bridge.webp', plane: '/pics/game-flight-zeidy-plane.webp', storm: '/pics/game-flight-storm.webp',
  night: '/pics/game-flight-night.webp', party: '/pics/game-flight-simcha.webp', zeidy: '/pics/game-flight-zeidy-cut.webp', shmuli: '/pics/game-flight-shmuli-cut.webp' };   /* order GAME-FLIGHT-1, placed by G-FLIGHT 12-22 */
const ZEIDY = { pic: PIC.zeidy, alt: 'Zeidy waving, flying goggles on his hat', side: 'left' }, SHMULI = { pic: PIC.shmuli, alt: 'Shmuli holding a crate, thumbs up', side: 'right' };
const SOUND = { right: 'game-sfx-glide', thud: 'game-sfx-water', miss: 'game-sfx-soft-miss', bell: 'game-sfx-horn' };   /* /sounds/sfx-tap-1.mp3 (the tap on a crossing; the build copies only the sounds named like this) /sounds/game-sfx-glide.mp3 /sounds/game-sfx-water.mp3 /sounds/game-sfx-horn.mp3 /sounds/game-sfx-soft-miss.mp3 /sounds/game-sfx-wind.mp3 /sounds/sfx-thunder-1.mp3 /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3 /sounds/sfx-whoosh-2.mp3 */
const FLOODK = { R1: 0.25, R2: 0.45, R3: 0.5, R4: 0.3 };   /* the lake round the farm: higher each stage; in the boss it rises with every miss */
const MOOD = { R4: 'gold', R1: 'storm', R2: 'gold', R3: 'night', G1: 'day', G2: 'day', G3: 'gold', G4: 'storm', F1: 'gold', F2: 'gold', F3: 'day', F4: 'night', E1: 'day', E2: 'gold', E3: 'gold' };
const PAY = { R1: [PIC.bridge, [SHMULI]], R2: [PIC.plane, [ZEIDY]], R3: [PIC.party], E1: [PIC.title, [ZEIDY]], E2: [PIC.plane], E3: [PIC.title, [SHMULI]], G1: [PIC.plane], G2: [PIC.plane], G3: [PIC.title, [ZEIDY]], G4: [PIC.storm, [SHMULI]], F1: [PIC.title, [ZEIDY]], F2: [PIC.plane], F3: [PIC.title, [SHMULI]], F4: [PIC.party] };
const PAYALT = { [PIC.plane]: 'Zeidy points to the sky beside the small red plane; Shmuli holds a crate', [PIC.title]: 'The valley fields from the sky, the red plane over them',
  [PIC.storm]: 'Dark storm clouds over the valley; the red plane flies low to the barn', [PIC.party]: 'Zeidy, Shmuli, Eli and the men dance by the barn at the simcha',
  [PIC.bridge]: 'The flooded river and the broken wooden bridge; a loaded truck waits on the near side' };
/* Zeidy on the radio after a right turn (G-FLIGHT 12-22, MONDAY humor): warm, short, never about a miss; the storm and the night have their own */
const RADIO = {
  c1: ['The chairs landed! Nobody sits on hay tonight.', 'Bubby’s kugel is safe. Phew!', 'That crate came down softer than a pillow.', 'The cows looked up, then kept chewing.',
    'Shmuli caught the rope. What a team!', 'Right where I asked. That is flying!', 'Eli says the plane needs a name.', 'The grape juice made it. Not one drop spilled!',
    'The rooster crowed three times. He liked that one.', 'Bubby says next time, bring the soup down too.', 'A goat tried to eat the rope. Shmuli won.'],
  c2: ['Smooth landing! My hat stayed on this time.', 'The cows did not even wake up.', 'Eli clapped. Then he hid behind the wheel.', 'The tables will fit in that field.',
    'Shmuli says that was the best landing yet.', 'The goats moved over. Very polite goats.', 'My plane likes that field. So do I.',
    'A hen ran to the barn. She will tell everyone.', 'I sat on my lunch. Flat sandwich today.', 'The scarecrow did not even move. Brave scarecrow.'],
  c3: ['Four sides, four corners. Shmuli counted twice!', 'A hen ran to the barn. She will tell everyone.', 'The cows walked over to see. Nosy cows.',
    'I sat on my lunch. Flat sandwich today.', 'Square corners, just like my carpenter square!', 'Smooth landing! My hat stayed on this time.', 'The goats moved over. Very polite goats.'],
  storm: ['Good! The clouds are over the hill!', 'Keep going! The rain is almost here!', 'That one is in. Hold on tight!', 'My hat flew off. It lives in town now.', 'Eli is holding the map. And his breakfast.'],
  c4: ['They are in the boat! Next roof!', 'The boat is full of happy faces.', 'Dry socks for everyone at the barn.', 'A whole family, safe and sound!',
    'Shmuli is handing out hot cocoa.', 'The dog jumped in the boat first!', 'Bubby counted them twice. All here!', 'Right on the roof. That is flying!'],
  night: ['The lanterns brought you in!', 'A quiet landing. The neighbors are sleeping.', 'I can hear the music from the barn!', 'Not even the owl heard that one.', 'Shmuli says I snore louder than the engine.']
};
const LINE = {   /* Zeidy at the start of each level (said, and shown on the card) */
  G1: 'Across first, then up. That finds every point.',
  G2: 'Drop each crate on its point.',
  G3: 'Light the landing field. Then fly the paths.',
  G4: 'A storm is coming! Drop it all before it gets here.',
  F1: 'Land on the field I ask for. Read the sides.',
  F2: 'Now look at the corners.',
  F3: 'Fold each field in your mind.',
  F4: 'It is dark. The lanterns show the fields. Land on each!',
  R1: 'The water is high! Drop a raft on each roof I call.',
  R2: 'The low land is under water. Build a dry island with sandbags.',
  R3: 'It is dark. Lead the boat round the fallen trees. Use your rope too.',
  R4: 'The river is rising! Read the water each hour. Build the wall in time.',
  E1: 'New fields! Count the sides before you land.',
  E2: 'Check each corner with my carpenter square.',
  E3: 'Sides and square corners. Show me everything!'
};
const STORY = {   /* the payoff line when a level is done (12 words at most) */
  G1: 'Every flare found! The crates are coming.',
  G2: 'The food and the chairs are at the farm!',
  G3: 'The landing field is lit!',
  G4: 'Everything is in before the storm! The farm is ready.',
  F1: 'You landed on every field! Zeidy is proud.',
  F2: 'The tables are set in the right fields.',
  F3: 'Every field is folded and ready.',
  F4: 'The simcha has begun! Everyone is dancing.',
  R1: 'Every roof has its raft! The boat took them all. Now you have a rope reel.',
  R2: 'The islands are dry. The families wait there, safe!',
  R3: 'The boat found every family. Everyone is safe at the simcha.',
  R4: 'Your walls held the river. The town is dry!',
  E1: 'You counted every side! The new fields are ready.',
  E2: 'Every square corner found! Zeidy is proud.',
  E3: 'You know your shapes! Now the big fields.'
};

/* ---------- screens ---------- */
function go(label, id) { return '<button class="st-go" id="' + (id || 'go') + '">' + esc(label) + '</button>'; }
function title() {
  K.music.stop(); W.clear(); W.grid(true); W.setMood('day'); W.frameFor(0.05);
  ui.innerHTML = '<div class="fl-title"><img class="fl-tpic" src="' + PIC.title + '" alt="A wide valley of square fields, two gravel roads and a small red plane above them"><h1>The Valley Flight</h1><p class="fl-sub">Fly Zeidy’s plane. Drop everything on the right spot.</p>' + go('Start') + '</div>';
  $('#go').onclick = () => { if (P.seen) return map(); P.seen = true; save(); story(map); };
}
function story(then) {
  K.opening({ title: 'The Valley Flight', music: 'game-music-play', onDone: then, scenes: [
    { bg: PIC.bridge, alt: 'A flooded river has broken the wooden bridge; a loaded truck waits on the near side', line: 'The river took the bridge to Zeidy’s farm.', who: [] },
    { bg: PIC.plane, alt: 'Zeidy points to the sky beside his small red plane; Shmuli holds a crate', line: 'The simcha is tonight. No truck can get in!', who: [] },
    { bg: PIC.title, alt: 'The valley fields and roads from the sky', line: 'Fly Zeidy’s plane. The roads have numbers. Drop it all!', who: [ZEIDY, SHMULI] }
  ] });
}
function floodStory(then) {   /* chapter 4 opens once: the rescue (pictures already in the library) */
  K.opening({ title: 'The flood', music: 'game-music-boss', onDone: then, scenes: [
    { bg: PIC.storm, alt: 'Dark storm clouds over the valley; the red plane flies low to the barn', line: 'The rain did not stop. The river is over the fields.', who: [] },
    { bg: PIC.bridge, alt: 'The flooded river and the broken wooden bridge', line: 'Families wait on their roofs. No truck can get to them.', who: [] },
    { bg: PIC.title, alt: 'The valley fields from the sky, the red plane over them', line: 'Fly Zeidy’s plane. Bring every family to the barn!', who: [ZEIDY, SHMULI] }
  ] });
}
function stars(n) { return '<span class="fl-stars">' + [1, 2, 3].map(i => '<b class="' + (i <= n ? 'on' : '') + '">★</b>').join('') + '</span>'; }
function map() {
  K.music.play('game-music-play'); W.clear(); W.grid(true); W.frameFor(0.05);
  const nx = nextLevel();
  ui.innerHTML = '<div class="fl-map"><div class="fl-mapcard">' + B.chapters.map(ch => '<h2>' + esc(ch.name) + (ch.id === 'c4' && P.saved ? ' <small>' + P.saved + ' families safe</small>' : '') + '</h2><ol class="fl-levels">' +
    ch.lv.map(l => '<li class="' + (passed(l.id) ? 'done' : open(l) ? 'open' : 'shut') + (l.id === nx.id ? ' here' : '') + '"><button class="fl-lv" data-lv="' + l.id + '"' + (open(l) ? '' : ' disabled') + '>' +
      '<b>' + esc(l.name) + '</b><span>' + esc(l.short) + '</span>' + stars((P.lv[l.id] || {}).stars || 0) + '</button></li>').join('') + '</ol>').join('') +
    '<div class="fl-mapgo">' + go('Fly: ' + nx.name) + '<label class="fl-calm"><input type="checkbox" id="calm"' + (P.calm ? ' checked' : '') + '> Calm sky (no birds, no speed-up)</label></div>' +
    '<ul class="fl-gear">' + GEAR.map(g => '<li class="' + (has(g.id) ? 'on' : '') + '"><b>' + esc(g.name) + '</b><span>' + esc(has(g.id) ? g.what : 'Finish ' + B.level(g.lv).name + ' to get it.') + '</span></li>').join('') + '</ul></div></div>';
  $('#go').onclick = () => start(nx.id);
  ui.querySelectorAll('.fl-lv').forEach(b => { b.onclick = () => start(b.dataset.lv); });
  $('#calm').onchange = (e) => { P.calm = e.target.checked; save(); };
}

/* ---------- the run ---------- */
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pickRun(id) {
  const L = B.level(id), ord = shuffle(L.items.map((_, i) => i)), prev = B.levels.slice(0, L.n).filter(l => passed(l.id) || l.ch === L.ch), q = [];
  const nRev = prev.length && !L.boss ? REVIEW : 0;
  for (let k = 0; k < RUN - nRev; k++) q.push({ lv: id, i: ord[k % ord.length] });
  for (let k = 0; k < nRev; k++) {   /* earlier levels come back, his misses weigh most */
    const w = prev.map(l => ({ l, w: 1 + (P.miss[l.id] || 0) * 3 })), tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, pick = w[0].l;
    for (const x of w) { r -= x.w; if (r <= 0) { pick = x.l; break; } }
    q.splice(2 + k * 4, 0, { lv: pick.id, i: Math.floor(Math.random() * pick.items.length), review: true });
  }
  return q.slice(0, RUN);
}
function start(id) {
  if (W && W.shelter) W.shelter(P.saved || 0);
  const L = B.level(id); K.hush();
  if (L.ch === 'c4' && !P.floodSeen) { P.floodSeen = 1; save(); return floodStory(() => start(id)); }
  R = { lv: id, q: pickRun(id), k: 0, right: 0, asked: 0, again: [], streak: 0, best: 0, answers: [], slips: {}, pressure: 0, birds: 0, dodged: 0, storm: L.boss ? 0.35 : 0 };   /* the boss starts in rain and wind; the dark closes in */
  S.mount({ grower: { label: L.ch === 'c4' ? 'Families' : L.ch === 'c1' ? 'Crates' : 'Fields', slots: RUN }, key: 'flight' });
  R.tail = 0; R.bumps = 0; R.t0 = performance.now(); W.pilot(true);
  W.setMood(MOOD[id] || 'day'); W.lamps(MOOD[id] === 'night'); W.speed(speedNow()); W.still(K.still()); if (MOOD[id] === 'storm') W.setStorm(R.storm); W.flood(L.ch === 'c4', (FLOODK[id] || 0) + R.storm * 0.5);   /* the same rule as stormStep: no jump on the first answer */
  K.music.play(L.boss ? 'game-music-boss' : 'game-music-play'); K.music.level(0);
  ui.innerHTML = '<div class="fl-run"><div id="hud"></div><div class="fl-card" id="card"></div><div class="fl-drop" id="dropbar" hidden>' + go('Drop', 'dropgo') + '</div><div class="fl-why" id="why" hidden></div><div class="fl-hint" id="hint" hidden></div></div>';
  $('#dropgo').onclick = act;
  hud(); fitCam();
  card('<div class="fl-intro' + (L.boss ? ' fl-boss' : '') + '"' + (L.boss ? ' style="background-image:url(' + (MOOD[id] === 'night' ? PIC.night : PIC.storm) + ')"' : '') + '><img src="' + PIC.zeidy + '" alt="Zeidy"><p>' + HP.nums(LINE[id] || '') + '</p></div>');
  SP(LINE[id] || '');
  const run = R; setTimeout(() => { if (R === run) next(); }, 2100);
}
function speedNow() { return (P.calm ? 0.8 : 1 + (R ? R.pressure : 0) * 0.25) + (has('engine') ? 0.2 : 0); }
function hud() { const h = $('#hud'); if (!h) return; h.innerHTML = S.hud() + '<button class="fl-pz" id="pz" aria-label="Pause, take a break">❚❚ Pause' + (TOUCHY ? '' : ' (P)') + '</button><div class="fl-tag" id="tag"></div>' + (R && B.level(R.lv).boss ? '<div class="fl-storm' + (MOOD[R.lv] === 'night' ? ' dark' : '') + '" id="storm"><span>' + (B.level(R.lv).ch === 'c4' ? 'The water' : MOOD[R.lv] === 'night' ? 'The dark' : 'The storm') + '</span><i><b></b></i><span>The farm</span></div>' : ''); S.wire(); tag(); stormBar(); const pz = $('#pz'); if (pz) pz.onclick = () => pause(true); }
function stormBar() { const b = document.querySelector('#storm b'); if (b && R) b.style.width = Math.round(R.storm * 100) + '%'; }
function tag() { const t = $('#tag'); if (t && R) t.textContent = (B.level(R.lv).ch === 'c4' ? 'Family ' : B.level(R.lv).ch === 'c1' ? 'Crate ' : 'Field ') + Math.min(RUN, Math.max(1, R.asked + (cur && cur.ok != null && !cur.again && !cur.more ? 0 : 1))) + ' of ' + RUN + (R.streak >= 3 ? ' · ' + R.streak + ' in a row' : ''); }
function card(html) { const c = $('#card'); if (c) { c.innerHTML = html; c.style.visibility = ''; } fitCam(); }
/* the camera keeps the whole farm below the card */
function fitCam() { requestAnimationFrame(() => { const c = $('#card'), h = $('#hud'); let b = 0; [c, h].forEach(e => { if (e) { const r = e.getBoundingClientRect(); b = Math.max(b, r.bottom); } }); W.frameFor(Math.min(0.42, b / innerHeight + 0.01)); }); }

function next() {
  if (!R || !$('#why')) return;
  $('#why').hidden = true; W.pause(false); dropBar(false); aimAt = null;
  let it = null, again = false, more = false;
  const due = R.again.findIndex(a => a.at <= R.k);
  if (due >= 0 && !(cur && R.again[due].it.lv === cur.lv && R.again[due].it.i === cur.i && R.k < R.q.length)) { const a = R.again.splice(due, 1)[0]; it = a.it; again = !a.more; more = !!a.more; }
  else if (R.k < R.q.length) { const x = R.q[R.k]; it = B.item(x.lv, x.i); it.review = x.review; R.k++; }
  else if (R.again.length) { const a = R.again.shift(); it = a.it; again = !a.more; more = !!a.more; }
  else return finish();
  it.again = again; it.more = more; cur = it; armed = false; S.item(); if (again) S.paid = true;   /* a turn that comes back does not pay twice */
  const p = HP.prompt(it), lvl = B.level(it.lv);
  card('<div class="fl-q"><div class="fl-qt"><small>' + esc(again ? 'Again: ' + p.tag : more ? 'One more like it' : it.review ? 'Review: ' + lvl.name : p.tag) + '</small><h2>' + p.html + '</h2></div>' +
    '<button class="fl-hear" id="hear" aria-label="Hear it again">🔊</button><button class="fl-how" id="how">How to do it</button></div>');
  $('#hear').onclick = () => SP(p.say);
  $('#how').onclick = () => howTo(it);
  SP(p.say);
  W.speed(speedNow());
  build(it);
  W.boosts(P.calm ? 1 : 2 + (R.streak >= 3 ? 1 : 0));
  if (MOOD[it.lv] === 'storm' && !P.calm && (B.level(it.lv).ch !== 'c4' || B.level(it.lv).boss)) W.squalls(2 + Math.min(2, R.pressure));   /* the storm: dark clouds drift across his route */   /* tailwind rings: a burst of speed for the boy who flies through one */
  setTimeout(() => { if (cur === it && R) { armed = true; steered = finger != null || tapAt != null || Object.keys(held).some(k => held[k]); it.t0 = performance.now(); if (!P['taught_' + it.kind]) hint(TAP[it.kind]); else if (!P.flew) hint(FLY); overNow(W.over()); birdsLater(it); nudge(it); } }, 700);
}
const FLY = 'Steer: arrow keys, or hold your finger where to fly.';
/* REV look 12-25: if he waits 12 s with no answer, the what-to-do line comes back once (nothing is counted, nothing is lost) */
function nudge(it) { const t0 = it.t0; setTimeout(() => { if (R && cur === it && armed && it.ok == null && it.t0 === t0) hint(TAP[it.kind] || GATE_T); }, 12000); }
/* the second job (FOCUS-TRAINING): birds cross the farm while he flies to his answer; he steers round them. A bump only slows him. */
function birdsLater(it) {
  if (P.calm || !R || R.asked < 2) return;
  if (Math.random() > 0.35 + R.pressure * 0.15) return;
  const run = R; setTimeout(async () => { if (R !== run || cur !== it || it.ok != null) return;
    const p = W.flockLane(); if (!p) return; R.birds++; K.sound('game-sfx-wind', 0.25);
    const r = await p; if (R === run && !r.hit && r.near < 9) R.dodged++; }, 900 + Math.random() * 1800);
}
const GATE_T = 'Tap the right gate, or steer through it.';
const TAP = { gauge: 'Tap the crossing for that hour. The plane drops there.', rope: 'Tap − or + to set the rope. Then tap Fire.', island: 'Tap a corner. The plane flies there and drops a sandbag.', route: 'Tap the open turn. The plane flies there and drops the flare.', routefar: GATE_T, gate: GATE_T, what: GATE_T, far: GATE_T, count: GATE_T, roads: GATE_T, boatfar: GATE_T, roof: 'Tap the roof. The plane flies there and drops the raft.', roofwalk: 'Tap the roof. The plane flies there and drops the raft.', wall: 'Tap the empty corner. The plane flies there.',
  drop: 'Tap the crossing. The plane flies there and drops.', corner: 'Tap the empty corner. The plane flies there.', walk: 'Tap the crossing. The plane flies there and drops.', land: 'Tap the field. The plane flies there and lands.' };
/* the turn's things on the farm */
function build(it) {
  W.clear(); const d = it.d, ch1 = ['gate', 'what', 'drop', 'far', 'corner', 'walk', 'roof', 'roofwalk', 'wall', 'boatfar', 'island', 'route', 'routefar', 'rope', 'gauge'].indexOf(it.kind) >= 0; W.grid(ch1); reelOff();
  const c4 = B.level(it.lv).ch === 'c4', wetK = (FLOODK[it.lv] || 0) * 0.55 + (R ? R.storm * 0.25 + (R.rise || 0) * 0.5 : 0);   /* the flood: water on some fields, more each stage */
  if (it.kind === 'gate') { W.flare(d.flare, 'red'); W.gates(it.labels); }
  else if (it.kind === 'what') { W.houses(d.houses); W.gates(it.labels); }
  else if (it.kind === 'far') { W.flare(d.a, 'red'); W.flare(d.b, 'blue'); W.gates(it.labels); }
  else if (it.kind === 'corner') d.lit.forEach(p => W.lantern(p));
  else if (it.kind === 'walk') W.flare(d.from, 'red');
  else if (it.kind === 'land') W.fields(d.fields, { shapes: B.shapes, labels: d.labels, corners: d.corners });
  else if (it.kind === 'count') { W.fields(d.fields, { shapes: B.shapes, labels: false, corners: d.what === 'pp' }); W.gates(it.labels); }
  else if (it.kind === 'roads') { W.roads(d); W.gates(it.labels); }
  else if (it.kind === 'roof') W.roofs(d.roofs);
  else if (it.kind === 'roofwalk') { W.flare(d.from, 'red'); W.roofs(d.roofs); }
  else if (it.kind === 'wall') d.lit.forEach(p => W.sandbag(p));
  else if (it.kind === 'boatfar') { W.boatAt(d.a); W.roofs([d.b]); W.gates(it.labels); }
  else if (it.kind === 'island') d.lit.forEach(p => W.sandbag(p));
  else if (it.kind === 'route') { W.boatAt(d.a); W.roofs([d.b]); W.fallen(d.tree); }
  else if (it.kind === 'rope') { W.roofs([d.a, d.b]); reelOn(it); }
  else if (it.kind === 'gauge') d.lit.forEach(p => W.lantern(p));
  if (c4) W.wet(wetK, [].concat(d.roofs || [], d.lit || [], d.at ? [d.at] : [], d.from ? [d.from] : [], d.a ? [d.a, d.b] : [], d.corners || [], d.tree ? [d.tree] : []));
}
function hint(t) { const h = $('#hint'); if (!h) return; h.hidden = false; h.textContent = t; setTimeout(() => { if (h.textContent === t) h.hidden = true; }, 4500); }
function dropBar(on) { const b = $('#dropbar'); if (b) b.hidden = !on; }
function howTo(it, after) {
  W.pause(true);
  const w = $('#why'); w.hidden = false;
  w.innerHTML = '<h3>How to do it</h3><ol>' + HP.steps(it.lv).map(s => '<li>' + HP.nums(s) + '</li>').join('') + '</ol>' +
    (FROM && after && R && R.sendBack ? '<div class="fl-whygo"><button class="fl-plain" id="tolesson">Back to the lesson</button>' + go('Fly on', 'gotit') + '</div>' : '<div class="fl-whygo">' + go('Got it', 'gotit') + '</div>');
  SP(HP.steps(it.lv).join(' '));
  let gone = false;   /* once only: a second Enter or tap must not start two turns at once */
  $('#gotit').onclick = () => { if (gone) return; gone = true; K.hush(); w.hidden = true; W.pause(false); if (after) after(); };
  const tl = $('#tolesson'); if (tl) tl.onclick = backToLesson;
}

/* ---------- his answer is where he flies (G-FLIGHT 12-23, GAME LOOP FIRST) ----------
   a gate: the one he flies through; a crossing: the one under him when he drops; a field: the one under him when he lands.
   The world says what is under the plane; the game's judge decides. */
const DROPK = { gauge: 1, drop: 1, corner: 1, walk: 1, roof: 1, roofwalk: 1, wall: 1, island: 1, route: 1 }, GATEK = { gate: 1, what: 1, far: 1, count: 1, roads: 1, boatfar: 1, routefar: 1 };
let graceT = 0;
function overNow(o) {
  clearTimeout(graceT);
  if (PZ) { aimAt = null; return dropBar(false); }
  if (W.goal && W.goal()) { aimAt = null; return dropBar(false); }   /* REV-G-FLIGHT-3-R2 MUST-F3: flying to the spot he tapped, the crossings it passes are not his answer: no Drop until it gets there (it drops there by itself) */
  if (!o && aimAt && R && cur && armed && cur.ok == null) { const was = aimAt; graceT = setTimeout(() => { if (aimAt === was) { aimAt = null; dropBar(false); } }, 400); return; }   /* a short grace: he just passed it, Space still drops there */
  aimAt = null; if (!R || !cur || !armed || cur.ok != null) return dropBar(false);
  if (DROPK[cur.kind] && o && o.type === 'cross') { aimAt = o; dropLabel('Drop'); return dropBar(true); }
  if (cur.kind === 'land' && o && o.type === 'field') { aimAt = o; dropLabel('Land'); return dropBar(true); }
  dropBar(false);
}
function dropLabel(t) { const b = $('#dropgo'); if (b && b.textContent !== t) b.textContent = t; }
let steered = false;   /* a gate counts only once he has steered or tapped for this question: drifting through one is not his answer */
function gatePassed(i) { if (!R || !cur || !armed || cur.ok != null || !GATEK[cur.kind] || !W.gatesShown() || !steered) return; P.flew = 1; choose(cur.keys[i], { gate: i }); }
/* PAUSE (REV-G-FLIGHT-3 SHOULD, as in Sky Bridges): P, Esc or the Pause button; the world stops, keys and taps do nothing, the same
   turn waits; the time away is not flight time (end card) and not thinking time (a quick drop). A hidden tab pauses by itself. */
let PZ = null;
const TOUCHY = matchMedia('(pointer: coarse)').matches;
function pause(on) {
  if (!R || !$('.fl-run') || !!PZ === !!on) return;
  if (on) { PZ = { at: performance.now() }; W.pause(true); Object.keys(held).forEach(k => { held[k] = 0; }); W.keys(0, 0); W.touch(null); dropBar(false);
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    const d = document.createElement('div'); d.className = 'fl-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Paused');
    d.innerHTML = '<div><h3>Paused</h3><p>Take a break. Your plane waits right here.</p>' + go('Keep going', 'pzgo') + '</div>';
    document.body.appendChild(d); $('#pzgo').onclick = () => pause(false); try { $('#pzgo').focus({ preventScroll: true }); } catch (e) {} return; }
  const gap = performance.now() - PZ.at; PZ = null; if (R) R.t0 += gap; if (cur && cur.t0) cur.t0 += gap;
  const d = document.querySelector('.fl-pause'); if (d) d.remove();
  const w = $('#why'); if (!(w && !w.hidden)) W.pause(false); overNow(W.over());
}
document.addEventListener('visibilitychange', () => { if (document.hidden && R && !PZ) pause(true); });
/* THE ROPE REEL (G-FLIGHT depth): fewer and more, the length in big numbers, and Fire (the one gold button) */
let reelN = 1;
function reelOff() { document.querySelectorAll('.fl-reel').forEach(x => x.remove()); }
function reelSet(n) { reelN = Math.max(1, Math.min(10, n)); const b = $('#reeln'); if (b) b.textContent = reelN; K.sound('sfx-tap-1', 0.25); }
function reelOn(it) { reelOff(); reelN = 1; const d = document.createElement('div'); d.className = 'fl-reel';
  d.innerHTML = '<button class="fl-reelb" id="reeldn" aria-label="Shorter rope">−</button><div class="fl-reeln"><small>Rope</small><b id="reeln">1</b></div><button class="fl-reelb" id="reelup" aria-label="Longer rope">+</button>' + go('Fire', 'reelgo');
  if (innerWidth > 700) { d.classList.add('fl-reelfx'); ($('.fl-run') || document.body).appendChild(d); } else { ($('#card') || document.body).appendChild(d); fitCam(); }   /* wide: bottom right, clear of the farm; phone: in the card, so the camera keeps the farm below it */
  $('#reeldn').onclick = () => reelSet(reelN - 1); $('#reelup').onclick = () => reelSet(reelN + 1); $('#reelgo').onclick = fireRope; }
function fireRope() { if (PZ || !R || !cur || cur.kind !== 'rope' || !armed || cur.ok != null) return; P.flew = 1; choose(String(reelN), { rope: reelN }); }
function act() {
  if (cur && cur.kind === 'rope') return fireRope();
  if (PZ || !R || !cur || !armed || cur.ok != null || !aimAt) return;
  if (W.goal && W.goal()) { aimAt = null; return dropBar(false); }   /* MUST-F3: Space or Drop on the way to a tapped spot does nothing */
  P.flew = 1;
  if (aimAt.type === 'field') return choose(cur.keys[aimAt.i], { field: aimAt.i });
  if ((cur.kind === 'corner' || cur.kind === 'wall') && cur.d.lit.some(p => p[0] === aimAt.x && p[1] === aimAt.y)) return hint(cur.kind === 'wall' ? 'A sandbag is there. Fly to the empty corner.' : 'A lantern is there. Fly to the empty corner.');
  const hb = $('#hint'); if (hb) hb.hidden = true;
  choose(aimAt.x + ',' + aimAt.y, { at: [aimAt.x, aimAt.y] });
}
const BUMP = ['Feathers everywhere! Excuse us, birds!', 'A bird waved at me. I think.', 'Honk! Even the birds are going to the simcha.', 'Oops! That bird needs glasses.'];
const TAIL = ['Tailwind!', 'Whoosh!', 'Full speed!'];
const CLOUD = ['Bumpy! Hold your hat!', 'That cloud was all wet inside!', 'Around the clouds, not through them!'];
function onBump(what) { if (!R) return; K.sound(SOUND.miss, 0.3); if (what === 'cloud') { R.clouds = (R.clouds || 0) + 1; K.sound('sfx-thunder-1', 0.2); return radio(CLOUD[R.clouds % CLOUD.length]); } R.bumps++; radio(BUMP[R.bumps % BUMP.length]); }
function onTail() { if (!R) return; R.tail++; K.sound('sfx-whoosh-2', 0.45);
  const p = W.planeScreen(), d = document.createElement('div'); d.className = 'fl-trick fl-tail'; d.textContent = TAIL[R.tail % TAIL.length];
  d.style.left = Math.max(90, Math.min(innerWidth - 90, p.x)) + 'px'; d.style.top = Math.max(120, p.y - 60) + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); }
async function choose(key, where) {
  const it = cur, v = B.judge(it.lv, it.i, key, it);   /* THE JUDGE decides, never the screen (it: the sandbags he placed, the part he is on) */
  armed = false; dropBar(false); P['taught_' + it.kind] = 1; const h = $('#hint'); if (h) h.hidden = true;
  it.ok = v.ok; it.v = v; it.key = key;
  const fast = v.ok && !it.again && it.t0 && performance.now() - it.t0 < FAST_MS;
  K.sound('sfx-whoosh-2', 0.35);
  if (where.gate != null) { await W.through(where.gate, v.ok); W.gateLight(where.gate, v.ok ? 'right' : 'wrong'); if (!v.ok) W.gateLight(it.keys.indexOf(v.right), 'right'); if (v.ok && it.phase === 1) P.saved = (P.saved || 0) + 1; }   /* PLAN: the boat reached the family */
  else if (where.rope != null) { reelOff(); await W.rope(it.d.a, it.d.b, where.rope, v.ok); if (v.ok) { P.saved = (P.saved || 0) + 1; K.sound(SOUND.thud, 0.3); } }   /* THE ROPE: it holds, falls short or sags */
  else if (where.field != null) { await W.touchdown(where.field, v.ok); if (!v.ok) { W.fieldLight(where.field, 'wrong'); W.fieldLight(it.keys.indexOf(v.right), 'right'); } else W.fieldLight(where.field, 'right'); }
  else { W.aim(null); const at = await W.drop(where.at, it.kind === 'corner' || (it.kind === 'gauge' && !it.phase) ? 'lantern' : 'crate', v.ok);
    if (v.ok && it.kind === 'gauge') { W.land(); if (!R || cur !== it) return;   /* THE RIVER GAUGE: his lantern stays; then the wall, then the rain */
      if (!it.phase) { W.lantern(where.at); it.phase = 1; return stepOn(it, '', it.then); }
      await W.river(it.d.lev[1]); if (!R || cur !== it) return; P.saved = (P.saved || 0) + 1; answered(true); return; }
    if (v.ok && (it.kind === 'roof' || it.kind === 'roofwalk')) { P.saved = (P.saved || 0) + 1; await W.rescue(where.at); } W.land();
    if (v.ok && it.need) { it.done = (it.done || []).concat([key]); if (v.left > 0) return stepOn(it, v.left + (v.left === 1 ? ' more sandbag.' : ' more sandbags.')); W.wallUp(it.d.corners); P.saved = (P.saved || 0) + 1; }   /* BUILD: the island closes */
    if (v.ok && it.then && !it.phase) { if (!R || cur !== it) return; hint('The boat goes your way. Count the jumps.'); await W.sail([it.d.a, it.d.at, it.d.b]); if (!R || cur !== it) return;   /* PLAN: the boat sails his way */
      it.phase = 1; it.kind = it.then.kind; it.keys = it.then.keys; it.labels = it.then.labels; W.gates(it.labels);
      return stepOn(it, '', it.then); } K.sound(SOUND.thud, 0.4); W.burst(at.x, 0.6, at.z, v.ok ? 50 : 16, v.ok ? 0xe8d29a : 0x9a8a70, v.ok ? 4 : 1.5, v.ok ? 10 : 4); if (v.ok && !/^roof/.test(it.kind)) W.people(at, 2); }
  if (!R || cur !== it) return;
  if (fast) trick();
  answered(v.ok);
}
/* the next part of a many-part turn (BUILD: the next sandbag; PLAN: how far the boat went): he keeps flying, nothing is counted yet */
function stepOn(it, note, ask) {
  if (!R || cur !== it) return;
  if (ask) { const h = document.querySelector('.fl-qt h2'); if (h) h.innerHTML = HP.nums(ask.t); const tg = document.querySelector('.fl-qt small'); if (tg) tg.textContent = HP.prompt(it).tag; SP(ask.say); $('#hear').onclick = () => SP(ask.say); }
  else { const h = document.querySelector('.fl-qt h2'), n = parseInt(note, 10) || 1, t = it.t.replace(/Drop the other \d+\./, 'Drop ' + n + ' more.'); if (h) h.innerHTML = HP.nums(t); SP(t.split('. ').slice(-1)[0]); $('#hear').onclick = () => SP(t); hint('Right! ' + note); }
  it.ok = null; it.t0 = performance.now(); steered = false;
  setTimeout(() => { if (cur === it && R) { armed = true; steered = finger != null || tapAt != null || Object.keys(held).some(k => held[k]); overNow(W.over()); nudge(it); } }, 500);
}
const TRICKS = ['Fast and right!', 'Quick and right!', 'Right on the point!', 'A clean drop!', 'Fast thinking!', 'Quick work!'];   /* plain words (no figures of speech) */
const WHAT = { gauge: 'the water', rope: 'the rope', island: 'the corners', route: 'the open turn', routefar: 'how far', roof: 'the point', roofwalk: 'the point', wall: 'the last corner', boatfar: 'how far', gate: 'the point', what: 'the point', far: 'how far', count: 'the number', roads: 'the roads', drop: 'the point', corner: 'the last corner', walk: 'the point', land: 'the field' };
let lastRadio = '';
function radio(line) {   /* Zeidy on the radio: a small note by the corner, no tap, no voice (it never talks over the next question) */
  const L = R && B.level(R.lv); if (!L) return;
  const pool = RADIO[L.ch === 'c4' ? 'c4' : MOOD[R.lv] === 'storm' ? 'storm' : MOOD[R.lv] === 'night' ? 'night' : L.ch] || RADIO.c2;
  if (!line) { do { line = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && line === lastRadio); } lastRadio = line;
  document.querySelectorAll('.fl-radio').forEach(x => x.remove());
  const d = document.createElement('div'); d.className = 'fl-radio'; d.setAttribute('role', 'status');
  d.innerHTML = '<img src="' + PIC.zeidy + '" alt=""><p><small>Zeidy on the radio</small>' + esc(line) + '</p>'; document.body.appendChild(d); setTimeout(() => d.remove(), 2000); }
let lastTrick = -1;
function trick() { let k; do { k = Math.floor(Math.random() * TRICKS.length); } while (k === lastTrick); lastTrick = k; W.trick(k);
  const p = W.planeScreen(), d = document.createElement('div'); d.className = 'fl-trick'; d.textContent = TRICKS[k];
  d.style.left = Math.max(90, Math.min(innerWidth - 90, p.x)) + 'px'; d.style.top = Math.max(120, p.y - 60) + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 1200); }
function spot() { const it = cur; let p = null;
  if (it && it.key && /,/.test(it.key)) p = W.screenAtPoint(it.key.split(',').map(Number)); else p = W.planeScreen();
  const d = document.createElement('div'); p = p || { x: innerWidth / 2, y: innerHeight / 2 };
  d.style.cssText = 'position:fixed;width:2px;height:2px;left:' + p.x + 'px;top:' + p.y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); return d; }
function pressure() {   /* every 3 turns: toward about 8 of 10 right; only after 4 of his first 5 */
  const a = R.answers; if (a.length < 5 || a.length % 3) return;
  if (a.slice(0, 5).filter(Boolean).length < 4 && !R.pressureOn) return; R.pressureOn = true;
  const last = a.slice(-3).filter(Boolean).length;
  R.pressure = Math.max(0, Math.min(3, R.pressure + (last === 3 ? 1 : last <= 1 ? -1 : 0)));
  W.speed(speedNow());
  if (last === 3 && !P.calm) S.banner('<b>Faster!</b>', true);
}
function stormStep(ok) {   /* the boss: the storm comes closer with every turn, faster with a miss */
  const L = B.level(R.lv); if (!L.boss) return;
  R.storm = Math.min(1, R.storm + (ok ? 0.05 : 0.14));
  if (MOOD[R.lv] === 'storm') W.setStorm(R.storm);
  if (L.ch === 'c4') W.flood(true, FLOODK[R.lv] + R.storm * 0.5);
  stormBar();
  if (R.storm >= 0.75 && !R.close) { R.close = true; S.banner('<b>' + (L.ch === 'c4' ? 'The water is high!' : MOOD[R.lv] === 'night' ? 'It is almost dark!' : 'The storm is close!') + '</b> Keep going', true); }
}
/* THE FLOOD, stages 1 and 2 (no meter, that is the boss's): the water answers his math. A miss and the lake rises and more fields go
   under; 3 right in a row and it goes down again. Never a timer, never while he thinks. */
function waterStep(ok) {
  const L = B.level(R.lv); if (L.ch !== 'c4' || L.boss) return;
  const was = R.rise || 0;
  if (!ok) R.rise = Math.min(0.4, was + 0.1); else if (R.streak && R.streak % 3 === 0) R.rise = Math.max(0, was - 0.1);
  if (R.rise === was) return;
  W.flood(true, (FLOODK[R.lv] || 0) + R.rise);
  if (R.rise < was) S.banner('<b>The water is going down!</b> 3 in a row', true);
}
function answered(ok) {
  const it = cur; if (!it || !R) return; W.shelter(P.saved || 0);   /* the boys he saved, on the hill by the shul */
  const counts = !it.again && !it.more;
  if (counts) { R.asked++; R.answers.push(ok ? 1 : 0); }
  if (ok) {
    if (counts) R.right++;
    R.streak++; R.best = Math.max(R.best, R.streak); P.drops++;
    S.right(spot(), { what: WHAT[it.kind] }); K.sound(SOUND.right, 0.6); K.music.level(R.streak); setTimeout(hud, 460);
    if (S.MILES(R.streak)) W.fireworks(R.streak >= 6 ? 5 : 3); else if (counts && Math.random() < 0.5) radio();
    if (R.streak >= 5 && has('lamps')) { W.lamps(true); if (R.streak === 5) { K.sound(SOUND.bell, 0.5); S.banner('<b>Wing lamps on!</b> 5 in a row', true); } }
    if (R.streak % 3 === 0) setTimeout(() => W.trick(R.streak / 3 - 1), 300);
    if (counts) { pressure(); stormStep(true); waterStep(true); }
    const run = R; save(); tag();
    setTimeout(async () => { if (R !== run) return; await maybeGust(); if (R === run) next(); }, 900);   /* G-FLIGHT pace: about 1.5 s less a turn than before (MONDAY: fast answers and fast feedback) */
    return;
  }
  /* a miss: the plane goes round; one line why, with the path, the right gate or the right field showing */
  if (!it.again) P.miss[it.lv] = (P.miss[it.lv] || 0) + 1;
  R.streak = 0; W.lamps(MOOD[R.lv] === 'night'); S.wrong(spot()); K.music.level(0); setTimeout(hud, 160); K.sound(SOUND.miss, 0.4);
  if (counts) { pressure(); stormStep(false); waterStep(false); }
  if (it.path) W.path(it.path);
  if (it.d && ((it.d.corners === false && /square corner|rectangle|rhombus/.test(it.t)) || it.d.what === 'ra')) W.showCorners();   /* the square corners show after a miss (chapter 3) */
  const slip = it.v.slip || 'other'; R.slips[it.lv + ':' + slip] = (R.slips[it.lv + ':' + slip] || 0) + 1;
  R.sendBack = R.slips[it.lv + ':' + slip] >= 2;   /* the same mistake twice: the teaching for that mistake */
  /* BOUNDED RE-TEACH (12-24): only a miss on a fresh turn brings the same turn back 2 later and a new one like it 6 later, at most
     RETEACH times a run; a miss on those does not queue more (no endless run). Every miss is kept (P.miss): a level he missed weighs 3 times
     more in the review turns of the runs after it, and the end card says the missed ones come back. Only fresh first-try turns count toward passing, so a re-teach never earns the level. */
  if (!it.again && !it.more && (R.reteach || 0) >= RETEACH) R.later = (R.later || 0) + 1;
  if (!it.again && !it.more && (R.reteach || 0) < RETEACH) {   /* the same turn 2 later, then a new one like it 6 later */
    R.reteach = (R.reteach || 0) + 1;
    const L = B.level(it.lv), inRun = new Set(R.q.filter(x => x.lv === it.lv).map(x => x.i)), fresh = L.items.map((_, i) => i).filter(i => i !== it.i && !inRun.has(i) && L.items[i].kind === L.items[it.i].kind);
    const j = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : (it.i + 1) % L.items.length;
    R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i) }, { at: R.k + 6, it: B.item(it.lv, j), more: true });
  }
  const run = R, on = () => { if (R === run) setTimeout(() => { if (R === run) next(); }, 700); };
  const mine = DROPK[it.kind] && /^\d+,\d+$/.test(it.key || '') ? 'You dropped it at (' + it.key.replace(',', ', ') + '). ' : '';   /* he sees where his drop went (SHOULD, REV-G-FLIGHT-3-R3) */
  if (mine) W.missMark(it.key.split(',').map(Number));
  K.miss({ line: mine + it.v.why, go: R.sendBack ? 'Show me how' : 'Fly on', onGo: R.sendBack ? () => howTo(it, on) : on, howTo: R.sendBack ? null : (h) => { h.close(true); howTo(it, on); } });
  save(); tag();
}
/* between turns, now and then (never while he thinks, off in Calm): one gust of wind a run */
async function maybeGust() { if (P.calm || !R || R.asked < 3 || R.gusted || R.asked >= RUN || Math.random() > 0.22) return; return gust(); }

/* a gust of wind between turns (G-FLIGHT 12-22): the plane rocks, Zeidy laughs it off; once a run, never while he is thinking, off in Calm */
async function gust() {
  if (!W.gust()) return; R.gusted = true; K.sound('game-sfx-wind', 0.5);
  card('<div class="fl-intro"><img src="' + PIC.zeidy + '" alt="Zeidy"><p>A gust of wind! Hold on!</p></div>');
  await new Promise(r => setTimeout(r, 1500)); if (R) radio('Whoa! My hat almost flew to the next farm!');
  await new Promise(r => setTimeout(r, 400));
}

function finish() {
  document.querySelectorAll('.gk-miss').forEach(x => x.remove());   /* a miss bar never stays over the end card */
  const r = R; R = null; cur = null; W.clear(); W.setStorm(0); W.flood(false); W.pilot(false); K.music.stop(); dropBar(false); W.keys(0, 0); W.touch(null);
  const n = Math.max(1, r.asked), ok = r.right, need = Math.ceil(PASS * n / RUN), pass = ok >= need, st = ok >= n ? 3 : pass ? 2 : ok * 2 >= need ? 1 : 0,   /* honest stars: a run far from passing earns none */ old = P.lv[r.lv] || {};
  const secs = Math.round((performance.now() - r.t0) / 1000), rec = pass && (!old.time || secs < old.time);   /* his flight time: shown only at the end, never while he thinks */
  P.lv[r.lv] = { pass: old.pass || pass, best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, st), time: pass ? Math.min(old.time || 1e9, secs) : old.time };
  if (pass && P.miss[r.lv]) P.miss[r.lv] = Math.max(0, P.miss[r.lv] - 2);
  save();
  const L = B.level(r.lv), gear = GEAR.find(g => g.lv === r.lv && pass && !old.pass), unit = L.ch === 'c1' ? 'drops' : L.ch === 'c4' ? 'rescues' : 'landings';
  const fin = pass ? S.finish(st) : S.finish(st).replace(/<p class="st-cheerline"[^>]*>[\s\S]*?<\/p>/, '');   /* not passed: no praise line (the stage's lines say he did it) */
  const html = '<h2>' + (pass ? 'Level done!' : st ? 'Good flying!' : 'Not yet.') + '</h2>' + fin +
    '<p class="fl-res">' + ok + ' of ' + n + ' ' + unit + ' right the first time' + (r.best >= 4 ? ' · best: ' + r.best + ' in a row' : '') + '.</p>' +
    '<p class="fl-res2">' + (pass ? esc(L.name) + ' is done!' : 'Get ' + need + ' of ' + n + ' to finish it. Fly it again!') + '</p>' +
    (pass ? '<p class="fl-time">' + (rec && old.time ? '<b>New record!</b> ' : '') + 'Flight time ' + clock(secs) + (old.time && !rec ? ' · your best ' + clock(old.time) : '') + '</p>' : '') +
    (r.birds || r.tail ? '<p class="fl-chal">' + (r.birds ? 'Birds: you flew round ' + Math.max(0, r.birds - r.bumps) + ' of ' + r.birds + '. ' : '') + (r.tail ? 'Tailwinds: ' + r.tail + '.' : '') + '</p>' : '') +
    ((r.later || 0) + (r.reteach || 0) && !pass ? '<p class="fl-chal">The ones you missed come back next time.</p>' : '') +
    (L.ch === 'c4' && P.saved ? '<p class="fl-chal">Families safe at the barn: ' + P.saved + '</p>' : '') +
    (gear ? '<div class="fl-newgear"><small>You keep</small><b>' + esc(gear.name) + '</b><span>' + esc(gear.what) + '</span></div>' : '');
  const end = () => endCard(r, html, pass);
  if (pass) { ui.innerHTML = ''; W.fireworks(6); const pp = PAY[r.lv] || [PIC.plane]; K.payoff({ bg: pp[0], alt: PAYALT[pp[0]], who: pp[1] || [], line: STORY[r.lv] || 'Level done!', stars: st, go: 'Next', onDone: end }); }
  else { end(); SP((st ? 'Good flying!' : 'Not yet.') + ' Get ' + need + ' right to finish it. Fly it again!'); }
}
function clock(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function endCard(r, html, pass) {
  const list = (new URLSearchParams(location.search).get('lv') || '').split(',').filter(x => B.level(x)), after = list.find(x => !passed(x)) || nextLevel().id;
  const btns = FROM ? go('Back to the lesson') + '<button class="fl-plain" id="again">' + (pass ? 'Fly on' : 'Fly it again') + '</button>'
    : go(pass ? 'Next' : 'Fly it again') + '<button class="fl-plain" id="tomap">The map</button>';
  ui.innerHTML = '<div class="fl-end"><div class="fl-endcard">' + html + '<div class="fl-endbtns">' + btns + '</div></div></div>';
  if (FROM) { $('#go').onclick = backToLesson; $('#again').onclick = () => start(pass ? after : r.lv); return; }
  $('#go').onclick = () => pass ? map() : start(r.lv);
  $('#tomap').onclick = map;
}
function backToLesson() { K.hush(); window.parent.postMessage('half-done', location.origin); }

/* ---------- input: he flies. Arrows / WASD point the plane; a held finger flies it toward the finger; Space or Enter drops or lands ---------- */
const held = {};
function keyVec() { W.keys((held.r ? 1 : 0) - (held.l ? 1 : 0), (held.d ? 1 : 0) - (held.u ? 1 : 0)); }
const KMAP = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 'd', S: 'd' };
addEventListener('keydown', e => {
  if (!R) return;
  if (PZ) { if (e.key === 'p' || e.key === 'P' || e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pause(false); } else if (e.key !== 'Tab') e.preventDefault(); return; }
  if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && $('.fl-run') && !document.querySelector('.gk-miss') && $('#why').hidden) { e.preventDefault(); pause(true); return; }
  if (cur && cur.kind === 'rope' && $('.fl-reel')) {   /* the reel: number keys, - and +; Enter or Space fires */
    if (/^[1-9]$/.test(e.key)) { e.preventDefault(); return reelSet(+e.key); }
    if (e.key === '0') { e.preventDefault(); return reelSet(10); }
    if (e.key === '-' || e.key === '_' || e.key === 'ArrowDown') { e.preventDefault(); return reelSet(reelN - 1); }
    if (e.key === '+' || e.key === '=' || e.key === 'ArrowUp') { e.preventDefault(); return reelSet(reelN + 1); } }
  const k = KMAP[e.key]; if (k) { e.preventDefault(); held[k] = 1; steered = true; keyVec(); P.flew = 1; return; }
  if ((e.key === ' ' || e.key === 'Enter') && !(document.activeElement && document.activeElement.tagName === 'BUTTON')) { e.preventDefault(); act(); }
});
addEventListener('keyup', e => { const k = KMAP[e.key]; if (k) { held[k] = 0; keyVec(); } });
addEventListener('blur', () => { Object.keys(held).forEach(k => { held[k] = 0; }); if (W) { W.keys(0, 0); W.touch(null); } });
const cv = $('#world'); let finger = null;
cv.style.touchAction = 'none';
/* G-FLIGHT pace 12-23 (REV-G-FLIGHT2 MUST: a boy who knew every answer needed about 9 s an answer, paper takes 3):
   a TAP on a crossing, a field or a gate sends the plane straight there; it drops or lands when it arrives (the point he picks is
   still the math). Holding and moving the finger steers, as before; the arrow keys cancel the tap and steer. */
let tapAt = null;
function tapTarget(x, y) { if (!R || !cur || !armed || cur.ok != null) return null; const pk = W.pickAt(x, y, /^roof/.test(cur.kind)); if (!pk) return null;
  if (DROPK[cur.kind] && pk.type === 'cross') return pk;
  if (cur.kind === 'land' && pk.type === 'field') return pk;
  if (GATEK[cur.kind] && pk.type === 'gate' && W.gatesShown()) return pk;
  return null; }
cv.addEventListener('pointerdown', e => { if (!R || PZ) return; P.flew = 1; steered = true; const pk = tapTarget(e.clientX, e.clientY);
  if (pk && W.goTo(pk)) { aimAt = null; clearTimeout(graceT); dropBar(false);   /* MUST-F3: from the tap on, only the tapped spot */ tapAt = { id: e.pointerId, x: e.clientX, y: e.clientY }; W.touch(null); finger = null; P.tapped = 1; K.sound('sfx-tap-1', 0.3); return; }
  W.goTo(null); finger = e.pointerId; W.touch(e.clientX, e.clientY); });
addEventListener('pointermove', e => { if (finger === e.pointerId) return W.touch(e.clientX, e.clientY);
  if (tapAt && tapAt.id === e.pointerId && Math.hypot(e.clientX - tapAt.x, e.clientY - tapAt.y) > 18) { tapAt = null; W.goTo(null); finger = e.pointerId; W.touch(e.clientX, e.clientY); } });
function arrive(o) { if (!R || !cur || !armed || cur.ok != null) return; aimAt = o.at; act(); }
const lift = e => { if (tapAt && tapAt.id === e.pointerId) tapAt = null; if (finger === e.pointerId) { finger = null; W.touch(null); } };
addEventListener('pointerup', lift); addEventListener('pointercancel', lift);

/* ---------- start ---------- */
(async function () {
  W = await createWorld($('#world'));
  W.on({ gate: gatePassed, over: overNow, boost: onTail, bump: onBump, arrive, steer: () => { steered = true; } });
  W.onLightning(() => { if (R && !P.calm) setTimeout(() => K.sound('sfx-thunder-1', 0.25), 500); });
  window.__flight = { W, B, state: () => ({ R, cur: cur && { lv: cur.lv, i: cur.i, keys: cur.keys, kind: cur.kind, d: cur.d, ok: cur.ok, need: cur.need, done: cur.done, phase: cur.phase, again: cur.again, more: cur.more }, armed, P, stage: S.state() }), choose: (k, w) => choose(k, w), act, gatePassed, start, map, title, radio: (l) => radio(l), RADIO };
  document.body.classList.add('fl-ready');
  const q = new URLSearchParams(location.search), list = (q.get('lv') || '').split(',').filter(x => B.level(x)), want = (list.length ? B.level(list.find(x => !passed(x)) || list[0]) : null) || B.levels.find(l => l.skill === q.get('skill'));
  if (want) { P.seen = true; save(); start(want.id); } else title();
})();
