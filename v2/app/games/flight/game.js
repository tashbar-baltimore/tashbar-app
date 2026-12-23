/* v2/app/games/flight/game.js: THE VALLEY FLIGHT (2.0, seat C-GEO; design card docs/v2-all/pieces/C-GEO.md). An action game with a
   story; the practice and deepening of g4-math/grid5 (points on a grid) and g4-math/shp5 (sorting shapes).
   Story: the river took the bridge to Zeidy's farm, and the simcha is tonight. Zeidy's red mail plane flies everything in. From the sky
   the farm is a grid: the fields are squares, the two roads have number posts. Drop each crate on its point; land on the right field.
   THE MOVE IS THE MATH: the crossing he drops on, the gate he flies through, the field he lands on IS his answer (FLIGHTBANK.judge
   decides, never the screen). The wrong gates and fields are the lesson's own slips. GAME LOOP FIRST (G-FLIGHT 2026-12-23): he flies
   the plane himself the whole run (arrow keys / WASD or a drag on the farm; world.js PILOT): across, then up, over the real grid; the
   crossing under his shadow when he drops, the ring he flies down through, the field under him when he lands. ?steer=0 = the old taps.
   FOCUS-TRAINING: the second job is the birds that cross the farm while he flies (fly round them; old way: tap to climb between
   turns); the storm's wind pushes him sideways; the pressure (the plane's speed, how often birds come) moves
   every 3 turns toward about 8 of 10 right, only after 4 of his first 5; the skill never moves inside a run; "Calm sky" turns it off.
   Money: only the lesson stage and the server (S.right / S.wrong; GameCore gameRight, gameStreak, gameBest). */
import { createWorld } from './world.js';

const B = window.FLIGHTBANK, HP = window.FLIGHTHELP, S = window.STAGE, K = window.GKIT, esc = HP.esc;
const $ = (q) => document.querySelector(q), ui = $('#ui');
const SP = (x) => S.speak(HP.spoken(x));
const KEY = 'valleyflight1', RUN = 12, PASS = 10, REVIEW = 3, FAST_MS = 5000;
const FROM = new URLSearchParams(location.search).get('from') === 'lesson';
/* GAME LOOP FIRST (G-FLIGHT 2026-12-23): he flies the plane himself (world.js PILOT). ?steer=0 is the old way (tap a crossing, a ring
   or a field and the plane flies there by itself), kept only for a boy who cannot steer. */
const FLY = new URLSearchParams(location.search).get('steer') !== '0';
let TOUCH = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
addEventListener('pointerdown', e => { if (e.pointerType === 'touch') TOUCH = true; }, { capture: true });
const DROPS = ['drop', 'corner', 'walk'], RINGS = ['gate', 'what', 'far', 'count', 'roads'];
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
const SOUND = { right: 'game-sfx-glide', thud: 'game-sfx-water', miss: 'game-sfx-soft-miss', bell: 'game-sfx-horn' };   /* /sounds/game-sfx-glide.mp3 /sounds/game-sfx-water.mp3 /sounds/game-sfx-horn.mp3 /sounds/game-sfx-soft-miss.mp3 /sounds/game-sfx-wind.mp3 /sounds/sfx-thunder-1.mp3 /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3 /sounds/sfx-whoosh-2.mp3 */
const MOOD = { G1: 'day', G2: 'day', G3: 'gold', G4: 'storm', F1: 'gold', F2: 'gold', F3: 'day', F4: 'night', E1: 'day', E2: 'gold', E3: 'gold' };
const PAY = { E1: [PIC.title, [ZEIDY]], E2: [PIC.plane], E3: [PIC.title, [SHMULI]], G1: [PIC.plane], G2: [PIC.plane], G3: [PIC.title, [ZEIDY]], G4: [PIC.storm, [SHMULI]], F1: [PIC.title, [ZEIDY]], F2: [PIC.plane], F3: [PIC.title, [SHMULI]], F4: [PIC.party] };
const PAYALT = { [PIC.plane]: 'Zeidy points to the sky beside the small red plane; Shmuli holds a crate', [PIC.title]: 'The valley fields from the sky, the red plane over them',
  [PIC.storm]: 'Dark storm clouds over the valley; the red plane flies low to the barn', [PIC.party]: 'Zeidy, Shmuli, Eli and the men dance by the barn at the simcha' };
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
  night: ['The lanterns brought you in!', 'A quiet landing. The neighbors are sleeping.', 'I can hear the music from the barn!', 'Not even the owl heard that one.', 'Shmuli says I snore louder than the engine.']
};
/* THE RACE TO THE FARM (G-FLIGHT 12-23, MONDAY "rivals, suspense"): Eli flies his own crates in, a crate every turn, never faster
   while he thinks. Each first-try right drop is a crate for him; 3 in a row is a tailwind (half a crate more). Misses let Eli catch
   up. A boy who gets about 10 of 12 beats Eli; the money never depends on the race (only S.right, the server's rates). */
const ELI_PACE = 0.9, TAILWIND = 0.5;
const ELI = {   /* Eli on the radio: friendly, about himself, never about the boy's mistakes */
  ahead: ['Eli: Catch me if you can!', 'Eli: My plane is yellow and fast!', 'Eli: I am almost at the barn!', 'Eli: Beep beep! Here I come!'],
  passed: ['Eli: Hey! Save some crates for me!', 'Eli: How are you so fast?', 'Eli: My plane needs a bigger engine.', 'Eli: Wait for me!'],
  win: ['Eli: You beat me! Next time I win.', 'Eli: Wow. You are the best pilot in the valley!'],
  lose: ['Eli: I got there first! Race you again?', 'Eli: So close! Fly it again?'] };
const LINE = {   /* Zeidy at the start of each level (said, and shown on the card) */
  G1: 'Find the red flare. Across first, then up.',
  G2: 'Drop each crate on its point.',
  G3: 'Light the landing field. Then fly the paths.',
  G4: 'A storm is coming! Drop it all before it gets here.',
  F1: 'Land on the field I ask for. Read the sides.',
  F2: 'Now look at the corners.',
  F3: 'Fold each field in your mind.',
  F4: 'It is dark. The lanterns show the fields. Land on each!',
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
function stars(n) { return '<span class="fl-stars">' + [1, 2, 3].map(i => '<b class="' + (i <= n ? 'on' : '') + '">★</b>').join('') + '</span>'; }
function map() {
  K.music.play('game-music-play'); W.clear(); W.grid(true); W.frameFor(0.05);
  const nx = nextLevel();
  ui.innerHTML = '<div class="fl-map"><div class="fl-mapcard">' + B.chapters.map(ch => '<h2>' + esc(ch.name) + '</h2><ol class="fl-levels">' +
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
  const L = B.level(id); K.hush();
  R = { lv: id, q: pickRun(id), k: 0, right: 0, asked: 0, me: 0, eli: 0, lead: null, again: [], streak: 0, best: 0, answers: [], slips: {}, pressure: 0, birds: 0, dodged: 0, storm: L.boss ? 0.35 : 0 };   /* the boss starts in rain and wind; the dark closes in */
  S.mount({ grower: { label: L.ch === 'c1' ? 'Crates' : 'Fields', slots: RUN }, key: 'flight' });
  W.setMood(MOOD[id] || 'day'); W.lamps(MOOD[id] === 'night'); W.speed(speedNow()); W.still(K.still()); if (MOOD[id] === 'storm') W.setStorm(R.storm);
  W.pilot(FLY); W.rival(FLY);
  K.music.play(L.boss ? 'game-music-boss' : 'game-music-play'); K.music.level(0);
  ui.innerHTML = '<div class="fl-run' + (FLY ? ' fl-fly' : '') + '"><div id="hud"></div><div class="fl-card" id="card"></div><div class="fl-drop" id="dropbar" hidden>' + go('Drop', 'dropgo') + '</div><div class="fl-why" id="why" hidden></div><div class="fl-hint" id="hint" hidden></div></div>';
  $('#dropgo').onclick = () => (FLY ? action() : dropNow());
  hud(); fitCam();
  card('<div class="fl-intro' + (L.boss ? ' fl-boss' : '') + '"' + (L.boss ? ' style="background-image:url(' + (MOOD[id] === 'night' ? PIC.night : PIC.storm) + ')"' : '') + '><img src="' + PIC.zeidy + '" alt="Zeidy"><p>' + HP.nums(LINE[id] || '') + '</p></div>');
  SP(LINE[id] || '');
  const run = R; setTimeout(() => { if (R === run) next(); }, 2100);
  if (FLY && !P.eliTold) { P.eliTold = 1; save(); setTimeout(() => { if (R === run) radio('Eli: Race you to the farm! I fly one crate each turn. I wait while you think.', true); }, 2600); }
}
function speedNow() { return (P.calm ? 0.8 : 1 + (R ? R.pressure : 0) * 0.25) + (has('engine') ? 0.2 : 0); }
function hud() { const h = $('#hud'); if (!h) return; h.innerHTML = S.hud() + '<div class="fl-tag" id="tag"></div>' + (FLY && R ? '<div class="fl-race" id="race" aria-label="The race to the farm"></div>' : '') + (R && B.level(R.lv).boss ? '<div class="fl-storm' + (MOOD[R.lv] === 'night' ? ' dark' : '') + '" id="storm"><span>' + (MOOD[R.lv] === 'night' ? 'The dark' : 'The storm') + '</span><i><b></b></i><span>The farm</span></div>' : ''); S.wire(); tag(); stormBar(); raceBar(); }
function raceBar() { const b = $('#race'); if (!b || !R) return; const m = Math.round(R.me * 10) / 10, e = Math.round(R.eli * 10) / 10, W2 = Math.max(RUN, m, e);
  b.innerHTML = '<span class="fl-rme" style="width:' + Math.round(100 * m / W2) + '%"><b>You ' + crates(m) + '</b></span><span class="fl-reli" style="width:' + Math.round(100 * e / W2) + '%"><b>Eli ' + crates(e) + '</b></span>'; }
function crates(n) { return Math.floor(n) + (n % 1 >= 0.5 ? '½' : ''); }
function stormBar() { const b = document.querySelector('#storm b'); if (b && R) b.style.width = Math.round(R.storm * 100) + '%'; }
function tag() { const t = $('#tag'); if (t && R) t.textContent = (B.level(R.lv).ch === 'c1' ? 'Crate ' : 'Field ') + Math.min(RUN, Math.max(1, R.asked + (cur && cur.ok != null && !cur.again && !cur.more ? 0 : 1))) + ' of ' + RUN + (R.streak >= 3 ? ' · ' + R.streak + ' in a row' : ''); }
function card(html) { const c = $('#card'); if (c) { c.innerHTML = html; c.style.visibility = ''; } fitCam(); }
/* the camera keeps the whole farm below the card */
function fitCam() { requestAnimationFrame(() => { const c = $('#card'), h = $('#hud'); let b = 0; [c, h].forEach(e => { if (e) { const r = e.getBoundingClientRect(); b = Math.max(b, r.bottom); } }); W.frameFor(Math.min(0.42, b / innerHeight + 0.01)); }); }

function next() {
  if (!R || !$('#why')) return;
  $('#why').hidden = true; W.pause(false); dropBar(false); W.aim(null); W.aimMode(false); aimAt = null;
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
  W.clearMoved(); W.windOn(false);
  setTimeout(() => { if (cur === it && R) { armed = true; it.t0 = performance.now(); W.windOn(true);
    if (FLY) { const dr = DROPS.indexOf(it.kind) >= 0; W.aimMode(dr); if (dr || it.kind === 'land') dropBar(true, dr ? 'Drop' : 'Land'); }
    if (!P['taught_' + it.kind]) hint((FLY ? FLYTAP_() : TAP)[it.kind]); maybeFlock(it); } }, 700);
}
/* how to fly, said once per kind of turn (G-FLIGHT GAME LOOP FIRST) */
const FLYHOW = () => TOUCH ? 'Drag on the farm to fly.' : 'Arrow keys fly the plane.', SPC = () => TOUCH ? '.' : ' (Space).';
const FLYTAP_ = () => { const KEYS = FLYHOW(); return { gate: KEYS + ' Fly through the ring with the answer.', what: KEYS + ' Fly through the ring with the answer.', far: KEYS + ' Fly through the ring with the answer.',
  count: KEYS + ' Fly through the ring with the answer.', roads: KEYS + ' Fly through the ring with the answer.',
  drop: KEYS + ' Fly over the point. Then Drop' + SPC(), corner: KEYS + ' Fly over the empty corner. Then Drop' + SPC(),
  walk: KEYS + ' Fly to the new point. Then Drop' + SPC(), land: KEYS + ' Fly over the field. Then Land' + SPC() }; };
/* his action: drop on the crossing under his shadow, or land on the field under him */
function action() {
  if (!R || !cur || !armed || cur.ok != null) return;
  if (DROPS.indexOf(cur.kind) >= 0) { const c = W.pilotCross(); if (!c) return hint('Fly right over a crossing. Then Drop.');
    if (cur.kind === 'corner' && cur.d.lit.some(p => p[0] === c[0] && p[1] === c[1])) return hint('A lantern is there. Fly to the empty corner.');
    return choose(c[0] + ',' + c[1], { at: c }); }
  if (cur.kind === 'land') { const f = W.fieldUnder(); if (f == null) return hint('Fly over a field. Then Land.'); return choose(cur.keys[f], { field: f }); }
}
/* the second job, while he flies: a flock crosses the farm; he flies round it (after his first 4 turns; never in Calm sky) */
function maybeFlock(it) {
  if (!FLY || P.calm || !R || R.asked < 4 || Math.random() > 0.25 + R.pressure * 0.12) return;
  const run = R, t0 = performance.now(), wait = 6000 + Math.random() * 2500;   /* REV1 MUST: never while he reads: 6 s or more after the question, and only once he is flying */
  const tryIt = () => { if (R !== run || cur !== it || it.ok != null) return; if (performance.now() - t0 < wait || !W.moved()) return setTimeout(tryIt, 500); go(); };
  setTimeout(tryIt, 1000);
  function go() { const p = W.flock(3 + R.pressure); if (!p) return; R.birds++;
    if (!P.birdsTold) { P.birdsTold = 1; hint('Birds! Fly around them.'); } K.sound('sfx-whoosh-2', 0.25);
    p.then(clean => { if (R === run && clean) R.dodged++; }); } }
const TAP = { gate: 'Tap a gate to fly through it.', what: 'Tap a gate to fly through it.', far: 'Tap a gate to fly through it.', count: 'Tap a gate to fly through it.', roads: 'Tap a gate to fly through it.',
  drop: 'Tap a crossing on the farm. Then tap Drop.', corner: 'Tap a crossing for the lantern. Then tap Drop.', walk: 'Tap a crossing on the farm. Then tap Drop.', land: 'Tap a field to land on it.' };
/* the turn's things on the farm */
function build(it) {
  W.clear(); const d = it.d, ch1 = ['gate', 'what', 'drop', 'far', 'corner', 'walk'].indexOf(it.kind) >= 0; W.grid(ch1);
  if (it.kind === 'gate') { W.flare(d.flare, 'red'); W.gates(it.labels); }
  else if (it.kind === 'what') { W.houses(d.houses); W.gates(it.labels); }
  else if (it.kind === 'far') { W.flare(d.a, 'red'); W.flare(d.b, 'blue'); W.gates(it.labels); }
  else if (it.kind === 'corner') d.lit.forEach(p => W.lantern(p));
  else if (it.kind === 'walk') W.flare(d.from, 'red');
  else if (it.kind === 'land') W.fields(d.fields, { shapes: B.shapes, labels: d.labels, corners: d.corners });
  else if (it.kind === 'count') { W.fields(d.fields, { shapes: B.shapes, labels: false, corners: d.what === 'pp' }); W.gates(it.labels); }
  else if (it.kind === 'roads') { W.roads(d); W.gates(it.labels); }
}
function hint(t) { const h = $('#hint'); if (!h) return; h.hidden = false; h.textContent = t; setTimeout(() => { if (h.textContent === t) h.hidden = true; }, 4500); }
function dropBar(on, label) { const b = $('#dropbar'); if (b) { b.hidden = !on; const g = b.querySelector('.st-go'); if (g && label) g.textContent = label; } }
function howTo(it, after) {
  W.pause(true);
  const w = $('#why'); w.hidden = false;
  w.innerHTML = '<h3>How to do it</h3><ol>' + HP.steps(it.lv).map(s => '<li>' + HP.nums(s) + '</li>').join('') + '</ol>' +
    (FROM && after && R && R.sendBack ? '<div class="fl-whygo"><button class="fl-plain" id="tolesson">Back to the lesson</button>' + go('Fly on', 'gotit') + '</div>' : '<div class="fl-whygo">' + go('Got it', 'gotit') + '</div>');
  SP(HP.steps(it.lv).join(' '));
  $('#gotit').onclick = () => { K.hush(); w.hidden = true; W.pause(false); if (after) after(); };
  const tl = $('#tolesson'); if (tl) tl.onclick = backToLesson;
}

/* ---------- his answer: a gate, a field, or a crossing then Drop ---------- */
function tap(x, y) {
  if (!R || !cur) return;
  if (W.flockLive()) { if (W.climb()) K.sound('sfx-whoosh-2', 0.4); return; }   /* any tap climbs */
  if (!armed || cur.ok != null) return;
  const h = W.pickAt(x, y); if (!h) return;
  const k = cur.kind;
  if ((k === 'gate' || k === 'what' || k === 'far' || k === 'count' || k === 'roads') && h.type === 'gate') return choose(cur.keys[h.i], { gate: h.i });
  if (k === 'land' && h.type === 'field') return choose(cur.keys[h.i], { field: h.i });
  if ((k === 'drop' || k === 'corner' || k === 'walk') && h.type === 'cross') {
    if (k === 'corner' && cur.d.lit.some(p => p[0] === h.x && p[1] === h.y)) return hint('A lantern is there. Pick the empty corner.');
    const hb = $('#hint'); if (hb) hb.hidden = true;   /* he has tapped: the hint goes so the numbers stay clear */
    aimAt = [h.x, h.y]; W.aim(aimAt); dropBar(true); K.sound('game-sfx-page', 0.3);
  }
}
function dropNow() { if (!aimAt || !armed || !cur || cur.ok != null) return; choose(aimAt[0] + ',' + aimAt[1], { at: aimAt.slice() }); }
async function choose(key, where) {
  const it = cur, v = B.judge(it.lv, it.i, key);   /* THE JUDGE decides, never the screen */
  armed = false; dropBar(false); W.windOn(false); P['taught_' + it.kind] = 1; const h = $('#hint'); if (h) h.hidden = true;
  it.ok = v.ok; it.v = v; it.key = key;
  const fast = v.ok && !it.again && it.t0 && performance.now() - (FLY ? Math.max(it.t0, W.moved() || it.t0) : it.t0) < FAST_MS;   /* flying: from his first move (REV1), so the flight time is not counted as thinking */
  K.sound('sfx-whoosh-2', 0.35);
  W.aimMode(false);
  if (where.gate != null && FLY) { W.ringHit(where.gate, v.ok); W.gateLight(where.gate, v.ok ? 'right' : 'wrong'); if (!v.ok) W.gateLight(it.keys.indexOf(v.right), 'right'); await new Promise(r => setTimeout(r, v.ok ? 350 : 600)); }
  else if (where.gate != null) { await W.through(where.gate, v.ok); W.gateLight(where.gate, v.ok ? 'right' : 'wrong'); if (!v.ok) W.gateLight(it.keys.indexOf(v.right), 'right'); }
  else if (where.field != null) { await W.touchdown(where.field, v.ok); if (!v.ok) { W.fieldLight(where.field, 'wrong'); W.fieldLight(it.keys.indexOf(v.right), 'right'); } else W.fieldLight(where.field, 'right'); }
  else { W.aim(null); const at = FLY ? await W.dropHere(where.at, it.kind === 'corner' ? 'lantern' : 'crate') : await W.drop(where.at, it.kind === 'corner' ? 'lantern' : 'crate', v.ok); W.land(); K.sound(SOUND.thud, 0.4); W.burst(at.x, 0.6, at.z, v.ok ? 50 : 16, v.ok ? 0xe8d29a : 0x9a8a70, v.ok ? 4 : 1.5, v.ok ? 10 : 4); if (v.ok) W.people(at, 2); }
  if (!R || cur !== it) return;
  if (fast) { trick(); if (FLY) W.boost(2.5); }
  answered(v.ok);
}
const TRICKS = ['Fast and right!', 'Quick and right!', 'Right on the point!', 'A clean drop!', 'Fast thinking!', 'Quick work!'];   /* plain words (no figures of speech) */
const WHAT = { gate: 'the point', what: 'the point', far: 'how far', count: 'the number', roads: 'the roads', drop: 'the point', corner: 'the last corner', walk: 'the point', land: 'the field' };
let lastRadio = '';
function radio(line, eli) {   /* Zeidy on the radio: a small note by the corner, no tap, no voice (it never talks over the next question) */
  const L = R && B.level(R.lv); if (!L) return;
  const pool = RADIO[MOOD[R.lv] === 'storm' ? 'storm' : MOOD[R.lv] === 'night' ? 'night' : L.ch] || RADIO.c2;
  if (!line) { do { line = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && line === lastRadio); } lastRadio = line;
  document.querySelectorAll('.fl-radio').forEach(x => x.remove());
  const d = document.createElement('div'); d.className = 'fl-radio'; d.setAttribute('role', 'status');
  d.innerHTML = eli ? '<p><small>Eli on the radio</small>' + esc(line.replace(/^Eli: /, '')) + '</p>' : '<img src="' + PIC.zeidy + '" alt=""><p><small>Zeidy on the radio</small>' + esc(line) + '</p>'; document.body.appendChild(d); setTimeout(() => d.remove(), 2000); }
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
  stormBar();
  if (R.storm >= 0.75 && !R.close) { R.close = true; S.banner('<b>' + (MOOD[R.lv] === 'night' ? 'It is almost dark!' : 'The storm is close!') + '</b> Keep going', true); }
}
function answered(ok) {
  const it = cur; if (!it || !R) return;
  const counts = !it.again && !it.more;
  if (counts) { R.asked++; R.answers.push(ok ? 1 : 0); if (FLY) race(ok); }
  if (ok) {
    if (counts) R.right++;
    R.streak++; R.best = Math.max(R.best, R.streak); P.drops++;
    S.right(spot(), { what: WHAT[it.kind] }); K.sound(SOUND.right, 0.6); K.music.level(R.streak); setTimeout(hud, 460);
    if (S.MILES(R.streak)) W.fireworks(R.streak >= 6 ? 5 : 3); else if (counts && Math.random() < 0.5) radio();
    if (R.streak >= 5 && has('lamps')) { W.lamps(true); if (R.streak === 5) { K.sound(SOUND.bell, 0.5); S.banner('<b>Wing lamps on!</b> 5 in a row', true); } }
    if (R.streak % 3 === 0) setTimeout(() => W.trick(R.streak / 3 - 1), 300);
    if (counts) { pressure(); stormStep(true); }
    const run = R; save(); tag();
    setTimeout(async () => { if (R !== run) return; if (!FLY) await maybeBirds(); else if (R.asked >= 3 && !R.gusted && !P.calm && Math.random() < 0.18) gust(); if (R === run) next(); }, 900);   /* G-FLIGHT pace: about 1.5 s less a turn than before (MONDAY: fast answers and fast feedback) */
    return;
  }
  /* a miss: the plane goes round; one line why, with the path, the right gate or the right field showing */
  if (!it.again) P.miss[it.lv] = (P.miss[it.lv] || 0) + 1;
  R.streak = 0; W.lamps(MOOD[R.lv] === 'night'); S.wrong(spot()); K.music.level(0); setTimeout(hud, 160); K.sound(SOUND.miss, 0.4);
  if (counts) { pressure(); stormStep(false); }
  if (it.path) W.path(it.path);
  if (it.d && ((it.d.corners === false && /square corner|rectangle|rhombus/.test(it.t)) || it.d.what === 'ra')) W.showCorners();   /* the square corners show after a miss (chapter 3) */
  const slip = it.v.slip || 'other'; R.slips[it.lv + ':' + slip] = (R.slips[it.lv + ':' + slip] || 0) + 1;
  R.sendBack = R.slips[it.lv + ':' + slip] >= 2;   /* the same mistake twice: the teaching for that mistake */
  if (!it.again) {   /* the same turn 2 later, then a new one like it 6 later */
    const L = B.level(it.lv), inRun = new Set(R.q.filter(x => x.lv === it.lv).map(x => x.i)), fresh = L.items.map((_, i) => i).filter(i => i !== it.i && !inRun.has(i) && L.items[i].kind === L.items[it.i].kind);
    const j = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : (it.i + 1) % L.items.length;
    R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i) }, { at: R.k + 6, it: B.item(it.lv, j), more: true });
  }
  const run = R, on = () => { if (R === run) setTimeout(() => { if (R === run) next(); }, 700); };
  K.miss({ line: it.v.why, go: R.sendBack ? 'Show me how' : 'Fly on', onGo: R.sendBack ? () => howTo(it, on) : on, howTo: R.sendBack ? null : (h) => { h.close(true); howTo(it, on); } });
  save(); tag();
}
/* the race: Eli moves a crate a turn; he moves only with right answers (and a tailwind on a streak) */
function race(ok) {
  const was = R.me > R.eli ? 'me' : R.eli > R.me ? 'eli' : null;
  R.eli += ELI_PACE; W.rivalStep(ELI_PACE);
  if (ok) { R.me += 1 + (R.streak >= 2 ? TAILWIND : 0); if (R.streak === 2 && !R.tailTold) { R.tailTold = 1; W.boost(3); setTimeout(() => radio('Tailwind! 3 in a row flies you half a crate more.'), 1400); } }
  const now = R.me > R.eli + 0.01 ? 'me' : R.eli > R.me + 0.01 ? 'eli' : was;
  if (now !== R.lead && R.asked > 1) { if (now === 'me') { W.rivalCheer(); setTimeout(() => radio(pick(ELI.passed), true), 1300); } else if (now === 'eli' && ok) setTimeout(() => radio(pick(ELI.ahead), true), 1300); }
  R.lead = now; raceBar();
}
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
/* the second job: now and then birds cross in front of the plane; tap to climb over them */
async function maybeBirds() {
  if (P.calm || !R || R.asked < 2 || R.asked >= RUN) return;
  if (Math.random() > 0.3 + R.pressure * 0.1) { if (R.asked >= 3 && !R.gusted && Math.random() < 0.22) return gust(); return; }
  W.clear(); card('<div class="fl-intro"><p>Birds! Tap to climb.</p></div>'); if (!P.birdsTold) { P.birdsTold = 1; SP('Birds! Tap to climb.'); }
  const p = W.birds(); if (!p) return; R.birds++;
  const hit = await p;
  if (hit) { K.sound(SOUND.miss, 0.3); hint('The birds got in the way. Tap to climb!'); } else { R.dodged++; K.sound('sfx-whoosh-2', 0.3); }
  await new Promise(r => setTimeout(r, 500));
}

/* a gust of wind between turns (G-FLIGHT 12-22): the plane rocks, Zeidy laughs it off; once a run, never while he is thinking, off in Calm */
async function gust() {
  if (!W.gust()) return; R.gusted = true; K.sound('game-sfx-wind', 0.5);
  if (FLY) { radio('Whoa! My hat almost flew to the next farm!'); return; }   /* flying: the gust shoves the plane; he steers back (no card, no wait) */
  card('<div class="fl-intro"><img src="' + PIC.zeidy + '" alt="Zeidy"><p>A gust of wind! Hold on!</p></div>');
  await new Promise(r => setTimeout(r, 1500)); if (R) radio('Whoa! My hat almost flew to the next farm!');
  await new Promise(r => setTimeout(r, 400));
}

function finish() {
  const r = R; R = null; cur = null; W.pilot(false); W.rival(false); W.clear(); W.setStorm(0); K.music.stop(); dropBar(false);
  const n = Math.max(1, r.asked), ok = r.right, need = Math.ceil(PASS * n / RUN), pass = ok >= need, st = ok >= n ? 3 : pass ? 2 : 1, old = P.lv[r.lv] || {};
  P.lv[r.lv] = { pass: old.pass || pass, best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, st) };
  if (pass && P.miss[r.lv]) P.miss[r.lv] = Math.max(0, P.miss[r.lv] - 2);
  save();
  const L = B.level(r.lv), gear = GEAR.find(g => g.lv === r.lv && pass && !old.pass), unit = L.ch === 'c1' ? 'drops' : 'landings';
  const html = '<h2>' + (pass ? 'Level done!' : 'Good flying!') + '</h2>' + S.finish(st) +
    '<p class="fl-res">' + ok + ' of ' + n + ' ' + unit + ' right the first time' + (r.best >= 4 ? ' · best: ' + r.best + ' in a row' : '') + '.</p>' +
    '<p class="fl-res2">' + (pass ? esc(L.name) + ' is done!' : 'Get ' + need + ' of ' + n + ' to finish it. Fly it again!') + '</p>' +
    (FLY && r.asked ? '<p class="fl-chal fl-raceres">' + (r.me > r.eli ? 'You beat Eli to the farm! You ' + crates(r.me) + ', Eli ' + crates(r.eli) + '.' : 'Eli got to the farm first: Eli ' + crates(r.eli) + ', you ' + crates(r.me) + '. Right answers fly you faster!') + '</p>' : '') +
    (r.birds ? '<p class="fl-chal">Birds: you ' + (FLY ? 'flew around ' : 'climbed over ') + r.dodged + ' of ' + r.birds + '.</p>' : '') +
    (gear ? '<div class="fl-newgear"><small>You keep</small><b>' + esc(gear.name) + '</b><span>' + esc(gear.what) + '</span></div>' : '');
  const end = () => endCard(r, html, pass);
  if (FLY && r.asked) setTimeout(() => radio(pick(r.me > r.eli ? ELI.win : ELI.lose), true), 600);
  if (pass) { ui.innerHTML = ''; W.fireworks(6); const pp = PAY[r.lv] || [PIC.plane]; K.payoff({ bg: pp[0], alt: PAYALT[pp[0]], who: pp[1] || [], line: STORY[r.lv] || 'Level done!', stars: st, go: 'Next', onDone: end }); }
  else { end(); SP('Good flying! Get ' + need + ' right to finish it. Fly it again!'); }
}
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

/* ---------- input: tap the farm, a gate, a field; keys 1-3 for gates and fields; Enter drops ---------- */
/* FLYING (G-FLIGHT GAME LOOP FIRST): arrows / WASD steer (Right = across bigger, Up = up bigger), Space or Enter drops or lands;
   on the farm a drag steers (the plane chases his finger) and a tap flies it to that spot */
const held = {};
const DIRK = { ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0], ArrowRight: [1, 0], d: [1, 0], D: [1, 0], ArrowUp: [0, -1], w: [0, -1], W: [0, -1], ArrowDown: [0, 1], s: [0, 1], S: [0, 1] };
function steerKeys() { let x = 0, z = 0; for (const k in held) if (held[k] && DIRK[k]) { x += DIRK[k][0]; z += DIRK[k][1]; } W.input(Math.sign(x), Math.sign(z)); }
addEventListener('keydown', e => {
  if (!FLY || !R || !W || !W.piloting() || e.target.closest('input,textarea,select')) return;
  if (DIRK[e.key]) { e.preventDefault(); held[e.key] = 1; steerKeys(); return; }
  if ((e.key === ' ' || e.key === 'Enter') && cur && armed && cur.ok == null && (DROPS.indexOf(cur.kind) >= 0 || cur.kind === 'land') && !e.target.closest('button')) { e.preventDefault(); action(); }
});
addEventListener('keyup', e => { if (DIRK[e.key]) { held[e.key] = 0; if (W) steerKeys(); } });
addEventListener('blur', () => { for (const k in held) held[k] = 0; if (W) W.input(0, 0); });
let drag = null;
function pilotDown(e) { if (!W.piloting()) return false; const p = W.floorAt(e.clientX, e.clientY); if (!p) return true; drag = e.pointerId; W.steerTo(p, true); return true; }
addEventListener('pointermove', e => { if (drag === e.pointerId && W && W.piloting()) { const p = W.floorAt(e.clientX, e.clientY); if (p) W.steerTo(p, true); } });
addEventListener('pointerup', e => { if (drag === e.pointerId) { drag = null; if (W) W.steerTo(W.floorAt(e.clientX, e.clientY), false); } });   /* let go: he flies on to that spot and stops there */

addEventListener('keydown', e => {
  if (FLY) return;
  if (!R || !cur) return;
  if (e.key === ' ' && W.flockLive()) { e.preventDefault(); W.climb(); return; }
  if (!armed) return;
  const d = parseInt(e.key, 10);
  if (d >= 1 && d <= 3 && cur.keys) { e.preventDefault(); if (cur.kind === 'land') return choose(cur.keys[d - 1], { field: d - 1 }); if (W.gatesShown()) return choose(cur.keys[d - 1], { gate: d - 1 }); }
  if (e.key === 'Enter' && aimAt) { e.preventDefault(); dropNow(); }
});
$('#world').addEventListener('pointerdown', e => { if (FLY && W && pilotDown(e)) return; tap(e.clientX, e.clientY); });

/* ---------- start ---------- */
(async function () {
  W = await createWorld($('#world'));
  W.onRing(i => { if (!FLY || !R || !cur || !armed || cur.ok != null || RINGS.indexOf(cur.kind) < 0 || !cur.keys) return; choose(cur.keys[i], { gate: i }); });
  W.onBump(() => { if (!R) return; K.sound(SOUND.miss, 0.3); if (!R.bonked) { R.bonked = 1; hint('Bonk! The birds bumped you. Fly around them.'); } });
  W.onLightning(() => { if (R && !P.calm) setTimeout(() => K.sound('sfx-thunder-1', 0.25), 500); });
  window.__flight = { W, B, state: () => ({ R, cur: cur && { lv: cur.lv, i: cur.i, keys: cur.keys, kind: cur.kind, d: cur.d, ok: cur.ok }, armed, P, stage: S.state() }), choose: (k, w) => choose(k, w), tap, start, map, title, radio: (l) => radio(l), RADIO };
  document.body.classList.add('fl-ready');
  const q = new URLSearchParams(location.search), list = (q.get('lv') || '').split(',').filter(x => B.level(x)), want = (list.length ? B.level(list.find(x => !passed(x)) || list[0]) : null) || B.levels.find(l => l.skill === q.get('skill'));
  if (want) { P.seen = true; save(); start(want.id); } else title();
})();
