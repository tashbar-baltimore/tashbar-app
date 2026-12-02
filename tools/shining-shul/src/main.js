// THE SHINING SHUL (docs/games/shining-shul-design.md, "Counted"): how to daven, and how to act in shul. He turns bar mitzvah in 30 days and
// will be counted in the minyan; each morning Shimmy (an older bochur) walks him through one part of Shacharis. Each moment arrives in the room:
// he does the right thing at the right time (walk in calmly, hold the siddur with care, answer Amen when the bracha ends ...) and a lamp lights.
// A wrong choice pauses the room in soft gold, shows How to do it, and holds him until he does it right (recorded once).
// The memory engine is learn.js (copied unchanged from Midbar Dash). Runs in the app's sealed frame: postMessage only
// (hello, init, save, ev, pics, clips, say, ready, done, close). Every button and piece of information is the app's kit (kit.js, window.TLK).
// No line written or spoken to the boy is longer than 12 words (T below and the pack; tests/lib/shiningshul.js checks).
import { initRoom, stepRoom, render, quality, V, LAMPS, burst } from './room.js';
import { SX, AU } from './sfx.js';
import { artInit, gotPic, whenAll, pic } from '../../midbar-3d/src/art.js';

const D = window.MD_DATA, LE = window.MD_LEARN, K = window.TLK;

/* ---------------- every English line of the game's own (12 words or fewer each) ---------------- */
export const T = {
  title: 'Thirty days to your bar mitzvah. Then you count!', titleCalm: 'Calm mode is on. The shul waits for you.',
  story1: 'In thirty days you are bar mitzvah.', story2: 'Then you count for the minyan!', story3: 'Each morning, Shimmy shows you one part of davening.',
  storyGo: "Let's go", go: 'Start', calmOn: 'Calm mode', calmOff: 'Regular mode',
  shimmy: 'Shimmy', whisper: 'Shimmy whispers', here: 'You are here', minyan: 'Minyan', minyanYes: 'Minyan: here!', ten: 'We have a minyan!',
  tenth: 'The tenth man walks in!', gabbai: 'The gabbai counts: one word for each man', amen: 'Amen', amenAsk: 'Tap Amen when the bracha ends.', waiting: 'The shul is waiting for you. What do you do?',
  how: 'How to do it', tryAgain: 'Try again', pause: 'The shul pauses for you.', chazzan: 'The chazzan says:', practice: 'Practice with Shimmy',
  doneH: 'Morning 1: done!', ribbon: 'Ribbon: Birchos Hashachar', lamps: '{n} lamps lit', days: '{n} days to your bar mitzvah',
  soon: 'Morning 2 is coming soon!', again: 'Again', close: 'Close', sound: 'Sound', noSound: 'Sound off', calmNote: 'Calm mode: the shul waits for you.',
  of: '{a} of {b}', amenYes: 'Amen! Another lamp lights up.', clean: 'Every moment right the first time!',
};
const fill = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => (o[k] !== undefined ? o[k] : m));

/* ---------------- talking to the app ---------------- */
const parentOk = window.parent && window.parent !== window;
function post(m) { m.dash = 1; try { if (parentOk) window.parent.postMessage(m, '*'); else if (window.SS_FAKE) window.SS_FAKE(m); } catch (e) { /* nothing */ } }
const S = { p: null, test: false, sound: true, reduce: false, focus: false, inited: false, mode: 'boot', lid: 'W1.1', fixed: 0, hold: false, auto: null, sayId: 0 };
window.addEventListener('message', (e) => { const d = e.data; if (!d || d.dash !== 1) return; if (parentOk && e.source !== window.parent) return; onMsg(d); });
window.SS_IN = onMsg;   /* the preview's pretend app answers through here */
function onMsg(d) {
  if (d.t === 'init' && !S.inited) { S.inited = true; S.p = LE.load(d.p); S.test = !!d.test; S.sound = d.sound !== false; S.reduce = !!d.reduce; S.focus = !!d.focus; boot(); }
  else if (d.t === 'pic') gotPic(d.name, d.buf);
  else if (d.t === 'clip' && d.buf) AU.decode(d.name, d.buf);
}
post({ t: 'hello' });
setTimeout(() => { if (!S.inited) { S.inited = true; S.p = LE.fresh(); S.stand = true; boot(); } }, parentOk || window.SS_FAKE ? 2500 : 60);   /* opened on its own: play, save nothing */

function save() { if (S.stand) return; post({ t: 'save', p: LE.pack(S.p) }); }
function ev(id, ok, first) { const it = D.items[id]; post({ t: 'ev', skill: 'DAV.SHUL.' + id, item: it.he, ok, first }); }
function say(text) { if (S.sound && text && !/[֐-׿]/.test(text)) post({ t: 'say', id: ++S.sayId, text }); }

/* ---------------- screens (kit buttons and pills only) ---------------- */
const UI = document.getElementById('ui'), STAGE = document.getElementById('stage');
const E = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lv = () => D.level(S.lid);
function tools() { return '<div id="tools">' + K.tool(S.sound ? '🔊' : '🔇', S.sound ? T.noSound : T.sound, 'data-ss="snd"') + '</div>'; }
function screen(html, cls) { UI.innerHTML = '<div class="ss-scr ' + (cls || '') + '">' + html + '</div>' + tools(); }
function stars(n) { return '⭐'.repeat(n) + '☆'.repeat(3 - n); }
function daysLeft() { return Math.max(1, D.days - Math.min(D.days - 1, S.p.n | 0)); }

function boot() {
  artInit(post, D); AU.mute(!S.sound);
  post({ t: 'clips', names: lv().beats.filter((b) => b.clip).map((b) => b.clip) });   /* the rebbe's brachos, when his recording is here */
  const font = document.fonts && document.fonts.load ? document.fonts.load('700 60px SSHeb', 'אבג').catch(() => {}) : Promise.resolve();
  Promise.all([whenAll(Object.keys(D.art), 6000), Promise.race([font, new Promise((r) => setTimeout(r, 2500))])]).then(() => {
    try { initRoom(STAGE); } catch (e) { UI.innerHTML = '<div class="ss-scr"><div class="ss-card"><p class="ss-line">This computer cannot show the game.</p>' + K.main(T.close, 'data-ss="close"') + '</div></div>'; post({ t: 'fail', why: 'webgl' }); return; }
    S.ringImg = ringUrl();
    title(); document.body.classList.add('ready'); post({ t: 'ready' }); loop(); });
}
/* the golden ring (the first frame of the effects sheet) as a picture for the Amen button */
function ringUrl() { const im = pic('ss-fx'); if (!im) return ''; try { const c = document.createElement('canvas'), fw = im.naturalWidth / 4; c.width = 256; c.height = 256;
  const x = c.getContext('2d'); x.drawImage(im, 4, 4, fw - 8, im.naturalHeight - 8, 0, 0, 256, 256);
  const d = x.getImageData(0, 0, 256, 256), p = d.data; for (let i = 0; i < p.length; i += 4) { const m = Math.max(p[i], p[i + 1], p[i + 2]); p[i + 3] = m; if (m) { p[i] = p[i] * 255 / m; p[i + 1] = p[i + 1] * 255 / m; p[i + 2] = p[i + 2] * 255 / m; } }   /* the black becomes see-through */
  x.putImageData(d, 0, 0); return c.toDataURL('image/png'); } catch (e) { return ''; } }
function setRoom(o) { Object.assign(V, { sun: 0, light: 0, blaze: 0, chazzan: 0, gold: 0, zoom: 1, panX: 0, panY: 0 }); V.lit = LAMPS.map(() => 0); Object.assign(V, o || {}); }

function title() {
  S.mode = 'title'; setRoom({ zoom: 1.02 }); V.lit[0] = 1; V.lit[1] = 1;
  screen('<h1 class="ss-logo">The Shining Shul</h1><div class="ss-card"><p class="ss-line">' + E(S.focus ? T.titleCalm : T.title) + '</p>' +
    '<div class="ss-row">' + K.pill('subj', D.worlds[0].name + ' · ' + lv().title) + K.pill('rank', stars(LE.stars(S.p, S.lid))) + K.pill('prog', '📅 ' + fill(T.days, { n: daysLeft() })) + (S.focus ? K.pill('now', T.calmOn) : '') + '</div>' +
    '<div class="ss-row">' + K.main(T.go, 'data-ss="go"') + K.quiet(S.focus ? T.calmOff : T.calmOn, 'data-ss="calm"') + '</div></div>', 'ss-title');
}
function story() {
  S.mode = 'story';
  screen('<div class="ss-card"><small class="ss-small">' + E(T.shimmy) + '</small><p class="ss-line ss-big">' + E(T.story1) + '</p><p class="ss-line ss-big">' + E(T.story2) + '</p><p class="ss-line">' + E(T.story3) + '</p>' +
    '<p class="ss-line">' + E(D.heart.bh) + '</p>' + K.main(T.storyGo, 'data-ss="begin"') + '</div>', 'ss-veil');
  say(T.story1 + ' ' + T.story2);
}

/* ---------------- a morning: the beats, one at a time ---------------- */
const P = { i: -1, ph: '', t: 0, dur: 0, shut: {}, tried: {}, wrongs: 0, men: 3, order: null, words: null, w: 0, whisper: '', tip: '' };
const LAMP_FOR = { door: 0, siddur: 1, fall: 2, b2: 3, b4: 4, b6: 5 };
function startMorning() {
  S.mode = 'play'; setRoom(); Object.assign(P, { i: -1, ph: '', t: 0, shut: {}, tried: {}, wrongs: 0, men: 3, whisper: '' });
  lv().items.forEach((id) => LE.meet(S.p, id, Date.now()));
  SX.door(); next();
}
function beat() { return lv().beats[P.i]; }
const pace = (s) => (S.fixed ? s * 0.25 : S.focus ? s * 1.4 : s);
function next() {
  P.i++; P.shut = {}; P.t = 0; const b = beat(); if (!b) return finish();
  if (b.kind === 'whisper') { P.ph = 'whisper'; P.dur = pace(2.8); P.whisper = b.say; place(b.place); say(b.say); if (b.light) V.light = b.light; draw(); return; }
  if (b.kind === 'choice') { const opts = [{ k: 'r', o: b.right }].concat(b.wrong.slice(0, S.focus ? 1 : 2).map((o, j) => ({ k: 'w' + j, o })));
    P.order = shuffle(opts); P.ph = 'ask'; P.dur = S.focus ? 0 : 10; say(b.ask); draw(); return; }
  if (b.kind === 'practice' || b.kind === 'amen') { P.words = b.he.split(' '); P.w = 0; P.ph = 'reveal'; P.dur = 0; P.nOpen = D.open.split(' ').length;
    P.per = 0; if (b.kind === 'amen') { V.chazzan = 1; playClip(b); } P.tip = b.kind === 'practice' ? b.ask : T.amenAsk; draw(); return; }
  if (b.kind === 'count') { P.ph = 'count'; P.men = b.from; P.whisper = ''; place('minyan'); draw(); return; }
  if (b.kind === 'big') { P.ph = 'big'; P.whisper = b.say; place('minyan'); V.blaze = 1; V.sun = 0.85; V.lit = V.lit.map(() => 1); SX.blaze(); banner(b.say); say(b.say); draw(); return; }
}
/* where Shimmy is pointing: the camera moves gently to that part of the room (cuts, with Reduce motion) */
const PLACES = { door: [1.0, 0, 0], shelf: [1.25, -3.2, -0.6], seat: [1.12, 2.6, -0.6], bench: [1.35, -2.8, -1.5], minyan: [1.0, 0, 0], friend: [1.2, 2.2, -1.0] };
function place(k) { const p = PLACES[k] || PLACES.minyan; S.cam = p; if (S.reduce) Object.assign(V, { zoom: p[0], panX: p[1], panY: p[2] }); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* ---------------- drawing the play screen ---------------- */
function strip() {
  const cur = lv().part, i = D.parts.findIndex((p) => p.id === cur);
  return '<div id="strip" aria-label="' + E(T.here) + '"><span class="ss-here">' + E(T.here) + '</span>' + D.parts.map((p, k) => K.pill(k === i ? 'now' : 'lock', p.name).replace('tlk-pill', 'tlk-pill' + (k === i ? ' ss-cur' : ' ss-later'))).join('') +
    '<span class="ss-of">' + E(fill(T.of, { a: i + 1, b: D.parts.length })) + '</span></div>';
}
function draw() {
  const b = beat() || {}; let mid = '';
  if (P.ph === 'ask' || (P.ph === 'hold' && b.kind === 'choice')) {
    mid = '<div id="ask" class="ss-card"><div class="ss-askrow"><p class="ss-line">' + E(b.ask) + '</p>' + (P.dur ? '<span id="clock" class="ss-clock"></span>' : '') + '</div><div class="ss-acts">' +
      P.order.map((x, k) => K.quiet(x.o[0] + '  ' + x.o[1], 'data-ss="pick" data-k="' + k + '"' + (P.shut[k] ? ' disabled aria-disabled="true"' : ''), 'ss-act' + (P.shut[k] ? ' ss-shut' : ''))).join('') + '</div></div>';
  }
  if (b.kind === 'amen' || b.kind === 'practice') {
    mid = '<div id="bracha" class="ss-card ss-bracha"><small class="ss-small">' + E(b.kind === 'practice' ? T.practice : T.chazzan) + '</small><p class="he ss-he" dir="rtl">' +
      P.words.map((w, k) => '<span class="ss-w' + (k < P.w ? ' on' : '') + (k >= P.nOpen ? ' end' : '') + '">' + E(w) + '</span>').join(' ') + '</p></div>' + (P.ph === 'hold' ? '' :
      '<div id="amenwrap"><div id="ring" class="ss-ring"' + (S.ringImg ? ' style="background-image:url(' + S.ringImg + ')"' : '') + '></div>' + K.main('אָמֵן · ' + T.amen, 'data-ss="amen"', 'ss-amen' + (P.glow ? ' ss-glow' : '')) + '</div>');
  }
  const card = P.ph === 'hold' ? '<div id="howto" class="ss-card"><small class="ss-small">' + E(T.how) + '</small><p class="ss-line ss-big">' + E(P.how) + '</p>' + (P.heart ? '<p class="ss-line">' + E(P.heart) + '</p>' : '') + K.main(T.tryAgain, 'data-ss="again"') + '</div>' : '';
  UI.innerHTML = '<div id="hud">' + strip() + '<div id="men">' + K.pill(P.men >= 10 ? 'rank' : 'prog', '🧑‍🤝‍🧑 ' + (P.men >= 10 ? T.minyanYes : T.minyan)) + (S.focus ? K.pill('now', T.calmOn) : '') + '</div></div>' +
    (P.whisper && b.kind !== 'amen' && b.kind !== 'practice' ? '<div id="whisper" class="ss-card ss-whisper"><small class="ss-small">' + E(T.whisper) + '</small><p class="ss-line">' + E(P.whisper) + '</p></div>' : '') +
    (b.kind === 'count' ? '<div id="countcard" class="ss-card"><small class="ss-small">' + E(T.gabbai) + '</small><p class="he ss-count" dir="rtl">' + D.count.split(' ').map((w, k) => '<span class="ss-w' + (k < P.men ? ' on' : '') + '">' + E(w) + '</span>').join(' ') + '</p></div>' : '') +
    mid + (P.tip && (b.kind === 'amen' || b.kind === 'practice') && P.ph !== 'hold' ? '<div id="tip">' + E(P.tip) + '</div>' : '') + card + tools();
  S.drawn = 1;
}
function banner(t) { const el = document.createElement('div'); el.className = 'ss-banner'; el.textContent = t; UI.appendChild(el); setTimeout(() => el.remove(), S.fixed ? 100 : 2600); }

/* ---------------- answering ---------------- */
function record(item, ok) { const id = 'W1.' + item; if (P.tried[item]) return; P.tried[item] = 1; if (ok) LE.right(S.p, id, Date.now()); else { LE.wrong(S.p, id, Date.now()); P.wrongs++; } ev(id, ok, ok); }
function lightFor(item) { const n = LAMP_FOR[item]; if (n !== undefined) { V.lit[n] = 1; burst(n); SX.light(n); } else { burst(2); SX.light(1); } }
function pick(k) {
  const b = beat(); if (!b || b.kind !== 'choice' || P.ph !== 'ask' || P.shut[k] || !P.order[k]) return; AU.init(); AU.resume(); SX.tap();
  const ok = P.order[k].k === 'r'; record(b.item, ok);
  if (ok) { P.ph = 'yes'; P.t = 0; P.dur = pace(2.2); P.whisper = b.yes; lightFor(b.item); if (P.men < 7) P.men++; say(b.yes); draw(); }
  else { P.shut[k] = 1; hold(b.how, ''); }
}
function hold(how, heart) { P.ph = 'hold'; P.how = how; P.heart = heart; V.gold = 1; SX.hush(); say(how); draw(); }
function amen() {
  const b = beat(); if (!b || (b.kind !== 'amen' && b.kind !== 'practice')) return; AU.init(); AU.resume();
  if (P.ph === 'reveal') { if (b.kind === 'amen') record(b.item, false); hold(D.amen.early, D.heart.amen); return; }
  if (P.ph !== 'ring') return;
  if (b.kind === 'amen') record(b.item, true);
  P.ph = 'yes'; P.t = 0; P.dur = pace(1.8); P.glow = false; P.tip = b.kind === 'practice' ? b.yes : T.amenYes; lightFor(b.kind === 'amen' ? b.item : 'p'); say(P.tip); draw();
}
/* the rebbe's bracha, when his recording is here: the words light across the whole clip, so the Amen ring opens only when he has finished */
function playClip(b) { const buf = AU.BUF && AU.BUF[b.clip]; if (buf && AU.clip(b.clip)) P.per = buf.duration / P.words.length; }
function tryAgain() {
  const b = beat(); V.gold = 0; P.t = 0;
  if (b.kind === 'choice') { P.ph = 'ask'; draw(); return; }
  P.w = 0; P.ph = 'reveal'; P.glow = false; P.per = 0; if (b.kind === 'amen') playClip(b); draw();   /* the bracha again, from the start */
}

/* ---------------- each frame ---------------- */
function stepPlay(dt) {
  const b = beat(); if (!b) return; P.t += dt;
  if (P.ph === 'whisper' || P.ph === 'yes') { if (P.t >= P.dur) next(); return; }
  if (P.ph === 'ask' && P.dur) { const left = 1 - P.t / P.dur, c = document.getElementById('clock'); if (c) c.style.setProperty('--p', Math.max(0, left));
    if (P.t >= P.dur) { P.t = 0; P.whisper = T.waiting; say(T.waiting); draw(); } return; }   /* doing nothing never passes: Shimmy asks again */
  if (P.ph === 'reveal') { const per = P.per || (P.w < P.nOpen ? 0.34 : 0.5); if (P.t >= (P.per ? per : pace(per))) { P.t = 0; P.w++; SX.word();
      const el = UI.querySelectorAll('.ss-w')[P.w - 1]; if (el) el.classList.add('on');
      if (P.w >= P.words.length) { P.ph = 'ring'; P.t = 0; P.dur = b.kind === 'practice' || S.focus ? 0 : 3.2; P.glow = b.kind === 'practice'; const a = UI.querySelector('.ss-amen'); if (a && P.glow) a.classList.add('ss-glow'); } } return; }
  if (P.ph === 'ring') { const r = document.getElementById('ring');
    if (P.dur) { const f = Math.min(1, P.t / P.dur); if (r) { r.style.opacity = 1; r.style.transform = 'translate(-50%,-50%) scale(' + (2.2 - 1.2 * f) + ')'; }
      if (P.t >= P.dur) { record(b.item, false); hold(D.amen.none, D.heart.amen); } }
    else if (r) { r.style.opacity = 0.85; r.style.transform = 'translate(-50%,-50%) scale(' + (1.05 + (S.reduce ? 0 : 0.06 * Math.sin(P.t * 4))) + ')'; }
    return; }
  if (P.ph === 'count') { const step = pace(1.0); if (P.t >= step) { P.t = 0;
      if (P.men < 9) { P.men++; SX.door(); SX.count(P.men); if (P.men === 9) { P.whisper = b.say; say(b.say); } draw(); }
      else if (!P.tenth) { P.tenth = 1; SX.door(); banner(T.tenth); }
      else { P.tenth = 0; P.men = 10; SX.ten(); banner(T.ten); V.chazzan = 1; V.lit[2] = 1; next(); } } return; }
  if (P.ph === 'big') { if (P.t >= pace(4.5)) finish(); }
}
function finish() {
  if (S.mode !== 'play') return; S.mode = 'end'; const lid = S.lid; let x = S.p.lv[lid] | 0; if (!P.wrongs) x |= 2; S.p.lv[lid] = x; S.p.n = (S.p.n | 0) + 1;
  if (LE.stars(S.p, lid) >= 2) S.p.lv[lid] |= 32; S.p.cur = lid; save(); post({ t: 'done', level: lid, stars: LE.stars(S.p, lid) }); endScreen();
}
function endScreen() {
  const st = LE.stars(S.p, S.lid), n = V.lit.filter(Boolean).length;
  screen('<div class="ss-card"><h2 class="ss-h">' + E(T.doneH) + '</h2><div class="ss-stars">' + [0, 1, 2].map((i) => '<i class="' + (i < st ? '' : 'off') + '">⭐</i>').join('') + '</div>' +
    '<div class="ss-row">' + K.pill('rank', '🎗️ ' + T.ribbon) + K.pill('prog', '💡 ' + fill(T.lamps, { n })) + K.pill('now', '📅 ' + fill(T.days, { n: daysLeft() })) + '</div>' +
    '<p class="ss-line">' + E(P.wrongs ? D.heart.amen : T.clean) + '</p><p class="ss-line">' + E(S.focus ? T.calmNote : T.soon) + '</p>' +
    '<div class="ss-row">' + K.main(T.again, 'data-ss="again-day"') + K.quiet(T.close, 'data-ss="close"') + '</div></div>', 'ss-end');
}

/* ---------------- the loop ---------------- */
let last = performance.now();
function loop() { requestAnimationFrame(loop); const now = performance.now(); let dt = Math.min(0.05, (now - last) / 1000); last = now; if (S.hold) { render(); return; } if (S.fixed) dt = S.fixed; tick(dt); }
function tick(dt, quiet) {
  if (S.mode === 'play') { stepPlay(dt); if (S.auto) autoPlay(dt); }
  if (S.cam && !S.reduce) { const kk = 1 - Math.exp(-dt * 1.6); V.zoom += (S.cam[0] - V.zoom) * kk; V.panX += (S.cam[1] - V.panX) * kk; V.panY += (S.cam[2] - V.panY) * kk; }
  stepRoom(dt, S.reduce); if (!S.fixed) quality(dt); if (!quiet) render();
}

/* ---------------- input: kit buttons, keys ---------------- */
document.addEventListener('keydown', (e) => {
  if (S.mode === 'play') { const b = beat(); if (b && b.kind === 'choice' && /^[123]$/.test(e.key)) pick(+e.key - 1); if (b && (b.kind === 'amen' || b.kind === 'practice') && (e.key === ' ' || e.key === 'a') && P.ph !== 'hold') { e.preventDefault(); amen(); } }
  if (e.key === 'Enter') { const x = UI.querySelector('[data-ss="again"],[data-ss="begin"],[data-ss="go"]'); if (x) x.click(); } });
UI.addEventListener('click', (e) => { const x = e.target.closest && e.target.closest('[data-ss]'); if (!x || x.disabled) return; const a = x.getAttribute('data-ss'); AU.init(); AU.resume();
  if (a === 'go') story(); else if (a === 'begin') startMorning(); else if (a === 'pick') pick(+x.getAttribute('data-k')); else if (a === 'amen') amen(); else if (a === 'again') tryAgain();
  else if (a === 'calm') { S.focus = !S.focus; title(); } else if (a === 'again-day') title();
  else if (a === 'snd') { S.sound = !S.sound; AU.mute(!S.sound); const t = UI.querySelector('#tools'); if (t) t.outerHTML = tools(); }
  else if (a === 'close') { save(); post({ t: 'close' }); } });

/* ---------------- test hooks (made-up boys only): self-play, fixed steps ---------------- */
function autoPlay(dt) { S.autoT = (S.autoT || 0) + dt; if (S.autoT < 0.3) return; S.autoT = 0; const b = beat(); if (!b) return;
  if (P.ph === 'hold') return tryAgain();
  if (b.kind === 'choice' && P.ph === 'ask') { const wrong = S.auto === 'W' && !P.tried[b.item]; pick(P.order.findIndex((x, k) => (wrong ? x.k !== 'r' : x.k === 'r') && !P.shut[k])); }
  if ((b.kind === 'amen' || b.kind === 'practice') && P.ph === 'ring') amen(); }
window.SS = { S, P, T, D, LE, V, pick, amen, tryAgain, title, story, startMorning, beat,
  auto(on, how) { S.auto = on ? (how || 'R') : null; }, fixed(on, step) { S.fixed = on ? step || 1 / 30 : 0; },
  steps(n) { for (let i = 0; i < n; i++) tick(S.fixed || 1 / 30, i < n - 1); }, hold(on) { S.hold = !!on; } };
