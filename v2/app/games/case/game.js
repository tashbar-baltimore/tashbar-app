/* v2/app/games/case/game.js: THE CASE FILES 2.0, the game (HoS 2026-12-15: every game rebuilt in 2.0, real, immersive).
   Story: Lanternford, two weeks before Pesach. The tzedakah box is gone from the shul. He is the boy who helps Reb Tzvi, editor of the
   Lanternford Herald, read every sign, note, letter and page in town: one wrong mark can send the whole town the wrong way. Every document he
   cracks lights the next lantern down the street; a chapter's test pins its clue to the case board; in chapter 7 the last clue, a missing
   comma, closes the case (no thief: Reb Ephraim the gabbai moved the box to keep it safe).
   THE SKILL IS THE MOVE: he taps the very word that is wrong, stamps the mark, builds the word with letter blocks, seals the letter.
   PART TWO OF EVERY CORE SKILL (G00): one level per Writing and Language rung, Grade 2 to 8, in ladder order. A run COMPLEMENTS the lesson
   (How to do it and the examples are the lesson's words), REVIEWS (4 of 20 documents from levels he already passed, the most missed first),
   REINFORCES (a miss shows his document next to the fixed one, the one word lit, and the reason; that document comes back 2 later and a new
   one of the same rule 7 later). Money: the stage shows the server's rates as PREVIEW only. Right or wrong: only CASEBANK.judge says. */
import { createTown } from './world.js';
import { createChase } from './chase.js';
/* THE NOTE CHASE (G-CASE GAME LOOP FIRST, 2026-12-23; chase.js): every run is a chase down Lanternford after Reb Tzvi's runaway note.
   He steers and leaps past the street's critters; a note with three choices is three gateways he runs through (the gate IS his answer);
   a note where he finds the word slows them to a jog while he reads (no timer) and his right answer sends them dashing.
   ?walk=1 plays the earlier desk game (the "before", for the look and the older tests). */
const NOTE_CHASE = !/[?&]walk=1(&|$)/.test(location.search);
let W0 = null, CH = null, gateLane = null;
const chaseOn = () => !!(NOTE_CHASE && CH && CH.on);

const B = window.CASEBANK, H = window.CASEHELP, S = window.STAGE, esc = H.esc;
const KEY = 'case2', RUN = 20, REVIEW = 4, PASS = 17, BOSS = 10, BOSS_PASS = 9;

let P = load();
function load() { try { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, miss: {}, boss: {}, docs: 0, seen: false }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
const passed = id => !!(P.lv[id] && P.lv[id].pass);
const chLevels = ch => B.levels.filter(l => l.ch === ch && !l.lesson);   /* lesson levels (one per 2.0 lesson) open only from their lesson: never on the map or in a chapter test */
const chReady = ch => chLevels(ch).every(l => passed(l.id));      /* every level passed: the chapter test is open */
const chDone = ch => !!P.boss[ch];                                 /* the chapter test won: its clue is pinned */
function nextStep() {   /* the next thing on the case: a level, or a chapter test */
  for (const c of B.chapters) { const l = chLevels(c.id).find(l => !passed(l.id)); if (l) return { lv: l.id, ch: c.id }; if (!chDone(c.id)) return { boss: c.id, ch: c.id }; }
  return { done: true, ch: 'c7' };
}

/* sounds of the town (made in code) */
const SFX = (function () {
  function A() { if (S.mute) return null; try { S.ac = S.ac || new (window.AudioContext || window.webkitAudioContext)(); if (S.ac.state === 'suspended') S.ac.resume(); return S.ac; } catch (e) { return null; } }
  function thud(f, dur, vol) { const a = A(); if (!a) return; const b = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const s = a.createBufferSource(); s.buffer = b; const fl = a.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = f; const g = a.createGain(); g.gain.value = vol; s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(); }
  return { ac: A, stamp() { if (!SND.play('sfx-thunk', 0.55)) thud(520, 0.18, 0.7); }, tap() { thud(2400, 0.04, 0.25); }, paper() { if (!SND.play('sfx-paper-1', 0.3)) thud(5000, 0.12, 0.12); }, lamp(n) { const i = Math.min(n || 0, 14), st = 12 * Math.floor(i / 7) + [0, 2, 4, 5, 7, 9, 11][i % 7], rate = 0.5 * Math.pow(2, st / 12); SND.rates.push(+rate.toFixed(3)); if (!SND.play('sfx-bell-2', 0.32, rate)) S.tone([[880, .08, .07], [1320, .14, .06]]); },   /* each lantern rings one step higher: the street climbs as he lights it, 20 steps for 20 lanterns (GDIR Sound) */
    fizzle() { thud(900, 0.45, 0.3); SND.play('game-sfx-soft-miss', 0.5); later(() => SND.play('game-sfx-wind', 0.35), 250); } };   /* a miss: a soft puff and two falling notes, a little funny */
})();

/* GDIR change 2 (Sound, RULES 16-17): real sounds from the shared library (art/sounds, served at /sounds), never only made-up tones.
   The street has its own music: a sneaky tiptoe tune (mus-silly-think) that starts muffled and opens up, a little faster, as the lanterns
   light (the case gets closer); a chapter test plays tense guitars (mus-rock-think); the case closed plays the big winner music. */
/* Every sound the game plays, named in full: the build copies only '/sounds/<name>.mp3' written out like this (CASE-GDIR-2 review), and they are all fetched at the first tap so none plays late. */
const SOUNDS = ['/sounds/sfx-thunk.mp3', '/sounds/sfx-paper-1.mp3', '/sounds/game-sfx-soft-miss.mp3', '/sounds/game-sfx-wind.mp3', '/sounds/mus-rock-think.mp3', '/sounds/mus-silly-think.mp3',
  '/sounds/game-sfx-page.mp3', '/sounds/sfx-whoosh-2.mp3', '/sounds/mus-win-epic.mp3', '/sounds/game-jingle-chapter.mp3', '/sounds/game-sfx-sparkle.mp3', '/sounds/sfx-bell-2.mp3'];
const SND = (function () {
  const buf = {}, busy = {};
  function get(n) { const a = SFX.ac(); if (!a) return null; if (buf[n] || busy[n]) return buf[n] || null;
    busy[n] = fetch('/sounds/' + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => a.decodeAudioData(b)).then(d => { buf[n] = d; }, () => { buf[n] = null; }); return null; }
  function play(n, vol, rate) { const a = SFX.ac(); if (!a) return false; const b = get(n); if (!b) { if (busy[n] && buf[n] === undefined) busy[n].then(() => buf[n] && play(n, vol, rate)); return buf[n] === undefined; }
    const s = a.createBufferSource(), g = a.createGain(); s.buffer = b; s.playbackRate.value = rate || 1; g.gain.value = vol || 0.5; s.connect(g); g.connect(a.destination); s.start(); return true; }
  let mus = null, want = null, open = 0;
  function music(n, vol, loop) { want = n; if (mus) { const m = mus; mus = null; try { m.g.gain.setTargetAtTime(0, m.a.currentTime, 0.25); m.s.stop(m.a.currentTime + 1.2); } catch (e) {} }
    if (!n) return; const a = SFX.ac(); if (!a) return; const b = get(n);
    if (!b) { if (busy[n]) busy[n].then(() => { if (want === n && !mus) music(n, vol, loop); }); return; }
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; s.loop = loop !== false; f.type = 'lowpass'; f.frequency.value = 900 + open * 7000;
    s.playbackRate.value = 0.97 + open * 0.08; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(a.destination); s.start();
    mus = { a, s, f, g, vol: vol || 0.3 }; g.gain.setTargetAtTime(S.mute ? 0 : mus.vol, a.currentTime, 0.4); }
  /* k from 0 to 1: how close the case is in this run */
  function tension(k) { open = Math.max(0, Math.min(1, k)); if (!mus) return; const t = mus.a.currentTime; mus.f.frequency.setTargetAtTime(900 + open * 7000, t, 0.5); mus.s.playbackRate.setTargetAtTime(0.97 + open * 0.08, t, 0.8); }
  setInterval(() => { if (mus) mus.g.gain.setTargetAtTime(S.mute ? 0 : mus.vol, mus.a.currentTime, 0.1); }, 300);
  document.addEventListener('visibilitychange', () => { const a = SFX.ac(); if (a && !S.mute) { if (document.hidden) a.suspend(); else if (!PZ.on) a.resume(); } });
  ['sfx-thunk', 'sfx-whoosh-2', 'game-sfx-page', 'game-sfx-soft-miss', 'game-sfx-wind'].forEach(n => setTimeout(() => get(n), 50));
  function preload() { SOUNDS.forEach(u => get(u.slice(8, -4))); }
  const rates = [];   /* the bell's rate at each lantern, for the test */
  return { play, music, tension, get, preload, rates, state: () => ({ want, playing: !!mus, open, rates: rates.slice(-30), loaded: Object.keys(buf).filter(k => buf[k]) }) };
})();
const $ = s => document.querySelector(s), ui = $('#ui');
let W = null, R = null, cur = null, armed = false, seq = 0, inp = null;
/* G-CASE Games 2.0 (2026-12-24): PAUSE / TAKE A BREAK. Every game timer goes through later(), so a break holds each one with the
   time it had left; the town and the chase draw nothing while he rests (world.js reads window.__cfHold); the sound stops; keys and taps
   do not reach the note. "Keep going" (or Enter, Space, P, Escape) goes on from exactly there. A break earns nothing. */
const PZ = { on: false, live: [], at: 0 };
function later(fn, ms) { const t = { fn, left: ms || 0 }; PZ.live.push(t); arm(t); return t; }
function arm(t) { t.at = Date.now(); if (PZ.on) return; t.id = setTimeout(() => { const i = PZ.live.indexOf(t); if (i >= 0) PZ.live.splice(i, 1); t.fn(); }, t.left); }
function unlater(t) { if (!t || typeof t !== 'object') return; clearTimeout(t.id); const i = PZ.live.indexOf(t); if (i >= 0) PZ.live.splice(i, 1); }
function canPause() { return !!(R && ui.querySelector('.cf-run')); }
function pause(on) {
  on = !!on; if (on === PZ.on || (on && !canPause())) return;
  PZ.on = on; window.__cfHold = on; document.body.classList.toggle('cf-paused', on);
  const a = SFX.ac();
  if (on) { PZ.at = Date.now(); PZ.live.forEach(t => { clearTimeout(t.id); t.left = Math.max(0, t.left - (PZ.at - t.at)); });
    try { if (a) a.suspend(); } catch (e) {} try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    const c = document.createElement('div'); c.className = 'cf-pause'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-modal', 'true'); c.setAttribute('aria-label', 'Taking a break');
    c.innerHTML = '<div class="cf-pausecard"><b>Taking a break</b><p>The note waits right here.</p><button type="button" class="st-go" id="pzgo">Keep going</button></div>';
    document.body.appendChild(c); c.querySelector('#pzgo').onclick = () => pause(false); setTimeout(() => { const b = $('#pzgo'); if (b) b.focus(); }, 30); }
  else { const gone = Date.now() - PZ.at; if (R) { R.t0 += gone; R.lastIn = performance.now(); }
    const c = document.querySelector('.cf-pause'); if (c) c.remove();
    try { if (a && !S.mute && !document.hidden) a.resume(); } catch (e) {}
    PZ.live.forEach(arm); const b = $('#pz'); if (b) b.focus(); }
}
function pzBtn() { if ($('#pz')) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'cf-pz'; b.id = 'pz'; b.setAttribute('aria-label', 'Pause');
  b.innerHTML = '<i class="cf-pzi"></i>Pause'; b.onclick = () => pause(true); const r = ui.querySelector('.cf-run'); if (r) r.appendChild(b); }
addEventListener('keydown', e => {
  if (PZ.on) { if (e.key === 'Tab') { e.preventDefault(); const b = $('#pzgo'); if (b) b.focus(); }
    else if (['Escape', 'p', 'P', 'Enter', ' '].includes(e.key) && !e.repeat) { e.preventDefault(); pause(false); } else if (!e.ctrlKey && !e.metaKey) e.preventDefault();
    e.stopImmediatePropagation(); return; }
  if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && canPause()) { e.preventDefault(); e.stopImmediatePropagation(); pause(true); }
}, true);
['pointerdown', 'pointerup', 'touchstart', 'click'].forEach(ev => addEventListener(ev, e => { if (PZ.on && !(e.target.closest && e.target.closest('.cf-pause'))) { e.preventDefault(); e.stopImmediatePropagation(); } }, true));
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });
S.mount({ grower: { label: 'Lantern row', slots: RUN }, key: 'case' });
function go(label, id, dis) { return '<button class="st-go" id="' + (id || 'go') + '"' + (dis ? ' disabled' : '') + '>' + esc(label) + '</button>'; }
function bubble(lines) { return '<div class="cf-bubble"><b class="cf-who">Reb Tzvi</b>' + lines.map(l => '<p>' + esc(l) + '</p>').join('') + '</div>'; }
const stop = s => /[.?!]$/.test(s) ? s : s + '.';
const chName = ch => (B.chapters.find(c => c.id === ch) || {}).name || '';

/* ---------- 1. the opening ---------- */
function title() {
  stopChase();
  W.crew(true);
  W.setChapter('c1'); W.light(Math.min(20, P.docs)); W.shot('title');
  const first = !P.seen;
  const lines = first ? ['Two weeks before Pesach, the tzedakah box is gone from the shul!', 'I am Reb Tzvi of the Herald. Help me read every note in town. One wrong mark can fool everyone.']
    : ['Welcome back, detective!', 'The case is waiting.'];
  ui.innerHTML = '<div class="cf-title"><h1>The Case Files</h1><p class="cf-sub">Find the mistake. Crack the case.</p>' + (first ? '' : bubble(lines)) + go(first ? 'Start the case' : 'To the case board') + '</div>';
  if (!first) { S.speak(lines.join(' ')); W.talk(); }   /* the first time the story is shown, not read (GSHARED opening) */
  $('#go').onclick = () => { P.seen = true; save(); if (first) story(() => { const n = nextStep(); start(n.lv); }); else board(); };
}
/* The story SHOWN (GSHARED, GREAT-GAMES 1): three paintings that play by themselves, one voice line each, the first time only.
   Library paintings until the GAME-E4-3 story scenes come (then game-e4-story-open and the c1-c7 scenes take their place). */
/* GAME-E4-4 (G-CASE 2026-12-22): the dusk street and square of Lanternford (Reb Tzvi is painted in both; the boys in the square), replacing the sunny 1.0 stand-ins */
const PIC = { bridge: '/pics/game-e4-bridge.webp', shul: '/pics/kkriyah-shul.webp', street: '/pics/game-e4-story-street.webp', square: '/pics/game-e4-story-square.webp', market: '/pics/g1-market-square-bg.webp',
  tzvi: '/pics/game-e4-reb-tzvi.webp', boys: '/pics/game-e4-boys.webp', ephraim: '/pics/game-e4-reb-ephraim.webp', baker: '/pics/game-e4-baker.webp', clerk: '/pics/game-e4-clerk.webp', box: '/pics/game-e4-tzedakah-box.webp',
  /* GAME-E4-3 story paintings (came 2026-12-17; used from J5): the case opens on the empty shelf, each clue found shows its scene */
  open: '/pics/game-e4-story-open.webp', c1: '/pics/game-e4-story-c1.webp', c2: '/pics/game-e4-story-c2.webp', c3: '/pics/game-e4-story-c3.webp', c4: '/pics/game-e4-story-c4.webp',
  c5: '/pics/game-e4-story-c5.webp', c6: '/pics/game-e4-story-c6.webp', c7: '/pics/game-e4-story-c7.webp' };
const WHO = { tzvi: 'Reb Tzvi of the Herald', boys: 'Avi and Dov', ephraim: 'Reb Ephraim the gabbai', baker: 'The baker', clerk: 'The post office clerk', box: 'The tzedakah box' };
const who = (k, side, h) => ({ pic: PIC[k], alt: WHO[k], side: side, h: h || 60 });
function story(done) {
  if (!window.GKIT) return done();
  ui.innerHTML = ''; W.shot('title');
  GKIT.opening({ title: 'The Case Files', music: 'mus-silly-think',
    scenes: [
      { bg: PIC.open, alt: 'Reb Tzvi and the boys point at the empty place on the shul shelf', line: 'Two weeks before Pesach, the shul’s tzedakah box is gone!', who: [] },
      { bg: PIC.street, alt: 'Reb Tzvi peeks at a note on a door in a lantern-lit street', line: 'Reb Tzvi of the Herald reads every note in town.', who: [] },
      { bg: PIC.square, alt: 'Reb Tzvi and Avi and Dov at the notice board in the town square at dusk', line: 'One wrong mark can fool everyone. Help us find it!', who: [] }],
    onDone: () => { GKIT.music.play(null); done(); } });
}
/* the payoff SHOWN on a win: the place, the people of that chapter walk in and cheer, one line, the stars (GSHARED 4) */
const STORYALT = { c1: 'The baker points down the misty street where a cart takes a box away', c2: 'The clerk holds a sealed letter and points at Town Hall',
  c3: 'Two townsmen tell Reb Tzvi what they saw', c4: 'A councilman raises a calm hand at Town Hall', c5: 'Townsmen look relieved by the notice board',
  c6: 'The Rav hands Reb Tzvi an old iron key', c7: 'Reb Ephraim holds up the tzedakah box, full; everyone cheers' };
/* the dusk street already shows Reb Tzvi and the square shows all three, so only the people NOT painted in walk in (never one person twice) */
const PAY = { c1: ['street', 'baker', 'boys'], c2: ['street', 'clerk', 'boys'], c3: ['street', null, 'boys'], c4: ['square', null, null], c5: ['street', null, 'boys'], c6: ['shul', 'ephraim', 'boys'], c7: ['bridge', null, 'boys'] };   /* c7: the painted Lantern Bridge, Reb Ephraim already on it (GAME-E4-4) */
function payoff(ch, line, stars, closed, then, clue) {
  if (!window.GKIT) return then();
  /* a clue found (or the case closed) shows that chapter's story painting: the people are in it, so no cut-outs walk in */
  if (clue || closed) return GKIT.payoff({ bg: PIC[closed ? 'c7' : ch] || PIC.shul, alt: STORYALT[closed ? 'c7' : ch] || 'Lanternford', who: [], line: line, stars: stars, go: 'Next', jingle: closed ? 'game-sfx-sparkle' : 'game-jingle-chapter', onDone: then });
  const p = PAY[ch] || PAY.c1, ppl = closed ? [who('boys', 'left', 52), who('ephraim', 'right', 64)] : [p[1] && who(p[1], 'left', 62), p[2] && who(p[2], 'right', 50)].filter(Boolean);
  GKIT.payoff({ bg: PIC[closed ? 'shul' : p[0]], alt: 'Lanternford', who: ppl, line: line, stars: stars, go: 'Next', jingle: closed ? 'game-sfx-sparkle' : 'game-jingle-chapter', onDone: then });
}
/* /sounds/game-sfx-sparkle.mp3 /sounds/game-jingle-chapter.mp3 /sounds/game-sfx-soft-miss.mp3 (the kit's sounds, named in full for the build) */

/* ---------- 2. the case board: seven places in town, their clues ---------- */
function board() {
  stopChase();
  W.crew(true);
  const nx = nextStep(); W.setChapter(nx.ch); W.light(0); W.shot('end'); S.speak('');
  const cards = B.chapters.map((c, i) => {
    const ls = chLevels(c.id), done = chDone(c.id), open = i === 0 || chDone(B.chapters[i - 1].id) || ls.some(l => passed(l.id)), here = nx.ch === c.id;
    const pins = ls.map(l => { const st = P.lv[l.id] || {}; const can = passed(l.id) || l.id === nx.lv || (open && ls.indexOf(l) === 0) || (ls.indexOf(l) > 0 && passed(ls[ls.indexOf(l) - 1].id));
      return '<button class="cf-lvl' + (passed(l.id) ? ' ok' : '') + (l.id === nx.lv ? ' here' : '') + '" data-lv="' + l.id + '"' + (can ? '' : ' disabled') + '><span>' + esc(l.name) + '</span><i>' + (st.stars ? '★'.repeat(st.stars) : '') + '</i></button>'; }).join('');
    return '<div class="cf-place' + (done ? ' done' : '') + (here ? ' here' : '') + (open ? '' : ' shut') + '"><h3><small>' + (i + 1) + '</small>' + esc(c.name) + '</h3>' +
      (done ? '<p class="cf-clue">' + esc(H.CLUE[c.id]) + '</p>' : '') + (open ? '<div class="cf-lvls">' + pins + '</div>' : '<p class="cf-lock">Crack ' + esc(B.chapters[i - 1].name) + ' first.</p>') +
      (open && chReady(c.id) && !done && c.id !== nx.boss ? '<button class="cf-bossbtn" data-boss="' + c.id + '">Crack the clue!</button>' : '') + '</div>';
  }).join('');
  const say = nx.done ? 'Case closed! You can play any place again.' : nx.boss ? 'Every note at ' + chName(nx.ch) + ' is read. Now crack the clue!' : 'Next: ' + chName(nx.ch) + '. ' + stop(B.level(nx.lv).name);
  ui.innerHTML = '<div class="cf-boardpage"><div class="cf-boardtop">' + bubble([say]) + go(nx.done ? 'Play again' : nx.boss ? 'Crack the clue!' : 'Go') + '</div><div class="cf-board">' + cards + '</div></div>';
  S.speak(say);
  $('#go').onclick = () => nx.done ? start('Z1') : nx.boss ? start(null, nx.boss) : start(nx.lv);
  ui.querySelectorAll('.cf-lvl').forEach(b => b.onclick = () => start(b.dataset.lv));
  ui.querySelectorAll('.cf-bossbtn').forEach(b => b.onclick = () => start(null, b.dataset.boss));
}

/* ---------- 3. a run of documents ---------- */
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/* CHAZARA OVER DAYS (MONDAY 8, 12-22): the review notes in a run favour the skills he missed AND the ones he has not read for days
   (1 day +1, 3 days +3, 2 weeks +6), so an old skill comes back in a fast run, never as a lesson screen */
function today() { return Math.floor(Date.now() / 864e5); }
function gapW(id) { const d = P.when && P.when[id] != null ? today() - P.when[id] : 3; return d >= 14 ? 6 : d >= 3 ? 3 : d >= 1 ? 1 : 0; }
function pickRun(lv, boss) {
  const q = [], used = new Set(), pick = id => { const n = B.level(id).count; let i = 0; for (let t = 0; t < 40; t++) { i = Math.floor(Math.random() * n); if (!used.has(id + ':' + i)) break; } used.add(id + ':' + i); return { lv: id, i }; };   /* never the same document twice in a run */
  if (boss) { const ids = chLevels(boss).map(l => l.id); for (let k = 0; k < BOSS; k++) q.push(pick(ids[k % ids.length])); return shuffle(q); }
  const L = B.level(lv), prev = B.levels.slice(0, L.n).filter(l => !!l.lesson === !!L.lesson && (passed(l.id) || (L.lesson && l.id.charAt(1) === lv.charAt(1)))), nRev = prev.length ? REVIEW : 0;   /* ingredient 11 f: a boy fresh from a lesson still gets his grade's earlier lessons mixed in */
  for (let k = 0; k < RUN - nRev; k++) q.push(pick(lv));
  if (L.lesson) { const rank = { pick: 0, fix: 1, spot: 2, multi: 3 }, rk = c => { const r = rank[B.reveal(c.lv, c.i).kind]; return r === undefined ? 1 : r; };   /* ingredient 11 e: the run climbs: choose, then fix, then find it yourself, then many at once */
    q.sort((a, b) => rk(a) - rk(b)); }
  for (let k = 0; k < nRev; k++) { const w = prev.map(l => ({ l, w: 1 + (P.miss[l.id] || 0) * 3 + gapW(l.id) })), tot = w.reduce((a, b) => a + b.w, 0); let r = Math.random() * tot, pk = w[0].l;
    for (const x of w) { r -= x.w; if (r <= 0) { pk = x.l; break; } } q.splice(3 + k * 4, 0, Object.assign(pick(pk.id), { review: true })); }
  return q.slice(0, RUN);
}
function start(id, boss) {
  const ch = boss || B.level(id).ch, n = boss ? BOSS : RUN; armed = false; cur = null; inp = null;
  R = { lv: id, boss: boss || null, ch, q: pickRun(id, boss), deal: Math.floor(Math.random() * 1e9), k: 0, right: 0, again: [], streak: 0, best: 0, t0: Date.now(), mist: {}, teach: null, pace: [], idle: 0, lastIn: performance.now() };
  P.plays = P.plays || {}; const pk = id || 'boss-' + boss; P.plays[pk] = (P.plays[pk] || 0) + 1;   /* replays: how often he chose to play it again */
  S.mount({ grower: { label: boss ? 'Clue board' : 'Lantern row', slots: n }, key: 'case' });
  W.setChapter(ch); W.light(0); W.shot('walk');
  SND.preload(); W.dark(0); W.chase(false, true); W.pace(0); SND.tension(0); SND.music(boss ? 'mus-rock-think' : 'mus-silly-think', boss ? 0.22 : 0.3);
  ui.innerHTML = '<img class="cf-host cf-host-l" id="hostT" src="' + PIC.tzvi + '" alt="Reb Tzvi"><img class="cf-host cf-host-r" id="hostB" src="' + PIC.boys + '" alt="Avi and Dov"><div class="cf-run"><div id="hud"></div><div class="cf-case" id="case"></div><div class="cf-desk" id="desk"></div><div class="cf-why" id="why" hidden></div></div>'; pzBtn();
  hud(); caseStrip();
  W.crew(!matchMedia('(min-width:1101px)').matches);
  const st = H.STORY[ch], lines = boss ? [st[0] + ': crack the clue!', 'Get ' + BOSS_PASS + ' of ' + BOSS + ' right. Only one slip, or the trail goes cold!'] : [st[0] + '. ' + st[1], 'Today: ' + stop(B.level(id).name)];
  if (FROM === true) { FROM = 'on'; lines.unshift('You learned it in the lesson. Now use it on the case!'); }
  $('#desk').innerHTML = '<div class="cf-intro">' + bubble(lines) + '</div>';
  S.speak(lines.join(' ')); W.talk();
  const run = R;
  if (NOTE_CHASE && CH) { ui.classList.add('cf-chase'); document.body.classList.add('cf-chasing'); W0.alt(CH); CH.begin(ch); R.chase = true;
    const touch = matchMedia('(pointer:coarse)').matches; later(() => { if (R === run) caseStrip(touch ? 'Swipe or tap a side to steer. Swipe up to jump. Catch my note!' : 'Steer with \u2190 \u2192. Jump with Space. Catch my note!', true); }, 2600);
    later(() => { if (R !== run) return; $('#desk').innerHTML = ''; CH.section(() => { if (R === run) next(); }, 0); }, 3000); return; }
  later(() => { if (R === run) next(); }, 3000);
}
/* the case stays on screen while he reads: the clues pinned so far, the place, and now and then a word from Reb Tzvi (CASE-1 review) */
/* every 4 first-try right documents he finds a note for the case (5 in a run): the case grows on screen, not once a chapter (CASE-1-FIX) */
/* a witness per place who has a picture; Town Hall, the Herald and the Print Shop get theirs when GAME-E4-3 brings the townsmen */
/* G-CASE: chapters 3 and 4 get witnesses too, from library cut-outs of unnamed townsmen (no cast character from another game):
   /pics/game-harbour-men-group.webp (the men by the Herald) /pics/game-harbour-docker.webp (a porter at Town Hall). Each line only teases its chapter's clue. */
const WITNESS = { c1: ['baker', 'The baker', 'I saw something at dawn. Keep reading!'], c2: ['clerk', 'The clerk', 'A letter came this morning. Keep reading!'],
  c3: ['/pics/game-harbour-men-group.webp', 'The men by the Herald', 'We saw someone near that cart! Keep reading!', 1100 / 803, 1.9],
  c4: ['/pics/game-harbour-docker.webp', 'The porter', 'Something went in the back door! Keep reading!', 510 / 984, 2.1],
  c5: ['/pics/game-e5-workers.webp', 'The workers', 'We saw a man with a big key! Keep reading!', 1100 / 1194, 2.1] };
const NOTE = 4, TZVI = ['A note for the case! Five notes finish this street.', 'Two notes. Someone moved that box.', 'Three notes. The clue is close.', 'Four notes! One more case note finishes the street.'];
/* G-CASE humor (MONDAY 2026-12-22): Reb Tzvi chases his runaway note with the boys; warm and a little silly, never about a wrong answer */
const CHASE = { start: ['Whoosh! The wind took my note! After it!', 'My note is flying away! Read each note and run!', 'Oh no, my note! Quick, boys, after it!'],
  gust: ['Whoa! The wind wants to read it first!', 'Up it goes! That note flies better than a pigeon.', 'It hopped away again! Keep reading.', 'That wind is a sneaky one!'],
  step: ['Closer! Keep reading!', 'Almost in reach!', 'We are gaining on it!'],
  got: ['Got it! Not one word blew away.', 'Caught! That note is not flying off again.', 'You caught it! A detective never loses a clue.'] };
const chaseAt = { start: 0, gust: 0, step: 0, got: 0 };
function chaseLine(k) { if (!R || R.boss) return; const L = CHASE[k]; caseStrip(L[chaseAt[k]++ % L.length], true); }
function caseStrip(line, fresh, who) { const c = $('#case'); if (!c || !R) return; const n = B.chapters.filter(x => chDone(x.id)).length, got = Math.min(RUN / NOTE, Math.floor(R.right / NOTE));
  /* one chip, one goal (CASE-1-FIX2 review): the run's notes lead to the place's clue; the clues found so far ride along */
  /* the chapter test (REV2 Suspense): a pin for each note cracked, and the slips he has left: one more slip and the trail goes cold */
  const slips = BOSS - BOSS_PASS - (R.slips || 0);
  if (R.boss) { c.innerHTML = '<span class="cf-pins cf-notes" aria-label="' + R.right + ' of ' + BOSS_PASS + ' pins; ' + slips + ' slips left"><b>Clue: ' + Math.min(R.right, BOSS_PASS) + ' of ' + BOSS_PASS + '</b> ' +
      Array.from({ length: BOSS_PASS }, (_, k) => '<i class="' + (k < R.right ? 'on' : '') + (fresh && k === R.right - 1 ? ' new' : '') + '"></i>').join('') + ' · <b class="cf-slips' + (slips <= 0 ? ' last' : '') + '">' + (slips > 0 ? 'One slip left' : 'No slips left!') + '</b></span>' +
      (line ? '<span class="cf-tzvi"><b>' + esc(who || 'Reb Tzvi') + ':</b> ' + esc(line) + '</span>' : ''); return; }
  const notes = R.boss ? '' : ' · <b>Case notes ' + got + ' of ' + RUN / NOTE + '</b> ' + Array.from({ length: RUN / NOTE }, (_, k) => '<i class="' + (k < got ? 'on' : '') + (fresh && k === got - 1 ? ' new' : '') + '"></i>').join('');
  c.innerHTML = '<span class="cf-pins cf-notes" aria-label="' + got + ' of ' + RUN / NOTE + ' case notes; ' + n + ' of ' + B.chapters.length + ' clues on the board">' + (n ? 'Clues ' + n + ' of ' + B.chapters.length + '<em class="cf-place-n"> · ' + esc(H.STORY[R.ch][0]) + '</em>' : esc(H.STORY[R.ch][0]) + '<em class="cf-place-n"> · first clue here</em>') + notes + '</span>' +
    (line ? '<span class="cf-tzvi"><b>' + esc(who || 'Reb Tzvi') + ':</b> ' + esc(line) + '</span>' : ''); }
function hud() { const h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); } }

function next() {
  if (!R || !$('#why')) return;
  if (R.cold) return finish();   /* the chapter test lost: the trail went cold */
  $('#why').hidden = true;
  let it = null, again = false;
  const due = R.again.findIndex(a => a.at <= R.k);
  if (due >= 0) { const a = R.again.splice(due, 1)[0]; it = a.it; again = a.sister ? 'sister' : true; }
  else if (R.k < R.q.length) { const x = R.q[R.k]; it = B.item(x.lv, x.i, R.deal); it.review = x.review; R.k++; }
  else if (R.again.length) { const a = R.again.shift(); it = a.it; again = a.sister ? 'sister' : true; }
  else return finish();
  /* GDIR change 4, Suspense: the last 3 notes of a run are the big clue: the street darkens, one lantern burns, the music turns tense */
  if (!again && !R.big && R.q.length >= 6 && R.k === R.q.length - 2) { R.big = true; W.dark(1); W.chase(true); SND.play('game-sfx-wind', 0.45); chaseLine('start'); S.banner('<b>The big clue!</b> The wind took the note! Read ' + (R.q.length - R.k + R.again.length + 1) + ' to catch it.'); if (!R.boss) SND.music('mus-rock-think', 0.24); SND.tension(1); }
  it.again = again; cur = it; seq++; S.item(); if (again) S.paid = true; SFX.paper();
  const L = B.level(it.lv), left = R.q.length - R.k + R.again.length + 1, agTag = again === 'sister' ? 'One more like it' : 'Again', tag = R.big ? 'The big clue: ' + left + ' left' + (again ? ' · ' + agTag : '') : again ? agTag : it.review ? 'Review: ' + L.name : R.boss ? L.name : '', ask = chaseOn() && (it.kind === 'pick' || it.kind === 'fix') && it.tiles && it.tiles.length === 3 ? H.ask(it).replace(/\bStamp\b/g, 'Run through') : H.ask(it);   /* the chase: he runs through his answer's gate */
  inp = { kind: it.kind, picks: [], v: [] };
  $('#desk').innerHTML = '<div class="cf-doc"><div class="cf-dochead"><small' + (R.big ? ' class="cf-big"' : '') + '>' + esc(tag) + '</small><span class="cf-ask">' + esc(ask) + '</span>' +
    '<button class="cf-hear" id="hear" aria-label="Hear it again"><svg viewBox="0 0 48 48" width="30" height="30" aria-hidden="true"><path d="M8 18h8l11-9v30l-11-9H8z" fill="#7a2a00"/><path d="M33 16c3 2 5 5 5 8s-2 6-5 8M37 10c5 3 8 8 8 14s-3 11-8 14" stroke="#7a2a00" stroke-width="3" fill="none" stroke-linecap="round"/></svg></button><button class="cf-how" id="how">How to do it</button></div>' +
    '<div class="cf-paper' + (it.kind === 'order' ? ' cf-letter' : '') + '" id="paper">' + paper(it) + '</div><div class="cf-tools" id="tools">' + tools(it) + '</div></div>';
  wire(it);
  if (chaseOn()) { const gated = (it.kind === 'pick' || it.kind === 'fix') && it.tiles && it.tiles.length === 3;
    $('#desk').classList.toggle('cf-gated', gated); $('#desk').classList.remove('cf-away'); CH.cardKeys(it.kind === 'spot' || it.kind === 'multi'); kbAt = -1;
    if (gated) { const stamps = [...document.querySelectorAll('.cf-stamp:not(.cf-clean)')]; stamps.forEach((b, k) => { b.onclick = () => CH.pick(k); });
      CH.gates(it.tiles, lane => { if (cur !== it || !armed) return; gateLane = lane; send(it.tiles[lane], stamps[lane]); }); }
    else { CH.clearGates(); CH.jog(true); } }
  $('#hear').onclick = () => S.speak(H.sayDoc(it) + '. ' + ask); $('#how').onclick = () => howTo(it);
  S.speak(H.sayDoc(it) + '. ' + ask); W.talk();
  armed = true; it.t0 = performance.now();
}
/* the document on his desk: every word is a button where his tap is the answer */
function words(s) { return String(s).split(' '); }
function paper(it) {
  if (it.kind === 'order') return '<p class="cf-ttl">' + esc(it.text) + '</p><ol class="cf-seal" id="seal"></ol>';
  const tap = it.kind === 'spot' || it.kind === 'multi';
  let html = words(it.text).map((w, i) => {
    const glow = (it.kind === 'fix' || it.kind === 'type') && i === it.glow;
    if (w === '/') return '<span class="cf-w cf-br" data-i="' + i + '" hidden></span><br>';   /* a poem's next line (G545) */
    return tap ? '<button class="cf-w" data-i="' + i + '">' + esc(w) + '</button>' : '<span class="cf-w' + (glow ? ' glow' : '') + '" data-i="' + i + '">' + (glow && it.kind === 'type' ? '<em id="built">' + esc(w) + '</em>' : esc(w)) + '</span>';
  }).join(' ');
  return '<p class="cf-text">' + html.replace(/_{2,}/g, '<span class="cf-gap" id="gap">?</span>') + '</p>';
}
function tools(it) {
  const k = it.kind;
  if (k === 'spot') return '<button class="cf-stamp cf-clean" data-a="ok">Clean ✓</button>';
  if (k === 'pick' || k === 'fix') return it.tiles.map(t => '<button class="cf-stamp" data-a="' + esc(t) + '">' + esc(t) + '</button>').join('');
  if (k === 'type') return '<div class="cf-blocks">' + it.blocks.map((c, i) => '<button class="cf-blk" data-i="' + i + '">' + esc(c) + '</button>').join('') + '<button class="cf-blk cf-back" data-i="-1" aria-label="Take back a letter">⌫</button></div>' + go('Send it', 'send', true);
  if (k === 'multi') return '<span class="cf-count" id="count">' + countText(it, 0) + '</span>' + go('Send it', 'send', true);
  if (k === 'order') return '<div class="cf-parts">' + it.parts.map((p, i) => '<button class="cf-part" data-i="' + i + '">' + esc(p) + '</button>').join('') + '</div>' + go('Seal it', 'send', true);
  return '';
}
function wire(it) {
  const k = it.kind;
  if (it.mark) markWords(it.mark);
  if (k === 'spot') document.querySelectorAll('.cf-w').forEach(b => b.onclick = () => send(b.dataset.i, b));
  document.querySelectorAll('.cf-stamp').forEach(b => b.onclick = () => send(b.dataset.a, b));
  if (k === 'multi') document.querySelectorAll('.cf-w').forEach(b => b.onclick = () => { if (!armed) return; const i = +b.dataset.i, at = inp.picks.indexOf(i); if (at >= 0) inp.picks.splice(at, 1); else inp.picks.push(i);
    b.classList.toggle('on', at < 0); SFX.tap(); $('#count').textContent = countText(it, inp.picks.length); $('#send').disabled = !inp.picks.length; });
  if (k === 'type') document.querySelectorAll('.cf-blk').forEach(b => b.onclick = () => block(+b.dataset.i));
  if (k === 'order') document.querySelectorAll('.cf-part').forEach(b => b.onclick = () => part(+b.dataset.i));
  const s = $('#send'); if (s) s.onclick = sendNow;
}
/* the counter under a tap-every-word note: "2 of 2" only when the ask itself says how many (his first and last word);
   for capitals it says only how many he tapped, so it never gives away that every word needs one (REV2) */
function countText(it, n) { return /first and the last/.test(H.ask(it)) ? n + ' of ' + it.need : n + ' tapped'; }
function markWords(m) { const ws = m.split(' '), els = [...document.querySelectorAll('.cf-w')];
  for (let i = 0; i + ws.length <= els.length; i++) if (ws.every((w, j) => els[i + j].textContent.replace(/[.,!?]$/, '') === w)) { for (let j = 0; j < ws.length; j++) els[i + j].classList.add('mark'); return; } }
function block(i) {
  if (!armed) return; const it = cur;
  if (i < 0) { const j = inp.v.pop(); if (j != null) document.querySelector('.cf-blk[data-i="' + j + '"]').disabled = false; }
  else { if (inp.v.length >= it.len + 3) return; inp.v.push(i); document.querySelector('.cf-blk[data-i="' + i + '"]').disabled = true; }
  SFX.tap(); const w = inp.v.map(j => it.blocks[j]).join(''); $('#built').textContent = w || '…'; $('#built').classList.toggle('new', !!w); $('#send').disabled = !w;
}
function part(i) {
  if (!armed) return; const at = inp.picks.indexOf(i); if (at >= 0) inp.picks.splice(at); else inp.picks.push(i); SFX.tap();
  document.querySelectorAll('.cf-part').forEach(b => { const k = inp.picks.indexOf(+b.dataset.i); b.classList.toggle('on', k >= 0); b.dataset.n = k >= 0 ? k + 1 : ''; });
  $('#seal').innerHTML = inp.picks.map(j => '<li>' + esc(cur.parts[j]) + '</li>').join(''); $('#send').disabled = inp.picks.length !== cur.parts.length;
}
function sendNow() {
  if (!inp || !armed) return; const k = inp.kind;
  if (k === 'type') return send(inp.v.map(j => cur.blocks[j]).join(''), $('#send'));
  if (k === 'multi') return send(inp.picks.slice().sort((a, b) => a - b).join(','), $('#send'));
  if (k === 'order') return send(inp.picks.map(j => cur.parts[j]).join(' | '), $('#send'));
}
/* he sent it: THE JUDGE decides */
function send(val, el) {
  if (!armed || !cur) return; armed = false;
  const it = cur, v = B.judge(it.lv, it.i, val);
  it.sent = val; if (it.t0) R.pace.push(Math.round((performance.now() - it.t0) / 100) / 10);   /* MEASURE: seconds from the note to his answer */
  document.querySelectorAll('#desk button:not(#hear):not(#how)').forEach(b => b.disabled = true);
  if (el && el.classList) el.classList.add(v.ok ? 'ok' : 'no');
  SFX.stamp();
  if (v.ok) right(it, el); else miss(it, el);
}
/* REV2/REV3 Movement: Reb Tzvi and the boys stand big beside the desk and answer every note: a hop for a right one, a head shake for a miss */
function react(k) { ['#hostT', '#hostB'].forEach((q, n) => { const h = $(q); if (!h) return; h.classList.remove('yes', 'no'); void h.offsetWidth; h.style.animationDelay = (n * 0.12) + 's'; h.classList.add(k); }); }
/* CHIZUK (MONDAY section 1): the shared praise names what he did: "You found the missing mark!", "Yes, a clean note!" */
function whatOf(it, rv) { const r = String((rv && rv.right) || '');
  if (it.kind === 'spot') return r === 'ok' ? 'a clean note' : 'the mistake';
  if (it.kind === 'pick') return /^[.,!?;:'"’“”()\-–—]+$/.test(r) ? 'the missing mark' : 'the missing word';
  if (it.kind === 'fix') return /^[.,!?;:'"’“”()\-–—]+$/.test(r) ? 'the right mark' : 'the right word';
  if (it.kind === 'type') return 'the right spelling';
  if (it.kind === 'order') return 'the right order';
  return 'every one'; }
function right(it, el) {
  react('yes');
  if (!it.again) R.right++;
  if (!it.again && !R.boss && R.right % NOTE === 0) { const wit = R.right === 2 * NOTE && WITNESS[R.ch];   /* the second note brings the place's witness into the street (GDIR change 7, New) */
    caseStrip(wit ? wit[2] : TZVI[R.right / NOTE - 1] || '', true, wit && wit[1]); if (wit) W.visit(wit[0], wit[3], wit[4]); W.note(); SND.play('game-sfx-page', 0.6); }
  else if (!it.again && R.boss) caseStrip(R.right >= BOSS_PASS ? 'Cracked! Finish the last notes.' : BOSS_PASS - R.right + ' more to crack the clue.', true);
  R.streak++; R.best = Math.max(R.best, R.streak); P.docs++; W.pace(R.streak);   /* the walkers speed up with his streak; 5 in a row and they jog */
  const fast = !it.again && !it.how && !!it.t0 && performance.now() - it.t0 < fastMs(it);   /* he knew it: zoom and a trick (no money for speed: the server pays only for right) */
  W.zoom(fast); if (fast) trickPop(W.trick()); if (STREAK[R.streak]) popT = later(() => trickPop(STREAK[R.streak], true), fast ? 520 : 0);
  const rv = B.reveal(it.lv, it.i);
  if (rv.at != null && rv.at >= 0 && typeof rv.fixed === 'string') { const w = document.querySelector('.cf-w[data-i="' + rv.at + '"]'); if (w) { w.textContent = words(rv.fixed)[rv.at]; w.classList.add('fixed'); } }
  if (it.kind === 'pick') { const g = $('#gap'); if (g) { g.textContent = gapText(rv.right); g.classList.add('fixed'); } }
  S.right(el || $('#paper'), { what: whatOf(it, rv) });
  if (chaseOn()) { const left = R.q.length - R.k + R.again.length; CH.chaseTo(left, R.q.length); if (gateLane != null) CH.gateResult(true, gateLane, gateLane); else CH.dash(1); gateLane = null; CH.jog(false); CH.cardKeys(false);
    if (R.big && (it.again || R.right % NOTE)) chaseLine(left ? 'step' : 'got'); }
  else if (R.big) { const left = R.q.length - R.k + R.again.length; W.chaseTo(left); if (it.again || R.right % NOTE) chaseLine(left ? 'step' : 'got'); }   /* the runaway note: one dash closer; none left = caught */
  if (STREAK[R.streak] || (!it.again && !R.boss && R.right % NOTE === 0)) W.fireworks(R.streak >= 8 ? 4 : 2);   /* a streak name or a case note: fireworks over the street */
  SFX.lamp(W.lit()); SND.play('sfx-whoosh-2', 0.22, 1.25); SND.tension(R.big ? 1 : R.right / (R.boss ? BOSS : RUN)); W.light(Math.min(R.boss ? BOSS : RUN, W.lit() + 1), true); W.cheer(); later(hud, 460);
  const run = R, my = seq; if (chaseOn()) { later(() => { if (R === run && seq === my) $('#desk').classList.add('cf-away'); }, 900);   /* G-CASE-3 playtest: a short street section could bring the next note inside 0.9 s; the old timer then hid the NEW note and its Next (the run stalled) */
  CH.section(() => { if (R === run) next(); }, R.k / R.q.length); save(); return; }
  later(() => { if (R === run) next(); }, W.zooming() ? 600 : 1100);
  save();
}
/* ZOOM AND TRICKS (HoS 2026-12-18): a right first try, quick for the length of the note (2.5 s and a quarter second a word, at most 7 s),
   with no "How to do it" opened, makes the detectives dash to the next lantern and do a trick; its name pops up big. A slow, careful boy
   loses nothing: the note always waits for him, and zoom only shortens the walk after he answers. A miss turns zoom off. */
const fastMs = it => Math.min(7000, 2500 + 250 * String(it.text || '').split(' ').length);
let popT = 0;   /* the pending streak name: a miss cancels it (RULES 20: a miss never gets a show) */
const STREAK = { 3: '3 in a row!', 5: 'Sharp eyes!', 8: 'On fire!', 12: 'Unstoppable!', 16: 'Top detective!' };   /* streak names: never the word Grade */
function trickPop(name, streak) { const d = document.createElement('div'); d.className = 'cf-trick' + (streak ? ' streak' : ''); d.textContent = name; document.body.appendChild(d);
  SND.play('game-sfx-sparkle', 0.25, streak ? 1 : 1.3); later(() => d.remove(), 1100); }
/* the note's wrong word: strike only what is wrong; a missing mark (comma, apostrophe, talking mark) gets a red caret where it goes,
   so a right word is never struck out (CASE-1 review). A word mostly changed (totally -> completely) is struck whole. */
function strike(x, y) { let p = 0; while (p < x.length && p < y.length && x[p] === y[p]) p++;
  let q = 0; while (q < x.length - p && q < y.length - p && x[x.length - 1 - q] === y[y.length - 1 - q]) q++;
  const mid = x.slice(p, x.length - q);
  if (!mid) return esc(x.slice(0, p)) + '<span class="caret" aria-label="a mark is missing here">‸</span>' + esc(x.slice(p));
  if (mid.length * 2 > x.length) return '<s>' + esc(x) + '</s>';
  return esc(x.slice(0, p)) + '<s>' + esc(mid) + '</s>' + esc(x.slice(x.length - q)); }
const same = (a, b) => String(a).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').trim() === String(b).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').trim();
/* RULES 15 (GDIR 2026-12-17, change 1): a miss is SEEN, on the note itself and in the street, never a card over the street.
   On the note: the mistake flashes red (struck, or a caret where a mark is missing), then turns into the right one, glowing gold;
   the right stamp gets a glowing outline; a letter's parts slide into the right order. In the street: W.miss(). Then one short line. */
const hisStamp = (it, rv) => typeof it.sent === 'string' && (it.kind === 'pick' || it.kind === 'fix') && !same(it.sent, rv.right) ? it.sent : null;
function showOnPaper(it, rv) {
  if (rv.kind === 'order') { const s = $('#seal'); if (!s) return; s.classList.add('bad');
    later(() => { s.classList.remove('bad'); s.classList.add('fixed'); s.innerHTML = rv.fixed.map((p, k) => '<li style="animation-delay:' + (k * 0.12) + 's">' + esc(p) + '</li>').join(''); }, 1100); return; }
  document.querySelectorAll('.cf-stamp').forEach(b => { if (same(b.dataset.a, rv.right)) b.classList.add('right'); });
  /* HIS stamp goes on the note first, struck in red, then the right one in gold (CASE-GDIR-1 review: what he did and the fix, in one place) */
  const his = hisStamp(it, rv);
  if (rv.kind === 'pick') { const g = $('#gap'); if (g) { g.classList.add('bad'); if (his) g.innerHTML = his === 'No mark' ? '<s>No mark</s> ' + esc(rv.right) : strike(gapText(his), gapText(rv.right)); later(() => { g.classList.remove('bad'); g.textContent = gapText(rv.right); g.classList.add('fixed', 'pop'); }, 1100); } return; }
  const a = words(rv.shown), b = words(rv.fixed);
  if (rv.shown === rv.fixed) { const p = $('#paper'); if (p) p.classList.add('clean'); return; }   /* it was clean: the paper glows clean, the Clean stamp glows */
  const els = [...document.querySelectorAll('#paper .cf-w')];
  if (a.length !== b.length) { const p = $('#paper .cf-text'); if (p) later(() => { p.innerHTML = esc(rv.fixed); p.classList.add('fixed'); }, 1100); return; }
  if (it.kind === 'multi') { const want = new Set(String(rv.right).split(',').map(Number)); inp.picks.forEach(k => { if (!want.has(k) && els[k]) els[k].classList.add('no'); }); }
  a.forEach((x, k) => { if (x === b[k] || !els[k]) return; const e = els[k]; e.classList.remove('glow', 'on', 'no'); e.classList.add('bad'); e.innerHTML = strike(his && k === it.glow ? his : x, b[k]);
    later(() => { e.classList.remove('bad'); e.textContent = b[k]; e.classList.add('fixed', 'pop'); }, 1100); });
}
function whyCard(it, rv) {   /* the full card, behind "How to do it" after a miss: the note, the fixed note, the rule */
  const h = H.howTo(it.lv), w = $('#why'); w.hidden = false;
  let pic = '';
  if (rv.kind === 'order') pic = '<ol class="cf-sealed">' + rv.fixed.map(p => '<li>' + esc(p) + '</li>').join('') + '</ol>';
  else if (rv.kind === 'pick') pic = '<p class="cf-line">' + esc(rv.shown).replace(/_{2,}/, rv.right === 'No mark' ? '' : '<b class="lit">' + esc(rv.right) + '</b>') + (/_{2,}/.test(rv.shown) ? '' : ' → <b class="lit">' + esc(rv.right) + '</b>') + '</p>';
  else if (rv.shown === rv.fixed) pic = '<p class="cf-line"><small>The note: no mistake</small>' + esc(rv.shown) + '</p>';
  else { const a = words(rv.shown), b = words(rv.fixed); pic = '<p class="cf-line"><small>The note</small>' + a.map((x, i) => x !== b[i] ? strike(x, b[i]) : esc(x)).join(' ') + '</p>' +
    '<p class="cf-line"><small>Fixed</small>' + b.map((x, i) => x !== a[i] ? '<b class="lit">' + esc(x) + '</b>' : esc(x)).join(' ') + '</p>'; }
  w.innerHTML = '<h3>How to do it</h3>' + pic + '<p class="cf-because">' + esc(rv.why) + '</p><p class="cf-rem"><b>Remember:</b> ' + esc(h.steps.join(' ')) + '</p>' + go('Got it', 'gotwhy');
  S.speak(rv.why.replace(/[“”"]/g, '') + ' ' + h.steps.join(' ')); /* one gold button on the screen (J5 REV1): Next waits under the card until Got it */
  const nx = $('#gotit'); if (nx) nx.style.display = 'none';
  $('#gotwhy').onclick = () => { w.hidden = true; const n2 = $('#gotit'); if (n2) n2.style.display = ''; };
}
function miss(it, el) {
  if (!it.again) { P.miss[it.lv] = (P.miss[it.lv] || 0) + 1; }
  if (R.boss && !it.again) { R.slips = (R.slips || 0) + 1; if (R.slips > BOSS - BOSS_PASS) R.cold = true; caseStrip(R.cold ? 'The trail went cold. We will find it next time!' : 'Careful! No more slips.'); }   /* REV2 Suspense: the test can be lost */
  react('no');
  unlater(popT); document.querySelectorAll('.cf-trick').forEach(d => d.remove());   /* CASE-ZOOM note: no streak name over a miss */
  R.streak = 0; W.pace(0); W.zoom(false); S.wrong(el); W.miss(); if (R.big) { W.gust(); chaseLine('gust'); }   /* the runaway note: a funny gust lifts it further off */ SFX.fizzle(); later(hud, 160);
  if (!it.again) { const n = B.level(it.lv).count, inRun = new Set(R.q.map(x => x.lv + ':' + x.i).concat(R.again.map(a => a.it.lv + ':' + a.it.i)));   /* at most two more: the same document soon, then a new one of the same rule, never one this run already holds */
    let free = []; for (let x = 0; x < n; x++) if (x !== it.i && !inRun.has(it.lv + ':' + x)) free.push(x);
    { const rk = ruleOf(it.lv, it.i), same = free.filter(x => ruleOf(it.lv, x) === rk); if (same.length) free = same; }   /* the sister note is the same rule when the level has one */ R.again.push({ at: R.k + 2, it: B.item(it.lv, it.i, R.deal + 2) });   /* a fresh tile order, so the second try is read, not 'the other spot' */
    if (free.length) R.again.push({ at: R.k + 7, it: B.item(it.lv, free[Math.floor(Math.random() * free.length)], R.deal + 1), sister: true }); }   /* REV3: no sister note when none is left (never the same note a third time) */
  const rv = B.reveal(it.lv, it.i), d = $('.cf-doc');
  { const mk = it.lv + ':' + (sameRule(it).length ? 'r:' + ruleOf(it.lv, it.i) : mistakeOf(rv)); R.mist[mk] = (R.mist[mk] || 0) + 1; if (R.mist[mk] === 2) R.teach = it; }   /* F1: the same mistake twice: the teaching comes back */
  if (chaseOn()) { if (gateLane != null) CH.gateResult(false, gateLane, it.tiles.findIndex(t => same(t, rv.right))); gateLane = null; CH.cardKeys(false); later(() => { if (chaseOn()) CH.jog(true); }, 700); }
  showOnPaper(it, rv);
  $('#how').onclick = () => whyCard(it, rv);
  /* one short line, after he has seen it happen (rule 15: at most one short line of words) */
  const run = R, my = seq;
  later(() => { if (R !== run || seq !== my || !d) return;
    /* the line and Next take the tools' place, so the desk does not grow over Reb Tzvi and the boys (they shake their heads there);
       a pick with no gap on the note keeps the right stamp, glowing, at the front of the line: it is the fix he must see */
    const t = $('#tools'), keep = rv.kind === 'pick' && !/_{2,}/.test(rv.shown), his = hisStamp(it, rv), a = document.createElement('div');
    a.className = 'cf-after'; a.innerHTML = (keep && his ? '<span class="cf-stamp cf-was" aria-label="Your stamp"><s>' + esc(his) + '</s></span>' : '') + (keep ? '<span class="cf-stamp right" aria-label="The right one">' + esc(rv.right) + '</span>' : '') + '<p class="cf-short">' + esc(rv.why.charAt(0).toUpperCase() + rv.why.slice(1)) + '</p>' + go('Next', 'gotit');
    if (t) t.replaceWith(a); else d.appendChild(a);
    { const wc = $('#why'); if (wc && !wc.hidden) $('#gotit').style.display = 'none'; }
    S.speak(rv.why.replace(/[“”"]/g, ''));
    let gone = false; $('#gotit').onclick = () => { if (gone || R !== run) return; gone = true; if (R.teach) teachAgain(R.teach, onward); else onward(); }; }, 1600);
  save();
}
/* F1 "It teaches" (HoS 2026-12-20, GREAT-GAMES 11): which mistake this was, so the game knows when the SAME one comes twice in a run:
   a big letter, a missing or wrong mark (which mark), a wrong word, a letter's order, or seeing a mistake on a clean note. */
function mistakeOf(rv) {
  if (rv.kind === 'order') return 'order';
  if (rv.kind === 'pick') return 'pick:' + String(rv.right).toLowerCase();
  if (rv.shown === rv.fixed) return 'clean';
  const a = words(rv.shown), b = words(rv.fixed);
  if (a.length !== b.length) return 'words';
  for (let k = 0; k < a.length; k++) { if (a[k] === b[k]) continue;
    if (a[k].toLowerCase() === b[k].toLowerCase()) return 'capital';
    const m = x => x.replace(/[A-Za-z0-9]/g, '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
    if (a[k].replace(/[^A-Za-z0-9]/g, '').toLowerCase() === b[k].replace(/[^A-Za-z0-9]/g, '').toLowerCase()) return 'mark:' + m(b[k]);
    return 'word'; }
  return 'other';
}
/* The same mistake twice in a run sends him back to the teaching: the lesson's steps and its example, and, from a lesson, the way back to it.
   The street waits: nothing moves on until he taps Keep reading. */
/* the steps for the mistake he made: a level that mixes rules (C1, E1, Z1, a chapter test) teaches the rule he missed; a one-rule level
   (and every lesson level) teaches its own steps, the lesson's words (REV2 must fix 3, should fix 2) */
const TEACH = {
  capital: { steps: ['Look at the first word of the sentence.', 'Look for names of people, places, days and months.', 'Those start with a big letter. Other words stay small.'], example: 'On Monday, Avi went to Lakewood.' },
  '.': { steps: ['Read it to the end.', 'Does it tell something?', 'A telling sentence ends with a period.'], example: 'The box is gone.' },
  '?': { steps: ['Read it to the end.', 'Does it ask something?', 'An asking sentence ends with a question mark.'], example: 'Where is the box?' },
  '!': { steps: ['Read it to the end.', 'Does it shout or show strong feeling?', 'Then it ends with an exclamation mark.'], example: 'What a mess!' },
  ',': { steps: ['Look for a list, an opening part, or two sentences joined by and, but or so.', 'Look for an extra part in the middle.', 'A comma goes where you take a small breath.'], example: 'After shul, Avi, Dov, and Eli ran home.' },
  "'": { steps: ['Two words pushed together? The apostrophe goes where letters are left out.', 'Someone owns it? Add an apostrophe and s.', 'More than one, owning nothing? No apostrophe.'], example: 'don\u2019t · Eli\u2019s hat' },
  '"': { steps: ['Are these his exact words?', 'Put talking marks before his first word and after his last.', 'The end mark goes inside.'], example: 'Avi said, \u201cThe box is gone.\u201d' },
  '(': { steps: ['Find the extra part.', 'Take it out: does the sentence still work?', 'Brackets go around the extra part.'], example: 'The key (an old one) was lost.' },
  '\u2014': { steps: ['Is there a sudden change, or a word cut off?', 'A dash shows it.', 'A pause or words left out get dots.'], example: '\u201cStop the\u2014\u201d' },
  word: { steps: ['Read the sentence again, slowly.', 'Which word does not fit what it means?', 'Say it with the right word. Does it sound right now?'], example: '' },
  clean: { steps: ['Read every word slowly.', 'Check the capitals, the marks and the spelling.', 'Nothing wrong? Then stamp Clean.'], example: '' }
};
/* the rule of a document: its why line with the document's own words taken out ("A list of three: a comma after hats." and
   "... after cups." are one rule). Two documents of one rule are the same mistake, and one is the example when it comes back (ingredient 11 d) */
/* a level with no rule table: the How step the why line shares the most words with (one step, no tie), so the same rule is the same mistake */
function guessStep(lv, i) {
  if (!/^G\d/.test(lv)) return -1; const h = H.howTo(lv); if (!h || !h.steps || h.steps.length < 2) return -1;
  const ws = t => String(t).toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !/^(an|to|of|is|it|in|on|he|we|so|or|at|by|be|the|and|but|its|his|one|goes|comma|word|words|then|like|no|mistake)$/.test(w));
  const why = new Set(ws(B.reveal(lv, i).why)); let best = -1, bn = 0, tie = false;
  h.steps.forEach((st, k) => { const n = new Set(ws(st).filter(w => why.has(w))).size; if (n > bn) { bn = n; best = k; tie = false; } else if (n && n === bn) tie = true; });
  return tie ? -1 : best;
}
function stepFor(lv, i) { const nm = H.rule && H.rule(lv, B.reveal(lv, i).why); return nm ? nm.step : guessStep(lv, i); }
/* a pick whose answer is no mark at all: the gap closes up */
function gapText(x) { return x === 'No mark' ? '\u2009' : x; }
function ruleOf(lv, i) { const r = B.reveal(lv, i), own = new Set(), named = H.rule && H.rule(lv, r.why); if (named) return 'rule ' + named.id;
  { const g = guessStep(lv, i); if (g >= 0) return 'step ' + g; } const ws = t => String(t).toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);
  ws(r.shown + ' ' + (typeof r.fixed === 'string' ? r.fixed : '') + ' ' + (r.right || '')).forEach(w => own.add(w));
  return ws(r.why).filter(w => !own.has(w)).join(' '); }
function sameRule(it) { if (!/^G\d/.test(it.lv)) return []; const k = ruleOf(it.lv, it.i), n = B.level(it.lv).count, o = []; for (let x = 0; x < n; x++) if (x !== it.i && ruleOf(it.lv, x) === k) o.push(x); return o; }
function teachFor(it) {
  const own = H.howTo(it.lv), mixed = R && R.boss || /^(C1|E1|Z1)$/.test(it.lv);
  if (!mixed || it.kind === 'type' || /^(M3|X1)$/.test(it.lv)) return own;   /* REV3: a spelling mistake gets its own level's spelling steps */
  const k = mistakeOf(B.reveal(it.lv, it.i)), m = k.startsWith('mark:') ? k.slice(5) : k;
  const key = m.includes('"') ? '"' : m.includes('(') || m.includes(')') ? '(' : m.includes('\u2014') || m.includes('...') ? '\u2014' : TEACH[m] ? m : TEACH[m.charAt(0)] ? m.charAt(0) : null;
  return key ? TEACH[key] : own;
}
function teachAgain(it, then) {
  R.teach = null; const run = R, h = teachFor(it), w = $('#why'); w.hidden = false; armed = false;
  const sr = sameRule(it), rvw = sr.length ? B.reveal(it.lv, sr[Math.floor(Math.random() * sr.length)]) : null;
  const sk = h.steps === H.howTo(it.lv).steps ? stepFor(it.lv, it.i) : -1;
  w.innerHTML = '<h3>The same mistake again. Let\u2019s look at how.</h3><ol>' + h.steps.map((s, k) => '<li>' + (k === sk ? '<b>' + esc(s) + '</b>' : esc(s)) + '</li>').join('') + '</ol>' + (rvw ? '<p class="cf-ex"><b>Another one:</b> ' + esc(typeof rvw.fixed === 'string' ? rvw.fixed.replace(/ \/ /g, ' ') + ' ' : '') + esc(rvw.why) + '</p>' : (h.example ? '<p class="cf-ex">' + esc(h.example) + '</p>' : '')) +
    '<div class="cf-endbtns">' + go('Keep reading', 'keepon') + (FROM ? '<button class="cf-plain" id="relearn">Back to the lesson</button>' : '') + '</div>';
  S.speak('The same mistake again. Let\u2019s look at how. ' + h.steps.join(' '));
  { const n = $('#gotit'); if (n) n.style.display = 'none'; }   /* one gold button on the screen: Keep reading */
  $('#keepon').onclick = () => { w.hidden = true; if (R === run) then(); };
  if (FROM) $('#relearn').onclick = backToLesson;
}
function howTo(it) {
  it.how = true;   /* opening How to do it turns zoom off for this note */
  const h = H.howTo(it.lv), w = $('#why'); w.hidden = false;
  w.innerHTML = '<h3>How to do it</h3><ol>' + h.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' + (h.example ? '<p class="cf-ex">' + esc(h.example) + '</p>' : '') + go('Got it', 'gotit');
  S.speak(h.steps.join(' ')); $('#gotit').onclick = () => { w.hidden = true; };
}

/* ---------- 4. the end of a run ---------- */
let FROM = false;   /* true: opened by a lesson (games/half.js); 'on' after the bridge line */
function backToLesson() { SND.music(null); try { S.speak(''); if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {} window.parent.postMessage('half-done', location.origin); }
/* MEASURE (MONDAY section 2): his answer pace, the quiet gaps over 8 s, replays and the frame rate, kept on this device only (never shown to him), for the Chromebook check */
function input() { if (!R) return; const t = performance.now(); if (R.lastIn && t - R.lastIn > 8000) R.idle += Math.round((t - R.lastIn) / 1000); R.lastIn = t; }
addEventListener('pointerdown', input, true); addEventListener('keydown', input, true);
function logRun(r) { const pc = r.pace.slice().sort((a, b) => a - b);
  P.log = (P.log || []).concat([{ at: Date.now(), lv: r.lv || 'boss-' + r.boss, n: r.pace.length, right: r.right, secs: Math.round((Date.now() - r.t0) / 1000), paceMed: pc.length ? pc[Math.floor(pc.length / 2)] : 0,
    idle: r.idle, plays: (P.plays || {})[r.lv || 'boss-' + r.boss] || 1, fps: W.fps ? W.fps() : 0, gfx: W.meter ? W.meter() : null }]).slice(-12); }
/* after a miss: through a street section, then the next note (the earlier desk game: straight on) */
function onward() { if (!chaseOn()) return next(); const run = R; $('#desk').classList.add('cf-away'); CH.section(() => { if (R === run) next(); }, R.k / R.q.length); }
function stopChase() { if (!CH) return; if (CH.on) CH.end(); if (W0) W0.alt(null); ui.classList.remove('cf-chase'); document.body.classList.remove('cf-chasing'); }
/* the run's end: a won run catches the runaway note in front of him first (fireworks), then the end card */
function finish() {
  if (chaseOn() && R && !R.caught) { R.caught = true; armed = false; const d = $('#desk'); if (d) d.innerHTML = '';
    const won = R.boss ? R.right >= BOSS_PASS && !R.cold : R.right >= PASS, run = R;
    if (won) { CH.catchNote(() => { if (R !== run) return; stopChase(); finishCard(); }); return; } }
  stopChase(); finishCard();
}
function finishCard() {
  const r = R; R = null; cur = null; armed = false; logRun(r);
  P.when = P.when || {}; r.q.forEach(x => { P.when[x.lv] = today(); });   /* chazara over days: the day each skill was last read */
  const ok = r.right; let html, say, win;
  if (r.boss) {
    win = ok >= BOSS_PASS; if (win) P.boss[r.ch] = true;
    const closed = win && r.ch === 'c7';
    html = '<h2>' + (closed ? 'Case closed!' : win ? 'Clue found!' : r.cold ? 'The trail went cold!' : 'Almost!') + '</h2>' + S.finish(win ? 3 : ok >= 7 ? 2 : 1) + '<p class="cf-res">' + (r.cold ? ok + ' right, then two slips.' : ok + ' of ' + BOSS + ' right.') + '</p>' +
      (win ? '<div class="cf-pin"><small>Pinned to the case board</small><b class="cf-pinned">' + esc(H.CLUE[r.ch]) + '</b></div>' : '<p class="cf-res2">You need ' + BOSS_PASS + '. Try again!</p>') +
      (closed ? '<p class="cf-res2">There was no thief. Reb Ephraim the gabbai moved the box to keep it safe, and one missing comma fooled the whole town. The box is back, full, in time for Pesach!</p>' : '');
    say = closed ? 'Case closed! There was no thief. Reb Ephraim moved the box to keep it safe. One missing comma fooled the whole town!' : win ? 'Clue found! ' + H.CLUE[r.ch] : 'Almost! Try again.';
  } else {
    const stars = ok >= 19 ? 3 : ok >= PASS ? 2 : 1, pass = ok >= PASS, old = P.lv[r.lv] || {};
    P.lv[r.lv] = { pass: old.pass || pass, best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, stars) };
    if (pass && P.miss[r.lv]) P.miss[r.lv] = Math.max(0, P.miss[r.lv] - 2);
    win = pass; const opens = pass && chReady(r.ch) && !chDone(r.ch);
    html = '<h2>' + (pass ? 'Notes read!' : 'Good work!') + '</h2>' + S.finish(stars) + '<p class="cf-res">' + ok + ' of ' + RUN + ' right the first time' + (r.best >= 5 ? ' · best: ' + r.best + ' in a row' : '') + '.</p>' +
      '<p class="cf-res2">' + (pass ? 'Level passed: ' + esc(B.level(r.lv).name).replace(/[?:.!]+$/, '') + '.' + (opens ? ' The clue at ' + esc(chName(r.ch)) + ' is ready to crack!' : '') : 'Get ' + PASS + ' of ' + RUN + ' to pass. Try again!') + '</p>';
    say = pass ? 'Notes read!' + (opens ? ' Now crack the clue!' : '') : 'Good work! Get ' + PASS + ' right to pass. Try again!';
  }
  save(); W.dark(0); W.chase(false); W.light(r.boss ? (win ? 20 : W.lit()) : W.lit()); W.shot('end'); if (win) later(() => W.fireworks(6), 700);
  /* the finale sting: the case closed plays the big winner music; a clue found, the chapter jingle; a level passed, a sparkle */
  const closedNow = r.boss && win && r.ch === 'c7';
  SND.music(closedNow ? 'mus-win-epic' : null, 0.4, false);
  const again = () => r.boss ? start(null, r.boss) : start(r.lv);
  if (win && !r.shown) { r.shown = true; const closed = r.boss && r.ch === 'c7';
    const line = closed ? 'Case closed! The tzedakah box is back, in time for Pesach!' : r.boss ? 'Clue found! It goes up on the case board.' : 'Notes read! They go up on the case board.';
    const stars = r.boss ? 3 : (ok >= 19 ? 3 : 2); ui.innerHTML = ''; return payoff(r.ch, line, stars, closed, () => endCard(r, html, say, win, again), !!r.boss); }
  endCard(r, html, say, win, again);
}
function endCard(r, html, say, win, again) {
  if (FROM) {
    ui.innerHTML = '<div class="cf-end"><div class="cf-endcard">' + html + '<div class="cf-endbtns">' + go('Back to the lesson') + '<button class="cf-plain" id="toboard">' + (win ? 'Play on' : 'Try again') + '</button></div></div></div>';
    S.speak(say); $('#go').onclick = backToLesson; $('#toboard').onclick = () => { if (!win) return again(); const L = B.level(r.lv), up = L && L.lesson && chLevels(L.ch).find(l => !passed(l.id)); if (up) return start(up.id); const n = nextStep(); n.done ? board() : n.boss ? start(null, n.boss) : start(n.lv); };   /* REV2/REV3 11e: from a lesson level, Play on opens his grade's place in town (the map level of the same chapter), never back to Grade 2 and never a lesson he has not had */
    return;
  }
  ui.innerHTML = '<div class="cf-end"><div class="cf-endcard">' + html + '<div class="cf-endbtns">' + go(win ? 'Next' : 'Try again') + '<button class="cf-plain" id="toboard">Case board</button></div></div></div>';
  S.speak(say);
  $('#go').onclick = () => { if (!win) return again(); const n = nextStep(); n.done ? board() : n.boss ? start(null, n.boss) : start(n.lv); };
  $('#toboard').onclick = board;
}

/* KEYBOARD (MONDAY 12-22: "fix keyboard, undo"): on a Chromebook he can type the letters of a spelling note (Backspace takes one back),
   press 1, 2 or 3 for a stamp, or a number for the next part in order; Enter sends. Every key does what a tap does, nothing more. */
addEventListener('keydown', e => {
  if (!armed || !cur || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const k = cur.kind, n = /^[1-9]$/.test(e.key) ? +e.key - 1 : -1;
  if (chaseOn() && (k === 'spot' || k === 'multi')) {
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && kbMove(e.key === 'ArrowLeft' ? -1 : 1)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    if ((e.key === ' ' || (e.key === 'Enter' && k === 'spot')) && kbAt >= 0 && !(document.activeElement && document.activeElement.tagName === 'BUTTON') && kbTap()) { e.preventDefault(); e.stopImmediatePropagation(); return; } }
  if (chaseOn() && (k === 'pick' || k === 'fix') && e.key === 'Enter' && !(document.activeElement && document.activeElement.tagName === 'BUTTON') && CH.state().gates) { e.preventDefault(); CH.pick(CH.state().lane); return; }   /* G-CASE-3: Enter at a gate runs through the lane he stands in, as Space does */
  if ((k === 'pick' || k === 'fix') && n >= 0) { const b = document.querySelectorAll('.cf-stamp:not(.cf-clean)')[n]; if (b) { e.preventDefault(); b.click(); } return; }
  if (k === 'order' && inp && n >= 0) { const b = document.querySelector('.cf-part[data-i="' + n + '"]'); if (b) { e.preventDefault(); b.click(); } return; }
  if (k === 'type' && inp && e.key === 'Backspace') { e.preventDefault(); block(-1); return; }
  if (k === 'type' && inp && /^[a-z']$/i.test(e.key)) { const b = [...document.querySelectorAll('.cf-blk:not(.cf-back)')].find(x => !x.disabled && x.textContent.toLowerCase() === e.key.toLowerCase()); if (b) { e.preventDefault(); block(+b.dataset.i); } return; }
  if (e.key === 'Enter' && inp) { const s = $('#send'); if (s && !s.disabled) { e.preventDefault(); sendNow(); } }
});

function chaseEvent(k, x) {
  if (!R) return;
  if (k === 'jump') SND.play('sfx-whoosh-2', 0.18, 1.5);
  else if (k === 'hit') SND.play('sfx-thunk', 0.45, 0.8);
  else if (k === 'over') SND.play('game-sfx-sparkle', 0.14, 1.6);
  else if (k === 'evidence') { SND.play('game-sfx-page', 0.5, 1.2); SND.play('game-sfx-sparkle', 0.22, 1.1); }   /* G-CASE-5: the boys snatch the case note up off the street */
  else if (k === 'near' && Math.random() < 0.5) SND.play('game-sfx-wind', 0.14, 1.6);
  else if (k === 'gust') SND.play('game-sfx-wind', 0.35);
  else if (k === 'bonk') SND.play('sfx-thunk', 0.6, 0.65);
  else if (k === 'say' && !R.boss && !armed) caseStrip(x, false);
  else if (k === 'wait') caseStrip(matchMedia('(pointer:coarse)').matches ? 'Tap your answer to run through it!' : 'Tap your answer, or steer to it and press Space.', true);   /* G-CASE-3 playtest: he may already stand in his answer\'s lane, so "steer" alone left him stuck at the gate */
  else if (k === 'shortcut') caseStrip('A shortcut! Run through the gold arch!', true);
  else if (k === 'shortcutTaken') { trickPop('Shortcut!', true); SND.play('game-sfx-sparkle', 0.3); }
  else if (k === 'catch') { chaseLine('got'); SND.play('game-sfx-sparkle', 0.4); }
}
/* keys on a find-the-word note while they jog: \u2190 \u2192 move a magnifier over the words (and Clean), Space or Enter taps it */
let kbAt = -1;
function kbMove(d) { const els = [...document.querySelectorAll('#paper button.cf-w:not(.cf-br), .cf-stamp.cf-clean')].filter(b => !b.disabled); if (!els.length) return false;
  kbAt = kbAt < 0 ? (d > 0 ? 0 : els.length - 1) : (kbAt + d + els.length) % els.length; els.forEach((b, i) => b.classList.toggle('kb', i === kbAt)); return true; }
function kbTap() { const b = document.querySelector('#paper .cf-w.kb, .cf-stamp.cf-clean.kb'); if (!b) return false; b.click(); return true; }

(async function () {
  W0 = await createTown($('#world'));
  try { if (NOTE_CHASE) CH = await createChase(W0.renderer, { on: chaseEvent }); } catch (e) { CH = null; }   /* no chase (old browser): the desk game */
  W = new Proxy(W0, { get: (t, k) => (chaseOn() && typeof CH[k] === 'function') ? CH[k] : t[k] });   /* the world calls go to the chase while it runs */
  window.__case = { log: () => (P.log || []).slice(), gapW, today, W, B, state: () => ({ seq, R, cur: cur && { lv: cur.lv, i: cur.i, kind: cur.kind, deal: cur.deal, tiles: cur.tiles }, armed, P, stage: S.state(), chase: chaseOn() ? CH.state() : null }), CH: () => CH, send, sendNow, start, board, title, block, part, inp: () => inp, snd: () => SND.state(), tricks: () => W.tricks(), zooming: () => W.zooming() };
  const q = new URLSearchParams(location.search), rung = B.levels.filter(l => l.skill === q.get('skill'));   /* the handoff from a 2.0 lesson (games/half.js) */
  FROM = q.get('from') === 'lesson' && window.parent !== window;
  const want = B.level(q.get('lv') || '') || rung.find(l => !(P.lv[l.id] || {}).pass) || rung[0];
  if (want) { P.seen = true; save(); start(want.id); } else title();
})();
