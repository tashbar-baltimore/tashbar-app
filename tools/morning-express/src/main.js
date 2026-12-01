// MORNING EXPRESS (docs/games/morning-express-design.md): the Siddur fluency game. He drives a steam train up a snowy mountain before sunrise;
// at each snow shed he throws the switch to the car with the words that come NEXT in the tefillah, so his train becomes the line;
// on the Sunrise Trestle he reads the whole line word by word on the beat. The memory engine is learn.js (copied unchanged from Midbar Dash).
// Runs in the app's sealed frame (sandbox: scripts only): it talks to the app only by postMessage (hello, init, save, ev, pics, clips, say, ready, done, close).
// Every button and piece of information on a screen is the app's button kit (kit.js = src/UiKit.html, window.TLK).
// No line written or spoken to the boy is longer than 12 words (T below; tests/lib/morningexpress.js checks it).
import * as THREE from 'three';
import { initWorld, buildLevel, stepWorld, render, quality, camera, renderer, V, TRACKS, SIG, CAR, SHEDS, LANTERNS, TRAIN, ROUTE, VILLAGE, trackZ, trackY, makeCar, setBoard, setBoardText, puff, lightShul, clamp, lerp, smooth } from './world.js';
import { SX, AU } from './sfx.js';
import { artInit, gotPic } from '../../midbar-3d/src/art.js';

const D = window.MD_DATA, LE = window.MD_LEARN, K = window.TLK;

/* ---------------- every line the boy reads or hears in English (12 words or fewer each) ---------------- */
export const T = {
  title: 'Bring the minyan up the mountain before the sun rises!',
  titleCalm: 'Calm ride is on. The train waits for you.',
  story: 'Snow closed the road. The village shul has no minyan!', story2: 'Read each car in order. Your train carries the men up.',
  meet: 'Here is the line. Follow the light with your eyes.', meetGo: 'Now couple the cars in this order!',
  pick: 'Which words come next? Tap that car.', pickKeys: 'Tap a board, or press 1, 2 or 3.', wait: 'The train is waiting. Which words come next?',
  first: 'The glowing board comes next. Tap it!', coupled: 'Coupled! Your train grows.', bump: 'Bump! The track ends here.',
  backOut: 'Back out and try again.', tryAgain: 'Try again',
  trestle: 'The Sunrise Trestle! Read word by word. Tap the next word!', trestleKeys: 'Tap the lantern, or press the up or down arrow.',
  brake: 'Whoa! Not that word.', sunUp: 'The sun is rising! You read the whole line!',
  arrive: 'You made it to the village!', menIn: '{n} men walk into the shul!', minyan: '{n} of 10 for the minyan',
  beforeSun: 'Before sunrise! You get the Sunrise star!', afterSun: 'The sun beat you today. Try again for the Sunrise star!',
  again: 'Ride again', close: 'Close', go: 'Go!', allAboard: 'All aboard!', calmOn: 'Calm ride', calmOff: 'Regular ride',
  next: 'Next words:', after: 'After {a} comes {b}.', first1: 'It starts with {b}.', soon: 'More lines are coming soon!',
  sound: 'Sound', noSound: 'Sound off', calmNote: 'Calm ride: the train waits for you.',
};
const fill = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => (o[k] !== undefined ? o[k] : m));

/* ---------------- talking to the app ---------------- */
const parentOk = window.parent && window.parent !== window;
function post(m) { m.dash = 1; try { if (parentOk) window.parent.postMessage(m, '*'); else if (window.MX_FAKE) window.MX_FAKE(m); } catch (e) { /* nothing */ } }
const S = { p: null, test: false, sound: true, reduce: false, focus: false, inited: false, mode: 'boot', lid: 'W1.1', fixed: 0, auto: null, log: [] };
window.addEventListener('message', (e) => { const d = e.data; if (!d || d.dash !== 1) return; if (parentOk && e.source !== window.parent) return; onMsg(d); });
window.MX_IN = onMsg;   /* the preview's pretend app answers through here */
function onMsg(d) {
  if (d.t === 'init' && !S.inited) { S.inited = true; S.p = LE.load(d.p); S.test = !!d.test; S.sound = d.sound !== false; S.reduce = !!d.reduce; S.focus = !!d.focus; boot(); }
  else if (d.t === 'pic') gotPic(d.name, d.buf);
  else if (d.t === 'clip' && d.buf) AU.decode(d.name, d.buf);
  else if (d.t === 'spoke') { /* the app finished saying a line */ }
}
post({ t: 'hello' });
setTimeout(() => { if (!S.inited) { S.inited = true; S.p = LE.fresh(); S.stand = true; boot(); } }, parentOk || window.MX_FAKE ? 2500 : 60);   /* opened on its own: play, save nothing */

function save() { if (S.stand) return; const p = LE.pack(S.p); post({ t: 'save', p }); }
function ev(id, ok, first) { const it = D.items[id]; post({ t: 'ev', skill: 'SID.EXP.' + it.line.split('.')[0] + '.' + id, item: it.he, ok, first }); S.log.push([id, ok ? 1 : 0]); }
function say(text) { if (S.sound && !/[֐-׿]/.test(text)) post({ t: 'say', id: ++S.sayId, text }); }
S.sayId = 0;

/* ---------------- screens (kit buttons and pills only) ---------------- */
const UI = document.getElementById('ui'), STAGE = document.getElementById('stage');
const E = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const he = (t) => '<span class="he">' + E(t) + '</span>';
function screen(html, cls) { UI.innerHTML = '<div class="mx-scr ' + (cls || '') + '">' + html + '</div>' + tools(); }
function tools() { return '<div id="tools">' + K.tool(S.sound ? '🔊' : '🔇', S.sound ? T.noSound : T.sound, 'data-mx="snd"') + '</div>'; }
function stars(n) { return '⭐'.repeat(n) + '☆'.repeat(3 - n); }
function minyanNow() { let n = 0; D.worlds[0].levels.forEach((l) => { if (LE.done(S.p, l.id) || LE.stars(S.p, l.id) >= 1) n += l.men; }); return Math.min(10, n); }

function boot() {
  try { initWorld(STAGE); } catch (e) { UI.innerHTML = '<div class="mx-scr"><div class="mx-card"><p class="mx-line">This computer cannot show the 3D game.</p>' + K.main(T.close, 'data-mx="close"') + '</div></div>'; post({ t: 'fail', why: 'webgl' }); return; }
  artInit(post, D); AU.mute(!S.sound);
  const font = document.fonts && document.fonts.load ? document.fonts.load('700 80px MXHeb', 'אבג').catch(() => {}) : Promise.resolve();
  Promise.race([font, new Promise((r) => setTimeout(r, 2500))]).then(() => { setLevel(S.lid); title(); document.body.classList.add('ready'); post({ t: 'ready' }); loop(); });
}
function title() {
  S.mode = 'title'; const lv = D.level(S.lid);
  screen('<h1 class="mx-logo">Morning Express</h1><div class="mx-card"><p class="mx-line">' + E(S.focus ? T.titleCalm : T.title) + '</p>' +
    '<div class="mx-row">' + K.pill('subj', D.worlds[0].name + ' · ' + lv.title) + K.pill('rank', stars(LE.stars(S.p, S.lid))) + K.pill('prog', '🕍 ' + fill(T.minyan, { n: minyanNow() })) + (S.focus ? K.pill('now', T.calmOn) : '') + '</div>' +
    '<div class="mx-row">' + K.main(T.go, 'data-mx="go"') + K.quiet(S.focus ? T.calmOff : T.calmOn, 'data-mx="calm"') + '</div></div>', 'mx-title');
}
function meet() {
  S.mode = 'meet'; const lv = D.level(S.lid);
  const cars = lv.cars.map((id, i) => '<span class="tlk-pill he mx-mc" data-i="' + i + '">' + E(D.items[id].he) + '</span>').join('');
  screen('<div class="mx-card mx-board"><p class="mx-line">' + E(T.story) + '</p><h2 class="mx-h">' + E(lv.title) + '</h2><p class="mx-line">' + E(T.meet) + '</p>' +
    '<div class="mx-line-he" dir="rtl">' + cars + '</div><div class="mx-row" id="mxgo"></div></div>', 'mx-veil');
  say(T.meet); AU.clip('mx-' + lv.key);   /* the rebbe reads the line, when his recording exists */
  const els = UI.querySelectorAll('.mx-mc'); let i = 0; S.meetT = setInterval(() => { els.forEach((e, k) => e.classList.toggle('on', k === i)); if (i >= els.length) { clearInterval(S.meetT); els.forEach((e) => e.classList.add('on'));
      const g = document.getElementById('mxgo'); if (g) g.innerHTML = '<p class="mx-line">' + E(T.meetGo) + '</p>' + K.main(T.allAboard, 'data-mx="aboard"'); } i++; }, S.fixed ? 50 : S.focus ? 1100 : 800);
  lv.items.forEach((id) => LE.meet(S.p, id, Date.now()));
}

/* ---------------- a level: the world, the boards, the plan ---------------- */
const R = { x: 0, v: 0, vt: 0, j: 0, w: 0, state: 'stop', missed: {}, tried: {}, idle: 0, sunT: 0, sunDur: 170, shake: 0, chugK: 0, chugAt: 0, added: {}, flash: 0 };
let LAY = null;
function setLevel(lid) {
  S.lid = lid; const lv = D.level(lid); LAY = buildLevel(lv.cars.length, lv.words.length);
  const fresh = !(S.p.lv[lid] | 0) && !lv.cars.some((id) => LE.strength(S.p, id) > 0);
  R.plan = lv.cars.map((id, j) => { const it = D.items[id], wr = it.wrong.map((w) => w[0]), pickW = S.focus ? [wr[0]] : wr;
    const opts = [it.he].concat(pickW), slots = S.focus ? [0, 2] : [0, 1, 2], order = shuffle(slots.slice());
    const map = {}; opts.forEach((o, k) => { map[order[k]] = o; });
    return { id, right: order[0], map, kinds: it.wrong.reduce((a, w) => { a[w[0]] = w[1]; return a; }, {}), glow: fresh && j === 0 }; });
  R.plan.forEach((p, j) => { const sh = SHEDS[j]; sh.boards.forEach((b, t) => { if (p.map[t] === undefined) { setBoardText(b, ''); setBoard(b, 'off'); } else { setBoardText(b, p.map[t]); if (p.glow && t === p.right) setBoard(b, 'glow'); } }); });
  R.wplan = lv.words.map((id) => { const it = D.items[id], top = Math.random() < 0.5 ? 0 : 1, map = {}; map[top] = it.he; map[1 - top] = it.wrong[0][0]; return { id, right: top, map }; });
  R.wplan.forEach((p, i) => LANTERNS[i].forEach((l, t) => { setBoardText(l.b, p.map[t]); l.glow.material.color.set(0x8a7a5a); l.g.visible = i === 0; }));   /* one pair at a time */
  Object.assign(R, { x: 0, v: 0, vt: 0, j: 0, w: 0, state: 'stop', missed: {}, tried: {}, idle: 0, sunT: 0, shake: 0, added: {}, wrongs: 0, done: 0 });
  R.sunDur = 150 + lv.cars.length * 6; V.sun = 0; S.log = []; lightShul(0); placeTrain(0);
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

function startRun() {
  S.mode = 'run'; R.state = 'roll'; R.vt = speed(); SX.whistle(); AU.play('MX', S.focus);
  hud(); tip(T.pick);
}
function speed() { return S.focus ? 7 : 11; }

/* the line bar (what he has read so far, gold) and the sunrise clock */
function hud() {
  const lv = D.level(S.lid), done = R.mode2 === 'trestle' ? lv.cars.length : R.j;
  const cars = lv.cars.slice(0, done).map((id) => K.pill('rank', D.items[id].he).replace('tlk-pill', 'tlk-pill he')).join('') + (done < lv.cars.length ? K.pill('now', '?') : '');
  const left = Math.max(0, R.sunDur - R.sunT), sun = S.focus ? '' : K.pill(left > 0 ? 'prog' : 'lock', left > 0 ? '☀️ ' + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0') : '☀️ Sun is up');
  UI.innerHTML = '<div id="hud"><div class="mx-bar" dir="rtl">' + cars + '</div><div class="mx-hr">' + sun + '</div></div><div id="tip"></div>' + tools() + (S.card || '');
  R.hudAt = Math.floor(R.sunT); R.lvKey = null; tip(R.tipTxt || '');
}
function tip(t) { R.tipTxt = t; const el = document.getElementById('tip'); if (el) { el.textContent = t; el.style.display = t ? '' : 'none'; } }
function howto(lines, heLast, heNext) {
  S.card = '<div id="howto" class="mx-card"><small>How to do it</small>' + lines.map((l) => '<p class="mx-line">' + l + '</p>').join('') +
    (heLast ? '<div class="mx-row" dir="rtl">' + K.pill('rank', heLast).replace('tlk-pill', 'tlk-pill he') + '<span class="mx-arrow">←</span>' + K.pill('now', heNext).replace('tlk-pill', 'tlk-pill he') + '</div>' : '') +
    K.main(T.tryAgain, 'data-mx="again"') + '</div>'; hud();
}

/* on a narrow screen (a phone) the boards are small: the same words as big kit buttons, in the same places (the switch levers) */
function narrow() { return window.innerWidth < 700 || window.innerHeight < 480; }
function syncLevers() {
  const P = narrow() && !S.card ? pickable() : null, key = P ? (P.kind === 'shed' ? 'j' + R.j : 'w' + R.w) + SHEDS.map((s) => s.boards.map((b) => b.userData.state).join()).join() + (P.kind === 'word' ? LANTERNS[R.w].map((l) => l.b.userData.state).join() : '') : '';
  if (key === R.lvKey) return; R.lvKey = key; let el = document.getElementById('levers'); if (el) el.remove(); if (!P) return;
  let h = '';
  if (P.kind === 'shed') { const p = R.plan[R.j]; h = [0, 1, 2].map((t) => { const st = SHEDS[R.j].boards[t].userData.state; return p.map[t] === undefined || st === 'off' ? '<span class="mx-lv-off"></span>' : K.quiet(p.map[t], 'data-mx="lever" data-t="' + t + '"', 'he' + (st === 'glow' ? ' mx-lv-glow' : '')); }).join(''); }
  else { const p = R.wplan[R.w]; h = [0, 1].map((t) => LANTERNS[R.w][t].b.userData.state === 'off' ? '<span class="mx-lv-off"></span>' : K.quiet((t ? '▼ ' : '▲ ') + p.map[t], 'data-mx="lever" data-t="' + t + '"', 'he')).join(''); }
  UI.insertAdjacentHTML('beforeend', '<div id="levers" class="mx-levers' + (P.kind === 'word' ? ' mx-lv2' : '') + '">' + h + '</div>');
}
/* ---------------- choosing ---------------- */
function pickable() { if (S.mode !== 'run') return null;
  if (R.mode2 !== 'trestle') { if (R.j >= R.plan.length) return null; const a = LAY.J[R.j]; if (!(R.state === 'roll' || R.state === 'wait') || R.x < a - SIG - 60) return null; return { kind: 'shed', a }; }
  if (R.w >= R.wplan.length) return null; const x = LAY.W[R.w]; if (!(R.state === 'roll' || R.state === 'wait') || R.x < x - 48) return null; return { kind: 'word', x }; }
function pick(t) {
  const P = pickable(); if (!P) return; AU.init(); AU.resume();
  if (P.kind === 'shed') { const p = R.plan[R.j], b = SHEDS[R.j].boards[t]; if (p.map[t] === undefined || b.userData.state === 'off') return;
    const ok = t === p.right, first = !R.tried[R.j]; R.tried[R.j] = 1;
    if (!p.glow) { if (first) { if (ok) LE.right(S.p, p.id, Date.now()); else LE.wrong(S.p, p.id, Date.now()); ev(p.id, ok, first && ok); } }
    if (!ok && first) R.wrongs++;
    ROUTE.pick[R.j] = t; SX.switchOver(); SHEDS[R.j].lamps[t].material.color.set(ok ? 0x6dff8a : 0xffd27a); R.idle = 0;
    if (ok) { R.state = 'go'; R.vt = speed() * 1.1; setBoard(b, 'gold'); tip(T.coupled); }
    else { R.state = 'wrong'; R.vt = speed() * 0.55; R.wrongT = t; tip(''); }
    return; }
  const p = R.wplan[R.w], l = LANTERNS[R.w][t]; if (l.b.userData.state === 'off') return;
  const ok = t === p.right, first = !R.tried['w' + R.w]; R.tried['w' + R.w] = 1;
  if (first) { if (ok) LE.right(S.p, p.id, Date.now()); else { LE.wrong(S.p, p.id, Date.now()); R.wrongs++; } ev(p.id, ok, first && ok); }
  R.idle = 0;
  if (ok) { setBoard(l.b, 'gold'); l.glow.material.color.set(0xfff0b0); SX.lantern(R.w); puff(l.g.position.x, l.g.position.y + 6, l.g.position.z, true, true); LANTERNS[R.w].forEach((q, k) => { if (k !== t) q.g.visible = false; }); R.w++; if (LANTERNS[R.w]) LANTERNS[R.w].forEach((q) => { q.g.visible = true; }); R.vt = speed() * (1.05 + Math.min(0.5, R.w * 0.04)); R.state = 'roll'; if (R.w >= R.wplan.length) sunrise(); }
  else { setBoard(l.b, 'off'); SX.brake(); R.state = 'card'; R.vt = 0; const last = R.w ? D.items[R.wplan[R.w - 1].id].he : '';
    howto([E(T.brake), E(D.items[p.id].hook)], last, last ? D.items[p.id].he : D.items[p.id].he); }
}
function tryAgain() { S.card = ''; if (R.mode2 === 'trestle') { R.state = 'wait'; hud(); tip(T.trestle); return; } ROUTE.pick[R.j] = -1; R.state = 'wait'; hud(); tip(T.wait); }

/* ---------------- the run, each frame ---------------- */
function stepRun(dt) {
  const lv = D.level(S.lid);
  // the sunrise clock: it always runs; it runs three times as fast while he waits at a signal
  if (!S.focus && S.mode === 'run' && R.mode2 !== 'sunrise') { R.sunT += dt * (R.state === 'wait' && R.idle > 3 ? 3 : 1); V.sun = Math.min(0.8, 0.8 * R.sunT / R.sunDur); if (Math.floor(R.sunT) !== R.hudAt && !S.card) hud(); }
  if (S.focus && S.mode === 'run') V.sun = Math.min(0.8, R.x / LAY.end);
  if (R.state === 'wait' || (R.state === 'roll' && pickable())) { R.idle += dt; if (R.state === 'wait' && R.idle > 6 && !R.called) { R.called = 1; SX.whistle(); say(T.wait); tip(T.wait); } } else { R.idle = 0; R.called = 0; }
  // where the train must stop (a signal before an unanswered shed or lantern pair)
  let stopAt = Infinity;
  if (R.mode2 !== 'trestle' && R.mode2 !== 'sunrise' && R.j < R.plan.length) { const a = LAY.J[R.j];
    if (R.state === 'roll' || R.state === 'wait') stopAt = a - SIG;
    if (R.state === 'wrong') stopAt = a + 2.5;
  }
  if (R.mode2 === 'trestle' && R.w < R.wplan.length) stopAt = LAY.W[R.w] - 8;
  if (R.mode2 === 'sunrise' || R.state === 'arrive') stopAt = LAY.village + 2;
  if (R.state === 'back') { R.v = lerp(R.v, -11, 1 - Math.exp(-dt * 2.5)); R.x += R.v * dt; const a = LAY.J[R.j]; if (R.x <= a - SIG) { R.x = a - SIG; R.v = 0; R.state = 'card';
      const p = R.plan[R.j], it = D.items[p.id], kind = p.kinds[p.map[R.wrongT]] || 'skip', prev = R.j ? D.items[R.plan[R.j - 1].id].he : '';
      howto([E(D.why[kind]), E(it.hook)], prev, it.he); say(D.why[kind]); } }
  else if (R.state !== 'card') {
    const room = stopAt - R.x, vmax = Math.min(R.vt, Math.sqrt(Math.max(0, room) * 2 * 6)); R.v = lerp(R.v, vmax, 1 - Math.exp(-dt * 1.6)); if (room < 0.05) R.v = Math.min(R.v, 0);
    R.x += R.v * dt; if (R.x > stopAt) R.x = stopAt;
    if (R.state === 'roll' && R.v < 0.3 && room < 0.5) R.state = 'wait';
  }
  // a right pick: the new car joins inside the shed; the shed is passed
  if (R.state === 'go' && R.mode2 !== 'trestle') { const a = LAY.J[R.j];
    if (R.x > a + 3 && !R.added[R.j]) { R.added[R.j] = 1; const c = makeCar(D.items[R.plan[R.j].id].he); c.userData.flash = 1; SX.couple(); }
    if (R.x > a + 10) { R.j++; R.state = 'roll'; R.vt = speed(); hud(); tip(R.j < R.plan.length ? T.pick : ''); if (R.j >= R.plan.length) { R.mode2 = 'pre'; } } }
  if (R.state === 'wrong' && R.x >= LAY.J[R.j] + 2.4) { R.state = 'back'; R.v = 0; SX.bump(); R.shake = S.reduce ? 0 : 0.6; const sh = SHEDS[R.j]; setBoard(sh.boards[R.wrongT], 'off'); sh.lamps[R.wrongT].material.color.set(0xff5a4a);
    for (let k = 0; k < 6; k++) puff(LAY.J[R.j] + 1, 7.5 + Math.random(), TRACKS[R.wrongT] + (Math.random() - 0.5) * 3, true); sh.snow[R.wrongT].visible = false; tip(T.bump); }
  if (R.mode2 === 'pre' && R.x > LAY.tr0 - 30) { R.mode2 = 'trestle'; R.state = 'roll'; R.vt = speed(); AU.stop(); AU.play('MXT', S.focus); hud(); tip(T.trestle); say(T.trestle); }
  if (R.mode2 === 'sunrise' && R.x >= LAY.village + 1.9) arrive();
  // the engine's chug, in time with its speed
  R.chugAt += dt * Math.abs(R.v) / 2.4; if (R.chugAt > 1) { R.chugAt = 0; SX.chug(R.chugK++, Math.abs(R.v) / 12); const e = TRAIN.engine.position; puff(e.x + 2.3, e.y + 4.8, e.z, false); }
  if (R.shake > 0) R.shake = Math.max(0, R.shake - dt * 1.5);
  placeTrain(dt);
}
function sunrise() { R.mode2 = 'sunrise'; R.state = 'roll'; R.vt = speed(); S.beforeSun = S.focus || R.sunT < R.sunDur; R.sunFrom = V.sun; R.sunAt = V.t; SX.sunrise(); AU.stop(); AU.play('MX', S.focus); banner(T.sunUp); hud(); tip(''); }
function banner(t) { const b = document.createElement('div'); b.className = 'mx-banner'; b.textContent = t; UI.appendChild(b); setTimeout(() => b.remove(), S.fixed ? 100 : 2600); }

function arrive() {
  if (S.mode !== 'run') return; S.mode = 'arrive'; R.state = 'stop'; R.v = 0; SX.bell(); AU.stop();
  const lv = D.level(S.lid), lid = S.lid; let x = S.p.lv[lid] | 0;
  if (!R.wrongs) x |= 2; if (S.beforeSun && !S.focus) x |= 16; S.p.lv[lid] = x; S.p.n = (S.p.n | 0) + 1;
  if (LE.stars(S.p, lid) >= 2) S.p.lv[lid] |= 32; S.p.cur = lid;
  save(); post({ t: 'done', level: lid, stars: LE.stars(S.p, lid) });
  R.arriveAt = V.t; banner(T.arrive); say(T.arrive);
  setTimeout(endScreen, S.fixed ? 200 : 4200);
}
function endScreen() {
  S.mode = 'end'; const lv = D.level(S.lid), st = LE.stars(S.p, S.lid), n = minyanNow(), sunStar = ((S.p.lv[S.lid] | 0) & 16) && !S.focus;
  screen('<div class="mx-card"><h2 class="mx-h">' + E(fill(T.menIn, { n: lv.men })) + '</h2>' +
    '<div class="mx-stars">' + [0, 1, 2].map((i) => '<i class="' + (i < st ? '' : 'off') + '">⭐</i>').join('') + '</div>' +
    '<div class="mx-line-he" dir="rtl">' + lv.cars.map((id) => '<span class="tlk-pill he on">' + E(D.items[id].he) + '</span>').join('') + '</div>' +
    '<div class="mx-row">' + K.pill('prog', '🕍 ' + fill(T.minyan, { n })) + (S.focus ? '' : K.pill(sunStar ? 'rank' : 'lock', sunStar ? '☀️ Sunrise star' : '☀️ No Sunrise star yet')) + '</div>' +
    '<p class="mx-line">' + E(S.focus ? T.calmNote : S.beforeSun ? T.beforeSun : T.afterSun) + '</p><p class="mx-line">' + E(T.soon) + '</p>' +
    '<div class="mx-row">' + K.main(T.again, 'data-mx="again-ride"') + K.quiet(T.close, 'data-mx="close"') + '</div></div>', 'mx-end');
}

/* ---------------- the train and the camera ---------------- */
const camPos = new THREE.Vector3(-20, 9, 18), camLook = new THREE.Vector3(0, 2, 0), tmpP = new THREE.Vector3(), tmpL = new THREE.Vector3();
function placeAt(o, x, dx) { const z = trackZ(x), z2 = trackZ(x + 0.5); o.position.set(x, trackY(x) + 0.25, z); o.rotation.y = -Math.atan2(z2 - z, 0.5) * dx; }
function placeTrain(dt) {
  placeAt(TRAIN.engine, R.x, 1);
  TRAIN.cars.forEach((c, k) => { placeAt(c, R.x - 7.4 - k * CAR, 1); if (c.userData.flash > 0) { c.userData.flash -= (dt || 0) * 0.6; c.userData.boards.forEach((b) => setBoard(b, c.userData.flash > 0 ? 'gold' : '')); } });
}
function camTarget(dt) {
  const ex = R.x, ey = trackY(ex), ez = trackZ(ex);
  if (S.mode === 'title' || S.mode === 'meet' || S.mode === 'boot') { const a = S.reduce ? 0 : Math.sin(V.t * 0.12) * 3; tmpP.set(-7 + a, 4.6, 15); tmpL.set(1, 2.8, -2); return; }
  if (S.mode === 'arrive' || S.mode === 'end') { tmpP.set(LAY.village - 6, 5, 22); tmpL.set(LAY.village + 8, 7.5, -20); return; }
  if (R.mode2 === 'trestle' || R.mode2 === 'sunrise') { tmpP.set(ex - 1, ey + 4.8, 17); tmpL.set(ex + 8, ey + 3.4, 0); return; }
  let f = 0; if (R.j < R.plan.length) { const a = LAY.J[R.j]; f = smooth(a - SIG - 42, a - SIG - 8, ex) * (R.state === 'go' ? 1 - smooth(a - 14, a - 2, ex) : 1); if (S.reduce) f = f > 0.5 ? 1 : 0; }
  const side = [ex - 17, ey + 9.5, 19], look = [ex + 10, ey + 2.2, -1];
  if (f > 0) { const a = LAY.J[R.j], narrow = window.innerWidth / window.innerHeight < 1, face = [a - SIG + (narrow ? -4 : 7), narrow ? 7.4 : 6.8, narrow ? 0 : 1.5], fl = [a, 4.9, 0];
    tmpP.set(lerp(side[0], face[0], f), lerp(side[1], face[1], f), lerp(side[2], face[2], f)); tmpL.set(lerp(look[0], fl[0], f), lerp(look[1], fl[1], f), lerp(look[2], fl[2], f)); }
  else { tmpP.set(side[0], side[1], side[2]); tmpL.set(look[0], look[1], look[2]); }
}
function camera3(dt) { camTarget(dt); const k = S.reduce ? 1 : 1 - Math.exp(-dt * 3.2); camPos.lerp(tmpP, k); camLook.lerp(tmpL, k); camera.position.copy(camPos);
  if (R.shake > 0) camera.position.add(new THREE.Vector3((Math.random() - 0.5) * R.shake, (Math.random() - 0.5) * R.shake, 0)); camera.lookAt(camLook); }

/* ---------------- the loop ---------------- */
let last = performance.now();
function loop() { requestAnimationFrame(loop); const now = performance.now(); let dt = Math.min(0.05, (now - last) / 1000); last = now; if (S.hold) { render(); return; } if (S.fixed) dt = S.fixed; tick(dt); }
function tick(dt, quiet) {
  if (S.mode === 'run') stepRun(dt); else placeTrain(dt);
  if (S.mode === 'run' && R.mode2 === 'sunrise') V.sun = lerp(R.sunFrom, 1, smooth(0, 3, V.t - R.sunAt));
  if (S.mode === 'arrive' || S.mode === 'end') { V.sun = 1; lightShul(clamp((V.t - R.arriveAt) / 2.5, 0, 1)); }
  if (S.auto && S.mode === 'run') autoPlay(dt);
  camera3(dt); stepWorld(dt, TRAIN.engine.position); if (!S.fixed) quality(dt); if (!quiet) render();
  syncLevers();
  SHEDS.forEach((s, j) => s.lamps.forEach((l) => { if (j === R.j && R.state === 'wait' && !S.reduce) l.scale.setScalar(1 + 0.25 * Math.sin(V.t * 6)); else l.scale.setScalar(1); }));
}

/* ---------------- input: taps on the boards, keys, the kit buttons ---------------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
STAGE.addEventListener('pointerdown', (e) => { const P = pickable(); if (!P) return; ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  const list = P.kind === 'shed' ? SHEDS[R.j].boards : LANTERNS[R.w].map((l) => l.b); const hit = ray.intersectObjects(list, false)[0]; if (hit) pick(hit.object.userData.pick); });
document.addEventListener('keydown', (e) => { const P = pickable(); if (P && P.kind === 'shed') { const m = { 1: 0, 2: 1, 3: 2, ArrowLeft: -1, ArrowRight: -1 }; if (e.key in m && m[e.key] >= 0) pick(m[e.key]); }
  if (P && P.kind === 'word') { if (e.key === 'ArrowUp' || e.key === '1') pick(0); if (e.key === 'ArrowDown' || e.key === '2') pick(1); }
  if (e.key === 'Enter') { const b = UI.querySelector('[data-mx="again"],[data-mx="aboard"],[data-mx="go"]'); if (b) b.click(); } });
UI.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-mx]'); if (!b) return; const a = b.getAttribute('data-mx'); AU.init(); AU.resume();
  if (a === 'go') meet(); else if (a === 'aboard') { clearInterval(S.meetT); startRun(); } else if (a === 'again') tryAgain(); else if (a === 'lever') pick(+b.getAttribute('data-t'));
  else if (a === 'calm') { S.focus = !S.focus; setLevel(S.lid); title(); }
  else if (a === 'again-ride') { setLevel(S.lid); title(); }
  else if (a === 'snd') { S.sound = !S.sound; AU.mute(!S.sound); const t = UI.querySelector('#tools'); if (t) t.outerHTML = tools(); }
  else if (a === 'close') { save(); post({ t: 'close' }); } });

/* ---------------- test hooks (made-up boys only): self-play, fixed steps, jump to the trestle ---------------- */
function autoPlay(dt) { const P = pickable(); if (!P) return; S.autoT = (S.autoT || 0) + dt; if (S.autoT < 0.4) return; S.autoT = 0;
  const key = P.kind === 'shed' ? 'j' + R.j : 'w' + R.w, plan = P.kind === 'shed' ? R.plan[R.j] : R.wplan[R.w];
  if (S.auto.indexOf('W') >= 0 && !S.autoMissed) { S.autoMissed = key; const t = [0, 1, 2].filter((k) => k !== plan.right && plan.map[k] !== undefined)[0]; pick(t); return; }
  pick(plan.right); }
window.MX = { S, R, T, D, LE, V, get LAY() { return LAY; }, pick, tryAgain, startRun, meet, title,
  auto(on, how) { S.auto = on ? (how || 'R') : null; S.autoMissed = null; }, fixed(on, step) { S.fixed = on ? step || 1 / 30 : 0; },
  steps(n) { for (let i = 0; i < n; i++) tick(S.fixed || 1 / 30, i < n - 1); },
  hold(on) { S.hold = !!on; },
  toTrestle() { R.j = R.plan.length; R.plan.forEach((p, j) => { ROUTE.pick[j] = p.right; if (!R.added[j]) { R.added[j] = 1; makeCar(D.items[p.id].he); } }); R.mode2 = 'pre'; R.x = LAY.tr0 - 40; R.state = 'roll'; if (S.mode !== 'run') startRun(); },
};
