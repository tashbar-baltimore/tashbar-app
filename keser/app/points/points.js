/* KESER GIRLS 3.0 · THE TEACHERS' HOUSE POINTS APP (M. Heinemann 2026-12-01). Talks only to the Keser part of the server (server/keser.js):
   staffSignIn, teacherPoints, addPoints, undoPoints. The server sets every amount (+1, +5, +10 only) and keeps the totals; the points go
   into the same house totals the classroom board and the girls' House Points show. The staff token stays on this phone or Chromebook
   (so the app opens straight to the banners) until Sign out or until the session runs out (12 hours). KPOINTS at the end is for the tests. */
(function () {
  var API = window.KESER_API || 'https://api-q26c275eaa-uk.a.run.app';
  var KEY = 'keser.points';
  var H = [['torah', 'כֶּתֶר תּוֹרָה', '#6E1428', 'keser-keter-torah-3d'], ['malchus', 'כֶּתֶר מַלְכוּת', '#1E3F8F', 'keser-keter-malchut-3d'], ['kehuna', 'כֶּתֶר כְּהֻנָּה', '#155E3C', 'keser-keter-kehuna-3d']];   /* Hebrew with nekudos (M. Heinemann 2026-11-30) */
  var NAME = {}, COLOR = {}; H.forEach(function (h) { NAME[h[0]] = h[1]; COLOR[h[0]] = h[2]; });
  var $ = function (id) { return document.getElementById(id); };
  var S = { token: '', me: null, houses: null, list: [], typed: '', last: null, busy: false };
  try { S.token = localStorage.getItem(KEY) || ''; } catch (e) {}
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var when = function (at) { var d = new Date(at), m = Math.round((Date.now() - at) / 60000);
    if (m < 1) return 'just now'; if (m < 60) return m + ' min ago';
    var t = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); if (new Date().toDateString() === d.toDateString()) return 'today ' + t;
    return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) + ' ' + t; };

  function call(fn) { var args = Array.prototype.slice.call(arguments, 1);
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ api: 1, keser: fn, args: args }) })
      .then(function (r) { return r.json(); }, function () { throw new Error('No connection. Try again.'); })
      .then(function (j) { if (!j || !j.ok) { var m = (j && j.error) || 'Something went wrong. Try again.'; if (/sign in again|staff only/i.test(m) && fn !== 'staffSignIn') signOut(); throw new Error(m); } return j.result; }); }
  function show(id) { ['signin', 'points'].forEach(function (s) { $(s).classList.toggle('on', s === id); }); $('who').hidden = id !== 'points'; if (id !== 'points') $('toast').hidden = true; }

  /* ---------- sign in: the staff code (8 numbers) ---------- */
  function drawDots() { var h = ''; for (var i = 0; i < 8; i++) h += '<i' + (i < S.typed.length ? ' class="f"' : '') + '></i>'; $('dots').innerHTML = h; }
  $('pad').innerHTML = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'clear'].map(function (k) {
    return k === 'del' ? '<button class="k-icon" data-k="del" aria-label="Delete">⌫</button>' : k === 'clear' ? '<button class="k-icon" data-k="clear" aria-label="Clear">✕</button>' : '<button class="k-icon" data-k="' + k + '">' + k + '</button>'; }).join('');
  $('pad').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) key(b.dataset.k); });
  addEventListener('keydown', function (e) { if (!$('signin').classList.contains('on')) return; if (/^[0-9]$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('del'); });
  function key(k) {
    if (k === 'del') S.typed = S.typed.slice(0, -1); else if (k === 'clear') S.typed = ''; else if (S.typed.length < 8) S.typed += k;
    $('msg').textContent = ''; drawDots();
    if (S.typed.length === 8) { var code = S.typed; S.typed = '';
      call('staffSignIn', code).then(function (r) { S.token = r.token; S.me = r.me; try { localStorage.setItem(KEY, r.token); } catch (e) {} drawDots(); load(); },
        function (e) { $('msg').textContent = e.message; drawDots(); }); }
  }
  function signOut() { if (S.token) fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ api: 1, keser: 'signOut', args: [S.token] }) }).catch(function () {});
    S.token = ''; S.me = null; S.last = null; try { localStorage.removeItem(KEY); } catch (e) {} S.typed = ''; drawDots(); show('signin'); }
  $('out').addEventListener('click', signOut);

  /* ---------- the three banners ---------- */
  $('houses').innerHTML = H.map(function (h) {
    return '<div class="house" data-h="' + h[0] + '" style="--c:' + h[2] + '"><img src="/pics/' + h[3] + '.webp" alt=""><span class="name" lang="he" dir="rtl">' + h[1] + '</span><b class="num">–</b>' +
      '<div class="adds">' + [1, 5, 10].map(function (n) { return '<button class="k-btn" data-n="' + n + '" aria-label="Add ' + n + ' to ' + h[1] + '">+' + n + '</button>'; }).join('') + '</div></div>'; }).join('');
  $('houses').addEventListener('click', function (e) { var b = e.target.closest('button[data-n]'); if (b) add(b.closest('.house').dataset.h, Number(b.dataset.n)); });
  function draw(r) {
    var old = S.houses; S.houses = r.houses; S.list = r.list || []; if (r.me) S.me = r.me;
    $('whoName').textContent = S.me && S.me.name ? S.me.name : '';
    var top = Math.max(r.houses.torah || 0, r.houses.malchus || 0, r.houses.kehuna || 0);
    H.forEach(function (h) { var el = document.querySelector('.house[data-h="' + h[0] + '"]'), n = r.houses[h[0]] || 0;
      el.querySelector('.num').textContent = n.toLocaleString('en-US'); el.classList.toggle('lead', top > 0 && n === top);
      if (old && n > (old[h[0]] || 0)) { el.classList.remove('up'); void el.offsetWidth; el.classList.add('up'); } });
    if (r.today) { var t = r.today;   /* what this teacher gave today, in all and to each house (M. Heinemann 2026-12-01: "that would be cool") */
      $('today').innerHTML = '<b>You gave today: ' + (t.total || 0).toLocaleString('en-US') + (t.total === 1 ? ' point' : ' points') + '</b>' +
        '<span class="each">' + H.map(function (h) { return '<span class="chip" style="--c:' + h[2] + '"><span lang="he" dir="rtl">' + h[1] + '</span> ' + (t[h[0]] || 0) + '</span>'; }).join('') + '</span>';
      $('today').hidden = false; }
    $('list').innerHTML = S.list.length ? S.list.map(function (x) {
      return '<li class="' + (x.undone ? 'undone' : '') + '"><i class="jewel" style="--c:' + COLOR[x.house] + '"></i><span class="what"><b>+' + x.n + ' <span lang="he" dir="rtl">' + NAME[x.house] + '</span></b>' +
        '<small>' + esc(x.mine ? 'You' : x.name) + ' · ' + when(x.at) + (x.undone ? ' · undone' : '') + '</small></span>' +
        (x.canUndo ? '<button class="k-link" data-undo="' + esc(x.id) + '">Undo</button>' : '') + '</li>'; }).join('') : '<li class="empty">No points added yet.</li>';
  }
  $('list').addEventListener('click', function (e) { var b = e.target.closest('button[data-undo]'); if (b) undo(b.dataset.undo); });

  function busy(on) { S.busy = on; document.querySelectorAll('.adds .k-btn').forEach(function (b) { b.disabled = on; }); }
  var toastTimer = 0;
  function toast(text, undoId) { $('toastText').innerHTML = text; $('toastUndo').hidden = !undoId; $('toastUndo').dataset.id = undoId || ''; $('toast').hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { $('toast').hidden = true; }, 6000); }
  $('toastUndo').addEventListener('click', function () { var id = this.dataset.id; if (id) undo(id); });

  function add(house, n) { if (S.busy) return; busy(true);
    call('addPoints', S.token, house, n).then(function (r) { draw(r); S.last = r.added.id; toast('+' + n + ' to <span lang="he" dir="rtl">' + NAME[house] + '</span>', r.added.id); },
      function (e) { toast(esc(e.message)); }).then(function () { busy(false); }); }
  function undo(id) { if (S.busy) return; busy(true);
    call('undoPoints', S.token, id).then(function (r) { draw(r); toast('Undone.'); }, function (e) { toast(esc(e.message)); }).then(function () { busy(false); }); }

  /* every 30 seconds, and whenever the app comes back to the front, so each teacher sees the others' points */
  function load() { if (!S.token) return show('signin');
    return call('teacherPoints', S.token).then(function (r) { draw(r); show('points'); }, function (e) { if (S.token) toast(esc(e.message)); else show('signin'); }); }
  setInterval(function () { if (S.token && !document.hidden && !S.busy) load(); }, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && S.token) load(); });

  drawDots(); if (S.token) load(); else show('signin');
  window.KPOINTS = { load: load, state: S };
})();
