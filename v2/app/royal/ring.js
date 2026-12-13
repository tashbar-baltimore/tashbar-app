/* THE ROOM RING (HoS 2026-12-13: "once each door is opened ... spinning options of each of the tabs ... in the picture ... 3D immersive",
   like the turning ring of places in Keser Girls 3.0).
   Behind each door the room's own picture (world-r-room-*) fills the screen; the room's options float on a slow gold ring on the floor in
   front of him, each on a glowing gold disc. He swipes, taps the arrows or presses left/right to turn it; the one in front grows, glows and
   turns gently, and its name shows below. Tap the front one to open it; tap another to bring it to the front.
   Reduce motion: no idle spin, no bob; turns are quick. Used by v2/app/index.html (openPage); the plain list stays for the flat page. */
export function createRing(THREE, canvas, o) {
  const items = o.items || [], n = items.length, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2;
  const R3 = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  R3.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R3.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 200); scene.add(cam);
  const loader = new THREE.TextureLoader(); let dirtyN = 4;
  const tex = (url, cb) => loader.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; cb && cb(t); dirtyN = 4; });
  const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const glowT = ctex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,248,220,1)'); g.addColorStop(.35, 'rgba(255,222,140,.5)'); g.addColorStop(1, 'rgba(255,210,120,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const shadowT = ctex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(40,25,10,.5)'); g.addColorStop(1, 'rgba(40,25,10,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  /* a gold disc seen from above: polished gold with an engraved inner ring and a soft light in the middle */
  const discT = ctex(256, 256, (x) => { const C = 128; let g = x.createRadialGradient(C - 30, C - 30, 6, C, C, C); g.addColorStop(0, '#FFF2C2'); g.addColorStop(.6, '#E2AE48'); g.addColorStop(.92, '#9C6C1C'); g.addColorStop(1, 'rgba(120,80,20,0)'); x.fillStyle = g; x.beginPath(); x.arc(C, C, C - 1, 0, TAU); x.fill();
    x.strokeStyle = 'rgba(110,70,15,.7)'; x.lineWidth = 3; x.beginPath(); x.arc(C, C, C * .74, 0, TAU); x.stroke(); x.strokeStyle = 'rgba(255,246,210,.85)'; x.lineWidth = 1.5; x.beginPath(); x.arc(C, C, C * .74 + 2.5, 0, TAU); x.stroke();
    x.strokeStyle = 'rgba(255,246,210,.6)'; x.lineWidth = 2; x.beginPath(); x.arc(C, C, C * .9, 0, TAU); x.stroke(); });
  const ringT = ctex(512, 512, (x) => { const C = 256; x.strokeStyle = 'rgba(255,214,120,.9)'; x.lineWidth = 5; x.shadowColor = 'rgba(255,214,120,1)'; x.shadowBlur = 18; x.beginPath(); x.arc(C, C, C * .86, 0, TAU); x.stroke(); x.lineWidth = 2; x.beginPath(); x.arc(C, C, C * .78, 0, TAU); x.stroke(); });

  /* the room picture, as big as the view, far behind */
  const bgM = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }); const bg = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bgM); bg.position.z = -40; cam.add(bg); let bgAsp = 1.5;
  tex(o.bg, t => { bgM.map = t; bgM.needsUpdate = true; bgAsp = t.image.width / t.image.height; size(true); });

  /* the ring */
  const R = Math.max(2.1, n * .62), STEP = TAU / Math.max(n, 4), wrap = n >= 4;
  const ring = new THREE.Group(); scene.add(ring);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(R * 2.5, R * 2.5), new THREE.MeshBasicMaterial({ map: ringT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .55, toneMapped: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = .01; scene.add(floor);
  const nodes = items.map((it, i) => { const g = new THREE.Group(); ring.add(g); const th = i * STEP; g.position.set(Math.sin(th) * R, 0, Math.cos(th) * R);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(.62, 48), new THREE.MeshBasicMaterial({ map: discT, transparent: true, toneMapped: false })); disc.rotation.x = -Math.PI / 2; disc.position.y = .03; g.add(disc);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: shadowT, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .02; g.add(sh);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, toneMapped: false })); glow.position.y = .8; glow.scale.set(2.2, 2.2, 1); g.add(glow);
    const icM = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .05, toneMapped: false, side: THREE.DoubleSide, opacity: 0, color: 0xffffff });
    const ic = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), icM); ic.position.y = 1.1; g.add(ic);
    tex(it.pic, t => { icM.map = t; icM.opacity = 1; icM.needsUpdate = true; const a = t.image.width / t.image.height; ic.scale.set(a >= 1 ? 1.15 : 1.15 * a, a >= 1 ? 1.15 / a : 1.15, 1); });
    ic.userData.i = i; disc.userData.i = i;
    return { g, ic, glow, disc, i, f: 0 }; });

  /* turning: idx is the one in front; ang follows it smoothly; a drag turns it by hand */
  let idx = Math.max(0, Math.min(n - 1, o.start || 0)), ang = -idx * STEP, drag = null, idleAt = performance.now(), lastFront = -1;
  const mod = (a, m) => ((a % m) + m) % m;
  function front() { return wrap ? mod(Math.round(-ang / STEP), n) : Math.max(0, Math.min(n - 1, Math.round(-ang / STEP))); }
  function turn(d) { if (wrap) idx += d; else idx = Math.max(0, Math.min(n - 1, idx + d)); idleAt = performance.now(); dirtyN = 4; }
  function goTo(i) { if (wrap) { let d = mod(i - mod(idx, n), n); if (d > n / 2) d -= n; idx += d; } else idx = i; idleAt = performance.now(); }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, cam);
    const h = ray.intersectObjects(nodes.flatMap(nd => [nd.ic, nd.disc]), false)[0]; return h ? h.object.userData.i : -1; }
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
  function frame(now) { raf = requestAnimationFrame(frame); const dt = Math.min(.1, (now - (last || now)) / 1000); last = now; const t = (now - t0) / 1000; size();
    /* when he has not touched it for a while, the ring turns on by itself, one place at a time */
    if (!reduce && !drag && wrap && now - idleAt > 7000) { turn(1); idleAt = now - 3500; }
    if (!drag) { const target = -idx * STEP; ang += (target - ang) * Math.min(1, dt * (reduce ? 20 : 5)); }
    ring.rotation.y = ang;
    const tall = cam.aspect < 1, f = front();
    nodes.forEach((nd, i) => { const want = i === f ? 1 : 0; nd.f += (want - nd.f) * Math.min(1, dt * 6);
      nd.g.rotation.y = -ang; /* each faces him */
      const s = .9 + nd.f * .3, hov = reduce ? 0 : (Math.sin(t * 1.4 + i) * .5 + .5) * .08; nd.ic.position.y = nd.ic.scale.y / 2 + .12 + nd.f * .1 + hov;
      nd.ic.rotation.y = reduce ? 0 : Math.sin(t * .9 + i) * (.08 + nd.f * .12); nd.g.scale.setScalar(s);
      nd.glow.material.opacity = nd.f * (.75 + Math.sin(t * 2.2) * .12); nd.glow.position.y = nd.ic.position.y;
      const wp = nd.g.getWorldPosition(new THREE.Vector3()), depth = Math.max(0, Math.min(1, (wp.z + R) / (2 * R))), k = .55 + .45 * depth; nd.ic.material.color.setRGB(k, k, k); nd.disc.material.color.setRGB(k, k, k); });
    if (f !== lastFront) { lastFront = f; o.front && o.front(f); }
    const cz = R + (tall ? 8.2 : 6.4), cy = tall ? 2.5 : 1.9;
    cam.position.set(px * (reduce ? 0 : .5), cy - py * (reduce ? 0 : .25), cz); cam.lookAt(0, tall ? 1.0 : .95, R * .2);
    R3.render(scene, cam); }
  raf = requestAnimationFrame(frame);
  return { turn, goTo, get front() { return front(); },
    dispose() { running = false; cancelAnimationFrame(raf); R3.dispose(); try { R3.forceContextLoss(); } catch (e) {} } };
}
