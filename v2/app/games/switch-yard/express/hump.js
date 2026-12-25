/* v2/app/games/switch-yard/express/hump.js: THE SORTING YARD (G-SWITCH-7, GAME-DEPTH-AUDIT Switchyard L2: "physically shunt freight into
   tracks matching rule"). Before the run he makes up his train in a hump yard, as real yards do: the shunting engine pushes the cut of
   freight cars up the hump; for each car he reads its sentence, throws the points to the track its rule names (the Main line for a whole
   sentence, the Repair depot for a fragment; how / when / where to their sheds) and lets it roll. The car really rolls down the hump,
   through the points he set, along that track, and couples onto the cars already there: the tracks fill up with his sorted cars.
     right: it couples on with a clank (first try counts, as at a junction);
     wrong: it rolls into the wrong track and stops; the why shows; he pulls it back up the hump and sends it again (no first-try count).
   The cars on the Main line become the train he drives next. Judge, why lines and place names: the Switch Yard's own (../bank.js) through
   express.js; nothing here decides an answer. ?hump=0 skips it. Pictures named here: /pics/game-tex-gravel.webp */
export function runHump(o) {
  const { THREE, B, S, lv, n, placeName, esc, lit, sfx, calm, rec, onDone } = o;
  const items = o.items.slice(0, n), it0 = B.item(lv, items[0]), levers = it0.levers.slice(), N = levers.length;
  const OFF = N === 2 ? [-2.6, 2.6] : N === 3 ? [-4, 0, 4] : [-5.4, -1.8, 1.8, 5.4], COLS = ['#2f6ea8', '#c8432f', '#2e9e4f', '#b07a12'];
  const CAR_C = [0x8a3b24, 0x2f5f8a, 0x5d7a2a, 0x7a5a2a, 0x6b3f7a, 0x3f6b6b];
  const root = document.createElement('div'); root.className = 'hx'; root.innerHTML = '<canvas class="hx-c"></canvas><div class="hx-card" id="hxcard" aria-live="polite"></div><div class="hx-btns" id="hxbtns"></div>';
  document.body.appendChild(root); document.body.classList.add('hx-on'); const signs = [];
  const canvas = root.querySelector('canvas'), $ = (s) => root.querySelector(s);
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); } catch (e) { renderer = null; }
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(46, 1, 0.1, 400);
  scene.background = new THREE.Color(0x9cc3e6); scene.fog = new THREE.Fog(0xe8dcc2, 40, 120);
  scene.add(new THREE.HemisphereLight(0xfff4dc, 0x6b5a40, 1.1)); const sun = new THREE.DirectionalLight(0xffffff, 1.2); sun.position.set(10, 30, 14); scene.add(sun);
  const TL = new THREE.TextureLoader(), gt = TL.load('/pics/game-tex-gravel.webp'); gt.colorSpace = THREE.SRGBColorSpace; gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(16, 8);
  { const pt = TL.load('/pics/game-race-pano-meadow.webp'); pt.colorSpace = THREE.SRGBColorSpace; const bd = new THREE.Mesh(new THREE.PlaneGeometry(170, 42), new THREE.MeshBasicMaterial({ map: pt, fog: false })); bd.position.set(4, 14, -34); scene.add(bd); }   /* the meadow and hills behind the yard (library panorama) */
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 50), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 })); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const M = (c, o2) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.7 }, o2 || {}));
  const railM = M(0x8a8a90, { metalness: 0.6, roughness: 0.35 }), tieM = M(0x5a3d22), glowM = OFF.map((_, k) => new THREE.MeshBasicMaterial({ color: COLS[k], transparent: true, opacity: 0, depthWrite: false }));
  /* the line: the hump (x -16 .. -4, crest at -10), the points at x = -2, each track swings out to its place by x = 5, buffers at x = 21 */
  const XC = -10, XP = -2, XF = 5, XB = 21, HUMP = 1.1;
  const yAt = (x) => x < XC ? HUMP : x < -4 ? HUMP * (1 - (x - XC) / (-4 - XC)) : 0;
  const sm = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const zAt = (x, k) => x <= XP ? 0 : OFF[k] * sm((x - XP) / (XF - XP));
  function rails(k, x0, x1, glow) { const g = new THREE.Group(); for (let x = x0; x < x1; x += 0.9) { const xa = x, xb = Math.min(x1, x + 0.9), za = k == null ? 0 : zAt(xa, k), zb = k == null ? 0 : zAt(xb, k), ya = yAt(xa), yb = yAt(xb);
      const len = Math.hypot(xb - xa, zb - za, yb - ya), ang = Math.atan2(-(zb - za), xb - xa), mx = (xa + xb) / 2, mz = (za + zb) / 2, my = (ya + yb) / 2;
      TIES.push(new THREE.Object3D()); { const o = TIES[TIES.length - 1]; o.position.set(mx, my + 0.05, mz); o.rotation.y = ang; o.updateMatrix(); }
      [-0.72, 0.72].forEach((d) => { const o = new THREE.Object3D(); o.position.set(mx, my + 0.16, mz + d * Math.cos(ang)); o.rotation.set(0, ang, Math.atan2(yb - ya, xb - xa)); o.scale.set(len + 0.02, 1, 1); o.updateMatrix(); RAILS.push(o); });
      if (glow) { const gl = new THREE.Mesh(new THREE.BoxGeometry(len + 0.05, 0.04, 1.9), glow); gl.position.set(mx, my + 0.12, mz); gl.rotation.y = ang; g.add(gl); } }
    scene.add(g); return g; }
  const TIES = [], RAILS = [];   /* REV-G-SWITCH-7 SHOULD: every tie and rail piece goes into one instanced mesh each (two draw calls, not hundreds) */
  rails(null, -34, XP);   /* the lead and the hump */
  OFF.forEach((_, k) => rails(k, XP, XB + 0.6, glowM[k]));
  [[TIES, new THREE.BoxGeometry(0.22, 0.1, 2.2), tieM], [RAILS, new THREE.BoxGeometry(1, 0.12, 0.1), railM]].forEach(([L, geo, mat]) => { const im = new THREE.InstancedMesh(geo, mat, L.length); L.forEach((o, i) => im.setMatrixAt(i, o.matrix)); im.instanceMatrix.needsUpdate = true; scene.add(im); });
  const lever = new THREE.Group(); lever.position.set(XP - 1.2, 0, 2.2); scene.add(lever);
  { const base = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.6), M(0x3a3530)); base.position.y = 0.2; lever.add(base); }
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 8), M(0xc8432f)); arm.geometry.translate(0, 0.8, 0); arm.position.y = 0.4; lever.add(arm);
  OFF.forEach((z, k) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 2.0), M(0x8a3b24)); b.position.set(XB + 0.6, 0.45, z); scene.add(b);   /* the buffer stop */
    const sgn = document.createElement('div'); sgn.className = 'hx-sign'; sgn.style.setProperty('--c', COLS[k]); sgn.textContent = it0.pair ? levers[k] : (placeName(lv, levers[k], k) || B.label(levers[k])); root.appendChild(sgn); signs.push({ el: sgn, p: new THREE.Vector3(XB + 0.2, 2.4, z) }); });
  /* the cars: a box van on wheels, each its own colour; the shunting engine pushes from behind */
  function makeCar(k) { const g = new THREE.Group(), body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.6, 1.7), M(CAR_C[k % CAR_C.length])); body.position.y = 1.35; g.add(body);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.16, 1.85), M(0x3a3530)); roof.position.y = 2.22; g.add(roof);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.22, 1.5), M(0x2a2622)); frame.position.y = 0.5; g.add(frame);
    [-1.05, 1.05].forEach((x) => [-0.8, 0.8].forEach((z) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.16, 14), M(0x2a2622, { metalness: 0.4 })); w.rotation.x = Math.PI / 2; w.position.set(x, 0.36, z); g.add(w); }));
    const plate = document.createElement('div'); plate.className = 'hx-num'; plate.textContent = k + 1; root.appendChild(plate); g.userData.plate = plate;
    scene.add(g); return g; }
  const engine = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.5, 1.7), M(0x2f5a3a)); b.position.y = 1.25; engine.add(b); const cab = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.1, 1.8), M(0x6b4a2a)); cab.position.set(-1.0, 2.4, 0); engine.add(cab); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.8, 10), M(0x1a1a1a)); st.position.set(1.2, 2.3, 0); engine.add(st); }
  scene.add(engine);
  const cars = items.map((_, k) => ({ g: makeCar(k), x: XC - 1.8 - 3.5 * k, k: null, v: 0, state: 'wait' })), onTrack = OFF.map(() => 0);
  let cur = 0, set = null, rolling = null, tries = 0, t0 = performance.now(), firstOk = 0, main = 0, done = false, raf = 0, last = performance.now(), bad = [];
  const reach = (k) => XB - 1.9 - 3.45 * onTrack[k];   /* where a car rolling onto track k stops: against the last car there */
  function pos(c) { const x = c.x, k = c.k; const y = yAt(x), z = k == null ? 0 : zAt(x, k), x2 = x + 0.4, z2 = k == null ? 0 : zAt(x2, k); c.g.position.set(x, y, z); c.g.rotation.y = Math.atan2(-(z2 - z), x2 - x); c.g.rotation.z = Math.atan2(yAt(x + 0.5) - yAt(x - 0.5), 1); }
  function card() {
    const id = items[cur], it = B.item(lv, id); let q = esc(it.text); if (it.op !== 'find' && it.text.indexOf('_') >= 0) q = q.replace('_', '<span class="rx-gap"></span>');
    const wk = cur === 0, right = B.judge(lv, id, '').right;   /* the first car is the worked move: he watches the reason, only the right points move */
    $('#hxcard').innerHTML = (wk ? '<div class="rx-tag new">Watch me first</div>' : '<div class="rx-tag">The Sorting Yard · car ' + (cur + 1) + ' of ' + items.length + (tries ? ' · send it again' : '') + '</div>') + '<div class="rx-q' + (it.text.length > 36 ? ' long' : '') + '">' + lit(q) + '</div>' +
      (wk ? '<p class="rx-model">' + esc(B.reveal(lv, id).why) + ' So it goes to <b>' + esc(it.pair ? right : B.label(right)) + '</b>. Throw that switch, then let it roll.</p>' : '<div class="rx-ask">Which track? Throw the points, then let it roll.</div>');
    $('#hxbtns').innerHTML = '<div class="hx-sws">' + levers.map((t, k) => '<button class="rx-sw' + (set === k ? ' set' : '') + '" data-k="' + k + '" style="--c:' + COLS[k] + '"' + (bad.indexOf(k) >= 0 || (wk && t !== right) ? ' disabled' : '') + ' aria-keyshortcuts="' + (k + 1) + '"><b>' + esc(it.pair ? t : B.label(t)) + '</b><small>' + esc(bad.indexOf(k) >= 0 ? 'not this one' : placeName(lv, t, k) || '') + '</small></button>').join('') + '</div>' +
      '<button class="st-go hx-roll" id="hxroll"' + (set == null ? ' disabled' : '') + '>Let it roll!</button>';
    root.querySelectorAll('.rx-sw').forEach((b) => { b.onclick = () => throwTo(+b.dataset.k); }); $('#hxroll').onclick = roll;
    if (!tries) { if (!wk) S.item(); t0 = performance.now(); S.speak((wk ? 'Watch me first. ' : '') + it.say + (wk ? '' : ' Which track?')); }
  }
  function throwTo(k) { if (rolling || done || k < 0 || k >= N || bad.indexOf(k) >= 0) return; if (cur === 0 && levers[k] !== B.judge(lv, items[0], '').right) return; if (set !== k) sfx('game-sfx-lever', 0.5); set = k;
    glowM.forEach((m, i) => { m.opacity = i === k ? 0.55 : 0; }); arm.rotation.x = (k - (N - 1) / 2) * -0.45;
    root.querySelectorAll('.rx-sw').forEach((b) => b.classList.toggle('set', +b.dataset.k === k)); const r = $('#hxroll'); if (r) r.disabled = false; signs.forEach((s, i) => s.el.classList.toggle('on', i === k)); }
  function roll() { if (rolling || done || set == null) return; const c = cars[cur]; c.k = set; c.v = 1.2; c.state = 'roll'; rolling = c; sfx('game-sfx-rails', 0.4);
    root.querySelectorAll('#hxbtns button').forEach((b) => { b.disabled = true; }); }
  function arrived(c) {
    const id = items[cur], pick = levers[c.k], jd = B.judge(lv, id, pick), first = !tries, btn = root.querySelector('.rx-sw[data-k="' + c.k + '"]');
    rolling = null; c.state = 'stop'; onTrack[c.k]++; sfx('game-sfx-couple', 0.6);
    if (o.F && o.F.sparks) o.F.sparks(new THREE.Vector3(c.x + 1.6, 1.2, zAt(c.x, c.k)), 24);
    if (cur > 0) rec(jd.ok, first, performance.now() - t0, btn, pick);   /* the worked move counts for nothing */
    const rv = B.reveal(lv, id);
    if (jd.ok) { if (first && cur > 0) firstOk++; if (it0.pair || PLACE_MAIN(pick)) main++;
      $('#hxcard').insertAdjacentHTML('beforeend', '<div class="rx-why ok"><b>' + esc(S.cheerLine || 'Coupled!') + '</b> ' + esc(rv.why) + '</div>');
      setTimeout(nextCar, calm() ? 900 : 1300); }
    else { tries++; if (N > 2) bad.push(c.k);   /* REV-G-SWITCH-7: with two tracks both stay open, so the retry is still his choice */ const right = jd.right;
      $('#hxcard').insertAdjacentHTML('beforeend', '<div class="rx-why no"><p><b>Wrong track!</b> ' + esc(rv.why) + '</p><p>It goes to <b>' + esc(B.PAIR[B.level(lv).op] ? right : B.label(right)) + '</b>.</p></div>');
      $('#hxbtns').innerHTML = '<button class="st-go hx-roll" id="hxback">Pull it back</button>'; $('#hxback').onclick = pullBack; S.speak(rv.why); }
  }
  function pullBack() { const c = cars[cur]; if (c.state !== 'stop' || done) return; onTrack[c.k]--; c.state = 'back'; rolling = c; sfx('game-sfx-lever', 0.4); $('#hxbtns').innerHTML = '<div class="rx-note">Pulling it back…</div>'; }
  function nextCar() { cur++; set = null; tries = 0; bad = []; glowM.forEach((m) => { m.opacity = 0; }); signs.forEach((s) => s.el.classList.remove('on'));
    if (cur >= items.length) return end(); card(); }
  function end() { done = true;
    $('#hxcard').innerHTML = '<div class="rx-tag">The Sorting Yard</div><div class="rx-q">Sorted! ' + firstOk + ' of ' + (items.length - 1) + ' on your own, right the first time.</div><div class="rx-ask">' + (main ? main + (main === 1 ? ' car is' : ' cars are') + ' on the ' + (it0.pair ? 'train' : 'Main line') + '. They join your express.' : 'Your express is ready.') + '</div>';
    $('#hxbtns').innerHTML = '<button class="st-go hx-roll" id="hxgo">Drive the express!</button>'; $('#hxgo').onclick = close; $('#hxgo').focus(); S.speak('Sorted! Now drive the express.'); }
  function close() { cancelAnimationFrame(raf); removeEventListener('keydown', key, true); removeEventListener('resize', size); root.remove(); document.body.classList.remove('hx-on'); try { renderer && renderer.dispose(); } catch (e) {} onDone({ main, first: firstOk, n: items.length - 1 }); }
  const PLACE_MAIN = (pick) => /^(Sentence)$/.test(pick) || (placeName(lv, pick, levers.indexOf(pick)) === 'Main line');
  function key(e) { if (e.ctrlKey || e.metaKey || e.altKey || document.body.classList.contains('rx-paused')) return;
    if (/^[1-4]$/.test(e.key)) { throwTo(+e.key - 1); e.preventDefault(); e.stopPropagation(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { throwTo(set == null ? 0 : Math.max(0, Math.min(N - 1, set + (e.key === 'ArrowLeft' ? -1 : 1)))); e.preventDefault(); e.stopPropagation(); }
    else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowUp') { const b = $('#hxback') || $('#hxgo'); if (b) b.click(); else roll(); e.preventDefault(); e.stopPropagation(); } }
  addEventListener('keydown', key, true);
  function size() { const w = innerWidth, h = innerHeight, tall = w / h < 0.9; if (renderer) renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = tall ? 62 : 46; camera.updateProjectionMatrix();
    if (tall) { camera.position.set(-28, 17, 0); camera.lookAt(8, -3.5, 0); }   /* a phone looks down the tracks from behind the hump: the fan of tracks fills the tall screen */ else { camera.position.set(4, 19, 25); camera.lookAt(4, -1.5, -1); } }
  addEventListener('resize', size); size();
  const proj = new THREE.Vector3();
  function label(el, p) { proj.copy(p).project(camera); const vis = proj.z < 1; el.style.transform = 'translate(-50%,-50%) translate(' + ((proj.x + 1) / 2 * innerWidth).toFixed(1) + 'px,' + ((1 - proj.y) / 2 * innerHeight).toFixed(1) + 'px)'; el.style.display = vis ? '' : 'none'; }
  function frame(now) { raf = requestAnimationFrame(frame); const dt = Math.min(0.2, (now - last) / 1000) * (window.__rxSpeed || 1); last = now;
    if (document.body.classList.contains('rx-paused')) return;
    const c = rolling;
    if (c && c.state === 'roll') { const slope = c.x > XC && c.x < -4 ? 4.2 : 0, stop = reach(c.k);   /* down the hump it speeds up; on the flat it rolls on and slows to couple gently */
      c.v = Math.max(2.2, c.v + (slope - (c.x > -4 ? 0.5 : 0)) * dt); if (stop - c.x < 3) c.v = Math.max(0.8, Math.min(c.v, (stop - c.x) * 1.6));
      c.x += c.v * dt; if (c.x >= stop) { c.x = stop; arrived(c); } }
    else if (c && c.state === 'back') { c.x -= 7 * dt; if (c.x <= XC - 1.8) { c.x = XC - 1.8; c.k = null; c.state = 'wait'; rolling = null; set = null; glowM.forEach((m) => { m.opacity = 0; }); card(); } }
    /* the waiting cut creeps up to the crest behind the car on it; the engine stays behind the last car */
    cars.forEach((q, i) => { if (i >= cur && q.state === 'wait') { const want = XC - 1.8 - 3.5 * (i - cur); q.x += (want - q.x) * Math.min(1, dt * 3); } pos(q); });
    const tail = cars[cars.length - 1]; engine.position.set(Math.min(tail.state === 'wait' ? tail.x - 3.5 : XC - 5.3, XC - 5.3), HUMP, 0);
    const bt = ($('#hxbtns') && $('#hxbtns').getBoundingClientRect().top) || innerHeight;
    cars.forEach((q, i) => { const pl = q.g.userData.plate; if (!pl) return; if (i < cur || q.state === 'stop') { pl.style.display = 'none'; return; } label(pl, new THREE.Vector3(q.g.position.x, q.g.position.y + 2.9, q.g.position.z)); if (proj.y < 1 && (1 - proj.y) / 2 * innerHeight > bt - 22) pl.style.display = 'none'; });   /* REV-G-SWITCH-7: a car number never sits on the switch buttons */   /* parked cars need no number */
    signs.forEach((s) => label(s.el, s.p));
    if (renderer) renderer.render(scene, camera); }
  card(); raf = requestAnimationFrame(frame);
  return { state: () => ({ cur, set, rolling: !!rolling, onTrack: onTrack.slice(), main, first: firstOk, done, n: items.length, levers: levers.slice(), item: items[cur], bad: bad.slice() }), throwTo, roll, pullBack };
}
