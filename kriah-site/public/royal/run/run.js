/* ROYAL RUN (Kriyah 2.0, Lane C): the moving world for A's continuous reading mission (fluency arcade, KRIYAH-2-ROYAL-JOURNEY.md Dec 24 item 1).
   It is ONLY the motion and the quick reward. It never records, scores or awards anything: A's journey keeps every event (attempt/keep).
   It moves only for an adult-verified reading event: {mode:'read', verifiedBy:'adult', result:'right'|'notyet'}.
   A flight tap (mode 'recognize', verifiedBy 'none'), a key of his, or waiting moves nothing.
     unaided right : the land surges forward, a gold plate flies into the row, sparks          (one step)
     right with aid: NO step and NO plate (help is never shown as his own reading, Dot a1b37efe): a soft blue glow says "you read it together"
     not yet       : the world eases to a stop and gives a small sway; nothing is added; the next read goes on at once
   World travel = gold plates = unaided rights: they always agree. The door opens by itself only when every plate is his own ('goal');
   A may end the road early with finish(): the door opens kindly ('end'), no plate is added and nothing says he mastered it.
   ONE move per grown-up press: events are counted by ev.attemptId (A gives every skill event of one press the same id); an event with no
   attemptId, or an id already seen (another skill of the same press, a reload), moves nothing.
   Lifecycle: destroy() stops everything and cancels the goal callback; pause()/resume() (and a hidden page) stop the world and the goal
   callback's clock; history (A's saved events) restores the place after a reload with no movement, no sparks and no second onGoal.
   Fast: advance() returns at once and every read is shown, however fast the grown-up presses (a fluent reader is never held back by an animation).
   Art: only approved library pictures (kk-land-<land>-1/-2, kk-icon-plate(-gold), kk-door-<land>-frame/-left/-right). No letters are drawn; no sound.
   API: const run = RoyalRun.mount(host, {land:'fortress', goal:10, art, calm, onGoal});
          (opts.move(f, {push, sway, calm}): bare mode for A's road: nothing is drawn; f (0..1, eased) is where A draws Shmuli; onGoal still waits for the open-door delay)
          (opts.history: A's saved events of this road, to come back to the same place after a reload)
        run.advance(ev) -> true if it showed this press, false if ignored (not a verified reading, no attemptId, a press already shown, done, destroyed)
        run.finish() -> the road ended before every plate was his own: the door opens kindly, onGoal({...,reason:'end'}) once
        run.stats() -> {presses, rights, aided, notyet, ignored, dup, filled, goal, done, reason}   run.pause() run.resume() run.destroy() */
(function(){
'use strict';
const ART0 = (function(){ try { return new URL('../../art/', document.currentScript.src).href; } catch(e) { return '../../art/'; } })();
const LANDS = ['fortress', 'fortress2', 'letters3', 'tower', 'tower2', 'tower3', 'bridge', 'secrets', 'siddur', 'chumash'];
const VERSION = 'royal-run-2';
/* the one gate: a reading the grown-up verified (R or N on A's strip). Everything else is ignored. */
function verified(ev){ return !!ev && ev.mode === 'read' && ev.verifiedBy === 'adult' && (ev.result === 'right' || ev.result === 'notyet'); }

function mount(host, opts){
  opts = opts || {};
  if (host.__royalRun) host.__royalRun.destroy();   /* one run per host: a second mount never leaves a second loop moving the same world */
  const art = opts.art || ART0, land = LANDS.includes(opts.land) ? opts.land : 'fortress', goal = Math.max(3, Math.min(30, opts.goal || 10));
  const RMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null; const calm = !!opts.calm || !!(RMQ && RMQ.matches);
  const bare = typeof opts.move === 'function';   /* bare: A draws the world (Shmuli on the gate painting); the run only counts, eases and calls move(f, st) each frame */
  const noop = () => {}, nul = {querySelector: () => ({}), querySelectorAll: () => [], insertAdjacentHTML: noop, setAttribute: noop, children: [], style: {}};
  if (!bare) { host.classList.add('rr'); host.classList.toggle('rr-calm', calm);
  host.innerHTML = '<canvas class="rr-sky" aria-hidden="true"></canvas><div class="rr-door" aria-hidden="true"><img class="rr-dl" alt=""><img class="rr-dr" alt=""><img class="rr-df" alt=""></div>' +
    '<div class="rr-row" role="img" aria-label="0 of ' + goal + '"></div>'; }
  const cv = bare ? null : host.querySelector('.rr-sky'), cx = bare ? null : cv.getContext('2d'), row = bare ? nul : host.querySelector('.rr-row'), door = bare ? nul : host.querySelector('.rr-door');
  const IMG = n => { const i = new Image(); i.src = art + n + '.webp'; return i; };
  const L1 = bare ? null : IMG('kk-land-' + land + '-1'), L2 = bare ? null : IMG('kk-land-' + land + '-2');
  if (!bare) { door.querySelector('.rr-df').src = art + 'kk-door-' + land + '-frame.webp'; door.querySelector('.rr-dl').src = art + 'kk-door-' + land + '-left.webp'; door.querySelector('.rr-dr').src = art + 'kk-door-' + land + '-right.webp';
  door.querySelectorAll('img').forEach(i => { i.onerror = () => i.remove(); });   // never a broken picture
  for (let k = 0; k < goal; k++) row.insertAdjacentHTML('beforeend', '<i><img alt="" src="' + art + 'kk-icon-plate.webp" onerror="this.remove()"></i>'); }
  const st = {pos: 0, shown: 0, v: 0, sway: 0, push: 0, steps: 0, rights: 0, aided: 0, notyet: 0, ignored: 0, dup: 0, done: false, reason: null, filled: 0, version: VERSION};
  let W = 0, H = 0, raf = 0, prev = 0, dead = false, paused = false, goalIn = -1; const sparks = [], seen = new Set();
  function size(){ if (bare) return; const r = host.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d | 0; cv.height = H * d | 0; cx.setTransform(d, 0, 0, d, 0, 0);
    const dh = Math.min(H * .7, 560, W * .9 * 1100 / 825); door.style.height = dh + 'px'; door.style.width = dh * 825 / 1100 + 'px'; }   /* the door always fits the screen, phone too */
  const ro = !bare && window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(host); else if (!bare) addEventListener('resize', size); size();
  function cover(im, z, ox, oy, a){ if (!im.complete || !im.naturalWidth) return false; const s = Math.max(W / im.naturalWidth, H / im.naturalHeight) * z, w = im.naturalWidth * s, h = im.naturalHeight * s;
    cx.globalAlpha = a; cx.drawImage(im, (W - w) / 2 + ox, (H - h) * .55 + oy, w, h); cx.globalAlpha = 1; return true; }
  function frame(now){
    raf = 0; if (dead || paused) return;
    const dt = prev ? Math.min(.05, (now - prev) / 1000) : 0; prev = now;
    if (goalIn >= 0 && (goalIn -= dt) < 0) { goalIn = -2; try { opts.onGoal && opts.onGoal(stats()); } catch(e) {} if (dead) return; }   /* the goal callback runs only on a live, shown frame: never after destroy, never while paused or hidden */
    /* the world catches up with every step at once (critically damped): a run of quick rights is one smooth surge, never a queue of animations */
    const k = calm ? 30 : 14; st.v += ((st.pos - st.shown) * k * k - 2 * k * st.v) * dt; st.shown += st.v * dt; if (Math.abs(st.pos - st.shown) < .001 && Math.abs(st.v) < .001) { st.shown = st.pos; st.v = 0; }
    st.push *= Math.pow(.02, dt); st.sway *= Math.pow(.05, dt);
    if (bare) { if (st.shown !== st.drawn || st.sway > .01 || st.push > .01) { st.drawn = st.shown; try { opts.move(Math.min(1, st.shown / goal), {push: st.push, sway: st.sway, calm}); } catch(e) {} } raf = requestAnimationFrame(frame); return; }
    const f = Math.min(1, st.shown / goal), drift = calm ? 0 : Math.sin(now / 2600) * 4;
    const z = 1.02 + f * .22 + (calm ? 0 : st.push * .05), sw = calm ? 0 : Math.sin(now / 55) * st.sway * 10;
    cx.clearRect(0, 0, W, H);
    if (!cover(L1, z, drift + sw, 0, 1)) { cx.fillStyle = '#2f4f86'; cx.fillRect(0, 0, W, H); }
    if (f >= .5 && !st.nearAt) st.nearAt = now;   /* half way: the nearer picture of the same land comes in, in one quick fade (never a long blur of two pictures) */
    if (st.nearAt) cover(L2, z, drift + sw, 0, calm ? 1 : Math.min(1, (now - st.nearAt) / 350));
    const vg = cx.createRadialGradient(W / 2, H * .5, Math.min(W, H) * .3, W / 2, H * .5, Math.hypot(W, H) * .62); vg.addColorStop(0, 'rgba(12,18,40,0)'); vg.addColorStop(1, 'rgba(12,18,40,' + (.3 + st.sway * .2).toFixed(2) + ')'); cx.fillStyle = vg; cx.fillRect(0, 0, W, H);
    if (!calm) for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.t += dt; if (s.t > s.life) { sparks.splice(i, 1); continue; } s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 240 * dt;
      cx.globalAlpha = 1 - s.t / s.life; cx.fillStyle = i % 3 ? '#ffd34d' : '#fff6c8'; cx.fillRect(s.x - 2, s.y - 2, 4, 4); } cx.globalAlpha = 1;
    raf = requestAnimationFrame(frame); }
  function loop(){ if (!raf && !dead && !paused && !document.hidden) { prev = 0; raf = requestAnimationFrame(frame); } }
  const vis = () => { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else loop(); };
  document.addEventListener('visibilitychange', vis);
  function plate(quiet){ if (bare) { st.filled++; return; } const i = row.children[st.filled]; if (!i) return; st.filled++; i.className = quiet ? 'rr-in rr-was gold' : 'rr-in gold'; const im = i.querySelector('img'); if (im) im.src = art + 'kk-icon-plate-gold.webp';   /* gold only for his own reading */
    row.setAttribute('aria-label', st.filled + ' of ' + goal);
    if (!calm && !quiet) { const r = i.getBoundingClientRect(), h = host.getBoundingClientRect(); for (let n = 0; n < 18; n++) sparks.push({x: r.left - h.left + r.width / 2, y: r.top - h.top + r.height / 2, vx: (Math.random() - .5) * 260, vy: -60 - Math.random() * 200, t: 0, life: .5 + Math.random() * .3}); } }
  function open(reason, quiet){ st.done = true; st.reason = reason; if (!bare) host.classList.add('rr-open'); if (quiet) { if (!bare) host.classList.add('rr-was'); } else goalIn = calm ? .2 : .9; loop(); }
  /* one press of the grown-up: shown once, whatever number of skill events it wrote */
  function take(ev, quiet){
    if (dead || !verified(ev) || st.done || typeof ev.attemptId !== 'string' || !ev.attemptId) { st.ignored++; return false; }
    if (seen.has(ev.attemptId)) { st.dup++; return false; }
    seen.add(ev.attemptId); st.steps++;
    if (ev.result === 'right' && !ev.aidUsed) {
      st.rights++; st.pos = Math.min(goal, st.pos + 1); plate(quiet);
      if (quiet) st.shown = st.pos; else st.push = 1;
      if (st.filled >= goal) open('goal', quiet);
    } else if (ev.result === 'right') {   /* read together: a thank-you glow, no step, no plate */
      st.aided++; if (!quiet && !bare) { host.classList.remove('rr-help'); void host.offsetWidth; host.classList.add('rr-help'); }
    } else { st.notyet++; if (!quiet) { st.sway = 1; st.v *= .2; if (!bare) { host.classList.remove('rr-nope'); void host.offsetWidth; host.classList.add('rr-nope'); } } }
    loop(); return true; }
  const advance = ev => take(ev, false);
  function finish(){ if (dead || st.done) return false; open('end', false); return true; }
  function stats(){
    return {presses: st.steps, rights: st.rights, aided: st.aided, notyet: st.notyet, ignored: st.ignored, dup: st.dup, filled: st.filled, goal, done: st.done, reason: st.reason, version: VERSION}; }   /* no rate here: lane B's precision view owns it (active time only) */
  function destroy(){ if (dead) return; dead = true; goalIn = -1; if (raf) cancelAnimationFrame(raf); raf = 0; document.removeEventListener('visibilitychange', vis);
    if (ro) ro.disconnect(); else if (!bare) removeEventListener('resize', size); if (host.__royalRun === api) delete host.__royalRun; if (bare) return; host.innerHTML = ''; host.classList.remove('rr', 'rr-calm', 'rr-open', 'rr-nope', 'rr-help', 'rr-was'); }
  const api = {advance, finish, stats, destroy, pause: () => { paused = true; if (raf) cancelAnimationFrame(raf); raf = 0; }, resume: () => { paused = false; loop(); }, get alive(){ return !dead; }, state: st};
  (opts.history || []).forEach(e => take(e, true));   /* after a reload: the same place at once; a goal reached before the reload does not call onGoal again */
  host.__royalRun = api; loop(); return api; }

window.RoyalRun = {mount, verified, LANDS, VERSION};
})();
