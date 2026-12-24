/* v2/app/games/switch-yard/express.js: RUNAWAY EXPRESS (seat G-SWITCH 4, 2026-12-24), the Games 2.0 rebuild of The Switch Yard.
   Meir, Dec 24 00:35 ET: a genuine 3D railway adventure. The camera rides behind the engine; the wheels turn; switches, junctions and
   signals are things in the world; the line runs from the yard out through meadows, over a river and through a mountain.
   THE SKILL IS THE MOVE: every junction is one question of the bank (SWBANK, the same lines as the old yard). Each track leads to a
   depot named for one answer ("How", "When", "Where"; "Sentence" or "Fragment"; or a word). He throws the points; the train really goes
   there. Right: the crate is unloaded at that depot (or, on a word line, the right word is loaded into the gap), the engine earns a part
   and the line runs on to the next valley. Wrong: the depot sends the crate back with a bump, one short line says why, the train backs
   out and the points are thrown the right way (no pay; the crate comes back 2 later). No timer: the train waits at the red signal.
   One controller: hold Go (Up, W, Space) for speed, Brake (Down, S) to slow; 1-4, Left/Right or a tap on a sign throws the points.
   Boost (B): banked steam, one for every 3 right in a row. Pause (P or Esc, or the button). Calm (?calm=1 or less motion): no shake.
   Money: STAGE (../../stage/stage.js) shows the server's rates as PREVIEW only; the server sets every amount.
   THE HANDOFF (games/half.js): ?skill=<code>&from=lesson opens the first line of his rung he has not passed; the end has
   "Back to the lesson" (postMessage 'half-done'). ?lv=<id> opens a line straight onto the track.
   Painted pictures (named so v2/build.js copies them): /pics/game-e3-reb-yona.webp /pics/game-e3-signalman.webp /pics/kabc-pic-goat.webp
   /pics/game-e3-travellers.webp /pics/game-e3-open-3.webp /pics/game-e3-engine-back.webp
   Painted models: /models/game-pine-2.glb /models/game-house-2.glb /models/game-pine-snow-2.glb /models/game-rock-2.glb
   Recorded sounds: /sounds/game-sfx-couple.mp3 /sounds/game-sfx-lever.mp3 /sounds/game-sfx-rails.mp3 /sounds/sfx-bump-1.mp3
   /sounds/sfx-boing-1.mp3 /sounds/sfx-animal-goats.mp3 /sounds/game-sfx-horn.mp3 /sounds/sfx-bell-2.mp3 /sounds/game-jingle-summit.mp3
   /sounds/game-sfx-soft-miss.mp3 /sounds/sfx-place-1.mp3 /sounds/game-music-play.mp3 /sounds/game-sfx-water.mp3 */
(function () {
  'use strict';
  var B = window.SWBANK, S = window.STAGE, K = window.GKIT || null, $ = function (s) { return document.querySelector(s); };
  var KEY = 'express1', RUN = 12, PASS = 0.8, SLICE = ['S1', 'AV2', 'E10'];
  var LINES = { S1: { name: 'The Meadow Line', theme: 'meadow' }, AV2: { name: 'The River Line', theme: 'river' }, E10: { name: 'The Mountain Line', theme: 'hills' } };
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function calm() { return reduce || /[?&]calm=1(&|$)/.test(location.search) || !!(S.calm && S.calm()); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function sfx(n, v) { if (S.mute) return; if (K && K.sound) return K.sound(n, v); try { var a = new Audio('/sounds/' + n + '.mp3'); a.volume = v == null ? 0.7 : v; var p = a.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  function music(on) { if (K && K.music) { if (on) K.music.play('game-music-play'); else K.music.stop(); } }
  function themeOf(id) { if (LINES[id]) return LINES[id].theme; var i = B.levels.indexOf(B.level(id)); return ['meadow', 'river', 'hills'][Math.max(0, i) % 3]; }
  function lineName(id) { return LINES[id] ? LINES[id].name : B.level(id).name; }

  var P = load();
  function load() { try { var p = JSON.parse(localStorage.getItem(KEY) || 'null'); if (p && p.lv) return p; } catch (e) {} return { lv: {}, kit: 0 }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
  function passed(id) { return !!(P.lv[id] && P.lv[id].pass); }

  S.mount({ grower: { label: 'Crates delivered', slots: RUN }, key: 'switch-yard' });
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); } }

  /* ======================= THE WORLD ======================= */
  var W = null, IMG = {};
  var IMGS = Promise.all(['signal:/pics/game-e3-signalman.webp', 'goat:/pics/kabc-pic-goat.webp'].map(function (x) { var a = x.split(':'); return new Promise(function (res) { var im = new Image(); im.onload = function () { IMG[a[0]] = im; res(); }; im.onerror = function () { res(); }; im.src = a[1]; setTimeout(res, 6000); }); }));
  function makeWorld(St) {
    var T = St.THREE, scene = St.scene, cam = St.camera, V = function (x, y, z) { return new T.Vector3(x, y || 0, z); };
    scene.fog.near = 70; scene.fog.far = 360;
    var ground = St.ground('meadow', 1600, 8), GT = 8;   /* re-centred under the train by whole tiles, so the painting never slides */
    var M = {   /* one material per surface, shared by every leg */
      gravel: St.mat('gravel', 1, 1), wood: St.mat('wood', 1, 1), sleeper: St.mat('wood', 1, 1, { tint: '#8a6a4c' }),
      rail: St.mat('granite', 1, 1, { metal: 0.7, rough: 0.35, tint: '#d8dde4' }), lit: St.mat('brass', 1, 1, { metal: 0.6, rough: 0.3 }),
      plaster: St.mat('plaster', 1, 1), roof: St.mat('roof', 2, 1), stone: St.mat('stone', 2, 2), water: St.mat('water', 6, 2, { rough: 0.2 }),
      rock: St.mat('rock', 3, 3), grass: St.mat('meadow', 4, 4), post: St.mat('slate', 1, 1, { tint: '#3a3f48' }), brick: St.mat('brick', 1, 1)
    };
    M.lit.emissive = new T.Color('#ffb020'); M.lit.emissiveIntensity = 0.55;
    function lamp(color) { var m = new T.MeshStandardMaterial({ map: St.mat('plaster', 1, 1).map, color: color, emissive: color, emissiveIntensity: 1.2 }); return m; }

    /* ---------- a track: an even-spaced curve the train rides, with its gravel, sleepers and two rails ---------- */
    function Path(pts) {
      var c = new T.CatmullRomCurve3(pts, false, 'centripetal'), L = c.getLength(), N = Math.max(8, Math.ceil(L / 0.5)), Q = c.getSpacedPoints(N);
      return { len: L, pts: Q, at: function (s, out, dir) { var f = clamp(s, 0, L) / L * N, i = Math.min(N - 1, Math.floor(f)), t = f - i;
        out.copy(Q[i]).lerp(Q[i + 1], t); if (dir) dir.copy(Q[i + 1]).sub(Q[i]).normalize(); return out; } };
    }
    function side(d) { return V(-d.z, 0, d.x).normalize(); }
    function trackMesh(p, grp, o) {
      o = o || {}; var Q = p.pts, n = Q.length, pos = [], uv = [], idx = [], d = V(0, 0, -1), i;
      for (i = 0; i < n; i++) { if (i < n - 1) d.copy(Q[i + 1]).sub(Q[i]).normalize(); var sd = side(d);
        pos.push(Q[i].x - sd.x * 1.7, 0.04, Q[i].z - sd.z * 1.7, Q[i].x + sd.x * 1.7, 0.04, Q[i].z + sd.z * 1.7); uv.push(0, i * 0.25, 1, i * 0.25);
        if (i) idx.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i); }
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      var bed = new T.Mesh(g, M.gravel); bed.receiveShadow = true; grp.add(bed);
      var cnt = Math.floor(p.len / 0.9), sl = new T.InstancedMesh(new T.BoxGeometry(2.4, 0.14, 0.42), M.sleeper, cnt), m4 = new T.Matrix4(), q = new T.Quaternion(), pp = V(0, 0, 0), dd = V(0, 0, 0);
      for (i = 0; i < cnt; i++) { p.at(i * 0.9 + 0.45, pp, dd); q.setFromAxisAngle(V(0, 1, 0), Math.atan2(dd.x, dd.z)); m4.compose(V(pp.x, 0.12, pp.z), q, V(1, 1, 1)); sl.setMatrixAt(i, m4); }
      sl.receiveShadow = true; grp.add(sl);
      var rails = [];
      [-0.72, 0.72].forEach(function (off) { var rp = []; for (var k = 0; k < n; k += 2) { if (k < n - 1) d.copy(Q[k + 1]).sub(Q[k]).normalize(); var sd = side(d); rp.push(V(Q[k].x + sd.x * off, 0.3, Q[k].z + sd.z * off)); }
        if ((n - 1) % 2) rp.push(V(Q[n - 1].x + side(d).x * off, 0.3, Q[n - 1].z + side(d).z * off));
        var r = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rp), Math.max(8, rp.length * 2), 0.075, 5), M.rail); r.castShadow = true; grp.add(r); rails.push(r); });
      return rails;
    }
    function disposeGroup(g) { g.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); scene.remove(g); }

    /* ---------- one leg: the approach, the junction, a track to each answer's depot, the tracks joining again ---------- */
    var legs = [], tmp = V(0, 0, 0), tmp2 = V(0, 0, 0);
    function offsetPts(O, list) { return list.map(function (p) { return V(O.x + p[0], 0, O.z + p[1]); }); }
    function buildLeg(O, n, theme, labels, kind, first) {
      var g = new T.Group(); scene.add(g);
      var w = first || theme !== 'meadow' ? 0 : (Math.random() < 0.5 ? -1 : 1) * (calm() ? 2.5 : 5);   /* a bridge or a tunnel needs the line straight */
      var appr = Path(offsetPts(O, [[0, 0], [w * 0.5, -10], [w, -20], [0, -34], [0, -44], [0, -48]]));
      trackMesh(appr, g);
      var gap = n === 2 ? 12 : n === 3 ? 11 : 9.5, br = [];
      for (var b = 0; b < n; b++) {
        var xb = (b - (n - 1) / 2) * gap;
        var p = Path(offsetPts(O, [[0, -48], [0, -52], [xb * 0.4, -60], [xb * 0.92, -70], [xb, -77], [xb, -94], [xb * 0.7, -104], [xb * 0.12, -113], [0, -118], [0, -122]]));
        var rails = trackMesh(p, g), sD = 0; for (var k = 0; k < p.pts.length; k++) if (p.pts[k].z >= O.z - 86) sD = k * p.len / (p.pts.length - 1);
        br.push({ path: p, rails: rails, x: xb, sDepot: sD, tried: false });
      }
      var L = { O: O.clone(), n: n, appr: appr, br: br, grp: g, sJ: appr.len, labels: labels, theme: theme, kind: kind, end: V(O.x, 0, O.z - 122) };
      gantries(L); depots(L); scenery(L, first);
      legs.push(L); return L;
    }
    /* the signal before the junction, and over each track a gantry with its answer, big, for him to read from far away */
    function gantries(L) {
      var O = L.O, g = L.grp;
      var mast = new T.Mesh(new T.CylinderGeometry(0.12, 0.14, 4.6, 8), M.post); mast.position.set(O.x - 2.6, 2.3, O.z - 38); g.add(mast);
      var head = St.box(0.7, 1.4, 0.4, 'slate'); head.position.set(O.x - 2.6, 4.6, O.z - 38); g.add(head);
      L.lampR = new T.Mesh(new T.SphereGeometry(0.2, 12, 8), lamp('#ff3a2a')); L.lampR.position.set(O.x - 2.6, 4.95, O.z - 37.78); g.add(L.lampR);
      L.lampG = new T.Mesh(new T.SphereGeometry(0.2, 12, 8), lamp('#2fe060')); L.lampG.position.set(O.x - 2.6, 4.3, O.z - 37.78); g.add(L.lampG);
      setLamp(L, false);
      L.br.forEach(function (b, i) {
        var x = O.x + b.x * 0.96, z = O.z - 73, hw = L.n > 3 ? 3.3 : 3.9, beam = St.box(hw * 2 + 0.4, 0.3, 0.3, 'slate'); beam.position.set(x, 6.6, z); g.add(beam);   /* high and wide: the camera rides under it, between the posts */
        [-hw, hw].forEach(function (dx) { var post = new T.Mesh(new T.CylinderGeometry(0.1, 0.12, 6.6, 6), M.post); post.position.set(x + dx, 3.3, z); g.add(post); });
        var pl = St.plate(L.labels[i], { w: hw * 2 - 2.4, h: 1.6, font: "Andika, 'Trebuchet MS', sans-serif" }); pl.position.set(x + 0.2, 7.6, z + 0.2); g.add(pl);
        var num = St.plate(String(i + 1), { w: 1.0, h: 1.0, tex: 'brass' }); num.position.set(x - hw + 0.6, 7.6, z + 0.2); g.add(num);
        var lp = new T.Mesh(new T.SphereGeometry(0.3, 12, 8), lamp('#2fe060')); lp.position.set(x + hw - 0.3, 6.6, z + 0.25); lp.visible = false; g.add(lp);
        b.plate = pl; b.lamp = lp; pl.userData.k = i; num.userData.k = i;
      });
    }
    function setLamp(L, go) { L.lampR.material.emissiveIntensity = go ? 0.08 : 1.4; L.lampG.material.emissiveIntensity = go ? 1.4 : 0.08; }
    /* a depot at the end of each track: a painted shed named for its answer, a crate stack and its keeper */
    function depots(L) {
      L.br.forEach(function (b, i) {
        var dg = new T.Group(), x = L.O.x + b.x, z = L.O.z - 86, sx = b.x < 0 ? -1 : 1; if (Math.abs(b.x) < 1) sx = 1;
        var shed = new T.Mesh(new T.BoxGeometry(4.4, 3.2, 6), M.plaster); shed.position.set(x + sx * 4.4, 1.6, z); shed.castShadow = shed.receiveShadow = true; dg.add(shed);
        var roof = new T.Mesh(new T.ConeGeometry(4.4, 1.8, 4, 1), M.roof); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 1.35); roof.position.set(x + sx * 4.4, 4.1, z); roof.castShadow = true; dg.add(roof);
        var deck = new T.Mesh(new T.BoxGeometry(2.4, 0.9, 7), M.stone); deck.position.set(x + sx * 2.3, 0.45, z); deck.receiveShadow = true; dg.add(deck);
        var sign = St.plate(L.labels[i], { w: 3.6, h: 1.2, font: "Andika, 'Trebuchet MS', sans-serif" }); sign.position.set(x + sx * 4.4, 2.3, z + 3.02); dg.add(sign);
        var crates = [];
        for (var c = 0; c < 3; c++) { var cr = new T.Mesh(new T.BoxGeometry(0.9, 0.9, 0.9), M.wood); cr.position.set(x + sx * (2.8 + (c % 2) * 0.2), 1.35 + (c === 2 ? 0.9 : 0), z + 2 - c * 1.0); cr.castShadow = true; dg.add(cr); crates.push(cr); }
        var keeper = IMG.signal ? St.cutout(IMG.signal, 2.4) : new T.Group(); keeper.position.set(x + sx * 2.0, 0.9, z + 2.2); dg.add(keeper);
        b.depot = { g: dg, keeper: keeper, sx: sx, x: x, z: z }; L.grp.add(dg);
      });
    }
    /* what he rides through: meadow and town, a river with its bridge, or a mountain with its tunnel */
    var MODEL = {};
    function model(id, at, s, ry, grp) { (MODEL[id] = MODEL[id] || St.model(id)).then(function (o) { if (!o || !grp.parent) return; var c = o.clone(true); c.position.copy(at); c.scale.setScalar(s); c.rotation.y = ry || 0; grp.add(c); }); }
    function clearOf(L, x, z) { var dz = z - L.O.z, dx = x - L.O.x; if (dz > -2 || dz < -124) return Math.abs(dx) > 7; if (dz > -48) return Math.abs(dx) > 8; return Math.abs(dx) > 26; }
    function scenery(L, first) {
      var O = L.O, g = L.grp, th = L.theme, k;
      for (k = 0; k < (th === 'hills' ? 18 : 22); k++) { var x = O.x + (Math.random() - 0.5) * 120, z = O.z - Math.random() * 122; if (!clearOf(L, x, z)) continue;
        model(th === 'hills' && Math.random() < 0.5 ? 'game-pine-snow-2' : 'game-pine-2', V(x, 0, z), 1.6 + Math.random() * 1.4, Math.random() * 6, g); }
      if (th === 'meadow') {
        for (k = 0; k < 5; k++) { var hx = O.x + (k % 2 ? 1 : -1) * (17 + Math.random() * 14), hz = O.z - 6 - k * 8; model('game-house-2', V(hx, 0, hz), 1.6, (k % 2 ? -1 : 1) * Math.PI / 2, g); }
        if (!first && !api._goatsLast && Math.random() < 0.45) L.goats = { z: O.z - 28, x: O.x + appX(L, O.z - 28), on: true, s: 0, spr: [] }; api._goatsLast = !!L.goats;
      }
      if (th === 'river') {   /* a river across the line and a stone bridge with wooden rails */
        var rz = O.z - 22, wt = new T.Mesh(new T.PlaneGeometry(400, 14), M.water); wt.rotation.x = -Math.PI / 2; wt.position.set(O.x, 0.03, rz); wt.receiveShadow = true; g.add(wt); L.water = wt;
        var bank = new T.Mesh(new T.BoxGeometry(400, 0.7, 1.6), M.rock); bank.position.set(O.x, 0.1, rz - 7.6); g.add(bank); var bank2 = bank.clone(); bank2.position.z = rz + 7.6; g.add(bank2);
        var deck = new T.Mesh(new T.BoxGeometry(4.4, 0.5, 18.6), M.stone); deck.position.set(O.x + appX(L, rz), 0.0, rz); deck.castShadow = deck.receiveShadow = true; g.add(deck);
        [-1, 1].forEach(function (sd) { var rl = new T.Mesh(new T.BoxGeometry(0.18, 0.9, 17), M.wood); rl.position.set(O.x + appX(L, rz) + sd * 2.1, 0.5, rz); rl.castShadow = true; g.add(rl);
          for (var p = -3; p <= 3; p++) { var pst = new T.Mesh(new T.BoxGeometry(0.22, 1.1, 0.22), M.wood); pst.position.set(O.x + appX(L, rz) + sd * 2.1, 0.4, rz + p * 2.6); g.add(pst); } });
        for (k = 0; k < 3; k++) model('game-rock-2', V(O.x + (k - 1) * 30 + 9, -0.5, rz + (k % 2 ? 5.6 : -5.6)), 1.2, k, g);
      }
      if (th === 'hills') {   /* a mountain the line goes through: a dark stone tunnel with a portal at each end */
        var tz = O.z - 20, tx = O.x + appX(L, tz), hill = new T.Mesh(new T.SphereGeometry(30, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), M.grass); hill.scale.set(1.5, 0.55, 0.45); hill.position.set(tx, -1.5, tz); hill.receiveShadow = true; g.add(hill);
        var cap = new T.Mesh(new T.SphereGeometry(30, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.rock); cap.scale.set(0.8, 0.5, 0.28); cap.position.set(tx, 3, tz); g.add(cap);
        var tube = new T.Mesh(new T.CylinderGeometry(3.6, 3.6, 30, 20, 1, true), St.mat('rock', 4, 6, { side: T.DoubleSide, tint: '#6a5a50' })); tube.rotation.x = Math.PI / 2; tube.position.set(tx, 0, tz); g.add(tube);
        [tz + 15, tz - 15].forEach(function (pz) { var arch = new T.Mesh(new T.TorusGeometry(3.9, 0.6, 8, 18, Math.PI), M.stone); arch.position.set(tx, 0, pz); arch.castShadow = true; g.add(arch);
          [-6.6, 6.6].forEach(function (dx) { var f = new T.Mesh(new T.BoxGeometry(4.6, 6.8, 0.9), M.stone); f.position.set(tx + dx, 3.4, pz); f.castShadow = true; g.add(f); });
          var top = new T.Mesh(new T.BoxGeometry(8.6, 2.5, 0.9), M.stone); top.position.set(tx, 5.55, pz); g.add(top); });
        var floor = new T.Mesh(new T.BoxGeometry(7.4, 0.06, 30.4), M.rock); floor.position.set(tx, 0.02, tz); floor.receiveShadow = true; g.add(floor);   /* stone under the train inside the mountain, not meadow */
        for (k = 0; k < 4; k++) { var tl = new T.Mesh(new T.SphereGeometry(0.16, 8, 6), lamp('#ffcf6a')); tl.position.set(tx + (k % 2 ? 3.2 : -3.2), 2.2, tz + 11 - k * 7.3); g.add(tl); }   /* lanterns along the wall */
        L.tunnel = { z0: tz + 15, z1: tz - 15 };
      }
    }
    function appX(L, z) { var best = 0, bd = 1e9; L.appr.pts.forEach(function (p) { var d = Math.abs(p.z - z); if (d < bd) { bd = d; best = p.x - L.O.x; } }); return best; }

    /* ---------- the train: a painted engine built in code, its wheels turning, a crate wagon behind ---------- */
    var green = St.mat('plaster', 1, 2, { tint: '#3f8a52', rough: 0.55 }), red = St.mat('wood', 1, 1, { tint: '#b83a2c' }), dark = St.mat('slate', 1, 1, { tint: '#2a2c30' }), brass = St.mat('brass', 1, 1, { metal: 0.7, rough: 0.3 });
    var wheels = [];
    function wheel(grp, x, y, z, r) { var ax = new T.Group(); ax.position.set(x, y, z); var m = new T.Mesh(new T.CylinderGeometry(r, r, 0.16, 16), red); m.rotation.z = Math.PI / 2; m.castShadow = true; ax.add(m);
      var hub = new T.Mesh(new T.BoxGeometry(0.2, r * 1.7, 0.12), dark); ax.add(hub); var hub2 = hub.clone(); hub2.rotation.x = Math.PI / 2; ax.add(hub2); grp.add(ax); wheels.push({ g: ax, r: r }); }
    function mk(geo, mat, x, y, z) { var m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; }
    var eng = new T.Group(), wag = new T.Group(), parts = {};
    (function () {
      eng.add(mk(new T.BoxGeometry(1.8, 0.36, 4.8), dark, 0, 0.78, 0));
      var boil = mk(new T.CylinderGeometry(0.66, 0.66, 3.1, 20), green, 0, 1.62, 0.55); boil.rotation.x = Math.PI / 2; eng.add(boil);
      [-0.4, 0.6, 1.6].forEach(function (z) { var band = mk(new T.CylinderGeometry(0.69, 0.69, 0.1, 20), brass, 0, 1.62, z); band.rotation.x = Math.PI / 2; eng.add(band); });
      var face = mk(new T.CylinderGeometry(0.7, 0.7, 0.12, 20), dark, 0, 1.62, 2.12); face.rotation.x = Math.PI / 2; eng.add(face);
      parts.stack = mk(new T.CylinderGeometry(0.3, 0.2, 1.0, 12), dark, 0, 2.6, 1.6); eng.add(parts.stack);
      eng.add(mk(new T.SphereGeometry(0.3, 12, 8), brass, 0, 2.25, 0.4));
      eng.add(mk(new T.BoxGeometry(1.8, 1.6, 1.4), St.mat('wood', 1, 1, { tint: '#9a5a36' }), 0, 1.9, -1.45));
      eng.add(mk(new T.BoxGeometry(2.0, 0.14, 1.75), dark, 0, 2.76, -1.45));
      eng.add(mk(new T.BoxGeometry(1.9, 0.3, 0.3), St.mat('brick', 1, 1), 0, 0.82, 2.45));
      parts.lamp = mk(new T.SphereGeometry(0.2, 12, 8), lamp('#fff2c0'), 0, 1.95, 2.2); eng.add(parts.lamp);
      parts.bell = mk(new T.SphereGeometry(0.2, 12, 8), brass, 0, 2.95, -0.9); parts.bell.scale.set(1, 1.2, 1); parts.bell.visible = false; eng.add(parts.bell);
      parts.flag = mk(new T.PlaneGeometry(0.7, 0.42), St.mat('brick', 1, 1, { side: T.DoubleSide, tint: '#3a6ad0' }), 0.4, 3.35, 1.6); parts.flag.rotation.y = Math.PI / 2; parts.flag.visible = false; eng.add(parts.flag);
      [1.5, 0.1, -1.3].forEach(function (z, i) { wheel(eng, -0.8, i === 2 ? 0.55 : 0.48, z, i === 2 ? 0.55 : 0.48); wheel(eng, 0.8, i === 2 ? 0.55 : 0.48, z, i === 2 ? 0.55 : 0.48); });
      wag.add(mk(new T.BoxGeometry(1.8, 0.3, 3.6), St.mat('wood', 1, 1, { tint: '#8a5a3a' }), 0, 0.85, 0));
      [1.1, -1.1].forEach(function (z) { wheel(wag, -0.8, 0.42, z, 0.42); wheel(wag, 0.8, 0.42, z, 0.42); });
      parts.crate = mk(new T.BoxGeometry(1.3, 1.1, 1.3), M.wood, 0, 1.55, 0); wag.add(parts.crate);
      scene.add(eng); scene.add(wag);
    })();
    var crateLabel = null;
    function setCrate(word, show) {
      if (crateLabel) { parts.crate.remove(crateLabel); crateLabel.geometry.dispose(); crateLabel = null; }
      parts.crate.visible = show !== false; parts.crate.position.set(0, 1.55, 0); parts.crate.rotation.set(0, 0, 0);
      if (!word) return; crateLabel = St.plate(word, { w: 1.6, h: 0.78, font: "Andika, 'Trebuchet MS', sans-serif" }); crateLabel.position.set(0, 0.25, -0.67); crateLabel.rotation.y = Math.PI; parts.crate.add(crateLabel);
    }
    /* steam from the stack, rising and fading; more when he opens the throttle */
    var puffs = [], pc = document.createElement('canvas'); pc.width = pc.height = 64; (function () { var x = pc.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); })();
    var ptex = new T.CanvasTexture(pc);
    for (var i = 0; i < 26; i++) { var sp = new T.Sprite(new T.SpriteMaterial({ map: ptex, transparent: true, depthWrite: false, opacity: 0 })); sp.visible = false; scene.add(sp); puffs.push({ s: sp, t: 9 }); }
    var puffAt = 0;
    function puff(power) { var p = puffs.filter(function (q) { return q.t > 1; })[0]; if (!p) return; parts.stack.getWorldPosition(p.s.position); p.s.position.y += 0.5; p.t = 0; p.k = power; p.s.visible = true; }

    /* ---------- riding: where the train is on the route ---------- */
    var R = { leg: null, prev: null, pick: -1, s: 0, v: 0, mode: 'stop', locked: false, target: null, back: 0, shake: 0, boost: 0 };
    var HOLD = { go: 0, br: 0 }, VCRUISE = 9, VSET = 16, VMAX = 22, VBOOST = 30;
    function routeAt(s, out, dir) {   /* s from the start of this leg's approach; below 0 is the last leg's track; past the junction is the chosen track */
      var L = R.leg; if (s < 0 && R.prev) return R.prev.p.at(R.prev.p.len + s, out, dir);
      if (s <= L.sJ || R.pick < 0) return L.appr.at(s, out, dir);
      return L.br[R.pick].path.at(s - L.sJ, out, dir);
    }
    var ep = V(0, 0, 0), ed = V(0, 0, -1), wp = V(0, 0, 0), wd = V(0, 0, -1), look = V(0, 0, 0), camPos = V(0, 6, 12), camLook = V(0, 1, 0), tall = function () { return innerWidth / innerHeight < 1; };
    function place() {
      routeAt(R.s, ep, ed); eng.position.copy(ep); look.copy(ep).add(ed); eng.lookAt(look);
      routeAt(R.s - 5.3, wp, wd); wag.position.copy(wp); look.copy(wp).add(wd); wag.lookAt(look);
    }
    function stopFor() {   /* the nearest place ahead where the train must stand: the red signal, the depot, goats on the line */
      var L = R.leg, st = Infinity;
      if (R.pick < 0 || !R.armedGo) st = Math.min(st, L.sJ - 8);
      else if (!R.delivered) st = Math.min(st, L.sJ + L.br[R.pick].sDepot);
      if (L.goats && (L.goats.phase === 'in' || L.goats.phase === 'stand')) { var gs = L.goats.s - 9; if (gs > R.s - 1) st = Math.min(st, gs); }
      if (R.hold != null) st = Math.min(st, R.hold);
      return st;
    }
    var api = { flat: false, T: T, onArrive: null, onPass: null, onLeg: null };
    St.onFrame(function (dt, t) {
      if (api.paused) return;
      if (!R.leg) { cameraTo(dt, true); return; }
      var L = R.leg;
      if (R.mode === 'back') {   /* backing out of the wrong depot, to just before the junction */
        R.v = -Math.min(10, 2 + Math.abs(R.s - R.back) * 0.8); R.s += R.v * dt;
        if (R.s <= R.back) { R.s = R.back; R.v = 0; R.mode = 'run'; var f = R.afterBack; R.afterBack = null; if (f) f(); }
      } else if (R.mode === 'run') {
        var want = HOLD.br ? 0 : HOLD.go ? VMAX : R.pick >= 0 ? VSET : VCRUISE;   /* points thrown: the train sets off by itself */ if (R.boost > 0) { R.boost -= dt; want = VBOOST; }
        var st = stopFor(), room = st - R.s; if (room < Infinity) want = Math.min(want, Math.sqrt(Math.max(0, 2 * 7 * Math.max(0, room - 0.15))));
        var a = want > R.v ? (HOLD.go || R.boost > 0 ? 8 : 5) : (HOLD.br ? 14 : 12); R.v += clamp(want - R.v, -a * dt, a * dt); if (room < 0.3 && R.v < 0.4) R.v = 0;
        R.s += R.v * dt;
        if (R.s > st) { R.s = st; R.v = 0; }
        if (!R.locked && R.pick >= 0 && R.s > L.sJ - 1) { R.locked = true; if (api.onPass) api.onPass(R.pick); }
        if (R.pick >= 0 && !R.delivered && !R.arrived && R.s >= L.sJ + L.br[R.pick].sDepot - 0.6) { R.arrived = true; if (api.onArrive) api.onArrive(R.pick); }
        if (R.delivered && R.pick >= 0 && R.s >= L.sJ + L.br[R.pick].path.len - 0.5 && api.onLeg) api.onLeg();
      }
      /* the goats wander onto the line, and off it when the train stops and rings */
      if (L.goats) goatTick(L, dt, t);
      place();
      var spin = R.v * dt; wheels.forEach(function (w) { w.g.rotation.x += spin / w.r; });
      eng.position.y += (Math.abs(R.v) > 0.5 && !calm() ? Math.sin(t * 22) * 0.012 : 0);
      if (parts.flag.visible) parts.flag.rotation.y = Math.PI / 2 + Math.sin(t * 6) * 0.25;
      puffAt -= dt; if (puffAt <= 0) { puffAt = calm() ? 0.6 : Math.max(0.09, 0.5 - Math.abs(R.v) * 0.025); puff(Math.abs(R.v)); }
      puffs.forEach(function (p) { if (p.t > 1) { p.s.visible = false; return; } p.t += dt / 1.6; p.s.position.y += dt * (1.2 + p.k * 0.05); var sc = 0.6 + p.t * 2.4; p.s.scale.set(sc, sc, sc); p.s.material.opacity = 0.75 * (1 - p.t); });
      if (L.water) L.water.material.map.offset.x += dt * 0.03;
      var tun = L.tunnel && ep.z < L.tunnel.z0 && ep.z > L.tunnel.z1; parts.lamp.material.emissiveIntensity = tun ? 3 : 1.2 + (P.kit >= 2 ? 0.8 : 0);
      if (Math.floor(t * 4) !== api._gt) { api._gt = Math.floor(t * 4); var gx = Math.round(ep.x / GT) * GT, gz = Math.round(ep.z / GT) * GT; ground.position.set(gx, 0, gz); St.follow(ep); }
      if (R.shake > 0) R.shake -= dt;
      cameraTo(dt, false);
    });
    function cameraTo(dt, snap) {
      var tl = tall(), back = tl ? 12.5 : 10.5, up = tl ? 6.4 : 4.8;
      routeAt((R.leg ? R.s : 0) - 5.3, wp, wd);
      var L = R.leg; if (L && L.tunnel && wp.z < L.tunnel.z0 + 14 && wp.z > L.tunnel.z1 - 4) { back = 6.5; up = 2.5; }   /* inside the mountain the camera rides low, under the roof */
      var want = V(wp.x - wd.x * back, up, wp.z - wd.z * back), lk = V(ep.x + ed.x * 16, 1.6, ep.z + ed.z * 16);
      if (R.leg && R.pick < 0 && R.s > R.leg.sJ - 40) lk.set(R.leg.O.x, 3.4, R.leg.O.z - 73);   /* near the junction: he looks at the signs */
      var k = snap ? 1 : 1 - Math.exp(-dt * 2.6); camPos.lerp(want, k); camLook.lerp(lk, k);
      cam.position.copy(camPos); if (R.shake > 0 && !calm()) { cam.position.x += (Math.random() - 0.5) * 0.25 * R.shake; cam.position.y += (Math.random() - 0.5) * 0.2 * R.shake; }
      cam.lookAt(camLook); if (St.skyDome) St.skyDome.position.copy(cam.position);
    }
    function goatTick(L, dt, t) {
      var G = L.goats; if (!G.spr.length && IMG.goat) { for (var k = 0; k < 3; k++) { var g = St.cutout(IMG.goat, 1.3); g.position.set(G.x + 14 + k * 1.6, 0, G.z + k * 0.9); L.grp.add(g); G.spr.push(g); } G.x0 = G.x + 14; G.phase = 'wait'; }
      if (!G.spr.length) return;
      if (G.s === 0) { for (var i = 0; i < L.appr.pts.length; i++) if (L.appr.pts[i].z <= G.z) { G.s = i * L.appr.len / (L.appr.pts.length - 1); break; } }
      if (G.phase === 'wait' && R.s > G.s - 42 && !R.locked) { G.phase = 'in'; sfx('sfx-animal-goats', 0.6); if (api.onGoats) api.onGoats(); }
      if (G.phase === 'in') { G.spr.forEach(function (g, k) { g.position.x = Math.max(G.x - 0.6 + k * 1.3, g.position.x - dt * 5); g.position.y = Math.abs(Math.sin(t * 9 + k)) * 0.12; }); if (G.spr[0].position.x <= G.x - 0.5) { G.phase = 'stand'; G.wait = 0; } }
      if (G.phase === 'stand') { G.wait += dt; if (R.v < 0.2 && G.wait > 1.2) { G.phase = 'out'; sfx('sfx-bell-2', 0.5); if (api.onGoatsGo) api.onGoatsGo(); } }
      if (G.phase === 'out') { G.spr.forEach(function (g, k) { g.position.x -= dt * (4 + k); g.position.y = Math.abs(Math.sin(t * 9 + k)) * 0.15; }); if (G.spr[0].position.x < G.x - 12) { G.on = false; G.phase = 'gone'; } }
    }

    /* ---------- what the game asks of the world ---------- */
    api.newLeg = function (n, labels, kind, word) {
      var first = !R.leg, O = first ? V(0, 0, 0) : R.leg.end.clone();
      if (R.leg) { R.prev = { p: R.leg.br[R.pick].path }; R.s = R.s - R.leg.sJ - R.leg.br[R.pick].path.len; }
      var L = R.next && R.next.n === n && R.next.labels.join('|') === labels.join('|') ? R.next : null;
      if (R.next && R.next !== L) { disposeGroup(R.next.grp); legs.splice(legs.indexOf(R.next), 1); }
      if (!L) L = buildLeg(O, n, api.theme, labels, kind, first);
      R.next = null;
      while (legs.length > 3) disposeGroup(legs.shift().grp);
      R.leg = L; R.pick = -1; R.locked = false; R.arrived = false; R.delivered = false; R.armedGo = false; R.mode = 'run'; R.hold = null;
      if (first) { R.s = 0; R.v = 0; place(); cameraTo(0, true); }
      setCrate(word);
      api.lit(-1); return L;
    };
    api.preview = function (n, labels) { if (R.next || !R.leg) return; R.next = buildLeg(R.leg.end.clone(), n, api.theme, labels, 'x', false); };   /* the next valley is built before he gets there, so the line ahead is never empty */
    api.lit = function (k) {   /* throw the points: the chosen track's rails shine and its gantry lamp turns green */
      var L = R.leg; if (!L || R.locked) return false;
      L.br.forEach(function (b, i) { var on = i === k; b.rails.forEach(function (r) { r.material = on ? M.lit : M.rail; }); b.lamp.visible = on; b.plate.scale.setScalar(on ? 1.12 : 1); });
      R.pick = k; R.armedGo = k >= 0; setLamp(L, k >= 0); return true;
    };
    api.deliver = function (right, done) {   /* at the depot: the crate is taken (right) or bumped back (wrong) */
      var L = R.leg, b = L.br[R.pick], c = parts.crate, t0 = performance.now(), from = c.position.clone(), D = 700;
      if (right) {
        var dw = V(b.depot.x + b.depot.sx * 2.2, 1.4, b.depot.z), local = wag.worldToLocal(dw.clone());
        (function step() { var k = clamp((performance.now() - t0) / D, 0, 1); if (api.paused) { t0 += 16; requestAnimationFrame(step); return; } c.position.lerpVectors(from, local, k); c.position.y += Math.sin(k * Math.PI) * 1.6; if (k < 1) requestAnimationFrame(step); else { c.visible = false; R.delivered = true; if (done) done(); } })();
      } else {
        R.shake = 0.6; var kp = b.depot.keeper, kx = kp.position.x;
        (function step() { var k = clamp((performance.now() - t0) / D, 0, 1); if (api.paused) { t0 += 16; requestAnimationFrame(step); return; } c.position.copy(from); c.position.y += Math.sin(k * Math.PI) * 0.9; c.rotation.z = Math.sin(k * Math.PI * 3) * 0.25; kp.position.x = kx + Math.sin(k * Math.PI * 6) * 0.15; if (k < 1) requestAnimationFrame(step); else { c.rotation.z = 0; kp.position.x = kx; if (done) done(); } })();
      }
    };
    api.load = function (word, done) {   /* a word line: the depot's word is loaded into the empty crate */
      setCrate(word); var c = parts.crate, t0 = performance.now();
      (function step() { var k = clamp((performance.now() - t0) / 600, 0, 1); c.position.y = 1.55 + (1 - k) * 2.2; if (k < 1) requestAnimationFrame(step); else { R.delivered = true; if (done) done(); } })();
    };
    api.backOut = function (done) { R.back = R.leg.sJ - 14; R.mode = 'back'; R.afterBack = function () { R.locked = false; R.arrived = false; if (done) done(); }; };
    api.mark = function (k) { var b = R.leg.br[k]; b.tried = true; b.plate.material.emissiveIntensity = 0.15; };
    api.go = function () { R.mode = 'run'; };
    api.boost = function () { R.boost = calm() ? 1.2 : 2.4; for (var i = 0; i < 8; i++) puff(20); };
    api.pedal = function (w, on) { HOLD[w] = on ? 1 : 0; };
    api.kit = function (n) { parts.bell.visible = n >= 1; if (n >= 3) parts.stack.material = brass; parts.flag.visible = n >= 4; };
    api.state = function () { return { s: R.s, v: R.v, mode: R.mode, pick: R.pick, locked: R.locked, sJ: R.leg && R.leg.sJ, arrived: R.arrived, delivered: R.delivered, goats: R.leg && R.leg.goats && R.leg.goats.phase }; };
    api.pickAt = function (cx, cy) {   /* a tap on a sign in the world throws its points */
      if (!R.leg) return -1; var ray = new T.Raycaster(), r = St.canvas.getBoundingClientRect();
      ray.setFromCamera(new T.Vector2((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), cam);
      var hit = ray.intersectObjects(R.leg.grp.children, false).filter(function (h) { return h.object.userData.k != null; })[0]; return hit ? hit.object.userData.k : -1;
    };
    api.theme = 'meadow';
    api.setTheme = function (th) { api.theme = th; scene.fog.color.set(th === 'hills' ? '#c9b8c8' : th === 'river' ? '#e4ecef' : '#eef0e2'); };
    api.reset = function () { legs.forEach(function (L) { disposeGroup(L.grp); }); legs = []; R.leg = null; R.prev = null; R.next = null; R.s = 0; R.v = 0; };
    api.kit(P.kit || 0);
    return api;
  }

  /* ======================= THE GAME ======================= */
  var G = null, cur = null, seq = 0, FROM = false;
  var card = $('#card'), ui = $('#ui'), levers = $('#levers');
  function speak(t) { try { S.speak(t); } catch (e) {} }
  function render(text, fill) {   /* the sentence: the lit word stands out; a gap shows as a blank until the right word fills it */
    return esc(text).replace(/\*([^*]+)\*/g, '<b class="rx-lit">$1</b>').replace(/_/g, fill ? '<b class="rx-fill">' + esc(fill) + '</b>' : '<span class="rx-gap">?</span>');
  }
  function showCard(it, fill, why) {
    card.hidden = false;
    card.innerHTML = '<div class="rx-q">' + render(it.text, fill) + '</div><div class="rx-ask">' + (why ? '<span class="rx-why">' + esc(why) + '</span>' : esc(it.ask)) +
      ' <button class="rx-say" id="rx-say" aria-label="Hear it again">🔊</button></div>';
    $('#rx-say').onclick = function () { speak(it.say + ' ' + it.ask); };
  }
  function drawLevers() {
    var it = cur.it, labs = cur.labels;
    levers.innerHTML = labs.map(function (l, i) { return '<button class="rx-lv' + (cur.tried[i] ? ' tried' : '') + (W && W.state && W.state().pick === i ? ' on' : '') + '" data-k="' + i + '"' + (cur.tried[i] ? ' disabled' : '') + '><i>' + (i + 1) + '</i>' + esc(l) + '</button>'; }).join('');
    void it;
  }
  function start(id) {
    var l = B.level(id); if (!l) return title();
    var n = l.count || (l.items || []).length, order = shuffle(Array.from({ length: n }, function (_, i) { return i; }));
    while (order.length < RUN) order = order.concat(shuffle(order.slice()));
    G = { lv: id, queue: order.slice(0, RUN).map(function (i) { return { i: i }; }), fresh: 0, first: 0, streak: 0, best: 0, boosts: 0, t0: Date.now(), delivered: 0 };
    S.filled = 0; S.label = l.op === 'pick' ? 'Words loaded' : 'Crates delivered'; hud();
    ui.innerHTML = ''; document.body.classList.add('rx-riding');
    if (W.reset) W.reset(); if (W.setTheme) W.setTheme(themeOf(id));
    banner('<b>' + esc(lineName(id)) + '</b> · ' + esc(l.name));
    music(true); sfx('game-sfx-horn', 0.5);
    next();
  }
  function labelsFor(it) { return it.levers.slice(); }
  function order(it) { return it.op === 'pick' || it.pair ? shuffle(it.levers.slice()) : it.levers.slice(); }   /* a word line: the right word is never always first; How, When, Where stay in their order */
  function next() {
    if (!G.queue.length) return finish();
    var q = G.queue.shift(), it = B.item(G.lv, q.i);
    it.levers = q.levers || order(it);
    cur = { q: q, it: it, labels: labelsFor(it), tried: {}, missed: !!q.again, done: false }; seq++;
    S.item(); if (q.again) S.paid = true;
    W.newLeg(cur.labels.length, cur.labels, it.op, it.op === 'pick' ? '?' : (it.plate || it.word || ''));
    var nq = G.queue[0]; if (nq) { nq.levers = nq.levers || order(B.item(G.lv, nq.i)); W.preview(nq.levers.length, nq.levers); }
    showCard(it); drawLevers();
    speak(it.say + ' ' + it.ask);
    idleNudge();
  }
  var nudgeT = 0;
  function idleNudge() { clearTimeout(nudgeT); var my = seq; nudgeT = setTimeout(function () { if (my === seq && cur && W.state().pick < 0 && !W.paused) banner('Pick a track: tap a sign, or press ' + cur.labels.map(function (_, i) { return i + 1; }).join(', ') + '.'); }, 9000); }
  function setPts(k) {
    if (!cur || cur.done || cur.tried[k] || k < 0 || k >= cur.labels.length) return;
    if (W.lit(k)) { sfx('game-sfx-lever', 0.6); drawLevers(); }
  }
  /* the train reached the depot of the track he chose: that is his answer */
  function arrive(k) {
    var it = cur.it, pick = cur.labels[k], v = B.judge(G.lv, cur.q.i, pick), lvBtn = levers.querySelector('[data-k="' + k + '"]');
    if (v.ok) {
      cur.done = true; sfx('game-sfx-couple', 0.7);
      var fresh = !cur.missed; if (fresh) { G.first++; G.streak++; G.best = Math.max(G.best, G.streak); if (G.streak % 3 === 0) { G.boosts = Math.min(3, G.boosts + 1); banner('<b>' + G.streak + ' in a row!</b> Steam boost saved: press B.'); } } else G.streak = 0;
      if (!cur.q.again) G.fresh++;
      S.right(lvBtn || card); hud(); boostBtn();
      var after = function () {
        G.delivered++; var kitWas = P.kit || 0; if (fresh && G.delivered % 3 === 0 && kitWas < 4) { P.kit = kitWas + 1; save(); W.kit(P.kit); banner('<b>New on your engine:</b> ' + ['a brass bell!', 'a brighter lamp!', 'a gold smokestack!', 'a blue flag!'][kitWas]); sfx('sfx-bell-2', 0.6); }
        else if (P.kit >= 1) sfx('sfx-bell-2', 0.35);
        var why = B.reveal(G.lv, cur.q.i).why; showCard(it, it.op === 'pick' ? pick : '', why); levers.innerHTML = '';
      };
      if (it.op === 'pick') W.load(pick, after); else W.deliver(true, after);
    } else {
      cur.missed = true; cur.tried[k] = true; G.streak = 0; if (!cur.q.again) { G.fresh++; G.queue.splice(Math.min(2, G.queue.length), 0, { i: cur.q.i, again: true }); }
      S.wrong(lvBtn || card); hud(); sfx('sfx-bump-1', 0.7); setTimeout(function () { sfx('sfx-boing-1', 0.5); }, 250);
      W.mark(k);
      W.deliver(false, function () {
        var right = v.right, why = B.reveal(G.lv, cur.q.i).why, line = it.op === 'pick' ? 'That word does not fit. Back up!' : 'Wrong depot! This crate is not for ' + pick + '.';
        if (line.split(' ').length > 10) line = 'Wrong depot! Back up!';
        var go = function () { W.backOut(function () { var rk = cur.labels.indexOf(right); W.lit(rk); drawLevers(); showCard(it, '', why); speak(why); }); };
        if (K && K.miss) K.miss({ line: line, go: 'Back up', howTo: function (h) { var how = B.howTo(it); showCard(it, '', (how && how.length ? how.join(' ') : why)); h.close(false); }, onGo: go });
        else go();
      });
    }
  }
  function finish() {
    var g = G, n = Math.max(1, g.fresh), ok = g.first, pass = ok / n >= PASS, st = ok === n ? 3 : pass ? 2 : 1, old = P.lv[g.lv] || {};
    P.lv[g.lv] = { pass: !!(old.pass || pass), stars: Math.max(old.stars || 0, st), best: Math.max(old.best || 0, g.best) }; save();
    cur = null; levers.innerHTML = ''; card.hidden = true; music(false); document.body.classList.remove('rx-riding');
    var nx = nextLine(g.lv), line = pass ? 'Every crate is home before Shabbos!' : 'Good riding! Try the line again.';
    var go = FROM ? 'Back to the lesson' : pass ? 'Next line' : 'Try again';
    var after = function () { if (FROM) { window.parent.postMessage('half-done', location.origin); return; } if (pass) start(nx); else start(g.lv); };
    S.finish(st);
    if (K && K.payoff) K.payoff({ bg: '/pics/game-e3-open-3.webp', alt: 'The station at the end of the line', who: [{ pic: '/pics/game-e3-reb-yona.webp', alt: 'Reb Yona', side: 'left' }, { pic: '/pics/game-e3-travellers.webp', alt: 'The travellers', side: 'right' }], line: line, stars: st, go: go, onDone: after });
    else { ui.innerHTML = '<div class="rx-panel"><h2>' + esc(line) + '</h2><button class="st-go" id="go">' + esc(go) + '</button></div>'; $('#go').onclick = after; }
  }
  function nextLine(id) { var i = SLICE.indexOf(id); if (i >= 0 && i < SLICE.length - 1) return SLICE[i + 1]; var all = B.levels, j = all.indexOf(B.level(id)); return (all[j + 1] || all[0]).id; }
  var bannerT = 0;
  function banner(html) { var b = $('#rx-banner'); if (!b) return; b.innerHTML = html; b.classList.add('on'); clearTimeout(bannerT); bannerT = setTimeout(function () { if (W && W.paused) return; b.classList.remove('on'); }, 3200); }
  function boostBtn() { var b = $('#rx-boost'); if (b) { b.disabled = !G || !G.boosts; b.querySelector('b').textContent = G ? G.boosts : 0; } }
  function useBoost() { if (!G || !G.boosts || !cur || W.paused) return; G.boosts--; W.boost(); sfx('game-sfx-horn', 0.6); boostBtn(); }

  /* ---------- the opening: Reb Yona and the three lines ---------- */
  function title() {
    document.body.classList.remove('rx-riding'); card.hidden = true; levers.innerHTML = '';
    var nx = SLICE.filter(function (id) { return !passed(id); })[0] || SLICE[0];
    ui.innerHTML = '<div class="rx-panel rx-title"><img class="rx-yona" src="/pics/game-e3-reb-yona.webp" alt="Reb Yona"><div><h1>Runaway Express</h1>' +
      '<p>The crates got mixed up! Throw the points and take each crate to the right depot.</p>' +
      '<div class="rx-lines">' + SLICE.map(function (id) { var st = (P.lv[id] || {}).stars || 0; return '<button class="rx-line' + (id === nx ? ' next' : '') + '" data-lv="' + id + '"><b>' + esc(lineName(id)) + '</b><span>' + esc(B.level(id).name) + '</span><em>' + '★★★'.slice(0, st) + '<u>' + '★★★'.slice(st) + '</u></em></button>'; }).join('') + '</div>' +
      '<button class="st-go" id="go">Start</button></div></div>';
    $('#go').onclick = function () { start(nx); };
    ui.querySelectorAll('.rx-line').forEach(function (b) { b.onclick = function () { start(b.getAttribute('data-lv')); }; });
  }

  /* ---------- pause: the whole world stops, and nothing changes until he comes back ---------- */
  function pause(on) {
    if (!W || !G || !cur) return; W.paused = !!on; document.body.classList.toggle('rx-paused', !!on);
    var p = $('#rx-pause'); if (on) { p.hidden = false; HOLD0(); try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {} music(false); setTimeout(function () { var b = $('#rx-resume'); if (b) b.focus({ preventScroll: true }); }, 30); }
    else { p.hidden = true; music(true); }
  }
  function HOLD0() { W.pedal('go', 0); W.pedal('br', 0); document.querySelectorAll('.rx-ped').forEach(function (b) { b.classList.remove('down'); }); }

  /* ---------- his hands ---------- */
  levers.addEventListener('click', function (e) { var b = e.target.closest('.rx-lv[data-k]'); if (b && !b.disabled) setPts(Number(b.getAttribute('data-k'))); });
  $('#stage').addEventListener('click', function (e) { if (!W || !W.pickAt || !cur) return; var k = W.pickAt(e.clientX, e.clientY); if (k >= 0) setPts(k); });
  function busy(e) { var a = document.activeElement; return e.ctrlKey || e.metaKey || e.altKey || (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)); }
  var GOK = { ArrowUp: 1, w: 1, W: 1, ' ': 1 }, BRK = { ArrowDown: 1, s: 1, S: 1 };
  addEventListener('keydown', function (e) {
    if (busy(e) || !G) return;
    if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { if (cur) { e.preventDefault(); pause(!W.paused); } return; }
    if (W.paused || !cur) return;
    if (/^[1-4]$/.test(e.key)) { e.preventDefault(); setPts(Number(e.key) - 1); return; }
    if (e.key === 'b' || e.key === 'B') { e.preventDefault(); useBoost(); return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'a' || e.key === 'A' || e.key === 'd' || e.key === 'D') {
      var n = cur.labels.length, p = W.state().pick, lf = /Left|a|A/.test(e.key) && !/Right/.test(e.key), k = p < 0 ? (lf ? 0 : n - 1) : p + (lf ? -1 : 1);
      while (k >= 0 && k < n && cur.tried[k]) k += lf ? -1 : 1; e.preventDefault(); if (k >= 0 && k < n) setPts(k); return; }
    var fb = document.activeElement && document.activeElement.tagName === 'BUTTON';
    if ((GOK[e.key] || BRK[e.key]) && !(fb && e.key === ' ')) { e.preventDefault(); W.pedal(GOK[e.key] ? 'go' : 'br', 1); var b = $(GOK[e.key] ? '#rx-go' : '#rx-br'); if (b) b.classList.add('down'); }
  });
  addEventListener('keyup', function (e) { if (!W) return; if (GOK[e.key] || BRK[e.key]) { W.pedal(GOK[e.key] ? 'go' : 'br', 0); var b = $(GOK[e.key] ? '#rx-go' : '#rx-br'); if (b) b.classList.remove('down'); } });
  addEventListener('blur', function () { if (W && W.pedal) HOLD0(); });
  [['go', '#rx-go'], ['br', '#rx-br']].forEach(function (x) { var b = $(x[1]); if (!b) return;
    var on = function (e) { e.preventDefault(); if (W && !W.paused) { W.pedal(x[0], 1); b.classList.add('down'); } try { b.setPointerCapture(e.pointerId); } catch (er) {} };
    var off = function () { if (W) W.pedal(x[0], 0); b.classList.remove('down'); };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); }); });
  $('#rx-boost').onclick = useBoost;
  $('#rx-pausebtn').onclick = function () { pause(true); };
  $('#rx-resume').onclick = function () { pause(false); };

  window.__rx = { start: start, title: title, setPts: setPts, pause: pause, world: function () { return W; }, cur: function () { return cur && { i: cur.q.i, labels: cur.labels, again: !!cur.q.again, done: cur.done, right: B.judge(G.lv, cur.q.i, '').right }; },
    G: function () { return G && { lv: G.lv, left: G.queue.length, first: G.first, fresh: G.fresh, streak: G.streak, boosts: G.boosts }; }, state: function () { return W && W.state ? W.state() : null; }, seq: function () { return seq; } };

  function boot(St) {
    try { W = makeWorld(St); } catch (e) { try { console.warn('Runaway Express: 3D did not start', e); } catch (x) {} W = null; }
    if (!W) { ui.innerHTML = '<div class="rx-panel"><h2>This computer cannot show the 3D railway.</h2><p>Play The Switch Yard instead.</p><a class="st-go" href="index.html' + location.search + '">The Switch Yard</a></div>'; return; }
    W.onArrive = arrive; W.onLeg = function () { if (cur && cur.done) next(); };
    W.onPass = function () { if (cur) levers.querySelectorAll('.rx-lv').forEach(function (b) { b.disabled = true; }); };
    W.onGoats = function () { banner('<b>Goats on the line!</b> Stop the train, and they will move.'); };
    W.onGoatsGo = function () { banner('Ding ding! The goats hop away.'); };
    if (St.show) St.show(); if (St.start) St.start(); hud();
    var q = new URLSearchParams(location.search), rung = q.get('skill') ? B.rung(q.get('skill')) : [];
    FROM = q.get('from') === 'lesson' && window.parent !== window;
    var want = B.level(q.get('lv') || '') || rung.filter(function (l) { return !passed(l.id); })[0] || rung[0];
    if (want) start(want.id); else { W.setTheme('meadow'); W.newLeg(2, ['Sentence', 'Fragment'], 'x', ''); W.go(); title(); }
  }
  IMGS.then(function () { return window.TLStage.make($('#stage'), { mood: 'day', fov: 55, reduce: calm() }); }).then(boot, function () { boot(null); });
})();
