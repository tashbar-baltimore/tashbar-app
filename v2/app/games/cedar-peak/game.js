/* v2/app/games/cedar-peak/game.js: THE CEDAR PEAK CUP, the math ski race (seat G-SKI, docs/v2-all/MATH-FINISH-PROMPT.md, board row C-SKI).
   Built on Snowline's engine (its 3D slope, v2/app/games/snowline/world.js, and this page's run, race, twist, final stretch and tricks).
   Story: every winter Cedar Peak holds the Cup race, and this year every clean gate raises tzedakah for the town's new Hatzalah ambulance.
   Coach Shimon trains you; the Pine Ridge racer is fast. The problem shows on a calm card; he skis through the ONE gate with the right answer
   and past the near-miss gates (the mistakes students really make). Clean runs speed him up; a miss sends him wide, says why in one line
   with a place chart, and the problem comes back. The same mistake twice in a run: "Let us learn it again" (the lesson's steps), and the
   lesson is told (half-teach, for F-LOOP's send-back).
   One level per lesson it takes over from The Builders' Yard (bank.js). Right or wrong: only PEAKBANK.judge says. Money: the stage, from the server. */
import { createWorld } from '../snowline/world.js';

const B = window.PEAKBANK, HP = window.PEAKHELP, S = window.STAGE, esc = HP.esc;
const SP = (x) => S.speak(HP.spoken(x));
/* J4 review 5 MUST 3: the race story is read aloud too. It waits its turn after the gate's word (no cancel), and the next gate's word may cut it */
const TELL = (x) => { const t = HP.spoken(String(x || '').replace(/<[^>]+>/g, '')); (S.told = S.told || []).push(t); if (S.mute || !window.speechSynthesis || !t) return;
  try { const vs0 = speechSynthesis.getVoices(); if (!vs0.length) return;   /* no voice (a test browser): queue nothing */
    const u = new SpeechSynthesisUtterance(t), vs = vs0, v = vs.find((v) => /en-US/.test(v.lang) && /Google|Natural|Male/.test(v.name)) || vs.find((v) => /^en/.test(v.lang)); u.rate = 0.92; if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} };   /* every line he hears goes through spoken(): no symbol read aloud (J4 review 3) */
/* J4 review 2: banners never stack: one at a time, the next waits; a small one (Big air, Tuck, Through it) is dropped if another is up */
{ const ban = S.banner.bind(S), bq = []; let draining = false;
  const drain = () => { if (!bq.length) { draining = false; return; } if (document.querySelector('.st-banner')) return setTimeout(drain, 150); ban(bq.shift()); setTimeout(drain, 200); };
  S.banner = (t, low) => { const up = document.querySelector('.st-banner'); if (!up && !draining) return ban(t); if (low) return; bq.push(t); if (!draining) { draining = true; drain(); } }; }
const KEY = 'cedarpeak1';
/* THE COURSE KEEPS CHANGING (MONDAY 2026-12-22, section 2: "downhill turns, moguls, a race that keeps changing"): every 4 gates the ground
   changes. Between gates a stretch of course comes first (a bend to steer, mogul rows to jump), while the next problem is already on its card,
   so the steering never waits on the math and the math never waits on a clock. The gates rise only on a straight, calm piece of slope.
   A bump or the bank costs speed, never money and never the answer. */
const SECTIONS = [
  { id: 'bowl', name: 'Lodge Bowl', say: 'Lodge Bowl. Lean into the turns!', tip: 'The course bends. Steer into the turn.', seg: k => ({ len: 36, B: k % 2 ? 12 : -12 }) },
  { id: 'moguls', name: 'Mogul Field', say: 'Mogul field! Jump the bumps.', tip: 'Bumps! Jump them: Space, or tap the middle.', seg: k => ({ len: 46, B: k % 2 ? 4 : -4, moguls: 3 }) },
  { id: 'chute', name: 'Pine Chute', say: 'Pine Chute. Quick turns!', tip: 'Left, then right. Keep steering.', seg: k => ({ len: 44, B: k % 2 ? 13 : -13, shape: 's' }) },
  { id: 'wall', name: 'The Wall', say: 'The Wall! Steep and bumpy.', tip: 'Fast! Steer the turn and jump the bumps.', speed: 1.15, seg: k => ({ len: 44, B: k % 2 ? -11 : 11, moguls: 2 }) }
];
const SEC_GATES = 4;
/* CHIZUK (stage.js praise): what he did, by the kind of problem ("You worked out the parts!"); never the number itself (REV-CHIZUK SMALL 4) */
const WHAT = { supply: 'the load', parts: 'the number', unsaid: 'the number', mixed: 'the number', worth: 'the worth', squeeze: 'the number', gap: 'the number', jumble: 'the number', stretch: 'the parts', cmp: 'the bigger side', top3: 'the biggest number', jump: 'the jump' };
const RUN = 20, REVIEW = 4, PASS = 17, RACE = 10, RACE_PASS = 9;
const SLOPE = {   /* Coach Shimon's lines per run (chapter) */
  c1: ['Lodge Run, the first run of the Cup.', 'Every clean gate adds tzedakah for the ambulance.']
};
const GEAR = [   /* things he keeps: earned by winning a run's race, and they change the game */
  { id: 'wax', ch: 'c1', name: 'Racing wax', what: 'You earn a turbo after 4 clean gates, not 5.' }
];

/* ---------- what he keeps between sessions ---------- */
let P = load();
function load() { try { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, miss: {}, races: {}, poles: 0, seen: false, best: 0 }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
function has(g) { const x = GEAR.find(x => x.id === g); return !!(x && P.races[x.ch]); }
function nextLevel() { return B.levels.find(l => !(P.lv[l.id] && P.lv[l.id].pass)) || B.levels[B.levels.length - 1]; }
function chOf(id) { return B.chapters.find(c => c.id === id); }
function passedIn(ch) { return chOf(ch).levels.every(id => P.lv[id] && P.lv[id].pass); }

/* ---------- sounds of the slope (made in code; recorded ones can replace them) ---------- */
const K = window.GKIT || { sound() {}, music: { play() {}, level() {}, stop() {} } };   /* the shared game parts (v2/app/stage/game-kit.js) */
const SFX = (function () {
  let ac = null, wind = null, wg = null;
  function A() { if (S.mute) return null; try { ac = ac || S.ac || new (window.AudioContext || window.webkitAudioContext)(); S.ac = ac; if (ac.state === 'suspended') ac.resume(); return ac; } catch (e) { return null; } }
  function noise(a, sec) { const b = a.createBuffer(1, a.sampleRate * sec, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
  function burst(f0, f1, dur, vol, q) { const a = A(); if (!a) return; const s = a.createBufferSource(); s.buffer = noise(a, dur); const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q || 1.2;
    f.frequency.setValueAtTime(f0, a.currentTime); f.frequency.exponentialRampToValueAtTime(f1, a.currentTime + dur); const g = a.createGain(); g.gain.setValueAtTime(vol, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur);
    s.connect(f); f.connect(g); g.connect(a.destination); s.start(); }
  return {
    wind(on, lvl) { const a = A(); if (!a) { if (wg) wg.gain.value = 0; return; }
      if (!wind) { wind = a.createBufferSource(); wind.buffer = noise(a, 3); wind.loop = true; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520; wg = a.createGain(); wg.gain.value = 0; wind.connect(f); f.connect(wg); wg.connect(a.destination); wind.start(); }
      wg.gain.setTargetAtTime(on ? (lvl || 0.05) : 0, a.currentTime, 0.4); },
    /* GDIR change 9 (sound): recorded sounds from art/sounds, through the shared kit (GKIT.sound), in place of the tones made in code.
       Named here so v2/build.js copies them: /sounds/sfx-whoosh-2.mp3 /sounds/game-sfx-carve.mp3 /sounds/game-sfx-crystal.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-bell-3.mp3
       /sounds/sfx-bell-4.mp3 /sounds/game-sfx-horn.mp3 /sounds/game-sfx-glide.mp3 /sounds/game-jingle-start.mp3 /sounds/game-jingle-chapter.mp3
       /sounds/game-jingle-summit.mp3 /sounds/game-sfx-soft-miss.mp3 /sounds/game-sfx-page.mp3 /sounds/game-music-kingdom.mp3 /sounds/game-music-play.mp3
       /sounds/game-music-boss.mp3. The wind under the skis stays made in code (a quiet noise, not a tone) until a recorded snowy loop comes. */
    carve() { K.sound('game-sfx-carve', 0.55); },
    pole() { K.sound('game-sfx-crystal', 0.5); },
    whump() { K.sound('sfx-bump-1', 0.7); },
    bells() { K.sound('sfx-bell-3', 0.5); setTimeout(() => K.sound('sfx-bell-4', 0.45), 260); },
    horn() { K.sound('game-sfx-horn', 0.5); },
    air() { K.sound('game-sfx-glide', 0.5); },
    /* G-SKI-5 event hooks (approved library sounds; build copies: /sounds/sfx-blip-1.mp3 /sounds/sfx-blip-2.mp3 /sounds/sfx-blip-3.mp3 /sounds/sfx-back.mp3
       /sounds/sfx-land.mp3 /sounds/sfx-whoosh.mp3 /sounds/game-sfx-gate.mp3 /sounds/sfx-arcade-up-2.mp3 /sounds/sfx-badge-2.mp3). Missing cues
       (ski snowplough scrape, piece onto the sled) are ordered in docs/art-orders/SKI2.md section SKI2-S2; until they come these stand in. */
    grab(k) { K.sound(k === 'h' ? 'sfx-blip-3' : k === 't' ? 'sfx-blip-2' : 'sfx-blip-1', 0.5); setTimeout(() => K.sound(k === 'h' ? 'sfx-sled-thunk-3' : k === 't' ? 'sfx-sled-thunk-2' : 'sfx-sled-thunk', 0.4), 90); },   /* the blip says the place (a hundred lower than a one); the thunk is the piece landing on the sled, heavier for a hundred */
    /* G-SKI-6: SKI2-S2 arrived (Art Inbox DEC25, original procedural sounds made in code from noise and tones, NOT recordings; listening review pending):
       /sounds/sfx-ski-scrape.mp3 /sounds/sfx-sled-thunk.mp3 /sounds/sfx-sled-thunk-2.mp3 /sounds/sfx-sled-thunk-3.mp3. Quiet, after a tap only (K.sound), mute and the voice duck as every cue. */
    scrape() { K.sound('sfx-ski-scrape', 0.3); },   /* a hundred sounds lower than a one */
    toss() { K.sound('sfx-back', 0.5); },
    land(big) { K.sound('sfx-land', big ? 0.6 : 0.4); },
    whoosh() { K.sound('sfx-whoosh', 0.5); },
    mark() { K.sound('game-sfx-gate', 0.55); },
    loaded() { K.sound('sfx-arcade-up-2', 0.5); },
    earned() { K.sound('sfx-badge-2', 0.55); },
    music(n) { K.music.play(n); },
    level(streak) { K.music.level(streak); }
  };
})();

/* ---------- the page ---------- */
const $ = s => document.querySelector(s);
const ui = $('#ui');
let W = null, R = null;   /* the world, and the run now */
S.mount({ grower: { label: 'Course', slots: RUN }, key: 'cedarpeak' });

function guide(lines, cls) {
  return '<div class="sl-guide ' + (cls || '') + '"><img src="' + COACH.pic + '" alt="Coach Shimon"><div class="sl-bubble">' + lines.map(l => '<p>' + esc(l) + '</p>').join('') + '</div></div>';
}
function go(label, id) { return '<button class="st-go" id="' + (id || 'go') + '">' + esc(label) + '</button>'; }

/* ---------- 1. the opening ---------- */
function title() {
  W.setMood('c1'); W.ride(false); W.tuck(false); SFX.wind(false); SFX.music('game-music-kingdom');
  const first = !P.seen;
  ui.innerHTML = '<div class="sl-title"><h1 class="cp-h1">The Cedar Peak Cup</h1>' + (first ? '' : '<p class="sl-sub">Ski the right gates. Win the Cup.</p>' +
    guide(['Welcome back, racer!', 'The ambulance fund is waiting for your run.'])) +
    '<img class="sl-sled cp-cup" src="/pics/ski-cup.webp" alt="the Cedar Peak Cup">' + go(first ? 'Start' : 'To the mountain') + '</div>';
  if (!first) SP('Welcome back, racer! The ambulance fund is waiting for your run.');
  $('#go').onclick = () => { P.seen = true; save(); first ? story(() => start(nextLevel().id)) : map(); };
}
/* GDIR change 2 (reviews/snowline-great.md): the story SHOWN in three painted scenes (GKIT.opening), not read off a card */
/* order SKI1 (docs/art-orders/SKI1.md), placed 2026-12-22: Coach Shimon, the racer, the Pine Ridge racer and the Cup are their own pictures */
const COACH = { pic: '/pics/ski-coach.webp', alt: 'Coach Shimon', side: 'left', h: 58 };
const SKIER = { pic: '/pics/ski-racer-back.webp', alt: 'you, the racer', side: 'right', h: 46 };
const RIVAL = { pic: '/pics/ski-rival-back.webp', alt: 'the Pine Ridge racer', side: 'right', h: 44 };
const CUP = { pic: '/pics/ski-cup.webp', alt: 'the Cedar Peak Cup', side: 'right', h: 30 };
function story(then) {
  if (!window.GKIT || !GKIT.opening) return then();
  SP(''); ui.innerHTML = '';
  GKIT.opening({ title: 'The Cedar Peak Cup',
    scenes: [
      { bg: '/pics/ski-open-1.webp', alt: 'men push the old ambulance, stuck in the snow, while Coach Shimon and the two racers watch', line: 'The old ambulance is stuck again. Cedar Peak needs a new one!' },
      { bg: '/pics/ski-open-2.webp', alt: 'the race course from the top: red and blue gates winding down to the lodge', line: 'The Cup race raises the money. Every clean gate counts!', who: [CUP], ground: 10 },
      { bg: '/pics/ski-open-3.webp', alt: 'you and the Pine Ridge racer at the start gates; Coach Shimon points down the course', line: 'The Pine Ridge racer wants the Cup too. Ski the right gate!' }],
    onDone: then });
}
/* the end of a marked slope or a won race SHOWN (GKIT.payoff): the village, Reb Nosson and the sled cheer; then the run card */
/* J4 review 1 (story): every marked slope brings the hollow something of its own, a step toward Chanukah; the last one is the finale */
const STORY = {   /* each level done brings the town something toward the ambulance; the last line of a run is its payoff */
  c1: ['A family gives money for the ambulance!', 'The money buys a bed for the ambulance.', 'The money buys a big first-aid kit.', 'Lodge Run is done! The ambulance fund is growing.'] };
const SCENE = {};
function storyLine(r) { const c = chOf(r.ch), k = c ? Math.max(0, c.levels.indexOf(r.lv)) : 0, L = STORY[r.ch] || STORY.c8; return k === c.levels.length - 1 ? L[3] : L[Math.min(2, k)]; }
function payoff(stars, line, then, scene) {
  if (!window.GKIT || !GKIT.payoff) return then();
  const sc = scene || ['/pics/ski-pay-c1.webp', 'at the finish the town cheers and Coach Shimon hugs you'];
  GKIT.payoff({ bg: sc[0], alt: sc[1], who: sc[2] || [], line: line, stars: stars, go: 'Next', jingle: 'game-jingle-summit', onDone: then });
}

/* ---------- 2. the mountain (the trail map) ---------- */
function map() {
  W.ride(false); W.tuck(false); SFX.wind(false); SP(''); SFX.music('game-music-kingdom');
  const nx = nextLevel(), cur = chOf(nx.ch);
  const done = B.levels.filter(l => P.lv[l.id] && P.lv[l.id].pass).length;
  W.setMood(cur.id);
  /* the trail zig-zags down the mountain: 12 slopes, the village at the bottom */
  /* the runs sit ON the painted course (ski-map-course: summit, the winding piste, the mogul field, the frozen lake, the lodge), top to bottom */
  const COURSE = [[455, 135], [400, 215], [330, 300], [395, 380], [470, 450], [430, 520], [350, 575], [300, 640], [420, 700], [560, 730], [470, 790], [360, 830]];
  const n = B.chapters.length, pts = B.chapters.map((c, i) => { const k = n > 1 ? Math.round(i * (COURSE.length - 1) / (n - 1)) : 0; return { x: COURSE[k][0], y: COURSE[k][1] }; });
  let path = 'M ' + pts[0].x + ' ' + pts[0].y; for (let i = 1; i < pts.length; i++) path += ' L ' + pts[i].x + ' ' + pts[i].y;
  let svg = '<svg class="sl-map" viewBox="0 0 840 980" role="img" aria-label="The race course">' +
    '<defs><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#dfe9f6"/><stop offset="1" stop-color="#b9cbe2"/></linearGradient></defs>' +
    '<path d="M0 980 L0 300 L120 160 L230 40 L330 120 L420 10 L540 110 L640 50 L760 170 L840 120 L840 980 Z" fill="url(#mt)"/>' +   /* shows only while the painting loads */
    '<image href="/pics/ski-map-course.webp" x="0" y="0" width="840" height="980" preserveAspectRatio="xMidYMid slice"/>' +   /* RULES 17: the painted course (order SKI1, item 12) */
    '<path d="' + path + '" fill="none" stroke="#8aa2c4" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 16"/>';
  B.chapters.forEach((c, i) => {
    const p = pts[i], lv = c.levels, n = lv.filter(id => P.lv[id] && P.lv[id].pass).length, open = i === 0 || n > 0 || passedIn(B.chapters[i - 1].id) || c.id === cur.id;
    const raced = P.races[c.id], here = c.id === cur.id;
    const L = p.x < 420 && c.name.length * 16 < p.x - 50;   /* label on the open side of the course: left of a stop on the left half, else right */
    svg += '<g class="sl-stop' + (here ? ' here' : '') + (open ? '' : ' shut') + '" data-ch="' + c.id + '" tabindex="0" role="button" aria-label="' + esc(c.name) + '">' +
      '<circle cx="' + p.x + '" cy="' + p.y + '" r="58" class="hit" fill="transparent" stroke="none"/>' + '<circle cx="' + p.x + '" cy="' + p.y + '" r="30" fill="' + (raced ? '#f2b630' : n ? '#2a62d6' : '#ffffff') + '" stroke="' + (here ? '#e0452b' : '#5b6f8f') + '" stroke-width="' + (here ? 7 : 4) + '"/>' +
      '<text x="' + p.x + '" y="' + (p.y + 10) + '" text-anchor="middle" font-size="28" font-weight="800" fill="' + (raced || n ? '#fff' : '#2b3550') + '">' + (i + 1) + '</text>' +
      '<text class="sl-lab" x="' + (p.x + (L ? -46 : 46)) + '" y="' + (p.y - 4) + '" text-anchor="' + (L ? 'end' : 'start') + '" font-size="26" font-weight="800" fill="#1f2a44">' + esc(c.name) + '</text>' +
      '<text class="sl-lab" x="' + (p.x + (L ? -46 : 46)) + '" y="' + (p.y + 24) + '" text-anchor="' + (L ? 'end' : 'start') + '" font-size="19" fill="#41506e">' + n + ' of ' + lv.length + ' done' + (raced ? ' · race won' : '') + '</text></g>';
  });
  const vill = Math.min(24, done);
  /* the village lights up as he marks the mountain: a warm glow over the painted windows, one more for every 3 levels (light only, RULES 17) */
  const WIN = [[70, 935], [140, 925], [355, 885], [410, 880], [465, 885], [610, 905], [665, 900], [745, 935]];   /* the lodge and cabin windows on ski-map-course */
  svg += '<defs><radialGradient id="vg"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset=".45" stop-color="#ffc94a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs>';
  WIN.forEach((w, i) => { if (i < Math.ceil(vill / 3)) svg += '<circle class="sl-vglow" cx="' + w[0] + '" cy="' + w[1] + '" r="30" fill="url(#vg)"/>'; });
  svg += '<text class="sl-lab" x="428" y="970" text-anchor="middle" font-size="22" font-weight="800" fill="#1f2a44">Cedar Peak Lodge</text></svg>';
  const gear = GEAR.filter(g => chOf(g.ch)).map(g => '<li class="' + (has(g.id) ? 'on' : '') + '"><b>' + esc(g.name) + '</b><span>' + (has(g.id) ? esc(g.what) : 'Win the race on run ' + chOf(g.ch).id.slice(1)) + '</span></li>').join('');
  const race = passedIn(cur.id) && !P.races[cur.id];
  ui.innerHTML = '<div class="sl-mappage"><div class="sl-mapcol">' + svg + '</div><div class="sl-side">' +
    guide([SLOPE[cur.id][0]]) +
    '<div class="sl-next"><small>' + 'Run ' + cur.id.slice(1) + ': ' + esc(cur.name) + '</small><b>' + esc(race ? 'Race run' : nx.name) + '</b><span>' + P.poles + ' clean gates for the ambulance fund</span></div>' +
    go(race ? 'Race run!' : 'Ski it') +
    '<h3>Your racing gear</h3><ul class="sl-gear">' + gear + '</ul></div></div>';
  SP(SLOPE[cur.id][0]);
  $('#go').onclick = () => race ? start(cur.id, true) : start(nx.id);
  ui.querySelectorAll('.sl-stop:not(.shut)').forEach(g => { g.onclick = g.onkeydown = e => { if (e.type === 'keydown' && e.key !== 'Enter') return; slopePick(g.dataset.ch); }; });
}
function slopePick(ch) {   /* any open slope: ski its next level again (review) */
  const c = chOf(ch), id = c.levels.find(x => !(P.lv[x] && P.lv[x].pass)) || c.levels[c.levels.length - 1]; start(id);
}

/* ---------- 3. a run ---------- */
function pickRun(lv, race) {
  const q = [];
  if (race) {   /* every level of the slope, mixed, at speed */
    const ids = chOf(lv).levels; for (let k = 0; k < RACE; k++) { const id = ids[k % ids.length], L = B.level(id); q.push({ lv: id, i: Math.floor(Math.random() * L.items.length) }); }
    return shuffle(q);
  }
  const L = B.level(lv), ord = shuffle(L.items.map((_, i) => i));
  const prev = B.levels.slice(0, L.n);   /* every earlier skill of the family comes back (launch prompt: level N = skill N mixed with every earlier skill); his misses weigh most */
  const nRev = prev.length ? Math.min(REVIEW + 2, REVIEW - 1 + Math.floor(L.n / 4)) : 0;   /* old skills come back more as he climbs: 3 to 6 of 20 */
  for (let k = 0; k < RUN - nRev; k++) q.push({ lv: lv, i: ord[k % ord.length] });
  q.sort((x, y) => (L.items[x.i].h || 0) - (L.items[y.i].h || 0));   /* the climb (review ski-g1-rev1): the plain problems first, the harder kinds after */
  /* review: weakest first (his misses), spread over the run */
  for (let k = 0; k < nRev; k++) {
    const w = prev.map(l => ({ l, w: 1 + (P.miss[l.id] || 0) * 3 + (l.n > L.n - 6 ? 2 : 0) })), tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, pick = w[0].l;
    for (const x of w) { r -= x.w; if (r <= 0) { pick = x.l; break; } }
    q.splice(3 + k * 4, 0, { lv: pick.id, i: Math.floor(Math.random() * pick.items.length), review: true });
  }
  return q.slice(0, RUN);
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- COACH SHOWS YOU FIRST (G-SKI Games 2.0 slice, HoS 12-23 2:30 PM item 4: "explain 200 = two hundreds, model a worked
   example, and say 'Make 220: two hundreds and two tens' ... Student should understand before steering"). The first run of a level
   (not when a lesson just taught it): (1) WATCH ME: Coach says the rule with the place chart and skis the worked example himself
   (not his answer, no score, no money); (2) TOGETHER: one real gate of the level with the steps on the card (coached: no score, no
   streak, no money; a miss gets the normal miss card); (3) then the run's gates, on his own. ---------- */
const TEACH = {
  P1: { q: 'Make 220: 2 hundreds, 2 tens, 0 ones', say: 'Make 220. Two hundreds and two tens.', gates: ['202', '220', '2020'], right: '220', rows: [{ n: 200, lab: '2 hundreds' }, { n: 220, lab: '+ 2 tens' }], lit: 0,
    lines: ['200 is two hundreds. The 2 goes in the hundreds place.', 'Two hundreds and two tens make 220.', 'No ones, so the ones place gets a 0.'] },
  P2: { q: '700 + 30 + 4', say: '700 plus 30 plus 4', gates: ['7304', '734', '743'], right: '734', rows: [{ n: 700, lab: '700' }, { n: 30, lab: '30' }, { n: 4, lab: '4' }, { n: 734, lab: '= 734' }], lit: -1,
    lines: ['Each part goes in its own place.', '700 gives the 7 hundreds. 30 gives 3 tens. 4 gives 4 ones.', 'Squeeze them together: 734.'] },
  P3: { q: '482 <span class="cp-o">?</span> 428', say: 'Is 482 less than, equal to, or more than 428?', gates: ['<', '=', '>'], right: '>', rows: [{ n: 482 }, { n: 428 }], lit: 1,
    lines: ['Line up the places. The hundreds are the same: 4 and 4.', 'So look at the tens. 8 tens beat 2 tens.', '482 is bigger: 482 > 428. The open side faces the bigger number.'] },
  P4: { q: '10 more than 395', say: '10 more than 395', gates: ['396', '405', '495'], right: '405', rows: [{ n: 395, lab: 'start' }, { n: 405, lab: '+10' }], lit: 1,
    lines: ['10 more adds one ten.', '395 has 9 tens. One more ten makes 10 tens: a new hundred.', 'So 10 more than 395 is 405.'] }
};
function teachQueue(id, race) {
  if (race || FROM || !TEACH[id] || (P.taught && P.taught[id])) return [];
  const used = new Set(R.q.filter(x => x.lv === id).map(x => x.i)), n = (B.level(id).items || []).length;
  let i = 0; for (let k = 0; k < n; k++) if (!used.has(k)) { i = k; break; }
  const co = B.item(id, i); co.coach = true;
  return [Object.assign({ demo: true, lv: id, i: -1, kind: 'demo' }, TEACH[id]), co];
}
function teachCard(it, small) {   /* the card while Coach explains: the rule, the chart, the worked example; small: one line while he skis it */
  const t = TEACH[it.lv];
  if (small) return card('<div class="sl-q cp-teach"><img class="sl-face" src="/pics/ski-coach.webp" alt=""><div class="sl-qt"><small>Watch me ski it</small><h2>' + t.q + ' \u2192 ' + esc(t.right) + '</h2></div></div>');
  card('<div class="sl-q cp-teach"><img class="sl-face" src="/pics/ski-coach.webp" alt=""><div class="sl-qt"><small>Watch me first</small><h2>' + t.q + '</h2>' +
    '<ol class="cp-tlines">' + t.lines.map(l => '<li>' + esc(l) + '</li>').join('') + '</ol>' + HP.chart(t.rows, t.lit) + '</div>' + go('Show me', 'showme') + '</div>');
}
/* ---------- SUPPLY RUN (G-SKI Games 2.0, stage 2; GAMES-2-REBUILD "Place value: assemble the hundreds, tens and ones of an actual
   supply order"). In Build the number (P1), two gates a run become a supply order for the new ambulance: rows of 100 / 10 / 1 flags rise,
   each flag he skis through loads that much onto the sled, and the place chart fills as he goes. Exactly the order = one right answer;
   a flag that makes it too much is a miss that says why. The number is never on a gate: he builds it with his skis. ---------- */
const SUPPLY_AT = [5, 13], SUPPLY_WHAT = ['bandages', 'blankets', 'ice packs', 'water bottles', 'warm socks'];
function supplyRow(b) { const pl = b.places[b.row], d = b.dig[pl]; return shuffle([String(d), String(d * 10), String(d * 100)]); }   /* the digit in all three places: he skis to the one this place is worth */
function supplyItem(id) {
  const L = B.level(id), ok = []; (L.items || []).forEach((x, i) => { const it = B.item(id, i), n = +B.judge(id, i, '').right; if (it.kind === 'parts' && n >= 100 && n < 1000) ok.push({ it, n }); });
  if (!ok.length) return null; const o = ok[Math.floor(Math.random() * ok.length)], dig = String(o.n).split('').map(Number), places = [0, 1, 2].filter(k => dig[k] > 0);
  const b = { target: o.n, sum: 0, dig, places, row: 0 };
  return { lv: id, i: -2, kind: 'supply', q: dig[0] + ' hundreds, ' + dig[1] + ' tens, ' + dig[2] + ' ones', say: 'Supply run! Load ' + dig[0] + ' hundreds, ' + dig[1] + ' tens and ' + dig[2] + ' ones of ' + pick(SUPPLY_WHAT) + '.',
    gates: supplyRow(b), build: b };
}
function supplyCard(it) { const b = it.build, pl = b.places[b.row], nm = ['hundreds', 'tens', 'ones'][pl];
  card('<div class="sl-q cp-supply"><img class="sl-face" src="/pics/ski-coach.webp" alt=""><div class="sl-qt"><small>Supply run: load ' + esc(it.q) + '</small><h2>' + (pl == null ? 'Loaded!' : 'Now the ' + nm + ': ' + b.dig[pl] + ' ' + nm) + '</h2>' +
    HP.chart([{ n: b.sum, lab: 'on the sled' }], pl == null ? -1 : pl) + '</div></div>'); }
function supplyStep(lane, words) {   /* one row: the flag he skis through goes on the sled */
  const it = cur, b = it.build, pl = b.places[b.row], d = b.dig[pl], want = d * [100, 10, 1][pl], w = +words[lane]; armed = false; input(); const h = $('#hint'); if (h) h.hidden = true;
  if (w !== want) {   /* the digit in the wrong place: it is worth something else */
    it.ok = false; it.right = String(b.target); it.chosen = String(b.sum + w); it.mistake = 'over';
    it.x = { sum: b.sum + want, p: pl, say: 'The ' + d + ' is in the ' + ['hundreds', 'tens', 'ones'][pl] + '. It is worth ' + want + ', not ' + w + '.' };
    W.commit(lane, false, words.indexOf(String(want)), false); SFX.carve(); return; }
  b.sum += w; b.row++;
  if (b.row >= b.places.length) { it.ok = true; it.right = String(b.target); it.chosen = String(b.sum); W.commit(lane, true, lane, false); SFX.carve(); trickPop('Supply loaded: ' + b.target + '!'); supplyCard(it); return; }
  it.part = true; W.commit(lane, true, lane, false); SFX.carve(); SFX.pole(); supplyCard(it); }
/* ---------- G-SKI-5 (DEC25): TWO MORE THINGS HE DOES WITH THE SKILL, ON THE SLOPE ----------
   PATROL PICK-UP (P1 Build the number, P2 Squeeze it): the order is a bank item ("3 hundreds, 0 tens, 7 ones", "4 + 600 + 10"). Base-ten
   pieces stand on the snow in three bands (flats of 100, rods of 10, cubes of 1); he steers over the ones he wants and past (or jumps) the
   rest. The sled's count fills as he grabs; "Drop one" (Backspace) tosses the last piece off. At the patrol hut the load is judged by the
   bank's own judge (B.judge(lv, i, load)): exactly the number is right; too many, too few, or pieces in a place that needs 0 is a miss that
   names it, shows the order and his load in the place chart, and the same item comes back as a gate.
   TRAIL MARKERS (P4 Jump it, 10 more / 10 less): a number line is painted across the course, one tick a number; the start number has a gold
   flag. He steers to where 10 more (or less) is and skis across; the tick under his skis is his answer (B.judge). On the line a tap moves one
   tick and a held key moves slowly (precision); letting go settles on a tick. A named mistake from the bank (472 for 10 more than 482,
   483) gets its own line; any other number: "That was 487. 10 more than 482 is 492."
   PROGRESSION (kept on the device): two right fields in a row lift Patrol Pick-up to Level 2 (the bands come in any order, and an empty place
   always has pieces he must leave); two right lines lift Trail Markers to Level 2 (only the hundred is labelled, the tens he finds). Earned:
   3 right fields: the Patrol magnet (he grabs from a little further away); 3 right lines: Sharp edges (he slows earlier for the line). */
const PICK_AT = [9, 17],   /* from gate 8 on, the first order that fits, two a run, at least 6 gates apart */ PICK_KINDS = { parts: 1, unsaid: 1, mixed: 1, squeeze: 1, jumble: 1, gap: 1 }, PNAME = { h: ['hundred', 'hundreds'], t: ['ten', 'tens'], o: ['one', 'ones'] };
function gk5() { P.gk5 = P.gk5 || { pick: { lv: 1, row: 0, ok: 0 }, line: { lv: 1, row: 0, ok: 0 } }; P.gk5.ridge = P.gk5.ridge || { lv: 1, row: 0, ok: 0 }; return P.gk5; }
const GK5Q = new URLSearchParams(location.search).get('gk5');   /* review and test shortcut: gk5=pick, gk5=line or gk5=ridge brings it in from gate 2; gk5=0 leaves both out (the older run checks) */
function pickFor(it) { return GK5Q !== '0' && !R.race && (R.lv === 'P1' || R.lv === 'P2') && R.k >= (GK5Q === 'pick' ? 2 : PICK_AT[0] - 1) && (R.picks || 0) < PICK_AT.length && !(R.pickAt && R.k - R.pickAt < 6) && SUPPLY_AT.indexOf(R.k) < 0 && PICK_KINDS[it.kind] && +B.judge(it.lv, it.i, '').right >= 1 && +B.judge(it.lv, it.i, '').right < 1000; }
function lineFor(it) { return GK5Q !== '0' && !R.race && R.lv === 'P4' && it.kind === 'jump' && it.x && it.x.by === 10 && (R.lines || 0) < 2 && R.k >= (GK5Q === 'line' ? 2 : 4) && !(R.lineAt && R.k - R.lineAt < 4); }
function pkCounts() { const c = cur && cur.pk; return c ? c.got : { h: 0, t: 0, o: 0 }; }
function pickCard(it) { const k = it.pk, g = k.got, n = g.h * 100 + g.t * 10 + g.o, p = HP.prompt(it);
  card('<div class="sl-q cp-pick"><img class="sl-face" src="/pics/ski-coach.webp" alt=""><div class="sl-qt"><small>Patrol pick-up' + (gk5().pick.lv > 1 ? ' · Level ' + gk5().pick.lv : '') + '</small><h2>' + p.html + '</h2>' +
    '<div class="cp-load" aria-live="polite">' + ['h', 't', 'o'].map(x => '<span class="cp-lk cp-' + x + '"><i></i><b>' + g[x] + '</b><small>' + PNAME[x][1] + '</small></span>').join('') + '</div>' +
    '<p class="cp-pnote">' + (k.judged ? '' : 'Steer over the pieces you need. Pass the rest.') + '</p></div><div class="cp-btns"><button class="sl-how" id="how">How to do it</button><button class="sl-how cp-drop" id="pkdrop"' + (k.hist.length && !k.judged ? '' : ' disabled') + '>Drop one</button></div></div>');
  const d = $('#pkdrop'); if (d) d.onclick = () => pickDrop(); const hw = $('#how'); if (hw) hw.onclick = () => howTo(it); }
function pickDrop() { const it = cur; if (!it || !it.pk || it.pk.judged || !it.pk.hist.length) return; const x = it.pk.hist.pop(); it.pk.got[x]--; SFX.toss(); trickPop('Dropped 1 ' + PNAME[x][0]); pickCard(it); }
function pickLayout(it) {
  const n = +B.judge(it.lv, it.i, '').right, dig = { h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10 }, L = gk5().pick.lv, LANES = [-4.2, -1.4, 1.4, 4.2];
  let order = ['h', 't', 'o']; if (L > 1) order = shuffle(order.slice());
  const out = []; let d = 36, lane = Math.floor(Math.random() * 4);
  order.forEach(kind => { const need = dig[kind]; if (!need && L === 1 && kind === 'h') return; const m = need ? Math.min(12, need + 2 + Math.floor(Math.random() * 2)) : 3, gap = kind === 'h' ? 5.6 : kind === 't' ? 4.8 : 4.4;   /* about 0.7 s apart at field speed: time to steer on or off */
    for (let j = 0; j < m; j++) { out.push({ kind, x: LANES[lane], d }); d += gap; if (Math.random() < (need >= 6 ? 0.2 : 0.4)) lane = Math.max(0, Math.min(3, lane + (Math.random() < 0.5 ? -1 : 1)));   /* a long row wanders less: counting, not chasing */ }
    d += 9; lane = Math.floor(Math.random() * 4); });
  return { list: out, dig, n, end: d };
}
function pickStart(it) {
  if (cur !== it) return; if (PZ || W.moundAhead() || W.segActive() || document.querySelector('.st-banner')) return setTimeout(() => pickStart(it), 150);
  const lay = pickLayout(it); it.pk.lay = lay; W.reach(has5('magnet') ? 1.35 : 1); R.base = R.base == null ? W.want() : R.base; W.speed(6.5); W.center();
  W.field(lay.list); if (W.kicker && !CALMQ()) { W.kicker(0, 15); setTimeout(() => SFX.whoosh(), 1300); } it.t0 = performance.now(); armed = false;   /* the drop-in: a kicker launches him into the field */
  if (!(P.tips || {}).pick) { P.tips = P.tips || {}; P.tips.pick = 1; tip(TOUCH() ? 'Hold a side of the slope to steer onto a piece.' : 'Steer onto a piece to pick it up. Space jumps over one.'); }
  const run = R, wait = () => { if (R !== run || cur !== it || it.pk.judged) return; if (PZ) return setTimeout(wait, 300); if (W.fieldLeft() > 0) return setTimeout(wait, 200); setTimeout(() => pickJudge(it), 900); }; setTimeout(wait, 1200);
}
function pickGrab(o) { const it = cur; if (!it || !it.pk || it.pk.judged) return; it.pk.got[o.kind]++; it.pk.hist.push(o.kind); input(); SFX.grab(o.kind); trickPop('+1 ' + PNAME[o.kind][0]); pickCard(it); }
function pickJudge(it) {
  const k = it.pk; if (k.judged || cur !== it) return; k.judged = true; W.clearField(); if (R.base != null) W.speed(R.base);
  const g = k.got, load = g.h * 100 + g.t * 10 + g.o, v = B.judge(it.lv, it.i, String(load)), dig = k.lay.dig; if (it.t0) R.pace.push(Math.round(performance.now() - it.t0));
  it.ok = !!v.ok; it.right = v.right; it.chosen = String(load); window.__pkLast = { ok: it.ok, got: Object.assign({}, g), dig: Object.assign({}, dig), right: R.right + (it.ok && !it.again && !it.more ? 1 : 0) };   /* for the checks: the field as judged, before the next order comes */
  if (!v.ok) { const bad = ['h', 't', 'o'].filter(x => g[x] !== dig[x]), x = bad[0], df = g[x] - dig[x], zero = bad.find(y => dig[y] === 0 && g[y] > 0);
    it.mistake = zero ? 'zero' : df > 0 ? 'over' : 'under';
    const part = y => { const e = g[y] - dig[y], a = Math.abs(e); return a + ' ' + PNAME[y][a === 1 ? 0 : 1] + (e > 0 ? ' too many' : ' missing'); };
    const say = bad.length === 1 && zero ? 'No ' + PNAME[zero][1] + ' in this order. Leave them.' : bad.map(part).join(', ').replace(/^./, c => c.toUpperCase()) + '.';   /* each place he got wrong, in a few words */
    it.px = { say, html: HP.chart([{ n: +v.right, lab: 'the order' }], ['h', 't', 'o'].indexOf(zero || x)) + '<table class="cp-chart cp-count" aria-label="your load"><tr>' + ['h', 't', 'o'].map(y => '<td class="' + (bad.indexOf(y) >= 0 ? 'lit' : '') + '">' + g[y] + '</td>').join('') + '<td class="cp-lab">on your sled</td></tr></table>' }; }
  const S5 = gk5().pick; if (!it.again && !it.more) { if (it.ok) { S5.row++; S5.ok++; if (S5.row >= 2 && S5.lv < 2) { S5.lv = 2; setTimeout(() => K.sound('game-jingle-chapter', 0.5), 1400); setTimeout(() => S.banner('<b>Patrol Pick-up, Level 2!</b> The bands come in any order.'), 1400); } if (S5.ok === 3) setTimeout(() => { SFX.earned(); S.banner('<b>You earned the Patrol magnet!</b> It grabs from a little further.'); }, 2600); } else S5.row = 0; save(); }
  if (it.ok) { trickPop('Loaded ' + load + '!'); SFX.loaded(); if (!it.again && !it.more) setTimeout(() => turboEarn('A full load!'), 1200); }   /* G-SKI-5: an exact load is a turbo he fires himself */
  pickCard(it); passed(it.ok);
}
function lineSpec(it) { const n = it.x.n, r = +B.judge(it.lv, it.i, '').right, lo0 = Math.min(n, r), span = 30, a = 4 + Math.floor(Math.random() * (span - 10 - 8)), lo = Math.max(0, lo0 - a), hi = lo + span, L = gk5().line.lv;
  const labels = []; for (let v = Math.ceil(lo / 10) * 10; v <= hi; v += 10) if (L === 1 || v % 100 === 0) labels.push(v);
  if (L > 1 && !labels.length) labels.push(Math.ceil(lo / 10) * 10);   /* Level 2: one label to count from */
  return { lo, hi, d: 44, labels: labels.filter(v => Math.abs(v - n) > 2), start: n }; }
function lineCard(it) { const p = HP.prompt(it);
  card('<div class="sl-q cp-line"><img class="sl-face" src="/pics/ski-coach.webp" alt=""><div class="sl-qt"><small>Trail markers' + (gk5().line.lv > 1 ? ' · Level ' + gk5().line.lv : '') + '</small><h2>' + esc(p.html) + '</h2><p class="cp-pnote">Start at the gold flag. Steer to the answer on the line.</p></div><button class="sl-how" id="how">How to do it</button></div>'); const hw = $('#how'); if (hw) hw.onclick = () => howTo(it); }
function lineStart(it) {
  if (cur !== it) return; if (PZ || W.moundAhead() || W.segActive() || document.querySelector('.st-banner')) return setTimeout(() => lineStart(it), 150);
  const sp = lineSpec(it); it.ln = sp; R.base = R.base == null ? W.want() : R.base; W.speed(has5('edges') ? 4.2 : 5.2); W.line(sp); W.fine(true); armed = false; it.t0 = performance.now(); R.lines = (R.lines || 0) + 1; R.lineAt = R.k;
  if (!(P.tips || {}).line) { P.tips = P.tips || {}; P.tips.line = 1; tip(TOUCH() ? 'Tap a side to move one mark. Ski across on the answer.' : 'Tap Left or Right to move one mark. Ski across on the answer.'); }
}
function lineCross(v) {
  const it = cur; if (!it || !it.ln || it.ln.done) return; it.ln.done = true; W.fine(false); if (R.base != null) W.speed(R.base); if (it.t0) R.pace.push(Math.round(performance.now() - it.t0));
  const j = B.judge(it.lv, it.i, String(v)); it.ok = !!j.ok; it.right = j.right; it.chosen = String(v); it.mistake = j.ok ? null : j.mistake || 'other';
  if (!j.ok && (!j.mistake || j.mistake === 'other')) it.px = { say: 'That was ' + v + '. ' + it.q + ' is ' + j.right + '.', html: HP.why(it, j.right, 'other') };
  const S5 = gk5().line; if (!it.again && !it.more) { if (it.ok) { S5.row++; S5.ok++; if (S5.row >= 2 && S5.lv < 2) { S5.lv = 2; setTimeout(() => K.sound('game-jingle-chapter', 0.5), 1400); setTimeout(() => S.banner('<b>Trail Markers, Level 2!</b> Now only the hundreds are marked.'), 1400); } if (S5.ok === 3) setTimeout(() => { SFX.earned(); S.banner('<b>You earned Sharp edges!</b> You slow down sooner for the line.'); }, 2600); } else S5.row = 0; save(); }
  if (it.ok) { trickPop('On the mark: ' + v + '!'); SFX.mark(); setTimeout(() => { if (W.jump()) SFX.whoosh(); }, 350); }   /* REV-G-SKI-5 SHOULD-2: one pop line, the hop shows itself */   /* right on the mark: he springs off it */
  passed(it.ok);
}
/* ---------- G-SKI-6 (DEC25): TWIN RIDGES (P3 Compare) ----------
   The slope splits round two ridges, one number on each ("780" left, "708" right). Three rows of gates come one after the other: the
   hundreds, then the tens, then the ones. At each row he skis through the number that has MORE in that place, or through "Same" when the
   place is the same and he must look at the next one. The first place that is not the same decides: that ridge wins, and he jumps off its
   lip. So he does the comparing itself, place by place, left to right; a tap on a sign is not enough. The bank's judge marks the answer
   ("780 > 708" is B.judge(lv, i, '>')); a wrong row stops at once and says why with the place chart ("Both have 7 hundreds. Ski Same,
   then look at the tens."). Level 2 (2 right in a row): the chart no longer lights the place; he finds it. 3 right: the Ridge flag. */
const PLACE = ['hundreds', 'tens', 'ones'];
const pv = (n, p) => n + ' ' + ['hundred', 'ten', 'one'][p] + (n === 1 ? '' : 's');   /* 1 hundred, 7 hundreds */
function ridgeFor(it) { const x = it.x || {}; return GK5Q !== '0' && !R.race && R.lv === 'P3' && it.kind === 'cmp' && x.n1 >= 100 && x.n1 < 1000 && x.n2 >= 100 && x.n2 < 1000 && x.n1 !== x.n2 && (R.ridges || 0) < 4 && R.k >= (GK5Q === 'ridge' ? 2 : 3) && !(R.ridgeAt && R.k - R.ridgeAt < 3); }   /* REV-G-SKI-6 SHOULD-2: up to 4 ridges a run, from order 3, 3 apart */
function ridgeRow(it) { const n = it.rr.n; return [String(n[0]), 'Same', String(n[1])]; }
function ridgeCard(it) { const r = it.rr, p = r.row, lv2 = gk5().ridge.lv >= 2;
  card('<div class="sl-q cp-ridge"><img class="sl-face" src="/pics/ski-coach.webp" alt=""><div class="sl-qt"><small>Twin Ridges: ' + esc(r.n[0] + ' or ' + r.n[1]) + '</small><h2>' + (p > 2 ? 'Ridge won!' : lv2 ? 'Which has more? Or Same?' : 'Which has more ' + PLACE[p] + '? Or Same?') + '</h2>' +
    HP.chart([{ n: r.n[0], lab: 'left' }, { n: r.n[1], lab: 'right' }], lv2 || p > 2 ? -1 : p) + '</div></div>'); }
function ridgeStep(lane, words) {   /* one row: the gate he skis through is his call for this place */
  const it = cur, r = it.rr, p = r.row, a = Math.floor(r.n[0] / [100, 10, 1][p]) % 10, b = Math.floor(r.n[1] / [100, 10, 1][p]) % 10, w = words[lane], nm = PLACE[p];
  const want = a > b ? 0 : a < b ? 2 : 1; armed = false; input(); const h = $('#hint'); if (h) h.hidden = true; if (it.t0) R.pace.push(Math.round(performance.now() - it.t0));
  if (lane === want && want === 1) { r.row++; it.part = true; W.commit(lane, true, lane, false); SFX.carve(); SFX.pole(); TELL('Same ' + nm + '. Look at the ' + PLACE[r.row] + '.'); ridgeCard(it); return; }
  const sym = lane === 0 ? '>' : lane === 2 ? '<' : '=', v = B.judge(it.lv, it.i, sym), big = a > b ? r.n[0] : r.n[1], small = a > b ? r.n[1] : r.n[0];
  const rsym = String(v.right);
  it.right = rsym; it.chosen = sym; it.mistake = v.mistake;
  if (lane === want) { it.ok = !!v.ok; W.commit(lane, it.ok, lane, false); SFX.carve(); if (it.ok) { r.row = 3; ridgeCard(it); trickPop(big + ' wins!'); } }
  else { it.ok = false; it.chosen = w; it.right = words[want];   /* REV-G-SKI-6 MUST-1: the card shows the gate he skied on THIS row and this row's right gate ('795' vs 'Same'), never the final sign twice */
    const say = want === 1 ? 'Both have ' + pv(a, p) + '. Ski Same, then look at the ' + PLACE[p + 1] + '.'
      : w === 'Same' ? pv(a, p) + ' and ' + pv(b, p) + ' are not the same. ' + big + ' has more: ' + r.n[0] + ' ' + rsym + ' ' + r.n[1] + '.'
      : pv(Math.max(a, b), p) + ' is more than ' + pv(Math.min(a, b), p) + '. ' + r.n[0] + ' ' + rsym + ' ' + r.n[1] + '.';
    it.mistake = it.mistake || 'same'; it.px = { say, html: HP.chart([{ n: r.n[0], lab: 'left' }, { n: r.n[1], lab: 'right' }], p) };
    W.commit(lane, false, want, false); SFX.carve(); }
  const S6 = gk5().ridge; if (!it.again && !it.more) { if (it.ok) { S6.row++; S6.ok++; if (S6.row >= 2 && S6.lv < 2) { S6.lv = 2; setTimeout(() => K.sound('game-jingle-chapter', 0.5), 1400); setTimeout(() => S.banner('<b>Twin Ridges, Level 2!</b> Now you find the place.'), 1400); }
      if (S6.ok === 3) setTimeout(() => { SFX.earned(); S.banner('<b>You earned the Ridge flag!</b> A right ridge gives a big jump.'); }, 2600); } else S6.row = 0; save(); }
  if (it.ok) { SFX.whoosh(); W.ramp(S6.ok >= 3 ? 12 : 18); if (!it.again && !it.more) setTimeout(() => turboEarn('The ridge that wins!'), 1200); }
  void small; }
function has5(g) { const s = gk5(); return g === 'magnet' ? s.pick.ok >= 3 : g === 'edges' ? s.line.ok >= 3 : false; }
function start(id, race) {
  const lv = race ? null : B.level(id), ch = race ? id : lv.ch;
  R = { lv: race ? null : id, ch, race: !!race, q: pickRun(id, race), k: 0, right: 0, asked: 0, again: [], streak: 0, best: 0, answers: [], tuck: false, pace: [], t0: performance.now() };
  P.plays = (P.plays || 0) + 1; save();
  S.mount({ grower: { label: race ? 'Race' : 'Course', slots: race ? RACE : RUN }, key: 'cedarpeak' });
  W.setMood(ch); W.lanterns(has('lanterns')); W.gold(has('gold')); W.speed(race ? 15.5 : 13); W.ride(true); W.tuck(false); SFX.wind(true, 0.04); SFX.music(race ? 'game-music-boss' : 'game-music-play'); SFX.level(0); K.sound('game-jingle-start', 0.5);
  ui.innerHTML = '<div class="sl-run"><div id="hud"></div><div class="sl-card" id="card"></div><div class="sl-why" id="why" hidden></div><div class="sl-hint" id="hint" hidden></div></div>';
  hud();
  R.teach = teachQueue(id, race);   /* Coach shows you first (first run of a level, not after a lesson) */
  const again = !race && P.seenCh && P.seenCh[ch]; P.seenCh = P.seenCh || {}; P.seenCh[ch] = 1;   /* J4 review 1: on a replay, one short line, not the 3-line intro */
  const lines = race ? ['Race run! Every skill of this run, fast.', 'Get ' + RACE_PASS + ' of ' + RACE + ' right to win the race.'] : again ? [CHALLENGE[ch] ? 'Run challenge: ' + CHALLENGE[ch][0] : SLOPE[ch][0]] : SLOPE[ch].concat(CHALLENGE[ch] ? ['Run challenge: ' + CHALLENGE[ch][0]] : []);
  if (R.teach.length) lines.push('First Coach shows you. Then you ski one together.');
  card('<div class="sl-intro">' + guide(lines, 'small') + '</div>');
  SP(lines.join(' '));
  const run = R; setTimeout(() => { if (R === run) next(); }, race ? 3800 : again ? 2600 : 4800);
}
function hud() { $('#hud').innerHTML = S.hud() + '<div class="sl-tag" id="tag"></div>'; S.wire(); home(); tag(); }
/* J4 review 3 MUST 6: the hollow comes nearer as he skis: the village at the end of the trail grows and lights up with every gate */
function home() { const g = document.querySelector('#hud .st-grow'); if (!g || !R) return; const f = Math.max(0, Math.min(1, R.k / Math.max(1, R.q.length)));
  const im = document.createElement('img'); im.className = 'sl-home'; im.src = '/pics/snow-village-dusk.webp'; im.alt = 'the finish, ' + Math.round(f * 100) + '% of the way';
  im.style.width = im.style.height = Math.round(innerWidth < 600 ? 32 + 8 * f : 26 + 14 * f) + 'px'; im.style.opacity = (0.8 + 0.2 * f).toFixed(2);   /* review 5 MUST 4: was 22 px and dim, a dot on a phone */ im.style.filter = 'brightness(' + (0.7 + 0.5 * f).toFixed(2) + ')'; g.appendChild(im); }
function card(html) { const c = $('#card'); if (c) { c.innerHTML = html; c.style.visibility = ''; } }

let cur = null, armed = false, seq = 0;
/* the stretch of course before this gate: which section he is in (it changes every SEC_GATES gates), told once when it starts */
function course(again) {
  if (!R || again || R.k <= 1 || (R.twist && !R.twist.done && R.twist.kind === 'rush')) return;
  const g = R.k - 1, si = Math.floor(g / SEC_GATES) % SECTIONS.length, sec = SECTIONS[si], first = g % SEC_GATES === 0 || R.sec == null;
  if (first && R.sec !== si) { R.sec = si; R.secs = (R.secs || 0) + 1; if (R.base == null) R.base = W.want(); if (!(R.twist && !R.twist.done && R.twist.sp)) W.speed(R.base * (sec.speed || 1));
    R.secNew = performance.now();   /* the new section flashes in gold under the HUD (never a banner over the slope he must see) */
    TELL(sec.say); P.tips = P.tips || {}; if (!P.tips[sec.id]) { P.tips[sec.id] = 1; tip(sec.tip); } }
  const sl = sec.id === 'wall' && (R.k - 1) % SEC_GATES === 1 && !R.race, sg = sec.seg(R.k); if (sl) sg.moguls = 0;   /* the slide gets a stretch of its own: no mogul rows to hide it */
  W.segment(sg); tag(); setTimeout(tag, 2600);
  if (sl) slide();   /* danger he can see and beat: a snow slide on his lane, between gates */
}
function tip(t) { const h = $('#hint'); if (!h) return; if (innerWidth < 600 || (window.matchMedia && matchMedia('(pointer: coarse)').matches)) t = t.replace('Space, or tap the middle', 'tap the middle'); h.hidden = false; h.classList.add('cp-tip'); h.textContent = t; const run = R; setTimeout(() => { if (h && R === run && h.textContent === t) h.hidden = true; }, 4500); }
function mogul(clear) { if (!R) return; if (clear) { R.clean = (R.clean || 0) + 1; trickPop('Clean jump!'); SFX.air(); } else { R.bounced = (R.bounced || 0) + 1; SFX.whump(); } }
function wide() { if (!R) return; R.wide = (R.wide || 0) + 1; SFX.whump(); if (R.wide === 1 || R.wide % 4 === 0) tip('Steer into the turn: tap the side it bends to.'); }
/* MEASURE (MONDAY section 2): his pace per gate, the quiet gaps, replays. Kept on the device only; nothing is shown to him */
function input() { if (!R) return; const t = performance.now(); if (R.lastIn && t - R.lastIn > 8000) R.idle = (R.idle || 0) + Math.round((t - R.lastIn) / 1000); R.lastIn = t; }
function next() {
  if (!R || !$('#why')) return;
  if (PZ) { PZ.next = true; return; }   /* paused: the next gate waits for Keep going (exact resume) */
  $('#why').hidden = true; W.pause(false);   /* the card that paused the slope (How to do it) is gone: never leave him frozen with no button (G6 found it) */
  lastMiss = null;   /* SNOW-GDIR-1 review: How to do it at the next gate explains that gate, never the one he missed before */
  { const nw = W.clock(); if (R.pt && R.pt.ok != null) (R.pt.ok ? (R.tc = R.tc || []) : (R.tm = R.tm || [])).push(nw - R.pt.w); R.pt = { w: nw, ok: null }; }   /* J4: his own time per gate (world clock), to pace the sled */
  let it = null, again = false, more = false;
  if (R.teach && R.teach.length) it = R.teach.shift(); else {
  const due = R.again.findIndex(a => a.at <= R.k);
  if (due >= 0 && R.asked >= 1 && !(cur && R.again[due].it.lv === cur.lv && R.again[due].it.i === cur.i && R.k < R.q.length)) { const a = R.again.splice(due, 1)[0]; it = a.it; again = a.skip ? a.wasAgain : !a.more; more = a.skip ? a.wasMore : !!a.more; }   /* never the gate he just had, twice in a row */
  else if (R.k < R.q.length) { const x = R.q[R.k]; it = B.item(x.lv, x.i); it.review = x.review; R.k++;
    if (!R.race && R.lv === 'P1' && SUPPLY_AT.indexOf(R.k) >= 0) { const sp = supplyItem('P1'); if (sp) it = sp; }
    if (!it.build && pickFor(it)) { it.pk = { got: { h: 0, t: 0, o: 0 }, hist: [], judged: false }; R.picks = (R.picks || 0) + 1; R.pickAt = R.k; } else if (!it.build && lineFor(it)) it.lnOn = true; else if (!it.build && ridgeFor(it)) { it.rr = { row: 0, n: [it.x.n1, it.x.n2] }; it.gates = ridgeRow(it); R.ridges = (R.ridges || 0) + 1; R.ridgeAt = R.k; } }
  else if (R.again.length) { const a = R.again.shift(); it = a.it; again = a.skip ? a.wasAgain : !a.more; more = a.skip ? a.wasMore : !!a.more; }   /* review 5 SMALL 7: a NEW gate with the same rule is a real gate: it counts and pays */
  else return afterBanner(finish); }   /* the end card waits until a banner ('20 in a row! +$1.00') has gone, so it never covers the summary (review 3) */
  if (!again && !R.race && !R.stretch && R.q.length >= STRETCH * 2 && R.k === R.q.length - STRETCH + 1) stretchStart();
  if (!again && R.twist && R.twist.left-- <= 0) twistEnd();
  if (!again && !R.race && !R.twist && R.q.length >= 15 && R.k === 9) twistStart();   /* the 5th gate from the end */
  if (!it.pk && !it.lnOn) course(again || more);   /* G-SKI-5: the field and the line get straight snow of their own */
  it.again = again; it.more = more; cur = it; armed = false; seq++; S.item(); if (again || it.demo || it.coach) { S.paid = true; }   /* Watch me and Together never pay */   /* a gate that comes back does not pay twice */
  const p = it.demo ? { say: it.say } : HP.prompt(it), lvName = (B.level(it.lv) || {}).name || '';
  if (it.demo) teachCard(it); else if (it.build) supplyCard(it); else if (it.pk) pickCard(it); else if (it.lnOn) lineCard(it); else if (it.rr) ridgeCard(it); else card('<div class="sl-q"><img class="sl-face" src="/pics/ski-coach.webp" alt=""><div class="sl-qt"><small>' + esc(again ? 'Again: ' + p.tag : it.coach ? 'Together: your turn, with help' : more ? 'One more like it' : it.review ? (('Review: ' + lvName).length > 24 ? 'Review: ' + p.tag : 'Review: ' + lvName) : p.tag) + '</small><h2>' + p.html + '</h2>' + (it.coach ? '<ol class="cp-tlines">' + HP.howTo(it).steps.map(l => '<li>' + esc(l) + '</li>').join('') + '</ol>' : '') + '</div>' +
    '<button class="sl-hear" id="hear" aria-label="Hear it again"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#5a3d0a"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#5a3d0a" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button><button class="sl-how" id="how">How to do it</button></div>');
  if ($('#hear')) $('#hear').onclick = () => SP(p.say);
  if ($('#how')) $('#how').onclick = () => howTo(it);
  if (it.demo) { const t = TEACH[it.lv]; let off = null; const ride = () => { if (cur !== it || it.rode) return; it.rode = true; if (off) off(); teachCard(it, true); setTimeout(rise, 200); };
    off = S.speakThen(t.lines.join(' ') + ' ' + t.say + ' Watch me.', ride, { min: 7000 }); $('#showme').onclick = () => { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} ride(); }; }   /* he reads at his pace: Show me starts Coach's ride at once */
  else SP(it.coach ? 'Your turn. I will help. ' + p.say : p.say);
  const rise = () => { if (cur !== it) return; if (PZ || W.moundAhead() || W.segActive() || document.querySelector('.st-banner') || document.querySelector('.cp-hat:not(.landed)')) return setTimeout(rise, 120); const hn = $('#hint'); if (hn && /Snow ahead|Snow slide/.test(hn.textContent)) hn.hidden = true; W.spawnGates(it.gates); };   /* J4 review 2: the steer hint is gone before the gates arm */   /* never while a snow mound is still ahead, nor under a banner (review 3: Big air, Final stretch sat over live gate words) */
  if (it.pk) { setTimeout(() => pickStart(it), 900); return; } if (it.lnOn) { setTimeout(() => lineStart(it), 900); return; }
  if (!it.demo) setTimeout(rise, R && R.twist && !R.twist.done && R.twist.kind === 'rush' ? 150 : 700);   /* the voice leads, then the gates rise; he may choose once he can read them (onNear) */
}
function hint() {
  const h = $('#hint'); if (!h) return; h.hidden = false; h.classList.remove('cp-tip'); h.classList.toggle('sl-free', !!(W && W.free)); h.innerHTML = TOUCH() ? 'Hold a side to steer. Tap <b>Go!</b>' : 'Steer to your gate: hold \u2190 or \u2192. Then push on: Space.';
  setTimeout(() => { if (h) h.hidden = true; }, 5000);
}
let lastMiss = null;
function howTo(it, after) {   /* after: what Got it does next (from the miss card: ski on) */
  W.pause(true);
  const w = $('#why'); w.hidden = false; w.className = 'sl-why';
  const lm = lastMiss && document.querySelector('#skion') ? lastMiss : null; if (lm) it = lm.it;   /* over the miss card: the gate he just missed, its picture first */
  const h = HP.howTo(it);   /* the lesson's steps; before he skis, no answer in it */
  w.innerHTML = '<h3>How to do it</h3>' + (lm ? HP.why(lm.it, lm.it.right, lm.it.mistake) : '') + '<ol>' + h.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' + (h.example && !lm ? '<p class="sl-ex">' + esc(h.example) + '</p>' : '') + go('Got it', 'gotit');
  SP(h.steps.join(' ')); $('#gotit').onclick = () => { w.hidden = true; W.pause(false); if (after) after(); };
}
/* TEACH, PRACTICE, DEEPEN (HoS 2026-12-20): the same mistake twice in a run: the lesson's steps again, with the picture, before he skis on;
   the lesson is told (half-teach) so F-LOOP's shared send-back can reopen its teaching for that mistake */
function teachAgain(it, then) {
  W.pause(true); const w = $('#why'); w.hidden = false; w.className = 'sl-why cp-again';
  const h = HP.howTo(it);
  w.innerHTML = '<h3>Let us learn it again</h3><p class="cp-againline">You made this mistake two times. Here is how.</p>' + HP.why(it, it.right, it.mistake) + '<ol>' + h.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' +
    '<div class="sl-endbtns">' + go('Got it', 'gotit') + (FROM ? '<button class="sl-plain" id="tolesson">Back to the lesson</button>' : '') + '</div>';
  SP('Let us learn it again. ' + h.steps.join(' '));
  if (FROM) try { window.parent.postMessage({ type: 'half-teach', game: 'cedar-peak', skill: (B.level(it.lv) || {}).skill, kind: it.mistake }, location.origin); } catch (x) {}
  R.taught = (R.taught || 0) + 1;
  $('#gotit').onclick = () => { w.hidden = true; W.pause(false); then(); };
  if (FROM) $('#tolesson').onclick = backToLesson;
}
function choose(lane) {
  if (!armed || !cur || !W.gatesUp()) return;
  const words = W.stats().gates, it = cur, chosen = words[lane]; if (chosen == null) return;
  if (it.build) return supplyStep(lane, words);
  if (it.rr) return ridgeStep(lane, words);
  const v = B.judge(it.lv, it.i, chosen);          /* THE JUDGE decides, never the screen */
  const rightLane = words.indexOf(v.right);
  armed = false; P.lv.__taught = 1; input(); if (it.t0) R.pace.push(Math.round(performance.now() - it.t0)); const h = $('#hint'); if (h) h.hidden = true;
  const fast = v.ok && !it.again && !!it.t0 && (it.goAt || performance.now()) - it.t0 < FAST_MS;   /* free: he knew it when he pushed on */   /* he knew it: zoom and a trick (no money for speed: the server pays only for right) */
  W.commit(lane, v.ok, rightLane, fast); SFX.carve();
  /* a snow mound behind the gate (not in the first gates, not after a miss): steering around it is the move; a bump costs speed, never money */
  if (v.ok && !it.again && (R.streak + 1) % 3 === 0) W.ramp();   /* every 3rd clean gate in a row earns a jump ramp behind the gate (review 2: a jump that needs a right gate first) */
  else if (v.ok && R.asked >= 2 && !(R.sec != null && SECTIONS[R.sec].seg(0).moguls) && Math.random() < (R.ch === 'c7' ? 0.7 : 0.35) && W.mound()) moundHint();   /* no rock in the mogul rows */
  it.ok = v.ok; it.right = v.right; it.chosen = chosen; it.mistake = v.mistake;
}
/* one challenge per slope (seat 1G, excitement): shown when the run starts, cheered when he does it, named on the end card; no money (the server sets money) */
/* ---------- HUMOR, DANGER, SUSPENSE (Meir 2026-12-22: "a comic rival ... near misses, surprise moments, harmless tumbles") ----------
   The world is funny, never the boy: no line is ever about a wrong answer. The Pine Ridge racer is a warm comic rival (he shows off and sits
   down in the snow, then pops up); a snow slide pours onto his lane in The Wall, between gates only, and he steers around it; a close pass
   is a cheer. Nothing here waits on a clock, pays money, or covers the gates. Lines show in a small bubble, never spoken over a gate word. */
const FUN = {
  show: ['Watch this! I can ski with one hand!', 'Look at me! I will wave!', 'Watch me spin!', 'I am so fast! Watch!'],
  oops: ['Oops! I fell in the snow. I am okay!', 'Brr! The snow is cold!', 'Who put that bump there?', 'I fell! Did anyone see?', 'I am fine! Just snowy.'],
  lose: ['Good race! You were really fast.', 'You won! Next time, no tricks for me.', 'Nice skiing! See you at the next run.'],
  win: ['Whew! You almost won!', 'I won by a little bit! Race again?', 'That was close! Race me again soon.'],
  close: ['Close one!', 'Whoa, just made it!', 'Phew! Right past it!', 'So close!'],
  slide: ['Snow slide! Steer out of its way!', 'Look out! Snow is pouring down!', 'Rumble! Snow ahead, move over!'],
  slideOk: ['You beat the snow slide!', 'Out of the way in time!', 'Slide dodged!'],
  slideHit: ['Poof! Soft snow all over you. Keep going!', 'Brr! Cold snow! You are okay. Keep going!', 'Just soft snow. Up you go!']
};
const lastFun = {};
function pick(a) { let x; do { x = a[Math.floor(Math.random() * a.length)]; } while (a.length > 1 && x === lastFun[a[0]]); lastFun[a[0]] = x; return x; }   /* never the same line twice in a row */
function say(who, line) {   /* a short bubble by the slope's edge: who says it, then gone (aria-live: a screen reader hears it, the voice never talks over a gate) */
  if (!R || !line || W.gatesUp()) return; const old = document.querySelector('.cp-say'); if (old) old.remove();
  const d = document.createElement('div'); d.className = 'cp-say' + (who === COACH ? ' cp-coach' : ''); d.setAttribute('role', 'status'); d.setAttribute('aria-live', 'polite');
  d.innerHTML = '<img src="' + who.pic + '" alt="">' + '<p>' + esc(line) + '</p>'; document.body.appendChild(d);
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 400); }, 2600);
  const gone = setInterval(() => { if (!d.isConnected) return clearInterval(gone); if (W.gatesUp()) { d.remove(); clearInterval(gone); } }, 100); }   /* review ski-fun-rev1 MUST 1-2: never up with the gates */
function oops(wait) {   /* the rival shows off, then a harmless tumble in a snow spray */
  const run = R; setTimeout(() => { if (R !== run || W.gatesUp()) return; say(RIVAL, pick(FUN.show));
    setTimeout(() => { if (R !== run || !W.rivalOops || !W.rivalOops()) return; R.rivalOops = (R.rivalOops || 0) + 1; SFX.whump();
      setTimeout(() => { if (R === run) say(RIVAL, pick(FUN.oops)); }, 1300); }, 700); }, wait || 0); }
function slide() {   /* The Wall: a snow slide pours onto his lane ahead; he steers out of it (the gates wait until it is behind him) */
  if (!W.slide || R.slide && !R.slide.done) return; if (CALMQ()) return; const o = W.slide(36); if (!o) return; R.slide = { done: false, o }; R.slides = (R.slides || 0) + 1;
  K.sound('sfx-whoosh-2', 0.7); SFX.whump(); P.tips = P.tips || {};
  if (!P.tips.slide) { P.tips.slide = 1; tip('Snow slide! Tap the other side to steer away.'); } else trickPop(pick(FUN.slide)); }   /* one message at a time (review SMALL) */
/* THE HAT (order SKI1 #15, Dot's picture; placed 2026-12-23 by ART-PLACE-2): once a run, after his first right gate from the 4th on, a gust takes Coach Shimon's hat.
   It tumbles down the slope beside him and lands in the snow ahead. Between gates only: the next gates wait until it has landed (rise),
   and it is gone the moment gates are up. Never in the twist or the final stretch; Calm: no hat. It is the coach's joke, never about his answer. */
const HAT_AT = 4, HAT_MS = 2200;
const HATSAY = ['Whoa! The wind took my hat!', 'Hey! Come back, hat!', 'My hat is skiing without me!'];
function hat() {
  if (!R || R.hatDone || CALMQ() || W.gatesUp() || (R.twist && !R.twist.done) || (R.stretch && !R.stretch.done)) return;
  R.hatDone = true; R.hats = (R.hats || 0) + 1;
  const ph = innerWidth < 600, s = ph ? 84 : 132, im = document.createElement('img');
  im.className = 'cp-hat'; im.src = '/pics/ski-coach-hat.webp'; im.alt = ''; im.setAttribute('aria-hidden', 'true'); im.style.width = im.style.height = s + 'px';
  document.body.appendChild(im); say(COACH, pick(HATSAY)); K.sound('sfx-whoosh-2', 0.6);
  const vw = innerWidth, vh = innerHeight, x0 = ph ? 0.06 * vw : 0.1 * vw, y0 = ph ? 0.5 * vh : 0.3 * vh, x2 = ph ? 0.6 * vw : 0.62 * vw, y2 = ph ? 0.5 * vh : 0.52 * vh;
  const a = im.animate([
    { transform: 'translate(' + x0 + 'px,' + y0 + 'px) rotate(0deg) scale(1)', opacity: 0 },
    { transform: 'translate(' + (x0 + 0.1 * vw) + 'px,' + (y0 - 0.12 * vh) + 'px) rotate(200deg) scale(.95)', opacity: 1, offset: 0.25 },
    { transform: 'translate(' + ((x0 + x2) / 2 + 0.05 * vw) + 'px,' + (y0 - 0.02 * vh) + 'px) rotate(380deg) scale(.75)', offset: 0.55 },
    { transform: 'translate(' + (x2 - 0.03 * vw) + 'px,' + (y2 - 0.1 * vh) + 'px) rotate(560deg) scale(.55)', offset: 0.8 },
    { transform: 'translate(' + x2 + 'px,' + y2 + 'px) rotate(700deg) scale(.45)', opacity: 1 }
  ], { duration: HAT_MS, easing: 'ease-in-out', fill: 'forwards' });
  a.onfinish = () => { if (!im.isConnected) return; im.classList.add('landed'); SFX.whump(); setTimeout(() => { im.classList.add('out'); setTimeout(() => im.remove(), 400); }, 900); };
  const gone = setInterval(() => { if (!im.isConnected) return clearInterval(gone); if (W.gatesUp() && im.classList.contains('landed')) { im.remove(); clearInterval(gone); } }, 100);   /* never up with the gates he picks from */
  setTimeout(() => { if (im.isConnected && !im.classList.contains('landed')) im.classList.add('landed'); }, HAT_MS + 400);   /* a stalled animation never holds the gates */
}
function CALMQ() { return !!((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (window.GKIT && GKIT.still && GKIT.still())); }   /* Calm turns the drama down: no slide */
const CHALLENGE = {   /* one per run, asks for work; no money (the server sets money) */
  c1: ['Ski 6 clean gates in a row.', r => r.best >= 6]
};
function challenge() {   /* checked after every gate and mound; cheers once */
  const c = R && !R.race && CHALLENGE[R.ch]; if (!c || R.chDone || !c[1](R)) return;
  R.chDone = true; P.chal = P.chal || {}; P.chal[R.ch] = true; save();
  S.banner('<b>Run challenge done!</b> ' + esc(c[0])); SFX.pole();
}
let moundTold = false;
function moundHint() {
  if (moundTold) return; moundTold = true;
  const h = $('#hint'); if (!h) return; h.hidden = false; h.classList.remove('cp-tip'); h.innerHTML = 'Snow ahead! Tap left or right to steer around it.';
  setTimeout(() => { if (h) h.hidden = true; }, 4500);
}
function jumped(on) {
  if (!R || !on) return;
  R.jumps = (R.jumps || 0) + 1; SFX.air(); setTimeout(() => SFX.pole(), 700);
  if (cur && cur.pk && !cur.pk.judged) { trickPop('Drop in!'); return; }   /* G-SKI-5: the kicker into the Patrol field (no banner over the pieces) */
  S.banner(innerWidth < 600 ? '<b>Big air!</b>' : '<b>Big air!</b> ' + (R.streak >= 3 ? R.streak + ' clean in a row' : 'Clean gates earn the jump'), true);   /* one short line on a phone, so it does not sit over the gates (review 3) */
  challenge();
}
/* the final stretch (review 2: a race against the sled at the end): the last 5 gates of a run, the supply sled races him to the hollow.
   It moves on the world's clock (STRETCH_MS of world time for 5 gates: it slows with a slow screen and stops while How to do it is open); each first-try right gate moves him one step. No money. */
const STRETCH = 5;   /* the sled's time is set from his own pace at the start of the stretch (J4) */
function stretchStart() {
  if (R.twist && !R.twist.done) twistEnd(true);   /* a short run: the twist ends before the stretch, so only one sled is on the slope */
  /* J4 review 7 MUST 1: the race is decided by gates, never by a guess at his speed. He needs 5 right gates; the sled needs the gates he skis plus
     1.4 more. Clean he wins by about a gate and a half, one miss is close (he still wins), two misses lose, even with the biggest head start.
     Inside a gate the sled creeps on with the world clock (at his own clean pace), but it never takes a step he has not skied: no clock decides it. */
  const med = (a) => { a = (a || []).slice().sort((x, y) => x - y); return a.length ? a[a.length >> 1] : 0; }, C = Math.min(14, Math.max(1.2, med((R.tc || []).slice(-8)) || 6));
  const pts = Math.min(3, (R.crystals || 0) + (R.tpts || 0)) + (R.caught ? 1 : 0), spare = pts >= 3 ? 1 : 0, head = pts * 0.12 + spare;   /* review 8 MUST 1: 3 or more (crystals and the catch) earn a spare miss: he can miss twice and still win, and the sled starts further back */
  R.stretch = { got: 0, faced: 0, tg: 0, t: 0, last: W.clock(), done: false, need: STRETCH + 1.4 + head, spare, hs: Math.min(1, head), C: C * 1000, cs: [], ms: Math.round((STRETCH + 1.4) * C * 1000) };
  if (spare) { setTimeout(() => { TELL('A big head start! You can miss two and still win.'); S.banner(innerWidth < 600 ? '<b>Big head start!</b> Miss 2, still win.' : '<b>Big head start!</b> You can miss two gates and still win.'); }, 1700); }
  else if (head) setTimeout(() => { TELL('A head start! Three points earn a spare miss.'); S.banner(innerWidth < 600 ? '<b>A head start!</b>' : '<b>A head start!</b> 3 points earn a spare miss.'); }, 1700);   /* review 8: says what it does */
  if (R.snow > 0) setTimeout(() => { if (R && R.stretch && !R.stretch.done) TELL('You packed ' + R.snow + (R.snow > 1 ? ' snowballs' : ' snowball') + '. Throw one between gates: ' + (TOUCH() ? 'tap Snowball.' : 'press X.')); }, 3400);
  TELL('Final stretch! Beat the Pine Ridge racer to the finish.'); S.banner(innerWidth < 600 ? '<b>Final stretch!</b> ' + STRETCH + ' right gates.' : '<b>Final stretch!</b> Beat the Pine Ridge racer: ' + STRETCH + ' right gates.'); SFX.bells(); SFX.music('game-music-boss');   /* a short line on a phone (review 3); the driving loop for the race */
  const el = document.createElement('div'); el.className = 'sl-race'; el.id = 'race';
  el.innerHTML = '<div class="sl-rtrack"><img class="sl-rsled" src="/pics/ski-rival-back.webp" alt="the Pine Ridge racer"><img class="sl-rme" src="/pics/ski-racer-back.webp" alt="you"><span class="sl-rlab">Final stretch</span><span class="sl-rflag" aria-label="the finish"></span></div>';
  const hud = $('#hud'); if (hud) hud.after(el);
  const run = R; (function tick(now) { if (R !== run || !R.stretch || R.stretch.done) return; const st = R.stretch, wt = W.clock(), dt = (wt - st.last) * 1000; st.last = wt;
    st.t += dt;   /* world time (re-review: on a slow screen the skier slows, so the sled must too; it stops while paused) */ const sl = $('.sl-rsled'), me = $('.sl-rme');
    st.tg += dt; const c = med(st.cs) || st.C, fr = Math.min(0.95, st.tg / c), sp = st.faced + fr, mine = Math.min(1, (st.got + fr + st.hs) / (STRETCH + st.hs)), its = Math.min(1, sp / st.need);
    W.sled(mine - its);   /* the sled in the world, beside him (GDIR change 4) */
    if (W.goal) W.goal(mine);   /* the goal in the world (ski-g1-rev2 MUST 2): the new ambulance waits at the finish and comes closer with every right gate */
    if (!st.oops && st.got >= 2 && mine > its + 0.1) { st.oops = 1; oops(0); }   /* the comic rival: ahead of him, the Pine Ridge racer tries a trick and sits down in the snow (it never changes the race: only gates do) */
    if (sl) sl.style.left = its * 88 + '%'; if (me) me.style.left = mine * 88 + '%'; const lab = $('.sl-rlab'); if (lab) lab.style.opacity = Math.max(its, mine) > 0.55 ? 0 : 1;   /* the label fades as they near the flag, so it never lies across the lanes (2L) */
    if (!st.warned && its > mine + 0.08) { st.warned = 1; if ($('#why').hidden) S.banner('The Pine Ridge racer is pulling ahead!', true);   /* never over How to do it */ TELL('The Pine Ridge racer is pulling ahead!'); SFX.bells(); }   /* only when it is truly ahead of him */
    if (!st.neck && st.got === STRETCH - 1 && Math.abs(mine - its) < 0.12 && $('#why').hidden) { st.neck = 1; S.banner('<b>Last gate!</b> Side by side!', true); TELL('Last gate! You are side by side.'); SFX.bells(); }   /* suspense: a close race at the last gate is named once (only gates decide it) */
    if (sp >= st.need) return stretchEnd(false); requestAnimationFrame(tick); })(performance.now());
}
function stretchEnd(win) {
  const st = R && R.stretch; if (!st || st.done) return; st.done = true; R.beatSled = win;
  if (R.q.length > R.k) R.q.length = R.k; R.again = [];   /* review 6 SMALL: the race is the end of the run: only the gate in front of him is left */
  W.sled(win ? 0.6 : -0.9); const run = R; setTimeout(() => { if (R === run || !R) { W.sled(null); if (W.goal) W.goal(null); } }, 2600);   /* he wins: the sled drops back; it wins: it shoots past him; then it is gone */
  TELL(win ? (st.neck ? 'What a finish! You won by a little!' : 'You beat the Pine Ridge racer!') : 'The Pine Ridge racer got there first.'); setTimeout(() => say(RIVAL, pick(win ? FUN.lose : FUN.win)), 1600); S.banner(win ? (innerWidth < 600 ? '<b>You beat him!</b>' : st.neck ? '<b>What a finish!</b> You won by a little.' : '<b>You beat the Pine Ridge racer!</b> The crowd cheers.') : (innerWidth < 600 ? 'He got there first.' : 'The Pine Ridge racer got there first. Next run!')); if (win) { SFX.bells(); SFX.pole(); }
  challenge();
}
function bumped(hit, rock, d) {
  if (!R) return;
  if (hit) { R.bumps = (R.bumps || 0) + 1; SFX.whump(); } else { R.dodges = (R.dodges || 0) + 1; SFX.carve(); }
  if (R.slide && !R.slide.done && R.slide.o.done) { R.slide.done = true; if (hit) { R.slideHit = (R.slideHit || 0) + 1; say(COACH, pick(FUN.slideHit)); } else { R.slideOk = (R.slideOk || 0) + 1; trickPop(pick(FUN.slideOk)); } }
  else if (!hit && d != null && d < 2.3) { R.close = (R.close || 0) + 1; trickPop(pick(FUN.close)); }
  challenge();
}
function passed(ok) {
  const it = cur; if (!it) return;
  if (it.part) { it.part = false; it.ok = null; const run = R; setTimeout(() => { if (R !== run || cur !== it) return; it.gates = it.rr ? ridgeRow(it) : supplyRow(it.build); W.spawnGates(it.gates); }, 350); return; }   /* the next row of flags; the load is not an answer yet */
  if (it.demo) { trickPop('That is how!'); TELL('Your turn now. I will help.'); const run = R; setTimeout(() => { if (R === run) next(); }, 900); return; }   /* Watch me: Coach's ride, never his score */
  if (it.coach) { P.taught = P.taught || {}; P.taught[it.lv] = 1; save();   /* Together: cheered or coached, never scored, never paid, nothing comes back */
    if (ok) { SFX.pole(); S.right(spot(), { what: WHAT[it.kind] }); TELL('You did it! Now the run is all yours.'); const run = R; setTimeout(() => { if (R === run) next(); }, 900); return; }
    SFX.whump(); S.wrong(spot()); it.again = true; }
  if (R && R.pt && R.pt.ok == null) R.pt.ok = !!ok;
  if (ok) {
    if (!it.again && !it.more) { R.right++; R.answers.push(1); } R.asked += it.again || it.more ? 0 : 1;   /* review 13: 'One more like it' pays and counts in the race, but the score stays out of the run's 20 */
    if (!it.again && R.twist && !R.twist.done && R.twist.kind === 'crystal') { R.twist.got++; R.crystals = (R.crystals || 0) + 1; }
    else if (!it.again && R.twist && !R.twist.done) R.tpts = (R.tpts || 0) + 1;   /* review 9 MUST 2: on a whiteout or rush slope, each right twist gate is a head-start point too */
    if (!it.again) chaseStep(true);
    if (!it.again) { R.streak++; R.best = Math.max(R.best, R.streak); } P.poles++;
    if (R.stretch && !R.stretch.done) { const st = R.stretch; st.cs.push(st.tg); st.faced++; st.tg = 0; }   /* a gate skied: a step for the sled too; his clean time sets its creep */
    if (R.stretch && !R.stretch.done && ++R.stretch.got >= STRETCH) stretchEnd(R.stretch.faced <= STRETCH + 1 + R.stretch.spare);   /* review 7: at most one miss wins; with two the sled is first, however fast his last gate */   /* J4 review 2: every right gate is a step; a miss costs time, not the race */   /* a gate that comes back is not counted in a row (the chip does not count it either: review 2) */
    SFX.pole(); S.right(spot(), { what: WHAT[it.kind] }); setTimeout(hud, 460); SFX.level(R.streak);   /* CHIZUK: the praise names what he did */
    const need = has('wax') ? 4 : 5;
    if (R.streak > 0 && R.streak % need === 0) turboEarn(need);
    if (!it.again && R.streak > 0 && R.streak % 3 === 0) snowEarn();   /* G-SKI Games 2.0 (HoS 12-23 item 7): 3 right in a row packs a snowball for the final stretch */   /* CEDAR-PEAK-2 (HoS 12-23 rule 5): a turbo is banked; he fires it himself, never by itself */
    if (R.streak === 10 && has('horn')) SFX.horn();
    if (!it.again && (R.streak === 3 || R.streak === 6 || (R.streak >= 10 && R.streak % 5 === 0))) W.cheer(R.streak >= 6);   /* fireworks for a run of clean gates (3, 6, 10, 15 ...), bigger from 6 */
    if (!it.again && !it.more && R.k >= HAT_AT && !R.hatDone) hat();   /* SKI1 #15: the coach's hat blows away, between gates */
    challenge(); const run = R; tag(); setTimeout(() => { if (R === run) next(); }, W.zooming() || (R.twist && !R.twist.done && R.twist.kind === 'rush') ? 280 : 650);
  } else {
    if (it.coach) { /* coached: no score, no streak change, nothing comes back */ } else {
    if (!it.again && !it.more) { R.answers.push(0); } if (!it.again) P.miss[it.lv] = (P.miss[it.lv] || 0) + 1; R.asked += it.again || it.more ? 0 : 1;
    if (!it.again) chaseStep(false);
    R.streak = 0; W.tuck(false); SFX.wind(true, 0.04); SFX.whump(); S.wrong(spot()); setTimeout(hud, 160); SFX.level(0); if (R.stretch && !R.stretch.done) { R.stretch.faced++; R.stretch.tg = 0; SFX.bells(); }   /* the sled's bells close in after a miss in the final stretch */
    if (!it.again && !it.build) {   /* at most two more tries: the same gate soon, then a new gate with the same rule */
      const L = B.level(it.lv), inRun = new Set(R.q.filter(x => x.lv === it.lv).map(x => x.i).concat(R.again.filter(a => a.it.lv === it.lv).map(a => a.it.i))),   /* review 6: nor one already waiting to come back */ all = L.items.map((x, i) => i).filter(i => i !== it.i), fresh = all.filter(i => !inRun.has(i)), others = fresh.length ? fresh : all, j =   /* J4 review 1: never a gate still waiting in this run (WS1#37 came twice in a row) */ others.length ? others[Math.floor(Math.random() * others.length)] : it.i;
      R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i) }, { at: R.k + 7, it: B.item(it.lv, j), more: true });
    }
    }   /* end: not the coached gate */
    const qc = $('#card'); if (qc) qc.style.visibility = 'hidden';   /* J4 review 1: the question card never peeks out under the miss card */
    const h = HP.howTo(it), w = $('#why'); w.hidden = false; w.className = 'sl-why miss' + (R.stretch && !R.stretch.done ? ' race' : '');   /* review 10: in the race the miss card sits under the race strip */
    const rem = HP.remember(it, it.right, it.mistake);   /* his gate crossed out beside the right one, the one line that names his mistake, the place chart */
    R.mk = R.mk || {}; const mk = it.lv + ':' + HP.family(it.kind) + ':' + it.mistake;   /* the same mistake on the same kind of problem */ R.mk[mk] = (R.mk[mk] || 0) + 1; const twice = R.mk[mk] >= 2 && it.mistake !== 'other'; if (twice) R.mk[mk] = 0;
    w.innerHTML = '<div class="sl-whyrow">' + guide([], 'tiny') + '<div><h3>' + HP.missSay(it, it.right, it.mistake) + '</h3>'   /* a fit card says its sentence once, under the gates (re-review) */ +
      '<div class="sl-pair"><span class="sl-mine"><small>' + (it.pk ? 'You loaded' : it.ln ? 'You crossed at' : 'You skied') + '</small><s>' + esc(it.chosen) + '</s></span><span class="sl-good"><small>' + (it.pk ? 'The order' : it.ln ? 'The answer' : 'The right gate') + '</small><b>' + esc(it.right) + '</b></span></div>' + HP.why(it, it.right, it.mistake) + '</div></div>' + '<div class="sl-missgo"><button class="sl-how" id="mhow">How to do it</button>' + go('Ski on', 'skion') + '</div>';
    lastMiss = { it, rem };   /* GDIR 1: the sounds and the rule wait behind How to do it; the card is one line and the two gates */
    SP(HP.missSay(it, it.right, it.mistake));
    const run = R; let gone = false; const on = () => { if (gone || R !== run) return; gone = true; twice ? teachAgain(it, next) : next(); };
    $('#skion').onclick = on; let auto = setTimeout(function a() { if (PZ) { auto = setTimeout(a, 400); return; } on(); }, 4500);   /* G-SKI 12-24: the miss card's clock waits while he is paused */   /* the picture needs a moment longer than a word did */   /* J4 review 3 SMALL 20: a miss is short; Ski on is there sooner */
    $('#mhow').onclick = () => { clearTimeout(auto); howTo(it, on); };   /* on the card itself, so a phone can reach it (the question's button is under the card); he reads at his pace, Got it skis on */
    tag();
  }
  save();
}
/* ZOOM AND TRICKS (HoS 2026-12-18): a right gate within FAST_MS of the gates coming up zooms him through and earns a trick; its name pops by him */
const FAST_MS = 3500;
/* THE MID-RUN TWIST (J4 review 1: 'the same screen 20+ times'): at gate 9 of a run, 3 gates that play differently, by slope.
   crystal: the boards turn to ice; each right one first try is a crystal he keeps (no money). whiteout: the boards come out of the snow late.
   rush: downhill rush, the gates come quickly one after another. Never in a race or the final stretch. */
const TWISTS = { crystal: 'Crystal gates! Each one right is a head-start point.', whiteout: 'Whiteout! Gates come late. Each one right is a head-start point.', rush: 'Downhill rush! Three fast gates. Each one right is a point.' };
function twistKind(ch) { const n = parseInt(String(ch).slice(1), 10) || 1; return ['crystal', 'whiteout', 'rush'][(n - 1) % 3]; }
/* J4 review 3 MUST 8 (an earlier peak): at the twist the supply sled shows up a little ahead of him; each first-try right gate pulls him
   level, a miss lets it pull away. 2 of the 3 right: he caught it, a head start in the final stretch. No money. */
function chaseStep(ok) { const t = R && R.twist; if (!t || t.done || t.chase == null) return; t.ok += ok ? 1 : 0; t.chase = Math.max(-0.9, Math.min(0.3, t.chase + (ok ? 0.25 : -0.3))); W.sled(t.chase); if (ok && t.ok === 1) oops(1100); }
function twistStart() { const k = twistKind(R.ch); R.twist = { kind: k, left: 2, got: 0, ok: 0, chase: -0.35 };
  const run = R; setTimeout(() => { if (R === run && R.twist && !R.twist.done) { W.sled(R.twist.chase); TELL('The Pine Ridge racer is ahead! Catch him.'); if (!(innerWidth < 600 && cur && (cur.lnOn || cur.pk || cur.rr))) S.banner(innerWidth < 600 ? '<b>The racer!</b> Catch him: 2 of 3 right.' : '<b>The Pine Ridge racer is ahead!</b> Catch him: 2 of these 3 right.'); SFX.bells(); } }, 1800); S.banner('<b>' + TWISTS[k].split('!')[0] + '!</b>' + TWISTS[k].slice(TWISTS[k].indexOf('!') + 1));
  if (k === 'crystal') W.crystal(true); if (k === 'whiteout') { W.whiteout(true); SFX.wind(true, 0.12); } if (k === 'rush') { SFX.bells(); R.twist.sp = W.want(); W.speed(R.twist.sp * 1.5); W.tuck(true); SFX.wind(true, 0.1); } }   /* J4 review 2: a rush he feels: half again as fast, tucked, wind up */
function twistEnd(quiet) { const t = R.twist; if (!t || t.done) return; t.done = true;
  if (t.chase != null) { R.caught = t.ok >= 2; W.sled(R.caught ? 0.4 : -0.9); const run = R; setTimeout(() => { if (R === run && !R.stretch) W.sled(null); }, 2200);
    if (!quiet) setTimeout(() => { if (R === run) { TELL(R.caught ? 'You caught him!' : 'He got away.'); S.banner(innerWidth < 600 ? (R.caught ? '<b>Caught him!</b> A head start.' : '<b>He got away.</b>') : R.caught ? '<b>You caught the racer!</b> A head start at the end.' : '<b>The racer got away.</b> Catch him at the end!'); }   /* review 4: queued, never dropped (not spoken: the next gate's word is being said) */ }, 900); } W.crystal(false); W.whiteout(false); if (t.sp) { W.speed(t.sp); if (R.streak < 5) W.tuck(false); SFX.wind(true, 0.04); }
  if (t.kind === 'crystal' && t.got) { P.crystals = (P.crystals || 0) + t.got; save(); if (!quiet) { TELL(t.got + (t.got === 1 ? ' crystal!' : ' crystals!')); S.banner('<b>' + t.got + (t.got === 1 ? ' crystal' : ' crystals') + '!</b> A head start on the racer.'); } }
  else if (t.kind !== 'crystal' && !quiet) S.banner('<b>Through it!</b>', true); }
function trickPop(name) { const d = document.createElement('div'); d.className = 'sl-trick'; d.textContent = name; document.body.appendChild(d); SFX.carve(); setTimeout(() => d.remove(), 1100); }
function spot() { const d = document.createElement('div'), sp = W.screenOf(Math.max(0, W.stats().chosen)) || { x: innerWidth / 2, y: innerHeight / 2 }; d.style.cssText = 'position:fixed;width:2px;height:2px;left:' + sp.x + 'px;top:' + sp.y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); return d; }
function tag() { const t = $('#tag'); if (!t || !R) return; const sn = R.sec != null ? SECTIONS[R.sec].name : ''; t.classList.toggle('cp-new', !!(R.secNew && performance.now() - R.secNew < 2500)); if (R.secNew && performance.now() - R.secNew < 2500) { t.textContent = sn + '!'; return; } t.textContent = R.race ? R.right + ' of ' + R.answers.length + ' right (win: ' + RACE_PASS + ' of ' + RACE + ')' : (R.streak >= 3 ? R.streak + ' clean in a row' + (sn ? ' · ' + sn : '') : sn); }

/* ---------- 4. the end of a run ---------- */
function afterBanner(fn) { setTimeout(function wait() { if (document.querySelector('.st-banner')) return setTimeout(wait, 150); fn(); }, 450); }   /* a streak banner comes 400 ms after the pay */
function finish() {
  if (R && R.twist && !R.twist.done) { twistEnd(true); }
  const r = R; R = null; cur = null; W.sled(null); if (W.goal) W.goal(null); W.ride(false); W.tuck(false); SFX.wind(false); K.music.stop();
  { const pc = r.pace.slice().sort((x, y) => x - y); P.log = (P.log || []).concat([{ at: Date.now(), lv: r.lv || r.ch, n: r.answers.length, right: r.right, secs: Math.round((performance.now() - r.t0) / 1000),
      paceMed: pc.length ? pc[Math.floor(pc.length / 2)] : 0, idle: r.idle || 0, clean: r.clean || 0, bounced: r.bounced || 0, wide: r.wide || 0, fps: W.fps ? W.fps() : 0, gfx: W.meter ? W.meter() : null }]).slice(-12); }   /* MEASURE: kept on the device for the pace check */
  const n = r.race ? RACE : Math.min(RUN, Math.max(1, r.asked)), ok = r.right, need = r.race ? RACE_PASS : Math.ceil(PASS * n / RUN),   /* review 13: of the gates he really skied (a race ends the run early) */ wasAll = B.levels.every(l => P.lv[l.id] && P.lv[l.id].pass);
  let html, say, win = false;
  if (r.race) {
    win = ok >= RACE_PASS; if (win) P.races[r.ch] = true;
    const g = GEAR.find(x => x.ch === r.ch);
    html = '<h2>' + (win ? 'You won the race!' : 'So close!') + '</h2>' + S.finish(win ? 3 : ok >= 7 ? 2 : 1) +
      '<p class="sl-res">' + ok + ' of ' + n + ' right' + (win ? '. ' + esc(chOf(r.ch).name) + ' race won!' : '. You need ' + RACE_PASS + '. Try the race again.') + '</p>' +
      (win && g ? '<div class="sl-newgear"><small>New patrol gear</small><b>' + esc(g.name) + '</b><span>' + esc(g.what) + '</span></div>' : '');
    say = win ? 'You won the race!' + (g ? ' New gear: ' + g.name + '.' : '') : 'So close! Try the race again.';
  } else {
    const L = B.level(r.lv), stars = ok >= n - 1 ? 3 : ok >= need ? 2 : 1, pass = ok >= need, old = P.lv[r.lv] || {};
    P.lv[r.lv] = { pass: old.pass || pass, best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, stars) };
    if (pass && P.miss[r.lv]) P.miss[r.lv] = Math.max(0, P.miss[r.lv] - 2);
    win = pass;
    S.filled = Math.min(S.filled, ok);   /* review 15 SMALL 4: the trail count matches 'ok of n gates right' (extra 'one more' gates paid but are not trail) */
    html = '<h2>' + (pass ? 'Level done!' : r.stretch && !r.beatSled ? 'The racer won this time.' : 'Good run!') + '</h2>'   /* review 16 SMALL 5 */ + S.finish(stars) +
      '<p class="sl-res">' + ok + ' of ' + n + ' gates right on the first try' + (r.best >= 5 ? ' · best: ' + r.best + ' in a row' : '') + '.</p>' +
      '<p class="sl-res2">' + (pass ? 'Your clean gates raised money for the ambulance.' : 'Get ' + need + ' of ' + n + ' to pass. Ski it again!') + '</p>' +
      (r.twist && r.twist.kind === 'crystal' ? '<p class="sl-chal' + (r.twist.got ? ' done' : '') + '">Crystal gates: ' + r.twist.got + ' of 3' + (r.twist.got ? ', a head start on the racer' : '') + '.</p><br>' : '') +
      (r.stretch && !(r.beatSled && r.chDone && CHALLENGE[r.ch] && /racer/i.test(CHALLENGE[r.ch][0])) ? '<p class="sl-chal' + (r.beatSled ? ' done' : '') + '">' + (r.beatSled ? 'You beat the racer in the final stretch.' : 'The racer won the final stretch. Next run!') + '</p><br>' : '') +
      (CHALLENGE[r.ch] && !(r.stretch && !r.beatSled && !r.chDone && /racer/i.test(CHALLENGE[r.ch][0])) ? '<p class="sl-chal' + (r.chDone ? ' done' : '') + '">' + (r.chDone ? '✓ Run challenge done: ' : 'Run challenge, next time: ') + esc(CHALLENGE[r.ch][0]) + '</p>' : '');
    say = pass ? 'Level done! Your clean gates raised money for the ambulance.' : 'Good run! Get ' + need + ' right to pass. Ski it again!';
  }
  save();
  const card = () => endCard(r, html, say, win);
  if (win) { ui.innerHTML = ''; const fin = !r.race && !wasAll && B.levels.every(l => P.lv[l.id] && P.lv[l.id].pass);   /* the finale: the whole mountain marked */
    payoff(r.race ? 3 : (P.lv[r.lv] || {}).stars || 2, fin ? 'Every run is done! The new ambulance is here!' : r.race ? 'You won the race! The crowd cheers.' : r.stretch && !r.beatSled ? 'Level done! The racer was first. Beat him next time.' : storyLine(r), card,   /* review 9: a lost race does not deliver the cargo */
      fin ? ['/pics/ski-pay-final.webp', 'you hold up the Cup in the town square by the new ambulance while everyone cheers'] : r.race ? null : SCENE[r.ch]); }
  else { K.sound('game-sfx-soft-miss', 0.6); card(); }
}
function endCard(r, html, say, win) {
  if (FROM && !r.race) {   /* opened by a lesson (games/half.js): the gold button takes him back to the lesson's Done and stars */
    ui.innerHTML = '<div class="sl-end"><div class="sl-endcard">' + html + (win ? '<div class="sl-sledrun"><img src="/pics/ski-cup.webp" alt="the Cedar Peak Cup"></div>' : '') +
      '<div class="sl-endbtns">' + go('Back to the lesson') + '<button class="sl-plain" id="again">' + (win ? 'Ski on' : 'Ski it again') + '</button></div></div></div>';
    if (!win) SP(say);   /* a win already said its line in the payoff */
    $('#go').onclick = backToLesson;
    $('#again').onclick = () => win ? start((nextLevel() || B.level(r.lv)).id) : start(r.lv);
    return;
  }
  ui.innerHTML = '<div class="sl-end"><div class="sl-endcard">' + html + (win ? '<div class="sl-sledrun"><img src="/pics/ski-cup.webp" alt="the Cedar Peak Cup"></div>' : '') +
    '<div class="sl-endbtns">' + go(win ? 'Next' : 'Ski it again') + '<button class="sl-plain" id="tomap">The mountain</button></div></div></div>';
  if (!win) SP(say);   /* a win already said its line in the payoff */
  $('#go').onclick = () => { if (!win) return r.race ? start(r.ch, true) : start(r.lv); const c = chOf((nextLevel() || {}).ch); return passedIn(c.id) && !P.races[c.id] ? map() : start(nextLevel().id); };
  $('#tomap').onclick = map;
}

/* THE HANDOFF (games/half.js): ?skill=<code>&from=lesson opens his rung's level; the end card's gold button is "Back to the lesson" */
const FROM = new URLSearchParams(location.search).get('from') === 'lesson';
function backToLesson() { try { SP(''); if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {} window.parent.postMessage('half-done', location.origin); }

/* ---------- input (G-SNOW GAME LOOP FIRST, 2026-12-22): HE SKIS IT ----------
   Hold Left / Right (or A / D, or hold a side of the slope) to steer, between gates and across the gate line. Tap a gate's board, or
   press 1-3, to steer his line to that gate. Space / Up / W, or Go!, pushes on through the gates; a boy still reading glides to a stop
   before them (no clock). The gate his skis cross is his answer (W.onCross), never a tap. A pole clipped is a wobble, never the answer. */
const TOUCH = () => innerWidth < 600 || !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
const HK = { ArrowLeft: -1, a: -1, A: -1, ArrowRight: 1, d: 1, D: 1 }, held = new Set(), sides = new Map();
function kk(e) { return e.code === 'Numpad4' ? 'ArrowLeft' : e.code === 'Numpad6' ? 'ArrowRight' : e.key; }
function feed() { let d = 0; held.forEach(k => { d += HK[k]; }); sides.forEach(v => { d += v; }); W.hold(Math.sign(d)); }
function readyToGo() { return !!(R && armed && cur && cur.ok == null && W.gatesUp() && !W.going() && !W.isPaused() && $('#why') && $('#why').hidden); }
function push() { if (!readyToGo()) return false; input(); if (W.go()) { cur.goAt = performance.now(); const h = $('#hint'); if (h) h.hidden = true; SFX.carve(); return true; } return false; }
function laneFromKey(k) { const n = W.lanes(); if (!n) return -1; if (k === 'ArrowLeft') return 0; if (k === 'ArrowRight') return n - 1; if ((k === 'ArrowUp' || k === 'ArrowDown') && n === 3) return 1; const d = parseInt(k, 10); return d >= 1 && d <= n ? d - 1 : -1; }
let steerAt = 0;
addEventListener('keydown', e => {
  if (W && W.free && R && (e.target.closest && e.target.closest('input,textarea'))) return;
  if (R && cur && cur.pk && !cur.pk.judged && (e.key === 'Backspace' || e.key === 'z' || e.key === 'Z')) { e.preventDefault(); pickDrop(); return; }   /* G-SKI-5: Drop one */
  if (ctlKey(e)) return;   /* CEDAR-PEAK-2: pause, turbo, speed up and slow down; while paused nothing else moves */
  const hk = kk(e); if (W && W.free && R && HK[hk]) { e.preventDefault(); input(); if (!e.repeat && !W.gatesUp()) W.steer(HK[hk]); held.add(hk); feed(); return; }   /* REV-G-SKI-5 SHOULD-3: the number pad's 4 and 6 steer too */   /* held: he steers, also across the gate line */
  if (W && W.free && R && armed && /^[1-4]$/.test(e.key)) { const n = +e.key - 1; if (n < W.lanes()) { e.preventDefault(); input(); W.aim(n); push(); } return; }   /* a number: his line to that gate, and on */
  if (W && W.free && R && armed && W.gatesUp() && (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === 'Enter') && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); push(); return; }
  const l = laneFromKey(e.key); input(); if (l >= 0 && armed && !(W && W.free)) { e.preventDefault(); if (!/^Arrow/.test(e.key) || performance.now() - steerAt > 700) choose(l); }   /* an arrow still held from steering a bend never picks a gate by itself */
  else if (!armed && R && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && W.steer(e.key === 'ArrowLeft' ? -1 : 1)) { e.preventDefault(); steerAt = performance.now(); }
  else if (R && e.key === ' ' && $('#why') && $('#why').hidden && !document.querySelector('.gk-pay, .sl-end')) {   /* jump: Space (any time he rides, never a focused button's click), or Up between gates */
    e.preventDefault(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); W.jump(); } });
addEventListener('keyup', e => { if (PEDAL[e.key] && pedal.delete(e.key)) throttle(); const hk = kk(e); if (HK[hk] && held.delete(hk) && W) feed(); });
addEventListener('blur', () => { held.clear(); sides.clear(); fing.clear(); pedal.clear(); padHeld = 0; if (W) { feed(); throttle(); } });
$('#world').addEventListener('pointerdown', e => { if (PZ) return; if (W && W.free && R) { input();
    if (armed && W.gatesUp()) { const l = W.laneAt(e.clientX), sc = l >= 0 && W.screenOf(l); if (sc && Math.abs(sc.x - e.clientX) < 70 && Math.abs(sc.y - e.clientY) < 60) { W.aim(l); return; } }   /* a tap on a board: his line goes there */
    const r = e.currentTarget.getBoundingClientRect(), f = (e.clientX - r.left) / r.width;
    if (!W.gatesUp() && f > 0.35 && f < 0.65) { W.jump(); fing.set(e.pointerId, e.clientX); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} return; }   /* between gates the middle jumps; a finger that then slides steers */
    const dir = W.meScreen ? toward(e.clientX) : (f < 0.5 ? -1 : 1); if (!W.gatesUp() && dir) W.steer(dir);   /* right under him: he holds his line */
    fing.set(e.pointerId, e.clientX); sides.set(e.pointerId, dir); feed(); follow(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} return; }
  input(); if (!armed) { if (R) { const r = e.currentTarget.getBoundingClientRect(), f = (e.clientX - r.left) / r.width;
    if (f > 0.35 && f < 0.65) W.jump(); else W.steer(f < 0.5 ? -1 : 1); } return; }   /* between gates: the middle jumps, the sides steer */
  const l = W.laneAt(e.clientX); if (l >= 0) choose(l); });

['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => $('#world').addEventListener(t, e => { fing.delete(e.pointerId); if (sides.delete(e.pointerId) && W) feed(); }));
$('#world').addEventListener('pointermove', e => { if (fing.has(e.pointerId)) { fing.set(e.pointerId, e.clientX); follow(); } });   /* CEDAR-PEAK-2: the finger slides, his skis follow it (QA: a slide kept steering the way it started) */
/* Go!: up while the gates wait and he has not pushed on (a boy at a keyboard has Space) */
function goBtn() { let b = $('#skigo'); if (!b) { b = document.createElement('button'); b.id = 'skigo'; b.className = 'sl-skigo'; b.textContent = 'Go!'; b.setAttribute('aria-label', 'Go! Ski through the gate you are steering to');
    b.addEventListener('pointerdown', e => { e.stopPropagation(); }); b.onclick = () => { push(); b.blur(); }; document.body.appendChild(b); }
  const sh = readyToGo(); if (b.hidden === sh) b.hidden = !sh; }
setInterval(() => { if (W && W.free) goBtn(); ctlBtns(); }, 150);
/* ---------- CEDAR-PEAK-2 (HoS 2026-12-23 rules 1, 5 and 6; QA findings COORD 21:55 UTC): HIS OWN SPEED, A TURBO HE FIRES, A REAL PAUSE ----------
   Up / W (or hold Faster) speeds him up; Down / S (or hold Slower) slows him down. The slope still glides him to a stop before gates he has
   not chosen, so speed never eats the time to answer. Every 5 clean gates in a row (4 with the wax) banks a turbo (2 at most); T, or the
   Turbo button, fires it between gates: 3 seconds of the slope's own time, over when the next gates are near enough to read. P or Esc, or Pause, stops the
   slope, the voice and every clock; Keep going goes on from the same spot; Skip this one takes the gate away unanswered (no score) and it
   comes back later. Nothing here pays or ranks: the server sets money, and only gates move the race. A finger or a held mouse steers toward
   itself and stops under it. */
const PEDAL = { ArrowUp: 1, w: 1, W: 1, ArrowDown: -1, s: -1, S: -1 }, pedal = new Set(), fing = new Map();
let PZ = null, TB = null, padHeld = 0, followOn = false;
function throttle() { if (!W || !W.throttle) return; let d = padHeld; pedal.forEach(k => { d += PEDAL[k]; }); d = Math.sign(d); W.throttle((TB ? 1.6 : 1) * (d > 0 ? 1.35 : d < 0 ? 0.5 : 1)); }
function toward(cx) { const m = W && W.meScreen && W.meScreen(); if (!m) return 0; const dx = cx - m.x; return Math.abs(dx) < 26 ? 0 : Math.sign(dx); }
function follow() { if (followOn) return; followOn = true;
  (function f() { if (!fing.size || !W) { followOn = false; return; } if (!PZ) { fing.forEach((x, id) => sides.set(id, toward(x))); feed(); } requestAnimationFrame(f); })(); }
function turboEarn(need) { if (!R) return; R.turbo = Math.min(2, (R.turbo || 0) + 1); R.turbos = (R.turbos || 0) + 1; SFX.bells();
  S.banner('<b>Turbo ready!</b> ' + (TOUCH() ? 'Tap Turbo.' : 'Press T.'), true); TELL(typeof need === 'string' ? 'Turbo ready! ' + need : 'Turbo ready! ' + need + ' right in a row.'); ctlBtns(); }
/* SNOWBALL (HoS Dec 23 2:38 PM: "gather snow as you go and release a comic snow-spray or snowball slow-down"): earned only by right answers
   (3 first-try in a row packs one; he holds 2 at most), thrown only in the final stretch, only between gates (never while a question waits),
   2 a race at most. The Pine Ridge racer tumbles into the snow, laughs, and drops back a third of a gate. It never touches his answers. */
const SNOW_MAX = 2, SNOW_RACE = 2, SNOW_BACK = 0.35, SNOWSAY = ['Brrr! Snow down my collar!', 'Hey! Good shot!', 'Whoa! I am a snowman!', 'Ha! You got me!'];
function snowEarn() { if (!R || R.race) return; if ((R.snow || 0) >= SNOW_MAX) return; R.snow = (R.snow || 0) + 1; R.packed = (R.packed || 0) + 1; trickPop('Snowball packed!');
  if (R.packed === 1) TELL('Snowball packed! Save it for the final stretch.'); ctlBtns(); }
function snowCan() { const st = R && R.stretch; return !!(st && !st.done && R.snow > 0 && (st.thrown || 0) < SNOW_RACE && !PZ && !READING() && !W.isPaused() && $('#why') && $('#why').hidden && !(st.cool > performance.now())); }
function snowThrow() { if (!snowCan()) return false; const st = R.stretch; R.snow--; st.thrown = (st.thrown || 0) + 1; st.cool = performance.now() + 3200; st.need += SNOW_BACK; R.thrown = (R.thrown || 0) + 1; input();
  const tr = $('.sl-rtrack'), me = $('.sl-rme'), sl = $('.sl-rsled');
  if (tr && me && sl && !CALMQ()) { const b = document.createElement('span'); b.className = 'cp-ball'; b.style.left = me.style.left; tr.appendChild(b);
    requestAnimationFrame(() => { b.style.left = sl.style.left; b.classList.add('go'); }); setTimeout(() => b.remove(), 700); }
  SFX.carve(); setTimeout(() => { if (W.rivalOops) W.rivalOops(); SFX.whump(); say(RIVAL, pick(SNOWSAY)); }, CALMQ() ? 0 : 450);
  TELL('Snowball! The Pine Ridge racer tumbles into the snow.'); ctlBtns(); return true; }
const READING = () => !!(armed && cur && cur.ok == null);   /* the gates are near and wait for his answer */
function turboFire() { if (!R || PZ || TB || !(R.turbo > 0) || READING() || W.isPaused() || !$('#why') || !$('#why').hidden) return false;
  R.turbo--; R.fired = (R.fired || 0) + 1; input(); TB = { end: W.clock() + 3, run: R }; W.tuck(true); SFX.wind(true, 0.1); throttle(); trickPop('Turbo!'); ctlBtns();
  (function t() { if (!TB) return; if (TB.run !== R || W.clock() >= TB.end || READING()) return turboOff(); requestAnimationFrame(t); })(); return true; }
function turboOff() { if (!TB) return; TB = null; const rush = !!(R && R.twist && !R.twist.done && R.twist.kind === 'rush'); W.tuck(rush); if (R) SFX.wind(true, rush ? 0.1 : 0.04); throttle(); ctlBtns(); }
function hookPause() { if (W.__raw) return; const raw = W.pause.bind(W); let why = false; W.pause = on => { why = !!on; raw(!!PZ || why); }; W.__raw = raw; W.__why = () => why; }
const LESSON = () => { const q = new URLSearchParams(location.search); return !!(q.get('lv') || q.get('skill')); };
function pauseOn() { if (PZ || !R || document.querySelector('.sl-end, .gk-pay')) return; hookPause(); PZ = { next: false, at: performance.now() }; W.__raw(true);
  held.clear(); sides.clear(); fing.clear(); pedal.clear(); padHeld = 0; feed(); throttle();
  try { SP(''); if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} SFX.wind(false);
  const skip = !!(cur && cur.ok == null && W.gatesUp()), o = document.createElement('div'); o.id = 'pz'; o.className = 'cp-pz'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Paused');
  o.innerHTML = '<div class="cp-pzcard"><h2>Paused</h2><p>The race waits for you.</p><div class="cp-pzgo">' + go('Keep going', 'pzgo') +
    (skip ? '<button class="sl-how" id="pzskip">Skip this one</button>' : '') + (LESSON() ? '' : '<button class="sl-how" id="pzstop">Stop for now</button>') + '</div>' +
    (skip ? '<small>A gate you skip comes back later. It does not count.</small>' : '') + '</div>';
  document.body.appendChild(o); $('#pzgo').onclick = () => pauseOff(); if ($('#pzskip')) $('#pzskip').onclick = skipGate; if ($('#pzstop')) $('#pzstop').onclick = stopRun;
  $('#pzgo').focus(); ctlBtns(); }
function pauseOff(quiet) { if (!PZ) return; const p = PZ, lost = performance.now() - p.at; PZ = null; const o = $('#pz'); if (o) o.remove();
  if (R) { R.t0 += lost; R.lastIn = performance.now(); R.paused = (R.paused || 0) + 1; } if (cur && cur.t0) cur.t0 += lost;   /* the break is not his time: not idle, not slow */
  W.__raw(W.__why()); if (R) SFX.wind(true, TB ? 0.1 : 0.04); ctlBtns(); if (!quiet && p.next) next(); }
function skipGate() { const it = cur; if (!R || !it || it.ok != null || !W.gatesUp()) return pauseOff();
  const back = it.build ? supplyItem(it.lv) || B.item(it.lv, 0) : B.item(it.lv, it.i); back.review = it.review; R.skips = (R.skips || 0) + 1;
  R.again.push({ at: R.k + 3, it: back, skip: true, wasAgain: !!it.again, wasMore: !!it.more });   /* unattempted: no score, no miss, no money; it comes back */
  W.dropGates(); cur = null; armed = false; card(''); const h = $('#hint'); if (h) h.hidden = true; pauseOff(true); const run = R; setTimeout(() => { if (R === run) next(); }, 400); }
function stopRun() { pauseOff(true); turboOff(); const rc = $('#race'); if (rc) rc.remove(); W.dropGates(); W.sled(null); if (W.goal) W.goal(null); R = null; cur = null; armed = false; ctlBtns(); map(); }
function ctlKey(e) {
  if (!R || !W || document.querySelector('.sl-end, .gk-pay')) return false;
  const k = e.key, onBtn = !!(e.target.closest && e.target.closest('button'));
  if (k === 'p' || k === 'P' || k === 'Escape') { e.preventDefault(); if (PZ) pauseOff(); else pauseOn(); return true; }
  if (PZ) { if (!onBtn) e.preventDefault(); return true; }   /* paused: nothing moves; Enter on a card button still works */
  if (k === 't' || k === 'T') { e.preventDefault(); turboFire(); return true; }
  if (k === 'x' || k === 'X') { e.preventDefault(); snowThrow(); return true; }
  if (PEDAL[k] && !(armed && W.gatesUp() && !W.going() && PEDAL[k] > 0)) { e.preventDefault(); input(); pedal.add(k); throttle(); return true; }   /* at waiting gates Up still pushes on */
  return false; }
function ctlBtn(id, label, cls, aria) { let b = $('#' + id); if (!b) { b = document.createElement('button'); b.id = id; b.className = 'cp-ctl ' + cls; b.textContent = label; b.setAttribute('aria-label', aria); b.hidden = true;
    b.addEventListener('pointerdown', e => e.stopPropagation()); document.body.appendChild(b); } return b; }
function ctlBtns() {
  const on = !!(R && W && !document.querySelector('.sl-end, .gk-pay')), touch = TOUCH(), card = !!($('#why') && !$('#why').hidden), goUp = !!($('#skigo') && !$('#skigo').hidden);
  const pz = ctlBtn('pzbtn', 'Pause', 'cp-pause', 'Pause: take a break'); if (!pz.onclick) pz.onclick = () => { if (PZ) pauseOff(); else pauseOn(); pz.blur(); };
  pz.hidden = !on || !!PZ;
  const tb = ctlBtn('turbo', 'Turbo', 'cp-turbo', 'Turbo: a burst of speed you earned'); if (!tb.onclick) tb.onclick = () => { turboFire(); tb.blur(); };
  tb.hidden = !on || !!PZ || card || (touch && goUp) || !(R.turbo > 0); if (on) { tb.textContent = 'Turbo' + (R.turbo > 1 ? ' \u00d7' + R.turbo : '') + (touch ? '' : ' (T)'); tb.disabled = !!TB || READING(); }
  const sb = ctlBtn('snowb', 'Snowball', 'cp-snow', 'Throw a snowball at the Pine Ridge racer'); if (!sb.onclick) sb.onclick = () => { snowThrow(); sb.blur(); };
  { const st = R && R.stretch; sb.hidden = !on || !!PZ || card || !(st && !st.done && R.snow > 0 && (st.thrown || 0) < SNOW_RACE); if (!sb.hidden) { sb.textContent = 'Snowball' + (R.snow > 1 ? ' \u00d7' + R.snow : '') + (touch ? '' : ' (X)'); sb.disabled = !snowCan(); } }
  [['pdup', 'Faster', 1, 'Hold to go faster'], ['pddn', 'Slower', -1, 'Hold to slow down']].forEach(([id, l, d, a]) => { const b = ctlBtn(id, l, 'cp-pedal', a);
    if (!b.dataset.w) { b.dataset.w = 1; b.addEventListener('pointerdown', e => { if (PZ || !R) return; input(); padHeld = d; throttle(); try { b.setPointerCapture(e.pointerId); } catch (x) {} });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => b.addEventListener(t, () => { if (padHeld === d) { padHeld = 0; throttle(); } })); b.oncontextmenu = e => e.preventDefault(); }
    b.hidden = !on || !!PZ || card || !touch; });   /* never under a card he must read */
  let k = $('#cpkeys'); if (!k) { k = document.createElement('div'); k.id = 'cpkeys'; k.className = 'cp-keys'; k.setAttribute('aria-hidden', 'true');
    k.innerHTML = '<span><b>\u2190 \u2192</b> steer</span><span><b>\u2191</b> faster</span><span><b>\u2193</b> slower</span><span><b>Space</b> jump</span><span><b>T</b> turbo</span><span><b>X</b> snowball</span><span><b>P</b> pause</span>'; document.body.appendChild(k); }
  k.hidden = !on || !!PZ || touch; }


/* ---------- start ---------- */
(async function () {
  W = await createWorld($('#world'), { ski: true, free: true, edge: true, clear: true, goal: '/pics/ski-ambulance.webp', pics: { back: '/pics/ski-racer-back.webp', left: '/pics/ski-racer-left.webp', right: '/pics/ski-racer-right.webp', air: '/pics/ski-racer-air.webp', sled: '/pics/ski-rival-back.webp', sledTint: 0xffffff, guide: '/pics/ski-coach.webp', guideAsp: 0.6 } });
  W.onCross((l, clipped) => { if (cur && cur.demo && cur.ok == null) { const r = W.stats().gates.indexOf(cur.right); cur.ok = true; W.commit(r, true, r, false); SFX.carve(); return; }
    if (!armed) return; choose(l); if (clipped && cur && cur.ok != null) { R.clips = (R.clips || 0) + 1; trickPop('Close one!'); SFX.whump(); } });
  W.onPass(ok => passed(ok)); W.onGrab(pickGrab); W.onLine(lineCross); W.onLand(big => SFX.land(big)); if (W.onPlough) W.onPlough(() => SFX.scrape()); W.onBump(bumped); W.onJump(jumped); W.onMogul(mogul); W.onWide(wide);
  W.onTrick(trickPop);
  W.onNear(() => { if (!cur || cur.ok != null) return;
    if (cur.demo) { const it = cur, r = W.stats().gates.indexOf(it.right); W.aim(r); const g = () => { if (cur !== it || it.ok != null) return; if (PZ || !W.go()) return setTimeout(g, 300); }; setTimeout(g, 1400); return; }   /* Watch me: Coach steers to the right gate himself, then pushes on */
    armed = true; cur.t0 = performance.now(); if (!P.lv.__taught) hint();
    const it = cur, nudge = () => { if (cur !== it || it.ok != null || !R) return; if (!W.isPaused()) { SP(HP.prompt(it).say); hint(); } setTimeout(nudge, 12000); };   /* he waits: the word again, and where to tap */
    setTimeout(nudge, 12000); });
  window.__peak = { W, B, bumped, jumped, state: () => ({ seq, R, cur: cur && { lv: cur.lv, i: cur.i, gates: cur.gates, kind: cur.kind, rr: cur.rr ? Object.assign({}, cur.rr) : null, px: cur.px ? cur.px.say : null, coach: !!cur.coach, demo: !!cur.demo, build: cur.build ? Object.assign({}, cur.build) : null, pk: cur.pk ? { got: Object.assign({}, cur.pk.got), judged: cur.pk.judged, dig: cur.pk.lay && cur.pk.lay.dig, list: cur.pk.lay && cur.pk.lay.list } : null, ln: cur.ln ? { lo: cur.ln.lo, hi: cur.ln.hi, start: cur.ln.start, done: !!cur.ln.done } : null, lnOn: !!cur.lnOn, ok: cur.ok, right: cur.right, q: cur.q }, armed, P, stage: S.state() }), choose, start, map, title };
  document.body.classList.add('sl-ready');
  /* the handoff: a 2.0 lesson opens its rung's level by itself (?lv=<level id> or ?skill=<rung id>) */
  const q = new URLSearchParams(location.search), want = B.level((q.get('lv') || '').split(',')[0]) || B.levels.find(l => l.skill === q.get('skill'));
  if (want) { P.seen = true; save(); start(want.id); } else title();
})();
