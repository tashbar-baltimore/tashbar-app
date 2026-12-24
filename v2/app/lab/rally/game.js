/* v2/app/lab/rally/game.js: MIDBAR RALLY, adventure #3 of Meir's 20 (GAMES-2-REBUILD.md, Dec 24 00:51 ET: "Ground racing: dunes, cliffs,
   shortcuts, math facts, rival racers, vehicle customization"). Private vertical slice, session_01T5wrcnEi6xHWFwsXspDD8g, 2026-12-24.
   A camel rally across the Midbar against the Zoomers: one 5-minute mission in 3 stages that play differently.
     1. THE DUNE SEA: three sandstone gates across the track, an answer on each; the gate he rides through is his answer. Dune crests
        and red boulders to jump (Space) or steer round.
     2. THE SANDSTORM: the storm wall rolls up behind him. Two gates only, closer together (quick facts). A right answer is a burst of
        speed that pulls him away; a wrong one lets the storm close in (it never catches him, it only darkens the air).
     3. THE CANYON RUN: the red walls close in, bends with the old stone road on the inside (faster), and the missing-number gates
        ("7 + ? = 10"). The last gate, then the photo finish at the Great Gate.
   HIS CONTROLS: hold Left/Right to steer anywhere; Up to gallop faster, Down to rein in (more time to think); Space jumps; T, Enter or
   numpad + fires a SPRINT he banked (every first-try right answer banks one; he chooses when to fire); 1 2 3 (or the tiles at the
   bottom) steer him to that gate; P or Esc takes a break (everything stops). Touch: hold the left or right half; the pads.
   THE RULE OF RIGHT AND WRONG is only SKYBANK.judge (games/sky-bridges/bank.js); the words and steps are SKYHELP's (help.js), the
   lessons' own. The page never holds the key before he answers: an item's `right` is set only after the judge has ruled.
   NO IDLE CREDIT: a gate he never steered or tapped for answers nothing, pays nothing and comes back later.
   YEAR-LONG LEVELS (?lv=): A new rider (adding facts, doubles, make 10), B growing (take away within 20, all adding, missing piece),
   C fluent (times 7-8-9, all times tables, dividing). Same course, different skill; each stage its own question form.
   EARNED GEAR (saved on this computer): stars from first-try right gates; 3 stars: a WATER SKIN (a third sprint slot); 6: BLANKETS
   (choose your camel's colours); 10: a RACING SADDLE (quicker off the mark). The money jar is the stage's (STAGE: the server sets every amount).
   Sounds (library recordings only; v2/build.js copies what is named here): /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3
   /sounds/game-sfx-sparkle.mp3 /sounds/game-sfx-stone-1.mp3 /sounds/game-sfx-stone-2.mp3 /sounds/game-sfx-crystal.mp3 /sounds/sfx-whoosh-2.mp3
   /sounds/game-jingle-start.mp3 /sounds/game-jingle-chapter.mp3 /sounds/sfx-fanfare-2.mp3 /sounds/game-sfx-wind.mp3 /sounds/game-sfx-gate.mp3 */
import RL, { SPANS } from '../../stage/race-loop.js';
import GFX from '../../stage/gfx-kit.js';
import { rallyLook } from './look.js';

const Q = new URLSearchParams(location.search), B = window.SKYBANK, H = window.SKYHELP, S = window.STAGE, K = window.GKIT;
const $ = (id) => document.getElementById(id), ui = $('ui');
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const KEY = 'midbar-rally-lab';
let SAVE = {}; try { SAVE = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(SAVE)); } catch (e) {} };
SAVE.stars = SAVE.stars || 0; SAVE.blanket = SAVE.blanket || 0;

/* the three year-long levels: each stage's own bank level (SKYBANK ids) and question form */
const LEVELS = {
  A: { name: 'New rider', who: 'Adding facts', st: ['A1', 'A2', 'A3'] },
  B: { name: 'Growing rider', who: 'Taking away and missing numbers', st: ['S2', 'A6', 'A7'] },
  C: { name: 'Fluent rider', who: 'Times and dividing', st: ['M8', 'MX', 'D2'] } };
const STAGES = [
  { n: 'The Dune Sea', theme: 'dunes', gates: 6, k: 3, gap: 150, say: 'Ride through the gate with the right answer!' },
  { n: 'The Sandstorm', theme: 'storm', gates: 6, k: 2, gap: 115, say: 'The storm is coming! Right answers pull you away!' },
  { n: 'The Canyon Run', theme: 'canyon', gates: 5, k: 3, gap: 150, say: 'Find the missing number. Take the stone road on the bends!' } ];
const THEMES = {
  dunes: { pano: '/pics/game-race-pano-canyon.webp', fog: 0xf0d9b0, sky: 0x8fb8e0 },
  storm: { pano: '/pics/game-race-pano-canyon.webp', fog: 0xc99c62, sky: 0xb08a5a },
  canyon: { pano: '/pics/game-race-pano-canyon.webp', fog: 0xe6b98c, sky: 0x86acd6 } };
const BLANKETS = [{ n: 'Royal', t: 0 }, { n: 'Emerald', t: 130 }, { n: 'Sunset', t: 300 }, { n: 'Violet', t: 60 }];
const GEAR = [{ id: 'skin', at: 3, n: 'Water skin', d: 'A third sprint slot', cell: 3 }, { id: 'blanket', at: 6, n: 'Blankets', d: 'Choose your camel\'s colours', cell: 4 }, { id: 'saddle', at: 10, n: 'Racing saddle', d: 'Quicker off the mark', cell: 5 }];
const has = (id) => SAVE.stars >= GEAR.find((g) => g.id === id).at;

let R = null, LOOK = null, G = null, P0 = null;
const LV = LEVELS[(Q.get('lv') || 'A').toUpperCase()] || LEVELS.A;

/* the course: three stretches, one per stage; gates spaced through each; boulders between gates in the dunes and the canyon */
function build() {
  const segs = [], gates = [], rocks = [], stageAt = []; let at = 0, gi = 0, seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  segs.push({ len: 110, theme: 'dunes' }); at = 110;
  STAGES.forEach((st, si) => {
    stageAt.push(at); const first = gi;
    for (let k = 0; k < st.gates; k++) {
      /* curve: heading change per metre; hill: rise per metre (the race loop's units). Dunes roll up and over; the canyon winds and drops */
      const L = st.gap, bend = st.theme === 'canyon' ? (k % 2 ? 1 : -1) * (0.008 + rnd() * 0.004) : st.theme === 'dunes' ? (rnd() - 0.5) * 0.008 : (rnd() - 0.5) * 0.005;
      if (st.theme === 'dunes') { segs.push({ len: L * 0.3, curve: bend || undefined, hill: 0.085, theme: st.theme }); segs.push({ len: L * 0.3, curve: bend || undefined, hill: -0.085, theme: st.theme }); segs.push({ len: L * 0.4, theme: st.theme }); }
      else { segs.push({ len: L * 0.55, curve: bend || undefined, hill: st.theme === 'canyon' ? -0.03 : 0.01, theme: st.theme, ice: st.theme === 'canyon' ? 1 : 0 }); segs.push({ len: L * 0.45, theme: st.theme }); }
      if (st.theme !== 'storm' && k > 0) rocks.push([at + L * 0.35, [-3.7, 0, 3.7][Math.floor(rnd() * 3)]]);
      at += L; gates.push(at - 18); gi++; }
    st.first = first; });
  segs.push({ len: 170, theme: 'canyon' });
  return { segs, gates, rocks, stageAt };
}
const stageOf = (i) => STAGES.findIndex((st) => i >= st.first && i < st.first + st.gates);

/* the item for gate i: a fresh fact from this stage's bank level, or one that came back */
function ask(i) {
  const si = stageOf(i), st = STAGES[si], lv = LV.st[si], n = B.level(lv).count;
  let back = G.back.findIndex((b) => b.at <= i && b.lv === lv), ii;
  if (back >= 0) { ii = G.back[back].i; G.back.splice(back, 1); } else { do { ii = Math.floor(Math.random() * n); } while (G.used[lv + ':' + ii] && Object.keys(G.used).length < n); }
  G.used[lv + ':' + ii] = 1;
  const it = B.item(lv, ii), ch = B.choices(lv, ii, st.k) || [];
  G.acted = false; G.cur[i] = { lv, i: ii, it, ch, re: back >= 0 };
  return { card: '', items: ch.map((v) => ({ v })) };
}
function cardHTML(c, state, chosen) {
  if (!state) return '<b>' + esc(H.fact(c.it, '\u2753')).replace('\u2753', '<i class="q">?</i>') + '</b>';
  const r = B.judge(c.lv, c.i, '').right, full = esc(H.fact(c.it, r));
  if (state === 'ok') return '<b>' + full + '</b><small>' + esc(pick(['Sprint banked!', 'Right! Sprint banked!', 'Yes! Sprint!'])) + '</small>';
  const step = ((H.steps(c.it) || [])[0] || '').replace(/ ([=+\u2212\u00d7\u00f7?]) /g, '\u00a0$1\u00a0');   /* an equation never breaks inside itself */
  return '<b>' + full + '</b><small>' + esc(chosen != null ? 'You rode through ' + chosen + '.' : '') + '</small><small class="way">' + esc(step) + '</small>';
}
function onCard(q, i) {
  const c = G.cur[i], show = () => { S.item(); const card = $('card'); card.dataset.gate = String(i); card.className = ''; card.innerHTML = cardHTML(c); tiles(c); S.speak(H.show(c.it).say || ''); };
  const wait = G.feedUntil - performance.now(); if (wait > 0) setTimeout(show, wait); else show();
}
function tiles(c) { const ls = $('lanes'); ls.className = ''; [].forEach.call(ls.children, (el, k) => { const v = c.ch[k]; el.style.display = v == null ? 'none' : ''; el.textContent = v == null ? '' : v; el.className = 'l' + k + (c.ch.length === 2 ? ' two' : ''); el.setAttribute('aria-label', 'Ride through ' + v); }); }
/* the spans: three gates, or two wider ones in the storm */
const spans = (i) => (STAGES[stageOf(i)].k === 2 ? [-2.6, 2.6] : SPANS);

function pickGate(i, item, k, el) {
  const c = G.cur[i]; G.target = null; R.ctx.held.l = R.ctx.held.r = 0;
  if (!G.acted) { G.idle++; G.idleRun = (G.idleRun || 0) + 1; G.back.push({ lv: c.lv, i: c.i, at: i + 2 }); banner('<b>Steer or tap to choose.</b> That one comes back.'); hideCard(i, 1500); return {}; }
  const j = B.judge(c.lv, c.i, item.v), ok = j.ok;
  R.G.list[i].q.items.forEach((x) => { x.right = String(x.v) === j.right; });   /* now that the judge has ruled, the right gate may light */
  G.log.push({ gate: i, lv: c.lv, item: c.i, chose: item.v, ok, re: c.re });
  const card = $('card'), si = stageOf(i);
  if (ok) {
    G.right++; if (!c.re) G.first++; G.run = c.re ? 0 : G.run + 1;
    S.right(el, { what: 'the gate' }); card.className = 'ok'; card.innerHTML = cardHTML(c, 'ok');
    K.sound('game-sfx-sparkle', 0.5); LOOK.cheer = 1.2;
    if (si === 1) { G.storm = Math.min(90, G.storm + 22); banner('<b>You pull away from the storm!</b>'); }
  } else {
    G.miss++; G.run = 0; G.back.push({ lv: c.lv, i: c.i, at: i + 3 }); S.wrong(el);
    card.className = 'why'; card.innerHTML = cardHTML(c, 'why', item.v); K.sound('game-sfx-stone-2', 0.45);
    S.speak(H.fact(c.it, j.right) + '.');
    if (si === 1) G.storm = Math.max(14, G.storm - 14);
  }
  { const ls = $('lanes').children, rk = c.ch.findIndex((v) => String(v) === j.right); if (rk >= 0) ls[rk].className += ' right'; if (!ok) ls[k].className += ' miss'; }
  hideCard(i, ok ? 1300 : 3200);
  $('gates').textContent = (i + 1) + ' of ' + G.N; S.filled = Math.min(G.N, G.first); S.redraw && S.redraw();
  if (i === G.N - 2) setTimeout(() => banner('<b>Last gate ahead!</b> Then the Great Gate!'), 1500);
  return { ok, bank: ok && !c.re };
}
function hideCard(i, ms) { G.feedUntil = performance.now() + ms; setTimeout(() => { const card = $('card'); if (card.dataset.gate === String(i)) { card.className = 'hide'; $('lanes').className = 'hide'; } }, ms); }
function onResult(i, r) { sprintUI(); if (r.bank) { banner('<b>Sprint banked!</b> ' + (innerWidth < 700 ? 'Tap Sprint' : 'Press T') + ' when the way is clear.'); K.sound('game-sfx-crystal', 0.5); } }

/* stages: the banner and the music as he enters each one */
function onTheme(th) {
  const si = STAGES.findIndex((s) => s.theme === th); if (si < 0 || G.stage === si || !G.started) return; G.stage = si;
  const st = STAGES[si]; banner('<b>Stage ' + (si + 1) + ' of 3: ' + st.n + '</b> ' + esc(st.say), 3600); K.sound('game-jingle-chapter', 0.45);
  document.body.dataset.stage = th; $('stage').textContent = 'Stage ' + (si + 1) + ': ' + st.n;
  if (si === 1) { G.storm = 60; K.music.play('game-music-boss'); K.sound('game-sfx-wind', 0.6); }
  if (si === 2) { G.storm = null; K.music.play('game-music-play'); K.sound('game-sfx-gate', 0.5); }
}
/* the storm: it keeps a steady pace behind him; braking lets it close in, a right answer or a sprint pulls him away; it never passes him */
function idleTick() { if (G && G.started && !G.done && R && !R.paused && idleNow() && performance.now() - G.lastIn > 6000 && !G.idleSaid) { G.idleSaid = true; banner('<b>Your camel is waiting for you.</b> Steer or tap to ride!', 3000); } if (G && !idleNow()) G.idleSaid = false; }
function stormTick(dt) {
  if (G.storm == null || !R || R.paused || R.P.done) return;
  const gal = R.ctx.held.up ? 0.6 : R.ctx.held.dn ? 1.4 : 1; G.storm = Math.max(10, Math.min(95, G.storm - 2.4 * gal * dt));   /* it rolls in steadily; galloping slows it, reining in lets it come */
  const thick = 1 - Math.min(1, (G.storm - 10) / 50); R.ctx.scene.fog.far = 520 - thick * 330; R.ctx.scene.fog.near = 60 - thick * 40;
  $('storm').style.opacity = String(0.15 + thick * 0.55); $('stormbar').style.width = Math.round(100 - Math.min(100, G.storm)) + '%';
}

function onPlace(now, was, who) { const t = performance.now(); if (!who.length || t - (G.quipT || 0) < 5000) return; G.quipT = t;
  say(now < was ? pick(['Passed ' + who[0] + '!', 'See you at the camp, ' + who[0] + '!', who[0] + ' is eating your dust!']) : pick([who[0] + ' got by. Catch him!', who[0] + ' is ahead. A sprint would help!'])); }
function say(t) { const el = $('toast'); el.textContent = t; el.className = 'on'; clearTimeout(say.t); say.t = setTimeout(() => { el.className = ''; }, 2400); }
function banner(h, ms) { const el = $('banner'); el.innerHTML = h; el.className = 'on'; clearTimeout(banner.t); banner.t = setTimeout(() => { el.className = ''; }, ms || 2600); }

/* sprint pads and slots */
function sprintUI() { const n = R ? R.P.bank || 0 : 0, cap = has('skin') ? 3 : 2; const cells = $('tb').querySelectorAll('i'); cells.forEach((c, k) => { c.className = (k < n ? 'on' : '') + (k >= cap ? ' gone' : ''); }); $('sprint').classList.toggle('off', !n); }
function fireSprint() { if (!R || !R.fireTurbo()) { if (R && R.P.bank && R.P.turboHeld) banner('<b>Wait for the open sand.</b> The sprint fires after the gate.'); return; } K.sound('sfx-whoosh-2', 0.6); sprintUI(); say('Sprint!'); if (G.storm != null) G.storm = Math.min(95, G.storm + 10); }
function onTurbo() { LOOK.cheer = 0.8; }

/* tap or 1-2-3: steer to that gate's lane (he can take over with the arrows any time) */
function aim(k) { touched(); const g = R && R.G.cur; if (!g || g.done || !g.q || k >= g.q.items.length) return; G.target = g.sp[k]; G.acted = true; [].forEach.call($('lanes').children, (el, j) => el.classList.toggle('aim', j === k)); }
function steerTick() {
  if (!R) return; const h = R.ctx.held;
  if (G.target != null) { const d = G.target - R.P.off; h.r = d > 0.35 ? 1 : 0; h.l = d < -0.35 ? 1 : 0; }
  if (R.G.cur && !R.G.cur.done && (Math.abs(R.steerU()) > 0.1)) G.acted = true;
}

function breakToggle(force) {
  if (!R || R.P.done) return; const on = force != null ? force : !R.paused; R.pause(on); $('paused').className = on ? 'on' : ''; G.target = null;
  if (on) { K.hush && K.hush(); K.music.stop(); setTimeout(() => $('goon').focus({ preventScroll: true }), 30); } else K.music.play(G.stage === 1 ? 'game-music-boss' : 'game-music-play');
}

function finish(r) {
  G.done = true; K.music.stop(); $('pads').style.display = 'none'; $('card').className = 'hide'; $('lanes').className = 'hide';
  const firsts = G.first, stars = firsts >= G.N - 1 ? 3 : firsts >= Math.ceil(G.N * 0.6) ? 2 : firsts >= Math.ceil(G.N * 0.3) ? 1 : 0;
  const before = SAVE.stars; SAVE.stars += stars; SAVE.races = (SAVE.races || 0) + 1; if (r.place === 1) SAVE.wins = (SAVE.wins || 0) + 1; save();
  const got = GEAR.filter((g) => before < g.at && SAVE.stars >= g.at);
  K.sound(r.place === 1 ? 'sfx-fanfare-2' : 'game-jingle-chapter', 0.6);
  if (R.ctx.F.fireworks) R.ctx.F.fireworks(R.ctx.pt(R.P.s + 20, 0, 3), r.place === 1 ? 5 : 2);
  const place = ['1st', '2nd', '3rd', '4th'][r.place - 1] || r.place + 'th';
  const lines = ['<p class="big">' + (r.place === 1 ? 'You won the Midbar Rally!' : 'You finished ' + place + '!') + '</p>',
    '<p>' + firsts + ' of ' + G.N + ' gates right the first time. ' + (G.miss ? 'You fixed ' + G.log.filter((x) => x.re && x.ok).length + ' that came back.' : 'Not one miss!') + '</p>',
    got.length ? '<p class="gear">New gear: <b>' + got.map((g) => esc(g.n)).join(', ') + '</b>! ' + esc(got[0].d) + '.</p>' : '<p>' + (GEAR.find((g) => SAVE.stars < g.at) ? 'Next gear at ' + GEAR.find((g) => SAVE.stars < g.at).at + ' stars (you have ' + SAVE.stars + ').' : 'You have all the gear!') + '</p>'];
  const box = document.createElement('div'); box.className = 'mr-cover'; box.innerHTML = '<div class="mr-panel">' + S.finish(stars) + lines.join('') +
    '<div class="btns"><button class="st-go" id="again" type="button">Race again</button><button class="plain" id="garage2" type="button">My camel</button></div></div>';
  ui.appendChild(box); $('again').onclick = () => location.reload(); $('garage2').onclick = () => { box.remove(); garage(true); };
  window.__rally.result = { place: r.place, stars, firsts, miss: G.miss, idle: G.idle };
}

/* the start: the title card, the garage (earned gear) */
function title() {
  ui.innerHTML = '<div class="mr-cover title"><div class="mr-panel"><h1>Midbar Rally</h1><p class="sub">Race the Zoomers across the desert to Zeidy\'s camp.</p>' +
    '<p class="lvl">' + esc(LV.name) + ': ' + esc(LV.who) + '</p><ol class="how"><li><b>Steer</b> with the arrows (or hold a side of the screen).</li><li><b>Ride through</b> the gate with the right answer.</li><li>A right answer banks a <b>Sprint</b>. Fire it with T.</li></ol>' +
    '<div class="btns"><button class="st-go" id="go" type="button">Ride!</button><button class="plain" id="garage" type="button">My camel</button></div></div></div>';
  $('go').onclick = () => { ui.innerHTML = ''; begin(); }; $('garage').onclick = () => garage(false);
  setTimeout(() => $('go').focus({ preventScroll: true }), 50);
}
function garage(after) {
  const g = GEAR.map((x) => '<li class="' + (SAVE.stars >= x.at ? 'have' : 'lock') + '"><span class="ico c' + x.cell + '"></span><b>' + esc(x.n) + '</b><small>' + (SAVE.stars >= x.at ? esc(x.d) : x.at + ' stars') + '</small></li>').join('');
  const bl = has('blanket') ? '<p class="lvl">Blanket</p><div class="blankets">' + BLANKETS.map((b, k) => '<button type="button" class="bl' + (SAVE.blanket === b.t ? ' on' : '') + '" data-t="' + b.t + '" style="--h:' + b.t + 'deg">' + esc(b.n) + '</button>').join('') + '</div>' : '';
  const box = document.createElement('div'); box.className = 'mr-cover'; box.innerHTML = '<div class="mr-panel"><h2>My camel</h2><p>You have <b>' + SAVE.stars + '</b> stars.</p><ul class="gearlist">' + g + '</ul>' + bl + '<div class="btns"><button class="st-go" id="gback" type="button">' + (after ? 'Race again' : 'Back') + '</button></div></div>';
  ui.appendChild(box); box.querySelectorAll('.bl').forEach((b) => { b.onclick = () => { SAVE.blanket = +b.dataset.t; save(); box.querySelectorAll('.bl').forEach((x) => x.classList.toggle('on', x === b)); }; });
  $('gback').onclick = () => { if (after) location.reload(); else box.remove(); };
}

function countdown(done) {
  const el = document.createElement('div'); el.className = 'mr-count'; ui.appendChild(el); let n = 3; const fast = Q.get('skip') === '1';
  (function show() { el.textContent = n > 0 ? n : 'GO!'; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); K.sound(n > 0 ? 'sfx-whoosh-2' : 'game-jingle-start', n > 0 ? 0.3 : 0.6);
    if (n > 0) { n--; setTimeout(show, fast ? 100 : 700); return; } setTimeout(() => el.remove(), 500); done(); })();
}
function begin() {
  const c = build();
  G = { N: c.gates.length, cur: {}, back: [], used: {}, log: [], right: 0, first: 0, miss: 0, idle: 0, run: 0, feedUntil: 0, stage: -1, storm: null, target: null, acted: false, started: false, lastIn: performance.now() };
  S.mount({ grower: { label: 'Gates', slots: G.N }, key: 'midbar-rally', lesson: false }); $('hud').innerHTML = S.hud(); S.wire && S.wire();
  LOOK = rallyLook({ me: 'ari', blanket: has('blanket') ? SAVE.blanket : 0, storm: () => G.storm });
  R = RL.race({ look: LOOK, themes: THEMES, segs: c.segs, gates: c.gates, rocks: c.rocks, spans, box: $('play'), canvas: $('world'), key: 'midbar-rally',
    racer: { back: '/pics/dash-ride-ari-1.webp', w: 1.36, h: 2.9 }, cam: { back: 7.4, up: 3.2, aimUp: 1.6 }, ahead: 200, openNext: true, bank: 40, ice: '/pics/game-tex-sandstone.webp',
    gatePic: { url: '/pics/dash-gate.webp', w: 3.9, h: 3.9 }, plaqueY: 4.3, minPx: 56,
    noTags: true, rivals: [{ name: 'Mendel', rider: 'mendel', pic: '/pics/dash-ride-mendel-1.webp', pace: 0.97 }, { name: 'Tzvi', rider: 'tzvi', pic: '/pics/dash-ride-tzvi-1.webp', pace: 0.93 }, { name: 'Yehuda', rider: 'yehuda', pic: '/pics/dash-ride-yehuda-1.webp', pace: 1.0 }],
    cruise: 15, fast: 22, accel: has('saddle') ? 2.3 : 1.6, rivalBase: 15,
    cruiseNow: () => (idleNow() ? 8 : G.miss >= 2 && G.run === 0 ? 12.5 : 15),   /* no idle gain: never touched, or a gate let pass unanswered, the camel walks until he steers or taps */
    turbo: { bank: true, cap: has('skin') ? 3 : 2, sec: 1.8, add: 11, safe: 60 }, noAutoBoost: true, onTurbo,
    ask, onCard, pick: pickGate, onResult, onPlace, onTheme, onBump() { say(pick(['Oof! Bumpy!', 'Jump the rocks with Space!', 'That rock came out of nowhere!'])); K.sound('game-sfx-stone-1', 0.4); }, onFinish: finish });
  R.pause(true); window.__rally.R = R; window.__rally.G = G; window.__rally.LOOK = LOOK;
  $('gates').textContent = '0 of ' + G.N; $('pads').style.display = ''; sprintUI();
  let tf = performance.now(); (function tick() { const now = performance.now(), dt = Math.min(0.1, (now - tf) / 1000); tf = now; steerTick(); stormTick(dt); idleTick();
    if (R && !R.P.done) { $('place').textContent = ['1st', '2nd', '3rd', '4th'][R.P.place - 1]; $('place').className = 'p' + R.P.place; }
    requestAnimationFrame(tick); })();
  countdown(() => { R.pause(false); G.started = true; K.music.play('game-music-play'); onTheme('dunes'); });
}

/* input: keys, pads, tiles */
const idleNow = () => !!G && (!G.anyIn || G.idleRun > 0);
const touched = () => { if (G) { if (idleNow() && G.started) say('Off we go!'); G.lastIn = performance.now(); G.anyIn = true; G.idleRun = 0; } };
addEventListener('pointerdown', touched, true);
addEventListener('keydown', (e) => {
  touched(); if (!R || G.done) return; const k = e.code;
  if (k === 'KeyP' || k === 'Escape') { e.preventDefault(); breakToggle(); return; }
  if (R.paused) return;
  if (k === 'KeyT' || k === 'Enter' || k === 'NumpadEnter' || k === 'NumpadAdd') { e.preventDefault(); fireSprint(); return; }
  const n = { Digit1: 0, Digit2: 1, Digit3: 2 }[k];   /* the numpad steers (4 6), gallops (8 2) and jumps (5 0) in the race loop itself */ if (n != null) { e.preventDefault(); aim(n); return; }
  if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'KeyA' || k === 'KeyD' || k === 'Numpad4' || k === 'Numpad6') { G.target = null; [].forEach.call($('lanes').children, (el) => el.classList.remove('aim')); }
}, true);
[].forEach.call($('lanes').children, (el, k) => el.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); aim(k); }));
const hold = (id, key) => { const b = $(id); const on = (v) => (e) => { e.preventDefault(); e.stopPropagation(); if (R) R.ctx.held[key] = v; b.classList.toggle('on', !!v); };
  b.addEventListener('pointerdown', on(1)); ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => b.addEventListener(t, on(0))); };
hold('rein', 'dn'); hold('gallop', 'up');
$('sprint').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); fireSprint(); });
$('jump').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (R && !R.P.air && !R.paused) { R.P.air = true; R.P.vy = 8.5; } });
$('pausebtn').addEventListener('click', () => breakToggle()); $('goon').addEventListener('click', () => breakToggle(false));
$('quit').addEventListener('click', () => location.reload());

window.__rally = { LEVELS, STAGES, B, fireSprint, aim, breakToggle, state: () => R && ({ s: R.P.s, v: R.P.v, off: R.P.off, place: R.P.place, bank: R.P.bank || 0, paused: R.paused, done: R.P.done, storm: G.storm, stage: G.stage, right: G.right, first: G.first, miss: G.miss, idle: G.idle, gate: R.G.cur && !R.G.cur.done ? R.G.cur.i : null, fps: R.M ? R.M.fps : null }) };
if (Q.get('go') === '1') begin(); else title();
