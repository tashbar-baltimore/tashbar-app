/* v2/app/games/word-tower/game.js: THE WORD TOWER (seat GAME6, PROMPT-V6 section 2 step 3.3), the reading game.
   STORY: a storm rolls over the bay at night, and the workboat is still out in the waves. Only the beam of the lighthouse on iron legs can guide it.
   Each message from the boat is read and answered right, and the beam guides the boat one step closer; a run of right answers makes
   the lamp burn brighter; the last stretch is the rocks by the harbor (music swells, the rain gets heavier); the payoff is the boat at
   the dock at sunset. The skill is the action: he aims the beam at the word or the sentence of the message that answers, or lights the
   lantern that answers.
   PICTURES (RULES 17): the B5 lighthouse book paintings in art/ (/pics/core-c45-b5-cover.webp, /pics/core-c45-b5-ch2.webp,
   /pics/core-c45-b5-ch5.webp, /pics/core-c45-b5-ch6.webp, /pics/core-c45-b5-ch9.webp, /pics/core-c45-b5-ch12.webp). The cut-outs of order GAME6-1
   (placed 2026-12-21): the crew boys beside each message (/pics/game-wt-crew-1.webp pointing, -2 cheering after a right, -3 ducking after a
   miss), the workboat Shoshana sailing on the sea chart (/pics/game-wt-workboat-1.webp; -2 tied at the dock when she is home), Reb Shimon
   at the dock end of the chart with his lantern (/pics/game-wt-reb-shimon-1.webp; -2 cheering on a run of 3 and when she is home) and in
   How to do it. Code draws only light, rain and spray.
   SOUND: /sounds/game-music-play.mp3, /sounds/game-music-boss.mp3, /sounds/sfx-rain.mp3, /sounds/sfx-thunder-1.mp3,
   /sounds/game-sfx-crystal.mp3, /sounds/sfx-splash-1.mp3, /sounds/sfx-splash-2.mp3, /sounds/sfx-bell-2.mp3, /sounds/sfx-bell-3.mp3, /sounds/sfx-streak-4.mp3, /sounds/sfx-whoosh-2.mp3, /sounds/game-sfx-horn.mp3, /sounds/game-jingle-summit.mp3, /sounds/sfx-streak-3.mp3, /sounds/game-sfx-fog.mp3.
   THE RUN (G-TOWER, MONDAY section 2, 2026-12-22): the boat really sails in the painting's sea, from far out to Reb Shimon at the dock.
   Each message puts rocks on her way; his right answer lights the gap and she surges through it (spray on the rocks as she passes); a
   miss: a harmless wave shoves her back. The last 3 are the rocks: bigger, closer, a near miss each time. A gull rides along for a laugh
   (it gets splashed, never him). Cut-outs from art/: /pics/game-rock-2-flat.webp, /pics/game-harbour-gull-up.webp,
   /pics/game-harbour-gull-down.webp, /pics/game-plank-2-flat.webp (the dock), the workboat and Reb Shimon above; sound /sounds/sfx-bump-1.mp3. Code draws only light and spray.
   SOMETHING NEW (GREAT-GAMES 7): the floors take turns: a storm night, a fog night (each right answer cuts the fog), a two-boat night
   (Captain Turner's boat comes in on the second half, and his messages come with his picture).
   Money: the stage shows the server's rates as PREVIEW only. Right or wrong: only TOWERBANK.judge says.
   THE HANDOFF (games/half.js): ?skill=<code>&from=lesson opens that lesson's floor; the end card's gold button is "Back to the lesson". */
(function () {
  var B = window.TOWERBANK, S = window.STAGE, K = window.GKIT, $ = function (q) { return document.querySelector(q); };
  var PIC = { cover: '/pics/core-c45-b5-cover.webp', waves: '/pics/core-c45-b5-ch2.webp', climb: '/pics/core-c45-b5-ch5.webp', watch: '/pics/core-c45-b5-ch6.webp', dock: '/pics/core-c45-b5-ch12.webp', capt: '/pics/core-c45-b5-ch9.webp',
    boat: '/pics/game-wt-workboat-1.webp', docked: '/pics/game-wt-workboat-2.webp', shimon: '/pics/game-wt-reb-shimon-1.webp', shimonYes: '/pics/game-wt-reb-shimon-2.webp',
    rock: '/pics/game-rock-2-flat.webp', plank: '/pics/game-plank-2-flat.webp', gullUp: '/pics/game-harbour-gull-up.webp', gullDown: '/pics/game-harbour-gull-down.webp',
    crew: { wait: '/pics/game-wt-crew-1.webp', happy: '/pics/game-wt-crew-2.webp', sad: '/pics/game-wt-crew-3.webp' } };
  var ALT = { wait: 'Tzvi Hirsch and Moishy point out to sea', happy: 'Tzvi Hirsch and Moishy cheer', sad: 'Tzvi Hirsch and Moishy duck from a wave' };
  var TWIST = { storm: 'Guide the boat home.', fog: 'Fog on the bay! Cut through it.', two: 'Two boats are out tonight!' };
  var RUN = 8, FINAL = 3;
  var Q = new URLSearchParams(location.search), FROM = Q.get('from') === 'lesson'; var FASTT = Q.get('fast') === '1';
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var STARS = {}; try { STARS = JSON.parse(localStorage.getItem('wt-stars') || '{}'); } catch (e) {}
  var R = null, cur = null, busy = false, seen = false;
  try { seen = localStorage.getItem('wt-seen') === '1'; } catch (e) {}
  var rain = null;
  function ambience(on) { if (!rain) { rain = new Audio('/sounds/sfx-rain.mp3'); rain.loop = true; rain.volume = 0.18; } try { if (on && !S.mute) { var p = rain.play(); if (p && p.catch) p.catch(function () {}); } else rain.pause(); } catch (e) {} }
  function hush() { if (K && K.hush) K.hush(); else S.speak(''); }

  /* ---------- the title and the tower (the map) ---------- */
  function title() {
    $('#ui').innerHTML = '<div class="wt-title" style="background-image:url(' + PIC.cover + ')"><div class="wt-title-in"><h1>The Word Tower</h1>' +
      '<p>A storm! Read each message. Help the boat get home.</p><button class="wt-gold" id="go">Start</button></div></div>';
    $('#go').onclick = function () { ambience(true); if (!seen && K) story(map); else map(); };
  }
  function story(done) {
    $('#ui').innerHTML = '';
    K.opening({ title: 'The Word Tower', music: 'game-music-play',
      scenes: [
        { bg: PIC.cover, focus: { x: 50, y: 22, zoom: 1 }, alt: 'A lighthouse on iron legs in a stormy bay at night', line: 'A big storm rolls over the bay tonight.' },
        { bg: PIC.waves, alt: 'Reb Shimon and the boys on the workboat in steep waves', line: 'The workboat is still out in the big waves.' },
        { bg: PIC.climb, alt: 'Reb Shimon climbs the stairs to the lantern room while the boys watch', line: 'Their radio is broken! They flash us lines from their reading book.' },
        { bg: PIC.cover, focus: { x: 50, y: 22, zoom: 1.4 }, alt: 'The lamp of the lighthouse shines in the storm', line: 'Answer each one right, and our beam shows them the way home.' }],
      onDone: function () { seen = true; try { localStorage.setItem('wt-seen', '1'); } catch (e) {} done(); } });
  }
  var MEDS = {}; try { MEDS = JSON.parse(localStorage.getItem('wt-medal') || '{}'); } catch (e) {}   /* G-TOWER pass 3: the lantern he earned on each floor shows on the tower */
  function map() {
    hush(); if (K) K.music.play('game-music-play');
    var floors = B.levels.slice().reverse().map(function (l) {
      var st = STARS[l.id] || 0, lvl = l.skill.match(/L0(\d)/)[1];
      return '<button class="wt-floor' + (st ? ' done' : '') + '" data-lv="' + l.id + '"><span class="wt-fl">Level ' + lvl + '</span><b>' + esc(l.name) + '</b>' +
        '<span class="wt-st">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= st ? 'on' : '') + '">★</i>'; }).join('') + '</span>' + (MEDS[l.id] ? '<span class="wt-lan sm m' + MEDS[l.id] + ' on" title="' + ['', 'Bronze', 'Silver', 'Gold'][MEDS[l.id]] + ' lantern"><i></i></span>' : '') + '</button>';
    }).join('');
    $('#ui').innerHTML = '<div class="wt-map" style="background-image:url(' + PIC.watch + ')"><div class="wt-map-in"><h1>The Word Tower</h1><p class="wt-home">' + home() + '</p><p class="wt-sub">Pick a floor. Each one is a night of messages.</p>' +
      '<div class="wt-floors">' + floors + '</div><button class="wt-plain" id="again">Watch the story</button></div></div>';
    [].forEach.call(document.querySelectorAll('.wt-floor'), function (b) { b.onclick = function () { start(b.dataset.lv); }; });
    $('#again').onclick = function () { story(map); };
  }

  /* progress he keeps (GREAT-GAMES 8): every floor finished brought a boat home and lights its lantern on the map */
  function home() { var n = 0, st = 0; B.levels.forEach(function (l) { if (STARS[l.id]) { n++; st += STARS[l.id]; } });
    return '<b>' + n + '</b> of ' + B.levels.length + ' boats brought home · <b>' + st + '</b> ★'; }
  /* ---------- a night: 8 messages, the last 3 by the rocks ----------
     GAME6-1 review (REV4): the painting fills the screen (mirrored, so its painted beam points at the messages), the message card sits
     over the sea, the beam swings onto what he taps, the workboat (in the spyglass, painted: ch2) comes closer with each right answer,
     and a boy of the crew (ch6) at the lamp reacts. A miss never shows the answer: the wave hits, his choice goes dim, and he finds it. */
  /* warm humor from the crew (MONDAY, Meir 2026-12-22: "funny and exciting ... never laughing at a wrong answer"): only after a right answer */
  var JOKE = { calm: ['The gull is racing us!', 'The gull wants to read too!', 'Hold on to your hat, Moishy!', 'Reb Shimon is smiling. I can tell!', 'Even the gull is cheering!', 'Splash! Our hats are soaked. We are fine!'],
    rocks: ['That rock was close! We made it.', 'The gull got wet. We stayed dry!', 'Right between the rocks!', 'Phew! Past the rocks!'] };
  var BOY = { right: ['Right!', 'Closer!', 'The boat is closer!', 'I see the boat!', 'Keep reading!'], wrong: ['Read it again!', 'Look again!', 'Hold on!'], again: 'There it is!' };
  var HOW = {
    pick: ['Read the question.', 'Read each sentence. Ask: does this one show the answer?', 'Find the one that does.', 'Tap the lantern that says the same.'],
    fill: ['Read the sentence.', 'Try each bank word in the blank.', 'Tap the word that makes it true.'],
    word: ['Read the question: what must you find?', 'Read the message word by word.', 'Tap the word that answers it.'],
    line: ['Read the question.', 'Read each sentence. Ask: does this one show it?', 'Tap the one that does.'],
    clue: ['Read the question first.', 'Read each sentence. Ask: does this one help answer it?', 'The clue is the sentence that shows the answer. Tap it.', 'Then light the lantern that says the same.'] };
  /* REV-K1-TOWER SHOULD: Level 1 How to do it in a first reader's words */
  var HOW1 = { word: ['Hear the question again. Tap the speaker.', 'Who means a person. What means a thing. A spot means a place.', 'Look at each word. Tap the one that answers.'],
    line: ['Hear the question again. Tap the speaker.', 'Look at each sentence. Ask: does this one answer it?', 'Tap that sentence.'] };
  function start(lv) {
    document.body.classList.remove('wt-sail');
    var l = B.by[lv]; if (!l) return map();
    S.mount({ grower: { label: 'first try', slots: RUN }, key: 'word-tower' });   /* G-TOWER pass 4: it fills only on a first-try right answer, so it says so (was 'trip home') */
    R = { mode: ['storm', 'fog', 'two'][l.n % 3], lv: lv, l: l, queue: shuf(l.items.map(function (d, i) { return i; })).slice(0, RUN), done: 0, firsts: 0, boat: 0, final: false, k: 0, ang: 25 };
    $('#ui').innerHTML = '<div class="wt-play wt-m-' + R.mode + '" id="play"><div class="wt-blur" style="background-image:url(' + PIC.cover + ')"></div>' +
      '<div class="wt-scene" id="scene"><div class="wt-paint" id="paint" style="background-image:url(' + PIC.cover + ')" role="img" aria-label="The lighthouse in the storm"><i class="wt-swell"></i><i class="wt-swell b"></i></div>' +
      '<div class="wt-sea" id="sea"><i class="wt-gap" id="gap"></i>' + [0, 1, 2].map(function (j) { return '<img class="wt-rock" id="rock' + j + '" src="' + PIC.rock + '" alt="">'; }).join('') +
      '<img class="wt-docked" id="docked" src="' + PIC.docked + '" alt="The Shoshana tied up at the dock">' +
      '<img class="wt-dock" id="dock" src="' + PIC.plank + '" alt="">' +
      '<img class="wt-shimon" id="shimon" src="' + PIC.shimon + '" alt="Reb Shimon waits at the dock with his lantern">' +
      '<div class="wt-ship" id="ship" role="img" aria-label="The Shoshana in the waves"><div class="wt-hull"><i class="wt-wake"></i><img id="shipimg" src="' + PIC.boat + '" alt=""><span class="wt-shipname" id="shipname"></span></div></div>' +
      '<div class="wt-gull" id="gull"><img src="' + PIC.gullUp + '" alt=""><img src="' + PIC.gullDown + '" alt=""></div>' +
      [0, 1, 2, 3, 4, 5].map(function () { return '<i class="wt-splash"></i>'; }).join('') + '</div>' +
      '<div class="wt-rain"></div><div class="wt-fog"><i></i><i></i></div><div class="wt-beam" id="beam"></div><div class="wt-lamp" id="lamp"></div><div class="wt-flash" id="flash"></div></div>' +
            '<div class="wt-gallery" id="gal"></div>' +
      '<div class="wt-top"><div id="hud"></div><div class="wt-tag" id="tag"></div></div>' + '<button class="wt-pz" id="pz" type="button" aria-label="Pause"><i class="wt-pzi"></i>Pause</button>' +
      '<div class="wt-right"><div class="wt-card" id="card"></div></div>' +
      '<div class="wt-aim" id="aim"></div><div class="wt-spot" id="spot"></div></div>';
    place(); hud(); if (K) K.music.play('game-music-play'); ambience(true); sea(); $('#pz').onclick = function () { pause(true); }; tag();
    S.banner('<b>' + esc(l.name) + '.</b> ' + (innerWidth < 600 ? '' : TWIST[R.mode]));
    if (R.mode === 'fog' && K) setTimeout(function () { K.sound('game-sfx-fog', 0.5); }, 300);
    setTimeout(next, 1700);   /* the first message comes when the banner has gone, so nothing covers it */
  }
  /* THE SAIL HOME (G-TOWER, MONDAY "GAME LOOP FIRST"): on a screen with 3D, he steers the Shoshana himself (sail.js); the painting stays
     as the picture behind the title, the map and the end, and as the whole night on a screen without 3D (?flat=1). */
  function sea() {
    var SV = window.WTSAIL; R.sail = null; if (!SV || SV.failed) return;
    var lv = R.lv, k0 = R.k, mountIt = function () { if (!R || R.lv !== lv || R.sail || !$('#play')) return;
      R.sail = SV.mount($('#play'), { mode: R.mode, two: R.mode === 'two', total: RUN, still: function () { return K && K.still && K.still(); },
        onPick: function (j) { var b = [].filter.call(document.querySelectorAll('#card .wt-lantern'), function (x) { return x.dataset.v === (cur && cur.opts || [])[j]; })[0];
          if (b && !busy && !b.disabled) choose(b); else R.sail.miss(null); },
        onPassed: function () { if (R.waitPass) { R.waitPass = false; next(); } },
        onRock: function () { if (K) K.sound('sfx-bump-1', 0.35); },
        easy: easy(),   /* K1-TOWER: a first reader is never bumped by rocks while he reads, and the sea's lines are said aloud */
        onSay: function (t) { if (!easy() || S.mute) return; var now = Date.now(), ss = window.speechSynthesis;   /* REV-K1-TOWER MUST-1: a sea line never cuts another line */
          if (!ss || ss.speaking || ss.pending || now - (R.seaT || 0) < 3000) return; R.seaT = now; R.seaSaid = (R.seaSaid || 0) + 1; S.speak(t); },
        onPass: function () { if (K) K.sound('game-sfx-horn', 0.35); boy('We passed Captain Turner! He waves.', 'happy'); },
        onHome: function () { if (R.homeWait) { R.homeWait = false; end(); } } });
      if (!R.sail) return; $('#play').classList.add('wt-3d'); document.body.classList.add('wt-sail'); if (window.__wtRobot) R.sail.drive({});
      if (cur && R.k === k0 + 1 && cur.d) R.sail.gate(cur.d[0] === 'pick' ? 'pick' : 'tap', cur.d[0] === 'pick' && !cur.clue ? cur.opts : null, R.final); phase(R.phase || ''); };
    if (SV.ready) mountIt(); else SV.whenReady(function (ok) { if (ok) mountIt(); });
  }
  /* the lamp: where it is in the painting (the painting is mirrored: x 0.483 of its width, y 0.157 of its height), wherever it is cropped */
  /* the phone: a tall message card leaves little sea; slide the painting up (at most 14% of it, the lamp may go under the HUD) so the boat keeps room */
  function fitPhone() {
    var p = $('#paint'), c = $('#card'); if (!p || !c) return; p.style.top = ''; if (!phone()) return;
    var r = p.getBoundingClientRect(), cr = c.getBoundingClientRect(); if (!cr.height) return;
    var need = r.top + r.height * 0.63 + 92 - (cr.top - 4), up = Math.max(0, Math.min(r.height * 0.14, need));
    if (up > 0) p.style.top = (-up) + 'px';
  }
  function place() {
    fitPhone(); var p = $('#paint'); if (!p || !R) return; var r = p.getBoundingClientRect(), k = Math.max(r.width / 825, r.height / 1100), ox = (r.width - 825 * k) / 2;
    R.lx = r.left + ox + 0.483 * 825 * k; R.ly = r.top + 0.157 * 1100 * k;
    var sc = $('#play'); sc.style.setProperty('--lx', R.lx + 'px'); sc.style.setProperty('--ly', R.ly + 'px');
    /* the gallery of the house (y 0.59 of the painting), between x 0.24 and 0.76: where the three lanterns hang */
    sc.style.setProperty('--gx', (r.left + ox + 0.24 * 825 * k) + 'px'); sc.style.setProperty('--gw', (0.52 * 825 * k) + 'px'); sc.style.setProperty('--gy', (r.top + 0.59 * 1100 * k) + 'px'); seaBox(); boat(); if (cur) rocks(); if (R.sail) R.sail.resize();
  }
  /* the workboat in the spyglass comes closer (bigger, nearer the tower) with each right answer; on a two-boat night Captain Turner's boat
     comes in on the second half; in fog, each right answer cuts some of the fog away */
  function boat() { var sc = $('#play'); if (!sc || !R) return; var h = RUN / 2, two = R.mode === 'two' && R.done >= h;
    var bp = R.mode === 'two' ? (two ? (R.boat - h) / h : R.boat / h) : R.boat / RUN; bp = Math.max(0, Math.min(1, bp)); sc.style.setProperty('--bp', bp);
    var home = R.done >= RUN, im = $('#shipimg'), nm = $('#shipname'), sh = $('#ship');
    if (sh && two !== !!R.two) { R.two = two; sh.classList.toggle('capt', two); if (nm) nm.textContent = two ? 'Captain Turner' : '';
      var dk = $('#docked'); if (dk) dk.classList.toggle('on', two);   /* the Shoshana waits at the dock; Captain Turner's boat starts far out */
      if (two) { sh.style.transition = 'none'; ship(0); void sh.offsetWidth; sh.style.transition = ''; } }
    if (im) im.src = home && !two ? PIC.docked : PIC.boat;
    ship(bp, R.zoomed);
    sc.style.setProperty('--night', Math.min(1, R.done / RUN));
    sc.style.setProperty('--fog', R.mode === 'fog' ? Math.max(0.1, 0.85 - R.boat / RUN * 0.75) : 0); }
  function step() { return R.mode === 'two' ? 2 / RUN : 1 / RUN; }
  function bpNow() { return parseFloat(($('#play') || document.body).style.getPropertyValue('--bp')) || 0; }
  /* THE RUN: the sea of the painting (below the lanterns), the boat's way from far out to the dock, the rocks of each message */
  function seaBox() {
    var sea = $('#sea'), p = $('#paint'); if (!sea || !p || !R) return null;
    var r = p.getBoundingClientRect(), phone = innerWidth <= 760, top = r.top + r.height * (phone ? 0.63 : 0.70), bot = r.top + r.height * 0.975;
    if (phone) { var c = $('#card'), cr = c && c.getBoundingClientRect(); if (cr && cr.height) bot = Math.min(bot, cr.top - 4); }
    var h = Math.max(70, bot - top); top = bot - h;
    sea.style.left = r.left + 'px'; sea.style.top = top + 'px'; sea.style.width = r.width + 'px'; sea.style.height = h + 'px';
    R.sea = { w: r.width, h: h, bw: Math.min(phone ? 150 : 230, r.width * (phone ? 0.38 : 0.36), h * (phone ? 1.35 : 1.25)), phone: phone }; return R.sea;
  }
  function path(p) { p = Math.max(0, Math.min(1, p)); var s = R.sea; return { x: s.w * (0.84 - 0.6 * p), y: s.h * (0.34 + 0.38 * p), k: 0.58 + 0.42 * p }; }
  function ship(p, quick) {
    var el = $('#ship'); if (!el || !R || !R.sea) return; var q = path(p), bw = R.sea.bw;
    el.style.width = bw + 'px'; el.style.transitionDuration = quick ? '.45s' : '';
    el.style.transform = 'translate(' + (q.x - bw / 2) + 'px,' + (q.y - bw * 0.6) + 'px) scale(' + q.k + ')'; R.shipAt = q;
    var g = $('#gull'); if (g) { g.style.width = bw * 0.6 + 'px'; g.style.transform = 'translate(' + (q.x + bw * 0.05 * q.k) + 'px,' + (q.y - bw * 0.95 * q.k - 6) + 'px) scale(' + q.k + ')'; }
    var s = $('#shimon'), d = $('#docked'), z = Math.min(R.sea.h * 1.05, phone() ? 84 : 170);
    var dw = z * 1.25, dkp = $('#dock'); if (dkp) { dkp.style.width = dw + 'px'; dkp.style.left = (-z * 0.12) + 'px'; dkp.style.top = (R.sea.h - dw * 0.33) + 'px'; }
    if (s) { s.style.height = z + 'px'; s.style.left = (R.sea.w * 0.01) + 'px'; s.style.top = (R.sea.h - dw * 0.3 - z * 0.93) + 'px'; }
    if (d) { d.style.width = bw * 0.8 + 'px'; d.style.left = (R.sea.w * 0.01 + z * 0.35) + 'px'; d.style.top = (R.sea.h - bw * 0.7) + 'px'; }
  }
  function phone() { return innerWidth <= 760; }
  /* each message puts rocks on her way; the gap between them is where a right answer sends her (the last 3: three rocks, bigger, closer) */
  function rocks() {
    if (!R.sea) return; var q = path(bpNow() + step() * 0.55), bw = R.sea.bw * q.k, n = R.final ? 3 : 2, gap = $('#gap');
    var spots = [[-0.72, -0.08], [0.7, 0.12], [0.05, -0.45]];   /* either side of her way, the third ahead (review 2: seated in the water, never under her) */ R.rockAt = [];
    for (var j = 0; j < 3; j++) { var r = $('#rock' + j); if (!r) continue; var sz = bw * (R.final ? 0.72 : 0.56) * (j === 2 ? 0.85 : 1) * (R.sea.phone ? 0.75 : 1), x = Math.max(R.sea.w * 0.36 + sz * 0.4, q.x + spots[j][0] * bw), y = Math.max(R.sea.h * 0.4, Math.min(R.sea.h * 0.97, q.y + spots[j][1] * bw * (R.final ? 0.82 : 1)));
      r.style.width = sz + 'px'; r.style.transform = 'translate(' + (x - sz / 2) + 'px,' + (y - sz * 0.6) + 'px)'; r.classList.remove('pass', 'on'); void r.offsetWidth;
      if (j < n) { r.classList.add('on'); R.rockAt.push({ x: x, y: y }); } }
    if (gap) { gap.style.width = bw * 1.1 + 'px'; gap.style.height = bw * 0.5 + 'px'; gap.style.transform = 'translate(' + (q.x - bw * 0.55) + 'px,' + (q.y - bw * 0.3) + 'px)'; gap.classList.remove('lit', 'half'); }
  }
  function splash(x, y, big) { var s = document.querySelectorAll('#sea .wt-splash'); if (!s.length || !R.sea) return; R.sp = ((R.sp || 0) + 1) % s.length; var o = s[R.sp], z = R.sea.bw * (big ? 0.7 : 0.5) * (R.shipAt ? R.shipAt.k : 1);
    o.style.width = o.style.height = z + 'px'; o.style.left = (x - z / 2) + 'px'; o.style.top = (y - z * 0.95) + 'px'; o.classList.remove('go'); void o.offsetWidth; o.classList.add('go'); }
  function restart(el, c) { if (!el) return; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); }
  /* a right answer: the beam lights the gap and she surges through it; spray flies off the rocks as she passes (a near miss by the rocks) */
  function sail(fast) {
    var g = $('#gap'); if (g) g.classList.add('lit'); restart($('#ship .wt-hull'), fast ? 'surge2' : 'surge');
    var at = (R.rockAt || []).slice(), fin = R.final;
    setTimeout(function () { at.forEach(function (a, j) { setTimeout(function () { splash(a.x, a.y, fin); }, j * 110); });
      [0, 1, 2].forEach(function (j) { var r = $('#rock' + j); if (r && r.classList.contains('on')) r.classList.add('pass'); });
      if (fin) { restart($('#play'), 'wt-shake'); var gl = $('#gull'); if (gl) restart(gl, 'shoo'); if (K) K.sound('sfx-splash-1', 0.5); } }, fast ? 200 : 380);
  }
  /* a miss: a harmless wave shoves her back from the rocks; the gull flaps; nobody laughs at him */
  function bonk() { restart($('#ship .wt-hull'), 'bonk'); var a = R.shipAt; if (a && R.sea) splash(a.x - R.sea.bw * a.k * 0.38, a.y + R.sea.bw * a.k * 0.05, true); var gl = $('#gull'); if (gl) restart(gl, 'flap');
    if (K) setTimeout(function () { K.sound('sfx-bump-1', 0.4); }, 120); }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); } var l = $('#lamp'); if (l) l.style.setProperty('--glow', Math.min(1, 0.35 + S.streak * 0.13)); if (K) K.music.level(S.streak); }
  function boy(line, mood) { var b = $('#bub'), f = $('#boy'); if (R && R.sail && phone()) R.sail.say(line, mood === 'happy'); if (!b) return; b.textContent = line; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
    if (f) { var m = PIC.crew[mood] ? mood : 'wait'; f.src = PIC.crew[m]; f.alt = ALT[m]; f.className = 'wt-boy ' + mood; void f.offsetWidth; f.classList.add('go'); } }
  /* Reb Shimon at the dock: his lantern up while the boat is out; he cheers on a run of 3 and when she is home */
  function shimon(yes) { var r = $('#shimon'); if (!r) return; r.src = yes ? PIC.shimonYes : PIC.shimon; r.alt = yes ? 'Reb Shimon cheers at the dock' : 'Reb Shimon waits at the dock with his lantern';
    r.classList.remove('go'); void r.offsetWidth; if (yes) r.classList.add('go'); }

  /* K1-TOWER (pre-reader bar, docs/v2-all/K1-GAME-OVERHAUL.md): Level 1 is for first readers */
  function easy() { return !!(R && /^R1-/.test(R.lv)); }
  /* Watch me: before his first message on a Level 1 floor, a hand shows one move on a message of its own (never his, never scored).
     It works with the sound off: the hand moves, the word lights, the crew boy's bubble says it. */
  var DEMO = { word: { msg: 'Mendy has a red ball.', ask: 'Who has a red ball?', ans: 'Mendy', say: 'Who means a person. Mendy is a person. I tap Mendy.' },
    line: { msg: 'Yossi gets up. He eats. He runs to shul.', ask: 'What does Yossi do first?', ans: 'Yossi gets up.', say: 'First means the start. I tap the first one.' },
    pick: { msg: 'The cat naps on the mat.', ask: 'Where does the cat nap?', ans: 'on the mat', opts: ['a hat', 'on the mat', 'at noon'], say: 'Where means a place. The mat is a place. I tap on the mat.' } };
  function demo(kind, done) {
    var D = DEMO[kind] || DEMO.word, card = $('#card'); R.demoed = R.lv; R.demo = { kind: kind, shown: 0 };
    if (R.sail) R.sail.pause(true);
    var msg = kind === 'pick' ? esc(D.msg) : (kind === 'line' ? D.msg.match(/[^.]+\./g).map(function (x) { x = x.trim(); return '<span class="wt-dv' + (x === D.ans ? ' ans' : '') + '">' + esc(x) + '</span>'; }).join(' ')
      : D.msg.split(' ').map(function (x) { var w = x.replace(/[.,]/g, ''); return '<span class="wt-dv' + (w === D.ans ? ' ans' : '') + '">' + esc(x) + '</span>'; }).join(' '));
    card.innerHTML = '<div class="wt-demo" aria-live="polite"><div class="wt-lamprow"><img class="wt-boy" src="' + PIC.crew.wait + '" alt="' + ALT.wait + '"><span class="wt-bub on">Watch me first.</span></div>' +
      '<div class="wt-msg"><span class="wt-from">Watch me</span>' + msg + '</div><div class="wt-dask"><b>' + esc(D.ask) + '</b></div>' +
      (kind === 'pick' ? '<div class="wt-lanterns">' + D.opts.map(function (o, j) { return '<span class="wt-lantern c' + j + ' wt-dv' + (o === D.ans ? ' ans' : '') + '"><span>' + esc(o) + '</span></span>'; }).join('') + '</div>' : '') +
      '<p class="wt-dsay">Watch me first.</p><button class="wt-plain wt-dgo" type="button">My turn</button></div><i class="wt-hand" aria-hidden="true"></i>';
    var hand = card.querySelector('.wt-hand'), bub = card.querySelector('.wt-bub'), dsay = card.querySelector('.wt-dsay'), T = [], over = false;
    var finish = function () { if (over) return; over = true; T.forEach(clearTimeout); hush(); if (R.sail) R.sail.pause(false); done(); };
    card.querySelector('.wt-dgo').onclick = finish;
    S.speak('Watch me first. ' + D.ask + ' ' + D.say);
    T.push(setTimeout(function () { var a = card.querySelector('.wt-dv.ans'); if (!a) return; var c = card.getBoundingClientRect(), r = a.getBoundingClientRect();
      hand.style.left = (r.left - c.left + r.width / 2) + 'px'; hand.style.top = (r.top - c.top + r.height * 0.6) + 'px'; hand.classList.add('on'); R.demo.shown = 1; }, FASTT ? 100 : 1200));
    T.push(setTimeout(function () { var a = card.querySelector('.wt-dv.ans'); if (a) a.classList.add('lit'); hand.classList.add('tap'); bub.textContent = dsay.textContent = D.say; if (K) K.sound('sfx-bell-2', 0.4); }, FASTT ? 250 : 2600));
    T.push(setTimeout(function () { bub.textContent = dsay.textContent = 'Now you do it.'; card.querySelector('.wt-dgo').classList.add('wt-gold'); }, FASTT ? 400 : 5600));
    var t0 = Date.now(), iv = setInterval(function () { if (over) return clearInterval(iv); var dt = Date.now() - t0, talk = !S.mute && window.speechSynthesis && speechSynthesis.speaking;
      if (dt >= (FASTT ? 700 : 8000) && (!talk || dt > 16000)) { clearInterval(iv); finish(); } }, 150);   /* the line is never cut: it ends when the voice has finished */
  }
  /* one reminder when he has not touched anything for a while: the question again, said aloud (never the answer) */
  var IDLE_MS = 12000;
  function armIdle() { if (!R) return; clearTimeout(R.idleT); var seq = cur.seq;
    var chk = function () { if (!R || !cur || cur.seq !== seq || cur.idled) return;
      if (busy || R.paused || boxNow() || document.querySelector('.wt-coach')) { R.idleT = setTimeout(chk, 2000); return; }
      cur.idled = true; R.reminders = (R.reminders || 0) + 1; var hint = PHASE[cur.clue ? 'clue' : cur.d[0]] || '';
      boy('Read it with me: ' + cur.d[2], 'wait'); S.speak((easy() ? cur.say : cur.d[2]) + ' ' + hint.replace(/ Or steer.*$/, '')); };   /* Level 1: quiet a while, the message is read with him */
    R.idleT = setTimeout(chk, IDLE_MS); }
  ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { if (R && cur && !cur.idled && R.idleT && $('#play')) armIdle(); }, true); });
  function next() {
    if (R && R.paused) { R.resumeNext = true; return; }
    hush(); busy = false;
    if (!R.queue.length) return end();
    if (easy() && R.k === 0 && R.demoed !== R.lv && !R.final) { busy = true; var k0 = R.l.items[R.queue[0]][0]; return demo(k0 === 'pick' && R.l.items[R.queue[0]][6] ? 'line' : k0, next); }
    if (!R.final && R.done >= RUN - FINAL) { R.final = true; $('#scene').classList.add('wt-storm'); if (K) K.music.play('game-music-boss'); S.banner(innerWidth < 600 ? '<b>The rocks!</b>' : '<b>The rocks!</b> Three more messages to bring them in.');
      busy = true; var oc = $('#card'), og = $('#gal'); if (oc) oc.innerHTML = ''; if (og) og.innerHTML = ''; return setTimeout(next, 1700); }   /* the banner first, then the message (review 2 MUST 1) */
    var i = R.queue.shift(), d = R.l.items[i];
    cur = { i: i, d: d, missed: false, seq: ++R.k, t0: Date.now() };
    S.item();
    var card = $('#card'), kind = d[0], capt = R.mode === 'two' && R.done >= RUN / 2;
    var clue = kind === 'pick' && d[6]; cur.clue = !!clue;   /* find the clue first, then the lantern */
    var msg = d[1] ? (kind === 'word' ? words(d[1]) : kind === 'line' || clue ? sentences(d[1], d[7]) : plain(d[1], d[7])) : '';
    card.innerHTML = '<div class="wt-lamprow"><img class="wt-boy" id="boy" src="' + PIC.crew.wait + '" alt="' + ALT.wait + '"><span class="wt-bub" id="bub">' + esc(crew(capt)) + '</span></div>' +
      (msg ? '<div class="wt-msg' + (kind !== 'pick' || clue ? ' aim' : '') + '"><span class="wt-from">' + (capt ? '<i class="wt-capt" style="background-image:url(' + PIC.capt + ')"></i>Captain Turner to the tower' : 'Shoshana to the tower') + '</span>' + msg + (R.l.bank ? '<div class="wt-bank"><b>Word bank:</b> ' + R.l.bank.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join(' ') + '</div>' : '') + '</div>' : '') +
      '<div class="wt-ask"><h2>' + esc(d[2]) + '</h2><button class="wt-say" aria-label="Hear it again">🔊</button></div>' +
      (clue ? '<p class="wt-hint">Tap the clue.</p><div class="wt-lanterns" id="lns"></div>' : kind === 'pick' ? '<div class="wt-lanterns">' + (cur.opts = shuf(d[3])).map(function (o, j) { return '<button class="wt-lantern c' + j + '" data-v="' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('') + '</div>'
        : '<p class="wt-hint">' + (kind === 'word' ? 'Tap the word to aim the light.' : 'Tap the sentence to aim the light.') + '</p>');
    var gl0 = $('#gull'); if (gl0) gl0.classList.remove('shoo', 'flap', 'loop'); R.zoomed = false; place();
    tight();
    tag();
    cur.say = (d[1] ? spoken(d[1]) + ' ' : '') + d[2] + (clue ? ' Tap the clue.' : '');
    card.querySelector('.wt-say').onclick = function () { S.speak(cur.say); };   /* also on clue messages (review MUST 3) */
    /* "The rocks!" banner: the message is read and the fast clock starts once it has cleared (review MUST 4) */
    /* HoS (DEC25 23:55, via REV-K1-TOWER-2): Level 1 does not read the message to everyone by force. He hears the question; the message is
       read on the speaker, after a miss, or when he has been quiet a while. Levels 2+ read it all, as before. */
    cur.ask = d[2] + (clue ? ' Tap the clue.' : ''); S.speak(easy() ? cur.ask : cur.say); armIdle();
    phase(clue ? PHASE.clue : PHASE[kind]); setTimeout(refocus, 0);
    if (clue) { cur.opts = shuf(d[3]); $('#gal').innerHTML = ''; if (R.sail) { R.sail.gate('pick', null, R.final); R.sail.resize(); } [].forEach.call(card.querySelectorAll('.wt-s'), function (b) { b.onclick = function () { clueTap(b); }; }); card.classList.remove('wt-in'); void card.offsetWidth; card.classList.add('wt-in'); return; }
    /* pick messages: three lanterns hang on the tower's gallery; he lights one (the lantern or its words) and the beam lands on it */
    var gal = $('#gal'); gal.innerHTML = kind === 'pick' ? cur.opts.map(function (o, j) { return '<button class="wt-orb c' + j + '" data-v="' + esc(o) + '" style="--j:' + j + '" aria-label="Light the lantern: ' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('') : '';
    [].forEach.call(gal.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { choose(b); }; });
    [].forEach.call(card.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { choose(b); }; });
    if (R.sail) { R.sail.gate(kind === 'pick' ? 'pick' : 'tap', kind === 'pick' ? cur.opts : null, R.final); R.sail.resize(); sailHint(kind); }
    card.classList.remove('wt-in'); void card.offsetWidth; card.classList.add('wt-in');
  }
  /* in 3D the hint says how to answer with the boat */
  function sailHint(kind) { var h = $('#card .wt-hint'); if (h) h.remove(); return; if (kind === 'pick') { var l = $('#card .wt-lanterns'); if (l && !$('#card .wt-steer')) l.insertAdjacentHTML('beforebegin', '<p class="wt-hint wt-steer">Steer into the gap with your answer. Then \u25b2 to sail through. Or tap it here.</p>'); }
    else if (h) h.textContent = (kind === 'word' ? 'Tap the word.' : 'Tap the sentence.') + ' The beam shows the safe gap.'; }
  /* the crew boy ties each message to the night (3L4 re-score: why they need it read right) */
  var CREW = { storm: ['The waves are high. They look for our light!', 'Rain hides the rocks. Read it right!', 'The wind pushes the boat. Read it right!', 'A big wave! They need our light now.'],
    fog: ['They can\'t see in the fog. Read it right!', 'Our light shines in the fog. Look at it!', 'In fog, they look for our light.', 'The fog hides the rocks. Read it right!'],
    two: ['Two boats in the rain. They look for our light!', 'The wind pushes the boat. Read it right!', 'Rain hides the rocks. Read it right!', 'Two boats tonight. Read carefully!'] };
  function crew(capt) { if (!R.done) return 'A message from the boat! Read it.'; if (R.done === RUN - 1) return 'Last one! Bring them home!';
    if (R.final) return 'Rocks ahead! Aim the beam just right.'; if (capt && R.done === RUN / 2) return 'Captain Turner is calling. Read it!';
    var c = CREW[R.mode]; return c[(R.done - 1) % c.length]; }
  /* a fact page's marks (review 2026-12-22): "# heading" is a bold heading, "^ caption" sits under its library picture, *word* is bold */
  function hd(p) { return /^#\s/.test(p) ? '<b class="wt-hd">' + esc(p.replace(/^#\s*/, '')) + '</b>' : ''; }
  function fig(pic) { return pic ? '<img class="wt-figpic" src="' + esc(pic) + '" alt="The picture">' : ''; }
  function bold(h) { return h.replace(/\*([^*]+)\*/g, '<b>$1</b>'); }
  function paras(t) { return String(t).split(/\n+/).filter(function (p) { return p.trim(); }); }
  function plain(t, pic) { return '<p>' + paras(t).map(function (p) { return hd(p) || (/^\^\s/.test(p) ? '<span class="wt-fig">' + fig(pic) + '<i>' + esc(p.replace(/^\^\s*/, '')) + '</i></span>' : bold(esc(p))); }).join(' ') + '</p>'; }
  function spoken(t) { return String(t).replace(/^[#^]\s*/gm, '').replace(/\*/g, '').replace(/\s*\n+\s*/g, ' '); }
  function words(t) { return '<p>' + paras(t).map(function (p) { return hd(p) || p.replace(/\*/g, '').split(/\s+/).map(function (w) { var n = w.replace(/^[“"']+|[.,!?;:”"']+$/g, ''); return n ? w.replace(n, '<button class="wt-w" data-v="' + esc(n) + '">' + esc(n) + '</button>') : esc(w); }).join(' '); }).join(' ') + '</p>'; }
  function sentences(t, pic) { return '<p>' + paras(t).map(function (p) { return hd(p) || B.lines(p).map(function (s) { var c = /^\^\s/.test(s);
    return (c ? '<span class="wt-fig">' + fig(pic) : '') + '<button class="wt-s' + (c ? ' wt-cap' : '') + '" data-v="' + esc(s) + '">' + esc(s.replace(/^\^\s*/, '').replace(/\*/g, '')) + '</button>' + (c ? '</span>' : ''); }).join(' '); }).join(' ') + '</p>'; }

  /* ZOOM AND TRICKS (HoS 2026-12-18, docs/v2-all/ZOOM-AND-TRICKS.md): a quick right first try makes the beam snap and the boat surge, the next
     message comes sooner, and a trick plays that is never the same twice in a row (a big one every 4th quick right in a row). A slow boy is
     never hurried: the message always waits for him; zoom only shortens the wait after he answers. A miss stops it all; no money for speed. */
  var FAST_MS = 9000, TRICKS = [{ n: 'Fast and right!', c: 'sweep' }, { n: 'Quick read!', c: 'flare' }, { n: 'Right away!', c: 'jump' }, { n: 'Fast reading!', c: 'spin' }, { n: 'Quick and right!', c: 'bell' }],
    STREAKN = ['3 in a row!', '6 in a row!', '9 in a row!', '12 in a row!'];
  function trick() {
    var big = R.quick > 0 && R.quick % 4 === 0, t, k;
    if (big) t = { n: '4 fast in a row!', c: 'big' }; else { do { k = Math.floor(Math.random() * TRICKS.length); } while (k === R.lastTrick); R.lastTrick = k; t = TRICKS[k]; }
    R.tricks = (R.tricks || []).concat(t.n);
    var p = $('#play'); p.classList.remove('wt-t-sweep', 'wt-t-flare', 'wt-t-jump', 'wt-t-spin', 'wt-t-bell', 'wt-t-big'); void p.offsetWidth; p.classList.add('wt-t-' + t.c);
    clearTimeout(R.trickT); R.trickT = setTimeout(function () { p.classList.remove('wt-t-' + t.c); }, 1000);
    pop(t.n, big); if (K) { if (t.c === 'bell') K.sound('sfx-bell-3', 0.5); else K.sound(big ? 'sfx-streak-4' : 'sfx-whoosh-2', 0.45); }
  }
  function pop(name, big) { var o = document.createElement('div'); o.className = 'wt-trick' + (big ? ' big' : ''); o.textContent = name; $('#play').appendChild(o); setTimeout(function () { o.remove(); }, 1100); }
  function unpop() { clearTimeout(R.popT); clearTimeout(R.trickT); [].forEach.call(document.querySelectorAll('.wt-trick'), function (o) { o.remove(); });
    var p = $('#play'); if (p) p.classList.remove('wt-t-sweep', 'wt-t-flare', 'wt-t-jump', 'wt-t-spin', 'wt-t-bell', 'wt-t-big', 'wt-zoom'); }
  /* the clue step: the beam on the sentence that shows it; a miss shows the clue and why, then he still lights the lantern himself */
  function clueTap(el) {
    if (busy || el.disabled || !cur.clue) return; busy = true;
    var v = B.clue(R.lv, cur.i, el.dataset.v), card = $('#card'), right = [].filter.call(card.querySelectorAll('.wt-s'), function (b) { return b.dataset.v === v.right; })[0];
    if (v.ok) { [].forEach.call(card.querySelectorAll('.wt-s'), function (b) { b.disabled = true; }); el.classList.add('wt-ok'); if (K) K.sound('sfx-bell-2', 0.5); boy('That is the clue!', 'happy'); aim(el, true); var gp = $('#gap'); if (gp) gp.classList.add('half'); }
    else { cur.missed = true; el.classList.add('wt-no'); el.disabled = true; S.wrong(el); hud(); if (K) K.sound('sfx-splash-2', 0.5);
      R.boat = Math.max(0, R.done - 0.5); boat(); bonk(); R.misses = (R.misses || 0) + 1; if (R.sail) R.sail.miss(null);
      /* review MUST 2: the first miss lets him read again and tap another part; the second miss on the floor shows the clue and opens How to do it */
      if (R.misses < 2) { boy('Not that part. Read it again. Tap the part that shows it.', 'sad'); S.speak('Not that part. Read it again.'); busy = false; setTimeout(refocus, 0); return; }
      [].forEach.call(card.querySelectorAll('.wt-s'), function (b) { b.disabled = true; });
      boy('This part shows it.', 'sad'); if (right) { right.classList.add('wt-ok'); aim(right, true); }
      if (K) K.sound('game-sfx-soft-miss', 0.4); setTimeout(function () { lanterns(); cur.clueHelp = true; why(null, true); cur.clueHelp = false; }, 2000); return; }
    setTimeout(function () { lanterns(); busy = false; }, 900);
  }
  /* the last lantern stays on screen: when the card would run past the bottom, it goes compact (review 2) */
  function tight() { var c = $('#card'); if (!c) return; c.classList.remove('wt-tight'); var l = c.querySelectorAll('.wt-lantern, .wt-hint'), z = l[l.length - 1];
    if (z && z.getBoundingClientRect().bottom > innerHeight - 6) { c.classList.add('wt-tight'); place(); } }
  function lanterns() {
    var card = $('#card'), h = card.querySelector('.wt-hint'); if (h) h.remove(); cur.clue = false;
    $('#lns').innerHTML = cur.opts.map(function (o, j) { return '<button class="wt-lantern c' + j + '" data-v="' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('');
    var gal = $('#gal'); gal.innerHTML = cur.opts.map(function (o, j) { return '<button class="wt-orb c' + j + '" data-v="' + esc(o) + '" style="--j:' + j + '" aria-label="Light the lantern: ' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('');
    [].forEach.call(document.querySelectorAll('#lns [data-v], #gal [data-v]'), function (b) { b.onclick = function () { choose(b); }; });
    var ln = $('#lns'); if (ln && ln.scrollIntoView) setTimeout(function () { ln.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60);   /* review 2: on a phone the lanterns come into view */
    if (R.sail) { R.sail.labels(cur.opts); R.sail.resize(); sailHint('pick'); } phase(PHASE.pick); setTimeout(refocus, 0);
    tight(); place();   /* the card grew: the sea and the boat fit again (review MUST 1) */
    S.speak(cur.d[2] + ' Light the lantern.');
  }
  /* ---------- G-TOWER pass 4 (2026-12-23, session_01JPKZXDSYPw7HZBdZUg2t7c): the QA findings ----------
     1. one line on the sea says what to do now (read and answer, then sail); the ▲ button lights only when it does something
     2. one mission count (messages home) and one mastery count (first try), named so
     3. keyboard: focus stays in a feedback box and comes back to the message; 1-9 pick a choice; P pauses
     4. How to do it on a "find the sentence" message SHOWS how: a worked example on another message, sentence by sentence, then his turn
     5. Pause: the world, the clock and his input stop; resume goes on from the same place */
  var PHASE = { line: 'Tap the sentence that shows it.', word: 'Tap the word in the message.', pick: 'Tap the lantern with the answer. Or steer to it and press \u25b2.',
    clue: 'First tap the clue: the sentence that shows it.', right: 'The gap is lit! Hold \u25b2 to sail faster.', wrong: 'Read it again. Then try again.',
    coach: 'Check each sentence. Does this one show it?', coachPick: 'Find the sentence that shows it. Then tap the lantern that says the same.', home: 'They are home!' };
  function coachPhase() { return cur.d[0] === 'pick' && !cur.clue ? PHASE.coachPick : PHASE.coach; }
  function phase(t) { if (!R) return; R.phase = t; if (R.sail) R.sail.phase(t); }
  function tag() { var t = $('#tag'); if (!t || !R) return; t.textContent = R.final ? 'By the rocks: ' + (RUN - R.done) + ' to go' : '\u26f5 ' + R.done + ' of ' + RUN + ' messages home'; }
  function choices() { return [].slice.call(document.querySelectorAll('#card [data-v]')); }
  function refocus() { if (!R || boxNow()) return; var b = choices().filter(function (x) { return !x.disabled; })[0]; if (b && b.focus) try { b.focus({ preventScroll: true }); } catch (e) {} }
  function boxNow() { return document.querySelector('.wt-pause, .wt-why, .gk-miss, .gk-pay'); }
  function focusIn(box) { var b = box && (box.querySelector('.wt-gold, .gk-gotit') || box.querySelector('button')); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} }
  document.addEventListener('keydown', function (e) {
    var bx = boxNow();
    if (e.key === 'Tab' && bx) {   /* focus stays in the box: never on the message behind it */
      var bs = [].filter.call(bx.querySelectorAll('button'), function (b) { return !b.disabled && b.offsetParent !== null; }); if (!bs.length) return;
      var i = bs.indexOf(document.activeElement); e.preventDefault(); bs[e.shiftKey ? (i <= 0 ? bs.length - 1 : i - 1) : (i < 0 || i === bs.length - 1 ? 0 : i + 1)].focus(); return; }
    if (!R || !$('#play') || document.querySelector('.gk-pay')) return;
    if (e.key === 'p' || e.key === 'P' || (e.key === 'Escape' && R.paused)) { e.preventDefault(); pause(!R.paused); return; }
    if (bx || busy) return;
    if (/^[1-9]$/.test(e.key)) { var c = choices()[+e.key - 1]; if (c && !c.disabled) { e.preventDefault(); c.click(); } }
  }, true);
  document.addEventListener('visibilitychange', function () { if (document.hidden && R && $('#play') && !R.paused) pause(true); });
  function pause(on) {
    if (!R || !$('#play') || !!R.paused === !!on || on && document.querySelector('.gk-pay')) return;
    R.paused = !!on; if (R.sail) R.sail.pause(R.paused);
    if (R.paused) { R.pausedAt = Date.now(); hush(); ambience(false); if (K) K.music.play(null);
      var d = document.createElement('div'); d.className = 'wt-pause'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Paused');
      d.innerHTML = '<div><h3>Paused</h3><p>Take a break. The boat waits right here.</p><button class="wt-gold" id="pzgo">Keep going</button></div>';
      document.body.appendChild(d); d.querySelector('#pzgo').onclick = function () { pause(false); }; focusIn(d); return; }
    var pz = document.querySelector('.wt-pause'); if (pz) pz.remove();
    if (cur && cur.t0) cur.t0 += Date.now() - (R.pausedAt || Date.now());   /* the break is not reading time */
    ambience(true); if (K) K.music.play(R.final ? 'game-music-boss' : 'game-music-play');
    if (R.resumeNext) { R.resumeNext = false; next(); } else refocus();
  }
  /* the worked example: a message he read tonight (or from a floor next to this one), never one still to come tonight */
  function proofKey(L, i) { var d = L.items[i]; return d[0] === 'line' ? d[3] : d[0] === 'pick' ? d[6] || '' : ''; }
  function proofLike(d) { return d && (d[0] === 'line' || d[0] === 'pick' && !/___/.test(d[1] || '')); }
  function example() {
    /* the closest worked example: the same kind of question (the reason, the cause, the lesson ...) first, then the same kind of answer, then a near floor */
    var WORDS = ['reason', 'cause', 'why', 'lesson', 'think', 'feel', 'caption', 'picture', 'happen', 'mean', 'first', 'last', 'opinion', 'fact', 'clue'],
      ws = function (t) { t = String(t).toLowerCase(); return WORDS.filter(function (w) { return t.indexOf(w) >= 0; }); }, mine = ws(cur.d[2]), best = null;
    B.levels.forEach(function (L) { L.items.forEach(function (d, i) {
      if (!d || !d[1] || !proofKey(L, i) || L === R.l && (i === cur.i || R.queue.indexOf(i) >= 0) || rowsOf(d).indexOf(clean(proofKey(L, i))) < 0) return;   /* its key must be one of its sentences, or the model shows no Yes */
      var same = ws(d[2]).filter(function (w) { return mine.indexOf(w) >= 0; }).length; if (!same && L !== R.l) return;   /* review M2: the same floor (same skill), or another floor with the same kind of question; never another skill */
      var sc = (d[0] === cur.d[0] ? 2 : 0) + 3 * same - Math.abs(L.n - R.l.n) * 0.6 + (L === R.l ? 2 : 0);
      if (!best || sc > best.sc) best = { L: L, i: i, sc: sc }; }); });
    return best;
  }
  function rowsOf(d) { var r = []; paras(d[1]).forEach(function (p) { if (/^#\s/.test(p)) return; B.lines(p).forEach(function (x) { r.push(clean(x)); }); }); return r; }
  function clean(t) { return String(t).replace(/^[#^]\s*/, '').replace(/\*/g, '').trim(); }
  function coach(h, again) {
    var e = example(); if (!e) return why(h, again, true);
    var d = e.L.items[e.i], key = clean(proofKey(e.L, e.i)), rows = [];
    rows = rowsOf(d);
    var ans = d[0] === 'pick' ? d[3].filter(function (o) { return B.judge(e.L.id, e.i, o).ok; })[0] : '';
    var steps = [{ t: 'Watch me. I read the question. Then I check each sentence.' }];
    rows.forEach(function (x, k) { steps.push({ k: k, ok: x === key, t: x === key ? 'Does this one show it? Yes!' : 'Does this one show it? No. It does not answer the question.' }); });
    steps.push({ why: 1, t: String(d[4] || '').replace(/<[^>]+>/g, '').replace(/\^\s*/g, '').replace(/\*/g, '') });
    if (ans) steps.push({ t: 'The lantern that says the same: ' + ans });
    steps.push({ t: 'Your turn. Check each sentence the same way.' });
    var box = document.createElement('div'); box.className = 'wt-why wt-coach'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'How to do it');
    box.innerHTML = '<div><h3>Watch me find it</h3><p class="wt-cq">' + esc(d[2]) + '</p><ol class="wt-rows">' + rows.map(function (x) { return '<li><span>' + esc(x) + '</span><b class="wt-mk"></b></li>'; }).join('') + '</ol>' +
      '<p class="wt-cwhy" hidden></p>' + (ans ? '<p class="wt-cans" hidden><i class="wt-lantern c0"><span>' + esc(ans) + '</span></i></p>' : '') + '<p class="wt-cline" aria-live="polite"></p>' +
      '<p class="wt-q">Yours: ' + esc(cur.d[2]) + '</p>' + (again && FROM ? '<button class="wt-plain" id="wt-back">Back to the lesson</button>' : '') +
      '<button class="wt-plain" id="wt-again">Show me again</button><button class="wt-gold" id="wt-mine">My turn</button></div>';
    document.body.appendChild(box); focusIn(box);
    var li = box.querySelectorAll('.wt-rows li'), line = box.querySelector('.wt-cline'), wy = box.querySelector('.wt-cwhy'), an = box.querySelector('.wt-cans'), n = 0, T = 0,
      ms = window.__wtRobot ? 60 : K && K.still && K.still() ? 1900 : 1700;
    var play = function () { clearTimeout(T); if (!box.isConnected) return; var s = steps[n]; if (!s) return;
      [].forEach.call(li, function (x, j) { x.classList.toggle('on', j === s.k); });
      if (s.k != null) { li[s.k].classList.add(s.ok ? 'yes' : 'no'); li[s.k].querySelector('.wt-mk').textContent = s.ok ? '\u2713' : '\u2717'; }
      if (s.why) { wy.hidden = false; wy.textContent = s.t; } else line.textContent = s.t;
      if (an && /^The lantern/.test(s.t)) an.hidden = false;
      S.speak(s.t); n++; T = setTimeout(play, s.t.length > 40 && !window.__wtRobot ? ms + 900 : ms); };
    var reset = function () { n = 0; [].forEach.call(li, function (x) { x.className = ''; x.querySelector('.wt-mk').textContent = ''; }); wy.hidden = true; if (an) an.hidden = true; play(); };
    var close = function () { clearTimeout(T); box.remove(); hush(); cur.coached = true; phase(coachPhase()); if (h) h.close(false); else busy = false; refocus(); };
    box.querySelector('#wt-again').onclick = reset; box.querySelector('#wt-mine').onclick = close;
    var bk = box.querySelector('#wt-back'); if (bk) bk.onclick = function () { clearTimeout(T); box.remove(); backToLesson(); };
    play();
  }
  function choose(el) {
    if (busy || el.disabled) return; busy = true;
    var v = B.judge(R.lv, cur.i, el.dataset.v);   /* THE JUDGE decides, never the screen */
    var pair = [].filter.call(document.querySelectorAll(cur.d[0] === 'pick' ? '#card .wt-lantern, #gal [data-v]' : '#card [data-v], #gal [data-v]'), function (b) { return b.dataset.v === el.dataset.v; });
    var orb = pair.filter(function (b) { return b.classList.contains('wt-orb'); })[0];
    var fast = v.ok && !cur.missed && Date.now() - cur.t0 < FAST_MS;
    $('#play').classList.toggle('wt-zoom', fast); R.quick = fast ? (R.quick || 0) + 1 : 0;
    var doAim = function () { aim(orb || el, v.ok); };   /* aimed after the boy's line changes, so nothing moves under the beam */
    if (v.ok) {
      pair.forEach(function (b) { b.classList.add('wt-ok'); }); S.right(el); if (K) { K.sound('sfx-bell-2', 0.6); K.sound('game-sfx-crystal', 0.3); }
      if (!cur.missed) R.firsts++;
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      R.done++; tag(); if (R.sail) phase(R.done >= RUN ? PHASE.home : PHASE.right); R.boat = R.done; R.zoomed = fast; boat(); sail(fast); hud(); shimon(R.done >= RUN || (S.streak && S.streak % 3 === 0));
      boy(cur.missed ? BOY.again : R.done >= RUN ? 'They are home! We did it!' : R.done === RUN - 1 ? 'Almost at the dock!' : R.final ? JOKE.rocks[R.done % JOKE.rocks.length] : R.done % 3 === 2 ? JOKE.calm[(R.jk = ((R.jk || 0) + 1)) % JOKE.calm.length] : BOY.right[R.done % BOY.right.length], 'happy');
      var wait = fast ? 750 : 1100; if (fast) trick();
      if (cur.missed) { if (innerWidth < 600) { S.banner('<b>Yes!</b>'); setTimeout(function () { boy(String(v.why).replace(/<[^>]+>/g, ''), 'happy'); }, 0); } else S.banner('<b>Yes!</b> ' + v.why); wait = 2300; }   /* the why, once he has found it himself (on a phone in the crew boy's bubble, so it is never cut off) */   /* the why, once he has found it himself */
      else if (R.mode === 'two' && R.done === RUN / 2) { S.banner(innerWidth < 600 ? '<b>Boat one is in!</b>' : '<b>Boat one is in!</b> Now Captain Turner\'s boat.'); if (K) K.sound('game-sfx-horn', 0.45); }
      else if (S.streak && S.streak % 3 === 0) { var sn = S.streak; R.popT = setTimeout(function () { pop(STREAKN[(sn / 3 - 1) % STREAKN.length]); }, fast ? 520 : 0); if (K) K.sound('sfx-streak-3', 0.5); }
      var g = $('#play'); g.classList.remove('wt-hit'); void g.offsetWidth; g.classList.add('wt-hit');
      if (R.sail) { R.sail.clear(cur.d[0] === 'pick' && cur.opts ? cur.opts.indexOf(el.dataset.v) : null, !cur.missed);
        if (R.done >= RUN) { R.homeWait = true; R.sail.home(); } else R.waitPass = true; }
      else { doAim(); setTimeout(next, wait); }
    } else {
      unpop(); shimon(false); cur.missed = true; phase(PHASE.wrong); pair.forEach(function (b) { b.classList.add('wt-no'); b.disabled = true; }); S.wrong(el); hud();
      boy(BOY.wrong[R.k % BOY.wrong.length], 'sad');
      var f = $('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
      if (K) { K.sound('sfx-thunder-1', 0.45); setTimeout(function () { K.sound('sfx-splash-2', 0.6); K.sound('sfx-splash-1', 0.45); }, 250); }
      R.boat = Math.max(0, R.done - 0.5); boat(); bonk();   /* the wave shoves the boat back a little */
      if (R.sail) R.sail.miss(cur.d[0] === 'pick' && cur.opts ? cur.opts.indexOf(el.dataset.v) : null);
      var p = $('#play'); p.classList.remove('wt-push'); void p.offsetWidth; p.classList.add('wt-push');
      doAim(); setTimeout(function () { show(v); }, 650);
    }
  }
  /* the beam swings from the lamp onto what he tapped: warm on the right one, cold and short on a miss */
  function aim(el, ok) {
    if (R.sail) return;   /* in 3D the lighthouse's own beam lights the gap (sail.js) */
    var b = $('#aim'), sp = $('#spot'); if (!b || !el.getBoundingClientRect || R.lx == null) return;
    var r = el.getBoundingClientRect(), tx = r.left + r.width / 2, ty = r.top + r.height / 2, dx = tx - R.lx, dy = ty - R.ly;
    var ang = Math.atan2(dy, dx) * 180 / Math.PI, len = Math.sqrt(dx * dx + dy * dy);
    R.aimAt = { x: tx, y: ty, ang: ang, len: len };
    b.style.transition = 'none'; b.style.transform = 'rotate(' + R.ang + 'deg)'; b.style.width = len + 'px'; void b.offsetWidth;
    b.style.transition = ''; b.style.transform = 'rotate(' + ang + 'deg)'; R.ang = ang;
    b.className = 'wt-aim on' + (ok ? '' : ' cold'); $('#play').classList.add('aiming');
    sp.style.left = tx + 'px'; sp.style.top = ty + 'px'; sp.className = 'wt-spot on' + (ok ? '' : ' cold');
    clearTimeout(R.aimT); R.aimT = setTimeout(function () { b.classList.remove('on'); sp.classList.remove('on'); $('#play') && $('#play').classList.remove('aiming'); }, ok ? 1000 : 700);
  }
  /* the miss: one short line; his choice stays dim, the same message stays, and he finds the answer himself. How to do it holds the steps. */
  function show(v) {
    var line = cur.d[0] === 'word' ? 'That word does not answer it. Try again.' : cur.d[0] === 'line' ? 'That sentence does not answer it. Read each one again.' : /___/.test(cur.d[1]) ? 'That word does not make sense there. Try again.' : 'That lantern does not answer it. Try again.';
    if (cur.d[5]) line = cur.d[5];   /* the message's own reason (review GAME6-ART-3) */
    if (cur.coached && proofLike(cur.d)) line = cur.d[0] === 'pick' ? 'That lantern does not say what the message shows. Find the sentence again.' : 'Does that one show it? No. Check the next one.';
    var go = function () { busy = false; S.speak(easy() ? cur.say : cur.d[2]);   /* Level 1: after a miss the whole message is read to him */
      phase(cur.coached ? coachPhase() : cur.clue ? PHASE.clue : PHASE[cur.d[0]]); refocus(); };
    /* review GAME6-ART-2 (it teaches): the second miss on a floor opens How to do it by itself; from a lesson it offers "Back to the lesson" */
    R.misses = (R.misses || 0) + 1;
    if (R.misses >= 2) { if (K) K.sound('game-sfx-soft-miss', 0.4); return why(null, true); }
    if (K) { K.miss({ line: line, at: innerWidth < 760 ? 'top' : undefined, howTo: function (h) { why(h); }, onGo: go }); setTimeout(function () { focusIn(document.querySelector('.gk-miss')); }, 0); }
    else why(null);
  }
  function why(h, again, plainSteps) {
    if (!plainSteps && (cur.clueHelp || proofLike(cur.d))) return coach(h, again);
    var st = (easy() && HOW1[cur.d[0]]) || (cur.clueHelp ? HOW.clue : cur.d[0] === 'pick' && /___/.test(cur.d[1]) ? HOW.fill : HOW[cur.d[0]]) || HOW.pick, d = document.createElement('div'); d.className = 'wt-why';
    d.innerHTML = '<div><img class="wt-whyimg" src="' + PIC.shimon + '" alt="Reb Shimon holds up his lantern"><h3>How to do it</h3><ol>' + st.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><p class="wt-q">' + esc(cur.d[2]) + '</p>' + (again && FROM ? '<button class="wt-plain" id="wt-back">Back to the lesson</button>' : '') + '<button class="wt-gold">Got it</button></div>';
    d.setAttribute('role', 'dialog'); document.body.appendChild(d); S.speak(st.join(' ')); focusIn(d);
    var bk = d.querySelector('#wt-back'); if (bk) bk.onclick = function () { d.remove(); backToLesson(); };
    d.querySelector('.wt-gold').onclick = function () { d.remove(); hush(); if (h) h.close(false); else { busy = false; } refocus(); };   /* back to the same message */
  }

  /* ---------- the end: the boat at the dock, stars, back to the lesson ---------- */
  function end() {
    var secs = R.sail ? Math.round(R.sail.time()) : 0, best = 0, newBest = false; if (R.sail) { R.sail.stop(); R.sail = null; } document.body.classList.remove('wt-sail');
    if (secs) { try { var BT = JSON.parse(localStorage.getItem('wt-best') || '{}'); best = BT[R.lv] || 0; if (!best || secs < best) { newBest = !!best; BT[R.lv] = secs; localStorage.setItem('wt-best', JSON.stringify(BT)); } } catch (e) {} }
    R.secs = secs; R.best = best; R.newBest = newBest;
    var stars = R.firsts >= RUN ? 3 : R.firsts >= RUN - 2 ? 2 : 1;
    /* LANTERNS (G-TOWER pass 3, 2026-12-23): a replay goal. Reading right comes first: a lantern needs 2+ stars, gold needs every message
       right the first time; the time goals grow with the words of tonight's messages (a longer story gets more time). Never a penalty:
       a boy with 1 star is told how to earn his first lantern. */
    var words = Math.round(R.l.items.reduce(function (a, d) { return a + String(d[1] || '').split(/\s+/).length; }, 0) * RUN / Math.max(1, R.l.items.length)),   /* tonight's messages: the floor's average message, RUN times */
      GOLD = Math.round(5.5 * RUN + words / 2.5), SILVER = Math.round(5.5 * RUN + words / 1.4),
      medal = !secs ? 0 : stars === 3 && secs <= GOLD ? 3 : stars >= 2 && secs <= SILVER ? 2 : stars >= 2 ? 1 : 0, MED = {}, oldMed = 0;
    try { MED = JSON.parse(localStorage.getItem('wt-medal') || '{}'); oldMed = MED[R.lv] || 0; if (medal > oldMed) { MED[R.lv] = medal; MEDS[R.lv] = medal; localStorage.setItem('wt-medal', JSON.stringify(MED)); } } catch (e) {}
    R.medal = medal; R.goals = { gold: GOLD, silver: SILVER };
    var LNAME = ['', 'bronze', 'silver', 'gold'],
      lanRow = !secs ? '' : '<div class="wt-lans" aria-label="' + (medal ? 'The ' + LNAME[medal] + ' lantern' : 'No lantern yet') + '">' + [1, 2, 3].map(function (k) { return '<span class="wt-lan m' + k + (k <= medal ? ' on' : '') + '"><i></i>' + LNAME[k] + '</span>'; }).join('') + '</div>' +
        '<p class="wt-sub wt-goal">' + (medal > oldMed && oldMed ? 'A new lantern: <b>' + LNAME[medal] + '</b>! ' : medal && !oldMed ? 'You earned the <b>' + LNAME[medal] + '</b> lantern! ' : '') +
        (medal === 3 ? 'The best lantern there is. Can you beat your time?' : stars < 2 ? 'Read the messages right the first time to light your first lantern.' :
          medal === 2 || stars === 3 ? 'Gold lantern: every message right the first time, home in ' + GOLD + ' seconds.' : 'Silver lantern: home in ' + SILVER + ' seconds.') + '</p>';
    if ((STARS[R.lv] || 0) < stars) { STARS[R.lv] = stars; try { localStorage.setItem('wt-stars', JSON.stringify(STARS)); } catch (e) {} }
    ambience(false); if (K) { K.sound('game-sfx-horn', 0.5); K.music.play(null); }
    var card = function () {
      if (K) K.sound('game-jingle-summit', 0.6);
      var l = R.l, nx = B.levels[l.n + 1];
      $('#ui').innerHTML = '<div class="wt-end" style="background-image:url(' + PIC.dock + ')"><div class="wt-end-in"><h1>' + (stars === 3 ? 'The boat is home!' : 'Safe in the harbor!') + '</h1>' + S.finish(stars) +
        '<p class="wt-sub">\u26f5 All ' + RUN + ' messages home.</p><p class="wt-sub wt-key">\u2605\u2605\u2605 all ' + RUN + ' right the first time \u00b7 \u2605\u2605 ' + (RUN - 2) + ' or ' + (RUN - 1) + ' \u00b7 \u2605 fewer</p>' +
        lanRow + (secs ? '<p class="wt-sub wt-time">' + (newBest ? 'New best! Home in <b>' + secs + ' seconds</b> (was ' + best + ').' : 'Home in <b>' + secs + ' seconds</b>.' + (best && best < secs ? ' Your best: ' + best + '.' : '')) + '</p>' : '') +
        (FROM ? '<button class="wt-gold" id="back">Back to the lesson</button><button class="wt-plain" id="redo">Sail it again</button>' :
          (nx ? '<button class="wt-gold" id="nx">Next floor: ' + esc(nx.name) + '</button>' : '') + '<button class="wt-plain" id="tower">The tower</button>' + '<button class="wt-plain" id="redo">Play this floor again</button>') + '</div></div>';
      setTimeout(function () { var b = $('.wt-end .wt-gold'); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} }, 0);
      if (FROM) { $('#back').onclick = backToLesson; $('#redo').onclick = function () { start(R.lv); }; }
      else { if (nx) $('#nx').onclick = function () { start(nx.id); }; $('#tower').onclick = map; $('#redo').onclick = function () { start(R.lv); }; }
    };
    setTimeout(function () { var b = document.querySelector('.gk-pay .gk-payok'); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} }, 400);   /* review M3: Enter goes on from the end-of-trip screen */
    if (K) K.payoff({ bg: PIC.dock, alt: 'The boys and Reb Shimon ring the bell on the lighthouse deck at sunset', line: stars === 3 ? 'The boat is safe at the dock. Well done!' : 'The boat made it home. Well done!', stars: stars, go: 'Next', onDone: card });
    else card();
  }
  function backToLesson() { hush(); window.parent.postMessage('half-done', location.origin); }

  window.addEventListener('resize', place);
  window.__tower = { B: B, state: function () { return { lv: R && R.lv, demo: R && R.demo, reminders: R && R.reminders || 0, done: R && R.done, firsts: R && R.firsts, cur: cur && { i: cur.i, kind: cur.d[0], missed: cur.missed, seq: cur.seq }, tricks: R && R.tricks, sail: R && R.sail ? R.sail.state() : null, secs: R && R.secs, medal: R && R.medal, goals: R && R.goals, zoom: !!document.querySelector('.wt-zoom'), pops: document.querySelectorAll('.wt-trick').length, aim: R && R.aimAt, lamp: R && { x: R.lx, y: R.ly }, stage: S.state() }; }, start: start, map: map, sail: function () { return R && R.sail; } };
  /* the handoff: a 2.0 lesson opens its floor by itself (?lv=<id> or ?skill=<code>) */
  var want = Q.get('lv') || '', sk = Q.get('skill') || '';
  var lv = B.by[want] ? want : (B.levels.filter(function (l) { return l.skill === sk; })[0] || {}).id;
  if (lv) { $('#ui').innerHTML = '<div class="wt-title" style="background-image:url(' + PIC.cover + ')"><div class="wt-title-in"><h1>The Word Tower</h1><p>' + esc(B.by[lv].name) + '</p><button class="wt-gold" id="go">Start</button></div></div>';
    $('#go').onclick = function () { ambience(true); if (!seen && K) story(function () { start(lv); }); else start(lv); }; }
  else title();
})();
