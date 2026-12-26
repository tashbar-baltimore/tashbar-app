/* v2/app/games/sky-bridges/game.js: THE SKY BRIDGES 2.0, the game (HoS 2026-12-15: "our best games must be rebuilt in 2.0 now";
   docs/v2-all/PROMPT.md G0-G8).
   Story: the sky villages are cut off. The boy is the bridge builder: Reb Ezra calls the fact, he types the answer, and the beam grows out of
   his cart exactly that many planks long. A run is one road of 20 bridges from his island to the market island, across rock spires, a storm
   that creeps in behind him, crystals he can catch with a fast answer, and THE GREAT GAP at the end: three spans to the market, where a lamp
   lights for every crystal and the villagers cross his road.
   THE SKILL IS THE MOVE: the number he types IS the beam. Short falls, long sticks out red, right lands. Nothing else builds the road.
   PART TWO OF EVERY CORE SKILL (G00): one level per fact family, the Grade 2 and Grade 3 fact rungs in ladder order. A run COMPLEMENTS the
   lesson (How to do it and the "Remember" line are the lesson's steps), REVIEWS (4 of 20 facts from levels he already passed, the most missed
   first), REINFORCES (a miss shows the missing planks or the red extra, the dot picture in the card's colours, the lesson's step; the fact
   comes back 2 facts later and a new fact of the same level 7 later). Money: the lesson stage shows the server's rates as PREVIEW only.
   Right or wrong: only SKYBANK.judge says. */
import { createSky } from './world.js';

const B = window.SKYBANK, H = window.SKYHELP, S = window.STAGE, esc = H.esc;
const KEY = 'sky2', RUN = 20, REVIEW = 4, PASS = 17, FAST = 6, ZOOM = 4.5;   /* FAST: seconds for a crystal; ZOOM: a right first try this quick zooms him over with a trick (no money for speed) */
const CH = { c1: 'The Meadow Valley', c2: 'The River Gorge', c3: 'The Pine Cliffs', c4: 'The High Falls', c5: 'The Eagle Peaks', c6: 'The Summit Road' };
B.chapters.forEach(c => { if (!CH[c.id]) CH[c.id] = c.name; });   /* chapters 7-10 name themselves in bank.js (the map's chapter label was blank there) */
const GEAR = [   /* things he keeps: a chapter finished upgrades his road, and they change the game */
  { id: 'rails', ch: 'c1', name: 'Rope rails', what: 'Every bridge you build gets rope rails.' },
  { id: 'lamps', ch: 'c2', name: 'Bridge lamps', what: 'A lamp lights at the end of every bridge.' },
  { id: 'fast', ch: 'c3', name: 'A faster cart', what: 'Your planks roll out faster.' },
  { id: 'eagle', ch: 'c4', name: 'An eagle friend', what: 'An eagle flies with you over the gaps.' },
  { id: 'gold', ch: 'c5', name: 'Golden beams', what: 'Your beams shine like gold.' },
  /* M4 (GREAT-GAMES 7, 8): the later chapters give gear too; light and effects only (RULES 17) */
  { id: 'stars', ch: 'c6', name: 'A star trail', what: 'Blue stars follow your cart over every bridge.' },
  { id: 'beacon', ch: 'c7', name: 'Beacons', what: 'A beam of light shines up from every bridge you finish.' },
  { id: 'fireworks', ch: 'c8', name: 'Fireworks', what: 'Fireworks fly over the market when you arrive.' },
  { id: 'comet', ch: 'c9', name: 'A shooting star', what: 'Five right in a row sends a shooting star across the sky.' }
];
/* M4 (GREAT-GAMES 1): every chapter moves the story on: who waits across this chapter's gaps, and the payoff when its last road opens.
   Lines of 12 words or fewer; spoken by Reb Ezra at the start of each road of the chapter. */
const CHSTORY = {
  c1: ['The Meadow Valley boys cannot get to cheder.', 'The boys are in cheder!'],
  c2: ['The baker’s flour is stuck across the gorge. No challah for Shabbos!', 'The flour is here. Challah for Shabbos!'],
  c3: ['The woodcutters must get home before Shabbos.', 'The woodcutters are home for Shabbos!'],
  c4: ['The water carriers at the falls need a road to the village.', 'Fresh water reaches every house!'],
  c5: ['A chasan’s family must reach the wedding on the peaks.', 'Mazel tov! The family made it to the wedding!'],
  c6: ['The whole sky is coming to the siyum at the summit.', 'Everyone reached the siyum at the summit!'],
  c7: ['The shepherds on the Far Ridge lost their road home.', 'The shepherds and their sheep are home!'],
  c8: ['The Cloud Citadel’s sefarim must reach the new shul.', 'The sefarim are in the new shul!'],
  c9: ['The esrog seller is stuck on the peaks before Sukkos.', 'Every family has an esrog for Sukkos!'],
  c10: ['The stars are out. The villages meet for Kiddush Levanah.', 'The villages bless the new moon together!'],
  c11: ['The orchard island is the last one cut off.', 'Every island is joined. The sky is one again!']
};
/* rev3 (story): a road that opens but does not end its chapter says how its own chapter's people are closer */
const CHMID = { c1: 'One road closer to the cheder!', c2: 'The flour cart is one road closer!', c3: 'The woodcutters are one road closer to home!',
  c4: 'The water is one road closer to the village!', c5: 'The chasan\u2019s family is one road closer!', c6: 'More people can reach the siyum!',
  c7: 'The sheep are one road closer to home!', c8: 'The sefarim are one road closer to the shul!', c9: 'The esrog seller is one road closer!',
  c10: 'One more village can come out under the stars!', c11: 'The orchard island is one road closer!' };
/* M4 (GREAT-GAMES 7): each later chapter is a new place in the sky: its own light (day, gold, evening, a calm starry night) */
/* SKY-M4 review (GREAT-GAMES 1): the chapter's payoff shows its own people: the painted set GAMES-SKY-7
   (docs/art-orders/GAMES-SKY-7.md, arrived 2026-12-20), one painting per chapter, in the game's own style */
const CHPIC = {
  c1: ['/pics/game-sky-pay-c1.webp', 'Young boys run over the new bridge to their cheder; the bridge builder and Reb Ezra watch'],
  c2: ['/pics/game-sky-pay-c2.webp', 'The baker and the bridge builder roll a cart of flour over the bridge to the bakery'],
  c3: ['/pics/game-sky-pay-c3.webp', 'Woodcutters carry firewood over the bridge to the cottages'],
  c4: ['/pics/game-sky-pay-c4.webp', 'Men carry water buckets from the falls over the bridge to the village well'],
  c5: ['/pics/game-sky-pay-c5.webp', 'The chasan and his family cross the bridge to the chuppah'],
  c6: ['/pics/game-sky-pay-c6.webp', 'Men and boys from every island cross the bridges to the siyum'],
  c7: ['/pics/game-sky-pay-c7.webp', 'Shepherds and a sheepdog lead the sheep over the bridge to their fold'],
  c8: ['/pics/game-sky-pay-c8.webp', 'Men carry sefarim over the bridge from the citadel to the new shul'],
  c9: ['/pics/game-sky-pay-c9.webp', 'The esrog seller brings esrogim and lulavim over the bridge to the village'],
  c10: ['/pics/game-sky-pay-c10.webp', 'Men and boys stand on the lantern bridge under the new moon for Kiddush Levanah'],
  c11: ['/pics/game-sky-pay-c11.webp', 'Every island is joined; the villagers cross and cheer with the bridge builder and Reb Ezra']
};
/* rev5: on a phone each payoff painting shows the part where its people are (% across the painting) */
const PAYX = { c1: 34, c2: 38, c3: 40, c4: 45, c5: 40, c6: 62, c7: 35, c8: 52, c9: 42, c10: 46, c11: 52 };
/* M4 (SKY-M4 rev2, GREAT-GAMES 7): every chapter a new place from bridge 1: its own painted skies (art library), island tops, light and dressing */
const PLACES = {
  c2: { sky: ['day-2', 'gold-1', 'dusk-1', 'night-1'], tint: 0xf2f8ff, settings: ['house', 'grove', 'shul', 'rocks', 'lamps'] },
  c3: { tint: 0xeef6e4, settings: ['grove', 'rocks', 'grove', 'house', 'rocks'] },
  c4: { sky: ['day-2', 'gold-2', 'dusk-2', 'night-1'], tint: 0xe2ecff, settings: ['rocks', 'grove', 'shul', 'rocks', 'lamps'] },
  c5: { sky: ['gold-2', 'gold-1', 'dusk-1', 'night-1'], tint: 0xffe4c0, settings: ['rocks', 'rocks', 'house', 'grove'] },
  c6: { sky: ['day-2', 'day-1', 'gold-2', 'night-2'], top: 'snow', tint: 0xf4f8ff, settings: ['rocks', 'grove', 'rocks', 'shul'] },
  c7: { sky: ['dusk-2', 'dusk-1', 'gold-2', 'night-2'], tint: 0xf0dcf0, settings: ['house', 'lamps', 'grove', 'rocks'] },
  c8: { sky: ['gold-2', 'gold-1', 'dusk-2', 'night-2'], top: 'goldstone', tint: 0xfff0d0, settings: ['shul', 'lamps', 'house', 'shul', 'lamps'] },
  c9: { sky: ['day-2', 'gold-2', 'dusk-2', 'night-2'], top: 'snow', tint: 0xe6eeff, settings: ['rocks', 'grove', 'rocks', 'lamps'] },
  c10: { sky: ['night-2', 'night-2', 'night-1', 'night-2'], tint: 0xc0caff, lit: true, night: true, settings: ['lamps', 'shul', 'lamps', 'house', 'lamps'] },
  c11: { sky: ['dusk-2', 'gold-2', 'gold-1', 'night-2'], tint: 0xffdcb8, settings: ['grove', 'house', 'shul', 'grove', 'lamps'] } };
const MOOD = { c7: 0.5, c8: 0.3, c9: 0.9, c10: 0.7, c11: 0.6 };   /* SKY-M4 review: clearly different (gold, warm, dusk, night, sunrise gold) */
/* SKY-M4 review (GREAT-GAMES 7): a twist every 3 roads of a chapter: 0 the usual road, 1 a road of rock spires, 2 a crystal road; each deals its turns in its own order */
const TWIST = [null, ['A road of rock spires ahead! Land on each one.', 'Rock spires all the way!'], ['A crystal road! A crystal over every gap.', 'Crystals over every gap!']];
const TURNS = [{ who: [4, 16], pick: [7, 18], check: [2, 9] }, { who: [5, 15], pick: [8, 17], check: [2, 10] }, { who: [6, 14], pick: [3, 17], check: [2, 15] }];   /* Check the beam stays at bridge 2 from chapter 2 on: he meets the friend's move early on every road */
/* GAMES 2.0 (Meir 2026-12-24 00:46 ET: "3 differentiated stages, not 3 identical question lists, actual challenge increase"): every road of 20 has
   three stages with their own action. 1 Build it (bridges 1-6): he types every beam (from chapter 2, one Check the beam at bridge 2), crystals only, no stones. 2 Check it (7-13): his friends build too:
   Who's right?, Check the beam, Pick the beam; single stones roll; the storm stretch. 3 The storm road (14-20): he types again, two stones can roll
   at once, then the Great Gap. A stage cleared: fireworks, and a Sky Boost when 4 or more of its first tries were right. */
const STAGES = [{ from: 1, name: 'Build it', say: 'Stage 1: Build it! Type each beam.' },
  { from: 7, name: 'Check it', say: 'Stage 2: Check it! Find the right beam. Stones roll now!' },
  { from: 14, name: 'The storm road', say: 'Stage 3: The storm road! Two stones can roll at once!' }];
function stageOf(n) { return n >= 14 ? 2 : n >= 7 ? 1 : 0; }
const STAGE2 = [['who', 'check', 'pick', 'type', 'who', 'check', 'type'], ['check', 'who', 'type', 'pick', 'check', 'who', 'type'], ['pick', 'check', 'who', 'type', 'who', 'check', 'type']];   /* bridges 7-13 by the road's twist; 'check' is 'pick' in chapter 1 */
function twistOf(id) { const L = B.level(id), ch = B.levels.filter(l => l.ch === L.ch), i = ch.findIndex(l => l.id === L.id); return ch.length > 2 ? i % 3 : 0; }

let P = load();
function load() { try { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, miss: {}, crystals: 0, bridges: 0, seen: false }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
const passed = id => !!(P.lv[id] && P.lv[id].pass);
const chDone = ch => B.levels.filter(l => l.ch === ch).every(l => passed(l.id));
const has = g => { const x = GEAR.find(x => x.id === g); return !!(x && chDone(x.ch)); };
function gear() { const u = {}; GEAR.forEach(g => u[g.id] = has(g.id)); return u; }
function nextLevel() { return B.levels.find(l => !passed(l.id)) || B.levels[B.levels.length - 1]; }

/* sounds: the shared library's recordings, with the count's rising tick made in code */
const SFX = (function () {
  const A = {}; function play(n, vol) { if (S.mute) return; try { const a = A[n] || (A[n] = new Audio('/sounds/' + n + '.mp3')); a.volume = vol || 0.7; a.currentTime = 0; a.play().catch(() => {}); } catch (e) {} }
  return {
    tick(f) { if (!S.mute) S.tone([[420 + 520 * (f || 0), 0.05, 0.07, 'square']]); },
    thunk() { play('game-sfx-stone-2', 0.8); }, fall() { play('game-sfx-soft-miss', 0.7); }, thunder() { play('sfx-thunder-1', 0.5); },
    chime() { play('game-sfx-crystal', 0.6); }, step() { play('game-sfx-step', 0.5); }, boing() { play('sfx-boing-2', 0.6); },
    creak() { if (!S.mute) S.tone([[150, 0.12, 0.09, 'sawtooth'], [118, 0.16, 0.08, 'sawtooth'], [96, 0.2, 0.07, 'sawtooth']]); }, wind() { play('game-sfx-wind', 0.35); },
    start() { play('game-jingle-start', 0.5); }, summit() { play('game-jingle-summit', 0.6); }, page() { play('game-sfx-page', 0.4); }, whoosh() { play('sfx-whoosh-2', 0.45); }, sparkle() { play('game-sfx-sparkle', 0.5); }
  };
})();
/* music: a focused loop for the road, a driving one for the storm run and the Great Gap; quiet under speech, off with the mute button */
const MUSIC = (function () {
  const T = {}, want = { n: null }; let on = null;
  function el(n) { if (!T[n]) { const a = new Audio('/sounds/' + n + '.mp3'); a.loop = true; a.volume = 0; T[n] = a; } return T[n]; }
  function fade(a, v) { clearInterval(a._f); a._f = setInterval(() => { const d = v - a.volume; if (Math.abs(d) < 0.03) { a.volume = v; clearInterval(a._f); if (!v) a.pause(); } else a.volume += Math.sign(d) * 0.03; }, 60); }
  function play(n) { want.n = n; if (S.mute) n = null; if (on === n) return; if (on) fade(T[on], 0); on = n; if (!n) return; const a = el(n); a.play().then(() => fade(a, 0.3)).catch(() => { on = null; }); }
  addEventListener('pointerdown', () => { if (want.n && !on) play(want.n); });
  return { play, check() { play(want.n); }, now() { return want.n; } };
})();
/* the painted friends in "Who's right?": /pics/kabc-dovid-think.webp /pics/kabc-tzvi-think.webp /pics/kabc-ari-think.webp /pics/kabc-eli-think.webp
   /pics/kabc-dovid-happy.webp /pics/kabc-tzvi-happy.webp /pics/kabc-ari-happy.webp /pics/kabc-eli-happy.webp; music: /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3 */
/* recorded file names, so v2/build.js copies them: /sounds/game-sfx-stone-2.mp3 /sounds/game-sfx-soft-miss.mp3 /sounds/sfx-thunder-1.mp3
   /sounds/sfx-whoosh-2.mp3 /sounds/game-sfx-crystal.mp3 /sounds/game-sfx-step.mp3 /sounds/game-sfx-wind.mp3 /sounds/game-jingle-start.mp3 /sounds/game-jingle-summit.mp3
   /sounds/game-sfx-page.mp3 /sounds/game-sfx-sparkle.mp3 /sounds/sfx-boing-2.mp3 */

const $ = s => document.querySelector(s), ui = $('#ui');
let W = null, R = null, cur = null, armed = false, seq = 0, inp = '', askedAt = 0, stormTimer = 0;
S.mount({ grower: { label: 'Bridges', slots: RUN }, key: 'sky' });
function go(label, id, dis) { return '<button class="st-go" id="' + (id || 'go') + '"' + (dis ? ' disabled' : '') + '>' + esc(label) + '</button>'; }
function bubble(lines) { return '<div class="sk-bubble">' + lines.map(l => '<p>' + esc(l) + '</p>').join('') + '</div>'; }

/* ---------- 1. the opening ---------- */
/* the story (GREAT-GAMES 1; order GAMES-SKY-4 items 7-9): three painted pictures, one spoken line each, before his first road.
   The picture drifts in slowly; Next (or 6 s) moves on. A boy who has seen it gets it again from the title (Watch the story). */
const STORY = [['/pics/game-sky-open-1.webp', 'Last night a big storm broke the sky bridges.', 'A storm at dusk snaps the bridges between the floating villages', 50],
  ['/pics/game-sky-open-2.webp', 'The villages are cut off. Our friends are calling us!', 'Villagers on a far island wave across the empty gap', 96],
  ['/pics/game-sky-open-3.webp', 'Take the cart, bridge builder. Your answer is your beam!', 'Reb Ezra points across the gap while the boy grips the plank cart', 12]];   /* the number: where a tall phone screen looks (left %) */
function story(then) {   /* GSHARED (GKIT.opening): the 3 paintings play by themselves, a voice line each, Skip always there */
  ui.innerHTML = '';
  GKIT.opening({ title: 'The Sky Bridges', music: 'game-music-play', scenes: STORY.map(s => ({ bg: s[0], alt: s[2], line: s[1] })), onDone: () => then() });
}
function title() {
  unpause();
  W.place({}); W.reset(); W.upgrades(gear()); W.shot('title');
  const first = !P.seen;
  const lines = first ? ['The sky villages are cut off!', 'You are the bridge builder. The number you answer is how long your beam is.'] : ['Welcome back, bridge builder!', 'The villages are waiting for their road.'];
  /* the title painting (order GAMES-SKY-2: /pics/game-sky-title.webp) behind the title card */
  ui.innerHTML = '<div class="sk-titlebg" style="background-image:url(/pics/game-sky-title.webp)"></div><div class="sk-title"><h1>The Sky Bridges</h1><p class="sk-sub">Your answer is your beam.</p>' + bubble(lines) +
    '<div class="sk-show">' + beamPic(3, 4) + '<span>3 + 4 = 7: a beam of 7 planks</span></div>' + go(first ? 'Start' : 'To the map') + '</div>';
  S.speak(lines.join(' '));
  $('#go').onclick = () => { P.seen = true; save(); SFX.start(); first ? story(() => start(nextLevel().id)) : map(); };
  if (!first) { const b = document.createElement('button'); b.className = 'sk-again'; b.textContent = 'Watch the story'; b.onclick = () => story(title); $('.sk-title').appendChild(b); }
}
function beamPic(a, b) { let o = '', x = 4; for (let i = 0; i < a + b; i++) { o += '<rect x="' + x + '" y="6" width="26" height="22" rx="4" fill="' + (i < a ? H.BLUE : H.GOLD) + '" stroke="#3a2a14" stroke-width="2"/>'; x += 30; }
  return '<svg viewBox="0 0 ' + (x + 4) + ' 34" width="' + (x + 4) + '" aria-hidden="true">' + o + '</svg>'; }

/* ---------- 2. the map of the sky road: seven chapters, a level per island ---------- */
function map() {
  unpause();
  W.place({}); W.reset(); W.upgrades(gear()); W.shot('title'); S.speak('');
  const nx = nextLevel();
  const nextG = GEAR.find(g => !has(g.id)), gearL = GEAR.filter(g => has(g.id) || g === nextG).map(g =>   /* M4: the gear he has, then only the next one to win */ '<li class="' + (has(g.id) ? 'on' : '') + '"><b>' + esc(g.name) + '</b><span>' + esc(has(g.id) ? g.what : 'Finish ' + CH[g.ch]) + '</span></li>').join('');
  ui.innerHTML = '<div class="sk-mappage"><div class="sk-mapcol"></div><div class="sk-side">' + bubble(['Next road: ' + nx.name + '.']) +
    '<div class="sk-next"><small>' + esc(CH[nx.ch]) + '</small><b>' + esc(nx.name) + '</b><span>' + P.bridges + ' bridges built · ' + P.crystals + ' crystals</span></div>' +
    go('Build the road') + '<h3>Your gear</h3><ul class="sk-gear">' + gearL + '</ul></div></div>';
  S.speak('Next road: ' + nx.name + '.');
  $('#go').onclick = () => start(nx.id);
  const chs = B.chapters, K = innerWidth < 700 ? 1 : 3, cur = Math.max(0, chs.findIndex(c => c.id === nx.ch));
  drawMap(Math.max(0, Math.min(chs.length - K, cur - (K > 1 ? 1 : 0))), K, nx);
}
/* the map shows a window of chapters around his own (3 on a computer, 1 on a phone), islands two to a row snaking up the
   chapter, so every name is big enough to read with 11 chapters and 61 roads; Earlier / Later move the window */
function wrap2(t, n) { if (t.length <= n) return [t]; const w = t.split(' '); let a = ''; while (w.length && (a + ' ' + w[0]).trim().length <= n) a = (a + ' ' + w.shift()).trim(); if (!a) a = w.shift(); let b = w.join(' '); if (b.length > n) b = b.slice(0, n - 1) + '…'; return b ? [a, b] : [a]; }
function drawMap(st, K, nx) {
  const chs = B.chapters, win = chs.slice(st, st + K), CW = K > 1 ? 300 : 360, RH = 74, top = 70;
  const rows = Math.max(...win.map(c => Math.ceil(B.levels.filter(l => l.ch === c.id).length / 2))), Hh = top + rows * RH + 46, Wd = CW * K;
  let svg = '<svg class="sk-map" viewBox="0 0 ' + Wd + ' ' + Hh + '" role="img" aria-label="The map of the sky road"><defs><linearGradient id="skm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#dff0fb"/><stop offset="1" stop-color="#9fcdf0"/></linearGradient></defs>' +
    '<rect width="' + Wd + '" height="' + Hh + '" rx="26" fill="url(#skm)"/>';
  const pts = [];
  win.forEach((c, j) => { const inCh = B.levels.filter(l => l.ch === c.id), cx = CW * j + CW / 2, dx = CW * 0.25;
    inCh.forEach((l, k) => { const r = Math.floor(k / 2), left = (k % 2 === 0) === (r % 2 === 0); pts.push({ l, x: cx + (left ? -dx : dx), y: Hh - 56 - r * RH }); });
    const allDone = inCh.every(l => passed(l.id));
    svg += '<text x="' + cx + '" y="34" text-anchor="middle" font-size="21" font-weight="900" fill="#2b4a6a">' + esc(c.name.replace('The ', '')) + (allDone ? ' ✓' : '') + '</text>'; });
  win.forEach(c => { const q = pts.filter(p => p.l.ch === c.id); if (q.length > 1) svg += '<path d="M ' + q.map(p => p.x + ' ' + p.y).join(' L ') + '" fill="none" stroke="#c99a52" stroke-width="7" stroke-dasharray="14 8" stroke-linecap="round"/>'; });   /* one road per chapter (a line from one chapter's top to the next one's bottom crossed the islands) */
  const rx = CW * 0.23;
  pts.forEach(({ l, x, y }) => { const done = passed(l.id), here = l.id === nx.id, s = P.lv[l.id] || {}, open = done || here, n0 = K > 1 ? 13 : 15, fit = wrap2(l.name, n0).join(' ').indexOf('…') < 0, ln = wrap2(l.name, fit ? n0 : n0 + 4), fs = fit ? 16 : 14;   /* a long name gets a smaller letter before it is cut */
    svg += '<g class="sk-isl' + (here ? ' here' : '') + '" data-lv="' + l.id + '" tabindex="0" role="button" aria-label="' + esc(l.name) + '">' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="25" fill="' + (done ? '#7cc36a' : open ? '#a8d890' : '#cfe0d0') + '" stroke="' + (here ? '#e0452b' : '#5a7a4a') + '" stroke-width="' + (here ? 5 : 2) + '"/>' +
      '<path d="M ' + (x - rx + 6) + ' ' + (y + 6) + ' Q ' + x + ' ' + (y + 52) + ' ' + (x + rx - 6) + ' ' + (y + 6) + '" fill="' + (open ? '#b08a62' : '#c9bcae') + '"/>' +
      ln.map((t, i) => '<text x="' + x + '" y="' + (y + (ln.length > 1 ? -2 + i * 17 : 6)) + '" text-anchor="middle" font-size="' + fs + '" font-weight="900" fill="#20311a">' + esc(t) + '</text>').join('') +
      (s.stars ? '<text x="' + x + '" y="' + (y + 42) + '" text-anchor="middle" font-size="15" fill="#ffd23a" stroke="#7a5320" stroke-width=".8">' + '★'.repeat(s.stars) + '</text>' : '') + '</g>'; });
  svg += '</svg>';
  const nav = chs.length > K ? '<div class="sk-mapnav"><button class="sk-mapbtn" data-d="-1"' + (st ? '' : ' disabled') + ' aria-label="Earlier chapters">◀ Earlier</button>' +
    '<span>' + (st + 1) + (K > 1 ? '–' + (st + win.length) : '') + ' of ' + chs.length + '</span><button class="sk-mapbtn" data-d="1"' + (st + K < chs.length ? '' : ' disabled') + ' aria-label="Later chapters">Later ▶</button></div>' : '';
  const col = ui.querySelector('.sk-mapcol'); col.innerHTML = nav + svg;
  col.querySelectorAll('.sk-mapbtn').forEach(bt => { bt.onclick = () => drawMap(Math.max(0, Math.min(chs.length - K, st + (+bt.dataset.d) * K)), K, nx); });
  col.querySelectorAll('.sk-isl').forEach(g => { g.onclick = g.onkeydown = e => { if (e.type === 'keydown' && e.key !== 'Enter') return; const id = g.dataset.lv, L = B.level(id); if (passed(id) || L.n === 0 || passed(B.levels[L.n - 1].id)) start(id); }; });
}

/* ---------- 3. a run: one road of 20 bridges ---------- */
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pickRun(lv) {
  /* each level deals from its own shuffled deck: no fact twice in a run while a fact of that level is still unused (Doubles has 11) */
  const q = [], deck = {}, pick = id => { const d = deck[id] = deck[id] && deck[id].length ? deck[id] : shuffle([...Array(B.level(id).count).keys()]); return { lv: id, i: d.pop() }; };
  const L = B.level(lv), prev = B.levels.slice(0, L.n).filter(l => passed(l.id)), nRev = prev.length ? REVIEW : 0;
  const own = Math.min(RUN - nRev, L.count), mix = B.levels.slice(0, L.n).filter(l => passed(l.id) || l.skill === L.skill).slice(-4);   /* M2 rev3: only skills he has passed, or rung 1 of this skill */   /* F1 (M2 review rev2): a short level never repeats a card in one road: */
  for (let k = 0; k < RUN - nRev; k++) q.push(k < own || !mix.length ? pick(lv) : Object.assign(pick(mix[k % mix.length].id), { review: true }));   /* the rest are earlier skills, mixed in */
  if (own < RUN - nRev && mix.length) { const tail = q.splice(own); tail.forEach((x, j) => q.splice(Math.min(q.length, 3 + j * 3), 0, x)); }
  for (let k = 0; k < nRev; k++) { const w = prev.map(l => ({ l, w: 1 + (P.miss[l.id] || 0) * 3 })), tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, pk = w[0].l;
    for (const x of w) { r -= x.w; if (r <= 0) { pk = x.l; break; } } q.splice(2 + k * 4, 0, Object.assign(pick(pk.id), { review: true })); }
  for (let k = 1; k < q.length; k++) if (q[k].lv === q[k - 1].lv && q[k].i === q[k - 1].i) { const j = q.findIndex((x, m) => m > k + 1 && !(x.lv === q[k].lv && x.i === q[k].i) && !(q[m - 1] && q[m - 1].lv === q[k].lv && q[m - 1].i === q[k].i)); if (j > 0) { const t = q[k]; q[k] = q[j]; q[j] = t; } }   /* G-SKY: never the same fact twice in a row (a deck refill could deal 0 + 0, 0 + 0) */
  return q.slice(0, RUN);
}
function start(id) {
  unpause();   /* a new road never starts behind a pause screen */
  R = { pace: [], idle: 0, t0: performance.now(), lv: id, q: pickRun(id), k: 0, right: 0, again: [], streak: 0, best: 0, built: 0, crystals: 0, answers: [], surged: false, mist: {}, teach: null, practice: passed(id), tw: twistOf(id), boosts: 0, charged: 0, mis: pickMission(id), stage: 0, sgRight: [0, 0, 0] };   /* M4 (GREAT-GAMES 2): no clock on a road he has not passed yet; practice roads keep the creeping storm, the fuse and fast crystals */
  S.mount({ grower: { label: 'Right first time', slots: RUN }, key: 'sky' });
  const PL = PLACES[B.level(id).ch] || {}; W.place(PL); W.reset(); W.dashPairs(false); W.upgrades(gear()); W.storm(false, 8); W.dusk(0);
  if (PL.night) { W.night(true); W.calm(true); }   /* the Star Bridge: the whole chapter is a calm starry night with the lamps lit */
  ui.innerHTML = '<div class="sk-run"><div id="hud"></div><div class="sk-card" id="card"></div><div class="sk-banner" id="banner" hidden></div><div class="sk-panel" id="panel"></div><div class="sk-why" id="why" hidden></div></div>';
  hud();
  const L = B.level(id), cs = CHSTORY[L.ch], lines = [cs ? cs[0] : 'Build ' + RUN + ' bridges to reach the market!', 'Today’s road: ' + L.name + '.'].concat(PL.night ? ['A night road under the stars.'] : []).concat(TWIST[twistOf(id)] ? [TWIST[twistOf(id)][1]] : []);
  if (FROM === true) { FROM = 'on'; lines.unshift('You learned it in the lesson. Now build with it!'); }   /* the bridge from the lesson, once */
  if (PRE) return preStart(lines);   /* K1-SKY: the pre-reader opening (his tap first, one line never cut, Watch me) */
  $('#card').innerHTML = '<div class="sk-intro">' + bubble(lines) + '</div>'; requestAnimationFrame(crysPlace);   /* M4: the chip sits under the intro card on a phone */
  S.speak(lines.join(' ')); W.talk(); W.shot('wide'); MUSIC.play('game-music-play');
  const run = R; setTimeout(() => { if (R === run) next(); }, 3000);
}
function hud() { const h = $('#hud'); if (!h) return; const nb = P.boost || 0, m = R && R.mis, mp = m ? Math.min(m.n, m.of(R)) : 0;
  h.innerHTML = S.hud() + '<div class="sk-tools"><button class="sk-pz" id="pz" aria-label="Pause, take a break">❚❚ ' + (TOUCH ? 'Break' : 'Break (P)') + '</button>' +
    '<div class="sk-crys" aria-label="Crystals"><img src="/pics/game-crystal-flat.webp" alt="" class="sk-crysi"> ' + (R ? R.crystals : 0) + '</div>' +
    '<button class="sk-boost' + (nb ? ' on' : '') + (R && R.boostArm ? ' armed' : '') + '" id="boost" aria-label="Sky Boost, ' + nb + ' saved"' + (nb ? '' : ' disabled') + '>🚀 ' + (TOUCH ? '' : 'Boost (B) ') + '<b>' + nb + '</b><i>' + '●'.repeat(nb) + '○'.repeat(BOOSTMAX - nb) + '</i></button>' +
    (m ? '<div class="sk-mis' + (R.misDone ? ' done' : '') + '" aria-label="Mission">🎯 ' + esc(m.say) + ' <b>' + (R.misDone ? '✓' : mp + '/' + m.n) + '</b></div>' : '') + '</div>';
  S.wire(); $('#pz').onclick = () => pause(true); $('#boost').onclick = fireBoost; crysPlace(); }
/* SKY-L8 review: on a phone the crystal chip sits just under the card, never on its last line (a card can take three lines) */
function crysPlace() { const c = $('.sk-tools'), q = $('#card'), bn = $('#banner'); if (!c || !q || innerWidth > 700) { if (bn) bn.style.marginTop = ''; return; }
  c.style.top = Math.round(Math.max(154, q.getBoundingClientRect().bottom + 8)) + 'px'; if (bn) bn.style.marginTop = Math.round(c.getBoundingClientRect().height + 16) + 'px'; }   /* GAMES 2.0: a phone puts Break, crystals, Boost and the mission in a row under the card, and the banner under that row */
const left = () => R.q.length - R.k + R.again.length;   /* bridges still to build after the one on screen */
function banner(text, stay) { if (PRE && (BUMP.includes(text) ? !!(R && R.dash && R.dash.b <= 2) : /jump/i.test(text))) preTell(text); const b = $('#banner'); if (!b || (R && R.fix && !stay && b.dataset.stay)) return; b.dataset.stay = stay ? '1' : ''; b.textContent = text; b.hidden = false; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); clearTimeout(banner.t); if (!stay) banner.t = setTimeout(() => { b.hidden = true; }, 2600); }

/* the chapter's last level is its boss road (GREAT-GAMES 2: a big final level that feels different): THE STORM GATE, its last bridges at night
   in lightning and wind. No timer comes with it: the fuse stays only on roads he has passed. */
function lastOfCh() { const L = B.level(R.lv), ch = B.levels.filter(l => l.ch === L.ch); return ch[ch.length - 1].id === L.id; }
function bossRoad() { const L = B.level(R.lv), ch = B.levels.filter(l => l.ch === L.ch), i = ch.findIndex(l => l.id === L.id);
  return ch.length > 1 && (i === ch.length - 1 || (ch.length >= 9 && i === Math.floor(ch.length / 2) - 1)); }   /* M4: a long chapter (9+ roads) also gets a Storm Gate half way */
function next() {
  if (PZ) { PZ.later = next; return; }   /* GAMES 2.0 Pause: nothing new comes while he takes a break */
  if (!R || !$('#why') || R.fix) return;   /* SKY-R15 review: nothing re-deals the card while he builds it right */
  $('#why').hidden = true;
  let it = null, again = false;
  const due = R.again.findIndex(a => a.at <= R.k);
  if (due >= 0) { it = R.again.splice(due, 1)[0].it; again = true; }
  else if (R.k < R.q.length) { const x = R.q[R.k]; it = B.item(x.lv, x.i); it.review = x.review; R.k++; }
  else if (R.again.length) { it = R.again.shift().it; again = true; }
  else return finish();
  it.again = again; cur = it; seq++; S.item(); if (again) S.paid = true;
  /* the shape of the road: rock spires mid-road, THE GREAT GAP at the end (two spires, then the market) */
  const n = R.built + 1, rest = left(), kind = rest === 0 ? 'market' : rest <= 2 ? 'spire' : (R.tw === 1 ? n > 1 && n % 3 === 1 : n === 7 || n === 14) ? 'spire' : 'island';
  const crystal = (R.tw === 2 || n % 3 === 2 || kind === 'market') && !again;
  W.crystalNext(crystal); W.newGap(it, kind);
  if (W.gustStep && W.gustStep() > 0) {}
  const m0 = MOOD[B.level(R.lv).ch] || 0; W.dusk(Math.max(m0, n <= 11 ? 0 : (n - 11) / 8));
  /* the turns are not all the same: "Who's right?" (two friends call a length, he taps the one who is right), "Pick the beam" (three
     beams on the cart), and THE STORM RUN after the surge (three gaps against a burning fuse); the Great Gap is typed, the boss */
  /* "Check the beam" (review 2: a new move): from chapter 2 on, a friend says how long he built it; he taps It fits, or Fix it and types the length */
  const later = (B.level(R.lv).ch || 'c1') !== 'c1';
  const T = TURNS[R.tw || 0];
  const sg = stageOf(n); let mv = sg === 1 ? STAGE2[R.tw || 0][n - 7] : sg === 2 && n === 16 ? 'pick' : later && n === 2 ? 'check' : 'type';   /* 3G re-review: from chapter 2 he meets the friend's Check the beam at bridge 2 */ if (mv === 'check' && !later) mv = 'pick';   /* GAMES 2.0 stages */
  R.move = again || rest <= 2 ? 'type' : mv; void T;
  R.gale = !again && n >= 11 && n <= 13 && rest > 2; R.rush = false;   /* G-SKY (MONDAY section 2, Meir 2026-12-22: no time pressure while he is thinking): the fuse is gone; the storm run is won by right beams, not by the clock */   /* GDIR: the fuse only on a road he has passed once; his first road of a skill gets the storm stretch without a timer (GREAT-GAMES 2) */
  if (!again && sg !== (R.stage || 0) && rest > 2) { stageClear(R.stage || 0); R.stage = sg; W.dashPairs(sg === 2); banner(STAGES[sg].say); SFX.page(); hud(); }
  else if (n === 10 && !R.surged) { R.surged = true; W.surge(); SFX.wind(); banner('The storm is coming! Every right beam pushes it back!'); }
  else if (n === 11 && R.rush) { banner('STORM RUN! Beat the fuse three times!'); SFX.page(); MUSIC.play('game-music-boss'); }
  else if (n === 11 && R.gale) { banner('STORM RUN! Three right beams and the storm falls back!'); SFX.wind(); W.gust(3); MUSIC.play('game-music-boss'); }
  else if (rest === 4 && bossRoad() && !R.gate) { R.gate = true; W.calm(false); W.night(true); banner(lastOfCh() ? 'THE STORM GATE! Night falls on the last bridges of the chapter!' : 'THE STORM GATE! Night falls on the last bridges of this road!'); W.flash(); SFX.wind(); W.gust(4); MUSIC.play('game-music-boss'); }
  else if (rest === 2) { banner(R.gate ? 'Through the storm: three beams to the market!' : 'The Great Gap! Three beams to the market!'); SFX.page(); MUSIC.play('game-music-boss'); }
  else if (R.move === 'who') { banner('Who’s right? Tap the friend with the right beam.'); }
  else if (R.move === 'pick') { banner('Pick the beam that fits!'); }
  else if (R.move === 'check') { banner('Check the beam! Does it fit?'); }
  else if (n >= 3 && n !== 7 && !R.perched && rest > 2) { R.perched = true; W.perch(true); banner(pickLine(PERCH)); }   /* G-SKY humour: the eagle sits on Reb Ezra's hat until the next right beam */
  else if (kind === 'spire' && rest > 2) { banner('A rock spire! Land your beam on it.'); }
  else if (n === 1 && TWIST[R.tw]) { banner(TWIST[R.tw][0]); }
  else if (crystal) { banner(R.practice ? 'A crystal! Answer fast to catch it.' : 'A crystal! Build it right to catch it.'); }
  if (n === 14) MUSIC.play('game-music-play');
  W.storm(true); W.shot('gap');
  const sh = H.show(it), tag = again ? (it.fresh ? 'One more like it' : 'Again') : it.review ? 'Review' : B.level(it.lv).name;
  /* the card counts the road's bridges (20), not the turns: a fact asked again is 'Again', not a new bridge (review 2); a phone shows the level name only */
  $('#card').innerHTML = '<div class="sk-q"><div class="sk-qt"><small>' + esc(tag) + (again ? '' : '<span class="sk-bn"> · Stage ' + ((R.stage || 0) + 1) + ' of 3 · Bridge ' + Math.min(R.k, R.q.length) + ' of ' + R.q.length + '</span>') + '</small><h2' + (String(it.t || '').length > 14 ? ' class="sk-long"' : '') + '>' + sh.html.replace('{in}', '<span class="sk-slot" id="slot">?</span>') + '</h2></div>' +
    '<button class="sk-hear" id="hear" aria-label="Hear it again">🔊</button><button class="sk-how" id="how">How to do it</button></div>'; requestAnimationFrame(crysPlace);
  $('#hear').onclick = () => S.speak(preAsk(sh.say, true)); $('#how').onclick = () => howTo(it);
  preSay(it, preAsk(sh.say)); W.talk(); if (PRE) preNudge(it, sh.say);
  if (R.move === 'who' || R.move === 'pick') choices(it); else if (R.move === 'check') check(it); else panel();
  inp = ''; armed = true; askedAt = performance.now(); W.wait(true);
  fuse(R.rush ? RUSH : 0);
}
const RUSH = 7;   /* seconds on the storm run's fuse */
function fuse(secs) {
  const old = $('#fuse'); if (old) old.remove(); clearTimeout(fuse.t); if (!secs) return;
  const f = document.createElement('div'); f.id = 'fuse'; f.className = 'sk-fuse'; f.innerHTML = '<i style="animation-duration:' + secs + 's"></i>'; $('#card').appendChild(f);
  const run = R, s0 = seq; fuse.t = setTimeout(() => { if (R !== run || seq !== s0 || !armed) return; f.classList.add('out'); W.surge(); SFX.wind(); banner('The fuse burned out! The storm is on you!'); }, secs * 1000);
}
/* "Who's right?" and "Pick the beam": the lengths come from the bank (the right one and near misses, shuffled); THE JUDGE decides the tap */
const FRIENDS = ['dovid', 'tzvi', 'ari', 'eli'];
function choices(it) {
  const k = 3,   /* three friends, never two: a two-way Who's right? that pays is a coin flip (RULES 12, MISTAKES 56) */ o = B.choices(it.lv, it.i, k) || [], p = $('#panel');
  if (!o.length) return panel();
  const f0 = Math.floor(Math.random() * 4), says = ['It’s ', 'No, it’s ', 'I say '];
  p.innerHTML = R.move === 'who'
    ? '<div class="sk-who">' + o.map((v, j) => { const f = FRIENDS[(f0 + j) % 4]; return '<button class="sk-friend" data-v="' + esc(v) + '" aria-label="' + esc(f + ' says ' + v) + '"><img src="/pics/kabc-' + f + '-think.webp" alt=""><span class="sk-says">' + esc(says[j]) + '<b>' + esc(v) + '</b>!</span></button>'; }).join('') + '</div>'
    : '<div class="sk-pick">' + o.map(v => '<button class="sk-beam" data-v="' + esc(v) + '"><b>' + esc(v) + '</b></button>').join('') + '</div>';
  p.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { if (!armed) return; inp = b.dataset.v; const sl = $('#slot'); if (sl) sl.textContent = inp;
    if (R.move === 'who') { const im = b.querySelector('img'); if (im) im.src = im.src.replace('-think', '-happy'); } b.classList.add('on'); send(); });
  const said = R.move === 'who' ? o.map((v, j) => FRIENDS[(f0 + j) % 4] + ' says ' + v + '.').join(' ') + ' Who is right?' : 'Pick the beam: ' + o.join(', ') + '.';
  setTimeout(() => { if (armed && cur === it) preSay(it, PRE ? preChoiceSay(it, said) : said); }, 1400);
}
/* "Check the beam": a friend built a length (the right one or a near miss, from the bank); It fits sends his length to THE JUDGE,
   Fix it opens the keypad and he types the length himself. The page never knows which it is. */
function check(it) {
  const o = B.choices(it.lv, it.i, 2) || [], p = $('#panel'); if (!o.length) return panel();
  const v = o[Math.floor(Math.random() * o.length)], f = FRIENDS[Math.floor(Math.random() * 4)], nm = f[0].toUpperCase() + f.slice(1);
  const still = (face, said) => '<div class="sk-check"><div class="sk-friend sk-still" id="ckf"><img src="/pics/kabc-' + f + '-' + face + '.webp" alt=""><span class="sk-says">' + said + '</span></div>';
  p.innerHTML = still('think', 'I built <b>' + esc(v) + '</b>!') +
    '<div class="sk-cbtn"><button class="sk-beam sk-fits" data-c="fits"><b>It fits</b></button><button class="sk-beam sk-fixit" data-c="fix"><b>Fix it</b></button></div></div>';
  /* It fits: his choice sends the friend's length to THE JUDGE; the buttons go, and the friend's beam is laid (it lands, or falls short, or sticks out) */
  p.querySelector('[data-c="fits"]').onclick = () => { if (!armed) return; inp = v; it.by = nm; it.noPay = true;   /* REV5 (RULES 12): It fits is right half the time by chance, so it never pays; only Fix it + the typed length pays */
    const sl = $('#slot'); if (sl) sl.textContent = v;
    p.innerHTML = still('think', 'Let\u2019s see!') + '</div>'; send(); };
  /* Fix it (3G re-review): the friend's beam is laid across the gap first, so he SEES it miss; then he types the right length */
  p.querySelector('[data-c="fix"]').onclick = () => { if (!armed) return; armed = false; const run = R;
    p.innerHTML = still('think', 'Look at my beam.') + '</div>'; banner('Watch ' + nm + '\u2019s beam.');
    W.look(Number(v), Number(B.judge(it.lv, it.i, v).right), res => { if (R !== run || cur !== it) return;
      /* a beam that fits, sent back to be fixed, is a wrong judgment (2L review): not right first time, no pay, the streak breaks, the fact comes back */
      if (res === 'land') judgedWrong(it);
      const say = res === 'short' ? 'Too short! Type the right length.' : res === 'long' ? 'Too long! Type the right length.' : 'It did fit! Next time tap It fits. Type its length.';
      panel(); armed = true; banner(say); S.speak(say); }); };
  setTimeout(() => { if (armed && cur === it) preSay(it, nm + ' built ' + v + '. Does it fit?' + (PRE ? ' ' + PREHOW.check : '')); }, 1400);
}
/* the storm creeps closer while he thinks, on roads he has passed only (GREAT-GAMES 2: never a timer on a boy still learning the skill) */
function judgedWrong(it) {
  if (it.again) return;
  R.answers.push(0); P.miss[it.lv] = (P.miss[it.lv] || 0) + 1; R.streak = 0; setTimeout(hud, 160);
  R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i) });
  it.again = true; S.miss = true; S.streak = 0;   /* what he builds now is not paid and not counted as right first time */
}
function stormTick() { MUSIC.check(); if (!R || !armed || R.fix || !R.practice || true) return;   /* G-SKY: never by the clock, on any road (Meir 2026-12-22: no time pressure while he is thinking); kept below for the record */   /* learning road: the storm moves only with his answers, never with the clock */
  const d = W.storm(true); W.storm(true, d - 0.16);
  if (d - 0.16 <= 2) {   /* the storm caught him: it blows a crystal away (or just shakes him) and rolls back */
    W.storm(true, 6.5); W.flash(); SFX.wind();
    if (R.crystals > 0) { R.crystals--; P.crystals = Math.max(0, P.crystals - 1); banner('The storm blew a crystal away! Build faster!'); } else banner('The storm caught you! Build faster!');
    hud(); } }

/* ---------- the keypad: digits, back, Build ---------- */
function panel() {
  const p = $('#panel');
  p.innerHTML = '<div class="sk-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, '⌫'].map(k => '<button class="sk-key" data-k="' + k + '" aria-label="' + (k === '⌫' ? 'Back' : k) + '">' + k + '</button>').join('') +
    go('Build', 'send', true) + '</div>';
  p.querySelectorAll('.sk-key').forEach(b => b.onclick = () => key(b.dataset.k));
  $('#send').onclick = () => send();
}
function key(k, demo) {
  if (cur && cur.pre === 'watch' && !demo) return;   /* K1-SKY: Watch me is shown, not played */
  if (!armed || (R && !R.fix && (R.move === 'who' || R.move === 'pick'))) return;
  if (k === '⌫') inp = inp.slice(0, -1); else if (inp.length < 3) inp = (inp === '0' ? '' : inp) + k;
  const sl = $('#slot'); if (sl) sl.textContent = inp || '?'; SFX.tick(0.2);
  const s = $('#send'); if (s) s.disabled = !inp;
}
/* he built it: THE JUDGE decides; the world shows what his number makes */
function send(demo) {
  if (!armed || !cur || !inp) return;
  if (cur.pre === 'watch' && !demo) return;
  if (R && R.fix) return sendFix();
  armed = false; W.wait(false); const burned = !!($('#fuse') && $('#fuse').classList.contains('out')); fuse(0);
  const it = cur, v = B.judge(it.lv, it.i, inp), secs = (performance.now() - askedAt) / 1000; it.beatFuse = R.rush && !burned && secs <= RUSH;
  it.sent = inp; it.right = v.right; it.secs = secs;
  document.querySelectorAll('#panel button').forEach(b => b.disabled = true);
  const sb = $('#send') || $('#panel .on'); if (sb) sb.classList.add(v.ok ? 'ok' : 'no');
  const run = R;
  it.quick = v.ok && !it.again && !it.helped && !it.noPay && !it.paused && secs <= ZOOM;   /* GAMES 2.0: a quick first try charges his Sky Boost (right()); it never speeds him by itself, and a paused card earns no charge */
  W.zoom(false);
  W.build(Number(inp), Number(v.right), res => { if (R !== run) return; if (v.ok) right(it); else miss(it, res); }, false, () => { if (R === run && !v.ok) missNow(it); });
}
/* MEASURE (MONDAY section 2, as Cedar Peak): his time per answer (from the card to his answer), quiet gaps over 20 s, and replays.
   Kept on the device only (P.log, the last 12 runs); nothing is shown to him and no clock acts on it. */
function paceOf(it) { if (!R || it.paced) return; it.paced = true; const ms = Math.round(performance.now() - askedAt); R.pace.push(ms); if (ms > 20000) R.idle++; }
const STREAK = ['On fire!', 'Super builder!', 'Unstoppable!', 'Bridge master!']; let streakW = 0;
/* G-SKY (MONDAY section 2, humour, danger, suspense): Reb Ezra's warm jokes and the world's surprises. Never about a wrong answer;
   banners only (no voice over the next fact); never the same line twice in a row. */
const CREAK = [6, 14];
const CREAKY = ['Creak! This old bridge will not hold long. Run!', 'Crack! The planks are falling behind you! Go, go!', 'This bridge is older than Reb Ezra! Run for it!', 'Wobble! Wobble! Jump for the island!'];
const PERCH = ['The eagle landed on Reb Ezra’s hat! He says: “Is my hat heavier, or is it me?”', 'An eagle on Reb Ezra’s hat! He says: “Please do not move. I have a guest.”', 'The eagle picked Reb Ezra’s hat for a nest! Build a beam to wake it up.'];
const UNPERCH = ['Your beam landed and the eagle flapped away! Reb Ezra fixes his hat.', 'Thump! The eagle flies off. Reb Ezra: “Thank you. He was heavy!”', 'The eagle is off! Reb Ezra says: “Next time I bring a bigger hat.”'];
const GALE = ['Crack! Lightning behind you, but your beam held!', 'Boom! The storm missed you again!', 'Flash! Right beam, and you are still ahead of the storm!'];
const lastSaid = {}; function pickLine(list) { let i; do i = Math.floor(Math.random() * list.length); while (list.length > 1 && i === lastSaid[list[0]]); lastSaid[list[0]] = i; return list[i]; }
function right(it) {
  if (it.pre) return preRight(it);   /* K1-SKY: Watch me and Together are never counted, paid or sent */
  if (R) R.missRow = 0;
  paceOf(it);
  if (it.noPay) S.paid = true;   /* a right It fits: the beam lands and the friend cheers, but a coin flip earns nothing and counts nothing */
  else if (!it.again) { R.right++; R.answers.push(1); R.streak++; R.best = Math.max(R.best, R.streak); R.sgRight[R.stage || 0]++; }
  R.built++; P.bridges++;
  S.right(spot()); W.cheer(); setTimeout(hud, 460); if (it.noPay) banner('It fits! You checked it.');
  if (!it.noPay && R.streak >= 2 && !S.mute) { const f = 523 * Math.pow(2, Math.min(R.streak - 2, 12) / 12); setTimeout(() => S.tone([[f, 0.07, 0.1, 'triangle'], [f * 1.5, 0.12, 0.1, 'triangle']]), 520); }   /* GDIR feel: a streak sound that climbs a step with every right in a row */
  const ck = $('#ckf'); if (ck) { const im = ck.querySelector('img'); if (im) im.src = im.src.replace('-think', '-happy'); ck.querySelector('.sk-says').innerHTML = '<b>It fits!</b>'; }   /* the friend cheers his right check */
  if ((it.secs <= FAST || !R.practice) && !it.again && W.grab()) { R.crystals++; P.crystals++; SFX.sparkle(); banner('You caught the crystal!'); } else W.lose();
  const d = W.storm(true); W.storm(true, d + 2.4);
  if (R.gale && !it.again && !it.noPay) { W.storm(true, d + 3.4); W.flash(); banner(pickLine(GALE)); }   /* the storm run: lightning cracks behind him, a right beam keeps him ahead (no clock) */
  else if (it.noPay) {}   /* SKY-M4 review: a right It fits does not move the streak, so it never repeats a streak banner */
  else if (R.streak === 5 || R.streak === 10) { banner(R.streak + ' in a row! The storm falls back!'); W.comet && W.comet(); W.burst(true); }
  else if (R.streak === 3 || R.streak === 7 || R.streak === 13) { const w = STREAK[(streakW++) % STREAK.length]; banner(w + ' ' + R.streak + ' in a row!'); W.burst(false); }
  if (W.perched() && !it.noPay) { W.perch(false); banner(pickLine(UNPERCH)); }
  else if (!it.again && !it.noPay && CREAK.includes(R.k) && (R.q.length - R.k) > 2) { W.creak(); R.creaks = (R.creaks || 0) + 1; banner(pickLine(CREAKY)); }   /* the old bridge: he runs and leaps as it falls behind him */   /* streak names change every time (ZOOM AND TRICKS) */
  /* G-SKY 2, THE SKY DASH: his answer lays out the crossing he runs. Quick and right the first time: 3 crystals in a gold arc; right the
     first time: 2; a fact come back after a miss, right now: 1; a coin-flip check, help or a fixed beam: none. A stone from bridge 3, every few crossings. */
  if (it.quick) chargeBoost();
  const zoomed = !!it.quick, nCry = it.noPay || it.helped ? 0 : it.again ? 1 : zoomed ? 3 : 2;
  W.dashNext({ crystals: nCry, rock: (R.stage || 0) >= 1 && R.k >= 2 && (R.k % 3 === 2 || (R.k % 5 === 4 && !zoomed) || (W.dashStats().heat >= 2 && R.k % 2 === 0)) });   /* G-SKY 3: a hot wind sends stones more often */
  if (nCry && (!P.dashSeen || (PRE && !R.dashSaid))) { P.dashSeen = 1; R.dashSaid = 1; banner(TOUCH ? 'Crystals on your bridge! Tap the sky to jump for them.' : 'Crystals on your bridge! Press Space to jump for them.', false); }
  missionCheck(); save(); afterLand();
}
/* the trick's name pops up over him (ZOOM AND TRICKS) */
function trickPop(name) { const d = document.createElement('div'), sp = W.screenOf('boy'); d.className = 'sk-trick'; d.textContent = name;
  const cr = ($('#card') || document.body).getBoundingClientRect(), top = innerWidth < 700 ? Math.min(sp.y + 120, innerHeight - 290) : Math.max(cr.bottom + 70, sp.y - 190);   /* G-SKY 3 (sky-dash-rev1): a computer above his crystal arc and below the banner; a phone in the open sky under the bridge. Never over the stone or crystals */
  d.style.left = Math.max(70, Math.min(innerWidth - 70, sp.x)) + 'px'; d.style.top = top + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), innerWidth < 600 ? 750 : 1100); }
function afterLand() {
  const run = R, kind = W.gap() && W.gap().kind;
  setTimeout(() => { if (R !== run) return; SFX.step(); if (R.boostArm && P.boost > 0 && kind !== 'market') { R.boostArm = false; useBoost(1); W.zoom(true); } else R.boostArm = false; if (W.zooming()) SFX.whoosh && SFX.whoosh(); W.cross(() => { if (R !== run) return;
    if (kind === 'market') return finale(); next(); }, kind !== 'market'); }, W.zooming() ? 90 : 220);   /* GDIR feel: the next fact comes up half way over (about 1 s from landing) */
}
/* the moment the beam gives way (or teeters): the miss counts, the fact comes back later; no words yet: he watches it happen (rule 15) */
function missNow(it) {
  if (it.pre) return;   /* K1-SKY: a Together miss is never counted */
  if (R && !it.missed && !it.again) R.missRow = (R.missRow || 0) + 1;
  paceOf(it);
  if (it.missed) return; it.missed = true;
  if (!it.again) { R.answers.push(0); P.miss[it.lv] = (P.miss[it.lv] || 0) + 1; }
  R.streak = 0; GKIT.sound('game-sfx-soft-miss', 0.55); GKIT.music.level(0); S.wrong($('#panel') || $('#card')); setTimeout(hud, 160); W.lose();
  const d = W.storm(true); W.storm(true, d - 1);
  if (!it.again) { const n = B.level(it.lv).count; let j = it.i; for (let t = 0; t < 20 && (j === it.i || (R.preUsed || []).includes(j)); t++) j = Math.floor(Math.random() * n);   /* never a fact he was shown or helped on (as REV-K1-SNOW MUST-1) */   /* the same fact soon, then a new fact of the same level */
    R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i) }, { at: R.k + 7, it: Object.assign(B.item(it.lv, j), { fresh: true }) }); }
  $('#panel').innerHTML = '';   /* the keypad steps aside so the whole fall shows, on a phone too */
  save();
}
/* after the fall and the climb back (or the teeter): one short line, then he builds it right (HoS 2026-12-16: "not a whole written text") */
function miss(it, res) {
  if (it.pre) return preMiss(it);
  missNow(it);
  const sl = B.slip ? B.slip(it.lv, it.i) : null, dd = Number(it.sent) - Number(it.right), how = sl != null && String(sl) === String(it.sent) ? 'slip' : (dd < 0 ? 'short' : 'long') + Math.abs(dd);   /* rev4: off by exactly the same amount */
  const mk = it.lv + ':' + H.kind(it) + ':' + how; R.mist[mk] = (R.mist[mk] || 0) + 1; if (R.mist[mk] === 2) { R.teach = it; it.how = how; }   /* rev3: the SAME mistake twice (the lesson's slip again, or off the same way), not just the same kind of card */   /* F1: the same mistake twice: after he builds it right, the teaching comes back */
  const a = it.right, short = Number(it.sent) < Number(a);
  const d = Math.abs(Number(a) - Number(it.sent)), cnt = isFinite(d) && d > 0 && Number.isInteger(d) ? d + (d === 1 ? ' plank ' : ' planks ') : '';   /* SKY-GDIR-2: say how many planks, so a 2-plank gap on a big fact is not missed */
  const what = cnt ? cnt + (short ? 'short! ' : 'too long! ') : (short ? 'Too short! ' : 'Too long! ');
  const line = /^Which is/.test(String(it.t || '')) && it.w ? it.w : (it.by ? it.by + '\u2019s beam: ' + (cnt ? what : what.toLowerCase()) : what) + H.fact(it, a) + '.';   /* at most 10 words (GKIT's miss rule) */
  const steps = H.steps(it), whyl = it.op === 'ex' && it.w ? it.w : (steps[0] || '');   /* F1 (M2 review rev2): the level's own why line shows under the card, by the fallen beam */
  fixMode(it, line, whyl);
  const sm = PRE ? preMath : sayMath; S.speak(dot(sm(line)) + ' ' + (whyl ? dot(sm(whyl)) + ' ' : '') + 'Now you. Type ' + a + '.');   /* REV-K1-SKY SHOULD-2: words on the pre road (9 plus 4 is 13) */
}
/* after a miss HE builds it right: the fact stays on the card, he types the answer the WHY card showed, and only then the beam goes in */
/* M2 rev3: a minus sign on a number is "minus"; " − " between two numbers is "take away" */
function sayMath(t) { return String(t).replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/ − /g, ' take away ').replace(/−(?=\d)/g, ' minus ').replace(/−/g, ' minus '); }
function fixMode(it, line, whyl) {
  R.fix = it; inp = '';
  const qt = $('#card .sk-qt'); if (qt && whyl) { const p = document.createElement('p'); p.className = 'sk-whyline'; p.textContent = whyl; qt.appendChild(p); } requestAnimationFrame(crysPlace);
  const sl = $('#slot'); if (sl) { sl.textContent = '?'; sl.classList.add('sk-fixing'); }
  $('#card small').textContent = 'Build it right';
  panel(); armed = true; banner(line, true);
}
function sendFix() {
  const it = R.fix, run = R;
  if (inp !== String(it.right)) { inp = ''; const sl = $('#slot'); if (sl) sl.textContent = '?'; $('#send').disabled = true; S.speak('Type ' + it.right + '.'); banner('Type ' + it.right + '.'); return; }
  armed = false; R.fix = null; document.querySelectorAll('#panel button').forEach(b => b.disabled = true); const bn = $('#banner'); if (bn) bn.hidden = true;
  if (it.pre) { preHand(null); W.fix(it.right, () => { if (R === run) { W.cheer(); preRight(it, true); } }); return; }   /* K1-SKY: a Together gap built right after a miss: not counted */
  R.built++; P.bridges++; W.fix(it.right, () => { if (R === run) { W.cheer();
    if (PRE && (R.missRow || 0) >= 2 && left() > 2) { R.missRow = 0; R.teach = null; R.reteach = (R.reteach || 0) + 1; W.cross(() => { if (R === run) preTeach(it.lv, () => next(), true); }, true); return; }   /* K1-SKY: two misses in a row: Watch me, Together, then on */
    if (R.teach) teachAgain(R.teach, afterLand); else afterLand(); } });
}
/* F1 "It teaches" (HoS 2026-12-20): the same kind of mistake twice in a road sends him back to the teaching: the lesson's steps and
   an example, and from a lesson the way back to it. The road waits (no storm, no clock) until he is ready. */
/* F4 (seat F-LOOP): from a lesson, the lesson itself teaches the mistake (GKIT.sendBack -> games/half.js -> PV.reteachFor) and the road
   waits; played on its own, or from a lesson that cannot, his own steps show here (ownSteps). */
function teachAgain(it, then) {
  R.teach = null; const run = R; armed = false; W.storm(false);
  GKIT.sendBack({ mistake: it.how || 'same', skill: (B.level(it.lv) || {}).skill || '', line: 'The same mistake two times.',
    fallback: done => ownSteps(it, done), onBack: () => { if (R === run) { W.storm(true); then(); } } });
}
function ownSteps(it, done) {
  const h = H.howTo(it), w = $('#why'); w.hidden = false;
  w.innerHTML = '<h3>The same mistake again. Let\u2019s look at how.</h3>' + (it.op === 'ex' && it.w ? '<p class="sk-whyline">' + esc(it.w) + '</p>' : '') + '<ol>' + h.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' + (h.example ? '<p class="sk-ex">' + esc(h.example) + '</p>' : '') +
    '<div class="sk-endbtns">' + go('Keep building', 'gotit') + '</div>';
  S.speak('The same mistake again. Let\u2019s look at how. ' + (it.op === 'ex' && it.w ? sayMath(it.w) + ' ' : '') + h.steps.join(' '));
  $('#gotit').onclick = () => { w.hidden = true; done(); };
}
function howTo(it) {
  it.helped = true; const h = H.howTo(it), w = $('#why'); w.hidden = false;
  w.innerHTML = '<h3>How to do it</h3><ol>' + h.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' + (h.example ? '<p class="sk-ex">' + esc(h.example) + '</p>' : '') + go('Got it', 'gotit');
  S.speak(h.steps.join(' ')); $('#gotit').onclick = () => { w.hidden = true; };
}
function spot() { const d = document.createElement('div'), sp = W.screenOf('gap'); d.style.cssText = 'position:fixed;width:2px;height:2px;left:' + sp.x + 'px;top:' + sp.y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); return d; }

/* ---------- 4. the Great Gap crossed: the finale, then the end card ---------- */
function finale() {
  const cr = $('.sk-crys'); if (cr) cr.hidden = true;   /* the market line names the crystals; on a phone the chip sat on its last word */
  const run = R; W.storm(false); W.shot('finale'); W.finale(R.crystals); MUSIC.play(null); SFX.summit();
  $('#card').innerHTML = '<div class="sk-intro">' + bubble(['You reached the market!', R.crystals ? 'Your ' + R.crystals + ' crystals light the lamps.' : 'The villagers cross your road!']) + '</div>';
  $('#panel').innerHTML = '';
  S.speak('You reached the market! ' + (R.crystals ? 'Your crystals light the lamps.' : 'The villagers cross your road!'));
  setTimeout(() => { if (R === run) finish(); }, 7500);
}
const BAND = () => matchMedia('(max-width:700px)').matches ? 0.56 : 0.5;   /* G-SKY 3: a phone sets the deck a little lower, clear of the banner, where the open band has room */   /* where the deck sits: the middle of the open band between the card and the keypad */
let FROM = false;   /* true: opened by a lesson (games/half.js); 'on' after the bridge line */
function backToLesson() { try { S.speak(''); if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {} window.parent.postMessage('half-done', location.origin); }
function finish() {
  unpause();
  const r = R; R = null; cur = null; armed = false;
  const n = RUN, ok = r.right, stars = ok >= 19 ? 3 : ok >= PASS ? 2 : 1, pass = ok >= PASS, old = P.lv[r.lv] || {}, L = B.level(r.lv);
  const before = GEAR.filter(g => has(g.id)).map(g => g.id), chWas = chDone(B.level(r.lv).ch);
  const crysBest = r.crystals > (old.crys || 0) && (old.runs || 0) > 0;   /* G-SKY 2: a crystal record per road, a reason to run it again */
  P.lv[r.lv] = { pass: old.pass || pass, best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, stars), runs: (old.runs || 0) + 1, crys: Math.max(old.crys || 0, r.crystals) };
  { const pc = r.pace.slice().sort((x, y) => x - y); P.log = (P.log || []).concat([{ at: Date.now(), lv: r.lv, n: r.pace.length, right: ok, secs: Math.round((performance.now() - r.t0) / 1000),
      paceMed: pc.length ? pc[Math.floor(pc.length / 2)] : 0, idle: r.idle, replay: (old.runs || 0) > 0, crystals: r.crystals, dash: r.dash || null }]).slice(-12); }   /* MEASURE */
  if (pass && P.miss[r.lv]) P.miss[r.lv] = Math.max(0, P.miss[r.lv] - 2);
  const got = GEAR.filter(g => has(g.id) && before.indexOf(g.id) < 0), win = pass, chNow = !chWas && chDone(L.ch) && CHSTORY[L.ch] ? CHSTORY[L.ch][1] : '';   /* M4: the chapter's payoff line when its last road opens */
  const html = '<h2>' + (pass ? 'The road is open!' : 'Good building!') + '</h2>' + S.finish(stars).replace(' on the Right first time', ' of ' + n + ' beams right the first time') +   /* rev5: one plain count, said once */
    '<p class="sk-res">' + (r.best >= 5 ? 'Best: ' + r.best + ' in a row · ' : '') + '<img src="/pics/game-crystal-flat.webp" alt="crystals" class="sk-crysi"> ' + r.crystals + (crysBest ? ' · New crystal record!' : old.crys ? ' · Record: ' + Math.max(old.crys, r.crystals) : '') + '</p>' +
    (r.mis ? '<p class="sk-res">🎯 ' + esc(r.mis.say) + (r.misDone ? ': mission done!' : ': ' + Math.min(r.mis.n, r.mis.of(r)) + ' of ' + r.mis.n) + (r.boosts ? ' · 🚀 boosts fired: ' + r.boosts : '') + '</p>' : '') +
    (pass ? '' : '<p class="sk-res2">' + 'Get ' + PASS + ' of ' + n + ' to open the road. Try again!' + '</p>') +
    got.map(g => '<div class="sk-newgear"><small>New gear</small><b>' + esc(g.name) + '</b><span>' + esc(g.what) + '</span></div>').join('');
  const say = pass ? 'The road is open! ' + got.map(g => 'New gear: ' + g.name + '.').join(' ') : 'Good building! Get ' + PASS + ' right to open the road. Try again!';
  save(); W.upgrades(gear());
  /* GSHARED (GKIT.payoff): the road shown open with its villagers, the stars, one voice line; then the end card */
  const pl = chNow || (pass ? (CHMID[L.ch] || 'The road is open! The villagers can cross.') : 'Good building! Try again to open the road.');
  const cp = chNow && CHPIC[L.ch];
  GKIT.payoff({ phone: cp ? PAYX[L.ch] : null, bg: cp ? cp[0] : pass ? '/pics/game-sky-open-2.webp' : '/pics/game-sky-dusk-1.webp', alt: cp ? cp[1] : pass ? 'Villagers wave across to the bridge builder' : 'Floating islands in the dusk sky', line: pl, stars: stars, go: 'Next', onDone: endCard });
  function endCard() {
  if (FROM) {   /* from a lesson: the gold button takes him back to it; he may play on first */
    ui.innerHTML = '<div class="sk-end"><div class="sk-endcard">' + html + '<div class="sk-endbtns">' + go('Back to the lesson') + '<button class="sk-plain" id="tomap">' + (win ? 'Play on' : 'Try again') + '</button></div></div></div>';
    S.speak(say); $('#go').onclick = backToLesson;
    $('#tomap').onclick = () => { if (!win) return start(r.lv); const nx = B.levels.find(l => l.skill === L.skill && !passed(l.id)); start((nx || nextLevel()).id); };
    return;
  }
  ui.innerHTML = '<div class="sk-end"><div class="sk-endcard">' + html + '<div class="sk-endbtns">' + go(win ? 'Next road' : 'Try again') + '<button class="sk-plain" id="tomap">The map</button></div></div></div>';
  S.speak(say);
  $('#go').onclick = () => win ? start(nextLevel().id) : start(r.lv);
  $('#tomap').onclick = map;
  }
}

/* ---------- G-SKY 2, THE SKY DASH: he runs every crossing himself (jump, sprint); doing nothing still walks him over ---------- */
const TOUCH = matchMedia('(pointer: coarse)').matches;
const BUMP = ['Oof! A stone! Jump it next time.', 'Bonk! The stone won! Next time, jump!', 'Whoa! Reb Ezra says: “Hop over the stones, not into them!”', 'Oops! That stone had places to go!'];
const HUP = ['Hup!', 'Over it!', 'Nice jump!', 'Hop!'];
/* G-SKY 3: the hot wind (world.js dash.heat): at a streak of clears two stones roll together. Lines vary, never about a wrong answer. */
const STONE2 = ['Two stones! One big jump!', 'The wind sends two! Jump high!', 'Here come two at once!', 'Double trouble! Jump!'], TWO = ['Double hup!', 'Over both!', 'Two at once!', 'Sky high!'];
function dashEvent(ev) {
  if (!R) return;
  R.dash = R.dash || { c: 0, b: 0, j: 0 };
  if (ev === 'catch') { R.crystals++; P.crystals++; R.dash.c++; hud(); }
  else if (ev === 'clear') { R.dash.j++; trickPop(HUP[R.dash.j % HUP.length]); }
  else if (ev === 'clear2') { R.dash.j += 2; R.dash.two = (R.dash.two || 0) + 1; trickPop(TWO[R.dash.two % TWO.length]); }   /* G-SKY 3: both stones in one jump */
  else if (ev === 'stone2') banner(pickLine(STONE2));
  else if (ev === 'bump') { R.dash.b++; banner(pickLine(BUMP)); }
  if (ev === 'catch' || ev === 'clear' || ev === 'clear2') missionCheck();
  if (ev === 'stone' && (!P.stoneSeen || (PRE && !R.stoneSaid))) { P.stoneSeen = 1; R.stoneSaid = 1; save(); banner(TOUCH ? 'A stone is rolling at you! Tap the sky to jump!' : 'A stone is rolling at you! Press Space to jump!'); }
}
const NOJUMP = 'button, a, input, select, textarea, .sk-card, #panel, .sk-end, .sk-title, .sk-map, .gk-payoff, .sk-pause, .sk-tools';
let holdT = 0;
addEventListener('pointerdown', e => { if (!W || PZ || !W.crossing() || (e.target.closest && e.target.closest(NOJUMP))) return; W.jump(); clearTimeout(holdT); holdT = setTimeout(() => W.sprint(1), 400); });   /* review sky-dash-rev1: a slow tap is a jump, only a real hold sprints */
addEventListener('pointerup', () => { clearTimeout(holdT); if (W) W.sprint(0); });
addEventListener('pointercancel', () => { clearTimeout(holdT); if (W) W.sprint(0); });
addEventListener('keydown', e => { if (!W || !W.crossing()) return;
  if (e.key === ' ' && document.activeElement && document.activeElement.closest && document.activeElement.closest('button')) return;   /* review sky-dash-rev1: Space on a focused button presses it */
  if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { if (!e.repeat) W.jump(); e.preventDefault(); }
  else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { W.sprint(1); e.preventDefault(); }
  else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { W.sprint(-1); e.preventDefault(); } });
addEventListener('keyup', e => { if (W && /^(ArrowRight|ArrowLeft|d|D|a|A)$/.test(e.key)) W.sprint(0); });

/* ---------- GAMES 2.0 (G-SKY, 2026-12-24): Pause, the banked Sky Boost, road missions ----------
   HoS 2026-12-23: one obvious Pause / Take a break (time stops, exact resume, no points from it); a speed reward is banked and fired by him,
   never automatic and never in his answer time; changing missions and earned abilities. */
const BOOSTMAX = 3;
function chargeBoost() { if ((P.boost || 0) >= BOOSTMAX) return; P.boost = (P.boost || 0) + 1; R.charged++; const b = $('#boost');
  if (!P.boostSeen) { P.boostSeen = 1; banner(TOUCH ? 'Quick and right: a Sky Boost! Tap 🚀 on a bridge to fire it.' : 'Quick and right: a Sky Boost! Press B on a bridge to fire it.'); }
  setTimeout(() => { hud(); const n = $('#boost'); if (n) { n.classList.remove('up'); void n.offsetWidth; n.classList.add('up'); } }, 470); }
function useBoost(level) { P.boost = Math.max(0, (P.boost || 0) - 1); R.boosts++; SFX.whoosh(); if (level === 2) { W.burst && W.burst(false); banner('DOUBLE BOOST!'); } else banner(pickLine(BOOSTED)); save(); hud(); missionCheck(); }
const BOOSTED = ['Sky Boost! Zoom!', 'Boost! Hold on to your hat!', 'Whoosh! Sky Boost!', 'Rocket legs! Go!'];
function fireBoost() {
  if (PZ || !R || !(P.boost > 0) || R.fix) return;
  if (W.crossing()) { const lv = W.boost(); if (lv) useBoost(lv); return; }
  if (!R.boostArm) { R.boostArm = true; banner('Boost ready! It fires on your next bridge.'); hud(); }   /* fired while he thinks: it waits for the crossing, never his answer time */
}
/* missions: one short goal a road, a different one each time he plays (replay changes); done = one more Sky Boost. Optional, nothing lost. */
const MISSIONS = [
  { id: 'stones', say: 'Jump 5 stones', n: 5, of: r => (r.dash ? r.dash.j : 0) },
  { id: 'crys', say: 'Catch 25 crystals', n: 25, of: r => r.crystals },
  { id: 'quick', say: 'Charge 3 boosts', n: 3, of: r => r.charged },
  { id: 'row', say: 'Build 6 right in a row', n: 6, of: r => r.best },
  { id: 'fire', say: 'Fire 2 boosts', n: 2, of: r => r.boosts }
];
function pickMission(id) { const k = (P.mn || 0); P.mn = k + 1; return MISSIONS[(k + B.levels.findIndex(l => l.id === id)) % MISSIONS.length]; }
function missionCheck() { if (!R || !R.mis || R.misDone) return; if (R.mis.of(R) < R.mis.n) return hud();
  R.misDone = true; P.mis = (P.mis || 0) + 1; P.misBy = P.misBy || {}; P.misBy[R.mis.id] = (P.misBy[R.mis.id] || 0) + 1; save();
  setTimeout(() => { if (!R) return; banner('Mission done! ' + R.mis.say + '. A Sky Boost for you!'); W.burst && W.burst(true); SFX.sparkle(); if ((P.boost || 0) < BOOSTMAX) { P.boost = (P.boost || 0) + 1; save(); } hud(); }, 900); }
function stageClear(k) { if (!R) return; const got = R.sgRight[k] >= 4; W.burst && W.burst(true); SFX.sparkle();
  if (got && (P.boost || 0) < BOOSTMAX) { P.boost = (P.boost || 0) + 1; save(); setTimeout(() => { if (R) banner('Stage ' + (k + 1) + ' clear! ' + R.sgRight[k] + ' right the first time: a Sky Boost!'); hud(); }, 2700); } }
let PZ = null;
function unpause() { if (!PZ) return; const mu = PZ.music; PZ = null; const d = $('.sk-pause'); if (d) d.remove(); if (W) W.pause(false); MUSIC.play(mu); }
function pause(on) {
  if (!R || !$('.sk-run') || !!PZ === !!on) return;
  if (on) { PZ = { at: performance.now(), later: null, music: MUSIC.now() }; if (cur) cur.paused = true; W.pause(true); W.sprint(0);
    try { S.speak(''); if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {} MUSIC.play(null);
    const d = document.createElement('div'); d.className = 'sk-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Paused');
    d.innerHTML = '<div><h3>Paused</h3><p>Take a break. Your bridge waits right here.</p><button class="st-go" id="pzgo">Keep going</button></div>';
    document.body.appendChild(d); $('#pzgo').onclick = () => pause(false); try { $('#pzgo').focus({ preventScroll: true }); } catch (e) {} return; }
  const gap = performance.now() - PZ.at, later = PZ.later, mu = PZ.music; PZ = null;
  askedAt += gap; if (R) R.t0 += gap;   /* the break is not his thinking time (pace log), and it earns nothing */
  const d = $('.sk-pause'); if (d) d.remove(); W.pause(false); MUSIC.play(mu); if (later) later();
}
addEventListener('keydown', e => {
  if (PZ) { if (e.key === 'p' || e.key === 'P' || e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pause(false); } else if (e.key !== 'Tab') e.preventDefault(); e.stopImmediatePropagation(); return; }
  if (!R || !$('.sk-run')) return;
  if (e.key === 'p' || e.key === 'P') { e.preventDefault(); e.stopImmediatePropagation(); pause(true); }
  else if ((e.key === 'b' || e.key === 'B') && !e.repeat) { e.preventDefault(); e.stopImmediatePropagation(); fireBoost(); }
}, true);
document.addEventListener('visibilitychange', () => { if (document.hidden && R && !PZ) pause(true); });

/* ---------- K1-SKY: THE PRE-READER ROAD (K1-GAME-OVERHAUL.md lane 4; cold look docs/v2-all/k1-audition/SKY-BRIDGES.md) ----------
   Meir 2026-12-25: "a child learning ABC cannot be assumed to read any instructions. First grade may be functioning at kindergarten level."
   On the K and Grade 1 rungs (?skill=MATH.*.L01/L02, the g1-math lessons that open Sky Bridges) or with ?pre=1 (?pre=0 turns it off):
   - the road waits for his first tap (a browser says nothing before one), then ONE short line, said to its end before the first fact;
   - WATCH ME (his first road on this device, and after two misses in a row): Reb Ezra says the fact, a hand presses the digits and Build,
     the beam lands, "2 plus 8 is 10. The beam fits!". His keys and taps do nothing while it shows. Not scored, not paid, not sent;
   - TOGETHER: a new fact, the hand on the empty answer, how to answer said aloud; the number is his. A wrong beam costs nothing: it falls, the
     right number shows and he builds it (the hand on its digits). Not scored, not paid, not sent;
   - then his own bridges, scored and sent exactly as for every boy;
   - how to answer is said with every new kind of turn (type and Build; tap the beam; tap the friend; It fits or Fix it) and again with
     the fact every 12 s while he waits; the jump lines (crystals, stones) are said too. The math is never said for him. */
let PRE = false;
function preMath(t) { return sayMath(t).replace(/ \+ /g, ' plus ').replace(/ = /g, ' is ').replace(/\s+/g, ' ').trim(); }   /* said as words: 7 plus 9 is 16 */
const dot = (t) => /[.?!]$/.test(String(t).trim()) ? String(t).trim() : String(t).trim() + '.';
const PREHOW = { type: TOUCH ? 'Tap the number. Then tap Build.' : 'Type the number. Then press Enter, or tap Build.', pick: 'Tap the beam that fits.', who: 'Tap the friend who is right.', check: 'Tap It fits, or Fix it.' };
function preAsk(say, again) {   /* the fact, and how to answer the first time this kind of turn comes on this road (and on the ear button) */
  if (!PRE || !R) return say; const mv = R.fix ? 'type' : R.move || 'type'; if (mv !== 'type') return say;   /* pick / who / check say how with their own line */
  R.howSaid = R.howSaid || {}; if (!again && R.howSaid[mv]) return say; R.howSaid[mv] = 1; return dot(say) + ' ' + PREHOW[mv];
}
function preChoiceSay(it, said) { R.howSaid = R.howSaid || {}; const first = !R.howSaid[R.move]; R.howSaid[R.move] = 1; if (first) preHand($('#panel'), 2600); return said + ' ' + PREHOW[R.move]; }
function preNudge(it, say) {   /* he waits: the fact and how to answer again, every 12 s, until he types or taps */
  const s0 = seq, run = R, tick = () => { if (R !== run || seq !== s0 || !armed || cur !== it || PZ) return; if (!inp && !R.fix && !(window.speechSynthesis && speechSynthesis.speaking && !S.mute)) S.speak(dot(say) + ' ' + PREHOW[R.move || 'type']); setTimeout(tick, 12000); };
  setTimeout(tick, 12000);
}
const preJump = () => TOUCH ? 'Tap the sky to jump!' : 'Press Space to jump!';
function preJumpLine(t) {   /* REV-K1-SKY MUST-1: what to DO comes first, in a few words; the fact waits for the line to end (preSay) */
  t = String(t || ''); const A = preJump();
  if (/^Mission done/.test(t)) return t;
  if (/stone is rolling/i.test(t)) return A + ' A stone is coming!';
  if (/^Crystals on your bridge/.test(t)) return A + ' Jump for the crystals!';
  if (BUMP.includes(t)) return 'A stone got you! Next time, ' + A.charAt(0).toLowerCase() + A.slice(1);
  if (/Wobble/.test(t)) return A + ' Jump for the island!';
  if (STONE2.includes(t)) return A + ' Two stones! Jump high!';
  return A + ' ' + t.replace(/(Press Space|Tap the sky)[^.!]*[.!]\s*/g, '').trim();
}
function preSay(it, t) {   /* a fact or how-to on the pre road: after the line he is hearing (a jump line), never over it */
  if (!PRE) return S.speak(t); const s0 = seq; S.whenQuiet(() => { if (cur === it && seq === s0 && armed) S.speak(t); }, 0, 9000);
}
const PREMIS = { stones: 'jump over 5 stones', crys: 'catch 25 crystals', quick: 'charge 3 boosts', row: 'build 6 right in a row', fire: 'fire 2 boosts' };
function preMission(done) {   /* REV-K1-SKY SHOULD-1: the road's mission, said once, with the hand on its chip */
  const run = R; if (!R || !R.mis || R.misSaid || R.misDone) return done(); R.misSaid = 1;
  const chip = $('.sk-mis'), line = 'Your mission: ' + (PREMIS[R.mis.id] || R.mis.say.toLowerCase()) + '.' + (R.mis.id === 'stones' ? ' ' + preJump() : '');
  if (chip) preHand(chip, 4000);
  S.whenQuiet(() => { if (R !== run) return; S.speakThen(line, () => { if (R !== run) return; preHand(null); done(); }, { min: 1500 }); }, 0, 8000);
}
function preTell(t) {   /* a banner that asks him to DO something: action first, queued after the line playing */
  t = preJumpLine(t); if (S.mute || !window.speechSynthesis) return;
  try { const vs = speechSynthesis.getVoices(); if (!vs.length) return; const u = new SpeechSynthesisUtterance(t), v = vs.find(v => /en-US/.test(v.lang) && /Google|Natural|Male/.test(v.name)) || vs.find(v => /^en/.test(v.lang)); u.rate = 0.92; if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {}
}
let handOn = null, handRaf = 0, handT = 0;
function preHand(el, ms) {   /* a hand over a button (or the keypad); null takes it away; ms: away by itself after that */
  handOn = el; clearTimeout(handT); let h = $('#skhand');
  if (!el) { if (h) h.remove(); if (handRaf) cancelAnimationFrame(handRaf); handRaf = 0; return; }
  if (!h) { h = document.createElement('div'); h.id = 'skhand'; h.className = 'sk-hand tap'; h.setAttribute('aria-hidden', 'true'); document.body.appendChild(h); }
  const tick = () => { const hh = $('#skhand'); if (!hh || !handOn) { handRaf = 0; return; }
    if (handOn.isConnected) { const r = handOn.getBoundingClientRect(); hh.style.left = Math.round(r.left + r.width / 2) + 'px'; hh.style.top = Math.round(r.top + r.height * 0.55) + 'px'; hh.hidden = false; } else hh.hidden = true;
    handRaf = requestAnimationFrame(tick); };
  if (!handRaf) handRaf = requestAnimationFrame(tick);
  if (ms) handT = setTimeout(() => { if (handOn === el) preHand(null); }, ms);
}
function preStart(lines) {   /* the opening: his tap first, then one line said to its end */
  const run = R, first = !(P.pre && P.pre.seen), L = B.level(R.lv);
  const go1 = () => { if (R !== run) return; preHand(null); const line = (CHSTORY[L.ch] ? CHSTORY[L.ch][0] + ' ' : '') + 'Build each bridge the right length.';
    $('#card').innerHTML = '<div class="sk-intro">' + bubble([line]) + '</div>'; requestAnimationFrame(crysPlace); W.talk(); W.shot('wide'); MUSIC.play('game-music-play');
    S.speakThen(line, () => { if (R !== run) return; first ? preTeach(R.lv, () => preMission(() => next())) : preMission(() => next()); }, { min: 1200 }); };
  const act = navigator.userActivation;
  if (S.preTapped || (act && act.hasBeenActive)) return go1();
  $('#card').innerHTML = '<div class="sk-intro sk-pretap">' + go('🔊 Start', 'prego') + '</div>';
  const b = $('#prego'); preHand(b); try { b.focus(); } catch (e) {} b.onclick = () => { S.preTapped = 1; go1(); };
}
function preItem(lv, not) {   /* a new fact of this level, not one this road still asks */
  const L = B.level(lv), n = L.count, inRun = new Set(R.q.filter(x => x.lv === lv).map(x => x.i).concat(R.again.map(a => a.it.lv === lv ? a.it.i : -1)));
  let c = []; for (let j = 0; j < n; j++) if (!inRun.has(j) && j !== not && !(R.preUsed || []).includes(j)) c.push(j);
  if (!c.length) for (let j = 0; j < n; j++) if (j !== not) c.push(j);
  const j = c.length ? c[Math.floor(Math.random() * c.length)] : 0; (R.preUsed = R.preUsed || []).push(j); (R.preSeen = R.preSeen || []).push(lv + ':' + j);
  /* a fact shown or built together is never one of his own counted bridges later (as REV-K1-SNOW MUST-1): if it still waits in his road,
     that place gets another fact of the level he has not been shown, and it is not asked again */
  const left = new Set(R.q.slice(R.k).filter(x => x.lv === lv).map(x => x.i));
  for (let qi = R.k; qi < R.q.length; qi++) if (R.q[qi].lv === lv && R.q[qi].i === j) {
    const alt = []; for (let a = 0; a < n; a++) if (a !== j && !left.has(a) && !R.preUsed.includes(a)) alt.push(a);
    if (alt.length) { const a = alt[Math.floor(Math.random() * alt.length)]; left.add(a); R.q[qi] = Object.assign({}, R.q[qi], { i: a }); } else { R.q.splice(qi, 1); qi--; } }
  R.again = R.again.filter(a => !(a.it.lv === lv && a.it.i === j));
  return B.item(lv, j);
}
function preTeach(lv, then, again) {   /* Watch me, then Together, then his own */
  const w = preItem(lv);
  preBridge(w, 'watch', () => { P.pre = P.pre || {}; P.pre.seen = 1; P.pre.watch = (P.pre.watch || 0) + 1; save();
    preBridge(preItem(lv, w.i), 'together', then); }, again);
}
function preBridge(it, mode, done, again) {   /* one shown or shared bridge: a real gap on the road, never counted */
  if (!R || !it) { if (done) done(); return; }
  $('#why').hidden = true; it.pre = mode; it.preDone = done; cur = it; seq++; inp = ''; R.move = 'type';
  W.crystalNext(false); W.newGap(it, 'island'); W.storm(false); W.shot('gap');
  const sh = H.show(it), run = R, s0 = seq;
  $('#card').innerHTML = '<div class="sk-q"><span class="sk-premode">' + (mode === 'watch' ? '👀 Watch me' : '🤝 Together') + '</span><div class="sk-qt"><h2>' + sh.html.replace('{in}', '<span class="sk-slot" id="slot">?</span>') + '</h2></div>' +
    '<button class="sk-hear" id="hear" aria-label="Hear it again">🔊</button></div>'; requestAnimationFrame(crysPlace);
  panel(); armed = true; askedAt = performance.now(); W.wait(true);
  const lead = mode === 'watch' ? (again ? 'Let me show you. ' : 'Watch me. ') : 'Now you, with my help. ';
  $('#hear').onclick = () => S.speak(dot(sh.say) + (mode === 'watch' ? '' : ' ' + PREHOW.type));
  if (mode === 'watch') {
    S.speakThen(lead + dot(sh.say), () => { if (R !== run || seq !== s0) return;   /* the hand presses each digit, then Build */
      const ds = String(B.judge(it.lv, it.i, '').right).split(''); let k = 0;
      const step = () => { if (R !== run || seq !== s0) return;
        if (k < ds.length) { const b = document.querySelector('#panel .sk-key[data-k="' + ds[k] + '"]'); preHand(b); setTimeout(() => { if (R !== run || seq !== s0) return; key(ds[k], true); k++; setTimeout(step, 450); }, 650); return; }
        const sb = $('#send'); preHand(sb); setTimeout(() => { if (R !== run || seq !== s0) return; preHand(null); send(true); }, 750); };
      step(); }, { min: 900 });
  } else {
    S.speakThen(lead + dot(sh.say) + ' ' + PREHOW.type, () => {}, {}); preHand($('#slot'), 3500);   /* on the empty answer, never on a digit (a digit would read as a hint) */
    preNudge(it, sh.say);
  }
}
function preRight(it, fixed) {   /* the beam landed: say what happened, walk over, go on; nothing counted */
  const run = R, a = B.judge(it.lv, it.i, '').right, fact = H.fact ? preMath(H.fact(it, a)) : a;
  W.cheer(); SFX.sparkle && SFX.sparkle();
  const line = it.pre === 'watch' ? fact + '. The beam fits!' : fixed ? 'Yes! ' + a + '. Now you do it.' : 'Yes! ' + fact + '. Now you do it.';
  S.whenQuiet(() => { if (R !== run) return; S.speakThen(line, () => { if (R !== run) return; W.cross(() => { if (R === run && it.preDone) it.preDone(); }, true); }, { min: 1000 }); }, 0, 8000);   /* never over the line he is hearing */
}
function preMiss(it) {   /* Together, a wrong beam: it falls; the right number shows and he builds it (the hand on its digits); nothing counted */
  const a = String(B.judge(it.lv, it.i, '').right), short = Number(it.sent) < Number(a);
  R.fix = it; it.right = a; inp = ''; const sl = $('#slot'); if (sl) { sl.textContent = '?'; sl.classList.add('sk-fixing'); }
  panel(); armed = true; banner((short ? 'Too short! ' : 'Too long! ') + 'Type ' + a + '.', true);
  S.speak((short ? 'Too short! ' : 'Too long! ') + preMath(H.fact ? H.fact(it, a) : a) + '. Type ' + a + '.');
  preHand(document.querySelector('#panel .sk-key[data-k="' + a[0] + '"]'), 4000);
}

/* ---------- keys ---------- */
addEventListener('keydown', e => {
  if (!armed) return;
  if (cur && cur.pre === 'watch') { if (/^[0-9]$|^Enter$|^Backspace$/.test(e.key)) e.preventDefault(); return; }
  if (/^[0-9]$/.test(e.key)) { key(e.key); e.preventDefault(); }
  else if (e.key === 'Backspace') { key('⌫'); e.preventDefault(); }
  else if (e.key === 'Enter') { const s = $('#send'); if (s && !s.disabled) send(); }
});

(async function () {
  W = await createSky($('#world'));
  W.sounds({ tick: f => SFX.tick(f), thunk: SFX.thunk, fall: SFX.fall, thunder: SFX.thunder, chime: SFX.chime, step: SFX.step, creak: SFX.creak, boing: SFX.boing }); W.onTrick(trickPop); W.onDash(dashEvent);
  W.band = BAND();
  stormTimer = setInterval(stormTick, 400);
  window.__sky = { banner: t => banner(t), W, B, state: () => ({ seq, R, cur: cur && { lv: cur.lv, i: cur.i, op: cur.op, a: cur.a, b: cur.b, pre: cur.pre || '' }, armed, P, stage: S.state(), world: W.stats(), pre: PRE }), send, start, map, title, key, pause, fireBoost, answer: v => { if (!armed || (cur && cur.pre === 'watch')) return false;
    const bs = [...document.querySelectorAll('#panel [data-v]')];
    if (bs.length) { const b = bs.find(x => x.dataset.v === String(v)) || bs.find(x => !B.judge(cur.lv, cur.i, x.dataset.v).ok); b.click(); return true; }
    inp = ''; String(v).split('').forEach(key); send(); return true; } };
  const q = new URLSearchParams(location.search), rung = B.levels.filter(l => l.skill === q.get('skill') || (l.also || []).indexOf(q.get('skill')) >= 0);   /* the handoff from a 2.0 lesson (games/half.js) */
  FROM = q.get('from') === 'lesson' && window.parent !== window;
  PRE = q.get('pre') === '1' || (q.get('pre') !== '0' && /\.L0[12]\./.test(q.get('skill') || ''));   /* K1-SKY: K and Grade 1 rungs (MATH.*.L01/L02), or ?pre=1 */
  /* ?lv= one level or a list (C1,A2,A4): two map rows can share a skill code (MATH.OPS.L03.03), so a lesson may name its levels (PROMPT-V4 section 4) */
  const named = (q.get('lv') || '').split(',').map(x => B.level(x.trim())).filter(Boolean), pick = named.length ? named : rung;
  const want = pick.find(l => !passed(l.id)) || pick[0];   /* the first of his levels he has not built yet */
  if (want) { P.seen = true; save(); start(want.id); } else title();
})();
