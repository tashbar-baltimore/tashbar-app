/* v2/app/games/word-tower/game.js: THE WORD TOWER (seat GAME6, PROMPT-V6 section 2 step 3.3), the reading game.
   STORY: a storm rolls over the bay at night, and the workboat is still out in the waves. Only the beam of the lighthouse on iron legs can guide it.
   Each message from the boat is read and answered right, and the beam guides the boat one step closer; a run of right answers makes
   the lamp burn brighter; the last stretch is the rocks by the harbor (music swells, the rain gets heavier); the payoff is the boat at
   the dock at sunset. The skill is the action: he aims the beam at the word or the sentence of the message that answers, or lights the
   lantern that answers.
   PICTURES (RULES 17): the B5 lighthouse book paintings in art/ (/pics/core-c45-b5-cover.webp, /pics/core-c45-b5-ch2.webp,
   /pics/core-c45-b5-ch5.webp, /pics/core-c45-b5-ch6.webp, /pics/core-c45-b5-ch9.webp, /pics/core-c45-b5-ch12.webp). Code draws only light, rain and spray.
   SOUND: /sounds/game-music-play.mp3, /sounds/game-music-boss.mp3, /sounds/sfx-rain.mp3, /sounds/sfx-thunder-1.mp3,
   /sounds/game-sfx-crystal.mp3, /sounds/sfx-splash-1.mp3, /sounds/game-sfx-horn.mp3, /sounds/game-jingle-summit.mp3, /sounds/sfx-streak-3.mp3, /sounds/game-sfx-fog.mp3.
   SOMETHING NEW (GREAT-GAMES 7): the floors take turns: a storm night, a fog night (each right answer cuts the fog), a two-boat night
   (Captain Turner's boat comes in on the second half, and his messages come with his picture).
   Money: the stage shows the server's rates as PREVIEW only. Right or wrong: only TOWERBANK.judge says.
   THE HANDOFF (games/half.js): ?skill=<code>&from=lesson opens that lesson's floor; the end card's gold button is "Back to the lesson". */
(function () {
  var B = window.TOWERBANK, S = window.STAGE, K = window.GKIT, $ = function (q) { return document.querySelector(q); };
  var PIC = { cover: '/pics/core-c45-b5-cover.webp', waves: '/pics/core-c45-b5-ch2.webp', climb: '/pics/core-c45-b5-ch5.webp', watch: '/pics/core-c45-b5-ch6.webp', dock: '/pics/core-c45-b5-ch12.webp', capt: '/pics/core-c45-b5-ch9.webp' };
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
      '<p>A storm on the bay. Read right, and light the way home.</p><button class="wt-gold" id="go">Start</button></div></div>';
    $('#go').onclick = function () { ambience(true); if (!seen && K) story(map); else map(); };
  }
  function story(done) {
    $('#ui').innerHTML = '';
    K.opening({ title: 'The Word Tower', music: 'game-music-play',
      scenes: [
        { bg: PIC.cover, focus: { x: 50, y: 22, zoom: 1 }, alt: 'A lighthouse on iron legs in a stormy bay at night', line: 'A big storm rolls over the bay tonight.' },
        { bg: PIC.waves, alt: 'Reb Shimon and the boys on the workboat in steep waves', line: 'The workboat is still out in the big waves.' },
        { bg: PIC.climb, alt: 'Reb Shimon climbs the stairs to the lantern room while the boys watch', line: 'Read each message right, and the light will guide them home.' }],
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
  /* ---------- a night: 8 messages, the last 3 by the rocks ---------- */
  function start(lv) {
    var l = B.by[lv]; if (!l) return map();
    S.mount({ grower: { label: 'Messages', slots: RUN }, key: 'word-tower' });
    R = { mode: ['storm', 'fog', 'two'][l.n % 3], lv: lv, l: l, queue: shuf(l.items.map(function (d, i) { return i; })).slice(0, RUN), done: 0, firsts: 0, boat: 0, final: false, k: 0 };
    $('#ui').innerHTML = '<div class="wt-play"><div class="wt-scene" id="scene" style="background-image:url(' + PIC.cover + ')" role="img" aria-label="The lighthouse in the storm">' +
      '<div class="wt-rain"></div><div class="wt-fog"><i></i><i></i></div><div class="wt-beam" id="beam"></div><div class="wt-lamp" id="lamp"></div><div class="wt-boat" id="boat"><i></i></div><div class="wt-boat wt-red" id="boat2"><i></i></div><div class="wt-flash" id="flash"></div></div>' +
      '<div class="wt-side"><div id="hud"></div><div class="wt-tag" id="tag"></div><div class="wt-card" id="card"></div></div></div>';
    $('#scene').classList.add('wt-m-' + R.mode); place(); hud(); if (K) K.music.play('game-music-play'); ambience(true);
    S.banner('<b>' + esc(l.name) + '.</b> ' + (innerWidth < 600 ? '' : TWIST[R.mode]));
    if (R.mode === 'fog' && K) setTimeout(function () { K.sound('game-sfx-fog', 0.5); }, 300);
    setTimeout(next, 1700);   /* the first message comes when the banner has gone, so nothing covers it */
  }
  /* the lamp sits at the top of the painting: find it wherever the painting is cropped */
  function place() {
    var sc = $('#scene'); if (!sc) return; var w = sc.clientWidth, h = sc.clientHeight, k = Math.max(w / 825, h / 1100), ox = (w - 825 * k) / 2, oy = (h - 1100 * k) * 0.15;
    var x = ox + 0.52 * 825 * k, y = oy + 0.115 * 1100 * k; sc.style.setProperty('--lx', x + 'px'); sc.style.setProperty('--ly', y + 'px'); sc.style.setProperty('--sea', Math.min(h - 30, oy + 0.78 * 1100 * k) + 'px'); boat();
  }
  /* the boat's light comes closer with each right answer; on a two-boat night the first boat comes in on the first half, the second on the rest;
     in fog, each right answer cuts some of the fog away */
  function boat() { var sc = $('#scene'); if (!sc || !R) return; var h = RUN / 2;
    if (R.mode === 'two') { sc.style.setProperty('--bp', Math.min(1, R.boat / h)); sc.style.setProperty('--bp2', Math.max(0, Math.min(1, (R.boat - h) / h))); }
    else sc.style.setProperty('--bp', Math.min(1, R.boat / RUN));
    sc.style.setProperty('--fog', R.mode === 'fog' ? Math.max(0.1, 0.85 - R.boat / RUN * 0.75) : 0); }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); } var l = $('#lamp'); if (l) l.style.setProperty('--glow', Math.min(1, 0.35 + S.streak * 0.13)); if (K) K.music.level(S.streak); }

  function next() {
    hush(); busy = false;
    if (!R.queue.length) return end();
    if (!R.final && R.done >= RUN - FINAL) { R.final = true; $('#scene').classList.add('wt-storm'); if (K) K.music.play('game-music-boss'); S.banner(innerWidth < 600 ? '<b>The rocks!</b>' : '<b>The rocks!</b> Three more messages to bring them in.'); }
    var i = R.queue.shift(), d = R.l.items[i];
    cur = { i: i, d: d, again: !!(R.again && R.again[i]), seq: ++R.k };
    S.item(); if (cur.again) S.paid = true;   /* a message that comes back does not pay twice */
    var card = $('#card'), kind = d[0];
    var msg = d[1] ? (kind === 'word' ? words(d[1]) : kind === 'line' ? sentences(d[1]) : '<p>' + esc(d[1]) + '</p>') : '';
    card.innerHTML = (msg ? '<div class="wt-msg' + (kind !== 'pick' ? ' aim' : '') + '"><span class="wt-from">' + (R.mode === 'two' && R.done >= RUN / 2 ? '<i class="wt-capt" style="background-image:url(' + PIC.capt + ')"></i>Message from Captain Turner' : 'Message from the boat') + '</span>' + msg + '</div>' : '') +
      '<div class="wt-ask"><h2>' + esc(d[2]) + '</h2><button class="wt-say" aria-label="Hear it again">🔊</button></div>' +
      (kind === 'pick' ? '<div class="wt-lanterns">' + shuf(d[3]).map(function (o) { return '<button class="wt-lantern" data-v="' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('') + '</div>'
        : '<p class="wt-hint">' + (kind === 'word' ? 'Tap the word to aim the light.' : 'Tap the sentence to aim the light.') + '</p>');
    $('#tag').textContent = R.final ? 'By the rocks: ' + (RUN - R.done) + ' to go' : 'Message ' + (R.done + 1) + ' of ' + RUN;
    var say = (d[1] ? d[1] + ' ' : '') + d[2]; S.speak(say);
    card.querySelector('.wt-say').onclick = function () { S.speak(say); };
    [].forEach.call(card.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { choose(b); }; });
    card.classList.remove('wt-in'); void card.offsetWidth; card.classList.add('wt-in');
  }
  function words(t) { return '<p>' + t.split(/\s+/).map(function (w) { var n = w.replace(/^[“"']+|[.,!?;:”"']+$/g, ''); return n ? w.replace(n, '<button class="wt-w" data-v="' + esc(n) + '">' + esc(n) + '</button>') : esc(w); }).join(' ') + '</p>'; }
  function sentences(t) { return '<p>' + B.lines(t).map(function (s) { return '<button class="wt-s" data-v="' + esc(s) + '">' + esc(s) + '</button>'; }).join(' ') + '</p>'; }

  function choose(el) {
    if (busy) return; busy = true;
    var v = B.judge(R.lv, cur.i, el.dataset.v);   /* THE JUDGE decides, never the screen */
    aim(el);
    if (v.ok) {
      el.classList.add('wt-ok'); S.right(el); if (K) K.sound('game-sfx-crystal', 0.6);
      if (!cur.again) R.firsts++;
      R.done++; R.boat++; boat(); hud();
      if (R.mode === 'two' && R.done === RUN / 2) { S.banner(innerWidth < 600 ? '<b>Boat one is in!</b>' : '<b>Boat one is in!</b> Now Captain Turner\'s boat.'); if (K) K.sound('game-sfx-horn', 0.45); }
      else if (S.streak && S.streak % 3 === 0) { S.banner('<b>' + S.streak + ' in a row!</b> The lamp burns brighter.'); if (K) K.sound('sfx-streak-3', 0.5); }
      $('#scene').classList.remove('wt-hit'); void $('#scene').offsetWidth; $('#scene').classList.add('wt-hit');
      setTimeout(next, 900);
    } else {
      el.classList.add('wt-no'); S.wrong(el); hud();
      var f = $('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
      if (K) { K.sound('sfx-thunder-1', 0.45); setTimeout(function () { K.sound('sfx-splash-1', 0.5); }, 250); }
      R.boat = Math.max(0, R.boat - 0.5); boat();
      $('#scene').classList.remove('wt-push'); void $('#scene').offsetWidth; $('#scene').classList.add('wt-push');
      (R.again = R.again || {})[cur.i] = true; R.queue.push(cur.i);   /* the message comes back at the end */
      setTimeout(function () { show(v); }, 650);
    }
  }
  /* the beam swings to what he tapped */
  function aim(el) {
    var sc = $('#scene'), bm = $('#beam'); if (!sc || !bm || !el.getBoundingClientRect) return;
    bm.classList.remove('wt-flick'); void bm.offsetWidth; bm.classList.add('wt-flick');
  }
  /* the miss: the right answer glows on the card, one short line, How to do it holds the why */
  function show(v) {
    var card = $('#card');
    [].forEach.call(card.querySelectorAll('[data-v]'), function (b) { var j = B.judge(R.lv, cur.i, b.dataset.v); if (j.ok) b.classList.add('wt-show'); b.disabled = true; });
    var line = cur.d[0] === 'word' ? 'A wave! The light found the wrong word.' : cur.d[0] === 'line' ? 'A wave! Read each sentence again.' : 'A wave! That lantern was not it.';
    if (K) K.miss({ line: line, howTo: function (h) { why(v, h); }, onGo: next });
    else why(v, null);
  }
  function why(v, h) {
    var d = document.createElement('div'); d.className = 'wt-why'; d.innerHTML = '<div><h3>How to do it</h3><p>' + v.why + '</p><button class="wt-gold">Got it</button></div>';
    document.body.appendChild(d); S.speak(v.why);
    d.querySelector('button').onclick = function () { d.remove(); hush(); if (h) h.close(false); else next(); };   /* closing the bar moves him on (once) */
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
  window.__tower = { B: B, state: function () { return { lv: R && R.lv, done: R && R.done, firsts: R && R.firsts, cur: cur && { i: cur.i, kind: cur.d[0], again: cur.again }, stage: S.state() }; }, start: start, map: map };
  /* the handoff: a 2.0 lesson opens its floor by itself (?lv=<id> or ?skill=<code>) */
  var want = Q.get('lv') || '', sk = Q.get('skill') || '';
  var lv = B.by[want] ? want : (B.levels.filter(function (l) { return l.skill === sk; })[0] || {}).id;
  if (lv) { $('#ui').innerHTML = '<div class="wt-title" style="background-image:url(' + PIC.cover + ')"><div class="wt-title-in"><h1>The Word Tower</h1><p>' + esc(B.by[lv].name) + '</p><button class="wt-gold" id="go">Start</button></div></div>';
    $('#go').onclick = function () { ambience(true); if (!seen && K) story(function () { start(lv); }); else start(lv); }; }
  else title();
})();
