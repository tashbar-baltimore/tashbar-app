/* v2/app/games/snowline/game.js: SNOWLINE 2.0, the game (HoS 2026-12-15: every game rebuilt in 2.0 "with a whole nother level of excitement,
   of function, of graphics, of upgrades, of purpose ... immersive ... real").
   Story: Pinewood Hollow is snowed in before Chanukah. Reb Nosson, the old patrol chief, sends the one skier fast enough to mark the safe
   line. Every right gate plants a pole; the supply sleds follow his line up to the village.
   The skill IS the move: he hears the word (or the sound job), and skis through the ONE gate that makes it.
   PART TWO OF EVERY CORE SKILL (G00): one level per sound rung of the ladder, in ladder order. A run COMPLEMENTS the lesson (the same
   words and steps: the "How to do it" and the WHY are the lesson's), REVIEWS (4 of 20 gates come from slopes he already marked, the
   weakest skills more often, from the misses he kept), REINFORCES (a miss shows the lesson's step and the gate comes back 3 and 8 gates later).
   Money: the lesson stage (v2/app/stage/stage.js) shows the server's rates as PREVIEW only. Right or wrong: only SNOWBANK.judge says. */
import { createWorld } from './world.js';

const B = window.SNOWBANK, HP = window.SNOWHELP, S = window.STAGE, esc = HP.esc;
const SP = (x) => S.speak(HP.spoken(x));
/* J4 review 5 MUST 3: the race story is read aloud too. It waits its turn after the gate's word (no cancel), and the next gate's word may cut it */
const TELL = (x) => { const t = HP.spoken(String(x || '').replace(/<[^>]+>/g, '')); (S.told = S.told || []).push(t); if (S.mute || !window.speechSynthesis || !t) return;
  try { const vs0 = speechSynthesis.getVoices(); if (!vs0.length) return;   /* no voice (a test browser): queue nothing */
    const u = new SpeechSynthesisUtterance(t), vs = vs0, v = vs.find((v) => /en-US/.test(v.lang) && /Google|Natural|Male/.test(v.name)) || vs.find((v) => /^en/.test(v.lang)); u.rate = 0.92; if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} };   /* every line he hears goes through spoken(): no symbol read aloud (J4 review 3) */
/* J4 review 2: banners never stack: one at a time, the next waits; a small one (Big air, Tuck, Through it) is dropped if another is up */
{ const ban = S.banner.bind(S), bq = []; let draining = false;
  const drain = () => { if (!bq.length) { draining = false; return; } if (document.querySelector('.st-banner')) return setTimeout(drain, 150); ban(bq.shift()); setTimeout(drain, 200); };
  S.banner = (t, low) => { const up = document.querySelector('.st-banner'); if (!up && !draining) return ban(t); if (low) return; bq.push(t); if (!draining) { draining = true; drain(); } }; }
const KEY = 'snowline2' + (window.SNOWBANK && window.SNOWBANK.mountain !== 2 ? '-g' + window.SNOWBANK.mountain : '');   /* each mountain keeps its own progress */
const RUN = 20, REVIEW = 4, PASS = 17, RACE = 10, RACE_PASS = 9;
/* G-SNOW (MONDAY 2026-12-22, section 2: fast movement, changing ground, humor and suspense; shared with The Cedar Peak Cup, seat G-SKI):
   the slope keeps changing every 4 gates. Between gates a stretch of course comes first (a bend to steer, bumps to jump) while the next
   word is already on its card, so the skiing never waits on the reading and the reading never waits on a clock. The gates rise only on a
   straight, calm piece of slope. A bump or the bank costs speed, never money and never the answer. Grade 1 gets gentler turns. */
const EASY = (window.SNOWBANK && window.SNOWBANK.mountain || 2) <= 1, BK = EASY ? 0.7 : 1;
const SECTIONS = [
  { id: 'bend', name: 'Patrol Bend', say: 'Patrol Bend. Lean into the turn!', tip: 'The trail bends. Steer into the turn.', seg: k => ({ len: 36, B: (k % 2 ? 11 : -11) * BK }) },
  { id: 'bumps', name: 'Bumpy Meadow', say: 'Bumpy Meadow! Jump the bumps.', tip: 'Bumps! Jump them: Space, or tap the middle.', seg: k => ({ len: 46, B: (k % 2 ? 4 : -4) * BK, moguls: EASY ? 2 : 3 }) },
  { id: 'pines', name: 'Twin Pines', say: 'Twin Pines. Left, then right!', tip: 'Left, then right. Keep steering.', seg: k => ({ len: 44, B: (k % 2 ? 12 : -12) * BK, shape: 's' }), drop: true },
  { id: 'icicle', name: 'Icicle Run', say: 'Icicle Run! Fast and bumpy.', tip: 'Fast! Steer the turn and jump the bumps.', speed: EASY ? 1.05 : 1.12, seg: k => ({ len: 44, B: (k % 2 ? -10 : 10) * BK, moguls: 2 }) }
];
const SEC_GATES = 4;
const WHAT = { read: 'the word', sort: 'the sound', find: 'the one that does not belong', spell: 'the spelling', fit: 'the word that fits', rhyme: 'the rhyme' };
/* the funny moments (never on a miss, never over the gates, never in Calm): a gust drops snow on his hat, Reb Nosson laughs with him */
const PLOP = ['Plop! The wind blew snow on your hat.', 'Brr! Snow down your collar. Keep going!', 'Ha! You look like a snowman. A fast one!', 'A snow shower, just for you!'];
const CALMQ = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const SLOPE = {   /* Reb Nosson's lines per slope (1.0's reviewed lines, only what the game does) */
  c1: ['The road to Pinewood Hollow is buried in snow.', 'Mark the safe line, pole by pole. The sleds will follow you.'],
  c2: ['Into the pines! Listen to every sound.', 'Five clean gates in a row and you tuck for speed.'],
  c3: ['Up on the ridge, the wind blows hard.', 'Listen to every sound. Each right gate plants a pole.'],
  c4: ['The trail goes around a frozen lake.', 'Look at every letter. The ice is slippery!'],   /* 1G 2026-12-18: the e-at-the-end line showed on every chapter-4 level (oo, ou, ...), a rule most of them do not teach */
  c5: ['The glacier is long and fast.', 'Five in a row and you tuck for speed.'],
  c6: ['The snow fence holds back the drifts.', 'Ski the right gate. The sleds follow your line.'],
  c7: ['Bumps! Up and down, up and down.', 'Read each word all the way to the end.'],
  c8: ['It is getting dark. The lanterns are lit.', 'The gates light up as you come near.'],
  c9: ['A boy in Pinewood Hollow is sick. The doctor must come over the high pass.', 'Mark him a safe line down the icefall.'],
  c10: ['The high traverse is narrow.', 'Steady now. Read each word all the way through.'],
  c11: ['Careful under the cornice. Some letters say two sounds.', 'The snow holds on the right gate.'],
  c12: ['The long descent, all the way home.', 'How many clean gates in a row can you ski?']
};
const GEAR = [   /* things he keeps: earned by winning a slope's race run, and they change the game */
  { id: 'lanterns', ch: 'c2', name: 'Patrol lanterns', what: 'Lanterns light your trail on every slope.' },
  { id: 'wax', ch: 'c4', name: 'Racing wax', what: 'You tuck after 4 clean gates, not 5.' },
  { id: 'gold', ch: 'c6', name: 'Gold poles', what: 'Your poles shine gold.' },
  { id: 'horn', ch: 'c9', name: 'Patrol horn', what: 'Ten in a row sounds the horn.' },
  { id: 'cup', ch: 'c12', name: 'The season’s cup', what: 'The whole mountain is marked.' }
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
       Named here so v2/build.js copies them: /sounds/game-sfx-carve.mp3 /sounds/game-sfx-crystal.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-bell-3.mp3
       /sounds/sfx-bell-4.mp3 /sounds/game-sfx-horn.mp3 /sounds/game-sfx-glide.mp3 /sounds/game-jingle-start.mp3 /sounds/game-jingle-chapter.mp3
       /sounds/game-jingle-summit.mp3 /sounds/game-sfx-soft-miss.mp3 /sounds/game-sfx-page.mp3 /sounds/game-music-kingdom.mp3 /sounds/game-music-play.mp3
       /sounds/game-music-boss.mp3. The wind under the skis stays made in code (a quiet noise, not a tone) until a recorded snowy loop comes. */
    carve() { K.sound('game-sfx-carve', 0.55); },
    pole() { K.sound('game-sfx-crystal', 0.5); },
    whump() { K.sound('sfx-bump-1', 0.7); },
    bells() { K.sound('sfx-bell-3', 0.5); setTimeout(() => K.sound('sfx-bell-4', 0.45), 260); },
    horn() { K.sound('game-sfx-horn', 0.5); },
    air() { K.sound('game-sfx-glide', 0.5); },
    music(n) { K.music.play(n); },
    level(streak) { K.music.level(streak); }
  };
})();

/* ---------- the page ---------- */
const $ = s => document.querySelector(s);
const ui = $('#ui');
let W = null, R = null;   /* the world, and the run now */
S.mount({ grower: { label: 'Trail', slots: RUN }, key: 'snowline' });

function guide(lines, cls) {
  return '<div class="sl-guide ' + (cls || '') + '"><img src="/pics/snow-nosson.webp" alt="Reb Nosson, the patrol chief"><div class="sl-bubble">' + lines.map(l => '<p>' + esc(l) + '</p>').join('') + '</div></div>';
}
function go(label, id) { return '<button class="st-go" id="' + (id || 'go') + '">' + esc(label) + '</button>'; }

/* ---------- 1. the opening ---------- */
function title() {
  W.setMood('c1'); W.ride(false); W.tuck(false); SFX.wind(false); SFX.music('game-music-kingdom');
  const first = !P.seen;
  /* SNOW-STORY-1 (3G2): a first title shows only the name and Start; the three painted scenes tell the story */
  ui.innerHTML = '<div class="sl-title"><h1>Snowline</h1>' + (first ? '' : '<p class="sl-sub">Mark the safe line down the mountain.</p>' +
    guide(['Welcome back, skier!', 'The sleds are waiting for your line.'])) +
    '<img class="sl-sled" src="/pics/snow-sled.webp" alt="the supply sled">' + go(first ? 'Start' : 'To the mountain') + '</div>';
  if (!first) SP('Welcome back, skier! The sleds are waiting for your line.');
  $('#go').onclick = () => { P.seen = true; save(); first ? story(() => start(nextLevel().id)) : map(); };
}
/* GDIR change 2 (reviews/snowline-great.md): the story SHOWN in three painted scenes (GKIT.opening), not read off a card */
const NOSSON = { pic: '/pics/snow-nosson.webp', alt: 'Reb Nosson, the patrol chief', side: 'left', h: 58 };
const SLED = { pic: '/pics/snow-sled.webp', alt: 'the supply sled and its horses', side: 'right', h: 34 };
const SKIER = { pic: '/pics/snow-skier-back.webp', alt: 'you, the skier', side: 'right', h: 46 };
function story(then) {
  if (!window.GKIT || !GKIT.opening) return then();
  SP(''); ui.innerHTML = '';
  GKIT.opening({ title: 'Snowline',
    scenes: [
      { bg: '/pics/snow-village-dusk.webp', alt: 'Pinewood Hollow at dusk, deep in snow', line: 'Pinewood Hollow is snowed in, a week before Chanukah.' },
      { bg: '/pics/snow-pano-dusk.webp', alt: 'the mountains at dusk, the road buried in snow', line: 'The supply sleds cannot find the road down the mountain.', who: [SLED], ground: 10 },
      { bg: '/pics/snow-village-dusk.webp', alt: 'the slope above the village', line: 'Reb Nosson says: ski the right gates. The sleds will follow!', who: [NOSSON, SKIER], focus: { x: 40, y: 78, zoom: 1.5 }, ground: 4 }],
    onDone: then });
}
/* the end of a marked slope or a won race SHOWN (GKIT.payoff): the village, Reb Nosson and the sled cheer; then the run card */
/* J4 review 1 (story): every marked slope brings the hollow something of its own, a step toward Chanukah; the last one is the finale */
const STORY = {
  c1: ['The first sled is in: oil for the menorahs!', 'Wicks and oil reach every house.', 'Matches and candles reach the hollow.', 'First Tracks is marked. The road has begun!'],
  c2: ['Potatoes reach the hollow. Latkes soon!', 'Firewood reaches the hollow. Homes are warm.', 'Blankets reach the hollow.', 'Pine Run is marked. Halfway down the woods!'],
  c3: ['Flour reaches the bakery.', 'Jam reaches the bakery. Doughnuts soon!', 'Milk reaches the hollow.', 'The Ridge is marked. The sleds climb on!'],
  c4: ['Seforim reach the cheder.', 'New chalk reaches the cheder.', 'Dreidels reach the children.', 'Frozen Lake is marked. Safe across the ice!'],
  c5: ['Medicine reaches the doctor.', 'Warm coats reach the hollow.', 'Boots reach every family.', 'The Glacier is marked. The worst is past!'],
  c6: ['The shovel crews ride your line.', 'The path to shul is clear!', 'The mail sled gets through.', 'Avalanche Fence is marked. The road is open!'],
  c7: ['Gelt reaches the hollow.', 'Shiny new menorahs reach the hollow.', 'Guests ride down for Chanukah.', 'Moguls is marked. One slope left!'],
  c8: ['The last sleds start down.', 'Lanterns line the road home.', 'Every sled is nearly in.', 'Every slope is marked!'] };
const SCENE = { c6: ['/pics/snow-shovel-cleared-path.webp', 'A cleared path between snowbanks'] };
function storyLine(r) { const c = chOf(r.ch), k = c ? Math.max(0, c.levels.indexOf(r.lv)) : 0, L = STORY[r.ch] || STORY.c8; return k === c.levels.length - 1 ? L[3] : L[Math.min(2, k)]; }
function payoff(stars, line, then, scene) {
  if (!window.GKIT || !GKIT.payoff) return then();
  const sc = scene || ['/pics/snow-village-dusk.webp', 'Pinewood Hollow, its windows lit'];
  GKIT.payoff({ bg: sc[0], alt: sc[1], who: [NOSSON, SLED], line: line, stars: stars, go: 'Next', jingle: 'game-jingle-summit', onDone: then });
}

/* ---------- 2. the mountain (the trail map) ---------- */
function map() {
  W.ride(false); W.tuck(false); SFX.wind(false); SP(''); SFX.music('game-music-kingdom');
  const nx = nextLevel(), cur = chOf(nx.ch);
  const done = B.levels.filter(l => P.lv[l.id] && P.lv[l.id].pass).length;
  W.setMood(cur.id);
  /* the trail zig-zags down the mountain: 12 slopes, the village at the bottom */
  const gap = B.chapters.length > 1 ? Math.min(260, 814 / (B.chapters.length - 1)) : 0, pts = B.chapters.map((c, i) => ({ x: i % 2 ? 640 : 200, y: 70 + i * gap }));   /* the slopes spread down the whole mountain, however many are built */
  let path = 'M ' + pts[0].x + ' ' + pts[0].y; for (let i = 1; i < pts.length; i++) path += ' Q ' + (pts[i - 1].x + pts[i].x) / 2 + ' ' + (pts[i - 1].y + 37) + ' ' + pts[i].x + ' ' + pts[i].y;
  let svg = '<svg class="sl-map" viewBox="0 0 840 980" role="img" aria-label="The mountain trail">' +
    '<defs><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#dfe9f6"/><stop offset="1" stop-color="#b9cbe2"/></linearGradient></defs>' +
    '<path d="M0 980 L0 300 L120 160 L230 40 L330 120 L420 10 L540 110 L640 50 L760 170 L840 120 L840 980 Z" fill="url(#mt)"/>' +   /* shows only while the painting loads */
    '<image href="/pics/snow-map-mountain.webp" x="0" y="0" width="840" height="980" preserveAspectRatio="xMidYMid slice"/>' +   /* RULES 17: the painted mountain (order SNOW3, item 1) */
    '<path d="' + path + '" fill="none" stroke="#8aa2c4" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 16"/>';
  B.chapters.forEach((c, i) => {
    const p = pts[i], lv = c.levels, n = lv.filter(id => P.lv[id] && P.lv[id].pass).length, open = i === 0 || n > 0 || passedIn(B.chapters[i - 1].id) || c.id === cur.id;
    const raced = P.races[c.id], here = c.id === cur.id;
    const room = i % 2 ? 840 - p.x - 50 : p.x - 50, L = i > 0 && c.name.length * 16 < room ? !(i % 2) : !!(i % 2);   /* label on the outer side, away from the trail, when it fits */
    svg += '<g class="sl-stop' + (here ? ' here' : '') + (open ? '' : ' shut') + '" data-ch="' + c.id + '" tabindex="0" role="button" aria-label="' + esc(c.name) + '">' +
      '<circle cx="' + p.x + '" cy="' + p.y + '" r="58" class="hit" fill="transparent" stroke="none"/>' + '<circle cx="' + p.x + '" cy="' + p.y + '" r="30" fill="' + (raced ? '#f2b630' : n ? '#2a62d6' : '#ffffff') + '" stroke="' + (here ? '#e0452b' : '#5b6f8f') + '" stroke-width="' + (here ? 7 : 4) + '"/>' +
      '<text x="' + p.x + '" y="' + (p.y + 10) + '" text-anchor="middle" font-size="28" font-weight="800" fill="' + (raced || n ? '#fff' : '#2b3550') + '">' + (i + 1) + '</text>' +
      '<text class="sl-lab" x="' + (p.x + (L ? -46 : 46)) + '" y="' + (p.y - 4) + '" text-anchor="' + (L ? 'end' : 'start') + '" font-size="26" font-weight="800" fill="#1f2a44">' + esc(c.name) + '</text>' +
      '<text class="sl-lab" x="' + (p.x + (L ? -46 : 46)) + '" y="' + (p.y + 24) + '" text-anchor="' + (L ? 'end' : 'start') + '" font-size="19" fill="#41506e">' + n + ' of ' + lv.length + ' marked' + (raced ? ' · race won' : '') + '</text></g>';
  });
  const vill = Math.min(24, done);
  /* the village lights up as he marks the mountain: a warm glow over the painted windows, one more for every 3 levels (light only, RULES 17) */
  const WIN = [[92, 900], [152, 893], [300, 910], [342, 905], [480, 900], [545, 905], [688, 896], [742, 898]];
  svg += '<defs><radialGradient id="vg"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset=".45" stop-color="#ffc94a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs>';
  WIN.forEach((w, i) => { if (i < Math.ceil(vill / 3)) svg += '<circle class="sl-vglow" cx="' + w[0] + '" cy="' + w[1] + '" r="30" fill="url(#vg)"/>'; });
  svg += '<text class="sl-lab" x="428" y="970" text-anchor="middle" font-size="22" font-weight="800" fill="#1f2a44">Pinewood Hollow</text></svg>';
  const gear = GEAR.filter(g => chOf(g.ch)).map(g => '<li class="' + (has(g.id) ? 'on' : '') + '"><b>' + esc(g.name) + '</b><span>' + (has(g.id) ? esc(g.what) : 'Win the race on slope ' + chOf(g.ch).id.slice(1)) + '</span></li>').join('');
  const race = passedIn(cur.id) && !P.races[cur.id];
  ui.innerHTML = '<div class="sl-mappage"><div class="sl-mapcol">' + svg + '</div><div class="sl-side">' +
    guide([SLOPE[cur.id][0]]) +
    '<div class="sl-next"><small>' + (B.mountain !== 2 ? 'Level ' + B.mountain + ' mountain · ' : '') + 'Slope ' + cur.id.slice(1) + ': ' + esc(cur.name) + '</small><b>' + esc(race ? 'Race run' : nx.name) + '</b><span>' + P.poles + ' poles planted on the mountain</span></div>' +
    go(race ? 'Race run!' : 'Ski it') +
    '<h3>Your patrol gear</h3><ul class="sl-gear">' + gear + '</ul></div></div>';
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
  /* THE COMEBACK (WS7, TEACH-PRACTICE-DEEPEN F5): a unit he marked 2 weeks ago, and again 4 weeks ago, comes back first among the review gates
     (2 gates each, at most 3 units a run); each window is done once it has come back (marked in finish) */
  const due = comeback(lv).slice(0, 3);
  const prev = B.levels.slice(0, L.n);   /* every earlier skill of the family comes back (launch prompt: level N = skill N mixed with every earlier skill); his misses weigh most */
  const nRev = Math.max(due.length * 2, prev.length ? Math.min(REVIEW + 2, REVIEW - 1 + Math.floor(L.n / 4)) : 0);   /* old skills come back more as he climbs: 3 to 6 of 20; more when units are due back */
  /* WS7 review 3 MUST 3: when the lesson is a spelling choice (ance/ence, ou/ow: the level has spell gates), at least 8 of his own gates ask it */
  const own = RUN - nRev, spl = ord.filter(i => L.items[i][0] === 'spell');
  if (spl.length >= 4) { const nS = Math.min(spl.length, Math.max(8, Math.ceil(own / 2))), rest = ord.filter(i => L.items[i][0] !== 'spell'); ord.length = 0; shuffle(spl.slice(0, nS).concat(rest.slice(0, own - nS))).forEach(i => ord.push(i)); }
  for (let k = 0; k < own; k++) q.push({ lv: lv, i: ord[k % ord.length] });
  /* review: weakest first (his misses), spread over the run */
  for (let k = 0; k < nRev; k++) {
    const w = prev.map(l => ({ l, w: 1 + (P.miss[l.id] || 0) * 3 + (l.n > L.n - 6 ? 2 : 0) })), tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, pick = w.length ? w[0].l : null;
    for (const x of w) { r -= x.w; if (r <= 0) { pick = x.l; break; } }
    if (k < due.length * 2) pick = B.level(due[Math.floor(k / 2)].id); if (!pick) break;
    q.splice(Math.min(q.length, 2 + k * 3), 0, { lv: pick.id, i: Math.floor(Math.random() * pick.items.length), review: true, back: k < due.length * 2 ? due[Math.floor(k / 2)].win : 0 });
  }
  return q.slice(0, RUN);
}
const DAY = 864e5;
function comeback(lv) {   /* the units due back now: marked 14+ days ago (window 14) or 28+ days ago (window 28), that window not yet done */
  const now = Date.now(); return B.levels.filter(l => l.id !== lv && P.lv[l.id] && P.lv[l.id].pass && P.lv[l.id].at).map(l => { const x = P.lv[l.id], d = (now - x.at) / DAY, b = x.back || {};
    return { id: l.id, win: d >= 28 && !b[28] ? 28 : d >= 14 && !b[14] ? 14 : 0, d }; }).filter(x => x.win).sort((a, b) => b.d - a.d); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function start(id, race) {
  const lv = race ? null : B.level(id), ch = race ? id : lv.ch;
  R = { lv: race ? null : id, ch, race: !!race, q: pickRun(id, race), k: 0, right: 0, asked: 0, again: [], streak: 0, best: 0, answers: [], tuck: false, pace: [], t0: performance.now() };
  P.plays = (P.plays || 0) + 1; save();
  S.mount({ grower: { label: race ? 'Race trail' : 'Trail', slots: race ? RACE : RUN }, key: 'snowline' });
  W.setMood(ch); W.lanterns(has('lanterns')); W.gold(has('gold')); W.speed(race ? 15.5 : 13); W.ride(true); W.tuck(false); SFX.wind(true, 0.04); SFX.music(race ? 'game-music-boss' : 'game-music-play'); SFX.level(0); K.sound('game-jingle-start', 0.5);
  ui.innerHTML = '<div class="sl-run"><div id="hud"></div><div class="sl-card" id="card"></div><div class="sl-why" id="why" hidden></div><div class="sl-hint" id="hint" hidden></div></div>';
  hud();
  const again = !race && P.seenCh && P.seenCh[ch]; P.seenCh = P.seenCh || {}; P.seenCh[ch] = 1;   /* J4 review 1: on a replay, one short line, not the 3-line intro */
  const lines = race ? ['Race run! Every sound of this slope, fast.', 'Get ' + RACE_PASS + ' of ' + RACE + ' right to win the race.'] : again ? [CHALLENGE[ch] ? 'Slope challenge: ' + CHALLENGE[ch][0] : SLOPE[ch][0]] : SLOPE[ch].concat(CHALLENGE[ch] ? ['Slope challenge: ' + CHALLENGE[ch][0]] : []);
  if (PRE && !race) return preStart(ch, again);   /* K1-SNOW: the pre-reader opening (his tap first, a line never cut, Watch me) */
  card('<div class="sl-intro">' + guide(lines, 'small') + '</div>');
  SP(lines.join(' '));
  const run = R; setTimeout(() => { if (R === run) next(); }, race ? 3800 : again ? 2600 : 4800);
}
function hud() { $('#hud').innerHTML = S.hud() + '<div class="sl-tag" id="tag"></div>'; S.wire(); home(); }
/* J4 review 3 MUST 6: the hollow comes nearer as he skis: the village at the end of the trail grows and lights up with every gate */
function home() { const g = document.querySelector('#hud .st-grow'); if (!g || !R) return; const f = Math.max(0, Math.min(1, R.k / Math.max(1, R.q.length)));
  const im = document.createElement('img'); im.className = 'sl-home'; im.src = '/pics/snow-village-dusk.webp'; im.alt = 'Pinewood Hollow, ' + Math.round(f * 100) + '% of the way';
  im.style.width = im.style.height = Math.round(innerWidth < 600 ? 32 + 8 * f : 26 + 14 * f) + 'px'; im.style.opacity = (0.8 + 0.2 * f).toFixed(2);   /* review 5 MUST 4: was 22 px and dim, a dot on a phone */ im.style.filter = 'brightness(' + (0.7 + 0.5 * f).toFixed(2) + ')'; g.appendChild(im); }
function card(html) { const c = $('#card'); if (c) { c.innerHTML = html; c.style.visibility = ''; } }

let cur = null, armed = false, seq = 0;
/* G-SNOW: the stretch of slope before this gate: which section he is in (it changes every SEC_GATES gates), told once when it starts */
function course(again) {
  if (!R || again || R.k <= 1 || (R.twist && !R.twist.done && R.twist.kind === 'rush')) return;
  const g = R.k - 1, si = Math.floor(g / SEC_GATES) % SECTIONS.length, sec = SECTIONS[si], first = g % SEC_GATES === 0 || R.sec == null;
  if (first && R.sec !== si) { R.sec = si; R.secs = (R.secs || 0) + 1; if (R.base == null) R.base = W.want(); W.speed(R.base * (sec.speed || 1));
    R.secNew = performance.now(); TELL(sec.say); P.tips = P.tips || {}; if (!P.tips[sec.id]) { P.tips[sec.id] = 1; tip(sec.tip); } }
  /* REV-G-SNOW SHOULD 2 (pace, 2026-12-22): stretches are 30% shorter, and after a quick right gate (a zoom) the next gate comes with no
     stretch unless a new section starts: he who knows it moves on fast */
  if (first || !W.zooming()) { const g0 = sec.seg(R.k); g0.len = Math.max(Math.round((g0.len || 46) * 0.7), g0.moguls ? 26 + 10 * (g0.moguls - 1) : 0);   /* bump rows keep 10 m between them: one jump each */ W.segment(g0); }
  tag(); setTimeout(tag, 2600);
  if (sec.drop && !first && !CALMQ && !R.plop && !R.race) { const run = R; setTimeout(() => { if (R !== run || R.plop || !W.poof()) return; R.plop = 1;
    const line = PLOP[(P.plops = (P.plops || 0) + 1) % PLOP.length]; trickPop('Plop!'); TELL(line); SFX.whump(); }, 1100); }   /* once a run, on a bend between gates */
}
function tip(t) { const h = $('#hint'); if (!h) return; if (innerWidth < 600 || (window.matchMedia && matchMedia('(pointer: coarse)').matches)) t = t.replace('Space, or tap the middle', 'tap the middle'); h.hidden = false; h.classList.add('sn-tip'); h.textContent = t; const run = R; setTimeout(() => { if (h && R === run && h.textContent === t) h.hidden = true; }, 4500); }
function mogul(clear) { if (!R) return; if (clear) { R.clean = (R.clean || 0) + 1; trickPop('Clean jump!'); SFX.air(); } else { R.bounced = (R.bounced || 0) + 1; SFX.whump(); } }
function wide() { if (!R) return; R.wide = (R.wide || 0) + 1; SFX.whump(); if (R.wide === 1 || R.wide % 4 === 0) tip('Steer into the turn: tap the side it bends to.'); }
/* MEASURE (MONDAY section 2): his pace per gate, the quiet gaps, replays. Kept on the device only; nothing is shown to him */
function input() { if (!R) return; const t = performance.now(); if (R.lastIn && t - R.lastIn > 8000) R.idle = (R.idle || 0) + Math.round((t - R.lastIn) / 1000); R.lastIn = t; }
function next() {
  if (!R || !$('#why')) return;
  $('#why').hidden = true; W.pause(false);   /* the card that paused the slope (How to do it) is gone: never leave him frozen with no button (G6 found it) */
  lastMiss = null;   /* SNOW-GDIR-1 review: How to do it at the next gate explains that gate, never the one he missed before */
  { const nw = W.clock(); if (R.pt && R.pt.ok != null) (R.pt.ok ? (R.tc = R.tc || []) : (R.tm = R.tm || [])).push(nw - R.pt.w); R.pt = { w: nw, ok: null }; }   /* J4: his own time per gate (world clock), to pace the sled */
  let it = null, again = false, more = false;
  const due = R.again.findIndex(a => a.at <= R.k);
  if (due >= 0 && R.asked >= 1 && !(cur && R.again[due].it.lv === cur.lv && R.again[due].it.i === cur.i && R.k < R.q.length)) { const a = R.again.splice(due, 1)[0]; it = a.it; again = !a.more; more = !!a.more; }   /* never the gate he just had, twice in a row */
  else if (R.k < R.q.length) { const x = R.q[R.k]; it = B.item(x.lv, x.i); it.review = x.review; it.back = x.back || 0; R.k++; }
  else if (R.again.length) { const a = R.again.shift(); it = a.it; again = !a.more; more = !!a.more; }   /* review 5 SMALL 7: a NEW gate with the same rule is a real gate: it counts and pays */
  else return afterBanner(finish);   /* the end card waits until a banner ('20 in a row! +$1.00') has gone, so it never covers the summary (review 3) */
  if (!again && !R.race && !R.stretch && R.q.length >= STRETCH * 2 && R.k === R.q.length - STRETCH + 1) stretchStart();
  if (!again && R.twist && R.twist.left-- <= 0) twistEnd();
  if (!again && !R.race && !R.twist && R.q.length >= 15 && R.k === 9) twistStart();   /* the 5th gate from the end */
  course(again || more);
  it.again = again; it.more = more; cur = it; armed = false; seq++; S.item(); if (again) { S.paid = true; }   /* a gate that comes back does not pay twice */
  const p = preP(HP.prompt(it), it), lvName = (B.level(it.lv) || {}).name || '';
  card('<div class="sl-q"><img class="sl-face" src="/pics/snow-nosson.webp" alt=""><div class="sl-qt"><small>' + esc(again ? 'Again: ' + p.tag : more ? 'One more like it' : it.back ? 'From ' + (it.back / 7) + ' weeks ago' : it.review ? (('Review: ' + lvName).length > 24 ? 'Review: ' + p.tag : 'Review: ' + lvName) : p.tag) + '</small><h2>' + p.html + '</h2></div>' +
    '<button class="sl-hear" id="hear" aria-label="Hear it again"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#5a3d0a"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#5a3d0a" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button><button class="sl-how" id="how">How to do it</button></div>');
  $('#hear').onclick = () => SP(p.say);
  $('#how').onclick = () => howTo(it);
  SP(p.say);
  const rise = () => { if (cur !== it) return; if (W.moundAhead() || W.segActive() || document.querySelector('.st-banner')) return setTimeout(rise, 120); const hn = $('#hint'); if (hn && /ahead!/.test(hn.textContent)) hn.hidden = true; W.spawnGates(it.gates); };   /* J4 review 2: the steer hint is gone before the gates arm */   /* never while a snow mound is still ahead, nor under a banner (review 3: Big air, Final stretch sat over live gate words) */
  setTimeout(rise, R && R.twist && !R.twist.done && R.twist.kind === 'rush' ? 150 : 700);   /* the voice leads, then the gates rise; he may choose once he can read them (onNear) */
}
function hint() {
  if (PRE) return preHow();
  const h = $('#hint'); if (!h) return; h.hidden = false;
  h.classList.toggle('sl-free', !!(W && W.free)); h.innerHTML = TOUCH() ? 'Hold a side to steer. Tap <b>Go!</b>' : 'Steer to your gate: hold \u2190 or \u2192. Then push on: Space.';
  setTimeout(() => { if (h) h.hidden = true; }, 5000);
}
let lastMiss = null;
function howTo(it, after) {   /* after: what Got it does next (from the miss card: ski on) */
  W.pause(true);
  const w = $('#why'); w.hidden = false; w.className = 'sl-why';
  const lm = lastMiss && document.querySelector('#skion') ? lastMiss : null; if (lm) it = lm.it;   /* opened over the miss card: the gate he just missed, its sounds and the rule first */
  const h = lm ? HP.howTo(it) : HP.howTo(it, B.judge(it.lv, it.i, '').right);   /* before he skis: no answer in it (review 4) */
  w.innerHTML = '<h3>How to do it</h3>' + (lm ? HP.why(lm.it, lm.it.right) + '<p class="sl-rem"><b>Remember:</b> ' + esc(lm.rem) + '</p>' : '') + '<ol>' + h.steps.filter(s => !lm || (lm.rem.indexOf(s.replace(/\.$/, '')) < 0 && !(lm.it.kind === 'read' && / has /.test(s) && / (has|is) /.test(lm.rem))))   /* review 13: his miss line once (Remember), not again as a step */.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' + (lm && lm.it.kind === 'fit' && HP.safe(lm.it.right, lm.it.lv) ? '<p class="sl-ex">' + esc(lm.it.right) + ': ' + esc(HP.sounds(lm.it.right).join(' · ')) + '.</p>' : '') + (h.example && !lm ? '<p class="sl-ex">' + esc(h.example) + '</p>' : '') + go('Got it', 'gotit');
  SP(hum(h.steps.join(' '))); $('#gotit').onclick = () => { w.hidden = true; W.pause(false); if (after) after(); };
}
let ob = null;   /* WS7: the obstacle just placed (a painted rock or a snow mound) */
function choose(lane) {
  if (!armed || !cur || !W.gatesUp()) return;
  const words = W.stats().gates, it = cur, chosen = words[lane]; if (chosen == null) return;
  const v = B.judge(it.lv, it.i, chosen);          /* THE JUDGE decides, never the screen */
  const rightLane = words.indexOf(v.right);
  armed = false; P.lv.__taught = 1; const h = $('#hint'); if (h) h.hidden = true;
  const fast = v.ok && !it.again && !it.pre && !!it.t0 && (it.goAt || performance.now()) - it.t0 < FAST_MS;   /* free: he knew it when he pushed on */   /* he knew it: zoom and a trick (no money for speed: the server pays only for right) */
  W.commit(lane, v.ok, rightLane, fast); SFX.carve();
  /* a snow mound behind the gate (not in the first gates, not after a miss): steering around it is the move; a bump costs speed, never money */
  if (it.pre) { /* K1-SNOW: a shown or together gate: no ramp, no mound */ }
  else if (v.ok && !it.again && (R.streak + 1) % 3 === 0) W.ramp();   /* every 3rd clean gate in a row earns a jump ramp behind the gate (review 2: a jump that needs a right gate first) */
  else if (v.ok && R.asked >= 2 && Math.random() < (R.ch === 'c7' ? 0.7 : 0.35) && (ob = W.mound())) moundHint(ob);
  it.ok = v.ok; it.right = v.right; it.chosen = chosen;
}
/* one challenge per slope (seat 1G, excitement): shown when the run starts, cheered when he does it, named on the end card; no money (the server sets money) */
const CHALLENGE = {   /* review 2: each one asks for work (slope 1 is no longer '3 in a row') */
  c1: ['Ski 6 clean gates in a row.', r => r.best >= 6],
  c2: ['Beat the sled in the final stretch.', r => !!r.beatSled],
  c3: ['Plant 17 poles on this run.', r => r.right >= 17],
  c4: ['Take 2 big jumps.', r => (r.jumps || 0) >= 2],
  c5: ['Steer around 2 snow mounds.', r => (r.dodges || 0) >= 2],
  c6: ['No miss in the first 10 gates.', r => r.answers.length >= 10 && r.answers.slice(0, 10).every(x => x)],
  c7: ['Steer around 3 snow mounds.', r => (r.dodges || 0) >= 3],
  c8: ['Ski 8 clean gates in a row in the dark.', r => r.best >= 8],
  c9: ['Plant 18 poles for the doctor.', r => r.right >= 18],
  c10: ['Ski 10 clean gates in a row.', r => r.best >= 10],
  c11: ['Take 4 big jumps.', r => (r.jumps || 0) >= 4],
  c12: ['Beat the sled and plant 18 poles.', r => !!r.beatSled && r.right >= 18]
};
function challenge() {   /* checked after every gate and mound; cheers once */
  const c = R && !R.race && CHALLENGE[R.ch]; if (!c || R.chDone || !c[1](R)) return;
  R.chDone = true; P.chal = P.chal || {}; P.chal[R.ch] = true; save();
  S.banner('<b>Slope challenge done!</b> ' + esc(c[0])); SFX.pole();
}
let moundTold = false;
function moundHint(o) {
  const rock = !!(o && o.rock); if (moundTold === true || moundTold === (rock ? 'rock' : 'snow')) return; moundTold = moundTold ? true : rock ? 'rock' : 'snow';   /* once for snow, once for a rock */
  const h = $('#hint'); if (!h) return; h.hidden = false; h.innerHTML = (rock ? 'A rock ahead!' : 'Snow ahead!') + ' Tap left or right to steer around it.';
  setTimeout(() => { if (h) h.hidden = true; }, 4500);
}
function jumped(on) {
  if (!R || !on) return;
  R.jumps = (R.jumps || 0) + 1; SFX.air(); setTimeout(() => SFX.pole(), 700);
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
  TELL('Final stretch! Beat the sled to the hollow.'); S.banner(innerWidth < 600 ? '<b>Final stretch!</b> ' + STRETCH + ' right gates.' : '<b>Final stretch!</b> Beat the sled to the hollow: ' + STRETCH + ' right gates.'); SFX.bells(); SFX.music('game-music-boss');   /* a short line on a phone (review 3); the driving loop for the race */
  const el = document.createElement('div'); el.className = 'sl-race'; el.id = 'race';
  el.innerHTML = '<div class="sl-rtrack"><img class="sl-rsled" src="/pics/snow-sled.webp" alt="the supply sled"><img class="sl-rme" src="/pics/snow-skier-back.webp" alt="you"><span class="sl-rlab">Final stretch</span><span class="sl-rflag" aria-label="the hollow"></span></div>';
  const hud = $('#hud'); if (hud) hud.after(el);
  const run = R; (function tick(now) { if (R !== run || !R.stretch || R.stretch.done) return; const st = R.stretch, wt = W.clock(), dt = (wt - st.last) * 1000; st.last = wt;
    st.t += dt;   /* world time (re-review: on a slow screen the skier slows, so the sled must too; it stops while paused) */ const sl = $('.sl-rsled'), me = $('.sl-rme');
    st.tg += dt; const c = med(st.cs) || st.C, fr = Math.min(0.95, st.tg / c), sp = st.faced + fr, mine = Math.min(1, (st.got + fr + st.hs) / (STRETCH + st.hs)), its = Math.min(1, sp / st.need);
    W.sled(mine - its);   /* the sled in the world, beside him (GDIR change 4) */
    if (sl) sl.style.left = its * 88 + '%'; if (me) me.style.left = mine * 88 + '%'; const lab = $('.sl-rlab'); if (lab) lab.style.opacity = Math.max(its, mine) > 0.55 ? 0 : 1;   /* the label fades as they near the flag, so it never lies across the lanes (2L) */
    if (!st.warned && its > mine + 0.08) { st.warned = 1; if ($('#why').hidden) S.banner('The sled is pulling ahead!', true);   /* never over How to do it */ TELL('The sled is pulling ahead!'); SFX.bells(); }   /* only when it is truly ahead of him */
    if (sp >= st.need) return stretchEnd(false); requestAnimationFrame(tick); })(performance.now());
}
function stretchEnd(win) {
  const st = R && R.stretch; if (!st || st.done) return; st.done = true; R.beatSled = win;
  if (R.q.length > R.k) R.q.length = R.k; R.again = [];   /* review 6 SMALL: the race is the end of the run: only the gate in front of him is left */
  W.sled(win ? 0.6 : -0.9); const run = R; setTimeout(() => { if (R === run || !R) W.sled(null); }, 2600);   /* he wins: the sled drops back; it wins: it shoots past him; then it is gone */
  TELL(win ? 'You beat the sled!' : 'The sled got there first.'); S.banner(win ? (innerWidth < 600 ? '<b>You beat the sled!</b>' : '<b>You beat the sled!</b> The hollow sees your line first.') : (innerWidth < 600 ? 'The sled got there first.' : 'The sled got there first. Next run!')); if (win) { SFX.bells(); SFX.pole(); }
  challenge();
}
function bumped(hit) {
  if (!R) return;
  if (hit) { R.bumps = (R.bumps || 0) + 1; SFX.whump(); } else { R.dodges = (R.dodges || 0) + 1; SFX.carve(); }
  challenge();
}
function passed(ok) {
  const it = cur; if (!it) return;
  if (it.pre) return prePassed(it, ok);   /* K1-SNOW: Watch me and Together are never counted, paid or sent */
  if (R) R.missRow = ok ? 0 : it.again || it.more ? R.missRow || 0 : (R.missRow || 0) + 1;
  if (R && R.pt && R.pt.ok == null) R.pt.ok = !!ok;
  if (it.back && P.lv[it.lv]) { P.lv[it.lv].back = P.lv[it.lv].back || {}; P.lv[it.lv].back[it.back] = 1; }   /* WS7 comeback: this window is done (a miss also weighs the unit more: P.miss) */
  if (ok) {
    if (!it.again && !it.more) { R.right++; R.answers.push(1); } R.asked += it.again || it.more ? 0 : 1;   /* review 13: 'One more like it' pays and counts in the race, but the score stays out of the run's 20 */
    if (!it.again && R.twist && !R.twist.done && R.twist.kind === 'crystal') { R.twist.got++; R.crystals = (R.crystals || 0) + 1; }
    else if (!it.again && R.twist && !R.twist.done) R.tpts = (R.tpts || 0) + 1;   /* review 9 MUST 2: on a whiteout or rush slope, each right twist gate is a head-start point too */
    if (!it.again) chaseStep(true);
    if (!it.again) { R.streak++; R.best = Math.max(R.best, R.streak); } P.poles++;
    if (R.stretch && !R.stretch.done) { const st = R.stretch; st.cs.push(st.tg); st.faced++; st.tg = 0; }   /* a gate skied: a step for the sled too; his clean time sets its creep */
    if (R.stretch && !R.stretch.done && ++R.stretch.got >= STRETCH) stretchEnd(R.stretch.faced <= STRETCH + 1 + R.stretch.spare);   /* review 7: at most one miss wins; with two the sled is first, however fast his last gate */   /* J4 review 2: every right gate is a step; a miss costs time, not the race */   /* a gate that comes back is not counted in a row (the chip does not count it either: review 2) */
    SFX.pole(); S.right(spot(), { what: WHAT[it.kind] });   /* CHIZUK: the praise names what he did (never the answer itself) */ setTimeout(hud, 460); SFX.level(R.streak);
    if (!it.again && (R.streak === 3 || R.streak === 6 || (R.streak >= 10 && R.streak % 5 === 0))) W.cheer(R.streak >= 6);   /* G-SNOW: fireworks for a run of clean gates, bigger from 6 */
    const need = has('wax') ? 4 : 5;
    if (R.streak === need) { W.tuck(true); SFX.wind(true, 0.09); S.banner('<b>Tuck!</b> ' + need + ' clean in a row', true); if (has('lanterns')) SFX.bells(); }
    if (R.streak === 10 && has('horn')) SFX.horn();
    challenge(); const run = R; tag(); setTimeout(() => { if (R === run) next(); }, W.zooming() || (R.twist && !R.twist.done && R.twist.kind === 'rush') ? 280 : 650);
  } else {
    if (!it.again && !it.more) { R.answers.push(0); } if (!it.again) P.miss[it.lv] = (P.miss[it.lv] || 0) + 1; R.asked += it.again || it.more ? 0 : 1;
    if (!it.again) chaseStep(false);
    R.streak = 0; W.tuck(false); SFX.wind(true, 0.04); SFX.whump(); S.wrong(spot()); setTimeout(hud, 160); SFX.level(0); if (R.stretch && !R.stretch.done) { R.stretch.faced++; R.stretch.tg = 0; SFX.bells(); }   /* the sled's bells close in after a miss in the final stretch */
    if (!it.again) {   /* at most two more tries: the same gate soon, then a new gate with the same rule */
      const L = B.level(it.lv), inRun = new Set(R.q.filter(x => x.lv === it.lv).map(x => x.i).concat(R.again.filter(a => a.it.lv === it.lv).map(a => a.it.i))),   /* review 6: nor one already waiting to come back */ all = L.items.map((x, i) => i).filter(i => i !== it.i), fresh = all.filter(i => !inRun.has(i) && !(R.preUsed || []).includes(i))   /* REV-K1-SNOW MUST-1: never a gate he was shown or helped on */, others = fresh.length ? fresh : all, j =   /* J4 review 1: never a gate still waiting in this run (WS1#37 came twice in a row) */ others.length ? others[Math.floor(Math.random() * others.length)] : it.i;
      R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i) }, { at: R.k + 7, it: B.item(it.lv, j), more: true });
    }
    const qc = $('#card'); if (qc) qc.style.visibility = 'hidden';   /* J4 review 1: the question card never peeks out under the miss card */
    const h = HP.howTo(it), w = $('#why'); w.hidden = false; w.className = 'sl-why miss' + (R.stretch && !R.stretch.done ? ' race' : '');   /* review 10: in the race the miss card sits under the race strip */
    const rem = HP.remember(it, it.right);   /* his gate crossed out beside the right one (review 2), the sounds, the real rule */
    /* THE SEND-BACK (WS7, F4): the same mistake twice in a run stops the slope and teaches it again (never a show: quiet, no tumble replay) */
    const mk = HP.mistake(it, it.right); R.mist = R.mist || {}; if (!/^(fit|rhyme)$/.test(it.kind)) R.mist[mk] = (R.mist[mk] || 0) + 1;   /* review 5 MUST 3: a meaning or rhyme slip is not 'the same mistake' (two picks on one sentence can be two different mistakes) */
    if (PRE && !R.race && (R.missRow >= 2 || (R.mist[mk] >= 2 && R.mist[mk] % 2 === 0))) { lastMiss = null; R.missRow = 0; preReteach(it); tag(); save(); return; }   /* K1-SNOW: two misses: Watch me again, then Together, then a new gate */
    if (R.mist[mk] >= 2 && R.mist[mk] % 2 === 0) {   /* review 6 SMALL 2: every second repeat */ lastMiss = null; const qc0 = $('#card'); if (qc0) qc0.style.visibility = 'hidden'; teachAgain(it, rem, mk); tag(); save(); return; }
    w.innerHTML = '<div class="sl-whyrow">' + guide([], 'tiny') + '<div><h3>' + HP.missSay(it, it.right).replace(/^./, c => c.toUpperCase()) + '</h3>'   /* a fit card says its sentence once, under the gates (re-review) */ +
      '<div class="sl-pair"><span class="sl-mine"><small>You skied</small><s>' + esc(it.chosen) + '</s></span><span class="sl-good"><small>The right gate</small><b>' + esc(it.right) + '</b></span></div></div></div>' + '<div class="sl-missgo"><button class="sl-how" id="mhow">How to do it</button>' + go('Ski on', 'skion') + '</div>';
    lastMiss = { it, rem };   /* GDIR 1: the sounds and the rule wait behind How to do it; the card is one line and the two gates */
    SP(HP.missSay(it, it.right));
    const run = R; let gone = false; const on = () => { if (gone || R !== run) return; gone = true; next(); };
    $('#skion').onclick = on; const auto = setTimeout(on, 3500);   /* J4 review 3 SMALL 20: a miss is short; Ski on is there sooner */
    $('#mhow').onclick = () => { clearTimeout(auto); howTo(it, on); };   /* on the card itself, so a phone can reach it (the question's button is under the card); he reads at his pace, Got it skis on */
    tag();
  }
  save();
}
/* ZOOM AND TRICKS (HoS 2026-12-18): a right gate within FAST_MS of the gates coming up zooms him through and earns a trick; its name pops by him */
const FAST_MS = 3500;
/* THE SEND-BACK card (WS7, TEACH-PRACTICE-DEEPEN F4; the pattern of sky-bridges and harbour): the gate he skied beside the right one, the
   rule in the lesson's words, the steps, the lesson's example. Keep skiing goes on; from a lesson, Back to the lesson asks the lesson to teach
   it again (half.js {half:'reteach'}); only for a mistake on the lesson's own level. */
/* the right word, big, with the letters that differ from his pick marked (the same start and end are plain): stamp over stump: st[a]mp */
function markDiff(r, c, line) { r = String(r); c = String(c || ''); let i = 0, j = 0; const lr = r.toLowerCase(), lc = c.toLowerCase();
  /* review 5 MUST 1: when the line says 'X has P, not Q', light P itself (the part, whole) */
  const pm = / has ([a-z]+), not /.exec(String(line || '')), af = /^After ([a-z]+), /i.exec(String(line || '')), pk = !pm ? -1 : af ? (lr.indexOf(af[1] + pm[1]) >= 0 ? lr.indexOf(af[1] + pm[1]) + af[1].length : -1) : lr.lastIndexOf(pm[1]);   /* review 6 SMALL 1: 'After s, it has o' lights the o after s */
  if (pk >= 0) return '<p class="sl-diff">' + esc(r.slice(0, pk)) + '<mark>' + esc(r.slice(pk, pk + pm[1].length)) + '</mark>' + esc(r.slice(pk + pm[1].length)) + '</p>';
  while (i < lr.length && i < lc.length && lr[i] === lc[i]) i++; while (j < lr.length - i && j < lc.length - i && lr[lr.length - 1 - j] === lc[lc.length - 1 - j]) j++;
  const mid = r.slice(i, r.length - j); return '<p class="sl-diff">' + esc(r.slice(0, i)) + (mid ? '<mark>' + esc(mid) + '</mark>' : '') + esc(r.slice(r.length - j)) + '</p>'; }
function teachAgain(it, rem, mk) {
  W.pause(true);
  const skill = (B.level(it.lv) || {}).skill || '';
  const own = FROM && R && it.lv === R.lv && !/^(rhyme|fit)$/.test(it.kind) && (it.kind === 'spell' || !B.level(it.lv).items.some(d => d[0] === 'spell'));   /* review 3 SMALL: in a spelling-choice level only a spelling slip goes back to that teaching */   /* WS7 review 2 SMALL: a rhyme or meaning slip is not what the lesson teaches */
  const h = HP.howTo(it), w = $('#why');   /* review WS7-1 MUST 3: no general example (it taught something else); the right word with the part he missed marked */
  const r1 = HP.rule(it), steps = h.steps.filter(x => rem.indexOf(x.replace(/\.$/, '')) < 0 && !(it.kind === 'spell' && !/, not /.test(rem) && x.indexOf(r1) >= 0));   /* WS7 review 2: a doubled-letter slip is not about the lesson's choice */
  const rule0 = r1, rule = (it.kind === 'spell' && !/, not /.test(rem)) || /:(word|sound) /.test(mk) || /\?$/.test(rule0) || rem.indexOf(rule0) >= 0 || steps.some(x => x.indexOf(rule0) >= 0) ? '' : rule0;   /* the unit's rule in the lesson's words (not a question, not said already) */
  w.hidden = false; w.className = 'sl-why miss teach' + (R.stretch && !R.stretch.done ? ' race' : '');
  w.innerHTML = '<h3>The same mistake again. Let\u2019s look at how.</h3>' +
    '<div class="sl-pair"><span class="sl-mine"><small>You skied</small><s>' + esc(it.chosen) + '</s></span><span class="sl-good"><small>The right gate</small><b>' + esc(it.right) + '</b></span></div>' +
    (/^(read|spell|non)$/.test(it.kind) ? markDiff(it.right, it.chosen, rem) : HP.why(it, it.right)) + '<p class="sl-rem"><b>Remember:</b> ' + esc(rem) + '</p>' + (rule ? '<p class="sl-rule"><b>The lesson\u2019s rule:</b> ' + esc(rule) + '</p>' : '') + '<ol>' + steps.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' +
    '<div class="sl-missgo">' + (own ? '<button class="sl-how" id="relearn">Learn it again</button>' : '') + go('Keep skiing', 'gotit') + '</div>';
  SP('The same mistake again. Let\u2019s look at how. ' + rem + ' ' + (rule ? rule + ' ' : '') + steps.join(' '));
  const run = R; $('#gotit').onclick = () => { if (R !== run) return; w.hidden = true; W.pause(false); next(); };
  /* the lesson teaches that mistake (games/half.js, seat F-LOOP: {half:'reteach'} -> the lesson's PV.reteachFor -> {half:'resume'}); the game waits
     where he was and goes on after. It never ends the lesson (review WS7-1 MUST 1). With no teaching there ({half:'resume', none:true}, or no answer),
     this card is the teaching: the button goes and Keep skiing stays. */
  if (own) $('#relearn').onclick = () => { const b = $('#relearn'); if (b) b.disabled = true; let heard = false;
    const on = (e) => { if (e.source !== window.parent || !e.data || typeof e.data !== 'object') return; const m = e.data;
      if (m.half === 'reteach-ok') { heard = true; SP(''); return; }
      if (m.half === 'resume') { removeEventListener('message', on); if (m.none) { const x = $('#relearn'); if (x) x.remove(); return; } if (R !== run) return; w.hidden = true; W.pause(false); next(); } };
    addEventListener('message', on);
    try { window.parent.postMessage({ half: 'reteach', mistake: mk, skill, line: HP.missSay(it, it.right) }, location.origin); } catch (e) {}
    setTimeout(() => { if (!heard) { removeEventListener('message', on); const x = $('#relearn'); if (x) x.remove(); } }, 1500); };
}
/* THE MID-RUN TWIST (J4 review 1: 'the same screen 20+ times'): at gate 9 of a run, 3 gates that play differently, by slope.
   crystal: the boards turn to ice; each right one first try is a crystal he keeps (no money). whiteout: the boards come out of the snow late.
   rush: downhill rush, the gates come quickly one after another. Never in a race or the final stretch. */
const TWISTS = { crystal: 'Crystal gates! Each one right is a head-start point.', whiteout: 'Whiteout! Gates come late. Each one right is a head-start point.', rush: 'Downhill rush! Three fast gates. Each one right is a point.' };
function twistKind(ch) { const n = parseInt(String(ch).slice(1), 10) || 1; return ['crystal', 'whiteout', 'rush'][(n - 1) % 3]; }
/* J4 review 3 MUST 8 (an earlier peak): at the twist the supply sled shows up a little ahead of him; each first-try right gate pulls him
   level, a miss lets it pull away. 2 of the 3 right: he caught it, a head start in the final stretch. No money. */
function chaseStep(ok) { const t = R && R.twist; if (!t || t.done || t.chase == null) return; t.ok += ok ? 1 : 0; t.chase = Math.max(-0.9, Math.min(0.3, t.chase + (ok ? 0.25 : -0.3))); W.sled(t.chase); }
function twistStart() { const k = twistKind(R.ch); R.twist = { kind: k, left: 2, got: 0, ok: 0, chase: -0.35 };
  const run = R; setTimeout(() => { if (R === run && R.twist && !R.twist.done) { W.sled(R.twist.chase); TELL('The supply sled is ahead! Catch it.'); S.banner(innerWidth < 600 ? '<b>The sled!</b> Catch it: 2 of 3 right.' : '<b>The supply sled is ahead!</b> Catch it: 2 of these 3 right.'); SFX.bells(); } }, 1800); S.banner('<b>' + TWISTS[k].split('!')[0] + '!</b>' + TWISTS[k].slice(TWISTS[k].indexOf('!') + 1));
  if (k === 'crystal') W.crystal(true); if (k === 'whiteout') { W.whiteout(true); SFX.wind(true, 0.12); } if (k === 'rush') { SFX.bells(); R.twist.sp = W.want(); W.speed(R.twist.sp * 1.5); W.tuck(true); SFX.wind(true, 0.1); } }   /* J4 review 2: a rush he feels: half again as fast, tucked, wind up */
function twistEnd(quiet) { const t = R.twist; if (!t || t.done) return; t.done = true;
  if (t.chase != null) { R.caught = t.ok >= 2; W.sled(R.caught ? 0.4 : -0.9); const run = R; setTimeout(() => { if (R === run && !R.stretch) W.sled(null); }, 2200);
    if (!quiet) setTimeout(() => { if (R === run) { TELL(R.caught ? 'You caught the sled!' : 'The sled got away.'); S.banner(innerWidth < 600 ? (R.caught ? '<b>Caught it!</b> A head start.' : '<b>It got away.</b>') : R.caught ? '<b>You caught the sled!</b> A head start at the end.' : '<b>The sled got away.</b> Catch it at the end!'); }   /* review 4: queued, never dropped (not spoken: the next gate's word is being said) */ }, 900); } W.crystal(false); W.whiteout(false); if (t.sp) { W.speed(t.sp); if (R.streak < 5) W.tuck(false); SFX.wind(true, 0.04); }
  if (t.kind === 'crystal' && t.got) { P.crystals = (P.crystals || 0) + t.got; save(); if (!quiet) { TELL(t.got + (t.got === 1 ? ' crystal!' : ' crystals!')); S.banner('<b>' + t.got + (t.got === 1 ? ' crystal' : ' crystals') + '!</b> A head start on the sled.'); } }
  else if (t.kind !== 'crystal' && !quiet) S.banner('<b>Through it!</b>', true); }
function trickPop(name) { const d = document.createElement('div'); d.className = 'sl-trick'; d.textContent = name; document.body.appendChild(d); SFX.carve(); setTimeout(() => d.remove(), 1100); }
function spot() { const d = document.createElement('div'), sp = W.screenOf(Math.max(0, W.stats().chosen)) || { x: innerWidth / 2, y: innerHeight / 2 }; d.style.cssText = 'position:fixed;width:2px;height:2px;left:' + sp.x + 'px;top:' + sp.y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); return d; }
function tag() { const t = $('#tag'); if (!t || !R) return; const sn = R.sec != null ? SECTIONS[R.sec].name : '', fresh = !!(R.secNew && performance.now() - R.secNew < 2500); t.classList.toggle('sn-new', fresh);
  if (fresh) { t.textContent = sn + '!'; return; }   /* the new section flashes in gold under the HUD, never a banner over the slope */
  t.textContent = R.race ? R.right + ' of ' + R.answers.length + ' right (win: ' + RACE_PASS + ' of ' + RACE + ')' : (R.streak >= 3 ? R.streak + ' clean in a row' + (sn ? ' · ' + sn : '') : sn); }

/* ---------- 4. the end of a run ---------- */
function afterBanner(fn) { setTimeout(function wait() { if (document.querySelector('.st-banner')) return setTimeout(wait, 150); fn(); }, 450); }   /* a streak banner comes 400 ms after the pay */
function finish() {
  if (R && R.twist && !R.twist.done) { twistEnd(true); }
  const r = R; R = null; cur = null; W.sled(null); W.ride(false); W.tuck(false); SFX.wind(false); K.music.stop();
  const n = r.race ? RACE : Math.min(RUN, Math.max(1, r.asked)), ok = r.right, need = r.race ? RACE_PASS : Math.ceil(PASS * n / RUN),   /* review 13: of the gates he really skied (a race ends the run early) */ wasAll = B.levels.every(l => P.lv[l.id] && P.lv[l.id].pass);
  let html, say, win = false;
  if (r.race) {
    win = ok >= RACE_PASS; if (win) P.races[r.ch] = true;
    const g = GEAR.find(x => x.ch === r.ch);
    html = '<h2>' + (win ? 'You won the race!' : 'So close!') + '</h2>' + S.finish(win ? 3 : ok >= 7 ? 2 : 1) +
      '<p class="sl-res">' + ok + ' of ' + n + ' right' + (win ? '. The sleds are on their way up ' + esc(chOf(r.ch).name) + '!' : '. You need ' + RACE_PASS + '. Try the race again.') + '</p>' +
      (win && g ? '<div class="sl-newgear"><small>New patrol gear</small><b>' + esc(g.name) + '</b><span>' + esc(g.what) + '</span></div>' : '');
    say = win ? 'You won the race! The sleds are on their way.' + (g ? ' New gear: ' + g.name + '.' : '') : 'So close! Try the race again.';
  } else {
    const L = B.level(r.lv), stars = ok >= n - 1 ? 3 : ok >= need ? 2 : 1, pass = ok >= need, old = P.lv[r.lv] || {};
    P.lv[r.lv] = { pass: old.pass || pass, best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, stars), at: old.at || (pass ? Date.now() : 0), back: old.back || {} };   /* WS7 comeback: the day he first marked it */
    if (pass && P.miss[r.lv]) P.miss[r.lv] = Math.max(0, P.miss[r.lv] - 2);
    win = pass;
    S.filled = Math.min(S.filled, ok);   /* review 15 SMALL 4: the trail count matches 'ok of n gates right' (extra 'one more' gates paid but are not trail) */
    html = '<h2>' + (pass ? 'Slope marked!' : r.stretch && !r.beatSled ? 'The sled won this time.' : 'Good run!') + '</h2>'   /* review 16 SMALL 5 */ + S.finish(stars) +
      '<p class="sl-res">' + ok + ' of ' + n + ' gates right on the first try' + (r.best >= 5 ? ' · best: ' + r.best + ' in a row' : '') + '.</p>' +
      '<p class="sl-res2">' + (pass ? 'You marked this slope. The sleds can follow your line.' : 'Get ' + need + ' of ' + n + ' to mark it. Ski it again!') + '</p>' +
      (r.twist && r.twist.kind === 'crystal' ? '<p class="sl-chal' + (r.twist.got ? ' done' : '') + '">Crystal gates: ' + r.twist.got + ' of 3' + (r.twist.got ? ', a head start on the sled' : '') + '.</p><br>' : '') +
      (r.stretch && !(r.beatSled && r.chDone && CHALLENGE[r.ch] && /sled/i.test(CHALLENGE[r.ch][0])) ? '<p class="sl-chal' + (r.beatSled ? ' done' : '') + '">' + (r.beatSled ? 'You beat the sled in the final stretch.' : 'The sled won the final stretch. Next run!') + '</p><br>' : '') +
      (CHALLENGE[r.ch] && !(r.stretch && !r.beatSled && !r.chDone && /sled/i.test(CHALLENGE[r.ch][0])) ? '<p class="sl-chal' + (r.chDone ? ' done' : '') + '">' + (r.chDone ? '✓ Slope challenge done: ' : 'Slope challenge, next time: ') + esc(CHALLENGE[r.ch][0]) + '</p>' : '');
    say = pass ? 'Slope marked! The sleds can follow your line.' : 'Good run! Get ' + need + ' right to mark it. Ski it again!';
  }
  save();
  const card = () => endCard(r, html, say, win);
  if (win) { ui.innerHTML = ''; const fin = !r.race && !wasAll && B.levels.every(l => P.lv[l.id] && P.lv[l.id].pass);   /* the finale: the whole mountain marked */
    payoff(r.race ? 3 : (P.lv[r.lv] || {}).stars || 2, fin ? 'Every sled is in! Tonight the hollow lights the menorahs.' : r.race ? 'You won the race! The sleds are on their way.' : r.stretch && !r.beatSled ? 'Slope marked! The sled got there first. Beat it next time.' : storyLine(r), card,   /* review 9: a lost race does not deliver the cargo */
      fin ? ['/pics/read-flu-zeidy-chanukah-table.webp', 'A family at the Chanukah table, the menorah lit in the window'] : r.race ? null : SCENE[r.ch]); }
  else { K.sound('game-sfx-soft-miss', 0.6); card(); }
}
function endCard(r, html, say, win) {
  if (FROM && !r.race) {   /* opened by a lesson (games/half.js): the gold button takes him back to the lesson's Done and stars */
    ui.innerHTML = '<div class="sl-end"><div class="sl-endcard">' + html + (win ? '<div class="sl-sledrun"><img src="/pics/snow-sled.webp" alt="the supply sled climbing your line"></div>' : '') +
      '<div class="sl-endbtns">' + go('Back to the lesson') + '<button class="sl-plain" id="again">' + (win ? 'Ski on' : 'Ski it again') + '</button></div></div></div>';
    if (!win) SP(say);   /* a win already said its line in the payoff */
    $('#go').onclick = backToLesson;
    $('#again').onclick = () => win ? start((nextLevel() || B.level(r.lv)).id) : start(r.lv);
    return;
  }
  ui.innerHTML = '<div class="sl-end"><div class="sl-endcard">' + html + (win ? '<div class="sl-sledrun"><img src="/pics/snow-sled.webp" alt="the supply sled climbing your line"></div>' : '') +
    '<div class="sl-endbtns">' + go(win ? 'Next' : 'Ski it again') + '<button class="sl-plain" id="tomap">The mountain</button></div></div></div>';
  if (!win) SP(say);   /* a win already said its line in the payoff */
  $('#go').onclick = () => { if (!win) return r.race ? start(r.ch, true) : start(r.lv); const c = chOf((nextLevel() || {}).ch); return passedIn(c.id) && !P.races[c.id] ? map() : start(nextLevel().id); };
  $('#tomap').onclick = map;
}

/* THE HANDOFF (games/half.js): ?skill=<code>&from=lesson opens his rung's level; the end card's gold button is "Back to the lesson" */
const FROM = new URLSearchParams(location.search).get('from') === 'lesson';
function backToLesson() { try { SP(''); if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {} window.parent.postMessage('half-done', location.origin); }

/* ---------- K1-SNOW: THE PRE-READER SLOPE (K1-GAME-OVERHAUL.md lane 4; audit docs/v2-all/k1-audition/SNOWLINE.md) ----------
   Meir 2026-12-25: "a child learning ABC cannot be assumed to read any instructions. First grade may be functioning at kindergarten level."
   On the Level 1 mountain (the first-grade Word Study book), or any mountain with ?pre=1 (?pre=0 turns it off), nothing has to be read:
   - the run waits for his first tap (a browser says nothing before one), then ONE short line, said to its end before the first word;
   - WATCH ME (his first run on this device, and after two misses): the skier steers to the gate that says the word and skis through, a
     hand on that board, the voice says what it did. Not scored, not paid, not sent;
   - TOGETHER: one new gate, the hand on the right board; a wrong gate costs nothing, the voice says what that gate said and the same
     word comes again (two wrong: Watch me on it, then a new Together gate). Not scored, not paid, not sent;
   - then his own gates, scored and sent exactly as for every boy;
   - how to play is spoken (with the arrow keys or a hand shown), never text alone; the word is said again every 12 s with how to play;
   - ONE STEP: once he has steered while the gates wait (an arrow held, a side held, a board tapped) and lets go, his line stays on one
     gate for 0.7 s and he skis through it by himself. Go! and Space still work. Idle never moves him (no steering, no answer);
   - a gap in a spoken sentence is a hum ("mmm"), never the word "blank"; on a rhyme or "which word fits" gate the ear also says the
     three gate words (there the skill is the sound or the meaning). A read, find or sort gate never says its words: reading them is the skill. */
const PREQ = new URLSearchParams(location.search).get('pre');
const PRE = PREQ === '1' || (PREQ !== '0' && (B.mountain || 2) <= 1);
const HEARBTN = '<button class="sl-hear" id="hear" aria-label="Hear it again"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#5a3d0a"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#5a3d0a" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button>';
function hum(t) { return PRE ? String(t || '').replace(/\bblank\b/gi, 'mmm') : t; }
function preP(p, it) {
  if (!PRE || !p) return p; const q = Object.assign({}, p); q.say = hum(q.say);
  if (it && /^(rhyme|fit)$/.test(it.kind) && it.gates && it.gates.length > 1) { const g = it.gates.map(String); q.say += ' ' + g.slice(0, -1).join(', ') + ', or ' + g[g.length - 1] + '?'; }
  return q; }
let handOn = null, handRaf = 0;
function preHand(target) {   /* a hand over a gate's board (a number) or a button (an element); null takes it away */
  handOn = target; let h = $('#slhand');
  if (target == null) { if (h) h.remove(); if (handRaf) cancelAnimationFrame(handRaf); handRaf = 0; return; }
  if (!h) { h = document.createElement('div'); h.id = 'slhand'; h.className = 'sl-hand tap'; h.setAttribute('aria-hidden', 'true'); document.body.appendChild(h); }
  const tick = () => { const hh = $('#slhand'); if (!hh || handOn == null) { handRaf = 0; return; }
    let at = null; if (typeof handOn === 'number') { const s = W.screenOf(handOn); if (s) at = { x: s.x, y: s.y + 30 }; }
    else if (handOn.getBoundingClientRect && handOn.isConnected) { const r = handOn.getBoundingClientRect(); at = { x: r.left + r.width / 2, y: r.top + r.height * 0.6 }; }
    if (at) { hh.style.left = Math.round(at.x) + 'px'; hh.style.top = Math.round(at.y) + 'px'; hh.hidden = false; } else hh.hidden = true;
    handRaf = requestAnimationFrame(tick); };
  if (!handRaf) handRaf = requestAnimationFrame(tick);
}
function preHowLine() { return TOUCH() ? 'Tap a gate, or hold a side to steer. Let go, and you ski through it.' : 'Hold an arrow to steer to a gate. Let go, and you ski through it.'; }
function preHow(it) {   /* how to play, said (and the arrows shown), with the word first when a gate waits */
  SP((it ? preP(HP.prompt(it), it).say + ' ' : '') + preHowLine());
  const h = $('#hint'); if (!h) return; h.hidden = false; h.classList.add('sl-free', 'sl-prekeys');
  h.innerHTML = TOUCH() ? '<span aria-hidden="true">\u{1F446}</span>' : '<kbd>\u2190</kbd> <kbd>\u2192</kbd>';
  h.setAttribute('aria-label', preHowLine()); const run = R; setTimeout(() => { if (h && R === run) { h.hidden = true; h.classList.remove('sl-prekeys'); } }, 5000);
}
function preStart(ch, again) {   /* the opening: his tap first, then one line said to its end */
  const run = R, first = !(P.pre && P.pre.seen);
  const go1 = () => { if (R !== run) return; preHand(null);
    const line = (again ? '' : SLOPE[ch][0] + ' ') + 'Listen for the word. Ski through its gate.';
    card('<div class="sl-intro">' + guide([line], 'small') + '</div>');
    S.speakThen(line, () => { if (R !== run) return; first ? preTeach(null, () => next()) : next(); }, { min: 1200 }); };
  const act = navigator.userActivation;
  if (S.preTapped || (act && act.hasBeenActive)) return go1();
  card('<div class="sl-intro sl-pretap">' + guide([], 'small') + '<button class="st-go sl-prego" id="prego" aria-label="Start">' +
    '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg> Start</button></div>');
  const b = $('#prego'); preHand(b); try { b.focus(); } catch (e) {}
  b.onclick = () => { S.preTapped = 1; go1(); };
}
function preItem(lv, not) {   /* a new gate of this level for Watch me / Together: a read gate if the level has them, never one this run still asks */
  const L = B.level(lv); if (!L) return null;
  const inRun = new Set((R.q || []).filter(x => x.lv === lv).map(x => x.i).concat((R.again || []).filter(a => a.it.lv === lv).map(a => a.it.i)));
  const all = L.items.map((d, i) => i), reads = all.filter(i => L.items[i][0] === 'read'), pool = reads.length ? reads : all;
  let c = pool.filter(i => !inRun.has(i) && i !== not && !(R.preUsed || []).includes(i)); if (!c.length) c = pool.filter(i => i !== not); if (!c.length) c = pool;
  const j = c[Math.floor(Math.random() * c.length)]; (R.preUsed = R.preUsed || []).push(j);
  /* REV-K1-SNOW MUST-1: a gate shown or done together is never one of his own scored gates later (a coached answer is not mastery):
     if it still waits in his run, that place gets another gate of the level he has not been shown, and it is not asked again */
  const left = () => new Set(R.q.slice(R.k).filter(x => x.lv === lv).map(x => x.i));
  for (let qi = R.k; qi < R.q.length; qi++) if (R.q[qi].lv === lv && R.q[qi].i === j) {
    const l = left(), alt = all.filter(i => i !== j && !l.has(i) && !R.preUsed.includes(i));
    if (alt.length) R.q[qi] = Object.assign({}, R.q[qi], { i: alt[Math.floor(Math.random() * alt.length)] }); else { R.q.splice(qi, 1); qi--; } }
  R.again = (R.again || []).filter(a => !(a.it.lv === lv && a.it.i === j));
  return B.item(lv, j);
}
function preTeach(it0, then) {   /* Watch me, then Together, then his own */
  const lv = (it0 && it0.lv) || R.lv, w = it0 || preItem(lv);
  preGate(w, 'watch', () => { P.pre = P.pre || {}; P.pre.seen = 1; P.pre.watch = (P.pre.watch || 0) + 1; save();
    preGate(preItem(lv, w && w.i), 'together', then); });
}
function preGate(it, mode, done) {
  if (!R || !it) { if (done) done(); return; }
  const w = $('#why'); if (w) w.hidden = true; W.pause(false); preHand(null);
  it.pre = mode; it.preDone = done; it.preRight = B.judge(it.lv, it.i, '').right; it.tries = it.tries || 0;
  cur = it; armed = false; seq++;
  const p = preP(HP.prompt(it), it), run = R;
  card('<div class="sl-q sl-preq"><span class="sl-premode">' + (mode === 'watch' ? '\u{1F440} Watch me' : '\u{1F91D} Together') + '</span><div class="sl-qt"><h2>' + p.html + '</h2></div>' + HEARBTN + '</div>');
  $('#hear').onclick = () => SP(p.say);
  S.speakThen((mode === 'watch' ? 'Watch me. ' : it.tries ? '' : 'Now you, with my help. ') + p.say, () => {}, {});
  const rise = () => { if (cur !== it || R !== run) return; if (W.moundAhead() || W.segActive() || document.querySelector('.st-banner')) return setTimeout(rise, 120); W.spawnGates(it.gates); };
  setTimeout(rise, 700);
}
function preNear(it) {   /* the gates can be read: the hand goes on the right board */
  const lane = W.stats().gates.map(String).indexOf(String(it.preRight)); if (lane < 0) return; preHand(lane);
  const run = R, ok = () => cur === it && R === run && it.ok == null;
  if (it.pre === 'watch') {
    S.whenQuiet(() => { if (!ok()) return; W.aim(lane);
      let n = 0; const push1 = () => { if (!ok()) return; if (!W.go() && ++n < 20) setTimeout(push1, 250); }; setTimeout(push1, 1100); }, 400, 6000);
  } else {
    S.whenQuiet(() => { if (ok() && !it.steered) SP(TOUCH() ? 'Tap the gate with the hand.' : 'Hold the arrow toward the hand. Let go, and you ski through it.'); }, 300, 6000);
    const nudge = () => { if (!ok()) return; if (!W.isPaused() && !it.steered) SP(preP(HP.prompt(it), it).say + ' ' + (TOUCH() ? 'Tap the gate with the hand.' : 'Steer to the hand.')); setTimeout(nudge, 12000); }; setTimeout(nudge, 12000);
  }
}
function prePassed(it, ok) {   /* never counted: no S.right / S.wrong, no answer sent, no money */
  preHand(null); const run = R; if (!R) return;
  const right = it.preRight, then = () => { if (R === run && it.preDone) it.preDone(); };
  if (it.pre === 'watch') { SFX.pole(); S.speakThen(/^(read|spell|non)$/.test(it.kind) ? 'I heard ' + right + '. I skied through ' + right + '!' : right + '. I skied through ' + right + '!', then, { min: 1000 }); return; }
  if (ok) { SFX.pole(); trickPop('Together!'); S.speakThen('Yes! ' + right + '. Now you do it.', then, { min: 900 }); return; }
  it.tries++; const n = B.item(it.lv, it.i); n.tries = it.tries;
  S.speakThen('That gate says ' + it.chosen + '. Find ' + right + '.', () => { if (R !== run) return;
    if (it.tries >= 2) preGate(n, 'watch', () => preGate(preItem(it.lv, it.i), 'together', it.preDone)); else preGate(n, 'together', it.preDone); }, { min: 1200 });
}
function preReteach(it) {   /* two misses: say what happened, Watch me on that gate, Together on a new one, then on */
  const qc = $('#card'); if (qc) qc.style.visibility = 'hidden';
  const w = $('#why'); w.hidden = false; w.className = 'sl-why miss';
  w.innerHTML = '<div class="sl-pair"><span class="sl-mine"><small>You skied</small><s>' + esc(it.chosen) + '</s></span><span class="sl-good"><small>The right gate</small><b>' + esc(it.right) + '</b></span></div>';
  const run = R; R.reteach = (R.reteach || 0) + 1;
  S.speakThen(hum(HP.missSay(it, it.right)) + ' Let me show you.', () => { if (R !== run) return; w.hidden = true; preTeach(B.item(it.lv, it.i), () => next()); }, { min: 1500 });
}
let preStill = { lane: -1, t: 0 };
let preWord = { it: null, lane: -1, t: 0, said: -1 };
function preWordAt() {   /* REV-K1-SNOW SHOULD-1: on a rhyme or meaning gate (its 3 words were said), the word of the board his line reaches is said,
     so a boy who cannot read the boards can still find "hat". Never on a read or spell gate (that would say the answer); only after he steers. */
  if (!PRE || !cur || cur.pre === 'watch' || !armed || !cur.steered || !/^(rhyme|fit)$/.test(cur.kind) || !W.gatesUp()) { if (!cur || preWord.it !== cur) preWord = { it: cur, lane: -1, t: 0, said: -1 }; else preWord.lane = -1; return; }
  if (preWord.it !== cur) preWord = { it: cur, lane: -1, t: 0, said: -1 };
  const l = W.lineLane(), t = performance.now(); if (l !== preWord.lane) { preWord.lane = l; preWord.t = t; return; }
  if (l < 0 || l === preWord.said || t - preWord.t < 250) return;
  const g = W.stats().gates; if (g[l] == null) return; preWord.said = l; S.speak(hum(String(g[l])));
}
function preAuto() {   /* one step: he steered, let go, and his line stays on one gate: he skis through it */
  if (!PRE || !cur || cur.pre === 'watch' || !cur.steered || held.size || sides.size || !readyToGo()) { preStill.lane = -1; return; }
  const l = W.lineLane(), t = performance.now(); if (l !== preStill.lane) { preStill = { lane: l, t }; return; }
  if (t - preStill.t >= 700) { preStill.lane = -1; push(); }
}

/* ---------- input (G-SNOW GAME LOOP FIRST, 2026-12-22): HE SKIS IT ----------
   Hold Left / Right (or A / D, or hold a side of the slope) to steer, between gates and across the gate line. Tap a gate's board, or
   press 1-3, to steer his line to that gate. Space / Up / W, or Go!, pushes on through the gates; a boy still reading glides to a stop
   before them (no clock). The gate his skis cross is his answer (W.onCross), never a tap. A pole clipped is a wobble, never the answer. */
const TOUCH = () => innerWidth < 600 || !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
const HK = { ArrowLeft: -1, a: -1, A: -1, ArrowRight: 1, d: 1, D: 1 }, held = new Set(), sides = new Map();
function feed() { if (cur && cur.pre === 'watch') { W.hold(0); return; } let d = 0; held.forEach(k => { d += HK[k]; }); sides.forEach(v => { d += v; }); W.hold(Math.sign(d)); }
function readyToGo() { return !!(R && armed && cur && cur.ok == null && cur.pre !== 'watch' && W.gatesUp() && !W.going() && !W.isPaused() && $('#why') && $('#why').hidden); }
function push() { if (!readyToGo()) return false; input(); if (W.go()) { cur.goAt = performance.now(); const h = $('#hint'); if (h) h.hidden = true; SFX.carve(); return true; } return false; }
function laneFromKey(k) { const n = W.lanes(); if (!n) return -1; if (k === 'ArrowLeft') return 0; if (k === 'ArrowRight') return n - 1; if ((k === 'ArrowUp' || k === 'ArrowDown') && n === 3) return 1; const d = parseInt(k, 10); return d >= 1 && d <= n ? d - 1 : -1; }
let steerAt = 0;
addEventListener('keydown', e => {
  if (W && W.free && R && (e.target.closest && e.target.closest('input,textarea'))) return;
  if (W && W.free && R && HK[e.key]) { e.preventDefault(); input(); if (armed && cur) cur.steered = 1; if (!e.repeat && !W.gatesUp()) W.steer(HK[e.key]); held.add(e.key); feed(); return; }   /* held: he steers, also across the gate line */
  if (W && W.free && R && armed && cur && cur.pre === 'watch' && (/^[1-4]$/.test(e.key) || e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); return; }   /* K1-SNOW: Watch me is shown, not played */
  if (W && W.free && R && armed && /^[1-4]$/.test(e.key)) { const n = +e.key - 1; if (n < W.lanes()) { e.preventDefault(); input(); W.aim(n); push(); } return; }   /* a number: his line to that gate, and on */
  if (W && W.free && R && armed && W.gatesUp() && (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === 'Enter') && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); push(); return; }
  const l = laneFromKey(e.key); input(); if (l >= 0 && armed && !(W && W.free)) { e.preventDefault(); if (!/^Arrow/.test(e.key) || performance.now() - steerAt > 700) choose(l); }   /* an arrow still held from steering a bend never picks a gate by itself */
  else if (!armed && R && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && W.steer(e.key === 'ArrowLeft' ? -1 : 1)) { e.preventDefault(); steerAt = performance.now(); }
  else if (R && (e.key === ' ' || (e.key === 'ArrowUp' && !armed)) && $('#why') && $('#why').hidden && !document.querySelector('.gk-pay, .sl-end')) {   /* jump: Space (any time he rides, never a focused button's click), or Up between gates */
    e.preventDefault(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); W.jump(); } });
addEventListener('keyup', e => { if (HK[e.key] && held.delete(e.key) && W) feed(); });
addEventListener('blur', () => { held.clear(); sides.clear(); if (W) feed(); });
$('#world').addEventListener('pointerdown', e => { if (W && W.free && R) { input();
    if (cur && cur.pre === 'watch') return;   /* K1-SNOW: Watch me is shown, not played */
    if (armed && W.gatesUp()) { const l = W.laneAt(e.clientX), sc = l >= 0 && W.screenOf(l); if (sc && Math.abs(sc.x - e.clientX) < 70 && Math.abs(sc.y - e.clientY) < 60) { W.aim(l); if (cur) cur.steered = 1; return; } }   /* a tap on a board: his line goes there */
    const r = e.currentTarget.getBoundingClientRect(), f = (e.clientX - r.left) / r.width;
    if (!W.gatesUp() && f > 0.35 && f < 0.65) { W.jump(); return; }   /* between gates the middle jumps */
    if (!W.gatesUp()) W.steer(f < 0.5 ? -1 : 1); else if (armed && cur) cur.steered = 1;
    sides.set(e.pointerId, f < 0.5 ? -1 : 1); feed(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} return; }
  input(); if (!armed) { if (R) { const r = e.currentTarget.getBoundingClientRect(), f = (e.clientX - r.left) / r.width;
    if (f > 0.35 && f < 0.65) W.jump(); else W.steer(f < 0.5 ? -1 : 1); } return; }   /* between gates: the middle jumps, the sides steer */
  const l = W.laneAt(e.clientX); if (l >= 0) choose(l); });

['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => $('#world').addEventListener(t, e => { if (sides.delete(e.pointerId) && W) feed(); }));
/* Go!: up while the gates wait and he has not pushed on (a boy at a keyboard has Space) */
function goBtn() { let b = $('#skigo'); if (!b) { b = document.createElement('button'); b.id = 'skigo'; b.className = 'sl-skigo'; b.textContent = 'Go!'; b.setAttribute('aria-label', 'Go! Ski through the gate you are steering to');
    b.addEventListener('pointerdown', e => { e.stopPropagation(); }); b.onclick = () => { push(); b.blur(); }; document.body.appendChild(b); }
  const sh = readyToGo(); if (b.hidden === sh) b.hidden = !sh; }
setInterval(() => { if (W && W.free) { goBtn(); preAuto(); preWordAt(); } }, 150);

/* ---------- start ---------- */
(async function () {
  W = await createWorld($('#world'), { ski: true, free: true, randStart: true, qkey: 'snowline' });   /* free: he steers through the gate he chooses */
  W.onCross((l, clipped) => { if (!armed) return; choose(l); if (clipped && cur && cur.ok != null) { R.clips = (R.clips || 0) + 1; trickPop('Close one!'); SFX.whump(); } });   /* G-SNOW: the bends, bumps and GFX kit of the shared slope */
  W.onPass(ok => passed(ok)); W.onBump(bumped); W.onJump(jumped); W.onMogul(mogul); W.onWide(wide);
  W.onTrick(trickPop);
  W.onNear(() => { if (!cur || cur.ok != null) return; armed = true; cur.t0 = performance.now(); if (cur.pre) return preNear(cur); if (!P.lv.__taught) hint();
    const it = cur, nudge = () => { if (cur !== it || it.ok != null || !R) return; if (!W.isPaused()) { if (PRE) preHow(it); else { SP(HP.prompt(it).say); hint(); } } setTimeout(nudge, 12000); };   /* he waits: the word again, and where to tap */
    setTimeout(nudge, 12000); });
  window.__snow = { W, B, bumped, jumped, state: () => ({ seq, R, cur: cur && { lv: cur.lv, i: cur.i, gates: cur.gates, kind: cur.kind, pre: cur.pre || '' }, armed, P, stage: S.state(), pre: PRE }), choose, start, map, title, preP };
  document.body.classList.add('sl-ready');
  /* the handoff: a 2.0 lesson opens its rung's level by itself (?lv=<level id> or ?skill=<rung id>) */
  const q = new URLSearchParams(location.search), want = B.level(q.get('lv') || '') || B.levels.find(l => l.skill === q.get('skill'));
  if (want) { P.seen = true; save(); start(want.id); } else title();
})();
