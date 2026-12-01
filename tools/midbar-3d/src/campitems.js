// His camp: the things a boy can build with the light he earns by reading, each with 3 levels that visibly change it.
// Every builder gets the kit K (made in camp.js) and returns a THREE.Group standing on the sand at its slot (front faces +z, toward the camera).
// Text rules: short words, no money, nothing for sale; light is earned only by reading in the game.

export const ITEMS = [
  { id: 'campfire', name: 'Campfire', pos: [0, 0], r: 1.5, block: [1.1, 1.2, 1.3], cost: [15, 35, 60],
    says: ['A warm campfire.', 'Logs to sit on.', 'A big fire and a pot.'], build: campfire },
  { id: 'tent', name: 'Big tent', pos: [-6.2, -5.6], r: 2.6, block: [1.9, 2.3, 2.6], cost: [40, 70, 110],
    says: ['A cozy tent to sleep in.', 'Bigger, with a shady porch.', 'A grand tent with a lantern.'], build: (K, l) => tent(K, l, 'goat') },
  { id: 'tent2', name: 'Guest tent', pos: [6.4, -6.0], r: 2.6, block: [1.9, 2.3, 2.6], cost: [50, 80, 120],
    says: ['A tent for guests.', 'Bigger, with a shady porch.', 'A grand tent, all lit up.'], build: (K, l) => tent(K, l, 'red') },
  { id: 'palms', name: 'Palm trees', pos: [-10.2, -1.6], r: 2.2, block: [0.6, 1.2, 1.8], cost: [25, 50, 80],
    says: ['A little palm tree.', 'More palms with sweet dates.', 'A whole shady palm grove.'], build: palms },
  { id: 'well', name: 'Well', pos: [-4.6, 5.0], r: 1.5, block: [1.1, 1.3, 1.4], cost: [35, 60, 90],
    says: ['A stone well with cool water.', 'A rope and a bucket.', 'A roof and water jars.'], build: well },
  { id: 'lanterns', name: 'Lanterns', pos: [2.3, 3.9], r: 0.9, block: [0, 0, 0], cost: [20, 40, 70], absolute: true,
    says: ['Two lanterns to light the way.', 'Four lanterns.', 'Six lanterns and little lights.'], build: lanterns },
  { id: 'pen', name: 'Camel pen', pos: [9.3, -0.4], r: 2.8, block: [2.5, 2.5, 2.5], cost: [45, 75, 110],
    says: ['A fence for a camel pen.', 'A camel comes to live here!', 'A second camel and some shade.'], build: pen },
  { id: 'rug', name: 'Rug and cushions', pos: [0, -4.4], r: 1.6, block: [0, 0, 0.5], cost: [20, 40, 60],
    says: ['A soft rug by the fire.', 'Cushions to sit on.', 'A low table with dates.'], build: rug },
  { id: 'trough', name: 'Water trough', pos: [6.4, 4.9], r: 1.4, block: [1.0, 1.3, 1.4], cost: [25, 45, 70],
    says: ['A trough of water.', 'A long stone trough.', 'Water jars to fill it.'], build: trough },
  { id: 'flags', name: 'Flags', pos: [-1.2, -10.4], r: 1.4, block: [0.3, 0.3, 0.3], cost: [15, 30, 50],
    says: ['A flag that waves.', 'Three bright flags.', 'Five flags and a string of cloth.'], build: flags },
  { id: 'garden', name: 'Garden', pos: [-8.4, 5.5], r: 2.0, block: [0, 0.4, 0.6], cost: [25, 45, 70],
    says: ['A little garden patch.', 'Bushes and green grass.', 'Flowers and red pomegranates.'], build: garden },
  { id: 'lookout', name: 'Lookout tower', pos: [3.0, -11.0], r: 1.5, block: [1.1, 1.2, 1.2], cost: [40, 70, 100],
    says: ['A tall lookout tower.', 'A roof for the tower.', 'A bright lantern on top.'], build: lookout },
  { id: 'food', name: 'Food corner', pos: [-7.6, 0.6], r: 1.4, block: [0.9, 1.1, 1.3], cost: [20, 40, 60],
    says: ['Water jars and dates.', 'A crate of fruit.', 'Rugs and a shady cover.'], build: food },
];
export const MAX_LEVEL = 3;

/* ---------------- tents: woven cloth on poles, the roof sags between the poles ---------------- */
function tent(K, level, kind) {
  const T = K.THREE, g = new T.Group();
  const S = [null, { W: 3.6, D: 2.8, he: 1.15, hp: 2.3, poles: [-0.9, 0.9] }, { W: 4.3, D: 3.1, he: 1.3, hp: 2.6, poles: [-1.3, 0, 1.3] },
    { W: 4.9, D: 3.4, he: 1.4, hp: 2.9, poles: [-1.6, 0, 1.6] }][level];
  const cloth = kind === 'goat' ? K.M.goat : K.M.redTent, inner = kind === 'goat' ? K.M.goatIn : K.M.redIn;
  const { W, D, he, hp, poles } = S;
  const sx = 0.55 + level * 0.08, Y = (x, z) => {
    let ridge = 0; for (const p of poles) ridge = Math.max(ridge, Math.exp(-((x - p) ** 2) / (sx * sx)));
    const f = 1 - Math.pow(Math.min(1, Math.abs(z) / (D / 2)), 1.4), e = 1 - Math.pow(Math.min(1, Math.abs(x) / (W / 2)), 3) * 0.25;
    return he * e + (hp - he) * (0.3 * f + 0.7 * f * ridge);
  };
  const roofG = new T.PlaneGeometry(W, D, 28, 14).rotateX(-Math.PI / 2), p = roofG.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, Y(p.getX(i), p.getZ(i)));
  roofG.computeVertexNormals();
  const roof = new T.Mesh(roofG, cloth); roof.castShadow = roof.receiveShadow = true; g.add(roof);
  // walls: back and sides hang from the roof edge down to the sand
  for (const [x0, z0, x1, z1] of [[-W / 2, -D / 2, W / 2, -D / 2], [-W / 2, -D / 2, -W / 2, D / 2], [W / 2, -D / 2, W / 2, D / 2]]) g.add(K.strip(x0, z0, x1, z1, (x, z) => Y(x * 0.995, z * 0.995) - 0.02, inner));
  // front valance with a gold trim, and the two open flaps tied back
  const val = new T.Mesh(new T.PlaneGeometry(W, 0.32), K.M.trim); val.position.set(0, Y(0, D / 2) - 0.14, D / 2 + 0.01); val.castShadow = true; g.add(val);
  for (const s of [-1, 1]) {
    const fg = new T.PlaneGeometry(0.9, he, 4, 4).translate(0, he / 2, 0), q = fg.attributes.position;
    for (let i = 0; i < q.count; i++) { const y = q.getY(i), x = q.getX(i); q.setX(i, x * (0.35 + 0.65 * (y / he))); q.setZ(i, Math.sin((y / he) * Math.PI) * 0.12); }
    fg.computeVertexNormals(); const f = new T.Mesh(fg, cloth); f.position.set(s * (W / 2 - 0.5), 0, D / 2 + 0.04); f.rotation.y = s * 0.35; f.castShadow = true; g.add(f);
  }
  // poles and a rug inside
  for (const x of poles) g.add(K.beam(x, 0, 0, x, Y(x, 0) - 0.02, 0, 0.06, K.M.woodDark));
  const rugIn = new T.Mesh(new T.PlaneGeometry(W * 0.7, D * 0.7).rotateX(-Math.PI / 2), K.M.rug); rugIn.position.y = 0.025; rugIn.receiveShadow = true; g.add(rugIn);
  // the warm light inside at dusk
  const lamp = K.glow(0xffa040, 1.8, { night: 0.7, base: 0.0 }); lamp.position.set(0, he * 0.75, -D * 0.15); g.add(lamp);
  // guy ropes to stakes
  for (const sx2 of [-1, 1]) for (const sz of [-1, 1]) {
    const ax = sx2 * W / 2, az = sz * D / 2, bx = ax + sx2 * 0.9, bz = az + sz * 0.7;
    g.add(K.beam(ax, Y(ax * 0.98, az * 0.98), az, bx, 0.05, bz, 0.012, K.M.rope));
    g.add(K.beam(bx, 0, bz, bx, 0.22, bz, 0.035, K.M.woodDark));
  }
  if (level >= 2) {   // a porch: a cloth roof out in front on two poles
    const PW = W * 0.78, PD = 1.5, y0 = Y(0, D / 2) - 0.05, y1 = he * 0.98;
    const pg = new T.PlaneGeometry(PW, PD, 10, 3).rotateX(-Math.PI / 2), q = pg.attributes.position;
    for (let i = 0; i < q.count; i++) { const z = q.getZ(i), t = (z + PD / 2) / PD, x = q.getX(i); q.setY(i, y0 + (y1 - y0) * t - Math.sin((x / PW + 0.5) * Math.PI) * 0.08 * t); }
    pg.computeVertexNormals(); const porch = new T.Mesh(pg, cloth); porch.position.z = D / 2 + PD / 2; porch.castShadow = porch.receiveShadow = true; g.add(porch);
    for (const s of [-1, 1]) { const x = s * PW / 2, z = D / 2 + PD; g.add(K.beam(x, 0, z, x, y1, z, 0.05, K.M.woodDark)); g.add(K.beam(x, y1, z, x + s * 0.6, 0.05, z + 0.6, 0.012, K.M.rope)); }
    const mat = new T.Mesh(new T.PlaneGeometry(PW * 0.8, PD * 0.85).rotateX(-Math.PI / 2), K.M.rug2); mat.position.set(0, 0.03, D / 2 + PD * 0.5); mat.receiveShadow = true; g.add(mat);
    const cush = K.cushion(0.5, K.M.cushA); cush.position.set(-PW * 0.25, 0.04, D / 2 + 0.55); g.add(cush);
  }
  if (level >= 3) {   // a grand tent: a hanging lantern and jars by the door
    const lx = 0, lz = D / 2 + 1.35, ly = he * 0.98 - 0.12;
    g.add(K.beam(lx, ly + 0.05, lz, lx, ly - 0.25, lz, 0.01, K.M.rope));
    const ln = K.bill('lantern', 0.55); ln.position.set(lx, ly - 0.8, lz); g.add(ln);
    const lg = K.glow(0xffc060, 1.2, { night: 0.9, base: 0.2 }); lg.position.set(lx, ly - 0.52, lz); g.add(lg);
    const jars = K.bill('jars', 1.0); jars.position.set(W / 2 + 0.45, 0, D / 2 - 0.2); g.add(jars);
    const cush = K.cushion(0.5, K.M.cushB); cush.position.set(W * 0.2, 0.04, D / 2 + 0.6); g.add(cush);
  }
  return g;
}

/* ---------------- palm grove: painted palms ---------------- */
function palms(K, level) {
  const g = new K.THREE.Group();
  const put = (name, h, x, z, flip) => { const b = K.bill(name, h, { flip }); b.position.set(x, 0, z); g.add(b); };
  if (level === 1) { put('palmS', 3.6, 0, 0); put('grass', 0.6, 0.8, 0.6); }
  if (level === 2) { put('palm', 6.2, -0.5, -0.4); put('palmS', 3.9, 1.0, 0.5, true); put('shrub', 1.1, -1.0, 0.9); put('grass', 0.6, 0.6, 1.1); }
  if (level === 3) { put('palm', 6.6, -0.6, -0.9); put('palm', 5.6, 1.2, -1.4, true); put('palmS', 4.0, 1.1, 0.6, true); put('palmS', 3.4, -1.6, 0.4);
    put('shrub', 1.2, -0.4, 1.3); put('rock', 1.0, 1.9, 1.0); put('grass', 0.6, 0.4, 1.5); put('grass', 0.55, -1.9, 1.2, true); }
  return g;
}

/* ---------------- the well ---------------- */
function well(K, level) {
  const T = K.THREE, g = new T.Group();
  const prof = [[1.0, 0], [1.02, 0.85], [1.08, 0.88], [1.08, 1.0], [0.72, 1.0], [0.7, 0.3]].map(([r, y]) => new T.Vector2(r * 0.85, y * 0.95));
  const ring = new T.Mesh(new T.LatheGeometry(prof, 22), K.M.sandstoneRound); ring.castShadow = ring.receiveShadow = true; g.add(ring);
  const water = new T.Mesh(new T.CircleGeometry(0.6, 22).rotateX(-Math.PI / 2), K.M.water); water.position.y = 0.62; g.add(water);
  const sh = K.glow(0x9fe6ff, 0.9, { night: 0.15, base: 0.35, flick: 0.2 }); sh.position.set(0, 0.7, 0); g.add(sh);
  if (level >= 2) {
    for (const s of [-1, 1]) g.add(K.beam(s * 0.92, 0, 0, s * 0.92, 2.05, 0, 0.07, K.M.woodDark));
    g.add(K.beam(-1.08, 1.92, 0, 1.08, 1.92, 0, 0.06, K.M.wood));
    g.add(K.beam(1.08, 1.92, 0, 1.08, 1.92, 0.32, 0.03, K.M.wood));
    const rope = K.beam(0, 1.92, 0, 0, 1.2, 0, 0.012, K.M.rope); g.add(rope);
    const bucket = K.cyl(0.17, 0.14, 0.26, K.M.wood, 10); bucket.position.set(0, 0.95, 0); g.add(bucket);
    bucket.userData.tick = (t) => { bucket.position.y = 0.95 + Math.sin(t * 1.3) * 0.03; bucket.rotation.y = Math.sin(t * 0.7) * 0.4; };
  }
  if (level >= 3) {
    for (const s of [-1, 1]) { const r = K.box(1.35, 0.07, 1.3, K.M.clayRoof); r.position.set(s * 0.58, 2.22, 0); r.rotation.z = -s * 0.52; g.add(r); }
    const jars = K.bill('jars', 1.05); jars.position.set(1.45, 0, 0.55); g.add(jars);
    const sk = K.bill('skin', 0.55); sk.position.set(-0.92, 1.0, 0.12); sk.userData.billNoShadow = true; g.add(sk);
  }
  return g;
}

/* ---------------- the campfire in the middle ---------------- */
function campfire(K, level) {
  const T = K.THREE, g = new T.Group();
  const ash = new T.Mesh(new T.CircleGeometry(0.95, 20).rotateX(-Math.PI / 2), K.M.ash); ash.position.y = 0.02; ash.receiveShadow = true; g.add(ash);
  const stones = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r = 0.95 + K.rnd() * 0.06;
    stones.push(K.mat4(Math.cos(a) * r, 0.1, Math.sin(a) * r, K.rnd() * 3, 1 + K.rnd() * 0.4, 0.75, 1 + K.rnd() * 0.3)); }
  g.add(K.inst(K.G.stone, K.M.stone, stones));
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; g.add(K.beam(Math.cos(a) * 0.55, 0.05, Math.sin(a) * 0.55, Math.cos(a) * 0.08, 0.5, Math.sin(a) * 0.08, 0.07, K.M.log)); }
  const fire = K.fire(level === 1 ? 1.2 : level === 2 ? 1.4 : 1.6); g.add(fire);
  if (level >= 2) for (const [x, z, ry] of [[-2.7, 0.4, 1.4], [2.7, 0.4, -1.4]]) {
    const b = K.mesh(K.G.logH, K.M.log); b.rotation.set(0, ry, 0); b.position.set(x, 0.24, z); g.add(b);
  }
  if (level >= 3) {
    for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + 0.3; g.add(K.beam(Math.cos(a) * 1.15, 0, Math.sin(a) * 1.15, 0, 2.0, 0, 0.045, K.M.woodDark)); }
    g.add(K.beam(0, 2.0, 0, 0, 1.45, 0, 0.012, K.M.metal));
    const pot = new T.Mesh(new T.SphereGeometry(0.36, 16, 10, 0, Math.PI * 2, Math.PI * 0.25, Math.PI * 0.75), K.M.metal); pot.position.y = 1.2; pot.castShadow = true; g.add(pot);
    const steam = K.glow(0xfff1d8, 0.9, { base: 0.18, night: 0.0, flick: 0.4 }); steam.position.y = 1.75; g.add(steam);
    const wood = []; for (let i = 0; i < 5; i++) wood.push(K.mat4(1.5, 0.09 + Math.floor(i / 3) * 0.17, -1.25 + (i % 3) * 0.19 + Math.floor(i / 3) * 0.09, 1.1, 1, 1, 1));
    g.add(K.inst(K.G.logS, K.M.log, wood));
  }
  return g;
}

/* ---------------- lanterns on posts around the fire (placed in camp coordinates) ---------------- */
const LANTERN_AT = [62, 118, 15, 165, -35, 215];
function lanterns(K, level) {
  const T = K.THREE, g = new T.Group(), n = [0, 2, 4, 6][level], pts = [];
  for (let i = 0; i < n; i++) { const a = LANTERN_AT[i] * Math.PI / 180, r = 4.5, x = Math.cos(a) * r, z = Math.sin(a) * r;
    const post = K.lanternPost(); post.position.set(x, 0, z); post.rotation.y = -a + Math.PI / 2; g.add(post); pts.push(post); }
  if (level >= 3) {   // little lights strung from post to post
    const order = [1, 0, 2, 4, 5, 3, 1].map((i) => pts[i]), m = [];
    for (let k = 0; k < order.length - 1; k++) { const a = order[k].position, b = order[k + 1].position;
      for (let j = 1; j < 9; j++) { const t = j / 9, x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t, y = 2.15 - Math.sin(Math.PI * t) * 0.55; m.push(K.mat4(x, y, z, 0, 1, 0, 1)); } }
    const bulbs = K.inst(K.G.bulb, K.M.bulb, m); bulbs.castShadow = false; bulbs.userData.nightMat = K.M.bulb; g.add(bulbs);
    for (let k = 0; k < order.length - 1; k++) { const a = order[k].position, b = order[k + 1].position;
      for (let j = 0; j < 4; j++) { const t0 = j / 4, t1 = (j + 1) / 4, y0 = 2.15 - Math.sin(Math.PI * t0) * 0.55, y1 = 2.15 - Math.sin(Math.PI * t1) * 0.55;
        g.add(K.beam(a.x + (b.x - a.x) * t0, y0 + 0.05, a.z + (b.z - a.z) * t0, a.x + (b.x - a.x) * t1, y1 + 0.05, a.z + (b.z - a.z) * t1, 0.008, K.M.rope)); } }
  }
  return g;
}
export const lanternSpots = (level) => LANTERN_AT.slice(0, [0, 2, 4, 6][level]).map((d) => { const a = d * Math.PI / 180; return [Math.cos(a) * 4.5, Math.sin(a) * 4.5]; });

/* ---------------- the camel pen ---------------- */
function pen(K, level) {
  const T = K.THREE, g = new T.Group(), rx = 2.6, rz = 2.0, N = 16, posts = [], rails = [];
  const P = []; for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; P.push([Math.cos(a) * rx, Math.sin(a) * rz, a]); }
  const gate = (i) => { const a = P[i][2]; return Math.abs(a - Math.PI / 2 + 0.2) < 0.25; };   // the gate faces the camp fire side
  for (let i = 0; i < N; i++) { const [x, z] = P[i]; posts.push(K.mat4(x, 0, z, 0, 0.09, 1.15, 0.09));
    const j = (i + 1) % N; if (gate(i) && gate(j)) continue; if (gate(i) || gate(j)) { /* gate opening */ }
    if (gate(i) || gate(j)) continue;
    const [x2, z2] = P[j]; for (const y of [0.5, 0.95]) rails.push(K.beamMat(x, y, z, x2, y, z2, 0.045)); }
  g.add(K.inst(K.G.post, K.M.wood, posts)); g.add(K.inst(K.G.unitCyl, K.M.wood, rails));
  const hay = new T.Mesh(K.G.hay, K.M.hay); hay.position.set(-1.6, 0, -1.0); hay.castShadow = hay.receiveShadow = true; g.add(hay);
  if (level >= 2) { const c = K.camel({ blanket: 'A' }); c.position.set(0.5, 0, -0.1); c.rotation.y = -0.55; g.add(c); }
  if (level >= 3) {
    const c2 = K.camel({ blanket: 'B', sit: true }); c2.position.set(-0.9, 0, 0.6); c2.rotation.y = -2.3; g.add(c2);
    const sh = [[-2.0, -1.4], [1.6, -1.6], [-2.0, 0.2], [1.6, 0.0]];
    for (const [x, z] of sh) g.add(K.beam(x, 0, z, x, 2.5 - (z > -1 ? 0.25 : 0), z, 0.05, K.M.woodDark));
    const cg = new T.PlaneGeometry(3.8, 1.9, 8, 4).rotateX(-Math.PI / 2), q = cg.attributes.position;
    for (let i = 0; i < q.count; i++) { const z = q.getZ(i), x = q.getX(i); q.setY(i, 2.45 - (z + 0.95) * 0.13 - Math.sin((x / 3.8 + 0.5) * Math.PI) * -0.06); }
    cg.computeVertexNormals(); const can = new T.Mesh(cg, K.M.redTent); can.position.set(-0.2, 0, -0.7); can.castShadow = can.receiveShadow = true; g.add(can);
  }
  return g;
}

/* ---------------- rug and cushions behind the fire ---------------- */
function rug(K, level) {
  const T = K.THREE, g = new T.Group();
  const r = new T.Mesh(new T.PlaneGeometry(3.2, 2.1).rotateX(-Math.PI / 2), K.M.rug); r.position.y = 0.03; r.receiveShadow = true; g.add(r);
  if (level >= 2) for (const [x, z, m, ry] of [[-1.05, -0.7, K.M.cushA, 0.1], [0, -0.78, K.M.cushB, 0], [1.05, -0.7, K.M.cushC, -0.1], [-1.4, 0.25, K.M.cushB, 1.3], [1.4, 0.25, K.M.cushA, -1.3]]) {
    const c = K.cushion(0.62, m); c.position.set(x, 0.03, z); c.rotation.y = ry; g.add(c); }
  if (level >= 3) {
    const top = K.box(0.95, 0.07, 0.6, K.M.wood); top.position.set(0, 0.32, 0.05); g.add(top);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const l = K.box(0.07, 0.32, 0.07, K.M.woodDark); l.position.set(sx * 0.4, 0, 0.05 + sz * 0.24); g.add(l); }
    const d = K.bill('dates', 0.42); d.position.set(0, 0.36, 0.05); g.add(d);
    const cr = K.bill('crate', 0.7); cr.position.set(1.95, 0, -0.6); g.add(cr);
  }
  return g;
}

/* ---------------- water trough ---------------- */
function trough(K, level) {
  const T = K.THREE, g = new T.Group(), L = level === 1 ? 1.8 : 2.5, W = 0.62, H = 0.5, th = level === 1 ? 0.07 : 0.14, m = level === 1 ? K.M.wood : K.M.sandstone;
  const parts = [[L, th, W, 0, 0, 0], [L, H, th, 0, 0, -W / 2 + th / 2], [L, H, th, 0, 0, W / 2 - th / 2], [th, H, W, -L / 2 + th / 2, 0, 0], [th, H, W, L / 2 - th / 2, 0, 0]];
  for (const [w, h, d, x, y, z] of parts) { const b = K.box(w, h, d, m); b.position.set(x, y, z); g.add(b); }
  if (level === 1) for (const s of [-1, 1]) { const l = K.box(0.1, 0.12, W + 0.1, K.M.woodDark); l.position.set(s * (L / 2 - 0.25), 0, 0); g.add(l); }
  const water = new T.Mesh(new T.PlaneGeometry(L - th * 2, W - th * 2).rotateX(-Math.PI / 2), K.M.water); water.position.y = H - 0.1; g.add(water);
  if (level >= 2) { const j = K.bill('jars', 1.0); j.position.set(L / 2 + 0.55, 0, -0.1); g.add(j); }
  if (level >= 3) { const p = K.beam(-L / 2 - 0.35, 0, -0.1, -L / 2 - 0.35, 1.5, -0.1, 0.05, K.M.woodDark); g.add(p);
    const sk = K.bill('skin', 0.65); sk.position.set(-L / 2 - 0.35, 0.75, 0.02); g.add(sk);
    const st = K.bill('stool', 0.55); st.position.set(0.3, 0, W / 2 + 0.6); g.add(st); }
  return g;
}

/* ---------------- flags of plain cloth ---------------- */
function flags(K, level) {
  const g = new K.THREE.Group(), cols = ['red', 'blue', 'gold', 'green', 'white'], n = [0, 1, 3, 5][level];
  const at = [[0, 0], [-1.3, 0.35], [1.3, 0.35], [-2.6, 0.8], [2.6, 0.8]], tops = [];
  for (let i = 0; i < n; i++) { const [x, z] = at[i], h = i === 0 ? 3.6 : 3.1; const f = K.flagPole(cols[i], h); f.position.set(x, 0, z); g.add(f); tops.push([x, h - 0.85, z]); }
  if (level >= 3) {   // a string of small plain cloth triangles from pole to pole
    const order = [3, 1, 0, 2, 4].map((i) => tops[i]), m = [];
    for (let k = 0; k < order.length - 1; k++) { const a = order[k], b = order[k + 1];
      for (let j = 1; j < 6; j++) { const t = j / 6, x = a[0] + (b[0] - a[0]) * t, z = a[2] + (b[2] - a[2]) * t, y = a[1] + (b[1] - a[1]) * t - Math.sin(Math.PI * t) * 0.35;
        m.push({ x, y, z, c: (k * 5 + j) % 4 }); }
      g.add(K.beam(a[0], a[1], a[2], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.35, (a[2] + b[2]) / 2, 0.008, K.M.rope));
      g.add(K.beam((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.35, (a[2] + b[2]) / 2, b[0], b[1], b[2], 0.008, K.M.rope)); }
    g.add(K.pennants(m));
  }
  return g;
}

/* ---------------- a little garden ---------------- */
function garden(K, level) {
  const T = K.THREE, g = new T.Group(), Wd = 3.4, Dp = 2.4;
  const soil = new T.Mesh(new T.PlaneGeometry(Wd, Dp).rotateX(-Math.PI / 2), K.M.soil); soil.position.y = 0.025; soil.receiveShadow = true; g.add(soil);
  const sprouts = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const x = -Wd / 2 + 0.35 + c * ((Wd - 0.7) / 6), z = -Dp / 2 + 0.35 + r * ((Dp - 0.7) / 3);
    const s = level === 1 ? 0.6 : 1.0; sprouts.push(K.mat4(x + (K.rnd() - 0.5) * 0.08, 0.02, z, K.rnd() * 3, s, s * (0.8 + K.rnd() * 0.4), s)); }
  g.add(K.inst(K.G.sprout, K.M.leaf, sprouts));
  if (level >= 2) {
    const st = []; for (let i = 0; i < 30; i++) { const t = i / 30, per = 2 * (Wd + Dp), d = t * per; let x, z;
      if (d < Wd) { x = -Wd / 2 + d; z = -Dp / 2 - 0.12; } else if (d < Wd + Dp) { x = Wd / 2 + 0.12; z = -Dp / 2 + (d - Wd); } else if (d < 2 * Wd + Dp) { x = Wd / 2 - (d - Wd - Dp); z = Dp / 2 + 0.12; } else { x = -Wd / 2 - 0.12; z = Dp / 2 - (d - 2 * Wd - Dp); }
      st.push(K.mat4(x, 0.05, z, K.rnd() * 3, 0.75, 0.55, 0.75)); }
    g.add(K.inst(K.G.stone, K.M.stone, st));
    for (const [x, z, h, f] of [[-Wd / 2 - 0.5, -Dp / 2 - 0.2, 1.2, false], [Wd / 2 + 0.55, -Dp / 2, 1.0, true]]) { const b = K.bill('shrub', h, { flip: f }); b.position.set(x, 0, z); g.add(b); }
    for (const [x, z] of [[-Wd / 2 - 0.4, Dp / 2 + 0.3], [Wd / 2 + 0.5, Dp / 2 + 0.25]]) { const b = K.bill('grass', 0.6); b.position.set(x, 0, z); g.add(b); }
  }
  if (level >= 3) {
    const fl = [], cols = []; const pal = [0xff5a6e, 0xffd24a, 0xffffff, 0xb07aff, 0xff8a3a];
    for (let i = 0; i < 40; i++) { const x = (K.rnd() - 0.5) * (Wd - 0.3), z = (K.rnd() - 0.5) * (Dp - 0.3); fl.push(K.mat4(x, 0.32 + K.rnd() * 0.12, z, 0, 1, 1, 1)); cols.push(pal[i % pal.length]); }
    g.add(K.inst(K.G.flower, K.M.flower, fl, cols));
    for (const [x, z] of [[-Wd / 2 + 0.2, -Dp / 2 - 0.9], [Wd / 2 - 0.1, -Dp / 2 - 0.95]]) g.add(K.pomBush(x, z));
    const j = K.bill('jars', 0.8); j.position.set(Wd / 2 + 0.6, 0, Dp / 2 - 0.4); g.add(j);
  }
  return g;
}

/* ---------------- lookout tower ---------------- */
function lookout(K, level) {
  const T = K.THREE, g = new T.Group(), H = 3.4;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(K.beam(sx * 0.85, 0, sz * 0.85, sx * 0.62, H + 0.1, sz * 0.62, 0.08, K.M.woodDark));
  for (const y of [1.2, 2.3]) for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[-1, -1], [-1, 1]]]) {
    const k = 1 - (y / H) * 0.27; g.add(K.beam(a[0] * 0.85 * k, y, a[1] * 0.85 * k, b[0] * 0.85 * k, y, b[1] * 0.85 * k, 0.045, K.M.wood)); }
  const plat = K.box(1.7, 0.14, 1.7, K.M.wood); plat.position.y = H; g.add(plat);
  for (const s of [-1, 1]) g.add(K.beam(s * 0.32, 0, 1.45, s * 0.32, H + 0.1, 0.72, 0.04, K.M.wood));   // the ladder
  for (let i = 1; i < 9; i++) { const t = i / 9, z = 1.45 + (0.72 - 1.45) * t, y = (H + 0.1) * t; g.add(K.beam(-0.32, y, z, 0.32, y, z, 0.025, K.M.wood)); }
  if (level >= 2) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(K.beam(sx * 0.78, H, sz * 0.78, sx * 0.78, H + 1.55, sz * 0.78, 0.04, K.M.woodDark));
    for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[-1, -1], [-1, 1]], [[-1, 1], [-0.45, 1]], [[1, 1], [0.45, 1]]]) g.add(K.beam(a[0] * 0.78, H + 0.6, a[1] * 0.78, b[0] * 0.78, H + 0.6, b[1] * 0.78, 0.03, K.M.wood));
    const roof = new T.Mesh(new T.ConeGeometry(1.45, 0.95, 4, 1).rotateY(Math.PI / 4), K.M.goat); roof.position.y = H + 1.55 + 0.47; roof.castShadow = true; g.add(roof);
  }
  if (level >= 3) {
    g.add(K.beam(0, H + 1.55, 0, 0, H + 1.15, 0, 0.01, K.M.rope));
    const ln = K.bill('lantern', 0.6); ln.position.set(0, H + 0.55, 0.0); g.add(ln);
    const gl = K.glow(0xffc060, 2.0, { night: 0.9, base: 0.3 }); gl.position.set(0, H + 0.85, 0); g.add(gl);
    const f = K.flagPole('gold', 1.3); f.position.set(0, H + 2.0, 0); g.add(f);
  }
  return g;
}

/* ---------------- food corner: painted jars, baskets and crates ---------------- */
function food(K, level) {
  const T = K.THREE, g = new T.Group();
  const put = (n, h, x, z, f) => { const b = K.bill(n, h, { flip: f }); b.position.set(x, 0, z); g.add(b); };
  put('jars', 1.25, -0.4, -0.2); put('dates', 0.55, 0.65, 0.35);
  if (level >= 2) { put('crate', 0.8, 1.0, -0.45); put('stool', 0.6, -0.3, 0.75); }
  if (level >= 3) { put('rugs', 0.85, -1.2, 0.5);
    for (const [x, z, h] of [[-1.5, -1.0, 2.1], [1.6, -1.0, 2.1], [-1.5, 0.9, 1.7], [1.6, 0.9, 1.7]]) g.add(K.beam(x, 0, z, x, h, z, 0.045, K.M.woodDark));
    const cg = new T.PlaneGeometry(3.4, 2.1, 6, 3).rotateX(-Math.PI / 2), q = cg.attributes.position;
    for (let i = 0; i < q.count; i++) { const z = q.getZ(i); q.setY(i, 2.08 - (z + 1.05) * 0.19); }
    cg.computeVertexNormals(); const c = new T.Mesh(cg, K.M.canopy); c.position.set(0.05, 0, -0.05); c.castShadow = c.receiveShadow = true; g.add(c); }
  return g;
}
