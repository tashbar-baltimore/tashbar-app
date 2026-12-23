/* v2/app/stage/gfx-kit.js: THE SHARED 3D KIT for 2.0 games (seat GFX-KIT, MONDAY START HERE section 2).
   One light camera / motion / scene / effects kit, borrowed from Midbar 3D (PR925 head 0781be06: tools/midbar-3d/src/play.js
   steering, jump and camera; scene.js quality 2/1/0 and pooled particles; moments.js set pieces) and kept to the HoS-approved
   docs/games/GAME-KIT-PLAN.md (smooth on a slow Chromebook; nothing hides the answer; the sound and the look checked by tests).
   What it gives a game (Cedar Peak, The River Run, Trail Riders, and every 3D game after them):
     GFX.quality(renderer, o)   adaptive quality 2/1/0 from the real frame rate: the WORLD drops resolution, shadows and particles,
                                the answers never do (they are DOM labels, below). ?q=0|1|2 forces a level for a test.
     GFX.chaseCam(camera, o)    behind-and-above camera: smooth follow, leans into a turn, a little wider when fast or on a streak,
                                a short shake on a bump (none in Calm), portrait pulls back so the answer stays in view.
     GFX.steer(o)               lane steering with a smooth slide and lean, plus a jump arc with a landing callback.
     GFX.input(o)               arrows / A D / Space and swipe / tap halves, one handler; it never takes a key from a number pad or field.
     GFX.fx(scene, camera, q)   ONE pooled, capped particle system (one draw call): spray, splash, dust, sparks, fireworks.
     GFX.props(scene, geo, mat, n)  instanced props (one draw call per kind), recycled as the world scrolls.
     GFX.labels(camera, box)    crisp DOM labels pinned to 3D points (always sharp, whatever resolution the world draws at).
     GFX.meter()                frame timing for the tests and the Chromebook log: fps, slow frames, idle gaps.
   Rules kept here: code adds only movement, light and sparks (RULES 17: no person or thing drawn in code); no bloom or post pass;
   at most one shadow light; Calm (reduced motion, GKIT.still) turns off shake, camera roll, FOV punch and most particles; nothing
   runs a timer while he is thinking (the kit has no timers of its own: the game's frame loop drives it); no sound (the game's own
   recorded sounds and GKIT.sound stay where they are). Model page: v2/app/stage/gfx-kit-demo.html. Test: v2/tests/gfx-kit.js. */
import * as THREE from '../lib/three.module.min.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (rate, dt) => 1 - Math.exp(-rate * dt);   /* frame-rate-independent smoothing */
function calm() {
  if (window.GKIT && typeof window.GKIT.still === 'function') { try { return !!window.GKIT.still(); } catch (e) {} }
  return document.documentElement.classList.contains('gk-still') || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/* ---------------- frame timing ---------------- */
export function meter() {
  const M = { frames: 0, fps: 60, slow: 0, worst: 0, gaps: 0, last: 0, hist: [], log: [] };
  M.tick = function (now) {
    now = now == null ? performance.now() : now;
    if (M.last) { const ms = now - M.last; if (ms > 250) { M.gaps++; M.last = now; return 0; }   /* a hidden tab or a pause, not a slow frame */
      M.frames++; M.hist.push(ms); if (M.hist.length > 120) M.hist.shift(); if (ms > 34) M.slow++; if (ms > M.worst) M.worst = ms;
      const avg = M.hist.reduce((a, b) => a + b, 0) / M.hist.length; M.fps = Math.round(1000 / avg); }
    const dt = M.last ? Math.min(0.05, (now - M.last) / 1000) : 1 / 60; M.last = now; return dt;
  };
  M.report = () => ({ fps: M.fps, frames: M.frames, slowFrames: M.slow, worstMs: Math.round(M.worst), gaps: M.gaps });
  return M;
}

/* ---------------- adaptive quality ---------------- */
const LEVEL = {   /* world pixel ratio cap, shadow map, particle cap, prop share */
  2: { pr: 1.5, shadow: 1024, parts: 700, props: 1 },
  1: { pr: 1.0, shadow: 512, parts: 360, props: 0.75 },
  0: { pr: 0.7, shadow: 0, parts: 140, props: 0.5 }
};
export function quality(renderer, o = {}) {
  const forced = (location.search.match(/[?&]q=([012])\b/) || [])[1];
  const store = o.key ? 'gfxq:' + o.key : null;
  let start = forced != null ? +forced : o.start != null ? o.start : 2;
  if (forced == null && store) { try { const s = localStorage.getItem(store); if (s != null) start = Math.min(start, +s + 1); } catch (e) {} }   /* begin one above what this device settled on */
  const Q = { q: -1, forced: forced != null, fps: 60, changes: 0, cbs: [], level: () => LEVEL[Q.q] };
  let acc = 0, n = 0, good = 0, low = 0;
  Q.set = function (q) {
    q = clamp(q | 0, 0, 2); if (q === Q.q) return; Q.q = q; Q.changes++;
    const L = LEVEL[q], pr = Math.min(window.devicePixelRatio || 1, L.pr);
    if (renderer) { renderer.setPixelRatio(pr); const c = renderer.domElement; if (c && c.clientWidth) renderer.setSize(c.clientWidth, c.clientHeight, false);
      renderer.shadowMap.enabled = L.shadow > 0; renderer.shadowMap.type = THREE.PCFShadowMap; }
    if (store && !Q.forced) { try { localStorage.setItem(store, String(q)); } catch (e) {} }
    document.documentElement.dataset.gfxq = q; Q.cbs.forEach((f) => { try { f(q, L); } catch (e) {} });
  };
  Q.onChange = (f) => { Q.cbs.push(f); if (Q.q >= 0) f(Q.q, LEVEL[Q.q]); return Q; };
  /* the frame loop calls this with the frame's dt (seconds). Down fast (2 s under 40 fps), up slow (8 s over 57 fps). */
  Q.tick = function (dt) {
    if (Q.forced || !(dt > 0)) return Q.q; acc += dt; n++;
    if (acc < 0.5) return Q.q;
    Q.fps = Math.round(n / acc); acc = 0; n = 0;
    if (Q.fps < 40) { low++; good = 0; if (low >= 4 && Q.q > 0) { Q.set(Q.q - 1); low = 0; } }
    else if (Q.fps >= 57) { good++; low = 0; if (good >= 16 && Q.q < (o.max != null ? o.max : 2)) { Q.set(Q.q + 1); good = 0; } }
    else { low = 0; good = 0; }
    return Q.q;
  };
  /* a shadow light that follows the action (one only; a small box so 512 is sharp enough) */
  Q.shadowLight = function (light, span = 18) {
    light.castShadow = true; const c = light.shadow.camera; c.left = c.bottom = -span; c.right = c.top = span; c.near = 1; c.far = 160; light.shadow.bias = -0.0006;
    Q.onChange((q, L) => { light.castShadow = L.shadow > 0; if (L.shadow && light.shadow.mapSize.x !== L.shadow) { light.shadow.mapSize.set(L.shadow, L.shadow); if (light.shadow.map) { light.shadow.map.dispose(); light.shadow.map = null; } } });
    return light;
  };
  Q.set(start);
  return Q;
}

/* ---------------- the chase camera ---------------- */
/* o: { back, up, look, lookUp, fov, follow, portraitBack, portraitUp, maxRoll }; update(dt, t) where t = { x, y, z, lean (-1..1), speed (0..1),
   streak (0..1), air (bool), ground } in world units; the camera looks down -z. A set piece may call shot(pos, look, secs) for a short cut. */
export function chaseCam(camera, o = {}) {
  const C = Object.assign({ back: 7.5, up: 3.4, look: 10, lookUp: 1.3, fov: 55, follow: 7, portraitBack: 2.2, portraitUp: 0.9, maxRoll: 0.06, punch: 7 }, o);
  const pos = new THREE.Vector3(), aim = new THREE.Vector3(), want = new THREE.Vector3(), wantAim = new THREE.Vector3(), jig = new THREE.Vector3();
  let roll = 0, shakeK = 0, first = true, cut = null, fov = C.fov;
  const cam = {
    shake(k) { if (!calm()) shakeK = Math.max(shakeK, k); },
    shot(p, l, secs) { cut = { p: p.clone(), l: l.clone(), t: secs || 1.5 }; },
    snap() { first = true; },
    update(dt, t) {
      const still = calm(), port = camera.aspect < 0.9;
      const back = C.back + (port ? C.portraitBack : 0) - (t.streak || 0) * 1.6, up = C.up + (port ? C.portraitUp : 0) - (t.streak || 0) * 0.9;
      want.set((t.x || 0) * 0.85 - (t.lean || 0) * 0.3, (t.ground != null ? t.ground : t.y || 0) + up + ((t.y || 0) - (t.ground || 0)) * 0.35, (t.z || 0) + back);
      wantAim.set((t.x || 0) * 0.9, (t.ground != null ? t.ground : t.y || 0) + C.lookUp, (t.z || 0) - C.look + (port ? 2 : 0));
      if (cut) { cut.t -= dt; want.copy(cut.p); wantAim.copy(cut.l); if (cut.t <= 0) cut = null; }
      if (first || still) { pos.copy(want); aim.copy(wantAim); first = false; }
      else { const k = ease(cut ? 2.5 : C.follow, dt); pos.lerp(want, k); aim.lerp(wantAim, ease(C.follow * 1.4, dt)); }
      camera.position.copy(pos);
      if (shakeK > 0 && !still) { shakeK = Math.max(0, shakeK - dt * 1.8); jig.set(Math.random() - 0.5, Math.random() - 0.5, 0).multiplyScalar(shakeK * 0.5); camera.position.add(jig); }
      camera.lookAt(aim);
      roll = lerp(roll, still ? 0 : -(t.lean || 0) * C.maxRoll, ease(6, dt)); camera.rotateZ(roll);
      const base = Math.max(C.fov - 3, 2 * Math.atan(0.62 / camera.aspect) * 180 / Math.PI);   /* portrait widens so both side lanes stay on screen */
      const fw = Math.min(95, base + (still ? 0 : (t.speed || 0) * C.punch + (t.streak || 0) * 4));
      fov = lerp(fov, fw, ease(3, dt)); if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
      return camera;
    }
  };
  return cam;
}

/* ---------------- motion: lanes, lean, jump ---------------- */
/* o: { lanes: [-2.6, 0, 2.6] (x of each lane), lane: 1, slide: 11, jumpV: 9, gravity: 24, onLand(fall) } */
export function steer(o = {}) {
  const S = { lanes: o.lanes || [-2.6, 0, 2.6], lane: o.lane != null ? o.lane : 1, x: 0, y: 0, vy: 0, air: false, lean: 0, land: 0, locked: false };
  S.x = S.lanes[S.lane];
  S.left = () => { if (!S.locked && S.lane > 0) { S.lane--; return true; } return false; };
  S.right = () => { if (!S.locked && S.lane < S.lanes.length - 1) { S.lane++; return true; } return false; };
  S.to = (l) => { if (!S.locked) S.lane = clamp(l | 0, 0, S.lanes.length - 1); };
  S.jump = (v) => { if (S.air) return false; S.vy = v || o.jumpV || 9; S.air = true; return true; };
  S.tick = function (dt, ground = 0) {
    const tx = S.lanes[S.lane], dx = tx - S.x; S.x += dx * ease(o.slide || 11, dt);
    const span = Math.abs(S.lanes[1] - S.lanes[0]) || 1; S.lean = lerp(S.lean, clamp(dx / span, -1, 1), ease(10, dt));
    if (S.air) { S.y += S.vy * dt; S.vy -= (o.gravity || 24) * dt;
      if (S.y <= ground) { const fall = -S.vy; S.y = ground; S.vy = 0; S.air = false; S.land = 0.15; if (o.onLand) o.onLand(fall); } }
    else S.y = ground;
    S.land = Math.max(0, S.land - dt);
    return S;
  };
  return S;
}

/* ---------------- input: keys and touch, one handler ---------------- */
/* o: { left(), right(), jump(), el (the play area; default the canvas' parent) }. Number keys are never taken here. */
export function input(o = {}) {
  const busy = (e) => { const a = document.activeElement; return a && (/INPUT|TEXTAREA|SELECT/.test(a.tagName) || a.isContentEditable || a.closest && a.closest('.pv-pad,[data-pad]')) || e.ctrlKey || e.metaKey || e.altKey; };
  const key = (e) => {
    if (busy(e)) return;
    const k = e.key;
    if ((k === 'ArrowLeft' || k === 'a' || k === 'A') && o.left) { o.left(); e.preventDefault(); }
    else if ((k === 'ArrowRight' || k === 'd' || k === 'D') && o.right) { o.right(); e.preventDefault(); }
    else if ((k === ' ' || k === 'ArrowUp' || k === 'w' || k === 'W') && o.jump && !(document.activeElement && document.activeElement.tagName === 'BUTTON')) { o.jump(); e.preventDefault(); }
  };
  addEventListener('keydown', key);
  const el = o.el; let sx = 0, sy = 0, st = 0, on = false;
  const down = (e) => { if (e.target !== el) return; on = true; sx = e.clientX; sy = e.clientY; st = performance.now(); };
  const up = (e) => { if (!on) return; on = false; const dx = e.clientX - sx, dy = e.clientY - sy, quick = performance.now() - st < 600;
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) { (dx < 0 ? o.left : o.right) && (dx < 0 ? o.left : o.right)(); }
    else if (dy < -30 && o.jump) o.jump();
    else if (quick && Math.abs(dx) < 12 && Math.abs(dy) < 12 && o.tapHalves) { const r = el.getBoundingClientRect(); ((e.clientX - r.left) < r.width / 2 ? o.left : o.right)(); } };
  if (el) { el.addEventListener('pointerdown', down); addEventListener('pointerup', up); el.style.touchAction = 'none'; }
  return { off() { removeEventListener('keydown', key); if (el) { el.removeEventListener('pointerdown', down); removeEventListener('pointerup', up); } } };
}

/* ---------------- effects: one pooled, capped particle system ---------------- */
/* Soft round light made in the shader (no picture drawn in code). Additive sparks and soft spray share one draw call. */
const VS = `attribute float size; attribute vec4 tint; varying vec4 vT; uniform float uScale;
  void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vT = tint; vT.a *= smoothstep(2.0, 6.0, -mv.z);   /* fades out near the camera (Midbar's rule) */
    gl_PointSize = min(size * uScale / max(0.1, -mv.z), 96.0); gl_Position = projectionMatrix * mv; }`;
const FS = `varying vec4 vT; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard;
  float a = abs(vT.a) * (1.0 - r * r); gl_FragColor = vec4(vT.rgb * a, vT.a < 0.0 ? 0.0 : a); }`;   /* alpha 0 with premultiplied blending = pure light added */
export function fx(scene, camera, Q) {
  const MAX = 700, pos = new Float32Array(MAX * 3), size = new Float32Array(MAX), tint = new Float32Array(MAX * 4);
  const P = []; for (let i = 0; i < MAX; i++) P.push({ life: 0, max: 1, x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0, g: 0, drag: 0.98, s0: 1, s1: 1, r: 1, gg: 1, b: 1, a: 1 });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('size', new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('tint', new THREE.BufferAttribute(tint, 4).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { uScale: { value: 300 } }, transparent: true, depthWrite: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });   /* premultiplied: bright sparks add, white spray covers */
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 5; scene.add(pts);
  let cap = Q && Q.level ? Q.level().parts : 360, cursor = 0, live = 0;
  if (Q && Q.onChange) Q.onChange((q, L) => { cap = L.parts; });
  const col = new THREE.Color();
  function one(x, y, z, o) {
    if (live >= cap) return null;
    for (let k = 0; k < MAX; k++) { const i = (cursor + k) % MAX, p = P[i]; if (p.life > 0) continue; cursor = (i + 1) % MAX;
      p.x = x; p.y = y; p.z = z; p.vx = o.vx || 0; p.vy = o.vy || 0; p.vz = o.vz || 0; p.g = o.g || 0; p.drag = o.drag != null ? o.drag : 0.98;
      p.life = p.max = o.life || 1; p.s0 = o.s0 != null ? o.s0 : 1; p.s1 = o.s1 != null ? o.s1 : p.s0; col.set(o.color != null ? o.color : 0xffffff);
      const glow = o.glow || 1; p.r = col.r * glow; p.gg = col.g * glow; p.b = col.b * glow; p.a = o.a != null ? o.a : 1; p.add = !!o.add; live++; return p; }
    return null;
  }
  const R = Math.random, many = (n) => Math.max(1, Math.round(n * (calm() ? 0.25 : 1)));
  const F = {
    get live() { return live; }, get cap() { return cap; },
    /* snow (or dirt, with color) thrown sideways from a carving ski or a skidding wheel; dir -1 / 1 = which side */
    spray(at, dir = 1, n = 18, color = 0xffffff) { for (let i = 0, m = many(n); i < m; i++) one(at.x + dir * 0.4, at.y + 0.1, at.z + 0.3, { vx: dir * (2.5 + R() * 4), vy: 1.5 + R() * 3, vz: 1 + R() * 2, g: -9, drag: 0.94, life: 0.35 + R() * 0.4, s0: 0.18 + R() * 0.2, s1: 0.5, color, a: 0.7 }); },
    splash(at, n = 26, color = 0xe8f6ff) { for (let i = 0, m = many(n); i < m; i++) { const a = R() * 6.283, s = 1.5 + R() * 3.5; one(at.x, at.y + 0.1, at.z, { vx: Math.cos(a) * s, vy: 3 + R() * 4, vz: Math.sin(a) * s * 0.6, g: -14, drag: 0.96, life: 0.6 + R() * 0.5, s0: 0.6, s1: 1.2, color, a: 0.85 }); } },
    dust(at, n = 12, color = 0xd9c49a) { for (let i = 0, m = many(n); i < m; i++) one(at.x + (R() - 0.5), at.y + 0.1, at.z + (R() - 0.5), { vx: (R() - 0.5) * 3, vy: 0.6 + R() * 1.4, vz: (R() - 0.5) * 2, g: -0.6, drag: 0.92, life: 0.6 + R() * 0.5, s0: 0.35, s1: 1.1, color, a: 0.35 }); },   /* small and thin: a puff never hides him or the answer */
    sparks(at, n = 22, color = 0xffd66a) { for (let i = 0, m = many(n); i < m; i++) { const a = R() * 6.283, u = R() * 2 - 0.4, s = 3 + R() * 5; one(at.x, at.y, at.z, { vx: Math.cos(a) * s, vy: u * s + 2, vz: Math.sin(a) * s * 0.6, g: -7, drag: 0.95, life: 0.6 + R() * 0.6, s0: 0.7, s1: 0.2, color, glow: 1.4, add: true }); } },
    /* a firework: a shell climbs, then a ring of colour; the big milestone reward (3 / 6 / 10 in a row, a level) */
    fireworks(at, shells = 3, colors = [0xffc21a, 0x2f8fff, 0xff4f6d, 0x34c759], size = 1) {   /* size: a scene seen close up (Builders' Yard) passes less than 1 so each burst reads as a ring of sparkles, not blobs */
      const m = calm() ? 1 : shells;
      for (let s = 0; s < m; s++) { const c = colors[s % colors.length], x = at.x + (R() - 0.5) * 8, z = at.z - R() * 6, h = at.y + 6 + R() * 5, delay = s * 0.25;
        F._later.push({ t: delay, f: () => { for (let i = 0, n = many(46); i < n; i++) { const a = R() * 6.283, b = Math.acos(2 * R() - 1), sp = 5 + R() * 2.5;
          one(x, h, z, { vx: Math.sin(b) * Math.cos(a) * sp, vy: Math.cos(b) * sp, vz: Math.sin(b) * Math.sin(a) * sp, g: -3, drag: 0.95, life: 1.1 + R() * 0.5, s0: 0.75 * size, s1: 0.25 * size, color: c, a: 1, add: F.night }); } } });   /* solid colour by day (light added washes out on a bright sky); light at night */
        for (let i = 0; i < 6; i++) one(x, at.y + i * (h - at.y) / 6, z, { life: 0.15 + delay + i * 0.04, s0: 0.3, s1: 0.1, color: 0xffe9a8, a: 0.9, add: F.night }); }
    },
    night: false,   /* a game at dusk or night sets F.night = true: the sparks then add light */
    _later: [],
    clear() { P.forEach((p) => { p.life = 0; }); live = 0; F._later.length = 0; },
    tick(dt) {
      for (let i = F._later.length - 1; i >= 0; i--) { const L = F._later[i]; L.t -= dt; if (L.t <= 0) { F._later.splice(i, 1); L.f(); } }
      live = 0; const h = (renderer_h || innerHeight);
      mat.uniforms.uScale.value = h / (2 * Math.tan((camera.fov * Math.PI) / 360));
      for (let i = 0; i < MAX; i++) { const p = P[i], j = i * 3, q = i * 4;
        if (p.life <= 0) { if (size[i]) { size[i] = 0; tint[q + 3] = 0; pos[j + 1] = -999; } continue; }
        p.life -= dt; if (p.life <= 0) { size[i] = 0; tint[q + 3] = 0; pos[j + 1] = -999; continue; }
        live++; const k = 1 - p.life / p.max, d = Math.pow(p.drag, dt * 60);
        p.vx *= d; p.vy = p.vy * d + p.g * dt; p.vz *= d; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        pos[j] = p.x; pos[j + 1] = p.y; pos[j + 2] = p.z; size[i] = lerp(p.s0, p.s1, k);
        const fade = p.a * (k < 0.12 ? k / 0.12 : 1 - (k - 0.12) / 0.88);
        tint[q] = p.r; tint[q + 1] = p.gg; tint[q + 2] = p.b; tint[q + 3] = p.add ? -Math.max(0.001, fade) : fade; }
      geo.attributes.position.needsUpdate = geo.attributes.size.needsUpdate = geo.attributes.tint.needsUpdate = true;
    },
    points: pts
  };
  let renderer_h = 0; F.viewHeight = (h) => { renderer_h = h; };
  return F;
}

/* ---------------- instanced props (trees, rocks, flags, buoys) ---------------- */
/* one InstancedMesh per kind; place(i, x, y, z, rotY, scale). Quality 1/0 show fewer (the far ones go first: give near ones low i). */
export function props(scene, geometry, material, n, Q) {
  const im = new THREE.InstancedMesh(geometry, material, n); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false; scene.add(im);
  const m = new THREE.Matrix4(), qn = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3();
  const api = { mesh: im, n,
    place(i, x, y, z, ry = 0, sc = 1) { e.set(0, ry, 0); qn.setFromEuler(e); v.set(x, y, z); s.set(sc, sc, sc); m.compose(v, qn, s); im.setMatrixAt(i, m); im.instanceMatrix.needsUpdate = true; },
    show(k) { im.count = Math.max(0, Math.min(n, k | 0)); } };
  if (Q && Q.onChange) Q.onChange((q, L) => api.show(n * L.props)); else api.show(n);
  return api;
}
/* every mesh of a loaded model (GLTF scene) as instanced props sharing one set of matrices */
export function propsFromModel(scene, model, n, Q) {
  const parts = []; model.updateMatrixWorld(true);
  model.traverse((o) => { if (o.isMesh) { const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); parts.push(props(scene, g, o.material, n, Q)); } });
  return { parts, place(i, x, y, z, ry, sc) { parts.forEach((p) => p.place(i, x, y, z, ry, sc)); }, show(k) { parts.forEach((p) => p.show(k)); } };
}

/* ---------------- crisp labels pinned to the world ---------------- */
/* The answers (plaques, flags, gates) are DOM text over the canvas: sharp at any world resolution, read by a screen reader, never blurred.
   labels(camera, box).pin(el, vec3) adds one; update() each frame moves them, hides those behind the camera, and scales them with distance
   (o.minPx keeps a label he must read at least that tall: GAME-KIT-PLAN section 5, 60 px on a Chromebook for the one he picks). Labels pinned with
   the same opt.row (one gate's choices) are pushed apart so they never touch and stay on screen, whatever the screen's width. */
export function labels(camera, box, o = {}) {
  const L = [], v = new THREE.Vector3(), ref = o.ref || 10, GAP = o.gap != null ? o.gap : 8;
  const api = {
    pin(el, at, opt = {}) { el.classList.add('gfx-label'); el.style.position = 'absolute'; el.style.left = '0'; el.style.top = '0'; el.style.willChange = 'transform'; el.style.pointerEvents = opt.tap ? 'auto' : 'none';
      box.appendChild(el); const it = { el, at: at.clone ? at.clone() : new THREE.Vector3(at.x, at.y, at.z), minPx: opt.minPx || o.minPx || 0, scale: opt.scale !== false, hide: false, row: opt.row }; L.push(it); return it; },
    drop(it) { const i = L.indexOf(it); if (i >= 0) L.splice(i, 1); if (it.el.parentNode) it.el.parentNode.removeChild(it.el); },
    clear() { L.slice().forEach(api.drop); },
    update() {
      const w = box.clientWidth, h = box.clientHeight;
      for (const it of L) { v.copy(it.at).project(camera); const vis = !it.hide && v.z < 1 && v.z > -1 && Math.abs(v.x) < 1.4 && Math.abs(v.y) < 1.4;
        it.el.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) continue;
        const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h, d = camera.position.distanceTo(it.at);
        let k = it.scale ? clamp(ref / Math.max(1, d), 0.35, 1.6) : 1; const hh = it.el.offsetHeight || 1; if (it.minPx && hh * k < it.minPx) k = it.minPx / hh;
        it.sx = x; it.sy = y; it.k = k; it.px = hh * k; it.pw = (it.el.offsetWidth || 1) * k; }
      /* labels in one row (the choices of one gate) are spread apart so they never touch, centred where they stood */
      const rows = {}; for (const it of L) if (it.row != null && it.el.style.visibility !== 'hidden') (rows[it.row] = rows[it.row] || []).push(it);
      for (const r in rows) { const g = rows[r].sort((a, b) => a.sx - b.sx); for (let pass = 0; pass < 3; pass++) for (let i = 1; i < g.length; i++) {
        const a = g[i - 1], b = g[i], need = (a.pw + b.pw) / 2 + GAP - (b.sx - a.sx); if (need > 0) { a.sx -= need / 2; b.sx += need / 2; } }
        const lo = g[0].sx - g[0].pw / 2, hi = g[g.length - 1].sx + g[g.length - 1].pw / 2, w = box.clientWidth, sh = lo < 4 ? 4 - lo : hi > w - 4 ? w - 4 - hi : 0;
        if (sh && hi - lo < w - 8) g.forEach((it) => { it.sx += sh; }); }
      for (const it of L) if (it.sx != null && it.el.style.visibility !== 'hidden') it.el.style.transform = `translate(-50%,-50%) translate(${it.sx.toFixed(1)}px,${it.sy.toFixed(1)}px) scale(${it.k.toFixed(3)})`;
    },
    get list() { return L; }
  };
  return api;
}

/* one object for pages that do not use modules (and for the tests) */
const GFX = { quality, chaseCam, steer, input, fx, props, propsFromModel, labels, meter, calm, clamp, lerp, ease, THREE };
window.GFX = GFX;
export default GFX;
