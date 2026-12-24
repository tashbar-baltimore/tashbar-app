/* ROYAL RUN (Kriyah 2.0, Lane C): the moving world for A's continuous reading mission (fluency arcade, KRIYAH-2-ROYAL-JOURNEY.md Dec 24 item 1).
   It is ONLY the motion and the quick reward. It never records, scores or awards anything: A's journey keeps every event (attempt/keep).
   It moves only for an adult-verified reading event: {mode:'read', verifiedBy:'adult', result:'right'|'notyet'}.
   A flight tap (mode 'recognize', verifiedBy 'none'), a key of his, or waiting moves nothing.
     unaided right : the land surges forward, a gold plate flies into the row, sparks          (one step)
     right with aid: a smaller push, the plate fills half-gold                                   (half a step: he read it with help)
     not yet       : the world eases to a stop and gives a small sway; nothing is added; the next read goes on at once
   Fast: advance() returns at once and every read is shown, however fast the grown-up presses (a fluent reader is never held back by an animation).
   Art: only approved library pictures (kk-land-<land>-1/-2, kk-icon-plate(-gold), kk-door-<land>-frame/-left/-right). No letters are drawn; no sound.
   API: const run = RoyalRun.mount(host, {land:'fortress', goal:10, art, calm, onGoal});
        run.advance(ev) -> true if it moved the world, false if the event is not a verified reading (ignored)
        run.stats() -> {steps, rights, aided, notyet, ignored, perMin}   run.destroy() */
(function(){
'use strict';
const ART0 = (function(){ try { return new URL('../../art/', document.currentScript.src).href; } catch(e) { return '../../art/'; } })();
const LANDS = ['fortress', 'fortress2', 'letters3', 'tower', 'tower2', 'tower3', 'bridge', 'secrets', 'siddur', 'chumash'];
const VERSION = 'royal-run-1';
/* the one gate: a reading the grown-up verified (R or N on A's strip). Everything else is ignored. */
function verified(ev){ return !!ev && ev.mode === 'read' && ev.verifiedBy === 'adult' && (ev.result === 'right' || ev.result === 'notyet'); }

function mount(host, opts){
  opts = opts || {};
  const art = opts.art || ART0, land = LANDS.includes(opts.land) ? opts.land : 'fortress', goal = Math.max(3, Math.min(30, opts.goal || 10));
  const RMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null; const calm = !!opts.calm || !!(RMQ && RMQ.matches);
  host.classList.add('rr'); host.classList.toggle('rr-calm', calm);
  host.innerHTML = '<canvas class="rr-sky" aria-hidden="true"></canvas><div class="rr-door" aria-hidden="true"><img class="rr-dl" alt=""><img class="rr-dr" alt=""><img class="rr-df" alt=""></div>' +
    '<div class="rr-row" role="img" aria-label="0 of ' + goal + '"></div>';
  const cv = host.querySelector('.rr-sky'), cx = cv.getContext('2d'), row = host.querySelector('.rr-row'), door = host.querySelector('.rr-door');
  const IMG = n => { const i = new Image(); i.src = art + n + '.webp'; return i; };
  const L1 = IMG('kk-land-' + land + '-1'), L2 = IMG('kk-land-' + land + '-2');
  door.querySelector('.rr-df').src = art + 'kk-door-' + land + '-frame.webp'; door.querySelector('.rr-dl').src = art + 'kk-door-' + land + '-left.webp'; door.querySelector('.rr-dr').src = art + 'kk-door-' + land + '-right.webp';
  door.querySelectorAll('img').forEach(i => { i.onerror = () => i.remove(); });   // never a broken picture
  for (let k = 0; k < goal; k++) row.insertAdjacentHTML('beforeend', '<i><img alt="" src="' + art + 'kk-icon-plate.webp" onerror="this.remove()"></i>');
  const st = {pos: 0, shown: 0, v: 0, sway: 0, push: 0, steps: 0, rights: 0, aided: 0, notyet: 0, ignored: 0, t0: 0, last: 0, done: false, filled: 0, version: VERSION};
  let W = 0, H = 0, raf = 0, prev = 0; const sparks = [];
  function size(){ const r = host.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d | 0; cv.height = H * d | 0; cx.setTransform(d, 0, 0, d, 0, 0);
    const dh = Math.min(H * .7, 560, W * .9 * 1100 / 825); door.style.height = dh + 'px'; door.style.width = dh * 825 / 1100 + 'px'; }   /* the door always fits the screen, phone too */
  const ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(host); else addEventListener('resize', size); size();
  function cover(im, z, ox, oy, a){ if (!im.complete || !im.naturalWidth) return false; const s = Math.max(W / im.naturalWidth, H / im.naturalHeight) * z, w = im.naturalWidth * s, h = im.naturalHeight * s;
    cx.globalAlpha = a; cx.drawImage(im, (W - w) / 2 + ox, (H - h) * .55 + oy, w, h); cx.globalAlpha = 1; return true; }
  function frame(now){
    const dt = prev ? Math.min(.05, (now - prev) / 1000) : 0; prev = now;
    /* the world catches up with every step at once (critically damped): a run of quick rights is one smooth surge, never a queue of animations */
    const k = calm ? 30 : 14; st.v += ((st.pos - st.shown) * k * k - 2 * k * st.v) * dt; st.shown += st.v * dt; if (Math.abs(st.pos - st.shown) < .001 && Math.abs(st.v) < .001) { st.shown = st.pos; st.v = 0; }
    st.push *= Math.pow(.02, dt); st.sway *= Math.pow(.05, dt);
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
  raf = requestAnimationFrame(frame);
  function plate(kind){ const i = row.children[st.filled]; if (!i) return; st.filled++; i.className = 'rr-in ' + kind; const im = i.querySelector('img'); if (im) im.src = art + 'kk-icon-plate-gold.webp';   /* with help: the same gold plate, paler */
    row.setAttribute('aria-label', st.filled + ' of ' + goal);
    if (!calm) { const r = i.getBoundingClientRect(), h = host.getBoundingClientRect(); for (let n = 0; n < 18; n++) sparks.push({x: r.left - h.left + r.width / 2, y: r.top - h.top + r.height / 2, vx: (Math.random() - .5) * 260, vy: -60 - Math.random() * 200, t: 0, life: .5 + Math.random() * .3}); } }
  function advance(ev){
    if (!verified(ev) || st.done) { st.ignored++; return false; }
    const t = performance.now(); if (!st.t0) st.t0 = t; st.last = t; st.steps++;
    if (ev.result === 'right') {
      const full = !ev.aidUsed; if (full) st.rights++; else st.aided++;
      st.pos = Math.min(goal, st.pos + (full ? 1 : .5)); st.push = full ? 1 : .5; plate(full ? 'gold' : 'half');
      if (st.filled >= goal) { st.done = true; host.classList.add('rr-open'); setTimeout(() => { try { opts.onGoal && opts.onGoal(stats()); } catch(e) {} }, calm ? 200 : 900); }
    } else { st.notyet++; st.sway = 1; st.v *= .2; host.classList.remove('rr-nope'); void host.offsetWidth; host.classList.add('rr-nope'); }
    return true; }
  function stats(){ const min = st.t0 && st.last > st.t0 ? (st.last - st.t0) / 60000 : 0;
    return {steps: st.steps, rights: st.rights, aided: st.aided, notyet: st.notyet, ignored: st.ignored, filled: st.filled, goal, done: st.done, perMin: min ? +((st.steps - 1) / min).toFixed(1) : null, version: VERSION}; }
  function destroy(){ cancelAnimationFrame(raf); if (ro) ro.disconnect(); else removeEventListener('resize', size); host.innerHTML = ''; host.classList.remove('rr', 'rr-calm', 'rr-open', 'rr-nope'); }
  return {advance, stats, destroy, state: st}; }

window.RoyalRun = {mount, verified, LANDS, VERSION};
})();
