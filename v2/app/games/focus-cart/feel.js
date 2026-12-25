/* v2/app/games/focus-cart/feel.js: CART-FEEL (G-CART part 3, 2026-12-24, session_01RanvkmNQFv2F4bBDimMPvS).
   Each level's race feels like its own times skill, not only its gate (Meir: "an actual different obstacle, rival or mission").
   Library art only (art/models/game-crystal.glb, art/models/game-rock-2.glb via the loop's rocks); code adds movement and labels.
     T1 count by 2s, 5s, 10s: crystals stand in rows in one lane between the gates; each row counts by 2, 5 or 10 and the count pops up
        as he grabs them (5, 10, 15); every crystal and every right gate fills the supply meter.
     T3 start from a fact you know: the rocks of each field fall onto the road ahead of him ("Rockslide ahead!"); a right near-fact gate
        still clears the next field (run.js clearRocks).
     T2 and T4: the named rivals carry name tags above them (the twins; Sam the Champ in gold), so he sees who he races.
     T4 one more group: driving close behind Sam fills one turbo (a draft), at most once in 10 seconds.
   Part 6 (ADOPTED 19:43): the three stages use these parts: crystals in stage 1 (count by the level's numbers), rockslides in the
   canyon (stage 2), Sam's tag and the draft in the summit sprint (stage 3).
   Nothing here pays money or judges an answer; gas, brake, the saved turbo, Pause and the idle rule stay in run.js. */
export function feel(o) {
  const R = o.R, X = R.ctx, P = R.P, THREE = o.THREE, LP = o.LP, LVS = o.LVS, play = document.getElementById('play');
  const W = () => X.renderer.domElement.clientWidth, H = () => X.renderer.domElement.clientHeight, v = new THREE.Vector3();
  const toScreen = (p) => { v.copy(p).project(X.camera); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * W(), (1 - v.y) / 2 * H()]; };
  const layer = document.createElement('div'); layer.id = 'feel'; play.appendChild(layer);
  const F = { crystals: [], pops: [], tags: [], drops: [], fields: [], draftT: 0, draftAt: -1e9, warnAt: -1e9, meshes: null };

  /* ---- name tags (T2 twins, T4 Sam) ---- */
  const named = ['Sam'];   /* Sam the Champ is the summit rival in every race */
  X.rivals.forEach((r) => { if (named.indexOf(r.name) < 0 || !r.sp) return; const el = document.createElement('span'); el.className = 'ftag' + (r.name === 'Sam' ? ' champ' : '');
    el.textContent = r.name === 'Sam' ? 'Sam the Champ' : r.name; layer.appendChild(el); F.tags.push({ r, el }); });

  /* ---- T1 crystals that count by 2, 5 or 10 ---- */
  if (o.crystals) o.load('/models/game-crystal.glb').then((m) => { if (!m) return;
    const box = new THREE.Box3().setFromObject(m), sz = new THREE.Vector3(); box.getSize(sz); m.scale.setScalar(1.5 / Math.max(sz.x, sz.y, sz.z, 0.01));
    const lanes = o.spans || [-3.7, 0, 3.7], gs = o.gates;
    const BY = LP.by || [2, 5, 10];   /* stage 1: rows count by the level's own numbers */
    for (let i = 0; i < Math.min(o.crystals, gs.length - 1); i++) { const by = BY[i % BY.length];
      [70, 118].forEach((d, j) => { const lane = lanes[(i + j * 2) % lanes.length], row = [];
        for (let c = 0; c < 3; c++) { const s = gs[i] + d + c * 7, g = m.clone(); g.position.copy(X.pt(s, lane, 1.0)); X.scene.add(g); row.push({ s, off: lane, g, got: false }); }
        row.forEach((cr, c) => { cr.by = by; cr.row = row; cr.n = c; F.crystals.push(cr); }); }); } });
  const pop = (p, txt) => { const el = document.createElement('b'); el.className = 'fpop'; el.textContent = txt; layer.appendChild(el); F.pops.push({ p: p.clone(), el, t: 0 }); };

  /* ---- T3 rocks fall onto the road ahead ---- */
  if (o.fields) { let last = -1e9; X.ROCKS.forEach((r, i) => { if (r.s < o.fields[0] || r.s > o.fields[1]) return;   /* rockslides fall only in the canyon */ if (r.s - last > 20) F.fields.push({ s: r.s, idx: [], fell: false }); F.fields[F.fields.length - 1].idx.push(i); last = r.s; }); }
  const rocksMesh = () => { if (F.meshes) return F.meshes.length; const ms = []; X.scene.traverse((m) => { if (m.isInstancedMesh && m.instanceMatrix.count === X.ROCKS.length) ms.push(m); }); if (!ms.length) return 0;   /* by capacity: lower quality draws fewer instances (m.count) */
    const z = new THREE.Matrix4().makeScale(0, 0, 0);   /* every instanced part of the rock (a model can have more than one) */
    F.meshes = ms.map((m) => { const mats = []; for (let i = 0; i < m.instanceMatrix.count; i++) { const mm = new THREE.Matrix4(); m.getMatrixAt(i, mm); mats.push(mm); } return { m, mats }; });
    F.fields.forEach((f) => { if (f.s > P.s + 90) f.idx.forEach((i) => { if (!X.ROCKS[i].hit) F.meshes.forEach((q) => q.m.setMatrixAt(i, z)); }); else f.fell = true; });
    F.meshes.forEach((q) => { q.m.instanceMatrix.needsUpdate = true; }); return ms.length; };

  function frame(dt) {
    if (!dt || dt > 0.2) dt = 0.016;
    /* every rock on the road is always drawn, whatever the quality: a rock he can hit must be a rock he can see (cold play 12-25: at low quality
       only a third of them were drawn, and the hidden ones still bumped him) */
    if (rocksMesh()) F.meshes.forEach((q) => { if (q.m.count !== X.ROCKS.length) q.m.count = X.ROCKS.length; });
    /* tags */
    F.tags.forEach((t) => { const d = t.r.s - P.s, p = t.r.sp.visible && d > -8 && d < 150 ? toScreen(v.copy(t.r.sp.position).setY(t.r.sp.position.y + 2.9).clone()) : null;
      if (!p) { t.el.style.display = 'none'; return; } t.el.style.display = ''; t.el.style.transform = 'translate(' + Math.round(p[0]) + 'px,' + Math.round(p[1]) + 'px) translate(-50%,-100%)'; });
    /* crystals: spin, and grab when he drives through */
    F.crystals.forEach((c) => { if (c.got) return; c.g.rotation.y += dt * 2.2;
      if (Math.abs(P.s - c.s) < 1.8 && Math.abs(P.off - c.off) < 1.5 && !P.air) { c.got = true; c.g.visible = false; LVS.cones += c.by; LVS.crystals = (LVS.crystals || 0) + 1;
        const k = c.row.filter((x) => x.got).length; pop(c.g.position, String(k * c.by)); o.sound('game-sfx-crystal', 0.35); o.missionShow();
        if (k === 3) o.say('Count by ' + c.by + 's: ' + c.by + ', ' + 2 * c.by + ', ' + 3 * c.by + '!'); } });
    F.pops = F.pops.filter((q) => { q.t += dt; const p = toScreen(q.p.clone().setY(q.p.y + 1 + q.t * 2)); if (!p || q.t > 1.1) { q.el.remove(); return false; }
      q.el.style.transform = 'translate(' + Math.round(p[0]) + 'px,' + Math.round(p[1]) + 'px) translate(-50%,-50%)'; q.el.style.opacity = String(1 - q.t / 1.1); return true; });
    /* rockslides */
    if (F.fields.length && rocksMesh()) {
      F.fields.forEach((f) => { if (f.fell || f.s - P.s > 85) return; f.fell = true; const now = performance.now();
        const left = f.idx.filter((i) => !X.ROCKS[i].hit); if (!left.length) return;
        if (now - F.warnAt > 9000) { F.warnAt = now; o.banner('<b>Rockslide ahead!</b> Steer to the open lane.'); o.sound('game-sfx-stone-2', 0.5); }
        left.forEach((i, n) => F.drops.push({ i, t: -n * 0.12 })); });
      if (F.drops.length) { const tmp = new THREE.Matrix4(), pos = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
        F.drops = F.drops.filter((d) => { d.t += dt; if (X.ROCKS[d.i].hit) return false; const k = Math.max(0, Math.min(1, d.t / 0.7));
          F.meshes.forEach((M) => { M.mats[d.i].decompose(pos, q, sc); pos.y += (1 - k * k) * 14; tmp.compose(pos, q, sc); M.m.setMatrixAt(d.i, tmp); M.m.instanceMatrix.needsUpdate = true; });
          if (k >= 1 && !d.thud) { d.thud = true; if (X.F && X.F.spray) X.F.spray(X.pt(X.ROCKS[d.i].s, X.ROCKS[d.i].off, 0.3), 1, 8); } return k < 1; }); } }
    /* T4: the draft behind Sam */
    if (!o.stageNow || o.stageNow() === 2) { const sam = X.rivals.find((r) => r.name === 'Sam'), d = sam ? sam.s - P.s : 99;   /* the summit: the draft behind Sam */
      if (sam && d > 2 && d < 13 && Math.abs((sam.off || 0) - P.off) < 1.8 && !P.done) F.draftT += dt; else F.draftT = Math.max(0, F.draftT - dt * 2);
      if (F.draftT > 1.6 && performance.now() - F.draftAt > 10000 && (P.bank || 0) < (o.cap ? o.cap() : 2)) { F.draftT = 0; F.draftAt = performance.now(); P.bank = (P.bank || 0) + 1;
        o.banner('<b>Draft!</b> Right behind Sam: one more turbo.'); o.sound('game-sfx-crystal', 0.5); } }
  }
  return { frame, F };
}
