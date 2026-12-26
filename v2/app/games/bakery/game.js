/* v2/app/games/bakery/game.js: THE BAKERY (seat GAME7, PROMPT-V6 section 3.5), the fractions game. Design: docs/v2-all/pieces/bakery.md.
   STORY: Friday morning on Glen Avenue. Tzvi Hirsch runs the counter of his Abba's bakery, and every family's order must go out fair
   before Shabbos. Each order done right goes into a box and out the door; the last 3 orders of the morning are the big Shabbos orders
   (the music changes); the payoff is the challah on the Shabbos table.
   THE SKILL IS THE ACTION (GREAT-GAMES 10): he CUTS the pie with the knife (drags across it), LIFTS the pieces an order asks for into the
   box, HANDS OVER the bigger piece, DEALS rolls onto plates. He never taps one lit answer among three.
   A MISS COSTS (RULES 20): the pie he cut wrong goes on the crumbs tray (counted), the customer waits, a new pie comes, and the same order
   comes back. It never shows the answer: How to do it holds the steps.
   PICTURES (RULES 17, all from art/): /pics/core-c45-p-bakery.webp (the bakery, Tzvi Hirsch and Abba), /pics/game-e4-housefront-3.webp
   (the shop front), /pics/core-c45-cast-tzvi.webp (Tzvi Hirsch at the counter), /pics/ws-w-bun.webp (the rolls),
   /pics/challah-on-shabbos-tray.webp (the payoff). The pie on the counter is the math model (as in the lessons, PV.part) until the
   painted top-down pie arrives (docs/art-orders/GAME7-BAKERY.md, bake-cake-top): then set PIC.top and the model is drawn over it.
   SOUND: /sounds/game-music-city.mp3, /sounds/game-music-boss.mp3, /sounds/game-sfx-carve.mp3, /sounds/sfx-bell-1.mp3,
   /sounds/sfx-box-open.mp3, /sounds/game-sfx-soft-miss.mp3, /sounds/sfx-drop-1.mp3, /sounds/game-sfx-crystal.mp3, /sounds/sfx-streak-3.mp3,
   /sounds/game-jingle-summit.mp3.
   Money: the stage shows the server's rates as PREVIEW only. Right or wrong: only BAKEBANK.judge says.
   THE HANDOFF (games/half.js): ?skill=<code>&from=lesson (or ?lv=B1) opens that lesson's level; the end card's gold button is "Back to the lesson". */
(function () {
  var B = window.BAKEBANK, S = window.STAGE, K = window.GKIT, $ = function (q) { return document.querySelector(q); };
  var PIC = { shop: '/pics/core-c45-p-bakery.webp', front: '/pics/game-e4-housefront-3.webp', tzvi: '/pics/core-c45-cast-tzvi.webp', tzst: '/pics/bk-tzvi-stand.webp',
    bun: '/pics/ws-w-bun.webp', table: '/pics/core-math-frac0405-today.webp', family: '/pics/game-e5-family.webp', cake: '/pics/kabc-pic-cake.webp', top: '/pics/bake-cake-top.webp',
    /* G-BAKE 2026-12-22: the GAME7-BAKERY order, arrived 12-20 and placed here: a calm counter with an empty middle (the work), Tzvi Hirsch
       and Abba in four poses each, the roll for the tower, the delivery bike and the Shabbos street */
    counter: '/pics/bake-counter-wide.webp', street: '/pics/bake-shabbos-street.webp', bike: '/pics/bake-bike.webp', roll: '/pics/g4-bake-roll-top.webp', babka: '/pics/bake-babka-long.webp',
    tzp: ['/pics/bake-tzvi-poses-1.webp', '/pics/bake-tzvi-poses-2.webp', '/pics/bake-tzvi-poses-3.webp', '/pics/bake-tzvi-poses-4.webp'],
    abba: ['/pics/bake-abba-poses-1.webp', '/pics/bake-abba-poses-2.webp', '/pics/bake-abba-poses-3.webp', '/pics/bake-abba-poses-4.webp'] };
  /* ZOOM AND TRICKS (docs/v2-all/ZOOM-AND-TRICKS.md): a right first try within FAST_MS makes the next order come sooner and plays a trick
     (a movement of the pictures already here, at most 1 second, never the same twice in a row, a bigger one every 4th quick order in a row).
     No money for speed: the stage pays only for right answers. The painted clock on the bakery wall (core-c45-p-bakery, its face at 364,66 of
     1100x620) gets hands that move from 7 in the morning toward candle lighting as each order goes out: never a timer on him. */
  var AWAY = { B3C: { bg: '/pics/game-e4-housefront-3.webp', line: 'Out front: the trays go to the shul.' },
    B3D: { bg: '/pics/core-c45-b5-ch10.webp', line: 'In the back room with Reb Shimon.' } };
  var FAST_MS = 6000, TRICKS = ['Spin!', 'Toss!', 'Flip!', 'Hop!', 'Twirl!'], BIG = 'Big toss!', STREAK = ['3 in a row!', 'On fire!', 'The line is flying!', 'Unstoppable!'];
  var SENT = 0; try { SENT = +localStorage.getItem('bk-sent') || 0; } catch (e) {}
  var RUN = 8, FINAL = 3, PR = 100;   /* 8 orders a morning, the last 3 the big Shabbos orders; the pie has radius 100 in its own drawing */
  var Q = new URLSearchParams(location.search), FROM = Q.get('from') === 'lesson';
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var STARS = {}; try { STARS = JSON.parse(localStorage.getItem('bk-stars') || '{}'); } catch (e) {}
  /* G-BAKE: his best run of first-try right orders on each morning (a record to beat; never time, never money) */
  var BEST = {}; try { BEST = JSON.parse(localStorage.getItem('bk-best') || '{}'); } catch (e) {}
  var R = null, cur = null, busy = false, seen = false;
  try { seen = localStorage.getItem('bk-seen') === '1'; } catch (e) {}
  function hush() { if (K && K.hush) K.hush(); else S.speak(''); }
  function snd(n, v) { if (K) K.sound(n, v || 0.5); }

  /* ---------- the title, the story, the street (the map) ---------- */
  function title(sub) {
    $('#ui').innerHTML = '<div class="bk-title" style="background-image:url(' + PIC.shop + ')"><div class="bk-title-in"><h1>The Bakery</h1>' +
      '<p>' + esc(sub || 'Friday morning. Every order must go out fair before Shabbos.') + '</p><button class="bk-gold" id="go">Start</button></div></div>';
  }
  function story(done) {
    $('#ui').innerHTML = '';
    K.opening({ title: 'The Bakery', music: 'game-music-city',
      scenes: [
        { bg: PIC.front, alt: 'A red wooden bakery shop with a striped awning and loaves in the window', line: 'It is Friday morning on Glen Avenue.' },
        { bg: PIC.shop, focus: { x: 50, y: 45, zoom: 1 }, alt: 'Tzvi Hirsch and the boys help Abba in the busy bakery', line: 'Abba bakes. You run the counter today.' },
        { bg: PIC.table, alt: 'Two boys at the Shabbos table, candles lit, each tasting kugel from a different pan', line: 'Every piece must be fair. Every family is waiting!' }],
      onDone: function () { seen = true; try { localStorage.setItem('bk-seen', '1'); } catch (e) {} done(); } });
  }
  function map() {
    hush(); if (K) K.music.play('game-music-city');
    var rows = B.levels.map(function (l) { var st = STARS[l.id] || 0;
      return '<button class="bk-lv' + (st ? ' done' : '') + '" data-lv="' + l.id + '"><span class="bk-lvn">Level ' + (l.n + 1) + '</span><b>' + esc(l.name) + '</b>' +
        '<span class="bk-st">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= st ? 'on' : '') + '">★</i>'; }).join('') + '</span>' +
        (BEST[l.id] ? '<span class="bk-best">Best: ' + BEST[l.id] + ' in a row</span>' : '') + '</button>'; }).join('');
    $('#ui').innerHTML = '<div class="bk-map" style="background-image:url(' + PIC.front + ')"><div class="bk-map-in"><h1>The Bakery</h1><p class="bk-home">' + home() + '</p>' +
      '<p class="bk-sub">Pick a morning at the counter.</p><div class="bk-lvs">' + rows + '</div>' + rideRow() + rushRow() + '<button class="bk-plain" id="again">Watch the story</button></div></div>';
    [].forEach.call(document.querySelectorAll('.bk-lv'), function (b) { b.onclick = function () { start(b.dataset.lv); }; });
    [].forEach.call(document.querySelectorAll('.bk-rgo'), function (b) { b.onclick = function () { rush(b.dataset.lv); }; });
    [].forEach.call(document.querySelectorAll('.bk-dgo'), function (b) { b.onclick = function () { ride(b.dataset.lv); }; });
    $('#again').onclick = function () { story(map); };
  }
  /* G-BAKE step 5: THE DELIVERY RUN (ride.js): he rides the delivery bike himself; open after any morning he finished */
  function ride(lv) { hush(); if (Rq) { cancelAnimationFrame(Rq.raf); Rq = null; } R = null; window.BAKERIDE.start(lv, HELP); }
  function rideRow() { var open = B.levels.filter(function (l) { return STARS[l.id]; });
    return '<div class="bk-rushes bk-rides"><b>Delivery Run</b> ' + (open.length ? open.map(function (l) { var b = window.BAKERIDE && window.BAKERIDE.best(l.id); return '<button class="bk-plain bk-dgo" data-lv="' + l.id + '">' + esc(l.name) + (b ? ' · ' + b + ' s' : '') + '</button>'; }).join('') :
      '<span>Finish a morning to ride its deliveries.</span>') + '</div>'; }
  function rushRow() { var open = B.levels.filter(function (l) { return rushOpen(l.id); });
    return '<div class="bk-rushes"><b>Ticket Rush</b> ' + (open.length ? open.map(function (l) { return '<button class="bk-plain bk-rgo" data-lv="' + l.id + '">' + esc(l.name) + (RBEST[l.id] ? ' · best ' + RBEST[l.id] : '') + '</button>'; }).join('') :
      '<span>Get 2 stars on a morning to open its Ticket Rush.</span>') + '</div>'; }
  /* progress he keeps (GREAT-GAMES 8): every morning finished fills a shelf */
  function home() { var n = 0, st = 0; B.levels.forEach(function (l) { if (STARS[l.id]) { n++; st += STARS[l.id]; } });
    return '<b>' + n + '</b> of ' + B.levels.length + ' mornings done · <b>' + st + '</b> ★ · <b>' + SENT + '</b> orders sent</p><p class="bk-window">' +
      Array.apply(null, Array(Math.min(SENT, 24))).map(function (x, i) { return '<i class="bk-sent" style="background-image:url(' + (i % 2 ? PIC.bun : PIC.cake) + ')"></i>'; }).join(''); }

  /* ---------- a morning: 8 orders ---------- */
  /* G-BAKE: who is at the counter (warm, never about him): one line each, never the same twice in a morning */
  var WHO = ['Reb Feivel is here. He measures with a ruler!', 'The Katz twins! They check who got more.', 'Zeide Berel wants it just right.',
    'Six hungry cousins are at the door!', 'Shmuli forgot his wallet again. Abba says it is fine.', 'The rebbe\'s grandchildren are here!',
    'Reb Getzel counts every crumb.', 'The new family on the block! Make it nice.', 'The mashgiach is watching. Fair pieces!',
    'Yanky brought his little brother. He wants the same!', 'The choir boys sang all the way here!', 'Reb Nosson ran here in his slippers!'];
  var ABBA = { streak: ['Look at that line move!', 'That is how a baker works!', 'Abba is proud of you!', 'Fair every time!'],
    flour: ['Achoo! Too much flour!', 'Oops! The flour bag tipped over!', 'Who put the flour on the fan?'] };
  var TZVI = { right: ['Out the door!', 'Fair pieces!', 'They love it!', 'Next order!', 'Perfect!'], wrong: ['Not this order. Look again.', 'Look again.', 'Let us look again.'], again: 'There it is!' };
  function start(lv) {
    var l = B.by[lv]; if (!l) return map();
    S.mount({ grower: { label: 'Orders', slots: RUN + 1 }, key: 'bakery' }); FX.pool = null;
    R = { lv: lv, l: l, run: 0, best0: BEST[lv] || 0, queue: order(l), done: 0, firsts: 0, crumbs: 0, final: false, k: 0, zoom: 0, last: '', surp: 2 + Math.floor(Math.random() * 3), gold: [] };   /* REV2: one rush order each morning (order 3, 4 or 5): a golden box for a first-try right */
    var away = AWAY[lv];   /* REV2: B3C and B3D play in a second place (out front, the back room) */
    $('#ui').innerHTML = '<div class="bk-play' + (away ? ' bk-away bk-away-' + lv : '') + '" id="play"><div class="bk-bg" style="background-image:url(' + (away ? away.bg : PIC.counter) + ')"></div>' +
      '<div class="bk-clock" id="clock" aria-hidden="true"><b class="f"></b><i class="h"></i><i class="m"></i></div><div class="bk-steam"><i></i><i></i><i></i></div>' +
      '<img class="bk-tzv" id="tzv" src="' + PIC.tzp[0] + '" alt="Tzvi Hirsch at the counter"><div class="bk-abba" id="abba" aria-hidden="true"><img alt="" src="' + PIC.abba[1] + '"><span class="bk-abub"></span></div>' +
      '<div class="bk-tower" id="tower" aria-label="The Shabbos roll tower"></div><div class="bk-oven" id="oven" aria-hidden="true"><i class="r"></i><img alt="" src="/pics/braided-challah-sesame.webp"><b></b></div><div class="bk-fx" id="fx" aria-hidden="true"></div>' +
      '<div class="bk-top"><div id="hud"></div><div class="bk-tag" id="tag"></div></div>' +
      '<i class="bk-walk" id="walk" style="background-image:url(' + PIC.family + ')"></i><div class="bk-trick" id="trick"></div>' +
      '<div class="bk-counter" id="counter"></div>' +
      '<div class="bk-shelf" id="shelf" aria-label="Orders sent"></div></div>';
    if (l.boss) { R.final = true; R.news = 'The shul\'s list! Every kind of order, before Shabbos!'; oven(); }   /* REV3: the Erev Shabbos rush is a rush from the first order */
    hud(); place(); clock(); if (K) K.music.play(l.boss ? 'game-music-boss' : 'game-music-city'); if (l.boss) $('#play').classList.add('bk-rush');
    S.banner('<b>' + esc(l.name) + '.</b> ' + (l.boss ? 'The clock is late. Every order before Shabbos!' : away ? away.line : innerWidth < 600 ? '' : 'Make every order fair.'));
    setTimeout(next, 900);
  }
  /* the morning's 8 orders: shuffled, but never the same kind 3 times in a row when the level has more than one kind */
  /* M5-REV1: 9 orders a morning: 2 review orders from the level before (mixed in), and the last order is the shul's kiddush in 2 parts
     (two orders of this level, back to back: the bell rings, both must go out). Never the same kind 3 times in a row. */
  function order(l) { var prev = B.levels[l.n - 1], plain = function (x) { return function (d, i) { return !x.kid || x.kid.indexOf(i) < 0; }; },
      own = shuf(l.items.map(function (d, i) { return { lv: l.id, i: i }; }).filter(function (o) { return plain(l)(0, o.i); }));
    var rev = prev ? shuf(prev.items.map(function (d, i) { return { lv: prev.id, i: i, rev: true }; }).filter(function (o) { return plain(prev)(0, o.i); })).slice(0, 2) : [];
    var kid = l.kid ? l.kid.map(function (i) { return { lv: l.id, i: i }; }) : own.splice(0, 2), q = shuf(own.slice(0, RUN - 1 - rev.length).concat(rev));
    var K2 = function (e) { return B.by[e.lv].items[e.i][0]; };
    for (var t = 0; t < 30; t++) { var bad = -1; for (var i = 2; i < q.length; i++) if (K2(q[i]) === K2(q[i - 1]) && K2(q[i]) === K2(q[i - 2])) { bad = i; break; }
      if (bad < 0) break; var j = Math.floor(Math.random() * q.length), x = q[bad]; q[bad] = q[j]; q[j] = x; }
    return q.concat(kid); }
  /* the clock face in the painting, wherever the painting is cropped (background-size: cover) */
  function place() { var b = $('.bk-bg'), c = $('#clock'); if (!b || !c) return; var r = b.getBoundingClientRect(), k = Math.max(r.width / 1100, r.height / 619),
      px = innerWidth < 760 ? 0.3 : 0.5, ox = (r.width - 1100 * k) * px, oy = (r.height - 619 * k) * 0.35;
    c.style.left = (r.left + ox + 988 * k) + 'px'; c.style.top = (r.top + oy + 75 * k) + 'px'; c.style.setProperty('--r', (54 * k) + 'px'); }
  function clock() { var c = $('#clock'); if (!c || !R) return; var m = 420 + R.done / RUN * 570;   /* 7:00 to 16:30, candle lighting */
    c.querySelector('.h').style.transform = 'rotate(' + ((m / 60 % 12) * 30) + 'deg)'; c.querySelector('.m').style.transform = 'rotate(' + (m % 60 * 6) + 'deg)';
    c.classList.toggle('late', R.final); }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); } if (K) K.music.level(S.streak); }
  function say(line, mood) { var b = $('#bub'), f = $('#tz'); if (!b) return; b.textContent = line; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
    if (f) { f.className = 'bk-tz ' + (mood || ''); void f.offsetWidth; f.classList.add('go'); } }
  /* the Shabbos challah in the oven (REV-G-BAKE rev1: danger 3, "not much at stake"): with the last orders the challah goes in; the ring
     fills, at 3/4 it glows hot and smells done, and if the orders are not out yet Abba slides it out just in time. It never burns:
     suspense, never a loss. Orders out first: the end card says it came out golden, right on time. */
  function oven() { var o = $('#oven'); if (!o || R.ov) return; var ms = R.l.boss ? 95000 : 42000; var me = R.ov = { t: [] };
    o.querySelector('.r').style.animationDuration = ms + 'ms'; o.querySelector('b').textContent = 'Challah in the oven'; o.classList.add('on'); if (innerWidth < 760) setTimeout(function () { if (R && R.ov === me) say('The challah is in the oven!', 'happy'); }, 1600);
    R.ov.t.push(setTimeout(function () { if (!R || R.ov !== me) return; o.classList.add('hot'); o.querySelector('b').textContent = 'Smells done!'; snd('sfx-bell-1', 0.4); if (innerWidth < 760) say('The challah smells done! Quick!', 'happy'); }, ms * 0.75));
    R.ov.t.push(setTimeout(function () { if (!R || R.ov !== me) return; me.saved = true; o.classList.remove('hot'); o.classList.add('out'); o.querySelector('b').textContent = 'Out, golden!';
      snd('game-sfx-sparkle', 0.5); burst(o, 24, true); if (innerWidth >= 760) abba(1, 'Just in time! Golden challah!', 2200); else say('Abba got the challah out just in time!', 'happy'); }, ms)); }
  function ovenDone() { if (!R || !R.ov) return ''; R.ov.t.forEach(clearTimeout); var o = $('#oven'); if (o && !R.ov.saved) { o.classList.remove('hot'); o.classList.add('out'); o.querySelector('b').textContent = 'Out, golden!'; }
    return R.ov.saved ? 'Abba pulled the challah out just in time!' : 'The challah came out golden, right on time!'; }
  /* the shul's mark (REV-G-BAKE rev1: something at stake he sees coming): a flag on the roll tower, RUN orders out = the shul's Shabbos rolls */
  function goal() { var t = $('#tower'); if (!t || !R) return; var g = t.querySelector('.bk-tgoal'), n = Math.min(R.done, RUN);
    if (!g) { g = document.createElement('b'); g.className = 'bk-tgoal'; t.appendChild(g); }
    g.textContent = n >= RUN ? 'The shul: done!' : 'The shul: ' + n + ' of ' + RUN; g.classList.toggle('got', n >= RUN);
    if (n === RUN - 1 && !R.goal1) { R.goal1 = 1; setTimeout(function () { if (R && innerWidth >= 760) abba(1, 'One more order and the shul has its Shabbos rolls!', 2200); }, 900); }
    if (n >= RUN && !R.goal2) { R.goal2 = 1; snd('game-sfx-sparkle', 0.6); burst(g, 40, true); if (innerWidth >= 760) abba(4, 'The shul has its Shabbos rolls! Yasher koach!', 2400); } }
  function shelf() { goal(); var s = $('#shelf'); if (s) s.innerHTML = '<span>Sent</span>' + Array.apply(null, Array(R.done)).map(function (x, i) { return '<i class="bk-sent' + (R.gold.indexOf(i) >= 0 ? ' gold' : '') + '" style="background-image:url(' + (i % 2 ? PIC.bun : PIC.cake) + ')"></i>'; }).join('') +
    (R.crumbs ? '<span class="bk-cr">Crumbs: ' + R.crumbs + '</span>' : ''); }

  function next(again) {
    hush(); busy = false;
    if (!again) {
      if (!R.queue.length) return end();
      if (!R.final && R.done >= RUN - FINAL) { R.final = true; $('#play').classList.add('bk-rush'); if (K) K.music.play('game-music-boss'); snd('sfx-bell-1', 0.6);
        R.news = 'Shabbos orders! 3 to go!'; oven(); }   /* said by Tzvi Hirsch in his bubble: a banner here would cover the new order */
      var o = R.queue.shift(); cur = { lv: o.lv, i: o.i, d: B.by[o.lv].items[o.i], rev: !!o.rev, kid: R.done === RUN - 1 ? (R.queue.length ? 1 : 2) : 0, missed: false, seq: ++R.k }; S.item();
      if (cur.kid === 1) { R.news = 'The shul\'s kiddush! Two parts, both right!'; snd('sfx-bell-1', 0.7); }
      else if (cur.kid === 2) R.news = 'Part 2 of the kiddush!';
      else if (R.done === R.surp && WATCH_KINDS[cur.d[0]] && !WATCHED[cur.d[0]]) R.surp++;   /* a Watch me order is never the golden rush order */
      else if (R.done === R.surp) { cur.surp = true; R.news = 'A rush order! Right the first time: a golden box!'; snd('sfx-bell-1', 0.6); }
      else if (cur.rev && !R.news) R.news = 'An order from yesterday!';
    } else cur.seq = ++R.k;
    cur.t0 = Date.now(); clock(); var news = R.news; R.news = '';
    var d = cur.d, kind = d[0], c = $('#counter');
    c.innerHTML = '<div class="bk-ticket' + (R.final ? ' big' : '') + (cur.kid ? ' kid' : '') + (cur.surp ? ' surp' : '') + '"><div class="bk-who"><i class="bk-tz" id="tz" style="background-image:url(' + PIC.tzp[0] + ')"></i><span class="bk-bub" id="bub">' +
      (again ? 'Here is a new one.' : news || who()) + '</span></div>' +
      '<div class="bk-ask"><h2>' + esc(ask(d)) + '</h2><button class="bk-say" aria-label="Hear it again">🔊</button></div></div>' +
      '<div class="bk-work bk-k-' + kind + '" id="work"></div>';
    $('#tag').textContent = cur.surp ? 'A rush order!' : cur.kid ? 'The kiddush order: part ' + cur.kid + ' of 2' : R.final ? 'Shabbos orders: ' + (RUN - R.done) + ' to go' : 'Order ' + (R.done + 1) + ' of ' + (RUN + 1);
    cur.say = ask(d); S.speak(cur.say); pose(1);
    var ab = !news || innerWidth < 760 ? null : /kiddush/.test(news) ? [1, 'Fresh challah for the kiddush!'] : /shul/.test(news) ? [3, 'Here comes the shul\'s list!'] :
      /Shabbos orders/.test(news) ? [3, 'Three big ones before Shabbos!'] : /rush/i.test(news) ? [3, 'Quick! A rush order!'] : null;
    if (ab) abba(ab[0], ab[1], 1900);
    c.querySelector('.bk-say').onclick = function () { S.speak(cur.say); };
    ({ cut: cutOrder, box: boxOrder, big: bigOrder, share: shareOrder, line: lineOrder, jumps: lineOrder, tray: trayOrder, equal: equalOrder, wholes: wholesOrder, cmp: cmpOrder, same: cmpOrder, name: nameOrder })[kind]();
    c.classList.remove('bk-in'); void c.offsetWidth; c.classList.add('bk-in');
    idleOn(); if (!again && WATCH_KINDS[kind] && !WATCHED[kind]) watchMe(kind);
  }
  function ask(d) { return d[d.length - 2]; }
  function who() { if (!R.done && !R.k0) { R.k0 = 1; return 'Our first order!'; } R.who = R.who || shuf(WHO); return R.who.length ? R.who.shift() : 'Next order!'; }   /* every order: [kind, ..., ask, why] */

  /* ---------- G-BAKE: the people, the roll tower and the bursts (pictures from art/ only; code adds movement and sparks) ---------- */
  var calm = function () { return !!(K && K.still && K.still()) || (S.calm && S.calm()); };
  function pose(n) { var t = $('#tzv'); if (!t || t.dataset.p === String(n)) return; t.dataset.p = n; t.src = PIC.tzp[n - 1]; t.classList.remove('bk-pop'); void t.offsetWidth; t.classList.add('bk-pop'); }
  var abbaT = 0;
  function abba(n, line, ms) { var a = $('#abba'); if (!a) return; a.querySelector('img').src = PIC.abba[n - 1]; a.querySelector('.bk-abub').textContent = line || '';
    a.classList.remove('on'); void a.offsetWidth; a.classList.add('on'); clearTimeout(abbaT); abbaT = setTimeout(function () { a.classList.remove('on'); }, ms || 2300); }
  /* the Shabbos roll tower: every order out adds a roll; the taller it gets, the more it sways. A miss makes it wobble, never fall. */
  function tower(add, gold) { var t = $('#tower'); if (!t) return;
    var rolls = t.querySelectorAll('.bk-troll').length;
    if (add) { var i = rolls, row = 0, k = i; while (k >= 4 - row && row < 3) { k -= 4 - row; row++; }
      var r = document.createElement('i'); r.className = 'bk-troll' + (gold ? ' gold' : ''); r.style.backgroundImage = 'url(' + PIC.roll + ')';
      if (row > 2) { k = 0; row = 3 + (i - 9); }   /* past 9: one more roll on top each time (the tower gets tall and sways) */
      r.style.left = (row > 2 ? 37.5 : k * 25 + row * 12.5) + '%'; r.style.bottom = (row * 21) + '%'; t.appendChild(r); rolls++; }
    t.style.setProperty('--sway', Math.min(6, rolls * 0.6) + 'deg');
  }
  function wobble() { var t = $('#tower'); if (!t || !t.querySelector('.bk-troll')) return; t.classList.remove('bk-wob'); void t.offsetWidth; t.classList.add('bk-wob'); }
  /* sprinkles: one pooled, capped layer of small coloured sparks (at most 48 at a time; 10 in Calm) */
  var FX = { pool: null };
  function burst(el, n, big) { var f = $('#fx'); if (!f) return; n = Math.min(n, calm() ? 10 : 48);
    if (!FX.pool || !FX.pool[0].isConnected) { FX.pool = []; f.innerHTML = ''; for (var j = 0; j < 48; j++) { var e = document.createElement('i'); f.appendChild(e); FX.pool.push(e); } }
    var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 },
      x0 = r.left + r.width / 2, y0 = r.top + r.height / 2, C = ['#ff5a5f', '#ffd23f', '#3ec1d3', '#7bd389', '#ff9f1c', '#ffffff', '#c77dff'];
    for (var i = 0; i < n; i++) { var p = FX.pool[i], a = Math.random() * Math.PI * 2, d = (big ? 160 : 90) + Math.random() * (big ? 260 : 120);
      p.style.left = x0 + 'px'; p.style.top = y0 + 'px'; p.style.background = C[i % C.length];
      p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', (Math.sin(a) * d * 0.8 + (big ? 120 : 60)) + 'px'); p.style.setProperty('--rz', (Math.random() * 720 - 360) + 'deg');
      p.className = ''; void p.offsetWidth; p.className = big ? 'go big' : 'go'; } }
  function flour() { var f = $('#play'); if (!f) return; var d = document.createElement('div'); d.className = 'bk-flour'; f.appendChild(d); setTimeout(function () { d.remove(); }, 1500); }
  var WHAT = { cut: 'the fair cut', box: 'the right pieces', big: 'the bigger piece', share: 'the fair share', line: 'the right spot', jumps: 'the right spot',
    tray: 'the right part', equal: 'the same amount', wholes: 'the whole trays', cmp: 'the bigger share', same: 'the same amount', name: 'the right fraction' };

  /* ---------- the pie (radius 100, the middle at 0,0) ---------- */
  function pt(a, r) { a = a * Math.PI / 180; return [Math.cos(a) * r, Math.sin(a) * r]; }
  function sector(a0, a1, r) { var p = pt(a0, r), q = pt(a1, r), big = (a1 - a0) % 360 > 180 ? 1 : 0;
    if (a1 - a0 >= 359.9) return 'M' + (-r) + ',0A' + r + ',' + r + ' 0 1 1 ' + r + ',0A' + r + ',' + r + ' 0 1 1 ' + (-r) + ',0Z';
    if (a1 - a0 >= 179.9) { var m = pt((a0 + a1) / 2 + 13, r);   /* a half or more: two arcs, joined off the middle line (one 180-degree arc, or a join on the middle line, paints but the browser misses taps along that line) */
      return 'M0,0L' + p[0].toFixed(2) + ',' + p[1].toFixed(2) + 'A' + r + ',' + r + ' 0 0 1 ' + m[0].toFixed(2) + ',' + m[1].toFixed(2) + 'A' + r + ',' + r + ' 0 0 1 ' + q[0].toFixed(2) + ',' + q[1].toFixed(2) + 'Z'; }
    return 'M0,0L' + p[0].toFixed(2) + ',' + p[1].toFixed(2) + 'A' + r + ',' + r + ' 0 ' + big + ' 1 ' + q[0].toFixed(2) + ',' + q[1].toFixed(2) + 'Z'; }
  var DEFS = '<defs><radialGradient id="bkg" cx="0" cy="0" r="100" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f7dc9a"/><stop offset=".78" stop-color="#eec070"/>' +
    '<stop offset=".9" stop-color="#d79443"/><stop offset="1" stop-color="#b9732c"/></radialGradient></defs>';
  var FILL = function () { return PIC.top ? 'url(#bkt)' : 'url(#bkg)'; };
  if (PIC.top) DEFS = DEFS.replace('</defs>', '<pattern id="bkt" patternUnits="userSpaceOnUse" x="-126.7" y="-126.7" width="253.4" height="253.4"><image href="' + PIC.top + '" width="253.4" height="253.4"/></pattern></defs>');   /* the cake in the picture has radius 404 of 1024 */
  function pieSvg(id, parts, start) {   /* parts: null (whole) or n equal pieces */
    var n = parts || 1, w = 360 / n, s = start || -90, g = '';
    for (var i = 0; i < n; i++) g += '<path class="bk-pc" data-pc="' + i + '" d="' + sector(s + i * w, s + (i + 1) * w, PR) + '" fill="' + FILL() + '"/>';
    return '<svg class="bk-pie" id="' + id + '" viewBox="-115 -115 230 230" role="img" aria-label="A round pie' + (parts ? ' cut in ' + parts + ' equal pieces' : '') + '">' + DEFS +
      '<circle class="bk-board" r="108"/><g class="bk-pcs">' + g + '</g><g class="bk-cuts"></g><line class="bk-knife" x1="0" y1="0" x2="0" y2="0"/></svg>';
  }
  function lift(path, on, mid) { var p = pt(mid, on ? 14 : 0); path.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)'; path.classList.toggle('up', !!on); }

  /* CUT: he drags the knife. A drag through the middle is one cut edge to edge (2 cuts from the middle); a drag that starts (or ends)
     in the middle is one cut from the middle to the edge; a drag that misses the middle is a cut off to the side (the pieces cannot be equal). */
  function cutOrder() {
    var n = cur.d[1], w = $('#work');
    w.innerHTML = pieSvg('pie') + '<p class="bk-hint">' + (n === 3 ? 'Drag the knife from the middle to the edge.' : 'Drag the knife across the pie.') + '</p>';
    var svg = $('#pie'), knife = svg.querySelector('.bk-knife'), cuts = [], p0 = null;
    cur.cuts = cuts;
    function at(e) { var r = svg.getBoundingClientRect(), k = 230 / Math.min(r.width, r.height); return [(e.clientX - r.left - r.width / 2) * k, (e.clientY - r.top - r.height / 2) * k]; }   /* the drawing sits in the middle of its box */
    svg.addEventListener('pointerdown', function (e) { if (busy) return; e.preventDefault(); p0 = at(e); try { svg.setPointerCapture(e.pointerId); } catch (x) {}
      knife.setAttribute('x1', p0[0]); knife.setAttribute('y1', p0[1]); knife.setAttribute('x2', p0[0]); knife.setAttribute('y2', p0[1]); knife.classList.add('on'); });
    svg.addEventListener('pointermove', function (e) { if (!p0) return; var p = at(e); knife.setAttribute('x2', p[0]); knife.setAttribute('y2', p[1]); });
    svg.addEventListener('pointerup', function (e) { if (!p0) return; var a = p0, b = at(e); p0 = null; knife.classList.remove('on'); cut(a, b); });
    svg.addEventListener('pointercancel', function () { p0 = null; knife.classList.remove('on'); });
    function cut(a, b) {
      var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy); if (len < 35 || busy) return;
      var da = Math.hypot(a[0], a[1]), db = Math.hypot(b[0], b[1]), MID = 24;
      var t = -(a[0] * dx + a[1] * dy) / (len * len), off = Math.abs(a[0] * dy - a[1] * dx) / len;   /* where the line passes the middle, and how far from it */
      snd('game-sfx-carve', 0.5);
      if (da < MID && db > 55) add(ang(b));
      else if (db < MID && da > 55) add(ang(a));
      else if (off < MID && t > 0.15 && t < 0.85) { var g = ang(b); add(g); add(g + 180); }
      else { chord(a, b); return judgeCut(true); }
      if (cuts.length >= n) judgeCut(false);
    }
    function ang(p) { return Math.atan2(p[1], p[0]) * 180 / Math.PI; }
    function add(g) { cuts.push(((g % 360) + 360) % 360); var e = pt(g, PR + 3), L = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      L.setAttribute('x1', 0); L.setAttribute('y1', 0); L.setAttribute('x2', e[0].toFixed(1)); L.setAttribute('y2', e[1].toFixed(1)); svg.querySelector('.bk-cuts').appendChild(L); }
    function chord(a, b) {   /* the line he drew, out to the edge of the pie */
      var dx = b[0] - a[0], dy = b[1] - a[1], A = dx * dx + dy * dy, Bq = 2 * (a[0] * dx + a[1] * dy), C = a[0] * a[0] + a[1] * a[1] - PR * PR, D = Bq * Bq - 4 * A * C;
      if (D <= 0) return; var t1 = (-Bq - Math.sqrt(D)) / (2 * A), t2 = (-Bq + Math.sqrt(D)) / (2 * A), L = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      L.setAttribute('x1', a[0] + dx * t1); L.setAttribute('y1', a[1] + dy * t1); L.setAttribute('x2', a[0] + dx * t2); L.setAttribute('y2', a[1] + dy * t2); L.setAttribute('class', 'off');
      svg.querySelector('.bk-cuts').appendChild(L); }
    function judgeCut(off) {
      busy = true; var v = B.judge(cur.lv, cur.i, { cuts: cuts.slice(), off: off });
      if (v.ok) {   /* the pieces come apart, each exactly fair */
        var s = cuts.slice().sort(function (p, q) { return p - q; })[0], g = svg.querySelector('.bk-pcs'), wdg = 360 / n, h = '';
        for (var i = 0; i < n; i++) h += '<path class="bk-pc" d="' + sector(s + i * wdg, s + (i + 1) * wdg, PR) + '" fill="' + FILL() + '" style="transform:translate(' + pt(s + (i + 0.5) * wdg, 7).join('px,') + 'px)"/>';
        g.innerHTML = h; svg.querySelector('.bk-cuts').innerHTML = ''; svg.classList.add('cut');
        return right(svg, v);
      }
      return wrong(svg, v, off ? 'That cut missed the middle. Not fair!' : 'The pieces are not the same size!');
    }
  }
  /* BOX: the pie is cut; he lifts pieces into the box and sends it */
  function boxOrder() {
    var n = cur.d[1], w = $('#work'), up = {};
    w.innerHTML = pieSvg('pie', n) + '<div class="bk-boxbar"><div class="bk-crate" id="crate"><b id="inbox">0</b> in the box</div><button class="bk-gold" id="send">Send the box</button></div>';
    var svg = $('#pie'), wdg = 360 / n;
    [].forEach.call(svg.querySelectorAll('.bk-pc'), function (p) { var i = +p.dataset.pc; p.setAttribute('tabindex', '0'); p.setAttribute('role', 'button'); p.setAttribute('aria-label', 'Piece ' + (i + 1));
      p.onclick = function () { if (busy) return; up[i] = !up[i]; lift(p, up[i], -90 + (i + 0.5) * wdg); snd(up[i] ? 'sfx-card-place-1' : 'sfx-drop-1', 0.4);
        $('#inbox').textContent = Object.keys(up).filter(function (k) { return up[k]; }).length; }; });
    $('#send').onclick = function () { if (busy) return; busy = true; var k = Object.keys(up).filter(function (x) { return up[x]; }).length, v = B.judge(cur.lv, cur.i, k);
      if (v.ok) { snd('sfx-box-open', 0.5); return right(svg, v); }
      wrong(svg, v, k ? boxMiss(k) : 'The box is empty!'); };
  }
  /* the box miss names what he boxed and what the order wanted (REV-G-BAKE rev1 must-fix 2) */
  function boxMiss(k) {
    var n = cur.d[1], want = cur.d[2], nm = B.words(cur.lv, n) || ['piece', 'pieces'], pc = function (x) { return x + (x === 1 ? ' piece' : ' pieces'); };
    return 'That is ' + pc(k) + '. ' + (want === n ? 'The whole pie is ' + pc(n) + '.' : (want === 1 ? 'One ' + nm[0] : want + ' ' + nm[1]) + (want === 1 ? ' is ' : ' are ') + pc(want) + '.');
  }
  /* BIG: two pies the same size, cut in different numbers of pieces; he hands over a piece from one */
  function bigOrder() {
    var ab = shuf(cur.d[1]), w = $('#work');
    w.innerHTML = '<div class="bk-two">' + ab.map(function (n, j) { return '<div class="bk-half">' + pieSvg('pie' + j, n) + '</div>'; }).join('') + '</div><p class="bk-hint">Tap a piece to hand it over.</p>';
    ab.forEach(function (n, j) { var svg = $('#pie' + j);
      [].forEach.call(svg.querySelectorAll('.bk-pc'), function (p) { p.setAttribute('tabindex', '0'); p.setAttribute('role', 'button'); p.setAttribute('aria-label', 'A piece of the pie cut in ' + n);
        p.onclick = function () { if (busy) return; busy = true; lift(p, true, -90 + (+p.dataset.pc + 0.5) * 360 / n); var v = B.judge(cur.lv, cur.i, n);
          if (v.ok) right(p, v); else wrong(svg, v, 'That piece is the smaller one!'); }; }); });
  }
  /* SHARE: rolls on the tray; he taps a plate to put the next roll on it (Start over puts them all back on the tray) */
  function shareOrder() {
    var N = cur.d[1], P = cur.d[2], w = $('#work'), on = []; for (var i = 0; i < P; i++) on.push(0);
    w.innerHTML = '<div class="bk-tray" id="tray"></div><div class="bk-plates">' + on.map(function (x, j) { return '<button class="bk-plate" data-p="' + j + '" aria-label="Plate ' + (j + 1) + '"><span class="bk-rolls"></span></button>'; }).join('') + '</div>' +
      '<p class="bk-hint">Tap a plate to put a roll on it.</p><button class="bk-plain bk-redo" id="redo">Start over</button>';
    function draw() { var left = N - on.reduce(function (a, b) { return a + b; }, 0);
      $('#tray').innerHTML = Array.apply(null, Array(left)).map(function () { return '<i class="bk-roll" style="background-image:url(' + PIC.bun + ')"></i>'; }).join('') || '<span>The tray is empty.</span>';
      [].forEach.call(document.querySelectorAll('.bk-plate'), function (b) { var j = +b.dataset.p; b.querySelector('.bk-rolls').innerHTML = Array.apply(null, Array(on[j])).map(function () { return '<i class="bk-roll" style="background-image:url(' + PIC.bun + ')"></i>'; }).join(''); });
      return left; }
    [].forEach.call(document.querySelectorAll('.bk-plate'), function (b) { b.onclick = function (e) { if (busy) return; var j = +b.dataset.p, left = N - on.reduce(function (a, c) { return a + c; }, 0);
      if (!left) return; on[j]++; snd('sfx-card-place-1', 0.4);
      if (!draw()) { busy = true; var v = B.judge(cur.lv, cur.i, on.slice()); setTimeout(function () { if (v.ok) right($('.bk-plates'), v); else wrong($('.bk-plates'), v, 'The plates are not the same!'); }, 350); } }; });
    $('#redo').onclick = function () { if (busy) return; for (var j = 0; j < P; j++) on[j] = 0; snd('sfx-drop-1', 0.35); draw(); };   /* every roll back on the tray */
    cur.plates = on; draw();
  }

  /* LINE: a long babka over a line from 0 to 1 in d equal jumps; he slides the knife along it and cuts (Cut here). Where he cuts is judged,
     not the nearest mark: his own count of the jumps is the skill. */
  function lineOrder() {
    var J = cur.d[0] === 'jumps', d = cur.d[1], w = $('#work'), pos = 0.5, parts = J ? 1 : d;
    function ticks(n) { var h = ''; for (var m = 0; m <= n; m++) h += '<span class="bk-tick' + (m === 0 || m === n ? ' end' : '') + '" style="left:' + (m / n * 100) + '%">' + (m === 0 ? '<b>0</b>' : m === n ? '<b>1</b>' : '') + '</span>'; return h; }
    w.innerHTML = (J ? '<div class="bk-cutrow"><button class="bk-plain bk-pm" id="less" aria-label="Fewer jumps">\u2212</button><span class="bk-np" id="npw"></span><button class="bk-plain bk-pm" id="more" aria-label="More jumps">+</button></div>' : '') +
      '<div class="bk-line" id="line" role="slider" tabindex="0" aria-label="The knife on the babka" aria-valuemin="0" aria-valuemax="1">' +
      '<div class="bk-babka" id="babka"><i class="bk-bl"></i><i class="bk-br"></i></div><div class="bk-ruler" id="ruler">' + ticks(parts) + '</div><div class="bk-knf" id="knf"><i></i></div></div>' +
      '<p class="bk-hint">' + (J ? 'Make the equal jumps. Then slide the knife and cut.' : 'Slide the knife. Then cut.') + '</p><button class="bk-gold" id="cutnow">Cut here</button>';
    function jumps() { $('#ruler').innerHTML = ticks(parts); $('#npw').innerHTML = '<b>' + parts + '</b> ' + (parts === 1 ? 'jump' : 'equal jumps'); cur.parts = parts; }
    if (J) { jumps(); $('#less').onclick = function () { if (busy || parts <= 1) return; parts--; snd('sfx-blip-1', 0.3); jumps(); }; $('#more').onclick = function () { if (busy || parts >= 12) return; parts++; snd('sfx-blip-2', 0.35); jumps(); }; }
    var L = $('#line'), kn = $('#knf');
    function put(p) { pos = Math.max(0, Math.min(1, p)); kn.style.left = (pos * 100) + '%'; L.setAttribute('aria-valuenow', pos.toFixed(2)); cur.pos = pos; }
    function at(e) { var r = $('#babka').getBoundingClientRect(); return (e.clientX - r.left) / r.width; }
    var drag = false;
    L.addEventListener('pointerdown', function (e) { if (busy) return; drag = true; e.preventDefault(); try { L.setPointerCapture(e.pointerId); } catch (x) {} put(at(e)); });
    L.addEventListener('pointermove', function (e) { if (drag) put(at(e)); });
    L.addEventListener('pointerup', function () { drag = false; }); L.addEventListener('pointercancel', function () { drag = false; });
    L.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') put(pos - 1 / 48); else if (e.key === 'ArrowRight') put(pos + 1 / 48); });
    put(0.5);
    $('#cutnow').onclick = function () { if (busy) return; busy = true; snd('game-sfx-carve', 0.55); var v = B.judge(cur.lv, cur.i, J ? { parts: parts, pos: pos } : pos);
      $('#babka').style.setProperty('--cut', (pos * 100) + '%'); $('#babka').classList.add('cut');
      if (v.ok) return right($('#babka'), v);
      wrong($('#babka'), v, J && parts !== d ? 'Look at the bottom number. How many jumps?' : pos < cur.d[2] / d ? 'Too short! Count the jumps again.' : 'Too long! Count the jumps again.'); };
  }

  /* the long cake (a bar in equal pieces): pieces he can lift are buttons; sold pieces are shaded and cannot be lifted */
  function bar(id, d, sold, tap) { var h = '';
    for (var i = 0; i < d; i++) h += tap ? '<button class="bk-tp" data-i="' + i + '" aria-label="Piece ' + (i + 1) + ' of ' + d + '"></button>' : '<i class="bk-tp' + (i < sold ? ' sold' : '') + '"></i>';
    return '<div class="bk-bar' + (tap ? ' mine' : '') + '" id="' + id + '">' + h + '</div>'; }
  function lifter(id, onCount) { var up = {};
    [].forEach.call(document.querySelectorAll('#' + id + ' .bk-tp'), function (p) { p.onclick = function () { if (busy) return; var i = p.dataset.i; up[i] = !up[i]; p.classList.toggle('up', up[i]);
      snd(up[i] ? 'sfx-card-place-1' : 'sfx-drop-1', 0.4); onCount(Object.keys(up).filter(function (k) { return up[k]; }).length); }; });
    return function () { return Object.keys(up).filter(function (k) { return up[k]; }).length; }; }
  /* TRAY: he cuts the honey cake into equal pieces (- and +: the knife marks move so the pieces stay equal), then lifts the parts he means */
  function trayOrder() {
    var w = $('#work'), parts = 1, count = function () { return 0; };
    w.innerHTML = '<div class="bk-cutrow"><button class="bk-plain bk-pm" id="less" aria-label="Fewer pieces">−</button><span class="bk-np" id="npw"><b>1</b> whole cake</span><button class="bk-plain bk-pm" id="more" aria-label="More pieces">+</button></div>' +
      '<div id="trayhold"></div><p class="bk-hint">Tap + to cut. Then tap pieces to box them.</p><div class="bk-boxbar"><div class="bk-crate"><b id="inbox">0</b> in the box</div><button class="bk-gold" id="send">Send the box</button></div>';
    function draw() { $('#trayhold').innerHTML = bar('mybar', parts, 0, true); $('#npw').innerHTML = '<b>' + parts + '</b> ' + (parts === 1 ? 'whole cake' : 'equal pieces'); $('#inbox').textContent = 0;
      count = lifter('mybar', function (k) { $('#inbox').textContent = k; }); cur.parts = parts; }
    $('#less').onclick = function () { if (busy || parts <= 1) return; parts--; snd('game-sfx-carve', 0.3); draw(); };
    $('#more').onclick = function () { if (busy || parts >= 12) return; parts++; snd('game-sfx-carve', 0.4); draw(); };
    draw();
    $('#send').onclick = function () { if (busy) return; busy = true; var did = { parts: parts, lifted: count() }, v = B.judge(cur.lv, cur.i, did);
      if (v.ok) { snd('sfx-box-open', 0.5); return right($('#mybar'), v); }
      wrong($('#mybar'), v, did.parts !== cur.d[1] ? 'Count the pieces. Look at the bottom number.' : 'Count what is in the box. Look at the top number.'); };
  }
  /* EQUAL: the tray that was sold shows its part; his tray is cut in a different number of pieces; he lifts until it covers the same */
  function equalOrder() {
    var d = cur.d, w = $('#work');
    w.innerHTML = '<p class="bk-lbl">The tray that was sold</p>' + bar('soldbar', d[1], d[2], false) + '<p class="bk-lbl">Your tray: lift the same amount</p>' + bar('mybar', d[3], 0, true) +
      '<div class="bk-boxbar"><div class="bk-crate"><b id="inbox">0</b> in the box</div><button class="bk-gold" id="send">Send the box</button></div>';
    var count = lifter('mybar', function (k) { $('#inbox').textContent = k; });
    $('#send').onclick = function () { if (busy) return; busy = true; var k = count(), v = B.judge(cur.lv, cur.i, k);
      if (v.ok) { snd('sfx-box-open', 0.5); return right($('#mybar'), v); }
      wrong($('#mybar'), v, k * d[1] < d[2] * d[3] ? 'Not enough! Compare the two trays.' : 'Too much! Compare the two trays.'); };
  }

  /* WHOLES: trays of challah, each cut in d; he taps whole trays to send them (tap again to keep it) */
  function wholesOrder() {
    var d = cur.d, w = $('#work'), T = Math.max(3, d[2] / d[1] + 1), sent = {};
    var h = ''; for (var t = 0; t < T; t++) h += '<button class="bk-trayb" data-t="' + t + '" aria-label="Tray ' + (t + 1) + ', ' + d[1] + ' pieces">' + bar('tb' + t, d[1], 0, false) + '</button>';
    w.innerHTML = '<div class="bk-trays">' + h + '</div><p class="bk-hint">Tap a tray to send it. Each tray is one whole.</p>' +
      '<div class="bk-boxbar"><div class="bk-crate"><b id="inbox">0</b> trays</div><button class="bk-gold" id="send">Send the order</button></div>';
    var n = function () { return Object.keys(sent).filter(function (k) { return sent[k]; }).length; };
    [].forEach.call(document.querySelectorAll('.bk-trayb'), function (b) { b.onclick = function () { if (busy) return; sent[b.dataset.t] = !sent[b.dataset.t]; b.classList.toggle('up', sent[b.dataset.t]);
      snd(sent[b.dataset.t] ? 'sfx-card-place-1' : 'sfx-drop-1', 0.4); $('#inbox').textContent = n(); }; });
    $('#send').onclick = function () { if (busy) return; busy = true; var k = n(), v = B.judge(cur.lv, cur.i, k);
      if (v.ok) { snd('sfx-box-open', 0.5); return right($('.bk-trays'), v); }
      wrong($('.bk-trays'), v, k + (k === 1 ? ' tray holds ' : ' trays hold ') + (k * d[1]) + ' pieces. We need ' + d[2] + '.'); };
  }
  /* CMP: two kugel pans the same size, each with its share shaded; he hands over the bigger share */
  /* SAME (B3B): the same two pans, and a bell: "The same!" when the two shares cover the same (1/2 = 2/4) */
  function cmpOrder() {
    var d = cur.d, w = $('#work'), two = shuf([d[1], d[2]]), SAME = d[0] === 'same' || d[0] === 'cmp';   /* F1: the bell is on every pan order, so a guess is 1 in 3 */
    w.innerHTML = '<div class="bk-pans">' + two.map(function (f, j) { return '<button class="bk-pan" data-j="' + j + '" aria-label="' + f[0] + ' of ' + f[1] + ' pieces"><span class="bk-fr">' + f[0] + '/' + f[1] + '</span>' + bar('pan' + j, f[1], f[0], false) + '</button>'; }).join('') +
      '</div>' + (SAME ? '<p class="bk-hint">Tap the bigger share, or ring the bell if they are the same.</p><button class="bk-gold bk-same" id="same">🔔 The same!</button>' : '<p class="bk-hint">Tap the pan with the bigger share.</p>');
    var eq = d[1][0] * d[2][1] === d[2][0] * d[1][1];
    [].forEach.call(document.querySelectorAll('.bk-pan'), function (b) { b.onclick = function () { if (busy) return; busy = true; b.classList.add('up'); var v = B.judge(cur.lv, cur.i, two[+b.dataset.j]);
      if (v.ok) right(b, v); else wrong(b, v, eq ? 'Look again: do they cover the same?' : 'That pan has less. ' + String(v.why || '').replace(/<[^>]+>/g, '').split('. ')[0].replace(/\.$/, '') + '.'); }; });
    if (SAME) $('#same').onclick = function () { if (busy) return; busy = true; snd('sfx-bell-1', 0.5); var v = B.judge(cur.lv, cur.i, 'same');
      if (v.ok) right($('.bk-pans'), v); else wrong($('.bk-pans'), v, 'Not the same! One pan has more.'); };
  }
  /* NAME (B3E): the honey cake in equal pieces, the dark ones in the box; he writes the box's label: the top, then the bottom */
  function nameOrder() {
    var d = cur.d, w = $('#work'), top = 1, bot = 1;
    w.innerHTML = bar('namebar', d[1], d[2], false) +
      '<div class="bk-label"><div class="bk-frset"><button class="bk-plain bk-pm" id="tl" aria-label="Top smaller">\u2212</button><b id="tv">1</b><button class="bk-plain bk-pm" id="tm" aria-label="Top bigger">+</button></div>' +
      '<i class="bk-frline"></i><div class="bk-frset"><button class="bk-plain bk-pm" id="bl" aria-label="Bottom smaller">\u2212</button><b id="bv">1</b><button class="bk-plain bk-pm" id="bm" aria-label="Bottom bigger">+</button></div></div>' +
      '<p class="bk-hint">Top: the pieces in the box. Bottom: all the pieces.</p><button class="bk-gold" id="send">Label the box</button>';
    function show() { $('#tv').textContent = top; $('#bv').textContent = bot; cur.top = top; cur.bot = bot; }
    var step = function (which, by) { return function () { if (busy) return; if (which === 't') top = Math.max(0, Math.min(12, top + by)); else bot = Math.max(1, Math.min(12, bot + by)); snd(by > 0 ? 'sfx-blip-2' : 'sfx-blip-1', 0.35); show(); }; };
    $('#tl').onclick = step('t', -1); $('#tm').onclick = step('t', 1); $('#bl').onclick = step('b', -1); $('#bm').onclick = step('b', 1); show();
    $('#send').onclick = function () { if (busy) return; busy = true; var v = B.judge(cur.lv, cur.i, { top: top, bot: bot });
      if (v.ok) { snd('sfx-box-open', 0.5); return right($('.bk-label'), v); }
      wrong($('.bk-label'), v, bot !== d[1] ? 'Count all the pieces for the bottom.' : 'Count the dark pieces for the top.'); };
  }

  /* ---------- right and wrong ---------- */
  function right(el, v) {
    S.right(el, { what: WHAT[cur.d[0]] }); snd('game-sfx-crystal', 0.55);
    react('bk-thop'); pose(2); burst(el, cur.missed ? 10 : 18, false);   /* M5-REV1: Tzvi Hirsch answers every right order; G-BAKE: he cheers, sprinkles fly */
    tower(true, cur.surp && !cur.missed);
    if (!cur.missed && !cur.guided) R.firsts++;   /* K1-BAKERY: the order right after a Watch me is a guided copy: no first-try credit, no pay */
    if (!cur.missed && cur.guided) R.guidedFree = (R.guidedFree || 0) + 1;
    R.run = cur.missed ? 0 : R.run + 1;
    if (R.run > (BEST[R.lv] || 0)) { BEST[R.lv] = R.run; try { localStorage.setItem('bk-best', JSON.stringify(BEST)); } catch (e) {}
      if (R.best0 >= 2 && !R.newBest) { R.newBest = true; setTimeout(function () { S.banner('<b>New record!</b> ' + R.run + ' in a row'); burst($('#tower') || el, 48, true); snd('game-sfx-sparkle', 0.6); }, 300); } }
    if (cur.surp && !cur.missed) { R.gold.push(R.done); snd('game-sfx-sparkle', 0.6); }
    if (cur.kid !== 1) R.done++; SENT++; try { localStorage.setItem('bk-sent', SENT); } catch (e) {} hud(); shelf(); clock();
    var fast = !cur.missed && Date.now() - cur.t0 < FAST_MS;
    R.zoom = fast ? R.zoom + 1 : 0; $('#play').classList.toggle('bk-zoom', R.zoom > 0);
    say(cur.surp && !cur.missed ? 'A golden box! The rush order is out!' : cur.kid === 1 ? 'Part 1 is out! Now part 2!' : cur.missed ? TZVI.again : TZVI.right[R.done % TZVI.right.length], 'happy');
    var wait = 1150, out = 380;   /* ZOOM: a quick right first try brings the next order sooner (after the trick, never before it ends). G-BAKE: faster all round */
    if (cur.missed) { S.banner('<b>Yes!</b> ' + v.why); wait = 2100; }
    else if (fast) { trick(); wait = 900; out = 220; }
    if (!cur.missed && S.streak && S.streak % 3 === 0) { S.banner('<b>' + STREAK[(S.streak / 3 - 1) % STREAK.length] + '</b>'); snd('sfx-streak-3', 0.5);
      burst($('#tower') || el, 40, true); if (innerWidth >= 760) abba(2, ABBA.streak[(S.streak / 3 - 1) % ABBA.streak.length]); }
    else if (!cur.missed && !R.floured && R.done >= 4 && !R.final && Math.random() < 0.5) {   /* once a morning: Abba and the flour (the joke is on the flour, never on him) */
      R.floured = true; setTimeout(function () { flour(); snd('sfx-drop-1', 0.3); if (innerWidth >= 760) abba(4, ABBA.flour[Math.floor(Math.random() * ABBA.flour.length)], 2000); else say(ABBA.flour[0], 'happy'); }, 250); }
    setTimeout(function () { var w = $('#work'); if (w) w.classList.add('bk-out'); snd('sfx-bell-1', 0.35); walk(); pose(4); }, wait - out);
    setTimeout(function () { next(false); }, wait);
  }
  function wrong(el, v, line) {
    cur.missed = true; R.zoom = 0; R.run = 0; $('#play').classList.remove('bk-zoom'); S.wrong(el); hud(); R.crumbs++; shelf();
    say(TZVI.wrong[R.k % TZVI.wrong.length], 'sad'); react('bk-tsag'); pose(3); wobble(); var wk = $('#walk'); if (wk) { wk.classList.remove('wait', 'go'); void wk.offsetWidth; wk.classList.add('wait'); } snd('game-sfx-soft-miss', 0.5);
    var w = $('#work'); if (w) { w.classList.remove('bk-shake'); void w.offsetWidth; w.classList.add('bk-shake'); }
    setTimeout(function () {
      var go0 = function () { if (w) w.classList.add('bk-crumbs'); snd('sfx-drop-1', 0.4); setTimeout(function () { next(true); }, 380); };
      /* TEACH, PRACTICE, DEEPEN (HoS 2026-12-20): the same mistake twice in a morning sends him back to the teaching for it first */
      var key = cur.d[0]; R.mk = R.mk || {}; R.mk[key] = (R.mk[key] || 0) + 1;
      var go = R.mk[key] >= 2 ? function () { R.mk[key] = 0; teachAgain(key, v, go0); } : go0;
      if (K) K.miss({ line: line, howTo: function (h) { how(h, v); }, onGo: go });
      else go();
    }, 700);
  }
  /* a trick: the order he just made spins, flips or is tossed, Tzvi Hirsch hops, and its name pops up (never the same twice in a row) */
  function trick() { var n = R.zoom % 4 === 0 ? BIG : TRICKS.filter(function (t) { return t !== R.last; })[Math.floor(Math.random() * (TRICKS.length - 1))]; R.last = n;
    var w = $('#work'), p = $('#trick'), f = $('#tz'), c = 'bk-t' + (n === BIG ? 'big' : n.replace('!', '').toLowerCase());
    if (w) { w.classList.remove(c); void w.offsetWidth; w.classList.add(c); }
    react('bk-thop');
    if (p) { p.textContent = n; p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); }
    snd(n === BIG ? 'sfx-combo-4' : 'sfx-combo-' + (1 + R.zoom % 3), 0.5); R.tricks = (R.tricks || []).concat(n); }
  /* Tzvi Hirsch (the face on the ticket and the full-size Tzvi at the counter) answers every order */
  function react(c) { ['#tz', '#tzb'].forEach(function (q) { var t = $(q); if (!t) return; t.classList.remove('bk-thop', 'bk-tsag'); void t.offsetWidth; t.classList.add(c); }); }
  /* the family takes the box and walks out of the bakery */
  function walk() { var k = $('#walk'); if (!k) return; k.classList.remove('go', 'wait'); void k.offsetWidth; k.classList.add('go'); }
  function teachAgain(key, v, then) {
    if (WATCH_KINDS[key] || (key === 'big' && R.l.id === 'B1')) return teachMove(key, then);
    var st = v.how || [], d = document.createElement('div'); d.className = 'bk-why bk-again';
    d.innerHTML = '<div><h3>Let us learn it again</h3><p class="bk-q">You missed this kind two times. Here is how.</p><ol>' + st.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><button class="bk-gold">Got it</button></div>';
    document.body.appendChild(d); S.speak('Let us learn it again. ' + st.join(' '));
    if (FROM) try { window.parent.postMessage({ type: 'half-teach', game: 'bakery', skill: R.l.skill, kind: key }, location.origin); } catch (x) {}   /* for the shared send-back (F4) */
    R.taught = (R.taught || 0) + 1;
    d.querySelector('button').onclick = function () { d.remove(); hush(); then(); };
  }
  function how(h, v) {
    var st = v.how || [], d = document.createElement('div'); d.className = 'bk-why';
    d.innerHTML = '<div><h3>How to do it</h3><ol>' + st.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><p class="bk-q">' + esc(cur.say) + '</p><button class="bk-gold">Got it</button></div>';
    document.body.appendChild(d); S.speak(st.join(' '));
    d.querySelector('button').onclick = function () { d.remove(); hush(); if (h) h.close(false); };
  }

  /* ---------- K1-BAKERY (K1-AUDITION 3c): the pre-reader layer ----------
     WATCH ME: the first cut and the first box on this device start with a hand that does it on his pie (muted, the hand still shows it);
     then the same order is his, a guided copy: not paid, not a first try, left out of the stars. A reteach shows it moving (the cut is
     drawn; the pieces lift one by one with 1, 2, 3) instead of a list read aloud, and Got it comes when the showing ends. IDLE: about
     10 s of quiet after the order was said, the order is said once more and the 🔊 pulses. Nothing here is a free answer. */
  /* REV-K1-BAKERY SHOULD-3: once per sitting (sessionStorage), not once per device: on a shared cart each boy's own session gets it */
  var WATCH_KINDS = { cut: 1, box: 1 }, WATCHED = {}, WKEY = 'bk-watch'; try { WATCHED = JSON.parse(sessionStorage.getItem(WKEY) || '{}'); } catch (e) {}
  var HAND = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M38 8 c6 0 9 4 9 10 v30 l4-2 c5-2 9 0 10 4 l1 2 c5-2 9 0 10 4 l1 2 c5-1 9 2 9 7 v18 c0 12-10 22-24 22 h-8 c-9 0-15-4-20-11 L16 72 c-3-5-1-10 4-11 c4-1 8 2 10 5 V18 c0-6 3-10 8-10z" fill="#F6C9A2" stroke="#7A4A2B" stroke-width="3.5" stroke-linejoin="round"/></svg>';
  function hand() { var h = $('.bk-hand'); if (!h) { h = document.createElement('div'); h.className = 'bk-hand'; h.innerHTML = HAND; document.body.appendChild(h); } return h; }
  function handOff() { var h = $('.bk-hand'); if (h) h.remove(); }
  function handAt(x, y, ms) { var h = hand(); h.style.transition = ms ? 'left ' + ms + 'ms ease-in-out, top ' + ms + 'ms ease-in-out' : 'none'; h.style.left = (x - 32) + 'px'; h.style.top = (y - 6) + 'px'; h.classList.add('on'); }
  function handTap() { var h = $('.bk-hand'); if (!h) return; h.classList.remove('tap'); void h.offsetWidth; h.classList.add('tap'); }
  function onPie(svg, p) { var r = svg.getBoundingClientRect(), k = Math.min(r.width, r.height) / 230; return [r.left + r.width / 2 + p[0] * k, r.top + r.height / 2 + p[1] * k]; }
  function quiet(fn, max) { var t0 = Date.now(), iv = setInterval(function () { var talk = !S.mute && window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending);
    if (!talk || Date.now() - t0 > (max || 6000)) { clearInterval(iv); fn(); } }, 150); }
  /* the moves themselves, on any pie: steps run one after another; alive() false stops them (a new order, a closed reteach) */
  function steps(list, alive, done) { var i = 0; (function go() { if (!alive()) return; if (i >= list.length) return quiet(function () { if (alive()) done(); }, 9000); var s = list[i++]; s[0](); setTimeout(function () { quiet(go, 9000); }, s[1]); })(); }   /* REV-K1-BAKERY MUST-1: a spoken line is never cut by the next step */
  function showCut(svg, n, alive, done) {
    var L = [], g, half = n % 2 === 0, k = half ? n / 2 : n;
    L.push([function () { S.speak(n === 2 ? 'Watch me. One cut, right through the middle.' : n === 4 ? 'Watch me. One cut down the middle. One cut across.' : 'Watch me. Cut from the middle to the edge, ' + n + ' times.'); }, 300]);
    for (var j = 0; j < k; j++) (function (j) { var a = -90 + j * 360 / n, A = half ? pt(a + 180, PR + 4) : [0, 0], E = pt(a, PR + 4);
      L.push([function () { var p = onPie(svg, A); handAt(p[0], p[1], 0); }, 350]);
      L.push([function () { var p = onPie(svg, E); handAt(p[0], p[1], 900); var c = svg.querySelector('.bk-cuts'), ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        ln.setAttribute('x1', A[0].toFixed(1)); ln.setAttribute('y1', A[1].toFixed(1)); ln.setAttribute('x2', E[0].toFixed(1)); ln.setAttribute('y2', E[1].toFixed(1)); ln.setAttribute('class', 'bk-dcut'); c.appendChild(ln); snd('game-sfx-carve', 0.4); }, 1100]); })(j);
    L.push([function () { handOff(); g = svg.querySelector('.bk-pcs'); var wdg = 360 / n, h = '';
      for (var i = 0; i < n; i++) h += '<path class="bk-pc" d="' + sector(-90 + i * wdg, -90 + (i + 1) * wdg, PR) + '" fill="' + FILL() + '" style="transform:translate(' + pt(-90 + (i + 0.5) * wdg, 7).join('px,') + 'px)"/>';
      g.innerHTML = h; svg.querySelector('.bk-cuts').innerHTML = ''; svg.classList.add('cut'); S.speak(n + ' pieces, the same size.'); }, 1700]);
    steps(L, alive, done);
  }
  function showBox(svg, n, want, send, alive, done) {
    var wdg = 360 / n, nm = B.words(cur.lv, n) || ['piece', 'pieces'], L = [];
    L.push([function () { S.speak('Watch me. ' + (want === n ? 'The whole pie.' : want === 1 ? 'One ' + nm[0] + ' is 1 piece.' : want + ' ' + nm[1] + ' are ' + want + ' pieces.')); }, 1600]);
    for (var i = 0; i < want; i++) (function (i) { var mid = -90 + (i + 0.5) * wdg;
      L.push([function () { var p = onPie(svg, pt(mid, PR * 0.55)); handAt(p[0], p[1], i ? 500 : 0); }, i ? 650 : 400]);
      L.push([function () { handTap(); var pc = svg.querySelectorAll('.bk-pc')[i]; if (pc) lift(pc, true, mid); snd('sfx-card-place-1', 0.4);
        var c = pt(mid, PR * 0.55 + 14), tx = document.createElementNS('http://www.w3.org/2000/svg', 'text'); tx.setAttribute('class', 'bk-cnt'); tx.setAttribute('x', c[0].toFixed(1)); tx.setAttribute('y', (c[1] + 9).toFixed(1)); tx.textContent = i + 1;
        svg.querySelector('.bk-cuts').appendChild(tx); var b = $('#inbox'); if (b && send) b.textContent = i + 1; S.speak(String(i + 1)); }, 800]); })(i);
    if (send) { L.push([function () { var r = send.getBoundingClientRect(); handAt(r.left + r.width / 2, r.top + r.height / 2, 600); }, 750]); L.push([function () { handTap(); snd('sfx-box-open', 0.4); }, 700]); }
    L.push([function () { handOff(); }, 200]);
    steps(L, alive, done);
  }
  /* BIG (B1): two pies the same size; the hand lifts one piece of each; the piece of the pie in fewer parts is the bigger one */
  function showBig(d, ns, alive, done) {
    var L = [], big = ns[0] < ns[1] ? 0 : 1, nm = function (m) { var w = B.words(cur.lv, m); return w ? w[0] : 'piece'; };
    L.push([function () { S.speak('Two pies, the same size.'); }, 1500]);
    ns.forEach(function (m, j) { var svg = d.querySelector('#tpie' + j), mid = -90 + 0.5 * 360 / m;
      L.push([function () { var p = onPie(svg, pt(mid, PR * 0.55)); handAt(p[0], p[1], j ? 600 : 0); }, j ? 750 : 400]);
      L.push([function () { handTap(); var pc = svg.querySelector('.bk-pc'); if (pc) lift(pc, true, mid); snd('sfx-card-place-1', 0.4); S.speak('One ' + nm(m) + '.'); }, 1300]); });
    L.push([function () { handOff(); var pc = d.querySelector('#tpie' + big + ' .bk-pc'), sm = d.querySelector('#tpie' + (1 - big) + ' .bk-pc'); if (pc) pc.classList.add('bk-big'); if (sm) lift(sm, false, -90 + 180 / ns[1 - big]);   /* the smaller piece goes back; the bigger one stays up, green */
      S.speak('The ' + nm(ns[big]) + ' is bigger. Fewer pieces, bigger pieces.'); }, 2600]);
    steps(L, alive, done);
  }
  function watchMe(kind) {
    var seq = cur.seq, w = $('#work'), alive = function () { return R && cur && cur.seq === seq && $('#work') === w; };
    busy = true; cur.guided = true; R.guided = (R.guided || 0) + 1; S.paid = true;   /* S.paid: the stage sends nothing to the server for this order */
    if (w) w.classList.add('bk-watch');
    quiet(function () { if (!alive()) return; say('Watch me!', 'happy');
      var svg = $('#pie'), n = cur.d[1], fin = function () { if (!alive()) return; handOff();
        WATCHED[kind] = 1; try { sessionStorage.setItem(WKEY, JSON.stringify(WATCHED)); } catch (e) {}
        setTimeout(function () { if (!alive()) return; (kind === 'cut' ? cutOrder : boxOrder)(); w.classList.remove('bk-watch'); busy = false; cur.t0 = Date.now(); idleOn();
          say('Now you!', 'happy'); S.speak('Now you! ' + cur.say); }, 900); };
      if (kind === 'cut') showCut(svg, n, alive, fin); else showBox(svg, n, cur.d[2], $('#send'), alive, fin);
    }, 5000);
  }
  function teachMove(key, then) {
    var n = cur.d[1], d = document.createElement('div'), open = true; d.className = 'bk-why bk-again bk-show' + (key === 'big' ? ' bk-show2' : '');
    d.innerHTML = '<div><h3>Watch again</h3>' + (key === 'big' ? '<div class="bk-two">' + n.map(function (m, j) { return pieSvg('tpie' + j, m); }).join('') + '</div>' : pieSvg('tpie', key === 'box' ? n : null)) + '<p class="bk-q">' + esc(cur.say) + '</p><button class="bk-gold" disabled>Got it</button></div>';
    document.body.appendChild(d); S.speak('Listen to the order. ' + cur.say);
    if (FROM) try { window.parent.postMessage({ type: 'half-teach', game: 'bakery', skill: R.l.skill, kind: key }, location.origin); } catch (x) {}   /* for the shared send-back (F4) */
    R.taught = (R.taught || 0) + 1;
    var btn = d.querySelector('button'), alive = function () { return open && d.parentNode; }, ready = function () { if (!alive()) return; handOff(); btn.disabled = false; btn.focus(); };
    btn.onclick = function () { open = false; d.remove(); handOff(); hush(); then(); };
    quiet(function () { if (!alive()) return; if (key === 'big') return showBig(d, n, alive, ready); var svg = d.querySelector('#tpie'); if (key === 'cut') showCut(svg, n, alive, ready); else showBox(svg, n, cur.d[2], null, alive, ready); }, 6000);
  }
  /* idle: one interval per morning; a tap or a key anywhere counts as doing something */
  var lastAct = 0; document.addEventListener('pointerdown', function () { lastAct = Date.now(); }, true); document.addEventListener('keydown', function () { lastAct = Date.now(); }, true);
  function idleOn() {
    if (!R || R.idleIv) return; var me = R, lastTalk = Date.now();
    R.idleIv = setInterval(function () {
      if (R !== me || !$('#work')) { clearInterval(me.idleIv); me.idleIv = 0; return; }
      var now = Date.now(); if (busy || !cur || document.querySelector('.gk-miss, .bk-why, .gk-pay, .bk-end, .bk-watch') || (!S.mute && window.speechSynthesis && speechSynthesis.speaking)) { lastTalk = now; return; }
      if (cur.idled === cur.seq || now - Math.max(lastTalk, lastAct, cur.t0 || 0) < 10000) return;
      cur.idled = cur.seq; S.speak(cur.say); var b = $('.bk-say'); if (b) { b.classList.remove('bk-pulse'); void b.offsetWidth; b.classList.add('bk-pulse'); } R.idles = (R.idles || 0) + 1;
    }, 500);
  }

  /* ---------- the end: Shabbos comes in, stars, back to the lesson ---------- */
  function end() {
    var ovl = ovenDone();
    var own = RUN + 1 - (R.guided || 0), stars = R.firsts >= own ? 3 : R.firsts >= own - 2 ? 2 : 1;   /* 9 orders: the kiddush has 2 parts; a guided copy after a Watch me is not his own (K1-BAKERY) */
    if ((STARS[R.lv] || 0) < stars) { STARS[R.lv] = stars; try { localStorage.setItem('bk-stars', JSON.stringify(STARS)); } catch (e) {} }
    if (K) K.music.play(null);
    /* G-BAKE: the delivery bike rides through with the boxes (1.4 s), sprinkles over the tower, then Shabbos comes in on the street */
    var play = $('#play'); if (play) { var bk = document.createElement('img'); bk.className = 'bk-bike'; bk.src = PIC.bike; bk.alt = 'The delivery bike rides off with the boxes'; play.appendChild(bk);
      burst($('#tower'), 48, true); snd('sfx-streak-3', 0.5); pose(2); }
    var card = function () {
      snd('game-jingle-summit', 0.6);
      var l = R.l, nx = B.levels[l.n + 1];
      $('#ui').innerHTML = '<div class="bk-end" style="background-image:url(' + PIC.street + ')"><div class="bk-end-in"><h1>' + (stars === 3 ? 'Every order was fair!' : 'All the orders went out!') + '</h1>' + S.finish(stars) +
        '<p class="bk-sub">' + R.firsts + ' of ' + own + ' right the first time.</p>' + (R.newBest ? '<p class="bk-sub bk-rec"><b>New record!</b> ' + (BEST[R.lv] || 0) + ' in a row.</p>' : '') +   /* K1-BAKERY: a short card, and it is said */
        (FROM ? '<button class="bk-gold" id="back">Back to the lesson</button>' + (stars >= 2 ? '<button class="bk-plain" id="rushgo">Ticket Rush</button>' : '') + '<button class="bk-plain" id="ridego">Ride the deliveries</button>' :
          (nx ? '<button class="bk-gold" id="nx">Next: ' + esc(nx.name) + '</button>' : '') + '<button class="bk-plain" id="ridego">Ride the deliveries</button>' + (stars >= 2 ? '<button class="bk-plain" id="rushgo">Ticket Rush</button>' : '') + '<button class="bk-plain" id="street">The bakery</button><button class="bk-plain" id="redo">Play this morning again</button>') + '</div></div>';
      quiet(function () { if ($('.bk-end')) S.speak((stars === 3 ? 'Every order was fair! ' : 'All the orders went out! ') + R.firsts + ' of ' + own + ' right the first time.'); }, 6000);   /* REV-K1-BAKERY: never over 'Good Shabbos!'; his own orders */
      if ($('#rushgo')) $('#rushgo').onclick = function () { rush(R.lv); };
      $('#ridego').onclick = function () { ride(R.lv); };
      if (FROM) $('#back').onclick = function () { hush(); window.parent.postMessage('half-done', location.origin); };
      else { if (nx) $('#nx').onclick = function () { start(nx.id); }; $('#street').onclick = map; $('#redo').onclick = function () { start(R.lv); }; }
    };
    if (K) setTimeout(function () { K.payoff({ bg: PIC.street, alt: 'Men and boys walk home on Friday with white bakery boxes and challah while the bakery window glows', line: stars === 3 ? 'Every family has fair pieces. Good Shabbos!' : 'The orders are out. Good Shabbos!', stars: stars, go: 'Next', onDone: card }); }, calm() ? 300 : 1400);
    else card();
  }

  /* ---------- G-BAKE: TICKET RUSH (focus training: docs/games/FOCUS-TRAINING.md) ----------
     Open after a morning he did well (2 stars or more: 7 of 9 right the first time), on the skill that morning taught. A cake on the
     counter has its dark part; order tickets slide along the rail; he taps only the ticket that names the dark part and lets the
     look-alikes (the real mistakes, from BAKEBANK.rush) go by. Every 4 taps the rail speeds up (3 or 4 right) or slows down (1 or 0),
     aiming at about 8 of 10. "Stop the rail" turns the speed off (the same practice, the tickets stand still). A right ticket that
     slides away costs nothing: it comes back. 12 right tickets end the round. Only BAKEBANK.judgeRush says right or wrong. */
  var RGOAL = 12, RBEST = {}; try { RBEST = JSON.parse(localStorage.getItem('bk-rush') || '{}'); } catch (e) {}
  var Rq = null;
  function rushOpen(lv) { return (STARS[lv] || 0) >= 2; }
  function rush(lv) {
    var l = B.by[lv]; if (!l) return map(); hush(); if (Rq) cancelAnimationFrame(Rq.raf);
    S.mount({ grower: { label: 'Tickets', slots: RGOAL }, key: 'bakery' }); FX.pool = null; R = null;
    Rq = { lv: lv, l: l, got: 0, firsts: 0, taps: [], speed: 80, gap: 270, stop: false, traps: {}, r: null, miss: 0, tickets: [], since: 0, last: 0, raf: 0, adapt: [], away: 0 };
    $('#ui').innerHTML = '<div class="bk-play bk-rushmode" id="play"><div class="bk-bg" style="background-image:url(' + PIC.counter + ')"></div>' +
      '<img class="bk-tzv" id="tzv" src="' + PIC.tzp[0] + '" alt="Tzvi Hirsch at the counter"><div class="bk-fx" id="fx" aria-hidden="true"></div>' +
      '<div class="bk-top"><div id="hud"></div><div class="bk-tag" id="tag">Ticket Rush: ' + esc(l.name) + '</div></div>' +
      '<div class="bk-rail" id="rail" aria-label="Order tickets on the rail"></div>' +
      '<div class="bk-rwork" id="rwork"><div class="bk-rmodel" id="rmodel"></div><p class="bk-hint" id="rhint">Tap the ticket for the dark part. Let the others go by.</p>' +
      '<button class="bk-plain bk-rstop" id="rstop" aria-pressed="false">Stop the rail</button></div></div>';
    $('#rstop').onclick = function () { rstop(!Rq.stop); };
    hud(); if (K) K.music.play('game-music-boss'); S.speak('Ticket Rush! Tap the ticket for the dark part.');
    rround();
    var t0 = 0; (function loop(now) { if (!Rq || !$('#rail')) return; var dt = t0 ? Math.min(0.05, (now - t0) / 1000) : 0; t0 = now; rtick(dt); Rq.raf = requestAnimationFrame(loop); })(0);
  }
  function rstop(on) { Rq.stop = on; var b = $('#rstop'); if (b) { b.textContent = on ? 'Start the rail' : 'Stop the rail'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    if (on) rlay(); else { $('#rail').classList.remove('two'); rfill(); } }
  function rround() {
    var r = Rq.r = B.rush(Rq.lv), m = $('#rmodel'); Rq.miss = 0; Rq.since = 0; S.item();
    if (r.model === 'pie') { var st = Math.floor(Math.random() * r.d); m.innerHTML = pieSvg('rpie', r.d);
      [].forEach.call(m.querySelectorAll('.bk-pc'), function (p, i) { if ((i - st + r.d) % r.d < r.k) p.classList.add('dark'); }); }
    else m.innerHTML = bar('rbar', r.d, r.k, false);
    m.classList.remove('bk-in'); void m.offsetWidth; m.classList.add('bk-in'); pose(1);
    $('#rhint').textContent = 'Tap the ticket for the dark part. Let the others go by.';
    Rq.tickets.forEach(function (t) { t.el.remove(); }); Rq.tickets = [];
    if (Rq.stop) rlay(); else rfill();
  }
  function rfill() { Rq.tickets.forEach(function (t) { t.el.remove(); }); Rq.tickets = []; var w = $('#rail').clientWidth, o = null; for (var x = w * (w < 600 ? 0.12 : 0.3); x < w; x += rgap(o)) o = rspawn(x); }
  /* G-BAKE step 3 (REV-G-BAKE nice-to-have): on a phone the rail is narrow, so the gap and the speed scale to it (2 tickets in view, about as many seconds to read each
     as on a Chromebook) and a ticket never overlaps the one before it */
  function rsc() { var w = $('#rail').clientWidth; return w < 600 ? Math.max(0.5, w / 700) : 1; }
  function rgap(o) { return Math.max(Rq.gap * rsc(), (o ? o.el.offsetWidth : 0) + 18); }
  function rlabel() { var r = Rq.r; Rq.since++; if (Rq.since >= 4 || Math.random() < 0.3) { Rq.since = 0; return r.right; } return r.looks[Math.floor(Math.random() * r.looks.length)].t; }
  function rspawn(x, t) { var rail = $('#rail'), b = document.createElement('button'); b.className = 'bk-tkt'; t = t || rlabel(); b.textContent = t; b.setAttribute('aria-label', 'Ticket: ' + t);
    rail.appendChild(b); var o = { el: b, x: x, t: t }; b.style.transform = 'translateX(' + x + 'px)'; Rq.tickets.push(o); b.onclick = function () { rtap(o); }; return o; }
  function rlay() { Rq.tickets.forEach(function (t) { t.el.remove(); }); Rq.tickets = []; var r = Rq.r, w = $('#rail').clientWidth,
      four = shuf([r.right].concat(shuf(r.looks).slice(0, 3).map(function (x) { return x.t; }))), two = w < 600, sp = w / (two ? 2 : four.length);
    $('#rail').classList.toggle('two', two);   /* a phone: two rows of two, so the four still tickets never overlap */
    four.forEach(function (t, i) { var o = rspawn((two ? i % 2 : i) * sp + sp * 0.06, t); if (two && i > 1) o.el.classList.add('low'); }); }
  function rtick(dt) { if (!Rq || Rq.stop || Rq.busy) return; var w = $('#rail').clientWidth, mx = -1e9;
    var sp = Rq.speed * rsc(), last = null; Rq.tickets = Rq.tickets.filter(function (o) { o.x -= sp * dt; o.el.style.transform = 'translateX(' + o.x + 'px)'; if (o.x > mx) { mx = o.x; last = o; }
      if (o.x < -o.el.offsetWidth - 10) { if (o.t === Rq.r.right) { Rq.away++; Rq.since = 3; } o.el.remove(); return false; } return true; });
    if (mx < w - rgap(last)) rspawn(Math.max(w, mx + rgap(last))); }
  function rtap(o) { if (!Rq || Rq.busy || o.done) return; var v = B.judgeRush(Rq.r, o.t); Rq.taps.push(v.ok ? 1 : 0);
    if (v.ok) { o.done = true; Rq.busy = true; Rq.got++; if (!Rq.miss) Rq.firsts++; o.el.classList.add('hit');
      S.right(o.el, { what: 'the right ticket' }); snd('game-sfx-crystal', 0.5); burst(o.el, 16, false); pose(2); react('bk-thop');
      if (S.streak && S.streak % 5 === 0) { burst($('#rmodel'), 40, true); snd('sfx-streak-3', 0.5); }
      setTimeout(function () { Rq.busy = false; if (Rq.got >= RGOAL) rend(); else rround(); }, 520); }
    else { Rq.miss++; Rq.traps[v.trap] = (Rq.traps[v.trap] || 0) + 1; S.wrong(o.el); snd('game-sfx-soft-miss', 0.45); pose(3);
      o.el.classList.remove('miss'); void o.el.offsetWidth; o.el.classList.add('miss'); $('#rhint').textContent = v.coach;
      if (Rq.miss >= 2 && !Rq.stop) { rstop(true); $('#rhint').textContent = v.coach + ' The rail stops. Take your time.'; } }
    hud(); radapt(); }
  function radapt() { if (Rq.taps.length % 4) return; var k = Rq.taps.slice(-4).reduce(function (a, b) { return a + b; }, 0), s0 = Rq.speed;
    if (k >= 3) { Rq.speed = Math.min(230, Rq.speed * 1.18); Rq.gap = Math.max(220, Rq.gap - 10); } else if (k <= 1) { Rq.speed = Math.max(50, Rq.speed * 0.8); Rq.gap = Math.min(330, Rq.gap + 15); }
    Rq.adapt.push([k, Math.round(s0), Math.round(Rq.speed)]); }
  function rend() { cancelAnimationFrame(Rq.raf); var q = Rq, lv = q.lv, best = RBEST[lv] || 0, nb = q.firsts > best;
    if (nb) { RBEST[lv] = q.firsts; try { localStorage.setItem('bk-rush', JSON.stringify(RBEST)); } catch (e) {} }
    var TR = { left: 'counting the light pieces', whole: 'the whole cake', size: 'the wrong size of piece', flip: 'top and bottom swapped', rest: 'the bottom without the dark pieces', lines: 'counting the cut lines', other: 'another number' },
      caught = Object.keys(q.traps).sort(function (a, b) { return q.traps[b] - q.traps[a]; });
    if (K) K.music.play(null); snd('game-jingle-summit', 0.6); burst($('#rmodel'), 48, true);
    $('#ui').innerHTML = '<div class="bk-end" style="background-image:url(' + PIC.counter + ')"><div class="bk-end-in"><h1>' + (q.firsts === RGOAL ? 'Every ticket right!' : 'The rail is clear!') + '</h1>' +
      S.finish(q.firsts >= RGOAL - 1 ? 3 : q.firsts >= RGOAL - 3 ? 2 : 1) + '<p class="bk-sub">' + q.firsts + ' of ' + RGOAL + ' tickets right the first time.</p>' +
      '<p class="bk-sub bk-rec">' + (nb && best ? '<b>New record!</b> ' : '') + 'Your best: ' + Math.max(best, q.firsts) + ' of ' + RGOAL + '.</p>' +
      (caught.length ? '<p class="bk-sub">Watch out for: ' + caught.slice(0, 2).map(function (k) { return esc(TR[k]); }).join(', ') + '.</p>' : '') +
      '<button class="bk-gold" id="ragain">Ticket Rush again</button>' + (FROM ? '<button class="bk-plain" id="back">Back to the lesson</button>' : '<button class="bk-plain" id="street">The bakery</button>') + '</div></div>';
    $('#ragain').onclick = function () { rush(lv); };
    if (FROM) $('#back').onclick = function () { hush(); window.parent.postMessage('half-done', location.origin); }; else $('#street').onclick = map;
    window.__bake.rushDone = { firsts: q.firsts, got: q.got, traps: q.traps, adapt: q.adapt, away: q.away };
  }

  window.addEventListener('resize', place);
  var HELP = { map: function () { map(); }, hud: hud, burst: burst, pieSvg: pieSvg, bar: bar, resetFx: function () { FX.pool = null; } };
  window.__bake = { B: B, PIC: PIC, map: function () { map(); }, rush: function (lv) { rush(lv); }, rq: function () { return Rq && { r: Rq.r, got: Rq.got, firsts: Rq.firsts, speed: Rq.speed, stop: Rq.stop, tickets: Rq.tickets.map(function (o) { return o.t; }), adapt: Rq.adapt }; }, state: function () { return { lv: R && R.lv, done: R && R.done, firsts: R && R.firsts, guided: R && R.guided || 0, guidedFree: R && R.guidedFree || 0, idles: R && R.idles || 0, taught: R && R.taught || 0, gold: R && R.gold, surp: R && R.surp, crumbs: R && R.crumbs, zoom: R && R.zoom, tricks: R && R.tricks, sent: SENT,
    cur: cur && { i: cur.i, kind: cur.d[0], d: cur.d, pos: cur.pos, parts: cur.parts, missed: cur.missed, seq: cur.seq, cuts: cur.cuts && cur.cuts.slice(), plates: cur.plates && cur.plates.slice() }, stage: S.state() }; } };
  /* the handoff: a 2.0 lesson opens its level by itself (?lv=<id> or ?skill=<code>) */
  var want = Q.get('lv') || '', sk = Q.get('skill') || '';
  if (B.by[Q.get('ride')]) { title('Delivery Run: ' + B.by[Q.get('ride')].name); $('#go').onclick = function () { ride(Q.get('ride')); }; return; }
  if (B.by[Q.get('rush')]) { title('Ticket Rush: ' + B.by[Q.get('rush')].name); $('#go').onclick = function () { rush(Q.get('rush')); }; return; }
  var lv = B.by[want] ? want : (B.levels.filter(function (l) { return l.skill === sk; })[0] || {}).id;
  if (lv) { title(B.by[lv].name + ': make every order fair.'); $('#go').onclick = function () { if (!seen && K) story(function () { start(lv); }); else start(lv); }; }
  else { title(); $('#go').onclick = function () { if (!seen && K) story(map); else map(); }; }
})();
