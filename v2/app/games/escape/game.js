/* v2/app/games/escape/game.js: THE ESCAPE LAB, the play (seat ADV-ESCAPE, 2026-12-25; GAMES-2-REBUILD.md adventure #14).
   Zeidy's old workshop lab has three locked rooms. Punctuation is the mechanism of every lock, so the grammar does the work:
     THE COMMA VAULT: the sentence is engraved on the vault door; he sets brass comma pegs in the gaps and turns the wheel. Right: the
       bolts slide back and the vault swings open. Wrong: the wheel jams and the gap that is wrong glows (a missing comma, or one too many).
     THE APOSTROPHE DOORS: the door's plaque has the owner and a keyhole, and says who owns what. Three keys hang by it: 's, s' and s.
       The key he picks spells the word; the right one opens the door, the wrong one jams and the misspelled word shows.
     THE TITLE CODE: the hatch's code panel is a book title in small letters; each word is a switch he lights to give it a capital.
       Right: the panel lights up word by word and the hatch opens. Wrong: the word that is wrong flashes.
   Each room: Watch me (a worked lock), Together (help shown, unpaid, not counted), five locks (the fifth the big one), then a fresh lock of
   each kind he missed (practice, unpaid). The same mistake twice opens How to do it by itself. Three first tries in a row earn a
   MAGNIFIER (up to 2): it points at the part of the rule to check, never the answer, and that lock then counts as helped (unpaid).
   Each room he opens earns its brass key on the lab map; the whole lab (three rooms) is the escape, with a ceremony at the hatch.
   Keys: Tab / ← → move between gaps or words, Space or , sets a comma or a capital, Enter tries the lock, Backspace clears, 1 2 3 pick a
   key, M magnifier, P / Esc pause. Touch: tap the gaps, words and keys. Money: STAGE.right / STAGE.wrong only.
   Test: node v2/tests/escape.js */
(function () {
  'use strict';
  var S = window.STAGE, K = window.GKIT, B = window.ESCBANK;
  var $ = function (q) { return document.querySelector(q); };
  var Q = new URLSearchParams(location.search);
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var PIC = { comma: '/pics/core-w13-g3u4-opener.webp', apos: '/pics/core-c45-u51-opener.webp', title: '/pics/core-c45-b4-ch2-map.webp', cover: '/pics/core-c45-b4-cover.webp', end: '/pics/core-w13-ending-today.webp' };
  var ALT = { comma: 'Boys watch their grandfather open an old clock full of brass gears in his workshop', apos: 'A boy unfolds an old map in the attic',
    title: 'Boys and Zeidy study the old harbor map', cover: 'The Map in Zeidy\u2019s Attic', end: 'Boys hold up their finished page as their grandfather claps' };
  var SND = { click: 'game-sfx-click', peg: 'sfx-card-place-1', key: 'sfx-card-place-2', jam: 'sfx-bump-2', open: 'royal-code-right', room: 'sfx-fanfare-1', big: 'sfx-fanfare-3', lens: 'sfx-whoosh', bell: 'sfx-bell-1' };
  /* (named so v2/build.js copies them: /sounds/game-sfx-click.mp3 /sounds/sfx-card-place-1.mp3 /sounds/sfx-card-place-2.mp3 /sounds/sfx-bump-2.mp3
     /sounds/royal-code-right.mp3 /sounds/sfx-fanfare-1.mp3 /sounds/sfx-fanfare-3.mp3 /sounds/sfx-whoosh.mp3 /sounds/sfx-bell-1.mp3
     /sounds/game-music-kingdom.mp3 /sounds/game-music-boss.mp3) */
  var snd = function (n, v) { K.sound(SND[n] || n, v == null ? 0.6 : v); };
  var say = function (t) { try { S.speak(t); } catch (e) {} };
  var ui = $('#ui');
  var P = { room: Q.get('r') || null, from: Q.get('from') || '' };
  var R = null, paused = false, timers = [], gt = 0, last = 0;
  var store = { get: function (k, d) { try { var v = localStorage.getItem('esc-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('esc-' + k, JSON.stringify(v)); } catch (e) {} } };
  function later(sec, fn) { timers.push({ t: gt + sec, fn: fn }); }
  function step(dt) { if (paused) return; gt += dt; if (R) R.t += dt; for (var i = 0; i < timers.length; i++) if (timers[i].t <= gt) { var f = timers[i].fn; timers.splice(i, 1); i--; f(); } }
  function loop(ts) { var dt = last ? Math.min(0.1, (ts - last) / 1000) : 0; last = ts; if (!window.__exManual) step(dt); requestAnimationFrame(loop); }

  /* ================= the lab map ================= */
  function title() {
    K.hush(); R = null; paused = false; timers.length = 0;
    var got = store.get('keys', {}) || {}, best = store.get('best', 0) || 0, rec = P.room || 'all';
    ui.innerHTML = '<div class="ex-title" style="--bg:url(' + PIC.cover + ')"><div class="ex-tcard"><h1>The Escape Lab</h1>' +
      '<p class="ex-tline">Zeidy\u2019s lab has three locked rooms. Commas, apostrophes and capitals work the locks.</p>' +
      '<div class="ex-rooms" role="radiogroup" aria-label="Where to start">' +
      '<button class="ex-rm' + (rec === 'all' ? ' on' : '') + '" data-r="all" role="radio" aria-checked="' + (rec === 'all') + '"><b>Escape the whole lab</b><span>All three rooms</span><em>' + '\u2605'.repeat(best) + '\u2606'.repeat(3 - best) + '</em></button>' +
      B.rooms.map(function (r, i) { return '<button class="ex-rm' + (rec === r.id ? ' on' : '') + '" data-r="' + r.id + '" role="radio" aria-checked="' + (rec === r.id) + '"><b>' + (i + 1) + '. ' + esc(r.name) + '</b><span>' + esc(r.goal.split('.')[0]) + '</span><em class="ex-key' + (got[r.id] ? ' got' : '') + '" aria-label="' + (got[r.id] ? 'key earned' : 'no key yet') + '">\ud83d\udddd</em></button>'; }).join('') +
      '</div><p class="ex-log">' + (store.get('escapes', 0) ? 'Times you escaped: <b>' + store.get('escapes', 0) + '</b>' : 'Every room you open earns its brass key.') + '</p>' +
      '<button class="st-go" id="go">Enter the lab</button>' +
      '<p class="ex-keys"><span>Tab</span> or <span>\u2190 \u2192</span> move · <span>Space</span> set · <span>Enter</span> try the lock · <span>1 2 3</span> keys · <span>P</span> pause</p></div></div>';
    var pick = rec;
    ui.querySelectorAll('.ex-rm').forEach(function (b) { b.onclick = function () { pick = b.dataset.r; ui.querySelectorAll('.ex-rm').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); snd('click', 0.4); }; });
    $('#go').onclick = function () { snd('click', 0.4); if (Q.get('skipopen') === '1' || window.__exSeenOpen) begin(pick); else opening(pick); };
  }
  function opening(r) {
    window.__exSeenOpen = true;
    K.opening({ title: 'The Escape Lab', music: 'game-music-kingdom', scenes: [
      { bg: PIC.cover, line: 'Zeidy\u2019s attic lab. The door clicks shut behind you.', alt: ALT.cover },
      { bg: PIC.comma, line: 'Every lock here runs on commas, apostrophes and capitals.', alt: ALT.comma },
      { bg: PIC.title, line: 'Read each lock closely. Work it. Get out!', alt: ALT.title }], onDone: function () { begin(r); } });
  }

  /* ================= a run ================= */
  function begin(which) {
    which = which || 'all'; timers.length = 0; paused = false; var pz = $('#pause'); if (pz) pz.remove();
    var order = which === 'all' ? B.rooms.map(function (r) { return r.id; }) : [which];
    R = { which: which, order: order, ri: -1, first: 0, total: order.length * 5, misses: 0, slips: {}, log: [], lenses: 0, streak: 0, helped: 0, t: 0, retry: [], keys: [], cur: null, done: null };
    S.mount({ grower: { label: 'Locks', slots: R.total }, key: 'escape-' + which });
    ui.innerHTML = '<div class="ex-run"><div id="hud"></div><div class="ex-top"><div class="ex-stage" id="stg"></div><div class="ex-inv" id="inv"></div><button class="ex-lensb" id="lens" aria-label="Magnifier">\ud83d\udd0d<span id="lensn">0</span></button><button class="ex-pause" id="pz" aria-label="Pause">\u23f8</button></div>' +
      '<div class="ex-room" id="room"><div class="ex-bg" id="bg"></div><div class="ex-mach" id="mach" aria-live="polite"></div></div></div>';
    $('#pz').onclick = function () { pause(true); }; $('#lens').onclick = lens;
    hud(); K.music.play('game-music-kingdom'); K.music.level(0);
    nextRoom();
  }
  function hud() { var h = $('#hud'); if (h) { h.innerHTML = S.hud(); S.wire(); }
    var inv = $('#inv'); if (inv && R) inv.innerHTML = R.order.map(function (id) { return '<i class="' + (R.keys.indexOf(id) >= 0 ? 'got' : '') + '" title="' + esc(B.room(id).name) + '">\ud83d\udddd</i>'; }).join('');
    var ln = $('#lensn'), lb = $('#lens'); if (ln && R) ln.textContent = R.lenses; if (lb && R) lb.disabled = !R.lenses || !R.cur || R.cur.model || R.cur.coach || R.cur.shown || R.cur.lensed; }
  function stage(a, b) { var s = $('#stg'); if (s) s.innerHTML = '<b>' + esc(a) + '</b><span>' + esc(b || '') + '</span>'; }
  function nextRoom() {
    R.ri++; if (R.ri >= R.order.length) return finish();
    var room = B.room(R.order[R.ri]), d = B.deal(room.id); R.room = room; R.deal = d;
    var bg = $('#bg'); if (bg) { bg.style.backgroundImage = 'url(' + PIC[room.id] + ')'; bg.setAttribute('aria-label', ALT[room.id]); }
    document.documentElement.dataset.exRoom = room.id;
    stage('Room ' + (R.ri + 1) + ' of ' + R.order.length + ': ' + room.name, room.goal);
    banner(room.name, room.goal); snd('bell', 0.5);
    if (R.ri === R.order.length - 1 && R.order.length > 1) K.music.play('game-music-boss');
    var steps = [d.model, d.together].concat(d.items);
    var go = function () {
      var it = steps.shift();
      if (!it) { if (R.retry.length) { var rr = R.retry.splice(0); rr.forEach(function (x) { x.practice = true; }); steps = rr; banner('One more of each you missed', 'Practice'); return later(1.2, go); } return roomDone(); }
      ask(it, go); };
    later(1.2, go);
  }
  function roomDone() {
    var id = R.room.id; R.keys.push(id); var got = store.get('keys', {}) || {}; got[id] = 1; store.set('keys', got);
    snd('room', 0.6); hud();
    var m = $('#mach'); if (m) m.insertAdjacentHTML('beforeend', '<div class="ex-doors" aria-hidden="true"><i></i><i></i></div>');
    banner(R.room.name + ': open!', 'You earned its brass key.'); K.cheer && K.cheer('mastery', { end: true, big: true, el: $('#inv') });
    later(2.2, nextRoom);
  }
  function banner(a, b) { document.querySelectorAll('.ex-banner').forEach(function (x) { x.remove(); }); var d = document.createElement('div'); d.className = 'ex-banner'; d.innerHTML = '<b>' + esc(a) + '</b>' + (b ? '<span>' + esc(b) + '</span>' : ''); ui.appendChild(d); setTimeout(function () { d.remove(); }, 2300); }

  /* ================= a lock ================= */
  function ask(it, done) {
    R.cur = it; it.tries = it.tries || 0; var fired = false;
    R.done = function () { if (fired) return; fired = true; var g = $('#gotit'); if (g) g.disabled = true; done(); };
    R.sel = []; R.focus = 0; R.tq = R.t;
    if (!it.model && !it.coach) { S.item(); if (it.practice) { S.miss = true; } }
    var tag = it.model ? '<p class="ex-tag ex-watch">Watch me</p>' : it.coach ? '<p class="ex-tag ex-tog">Together</p>' : it.practice ? '<p class="ex-tag">Practice</p>' : '<p class="ex-tag">Lock ' + (R.deal.items.indexOf(it) + 1) + ' of 5' + (R.deal.items.indexOf(it) === 4 ? ' \u00b7 the big one' : '') + '</p>';
    var help = it.coach ? '<p class="ex-help">' + esc(B.howTo(it).slice(0, -1).join(' ')) + '</p>' : '';
    var body = it.room === 'comma' ? vaultHTML(it) : it.room === 'apos' ? doorHTML(it) : codeHTML(it);
    var ask = it.room === 'comma' ? 'Put in the commas. Then turn the wheel.' : it.room === 'apos' ? 'Which key spells it right?' : 'Light the words that need a capital.';
    $('#mach').innerHTML = '<div class="ex-panel ex-p-' + it.room + '">' + tag + '<p class="ex-ask">' + esc(ask) + ' <button class="ex-say" aria-label="Hear it again">\ud83d\udd0a</button></p>' + help + body +
      '<div class="ex-coach" id="coach" hidden></div></div>';
    wire(it); hud();
    var sb = document.querySelector('.ex-say'); if (sb) sb.onclick = function () { say(sayText(it)); };
    if (it.model) watchMe(it);
  }
  function sayText(it) { return it.room === 'comma' ? it.words.join(' ') + '. Where do the commas go?' : it.room === 'apos' ? it.base + ', blank, ' + it.after + '. ' + it.hint.replace(/[()]/g, '') : 'The title: ' + it.words.join(' ') + '. Which words get a capital?'; }
  function vaultHTML(it) {
    var h = '<div class="ex-plate" role="group" aria-label="The sentence on the vault door">';
    it.words.forEach(function (w, i) { h += '<span class="ex-w">' + esc(w) + (i === it.words.length - 1 ? '.' : '') + '</span>';
      if (i < it.words.length - 1) h += '<button class="ex-sock" data-i="' + i + '" aria-label="Gap after ' + esc(w) + ': no comma" aria-pressed="false"><i>,</i></button>'; });
    return h + '</div><div class="ex-vault" aria-hidden="true"><div class="ex-wheel" id="wheel"><i></i><i></i><i></i></div><div class="ex-bolts"><b></b><b></b><b></b></div></div>' +
      '<div class="ex-btns"><button class="ex-plain" id="clear">Clear</button><button class="st-go" id="send">Turn the wheel</button></div>'; }
  function doorHTML(it) {
    var keys = B.KEYS.slice(); if (!it.keyOrder) { for (var i = keys.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = keys[i]; keys[i] = keys[j]; keys[j] = t; } it.keyOrder = keys; }
    return '<div class="ex-door"><div class="ex-plaque"><span class="ex-base">' + esc(it.base) + '</span><span class="ex-hole" id="hole" aria-label="keyhole">?</span>' + (it.after ? '<span class="ex-base"> ' + esc(it.after) + '</span>' : '') + '</div>' +
      '<p class="ex-hint">' + esc(it.hint) + '</p></div><div class="ex-hooks">' + it.keyOrder.map(function (k, i) { return '<button class="ex-keyb" data-k="' + k + '"><small>' + (i + 1) + '</small><b>' + esc(k.replace("'", '\u2019')) + '</b></button>'; }).join('') + '</div>'; }
  function codeHTML(it) {
    return '<div class="ex-code" role="group" aria-label="The title on the code panel">' + it.words.map(function (w, i) { return '<button class="ex-sw" data-i="' + i + '" aria-pressed="false">' + esc(w) + '</button>'; }).join('') + '</div>' +
      '<div class="ex-btns"><button class="ex-plain" id="clear">Clear</button><button class="st-go" id="send">Run the code</button></div>'; }
  function wire(it) {
    var m = $('#mach');
    m.querySelectorAll('.ex-sock').forEach(function (b) { b.onclick = function () { toggle(+b.dataset.i); }; });
    m.querySelectorAll('.ex-sw').forEach(function (b) { b.onclick = function () { toggle(+b.dataset.i); }; });
    m.querySelectorAll('.ex-keyb').forEach(function (b) { b.onclick = function () { submit(b.dataset.k); }; });
    var c = $('#clear'); if (c) c.onclick = function () { if (!live()) return; R.sel = []; paint(); snd('click', 0.3); };
    var s = $('#send'); if (s) s.onclick = function () { submit(R.sel.slice()); };
    if (it.model) m.querySelectorAll('button:not(.ex-say)').forEach(function (b) { b.disabled = true; });
  }
  function live() { return R && R.cur && !R.cur.model && !R.cur.shown && !paused && !R.howOpen && !document.querySelector('.gk-miss'); }
  function toggle(i) { if (!live()) return; var k = R.sel.indexOf(i); if (k >= 0) R.sel.splice(k, 1); else R.sel.push(i); R.focus = i; snd(R.cur.room === 'comma' ? 'peg' : 'click', 0.4); paint(); }
  function paint(state) {
    var it = R.cur;
    document.querySelectorAll('.ex-sock').forEach(function (b) { var i = +b.dataset.i, on = R.sel.indexOf(i) >= 0; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', 'Gap after ' + it.words[i] + (on ? ': comma' : ': no comma')); });
    document.querySelectorAll('.ex-sw').forEach(function (b) { var i = +b.dataset.i, on = R.sel.indexOf(i) >= 0; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = on ? B.cap(it.words[i]) : it.words[i]; });
  }
  function coach(t) { var c = $('#coach'); if (!c) return; c.hidden = !t; if (t) c.innerHTML = t; }

  /* Watch me: the steps one by one, the pieces go in by themselves */
  function watchMe(it) {
    var st = B.watch(it), i = 0;
    var show = function () { if (!R || R.cur !== it) return; coach('<b>Watch me. ' + (i + 1) + ' of ' + st.length + ':</b> ' + esc(st[i])); say(st[i]);
      if (i === st.length - 1) { if (it.room === 'apos') { setHole(it, it.ans, true); } else { R.sel = it.room === 'comma' ? it.need.slice() : it.ans.map(function (x, k) { return x ? k : -1; }).filter(function (k) { return k >= 0; }); paint(); } }
      i++; if (i < st.length) later(2.6, show); else later(2.2, function () { if (!R || R.cur !== it) return;
        coach('<b>That is how.</b> Now you do one with me. <button class="st-go" id="gotit">Got it</button>'); var g = $('#gotit'); if (g) g.onclick = function () { snd('click', 0.4); R.done(); }; }); };
    show();
  }
  function setHole(it, k, ok) { var h = $('#hole'); if (!h) return; h.textContent = (k === "'s" ? '\u2019s' : k === "s'" ? 's\u2019' : 's'); h.classList.toggle('ok', !!ok); h.classList.toggle('bad', ok === false); }

  /* ================= answering ================= */
  function submit(a) {
    if (!live()) return; var it = R.cur;
    if (it.room !== 'apos') a = it.room === 'title' ? it.words.map(function (w, i) { return a.indexOf(i) >= 0; }) : a;
    var j = B.judge(it, a);
    R.log.push({ room: it.room, kind: it.k, ok: !!j.ok, first: !it.tries && !it.coach && !it.practice && !it.lensed, coach: !!it.coach, practice: !!it.practice, lensed: !!it.lensed, slip: j.slip || null, sec: +(R.t - R.tq).toFixed(1) });
    if (it.room === 'apos') { setHole(it, a, j.ok); snd('key', 0.5); }
    if (j.ok) right(it); else wrong(it, j, a);
  }
  function right(it) {
    var el = $('#mach .ex-panel');
    if (it.coach) { S.note && S.note('Together, right!', el, 'right'); snd('sfx-right-3', 0.6); }
    else { S.right(el, { what: it.room === 'comma' ? 'the vault' : it.room === 'apos' ? 'the door' : 'the code' });
      if (!it.tries && !it.practice && !it.lensed) { R.first++; R.streak++; if (R.streak % 3 === 0 && R.lenses < 2) { R.lenses++; banner('Magnifier earned!', 'Use it on a hard lock (M).'); snd('lens', 0.5); } } else R.streak = 0; }
    it.shown = true; snd('open', 0.55); K.music.level(S.streak || 0);
    var p = $('#mach .ex-panel'); if (p) p.classList.add('ex-open');
    coach('<b>Open!</b> ' + esc(B.shown(it)));
    later(1.5, function () { if (R && R.cur === it) R.done(); }); hud();
  }
  function wrong(it, j, a) {
    it.tries++; R.misses++; R.streak = 0; R.slips[j.slip] = (R.slips[j.slip] || 0) + 1;
    if (!it.coach) S.wrong($('#mach .ex-panel')); else snd('game-sfx-soft-miss', 0.5);
    snd('jam', 0.5); var p = $('#mach .ex-panel'); if (p) { p.classList.remove('ex-jam'); void p.offsetWidth; p.classList.add('ex-jam'); }
    /* the world shows the mistake: the gap or word that is wrong glows */
    if (j.at != null) { var q = it.room === 'comma' ? '.ex-sock[data-i="' + j.at + '"]' : '.ex-sw[data-i="' + j.at + '"]', el = document.querySelector(q); if (el) el.classList.add('ex-badspot'); }
    if (it.room === 'apos') { var h = $('#hole'); if (h) h.insertAdjacentHTML('afterend', '<s class="ex-wrongword">' + esc((it.base + (a === "'s" ? "'s" : a === "s'" ? "s'" : 's')).replace("'", '\u2019')) + '</s>'); }
    if (it.room === 'apos') { var w0 = document.querySelector('.ex-wrongword:last-of-type'); if (w0) w0.insertAdjacentHTML('afterend', ' <b class="ex-rightword">' + esc((it.base + (it.ans === "'s" ? "'s" : it.ans === "s'" ? "s'" : 's')).replace("'", '\u2019') + (it.after ? ' ' + it.after : '')) + '</b>'); }   /* the right spelling beside the crossed-out one while the miss card is open (REV-ADV-ESCAPE SHOULD) */
    var hh = K.miss({ line: j.why, host: $('.ex-run') || document.body, howTo: function (x) { howTo(it, x); }, onGo: function () { afterMiss(it); } });
    if (R.slips[j.slip] === 2 && hh) howTo(it, hh);
    hud();
  }
  function afterMiss(it) {
    if (!R || R.cur !== it) return;
    if (!it.coach && !it.practice && R.retry.length < 3 && !R.retry.some(function (x) { return x.k === it.k; })) R.retry.push(B.again(it));
    it.shown = true;
    if (it.room === 'apos') setHole(it, it.ans, true);
    else { R.sel = it.room === 'comma' ? it.need.slice() : it.ans.map(function (x, k) { return x ? k : -1; }).filter(function (k) { return k >= 0; }); paint(); document.querySelectorAll('.ex-badspot').forEach(function (x) { x.classList.remove('ex-badspot'); }); }
    coach('<b>Like this:</b> ' + esc(B.shown(it)) + ' <button class="st-go" id="gotit">Go on</button>');
    var g = $('#gotit'); if (g) g.onclick = function () { snd('click', 0.4); R.done(); };
  }
  function howTo(it, h) {
    var steps = B.howTo(it), d = document.createElement('div'); d.className = 'ex-how';
    d.innerHTML = '<h2>How to do it</h2><ol>' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol><button class="st-go" id="howok">Got it</button>';
    var bar = document.querySelector('.gk-miss'); if (bar) bar.hidden = true;
    ui.appendChild(d); say(steps.join(' ')); R.howOpen = true;
    d.querySelector('#howok').onclick = function () { d.remove(); R.howOpen = false; if (h && h.close) h.close(false); };
  }
  /* the magnifier: points at the part of the rule to check, never the answer */
  function lens() {
    if (!R || !R.lenses || !live() || R.cur.coach || R.cur.lensed) return; var it = R.cur; R.lenses--; it.lensed = true; R.helped++; S.miss = true; snd('lens', 0.5);
    var t = it.room === 'comma' ? ({ open: 'Look at the very first word.', name: 'Is someone being talked to?', list: 'Find the list. Count the things.', doer: 'Who does the action here?', big: 'Three things to check: the start, the name, the list.' }[it.rule])
      : it.room === 'apos' ? 'Read the brackets: how many owners? Does anything belong?' : 'Small words: a, an, the, and, but, or, of, in, on, to, for, at.';
    coach('\ud83d\udd0d ' + esc(t) + ' <small>(This lock now counts as helped.)</small>');
    if (it.room === 'apos') { var hn = document.querySelector('.ex-hint'); if (hn) hn.classList.add('ex-lit'); }
    hud();
  }

  /* ================= the end ================= */
  function finish() {
    R.cur = null; K.music.play(null);
    var pct = R.first / R.total, stars = pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : 1, all = R.which === 'all';
    if (all) { if (stars > (store.get('best', 0) || 0)) store.set('best', stars); store.set('escapes', (store.get('escapes', 0) || 0) + 1);
      var bt = store.get('bestTime', 0); if (!bt || R.t < bt) store.set('bestTime', Math.round(R.t)); }
    window.__exEnd = { stars: stars, first: R.first, total: R.total, misses: R.misses, helped: R.helped, log: R.log.slice(), slips: Object.assign({}, R.slips), sec: Math.round(R.t) };
    snd('big', 0.6);
    K.payoff({ bg: PIC.end, alt: ALT.end, line: all ? 'The hatch swings open. You escaped the lab!' : R.room.name + ' is open!', stars: stars, go: 'Next', onDone: function () { endCard(stars); } });
  }
  function endCard(stars) {
    var lesson = P.from === 'lesson', bt = store.get('bestTime', 0);
    ui.innerHTML = '<div class="ex-end" style="--bg:url(' + PIC.cover + ')"><div class="ex-tcard"><h1>' + (stars === 3 ? 'All 3 stars!' : 'You got out!') + '</h1>' + S.finish(stars) +
      '<p class="ex-tline">' + R.first + ' of ' + R.total + ' locks right the first time' + (R.helped ? ' \u00b7 ' + R.helped + ' with the magnifier' : '') + '</p>' +
      (R.which === 'all' && bt ? '<p class="ex-tline">Your best escape: ' + Math.floor(bt / 60) + ' min ' + (bt % 60) + ' s (just for you, no rush)</p>' : '') +
      (lesson ? '<button class="st-go" id="back">Back to the lesson</button><button class="ex-plain" id="again">Play again</button>' : '<button class="st-go" id="again">Play again</button><button class="ex-plain" id="home">The lab map</button>') + '</div></div>';
    $('#again').onclick = function () { begin(R.which); };
    if ($('#home')) $('#home').onclick = title;
    if ($('#back')) $('#back').onclick = function () { K.hush(); window.parent.postMessage('half-done', location.origin); };
  }

  /* ================= pause and keys ================= */
  function pause(on) {
    if (!R || !R.cur || on === paused) return; paused = on; var p = $('#pause'); if (p) p.remove();
    if (on) { p = document.createElement('div'); p.id = 'pause'; p.className = 'ex-pausebox';
      p.innerHTML = '<div class="ex-tcard"><h1>Paused</h1><p class="ex-tline">Take a break. The lab waits for you.</p><button class="st-go" id="resume">Keep going</button>' +
        '<label class="ex-calm"><input type="checkbox" id="calm"' + (K.still() ? ' checked' : '') + '> Calm (less shaking and sparkles)</label><button class="ex-plain" id="quit">The lab map</button></div>';
      ui.appendChild(p); $('#resume').onclick = function () { pause(false); }; $('#quit').onclick = function () { paused = false; title(); }; $('#calm').onchange = function (e) { K.still(e.target.checked); };
      try { speechSynthesis.cancel(); } catch (e) {} }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(true); });
  addEventListener('keydown', function (e) {
    if (e.code === 'KeyP' || e.code === 'Escape') { if (R && R.cur && !R.howOpen) { pause(!paused); e.preventDefault(); } return; }
    if (!live()) return; var it = R.cur, n = it.room === 'comma' ? it.words.length - 1 : it.room === 'title' ? it.words.length : 0;
    if (e.code === 'KeyM') { lens(); return; }
    if (it.room === 'apos') { var d = /^(Digit|Numpad)([123])$/.exec(e.code); if (d) { submit(it.keyOrder[+d[2] - 1]); e.preventDefault(); } return; }
    if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') { R.focus = (R.focus + (e.code === 'ArrowRight' ? 1 : -1) + n) % n; var el = document.querySelector((it.room === 'comma' ? '.ex-sock' : '.ex-sw') + '[data-i="' + R.focus + '"]'); if (el) el.focus(); e.preventDefault(); return; }
    if ((e.code === 'Space' || e.code === 'Comma') && !(e.target && e.target.tagName === 'BUTTON' && e.code === 'Space' && !/ex-sock|ex-sw/.test(e.target.className))) { toggle(e.target && e.target.dataset && e.target.dataset.i != null ? +e.target.dataset.i : R.focus); e.preventDefault(); return; }
    if (e.code === 'Backspace') { R.sel = []; paint(); e.preventDefault(); return; }
    if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !(e.target && e.target.tagName === 'BUTTON' && !/ex-sock|ex-sw/.test(e.target.className))) { submit(R.sel.slice()); e.preventDefault(); }
  });

  window.__escape = { begin: begin, title: title, step: function (sec) { var n = Math.ceil(sec / 0.05); for (var i = 0; i < n; i++) step(0.05); }, lens: lens,
    state: function () { return R && { room: R.room && R.room.id, ri: R.ri, first: R.first, total: R.total, misses: R.misses, lenses: R.lenses, helped: R.helped, keys: R.keys.slice(), log: R.log.length, paused: paused,
      cur: R.cur && { room: R.cur.room, k: R.cur.k, model: !!R.cur.model, coach: !!R.cur.coach, practice: !!R.cur.practice, shown: !!R.cur.shown, tries: R.cur.tries, lensed: !!R.cur.lensed,
        need: R.cur.need, ok: R.cur.ok, ans: R.cur.ans, words: R.cur.words, keyOrder: R.cur.keyOrder, rule: R.cur.rule, kind: R.cur.kind } }; } };
  title(); requestAnimationFrame(loop);
})();
