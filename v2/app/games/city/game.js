/* v2/app/games/city/game.js: CITY RESCUE, the play (seat ADV-CITY, 2026-12-25; GAMES-2-REBUILD.md adventure #11).
   He drives the rescue truck through a city in a storm, free on the streets (no lanes), the camera following from above.
   Three districts, each its own place, tool and goal, and in each the math is the move:
     1 HYDRANT ROW (snow, night): a fire at the end of a street; the hydrants are under the snow. Dispatch gives the distance in meters,
       the map gives the scale. He drives along the ruler on the curb and STOPS the truck on the mark, then hooks up (H / Enter / Hook up).
       Right: the snow blows off a hydrant, the hose fills, the fire goes out. Wrong: bare road; the right mark glows; he drives to it.
     2 THE SHELTER DEPOT (rain, flooded streets): he parks at the loading bay, types how many to load (the ratio table under it grows a
       column when he asks), the crane loads the pallets, and he drives them through the flood to the shelter, whose lights come on.
     3 HARBOR LOW STREETS (dawn flood): at a corner three flooded roads have signs "300 m in 3 min"; he steers into the road that is
       fastest for 1 minute. The slow ones are deep: the truck crawls through. At the cellar he sets the pump's timer; the water drains.
   Each district opens with Watch me (the truck does it, unpaid) and Together (first step shown, unpaid); then 4 on his own.
   A miss names his mistake (bank.js) and that call comes back at the end of the district, unpaid. The same mistake twice sends him to
   the lesson's teaching (GKIT.sameTwice). Right the first time banks a SIREN boost (T, up to 3), never near a place he must decide.
   Earned and kept on this device: high wheels (shallow water no longer slows him), the ladder, the gold stripe, and the city's lights
   (each district he clears lights up on the title map). Controls: arrows / WASD steer, Up / W / Space gas, Down / S brake and reverse,
   Shift crawl (precise stopping), H / Enter act, T siren boost, P / Esc pause. Touch: ◀ ▶, Gas, Brake, the action button.
   Money: STAGE.right / STAGE.wrong only; the server sets every amount. */
(function () {
  var S = window.STAGE, K = window.GKIT, B = window.CITYBANK, CW = window.CITYWORLD;
  var $ = function (q) { return document.querySelector(q); };
  var Q = new URLSearchParams(location.search);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var PIC = { open1: '/pics/core-c45-p-snow.webp', open2: '/pics/g7-essay-storm-branch.webp', open3: '/pics/baltimore-map-with-key.webp', end: '/pics/bake-shabbos-street.webp' };
  var SND = { bump: 'sfx-bump-1', boost: 'sfx-launch', hose: 'game-sfx-water', crane: 'game-sfx-lever', horn: 'game-sfx-horn', leg: 'sfx-fanfare-1', click: 'game-sfx-click',
    poof: 'sfx-whoosh-2', drop: 'sfx-drop-1', lights: 'sfx-level-2', splash: 'sfx-splash-1', type: 'sfx-type-1', pump: 'game-sfx-rise', thunder: 'sfx-thunder-1' };
  /* (named so v2/build.js copies them: /sounds/sfx-bump-1.mp3 /sounds/sfx-launch.mp3 /sounds/game-sfx-water.mp3 /sounds/game-sfx-lever.mp3 /sounds/game-sfx-horn.mp3
     /sounds/sfx-fanfare-1.mp3 /sounds/game-sfx-click.mp3 /sounds/sfx-whoosh-2.mp3 /sounds/sfx-drop-1.mp3 /sounds/sfx-level-2.mp3 /sounds/sfx-splash-1.mp3
     /sounds/sfx-type-1.mp3 /sounds/game-sfx-rise.mp3 /sounds/sfx-thunder-1.mp3 /sounds/sfx-rain.mp3 /sounds/game-sfx-wind.mp3 /sounds/game-music-city.mp3
     /sounds/game-music-boss.mp3) */
  var LEGS = [
    { name: 'Hydrant Row', goal: 'Stop on the mark. Hook up the hose.', loop: 'game-sfx-wind' },
    { name: 'The Shelter Depot', goal: 'Load the truck. Drive it to the shelter.', loop: 'sfx-rain' },
    { name: 'Harbor Low Streets', goal: 'Take the fastest road. Set the pump.', loop: 'game-sfx-water' }
  ];
  var SKILL = 'MATH.ALG.L07.02';
  var ui = $('#ui'), cv = $('#world'), W = CW.create(cv), P = CW.P, SW = CW.SW, CM = CW.CM;
  var keys = {}, touch = {}, R = null, paused = false, last = 0, auto = null;
  var snd = function (n, v) { K.sound(SND[n] || n, v == null ? 0.6 : v); };
  var say = function (t) { S.speak(t); };
  var loops = {};
  function setLoop(n, v) { var a = loops[n] || (loops[n] = new Audio('/sounds/' + n + '.mp3')); a.loop = true; var want = S.mute || paused ? 0 : v; a.volume = clamp(a.volume + (want - a.volume) * 0.08, 0, 1);
    if (want > 0.01 && a.paused) { var p = a.play(); if (p && p.catch) p.catch(function () {}); } else if (want <= 0.01 && a.volume < 0.02 && !a.paused) a.pause(); }
  W.onBump = function () { snd('bump', 0.35); };
  W.calm = K.still();

  /* ---------- kept on this device: stars per mission, the city's lights, earned equipment (never money) ---------- */
  var store = { get: function (k, d) { try { var v = localStorage.getItem('city-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('city-' + k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- the title: the city map, dark where the storm still is ---------- */
  function title() {
    K.hush(); R = null; paused = false; W.district(0); W.truck.x = P * 2; W.truck.y = P * 2 - 2; W.cam.snap = true; W.objs = {};
    var lights = store.get('lights', {}), best = store.get('best', {}), rec = Q.get('m') || ((best.R || 0) >= 2 ? 'C' : 'R');
    var gear = store.get('gear', {});
    ui.innerHTML = '<div class="cr-title"><div class="cr-tcard">' +
      '<h1>City Rescue</h1><p class="cr-tline">A storm hit the city. Drive the rescue truck. Use the map, the pallets and the pumps.</p>' +
      '<div class="cr-hub" aria-label="The city">' + LEGS.map(function (L, i) { var on = lights['R' + i] || lights['C' + i]; return '<div class="cr-dist' + (on ? ' lit' : '') + '"><i>' + (on ? '💡' : '🌧') + '</i><b>' + esc(L.name) + '</b><span>' + (on ? 'Lights back on' : 'Still dark') + '</span></div>'; }).join('') + '</div>' +
      '<div class="cr-missions" role="radiogroup" aria-label="Mission">' + B.missions.map(function (m) { return '<button class="cr-mis' + (m.id === rec ? ' on' : '') + '" data-m="' + m.id + '" role="radio" aria-checked="' + (m.id === rec) + '"><b>' + m.name + '</b><span>' + m.grade + '</span><em>' + '★★★'.slice(0, best[m.id] || 0) + '☆☆☆'.slice(0, 3 - (best[m.id] || 0)) + '</em></button>'; }).join('') + '</div>' +
      '<p class="cr-log">' + (gear.ladder ? 'Your truck: ' + ['high wheels', 'ladder', 'gold stripe'].filter(function (x, i) { return [gear.wheels, gear.ladder, gear.gold][i]; }).join(', ') + '.' : 'Right the first time earns a siren boost. Clear a district to turn its lights back on.') + '</p>' +
      '<button class="st-go cr-start" id="go">Start the shift</button>' +
      '<p class="cr-keys"><span>← →</span> steer · <span>↑</span> gas · <span>↓</span> brake · <span>Shift</span> crawl · <span>H</span> act · <span>T</span> siren · <span>P</span> pause</p>' +
      '<label class="cr-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (no rain, sparks or flashing)</label></div></div>';
    var pick = rec;
    ui.querySelectorAll('.cr-mis').forEach(function (b) { b.onclick = function () { pick = b.dataset.m; ui.querySelectorAll('.cr-mis').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
    $('#calm').onchange = function (e) { K.still(e.target.checked); W.calm = e.target.checked; };
    $('#go').onclick = function () { snd('click', 0.4); if (Q.get('skipopen') === '1' || window.__crSeen) begin(pick); else opening(pick); };
  }
  function opening(m) {
    window.__crSeen = true;
    K.opening({ title: 'City Rescue', music: 'game-music-city', scenes: [
      { bg: PIC.open1, line: 'Tonight a big storm hits the city.', alt: 'A quiet snowy street of rowhouses at night' },
      { bg: PIC.open2, line: 'Trees are down. Streets flood. The power is out.', alt: 'A big branch lying across a power line on a wet street' },
      { bg: PIC.open3, line: 'You drive the rescue truck. The map is your guide.', alt: 'An old colored map of city streets by the harbor' }], onDone: function () { begin(m); } });
  }

  /* ---------- a shift ---------- */
  function begin(mid) {
    var deal = B.deal(mid);
    R = { M: deal.M, deal: deal, leg: -1, k: 0, items: [], retry: [], cur: null, state: 'drive', first: 0, alone: 0, asked: 0, misses: 0, slips: {}, log: [], gt: 0, charges: 0,
      legFirst: [0, 0, 0], wait: [], target: null, idle: 0 };
    var total = deal.legs.reduce(function (n, l) { return n + l.filter(function (it) { return !it.model && !it.together; }).length; }, 0); R.total = total;
    S.mount({ grower: { label: 'Rescues', slots: total }, key: 'city-' + R.M.id });
    var gear = store.get('gear', {}); W.truck.ladder = !!gear.ladder; W.truck.gold = !!gear.gold;
    ui.innerHTML = '<div class="cr-run">' +
      '<div id="hud"></div>' +
      '<div class="cr-top"><div class="cr-stage" id="stg"></div><button class="cr-pause" id="pz" aria-label="Pause">⏸</button></div>' +
      '<div class="cr-card" id="card" aria-live="polite"></div>' +
      '<div class="cr-scale" id="scale" hidden></div>' +
      '<div class="cr-coach" id="coach" hidden></div>' +
      '<div class="cr-side"><div class="cr-siren" id="sir" aria-label="Siren boosts"></div><div class="cr-read" id="read" hidden></div></div>' +
      '<div class="cr-panel" id="panel" hidden></div>' +
      '<div class="cr-pad" id="pad"><div class="cr-steer"><button class="cr-b" id="bl" aria-label="Steer left">◀</button><button class="cr-b" id="br" aria-label="Steer right">▶</button></div>' +
      '<div class="cr-btns"><button class="cr-b cr-boost" id="bt">Siren</button><button class="cr-b cr-brake" id="bb">Brake</button><button class="cr-b cr-gas" id="bg">Gas</button></div></div>' +
      '<button class="st-go cr-act" id="act" hidden>Hook up</button></div>';
    wirePad(); hud(); $('#pz').onclick = function () { pause(true); };
    $('#act').onclick = function () { act(); };
    K.music.play('game-music-city'); K.music.level(0);
    startLeg(0);
  }
  function hud() { var h = $('#hud'); if (!h || !R) return; h.innerHTML = S.hud(); S.wire();
    var s = $('#sir'); if (s) s.innerHTML = '<b>Siren</b>' + [0, 1, 2].map(function (i) { return '<i class="' + (i < R.charges ? 'on' : '') + '"></i>'; }).join('') + (W.truck.boost > 0 ? '<em>GO!</em>' : '');
    var bt = $('#bt'); if (bt) bt.disabled = !(R.charges > 0) || W.truck.boost > 0 || nearDecision(); }
  function banner(a, b) { [].forEach.call(document.querySelectorAll('.cr-banner'), function (x) { x.remove(); }); var d = document.createElement('div'); d.className = 'cr-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(function () { d.remove(); }, 2000); }
  function card(h) { var c = $('#card'); if (c) c.innerHTML = h; }
  function coach(t) { var c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }
  function actBtn(t) { var a = $('#act'); if (!a) return; a.hidden = !t; if (t && a.textContent !== t) a.textContent = t; }
  function sayBtn(t) { return '<button class="cr-say" data-say="' + esc(t) + '" aria-label="Hear it again">🔊</button>'; }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.cr-say'); if (b) say(b.dataset.say); });
  function later(s, f) { R.wait.push({ at: R.gt + s, f: f }); }

  function startLeg(n) {
    R.leg = n; R.k = 0; R.items = R.deal.legs[n].slice(); R.retry = []; R.cur = null;
    R.depot = R.shelters = R.shelter = R.fire = R.site = R.pump = R.fork = R.ruler = R.hose = null; R.loaded = false; W.zoom = 1;
    W.district(n); W.truck.cargo = 0; W.truck.slow = 0; W.truck.v = 0; W.focus = null; W.powerOut = true; W.dayFade = null;
    W.truck.highWheels = n === 1 && !!store.get('gear', {}).wheels || (n === 1 && R.legFirst[0] >= 4);
    setupLeg(n);
    var L = LEGS[n]; $('#stg').innerHTML = '<b>District ' + (n + 1) + ' of 3 · ' + esc(L.name) + '</b><span>' + esc(L.goal) + '</span>';
    banner(L.name, L.goal); snd('leg', 0.45); if (n) snd('thunder', 0.3);
    if (n === 2) K.music.play('game-music-boss');
    if (n === 1 && W.truck.highWheels) later(2.8, function () { banner('High wheels!', 'Shallow water won\u2019t slow you now.'); });
    later(n ? 1.2 : 0.6, next); hud();
  }
  function setupLeg(n) {
    var T = W.truck; W.cam.snap = true;
    if (n === 0) { T.x = 2 * P; T.y = P; T.h = 0; }
    if (n === 1) {
      /* the depot: a warehouse on block (2,2), its loading bay on the street north of it; shelters on other blocks */
      var b = W.blocks.filter(function (x) { return x.i === 2 && x.j === 2; })[0];
      W.lots = W.lots.filter(function (L) { return L.b !== b; });
      R.depot = { b: b, x: b.x + b.w / 2, y: b.y - SW / 2 + 2 };
      R.shelters = [[0, 0], [4, 0], [5, 3], [0, 3], [3, 4], [1, 1], [4, 2]].map(function (q) { var bb = W.blocks.filter(function (x) { return x.i === q[0] && x.j === q[1]; })[0]; return { b: bb, x: bb.x + bb.w / 2, y: bb.y + bb.h + SW / 2 - 2 }; });
      /* the flood: water on some streets (shallow slows to 120, deep to 60) */
      W.water = [{ x: 1 * P - 40, y: 1 * P + 40, w: 80, h: 220, deep: 1 }, { x: 3 * P + 40, y: 3 * P - 40, w: 220, h: 80, deep: 1 }, { x: 4 * P - 40, y: 1 * P + 50, w: 80, h: 200, deep: 2 },
        { x: 0 * P + 60, y: 2 * P - 40, w: 180, h: 80, deep: 1 }, { x: 2 * P - 40, y: 3 * P + 60, w: 80, h: 180, deep: 2 }, { x: 5 * P + 40, y: 4 * P - 40, w: 200, h: 80, deep: 1 }];
      T.x = R.depot.x - 90; T.y = R.depot.y; T.h = 0;
    }
    if (n === 2) {
      W.water = []; T.x = P; T.y = 0; T.h = Math.PI / 2;
    }
  }
  function nearDecision() { if (!R) return false; var T = W.truck, t = R.target;
    if (R.ruler && R.ruler.on) return true;
    if (R.fork && Math.hypot(T.x - R.fork.x, T.y - R.fork.y) < 260) return true;
    return !!(t && t.decide && Math.hypot(T.x - t.x, T.y - t.y) < 200); }

  /* ---------- the next call ---------- */
  function next() {
    if (!R || R.state === 'done') return;
    if (R.k >= R.items.length) { if (R.retry.length) { R.items = R.items.concat(R.retry); R.retry = []; } else return legDone(); }
    var it = R.cur = R.items[R.k]; it.tries = it.tries || 0; R.state = 'drive'; R.ruler = null; R.fork = null; auto = null; R.panelOpen = false; coach(''); actBtn('');
    if (!it.model && !it.together) { R.asked++; S.item(); if (it.tries) { S.miss = true; S.prevMiss = true; } }
    else { S.item(); S.miss = true; }   /* Watch me and Together: help, never pay or first-try credit */
    R.tq = R.gt;
    ({ scale: callScale, ratio: callRatio, road: callRoad, pump: callPump })[it.kind](it);
    say(it.say); hud();
  }
  function tag(it) { return it.model ? '<em class="cr-tag">Watch me</em>' : it.together ? '<em class="cr-tag">Together</em>' : it.tries ? '<em class="cr-tag">Try it again</em>' : ''; }

  /* ===== DISTRICT 1: stop on the mark ===== */
  var DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  function callScale(it) {
    var T = W.truck, best = null;
    for (var i = 0; i <= CW.NX; i++) for (var j = 0; j <= CW.NY; j++) DIRS.forEach(function (d, di) {
      var ei = i + d[0] * 2, ej = j + d[1] * 2; if (ei < 0 || ej < 0 || ei > CW.NX || ej > CW.NY) return;
      if (d[0] ? (j < 1 || j > CW.NY - 1) : (i < 1 || i > CW.NX - 1)) return;   /* never a street on the map's edge: the hydrants and the fire are on the city side */
      if (R.lastSeg && R.lastSeg.i === i && R.lastSeg.j === j && R.lastSeg.di === di) return;
      var dist = Math.hypot(T.x - i * P, T.y - j * P); if (dist < 120) return;
      var score = dist + Math.random() * 120; if (!best || score < best.score) best = { i: i, j: j, di: di, score: score };
    });
    R.lastSeg = best; var d = DIRS[best.di], x0 = best.i * P, y0 = best.j * P, nx = -d[1], ny = d[0];   /* (nx,ny): the curb side, right of travel */
    var drifts = [it.d], pool = B.marks.filter(function (m) { return Math.abs(m - it.d) >= 1; });
    while (drifts.length < 6 && pool.length) drifts.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    if (it.c0 > 1) { var s1 = it.real / it.m0; if (B.marks.indexOf(s1) >= 0 && drifts.indexOf(s1) < 0) drifts[5] = s1; }   /* the 2-cm slip lands on a drift too: no free tell */
    R.ruler = { x0: x0, y0: y0, dx: d[0], dy: d[1], nx: nx, ny: ny, drifts: drifts, gone: {}, hydrant: null, on: false, read: null };
    var fx = x0 + d[0] * CM * 9.4 + nx * (SW / 2 + 36), fy = y0 + d[1] * CM * 9.4 + ny * (SW / 2 + 36);
    R.fire = { x: fx, y: fy, power: 1 };
    R.target = { x: x0 - d[0] * 40, y: y0 - d[1] * 40, r: 50, label: 'The corner', decide: true };
    $('#scale').hidden = false; drawScaleCard(it);
    card(tag(it) + '<p class="cr-ask"><span class="cr-num">' + esc(it.q) + '</span></p><p class="cr-q">Fire at ' + esc(it.place) + '! The hydrant is under the snow. ' + esc(it.ask) + '</p>' + sayBtn(it.say));
    if (it.together) coach('<b>Together:</b> ' + esc(B.howTo(it)[0]) + ' Now you do the rest.');
    if (it.model) watchScale(it);
  }
  function drawScaleCard(it) { var s = $('#scale'); if (!s || !it) return; var px = Math.round(CM * W.cam.z * it.c0);
    s.innerHTML = '<b>Map scale</b><div class="cr-bar" style="width:' + px + 'px"><i></i></div><span>' + esc(it.scaleTxt) + '</span>'; }
  function rulerRead() { var r = R.ruler, T = W.truck; if (!r) return null;
    var s = ((T.x - r.x0) * r.dx + (T.y - r.y0) * r.dy) / CM, off = (T.x - r.x0) * r.nx + (T.y - r.y0) * r.ny;
    return { s: s, off: off, on: Math.abs(off) < SW / 2 + 4 && s > -0.6 && s < 9.6 }; }
  function hookUp() {
    var it = R.cur, rd = rulerRead(), T = W.truck; if (!rd || !rd.on) return;
    if (Math.abs(T.v) > 14) { coach('Stop the truck first. Then hook up.'); return; }
    var m = Math.round(rd.s * 2) / 2;
    if (Math.abs(rd.s - m) > 0.2) { coach('Stop right on a mark. Hold <b>Shift</b> to crawl.'); return; }
    if (m < 1 || m > 8.5) { coach('Stop on a mark from 1 cm to 8.5 cm.'); return; }
    if (R.state === 'fix') { if (Math.abs(m - it.d) > 0.01) { coach('Drive to the glowing mark: <b>' + B.howTo(it).slice(-1)[0].replace(/^Stop the truck on /, '').replace(/\.$/, '') + '</b>.'); return; } return scaleRight(it, true); }
    var j = B.judge(it, m); log(it, m, j);
    if (j.ok) return scaleRight(it, false);
    /* wrong: the snow at his mark blows off: bare road. The right mark glows. */
    R.ruler.gone[m] = true; W.fx('snowpuff', markXY(m).x, markXY(m).y, 14); snd('poof', 0.5);
    R.ruler.glow = it.d; miss(it, j, function () { R.state = 'fix'; coach('Drive to the glowing mark. Then hook up.'); });
  }
  function markXY(m, side) { var r = R.ruler, o = side == null ? SW / 2 - 6 : side; return { x: r.x0 + r.dx * m * CM + r.nx * o, y: r.y0 + r.dy * m * CM + r.ny * o }; }
  function scaleRight(it, practice) {
    var r = R.ruler, h = markXY(it.d, SW / 2 + 8); r.gone[it.d] = true; r.hydrant = h; r.glow = null; R.state = 'hose';
    W.fx('snowpuff', h.x, h.y, 18); snd('poof', 0.5); setTimeout(function () { snd('hose', 0.55); }, 300);
    if (!practice) right(it); else S.right($('#card'));
    R.hose = { t: 0 }; coach(''); actBtn('');
    later(3.2, function () { R.fire.power = 0; R.fire.out = true; W.fx('steam', R.fire.x, R.fire.y, 12); W.lit(R.fire.x, R.fire.y); snd('lights', 0.5); banner('Fire out!', it.place.replace(/^the /, 'The ') + ' is safe.'); });
    later(5.2, function () { R.hose = null; R.ruler = null; R.fire = null; R.k++; next(); });
  }
  /* Watch me: the truck drives itself to the corner side, then along the ruler, the steps on the screen one at a time */
  function watchScale(it) {
    var r = R.ruler, T = W.truck; T.x = r.x0 - r.dx * 60; T.y = r.y0 - r.dy * 60; T.h = Math.atan2(r.dy, r.dx); T.v = 0; W.cam.snap = true;
    var st = B.watch(it); R.state = 'model'; auto = { s: it.d, done: false };
    st.forEach(function (line, i) { later(0.4 + i * 2.6, function () { if (R.cur === it) coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(line)); say(line); }); });
    later(0.4 + st.length * 2.6 + 0.4, function () { auto.go = true; });
  }

  /* ===== DISTRICT 2: load by the ratio, deliver through the flood ===== */
  function callRatio(it) {
    var sh = R.shelters.filter(function (s) { return s !== R.lastShelter; }); R.shelter = sh[Math.floor(Math.random() * sh.length)]; R.lastShelter = R.shelter;
    R.loaded = false; R.target = { x: R.depot.x, y: R.depot.y, r: 46, label: 'Loading bay', decide: true };
    $('#scale').hidden = true;
    card(tag(it) + '<p class="cr-ask"><small>' + (it.k0 === 1 ? 'Each pallet holds' : it.k0 + ' pallets hold') + '</small><span class="cr-num">' + esc(it.recipe.replace(' : ', ' and ')) + '</span></p><p class="cr-q">For ' + esc(it.place) + ': ' + esc(it.q) + '</p>' + sayBtn(it.say));
    if (it.model) { var T = W.truck; T.x = R.depot.x - 10; T.y = R.depot.y; T.v = 0; W.cam.snap = true; later(0.8, function () { openLoad(it); }); }
    else coach('Drive to the <b>loading bay</b> (the yellow box).');
  }
  function openLoad(it) {
    R.panelOpen = true; R.state = 'panel'; actBtn(''); coach('');
    var cols = [{ p: it.k0, a: it.knowA, b: it.knowB }], typed = '', pn = $('#panel'), unitA = it.r.a, unitB = it.r.b;
    var shown = function () { return cols.map(function (c) { return c.p; }); };
    var draw = function () {
      var target = { p: '?', a: it.want === 'b' ? it.needA : '', b: it.want === 'a' ? it.needB : '' };
      pn.innerHTML = '<div class="cr-ptitle">Loading bay · ' + esc(it.place) + '</div><p class="cr-pq">' + esc(it.q) + '</p>' +
        '<table class="cr-table"><tr><th>pallets</th>' + cols.map(function (c) { return '<td>' + c.p + '</td>'; }).join('') + '<td class="need">?</td></tr>' +
        '<tr><th>' + esc(unitA) + '</th>' + cols.map(function (c) { return '<td>' + c.a + '</td>'; }).join('') + '<td class="need">' + (target.a === '' ? '<b>' + (it.want === 'a' ? esc(typed || '?') : '') + '</b>' : target.a) + '</td></tr>' +
        '<tr><th>' + esc(unitB) + '</th>' + cols.map(function (c) { return '<td>' + c.b + '</td>'; }).join('') + '<td class="need">' + (target.b === '' ? '<b>' + esc(typed || '?') + '</b>' : target.b) + '</td></tr></table>' +
        '<div class="cr-tools">' + (it.k0 > 1 && shown().indexOf(1) < 0 ? '<button class="cr-tool" id="one">Find 1 pallet (÷ ' + it.k0 + ')</button>' : '') +
        (cols.length < 6 ? '<button class="cr-tool" id="more">+ a column</button>' : '') + '</div>' +
        '<div class="cr-keypad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(function (k) { return '<button class="cr-key" data-k="' + k + '">' + k + '</button>'; }).join('') +
        '<button class="st-go cr-load" id="load"' + (typed ? '' : ' disabled') + '>Load ' + esc(typed || '') + ' ' + esc(it.unit) + '</button></div>';
      pn.hidden = false;
      pn.querySelectorAll('.cr-key').forEach(function (b) { b.onclick = function () { press(b.dataset.k); }; });
      var one = $('#one'); if (one) one.onclick = function () { cols.unshift({ p: 1, a: it.a, b: it.b }); snd('type', 0.4); draw(); };
      var mo = $('#more'); if (mo) mo.onclick = function () { var base = cols.filter(function (c) { return c.p === 1; })[0] || cols[0]; var mx = Math.max.apply(null, shown());
        var np = mx + base.p; cols.push({ p: np, a: base.a / base.p * np, b: base.b / base.p * np }); cols.sort(function (x, y) { return x.p - y.p; }); snd('type', 0.4); draw(); };
      $('#load').onclick = function () { load(); };
    };
    var press = function (k) { if (k === '⌫') typed = typed.slice(0, -1); else if (typed.length < 3) typed = (typed + k).replace(/^0+(?=\d)/, ''); snd('type', 0.3); draw(); };
    var load = function () { if (!typed) return; var v = +typed;
      if (R.state === 'fix') { if (v !== it.ans) { coach('Use the steps: <b>' + esc(B.howTo(it).slice(-1)[0]) + '</b>'); typed = ''; draw(); return; } return loaded(it, true); }
      var j = B.judge(it, v); log(it, v, j);
      if (j.ok) return loaded(it, false);
      typed = ''; draw(); miss(it, j, function () { R.state = 'fix'; coach('Type it again, then Load.'); draw(); });
    };
    R.panelKey = function (k) { if (/^[0-9]$/.test(k)) press(k); else if (k === 'Backspace') press('⌫'); else if (k === 'Enter') load(); };
    R.panelApi = { press: press, load: load, more: function () { var m = $('#more'); if (m) m.click(); }, one: function () { var o = $('#one'); if (o) o.click(); }, cols: cols };
    draw();
    if (it.model) { var st = B.watch(it); R.state = 'model';
      st.forEach(function (line, i) { later(0.3 + i * 2.6, function () { coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(line)); say(line); if (i === 0 && it.k0 > 1) R.panelApi.one(); }); });
      later(0.3 + st.length * 2.6, function () { String(it.ans).split('').forEach(function (c) { press(c); }); });
      later(0.9 + st.length * 2.6, function () { loaded(it, true); }); }
  }
  function loaded(it, practice) {
    var pn = $('#panel'); pn.hidden = true; R.panelOpen = false; R.panelKey = null; R.state = 'drive';
    if (!practice) right(it); else if (!it.model) S.right($('#card'));
    snd('crane', 0.5); var T = W.truck; T.cargo = 0; var n = it.k; R.crane = { t: 0, n: n }; R.loaded = 'loading'; R.target = null;
    for (var i = 0; i < n; i++) later(0.25 * i, function () { T.cargo++; snd('drop', 0.35); W.fx('dust', T.x, T.y, 3); });
    later(0.25 * n + 0.2, function () { R.loaded = true; R.crane = null; R.target = { x: R.shelter.x, y: R.shelter.y, r: 46, label: it.place.replace(/^the /, 'The ') };
      coach('Loaded! Drive to <b>' + esc(it.place) + '</b> (follow the arrow).'); });
  }
  function unload() {
    var it = R.cur, T = W.truck; if (Math.abs(T.v) > 14) { coach('Stop at the door first.'); return; }
    actBtn(''); R.state = 'unload'; R.target = null; coach('');
    var n = T.cargo; for (var i = 0; i < n; i++) later(0.18 * i, function () { T.cargo = Math.max(0, T.cargo - 1); snd('drop', 0.3); });
    later(0.18 * n + 0.2, function () { W.lit(R.shelter.x, R.shelter.y - 80); W.fx('confetti', R.shelter.x, R.shelter.y - 30, 40); snd('lights', 0.55);
      banner('Shelter ready!', it.ans + ' ' + it.unit + ' for ' + it.have + '.'); });
    later(0.18 * n + 2.4, function () { R.k++; next(); });
  }

  /* ===== DISTRICT 3: the fastest road, then the pump ===== */
  function callRoad(it) {
    var T = W.truck, best = null;
    for (var i = 1; i < CW.NX; i++) for (var j = 1; j < CW.NY - 1; j++) { var dd = Math.hypot(T.x - i * P, T.y - j * P); if (dd < 200 || (R.lastFork && R.lastFork.i === i && R.lastFork.j === j)) continue;
      var sc = Math.abs(dd - 450) + Math.random() * 100; if (!best || sc < best.sc) best = { i: i, j: j, sc: sc }; }
    R.lastFork = best; R.fork = { x: best.i * P, y: best.j * P, i: best.i, j: best.j, exits: null, chosen: null };
    R.target = { x: R.fork.x, y: R.fork.y, r: 70, label: 'The corner', decide: true };
    $('#scale').hidden = true; W.truck.slow = 0;
    card(tag(it) + '<p class="cr-q">Three flooded roads to ' + esc(it.place) + '. ' + esc(it.ask) + '</p><div class="cr-roads">' +
      it.roads.map(function (r, k) { return '<div class="cr-road" data-k="' + k + '"><b>' + esc(r.name) + '</b><span>' + r.m + ' m in ' + r.min + ' min</span></div>'; }).join('') + '</div>' + sayBtn(it.say));
    if (it.together) coach('<b>Together:</b> ' + esc(B.howTo(it)[0]));
    else coach('Drive to the corner. The roads are marked there.');
    if (it.model) { R.state = 'model'; var F = R.fork; T.x = F.x; T.y = F.y - 200; T.h = Math.PI / 2; T.v = 0; W.cam.snap = true; armFork(); var st = B.watch(it);
      st.forEach(function (line, k) { later(0.3 + k * 2.8, function () { coach('<b>Watch me. ' + (k + 1) + ' of ' + st.length + ':</b> ' + esc(line)); say(line); }); });
      later(0.3 + st.length * 2.8, function () { var ex = R.fork.exits[it.ans]; auto = { pts: [{ x: F.x, y: F.y }, { x: F.x + ex.d[0] * 160, y: F.y + ex.d[1] * 160 }], go: true }; }); }
  }
  /* the exits: left, straight, right as he comes in (the roads are dealt to them, so the answer is left, middle or right evenly) */
  function armFork() {
    var F = R.fork, T = W.truck, dx = T.x - F.x, dy = T.y - F.y, from = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
    var fwd = [-from[0], -from[1]], left = [fwd[1], -fwd[0]], rightD = [-fwd[1], fwd[0]];
    F.exits = [left, fwd, rightD].map(function (d, k) { return { d: d, side: ['left', 'straight', 'right'][k] }; });
    F.from = from;
    var cards = document.querySelectorAll('.cr-road'); cards.forEach(function (c, k) { var e = c.querySelector('em') || document.createElement('em'); e.textContent = F.exits[k].side; c.appendChild(e); });
  }
  function forkCheck() {
    var F = R.fork, T = W.truck, it = R.cur; if (!F || F.chosen != null) return;
    var dx = T.x - F.x, dy = T.y - F.y;
    if (!F.exits) { if (Math.hypot(dx, dy) < 190) { armFork(); coach('Steer into the fastest road.'); W.truck.slow = 110; } return; }
    for (var k = 0; k < 3; k++) { var e = F.exits[k]; var along = dx * e.d[0] + dy * e.d[1], side = Math.abs(dx * e.d[1] - dy * e.d[0]);
      if (along > SW / 2 + 30 && side < SW / 2 + 6) return choose(k); }
  }
  function choose(k) {
    var F = R.fork, it = R.cur; F.chosen = k; W.truck.slow = 0; R.target = null;
    var ex = F.exits[k], ni = clamp(F.i + ex.d[0] * 2, 0, CW.NX), nj = clamp(F.j + ex.d[1] * 2, 0, CW.NY);
    var site = { x: ni * P + (ex.d[1] ? 70 : 0), y: nj * P + (ex.d[0] ? 70 : 0) };
    if (it.model || R.state === 'model') { auto = null; R.state = 'drive'; S.right($('#card')); siteGo(it, site, true); return; }
    var j = B.judge(it, k); log(it, k, j);
    if (j.ok) { right(it); snd('horn', 0.4); banner('Clear road!', it.best.name + ': ' + it.best.rate + ' m a minute.'); siteGo(it, site, true); return; }
    /* wrong: deep water the whole way; the miss bar names the slip */
    W.truck.slow = 62; R.deep = true; snd('splash', 0.5);
    miss(it, j, function () { siteGo(it, site, false); });
  }
  function siteGo(it, site, clear) {
    R.site = site; R.deep = !clear; if (!clear) W.water = [{ x: Math.min(W.truck.x, site.x) - 60, y: Math.min(W.truck.y, site.y) - 60, w: Math.abs(site.x - W.truck.x) + 120, h: Math.abs(site.y - W.truck.y) + 120, deep: 2 }];
    else W.water = [];
    R.fork.done = true; R.state = 'drive'; R.toPump = true;
    R.k++; next();
    if (R.cur && R.cur.kind === 'pump') coach(clear ? 'Clear road! Drive to the <b>pump</b> (follow the arrow).' : 'Deep water: slow going. Drive to the <b>pump</b>.');
  }
  function callPump(it) {
    /* the pump call starts when he reaches the cellar (the road call set R.site) */
    if (!R.site) { var T = W.truck, si = clamp(Math.round(T.x / P), 0, CW.NX - 1), sj = clamp(Math.round(T.y / P), 0, CW.NY); R.site = { x: si * P + 90, y: sj * P }; }
    R.target = { x: R.site.x, y: R.site.y, r: 50, label: 'The pump', decide: true }; R.pump = { level: 1, gal: it.gal };
    card(tag(it) + '<p class="cr-ask"><span class="cr-num">' + esc(it.q) + '</span></p><p class="cr-q">' + esc(it.place.replace(/^the /, 'The ')) + ' is flooded. ' + esc(it.ask) + '</p>' + sayBtn(it.say));
    if (it.together) coach('<b>Together:</b> ' + esc(B.howTo(it)[0]) + ' Now you finish.');
    else coach('Park at the <b>pump</b> (follow the arrow).');
    if (it.model) { var T2 = W.truck; T2.x = R.site.x - 40; T2.y = R.site.y; T2.v = 0; later(0.8, function () { openPump(it); }); }
  }
  function openPump(it) {
    R.panelOpen = true; R.state = R.state === 'fix' ? 'fix' : (it.model ? 'model' : 'panel'); actBtn(''); var pn = $('#panel'), mins = 0;
    var draw = function () {
      pn.innerHTML = '<div class="cr-ptitle">The pump · ' + esc(it.place) + '</div>' +
        '<p class="cr-pq">' + it.g0 + ' gallons in ' + it.t0 + ' min. The cellar: <b>' + it.gal + ' gallons</b>.</p>' +
        '<div class="cr-dial"><button class="cr-key" id="dm" aria-label="One minute less">−</button><div class="cr-time"><b>' + mins + '</b><span>minutes</span></div><button class="cr-key" id="dp" aria-label="One minute more">+</button></div>' +
        '<div class="cr-keypad small">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(function (k) { return '<button class="cr-key" data-k="' + k + '">' + k + '</button>'; }).join('') +
        '<button class="st-go cr-load" id="start"' + (mins ? '' : ' disabled') + '>Start the pump</button></div>';
      pn.hidden = false;
      $('#dm').onclick = function () { mins = Math.max(0, mins - 1); snd('type', 0.3); draw(); };
      $('#dp').onclick = function () { mins = Math.min(30, mins + 1); snd('type', 0.3); draw(); };
      pn.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { press(b.dataset.k); }; });
      $('#start').onclick = function () { start(); };
    };
    var press = function (k) { if (k === '⌫') mins = Math.floor(mins / 10); else mins = Math.min(30, +(String(mins === 0 ? '' : mins) + k)); snd('type', 0.3); draw(); };
    var start = function () { if (!mins) return; pn.hidden = true; R.panelOpen = false; R.panelKey = null; runPump(it, mins); };
    R.panelKey = function (k) { if (/^[0-9]$/.test(k)) press(k); else if (k === 'Backspace') press('⌫'); else if (k === 'Enter') start(); else if (k === 'ArrowUp' || k === '+') $('#dp').click(); else if (k === 'ArrowDown' || k === '-') $('#dm').click(); };
    R.panelApi = { press: press, start: start, set: function (v) { mins = v; draw(); } };
    draw();
    if (it.model) { var st = B.watch(it); st.forEach(function (line, i) { later(0.3 + i * 2.6, function () { coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(line)); say(line); }); });
      later(0.3 + st.length * 2.6, function () { R.panelApi.set(it.ans); }); later(0.9 + st.length * 2.6, function () { start(); }); }
  }
  /* the water drains minute by minute; the clock runs fast; the answer shows itself in the cellar */
  function runPump(it, mins) {
    var fix = R.state === 'fix', model = it.model; R.state = 'pumping'; snd('pump', 0.5); coach('');
    var j = (fix || model) ? { ok: mins === it.ans } : B.judge(it, mins); if (!fix && !model) log(it, mins, j);
    R.pump = { level: 1, gal: it.gal, run: 0, mins: mins, rate: it.rate, left: it.gal };
    var step = 0.45;
    for (var m = 1; m <= mins; m++) (function (m) { later(step * m, function () { R.pump.run = m; R.pump.left = Math.max(0, it.gal - it.rate * m); R.pump.level = R.pump.left / it.gal; if (R.pump.left === 0 && m > it.ans) R.pump.dry = true; W.fx('splash', R.site.x, R.site.y, 4); }); })(m);
    later(step * mins + 0.5, function () {
      if (j.ok || (fix && mins === it.ans)) { if (fix || model) { if (!model) S.right($('#card')); } else right(it);
        W.lit(R.site.x, R.site.y); W.fx('confetti', R.site.x, R.site.y, 36); snd('lights', 0.5); banner('Dry!', it.gal + ' gallons out in ' + it.ans + ' minutes.');
        later(2.2, function () { R.site = null; R.pump = null; R.k++; next(); }); return; }
      if (fix) { coach('Use the steps: <b>' + esc(B.howTo(it)[1]) + '</b> Set it again.'); R.pump = { level: 1, gal: it.gal }; R.state = 'fix'; openPump(it); return; }
      miss(it, j, function () { R.pump = { level: 1, gal: it.gal }; R.state = 'fix'; openPump(it); coach('Set the timer again.'); });
    });
  }

  /* ---------- right and wrong (the server pays; the jar only shows what it paid) ---------- */
  function right(it) {
    if (it.paidOnce) return; it.paidOnce = true;   /* one answer per call counts and pays, whatever he presses after */
    S.right($('#card'), { what: it.kind === 'scale' ? 'the hydrant' : it.kind === 'ratio' ? 'the load' : it.kind === 'road' ? 'the road' : 'the pump' });
    var first = !it.tries && !it.model && !it.together;
    if (first) { R.first++; R.legFirst[R.leg]++; if (R.charges < 3) { R.charges++; } }
    if (!it.model && !it.together) R.alone++;
    hud(); K.music.level(S.streak);
  }
  function log(it, v, j) { if (it.logged && j.ok) return; if (j.ok) it.logged = true; R.log.push({ kind: it.kind, ans: it.ans, v: v, ok: j.ok, slip: j.slip || '', first: !it.tries, model: !!it.model, together: !!it.together, t: Math.round((R.gt - R.tq) * 10) / 10 }); }
  function miss(it, j, onGo) {
    R.misses++; it.tries++; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1; R.state = 'miss'; actBtn('');
    if (!it.model && !it.together) { S.wrong($('#card')); if (it.tries === 1) R.retry.push(Object.assign({}, it, { tries: 1, again: true })); }
    var how = function (h) { var pn = document.createElement('div'); pn.className = 'cr-how'; pn.innerHTML = '<b>How to do it</b><ol>' + B.howTo(it).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><button class="st-go" id="howok">Got it</button>';
      ui.appendChild(pn); say(B.howTo(it).join(' ')); $('#howok').onclick = function () { pn.remove(); h.close(false); }; };
    var go = function () { if (R.state === 'miss') R.state = 'drive'; onGo && onGo(); hud(); };
    if (K.sameTwice(j.slip, { skill: SKILL, line: j.why, onBack: function () { go(); }, fallback: function (done) { how({ close: function () { done(); } }); } })) return;
    K.miss({ line: j.why, host: $('.cr-run'), howTo: how, onGo: go, at: R.panelOpen ? 'top' : undefined });
  }

  /* ---------- the district done: its lights come back ---------- */
  function legDone() {
    var n = R.leg; R.state = 'legdone'; actBtn(''); coach(''); R.target = null; W.powerOut = false; W.dayFade = 0.55;
    W.lots.forEach(function (L) { L.lit = Math.random() < 0.6; });
    var lights = store.get('lights', {}); if (R.legFirst[n] >= 3) { lights[R.M.id + n] = true; store.set('lights', lights); }
    var gear = store.get('gear', {});
    if (n === 0 && R.legFirst[0] >= 4 && !gear.wheels) { gear.wheels = true; store.set('gear', gear); }
    store.set('gear', gear);
    snd('lights', 0.6); W.fx('confetti', W.truck.x, W.truck.y, 60);
    banner('The lights are back on!', LEGS[n].name + ' is safe.');
    later(3, function () { if (n < 2) startLeg(n + 1); else finish(); });
  }
  function finish() {
    R.state = 'done'; K.music.play('game-music-city'); actBtn('');
    var stars = R.first >= 10 ? 3 : R.first >= 7 ? 2 : 1, best = store.get('best', {}); if (stars > (best[R.M.id] || 0)) { best[R.M.id] = stars; store.set('best', best); }
    var gear = store.get('gear', {}); gear.ladder = true; if (R.M.id === 'C' && stars === 3) gear.gold = true; store.set('gear', gear);
    W.truck.ladder = true; W.truck.gold = !!gear.gold;
    var fin = S.finish(stars);
    K.payoff({ bg: PIC.end, alt: 'A neighbourhood street at sunset, the storm over', line: stars === 3 ? 'The whole city is safe. All 3 stars!' : 'The city is safe. Well driven!', stars: stars, go: 'Next',
      onDone: function () {
        ui.innerHTML = '<div class="cr-title"><div class="cr-tcard cr-end"><h1>Shift done</h1>' + fin +
          '<p class="cr-log">Right the first time: <b>' + R.first + '</b> of ' + R.total + '. ' + (gear.gold ? 'Your truck has the gold stripe.' : 'You earned the ladder for your truck.') + '</p>' +
          '<button class="st-go" id="back">Back to the lesson</button><button class="cr-again" id="again">Drive again</button></div></div>';
        $('#back').onclick = function () { K.hush(); window.parent.postMessage('half-done', location.origin); };
        $('#again').onclick = function () { title(); };
        if (!K.fromLesson && window.parent === window) $('#back').textContent = 'Back to the city map';
        if (!K.fromLesson && window.parent === window) $('#back').onclick = function () { title(); };
      } });
  }

  /* ---------- the action button: one word for what he can do here ---------- */
  function actNow() {
    if (!R || paused || R.panelOpen || R.state === 'miss' || R.state === 'model' || R.state === 'done' || R.state === 'legdone' || R.state === 'hose' || R.state === 'unload' || R.state === 'pumping') return '';
    var it = R.cur, T = W.truck; if (!it) return '';
    if (it.kind === 'scale') { var rd = rulerRead(); return rd && rd.on ? 'Hook up' : ''; }
    if (it.kind === 'ratio') { if (R.crane) return ''; if (!R.loaded && Math.hypot(T.x - R.depot.x, T.y - R.depot.y) < 52) return 'Load'; if (R.loaded && Math.hypot(T.x - R.shelter.x, T.y - R.shelter.y) < 52) return 'Unload'; return ''; }
    if (it.kind === 'pump' && R.site && Math.hypot(T.x - R.site.x, T.y - R.site.y) < 56) return 'Pump';
    return '';
  }
  function act() {
    var a = actNow(); if (!a) return; snd('click', 0.35);
    if (a === 'Hook up') hookUp();
    else if (a === 'Load') { if (Math.abs(W.truck.v) > 14) { coach('Stop in the yellow box first.'); return; } W.truck.v = 0; openLoad(R.cur); }
    else if (a === 'Unload') unload();
    else if (a === 'Pump') { if (Math.abs(W.truck.v) > 14) { coach('Stop at the pump first.'); return; } W.truck.v = 0; openPump(R.cur); }
  }
  function boost() { if (!R || R.charges <= 0 || W.truck.boost > 0) return; if (nearDecision()) { coach('No siren here: this is a place to think.'); return; }
    R.charges--; W.truck.boost = 2.4; snd('boost', 0.5); W.fx('spark', W.truck.x, W.truck.y, 30); hud(); }

  /* ---------- pause ---------- */
  function pause(on) {
    if (!R || R.state === 'done') return; paused = on; K.hush();
    var p = $('#pausecard'); if (p) p.remove();
    if (on) { var d = document.createElement('div'); d.id = 'pausecard'; d.className = 'cr-pausecard'; d.innerHTML = '<div><h2>Paused</h2><p>Take your time.</p><button class="st-go" id="resume">Keep driving</button><button class="cr-again" id="quit">The city map</button></div>'; ui.appendChild(d);
      $('#resume').onclick = function () { pause(false); }; $('#quit').onclick = function () { pause(false); title(); }; }
  }

  /* ---------- input ---------- */
  var CODES = { left: ['ArrowLeft', 'KeyA'], right: ['ArrowRight', 'KeyD'], gas: ['ArrowUp', 'KeyW', 'Space'], brake: ['ArrowDown', 'KeyS'], crawl: ['ShiftLeft', 'ShiftRight'] };
  addEventListener('keydown', function (e) {
    if (R && R.panelOpen && R.panelKey && !paused) { if (/^(Digit|Numpad)\d$/.test(e.code) || e.key === 'Backspace' || e.key === 'Enter' || (R.cur && R.cur.kind === 'pump' && /^(ArrowUp|ArrowDown)$/.test(e.key))) { R.panelKey(/^(Digit|Numpad)(\d)$/.test(e.code) ? e.code.slice(-1) : e.key); e.preventDefault(); return; } }
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.state !== 'done') { pause(!paused); e.preventDefault(); } return; }
    if (paused) return;
    if (e.code === 'KeyH' || e.code === 'Enter' || e.code === 'NumpadEnter') { if (!document.querySelector('.gk-miss,.cr-how,.gk-pay,.gk-open')) { act(); e.preventDefault(); } return; }
    if (e.code === 'KeyT') { boost(); return; }
    keys[e.code] = true; if (/^Arrow|Space/.test(e.code)) e.preventDefault();
  });
  addEventListener('keyup', function (e) { keys[e.code] = false; });
  addEventListener('blur', function () { for (var k in keys) keys[k] = false; });
  function wirePad() {
    var hold = function (id, k) { var b = $(id); if (!b) return; var on = function (e) { e.preventDefault(); touch[k] = true; b.classList.add('on'); }, off = function () { touch[k] = false; b.classList.remove('on'); };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); };
    hold('#bl', 'left'); hold('#br', 'right'); hold('#bg', 'gas'); hold('#bb', 'brake');
    var bt = $('#bt'); if (bt) bt.onclick = boost;
  }
  function input() {
    var I = {}; Object.keys(CODES).forEach(function (k) { I[k] = CODES[k].some(function (c) { return keys[c]; }) || !!touch[k]; });
    if (R && (R.panelOpen || R.state === 'miss' || R.state === 'hose' || R.state === 'unload' || R.state === 'pumping' || R.state === 'legdone' || R.state === 'done')) I.lock = true;
    if (auto && R && R.state === 'model') {   /* Watch me: the truck drives itself */
      I = { lock: false };
      var T = W.truck;
      if (auto.s != null && auto.go) { var rd = rulerRead(), gap = auto.s - rd.s;
        if (gap > 0.06) { I.gas = true; I.crawl = gap <= 0.9; if (gap < 0.3 && T.v > 30) { I.gas = false; I.brake = true; } }
        else if (T.v > 3) I.brake = true; else if (!auto.done) { auto.done = true; T.v = 0; scaleRight(R.cur, true); } }
      if (auto.pts && auto.go) { var p = auto.pts[0]; if (p) { var a = Math.atan2(p.y - T.y, p.x - T.x), da = Math.atan2(Math.sin(a - T.h), Math.cos(a - T.h)); I.left = da < -0.06; I.right = da > 0.06; I.gas = T.v < 90; if (Math.hypot(p.x - T.x, p.y - T.y) < 30) auto.pts.shift(); } }
    }
    return I;
  }

  /* ---------- the frame ---------- */
  function step(dt) {
    if (!R || paused) { W.update(0, {}); return; }
    R.gt += dt;
    for (var i = R.wait.length - 1; i >= 0; i--) if (R.wait[i].at <= R.gt) { var f = R.wait[i].f; R.wait.splice(i, 1); f(); }
    var I = input(); W.update(dt, I);
    var it = R.cur, T = W.truck;
    if (it && it.kind === 'scale' && R.ruler) { var rd = rulerRead(); R.ruler.on = rd.on; R.ruler.read = rd.s;
      var el = $('#read'); if (el) { el.hidden = !rd.on; if (rd.on) el.innerHTML = '<b>' + (Math.round(clamp(rd.s, 0, 9) * 10) / 10).toFixed(1) + '</b><span>cm from the corner</span>'; }
      if (rd.on && R.target && R.target.label === 'The corner') R.target = null;
      W.zoom = rd.on ? Math.min(1, (innerHeight - 40) / (W.cam.base * 11.5 * CM)) : 1; }
    else { W.zoom = 1; var el2 = $('#read'); if (el2) el2.hidden = true; }
    if (R.fork && !R.fork.done) forkCheck();
    if (R.fire && !R.fire.out && Math.random() < dt * 22) { W.fx('flame', R.fire.x + (Math.random() - 0.5) * 30, R.fire.y + (Math.random() - 0.5) * 20, 1); if (Math.random() < 0.4) W.fx('smoke', R.fire.x, R.fire.y - 10, 1); }
    if (R.hose && R.ruler && R.ruler.hydrant) { R.hose.t += dt; for (var s = 0; s < 3; s++) W.spray(T.x, T.y, R.fire.x, R.fire.y); }
    if (R.toPump && R.site && it && it.kind === 'pump' && Math.hypot(T.x - R.site.x, T.y - R.site.y) < 200) { R.toPump = false; W.truck.slow = 0; }
    var a = actNow(); actBtn(a);
    if (T.boost <= 0 && $('#sir em')) hud();
    if (R.state === 'drive' && Math.abs(T.v) < 2 && !a) R.idle += dt; else R.idle = 0;
    if (R.idle > 25 && R.target) { R.idle = 0; coach('Follow the yellow arrow to <b>' + esc(R.target.label) + '</b>.'); }
    setLoop(LEGS[R.leg].loop, W.calm ? 0 : 0.18); if (R.leg !== 1) setLoop('sfx-rain', 0); if (R.leg !== 0) setLoop('game-sfx-wind', 0); if (R.leg !== 2) setLoop('game-sfx-water', 0);
    if (it && it.kind === 'scale' && R.scaleZ !== W.cam.z) { R.scaleZ = W.cam.z; drawScaleCard(it); }
  }
  /* ---------- the game's own drawings on the city ---------- */
  W.drawUnder = function (g) {
    if (!R) return;
    if (R.ruler) { var r = R.ruler; g.save();
      var len = 9 * CM, o = SW / 2 - 6, ax = r.x0 + r.nx * o, ay = r.y0 + r.ny * o;
      g.strokeStyle = 'rgba(255,240,180,.95)'; g.lineWidth = 4; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + r.dx * len, ay + r.dy * len); g.stroke();
      for (var m = 0; m <= 9; m += 0.5) { var p = markXY(m), big = m % 1 === 0, L = big ? 14 : 8;
        g.strokeStyle = big ? '#fff6c8' : 'rgba(255,246,200,.7)'; g.lineWidth = big ? 3 : 2; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - r.nx * L, p.y - r.ny * L); g.stroke();
        if (big) { g.save(); g.translate(p.x - r.nx * 26, p.y - r.ny * 26); g.fillStyle = 'rgba(10,16,34,.75)'; g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill(); g.fillStyle = '#fff6c8'; g.font = 'bold 16px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(m), 0, 1); g.restore(); } }
      var c = markXY(-0.4); g.fillStyle = '#ffd54a'; g.font = 'bold 12px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('0 = corner', c.x - r.nx * 26, c.y - r.ny * 26 - 16);
      /* the snow drifts on the curb (the hydrant is under one) */
      r.drifts.forEach(function (m) { if (r.gone[m]) return; var q = markXY(m, SW / 2 + 8); var gl = r.glow != null && Math.abs(r.glow - m) < 0.01;
        g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(q.x + 3, q.y + 4, 15, 10, 0, 0, 7); g.fill();
        var gr = g.createRadialGradient(q.x - 4, q.y - 4, 2, q.x, q.y, 16); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#b9c8d8'); g.fillStyle = gr; g.beginPath(); g.ellipse(q.x, q.y, 15, 11, 0, 0, 7); g.fill();
        if (gl) { g.strokeStyle = 'rgba(255,214,70,' + (0.6 + 0.4 * Math.sin(W.t * 6)) + ')'; g.lineWidth = 4; g.beginPath(); g.arc(q.x, q.y, 22, 0, 7); g.stroke(); } });
      if (r.hydrant) { var h = r.hydrant; g.fillStyle = '#d63031'; g.beginPath(); g.arc(h.x, h.y, 7, 0, 7); g.fill(); g.fillStyle = '#ffeaa7'; g.beginPath(); g.arc(h.x, h.y, 3, 0, 7); g.fill(); }
      /* the reading needle under the truck */
      if (r.on) { var tp = markXY(clamp(r.read, 0, 9)); g.fillStyle = '#ffd54a'; g.beginPath(); g.moveTo(tp.x, tp.y); g.lineTo(tp.x - r.nx * 12 + r.dx * 6, tp.y - r.ny * 12 + r.dy * 6); g.lineTo(tp.x - r.nx * 12 - r.dx * 6, tp.y - r.ny * 12 - r.dy * 6); g.fill(); }
      g.restore(); }
    if (R.depot) { var dp = R.depot, b = dp.b;   /* the warehouse, its roof, the crane over the bay */
      g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(b.x + 30, b.y + 30, b.w - 44, b.h - 44);
      g.fillStyle = '#7f8c8d'; g.fillRect(b.x + 22, b.y + 22, b.w - 44, b.h - 44);
      g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2; for (var x = b.x + 34; x < b.x + b.w - 26; x += 18) { g.beginPath(); g.moveTo(x, b.y + 24); g.lineTo(x, b.y + b.h - 24); g.stroke(); }
      for (var k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#c8a06a' : '#a97c45'; g.fillRect(b.x + 40 + (k % 3) * 40, b.y + 40 + Math.floor(k / 3) * 34, 30, 26); }
      g.strokeStyle = '#ffd54a'; g.lineWidth = 3; g.setLineDash([8, 6]); g.strokeRect(dp.x - 34, dp.y - 24, 68, 48); g.setLineDash([]);
      g.fillStyle = '#f1c40f'; g.fillRect(dp.x - 4, b.y + 6, 8, 40); g.fillRect(dp.x - 30, dp.y - 30 + (R.crane ? Math.sin(R.gt * 8) * 6 : 0), 60, 6); }
    if (R.shelters && R.cur && R.cur.kind === 'ratio' && R.shelter) { var sh = R.shelter; g.fillStyle = '#2ecc71'; g.globalAlpha = 0.85; g.fillRect(sh.x - 26, sh.b.y + sh.b.h - 26, 52, 22); g.globalAlpha = 1; g.fillStyle = '#fff'; g.font = 'bold 12px system-ui'; g.textAlign = 'center'; g.fillText('SHELTER', sh.x, sh.b.y + sh.b.h - 11); }
    if (R.site && R.pump) { var st = R.site; g.fillStyle = 'rgba(40,110,170,' + (0.25 + 0.55 * R.pump.level) + ')'; g.beginPath(); g.ellipse(st.x, st.y, 30 + 60 * R.pump.level, 18 + 30 * R.pump.level, 0, 0, 7); g.fill();
      g.fillStyle = '#e67e22'; g.fillRect(st.x - 10, st.y - 10, 20, 20); g.fillStyle = '#2c3e50'; g.fillRect(st.x - 4, st.y - 4, 8, 8); }
    if (R.fork && R.fork.exits && !R.fork.done) { var F = R.fork, it = R.cur;
      F.exits.forEach(function (e, k) { var road = it.roads[k], sx = F.x + e.d[0] * (SW / 2 + 112), sy = F.y + e.d[1] * (SW / 2 + 70);
        g.save(); g.translate(sx, sy); g.fillStyle = 'rgba(10,16,34,.9)'; g.strokeStyle = '#ffd54a'; g.lineWidth = 2; g.beginPath(); g.rect(-62, -22, 124, 44); g.fill(); g.stroke();
        g.fillStyle = '#ffffff'; g.font = 'bold 13px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(road.name, 0, -9);
        g.fillStyle = '#ffd54a'; g.font = 'bold 14px system-ui,sans-serif'; g.fillText(road.m + ' m in ' + road.min + ' min', 0, 10); g.restore(); }); }
  };
  W.drawMid = function (g) {
    if (!R) return;
    if (R.fire && !R.fire.out) { var f = R.fire; g.fillStyle = 'rgba(255,120,30,.25)'; g.beginPath(); g.arc(f.x, f.y, 34, 0, 7); g.fill(); }
    if (R.hose && R.ruler && R.ruler.hydrant) { var T = W.truck, h = R.ruler.hydrant; g.strokeStyle = '#f5f5dc'; g.lineWidth = 3; g.beginPath(); g.moveTo(h.x, h.y); g.quadraticCurveTo((h.x + T.x) / 2 + 10, (h.y + T.y) / 2 + 10, T.x, T.y); g.stroke(); }
  };
  W.drawOver = function (g) {
    if (!R || !R.target) return; var t = R.target, k = 0.5 + 0.5 * Math.sin(W.t * 4);
    g.strokeStyle = 'rgba(255,214,70,' + (0.5 + 0.5 * k) + ')'; g.lineWidth = 4; g.beginPath(); g.arc(t.x, t.y, t.r * (0.8 + 0.2 * k), 0, 7); g.stroke();
  };
  W.drawScreen = function (g, w, h) {
    if (!R || !R.target || paused) return; var t = R.target, T = W.truck, p = W.toScreen(t.x, t.y), q = W.toScreen(T.x, T.y);
    var a = Math.atan2(p.y - q.y, p.x - q.x), d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 70) return;
    var ax = q.x + Math.cos(a) * 58, ay = q.y + Math.sin(a) * 58;
    g.save(); g.translate(ax, ay); g.rotate(a); g.fillStyle = '#ffd54a'; g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(18, 0); g.lineTo(-8, -12); g.lineTo(-3, 0); g.lineTo(-8, 12); g.closePath(); g.fill(); g.stroke(); g.restore();
  };
  W.extraLights = [];
  function lightsNow() { var L = []; if (!R) return L;
    if (R.fire && !R.fire.out) L.push({ x: R.fire.x, y: R.fire.y, r: 150, a: 0.95, c: 'rgba(255,140,40,' + (0.35 + Math.random() * 0.1) + ')' });
    if (R.ruler) { var r = R.ruler; for (var m = 0; m <= 9; m += 3) { var p = markXY(m); L.push({ x: p.x, y: p.y, r: 60, a: 0.5 }); } if (r.glow != null) { var gq = markXY(r.glow, SW / 2 + 8); L.push({ x: gq.x, y: gq.y, r: 70, a: 0.9, c: 'rgba(255,214,70,.4)' }); } }
    if (R.depot) L.push({ x: R.depot.x, y: R.depot.y, r: 110, a: 0.85, c: 'rgba(255,220,140,.15)' });
    if (R.shelter && R.cur && R.cur.kind === 'ratio') L.push({ x: R.shelter.x, y: R.shelter.y, r: 90, a: 0.8, c: 'rgba(120,255,160,.15)' });
    if (R.fork && R.fork.exits && !R.fork.done) L.push({ x: R.fork.x, y: R.fork.y, r: 200, a: 0.85 });
    if (R.site) L.push({ x: R.site.x, y: R.site.y, r: 110, a: 0.85, c: 'rgba(255,170,80,.12)' });
    return L; }
  function frame(t) {
    var dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    if (!window.__crManual) step(dt);
    W.extraLights = lightsNow(); W.render();
    requestAnimationFrame(frame);
  }

  /* ---------- for the tests (v2/tests/city.js): read the state, step the clock, press a key ---------- */
  window.__city = { W: W, B: B, get R() { return R; }, step: function (s) { var n = Math.round(s / 0.05); for (var i = 0; i < n; i++) step(0.05); },
    state: function () { if (!R) return null; var T = W.truck, rd = R.ruler ? rulerRead() : null; return { leg: R.leg, k: R.k, state: R.state, cur: R.cur, x: T.x, y: T.y, h: T.h, v: T.v, slow: T.slow, cargo: T.cargo,
      target: R.target, read: rd, fork: R.fork, site: R.site, depot: R.depot, shelter: R.shelter, act: actNow(), first: R.first, asked: R.asked, misses: R.misses, charges: R.charges, panel: R.panelOpen, log: R.log, paused: paused, boost: T.boost }; },
    keys: keys, act: act, pause: pause, panel: function () { return R && R.panelApi; }, markXY: function (m) { return markXY(m); }, title: title };
  S.mount({ grower: { label: 'Rescues', slots: 12 }, key: 'city' });
  title(); requestAnimationFrame(frame);
})();
