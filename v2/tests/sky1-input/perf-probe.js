/* Sky Command proof 9b probe, put into Valley Post or Island Relief with page.addInitScript({ path }): measures in the page itself, no game change.
   - load: ms from navigation to his plane model on the scene, and to the island/airstrip models;
   - frames: real requestAnimationFrame gaps, split by flying and each landing phase (glide, roll, stop, go): median fps, 10th-percentile fps, worst frame;
   - model cost: renderer draw calls and triangles, worst seen flying and landing;
   - clip: every 250 ms, an edge arrow or the card that runs off the side of the screen.
   - overlap: every 250 ms, the card, counters, hold row, hint, landing panel and every flag on the screen, pairs that cover each other (more than 3 px).
   window.__probe.report() gives it all. */
(() => {
  const G = () => window.__relief || window.__valley || window.__sky;   /* __sky: the race */ const T0 = performance.now();
  const P = { load: {}, frames: {}, cost: { fly: { calls: 0, tris: 0 }, land: { calls: 0, tris: 0 } }, ov: { samples: 0, hits: 0, kinds: {}, first: [] }, clip: { edge: 0, card: 0, first: [] } };
  let last = 0;
  function frame(t) {
    const g = G();
    if (g && g.M) { if (!P.load.plane && g.M.plane) P.load.plane = Math.round(t - T0); if (!P.load.world && (g.M.strip || g.M.isl || (g.POSTS && g.M.plane))) P.load.world = Math.round(t - T0); }
    const started = g && g.P && ![...document.querySelectorAll('.ov')].some((o) => o.style.display && o.style.display !== 'none') && (g.P.t || 0) > 1;
    if (started && last && document.visibilityState === 'visible') { const ph = g.P.land ? g.P.land.ph : g.P.landed ? 'landed' : (g.P.landing ? g.P.landing.ph : 'fly'); (P.frames[ph] = P.frames[ph] || []).push(t - last);
      const inf = g.renderer && g.renderer.info && g.renderer.info.render; if (inf) { const c = P.cost[ph === 'fly' ? 'fly' : 'land']; c.calls = Math.max(c.calls, inf.calls); c.tris = Math.max(c.tris, inf.triangles); } }
    last = t; requestAnimationFrame(frame); }
  requestAnimationFrame(frame);
  const box = (el) => { if (!el) return null; const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return null; const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1 ? r : null; };
  const hit = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 3 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 3;
  setInterval(() => { const g = G(); if (!g || !g.P || !(g.P.t > 1)) return;
    const items = [['card', '#card'], ['counters', '#hud'], ['hold', '#hold'], ['hint', '#toast.on'], ['panel', '#glide']].map(([n, s]) => [n, box(document.querySelector(s)), s]).filter((x) => x[1]);
    document.querySelectorAll('#labels .tg').forEach((el, i) => { const r = box(el); if (r) items.push([el.classList.contains('edge') ? 'edge' : 'flag', r, el.textContent + ' [' + el.className.replace('tg', '').trim() + ' ' + (el.style.scale || '') + ' @' + Math.round(parseFloat(el.style.top)) + ']']); });
    for (const [n, r, d] of items) if ((n === 'edge' || n === 'card') && (r.left < -1 || r.right > innerWidth + 1)) { P.clip[n]++; if (P.clip.first.length < 6) P.clip.first.push(n + ' "' + String(d).slice(0, 30) + '" ' + Math.round(r.left) + '..' + Math.round(r.right) + ' of ' + innerWidth); }   /* an edge arrow or the card cut off by the screen side */
    P.ov.samples++; let any = false;
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) { const A = items[i], B = items[j]; if (A[0] === 'edge' && B[0] === 'edge') continue; if (!hit(A[1], B[1])) continue;
      if ((A[0] === 'flag' || A[0] === 'edge') && (B[0] === 'flag' || B[0] === 'edge') && A[0] !== B[0]) continue;   /* an edge chip beside a flag: different places on the screen edge, not counted */
      any = true; const k = [A[0], B[0]].sort().join('+'); P.ov.kinds[k] = (P.ov.kinds[k] || 0) + 1;
      if (P.ov.first.length < 6) P.ov.first.push(k + ': "' + String(A[2]).slice(0, 44) + '" / "' + String(B[2]).slice(0, 44) + '" at ' + Math.round(A[1].left) + ',' + Math.round(A[1].top) + ' and ' + Math.round(B[1].left) + ',' + Math.round(B[1].top) + ' (card "' + (document.getElementById('cardB') || {}).textContent + '")'); }
    if (any) P.ov.hits++; }, 250);
  const sum = (a) => { if (!a || !a.length) return null; const s = a.slice().sort((x, y) => x - y), q = (f) => s[Math.min(s.length - 1, Math.floor(f * s.length))];
    return { frames: s.length, fps: +(1000 / q(0.5)).toFixed(1), fps10: +(1000 / q(0.9)).toFixed(1), worstMs: Math.round(s[s.length - 1]) }; };
  window.__probe = { report: () => { const fr = {}; Object.keys(P.frames).forEach((k) => { fr[k] = sum(P.frames[k]); }); const land = [].concat(...Object.keys(P.frames).filter((k) => k !== 'fly').map((k) => P.frames[k]));
    return { load: P.load, frames: fr, landingAll: sum(land), cost: P.cost, overlap: P.ov, clip: P.clip }; } };
})();
