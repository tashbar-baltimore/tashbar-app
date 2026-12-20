/* The living palace (Royal Road Lane 2, audit 7; HoS 2026-12-18: "a living palace ... 100%").
   Calm life the whole time he is at the palace, never silly:
   - the two blue banners on the middle tower move in the wind,
   - white doves cross the sky now and then,
   - the two fountains spray,
   - soft cloud shadows slide over the lawn and the stone,
   - a slow band of sunlight runs over the gold as the camera moves,
   - Ari breathes and turns a little toward the door he is choosing (breath() and lean(), used by the walker).
   "Reduce motion": nothing moves. Lite Chromebooks and phones: only the banners and the doves.
   Cost: a few hundred vertices and one small particle cloud, well under 2 ms a frame.

   One hook from the road (after Lane 1's split):
     const life = createLife(THREE, {scene, gate, GS, GH, reduce, lite, fountains:[{x,y,z,h}]});
     life.gate(gateCv)         when the palace painting is drawn on its canvas
     life.step(dt, t, cam, B)  every frame, just before the picture is drawn
*/
export function createLife(THREE, o) {
  const {scene, gate, GS, GH, reduce, lite} = o;
  const TAU = Math.PI * 2;
  const all = new THREE.Group(); all.name = 'life'; scene.add(all);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const canvasTex = (w, h, draw) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), c);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };

  /* ---------- 1. the banners: the painted pennants (px of the 4096 palace painting) become cloth ---------- */
  /* measured on world-r3-gate (2026-12-18): navy pennant in a gold frame, hanging from a gold capital */
  const BANNERS = o.banners || [[1582, 2240, 60, 468], [2458, 2236, 60, 472]];   /* x0, y0, w, h */
  const banners = [];
  const clothV = `
    uniform float uT, uWind;
    varying vec2 vUv; varying float vShade;
    void main(){
      vUv = uv;
      float hang = 1.0 - uv.y;                           /* 0 at the rod, 1 at the point */
      float w = sin(uT*1.7 + hang*3.2) * 0.6 + sin(uT*2.9 + hang*5.0 + uv.x*2.0) * 0.4;
      vec3 p = position;
      p.z += w * uWind * hang * hang;                    /* the cloth billows out, the rod stays still */
      p.x += (sin(uT*1.1 + hang*2.0) * 0.7 + sin(uT*2.3 + hang*4.0) * 0.3) * uWind * 1.4 * pow(hang, 1.5);   /* sways sideways: seen from the front */
      vShade = 0.80 + 0.20 * cos(uT*1.7 + hang*3.2 + uv.x*2.5);     /* folds catch the light */
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`;
  const clothF = `
    uniform sampler2D map; varying vec2 vUv; varying float vShade;
    void main(){
      vec4 c = texture2D(map, vUv);
      if (c.a < 0.4) discard;
      gl_FragColor = vec4(c.rgb * vShade, c.a);
      #include <colorspace_fragment>
    }`;
  BANNERS.forEach(b => {
    const [x0, y0, w, h] = b;
    const tex = canvasTex(4, 4, x => { x.clearRect(0, 0, 4, 4); });
    const mat = new THREE.ShaderMaterial({
      uniforms: {map: {value: tex}, uT: {value: 0}, uWind: {value: reduce ? 0 : 0.07}},
      vertexShader: clothV, fragmentShader: clothF, transparent: true, side: THREE.DoubleSide
    });
    const W = w * GS, H = h * GS;
    const geo = new THREE.PlaneGeometry(W, H, 4, 14);
    geo.translate(0, -H / 2, 0);                          /* the rod is the top edge */
    const m = new THREE.Mesh(geo, mat);
    m.position.set((x0 + w / 2 - GH / 2) * GS, (GH - y0) * GS, 0.09);
    m.visible = false; gate.add(m);
    banners.push({b, m, mat, tex});
  });
  /* when the painting is drawn: lift each pennant off the stone into its own cloth, and paint the recess behind it */
  function onGate(cv) {
    if (!cv) return; const {x, c} = cv, k = c.width / GH;
    banners.forEach(B => {
      const [x0, y0, w, h] = B.b, sx = Math.round(x0 * k), sy = Math.round(y0 * k), sw = Math.round(w * k), sh = Math.round(h * k);
      const cut = document.createElement('canvas'); cut.width = sw; cut.height = sh; const cx = cut.getContext('2d');
      cx.drawImage(c, sx, sy, sw, sh, 0, 0, sw, sh);
      /* keep only the navy cloth and its gold edge; the marble around the point becomes clear */
      const d = cx.getImageData(0, 0, sw, sh), p = d.data;
      for (let i = 0; i < p.length; i += 4) {
        const r = p[i], g = p[i + 1], bl = p[i + 2];
        const navy = bl > r + 30 && r < 90, gold = r > 150 && g > 110 && bl < 110 && r - bl > 70;
        if (!navy && !gold) p[i + 3] = 0;
      }
      cx.putImageData(d, 0, 0);
      B.mat.uniforms.map.value.dispose();
      const t = new THREE.CanvasTexture(cut); t.colorSpace = THREE.SRGBColorSpace; B.mat.uniforms.map.value = t;
      /* behind it: the shadowed back of the recess, so the stone shows where the cloth swings away */
      const gr = x.createLinearGradient(sx, 0, sx + sw, 0);
      gr.addColorStop(0, '#9C8F78'); gr.addColorStop(.5, '#B8AC94'); gr.addColorStop(1, '#9C8F78');
      x.save(); x.globalCompositeOperation = 'source-over';
      const keep = x.getImageData(sx, sy, sw, sh);
      x.fillStyle = gr; x.fillRect(sx, sy, sw, sh);
      /* put the gold frame back: only cloth pixels were replaced */
      const now = x.getImageData(sx, sy, sw, sh);
      for (let i = 0; i < keep.data.length; i += 4) if (p[i + 3] === 0) { now.data[i] = keep.data[i]; now.data[i + 1] = keep.data[i + 1]; now.data[i + 2] = keep.data[i + 2]; now.data[i + 3] = keep.data[i + 3]; }
      x.putImageData(now, sx, sy); x.restore();
      cv.t.needsUpdate = true; B.m.visible = true;
    });
  }

  /* ---------- 2. doves (picture order 13, item 3: world-r-doves, 4 wing frames; drawn here until it loads) ---------- */
  const DOVE_F = 4;
  const doveTex = canvasTex(128 * DOVE_F, 128, x => {
    for (let f = 0; f < DOVE_F; f++) {
      const ox = f * 128 + 64, oy = 70;
      const tip = [[-6, -56], [-34, -16], [-4, 40], [-34, -16]][f];   /* the wing tip: up, level, down, level */
      x.save(); x.translate(ox, oy);
      const wing = (near) => {   /* a long dove wing from the shoulder to the tip, feathered at the back edge */
        const dx = near ? 0 : 6, dy = near ? 0 : -4, tx = tip[0] + dx, ty = tip[1] * (near ? 1 : .82) + dy;
        x.beginPath(); x.moveTo(8 + dx, -2 + dy);
        x.quadraticCurveTo(tx + 18, ty * .55 - 4, tx, ty);
        x.lineTo(tx - 6, ty + (ty < 0 ? 8 : -8));
        x.quadraticCurveTo(-8 + dx, ty * .4, -10 + dx, 2 + dy); x.closePath();
        x.fillStyle = near ? '#FFFFFF' : '#D9DEE8'; x.strokeStyle = near ? 'rgba(120,130,150,.55)' : 'rgba(120,130,150,.35)'; x.lineWidth = 2;
        x.fill(); x.stroke();
      };
      wing(false);
      x.beginPath(); x.ellipse(0, 0, 24, 9, -.1, 0, TAU); x.fillStyle = '#FFFFFF'; x.fill();
      x.strokeStyle = 'rgba(120,130,150,.5)'; x.lineWidth = 2; x.stroke();                       /* body */
      x.beginPath(); x.arc(23, -6, 7.5, 0, TAU); x.fillStyle = '#FFFFFF'; x.fill(); x.stroke();      /* head */
      x.beginPath(); x.moveTo(30, -7); x.lineTo(38, -4); x.lineTo(30, -2); x.fillStyle = '#D8A27A'; x.fill();   /* beak */
      x.beginPath(); x.arc(25, -8, 1.8, 0, TAU); x.fillStyle = '#23232B'; x.fill();               /* eye */
      x.beginPath(); x.moveTo(-20, -3); x.lineTo(-42, -10); x.lineTo(-44, 4); x.lineTo(-20, 4); x.closePath();
      x.fillStyle = '#EEF1F6'; x.fill(); x.stroke();                                              /* tail */
      wing(true);
      x.restore();
    }
  });
  doveTex.repeat.set(1 / DOVE_F, 1);
  if (o.loadImg) o.loadImg('world-r-doves').then(im => { if (!im) return;   /* the painted dove replaces the drawn one */
    const c = doveTex.image; c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0); doveTex.needsUpdate = true; doveSize = 2.1; });
  let doveSize = 1.5;
  const flock = []; let nextFlock = reduce ? 1e9 : (o.firstDoves || rnd(3, 7));
  function newFlock(cam) {
    const n = lite ? 2 : 3 + (Math.random() * 3 | 0), dir = Math.random() < .5 ? 1 : -1;
    const y = rnd(10, 15), z = rnd(-12, -5), speed = rnd(4.5, 6);   /* in front of the palace, over the doors */
    for (let i = 0; i < n; i++) {
      const t = doveTex.clone(); t.needsUpdate = true; t.repeat.set(dir / DOVE_F, 1);   /* HoS 2026-12-20 "the birds fly backwards": a sprite ignores a negative scale, so a dove flying left is flipped in its picture */
      const s = new THREE.Sprite(new THREE.SpriteMaterial({map: t, transparent: true, depthWrite: false, fog: false}));
      s.scale.set(doveSize, doveSize, 1);
      s.position.set(-dir * (40 + i * 2.2 + rnd(0, 1.5)), y + rnd(-1.5, 1.5) - i * .6, z + rnd(-3, 3));
      all.add(s);
      flock.push({s, t, dir, speed, ph: rnd(0, 4), bob: rnd(0, TAU)});
    }
  }
  function stepDoves(dt, t, cam) {
    nextFlock -= dt;
    if (nextFlock <= 0 && !flock.length) { newFlock(cam); nextFlock = o.firstDoves ? 1 : rnd(12, 24); }   /* ?doves=1 on the preview: one flock after another, to look at them */
    for (let i = flock.length - 1; i >= 0; i--) {
      const d = flock[i];
      d.s.position.x += d.dir * d.speed * dt;
      d.s.position.y += Math.sin(t * 1.3 + d.bob) * .15 * dt;
      const glide = Math.sin(t * .6 + d.bob) > .55;    /* now and then a dove glides, wings level */
      d.t.offset.x = (glide ? 1 / DOVE_F : (Math.floor(t * 9 + d.ph) % DOVE_F) / DOVE_F) + (d.dir < 0 ? 1 / DOVE_F : 0);
      if (Math.abs(d.s.position.x) > 45 && d.s.position.x * d.dir > 0) { all.remove(d.s); d.s.material.dispose(); d.t.dispose(); flock.splice(i, 1); }
    }
  }

  /* ---------- 3. the fountains spray (not on lite) ---------- */
  const sprays = [];
  if (!lite && !reduce) (o.fountains || []).forEach(f => {
    const N = 220, pos = new Float32Array(N * 3), life = new Float32Array(N), vel = new Float32Array(N * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dropTex = canvasTex(32, 32, x => {
      const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.4, 'rgba(225,240,255,.5)'); gr.addColorStop(1, 'rgba(225,240,255,0)');
      x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
    });
    const p = new THREE.Points(g, new THREE.PointsMaterial({map: dropTex, size: .16, transparent: true, depthWrite: false, opacity: .8}));
    p.position.set(f.x, f.y + f.h * .93, f.z); p.frustumCulled = false; all.add(p);
    for (let i = 0; i < N; i++) life[i] = -Math.random() * 1.6;
    sprays.push({p, pos, life, vel, N, h: f.h});
  });
  function stepSprays(dt) {
    sprays.forEach(S => {
      const {pos, life, vel, N} = S;
      for (let i = 0; i < N; i++) {
        life[i] += dt;
        if (life[i] < 0) { pos[i * 3 + 1] = -99; continue; }
        if (life[i] > 1.5 || pos[i * 3 + 1] < -S.h * .45) {   /* back to the top of the fountain */
          life[i] = 0; const a = Math.random() * TAU, r = rnd(.35, .7);
          pos[i * 3] = 0; pos[i * 3 + 1] = 0; pos[i * 3 + 2] = 0;
          vel[i * 3] = Math.cos(a) * r; vel[i * 3 + 1] = rnd(1.6, 2.2); vel[i * 3 + 2] = Math.sin(a) * r;
        }
        vel[i * 3 + 1] -= 3.6 * dt;
        pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] += vel[i * 3 + 1] * dt; pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
      }
      S.p.geometry.attributes.position.needsUpdate = true;
    });
  }

  /* ---------- 4. cloud shadows over the lawn and the stone (not on lite) ---------- */
  let shade = null;
  if (!lite && !reduce) {
    const t = canvasTex(512, 512, x => {
      x.clearRect(0, 0, 512, 512);
      for (let i = 0; i < 7; i++) {
        const cx = rnd(40, 472), cy = rnd(40, 472), r = rnd(70, 130);
        for (let k = 0; k < 5; k++) {
          const g = x.createRadialGradient(cx + rnd(-50, 50), cy + rnd(-30, 30), 0, cx, cy, r);
          g.addColorStop(0, 'rgba(0,0,0,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.fillRect(0, 0, 512, 512);
        }
      }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
    shade = new THREE.Mesh(new THREE.PlaneGeometry(240, 240),
      new THREE.MeshBasicMaterial({map: t, transparent: true, depthWrite: false, fog: false, color: 0x1E2A40}));
    shade.rotation.x = -Math.PI / 2; shade.position.set(0, .05, -10); shade.renderOrder = 1;
    all.add(shade);
  }

  /* ---------- 5. Ari breathes and turns toward his door (used by the walker) ---------- */
  const breath = t => reduce ? 1 : 1 + Math.sin(t * 1.6) * .012;                /* height factor while he stands */
  const lean = (t, gap) => reduce ? 0 : Math.max(-1, Math.min(1, gap / 6));  /* -1..1: which way he turns */

  function step(dt, t, cam, B) {
    if (reduce) return;
    /* Ari breathes while he stands at the doors (the walker sets his size each frame; this rides on top) */
    if (o.boy && B && B.mode === 'ready') { const k = breath(t); o.boy.scale.y *= k; o.boy.scale.x *= 1 + (k - 1) * .4; }
    banners.forEach(B => { B.mat.uniforms.uT.value = t; });
    stepDoves(dt, t, cam);
    stepSprays(dt);
    if (shade) { shade.material.map.offset.x = t * .006; shade.material.map.offset.y = t * .0035; }
  }
  return {gate: onGate, step, breath, lean, group: all};
}
