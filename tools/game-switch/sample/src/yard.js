/* The Switch Yard, gate 2 sample (games master prompt 2.0, gate 2; board row G-E3; design docs/games/designs/G-E3.md).
   One scene, finished: The Morning Line, level N2 (Noun or Verb), a short morning train of 8 cars. Built only on the kit:
   TLStage (the world: painted surfaces, one sun, the gold morning sky), TLVoice (the sentence is read first; the car reaches the
   switch, and the levers wake, no sooner than TLVoice.answerAt), TLK (the levers are the button kit's quiet tiles, keys 1 and 2; sounds
   from the shared library). The scene code is written to move into src/GameSwitchUI.html at gate 3 (its flat yard stays the flat version).
   Reb Yona, the stationmaster, is the shared game-guide picture (art/pics/game-guide-flat.webp). No text inside any picture; the only
   words in the world are the answer plates (the car's word, the track names). No domes, spires or crosses in the Golden City. */
(function () {
  'use strict';
  var ITEMS = [   /* level N2 (LANG.GRAM.L01.02 Action Words), straight from src/GameSwitch.js */
    ['The dog *barked* at me.', 'Verb'], ['The *cat* sat down.', 'Noun'], ['Dovid *kicked* the ball.', 'Verb'], ['I see a big *tree*.', 'Noun'],
    ['Ima *baked* a cake.', 'Verb'], ['The *bus* is late.', 'Noun'], ['The frog *hopped* away.', 'Verb'], ['My *coat* is blue.', 'Noun'],
    ['Zeidy *told* a story.', 'Verb'], ['The *gate* is open.', 'Noun'], ['We *walked* to shul.', 'Verb'], ['Look at the *moon*!', 'Noun']
  ];
  var TRACKS = ['Noun', 'Verb'], COL = { Noun: '#2f6fd0', Verb: '#e0662f' };
  var WHY = { Noun: 'names a person, place or thing. It is a noun.', Verb: 'tells what someone does. It is a verb.' };
  var GOAL = 8, FONT = "'Trebuchet MS', system-ui, sans-serif";
  var $ = function (s) { return document.querySelector(s); };
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function lit(s) { var m = /\*([^*]+)\*/.exec(s); return m ? m[1] : ''; }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  function easeOut(t) { t = Math.max(0, Math.min(1, t)); return 1 - (1 - t) * (1 - t); }
  function easeIn(t) { t = Math.max(0, Math.min(1, t)); return t * t; }
  var LOG = window.SWITCH_LOG = { answers: [], plates: [], misses: 0 };

  function start() {
    TLStage.make($('#stage'), { mood: 'gold', fov: 50, reduce: reduce }).then(function (S) {
      window.SWITCH_STAGE = S;
      if (S.flat) { $('#flatnote').hidden = false; return; }
      build(S);
    });
  }

  function build(S) {
    var T = S.THREE, scene = S.scene, cam = S.camera, aspect = innerWidth / innerHeight, tall = aspect < 1;
    var SP = tall ? 2.5 : 4.4;   /* how far apart the two buffers stand (a phone gets a narrower yard, so the words stay big) */
    var SW = new T.Vector3(tall ? 0 : 0.6, 0, -4.0), BUF = { Noun: new T.Vector3(-SP + (tall ? 0 : 0.6), 0, 1.6), Verb: new T.Vector3(SP + (tall ? 0 : 0.6), 0, 1.6) };
    var IN0 = new T.Vector3(-30, 0, -4.0), WAIT = new T.Vector3(SW.x - 1.4, 0, -4.0);

    /* ---------- the ground and the yard ---------- */
    S.ground('trail', 400, 7);
    var bed = S.box(70, 0.12, 9.5, 'granite', 1.2); bed.position.set(-8, 0.03, 0.6); bed.castShadow = false; scene.add(bed);   /* the ballast bed */
    var bed2 = S.box(70, 0.12, 3.2, 'granite', 1.2); bed2.position.set(0, 0.03, -8.4); bed2.castShadow = false; scene.add(bed2);

    var sleeperMat = S.mat('wood', 1, 0.25), railMat = S.mat('granite', 6, 1, { metal: 0.55, rough: 0.45, tint: '#9a9590' });
    var sleeperGeo = new T.BoxGeometry(1.7, 0.14, 0.32), sleepers = [];
    function lay(curve, step) {   /* rails and sleepers along a curve */
      var L = curve.getLength(), n = Math.max(2, Math.round(L / (step || 0.62))), i;
      for (i = 0; i <= n; i++) { var u = i / n, p = curve.getPointAt(u), tg = curve.getTangentAt(u); sleepers.push({ p: p, a: Math.atan2(tg.x, tg.z) }); }
      [-0.5, 0.5].forEach(function (off) {
        var pts = []; for (i = 0; i <= n * 2; i++) { var u2 = i / (n * 2), p2 = curve.getPointAt(u2), t2 = curve.getTangentAt(u2); pts.push(new T.Vector3(p2.x + t2.z * off, 0.2, p2.z - t2.x * off)); }
        var tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n * 2, 0.06, 6, false), railMat); tube.castShadow = true; tube.receiveShadow = true; scene.add(tube);
      });
    }
    function route(track) {   /* the way in, the switch, then the branch bends toward the boy and ends at that track's buffer */
      var b = BUF[track], dir = b.x < SW.x ? -1 : 1, dx = b.x - SW.x, dz = b.z - SW.z;
      return new T.CatmullRomCurve3([IN0.clone(), WAIT.clone(), SW.clone(), new T.Vector3(SW.x + 1.6, 0, SW.z + dir * 0.0 + 0.25),
        new T.Vector3(SW.x + 1.6 + (dx - 1.6) * 0.55, 0, SW.z + dz * 0.42), new T.Vector3(b.x, 0, b.z - 2.0), b.clone()], false, 'centripetal', 0.5);
    }
    function uOf(curve, pt) { var L = curve.getLengths(200), best = 0, bd = 1e9; for (var i = 0; i <= 200; i++) { var p = curve.getPointAt(i / 200), dd = p.distanceToSquared(pt); if (dd < bd) { bd = dd; best = i / 200; } } return best; }
    var ROUTE = { Noun: route('Noun'), Verb: route('Verb') };
    lay(new T.LineCurve3(IN0, SW));
    TRACKS.forEach(function (k) { var c = ROUTE[k], u = uOf(c, SW), pts = []; for (var i = 0; i <= 60; i++) pts.push(c.getPointAt(u + (1 - u) * i / 60)); lay(new T.CatmullRomCurve3(pts)); });
    var platLine = new T.LineCurve3(new T.Vector3(-34, 0, -8.4), new T.Vector3(30, 0, -8.4)); lay(platLine, 0.7);
    var inst = new T.InstancedMesh(sleeperGeo, sleeperMat, sleepers.length), m4 = new T.Matrix4(), q = new T.Quaternion(), e3 = new T.Euler();
    sleepers.forEach(function (s, i) { e3.set(0, s.a + Math.PI / 2, 0); q.setFromEuler(e3); m4.compose(new T.Vector3(s.p.x, 0.1, s.p.z), q, new T.Vector3(1, 1, 1)); inst.setMatrixAt(i, m4); });
    inst.receiveShadow = true; inst.castShadow = true; scene.add(inst);

    /* the switch: a blade that swings to the chosen track, and a signal lamp */
    var blade = new T.Group(); blade.position.set(SW.x - 0.2, 0.24, SW.z); scene.add(blade);
    var bl = S.box(2.6, 0.1, 0.12, 'brass', 1); bl.position.x = 1.3; blade.add(bl);
    var sig = new T.Group(); sig.position.set(SW.x - 1.6, 0, SW.z - 1.3); scene.add(sig);
    var pole = S.mesh(new T.CylinderGeometry(0.09, 0.11, 3.2, 10), 'slate', 1, 2); pole.position.y = 1.6; sig.add(pole);
    var head = S.box(0.6, 0.9, 0.4, 'slate', 1); head.position.y = 3.3; sig.add(head);
    var lampMat = S.mat('plaster', 1, 1, { tint: '#ffd27a', rough: 0.4 }); lampMat.emissive.set('#ffb02e'); lampMat.emissiveIntensity = 1.2;
    var lamp = new T.Mesh(new T.SphereGeometry(0.17, 16, 10), lampMat); lamp.position.set(0, 3.4, 0.22); sig.add(lamp);

    /* the buffer stops and the lever stands, one per track, each with its name plate in its own colour */
    var LEVER = {};
    TRACKS.forEach(function (k) {
      var b = BUF[k], g = new T.Group(); g.position.set(b.x, 0, b.z + 0.7); scene.add(g);
      var beam = S.box(1.9, 0.5, 0.45, 'wood', 1); beam.position.y = 0.75; g.add(beam);
      [-0.7, 0.7].forEach(function (x) { var p = S.box(0.22, 0.9, 0.22, 'slate', 1); p.position.set(x, 0.45, 0.1); g.add(p);
        var pad = S.mesh(new T.CylinderGeometry(0.2, 0.2, 0.14, 14), 'brass', 1, 1, { metal: 0.6, rough: 0.35 }); pad.rotation.x = Math.PI / 2; pad.position.set(x, 0.75, -0.3); g.add(pad); });
      var stripe = new T.Mesh(new T.BoxGeometry(1.92, 0.12, 0.47), new T.MeshStandardMaterial({ color: COL[k], roughness: 0.6, map: S.mat('plaster').map })); stripe.position.y = 0.95; g.add(stripe);
      var lev = new T.Group(); lev.position.set((b.x < SW.x ? -1 : 1) * 1.5, 0, 0.2); g.add(lev);
      var base = S.box(0.5, 0.35, 0.5, 'slate', 1); base.position.y = 0.17; lev.add(base);
      var arm = new T.Group(); arm.position.y = 0.35; lev.add(arm);
      var rod = S.mesh(new T.CylinderGeometry(0.05, 0.05, 1.3, 8), 'brass', 1, 1, { metal: 0.6, rough: 0.35 }); rod.position.y = 0.65; arm.add(rod);
      var knob = new T.Mesh(new T.SphereGeometry(0.13, 12, 8), S.mat('plaster', 1, 1, { tint: COL[k], rough: 0.5 })); knob.position.y = 1.32; arm.add(knob);
      arm.rotation.x = -0.5;
      var pl = S.plate(k, { w: tall ? 2.3 : 2.0, h: tall ? 0.95 : 0.8, ink: COL[k], tex: 'plaster', glow: 0.7, font: FONT }); pl.position.set(0, 1.75, 0.05); g.add(pl);
      LEVER[k] = { g: g, arm: arm, plate: pl, stripe: stripe };
    });

    /* ---------- the station, the platform and the train ---------- */
    var plat = S.mesh(new T.BoxGeometry(64, 1.0, 4.4), 'stone', 64, 1.2, { tint: '#ffe9c4' }); plat.position.set(0, 0.5, -12); scene.add(plat);
    var edge = S.box(64, 0.12, 0.5, 'plaster', 1); edge.position.set(0, 1.04, -10.0); scene.add(edge);
    var roof = S.mesh(new T.BoxGeometry(64, 0.35, 6), 'slate', 24, 2, { tint: '#d6dde6' }); roof.position.set(0, 5.4, -12.4); roof.rotation.x = 0.06; scene.add(roof);
    var postGeo = new T.CylinderGeometry(0.16, 0.2, 4.4, 10), postMat = S.mat('brass', 1, 2, { metal: 0.5, rough: 0.4, tint: '#6b5a3a' });
    var posts = new T.InstancedMesh(postGeo, postMat, 26);
    for (var pi = 0; pi < 13; pi++) [-10.4, -14.2].forEach(function (z, j) { m4.makeTranslation(-30 + pi * 5, 3.2, z); posts.setMatrixAt(pi * 2 + j, m4); });
    posts.castShadow = true; scene.add(posts);
    var hall = S.mesh(new T.BoxGeometry(40, 6.4, 5), 'plaster', 8, 1.3, { tint: '#f4dcae' }); hall.position.set(0, 3.2, -17.6); scene.add(hall);
    var cornice = S.box(41, 0.5, 5.6, 'plaster', 1); cornice.position.set(0, 6.5, -17.6); scene.add(cornice);
    var archGeo = new T.CylinderGeometry(1.1, 1.1, 0.2, 20, 1, false, 0, Math.PI), darkMat = S.mat('slate', 1, 1, { tint: '#3a3226', rough: 1 });
    for (var ai = -3; ai <= 3; ai++) {   /* tall arched windows and doors in the stone hall */
      var x = ai * 4.6, door = ai === 0;
      var win = new T.Mesh(new T.BoxGeometry(2.2, door ? 2.6 : 1.8, 0.2), darkMat); win.position.set(x, door ? 2.3 : 3.9, -15.05); scene.add(win);
      var top = new T.Mesh(archGeo, darkMat); top.position.set(x, (door ? 3.6 : 4.8), -15.05);
      top.rotation.set(Math.PI / 2, 0, -Math.PI / 2);   /* a half disc standing up: the round top of the arch */
      scene.add(top);
    }
    /* the station clock: a brass ring, a face with twelve marks (no numbers: no words in a picture), two hands that run faster on a streak */
    var clock = new T.Group(); clock.position.set(0, 8.6, -15.0); scene.add(clock);
    var tower = S.mesh(new T.BoxGeometry(4.4, 5, 3.6), 'plaster', 1, 1, { tint: '#f4dcae' }); tower.position.set(0, 8.6, -16.6); scene.add(tower);
    var tcap = S.box(5.0, 0.6, 4.2, 'plaster', 1); tcap.position.set(0, 11.4, -16.6); scene.add(tcap);
    var ring = S.mesh(new T.TorusGeometry(1.45, 0.16, 10, 40), 'brass', 1, 1, { metal: 0.7, rough: 0.3 }); clock.add(ring);
    var fc = document.createElement('canvas'); fc.width = fc.height = 256; var fx = fc.getContext('2d'); fx.fillStyle = '#f6efdd'; fx.beginPath(); fx.arc(128, 128, 126, 0, 7); fx.fill();
    fx.strokeStyle = '#3a2a14'; for (var h = 0; h < 12; h++) { var an = h / 12 * Math.PI * 2; fx.lineWidth = h % 3 ? 5 : 10; fx.beginPath(); fx.moveTo(128 + Math.sin(an) * 96, 128 - Math.cos(an) * 96); fx.lineTo(128 + Math.sin(an) * 116, 128 - Math.cos(an) * 116); fx.stroke(); }
    var ft = new T.CanvasTexture(fc); ft.colorSpace = T.SRGBColorSpace;
    var face = new T.Mesh(new T.CircleGeometry(1.42, 40), new T.MeshStandardMaterial({ map: ft, emissive: '#fff4d8', emissiveMap: ft, emissiveIntensity: 0.35, roughness: 0.7 })); face.position.z = 0.02; clock.add(face);
    var handMat = S.mat('slate', 1, 1, { tint: '#2a1c0c', rough: 0.6 });
    var hH = new T.Mesh(new T.BoxGeometry(0.12, 0.8, 0.05), handMat); hH.geometry.translate(0, 0.36, 0); hH.position.z = 0.06; clock.add(hH);
    var hM = new T.Mesh(new T.BoxGeometry(0.08, 1.15, 0.05), handMat); hM.geometry.translate(0, 0.52, 0); hM.position.z = 0.08; clock.add(hM);
    hH.rotation.z = -Math.PI * 2 * (7 / 12); hM.rotation.z = -Math.PI * 2 * (50 / 60);

    /* the Golden City behind: one wall with square towers, stone houses with flat roofs, cypress trees, hills (no domes, no spires) */
    var CITY = new T.Group(); scene.add(CITY);
    var wall = S.mesh(new T.BoxGeometry(220, 9, 2.5), 'plaster', 20, 1, { tint: '#e8cc98' }); wall.position.set(0, 4.5, -62); CITY.add(wall);
    for (var ti = -6; ti <= 6; ti++) { var tw = S.mesh(new T.BoxGeometry(6, 14 + (ti % 2 ? 0 : 3), 6), 'plaster', 1, 2, { tint: '#e8cc98' }); tw.position.set(ti * 17 + 4, 7, -61); CITY.add(tw);
      for (var c = -1; c <= 1; c++) { var cr = S.mesh(new T.BoxGeometry(1.4, 1.4, 6.2), 'plaster', 1, 1, { tint: '#f4dcae' }); cr.position.set(ti * 17 + 4 + c * 2.2, (14 + (ti % 2 ? 0 : 3)) + 0.7, -61); CITY.add(cr); } }
    var seedC = 5; function rc() { seedC = (seedC * 16807) % 2147483647; return seedC / 2147483647; }
    for (var hi = 0; hi < 46; hi++) { var hw = 4 + rc() * 6, hh = 3 + rc() * 7, hd = 4 + rc() * 5, house = S.mesh(new T.BoxGeometry(hw, hh, hd), 'plaster', 1, 1, { tint: ['#f4dcae', '#ecd09c', '#f8e6c4', '#e8c896'][hi % 4] });
      house.position.set(-95 + rc() * 190, hh / 2, -28 - rc() * 26); if (Math.abs(house.position.x) < 26 && house.position.z > -40) house.position.z -= 14; CITY.add(house); }
    var cyGeo = new T.ConeGeometry(0.9, 6, 10), cyMat = S.mat('meadow', 1, 2, { tint: '#3f6a34' }), cyp = new T.InstancedMesh(cyGeo, cyMat, 30);
    for (var ci = 0; ci < 30; ci++) { m4.makeTranslation(-80 + ci * 5.5 + rc() * 2, 3, -24 - rc() * 4); cyp.setMatrixAt(ci, m4); } cyp.castShadow = true; scene.add(cyp);
    var hillMat = S.mat('meadow', 8, 2, { tint: '#b8a070' });
    [[-120, -150, 90], [10, -170, 110], [140, -150, 90]].forEach(function (hl) { var hill = new T.Mesh(new T.SphereGeometry(hl[2], 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), hillMat); hill.scale.y = 0.32; hill.position.set(hl[0], 0, hl[1]); scene.add(hill); });

    /* Reb Yona, the stationmaster, on the platform by the clock */
    var yona = null, img = new Image(); img.onload = function () { yona = S.cutout(img, 2.6); yona.position.set(tall ? 2.4 : -4.2, 1.0, -11.0); scene.add(yona); }; img.src = 'pics/game-guide-flat.webp';

    /* the morning train on the platform line: an engine and 8 open wagons, each slot waits for its car */
    var TRAIN = new T.Group(); scene.add(TRAIN); var trainX = tall ? 1.5 : 3.5; TRAIN.position.set(trainX, 0, -8.4);
    var eng = new T.Group(); eng.position.x = 9.6; TRAIN.add(eng);
    var boiler = S.mesh(new T.CylinderGeometry(0.85, 0.85, 3.6, 20), 'slate', 2, 1, { tint: '#2f5a44', rough: 0.5, metal: 0.3 }); boiler.rotation.z = Math.PI / 2; boiler.position.set(0.6, 1.55, 0); eng.add(boiler);
    var cab = S.box(1.7, 2.2, 1.9, 'wood', 1); cab.position.set(-1.9, 1.75, 0); eng.add(cab);
    var cabRoof = S.mesh(new T.BoxGeometry(2.1, 0.18, 2.2), 'slate', 1, 1, { tint: '#7d8794' }); cabRoof.position.set(-1.9, 2.95, 0); eng.add(cabRoof);
    var stack = S.mesh(new T.CylinderGeometry(0.28, 0.2, 1.0, 12), 'granite', 1, 1, { tint: '#2a2a2a' }); stack.position.set(1.8, 2.7, 0); eng.add(stack);
    var dome = S.mesh(new T.CylinderGeometry(0.3, 0.34, 0.45, 12), 'brass', 1, 1, { metal: 0.7, rough: 0.3 }); dome.position.set(0.4, 2.5, 0); eng.add(dome);
    var frame = S.box(5, 0.35, 1.6, 'granite', 1); frame.position.set(-0.2, 0.62, 0); eng.add(frame);
    var wheelGeo = new T.CylinderGeometry(0.42, 0.42, 0.16, 18), wheelMat = S.mat('granite', 1, 1, { tint: '#3a3a3a', metal: 0.5, rough: 0.5 }), wheels = [];
    [-1.9, -0.6, 0.7, 1.9].forEach(function (x) { [-0.72, 0.72].forEach(function (z) { var w = new T.Mesh(wheelGeo, wheelMat); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z); w.castShadow = true; eng.add(w); wheels.push(w); }); });
    var steam = []; var puffTex = (function () { var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
    function puff(pos, color, size, life, up) { var sp = new T.Sprite(new T.SpriteMaterial({ map: puffTex, color: color || '#ffffff', transparent: true, depthWrite: false, opacity: 0.9 })); sp.position.copy(pos); sp.scale.setScalar(size || 0.6); scene.add(sp); steam.push({ s: sp, t: 0, life: life || 1.4, up: up == null ? 1.6 : up, grow: (size || 0.6) * 2.4 }); }
    var SLOTS = [];
    for (var si = 0; si < GOAL; si++) {
      var wg = new T.Group(); wg.position.x = 5.6 - si * 2.35; TRAIN.add(wg);
      var deck = S.box(2.05, 0.28, 1.45, 'wood', 1); deck.position.y = 0.72; wg.add(deck);
      [-0.7, 0.7].forEach(function (x) { [-0.62, 0.62].forEach(function (z) { var w = new T.Mesh(wheelGeo, wheelMat); w.scale.set(0.75, 1, 0.75); w.rotation.x = Math.PI / 2; w.position.set(x, 0.38, z); wg.add(w); wheels.push(w); }); });
      var band = new T.Mesh(new T.BoxGeometry(2.07, 0.12, 1.47), S.mat('plaster', 1, 1, { tint: '#8a7a62', rough: 0.8 })); band.position.y = 0.9; wg.add(band);
      SLOTS.push({ g: wg, band: band, full: false });
    }

    /* ---------- the word car ---------- */
    var carBodyMat = S.mat('wood', 1, 1, { tint: '#c7a47a' }), carRoofMat = S.mat('slate', 1, 1, { tint: '#7d8794' });
    function makeCar(word) {
      var g = new T.Group();
      var body = new T.Mesh(new T.BoxGeometry(2.3, 1.15, 1.35), carBodyMat); body.position.y = 1.05; body.castShadow = true; body.receiveShadow = true; g.add(body);
      var rf = new T.Mesh(new T.BoxGeometry(2.5, 0.16, 1.55), carRoofMat); rf.position.y = 1.7; rf.castShadow = true; g.add(rf);
      [-0.75, 0.75].forEach(function (x) { [-0.6, 0.6].forEach(function (z) { var w = new T.Mesh(wheelGeo, wheelMat); w.scale.set(0.75, 1, 0.75); w.rotation.x = Math.PI / 2; w.position.set(x, 0.36, z); g.add(w); }); });
      var holder = new T.Group(); holder.position.y = 1.78; g.add(holder);   /* the word stands on the roof and always turns to the boy */
      var pw = tall ? 3.4 : 3.5, ph = tall ? 1.4 : 1.4;
      var pl = S.plate(word, { w: pw, h: ph, tex: 'plaster', glow: 0.8, font: FONT }); pl.position.y = ph / 2 + 0.05; holder.add(pl);
      g.userData = { holder: holder, plate: pl, word: word };
      scene.add(g); return g;
    }

    /* ---------- the camera: the whole yard, the train and the city top; a phone stands further back with a taller view ---------- */
    var look = new T.Vector3(tall ? 0.3 : 0.6, 2, -12), camBase = new T.Vector3();
    function fit() {
      var a = innerWidth / innerHeight; cam.fov = a < 1 ? 64 : 46; cam.aspect = a; cam.updateProjectionMatrix();
      var half = (a < 1 ? 4.6 : 9.5), d = Math.max(13.5, half / (Math.tan(cam.fov * Math.PI / 360) * a));
      camBase.set(look.x, 1 + d * 0.6, 2.4 + d); look.y = a < 1 ? 1.2 : 2; look.z = a < 1 ? -14 : -12; cam.position.copy(camBase); cam.lookAt(look);
    }
    fit(); addEventListener('resize', fit);
    S.follow(new T.Vector3(0, 0, -2));

    /* ---------- the round ---------- */
    var queue = ITEMS.slice(), cur = null, done = 0, streak = 0, best = 0, t0 = performance.now(), anim = [], lockIn = true, camKick = 0;
    function hud() {
      $('#prog').innerHTML = TLK.pill('prog', done + ' of ' + GOAL + ' cars');
      $('#streak').innerHTML = streak >= 2 ? TLK.pill('now', streak + ' in a row') : '';
    }
    function card(sentence, note) { $('#card').innerHTML = '<div class="q">' + TLK.keys(sentence) + '</div>' + (note ? '<div class="why">' + note + '</div>' : ''); }
    function levers(on, mark) {
      $('#levers').innerHTML = TRACKS.map(function (k, i) {
        var st = mark ? (mark.right === k ? ' right' : mark.picked === k ? ' off' : ' dim') : '';
        return '<div class="lv' + st + '" data-t="' + k + '" style="--c:' + COL[k] + '">' + TLK.quiet(k, 'data-k="' + k + '" aria-keyshortcuts="' + (i + 1) + '"' + (on ? '' : ' disabled')) + '</div>';
      }).join('');
    }
    function tween(dur, fn, then) { anim.push({ t: 0, d: Math.max(0.01, dur), fn: fn, then: then }); }
    function place(car, curve, u) { var p = curve.getPointAt(Math.max(0, Math.min(1, u))), tg = curve.getTangentAt(Math.max(0, Math.min(0.999, u))); car.position.set(p.x, 0, p.z); car.rotation.y = Math.atan2(-tg.z, tg.x); }
    var uWait = uOf(ROUTE.Noun, WAIT);

    function next() {
      if (done >= GOAL) return leave();
      if (!queue.length) queue = ITEMS.slice();
      var it = queue.shift(), word = lit(it[0]);
      cur = { it: it, word: word, right: it[1], car: makeCar(word), asked: performance.now() };
      card(it[0]); levers(false); lockIn = true;
      var line = word + '. ' + it[0].replace(/\*/g, '');
      TLVoice.say(line, { q: true });
      var at = TLVoice.answerAt(line), roll = Math.max(1.0, at - performance.now() / 1000);   /* the car reaches the switch when the levers may wake: never sooner than the voice allows */
      if (reduce) roll = Math.max(roll, 1.0);
      var c = cur;
      place(c.car, ROUTE.Noun, 0);
      TLK.sfx && TLK.sfx('slide');
      tween(roll, function (k) { place(c.car, ROUTE.Noun, uWait * easeOut(k)); }, function () { if (cur !== c) return; c.ready = performance.now(); lockIn = false; levers(true); });
    }

    function throwSwitch(k, slow) {
      var target = BUF[k].x < SW.x ? 0.42 : -0.32;
      tween(slow ? 0.35 : 0.08, function (t) { blade.rotation.y = blade.rotation.y + (target - blade.rotation.y) * ease(t); });
      var L = LEVER[k]; tween(0.18, function (t) { L.arm.rotation.x = -0.5 + 1.0 * ease(t); }, function () { tween(0.5, function (t) { L.arm.rotation.x = 0.5 - 1.0 * ease(t); }); });
      lampMat.color.set(COL[k]); lampMat.emissive.set(COL[k]);
      TLK.sfx && TLK.sfx('tab');
    }

    function choose(k) {
      if (!cur || lockIn) return; lockIn = true;
      var c = cur, ok = k === c.right, ms = Math.round(performance.now() - c.ready);
      LOG.answers.push({ word: c.word, right: c.right, picked: k, ok: ok, ms: ms, t: +((performance.now() - t0) / 1000).toFixed(2) });
      throwSwitch(k);
      levers(false, { picked: k, right: ok ? k : c.right });
      if (ok) {
        streak++; best = Math.max(best, streak); TLK.sfx && TLK.sfx(streak > 0 && streak % 5 === 0 ? 'combo' : 'right');
        var R = ROUTE[k];
        tween(reduce ? 0.2 : 0.55, function (t) { place(c.car, R, uWait + (1 - uWait) * easeIn(t)); }, function () {
          for (var i = 0; i < 8; i++) puff(new T.Vector3(c.car.position.x + (Math.random() - 0.5) * 0.8, 0.8, c.car.position.z + 0.6), '#ffcf6a', 0.25, 0.5, 1.2);   /* sparks at the buffer */
          TLK.sfx && TLK.sfx('drop');
          hop(c, k);
        });
        cur = null; setTimeout(next, reduce ? 300 : 550);   /* the next car is already rolling in while this one hops onto the train */
      } else {
        streak = 0; LOG.misses++; TLK.sfx && TLK.sfx('wrong');
        var Rw = ROUTE[k], Rr = ROUTE[c.right];
        card(c.it[0], '<b>' + TLK.keys('*' + c.word + '*') + '</b> ' + WHY[c.right]);
        TLVoice.say(c.word + ' ' + WHY[c.right], { q: true });
        tween(0.5, function (t) { place(c.car, Rw, uWait + (0.97 - uWait) * easeIn(t)); }, function () {
          TLK.sfx && TLK.sfx('thunk'); camKick = 0.25;
          tween(0.7, function (t) { place(c.car, Rw, 0.97 - (0.97 - uWait) * easeOut(t)); }, function () {
            throwSwitch(c.right, true);
            tween(1.1, function (t) { place(c.car, Rr, uWait + (0.97 - uWait) * ease(t)); }, function () {
              setTimeout(function () {   /* the car goes back to the siding and comes again soon (third car from now) */
                tween(0.6, function (t) { c.car.position.y = -1.8 * easeIn(t); c.car.scale.setScalar(1 - 0.6 * t); }, function () { scene.remove(c.car); });
                queue.splice(Math.min(2, queue.length), 0, c.it); cur = null; next();
              }, 900);
            });
          });
        });
      }
      hud();
    }

    function hop(c, k) {
      var slot = SLOTS[done]; done++; hud();
      var from = c.car.position.clone(), fromR = c.car.rotation.y, to = new T.Vector3(), sc0 = 1;
      slot.g.getWorldPosition(to); to.y = 0.85;
      tween(reduce ? 0.2 : 0.5, function (t) { var e = ease(t); c.car.position.set(from.x + (to.x - from.x) * e, from.y + (to.y - from.y) * e + Math.sin(Math.PI * t) * 3.2, from.z + (to.z - from.z) * e); c.car.rotation.y = fromR * (1 - e); c.car.scale.setScalar(sc0 - 0.12 * e); }, function () {
        TRAIN.attach(c.car); slot.full = true; slot.band.material.color.set(COL[k]); slot.band.material.emissive.set(COL[k]); slot.band.material.emissiveIntensity = 0.35;
        for (var i = 0; i < 6; i++) puff(new T.Vector3(to.x + (Math.random() - 0.5) * 1.6, 1.0, to.z + 0.8), '#fff7e6', 0.5, 0.8, 0.8);
        TLK.sfx && TLK.sfx('place');
        c.car.userData.holder.visible = true;
        if (done >= GOAL) setTimeout(leave, 500);
      });
    }

    var leaving = false, departed = false;
    function leave() {
      if (leaving) return; leaving = true; $('#levers').hidden = true; card('The morning train is full!', 'It leaves on time. Next: the Market Line.');
      TLVoice.say('The morning train is full. It leaves on time!', { q: true });
      TLK.sfx && TLK.sfx('done');
      whistle();
      var x0 = TRAIN.position.x;
      setTimeout(function () { tween(4.5, function (t) { TRAIN.position.x = x0 + 40 * easeIn(t); wheels.forEach(function (w) { w.rotation.y = -TRAIN.position.x * 2.2; }); if (Math.random() < 0.4) puff(new T.Vector3(TRAIN.position.x + 9.6 + 1.8, 3.3, -8.4), '#f4f1ea', 0.8, 2.0, 2.4); }, function () {
        departed = true; LOG.secs = +((performance.now() - t0) / 1000).toFixed(1); LOG.best = best;
        $('#top').hidden = true; $('#levers').hidden = true; $('#end').hidden = false; $('#end').innerHTML = '<h2>On time!</h2><p>' + GOAL + ' cars on the morning train.</p>' + TLK.main('Next train', 'id="again"');
        $('#again').onclick = function () { location.reload(); };
      }); }, 900);
    }
    function whistle() {   /* the engine's whistle: two soft chords made on the device (no file) */
      try { var AC = window.AudioContext || window.webkitAudioContext, ac = window.__swAC || (window.__swAC = new AC()), t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.08, t + 0.08); g.gain.setValueAtTime(0.08, t + 0.5); g.gain.linearRampToValueAtTime(0, t + 0.62); g.gain.linearRampToValueAtTime(0.08, t + 0.75); g.gain.setValueAtTime(0.08, t + 1.5); g.gain.linearRampToValueAtTime(0, t + 1.8);
        [523, 659, 784].forEach(function (f) { var o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(g); o.start(t); o.stop(t + 1.9); });
      } catch (e) {} }

    /* ---------- every frame ---------- */
    S.onFrame(function (dt, time) {
      for (var i = anim.length - 1; i >= 0; i--) { var a = anim[i]; a.t += dt; var k = Math.min(1, a.t / a.d); a.fn(k); if (k >= 1) { anim.splice(i, 1); if (a.then) a.then(); } }
      for (var j = steam.length - 1; j >= 0; j--) { var p = steam[j]; p.t += dt; var f = p.t / p.life; p.s.position.y += p.up * dt; p.s.scale.setScalar(p.grow * (0.4 + f)); p.s.material.opacity = 0.9 * (1 - f); if (f >= 1) { scene.remove(p.s); p.s.material.dispose(); steam.splice(j, 1); } }
      if (!departed && Math.random() < dt * (1.2 + streak * 0.5)) puff(new T.Vector3(TRAIN.position.x + 9.6 + 1.8, 3.3, -8.4), '#f4f1ea', 0.5, 1.8, 1.4);   /* a streak puffs the engine's steam */
      hM.rotation.z -= dt * (0.05 + streak * 0.12); hH.rotation.z -= dt * (0.004 + streak * 0.01);   /* and speeds the clock hands */
      var holders = [cur && cur.car].concat(SLOTS.length ? [] : []);
      scene.children.forEach(function (o) { if (o.userData && o.userData.holder) o.userData.holder.rotation.y = -o.rotation.y; });
      if (cur && cur.car && cur.car.parent === scene) { var pl = cur.car.userData.plate; LOG.plates.push(Math.round(S.px(pl))); if (LOG.plates.length > 400) LOG.plates.shift(); }
      if (camKick > 0) { camKick = Math.max(0, camKick - dt); cam.position.set(camBase.x + Math.sin(time * 60) * camKick * 0.15, camBase.y, camBase.z); cam.lookAt(look); }
      TRACKS.forEach(function (k) {   /* each lever tile stands under the end of its own track */
        var el = document.querySelector('#levers .lv[data-t="' + k + '"]'); if (!el) return; var v = BUF[k].clone(); v.y = 0; v.project(cam);
        var x = (v.x * 0.5 + 0.5) * innerWidth, w = el.offsetWidth, m = 12; el.style.left = Math.max(m, Math.min(innerWidth - w - m, x - w / 2)) + 'px'; });
      var lpx = Math.sin(time * 2.4) * 0.5 + 0.5; lampMat.emissiveIntensity = 0.9 + lpx * 0.6;
    });

    /* ---------- the boy's hands: tap a lever, or keys 1 and 2 ---------- */
    $('#levers').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b && !b.disabled) choose(b.getAttribute('data-k')); });
    addEventListener('keydown', function (e) { if (e.key === '1' || e.key === '2') { e.preventDefault(); choose(TRACKS[Number(e.key) - 1]); } });

    hud(); levers(false); card('Reb Yona needs a signalman!', 'Send each word car down its track.');
    S.start();
    $('#go').hidden = false;
    $('#go').innerHTML = TLK.main('Start', 'id="startBtn"');
    $('#startBtn').onclick = function () {
      $('#go').hidden = true; TLVoice.start(); TLK.sfx && TLK.sfx('go');
      try { var m = new Audio('sounds/game-music-play.mp3'); m.loop = true; m.volume = 0.18; m.play().catch(function () {}); } catch (e) {}
      TLVoice.say('Good morning, signalman! Naming words go to Noun. Doing words go to Verb.', { q: true });
      setTimeout(next, 600);
    };
    window.SWITCH_PLAY = { choose: choose, state: function () { return { done: done, ready: !!(cur && !lockIn), word: cur && cur.word, right: cur && cur.right, leaving: leaving, departed: departed }; } };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
