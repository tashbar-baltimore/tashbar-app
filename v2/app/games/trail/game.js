/* v2/app/games/trail/game.js: THE TRAIL RIDERS (2.0, seat G-MOTO: docs/v2-all/MATH-FINISH-PROMPT.md section 3, plan and decisions in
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

const B = window.TRAILBANK, FK = window.TRAILFORK, HP = window.TRAILHELP, ST = window.TRAILSTOPS, S = window.STAGE, K = window.GKIT, esc = HP.esc;
const $ = (q) => document.querySelector(q), ui = $('#ui');
const SP = (x) => S.speak(HP.spoken(x));
const DAY_RUNS = 5;   /* FOCUS-TRAINING 2.4: a short daily session that ends on its own */
const KEY = 'trailriders1', RUN = 10, PASS = 8, REVIEW = 2, FAST_MS = 5000, BOSS_N = 3;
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
const has = (g) => { const x = GEAR.find(x => x.id === g); return !!(x && P.lv[x.lv] && P.lv[x.lv].pass); };
const passed = (id) => !!(P.lv[id] && P.lv[id].pass);
const chOf = (id) => B.chapters.find(c => c.levels.indexOf(id) >= 0) || B.chapters[0];
/* two chapters: The Lower Trail (Grade 2) and The High Trail (Grades 6-7); each opens at its own first level */
const curCh = () => B.chapters.find(c => c.id === P.ch) || B.chapters[0];
const nextLevel = (ch) => { const c = ch || curCh(); return c.levels.map(id => B.level(id)).find(l => !passed(l.id)) || B.level(c.levels[c.levels.length - 1]); };
const open = (l) => { const c = chOf(l.id), k = c.levels.indexOf(l.id); return k <= 0 || passed(c.levels[k - 1]) || passed(l.id); };
const isBoss = (id) => { const c = chOf(id); return c.levels[c.levels.length - 1] === id; };

/* ---------- the people and places (all from art/, PICTURES ONLY; Dot's MOTO1 kit) ---------- */
/* /pics/moto-zaidy.webp /pics/moto-rider-side.webp /pics/moto-title.webp /pics/moto-map.webp /pics/moto-open-1.webp /pics/moto-open-2.webp /pics/moto-open-3.webp /pics/g2m-coin-quarter.webp
   /pics/g2m-coin-dime.webp /pics/g2m-coin-nickel.webp /pics/g2m-coin-penny.webp /pics/game-tex-planks.webp */
const PIC = { zaidy: '/pics/moto-zaidy.webp', rider: '/pics/moto-rider-side.webp', title: '/pics/moto-title.webp', map: '/pics/moto-map.webp',
  open1: '/pics/moto-open-1.webp', open2: '/pics/moto-open-2.webp', open3: '/pics/moto-open-3.webp' };   /* Dot's MOTO1 kit (in art/ since 12-21) */
const SOUND = { right: 'game-sfx-sparkle', go: 'sfx-whoosh-2', miss: 'game-sfx-soft-miss', horn: 'game-sfx-horn', land: 'game-sfx-stone-2' };   /* /sounds/game-sfx-sparkle.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/game-sfx-horn.mp3 /sounds/game-sfx-stone-2.mp3 /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3 /sounds/game-sfx-soft-miss.mp3 */
const LINE = {   /* Zaidy at the start of each level: what this stretch of trail asks */
  R1: 'Ribbon Ridge! Measure each ribbon in inches.',
  R2: 'Pine Hollow! Now measure in centimeters.',
  R3: 'Clock Tower Hill! Read each clock to 5 minutes.',
  R4: 'Coin Creek! Count the coins in each box.',
  R5: 'Red Canyon! Make change from one dollar.',
  H1: 'Ratio Ridge! Multiply both rows the same way.',
  H2: 'Speed Switchbacks! Find the rate for one first.',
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
const PAY = {   /* Dot's painted trail map (MOTO1-5), a close look at the stretch he just rode (G-MOTO look 12-24: no valley photo behind drawn Zaidy) */
  R1: { bg: PIC.map, focus: { x: 17, y: 42, zoom: 1.9 }, alt: 'The painted trail winding up the ridge' },
  R2: { bg: PIC.map, focus: { x: 40, y: 42, zoom: 1.9 }, alt: 'The trail through the pines of the hollow' },
  R3: { bg: PIC.map, focus: { x: 60, y: 28, zoom: 2 }, alt: 'The clock tower on the hill' },
  R4: { bg: PIC.map, focus: { x: 55, y: 76, zoom: 2 }, alt: 'The bridge over the creek' },
  R5: { bg: PIC.open1, focus: null, alt: 'Zaidy and the boys with the Shabbos boxes' },
  H1: { bg: PIC.map, focus: { x: 86, y: 40, zoom: 1.9 }, alt: 'The trail climbing above the red canyon' },
  H2: { bg: PIC.map, focus: { x: 88, y: 22, zoom: 2 }, alt: 'The switchbacks winding up the hill' },
  H3: { bg: PIC.map, focus: { x: 92, y: 12, zoom: 2.1 }, alt: 'The pass below the hill town' },
  H4: { bg: PIC.open1, focus: null, alt: 'Zaidy and the boys with the Shabbos boxes' }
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
      '<b>' + esc(l.name) + '</b><span>' + esc(l.short) + '</span>' + stars((P.lv[l.id] || {}).stars || 0) + '</button></li>').join('') + '</ol>' +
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
  const out = q.slice(0, RUN);
  if (ST && ST.has(id)) { out.splice(RUN - 2); out.unshift({ lv: id, stop: 'load' }); out.splice(5, 0, { lv: id, stop: 'fuel' }); }   /* the High Trail: the two stops are 2 of his 10 */
  return out;
}
function start(id) {
  const L = B.level(id); K.hush(); K.mistakes.reset(); P.ch = chOf(id).id;
  R = { lv: id, q: pickRun(id), k: 0, right: 0, asked: 0, again: [], streak: 0, best: 0, answers: [], pressure: 0, flags: 0, skips: 0, boxes: 0, fs: 0, fbest: 0, surAt: 3 + Math.floor(Math.random() * 3), surprised: false, xing: false, paused: false, un: 0, turbo: 0, turbos: 0, forks: 0, forkN: 0 };
  S.mount({ grower: { label: 'Trail', slots: RUN }, key: 'trail' });
  W.setMood(id); W.begin(); W.trailer(null); W.hut(false); W.rocks(id !== 'R1'); W.speed(speedNow());   /* Ribbon Ridge teaches the ride: no rocks yet (they come in Pine Hollow) */ K.music.play('game-music-play'); K.music.level(0);
  ui.innerHTML = '<div class="tr-run"><div id="hud"></div><div class="tr-card" id="card"></div><div class="tr-why" id="why" hidden></div><div class="tr-hint" id="hint" hidden></div>' +
    '<button class="tr-pz" id="pz" type="button" aria-label="Pause"><i class="tr-pzi"></i>Pause</button></div>';
  hud(); boards(null); pads(); $('#pz').onclick = () => pause(true);
  card('<div class="tr-intro"><img src="' + PIC.zaidy + '" alt="Zaidy"><p>' + HP.nums(LINE[id] || '') + '</p></div>');
  SP(LINE[id] || '');
  const run = R; setTimeout(() => { if (R === run) whenClear(next); }, 2600);
}
function speedNow() { return (P.calm ? 6 : 7 + (R ? R.pressure : 0) * 1.3) + (has('tires') || has('lamp') ? 1.2 : 0) - (R && R.heavy ? 1.8 : 0); }   /* too much on the trailer or in the tank: a heavy bike */
function creepNow() { return P.calm || !R ? 0 : [0, 0.45, 0.8, 1.2][R.pressure] || 0; }
function hud() { const h = $('#hud'); if (!h) return; h.innerHTML = S.hud() + '<div class="tr-tag" id="tag"></div>'; S.wire(); tag(); }
function tag() { const t = $('#tag'), n = innerWidth < 700; if (t && R) t.textContent = (cur && cur.stop && !cur.done ? 'Stop ' : 'Jump ') + Math.min(RUN, R.asked + 1) + (n ? '/' : ' of ') + RUN + (R.boxes ? (n ? ' · boxes ' : ' · boxes home: ') + R.boxes : '') + (R.flags ? (n ? ' · flags ' : ' · flags: ') + R.flags : '');   /* on a phone, one short line (G-MOTO look 12-24) */   /* the streak is the stage's own (one count on the screen) */ }
function card(html) { const c = $('#card'); if (c) { c.innerHTML = html; c.style.visibility = ''; } }

/* the three ramp boards, hung on the gate over the trail (on a narrow screen, in a row under the card) */
function boards(it) {
  let b = $('#boards'); if (!it) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'boards'; b.className = 'tr-boards'; document.body.appendChild(b); }
  b.innerHTML = it.boards.map((x, i) => '<button class="tr-board" data-i="' + i + '" aria-label="Ramp ' + (i + 1) + ': ' + esc(HP.spoken(x.key)) + '"><span>' + HP.nums(x.key) + '</span></button>').join('');
  b.querySelectorAll('.tr-board').forEach(x => { x.onclick = () => choose(+x.dataset.i); });
  b.classList.remove('shown'); requestAnimationFrame(() => b.classList.add('shown'));
}
function placeBoards() {
  const b = $('#boards'), g = W && W.gateScreen();
  if (b && g && !b.classList.contains('dock')) {
    const w = Math.min(innerWidth - 16, Math.max(380, (g.r.x - g.l.x) * 1.35)), x = Math.max(8, Math.min(innerWidth - 8 - w, g.c.x - w / 2));
    const cd = $('#card'), cb = cd ? cd.getBoundingClientRect().bottom : 0; b.style.left = x + 'px'; b.style.width = w + 'px'; b.style.top = Math.max(cb + 26, g.c.y - 6) + 'px';
  }
  const fk = $('#fork'), ks = W && W.forkScreen();
  if (fk && innerWidth < 700) { const cd = $('#card'); fk.classList.add('dock'); fk.style.top = ((cd ? cd.getBoundingClientRect().bottom : 120) + 14) + 'px'; fk.style.left = '50%'; if (!fk.dataset.picked) fk.hidden = !ks; }   /* a phone: the post is off to the right, so the signs sit under the card */
  else if (fk) { if (ks) { const hw = fk.offsetWidth / 2 + 8; fk.style.left = Math.max(hw, Math.min(innerWidth - hw, ks.x)) + 'px'; fk.style.top = ks.y + 'px'; fk.hidden = false; } else if (!fk.dataset.picked) fk.hidden = true; }
  const f = $('#flag'), fs = W && W.flagScreen();
  if (f) { if (fs) { f.style.left = fs.x + 'px'; f.style.top = fs.y + 'px'; f.hidden = false; } else f.remove(); }
  requestAnimationFrame(placeBoards);
}

function next() {
  if (!R || !$('#why')) return;
  $('#why').hidden = true; if (!R.paused) W.pause(false);
  let it = null, again = false, more = false;
  const due = R.again.findIndex(a => a.at <= R.k);
  if (due >= 0) { const a = R.again.splice(due, 1)[0]; it = a.it; again = !a.more; more = !!a.more; }
  else if (R.k < R.q.length) { const x = R.q[R.k]; it = x.stop ? ST.make(x.lv, x.stop) : B.item(x.lv, x.i); it.review = x.review; R.k++; }
  else if (R.again.length) { const a = R.again.shift(); it = a.it; again = !a.more; more = !!a.more; }
  else return finish();
  if (it.stop) { it.again = again; return stopRun(it); }
  if (!again && !more && R.k === RUN - BOSS_N + 1 && !R.boss) bossStart();
  it.again = again; it.more = more; cur = it; armed = false; S.item(); if (again) S.paid = true;   /* a jump that comes back does not pay twice */
  const p = HP.prompt(it), lvl = B.level(it.lv);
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
  if (it && it.ok == null) it.helped = true;   /* he asked for help on this jump: it does not count toward a turbo */
  W.pause(true);
  const w = $('#why'); w.hidden = false; w.className = 'tr-why';
  const tk = v && v.slip ? HP.teach(it.lv, v.slip) : null, lines = tk ? tk.concat(['This one: ' + v.rule]) : HP.steps(it.lv);
  w.innerHTML = '<h3>How to do it</h3><div class="tr-whypic">' + HP.prompt(it).html + '</div><ol>' + lines.map(s => '<li>' + HP.nums(s) + '</li>').join('') + '</ol><div class="tr-whygo">' + go(after ? 'Ride on' : 'Got it', 'gotit') + '</div>';
  SP(lines.join(' '));
  $('#gotit').onclick = () => { K.hush(); w.hidden = true; if (!(R && R.paused)) W.pause(false); if (after) after(); };
}
function choose(i) {
  if (!armed || !cur || cur.ok != null) return;
  const it = cur, chosen = it.keys[i]; if (chosen == null) return;
  const v = B.judge(it.lv, it.i, chosen);          /* THE JUDGE decides, never the screen */
  armed = false; P.taught = 1; const h = $('#hint'); if (h) h.hidden = true;
  const bs = document.querySelectorAll('.tr-board'); bs.forEach((x, k) => { x.disabled = true; x.classList.toggle('picked', k === i); });
  it.ok = v.ok; it.v = v; it.chosen = chosen; it.fast = v.ok && !it.again && it.t0 && performance.now() - it.t0 < FAST_MS;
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
  const counts = !it.again && !it.more;
  if (counts) { R.asked++; R.answers.push(ok ? 1 : 0); }
  W.progress(R.asked / RUN);   /* the town on the hilltop comes nearer with every jump */
  reveal(it.v); carry();
  if (ok) {
    if (counts) { R.right++; R.fs++; R.fbest = Math.max(R.fbest, R.fs); }
    R.streak++; R.best = Math.max(R.best, R.streak); P.jumps = (P.jumps || 0) + 1;
    S.right(spot()); K.sound(SOUND.right, 0.6); K.music.level(R.streak); setTimeout(hud, 460);
    if (it.fast) trick();
    if (counts && !it.helped) { R.un++; if (R.un % 5 === 0) earnTurbo(); }   /* 5 unaided right in a row: a turbo to bank */
    if (!it.more) { if (R.short && !it.again) { R.short = 0; hint('One family got no ' + (R.shortWhat || 'sacks') + '. Too few were loaded.'); } else W.deliver(); }   /* this family's box: a first-try jump, or the missed jump come back */
    if (R.streak === 3 || R.streak === 6 || R.streak === 10) W.burst(R.streak * 6);   /* a bigger burst at the milestones */
    if (R.streak === 5 && has('horn')) { K.sound(SOUND.horn, 0.5); S.banner('<b>Honk!</b> 5 in a row', true); }
    if (counts) { pressure(); bossStep(true); }
    setTimeout(() => boards(null), innerWidth < 700 ? 380 : 700);   /* on a phone the boards sit over the trail: clear them sooner (G-MOTO look 12-24) */
    const sur = counts && !R.surprised && !R.boss && R.asked >= R.surAt && R.asked < RUN - BOSS_N && (() => surprise())();
    if (!sur && R.asked < RUN && !R.boss && FK.make(R.lv) && (R.asked - (R.stopsN || 0)) % 2 === 1) setTimeout(fork, 800);   /* after the boards are gone; year-long levels: the fork, every other right jump */
    else if (!sur && !P.calm && it.eq && R.asked < RUN && Math.random() < 0.7) setTimeout(() => flag(it), 500);
    const run = R; save(); tag(); setTimeout(() => { if (R === run) whenClear(next); }, 1500);
    return;
  }
  /* a miss: the bike landed short in the sand or overshot into the rough; one line why, the boards show what each one was */
  if (!it.again) P.miss[it.lv] = (P.miss[it.lv] || 0) + 1;
  R.streak = 0; R.un = 0; if (counts) R.fs = 0; S.wrong(spot()); K.music.level(0); K.sound(SOUND.land, 0.5); setTimeout(hud, 160);
  if (counts) { pressure(); bossStep(false); }
  const slip = it.v.slip || 'other';
  P.slips = P.slips || {}; P.slips[it.lv + ':' + slip] = (P.slips[it.lv + ':' + slip] || 0) + 1;   /* which look-alike caught him, kept for the teacher's view (F-LOOP F7) */
  if (!it.again) {   /* the same jump 2 later, then a new one like it 5 later */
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
/* ---------- THE STOPS (G-MOTO depth 2026-12-25, stops.js): the High Trail's own skill, as cargo and fuel ----------
   LOAD THE TRAILER (before the first jump) and FUEL UP (at the hut, half way). He holds Load (or Space) and the sacks drop onto the
   trailer one by one; − takes one off; Hitch up is his answer. Nothing is chosen from a list and nothing counts until he hitches up.
   A wrong number is a miss like a wrong jump (the same scoring, the slip kept, the stop back 2 later with new numbers), and what he
   loaded rides with him: too many and the bike is heavy and a sack falls off at the next jump; too few and a family gets none;
   too little fuel and the engine sputters; too much and the bike is heavy. */
function stopRun(it) {
  if (!R) return;
  const load = it.stop === 'load', u = it.unit, run = R;
  cur = it; armed = false; it.n = 0; it.t0 = performance.now(); it.done = false; S.item(); if (it.again) S.paid = true; tag();   /* the pill says Stop, not Jump (REV-G-MOTO-DEPTH SHOULD-2) */
  boards(null); W.halt(); W.gas(false); document.body.classList.add('tr-stopping');
  if (load) W.trailer(0); else W.hut(true);
  card('<div class="tr-q tr-stop"><div class="tr-qt"><small>' + esc((it.again ? 'Again: ' : '') + (load ? 'Load the trailer' : 'Fuel up at the hut')) + '</small><p class="tr-qline">' + HP.nums(it.t) + '</p></div>' +
    '<div class="tr-qbtns"><button class="tr-hear" id="hear" aria-label="Hear it again">🔊</button><button class="tr-how" id="how">How to do it</button></div></div>' +
    '<div class="tr-stopbar"><button class="tr-stopm" id="stopm" aria-label="Take one off">−1</button>' +
    '<div class="tr-stopn" aria-live="polite">' + (load ? '' : '<i class="tr-gauge"><b id="gauge"></b></i>') + '<b id="stopn">0</b><span>' + esc(u) + '</span></div>' +
    '<button class="tr-stopadd" id="stopadd">' + (load ? 'Hold to load' : 'Hold to pump') + '<small class="tr-key"> (Space)</small></button>' +
    '<button class="st-go tr-stopgo" id="stopgo">' + (load ? 'Hitch up' : 'Cap the tank') + '</button></div>');
  const say = it.t; SP(say);
  $('#hear').onclick = () => SP(say);
  $('#how').onclick = () => stopHow(it, null, false);
  let hold = null, held = 0;
  const show = () => { const n = $('#stopn'); if (n) n.textContent = it.n; const g = $('#gauge'); if (g) g.style.width = (it.n / (it.cap || ST.CAP) * 100) + '%'; };
  const add = (d) => { if (!R || R !== run || R.paused || cur !== it || it.done || W.isPaused()) return false;
    const n = Math.max(0, Math.min(it.cap || ST.CAP, it.n + d)); if (n === it.n) { if (d > 0) hint(load ? 'The trailer is full.' : 'The tank is full.'); return false; }
    it.n = n; show(); if (load) W.trailer(n);
    K.sound(load ? (d > 0 ? 'game-sfx-step' : 'game-sfx-click') : (d > 0 ? 'game-sfx-water' : 'game-sfx-click'), load ? 0.55 : 0.3); return true; };
  const up = () => { if (hold) clearTimeout(hold); hold = null; held = 0; const b = $('#stopadd'); if (b) b.classList.remove('on'); };
  const tick = () => { if (!add(1)) return up(); held++; hold = setTimeout(tick, held < 3 ? 430 : 300); };   /* one at a time; a little quicker once he holds on */
  const down = (e) => { if (e && e.preventDefault) e.preventDefault(); if (hold || it.done) return; const b = $('#stopadd'); if (b) b.classList.add('on'); tick(); };
  it.ctl = { down, up, add };
  const a = $('#stopadd'); a.addEventListener('pointerdown', down); ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => a.addEventListener(t, up));
  $('#stopm').onclick = () => add(-1);
  $('#stopgo').onclick = () => stopDone(it);
}
function stopHow(it, after, all) {   /* before he answers: the steps but the last; after a miss: every step */
  if (!it.done) it.helped = true;
  W.pause(true); if (it.ctl) it.ctl.up();
  const w = $('#why'), lines = ST.steps(it, all); w.hidden = false; w.className = 'tr-why';
  w.innerHTML = '<h3>How to do it</h3><p class="tr-qline">' + HP.nums(it.t) + '</p><ol>' + lines.map(s => '<li>' + HP.nums(s) + '</li>').join('') + '</ol><div class="tr-whygo">' + go(after ? 'Ride on' : 'Got it', 'gotit') + '</div>';
  SP(lines.join(' '));
  $('#gotit').onclick = () => { K.hush(); w.hidden = true; if (!(R && R.paused)) W.pause(false); if (after) after(); };
}
function stopDone(it) {
  if (!R || cur !== it || it.done || R.paused || W.isPaused()) return;
  const load = it.stop === 'load', u = it.unit;
  if (!it.n) { hint(load ? 'Load some ' + u + ' first.' : 'Pump some liters first.'); return; }   /* no answer, no credit */
  it.done = true; if (it.ctl) it.ctl.up(); document.querySelectorAll('#stopm,#stopadd,#stopgo').forEach(b => { b.disabled = true; });
  const v = ST.judge(it, it.n), ok = v.ok, counts = !it.again, run = R; it.ok = ok; it.v = v;
  if (counts) { R.asked++; R.stopsN = (R.stopsN || 0) + 1; R.answers.push(ok ? 1 : 0); }
  W.progress(R.asked / RUN); K.sound('game-sfx-lever', 0.55);
  const on = () => { if (R !== run) return; document.body.classList.remove('tr-stopping'); W.hut(false); W.rollOn(); setTimeout(() => { if (R === run) whenClear(next); }, 800); };
  if (ok) {
    if (counts) { R.right++; R.fs++; R.fbest = Math.max(R.fbest, R.fs); }
    R.streak++; R.best = Math.max(R.best, R.streak);
    S.right(spot()); K.sound(SOUND.right, 0.6); K.music.level(R.streak); setTimeout(hud, 460); W.burst(16);
    if (counts && !it.helped) { R.un++; if (R.un % 5 === 0) earnTurbo(); }
    if (counts) { pressure(); bossStep(true); }
    card('<div class="tr-intro"><img src="' + PIC.zaidy + '" alt="Zaidy"><p>' + HP.nums('Right! ' + it.n + ' ' + u + '. ' + (load ? 'Hitch up and ride.' : 'Tank capped. Ride on.')) + '</p></div>');
    save(); tag(); setTimeout(on, 1500); return;
  }
  if (!it.again) P.miss[it.lv] = (P.miss[it.lv] || 0) + 1;
  R.streak = 0; R.un = 0; if (counts) R.fs = 0; S.wrong(spot()); K.music.level(0); K.sound(SOUND.miss, 0.5); setTimeout(hud, 160);
  if (counts) { pressure(); bossStep(false); }
  P.slips = P.slips || {}; P.slips[it.lv + ':' + v.slip] = (P.slips[it.lv + ':' + v.slip] || 0) + 1;
  if (load) { if (v.more) { R.heavy = 2; R.drop = 1; } else { R.short = 1; R.shortWhat = it.thing || u; } } else if (v.more) R.heavy = 2; else R.dry = 1;   /* it rides with him */
  W.speed(speedNow());
  if (!it.again) R.again.push({ at: R.k + 2, it: ST.make(it.lv, it.stop, it.t) });
  const line = v.why + ' It was ' + v.right + '.';
  card('<div class="tr-q tr-stop"><div class="tr-qt"><small>' + esc(load ? 'Load the trailer' : 'Fuel up at the hut') + '</small><p class="tr-qline">' + HP.nums(it.t) + '</p>' +
    '<ol class="tr-stopsteps">' + ST.steps(it, true).map(s => '<li>' + HP.nums(s) + '</li>').join('') + '</ol></div></div>');
  const lv = B.level(it.lv);
  const sent = K.sameTwice(v.slip, { skill: lv.skill, line: v.why, onBack: () => { W.pause(false); on(); }, fallback: (done) => stopHow(it, done, true) });
  if (sent) { W.pause(true); save(); tag(); return; }
  K.miss({ line, go: 'Ride on', onGo: on, howTo: (h) => { h.close(true); stopHow(it, on, true); } });
  save(); tag();
}
function carry() {   /* what he loaded rides with him: at the landing after a stop */
  if (!R) return;
  if (R.heavy) { R.heavy--; if (R.drop && W.trailerDrop()) { R.drop = 0; K.sound('game-sfx-stone-1', 0.5); hint('Too heavy! A sack fell off.'); } if (!R.heavy) W.speed(speedNow()); }
  if (R.dry) { R.dry = 0; setTimeout(() => { if (!R) return; W.sputter(4); hint('Out of fuel! The tank needed more liters.'); }, 300); }
}
function whenClear(fn) { const t0 = Date.now(); (function wait() { if (!R) return; if (R.paused) return setTimeout(wait, 200); if ((document.querySelector('.st-banner') || $('#flag') || $('#fork') || R.xing) && Date.now() - t0 < 9000) return setTimeout(wait, 150); fn(); })(); }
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
  const r = R; R = null; cur = null; W.clear(); W.trailer(null); W.hut(false); document.body.classList.remove('tr-stopping'); W.canyon(false); K.music.stop(); boards(null);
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
    (r.forkN ? '<p class="tr-chal' + (r.forks ? ' done' : '') + '">Shortcuts you found: ' + r.forks + ' of ' + r.forkN + '</p>' : '') +
    (r.turbos ? '<p class="tr-chal done">Turbos you fired: ' + r.turbos + '</p>' : '') +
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
const RIDE_KEYS = ['ArrowRight', 'd', 'D'];
addEventListener('keydown', e => {
  const bx = openBox();
  if (e.key === 'Tab' && bx) { const bs = [].filter.call(bx.querySelectorAll('button'), b => !b.disabled && b.getClientRects().length > 0); if (!bs.length) return;
    const i = bs.indexOf(document.activeElement); e.preventDefault(); bs[e.shiftKey ? (i <= 0 ? bs.length - 1 : i - 1) : (i < 0 || i === bs.length - 1 ? 0 : i + 1)].focus(); return; }
  if (R && $('.tr-run') && !document.querySelector('.gk-pay') && (e.key === 'p' || e.key === 'P' || (e.key === 'Escape' && R.paused))) { e.preventDefault(); pause(!R.paused); return; }
  if (R && R.paused) return;   /* nothing rides, hops or answers during a break */
  if (R && cur && cur.ctl && !cur.done) { const c = cur.ctl;   /* at a stop: Space or ↑ held loads or pumps, − or ↓ takes one off, Enter is done */
    if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); if (!e.repeat) c.down(); return; }
    if (e.key === '-' || e.key === 'ArrowDown' || e.key === 'Backspace') { e.preventDefault(); c.add(-1); return; }
    if (e.key === 'Enter') { e.preventDefault(); stopDone(cur); return; } }
  if (R && (e.key === 't' || e.key === 'T')) { e.preventDefault(); fireTurbo(); return; }
  if (R && RIDE_KEYS.includes(e.key)) { e.preventDefault(); W.gas(true); return; }
  if (R && (e.key === ' ' || e.key === 'ArrowUp')) { e.preventDefault(); W.hop(); return; }
  if (armed && cur) { const d = parseInt(e.key, 10); if (d >= 1 && d <= 3) { e.preventDefault(); choose(d - 1); } }
  else if (R && R.fork && $('#fork')) { const d = parseInt(e.key, 10); if (d === 1 || d === 2) { e.preventDefault(); forkPick(d - 1); } }
});
addEventListener('keyup', e => { if (W && RIDE_KEYS.includes(e.key)) W.gas(false); if (cur && cur.ctl && (e.key === ' ' || e.key === 'ArrowUp')) cur.ctl.up(); });
addEventListener('blur', () => { if (W) W.gas(false); if (cur && cur.ctl) cur.ctl.up(); });
$('#world').addEventListener('pointerdown', () => { if (R && W && !R.paused) W.hop(); });
function pads() {   /* the on-screen Ride (hold) and Hop buttons, for a Chromebook touch screen or a phone */
  const ui = $('#ui'); if (!ui || $('#pads')) return;
  const p = document.createElement('div'); p.id = 'pads'; p.className = 'tr-pads';
  p.innerHTML = '<button class="tr-pad tr-hop" id="hopbtn" aria-label="Hop">Hop</button><button class="tr-pad tr-turbo" id="turbobtn" aria-label="Turbo" hidden>Turbo<small id="turbon"></small></button><button class="tr-pad tr-ride" id="ridebtn" aria-label="Hold to ride">Ride ▶</button>';
  ui.appendChild(p);
  const rb = $('#ridebtn'), on = (e) => { e.preventDefault(); W.gas(true); rb.classList.add('on'); }, off = () => { W.gas(false); rb.classList.remove('on'); };
  rb.addEventListener('pointerdown', on); ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => rb.addEventListener(t, off));
  $('#hopbtn').addEventListener('pointerdown', (e) => { e.preventDefault(); W.hop(); });
  $('#turbobtn').addEventListener('pointerdown', (e) => { e.preventDefault(); fireTurbo(); });
}
/* ---------- TURBO and PAUSE (GAMES-2-REBUILD universal features, HoS Dec 23; G-MOTO 2026-12-24) ----------
   Turbo: 5 right in a row with no How to do it banks one turbo (at most 2). He fires it himself (T or the Turbo button) on the trail between
   jumps: about 2.5 s nearly twice as fast, a fire trail, rocks smashed. It ends as the boards come up, so it never takes his thinking time,
   and it never touches the judge, the money or mastery.
   Pause: the Pause button, P, or leaving the tab. The bike, the box in flight, the animal and the hint clocks stop; a cover hides the
   question; Keep going (or Escape) goes on from the same spot. The break never counts against him (his think time for the jump is kept). */
const TURBO_MAX = 2;
/* THE FORK (year-long levels, fork.js): two signs on a post; the right one is a shortcut (a free burst), the other the long way round.
   Tap a sign or press 1 / 2 before the post. No money, no mastery: a second job on the level's own skill. Riding past is fine. */
function fork() {
  if (!R || R.fork) return; const f = FK.make(R.lv); if (!f || !W.fork()) return;
  R.fork = f; R.forkN++;
  const d = document.createElement('div'); d.id = 'fork'; d.className = 'tr-fork'; d.hidden = true;
  d.innerHTML = f.signs.map((x, i) => '<button class="tr-sign s' + i + '" data-i="' + i + '" aria-label="Sign ' + (i + 1) + ': ' + esc(HP.spoken(x)) + '"><small>' + (i + 1) + '</small>' + HP.nums(x) + '</button>').join('');
  document.body.appendChild(d); d.querySelectorAll('.tr-sign').forEach(b => { b.onclick = () => forkPick(+b.dataset.i); });
  card('<div class="tr-q"><div class="tr-qt"><small>The trail splits</small><p class="tr-qline">' + esc(f.ask) + ' Its trail is the shortcut.</p></div></div>');
  SP(f.say + ' Its trail is the shortcut.');
  if (!P.forkTold) { P.forkTold = 1; save(); hint('Tap a sign (or 1 or 2) before you reach the post.'); }
}
function forkPick(i) {
  const f = R && R.fork, d = $('#fork'); if (!f || !d || d.dataset.picked || R.paused) return;
  const ok = i === f.right; if (!W.forkPick(ok)) return; d.dataset.picked = 1;
  d.querySelectorAll('.tr-sign').forEach((b, k) => { b.disabled = true; b.classList.toggle('right', k === f.right); b.classList.toggle('wrong', k === i && !ok); });
  if (ok) { R.forks++; K.sound(SOUND.go, 0.7); S.banner('<b>Shortcut!</b> ' + HP.nums(f.why), true); }
  else { K.sound(SOUND.miss, 0.35); S.banner('<b>The long way round.</b> ' + HP.nums(f.why), true); }
  setTimeout(() => { if (d.isConnected) d.remove(); if (R) R.fork = null; }, 1300);
}
function forkPast() { const d = $('#fork'); if (d) d.remove(); if (!R || !R.fork) return; const f = R.fork; R.fork = null; hint('The shortcut was ' + f.signs[f.right] + '. Tap a sign next time!'); }
function turboBtn() { const b = $('#turbobtn'); if (!b || !R) return; b.hidden = !R.turbo; const n = $('#turbon'); if (n) n.textContent = R.turbo > 1 ? ' ×' + R.turbo : '';
  b.classList.toggle('ready', !!R.turbo && W && ['ride', 'roll'].includes(W.mode())); }
function earnTurbo() { if (!R || R.turbo >= TURBO_MAX) return; R.turbo++; turboBtn(); K.sound('game-sfx-sparkle', 0.4);
  S.banner('<b>Turbo earned!</b> ' + (P.turboTold ? '5 in a row' : 'Fire it on the trail: T or the Turbo button'), true); P.turboTold = 1; save(); }
function fireTurbo() { if (!R || R.paused || !R.turbo || !W.turbo(2.5)) return false; R.turbo--; R.turbos++; turboBtn(); K.sound(SOUND.go, 0.7); return true; }
setInterval(turboBtn, 250);
function openBox() { return [].filter.call(document.querySelectorAll('.tr-pause, #why:not([hidden]), .gk-miss, .gk-pay'), b => b.getClientRects().length > 0)[0]; }
document.addEventListener('visibilitychange', () => { if (document.hidden && R && $('.tr-run') && !R.paused) pause(true); });
function pause(on) {
  if (!R || !$('.tr-run') || !!R.paused === !!on || (on && document.querySelector('.gk-pay'))) return;
  R.paused = !!on; W.gas(false); if (cur && cur.ctl) cur.ctl.up(); const rb = $('#ridebtn'); if (rb) rb.classList.remove('on');
  if (R.paused) { R.boxPaused = W.isPaused(); R.pauseAt = performance.now(); W.pause(true); K.hush(); K.music.play(null);
    const d = document.createElement('div'); d.className = 'tr-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Paused');
    d.innerHTML = '<div><h3>Paused</h3><p>Take a break. Your bike waits right here.</p><button class="st-go" id="pzgo">Keep going</button></div>';
    document.body.appendChild(d); $('#pzgo').onclick = () => pause(false); try { $('#pzgo').focus({ preventScroll: true }); } catch (e) {} return; }
  const pz = document.querySelector('.tr-pause'); if (pz) pz.remove();
  if (cur && cur.t0 && R.pauseAt) cur.t0 += performance.now() - R.pauseAt;   /* the break is not think time */
  if (!R.boxPaused) W.pause(false);   /* an open How to do it keeps the bike still until Got it */
  K.music.play(R.boss && !R.boss.done ? 'game-music-boss' : 'game-music-play'); K.music.level(R.streak || 0);
}
function onRock(cleared) {   /* never at a wrong answer: rocks are about riding, not about the math */
  if (!R) return;
  if (cleared) { if (!P.rockTold) { P.rockTold = 1; save(); } return; }
  K.sound(SOUND.miss, 0.25); R.bumps = (R.bumps || 0) + 1;
  if (R.bumps === 1) S.banner('<b>Bump!</b> Hold on, boxes!', true);
  if (!P.rockTold) hint('Hop over rocks: Space, or the Hop button.');
}

/* ---------- start ---------- */
(async function () {
  W = await createWorld($('#world'));
  W.onLanded(landed); W.onFlag(passFlag); W.onRock(onRock); W.onFork(forkPast);
  W.onDelivered(() => { if (!R) return; R.boxes++; tag(); });
  W.onNear(() => { if (!cur || cur.ok != null || !R) return; armed = true; cur.t0 = performance.now(); boards(cur); W.creep(creepNow());
    if (!P.taught) hint('Tap the ramp with the right answer. Keep riding to it.');
    const it = cur, nudge = () => { if (cur !== it || it.ok != null || !R) return; if (!W.isPaused()) { SP(it.say); hint('Tap the ramp with the right answer.'); } setTimeout(nudge, 14000); };
    setTimeout(nudge, 14000); });
  requestAnimationFrame(placeBoards);
  window.__trail = { pause: (on) => pause(on), fireTurbo, earnTurbo, W, B, stopAdd: (d) => !!(cur && cur.ctl && cur.ctl.add(d)), stopDone: () => cur && cur.stop && stopDone(cur), ST, state: () => ({ R, cur: cur && { lv: cur.lv, i: cur.i, keys: cur.keys, kind: cur.kind, stop: cur.stop, n: cur.n, done: cur.done, again: !!cur.again, ok: cur.ok, x: cur._x }, armed, P, stage: S.state(), meter: W.meter() }), choose, start, map, title };
  document.body.classList.add('tr-ready');
  const q = new URLSearchParams(location.search), want = B.level(q.get('lv') || '') || B.levels.find(l => l.skill === q.get('skill'));
  if (want) { P.seen = true; save(); start(want.id); } else title();
})();
