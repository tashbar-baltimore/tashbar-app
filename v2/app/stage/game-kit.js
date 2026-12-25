/* THE SHARED GAME PARTS (seat GSHARED, PROMPT-V6 section 2.3; GDIR's docs/v2-all/reviews/ALL-GAMES-great.md: "fix it once").
   One small kit every 2.0 game loads after stage.js, so the four things every game was missing are built once:
     GKIT.opening(o)  the story SHOWN, not read: 3 painted scenes that play by themselves, each with one voice line, and a Skip.
     GKIT.miss(o)     the miss in one short line (the Builders' Yard pattern, RULES 15): the world shows the mistake, the bar says
                      one line, one gold "Got it", and the long WHY stays behind "How to do it".
     GKIT.music       recorded loops from art/sounds (never made in code), fading, louder as the streak climbs, quiet when muted.
     GKIT.sound(n,v)  a recorded sound from art/sounds.
     GKIT.payoff(o)   the end of a run SHOWN: the story's people walk in over the painted place, they cheer, one voice line, the stars.
   Rules kept here so no game breaks them: pictures only from art/ (RULES 17: the kit never draws a person or a thing; code adds only
   movement, light and sparks); one gold button per screen; the stage font (Andika, RULES 13); every line short (opening 12 words,
   miss 10 words, payoff 12 words: GKIT.warnings lists any longer line, and v2/tests/game-kit.js fails on one); motion stops for a boy
   whose device asks for less motion; the mute button stops music and voice.
   How a game uses it: docs/v2-all/program/GSHARED.md. Model page: v2/app/stage/game-kit-demo.html. */
(function () {
  'use strict';
  var S = window.STAGE || { mute: false, speak: function () {} };
  var K = window.GKIT = { warnings: [], state: { opening: null, miss: null, payoff: null, music: null } };
  var LIMIT = { opening: 12, miss: 10, payoff: 12 }, SPEED = window.GKIT_SPEED || 1;   /* the test runs the opening faster */
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function words(t) { return String(t || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length; }
  function check(kind, t) { var n = words(t); if (n > LIMIT[kind]) { var w = kind + ' line has ' + n + ' words (at most ' + LIMIT[kind] + '): ' + t; K.warnings.push(w); if (window.console) console.warn('GKIT: ' + w); } }
  function pic(p) { var s = String(p || ''); if (s && s.indexOf('/') < 0) s = '/pics/' + s + (/\.\w+$/.test(s) ? '' : '.webp'); if (s && !/^\/pics\//.test(s)) K.warnings.push('picture not from art/pics: ' + s); return s; }
  var still = !!((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || /[?&]calm=1(&|$)/.test(location.search));   /* REV-G-MARKET 12-22: the same Calm sources as STAGE.calm(); ?calm=1 never reached games that ask only GKIT.still() (market, flight, cable-car, cedar-peak, focus-cart, harbour) */
  K.still = function (on) {   /* with no argument it only reads: a Calm set by the page (the gk-still class) is never wiped (REV-G-YARD / switch-yard rev2) */
    var cl = document.documentElement.classList;
    if (on != null) { still = !!on; cl.toggle('gk-still', still); }
    else if (cl.contains('gk-still')) still = true;
    return still; };
  K.still(still);
  /* CHIZUK (seat CHIZUK 2026-12-22): STAGE.right / STAGE.wrong already cheer and coach in every game (a small note by his answer, a bigger
     one at 3 / 6 / 10 in a row). A game names what he did with STAGE.right(el, { what: 'the bridge' }), or cheers a level it finished with
     GKIT.cheer('mastery', { end: true, big: true, el }). GKIT.miss with no line of its own coaches with a shared warm line. */
  K.cheer = function (moment, ctx) { return S.cheer ? S.cheer(moment, ctx) : ''; };
  K.praise = function (moment, ctx) { return S.praise ? S.praise(moment, ctx) : ''; };

  /* ---------- sounds and music: recorded files only (GREAT-GAMES 9). Name each file as /sounds/<name>.mp3 in your game's code so
     v2/build.js copies it (pictures the same: /pics/<name>.webp); the kit’s own: /sounds/game-jingle-start.mp3 /sounds/game-jingle-summit.mp3 /sounds/game-sfx-soft-miss.mp3
     /sounds/game-sfx-page.mp3 /sounds/game-music-play.mp3 */
  var C = {};
  K.sound = function (n, v) { if (S.mute || !n) return; try { var a = (C[n] = C[n] || new Audio('/sounds/' + n + '.mp3')).cloneNode(); a.volume = v == null ? 0.7 : v; var p = a.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} };
  K.music = (function () {
    var T = {}, want = { n: null, v: 0.22 }, on = null;
    function el(n) { if (!T[n]) { var a = new Audio('/sounds/' + n + '.mp3'); a.loop = true; a.volume = 0; T[n] = a; } return T[n]; }
    function fade(a, v) { clearInterval(a._f); a._f = setInterval(function () { var d = v - a.volume; if (Math.abs(d) < 0.03) { a.volume = Math.max(0, Math.min(1, v)); clearInterval(a._f); if (!v) a.pause(); } else a.volume = Math.max(0, Math.min(1, a.volume + (d > 0 ? 0.03 : -0.03))); }, 60); }
    function tv() { return want.v * (K.duck == null ? 1 : K.duck); }   /* SHARED-AUDIO: music sinks while the guide speaks (K.duck, below) */
    function play(n) { want.n = n || null; K.state.music = want.n; if (S.mute) n = null; if (on === n) return; if (on) fade(T[on], 0); on = n || null; if (!n) return;
      var a = el(n); try { var p = a.play(); if (p && p.then) p.then(function () { fade(a, tv()); }, function () { if (on === n) on = null; }); else fade(a, tv()); } catch (e) { on = null; } }
    function sync() { if (S.mute) { if (on) { fade(T[on], 0); on = null; } } else if (want.n && on !== want.n) play(want.n); }   /* the stage's mute button stops it; sound on starts it again */
    addEventListener('pointerdown', function () { setTimeout(sync, 0); });
    return { play: play, sync: sync, stop: function () { play(null); },
      level: function (streak) { want.v = 0.2 + Math.min(streak || 0, 10) * 0.018; if (on) fade(T[on], tv()); },   /* fuller as the streak climbs */
      duck: function () { if (on) fade(T[on], tv()); },
      now: function () { return on; } };
  })();

  /* ---------- speaking a line and waiting for it: the next scene comes when the voice is done (or after a reading time when muted) */
  function sayThen(line, min, max, done) {
    min /= SPEED; max /= SPEED; var t0 = Date.now(), gone = false, est = Math.max(min, Math.min(max, (1300 + words(line) * 380) / SPEED));
    S.speak(line);
    var spoke = false, iv = setInterval(function () {
      if (gone) return clearInterval(iv);
      var talk = !S.mute && window.speechSynthesis && speechSynthesis.speaking; if (talk) spoke = true;
      var dt = Date.now() - t0;
      if ((spoke && !talk && dt >= min) || (!spoke && dt >= est) || dt >= max) { gone = true; clearInterval(iv); done(); }
    }, 120);
    return function () { gone = true; clearInterval(iv); };
  }
  /* stop the voice now (REV5 GSHARED-1: STAGE.speak('') returns before it cancels, so Skip and Next left the line talking) */
  function hush() { try { S.speak(''); if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }
  K.hush = hush;
  /* the people of a scene: side by side on each side, never on top of each other; h (their height, % of the screen) only when the
     game gives it, so the phone size in game-kit.css wins otherwise; 3 or more people stand smaller (REV5 GSHARED-1) */
  function people(list, cls) {
    var at = { left: 0, right: 0, center: 0 };
    return (list || []).map(function (p, i) {
      var side = p.side || (i % 2 ? 'right' : 'left'), j = at[side]++;
      return '<img class="gk-who gk-' + side + (p.flip ? ' gk-flip' : '') + ' ' + (cls || '') + '" style="' + (p.h ? '--gk-h:' + p.h + '%;' : '') + '--gk-j:' + j + ';--gk-d:' + (i * 0.35).toFixed(2) + 's" src="' + esc(pic(p.pic)) + '" alt="' + esc(p.alt || '') + '">';
    }).join('');
  }

  /* ---------- 1. the opening: GKIT.opening({ title, scenes: [{ bg, alt, line, who: [{ pic, alt, side, h, flip }] }] x3, music, onDone })
     It plays by itself: each painted scene slowly pans, its people step in and move, the guide's voice says its one line, and the next
     scene follows when the voice is done. Skip is always there. Call it from your Start button (that tap lets the browser play sound). */
  /* ground: where the people's feet stand, % up from the bottom of the painting's screen (each painting has its own floor);
     phone: x (% across the painting) is the part a narrow screen shows, where the people are (default the middle)
     focus: { x, y, zoom } shows one part of a painting (x, y in % of the picture), so one painting can give a close scene on purpose */
  function frame(o) { var f = o.focus || null;
    return (o.ground != null ? '--gk-g:' + o.ground + '%;' : '') + (o.phone != null ? '--gk-px:' + o.phone + '%;' : '') + (f ? '--gk-ox:' + (f.x == null ? 50 : f.x) + '%;--gk-oy:' + (f.y == null ? 50 : f.y) + '%;--gk-z:' + (f.zoom || 1.6) + ';' : ''); }
  K.opening = function (o) {
    o = o || {}; var sc = (o.scenes || []).slice(0, 3); if (sc.length < 3) K.warnings.push('opening has ' + sc.length + ' scenes (want 3)');
    sc.forEach(function (s, i) { check('opening', s.line); pic(s.bg);
      for (var j = 0; j < i; j++) if (sc[j].bg === s.bg && !s.focus && !sc[j].focus) K.warnings.push('opening scenes ' + (j + 1) + ' and ' + (i + 1) + ' show the same painting the same way (use 3 different paintings, or focus on a part)'); });
    var root = document.createElement('div'); root.className = 'gk-open'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', o.title || 'The story');
    root.innerHTML = sc.map(function (s, i) {
      return '<figure class="gk-scene gk-n' + Math.min(4, (s.who || []).length) + '" data-i="' + i + '" style="' + frame(s) + '"><img class="gk-bg" src="' + esc(pic(s.bg)) + '" alt="' + esc(s.alt || '') + '">' + people(s.who) +
        '<figcaption class="gk-line">' + (i === 0 && o.title ? '<b class="gk-title">' + esc(o.title) + '</b>' : '') + '<span>' + esc(s.line) + '</span></figcaption></figure>';
    }).join('') + '<div class="gk-dots">' + sc.map(function (s, i) { return '<i data-i="' + i + '"></i>'; }).join('') + '</div>' +
      '<button class="gk-skip" type="button">Skip</button>';
    document.body.appendChild(root);
    var i = -1, stop = null, ended = false, st = K.state.opening = { scene: -1, of: sc.length, done: false, skipped: false };
    if (o.music) K.music.play(o.music);
    function finish(skipped) { if (ended) return; ended = true; if (stop) stop(); st.done = true; st.skipped = !!skipped; hush();
      root.classList.add('gk-out'); setTimeout(function () { root.remove(); if (o.onDone) o.onDone({ skipped: !!skipped }); }, still ? 0 : 450); }
    function show(n) {
      if (ended) return; if (n >= sc.length) return finish(false);
      i = n; st.scene = n; [].forEach.call(root.querySelectorAll('.gk-scene,.gk-dots i'), function (e) { e.classList.toggle('on', +e.dataset.i === n); });
      if (n) K.sound('game-sfx-page', 0.4);
      stop = sayThen(sc[n].line, o.min || 2600, o.max || 8000, function () { show(n + 1); });
    }
    root.querySelector('.gk-skip').onclick = function () { finish(true); };
    K.sound('game-jingle-start', 0.6); show(0);
    return { skip: function () { finish(true); }, el: root };
  };

  /* ---------- 2. the miss in one short line: GKIT.miss({ host, line, howTo, onGo, sound, at: 'top' when your action is low on the screen })
     Show the mistake in your world FIRST (the wall tips, the car rolls back, the fix glows), then call this. The bar sits at the
     bottom, over nothing he must see; one line, one gold "Got it", and "How to do it" opens your own steps (howTo() is yours).
     Returns { close }. GKIT.miss.close() closes the open one. */
  var openMiss = null;
  K.miss = function (o) {
    o = o || {}; if (!o.line && S.praise) o.line = S.praise('retry'); check('miss', o.line); if (openMiss) openMiss.close(true);
    var host = o.host || document.body, bar = document.createElement('div'), st = K.state.miss = { line: o.line, open: true, how: false };
    bar.className = 'gk-miss' + (o.at === 'top' ? ' gk-top' : ''); bar.setAttribute('role', 'status');
    bar.innerHTML = '<p class="gk-missline">' + esc(o.line) + '</p><div class="gk-missgo">' + (o.howTo ? '<button class="gk-how" type="button">How to do it</button>' : '') +
      '<button class="st-go gk-gotit" type="button">' + esc(o.go || 'Got it') + '</button></div>';
    host.appendChild(bar); K.sound(o.sound || 'game-sfx-soft-miss', 0.55); S.speak(o.line); K.music.level(0);
    var gone = false, h = {
      close: function (quiet) { if (gone) return; gone = true; st.open = false; hush(); bar.remove(); openMiss = null; if (!quiet && o.onGo) o.onGo(); }
    };
    bar.querySelector('.gk-gotit').onclick = function () { h.close(false); };
    var hw = bar.querySelector('.gk-how'); if (hw) hw.onclick = function () { st.how = true; o.howTo(h); };
    openMiss = h; setTimeout(function () { var b = bar.querySelector('.gk-gotit'); if (b && b.focus) b.focus({ preventScroll: true }); }, 50);
    return h;
  };
  K.miss.close = function () { if (openMiss) openMiss.close(false); };

  /* ---------- 3. the payoff shown: GKIT.payoff({ bg, alt, who: [{ pic, alt, side, h }], line, stars (0-3), go, onDone, jingle })
     The place he worked on, the story's people walking in and cheering, sparks of light, one voice line, the stars he won, one gold
     button. Use it at the end of every run and, bigger, at the finale. */
  K.payoff = function (o) {
    o = o || {}; check('payoff', o.line); pic(o.bg);
    var root = document.createElement('div'), stars = Math.max(0, Math.min(3, o.stars == null ? 3 : o.stars)), st = K.state.payoff = { line: o.line, stars: stars, open: true };
    root.className = 'gk-pay'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', o.line || 'Well done');
    var sparks = ''; if (!still) for (var j = 0; j < 26; j++) sparks += '<i style="left:' + (4 + Math.random() * 92).toFixed(1) + '%;--gk-d:' + (Math.random() * 1.6).toFixed(2) + 's;--gk-x:' + ((Math.random() - 0.5) * 80).toFixed(0) + 'px;--gk-c:' + ['#ffd54a', '#fff3b0', '#ffb74d', '#ffffff'][j % 4] + '"></i>';
    root.innerHTML = '<div class="gk-payscene gk-n' + Math.min(4, (o.who || []).length) + '" style="' + frame(o) + '"><img class="gk-bg" src="' + esc(pic(o.bg)) + '" alt="' + esc(o.alt || '') + '">' + people(o.who, 'gk-cheer') + '<div class="gk-sparks">' + sparks + '</div></div>' +
      '<div class="gk-paycard"><div class="gk-stars" aria-label="' + stars + ' of 3 stars">' + [0, 1, 2].map(function (k) { return '<b class="' + (k < stars ? 'on' : '') + '" style="--gk-d:' + (0.5 + k * 0.35) + 's">★</b>'; }).join('') + '</div>' +
      '<p class="gk-payline">' + esc(o.line) + '</p><button class="st-go gk-payok" type="button">' + esc(o.go || 'Next') + '</button></div>';
    document.body.appendChild(root);
    K.sound(o.jingle || 'game-jingle-summit', 0.7); S.speak(o.line);
    var gone = false; function close() { if (gone) return; gone = true; st.open = false; hush(); root.remove(); if (o.onDone) o.onDone(); }
    root.querySelector('.gk-payok').onclick = close;
    return { close: close, el: root };
  };

  /* ---------- 4. THE SEND-BACK (F4, TEACH-PRACTICE-DEEPEN section 2: "The same mistake twice sends him back"; seat F-LOOP 2026-12-20).
     The game names each mistake by its kind (a short key the game chooses: 'carry', 'slip', 'short1', 'times-for-plus'). The SAME
     kind twice in one run opens the lesson's teaching for that mistake, then he comes back to the game where he was.
       GKIT.sameTwice(key, o)  counts the kind; on the second time it calls GKIT.sendBack(o) and returns true (the count starts again).
       GKIT.sendBack(o)        o = { mistake: key, skill, line (at most 10 words, plain: "You forgot to carry the 1."), onBack(how), fallback(done) }
     From a lesson (games/half.js opened the game with ?from=lesson): the lesson hides the game, plays its teaching (PV.reteachFor), shows
     the game again and onBack('lesson') runs: resume the run there (pause your clock and world until then). Opened on its own, or a
     lesson page that cannot teach it: fallback(done) shows your own steps (your "How to do it"), then onBack('game'). With neither,
     onBack('none') at once. Every send-back is kept on this device (localStorage 'tl2-sendback', last 200) for the comeback (F5) and
     the teacher view (F7); never money. Model and test: v2/tests/game-kit.js ("send-back"). */
  K.fromLesson = window.parent !== window && /[?&]from=lesson\b/.test(location.search);
  var counts = {}, SBKEY = 'tl2-sendback';
  K.mistakes = { count: function (k) { return counts[k] || 0; }, reset: function () { counts = {}; } };
  K.sameTwice = function (key, o) {
    key = String(key || ''); if (!key) return false;
    counts[key] = (counts[key] || 0) + 1;
    if (counts[key] < 2) return false;
    counts[key] = 0; o = o || {}; if (o.mistake == null) o.mistake = key; K.sendBack(o); return true;
  };
  function keep(o, how) {
    try { var a = JSON.parse(localStorage.getItem(SBKEY) || '[]') || []; a.push({ at: Date.now(), game: (location.pathname.match(/games\/([^/]+)/) || [])[1] || '', skill: o.skill || '', mistake: o.mistake || '', how: how });
      localStorage.setItem(SBKEY, JSON.stringify(a.slice(-200))); } catch (e) {}
    try { if (window.TLS && window.TLS.note) window.TLS.note('back', { skill: o.skill || '', what: o.mistake || '' }); } catch (e) {}   /* his teacher sees it (src/V2Loop.js, F7) */
  }
  /* F-LOOP step 4: a game opened on its own (the Royal Road, "Play again") finds the lesson that teaches this skill (games/half.js, by game and
     skill), opens its "learn it again" over the game (the lesson page with ?sendback=<mistake>), and comes back when the lesson says
     {half:'reteach-done'}. No lesson, or no answer in 20 seconds: the game's own steps. "Back to the game" is always there. */
  function lessonFor(skill, cb) {
    var game = (location.pathname.match(/games\/([^/]+)/) || [])[1] || '';
    var find = function () { var M = window.HALF && window.HALF.map, k; if (!M || !skill) return cb(null);
      for (k in M) if (M[k] && M[k].game === game && M[k].skill === skill && !M[k].page) return cb(k); cb(null); };
    if (window.HALF) return find();
    var t = document.createElement('script'); t.src = '/games/half.js'; t.onload = find; t.onerror = function () { cb(null); }; document.head.appendChild(t);
  }
  function alone(o, back, local) {
    lessonFor(o.skill, function (page) {
      if (!page) return local();
      hush(); K.music.stop();
      var d = document.createElement('div'); d.className = 'gk-sendback';
      d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#0d1a33';
      d.innerHTML = '<iframe title="Learn it again" style="border:0;width:100%;height:100%;display:block"></iframe><button type="button" style="position:absolute;left:12px;bottom:12px;z-index:2;font:800 18px system-ui,sans-serif;padding:10px 18px;border-radius:999px;border:0;background:rgba(255,255,255,.92);color:#3550a0;cursor:pointer">Back to the game</button>';
      var f = d.firstChild, x = d.lastChild, done = false, t;
      var end = function (how) { if (done) return; done = true; clearTimeout(t); window.removeEventListener('message', hear); d.remove(); if (how === 'lesson') back('lesson'); else local(); };
      var hear = function (e) { if (e.source === f.contentWindow && e.origin === location.origin && e.data && e.data.half === 'reteach-done') end('lesson'); };
      window.addEventListener('message', hear);
      x.onclick = function () { end('none'); };   /* he left before the end: not taught; the game's own steps */
      t = setTimeout(function () { if (!f.contentWindow || !f.contentWindow.PV) end('none'); }, 20000);   /* the lesson did not load */
      f.src = '/' + page + '.html?sendback=' + encodeURIComponent(o.mistake || '') + '&sbskill=' + encodeURIComponent(o.skill || '') + '&sbline=' + encodeURIComponent(String(o.line || '').slice(0, 120));
      document.body.appendChild(d);
    });
  }
  K.sendBack = function (o) {
    o = o || {}; if (o.line) check('miss', o.line);
    var st = K.state.sendBack = { mistake: o.mistake || '', skill: o.skill || '', line: o.line || '', how: null, open: true }, ended = false;
    function back(how) { if (ended) return; ended = true; st.how = how; st.open = false; window.removeEventListener('message', hear); clearTimeout(t); keep(o, how); if (o.onBack) o.onBack(how); }
    function local() { if (typeof o.fallback === 'function') o.fallback(function () { back('game'); }); else back('none'); }
    if (!K.fromLesson) { alone(o, back, local); return st; }   /* opened on its own: the lesson's teaching over the game, else his own steps */
    hush(); K.music.stop();
    var acked = false, t = setTimeout(function () { if (!acked) { window.removeEventListener('message', hear); local(); } }, 3000);   /* an older lesson page does not answer: his own steps */
    function hear(e) {
      if (e.source !== window.parent || e.origin !== location.origin) return;
      var d = e.data || {}; if (d.half === 'reteach-ok') { acked = true; clearTimeout(t); }
      else if (d.half === 'resume') { if (d.none) { window.removeEventListener('message', hear); local(); } else back('lesson'); }
    }
    window.addEventListener('message', hear);
    try { window.parent.postMessage({ half: 'reteach', mistake: o.mistake || '', skill: o.skill || '', line: o.line || '' }, location.origin); } catch (e) { clearTimeout(t); local(); }
    return st;
  };

  /* ---------- SHARED CUES (SHARED-AUDIO, Meir 2026-12-25 12:01): one name for each moment, the same sound in every game. Catalog and rules:
     docs/audio/CUES.md. Recorded files from art/sounds only (the four new ones are made by tools/game-art/sounds.js, like the rest).
       GKIT.cue(name, { vol, rate })      a one-shot: coin ring boost impact burst miss recover victory mastery start
       GKIT.loop(name) -> { set(0..1), stop() }   a seamless loop: engine (set = speed: it plays faster and louder), air (set = how fast)
       GKIT.music.play(GKIT.CUES.calm.music)      the calm music option
     Nothing plays before his first tap or key; nothing plays when muted (a loop goes silent and comes back); every cue and the music sink
     while the guide speaks, so his words stay clear; a hidden tab sleeps. Short cues are decoded once after his first tap (small files), so
     each one starts on time; jingles load the first time they are used. */
  var CUES = K.CUES = {
    coin: { f: ['/sounds/sfx-coin-1.mp3', '/sounds/sfx-coin-2.mp3', '/sounds/sfx-coin-3.mp3'], v: 0.5, j: 0.04 },
    ring: { f: ['/sounds/game-sfx-crystal.mp3'], v: 0.5, j: 0.03 },
    boost: { f: ['/sounds/game-sfx-boost.mp3'], v: 0.6 },
    impact: { f: ['/sounds/sfx-land.mp3', '/sounds/sfx-bump-1.mp3'], v: 0.55, j: 0.06 },
    burst: { f: ['/sounds/game-sfx-burst.mp3'], v: 0.6 },
    miss: { f: ['/sounds/game-sfx-soft-miss.mp3'], v: 0.5 },
    recover: { f: ['/sounds/game-sfx-rise.mp3'], v: 0.45 },
    start: { f: ['/sounds/game-jingle-start.mp3'], v: 0.5, late: 1 },
    victory: { f: ['/sounds/game-jingle-chapter.mp3'], v: 0.6, late: 1 },
    mastery: { f: ['/sounds/game-jingle-summit.mp3'], v: 0.6, late: 1 },
    engine: { f: ['/sounds/game-loop-engine.mp3'], v: 0.22, loop: [0.8, 1.7] },
    air: { f: ['/sounds/game-loop-air.mp3'], v: 0.18, loop: [0.85, 1.3] },
    calm: { music: 'game-music-kingdom' }   /* /sounds/game-music-kingdom.mp3 */
  };
  var AU = K.audio = { ctx: null, bus: null, buf: {}, want: {}, loops: [], tapped: false, duck: 1, turn: {} };
  function auCtx() {
    if (AU.ctx === null) { try { var X = window.AudioContext || window.webkitAudioContext; AU.ctx = X ? new X() : false; } catch (e) { AU.ctx = false; }
      if (AU.ctx) { AU.bus = AU.ctx.createGain(); AU.bus.connect(AU.ctx.destination); } }
    if (AU.ctx && AU.ctx.state === 'suspended' && !document.hidden) { try { var r = AU.ctx.resume(); if (r && r.catch) r.catch(function () {}); } catch (e) {} }
    return AU.ctx; }
  function auLoad(f) { var c = AU.ctx; if (!c || AU.want[f]) return; AU.want[f] = 1;
    try { fetch(f).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
      .then(function (b) { return new Promise(function (res, rej) { c.decodeAudioData(b, res, rej); }); })
      .then(function (buf) { AU.buf[f] = buf; auLoops(); }, function () { AU.buf[f] = false; }); } catch (e) { AU.buf[f] = false; } }
  function auReady() { return AU.ctx && AU.ctx.state === 'running'; }
  function auTap() { if (!AU.tapped) { AU.tapped = true; if (auCtx()) Object.keys(CUES).forEach(function (k) { var c = CUES[k]; if (c.f && !c.late) c.f.forEach(auLoad); }); } else auCtx(); auLoops(); }
  ['pointerdown', 'keydown', 'touchend'].forEach(function (t) { addEventListener(t, auTap, true); });   /* the browser lets sound start on his first tap or key */
  document.addEventListener('visibilitychange', function () { if (!AU.ctx) return; try { if (document.hidden) AU.ctx.suspend(); else if (AU.tapped) AU.ctx.resume(); } catch (e) {} });
  K.cue = function (name, o) {
    var c = CUES[name]; o = o || {}; if (!c || !c.f || c.loop || S.mute || !AU.tapped) return false;
    var i = AU.turn[name] = ((AU.turn[name] || 0) + 1) % c.f.length, f = c.f[i], vol = c.v * (o.vol == null ? 1 : o.vol);
    var rate = o.rate || (c.j ? 1 + (Math.random() * 2 - 1) * c.j : 1);
    try { auCtx(); if (auReady() && AU.buf[f]) { var s = AU.ctx.createBufferSource(), g = AU.ctx.createGain(); s.buffer = AU.buf[f]; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); g.connect(AU.bus); s.start(0); return true; }
      auLoad(f); var a = new Audio(f); a.volume = Math.max(0, Math.min(1, vol * AU.duck));   /* not decoded yet: the element, as K.sound does */ var p = a.play(); if (p && p.catch) p.catch(function () {}); return true; } catch (e) { return false; } };
  function auLoops() { AU.loops.forEach(function (h) { h._go(); }); }
  K.loop = function (name) {
    var c = CUES[name]; if (!c || !c.loop) return { set: function () {}, stop: function () {} };
    var f = c.f[0], lvl = 0, src = null, g = null, gone = false;
    function vol() { return S.mute ? 0 : c.v * (0.6 + 0.4 * lvl); }
    function rt() { return c.loop[0] + (c.loop[1] - c.loop[0]) * lvl; }
    var h = { _go: function () { if (gone || src || !AU.tapped || !auReady()) return; if (!AU.buf[f]) return auLoad(f);
        src = AU.ctx.createBufferSource(); g = AU.ctx.createGain(); src.buffer = AU.buf[f]; src.loop = true; src.playbackRate.value = rt(); g.gain.value = 0;
        src.connect(g); g.connect(AU.bus); src.start(0); g.gain.setTargetAtTime(vol(), AU.ctx.currentTime, 0.15); },
      _mix: function () { if (src) { var t = AU.ctx.currentTime; g.gain.setTargetAtTime(vol(), t, 0.08); src.playbackRate.setTargetAtTime(rt(), t, 0.12); } },
      set: function (l) { lvl = Math.max(0, Math.min(1, Number(l) || 0)); h._mix(); return h; },
      stop: function () { gone = true; AU.loops = AU.loops.filter(function (x) { return x !== h; });
        if (src) { var s0 = src, t = AU.ctx.currentTime; g.gain.setTargetAtTime(0, t, 0.08); try { s0.stop(t + 0.5); } catch (e) {} src = null; } },
      level: function () { return lvl; }, playing: function () { return !!src; } };
    AU.loops.push(h); h._go(); return h; };
  /* the guide speaks: every cue, every loop and the music sink to about a third, and come back when he is done; mute silences the loops */
  var auWas = '';
  setInterval(function () { var talk = !S.mute && window.speechSynthesis && speechSynthesis.speaking, d = talk ? 0.35 : 1, now = d + '|' + !!S.mute;
    if (now === auWas) return; auWas = now; AU.duck = K.duck = d;
    if (AU.bus) AU.bus.gain.setTargetAtTime(d, AU.ctx.currentTime, 0.08);   /* every cue and loop goes through this one bus */
    AU.loops.forEach(function (h) { h._mix(); }); if (K.music && K.music.duck) K.music.duck(); }, 150);
})();
