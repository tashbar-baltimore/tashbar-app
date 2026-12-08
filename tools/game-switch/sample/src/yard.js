/* The Switch Yard, gate 2 sample (games master prompt 2.0, gate 2; board row G-E3; design docs/games/designs/G-E3.md).
   One scene, finished: The Morning Line, level N2 (LANG.GRAM.L01.02 Action Words), 8 cars. Built only on the kit:
   TLStage (the world: painted surfaces, one sun, the gold morning sky), TLVoice (the sentence is read first; the car reaches the switch,
   and the levers wake, no sooner than TLVoice.answerAt: B5), TLK (the levers are the button kit's quiet tiles, keys 1 and 2; sounds from
   the shared library). The scene moves into src/GameSwitchUI.html at gate 3 (its flat 2D yard stays the flat version).
   Review 1 (2026-12-08, look 2) rebuilt it: the yard runs AWAY from the boy, and each track leads into its own train (the Naming train on
   the left, the Action train on the right), so the sorting builds the two trains; the car rolls on into its own wagon, no hop back over
   the yard. Items shuffled with never more than two of one track in a row. Kid words on the levers (Naming word, Action word, as the
   lesson says). WHY names the doer ("barked tells what the dog did."). The station clock stands where he sees it.
   Reb Yona, the stationmaster, is the shared game-guide picture until GAME-E3-1 arrives. No text inside any picture; the only words in
   the world are the answer plates. No domes, spires or crosses in the Golden City. */
(function () {
  'use strict';
  var BANK = [   /* level N2, straight from src/GameSwitch.js */
    ['The dog *barked* at me.', 'Verb'], ['The *cat* sat down.', 'Noun'], ['Dovid *kicked* the ball.', 'Verb'], ['I see a big *tree*.', 'Noun'],
    ['Ima *baked* a cake.', 'Verb'], ['The *bus* is late.', 'Noun'], ['The frog *hopped* away.', 'Verb'], ['My *coat* is blue.', 'Noun'],
    ['Zeidy *told* a story.', 'Verb'], ['The *gate* is open.', 'Noun'], ['We *walked* to shul.', 'Verb'], ['Look at the *moon*!', 'Noun'],
    ['The bird *sang* a song.', 'Verb'], ['The *cup* is on the table.', 'Noun'], ['Tatty *drove* the car.', 'Verb'], ['A *bee* is on the flower.', 'Noun']
  ];
  var TRACKS = ['Noun', 'Verb'], NAME = { Noun: 'Naming word', Verb: 'Action word' }, COL = { Noun: '#2f6fd0', Verb: '#d9661f' };
  var PAST = /ed$|^(ate|ran|sang|drove|told|slept|read|swam|sat|saw|went)$/;
  var GOAL = 8, SLOTS_EACH = 6, FONT = "'Trebuchet MS', system-ui, sans-serif";
  var $ = function (s) { return document.querySelector(s); };
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function lit(s) { var m = /\*([^*]+)\*/.exec(s); return m ? m[1] : ''; }
  function plain(s) { return s.replace(/\*/g, ''); }
  function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function easeOut(t) { t = Math.max(0, Math.min(1, t)); return 1 - (1 - t) * (1 - t); }
  function easeIn(t) { t = Math.max(0, Math.min(1, t)); return t * t; }
  /* WHY, naming the doer: "barked tells what the dog did." / "cat is a naming word: it names a thing." */
  function why(it) {
    var w = lit(it[0]);
    if (it[1] === 'Noun') return '*' + w + '* is a naming word. It names a person, a place or a thing.';
    var who = it[0].split('*')[0].trim().replace(/^The /, 'the ').replace(/^A /, 'a ').replace(/^My /, 'my ').replace(/^I$/, 'I') || 'someone';
    return '*' + w + '* is an action word. It tells what ' + who + ' ' + (PAST.test(w) ? 'did' : 'does') + '.';
  }
  /* shuffled, never more than two of one track in a row (review 1: a strict pattern lets him win without reading) */
  function deal() {
    for (var tries = 0; tries < 200; tries++) {
      var a = BANK.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
      var ok = true; for (var k = 2; k < a.length; k++) if (a[k][1] === a[k - 1][1] && a[k][1] === a[k - 2][1]) { ok = false; break; }
      var alt = 0; for (k = 1; k < a.length; k++) if (a[k][1] !== a[k - 1][1]) alt++;
      if (ok && alt < a.length - 4) return a;   /* and never a strict back-and-forth */
    }
    return BANK.slice();
  }
  var LOG = window.SWITCH_LOG = { answers: [], plates: [], misses: 0, news: [] };

  function start() {
    TLStage.make($('#stage'), { mood: 'gold', fov: 50, reduce: reduce, onSlow: function () { LOG.slow = true; } }).then(function (S) {
      window.SWITCH_STAGE = S;
      if (S.flat) { $('#flatnote').hidden = false; return; }
      paintSky(S);
      build(S);
    });
  }

  /* the painted gold sky (GAME-ART items 21-24) on the kit's dome: the picture's bottom edge sits on the horizon, mirrored round the circle;
     until it loads (or if it cannot), the kit's own gold gradient stays */
  function paintSky(S) {
    var T = S.THREE; if (!T || !S.skyDome) return;
    new T.TextureLoader().load('/pics/game-sky-gold-1.webp', function (t) {
      t.colorSpace = T.SRGBColorSpace; t.wrapS = T.MirroredRepeatWrapping; t.repeat.set(3, 2); t.offset.set(0, -1);
      var m = S.skyDome.material; if (m.map) m.map.dispose(); m.map = t; m.needsUpdate = true;
    });
  }
  function build(S) {
    var T = S.THREE, scene = S.scene, cam = S.camera, tall = innerWidth / innerHeight < 1;
    var GAP = tall ? 2.9 : 3.3;   /* half the distance between the two trains */
    var SW = new T.Vector3(0, 0, 0.6), IN0 = new T.Vector3(0, 0, 30), WAIT = new T.Vector3(0, 0, 2.2);
    var LINE = { Noun: -GAP, Verb: GAP }, Z0 = -3.4, STEP = 2.45;   /* wagon k of a train stands at z = Z0 - k * STEP */
    var m4 = new T.Matrix4(), q = new T.Quaternion(), e3 = new T.Euler(), v1 = new T.Vector3();

    /* ---------- the ground: the yard's ballast, packed earth around it ---------- */
    S.ground('trail', 400, 3);
    var bed = S.mesh(new T.BoxGeometry(GAP * 2 + 4.2, 0.1, 80), 'gravel', 3, 28); bed.position.set(0, 0.03, -12); bed.castShadow = false; scene.add(bed);

    /* ---------- rails and sleepers ---------- */
    var railMat = S.mat('granite', 1, 30, { metal: 0.55, rough: 0.4, tint: '#a8a29a' }), sleepers = [];
    function lay(curve, step) {
      var L = curve.getLength(), n = Math.max(2, Math.round(L / (step || 0.62))), i;
      for (i = 0; i <= n; i++) { var u = i / n, p = curve.getPointAt(u), tg = curve.getTangentAt(u); sleepers.push({ p: p, a: Math.atan2(tg.x, tg.z) }); }
      [-0.5, 0.5].forEach(function (off) {
        var pts = []; for (i = 0; i <= n * 2; i++) { var u2 = i / (n * 2), p2 = curve.getPointAt(u2), t2 = curve.getTangentAt(u2); pts.push(new T.Vector3(p2.x + t2.z * off, 0.2, p2.z - t2.x * off)); }
        var tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n * 2, 0.06, 6, false), railMat); tube.castShadow = true; tube.receiveShadow = true; scene.add(tube);
      });
    }
    function branch(k) {   /* from the switch, a gentle S-bend out to its train's line, then straight on along it */
      var x = LINE[k];
      return [SW.clone(), new T.Vector3(x * 0.18, 0, SW.z - 1.6), new T.Vector3(x * 0.78, 0, SW.z - 3.6), new T.Vector3(x, 0, SW.z - 5.2), new T.Vector3(x, 0, Z0 - SLOTS_EACH * STEP - 8)];
    }
    lay(new T.LineCurve3(IN0, SW));
    TRACKS.forEach(function (k) { lay(new T.CatmullRomCurve3(branch(k), false, 'centripetal')); });
    var sleeperMat = S.mat('wood', 1, 0.25, { tint: '#8a6a4a' });
    var inst = new T.InstancedMesh(new T.BoxGeometry(1.7, 0.14, 0.32), sleeperMat, sleepers.length);
    sleepers.forEach(function (s, i) { e3.set(0, s.a + Math.PI / 2, 0); q.setFromEuler(e3); m4.compose(v1.set(s.p.x, 0.1, s.p.z), q, new T.Vector3(1, 1, 1)); inst.setMatrixAt(i, m4); });
    inst.receiveShadow = true; scene.add(inst);
    /* the route a car takes: in, through the switch, along the branch to its wagon */
    function routeTo(k, zEnd) { var b = branch(k); b[b.length - 1] = new T.Vector3(LINE[k], 0, zEnd); return new T.CatmullRomCurve3([IN0.clone(), WAIT.clone()].concat(b), false, 'centripetal'); }
    function uOf(curve, pt) { var best = 0, bd = 1e9; for (var i = 0; i <= 300; i++) { var p = curve.getPointAt(i / 300), dd = p.distanceToSquared(pt); if (dd < bd) { bd = dd; best = i / 300; } } return best; }

    /* the switch blade, and the signal that shows which way it is set */
    var blade = new T.Group(); blade.position.set(SW.x, 0.24, SW.z + 0.9); scene.add(blade);
    var bl = S.mesh(new T.BoxGeometry(0.12, 0.1, 2.4), 'brass', 1, 1, { metal: 0.6, rough: 0.35 }); bl.position.z = -1.2; blade.add(bl);
    var sig = new T.Group(); sig.position.set(tall ? -1.6 : -2.0, 0, SW.z - 2.6); scene.add(sig);
    var pole = S.mesh(new T.CylinderGeometry(0.08, 0.1, 2.8, 10), 'slate', 1, 2); pole.position.y = 1.4; sig.add(pole);
    var head = S.mesh(new T.BoxGeometry(0.5, 0.7, 0.35), 'slate', 1, 1); head.position.y = 2.9; sig.add(head);
    var lampMat = S.mat('plaster', 1, 1, { tint: '#ffd27a', rough: 0.4 }); lampMat.emissive.set('#ffb02e'); lampMat.emissiveIntensity = 1.2;
    var lamp = new T.Mesh(new T.SphereGeometry(0.15, 16, 10), lampMat); lamp.position.set(0, 2.95, 0.2); sig.add(lamp);

    /* the two levers in the lever frame by the switch, each knob in its train's colour (the words are on the tiles below them) */
    var LEVER = {}, frame = S.mesh(new T.BoxGeometry(tall ? 4.6 : 5.4, 0.4, 0.9), 'wood', 2, 1, { tint: '#8a5a32' }); frame.position.set(0, 0.2, SW.z + 4.4); scene.add(frame);
    TRACKS.forEach(function (k) {
      var lev = new T.Group(); lev.position.set((k === 'Noun' ? -1 : 1) * (tall ? 1.6 : 1.9), 0.4, SW.z + 4.4); scene.add(lev);
      var arm = new T.Group(); lev.add(arm);
      var rod = S.mesh(new T.CylinderGeometry(0.06, 0.06, 1.5, 8), 'brass', 1, 1, { metal: 0.6, rough: 0.35 }); rod.position.y = 0.75; arm.add(rod);
      var knob = new T.Mesh(new T.SphereGeometry(0.17, 14, 10), S.mat('plaster', 1, 1, { tint: COL[k], rough: 0.45 })); knob.position.y = 1.5; arm.add(knob);
      arm.rotation.x = 0.45; LEVER[k] = { g: lev, arm: arm };
    });

    /* ---------- the island platform between the trains, its canopy, the clock ---------- */
    var platW = GAP * 2 - 2.2, plat = S.mesh(new T.BoxGeometry(platW, 0.9, 30), 'stone', platW / 2.5, 12, { tint: '#ffe9c4' }); plat.position.set(0, 0.45, Z0 - 13); scene.add(plat);
    var top = S.mesh(new T.BoxGeometry(platW, 0.08, 30), 'plaster', 2, 12, { tint: '#efdcb8' }); top.position.set(0, 0.92, Z0 - 13); scene.add(top);
    var canopy = S.mesh(new T.BoxGeometry(platW + 1.6, 0.25, 12), 'slate', 2, 6, { tint: '#c8d0da' }); canopy.position.set(0, 4.4, Z0 - 22); scene.add(canopy);
    var postMat = S.mat('brass', 1, 2, { metal: 0.5, rough: 0.4, tint: '#6b5a3a' }), posts = new T.InstancedMesh(new T.CylinderGeometry(0.11, 0.14, 3.5, 10), postMat, 10);
    for (var pi = 0; pi < 5; pi++) [-1, 1].forEach(function (sx, j) { m4.makeTranslation(sx * (platW / 2 - 0.4), 2.65, Z0 - 16.5 - pi * 2.8); posts.setMatrixAt(pi * 2 + j, m4); });
    posts.castShadow = true; scene.add(posts);
    var benchMat = S.mat('wood', 1, 1, { tint: '#9a6a3e' }), bench = new T.InstancedMesh(new T.BoxGeometry(0.5, 0.45, 1.8), benchMat, 3);
    for (var bi = 0; bi < 3; bi++) { m4.makeTranslation(0, 1.15, Z0 - 9 - bi * 4.6); bench.setMatrixAt(bi, m4); } bench.castShadow = true; scene.add(bench);
    /* the station clock on its post at the front of the platform: it is the timetable; a streak makes its hands run */
    var clock = new T.Group(); clock.position.set(0, 3.5, Z0 - 2.4); scene.add(clock);
    var cpost = S.mesh(new T.CylinderGeometry(0.1, 0.13, 3.0, 10), 'slate', 1, 2); cpost.position.y = -1.6; clock.add(cpost);
    var ring = S.mesh(new T.TorusGeometry(0.62, 0.08, 10, 36), 'brass', 1, 1, { metal: 0.7, rough: 0.3 }); clock.add(ring);
    var fc = document.createElement('canvas'); fc.width = fc.height = 256; var fx = fc.getContext('2d'); fx.fillStyle = '#f6efdd'; fx.beginPath(); fx.arc(128, 128, 126, 0, 7); fx.fill();
    fx.strokeStyle = '#3a2a14'; for (var h = 0; h < 12; h++) { var an = h / 12 * Math.PI * 2; fx.lineWidth = h % 3 ? 6 : 12; fx.beginPath(); fx.moveTo(128 + Math.sin(an) * 92, 128 - Math.cos(an) * 92); fx.lineTo(128 + Math.sin(an) * 116, 128 - Math.cos(an) * 116); fx.stroke(); }
    var ft = new T.CanvasTexture(fc); ft.colorSpace = T.SRGBColorSpace;
    var face = new T.Mesh(new T.CircleGeometry(0.6, 36), new T.MeshStandardMaterial({ map: ft, emissive: '#fff4d8', emissiveMap: ft, emissiveIntensity: 0.4, roughness: 0.7 })); face.position.z = 0.03; clock.add(face);
    var handMat = S.mat('slate', 1, 1, { tint: '#2a1c0c', rough: 0.6 });
    var hH = new T.Mesh(new T.BoxGeometry(0.06, 0.36, 0.03), handMat); hH.geometry.translate(0, 0.16, 0); hH.position.z = 0.06; clock.add(hH);
    var hM = new T.Mesh(new T.BoxGeometry(0.04, 0.52, 0.03), handMat); hM.geometry.translate(0, 0.24, 0); hM.position.z = 0.08; clock.add(hM);
    hH.rotation.z = -Math.PI * 2 * (7 / 12); hM.rotation.z = -Math.PI * 2 * (45 / 60);

    /* ---------- the station hall at the far end, and the Golden City around (one instanced set: few draw calls) ---------- */
    var hall = S.mesh(new T.BoxGeometry(26, 7, 5), 'plaster', 6, 1.6, { tint: '#f1d8a8' }); hall.position.set(0, 3.5, -46); scene.add(hall);
    var hallTop = S.mesh(new T.BoxGeometry(27, 0.6, 5.6), 'stone', 10, 0.3, { tint: '#ffe9c4' }); hallTop.position.set(0, 7.2, -46); scene.add(hallTop);
    var gable = S.mesh(new T.BoxGeometry(9, 3.4, 5.2), 'plaster', 2, 1, { tint: '#f1d8a8' }); gable.position.set(0, 8.6, -46); scene.add(gable);
    var archMat = S.mat('slate', 1, 1, { tint: '#4a3a28', rough: 1 });   /* arched openings: a doorway and a half-round top */
    var doorG = new T.BoxGeometry(2.4, 3.4, 0.2), doorTop = new T.CircleGeometry(1.2, 20, 0, Math.PI), arches = new T.InstancedMesh(doorG, archMat, 5), archTops = new T.InstancedMesh(doorTop, archMat, 5);
    for (var ai = 0; ai < 5; ai++) { var ax = (ai - 2) * 4.6; m4.makeTranslation(ax, 1.7, -43.4); arches.setMatrixAt(ai, m4); m4.makeTranslation(ax, 3.4, -43.38); archTops.setMatrixAt(ai, m4); }
    scene.add(arches); scene.add(archTops);
    var seedC = 5; function rc() { seedC = (seedC * 16807) % 2147483647; return seedC / 2147483647; }
    var houseMat = S.mat('plaster', 1, 1, { tint: '#ffffff' }), NH = 70, houses = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), houseMat, NH), TINTS = ['#f4dcae', '#ecd09c', '#f8e6c4', '#e8c896', '#f0d4a4'], col = new T.Color();
    for (var hi = 0; hi < NH; hi++) {
      var side = hi % 2 ? 1 : -1, hx = side * (GAP + 14 + rc() * 50), hz = -34 - rc() * 34, hw = 3 + rc() * 5, hh = 2.5 + rc() * 6, hd = 3 + rc() * 4;
      if (hi > 50) { hx = -50 + rc() * 100; hz = -52 - rc() * 14; }
      m4.compose(v1.set(hx, hh / 2, hz), q.identity(), new T.Vector3(hw, hh, hd)); houses.setMatrixAt(hi, m4); houses.setColorAt(hi, col.set(TINTS[hi % 5]));
    }
    houses.castShadow = true; houses.receiveShadow = true; scene.add(houses);
    /* every house: a stone parapet round its flat roof, and deep-set arched windows on the side he sees (all instanced: 3 draw calls) */
    var capMat = S.mat('stone', 1, 0.25, { tint: '#ffe9c4' }), caps = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), capMat, NH);
    var winMat = S.mat('slate', 1, 1, { tint: '#3a2c1e', rough: 1 }), NW = NH * 2, wins = new T.InstancedMesh(new T.BoxGeometry(0.7, 1.1, 0.12), winMat, NW), hm = new T.Matrix4(), hp = new T.Vector3(), hs = new T.Vector3();
    for (var hj = 0; hj < NH; hj++) { houses.getMatrixAt(hj, hm); hm.decompose(hp, q, hs);
      m4.compose(v1.set(hp.x, hs.y + 0.18, hp.z), q.identity(), new T.Vector3(hs.x + 0.25, 0.36, hs.z + 0.25)); caps.setMatrixAt(hj, m4);
      for (var wk = 0; wk < 2; wk++) { m4.compose(v1.set(hp.x + (wk ? 0.25 : -0.25) * hs.x, Math.min(hs.y - 1, 1.6 + (hs.y > 5 ? 2.2 * wk : 0)), hp.z + hs.z / 2 + 0.04), q.identity(), new T.Vector3(1, 1, 1)); wins.setMatrixAt(hj * 2 + wk, m4); } }
    caps.castShadow = true; scene.add(caps); scene.add(wins);
    var wallMat = S.mat('plaster', 24, 1, { tint: '#e8cc98' }), wall = new T.Mesh(new T.BoxGeometry(240, 10, 2.5), wallMat); wall.position.set(0, 5, -78); wall.receiveShadow = true; scene.add(wall);
    var towerMat = S.mat('plaster', 1, 2, { tint: '#e2c48e' }), NT = 11, towers = new T.InstancedMesh(new T.BoxGeometry(6, 15, 6), towerMat, NT);
    for (var ti = 0; ti < NT; ti++) { m4.makeTranslation((ti - 5) * 20, 7.5, -77); towers.setMatrixAt(ti, m4); } scene.add(towers);
    var cyMat = S.mat('meadow', 1, 3, { tint: '#6a9a52' }), NC = 34, cyGeo = new T.SphereGeometry(0.75, 12, 10); cyGeo.scale(1, 3.6, 1); cyGeo.translate(0, 0, 0);   /* a cypress: a tall, soft spindle, not a cone */
    var cyp = new T.InstancedMesh(cyGeo, cyMat, NC);
    for (var ci = 0; ci < NC; ci++) { var cside = ci % 2 ? 1 : -1; m4.makeTranslation(cside * (GAP + 3.2 + rc() * 3), 2.75, 8 - ci * 2.1 - rc()); cyp.setMatrixAt(ci, m4); } cyp.castShadow = true; scene.add(cyp);
    var hillMat = S.mat('meadow', 8, 2, { tint: '#c4ad7a' });
    [[-140, -170, 100], [0, -190, 120], [140, -170, 100]].forEach(function (hl) { var hill = new T.Mesh(new T.SphereGeometry(hl[2], 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), hillMat); hill.scale.y = 0.3; hill.position.set(hl[0], 0, hl[1]); scene.add(hill); });

    /* Reb Yona, the stationmaster, at the front of the platform by the clock */
    var yona = null, img = new Image(); img.onload = function () { yona = S.cutout(img, 2.2); yona.position.set(tall ? -0.55 : -0.8, 0.92, Z0 - 2.0); scene.add(yona); }; img.src = 'pics/game-guide-flat.webp';

    /* ---------- the two trains: an engine at the far end and SLOTS_EACH open wagons, one train per track ---------- */
    var wheelGeo = new T.CylinderGeometry(0.42, 0.42, 0.16, 18), wheelMat = S.mat('granite', 1, 1, { tint: '#3a3a3a', metal: 0.5, rough: 0.5 }), wheels = [], TRAIN = {}, steam = [];
    var puffTex = (function () { var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
    function puff(pos, color, size, life, up) { var sp = new T.Sprite(new T.SpriteMaterial({ map: puffTex, color: color || '#ffffff', transparent: true, depthWrite: false, opacity: 0.9 })); sp.position.copy(pos); sp.scale.setScalar(size || 0.6); scene.add(sp); steam.push({ s: sp, t: 0, life: life || 1.4, up: up == null ? 1.6 : up, grow: (size || 0.6) * 2.4 }); }
    TRACKS.forEach(function (k) {
      var g = new T.Group(); g.position.set(LINE[k], 0, 0); scene.add(g); var tr = { g: g, slots: [], next: 0 };
      var eng = new T.Group(); eng.position.z = Z0 - SLOTS_EACH * STEP - 2.6; g.add(eng); tr.eng = eng;
      var boiler = S.mesh(new T.CylinderGeometry(0.85, 0.85, 3.6, 20), 'slate', 2, 1, { tint: k === 'Noun' ? '#3d6fa8' : '#b8622a', rough: 0.45, metal: 0.3 }); boiler.rotation.x = Math.PI / 2; boiler.position.set(0, 1.6, -0.6); eng.add(boiler);
      [-1.6, -0.4, 0.8].forEach(function (z) { var band = S.mesh(new T.TorusGeometry(0.86, 0.05, 6, 24), 'brass', 1, 1, { metal: 0.7, rough: 0.3 }); band.position.set(0, 1.6, z); eng.add(band); });
      var cab = S.mesh(new T.BoxGeometry(1.9, 2.2, 1.7), 'wood', 1, 1, { tint: '#7a4a28' }); cab.position.set(0, 1.8, 1.9); eng.add(cab);
      var cabRoof = S.mesh(new T.BoxGeometry(2.2, 0.18, 2.0), 'slate', 1, 1, { tint: '#7d8794' }); cabRoof.position.set(0, 3.0, 1.9); eng.add(cabRoof);
      var stack = S.mesh(new T.CylinderGeometry(0.3, 0.22, 1.1, 12), 'granite', 1, 1, { tint: '#2a2a2a' }); stack.position.set(0, 2.9, -1.8); eng.add(stack); tr.stack = stack;
      var dome = S.mesh(new T.SphereGeometry(0.36, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), 'brass', 1, 1, { metal: 0.7, rough: 0.3 }); dome.position.set(0, 2.42, -0.2); eng.add(dome);
      var fr = S.mesh(new T.BoxGeometry(1.7, 0.35, 5.2), 'granite', 1, 2, { tint: '#3a3632' }); fr.position.set(0, 0.62, 0); eng.add(fr);
      [-1.7, -0.5, 0.7, 1.9].forEach(function (z) { [-0.72, 0.72].forEach(function (x) { var w = new T.Mesh(wheelGeo, wheelMat); w.rotation.z = Math.PI / 2; w.position.set(x, 0.45, z); w.castShadow = true; eng.add(w); wheels.push(w); }); });
      [-0.8, 0.8].forEach(function (x) { var rodM = S.mesh(new T.BoxGeometry(0.06, 0.1, 2.6), 'brass', 1, 1, { metal: 0.6 }); rodM.position.set(x, 0.45, 0.1); eng.add(rodM); });
      for (var si = 0; si < SLOTS_EACH; si++) {
        var wg = new T.Group(); wg.position.z = Z0 - si * STEP; g.add(wg);
        var deck = S.mesh(new T.BoxGeometry(1.5, 0.26, 2.15), 'wood', 1, 1, { tint: '#9a7448' }); deck.position.y = 0.7; wg.add(deck);
        var band2 = new T.Mesh(new T.BoxGeometry(1.52, 0.12, 2.17), S.mat('plaster', 1, 1, { tint: '#8a7a62', rough: 0.8 })); band2.position.y = 0.88; wg.add(band2);
        [-0.68, 0.68].forEach(function (z) { [-0.6, 0.6].forEach(function (x) { var w = new T.Mesh(wheelGeo, wheelMat); w.scale.set(0.75, 1, 0.75); w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); wg.add(w); wheels.push(w); }); });
        tr.slots.push({ g: wg, band: band2, z: Z0 - si * STEP });
      }
      TRAIN[k] = tr;
    });
    /* fill from the engine end, so each car rolls up to the one before it */
    TRACKS.forEach(function (k) { TRAIN[k].slots.reverse(); });

    /* ---------- the word car ---------- */
    var carBodyMat = S.mat('wood', 1, 1, { tint: '#c7a47a' }), carRoofMat = S.mat('slate', 1, 1, { tint: '#7d8794' });
    function makeCar(word) {
      var g = new T.Group();
      var body = new T.Mesh(new T.BoxGeometry(1.35, 1.1, 2.0), carBodyMat); body.position.y = 1.05; body.castShadow = true; body.receiveShadow = true; g.add(body);
      var rf = new T.Mesh(new T.BoxGeometry(1.55, 0.16, 2.2), carRoofMat); rf.position.y = 1.68; rf.castShadow = true; g.add(rf);
      [-0.66, 0.66].forEach(function (z) { [-0.58, 0.58].forEach(function (x) { var w = new T.Mesh(wheelGeo, wheelMat); w.scale.set(0.75, 1, 0.75); w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); g.add(w); }); });
      var holder = new T.Group(); holder.position.y = 1.78; g.add(holder);   /* the word stands on the roof, facing the boy */
      var pw = tall ? 3.0 : 3.3, ph = tall ? 1.25 : 1.35;
      var pl = S.plate(word, { w: pw, h: ph, tex: 'plaster', glow: 0.8, font: FONT }); pl.position.y = ph / 2 + 0.05; holder.add(pl);
      g.userData = { holder: holder, plate: pl, word: word, car: true };
      scene.add(g); return g;
    }

    /* ---------- the camera: behind the lever frame, looking down the yard to the station and the city ---------- */
    var look = new T.Vector3(), camBase = new T.Vector3();
    function fit() {
      var a = innerWidth / innerHeight; cam.fov = a < 1 ? 62 : 46; cam.aspect = a; cam.updateProjectionMatrix();
      if (a < 1) { camBase.set(0, 7.6, 15.5); look.set(0, 0.4, -7); } else { camBase.set(0, 6.8, 14.5); look.set(0, 0.8, -9); }
      cam.position.copy(camBase); cam.lookAt(look);
    }
    fit(); addEventListener('resize', fit);
    S.follow(new T.Vector3(0, 0, -4));

    /* ---------- the round ---------- */
    var queue = deal(), cur = null, sent = 0, done = 0, streak = 0, best = 0, t0 = performance.now(), anim = [], lockIn = true, camKick = 0;
    function hud() { $('#prog').innerHTML = TLK.pill('prog', done + ' of ' + GOAL + ' cars'); $('#streak').innerHTML = streak >= 2 ? TLK.pill('now', streak + ' in a row') : ''; }
    function card(sentence, note) { $('#card').innerHTML = '<div class="q">' + TLK.keys(sentence) + '</div>' + (note ? '<div class="why">' + TLK.keys(note) + '</div>' : ''); }
    function levers(on, mark) {
      $('#levers').innerHTML = TRACKS.map(function (k, i) {
        var st = mark ? (mark.right === k ? ' right' : mark.picked === k ? ' off' : ' dim') : '';
        return '<div class="lv' + st + '" data-t="' + k + '" style="--c:' + COL[k] + '">' + TLK.quiet(NAME[k], 'data-k="' + k + '" aria-keyshortcuts="' + (i + 1) + '"' + (on ? '' : ' disabled')) + '</div>';
      }).join('');
    }
    function tween(dur, fn, then) { anim.push({ t: 0, d: Math.max(0.01, dur), fn: fn, then: then }); }
    function place(car, curve, u) { u = Math.max(0, Math.min(1, u)); var p = curve.getPointAt(u), tg = curve.getTangentAt(Math.min(0.999, u)); car.position.set(p.x, 0, p.z); car.rotation.y = Math.atan2(tg.x, tg.z); }
    function news(what) { LOG.news.push({ t: +((performance.now() - t0) / 1000).toFixed(1), what: what }); }

    function next() {
      if (sent >= GOAL) return;
      if (!queue.length) queue = deal();
      var it = queue.shift(), word = lit(it[0]);
      var c = cur = { it: it, word: word, right: it[1], car: makeCar(word) };
      c.route0 = routeTo('Noun', -10); c.uWait = uOf(c.route0, WAIT);
      card(it[0]); levers(false); lockIn = true;
      var line = plain(it[0]);   /* the sentence only: "read" is never said alone */
      TLVoice.say(line, { q: true });
      var roll = Math.max(1.2, TLVoice.answerAt(line) - performance.now() / 1000);   /* the car reaches the switch when the levers may wake (B5) */
      place(c.car, c.route0, 0); TLK.sfx('slide');
      tween(roll, function (t) { place(c.car, c.route0, c.uWait * easeOut(t)); }, function () { if (cur !== c) return; lockIn = false; c.ready = performance.now(); levers(true); });
    }

    function throwSwitch(k, slow) {
      var target = k === 'Noun' ? 0.26 : -0.26;
      tween(slow ? 0.35 : 0.08, function (t) { blade.rotation.y += (target - blade.rotation.y) * ease(t); });
      var L = LEVER[k]; tween(0.12, function (t) { L.arm.rotation.x = 0.45 - 0.9 * ease(t); }, function () { tween(0.6, function (t) { L.arm.rotation.x = -0.45 + 0.9 * ease(t); }); });
      lampMat.color.set(COL[k]); lampMat.emissive.set(COL[k]);
      TLK.sfx('tab');
    }

    function choose(k) {
      if (!cur || lockIn) return; lockIn = true;
      var c = cur, ok = k === c.right;
      LOG.answers.push({ word: c.word, right: c.right, picked: k, ok: ok, ms: Math.round(performance.now() - c.ready), t: +((performance.now() - t0) / 1000).toFixed(2) });
      throwSwitch(k);
      levers(false, { picked: k, right: c.right });
      if (ok) {
        streak++; sent++; best = Math.max(best, streak); TLK.sfx(streak % 5 === 0 ? 'combo' : 'right');
        var tr = TRAIN[k], slot = tr.slots[tr.next++], R = routeTo(k, slot.z), u0 = uOf(R, c.car.position);
        tween(reduce ? 0.25 : 0.85, function (t) { place(c.car, R, u0 + (1 - u0) * easeOut(t)); }, function () {   /* it rolls on into its own train and couples */
          tr.g.attach(c.car); c.car.position.set(0, 0.55, slot.z); c.car.rotation.y = 0; c.car.scale.setScalar(0.92);
          c.car.userData.holder.visible = false;   /* a coupled car keeps its colour, not its plate: plates never pile up */
          slot.band.material.color.set(COL[k]); slot.band.material.emissive.set(COL[k]); slot.band.material.emissiveIntensity = 0.4;
          for (var i = 0; i < 7; i++) puff(new T.Vector3(LINE[k] + (Math.random() - 0.5) * 1.2, 1.0, slot.z + 1.1), '#ffe2a0', 0.3, 0.5, 1.0);
          TLK.sfx('place'); done++; hud();
          if (streak === 3) { puff(tr.stack.getWorldPosition(new T.Vector3()).setY(3.6), '#ffffff', 0.9, 1.8, 2.0); toot(k === 'Noun' ? 392 : 494); news('streak toot'); }
          if (done === GOAL / 2) { TLVoice.say('Halfway! The trains are filling up.'); news('halfway'); }
          if (done >= GOAL) setTimeout(leave, 400);
        });
        cur = null; if (sent < GOAL) setTimeout(next, reduce ? 300 : 150);   /* the next car is already rolling in */
      } else {
        streak = 0; LOG.misses++; TLK.sfx('wrong');
        var Rw = routeTo(k, Z0 + 1.2), Rr = TRAIN[c.right], uw = uOf(Rw, c.car.position);
        card(c.it[0], why(c.it));
        TLVoice.say(plain(why(c.it)), { q: true });
        tween(0.5, function (t) { place(c.car, Rw, uw + (1 - uw) * easeIn(t)); }, function () {   /* it stops before the wrong train with a soft bump */
          TLK.sfx('thunk'); camKick = 0.25;
          tween(0.7, function (t) { place(c.car, Rw, 1 - (1 - uw) * easeOut(t)); }, function () {
            throwSwitch(c.right, true);
            var Rok = routeTo(c.right, Z0 + 1.2);
            tween(1.0, function (t) { place(c.car, Rok, uw + (1 - uw) * ease(t)); }, function () {
              setTimeout(function () {   /* it goes back to the siding and comes again two cars later */
                tween(0.5, function (t) { c.car.position.y = -1.6 * easeIn(t); }, function () { scene.remove(c.car); });
                queue.splice(Math.min(2, queue.length), 0, c.it); cur = null; next();
              }, 700);
            });
          });
        });
      }
      hud();
    }

    var leaving = false, departed = false;
    function leave() {
      if (leaving) return; leaving = true; $('#levers').hidden = true; card('Both trains are full!', 'They leave on time.');
      TLVoice.say('Both trains are full. They leave on time!', { q: true }); TLK.sfx('done'); news('departure');
      toot(392); setTimeout(function () { toot(494); }, 500);
      setTimeout(function () {
        tween(4.0, function (t) {
          TRACKS.forEach(function (k) { TRAIN[k].g.position.z = -30 * easeIn(t); if (Math.random() < 0.35) puff(TRAIN[k].stack.getWorldPosition(new T.Vector3()).setY(3.5), '#f4f1ea', 0.8, 2.0, 2.4); });
          wheels.forEach(function (w) { w.rotation.x = TRAIN.Noun.g.position.z * 2.4; });
        }, function () {
          departed = true; LOG.secs = +((performance.now() - t0) / 1000).toFixed(1); LOG.best = best;
          $('#top').hidden = true; $('#end').hidden = false;
          $('#end').innerHTML = '<h2>On time!</h2><p>' + GOAL + ' cars, two trains.<br>Next: the Market Line.</p>' + TLK.main('Next train', 'id="again"');
          $('#again').onclick = function () { location.reload(); };
        });
      }, 1100);
    }
    function toot(f) {   /* an engine's whistle, made on the device (no file) */
      try { var AC = window.AudioContext || window.webkitAudioContext, ac = window.__swAC || (window.__swAC = new AC()), t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.07, t + 0.06); g.gain.setValueAtTime(0.07, t + 0.55); g.gain.linearRampToValueAtTime(0, t + 0.75);
        [f, f * 1.26, f * 1.5].forEach(function (fq) { var o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = fq; o.connect(g); o.start(t); o.stop(t + 0.8); });
      } catch (e) {} }

    /* ---------- every frame ---------- */
    S.onFrame(function (dt, time) {
      for (var i = anim.length - 1; i >= 0; i--) { var a = anim[i]; a.t += dt; var k = Math.min(1, a.t / a.d); a.fn(k); if (k >= 1) { anim.splice(i, 1); if (a.then) a.then(); } }
      for (var j = steam.length - 1; j >= 0; j--) { var p = steam[j]; p.t += dt; var f = p.t / p.life; p.s.position.y += p.up * dt; p.s.scale.setScalar(p.grow * (0.4 + f)); p.s.material.opacity = 0.9 * (1 - f); if (f >= 1) { scene.remove(p.s); p.s.material.dispose(); steam.splice(j, 1); } }
      if (!departed) TRACKS.forEach(function (k) { if (Math.random() < dt * (0.6 + streak * 0.35)) puff(TRAIN[k].stack.getWorldPosition(v1).setY(3.5), '#f4f1ea', 0.5, 1.8, 1.4); });   /* a streak puffs more steam */
      hM.rotation.z -= dt * (0.05 + streak * 0.12); hH.rotation.z -= dt * (0.004 + streak * 0.01);   /* and runs the clock */
      scene.children.forEach(function (o) { if (o.userData && o.userData.car) o.userData.holder.rotation.y = -o.rotation.y; });   /* the word always faces the boy */
      if (cur && cur.car) { var pl = cur.car.userData.plate; LOG.plates.push(Math.round(S.px(pl))); if (LOG.plates.length > 400) LOG.plates.shift(); }
      if (yona) yona.position.y = 0.92 + (TLVoice.busy() ? Math.abs(Math.sin(time * 6)) * 0.05 : 0);
      if (camKick > 0) { camKick = Math.max(0, camKick - dt); cam.position.set(camBase.x + Math.sin(time * 60) * camKick * 0.12, camBase.y, camBase.z); cam.lookAt(look); }
      lampMat.emissiveIntensity = 0.9 + (Math.sin(time * 2.4) * 0.5 + 0.5) * 0.6;
      TRACKS.forEach(function (k) {   /* each lever tile stands under its own lever */
        var el = document.querySelector('#levers .lv[data-t="' + k + '"]'); if (!el) return; LEVER[k].g.getWorldPosition(v1); v1.project(cam);
        var x = (v1.x * 0.5 + 0.5) * innerWidth, w = el.offsetWidth, m = 10, mid = innerWidth / 2;
        var L = k === 'Noun' ? Math.min(x - w / 2, mid - w - 6) : Math.max(x - w / 2, mid + 6); el.style.left = Math.max(m, Math.min(innerWidth - w - m, L)) + 'px'; });   /* never overlapping: Noun left of the middle, Verb right */
    });

    /* ---------- his hands: tap a lever, or keys 1 and 2 ---------- */
    $('#levers').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b && !b.disabled) choose(b.getAttribute('data-k')); });
    addEventListener('keydown', function (e) { if (e.key === '1' || e.key === '2') { e.preventDefault(); choose(TRACKS[Number(e.key) - 1]); } });

    hud(); levers(false); card('Reb Yona needs a signalman!', 'Send each word car to its train.');
    S.start();
    $('#go').hidden = false; $('#go').innerHTML = TLK.main('Start', 'id="startBtn"');
    $('#startBtn').onclick = function () {
      $('#go').hidden = true; TLVoice.start(); TLK.sfx('go');
      try { var mu = new Audio('sounds/game-music-play.mp3'); mu.loop = true; mu.volume = 0.16; mu.play().catch(function () {}); } catch (e) {}
      TLVoice.say('Good morning, signalman! Naming words go to the blue train. Action words go to the orange train.', { q: true });
      setTimeout(next, 600);
    };
    window.SWITCH_PLAY = { choose: choose, state: function () { return { done: done, ready: !!(cur && !lockIn), word: cur && cur.word, right: cur && cur.right, leaving: leaving, departed: departed }; } };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
