/* THE KESER HALL (M. Heinemann 2026-12-02; looks in hall.css): the places turn around her in 3D. She drags the hall, taps the arrows or the
   jewel dots, or uses the arrow keys; it drifts slowly by itself until she touches it. Tapping a place turns it to the front and walks her into
   its room (the address shows #learning and so on, so Back in the browser and the menu work too). Our Girls opens the Keser Girls app. */
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var car = document.getElementById('carousel'), ring = document.getElementById('ring'), places = [].slice.call(ring.querySelectorAll('.place'));
  var N = places.length, STEP = 360 / N, R = 300, turn = 0, target = 0, idleAt = performance.now(), last = performance.now(), raf = 0;
  var dots = document.getElementById('dots');

  /* the jewel dots, one per place, in its house color */
  places.forEach(function (p, i) {
    var b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', p.style.getPropertyValue('--c'));
    b.setAttribute('aria-label', p.querySelector('b').textContent); b.addEventListener('click', function () { face(i); });
    dots.appendChild(b);
  });
  function size() {
    var cw = places[0].offsetWidth || 180;
    R = Math.round((cw + 34) / (2 * Math.tan(Math.PI / N)) * 1.22);
  }
  function front() { return ((Math.round(-turn / STEP) % N) + N) % N; }
  function face(i) { idleAt = performance.now() + 6000; var f = Math.round(-target / STEP), d = ((i - f) % N + N) % N; if (d > N / 2) d -= N; target = -(f + d) * STEP; }
  function paint() {
    /* each place carries its own full turn (not the ring), so the one in front is never at an odd angle for the browser to hit-test */
    var fi = front();
    places.forEach(function (p, i) {
      var ang = i * STEP + turn, c = Math.cos(ang * Math.PI / 180);
      p.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + ang.toFixed(2) + 'deg) translateZ(' + R + 'px)';
      p.style.opacity = (c < -0.15 ? 0 : 0.25 + 0.75 * Math.max(0, c)).toFixed(3);   /* the far side of the ring fades away */
      p.style.zIndex = Math.round(100 + c * 100);
      p.style.filter = 'brightness(' + (0.55 + 0.45 * Math.max(0, c)).toFixed(3) + ')';
      p.style.pointerEvents = c > 0.3 ? 'auto' : 'none';
      p.tabIndex = c > 0.2 ? 0 : -1;
      p.classList.toggle('front', i === fi);
    });
    [].forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === fi ? 'true' : 'false'); });
  }
  function tick(now) {
    var dt = Math.min(64, now - last); last = now;
    if (!calm && !dragging && !document.body.classList.contains('in-room') && now > idleAt) target -= dt * 0.006;   /* a slow drift */
    turn += (target - turn) * (calm ? 1 : Math.min(1, dt * 0.009));
    paint(); raf = requestAnimationFrame(tick);
  }

  /* dragging the hall around */
  var dragging = false, x0 = 0, t0 = 0, moved = 0;
  car.addEventListener('pointerdown', function (e) { dragging = true; moved = 0; x0 = e.clientX; t0 = target; car.classList.add('drag'); idleAt = Infinity; });
  addEventListener('pointermove', function (e) { if (!dragging) return; var dx = e.clientX - x0; moved = Math.max(moved, Math.abs(dx)); target = t0 + dx * 0.32; turn = target; });
  addEventListener('pointerup', function () { if (!dragging) return; dragging = false; car.classList.remove('drag'); target = Math.round(target / STEP) * STEP; idleAt = performance.now() + 6000; });
  document.getElementById('turn-l').addEventListener('click', function () { face(front() - 1); });
  document.getElementById('turn-r').addEventListener('click', function () { face(front() + 1); });
  addEventListener('keydown', function (e) {
    if (document.body.classList.contains('in-room') || document.getElementById('entrance')) return;
    if (e.key === 'ArrowLeft') { face(front() - 1); e.preventDefault(); } else if (e.key === 'ArrowRight') { face(front() + 1); e.preventDefault(); }
  });

  /* tapping a place: turn it to the front, then walk in */
  places.forEach(function (p, i) {
    p.addEventListener('click', function (e) {
      e.preventDefault(); if (moved > 8) return;
      var go = function () { if (p.getAttribute('href').charAt(0) === '#') location.hash = p.getAttribute('href'); else location.href = p.getAttribute('href'); };
      if (i === front() && Math.abs(target - turn) < 2) go(); else { face(i); setTimeout(go, calm ? 0 : 650); }
    });
  });

  /* rooms: the address says which room she is in */
  var rooms = [].slice.call(document.querySelectorAll('.room'));
  rooms.forEach(function (r) {
    var bar = document.createElement('div'); bar.className = 'room-bar';
    bar.innerHTML = '<a class="k-icon small" href="#hall" aria-label="Back to the hall"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></a>'
      + '<img src="/pics/keser-logo-mark.webp" alt=""><b></b><a class="k-link" href="#hall">Back to the hall</a>';
    bar.querySelector('b').textContent = r.dataset.title; r.insertBefore(bar, r.firstChild);
  });
  function route() {
    var id = location.hash.slice(1), room = null;
    rooms.forEach(function (r) { if (r.id === id) room = r; });
    rooms.forEach(function (r) { r.classList.toggle('on', r === room); });
    document.body.classList.toggle('in-room', !!room);
    if (room) { room.scrollTop = 0; var b = room.querySelector('.room-bar a'); if (b) b.focus({ preventScroll: true });
      places.forEach(function (p, i) { if (p.getAttribute('href') === '#' + id) { face(i); turn = target; } }); }
  }
  addEventListener('hashchange', route);
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('in-room')) location.hash = '#hall'; });

  /* the phone menu */
  var m = document.getElementById('menu'), n = document.getElementById('nav');
  function set(open) { n.classList.toggle('open', open); m.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  m.addEventListener('click', function () { set(!n.classList.contains('open')); });
  n.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });

  /* coming in through the doors: the hall spins in and settles */
  addEventListener('keser:entered', function () { if (!calm) { turn = target + 220; idleAt = performance.now() + 2500; } });

  addEventListener('resize', size);
  size(); route(); paint(); raf = requestAnimationFrame(tick);
})();
