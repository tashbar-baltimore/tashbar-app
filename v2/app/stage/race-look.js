/* v2/app/stage/race-look.js: THE LOOK of a race built on race-loop.js (seat GFX-KIT, COORD 2026-12-22, Meir: "the visuals need a huge upgrade").
   It only draws; the play (steering, speed, gates, rivals, rocks, scoring) stays in race-loop.js. Pass it as race({ look: look(o) }).
   What it builds, once, from library art (art/models, art/pics) and plain shaped ground (no person or thing drawn in code, RULES 17):
     - a VALLEY: the ground rises in soft hills away from the track and darkens with distance (depth), one mesh per stretch
     - the TRACK: banked road (race-loop's o.bank), striped kerbs and gravel shoulders on both sides
     - LANTERNS along the track (game-lantern-2), TREES or ROCKS by stretch, far MOUNTAINS (game-peak-snow-2, game-peak-2) and CLOUDS
     - the DESTINATION: a village (game-house-2) and the shul (game-shul-2) past the finish, seen from the start as a small far shape
       that grows as he comes down the mountain; the finish gateway (game-gate-2) across the track
     - BOOST TRAILS behind his kart (gold after a right answer) and a burst of dust when he lands
   Cost: instanced props (one draw per model part), no shadows from lights, no post passes; quality 0 shows fewer props (gfx-kit). */
import GFX from './gfx-kit.js';
const THREE = GFX.THREE, { clamp, calm } = GFX;

export function look(o = {}) {
  const L = { ownRacers: !!o.craft, someRacers: !!(o.craft && o.craft.only), ownSky: !!o.skies, stats: {} };
  let crafts = null;
  /* A HOVER CRAFT (until Dot's pictures, order RACE-ART-2): a rounded hull, a low windshield, two glowing lift pads, small fins
     (shapes and paint only), driven by the library 3D boy (game-boy.glb), seated, hands forward. No wheels, no weapons. */
  function craft(boy, col) {
    const g = new THREE.Group(), hull = new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.25 }), white = new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.4 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14), hull); body.scale.set(0.78, 0.3, 1.45); body.position.y = 0.32; g.add(body);
    const deck = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), white); deck.scale.set(0.62, 0.12, 1.15); deck.position.y = 0.5; g.add(deck);
    const shield = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 8, 0, Math.PI, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x9fe3ff, transparent: true, opacity: 0.45, roughness: 0.1 }));
    shield.scale.set(0.5, 0.32, 0.35); shield.rotation.y = Math.PI; shield.position.set(0, 0.55, -0.62); g.add(shield);
    const fin = new THREE.BoxGeometry(0.06, 0.34, 0.42); [-0.42, 0.42].forEach((x) => { const f = new THREE.Mesh(fin, hull); f.position.set(x, 0.62, 1.05); f.rotation.z = x > 0 ? -0.25 : 0.25; g.add(f); });
    const padM = new THREE.MeshBasicMaterial({ color: 0x5fd4ff }), pad = new THREE.CylinderGeometry(0.3, 0.36, 0.08, 20);
    [-0.42, 0.42].forEach((x) => { [-0.65, 0.75].forEach((z) => { const m = new THREE.Mesh(pad, padM); m.position.set(x, 0.07, z); g.add(m); }); });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glowTex(), color: 0x6fdcff, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.y = -0.02; g.add(glow); g.userData.glow = glow;
    if (boy) { const b = boy.clone(true), bb = new THREE.Box3().setFromObject(boy), h = bb.max.y - bb.min.y || 1, k = 1.25 / h; b.scale.setScalar(k); b.position.set(0, 0.5 - 0.6 * k, 0.12);   /* his hips (0.6 up the model) on the seat */
      b.rotation.y = Math.PI; b.traverse((n) => { if (/^leg/i.test(n.name)) n.rotation.x = -Math.PI / 2; if (/^arm/i.test(n.name)) n.rotation.x = -1.15; }); g.add(b); g.userData.boy = b; }
    return g; }
  function glowTex() { if (glowTex.t) return glowTex.t; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 1, 32, 32, 31);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.5, 'rgba(255,255,255,0.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); glowTex.t = new THREE.CanvasTexture(c); return glowTex.t; }
  let skies = null, skyNow = null; const SKY_H = 600;
  let trail = null, trailPts = [], lastAir = false, sparkT = 0, cloudsMesh = null;

  /* the plain ground's height: the track surface (banked) near the middle, then hills rising away from it */
  function ground(C, s, off, ROAD) {
    const a = C.at(s), R2 = ROAD + 3, c = clamp(off, -R2, R2), base = a.y + c * a.bank;
    const d = Math.abs(off) - R2; if (d <= 0) return base - 0.04;
    const n = Math.sin(s * 0.021 + off * 0.043) * Math.sin(off * 0.031 - s * 0.012) + 0.5 * Math.sin(s * 0.007 + off * 0.011);
    return base - 0.15 + Math.pow(d, 1.15) * 0.05 + n * Math.min(1, d / 40) * 3.5;
  }

  L.build = (ctx) => {
    const { scene, C, tex, load, Q, renderer, TH, o: ro } = ctx, ROAD = 6.2, DZ = 2;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
    scene.fog.near = 70; scene.fog.far = 560;
    /* 1. the valley: columns across the track (dense near it), a row every 2 samples */
    const OFFS = [-260, -110, -50, -22, -11, -(ROAD + 3), ROAD + 3, 11, 22, 50, 110, 260];
    const stretch = (i0, i1, url) => {
      const pos = [], uv = [], col = [], idx = []; let rows = 0;
      for (let i = i0; i <= i1; i += 2) { const s = i * DZ; rows++;
        OFFS.forEach((off) => { const a = C.at(s), y = ground(C, s, off, ROAD); pos.push(a.x + Math.cos(a.h) * off, y, -s + Math.sin(a.h) * off); uv.push(off / 14, s / 14);
          const far = clamp((Math.abs(off) - 10) / 220, 0, 1), k = 1 - far * 0.32; col.push(k * 0.98, k, k * (1 + far * 0.08)); }); }
      const W = OFFS.length; for (let r = 0; r < rows - 1; r++) for (let j = 0; j < W - 1; j++) { const a = r * W + j, b = a + W; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
      scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex(url), vertexColors: true, roughness: 0.96, side: THREE.DoubleSide }))); };
    /* 2. the track: road, kerbs, shoulders (strips across the course, banked with it) */
    const strip = (i0, i1, a0, a1, lift, mat, uvx, uvz) => {
      const pos = [], uv = [], idx = []; let rows = 0;
      for (let i = i0; i <= i1; i++) { const h = C.H[i], b = C.B[i], cx = C.X[i], cy = C.Y[i], z = -i * DZ; rows++;
        [a0, a1].forEach((off, j) => { pos.push(cx + Math.cos(h) * off, cy + off * b + lift, z + Math.sin(h) * off); uv.push(j * uvx, (i * DZ) / uvz); }); }
      for (let r = 0; r < rows - 1; r++) { const a = r * 2; idx.push(a, a + 2, a + 1, a + 2, a + 3, a + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      scene.add(new THREE.Mesh(g, mat)); };
    const mirror = (t) => { t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; return t; };
    const kerbT = o.kerb ? (() => { const t = tex(o.kerb); t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; return t; })() : (() => { const c = document.createElement('canvas'); c.width = 16; c.height = 64; const x = c.getContext('2d');   /* two colours of paint, no picture */
      x.fillStyle = '#d23a2e'; x.fillRect(0, 0, 16, 32); x.fillStyle = '#f4f1ea'; x.fillRect(0, 32, 16, 32); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
    const kerbM = new THREE.MeshStandardMaterial({ map: kerbT, roughness: 0.7, side: THREE.DoubleSide }); const KERB_LEN = o.kerb ? 8 : 2.2;   /* one picture (8 blocks) every 8 m */
    let i0 = 0;
    for (let i = 1; i < C.n; i++) if (i === C.n - 1 || C.T[i] !== C.T[i0]) { const t = TH[C.T[i0]], e = Math.min(C.n - 1, i + 1);
      stretch(i0, e, t.ground);
      const roadM = new THREE.MeshStandardMaterial({ map: o.track ? mirror(tex(o.track)) : tex(t.road), roughness: 0.9, side: THREE.DoubleSide });
      strip(i0, e, -ROAD, ROAD, 0.03, roadM, o.track ? 1.6 : 3, o.track ? 9 : 7);
      const shM = new THREE.MeshStandardMaterial({ map: tex(t.shoulder || '/pics/game-tex-gravel.webp'), roughness: 0.95, side: THREE.DoubleSide });
      [-1, 1].forEach((sd) => { strip(i0, e, sd * ROAD, sd * (ROAD + 0.9), 0.07, kerbM, 1, KERB_LEN); strip(i0, e, sd * (ROAD + 0.9), sd * (ROAD + 3), 0.0, shM, 1, 6); });
      i0 = i; }
    /* 2b. behind the start line: the same ground and road run 120 m back, so the camera never sees past the edge of the world */
    { const a = C.at(0), t = TH[C.T[0]], ch = Math.cos(a.h), sh = Math.sin(a.h), BACK = 120;
      const grid = (offs, yOf, mat, uvx, uvz) => { const pos = [], uv = [], idx = [], W = offs.length; let rows = 0;
        for (let b = BACK; b >= 0; b -= 4) { rows++; offs.forEach((off) => { pos.push(a.x + ch * off, yOf(off), b + sh * off); uv.push(uvx(off), -b / uvz); }); }
        for (let r = 0; r < rows - 1; r++) for (let j = 0; j < W - 1; j++) { const p0 = r * W + j, p1 = p0 + W; idx.push(p0, p1, p0 + 1, p1, p1 + 1, p0 + 1); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
        scene.add(new THREE.Mesh(g, mat)); };
      const flat = (lift) => (off) => a.y + off * a.bank + lift;
      grid(OFFS, (off) => ground(C, 0, off, ROAD), new THREE.MeshStandardMaterial({ map: tex(t.ground), roughness: 0.96, side: THREE.DoubleSide }), (off) => off / 14, 14);
      grid([-ROAD, ROAD], flat(0.03), new THREE.MeshStandardMaterial({ map: o.track ? mirror(tex(o.track)) : tex(t.road), roughness: 0.9, side: THREE.DoubleSide }), (off) => (off > 0 ? 1 : 0) * (o.track ? 1.6 : 3), o.track ? 9 : 7);
      [-1, 1].forEach((sd) => { grid([sd * ROAD, sd * (ROAD + 0.9)], flat(0.07), kerbM, (off) => (Math.abs(off) > ROAD + 0.1 ? 1 : 0), KERB_LEN);
        grid([sd * (ROAD + 0.9), sd * (ROAD + 3)], flat(0), new THREE.MeshStandardMaterial({ map: tex(t.shoulder || '/pics/game-tex-gravel.webp'), roughness: 0.95, side: THREE.DoubleSide }), (off) => (Math.abs(off) > ROAD + 1 ? 1 : 0), 6); }); }
    /* 3. the props, from the library */
    const n = (k) => Math.round(k);
    Promise.all(['/models/game-lantern-2.glb', '/models/game-pine-snow-2.glb', '/models/game-pine-2.glb', '/models/game-rock-2.glb', '/models/game-peak-snow-2.glb', '/models/game-peak-2.glb',
      '/models/game-cloud.glb', '/models/game-house-2.glb', '/models/game-shul-2.glb', '/models/game-gate-2.glb'].map(load)).then(([lan, pineS, pine, rock, peakS, peak, cloud, house, shul, gate]) => {
      const place = (model, list, cap) => { if (!model || !list.length) return null; const P = GFX.propsFromModel(scene, model, Math.min(cap, list.length), Q); list.slice(0, cap).forEach((q, i) => P.place(i, q[0], q[1], q[2], q[3] || 0, q[4] || 1)); return P; };
      const at = (s, off, up = 0) => { const a = C.at(s); return [a.x + Math.cos(a.h) * off, ground(C, s, off, ROAD) + up, -s + Math.sin(a.h) * off]; };
      const rnd = (k) => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };
      /* lanterns on both shoulders, every 32 units */
      const lanterns = []; for (let s = 20; s < C.len; s += 44) [-1, 1].forEach((sd) => { const p = at(s, sd * (ROAD + 2.1)); lanterns.push([p[0], p[1], p[2], -C.at(s).h, 1.1]); });
      place(lan, lanterns, 200);
      /* trees by stretch: snowy pines high up, green pines low down; rocks in the canyon */
      const tS = [], tG = [], rk = [];
      for (let s = 10, k = 0; s < C.len + 200; s += 9, k++) { const th = C.at(Math.min(s, C.len - 1)).theme, sd = rnd(k) < 0.5 ? -1 : 1, off = sd * (ROAD + 6 + rnd(k + 7) * 70), p = at(Math.min(s, C.len - 1), off);
        const q = [p[0], p[1] - 0.3, p[2], rnd(k + 3) * 6, 1.1 + rnd(k + 5) * 1.6];
        if (th === 'canyon') rk.push([q[0], q[1], q[2], q[3], 1.5 + rnd(k + 9) * 3.5]); else if (th === 'meadow') tG.push(q); else tS.push(q); }
      const lv = Q && Q.q >= 0 ? Q.q : 2, k3 = [0.34, 0.67, 1][lv] || 1;
      place(pineS, tS, n(160 * k3)); place(pine, tG, n(130 * k3)); place(rock, rk, n(60 * k3));
      /* rocks on the track: the ones race-loop plays (ctx.ROCKS) */
      if (o.pylons) { const n = ctx.ROCKS.length, post = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.42, 2.4, 10).translate(0, 1.2, 0), new THREE.MeshStandardMaterial({ color: 0x2b3140, roughness: 0.5, metalness: 0.4 }), n);
        const band = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.36, 0.36, 0.34, 10), new THREE.MeshBasicMaterial({ color: 0xff6a1f }), n * 2);
        const top = new THREE.InstancedMesh(new THREE.SphereGeometry(0.3, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffd23f }), n), m4 = new THREE.Matrix4();
        ctx.ROCKS.forEach((r, i) => { const q = ctx.pt(r.s, r.off, 0); m4.makeTranslation(q.x, q.y, q.z); post.setMatrixAt(i, m4); m4.makeTranslation(q.x, q.y + 0.75, q.z); band.setMatrixAt(i * 2, m4);
          m4.makeTranslation(q.x, q.y + 1.7, q.z); band.setMatrixAt(i * 2 + 1, m4); m4.makeTranslation(q.x, q.y + 2.55, q.z); top.setMatrixAt(i, m4); });
        [post, band, top].forEach((m) => { m.instanceMatrix.needsUpdate = true; scene.add(m); }); L.pylonTop = top; }
      else place(rock, ctx.ROCKS.map((r) => { const a = C.at(r.s); return [a.x + Math.cos(a.h) * r.off, a.y + r.off * a.bank, -r.s + Math.sin(a.h) * r.off, r.s, 1.5]; }), 80);
      /* far mountains, both sides, a little nearer in the high stretches */
      const mS = [], mG = []; for (let s = -200, k = 0; s < C.len + 600; s += 110, k++) [-1, 1].forEach((sd) => { const off = sd * (420 + rnd(k * 2 + (sd > 0)) * 300), a = C.at(clamp(s, 0, C.len - 1));
        const p = [a.x + Math.cos(a.h) * off, a.y - 30 - rnd(k) * 15, -s + Math.sin(a.h) * off, rnd(k + 1) * 6, 22 + rnd(k + 2) * 30]; (s < C.len * 0.55 ? mS : mG).push(p); });
      /* far mountains: the painted sky panorama does this (Dot's game-race-pano-* when they come); models only when asked */
      if (o.peakModels) { place(peakS, mS, 40); place(peak, mG, 40); }
      /* clouds, high */
      const cl = []; for (let k = 0; k < 26; k++) { const s = rnd(k + 40) * (C.len + 400), a = C.at(clamp(s, 0, C.len - 1)), off = (rnd(k + 60) - 0.5) * 500; cl.push([a.x + off, a.y + 55 + rnd(k + 80) * 45, -s, rnd(k) * 6, 4 + rnd(k + 90) * 5]); }
      if (!o.skies) cloudsMesh = place(cloud, cl, 26);   /* Dot's skies have their own painted clouds */
      /* the destination: the village and the shul past the finish (the shul ignores the haze, so it shows from far away) */
      const end = C.len, ea = C.at(end - 1), hs = []; for (let k = 0; k < 14; k++) { const s = end - 380 + k * 30, sd = k % 2 ? 1 : -1, p = at(Math.min(s, end - 1), sd * (16 + rnd(k + 200) * 26)); hs.push([p[0], p[1] - 0.2, p[2], -C.at(Math.min(s, end - 1)).h + (sd > 0 ? -Math.PI / 2 : Math.PI / 2), 1.4]); }
      place(house, hs, 14);
      if (shul) { const m = shul.clone(); m.scale.setScalar(o.shulScale || 4.2); m.position.set(ea.x, ea.y - 0.3, -(end + 70)); m.rotation.y = -ea.h; m.traverse((x) => { if (x.isMesh) { x.material = x.material.clone(); x.material.fog = false; } }); scene.add(m); L.shul = m; }
      if (o.finishPic) { const W = 2 * ROAD + 3.4, H = W * 600 / 1100, ft = tex(o.finishPic); ft.wrapS = ft.wrapT = THREE.ClampToEdgeWrapping;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H).translate(0, H / 2, 0), new THREE.MeshBasicMaterial({ map: ft, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }));
        m.position.set(ea.x, ea.y, -(end - 4)); m.rotation.y = -ea.h; scene.add(m); L.finish = m; }
      else if (gate) { const m = gate.clone(), b = new THREE.Box3().setFromObject(gate), w = b.max.x - b.min.x || 1; m.scale.setScalar((2 * ROAD + 2.4) / w); m.position.set(ea.x, ea.y, -(end - 4)); m.rotation.y = -ea.h; scene.add(m); }
      L.stats.props = { lanterns: lanterns.length, snowPines: Math.min(n(160 * k3), tS.length), pines: Math.min(n(130 * k3), tG.length), rocks: Math.min(n(60 * k3), rk.length), peaks: o.peakModels ? 80 : 0, clouds: cl.length, houses: hs.length };
    });
    /* the crafts: his, then one per rival */
    if (o.craft) load('/models/game-boy.glb').then((boy) => { const cols = o.craft.cols || [0xd8342c, 0x2f9e44, 0xf2b705, 0x2f6fde];
      const want = (k) => !o.craft.only || o.craft.only.indexOf(k) >= 0;
      crafts = [want('me') ? craft(boy, cols[0]) : null].concat(ctx.rivals.map((r, i) => want(i) ? craft(boy, cols[1 + i] || 0x888888) : null)); crafts.forEach((c) => c && scene.add(c)); });
    /* 4. the sky: Dot's panorama for each stretch (o.skies: theme -> url) */
    if (o.skies) { skies = {}; const geo = new THREE.CylinderGeometry(600, 600, SKY_H, 48, 1, true);
      Object.keys(o.skies).forEach((th, i) => { const t = tex(o.skies[th]); t.wrapS = THREE.MirroredRepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(4, 1);
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, transparent: true, opacity: 0, depthWrite: false }));
        m.renderOrder = -10 + i; m.visible = false; scene.add(m); skies[th] = m; }); }
    /* 5. the boost trail: a ribbon from the back of his kart (gold after a right answer, faint dust otherwise) */
    const N = 34, tp = new Float32Array(N * 2 * 3), ta = new Float32Array(N * 2), ti = [];
    for (let i = 0; i < N - 1; i++) { const a = i * 2; ti.push(a, a + 2, a + 1, a + 2, a + 3, a + 1); }
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(tp, 3)); tg.setAttribute('alpha', new THREE.BufferAttribute(ta, 1)); tg.setIndex(ti);
    const tm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { col: { value: new THREE.Color(0xffc23a) }, k: { value: 0 } },
      vertexShader: 'attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 col; uniform float k; varying float vA; void main(){ gl_FragColor = vec4(col * vA * k, vA * k); }' });
    trail = new THREE.Mesh(tg, tm); trail.frustumCulled = false; scene.add(trail);
    L.trail = { tp, ta, tg, tm, N };
  };

  L.frame = (ctx, dt) => {
    const { P, C, F, renderer, camera } = ctx; if (!trail) return;
    if (crafts) { const H = o.craft.hover || 0.55, put = (c, s, off, y, lean, ph) => { const a = C.at(s), q = ctx.pt(s, off, y); c.position.copy(q); c.position.y += H + (calm() ? 0 : Math.sin(P.t * 3 + ph) * 0.07);
        c.rotation.set(0, -a.h, 0); c.rotateZ(-(lean * 0.3 + a.bank * 0.8)); c.rotateX(P.air && ph === 0 ? -0.12 : 0); c.userData.glow.position.y = -(H + y) + 0.05 - (c.position.y - q.y - H - y); };
      if (crafts[0]) put(crafts[0], P.s, P.off, P.y, calm() ? 0 : P.lean, 0); ctx.rivals.forEach((r, i) => { if (crafts[i + 1]) put(crafts[i + 1], r.s, r.off, 0, 0, i * 1.9 + 1); }); }
    if (skies) { const th = C.at(P.s).theme, want = skies[th] ? th : Object.keys(skies)[0]; skyNow = want;
      Object.keys(skies).forEach((k) => { const m = skies[k], to = k === want ? 1 : 0; m.material.opacity += (to - m.material.opacity) * Math.min(1, dt * 1.2);
        if (k === want && m.material.opacity > 0.97) m.material.opacity = 1; m.visible = m.material.opacity > 0.01;
        m.renderOrder = k === want ? -5 : -10;
        /* the picture's bottom edge sits just under eye level, so its far mountains (15-35% up the picture) stand above the hills */
        m.position.set(camera.position.x, camera.position.y - 30 + SKY_H / 2, camera.position.z); }); }
    /* the trail follows the kart's back wheels; it shows while he is fast or boosted */
    const a = C.at(P.s), w = 0.62, back = ctx.pt(P.s - 0.9, P.off, (o.craft ? (o.craft.hover || 0.55) + 0.3 : 0.12) + P.y), side = new THREE.Vector3(Math.cos(a.h), 0, Math.sin(a.h));
    trailPts.unshift([back.x, back.y, back.z]); if (trailPts.length > L.trail.N) trailPts.pop();
    const { tp, ta, tg, tm, N } = L.trail;
    for (let i = 0; i < N; i++) { const q = trailPts[Math.min(i, trailPts.length - 1)], f = 1 - i / N, ww = w * (0.4 + 0.6 * f);
      tp.set([q[0] - side.x * ww, q[1], q[2] - side.z * ww], i * 6); tp.set([q[0] + side.x * ww, q[1], q[2] + side.z * ww], i * 6 + 3); ta[i * 2] = ta[i * 2 + 1] = f * f; }
    tg.attributes.position.needsUpdate = tg.attributes.alpha.needsUpdate = true;
    const boost = clamp(P.boost, 0, 1), fast = clamp((P.v - 15) / 10, 0, 1);
    tm.uniforms.col.value.setHex(boost > 0.05 ? 0xffc23a : 0xffffff); tm.uniforms.k.value = calm() ? 0 : boost > 0.05 ? 0.35 + boost * 0.65 : fast * 0.18;
    /* boost sparks off the back wheels; a dust burst when he lands */
    sparkT -= dt; if (o.sparks !== false && boost > 0.2 && sparkT <= 0 && !calm()) {   /* o.sparks false: a hover craft has no wheels (proof 5) */ sparkT = 0.06; F.sparks({ x: back.x, y: back.y, z: back.z }, 4, 0xffd66a); }
    if (lastAir && !P.air && F.spray) { const g = ctx.pt(P.s, P.off, 0.05); F.spray(g, -1, 14); F.spray(g, 1, 14); ctx.cam.shake(0.18); }
    lastAir = P.air;
    if (cloudsMesh && cloudsMesh.parts) cloudsMesh.parts.forEach((p) => { p.mesh.position.x = Math.sin(P.t * 0.02) * 12; });
    L.stats.calls = renderer.info.render.calls; L.stats.tris = renderer.info.render.triangles;
  };
  return L;
}
export default { look };
