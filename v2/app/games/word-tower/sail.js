/* v2/app/games/word-tower/sail.js: THE SAIL HOME (seat G-TOWER, MONDAY "GAME LOOP FIRST", Meir 2026-12-22: "a real normal racing game,
   not a quiz with effects"). He STEERS the Shoshana himself across the night sea toward the lighthouse, in 3D, from behind:
     - hold Left / Right (arrows, A D, the big arrow buttons, or a finger held on either side of the sea): she slides across the water;
       a cross-wind pushes her and changes as she goes, so he keeps steering;
     - rocks on every stretch to dodge (a hit: a harmless bump, spray, she slows down);
     - THE REEF: every message from the boat has a reef across the sea with three gaps, one lantern in each gap. On a "pick" message
       the lanterns are his three answers: he steers into the gap of the one he chose and sails through it (Up / the Go button).
       On a "tap the word / the sentence" message he taps the answer in the message; the beam then lights the one safe gap.
       Right: the beam lights the gap, the sails fill (a real boost), and the dark gaps show their hidden rocks.
       Wrong: a harmless wave pushes her back from the reef; that lantern goes out; he reads again.
     - NO CLOCK ON HIS THINKING: she always stops and waits before the reef until he has answered.
     - the skill gives the advantage: a right answer the FIRST time fills the sails; reading fast and right means she never has to stop,
       so his time home is shorter (his best time per floor is kept); on a two-boat night he can overtake Captain Turner.
     - the lighthouse ahead grows as she comes home; at the end, the dock and fireworks.
   The page (game.js) owns right and wrong (TOWERBANK.judge); this file only moves, lights and splashes. Calm: no shake, no lightning,
   fewer drops (GFX.calm). Shared kit: stage/gfx-kit.js (quality, meter, fx particles, crisp labels).
   Pictures and models named here (so v2/build.js copies them): /models/game-boat-3.glb /models/game-boat-2.glb /models/game-rock-2.glb
   /models/game-lantern-2.glb /pics/game-tex-water.webp /pics/core-c45-b5-cover.webp /pics/game-harbour-gull-up.webp
   /pics/game-harbour-gull-down.webp /pics/game-plank-2-flat.webp /pics/game-wt-reb-shimon-2.webp */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
import GFX from '../../stage/gfx-kit.js';

const SPAN = 4.2, GAPH = 1.5, STRETCH = 64, HOLD = 11, EDGE = 9.5;
const COL = [0xffbf3a, 0x4fe07a, 0xff6b5a];
const NEAR = ['Close one!', 'Just missed it!', 'Nice steering!', 'That was close!', 'Whoosh!'];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }

let W = null, loading = null;
const waiters = [];
function world() {
  if (W || loading) return loading;
  loading = (async () => {
    const canvas = document.createElement('canvas'); canvas.className = 'ws-cv'; canvas.setAttribute('aria-hidden', 'true');
    let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, 1, 0.1, 400);
    scene.background = new THREE.Color(0x152034); scene.fog = new THREE.Fog(0x1c2a42, 30, 150);
    const hemi = new THREE.HemisphereLight(0x9fb8e8, 0x0c1424, 1.15), moon = new THREE.DirectionalLight(0xdfe8ff, 1.5); moon.position.set(-20, 30, 10); scene.add(hemi, moon);
    const glow = new THREE.PointLight(0xffd27a, 0, 30, 1.6); scene.add(glow);
    const TL = new THREE.TextureLoader(), tex = (u) => { const t = TL.load(u); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const water = tex('/pics/game-tex-water.webp'); water.wrapS = water.wrapT = THREE.RepeatWrapping; water.repeat.set(14, 20); water.anisotropy = 4;
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(220, 320), new THREE.MeshStandardMaterial({ map: water, color: 0x3b5f80, roughness: 0.3, metalness: 0.15 }));
    sea.rotation.x = -Math.PI / 2; scene.add(sea);
    /* the lighthouse of the book cover, far ahead: it grows as she comes home (the edges fade into the night sky) */
    const lh = await new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = '/pics/core-c45-b5-cover.webp'; });
    let tower = null;
    if (lh) { const c = document.createElement('canvas'); c.width = 512; c.height = 560; const g = c.getContext('2d');
      g.drawImage(lh, 0, 0, lh.width, lh.height * 0.82, 0, 0, 512, 560);
      g.globalCompositeOperation = 'destination-in'; const gr = g.createRadialGradient(256, 250, 120, 256, 280, 300); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.75, 'rgba(0,0,0,.9)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 560);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      tower = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, fog: false, transparent: true, depthWrite: false })); tower.center.set(0.5, 0.06); tower.renderOrder = -1; scene.add(tower); }
    const gl = new GLTFLoader(), load = (u) => new Promise((res) => gl.load(u, (g) => res(g.scene), undefined, () => res(null)));
    const [boatS, turnS, rockS, lanS] = await Promise.all(['/models/game-boat-3.glb', '/models/game-boat-2.glb', '/models/game-rock-2.glb', '/models/game-lantern-2.glb'].map(load));
    function fit(o, size) { if (!o) return new THREE.Group(); o = o.clone(true); const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()); o.scale.multiplyScalar(size / Math.max(sz.x, sz.y, sz.z, 1e-3)); o.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(o); o.position.y -= b2.min.y; o.position.x -= (b2.min.x + b2.max.x) / 2; o.position.z -= (b2.min.z + b2.max.z) / 2; const g = new THREE.Group(); g.add(o); return g; }
    const Q = GFX.quality(renderer, { key: 'word-tower', start: 1 });
    const boat = new THREE.Group(), hull = fit(boatS, 3.4); hull.rotation.y = Math.PI; boat.add(hull); scene.add(boat);
    const turner = new THREE.Group(), th = fit(turnS || boatS, 3.6); th.rotation.y = Math.PI; turner.add(th); scene.add(turner); turner.visible = false;
    const rockM = fit(rockS, 2.4); rockM.updateMatrixWorld(true); const rocks = GFX.propsFromModel(scene, rockM, 60, null);
    const lanM = fit(lanS, 1.6); lanM.updateMatrixWorld(true); const lans = GFX.propsFromModel(scene, lanM, 8, null);
    /* the lantern lights of a reef (code draws only light) */
    const dc = document.createElement('canvas'); dc.width = dc.height = 64; { const g = dc.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
    const dot = new THREE.CanvasTexture(dc);
    const halos = [0, 1, 2].map((j) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: COL[j], transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.scale.set(3.2, 3.2, 1); scene.add(s); return s; });
    /* the beam of the lighthouse onto the safe gap: a long soft cone of light */
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 3.4, 1, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    beam.geometry.translate(0, 0.5, 0); beam.geometry.rotateX(Math.PI / 2); scene.add(beam);
    /* the gull that rides along (two-frame flap) */
    const gu = tex('/pics/game-harbour-gull-up.webp'), gd = tex('/pics/game-harbour-gull-down.webp');
    const gull = new THREE.Sprite(new THREE.SpriteMaterial({ map: gu, transparent: true })); gull.scale.set(1.3, 1.3, 1); scene.add(gull);
    /* the dock and Reb Shimon at the end */
    const plank = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex('/pics/game-plank-2-flat.webp'), transparent: true })); plank.center.set(0.5, 0.2); plank.scale.set(9, 3.4, 1); plank.visible = false; scene.add(plank);
    const shimon = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex('/pics/game-wt-reb-shimon-2.webp'), transparent: true })); shimon.center.set(0.5, 0); shimon.scale.set(2.6, 2.6, 1); shimon.visible = false; scene.add(shimon);
    /* rain: a box of streaks around the camera */
    const NR = 420, rg = new THREE.BufferGeometry(), rp = new Float32Array(NR * 6); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
    const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xa9c4e8, transparent: true, opacity: 0.45, fog: false })); rain.frustumCulled = false; scene.add(rain);
    for (let i = 0; i < NR; i++) { rp[i * 6] = (Math.random() - 0.5) * 50; rp[i * 6 + 1] = Math.random() * 20; rp[i * 6 + 2] = -Math.random() * 60 + 10; }
    const F = GFX.fx(scene, camera, Q); F.night = true;
    const M = GFX.meter();
    W = { canvas, renderer, scene, camera, hemi, moon, glow, water, sea, tower, boat, hull, turner, rocks, lans, halos, beam, gull, gu, gd, plank, shimon, rain, rp, NR, F, Q, M };
    Q.set(Q.q < 0 ? 1 : Q.q);
    return W;
  })();
  loading.then((w) => { W = w; S.ready = !!w; S.failed = !w; waiters.splice(0).forEach((f) => f(!!w)); });
  return loading;
}

/* mount a night on host (the play screen). o: { mode, two, still(), onPick(lane), onPassed(), onRock(), onHome() } */
function mount(host, o) {
  const w = W; if (!w) return null; o = o || {};
  const { renderer, scene, camera, F } = w;
  const r = rnd((Math.random() * 1e9) | 0);
  const d = document.createElement('div'); d.className = 'ws-run'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'The sea: steer the Shoshana');
  d.innerHTML = '<div class="ws-tags"></div><div class="ws-pad"><button class="ws-b" data-k="L" aria-label="Steer left">\u25c0</button><button class="ws-b ws-go" data-k="U" aria-label="Sail ahead">\u25b2</button><button class="ws-b" data-k="R" aria-label="Steer right">\u25b6</button></div>' +
    '<div class="ws-say" hidden></div><div class="ws-time" aria-hidden="true"></div><p class="ws-phase" aria-live="polite"></p>';
  d.insertBefore(w.canvas, d.firstChild); host.appendChild(d);
  const tags = d.querySelector('.ws-tags'), sayEl = d.querySelector('.ws-say'), timeEl = d.querySelector('.ws-time'), pad = d.querySelector('.ws-pad'), phaseEl = d.querySelector('.ws-phase'); pad.appendChild(phaseEl);   /* the phase line sits right above the buttons that sail her, on every screen */
  let paused = false;   /* G-TOWER pass 4: Pause stops the world, the clock and his input; resume goes on from the same place */
  const LB = GFX.labels(camera, tags, { ref: 14, gap: 10 });
  const calm = () => GFX.calm() || (o.still && o.still());
  /* input: keys held, pointer held on a side of the sea or on a button; Up / W / the Go button sails ahead from the reef */
  let side = 0; const held = { L: 0, R: 0, U: 0 }, KEYS = { ArrowLeft: 'L', a: 'L', A: 'L', ArrowRight: 'R', d: 'R', D: 'R', ArrowUp: 'U', w: 'U', W: 'U' };
  const typing = () => { const a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'); };
  const kd = (e) => { if (typing() || paused) return; const k = KEYS[e.key]; if (k) { if (!held[k] && k === 'U') go(); held[k] = 1; e.preventDefault(); } };
  const ku = (e) => { const k = KEYS[e.key]; if (k) { held[k] = 0; e.preventDefault(); } };
  const blur = () => { held.L = held.R = held.U = 0; side = 0; };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku); window.addEventListener('blur', blur); document.addEventListener('visibilitychange', blur);
  d.querySelectorAll('.ws-b').forEach((b) => { const k = b.dataset.k; b.onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); held[k] = 1; if (k === 'U') go(); try { b.setPointerCapture(e.pointerId); } catch (x) {} };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => { held[k] = 0; }; b.onclick = (e) => e.preventDefault(); });
  w.canvas.onpointerdown = (e) => { const f = (e.clientX - V.cx) / Math.max(1, V.fw); side = f < -0.12 ? -1 : f > 0.12 ? 1 : 0; try { w.canvas.setPointerCapture(e.pointerId); } catch (x) {} };
  w.canvas.onpointermove = (e) => { if (!side) return; side = e.clientX < V.cx ? -1 : 1; };
  w.canvas.onpointerup = w.canvas.onpointercancel = () => { side = 0; };
  /* the free part of the screen (the message card covers the rest): the camera's centre is moved into it */
  const V = { cx: 0, fw: 1, padTop: 0, back: 0 };
  function resize() {
    const wd = host.clientWidth || innerWidth, H0 = host.clientHeight || innerHeight;
    const card = document.querySelector('#card'), cr = card && card.getBoundingClientRect(), phone = wd <= 760;
    let fx0 = 0, fx1 = wd, fy0 = 0, fy1 = H0;
    if (cr && cr.width) { if (phone) fy1 = Math.max(150, cr.top - 4); else fx1 = Math.max(wd * 0.4, cr.left - 8); }
    /* a phone: the world is drawn only in the strip above the card (a wide view, so the whole reef shows) */
    const ht = phone ? Math.round(fy1) : H0; w.canvas.style.height = tags.style.height = ht + 'px'; tags.style.bottom = 'auto'; renderer.setSize(wd, ht, false); camera.aspect = wd / ht;
    if (phone) fy1 = ht;
    const sx = (wd - (fx0 + fx1)) / 2, sy = 0;   /* how far the free part's centre is from the screen's */
    camera.fov = V.fov = phone ? 66 : 58; V.fovNow = 0; camera.setViewOffset(wd + 2 * Math.abs(sx), ht + 2 * Math.abs(sy), sx > 0 ? 2 * sx : 0, sy > 0 ? 2 * sy : 0, wd, ht); camera.updateProjectionMatrix();
    F.viewHeight(ht); V.cx = (fx0 + fx1) / 2; V.fw = (fx1 - fx0) / 2;
    const fa = (fx1 - fx0) / Math.max(1, fy1 - fy0); V.back = fa < 1.25 ? Math.min(14, (1.25 - fa) * 14) : 0;   /* a tall or narrow free part: the camera pulls back so the whole reef shows */
    pad.style.left = (fx0 + 10) + 'px'; pad.style.width = Math.min(fx1 - fx0 - 20, 420) + 'px'; pad.style.top = (fy1 - (phone ? 64 : 84)) + 'px';
    sayEl.style.top = (phone ? Math.max(84, fy1 - 200) : 118) + 'px';   /* phone: above the phase line, never on it (pass 4 review S2) */
    sayEl.style.left = V.cx + 'px'; timeEl.style.left = (fx1 - 12) + 'px';
  }
  resize(); window.addEventListener('resize', resize);
  const cardEl = document.querySelector('#card'), RO = window.ResizeObserver && cardEl ? new ResizeObserver(() => resize()) : null; if (RO) RO.observe(cardEl);   /* review 1 MUST 1 */
  /* the state of the boat and the sea */
  const st = { s: 0, x: 0, vx: 0, v: 0, t: 0, boost: 0, kick: 0, lean: 0, base: 8.5, wave: 0, hits: 0, streak: 0, lit: 0, turnS: o.two ? 14 : -999, passedT: false, home: false, homeT: 0, lightning: 0 };
  const G = { s: STRETCH, kind: 'tap', state: 'none', lanes: [-SPAN, 0, SPAN], labels: null, safe: 1, out: [false, false, false], bumps: 0, final: false, done: false };
  let rk = [], robot = null, done = false, last = performance.now(), total = o.total || 8, count = 0;
  /* lay one stretch: free rocks to dodge, then the reef (rocks between and beside the three gaps) */
  function lay(from) {
    rk = []; const fin = G.final, big = fin ? 1.3 : 1;
    const nFree = fin ? 6 : 3 + Math.floor(r() * 3);
    for (let i = 0; i < nFree; i++) { const s = from + (from < 1 ? 24 : 14) + (i + r() * 0.6) * (G.s - HOLD - 10 - from - 14) / nFree; rk.push({ s, x: (r() * 2 - 1) * (EDGE - 1.6), sc: (0.8 + r() * 0.4) * big }); }
    [-1, 1].forEach((sg) => { rk.push({ s: G.s, x: sg * SPAN * 0.5, sc: 0.95 * big, reef: 1 }); rk.push({ s: G.s, x: sg * SPAN * 1.5, sc: 0.95 * big, reef: 1 }); rk.push({ s: G.s + 0.6, x: sg * (SPAN * 1.5 + 2.2), sc: 1.1, reef: 1 }); rk.push({ s: G.s - 0.4, x: sg * (SPAN * 1.5 + 4.4), sc: 1.2, reef: 1 }); });
    rk.forEach((k, i) => w.rocks.place(i, k.x, -0.25, -k.s, r() * 6, k.sc)); for (let i = rk.length; i < 60; i++) w.rocks.place(i, 0, -50, 0, 0, 0.001);
    G.hidden = [];   /* the rocks under the dark gaps, shown once the safe one is lit */
    G.lanes.forEach((x, j) => { w.lans.place(j, x - GAPH - 0.2, 0.3, -G.s, 0, 0.8); });
    for (let j = 3; j < 8; j++) w.lans.place(j, 0, -50, 0, 0, 0.001);
  }
  function tagsFor() {
    LB.clear(); if (!G.labels) return;
    G.tagEls = G.labels.map((t, j) => { const el = document.createElement('div'); el.className = 'ws-tag c' + j; el.innerHTML = '<i></i><span>' + esc(t) + '</span>';
      LB.pin(el, new THREE.Vector3(G.lanes[j], 2.6, -G.s), { row: 'gate', minPx: innerWidth <= 760 ? 34 : 46 }); return el; });
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function say(t, ok, ms, quiet) { if (o.onSay && !ok && !quiet) o.onSay(t);   /* K1-TOWER: the sea's own lines are said aloud for a first reader */
  sayEl.hidden = false; sayEl.className = 'ws-say ' + (ok ? 'ok' : 'no'); sayEl.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { sayEl.hidden = true; }, ms || (ok ? 1600 : 2600)); }
  function lane() { let b = 0, bd = 99; G.lanes.forEach((x, j) => { const dd = Math.abs(st.x - x); if (dd < bd) { bd = dd; b = j; } }); return { j: b, inGap: bd < GAPH }; }
  function splash(x, z, n, col) { F.splash({ x, y: 0, z }, n, col); }
  function bump(back) { st.hits++; st.kick = calm() ? 0 : 1; st.v = -3; st.s = Math.min(st.s, G.s - (back || 4)); splash(st.x, -st.s - 1.5, 26, 0xffffff); gullFlap(); if (o.onRock) o.onRock(); }
  let gflap = 0; function gullFlap() { gflap = 1.2; }
  /* the sea's API for the page */
  /* Go: she sails into the gap he is in now, and only that one (review 1 MUST 2: the wind never chooses for him) */
  function go() { if (G.state !== 'open') return;
    if (!(G.kind === 'pick' && G.labels)) { say(G.kind === 'pick' ? 'Read it first.' : 'First tap the answer in the message.', false, 1400); return; }
    const l = lane(); if (!l.inGap) { say('Steer into a gap first.', false, 1400); return; }
    if (G.out[l.j]) { say('That lantern is out. Pick another.', false, 1400); return; }
    G.going = true; G.goLane = l.j; say('Through the gap!', true, 900); }
  const api = {
    /* a new message: its reef ahead. kind 'pick' (three lantern answers; labels may come later: clue step) or 'tap' (answer in the message) */
    gate(kind, labels, final) {
      count++; G.final = !!final; G.kind = kind; G.labels = labels || null; G.out = [false, false, false]; G.bumps = 0; G.going = false; G.state = 'open';
      G.s = Math.max(st.s + (final ? STRETCH - 8 : STRETCH), G.s + 1); G.safe = Math.floor(r() * 3); lay(st.s); tagsFor();
      w.halos.forEach((h, j) => { h.visible = true; h.material.color.setHex(kind === 'pick' ? COL[j] : 0xffe9a8); h.material.opacity = 0.75; h.position.set(G.lanes[j], 1.7, -G.s); h.scale.set(3, 3, 1); });
      w.beam.material.opacity = 0;
    },
    labels(labels) { G.labels = labels; tagsFor(); },
    lane: () => lane().j,
    /* right: the beam lights the gap (pick: the one he chose; tap: the one safe gap), the sails fill */
    clear(j, first) {
      if (j == null) j = G.safe; G.safe = j; G.state = 'clear'; G.going = true; st.lit = 1.6;
      if (first) { st.streak++; st.boost = 2.6; } else st.streak = 0;
      st.base = 8.5 + Math.min(3, st.streak * 0.6);
      w.halos.forEach((h, k) => { h.material.color.setHex(k === j ? 0xfff2a8 : 0x445066); h.material.opacity = k === j ? 1 : 0.25; if (k === j) h.scale.set(4.4, 4.4, 1); });
      (G.tagEls || []).forEach((el, k) => el.classList.add(k === j ? 'lit' : 'off'));
      /* the dark gaps show their hidden rocks */
      G.lanes.forEach((x, k) => { if (k !== j) { const i = rk.length + k; w.rocks.place(i, x, -0.35, -G.s, r() * 6, 0.75); } });
      F.sparks({ x: G.lanes[j], y: 2.2, z: -G.s }, 30, 0xffe08a);
      
    },
    /* wrong: that lantern goes out, a harmless wave pushes her back from the reef */
    miss(j) {
      if (j != null) { G.out[j] = true; const h = w.halos[j]; h.material.color.setHex(0x2a3344); h.material.opacity = 0.35; if (G.tagEls && G.tagEls[j]) G.tagEls[j].classList.add('out'); }
      G.state = 'open'; G.going = false; st.streak = 0; st.base = 8.5; st.wave = 1; st.v = -4; st.s = Math.min(st.s, G.s - HOLD - 1); st.kick = calm() ? 0 : 0.8;
      splash(st.x, -st.s - 2.5, 34, 0xe8f6ff); st.lightning = calm() ? 0 : 1; gullFlap();
    },
    /* the last message is right: on to the dock */
    home() { G.state = 'home'; st.home = true; },
    drive(t) { robot = t; },
    state() { const l = lane(); return { s: +st.s.toFixed(1), x: +st.x.toFixed(2), v: +st.v.toFixed(1), t: +st.t.toFixed(1), gate: G.s, kind: G.kind, gstate: G.state, safe: G.safe, lane: l.j, inGap: l.inGap, hits: st.hits, streak: st.streak, labels: G.labels, out: G.out, paused: paused, ready: pad.classList.contains('ready'), phase: phaseEl.textContent, turner: o.two ? +(st.turnS - st.s).toFixed(1) : null, fps: w.M.fps, q: w.Q.q, rocks: rk.map((k) => ({ s: +k.s.toFixed(1), x: +k.x.toFixed(2), reef: !!k.reef })) }; },
    time: () => st.t,
    say: (t, ok) => say(t, ok, 2200, true),
    /* one line on the sea that says what to do now (G-TOWER pass 4: the phase was unclear) */
    phase(t) { if (phaseEl.textContent !== t) { phaseEl.textContent = t; phaseEl.classList.remove('new'); void phaseEl.offsetWidth; phaseEl.classList.add('new'); } phaseEl.hidden = !t; },
    pause(on) { paused = !!on; held.L = held.R = held.U = 0; side = 0; d.classList.toggle('paused', paused); },
    paused: () => paused,
    stop: () => finish(),
    el: d
  };
  /* the frame */
  function frame(now) {
    if (done) return; if (!d.isConnected) return finish();
    const ts = +S.timeScale, dt0 = w.M.tick(now), dt = paused ? 0 : dt0 * (ts > 0 && ts < 10 ? ts : 1); w.Q.tick(dt0);
    st.t += st.home ? 0 : dt;
    /* steering: held keys, a held side, or the test robot (steers like a boy toward a lane) */
    let steer = held.R - held.L || side;
    if (robot) { const tj = robot.lane != null ? robot.lane : G.state === 'clear' ? G.safe : null; if (tj != null) { const tx = G.lanes[tj]; steer = Math.abs(tx - st.x) > 0.25 ? Math.sign(tx - st.x) : 0; } else steer = 0;
      if (robot.go && G.state === 'open' && !G.going && G.kind === 'pick' && G.labels && Math.abs(G.lanes[robot.lane] - st.x) < 0.4) go(); }
    st.vx += (steer * 7.5 - st.vx) * Math.min(1, dt * 8);
    const fin = G.final, wind = (fin ? 2.2 : 1.2) * Math.sin(st.s * 0.06 + 1.7) + (fin ? 0.6 * Math.sin(st.t * 2.1) : 0);
    const calmWater = G.state === 'open' && (G.going || st.s > G.s - HOLD - 3);   /* calm water by the reef: the gap he steered into holds while he reads */
    const assist = G.state === 'clear' && (G.bumps >= 2 || o.easy) ?   /* K1-TOWER review MUST-1: a first reader who tapped his answer is steered to the lit gap, so no rock lines pile up */ (G.lanes[G.safe] - st.x) * 2.2 : G.state === 'open' && G.going && !steer ? (G.lanes[G.goLane] - st.x) * 1.5 : 0;   /* after Go she holds the gap he chose */   /* after two bumps the beam's current carries her into the safe gap */
    st.x = clamp(st.x + (st.vx + (calmWater ? 0 : steer ? wind : wind * 0.6) + assist) * dt, -EDGE, EDGE);
    if (Math.abs(st.x) >= EDGE - 0.01 && Math.random() < dt * 3) splash(st.x + Math.sign(st.x), -st.s, 8, 0xffffff);
    /* speed: she sails at her base speed, faster with a boost; she always stops before the reef until he has answered */
    let target = st.base * (st.boost > 0 ? 1.55 : 1) * (held.U && G.state !== 'open' ? 1.4 : 1);
    const hold = G.s - HOLD, waiting = G.state === 'open' && !G.going;
    if (waiting) { const left = hold - st.s; target = Math.min(target, Math.sqrt(Math.max(0, 2 * 7 * left))); if (left < 0.4) { target = 0; if (G.state === 'open') G.idle = (G.idle || 0) + dt; } }
    if (G.state === 'open' && G.going && steer && Math.abs(st.x - G.lanes[G.goLane]) > GAPH) G.going = false;   /* he steered away: he chooses again */
    if (G.state === 'open' && G.going) target = Math.max(6, Math.min(target, st.base));
    if (G.state === 'judge') target = 0;
    st.v += (target - st.v) * Math.min(1, dt * (target < st.v ? 3.2 : st.boost > 0 ? 3 : 1.6)); st.boost -= dt; st.kick = Math.max(0, st.kick - dt * 2); st.wave = Math.max(0, st.wave - dt * 1.5);
    if (waiting) st.s = Math.min(st.s + st.v * dt, hold); else st.s += st.v * dt;
    /* free rocks: a harmless bump */
    /* G-TOWER 2026-12-23 (session_011zsETGENyZkiAU3QYzCzpR): a rock he only just steered past is a near miss: spray off the rock and a cheer, so dodging is thrilling */
    for (const k of rk) if (!k.reef && !k.hit && !k.near && k.s < st.s - 0.6 && k.s > st.s - 2 && Math.abs(k.x - st.x) < 1.15 * k.sc + 1.1 && st.v > 4) { k.near = 1; st.nears = (st.nears || 0) + 1; splash(k.x, -k.s, 16, 0xffffff); if (!G.final || st.nears % 2) say(NEAR[st.nears % NEAR.length], true, 900); st.boost = Math.max(st.boost, 0.6); }
    for (const k of rk) if (!k.reef && !k.hit && !o.easy /* K1-TOWER: a first reader taps his answers; the free rocks never bump him (REV-K1-TOWER MUST-1: no rock lines over the messages) */ && Math.abs(k.s - st.s) < 1.2 && Math.abs(k.x - st.x) < 1.15 * k.sc) { k.hit = 1; st.hits++; st.v *= 0.35; st.kick = calm() ? 0 : 1; splash(st.x, -st.s - 1, 22, 0xffffff); gullFlap(); if (o.onRock) o.onRock(); say(st.hits === 1 ? 'Bump! Steer around the rocks.' : 'Bump!', false, 1200); }
    /* the reef */
    if (st.s >= G.s - 1.6 && G.state !== 'passed' && G.state !== 'home' && !(G.state === 'none')) {
      const l = lane();
      if (G.state === 'open' && G.going && G.kind === 'pick' && G.labels) {
        if (!l.inGap) { G.going = false; bump(HOLD); say('A rock! Steer into a gap.', false); }
        else if (G.out[l.j]) { G.going = false; bump(HOLD); say('That lantern is out. Pick another.', false); }
        else { G.state = 'judge'; st.v = 0; st.s = G.s - 1.6; if (o.onPick) o.onPick(l.j); }
      } else if (G.state === 'clear') {
        if (l.inGap && l.j === G.safe) { G.state = 'passed'; splash(G.lanes[l.j] - GAPH, -G.s, 14, 0xffffff); splash(G.lanes[l.j] + GAPH, -G.s, 14, 0xffffff); }
        else { G.bumps++; bump(5); say(G.bumps >= 2 ? 'Follow the beam!' : 'Rocks! Steer into the lit gap.', false); }
      } else if (G.state === 'open') { st.s = Math.min(st.s, G.s - 1.6); }
    }
    if (G.state === 'passed' && st.s > G.s + 3) { G.state = 'none'; if (o.onPassed) o.onPassed(); }
    if (st.home) { st.homeT += dt; if (st.homeT > 0.2 && !G.dock) { G.dock = st.s + 40; w.plank.visible = w.shimon.visible = true; } if (G.dock && st.s > G.dock - 8 && !G.fw) { G.fw = 1; F.fireworks({ x: 0, y: 2, z: -G.dock - 6 }, 4); if (o.onHome) setTimeout(o.onHome, calm() ? 600 : 1700); } if (G.dock && st.s > G.dock - 6) { st.base = 0; } }
    /* Captain Turner's boat (two-boat night): a steady friendly rival */
    if (o.two) { st.turnS += 9.4 * dt * (G.state === 'open' && st.s > G.s - HOLD - 2 && st.turnS > G.s - HOLD - 2 ? 0 : 1); if (st.turnS > G.s - HOLD - 1 && G.state === 'open') st.turnS = Math.min(st.turnS, G.s - HOLD - 1);
      if (!st.passedT && st.s > st.turnS + 2) { st.passedT = true; say('You passed Captain Turner!', true, 1600); if (o.onPass) o.onPass(); }
      if (st.passedT && st.turnS > st.s + 4) st.passedT = false;
      w.turner.visible = true; w.turner.position.set(-5.2 + Math.sin(st.t * 0.3), 0.05 + Math.sin(st.t * 2) * 0.06, -st.turnS); w.turner.rotation.set(Math.sin(st.t * 1.6) * 0.03, 0, 0); } else w.turner.visible = false;
    /* the boat */
    const bob = calm() ? 0 : Math.sin(st.t * 2.3) * 0.09 + st.wave * 0.25 * Math.sin(st.t * 9);
    st.lean += ((-st.vx) * 0.04 - st.lean) * Math.min(1, dt * 5);
    w.boat.position.set(st.x, 0.05 + bob, -st.s); w.boat.rotation.set((calm() ? 0 : Math.sin(st.t * 1.8) * 0.03) + (st.boost > 0 ? -0.06 : 0) - st.wave * 0.1, -st.vx * 0.035, st.lean);
    /* the wake: foam off the stern that grows with her speed (pooled particles; fewer on a low quality level), so speed shows */
    if (st.v > 2.5 && Math.random() < dt * (w.Q.q > 0 ? 14 : 6) * Math.min(1.6, st.v / 8)) F.spray({ x: st.x + (Math.random() - 0.5) * 0.6, y: 0.05, z: -st.s + 1.6 }, Math.random() < 0.5 ? -1 : 1, 2, 0xdff0ff);
    if (st.boost > 0 && st.v > 5 && Math.random() < dt * 10) F.spray({ x: st.x + (Math.random() < 0.5 ? -0.8 : 0.8), y: 0.1, z: -st.s - 0.6 }, Math.random() < 0.5 ? -1 : 1, 2, 0xe8f4ff);   /* a little bow spray when the sails are full */
    /* the gull rides along above her right side; a splash sends it flapping up */
    gflap = Math.max(0, gflap - dt); const gy = 3.4 + gflap * 1.8 + Math.sin(st.t * 3) * 0.15;
    w.gull.position.set(st.x + 1.8 + Math.sin(st.t * 0.7) * 0.6, gy, -st.s - 2.5); w.gull.material.map = (Math.floor(st.t * (gflap > 0 ? 10 : 3)) % 2) ? w.gu : w.gd;
    /* the camera: behind and above, leaning into the turn, a short shake on a bump */
    const sh = st.kick * 0.22 * Math.sin(st.t * 55);
    /* G-TOWER 2026-12-23: a closer, lower chase camera (the boat and the reef fill the sea, not a speck in the night) and a wider view while
       the sails are full, so a boost FEELS fast; Calm keeps the field of view still */
    camera.position.set(st.x * 0.7 + sh, 3.0 + V.back * 0.45 + (st.boost > 0 ? -0.25 : 0), -st.s + 6.6 + V.back); camera.lookAt(st.x * 0.5, 1.1, -st.s - 12);
    const fov0 = V.fov || camera.fov, fovT = fov0 + (calm() ? 0 : Math.min(9, Math.max(0, st.v - 8) * 1.4 + (st.boost > 0 ? 3 : 0)));
    if (Math.abs((V.fovNow || fov0) - fovT) > 0.05) { V.fovNow = (V.fovNow || fov0) + (fovT - (V.fovNow || fov0)) * Math.min(1, dt * 4); camera.fov = V.fovNow; camera.updateProjectionMatrix(); }
    camera.rotation.z += calm() ? 0 : -st.vx * 0.006;
    /* the sea, the lighthouse growing ahead, the rain, the beam, the lightning */
    w.sea.position.set(st.x * 0.5, 0, -st.s - 80); w.water.offset.set(st.x * 0.5 / 220 * 14, st.s / 320 * 20 + Math.sin(st.t * 0.5) * 0.01);
    const p = clamp((count - 1 + (st.s - (G.s - STRETCH)) / STRETCH) / total, 0, 1.05);
    if (w.tower) { const h = 26 + 46 * p + (st.home ? st.homeT * 6 : 0); w.tower.scale.set(h * 0.91, h, 1); w.tower.position.set(-6 + 6 * p, -2.5, -st.s - 150 + 40 * p); }
    if (st.home) { w.plank.position.set(-1, 0.2, -G.dock); w.shimon.position.set(-2, 0.9, -G.dock - 0.5); }
    const rpos = w.rp, cz = -st.s; for (let i = 0; i < w.NR; i++) { const k = i * 6; rpos[k + 1] -= 26 * dt; if (rpos[k + 1] < 0 || rpos[k + 2] > cz + 12 || rpos[k + 2] < cz - 60) { rpos[k] = st.x + (Math.random() - 0.5) * 50; rpos[k + 1] = 12 + Math.random() * 8; rpos[k + 2] = cz + 10 - Math.random() * 70; }
      const sl = fin ? 0.9 : 0.4; rpos[k + 3] = rpos[k] + sl * 0.3; rpos[k + 4] = rpos[k + 1] + 0.9; rpos[k + 5] = rpos[k + 2]; rpos[k] += sl * dt * 3; }
    w.rain.geometry.attributes.position.needsUpdate = true; w.rain.visible = !calm() || w.Q.q > 0;
    st.lit = Math.max(0, st.lit - dt * 0.6);
    if (st.lit > 0 && w.tower) { const from = new THREE.Vector3(w.tower.position.x, w.tower.position.y + w.tower.scale.y * 0.78, w.tower.position.z), to = new THREE.Vector3(G.lanes[G.safe], 0.5, -G.s);
      w.beam.position.copy(from); w.beam.lookAt(to); w.beam.scale.set(1, 1, from.distanceTo(to)); w.beam.material.opacity = Math.min(0.32, st.lit * 0.3); } else w.beam.material.opacity = 0;
    w.glow.position.set(G.lanes[G.safe] || 0, 2, -G.s); w.glow.intensity = G.state === 'clear' || G.state === 'passed' ? 30 : 0;
    st.lightning = Math.max(0, st.lightning - dt * 2.5); if (fin && !calm() && Math.random() < dt * 0.12) st.lightning = 1;
    w.hemi.intensity = 1.15 + st.lightning * 2.2; scene.background.setHex(st.lightning > 0.5 ? 0x3b4a66 : 0x152034);
    const fogN = o.mode === 'fog' ? 6 + 30 * clamp(count / total, 0, 1) : 30; scene.fog.near = fogN; scene.fog.far = fogN + (o.mode === 'fog' ? 40 + 60 * (count / total) : 120);
    w.halos.forEach((h, j) => { if (G.state === 'open' && !G.out[j]) h.material.opacity = 0.6 + 0.25 * Math.sin(st.t * 3 + j); });
    (G.tagEls || []).forEach((el, j) => el.classList.toggle('aim', G.state === 'open' && G.kind === 'pick' && lane().j === j && lane().inGap && st.s > G.s - HOLD - 6));
    pad.classList.toggle('ready', G.state === 'open' && G.kind === 'pick' && !!G.labels && st.s > G.s - HOLD - 1 || G.state === 'clear' || G.state === 'passed');
    pad.classList.toggle('fast', held.U === 1 && (G.state === 'clear' || G.state === 'passed'));
    timeEl.textContent = st.t.toFixed(1) + ' s';
    F.tick(dt); LB.update();
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  function finish() {
    if (done) return; done = true; LB.clear(); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); window.removeEventListener('resize', resize); window.removeEventListener('blur', blur); document.removeEventListener('visibilitychange', blur);
    w.plank.visible = w.shimon.visible = false; F.clear(); if (d.parentNode) d.remove();
  }
  api.resize = resize;
  requestAnimationFrame((t) => { last = t; frame(t); });
  return api;
}

const S = { ready: false, failed: false, timeScale: +window.WTSAIL_SPEED || 1, mount, whenReady(cb) { if (S.ready || S.failed) cb(S.ready); else { waiters.push(cb); world(); } }, preload: world };
window.WTSAIL = S;
if (!/[?&]flat=1\b/.test(location.search)) world(); else { S.failed = true; }
