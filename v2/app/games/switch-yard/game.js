/* v2/app/games/switch-yard/game.js: THE SWITCH YARD 2.0 (seat 3G, 2026-12-16), the port of 1.0's row G-E3.
   The yard scene is 1.0's (tools/game-switch/sample/src/yard.js on claude/work-game-G-E3-1, after its gate 2 review 1): the yard runs away
   from the boy, each track leads into its own train, a word car rolls in, he pulls a lever and the car runs down that track and couples on.
   Made general for 2.0: 2, 3 or 4 tracks (1.0's lines have up to 4), two-word lines (the levers are two words of the car: find it, pick the
   word for the gap), every line of the bank (bank.js), and 2.0's stage (../../stage/stage.js: preview money, streak, stars, voice).
   THE SKILL IS THE MOVE: the lever he pulls IS the word's job. A right car couples on; a wrong one bumps to a stop before the wrong train, the
   switch is thrown the right way, the WHY card says why in kid words with "How to do it", and the car comes back 2 later (no pay), with a
   fresh car of the same kind later. No timer.
   The painted pictures /pics/game-e3-signalman.webp /pics/game-e3-wagon-back.webp /pics/game-e3-engine-back.webp; the painted models from the library (named so v2/build.js copies them): /models/game-guide.glb /models/game-boy.glb /models/game-house-2.glb
   /models/game-pine-2.glb /models/game-lantern-2.glb (Reb Yona, the signalman, the town; review 1: "use the painted set").
   THE HANDOFF (games/half.js): ?skill=<code>&from=lesson opens the first line of his rung he has not passed; the end card's gold button is
   "Back to the lesson" (postMessage 'half-done'). ?lv=<id> opens a line. Money: the stage shows the server's rates as PREVIEW only. */
(function () {
  'use strict';
  var B = window.SWBANK, S = window.STAGE, $ = function (s) { return document.querySelector(s); };
  var KEY = 'switch2', RUN = 12, REVIEW = 2, PASS = 0.8, FONT = "Andika, 'Trebuchet MS', system-ui, sans-serif";   /* NEVER BEND 13: the round a and g, on the word plates too */
  if (document.fonts && document.fonts.load) document.fonts.load('700 40px Andika');
  /* recorded sounds from art/sounds (GDIR change 6; named so v2/build.js copies them): /sounds/game-sfx-couple.mp3 /sounds/game-sfx-lever.mp3
     /sounds/game-sfx-rails.mp3 /sounds/sfx-bump-1.mp3 /sounds/sfx-bump-2.mp3 /sounds/sfx-animal-goats.mp3 /sounds/sfx-whoosh.mp3 /sounds/game-jingle-summit.mp3; music: /sounds/game-music-play.mp3 */
  var SND = {};
  function sfx(n, v) { if (S.mute) return; try { var a = (SND[n] = SND[n] || new Audio('/sounds/' + n + '.mp3')).cloneNode(); a.volume = v == null ? 0.7 : v; var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
  var MUS = { a: null, on: false };
  function music(on) { MUS.on = !!on; try { if (!MUS.a) { MUS.a = new Audio('/sounds/game-music-play.mp3'); MUS.a.loop = true; MUS.a.volume = 0.32; }
    if (MUS.on && !S.mute) { var pr = MUS.a.play(); if (pr && pr.catch) pr.catch(function () {}); } else MUS.a.pause(); } catch (e) {} }
  setInterval(function () { if (MUS.a && MUS.on) { if (S.mute && !MUS.a.paused) MUS.a.pause(); else if (!S.mute && MUS.a.paused) music(true); } }, 800);   /* the mute button stops the music too */
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function easeOut(t) { t = Math.max(0, Math.min(1, t)); return 1 - (1 - t) * (1 - t); }
  function easeIn(t) { t = Math.max(0, Math.min(1, t)); return t * t; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var P = load();
  function load() { try { var p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, seen: false }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
  function passed(id) { return !!(P.lv[id] && P.lv[id].pass); }
  function nextLevel() { return B.levels.filter(function (l) { return !passed(l.id); })[0] || B.levels[0]; }

  S.mount({ grower: { label: 'Cars on the trains', slots: RUN }, key: 'switch-yard' });

  /* ======================= THE WORLD: 1.0's yard, any number of tracks ======================= */
  var W = null;
  function flatWorld() {   /* no 3D on this machine: the cards and levers are the whole game; the world only waits a moment */
    function later(fn, ms) { if (fn) setTimeout(fn, reduce ? 50 : ms); }
    return { flat: true, say: function () {}, setTracks: function () {}, setNight: function () {}, arrive: function (w, secs, done) { later(done, 500); }, right: function (k, done) { later(done, 300); },
      wrong: function (k, r, done) { later(done, 600); }, leave: function (done) { later(done, 600); }, streak: function () {}, talk: function () {}, signal: function () {}, cheer: function () {} };
  }
  function makeWorld(St) {
    var T = St.THREE, scene = St.scene, cam = St.camera, tall = innerWidth / innerHeight < 1;
    var m4 = new T.Matrix4(), q = new T.Quaternion(), e3 = new T.Euler(), v1 = new T.Vector3();
    var SW = new T.Vector3(0, 0, 0.6), IN0 = new T.Vector3(0, 0, 30), WAIT = new T.Vector3(0, 0, 2.2), Z0 = -3.4, STEP = 2.45, SLOTS = 7;
    var blown = 0, anim = [], steam = [], rain = null, pan = 0, panTo = 0, follow = null, camKick = 0, streakN = 0, talking = 0, hop = 0;
    function tween(dur, fn, then) { anim.push({ t: 0, d: Math.max(0.01, reduce ? Math.min(dur, 0.25) : dur), fn: fn, then: then }); }
    /* MONDAY section 2 (seat G-SWITCH, 2026-12-22): the yard moves. The shared GFX kit (stage/gfx-kit.js, seat GFX-KIT) gives one pooled
       spark / dust / firework system and crisp world labels; the game plays the same without it (no WebGL kit, an old browser).
       Calm (S.calm(): reduced motion, ?calm=1) keeps the camera still and the kit cuts its sparks to a quarter. Nothing here is a timer on him:
       every move starts from his answer or from the car he is about to read, and the levers wake exactly when they did before. */
    var FX = null, QL = null, ride = null, baseFov = 46, quipN = 0;
    function still() { return reduce || (S.calm && S.calm()); }
    if (still()) { document.documentElement.classList.add('gk-still'); if (window.GKIT && window.GKIT.still) window.GKIT.still(true); }   /* REV G-SWITCH 1: ?calm=1 / the app's Calm reach the kit too (it cuts sparks to a quarter, one firework shell) */
    import('/stage/gfx-kit.js').then(function (m) { var G = m.default || window.GFX; if (!G) return; FX = G.fx(scene, cam, null); FX.night = !!api._night;
      QL = G.labels(cam, document.getElementById('stage')); }).catch(function () {});
    function quip(obj, text, ms) {   /* a short line in the world, over the one who says it (never on the card, never over the levers) */
      if (!QL || !obj) return; var el = document.createElement('div'); el.className = 'sw-quip'; el.textContent = text;
      var it = QL.pin(el, obj.getWorldPosition(new T.Vector3()).add(new T.Vector3(0, 2.6, 0)), { scale: false, row: 'q' + quipN });   /* a row of one: the kit keeps it inside the screen (390) */ setTimeout(function () { QL.drop(it); }, ms || 1800); }
    function pick(a) { quipN++; return a[quipN % a.length]; }

    /* the painted gold sky on the kit's dome (1.0: GAME-ART items 21-24) */
    if (St.skyDome) new T.TextureLoader().load('/pics/game-sky-gold-1.webp', function (t) {
      t.colorSpace = T.SRGBColorSpace; t.wrapS = T.MirroredRepeatWrapping; t.repeat.set(3, 2); t.offset.set(0, -1);
      var m = St.skyDome.material; if (m.map) m.map.dispose(); m.map = t; m.needsUpdate = true; });

    /* ---------- what never changes: the ground, the station hall, the Golden City, the hills (1.0, as it was) ---------- */
    St.ground('trail', 400, 3);
    /* the station hall is its painting (GDIR change 3, order GAME-E3-2: game-e3-station), standing at the end of the yard */
    var stImg = new Image(); stImg.onload = function () { var hall = St.cutout(stImg, 15); hall.position.set(0, 0, -46); scene.add(hall); }; stImg.src = '/pics/game-e3-station.webp';
    var seedC = 5; function rc() { seedC = (seedC * 16807) % 2147483647; return seedC / 2147483647; }
    var houseMat = St.mat('plaster', 1, 1, { tint: '#ffffff' }), NH = 70, houses = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), houseMat, NH), TINTS = ['#f4dcae', '#ecd09c', '#f8e6c4', '#e8c896', '#f0d4a4'], col = new T.Color();
    for (var hi = 0; hi < NH; hi++) {
      var side = hi % 2 ? 1 : -1, hx = side * (17 + rc() * 50), hz = -34 - rc() * 34, hw = 3 + rc() * 5, hh = 2.5 + rc() * 6, hd = 3 + rc() * 4;
      if (hi > 50) { hx = -50 + rc() * 100; hz = -52 - rc() * 14; }
      m4.compose(v1.set(hx, hh / 2, hz), q.identity(), new T.Vector3(hw, hh, hd)); houses.setMatrixAt(hi, m4); houses.setColorAt(hi, col.set(TINTS[hi % 5]));
    }
    houses.castShadow = true; houses.receiveShadow = true; scene.add(houses);
    var capMat = St.mat('stone', 1, 0.25, { tint: '#ffe9c4' }), caps = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), capMat, NH);
    var winMat = St.mat('slate', 1, 1, { tint: '#3a2c1e', rough: 1 }), wins = new T.InstancedMesh(new T.BoxGeometry(0.7, 1.1, 0.12), winMat, NH * 2), hm = new T.Matrix4(), hp = new T.Vector3(), hs = new T.Vector3();
    for (var hj = 0; hj < NH; hj++) { houses.getMatrixAt(hj, hm); hm.decompose(hp, q, hs);
      m4.compose(v1.set(hp.x, hs.y + 0.18, hp.z), q.identity(), new T.Vector3(hs.x + 0.25, 0.36, hs.z + 0.25)); caps.setMatrixAt(hj, m4);
      for (var wk = 0; wk < 2; wk++) { m4.compose(v1.set(hp.x + (wk ? 0.25 : -0.25) * hs.x, Math.min(hs.y - 1, 1.6 + (hs.y > 5 ? 2.2 * wk : 0)), hp.z + hs.z / 2 + 0.04), q.identity(), new T.Vector3(1, 1, 1)); wins.setMatrixAt(hj * 2 + wk, m4); } }
    caps.castShadow = true; scene.add(caps); scene.add(wins);
    var wall = new T.Mesh(new T.BoxGeometry(240, 10, 2.5), St.mat('plaster', 24, 1, { tint: '#e8cc98' })); wall.position.set(0, 5, -78); wall.receiveShadow = true; scene.add(wall);
    var towers = new T.InstancedMesh(new T.BoxGeometry(6, 15, 6), St.mat('plaster', 1, 2, { tint: '#e2c48e' }), 11);
    for (var ti = 0; ti < 11; ti++) { m4.makeTranslation((ti - 5) * 20, 7.5, -77); towers.setMatrixAt(ti, m4); } scene.add(towers);
    var hillMat = St.mat('meadow', 8, 2, { tint: '#c4ad7a' });
    [[-140, -170, 100], [0, -190, 120], [140, -170, 100]].forEach(function (hl) { var hill = new T.Mesh(new T.SphereGeometry(hl[2], 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), hillMat); hill.scale.y = 0.3; hill.position.set(hl[0], 0, hl[1]); scene.add(hill); });

    var wheelGeo = new T.CylinderGeometry(0.42, 0.42, 0.16, 18), wheelMat = St.mat('granite', 1, 1, { tint: '#3a3a3a', metal: 0.5, rough: 0.5 });
    var puffTex = (function () { var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
    function puff(pos, color, size, life, up) { var sp = new T.Sprite(new T.SpriteMaterial({ map: puffTex, color: color || '#ffffff', transparent: true, depthWrite: false, opacity: 0.9 })); sp.position.copy(pos); sp.scale.setScalar(size || 0.6); scene.add(sp); steam.push({ s: sp, t: 0, life: life || 1.4, up: up == null ? 1.6 : up, grow: (size || 0.6) * 2.4 }); }
    var railMat = St.mat('granite', 1, 30, { metal: 0.55, rough: 0.4, tint: '#a8a29a' }), sleeperMat = St.mat('wood', 1, 0.25, { tint: '#8a6a4a' });
    var carBodyMat = St.mat('wood', 1, 1, { tint: '#c7a47a' }), carRoofMat = St.mat('slate', 1, 1, { tint: '#7d8794' }), goldRoofMat = St.mat('brass', 1, 1, { metal: 0.6, rough: 0.35 });

    /* Reb Yona, the stationmaster (the shared game-guide picture until GAME-E3-1 arrives), and the station clock: set on the yard */
    var yona = null, boy = null, yBase = 0;
    (function () { var yImg = new Image(); yImg.onload = function () { yona = St.cutout(yImg, 2.3); scene.add(yona); place0(); };   /* his own painting (GAME-E3-2: game-e3-reb-yona) */
      yImg.onerror = function () { St.model('game-guide').then(function (o) { if (o) { o.scale.setScalar(1.25); yona = o; scene.add(o); place0(); } }); }; yImg.src = '/pics/game-e3-reb-yona.webp'; })();
    /* the travellers (GAME-E3-2: game-e3-travellers): a father and his two sons wait on the platform for their train, and wave as it pulls out */
    var engImg = null; (function () { var i = new Image(); i.onload = function () { engImg = i; }; i.src = '/pics/game-e3-engine.webp'; })();
    var trav = null, wave = 0; (function () { var tImg = new Image(); tImg.onload = function () { trav = St.cutout(tImg, 2.0); scene.add(trav); place0(); }; tImg.src = '/pics/game-e3-travellers.webp'; })();
    /* the boy: the signalman at the lever frame, his back to us, looking down the yard */
    (function () { var bImg = new Image(); bImg.onload = function () { boy = St.cutout(bImg, 2.1); scene.add(boy); place0(); };
      bImg.onerror = function () { St.model('game-boy').then(function (o) { if (!o) return; o.scale.setScalar(1.0); o.rotation.y = Math.PI * 0.85; boy = o; scene.add(o); place0(); }); }; bImg.src = '/pics/game-e3-signalman.webp'; })();
    /* the painted wagon and engine seen from behind; the wagon's own painted rails are cut off, the yard has rails */
    var wagCv = null, engBack = null;
    (function () { var i = new Image(); i.onload = function () { var h = Math.round(i.height * 0.78), c = document.createElement('canvas'); c.width = i.width; c.height = h; c.getContext('2d').drawImage(i, 0, 0, i.width, h, 0, 0, i.width, h); wagCv = c; dress(); }; i.src = '/pics/game-e3-wagon-back.webp'; })();
    (function () { var i = new Image(); i.onload = function () { engBack = i; dress(); }; i.src = '/pics/game-e3-engine-back.webp'; })();
    /* the painted town near the yard: houses, pines and the platform lanterns from the shared library (the far city stays instanced) */
    Promise.all(['game-house-2', 'game-pine-2'].map(function (id) { return St.model(id); })).then(function (m) {
      var hs = m[0], pn = m[1], sd = 11;
      if (hs) [[-1, -16, 0.5], [1, -18, -0.5], [-1, -27, 0.3], [1, -29, -0.3], [-1, -38, 0.2], [1, -40, -0.2], [-1, -8, 0.7], [1, -9, -0.7]].forEach(function (h, i) {
        var o = i ? hs.clone(true) : hs; o.position.set(h[0] * (sd + 4 + (i % 3) * 2.5), 0, h[1]); o.rotation.y = h[2] + (h[0] < 0 ? Math.PI / 2 : -Math.PI / 2); o.scale.setScalar(1.7); scene.add(o); });
      if (pn) for (var i = 0; i < 12; i++) { var o = i ? pn.clone(true) : pn, sx = i % 2 ? 1 : -1; o.position.set(sx * (sd - 2.5 + (i % 4) * 0.9), 0, 6 - i * 3.6); o.scale.setScalar(1.6 + (i % 3) * 0.3); o.rotation.y = i; scene.add(o); }
    });
    var clock = new T.Group(); scene.add(clock);
    var cpost = St.mesh(new T.CylinderGeometry(0.1, 0.13, 3.0, 10), 'slate', 1, 2); cpost.position.y = -1.6; clock.add(cpost);
    clock.add(St.mesh(new T.TorusGeometry(0.62, 0.08, 10, 36), 'brass', 1, 1, { metal: 0.7, rough: 0.3 }));
    var fc = document.createElement('canvas'); fc.width = fc.height = 256; var fx = fc.getContext('2d'); fx.fillStyle = '#f6efdd'; fx.beginPath(); fx.arc(128, 128, 126, 0, 7); fx.fill();
    fx.strokeStyle = '#3a2a14'; for (var h = 0; h < 12; h++) { var an = h / 12 * Math.PI * 2; fx.lineWidth = h % 3 ? 6 : 12; fx.beginPath(); fx.moveTo(128 + Math.sin(an) * 92, 128 - Math.cos(an) * 92); fx.lineTo(128 + Math.sin(an) * 116, 128 - Math.cos(an) * 116); fx.stroke(); }
    var ft = new T.CanvasTexture(fc); ft.colorSpace = T.SRGBColorSpace;
    var face = new T.Mesh(new T.CircleGeometry(0.6, 36), new T.MeshStandardMaterial({ map: ft, emissive: '#fff4d8', emissiveMap: ft, emissiveIntensity: 0.4, roughness: 0.7 })); face.position.z = 0.03; clock.add(face);
    var handMat = St.mat('slate', 1, 1, { tint: '#2a1c0c', rough: 0.6 });
    var hH = new T.Mesh(new T.BoxGeometry(0.06, 0.36, 0.03), handMat); hH.geometry.translate(0, 0.16, 0); hH.position.z = 0.06; clock.add(hH);
    var hM = new T.Mesh(new T.BoxGeometry(0.04, 0.52, 0.03), handMat); hM.geometry.translate(0, 0.24, 0); hM.position.z = 0.08; clock.add(hM);
    hH.rotation.z = -Math.PI * 2 * (7 / 12); hM.rotation.z = 0;
    var lampMat = St.mat('plaster', 1, 1, { tint: '#ffd27a', rough: 0.4 }); lampMat.emissive.set('#ffb02e'); lampMat.emissiveIntensity = 1.2;

    /* ---------- the yard for a line: n tracks, a train on each, the switch, the levers, the island platforms ---------- */
    var Y = null, LINE = [], COLS = [], TRAIN = [], LEVER = [], blade = null;
    function spacing(n) { return n === 2 ? (tall ? 5.8 : 6.6) : n === 3 ? (tall ? 3.4 : 4.2) : (tall ? 2.85 : 3.5); }
    function branch(k) { var x = LINE[k]; return [SW.clone(), new T.Vector3(x * 0.18, 0, SW.z - 1.6), new T.Vector3(x * 0.78, 0, SW.z - 3.6), new T.Vector3(x, 0, SW.z - 5.2), new T.Vector3(x, 0, Z0 - SLOTS * STEP - 8)]; }
    function routeTo(k, zEnd) { var b = branch(k); b[b.length - 1] = new T.Vector3(LINE[k], 0, zEnd); return new T.CatmullRomCurve3([IN0.clone(), WAIT.clone()].concat(b), false, 'centripetal'); }
    function uOf(curve, pt) { var best = 0, bd = 1e9; for (var i = 0; i <= 300; i++) { var p = curve.getPointAt(i / 300), dd = p.distanceToSquared(pt); if (dd < bd) { bd = dd; best = i / 300; } } return best; }
    /* put the painted engine and the empty painted wagons on every train (when the pictures are in; the drawn ones stay as the fallback) */
    function dress() {
      var sp = LINE.length > 1 ? Math.abs(LINE[1] - LINE[0]) : 5;
      TRAIN.forEach(function (tr, k) {
        if (engBack && !tr.engPic) { var eh = Math.min(3.4, sp * 0.95); tr.engPic = St.cutout(engBack, eh); tr.engPic.position.set(0, 0, k * 0.05); tr.eng.add(tr.engPic);
          tr.eng.children.forEach(function (o) { if (o !== tr.engPic) o.visible = false; }); }
        if (wagCv) tr.slots.forEach(function (sl, i) { if (sl.wag) return; sl.wag = St.cutout(wagCv, Math.min(1.5, sp * 0.45)); sl.wag.position.set(0, 0.05, 0); sl.g.add(sl.wag); if (i < tr.next) sl.wag.visible = false; else sl.deck.visible = sl.band.visible = false; });
      });
    }
    function setTracks(colors) {
      if (Y) { scene.remove(Y); Y.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); }
      Y = new T.Group(); scene.add(Y); var n = colors.length, sp = spacing(n), sleepers = [];
      LINE = colors.map(function (c, i) { return (i - (n - 1) / 2) * sp; }); COLS = colors.slice(); TRAIN = []; LEVER = [];
      var span = LINE[n - 1] - LINE[0];
      var bed = St.mesh(new T.BoxGeometry(span + 4.2, 0.1, 80), 'gravel', 3, 28); bed.position.set(0, 0.03, -12); bed.castShadow = false; Y.add(bed);
      function lay(curve) {
        var L = curve.getLength(), m = Math.max(2, Math.round(L / 0.62)), i;
        for (i = 0; i <= m; i++) { var u = i / m, p = curve.getPointAt(u), tg = curve.getTangentAt(u); sleepers.push({ p: p, a: Math.atan2(tg.x, tg.z) }); }
        [-0.5, 0.5].forEach(function (off) {
          var pts = []; for (i = 0; i <= m * 2; i++) { var u2 = i / (m * 2), p2 = curve.getPointAt(u2), t2 = curve.getTangentAt(u2); pts.push(new T.Vector3(p2.x + t2.z * off, p2.y + 0.2, p2.z - t2.x * off)); }
          var tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), m * 2, 0.06, 6, false), railMat); tube.castShadow = true; tube.receiveShadow = true; Y.add(tube);
        });
      }
      lay(new T.LineCurve3(new T.Vector3(0, 0, APPZ), SW));   /* the last straight before the points; the approach before it changes car to car (setApproach) */
      if (!APPG) setApproach('straight');
      LINE.forEach(function (x, k) { lay(new T.CatmullRomCurve3(branch(k), false, 'centripetal')); });
      var inst = new T.InstancedMesh(new T.BoxGeometry(1.7, 0.14, 0.32), sleeperMat, sleepers.length);
      sleepers.forEach(function (s, i) { e3.set(0, s.a + Math.PI / 2, 0); q.setFromEuler(e3); m4.compose(v1.set(s.p.x, s.p.y + 0.1, s.p.z), q, new T.Vector3(1, 1, 1)); inst.setMatrixAt(i, m4); });
      inst.receiveShadow = true; Y.add(inst);
      /* the switch blade and its signal */
      blade = new T.Group(); blade.position.set(SW.x, 0.24, SW.z + 0.9); Y.add(blade);
      var bl = St.mesh(new T.BoxGeometry(0.12, 0.1, 2.4), 'brass', 1, 1, { metal: 0.6, rough: 0.35 }); bl.position.z = -1.2; blade.add(bl);
      var sig = new T.Group(); sig.position.set(LINE[0] - 0.4 + (n === 2 ? 1.0 : 0), 0, SW.z - 2.6); if (n > 2) sig.position.x = (LINE[0] + LINE[1]) / 2 + 0.6;   /* beside the clock, clear of Reb Yona (review SW-1-FIX) */ Y.add(sig);
      var pole = St.mesh(new T.CylinderGeometry(0.08, 0.1, 2.8, 10), 'slate', 1, 2); pole.position.y = 1.4; sig.add(pole);
      var head = St.mesh(new T.BoxGeometry(0.5, 0.7, 0.35), 'slate', 1, 1); head.position.y = 2.9; sig.add(head);
      var lamp = new T.Mesh(new T.SphereGeometry(0.15, 16, 10), lampMat); lamp.position.set(0, 2.95, 0.2); sig.add(lamp);
      /* the lever frame by the switch: one lever per track, its knob in the track's colour */
      var fw = Math.max(5.4, span * 0.62 + 2), frame = St.mesh(new T.BoxGeometry(fw, 0.4, 0.9), 'wood', 2, 1, { tint: '#8a5a32' }); frame.position.set(0, 0.2, SW.z + 4.4); Y.add(frame);
      LINE.forEach(function (x, k) {
        var lev = new T.Group(); lev.position.set(n === 2 ? (k ? 1 : -1) * (tall ? 1.6 : 1.9) : x * 0.6, 0.4, SW.z + 4.4); Y.add(lev);
        var arm = new T.Group(); lev.add(arm);
        var rod = St.mesh(new T.CylinderGeometry(0.06, 0.06, 1.5, 8), 'brass', 1, 1, { metal: 0.6, rough: 0.35 }); rod.position.y = 0.75; arm.add(rod);
        var knob = new T.Mesh(new T.SphereGeometry(0.17, 14, 10), St.mat('plaster', 1, 1, { tint: COLS[k], rough: 0.45 })); knob.position.y = 1.5; arm.add(knob);
        arm.rotation.x = 0.45; LEVER.push({ g: lev, arm: arm });
      });
      /* an island platform between each two trains, with its canopy; the first one holds the benches */
      for (var k = 0; k < n - 1; k++) {
        var pw = LINE[k + 1] - LINE[k] - 2.2, px = (LINE[k] + LINE[k + 1]) / 2;
        var plat = St.mesh(new T.BoxGeometry(pw, 0.9, 30), 'stone', Math.max(1, pw / 2.5), 12, { tint: '#ffe9c4' }); plat.position.set(px, 0.45, Z0 - 13); Y.add(plat);
        var top = St.mesh(new T.BoxGeometry(pw, 0.08, 30), 'plaster', 2, 12, { tint: '#efdcb8' }); top.position.set(px, 0.92, Z0 - 13); Y.add(top);
        var canopy = St.mesh(new T.BoxGeometry(pw + 1.6, 0.25, 12), 'slate', 2, 6, { tint: '#c8d0da' }); canopy.position.set(px, 4.4, Z0 - 22); Y.add(canopy);
        var posts = new T.InstancedMesh(new T.CylinderGeometry(0.11, 0.14, 3.5, 10), St.mat('brass', 1, 2, { metal: 0.5, rough: 0.4, tint: '#6b5a3a' }), 10);
        for (var pi = 0; pi < 5; pi++) [-1, 1].forEach(function (sx, j) { m4.makeTranslation(px + sx * Math.max(0.2, pw / 2 - 0.4), 2.65, Z0 - 16.5 - pi * 2.8); posts.setMatrixAt(pi * 2 + j, m4); });
        posts.castShadow = true; Y.add(posts);
        (function (px, pw) { St.model('game-lantern-2').then(function (o) { if (!o || !Y) return; var y0 = Y;
          [-1, 1].forEach(function (sx, j) { [0, 1].forEach(function (zi) { var l = (j || zi) ? o.clone(true) : o; l.scale.setScalar(0.9); l.position.set(px + sx * Math.max(0.1, pw / 2 - 0.35), 0.92, Z0 - 6 - zi * 7); y0.add(l); }); }); }); })(px, pw);
      }
      /* the trains: an engine at the far end and open wagons, one train per track */
      LINE.forEach(function (x, k) {
        var g = new T.Group(); g.position.set(x, 0, 0); Y.add(g); var tr = { g: g, slots: [], next: 0 };
        var eng = new T.Group(); eng.position.z = Z0 - SLOTS * STEP - 2.6; g.add(eng);
        var boiler = St.mesh(new T.CylinderGeometry(0.85, 0.85, 3.6, 20), 'slate', 2, 1, { tint: COLS[k], rough: 0.45, metal: 0.3 }); boiler.rotation.x = Math.PI / 2; boiler.position.set(0, 1.6, -0.6); eng.add(boiler);
        [-1.6, -0.4, 0.8].forEach(function (z) { var band = St.mesh(new T.TorusGeometry(0.86, 0.05, 6, 24), 'brass', 1, 1, { metal: 0.7, rough: 0.3 }); band.position.set(0, 1.6, z); eng.add(band); });
        var cab = St.mesh(new T.BoxGeometry(1.9, 2.2, 1.7), 'wood', 1, 1, { tint: '#7a4a28' }); cab.position.set(0, 1.8, 1.9); eng.add(cab);
        var cabRoof = St.mesh(new T.BoxGeometry(2.2, 0.18, 2.0), 'slate', 1, 1, { tint: '#7d8794' }); cabRoof.position.set(0, 3.0, 1.9); eng.add(cabRoof);
        var stack = St.mesh(new T.CylinderGeometry(0.3, 0.22, 1.1, 12), 'granite', 1, 1, { tint: '#2a2a2a' }); stack.position.set(0, 2.9, -1.8); eng.add(stack); tr.stack = stack;
        var fr = St.mesh(new T.BoxGeometry(1.7, 0.35, 5.2), 'granite', 1, 2, { tint: '#3a3632' }); fr.position.set(0, 0.62, 0); eng.add(fr);
        [-1.7, -0.5, 0.7, 1.9].forEach(function (z) { [-0.72, 0.72].forEach(function (wx) { var w = new T.Mesh(wheelGeo, wheelMat); w.rotation.z = Math.PI / 2; w.position.set(wx, 0.45, z); eng.add(w); }); });
        for (var si = 0; si < SLOTS; si++) {
          var wg = new T.Group(); wg.position.z = Z0 - si * STEP; g.add(wg);
          var deck = St.mesh(new T.BoxGeometry(1.5, 0.26, 2.15), 'wood', 1, 1, { tint: '#9a7448' }); deck.position.y = 0.7; wg.add(deck);
          var band2 = new T.Mesh(new T.BoxGeometry(1.52, 0.12, 2.17), St.mat('plaster', 1, 1, { tint: '#8a7a62', rough: 0.8 })); band2.position.y = 0.88; wg.add(band2);
          tr.slots.push({ g: wg, band: band2, deck: deck, z: Z0 - si * STEP });
        }
        tr.slots.reverse();   /* fill from the engine end, so each car rolls up to the one before it */
        tr.eng = eng; TRAIN.push(tr);
      });
      dress(); place0(); fit();
    }
    function place0() {   /* Reb Yona and the clock at the front of the platform he sees first */
      var n = LINE.length, px = n ? (n === 2 ? 0 : (LINE[0] + LINE[1]) / 2) : 0;
      clock.position.set(px + (n > 2 ? 0.6 : 0.3), 3.5, Z0 - 2.4);
      if (yona) { yona.position.set(px - (tall ? 0.55 : 0.8) * (n > 2 ? 0.9 : 1), 0.92, Z0 - 2.0); yBase = 0.92; }
      if (trav) trav.position.set(n === 2 ? px + (tall ? 1.6 : 2.4) : (LINE[n - 2] + LINE[n - 1]) / 2, 0.92, Z0 - 4.5);
      if (boy) boy.position.set(tall ? -3.25 : -4.9, 0, SW.z + (tall ? 3.3 : 3.9));   /* clear of the lever buttons at 1366 */
    }
    /* ===== CHANGING ROUTES (G-SWITCH, session_01T4M7XoQFsLuFqVXaYwoq4j, 2026-12-23; HANDOFF next step 3, Meir: "routes and goals that
       change ... boosts, rewards and unlocks"): the line he drives in on is not the same every car. Between z 24 and 11 it is, car to car
       (shuffled, never the same twice in a row): straight; a HUMP BRIDGE over a stream (uphill he loses speed unless he pushes Go,
       downhill it runs, so he brakes before the points); an S-BEND round the water tower. FULL STEAM (3 first-try rights in a row) opens
       the EXPRESS VIADUCT for the next car: a high stone bridge with golden rails, the reward his grammar earned. The last straight
       (z 8 to the points), the goat, crates, birds and the stop board are unchanged. Calm, a golden car and a down grade keep it straight. */
    var appMats = null, APPZ = 8, RZ0 = 11, RZ1 = 24, APP = { kind: 'straight', a: 0, h: 0 }, APPG = null, appBag = [], appLast = '';
    function appAt(z, out) { out = out || { x: 0, y: 0 }; out.x = 0; out.y = 0; if (z <= RZ0 || z >= RZ1 || APP.kind === 'straight') return out;
      var t = (RZ1 - z) / (RZ1 - RZ0);
      if (APP.kind === 'bend') out.x = APP.a * (1 - Math.cos(2 * Math.PI * t)) / 2;
      else out.y = APP.h * Math.sin(Math.PI * t) * (t < 0.15 || t > 0.85 ? 1 : 1);
      return out; }
    function appSlope(z) { var a = appAt(z), b = appAt(z - 0.3); return (b.y - a.y) / 0.3; }   /* + going up as he drives toward the points */
    function setApproach(kind) {
      APP = { kind: kind, a: kind === 'bend' ? (Math.random() < 0.5 ? -2.6 : 2.6) : 0, h: kind === 'hill' ? 1.25 : kind === 'express' ? 2.3 : 0 };
      if (APPG) { scene.remove(APPG); APPG.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); }); }   /* materials are shared (St.mat, railMat, appMats), so only geometry is freed */
      APPG = new T.Group(); scene.add(APPG);
      var pts = []; for (var z = IN0.z; z >= APPZ - 0.01; z -= 0.5) { var a = appAt(z); pts.push(new T.Vector3(a.x, a.y, z)); }
      var curve = new T.CatmullRomCurve3(pts, false, 'centripetal'), L = curve.getLength(), m = Math.max(2, Math.round(L / 0.62)), i, sl = [];
      if (!appMats) { var gm = railMat.clone(); gm.color.set('#ffd24a'); gm.emissive = new T.Color('#c98a00'); gm.emissiveIntensity = 0.55;
        appMats = { gold: gm, wood: new T.MeshStandardMaterial({ color: '#4a9ad8', roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.88 }), stone: new T.MeshStandardMaterial({ color: '#3f86c4', roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.88 }) }; }
      var rm = kind === 'express' ? appMats.gold : railMat;
      for (i = 0; i <= m; i++) { var u = i / m, p = curve.getPointAt(u), tg = curve.getTangentAt(u); sl.push({ p: p, a: Math.atan2(tg.x, tg.z) }); }
      [-0.5, 0.5].forEach(function (off) { var rp = []; for (i = 0; i <= m * 2; i++) { var u2 = i / (m * 2), p2 = curve.getPointAt(u2), t2 = curve.getTangentAt(u2); rp.push(new T.Vector3(p2.x + t2.z * off, p2.y + 0.2, p2.z - t2.x * off)); }
        var tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rp), m * 2, 0.06, 6, false), rm); tube.castShadow = true; APPG.add(tube); });
      var inst = new T.InstancedMesh(new T.BoxGeometry(1.7, 0.14, 0.32), sleeperMat, sl.length);
      sl.forEach(function (x, j) { e3.set(0, x.a + Math.PI / 2, 0); q.setFromEuler(e3); m4.compose(v1.set(x.p.x, x.p.y + 0.1, x.p.z), q, new T.Vector3(1, 1, 1)); inst.setMatrixAt(j, m4); });
      inst.receiveShadow = true; APPG.add(inst);
      if (kind === 'hill' || kind === 'express') {   /* the bridge under the rails: a wooden trestle over a stream, or the high stone viaduct */
        var stone = kind === 'express', deckM = stone ? St.mat('granite', 1, 1, { tint: '#c9b48a', rough: 0.8 }) : St.mat('wood', 1, 1, { tint: '#7a5232' }), postM = stone ? deckM : St.mat('wood', 1, 1, { tint: '#5e3e22' });
        for (z = RZ1 - 0.6; z > RZ0 + 0.5; z -= stone ? 2.6 : 1.3) { var a2 = appAt(z); if (a2.y < 0.25) continue;
          var post = new T.Mesh(stone ? new T.BoxGeometry(2.0, a2.y, 1.1) : new T.CylinderGeometry(0.09, 0.11, a2.y, 6), postM);
          if (stone) { post.position.set(0, a2.y / 2 - 0.02, z); post.castShadow = true; APPG.add(post); }
          else [-0.75, 0.75].forEach(function (px) { var pp = post.clone(); pp.position.set(px, a2.y / 2, z); APPG.add(pp); }); }
        var dks = []; for (z = RZ1 + 0.3; z > RZ0 - 0.3; z -= 0.5) dks.push(z);   /* the deck: one instanced mesh (one draw call on a Chromebook) */
        var deck = new T.InstancedMesh(new T.BoxGeometry(stone ? 2.3 : 1.9, 0.16, 0.56), deckM, dks.length);
        dks.forEach(function (z3, j) { var b1 = appAt(z3), b2 = appAt(z3 - 0.5); e3.set(Math.atan2(b2.y - b1.y, 0.5), 0, 0); q.setFromEuler(e3); m4.compose(v1.set(0, (b1.y + b2.y) / 2 - 0.05, z3 - 0.25), q, new T.Vector3(1, 1, 1)); deck.setMatrixAt(j, m4); });
        deck.receiveShadow = true; APPG.add(deck);
        var water = new T.Mesh(new T.PlaneGeometry(26, 3.4), stone ? appMats.stone : appMats.wood);
        water.rotation.x = -Math.PI / 2; water.position.set(0, 0.06, (RZ0 + RZ1) / 2); APPG.add(water); APP.water = water; }
      if (kind === 'bend') {   /* the water tower he swings round, on the inside of the bend */
        var tx = APP.a * 0.15, tz = (RZ0 + RZ1) / 2, tw = new T.Group(); tw.position.set(-Math.sign(APP.a) * 1.4 + tx, 0, tz); APPG.add(tw);
        var tank = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 1.5, 16), St.mat('wood', 1, 1, { tint: '#8a4a2a' })); tank.position.y = 3.2; tank.castShadow = true; tw.add(tank);
        var roof = new T.Mesh(new T.ConeGeometry(1.15, 0.7, 16), St.mat('slate', 1, 1, { tint: '#4a3a30' })); roof.position.y = 4.3; tw.add(roof);
        [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].forEach(function (l) { var leg = new T.Mesh(new T.CylinderGeometry(0.08, 0.1, 2.5, 6), St.mat('wood', 1, 1, { tint: '#5e3e22' })); leg.position.set(l[0], 1.25, l[1]); tw.add(leg); });
        APP.tower = tank; }
    }
    function dealApproach(gold, ground) {   /* the next car's line: the express once full steam is reached, else the bag, never the same twice in a row */
      var k = 'straight';
      if (!still() && !gold && ground !== 'down') {
        if (APP.due) { k = 'express'; APP.due = false; }
        else { if (!appBag.length) appBag = shuffle(['hill', 'bend', 'straight', 'hill', 'bend']); k = appBag.shift(); if (k === appLast && appBag.length) { appBag.push(k); k = appBag.shift(); } }
      }
      var due = APP.due; appLast = k; setApproach(k); APP.due = due;
      if (k === 'express') setTimeout(function () { if (!D) return; quip(yona, pick(['Full steam! The express bridge is open!', 'The high bridge, just for you!', 'Express line! Hold on to your hat!']), 2000); if (FX) FX.sparks(new T.Vector3(0, 2.6, RZ1), 18, 0xffd24a); }, 250);
      else if (k === 'hill') setTimeout(function () { if (D) quip(yona, pick(['Up the bridge! She slows on the climb!', 'A bridge! Keep her moving!', 'Over the stream we go!']), 1600); }, 900);
      else if (k === 'bend') setTimeout(function () { if (D) quip(yona, pick(['Round the water tower!', 'Lean into the bend!', 'Mind the water tower!']), 1500); }, 900);
    }
    var appP = { x: 0, y: 0 }, appQ = { x: 0, y: 0 };
    function placeIn(car, z) { appAt(z, appP); appAt(z - 0.35, appQ); car.position.set(appP.x, appP.y, z);
      var dx = appQ.x - appP.x, dy = appQ.y - appP.y; car.rotation.set(Math.atan2(dy, 0.35), Math.atan2(dx, -0.35), 0); }
    function makeCar(word, gold) {
      var g = new T.Group();
      var body = new T.Mesh(new T.BoxGeometry(1.35, 1.1, 2.0), carBodyMat); body.position.y = 1.05; body.castShadow = true; body.receiveShadow = true; g.add(body);
      var rf = new T.Mesh(new T.BoxGeometry(1.55, 0.16, 2.2), gold ? goldRoofMat : carRoofMat); rf.position.y = 1.68; rf.castShadow = true; g.add(rf);
      [-0.66, 0.66].forEach(function (z) { [-0.58, 0.58].forEach(function (x) { var w = new T.Mesh(wheelGeo, wheelMat); w.scale.set(0.75, 1, 0.75); w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); g.add(w); }); });
      var holder = new T.Group(); holder.position.y = 1.78; g.add(holder);
      g.userData.holder = holder; g.userData.car = true; if (word) label(g, word);
      scene.add(g); return g;
    }
    /* the word plate on a car's roof; on a miss of a gap line the '?' becomes the right word (SW-8 review, RULES 15: the world shows it) */
    function label(g, word) { var holder = g.userData.holder, old = g.userData.plate;
      if (old) { holder.remove(old); old.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); }
      var pw = Math.min(word.length > 14 ? 6.4 : 4.2, Math.max(tall ? 2.6 : 3.0, word.length * 0.3)), ph = tall ? 1.15 : 1.3;
      var pl = St.plate(word, { w: pw, h: ph, tex: 'plaster', glow: 0.8, font: FONT }); pl.position.y = ph / 2 + 0.05; holder.add(pl); g.userData.plate = pl; }
    function placeOn(car, curve, u) { u = Math.max(0, Math.min(1, u)); var p = curve.getPointAt(u), tg = curve.getTangentAt(Math.min(0.999, u)); car.position.set(p.x, 0, p.z); car.rotation.y = Math.atan2(tg.x, tg.z); }

    /* the camera: behind the lever frame, looking down the yard to the station and the city */
    var look = new T.Vector3(), camBase = new T.Vector3();
    function fit() {
      var a = innerWidth / innerHeight, wide = LINE.length > 2; tall = a < 1; cam.fov = baseFov = a < 1 ? (wide ? 66 : 62) : 46; cam.aspect = a; cam.updateProjectionMatrix();
      if (a < 1) { camBase.set(0, 7.6, wide ? 17 : 15.5); look.set(0, 0.4, -7); } else { camBase.set(0, 6.8, 14.5); look.set(0, 0.8, -9); }
      cam.position.copy(camBase); cam.lookAt(look);
    }
    addEventListener('resize', fit);
    St.follow(new T.Vector3(0, 0, -4));

    var cur = null;
    function throwSwitch(k, slow) {
      var target = LINE.length ? -Math.atan2(LINE[k], 6) * 0.9 : 0;
      if (!slow && !reduce) camKick = Math.max(camKick, 0.12);   /* GDIR change 7: the switch throws with a small camera kick */
      tween(slow ? 0.35 : 0.08, function (t) { blade.rotation.y += (target - blade.rotation.y) * ease(t); });
      var L = LEVER[k]; if (L) tween(0.12, function (t) { L.arm.rotation.x = 0.45 - 0.9 * ease(t); }, function () { tween(0.6, function (t) { L.arm.rotation.x = -0.45 + 0.9 * ease(t); }); });
      lampMat.color.set(COLS[k]); lampMat.emissive.set(COLS[k]); sfx('game-sfx-lever', 0.5);
    }
    function toot(f) { if (S.mute) return; try { var ac = S.ac || (S.ac = new (window.AudioContext || window.webkitAudioContext)()), t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.07, t + 0.06); g.gain.setValueAtTime(0.07, t + 0.55); g.gain.linearRampToValueAtTime(0, t + 0.75);
      [f, f * 1.26, f * 1.5].forEach(function (fq) { var o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = fq; o.connect(g); o.start(t); o.stop(t + 0.8); }); } catch (e) {} }

    /* ===== GAME LOOP FIRST (Meir 2026-12-22 11:58 ET: "a real normal racing game, not a quiz with effects"; seat G-SWITCH, session_01Cri5bQyQXqs97xLT4JScGx).
       HE DRIVES THE YARD ENGINE. Hold Go (Up, W, Space or the Go pedal) to push the word car faster; Brake (Down, S or the Brake pedal) to slow it.
       He sets the points with a lever (tap it, 1-4, or Left/Right to move them one track): the track the points are set to when the car
       crosses them IS his answer, and he may change his mind until then. Never a timer on him: until the points are set (and the car has been
       read to him) the car always stops at the stop board and waits, with an emergency stop if he comes in too fast; with no pedal at all it
       creeps along, so a boy who only taps still plays. After the points he brings the car into its train himself: slow is a clean couple, too
       fast is a harmless bump (the train jolts, the crates hop, Reb Yona laughs). The ground changes car to car: a down grade (it runs away
       unless he brakes), wet rails in the rain (the brakes slip), a goat on the main line (stop for it). His first-try right answers build
       steam, and steam raises his top speed: knowing the grammar is the boost. Calm keeps the driving and drops the shake, goat and grades. ===== */
    var D = null, PED = { go: 0, br: 0 }, CRUISE = 5.6, ACC = 10, BRK = 16, STOPZ = WAIT.z + 0.15, START = 26, steamN = 0, chase = 0, chaseW = 0, camP = new T.Vector3(), camL = new T.Vector3();
    var goatImg = null; (function () { var i = new Image(); i.onload = function () { goatImg = i; }; i.src = '/pics/kabc-pic-goat.webp'; })();
    var gauge = document.getElementById('gauge');
    function top() { return (still() ? 10 : 12) + steamN * 2; }   /* 12, 14, 16, full steam 18 */
    function stopAt(d) { var z = (d.pts < 0 || !d.ready) ? STOPZ : -1e9; if (d.goat && !d.goat.off) z = Math.max(z, d.goat.z + 7); return z; }   /* he stops well back, so he sees the goat over his car */
    function screech(d) { if (d.scr) return; d.scr = true; S.tone([[1760, .28, .03, 'sawtooth'], [1480, .24, .03, 'sawtooth']]);
      if (FX) [-0.6, 0.6].forEach(function (x) { FX.sparks(v1.copy(d.car.position).add(new T.Vector3(x, 0.25, -0.7)), 6, 0xffa53a); });
      camKick = Math.max(camKick, still() ? 0 : 0.2); }
    function couple(d) {
      var tr = TRAIN[d.k], slot = d.slot, v = d.v, kind = v > 7.5 ? 'bump' : v <= 3.6 ? 'soft' : 'ok'; D = null; api.lastCouple = kind; api.couples[kind]++;
      sfx('game-sfx-couple', 0.6);
      if (FX) { var cp = new T.Vector3(LINE[d.k], 0.8, slot.z + 1.1); FX.sparks(cp, kind === 'bump' ? 22 : 10, 0xffe08a); FX.dust(cp.setY(0.3), kind === 'bump' ? 20 : 8, 0xd9c49a); }
      if (d.over) { scene.remove(d.car); } else { tr.g.attach(d.car); if (slot.wag) slot.wag.visible = false; slot.deck.visible = slot.band.visible = true; d.car.position.set(0, 0.55, slot.z); d.car.rotation.y = 0; d.car.scale.setScalar(0.92); d.car.userData.holder.visible = false;
        slot.band.material.color.set(COLS[d.k]); slot.band.material.emissive.set(COLS[d.k]); slot.band.material.emissiveIntensity = 0.4; }
      for (var i = 0; i < 7; i++) puff(new T.Vector3(LINE[d.k] + (Math.random() - 0.5) * 1.2, 1.0, slot.z + 1.1), '#ffe2a0', 0.3, 0.5, 1.0);
      if (kind === 'bump') {   /* too fast: the whole train jolts back, the crates hop, nobody is hurt */
        sfx('sfx-bump-2', 0.8); if (!still()) { camKick = Math.max(camKick, 0.4); blown = 1.2; var g0 = tr.g.position.z; tween(0.5, function (t) { tr.g.position.z = g0 - Math.sin(t * Math.PI) * 0.7; }); }
        quip(yona, pick(['Bump! The challah jumped!', 'Easy! That train felt it!', 'Whoa! Gently next time!', 'Boom! Brake a little sooner!']), 1900);
      } else if (kind === 'soft') { if (Math.random() < 0.45) quip(yona, pick(['Soft as a feather!', 'Smooth coupling!', 'Gently does it!', 'Like a pro!']), 1500); }
      if (streakN === 3 || streakN === 10) { puff(tr.stack.getWorldPosition(new T.Vector3()).setY(3.6), '#ffffff', 0.9, 1.8, 2.0); toot(392 + d.k * 51); }
      var dn = d.done; setTimeout(function () { if (dn) dn(kind); }, reduce ? 150 : 300);
    }
    function driveStep(dt) {
      var d = D; if (!d || d.ph === 'cross') return;
      var brk = PED.br ? BRK * (d.wet ? 0.5 : 1) : 0, v = d.v, rem;
      if (d.ph === 'in') rem = d.z - stopAt(d); else rem = d.L - d.s;
      if (PED.go && !PED.br) { v = Math.min(top(), v + ACC * dt); if (!d.drove) { d.drove = true; if (api.onDrove) api.onDrove(); } }
      else if (brk) v = Math.max(0, v - brk * dt);
      else if (d.down) v = Math.min(top() + 4, v + 2.6 * dt);   /* a down grade: it gathers speed unless he brakes */
      else { var want = d.ph === 'in' ? CRUISE : Math.max(2.6, Math.min(6, Math.sqrt(2 * 2.4 * Math.max(0, rem)) + 1)); v += (want - v) * Math.min(1, dt * (v > want ? (v > 6.2 ? 0.35 : 1.2) : 1.6)); }
      if (d.ph === 'in') {
        var sl0 = APP.kind === 'straight' ? 0 : appSlope(d.z); if (sl0 && !PED.br) v = Math.max(0, v - 7 * sl0 * dt);   /* CHANGING ROUTES: uphill he loses speed, downhill it runs (before the yard's own brake, so a stop still stops) */
        var lim = Math.sqrt(2 * BRK * 1.2 * Math.max(0, rem));   /* the stop board and the goat: the yard's own brake never lets him through */
        if (v > lim + 0.05) { if (v > 5.5 && rem < 6) { screech(d); if (d.goat && !d.goat.off) d.goat.hard = true; } v = lim; }
        if (rem < 0.03) v = 0;
        d.z = Math.max(d.z - v * dt, Math.min(d.z, stopAt(d))); d.v = v;
        placeIn(d.car, d.z);   /* the line he drives in on (straight, the bridge, the bend, the express viaduct), then the straight to the points */
        if (APP.water && !still() && FX && Math.random() < 0.06) FX.sparks(v1.set((Math.random() - 0.5) * 8, 0.12, (RZ0 + RZ1) / 2 + (Math.random() - 0.5) * 2), 1, 0x9fd4ff);
        if (v < 0.3) d.scr = false;
        if (d.goat && !d.goat.off) { var gd = d.z - d.goat.z;
          if (gd < 8.5 && v < 0.4) { d.goat.wait = (d.goat.wait || 0) + dt; if (d.goat.wait > 0.5) goatOff(d); } }
        if (d.birds && !d.birds.up && d.z - d.birds.z < (d.v > 7 ? 7 : 4.5)) birdsUp(d);
        if (d.z <= SW.z + 0.35 && d.pts >= 0 && d.ready) { d.ph = 'cross'; if (api.onCross) api.onCross(d.pts); }
      } else {
        if (rem < 9 && v > 7.5 && v * v / (2 * Math.max(0.3, rem)) > BRK * 0.6) d.hot = true; else if (v <= 7.5) d.hot = false;
        d.s = Math.min(d.L, d.s + v * dt); d.v = v; placeOn(d.car, d.R, d.s / d.L);
        if (!d.sparked && d.car.position.z < SW.z + 0.4) { d.sparked = true; if (FX) FX.sparks(v1.set(d.car.position.x, 0.3, d.car.position.z), 18, 0xffd66a); }
        if (streakN >= 5 && FX && v > 7 && Math.random() < 0.4) FX.sparks(v1.copy(d.car.position).add(new T.Vector3((Math.random() - 0.5) * 1.2, 0.25, 0.8)), 1, 0xffc85a);
        if (d.s >= d.L - 0.001) couple(d);
      }
    }
    function goatOn(d) {
      if (!goatImg || still()) return; var g = St.cutout(goatImg, 1.9); g.position.set(-5, 0, 8); scene.add(g); d.goat = { o: g, z: 8, off: false };
      sfx('sfx-animal-goats', 0.35); tween(0.9, function (t) { g.position.x = -5 + 5 * ease(t); g.position.y = Math.abs(Math.sin(t * Math.PI * 3)) * 0.25; });
      setTimeout(function () { if (D === d && d.goat && !d.goat.off) quip(yona, pick(['A goat on the line! Brake!', 'Stop! A goat!', 'Who let the goat out?']), 1800); }, 500);
    }
    /* CHANGING GROUND, MORE OF IT (G-SWITCH session_01TScHB4oWTqhW6LSLvPKLBL, 2026-12-23: "changing routes and obstacles ... suspense, humor"):
       crates of pickles slid off a wagon onto his line (stop for them like the goat; they slide off the rails, nothing breaks), and a flock
       of sparrows pecking on the rails that bursts up as he comes (no stop: slow is a gentle hop-off, fast is a flurry of feathers). The
       sparrows are Dot's Midbar Dash flock (art/pics/dash-birds-1.webp, its right half). None in Calm, none on a golden car. */
    var birdTex = null; new T.TextureLoader().load('/pics/dash-birds-1.webp', function (t) { t.colorSpace = T.SRGBColorSpace; t.repeat.set(0.5, 1); t.offset.set(0.5, 0); birdTex = t; });
    var crateMat = null;
    function cratesOn(d) {
      if (still()) return; crateMat = crateMat || new T.MeshStandardMaterial({ color: '#a8743f', roughness: 0.85 });
      var g = new T.Group(), band = new T.MeshStandardMaterial({ color: '#5b3a1e', roughness: 0.9 });
      [[-0.55, 0, 0, 0.2], [0.6, 0, 0.3, -0.25], [0.05, 0.95, 0.1, 0.5]].forEach(function (c) { var b = new T.Mesh(new T.BoxGeometry(0.95, 0.9, 0.95), crateMat);
        var e = new T.Mesh(new T.BoxGeometry(0.99, 0.14, 0.99), band); b.add(e); b.position.set(c[0], 0.45 + c[1], c[2]); b.rotation.y = c[3]; g.add(b); });
      g.position.set(0, 0, 9); scene.add(g); d.goat = { o: g, z: 9, off: false, kind: 'crates' }; sfx('sfx-bump-1', 0.4);
      setTimeout(function () { if (D === d && d.goat && !d.goat.off) quip(yona, pick(['Crates on the line! Brake!', 'Who dropped the pickles?', 'Cargo on the rails! Stop!']), 1800); }, 400);
    }
    function birdsOn(d) {
      if (still() || !birdTex) return; var sp = new T.Sprite(new T.SpriteMaterial({ map: birdTex, transparent: true, depthWrite: false }));
      sp.scale.set(4.2, 4.2, 1); sp.position.set(0, 1.3, 11); scene.add(sp); d.birds = { o: sp, z: 11, up: false };
      setTimeout(function () { if (D === d && d.birds && !d.birds.up) quip(yona, pick(['Sparrows on the rails!', 'The sparrows found crumbs!', 'A sparrow picnic!']), 1600); }, 500);
    }
    function birdsUp(d) { var b = d.birds; if (!b || b.up) return; b.up = true; var fast = d.v > 7, sp = b.o, x0 = sp.position.x;
      sfx('sfx-whoosh', 0.35); if (FX && fast) FX.dust(v1.set(0, 0.8, b.z), 18, 0xf2eee6);
      quip(yona, fast ? pick(['Whoosh! Feathers everywhere!', 'Sorry, sparrows!', 'They will tell their friends!']) : pick(['Gently! Off they hop.', 'Nice and easy. The sparrows thank you.']), 1500);
      tween(fast ? 0.9 : 1.6, function (t) { sp.position.set(x0 - (fast ? 6 : 4) * ease(t), 1.3 + (fast ? 3.5 : 3) * easeOut(t), b.z - 3 * t); sp.scale.setScalar(4.2 + t * (fast ? 3 : 1.5)); sp.material.opacity = 1 - Math.max(0, t - 0.7) / 0.3; },
        function () { scene.remove(sp); sp.material.dispose(); }); }
    function goatOff(d) { var gt = d.goat; if (!gt || gt.off) return; gt.off = true; var g = gt.o;
      if (gt.kind === 'crates') {   /* the crates slide off the rails one by one, tumbling; nothing breaks */
        sfx('sfx-bump-1', 0.45); quip(yona, d.scr || gt.hard ? pick(['Whoa! The yard brake saved the pickles!', 'Close one! The yard brake helped.']) : pick(['Good stop! Not one jar broke.', 'Nice brakes! The pickles are safe.']), 1700);
        g.children.forEach(function (b, i) { var x0 = b.position.x, y0 = b.position.y, r0 = b.rotation.z, side = i % 2 ? -1 : 1;
          setTimeout(function () { tween(0.6, function (t) { b.position.x = x0 + side * 3.2 * ease(t); b.position.y = Math.max(0.45, y0 + Math.sin(t * Math.PI) * 0.6 - t * (y0 - 0.45)); b.rotation.z = r0 - side * t * 1.6; }); }, i * 160); });
        if (FX) FX.dust(v1.set(0, 0.3, gt.z), 12, 0xd9c49a);
        setTimeout(function () { scene.remove(g); }, 1400); return; }
      sfx('sfx-animal-goats', 0.3);
      quip(yona, d.scr || gt.hard ? pick(['Whoa! The yard brake saved that goat!', 'Close one! Brake sooner for goats.']) : pick(['Good stop! Off you go, goat.', 'Nice brakes, signalman!']), 1700);
      tween(0.8, function (t) { g.position.x = 5.5 * ease(t); g.position.y = Math.abs(Math.sin(t * Math.PI * 3)) * 0.3; }, function () { scene.remove(g); }); }
    function gaugeTick() {
      var on = !!(D && D.ph !== 'cross'); document.body.classList.toggle('sw-idle', !on); if (!gauge) return; gauge.classList.toggle('on', on); if (!on) return;
      var f = Math.min(1, D.v / 18), hot = !!(D.hot || (D.ph === 'in' && D.scr));
      gauge.style.setProperty('--v', f.toFixed(3)); gauge.classList.toggle('hot', hot);
      var lb = gauge.querySelector('b'), tx = D.goat && !D.goat.off ? (D.goat.kind === 'crates' ? 'Crates! Stop!' : 'Goat on the line!') : hot ? 'Brake!' : D.ph === 'in' && D.pts < 0 && D.ready && D.v < 0.2 ? 'Set the points' : D.down ? 'Down grade' : D.wet ? 'Wet rails' : steamN >= 3 ? 'Full steam' : !PED.go && !PED.br && D.ph === 'in' && D.v < 6 ? 'Hold Go' : 'Speed';
      if (lb.textContent !== tx) lb.textContent = tx;
    }
    function setSteam(n) { var up = n > steamN; steamN = Math.max(0, Math.min(3, n)); if (gauge) gauge.querySelector('.sw-steam').setAttribute('data-n', steamN);
      if (up && steamN === 3 && !still()) { APP.due = true; TRAIN.forEach(function (tr) { puff(tr.stack.getWorldPosition(new T.Vector3()).setY(3.6), '#ffffff', 0.9, 1.4, 2.2); }); quip(boy || yona, 'Full steam!', 1300); } }
    function setPoints(k) {
      if (!D || D.ph !== 'in' || k < 0 || k >= LINE.length) return false;
      if (D.pts !== k) throwSwitch(k); D.pts = k; return true;
    }
    var api = {
      flat: false, setTracks: setTracks, toot: toot, paused: false,
      say: function (t, ms) { quip(yona, t, ms || 1600); },   /* the shifts' short lines, over Reb Yona */
      /* SW-4 review: the Night Express runs at night: dark sky with stars, moonlight, the fog of the evening; other platforms by day */
      /* the story (GDIR 1): the opening flies from the station down to the lever frame while Reb Yona speaks; tap to skip */
      opening: function (done) {
        var from = new T.Vector3(0, 24, -52), to = camBase.clone(), lf = new T.Vector3(0, 4, -60), lt = look.clone(), fin = false, lk = new T.Vector3();
        function end() { if (fin) return; fin = true; removeEventListener('pointerdown', end); fit(); if (done) done(); }
        if (reduce) return end();
        addEventListener('pointerdown', end);
        tween(5.2, function (t) { if (fin) return; var e = ease(t); cam.position.lerpVectors(from, to, e); cam.lookAt(lk.lerpVectors(lf, lt, e)); }, end);
      },
      /* something new (GDIR 8): weather on some lines: morning fog over the far yard, or a rain shower (the words stay on the card and the near cars) */
      setWeather: function (w) {
        if (scene.fog) { scene.fog.near = w === 'fog' ? 16 : 90; scene.fog.far = w === 'fog' ? 50 : 420; }   /* SW-GDIR-4 note 3: the fog comes over the trains (the far platforms go grey), the cars at the switch stay sharp */
        if (w === 'rain' && !rain) { var n = 1800, pos = new Float32Array(n * 6); for (var i = 0; i < n; i++) { var x = (Math.random() - 0.5) * 60, y = Math.random() * 20, z = -45 + Math.random() * 45;
            pos.set([x, y, z, x + 0.06, y + 0.7, z], i * 6); }
          var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
          rain = new T.LineSegments(g, new T.LineBasicMaterial({ color: '#e4eef8', transparent: true, opacity: 0.55 })); scene.add(rain); }
        if (rain) rain.visible = w === 'rain'; document.body.classList.toggle('sw-rain', w === 'rain');
      },
      /* the finale of a chapter: the late Friday light turns gold as the last trains leave */
      setDusk: function (on) {
        api.setNight(false); document.body.classList.toggle('sw-dusk', !!on); if (!on) return; var d = api._day;
        d.lights.forEach(function (x) { x[0].color.copy(new T.Color(x[0].isDirectionalLight ? '#ffc078' : '#ffd8a8')); });
        if (scene.fog && d.fog) scene.fog.color.copy(new T.Color('#f2b06a'));
        if (St.skyDome) St.skyDome.material.color.set('#ffc98a');
      },
      setNight: function (on) {
        document.body.classList.remove('sw-dusk'); api._night = !!on; if (FX) FX.night = !!on;
        if (!api._day) { var lights = []; scene.traverse(function (o) { if (o.isLight) lights.push(o); });
          api._day = { lights: lights.map(function (o) { return [o, o.intensity, o.color.clone()]; }), fog: scene.fog && scene.fog.color.clone(), exp: St.renderer.toneMappingExposure }; }
        var d = api._day;
        d.lights.forEach(function (x) { x[0].intensity = on ? x[1] * (x[0].isDirectionalLight ? 0.45 : 0.6) : x[1]; x[0].color.copy(on ? new T.Color(x[0].isDirectionalLight ? '#b8c8ff' : '#7f90c8') : x[2]); });
        if (scene.fog && d.fog) scene.fog.color.copy(on ? new T.Color('#16224a') : d.fog);
        if (St.skyDome) St.skyDome.material.color.set(on ? '#1b2650' : '#ffffff');
        St.renderer.toneMappingExposure = on ? 0.9 : d.exp;
        if (on && !api._stars) { var n = 500, pos = new Float32Array(n * 3); for (var i = 0; i < n; i++) { var th = Math.random() * Math.PI * 2, ph = Math.acos(0.2 + Math.random() * 0.8), rr = 700;
            pos[i * 3] = rr * Math.sin(ph) * Math.cos(th); pos[i * 3 + 1] = rr * Math.cos(ph); pos[i * 3 + 2] = rr * Math.sin(ph) * Math.sin(th); }
          var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
          api._stars = new T.Points(g, new T.PointsMaterial({ color: '#fff6d8', size: 2.5, sizeAttenuation: false, fog: false, depthWrite: false })); scene.add(api._stars); }
        if (api._stars) api._stars.visible = !!on;
      },
      /* a car rolls in to wait before the switch; done() when it stands there (the levers wake then) */
      arrive: function (word, secs, done, gold, ground) {
        var car = makeCar(word, gold), r0 = routeTo(0, -10), uw = uOf(r0, WAIT); cur = { car: car, r0: r0 };
        if (!api.legacy) {   /* GAME LOOP FIRST: the car is his to drive from here; the levers wake when it has been read (secs), wherever it is */
          var d = D = { car: car, r0: r0, uw: uw, z: START, v: gold && !still() ? 13 : CRUISE + 1, ph: 'in', pts: -1, ready: false, read: 0, secs: secs, wake: done,
            down: ground === 'down' && !still(), wet: ground === 'wet' || document.body.classList.contains('sw-rain'), gold: !!gold };
          blade.rotation.y = 0; lampMat.color.set('#e03a2f'); lampMat.emissive.set('#e03a2f');
          dealApproach(gold, ground); placeIn(car, START); sfx('game-sfx-rails', 0.35);
          if (ground === 'goat') goatOn(d); else if (ground === 'crates') cratesOn(d); else if (ground === 'birds') birdsOn(d);
          if (d.down && !still()) setTimeout(function () { if (D === d) quip(yona, pick(['Down grade! Hold the brake!', 'It is rolling away! Brake!', 'Downhill! Easy on the speed!']), 1800); }, 300);
          if (gold && !still()) setTimeout(function () { if (D === d) quip(yona, pick(['Golden car! It is coming in fast!', 'Here comes a golden one!']), 1600); }, 200);
          return; }
        placeOn(car, r0, 0); sfx('game-sfx-rails', 0.35);
        if (gold && !still()) {   /* suspense, never a timer: a golden car comes in too fast, the brakes scream and hold right at the switch; it stands still before he reads it */
          var braked = false;
          tween(Math.max(0.5, secs), function (t) { var u = t < 0.72 ? 0.9 * t / 0.72 : 0.9 + 0.1 * easeOut((t - 0.72) / 0.28); placeOn(car, r0, uw * u);
            if (t >= 0.72) { if (!braked) { braked = true; S.tone([[1760, .3, .035, 'sawtooth'], [1480, .25, .03, 'sawtooth']]); } if (FX) [-0.6, 0.6].forEach(function (x) { FX.sparks(v1.copy(car.position).add(new T.Vector3(x, 0.25, 0.7)), 2, 0xffa53a); }); } },
            function () { camKick = Math.max(camKick, 0.22); if (FX) FX.dust(car.position.clone().setY(0.2), 14, 0xc8a070); quip(yona, pick(['Whoa! Good brakes!', 'That one was in a hurry!', 'Golden car! Easy now...']), 3200); if (done) done(); });
          return; }
        var hot = streakN >= 5 && !still();   /* a streak: the cars come in hot, sparks off the wheels */
        tween(Math.max(0.5, secs), function (t) { placeOn(car, r0, uw * easeOut(t)); if (hot && FX && t < 0.8 && Math.random() < 0.5) FX.sparks(v1.copy(car.position).add(new T.Vector3((Math.random() - 0.5) * 1.2, 0.25, 0.8)), 1, 0xffc85a); }, done);
      },
      right: function (k, done) {
        var c = cur; cur = null; if (!c) { if (done) done(); return; }
        if (D && D.car === c.car) {   /* he brings it in: the car keeps his speed down the track he chose, and he brakes it into the train */
          var dr = D, trD = TRAIN[k], slD = trD.slots[Math.min(trD.next, SLOTS - 1)], ovD = trD.next >= SLOTS; trD.next++;
          if (dr.pts !== k) throwSwitch(k);
          var RD = routeTo(k, slD.z + (ovD ? 1.4 : 0)), u0D = uOf(RD, c.car.position), LD = RD.getLength();
          dr.ph = 'br'; dr.R = RD; dr.L = LD; dr.s = u0D * LD; dr.k = k; dr.slot = slD; dr.over = ovD; dr.done = done; dr.sparked = false; dr.hot = false;
          if (steamN && !still()) { dr.v = Math.min(top() + 2, dr.v + 1.5 + steamN * 1.5); puff(TRAIN[k].stack.getWorldPosition(new T.Vector3()).setY(3.6), '#ffffff', 0.7, 1.0, 2.0);   /* the right track gives a steam surge (more steam, more surge): his grammar is the speed, his brake is the landing */
            if (FX) FX.sparks(v1.copy(c.car.position).add(new T.Vector3(0, 0.3, 0.9)), 6 + steamN * 4, 0xffc85a); }
          return; }
        throwSwitch(k);
        var tr = TRAIN[k], slot = tr.slots[Math.min(tr.next, SLOTS - 1)], over = tr.next >= SLOTS; tr.next++;
        var R = routeTo(k, slot.z + (over ? 1.4 : 0)), u0 = uOf(R, c.car.position), sparked = false;
        if (!still()) ride = { t: 0, d: tall ? 0.9 : 1.1, car: c.car };   /* the camera rides with the car through the points, then swings back before the next car stops */
        tween(0.85, function (t) { placeOn(c.car, R, u0 + (1 - u0) * easeOut(t));
          if (!sparked && c.car.position.z < SW.z + 0.4) { sparked = true; if (FX) FX.sparks(v1.set(c.car.position.x, 0.3, c.car.position.z), 18, 0xffd66a); } }, function () {
          sfx('game-sfx-couple', 0.6);
          if (FX) { var cp = new T.Vector3(LINE[k], 0.8, slot.z + 1.1); FX.sparks(cp, 10, 0xffe08a); FX.dust(cp.setY(0.3), 8, 0xd9c49a); }
          if (over) { scene.remove(c.car); } else { tr.g.attach(c.car); if (slot.wag) slot.wag.visible = false; slot.deck.visible = slot.band.visible = true; c.car.position.set(0, 0.55, slot.z); c.car.rotation.y = 0; c.car.scale.setScalar(0.92); c.car.userData.holder.visible = false;
            slot.band.material.color.set(COLS[k]); slot.band.material.emissive.set(COLS[k]); slot.band.material.emissiveIntensity = 0.4; }
          for (var i = 0; i < 7; i++) puff(new T.Vector3(LINE[k] + (Math.random() - 0.5) * 1.2, 1.0, slot.z + 1.1), '#ffe2a0', 0.3, 0.5, 1.0);
          if (streakN === 3 || streakN === 10) { puff(tr.stack.getWorldPosition(new T.Vector3()).setY(3.6), '#ffffff', 0.9, 1.8, 2.0); toot(392 + k * 51); }
        });
        setTimeout(function () { if (done) done(); }, reduce ? 200 : 450);   /* the next car may start rolling in while this one couples */
      },
      /* a wrong lever: the car runs toward the wrong train, bumps to a stop, comes back, and the switch is thrown the right way */
      wrong: function (k, right, done, word) {
        var c = cur; cur = null; if (!c) { if (done) done(); return; } if (D && D.car === c.car) D = null; throwSwitch(k);
        if (tall) follow = c.car;   /* SW-GDIR-1 review change 1: on a phone the camera follows the wrong car, so he sees it and its words */
        var Rw = routeTo(k, Z0 + 1.2), uw = uOf(Rw, c.car.position);
        tween(0.5, function (t) { placeOn(c.car, Rw, uw + (1 - uw) * easeIn(t)); }, function () {
          camKick = 0.3; sfx('sfx-bump-1', 0.9); S.tone([[110, .16, .25, 'square'], [70, .2, .2, 'square']]);   /* GDIR change 2: it hits the buffer, tips and spills its load */
          var bp = c.car.position.clone(), sd = LINE[k] >= 0 ? -1 : 1;
          for (var i = 0; i < 10; i++) puff(new T.Vector3(bp.x + (Math.random() - 0.5) * 1.4, 0.5 + Math.random() * 0.6, bp.z - 1.0), '#b07a44', 0.45, 0.9, 0.6);
          if (FX) { FX.dust(bp.clone().setY(0.3).add(new T.Vector3(0, 0, -1)), 14, 0xb07a44); FX.sparks(bp.clone().setY(0.6).add(new T.Vector3(0, 0, -1.1)), 6, 0xffb347); }
          tween(0.35, function (t) { c.car.rotation.z = sd * 0.55 * easeOut(t); }, function () { setTimeout(function () {
          tween(0.35, function (t) { c.car.rotation.z = sd * 0.55 * (1 - ease(t)); }, function () {
          tween(0.7, function (t) { placeOn(c.car, Rw, 1 - (1 - uw) * easeOut(t)); }, function () {
            throwSwitch(right, true); if (word) label(c.car, word); var Rok = routeTo(right, Z0 + 1.2);
            tween(1.0, function (t) { placeOn(c.car, Rok, uw + (1 - uw) * ease(t)); }, function () {
              for (var g = 0; g < 8; g++) puff(c.car.position.clone().setY(1.2 + Math.random()), '#6fe39a', 0.6, 0.9, 0.8);   /* glowing on the track it belongs on */
              setTimeout(function () { tween(0.5, function (t) { c.car.position.y = -1.6 * easeIn(t); }, function () { scene.remove(c.car); }); }, 700);
              follow = null; panTo = 0; if (done) done();
            });
          });
          }); }, reduce ? 100 : 450); });
        });
      },
      leave: function (done) {
        wave = 4; api.express(); toot(392); setTimeout(function () { toot(494); }, 500);
        if (FX) { FX.fireworks(new T.Vector3(0, 1, -40), 4); setTimeout(function () { if (FX) FX.fireworks(new T.Vector3(0, 1, -40), 3); }, 1100); }
        setTimeout(function () {
          tween(reduce ? 1.2 : 4.6, function (t) { TRAIN.forEach(function (tr) { tr.g.position.z = -70 * easeIn(t); if (Math.random() < 0.3) puff(tr.stack.getWorldPosition(new T.Vector3()).setY(3.5), '#f4f1ea', 0.8, 2.0, 2.4); }); }, function () { setTimeout(done, reduce ? 0 : 500); });   /* SW-GDIR-1 review change 2: out of sight, then the card */
        }, 700);
      },
      /* the express (GAME-E3-2: game-e3-engine, a side view) thunders across the far end of the yard, in front of the station:
         when he reaches the express streak, and as the trains pull out at the end of a run */
      express: function () {
        if (!engImg) return; var e = St.cutout(engImg, 8.5), w = 8.5 * engImg.width / engImg.height, x0 = -70, x1 = 70; e.position.set(x0, 0, -43); scene.add(e);
        e.traverse(function (o) { if (o.material) { o.material.fog = false; o.material.needsUpdate = true; } });   /* the express cuts through the morning fog and the night: he always sees his reward go by */
        toot(330); setTimeout(function () { toot(392); }, 400);
        var gust = false; setTimeout(function () { quip(yona, pick(['Hold on to your hat!', 'That express never stops for tea!', 'Whoosh! Right on time!'])); }, reduce ? 0 : 900);
        tween(reduce ? 0.5 : 4.5, function (t) { e.position.x = x0 + (x1 - x0) * t; e.position.y = Math.abs(Math.sin(t * 90)) * 0.05;
          if (Math.random() < 0.5) puff(new T.Vector3(e.position.x + w * 0.22, 6.6, -43.3), '#f4f1ea', 1.6, 2.2, 2.6);
          if (FX && Math.random() < 0.6) FX.sparks(v1.set(e.position.x - w * 0.3 + Math.random() * w * 0.6, 0.3, -42.6), 2, 0xffc04a);
          if (!gust && Math.abs(e.position.x) < 14 && !still()) { gust = true; camKick = Math.max(camKick, 0.35); blown = 1.4; } }, function () { scene.remove(e); });
      },
      streak: function (n) { var up = n > streakN; streakN = n; if (!up) return;
        if (n === 3 || n === 6 || n === 10 || (n > 10 && n % 5 === 0)) { if (FX) FX.fireworks(new T.Vector3(0, 1, -36), n >= 10 ? 4 : n >= 6 ? 3 : 2); toot(n >= 10 ? 523 : 440); }
        if ((n === 6 || n === 12) && !still()) setTimeout(function () {   /* the funny moment: a full engine sneezes steam all over the platform */
          var tr = TRAIN[Math.floor(Math.random() * TRAIN.length)]; if (!tr) return; var at = tr.stack.getWorldPosition(new T.Vector3());
          for (var i = 0; i < 14; i++) puff(at.clone().add(new T.Vector3((Math.random() - 0.5) * 2, 0.2 + Math.random(), 1 + Math.random() * 2)), '#ffffff', 0.9, 1.2, 0.6);
          S.tone([[620, .06, .05, 'square'], [300, .18, .06, 'square']]); if (!still()) blown = 1.0; quip(tr.eng, 'Ah... CHOO!', 1300);
          setTimeout(function () { quip(yona, pick(['Gesundheit, engine!', 'Bless you! Now back to work.', 'Too much steam! You are fast!'])); }, 900); }, 700);
      },
      signal: function (c) { lampMat.color.set(c); lampMat.emissive.set(c); },
      cheer: function () { hop = 1; },
      talk: function (secs) { talking = Math.max(talking, secs || 2); },
      record: function () { if (FX) setTimeout(function () { if (FX) FX.fireworks(new T.Vector3(0, 1, -38), 5, [0xffc21a, 0xffffff, 0x34c759, 0x2f8fff]); }, 2200); },
      lastCar: function () { if (still()) return; setTimeout(function () { quip(yona, pick(['Last car! The Shabbos train is waiting!', 'One more car, then home for Shabbos!', 'Last one! Bring it home!']), 2200); toot(392); setTimeout(function () { toot(523); }, 260); }, 350); },
      setPoints: setPoints, steam: setSteam, couples: { soft: 0, ok: 0, bump: 0 }, lastCouple: '',
      pedal: function (w, on) { PED[w] = on ? 1 : 0; },
      drive: function () { return D ? { ph: D.ph, v: +D.v.toFixed(2), z: +D.z.toFixed(2), pts: D.pts, ready: D.ready, down: !!D.down, wet: !!D.wet, goat: !!(D.goat && !D.goat.off), top: top() } : null; },
      fxOn: function () { return !!FX; }, quips: function () { return document.querySelectorAll('.sw-quip').length; }   /* for the test */
    };
    St.onFrame(function (dt, time) {
      if (api.paused) return;   /* Pause: the car, the clock hands and the steam all wait */
      if (D && !D.ready) { D.read += dt; if (D.read >= D.secs) { D.ready = true; var wk = D.wake; D.wake = null; if (wk) wk(); } }
      for (var dl = Math.min(dt, 0.25); dl > 1e-4; dl -= 0.04) driveStep(Math.min(dl, 0.04));   /* true speed on a slow machine too: small steps, never slow motion */
      gaugeTick();
      for (var i = anim.length - 1; i >= 0; i--) { var a = anim[i]; a.t += dt; var k = Math.min(1, a.t / a.d); a.fn(k); if (k >= 1) { anim.splice(i, 1); if (a.then) a.then(); } }
      for (var j = steam.length - 1; j >= 0; j--) { var p = steam[j]; p.t += dt; var f = p.t / p.life; p.s.position.y += p.up * dt; p.s.scale.setScalar(p.grow * (0.4 + f)); p.s.material.opacity = 0.9 * (1 - f); if (f >= 1) { scene.remove(p.s); p.s.material.dispose(); steam.splice(j, 1); } }
      TRAIN.forEach(function (tr) { if (Math.random() < dt * (0.5 + streakN * 0.3)) puff(tr.stack.getWorldPosition(v1).setY(3.5), '#f4f1ea', 0.5, 1.8, 1.4); });   /* a streak puffs more steam */
      /* GDIR change 4: the station clock moves only as he fills the trains: 7 o'clock at the start, 8 o'clock (the trains leave) when they are full; never a timer on him */
      var fill = S.slots ? Math.min(1, (S.filled || 0) / S.slots) : 0, tm = -Math.PI * 2 * fill, th = -Math.PI * 2 * (7 + fill) / 12;
      hM.rotation.z += (tm - hM.rotation.z) * Math.min(1, dt * 3); hH.rotation.z += (th - hH.rotation.z) * Math.min(1, dt * 3);
      scene.children.forEach(function (o) { if (o.userData && o.userData.car) o.userData.holder.rotation.y = -o.rotation.y; });   /* the word always faces the boy */
      talking = Math.max(0, talking - dt); if (yona) yona.position.y = yBase + (talking > 0 ? Math.abs(Math.sin(time * 6)) * 0.05 : 0);
      if (trav) { wave = Math.max(0, wave - dt); trav.position.y = 0.92 + (wave > 0 ? Math.abs(Math.sin(time * 7)) * 0.12 : 0); }
      if (boy) { hop = Math.max(0, hop - dt * 2.5); boy.position.y = Math.sin(hop * Math.PI) * 0.35; }
      if (follow) panTo = follow.position.x * 0.85;
      if (!ride && chaseW <= 0.002 && (camKick > 0 || Math.abs(panTo - pan) > 0.001)) { camKick = Math.max(0, camKick - dt); pan += (panTo - pan) * Math.min(1, dt * 6);
        cam.position.set(camBase.x + pan + Math.sin(time * 60) * camKick * 0.12, camBase.y, camBase.z); cam.lookAt(v1.set(look.x + pan, look.y, look.z)); }
      if (rain && rain.visible && !reduce) { var rp = rain.geometry.attributes.position; for (var ri = 0; ri < rp.count; ri += 2) { var ry = rp.getY(ri) - dt * 24; if (ry < 0) ry += 20; rp.setY(ri, ry); rp.setY(ri + 1, ry + 0.7); } rp.needsUpdate = true; }
      lampMat.emissiveIntensity = 0.9 + (Math.sin(time * 2.4) * 0.5 + 0.5) * 0.6;
      if (FX) { FX.viewHeight(St.canvas.clientHeight || innerHeight); FX.tick(dt); }
      if (blown > 0) { blown = Math.max(0, blown - dt); var wob = Math.sin(time * 18) * 0.12 * blown; if (yona) yona.rotation.z = wob; if (trav) trav.rotation.z = -wob; }
      var chT = D && D.ph !== 'cross' && !still() ? 1 : 0; chaseW += (chT - chaseW) * Math.min(1, dt * (chT ? 2.5 : 1.8));
      if (chaseW > 0.002 && D && D.car) { var cpD = D.car.getWorldPosition(new T.Vector3()), spd = D.v || 0;
        camP.set(cpD.x * 0.7, (tall ? 9.0 : 7.6) + spd * 0.05, cpD.z + (tall ? 12.5 : 10.5) + spd * 0.12); camL.set(cpD.x * 0.9, 0.4, cpD.z - (tall ? 10 : 12)); }   /* high enough to see over the word plate down the line */
      if (chaseW > 0.002 && !ride) { cam.position.set(camBase.x + pan, camBase.y, camBase.z).lerp(camP, chaseW * 0.85); cam.position.x += Math.sin(time * 60) * camKick * 0.12; camKick = Math.max(0, camKick - dt);
        cam.lookAt(v1.set(look.x + pan, look.y, look.z).lerp(camL, chaseW * 0.85)); var fv = baseFov + (D ? Math.min(8, (D.v || 0) * 0.45) : 0) * chaseW; if (Math.abs(cam.fov - fv) > 0.05) { cam.fov = fv; cam.updateProjectionMatrix(); } }
      else if (chaseW <= 0.002 && Math.abs(cam.fov - baseFov) > 0.05 && !ride) { cam.fov = baseFov; cam.updateProjectionMatrix(); cam.position.set(camBase.x + pan, camBase.y, camBase.z); cam.lookAt(v1.set(look.x + pan, look.y, look.z)); }
      if (ride) { ride.t += dt; var rk = ride.t / ride.d;
        if (rk >= 1 || still()) { ride = null; cam.fov = baseFov; cam.updateProjectionMatrix(); cam.position.set(camBase.x + pan, camBase.y, camBase.z); cam.lookAt(v1.set(look.x + pan, look.y, look.z)); }
        else { var wgt = rk < 0.3 ? ease(rk / 0.3) : rk < 0.55 ? 1 : 1 - ease((rk - 0.55) / 0.45), cp = ride.car.getWorldPosition(new T.Vector3());
          var to = new T.Vector3(cp.x * 0.8, 3.4, cp.z + (tall ? 9.5 : 7.5)), lk2 = new T.Vector3(cp.x, 0.9, cp.z - 5);
          cam.position.set(camBase.x + pan, camBase.y, camBase.z).lerp(to, wgt * 0.7); cam.lookAt(v1.set(look.x + pan, look.y, look.z).lerp(lk2, wgt * 0.7));
          cam.fov = baseFov + 5 * wgt; cam.updateProjectionMatrix(); } }
      if (QL) QL.update();
    });
    setTracks(['#2f6fd0', '#e0662f']);
    St.start();
    return api;
  }

  /* ======================= THE GAME ======================= */
  var ui = $('#ui'), R = null, armed = false, seq = 0, FROM = false, cpNow = null, cpPick = null;
  function go(label, id) { return '<button class="st-go" id="' + (id || 'go') + '">' + esc(label) + '</button>'; }
  /* TEACH, PRACTICE, DEEPEN (HoS 2026-12-20; GREAT-GAMES 11): the same mistake twice in a run brings the teaching back: the line's
     steps and its example open on the card, and from a lesson a plain button goes back to it. Same mistake = the same wrong track for
     the same right one (a two-word line: the other word again). */
  function twice(it, pick, right) { R.mist = R.mist || {}; var key = it.lv + ':' + (it.pair ? pairKey(it) : pick + '>' + right);   /* a two-word line: the same rule (its why without this car's own words) is the same mistake */ R.mist[key] = (R.mist[key] || 0) + 1; return R.mist[key] === 2; }
  /* the rule of a car: its why line with this car's own words taken out ("Two things: faster." and "Two things: higher." are one rule) */
  function ruleOf(lv, i) { var it = B.item(lv, i), own = {}, j = B.judge(lv, i, '');
    (String(it.text) + ' ' + (it.levers || []).join(' ') + ' ' + j.right).toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).forEach(function (w) { if (w) own[w] = 1; });
    return String(B.reveal(lv, i).why || '').toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 1 && !own[w] && !SMALLW[w]; }).join(' '); }
  var SMALLW = { a: 1, an: 1, the: 1, of: 1, very: 1, use: 1, and: 1, to: 1, it: 1, is: 1, its: 1, then: 1, so: 1, add: 1, one: 1, word: 1 };   /* small words never make two rules */
  /* one rule per car (ingredient 11 d), first that fits: a right word the line uses 3 times or more (is, have, its); a why line two cars share
     once their own words are out; a word ending two cars share (-iest, -ly); else the right word itself. Lower case: If and if are one. */
  function endOf(w) { var m = /(iest|ier|est|er|ily|ly|ing|ied|ed|es|s)$/.exec(String(w).toLowerCase()); return m && !/\s/.test(w) ? m[1] : ''; }
  /* the spelling change between the right word and the wrong one: hottest/hotest is "double", happiest/happyest is "i>y" */
  function diffOf(lv, i) { var it = B.item(lv, i), r = String(B.judge(lv, i, '').right), o = (it.levers || []).filter(function (v) { return v !== r; })[0];
    if (!o || /\s/.test(r) || /\s/.test(o)) return ''; var a = r.toLowerCase(), b = String(o).toLowerCase(), p = 0, q = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p++; while (q < a.length - p && q < b.length - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
    var x = a.slice(p, a.length - q), y = b.slice(p, b.length - q); if (x.length > 2 || y.length > 2) return '';
    if (x.length === 1 && !y && a[p - 1] === x) return 'double'; if (y.length === 1 && !x && b[p - 1] === y) return 'not double'; return x + '>' + y; }
  function carKey(lv, i) { var l = B.level(lv), rt = function (x) { return String(B.judge(lv, x, '').right).toLowerCase(); }, r = rt(i), n = 0, x;
    for (x = 0; x < l.count; x++) if (rt(x) === r) n++; if (n >= 3) return 'w:' + r;
    var d = diffOf(lv, i); if (d) { n = 0; for (x = 0; x < l.count; x++) if (diffOf(lv, x) === d) n++; if (n >= 2) return 'd:' + d; }
    var ru = ruleOf(lv, i); n = 0; for (x = 0; x < l.count; x++) if (ruleOf(lv, x) === ru) n++; if (ru && n >= 2) return 'r:' + ru;
    var e = endOf(r); if (e) { n = 0; for (x = 0; x < l.count; x++) if (endOf(rt(x)) === e) n++; if (n >= 2) return 'e:' + e; }
    return 'w:' + r; }
  function pairKey(it) { return carKey(it.lv, it.i); }
  function missedEx(it) { var l = B.level(it.lv), r0 = B.judge(it.lv, it.i, '').right, c = [];
    for (var i = 0; i < l.count; i++) if (i !== it.i && B.judge(it.lv, i, '').right === r0) c.push(i);
    if (it.pair) { var k0 = carKey(it.lv, it.i); c = []; for (i = 0; i < l.count; i++) if (i !== it.i && carKey(it.lv, i) === k0) c.push(i); }
    if (!c.length && it.pair) { for (i = 0; i < l.count; i++) if (i !== it.i && B.judge(it.lv, i, '').right === r0) c.push(i);
      if (!c.length) for (i = 0; i < l.count; i++) if (i !== it.i) c.push(i); }
    if (!c.length) return null; var x = c[Math.floor(Math.random() * c.length)], rv = B.reveal(it.lv, x), r1 = B.judge(it.lv, x, '').right;
    var tx = rv.whole || B.plain(B.item(it.lv, x).text); return { text: tx, why: rv.why, right: it.pair ? (tx === r1 ? '' : r1) : B.label(r1) }; }
  /* the How step the missed car's why line shares the most words with (no tie): that step is shown in bold */
  function stepHit(it, steps) { var ws = function (t) { return String(t).toLowerCase().replace(/[^a-z' -]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 1 && !SMALLW[w]; }); },
      why = {}, best = -1, bn = 0, tie = false; ws(B.reveal(it.lv, it.i).why + ' ' + B.judge(it.lv, it.i, '').right).forEach(function (w) { why[w] = 1; });
    steps.forEach(function (s, k) { var seen = {}, n = 0; ws(s).forEach(function (w) { if (why[w] && !seen[w]) { seen[w] = 1; n++; } }); if (n > bn) { bn = n; best = k; tie = false; } else if (n && n === bn) tie = true; });
    return tie ? -1 : best; }
  function howHtml(it, t) { var h = B.howTo(it.lv), ex = t ? missedEx(it) : null;
    if (ex) return '<details class="sw-how" open><summary>Same mistake again. Here is how.</summary><ol>' + h.steps.map(function (s, k) { return '<li>' + (k === stepHit(it, h.steps) ? '<b>' + esc(s) + '</b>' : esc(s)) + '</li>'; }).join('') + '</ol>' +
      '<p class="sw-ex"><b>Another one:</b> ' + esc(ex.text) + ' ' + esc(ex.why) + (ex.right ? ' It goes to <b>' + esc(ex.right) + '</b>' + (/[.?!]$/.test(ex.right) ? '' : '.') : '') + '</p></details>';
    return '<details class="sw-how"' + (t ? ' open' : '') + '><summary>' + (t ? 'Same mistake again. Here is how.' : 'How to do it') + '</summary><ol>' + h.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      (t && h.exSent ? '<p class="sw-ex"><b>Example:</b> ' + esc(h.exSent) + ' ' + esc(h.exRest || '') + '</p>' : '') + '</details>'; }
  function goesTo(it, right, rk) { var w = it.pair ? right : B.label(right); if (it.pair && /[.?!]$/.test(w)) return '';   /* the whole sentence is already shown above */
    return '<p class="sw-right">It goes to <b style="color:' + colorsOf(it.lv)[rk] + '">' + esc(w) + '</b>.</p>'; }
  function backBtn(t) { if (!t || !FROM) return; var w = document.querySelector('.sw-nextwrap'); if (!w) return; w.insertAdjacentHTML('beforeend', plainBtn('Back to the lesson', 'backles')); $('#backles').onclick = backToLesson; }
  function plainBtn(label, id) { return '<button class="sw-plain" id="' + id + '">' + esc(label) + '</button>'; }
  function bubble(lines) { return '<div class="sw-bubble"><b class="sw-who">Reb Yona</b>' + lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>'; }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); } }
  function chName(id) { var c = B.chapters.filter(function (c) { return c.id === id; })[0]; return c ? c.name : ''; }
  function speak(t) { S.speak(t); if (W && W.talk) W.talk(Math.min(6, String(t).split(' ').length * 0.32)); }
  function colorsOf(lv) { var l = B.level(lv); return B.PAIR[l.op] ? B.pcol.slice() : B.tracks[l.op].map(function (t) { return B.colors[t] || '#2f6fd0'; }); }
  function stars(id) { var n = (P.lv[id] || {}).stars || 0; return '<span class="sw-stars" aria-label="' + n + ' stars">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= n ? 'on' : '') + '">★</i>'; }).join('') + '</span>'; }

  /* ---------- 1. the opening: Reb Yona needs a signalman ---------- */
  var opened = false;
  function title() { music(false); driving(false);
    R = null; armed = false; $('#card').hidden = true; $('#levers').innerHTML = '';
    var first = !P.seen, lines = first ? ['Good morning! I am Reb Yona, the stationmaster.', 'It is Friday. Families must get home before Shabbos.', 'A train leaves when it is full. Read each word car and send it to the right train!']
      : ['Welcome back, signalman!', 'More families need to get home before Shabbos.'];
    function panel() { if (R) return; ui.innerHTML = '<div class="sw-panel sw-title"><h1>The Switch Yard</h1><p class="sw-sub">Read the car. Pull the lever. Drive it in!</p>' + bubble(lines) + go(first ? 'Start' : 'To the station') + '</div>';
      $('#go').onclick = function () { P.seen = true; save(); if (first) story(function () { intro(nextLevel().id); }); else map(); }; }
    speak(lines.join(' '));
    if (W && W.opening && !opened) { opened = true; ui.innerHTML = '<div class="sw-skip">Tap to skip</div>'; W.opening(panel); return; }
    panel();
  }

  /* THE STORY, SHOWN (order GAME-E3-5, Dot's three paintings, in art/ since 2026-12-20; placed 2026-12-23 by G-SWITCH): on his first Start
     the shared kit plays the three scenes with one voice line each and a Skip; the station keeps "Watch the story". Without the kit: straight on. */
  function story(done) {
    if (!window.GKIT || !GKIT.opening) return done(); music(false); ui.innerHTML = ''; S.speak('');
    GKIT.opening({ title: 'The Switch Yard', scenes: [
      { bg: '/pics/game-e3-open-1.webp', alt: 'Friday afternoon at the golden station: families with suitcases hurry to the trains', line: 'It is Friday. Families must get home before Shabbos.', who: [] },
      { bg: '/pics/game-e3-open-2.webp', alt: 'The yard beside the station: brass levers, red wagons and tracks that split', line: 'Each word car must go to the right train.',
        who: [{ pic: '/pics/game-e3-signalman.webp', alt: 'A boy pulls a brass lever', side: 'left', h: 46 }], phone: 45 },
      { bg: '/pics/game-e3-open-3.webp', alt: 'A full train pulls away; a father and his sons wave from the last wagon', line: 'You drive the cars in. Full trains go home!', who: [], phone: 70 }],
      onDone: function () { done(); } });
  }

  /* ---------- 2. the station: every line, by platform ---------- */
  function map() { music(false); driving(false);
    R = null; armed = false; $('#card').hidden = true; $('#levers').innerHTML = ''; speak('');
    var nx = nextLevel();
    var lastSh = '';
    var html = B.chapters.map(function (c) {
      var ls = B.levels.filter(function (l) { return l.ch === c.id; }), sh = window.SWSHIFT ? SWSHIFT.of(c.id) : null, shh = '';
      if (sh && sh.id !== lastSh) { lastSh = sh.id; shh = '<h2 class="sw-shifth">' + esc(sh.name) + ' <small>' + esc(sh.move) + '</small></h2>'; }
      return shh + '<section class="sw-ch"><h2>' + esc(c.name) + '</h2><div class="sw-lines">' + ls.map(function (l) {
        return '<button class="sw-line' + (l.id === nx.id ? ' next' : '') + (passed(l.id) ? ' done' : '') + '" data-lv="' + l.id + '"><b>' + esc(l.name) + '</b>' + stars(l.id) + '</button>'; }).join('') + '</div></section>';
    }).join('');
    ui.innerHTML = '<div class="sw-panel sw-map"><h1>The Station</h1>' + go('Play: ' + nx.name) + '<div class="sw-chs">' + html + '</div>' + (window.GKIT && GKIT.opening ? plainBtn('Watch the story', 'story') : '') + '</div>';
    $('#go').onclick = function () { intro(nx.id); };
    if ($('#story')) $('#story').onclick = function () { story(map); };
    [].forEach.call(document.querySelectorAll('.sw-line'), function (b) { b.onclick = function () { intro(b.getAttribute('data-lv')); }; });
  }

  /* the platforms' goals (1.0's PLAT): every line fills its trains; some platforms add a goal of their own */
  var GOAL = { p2: { text: 'Green signal: 5 right in a row.', streak: 5, done: 'Green signal!' }, p3: { text: 'Heavy freight: 8 right in a row.', streak: 8, done: 'Heavy freight on time!' },
    p4: { text: 'Twin cars: the same word can come back with a new job.' }, p5: { text: 'Empty siding: win back every car you missed.' },
    /* the Level 2 lines (review SW-1-FIX): each chapter has its own twist too */
    q1: { text: 'Golden cars: get them right the first time. The express comes at 6 in a row.', streak: 6, done: 'The express is through!', gold: true },
    q2: { text: 'Golden cars: get them right the first time. Missed cars wait on the siding: win them back.', gold: true, siding: true },
    /* the Level 4 lines (seat 3G, 2026-12-16): golden cars, the siding, and the night express at 8 in a row */
    q4: { text: 'Night run: golden cars, the siding, and the night express at 8 in a row.', streak: 8, done: 'The night express is through!', gold: true, siding: true },
    q3a: { text: 'Golden cars: get them right the first time. The express comes at 6 in a row.', streak: 6, done: 'The express is through!', gold: true },
    q3b: { text: 'The new bridge: 7 right in a row turns the signal green. Missed cars wait on the siding.', streak: 7, done: 'Green signal! The bridge is open!', siding: true },
    q4b: { text: 'Morning run: golden cars, the siding, and the express at 7 in a row.', streak: 7, done: 'The Morning Express is through!', gold: true, siding: true },
    q5a: { text: 'Golden cars: get them right the first time. The harbor express comes at 8 in a row.', streak: 8, done: 'The harbor express is through!', gold: true },
    q5b: { text: 'The lake run: 8 right in a row turns the signal green. Missed cars wait on the siding.', streak: 8, done: 'Green signal at the lake!', siding: true },
    q6a: { text: 'Golden cars: right the first time. Express at 8 in a row.', streak: 8, done: 'The mountain express is over the top!', gold: true },
    q6b: { text: '8 in a row turns the signal green. Missed cars wait on the siding.', streak: 8, done: 'Green signal in the valley!', siding: true },
    q6c: { text: 'Golden cars: right the first time. Express at 8 in a row.', streak: 8, done: 'The star express is home!', gold: true } };
  /* the story of each chapter (GDIR 1): who is waiting for these trains; Reb Yona says it before every line */
  var STORY = { p1: 'These families packed their Shabbos food. Fill their trains!', p2: 'The market is closing. The shoppers need to get home.',
    p3: 'Crates of fresh challah must get to town before Shabbos.', p4: 'The Levi family changes trains here. Read each car with care!',
    p5: 'The clock is moving. These are the last trains of the day.', q1: 'Boys from the yeshiva are going home for Shabbos.',
    q2: 'A family is moving to a new home. Their things must get there before Shabbos.', q4: 'Shabbos is over. The Night Express takes the families back home.', q6c: "It is a long winter night. The night express must bring everyone home before morning.", q6b: "The valley towns are deep in snow. Bring them coats, cocoa and the newsletter.", q6a: "Snow is on the mountain. The winter newsletter must get to every town.", q5b: "The boys are going to camp at the lake. Get them there on time.", q5a: "The ships are in the harbor. Their crews must get home before Shabbos.", q4b: "It is Sunday morning. The Morning Express takes the boys to day camp.", q3b: "The new bridge is open. Get everyone across before Shabbos.", q3a: "The new shul is up the hill. Families are going there for Shabbos." };
  function goal() { return R ? GOAL[B.level(R.lv).ch] || {} : {}; }
  function sidingOn() { return R && (B.level(R.lv).ch === 'p5' || !!goal().siding); }
  /* ---------- THE YEAR (shifts.js; Meir 2026-12-23 6:40 PM ET): three shifts, each adds ONE real move that uses the skill ---------- */
  function shiftOf(lv) { var l = B.level(lv); return window.SWSHIFT && l ? SWSHIFT.of(l.ch) : { id: 'first', name: '', learn: [], n: 0 }; }
  function shift() { return R ? shiftOf(R.lv).id : ''; }
  function markLit(h) { return h.replace(/\*([^*]+)\*/, '<mark>$1</mark>'); }
  function litWord(t, w) { var re = new RegExp('\\b' + String(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b'); return re.test(t) ? t.replace(re, '*' + w + '*') : t; }
  /* JUNCTION SHIFT, the coupling check: two loose wagons, one may join. A fresh car of the same line (never the car he just sent):
     a sort line asks for the wagon of the same track (same rule, new sentence); a word line for the sentence written right; a find line
     for the wagon that lights the right word. Both wagons come from the line's own cars, so no wagon is ever a made-up rule. */
  function wagons(it) {
    var l = B.level(it.lv), right = B.judge(it.lv, it.i, '').right, pool = [], i, any = function (a) { return a[Math.floor(Math.random() * a.length)]; },
      fresh = function (a) { var f = a.filter(function (x) { return !R.used[it.lv + '#' + x]; }); return f.length ? f : a; };
    if (!it.pair) {
      var same = [], other = [];
      for (i = 0; i < l.count; i++) if (i !== it.i && B.plain(B.item(it.lv, i).text) !== B.plain(it.text)) (B.judge(it.lv, i, '').right === right ? same : other).push(i);
      if (!same.length || !other.length) return null;
      var a = any(fresh(same)), b = any(fresh(other)); R.used[it.lv + '#' + a] = 1; R.used[it.lv + '#' + b] = 1;
      return { ask: 'Which wagon goes on the ' + B.label(right) + ' track too?', head: 'Your car <q>' + markLit(esc(it.text)) + '</q> went to <b>' + esc(B.label(right)) + '</b>.',
        w: [{ t: B.item(it.lv, a).text, ok: true, why: B.reveal(it.lv, a).why }, { t: B.item(it.lv, b).text, ok: false, why: B.reveal(it.lv, b).why, to: B.label(B.judge(it.lv, b, '').right) }] };
    }
    for (i = 0; i < l.count; i++) if (i !== it.i) pool.push(i);
    if (!pool.length) return null;
    var x = any(fresh(pool)), o = B.item(it.lv, x), r = String(B.judge(it.lv, x, '').right), w = (o.levers || []).filter(function (v) { return v !== r; })[0], why = B.reveal(it.lv, x).why;
    if (w == null) return null; R.used[it.lv + '#' + x] = 1;
    if (it.op === 'find') { var tr = litWord(B.plain(o.text), r), tw = litWord(B.plain(o.text), w); if (tr === tw || tr.indexOf('*') < 0 || tw.indexOf('*') < 0) return null;
      return { ask: 'Which wagon lights the right word?', head: esc(o.ask), w: [{ t: tr, ok: true, why: why }, { t: tw, ok: false, why: why }] }; }
    if (o.text.split('_').length !== 2) return null;
    return { ask: 'Which wagon is written right?', head: 'Only a sentence written right may join the train.', w: [{ t: o.text.replace('_', '*' + r + '*'), ok: true, why: why }, { t: o.text.replace('_', '*' + w + '*'), ok: false, why: why }] };
  }
  function coupleDue(cutDone) { if (shift() !== 'junction' || !cur || cur.review || cur.again) return false; R.cpN = (R.cpN || 0) + 1; return cutDone ? true : R.cpN % 4 === 0; }
  function couple(it, done) {
    var C = wagons(it); if (!C) return done();
    if (Math.random() < 0.5) C.w.reverse();   /* the right wagon is left or right by chance */
    R.cp = R.cp || { n: 0, ok: 0 }; R.cp.n++; seq++; armed = false; cpNow = C; var mine = seq, rk = C.w[0].ok ? 0 : 1;
    var first = !(P.cpSeen); if (first) { P.cpSeen = 1; save(); }   /* the new move is taught where he first meets it */
    $('#card').innerHTML = '<div class="sw-tag sw-cptag">' + (first ? 'New! ' : '') + 'Coupling check</div>' + (first ? '<p class="sw-cpnew">Two loose wagons. Only one may join the train. Use the same rule on the new sentence.</p>' : '') + '<div class="sw-cphead">' + C.head + '</div><div class="sw-ask">' + esc(C.ask) + '</div>';
    $('#levers').innerHTML = C.w.map(function (w, k) { return '<button class="sw-lv sw-wagon" data-w="' + k + '" aria-keyshortcuts="' + (k + 1) + '"><span>' + markLit(esc(w.t)) + '</span></button>'; }).join('');
    $('#levers').className = 'sw-levers n2 sw-cp'; document.documentElement.style.setProperty('--lvh', ($('#levers').offsetHeight || 80) + 'px');
    speak((first ? 'Two loose wagons. Only one may join the train. ' : '') + C.ask); if (W && W.say) W.say(R.cp.n === 1 ? 'Two loose wagons! Only one may couple.' : 'Which wagon couples?');
    function pickWagon(k) { if (mine !== seq || cpNow !== C) return; cpNow = null; var w = C.w[k];
      [].forEach.call(document.querySelectorAll('.sw-wagon'), function (b, j) { b.disabled = true; b.classList.add(j === rk ? 'right' : j === k ? 'off' : 'dim'); });
      if (w.ok) { R.cp.ok++; S.tone([[660, .06], [880, .08], [1175, .16]]); if (W && W.cheer) W.cheer(); if (W && W.say) W.say('Coupled!', 1200);
        $('#card').insertAdjacentHTML('beforeend', '<div class="sw-why ok"><b>Coupled!</b> ' + esc(C.w[rk].why) + '</div>');
        setTimeout(function () { if (mine === seq) done(); }, reduce ? 900 : 1700);
      } else { S.tone([[330, .14]]);
        $('#card').insertAdjacentHTML('beforeend', '<div class="sw-why no"><p><b>That wagon stays.</b> The right one: ' + markLit(esc(C.w[rk].t)) + '</p><p>' + esc(C.w[rk].why) + '</p>' + (w.to ? '<p>Your wagon goes to <b>' + esc(w.to) + '</b>.</p>' : '') + '</div>');
        speak(C.w[rk].why);
        setTimeout(function () { if (mine !== seq) return; $('#levers').innerHTML = '<div class="sw-nextwrap">' + go('Next car', 'nextcar') + '</div>'; $('#levers').className = 'sw-levers';
          R.pz = Date.now(); $('#nextcar').onclick = function () { unpause(); done(); }; }, 700); }
    }
    cpPick = pickWagon;
    [].forEach.call(document.querySelectorAll('.sw-wagon'), function (b) { b.onclick = function () { pickWagon(Number(b.getAttribute('data-w'))); }; });
  }
  /* EXPRESS SHIFT, the dispatcher's board: the next car shows while this one rolls in. A car he has read on the board comes in at once,
     and he may set its points before it reaches them (an early tap waits on the lever). No clock: the stop board still waits. */
  function aheadOf() { if (shift() !== 'express' || !R) return null; var G = R.cut; if (G) return G.cars[G.k + 1] || null; return R.queue[0] || null; }
  function aheadHtml() { var c = aheadOf(); if (!c) { R.ahead = null; return ''; } R.ahead = { key: c.lv + '#' + c.i, t: Date.now() };
    return '<div class="sw-ahead"><b>Next on the board:</b> <span>' + markLit(esc(B.item(c.lv, c.i).text)).replace('_', '___') + '</span></div>'; }
  function early(c) { var a = R && R.ahead; R.pre = null; return !!(a && a.key === c.lv + '#' + c.i && Date.now() - a.t > 1200); }
  function markSet(k) { [].forEach.call(document.querySelectorAll('.sw-lv[data-k]'), function (b) { var on = Number(b.getAttribute('data-k')) === k; b.classList.toggle('set', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
  function wake() { armed = true; levers(true); if (cur && cur.early && R && R.pre != null) { var p = R.pre; R.pre = null; R.ahd = (R.ahd || 0) + 1; setPts(p); } }
  /* ---------- 3. before a line: How to do it (the lesson's steps and one worked car) ---------- */
  function intro(lv) {
    var l = B.level(lv), h = B.howTo(lv); R = null; armed = false; $('#card').hidden = true; driving(false);
    if (W && W.setTracks) W.setTracks(colorsOf(lv));
    if (W && W.setNight) W.setNight(l.ch === 'q4');
    if (W && W.setWeather) W.setWeather(twist(lv));
    S.slots = runOf(lv); S.filled = 0; hud();   /* SW-GDIR-4 note 5: the bar shows this line's count (15 on a cut line) from the intro on */
    var levs = B.PAIR[l.op] ? '' : '<div class="sw-tracks">' + B.tracks[l.op].map(function (t) { return '<span style="--c:' + (B.colors[t] || '#2f6fd0') + '">' + esc(B.label(t)) + '</span>'; }).join('') + '</div>';
    var sh = shiftOf(lv), seen = (P.sh || {})[sh.id], shx = !sh.name || seen || sh.id === 'first' ? '' : '<div class="sw-shift new">' + esc(sh.move) + '</div>';   /* a new shift says its new move once; the shift's name rides on the chapter line */
    ui.innerHTML = '<div class="sw-panel sw-intro"><small>' + esc(chName(l.ch)) + (sh.name ? ' · ' + esc(sh.name) : '') + '</small><h1>' + esc(l.name) + '</h1>' + shx + (STORY[l.ch] ? bubble([STORY[l.ch]]) : '') + levs +
      '<ol class="sw-steps">' + h.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<p class="sw-ex"><b>Example:</b> <q class="sw-exs">' + esc(h.exSent) + (/^(ask|cmd|kind4|ceq)$/.test(l.op) ? '<span class="sw-endbox" aria-label="end mark missing"></span>' : '') + '</q> ' + esc(h.exRest) + '</p>' + (function () { var g = [boss(lv) ? 'Chapter finale: more cars!' : '', twist(lv) ? TWIST[twist(lv)] : '', GOAL[l.ch] ? GOAL[l.ch].text : ''].filter(Boolean).join(' '); return g ? '<p class="sw-goal">' + esc(g) + '</p>' : ''; })()   /* one goal line (SW-GDIR-3) */ + go('Start the line') + '</div>';
    speak((STORY[l.ch] ? STORY[l.ch] + ' ' : '') + l.name + '. ' + h.steps.join(' '));
    $('#go').onclick = function () { if (sh.name) { P.sh = P.sh || {}; P.sh[sh.id] = 1; save(); } start(lv); };
  }

  /* the chapter finale (GDIR 2, the "boss"): the last line of every chapter has more cars, and the Express comes for its trains */
  function twist(lv) {   /* GDIR 8: in a chapter, the 2nd line of every 4 has fog and the 4th rain (never on a finale line) */
    var l = B.level(lv), ls = B.levels.filter(function (o) { return o.ch === l.ch; }), i = ls.map(function (o) { return o.id; }).indexOf(lv);
    if (boss(lv) || i < 0) return ''; return i % 4 === 1 ? 'fog' : i % 4 === 3 ? 'rain' : ''; }
  var TWIST = { fog: 'Twist: morning fog!', rain: 'Twist: a rain shower!' };
  function boss(lv) { var l = B.level(lv), ls = B.levels.filter(function (o) { return o.ch === l.ch; }); return ls.length > 1 && ls[ls.length - 1].id === lv; }
  function runOf(lv) { var l = B.level(lv), cut = !!B.PAIR[l.op] || B.tracks[l.op].length === 2; return cut ? (boss(lv) ? 20 : 15) : (boss(lv) ? 15 : RUN); }
  /* ---------- 4. a line: RUN cars, a little review from lines he passed, a miss comes back ---------- */
  /* the run climbs (GREAT-GAMES 11e): the cars go short to long, in three groups shuffled inside, so the longer sentences come later */
  function climb(lv, a) { var len = function (i) { return String(B.item(lv, i).text).length + 1.5 * String(B.reveal(lv, i).why || '').length; }   /* harder cars need a longer why: the run climbs from plain cars to the twists */, b = a.slice().sort(function (x, y) { return len(x) - len(y); }), n = Math.ceil(b.length / 3), o = [];
    for (var g = 0; g < b.length; g += n) o = o.concat(shuffle(b.slice(g, g + n))); return o; }
  function deal(lv) {
    var l = B.level(lv), idx = [], i;
    for (i = 0; i < l.count; i++) idx.push(i);
    var pick = null;
    for (var tries = 0; tries < 200; tries++) {   /* shuffled, never three of one track in a row (1.0 review 1: a pattern lets him win without reading) */
      var a = climb(lv, shuffle(idx.slice()).slice(0, Math.min(runOf(lv), l.count))), ok = true;   /* a cut line: 3 cuts of 5 */
      if (!B.PAIR[l.op]) for (var k = 2; k < a.length; k++) { var r0 = B.judge(lv, a[k], '').right; if (r0 === B.judge(lv, a[k - 1], '').right && r0 === B.judge(lv, a[k - 2], '').right) { ok = false; break; } }
      pick = a; if (ok) break;
    }
    var q = pick.map(function (i) { return { lv: lv, i: i }; });
    /* REVIEW: up to two cars from lines he passed with the same levers (the levers never change in a line) */
    var rev = B.levels.filter(function (o) { return o.id !== lv && (o.op === l.op || (l.op === 'pick' && o.op === 'pick')) && passed(o.id); });
    for (var r = 0; r < REVIEW && rev.length; r++) { var o = rev[Math.floor(Math.random() * rev.length)]; q.splice(Math.min(q.length, 4 + r * 4), 0, { lv: o.id, i: Math.floor(Math.random() * o.count), review: true }); }
    return q;
  }
  function start(lv) {
    var l = B.level(lv); if (!l) return map(); try { if (MUS.a) MUS.a.playbackRate = 1; } catch (e) {}
    if (W && W.setTracks) W.setTracks(colorsOf(lv));
    if (W && W.setNight) W.setNight(l.ch === 'q4');
    if (W && W.setWeather) W.setWeather(twist(lv));
    S.slots = runOf(lv);   /* a cut line fills 15 cars, 5 at a time; a chapter finale has more */
    if (boss(lv)) setTimeout(function () { if (!R || R.lv !== lv) return; if (W && W.express) W.express(); S.banner('<b>Chapter finale!</b> The Express is coming.'); }, 1500);
    S.filled = 0; S.fresh = false;   /* a new line: the cars on the trains start again (the money and the best streak go on) */
    R = { lv: lv, queue: deal(lv), shown: 0, first: 0, fresh: 0, best: 0, streak: 0, seen: {}, used: {}, golds: 0, gold: 0, t0: Date.now(), steam: 0, cars: 0, gcyc: groundCycle(),
      c0: W && W.couples ? { soft: W.couples.soft, ok: W.couples.ok, bump: W.couples.bump } : null };
    if (W && W.steam) W.steam(0); driving(true);
    if (drivable() && !P.drove) setTimeout(function () { if (R && R.lv === lv) S.banner('<b>You drive!</b> Hold Go to push. Brake before your train.'); }, 600);
    R.queue.forEach(function (c) { R.used[c.lv + '#' + c.i] = 1; });
    ui.innerHTML = ''; $('#card').hidden = false; hud(); music(true); next();
  }
  var cur = null;
  function cardHtml(it, revealed) {
    var t = esc(it.text), mark = function (s) { return s.replace(/\*([^*]+)\*/, '<mark>$1</mark>'); };
    if (revealed) t = esc(revealed);
    else if (it.op === 'ask' || it.op === 'cmd' || it.op === 'kind4' || it.op === 'ceq') t = t + '<span class="sw-endbox" aria-label="end mark missing"></span>';
    else if (it.op !== 'find' && it.text.indexOf('_') >= 0) t = t.replace('_', '<span class="sw-gap" aria-label="gap"></span>');   /* a gap: two-word lines, and 3-lever lines that fill a gap (TH4) */
    return '<div class="sw-q' + (it.text.length > 34 ? ' long' : '') + '">' + mark(t) + '</div>';
  }
  /* suspense (GDIR 2): the last cars of every run build up (banner, faster music); in a line he has passed, the last cars race the
     express whistle (practice and review only, never on a line he is still learning; the whistle costs nothing, it only blows) */
  function stretch(last, secs) {
    if (!last || !R) return '';
    if (!R.tense) { R.tense = true; S.banner('<b>Last cars!</b> The trains are almost full.'); try { if (MUS.a) MUS.a.playbackRate = 1.12; } catch (e) {} }
    if (!(P.lv[R.lv] && P.lv[R.lv].pass) || drivable()) return '';   /* driving: no whistle bar (the car's own stop board and his run time replace it; review G-SWITCH-DRIVE should 2) */
    var mine = seq; cur.raceEnd = Date.now() + secs * 1000; R.races = (R.races || 0) + 1;
    setTimeout(function () { var b = document.querySelector('#card .sw-whistle'); if (b && mine === seq) b.classList.add('go'); }, 60);
    setTimeout(function () { if (mine !== seq || !cur || !cur.raceEnd) return; cur.raceEnd = 0; S.tone([[1175, .25, .2], [1568, .5, .2]]);
      var b = document.querySelector('#card .sw-whistle'); if (b) { b.classList.add('blew'); b.querySelector('b').textContent = 'The whistle blew. Keep going!'; } }, secs * 1000);
    return '<div class="sw-whistle" style="--t:' + secs + 's"><b>Beat the express whistle!</b><i></i></div>';
  }
  function beat() {   /* a right answer: did it beat the whistle? */
    if (!cur || !cur.raceEnd) return; var won = Date.now() < cur.raceEnd; cur.raceEnd = 0; if (!won) return;
    R.beat = (R.beat || 0) + 1; var b = document.querySelector('#card .sw-whistle'); if (b) { b.classList.add('won'); b.querySelector('b').textContent = 'You beat the whistle!'; }
    S.tone([[988, .08], [1319, .08], [1760, .22]]);
  }
  function next() {
    if (!R) return;
    if (!R.queue.length && !mixIn()) return finish();
    if (cutLine() && !R.mix) return nextCut();
    var c = R.queue.shift(), it = B.item(c.lv, c.i);
    if (R.mix) { var tk = colorsOf(c.lv).join(); if (R.trk !== tk) { R.trk = tk; if (W && W.setTracks) W.setTracks(colorsOf(c.lv)); } }
    cur = { lv: c.lv, i: c.i, it: it, again: !!c.again, review: !!c.review, twin: !!c.twin, missed: false, gold: !!goal().gold && !c.again && !c.twin && !c.review && R.fresh % 5 === 3 }; seq++; S.item(); if (cur.again) S.paid = true;
    R.shown++; if (!cur.again) R.fresh++;
    if (cur.gold) R.golds++;
    var tag = cur.gold ? 'Golden car: get it right the first time!' : cur.again ? 'This car is back' : cur.twin ? 'Twin car: the same word, a new sentence' : cur.review ? 'Review car: ' + B.level(c.lv).name : '';
    if (sidingOn() && R.siding) tag = (tag ? tag + ' · ' : '') + 'On the siding: ' + R.siding + (R.siding === 1 ? ' car' : ' cars') + ' to win back';
    cur.early = early(c);
    $('#card').innerHTML = (tag ? '<div class="sw-tag">' + esc(tag) + '</div>' : '') + cardHtml(it) + '<div class="sw-ask">' + esc(it.ask) + '</div>' + aheadHtml();
    var wh = stretch(R.queue.length <= 2 && !cur.again, 12); if (wh) $('#card').insertAdjacentHTML('beforeend', wh);
    levers(!!cur.early);
    speak(it.say + ' ' + it.ask);
    var secs = cur.early ? 0.9 : Math.min(3.2, 1.0 + it.say.split(' ').length * 0.18);   /* the car reaches the switch as the reading ends (1.0's B5: the levers wake no sooner); a car he read on the board comes at once */
    var mine = seq; W.arrive(it.plate || '', secs, function () { if (mine === seq && R) wake(); }, cur.gold, groundFor(cur.gold));
    if (!R.queue.length && !cur.again && R.fresh > 3 && W.lastCar) W.lastCar();   /* the run builds to its finish: the last car for the Shabbos train */
  }
  /* ---------- GAME LOOP FIRST: his hands on the engine (the world drives it; see makeWorld) ---------- */
  function drivable() { return !!(W && W.setPoints && !W.flat); }
  function driving(on) { document.body.classList.toggle('sw-driving', !!on && drivable()); if (!on && W && W.pedal) { W.pedal('go', 0); W.pedal('br', 0); } }
  function clock(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function groundCycle() {   /* every kind of ground in a run, shuffled, never the same twice in a row (G-SWITCH 2026-12-23) */
    for (var n = 0; n < 20; n++) { var c = shuffle(['down', 'goat', 'crates', 'birds', '', 'down', 'crates', 'birds', '']), ok = true;
      for (var i = 0; i < c.length; i++) if (c[i] && c[i] === c[(i + 1) % c.length]) ok = false;
      if (ok) return c; } return c; }
  function groundFor(gold) {   /* the ground changes car to car: plain for the first cars, then a down grade or a goat now and then (never on a golden car) */
    if (!R || !drivable()) return ''; R.cars++; if (gold || R.cars < 3 || (cur && cur.again)) return '';
    return R.gcyc[R.cars % R.gcyc.length]; }
  function unpause() { if (R && R.pz) { R.paused = (R.paused || 0) + Date.now() - R.pz; R.pz = 0; } }   /* the run clock never counts the time he reads why */
  function steamUp(right, miss) { if (!R) return; R.steam = miss ? 0 : right ? Math.min(3, R.steam + 1) : R.steam; if (W && W.steam) W.steam(R.steam); }
  function setPts(k) {   /* a lever sets the points; the car crossing them is the answer (flat yard: the lever is the answer, as before) */
    if (!armed && cur && R && cur.early) { R.pre = k; markSet(k); return; }   /* express: set ahead, it waits on the lever until the car is there */
    if (!armed || !cur || !R) return;
    if (!drivable() || !W.drive()) return choose(k);
    if (!W.setPoints(k)) return;
    markSet(k);
  }
  function levers(on, mark) {
    if (!cur) { $('#levers').innerHTML = ''; return; }
    var it = cur.it, cols = colorsOf(R && !R.mix ? R.lv : it.lv);
    $('#levers').innerHTML = it.levers.map(function (t, k) {
      var st = mark ? (mark.right === t ? ' right' : mark.picked === t ? ' off' : ' dim') : '';
      return '<button class="sw-lv' + st + '" data-k="' + k + '" style="--c:' + cols[k] + '" aria-keyshortcuts="' + (k + 1) + '"' + (on ? '' : ' disabled') + '>' + esc(it.pair ? t : B.label(t)) + '</button>';
    }).join('');
    $('#levers').className = 'sw-levers n' + it.levers.length;
    document.documentElement.style.setProperty('--lvh', ($('#levers').offsetHeight || 80) + 'px');   /* the pedals sit just above the levers on a phone */
  }
  function revealText(it, right) {
    if (it.op === 'ask') return it.text + (right === 'Question' ? '?' : '.');
    if (it.op === 'cmd') return it.text + (right === 'Exclamation' ? '!' : '.');
    if (it.op === 'kind4') return it.text + (right === 'Question' ? '?' : right === 'Exclamation' ? '!' : '.');
    if (it.op === 'cmps') return right === 'Compound sentence' ? it.text.replace(/ (and|but|or|so) /, ', $1 ') : it.text;   /* SW-4 review: the comma comes back on the answer */
    if (it.op === 'cap' && right === 'Proper noun') return it.text.replace(/\*([^*]+)\*/, function (m, w) { return '*' + w.charAt(0).toUpperCase() + w.slice(1) + '*'; });
    var rv = B.reveal(it.lv, it.i); return rv.whole || '';
  }
  /* ---------- NEVER BEND 12 (no guessing): a line with only 2 levers comes as a CUT of 4-5 cars ----------
     "Tap every car for <track>" (2 or 3 are right). The cut counts only when every car is right, so a guess almost never wins;
     then the cars roll through the switch to the trains he sent them to. Lines with 3 or 4 levers stay one car at a time. */
  function cutLine() { var l = B.level(R.lv); return !!B.PAIR[l.op] || B.tracks[l.op].length === 2; }
  function trackOf(c) { return B.judge(c.lv, c.i, '').right; }
  function chipText(it, word) {   /* a two-word car shows one of its words: in the gap, or lit in the sentence */
    if (it.op === 'find') { var re = new RegExp('(^|[^A-Za-z’\'])(' + word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![A-Za-z])'); return it.text.replace(re, '$1*$2*'); }
    return it.text.indexOf('_') >= 0 ? it.text.replace('_', '*' + word + '*') : it.text;
  }
  /* rule: a cut's ask is a plain sentence, never a track label pasted in (SW-5 review). [ask, the words to underline] */
  var YW = 'Tap every car where the yellow word ';
  var CUT_ASK = {
    'Sentence': ['Tap every whole sentence.', 'whole sentence'], 'Fragment': ['Tap every car that is not a whole sentence.', 'not a whole sentence'],
    'Statement': ['Tap every statement.', 'statement'], 'Question': ['Tap every question.', 'question'],
    'Command': ['Tap every command.', 'command'], 'Exclamation': ['Tap every exclamation.', 'exclamation'],
    'Naming part': ['Tap every naming part.', 'naming part'], 'Telling part': ['Tap every telling part.', 'telling part'],
    '-s': ['Tap every car where you add -s.', '-s'], '-es': ['Tap every car where you add -es.', '-es'],
    'Common noun': [YW + 'is a common noun.', 'common noun'], 'Proper noun': [YW + 'is a proper noun.', 'proper noun'],
    'Noun': [YW + 'is a noun.', 'noun'], 'Action word': [YW + 'is an action word.', 'action word'],
    'One': [YW + 'means one.', 'one'], 'Many': [YW + 'means many.', 'many'],
    'One thing': [YW + 'is one thing.', 'one thing'], 'Group': [YW + 'is a group.', 'group'],
    'What kind': [YW + 'tells what kind.', 'what kind'], 'How': [YW + 'tells how.', 'how'],
    'Right': [YW + 'is right.', 'right'], 'Mistake': [YW + 'is a mistake.', 'mistake'],
    'Thing': [YW + 'is a thing.', 'thing'], 'Idea': [YW + 'is an idea.', 'idea'],
    'Compound sentence': ['Tap every compound sentence.', 'compound sentence'], 'Not compound': ['Tap every sentence that is not compound.', 'not compound'],
    'Compound': ['Tap every compound sentence.', 'compound'], 'Complex': ['Tap every complex sentence.', 'complex'],
    'Linking verb': [YW + 'is a linking verb.', 'linking verb'], 'Helping verb': [YW + 'is a helping verb.', 'helping verb'],
    'Correct': ['Tap every sentence that is correct.', 'correct'], 'Run-on': ['Tap every run-on.', 'run-on']
  };
  function trackAsk(label) { return CUT_ASK[label] || ['Tap every car for ' + label + '.', label]; }
  function cutAsk(op, lv) {
    if (!B.PAIR[op]) return '';
    var a = B.item(lv, 0).ask || '', m = /^Which word (is|starts) (.*)\?$/.exec(a);
    return m ? 'Tap every car where the yellow word ' + m[1] + ' ' + m[2] + '.' : 'Tap every car where the word fits.';
  }
  function nextCut() {
    var l = B.level(R.lv), pair = !!B.PAIR[l.op], tr = pair ? null : B.tracks[l.op].slice(), want = Math.random() < 0.5 ? 2 : 3, size = innerWidth < 560 ? 4 : 5, take = [], target = '';
    if (pair) {
      take = R.queue.splice(0, Math.min(size, R.queue.length));
      if (take.length < 4) for (var f = 0; f < l.count && take.length < 4; f++) if (!R.used[R.lv + '#' + f]) { R.used[R.lv + '#' + f] = 1; take.push({ lv: R.lv, i: f }); }
      var inCut = function (f) { return take.some(function (c) { return c.lv === R.lv && c.i === f; }); };   /* a short line ran out of new cars: cars he already sorted ride again (4 at least, so it is never a guess) */
      for (var f2 = 0; f2 < l.count && take.length < 4; f2++) if (!inCut(f2)) take.push({ lv: R.lv, i: f2 });
      want = Math.min(want, take.length - 1);
      var yes = shuffle(take.map(function (c, k) { return k; })).slice(0, Math.max(1, want));
      take.forEach(function (c, k) { var it = B.item(c.lv, c.i), right = trackOf(c), other = it.levers.filter(function (v) { return v !== right; })[0]; c.truth = yes.indexOf(k) >= 0; c.word = c.truth ? right : other; });
    } else {
      target = tr[Math.floor(Math.random() * 2)];
      var need = function (t) { return t === target ? want : size - want; }, n = {}; n[tr[0]] = 0; n[tr[1]] = 0;
      for (var q = 0; q < R.queue.length && take.length < size; q++) { var c = R.queue[q], t = trackOf(c); if (n[t] < need(t)) { n[t]++; take.push(c); R.queue.splice(q, 1); q--; } }
      [tr[0], tr[1]].forEach(function (t) {   /* the queue ran short of a track: fresh cars of that track (or review cars of the same levers) */
        for (var f = 0; f < l.count && n[t] < need(t); f++) if (!R.used[R.lv + '#' + f] && trackOf({ lv: R.lv, i: f }) === t) { R.used[R.lv + '#' + f] = 1; n[t]++; take.push({ lv: R.lv, i: f }); }
      });
      [tr[0], tr[1]].forEach(function (t) {   /* still short (a short line): cars he already sorted ride again, so the cut is full (4 on a phone, 5 on a Chromebook) */
        for (var f = 0; f < l.count && n[t] < need(t); f++) if (trackOf({ lv: R.lv, i: f }) === t && !take.some(function (c) { return c.lv === R.lv && c.i === f; })) { n[t]++; take.push({ lv: R.lv, i: f }); }
      });
      if (!n[target]) target = tr[0] === target ? tr[1] : tr[0];
      take.forEach(function (c) { c.truth = trackOf(c) === target; });
    }
    if (!take.length) return finish();
    take = shuffle(take);
    var allAgain = take.every(function (c) { return c.again; }), fresh = take.filter(function (c) { return !c.again; }).length;
    R.cuts = (R.cuts || 0) + 1;
    cur = { cut: take.map(function (c) { return { lv: c.lv, i: c.i, it: B.item(c.lv, c.i), word: c.word || '', truth: !!c.truth, again: !!c.again, review: !!c.review, on: false }; }),
      target: target, lv: take[0].lv, i: take[0].i, it: B.item(take[0].lv, take[0].i), again: allAgain, missed: false,
      gold: !!goal().gold && !take.some(function (c) { return c.again; }) && R.cuts % 3 === 2 };
    seq++; S.item(); if (allAgain) S.paid = true;
    R.shown += take.length; R.fresh += fresh; if (cur.gold) R.golds++;
    var tag = cur.gold ? 'Golden cars: get every one right!' : take.some(function (c) { return c.again; }) ? 'A car is back' : take.some(function (c) { return c.review; }) ? 'With review cars' : '';
    if (sidingOn() && R.siding) tag = (tag ? tag + ' · ' : '') + 'On the siding: ' + R.siding + (R.siding === 1 ? ' car' : ' cars') + ' to win back';
    /* SW-GDIR-4 (GDIR 1, 6, 10): the cut plays on the track. The cars roll up one by one and he pulls a lever for each (as on the 3- and 4-track
       lines); a wrong car tips at once with one short line. NEVER BEND 12 still holds: the cut counts (and pays) only when every car is right
       the first time, so a coin-flip on each car almost never wins (MISTAKES 43). */
    R.cut = { cars: cur.cut, k: -1, ok: true, gold: cur.gold, target: target, tag: tag, last: R.queue.length === 0, allAgain: allAgain };
    cutCar();
  }
  function cutHead(G) {
    var n = G.cars.length;
    return (G.tag ? '<div class="sw-tag">' + esc(G.tag) + '</div>' : '') + '<div class="sw-cutn">Car ' + (G.k + 1) + ' of ' + n + '. Get all ' + n + ' right!</div>';
  }
  function cutCar() {
    var G = R && R.cut; if (!G) return next();
    G.k++;
    if (G.k >= G.cars.length) { R.cut = null; return next(); }
    var c = G.cars[G.k], it = c.it;
    cur = { lv: c.lv, i: c.i, it: it, again: c.again, review: c.review, missed: false, gold: G.gold, cut: G, early: early(c) }; seq++;
    $('#card').innerHTML = cutHead(G) + cardHtml(it) + '<div class="sw-ask">' + esc(it.ask) + '</div>' + aheadHtml();
    var wh = stretch(G.last && !c.again, 12); if (wh) $('#card').insertAdjacentHTML('beforeend', wh);
    levers(!!cur.early);
    speak((G.k ? '' : 'Get all ' + G.cars.length + ' cars right. ') + it.say + ' ' + it.ask);
    var secs = cur.early ? 0.9 : Math.min(3.2, 1.0 + it.say.split(' ').length * 0.18);
    var mine = seq; W.arrive(it.plate || '', secs, function () { if (mine === seq && R) wake(); }, G.gold, groundFor(G.gold));
  }
  function cutEnd(btn) {   /* the last car of a cut: pay once, only if every car was right the first time */
    var G = cur.cut, l = B.level(R.lv);
    if (!G.ok) return;
    S.right(btn); S.filled = Math.min(S.slots, S.filled + G.cars.length - 1);   /* S.right put one car on the train: the rest of the cut joins it */
    if (G.gold) { R.gold++; setTimeout(function () { S.banner('<b>Golden cars delivered!</b>'); S.tone([[880, .08], [1175, .08], [1568, .2]]); }, 500); }
    var w = document.querySelector('#card .sw-why.ok'); if (w) w.insertAdjacentHTML('beforeend', '<b class="sw-all"> All ' + G.cars.length + ' cars right!</b>');
  }
  function cutChoose(k) {
    var G = cur.cut, it = cur.it, pick = it.levers[k], j = B.judge(it.lv, it.i, pick), rv = B.reveal(it.lv, it.i), right = j.right, rk = it.levers.indexOf(right), last = G.k >= G.cars.length - 1;
    var btn = document.querySelector('.sw-lv[data-k="' + k + '"]');
    levers(false, { picked: pick, right: right });
    if (j.ok) {
      if (!cur.again) R.first++; else R.fix = (R.fix || 0) + 1; beat(); steamUp(!cur.again);
      R.streak++; R.best = Math.max(R.best, R.streak); W.streak(R.streak); W.cheer();
      var g = GOAL[B.level(R.lv).ch]; if (g && g.streak && R.streak === g.streak && !R.goal) { R.goal = true; W.signal('#2fbf4f'); if (W.express) W.express(); setTimeout(function () { S.banner('<b>' + esc(g.done) + '</b>'); S.tone([[784, .1], [988, .1], [1175, .25]]); }, 700); }
      if (cur.again && R.siding > 0) { R.siding--; if (!R.siding && sidingOn()) setTimeout(function () { S.banner('<b>Empty siding!</b> Every car is back.'); }, 700); }
      var rt = revealText(it, right);
      $('#card').innerHTML = cutHead(G) + cardHtml(it, rt || null) + '<div class="sw-why ok">' + esc(rv.why) + '</div>';
      if (last) cutEnd(btn);
      var cpl = last && G.ok && coupleDue(true);   /* junction shift: a coupling check after a whole cut */
      var mine = seq; W.right(k, function () { if (mine !== seq) return; setTimeout(function () { if (mine === seq) { if (cpl) couple(it, cutCar); else cutCar(); } }, drivable() ? (last ? 700 : 200) : reduce ? 300 : (last ? 1100 : 600)); });
      setTimeout(hud, 460);
    } else {
      G.ok = false; if (!cur.again) R.siding = (R.siding || 0) + 1;
      cur.missed = true; R.streak = 0; W.streak(0); W.signal('#e0662f'); steamUp(false, true);
      if (!G.wrong) { G.wrong = true; S.wrong(btn); }   /* one miss per cut on the stage: the cut is the question that counts */
      var t2 = twice(it, pick, right);
      $('#card').innerHTML = cutHead(G) + cardHtml(it) + '<div class="sw-why no"><p>' + esc(rv.why) + '</p>' + (rv.whole ? '<p class="sw-whole">' + esc(rv.whole) + '</p>' : '') +
        goesTo(it, right, rk) + '<p class="sw-back">This car comes back soon. Then you can get it right.</p>' +
        howHtml(it, t2) + '</div>';
      speak(rv.why);
      R.queue.splice(Math.min(2, R.queue.length), 0, { lv: it.lv, i: it.i, again: true });   /* it comes back in a later cut (no pay) */
      var l = B.level(it.lv), fresh = [];
      for (var i = 0; i < l.count; i++) if (!R.used[it.lv + '#' + i] && (B.PAIR[l.op] || B.judge(it.lv, i, '').right === right)) fresh.push(i);
      if (fresh.length && !cur.again) { var fi = fresh[Math.floor(Math.random() * fresh.length)]; R.used[it.lv + '#' + fi] = 1; R.queue.splice(Math.min(5, R.queue.length), 0, { lv: it.lv, i: fi }); }
      var mine2 = seq;
      W.wrong(k, rk, function () { if (mine2 !== seq) return;
        $('#levers').innerHTML = '<div class="sw-nextwrap">' + go(last ? 'Next cars' : 'Next car', 'nextcar') + '</div>'; $('#levers').className = 'sw-levers';
        R.pz = Date.now(); $('#nextcar').onclick = function () { unpause(); cutCar(); };  backBtn(t2); }, (it.plate === '?' || it.plate === '…') ? right : '');
      setTimeout(hud, 160);
    }
  }
  function choose(k) {
    if (!armed || !cur || !R) return; armed = false;
    if (cur.cut) return cutChoose(k);
    var it = cur.it, pick = it.levers[k], j = B.judge(it.lv, it.i, pick), rv = B.reveal(it.lv, it.i), right = j.right, rk = it.levers.indexOf(right);
    var btn = document.querySelector('.sw-lv[data-k="' + k + '"]');
    levers(false, { picked: pick, right: right });
    if (j.ok) {
      var firstTry = !cur.again && !cur.missed; if (firstTry) R.first++; else if (cur.again) R.fix = (R.fix || 0) + 1; if (firstTry) beat(); steamUp(firstTry);
      R.streak++; R.best = Math.max(R.best, R.streak); W.streak(R.streak);
      W.cheer();
      if (cur.gold && firstTry) { R.gold++; var gw = R.streak % 10 === 0 || (GOAL[B.level(R.lv).ch] || {}).streak === R.streak ? 2600 : 500; setTimeout(function () { S.banner('<b>Golden car delivered!</b>'); S.tone([[880, .08], [1175, .08], [1568, .2]]); }, gw); }   /* waits for a streak banner (review SW-1-FIX2) */
      var g = GOAL[B.level(R.lv).ch]; if (g && g.streak && R.streak === g.streak) { R.goal = true; W.signal('#2fbf4f'); if (W.express) W.express(); setTimeout(function () { S.banner('<b>' + esc(g.done) + '</b>'); S.tone([[784, .1], [988, .1], [1175, .25]]); }, 700); }
      if (cur.again && R.siding > 0) { R.siding--; if (!R.siding && sidingOn()) setTimeout(function () { S.banner('<b>Empty siding!</b> Every car is back.'); }, 700); }
      /* THE JUNCTION'S TWIN CARS (1.0, chapter p4): after a right car, about half the time the same word comes next in another sentence, with another job */
      var lvl = B.level(it.lv);
      if (/^J/.test(lvl.id) && lvl.ch === 'p4' && !cur.again && !cur.twin && Math.random() < 0.5) {
        var w0 = (it.word || '').toLowerCase(), sib = [];
        for (var si = 0; si < lvl.count; si++) { var o = B.item(it.lv, si); if (!R.used[it.lv + '#' + si] && (o.word || '').toLowerCase() === w0 && B.judge(it.lv, si, '').right !== right) sib.push(si); }
        if (sib.length) { var tw = sib[Math.floor(Math.random() * sib.length)]; R.used[it.lv + '#' + tw] = 1; R.queue.unshift({ lv: it.lv, i: tw, twin: true }); }
      }
      S.right(document.querySelector('.sw-lv[data-k="' + k + '"]') || btn);
      var rt = revealText(it, right);
      $('#card').innerHTML = cardHtml(it, rt || null) + '<div class="sw-why ok">' + esc(rv.why) + '</div>';
      var cpl = coupleDue(false);   /* junction shift: a coupling check after every 4th car */
      var mine = seq; W.right(k, function () { if (mine !== seq) return; setTimeout(function () { if (mine === seq) { if (cpl) couple(it, next); else next(); } }, drivable() ? 250 : reduce ? 400 : 1100); });   /* driving: he already watched it couple, the next car comes at once */
      setTimeout(hud, 460);
    } else {
      if (!cur.again) R.siding = (R.siding || 0) + 1;
      cur.missed = true; R.streak = 0; W.streak(0); W.signal('#e0662f'); S.wrong(btn); steamUp(false, true);
      var t2 = twice(it, pick, right);
      $('#card').innerHTML = cardHtml(it) + '<div class="sw-why no"><p>' + esc(rv.why) + '</p>' + (rv.whole ? '<p class="sw-whole">' + esc(rv.whole) + '</p>' : '') +
        goesTo(it, right, rk) + '<p class="sw-back">This car comes back soon. Then you can get it right.</p>' +
        howHtml(it, t2) + '</div>';
      speak(rv.why);
      /* it comes back 2 cars later (no pay), and a fresh car of the same track later still */
      R.queue.splice(Math.min(2, R.queue.length), 0, { lv: it.lv, i: it.i, again: true });
      var l = B.level(it.lv), fresh = [];
      for (var i = 0; i < l.count; i++) if (!R.used[it.lv + '#' + i] && (B.PAIR[l.op] || B.judge(it.lv, i, '').right === right)) fresh.push(i);
      if (fresh.length && !cur.again) { var fi = fresh[Math.floor(Math.random() * fresh.length)]; R.used[it.lv + '#' + fi] = 1; R.queue.splice(Math.min(5, R.queue.length), 0, { lv: it.lv, i: fi }); }
      var mine2 = seq;
      W.wrong(k, rk, function () { if (mine2 !== seq) return;
        $('#levers').innerHTML = '<div class="sw-nextwrap">' + go('Next car', 'nextcar') + '</div>'; $('#levers').className = 'sw-levers';
        R.pz = Date.now(); $('#nextcar').onclick = function () { unpause(); next(); };  backBtn(t2); }, (it.plate === '?' || it.plate === '…') ? right : '');
      setTimeout(hud, 160);
    }
  }

  /* ---------- 5. the end of a line: the trains leave on time ---------- */
  function backToLesson() { try { S.speak(''); if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {} window.parent.postMessage('half-done', location.origin); }
  /* MIXED REVIEW (ingredient 11 f): the run ends with 3 cars from earlier lines of his grade (or lines he passed), each on its own tracks */
  function mixIn() {
    if (R.mixed) return false; R.mixed = true;
    var me = B.level(R.lv), at = B.levels.indexOf(me), gr = String(me.ch).slice(0, 2);
    var pool = B.levels.filter(function (o, k) { return o.id !== R.lv && !B.PAIR[o.op] && B.tracks[o.op].length >= 3 && ((k < at && String(o.ch).slice(0, 2) === gr) || passed(o.id)); });   /* 3 levers or more: a car alone is never a coin flip */
    if (!pool.length) return false;
    var other = shuffle(pool.filter(function (o) { return o.op !== me.op; })), same = shuffle(pool.filter(function (o) { return o.op === me.op; })), take = other.concat(same).slice(0, 3);
    take.forEach(function (o) { R.queue.push({ lv: o.id, i: Math.floor(Math.random() * o.count), review: true }); });
    R.mix = true; S.banner('<b>Mixed review!</b> Cars from lines you learned before.');
    return true;
  }
  function shiftEnd(r) {   /* the shift's own line on the end card: what his new move did this run */
    var s = shiftOf(r.lv), t = '';
    if (s.id === 'junction' && r.cp && r.cp.n) t = 'Coupling checks: ' + r.cp.ok + ' of ' + r.cp.n + ' wagons coupled';
    if (s.id === 'express' && r.ahd) t = 'Set ahead: ' + r.ahd + (r.ahd === 1 ? ' car' : ' cars') + ' rolled straight through';
    return t ? '<p class="sw-res sw-shiftres">' + esc(t) + '</p>' : ''; }
  function finish() {
    var r = R; R = null; cur = null; armed = false; $('#levers').innerHTML = ''; driving(false);
    var secsRun = Math.round((Date.now() - r.t0 - (r.paused || 0)) / 1000), cpl = r.c0 && W.couples ? { soft: W.couples.soft - r.c0.soft, ok: W.couples.ok - r.c0.ok, bump: W.couples.bump - r.c0.bump } : null;
    var n = Math.max(1, r.fresh), ok = r.first, frac = ok / n, pass = frac >= PASS, st = ok === n ? 3 : pass ? 2 : 1, l = B.level(r.lv), old = P.lv[r.lv] || {};
    var fast = pass && old.time && secsRun < old.time;   /* his own best run time on a line he finished: a race against himself, never a clock while he plays */
    P.lv[r.lv] = { pass: !!(old.pass || pass), best: Math.max(old.best || 0, ok), stars: Math.max(old.stars || 0, st), rec: Math.max(old.rec || 0, r.best), time: pass ? Math.min(old.time || 1e9, secsRun) : old.time }; save();
    var rec = r.best >= 5 && r.best > (old.rec || 0) && (old.rec || 0) > 0;   /* replay (MONDAY section 2): his own best run on this line; beating it is a record (it never pays: the money is the server's) */
    $('#card').innerHTML = '<div class="sw-q">' + (pass ? 'All aboard! On\u00a0time.' : 'The trains are loaded.') + '</div>';
    speak(pass ? 'All aboard! The trains leave on time!' : 'The trains are loaded. Try the line again to get more right the first time.');
    var chLs = B.levels.filter(function (o) { return o.ch === l.ch; }), chEnd = pass && chLs[chLs.length - 1].id === r.lv;   /* the chapter's last line: its finale */
    music(false); if (pass) { S.banner(chEnd ? '<b>' + esc(chName(l.ch)) + ': every train is out!</b>' : '<b>All aboard!</b> On time!'); W.signal('#2fbf4f'); W.cheer(); sfx('game-jingle-summit', 0.7); }
    if (chEnd && W.setDusk && l.ch !== 'q4') W.setDusk(true);
    if ((rec || fast) && W.record) W.record();
    W.leave(function () {
      $('#card').hidden = true;
      var html = '<h2>' + (pass ? 'On time!' : 'Good work, signalman!') + '</h2>' + S.finish(st).replace(/ · <b>\d+<\/b> on the [^<·]*/, '') +   /* one number on the card: the cars right */
        '<p class="sw-res">On your own: ' + ok + ' of ' + n + ' cars right the first time' + (r.fix ? ' · with help: ' + r.fix + (r.fix === 1 ? ' car' : ' cars') + ' fixed after a miss' : '') + (rec ? ' · <b>new record: ' + r.best + ' in a row!</b>' : r.best >= 5 ? ' · best: ' + r.best + ' in a row' : '') + (!rec && old.rec >= 5 ? ' · your record: ' + old.rec : '') + (r.golds ? ' · golden cars: ' + r.gold + ' of ' + r.golds : '') + (r.races ? ' · beat the whistle: ' + (r.beat || 0) + ' of ' + r.races : '') + '</p>' +
        shiftEnd(r) + (pass ? '<p class="sw-res sw-time">Run time ' + clock(secsRun) + (fast ? ' · <b>new best time!</b>' : old.time ? ' · best ' + clock(old.time) : '') + (cpl && cpl.soft + cpl.ok + cpl.bump ? ' · smooth couplings: ' + cpl.soft + ' of ' + (cpl.soft + cpl.ok + cpl.bump) : '') + '</p>' : '') +
        '<p class="sw-res2">' + (chEnd ? (l.ch === 'q4' ? 'Every family on the Night Express is home!' : 'Every family on ' + esc(chName(l.ch)) + ' will be home before Shabbos!') : pass ? 'The families are on their way home. ' + esc(l.name) + ': done.' : 'Get ' + Math.ceil(PASS * n) + ' of ' + n + ' right the first time to finish the line.') + '</p>';
      var nx = B.rung(l.skill).filter(function (o) { return !passed(o.id); })[0];
      if (FROM) {
        ui.innerHTML = '<div class="sw-panel sw-end">' + html + '<div class="sw-btns">' + go('Back to the lesson') + plainBtn(pass ? 'Play on' : 'Try again', 'again') + '</div></div>';
        $('#go').onclick = backToLesson; $('#again').onclick = function () { pass ? intro((nx || nextLevel()).id) : start(r.lv); };
        return;
      }
      ui.innerHTML = '<div class="sw-panel sw-end">' + html + '<div class="sw-btns">' + go(pass ? 'Next line' : 'Try again') + (pass && drivable() ? plainBtn('Beat your time', 'race') : '') + plainBtn('The station', 'tomap') + '</div></div>';
      $('#go').onclick = function () { pass ? intro(nextLevel().id) : start(r.lv); };
      if ($('#race')) $('#race').onclick = function () { start(r.lv); };   /* fast replay: the same line again, straight onto the track */
      $('#tomap').onclick = map;
    });
  }

  /* ---------- his hands: tap a lever, or keys 1 to 4 ---------- */
  $('#levers').addEventListener('click', function (e) { var b = e.target.closest('.sw-lv[data-k]'); if (b && !b.disabled) setPts(Number(b.getAttribute('data-k'))); });
  function busyKey(e) { var a = document.activeElement; return e.ctrlKey || e.metaKey || e.altKey || (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)); }
  var GOK = { ArrowUp: 1, w: 1, W: 1, ' ': 1 }, BRK = { ArrowDown: 1, s: 1, S: 1 };
  addEventListener('keydown', function (e) {
    if (busyKey(e)) return;
    if (/^[12]$/.test(e.key) && cpNow && cpPick) { e.preventDefault(); cpPick(Number(e.key) - 1); return; }
    if (/^[1-4]$/.test(e.key) && (armed || (cur && cur.early)) && cur && Number(e.key) <= cur.it.levers.length) { e.preventDefault(); setPts(Number(e.key) - 1); return; }
    if (!document.body.classList.contains('sw-driving')) return;
    var fb = document.activeElement && document.activeElement.tagName === 'BUTTON' && !/^p(go|br)$/.test(document.activeElement.id);
    if ((GOK[e.key] || BRK[e.key]) && !(fb && e.key === ' ') && W.drive()) { e.preventDefault(); KH[GOK[e.key] ? 'go' : 'br'] = 1; W.pedal(GOK[e.key] ? 'go' : 'br', 1); pedalLook(); return; }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'a' || e.key === 'A' || e.key === 'd' || e.key === 'D') && armed && cur) {
      var n = cur.it.levers.length, dv = W.drive(), p = dv ? dv.pts : -1, lf = e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A';
      e.preventDefault(); setPts(p < 0 ? (lf ? 0 : n - 1) : Math.max(0, Math.min(n - 1, p + (lf ? -1 : 1)))); } });
  addEventListener('keyup', function (e) { if (W && W.pedal && (GOK[e.key] || BRK[e.key])) { KH[GOK[e.key] ? 'go' : 'br'] = 0; W.pedal(GOK[e.key] ? 'go' : 'br', 0); pedalLook(); } });
  addEventListener('blur', function () { if (W && W.pedal) { KH = {}; W.pedal('go', 0); W.pedal('br', 0); pedalLook(); } });
  var PEDS = {}, KH = {};
  function pedalLook() { ['go', 'br'].forEach(function (w) { var b = $('#p' + w); if (b) b.classList.toggle('down', !!PEDS[w] || !!KH[w]); }); }
  [['go', '#pgo'], ['br', '#pbr']].forEach(function (x) { var b = $(x[1]); if (!b) return;
    var on = function (e) { e.preventDefault(); PEDS[x[0]] = 1; if (W && W.pedal) W.pedal(x[0], 1); b.classList.add('down'); try { b.setPointerCapture(e.pointerId); } catch (er) {} };
    var off = function () { PEDS[x[0]] = 0; if (W && W.pedal) W.pedal(x[0], 0); b.classList.remove('down'); };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); }); });

  /* Pause (GPT tester, Meir 12-23: "no Pause"): while he drives, the yard can wait. The car, the run clock and the voice stop; one tap goes on. */
  function pause(on) { if (!R || !W) return; if (W.flat) return; W.paused = !!on; document.body.classList.toggle('sw-paused', !!on);
    if (on) { R.pz2 = Date.now(); if (W.pedal) { W.pedal('go', 0); W.pedal('br', 0); } try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} music(false);
      var o = document.createElement('div'); o.className = 'sw-pausebox'; o.id = 'pausebox'; o.innerHTML = '<div class="sw-panel"><h2>Paused</h2><p>The yard waits for you.</p>' + go('Go on', 'unpause') + '</div>'; document.body.appendChild(o);
      $('#unpause').onclick = function () { pause(false); }; $('#unpause').focus(); }
    else { if (R.pz2) { R.paused = (R.paused || 0) + Date.now() - R.pz2; R.pz2 = 0; } var b = $('#pausebox'); if (b) b.remove(); music(true); } }
  if ($('#pause')) $('#pause').onclick = function () { pause(!(W && W.paused)); };
  addEventListener('keydown', function (e) { if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && !busyKey(e) && R && W && !W.flat) { if (e.key === 'Escape' && !W.paused) return; e.preventDefault(); pause(!W.paused); } });
  window.__sw = { R: function () { return R; }, pause: pause, cur: function () { return cur; }, B: B, start: start, intro: intro, map: map, title: title, choose: choose, world: function () { return W; },
    drive: function () { return W && W.drive ? W.drive() : null; }, couples: function () { return W && W.couples; },
    state: function () { return { seq: seq, armed: armed, lv: R && R.lv, couple: cpNow ? { ok: cpNow.w[0].ok ? 0 : 1 } : null, shift: shift(), early: !!(cur && cur.early), cur: cur && { lv: cur.lv, i: cur.i, again: cur.again, cut: cur.cut && { target: cur.cut.target, k: cur.cut.k, n: cur.cut.cars.length, cars: cur.cut.cars.map(function (c) { return { lv: c.lv, i: c.i, word: c.word, again: c.again }; }) } }, left: R ? R.queue.length : 0, R: R && { first: R.first, fresh: R.fresh }, P: P, stage: S.state(), flat: !W || W.flat }; } };

  /* ---------- start: the world, then the line the lesson asked for (or the opening) ---------- */
  function boot(St) {
    try { W = St && !St.flat ? makeWorld(St) : flatWorld(); } catch (e) { try { console.warn('Switch Yard: 3D did not start, flat yard', e); } catch (x) {} W = flatWorld(); }
    if (St && St.show) St.show();
    if (W && W.setPoints) { W.onCross = function (k) { choose(k); }; W.onDrove = function () { if (!P.drove) { P.drove = true; save(); } }; }   /* the car crossed the points: the track they were set to is his answer */
    hud();
    var q = new URLSearchParams(location.search), rung = q.get('skill') ? B.rung(q.get('skill')) : [];
    FROM = q.get('from') === 'lesson' && window.parent !== window;
    var want = B.level(q.get('lv') || '') || rung.filter(function (l) { return !passed(l.id); })[0] || rung[0];
    if (want) { P.seen = true; save(); intro(want.id); } else title();
  }
  window.TLStage.make($('#stage'), { mood: 'gold', fov: 50, reduce: reduce }).then(boot, function () { boot(null); });
})();
