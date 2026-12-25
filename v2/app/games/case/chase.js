/* v2/app/games/case/chase.js: THE NOTE CHASE (G-CASE, MONDAY section 2, GAME LOOP FIRST, 2026-12-23).
   Before: he sat at a desk over a still street; every note was a quiz card and the street only walked one lantern on.
   Now the run IS a chase: the wind has taken Reb Tzvi's note and Avi and Dov RUN down Lanternford after it. He steers (arrows / A D /
   swipe / tap a side), jumps (Space / Up / swipe up) over the goat, the hen, the apple basket and the cat, and goes around the mule and
   the cart. THE ANSWER IS THE ACTION:
     - a note with three choices (pick / fix) puts three stone gateways across the street, one choice on each; he steers through the one he
       chooses (or taps it); running through it IS his answer. A right gate bursts open and he dashes; a wrong gate is shut: a comic bonk.
     - a note where he finds the word (spot, every-word, spelling, letter order) slows them to a jog while he reads (no timer, no danger
       while he thinks); his right answer sends them dashing.
   Each right answer lights the next lantern beside him and pulls the runaway note closer; a miss is a gust that lifts it further. The last
   right answer of the run catches it. A streak makes them run faster and brings a golden shortcut arch (a reward, never a judge).
   Only the game (CASEBANK.judge) says right or wrong; this file only moves things. No timers while he thinks: at a gate he is not ready
   for, they slow and wait. Art: Dot's library only (RULES 17: code adds movement, light and sparks, never a person or a thing).
   Pictures and models named here so v2/build.js copies them:
   /pics/kabc-pic-goat.webp /pics/kabc-pic-hen-cut.webp /pics/game-e5-mule.webp /pics/game-e5-little-cart.webp /pics/game-cart-baskets-1.webp
   /pics/kabc-pic-cat.webp /pics/game-harbour-gull-up.webp /pics/game-harbour-gull-down.webp /pics/game-e4-boys.webp /pics/game-e4-reb-tzvi.webp
   /pics/game-e4-note.webp /pics/game-e5-crate-front.webp /pics/game-sky-dusk-1.webp /pics/game-tex-cobble.webp /pics/game-tex-granite.webp
   /pics/game-tex-meadow.webp /pics/game-e4-housefront-1.webp /pics/game-e4-housefront-2.webp /pics/game-e4-housefront-3.webp
   /pics/game-e4-boys-run.webp /pics/game-e4-boys-leap.webp /pics/game-e4-boys-bump.webp /pics/game-e4-tzvi-run.webp /pics/game-e4-stall.webp
   /pics/game-e4-bridge.webp /pics/game-e4-front-post.webp /pics/game-e4-front-herald.webp /pics/game-e4-front-townhall.webp
   /pics/game-e4-front-print.webp /pics/game-e4-baker.webp /pics/game-e4-reb-ephraim.webp
   /models/game-gate-2.glb /models/game-house-2.glb /models/game-lantern-2.glb /models/game-shul-2.glb */
import * as THREE from '../../lib/three.module.min.js';
import { GLTFLoader } from '../../lib/GLTFLoader.js';
import GFX from '../../stage/gfx-kit.js';

const LANES = [-2.2, 0, 2.2];
/* the critters and things in the street: h (tall), aspect (w/h), jump (can he leap it), move (how it moves) */
const KINDS = {
  goat: { pic: 'kabc-pic-goat', h: 1.05, a: 1, jump: true, move: 'chew', say: ['That goat wants to read the note too!', 'Excuse us, goat!'] },
  hen: { pic: 'kabc-pic-hen-cut', h: 0.72, a: 1, jump: true, move: 'scurry', say: ['Sorry, Mrs. Hen!', 'Feathers everywhere!'] },
  basket: { pic: 'game-cart-baskets-1', h: 0.8, a: 1, jump: true, move: null, say: ['Apples everywhere! Keep going!', 'Oops, the apples!'] },
  cat: { pic: 'kabc-pic-cat', h: 0.62, a: 1, jump: true, move: 'cross', say: ['Sorry, kitty!', 'That cat was not in a hurry.'] },
  cart: { pic: 'game-e5-little-cart', h: 1.45, a: 1, jump: false, move: null, say: ['Watch the cart!', 'Blocks all over the street!'] },
  mule: { pic: 'game-e5-mule', h: 1.95, a: 997 / 921, jump: false, move: 'chew', say: ['The mule will not move. Go around!', 'A mule never says sorry.'] }
};
/* each place in town has its own street life */
const MIX = { c1: ['basket', 'hen', 'cart'], c2: ['cart', 'cat', 'basket'], c3: ['hen', 'goat', 'cart'], c4: ['goat', 'mule', 'hen'], c5: ['cart', 'cat', 'basket'], c6: ['cat', 'goat', 'basket'], c7: ['mule', 'hen', 'goat'] };

export async function createChase(renderer, opts = {}) {
  const on = opts.on || (() => {});   /* events for the game: sounds and Reb Tzvi's lines */
  const calm = () => GFX.calm() || /[?&]calm=1(&|$)/.test(location.search);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, 1, 0.1, 900);
  const TL = new THREE.TextureLoader(), maxA = renderer.capabilities.getMaxAnisotropy();
  const tex = (p, rx, ry) => { const t = TL.load('/pics/' + p + '.webp'); t.colorSpace = THREE.SRGBColorSpace; if (rx) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry || rx); } t.anisotropy = Math.min(8, maxA); return t; };
  const gl = new GLTFLoader(), load = u => new Promise(res => gl.load(u, g => res(g.scene), undefined, () => res(null)));
  const [gateS, houseS, lanS, shulS] = await Promise.all(['/models/game-gate-2.glb', '/models/game-house-2.glb', '/models/game-lantern-2.glb', '/models/game-shul-2.glb'].map(load));

  /* ---------- dusk sky and light (no shadow map: blob shadows only, for the weakest Chromebook) ---------- */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(700, 24, 12), new THREE.MeshBasicMaterial({ map: tex('game-sky-dusk-1'), side: THREE.BackSide, fog: false, depthWrite: false }));
  scene.add(sky); scene.fog = new THREE.Fog(0x3b3556, 30, 120);
  const hemi = new THREE.HemisphereLight(0x9a9cd0, 0x4a3828, 1.35); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffc89a, 1.2); sun.position.set(-20, 26, 30); scene.add(sun);

  /* ---------- the street: a treadmill. Everything is placed along z (he runs toward -z) and recycled ahead of him ---------- */
  const SPAN = 110, TILE = 7 / 3;
  const road = new THREE.Mesh(new THREE.PlaneGeometry(7, SPAN), new THREE.MeshStandardMaterial({ map: tex('game-tex-cobble', 3, SPAN / TILE), roughness: 0.9 }));
  road.rotation.x = -Math.PI / 2; scene.add(road);
  const walks = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, SPAN), new THREE.MeshStandardMaterial({ map: tex('game-tex-granite', 1, SPAN / 2.6), roughness: 0.9 })); m.position.x = s * 4.6; m.position.y = 0.08; scene.add(m); return m; });
  const field = new THREE.Mesh(new THREE.PlaneGeometry(200, SPAN + 40), new THREE.MeshStandardMaterial({ map: tex('game-tex-meadow', 40, 30) })); field.rotation.x = -Math.PI / 2; field.position.y = -0.03; scene.add(field);
  /* houses both sides: the painted harbour-town house, four tints, a third of them wearing Lanternford's painted fronts */
  const fronts = [1, 2, 3].map(n => { const t = tex('game-e4-housefront-' + n); return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.28, roughness: 0.85 }); });
  const tints = [0xffffff, 0xf3d6b0, 0xe8c9c0, 0xd9dfe6], tintM = {};
  const HOUSE = 9.2, NH = 12, houses = [];
  for (let i = 0; i < NH * 2; i++) {
    const side = i % 2 ? 1 : -1, painted = i % 3 !== 2, w = painted ? 6.4 + (i % 2) * 0.8 : 7.2, h = painted ? w : 5.4 + (i * 7 % 5) * 0.55, d = 6, g = new THREE.Group();   /* a painted front is square: the house is as tall as it is wide */
    g.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; g.position.x = side * (5.7 + d / 2 + 0.2);
    if (houseS) { const o = houseS.clone(true); o.scale.set(w / 4, h / 4.7, d / 4); const tc = tints[i % 4];
      o.traverse(m => { if (!m.isMesh) return; if (tc !== 0xffffff && m.material && /plaster/.test(m.material.name || '')) { const k = m.material.uuid + tc; tintM[k] = tintM[k] || m.material.clone(); tintM[k].color.setHex(tc); m.material = tintM[k]; } });
      g.add(o); }
    if (painted) { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fronts[(i * 5 + (i >> 2)) % 3]); f.position.set(0, h / 2, d / 2 + 0.05); g.add(f); }
    g.userData.k = Math.floor(i / 2); scene.add(g); houses.push(g);
  }
  /* lanterns: dark until his right answer lights the one beside him (the lantern row of the old street, now while he runs) */
  const glowT = (function () { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 31); g.addColorStop(0, 'rgba(255,230,160,1)'); g.addColorStop(0.35, 'rgba(255,190,90,.55)'); g.addColorStop(1, 'rgba(255,160,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const shadowT = (function () { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 31); g.addColorStop(0, 'rgba(0,0,0,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const LAMP = 11, NL = 10, lamps = [];
  for (let i = 0; i < NL; i++) {
    const side = i % 2 ? 1 : -1, g = new THREE.Group(); g.position.x = side * 3.9;
    if (lanS) { const o = lanS.clone(true); o.scale.setScalar(1.5); o.rotation.y = side < 0 ? 0 : Math.PI; o.traverse(m => { if (m.isMesh && m.material && m.material.emissive) { m.material = m.material.clone(); m.material.emissiveIntensity = 0; } }); g.add(o); }
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); halo.scale.set(2.6, 2.6, 1); halo.position.y = 3.2; g.add(halo);
    scene.add(g); lamps.push({ g, halo, on: 0, want: 0, k: i });
  }
  const lampLight = new THREE.PointLight(0xffb45a, 0, 14, 1.6); scene.add(lampLight);

  /* ---------- painted cut-outs (people, critters, the note) ---------- */
  const mats = {};
  function cutM(pic) { return mats[pic] = mats[pic] || new THREE.MeshBasicMaterial({ map: tex(pic), transparent: true, alphaTest: 0.08, color: 0xf2e8da, side: THREE.DoubleSide }); }
  const shadowM = new THREE.MeshBasicMaterial({ map: shadowT, transparent: true, depthWrite: false });
  function cut(pic, h, a) { const g = new THREE.Group(), w = h * a, m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), cutM(pic)); m.geometry.translate(0, h / 2, 0); g.add(m);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, Math.max(0.5, w * 0.4)), shadowM); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.03; g.add(sh); g.userData = { fig: m, sh, w, h }; scene.add(g); return g; }
  const boys = cut('game-e4-boys', 1.75, 1), tzvi = cut('game-e4-reb-tzvi', 2.1, 733 / 1100);
  /* G-CASE-5 (Meir DEC24 22:16 ET: "kids appear to walk backwards"): every person faces the way he goes.
     Avi and Dov, running away from us, are Dot's back-view run strip (4 cells); its frame steps with the distance they cover, so the
     stride matches the cobbles under them (standing still holds one frame). In the air: the leap from behind. A bump: the laughing
     bounce-back. Only when they stop with the caught note do they turn round to us (a quick turn, never a slide). */
  const sheet = (p, n) => { const t = tex(p); t.repeat.set(1 / n, 1); return new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.08, color: 0xf2e8da, side: THREE.DoubleSide }); };
  const POSE = { run: sheet('game-e4-boys-run', 4), leap: cutM('game-e4-boys-leap'), bump: cutM('game-e4-boys-bump'), front: cutM('game-e4-boys') };
  const STRIDE = 0.8;   /* metres a frame: 4 frames = one full stride (about 3.2 m at a run) */
  const boy$ = { pose: 'run', frame: 0, dist: 0, turn: 0, front: false, frames: 0 };
  boys.userData.fig.material = POSE.run;
  function boysPose(dt) { const f = boys.userData.fig;
    const want = boy$.front ? 'front' : run.stumble > 0 ? 'bump' : ST.air && ST.y > 0.3 ? 'leap' : 'run';
    if (want !== boy$.pose) { const turning = (want === 'front') !== (boy$.pose === 'front');
      if (turning && !calm()) { boy$.turn = Math.min(1, boy$.turn + dt * 7); f.scale.x = Math.max(0.05, 1 - boy$.turn); if (boy$.turn < 1) return; }
      boy$.pose = want; boy$.turn = 0; f.material = POSE[want]; }
    if (f.scale.x < 1) f.scale.x = Math.min(1, f.scale.x + dt * 7);
    if (want === 'run') { boy$.dist += run.v * dt; const fr = run.v > 0.3 ? Math.floor(boy$.dist / STRIDE) % 4 : boy$.frame;
      if (fr !== boy$.frame) { boy$.frame = fr; boy$.frames++; } POSE.run.map.offset.x = boy$.frame / 4; } }
  /* Reb Tzvi has no back-view painting yet (art order CASE-RUN-2), so he never runs down the street with them (he would run backwards).
     He waits ahead by a lantern, facing the boys as they run up to him, and once they pass he cuts through an alley and runs in from
     the side ahead of them: Dot's side-view run strip, facing the way he runs. */
  const tzSide = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.3), sheet('game-e4-tzvi-run', 2)); tzSide.geometry.translate(0, 1.15, 0); tzSide.visible = false; tzvi.add(tzSide);
  const tz$ = { mode: 'wait', x: -4.3, z: -18, t: 0, vz: 0, vx: 0, dist: 0, gone: 0, backwards: 0 };
  function tzviTick(dt) { const px = tz$.x, pz = tz$.z;
    if (tz$.mode === 'wait' && tz$.z > run.z + 4) { tz$.mode = 'gone'; tz$.gone = 0; }   /* the boys passed him: he is behind the camera */
    if (tz$.mode === 'gone') { tz$.gone += dt; if (tz$.gone > 1.2 && run.catching < 0) { tz$.mode = 'in'; tz$.z = run.z - 24 - Math.random() * 6; tz$.x = -9.2; tz$.dist = 0; tz$.vx = tz$.vz = 0; tzvi.visible = false; return; } }   /* he appears off the walk, in the alley: this frame is a jump in place, not a move */
    if (tz$.mode === 'in') { tz$.x = Math.min(-4.3, tz$.x + dt * 5.5); tz$.dist += dt * 5.5; if (tz$.x >= -4.3) { tz$.mode = 'wait'; tz$.t = 0; } }
    if (tz$.mode === 'wait') tz$.t += dt;
    tz$.vx = (tz$.x - px) / Math.max(dt, 1e-4); tz$.vz = tz$.mode === 'gone' ? 0 : (tz$.z - pz) / Math.max(dt, 1e-4);
    const side = tz$.mode === 'in', fig = tzvi.userData.fig; tzSide.visible = side; fig.visible = !side; tzvi.visible = tz$.mode !== 'gone';
    if (side) { tzSide.material.map.offset.x = (Math.floor(tz$.dist / 0.7) % 2) / 2; tzSide.scale.x = tz$.vx >= 0 ? 1 : -1; }   /* the painting runs to the right */
    else fig.rotation.z = tz$.mode === 'wait' ? Math.sin(tz$.t * 5) * 0.04 * (calm() ? 0 : 1) : 0;   /* a small wave as they come */
    tzvi.position.set(tz$.x, side ? Math.abs(Math.sin(tz$.dist * 4.5)) * 0.08 : 0, tz$.z);
    if (!side && tz$.mode === 'wait' && Math.abs(tz$.vz) > 0.01) tz$.backwards++; }   /* the check: a front-facing Reb Tzvi never moves along the street */
  /* the place at the end of the street (G-CASE-5, catalog 027 moving landmarks + 002 world-linked progress): the chapter's place stands
     where the street ends, far off in the dusk; every right note brings it nearer, and the catch is made at its door. */
  const placeG = new THREE.Group(); scene.add(placeG); const pl$ = { d: 95, td: 95, ch: '' };
  const darkM = new THREE.MeshStandardMaterial({ color: 0x4a3d48, roughness: 0.9, fog: false });   /* the landmark keeps its colour through the dusk haze (like the sky), so he sees where the trail leads */
  const farM = pic => mats['far:' + pic] = mats['far:' + pic] || new THREE.MeshBasicMaterial({ map: tex(pic), transparent: true, alphaTest: 0.08, color: 0xd8cec4, side: THREE.DoubleSide, fog: false });
  function front(pic, w, z) { const h = w / 1.5, t = tex(pic), g = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 5), darkM); b.position.set(0, h / 2, z - 2.6); g.add(b);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.32, roughness: 0.9, fog: false })); f.position.set(0, h / 2, z); g.add(f); placeG.add(g); }
  function prop(pic, h, a, x, z) { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(h * a, h), farM(pic)); m.geometry.translate(0, h / 2, 0); g.add(m); g.position.set(x, 0, z); placeG.add(g); }
  const PLACE = {
    c1: () => { [[-2.6, 0], [2.6, 0], [0, -3]].forEach(s => prop('game-e4-stall', 2.6, 1100 / 733, s[0], s[1])); front('game-e4-housefront-3', 9, -8); },
    c2: () => front('game-e4-front-post', 10.5, 0), c3: () => front('game-e4-front-herald', 10.5, 0), c4: () => front('game-e4-front-townhall', 11, 0), c5: () => front('game-e4-front-print', 10.5, 0),
    c6: () => { if (shulS) { const o = shulS.clone(true); o.scale.setScalar(2.2); o.position.z = -6; o.traverse(m => { if (m.isMesh && m.material) { m.material = m.material.clone(); m.material.fog = false; } }); placeG.add(o); } else front('game-e4-housefront-1', 9, 0); prop('game-e4-reb-ephraim', 2.05, 733 / 1100, 2.6, 1); },
    c7: () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 17), new THREE.MeshBasicMaterial({ map: tex('game-e4-bridge'), transparent: true, alphaTest: 0.02, fog: false })); m.position.set(0, 6.5, -6); placeG.add(m); }
  };
  let witness = null;
  function setPlace(ch) { if (witness) { placeG.remove(witness); witness = null; } if (pl$.ch === ch) return; pl$.ch = ch; while (placeG.children.length) placeG.remove(placeG.children[0]); (PLACE[ch] || PLACE.c1)(); }
  /* the witness (W.visit, the second case note) steps out of the place they are running to and waits at its door, facing them: the clue
     trail now leads somewhere they can see (G-CASE-5; before, the chase dropped the witness). /pics/game-e4-clerk.webp */
  function visitAt(name, aspect, h) { if (witness) { placeG.remove(witness); witness = null; }
    const pic = name.charAt(0) === '/' ? name.slice(6, -5) : 'game-e4-' + name, hh = h || 2.0, g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(hh * (aspect || 733 / 1100), hh), farM(pic));
    m.geometry.translate(0, hh / 2, 0); g.add(m); g.userData.fig = m; g.position.set(-3.4, 0, 1.6); placeG.add(g); witness = g; witness.userData.t = 0; }
  /* the case-note scrap (G-CASE-5, catalog 051 skill-earned visible progress): every case note he earns lands in the street ahead and
     the boys snatch it up as they run over it; only a right answer drops one (W.note), never a dodge or a gate he did not choose */
  const scraps = []; let picked = 0;
  function dropScrap() { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), noteM); m.position.set(ST.x, 0.6, run.z - 14); m.renderOrder = 3; scene.add(m);
    const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 })); h.scale.set(2.4, 2.4, 1); m.add(h);
    scraps.push({ m, t: 0, got: -1 }); }
  function scrapTick(dt) { for (let i = scraps.length - 1; i >= 0; i--) { const s = scraps[i]; s.t += dt;
      if (s.got < 0) { s.m.position.x += (ST.x - s.m.position.x) * Math.min(1, dt * 2); s.m.position.y = 0.6 + Math.sin(s.t * 3) * 0.15; s.m.rotation.set(0, s.t * 2.5, Math.sin(s.t * 4) * 0.3);
        if (s.m.position.z > run.z - 0.6) { s.got = 0; picked++; FX.sparks(v3.set(ST.x, 1.6, run.z), calm() ? 8 : 22, 0xffe08a); on('evidence', picked); } }
      else { s.got += dt; const k = Math.min(1, s.got / 0.6); s.m.position.set(ST.x + k * -1.2, 1.4 + k * 2.4, run.z - 1.5); s.m.scale.setScalar(1 - k * 0.8); if (k >= 1) { scene.remove(s.m); scraps.splice(i, 1); } } } }
  const noteM = new THREE.MeshStandardMaterial({ map: tex('game-e4-note'), emissive: 0xffffff, emissiveIntensity: 0.4, transparent: true, alphaTest: 0.05 }); noteM.emissiveMap = noteM.map;
  const note = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), noteM); note.renderOrder = 3; scene.add(note);
  const gullUp = cutM('game-harbour-gull-up'), gullDn = cutM('game-harbour-gull-down'), gull = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), gullUp); gull.visible = false; scene.add(gull);

  /* ---------- the runner ---------- */
  const ST = GFX.steer({ lanes: LANES, lane: 1, slide: 12, jumpV: 9.4, gravity: 24, onLand: () => { FX.dust(new THREE.Vector3(ST.x, 0.1, run.z), 8); on('land'); } });
  const cam = GFX.chaseCam(camera, { back: 6.4, up: 2.9, look: 12, lookUp: 1.9, fov: 54, portraitBack: 0.8, portraitUp: 0.5 });
  const Q = GFX.quality(renderer, { key: 'case-chase', max: 2 });
  const FX = GFX.fx(scene, camera, Q); FX.night = true;
  const box = document.createElement('div'); box.className = 'cf-gl'; document.body.appendChild(box);
  const LB = GFX.labels(camera, box, { ref: 11, minPx: 54 });
  const MET = GFX.meter();

  const run = { z: 0, v: 0, want: 0, base: 6.5, streak: 0, dash: 0, stumble: 0, jog: false, gap: 15, tgap: 15, gust: 0, catching: -1, done: null, dark: 0, darkT: 0,
    hits: 0, jumps: 0, near: 0, dodges: 0, gates: 0, shortcuts: 0, wait: false, t: 0, on: false, ch: 'c1', cardKeys: false, sayAt: 0 };
  let obs = [], gates = null, section = null, shortcut = null, lastPlan = '', lit = 0;

  /* ---------- the street sections between notes: things to dodge and leap, harder as the run goes on ---------- */
  function spawn(kind, lane, z, flip) { const K = KINDS[kind], g = cut(K.pic, K.h, K.a); g.position.set(LANES[lane], 0, z); if (flip) g.userData.fig.scale.x = -1;
    const o = { g, kind, K, lane, z, x: LANES[lane], vx: 0, done: false, knock: 0, t: Math.random() * 6 };
    if (K.move === 'scurry') o.vx = (lane === 0 ? 1 : lane === 2 ? -1 : (Math.random() < 0.5 ? -1 : 1)) * 0.9;
    if (K.move === 'cross') o.vx = (lane === 0 ? 1 : -1) * 0.55;
    if (o.vx) g.userData.fig.scale.x = o.vx < 0 ? -1 : 1;   /* the painted critters face right: turn them to face the way they go */
    obs.push(o); return o; }
  /* patterns: one thing, two side by side (the free lane is the way), a wall he must leap, a zig-zag */
  function plan(d) {
    const mix = MIX[run.ch] || MIX.c1, pick = jump => { const k = mix.filter(x => jump == null || KINDS[x].jump === jump); return k[Math.floor(Math.random() * k.length)] || 'basket'; };
    const P = d < 0.25 ? ['one', 'one', 'pair'] : d < 0.6 ? ['one', 'pair', 'zig', 'leap'] : ['pair', 'zig', 'leap', 'leap', 'zig'];
    let p; do { p = P[Math.floor(Math.random() * P.length)]; } while (p === lastPlan && P.length > 1 && Math.random() < 0.7); lastPlan = p;
    const z0 = run.z - 30, out = [], free = Math.floor(Math.random() * 3);
    if (p === 'one') out.push([pick(), ST.lane, z0]);   /* right where he is: he must move or jump */
    if (p === 'pair') [0, 1, 2].filter(l => l !== free).forEach(l => out.push([pick(), l, z0]));
    if (p === 'zig') { const a = Math.floor(Math.random() * 3); out.push([pick(), a, z0]); out.push([pick(), (a + 1 + Math.floor(Math.random() * 2)) % 3, z0 - 9]); if (d > 0.5) out.push([pick(), a, z0 - 18]); }
    if (p === 'leap') { [0, 1, 2].forEach(l => out.push([l === free ? pick(true) : pick(), l, z0])); }   /* one lane low enough to leap; the others he cannot */
    out.forEach(o => spawn(o[0], o[1], o[2], Math.random() < 0.5));
    return Math.min(...out.map(o => o[2]));
  }
  function startSection(done, opt = {}) {
    clearGates(); run.jog = false; run.wait = false;
    const d = Math.min(1, (opt.d != null ? opt.d : 0)), last = opt.none ? run.z - 14 : plan(d);
    /* a streak of 3 or more brings a golden shortcut arch in one lane: run through it for a big dash (never needed, never a judge) */
    if (!opt.none && run.streak >= 3 && Math.random() < 0.55 && gateS) { const l = Math.floor(Math.random() * 3), z = last - 7, g = gateS.clone(true); fitGate(g); g.position.set(LANES[l], 0, z);
      g.traverse(m => { if (m.isMesh && m.material) { m.material = m.material.clone(); m.material.emissive = new THREE.Color(0xffb020); m.material.emissiveIntensity = 0.55; } }); scene.add(g);
      shortcut = { g, l, z, done: false }; on('shortcut'); }
    section = { end: (shortcut ? shortcut.z : last) - 5, done };
  }
  function fitGate(g) { const b = new THREE.Box3().setFromObject(g), s = b.getSize(new THREE.Vector3()); const k = 2.0 / Math.max(0.1, s.x); g.scale.setScalar(k); return s.y * k; }

  /* ---------- the answer gates ---------- */
  function clearGates() { if (gates) { gates.list.forEach(x => { scene.remove(x.g); LB.drop(x.lab); }); gates = null; } }
  function makeGates(tiles, onPass) {
    clearGates(); run.jog = false; run.wait = false;
    const z = run.z - 26, list = tiles.slice(0, 3).map((t, i) => {
      const g = gateS ? gateS.clone(true) : new THREE.Group(); const h = gateS ? fitGate(g) : 2.6; g.position.set(LANES[i], 0, z); scene.add(g);
      const lab = document.createElement('button'); lab.type = 'button'; lab.className = 'cf-gate'; lab.dataset.lane = i; lab.textContent = t === 'No mark' ? 'No mark' : t;
      lab.setAttribute('aria-label', 'Run through: ' + t); lab.onclick = (e) => { e.stopPropagation(); pick(i); };
      const it = LB.pin(lab, new THREE.Vector3(LANES[i], h * 0.55, z), { tap: true, row: 'g', minPx: 54 }); return { g, lab: it, h };
    });
    gates = { z, list, onPass, armed: false, passed: false, t0: run.t };
  }
  function pick(i) { if (!gates || gates.passed) return; ST.to(i); gates.armed = true; run.wait = false; on('steer'); }
  function gateResult(ok, lane, right) {
    if (!gates) return; const G = gates.list;
    G.forEach((x, i) => { x.lab.el.classList.toggle('ok', i === right); x.lab.el.classList.toggle('no', !ok && i === lane); });
    if (ok) { const x = G[lane]; FX.sparks(new THREE.Vector3(LANES[lane], 2.4, gates.z - 4), 16, 0xffe08a); x.g.userData.open = 1; dash(1.2); }
    else { run.stumble = 1.4; run.v = -1.2; cam.shake(0.5); FX.dust(new THREE.Vector3(ST.x, 0.6, gates.z + 0.6), 14); on('bonk');
      const my = gates; setTimeout(() => { if (gates === my) my.list.forEach(x => { x.g.userData.open = x.g.userData.open || 0.01; }); }, 1300); }   /* the right gate glows, then they all sink so the street is clear again */
  }

  /* ---------- actions the game calls ---------- */
  function dash(k = 1) { run.dash = Math.max(run.dash, 1.3 * k); FX.sparks(new THREE.Vector3(ST.x, 1.0, run.z - 1), calm() ? 6 : 14, 0xfff1b0); }
  function lightNext() { const ahead = lamps.filter(L => L.g.position.z < run.z - 2 && L.want === 0).sort((a, b) => b.g.position.z - a.g.position.z)[0]; lit++;
    if (ahead) { ahead.want = 1; FX.sparks(new THREE.Vector3(ahead.g.position.x, 3.2, ahead.g.position.z), 16); } }
  /* the runaway note: total notes left decide how far ahead it flutters; a gust lifts it further */
  function closeIn(left, total) { if (run.catching >= 0) return; run.tgap = Math.max(2.5, 2.5 + 13 * Math.max(0, left) / Math.max(1, total)); pl$.td = 55 + 40 * Math.max(0, left) / Math.max(1, total); }
  function gust() { if (run.catching >= 0) return; run.tgap = Math.min(18, run.tgap + 3); run.gust = 1.6; if (!calm() && Math.random() < 0.6) gullBy(); on('gust'); }
  function gullBy() { gull.visible = true; gull.userData.t = 0; }
  function catchNote(done) { run.catching = 0; run.done = done; on('catch'); }

  /* ---------- input: keys, swipe, tap a side of the street ---------- */
  const inp = GFX.input({ el: renderer.domElement, tapHalves: true,
    left() { if (!run.on || run.cardKeys) return; if (ST.left()) { if (gates) { gates.armed = true; run.wait = false; } on('steer'); } },
    right() { if (!run.on || run.cardKeys) return; if (ST.right()) { if (gates) { gates.armed = true; run.wait = false; } on('steer'); } },
    jump() { if (!run.on) return; if (gates && !gates.armed) { gates.armed = true; run.wait = false; on('go'); return; } if (ST.jump()) { run.jumps++; on('jump'); } } });

  /* ---------- the frame ---------- */
  const v3 = new THREE.Vector3();
  function say(kind) { const K = KINDS[kind]; if (!K || run.t - run.sayAt < 3.5) return; run.sayAt = run.t; on('say', K.say[Math.floor(Math.random() * K.say.length)]); }
  function tick(raw) {
    const dt = Math.min(raw, 0.05); run.t += dt; MET.tick(); Q.tick(raw);
    const still = calm();
    /* speed: the base run, faster with his streak, a dash after a right answer; a jog while he reads; a stop before a gate he has not chosen */
    let want = run.base + Math.min(4, run.streak * 0.45) + run.dash * 7;
    if (run.jog) want = 2.4;
    if (gates && !gates.passed) { const d = run.z - gates.z;
      if (!gates.armed) { if (d < 9) want = Math.min(want, Math.max(0, (d - 3.6) * 1.6)); if (d < 4 && !run.wait) { run.wait = true; on('wait'); } }
      else want = Math.max(want, 15); }   /* G-CASE-3 playtest: once he has chosen, they sprint to the gate, so his answer is judged in about 1.5 s, not 3-4 s of plain running */
    if (run.catching >= 0) want = 9;
    if (!run.on) want = 0;
    if (run.stumble > 0) { run.stumble -= dt; want *= 0.3; }
    run.v += (want - run.v) * Math.min(1, dt * (run.v < want ? 2.6 : 5)); run.dash = Math.max(0, run.dash - dt * 0.9);
    run.z -= run.v * dt; ST.tick(dt, 0);
    /* the boys: bob with the stride, lean into a turn, hop in the air */
    const stride = run.v > 0.5 ? Math.abs(Math.sin(run.t * (6 + run.v * 0.55))) : 0;
    boys.position.set(ST.x, ST.y + stride * 0.12, run.z); boys.userData.fig.rotation.z = -ST.lean * 0.18 + (run.stumble > 0 ? Math.sin(run.t * 30) * 0.12 : 0);
    boys.userData.sh.scale.setScalar(1 - Math.min(0.6, ST.y * 0.3));
    boysPose(dt); tzviTick(dt); scrapTick(dt);
    /* the place: nearer with every right note; at the catch they run up to its door */
    if (run.catching >= 0) pl$.td = 12; pl$.d += (pl$.td - pl$.d) * Math.min(1, dt * (run.catching >= 0 ? 3.2 : 0.6)); placeG.position.z = run.z - pl$.d;
    /* the treadmill: the road, the walks and the field follow him; houses and lanterns are moved ahead as he passes them */
    const base = Math.round(run.z / TILE) * TILE; road.position.z = base - SPAN / 2 + 14; walks.forEach(w => w.position.z = Math.round(run.z / 2.6) * 2.6 - SPAN / 2 + 14);
    field.position.z = run.z - SPAN / 2 + 10; field.material.map.offset.y = -run.z / (SPAN + 40) * 30 % 1;
    houses.forEach(h => { let z = -h.userData.k * HOUSE; while (z > run.z + 14) z -= NH * HOUSE; while (z < run.z + 14 - NH * HOUSE) z += NH * HOUSE; h.position.z = z; });
    let near = null;
    lamps.forEach(L => { const pz = L.g.position.z; let z = -L.k * LAMP - 4; while (z > run.z + 14) z -= NL * LAMP; while (z < run.z + 14 - NL * LAMP) z += NL * LAMP;
      if (Math.abs(z - pz) > NL * LAMP * 0.5 && pz !== 0) { L.want = 0; L.on = 0; }   /* a lantern moved round to the front starts dark */
      L.g.position.z = z; L.on += (L.want - L.on) * Math.min(1, dt * 3); L.halo.material.opacity = L.on * 0.9; L.halo.scale.setScalar(2.2 + L.on * 0.7);
      L.g.traverse(m => { if (m.isMesh && m.material && m.material.emissive) m.material.emissiveIntensity = L.on * 2.4; });
      if (L.on > 0.2 && (!near || Math.abs(z - run.z) < Math.abs(near.g.position.z - run.z))) near = L; });
    if (near) { lampLight.position.set(near.g.position.x, 3.1, near.g.position.z); lampLight.intensity = 8 * near.on; } else lampLight.intensity = 0;
    /* things in the street: they move, and each one is a dodge, a leap or a comic bump as he reaches it */
    for (let i = obs.length - 1; i >= 0; i--) { const o = obs[i]; o.t += dt;
      if (o.knock > 0) { o.knock += dt; o.g.position.x += o.kx * dt * 6; o.g.position.y += (3 - o.knock * 9) * dt; o.g.userData.fig.rotation.z += dt * 6 * Math.sign(o.kx); if (o.knock > 1.2) { scene.remove(o.g); obs.splice(i, 1); } continue; }
      if (o.vx && !still) { o.x += o.vx * dt; if (o.x > 3.0 || o.x < -3.0) { o.vx = -o.vx; o.g.userData.fig.scale.x *= -1; } o.g.position.x = o.x; }
      if (o.K.move === 'chew') o.g.userData.fig.rotation.z = Math.sin(o.t * 2) * 0.03;
      if (!o.done && o.g.position.z > run.z - 0.5) { o.done = true; const dx = Math.abs(o.g.position.x - ST.x);
        if (dx < 1.15) { if (o.K.jump && ST.y > o.K.h * 0.55) { FX.sparks(v3.set(ST.x, o.K.h + 0.4, run.z), 12, 0xffe9a8); on('over', o.kind); }
          else { run.hits++; run.stumble = 0.9; cam.shake(0.45); FX.dust(v3.set(o.g.position.x, 0.5, o.g.position.z), 16); o.knock = 0.01; o.kx = o.g.position.x >= ST.x ? 1 : -1; on('hit', o.kind); say(o.kind); } }
        else if (dx < 2.6) { run.dodges++; if (dx < 1.8) { run.near++; on('near', o.kind); } } }
      if (o.g.position.z > run.z + 12) { scene.remove(o.g); obs.splice(i, 1); } }
    /* the shortcut arch */
    if (shortcut && !shortcut.done && shortcut.z > run.z - 0.5) { shortcut.done = true; if (ST.lane === shortcut.l) { run.shortcuts++; dash(1.8); run.tgap = Math.max(2.5, run.tgap - 1.5); FX.fireworks(v3.set(0, 4, run.z - 16), still ? 1 : 2); on('shortcutTaken'); } }
    if (shortcut && shortcut.z > run.z + 12) { scene.remove(shortcut.g); shortcut = null; }
    /* the gates: the lane he is in as he runs through is his answer */
    if (gates && !gates.passed && run.z <= gates.z + 0.4) { gates.passed = true; run.gates++; const lane = ST.lane; gates.onPass(lane); }
    if (gates) gates.list.forEach(x => { if (x.g.userData.open) { x.g.userData.open += dt; x.g.position.y = -Math.min(3.5, x.g.userData.open * 4); } });
    if (gates && gates.passed && gates.z > run.z + 10) clearGates();
    /* a section ends when he has passed its last thing */
    if (section && run.z < section.end) { const d = section.done; section = null; if (d) d(); }
    /* the runaway note, fluttering ahead; caught at the end of the run */
    run.gap += (run.tgap - run.gap) * Math.min(1, dt * 1.6); run.gust = Math.max(0, run.gust - dt * 0.9);
    const wob = still ? 0.3 : 1, g = run.gust;
    if (run.catching >= 0) { run.catching += dt; const k = Math.min(1, run.catching / 1.1), e = 1 - Math.pow(1 - k, 3);
      note.position.set(note.position.x * (1 - e), 2.2 + Math.sin(k * Math.PI) * 0.8, run.z - run.gap * (1 - e) - 2.2 * e); note.rotation.set(0, 0, k * Math.PI * 4); note.scale.setScalar(1 + e * 0.3);
      if (k >= 1 && run.done) { FX.sparks(note.position, 26, 0xffe9a8); FX.fireworks(v3.set(0, 4, run.z - 14), still ? 1 : 4); const d = run.done; run.done = null; setTimeout(d, 900); } }
    else { note.position.set(Math.sin(run.t * 1.3) * 1.6 * wob + Math.sin(run.t * 7) * g * 0.6, 2.6 + Math.sin(run.t * 2.4) * 0.35 * wob + g * 1.3, run.z - run.gap - g);
      note.rotation.set(Math.sin(run.t * 3.1) * 0.5 * wob, Math.sin(run.t * 1.7) * 0.7, Math.sin(run.t * 4.3) * 0.4 * wob + Math.sin(run.t * 6) * g * 0.8); note.scale.setScalar(1); }
    /* the gull swoops at the note in a gust (it never gets it) */
    if (gull.visible) { gull.userData.t += dt; const k = gull.userData.t / 2.2; gull.material = Math.sin(run.t * 14) > 0 ? gullUp : gullDn;
      gull.position.set(-9 + k * 18, 4.5 - Math.sin(k * Math.PI) * 1.6, note.position.z - 1); gull.lookAt(camera.position); if (k >= 1) gull.visible = false; }
    /* the big clue: the street darkens */
    run.dark += (run.darkT - run.dark) * Math.min(1, dt * 1.5); hemi.intensity = 1.35 * (1 - 0.55 * run.dark); sun.intensity = 1.2 * (1 - 0.5 * run.dark); sky.material.color.setScalar(1 - 0.55 * run.dark);
    scene.fog.near = 30 - 16 * run.dark; scene.fog.far = 120 - 60 * run.dark;
    /* faces turn to the camera; the camera chases */
    [boys, tzvi].concat(obs.map(o => o.g)).forEach(g => { g.userData.fig.rotation.y = Math.atan2(camera.position.x - g.position.x, camera.position.z - g.position.z); });
    tzSide.rotation.y = tzvi.userData.fig.rotation.y;
    if (witness) { witness.userData.t += dt; witness.userData.fig.rotation.y = Math.atan2(camera.position.x - (placeG.position.x - 3.4), camera.position.z - (placeG.position.z + 1.6)); witness.userData.fig.rotation.z = calm() ? 0 : Math.sin(witness.userData.t * 4) * 0.035; }
    if (run.catching > 0.7) boy$.front = true;   /* note in hand: they stop and turn round to us */
    cam.update(dt, { x: ST.x * 0.55, y: ST.y, ground: 0, z: run.z, lean: ST.lean, speed: Math.min(1, run.v / 14), streak: Math.min(1, run.streak / 10), air: ST.air });
    /* a tall phone: the kit widens the view to keep both side lanes in; here the lanes are close, so a narrower view keeps the boys big */
    if (camera.aspect < 0.9) { const f = 64 + (0.9 - camera.aspect) * 20; if (Math.abs(camera.fov - f) > 0.01) { camera.fov = f; camera.updateProjectionMatrix(); } }
    sky.position.copy(camera.position); FX.viewHeight(renderer.domElement.clientHeight || innerHeight); FX.tick(dt); LB.update();
  }
  function resize() { const c = renderer.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  addEventListener('resize', () => { if (run.on) resize(); });

  const api = {
    scene, camera, tick, resize,
    get on() { return run.on; },
    /* begin a run at a place: they start running; the first stretch teaches the moves */
    begin(ch) { run.ch = ch || 'c1'; run.on = true; run.z = 0; run.v = 0; run.streak = 0; run.tgap = run.gap = 15; run.catching = -1; run.darkT = 0; run.dark = 0; lit = 0; run.hits = run.jumps = run.near = run.dodges = run.gates = run.shortcuts = 0;
      obs.forEach(o => scene.remove(o.g)); obs = []; clearGates(); if (shortcut) { scene.remove(shortcut.g); shortcut = null; } lamps.forEach(L => { L.want = 0; L.on = 0; }); ST.to(1); ST.x = 0; cam.snap(); box.hidden = false; resize();
      boy$.front = false; boy$.pose = 'run'; boy$.turn = 0; boys.userData.fig.material = POSE.run; boys.userData.fig.scale.x = 1; boy$.frames = 0; boy$.dist = 0;
      tz$.mode = 'wait'; tz$.x = -4.3; tz$.z = -16; tz$.backwards = 0; scraps.forEach(x => scene.remove(x.m)); scraps.length = 0; picked = 0; setPlace(run.ch); pl$.d = pl$.td = 95; },
    end() { run.on = false; run.cardKeys = false; clearGates(); obs.forEach(o => scene.remove(o.g)); obs = []; section = null; box.hidden = true; },
    section(done, d) { startSection(done, { d }); },
    calmStretch(done) { startSection(done, { none: true }); },
    gates: makeGates, pick, gateResult, clearGates,
    jog(v) { run.jog = !!v; },
    cardKeys(v) { run.cardKeys = !!v; },
    /* the town's world API (game.js calls these through its W): the chase answers them while it runs */
    light(n) { if (n > lit) lightNext(); }, lit() { return lit; },
    pace(streak) { run.streak = streak || 0; }, zoom(f) { if (f) dash(0.8); }, zooming() { return false; },
    trick() { const n = ['Leap!', 'Hop!', 'Up and over!', 'Whee!'][Math.floor(Math.random() * 4)]; if (!ST.air) ST.jump(7); return n; },
    note() { FX.sparks(v3.set(ST.x, 2.2, run.z - 2), 18, 0xffe08a); dropScrap(); }, visit: visitAt, cheer() { if (!ST.air) ST.jump(6); }, talk() {}, flicker() {},
    miss() { run.stumble = Math.max(run.stumble, 0.6); cam.shake(0.3); gust(); },
    fireworks(n) { FX.fireworks(v3.set(0, 4, run.z - 18), calm() ? 1 : (n || 2)); }, fxLive() { return FX.live; },
    chase(v) { if (v) { gust(); run.tgap = Math.min(18, run.tgap + 2); } }, chaseTo(left, total) { closeIn(left, total); }, gust, chasing() { return run.catching >= 0 ? 'catch' : +run.tgap.toFixed(2); }, catchNote,
    dark(k) { run.darkT = k || 0; }, darkness() { return run.dark; }, dash,
    fps() { return MET.fps; }, meter() { return Object.assign(MET.report(), { q: Q.q }); },
    state() { return { z: +run.z.toFixed(2), v: +run.v.toFixed(2), lane: ST.lane, x: +ST.x.toFixed(2), y: +ST.y.toFixed(2), air: ST.air, jog: run.jog, wait: run.wait, gap: +run.gap.toFixed(2), tgap: +run.tgap.toFixed(2),
      gates: gates ? { z: gates.z, armed: gates.armed, passed: gates.passed, labels: gates.list.map(x => x.lab.el.textContent) } : null, section: !!section, obs: obs.filter(o => !o.done).map(o => ({ kind: o.kind, lane: o.lane, z: +o.g.position.z.toFixed(1), x: +o.g.position.x.toFixed(2) })),
      hits: run.hits, jumps: run.jumps, near: run.near, dodges: run.dodges, gatesRun: run.gates, shortcuts: run.shortcuts, shortcut: shortcut ? { lane: shortcut.l, z: shortcut.z } : null, lit, dark: +run.dark.toFixed(2), catching: run.catching, q: Q.q, fps: MET.fps,
      boys: { pose: boy$.pose, frame: boy$.frame, frames: boy$.frames, dist: +boy$.dist.toFixed(1), scaleX: +boys.userData.fig.scale.x.toFixed(2) }, tzvi: { mode: tz$.mode, vz: +tz$.vz.toFixed(2), vx: +tz$.vx.toFixed(2), backwards: tz$.backwards }, place: { ch: pl$.ch, d: +pl$.d.toFixed(1), witness: !!witness }, scraps: scraps.length, picked }; }
  };
  return api;
}
