/* v2/app/games/harbour/channel.js: THE CHANNEL between two locks (seat G-HARBOUR, FOCUS-TRAINING rule 2, the River Run's crates shared).
   After some locks the boat runs a short channel. Three buoys float down toward it: ONE shows the number he just made in another true
   form (0.81 -> 81/100, 0.810, 81 hundredths; 0.6 -> 60%), TWO show the real place-value slips of that number (0.18 swapped digits,
   8.1 the point moved right, 0.081 the point moved left). He steers into the true one (arrows / A D / a tap on a lane or a buoy).
   Every catch and every skip is a real decimal decision; the look-alikes are the skill's real mistakes. A wrong buoy is a soft bump and one plain line why; nothing is lost.
   The pressure (how fast the buoys come) is set by the game from his last answers; the skill never changes. Calm turns the channel off
   (the game simply does not call it). No money here: the stage pays only the locks. Pictures: the work boat from art/ (RULES 17). */
(function () {
  var B = function () { return window.HARBANK; };
  function fmt(k) { return B().fmt(k); }
  /* the true other forms of k thousandths (only forms the lessons teach: a trailing zero, tenths/hundredths/thousandths as a fraction, a percent) */
  function sames(k, pct) {
    var o = [], neg = k < 0; if (neg || k <= 0) return o;
    if (pct && k <= 1000 && k % 10 === 0) o.push({ t: (k / 10) + '%', w: fmt(k) + ' is ' + (k / 10) + ' hundredths: ' + (k / 10) + '%.' });
    if (k % 100 === 0 && k < 10000) o.push({ t: (k / 100) + '/10', w: fmt(k) + ' is ' + (k / 100) + (k === 100 ? ' tenth.' : ' tenths.') });
    else if (k % 10 === 0 && k < 10000) o.push({ t: (k / 10) + '/100', w: fmt(k) + ' is ' + (k / 10) + ' hundredths.' });
    else if (k < 10000) o.push({ t: k + '/1000', w: fmt(k) + ' is ' + k + ' thousandths.' });
    if (k % 1000 !== 0 && k % 10 === 0) o.push({ t: fmt(k) + '0', w: 'A zero at the end changes nothing: ' + fmt(k) + '0 = ' + fmt(k) + '.' });
    return o;
  }
  /* the slips: the usual place-value mistakes with this very number, each with its one plain reason */
  function lures(k, slip) {
    var o = [], s = fmt(k), add = function (v, w) { if (v == null || isNaN(v) || v === k || v <= 0 || v >= 100000) return; if (o.some(function (x) { return x.k === v; })) return; o.push({ k: v, t: fmt(v), w: w }); };
    var m = s.match(/^(\d+)\.(\d)(\d)$/); if (m && m[2] !== m[3]) add(B().toK(m[1] + '.' + m[3] + m[2]), 'The digits swapped places: ' + m[1] + '.' + m[3] + m[2] + ' is not ' + s + '.');
    add(k * 10, 'The point moved right: ' + fmt(k * 10) + ' is 10 times more.');
    if (k % 10 === 0) add(k / 10, 'The point moved left: ' + fmt(k / 10) + ' is 10 times less.');
    if (slip != null) { var sk = B().toK(slip); add(sk, 'Count the places: ' + fmt(sk) + ' is not ' + s + '.'); }
    if (o.length < 2) add(k + (k % 100 === 0 ? 10 : 100), fmt(k + (k % 100 === 0 ? 10 : 100)) + ' is a different number from ' + s + '.');
    return o;
  }
  /* a slip written the same way as the true buoy: 81/100 beside 81/1000 or 18/100, 60% beside 6%, 0.810 beside 0.0810 */
  function lookAlike(k, t) {
    var m = t.match(/^(\d+)\/(10|100|1000)$/);
    if (m) {
      var n = m[1], d = +m[2], sw = n.length === 2 && n[0] !== n[1] && n[1] !== '0' ? n[1] + n[0] : null;
      if (sw && Math.random() < 0.5) return { t: sw + '/' + d, w: sw + '/' + d + ' has the digits swapped. ' + fmt(k) + ' is ' + n + '/' + d + '.' };
      var d2 = d === 1000 ? 100 : d * 10, v = +n * 1000 / d2;
      if (v !== k) return { t: n + '/' + d2, w: n + '/' + d2 + ' is ' + fmt(v) + ', not ' + fmt(k) + '. Count the places.' };
      return null;
    }
    m = t.match(/^(\d+)%$/);
    if (m) { var p = +m[1], q = p % 10 === 0 ? p / 10 : p * 10; if (q > 0 && q <= 100) return { t: q + '%', w: q + '% is ' + fmt(q * 10) + ', not ' + fmt(k) + '.' }; return null; }
    if (/0$/.test(t) && t.indexOf('.') > 0) { var v2 = k / 10; if (v2 >= 1 && v2 % 1 === 0) return { t: fmt(v2) + '0', w: fmt(v2) + '0 is ' + fmt(v2) + ', 10 times less than ' + fmt(k) + '.' }; }
    return null;
  }
  /* one channel's three buoys, or null when this number has no true other form */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }   /* Fisher-Yates: every place equally likely (review: sort(random) put the true buoy left 44%, middle 19%) */
  function make(k, o) {
    o = o || {}; var same = sames(k, o.pct); if (!same.length) return null;
    var lu = lures(k, o.slip); if (lu.length < 2) return null;
    var right = same[Math.floor(Math.random() * same.length)], two = shuffle(lu).slice(0, 2);
    var twin = lookAlike(k, right.t); if (twin) two[0] = twin;   /* review 2: one slip in the true buoy's own form, so the shape alone never wins */
    var buoys = [{ t: right.t, ok: true, w: right.w }].concat(two.map(function (x) { return { t: x.t, ok: false, w: x.w }; })); buoys = shuffle(buoys);
    return { k: k, buoys: buoys, ask: 'Which buoy is the same as ' + fmt(k) + '? Steer to it!' };
  }
  /* run it in host (the play area). speed 0..2 = the pressure. onDone({ caught: true|false|null, buoy }) */
  function run(host, ch, o) {
    o = o || {}; var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var d = document.createElement('div'); d.className = 'hb-chan'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'The channel: steer to the true buoy');
    d.innerHTML = '<div class="hb-chan-ask">' + esc(ch.ask) + '</div><div class="hb-chan-lanes">' + ch.buoys.map(function (b, i) {
      return '<button class="hb-buoy" data-i="' + i + '" aria-label="Buoy ' + esc(b.t) + '"><b>' + esc(b.t) + '</b></button>'; }).join('') + '</div>' +
      '<div class="hb-chan-boat" id="cboat"><i class="hb-hull" style="background-image:url(/pics/game-wt-workboat.webp)"></i></div><div class="hb-chan-why" hidden></div>';
    host.appendChild(d);
    var lane = 1, done = false, t0 = performance.now(), dur = [3600, 3000, 2400][Math.max(0, Math.min(2, o.speed | 0))], boat = d.querySelector('#cboat'), btns = d.querySelectorAll('.hb-buoy');
    function place() { boat.style.left = (lane * 33.33 + 16.66) + '%'; }
    place();
    function steer(to) { if (done) return; lane = Math.max(0, Math.min(2, to)); place(); }
    btns.forEach(function (b) { b.onclick = function () { steer(+b.dataset.i); }; });
    d.querySelector('.hb-chan-lanes').onclick = function (e) { if (e.target.closest('.hb-buoy')) return; var r = this.getBoundingClientRect(); steer(Math.floor(3 * (e.clientX - r.left) / r.width)); };
    function key(e) { if (done) return; var k = e.key; if (k === 'ArrowLeft' || k === 'a' || k === 'A') { e.preventDefault(); steer(lane - 1); } else if (k === 'ArrowRight' || k === 'd' || k === 'D') { e.preventDefault(); steer(lane + 1); }
      else if (k === '1' || k === '2' || k === '3') { e.preventDefault(); steer(+k - 1); } }
    document.addEventListener('keydown', key);
    function frame(now) {
      if (done || !d.isConnected) return; var f = Math.min(1, (now - t0) / dur);
      btns.forEach(function (b) { b.style.top = (4 + f * 36) + '%'; });
      if (f >= 1) return finish(); requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    function finish() {
      done = true; document.removeEventListener('keydown', key); var b = ch.buoys[lane], el = btns[lane];
      btns.forEach(function (x, i) { x.classList.add(ch.buoys[i].ok ? 'true' : 'lure'); });
      el.classList.add('hit'); var w = d.querySelector('.hb-chan-why'); w.hidden = false; w.className = 'hb-chan-why ' + (b.ok ? 'ok' : 'no'); w.textContent = b.w;
      if (o.onHit) o.onHit(b, el, boat);
      setTimeout(function () { d.remove(); if (o.onDone) o.onDone({ caught: b.ok, buoy: b }); }, b.ok ? 1100 : 2000);
    }
    return { steer: steer, lane: function () { return lane; }, finish: function () { if (!done) finish(); }, el: d };
  }
  window.HBCHAN = { make: make, run: run, sames: sames, lures: lures };
})();
