/* v2/app/games/jungle/game.js: JUNGLE RESCUE (seat G-JUNGLE, 2026-12-24; adventure #2 of the 20, docs/v2-all/GAMES-2-REBUILD.md Dec24 00:51).
   A rescue helicopter over a flooded jungle valley. The valley is the coordinate grid. He flies all the time (arrows / WASD / number pad /
   the stick); THE MOVE IS THE MATH: the crossing he lowers the winch on, the crossing he drops a crate on, the radio reply he picks IS his
   answer (JUNGLEBANK.judge decides, never the screen).
   Three stages that play differently (one 5-minute mission each):
     L1 Flood Rescue (g4-math/grid5): hover over the family's point and lower the winch; a walk from a point; name a flare's point.
     L2 Supply Run (g5-math/cgrid6): the camps follow a rule; work out the next camp's point and drop the crate ON THE MOVE (no stopping).
     L3 Storm Night (g6-math/quad7): night, rain, wind gusts that push him (hold the line), a searchlight; four quadrants; mirror points.
   Teaching inside the game: I do (base flies one for him, across first, then up, said and shown), we do (one with the column and the row
   glowing), you do (the level's run, no help), then a CHECK of 4 fresh points he does alone (3 of 4 first try opens the next stage).
   A miss: the world shows it (empty roof, a crate on the wrong camp), one short line says why, he tries again at once; a second miss
   on the same point shows the steps and the glow (that point no longer counts toward stars). Idle or random winching earns nothing:
   a turn counts only after he flew for it, and only over a buoy.
   Earned, never bought: a turbo banked by each first-try right (fired by him: T, Shift, number pad +, or the Turbo button; it never eats
   thinking time: there is no clock); paints and the third turbo tank from passing stages; Rescue Master wings for the last.
   Pause (P, Esc, the button) stops everything; Skip leaves a point unattempted (it comes back at the end). Calm: no rain, no wind, slower.
   Money: only the stage and the server (S.right / S.wrong; games pay little). */
import { createWorld } from './world.js';

const B = window.JUNGLEBANK, S = window.STAGE, K = window.GKIT;
const $ = (q) => document.querySelector(q), ui = $('#ui'), radio = $('#radio'), note = $('#note');
const Q = new URLSearchParams(location.search), FROM = Q.get('from') === 'lesson', KEY = 'junglerescue1';
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SOUND = { win: 'game-sfx-sparkle', drop: 'sfx-drop-1', land: 'sfx-land', miss: 'game-sfx-soft-miss', turbo: 'sfx-launch', bump: 'sfx-bump-1', flare: 'sfx-whoosh-2',
  thunder: 'sfx-thunder-1', level: 'sfx-level-2', master: 'sfx-mastered', fan: 'sfx-fanfare-1', right: 'sfx-right-3' };
/* /sounds/game-sfx-sparkle.mp3 /sounds/sfx-drop-1.mp3 /sounds/sfx-land.mp3 /sounds/game-sfx-soft-miss.mp3 /sounds/sfx-launch.mp3 /sounds/sfx-bump-1.mp3
   /sounds/sfx-whoosh-2.mp3 /sounds/sfx-thunder-1.mp3 /sounds/sfx-level-2.mp3 /sounds/sfx-mastered.mp3 /sounds/sfx-fanfare-1.mp3 /sounds/sfx-right-3.mp3
   /sounds/game-sfx-wind.mp3 /sounds/sfx-rain.mp3 /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3 /pics/game-rescue-wings.webp /pics/game-rescue-heli-back.webp */
const PAINTS = [{ id: 'orange', c: '#f26a1b', name: 'Rescue orange' }, { id: 'green', c: '#2f8a4a', name: 'Jungle green', lv: 'L1' }, { id: 'gold', c: '#d9a21b', name: 'Gold', lv: 'L2' }, { id: 'blue', c: '#2a5fc9', name: 'Night blue', lv: 'L3' }];
const GEAR = { L1: { name: 'Third turbo tank', what: 'Bank up to 3 turbos now.', also: 'Jungle green paint' }, L2: { name: 'Gold paint', what: 'Your helicopter can shine gold.' },
  L3: { name: 'Rescue Master wings', what: 'You saved the whole valley.', pic: '/pics/game-rescue-wings.webp', also: 'Night blue paint' } };
const BASE = {   /* Reb Nosson at base, on the radio after a right turn: short, warm, a little funny, never about a miss */
  L1: ['They are in! Dry socks for everyone.', 'Smooth winch work. Not one hat fell.', 'The little one says you fly better than a parrot.', 'Family safe. Bubby is already making soup.',
    'They waved the whole way up!', 'Perfect spot. Right on the buoy.', 'A frog jumped in the basket too. He gets a ride.', 'Base says: that was textbook flying.'],
  L2: ['Crate landed! The camp cheered.', 'Right on the rule. The pattern holds!', 'Supplies in. They are cooking rice tonight.', 'Bullseye. Not one banana bruised.',
    'The camp says thank you. Loudly.', 'That crate floated down like a feather.', 'The rule line is growing. Keep going!'],
  L3: ['Got them! The storm can grumble all it wants.', 'Hikers safe. Hot cocoa at base.', 'Through the wind and right on target!', 'Steady hands, Rescue One. Steady hands.',
    'Lightning? You did not even blink.', 'They say your searchlight looked like sunrise.']
};
const BIRD = ['Whoa! Sorry, eagle. He thinks this is his sky.', 'Feathers on the window! Everyone is fine.', 'An eagle said hello. Very close hello.'];

/* ---------- what he keeps ---------- */
let P = (() => { try { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, paint: 'orange', calm: false, seen: {} }; })();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
const passed = (id) => !!(P.lv[id] && P.lv[id].pass);
const opened = (L) => L.n === 0 || passed(B.levels[L.n - 1].id) || passed(L.id) || Q.get('all') === '1';
const tanks = () => passed('L1') ? 3 : 2;

const TOUCH = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
let W = null, R = null, cur = null, keys = new Set(), stick = null, lastMove = 0, idleT = 0, noteT = 0;

/* ---------- sound: the rotor bed (a recorded wind loop whose pitch follows his speed) and the rain ---------- */
const bed = { a: null, rain: null };
function soundOn() {
  if (S.mute) { if (bed.a) bed.a.pause(); if (bed.rain) bed.rain.pause(); return; }
  if (!bed.a) { bed.a = new Audio('/sounds/game-sfx-wind.mp3'); bed.a.loop = true; bed.a.volume = 0.22; }
  bed.a.play().catch(() => {});
  if (R && B.level(R.lv).mood === 'storm' && !P.calm) { if (!bed.rain) { bed.rain = new Audio('/sounds/sfx-rain.mp3'); bed.rain.loop = true; bed.rain.volume = 0.25; } bed.rain.play().catch(() => {}); }
  else if (bed.rain) bed.rain.pause();
}
function sfx(n, v) { K.sound(SOUND[n] || n, v); }

/* ---------- start ---------- */
(async function boot() {
  try { W = await createWorld($('#world')); } catch (e) { ui.innerHTML = '<div class="jr-screen"><div class="jr-card"><h2>Jungle Rescue</h2><p>This computer cannot draw the 3D valley.</p></div></div>'; throw e; }
  W.paint(P.paint); W.calm(P.calm || K.still()); W.onBird(onBird); W.onLightning(() => { if (!P.calm) setTimeout(() => sfx('thunder', 0.35), 400); });
  W.setLevel(B.levels[0]); W.attract(true);
  window.JR = { W, B, state: () => ({ lv: R && R.lv, phase: R && R.phase, i: R && R.i, item: cur, right: R ? R.right : 0, miss: R ? R.miss : 0, bank: R ? R.bank : 0, rescued: R ? R.rescued : 0, check: R && R.checkRight }), P: () => P };
  wireInput(); tick();
  const lv = Q.get('lv') || (Q.get('level') ? 'L' + Q.get('level') : null);
  if (lv && B.level(lv)) intro(lv); else title();
})();

function title() {
  R = null; cur = null; hideGame(); W.attract(true); W.setLevel(B.levels[0]); K.music.play('game-music-play');
  const next = B.levels.find(l => !passed(l.id) && opened(l)) || B.levels[B.levels.length - 1];
  ui.innerHTML = '<div class="jr-screen"><div class="jr-card">' +
    '<h1 class="jr-title">JUNGLE RESCUE</h1><p class="jr-sub">The river flooded the valley. You fly the rescue helicopter.</p>' +
    '<div class="jr-path">' + B.levels.map(l => { const p = P.lv[l.id] || {}, o = opened(l);
      return '<button data-lv="' + l.id + '" class="' + (l.id === next.id ? 'on' : '') + '"' + (o ? '' : ' disabled') + '><b>' + (l.n + 1) + '. ' + esc(l.name) + '</b>' +
        '<span class="stars">' + (o ? '★'.repeat(p.stars || 0) + '☆'.repeat(3 - (p.stars || 0)) : '🔒') + '</span></button>'; }).join('') + '</div>' +
    '<div class="jr-paint">Paint: ' + PAINTS.map(p => '<button data-paint="' + p.id + '" aria-label="' + p.name + '" title="' + p.name + (p.lv && !passed(p.lv) ? ' (finish stage ' + (B.level(p.lv).n + 1) + ')' : '') + '" style="background:' + p.c + '" class="' + (P.paint === p.id ? 'on' : '') + '"' + (p.lv && !passed(p.lv) ? ' disabled' : '') + '></button>').join('') + '</div>' +
    '<button class="jr-go" id="go">Fly: ' + esc(next.name) + '</button>' +
    '<div class="jr-keys">' + (TOUCH ? 'Drag anywhere to fly · the gold button lowers the winch' : '<kbd>←↑→↓</kbd> fly · <kbd>Space</kbd> winch or drop · <kbd>T</kbd> turbo · <kbd>P</kbd> pause') + '<br><button class="jr-plain" id="calm">' + (P.calm ? 'Calm: on' : 'Calm: off') + '</button></div>' +
    '</div></div>';
  ui.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => intro(b.dataset.lv));
  ui.querySelectorAll('[data-paint]').forEach(b => b.onclick = () => { P.paint = b.dataset.paint; save(); W.paint(P.paint); title(); });
  $('#go').onclick = () => intro(next.id);
  $('#calm').onclick = () => { P.calm = !P.calm; save(); W.calm(P.calm); title(); };
}

/* the stage card: what this stage teaches, then the model (first time) or straight in */
function intro(id) {
  const L = B.level(id); W.attract(false); W.setLevel(L); W.calm(P.calm || K.still()); K.music.play(L.mood === 'storm' ? 'game-music-boss' : 'game-music-play');
  const seed = (Date.now() & 0xffff) + L.n * 977;
  R = { lv: id, seed, items: B.run(id, seed), i: 0, phase: 'intro', right: 0, miss: 0, firstRight: 0, scored: 0, rescued: 0, bank: 0, streak: 0, checkRight: 0, checkN: 0, recent: [], birdT: 18, t0: Date.now() };
  S.mount({ grower: { label: L.mood === 'gold' ? 'Supply board' : 'Rescue board', slots: R.items.length }, key: 'jungle-' + id }); drawHud();
  setupWorld();
  ui.innerHTML = '<div class="jr-screen"><div class="jr-card"><p class="jr-sub" style="margin:0">Stage ' + (L.n + 1) + '</p><h2>' + esc(L.name) + '</h2>' +
    '<p><b>' + esc(L.can) + '</b></p><p>' + esc(story(id)) + '</p>' +
    '<button class="jr-go" id="go">' + (P.seen[id] ? 'Take off' : 'Show me first') + '</button>' + (P.seen[id] ? '<br><button class="jr-plain" id="watch">Show me how</button>' : '') +
    '<br><button class="jr-plain" id="back">Stages</button></div></div>';
  S.speak(L.can);
  $('#go').onclick = () => P.seen[id] ? play() : model();
  if ($('#watch')) $('#watch').onclick = model;
  $('#back').onclick = title;
}
function story(id) {
  return { L1: 'Families are on their roofs. Base radios each point. Fly there and lower the winch.',
    L2: 'The camps need food. They sit on a rule line. Work out the next camp and drop a crate.',
    L3: 'Night and a storm. Base is at (0, 0). Some hikers are left of 0 or below 0. The river is the line at up 0. The ridge is the line at across 0.' }[id];
}

/* ---------- the world for this stage: roofs and people, camps, rocks ---------- */
function setupWorld() {
  const L = B.level(R.lv); W.clearSpots(); W.clearSmoke(); W.clearFlares(); W.ruleLine(null); W.raftClear(); W.zipClear(); W.span(null); R.saved = [];
  if (L.mood !== 'gold') {
    const taken = {}, add = (x, y, folk) => { const k = x + ',' + y; if (x < L.min || x > L.max || y < L.min || y > L.max || (L.min < 0 && (!x || !y))) return; if (taken[k] != null && taken[k] >= folk) return; taken[k] = folk; W.addSpot(x, y, L.min < 0 ? 'rock' : 'roof', folk); };
    R.items.forEach(it => { if (it.keys || it.kind === 'raft') return; add(it.x, it.y, 2 + (it.x + it.y) % 2); add(it.y, it.x, 2); if (L.min < 0) { add(-it.x, it.y, 2); add(it.x, -it.y, 1); } });
    const r = B.rng(R.seed + 3); for (let n = 0; n < 10; n++) add(Math.round(L.min + r() * (L.max - L.min)), Math.round(L.min + r() * (L.max - L.min)), r() < 0.5 ? 0 : 1);
  }
}
/* G-JUNGLE-2: the raft and the zip line need their crossings clear; a roof or rock that stood there comes back after */
function clearFor(pts) { pts.forEach(q => { const s = W.spot(q[0], q[1]); if (s) { R.saved.push([q[0], q[1], s.kind, s.people.length]); W.removeSpot(q[0], q[1]); } }); }
function restoreSaved() { (R.saved || []).forEach(q => W.addSpot(q[0], q[1], q[2], q[3])); R.saved = []; }
function marksOf(it) {
  return it.kind === 'zip' ? [[it.A[0], it.A[1], '#4aa3ff'], [it.B[0], it.B[1], '#7dff8a']] : it.kind === 'raft' ? it.corners.map(q => [q[0], q[1], '#ffb020'])
    : it.keys ? [[it.x, it.y, '#ff3b2a']] : it.kind === 'mirror' ? [[it.from[0], it.from[1], '#4aa3ff']] : it.kind === 'walk' ? [[it.from[0], it.from[1], '#9ad0ff']] : [];
}
function setupItem(it) {
  const L = B.level(R.lv); W.clearFlares(); W.raftClear(); W.zipClear(); W.span(null); restoreSaved();
  if (it.kind === 'raft') { clearFor(it.corners.concat([[it.x, it.y]])); W.raftSet(it.corners); return; }
  if (it.kind === 'zip') { clearFor([it.A, it.B]); W.zipSet(it.A, it.B); return; }
  if (it.rule) {   /* the camps on the rule: the shown ones are supplied (smoke, the dotted line); the rest are tents in the jungle, one of them his */
    W.clearSpots(); W.clearSmoke();
    it.shown.forEach(p => { W.addSpot(p[0], p[1], 'camp', 1); W.smoke(p[0], p[1]); });
    W.ruleLine(it.shown);
    const d = [[it.x, it.y], [it.y, it.x], [it.x, it.x + it.rule.a], [it.x + 1, it.y], [it.x, it.y + 1], [it.x - 1, it.y - 1]], r = B.rng(R.seed + R.i * 7);
    for (let n = 0; n < 4; n++) d.push([Math.round(r() * 10), Math.round(r() * 10)]);
    d.forEach(p => { if (p[0] >= 0 && p[0] <= 10 && p[1] >= 0 && p[1] <= 10 && !it.shown.some(s => s[0] === p[0] && s[1] === p[1])) W.addSpot(p[0], p[1], 'camp', 0); });
  } else if (L.mood === 'gold' && !it.keys) {   /* a rescue in the supply stage: put the roofs back */
    W.clearSpots(); W.clearSmoke(); W.ruleLine(null); [[it.x, it.y, 2], [it.y, it.x, 2], [it.x + 1, it.y, 1], [it.x, it.y - 1, 0]].forEach(p => { if (p[0] <= 10 && p[1] >= 0) W.addSpot(p[0], p[1], 'roof', p[2]); });
  }
  if (it.keys) { W.flare(it.x, it.y); sfx('flare', 0.4); }
  if (it.kind === 'walk') W.smoke(it.from[0], it.from[1], 0x9ad0ff);
  if (it.kind === 'mirror') W.flare(it.from[0], it.from[1], 0x4aa3ff);
}

/* ---------- I do: base flies one, across first, then up ---------- */
async function model() { await showMe(R.items[0], 'Watch me'); afterModel(); }
/* I do: he watches one point done, step by step (the model, a new kind's first time, and a mistake made twice) */
async function showMe(it, title) {
  ui.innerHTML = ''; showGame(); R.phase = 'model';
  const st = B.steps(it); cur = null; setupItem(it);
  R.marks = marksOf(it);
  radioCard(title, it, '<div class="step" id="mstep">' + esc(st[0]) + '</div>', '<button class="jr-plain" id="skip" style="margin:6px 0 0">Skip</button>');
  $('#skip').onclick = () => { R.skipModel = true; W.stopAuto(); };
  S.speak(it.say + ' ' + st.join(' '));
  if (it.kind === 'zip') {   /* fly to the hikers, glow the steps between the trees, count them, fire the cable */
    await W.autoTo(it.A[0], it.A[1]); if (R.skipModel) return;
    W.span(it.A, it.B); $('#mstep').textContent = st[1]; await wait(2600); if (R.skipModel) return;
    $('#mstep').textContent = st[2]; sfx('turbo', 0.35); W.focus(it.A[0], it.A[1], it.B[0], it.B[1], 3.6); await W.zipFire(it.n, true); W.span(null); await wait(1800); return;
  }
  if (it.kind === 'raft') {   /* across like one barrel, up like another: fly there and drop the 4th barrel */
    W.guide({ col: it.x, colTo: it.y }); await W.autoTo(it.x, it.sameX[1]); if (R.skipModel) return;
    $('#mstep').textContent = st[1]; W.guide({ col: it.x, colTo: it.y, row: it.y, rowTo: it.x }); await W.autoTo(it.x, it.y); if (R.skipModel) return;
    $('#mstep').textContent = st[2]; sfx('drop', 0.5); { const xs = it.corners.map(q => q[0]).concat(it.x), ys = it.corners.map(q => q[1]).concat(it.y); W.focus(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), 3.6); }
    const b = await W.raftDrop(it.x, it.y); await W.raftClose(true, it.x, it.y, b); sfx('win', 0.5); await wait(1200); return;
  }
  if (it.keys) {   /* a flare: the model names it from the map */
    await wait(1800); if (R.skipModel) return;
    W.guide({ col: it.x, colTo: it.y, row: it.y, rowTo: it.x }); $('#mstep').textContent = st[0] + ' ' + st[1]; await wait(2200); if (R.skipModel) return; $('#mstep').textContent = st[2]; await wait(1600); W.guide(null); return;
  }
  if (it.kind === 'mirror' || it.kind === 'walk') {   /* fly to the start, then across the line to the point */
    await W.autoTo(it.from[0], it.from[1]); if (R.skipModel) return;
    $('#mstep').textContent = st[1]; await wait(1400); if (R.skipModel) return;
    W.guide({ col: it.x, colTo: it.y, row: it.y, rowTo: it.x }); await W.autoTo(it.x, it.y); if (R.skipModel) return;
  } else {
    W.guide({ col: it.x, colTo: it.y });
    await W.autoTo(it.x, B.level(R.lv).min < 0 ? 0 : B.level(R.lv).min); if (R.skipModel) return;
    $('#mstep').textContent = st[1]; W.guide({ col: it.x, colTo: it.y, row: it.y, rowTo: it.x });
    await W.autoTo(it.x, it.y); if (R.skipModel) return;
  }
  $('#mstep').textContent = st[2];
  if (it.rule) await W.crate(it.x, it.y); else await W.winch(it.x, it.y, true);
  W.burst(it.x, it.y); sfx('win', 0.5); await wait(700);
}
/* teach again (TEACH-PRACTICE-DEEPEN: a new kind is shown before he tries it; the same mistake twice sends him back to the teaching):
   he watches a fresh point of the same kind, then does his own point together with the coach */
function demoOf(it) {
  const L = B.level(R.lv), r = B.rng(R.seed * 13 + R.i * 101 + (R.miss || 0)); let d, n = 0;
  /* a zip demo is the OTHER kind (across 0 / one side) from his coached one, so both are shown or coached before he is alone (REV SHOULD 3) */
  do { d = B.make(it.kind, r, L); n++; } while (n < 60 && ((d.x === it.x && d.y === it.y) || (it.over && d.over !== it.over) || (!!d.hidden !== !!it.hidden) || (it.kind === 'zip' && d.cross === it.cross)));
  return d;
}
async function teachAgain(it, title) {
  if (!R || R.teaching) return; R.teaching = true; const own = R;
  await showMe(demoOf(it), title);
  W.guide(null); own.skipModel = false; own.teaching = false; if (R !== own || R.phase !== 'model') return;
  setupWorld(); R.phase = 'play'; cur = it; it.t0 = Date.now(); it.tries = it.tries || 0; it.coach = true; it.moved = false; it.done = false; it.arrived = false; it.off = [];
  setupItem(it); drawRadio(); updateAct();
  R.marks = marksOf(it);
  S.speak('Now you. ' + it.say);
}
function afterModel() {
  W.guide(null); P.seen[R.lv] = 1; save(); R.skipModel = false; setupWorld(); W.put(B.level(R.lv).min < 0 ? 0 : B.level(R.lv).min, B.level(R.lv).min < 0 ? -1 : B.level(R.lv).min);
  R.coach = true; play();
}

/* ---------- you do (the first turn after a model is coached: we do) ---------- */
function play() { ui.innerHTML = ''; showGame(); R.phase = 'play'; soundOn(); next(); if (TOUCH) say('Drag anywhere to fly. The gold button lowers the winch.'); }
function next() {
  if (!R) return;
  if (R.phase === 'play' && R.i >= R.items.length) return startCheck();
  if (R.phase === 'check' && R.i >= R.items.length) return finish();
  const it = R.items[R.i];
  if (R.phase === 'play' && it.kind === 'mirror' && !(R.shown = R.shown || {})[it.over]) { R.shown[it.over] = 1; S.item(); it.tries = 0; return teachAgain(it, 'New: the mirror point'); }
  /* G-JUNGLE-2: a new mission is shown the first time he meets it (kept on this computer), then his own is coached */
  if (R.phase === 'play' && (it.kind === 'raft' || it.kind === 'zip') && !(P.kinds = P.kinds || {})[it.kind]) { P.kinds[it.kind] = 1; save(); S.item(); it.tries = 0; return teachAgain(it, it.kind === 'raft' ? 'New: build the raft' : 'New: the zip line'); }
  cur = it; it.tries = it.tries || 0; it.moved = false; it.t0 = Date.now();
  it.coach = !!R.coach && R.phase === 'play'; R.coach = false;
  W.guide(null); S.item(); setupItem(it); drawRadio(); updateAct();
  R.marks = marksOf(it);
  S.speak(it.say);
}
function drawRadio(extra) {
  const it = cur, L = B.level(R.lv);
  const who = R.phase === 'check' ? 'Check · on your own · ' + (R.i + 1) + ' of ' + R.items.length : (it.coach ? 'We do it together' : 'Base to Rescue One') + ' · ' + (R.i + 1) + ' of ' + R.items.length;
  let body = '';
  if (it.rule) { const gap = it.x !== it.shown[it.shown.length - 1][0] + 1 ? '<span>…</span>' : '';
    body += '<div class="rule"><span>across</span>' + it.shown.map(p => '<span>' + p[0] + '</span>').join('') + gap + '<span>' + it.x + '</span></div><div class="rule" style="margin-left:6px"><span>up</span>' + it.shown.map(p => '<span>' + p[1] + '</span>').join('') + gap + '<span style="color:#ffd23a">?</span></div>'; }
  if (it.kind === 'raft') body += '<div class="rule"><span>barrels</span>' + it.corners.map(q => '<span>' + esc(B.P(q[0], q[1])) + '</span>').join('') + '<span style="color:#ffd23a">?</span></div>';
  if (it.kind === 'zip') body += '<div class="rule"><span>hikers</span><span>' + esc(B.P(it.A[0], it.A[1])) + '</span><span>tree</span><span>' + esc(B.P(it.B[0], it.B[1])) + '</span></div>';
  if (it.coach || it.helped) body += '<div class="step" id="cstep">' + esc(coachLine()) + '</div>';
  if (extra) body += extra;
  if (it.keys) body += '<div class="keys">' + it.keys.map((k, i) => { const [x, y] = k.split(',').map(Number), t = k.indexOf('len:') === 0 ? 'Cable ' + k.slice(4) : B.P(x, y);
    return '<button data-k="' + k + '"' + (it.arrived && !(it.off || []).includes(k) ? '' : ' disabled') + '><small>' + (i + 1) + '</small>' + esc(t) + '</button>'; }).join('') + '</div>';
  radioCard(who, it, body);
  radio.querySelectorAll('[data-k]').forEach(b => b.onclick = () => answer(b.dataset.k, b));
}
function radioCard(who, it, body, tail) {
  const ask = esc(it.ask).replace(/\(([^)]*)\)/g, '<b>($1)</b>');
  radio.hidden = false; radio.className = 'jr-radio';
  radio.innerHTML = '<div class="who"><span>' + esc(who) + '</span><button class="say" aria-label="Say it again">🔊</button></div><div class="ask">' + ask + '</div>' + (body || '') + (tail || '');
  radio.querySelector('.say').onclick = () => S.speak(it.say);
}
function coachLine() {   /* the coached step follows where he is: across first, then up */
  const it = cur, s = W.state(), st = B.steps(it);
  if (it.kind === 'zip') return it.arrived ? st[1] : 'Fly to the hikers at ' + B.P(it.A[0], it.A[1]) + '.';
  if (it.keys) return st[0] + ' ' + st[1];
  if (it.rule || it.kind === 'walk' || it.kind === 'mirror' || it.kind === 'raft') return st[1];
  const n = (v) => v < 0 ? '\u2212' + (-v) : String(v);
  if (s.ok && s.x === it.x && s.y === it.y) return 'You are there! ' + (TOUCH ? 'Tap the gold button.' : 'Press Space for the winch.');
  if (Math.abs(s.gx - it.x) > 0.45) return (TOUCH ? 'Drag to fly. ' : '') + 'Fly across to ' + n(it.x) + ' on the orange numbers' + (it.x < 0 ? ', left of 0.' : '.');
  if (Math.abs(s.gy - it.y) > 0.45) return 'Across ' + n(it.x) + ' ✓  Now fly ' + (it.y < 0 ? 'down' : 'up') + ' to ' + n(it.y) + ' on the blue numbers.';
  return 'Almost! Line up right over the buoy.';
}

/* ---------- his answer ---------- */
function act() {
  if (!R || !cur || cur.done || W.paused() || W.busy() || R.phase === 'model') return;
  if (cur.kind === 'zip') return flash(cur.arrived ? 'Pick the cable on the radio.' : 'Fly to the hikers first.');
  if (cur.keys) return flash(cur.arrived ? 'Pick its point on the radio.' : 'Fly over the red flare first.');
  const s = W.state();
  if (!cur.moved) return flash(cur.kind === 'raft' ? 'Fly there first. Then drop the barrel.' : 'Fly there first. Then lower the winch.');
  if (!s.ok) return flash('Line up over a buoy first.');
  answer(s.x + ',' + s.y);
}
async function answer(k, el) {
  const it = cur; if (!it || it.done || R.busy) return;
  if (it.keys && !it.arrived) return flash(it.kind === 'zip' ? 'Fly to the hikers first.' : 'Fly over the red flare first.');
  R.busy = true;
  const v = B.judge(it, k), [x, y] = k.split(',').map(Number), first = it.tries === 0;
  it.tries++;
  if (it.kind === 'zip' || it.kind === 'raft') document.body.classList.add('jr-watch');
  if (it.kind === 'zip') { W.zipSet(it.A, it.B); W.focus(it.A[0], it.A[1], it.B[0], it.B[1], v.ok ? 3.4 : 2.4); sfx('turbo', 0.35); await W.zipFire(Number(k.slice(4)), v.ok); if (!v.ok) sfx('drop', 0.4); }   /* a missed cable stays in the water until his next try */
  else if (it.kind === 'raft') { sfx('drop', 0.5); const xs = it.corners.map(q => q[0]).concat(x), ys = it.corners.map(q => q[1]).concat(y);
    W.focus(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), v.ok ? 3.6 : 2.6); const b = await W.raftDrop(x, y); sfx('land', 0.4); await W.raftClose(v.ok, x, y, b); }
  else if (!it.keys) {
    if (it.rule) { sfx('drop', 0.5); W.crate(x, y).then(() => { sfx('land', 0.4); if (v.ok) { W.smoke(x, y); W.addSpot(x, y, 'camp', 1); W.ruleLine(it.shown.concat([[x, y]])); } else W.smoke(x, y, 0xff8a6a); }); await wait(350); }
    else await W.winch(x, y, v.ok && !!(W.spot(x, y) || {}).people);
  }
  if (v.ok && (it.kind === 'zip' || it.kind === 'raft')) await wait(700);   /* a moment to watch the hikers ride / the deck lay */
  document.body.classList.remove('jr-watch');
  R.busy = false; if (cur !== it || it.done) return;
  if (v.ok) return right(it, first, el);
  wrong(it, v, el);
}
function right(it, first, el) {
  it.done = true;   /* answered: a second press in the moment before the next point counts nothing */
  const counts = first && !it.coach && !it.helped;
  R.right++; if (R.phase === 'check') { R.checkN++; if (first) R.checkRight++; }
  if (counts) { R.firstRight++; R.streak++; if (R.bank < tanks()) R.bank++; } else if (!first) R.streak = 0;
  if (R.phase === 'play') { R.scored++; if (!it.coach) R.recent.push(first ? 1 : 0); }
  R.rescued++; if (R.phase === 'play' && !it.coach) { R.playN = (R.playN || 0) + 1; if (counts) R.playFirst = (R.playFirst || 0) + 1; }
  S.right(el || radio, { what: it.rule ? 'the next camp' : it.kind === 'raft' ? 'the raft' : it.kind === 'zip' ? 'the cable' : 'the point' });
  sfx(it.rule ? 'right' : 'win', 0.55); W.burst(it.x, it.y, R.streak >= 3 ? 70 : 40); K.music.level(R.streak);
  if (R.streak && R.streak % 5 === 0) { sfx('fan', 0.5); for (let i = 0; i < 3; i++) setTimeout(() => W.burst(it.x + (Math.random() - 0.5) * 3, it.y + (Math.random() - 0.5) * 3, 60), i * 250); }
  radio.classList.add('ok');
  if (it.keys) { const s = radio.querySelector('.keys'); if (s) s.innerHTML = '<div class="step">' + (it.kind === 'zip' ? 'A ' + it.n + '-step cable. It holds! The hikers zip across.' : 'Base copies ' + esc(B.P(it.x, it.y)) + '. A boat is on the way!') + '</div>'; }
  if (it.kind === 'raft') say(pick(['The raft holds! The family sails to dry land.', 'Four corners, square and tight. Off they sail!', 'A real raft! Everyone is aboard.']));
  if (R.phase === 'play' && counts && Math.random() < 0.55) say(pick(BASE[R.lv]));
  adapt(); drawHud(); updateAct();
  rise();
  R.i++; setTimeout(next, it.kind === 'zip' ? 1700 : it.keys ? 1100 : it.kind === 'raft' ? 1300 : 650);
}
function wrong(it, v, el) {
  R.miss++; R.streak = 0; if (R.phase === 'check' && it.tries === 1) R.checkN++;
  if (R.phase === 'play') R.recent.push(0);
  S.wrong(el || radio); sfx('miss', 0.45); K.music.level(0);
  if (it.tries >= 2 && R.phase !== 'check') it.helped = true;
  const help = it.helped ? '<div class="step">' + B.steps(it).map(esc).join(' ') + '</div>' : '';
  drawRadio('<div class="why">' + esc(v.why) + '</div>' + help);
  radio.classList.add('bad');
  if (it.helped && !it.keys) W.guide({ col: it.x, colTo: it.y, row: it.y, rowTo: it.x });
  if (it.helped && it.kind === 'zip') W.span(it.A, it.B);
  if (it.keys) { it.off = (it.off || []).concat(el && el.dataset ? [el.dataset.k] : []); radio.querySelectorAll('[data-k]').forEach(b => { if (it.off.indexOf(b.dataset.k) >= 0) b.disabled = true; }); }
  S.speak(v.why); drawHud();
  it.moved = false;   /* he flies again for the next try */
  if (R.phase === 'play' && v.slip && v.slip !== 'far') {   /* the same mistake on two points: watch it again (REV-G-JUNGLE-2 MUST 3) */
    R.slipOn = R.slipOn || {};
    if (R.slipOn[v.slip] !== undefined && R.slipOn[v.slip] !== it) { delete R.slipOn[v.slip]; it.helped = true; setTimeout(() => { if (cur === it && !it.done && R.phase === 'play') teachAgain(it, 'Watch me again'); }, 2600); }
    else R.slipOn[v.slip] = it;
  }
}
/* pressure (FOCUS-TRAINING): every 3 answers, toward about 8 of 10 first time; only after his first 5; the skill never moves */
function adapt() {
  if (R.recent.length < 5 || R.recent.length % 3) return;
  const last = R.recent.slice(-6), p = last.reduce((a, b) => a + b, 0) / last.length;
  R.press = Math.max(0, Math.min(2, (R.press || 0) + (p >= 0.85 ? 1 : p < 0.6 ? -1 : 0)));
  W.speed(1 + R.press * 0.12);
}

/* ---------- the check: 4 fresh points, on his own ---------- */
function startCheck() {
  R.phase = 'check'; R.items = B.check(R.lv, R.seed, R.items); R.i = 0; R.checkRight = 0; R.checkN = 0; W.guide(null); setupWorld();
  const L = B.level(R.lv);
  if (L.mood !== 'gold') { W.clearSpots(); const taken = {}; R.items.forEach(it => { if (it.keys || it.kind === 'raft') return; [[it.x, it.y, 2], [it.y, it.x, 2]].concat(L.min < 0 ? [[-it.x, it.y, 1], [it.x, -it.y, 1]] : []).forEach(p => { const k = p[0] + ',' + p[1]; if (taken[k] || (L.min < 0 && (!p[0] || !p[1]))) return; taken[k] = 1; W.addSpot(p[0], p[1], L.min < 0 ? 'rock' : 'roof', p[2]); }); }); }
  say('Check time. Four points, on your own. No help.'); S.speak('Check time. Four points on your own.');
  setTimeout(next, 900);
}
function finish() {
  const L = B.level(R.lv), acc = (R.playFirst || 0) / Math.max(1, R.playN || 0);
  const pass = R.checkRight >= 3, stars = !pass ? (R.checkRight >= 2 ? 1 : 0) : (acc >= 0.85 && R.checkRight === 4 ? 3 : acc >= 0.6 ? 2 : 1);
  const was = passed(R.lv), old = P.lv[R.lv] || {}; P.lv[R.lv] = { pass: was || pass, stars: Math.max(old.stars || 0, stars), best: Math.max(old.best || 0, R.firstRight), plays: (old.plays || 0) + 1 }; save();
  hideGame(); W.burst(0, 0, 0); cur = null; R.phase = 'end';
  if (pass) { sfx(L.n === 2 ? 'master' : 'level', 0.6); for (let i = 0; i < 6; i++) setTimeout(() => W.burst(L.min + Math.random() * (L.max - L.min), L.min + Math.random() * (L.max - L.min), 70), i * 300); }
  const g = GEAR[R.lv], gear = pass && !was && g ? '<div class="jr-gear">' + (g.pic ? '<img src="' + g.pic + '" alt="Gold pilot wings">' : '') + '<div><b>New: ' + esc(g.name) + '</b><br>' + esc(g.what) + (g.also ? '<br>And: ' + esc(g.also) + '.' : '') + '</div></div>' : '';
  const nextL = B.levels[L.n + 1];
  ui.innerHTML = '<div class="jr-screen"><div class="jr-card"><h2>' + (pass ? 'Stage done!' : 'Good flying!') + '</h2>' + S.finish(stars) +
    (R.kits ? '<p>Medicine kits caught: <b>' + R.kits + '</b></p>' : '') + '<p>Check: <b>' + R.checkRight + ' of 4</b> on your own the first time.' + (pass ? '' : ' 3 of 4 opens the next stage.') + '</p>' + gear +
    (FROM ? '<button class="jr-go" id="lesson">Back to the lesson</button><br>' : pass && nextL ? '<button class="jr-go" id="nx">Next: ' + esc(nextL.name) + '</button><br>' : '<button class="jr-go" id="again">Fly again</button><br>') +
    (FROM || (pass && nextL) ? '<button class="jr-plain" id="again">Fly again</button>' : '') + '<button class="jr-plain" id="stages">Stages</button></div></div>';
  if ($('#lesson')) $('#lesson').onclick = () => { K.hush && K.hush(); window.parent.postMessage('half-done', location.origin); };
  if ($('#nx')) $('#nx').onclick = () => intro(nextL.id);
  $('#again').onclick = () => intro(R.lv); $('#stages').onclick = title;
}

/* ---------- pause: everything stops; Skip leaves the point unattempted (it comes back last) ---------- */
function pause(on) {
  if (!R || R.phase === 'end' || R.phase === 'intro') return;
  W.pause(on); if (bed.a) on ? bed.a.pause() : soundOn(); if (window.speechSynthesis && on) speechSynthesis.cancel();
  if (!on) { ui.innerHTML = ''; return; }
  ui.innerHTML = '<div class="jr-screen"><div class="jr-card"><h2>Paused</h2><p>Take your time. Nothing moves.</p><button class="jr-go" id="resume">Go on</button><br>' +
    (cur && R.phase === 'play' ? '<button class="jr-plain" id="skipit">Skip this one</button>' : '') + '<button class="jr-plain" id="pcalm">' + (P.calm ? 'Calm: on' : 'Calm: off') + '</button><button class="jr-plain" id="quit">Stages</button></div></div>';
  $('#resume').onclick = () => pause(false);
  if ($('#skipit')) $('#skipit').onclick = () => { const it = R.items.splice(R.i, 1)[0]; it.tries = 0; it.helped = false; R.items.push(it); pause(false); next(); };
  $('#pcalm').onclick = () => { P.calm = !P.calm; save(); W.calm(P.calm); pause(true); };
  $('#quit').onclick = () => { W.pause(false); title(); };
}

/* ---------- screen bits ---------- */
function showGame() { $('#ctl').hidden = false; $('#pause').hidden = false; $('#map').hidden = false; }
function hideGame() { $('#ctl').hidden = true; $('#pause').hidden = true; $('#map').hidden = true; radio.hidden = true; note.hidden = true; W && W.guide(null); }
function drawHud() { const h = $('#hud'); h.innerHTML = S.hud(); if (S.wire) S.wire(); const m = $('#st-mute'); if (m) m.addEventListener('click', () => setTimeout(soundOn, 0)); updateTurbo(); }
function updateTurbo() { const t = $('#turbo'); if (!R) return; t.disabled = !R.bank; $('#pips').textContent = '●'.repeat(R.bank) + '○'.repeat(Math.max(0, tanks() - R.bank)); }
function updateAct() { const a = $('#act'); if (!cur) return; a.textContent = cur.keys ? 'Radio ↑' : cur.rule || cur.kind === 'raft' ? 'Drop' : 'Winch'; }
function say(t) { note.textContent = t; note.hidden = false; noteT = 2.6; }
function flash(t) { say(t); }
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const wait = (ms) => new Promise(r => setTimeout(r, ms));
/* the flood rises a little with each point he finishes (suspense, never a clock: it cannot cost him anything) */
function rise() { const L = B.level(R.lv); if (L.mood === 'gold') return; const f = Math.min(1, (R.right + 1) / 14); W.flood(f);
  if (f >= 0.5 && !R.warned) { R.warned = true; setTimeout(() => say(L.mood === 'storm' ? 'The river is over its banks! Keep going!' : 'The water is rising! Keep going, Rescue One!'), 900); } }
const KITSAY = { L1: 'A medicine kit is floating by! Catch it if you can.', L2: 'A lost supply kit! Grab it on the way.', L3: 'A first-aid kit in the wind! Catch it!' };
function onKit() { R.kits = (R.kits || 0) + 1; sfx('win', 0.5); say(pick(['Got the kit! The clinic says thank you.', 'Kit caught! Nice flying.', 'Medicine kit safe!'])); }
function onBird() { if (!R) return; sfx('bump', 0.4); say(pick(BIRD)); }
function fireTurbo() { if (!R || !R.bank || W.paused() || W.busy()) return; R.bank--; W.turbo(2.2); sfx('turbo', 0.5); say('Turbo!'); updateTurbo(); }

/* ---------- input: keys, the stick, the buttons ---------- */
function wireInput() {
  const MOVE = { ArrowLeft: [-1, 0], KeyA: [-1, 0], Numpad4: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], Numpad6: [1, 0], ArrowUp: [0, 1], KeyW: [0, 1], Numpad8: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1], Numpad2: [0, -1],
    Numpad7: [-1, 1], Numpad9: [1, 1], Numpad1: [-1, -1], Numpad3: [1, -1] };
  addEventListener('keydown', (e) => {
    if (e.target && e.target.tagName === 'INPUT') return;
    if (MOVE[e.code]) { keys.add(e.code); e.preventDefault(); return; }
    if (e.repeat) return;
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Numpad0' || e.code === 'NumpadEnter') { if (ui.querySelector('.jr-go') && e.code !== 'Numpad0') return; e.preventDefault(); act(); }
    else if (e.code === 'KeyT' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'NumpadAdd') fireTurbo();
    else if (e.code === 'KeyP' || e.code === 'Escape') pause(!W.paused());
    else if (/^Digit[1-3]$/.test(e.code) && cur && cur.keys && !W.paused()) { const b = radio.querySelectorAll('[data-k]')[+e.code.slice(5) - 1]; if (b && !b.disabled) answer(b.dataset.k, b); else if (!cur.arrived) flash('Fly over the red flare first.'); }
  });
  addEventListener('keyup', (e) => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());
  $('#act').onclick = act; $('#turbo').onclick = fireTurbo; $('#pause').onclick = () => pause(!W.paused());
  const cv = $('#world'), sk = $('#stick'), knob = sk.querySelector('i');
  addEventListener('pointerdown', () => soundOn(), { once: true });
  cv.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') document.body.classList.add('touch');
    if (!R || R.phase === 'end') return;
    stick = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; cv.setPointerCapture(e.pointerId);
    if (e.pointerType === 'touch') { sk.style.left = (e.clientX - 60) + 'px'; sk.style.top = (e.clientY - 60) + 'px'; sk.style.bottom = 'auto'; }
  });
  cv.addEventListener('pointermove', (e) => { if (!stick || e.pointerId !== stick.id) return; stick.dx = e.clientX - stick.x; stick.dy = e.clientY - stick.y;
    const d = Math.hypot(stick.dx, stick.dy), m = Math.min(1, d / 46); knob.style.transform = d ? 'translate(' + (stick.dx / d * m * 34) + 'px,' + (stick.dy / d * m * 34) + 'px)' : ''; });
  const end = (e) => { if (stick && e.pointerId === stick.id) { stick = null; knob.style.transform = ''; sk.style.left = ''; sk.style.top = ''; sk.style.bottom = ''; } };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
}
function tick() {
  requestAnimationFrame(tick);
  if (!W) return; const now = performance.now(), dt = Math.min(0.1, (now - (tick.t || now)) / 1000); tick.t = now;
  let x = 0, y = 0;
  const MOVEV = { ArrowLeft: [-1, 0], KeyA: [-1, 0], Numpad4: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], Numpad6: [1, 0], ArrowUp: [0, 1], KeyW: [0, 1], Numpad8: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1], Numpad2: [0, -1], Numpad7: [-1, 1], Numpad9: [1, 1], Numpad1: [-1, -1], Numpad3: [1, -1] };
  keys.forEach(k => { const v = MOVEV[k]; if (v) { x += v[0]; y += v[1]; } });
  if (stick) { const d = Math.hypot(stick.dx, stick.dy); if (d > 8) { const m = Math.min(1, d / 46); x += stick.dx / d * m; y -= stick.dy / d * m; } }
  const playing = R && (R.phase === 'play' || R.phase === 'check') && !W.paused();
  if (playing && !W.busy()) { const l = Math.hypot(x, y); W.input(l > 1 ? x / l : x, l > 1 ? y / l : y); if (l > 0.1) { lastMove = now; if (cur) cur.moved = true; } }
  else if (R && R.phase !== 'model' && !W.busy()) W.input(0, 0);
  /* the coached line follows him; the action button glows when he is over a buoy */
  if (playing && cur) {
    const s0 = W.state();
    if (cur.keys && !cur.arrived && s0.ok && s0.x === cur.x && s0.y === cur.y) { cur.arrived = true; drawRadio(); sfx('right', 0.3); say(cur.kind === 'zip' ? 'You are at the hikers. Pick the cable.' : 'You are over the flare. Now radio its point.'); }
    if (cur.coach && !cur.helped && !cur.keys) W.guide(Math.abs(s0.gx - cur.x) > 0.45 ? { col: cur.x, colTo: cur.y } : { col: cur.x, colTo: cur.y, row: cur.y, rowTo: cur.x });
    if ((cur.coach || cur.helped) && $('#cstep')) $('#cstep').textContent = coachLine();
    const s = W.state(); $('#act').classList.toggle('ready', !cur.keys && s.ok && cur.moved);
    if (now - lastMove > 20000 && !W.busy()) { lastMove = now; say(document.body.classList.contains('touch') ? 'Drag on the screen to fly. Tap the gold button.' : 'Arrows to fly. Space for the winch.'); }
    R.kitT = (R.kitT == null ? 14 : R.kitT) - dt; if (R.kitT <= 0 && !P.calm) { R.kitT = 26 + Math.random() * 10; if (W.kit(onKit)) say(KITSAY[R.lv] || KITSAY.L1); }
    R.birdT -= dt; if (R.birdT <= 0 && R.phase === 'play' && !P.calm) { R.birdT = 22 - (R.press || 0) * 5 + Math.random() * 8; W.flock(Math.random() < 0.5 ? 1 : -1); }
    if (bed.a && !S.mute) bed.a.playbackRate = 0.85 + Math.min(0.5, W.state().speed / 40);
  }
  if (noteT > 0) { noteT -= dt; if (noteT <= 0) note.hidden = true; }
  drawMap(); drawRulers();
}

/* ---------- the rescue map ---------- */
function drawMap() {
  const m = $('#map'); if (m.hidden || !R) return; const c = m.querySelector('canvas'), g = c.getContext('2d'), L = B.level(R.lv), n = L.max - L.min, pad = 24, sz = 200 - pad - 10, step = sz / n;
  const px = (x) => pad + (x - L.min) * step, py = (y) => 200 - pad - (y - L.min) * step;
  g.clearRect(0, 0, 200, 200); g.lineWidth = 1; g.strokeStyle = 'rgba(233,251,255,.35)';
  for (let i = L.min; i <= L.max; i++) { g.beginPath(); g.moveTo(px(i), py(L.min)); g.lineTo(px(i), py(L.max)); g.moveTo(px(L.min), py(i)); g.lineTo(px(L.max), py(i)); g.stroke(); }
  const ax = L.min < 0 ? 0 : L.min; g.strokeStyle = '#ffc83a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(px(L.min), py(ax)); g.lineTo(px(L.max), py(ax)); g.moveTo(px(ax), py(L.min)); g.lineTo(px(ax), py(L.max)); g.stroke();
  g.font = '800 11px Andika, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = L.min; i <= L.max; i += (n > 10 ? 2 : 1)) {
    const t = i < 0 ? '\u2212' + (-i) : String(i);
    g.fillStyle = '#ff9a5c'; g.fillText(t, px(i), L.min < 0 ? py(0) + 9 : py(L.min) + 12);
    if (i !== ax || L.min >= 0) { g.fillStyle = '#7fb8ff'; g.fillText(t, L.min < 0 ? px(0) - 9 : px(L.min) - 12, py(i)); }
  }
  (R.marks || []).forEach(m => { g.fillStyle = m[2]; g.beginPath(); g.arc(px(m[0]), py(m[1]), 5, 0, 6.283); g.fill(); });
  const s = W.state(); g.save(); g.translate(px(s.gx), py(s.gy)); g.fillStyle = '#ff6a1b'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 6, 0, 6.283); g.fill(); g.stroke(); g.restore();
}

window.addEventListener('message', (e) => { if (e.data === 'pause') pause(true); });

/* ---------- rulers on the screen edges (REV 12-24 MUST 5 / SHOULD 1): wherever he flies, the across number of each column he can see
   sits on a band near the bottom, the up number of each row on the left edge; the column and row under him are bigger. They are the
   grid's own numbers (as on a map's frame), never the answer. Hidden when that axis's own boards are on the screen already. */
function drawRulers() {
  const c = $('#rulers'); if (!c) return; const w = innerWidth, h = innerHeight;
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const g = c.getContext('2d'); g.clearRect(0, 0, w, h);
  if (!R || !(R.phase === 'play' || R.phase === 'check' || R.phase === 'model') || W.paused()) return;
  const L = B.level(R.lv), s = W.state(), ax0 = L.min < 0 ? 0 : L.min;
  const Y = Math.round(h * (w < 600 ? 0.6 : 0.8)), X = 16;
  const pill = (t, x, y, bg, big) => { const f = big ? 20 : 15, pw = Math.max(26, t.length * f * 0.62 + 12), ph = f + 10; g.globalAlpha = big ? 0.98 : 0.8; g.fillStyle = bg;
    g.beginPath(); g.roundRect ? g.roundRect(x - pw / 2, y - ph / 2, pw, ph, 8) : g.rect(x - pw / 2, y - ph / 2, pw, ph); g.fill(); if (big) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = '#fff'; g.font = '900 ' + f + 'px Andika, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y + 1); g.globalAlpha = 1; };
  const nt = (i) => i < 0 ? '\u2212' + (-i) : String(i);
  const axisX = W.toScreen((L.min + L.max) / 2, ax0, 0), axisY = W.toScreen(ax0, (L.min + L.max) / 2, 0);
  const xBoardsShown = axisX.on && axisX.y > 200 && axisX.y < h - 110, yBoardsShown = axisY.on && axisY.x > 60 && axisY.x < w - 60;
  if (!xBoardsShown) for (let i = L.min; i <= L.max; i++) { const a = W.toScreen(i, L.min, 0), b = W.toScreen(i, L.max, 0);
    if ((Y - a.y) * (Y - b.y) > 0) continue; const x = a.x + (b.x - a.x) * (Y - a.y) / ((b.y - a.y) || 1); if (x < 20 || x > w - 20) continue;
    pill(nt(i), x, Y, '#e8602c', Math.abs(s.gx - i) < 0.45); }
  if (!yBoardsShown) for (let j = L.min; j <= L.max; j++) { const a = W.toScreen(L.min, j, 0), b = W.toScreen(L.max, j, 0);
    if ((X - a.x) * (X - b.x) > 0) continue; const y = a.y + (b.y - a.y) * (X - a.x) / ((b.x - a.x) || 1); if (y < 190 || y > h - 120) continue;
    pill(nt(j), X + 12, y, '#2a7bd6', Math.abs(s.gy - j) < 0.45); }
}
