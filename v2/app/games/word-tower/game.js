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
   SOMETHING NEW (GREAT-GAMES 7): the floors take turns: a storm night, a fog night (each right answer cuts the fog), a two-boat night
   (Captain Turner's boat comes in on the second half, and his messages come with his picture).
   Money: the stage shows the server's rates as PREVIEW only. Right or wrong: only TOWERBANK.judge says.
   THE HANDOFF (games/half.js): ?skill=<code>&from=lesson opens that lesson's floor; the end card's gold button is "Back to the lesson". */
(function () {
  var B = window.TOWERBANK, S = window.STAGE, K = window.GKIT, $ = function (q) { return document.querySelector(q); };
  var PIC = { cover: '/pics/core-c45-b5-cover.webp', waves: '/pics/core-c45-b5-ch2.webp', climb: '/pics/core-c45-b5-ch5.webp', watch: '/pics/core-c45-b5-ch6.webp', dock: '/pics/core-c45-b5-ch12.webp', capt: '/pics/core-c45-b5-ch9.webp',
    boat: '/pics/game-wt-workboat-1.webp', docked: '/pics/game-wt-workboat-2.webp', shimon: '/pics/game-wt-reb-shimon-1.webp', shimonYes: '/pics/game-wt-reb-shimon-2.webp',
    crew: { wait: '/pics/game-wt-crew-1.webp', happy: '/pics/game-wt-crew-2.webp', sad: '/pics/game-wt-crew-3.webp' } };
  var ALT = { wait: 'Tzvi Hirsch and Moishy point out to sea', happy: 'Tzvi Hirsch and Moishy cheer', sad: 'Tzvi Hirsch and Moishy duck from a wave' };
  var TWIST = { storm: 'Guide the boat home.', fog: 'Fog on the bay! Cut through it.', two: 'Two boats are out tonight!' };
  var RUN = 8, FINAL = 3;
  var Q = new URLSearchParams(location.search), FROM = Q.get('from') === 'lesson';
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
  function map() {
    hush(); if (K) K.music.play('game-music-play');
    var floors = B.levels.slice().reverse().map(function (l) {
      var st = STARS[l.id] || 0, lvl = l.skill.match(/L0(\d)/)[1];
      return '<button class="wt-floor' + (st ? ' done' : '') + '" data-lv="' + l.id + '"><span class="wt-fl">Level ' + lvl + '</span><b>' + esc(l.name) + '</b>' +
        '<span class="wt-st">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= st ? 'on' : '') + '">★</i>'; }).join('') + '</span></button>';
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
  var BOY = { right: ['Right!', 'Closer!', 'The boat is closer!', 'I see the boat!', 'Keep reading!'], wrong: ['Read it again!', 'Look again!', 'Hold on!'], again: 'There it is!' };
  var HOW = {
    pick: ['Read the message again, slowly.', 'Find the words that answer the question.', 'Tap the lantern that says the same.'],
    fill: ['Read the sentence.', 'Try each bank word in the blank.', 'Tap the word that makes it true.'],
    word: ['Read the question: what must you find?', 'Read the message word by word.', 'Tap the word that answers it.'],
    line: ['Read the question first.', 'Read each sentence of the message.', 'Tap the sentence that answers it.'] };
  function start(lv) {
    var l = B.by[lv]; if (!l) return map();
    S.mount({ grower: { label: 'trip home', slots: RUN }, key: 'word-tower' });
    R = { mode: ['storm', 'fog', 'two'][l.n % 3], lv: lv, l: l, queue: shuf(l.items.map(function (d, i) { return i; })).slice(0, RUN), done: 0, firsts: 0, boat: 0, final: false, k: 0, ang: 25 };
    $('#ui').innerHTML = '<div class="wt-play wt-m-' + R.mode + '" id="play"><div class="wt-blur" style="background-image:url(' + PIC.cover + ')"></div>' +
      '<div class="wt-scene" id="scene"><div class="wt-paint" id="paint" style="background-image:url(' + PIC.cover + ')" role="img" aria-label="The lighthouse in the storm"><i class="wt-swell"></i><i class="wt-swell b"></i></div>' +
      '<div class="wt-rain"></div><div class="wt-fog"><i></i><i></i></div><div class="wt-beam" id="beam"></div><div class="wt-lamp" id="lamp"></div><div class="wt-flash" id="flash"></div></div>' +
      '<div class="wt-glass" id="glass" role="img" aria-label="The boat in the spyglass"><div class="wt-gl-pic" id="glpic" style="background-image:url(' + PIC.waves + ')"></div><i class="wt-spray"></i><span id="glname">The Shoshana</span></div>' +
      '<div class="wt-gallery" id="gal"></div>' +
      '<div class="wt-top"><div id="hud"></div><div class="wt-tag" id="tag"></div></div>' +
      '<div class="wt-right"><div class="wt-card" id="card"></div>' +
      '<div class="wt-chart" aria-label="Where the boat is"><b>Far out</b><span class="wt-track"><em>the rocks</em><i class="wt-mark cut" id="mark" style="background-image:url(' + PIC.boat + ')"></i></span><b>The dock</b>' +
      '<img class="wt-shimon" id="shimon" src="' + PIC.shimon + '" alt="Reb Shimon waits at the dock with his lantern"></div></div>' +
      '<div class="wt-aim" id="aim"></div><div class="wt-spot" id="spot"></div></div>';
    place(); hud(); if (K) K.music.play('game-music-play'); ambience(true);
    S.banner('<b>' + esc(l.name) + '.</b> ' + (innerWidth < 600 ? '' : TWIST[R.mode]));
    if (R.mode === 'fog' && K) setTimeout(function () { K.sound('game-sfx-fog', 0.5); }, 300);
    setTimeout(next, 1700);   /* the first message comes when the banner has gone, so nothing covers it */
  }
  /* the lamp: where it is in the painting (the painting is mirrored: x 0.483 of its width, y 0.157 of its height), wherever it is cropped */
  function place() {
    var p = $('#paint'); if (!p || !R) return; var r = p.getBoundingClientRect(), k = Math.max(r.width / 825, r.height / 1100), ox = (r.width - 825 * k) / 2;
    R.lx = r.left + ox + 0.483 * 825 * k; R.ly = r.top + 0.157 * 1100 * k;
    var sc = $('#play'); sc.style.setProperty('--lx', R.lx + 'px'); sc.style.setProperty('--ly', R.ly + 'px');
    /* the gallery of the house (y 0.59 of the painting), between x 0.24 and 0.76: where the three lanterns hang */
    sc.style.setProperty('--gx', (r.left + ox + 0.24 * 825 * k) + 'px'); sc.style.setProperty('--gw', (0.52 * 825 * k) + 'px'); sc.style.setProperty('--gy', (r.top + 0.59 * 1100 * k) + 'px'); boat();
  }
  /* the workboat in the spyglass comes closer (bigger, nearer the tower) with each right answer; on a two-boat night Captain Turner's boat
     comes in on the second half; in fog, each right answer cuts some of the fog away */
  function boat() { var sc = $('#play'); if (!sc || !R) return; var h = RUN / 2, two = R.mode === 'two' && R.done >= h;
    var bp = R.mode === 'two' ? (two ? (R.boat - h) / h : R.boat / h) : R.boat / RUN; sc.style.setProperty('--bp', Math.max(0, Math.min(1, bp)));
    var g = $('#glpic'), n = $('#glname'); if (g && two !== !!R.two) { R.two = two; g.style.backgroundImage = 'url(' + (two ? PIC.capt : PIC.waves) + ')'; g.classList.toggle('capt', two); n.textContent = two ? 'Captain Turner' : 'The Shoshana'; }
    sc.style.setProperty('--night', Math.min(1, R.done / RUN)); var mk = $('#mark'); if (mk) { var home = R.done >= RUN; mk.style.backgroundImage = 'url(' + (two && !home ? PIC.capt : home ? PIC.docked : PIC.boat) + ')'; mk.classList.toggle('cut', !two || home); }
    sc.style.setProperty('--fog', R.mode === 'fog' ? Math.max(0.1, 0.85 - R.boat / RUN * 0.75) : 0); }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); } var l = $('#lamp'); if (l) l.style.setProperty('--glow', Math.min(1, 0.35 + S.streak * 0.13)); if (K) K.music.level(S.streak); }
  function boy(line, mood) { var b = $('#bub'), f = $('#boy'); if (!b) return; b.textContent = line; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
    if (f) { var m = PIC.crew[mood] ? mood : 'wait'; f.src = PIC.crew[m]; f.alt = ALT[m]; f.className = 'wt-boy ' + mood; void f.offsetWidth; f.classList.add('go'); } }
  /* Reb Shimon at the dock: his lantern up while the boat is out; he cheers on a run of 3 and when she is home */
  function shimon(yes) { var r = $('#shimon'); if (!r) return; r.src = yes ? PIC.shimonYes : PIC.shimon; r.alt = yes ? 'Reb Shimon cheers at the dock' : 'Reb Shimon waits at the dock with his lantern';
    r.classList.remove('go'); void r.offsetWidth; if (yes) r.classList.add('go'); }

  function next() {
    hush(); busy = false;
    if (!R.queue.length) return end();
    if (!R.final && R.done >= RUN - FINAL) { R.final = true; $('#scene').classList.add('wt-storm'); if (K) K.music.play('game-music-boss'); S.banner(innerWidth < 600 ? '<b>The rocks!</b>' : '<b>The rocks!</b> Three more messages to bring them in.'); }
    var i = R.queue.shift(), d = R.l.items[i];
    cur = { i: i, d: d, missed: false, seq: ++R.k, t0: Date.now() };
    S.item();
    var card = $('#card'), kind = d[0], capt = R.mode === 'two' && R.done >= RUN / 2;
    var clue = kind === 'pick' && d[6]; cur.clue = !!clue;   /* find the clue first, then the lantern */
    var msg = d[1] ? (kind === 'word' ? words(d[1]) : kind === 'line' || clue ? sentences(d[1]) : '<p>' + esc(d[1]) + '</p>') : '';
    card.innerHTML = '<div class="wt-lamprow"><img class="wt-boy" id="boy" src="' + PIC.crew.wait + '" alt="' + ALT.wait + '"><span class="wt-bub" id="bub">' + esc(crew(capt)) + '</span></div>' +
      (msg ? '<div class="wt-msg' + (kind !== 'pick' || clue ? ' aim' : '') + '"><span class="wt-from">' + (capt ? '<i class="wt-capt" style="background-image:url(' + PIC.capt + ')"></i>Captain Turner to the tower' : 'Shoshana to the tower') + '</span>' + msg + (R.l.bank ? '<div class="wt-bank"><b>Word bank:</b> ' + R.l.bank.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join(' ') + '</div>' : '') + '</div>' : '') +
      '<div class="wt-ask"><h2>' + esc(d[2]) + '</h2><button class="wt-say" aria-label="Hear it again">🔊</button></div>' +
      (clue ? '<p class="wt-hint">Tap the clue.</p><div class="wt-lanterns" id="lns"></div>' : kind === 'pick' ? '<div class="wt-lanterns">' + (cur.opts = shuf(d[3])).map(function (o, j) { return '<button class="wt-lantern c' + j + '" data-v="' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('') + '</div>'
        : '<p class="wt-hint">' + (kind === 'word' ? 'Tap the word to aim the light.' : 'Tap the sentence to aim the light.') + '</p>');
    $('#tag').textContent = R.final ? 'By the rocks: ' + (RUN - R.done) + ' to go' : 'Message ' + (R.done + 1) + ' of ' + RUN;
    cur.say = (d[1] ? d[1] + ' ' : '') + d[2] + (clue ? ' Tap the clue.' : ''); S.speak(cur.say);
    if (clue) { cur.opts = shuf(d[3]); $('#gal').innerHTML = ''; [].forEach.call(card.querySelectorAll('.wt-s'), function (b) { b.onclick = function () { clueTap(b); }; }); card.classList.remove('wt-in'); void card.offsetWidth; card.classList.add('wt-in'); return; }
    card.querySelector('.wt-say').onclick = function () { S.speak(cur.say); };
    /* pick messages: three lanterns hang on the tower's gallery; he lights one (the lantern or its words) and the beam lands on it */
    var gal = $('#gal'); gal.innerHTML = kind === 'pick' ? cur.opts.map(function (o, j) { return '<button class="wt-orb c' + j + '" data-v="' + esc(o) + '" style="--j:' + j + '" aria-label="Light the lantern: ' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('') : '';
    [].forEach.call(gal.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { choose(b); }; });
    [].forEach.call(card.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { choose(b); }; });
    card.classList.remove('wt-in'); void card.offsetWidth; card.classList.add('wt-in');
  }
  /* the crew boy ties each message to the night (3L4 re-score: why they need it read right) */
  var CREW = { storm: ['The waves are high. They look for our light!', 'Rain hides the rocks. Read it right!', 'The wind pushes the boat. Read it right!', 'A big wave! They need our light now.'],
    fog: ['They can\'t see in the fog. Read it right!', 'Our light shines in the fog. Look at it!', 'In fog, they look for our light.', 'The fog hides the rocks. Read it right!'],
    two: ['Two boats in the rain. They look for our light!', 'The wind pushes the boat. Read it right!', 'Rain hides the rocks. Read it right!', 'Two boats tonight. Read carefully!'] };
  function crew(capt) { if (!R.done) return 'A message from the boat! Read it.'; if (R.done === RUN - 1) return 'Last one! Bring them home!';
    if (R.final) return 'Rocks ahead! Aim the beam just right.'; if (capt && R.done === RUN / 2) return 'Captain Turner is calling. Read it!';
    var c = CREW[R.mode]; return c[(R.done - 1) % c.length]; }
  function words(t) { return '<p>' + t.split(/\s+/).map(function (w) { var n = w.replace(/^[“"']+|[.,!?;:”"']+$/g, ''); return n ? w.replace(n, '<button class="wt-w" data-v="' + esc(n) + '">' + esc(n) + '</button>') : esc(w); }).join(' ') + '</p>'; }
  function sentences(t) { return '<p>' + B.lines(t).map(function (s) { return '<button class="wt-s" data-v="' + esc(s) + '">' + esc(s) + '</button>'; }).join(' ') + '</p>'; }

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
    [].forEach.call(card.querySelectorAll('.wt-s'), function (b) { b.disabled = true; });
    if (v.ok) { el.classList.add('wt-ok'); if (K) K.sound('sfx-bell-2', 0.5); boy('That is the clue!', 'happy'); aim(el, true); }
    else { cur.missed = true; el.classList.add('wt-no'); S.wrong(el); hud(); boy('Not that part. This part shows it.', 'sad'); if (K) K.sound('sfx-splash-2', 0.5);
      R.boat = Math.max(0, R.done - 0.5); boat(); if (right) { right.classList.add('wt-ok'); aim(right, true); } }
    setTimeout(function () { lanterns(); busy = false; }, v.ok ? 900 : 2200);
  }
  function lanterns() {
    var card = $('#card'), h = card.querySelector('.wt-hint'); if (h) h.remove(); cur.clue = false;
    $('#lns').innerHTML = cur.opts.map(function (o, j) { return '<button class="wt-lantern c' + j + '" data-v="' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('');
    var gal = $('#gal'); gal.innerHTML = cur.opts.map(function (o, j) { return '<button class="wt-orb c' + j + '" data-v="' + esc(o) + '" style="--j:' + j + '" aria-label="Light the lantern: ' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('');
    [].forEach.call(document.querySelectorAll('#lns [data-v], #gal [data-v]'), function (b) { b.onclick = function () { choose(b); }; });
    S.speak(cur.d[2] + ' Light the lantern.');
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
      R.done++; R.boat = R.done; boat(); hud(); shimon(R.done >= RUN || (S.streak && S.streak % 3 === 0));
      boy(cur.missed ? BOY.again : R.done >= RUN - 1 ? 'Almost at the dock!' : BOY.right[R.done % BOY.right.length], 'happy');
      var wait = fast ? 750 : 1100; if (fast) trick();
      if (cur.missed) { if (innerWidth < 600) { S.banner('<b>Yes!</b>'); setTimeout(function () { boy(String(v.why).replace(/<[^>]+>/g, ''), 'happy'); }, 0); } else S.banner('<b>Yes!</b> ' + v.why); wait = 2300; }   /* the why, once he has found it himself (on a phone in the crew boy's bubble, so it is never cut off) */   /* the why, once he has found it himself */
      else if (R.mode === 'two' && R.done === RUN / 2) { S.banner(innerWidth < 600 ? '<b>Boat one is in!</b>' : '<b>Boat one is in!</b> Now Captain Turner\'s boat.'); if (K) K.sound('game-sfx-horn', 0.45); }
      else if (S.streak && S.streak % 3 === 0) { var sn = S.streak; R.popT = setTimeout(function () { pop(STREAKN[(sn / 3 - 1) % STREAKN.length]); }, fast ? 520 : 0); if (K) K.sound('sfx-streak-3', 0.5); }
      var g = $('#play'); g.classList.remove('wt-hit'); void g.offsetWidth; g.classList.add('wt-hit');
      doAim(); setTimeout(next, wait);
    } else {
      unpop(); shimon(false); cur.missed = true; pair.forEach(function (b) { b.classList.add('wt-no'); b.disabled = true; }); S.wrong(el); hud();
      boy(BOY.wrong[R.k % BOY.wrong.length], 'sad');
      var f = $('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
      if (K) { K.sound('sfx-thunder-1', 0.45); setTimeout(function () { K.sound('sfx-splash-2', 0.6); K.sound('sfx-splash-1', 0.45); }, 250); }
      R.boat = Math.max(0, R.done - 0.5); boat();   /* the wave shoves the boat back a little */
      var p = $('#play'); p.classList.remove('wt-push'); void p.offsetWidth; p.classList.add('wt-push');
      doAim(); setTimeout(function () { show(v); }, 650);
    }
  }
  /* the beam swings from the lamp onto what he tapped: warm on the right one, cold and short on a miss */
  function aim(el, ok) {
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
    var go = function () { busy = false; S.speak(cur.d[2]); };
    /* review GAME6-ART-2 (it teaches): the second miss on a floor opens How to do it by itself; from a lesson it offers "Back to the lesson" */
    R.misses = (R.misses || 0) + 1;
    if (R.misses >= 2) { if (K) K.sound('game-sfx-soft-miss', 0.4); return why(null, true); }
    if (K) K.miss({ line: line, at: innerWidth < 760 ? 'top' : undefined, howTo: function (h) { why(h); }, onGo: go });
    else why(null);
  }
  function why(h, again) {
    var st = (cur.d[0] === 'pick' && /___/.test(cur.d[1]) ? HOW.fill : HOW[cur.d[0]]) || HOW.pick, d = document.createElement('div'); d.className = 'wt-why';
    d.innerHTML = '<div><img class="wt-whyimg" src="' + PIC.shimon + '" alt="Reb Shimon holds up his lantern"><h3>How to do it</h3><ol>' + st.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><p class="wt-q">' + esc(cur.d[2]) + '</p>' + (again && FROM ? '<button class="wt-plain" id="wt-back">Back to the lesson</button>' : '') + '<button class="wt-gold">Got it</button></div>';
    document.body.appendChild(d); S.speak(st.join(' '));
    var bk = d.querySelector('#wt-back'); if (bk) bk.onclick = function () { d.remove(); backToLesson(); };
    d.querySelector('.wt-gold').onclick = function () { d.remove(); hush(); if (h) h.close(false); else { busy = false; } };   /* back to the same message */
  }

  /* ---------- the end: the boat at the dock, stars, back to the lesson ---------- */
  function end() {
    var stars = R.firsts >= RUN ? 3 : R.firsts >= RUN - 2 ? 2 : 1;
    if ((STARS[R.lv] || 0) < stars) { STARS[R.lv] = stars; try { localStorage.setItem('wt-stars', JSON.stringify(STARS)); } catch (e) {} }
    ambience(false); if (K) { K.sound('game-sfx-horn', 0.5); K.music.play(null); }
    var card = function () {
      if (K) K.sound('game-jingle-summit', 0.6);
      var l = R.l, nx = B.levels[l.n + 1];
      $('#ui').innerHTML = '<div class="wt-end" style="background-image:url(' + PIC.dock + ')"><div class="wt-end-in"><h1>' + (stars === 3 ? 'The boat is home!' : 'Safe in the harbor!') + '</h1>' + S.finish(stars) +
        '<p class="wt-sub">' + R.firsts + ' of ' + RUN + ' messages read right the first time.</p>' +
        (FROM ? '<button class="wt-gold" id="back">Back to the lesson</button>' :
          (nx ? '<button class="wt-gold" id="nx">Next floor: ' + esc(nx.name) + '</button>' : '') + '<button class="wt-plain" id="tower">The tower</button>' + '<button class="wt-plain" id="redo">Play this floor again</button>') + '</div></div>';
      if (FROM) $('#back').onclick = backToLesson;
      else { if (nx) $('#nx').onclick = function () { start(nx.id); }; $('#tower').onclick = map; $('#redo').onclick = function () { start(R.lv); }; }
    };
    if (K) K.payoff({ bg: PIC.dock, alt: 'The boys and Reb Shimon ring the bell on the lighthouse deck at sunset', line: stars === 3 ? 'The boat is safe at the dock. Well done!' : 'The boat made it home. Well done!', stars: stars, go: 'Next', onDone: card });
    else card();
  }
  function backToLesson() { hush(); window.parent.postMessage('half-done', location.origin); }

  window.addEventListener('resize', place);
  window.__tower = { B: B, state: function () { return { lv: R && R.lv, done: R && R.done, firsts: R && R.firsts, cur: cur && { i: cur.i, kind: cur.d[0], missed: cur.missed, seq: cur.seq }, tricks: R && R.tricks, zoom: !!document.querySelector('.wt-zoom'), pops: document.querySelectorAll('.wt-trick').length, aim: R && R.aimAt, lamp: R && { x: R.lx, y: R.ly }, stage: S.state() }; }, start: start, map: map };
  /* the handoff: a 2.0 lesson opens its floor by itself (?lv=<id> or ?skill=<code>) */
  var want = Q.get('lv') || '', sk = Q.get('skill') || '';
  var lv = B.by[want] ? want : (B.levels.filter(function (l) { return l.skill === sk; })[0] || {}).id;
  if (lv) { $('#ui').innerHTML = '<div class="wt-title" style="background-image:url(' + PIC.cover + ')"><div class="wt-title-in"><h1>The Word Tower</h1><p>' + esc(B.by[lv].name) + '</p><button class="wt-gold" id="go">Start</button></div></div>';
    $('#go').onclick = function () { ambience(true); if (!seen && K) story(function () { start(lv); }); else start(lv); }; }
  else title();
})();
