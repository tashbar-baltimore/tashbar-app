/* Sky Command: the first-flight coach and the cards read aloud (proof 13; Meir: a pre-reader visual + spoken tutorial where it fits).
   Valley Post and Island Relief never spoke (REV-SKY-AV). Now:
   - every new card is read aloud by the lesson voice (window.STAGE.speak: "8 × 8" is said "8 times 8"), so a boy who reads slowly hears
     the fact and the ask; the same card is not read twice, and a line he must act on fast (right, wrong) is read at once;
   - his first flight (or ?coach=1) has a coach: one step at a time, the button he needs glows and pulses, a short line sits right above
     it and is spoken, and the step ends when he DOES it (flies faster, turns, drops). Nothing waits on the coach and nothing is lost: the
     game runs as always, the coach only points. If he does nothing for 8 s the line is said once more. ?coach=0 turns it off. */
export function skyCoach({ steps, say, on, done }) {
  const css = document.createElement('style');
  css.textContent = '#pads button.coach{outline:4px solid #ffd23f;outline-offset:3px;animation:skyCoach 1s ease-in-out infinite}' +
    '@keyframes skyCoach{50%{outline-color:#fff6c2;transform:scale(1.06)}}' +
    '#coachL{position:fixed;z-index:30;max-width:min(78vw,360px);background:#fffdf4;color:#20304a;border:3px solid #ffd23f;border-radius:16px;' +
    'padding:8px 14px;font:700 clamp(17px,2.4vw,22px)/1.25 system-ui,sans-serif;box-shadow:0 6px 16px #0005;pointer-events:none;display:none}' +
    '#coachL:after{content:"";position:absolute;left:var(--ax,50%);bottom:-13px;margin-left:-11px;border:11px solid transparent;border-bottom:0;border-top-color:#ffd23f}';
  document.head.appendChild(css);
  const L = document.createElement('div'); L.id = 'coachL'; document.body.appendChild(L);
  const C = { i: -1, active: on, t0: 0, again: false, log: [], did: false };
  /* a step ends when he presses its button (or one of its keys): what he did, not where the plane happens to be */
  const hit = (ok) => { if (C.active && C.i >= 0 && ok(steps[C.i])) C.did = true; };
  addEventListener('pointerdown', (e) => hit((s) => s.btn.some((id) => e.target.closest && e.target.closest('#' + id))), true);
  addEventListener('keydown', (e) => hit((s) => (s.keys || []).includes(e.code)), true);
  const lit = (ids, v) => ids.forEach((id) => { const b = document.getElementById(id); if (b) b.classList.toggle('coach', v); });
  function place() { const s = steps[C.i]; if (!s) return; const b = s.btn.map((id) => document.getElementById(id)).filter((x) => x && x.offsetParent);
    if (!b.length) { L.style.display = 'none'; return; }
    const r = b.map((x) => x.getBoundingClientRect()), l = Math.min(...r.map((q) => q.left)), rt = Math.max(...r.map((q) => q.right)), top = Math.min(...r.map((q) => q.top)), cx = (l + rt) / 2;
    L.style.display = 'block'; const w = L.offsetWidth, h = L.offsetHeight, x = Math.max(8, Math.min(innerWidth - w - 8, cx - w / 2));
    L.style.left = x + 'px'; L.style.top = Math.max(8, top - h - 16) + 'px'; L.style.setProperty('--ax', Math.max(14, Math.min(w - 14, cx - x)) + 'px'); }
  function next() { if (C.i >= 0) lit(steps[C.i].btn, false); C.i++; C.again = false; C.did = false; C.t0 = performance.now();
    const s = steps[C.i]; if (!s) { C.active = false; L.style.display = 'none'; if (done) done(); return; }
    lit(s.btn, true); L.textContent = s.line; place(); say(s.line); C.log.push({ step: C.i, line: s.line, t: Math.round(performance.now()) }); }
  C.start = () => { if (C.active && C.i < 0) next(); };
  C.tick = () => { if (!C.active || C.i < 0) return; const s = steps[C.i];
    if (C.did || (s.done && s.done())) { C.log[C.log.length - 1].doneMs = Math.round(performance.now() - C.t0); next(); return; }
    if (!C.again && performance.now() - C.t0 > 8000) { C.again = true; say(s.line); } };
  C.place = place; C.stop = () => { if (C.i >= 0 && steps[C.i]) lit(steps[C.i].btn, false); C.active = false; L.style.display = 'none'; };
  C.state = () => ({ active: C.active, step: C.i, line: C.active && steps[C.i] ? steps[C.i].line : null, lit: [...document.querySelectorAll('#pads button.coach')].map((b) => b.id), log: C.log });
  return C;
}
/* a card read aloud once: b is the big line, s the small one; urgent (right / wrong) is said at once, anything else when it is new */
export function cardVoice(say) { let lastB = '', lastT = 0, hold = 0, pend = null;
  const talking = () => { try { return speechSynthesis.speaking; } catch (e) { return false; } };
  const V = { said: 0,
    card(b, s, k) { const now = performance.now(), urgent = k === 'bad' || k === 'good';
      if (now < hold) { pend = [b, s]; return; }   /* the coach is talking: this card is read right after */
      if (!urgent && (b === lastB || now - lastT < 1500)) { if (b !== lastB) pend = [b, s]; return; }
      pend = null; lastB = b; lastT = now; V.said++; say(b + (s ? (/[.!?]$/.test(b) ? ' ' : '. ') + s : '')); },
    pend(b, s) { pend = [b, s]; },
    tick() { const now = performance.now(); if (pend && now >= hold && now - lastT >= 1500 && !talking()) { const [b, s] = pend; pend = null; if (b !== lastB) { lastB = b; lastT = now; V.said++; say(b + (s ? (/[.!?]$/.test(b) ? ' ' : '. ') + s : '')); } } },
    holdFor(ms) { hold = performance.now() + ms; } };
  return V; }
