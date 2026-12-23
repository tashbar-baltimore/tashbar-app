/* v2/app/games/cable-car/run.js: THE SKY LINE (seat G-CABLE, MONDAY "GAME LOOP FIRST", Meir 2026-12-22: "a real normal racing game,
   not a quiz with effects"; HoS 2026-12-22: games ABOVE Midbar Dash). He PILOTS the bunk's red cable car himself, in 3D, from behind:
     - THREE CABLES run side by side over the valley. Hold Left / Right (arrows, A D, the big buttons, or a finger held on a side of the
       sky) and the grip slides the car across to the next cable; let go and it settles on the nearest one.
     - SPEED: hold Up / W / the Go button and the car speeds down the line; let go and it cruises. A fluent boy never stops.
     - THE SWITCH TOWER: every job has a tower ahead with a plaque over each cable. The plaques are his three answers: the right one and
       two near misses (CABLEBANK.choices). The cable he is on when the car passes the tower IS his answer.
     - NO CLOCK ON HIS THINKING: unless he has pressed Go since the job came up, the car always slows and waits at the tower ("Pick your
       cable, then Go"), swaying a little. No gust, no gull and no rival moves while he waits.
     - DANGER THAT FITS HIS AGE (only on the first half of a stretch, never while he decides): a GUST (a warning arrow, then the wind pushes
       the car toward the next cable unless he holds against it: two jobs at once, FOCUS-TRAINING), and a GULL sitting on a cable (steer
       round it; a bump is harmless: feathers, a swing, a slower car, and the gull flaps off grumbling). With the brass horn he can honk
       it off the cable first.
     - THE RIVAL: Reb Zalman's blue supply car runs on its own cable beside the line. Right answers the first time fill the boost (a real
       burst of speed); fast and right, he overtakes; Reb Zalman waits politely while he thinks (never a race against his thinking).
     - THE STATION: some jobs are done at a station (setting the watch, the units table): the car docks, the page shows the job, and the
       car leaves again when it is done. The last job of a stop rides into that stop's station.
     - A RIGHT ANSWER: the plaque lights, the switch clacks over, sparks and (first try) the boost. A MISS: the switch on that cable is
       closed, the car bumps the buffer softly and swings, and the page shows why; never a lost life, never lost money.
   The page (game.js) owns right and wrong (CABLEBANK.judge) and the money (the stage asks the server); this file only moves, lights and
   sprays. Calm (reduced motion): no shake, no camera roll, softer gusts, fewer particles.
   PICTURES (RULES 17: code adds only movement, light and sparks; the things are library art): the car /pics/cc-car.webp (order GAME-MEAS-1),
   the keepsakes, jugs and balance on the page: /pics/cc-keepsakes.webp /pics/cc-jug-gallon.webp /pics/cc-jug-quart.webp /pics/cc-balance.webp,
   the gull /pics/game-harbour-gull-up.webp /pics/game-harbour-gull-down.webp, each stop's painting as the far view (the page passes it),
   textures /pics/game-tex-snow.webp /pics/game-tex-meadow.webp /pics/game-tex-sand.webp /pics/game-tex-water.webp /pics/game-tex-bark.webp
   /pics/game-tex-planks.webp /pics/game-tex-rope.webp, models /models/game-pine-snow-2.glb /models/game-pine-2.glb /models/game-rock-2.glb
   /models/game-peak-snow-2.glb /models/game-house-2.glb
   Shared kit: stage/gfx-kit.js (adaptive quality, frame meter, pooled particles, crisp labels). Test: v2/tests/cable-car.js (section 3). */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
import GFX from '../../stage/gfx-kit.js';

const SPAN = 4.2, CY = 15, HANG = 2.9, STRETCH = 56, HOLD = 12, FREE = 0.48, RIVALX = SPAN * 2.35;
const COL = [0xffbf3a, 0xb488ff, 0x66b8ff];   /* amber, violet, blue: no green or red, so no colour says right or wrong */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const GROUND = { snow: '/pics/game-tex-snow.webp', meadow: '/pics/game-tex-meadow.webp', sand: '/pics/game-tex-sand.webp', water: '/pics/game-tex-water.webp' };
/* each stop's ground, light and trees (the place keys are the page's: peak trees lake farm fair beach light dock dusk) */
const MOOD = {
  peak:  { g: 'snow', tint: 0xffffff, sky: 0x8cc4f0, fog: 0xd8e8f4, sun: 2.4, hemi: 1.15, pine: 'snow', n: 1.0, peaks: 1 },
  trees: { g: 'meadow', tint: 0xb8d494, sky: 0x86c0ea, fog: 0xd4e6dc, sun: 2.4, hemi: 1.1, pine: 'green', n: 1.4, peaks: 0.6 },
  lake:  { g: 'water', tint: 0x6a9ab8, sky: 0x7fbcec, fog: 0xd2e6ee, sun: 2.5, hemi: 1.1, pine: 'green', n: 0.6, peaks: 0.7 },
  farm:  { g: 'meadow', tint: 0xd2d890, sky: 0x8ec2e8, fog: 0xe8e4cc, sun: 2.3, hemi: 1.05, pine: 'green', n: 0.5, peaks: 0.4 },
  fair:  { g: 'meadow', tint: 0xc4dc98, sky: 0x92c0e6, fog: 0xece0cc, sun: 2.2, hemi: 1.05, pine: 'green', n: 0.5, peaks: 0.4 },
  beach: { g: 'sand', tint: 0xf4e2b8, sky: 0x86b8e4, fog: 0xf0dcc4, sun: 2.1, hemi: 1.0, pine: 'green', n: 0.2, peaks: 0.2 },
  light: { g: 'sand', tint: 0xeed2a6, sky: 0x7aa4d8, fog: 0xf2d4b4, sun: 2.0, hemi: 0.95, pine: 'green', n: 0.2, peaks: 0.2 },
  dock:  { g: 'water', tint: 0x50789c, sky: 0x6c8cc8, fog: 0xe8c8b0, sun: 1.8, hemi: 0.9, pine: 'green', n: 0.5, peaks: 0.5 },
  dusk:  { g: 'snow', tint: 0xd8c4d8, sky: 0x4a4a8a, fog: 0xd8a890, sun: 1.6, hemi: 0.8, pine: 'snow', n: 0.9, peaks: 1, night: 1 }
};
function rnd(seed) { let t = seed >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let W = null, loading = null;
function world() {
  if (W || loading) return loading;
  loading = (async () => {
    const canvas = document.createElement('canvas'); canvas.className = 'cr-cv'; canvas.setAttribute('aria-hidden', 'true');
    let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch (e) { return null; }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(60, 1, 0.1, 420);
    scene.fog = new THREE.Fog(0xd8e8f4, 60, 230);
    const hemi = new THREE.HemisphereLight(0xdfefff, 0x5a6a50, 1.1), sun = new THREE.DirectionalLight(0xfff4e0, 2.4); sun.position.set(-30, 60, 20); scene.add(hemi, sun);
    const TL = new THREE.TextureLoader(), tex = (u, rep) => { const t = TL.load(u); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 4; } return t; };
    /* the ground: one big plane that moves with the car; its texture slides so the valley rolls under it */
    const gTex = {}; Object.keys(GROUND).forEach((k) => { gTex[k] = tex(GROUND[k], k === 'water' ? [18, 28] : [6, 9]); if (k === 'snow') { gTex[k].rotation = 0.5; } });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 400), new THREE.MeshStandardMaterial({ map: gTex.snow, roughness: 0.95 }));
    ground.rotation.x = -Math.PI / 2; scene.add(ground);
    /* the far view: the stop's own painting, wide across the horizon (the page passes it); its edges fade into the sky */
    const far = new THREE.Mesh(new THREE.PlaneGeometry(700, 350), new THREE.MeshBasicMaterial({ transparent: true, fog: false, depthWrite: false }));
    far.renderOrder = -2; scene.add(far);
    const skyM = new THREE.Mesh(new THREE.PlaneGeometry(900, 420), new THREE.MeshBasicMaterial({ color: 0x8cc4f0, fog: false, depthWrite: false })); skyM.renderOrder = -3; scene.add(skyM);
    const gl = new GLTFLoader(), load = (u) => new Promise((res) => gl.load(u, (g) => res(g.scene), undefined, () => res(null)));
    const [pineS, pineG, rockS, peakS, houseS] = await Promise.all(['/models/game-pine-snow-2.glb', '/models/game-pine-2.glb', '/models/game-rock-2.glb', '/models/game-peak-snow-2.glb', '/models/game-house-2.glb'].map(load));
    function fit(o, size) { if (!o) return new THREE.Group(); o = o.clone(true); const b = new THREE.Box3().setFromObject(o), sz = b.getSize(new THREE.Vector3()); o.scale.multiplyScalar(size / Math.max(sz.x, sz.y, sz.z, 1e-3)); o.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(o); o.position.y -= b2.min.y; o.position.x -= (b2.min.x + b2.max.x) / 2; o.position.z -= (b2.min.z + b2.max.z) / 2; const g = new THREE.Group(); g.add(o); g.updateMatrixWorld(true); return g; }
    const Q = GFX.quality(renderer, { key: 'cable-car', start: 1 });
    const NP = 90;
    const pinesS = GFX.propsFromModel(scene, fit(pineS || pineG, 7), NP, Q), pinesG = GFX.propsFromModel(scene, fit(pineG || pineS, 7), NP, Q);
    const rocks = GFX.propsFromModel(scene, fit(rockS, 3), 30, Q), peaks = GFX.propsFromModel(scene, fit(peakS, 60), 8, null);
    const house = fit(houseS, 9); scene.add(house);   /* the stop's station house at the end of the line */
    /* the line: three cables and Reb Zalman's, long thin rope-textured tubes that ride along with the car */
    const ropeT = tex('/pics/game-tex-rope.webp', [1, 60]);
    const ropeM = new THREE.MeshStandardMaterial({ map: ropeT, color: 0x6b5a48, roughness: 0.7, metalness: 0.3 });
    const cables = [-SPAN, 0, SPAN, RIVALX].map((x) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 340, 5, 1, true), ropeM); m.rotation.x = Math.PI / 2; m.position.set(x, CY, 0); scene.add(m); return m; });
    /* towers: two posts and a beam (bark and planks), recycled along the line; the switch tower is the next job's */
    const barkM = new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-bark.webp', [1, 6]), roughness: 0.9 }), plankM = new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-planks.webp', [6, 1]), roughness: 0.85 });
    const post = new THREE.CylinderGeometry(0.32, 0.5, CY + 1.2, 8); post.translate(0, (CY + 1.2) / 2, 0);
    const beam = new THREE.BoxGeometry(SPAN * 2 + 3.4, 0.7, 0.9), rbeam = new THREE.BoxGeometry(SPAN * 1.5, 0.5, 0.7);
    const towers = []; for (let i = 0; i < 3; i++) { const t = new THREE.Group(); [-SPAN - 1.6, SPAN + 1.6].forEach((x) => { const p = new THREE.Mesh(post, barkM); p.position.x = x; t.add(p); });
      const b = new THREE.Mesh(beam, plankM); b.position.y = CY + 0.8; t.add(b); const rb = new THREE.Mesh(rbeam, plankM); rb.position.set(SPAN * 1.85, CY + 0.6, 0); t.add(rb);
      scene.add(t); towers.push(t); }
    /* the switch: a buffer block on each cable just past the switch tower (shows on the closed cables after a miss) */
    const bufM = new THREE.MeshStandardMaterial({ color: 0xb03a2e, roughness: 0.6 }), bufs = [-SPAN, 0, SPAN].map((x) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), bufM); m.position.set(x, CY, 0); m.visible = false; scene.add(m); return m; });
    /* the cars: ours and Reb Zalman's, the painted car (cc-car) on a grip, swinging from the cable */
    const carT = tex('/pics/cc-car.webp');
    const mkCar = (tint) => { const g = new THREE.Group(), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: carT, color: tint, transparent: true })); sp.center.set(0.5, 0.97); sp.scale.set(3.6, 4.05, 1); g.add(sp); scene.add(g); return { g, sp }; };
    /* rev6: Reb Zalman's car is the same painted car with only its red paint turned blue (a tint made it look red; faces and wood stay
       as painted). A stand-in until cc-car-blue (GAME-MEAS-3) arrives. */
    const blueT = (() => { const c = document.createElement('canvas'), t = new THREE.CanvasTexture(c), im = new Image(); t.colorSpace = THREE.SRGBColorSpace; c.width = c.height = 2;
      im.onload = () => { c.width = im.naturalWidth >> 1; c.height = im.naturalHeight >> 1; const g = c.getContext('2d'); g.drawImage(im, 0, 0, c.width, c.height);
        const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
        for (let i = 0; i < p.length; i += 4) { const r = p[i], gg = p[i + 1], b = p[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
          if (r === mx && mx - mn > 70 && gg < r * 0.62 && b < r * 0.7) { p[i] = mn + (gg - mn) * 0.5; p[i + 1] = mn + (mx - mn) * 0.45; p[i + 2] = mx; } }   /* red paint -> blue */
        g.putImageData(d, 0, 0); t.needsUpdate = true; };
      im.src = '/pics/cc-car.webp'; return t; })();
    const car = mkCar(0xffffff), rival = mkCar(0xffffff); rival.sp.material.map = blueT;
    /* the gull on the cable (two-frame flap) */
    const gu = tex('/pics/game-harbour-gull-up.webp'), gd = tex('/pics/game-harbour-gull-down.webp');
    const gulls = [0, 1].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: gu, transparent: true })); s.center.set(0.5, 0.12); s.scale.set(1.9, 1.9, 1); s.visible = false; scene.add(s); return s; });
    /* the light of a lit plaque (code draws only light) */
    const dc = document.createElement('canvas'); dc.width = dc.height = 64; { const g = dc.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
    const dot = new THREE.CanvasTexture(dc);
    const halos = [0, 1, 2].map((j) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: COL[j], transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.scale.set(4, 4, 1); s.visible = false; scene.add(s); return s; });
    /* wind streaks: a box of short lines around the car, shown in a gust */
    const NW = 140, wg = new THREE.BufferGeometry(), wp = new Float32Array(NW * 6); wg.setAttribute('position', new THREE.BufferAttribute(wp, 3));
    const wind = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, fog: false, depthWrite: false })); wind.frustumCulled = false; scene.add(wind);
    for (let i = 0; i < NW; i++) { wp[i * 6] = (Math.random() - 0.5) * 40; wp[i * 6 + 1] = CY - 8 + Math.random() * 14; wp[i * 6 + 2] = -Math.random() * 50 + 10; }
    const F = GFX.fx(scene, camera, Q);
    const M = GFX.meter();
    W = { canvas, renderer, scene, camera, hemi, sun, ground, gTex, far, skyM, pinesS, pinesG, rocks, peaks, house, cables, towers, bufs, car, rival, gulls, gu, gd, halos, wind, wp, NW, F, Q, M, TL };
    Q.set(Q.q < 0 ? 1 : Q.q);
    return W;
  })();
  loading.then((w) => { W = w; RUN.ready = !!w; RUN.failed = !w; });
  return loading;
}

/* mount a ride over host. o: { place, far (picture), express, upg {grip, quick, horn}, still(), onPick(j), onDock(), onArrive(), onEvent(kind) } */
function mount(host, o) {
  const w = W; if (!w) return null; o = o || {};
  const { renderer, scene, camera, F } = w, mood = MOOD[o.place] || MOOD.peak, upg = o.upg || {}, X = !!o.express;
  const r = rnd((Math.random() * 1e9) | 0);
  const d = document.createElement('div'); d.className = 'cr-run'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'The Sky Line: steer the cable car');
  d.innerHTML = '<div class="cr-tags"></div>' +
    '<div class="cr-pad"><button type="button" class="cr-b" data-k="L" aria-label="Slide to the left cable">\u25c0</button><button type="button" class="cr-b cr-go" data-k="U" aria-label="Go">Go</button><button type="button" class="cr-b" data-k="R" aria-label="Slide to the right cable">\u25b6</button>' +
    (upg.horn ? '<button type="button" class="cr-b cr-horn" data-k="H" aria-label="Honk the horn">\ud83d\udcef</button>' : '') + '</div>' +
    '<div class="cr-say" hidden></div><div class="cr-warn" hidden></div><div class="cr-race" aria-hidden="true"><b>Reb Zalman</b><span></span></div><div class="cr-boost" aria-hidden="true"><i></i><span>Boost</span></div>';
  d.insertBefore(w.canvas, d.firstChild); host.appendChild(d);
  const tags = d.querySelector('.cr-tags'), sayEl = d.querySelector('.cr-say'), warnEl = d.querySelector('.cr-warn'), raceEl = d.querySelector('.cr-race span'), boostEl = d.querySelector('.cr-boost i'), pad = d.querySelector('.cr-pad');
  const LB = GFX.labels(camera, tags, { ref: 16, gap: 12 });
  const calm = () => GFX.calm() || (o.still && o.still());
  /* ---- the place ---- */
  w.ground.material.map = w.gTex[mood.g]; w.ground.material.color.setHex(mood.tint); w.ground.material.needsUpdate = true;
  w.ground.material.metalness = mood.g === 'water' ? 0.2 : 0; w.ground.material.roughness = mood.g === 'water' ? 0.35 : 0.95;
  scene.fog.color.setHex(mood.fog); w.skyM.material.color.setHex(mood.sky); w.hemi.intensity = mood.hemi; w.sun.intensity = mood.sun;
  w.sun.color.setHex(mood.night ? 0xffb080 : 0xfff4e0); F.night = !!mood.night;
  if (o.far) { const im = new Image(); im.onload = () => {   /* the painting, its left and right edges fading into the sky */
    const c = document.createElement('canvas'); c.width = 1100; c.height = 550; const g = c.getContext('2d'); g.drawImage(im, 0, 0, 1100, 550);
    g.globalCompositeOperation = 'destination-in'; const gr = g.createLinearGradient(0, 0, 1100, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.1, 'rgba(0,0,0,1)'); gr.addColorStop(0.9, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 1100, 550);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (w.far.material.map) w.far.material.map.dispose(); w.far.material.map = t; w.far.material.needsUpdate = true; w.far.material.color.setHex(mood.night ? 0xd0a8c0 : 0xffffff); };
    im.src = o.far; }
  const pines = mood.pine === 'snow' ? w.pinesS : w.pinesG, other = mood.pine === 'snow' ? w.pinesG : w.pinesS;
  for (let i = 0; i < 90; i++) other.place(i, 0, -300, 0, 0, 0.001);   /* the other kind of pine is put away (quality changes may show it again) */
  const NPN = Math.round(90 * Math.min(1, mood.n));
  const pineAt = []; for (let i = 0; i < 90; i++) { const sd = r() < 0.5 ? -1 : 1; pineAt.push({ x: sd * (SPAN + 5 + r() * 60), s: r() * 240 - 40, sc: 0.7 + r() * 0.7, ry: r() * 6 }); }
  const rockAt = []; for (let i = 0; i < 30; i++) { const sd = r() < 0.5 ? -1 : 1; rockAt.push({ x: sd * (3 + r() * 50), s: r() * 240 - 40, sc: 0.6 + r() * 1.2, ry: r() * 6 }); }
  w.peaks.show(0);   /* the stop's painting is the far view; the low model peaks only cluttered it */
  /* ---- input: keys held, a finger held on a side of the sky, the buttons ---- */
  const held = { L: 0, R: 0, U: 0 }; let side = 0;
  const KEYS = { ArrowLeft: 'L', a: 'L', A: 'L', ArrowRight: 'R', d: 'R', D: 'R', ArrowUp: 'U', w: 'U', W: 'U', ' ': 'U', Enter: 'U', h: 'H', H: 'H' };
  const typing = () => { const a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'); };
  const blocked = () => !!document.querySelector('.cc-teach, .gk-miss, .gk-open, .gk-pay, .st-modal, .cc-card');   /* a card, How to do it or the miss bar has the keys */
  const kd = (e) => { if (typing() || blocked()) return; const k = KEYS[e.key]; if (!k) return; e.preventDefault(); if (k === 'H') { horn(); return; } if (!held[k]) { if (k === 'U') go(); else press(k === 'L' ? -1 : 1); } held[k] = 1; };
  const ku = (e) => { const k = KEYS[e.key]; if (k && k !== 'H') { held[k] = 0; } };
  const blur = () => { held.L = held.R = held.U = 0; side = 0; };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku); window.addEventListener('blur', blur); document.addEventListener('visibilitychange', blur);
  d.querySelectorAll('.cr-b').forEach((b) => { const k = b.dataset.k; b.onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); if (k === 'H') { horn(); return; } if (!held[k]) { if (k === 'U') go(); else press(k === 'L' ? -1 : 1); } held[k] = 1; try { b.setPointerCapture(e.pointerId); } catch (x) {} };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => { if (k !== 'H') held[k] = 0; }; b.onclick = (e) => e.preventDefault(); });
  w.canvas.onpointerdown = (e) => { const f = (e.clientX - V.cx) / Math.max(1, V.fw); side = f < -0.15 ? -1 : f > 0.15 ? 1 : 0; if (!side) go(); else press(side); try { w.canvas.setPointerCapture(e.pointerId); } catch (x) {} };
  w.canvas.onpointermove = () => {};
  w.canvas.onpointerup = w.canvas.onpointercancel = () => { side = 0; };
  /* ---- the free part of the screen (the job panel covers the top-left; a phone: the top) ---- */
  const V = { cx: innerWidth / 2, fw: innerWidth / 2, phone: false };
  function resize() {
    const wd = host.clientWidth || innerWidth, ht = host.clientHeight || innerHeight, phone = wd <= 760; V.phone = phone;
    renderer.setSize(wd, ht, false); camera.aspect = wd / ht; camera.fov = phone ? 72 : 58;
    const panel = document.querySelector('.cr-job'), pr = panel && panel.getBoundingClientRect(), card = document.querySelector('.cc-card'), cr = card && card.getBoundingClientRect();
    let sx = 0, sy = 0;   /* move the view's centre into the part the panel (or a station's card) leaves free */
    if (cr && cr.width) { if (phone) sy = Math.min(ht * 0.3, (ht - cr.top) * 0.5); else sx = Math.min(wd * 0.25, (wd - cr.left) * 0.5); }
    else if (pr && pr.width) { if (phone) sy = -Math.min(ht * 0.14, (pr.bottom - 60) * 0.35); else sx = -Math.min(wd * 0.12, pr.right * 0.22); }
    camera.setViewOffset(wd + 2 * Math.abs(sx), ht + 2 * Math.abs(sy), sx < 0 ? 0 : 2 * sx, sy < 0 ? 0 : 2 * sy, wd, ht); camera.updateProjectionMatrix();
    F.viewHeight(ht); V.cx = wd / 2 - sx; V.fw = wd / 2;
  }
  resize(); window.addEventListener('resize', resize);
  /* ---- the state ---- */
  const st = { tgt: 1, rep: 0, s: 0, x: 0, vx: 0, v: 0, swing: 0, swingV: 0, roll: 0, boost: 0, boostT: 0, hits: 0, near: 0, overtakes: 0, kick: 0, base: X ? 12 : 10, top: X ? 20 : 17, wait: 0, t: 0, held: 0, gust: null, gustN: 0, passed: false };
  const G = { s: STRETCH, state: 'none', labels: null, vals: null, out: [false, false, false], picked: -1, armed: false, station: false, arrive: false, mode: '' };
  const RV = { s: 26, v: 0, pass: false, lineT: 0 };   /* Reb Zalman starts a little ahead */
  let gullAt = [], robot = null, done = false, last = performance.now(), tagEls = [], jobs = 0;
  const laneX = (j) => (j - 1) * SPAN, laneOf = (x) => clamp(Math.round(x / SPAN) + 1, 0, 2);
  function say(t, ok, ms) { sayEl.hidden = false; sayEl.className = 'cr-say ' + (ok === true ? 'ok' : ok === false ? 'no' : 'fun'); sayEl.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { sayEl.hidden = true; }, ms || 1800); }
  function warn(t, ms) { warnEl.hidden = !t; warnEl.innerHTML = t || ''; clearTimeout(warn.t); if (t) warn.t = setTimeout(() => { warnEl.hidden = true; }, ms || 1400); }
  /* lay a stretch: towers along the way, the switch tower at G.s, gulls on the first part only */
  function lay(from) {
    w.towers[0].position.set(0, 0, -G.s);   /* the switch tower */
    w.towers[1].position.set(0, 0, -(from + (G.s - from) * 0.45)); w.towers[2].position.set(0, 0, -(G.s + 70) * 1);
    w.bufs.forEach((b, j) => { b.visible = false; b.position.set(laneX(j), CY, -G.s - 1.4); });
    gullAt = []; if (!G.station && !G.arrive) {
      const ng = (X ? 2 : 1) + (jobs > 2 && r() < 0.5 ? 1 : 0), span = (G.s - from) * FREE;
      for (let i = 0; i < Math.min(2, ng); i++) gullAt.push({ s: from + 18 + (i + 0.3 + r() * 0.4) * (span - 18) / Math.max(1, ng), j: Math.floor(r() * 3), off: false, flap: 0, fly: 0 });
    }
    w.gulls.forEach((g, i) => { const a = gullAt[i]; g.visible = !!a; if (a) g.position.set(laneX(a.j), CY + 0.05, -a.s); });
    /* a gust on most stretches (never the first job): it comes after the gulls, still on the first part */
    st.gust = null; if (!G.station && !G.arrive && jobs > 1 && r() < (X ? 0.85 : 0.6)) st.gust = { s: from + (G.s - from) * (0.22 + r() * 0.18), dir: r() < 0.5 ? -1 : 1, t: -1 };
  }
  function tagsFor() {
    LB.clear(); tagEls = []; if (!G.labels) return;
    tagEls = G.labels.map((t, j) => { const el = document.createElement('div'); el.className = 'cr-tag c' + j; el.innerHTML = '<span>' + esc(t) + '</span>';
      LB.pin(el, new THREE.Vector3(laneX(j), CY + 3.1, -G.s), { row: 'gate', minPx: V.phone ? 40 : 56 }); return el; });
  }
  /* one press = one cable over; in a gust, the arrow against the wind braces the car instead */
  function press(dir) {
    if (!(G.state === 'open' || G.state === 'none' || G.state === 'clear')) return;
    const gu = st.gust; if (gu && gu.t > 0.6 && gu.t < 2.4 && dir === -gu.dir) { st.brace = dir; return; }
    st.tgt = clamp(st.tgt + dir, 0, 2); st.rep = 0.36; st.swingV += -dir * (calm() ? 0.1 : 0.35);
  }
  function go() {
    if (G.state === 'open' && G.labels) { if (!G.armed) { G.armed = true; if (st.wait > 0.2) say('Off we go!', true, 800); } }
    if (G.state === 'dock') return;
  }
  function horn() {
    if (!upg.horn) return; const a = gullAt.find((g) => !g.off && g.s > st.s && g.s - st.s < 40); if (o.onEvent) o.onEvent('horn');
    if (a) { a.off = true; a.fly = 1; say('Honk! The gull flies off.', true, 1200); } else say('Honk!', null, 700);
  }
  function bump(soft) { st.hits++; st.v = Math.min(st.v, soft ? 2 : 1); st.swingV += (r() < 0.5 ? -1 : 1) * (calm() ? 0.4 : 1.4); st.kick = calm() ? 0 : 1; }
  /* ---- the world's API for the page ---- */
  const api = {
    /* a job on the cables: three plaques at the next switch tower; vals are what each cable means (the page judges) */
    gate(labels, final) {
      jobs++; G.state = 'open'; G.station = false; G.arrive = false; G.labels = labels; G.out = [false, false, false]; G.picked = -1; G.armed = !!robot && !!robot.armed; G.final = !!final;
      G.from = st.s; G.s = st.s + (X ? STRETCH + 14 : STRETCH); lay(st.s); tagsFor(); st.wait = 0;
      w.halos.forEach((h, j) => { h.visible = true; h.material.color.setHex(COL[j]); h.material.opacity = 0.7; h.position.set(laneX(j), CY + 3.1, -G.s); h.scale.set(4, 4, 1); });
    },
    /* a job at a station: the car rides in and docks (onDock), the page shows the job, then depart() */
    station() { jobs++; G.state = 'toDock'; G.station = true; G.arrive = false; G.labels = null; LB.clear(); G.s = st.s + 34; lay(st.s); w.halos.forEach((h) => { h.visible = false; });
      w.house.position.set(-SPAN - 7, 0, -G.s - 13); w.house.visible = true; },
    depart() { if (G.state === 'dock') { G.state = 'none'; say('All aboard!', true, 900); st.v = 3; } },
    /* the last job of the stop is done: ride into the stop's station (onArrive) */
    arrive() { G.state = 'toDock'; G.arrive = true; G.station = true; G.labels = null; LB.clear(); G.s = st.s + 46; lay(st.s); w.halos.forEach((h) => { h.visible = false; });
      w.house.position.set(-SPAN - 6.5, 0, -G.s - 7); w.house.visible = true; },
    /* right: the plaque lights, the switch clacks over, sparks; first try fills the boost */
    clear(j, first) {
      G.state = 'clear'; const h = w.halos[j]; tagEls.forEach((el, k) => el.classList.add(k === j ? 'lit' : 'off'));
      w.halos.forEach((hh, k) => { hh.material.opacity = k === j ? 1 : 0.15; }); h.material.color.setHex(0xfff2a8); h.scale.set(6, 6, 1);
      F.sparks({ x: laneX(j), y: CY + 1, z: -G.s }, calm() ? 10 : 34, 0xffe08a);
      if (first) { st.boost = Math.min(1, st.boost + 0.34); if (st.boost >= 0.99) { st.boostT = 2.6; st.boost = 0; say('Full boost!', true, 1000); if (o.onEvent) o.onEvent('boost'); } }
      else st.boost = Math.max(0, st.boost - 0.2);
    },
    /* wrong: the switch on that cable is closed; the car bumps the buffer softly, swings, and the page shows why */
    miss(j, right) {
      G.state = 'miss'; G.out[j] = true; if (right != null && tagEls[right]) tagEls[right].classList.add('lit'); const b = w.bufs[j]; b.visible = true; if (tagEls[j]) tagEls[j].classList.add('out');
      w.halos[j].material.color.setHex(0x553333); w.halos[j].material.opacity = 0.3; st.boost = Math.max(0, st.boost - 0.34);
      bump(true); st.s = Math.min(st.s, G.s - 0.4); F.dust({ x: laneX(j), y: CY - 1, z: -G.s + 0.5 }, calm() ? 6 : 20, 0xffffff);
    },
    /* after a miss the page moves on: the switch opens again and the car rolls back onto the line */
    reopen() { w.bufs.forEach((b) => { b.visible = false; }); G.state = 'none'; LB.clear(); w.halos.forEach((h) => { h.visible = false; }); },
    say: (t, ok, ms) => say(t, ok, ms || 2200),
    drive(t) { robot = t; },
    resize,
    state() { return { s: +st.s.toFixed(1), x: +st.x.toFixed(2), v: +st.v.toFixed(1), t: +st.t.toFixed(1), gate: +G.s.toFixed(1), gstate: G.state, lane: st.tgt, armed: G.armed, wait: +st.wait.toFixed(1),
      hits: st.hits, near: st.near, overtakes: st.overtakes, rival: +(RV.s - st.s).toFixed(1), boost: +st.boost.toFixed(2), boostT: +st.boostT.toFixed(1), gust: !!(st.gust && st.gust.t >= 0 && st.gust.t < 2.2), labels: G.labels, fps: w.M.fps, q: w.Q.q }; },
    meter: () => w.M.report(),
    stop() { done = true; document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); window.removeEventListener('blur', blur); window.removeEventListener('resize', resize); LB.clear(); if (d.parentNode) d.parentNode.removeChild(d); }
  };
  /* ---- the frame ---- */
  function frame(now) {
    if (done) return; requestAnimationFrame(frame);
    let dt = w.M.tick(now); if (!dt) return; w.Q.tick(dt); dt *= Math.min(4, window.CC_SPEED || 1); st.t += dt;   /* adaptive quality from the real frame time; CC_SPEED: tests only */
    if (robot && robot.lane != null && G.state === 'open') { st.tgt = robot.lane; if (robot.armed) G.armed = true; }
    /* where he may stop: before the switch tower (until he pressed Go), at a station */
    const thinking = G.state === 'open' && !G.armed, stopAt = thinking ? G.s - HOLD : G.state === 'toDock' ? G.s : G.state === 'miss' ? G.s - 0.4 : Infinity;
    const free = G.state === 'open' && st.s < G.from + (G.s - G.from) * FREE;   /* the first part of the stretch: dangers may come */
    /* speed: hold Go to speed up; cruise otherwise; brake smoothly into a stop */
    let want = held.U ? st.top : st.base; if (st.boostT > 0) { want = st.top + 5; st.boostT -= dt; }
    if (st.drag > 0) { want *= 0.55; st.drag -= dt; }   /* a gust he did not hold against slows the car */
    const left = stopAt - st.s; if (left < 30) want = Math.min(want, Math.max(0, Math.sqrt(Math.max(0, left) * 2 * 5)));
    st.v += (want - st.v) * GFX.ease(st.v < want ? 1.6 : 4, dt); if (left <= 0.05) { st.v = 0; st.s = stopAt; }
    st.s += st.v * dt;
    if (thinking && left < 1) { st.wait += dt; if (st.wait > 1.2 && !G.hinted) { G.hinted = true; say(V.phone ? 'Pick your cable. Then Go.' : 'Pick your cable. Then press Go.', null, 2600); } }
    else if (G.state !== 'open') G.hinted = false;
    d.classList.toggle('dock', G.state === 'dock');
    if (G.state === 'toDock' && left < 0.1 && st.v < 0.2) { G.state = 'dock'; st.v = 0; if (G.arrive) { if (o.onArrive) o.onArrive(); } else if (o.onDock) o.onDock(); }
    /* steering: hold to slide; let go and the grip settles on the nearest cable. Quick switch: faster */
    const steerIn = (held.R ? 1 : 0) - (held.L ? 1 : 0) + (side || 0) * (G.state === 'dock' ? 0 : 1), canSteer = G.state === 'open' || G.state === 'none' || G.state === 'clear';
    const maxV = upg.quick ? 12 : 8.5;
    /* the grip slides to the cable he picked (one press, one cable; held, it keeps going); it settles on it, never past it */
    if (canSteer && steerIn && !(st.brace && steerIn === st.brace)) { st.rep -= dt; if (st.rep <= 0) { press(steerIn); st.rep = 0.3; } }
    if (!steerIn) st.brace = 0;
    { const dx = laneX(st.tgt) + (st.wind || 0) - st.x; st.vx = clamp(dx * 8, -maxV * 1.4, maxV * 1.4); }
    /* the gust: a warning, then a push toward the next cable unless he holds against it (only on the free part) */
    /* the gust: a warning, then the wind pushes the car toward the edge of its cable's lane (never over: it never chooses his cable);
       held against (the arrow against the wind braces), the car stays steady and keeps its speed; not held, it swings and slows */
    const gu = st.gust; let wOff = 0;
    if (gu && G.state === 'open') {
      if (gu.t < 0 && st.s >= gu.s - 10 && free) { gu.t = 0; st.gustN++; warn(gu.dir > 0 ? 'Wind! \u2192 Hold \u25c0' : 'Wind! \u2190 Hold \u25b6', 1500); if (o.onEvent) o.onEvent('gust'); }
      if (gu.t >= 0 && gu.t < 2.4) { gu.t += dt;
        if (gu.t > 0.9) { const against = steerIn * gu.dir < 0 || !!st.brace, k = (upg.grip ? 0.6 : 1) * (calm() ? 0.6 : 1) * (X ? 1.15 : 1);
          wOff = gu.dir * SPAN * (against ? 0.1 : 0.42) * Math.min(1, k); st.swingV += gu.dir * dt * (calm() ? 0.3 : 1.4) * (against ? 0.25 : 1);
          if (!against) { st.drag = 0.4; gu.lost = true; } else gu.held = (gu.held || 0) + dt;
          if (gu.t >= 2.4 && !gu.lost) { say('You held steady!', true, 1000); if (o.onEvent) o.onEvent('held'); } } }
    } else if (gu && gu.t >= 0 && gu.t < 2.4) gu.t = 2.4;
    st.wind = (st.wind || 0) + (wOff - (st.wind || 0)) * GFX.ease(3, dt);
    st.x = clamp(st.x + st.vx * dt, -SPAN - 2, SPAN + 2);
    /* the switch tower: the cable he is on IS his answer */
    if ((G.state === 'open') && st.s >= G.s - 0.6) { const j = st.tgt; G.state = 'pick'; G.picked = j; st.v = Math.min(st.v, 4); if (o.onPick) o.onPick(j); }
    if (G.state === 'clear' && st.s > G.s + 4) { G.state = 'none'; LB.clear(); w.halos.forEach((h) => { h.visible = false; }); }
    /* gulls on the cable: steer round them (two jobs at once); a bump is harmless */
    gullAt.forEach((a, i) => { const g = w.gulls[i]; if (!g) return;
      if (a.fly) { a.fly += dt; g.position.y += dt * 6; g.position.x += dt * 4 * (a.j ? 1 : -1); a.flap += dt * 14; g.material.map = (a.flap | 0) % 2 ? w.gu : w.gd; if (a.fly > 2.5) g.visible = false; return; }
      if (!a.off && st.s >= a.s - 1.2 && st.s < a.s + 0.6) { a.off = true;
        if (laneOf(st.x) === a.j && Math.abs(st.x - laneX(a.j)) < SPAN * 0.45) { a.fly = 1; bump(); F.splash({ x: laneX(a.j), y: CY, z: -a.s }, calm() ? 6 : 22, 0xffffff); say(['Bump! The gull is cross. It flies off.', 'Feathers everywhere! Everyone is fine.', 'The gull wanted a ride. Not today!'][st.hits % 3], null, 1500); if (o.onEvent) o.onEvent('gull'); }
        else { a.fly = 1; st.near++; F.sparks({ x: st.x, y: CY - HANG, z: -st.s - 1 }, calm() ? 4 : 12, 0xbfe8ff); say(['Close one!', 'Round the gull!', 'Nice steering!'][st.near % 3], true, 900); if (o.onEvent) o.onEvent('near'); } } });
    /* Reb Zalman: steady on his own cable; he waits while the boy thinks or works at a station (never a race against thinking) */
    const pause = thinking && left < 6 || G.state === 'dock' || G.state === 'toDock' || G.state === 'miss';
    RV.v += ((pause ? 0 : (X ? 12.5 : 10.2)) - RV.v) * GFX.ease(1.5, dt); RV.s += RV.v * dt;
    if (!pause && RV.s - st.s > 40) RV.s = st.s + 40;   /* he never runs off out of sight */
    if (!RV.pass && st.s > RV.s + 2) { RV.pass = true; st.overtakes++; say(['You passed Reb Zalman! He tips his hat.', 'Past the supply car! Reb Zalman laughs.', 'Overtaken! "Next time!" calls Reb Zalman.'][st.overtakes % 3], true, 1600); F.sparks({ x: RIVALX, y: CY - HANG, z: -RV.s }, calm() ? 6 : 24, 0x8fd0ff); if (o.onEvent) o.onEvent('pass'); }
    if (RV.pass && RV.s > st.s + 3 && !pause) { RV.pass = false; if (st.t - RV.lineT > 8) { RV.lineT = st.t; say('Reb Zalman zooms past. "Catch me if you can!"', null, 1500); } }
    if (G.state === 'dock' || G.state === 'toDock') { if (RV.s < st.s - 30) RV.s = st.s - 30; }
    raceEl.textContent = RV.s > st.s + 1 ? Math.round(RV.s - st.s) + ' m ahead' : st.s > RV.s + 1 ? Math.round(st.s - RV.s) + ' m behind' : 'side by side';
    boostEl.style.width = (st.boostT > 0 ? 100 : st.boost * 100).toFixed(0) + '%'; boostEl.parentNode.classList.toggle('on', st.boostT > 0);
    /* the swing: the car hangs from its grip and swings with speed changes, turns and gusts (a spring) */
    const accel = (st.v - (st.lv || 0)) / Math.max(dt, 1e-3); st.lv = st.v;
    st.swingV += (-st.swing * 9 - st.swingV * 2.2) * dt - st.vx * dt * 0.35 * (calm() ? 0.3 : 1); st.swing += st.swingV * dt; st.swing = clamp(st.swing, -0.6, 0.6);
    st.roll += ((-accel * 0.004) - st.roll) * GFX.ease(3, dt);
    if (G.state === 'dock') st.swing *= 0.97;
    /* place everything */
    const z = -st.s;
    w.car.g.position.set(st.x, CY, z); w.car.g.rotation.z = calm() ? st.swing * 0.3 : st.swing; w.car.sp.material.rotation = -(calm() ? st.swing * 0.3 : st.swing);
    w.car.sp.position.set(Math.sin(st.swing) * HANG * 0.4, -0.1, 0);
    w.rival.g.position.set(RIVALX, CY, -RV.s); w.rival.sp.material.rotation = Math.sin(st.t * 1.7) * 0.05;
    w.cables.forEach((c) => { c.position.z = z - 120; });
    w.ground.position.set(0, 0, z - 120); w.ground.material.map.offset.y = (st.s / 400) * 40 % 1;
    w.far.position.set(st.x * 0.3, 112, z - 310); w.skyM.position.set(0, 150, z - 320);
    /* trees and rocks recycled around the car */
    for (let i = 0; i < 90; i++) { const p = pineAt[i]; if (i >= NPN) { pines.place(i, 0, -300, 0, 0, 0.001); continue; } let rel = p.s - st.s; if (rel < -30) { p.s += 240; rel += 240; } pines.place(i, p.x, mood.g === 'water' && Math.abs(p.x) < 30 ? -40 : 0, -p.s, p.ry, p.sc); }
    for (let i = 0; i < 30; i++) { const p = rockAt[i]; if (p.s - st.s < -30) p.s += 240; w.rocks.place(i, p.x, mood.g === 'water' ? -40 : 0, -p.s, p.ry, p.sc); }
    if (w.house.visible && -w.house.position.z < st.s - 40) w.house.visible = false;
    /* a tower the car is passing under hides (the camera rides above its beam, so it would block the view of the car) */
    for (const t of w.towers) { const ahead = -t.position.z - st.s; t.visible = !(ahead < 4 && ahead > -16); }
    /* the camera: behind and a little above the car, leaning into its slide; a little wider in a boost; a shake on a bump */
    const fast = clamp((st.v - st.base) / 8, 0, 1), sh = st.kick > 0 ? st.kick * 0.25 : 0; st.kick = Math.max(0, st.kick - dt * 2.5);
    const cx = st.x * 0.55, cyy = CY + 3.6 + (V.phone ? 1.6 : 0), cz = z + 12.5 + fast * 2.4 + (V.phone ? 3.5 : 0);
    camera.position.set(cx + (r() - 0.5) * sh, cyy + (r() - 0.5) * sh, cz);
    camera.lookAt(st.x * 0.8, CY - 1.4, z - 20); if (!calm()) camera.rotation.z += -st.vx * 0.006;
    camera.fov = (V.phone ? 72 : 58) + fast * 5; camera.updateProjectionMatrix();
    /* wind streaks in a gust */
    const gOn = gu && gu.t >= 0.4 && gu.t < 2.4; w.wind.material.opacity += ((gOn && !calm() ? 0.55 : 0) - w.wind.material.opacity) * GFX.ease(6, dt);
    if (w.wind.material.opacity > 0.02) { for (let i = 0; i < w.NW; i++) { const b = i * 6; let x0 = w.wp[b] + (gu ? gu.dir : 1) * dt * 30; if (x0 > 22) x0 -= 44; if (x0 < -22) x0 += 44; w.wp[b] = x0; w.wp[b + 3] = x0 + (gu ? gu.dir : 1) * 2.2; w.wp[b + 4] = w.wp[b + 1]; w.wp[b + 5] = w.wp[b + 2]; }
      w.wind.geometry.attributes.position.needsUpdate = true; w.wind.position.set(st.x, 0, z); }
    /* boost: a trail of sparks */
    if (st.boostT > 0 && !calm() && (st.t * 30 | 0) % 2 === 0) F.sparks({ x: st.x, y: CY - HANG + 1, z: z + 1.5 }, 3, 0xffd66a);
    F.tick(dt); LB.update(); renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  return api;
}

const RUN = { ready: false, failed: false, load: world, mount, MOOD };
window.CCRUN = RUN;
world();
export default RUN;
