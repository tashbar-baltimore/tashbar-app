/* THE KESER ENTRANCE (M. Heinemann 2026-12-02; looks in entrance.css): the doors to the website. She taps the doors or "Open the doors";
   they swing open, light pours out, the camera walks through, and the website comes in. Skip goes straight in. Gold dust drifts up the whole time.
   It plays once per visit (this browser tab); ?entrance in the address plays it again. */
(function () {
  var ent = document.getElementById('entrance'); if (!ent) return;
  var root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false; try { seen = sessionStorage.getItem('keser-site-entered') === '1'; } catch (e) {}
  if (/[?&]entrance\b/.test(location.search)) seen = false;
  if (seen) { ent.remove(); return; }
  root.classList.add('ent-lock');

  /* gold dust: small sparks drifting up and twinkling */
  var cv = ent.querySelector('.ent-dust'), cx = cv.getContext && cv.getContext('2d'), dots = [], raf = 0, W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
  function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function dot(anywhere) { return { x: Math.random() * W, y: anywhere ? Math.random() * H : H + 10, r: .6 + Math.random() * 1.8, v: .15 + Math.random() * .55, w: Math.random() * 6.28, t: Math.random() * 6.28 }; }
  function draw() {
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < dots.length; i++) { var d = dots[i];
      if (!calm) { d.y -= d.v; d.w += .02; d.t += .05; d.x += Math.sin(d.w) * .25; if (d.y < -10) dots[i] = dot(false); }
      var a = .35 + .65 * Math.abs(Math.sin(d.t));
      cx.beginPath(); cx.fillStyle = 'rgba(255,226,160,' + a.toFixed(2) + ')'; cx.shadowColor = 'rgba(255,214,120,.9)'; cx.shadowBlur = 6 * d.r;
      cx.arc(d.x, d.y, d.r, 0, 6.283); cx.fill(); }
    if (!calm) raf = requestAnimationFrame(draw);
  }
  if (cx) { size(); for (var i = 0; i < (W < 600 ? 45 : 80); i++) dots.push(dot(true)); draw(); addEventListener('resize', size); }

  /* a gentle 3D tilt as the pointer moves (Chromebook) */
  var scene = ent.querySelector('.ent-scene');
  if (!calm) ent.addEventListener('pointermove', function (e) {
    if (ent.classList.contains('open')) return;
    scene.style.setProperty('--rx', ((e.clientX / innerWidth - .5) * 6).toFixed(2) + 'deg');
    scene.style.setProperty('--ry', ((e.clientY / innerHeight - .5) * -4).toFixed(2) + 'deg');
  });

  var going = false;
  function done() {
    try { sessionStorage.setItem('keser-site-entered', '1'); } catch (e) {}
    root.classList.remove('ent-lock'); ent.classList.add('gone'); document.body.classList.add('site-in');
    setTimeout(function () { cancelAnimationFrame(raf); ent.remove(); }, 1000);
    dispatchEvent(new Event('keser:entered'));
    var h = document.querySelector('.hall-title h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  function open() {
    if (going) return; going = true;
    scene.style.removeProperty('--rx'); scene.style.removeProperty('--ry');
    if (calm) { done(); return; }
    ent.classList.add('open');
    for (var i = 0; i < 40; i++) dots.push({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .55 + (Math.random() - .5) * H * .3, r: 1 + Math.random() * 2.2, v: .8 + Math.random() * 1.6, w: Math.random() * 6.28, t: Math.random() * 6.28 });
    setTimeout(function () { ent.classList.add('through'); }, 900);
    setTimeout(done, 2100);
  }
  ent.querySelectorAll('.ent-door, #ent-open').forEach(function (b) { b.addEventListener('click', open); });
  document.getElementById('ent-skip').addEventListener('click', function () { going = true; done(); });
  ent.addEventListener('keydown', function (e) { if (e.key === 'Escape') { going = true; done(); } });
  setTimeout(function () { var b = document.getElementById('ent-open'); if (b) b.focus({ preventScroll: true }); }, 50);
})();
