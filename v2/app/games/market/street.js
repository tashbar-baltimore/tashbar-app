/* v2/app/games/market/street.js: STREET LIFE on Market Street (seat G-MKT, MONDAY 2026-12-22 section 2, "HUMOR, DANGER, SUSPENSE").
   The road the wagon rolls down comes alive, and every thing that happens there is driven by his answers, never by a clock:
     - THE PILE: the parcels on Eli's wagon pile up with each errand and wobble more as the pile grows (suspense he can see).
       A miss: the top parcel tumbles off with a bounce (harmless, the wagon already rolls back a shop).
     - THE GOAT (the rush errand): a goat walks onto the road just ahead of the wagon and stands there, chewing, while he thinks
       (it never moves on by itself: no timer). Right the first time: the wagon leaps right over it in a puff of dust and the goat
       bleats. A miss: the goat bumps the wagon back and trots off.
     - THE KITTEN (after the 2nd errand): a kitten leaps into the wagon and rides along on the parcels for the rest of the run.
     - THE DUCKS (after the 6th errand): a mother duck and two ducklings waddle across in front; the wagon brakes in a wheelie: a near miss.
     - SPARKS: a small burst at 3 / 5 / 7 in a row, and every lamp on the street flares with gold sparks at the end.
   Warm humor from the world, never at a wrong answer. Every event is short (under a second and a half) and plays in the road strip at
   the top, never over the question card. Calm (GKIT.still / reduced motion) turns the drama off: no animals running, no sparks.
   Pictures are library cut-outs only (RULES 17): /pics/kabc-pic-goat.webp, /pics/kabc-pic-kitten.webp, /pics/kabc-pic-duck.webp.
   Sounds: /sounds/sfx-animal-goats.mp3, /sounds/sfx-animal-cat.mp3, /sounds/sfx-whoosh.mp3, /sounds/sfx-bump-1.mp3,
   /sounds/sfx-boing-2.mp3, /sounds/sfx-pop-1.mp3, /sounds/game-sfx-sparkle.mp3.
   Used by game.js through window.MKSTREET; the test v2/tests/market.js checks each event fires and never covers the card. */
(function () {
  var K = function () { return window.GKIT; };
  var PIC = { goat: '/pics/kabc-pic-goat.webp', kitten: '/pics/kabc-pic-kitten.webp', duck: '/pics/kabc-pic-duck.webp' };
  var $ = function (q) { return document.querySelector(q); };
  function still() { var k = K(); return !!(k && k.still && k.still()) || document.documentElement.classList.contains('gk-still'); }
  function snd(n, v) { var k = K(); if (k && k.sound) k.sound(n, v); }
  function road() { return document.getElementById('road'); }
  function wagon() { return document.getElementById('wagon'); }
  /* where on the road (px from its left) the wagon's front is now */
  function front() { var r = road(), w = wagon(); if (!r || !w) return 0; return w.offsetLeft + w.offsetWidth; }
  function critter(kind, cls, x) { var r = road(); if (!r) return null; var i = document.createElement('img');
    i.src = PIC[kind]; i.alt = ''; i.className = 'mk-critter mk-' + kind + (cls ? ' ' + cls : ''); i.style.left = Math.round(x) + 'px'; r.appendChild(i); return i; }
  /* the "N more errands" tag steps aside so an animal on the road is seen */
  function clear() { var c = document.getElementById('sclock'); if (c) { clearTimeout(c._t); c.classList.remove('pop'); } }
  function gone(el, ms) { if (el) setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, ms); }
  function cls(el, c) { if (!el) return; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); }
  /* a short word from the world, just under the road (never on the HUD or the card); none on a phone, where the motion says it */
  function pop(text, x, y, big) { if (innerWidth < 760) return; var rd = road(); if (rd) y = rd.getBoundingClientRect().bottom + 4; var n = document.createElement('span'); n.className = 'mk-trick mk-sline' + (big ? ' big' : ''); n.textContent = text;
    n.style.left = Math.max(4, Math.min(innerWidth - 170, x)) + 'px'; n.style.top = y + 'px'; document.body.appendChild(n); gone(n, 1000); }
  /* sparks: one pooled, capped set of small gold dots (code adds only light and sparks, RULES 17) */
  var CAP = 48, live = 0;
  function sparks(x, y, n, spread) { if (still()) return; n = Math.min(n, CAP - live); for (var i = 0; i < n; i++) { live++;
      var s = document.createElement('i'); s.className = 'mk-spark'; var a = Math.random() * Math.PI * 2, d = (spread || 60) * (0.5 + Math.random() * 0.6);
      s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.setProperty('--dx', Math.round(Math.cos(a) * d) + 'px'); s.style.setProperty('--dy', Math.round(Math.sin(a) * d - 20) + 'px');
      s.style.animationDelay = Math.round(Math.random() * 120) + 'ms'; document.body.appendChild(s);
      (function (s) { setTimeout(function () { live--; if (s.parentNode) s.parentNode.removeChild(s); }, 900); })(s); } }
  function at(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

  var M = window.MKSTREET = { log: [], goat: null, kitten: false, ducks: false };
  function note(e) { M.log.push(e); }
  /* a new run: clear the road */
  M.reset = function () { M.goat = null; M.kitten = false; M.ducks = false; M.log = []; [].forEach.call(document.querySelectorAll('.mk-critter, .mk-spark, .mk-sline'), function (x) { x.remove(); }); };
  /* the pile wobbles more as it grows (0..1) */
  M.pile = function (done, run) { var w = wagon(); if (!w) return; var k = Math.max(0, Math.min(1, done / run)); w.style.setProperty('--wob', (1 + 5 * k).toFixed(2) + 'deg'); w.classList.toggle('mk-wobbly', done >= 3); };

  /* THE GOAT: shown with the rush errand; it waits while he thinks */
  M.goatIn = function () { if (still() || M.goat) return; clear(); var g = critter('goat', 'in', front() + 26); if (!g) return; M.goat = g; note('goat'); snd('sfx-animal-goats', 0.35); };
  function goatOut(g) { if (!g) return; g.classList.remove('in'); cls(g, 'off'); gone(g, 900); }

  /* a right answer */
  M.right = function (o) { var w = wagon(); if (!w) return; o = o || {};
    if (M.goat) { var g = M.goat; M.goat = null;
      if (o.first) { cls(w, 'mk-leap'); snd('sfx-whoosh', 0.5); note('leap'); var p = at(g); sparks(p.x, p.y + 10, 10, 40); setTimeout(function () { snd('sfx-animal-goats', 0.4); pop('Whoosh!', p.x - 30, p.y - 60); goatOut(g); }, 380); }
      else goatOut(g); }
    if (still()) return;
    if (o.done === 2 && !M.kitten) { M.kitten = true; note('kitten');   /* a stowaway: it leaps in and rides on the parcels */
      setTimeout(function () { var w2 = wagon(); if (!w2) return; var c = document.createElement('img'); c.src = PIC.kitten; c.alt = ''; c.className = 'mk-critter mk-stow in';
        w2.appendChild(c); snd('sfx-animal-cat', 0.4); var p = at(w2); pop('Mrrow!', p.x + 20, p.y - 70); }, 700); }
    if (o.done === 6 && !M.ducks) { M.ducks = true; note('ducks');   /* a near miss: the ducks cross, the wagon brakes in a wheelie */
      setTimeout(function () { clear(); var w2 = wagon(), rd = road(), x = Math.min(front() - 10, (rd ? rd.offsetWidth : 500) - 130); [0, 1, 2].forEach(function (i) { var d = critter('duck', 'cross' + (i ? ' small' : ''), x + i * 26); if (d) { d.style.animationDelay = (i * 120) + 'ms'; gone(d, 1500); } });
        if (w2) cls(w2, 'mk-brake'); snd('sfx-boing-2', 0.4); if (w2) { var p = at(w2); pop('Whoa!', p.x + 30, p.y - 64); } }, 850); }
    if (o.milestone) { var p = at(w); sparks(p.x, p.y, o.milestone >= 7 ? 26 : 16, 70); }
  };
  /* a miss: the top parcel tumbles off; the goat (if there) bumps the wagon and trots off */
  M.miss = function () { var w = wagon(); if (!w) return;
    if (M.goat) { var g = M.goat; M.goat = null; cls(g, 'butt'); snd('sfx-bump-1', 0.4); note('butt'); setTimeout(function () { goatOut(g); }, 450); }
    if (still()) return;
    var top = w.querySelector('.mk-pk:last-of-type'); if (!top) return; var r = top.getBoundingClientRect(), f = top.cloneNode(); f.classList.remove('drop');
    f.classList.add('mk-tumble'); f.style.position = 'fixed'; f.style.left = r.left + 'px'; f.style.top = r.top + 'px'; f.style.bottom = 'auto'; f.style.zIndex = 30;
    document.body.appendChild(f); gone(f, 1000); snd('sfx-pop-1', 0.35); note('tumble'); };
  /* the end: every lamp flares with sparks, one after another */
  M.finale = function () { if (still()) return; note('finale'); var ls = document.querySelectorAll('.mk-lamp');
    [].forEach.call(ls, function (l, i) { setTimeout(function () { cls(l, 'flare'); var p = at(l); sparks(p.x, p.y, 6, 40); if (i % 3 === 0) snd('game-sfx-sparkle', 0.3); }, i * 90); }); };
})();
