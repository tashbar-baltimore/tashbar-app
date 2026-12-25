/* v2/app/games/harbour/game.js: THE HARBOUR PILOT (2.0, seat M6), the decimals game. Design: docs/v2-all/pieces/harbour.md.
   STORY: it is Friday. The shul's boat waits at the foot of the canal locks, and the shul is at the top of the hill. He is the pilot:
   every lock he fills to its mark lifts the boat one step up the hill, and the painted harbour climbs with him to the shul before Shabbos.
   THE SKILL IS THE ACTION (GREAT-GAMES 10): a decimal is a height. He FILLS the lock to the mark (drags the water, or lifts it a tenth,
   a hundredth, a thousandth at a time: the place values are the buttons), he READS the gauge, he LOADS and LETS OUT water (adding and
   taking away are heights), and at the docks he works the price on the pad (the lessons' own check form). The gauge is the lesson's model:
   big marks are tenths, small marks hundredths, and the lens shows the next place down.
   A MISS: the water stays where he put it, the right mark glows gold on the gauge, the boat bumps the gate, and one plain line says why.
   He sets it right before the gate opens. The same mistake twice opens the teaching again (and, from a lesson, offers the way back to it).
   PICTURES (all from art/): /pics/game-harbour-title.webp /pics/game-harbour-title-winter.webp /pics/game-harbour-title-storm.webp
   /pics/game-harbour-pilot-front.webp /pics/game-harbour-pilot-back.webp /pics/game-harbour-keeper.webp /pics/game-harbour-men-group.webp
   /pics/game-harbour-boy-rope.webp /pics/game-harbour-docker.webp /pics/game-harbour-shul-front.webp /pics/game-wt-workboat.webp
   /pics/game-harbour-tex-limestone.webp /pics/game-tex-planks.webp /pics/game-tex-water.webp /pics/game-harbour-tex-paving.webp
   /pics/game-harbour-gull-up.webp /pics/game-harbour-gull-down.webp. Code draws only the water's movement and light, and the gauge (the math model).
   SOUND: /sounds/game-sfx-water.mp3 /sounds/game-sfx-gate.mp3 /sounds/game-sfx-horn.mp3 /sounds/sfx-bump-1.mp3 /sounds/game-sfx-soft-miss.mp3
   /sounds/sfx-splash-1.mp3 /sounds/sfx-bell-2.mp3 /sounds/game-jingle-chapter.mp3 /sounds/game-music-play.mp3 /sounds/game-music-boss.mp3.
   MONEY: the stage shows the server's rates as PREVIEW only; right or wrong: only HARBANK.judge says.
   THE HANDOFF (games/half.js): ?skill=<code>&from=lesson (or ?lv=T2) opens that lesson's level; the end card's gold button is "Back to the lesson". */
(function () {
  var B = window.HARBANK, H = window.HARHELP, S = window.STAGE, K = window.GKIT, FX = window.HBFX, CH = window.HBCHAN, $ = function (q) { return document.querySelector(q); };
  var PIC = { title: '/pics/game-harbour-title.webp', winter: '/pics/game-harbour-title-winter.webp', storm: '/pics/game-harbour-title-storm.webp',
    front: '/pics/game-harbour-pilot-front.webp', back: '/pics/game-harbour-pilot-back.webp', keeper: '/pics/game-harbour-keeper.webp',
    men: '/pics/game-harbour-men-group.webp', rope: '/pics/game-harbour-boy-rope.webp', docker: '/pics/game-harbour-docker.webp', shul: '/pics/game-harbour-shul-front.webp',
    boat: '/pics/game-wt-workboat.webp', stone: '/pics/game-harbour-tex-limestone.webp', planks: '/pics/game-tex-planks.webp', water: '/pics/game-tex-water.webp',
    granite: '/pics/game-harbour-tex-paving.webp', gullU: '/pics/game-harbour-gull-up.webp', gullD: '/pics/game-harbour-gull-down.webp' };
  /* each chapter's own painting of the harbour (the same town: day, snow, storm) and who works its quay */
  var PLACE = { c1: { bg: PIC.title, quay: PIC.keeper }, c2: { bg: PIC.title, quay: PIC.keeper }, c3: { bg: PIC.title, quay: PIC.docker }, c4: { bg: PIC.title, quay: PIC.docker },
    c5: { bg: PIC.title, quay: PIC.rope }, c6: { bg: PIC.winter, quay: PIC.keeper }, c7: { bg: PIC.storm, quay: PIC.rope } };
  var CHLINE = { c1: 'The low locks. Fill each one to its mark.', c2: 'The scale house. Marks to the thousandth!', c3: 'The cargo quay. Load the boat, and let water out.',
    c4: 'The crane docks. Work out each price.', c5: 'The market quay. Count the places.', c6: 'Snow on the locks. The gauge reads in percent.', c7: 'A storm on the channel. Top divided by bottom.' };
  var RUN = 12, PASS = 10;
  /* G-HARBOUR 12-24 (Meir 00:39): one plain line under every question says exactly what to do next */
  var MISSION = { fill: 'Raise the water to it, then open the gate.', read: 'Type what the gauge reads, then Check.', pad: 'Type the number, then open the gate.', pick: 'Tap one, or press its number.' };
  var Q = new URLSearchParams(location.search), FROM = Q.get('from') === 'lesson';
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var P = { lv: {} }; try { P = JSON.parse(localStorage.getItem('hb-prog') || '{"lv":{}}'); } catch (e) {}
  function save() { try { localStorage.setItem('hb-prog', JSON.stringify(P)); } catch (e) {} }
  var seen = false; try { seen = localStorage.getItem('hb-seen') === '1'; } catch (e) {}
  var R = null, cur = null, busy = false, seq = 0;
  function hush() { if (K && K.hush) K.hush(); else S.speak(''); }
  function snd(n, v) { if (K) K.sound(n, v || 0.5); }
  function passed(id) { return !!(P.lv[id] && P.lv[id].pass); }
  function sayMath(t) { return String(t).replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/ − /g, ' take away ').replace(/\$/g, ''); }

  /* ---------- the title, the story, the map ---------- */
  function title() {
    hush(); if (K) K.music.play('game-music-play');
    $('#ui').innerHTML = '<div class="hb-title" style="background-image:url(' + PIC.title + ')"><div class="hb-title-in"><h1>The Harbour Pilot</h1>' +
      '<p>Fill each lock to its mark. Bring the shul\u2019s boat up the hill before Shabbos.</p><button class="st-go" id="go">Start</button>' +
      (seen ? '<button class="hb-plain" id="tomap">The map</button>' : '') + '</div></div>';
    $('#go').onclick = function () { if (!seen) story(function () { start(firstLevel().id); }); else start(firstLevel().id); };
    if ($('#tomap')) $('#tomap').onclick = map;
  }
  function story(done) {
    $('#ui').innerHTML = '';
    K.opening({ title: 'The Harbour Pilot', music: 'game-music-play',
      scenes: [
        { bg: PIC.title, ground: 8, focus: { x: 22, y: 82, zoom: 1.7 }, alt: 'A canal boat waits at the foot of a hill of stone locks in the harbour', line: 'It is Friday. The shul\u2019s boat is down in the harbour.',
          who: [{ pic: PIC.keeper, alt: 'The lock keeper', side: 'right', h: 62 }] },
        { bg: PIC.title, focus: { x: 52, y: 16, zoom: 1.8 }, alt: 'The stone shul with lit windows at the top of the hill of locks', line: 'The shul is at the top. Shabbos comes at sunset.' },
        { bg: PIC.title, ground: 6, alt: 'The whole harbour town: the lighthouse, the locks and the shul on the hill', line: 'You are the pilot. Fill each lock to its mark!',
          who: [{ pic: PIC.front, alt: 'Yossi the pilot waves', side: 'left', h: 60 }] }],
      onDone: function () { seen = true; try { localStorage.setItem('hb-seen', '1'); } catch (e) {} done(); } });
  }
  function firstLevel() {
    var sk = Q.get('skill'), lv = Q.get('lv');
    if (lv) { var ls = lv.split(',').map(B.level).filter(Boolean); if (ls.length) return ls.find(function (l) { return !passed(l.id); }) || ls[0]; }
    if (sk) { var own = B.levels.filter(function (l) { return l.skill === sk; }); if (own.length) return own.find(function (l) { return !passed(l.id); }) || own[0]; }
    return B.levels.find(function (l) { return !passed(l.id); }) || B.levels[0];
  }
  function map() {
    hush(); if (K) K.music.play('game-music-play');
    var chs = Object.keys(B.chapters).map(function (c) {
      return '<div class="hb-ch"><h2>' + esc(B.chapters[c]) + '</h2>' + B.levels.filter(function (l) { return l.ch === c; }).map(function (l) { var st = (P.lv[l.id] || {}).stars || 0;
        return '<button class="hb-lv' + (st ? ' done' : '') + '" data-lv="' + l.id + '"><b>' + esc(l.name) + '</b><span class="hb-st">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= st ? 'on' : '') + '">\u2605</i>'; }).join('') + '</span></button>'; }).join('') + '</div>'; }).join('');
    $('#ui').innerHTML = '<div class="hb-map" style="background-image:url(' + PIC.title + ')"><div class="hb-map-in"><h1>The Harbour Pilot</h1><p>Pick a stretch of the canal.</p>' +
      '<div class="hb-chs">' + chs + '</div><button class="hb-plain" id="again">Watch the story</button> <button class="hb-plain" id="chan" aria-pressed="' + !P.noChannel + '">River runs: ' + (P.noChannel ? 'off' : 'on') + '</button></div></div>';
    document.querySelectorAll('.hb-lv').forEach(function (b) { b.onclick = function () { start(b.dataset.lv); }; });
    $('#again').onclick = function () { story(map); };
    $('#chan').onclick = function () { P.noChannel = !P.noChannel; save(); map(); };   /* FOCUS-TRAINING rule 3: the steering can be turned off; every lock stays */
  }

  /* ---------- a run: 12 locks of one level, with earlier levels he passed coming back ---------- */
  function start(id) {
    hush(); var L = B.level(id), mix = B.levels.slice(0, L.n).filter(function (l) { return passed(l.id); }).slice(-3);
    var q = []; for (var k = 0; k < RUN; k++) q.push({ lv: (mix.length && (k === 4 || k === 8 || k === 10)) ? mix[k % mix.length].id : id, rev: !!(mix.length && (k === 4 || k === 8 || k === 10)) });
    R = { lv: id, L: L, q: q, done: 0, right: 0, mist: {}, teach: null, again: 0, n: 0, PL: PLACE[L.ch] || PLACE.c1 };
    S.mount({ grower: { label: 'Locks right first time', slots: RUN }, key: 'harbour' });
    var pl = R.PL;
    $('#ui').innerHTML = '<div class="hb-play hb-' + L.ch + '" id="play" style="background-image:url(' + pl.bg + ')">' +
      '<div class="hb-sky" id="sky"></div><div class="hb-sun" id="sun"></div>' +
      '<div class="hb-ladder" id="ladder" aria-label="Locks to the shul"><img src="' + PIC.shul + '" alt="The shul at the top of the hill">' + Array.from({ length: RUN }, function (x, i) { return '<i data-r="' + (RUN - 1 - i) + '"></i>'; }).join('') + '<b class="hb-me" id="me"></b></div>' +
      '<div class="hb-gulls"><img class="g1" src="' + PIC.gullU + '" alt=""><img class="g2" src="' + PIC.gullD + '" alt=""></div>' +
      '<div class="hb-hud" id="hud"></div>' +
      '<div class="hb-card" id="card"></div>' +
      '<div class="hb-lock" id="lock">' +
        '<div class="hb-wall l" style="background-image:url(' + PIC.stone + ')"></div><div class="hb-wall r" style="background-image:url(' + PIC.stone + ')"></div>' +
        '<div class="hb-floor" style="background-image:url(' + PIC.granite + ')"></div>' +
        '<div class="hb-chamber" id="cham" style="background-image:linear-gradient(rgba(40,30,18,.35),rgba(15,10,5,.62)),url(' + PIC.stone + ')"><div class="hb-water" id="water" style="background-image:url(' + PIC.water + ')"><i class="hb-shine"></i></div></div>' +
          '<div class="hb-boat" id="boat"><i class="hb-hull" style="background-image:url(' + PIC.boat + ')"></i><img class="hb-pilot" src="' + PIC.back + '" alt="Yossi the pilot at the wheel"><img class="hb-rider" id="rider" src="' + PIC.gullD + '" alt="A gull riding on the boat"></div>' +
        '<div class="hb-gate l" style="background-image:url(' + PIC.planks + ')"></div><div class="hb-gate r" id="gate" style="background-image:url(' + PIC.planks + ')"></div>' +
        '<svg class="hb-gauge" id="gauge" role="img" aria-label="The lock gauge"></svg><div class="hb-lens" id="lens"></div>' +
        '<img class="hb-quay" id="quay" src="' + pl.quay + '" alt="The lock keeper on the quay"><div class="hb-shout" id="shout" hidden></div>' +
      '</div>' +
      '<canvas class="hb-fx" id="fx" aria-hidden="true"></canvas>' +
      '<div class="hb-ctl" id="ctl"></div></div>';
    if (FX) { FX.mount($('#fx')); FX.weather(L.ch === 'c6' ? 'snow' : L.ch === 'c7' ? 'rain' : null); }
    R.t0 = Date.now(); R.pace = []; R.best = 0; R.last = false; R.chan = { n: 0, right: 0, speed: 0, log: [], on: false }; R.river = { n: 0, t: 0, hits: 0, cuts: 0, beat: 0 };
    hud(); var ln = CHLINE[L.ch]; if (ln && !R.saidCh) { R.saidCh = 1; S.banner(esc(B.chapters[L.ch])); }
    climb();
    var pz = document.createElement('button'); pz.className = 'hb-pz'; pz.id = 'pz'; pz.type = 'button'; pz.setAttribute('aria-label', 'Pause (P)'); pz.innerHTML = '<i class="hb-pzi"></i>Pause'; pz.onclick = function () { pause(true); }; $('#play').appendChild(pz);
    var go = function () { P.demo = P.demo || {}; if (!passed(id) && !P.demo[id] && !Q.get('nodemo')) demo(id, function () { next(ln); }); else next(ln); };
    intro(go);
  }
  /* ---------- ONE FLOWING CANAL (G-HARBOUR 12-25, Meir DEC24 22:16: "steer into recognizable real 3D lock ... same boat/pilot, shore, camera
     and water persist; close rear gate, physically raise water AND boat ... then visibly open front gate and drive out onto elevated canal.
     No teleport"). With 3D every lock is a real chamber at the end of the reach (run.js o.lock): the boat steers in, the rear gate shuts,
     and the question is asked right there; his water raises the chamber's water and the boat, against the gauge post in the chamber. A
     right answer opens the front gate onto the canal at the height he made (run.js o.from), and the next reach begins. Without 3D (or
     ?flat=1) the painted lock stays, as before. Calm keeps the locks; between them the boat glides up a short quiet canal by itself. ---------- */
  function intro(go) {
    if (Q.get('flat') || R.noRun) return go();
    var my = R, t0 = Date.now(); busy = true; $('#card').classList.add('hb-away'); $('#ctl').classList.add('hb-dim'); $('#lock').classList.add('hb-away');
    (function wait() { if (R !== my || !$('#play')) return;
      if (window.HBRUN && window.HBRUN.ready) return lockRun({ transit: true, intro: true }, null, go);
      if (Date.now() - t0 > 6000) { $('#card').classList.remove('hb-away'); $('#ctl').classList.remove('hb-dim'); $('#lock').classList.remove('hb-away'); busy = false; return go(); }
      setTimeout(wait, 60); })();
  }
  function setup3d() {
    var p = $('#play'); if (!p) return; p.classList.add('hb-3d');
    ['#gauge', '#lens', '#shout'].forEach(function (q) { var e = $(q); if (e && e.parentNode !== p) p.appendChild(e); });
    var g = $('#gauge'), on = false; if (g.dataset.d3) return; g.dataset.d3 = '1';
    var at3 = function (e) { var r = g.getBoundingClientRect(), it = cur.it, gg = it.g, y1 = r.top + r.height * 0.98, y0 = r.top + r.height * 0.02, f = (y1 - e.clientY) / (y1 - y0);
      return Math.round(Math.max(0, Math.min(1, f)) * gg.max / gg.step) * gg.step; };
    g.onpointerdown = function (e) { if (busy || !cur || cur.it.kind !== 'fill' || !R.lk) return; on = true; try { g.setPointerCapture(e.pointerId); } catch (x) {} cur.tw = null; setWater(at3(e), true); e.preventDefault(); };
    g.onpointermove = function (e) { if (on && cur && cur.it.kind === 'fill') setWater(at3(e), true); };
    g.onpointerup = g.onpointercancel = function () { if (on) { on = false; snd('game-sfx-water', 0.25); } };
  }
  /* the river's results, the same for a reach that ends in a lock (onArrive) and one that ends at the quay (onDone) */
  function account(str, res, best, kind) {
    var v = R.river, gh = P.ghost || (P.ghost = {}); v.n++; v.t += res.time; v.hits += res.hits; if (res.shortcut) v.cuts++; if (res.beat) v.beat++;
    if (!str.dock && !str.transit && (!best || res.time < best)) { gh[kind] = res.time; save(); }
    (res.gates || []).forEach(function (g) { var c = R.chan; c.n++; if (g.caught) c.right++; c.log.push({ ok: !!g.caught, t: g.buoy && g.buoy.t });
      if (c.n % 3 === 0) { var last = c.log.slice(-3).filter(function (x) { return x.ok; }).length; c.speed = Math.max(0, Math.min(2, c.speed + (last === 3 ? 1 : last <= 1 ? -1 : 0))); } });
    if (res.gates && res.gates.length > 1) { var gr = res.gates.filter(function (g) { return g.caught; }).length; if (gr === res.gates.length) shout('All ' + gr + ' gates true!'); }
    if (res.beat && !str.dock && !str.transit) R.beatLock = true;   /* REV-G-HARBOUR-CANAL: told after the lock is right, never over its question */
    if (res.dock) { (R.docks || (R.docks = [])).push(res.dock); P.deliv = (P.deliv || 0) + 1; save();
      if (P.deliv % 3 === 0 && P.deliv <= 9) shout('The town grows! A new house on the quay.'); else if (res.dock.first) shout('Delivered on the first try!'); }
  }
  /* one reach of the canal in 3D: out of the lock he is in (if any), up the river, into the next lock (or to the quay) */
  function lockRun(str, ln, after) {
    hush(); busy = true; $('#card').classList.add('hb-away'); $('#ctl').classList.add('hb-dim'); $('#lock').classList.add('hb-away');
    var p = $('#play'); p.classList.remove('hb-lk');
    var from = false; if (R.lk) { var old = R.lk; R.lk = null; from = true; old.release(); }
    if (str.steam) { shout('Full steam! First try.'); snd('game-sfx-horn', 0.3); }
    var ch0 = Array.isArray(str.ch) ? str.ch[0] : str.ch;
    if (ch0) S.speak(sayMath(ch0.ask.replace('Steer to it!', 'Steer through it.')));
    if (str.dock) { S.speak(str.dock.ask); shout('Delivery ' + str.dock.n + ' of ' + str.dock.of + ': ' + str.dock.cargo + '!'); }
    var kind = R.lv + ':' + (str.dock ? 'd' : str.ch ? 'g' : 'p'), gh = P.ghost || (P.ghost = {}), best = str.dock || str.transit ? 0 : gh[kind] || 0, arrived = false, my = R;
    R.chanRun = window.HBRUN.run(p, str.ch || null, { chapter: R.L.ch, steam: str.steam, pressure: R.chan.speed, best: best, dock: str.dock || null, transit: !!str.transit,
      from: from, lock: !str.dock, calm: !!(K && K.still && K.still()),
      onGate: function (w) { if (w === 'shut') snd('game-sfx-gate', 0.5); else if (w === 'open') { snd('game-sfx-gate', 0.45); setTimeout(function () { snd('game-sfx-water', 0.35); }, 250); } },
      onDock: function (ok, v) { snd(ok ? 'game-sfx-gate' : 'sfx-bump-1', 0.55); if (ok) setTimeout(function () { snd('sfx-bell-2', 0.4); }, 300); S.speak(sayMath(ok ? str.dock.yes : str.dock.why(v))); },
      onHit: function (b) { snd(b.ok ? 'sfx-bell-2' : 'sfx-bump-1', 0.5); },
      onAsk: function (c) { S.speak(sayMath(c.ask.replace('Steer to it!', 'Steer through it.'))); },
      onRock: function () { snd('sfx-bump-1', 0.45); }, onShort: function () { snd('sfx-bell-2', 0.3); },
      onArrive: function (api, res) { if (R !== my) return; arrived = true; R.chanRun = null; R.lk = api; setup3d(); api.bindGauge($('#gauge'), $('#lens'));
        p.classList.add('hb-lk'); $('#card').classList.remove('hb-away'); $('#ctl').classList.remove('hb-dim');
        if (!str.intro) account(str, res, best, kind); busy = false; (after || next)(ln); },
      onDone: function (res) { if (arrived || R !== my) return; R.chanRun = null;
        if (res.skipped) { R.noRun = true; p.classList.remove('hb-3d', 'hb-lk'); $('#card').classList.remove('hb-away'); $('#ctl').classList.remove('hb-dim'); $('#lock').classList.remove('hb-away'); busy = false; return (after || next)(ln); }
        account(str, res, best, kind); lockRun({ transit: true }, ln, after); } });   /* after the quay: on up the canal to the next lock */
  }
  /* ---------- ONE WORKED MOVE (Meir 00:39 "show one actual worked movement ... then a supported practice"): before his first lock on a
     level he has not passed, the keeper raises the water to a DIFFERENT number, one mark at a time, counting the marks out loud; the
     right mark glows; then "Your turn". Enter, Space or Skip ends it. Only on the plain gauges (tenths, hundredths, thousandths). ---------- */
  function demo(id, done) {
    var it = null; for (var i = 0; i < 60 && !it; i++) { var x = B.item(id, 7000 + i); if (x && x.kind === 'fill' && x.g && !x.g.pct && !x.g.lab && x.g.max <= 1000 && x.k > 0) it = x; }
    if (!it) return done();
    busy = true; cur = { it: it, val: 0, typed: '', missed: false, seq: ++seq, t0: Date.now(), demo: true };
    var units = [[100, 'tenth'], [10, 'hundredth'], [1, 'thousandth']].filter(function (u) { return u[0] >= it.g.step; }), steps = [], k = 0, cnt = {};
    units.forEach(function (u) { var n = Math.floor(it.k / u[0]) % 10; for (var j = 0; j < n; j++) steps.push(u); });
    var say1 = function () { return units.filter(function (u) { return cnt[u[1]]; }).map(function (u) { var n = cnt[u[1]]; return n + ' ' + u[1] + (n === 1 ? '' : 's'); }).join(' and '); };
    $('#card').innerHTML = '<div class="hb-tag">Watch the keeper first</div><div class="hb-qt">Watch: the water goes up to ' + esc(B.fmt(it.k)) + '.</div><div class="hb-why ok" id="why"></div>';
    $('#ctl').innerHTML = '<div class="hb-demo"><button class="hb-plain" id="dskip" type="button">Skip</button></div>';
    $('#play').classList.add('hb-ongauge'); $('#play').classList.remove('hb-padg'); gauge(); setWater(0, true); S.speak('Watch. The water goes up to ' + B.fmt(it.k) + '.');
    var ended = false, t = null, fin = function () { if (ended) return; ended = true; clearTimeout(t); P.demo[id] = 1; save(); busy = false; done(); };
    $('#dskip').onclick = fin;
    (function step() { if (ended || !$('#dskip')) return;
      if (!steps.length) { goldMark(it.k); var line = say1() + ' is ' + B.fmt(it.k) + '. Now your turn!'; $('#why').textContent = line; S.speak(sayMath(line)); $('#dskip').textContent = 'My turn'; t = setTimeout(fin, 3200); return; }
      var u = steps.shift(); k += u[0]; cnt[u[1]] = (cnt[u[1]] || 0) + 1; snd('game-sfx-water', 0.2); setWater(k); $('#why').textContent = say1();
      t = setTimeout(step, steps.length && steps[0][0] !== u[0] ? 700 : 450); })();
  }
  /* ---------- PAUSE (GAMES-2-REBUILD universal features): the button, P, or leaving the tab. The river, the voice and the music stop under
     a cover; Keep going / P / Escape / Enter goes on from the same spot. A break never counts. ---------- */
  function pause(on) {
    if (!R || !$('#play') || !!document.querySelector('.hb-pause') === !!on) return;
    if (window.HBRUN && window.HBRUN.setPaused) window.HBRUN.setPaused(!!on);
    if (on) { hush(); if (K) K.music.play(null);
      var d = document.createElement('div'); d.className = 'hb-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Paused');
      d.innerHTML = '<div><h3>Paused</h3><p>Take a break. Your boat waits right here.</p><button class="st-go" id="pzgo" type="button">Keep going</button></div>';
      document.body.appendChild(d); $('#pzgo').onclick = function () { pause(false); }; try { $('#pzgo').focus({ preventScroll: true }); } catch (e) {} return; }
    var c = document.querySelector('.hb-pause'); if (c) c.remove(); if (K) K.music.play(R.last ? 'game-music-boss' : 'game-music-play');
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden && R && $('#play') && R.done < RUN) pause(true); });
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); } if (K && K.music.level) K.music.level(S.streak); }
  /* the painted harbour climbs with him: lock 0 at the foot of the hill, the last lock by the shul */
  /* the sun goes down lock by lock (never by the clock: nothing runs while he thinks); the last three locks are the last light before Shabbos */
  function climb() { var p = $('#play'); if (!p) return null; p.style.backgroundPosition = '38% ' + (100 - 100 * R.done / RUN).toFixed(1) + '%';
    p.style.setProperty('--dusk', (R.done / RUN).toFixed(3)); p.style.setProperty('--done', R.done);
    document.querySelectorAll('#ladder i').forEach(function (i) { i.classList.toggle('on', +i.dataset.r < R.done); });
    if (!R.last && R.done >= RUN - 3 && R.done < RUN) { R.last = true; p.classList.add('hb-last'); if (K) K.music.play('game-music-boss'); return 'The sun is low. Three locks to Shabbos!'; }
    return null; }
  /* the keeper and the world talk back in a bubble (never at him, never spoken over the question) */
  function shout(t) { var b = $('#shout'); if (!b) return; b.textContent = t; b.hidden = false; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    clearTimeout(shout.t); shout.t = setTimeout(function () { b.hidden = true; }, 1800); }
  function at(el, fy) { var r = FX ? FX.rel(el) : null; return r && { x: r.x, y: r.y + r.h * (fy || 0), w: r.w, h: r.h }; }

  function next(news) {
    hush(); busy = false;
    if (R.done >= RUN) return end();
    var o = R.q[R.done], it = B.item(o.lv, R.n++); R.lastLv = o.lv;
    R.seen = R.seen || {}; R.forms = R.forms || {};
    if (!o.form && !o.rev) {   /* review 2: mix the kinds first (the least used so far), never a card he already had, then easy / middle / hard within that kind */
      var cand = [it]; for (var c = 0; c < 11; c++) cand.push(B.item(o.lv, R.n++));
      var fresh = cand.filter(function (x) { return !R.seen[x.t]; }); if (fresh.length) cand = fresh;
      var low = Math.min.apply(null, cand.map(function (x) { return R.forms[form(x)] || 0; })), mine = cand.filter(function (x) { return (R.forms[form(x)] || 0) === low; });
      var f0 = form(mine[Math.floor(Math.random() * mine.length)]); mine = mine.filter(function (x) { return form(x) === f0; }).sort(function (a, b) { return hard(a) - hard(b); });
      it = mine[R.done < 4 ? 0 : R.done < 8 ? Math.floor((mine.length - 1) / 2) : mine.length - 1]; }
    else { for (var t2 = 0; t2 < 20 && R.seen[it.t]; t2++) { var nx = B.item(o.lv, R.n++); if (!o.form || form(nx) === o.form) it = nx; } }
    R.seen[it.t] = 1; R.forms[form(it)] = (R.forms[form(it)] || 0) + 1;
    for (var tr = 0; o.form && tr < 40 && form(it) !== o.form; tr++) it = B.item(o.lv, R.n++);   /* one more like the one he missed: the same kind of question */ it.rev = o.rev; cur = { it: it, val: it.kind === 'fill' ? it.from : null, typed: '', missed: false, seq: ++seq, t0: Date.now() };
    S.item();
    var tag = '<span class="hb-tn">' + (it.rev ? 'From before: ' + esc(B.level(it.lv).name) : esc(B.level(it.lv).name)) + ' \u00b7 </span>lock ' + (R.done + 1) + ' of ' + RUN;
    $('#card').innerHTML = '<div class="hb-tag">' + tag + '</div><div class="hb-qt">' + (it.kind === 'fill' && !/=\s*\$?\{in\}/.test(it.t) ? esc(it.t).replace(/\s*\{in\}/, '') : esc(it.t).replace('{in}', '<b class="hb-blank" id="blank">?</b>')) + '</div>' +
      '<div class="hb-mis">' + esc(MISSION[it.kind] || '') + '</div><div class="hb-why" id="why" hidden></div><div class="hb-cbtn"><button class="hb-say" id="say" aria-label="Say it again">\ud83d\udd0a</button><button class="hb-how" id="how">How to do it</button></div>';
    $('#say').onclick = function () { S.speak(sayMath(it.say)); };
    $('#how').onclick = function () { help(it, false); };
    $('#play').classList.toggle('hb-ongauge', it.kind !== 'pad' && it.kind !== 'pick'); $('#play').classList.remove('hb-padg');
    $('#gate').classList.remove('open', 'hb-rattle'); $('#boat').classList.remove('out', 'bump', 'rock'); $('#quay').classList.remove('hb-wet');
    var lk = $('#lock'); lk.classList.remove('hb-rise'); void lk.offsetWidth; if (R.done) lk.classList.add('hb-enter');
    gauge(); setWater(it.kind === 'read' ? it.level : it.kind === 'fill' ? it.from : 0, !(R && R.lk)); controls();   /* in the chamber the keeper lets the water in to its start */
    S.speak(sayMath((news ? news + ' ' : '') + it.say));
  }

  /* ---------- the gauge: the lesson's model. Big marks tenths, small marks hundredths; labels only at the ends (he reads the marks) ---------- */
  function gauge() {
    var it = cur.it, g = it.g || { max: 1000, step: 100 }, svg = $('#gauge'), h = 1000, w = 200, top = 20, bot = 980, Y = function (k) { return bot - (bot - top) * k / g.max; };
    var o = '<rect x="36" y="' + top + '" width="96" height="' + (bot - top) + '" rx="12" fill="#fbf3df" fill-opacity=".92" stroke="#5a3a18" stroke-width="6"/>';
    if (g.lab) { for (var q = 0; q <= g.max; q += g.tick || g.lab / 5) { var yb = Y(q).toFixed(1), B5 = q % g.lab === 0; o += '<line x1="36" x2="' + (B5 ? 150 : 96) + '" y1="' + yb + '" y2="' + yb + '" stroke="#3a2510" stroke-width="' + (B5 ? 9 : 4) + '"/>'; } }
    var small = g.max <= 1000 ? 10 : 100, big = 100;
    for (var k = 0; !g.lab && k <= g.max; k += small) { var isBig = k % big === 0, isW = k % 1000 === 0, y = Y(k).toFixed(1);
      if (g.max > 1000 && !isBig) continue;
      o += '<line x1="36" x2="' + (isW ? 150 : isBig ? 132 : 80) + '" y1="' + y + '" y2="' + y + '" stroke="#3a2510" stroke-width="' + (isW ? 10 : isBig ? 7 : 3.4) + '"/>'; }
    var lab = function (k, t) { return '<text x="158" y="' + Math.min(985, Math.max(62, Y(k) + 22)) + '" font-size="' + Math.round(Math.min(64, 140 / (0.58 * String(t).length))) + '" font-weight="700" fill="#fff" stroke="#2a1a08" stroke-width="14" paint-order="stroke">' + t + '</text>'; };
    if (g.pct) { o += lab(0, '0%') + lab(500, '50%') + lab(1000, '100%'); }
    else if (g.lab) { for (var m = 0; m <= g.max; m += g.lab) o += lab(m, g.pre && m % 1000 === 0 ? g.pre + m / 1000 : fmtShow(it, m)); }   /* '$10', not '$10.00', fits the post */
    else if (g.max > 1000) { for (var m = 0; m <= g.max; m += 1000) o += lab(m, B.fmt(m)); }
    else o += lab(0, '0') + lab(1000, '1');
    o += '<g id="gk"></g><g id="gm"></g>';
    svg.setAttribute('viewBox', '0 0 300 ' + h); svg.innerHTML = o; svg.dataset.max = g.max;
  }
  /* the lens: one band of the gauge, ten times bigger (a tenth cut in hundredths, or a hundredth cut in thousandths), labelled at its ends */
  function lens() {
    var it = cur.it, g = it.g, el = $('#lens'); if (!g || g.step >= 100 || g.pct && g.step >= 10 && false) { el.hidden = true; return; }
    var band = g.step === 1 ? 10 : 100, lo = Math.min(g.max - band, Math.floor((cur.gold != null ? cur.gold : cur.lvl) / band) * band), hi = lo + band, unit = band / 10;
    var y = function (k) { return 190 - 170 * (k - lo) / band; }, o = '<svg viewBox="0 0 150 200" role="img" aria-label="The gauge up close">';
    o += '<rect x="20" y="20" width="22" height="170" fill="#f6ecd5" stroke="#5a3a18" stroke-width="2"/>';
    var wl = Math.max(lo, Math.min(hi, cur.lvl)); o += '<rect x="22" y="' + y(wl) + '" width="18" height="' + (190 - y(wl)) + '" fill="#4aa0d8" opacity=".8"/>';
    for (var k = lo; k <= hi; k += unit) { var e = k === lo || k === hi, mid = (k - lo) === band / 2;
      o += '<line x1="20" x2="' + (e ? 66 : mid ? 58 : 50) + '" y1="' + y(k) + '" y2="' + y(k) + '" stroke="#3a2510" stroke-width="' + (e ? 3 : 1.6) + '"/>'; }
    var lb = function (k) { return fmtShow(it, k); };
    o += '<text x="70" y="' + (y(hi) + 7) + '" font-size="19" font-weight="700" fill="#2a1a08">' + lb(hi) + '</text><text x="70" y="' + (y(lo) + 7) + '" font-size="19" font-weight="700" fill="#2a1a08">' + lb(lo) + '</text>';
    if (cur.gold != null && cur.gold >= lo && cur.gold <= hi) o += '<line x1="14" x2="72" y1="' + y(cur.gold) + '" y2="' + y(cur.gold) + '" stroke="#f0b400" stroke-width="5"/>';
    el.innerHTML = o + '</svg><small>up close</small>'; el.hidden = false;
  }
  function setWater(k, instant) {
    var it = cur.it, g = it.g || { max: 1000, step: 100 }; k = Math.max(0, Math.min(g.max, k)); cur.lvl = k;
    if (it.kind === 'fill') { cur.val = k; var wv = $('#wv'); if (wv) wv.textContent = cur.tw != null ? cur.tw : fmtShow(it, k);
      var bl = $('#blank'); if (bl) bl.textContent = cur.tw != null ? cur.tw : !k ? '?' : g.pre ? B.money(Math.round(k / 10)) : B.fmt(k); }   /* a sum card: the blank is the water */
    var pct = 100 * k / g.max, w = $('#water'), b = $('#boat');
    w.style.transition = b.style.transition = instant ? 'none' : ''; w.style.height = pct + '%'; b.style.bottom = (7 + 0.85 * pct).toFixed(2) + '%';   /* the chamber is 7% to 92% of the lock */
    if (R && R.lk) R.lk.level(it.kind === 'pick' ? 0 : k / g.max, !!instant);   /* the real chamber: the water AND the boat rise */
    var mk = $('#gk'); if (mk) { var Y = 980 - 960 * k / g.max; mk.innerHTML = (R && R.lk && it.g ? '<rect x="36" y="' + Y.toFixed(1) + '" width="96" height="' + (980 - Y).toFixed(1) + '" fill="#2f7fa8" fill-opacity=".5"/>' : '') + (it.kind === 'pad' ? '' : '<path d="M 0 ' + (Y - 18) + ' L 30 ' + Y + ' L 0 ' + (Y + 18) + ' Z" fill="#1f6fb2" stroke="#fff" stroke-width="3"/>'); }
    lens();
  }
  /* the right mark glows gold after a miss (never before) */
  function goldMark(k) { var it = cur.it, g = it.g; if (!g) return; cur.gold = k; var Y = 980 - 960 * k / g.max;
    $('#gm').innerHTML = '<line x1="10" x2="150" y1="' + Y + '" y2="' + Y + '" stroke="#f0b400" stroke-width="14" class="hb-glow"/>'; lens(); }

  /* ---------- his controls: the water (drag, or a tenth, a hundredth, a thousandth at a time), or the pad ---------- */
  function controls() {
    var it = cur.it, c = $('#ctl');
    if (it.kind === 'fill') {
      /* REV-G-HARBOUR-CANAL: posts that go past 1 (0-50, $0-$20, 0-100%) get whole steps too; at most 4, the finest kept */
      var g = it.g, pr = g.pre || '', places = [[100000, 'hundred', '100'], [10000, 'ten', '10'], [1000, 'one', '1'], [100, g.pct ? '10%' : 'tenth', '0.1'], [10, g.pct ? '1%' : 'hundredth', '0.01'], [1, 'thousandth', '0.001']]
        .filter(function (p) { return p[0] >= g.step && (p[0] < 1000 || p[0] * 2 <= g.max); }).slice(innerWidth < 600 ? -3 : -4).map(function (p) { return p[0] >= 1000 ? [p[0], p[1], pr + p[2] + (g.suf || '')] : pr ? [p[0], p[1], pr + B.money(p[0] / 10)] : p; });
      c.innerHTML = '<div class="hb-fill"><div class="hb-wread" aria-live="polite"><small>Water</small><b id="wv">0</b></div>' + places.map(function (p) { return '<div class="hb-step"><button data-d="' + p[0] + '" aria-label="Up one ' + p[1] + '">\u25b2</button><span>' + (g.pct ? p[1] : p[2]) + '</span><button data-d="-' + p[0] + '" aria-label="Down one ' + p[1] + '">\u25bc</button></div>'; }).join('') +
        '<button class="st-go hb-open" id="open">Open the gate</button></div><p class="hb-hint">Drag the water, use \u25b2 \u25bc, or type the number. Then open the gate.</p>';
      c.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { if (busy) return; cur.tw = null; snd('game-sfx-water', 0.25); setWater(cur.lvl + Number(b.dataset.d)); }; });
      $('#open').onclick = function () { check(B.fmt(cur.val)); };
      drag();
    } else if (it.kind === 'pick') {
      c.innerHTML = '<div class="hb-pick">' + it.opts.map(function (o, i) { return '<button class="st-go hb-opt" data-v="' + (i + 1) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
      c.querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { if (busy) return; cur.typed = b.dataset.v; $('#blank').textContent = b.textContent; check(b.dataset.v); }; });
    } else {
      c.innerHTML = '<div class="hb-pad">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '\u232b'].map(function (k) { return '<button data-k="' + k + '"' + (k === '\u232b' ? ' aria-label="Rub out"' : '') + '>' + k + '</button>'; }).join('') +
        '</div><button class="st-go hb-open" id="open">' + (it.kind === 'read' ? 'Check' : 'Open the gate') + '</button>';
      c.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { if (busy) return; var k = b.dataset.k, t = cur.typed;
        if (k === '\u232b') t = t.slice(0, -1); else if (k === '.' ? t.indexOf('.') < 0 && t.length < 7 : t.length < 7) t += k; cur.typed = t; $('#blank').textContent = t || '?'; }; });
      $('#open').onclick = function () { if (cur.typed) check(cur.typed); };
    }
  }
  /* the keyboard (PAD-KEYS for this game's own pad): digits, point, Backspace/Delete, Enter; on the water: Up/Down one small mark,
     Shift or Page Up/Down one tenth. It never takes a key while the help is open or after the run. */
  /* G-HARBOUR 12-24 (Meir 00:39 "numbers did not work"): digits now work everywhere. On the water he can TYPE the number: the water
     rises to what he typed (the readout shows it, the gauge shows where it stands); on a pick, 1, 2, 3 ... choose. P pauses. */
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.querySelector('.hb-pause')) { if (/^(p|P|Escape|Enter| )$/.test(e.key)) { e.preventDefault(); pause(false); } return; }
    if (document.querySelector('.hb-demo') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); var sk = $('#dskip'); if (sk) sk.click(); return; }
    if ((e.key === 'p' || e.key === 'P') && R && $('#play') && !document.querySelector('.hb-help, .gk-pay')) { e.preventDefault(); pause(true); return; }
    if (!cur || busy || !R || R.done >= RUN || document.querySelector('.hb-help')) return;
    var it = cur.it, k = e.key, b = null;
    if (k === 'Enter') { b = $('#open'); }
    else if (it.kind === 'fill') { var g = it.g, big = e.shiftKey || /^Page/.test(k), d = big ? Math.max(g.lab ? g.lab / 5 : 100, g.step) : g.step;
      if (k === 'ArrowUp' || k === 'PageUp') { e.preventDefault(); cur.tw = null; snd('game-sfx-water', 0.2); setWater(cur.lvl + d); return; }
      if (k === 'ArrowDown' || k === 'PageDown') { e.preventDefault(); cur.tw = null; snd('game-sfx-water', 0.2); setWater(cur.lvl - d); return; }
      var m0 = k === ',' ? '.' : k, tw = cur.tw || '';
      if (/^[0-9.]$/.test(m0) || k === 'Backspace' || k === 'Delete') { e.preventDefault();
        tw = (k === 'Backspace' || k === 'Delete') ? tw.slice(0, -1) : m0 === '.' && tw.indexOf('.') >= 0 ? tw : (tw + m0).slice(0, 6); cur.tw = tw;
        var kk = !tw ? 0 : g.pct ? Math.round(parseFloat(tw) * 10) : B.toK(tw); if (!isNaN(kk)) { snd('game-sfx-water', 0.15); setWater(kk); } else { var wv = $('#wv'); if (wv) wv.textContent = tw; }
        return; } }
    else if (it.kind === 'pick') { if (/^[1-9]$/.test(k)) b = document.querySelector('.hb-pick [data-v="' + k + '"]'); else if (k === 'Enter') b = null; }
    else { var m = k === 'Backspace' || k === 'Delete' ? '\u232b' : k === ',' ? '.' : k; if (/^[0-9.]$/.test(m) || m === '\u232b') b = document.querySelector('.hb-pad [data-k="' + m + '"]'); }
    if (b) { e.preventDefault(); b.click(); }
  });
  function drag() {
    var ch = $('#lock'), on = false;
    function at(e) { var r = $('#cham').getBoundingClientRect(), g = cur.it.g, f = 1 - (e.clientY - r.top) / r.height; return Math.round(Math.max(0, Math.min(1, f)) * g.max / g.step) * g.step; }
    ch.onpointerdown = function (e) { if (busy || cur.it.kind !== 'fill' || e.target.closest('button')) return; on = true; ch.setPointerCapture(e.pointerId); cur.tw = null; setWater(at(e), true); };
    ch.onpointermove = function (e) { if (on) setWater(at(e), true); };
    ch.onpointerup = ch.onpointercancel = function () { if (on) { on = false; snd('game-sfx-water', 0.25); } };
  }

  /* ---------- right or wrong (only the bank judges) ---------- */
  function check(v) {
    if (busy) return; var it = cur.it, j = B.judge(it, v), btn = $('#open');
    if (j.right) {
      busy = true; R.pace.push({ ms: Date.now() - cur.t0, first: !cur.missed, lv: it.lv });
      if (!cur.missed) R.right++;
      S.right(btn, { what: it.kind === 'fill' ? 'the mark' : it.kind === 'read' ? 'the reading' : 'the answer' });
      R.done++; if (S.streak > R.best) R.best = S.streak; hud(); snd('game-sfx-gate', 0.6); setTimeout(function () { snd('game-sfx-water', 0.4); }, 200);
      if (it.kind === 'pad') { if (!showTyped(it, it.k, true)) setWater(1000); } else if (it.g) setWater(it.level);   /* a typed answer: the water rises to it */
      var w = $('#why'); w.hidden = !cur.missed; w.className = 'hb-why ok'; w.textContent = cur.missed ? 'That is it. The gate opens.' : '';
      if (R.lk) { if (it.kind === 'pick') R.lk.level(0.75); R.lk.win();
        if (R.beatLock && !cur.missed) shout('Right, and you beat your best time!'); else if (S.streak === 3) shout('Three in a row! Full steam ahead.'); R.beatLock = false;
        if (S.streak && S.streak % 10 === 0 && FX) { var pr3 = at($('#play')); FX.show(pr3.w / 2, pr3.h * 0.3, pr3.w * 0.5, 4); }
        var wave3 = (R.done === 4 || R.done === 8) && R.done < RUN; if (wave3) setTimeout(function () { snd('game-sfx-horn', 0.45); shout('Hold on! The ferry\u2019s big wave!'); }, 600);
        var str3 = stretchFor(it, !cur.missed);
        setTimeout(function () { var ln = climb(); if (R.done >= RUN) return next(ln); lockRun(str3 && str3.run ? str3 : { transit: true }, ln); }, wave3 ? 1700 : 1250);
        return; }
      var wt = at($('#water')), bt = at($('#boat'), 0.85);
      if (FX && wt) FX.spray(wt.x, wt.y, wt.w, 22, { up: 200 });
      if (S.streak >= 3) $('#rider').classList.add('on');   /* a gull hitches a ride on a streak (it stays aboard after a miss: a miss is never punished) */
      if (S.streak === 3) shout('A gull hops aboard for the ride!');
      if (S.streak && S.streak % 10 === 0 && FX) { var pr = at($('#play')); FX.show(pr.w / 2, pr.h * 0.3, pr.w * 0.5, 4); }
      var wave = (R.done === 4 || R.done === 8) && R.done < RUN;
      setTimeout(function () { $('#gate').classList.add('open'); if (FX && bt) FX.spray(bt.x + bt.w * 0.8, bt.y, bt.w * 0.3, 16, { spread: 260, up: 160 }); }, 300);
      setTimeout(function () { $('#boat').classList.add('out'); snd('sfx-splash-1', 0.35); if (FX && bt) FX.spray(bt.x, bt.y, bt.w, 26, { up: 140 }); }, 600);
      if (wave) setTimeout(function () { snd('game-sfx-horn', 0.45); shout('Hold on! The ferry\u2019s big wave!'); $('#boat').classList.add('rock');
        var pr = at($('#play')); if (FX && pr) FX.spray(0, pr.h * 0.78, pr.w, 50, { up: 300, spread: 120 }); }, 700);
      setTimeout(function () { $('#lock').classList.remove('hb-enter'); $('#lock').classList.add('hb-rise'); }, wave ? 1350 : 1000);
      var str = stretchFor(it, !cur.missed);
      setTimeout(function () { var ln = climb(); if (str && str.run) runStretch(str, ln); else if (str && str.ch) runChannel(str.ch, ln); else next(ln); }, wave ? 1650 : 1300);
      return;
    }
    S.wrong(btn); snd('sfx-bump-1', 0.6); $('#boat').classList.remove('bump'); void $('#boat').offsetWidth; $('#boat').classList.add('bump');
    var want = it.kind === 'fill' ? it.k : it.kind === 'read' ? it.level : null, wt = at($('#water')), bt = at($('#boat'), 0.85);
    if (R.lk) { R.lk.miss(it.kind === 'fill' ? (cur.val > want ? 'high' : 'low') : 'other');
      if (it.kind === 'fill') { snd(cur.val > want ? 'sfx-splash-1' : 'sfx-bump-1', 0.45); shout(cur.val > want ? 'Whoa! The water surges at the gate!' : 'Scrape! The boat sits too low.'); }
      else showTyped(it, B.toK(v), false); }
    else if (it.kind === 'fill' && cur.val > want) { if (FX && wt) FX.spill(wt.x + wt.w * 0.9, wt.y, 36); $('#quay').classList.remove('hb-wet'); void $('#quay').offsetWidth; $('#quay').classList.add('hb-wet'); snd('sfx-splash-1', 0.45); shout('Whoa! The water sloshes over!'); }
    else if (it.kind === 'fill') { if (FX && bt) FX.spray(bt.x + bt.w * 0.2, bt.y, bt.w * 0.6, 18, { col: 'sand', up: 120 }); shout('Scrape! The boat sits too low.'); }
    else { var gt = $('#gate'); gt.classList.remove('hb-rattle'); void gt.offsetWidth; gt.classList.add('hb-rattle'); showTyped(it, B.toK(v), false); }
    var first = !cur.missed; cur.missed = true; cur.tw = null;   /* a new try types from empty */
    if (it.g && it.kind !== 'pad') goldMark(it.kind === 'read' ? it.level : it.k);
    var w = $('#why'); w.hidden = false; w.className = 'hb-why'; w.innerHTML = (it.kind === 'fill' ? 'You filled to ' + esc(fmtShow(it, cur.val)) + '. ' : it.kind === 'pick' ? 'You chose \u201c' + esc(it.opts[+v - 1] || v) + '\u201d. ' : 'You wrote ' + esc(v) + '. ') + esc(it.w);
    S.speak(sayMath(it.w));
    if (it.kind !== 'fill') { cur.typed = ''; $('#blank').textContent = '?'; }
    if (first) {
      var mk = it.lv + ':' + form(it) + ':' + B.mistake(it, v);   /* the same mistake on the same kind of question (review 1, must-fix 2) */ R.mist[mk] = (R.mist[mk] || 0) + 1;
      if (R.mist[mk] === 2) { if (FROM) try { window.parent.postMessage({ type: 'half-teach', game: 'harbour', skill: R.L.skill, kind: mk }, location.origin); } catch (x) {}
        setTimeout(function () { help(it, true); }, 900); }
      /* one more like it later in the run, so the fix is practised */
      if (R.q.length < RUN + 3) { R.q.splice(Math.min(R.q.length, R.done + 3), 0, { lv: it.lv, rev: false, form: form(it) }); R.q.length = Math.max(RUN, R.q.length); R.q = R.q.slice(0, RUN); }
    }
  }
  /* ---------- the channel between two locks (channel.js, FOCUS-TRAINING): only after he is steady (4 of his first 5 locks right the first
     time), then EVERY stretch (G-HARBOUR 12-23, Meir 00:59 "quick decisions that need the skill": every second lock left 70% of the river with no math), never in Calm, never on the last lock; the pressure moves every 3 channels toward about 8 of 10 ---------- */
  function channelFor(it) {
    if (!CH || !R || R.done >= RUN || (K && K.still && K.still()) || P.noChannel) return null;
    if (!R.chan.on) { var p5 = R.pace.slice(-5); if (!(p5.length >= 3 && p5.slice(-3).every(function (x) { return x.first; })) && !(p5.length >= 5 && p5.filter(function (x) { return x.first; }).length >= 4)) return null; R.chan.on = true; }   /* REV-G-HARBOUR-CANAL pace: steady = 3 first-try locks in a row (or 4 of 5), so a fluent boy meets buoys from lock 4 */
    if (it.kind === 'pick' || it.k % 1000 === 0) return null;
    return CH.make(it.k, { pct: !!(it.g && it.g.pct), slip: it.slip });
  }
  /* ---------- THE RIVER STRETCH between two locks (run.js, MONDAY "GAME LOOP FIRST"): after every lock but the last he pilots the boat
     himself up the river to the next lock: steering against the current and the bends, rocks, the shortcut, his ghost. When the channel
     rule above gives buoys, the stretch carries the buoy gate (the span he crosses is his answer). A lock right the first time = full steam.
     Never in Calm; "River runs: off" on the map turns them off (FOCUS-TRAINING rule 3); with no 3D the old channel (or nothing) runs. ---------- */
  function stretchFor(it, first) {
    if (!R || R.done >= RUN || (K && K.still && K.still()) || P.noChannel) return null;
    var ch = channelFor(it);
    if (!(window.HBRUN && window.HBRUN.ready) || R.noRun) return ch ? { ch: ch } : null;
    if (DOCKS.indexOf(R.done) >= 0) return { run: true, ch: null, dock: dockFor(DOCKS.indexOf(R.done) + 1), steam: first };   /* stage 3: the harbour */
    /* G-HARBOUR 12-23 14:40 (playtest: about 4 answers a minute, 11-22 s of river per lock): once steady, three gates one after another,
       about 4 s apart: the first is the number he just made, the next two are new numbers of the same level (the same skill) */
    if (ch && R.lastLv) { var chs = [ch]; for (var t = 0; t < 30 && chs.length < 3; t++) { var o2 = B.item(R.lastLv, 9000 + Math.floor(Math.random() * 90000));
        if (!o2 || o2.kind === 'pick' || !(o2.k > 0) || o2.k % 1000 === 0 || chs.some(function (c) { return c.k === o2.k; })) continue;
        var c2 = CH.make(o2.k, { pct: !!(o2.g && o2.g.pct), slip: o2.slip }); if (c2) { c2.k = o2.k; chs.push(c2); } }
      ch.k = it.k; ch = chs; }
    return { run: true, ch: ch, steam: first };
  }
  /* ---------- STAGE 3, THE HARBOUR (G-HARBOUR 12-24, GAMES-2-REBUILD "a purposeful job ... visible consequences"): after locks 4, 8 and 11
     the river ends at a town quay whose edge is a number line from 0 to 1. The order names a berth (a number of his own level); he moves the
     boat along the quay mark by mark and ties up there. A wrong berth shows where he tied up and lights the right one; he goes again. ---------- */
  var DOCKS = [4, 8, 11], CARGO = ['flour', 'apples', 'wood', 'bricks', 'oranges', 'potatoes', 'rope', 'paint'];
  function dockFor(n) {
    var k = 0, lv = R.lastLv || R.lv;
    for (var i = 0; i < 60 && !k; i++) { var x = B.item(lv, 5000 + Math.floor(Math.random() * 90000)); if (x && x.kind !== 'pick' && x.g && !x.g.pct && x.k > 0 && x.k < 1000 && x.k % 10 === 0) k = x.k; }
    if (!k) { k = 10 * (1 + Math.floor(Math.random() * 99)); if (k % 100 === 0) k += 30; }
    var t = B.fmt(k), cg = pick(CARGO), big = Math.floor(k / 100), sm = (k % 100) / 10;
    var pl = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }, how = sm ? t + ' is ' + pl(sm, 'small mark') + ' after ' + (big ? B.fmt(big * 100) : '0') + '.'   /* hundredths: the tenths are written over the bollards */
      : big === 5 ? '0.5 is the middle bollard.' : big > 5 ? t + ' is ' + pl(big - 5, 'bollard') + ' after 0.5.' : t + ' is ' + pl(big, 'bollard') + ' after 0.';   /* tenths: only 0, 0.5 and 1 are written */
    return { k: k, t: t, n: n, of: DOCKS.length, town: P.deliv || 0, fmt: B.fmt, cargo: cg, ask: 'Bring the ' + cg + ' to the quay. Tie up at ' + t + '.',
      yes: 'Delivered! The ' + cg + (/s$/.test(cg) ? ' are' : ' is') + ' on the quay at ' + t + '.', why: function (v) { return 'You tied up at ' + B.fmt(v) + '. ' + how + ' It is lit green.'; } };
  }
  function runStretch(str, ln) {
    hush(); busy = true; $('#lock').classList.add('hb-away'); $('#card').classList.add('hb-away'); $('#ctl').classList.add('hb-dim');
    if (str.steam) { shout('Full steam! First try.'); snd('game-sfx-horn', 0.3); }
    var ch0 = Array.isArray(str.ch) ? str.ch[0] : str.ch;
    if (ch0) S.speak(sayMath(ch0.ask.replace('Steer to it!', 'Steer through it.')));
    if (str.dock) { S.speak(str.dock.ask); shout('Delivery ' + str.dock.n + ' of ' + str.dock.of + ': ' + str.dock.cargo + '!'); }
    var kind = R.lv + ':' + (str.dock ? 'd' : str.ch ? 'g' : 'p'), gh = P.ghost || (P.ghost = {}), best = str.dock ? 0 : gh[kind] || 0;
    R.chanRun = window.HBRUN.run($('#play'), str.ch, { chapter: R.L.ch, steam: str.steam, pressure: R.chan.speed, best: best, dock: str.dock || null,
      onDock: function (ok, v) { snd(ok ? 'game-sfx-gate' : 'sfx-bump-1', 0.55); if (ok) setTimeout(function () { snd('sfx-bell-2', 0.4); }, 300); S.speak(sayMath(ok ? str.dock.yes : str.dock.why(v))); },
      onHit: function (b) { snd(b.ok ? 'sfx-bell-2' : 'sfx-bump-1', 0.5); },
      onAsk: function (c) { S.speak(sayMath(c.ask.replace('Steer to it!', 'Steer through it.'))); },
      onRock: function () { snd('sfx-bump-1', 0.45); }, onShort: function () { snd('sfx-bell-2', 0.3); },
      onDone: function (res) {
        R.chanRun = null; $('#lock').classList.remove('hb-away'); $('#card').classList.remove('hb-away'); $('#ctl').classList.remove('hb-dim');
        if (res.skipped) { R.noRun = true; if (ch0) return runChannel(ch0, ln); return next(ln); }
        var v = R.river; v.n++; v.t += res.time; v.hits += res.hits; if (res.shortcut) v.cuts++; if (res.beat) v.beat++;
        if (!str.dock && (!best || res.time < best)) { gh[kind] = res.time; save(); }
        (res.gates || []).forEach(function (g) { var c = R.chan; c.n++; if (g.caught) c.right++; c.log.push({ ok: !!g.caught, t: g.buoy && g.buoy.t });
          if (c.n % 3 === 0) { var last = c.log.slice(-3).filter(function (x) { return x.ok; }).length; c.speed = Math.max(0, Math.min(2, c.speed + (last === 3 ? 1 : last <= 1 ? -1 : 0))); } });
        if (res.gates && res.gates.length > 1) { var gr = res.gates.filter(function (g) { return g.caught; }).length; if (gr === res.gates.length) shout('All ' + gr + ' gates true!'); }
        if (res.beat && !str.dock) shout('You beat your best time!');
        if (res.dock) { (R.docks || (R.docks = [])).push(res.dock); P.deliv = (P.deliv || 0) + 1; save();
          if (P.deliv % 3 === 0 && P.deliv <= 9) shout('The town grows! A new house on the quay.'); else if (res.dock.first) shout('Delivered on the first try!'); }
        next(ln); } });
  }
  function runChannel(ch, ln) {
    hush(); busy = true; $('#lock').classList.add('hb-away'); $('#card').classList.add('hb-away'); $('#ctl').classList.add('hb-dim');
    S.speak(sayMath(ch.ask.replace('Steer to it!', '')));
    R.chanRun = CH.run($('#play'), ch, { speed: R.chan.speed,
      onHit: function (b, el, boat) { var r = FX && FX.rel(el); if (b.ok) { snd('sfx-bell-2', 0.5); if (FX && r) FX.spray(r.x, r.y + r.h / 2, r.w, 26, { col: 'gold', up: 220 }); }
        else { snd('sfx-bump-1', 0.5); if (FX && r) FX.spray(r.x, r.y + r.h / 2, r.w, 14, { up: 140 }); } },
      onDone: function (res) { var c = R.chan; c.n++; if (res.caught) c.right++; c.log.push({ ok: !!res.caught, t: res.buoy && res.buoy.t });
        if (c.n % 3 === 0) { var last = c.log.slice(-3).filter(function (x) { return x.ok; }).length; c.speed = Math.max(0, Math.min(2, c.speed + (last === 3 ? 1 : last <= 1 ? -1 : 0))); }
        R.chanRun = null; $('#lock').classList.remove('hb-away'); $('#card').classList.remove('hb-away'); $('#ctl').classList.remove('hb-dim'); next(ln); } });
  }
  /* a typed answer moves the world (review 1, ingredient 8): the water rises to the number he typed on a gauge sized to the answer,
     so 0.36 for 3.6 stands ten times too low beside the gold mark, and 36 runs over the top */
  function padGauge(k) { var S5 = [1000, 2000, 5000, 10000, 20000, 50000], m = S5.find(function (x) { return x >= k * 1.15; }); return m ? { max: m, step: 100, lab: m / 5, tick: { 1000: 100, 2000: 100, 5000: 500, 10000: 1000, 20000: 1000, 50000: 5000 }[m], pad: true } : null; }
  function showTyped(it, k, right) {
    if (it.kind !== 'pad' || isNaN(k) || k < 0) return false;
    if (!it.g || !it.g.pad) { var pg = padGauge(it.k); if (!pg) return false; it.g = pg; gauge(); }
    $('#play').classList.add('hb-padg'); setWater(Math.min(k, it.g.max)); if (!right) goldMark(it.k);
    if (k > it.g.max) { var wt = at($('#water')); if (FX && wt) FX.spill(wt.x + wt.w * 0.9, wt.y, 40); shout('Way over the top!'); }
    return true;
  }
  /* how hard an item is, for the order inside a run: more places, a named trap, typing, fine marks, bigger numbers */
  function hard(it) { var a = String(it.ans), pl = (a.split('.')[1] || '').length; return pl * 2 + (it.slip != null ? 2 : 0) + (it.kind === 'pad' ? 1 : 0) + (it.g && it.g.step <= 10 ? 1 : 0) + (it.g && it.g.step === 1 ? 1 : 0) + Math.min(2, a.replace(/\D/g, '').length / 3); }
  function form(it) { return it.kind + ':' + String(it.t).replace(/[\d.,\/$%×÷−+]+/g, '#'); }
  function fmtShow(it, k) { var g = it.g; return g && g.pct ? Math.round(k / 10) + '%' : g && g.pre ? g.pre + B.money(Math.round(k / 10)) : B.fmt(k) + (g && g.suf || ''); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ---------- How to do it, and the teaching again after the same mistake twice ---------- */
  function help(it, again) {
    var d = document.createElement('div'); d.className = 'hb-help'; d.setAttribute('role', 'dialog');
    d.innerHTML = '<div class="hb-help-in">' + (again ? '<h2>The same mistake again. Let\u2019s look at how.</h2><p class="hb-whyline">' + esc(it.w) + '</p>' : '<h2>How to do it</h2>') +
      '<ol>' + H.steps(it.lv).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><p class="hb-ex">' + esc(H.example(it.lv, it.ans)) + '</p>' +
      '<div class="hb-help-b"><button class="st-go" id="gotit">' + (again ? 'Keep going' : 'Got it') + '</button>' + (again && FROM ? '<button class="hb-plain" id="relearn">Back to the lesson</button>' : '') + '</div></div>';
    document.body.appendChild(d); S.speak(sayMath(again ? 'The same mistake again. ' + it.w : H.steps(it.lv).join(' ')));
    $('#gotit').onclick = function () { d.remove(); hush(); };
    if ($('#relearn')) $('#relearn').onclick = backToLesson;
  }
  function backToLesson() { try { S.speak(''); if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} window.parent.postMessage('half-done', location.origin); }

  /* ---------- the end of the run: the boat at the top lock, the payoff, the end card ---------- */
  function end() {
    var r = R, ok = r.right, stars = ok >= 12 ? 3 : ok >= PASS ? 2 : 1, pass = ok >= PASS, L = r.L, old = P.lv[r.lv] || {};
    var rec = ok > (old.best || 0) && old.best != null, runBest = Math.max(old.run || 0, r.best || 0);
    P.lv[r.lv] = { pass: old.pass || pass, stars: Math.max(old.stars || 0, stars), best: Math.max(old.best || 0, ok), run: runBest }; P.locks = (P.locks || 0) + r.done; save();
    try { window.__harbourPace = { locks: r.pace, buoys: r.chan.log }; } catch (e) {}
    var chDone = pass && B.levels.filter(function (l) { return l.ch === L.ch; }).every(function (l) { return passed(l.id); });
    hush(); if (K) K.music.play(pass ? 'game-music-play' : 'game-music-play');
    var html = '<h2>' + (pass ? 'The boat is at the top!' : 'Good piloting!') + '</h2>' + S.finish(stars).replace(' on the Locks right first time', ' of ' + RUN + ' locks right the first time') +
      (r.docks && r.docks.length ? '<p class="hb-rec">Deliveries: <b>' + r.docks.length + ' of ' + DOCKS.length + '</b> \u00b7 Tied up right the first time: <b>' + r.docks.filter(function (x) { return x.first; }).length + '</b> \u00b7 Cargo delivered in all: <b>' + (P.deliv || 0) + '</b></p>' : '') +
      (pass ? '' : '<p class="hb-res2">Get ' + PASS + ' of ' + RUN + ' right the first time to reach the top. Try again!</p>') +
      '<p class="hb-rec">' + (rec ? '<b>New best on this stretch!</b> ' : '') + 'Best run: <b>' + runBest + '</b> in a row \u00b7 Locks climbed in all: <b>' + P.locks + '</b>' + (r.chan.n ? ' \u00b7 Buoys: <b>' + r.chan.right + ' of ' + r.chan.n + '</b>' : '') + '</p>' +
      (r.river.n ? '<p class="hb-rec">River time: <b>' + r.river.t.toFixed(1) + ' s</b> \u00b7 Rocks bumped: <b>' + r.river.hits + '</b>' + (r.river.cuts ? ' \u00b7 Shortcuts: <b>' + r.river.cuts + '</b>' : '') + (r.river.beat ? ' \u00b7 Beat your best: <b>' + r.river.beat + '</b> times' : '') + '</p>' : '');
    if (FX) FX.weather(null);
    if (pass && FX && $('#play') && !(K && K.still && K.still())) { var pr = at($('#play')); FX.show(pr.w * 0.62, pr.h * 0.28, pr.w * 0.5, 7); snd('game-jingle-chapter', 0.5); setTimeout(pay, 1500); } else pay();
    function pay() { var hr = document.querySelector('.hb-run'); if (hr) hr.remove(); r.lk = null;   /* the canal stops drawing under the payoff (it ends its own loop) */
      K.payoff({ bg: r.PL.bg, ground: 4, focus: { x: 52, y: 18, zoom: 1.5 }, phone: 52, alt: 'The shul at the top of the locks, its windows lit', line: chDone ? 'The cargo is at the shul. Shabbos is ready!' : pass ? 'The boat is at the top lock!' : 'Good try. The boat will climb next time.',
      stars: stars, go: 'Next', who: pass ? [{ pic: PIC.front, alt: 'Yossi the pilot cheers', side: 'left', h: 56 }, { pic: PIC.keeper, alt: 'The lock keeper waves', side: 'right', h: 56 }] : [], onDone: card }); }
    function card() {
      var nx = B.levels.find(function (l) { return l.n > L.n && !passed(l.id); }) || B.levels.find(function (l) { return !passed(l.id); });
      if (FROM) {
        $('#ui').innerHTML = '<div class="hb-end" style="background-image:url(' + r.PL.bg + ')"><div class="hb-endcard">' + html + '<div class="hb-endb"><button class="st-go" id="go">Back to the lesson</button><button class="hb-plain" id="more">' + (pass ? 'Play on' : 'Try again') + '</button></div></div></div>';
        S.speak(pass ? 'The boat is at the top!' : 'Good piloting! Try again.'); $('#go').onclick = backToLesson;
        $('#more').onclick = function () { start(pass ? (B.levels.find(function (l) { return l.skill === L.skill && !passed(l.id); }) || nx || L).id : r.lv); };
        return;
      }
      $('#ui').innerHTML = '<div class="hb-end" style="background-image:url(' + r.PL.bg + ')"><div class="hb-endcard">' + html + '<div class="hb-endb"><button class="st-go" id="go">' + (pass ? 'Next stretch' : 'Try again') + '</button><button class="hb-plain" id="tomap">The map</button></div></div></div>';
      S.speak(pass ? 'The boat is at the top!' : 'Good piloting! Try again.');
      $('#go').onclick = function () { start(pass ? (nx || L).id : r.lv); }; $('#tomap').onclick = map;
    }
  }

  /* for the tests: the state, and his answer (a fill sets the water first) */
  window.__harbour = { B: B, pause: function (on) { pause(on); }, state: function () { return { paused: !!document.querySelector('.hb-pause'), R: R, cur: cur, busy: busy, seq: seq, chan: R && R.chanRun ? true : false }; }, channel: function () { return R && R.chanRun; },
    answer: function (v) { if (!cur || busy) return; if (cur.it.kind === 'fill') { setWater(B.toK(v)); check(B.fmt(cur.val)); } else { cur.typed = String(v); check(cur.typed); } } };
  if (Q.get('skill') || Q.get('lv')) start(firstLevel().id); else title();
})();
