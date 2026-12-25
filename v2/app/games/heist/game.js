/* v2/app/games/heist/game.js: THE GREAT HEIST MYSTERY (adventure #9 of Meir's 20, seat ADV-HEIST, 2026-12-24; GAMES-2-REBUILD.md).
   Ask, Meir's words: "The Great Heist Mystery: detective exploration: read clues, compare evidence, infer and solve mysteries; no
   instructions to commit crime." "An actual moving world ... the game should look exciting before the first academic question."
   THE GAME LOOP: the great lamp of Gull Point lighthouse is gone on the night the ship comes home. He walks the harbour as the detective
   with Reb Ezra. Each case is a stretch of quay: he walks to the things there and reads them; THE READING IS THE MOVE:
     Stage 1 (dusk, the docks): he marks the one thing that is a clue (walk to it, Space / tap "This is the clue"); its light runs to a door;
       he walks into the door the clue points to.
     Stage 2 (fog, the fish market): he reads three clues by lantern light, walks through the arch of what he thinks, then goes back to
       the clue that proves it.
     Stage 3 (storm, the lighthouse pier): waves sweep the stones (wait, then dash); at each stop a witness, a note or the log book:
       he taps the sentence that proves it, then what we can tell that it does not say. The last proof lights the great lamp.
   Teaching: each stage opens with one worked case (Reb Ezra shows the move, then the next part is his); a miss shows why in one line
   (GKIT.miss) and he tries again at once; two misses on one step light the place to look. No timer on his thinking; idle earns nothing.
   Money: only the shared stage and the server (S.right / S.wrong; a game pays a little). Pause: P or the Break button (all stops).
   Test hooks: window.__heist (state, B, act, go). Test: v2/tests/heist.js. */
import { createHarbour } from './world.js';

const B = window.HEISTBANK, S = window.STAGE, K = window.GKIT;
const $ = (q) => document.querySelector(q), ui = $('#ui');
const KEY = 'heist1', Q = new URLSearchParams(location.search), FROM = Q.get('from') === 'lesson';
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SOUND = { right: 'game-sfx-sparkle', door: 'sfx-door-slide', key: 'sfx-key', miss: 'game-sfx-soft-miss', wave: 'sfx-splash-1', step: 'sfx-tap-1', horn: 'game-sfx-horn', page: 'game-sfx-page', unlock: 'sfx-unlock-1', clue: 'sfx-scan' };
/* /sounds/game-sfx-sparkle.mp3 /sounds/sfx-door-slide.mp3 /sounds/sfx-key.mp3 /sounds/sfx-splash-1.mp3 /sounds/sfx-tap-1.mp3 /sounds/game-sfx-horn.mp3
   /sounds/sfx-unlock-1.mp3 /sounds/sfx-scan.mp3 /sounds/sfx-rain-thunder.mp3 /sounds/game-sfx-water.mp3 /sounds/game-music-city.mp3 /sounds/game-music-boss.mp3
   /sounds/mus-win-epic.mp3 /sounds/game-sfx-wind.mp3 /sounds/royal-step-gravel-1.mp3 /sounds/royal-step-gravel-2.mp3 /sounds/sfx-rain.mp3 */
const MUSIC = { 1: 'game-music-city', 2: 'game-music-play', 3: 'game-music-boss', 4: 'game-music-city' };
const GEAR = [
  { id: 'glass', st: 1, name: 'The brass magnifier', what: 'You can read clues from farther away.' },
  { id: 'lamp', st: 2, name: 'The storm lantern', what: 'Your light reaches much farther.' },
  { id: 'badge', st: 3, name: 'The Harbour Detective badge', what: 'Every case in Gull Point is open to you.' },
  { id: 'whistle', st: 4, name: 'The night watch whistle', what: 'You keep watch over the harbour.' }
];
const QUIP = {   /* Reb Ezra, after a case is solved: warm, short, never about a miss */
  1: ['A real detective reads everything.', 'The gulls are watching you work.', 'Good eyes! I almost missed that one.', 'My grandfather solved cases on this dock.', 'Write it in your notebook. Well, my notebook.'],
  2: ['Thinking AND proving. That is a detective.', 'Even in fog, you see clearly.', 'The fish smell is strong. Your thinking is stronger.', 'One clue, one reason. Perfect.'],
  4: ['Two clues. One answer. Well done.', 'The night watch sees everything.', 'Both clues fit. That is sure.', 'Quiet night. Good work.'],
  3: ['Hold your hat! Here comes the spray!', 'The ship is close. I can hear it.', 'Proof, not guessing. Well done.', 'One more stop. The lamp is waiting.']
};

/* ---------- what he keeps ---------- */
let P = load();
function load() { try { const p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.st) return p; } catch (e) {} return { st: {}, gear: [], solved: 0, best: {}, calm: false }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
const passed = (n) => !!(P.st[n] && P.st[n].pass);
const has = (g) => P.gear.indexOf(g) >= 0;
const openStage = (n) => n === 1 || passed(n - 1) || passed(n) || FROM;

let W = null, R = null, near = null, keys = {};

/* ---------- the screen parts ---------- */
function hudHTML() {
  return '<div class="hx-hud"><div class="hx-where"><b>' + esc(R.S.name) + '</b><span>' + esc(R.S.short) + '</span></div>' +
    '<div class="hx-dots">' + R.items.map((it, k) => '<i class="' + (k < R.a ? 'on' : k === R.a ? 'now' : '') + (it.big ? ' big' : '') + '"></i>').join('') + '</div>' +
    '<div class="hx-sthud">' + S.hud() + '</div><button class="hx-pause" id="pause" type="button" aria-label="Take a break">❚❚ Break</button></div>';
}
function cardHTML() {
  const it = R.it, st = R.n;
  let h = '<div class="hx-case' + (it.big ? ' hx-big' : '') + '"><p class="hx-tag">' + (it.big ? 'The big case' : it.model ? 'Watch Reb Ezra' : 'Case ' + (R.a + (R.items[0].model ? 0 : 1))) + '</p>';
  if (st !== 3) h += '<p class="hx-t">' + esc(it.t) + '</p>';
  if (st === 2 && R.step === 'reason') { const d = it.doors.find((x) => x.ok); if (d) h += '<p class="hx-qq">You think: <b>' + esc(d.x) + '</b></p>'; }
  if (st === 4 && R.got.length) h += '<ol class="hx-notes">' + R.got.map((k) => '<li class="got">' + esc(it.spots[k].line) + '</li>').join('') + '</ol>';
  h += '<p class="hx-qq">' + esc(R.step === 'reason' ? 'Why do you think so? Go to the clue that shows it.' : st === 3 ? 'Walk to ' + it.name.replace(/^(A|The) /, (m) => m.toLowerCase()) + '.' : it.q) + '</p>';
  if (st === 2) h += '<ol class="hx-notes">' + it.spots.map((s, i) => '<li class="' + (R.read[i] ? 'got' : '') + '">' + (R.read[i] ? esc(s.line) : '<i>Clue ' + (i + 1) + ': not read yet</i>') + '</li>').join('') + '</ol>';
  return h + '<p class="hx-do" id="do">' + esc(doLine()) + '</p></div>';
}
function doLine() {
  const st = R.n;
  if (R.busy) return '';
  if (st === 1) return R.step === 'spot' ? 'Walk to each thing and read it. Mark the clue.' : 'Follow the clue. Go in the right door.';
  if (st === 4) return R.step === 'spot' ? 'Find the two clues. Mark both. (' + R.got.length + ' of 2)' : 'Which door fits both clues? Go in.';
  if (st === 2) return R.step === 'read' ? 'Read all three clues. Your lantern shows them.' : R.step === 'door' ? 'Walk through the arch of what you think.' : 'Go to the clue that proves it.';
  return 'Mind the waves! Wait for one to pass, then go.';
}
function redraw() { const c = $('#card'); if (c) c.innerHTML = cardHTML(); const h = $('#hudbox'); if (h) { h.innerHTML = hudHTML(); S.wire(); $('#pause').onclick = pause; } fitCard(); }
function fitCard() { const h = document.querySelector('.hx-hud'), c = $('#card'); if (h && c) c.style.top = Math.round(h.getBoundingClientRect().bottom + 6) + 'px'; }
addEventListener('resize', fitCard);
function note(t, ms) { const n = $('#note'); if (!n) return; n.textContent = t; n.hidden = false; clearTimeout(note.tm); note.tm = setTimeout(() => { n.hidden = true; }, ms || 2600); }
function actBtn(label) { const b = $('#act'); if (!b) return; if (!label) { b.hidden = true; return; } b.hidden = false; b.innerHTML = esc(label) + ' <kbd>Space</kbd>'; }

/* ---------- a stage ---------- */
function startStage(n) {
  K.hush(); const S0 = B.stages[n - 1], items = B.deal(n);
  R = { n, S: S0, items, a: 0, it: null, step: '', tries: 0, asked: 0, first: 0, log: [], t0: performance.now(), read: [], busy: false, misses: 0, waves: 0, done: false };
  W.calm = K.still() || P.calm; W.lampBoost = has('lamp') ? 1.7 : 1; W.reach = has('glass') ? 3.6 : 2.6; W.build(n, items);
  S.mount({ grower: { label: 'Clues', slots: n === 4 ? (items.length - 1) * 3 + 1 : items.length * 2 - 1 }, key: 'heist' });
  K.music.play(MUSIC[n]); K.music.level(0);
  ui.innerHTML = '<div class="hx-run"><div id="hudbox"></div><div id="card" class="hx-cardbox"></div><div class="hx-note" id="note" hidden></div>' +
    '<div class="hx-actbar"><button class="st-go hx-act" id="act" type="button" hidden></button></div><div id="read"></div><div class="hx-pad" id="pad" aria-hidden="true"></div></div>';
  $('#act').onclick = act; pad();
  startCase(0);
}
function startCase(a) {
  R.a = a; R.it = R.items[a]; R.tries = 0; R.read = [false, false, false]; R.busy = false; R.reason = false; R.miss2 = false; R.got = [];
  R.step = R.n === 1 || R.n === 4 ? 'spot' : R.n === 2 ? 'read' : 'walk';
  W.focus(a); W.limit(a * 28 + (R.n === 3 ? 6 : 12));
  redraw();
  const it = R.it;
  if (R.n !== 3) S.speak(it.t + ' ' + it.q); else S.speak(a === 0 ? R.S.line : 'Walk on to ' + it.name + '.');
  if (it.model) model();
}

/* the worked case: Reb Ezra shows the move once, then the next part is his */
function model() {
  R.busy = true; actBtn(''); redraw(); W.input(0, 0);
  const it = R.it, a = R.a, wait = (ms) => new Promise((ok) => setTimeout(ok, ms / (window.GKIT_SPEED || 1)));
  const say = (t) => { note(t, 3200); S.speak(t); W.moment('guide', 'point'); };
  (async () => {
    if (R.n === 1) {
      say(R.S.line); await wait(2600);
      for (let i = 0; i < 3; i++) { if (!R || R.a !== a) return; const p = W.spotPos(a, i); W.shot({ x: p.x + 1, y: 5.5, z: p.z - 8 }, { x: p.x, y: 1.2, z: p.z });
        W.readSpot(a, i, true); S.speak(it.spots[i].line); await wait(2300);
        if (it.spots[i].ok) { W.mark(a, i, true); say('That one helps! It shows where.'); K.sound(SOUND.clue, 0.5); await wait(2400); }
        else { say('Does that help find it? No.'); await wait(1900); }
        W.readSpot(a, i, false); }
      W.shot(null); const k = it.spots.findIndex((s) => s.ok), d = it.doors.findIndex((x) => x.ok); W.trail(a, k, d);
      R.step = 'door'; R.busy = false; say('Your turn. Follow the clue to the door.'); redraw();
    } else if (R.n === 4) {   /* both clues, then the one door that fits both */
      say(R.S.line); await wait(2600);
      for (let i = 0; i < 3; i++) { if (!R || R.a !== a) return; const p = W.spotPos(a, i); W.shot({ x: p.x + 1, y: 5.5, z: p.z - 8 }, { x: p.x, y: 1.2, z: p.z });
        W.readSpot(a, i, true); S.speak(it.spots[i].line); await wait(2300);
        if (it.spots[i].ok) { W.mark(a, i, true); R.got.push(i); redraw(); say(R.got.length === 1 ? 'A clue! But it fits two places.' : 'A second clue! Now only one fits both.'); K.sound(SOUND.clue, 0.5); await wait(2600); }
        else { say('Does that help? No.'); await wait(1900); }
        W.readSpot(a, i, false); }
      W.shot(null); const d = it.doors.findIndex((x) => x.ok); R.got.forEach((k) => W.trail(a, k, d));
      R.step = 'door'; R.busy = false; say(it.src.teach || 'Your turn. Which door fits both?'); redraw();
    } else if (R.n === 2) {
      say(R.S.line); await wait(2400);
      for (let i = 0; i < 3; i++) { if (!R || R.a !== a) return; const p = W.spotPos(a, i); W.shot({ x: p.x + 1, y: 5, z: p.z - 7 }, { x: p.x, y: 1.2, z: p.z });
        W.readSpot(a, i, true); R.read[i] = true; redraw(); S.speak(it.spots[i].line); await wait(2300); W.readSpot(a, i, false); }
      const d = it.doors.findIndex((x) => x.ok), dp = W.doorPos(a, d); W.shot({ x: dp.x, y: 6, z: dp.z - 9 }, { x: dp.x, y: 2.5, z: dp.z + 1 });
      say(it.src.teach || 'I think this, because of a clue.'); W.door(a, d, true); await wait(2800);
      W.shot(null); R.step = 'reason'; R.reason = true; R.busy = false; say('Your turn. Which clue shows it?'); redraw();
    } else {
      R.busy = false; say('Walk to Reb Shimon. Then we read together.');
    }
  })();
}

/* ---------- each frame: where he stands decides what the gold button does ---------- */
let stepT = 0, stepK = 0, rain = null;
function ambience(dt) {   /* his steps on the stones and, on the pier, the rain: library recordings, quiet, off when muted or paused */
  const P = W.P;
  if (P.speed > 1.2 && !S.mute) { stepT -= dt; if (stepT <= 0) { stepT = 0.4; K.sound('royal-step-gravel-' + (1 + (stepK++ % 2)), 0.16); } } else stepT = 0;
  const want = R && R.n === 3 && !R.done && !S.mute && !W.paused;
  if (want && !rain) { try { rain = new Audio('/sounds/sfx-rain.mp3'); rain.loop = true; rain.volume = 0.18; const p = rain.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { rain = null; } }
  else if (!want && rain) { rain.pause(); rain = null; }
}
function frame(dt) {
  ambience(dt || 0);
  if (!R || R.done || R.busy || $('.gk-miss') || R.open) { actBtn(''); return; }
  const n = W.near(R.a);
  if (JSON.stringify(n) !== JSON.stringify(near)) { if (near && near.type === 'spot') W.readSpot(R.a, near.i, false); near = n; onNear(); }
}
function onNear() {
  const it = R.it;
  W.thinking = !!near && near.type === 'spot';
  if (!near) { actBtn(''); return; }
  if (near.type === 'spot') {
    W.readSpot(R.a, near.i, true); const s = it.spots[near.i];
    if (R.n === 2 && !R.read[near.i]) { R.read[near.i] = true; S.speak(s.line); K.sound(SOUND.page, 0.4); redraw(); if (R.read.every(Boolean) && R.step === 'read') { R.step = 'door'; note('All three read. Now: what do you think?', 2800); redraw(); } }
    else if (R.n === 1 || R.n === 4) S.speak(s.line);
    if (R.n === 1 && R.step === 'spot') actBtn('This is the clue');
    else if (R.n === 4 && R.step === 'spot') actBtn(R.got.includes(near.i) ? '' : 'Mark this clue');
    else if (R.n === 2 && R.step === 'reason') actBtn('This proves it');
    else actBtn('');
  } else if (near.type === 'door') {
    const d = it.doors[near.i];
    if ((R.n === 1 || R.n === 4) && R.step === 'door') actBtn('Go in: ' + d.x);
    else if (R.n === 2 && R.step === 'door') actBtn('I think: ' + d.x);
    else actBtn('');
  } else if (near.type === 'witness' && R.n === 3) { actBtn(''); openRead(); }
}

/* ---------- his answer ---------- */
function act() {
  if (!R || R.busy || R.done || R.open || W.paused || !near || $('.gk-miss')) return;
  const it = R.it, a = R.a;
  if (near.type === 'spot' && ((R.n === 1 && R.step === 'spot') || (R.n === 2 && R.step === 'reason'))) {
    const v = B.judge(it, 'spot', near.i); answer(v, () => W.mark(a, near.i, v.ok), () => W.unmark(a, near.i), R.n === 1 ? 'the clue' : 'the proof');
    if (v.ok && R.n === 1) { R.step = 'door'; note('Now read the three doors. Where does the clue point?', 2600); redraw(); showDoors(a); }
    if (v.ok && R.n === 2) solved();
  } else if (near.type === 'spot' && R.n === 4 && R.step === 'spot' && !R.got.includes(near.i)) {
    const v = B.judge(it, 'spot', near.i), i = near.i; answer(v, () => W.mark(a, i, v.ok), () => W.unmark(a, i), 'a clue');
    if (v.ok) { R.got.push(i); actBtn('');
      if (R.got.length === 2) { R.step = 'door'; note('Two clues. Now: which of the three doors fits both?', 2800); showDoors(a); }
      else note('One clue. It fits two places. Find one more.', 2800);
      redraw(); }
  } else if (near.type === 'door' && (R.step === 'door')) {
    const v = B.judge(it, 'door', near.i), i = near.i; answer(v, () => W.door(a, i, v.ok), () => W.undoor(a, i), R.n === 1 ? 'the place' : 'what happened');
    if (v.ok && (R.n === 1 || R.n === 4)) { K.sound(SOUND.door, 0.6); solved(); }
    if (v.ok && R.n === 2) { R.step = 'reason'; note('Good thinking! Now: why? Go to the clue that shows it.', 3200); S.speak('Now prove it. Which clue shows it?'); redraw(); onNear(); }
  }
}
function answer(v, show, undo, what) {
  S.item(); if (R.again) S.paid = true;   /* a step he missed before does not pay twice */
  R.asked += R.again ? 0 : 1; R.log.push({ t: performance.now(), ok: v.ok, step: R.step, again: !!R.again });
  show();
  if (v.ok) { W.moment('hero', 'cheer'); W.moment('guide', 'clap'); if (!R.again) R.first++; S.right($('#act'), { what }); K.sound(SOUND.right, 0.6); K.music.level(S.streak); R.again = false; R.tries = 0; return; }
  R.misses++; R.tries++; R.again = true; W.moment('hero', 'oops'); S.wrong($('#act'));
  K.miss({ host: ui, line: v.why || 'Read it again. Does it help?', howTo: howTo, onGo: () => { undo(); hint(); }, at: 'top' });
}
/* REV-ADV-HEIST S1: when the door step opens, the camera looks along all three doors for a moment, so he sees every choice; then it follows him again */
function showDoors(a) {
  const ps = [0, 1, 2].map((i) => W.doorPos(a, i)), x0 = Math.min(...ps.map((p) => p.x)), x1 = Math.max(...ps.map((p) => p.x)), cx = (x0 + x1) / 2, cz = ps.reduce((t, p) => t + p.z, 0) / 3, span = x1 - x0;
  const asp = innerWidth / Math.max(1, innerHeight), hf = 2 * Math.atan(Math.tan(((asp < 1 ? 60 : 46) / 2) * Math.PI / 180) * asp), dist = Math.max(11, (span / 2 + (asp < 1 ? 6 : 3.5)) / Math.tan(hf / 2));   /* far enough back that all three fit the screen's width (a phone is narrow) */
  R.busy = true; W.input(0, 0); W.shot({ x: cx, y: 2.2 + dist * 0.42, z: cz - dist * 0.9 }, { x: cx, y: 2.2, z: cz });
  setTimeout(() => { if (!R || R.a !== a) return; W.shot(null); R.busy = false; onNear(); }, (window.GKIT_SPEED || 1) > 1 ? 150 : 2300); }
function howTo(h) { const steps = { 1: ['Read the mystery: what is missing?', 'Walk to each thing. Read its line.', 'A clue helps find it. The others do not.', 'Follow the clue to the door.'],
  2: ['Read all three clues.', 'Think: what do the clues show?', 'Walk through that arch.', 'Then go to the one clue that proves it.'],
  4: ['Walk to each thing. Read its line.', 'Mark the two that help.', 'One clue fits two doors.', 'Go in the door that fits both.'],
  3: ['Read the question first.', 'Read every sentence.', 'Tap the one that shows it.', 'Then: what can we tell from it?'] }[R.n];
  const box = document.createElement('div'); box.className = 'hx-how'; box.innerHTML = '<ol>' + steps.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol>'; ui.appendChild(box); setTimeout(() => box.remove(), 6000); }
function hint() {   /* two misses on one step: the place to look glows (he still walks there and chooses) */
  if (R.tries < 2) return; const it = R.it;
  if (R.n === 3) { const b = document.querySelector('.hx-sent[data-ok="1"], .hx-opt[data-ok="1"]'); if (b) b.classList.add('hx-hint'); return; }
  if (R.step === 'door') { const d = it.doors.findIndex((x) => x.ok); W.door(R.a, d, true); W.undoor(R.a, d); note(R.n === 4 ? 'Which door fits BOTH clues?' : 'Look again at the clue. Where does it point?', 3000); }
  else { note('Read each line again. Which one helps?', 3000); }
}
function solved() {
  const it = R.it, a = R.a; R.busy = true; actBtn(''); P.solved = (P.solved || 0) + 1; save();
  W.solved(a); K.sound(SOUND.key, 0.6);
  if (it.found) { note(it.found, 3400); S.speak(it.found); } else { const q = QUIP[R.n]; const l = q[(P.solved + a) % q.length]; note(l, 2600); }
  R.tries = 0; R.again = false;
  /* then he and Reb Ezra walk on along the quay to the next stretch, its lanterns lighting as they come (he can take over the keys) */
  setTimeout(() => { if (!R || R.a !== a) return; if (a + 1 >= R.items.length) return endStage();
    W.limit((a + 1) * 28 + (R.n === 3 ? 6 : 12)); W.walkTo((a + 1) * 28 - (R.n === 3 ? 4 : 9), R.n === 3 ? 0 : 1.5);
    const t0 = performance.now(), go = () => { if (!R || R.a !== a) return; if (W.arrived() || performance.now() - t0 > 6000) { R.busy = false; startCase(a + 1); } else setTimeout(go, 120); }; go();
  }, (it.found ? 2600 : 1500) / (window.GKIT_SPEED || 1));
}

/* ---------- stage 3: the reading card at a stop ---------- */
function openRead() {
  if (R.open) return; R.open = true; W.frozen = true; W.input(0, 0); W.witness(R.a, true); R.step = 'sent'; K.sound(SOUND.page, 0.5);
  const it = R.it, a = R.a; const box = $('#read');
  const draw = () => {
    const sent = R.step === 'sent';
    box.innerHTML = '<div class="hx-reader"><p class="hx-who">' + esc(it.name) + '</p>' +
      '<p class="hx-rq">' + esc(sent ? it.q : it.inf.q) + '</p>' +
      (sent ? '<div class="hx-sents">' + it.s.map((x, i) => '<button type="button" class="hx-sent" data-i="' + i + '" data-ok="' + (i === it.right ? 1 : 0) + '"><b>' + (i + 1) + '</b> ' + esc(x) + '</button>').join('') + '</div>'
        : '<p class="hx-proved">' + esc(it.s[it.right]) + '</p><div class="hx-opts">' + it.inf.o.map((o, i) => '<button type="button" class="hx-opt" data-i="' + i + '" data-ok="' + (o.ok ? 1 : 0) + '"><b>' + (i + 1) + '</b> ' + esc(o.x) + '</button>').join('') + '</div>') + '</div>';
    box.querySelectorAll('button').forEach((b) => { b.onclick = () => pick(+b.dataset.i, b); });
  };
  R.draw = draw; draw();
  if (it.model) { R.busy = true; const wait = (ms) => new Promise((ok) => setTimeout(ok, ms / (window.GKIT_SPEED || 1)));
    (async () => { note('Watch: I read each sentence. Which one names the crack?', 3400); S.speak('Watch. I read each sentence. Which one names the crack?'); await wait(2400);
      for (let i = 0; i < it.s.length; i++) { const b = box.querySelector('.hx-sent[data-i="' + i + '"]'); if (b) b.classList.add('hx-look'); await wait(1000); if (b) b.classList.remove('hx-look'); }
      const b = box.querySelector('.hx-sent[data-ok="1"]'); if (b) b.classList.add('hx-right'); note('This one! It names the crack.', 2600); S.speak('This one. It names the crack.'); await wait(2400);
      R.step = 'inf'; R.busy = false; draw(); note('Your turn: what can we tell?', 2600); S.speak(it.inf.q); })(); }
  else S.speak(it.q);
}
function pick(i, el) {
  if (!R || R.busy || W.paused || $('.gk-miss')) return; const it = R.it;
  const v = B.judge(it, R.step, i);
  answer(v, () => { if (el) el.classList.add(v.ok ? 'hx-right' : 'hx-wrong'); }, () => { if (el) el.classList.remove('hx-wrong'); }, R.step === 'sent' ? 'the proof' : 'what it means');
  if (v.ok) { if (R.step === 'sent') { R.busy = true; setTimeout(() => { R.busy = false; R.step = 'inf'; R.draw(); S.speak(it.inf.q); }, 900 / (window.GKIT_SPEED || 1)); }
    else { R.busy = true; setTimeout(() => { $('#read').innerHTML = ''; R.open = false; W.frozen = false; W.witness(R.a, false); R.busy = false; solved(); }, 900 / (window.GKIT_SPEED || 1)); } }
}

/* ---------- the end of a stage ---------- */
function endStage() {
  R.done = true; actBtn(''); W.input(0, 0);
  const pct = R.asked ? R.first / R.asked : 0, stars = pct >= 0.85 ? 3 : pct >= 0.65 ? 2 : 1, n = R.n, pass = stars >= 2;
  const old = P.st[n] || {}; P.st[n] = { pass: old.pass || pass, stars: Math.max(old.stars || 0, stars) };
  let got = null; const g = GEAR.find((x) => x.st === n); if (pass && g && !has(g.id)) { P.gear.push(g.id); got = g; }
  const mins = (performance.now() - R.t0) / 60000, dpm = R.log.length / Math.max(0.1, mins);
  P.best[n] = Math.max(P.best[n] || 0, R.first); save();
  const finale = n === 3;
  if (finale) { W.lightTower(true); W.setMood('dawn'); W.shot({ x: W.towerX() - 6, y: 7, z: -24 }, { x: W.towerX(), y: 10, z: 0 }); K.sound(SOUND.horn, 0.8); W.fx.fireworks(new W.THREE.Vector3(W.towerX(), 14, 0), 5); }
  else W.fx.fireworks(new W.THREE.Vector3(W.P.x, 3, W.P.z + 6), 3, undefined, 0.8);
  K.music.play(finale ? 'mus-win-epic' : MUSIC[n]);
  const next = n < B.stages.length && (pass || passed(n)) ? n + 1 : 0;
  const gold = FROM ? '<button class="st-go" id="back" type="button">Back to the lesson</button>' : next ? '<button class="st-go" id="next" type="button">On to ' + esc(B.stages[next - 1].name) + '</button>' : '';
  setTimeout(() => {
    ui.insertAdjacentHTML('beforeend', '<div class="hx-end' + (finale ? ' hx-finale' : '') + '"><div class="hx-endcard"><h2>' + (finale ? 'Case closed!' : esc(R.S.name) + ': solved!') + '</h2>' +
      '<p class="hx-story">' + esc(finale ? 'The great lamp shines again. The ship sails home safe.' : n === 4 ? 'The night watch keeps the harbour safe. Well done!' : n === 1 ? 'The lamp went to the glass shop. But who took it?' : 'Berel has the lamp. But why? Prove it on the pier.') + '</p>' +
      S.finish(stars) + '<p class="hx-stat">' + R.first + ' of ' + R.asked + ' right the first time' + (R.misses ? '' : ' · not one miss!') + '</p>' +
      (got ? '<div class="hx-gear"><b>New: ' + esc(got.name) + '</b><span>' + esc(got.what) + '</span></div>' : '') +
      (!pass ? '<p class="hx-stat">Get 2 stars to open the next part.</p>' : '') +
      '<div class="hx-endgo">' + gold + '<button class="hx-plain" id="again" type="button">Play again</button>' + (FROM ? '' : '<button class="hx-plain" id="map" type="button">All cases</button>') + '</div></div></div>');
    window.__heistEnd = { stars, first: R.first, asked: R.asked, dpm: Math.round(dpm * 10) / 10, gear: got && got.id };
    const b = $('#back'); if (b) b.onclick = () => { K.hush(); window.parent.postMessage('half-done', location.origin); };
    const nx = $('#next'); if (nx) nx.onclick = () => startStage(next);
    $('#again').onclick = () => startStage(n); const m = $('#map'); if (m) m.onclick = title;
    if (got) K.sound(SOUND.unlock, 0.6);
  }, finale ? 3200 / (window.GKIT_SPEED || 1) : 1400 / (window.GKIT_SPEED || 1));
}

/* ---------- pause: everything stops, the same place comes back ---------- */
function pause() {
  if (!W || W.paused || !R) return; W.paused = true; W.input(0, 0); K.music.stop(); if (rain) { rain.pause(); rain = null; } if (window.speechSynthesis) speechSynthesis.cancel();
  ui.insertAdjacentHTML('beforeend', '<div class="hx-paused" id="paused"><div class="hx-endcard"><h2>Taking a break</h2><p>Your case waits right here.</p>' +
    '<label class="hx-calm"><input type="checkbox" id="calm"' + (P.calm ? ' checked' : '') + '> Calm (no waves push, no flashes)</label>' +
    '<div class="hx-endgo"><button class="st-go" id="resume" type="button">Back to the case</button>' + (FROM ? '' : '<button class="hx-plain" id="quit" type="button">All cases</button>') + '</div></div></div>');
  $('#resume').onclick = resume; $('#calm').onchange = (e) => { P.calm = e.target.checked; W.calm = P.calm || K.still(); save(); };
  const q = $('#quit'); if (q) q.onclick = () => { $('#paused').remove(); W.paused = false; title(); };
  setTimeout(() => { const r = $('#resume'); if (r) r.focus(); }, 30);
}
function resume() { const p = $('#paused'); if (p) p.remove(); W.paused = false; if (R) K.music.play(R.done ? null : MUSIC[R.n]); }
document.addEventListener('visibilitychange', () => { if (document.hidden && R && !R.done && W && !W.paused) pause(); });

/* ---------- input: arrows / WASD walk (screen directions), Space acts, 1-4 pick, P pauses; a tap walks there ---------- */
const DIR = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1] };
function walkKeys() { let x = 0, z = 0; for (const k in keys) if (keys[k] && DIR[k]) { x += DIR[k][0]; z += DIR[k][1]; } if (W && !W.paused && !(R && (R.open || R.done))) W.input(x, z); }
addEventListener('keydown', (e) => {
  if (e.target && /input|textarea/i.test(e.target.tagName)) return;
  if (e.code === 'KeyP' || e.code === 'Escape') { e.preventDefault(); if (W && W.paused) resume(); else pause(); return; }
  if (W && W.paused) return;
  if (DIR[e.code]) { e.preventDefault(); keys[e.code] = true; walkKeys(); return; }
  if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE' || e.code === 'NumpadEnter') {
    const got = document.querySelector('.gk-gotit'); if (got) { e.preventDefault(); got.click(); return; }
    const f = document.activeElement; if (f && f.tagName === 'BUTTON' && e.code !== 'Space' && e.code !== 'KeyE') return;
    e.preventDefault(); act(); return; }
  const m = /^(Digit|Numpad)([1-4])$/.exec(e.code);
  if (m && R && !R.done) { e.preventDefault(); const i = +m[2] - 1;
    if (R.open) { const b = document.querySelector('#read button[data-i="' + i + '"]'); if (b) b.click(); return; }
    goTo(i); }
});
addEventListener('keyup', (e) => { if (DIR[e.code]) { keys[e.code] = false; walkKeys(); } });
addEventListener('blur', () => { keys = {}; walkKeys(); });
function goTo(i) {   /* a number walks him to that door (or, while he looks for clues, that thing); he still presses to choose */
  if (!R || R.busy || R.open || i > 2) return;
  const doors = R.n !== 3 && R.step === 'door';
  const p = doors ? W.doorPos(R.a, i) : R.n !== 3 ? W.spotPos(R.a, i) : null; if (p) W.walkTo(p.x, p.z - (doors ? 0 : 1.2));
}
function pad() {   /* touch: a hold-to-walk pad for those who want it (tapping the ground also walks) */
  const el = $('#pad'); if (!el) return; el.innerHTML = '<button data-d="0,1">▲</button><button data-d="-1,0">◀</button><button data-d="1,0">▶</button><button data-d="0,-1">▼</button>';
  el.querySelectorAll('button').forEach((b) => { const d = b.dataset.d.split(',').map(Number);
    b.onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); if (W && !W.paused && !(R && R.open)) W.input(d[0], d[1]); };
    b.onpointerup = b.onpointerleave = b.onpointercancel = () => { if (W) W.input(0, 0); }; });
}
function tapWorld(e) {
  if (!W || W.paused || !R || R.done || R.open || R.busy) return;
  const lab = e.target.closest && e.target.closest('.hx-label');
  if (lab) { const A = W.areas()[R.a]; if (!A) return;
    A.spots.forEach((s, i) => { if (s.label.el === lab) W.walkTo(s.x, s.z - 1.2); });
    A.doors.forEach((d, i) => { if (d.label.el === lab) { const p = W.doorPos(R.a, i); W.walkTo(p.x, p.z); } });
    if (A.witness && A.witness.label.el === lab) { const p = W.witnessPos(R.a); W.walkTo(p.x, p.z); } return; }
  if (e.target.closest && e.target.closest('button,.hx-case,.hx-hud,.gk-miss,.hx-reader')) return;
  const p = W.groundAt(e.clientX, e.clientY); if (p) W.walkTo(p.x, p.z);
}

/* ---------- the title: the harbour itself, moving, before any question ---------- */
function title() {
  R = null; K.hush(); W.paused = false; W.frozen = false;
  W.build(1, B.deal(1)); W.focus(-1); W.shot({ x: -14, y: 11, z: -22 }, { x: 18, y: 2, z: 6 });
  let k = 0; clearInterval(title.iv); title.iv = setInterval(() => { if (R) return clearInterval(title.iv); k += 0.004; W.shot({ x: -14 + Math.sin(k) * 18 + k * 20, y: 10 + Math.sin(k * 2), z: -22 }, { x: 10 + k * 20, y: 2, z: 6 }); W.P.x = Math.min(60, -6 + k * 20); W.input(1, 0); }, 40);
  K.music.play('game-music-city');
  const st = B.stages.map((s) => '<button type="button" class="hx-st' + (openStage(s.n) ? '' : ' hx-locked') + '" data-n="' + s.n + '"' + (openStage(s.n) ? '' : ' disabled') + '><b>' + s.n + '. ' + esc(s.name) + '</b><span>' + esc(s.short) + '</span>' +
    (P.st[s.n] ? '<i>' + '★'.repeat(P.st[s.n].stars || 0) + '</i>' : '') + '</button>').join('');
  const nextN = B.stages.map((x) => x.n).find((n) => openStage(n) && !passed(n)) || 1;
  ui.innerHTML = '<div class="hx-title"><div class="hx-titlecard"><p class="hx-kicker">Gull Point Harbour</p><h1>The Great Heist Mystery</h1>' +
    '<p class="hx-story">The great lamp of the lighthouse is gone. The ship comes home tonight. Read the clues. Find the lamp.</p>' +
    '<button class="st-go hx-start" id="start" type="button">' + (P.solved ? 'Go on: ' + esc(B.stages[nextN - 1].name) : 'Start the case') + '</button>' +
    '<div class="hx-stages">' + st + '</div>' + (P.gear.length ? '<p class="hx-gearrow">' + P.gear.map((g) => esc((GEAR.find((x) => x.id === g) || {}).name || '')).join(' · ') + '</p>' : '') +
    '<p class="hx-keys">' + (matchMedia('(pointer: coarse)').matches ? 'Walk: tap the ground · Then tap the gold button' : 'Walk: arrows or tap the ground · Act: Space · Break: P') + '</p></div></div>';
  $('#start').onclick = () => { clearInterval(title.iv); W.input(0, 0); startStage(nextN); };
  ui.querySelectorAll('.hx-st').forEach((b) => { b.onclick = () => { clearInterval(title.iv); W.input(0, 0); startStage(+b.dataset.n); }; });
}

/* ---------- go ---------- */
(async function () {
  W = await createHarbour($('#world'), $('#stagebox'));
  W.onFrame = frame;
setInterval(() => { const el = $('#pad'); if (el) el.style.visibility = (W && W.paused) || (R && (R.open || R.done)) || $('.gk-miss') ? 'hidden' : ''; }, 150);
  W.onWave = (w) => { if (!R || R.open) return; R.waves++; K.sound(SOUND.wave, 0.6); if (W.calm || R.busy) { note('Splash! Just spray this time.', 1600); return; }
  /* a wave sends him back to the start of the wet stretch: wait for the spray to fall, then dash */
  W.input(0, 0); W.put(w.x0 - 1.2, 0); W.P.push = 1.1; W.shake(0.4); note(['Splash! Back you go. Wait, then dash.', 'Whoosh! Wait for the wave to pass.', 'Watch the spray. When it falls, run!'][R.waves % 3], 2400); };
  $('#stagebox').addEventListener('pointerdown', tapWorld);
  window.__heist = { B, W: () => W, state: () => ({ R, near, P, paused: W.paused, step: R && R.step, a: R && R.a, it: R && R.it, open: R && !!R.open, busy: R && R.busy }), act, pick, start: startStage, title, pause, resume, goTo };
  const st = +(Q.get('st') || 0);
  if (st >= 1 && st <= B.stages.length) startStage(st); else title();
})();
