/* Kriyah Kingdom 2.0, The Royal Journey: ROYAL FLIGHT (Lane C; docs/kriah/KRIYAH-2-ROYAL-JOURNEY.md sections 4 and 7; docs/kriah/ROYAL-BOARD.md).
   He flies toward his chapter's land. Big open scrolls (Dot's kk-scroll-open, the same scroll A reads on) unroll in the air, each
   with one large live Hebrew letter. The goal stays at the top:
   "Fly through Beis". He steers his gold ring onto the scroll and flies through it (a tap sends the ring flying there). Right: gold sparks, a faster glide, the next sign.
   Not yet: the flight stops, a calm card shows the letter he chose beside the one he was asked for (memory pictures, what is different),
   then a fresh sign with the same letter in a new place. The last sign opens the fortress gate: he flies in.
   RECOGNITION ONLY: every attempt is mode 'recognize', verifiedBy 'none'. It never counts as reading aloud (board: shared contract).
   The module never saves: it sends each attempt to opts.onAttempt; A saves and resumes (opts.startAt).
   Read-only use of the 1.0 engine: KriahCourse (course.js), KriahPegs (pegs.js), KriahSound (kksound.js). Nothing here edits them.
   Pictures: Dot's library art only (each land's kk-land-<id>-1/-2 and gate, kk-scroll-open, the abp- memory pictures). Nothing is written on the land.
   The Hebrew is live text. Only sparks are drawn in code.

   API
     RoyalFlight.play(host, opts) -> controller {stop(), state, meter()}
       opts.items      engine 'pick' items [{show:'א   בּ', kind:'pick', ask, say, answer, id}] (from A), or
       opts.lesson     a course lesson index: the flight makes its own items from KriahCourse (its letters and the ones before)
       opts.gates      how many signs (default 8)            opts.startAt  resume at this sign (default 0)
       opts.reader     syntheticReaderKey                    opts.teach    show "Your signs today" first (default true)
       opts.calm       reduced motion (also on with prefers-reduced-motion)   opts.voice  plain English lines only, never a letter name (voice rule)
       opts.replay     mode 'replay' (writes no mastery)     opts.art      folder of the library pictures (default ../../art/)
       opts.history    the attempt events A saved for this flight (a resumed flight counts them in its end summary)
       opts.onAttempt(event, info)   event = {syntheticReaderKey, skillId, itemId, mode, aidUsed, verifiedBy, result, version, at}
                                     info  = {gate, of, letter, chose, retry, ms, firstTry}
       opts.onEnd(summary)           summary = {gates, right, firstTry, byLetter, reteach: [letters missed twice], ms, taps}
     RoyalFlight.itemsFor(lessonIndex, n, seed) -> the items the flight would make (tests, A) */
(function(root){
'use strict';
const VERSION = 'royal-flight-1';
const ART0 = (function(){ try { return new URL('../../art/', document.currentScript.src).href; } catch(e) { return '../../art/'; } })();   // the library pictures, beside the site's own art/ folder
const C = () => root.KriahCourse, PG = () => root.KriahPegs, SND = n => { try { root.KriahSound && root.KriahSound[n] && root.KriahSound[n](); } catch(e) {} };
const HEB = /[\u05D0-\u05EA]/;
/* praise that names what he did: the site's own lines (quest.js GATE 12-22 CHIZUK; VOICE-LINES.md cheer-*), never twice in a row */
const CHEER = {
  fixed: ['You fixed it!', 'You stuck with it, and you got it!', 'That one was hard. Not anymore!', 'See? You can do hard things!', 'You did not give up!'],
  twin:  ['The look-alike did not fool you!', 'Sharp eyes!', 'You saw the difference!', 'You knew which one it was!'],
  fast:  ['Yes!', 'Fast and right!', 'Strong!', 'Like a prince!', 'Beautiful!', 'Quick as a royal runner!'],
  plain: ['Right!', 'Good!', 'You got it!', 'Yes, keep going!', 'That is it!', 'Look at you go!', 'You are getting stronger!'],
  three: ['Three in a row!', 'Three in a row! Keep it going!'], five: ['Five in a row! You are on a roll!'] };

/* ---------- pure data (no drawing) ---------- */
function rng(seed){ let h = 2166136261; for (const ch of String(seed)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; }; }
const isLetter = x => { const K = C(); return K && K.NAME[x] && K.V[x] !== undefined; };
const nameOf = x => (C() && C().NAME[x]) || x;
const HEBX = /[\u0590-\u05FF]/;
const nameIt = it => { const n = nameOf(it.answer); return HEBX.test(n) && it.say && !HEBX.test(it.say) ? it.say : n; };   // a sign with no letter name (a vowel) uses its item's own name
/* what makes this letter different, in the course's own words (its lesson hooks and look-alike lines): "Beis has a corner." */
const SHAPE = {'א': 'Alef has a slanted line in the middle.', 'ו': 'Vov is one straight line with a small head.'};   // only where the course has no line of its own
function shapeLine(x){
  const K = C(); if (!K) return ''; const n = K.NAME[x]; if (!n) return '';
  const pool = []; (K.TWINS || []).forEach(t => pool.push(t[2] || '')); (K.SEQ || []).forEach(s => pool.push(s.hook || ''));
  const re = new RegExp('(^|[.!?]\\s*)(' + n + ' (has|is|wears|bows)[^.!?]*[.!?])');
  for (const s of pool) { const m = String(s).match(re); if (m) return m[2]; }
  return SHAPE[x] || ''; }
function peg(x){ const p = PG() && PG().letters && PG().letters[x]; return p ? {pic: p.pic, word: p.word, line: p.line} : null; }
function itemsFor(i, n, seed){
  const K = C(); if (!K) return []; n = n || 8; const R = rng(seed || ('flight|' + i));
  const s = K.SEQ[i] || K.SEQ[0], known = [...K.knownAfter(i)].filter(isLetter), fresh = (s.n || []).filter(isLetter);
  const targets = fresh.length ? fresh : known.slice(-4); if (!targets.length) return [];
  const twinOf = x => { const t = (K.TWINS || []).find(p => (p[0] === x || p[1] === x) && known.includes(p[0]) && known.includes(p[1])); return t ? (t[0] === x ? t[1] : t[0]) : null; };
  const out = []; let last = null, run = 0;
  for (let k = 0; k < n; k++) {
    let x = targets[Math.floor(R() * targets.length)];
    if (x === last && run >= 2 && targets.length > 1) x = targets.find(t => t !== last);   // never 3 in a row the same
    if (k === n - 1 && targets.some(t => !out.some(o => o.answer === t))) x = targets.find(t => !out.some(o => o.answer === t));   // each one at least once
    run = x === last ? run + 1 : 1; last = x;
    const others = known.filter(o => o !== x), tw = twinOf(x), pick = [];
    if (tw) pick.push(tw); targets.filter(t => t !== x && !pick.includes(t)).forEach(t => pick.push(t));
    others.filter(o => !pick.includes(o)).sort(() => R() - .5).forEach(o => pick.push(o));
    const nd = others.length >= 2 && k >= 2 ? 2 : 1, ch = [x].concat(pick.slice(0, nd)).sort(() => R() - .5);
    out.push({show: ch.join('   '), kind: 'pick', ask: 'Which one is ' + nameOf(x) + '?', say: nameOf(x), answer: x, id: 'flight:' + s.id + ':' + k}); }
  return out; }
const choicesOf = it => (Array.isArray(it.choices) && it.choices.length ? it.choices.slice() : String(it.show || '').split(/\s+/)).filter(t => HEB.test(t));
/* places for the shields: a 3 x 2 grid; the right one never stands where it stood last time */
const SPOTS = [[-1, -.45], [0, -.45], [1, -.45], [-1, .5], [0, .5], [1, .5]];
const SPOTS_COL = [[0, -1], [0, 0], [0, 1]];   // a phone held upright: the scrolls stand one above the other, each nearly the screen's width
const SCROLL = 'kk-scroll-open', AS = 1100 / 700;   // A's learning scroll (royal.css .rj-scroll): its writing area is inset 16% 22% 18%
/* each land's own scene (kk-land-<id>-1/-2, Dot's library art) and the blank medallions painted on it: centre x, centre y, radius,
   in the joined picture's pixels (half 2 scaled to half 1's height). Found by colour and shape in the pictures and checked by eye. */
const LANDART = {
  fortress: [[680, 434, 72], [894, 428, 78], [1436, 402, 84], [1700, 386, 92]],
  fortress2: [[540, 368, 78], [938, 354, 80], [1358, 352, 84]],
  letters3: [[768, 332, 66], [1154, 180, 76], [1548, 334, 70]],
  tower: [[1078, 320, 80], [1290, 406, 60], [1506, 302, 80]],   /* the tower's three blank blue banners */
  tower2: [[346, 424, 104], [870, 630, 128], [1570, 410, 92], [1562, 738, 108]],
  tower3: [[796, 322, 122], [1272, 310, 130], [1794, 300, 148]],
  bridge: [[198, 382, 80], [946, 318, 92], [1700, 390, 68]],
  secrets: [[684, 466, 98], [856, 228, 98], [1374, 200, 112], [1604, 464, 114]],
  siddur: [[718, 578, 132], [1202, 236, 140], [1716, 572, 142]],
  chumash: [[468, 558, 114], [986, 216, 128], [1460, 566, 106]]};
const FORT = {id: 'fortress', name: 'The Letter Fortress', pic: 'kk-fortress'};
/* the chapter's land: given by A (a land object or its id), else the course's land for that lesson; one the flight has no scene for flies to the fortress */
function landFor(lesson, given){ const K = C(), L = (K && K.LANDS) || [];
  let l = given && typeof given === 'object' ? given : typeof given === 'string' ? L.find(x => x.id === given) : null;
  if (!l && K && K.SEQ) { const q = K.SEQ[lesson || 0]; l = q && L[q.u]; }
  return l && LANDART[l.id] ? {id: l.id, name: l.name || FORT.name, pic: l.pic || FORT.pic} : FORT; }
/* the pictures a chapter's flight needs (A preloads them with the chapter) */
const artFor = (lesson, given) => { const l = landFor(lesson, given); return ['kk-land-' + l.id + '-1', 'kk-land-' + l.id + '-2', l.pic + '-closed', l.pic + '-open', SCROLL]; };
const placeName = l => String(l.name || '').replace(/^The /, '');

function layout(nc, avoid, R, list){
  const SP = list || SPOTS; nc = Math.min(nc, SP.length); const av = [].concat(avoid == null ? [] : avoid), bad = i => av.includes(i) && av.length < SP.length;
  for (let tries = 0; tries < 40; tries++) {
    const idx = SP.map((_, i) => i).sort(() => R() - .5).slice(0, nc);
    const xs = idx.map(i => SP[i][0]); if (SP === SPOTS_COL) { if (bad(idx[0]) && tries < 30) continue; return idx; } if (nc > 1 && new Set(xs).size < nc && tries < 30) continue;   // apart side to side when it can
    if (bad(idx[0])) continue; return idx; }
  return SP.map((_, i) => i).slice(0, nc); }

/* ---------- the flight ---------- */
function play(host, opts){
  opts = opts || {}; const K = C();
  const RMQ = root.matchMedia ? root.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let calm = !!opts.calm || !!(RMQ && RMQ.matches);
  const onRM = () => { calm = !!opts.calm || !!(RMQ && RMQ.matches); host.classList.toggle('rf-calm', calm); };   // reduced motion switched on or off during the flight
  if (RMQ && RMQ.addEventListener) RMQ.addEventListener('change', onRM);
  /* the flight waits while the page shows a dialog over it (A's grown-ups panel), or the tab is hidden: no approach, no keys, no attempt */
  const paused = () => (typeof opts.paused === 'function' && !!opts.paused()) || document.hidden ||
    [].some.call(document.querySelectorAll('[role="dialog"],[aria-modal="true"],dialog[open]'), d => !host.contains(d) && d.getClientRects().length > 0);
  const art = opts.art || ART0;
  const isL = x => { const KK = C(); return !!(KK && KK.NAME && KK.NAME[x]) && !/[\u05B0-\u05BB\u05C7]/.test(x); };   // a letter (no vowel sign); works on the bundle's engine snapshot too
  const taught = x => { const KK = C(); if (!isL(x) || !KK || !KK.teachOf) return true; const t = KK.teachOf('L:' + x); return t >= 0 && t <= (opts.lesson || 0); };
  /* a novice round asks only for what he has been taught: an engine choice he has not learned yet is swapped for a taught letter (or left out) */
  const clean = it => { const ch = choicesOf(it); if (!ch.length || !ch.every(isL) || ch.every(taught)) return it;
    const pool = [...new Set([].concat(...(opts.items || []).map(choicesOf)).filter(x => isL(x) && taught(x)))];
    const out = []; ch.forEach(x => { if (taught(x)) { if (!out.includes(x)) out.push(x); } else { const y = pool.find(z => !out.includes(z) && !ch.includes(z)); if (y) out.push(y); } });
    if (out.length < 2) { const y = pool.find(z => !out.includes(z)); if (y) out.push(y); }
    return out.length >= 2 && out.includes(it.answer) ? Object.assign({}, it, {show: out.join('   '), choices: out}) : it; };
  const items = (opts.items && opts.items.length ? opts.items : itemsFor(opts.lesson || 0, opts.gates || 8, opts.seed)).slice(0, opts.gates || 99).map(clean);
  const R = rng((opts.seed || 'f') + '|' + (opts.reader || ''));
  const lessonId = K && K.SEQ[opts.lesson || 0] ? K.SEQ[opts.lesson || 0].id : 'flight';
  const targets = [...new Set(items.map(i => i.answer))];
  /* a sign's name for the grown-up: a letter's name, or for a vowel sign the item's own sound ("ah"); null when it has none */
  const sayOf = x => { const n = nameOf(x); if (!HEBX.test(n)) return n; const it = items.find(i => i.answer === x && i.say && !HEBX.test(i.say)); return it ? it.say : null; };
  const isSound = x => HEBX.test(nameOf(x)) && !!sayOf(x);
  const skillOf = it => it.skillId || (K && K.sid ? K.sid(it.answer) : 'L:' + it.answer);
  const st = {gate: Math.min(opts.startAt || 0, items.length), of: items.length, phase: 'teach', p: 0, rx: 0, ry: .1, vx: 0, vy: 0, tx: null, ty: null,
    commit: false, hold: 0, streak: 0, right: 0, firstTry: 0, retry: false, missed: {}, byLetter: {}, taps: 0, t0: Date.now(), qt: 0, speed: 1, spots: null, lastSpot: null, crossK: -1, crossT: 0, endT: 0, cheered: '', pick: -1};
  /* a resumed flight counts what he already flew (opts.history: the attempt events A saved), so the end shows the whole run */
  (opts.history || []).forEach(e => { if (!e || e.version !== VERSION || !e.skillId) return; const hit = items.find(i => skillOf(i) === e.skillId); if (!hit && !/^L:/.test(e.skillId)) return; const x = hit ? hit.answer : e.skillId.slice(2), b = st.byLetter[x] = st.byLetter[x] || {right: 0, firstTry: 0, notyet: 0};
    if (e.result === 'right') { b.right++; st.right++; if (!e.aidUsed) { b.firstTry++; st.firstTry++; } } else { b.notyet++; st.missed[x] = (st.missed[x] || 0) + 1; } });
  /* a resumed flight keeps his place on the challenge ladder: the first-try signs in a row at the end of what he flew */
  (opts.history || []).filter(e => e && e.version === VERSION).forEach(e => { st.streak = e.result === 'right' && !e.aidUsed ? st.streak + 1 : 0; });
  const voice = {on: opts.voice !== false};
  let els = [], press = null;   // the scrolls of one sign; a finger that went down on one
  host.classList.add('rf'); if (calm) host.classList.add('rf-calm');
  host.innerHTML =
    '<canvas class="rf-sky" aria-hidden="true"></canvas><div class="rf-gate" aria-hidden="true"><img alt="" class="rf-g0"><img alt="" class="rf-g1"></div>' +
    '<div class="rf-signs"></div><div class="rf-ring" aria-hidden="true"></div>' +
    '<div class="rf-goal" role="status" aria-live="polite"><span class="rf-ask">Fly through</span><b class="rf-name"></b><span class="rf-gu">Grown-up: say the name.</span>' +
    '<span class="rf-pips" aria-label="signs"></span><span class="rf-dest"></span></div>' +
    '<div class="rf-help"></div><div class="rf-cheer" aria-live="polite"></div><div class="rf-card" role="dialog" aria-modal="false"></div>';
  const $ = s => host.querySelector(s), cv = $('.rf-sky'), cx = cv.getContext('2d'), signs = $('.rf-signs'), ring = $('.rf-ring'), card = $('.rf-card');
  const IMG = {}; const img = n => IMG[n] || (IMG[n] = Object.assign(new Image(), {src: art + n + '.webp'}));
  const LAND = landFor(opts.lesson, opts.land), PLACE = placeName(LAND), PLAQ = LANDART[LAND.id], LA_ = 'kk-land-' + LAND.id + '-1', LB_ = 'kk-land-' + LAND.id + '-2';
  $('.rf-dest').textContent = PLACE; host.dataset.land = LAND.id;
  [LA_, LB_, SCROLL].forEach(img);
  /* a picture that fails (offline copy without it) never stops the flight: after a short wait it flies over a plain sky */
  const artDead = () => [LA_, LB_].some(n => IMG[n].dead) || performance.now() - T_ART > 2500; const T_ART = performance.now();
  [LA_, LB_].forEach(n => { IMG[n].onerror = () => { IMG[n].dead = true; }; });
  $('.rf-g0').src = art + LAND.pic + '-closed.webp'; $('.rf-g1').src = art + LAND.pic + '-open.webp';
  [$('.rf-g0'), $('.rf-g1')].forEach(g => { g.onerror = () => { g.remove(); }; });
  let W = 0, H = 0, DPR = 1, phone = false;
  const size = () => { const r = host.getBoundingClientRect(); W = r.width; H = r.height; DPR = Math.min(1.5, root.devicePixelRatio || 1); cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0); phone = W < 600; geom(); };
  /* where the signs may stand: between the goal and the help line, whatever the window (short, wide, phone turned sideways) */
  const F0 = () => phone ? .75 : .7;
  const helpText = () => phone ? 'Tap the scroll, or slide your finger to move the gold ring.' : 'Move the gold ring onto the scroll: arrows or W A S D. Space flies through. Or tap the scroll.';
  /* sizes: base = a scroll's height when it is close; a scroll is AS times as wide as it is high */
  const G = {cy: 0, sx: 1, sy: 1, base: 168, shear: 0, floor: 96, col: false};
  const spotList = () => G.col ? SPOTS_COL : SPOTS;
  function geom(){ if (!W || !H) return; host.classList.toggle('rf-short', H < 430);
    const goal = host.querySelector('.rf-goal'), hp = host.querySelector('.rf-help'); if (!goal || !hp) return;
    if (hp.textContent && !hp.classList.contains('gone') && hp.textContent !== helpText()) hp.textContent = helpText();   // phone words on a phone, after a resize too
    const top = goal.offsetTop + goal.offsetHeight + 8, bottom = H - (hp.classList.contains('gone') || !hp.textContent ? 8 : H - hp.offsetTop + 8);
    G.top = top; G.bot = bottom;   // the band the scrolls live in: the fly-through zoom never leaves it
    const band = Math.max(60, bottom - top), want = phone ? 150 : 200;
    const col = W < 600 && H > W * 1.25 && band > 300;
    if (col !== G.col) { G.col = col; if (st.spots && els.length) { st.spots = layout(els.length, null, R, spotList()); const ri = els.findIndex(d => d.dataset.letter === (cur() || {}).answer); if (ri > 0) [st.spots[0], st.spots[ri]] = [st.spots[ri], st.spots[0]]; st.swap = null; } }
    if (col) {   /* upright phone: three rows, each scroll nearly the screen's width */
      const gap = 26, sz = Math.max(70, Math.min((band - 2 * gap) / 3, (W - 20) / AS, 210));
      G.sy = sz + gap; G.cy = top + band / 2; G.sx = W * .3; G.base = sz; G.shear = 0; G.floor = sz * .6; ringSize(); return; }
    let sz = Math.min(want, band / 2.1), sx = Math.min(W * (phone ? .3 : .27), 370), shear = 0;
    if (sz >= (phone ? 64 : 76)) { sx = Math.min(sx, W / 2 - sz * AS / 2 - 6); sz = Math.min(sz, (sx - 14) / AS); }
    else {   // too short for two rows: the six places stand in one staggered row (each row half a place apart)
      shear = .53; sx = Math.min(W * .3, 330, (W / 2 - 40) / 1.26); sz = Math.max(48, Math.min(want, band * .92, (.5 * sx - 6) / AS * 1.6)); sx = Math.min(sx, (W / 2 - sz * AS / 2 - 4) / 1.26); }
    const sy = Math.max(1, Math.min((band - sz) / .95, H * (phone ? .17 : .2))), block = .95 * sy + sz;
    G.cy = top + Math.max(0, (band - block) / 2) + sz / 2 + .45 * sy; G.sx = sx; G.sy = sy; G.base = sz; G.shear = shear;
    const F = F0(); G.floor = Math.max(48, Math.min(sz * .62, (shear ? .5 * sx * F / AS * 1.6 : Math.min(F * sy * .95, (F * sx - 8) / AS)) - 4)); ringSize(); }
  function ringSize(){ const r = host.querySelector('.rf-ring'); if (r) { G.ring = Math.round(Math.max(64, Math.min(G.base * .78, 160))); r.style.width = r.style.height = G.ring + 'px'; } }
  size(); root.addEventListener('resize', size);
  const RO = root.ResizeObserver ? new ResizeObserver(() => size()) : null; if (RO) RO.observe(host);
  /* VOICE RULE (1.0 say.js, HoS 2026-12-17): a machine never says a letter's name or any Hebrew. Until the recorded voice
     exists, the grown-up beside him says the name; the browser voice says only plain English lines without names. */
  const NAMES = new Set(Object.values((K && K.NAME) || {}).map(x => String(x).toLowerCase()));
  const say = t => { if (!voice.on || !root.speechSynthesis || /[\u0590-\u05FF]/.test(t) || String(t).toLowerCase().split(/[^a-z]+/).some(w => w && NAMES.has(w))) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .95; speechSynthesis.speak(u); } catch(e) {} };
  const cur = () => items[st.gate];
  const sayGoal = () => { const it = cur(); if (it) say(st.retry ? 'Try that sign again.' : 'Fly through the sign.'); };
  const pips = () => { $('.rf-pips').innerHTML = items.map((_, k) => '<i class="' + (k < st.gate ? 'on' : k === st.gate ? 'now' : '') + '"></i>').join(''); };
  const pegImg = x => { const p = taught(x) && peg(x); return p ? '<img alt="" src="' + art + p.pic + '.webp" onerror="this.remove()">' : ''; };   // never a broken picture, never an untaught letter's picture
  const pegWord = x => { const p = peg(x); return p ? nameOf(x) + '. ' + p.word + '.' : nameOf(x) + '.'; };

  /* where each shield stands and how big (also right when dealt, so a new sign never shows a frame unplaced) */
  function placeSigns(){
    if (st.phase === 'fly' || st.phase === 'cross') els.forEach((d, k) => { const c = spotXY(k), base = G.base;
      let sc = c.sc, op = 1; if (st.phase === 'cross' && k === st.crossK) { const t = Math.min(1, st.crossT / (calm ? .35 : .6)); sc *= st.crossOk ? (calm ? 1 : 1 + t * 1.6) : 1; op = st.crossOk ? 1 - t : 1; }
      let sz = Math.max(G.floor, base * sc) * (c.m || 1); /* far away a scroll is never smaller than its letter needs (it shrinks only while two change places) */
      if (st.phase === 'cross' && k === st.crossK && G.bot) { /* the fly-through zoom stays inside the band and the screen: never over the goal bar, the top bar or a grown-up button */
        const room = .9 * Math.min(2 * Math.min(c.y - G.top, G.bot - c.y) - 12, 2 * (Math.min(c.x, W - c.x) - 12) / AS);   /* .9: room for its tilt */ sz = Math.min(sz, Math.max(Math.max(G.floor, base * c.sc) * (c.m || 1), room)); }
      const un = calm ? 1 : Math.min(1, ((st.tm || 0) - (st.dealT || 0)) / .45), ue = 1 - Math.pow(1 - un, 3), w = sz * AS * (.22 + .78 * ue);   // it unrolls as it comes out
      d.style.width = w + 'px'; d.style.height = sz + 'px'; d.style.transform = 'translate(' + (c.x - w / 2) + 'px,' + (c.y - sz / 2) + 'px) rotate(' + (c.tilt || 0).toFixed(2) + 'deg)'; d.style.opacity = op;
      const b = d.querySelector('b'); b.style.fontSize = Math.max(30, sz * .56) + 'px'; b.style.opacity = un < 1 ? Math.max(0, (un - .5) * 2).toFixed(2) : ''; d.style.zIndex = String(10 + Math.round(sc * 10)); }); }
  /* his gold ring: placed and shown in the same moment the phase changes (no frame with the phase 'fly' and the ring hidden) */
  function placeRing(){ const r = ringXY(); const rh = (G.ring || 80) / 2; ring.style.transform = 'translate(' + (r.x - rh) + 'px,' + (r.y - rh) + 'px)'; ring.style.display = st.phase === 'fly' || st.phase === 'cross' ? '' : 'none'; }
  /* the shields of one sign */
  function deal(){
    const it = cur(); if (!it) return finish();
    const ch = choicesOf(it);
    /* the challenge grows with him: 2 first-try signs in a row add one more sign to choose from (a taught look-alike first);
       4 in a row and the right sign changes places while he flies (he must follow the letter, not the place). A miss goes back to the start. */
    st.level = st.retry ? 0 : st.streak >= 4 ? 2 : st.streak >= 2 ? 1 : 0;
    if (st.level >= 1 && ch.length < 3 && !(G.col && ch.length >= SPOTS_COL.length)) { const tw = (K && K.TWINS || []).filter(t => t[0] === it.answer || t[1] === it.answer).map(t => t[0] === it.answer ? t[1] : t[0]);
      const pool = [...new Set(tw.concat(...items.map(choicesOf)))].filter(x => x !== it.answer && !ch.includes(x) && isL(x) && taught(x));
      if (pool.length) { ch.push(pool[0]); if (!st.saidThree) { st.saidThree = true; setTimeout(() => cheer('Now there are three signs!'), 50); } } }
    const sp = layout(ch.length, st.lastSpots || st.lastSpot, R, spotList());   // never where the right one started or ended last time
    const ri = ch.indexOf(it.answer); [sp[0], sp[ri]] = [sp[ri], sp[0]];   // sp[ri] is the right one's place: layout() keeps index 0 off the last place
    st.spots = sp; st.lastSpot = sp[ri]; st.lastSpots = [sp[ri]]; st.dealT = st.tm || 0; st.p = 0; st.commit = false; st.hold = 0; st.crossK = -1; st.pick = -1; st.acted = false; st.qt = Date.now(); st.phase = 'fly';
    /* its partner: on a wide screen a scroll in the next column, so their path never crosses the third scroll (upright phone: any, they pass at the sides) */
    const SPl = spotList(), oth = ch.map((_, j) => j).filter(j => j !== ri), near = G.col ? oth : oth.filter(j => Math.abs(SPl[sp[j]][0] - SPl[sp[ri]][0]) <= 1.01), pool = near.length ? near : oth;
    st.swap = st.level >= 2 && !calm && ch.length > 1 ? {at: .3 + R() * .12, a: ri, b: pool[Math.floor(R() * pool.length)], e: -1} : null;
    signs.innerHTML = ''; els = ch.map((x, k) => { const d = document.createElement('button'); d.type = 'button'; d.className = 'rf-sign'; d.dataset.k = k; d.dataset.letter = x;
      d.setAttribute('aria-label', 'sign ' + (k + 1)); d.innerHTML = '<img alt="" src="' + art + SCROLL + '.webp"><b lang="he" dir="rtl">' + x + '</b>'; d.querySelector('img').onerror = function(){ d.classList.add('rf-plain'); this.remove(); };   // no scroll picture (a copy without it): a plain parchment card, never a bare letter
      /* mouse: a press flies there. touch/pen: only a tap counts (lifted without moving); a finger that moves steers the ring; a cancelled touch does nothing */
      const fly = () => { st.taps++; const c = spotXY(k); st.tx = c.gx; st.ty = c.gy; st.commit = true; st.pick = k; };   // the ring flies there; it goes through when it arrives   // a tap chooses THIS shield (its own index), never the one the moving ring happens to be over
      d.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (st.phase !== 'fly' || paused()) return;
        if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return fly();
        press = {k, id: e.pointerId, x: e.clientX, y: e.clientY, moved: false}; try { d.setPointerCapture(e.pointerId); } catch(_) {} });
      d.addEventListener('pointermove', e => { if (!press || press.id !== e.pointerId || st.phase !== 'fly') return;
        if (!press.moved && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 12) { press.moved = true; st.taps++; st.commit = false; st.pick = -1; }
        if (press.moved) toGrid(e); });
      d.addEventListener('pointerup', e => { if (!press || press.id !== e.pointerId) return; const pr = press; press = null; if (!pr.moved && st.phase === 'fly' && !paused()) fly(); });
      d.addEventListener('pointercancel', () => { press = null; });
      d.addEventListener('click', e => { e.stopPropagation(); if (e.detail === 0 && st.phase === 'fly' && !paused()) fly(); });   // Enter or Space on a focused sign, or an accessibility click: that sign (pointer taps are handled on pointerdown/up)
      signs.appendChild(d); return d; });
    placeSigns();
    $('.rf-name').textContent = nameIt(it); $('.rf-gu').textContent = isSound(it.answer) ? 'Grown-up: say the sound.' : 'Grown-up: say the name.'; $('.rf-ask').textContent = isSound(it.answer) ? 'Fly through the one that says' : 'Fly through'; $('.rf-goal').classList.toggle('again', !!st.retry); pips(); geom(); placeSigns(); placeRing(); sayGoal(); }
  /* where shield k is: grid units (gx, gy) and on screen */
  /* far away the signs already stand apart enough for a full-size letter on each (F0 of their near spread) */
  const vp = () => ({x: W / 2, y: G.cy});
  const spread = () => ({x: G.sx, y: G.sy});
  /* a shield's place on the grid; during a swap two shields glide past each other */
  function gridOf(k){ const SP = spotList(), a = SP[st.spots[k]]; if (!st.swap || st.swap.e < 0 || st.swap.e >= 1 || (k !== st.swap.a && k !== st.swap.b)) return a;
    const b = SP[st.spots[k === st.swap.a ? st.swap.b : st.swap.a]], e = 1 - st.swap.e, q = e * e * (3 - 2 * e);   // st.spots is already swapped: glide from the old place
    return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; }   // the straight line between the places (aiming, the ring); swapFx moves the picture aside
  /* while two scrolls change places they never cover each other or the third: every scroll shrinks a little, and the two that move
     step aside from their path in opposite directions (on an upright phone, to the left and right edges), then come back to full size */
  const gpx = g => { const v = vp(), sp = spread(), f = persp(); return [v.x + (g[0] + G.shear * g[1]) * sp.x * f, v.y + g[1] * sp.y * f]; };
  function swapFx(k){ const w = st.swap; if (!w || w.e < 0 || w.e >= 1) return {ox: 0, oy: 0, m: 1};
    const t = Math.sin(Math.PI * w.e), mMin = G.col ? .35 : .45, m = 1 - (1 - mMin) * t; if (k !== w.a && k !== w.b) return {ox: 0, oy: 0, m};
    const SP = spotList(), A = gpx(SP[st.spots[k]]), B = gpx(SP[st.spots[k === w.a ? w.b : w.a]]), dx = A[0] - B[0], dy = A[1] - B[1], L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;   // the two travel in opposite directions, so the same turn puts them on opposite sides
    const hm = G.base * mMin, wm = hm * AS;   // the size at the middle of the swap
    const D = G.col ? W / 2 - wm / 2 - 6 : (hm / 2 + 10) / Math.max(Math.abs(ny), .35);
    return {ox: nx * D * t, oy: ny * D * t, m}; }
  function spotXY(k){ const s = gridOf(k), e = Math.pow(st.p, 1.35), sc = .45 + .55 * e, v = vp(), sp = spread();
    const f = F0() + (1 - F0()) * e, w = calm ? 0 : e, t = st.tm || 0;   // natural motion: each sign rides the air more as it comes near (steady far away, where signs stand closest; none with reduced motion)
    const dx = w * Math.sin(t * 1.3 + k * 2.1) * .035 * sp.x, dy = w * Math.cos(t * 1.1 + k * 1.7) * (G.col ? .015 : .05) * sp.y;
    const fx = swapFx(k);
    return {gx: s[0], gy: s[1], x: v.x + (s[0] + G.shear * s[1]) * sp.x * f + dx * f + fx.ox, y: v.y + s[1] * sp.y * f + dy * f + fx.oy, sc, m: fx.m, tilt: w * Math.sin(t * .9 + k) * 3}; }
  const persp = () => F0() + (1 - F0()) * Math.pow(st.phase === 'fly' || st.phase === 'cross' ? st.p : 1, 1.35);   // the ring sits in the same depth as the signs
  const ringXY = () => { const v = vp(), sp = spread(), f = persp(); return {x: v.x + (st.rx + G.shear * st.ry) * sp.x * f, y: v.y + st.ry * sp.y * f}; };
  const over = () => { let best = -1, bd = 1e9; els.forEach((_, k) => { const s = gridOf(k), d = Math.hypot(s[0] - st.rx, (s[1] - st.ry) * 1.4); if (d < bd) { bd = d; best = k; } }); return bd < .42 ? best : -1; };

  /* steering: arrows / WASD (hold) move the ring, Space or Enter flies through, a finger drags the ring, a tap on a shield flies there */
  const keys = {l: 0, r: 0, u: 0, d: 0};
  const kmap = {ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 'd', S: 'd'};
  const onKey = down => e => {
    if (paused()) { keys.l = keys.r = keys.u = keys.d = 0; return; }   // keys belong to the dialog while it is open
    if (st.phase === 'card' || st.phase === 'teach' || st.phase === 'end') { if (down && (e.key === 'Enter' || e.key === ' ')) { const b = card.querySelector('button.rf-go'); if (b) { e.preventDefault(); b.click(); } } return; }
    const onSign = e.target && e.target.closest && e.target.closest('.rf-sign') && host.contains(e.target);
    if (onSign && (e.key === 'Enter' || e.key === ' ')) return;   // the focused sign's own click chooses it
    const k = kmap[e.key]; if (k) { keys[k] = down ? 1 : 0; if (down) { st.tx = st.ty = null; st.pick = -1; st.taps += e.repeat ? 0 : 1; } e.preventDefault(); }
    if (down && (e.key === ' ' || e.key === 'Enter') && st.phase === 'fly') { st.pick = -1; st.commit = true; st.taps++; e.preventDefault(); } };
  const kd = onKey(true), ku = onKey(false); root.addEventListener('keydown', kd); root.addEventListener('keyup', ku);
  let drag = false;
  const toGrid = e => { st.acted = true; const r = host.getBoundingClientRect(), v = vp(), sp = spread(), f = persp(); st.ty = Math.max(-1.15, Math.min(1.15, (e.clientY - r.top - v.y) / (sp.y * f))); st.tx = Math.max(-1.3, Math.min(1.3, (e.clientX - r.left - v.x) / (sp.x * f) - G.shear * st.ty)); };
  cv.addEventListener('pointerdown', e => { if (st.phase !== 'fly' || paused()) return; drag = true; st.taps++; st.commit = false; st.pick = -1; toGrid(e); });
  cv.addEventListener('pointermove', e => { if (drag && st.phase === 'fly') toGrid(e); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => cv.addEventListener(ev, () => { drag = false; }));

  const help = $('.rf-help'); help.textContent = helpText(); geom();
  const cheer = t => { const ce = $('.rf-cheer'); ce.textContent = t; ce.classList.remove('in'); void ce.offsetWidth; ce.classList.add('in'); say(t); };
  /* the cards: "your signs today" first, and the repair after a not-yet */
  function showCard(html, sayLine, go, label){ st.phase = 'card'; st.cardSay = sayLine; card.innerHTML = html + '<button type="button" class="rf-go">' + (label || 'Fly again') + '</button>';
    card.classList.add('in'); card.querySelector('.rf-go').addEventListener('click', () => { card.classList.remove('in'); st.taps++; go(); }); say(sayLine); }
  function teach(){
    const rows = targets.map(x => '<div class="rf-tl">' + pegImg(x) + '<b lang="he" dir="rtl">' + x + '</b><span>' + (sayOf(x) || '') + '<small>' + (shapeLine(x) || (peg(x) || {}).line || '') + '</small></span></div>').join('');
    st.phase = 'teach';
    showCard('<h2>Your signs today</h2><div class="rf-teach">' + rows + '</div><p>Grown-up: say each name. Then fly through the sign you hear.</p>', 'Here are your signs today. Fly through the sign you hear.', () => deal(), 'Start flying'); st.phase = 'teach'; }
  function repair(chose){
    const it = cur(), x = it.answer, twin = (K && K.TWINS || []).find(t => (t[0] === x && t[1] === chose) || (t[1] === x && t[0] === chose));
    const diff = twin ? twin[2] : shapeLine(x) ? 'Look: ' + shapeLine(x) : 'Look at the shape of ' + (sayOf(x) || 'this sign') + '.';
    st.missed[x] = (st.missed[x] || 0) + 1;
    showCard('<h2>' + (sayOf(chose) && taught(chose) ? 'That sign was ' + sayOf(chose) + '.' : 'Not that sign.') + '</h2><div class="rf-pair"><div class="rf-was">' + pegImg(chose) + '<b lang="he" dir="rtl">' + chose + '</b><span>' + (taught(chose) && sayOf(chose) || '') + '</span></div>' +
      '<div class="rf-want">' + pegImg(x) + '<b lang="he" dir="rtl">' + x + '</b><span>' + (sayOf(x) || '') + '</span></div></div><p>' + diff + ' Find ' + (sayOf(x) || 'this one') + '.</p>',
      'Not that sign. Look at the two signs. Then fly again.', () => { st.retry = true; deal(); }); }

  /* one attempt: the event A saves */
  function attempt(k){
    const it = cur(), chose = els[k].dataset.letter, ok = chose === it.answer, ms = Date.now() - st.qt;
    const ev = {syntheticReaderKey: opts.reader || 'synthetic', skillId: skillOf(it), itemId: it.id || ('flight:' + lessonId + ':' + st.gate),
      mode: opts.replay ? 'replay' : 'recognize', aidUsed: !!st.retry, verifiedBy: 'none', result: ok ? 'right' : 'notyet', version: VERSION, at: new Date().toISOString()};
    const b = st.byLetter[it.answer] = st.byLetter[it.answer] || {right: 0, firstTry: 0, notyet: 0};
    if (ok) { b.right++; if (!st.retry) b.firstTry++; } else b.notyet++;
    try { opts.onAttempt && opts.onAttempt(ev, {gate: st.gate, of: st.of, letter: it.answer, chose, retry: !!st.retry, ms, firstTry: ok && !st.retry}); } catch(e) {}
    return {ok, chose}; }
  function cross(k){
    st.phase = 'cross'; st.crossK = k; st.crossT = 0; const r = attempt(k); st.crossOk = r.ok; st.crossChose = r.chose;
    els.forEach((d, j) => d.classList.add(j === k ? (r.ok ? 'pass' : 'bump') : 'fade'));
    help.classList.add('gone'); geom();
    if (r.ok) { st.right++; if (!st.retry) st.firstTry++; st.streak = st.retry ? 0 : st.streak + 1; st.speed = Math.min(1.8, 1 + st.streak * .12);
      const twin = st.retry ? null : (K && K.TWINS || []).some(t => els.some(d => d.dataset.letter !== r.chose && ((t[0] === r.chose && t[1] === d.dataset.letter) || (t[1] === r.chose && t[0] === d.dataset.letter))));
      const pool = st.retry ? CHEER.fixed : st.streak === 5 ? CHEER.five : st.streak === 3 ? CHEER.three : twin ? CHEER.twin : (Date.now() - st.qt) < 3500 ? CHEER.fast : CHEER.plain;
      st.usedCheer = st.usedCheer || []; let ln = pool.filter(l => l !== st.cheered && !st.usedCheer.includes(l)); if (!ln.length) ln = pool.filter(l => l !== st.cheered); st.cheered = ln[Math.floor(R() * ln.length)] || pool[0]; st.usedCheer.push(st.cheered);
      const ce = $('.rf-cheer'); ce.textContent = st.cheered; ce.classList.remove('in'); void ce.offsetWidth; ce.classList.add('in');
      const c = spotXY(k); burst(c.x, c.y, calm ? 14 : 60); SND('jewel'); if (!calm) st.boost = 1; }
    else { st.streak = 0; st.speed = 1; SND('tap'); } }

  /* the land stays as Dot painted it: nothing is written on its plaques (Meir, candidate 3: no faded letters competing with the scrolls).
     A right sign pushes the camera forward through the air instead (st.boost). */
  /* sparks: the only thing drawn in code */
  const sparks = []; function burst(x, y, n){ for (let i = 0; i < n; i++) { const a = R() * 6.283, v = 60 + R() * 260; sparks.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, t: 0, life: .6 + R() * .6}); } }
  /* the speed meter (Chromebook check): frames, slow frames, the worst frame */
  const M = {frames: 0, slow: 0, worst: 0, t0: performance.now()};

  function finish(){ st.phase = 'end'; st.endT = 0; signs.innerHTML = ''; $('.rf-goal').classList.add('done'); $('.rf-gu').textContent = ''; $('.rf-name').textContent = PLACE + ': open!'; /* the gate opens: no grown-up cue left over */ pips(); host.classList.add('rf-arrive'); SND('open');
    setTimeout(() => { if (st.phase !== 'end') return; host.classList.add('rf-opened'); SND('door'); burst(W / 2, H * .45, calm ? 20 : 120); }, calm ? 600 : 1300);
    setTimeout(() => { if (st.phase !== 'end') return;
      const rows = targets.map(x => { const b = st.byLetter[x] || {right: 0, firstTry: 0, notyet: 0}; return '<li><b lang="he" dir="rtl">' + x + '</b> ' + (sayOf(x) || '') + ': ' + b.firstTry + ' first try' + (b.right > b.firstTry ? ', ' + (b.right - b.firstTry) + ' after help' : '') + '</li>'; }).join('');
      const sum = {gates: st.of, right: st.right, firstTry: st.firstTry, byLetter: st.byLetter, reteach: Object.keys(st.missed).filter(x => st.missed[x] >= 2), ms: Date.now() - st.t0, taps: st.taps, version: VERSION};
      showCard('<h2>You flew into ' + LAND.name.replace(/^The /, 'the ') + '!</h2><ul class="rf-sum">' + rows + '</ul><p class="rf-adult">For the grown-up: this counts which sign he chose (recognition). Reading aloud is checked by you, separately.</p>',
        'You flew into ' + LAND.name.replace(/^The /, 'the ') + '!', () => { try { opts.onEnd && opts.onEnd(sum); } catch(e) {} }, 'Next'); st.phase = 'end'; card.querySelector('.rf-go').addEventListener('click', () => { st.phase = 'done'; });
      ctl.summary = sum; }, calm ? 1500 : 3000); }

  let raf = 0, last = performance.now();
  function frame(now){
    /* the land's pictures first (Dot 14:10 UTC: a resumed flight showed plain blue): until both are decoded the flight is not shown and its clock does not run */
    const LA = img(LA_), LB = img(LB_), artOk = !!(LA.complete && LA.naturalWidth && LB.complete && LB.naturalWidth);
    if (!artOk && !artDead()) { last = now; raf = requestAnimationFrame(frame); return; }
    if (!host.classList.contains('rf-ready')) host.classList.add('rf-ready');
    const pz = paused(), dt = pz ? 0 : Math.min(.05, (now - last) / 1000), ms = now - last; last = now; M.frames++; if (ms > 50) M.slow++; if (ms > M.worst && M.frames > 5) M.worst = ms;
    st.tm = (st.tm || 0) + dt;
    if (st.phase === 'fly') {
      const prog = (st.gate + st.p) / Math.max(1, st.of);
      if (st.swap && st.swap.e < 0 && st.p >= st.swap.at) { const A = st.swap.a, B = st.swap.b; [st.spots[A], st.spots[B]] = [st.spots[B], st.spots[A]]; st.lastSpot = st.spots[A]; st.lastSpots = [st.spots[B], st.spots[A]]; st.swap.e = 0; cheer('Watch the signs!'); }
      if (st.swap && st.swap.e >= 0 && st.swap.e < 1) st.swap.e = Math.min(1, st.swap.e + dt / .55);
      st.p = Math.min(1, st.p + dt * st.speed * (st.commit ? 2.2 : 1) / (calm ? 4.2 : 3.4) * (st.p < 1 ? 1 : 0));
      let ax = keys.r - keys.l, ay = keys.d - keys.u;
      if (!ax && !ay && st.tx != null) { const dx = st.tx - st.rx, dy = st.ty - st.ry; ax = Math.abs(dx) < .02 ? 0 : Math.max(-1, Math.min(1, dx * 4)); ay = Math.abs(dy) < .02 ? 0 : Math.max(-1, Math.min(1, dy * 4)); }
      const vm = st.pick >= 0 ? 3.4 : 2.4; st.vx += (ax * vm - st.vx) * Math.min(1, dt * 9); st.vy += (ay * vm * .8 - st.vy) * Math.min(1, dt * 9);
      st.rx = Math.max(-1.3, Math.min(1.3, st.rx + st.vx * dt)); st.ry = Math.max(-1.15, Math.min(1.15, st.ry + st.vy * dt));
      if (keys.l || keys.r || keys.u || keys.d || drag) st.acted = true;   // he moved the ring himself on this sign
      const o = over(); els.forEach((d, k) => d.classList.toggle('near', k === o));
      if (o >= 0 && st.tx == null && !drag && !(keys.l || keys.r || keys.u || keys.d)) { const g = gridOf(o); st.tx = g[0]; st.ty = g[1]; }   // let go near a sign: the ring settles on it (he brought it there)
      /* he flies through when the signs have come close and his ring sits on one (a short hold), or at once when he chose (tap, Space, Enter, ↑) */
      if (st.pick >= 0) { const g = gridOf(st.pick); st.tx = g[0]; st.ty = g[1]; if (st.p > .55 && (calm || Math.hypot(g[0] - st.rx, (g[1] - st.ry) * 1.4) < .2)) cross(st.pick); }   /* a tapped scroll: the ring flies to it (following it if it moves) and goes through it when it gets there */
      else { if (o >= 0 && st.p >= 1 && st.acted) { st.hold += dt;   /* only a ring HE moved there: a ring that merely starts on a scroll never answers for him */ if (st.hold > .35) cross(o); } else st.hold = 0;
        if (o >= 0 && st.commit && st.p > .55 && st.phase === 'fly') cross(o); }
      void prog; }
    else if (st.phase === 'cross') { st.crossT += dt; if (st.crossT > (calm ? .35 : .6)) { if (st.crossOk) { st.gate++; st.retry = false; deal(); } else repair(st.crossChose); } }
    else if (st.phase === 'end') st.endT += dt;
    draw(dt); raf = requestAnimationFrame(frame); }

  function draw(dt){
    /* the land: Dot's two halves side by side; the camera glides toward the fortress door as the signs are passed */
    const a = img(LA_), b = img(LB_);
    const prog = st.phase === 'end' ? 1 : Math.min(1, (st.gate + (st.phase === 'fly' ? st.p * .9 : 1)) / Math.max(1, st.of));
    if (a.naturalWidth && b.naturalWidth) {
      const ph = a.naturalHeight, bw = b.naturalWidth * ph / b.naturalHeight, pw = a.naturalWidth + bw;   // half 2 drawn at half 1's height (6 lands have halves of different sizes)
      st.boost = Math.max(0, (st.boost || 0) - dt * 1.4); const bz = st.boost > 0 ? Math.sin(Math.PI * Math.min(1, 1 - st.boost)) : 0;   // a right sign: the camera rushes forward and settles
      const zoom = (calm ? 1.05 : 1) * (1 + .4 * prog) * (1 + .16 * bz), base = Math.max(W / pw, H / ph) * 1.02, s = base * zoom;
      /* the camera glides toward the medallion his next sign will land on, and takes in the whole wall at the end */
      const nx = st.phase === 'end' ? PLAQ.reduce((t, q) => t + q[0], 0) / PLAQ.length : PLAQ[st.gate % PLAQ.length][0], ny = PLAQ.reduce((t, q) => t + q[1], 0) / PLAQ.length;
      if (st.camX == null) { st.camX = nx; st.camY = ny; } const kc = calm ? 1 : Math.min(1, dt * 1.6); st.camX += (nx - st.camX) * kc; st.camY += (ny - st.camY) * kc;
      const t = st.tm || 0, dx = calm ? 0 : Math.sin(t * .55) * 14 * s, dy = calm ? 0 : Math.cos(t * .42) * 8 * s;   // he is flying: the land drifts under him
      let ox = W / 2 - (st.camX + dx / s) * s, oy = H * .42 - (st.camY + dy / s) * s; ox = Math.min(0, Math.max(W - pw * s, ox)); oy = Math.min(0, Math.max(H - ph * s, oy));
      cx.drawImage(a, ox, oy, a.naturalWidth * s, ph * s); cx.drawImage(b, ox + a.naturalWidth * s - 1, oy, bw * s, ph * s);
      /* a soft shade at the edges, so the scrolls are the brightest thing on the screen */
      if (st.phase !== 'end') { const vg = cx.createRadialGradient(W / 2, H * .5, Math.min(W, H) * .3, W / 2, H * .5, Math.hypot(W, H) * .62); vg.addColorStop(0, 'rgba(12,18,40,0)'); vg.addColorStop(1, 'rgba(12,18,40,.38)'); cx.fillStyle = vg; cx.fillRect(0, 0, W, H); } }
    else { const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7fb2e6'); g.addColorStop(1, '#d7ecff'); cx.fillStyle = g; cx.fillRect(0, 0, W, H); }   // the land's picture could not load: plain sky
    /* the shields */
    placeSigns();
    /* his gold ring */
    placeRing();
    /* sparks */
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.t += dt; if (s.t > s.life) { sparks.splice(i, 1); continue; } s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 260 * dt;
      cx.globalAlpha = 1 - s.t / s.life; cx.fillStyle = i % 3 ? '#ffd34d' : '#fff6c8'; cx.fillRect(s.x - 2, s.y - 2, 4, 4); }
    cx.globalAlpha = 1; }

  const ctl = {state: st, items, meter: () => ({frames: M.frames, slow: M.slow, worst: Math.round(M.worst), fps: Math.round(M.frames / ((performance.now() - M.t0) / 1000))}),
    stop(){ cancelAnimationFrame(raf); if (RO) RO.disconnect(); if (RMQ && RMQ.removeEventListener) RMQ.removeEventListener('change', onRM); root.removeEventListener('keydown', kd); root.removeEventListener('keyup', ku); root.removeEventListener('resize', size); try { speechSynthesis.cancel(); } catch(e) {} host.innerHTML = ''; host.classList.remove('rf', 'rf-calm', 'rf-arrive', 'rf-opened'); }};
  if (!items.length) { host.innerHTML = '<p class="rf-empty">No signs to fly yet.</p>'; return ctl; }
  if (st.gate >= items.length) finish(); else if (opts.teach === false || st.gate > 0) deal(); else teach();
  raf = requestAnimationFrame(frame);
  return ctl; }

const API = {play, itemsFor, shapeLine, layout, artFor, landFor, LANDART, VERSION};
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalFlight = API;
})(typeof window !== 'undefined' ? window : globalThis);
