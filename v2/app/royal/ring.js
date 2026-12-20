/* THE ROOM RING (HoS 2026-12-13: "once each door is opened ... spinning options of each of the tabs ... in the picture ... 3D immersive",
   like the turning ring of places in Keser Girls 3.0).
   Behind each door the room's own picture (world-r-room-*) fills the screen; the room's options float in midair on a slow ring in front of
   him (HoS: only the icons). He swipes, taps the arrows or presses left/right to turn it; the one in front grows and turns gently, and its
   name shows below. Tap the front one to open it; tap another to bring it to the front. A place with places inside it opens the next layer
   (setItems: the old layer rises away, the new one flies in).
   Reduce motion: no idle spin, no bob; turns are quick. Used by v2/app/index.html (openPage); the plain list stays for the flat page. */
export function createRing(THREE, canvas, o) {
  let items = o.items || [], n = items.length; const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2;
  /* Chromebooks (4 cores or fewer) and phones: no antialias, pixel ratio 1, about 30 frames a second (HoS 2026-12-15: "no slowness") */
  const lite = Math.min(innerWidth, innerHeight) < 600 || innerWidth < 700 || (navigator.hardwareConcurrency || 4) <= 4;
  const R3 = new THREE.WebGLRenderer({ canvas, antialias: !lite, alpha: true, powerPreference: 'high-performance' }); R3.setClearColor(0x000000, 0);   /* clear: the page's own copy of the room picture shows until this one is drawn */
  R3.setPixelRatio(Math.min(lite ? 1 : 1.5, devicePixelRatio || 1));
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); canvas.style.visibility = 'hidden'; o.lost && o.lost(); }); R3.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 200); scene.add(cam);
  const loader = new THREE.TextureLoader(); let dirtyN = 4;
  const tex = (url, cb) => loader.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; cb && cb(t); dirtyN = 4; });
  const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

  /* the room picture, as big as the view, far behind */
  const bgM = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }); const bg = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bgM); bg.position.z = -40; bg.visible = false; cam.add(bg); let bgAsp = 1.5;
  tex(o.bg, t => { bgM.map = t; bgM.needsUpdate = true; bg.visible = true; bgAsp = t.image.width / t.image.height; size(true); findShine(t.image); });

  /* shine (HoS 2026-12-14: "make the inside room shine more. Shinier"): stars twinkle on the brightest gold and glass of the room picture,
     a slow band of light sweeps across it now and then, and a warm glow stands behind the place in front */
  const starT = ctex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(.12, 'rgba(255,244,200,.9)'); g.addColorStop(.35, 'rgba(255,214,120,.25)'); g.addColorStop(1, 'rgba(255,200,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    x.globalCompositeOperation = 'lighter'; [[128, 5], [5, 128]].forEach(([w, h]) => { const r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,230,160,0)'); x.fillStyle = r; x.fillRect(64 - w / 2, 64 - h / 2, w, h); }); });
  const glowT = ctex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,246,210,.95)'); g.addColorStop(.4, 'rgba(255,214,120,.4)'); g.addColorStop(1, 'rgba(255,200,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const stars = [];
  function findShine(im) { if (reduce || !im || !im.width) return; const W = 96, H = Math.round(96 / bgAsp), c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(im, 0, 0, W, H);
    let d; try { d = x.getImageData(0, 0, W, H).data; } catch (e) { return; } const L = (i, j) => { const k = (j * W + i) * 4; return d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11 + (d[k] - d[k + 2]) * .25; };   /* bright, a little warm */
    const pts = []; for (let j = 2; j < H - 2; j++) for (let i = 2; i < W - 2; i++) { const v = L(i, j); let top = true; for (let b = -2; b <= 2 && top; b++) for (let a = -2; a <= 2; a++) if ((a || b) && L(i + a, j + b) > v) { top = false; break; } if (top) pts.push([v, i, j]); }
    pts.sort((a, b) => b[0] - a[0]); const keep = []; for (const p of pts) { if (keep.length >= 34) break; if (keep.every(q => Math.hypot(q[1] - p[1], q[2] - p[2]) > 6)) keep.push(p); }
    keep.forEach(p => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: starT, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, opacity: 0 })); m.position.set(p[1] / W - .5, .5 - p[2] / H, .01); bg.add(m); stars.push({ m, ph: Math.random() * 6, per: 2 + Math.random() * 2.4, s: .022 + Math.random() * .02 }); }); }
  const sweepM = new THREE.MeshBasicMaterial({ map: ctex(256, 8, (x, w) => { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(.45, 'rgba(255,246,220,.16)'); g.addColorStop(.5, 'rgba(255,250,235,.3)'); g.addColorStop(.55, 'rgba(255,246,220,.16)'); g.addColorStop(1, 'rgba(255,240,200,0)'); x.fillStyle = g; x.fillRect(0, 0, w, 8); }),
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const sweep = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sweepM); sweep.position.z = .02; sweep.rotation.z = -.5; bg.add(sweep); sweep.visible = false;

  /* the ring */
  /* a layer of places on the ring; a new layer (setItems) flies in while the old one rises and fades away */
  let R = 2.1, STEP = TAU / 6, wrap = false, Rv = 0;
  const ring = new THREE.Group(); scene.add(ring); let nodes = []; const leaving = [];
  function build(list) { items = list || []; n = items.length; R = Math.min(canvas.clientWidth && canvas.clientWidth < canvas.clientHeight ? 2.6 : 4.6, Math.max(2.1, n * .62));   /* a phone: a narrower ring, so the icons stay big and none is cut off at the edges */ STEP = n >= 3 ? TAU / n : TAU / 4; wrap = n >= 3;   /* three or more go round (three: one each side, never two in one spot); two: a quarter apart so neither hides */
    nodes = items.map((it, i) => { const g = new THREE.Group(); ring.add(g); const th = i * STEP; g.position.set(Math.sin(th) * R, 0, Math.cos(th) * R);
      const icM = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .05, toneMapped: false, side: THREE.DoubleSide, opacity: 0, color: 0xffffff });
      const ic = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), icM); ic.position.y = 1.1; g.add(ic);
      tex(it.pic, t => { icM.map = t; icM.opacity = 1; icM.needsUpdate = true; const a = t.image.width / t.image.height; ic.scale.set(a >= 1 ? 1.15 : 1.15 * a, a >= 1 ? 1.15 / a : 1.15, 1); });
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); halo.position.set(0, 1.05, -.05); halo.scale.set(2.2, 2.2, 1); g.add(halo);
      ic.userData.i = i; g.scale.setScalar(.001);
      return { g, ic, halo, i, f: 0, in: reduce ? 1 : 0, delay: i * .035 }; }); }
  build(items);
  /* turning: idx is the one in front; ang follows it smoothly; a drag turns it by hand */
  let idx = Math.max(0, Math.min(n - 1, o.start || 0)), ang = -idx * STEP, angV = 0, drag = null, idleAt = performance.now(), lastFront = -1;
  const mod = (a, m) => ((a % m) + m) % m;
  function front() { return wrap ? mod(Math.round(-ang / STEP), n) : Math.max(0, Math.min(n - 1, Math.round(-ang / STEP))); }
  function turn(d) { if (wrap) idx += d; else idx = mod(idx + d, n); idleAt = performance.now(); dirtyN = 4; }
  function goTo(i) { if (wrap) { let d = mod(i - mod(idx, n), n); if (d > n / 2) d -= n; idx += d; } else idx = i; idleAt = performance.now(); }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, cam);
    const h = ray.intersectObjects(nodes.map(nd => nd.ic), false)[0]; return h ? h.object.userData.i : -1; }
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, a: ang, moved: false, t: performance.now() }; canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (drag) { const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) drag.moved = true; if (drag.moved) { ang = drag.a + dx / canvas.clientWidth * 3.2; dirtyN = 4; } }
    else if (e.pointerType === 'mouse') canvas.style.cursor = hit(e) >= 0 ? 'pointer' : ''; });
  canvas.addEventListener('pointerup', e => { const d = drag; drag = null; if (!d) return; idleAt = performance.now();
    if (d.moved) { const k = Math.round(-ang / STEP); idx = wrap ? k : Math.max(0, Math.min(n - 1, k)); return; }
    const i = hit(e); if (i < 0) return; if (i === front() && Math.abs(ang + idx * STEP) < .2) o.open && o.open(i); else goTo(i); });

  /* the camera stands back and a little above, looking down at the front of the ring */
  function size(force) { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; if (!force && w === size.w && h === size.h) return; size.w = w; size.h = h;
    R3.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1 ? 58 : 40; cam.updateProjectionMatrix();
    const D = 40, hh = 2 * D * Math.tan(cam.fov * Math.PI / 360), ww = hh * cam.aspect; if (ww / hh > bgAsp) bg.scale.set(ww, ww / bgAsp, 1); else bg.scale.set(hh * bgAsp, hh, 1); dirtyN = 4; }
  let raf = 0, last = 0, t0 = performance.now(), running = true, px = 0, py = 0;
  addEventListener('pointermove', e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; });
  function frame(now) { raf = requestAnimationFrame(frame); if (lite && now - (last || 0) < 30) return; const dt = Math.min(.1, (now - (last || now)) / 1000); last = now; const t = (now - t0) / 1000; size();
    /* when he has not touched it for a while, the ring turns on by itself, one place at a time */
    if (!reduce && !drag && wrap && now - idleAt > 15000) { turn(1); idleAt = now - 11000; }
    if (!drag) { const target = -idx * STEP; if (reduce) ang = target; else { const K = 38; angV += ((target - ang) * K - angV * 2 * Math.sqrt(K)) * dt; ang += angV * dt; } } else angV = 0;
    ring.rotation.y = ang;
    const tall = cam.aspect < 1, f = front();
    nodes.forEach((nd, i) => { const want = i === f ? 1 : 0; nd.f += (want - nd.f) * Math.min(1, dt * 6);
      nd.g.rotation.y = -ang; /* each faces him */
      const s = .9 + nd.f * .3, hov = reduce ? 0 : (Math.sin(t * 1.4 + i) * .5 + .5) * .08; nd.ic.position.y = .95 + nd.f * .08 + hov * 1.5;
      nd.ic.rotation.y = reduce ? 0 : Math.sin(t * .9 + i) * (.08 + nd.f * .12); if (nd.delay > 0) nd.delay -= dt; else nd.in = Math.min(1, nd.in + dt * 2.8); const ein = 1 - Math.pow(1 - nd.in, 3); nd.g.scale.setScalar(Math.max(.001, s * ein)); nd.ic.position.y += (1 - ein) * -1.2;
      const wp = nd.g.getWorldPosition(new THREE.Vector3()), depth = Math.max(0, Math.min(1, (wp.z + R) / (2 * R))), k = .55 + .45 * depth; nd.ic.material.color.setRGB(k, k, k); nd.halo.material.opacity = reduce ? nd.f * .35 : nd.f * (.85 + Math.sin(t * 2.2) * .15) * ein; });
    if (!reduce) { stars.forEach(g => { const u = ((t + g.ph) % g.per) / 1.1, v = u < 1 ? Math.sin(u * Math.PI) : 0; g.m.material.opacity = v; const k = g.s * (.4 + v * .9); g.m.scale.set(k, k * bgAsp, 1); g.m.material.rotation = t * .7; });
      const sp = (t % 7) / 2.2; sweep.visible = sp < 1; if (sweep.visible) { sweep.scale.set(.32, 2.4 * bgAsp, 1); sweep.position.x = -.8 + sp * 1.6; } }
    if (f !== lastFront) { lastFront = f; o.front && o.front(f); }
    for (let j = leaving.length - 1; j >= 0; j--) { const L = leaving[j]; L.k += dt * 3; const e = Math.min(1, L.k); L.nodes.forEach(nd => { nd.g.scale.setScalar(Math.max(.001, nd.s0 * (1 - e))); nd.ic.position.y = nd.y0 + e * 1.6; });
      if (L.k >= 1) { scene.remove(L.wrapG); L.nodes.forEach(nd => { nd.ic.material.map && nd.ic.material.map.dispose(); nd.ic.material.dispose(); }); leaving.splice(j, 1); } }
    Rv = Rv ? Rv + (R - Rv) * Math.min(1, dt * 4) : R;
    const cz = tall ? Math.max(Rv + 8.2, Rv * 1.12 / (Math.tan(cam.fov * Math.PI / 360) * cam.aspect)) : Rv + 6.4, cy = tall ? 2.5 : 1.9;   /* a phone: the camera steps back until the whole ring fits the width, so no icon is cut off at the edges (fresh review 2026-12-20); the room picture rides with the camera and does not change */
    cam.position.set(px * (reduce ? 0 : .5), cy - py * (reduce ? 0 : .25), cz); cam.lookAt(0, tall ? 1.0 : .95, Rv * .2);
    R3.render(scene, cam); }
  raf = requestAnimationFrame(frame);
  function setItems(list, start) { const old = nodes; old.forEach(nd => { nd.s0 = nd.g.scale.x; nd.y0 = nd.ic.position.y; });
    if (old.length) { /* the old layer stays where it is (in world space) while the ring turns to the new one */ const wrapG = new THREE.Group(); scene.add(wrapG); wrapG.rotation.y = ring.rotation.y; old.forEach(nd => { ring.remove(nd.g); wrapG.add(nd.g); }); leaving.push({ nodes: old, k: reduce ? 1 : 0, wrapG }); }
    build(list); idx = Math.max(0, Math.min(n - 1, start || 0)); ang = -idx * STEP; lastFront = -1; idleAt = performance.now(); dirtyN = 4; }
  return { turn, goTo, setItems, get front() { return front(); },
    dispose() { running = false; cancelAnimationFrame(raf); R3.dispose(); try { R3.forceContextLoss(); } catch (e) {} } };
}
