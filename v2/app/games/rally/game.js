/* v2/app/games/rally/game.js: MIDBAR RALLY (2.0, seat G-RALLY; GAMES-2-REBUILD.md, Meir's 20-adventure portfolio #3:
   "Ground racing: dunes, cliffs, shortcuts, math facts, rival racers, vehicle customization"). The Grade 3 times facts
   (g3-math times1-4; the facts, the judge and the real-mistake look-alikes are The Sky Bridges' and The Downhill Run's tested bank:
   v2/app/games/sky-bridges/bank.js, v2/app/stage/focus.js, v2/app/games/focus-cart/bank.js, read here, never changed).
   ONE MISSION, THREE STAGES THAT PLAY DIFFERENTLY (the skill is the move in each):
     1. DUNE FORKS: the course splits into three channels, each through a sandstone gate with a number. He steers into the gate whose
        number is the fact. Right: the gate turns gold, a turbo cell is banked, he flies the crest. Wrong: the gate sinks, the soft sand
        holds him a moment, the right gate glows and one short line says why; the fact comes back later.
     2. CRYSTAL CANYON: "Charge 4 × 3": rows of 3 crystals lie across one lane at a time; he flies through exactly 4 rows (the meter
        counts 3, 6, 9, 12) and steers AROUND the rows after that. Too few or too many, and the meter shows what he made.
        From Times 7, 8 and 9 on, the charge gives only the total and the row ("Charge 56 with rows of 8"): he must know the rows.
     3. SANDSTORM: walls of sand close the course; he TYPES the answer (keys, number pad or the on-screen pad) and a gust blows the wall
        open. No look-alikes, no hints: his own recall. This is the stage that decides the stars.
   No timer runs while he thinks: a choice he has not made stops the craft before the gate or the wall; the rivals ease off when he
   stops. Turbo is BANKED by first-try right answers and fired only by him (T, Shift or the Turbo button). Pause (P, Esc or the
   button) stops everything; Slow and Calm are in it. Idle play earns nothing: no choice, no gate. Money: STAGE (the server sets it).
   Unlocks he earns: two more craft, his best time per level, stars per level (localStorage key 'rally'). */
import { makeWorld, LANES } from './world.js';
const S = window.STAGE, K = window.GKIT, B = window.CARTBANK;
const $ = (q) => document.querySelector(q), esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const QS = new URLSearchParams(location.search), R = Math.random, shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const TOUCH = () => matchMedia('(pointer: coarse)').matches || innerWidth < 700;
const snd = (n, v) => { if (K && K.sound) K.sound(n, v); };
/* the recorded sounds this game plays, spelled out so v2/build.js copies them: /sounds/game-sfx-gate.mp3 /sounds/game-sfx-soft-miss.mp3
   /sounds/game-sfx-crystal.mp3 /sounds/sfx-arcade-up-2.mp3 /sounds/sfx-type-1.mp3 /sounds/sfx-whoosh.mp3 /sounds/sfx-launch.mp3
   /sounds/game-jingle-chapter.mp3 /sounds/game-jingle-start.mp3 /sounds/sfx-say-go.mp3 /sounds/sfx-fanfare-1.mp3 /sounds/game-music-play.mp3
   /sounds/game-music-boss.mp3 /sounds/sfx-land.mp3 /sounds/sfx-bump-1.mp3 /pics/dash-storm-near-1.webp /pics/dash-storm-near-2.webp */

/* ---------------- what he has earned (on this device) ---------------- */
let SAVE = { stars: {}, best: {}, crafts: ['comet'], craft: 'comet', seen: {} };
try { SAVE = Object.assign(SAVE, JSON.parse(localStorage.getItem('rally') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('rally', JSON.stringify(SAVE)); } catch (e) {} };
const CRAFTS = [
  { id: 'comet', name: 'Sand Comet', note: 'Quick and steady', skin: { back: 'game-hover-red-back', left: 'game-hover-red-left', right: 'game-hover-red-right', boost: 'game-hover-red-boost' }, unlock: 'Yours from the start' },
  { id: 'falcon', name: 'Falcon', note: 'Turbo lasts longer', skin: { back: 'game-hover-falcon-back-r3', left: 'game-hover-falcon-left', right: 'game-hover-falcon-right', boost: 'game-hover-falcon-boost' }, unlock: 'Finish any rally', turbo: 1.25 },
  { id: 'rescue', name: 'Dune Rescue', note: 'Holds 4 turbo cells', skin: { back: 'game-hover-rescue-back-r3', left: 'game-hover-rescue-left', right: 'game-hover-rescue-right', boost: 'game-hover-rescue-boost' }, unlock: '3 stars on any level', cells: 4 }
];
const RIVALS = [{ name: 'Blue Streak', pic: 'game-hover-blue-back', speed: 19 }, { name: 'Green Ghost', pic: 'game-hover-green-back', speed: 18 }, { name: 'Skybolt', pic: 'game-hover-skybolt-back-r2', speed: 20 }];

/* ---------------- the level ---------------- */
const pickLv = () => { const lv = (QS.get('lv') || '').split(',')[0]; if (lv && B.level(lv)) return lv; const sk = QS.get('skill'); const L = sk && B.bySkill(sk); return L ? L.id : null; };
let LV = pickLv() || SAVE.lv || 'T1';
const REACH = (lv) => lv === 'T3' || lv === 'T4';   /* the older stage 2: the total and the row, he finds the rows */
/* each level plays differently, not only with other facts (GAMES-2-REBUILD Dec 23 6:40 PM: "each new skill level must introduce at least one
   visible and meaningful change"): T1 the noon oasis run; T2 faster rivals who bump back; T3 the dusk run, and the canyon gives only the total;
   T4 the night-falling Grand Rally: the storm walls hide a factor ("? × 8 = 56"). */
const PROFILE = { T1: { name: 'Oasis Run', sky: 'noon', rivals: 1 }, T2: { name: 'Canyon Cup', sky: 'noon', rivals: 1.12 },
  T3: { name: 'Dusk Dash', sky: 'dusk', rivals: 1.15 }, T4: { name: 'The Grand Rally', sky: 'dusk', rivals: 1.2, missing: true } };
const PRO = () => PROFILE[LV] || PROFILE.T1;

/* the facts of a run: a shuffled queue; a missed fact comes back 3 questions later (as a review, it does not pay twice) */
function queue(lv) { const n = B.level(lv).count, q = shuffle([...Array(n).keys()]); return q; }
let FQ = [], AGAIN = [];
function nextFact(filter) {
  for (let k = 0; k < AGAIN.length; k++) if (AGAIN[k].wait <= 0 && (!filter || filter(B.item(LV, AGAIN[k].i)))) { const i = AGAIN.splice(k, 1)[0].i; return { i, again: true }; }
  for (let k = 0; k < FQ.length; k++) { if (!filter || filter(B.item(LV, FQ[k]))) return { i: FQ.splice(k, 1)[0], again: false }; }
  FQ = queue(LV); return nextFact(filter);
}
const pickOne = (a) => a[(R() * a.length) | 0];
const tickAgain = () => AGAIN.forEach((a) => a.wait--);
const comeBack = (i) => { if (!AGAIN.some((a) => a.i === i)) AGAIN.push({ i, wait: 3 }); };

/* ---------------- the mission plan: where each thing stands on the course ---------------- */
const SHORT = QS.get('short') === '1', NF = SHORT ? 3 : 7, NR = SHORT ? 1 : 3, NW = SHORT ? 3 : 8;   /* short=1: the test kit's quick course (same stages, fewer of each) */
function plan(lv) {
  const P = [], TH = [{ from: 0, theme: 'dunes' }]; let s = 230;
  for (let k = 0; k < NF; k++) { P.push({ kind: 'fork', at: s, n: k }); s += 175; }
  s += 40; P.push({ kind: 'jump', at: s, h: 4.4, up: 26 }); s += 90;
  TH.push({ from: s, theme: 'canyon' }); const s2 = s; s += 60;
  /* the canyon: three charges; each needs room for its rows (at most 9 rows + 2 extra) */
  const charges = [];
  for (let k = 0; k < NR; k++) {
    const f = nextFact((it) => it.a >= 2 && it.b >= 2 && (REACH(lv) ? it.a <= 6 : it.a <= 6) && it.b <= 9), it = B.item(lv, f.i);
    const rows = it.a + 2, start = s + 80, sp = 26, list = [];
    let lane = (R() * 3) | 0; for (let r = 0; r < rows; r++) { if (r && R() < 0.75) lane = (lane + 1 + ((R() * 2) | 0)) % 3; list.push({ at: start + r * sp, lane, n: it.b }); }
    charges.push({ f, it, s0: s, rows: list, end: start + rows * sp + 6 }); s = start + rows * sp + 70;
  }
  P.push({ kind: 'jump', at: s, h: 4.8, up: 28 }); s += 110;
  TH.push({ from: s, theme: 'storm' }); const s3 = s; s += 90;
  for (let k = 0; k < NW; k++) { P.push({ kind: 'storm', at: s, n: k }); s += 125; }
  s += 30; TH.push({ from: s, theme: 'camp' }); s += 90; P.push({ kind: 'finish', at: s }); s += 160;
  return { P, TH, len: s, charges, s2, s3, fin: s - 160 };
}

/* ---------------- the page ---------------- */
const ui = $('#ui');
let W = null, PL = null, R0 = null;   /* the world, the plan, the run */
const run = () => R0;
function newRun() {
  return { stage: 0, fi: 0, ci: 0, wi: 0, q: null, cells: 0, streak: 0, firsts: 0, asked: 0, checkAsked: 0, checkRight: 0, t0: 0, time: 0, done: false,
    decisions: 0, idle: 0, lastInput: 0, log: [], typed: '' };
}
const cellsMax = () => (CRAFTS.find((c) => c.id === SAVE.craft) || {}).cells || 3;

function hud() {
  const r = R0, st = r ? ['Dune Forks', 'Crystal Canyon', 'Sandstorm'][r.stage] : '', of = r ? [NF, NR, NW][r.stage] : 0, at = r ? [r.fi, r.ci, r.wi][r.stage] : 0;
  $('#hud').innerHTML = S.hud() +
    '<div class="ra-top"><div class="ra-stage"><b>' + esc(st) + '</b><span>' + Math.min(at + 1, of) + ' of ' + of + '</span></div>' +
    '<div class="ra-place" id="place"></div>' +
    '<button class="ra-pause" id="pause" type="button" aria-label="Pause">❚❚ <span>Pause</span></button></div>';
  S.wire(); $('#pause').onclick = pause; cellsDraw(); placeDraw();
}
function cellsDraw() { const r = R0; if (!r) return; const m = cellsMax(), el = $('#turbo');
  el.innerHTML = '<span class="ra-cells">' + Array.from({ length: m }, (_, i) => '<i class="' + (i < r.cells ? 'on' : '') + '"></i>').join('') + '</span><b>Turbo</b><em>' + (TOUCH() ? '' : 'T') + '</em>';
  el.disabled = !r.cells; el.classList.toggle('ready', r.cells > 0); }
function placeDraw() { const el = $('#place'); if (el && W) el.innerHTML = '<b>' + ['1st', '2nd', '3rd', '4th'][W.place() - 1] + '</b><span>place</span>'; }

/* the card: the question, big, at the top; it never covers a gate (the gates are in the lower half of the view) */
function card(html, sub) { const c = $('#card'); c.innerHTML = '<div class="ra-q">' + html + '</div>' + (sub ? '<div class="ra-sub">' + sub + '</div>' : ''); c.hidden = false; }
function cardOff() { $('#card').hidden = true; }
let missT = 0;
function miss(html) { const m = $('#miss'); m.innerHTML = html; m.hidden = false; clearTimeout(missT); missT = setTimeout(() => { m.hidden = true; }, 4200); }
function hideMiss() { clearTimeout(missT); $('#miss').hidden = true; }
function tell(t, ms) { const b = $('#tell'); b.innerHTML = t; b.hidden = false; clearTimeout(b._t); b._t = setTimeout(() => { b.hidden = true; }, ms || 2200); }
function groupsPic(a, b, got) {   /* a rows of b, as crystals in rows (the lesson's own tray picture: a × b = a rows of b) */
  let h = '<div class="ra-rows" aria-hidden="true">'; for (let r = 0; r < a; r++) h += '<div class="' + (got != null && r >= got ? 'dim' : '') + '">' + '<i></i>'.repeat(b) + '<span>' + (r + 1) * b + '</span></div>'; return h + '</div>'; }

/* ---------------- stage 1: the forks ---------------- */
function forkAsk(fi) {
  const r = R0, f = nextFact(), it = B.item(LV, f.i), close = r.streak >= 4 ? 2 : 1, row = B.row(LV, f.i, 2, close);
  r.q = { kind: 'fork', fi, i: f.i, it, again: f.again, vals: row.map((x) => x.v), lures: row, chosen: false, t0: performance.now(), tries: 0 };
  r.typed = '';   /* digits typed at the last fork never carry into this one */
  S.item(); if (f.again) S.paid = true; r.asked++;
  const coached = !SAVE.seen[LV + ':fork'] && fi === 0;
  card('<b>' + it.a + ' × ' + it.b + '</b>', coached ? 'Steer into the gate that says ' + it.a + ' × ' + it.b + '.' + (it.a === 0 ? '<br>0 rows of anything is 0.' : it.b === 0 ? '<br>Rows of 0 are still 0.' : it.a <= 6 ? groupsPic(it.a, it.b) : '<br>Count by ' + it.b + 's, ' + it.a + ' times.') : '');
  S.speak(it.a + ' times ' + it.b);
  W.labels.clear(); r.q.labs = r.q.vals.map((v, li) => { const el = document.createElement('button'); el.type = 'button'; el.className = 'ra-gate'; el.textContent = v; el.dataset.lane = li;
    el.onclick = () => { aim(li); }; const g = W.gates[fi][li]; return W.labels.pin(el, g.top, { row: 'g' + fi, minPx: 50, tap: true }); });   /* tap: the number itself is a button */
  W.hold = { at: W.gates[fi][0].at - 1 };
}
/* the same mistake twice in a run sends him back to the teaching for it (GREAT-GAMES 11): the race waits, one screen, then on */
function slip(kind, it, line) {
  const r = R0; if (!kind) return; r.kinds = r.kinds || {}; r.kinds[kind] = (r.kinds[kind] || 0) + 1; if (r.kinds[kind] !== 2) return;
  setTimeout(() => { if (R0 !== r || r.done) return; W.paused = true; hideMiss();
    const a = it.a, b = it.b, rows = a >= 1 && a <= 6 && b >= 1;
    $('#panel').innerHTML = '<div class="ra-teach"><h2>Let us look again.</h2><p>' + esc(line) + '</p>' + (rows ? groupsPic(a, b) : '') +
      '<p><b>' + a + ' × ' + b + '</b> means ' + a + (a === 1 ? ' row' : ' rows') + ' of ' + b + '. Count by ' + b + 's: <b>' + (a ? Array.from({ length: a }, (_, k) => (k + 1) * b).join(', ') : '0') + '</b>.</p>' +
      '<button type="button" class="st-go" id="goon">Got it. Race on!</button></div>';
    $('#panel').hidden = false; S.speak('Let us look again. ' + a + ' times ' + b + ' means ' + a + ' rows of ' + b + '.');
    $('#goon').onclick = () => { $('#panel').hidden = true; W.paused = false; }; }, 1400);
}
function aim(li) { const r = R0; if (!r || !r.q || r.q.kind !== 'fork') return; W.input.aim = li; choose(); r.q.labs.forEach((l, k) => l.el.classList.toggle('aim', k === li)); }
function choose() { const q = R0.q; if (!q || q.chosen) return; q.chosen = true; W.hold = null; R0.decisions++; }
function forkPass() {
  const r = R0, q = r.q, li = W.laneOf(W.player.u), v = q.vals[li], j = B.judge(LV, q.i, v), right = q.vals.findIndex((x) => B.judge(LV, q.i, x).ok);
  W.lock = { from: W.gates[q.fi][0].at, to: W.gates[q.fi][0].at + 46, lane: li }; W.input.aim = null;
  const el = q.labs[li] && q.labs[li].el; q.labs.forEach((l) => { l.el.disabled = true; });
  r.log.push({ st: 1, q: q.it.a + '×' + q.it.b, sent: v, ok: j.ok, ms: Math.round(performance.now() - q.t0) });
  if (j.ok) { W.gateGlow(q.fi, li); [0, 1, 2].filter((k) => k !== li).forEach((k) => W.gateSink(q.fi, k)); W.burst(W.gates[q.fi][li].at + 2, LANES[li], 0xffd66a);
    if (!q.again) { r.firsts++; bank(1); } r.streak++; S.right(el, { what: 'the gate' }); snd('game-sfx-gate', 0.6); el && el.classList.add('ok');
    if (!SAVE.seen[LV + ':fork']) { SAVE.seen[LV + ':fork'] = 1; save(); } }
  else { W.gateSink(q.fi, li); W.gateGlow(q.fi, right); W.bog = 1.6; W.sand(W.player.s + 3, W.player.u, 40); W.shake(0.5); r.streak = 0; S.wrong(el); snd('game-sfx-soft-miss', 0.6);
    const lure = q.lures.find((x) => x.v === v), it = q.it; comeBack(q.i); slip(lure && lure.kind, it, lure && lure.why);
    miss('<b>' + it.a + ' × ' + it.b + ' = ' + q.vals[right] + '</b> ' + esc(lure && lure.why ? lure.why : it.a + ' rows of ' + it.b + '.') + (it.a <= 6 && it.b ? groupsPic(it.a, it.b) : ''));
    q.labs[right] && q.labs[right].el.classList.add('ok'); el && el.classList.add('no'); }
  tickAgain(); cardOff(); const fi = q.fi; r.q = null; r.fi++; setTimeout(() => { if (R0 === r) W.labels.clear(); }, 900); hud();
  if (r.fi >= NF) setTimeout(() => { if (R0 === r) stageIn(1); }, 2200);
}

/* ---------------- stage 2: the crystal charges ---------------- */
function chargeAsk(ci) {
  const r = R0, c = PL.charges[ci], it = c.it, reach = REACH(LV);
  r.q = { kind: 'charge', ci, i: c.f.i, it, again: c.f.again, got: 0, rows: 0, steered: false, t0: performance.now() };
  S.item(); if (c.f.again) S.paid = true; r.asked++;
  W.setRows(c.rows);
  const first = !SAVE.seen[LV + ':charge'] && ci === 0;
  card(reach ? 'Charge <b>' + it.a * it.b + '</b> with rows of <b>' + it.b + '</b>' : 'Charge <b>' + it.a + ' × ' + it.b + '</b>',
    (first ? (reach ? 'How many rows of ' + it.b + ' make ' + it.a * it.b + '? Fly through that many, then steer around the rest.' : 'Fly through ' + it.a + ' rows of ' + it.b + '. Then steer around the rest.') : '') + meter(0, it.b));
  S.speak(reach ? 'Charge ' + it.a * it.b + ' with rows of ' + it.b : 'Charge ' + it.a + ' times ' + it.b);
}
function meter(got, b) { return '<div class="ra-meter" id="meter"><span>Charge</span><b>' + got + '</b><em>' + (got ? Array.from({ length: got / b }, (_, k) => (k + 1) * b).join(' · ') : 'fly through a row') + '</em></div>'; }
function chargeTick(prev, now) {
  const r = R0, q = r.q, c = PL.charges[q.ci];
  for (const row of W.rows) { if (row.got || row.gone || !(prev < row.at && now >= row.at)) continue;
    if (Math.abs(W.player.u - LANES[row.lane]) < 2.5) { row.got = true; q.got += row.n; q.rows++; snd('game-sfx-crystal', 0.5); W.burst(row.at, LANES[row.lane], 0x7fd8ff); const m = $('#meter'); if (m) m.outerHTML = meter(q.got, row.n); }
    else row.gone = true; }
  if (now >= c.end) chargeEnd();
}
function chargeEnd() {
  const r = R0, q = r.q, it = q.it, want = it.a * it.b, j = B.judge(LV, q.i, String(q.got)), ok = j.ok && q.steered;
  r.decisions++; r.log.push({ st: 2, q: it.a + '×' + it.b, sent: q.got, ok, ms: Math.round(performance.now() - q.t0) });
  const el = $('#card');
  if (ok) { if (!q.again) { r.firsts++; bank(1); } r.streak++; S.right(el, { what: 'the charge' }); W.fireworks(); snd('sfx-arcade-up-2', 0.5);
    tell('<b>Charged! ' + it.a + ' × ' + it.b + ' = ' + want + '</b>'); if (!SAVE.seen[LV + ':charge']) { SAVE.seen[LV + ':charge'] = 1; save(); } }
  else { r.streak = 0; S.wrong(el); comeBack(q.i); snd('game-sfx-soft-miss', 0.6); W.bog = 1.2; if (q.steered) slip('rows', it, 'Fly through ' + it.a + ' rows of ' + it.b + ', then steer around.');
    miss(!q.steered ? 'Steer to pick your rows. <b>' + it.a + ' × ' + it.b + ' = ' + want + '</b>' :
      '<b>You made ' + q.got + ' (' + q.rows + (q.rows === 1 ? ' row' : ' rows') + ' of ' + it.b + ').</b> ' + it.a + ' × ' + it.b + ' is ' + it.a + ' rows: ' + want + '.' + groupsPic(it.a, it.b, q.rows)); }
  tickAgain(); cardOff(); W.setRows([]); r.q = null; r.ci++; hud();
  if (r.ci >= NR) setTimeout(() => { if (R0 === r) stageIn(2); }, 1800);
}

/* ---------------- stage 3: the sandstorm, typed ---------------- */
function wallAsk(wi) {
  const r = R0, f = nextFact(), it = B.item(LV, f.i);
  r.q = { kind: 'wall', wi, i: f.i, it, again: f.again, tries: 0, t0: performance.now() };
  S.item(); if (f.again) S.paid = true; r.asked++; if (!f.again) r.checkAsked++;
  r.q.missing = !!PRO().missing && it.a >= 1 && it.b >= 1;
  r.typed = ''; if (r.q.missing) { card('<span class="ra-typed" id="typed">?</span> × <b>' + it.b + '</b> = <b>' + it.a * it.b + '</b>', ''); S.speak('What times ' + it.b + ' is ' + it.a * it.b + '?'); }
  else { card('<b>' + it.a + ' × ' + it.b + '</b> = <span class="ra-typed" id="typed">?</span>', ''); S.speak(it.a + ' times ' + it.b); } pad(true);
  W.hold = { at: W.walls[wi].at - 2 };
}
function typedDraw() { const t = $('#typed'); if (t) t.textContent = R0.typed || '?'; }
function typeKey(k) {
  const r = R0; if (!r || !r.q || r.q.kind !== 'wall' || W.paused) return;
  if (k === 'back') r.typed = r.typed.slice(0, -1); else if (k === 'go') { if (r.typed) wallSend(); return; } else if (r.typed.length < 3) r.typed += k;
  typedDraw(); snd('sfx-type-1', 0.35);
}
function wallSend() {
  const r = R0, q = r.q, it = q.it, sent = r.typed, want = q.missing ? it.a : it.a * it.b, j = q.missing ? { ok: Number(sent) === it.a } : B.judge(LV, q.i, sent); q.tries++; r.decisions++;
  r.log.push({ st: 3, q: it.a + '×' + it.b, sent, ok: j.ok, try: q.tries, ms: Math.round(performance.now() - q.t0) });
  if (j.ok) {
    if (q.tries === 1 && !q.again) { r.checkRight++; r.firsts++; bank(1); } r.streak++; S.right($('#card'), { what: 'the storm wall' });
    hideMiss(); W.wallOpen(q.wi); W.hold = null; W.sand(W.walls[q.wi].at, 0, 60); W.shake(0.4); snd('sfx-whoosh', 0.7);
    tickAgain(); cardOff(); pad(false); r.q = null; r.wi++; hud();
  } else {
    if (q.tries === 1) { r.streak = 0; S.wrong($('#card')); comeBack(q.i); const lu = q.missing ? null : (B.row(LV, q.i, 2, 2) || []).find((x) => x.v === sent); if (lu) slip(lu.kind, it, lu.why); } snd('game-sfx-soft-miss', 0.6); r.typed = ''; typedDraw();
    const lure = q.missing ? null : (B.row(LV, q.i, 2, 2) || []).find((x) => x.v === sent);
    if (q.tries >= 2) { miss('<b>' + it.a + ' × ' + it.b + ' = ' + it.a * it.b + '</b> Type ' + want + ' to blow the wall open.' + (it.a <= 6 ? groupsPic(it.a, it.b) : '')); }
    else if (q.missing) miss('<b>Not ' + esc(sent) + '.</b> ' + (Number(sent) ? esc(sent) + ' × ' + it.b + ' = ' + Number(sent) * it.b + '. ' : '') + 'Count by ' + it.b + 's to ' + it.a * it.b + '.');
    else miss('<b>Not ' + esc(sent) + '.</b> ' + esc(lure && lure.why ? lure.why : 'Think ' + it.a + ' rows of ' + it.b + '.') + ' Try again.');
  }
}
function pad(on) { const p = $('#pad'); p.hidden = !on; document.body.classList.toggle('ra-typing', on); }

/* ---------------- turbo: banked, fired only by him ---------------- */
function bank(n) { const r = R0, m = cellsMax(); if (r.cells < m) { r.cells = Math.min(m, r.cells + n); cellsDraw(); const t = $('#turbo'); t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); if (r.cells === 1) tell(TOUCH() ? '<b>Turbo ready!</b> Tap Turbo on a straight.' : '<b>Turbo ready!</b> Press T on a straight.'); } }
function fire() { const r = R0; if (!r || !r.cells || W.paused || !W.live) return; if (r.q && W.hold) { tell('Choose first, then turbo!'); return; }
  r.cells--; const c = CRAFTS.find((x) => x.id === SAVE.craft) || {}; W.turbo += 2.4 * (c.turbo || 1); snd('sfx-launch', 0.7); W.shake(0.3); cellsDraw(); }

/* ---------------- the stages ---------------- */
function stageIn(k) {
  const r = R0; r.stage = k; r.stageT = r.time; hud();
  if (k === 0) tell('<b>' + esc(PRO().name) + '</b>', 1800);
  const T = [['Dune Forks', 'Steer into the gate with the answer.'], ['Crystal Canyon', 'Charge the turbo: fly through the right rows.'], ['Sandstorm', 'Type the answer. Your gust opens the wall.']][k];
  const b = $('#stagein'); b.innerHTML = '<small>Stage ' + (k + 1) + ' of 3</small><b>' + T[0] + '</b><span>' + T[1] + '</span>'; b.hidden = false; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go');
  setTimeout(() => { b.hidden = true; }, 2600); snd(k ? 'game-jingle-chapter' : 'game-jingle-start', 0.5); S.speak(T[0] + '. ' + T[1]);
  W.storm = k === 2 ? 1 : 0; storm(k === 2);
  if (K && K.music) K.music.play(k === 2 ? 'game-music-boss' : 'game-music-play');
}
function storm(on) { document.body.classList.toggle('ra-storm', on && !(K && K.still && K.still())); wind && (wind.volume = on && !S.mute ? 0.35 : 0); }

/* every frame: where he is decides what comes next */
let lastS = 0;
function tick(dt) {
  const r = R0; if (!r || r.done || !W.live) return;
  const P = W.player, s = P.s; r.time += dt;
  for (const e of W.events.splice(0)) {
    if (e.t === 'land' && e.air > 0.45) { snd('sfx-land', Math.min(0.8, 0.3 + e.air * 0.4)); if (e.air > 1 && !r.q) tell('<b>Big air!</b> ' + e.air.toFixed(1) + ' seconds'); }
    else if (e.t === 'bump' && (!r.bumpT || r.time - r.bumpT > 3)) { r.bumpT = r.time; snd('sfx-bump-1', 0.5); if (!r.q) tell(pickOne(['Bump! ' + e.who + ' says sorry.', e.who + ' wobbles. No harm done!', 'Close one, ' + e.who + '!']), 1400); } }
  const inp = W.input; if (inp.left || inp.right || inp.gas || inp.brake) r.lastInput = r.time;
  if (r.q && r.time - r.lastInput > 1 && P.v < 1) r.idle += dt;
  if (r.stage === 0) {
    const f = PL.P.filter((p) => p.kind === 'fork')[r.fi];
    if (f) { const missUp = !$('#miss').hidden; if (!r.q && s > f.at - 210 && ((r.time - (r.stageT || 0) > 2.4 && !missUp) || s > f.at - 45)) { hideMiss(); forkAsk(r.fi); }
      if (r.q && r.q.kind === 'fork') { if (!r.q.chosen && (inp.left || inp.right) && performance.now() - r.q.t0 > 250) choose();
        if (r.q.chosen && !inp.left && !inp.right && inp.aim == null) { /* he let go: keep his line */ }
        if (lastS < f.at && s >= f.at) forkPass();
        else if (!r.q.chosen && s > f.at - 30 && !r.q.told) { r.q.told = 1; tell('Steer into a gate: the one that says ' + r.q.it.a + ' × ' + r.q.it.b + '.'); } } }
  } else if (r.stage === 1) {
    const c = PL.charges[r.ci];
    if (c) { if (!r.q && s > c.s0) { hideMiss(); chargeAsk(r.ci); } if (r.q && r.q.kind === 'charge') { if (inp.left || inp.right) r.q.steered = true; chargeTick(lastS, s); } }
  } else if (r.stage === 2) {
    const w = W.walls[r.wi];
    if (w) { if (!r.q && s > w.at - 115 && (r.time - (r.stageT || 0) > 2.4 || s > w.at - 45)) { hideMiss(); wallAsk(r.wi); } }
    else if (s >= PL.fin && !r.done) finish();
  }
  /* the engine's voice follows his speed */
  if (engine) { const k = P.v / W.cfg.turbo; engine.playbackRate = 0.55 + k * 1.1; engine.volume = S.mute || W.paused ? 0 : 0.12 + k * 0.25; }
  lastS = s; if ((r._pd = (r._pd || 0) + dt) > 0.4) { r._pd = 0; placeDraw(); }
}

/* ---------------- start, pause, finish ---------------- */
let engine = null, wind = null;
function sounds() { if (engine) return; try { engine = new Audio('/sounds/game-sfx-glide.mp3'); engine.loop = true; engine.preservesPitch = false; engine.volume = 0; engine.play().catch(() => {});
  wind = new Audio('/sounds/game-sfx-wind.mp3'); wind.loop = true; wind.volume = 0; wind.play().catch(() => {}); } catch (e) {} }

async function boot() {
  ui.innerHTML = '<div id="hud"></div><div class="ra-card" id="card" hidden></div><div class="ra-miss" id="miss" hidden role="status"></div><div class="ra-tell" id="tell" hidden role="status"></div>' +
    '<div class="ra-stagein" id="stagein" hidden></div><div class="ra-storm-fx" aria-hidden="true"></div>' +
    '<div class="ra-ctl" id="ctl" hidden><button type="button" class="ra-steer" data-k="left" aria-label="Steer left">◀</button><button type="button" class="ra-steer" data-k="right" aria-label="Steer right">▶</button>' +
    '<button type="button" class="ra-turbo" id="turbo" disabled></button><button type="button" class="ra-brake" data-k="brake">Brake</button><button type="button" class="ra-gas" data-k="gas">Gas</button></div>' +
    '<div class="ra-pad" id="pad" hidden>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 'back', 0, 'go'].map((k) => '<button type="button" data-n="' + k + '" class="' + (k === 'go' ? 'go' : '') + '">' + (k === 'back' ? '⌫' : k === 'go' ? 'Go' : k) + '</button>').join('') + '</div>' +
    '<div class="ra-keys" id="keys" hidden>Hold <kbd>Space</kbd> or <kbd>↑</kbd> gas · <kbd>←</kbd><kbd>→</kbd> steer · <kbd>↓</kbd> brake · <kbd>T</kbd> turbo · <kbd>P</kbd> pause</div>' +
    '<div class="ra-panel" id="panel"></div>';
  S.mount({ grower: { label: 'Rally', slots: NF + NR + NW }, key: 'rally-' + LV });
  PL = plan(LV);
  W = await makeWorld($('#world'), ui, { plan: PL.P, themes: PL.TH, len: PL.len, skin: (CRAFTS.find((c) => c.id === SAVE.craft) || CRAFTS[0]).skin, sky: PRO().sky, rivals: RIVALS.map((x) => Object.assign({}, x, { speed: x.speed * PRO().rivals })) });
  W.title = true; W.onFrame = tick; wire();
  title();
}

function title() {
  W.title = true; W.live = false; cardOff(); pad(false); $('#ctl').hidden = true; $('#keys').hidden = true; $('#hud').innerHTML = '';
  const L = B.levels;
  $('#panel').innerHTML = '<div class="ra-title"><h1>Midbar Rally</h1><p class="ra-tag">Race the desert. Your times facts are your engine.</p>' +
    '<div class="ra-pick"><h2>Your craft</h2><div class="ra-crafts">' + CRAFTS.map((c) => { const own = SAVE.crafts.includes(c.id);
      return '<button type="button" class="ra-craft' + (SAVE.craft === c.id ? ' on' : '') + (own ? '' : ' locked') + '" data-c="' + c.id + '"' + (own ? '' : ' aria-disabled="true"') + '><img src="/pics/' + c.skin.back + '.webp" alt=""><b>' + esc(c.name) + '</b><span>' + esc(own ? c.note : '🔒 ' + c.unlock) + '</span></button>'; }).join('') + '</div></div>' +
    '<div class="ra-pick"><h2>Your facts</h2><div class="ra-levels">' + L.map((l) => '<button type="button" class="ra-lv' + (l.id === LV ? ' on' : '') + '" data-l="' + l.id + '"><b>' + esc((PROFILE[l.id] || {}).name || '') + '</b><small>' + esc(l.name) + '</small><span>' + '★'.repeat(SAVE.stars[l.id] || 0) + '☆'.repeat(3 - (SAVE.stars[l.id] || 0)) + (SAVE.best[l.id] ? ' · best ' + clock(SAVE.best[l.id]) : '') + '</span></button>').join('') + '</div></div>' +
    '<button type="button" class="st-go ra-go" id="go">Race!</button></div>';
  $('#panel').hidden = false;
  $('#panel').querySelectorAll('.ra-craft').forEach((b) => b.onclick = () => { const c = b.dataset.c; if (!SAVE.crafts.includes(c)) { tell('🔒 ' + CRAFTS.find((x) => x.id === c).unlock + ' to unlock it.'); return; } SAVE.craft = c; save(); W.setSkin(CRAFTS.find((x) => x.id === c).skin); title(); });
  $('#panel').querySelectorAll('.ra-lv').forEach((b) => b.onclick = async () => { if (b.dataset.l === LV) return; LV = b.dataset.l; SAVE.lv = LV; save(); location.search = '?lv=' + LV + (QS.get('from') ? '&from=' + QS.get('from') : ''); });
  $('#go').onclick = () => { sounds(); const next = () => (SAVE.seen[LV] ? go() : teach());
    if (SAVE.seen.story || !K || !K.opening) return next();
    $('#panel').hidden = true; SAVE.seen.story = 1; save();
    K.opening({ title: 'Midbar Rally', scenes: [
      { bg: '/pics/dash-title-1.webp', alt: 'four boys crouch at the start line at sunrise in the desert', line: 'Sunrise in the Midbar. The great rally starts now!' },
      { bg: '/pics/dash-open-w2-1.webp', alt: 'a sandy trail winding between towering red canyon walls', line: 'Dunes, a red canyon, then the sandstorm. Reach the camp first!' },
      { bg: '/pics/dash-open-w6-1.webp', alt: 'the desert camp at dusk, tents lit warm from inside', line: 'Zeidy Shlomo waits at the camp. Your times facts power the craft!' }],
      onDone: next }); };
}
function clock(t) { const m = Math.floor(t / 60), s = Math.round(t % 60); return m + ':' + String(s).padStart(2, '0'); }

/* the first time on a level: what times means, one worked fact, then his turn (the race's first gate is coached) */
function teach() {
  const it = B.item(LV, nextFactPeek()), a = Math.max(2, Math.min(it.a || 3, 5)), b = Math.max(2, it.b || 5);
  $('#panel').innerHTML = '<div class="ra-teach"><h2>' + a + ' × ' + b + ' means ' + a + ' rows of ' + b + '.</h2>' + groupsPic(a, b) +
    '<p>Count by ' + b + 's, one row at a time: <b>' + Array.from({ length: a }, (_, k) => (k + 1) * b).join(', ') + '</b>. So ' + a + ' × ' + b + ' = <b>' + a * b + '</b>.</p>' +
    '<p class="ra-how">In the rally, steer into the gate with the answer.</p><button type="button" class="st-go" id="go2">Got it. Race!</button></div>';
  $('#panel').hidden = false;
  S.speak(a + ' times ' + b + ' means ' + a + ' rows of ' + b + '. Count by ' + b + 's. ' + a * b + '.');
  $('#go2').onclick = () => { SAVE.seen[LV] = 1; save(); go(); };
}
function nextFactPeek() { if (!FQ.length) FQ = queue(LV); for (const i of FQ) { const it = B.item(LV, i); if (it.a >= 2 && it.a <= 5 && it.b >= 2) return i; } return FQ[0]; }

function go() {
  $('#panel').hidden = true; W.title = false; W.live = true; R0 = newRun(); lastS = W.player.s;
  $('#ctl').hidden = false; if (!TOUCH()) { $('#keys').hidden = false; setTimeout(() => { $('#keys').hidden = true; }, 9000); }
  stageIn(0); hud(); snd('sfx-say-go', 0.6);
}
function pause() {
  if (!W || !W.live || $('#goon')) return; W.paused = !W.paused; if (!W.paused) { $('#panel').hidden = true; return; }
  if (window.speechSynthesis) speechSynthesis.cancel();
  $('#panel').innerHTML = '<div class="ra-pausebox"><h2>Paused</h2><p>Take a break. Everything waits for you.</p>' +
    '<label><input type="checkbox" id="slow"' + (W.cfg.slow < 1 ? ' checked' : '') + '> Slow mode (a calmer top speed)</label>' +
    '<label><input type="checkbox" id="calm"' + (K && K.still() ? ' checked' : '') + '> Calm (no shake, no storm haze)</label>' +
    '<button type="button" class="st-go" id="resume">Keep racing</button><button type="button" class="ra-plain" id="quit">Back to the garage</button></div>';
  $('#panel').hidden = false;
  $('#slow').onchange = (e) => { W.cfg.slow = e.target.checked ? 0.6 : 1; };
  $('#calm').onchange = (e) => { K.still(e.target.checked); storm(R0 && R0.stage === 2); };
  $('#resume').onclick = pause;
  $('#quit').onclick = () => { location.reload(); };
}
function finish() {
  const r = R0; r.done = true; W.live = false; W.input.gas = true; cardOff(); pad(false); storm(false); W.storm = 0;
  const place = W.place(), acc = r.checkAsked ? r.checkRight / r.checkAsked : 0, stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
  const old = SAVE.stars[LV] || 0, best = SAVE.best[LV], newBest = !best || r.time < best, unl = [];
  SAVE.stars[LV] = Math.max(old, stars); if (newBest) SAVE.best[LV] = Math.round(r.time);
  if (!SAVE.crafts.includes('falcon')) { SAVE.crafts.push('falcon'); unl.push('Falcon'); }
  if (stars === 3 && !SAVE.crafts.includes('rescue')) { SAVE.crafts.push('rescue'); unl.push('Dune Rescue'); }
  save(); W.fireworks(); snd('sfx-fanfare-1', 0.6); if (K && K.music) K.music.play(null);
  const mins = r.time / 60, dpm = Math.round(r.decisions / Math.max(0.5, mins));
  window.__rallyDone = { place, stars, acc, time: r.time, decisions: r.decisions, dpm, idle: r.idle, log: r.log };
  const from = QS.get('from') === 'lesson';
  setTimeout(() => {
    $('#panel').innerHTML = '<div class="ra-end" style="background-image:linear-gradient(rgba(20,10,0,.25),rgba(20,10,0,.7)),url(/pics/dash-finale-1.webp)"><h2>' +
      (place === 1 ? 'You won the Midbar Rally!' : 'You finished ' + ['1st', '2nd', '3rd', '4th'][place - 1] + '!') + '</h2>' + S.finish(stars) +
      '<p>Sandstorm: <b>' + r.checkRight + ' of ' + r.checkAsked + '</b> walls on the first try · time <b>' + clock(r.time) + '</b>' + (newBest ? ' · <b>new best!</b>' : '') + '</p>' +
      (unl.length ? '<p class="ra-unlock">New craft unlocked: <b>' + unl.join(', ') + '</b>!</p>' : '') +
      (stars < 3 ? '<p class="ra-next">3 stars: 9 of 10 sandstorm walls on the first try.</p>' : '') +
      '<div class="ra-endbtns">' + (from ? '<button type="button" class="st-go" id="back">Back to the lesson</button><button type="button" class="ra-plain" id="again">Race again</button>' : '<button type="button" class="st-go" id="again">Race again</button>') + '</div></div>';
    $('#panel').hidden = false; S.speak(place === 1 ? 'You won the Midbar Rally!' : 'You finished the rally!');
    $('#again').onclick = () => location.reload();
    if ($('#back')) $('#back').onclick = () => { try { parent.postMessage('half-done', '*'); } catch (e) {} };
  }, 1600);
}

/* ---------------- input: keys, number pad, touch ---------------- */
function wire() {
  const IN = W.input, key = (e, on) => {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const k = e.key, r = R0;
    if (on && (k === 'p' || k === 'P' || k === 'Escape')) { pause(); e.preventDefault(); return; }
    if (W.paused) return;
    if (on && r && r.q && r.q.kind === 'wall') { if (/^[0-9]$/.test(k)) { typeKey(k); e.preventDefault(); return; } if (k === 'Backspace') { typeKey('back'); e.preventDefault(); return; } if (k === 'Enter') { typeKey('go'); e.preventDefault(); return; } }
    if (on && r && r.q && r.q.kind === 'fork' && /^[0-9]$/.test(k)) {   /* typing a gate's number steers to that gate */
      r.typed += k; while (r.typed && !r.q.vals.some((v) => v.startsWith(r.typed))) r.typed = r.typed.slice(1);   /* keep only digits that can still spell a gate */
      const li = r.q.vals.indexOf(r.typed); if (li >= 0) aim(li); e.preventDefault(); return; }
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') { IN.left = on; if (on) IN.aim = null; }
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') { IN.right = on; if (on) IN.aim = null; }
    else if (k === 'ArrowUp' || k === 'w' || k === 'W' || k === ' ') IN.gas = on;
    else if (k === 'ArrowDown' || k === 's' || k === 'S' || k === 'b' || k === 'B') IN.brake = on;
    else if (on && (k === 't' || k === 'T' || k === 'Shift')) fire();
    else return;
    e.preventDefault();
  };
  addEventListener('keydown', (e) => key(e, true)); addEventListener('keyup', (e) => key(e, false));
  addEventListener('blur', () => { IN.left = IN.right = IN.gas = IN.brake = false; });
  /* touch: hold the steer, gas and brake buttons */
  $('#ctl').querySelectorAll('[data-k]').forEach((b) => { const k = b.dataset.k;
    const on = (e) => { e.preventDefault(); IN[k] = true; if (k === 'left' || k === 'right') IN.aim = null; b.classList.add('down'); try { b.setPointerCapture(e.pointerId); } catch (x) {} };
    const off = () => { IN[k] = false; b.classList.remove('down'); };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off); });
  $('#turbo').onclick = fire;
  $('#pad').querySelectorAll('button').forEach((b) => b.onclick = () => typeKey(b.dataset.n));
  document.addEventListener('visibilitychange', () => { if (document.hidden && W.live && !W.paused) pause(); });
}

window.__rally = { get W() { return W; }, get run() { return R0; }, get plan() { return PL; }, get lv() { return LV; }, aim, fire, typeKey, pause, go, title, B, save: () => SAVE };
boot();
