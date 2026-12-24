/* v2/app/lab/rally/look.js: THE LOOK of MIDBAR RALLY (adventure #3, session_01T5wrcnEi6xHWFwsXspDD8g, 2026-12-24; Meir Dec 24 00:51-00:52 ET:
   "an actual moving world with cinematic depth ... natural animated model/character/vehicle ... nearby objects and distant scenery
   progress at appropriate relative speed, scene changes"). It only draws; the play (steering, speed, gates, rivals, rocks) is the shared
   race loop (stage/race-loop.js, seat GFX-KIT), passed as race({ look: rallyLook(o) }). Nothing here edits a shared file.
   Every person, animal and thing seen is library art (Dot's Midbar Dash pictures in art/pics, RULES 17); code adds only shaped ground,
   light, dust and sparks:
     - THE DUNE SEA: rolling dunes away from the track (game-tex-sand), a packed-earth track (game-tex-trail) with sandy shoulders
     - THE CANYON: real red rock walls (game-tex-canyon) that close in on both sides in the 'canyon' stretch
     - THE STORM: a towering sandstorm wall (dash-sandstorm-1/2) that rolls behind him; its distance is the game's (o.storm())
     - BY THE TRACK: palms, tents, rocks and shrubs from the prop sheets (dash-props-oasis/canyon/camp), billboards, culled by quality
     - FAR AWAY: three rings of painted distance (dash-w1-far mountains, dash-w4-far dunes, dash-w2-far canyon walls) that slide slower
       than the props (real parallax), and the canyon sky panorama (game-race-pano-canyon) from the race loop
     - THE CAMELS: each racer is the galloping camel (dash-camel-run, 6 frames, the gallop rate follows his speed, legs tucked in a
       jump) with his rider astride (dash-ride-<name>: holding on, arms up for a right answer); the blanket colour is the racer's own
       (a hue turn on the blanket's coloured stripes only, done once on a canvas: the earned "blanket" upgrade)
     - THE FINISH: the Great Gate (dash-great-gate-1-1/1-2) across the track, Zeidy's camp of tents past it
   Cost: one mesh per stretch, sprites share 12 materials, no shadow maps, quality 0 shows a third of the props. */
import GFX from '../../stage/gfx-kit.js';
const THREE = GFX.THREE, { clamp, calm, lerp } = GFX;

export const RIDERS = { ari: '/pics/dash-ride-ari-', mendel: '/pics/dash-ride-mendel-', tzvi: '/pics/dash-ride-tzvi-', yehuda: '/pics/dash-ride-yehuda-' };
const CAMEL = ['/pics/dash-camel-run-1.webp', '/pics/dash-camel-run-2.webp'];
const PROPS = { oasis: ['/pics/dash-props-oasis-1.webp', '/pics/dash-props-oasis-2.webp'], canyon: ['/pics/dash-props-canyon-1.webp', '/pics/dash-props-canyon-2.webp'], camp: ['/pics/dash-props-camp-1.webp', '/pics/dash-props-camp-2.webp'] };
/* cell sizes (w, h in metres) of each prop sheet's six things, in order */
const PSIZE = { oasis: [[5, 9], [3.6, 5.5], [5.5, 4.2], [3.4, 2.6], [2.2, 1.3], [2.4, 1.8]], canyon: [[3.2, 8], [3.4, 2.8], [2.6, 1.6], [2.2, 1.6], [2.2, 1.6], [3, 3.6]], camp: [[1.4, 1.5], [1.2, 0.9], [1.8, 1.2], [1.6, 1.4], [1.3, 1], [0.9, 0.9]] };
const FAR = ['/pics/dash-w1-far-1.webp', '/pics/dash-w1-far-2.webp', '/pics/dash-w4-far-1.webp', '/pics/dash-w4-far-2.webp', '/pics/dash-w2-far-1.webp', '/pics/dash-w2-far-2.webp'];

export function rallyLook(o = {}) {
  const L = { ownRacers: true, someRacers: false, ownSky: false, stats: {}, cheer: 0, props: [] };
  let me = null, riv = [], storm = null, cnv = {}, frameT = 0;
  const rnd = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  /* the dune field: big soft crests away from the track, flat by it; deeper and nearer in the canyon */
  function ground(C, s, off, ROAD) {
    const a = C.at(s), R2 = ROAD + 3, c = clamp(off, -R2, R2), base = a.y + c * a.bank, d = Math.abs(off) - R2;
    if (d <= 0) return base - 0.04;
    const n = Math.sin(s * 0.018 + off * 0.05) * 0.8 + Math.sin(off * 0.021 - s * 0.009) * 1.2 + 0.6 * Math.sin(s * 0.041 + off * 0.013);
    return base - 0.15 + Math.pow(d, 1.1) * 0.04 + Math.max(0, n + 0.8) * Math.min(1, d / 25) * 4.2;
  }
  /* a sheet of 3 cells across: a texture per cell (shared image) */
  function cells(tex, url, n) { const out = []; for (let k = 0; k < n; k++) { const t = tex(url); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1 / n, 1); t.offset.set(k / n, 0); out.push(t); } return out; }
  /* the blanket colour: turn the hue of the blanket's strong blue and red stripes only (the camel and the gold fringe keep theirs) */
  function camelFrames(turn) {
    if (cnv[turn]) return cnv[turn];
    const out = []; cnv[turn] = out;
    CAMEL.forEach((u, si) => { const img = new Image(); img.onload = () => { for (let k = 0; k < 3; k++) {
        const w = Math.floor(img.width / 3), c = document.createElement('canvas'); c.width = w; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, k * w, 0, w, img.height, 0, 0, w, img.height);
        if (turn) { const d = x.getImageData(0, 0, w, img.height), p = d.data; for (let i = 0; i < p.length; i += 4) { const r = p[i] / 255, g = p[i + 1] / 255, b = p[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, dd = mx - mn; if (p[i + 3] < 20 || dd < 0.18) continue;
            const sat = dd / (1 - Math.abs(2 * l - 1) || 1); let h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4; h *= 60; if (h < 0) h += 360;
            if (sat < 0.4 || (h > 14 && h < 62)) continue;   /* tan camel and gold fringe stay */
            h = (h + turn) % 360; const C2 = (1 - Math.abs(2 * l - 1)) * sat, X = C2 * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - C2 / 2; let rr = 0, gg = 0, bb = 0;
            if (h < 60) [rr, gg, bb] = [C2, X, 0]; else if (h < 120) [rr, gg, bb] = [X, C2, 0]; else if (h < 180) [rr, gg, bb] = [0, C2, X]; else if (h < 240) [rr, gg, bb] = [0, X, C2]; else if (h < 300) [rr, gg, bb] = [X, 0, C2]; else [rr, gg, bb] = [C2, 0, X];
            p[i] = (rr + m) * 255; p[i + 1] = (gg + m) * 255; p[i + 2] = (bb + m) * 255; } x.putImageData(d, 0, 0); }
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; out[si * 3 + k] = t; out.ready = (out.ready || 0) + 1; } };
      img.src = u; });
    return out;
  }
  function racer(scene, tex, who, turn) {
    const g = { frames: camelFrames(turn), rider: [tex(RIDERS[who] + '1.webp'), tex(RIDERS[who] + '2.webp')], t: rnd(turn + 3) * 6 };
    g.rider.forEach((t) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; });
    g.camel = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, alphaTest: 0.08 })); g.camel.center.set(0.5, 0.02); g.camel.scale.set(1.36, 2.8, 1); g.camel.visible = false; scene.add(g.camel);
    g.man = new THREE.Sprite(new THREE.SpriteMaterial({ map: g.rider[0], transparent: true, alphaTest: 0.08 })); g.man.center.set(0.5, 0); g.man.scale.set(1.12, 1.4, 1); scene.add(g.man);
    g.sh = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5a3a12, transparent: true, opacity: 0.32, depthWrite: false })); g.sh.scale.set(1, 1, 1.6); scene.add(g.sh);
    return g;
  }
  function placeRacer(g, ctx, s, off, y, v, lean, air, cheer, dt) {
    const p = ctx.pt(s, off, y), a = ctx.C.at(s);
    if (g.frames.ready === 6) { g.camel.visible = true; g.t += dt * clamp(v * 0.62, 0, 16); const f = air ? 2 : Math.floor(g.t) % 6; if (g.camel.material.map !== g.frames[f]) { g.camel.material.map = g.frames[f]; g.camel.material.needsUpdate = true; } }
    const bob = air || calm() ? 0 : Math.abs(Math.sin(g.t * Math.PI / 3)) * 0.12 * Math.min(1, v / 12);
    g.camel.position.set(p.x, p.y + bob, p.z); g.camel.material.rotation = calm() ? 0 : -lean * 0.1 - a.bank * 0.5;
    g.man.position.set(p.x - Math.sin(g.camel.material.rotation) * 1.6, p.y + bob * 1.3 + 1.55, p.z + 0.02); g.man.material.rotation = g.camel.material.rotation * 1.3;
    const m = cheer > 0 ? g.rider[1] : g.rider[0]; if (g.man.material.map !== m) { g.man.material.map = m; g.man.material.needsUpdate = true; }
    const q = ctx.pt(s, off, 0.04); g.sh.position.copy(q); g.sh.rotation.y = -a.h; g.sh.scale.setScalar(Math.max(0.5, 1 - y * 0.12)); g.sh.scale.z *= 1.6;
  }

  L.build = (ctx) => {
    const { scene, C, tex, Q, renderer } = ctx, ROAD = 6.2, DZ = 2;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
    scene.fog.near = 60; scene.fog.far = 520;
    const lv = Q && Q.q >= 0 ? Q.q : 2, k3 = [0.34, 0.67, 1][lv] || 1;
    /* 1. the dunes */
    const OFFS = [-300, -140, -70, -34, -16, -(ROAD + 3), ROAD + 3, 16, 34, 70, 140, 300];
    const stretch = (i0, i1, url) => { const pos = [], uv = [], col = [], idx = []; let rows = 0;
      for (let i = i0; i <= i1; i += 2) { const s = i * DZ; rows++; OFFS.forEach((off) => { const a = C.at(s), y = ground(C, s, off, ROAD); pos.push(a.x + Math.cos(a.h) * off, y, -s + Math.sin(a.h) * off); uv.push(off / 16, s / 16);
          const far = clamp((Math.abs(off) - 10) / 260, 0, 1), k = 1 - far * 0.25; col.push(k, k * 0.97, k * 0.92); }); }
      const W = OFFS.length; for (let r = 0; r < rows - 1; r++) for (let j = 0; j < W - 1; j++) { const a = r * W + j, b = a + W; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
      scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex(url), vertexColors: true, roughness: 1, side: THREE.DoubleSide }))); };
    const strip = (i0, i1, a0, a1, lift, mat, uvx, uvz) => { const pos = [], uv = [], idx = []; let rows = 0;
      for (let i = i0; i <= i1; i++) { const h = C.H[i], b = C.B[i], cx = C.X[i], cy = C.Y[i], z = -i * DZ; rows++; [a0, a1].forEach((off, j) => { pos.push(cx + Math.cos(h) * off, cy + off * b + lift, z + Math.sin(h) * off); uv.push(j * uvx, (i * DZ) / uvz); }); }
      for (let r = 0; r < rows - 1; r++) { const a = r * 2; idx.push(a, a + 2, a + 1, a + 2, a + 3, a + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); scene.add(new THREE.Mesh(g, mat)); };
    const road = new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-trail.webp'), roughness: 0.95, side: THREE.DoubleSide, color: 0xffe2b8 });
    const shoulder = new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-sand.webp'), roughness: 1, side: THREE.DoubleSide });
    let i0 = 0; for (let i = 1; i < C.n; i++) if (i === C.n - 1 || C.T[i] !== C.T[i0] || i - i0 > 120) { const e = Math.min(C.n - 1, i + 1);
      stretch(i0, e, '/pics/game-tex-sand.webp'); strip(i0, e, -ROAD, ROAD, 0.02, road, 3, 6); [-1, 1].forEach((sd) => strip(i0, e, sd * ROAD, sd * (ROAD + 3), 0.01, shoulder, 1, 6)); i0 = i; }
    /* 2. the canyon walls: two banded rock walls that rise and close in through the 'canyon' stretch */
    const wallM = new THREE.MeshStandardMaterial({ map: tex('/pics/game-tex-canyon.webp'), roughness: 0.9, side: THREE.DoubleSide });
    for (let i = 1; i < C.n; i++) if (C.T[i] === 'canyon' && C.T[i - 1] !== 'canyon') { let e = i; while (e < C.n - 1 && C.T[e] === 'canyon') e++;
      [-1, 1].forEach((sd) => { const pos = [], uv = [], idx = []; let rows = 0; const H0 = [0, 0.35, 0.7, 1];
        for (let k = Math.max(0, i - 12); k <= Math.min(C.n - 1, e + 12); k++) { const s = k * DZ, a = C.at(s), ramp = clamp(Math.min(k - (i - 12), e + 12 - k) / 14, 0, 1), jag = Math.sin(k * 0.37 + sd) * 1.6 + Math.sin(k * 0.11) * 2.4;
          H0.forEach((t, j) => { const off = sd * (ROAD + 4.5 + jag * 0.4 + t * (5 - 3 * t) + (1 - ramp) * 20), y = a.y - 1 + t * (26 + jag * 2) * ramp; pos.push(a.x + Math.cos(a.h) * off, y, -s + Math.sin(a.h) * off); uv.push(s / 18, t * 3); }); rows++; }
        for (let r = 0; r < rows - 1; r++) for (let j = 0; j < 3; j++) { const a = r * 4 + j, b = a + 4; idx.push(a, b, a + 1, b, b + 1, a + 1); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); scene.add(new THREE.Mesh(g, wallM)); });
      i = e; }
    /* 3. props: billboards from the prop sheets, by stretch */
    const mats = {}; Object.keys(PROPS).forEach((k) => { mats[k] = []; PROPS[k].forEach((u) => cells(tex, u, 3).forEach((t) => mats[k].push(new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.1 })))); });
    const add = (kind, j, s, off, sc = 1) => { const a = C.at(clamp(s, 0, C.len - 1)), m = new THREE.Sprite(mats[kind][j]), [w, h] = PSIZE[kind][j], y = ground(C, s, off, ROAD);
      m.center.set(0.5, 0.03); m.scale.set(w * sc, h * sc, 1); m.position.set(a.x + Math.cos(a.h) * off, y - 0.1, -s + Math.sin(a.h) * off); m.userData.s = s; m.userData.k = L.props.length; scene.add(m); L.props.push(m); L.stats.props = L.props.length; return m; };
    for (let s = 14, k = 0; s < C.len + 60; s += 11 / k3, k++) { const th = C.at(Math.min(s, C.len - 1)).theme, sd = rnd(k) < 0.5 ? -1 : 1, off = sd * (ROAD + 4 + rnd(k + 7) * (th === 'canyon' ? 3 : 46)), r = rnd(k + 11);
      if (th === 'canyon') add('canyon', r < 0.25 ? 0 : r < 0.5 ? 1 : r < 0.7 ? 3 : r < 0.85 ? 5 : 2, s, off, 0.9 + rnd(k + 3) * 0.6);
      else if (th === 'storm') { if (r < 0.5) add('canyon', r < 0.25 ? 3 : 2, s, off); else add('oasis', 3, s, off, 0.8 + rnd(k) * 0.8); }
      else add('oasis', r < 0.35 ? 0 : r < 0.55 ? 1 : r < 0.68 ? 3 : r < 0.84 ? 4 : 5, s, off, 0.85 + rnd(k + 5) * 0.5); }
    /* the start camp and the finish camp: tents, jars, a fire */
    [[6, -1], [10, 1], [C.len + 22, -1], [C.len + 30, 1], [C.len + 40, -1]].forEach(([s, sd], k) => { add('oasis', 2, s, sd * (ROAD + 6 + k), 1.2); add('camp', k % 6, s - 3, sd * (ROAD + 2.4)); add('camp', (k + 3) % 6, s + 2, sd * (ROAD + 3.2)); });
    /* rocks he must jump or steer round: red boulders */
    ctx.ROCKS.forEach((r) => { const a = C.at(r.s), m = new THREE.Sprite(mats.canyon[1]); m.center.set(0.5, 0.05); m.scale.set(2.1, 1.75, 1); m.position.set(a.x + Math.cos(a.h) * r.off, a.y + r.off * a.bank, -r.s + Math.sin(a.h) * r.off); scene.add(m); });
    /* 4. far painted distance: a ring of big pictures, three bands; each band slides past at its own speed (it is placed far) */
    const farM = FAR.map((u) => { const t = tex(u); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false, depthWrite: false, side: THREE.DoubleSide }); });
    const farG = new THREE.PlaneGeometry(1, 0.5).translate(0, 0.25, 0);
    for (let s = -100, k = 0; s < C.len + 500; s += 150, k++) [-1, 1].forEach((sd) => { const a = C.at(clamp(s, 0, C.len - 1)), th = C.at(clamp(s + 200, 0, C.len - 1)).theme, band = th === 'canyon' ? 4 : th === 'storm' ? 2 : (k % 3 === 2 ? 2 : 0);
      const off = sd * (360 + rnd(k * 3 + sd) * 120), m = new THREE.Mesh(farG, farM[band + ((k + (sd > 0)) % 2)]), w = 420 + rnd(k) * 160; m.scale.set(w, w, 1);
      m.position.set(a.x + Math.cos(a.h) * off, a.y - 18, -s + Math.sin(a.h) * off); m.lookAt(a.x, a.y - 18, -s); m.renderOrder = -1; scene.add(m); });
    /* 5. the finish: the Great Gate across the track (two halves) */
    { const a = C.at(C.len - 4), gt = ['/pics/dash-great-gate-1-1.webp', '/pics/dash-great-gate-1-2.webp'];
      gt.forEach((u, j) => { const t = tex(u); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; const m = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide }));
        const off = j ? 6 : -6; m.position.set(a.x + Math.cos(a.h) * off, a.y + 6 - 0.4, -(C.len - 4) + Math.sin(a.h) * off - 0.5); m.rotation.y = -a.h; scene.add(m); }); }
    /* 6. the storm wall: two halves side by side, standing across the course behind him */
    storm = new THREE.Group(); ['/pics/dash-sandstorm-1.webp', '/pics/dash-sandstorm-2.webp'].forEach((u, j) => { const t = tex(u); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(90, 70).translate(j ? 45 : -45, 30, 0), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, opacity: 0.95 })); storm.add(m); });
    storm.visible = false; scene.add(storm);
    /* 7. the racers */
    me = racer(scene, tex, o.me || 'ari', o.blanket || 0);
    riv = ctx.rivals.map((r, k) => racer(scene, tex, r.rider || ['mendel', 'tzvi', 'yehuda'][k % 3], r.blanket == null ? 90 + k * 80 : r.blanket));
    /* 8. life: gazelles that bound across the dunes ahead (dash-gazelle-run, 6 frames), a hawk that leads him through the canyon (dash-hawk-fly) */
    const six = (base) => [1, 2, 3].reduce((a, n) => a.concat(cells(tex, base + n + '.webp', 2)), []);
    L.gz = { f: six('/pics/dash-gazelle-run-'), list: [], at: [320, 820], t: 0 };
    for (let k = 0; k < 4; k++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: L.gz.f[0], transparent: true, alphaTest: 0.1 })); m.center.set(0.5, 0.1); m.scale.set(4.4, 4.4, 1); m.visible = false; scene.add(m); L.gz.list.push({ m, off: 0, s: 0, ph: k * 1.7 }); }
    L.hk = { f: six('/pics/dash-hawk-fly-'), t: 0, m: new THREE.Sprite(new THREE.SpriteMaterial({ map: null, transparent: true, alphaTest: 0.1, fog: false })) };
    L.hk.m.scale.set(3.8, 3.8, 1); L.hk.m.visible = false; scene.add(L.hk.m);
    L.ctx = ctx;
  };
  L.frame = (ctx, dt) => {
    const P = ctx.P; frameT += dt; L.cheer = Math.max(0, L.cheer - dt);
    /* cost: roadside props only from just behind him to 230 m ahead (the fog hides the rest); at the lowest quality every third one */
    L.cullT = (L.cullT || 0) - dt; if (L.cullT <= 0) { L.cullT = 0.25; const q = ctx.Q && ctx.Q.q >= 0 ? ctx.Q.q : 2, step = q === 0 ? 3 : q === 1 ? 2 : 1; let on = 0;
      L.props.forEach((m) => { const d = m.userData.s - P.s, v = d > -15 && d < 230 && m.userData.k % step === 0; m.visible = v; if (v) on++; }); L.stats.shown = on; }
    placeRacer(me, ctx, P.s, P.off, P.y, P.v, P.lean, P.air, L.cheer, dt);
    ctx.rivals.forEach((r, k) => { const g = riv[k]; if (!g) return; const far = Math.abs(r.s - P.s) > 260; g.camel.visible = g.man.visible = g.sh.visible = !far && g.frames.ready === 6; if (!far) placeRacer(g, ctx, r.s, r.off, 0, r.v, 0, false, r.cheer || 0, dt); });
    /* dust: from his camel's feet when he gallops, more in a turn; from rivals near him */
    L.dustT = (L.dustT || 0) - dt;
    if (L.dustT <= 0 && ctx.F.dust && !calm()) { L.dustT = 0.09; if (!P.air && P.v > 6) ctx.F.dust(ctx.pt(P.s - 0.6, P.off, 0.05), Math.abs(P.lean) > 0.4 ? 4 : 2, 0xd8b884);
      ctx.rivals.forEach((r) => { if (Math.abs(r.s - P.s) < 50) ctx.F.dust(ctx.pt(r.s - 0.6, r.off, 0.05), 1, 0xd8b884); }); }
    /* the gazelles: when he reaches each mark in the dunes, a little herd bounds across the track far ahead, left to right */
    const gz = L.gz; if (gz) { if (gz.at.length && P.s > gz.at[0] && ctx.C.at(P.s).theme === 'dunes') { const s0 = P.s + 70; gz.at.shift(); gz.run = true; gz.list.forEach((g, k) => { g.s = s0 + k * 4; g.off = -34 - k * 6; }); }
      if (gz.run) { gz.t += dt; let any = false; gz.list.forEach((g, k) => { g.off += dt * 18; const v = g.off > -60 && g.off < 60; g.m.visible = v; if (!v) return; any = true; const q = ctx.pt(g.s, g.off, 0), bounce = Math.abs(Math.sin(gz.t * 5 + g.ph)) * 0.6;
          g.m.position.set(q.x, ground(ctx.C, g.s, g.off, 6.2) + bounce, q.z); const f = gz.f[Math.floor(gz.t * 11 + k) % 6]; if (g.m.material.map !== f) { g.m.material.map = f; g.m.material.needsUpdate = true; } }); if (!any && gz.list[0].off > 0) gz.run = false; } }
    /* the hawk: in the canyon it flies just ahead of him, high, wings beating */
    const hk = L.hk; if (hk) { const inC = ctx.C.at(P.s).theme === 'canyon'; hk.m.visible = inC; if (inC) { hk.t += dt; const q = ctx.pt(P.s + 22 + Math.sin(hk.t * 0.4) * 3, 8.5 + Math.sin(hk.t * 0.6) * 1.5, 5 + Math.sin(hk.t * 0.9) * 0.6);   /* off to the right, over the wall's foot: never in front of the answers */
        hk.m.position.copy(q); const f = hk.f[Math.floor(hk.t * 9) % 6]; if (hk.m.material.map !== f) { hk.m.material.map = f; hk.m.material.needsUpdate = true; } } }
    /* the storm: a towering wall beside the track, ahead on his left, that rolls in toward the track; the game says how far off it is
       (o.storm(): 10 = at the track's edge, 95 = far off; null: no storm) */
    const gap = o.storm ? o.storm() : null;
    if (storm) { storm.visible = gap != null; if (gap != null) { const s = Math.min(ctx.C.len - 1, P.s + 80), a = ctx.C.at(s), off = -(6.2 + 2 + gap * 1.6);
        storm.position.set(a.x + Math.cos(a.h) * off, a.y - 3, -s + Math.sin(a.h) * off); storm.rotation.y = Math.PI / 2 - a.h; } }
  };
  L.racerScreen = (ctx) => { if (!me) return null; const v = me.man.position.clone().project(ctx.camera); return { x: (v.x + 1) / 2, y: (1 - v.y) / 2 }; };
  return L;
}
