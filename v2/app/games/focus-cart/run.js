/* v2/app/games/focus-cart/run.js: THE DOWNHILL RUN, GAME LOOP FIRST (seat G-CART, session_015qUdtmpGrUMuMvnC96qe7r, 2026-12-23).
   Meir (MONDAY section 3): "a real normal racing game, not a quiz with effects ... fit the skill into the choices (the route, the lane,
   the boost), not stop-and-answer at the same gates". Built on the shared race loop (stage/race-loop.js + race-look.js, COORD's
   Hover Run proof 4 in lab/race4, which Meir played) and the game's own parts, so nothing of the old game is lost:
     - HE DRIVES ALL THE TIME: hold left/right to steer anywhere on the road, Up faster, Down slower (more time to think), Space jumps
       rocks. Touch: hold the left or right side; tap an answer at the bottom and the craft steers itself into that lane.
     - THE ANSWER IS THE LANE: each gate's card shows far ahead (about 11 s at cruising speed, more if he brakes); the portal he flies
       through is his answer. Right: a real boost (he passes rivals). Wrong: a skid, the right portal lights, the lesson's way in one
       line; the fact comes back 3 gates later. Nothing ever stops the race for a right answer.
     - FOUR KINDS OF GATE (forms.js): the fact, a story, the missing number, "which fact makes 56?"; they open as he grows.
     - THE COURSE CHANGES: 5 courses down the mountain (bends, drops, ice shortcuts on the inside of bends, rock fields), each new
       race the next course; a win unlocks the next one for tomorrow too.
     - REWARDS: NITRO after 3 first-try gates in a row, fireworks, the Mountain Cup on a win; stars only for right answers (a medal for
       a place never stands in for the math, MONDAY section 2).
     - HUMOR AND SUSPENSE: rivals talk when he passes them (never about a mistake), a goat cheers by the road, a harmless bonk on a
       rock, "3 gates to the finish!", the final stretch, a photo finish.
     - KEPT: the lesson's level (?skill= / ?lv=), FOCUS pressure (speed and look-alikes, every 4 answers, warm-up 8 of 10), the
       15-minute day, How to do it when stuck, the money jar (STAGE: the server sets every amount), Calm, the hand-off back to the
       lesson (from=lesson). "Gates that wait for me" (steering off) opens the classic run (classic.html), where a tap picks.
   Code adds only movement, light and sparks; every person and thing seen is library art (RULES 17).
   Sounds (v2/build.js copies what is named here): /sounds/game-music-play.mp3 /sounds/game-sfx-sparkle.mp3 /sounds/game-sfx-stone-1.mp3
   /sounds/game-sfx-stone-2.mp3 /sounds/game-sfx-crystal.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/game-jingle-start.mp3 /sounds/game-jingle-chapter.mp3
   /sounds/sfx-fanfare-2.mp3 /sounds/sfx-animal-goats.mp3 */
import RL, { SPANS } from '../../stage/race-loop.js';
import { look } from '../../stage/race-look.js';
import GFX from '../../stage/gfx-kit.js';
import { feel } from './feel.js';   /* G-CART part 3: each level's race feels like its skill (crystals, rockslides, name tags, the draft) */

const THREE = GFX.THREE;
const Q = new URLSearchParams(location.search), B = window.CARTBANK, FM = window.CARTFORMS, S = window.STAGE, F = window.FOCUS, K = window.GKIT;
const FROM_LESSON = Q.get('from') === 'lesson', $ = (id) => document.getElementById(id), ui = $('ui');
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nb = (t) => String(t).replace(/(\d) × (\d|\?)/g, '$1\u00a0×\u00a0$2').replace(/(\?) × (\d)/g, '$1\u00a0×\u00a0$2');
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const ord = (n) => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
if (Q.get('calm') === '1') document.documentElement.classList.add('gk-still');
const still = () => (K && K.still ? K.still() : false);

let LV = (Q.get('skill') && B.bySkill(Q.get('skill'))) || (Q.get('lv') && B.level(Q.get('lv'))) || null;
/* YEAR-LONG LEVELS, part 2 (G-CART, session_01RanvkmNQFv2F4bBDimMPvS, 2026-12-24; Meir 12-23 6:40-6:41 PM): beside its own gate
   (forms.js LEVELS), each level changes the race itself, driven by its times skill, from data:
     T1 (count by 2, 5, 10)   THE SUPPLY RUN: each right gate loads its answer of cones (groups of the same size) onto his craft; mission 120.
     T2 (double: 3, 4, 6)     THE TWINS: Max and Eli race side by side; a right "double" gate slows BOTH twins (double it, pass two).
     T3 (7, 8, 9)             THE ROCKSLIDE: the canyon has many more rock fields; a right gate from a fact he knows clears the next one.
     T4 (every fact, fluent)  SAM THE CHAMP: a faster rival who pushes when he is close; one more right in a row gives one more turbo
                              tank (3, not 2); mission: beat the Champ.
   Rank comes only from racing: rivals ahead never ease off for him, and a gate he never steered to does not count. */
/* ADOPTED 19:43 (G-CART part 6, 2026-12-25): every race is one run down the mountain in THREE STAGES, each its own place, tool and goal,
   the level's facts at every gate (the level sets the facts, the crystal counts and how strong Sam is):
     1 SUPPLY RUN (forest or meadow): the sled; crystal rows count by the level's numbers (7, 14, 21); goal: a crate per right gate, pack 4 of the 5.
     2 ROCKSLIDE CANYON (red canyon, steeper hills, many rocks that fall): the jump; goal: each right answer clears the next rockslide, clear 4.
     3 SUMMIT SPRINT (snow peak, ice on the bends): banked turbo he fires; a right answer here or a draft behind Sam saves one; goal: beat Sam.
   A medal per stage goal met; all three medals earn the third turbo tank for that level (kept). 9 right opens the next course. */
const LPLAY = { T1: { by: [2, 5, 10] }, T2: { by: [3, 4, 6], twins: true }, T3: { by: [7, 8, 9] }, T4: { by: [3, 6, 9], champ: true } };
const STAGES = [
  { key: 'supply', name: 'Supply Run', goal: 4, intro: 'Stage 1: Supply Run! A right gate packs a crate for the hut.', done: 'Supply Run: 4 crates packed.', not: 'Supply Run: pack 4 crates.' },
  { key: 'rocks', name: 'Rockslide Canyon', goal: 4, intro: 'Stage 2: Rockslide Canyon! A right answer clears the next rockslide.', done: 'Rockslide Canyon: 4 rockslides cleared.', not: 'Rockslide Canyon: clear 4 rockslides.' },
  { key: 'cup', name: 'Summit Sprint', intro: 'Stage 3: Summit Sprint! Get 4 gates right and beat Sam!', done: 'Summit Sprint: 4 gates right and you beat Sam.', not: 'Summit Sprint: get 4 gates right and beat Sam.' } ];
const SG = 5, GOAL = SG - 1, gateS = (i) => 220 + i * 152, EDGE = [gateS(SG - 1) + 40, gateS(2 * SG - 1) + 40];   /* a stage ends just after its 5th gate; the goal is 4 of its 5 (part 7: 15 gates in the same 2.8 km, so a fluent racer meets more facts a minute) */
const stageAt = (s) => (s >= EDGE[1] ? 2 : s >= EDGE[0] ? 1 : 0), stageOfGate = (i) => Math.min(2, Math.floor(i / SG));
function tank3() { try { return !!(JSON.parse(localStorage.getItem('focus-run-tank3') || '{}')[LV.id]); } catch (e) { return false; } }
function setTank3() { try { const o = JSON.parse(localStorage.getItem('focus-run-tank3') || '{}'); o[LV.id] = 1; localStorage.setItem('focus-run-tank3', JSON.stringify(o)); } catch (e) {} }
const LP = (LV && LPLAY[LV.id]) || { by: [2, 5, 10] }; LP.cap = LV && tank3() ? 3 : 2;   /* the third tank is earned (all three medals), not given */
const prefs = F.prefs('focus-cart');
if (Q.get('fresh') === '1') { try { ['focus-focus-cart', 'focus-run-course', 'focus-run-cups', 'focus-race-rivals'].forEach((k) => localStorage.removeItem(k)); } catch (e) {} }
const session = F.session({ key: 'focus-cart', minutes: 15, ms: Q.get('ms') ? Number(Q.get('ms')) : null });
const N = 3 * SG;

/* ---------- THE COURSES: each race the next one down the mountain (GREAT-GAMES 7: the ground keeps changing) ---------- */
const THEMES = {
  peak: { ground: '/pics/game-tex-snow.webp', road: '/pics/game-tex-trail.webp', pano: '/pics/snow-pano-day.webp', fog: 0xdbe9f2, sky: 0x6a9ad8 },
  forest: { ground: '/pics/game-tex-snow.webp', road: '/pics/game-tex-gravel.webp', pano: '/pics/snow-pano-day.webp', fog: 0xc9dbe6, sky: 0x5d8fce },
  canyon: { ground: '/pics/game-tex-canyon.webp', road: '/pics/game-tex-sand.webp', pano: '/pics/snow-pano-day.webp', fog: 0xe9d6bd, sky: 0x7aa6dc },
  meadow: { ground: '/pics/game-tex-meadow.webp', road: '/pics/game-tex-trail.webp', pano: '/pics/snow-pano-day.webp', fog: 0xd6e8d0, sky: 0x6fa3e0 } };
const COURSES = [
  { name: 'Pine Pass', themes: ['forest', 'canyon', 'peak'], bend: 0.7, rocks: 0.6, ice: 1, say: 'Pine Pass! Steer through the bends.' },
  { name: 'Eagle Ridge', themes: ['meadow', 'canyon', 'peak'], bend: 0.9, rocks: 0.8, ice: 2, goat: true, say: 'Eagle Ridge! Sharp bends. Ice on the inside is a shortcut.' },
  { name: 'Canyon Drop', themes: ['meadow', 'canyon', 'peak'], bend: 1.0, rocks: 1.3, ice: 1, say: 'Canyon Drop! Rocks everywhere. Jump or steer round.' },
  { name: 'Ice Bends', themes: ['forest', 'canyon', 'peak'], bend: 1.15, rocks: 0.9, ice: 4, goat: true, say: 'Ice Bends! Hug the ice on the inside to fly.' },
  { name: 'The Summit Sprint', themes: ['meadow', 'canyon', 'peak'], bend: 1.2, rocks: 1.1, ice: 3, say: 'The Summit Sprint! The fastest course. Go!' } ];
function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function build(ci) {
  const c = COURSES[ci], r = rng(9 + ci * 101), segs = [], len = gateS(N - 1) + 450;
  let at = 0, k = 0;
  segs.push({ len: 90, theme: c.themes[0] }); at = 90;
  while (at < len) { const st = stageAt(at), th = c.themes[st], nx = EDGE.find((e) => e > at + 30), L0 = 110 + Math.floor(r() * 90), L = nx && at + L0 > nx ? nx - at : L0;   /* a segment ends at the stage line, so the new place starts with the new stage */   /* the place changes with the stage: forest or meadow, canyon, snow peak */
    const bend = r() < 0.72 ? (r() < 0.5 ? -1 : 1) * (0.004 + r() * 0.006) * c.bend * (st === 2 ? 1.25 : 1) : 0, hill = (r() < 0.5 ? -(0.03 + r() * 0.06) : r() < 0.5 ? 0.03 : 0) * (st === 1 ? 1.6 : 1);   /* the canyon: steeper dips and rises */
    segs.push({ len: L, curve: bend || undefined, hill: hill || undefined, theme: th, ice: bend && (st === 2 || k % Math.max(1, 5 - c.ice) === 0) ? 1 : 0 }); at += L; k++; }   /* the summit: ice on every bend */
  const gates = []; for (let i = 0; i < N; i++) gates.push(gateS(i));
  /* rocks between gates (never in the 50 units before a gate: he is choosing there); a rock field leaves an open line */
  const rocks = []; const rr = rng(77 + ci * 13);
  for (let s = 140; s < gates[N - 1] + 150;) { const st = stageAt(s), rk = c.rocks * [0.5, 1.7, 0.9][st];   /* few rocks in the forest, rockslides in the canyon */
    if (!gates.some((g) => g - s < 50 && g - s > -15)) { const off = [-3.2, 0, 3.2, -1.6, 1.6][Math.floor(rr() * 5)]; rocks.push([s, off]); if (st === 1 && rr() < 0.4) rocks.push([s, off > 0 ? off - 3.2 : off + 3.2]); }
    s += Math.round(60 / rk); }
  /* FIX-G-CART-6 (REV-G-CART-4 MUST): a right answer at ANY canyon gate clears a real rockslide, so each canyon gate has one ahead of it inside the canyon (the last one sat 40 m from the edge with no rock) */
  for (let i = SG; i < 2 * SG; i++) { const g0 = gates[i], top = i === 2 * SG - 1 ? EDGE[1] : gates[i + 1] - 50;
    if (!rocks.some((q) => q[0] > g0 + 25 && q[0] < top)) { const off = [-3.2, 0, 3.2][Math.floor(rr() * 3)]; rocks.push([g0 + 34, off], [g0 + 34, off > 0 ? off - 3.2 : off + 3.2]); } }
  rocks.sort((a, b) => a[0] - b[0]);
  return { segs, gates, rocks };
}
function courseNow() { const forced = Q.get('course'); if (forced != null) return Math.max(0, Math.min(COURSES.length - 1, +forced || 0));
  const L0 = (FM.LEVELS[LV.id] || {}).course || 0;   /* YEAR-LONG LEVELS: each level starts on its own course (new ground from the first race) */
  try { return Math.min(COURSES.length - 1, Math.max(L0, +(JSON.parse(localStorage.getItem('focus-run-course') || '{}')[LV.id] || 0))); } catch (e) { return L0; } }
function saveCourse(n) { try { const o = JSON.parse(localStorage.getItem('focus-run-course') || '{}'); o[LV.id] = n; localStorage.setItem('focus-run-course', JSON.stringify(o)); } catch (e) {} }
function cups() { try { return +(JSON.parse(localStorage.getItem('focus-run-cups') || '{}')[LV.id] || 0); } catch (e) { return 0; } }
function addCup() { try { const o = JSON.parse(localStorage.getItem('focus-run-cups') || '{}'); o[LV.id] = (o[LV.id] || 0) + 1; localStorage.setItem('focus-run-cups', JSON.stringify(o)); } catch (e) {} }
/* the rivals follow how he races: a little faster after he wins, a little slower after he comes last (every race stays close) */
function rivalK() { try { return (JSON.parse(localStorage.getItem('focus-race-rivals') || '{}') || {})[LV.id] || 1; } catch (e) { return 1; } }
function setRivalK(k) { try { const o = JSON.parse(localStorage.getItem('focus-race-rivals') || '{}') || {}; o[LV.id] = Math.max(0.8, Math.min(1.2, k)); localStorage.setItem('focus-race-rivals', JSON.stringify(o)); } catch (e) {} }

/* ---------- THE RIVALS TALK (humor): short, warm, never about his mistakes ---------- */
const QUIP = {
  Max: { passed: ['Hey! Who put a rocket on your craft?', 'Okay, okay. That was fast.', 'Wait for me!', 'I was just warming up!'], pass: ['Beep beep! Coming through!', 'See you at the bottom!'] },
  Eli: { passed: ['I let you pass. To be nice.', 'My craft is still waking up.', 'Hey! That was my lane!', 'Too fast! My hat almost flew off!'], pass: ['Race you to the finish!', 'Zoom! Here I go!'] },
  Sam: { passed: ['My craft needs a nap.', 'Wow! You zoomed by me!', 'Hey, wait up!', 'Was that a jet?'], pass: ['Here I come!', 'Wheee! Downhill!'] } };
const BONK = ['Bonk! The rock is fine. So are you!', 'Bump! Jump next time: J, or tap the road.', 'Oof! Steer round the next one.', 'A rock! Keep going!'];
const STREAK = ['NITRO! 3 in a row!', 'NITRO again! You are flying!', 'Super NITRO!'];
let lastQuip = 0, lastLine = '';
/* REV-G-CART-10 SHOULD: what the game says. × and = are said as words; a correction ("5 times 7 is 35.") is never cut off by the next
   line (the depot, the next gate): that line waits until the correction is said. o: 'fix' (a correction, protected), 'how' (How to do it: waits only for a correction) */
let talkHold = 0, talkWait = null;
function talk(t, o) { const line = String(t || '').replace(/\s*×\s*/g, ' times ').replace(/\s*=\s*\?/g, ' is what').replace(/\s*=\s*/g, ' is ').replace(/\s+/g, ' ').trim(), t0 = performance.now();
  clearTimeout(talkWait); talkWait = null;
  const busy = () => performance.now() < talkHold || !!(window.speechSynthesis && speechSynthesis.speaking && !S.mute);
  const go = () => { S.speak(line); talkHold = o === 'fix' ? performance.now() + 900 + line.split(' ').length * 420 : 0; };
  if (o === 'now' || o === 'fix') return go();   /* a correction speaks at once */
  if (o === 'how') { (function wait() { if (performance.now() < talkHold) { talkWait = setTimeout(wait, 150); return; } talkWait = null; go(); })(); return; }   /* How to do it: after the correction it follows (cold run 12-25: it cut '4 times 4 is 16.'), before anything else */
  (function wait() { if (busy() && performance.now() - t0 < 4500) { talkWait = setTimeout(wait, 150); return; } talkWait = null; go(); })(); }   /* any other line waits for the one being said (latest line wins) */
function say(t, who) { const el = $('toast'); if (!el || G.fin) return; if (performance.now() < banUntil) { clearTimeout(say.w); say.w = setTimeout(() => say(t, who), banUntil - performance.now() + 120); return; } const line = who ? '<b>' + esc(who) + ':</b> ' + esc(t) : esc(t); if (line === lastLine) return; lastLine = line;
  el.innerHTML = line; el.style.opacity = 1; clearTimeout(say.t); say.t = setTimeout(() => { el.style.opacity = 0; }, 1900); }
/* part 7: one banner at a time. A banner never covers another (a new one waits its turn) and a rival's line waits until it is gone, so every stage banner is seen whole */
const BQ = []; let banUntil = 0;
function banner(t, ms, cls) { const el = $('banner');
  if (performance.now() < banUntil) { if (cls === 'stage' && el.className.indexOf('stage') < 0) { BQ.unshift([el.innerHTML, banner.ms, el.className.replace(/\bon\b/, '').trim()]); }   /* a stage banner goes first; the one it stopped shows again after it */
    else { if (BQ.length < 3 && !BQ.some((b) => b[0] === t)) BQ.push([t, ms, cls]); return; } }
  const tz = $('toast'); if (tz) { tz.style.opacity = 0; clearTimeout(say.t); lastLine = ''; }   /* a banner never shows on top of a line */
  const d = ms || 1700; banner.ms = d; el.innerHTML = t; el.style.setProperty('--ban', d + 'ms'); el.className = cls || ''; void el.offsetWidth; el.classList.add('on'); banUntil = performance.now() + d;
  clearTimeout(banner.t); banner.t = setTimeout(() => { el.classList.remove('on'); banUntil = 0; const nx = BQ.shift(); if (nx) setTimeout(() => banner(nx[0], nx[1], nx[2]), 150); }, d); }

/* ---------- the pressure dial (FOCUS rule 3): cruising speed and the look-alikes; the skill never moves ---------- */
const STEPS = [
  { name: 'easy', cruise: 15, lures: 2, close: 1 }, { name: 'steady', cruise: 16, lures: 2, close: 2 }, { name: 'brisk', cruise: 17, lures: 2, close: 2 },
  { name: 'quick', cruise: 18.5, lures: 2, close: 3 }, { name: 'fast', cruise: 20, lures: 2, close: 3 }, { name: 'top', cruise: 21.5, lures: 2, close: 3 } ];
let P = null, R = null;
const G = { feedUntil: 0, ci: 0, asked: [], cur: {}, back: [], kinds: [], last: [], missed: {}, right: 0, first: 0, misses: 0, lastMiss: 0, run: 0, nitro: 0, log: [], fixed: [], started: false, fin: false, goatSaid: false };

function pickFact(i) {
  const due = G.back.findIndex((b) => b.at <= i); if (due >= 0) { const b = G.back.splice(due, 1)[0]; G.last.push(b.fi); if (G.last.length > 5) G.last.shift(); return { fi: b.fi, re: !b.idle }; }   /* FIX-G-CART-6: a gate he never answered comes back as a first try, not as a fix */
  const all = [], rev = []; for (let k = 0; k < LV.count; k++) (B.item(LV.id, k).review ? rev : all).push(k);
  if (i === 0) G.revN = 0;   /* REV-G-CART MUST 3: at most 2 review facts a race, none in the first 3 gates, so the level's own table leads */
  const useRev = rev.length && i >= 3 && (G.revN || 0) < 2 && Math.random() < 0.15; if (useRev) G.revN = (G.revN || 0) + 1; const from = useRev ? rev : all; let fi;
  for (let t = 0; t < 14; t++) { fi = from[Math.floor(Math.random() * from.length)]; if (G.last.indexOf(fi) < 0) break; }
  G.last.push(fi); if (G.last.length > 5) G.last.shift(); return { fi, re: false };
}
function ask(i) {
  if (TK.at[i]) { taskArm(i); return null; }   /* G-CART DEPTH: this gate is the depot or the gap (no portals); the loop asks again each frame until it is done */
  G.acted = false;   /* a new gate: he has not chosen yet (steering, a tap on an answer) */
  const { fi, re } = pickFact(i), kn = P.knobs();
  /* a fact that comes back comes back plain (he sees the fact itself again); otherwise the kind grows with the race and the pressure */
  let kind = re ? 'fact' : FM.pickKind(FM.kinds(G.ci + (session.raced || 0), P.step, LV.id), G.kinds, Math.random);
  const LK = FM.LEVELS[LV.id] && FM.LEVELS[LV.id].kind; if (!re && LK && kind !== LK && (i === 0 || G.kinds.slice(-2).indexOf(LK) < 0) && !B.item(LV.id, fi).review) kind = LK;   /* REV-G-CART MUST 3: the level's own gate opens the race and comes at least every third gate */
  const q = FM.ask(LV.id, fi, kind, kn.lures, kn.close, Math.random); G.kinds.push(q.kind); if (G.kinds.length > 4) G.kinds.shift();
  G.cur[i] = { fi, re, q }; G.asked.push({ i, fi, kind: q.kind, card: q.card });
  return { card: q.card, items: q.items.map((x) => ({ v: x.v, right: x.right, why: x.why })) };
}
function cardHTML(q, state, chosen) {
  const story = q.kind === 'story' || !!q.q;   /* a level gate (forms.js LEVELS) shows like a story: what he knows, then the question */
  if (!state) return (story ? '<p class="dr-story">' + esc(q.card) + '</p><b>' + esc(q.q) + '</b>' : '<b>' + nb(esc(q.card)) + '</b><small>' + esc(q.sub) + '</small>');
  const it = q.it, p = q.p, full = q.q && /× \d+ = \?$/.test(q.q) ? q.q.replace('?', p) : it.a + ' × ' + it.b + ' = ' + p;   /* FIX-RUN-DEAL 70f0454fe: the answer reads the way he was asked (7 × 3, not 3 × 7) */
  if (state === 'ok') return '<b>' + nb(esc(full)) + '</b><small>' + esc(pick(['Boost!', 'Right! Boost!', 'Yes! Fly!'])) + '</small>';
  const w = FM.way(it, LV.id);
  /* a miss: the true fact, then what his number is ("Not 70. That is 10 groups of 7."), then the lesson's way once. Only the why's first
     sentence is kept, so the way is never said twice (cold play 12-25: "That is 10 groups. Take away one 7: 63. 10 × 7 is 70. Take away one 7: 63.") */
  const why = chosen && chosen.why ? String(chosen.why).split(/(?<=\.)\s/)[0] : '';
  return '<b>' + nb(esc(full)) + '</b>' + (chosen ? '<small>' + nb(esc('Not ' + chosen.v + '.' + (why ? ' ' + why : ''))) + '</small>' : '') + '<small class="dr-way">' + nb(esc(w.steps.join(' '))) + '</small>';
}
function lanesShow(q) { const ls = $('lanes'); typed = ''; [].forEach.call(ls.children, (el, k) => { const it = q.items[k]; el.style.display = it ? '' : 'none'; if (!it) return; el.textContent = it.v; el.className = 'l' + k + (/×/.test(it.v) ? ' fact' : ''); el.dataset.k = k; el.setAttribute('aria-label', 'Fly to ' + it.v); }); ls.className = ''; }

/* "How to do it" (FOCUS rule 4): stuck, or the same fact missed twice: the race waits, the lesson's way with its own numbers */
function dots(w) { if (!w.rows || !w.cols) return ''; let h = '<div class="dr-dots">'; for (let r = 0; r < Math.min(10, w.rows); r++) { h += '<div>'; for (let c = 0; c < Math.min(10, w.cols); c++) h += '<i class="' + (w.split && r >= w.split ? 'g' : '') + '"></i>'; h += '</div>'; } return h + '</div>'; }
function howTo(it, stuck) {
  R.pause(true); session.pause(); const w = FM.way(it, LV.id), cover = document.createElement('div'); cover.className = 'dr-cover';
  cover.innerHTML = '<div class="dr-panel" role="dialog" aria-label="How to do it"><h2>How to do it: ' + nb(esc(it.a + ' × ' + it.b)) + '</h2>' + dots(w) +
    '<ol>' + w.steps.map((s) => '<li>' + nb(esc(s)) + '</li>').join('') + '</ol><button class="st-go" type="button">Back to the race</button></div>';
  ui.appendChild(cover); talk(w.steps.join(' '), 'how');
  const go = cover.querySelector('.st-go'); go.focus();
  go.onclick = () => { K.hush && K.hush(); cover.remove(); if (stuck) P.step = 0; R.pause(false); G.regas = performance.now(); session.go(); try { R.ctx.renderer.domElement.focus(); } catch (e) {} };
}

function pickGate(i, item, k, el) {
  const c = G.cur[i], q = c.q;
  if (!G.acted) {   /* he never steered or tapped for this gate: no answer, no pay, no rank help; it comes back */
    G.open = false; G.idle = (G.idle || 0) + 1; G.back.push({ fi: c.fi, at: i + 2, idle: true }); G.run = 0; say('You went past the gate. Steer or tap to choose. This one comes back.');
    const cd = $('card'); cd.className = 'hide'; $('lanes').className = 'hide'; $('gates').textContent = (i + 1) + ' of ' + N; return { skip: true }; }   /* onResult adds the rest of the cost, after the engine's own skid */
  const ok = FM.check(LV.id, c.fi, q, item.v);
  G.open = false; if (target != null) { target = null; R.ctx.held.l = R.ctx.held.r = 0; }   /* a tapped lane is held only to its gate */
  G.log.push({ gate: i, fact: q.it.a + 'x' + q.it.b, kind: q.kind, chose: item.v, lane: k, ok, retry: c.re });
  try { F.note(q.it, ok, ok ? null : { v: item.v, why: item.why, kind: q.kind + ' gate' }); } catch (e) {}
  const res = P.answer(ok) || {}, card = $('card');
  if (ok) {
    G.right++; if (!c.re) G.first++; if (c.re) G.fixed.push(q.it.a + ' × ' + q.it.b);
    S.right(el, { what: q.kind === 'story' ? 'the story' : q.kind === 'make' ? 'the fact' : 'the gate' });
    card.className = 'ok'; card.innerHTML = cardHTML(q, 'ok');
    G.run = c.re ? 0 : G.run + 1; K.sound('game-sfx-sparkle', 0.5); K.music.level(S.streak);
    levelRight(q, i);
  } else {
    G.misses++; G.lastMiss = performance.now(); G.run = 0; G.back.push({ fi: c.fi, at: i + 3 }); S.wrong(el);
    card.className = 'why'; card.innerHTML = cardHTML(q, 'why', item); K.sound('game-sfx-stone-2', 0.45);
    const key = q.it.a + 'x' + q.it.b; G.missed[key] = (G.missed[key] || 0) + 1;
    talk(q.it.a + ' times ' + q.it.b + ' is ' + q.p + '.', 'fix');
    if (res.stuck || G.missed[key] === 2) setTimeout(() => howTo(q.it, !!res.stuck), 1800);
  }
  { const ls = $('lanes').children, rk = q.items.findIndex((x) => x.right); if (rk >= 0) ls[rk].className = 'l' + rk + ' right'; if (!ok) ls[k].className = 'l' + k + ' miss'; }
  G.feedUntil = performance.now() + (ok ? 1300 : 3200);
  setTimeout(() => { if (card.dataset.gate === String(i)) { card.className = 'hide'; $('lanes').className = 'hide'; } }, ok ? 1300 : 3200);
  $('gates').textContent = (i + 1) + ' of ' + N; S.filled = Math.min(N, G.right); S.redraw && S.redraw();
  if (i === N - 4) setTimeout(() => { banner('<b>3 gates to the finish!</b>'); K.music.level(10); }, 900);
  if (i === N - 1) setTimeout(() => { banner('<b>Final stretch!</b> ' + (matchMedia('(pointer: coarse)').matches || innerWidth < 600 ? 'Hold Gas' : 'Hold Space') + ' for full speed!');   /* REV-G-CART-10 SHOULD: no key names on a touch screen */ }, 1400);
  return { ok, bank: ok && !c.re && G.run > 0 && G.run % 2 === 0 };
}
/* FIX-CUP: what a wrong portal costs (after the engine's own skid): speed x k, a 0.9 s skid, one saved turbo. FIX-CUP 2 (REV-G-CART-6 MUST-C2):
   a gate he rides past or never chooses costs the same, so going around the portals is never better than trying */
function lose(k, sk) { R.P.v *= k; R.P.skid = Math.max(R.P.skid || 0, sk || 0.9); if ((R.P.bank || 0) > 0) R.P.bank--; }
function onResult(i, r) {
  /* FIX-CUP (REV-G-CART-5 MUST-C1): a wrong portal costs real ground, about as much as a rock (the engine's skid, then 0.75 more), and a saved turbo; no answer gets the engine's small skid only */
  if (r.skip) { lose(0.6, 1.3); return; }   /* FIX-CUP 2: a gate he never chose costs more than a wrong one (0.8 x 0.6, a 1.3 s skid, a saved turbo): it comes back anyway */
  if (r.ok === false) { lose(0.75); return; }
  if (!r.ok) return;
  if (r.bank) {   /* TURBO he saves: 2 first-try gates in a row put one in the tank (Meir 2:46 PM: never an automatic surge); he fires it with T */
    banner('<b>Turbo saved!</b> ' + (innerWidth < 600 ? 'Tap Turbo' : 'Press T') + ' on a straight.'); K.sound('game-sfx-crystal', 0.55); }
}
function onPlace(now, was, who) {
  const t = performance.now(); if (!who.length || t - lastQuip < 4500) return; lastQuip = t;
  const r = who[0]; if (!QUIP[r]) return;
  if (now < was) say(pick(QUIP[r].passed), r); else say(pick(QUIP[r].pass), r);
}

/* THE GOAT (humor in the world): on some courses a library goat stands by the road and bleats a cheer as he flies by */
function addGoat() {
  const c = COURSES[G.ci]; if (!c.goat && Math.random() > 0.35) return;
  const s = 230 + 6.5 * 190, side = Math.random() < 0.5 ? -1 : 1, t = new THREE.TextureLoader().load('/pics/kabc-pic-goat.webp'); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t })); sp.center.set(0.5, 0); sp.scale.set(2.4, 2.4, 1); sp.position.copy(R.ctx.pt(s, side * (7.2), 0)); R.ctx.scene.add(sp);
  G.goat = { s, sp };
}
function goatTick() { if (!G.goat || G.goatSaid) return; if (R.P.s > G.goat.s - 45) { G.goatSaid = true; K.sound('sfx-animal-goats', 0.5); say(pick(['Baa! Go, go, go!', 'Baa! Nice flying!', 'Baa! Zoom!']), 'Goat');
  setTimeout(() => { const near = R.ctx.rivals.filter((r) => Math.abs(r.s - R.P.s) < 40); if (near.length) say(pick(['Did that goat just cheer for you?', 'Hi, goat! Bye, goat!', 'That goat wants a ride!']), near[0].name); }, 2300); } }

/* the race stays close (suspense): a rival far ahead eases off a little, one far behind pushes; only right answers make HIM fast */
function rubber() { if (!R || R.P.done) return; const k = rivalK(); R.ctx.rivals.forEach((r) => { const d = r.s - R.P.s; r.pace = r.summit ? SAMV() / 17 : r.base * k * (d < -70 ? 1.06 : 1); });   /* on the summit Sam keeps one fixed pace: never faster because he is behind, never slower because he is ahead */   /* rank by racing: a rival far AHEAD no longer eases off for him (it was a passive gain); one far behind still pushes */ }

function finish(r) {
  if (G.fin) return; G.fin = true; session.pause(); K.music.stop(); clearTimeout(say.w); clearTimeout(say.t); BQ.length = 0; { const tz = $('toast'); if (tz) tz.style.opacity = 0; }   /* REV-G-CART-5 SHOULD: no old rival line behind the end card */
  const close = R.ctx.rivals.some((x) => Math.abs(x.s - R.P.s) < 7), won = r.place === 1 && topOK();   /* FIX-CUP 2: the Cup (and its fanfare) needs first place AND 4 summit gates right */
  if (close && !still()) { document.body.classList.add('dr-flash'); setTimeout(() => document.body.classList.remove('dr-flash'), 450); banner('<b>Photo finish!</b>'); }
  setRivalK(rivalK() * (r.place === 1 ? 1.05 : r.place === 4 ? 0.94 : 1));
  if (won) { addCup(); K.sound('sfx-fanfare-2', 0.6); if (!still() && R.ctx.F.fireworks) for (let k = 0; k < 3; k++) setTimeout(() => R.ctx.F.fireworks(R.ctx.pt(R.P.s + 30, (k - 1) * 4, 4), 3), k * 380); }
  else K.sound('game-jingle-chapter', 0.5);
  const next = Math.min(COURSES.length - 1, G.ci + 1); if (G.right >= 9) saveCourse(Math.max(courseNow(), next));
  session.raced = (session.raced || 0) + 1;
  try { sessionStorage.setItem('focus-run-raced', String(session.raced)); } catch (e) {}
  setTimeout(() => endCard(r, won, close), close ? 1600 : 1100);
}
function endCard(r, won, close) {
  const acc = G.first / N, few = G.right * 3 < N, stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : few ? 0 : 1,   /* stars only for right answers: none for fewer than a third */ rep = F.report ? F.report() : null, cupN = cups(), over = session.done();
  const lines = [];
  LVS.medals[2] = beatSam() && topOK();   /* judged at the line: ahead of Sam when he crosses it */
  lines.push('<div class="dr-medals">' + STAGES.map((st, k) => '<span class="' + (LVS.medals[k] ? 'on' : '') + '">' + (LVS.medals[k] ? '🏅 ' + esc(st.done) : esc(st.not)) + '</span>').join('') + '</div>');
  const all3 = LVS.medals.every(Boolean), newTank = all3 && !tank3(); if (all3) setTank3();
  if (newTank) lines.push('<p class="dr-unlock"><b>All 3 medals! You earned a third turbo tank.</b></p>');
  lines.push('<p class="dr-big">' + (won ? 'You won ' + esc(COURSES[G.ci].name) + '!' : 'You finished ' + ord(r.place) + (few ? '.' : '!')) + '</p>');
  lines.push('<p>' + G.right + ' of ' + N + ' gates right' + (G.first < G.right ? ' (' + (G.right - G.first) + ' on the second try)' : '') + '. Time ' + r.time.toFixed(1) + ' s.</p>');
  if (G.fixed.length) lines.push('<p class="dr-chizuk">You fixed ' + nb(esc(G.fixed[0])) + ' and got it right the next time!</p>');
  else if (G.first === N) lines.push('<p class="dr-chizuk">' + (r.place === 1 ? 'Every gate on the first try. That is real speed!' : 'Every gate right on the first try. You know these facts!') + '</p>');   /* REV-G-CART-7 SHOULD-1: speed praise only for a win; a slower boy with every gate right is praised for knowing the facts */
  else if (few) lines.push('<p class="dr-chizuk">Fly through the portal with the answer at every gate. Right answers save turbos.</p>');   /* REV-G-CART-5 SHOULD: no praise for a race he did not answer */
  else if (close && r.place > 1) lines.push('<p class="dr-chizuk">So close! One more turbo and you win.</p>');
  if (r.place === 1 && !won) lines.push('<p class="dr-chizuk">The Cup needs 4 summit gates right. Fly through the answers!</p>');
  if (won) lines.push('<div class="dr-cup"><img src="/pics/game-race-trophy.webp" alt="The Mountain Cup"><span>Your name is on the Cup!' + (cupN > 1 ? ' (' + cupN + ' Cups)' : '') + '</span></div>');
  const nextC = Math.min(COURSES.length - 1, G.ci + 1), unlocked = G.right >= 9 && nextC > G.ci;
  if (unlocked) lines.push('<p class="dr-unlock">Next course: <b>' + esc(COURSES[nextC].name) + '</b></p>');
  else if (G.right < 9) lines.push('<p class="dr-unlock">Get 9 gates right to open the next course.</p>');
  const again = over ? '' : '<button class="st-go" type="button" id="again">' + (unlocked ? 'Race ' + esc(COURSES[nextC].name) : 'Race again') + '</button>';
  const done = '<button class="dr-small" type="button" id="done">' + (FROM_LESSON ? 'Back to the lesson' : 'Done') + '</button>';
  const box = document.createElement('div'); box.className = 'dr-cover'; box.innerHTML = '<div class="dr-panel dr-end">' + (few ? S.finish(stars).replace(/<p class="st-cheerline"[^]*?<\/p>/, '') : S.finish(stars)) +   /* REV-G-CART-6 SHOULD: no praise line for a race he did not answer */ lines.join('') + (over ? '<p>That is today\'s racing. Come back tomorrow!</p>' : '') + again + done + '</div>';
  ui.appendChild(box); window.__runEnd = { stars, place: r.place, right: G.right, first: G.first, time: r.time, rep };
  const a = $('again'); if (a) { a.focus({ preventScroll: true }); box.querySelector('.dr-panel').scrollTop = 0; a.onclick = () => { const u = new URLSearchParams(location.search); u.set('lv', LV.id); u.delete('skill'); u.set('course', String(unlocked ? nextC : G.ci)); u.set('go', '1'); u.delete('fresh'); location.search = u.toString(); }; }
  $('done').onclick = back;
}
function back() { K.hush && K.hush(); if (FROM_LESSON) window.parent.postMessage('half-done', location.origin); else location.href = '/all/'; }

/* ---------- tap an answer at the bottom: the craft steers itself into that lane (touch, and boys who prefer it) ---------- */
let target = null;
function steerTick(dt) {
  if (!R || R.P.done) return; const h = R.ctx.held;
  /* FIX-CUP (fair slow thinking): when he is not steering (no tapped lane, no arrow, no finger), a bend does not push him toward the edge: reading, or the
     answer line after a gate, never costs him the road (cold play REV-G-CART-5: a boy with 15 of 15 right spent 60% of the summit off the road at 9 m/s
     because nothing held his line between gates, and lost to Sam; at turbo speed a bend also carried him to the edge before his tap could get back).
     The same for every boy, right or wrong; his steering is still his own the moment he touches it. */
  const own = R.steerU ? R.steerU() : (h.r || 0) - (h.l || 0);
  if (target == null && !own && !R.paused && dt > 0 && dt <= 1.5) { const a = R.ctx.C.at(R.P.s), v = Math.min(R.P.v, 25); R.P.off += (a.curve || 0) * v * v * 0.55 * Math.min(0.25, dt); }   /* the same frame time as the engine (at most 0.25 s), so a slow computer is treated the same */
  if (target == null) return; const want = SPANS[target], d = want - R.P.off;
  /* hold that lane until the gate (a bend pushes outward): steer while more than 0.6 off, coast inside it */
  if (Math.abs(d) < 0.6) { h.l = h.r = 0; return; } h.l = d < 0 ? 1 : 0; h.r = d > 0 ? 1 : 0;
}
$('lanes').addEventListener('pointerdown', (e) => { const b = e.target.closest('span[data-k]'); if (!b || !R || !G.open) return; e.preventDefault(); e.stopPropagation(); target = +b.dataset.k; });
addEventListener('keydown', (e) => { if (/^(ArrowLeft|ArrowRight|KeyA|KeyD|Numpad4|Numpad6)$/.test(e.code)) target = null; }, true);
/* typing the answer (keyboard, the top row of digits; the number pad stays the steering pad): when what he typed is a gate's number the
   craft steers itself to that gate, like a tap; a digit that fits no gate starts over, Backspace takes one back. A "which fact" gate
   (7 × 8 on the boards) is chosen by steering or a tap. */
let typed = '', typedGate = '';
function typeKey(d) { const ls = $('lanes'), cd = $('card'); if (!R || R.paused || !G.open || ls.className === 'hide') return;
  if (typedGate !== cd.dataset.gate) { typed = ''; typedGate = cd.dataset.gate; }
  const els = [...ls.children], vals = els.map((el) => (el.style.display === 'none' ? '' : el.textContent));
  if (vals.some((v) => /×/.test(v))) return;
  typed = d === 'back' ? typed.slice(0, -1) : typed + d; while (typed && !vals.some((v) => v && v.startsWith(typed))) typed = typed.slice(1);
  const k = vals.findIndex((v) => v && v === typed); els.forEach((el, j) => el.classList.toggle('typed', j === k || (!!typed && k < 0 && vals[j].startsWith(typed))));
  if (k >= 0) { target = k; G.acted = true; } }
addEventListener('keydown', (e) => { if (!R || !G.started || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const m = /^Digit([0-9])$/.exec(e.code); if (m) { e.preventDefault(); typeKey(m[1]); } else if (e.code === 'Backspace') { e.preventDefault(); typeKey('back'); } }, true);   /* his own steering takes over; Up and Down do not */

/* ---------- the screens ---------- */
function chooser() {
  ui.innerHTML = '<div class="dr-cover"><div class="dr-panel"><h1>The Downhill Run</h1><p>Which times facts?</p><div class="dr-levels">' +
    B.levels.map((l) => '<button type="button" data-lv="' + l.id + '">' + esc(l.name) + '</button>').join('') + '</div></div></div>';
  ui.querySelectorAll('[data-lv]').forEach((b) => { b.onclick = () => { const u = new URLSearchParams(location.search); u.set('lv', b.dataset.lv); location.search = u.toString(); }; });
}
function startCard() {
  if (session.done()) { ui.innerHTML = '<div class="dr-cover"><div class="dr-panel"><h1>The Downhill Run</h1><p>You raced today. Come back tomorrow!</p><button class="st-go" type="button" id="done">' + (FROM_LESSON ? 'Back to the lesson' : 'Done') + '</button></div></div>'; $('done').onclick = back; return; }
  const c = COURSES[G.ci], phone = innerWidth < 600, cupN = cups();
  ui.innerHTML = '<div class="dr-cover dr-start"><div class="dr-panel"><p class="dr-kicker">The Mountain Cup · Course ' + (G.ci + 1) + ' of ' + COURSES.length + '</p><h1>' + esc(c.name) + '</h1>' +
    '<p class="dr-lv">' + esc(LV.name) + '</p>' + (FM.LEVELS[LV.id] ? '<p class="dr-mission"><b>' + esc(FM.LEVELS[LV.id].mission) + '</b></p>' : '') + '<ol class="dr-stages">' + STAGES.map((st) => '<li><b>' + esc(st.name) + ':</b> ' + esc(st.not.replace(/^[^:]*: /, '')) + '</li>').join('') + '</ol>' + '<p>Fly through the portal with the answer.' + (phone ? '' : ' Or type it.') + '</p>' +
    '<div class="dr-keys">' + (phone ? '<span>Tap an answer to fly to it</span><span>Hold Gas or Brake</span><span>Tap the road to jump</span>' : '<span><kbd>←</kbd><kbd>→</kbd> steer</span><span><kbd>Space</kbd> gas <kbd>B</kbd> brake</span><span><kbd>J</kbd> jump <kbd>T</kbd> turbo <kbd>P</kbd> pause</span>') + '</div>' +
    (cupN ? '<p class="dr-cups">🏆 ' + cupN + (cupN === 1 ? ' Cup' : ' Cups') + ' so far</p>' : '') +
    '<button class="st-go" type="button" id="go">Start</button><br><button class="dr-small" type="button" id="wait">Gates that wait for me</button></div></div>';
  const go = $('go'); go.focus();
  go.onclick = () => { K.music.play('game-music-play'); begin(); };
  $('wait').onclick = () => { prefs.steer = false; prefs.save && prefs.save(); location.href = 'classic.html' + location.search; };
}
function countdown(done) {
  const el = document.createElement('div'); el.className = 'dr-count'; ui.appendChild(el); let n = 3;
  const fast = Q.get('skip') === '1';
  (function show() { el.textContent = n > 0 ? n : 'GO!'; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    K.sound(n > 0 ? 'sfx-whoosh-2' : 'game-jingle-start', n > 0 ? 0.3 : 0.6);
    if (n > 0) { n--; setTimeout(show, fast ? 120 : 700); return; } setTimeout(() => el.remove(), 500); done(); })();
}
function begin() {
  ui.innerHTML = ''; P = F.pressure({ steps: STEPS, every: 4, warm: { first: 10, need: 8 } });
  const c = build(G.ci), k = rivalK(); planTasks();
  c.rocks = c.rocks.filter((r) => !Object.keys(TK.at).some((j) => r[0] > gateS(+j) - 75 && r[0] < gateS(+j) + 45));   /* no road rock on the depot, the gap or its landing */
  try { session.raced = +(sessionStorage.getItem('focus-run-raced') || 0); } catch (e) { session.raced = 0; }
  R = RL.race({ look: look({ pylons: false,   /* real rocks (library model game-rock-2) on every course, never road posts */ track: '/pics/game-race-tex-track.webp', kerb: '/pics/game-race-tex-kerb.webp', finishPic: '/pics/game-race-finish-arch.webp',
      skies: { peak: '/pics/game-race-pano-peak.webp', forest: '/pics/game-race-pano-forest.webp', canyon: '/pics/game-race-pano-canyon.webp', meadow: '/pics/game-race-pano-meadow.webp' } }),
    portals: { pic: '/pics/game-race-portal.webp' }, noTags: true, ahead: 148, openNext: true,   /* gates 152 m apart: the next card opens only after this gate */ bank: 45, gateModel: '/models/game-gate-2.glb', lowTheme: 'meadow',
    racer: { back: '/pics/game-hover-red-back.webp', left: '/pics/game-hover-red-left.webp', right: '/pics/game-hover-red-right.webp', boost: '/pics/game-hover-red-boost.webp', w: 1.9, h: 2.53, shadow: 2.1 }, hover: 0.45, cam: { back: 6.6, up: 2.8 },
    rivals: rivalSet(k),
    box: $('play'), canvas: $('world'), segs: c.segs, themes: THEMES, gates: c.gates, rocks: c.rocks, key: 'focus-run',
    /* no timer on his thinking: two misses close together and the course cruises slower; he can always brake for more time */
    cruiseNow: () => { const base = G.misses >= 2 && performance.now() - G.lastMiss < 25000 ? 12 : P.knobs().cruise, g = R && R.G.list.find((x) => x.q && !x.done);
      return g && !G.acted && g.s - R.P.s < 95 ? Math.min(base, R.P.ice ? 2 : 9) : base; },   /* part 7: gates are closer, so while he is still choosing the craft eases to 9 for the last 95 m (ice adds 7, so 2 + 7 on ice): about the same thinking time as before; he can always brake for more */
    ask, onCard(q, i) { const c2 = G.cur[i], show = () => { S.item(); const card = $('card'); card.dataset.gate = String(i); card.className = c2.q.kind === 'story' || c2.q.q ? 'story' : ''; card.innerHTML = cardHTML(c2.q); lanesShow(c2.q); G.open = true; target = null; G.acted = false; talk(c2.q.say); };   /* he chooses only once he sees this gate's numbers (cold play 12-25: a tap on the last gate's green answer used to steer the next, unseen gate) */
      /* the last gate's answer (and on a miss, its way) stays up long enough to read; the next card waits for it (its portals are far ahead) */
      const wait = G.feedUntil - performance.now(); if (wait > 0) setTimeout(show, wait); else show(); },
    turbo: { bank: true, cap: LP.cap || 2, sec: 1.6, add: 12, safe: 70 }, pushCap: 25, noAutoBoost: true,   /* FIX-CUP: a bend pushes him no harder at turbo speed than at full speed (at 37 m/s the summit bends pushed 11 m/s, more than his 9 m/s steering, so a turbo threw him off the answer he tapped) */ onTurbo, onNone,
    pick: pickGate, skipGate: (i) => !!(TK.t[i] && TK.t[i].state === 'done'), onResult, onPlace, onBump() { say(pick(BONK)); K.sound('game-sfx-stone-1', 0.4); }, onFinish: finish });
  R.pause(true); window.__run.R = R; addGoat();
  G.feel = feel({ R, THREE, LP, LVS, gates: c.gates, spans: SPANS, crystals: SG - 1, fields: [EDGE[0] - 20, EDGE[1]], stageNow: () => LVS.stage, cap: () => LP.cap, load: R.ctx.load, say, banner, sound: (n, v) => K.sound(n, v), missionShow }); window.__run.feel = G.feel.F;
  setInterval(() => { if (!R) return; $('place').textContent = ord(R.P.place); $('place').className = 'p' + R.P.place; rubber(); }, 300);
  /* REV-G-CART-10 (racing after a stop): a pause (the depot, the ditch, How to do it, Pause) lets go of every held key in the race loop. A key
     he still holds down comes back at once when the race runs again (not only after the keyboard's repeat, and never with the race still waiting) */
  const PHYS = new Set(), GAS = ['Space', 'ArrowUp', 'KeyW', 'Numpad8', 'Numpad0'], BRK = ['KeyB', 'ArrowDown', 'KeyS', 'Numpad2', 'NumpadDecimal'];
  addEventListener('keydown', (e) => PHYS.add(e.code), true); addEventListener('keyup', (e) => PHYS.delete(e.code), true); addEventListener('blur', () => PHYS.clear());
  const reheld = () => { if (!R || R.paused || R.P.done || TK.cur || $('paused').className === 'on') return; const h = R.ctx.held;
    if (!h.up && !h.dn && GAS.some((c) => PHYS.has(c))) h.up = 1; else if (!h.dn && !h.up && BRK.some((c) => PHYS.has(c))) h.dn = 1;
    /* REV-G-CART-11 SHOULD-1: 2 s after a stop with no gas held, one plain line and the Gas button pulses (once per stop) */
    if (G.regas) { if (h.up || h.dn) G.regas = 0; else if (performance.now() - G.regas > 2000) { G.regas = 0; const touch = matchMedia('(pointer: coarse)').matches || innerWidth < 600, line = touch ? 'Hold Gas to go.' : 'Hold Space to go.';
      say(line); talk(line); const g = $('gas'); if (g) { g.classList.remove('nudge'); void g.offsetWidth; g.classList.add('nudge'); setTimeout(() => g.classList.remove('nudge'), 2600); } } } };
  let tf = performance.now(); (function tick() { reheld(); const now = performance.now(), ms = now - tf, dt = ms > 1500 ? 0 : Math.min(0.25, ms / 1000); tf = now;   /* REV-G-CART-10 (slow frames): the same step as the race loop, so on a slow Chromebook steering and the depot brake never run ahead of the sled */ steerTick(dt); taskTick(dt); goatTick(); if (G.feel && !R.paused) G.feel.frame(dt); requestAnimationFrame(tick); })();
  countdown(() => { R.pause(false); session.go(); G.started = true; const c0 = COURSES[G.ci]; setTimeout(() => { banner('<b>' + esc(c0.say) + '</b>'); }, 300); });
}

/* ---------- YEAR-LONG LEVELS, part 2: the rivals, the level's own race, turbo, pedals, Pause ---------- */
function rivalSet(k) {
  const L = [{ name: 'Max', pic: '/pics/game-hover-green-back.webp', base: 0.95 }, { name: 'Eli', pic: '/pics/game-hover-yellow-back.webp', base: 1.0 }, { name: 'Sam', pic: '/pics/game-hover-blue-back.webp', base: 1.04 }];
  if (LP.champ) L[2].base = 1.09;   /* T4: Sam the Champ is faster */
  return L.map((r) => Object.assign(r, { pace: r.base * k }));
}
const LVS = { cones: 0, crates: 0, cleared: 0, top: 0, stage: 0, medals: [false, false, false], said: [false, false, false] };
function samOf() { return R ? R.ctx.rivals.find((x) => x.name === 'Sam') : null; }
function medal(k) { if (LVS.medals[k]) return; LVS.medals[k] = true; setTimeout(() => { banner('<b>Medal: ' + esc(STAGES[k].name) + '!</b>'); K.sound('game-sfx-crystal', 0.6); }, 900); missionShow(); }
function levelRight(q, i) {
  const st = stageOfGate(i == null ? 0 : i);
  if (st === 0 && LVS.crates < GOAL) { LVS.crates++; setTimeout(() => say('Crate packed! ' + LVS.crates + ' of ' + GOAL + '.'), 700); if (LVS.crates === GOAL) medal(0); }
  if (st === 2) { LVS.top++; missionShow(); }   /* FIX-CUP 2: summit gates right (the Cup needs 4 of the 5) */
  if (st === 1 && q.kind === 'jump') { LVS.cleared++; missionShow(); setTimeout(() => say('Ditch jumped! ' + Math.min(LVS.cleared, GOAL) + ' of ' + GOAL + '.'), 700); if (LVS.cleared === GOAL) medal(1); }
  else if (st === 1) clearRocks();   /* every right answer in the canyon clears the next rockslide; it never touches his answers */
  if (st === 2 && (R.P.bank || 0) < LP.cap && !(G.run > 0 && G.run % 2 === 0)) { R.P.bank = (R.P.bank || 0) + 1; setTimeout(() => banner('<b>Turbo saved!</b> ' + (innerWidth < 600 ? 'Tap Turbo' : 'Press T') + ' on a straight.'), 500); }
  if (LP.twins && q.kind === 'dbl') { const tw = R.ctx.rivals.filter((r) => r.s > R.P.s - 5 && r.s - R.P.s < 110);   /* T2: a right doubling gate slows the rivals just ahead */
    tw.forEach((r) => { r.slow = 2.4; }); if (tw.length) setTimeout(() => say('Double! The racers ahead slow down.'), 1200); }
  if (LP.champ && q.kind === 'more' && (R.P.bank || 0) < LP.cap) { R.P.bank = (R.P.bank || 0) + 1; setTimeout(() => banner('<b>One more group, one more turbo!</b>'), 600); }   /* T4: the skill's own reward */
}
function clearRocks() {   /* the next rock field ahead is cleared (a puff where each rock stood, then it is gone) */
  const X = R.ctx, RK = X.ROCKS || [], s0 = R.P.s, idx = []; const nx = RK.filter((r) => !r.hit && r.s > s0 + 25 && r.s < EDGE[1]).reduce((m, r) => Math.min(m, r.s), Infinity);   /* the next rockslide in the canyon */
  RK.forEach((r, i) => { if (!r.hit && r.s >= nx && r.s < nx + 60) idx.push(i); });
  if (!idx.length) return;   idx.forEach((i) => { const r = RK[i]; r.hit = true; if (X.F && X.F.spray) X.F.spray(X.pt(r.s, r.off, 0.4), 1, 14); });
  X.scene.traverse((m) => { if (m.isInstancedMesh && m.instanceMatrix.count === RK.length) { const z = m.matrixWorld.clone().makeScale(0, 0, 0); idx.forEach((i) => m.setMatrixAt(i, z)); m.instanceMatrix.needsUpdate = true; } });
  LVS.cleared++; missionShow(); setTimeout(() => say('Rockslide cleared! ' + Math.min(LVS.cleared, GOAL) + ' of ' + GOAL + '.'), 700); if (LVS.cleared === GOAL) medal(1);
}
/* ---------- G-CART DEPTH (2026-12-25; GAME-DEPTH-AUDIT Downhill row, GAME-FEATURE-CATALOG 001 002 017 019 032 047 053): two new
   things to do, each run by the times fact, each in place of one gate of its stage (so a race still has 15 facts and the stage goals stay):
     LOAD THE SLED (stage 1, gate 3 or 4): a wooden depot deck on the road, crates beside it. He holds Brake and stops on it. The hut needs p crates and a row
       holds b: he loads rows of b crates on the sled (no running total) and taps Done. Right: the crate is packed (stage goal).
       Wrong: he sees what he loaded and fixes it (the miss is scored once; the fact comes back as a gate).
     JUMP THE GAP (stage 2, gate 7, 8 or 9): he stops at the edge of a deep rock ditch marked a × b = ?. He types the answer (keys or the
       number pad on screen) and taps Jump: HIS number sets how far he jumps. a × b lands him on the wooden landing; less drops him in
       the ditch (he climbs out), more is a hard landing past it. REV-G-CART-9 MUST-1: no counter he can stop by counting clicks; only
       a number he gives is scored. After a miss the card shows the count (b, 2b, ... a × b) as the model. Right counts toward the canyon goal.
   No clock runs on his thinking: the race (rivals too) waits at the depot and at the edge. Riding past the depot or Skip costs at least
   what a wrong answer costs, and the fact comes back. Test hooks: ?sled=2..3&jump=6..8 fix the places. */
const TK = { at: {}, t: {}, cur: null };
function planTasks() { TK.at = {}; TK.t = {}; TK.cur = null; const sq = +Q.get('sled'), jq = +Q.get('jump');
  TK.at[sq >= 2 && sq <= 3 ? sq : 2 + Math.floor(Math.random() * 2)] = 'sled'; TK.at[jq >= SG + 1 && jq <= SG + 3 ? jq : SG + 1 + Math.floor(Math.random() * 3)] = 'jump'; }
function taskFact(i) {
  let { fi, re } = pickFact(i), it = B.item(LV.id, fi);
  if (Math.min(it.a, it.b) < 2) {   /* 0 or 1 crates a row is no load and no jump: this one comes back as a gate, the task takes a fact from 2 up */
    G.back.push({ fi, at: i + 1, idle: !re }); const ok = []; for (let k = 0; k < LV.count; k++) { const x = B.item(LV.id, k); if (Math.min(x.a, x.b) >= 2 && !x.review && G.last.indexOf(k) < 0) ok.push(k); }
    if (ok.length) { fi = pick(ok); re = false; it = B.item(LV.id, fi); } }
  const by = LP.by || [], size = by.indexOf(it.b) >= 0 || by.indexOf(it.a) < 0 ? it.b : it.a;   /* count by the level's own number when the fact has it */
  return { fi, re, it, p: it.a * it.b, size, groups: size === it.b ? it.a : it.b };
}
function strip(s0, s1, half, url, col, up) {   /* a flat piece of road (library texture) from s0 to s1, following the bends */
  const X = R.ctx, pos = [], uv = [], idx = [], n = Math.max(2, Math.ceil(s1 - s0));
  for (let k = 0; k <= n; k++) { const s = s0 + (s1 - s0) * k / n, a = X.pt(s, -half, up); pos.push(a.x, a.y, a.z); const b = X.pt(s, half, up); pos.push(b.x, b.y, b.z);   /* read each point at once: pt may hand back one shared vector */ uv.push(0, k / 4, 2, k / 4); if (k) { const j = (k - 1) * 2; idx.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const t = X.tex(url); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, color: col || 0xffffff, roughness: 0.9, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })); X.scene.add(m); return m;
}
function taskProps(T) { const X = R.ctx, RD = 6.2;
  const put = (url, list, fit) => X.load(url).then((m) => { if (!m) return; m.traverse((c) => { if (/chute|cord/i.test(c.name)) c.visible = false; });
    list.forEach(([s, off, rot]) => { const c = m.clone(), p = X.pt(s, off, 0); c.position.copy(p); c.rotation.y = X.C.at(s).h + (rot || 0); c.scale.setScalar(fit); X.scene.add(c); }); });
  if (T.kind === 'sled') { strip(T.z0, T.z1, RD - 0.4, '/pics/game-tex-planks.webp', 0xffd970, 0.14);
    put('/models/game-crate-chute-2.glb', [[T.z1 - 4, RD + 1.6], [T.z1 - 1.5, RD + 1.6, 0.4], [T.z1 - 2.8, RD + 3.2, 0.9], [T.z1 - 10, -RD - 1.8, 0.2]], 1.3); }
  else { strip(T.lip, T.lip + T.gap, RD + 1.5, '/pics/game-tex-cliffrock.webp', 0x3a3029, 0.16); strip(T.lip + T.gap + 2, T.lip + T.gap + 12, RD - 0.6, '/pics/game-tex-planks.webp', 0xffd970, 0.14);
    put('/models/game-plank-2.glb', [[T.lip - 0.6, 0, Math.PI / 2], [T.lip + T.gap + 0.6, 0, Math.PI / 2]], 2.2); }
}
function taskArm(i) { if (TK.t[i] || !R) return; const kind = TK.at[i], f = taskFact(i), s = gateS(i);
  const T = TK.t[i] = Object.assign({ i, kind, state: 'ahead', n: 0, c: 0, acc: 0, tries: 0, wait: 0 }, f);
  if (kind === 'sled') { T.z0 = s - 40; T.z1 = s - 8; } else { T.lip = s - 22; T.gap = 14; }
  taskProps(T); G.asked.push({ i, fi: f.fi, kind, card: kind === 'sled' ? 'Load ' + f.p + ' crates. Each row holds ' + f.size + '.' : 'Jump the ditch: ' + f.groups + ' × ' + f.size + ' = ?' });
  banner('<b>' + (kind === 'sled' ? 'The depot is ahead! Hold Brake. Stop by the crates.' : 'A deep ditch is ahead! You stop at the edge.') + '</b>', 2800);
  talk(kind === 'sled' ? 'The depot is ahead. Hold Brake. Stop by the crates.' : 'A deep ditch is ahead. You stop at the edge.');
}
function taskTick(dt) { if (!R || !G.started || R.P.done) return; const P0 = R.P, over = $('paused').className === 'on';
  Object.keys(TK.t).forEach((k) => { const T = TK.t[k]; if (T.state === 'done') return;
    if (T.kind === 'sled' && T.state === 'ahead' && !R.paused) {
      if (R.ctx.held.dn && P0.s > T.z0 - 34 && P0.s < T.z1) P0.v = Math.max(P0.s < T.z0 ? 5 : 0, P0.v - 15 * dt);   /* his brake stops him on the gold (before it he rolls slowly up to it) */
      if (P0.s >= T.z0 - 2 && P0.s <= T.z1 && P0.v < 4.5) taskOpen(T); else if (P0.s > T.z1 + 1) rodePast(T); }
    else if (T.kind === 'jump' && T.state === 'ahead' && !R.paused && P0.s >= T.lip - 3) { P0.v = 0; taskOpen(T); }
    else if (T.state === 'load' || T.state === 'aim') { if (over) return; T.wait += dt;
      if (T.wait > 16) { T.wait = 0; talk(T.state === 'load' ? 'Load ' + T.p + ' crates. Each row holds ' + T.size + '.' : 'Type the answer to ' + T.groups + ' times ' + T.size + '. Then tap Jump.'); } }
    else if (T.state === 'air' && !R.paused) { if (P0.air) P0.v = T.v0; else if (P0.s > T.lip) taskLand(T); }
  });
}
function crates(n, size) { let h = ''; for (let r = 0; r < n; r++) { h += '<div class="tk-row">'; for (let c = 0; c < size; c++) h += '<img src="/pics/g1y-crate.webp" alt="">'; h += '</div>'; } return h || '<p class="tk-empty">The sled is empty.</p>'; }
function taskOpen(T) { R.pause(true); R.P.v = 0; document.body.classList.add('tk'); TK.cur = T; S.item(); const box = $('task'); box.className = T.kind; T.wait = 0;
  if (T.kind === 'sled') { T.state = 'load'; K.sound('game-sfx-gate', 0.5);
    box.innerHTML = '<p class="tk-q">Load <b>' + T.p + '</b> crates. Each row holds <b>' + T.size + '</b>.</p><div class="tk-sled" id="tkSled" aria-label="The sled">' + crates(0, T.size) + '</div><p class="tk-why" id="tkWhy"></p>' +
      '<div class="tk-btns"><button type="button" id="tkOff">Take a row off<small>−</small></button><button type="button" id="tkAdd">Add a row<small>+</small></button><button type="button" id="tkGo" class="st-go">Done<small>Enter</small></button></div>';
    $('tkAdd').onclick = () => sledAdd(T, 1); $('tkOff').onclick = () => sledAdd(T, -1); $('tkGo').onclick = () => sledDone(T);
    talk('Load ' + T.p + ' crates. Each row holds ' + T.size + '.'); }
  else { T.state = 'aim'; T.typed = ''; K.sound('game-sfx-wind', 0.4);
    box.innerHTML = '<p class="tk-q">Jump the ditch: <b>' + T.groups + '&nbsp;×&nbsp;' + T.size + ' = ?</b></p><p class="tk-sub">Type the answer. Then tap Jump.</p><p class="tk-n"><b id="tkN">?</b></p><p class="tk-why" id="tkWhy"></p>' +
      '<div class="tk-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => '<button type="button" data-d="' + d + '">' + d + '</button>').join('') + '<button type="button" data-d="x" aria-label="Take back">⌫</button></div>' +
      '<div class="tk-btns"><button type="button" id="tkJump" class="st-go">Jump<small>Enter</small></button></div>';
    box.querySelectorAll('.tk-pad button').forEach((b) => { b.onclick = () => jumpType(T, b.dataset.d); }); $('tkJump').onclick = () => jumpGo(T);
    talk('Jump the ditch. ' + T.groups + ' times ' + T.size + '. Type the answer. Then tap Jump.'); }
}
function taskShut(T) { document.body.classList.remove('tk'); $('task').className = 'hide'; $('task').innerHTML = ''; TK.cur = null; if ($('paused').className !== 'on') R.pause(false); G.regas = performance.now(); }
function sledAdd(T, d) { if (T.state !== 'load') return; T.n = Math.max(0, Math.min(T.groups + 4, T.n + d)); $('tkSled').innerHTML = crates(T.n, T.size); K.sound(d > 0 ? 'game-sfx-step' : 'game-sfx-click', 0.4); }
function sledDone(T) { if (T.state !== 'load') return; const why = $('tkWhy');
  if (!T.n) { why.textContent = 'Add a row first.'; return; }
  const ok = T.n === T.groups, got = T.n * T.size;
  if (!T.tries) taskScore(T, ok, got); T.tries++;
  if (ok) { T.state = 'done'; K.sound('game-sfx-crystal', 0.5); setTimeout(() => taskShut(T), 900); $('task').classList.add('ok'); why.textContent = T.groups + ' rows of ' + T.size + ' = ' + T.p + '.'; return; }
  why.innerHTML = 'You loaded ' + T.n + ' rows of ' + T.size + ': ' + T.n + '&nbsp;×&nbsp;' + T.size + ' = ' + got + '. The hut needs ' + T.p + '. ' + (got > T.p ? 'Take a row off.' : 'Add a row.');
  talk('You loaded ' + got + '. The hut needs ' + T.p + '.', 'fix');
  if (T.tries >= 2 || T.stuck) why.innerHTML += ' <b>' + T.groups + '&nbsp;×&nbsp;' + T.size + ' = ' + T.p + '. Load ' + T.groups + ' rows.</b>';   /* the way, after a second miss */
}
function jumpType(T, d) { if (T.state !== 'aim') return; T.typed = d === 'x' ? T.typed.slice(0, -1) : (T.typed + d).replace(/^0+(?=\d)/, '').slice(0, 3);
  $('tkN').textContent = T.typed || '?'; $('tkWhy').textContent = ''; K.sound('game-sfx-click', 0.3); }
function jumpGo(T) { if (T.state !== 'aim') return; if (!T.typed) { $('tkWhy').textContent = 'Type a number first.'; return; }
  T.c = +T.typed; const ok = T.c === T.p; taskScore(T, ok, T.c); T.state = 'air'; taskShut(T);
  const land = ok ? T.lip + T.gap + 6 : T.c < T.p ? T.lip + 3 + (T.gap - 6) * T.c / T.p : T.lip + T.gap + 16 + 4 * Math.min(3, (T.c - T.p) / T.size);
  const P0 = R.P; T.v0 = Math.max(4, (land - P0.s) / 0.9); P0.air = true; P0.vy = 10.8; P0.v = T.v0; K.sound('sfx-whoosh-2', 0.6);   /* 0.9 s in the air at a fixed speed: his number sets where he lands */
}
function taskLand(T) { const P0 = R.P, X = R.ctx, it = T.it; T.state = 'done';
  if (X.F && X.F.spray) X.F.spray(X.pt(P0.s, P0.off, 0.3), 1, T.c === T.p ? 12 : 22);
  const ok = T.c === T.p, model = Array.from({ length: T.groups }, (x, k) => (k + 1) * T.size).join(', '), card = $('card'), fact = T.groups + '&nbsp;×&nbsp;' + T.size + ' = ' + T.p;   /* what happened stays on the card like a gate's answer (the next card waits for it) */
  if (ok) { P0.v = 18; K.sound('game-sfx-crystal', 0.5); card.innerHTML = '<b>' + fact + '</b><small>' + pick(['Right on the landing!', 'A clean landing!', 'Over the ditch!']) + '</small>'; }
  else if (T.c < T.p) { P0.v = 2; P0.skid = 1.6; P0.wob = 1.6; K.sound('game-sfx-soft-miss', 0.5); card.innerHTML = '<b>' + fact + '</b><small>Short. You jumped ' + T.c + '. Count by ' + T.size + ': ' + model + '. Climb out!</small>'; }
  else { P0.v = 14; lose(0.6, 1.3); X.cam && X.cam.shake && X.cam.shake(0.45); K.sound('game-sfx-stone-1', 0.5); card.innerHTML = '<b>' + fact + '</b><small>Too far. You jumped ' + T.c + '. Count by ' + T.size + ': ' + model + '.</small>'; }
  card.dataset.gate = String(T.i); card.className = ok ? 'ok' : 'why'; G.feedUntil = performance.now() + (ok ? 1500 : 3600);
  setTimeout(() => { if (card.dataset.gate === String(T.i)) card.className = 'hide'; }, ok ? 1500 : 3600);
  if (!ok) { talk(it.a + ' times ' + it.b + ' is ' + T.p + '.', 'fix'); if (T.stuck) setTimeout(() => howTo(it, true), 1800); }
}
function rodePast(T) { T.state = 'done'; lose(0.6, 1.3); G.idle = (G.idle || 0) + 1; G.run = 0; G.back.push({ fi: T.fi, at: T.i + 2, idle: true });
  say('You rode past the depot. No crates. This one comes back.'); $('gates').textContent = (T.i + 1) + ' of ' + N; }
function taskSkip(T) { T.state = 'done'; G.idle = (G.idle || 0) + 1; G.run = 0; G.back.push({ fi: T.fi, at: T.i + 2, idle: true }); taskShut(T);
  if (T.kind === 'jump') { R.P.v = 3; R.P.skid = 1.6; R.P.wob = 1.6; say('You climb down and up the ditch. This one comes back.'); }
  else { lose(0.6, 1.3); say('No crates this time. This one comes back.'); }
  $('gates').textContent = (T.i + 1) + ' of ' + N; }
function taskKey(e, down) { const T = TK.cur, c = e.code; if (!T) return false; let used = true;
  if (T.kind === 'sled') { if (!down) return false;
    if (/^(NumpadAdd|Equal|KeyL|ArrowUp|ArrowRight)$/.test(c)) sledAdd(T, 1); else if (/^(NumpadSubtract|Minus|Backspace|ArrowDown|ArrowLeft)$/.test(c)) sledAdd(T, -1);
    else if (/^(Enter|NumpadEnter)$/.test(c)) { const a = document.activeElement; if (!(a && a.tagName === 'BUTTON') || a.closest('#task')) sledDone(T); else used = false; } else used = false; }   /* REV-G-CART-10: Enter after a mouse click on Add a row is Done, not one more row */
  else { if (!down) return /^(KeyJ|Space|Enter|NumpadEnter|Backspace|Digit\d|Numpad\d)$/.test(c) && (e.preventDefault(), e.stopImmediatePropagation(), true);
    const m = /^(?:Digit|Numpad)(\d)$/.exec(c); if (m) jumpType(T, m[1]); else if (c === 'Backspace') jumpType(T, 'x');
    else if (/^(KeyJ|Space|Enter|NumpadEnter)$/.test(c)) { if (c.indexOf('Enter') >= 0 && document.activeElement && document.activeElement.tagName === 'BUTTON' && !document.activeElement.closest('#task')) used = false; else if (!e.repeat) jumpGo(T); }   /* REV-G-CART-10 MUST: Enter after a mouse click on a pad digit jumps; it never types that digit again (18 became 188) */ else used = false; }
  if (used) { e.preventDefault(); e.stopImmediatePropagation(); } return used;
}
function taskScore(T, ok, chose) { const it = T.it, el = document.querySelector('#task .st-go');
  G.log.push({ gate: T.i, fact: it.a + 'x' + it.b, kind: T.kind, chose, lane: -1, ok, retry: T.re });
  try { F.note(it, ok, ok ? null : { v: chose, why: '', kind: T.kind === 'jump' ? (chose < T.p ? 'jump: short' : 'jump: too far') : (chose > T.p ? 'load: too many rows' : 'load: too few rows') }); } catch (e) {}   /* REV-G-CART-9 SHOULD-3: the teacher's record names the slip */
  const res = P.answer(ok) || {};
  if (ok) { G.right++; if (!T.re) G.first++; if (T.re) G.fixed.push(it.a + ' × ' + it.b); G.run = T.re ? 0 : G.run + 1;
    S.right(el, { what: T.kind === 'sled' ? 'the load' : 'the jump' }); K.music.level(S.streak); levelRight({ kind: T.kind, it, p: T.p }, T.i);
    if (!T.re && G.run > 0 && G.run % 2 === 0 && (R.P.bank || 0) < LP.cap) { R.P.bank = (R.P.bank || 0) + 1; setTimeout(() => banner('<b>Turbo saved!</b> ' + (innerWidth < 600 ? 'Tap Turbo' : 'Press T') + ' on a straight.'), 1500); } }
  else { G.misses++; G.lastMiss = performance.now(); G.run = 0; G.back.push({ fi: T.fi, at: T.i + 3 }); S.wrong(el);
    const key = it.a + 'x' + it.b; G.missed[key] = (G.missed[key] || 0) + 1; T.stuck = !!res.stuck || G.missed[key] === 2; }
  $('gates').textContent = (T.i + 1) + ' of ' + N; S.filled = Math.min(N, G.right); S.redraw && S.redraw();
}
function beatSam() { const sam = samOf(); return !!sam && R.P.s >= sam.s; }
function topOK() { return LVS.top >= GOAL; }   /* FIX-CUP 2 (REV-G-CART-6 MUST-C2): the Summit medal and the Cup need 4 of the 5 summit gates right, not only first place */
function missionShow() { const el = $('mission'); if (!el) return; const st = LVS.stage, S0 = STAGES[st];
  let t = 'Stage ' + (st + 1) + ' of 3: ' + S0.name + '. ';
  if (st === 0) t += 'Crates ' + LVS.crates + ' of ' + GOAL + ' · crystals ' + LVS.cones;
  else if (st === 1) t += 'Rockslides cleared ' + Math.min(LVS.cleared, GOAL) + ' of ' + GOAL;
  else { const sam = samOf(), d = sam ? Math.round(sam.s - R.P.s) : 0; t += 'Right ' + Math.min(LVS.top, GOAL) + ' of ' + GOAL + ' · '; t += !sam ? 'Beat Sam.' : d > 0 ? 'Sam is ' + d + ' m ahead' : d === 0 ? 'Side by side with Sam!' : 'You lead Sam by ' + (-d) + ' m!'; }
  el.textContent = t; el.className = LVS.medals[st] || (st === 2 && beatSam() && topOK()) ? 'done' : ''; }
function stageTick() { if (!R || !G.started) return; const st = stageAt(R.P.s);
  if (st !== LVS.stage) { LVS.stage = st; K.sound('game-jingle-chapter', 0.35);
    if (st === 2) { const sam = samOf(); if (sam) { sam.s = R.P.s + 3; sam.v = Math.max(R.P.v || 0, 15); sam.summit = SAMV() / 17; sam.kick = 0; sam.slow = 0;   /* part 7: Sam the Champ waits at the summit line and starts level with him (no head start), then holds one fixed pace a little under full speed; he wins only by racing: full speed, no bumps, turbos he earned */
      setTimeout(() => say('We start side by side. Race you to the finish!', 'Sam'), 2600); } } }
  if (!LVS.said[st]) { LVS.said[st] = true; setTimeout(() => banner('<b>' + esc(STAGES[st].intro) + '</b>', 2800, 'stage'), st ? 300 : 1800); }
  missionShow(); }
/* part 7: Sam has turbos of his own, 1.6 s each like his, fired at fixed places on the course, never because of where he is */
const SAMV = () => 25,   /* FIX-CUP: Sam rides the same craft as he does: full speed (25) and his own turbos; he never bumps a rock, so only turbos earned by right answers beat him */ SAMT = () => (LP.champ ? [gateS(N - 5) - 60, gateS(N - 2) - 60] : [gateS(N - 3) - 60]);
function samTurbo() { const sam = samOf(); if (!sam || !sam.summit) return; sam.fired = sam.fired || 0; const at = SAMT()[sam.fired];
  if (at != null && sam.s >= at) { sam.fired++; sam.kick = 1.6; if (Math.abs(sam.s - R.P.s) < 120) say('Sam fires his turbo!', 'Sam'); } }
function twinsAhead() { return R ? R.ctx.rivals.filter((x) => (x.name === 'Max' || x.name === 'Eli') && x.s > R.P.s).length : 2; }
setInterval(() => { if (!R || R.paused || R.P.done || !G.started) return;
  stageTick();
  if (LVS.stage === 2) samTurbo();
  missionShow(); }, 1000);
function onTurbo(lvl) { banner('<b>' + (lvl === 2 ? 'DOUBLE TURBO!' : 'TURBO!') + '</b>'); K.sound('sfx-whoosh-2', 0.6);
  if (!still() && R.ctx.F.sparks) R.ctx.F.sparks(R.ctx.pt(R.P.s + 2, R.P.off, 1.2), 30 * lvl, 0xffc23a); }
function onNone(i) { lose(0.5, 1.3); G.open = false; G.idle = (G.idle || 0) + 1; G.run = 0;   /* passed beside every portal: no engine skid here, so 0.8 x 0.75 at once, the same as a wrong one */
  const c = G.cur[i]; if (c) G.back.push({ fi: c.fi, at: i + 2, idle: true }); const cd = $('card'); cd.className = 'hide'; $('lanes').className = 'hide'; }
/* the pedals and keys (Meir 2:47 PM): Space HELD = gas, B = brake, T or Enter = fire a saved turbo, J = jump, P or Escape = Pause.
   The shared loop's own pedals are for flight only, so the cart sets its held faster/slower itself; ↑ ↓ still work too. */
let pausedAt = 0;
function setPause(on) { if (!R || R.P.done || !G.started) return; R.pause(on || !!TK.cur);   /* the depot and the gap keep the race waiting after Go on */ $('paused').className = on ? 'on' : '';
  if (on) { pausedAt = performance.now(); session.pause(); try { speechSynthesis.cancel(); } catch (e) {} $('goon').focus(); }
  else { G.feedUntil += performance.now() - pausedAt; session.go(); $('goon').blur(); try { R.ctx.renderer.domElement.focus(); } catch (e) {} } }
function fireT() { if (!R || R.paused) return; if (!R.fireTurbo()) say(R.P.bank > 0 ? 'Turbo is on. Wait a moment.' : 'Get 2 right in a row to save a turbo.'); }
addEventListener('keydown', (e) => {
  if (!R || !G.started || e.ctrlKey || e.metaKey || e.altKey) return; const c = e.code;
  if (c === 'KeyP' || c === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) setPause($('paused').className !== 'on'); return; }   /* by the Pause screen, not the race: at the depot or the ditch the race already waits */
  if (TK.cur && $('paused').className !== 'on' && taskKey(e, true)) return;
  if (R.paused) return;
  if (/^(ArrowLeft|ArrowRight|KeyA|KeyD|Numpad4|Numpad6)$/.test(c)) G.acted = true;
  if (c === 'Space' || c === 'Numpad0') { e.preventDefault(); e.stopImmediatePropagation(); R.ctx.held.up = 1; R.ctx.held.dn = 0; return; }
  if (c === 'KeyB' || c === 'NumpadDecimal') { e.preventDefault(); e.stopImmediatePropagation(); R.ctx.held.dn = 1; R.ctx.held.up = 0; return; }
  if (c === 'KeyT' || c === 'NumpadAdd' || (c === 'Enter' && !(document.activeElement && document.activeElement.tagName === 'BUTTON'))) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) fireT(); return; }
  if (c === 'KeyJ' && !e.repeat) { e.preventDefault(); dispatchEvent(new KeyboardEvent('keydown', { code: 'Numpad5', key: '5', bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code: 'Numpad5', key: '5', bubbles: true })); }
}, true);
addEventListener('keyup', (e) => { if (!R) return; const c = e.code; if (TK.cur && taskKey(e, false)) return;
  if (c === 'Space' || c === 'Numpad0') { e.stopImmediatePropagation(); R.ctx.held.up = 0; } if (c === 'KeyB' || c === 'NumpadDecimal') { e.stopImmediatePropagation(); R.ctx.held.dn = 0; } }, true);
$('play').addEventListener('pointerdown', (e) => { const r = e.currentTarget.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width; if (fx < 0.4 || fx > 0.6) G.acted = true; }, true);
$('lanes').addEventListener('pointerdown', () => { if (G.open) G.acted = true; }, true);
const hold = (id, up) => { const b = $(id); const on = (e) => { e.preventDefault(); if (!R || R.paused) return; R.ctx.held[up ? 'up' : 'dn'] = 1; R.ctx.held[up ? 'dn' : 'up'] = 0; b.classList.add('held'); },
  off = () => { if (R) R.ctx.held[up ? 'up' : 'dn'] = 0; b.classList.remove('held'); };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off); };
hold('gas', true); hold('brake', false);
$('turbo').addEventListener('pointerdown', (e) => { e.preventDefault(); fireT(); });
$('pause').onclick = () => setPause($('paused').className !== 'on'); $('goon').onclick = () => setPause(false); $('skipq').onclick = () => { const T = TK.cur; setPause(false); if (T) taskSkip(T); else if (R) R.skip(); };
if (LP.cap === 3) $('tb').classList.add('tank3');
setInterval(() => { if (!R) return; const b = R.P.bank || 0; [...$('tb').querySelectorAll('i')].forEach((el, j) => el.classList.toggle('on', j < b));
  $('tb').classList.toggle('go', R.P.turbo > 0 && !R.P.turboHeld); $('tb').classList.toggle('wait', !!R.P.turboHeld); $('turbo').classList.toggle('off', !b); }, 150);

/* ---------- go ---------- */
S.mount({ grower: { label: 'Gates', slots: N }, key: 'focus-cart', lesson: false });
$('hud').innerHTML = S.hud(); S.wire && S.wire();
window.__run = { G, STEPS, P: () => P, R: null, session, steerTo: (k) => { target = k; }, courses: COURSES, build, LP, LVS, setPause, fair: { rubber, stageTick, banner, edge: EDGE, samv: () => SAMV(), onResult, onNone, topOK, lvs: LVS, endCard, n: N }, tasks: TK };
if (!LV) chooser();
else if (prefs.steer === false && Q.get('go') !== '1') location.replace('classic.html' + location.search);
else { G.ci = courseNow(); if (Q.get('go') === '1') { K.music.play('game-music-play'); begin(); } else startCard(); }
/* the help while the page cannot hear the keys (opened inside a viewer): one tap on the game fixes it */
setInterval(() => { const h = $('help'); if (!h || !G.started) return; h.style.opacity = !document.hasFocus() ? 1 : 0; }, 500);
