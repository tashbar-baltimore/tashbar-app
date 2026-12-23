/* v2/app/stage/stage.js: THE LESSON STAGE for every 2.0 lesson (HoS 2026-12-14, docs/LESSON-STAGE.md section 2).
   Ported from the tested FX stage in docs/extras/review-room/index.html (same sounds, sparks, coin, streak, stars, best), made general:
   a lesson names its grower (what fills with each first-try right answer) and calls STAGE.right(el) / STAGE.wrong(el).
   MONEY: the amounts are set only by the server (src/V2Money.js; docs/v2-all/MONEY.md). STAGE.rates holds a lesson's or a game's published
   rates; mount() loads stage/server.js when the page did not, so EVERY lesson and game page can be paid: a signed-in 2.0 student's lesson
   answers go to his lesson sitting (TLS.answer, TLS.passed), a game's to a game round (TLS.gameAnswer). With no student signed in, the jar
   is a PREVIEW that says so. The page never pays anything itself.
   API: STAGE.mount({grower:{label,slots}, key}) · STAGE.frame(sectionName, step, steps) -> HUD + progress HTML · STAGE.say(text)
        STAGE.item() (a new question: one pay per item, first try only) · STAGE.right(el) · STAGE.wrong(el) · STAGE.quiet(on) (checks: no live feedback)
        STAGE.finish(stars) -> summary HTML · STAGE.state() for tests. */
/* PICTURE SPACE (2026-12-20): build.js writes window.V2PICS (name -> [width, height]) for the pictures this page names. Each picture
   gets its shape before it arrives, so a late picture never pushes the buttons down. Only the shape is set: the page's own CSS still
   sets the size, so nothing is stretched. */
(function () {
  var P = window.V2PICS; if (!P || !window.MutationObserver) return;
  var fix = function (im) { var m = /\/pics\/([a-z0-9][a-z0-9-]*\.[a-z0-9]+)/.exec(im.getAttribute('src') || ''), s = m && P[m[1]];
    if (!s || im.style.aspectRatio || im.hasAttribute('width') || im.hasAttribute('height')) return;
    im.style.aspectRatio = s[0] + ' / ' + s[1]; };
  var scan = function (n) { if (n.nodeType !== 1) return; if (n.tagName === 'IMG') fix(n); else if (n.firstElementChild) { var a = n.getElementsByTagName('img'); for (var i = 0; i < a.length; i++) fix(a[i]); } };
  new MutationObserver(function (rs) { for (var i = 0; i < rs.length; i++) { var r = rs[i];
    if (r.type === 'attributes') fix(r.target); else for (var j = 0; j < r.addedNodes.length; j++) scan(r.addedNodes[j]); } })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  if (document.body) scan(document.body);
})();
(function () {
  var STAGE_DIR = (function () { var c = document.currentScript, m = c && /^(.*\/)stage\.js(\?.*)?$/.exec(c.src || ''); return m ? m[1] : ''; })();   /* where stage/server.js is */
  var S = window.STAGE = {
    /* the server's published 2.0 rates (src/V2Money.js V2M.PAY; tests/lib/v2money.js checks they match). HoS 2026-12-20: "a very small amount for
       games, much less amount than for hard work". mount() picks the lesson's or the game's; the server pays and the jar shows what it paid. */
    PAY: { lesson: { right: 50, streak: 100, passed: 1000, clean: 500 }, game: { right: 2, streak: 20, best: 50 } },
    rates: { right: 50, streak: 100, passed: 1000, clean: 500, preview: true },
    slots: 40, label: 'Your tray', key: 'st', filled: 0, cents: 0, streak: 0, bestStreak: 0, firstTry: 0, items: 0, bonuses: 0, misses: [],
    paid: false, miss: false, mute: false, silent: false, ac: null, last: null, fresh: false,
    mount: function (o) {
      o = o || {}; if (o.grower) { S.slots = o.grower.slots || 40; S.label = o.grower.label || S.label; }
      S.key = o.key || location.pathname; S.filled = S.cents = S.streak = S.bestStreak = S.firstTry = S.items = S.bonuses = S.held = 0; S.passOnce = false; S.misses = [];
      document.body.classList.add('st');
      S.game = o.lesson === false || /\/games\//.test(location.pathname);
      S.rates = Object.assign({ preview: !S.liveNow, wait: !!S.rates.wait }, S.game ? S.PAY.game : S.PAY.lesson);   /* a game pays a little, a lesson pays more; a page that mounts again keeps its server state */
      S.noMoney = /[?&]nomoney=1(&|$)/.test(location.search); if (S.noMoney) document.body.classList.add('st-nomoney');   /* a page opened with nomoney=1 shows no jar (the Royal Road no longer asks for it: money is central in 2.0, HoS 2026-12-20) */
      S.gameId = S.game ? ((/\/games\/([a-z0-9-]+)\//.exec(location.pathname) || [])[1] || '') : '';
      var hook = function () {   /* the school server (stage/server.js) */
        if (!window.TLS || S.hooked) return; S.hooked = true;
        TLS.onAdjust = function (d) { S.cents = Math.max(0, S.cents + d); S.redraw(); };
        var live = function () { S.liveNow = true; S.rates.preview = false; S.rates.wait = false; S.redraw(); }, wait = function (w) { S.rates.wait = w; S.redraw(); };   /* wait: signed in, the server not reached yet (docs/v2-all/OUTAGE.md): the jar says saving */
        if (!S.game) TLS.lesson(location.pathname.replace(/^\/+|\.html$/g, ''), live, wait);
        else if (S.gameId && TLS.gameAuto) TLS.gameAuto(S.gameId, live);   /* a game: its right and wrong answers make a server round, unless the game opens its own (TLS.gameStart) */
      };
      if (window.TLS) hook();
      else if (STAGE_DIR && !document.querySelector('script[src$="stage/server.js"]') && !/[?&]nomoney=1(&|$)/.test(location.search)) {
        var sc = document.createElement('script'); sc.src = STAGE_DIR + 'server.js'; sc.onload = hook; document.head.appendChild(sc);
      } else window.addEventListener('load', hook);
      document.addEventListener('pointerdown', function (e) { var b = e.target.closest && e.target.closest('button,[data-tap]'); if (b) S.last = b; }, true);
      if (window.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) {} }
    },
    tone: function (seq) {
      if (S.mute) return;
      try {
        S.ac = S.ac || new (window.AudioContext || window.webkitAudioContext)(); var a = S.ac, t = a.currentTime;
        seq.forEach(function (n) { var o = a.createOscillator(), g = a.createGain(); o.type = n[3] || 'triangle'; o.frequency.value = n[0];
          g.gain.setValueAtTime(n[2] || 0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + n[1]); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + n[1]); t += n[1] * 0.7; });
      } catch (e) {}
    },
    /* sayable (G-WATER 2026-12-22, MONDAY section 3): a voice read 7/12 as a date ("July 12th"). A fraction is read as a fraction
       in every lesson, game, help and miss line: 7/12 -> "7 twelfths", 1/4 -> "1 fourth", 2 3/4 -> "2 and 3 fourths", 4.8 / 4 ->
       "4.8 divided by 4". Real dates stay dates: 12/21/2026 or 12/21 after a month word is never touched. */
    sayable: function (t) {
      var ORD = { 2: 'half', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth', 7: 'seventh', 8: 'eighth', 9: 'ninth', 10: 'tenth', 11: 'eleventh',
        12: 'twelfth', 13: 'thirteenth', 14: 'fourteenth', 15: 'fifteenth', 16: 'sixteenth', 17: 'seventeenth', 18: 'eighteenth', 19: 'nineteenth',
        20: 'twentieth', 24: 'twenty-fourth', 25: 'twenty-fifth', 30: 'thirtieth', 32: 'thirty-second', 40: 'fortieth', 50: 'fiftieth', 60: 'sixtieth',
        64: 'sixty-fourth', 100: 'hundredth', 1000: 'thousandth' };
      var fr = function (a, b) { var n = +a, d = +b, w = ORD[d];
        if (d === 1) return a + ' over 1'; if (!w) return a + ' over ' + b;
        return a + ' ' + (n === 1 ? w : (d === 2 ? 'halves' : w + 's')); };
      var MON = /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s*$/i, keep = [];
      t = String(t || '').replace(/\d+(?:\/\d+){2,}/g, function (m) { keep.push(m); return '\u0001' + (keep.length - 1) + '\u0001'; });   /* dates and chains */
      t = t.replace(/(\d+(?:\.\d+)?) \/ (\d+(?:\.\d+)?)/g, '$1 divided by $2')
        .replace(/(^|[^\d.\/])(\d+) (\d+)\/(\d+)(?![\d\/])/g, function (m, p, w, a, b) { return +a < +b ? p + w + ' and ' + fr(a, b) : m; })
        .replace(/(^|[^\d.\/\u0001])(\d+)\/(\d+)(?![\d\/])/g, function (m, p, a, b, at, all) { return MON.test(all.slice(0, at + p.length)) ? m : p + fr(a, b); });
      return t.replace(/\u0001(\d+)\u0001/g, function (m, i) { return keep[+i]; });
    },
    speak: function (t) {
      t = String(t || '').replace(/<sup>(\d+)<\/sup>/g, ' to the power of $1').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
      t = S.sayable(t);
      S.lastSpoken = t;
      if (S.mute || !window.speechSynthesis || !t) return;
      try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.rate = 0.92;
        var vs = speechSynthesis.getVoices(), v = vs.find(function (v) { return /en-US/.test(v.lang) && /Google|Natural|Male/.test(v.name); }) || vs.find(function (v) { return /^en/.test(v.lang); });
        if (v) u.voice = v; speechSynthesis.speak(u); return u; } catch (e) {}
    },
    /* NARRATION THAT FINISHES (COORD proof 2026-12-22; Meir: the first long instructions are cut off mid-sentence). speakThen says a line and
       calls done ONCE when it has been said: the line's end or error; muted or no voice, a reading time by its length (0.9 s + 0.38 s a word);
       never before o.min ms, never after o.max ms (14 s), so a lost end event never hangs; nothing if the screen changed (no double advance).
       whenQuiet waits for the line already playing (a screen's title) before the first step. Both return a stop function. */
    /* SKIP A WATCH ME (seat NARRATION, MONDAY START HERE: "add a Skip"): every Watch me (a screen with ol.demo) gets one small Skip, not gold
       (the gold one stays Next). A tap stops the voice and runs the remaining steps at once, silently, to the end of the demo; then the Skip goes.
       The lines stay on screen to read, and a tap on a line still says it again. */
    skipOn: function () { return !!S._skip && S._skip === window.__pv; },
    skipWatch: function () { S._skip = window.__pv; try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} var b = document.querySelector('.st-skip'); if (b) b.remove(); },
    skipButton: function () {
      var ol = document.querySelector('ol.demo'); if (!ol || document.querySelector('.st-skip') || S.skipOn()) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'st-skip'; b.textContent = 'Skip'; b.setAttribute('aria-label', 'Skip the demo');
      b.onclick = function () { S.skipWatch(); }; ol.parentNode.insertBefore(b, ol);
      var nav = document.getElementById('nav'); if (nav && window.MutationObserver) { var mo = new MutationObserver(function () { if (nav.querySelector('button')) { mo.disconnect(); if (b.parentNode) b.remove(); } }); mo.observe(nav, { childList: true, subtree: true }); }
    },
    speakThen: function (t, done, o) {
      if (S.skipOn()) { var sc0 = window.__pv; setTimeout(function () { if (window.__pv === sc0 && done) done(); }, 40); return function () {}; }
      S.skipButton();
      o = o || {}; var scr = window.__pv, plain = String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), n = plain ? plain.split(' ').length : 0;
      var min = o.min != null ? o.min : 600, max = o.max || 14000, read = Math.max(min, 900 + n * 380), t0 = Date.now(), fired = false, ended = false;
      var u = this.speak(t), iv = setInterval(function () {
        var dt = Date.now() - t0; if (fired) return clearInterval(iv);
        if (u && !ended && dt > 900 && !speechSynthesis.speaking) ended = true;   /* some voices never send end */
        if (dt >= max || (ended && dt >= (S.mute ? read : min)) || (!u && dt >= read)) { fired = true; clearInterval(iv); if (window.__pv === scr && done) done(); }
      }, 120);
      if (u) u.onend = u.onerror = function () { ended = true; };
      return function () { fired = true; clearInterval(iv); };
    },
    whenQuiet: function (fn, min, max) {
      if (S.skipOn()) { var sc0 = window.__pv; setTimeout(function () { if (window.__pv === sc0) fn(); }, 40); return function () {}; }
      S.skipButton();
      var scr = window.__pv, t0 = Date.now(), iv = setInterval(function () { var dt = Date.now() - t0, talk = !S.mute && window.speechSynthesis && speechSynthesis.speaking;
        if ((dt >= (min || 0) && !talk) || dt >= (max || 14000)) { clearInterval(iv); if (window.__pv === scr) fn(); } }, 120);
      return function () { clearInterval(iv); };
    },
    tray: function () {
      var h = ''; for (var i = 0; i < S.slots; i++) h += '<i class="' + (i < S.filled ? 'in' : '') + (S.fresh && i === S.filled - 1 ? ' new' : '') + '"></i>';
      return '<div class="st-tray" role="img" aria-label="' + S.filled + ' of ' + S.slots + '">' + h + '</div>';
    },
    hud: function () {
      return '<div class="st-hud"><div class="st-grow"><b>' + S.label + '</b>' + S.tray() + '<span>' + S.filled + ' of ' + S.slots + '</span></div>' +
        '<div class="st-streak' + (S.streak >= 3 ? ' hot' : '') + '"><b>' + S.streak + '</b><span>in a row</span></div>' +
        '<div class="st-jar' + (S.jarUp ? ' up' : '') + '" id="st-jar"><b>$' + ((S.cents - (S.held || 0)) / 100).toFixed(2) + '</b><span>earned' + (S.rates.preview ? '<em class="st-preview">' + (S.rates.wait ? 'saving…' : 'preview') + '</em>' : '') + '</span></div>' +
        '<button class="st-mute" id="st-mute" aria-label="' + (S.mute ? 'Sound on' : 'Sound off') + '">' + (S.mute ? '🔇' : '🔊') + '</button></div>';
    },
    frame: function (sec, label, step, steps) {
      document.body.dataset.sec = sec;
      return S.hud() + '<div class="st-prog"><span>' + label + '</span><div><i style="width:' + Math.round(100 * step / steps) + '%"></i></div></div>';
    },
    /* he passed the check (pv.js PV.check): the pass, and more on the first set with no miss; the server pays the same (src/V2Money.js) */
    passed: function (set, right, of) {
      if (S.passOnce) return 0; S.passOnce = true;
      var add = (S.rates.passed || 0) + (set === 'A' && right === of ? (S.rates.clean || 0) : 0); if (!add) return 0;
      S.cents += add; S.jarUp = true; S.redraw(); S.jarUp = false;
      if (window.TLS && TLS.passed) TLS.passed({ set: set, right: right, of: of }, add);
      return add;
    },
    redraw: function () { var h = document.querySelector('.st-hud'); if (h) { h.outerHTML = S.hud(); S.wire(); } },
    wire: function () {
      if (!window.__stReplay) { window.__stReplay = 1; document.addEventListener('click', function (e) { var li = e.target.closest && e.target.closest('ol.demo li'); if (li) STAGE.speak(li.textContent); }); }   /* tap a Watch me line: hear it again */
      var m = document.getElementById('st-mute'); if (m) m.onclick = function () { S.mute = !S.mute; if (S.mute && window.speechSynthesis) speechSynthesis.cancel(); S.redraw(); };
      var b = document.querySelector('.st-say'); if (b) b.onclick = function () { S.speak(b.dataset.say || ''); };
    },
    say: function (html) { return '<div class="st-cmd"><h1>' + html + '</h1><button class="st-say" data-say="' + String(html).replace(/<sup>(\d+)<\/sup>/g, ' to the power of $1').replace(/<[^>]+>/g, '').replace(/"/g, '&quot;') + '" aria-label="Hear it again">🔊</button></div>'; },
    item: function () { S.paid = false; S.miss = false; S.fresh = false; S.items++; S.t0 = Date.now(); S.cheerLine = ''; S.cheerKind = ''; S.cheered = false; },
    quiet: function (on) { S.silent = !!on; },
    burst: function (el, n) {
      if (!el || !el.getBoundingClientRect || S.calm()) return; var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; n = n || 14;   /* Calm: no sparks */
      for (var i = 0; i < n; i++) { var s = document.createElement('i'); s.className = 'st-spark'; var a = i / n * 6.283, d = (n > 14 ? 90 : 60) + Math.random() * 50;
        s.style.left = cx + 'px'; s.style.top = cy + 'px'; var dx = Math.max(4 - cx, Math.min(innerWidth - 14 - cx, Math.cos(a) * d)); s.style.setProperty('--dx', dx + 'px');   /* a spark never leaves the screen (a phone scrolled sideways, 2L 2026-12-17) */ s.style.setProperty('--dy', Math.sin(a) * d + 'px');
        s.style.background = ['#f5b800', '#2e9e4f', '#ff7a3d', '#4aa3ff'][i % 4]; document.body.appendChild(s); (function (s) { setTimeout(function () { s.remove(); }, 700); })(s); }
    },
    coin: function (from) {
      var j = document.getElementById('st-jar'); if (!j || !from || !from.getBoundingClientRect) return;
      var a = from.getBoundingClientRect(), b = j.getBoundingClientRect(), c = document.createElement('i'); c.className = 'st-coin'; c.textContent = S.rates.right + '¢';
      c.style.left = a.left + a.width / 2 + 'px'; c.style.top = a.top + 'px'; document.body.appendChild(c);
      requestAnimationFrame(function () { c.style.transform = 'translate(' + (b.left - a.left - a.width / 2 + 20) + 'px,' + (b.top - a.top) + 'px) scale(.6)'; c.style.opacity = 0.2; });
      setTimeout(function () { c.remove(); }, 750);
    },
    banner: function (t) { var d = document.createElement('div'); d.className = 'st-banner'; d.innerHTML = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1600); },
    glow: function () { var m = document.querySelector('main'); if (!m) return; m.classList.remove('st-ok'); void m.offsetWidth; m.classList.add('st-ok'); },
    /* one answer to the server: a lesson's to its sitting, a game's to its round */
    report: function (ok, want) {
      var ms = Date.now() - (S.t0 || Date.now());
      if (!S.game) TLS.answer({ n: S.items, ok: ok, first: true, phase: 'practice', ms: ms }, want);
      else if (TLS.gameAnswer) TLS.gameAnswer(ok, ms, want);
    },
    right: function (el, ctx) {
      el = el || S.last; if (S.silent) return;
      var first = !S.paid && !S.miss, ms = Date.now() - (S.t0 || Date.now()), mile = first && S.MILES(S.streak + 1);
      S.glow(); S.cheerTone(first ? S.streak + 1 : 0);
      if (!S.cheered) { S.cheered = true;   /* one cheer per question: a fixed miss or a gate that came back is "getting better" */
        S.cheer(!first ? 'better' : mile ? 'mastery' : S.prevMiss ? 'back' : ms > 15000 ? 'effort' : 'right', Object.assign({ n: S.streak + 1, el: el, big: !!mile }, ctx || {})); }
      S.burst(el, mile ? 30 : 14);
      if (S.paid || S.miss) { S.prevMiss = false; return; }
      S.paid = true; S.firstTry++; S.streak++; if (S.streak > S.bestStreak) S.bestStreak = S.streak; S.cents += S.rates.right;
      if (window.TLS) S.report(true, S.rates.right + (S.streak % 10 === 0 ? S.rates.streak : 0));   /* the server pays the same rule (src/V2Money.js) */
      if (S.filled < S.slots) { S.filled++; S.fresh = true; }
      S.coin(el); var up = 1 + Math.min(S.streak, 9) * 0.02; setTimeout(function () { S.tone([[Math.round(1568 * up), .08, .12, 'sine'], [Math.round(2093 * up), .14, .12, 'sine']]); }, 250);
      if (S.streak % 10 === 0) { var bonus = S.rates.streak; S.cents += bonus; S.bonuses++; S.held = (S.held || 0) + bonus; var n = S.streak;
        /* the jar shows the bonus when the banner leaves (400 ms + 1.6 s), so he sees it go up (BLEND-4 note, 2G2); S.cents is the real total */
        setTimeout(function () { S.held = Math.max(0, (S.held || 0) - bonus); S.jarUp = true; S.redraw(); S.jarUp = false; }, 2050);
        setTimeout(function () { S.banner('<b>' + n + ' in a row!</b> +$' + (S.rates.streak / 100).toFixed(2)); S.tone([[523, .1], [659, .1], [784, .1], [1047, .3]]); }, 400); }
      else if (mile) setTimeout(function () { S.tone([[587, .09, .14], [740, .09, .14], [880, .09, .14], [1175, .26, .14]]); }, 380);   /* 3 and 6 in a row: a bigger cheer, no banner over the question */
      S.prevMiss = false; setTimeout(S.redraw, 420);
    },
    wrong: function (el, ctx) {
      el = el || S.last; if (S.silent) return; if (window.TLS && !S.miss && !S.paid) S.report(false, 0); S.miss = true; S.prevMiss = true;
      S.cheer('retry', Object.assign({ el: el }, ctx || {})); S.misses.push(((window.__pv && window.__pv.id) || '') + '#' + S.items + ':' + JSON.stringify(window.__ai || {}).slice(0, 160));
      if (el && el.classList) { el.classList.remove('st-shake'); void el.offsetWidth; el.classList.add('st-shake'); }
      S.tone(S.pickOf('wrongTone', [[[330, .14, .12, 'sine'], [262, .22, .1, 'sine']], [[294, .14, .12, 'sine'], [247, .22, .1, 'sine']], [[349, .12, .1, 'sine'], [294, .2, .1, 'sine']]]));   /* a soft "hmm", never a buzzer (chizuk: coaching, never shame) */
      if (S.streak) { S.streak = 0; setTimeout(S.redraw, 100); }
    },
    finish: function (stars) {
      if (S.game && window.TLS && TLS.gameEnd) TLS.gameEnd(S.key, S.firstTry);
      if (S.game && window.TLS && TLS.comebackDone && !S.cbSent && S.cbOpen) { var q0 = new URLSearchParams(location.search); if (S.cbOpen.state === 1) TLS.comebackDone(q0.get('page'), +q0.get('back'), false, { item: S.cbOpen.item, first: false, item2: '', after: null }); }   /* a review missed, and the race ended before the second item: never known (review 2026-12-23) */
      else if (S.game && window.TLS && TLS.comebackDone && !S.cbSent) { var q = new URLSearchParams(location.search); if (q.get('back') && q.get('page')) TLS.comebackDone(q.get('page'), +q.get('back'), (stars || 0) >= 2); }   /* a skill that came back (F5, src/V2Loop.js): the window is played */   /* a game's run ends: the server pays a new best on this level (src/V2Money.js) */
      var key = 'stbest-' + S.key, old = 0; try { old = +(localStorage.getItem(key) || 0); if (S.cents > old) localStorage.setItem(key, S.cents); } catch (e) {}
      var nb = S.cents > old && old > 0;
      S.tone([[523, .12], [659, .12], [784, .12], [1047, .4]]);
      return '<div class="st-stars">' + [1, 2, 3].map(function (i) { return '<span class="' + (i <= stars ? 'on' : '') + '" style="animation-delay:' + i * 0.25 + 's">★</span>'; }).join('') + '</div>' +
        '<p style="text-align:center;font-size:22px;margin:4px 0 14px">' + (S.noMoney ? '' : '<b>$' + (S.cents / 100).toFixed(2) + '</b> earned' + (S.rates.preview ? (S.rates.wait ? ' (saving…)' : ' (preview)') : '') + ' · ') + '<b>' + S.filled + '</b> on the ' + S.label + (nb ? ' · <span class="st-nb">New best!</span>' : '') + '</p>' + '<p class="st-cheerline" style="text-align:center;font-size:20px;margin:0 0 12px">' + S.praise((stars || 0) >= 3 ? 'mastery' : (stars || 0) >= 1 ? 'effort' : 'better', { end: true }) + '</p>' + S.dayBack();
    },
    /* the day (BLEND, PROMPT-V6 3.4): a lesson opened from the day page ends with the way back to it: "Day done" when Learn and Play are both done */
    dayBack: function () {
      var H = window.HALF && window.HALF.day, u = H && H.back(); if (!u) return '';
      var x = H.get(), done = !!(x.learn && x.play);
      return '<p class="st-dayback" style="text-align:center;margin:0 0 14px"><a class="st-go" style="display:inline-block;text-decoration:none" href="' + u + '">' + (done ? 'Day done' : 'Back to my day') + '</a></p>';
    },
    /* ---------- CHIZUK (seat CHIZUK, MONDAY START HERE section 1, 2026-12-22): real, varied praise and coaching, made once for every
       lesson and game. Five moments: a right answer, effort (a long think that came right), a retry (warm coaching on a mistake),
       getting better (a miss fixed, or right after a miss) and mastery (3 / 6 / 10 in a row, a level, the check). A lesson or game
       names what he did with right(el, { what: 'the clue' }); a line is never the same as the last one, and each moment's lines all
       come round before one comes back. Small and fast on each right answer, bigger at a milestone. It never blocks: a line goes in
       the lesson's own feedback box (pv.js) or, in a game, in a small note by his answer that takes no tap; the voice says a game's
       cheer only at a milestone and only when nothing else is being said, so it never talks over an instruction. Mute stops the
       voice and the sounds; Calm (a device that asks for less motion, ?calm=1, or GKIT.still) stops the sparks and the movement.
       STAGE.praise(moment, ctx) -> a line · STAGE.cheer(moment, ctx) shows it · STAGE.cheerLine / cheerKind: the last one. */
    LINES: {
      right: ['Yes!', "That's it!", 'You got it!', 'Nice work!', 'Exactly right!', 'Good thinking!', 'You did it right!', 'Correct!', 'You looked carefully!', 'Way to go!', 'That was smart!'],
      rightWhat: ['You found {what}!', 'Yes, {what}!', 'You got {what}!', 'You saw {what}!', 'You worked out {what}!', '{What}. Exactly!'],
      effort: ['You stuck with it!', 'You kept thinking. It worked!', 'You took your time and got it.', 'A hard one, and you did it!', 'That took real thinking!', "You didn't give up!", 'Your careful work got it right.'],
      retry: ["Let's try it this way.", 'Not yet. Here is the way.', "Let's look at it this way.", 'Good try. Here is how.', "Let's look at it together.", "Not quite. Here's the idea.", "That's okay. Let's see why.", 'Mistakes help us learn. Look here.'],
      better: ['You fixed it!', "That's it, you figured it out!", "Now you've got it!"],   /* the same question, right after a miss */
      back: ["Look how far you've come!", "You're getting stronger!", 'Better and better!', 'You learned from that one!', "You're learning this!"],   /* the next question right after a miss */
      mastery: ['{n} in a row!', '{n} in a row. Wow!', 'You really know this now!', "Look at that streak!", "You're a pro at this!", "That's real skill!"],
      masteryEnd: ['You mastered it!', 'Wonderful work today!', "You've got this skill now!", 'Be proud of that work!']
    },
    MILES: function (n) { return n === 3 || n === 6 || (n > 0 && n % 10 === 0); },
    calm: function () {
      return !!((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || /[?&]calm=1(&|$)/.test(location.search) ||
        document.documentElement.classList.contains('gk-still') || document.body.classList.contains('calm'));
    },
    bags: {}, cheerLog: [], cheerLine: '', cheerKind: '',
    /* a shuffled bag per list: every line comes round before one comes back, and never the same line twice in a row */
    pickOf: function (key, list) {
      var b = S.bags[key]; if (!b || !b.left.length || b.n !== list.length) {
        var o = list.map(function (x, i) { return i; }); for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = o[i]; o[i] = o[j]; o[j] = t; }
        if (b && o.length > 1 && o[o.length - 1] === b.last) { var t2 = o[o.length - 1]; o[o.length - 1] = o[0]; o[0] = t2; }
        b = S.bags[key] = { left: o, n: list.length, last: b ? b.last : -1 };
      }
      var k = b.left.pop(); b.last = k; return list[k];
    },
    praise: function (moment, ctx) {
      ctx = ctx || {}; var L = S.LINES, what = String(ctx.what || '').replace(/<[^>]+>/g, '').trim(), key = moment, list = L[moment] || L.right;
      if (moment === 'back') { key = 'back'; list = L.back; }
      if (moment === 'right' && what && what.split(/\s+/).length <= 4 && Math.random() < 0.6) { key = 'rightWhat'; list = L.rightWhat; }
      if (moment === 'mastery' && (ctx.end || !ctx.n || ctx.n < 3)) { key = 'masteryEnd'; list = L.masteryEnd; }
      var t = '', tries = 0; do { t = S.pickOf(key, list); tries++; } while (t === S._lastPraise && tries < 4);
      S._lastPraise = t;
      return t.replace('{n}', ctx.n || '').replace('{what}', what).replace('{What}', what.charAt(0).toUpperCase() + what.slice(1));
    },
    cheer: function (moment, ctx) {
      ctx = ctx || {}; var t = S.praise(moment, ctx);
      S.cheerLine = t; S.cheerKind = moment; S.cheerLog.push(moment + ': ' + t); if (S.cheerLog.length > 60) S.cheerLog.shift();
      if (S.game && !S.noCheer && moment !== 'retry') S.note(t, ctx.el, moment, ctx.big);   /* a game's miss is coached by its own miss line (GKIT.miss); the coaching line is in cheerLine for it */
      if (S.game && ctx.big) S.sayIdle(t);
      return t;
    },
    /* a game's cheer: a small note by his answer, gone in a moment, that never takes a tap and never sits on the question */
    note: function (t, el, moment, big) {
      var old = document.querySelector('.st-cheer'); if (old) old.remove();
      var d = document.createElement('div'); d.className = 'st-cheer ' + (moment === 'retry' ? 'coach' : 'yay') + (big ? ' big' : '') + (S.calm() ? ' still' : '');
      d.setAttribute('role', 'status'); d.textContent = t; d.style.visibility = 'hidden'; document.body.appendChild(d);
      var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null, w = d.offsetWidth || 160, h = d.offsetHeight || 40, W = innerWidth, H = innerHeight,
        cx = r ? r.left + r.width / 2 : W / 2, cands = r ? [[cx - w / 2, r.top - h - 10], [cx - w / 2, r.bottom + 10], [r.right + 10, r.top + r.height / 2 - h / 2], [r.left - w - 10, r.top + r.height / 2 - h / 2], [W / 2 - w / 2, H * 0.3], [W / 2 - w / 2, H * 0.45]] : [[W / 2 - w / 2, 70], [W / 2 - w / 2, H * 0.3]];   /* last: open space in the middle of the scene */
      /* review chizuk-rev1: the note sat on a game's instruction line. It goes only where it covers no words, button, answer card or picture
         he needs; nowhere clear: no note (the sound and sparks still cheer). If words appear under it (the next instruction), it leaves at once. */
      var pos = null; for (var i = 0; i < cands.length && !pos; i++) { var x = Math.max(6, Math.min(W - w - 6, cands[i][0])), y = Math.max(64, Math.min(H - h - 6, cands[i][1])); if (S.clear(x, y, w, h, el)) pos = [x, y]; }
      if (!pos) { d.remove(); S.noteAt = null; return; }
      d.style.left = pos[0] + 'px'; d.style.top = pos[1] + 'px'; d.style.visibility = ''; S.noteAt = pos;
      var end = Date.now() + (big ? 1500 : 1000), watch = setInterval(function () {
        if (!d.isConnected || Date.now() > end || !S.clear(pos[0], pos[1], w, h, el)) { clearInterval(watch); d.remove(); } }, 150);
    },
    /* is this box free of anything he reads or taps? (a big background, a 3D canvas or the scene's frame do not count) */
    clear: function (x, y, w, h, own) {
      if (!document.elementsFromPoint) return true; var big = innerWidth * innerHeight * 0.35;
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) {
        var px = x + w * (0.1 + 0.4 * i), py = y + h * (0.15 + 0.35 * j), es = document.elementsFromPoint(px, py);
        for (var k = 0; k < es.length; k++) { var e = es[k]; if (e.classList && e.classList.contains('st-cheer')) continue;
          if (e === document.body || e === document.documentElement || e.tagName === 'CANVAS' || e.tagName === 'MAIN') break;
          var rb = e.getBoundingClientRect(); if (rb.width * rb.height > big && e.tagName !== 'BUTTON') break;   /* a background or a panel: look no further */
          if (/^(BUTTON|A|INPUT|SELECT|TEXTAREA|IMG|SVG|VIDEO)$/i.test(e.tagName) || e.getAttribute('role') === 'button' || e.hasAttribute('data-tap') || getComputedStyle(e).cursor === 'pointer') return false;   /* an answer card drawn as a div is tappable too */
          for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return false;
          break; } }
      return true;
    },
    /* say it only when the voice is free: never cut off an instruction or a question (COORD-ROUTE-6 section 1) */
    sayIdle: function (t) {
      if (S.mute || !window.speechSynthesis) return; try { if (speechSynthesis.speaking || speechSynthesis.pending) return; } catch (e) { return; }
      if (S.speakThen) S.speakThen(t, function () {}); else S.speak(t);
    },
    /* a right answer's sound: one of four short tunes, a little higher as the streak climbs, so it is never the same sound over and over */
    cheerTone: function (n) {
      var tunes = [[[660, .1], [880, .1], [1320, .2]], [[587, .1], [784, .1], [1175, .2]], [[698, .09], [880, .09], [1047, .18]], [[523, .08], [784, .08], [1047, .08], [1319, .16]]],
        up = 1 + Math.min(n || 0, 9) * 0.025, t = S.pickOf('rightTone', tunes);
      S.tone(t.map(function (x) { return [Math.round(x[0] * up), x[1], 0.16]; }));
    },
    state: function () { return { filled: S.filled, cents: S.cents, streak: S.streak, bestStreak: S.bestStreak, firstTry: S.firstTry, items: S.items, bonuses: S.bonuses, misses: S.misses.slice(), spoken: S.lastSpoken, cheer: S.cheerLine, cheerKind: S.cheerKind, cheers: S.cheerLog.slice(-20) }; }
  };
})();
