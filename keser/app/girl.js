/* HER SIGN-IN AND HER SAVED WORK (M. Heinemann 2026-11-30: "Can the girls create their own sign-in codes? ... first name and their last name
   and what sign-in code ... so they could each choose their own").
   Talks only to the Keser part of the server (server/keser.js, the girls' own database). Her session lives in this tab only (sessionStorage),
   so a shared Chromebook does not keep her signed in for the next girl. Her code is never kept on the computer.
   window.KGIRL:
     signUp({first, last, grade, code}) · nameSignIn(first, last, code) · codeSignIn(code) (a 6-number code from her teacher) · signOut()
     on (signed in?) · me() (her first name, grade, ...) · practice(): the practice way in on look links (no records)
     step(lesson, question, right) · done(lesson): what she did in the labs, sent in small batches (the staff page shows it)
   Nothing here counts or pays anything. */
(function () {
  var API = window.KESER_API || 'https://api-q26c275eaa-uk.a.run.app';
  var S = { token: '', me: null, q: [], timer: null, n: 0 };
  try { S.token = sessionStorage.getItem('keser.girl') || ''; S.me = JSON.parse(sessionStorage.getItem('keser.me') || 'null'); } catch (e) {}
  /* SIGNED IN, OR NOTHING IS SAVED (M. Heinemann 2026-12-08: "my students' progress hasn't been being saved"). Her sign-in lives in this tab
     only and runs out after 14 hours. So: (1) a page that says <script src="girl.js" data-need-signin> sends her to the sign-in screen when she
     is not signed in (never on a look link or this computer's own test page, where the practice code works); (2) when her sign-in runs out
     mid-lesson, a bar says "Sign in again to keep saving your work", and what she did meanwhile is kept in this tab and saved once SHE signs
     back in (another girl signing in on the same tab drops it, so it never goes into the wrong girl's records). */
  var ME = document.currentScript, SIGNIN = ME && ME.src ? new URL('signin.html', ME.src).href : 'signin.html', LOST = 'keser.lost';
  function onLook() { return !window.KESER_REAL && /(^localhost$)|(^127\.)|(--pr-)/.test(location.hostname); }
  function lostGet() { try { return JSON.parse(sessionStorage.getItem(LOST) || 'null'); } catch (e) { return null; } }
  function lostSet(o) { try { if (o) sessionStorage.setItem(LOST, JSON.stringify(o)); else sessionStorage.removeItem(LOST); } catch (e) {} }
  function ranOut(steps) { var l = lostGet(); if (!l) return; l.q = l.q.concat(steps || []).slice(-500); lostSet(l); bar(); }
  function bar() { if (S.token || !lostGet()) return; if (!document.body) { addEventListener('DOMContentLoaded', bar); return; }
    if (document.getElementById('k-signbar')) return; var b = document.createElement('div'); b.id = 'k-signbar'; b.setAttribute('role', 'alert');
    b.style.cssText = 'position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:2147483001;display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center;max-width:calc(100% - 24px);padding:10px 12px 10px 18px;border-radius:18px;background:#FFF7E3;color:#2A1640;font:600 16px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 10px 28px rgba(10,0,25,.45),inset 0 0 0 1.5px #D4AA50';
    var here = location.href.split('?')[0] === SIGNIN.split('?')[0];
    b.innerHTML = '<span>Your sign-in ran out. ' + (here ? 'Sign in again to save your work.' : 'Sign in again to keep saving your work.') + '</span>' +
      (here ? '' : '<a href="' + SIGNIN + '" style="flex:none;padding:10px 18px;border-radius:999px;background:#4B2A85;color:#fff;text-decoration:none;font-weight:800;letter-spacing:.12em;text-transform:uppercase;font-size:13px">Sign in</a>');
    document.body.appendChild(b); }
  function keep() { try { if (S.token) { sessionStorage.setItem('keser.girl', S.token); sessionStorage.setItem('keser.me', JSON.stringify(S.me)); } else { sessionStorage.removeItem('keser.girl'); sessionStorage.removeItem('keser.me'); } } catch (e) {} }
  function post(fn, args) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ api: 1, keser: fn, args: args }) })
      .then(function (r) { return r.json(); }, function () { throw new Error('No connection. Try again.'); })
      .then(function (j) { if (!j || !j.ok) { var m = (j && j.error) || 'Something went wrong. Try again.'; if (/sign in again/i.test(m)) { var id = S.me && S.me.id; S.token = ''; S.me = null; keep(); if (id && !lostGet()) lostSet({ id: id, q: [] }); bar(); } throw new Error(m); } return j.result; });
  }
  function signedIn(r) { S.token = r.token; S.me = r.me; keep(); var b = document.getElementById('k-signbar'); if (b) b.remove(); return r.me; }
  /* a short id for each step, so a step sent twice is kept once */
  function sid() { S.n++; return Date.now().toString(36) + S.n.toString(36) + Math.random().toString(36).slice(2, 7); }
  /* a lesson name the server accepts (letters, numbers, dots and dashes): "Shorashim · Group 1" -> "Shorashim.Group-1" */
  function lessonId(s) { var t = String(s || '').replace(/[֑-ׇ]/g, '').replace(/\s*[·|]\s*/g, '.').replace(/[^A-Za-z0-9.\s-]/g, '').trim().replace(/\s+/g, '-').replace(/^[^A-Za-z0-9]+/, '').slice(0, 70); return t || 'Lesson'; }
  function plain(s) { var d = document.createElement('div'); d.innerHTML = String(s || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 200); }
  /* GEMS POP UP AS SHE EARNS THEM (M. Heinemann 2026-11-30: "I want the girls to be able to see the gems as they get them. They just like pop up").
     A right answer shows "+1" at once (the server pays exactly 1 gem for every new right answer); a finished lesson, the daily goal, the treasure chest
     and streaks show when the server answers ("Lesson finished! +10"). It sits above every screen, the labs included, and never covers a button for long.
     A soft sparkle sound plays with it; the sound button turns it off; "reduce motion" keeps it still. */
  var pop = null, popN = 0, popT = null, ac = null;
  function chime(big) { if (window.SND && SND.keser) { SND.gem(big); return; } try { if (localStorage.getItem('keser.sound') === '0') return; } catch (e) {}
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      (big ? [0, 4, 7, 12] : [7, 12]).forEach(function (n, i) { var t = ac.currentTime + i * 0.07, g = ac.createGain(), o = ac.createOscillator();
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(big ? 0.05 : 0.035, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
        o.type = 'sine'; o.frequency.value = 1318.5 * Math.pow(2, n / 12); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.55); }); } catch (e) {} }
  function popUp(n, label) {
    if (!document.body) return;
    if (!pop) { pop = document.createElement('div'); pop.className = 'k-gempop'; pop.setAttribute('role', 'status'); pop.setAttribute('aria-live', 'polite');
      var st = document.createElement('style'); st.textContent = '.k-gempop{position:fixed;left:50%;top:max(14px,env(safe-area-inset-top));z-index:2147483000;transform:translate(-50%,-120%);display:flex;align-items:center;gap:8px;padding:10px 18px 10px 12px;border-radius:999px;background:linear-gradient(135deg,#4B2A85,#2A1650);color:#fff;font:800 18px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 10px 28px rgba(10,0,25,.45),0 0 0 1.5px #D4AA50,0 0 22px rgba(246,227,176,.45);white-space:nowrap;pointer-events:none;opacity:0;transition:transform .35s cubic-bezier(.2,1.4,.4,1),opacity .25s}'
        + '.k-gempop.on{transform:translate(-50%,0);opacity:1}.k-gempop i{width:22px;height:22px;flex:none;clip-path:polygon(50% 0,100% 38%,50% 100%,0 38%);background:linear-gradient(135deg,#fff 0 12%,#C9A6FF 22%,#7A44AA 55%,#3A1660 100%);filter:drop-shadow(0 0 5px rgba(201,166,255,.9))}'
        + '.k-gempop b{color:#F6E3B0}.k-gempop small{font-size:14px;font-weight:700;opacity:.9}@media (max-width:420px){.k-gempop{font-size:16px;padding:8px 14px 8px 10px}.k-gempop small{font-size:12px}}@media (prefers-reduced-motion:reduce){.k-gempop{transition:opacity .2s;transform:translate(-50%,0)}}';
      document.head.appendChild(st); document.body.appendChild(pop); }
    if (label) { popN = 0; pop.innerHTML = '<i></i><small>' + label + '</small><b>+' + n + '</b>'; }
    else { popN = (pop.classList.contains('on') && !pop.dataset.big ? popN : 0) + n; pop.innerHTML = '<i></i><b>+' + popN + '</b><small>' + (popN === 1 ? 'gem' : 'gems') + '</small>'; }
    pop.dataset.big = label ? '1' : ''; void pop.offsetWidth; pop.classList.add('on'); chime(!!label); chipAdd(n);
    clearTimeout(popT); popT = setTimeout(function () { pop.classList.remove('on'); popN = 0; pop.dataset.big = ''; }, label ? 2600 : 1600);
  }
  /* A NEW BADGE OR LEVEL (the Crown & Trophy Room, M. Heinemann 2026-12-01): a bigger card under the gems, one after another; a tap opens her room */
  var aq = [], acard = null, abusy = false;
  function award(title, name, line) { aq.push([title, name, line]); if (!abusy) nextAward(); }
  function nextAward() { var a = aq.shift(); if (!a || !document.body) { abusy = false; return; } abusy = true;
    if (!acard) { acard = document.createElement('a'); acard.className = 'k-award'; acard.setAttribute('role', 'status'); acard.setAttribute('aria-live', 'polite');
      acard.href = location.pathname.indexOf('/room/') >= 0 ? '#' : (/\/(rashi|gematria|kodesh|dikduk)\//.test(location.pathname) ? '../room/' : 'room/');
      var st = document.createElement('style'); st.textContent = '.k-award{position:fixed;left:50%;top:calc(max(14px,env(safe-area-inset-top)) + 58px);z-index:2147483000;transform:translate(-50%,-30px) scale(.9);display:flex;align-items:center;gap:12px;padding:12px 20px 12px 14px;border-radius:20px;background:linear-gradient(135deg,#5D2B88,#2A1650);color:#fff;text-decoration:none;font:700 16px/1.25 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 14px 34px rgba(10,0,25,.5),0 0 0 2px #D4AA50,0 0 30px rgba(246,227,176,.55);opacity:0;pointer-events:none;transition:transform .4s cubic-bezier(.2,1.4,.4,1),opacity .3s;max-width:calc(100% - 24px)}'
        + '.k-award.on{opacity:1;transform:translate(-50%,0) scale(1);pointer-events:auto}.k-award i{width:40px;height:40px;flex:none;clip-path:polygon(28% 0,72% 0,100% 38%,50% 100%,0 38%);background:linear-gradient(135deg,#fff 0 14%,#F6E3B0 30%,#D4AA50 60%,#8A6420 100%);filter:drop-shadow(0 0 8px rgba(246,227,176,.9))}'
        + '.k-award small{display:block;color:#F6E3B0;font-size:12px;letter-spacing:.12em;text-transform:uppercase}.k-award b{display:block;font-size:20px}.k-award span{display:block;font-size:13px;font-weight:600;opacity:.85}@media (prefers-reduced-motion:reduce){.k-award{transition:opacity .2s;transform:translate(-50%,0)}}';
      document.head.appendChild(st); document.body.appendChild(acard); }
    acard.innerHTML = '<i></i><span><small>' + a[0] + '</small><b>' + String(a[1]).replace(/[&<>"]/g, '') + '</b><span>' + a[2] + '</span></span>';
    void acard.offsetWidth; acard.classList.add('on'); chime(true);
    setTimeout(function () { acard.classList.remove('on'); setTimeout(nextAward, 450); }, 3600); }
  function bonusLabel(steps, extra) { var fin = steps.some(function (x) { return x.done; }); return fin && extra >= 10 ? (extra > 10 ? 'Lesson finished, and a bonus!' : 'Lesson finished!') : 'Bonus!'; }
  function send(leaving) {
    if (!S.token || !S.q.length) return;
    var steps = S.q.splice(0, 50), body = JSON.stringify({ api: 1, keser: 'saveSteps', args: [S.token, steps] });
    if (leaving && navigator.sendBeacon) { try { navigator.sendBeacon(API, new Blob([body], { type: 'text/plain;charset=utf-8' })); } catch (e) {} return; }
    post('saveSteps', [S.token, steps]).then(function (r) { var rights = steps.filter(function (x) { return x.right && !x.done; }).length, extra = r ? (r.gems || 0) - rights : 0;
      if (extra > 0) popUp(extra, bonusLabel(steps, extra));   /* the right answers already popped up one by one */
      if (r) { (r.badges || []).forEach(function (b) { award('New badge!', b, 'Extra gems! See it in My Room'); }); if (r.level) award('New level!', r.level, 'A new jewel in your crown!'); }
      if (r && r.gems > 0) { try { dispatchEvent(new CustomEvent('keser-gems', { detail: { gems: r.gems } })); } catch (e) {} } }).catch(function (e) { if (/sign in again/i.test(e.message)) ranOut(steps.concat(S.q.splice(0))); else if (!/a lot of learning/i.test(e.message)) { S.q = steps.concat(S.q).slice(0, 500); later(); } });
    if (S.q.length) later();
  }
  function later() { clearTimeout(S.timer); S.timer = setTimeout(function () { send(false); }, 2500); }
  addEventListener('pagehide', function () { send(true); });
  /* on every page: not signed in on a page that needs it -> the sign-in screen; signed back in as the same girl -> save what she did meanwhile */
  (function () { var l = lostGet();
    if (S.token && l) { lostSet(null); if (S.me && l.id === S.me.id && l.q.length) { S.q = l.q.concat(S.q); later(); } }
    else if (!S.token && l) bar();
    if (!S.token && ME && ME.hasAttribute('data-need-signin') && !onLook()) location.replace(SIGNIN); })();
  /* HER GEMS IN EVERY GAME (M. Heinemann 2026-12-10: "make the amount of gems that you have visible in each game itself not just on the home page"):
     a small gem count in the top corner (over the crown) of Gematria, Rashi and the Kodesh labs; it never takes a tap (the buttons under it still work).
     It shows the gems she can spend, like her world page, and goes up with every gem she earns. */
  var chip = null, chipN = null, chipShown = false;
  function chipDraw() { if (!chip || chipN == null) return; chip.querySelector('b').textContent = Number(chipN).toLocaleString('en-US'); }
  function chipLoad() { if (!S.token) return; post('myGems', [S.token]).then(function (g) { if (g) { chipN = g.spend != null ? g.spend : g.gems; chipDraw(); } }, function () {}); }
  function chipWant() { return !!S.token && (ME && ME.hasAttribute('data-gems') || !!(window.CLAB && window.CLAB.open)); }
  function chipTick() { var w = chipWant(); if (w && !chip && document.body) {
      chip = document.createElement('div'); chip.className = 'k-gemchip'; chip.setAttribute('role', 'status'); chip.setAttribute('aria-label', 'My gems');
      var st = document.createElement('style'); st.textContent = '.k-gemchip{position:fixed;right:max(10px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));z-index:2147482900;pointer-events:none;display:flex;align-items:center;gap:7px;padding:7px 14px 7px 10px;border-radius:999px;background:linear-gradient(180deg,#4A2470,#2A1240);color:#fff;font:800 17px/1 system-ui,sans-serif;box-shadow:0 0 0 1.5px #D4AA50,0 6px 18px rgba(30,10,50,.35);opacity:.96}'
        + '.k-gemchip i{width:18px;height:18px;flex:none;clip-path:polygon(50% 0,100% 38%,50% 100%,0 38%);background:linear-gradient(135deg,#fff 0 12%,#C9A6FF 22%,#7A44AA 55%,#3A1660 100%)}.k-gemchip small{font-size:12px;font-weight:700;color:#F6E3B0}'
        + '.k-gemchip.bump{animation:kgc .5s ease}@keyframes kgc{40%{transform:scale(1.18)}}@media (prefers-reduced-motion:reduce){.k-gemchip.bump{animation:none}}@media (max-width:420px){.k-gemchip{font-size:15px;padding:6px 11px 6px 9px;top:max(16px,env(safe-area-inset-top))}.k-gemchip small{display:none}}';
      document.head.appendChild(st); chip.innerHTML = '<i></i><b>…</b><small>gems</small>'; document.body.appendChild(chip); }
    if (chip) chip.hidden = !w; if (w && !chipShown) chipLoad(); chipShown = w; }
  function chipAdd(n) { if (chipN == null) return; chipN += n; chipDraw(); if (chip) { chip.classList.remove('bump'); void chip.offsetWidth; chip.classList.add('bump'); } }
  addEventListener('keser-gems', function () { setTimeout(chipLoad, 300); });
  setInterval(chipTick, 700); if (document.readyState !== 'loading') chipTick(); else document.addEventListener('DOMContentLoaded', chipTick);

  window.KGIRL = {
    get on() { return !!S.token; },
    me: function () { return S.me; },
    /* M. Heinemann 2026-12-15 ("unlock on the staff page. only one switch"): her teacher opened every level in every lab for her */
    get openAll() { return !!(S.me && S.me.openAll === true); },
    /* her gems, her house and the three houses' points (the server counts every gem: keser/GEMS.md) */
    gems: function () { return S.token ? post('myGems', [S.token]) : Promise.reject(new Error('Please sign in.')); },
    /* her Crown & Trophy Room: level, days in a row, badges and trophies (the server decides all of it) */
    room: function () { return S.token ? post('myRoom', [S.token]) : Promise.reject(new Error('Please sign in.')); },
    /* her Gem Shop (M. Heinemann 2026-12-02): the server checks the price and her gems; this only asks */
    buy: function (id) { return S.token ? post('buyItem', [S.token, id]) : Promise.reject(new Error('Please sign in.')); },
    place: function (id) { return S.token ? post('placeItem', [S.token, id]) : Promise.reject(new Error('Please sign in.')); },
    signUp: function (p) { return post('signUp', [p]).then(signedIn); },
    nameSignIn: function (first, last, code) { return post('nameSignIn', [first, last, code]).then(signedIn); },
    codeSignIn: function (code) { return post('signIn', [code]).then(signedIn); },
    signOut: function () { var t = S.token; send(false); S.token = ''; S.me = null; keep(); if (t) post('signOut', [t]).catch(function () {}); },
    /* the practice code works only on a look link or this computer's own test page, never on the real site (it saves nothing) */
    practice: onLook,
    step: function (lesson, question, right) { if (!S.token) { ranOut([{ sid: sid(), lesson: lessonId(lesson), step: 'q', q: plain(question), right: !!right }]); return; } S.q.push({ sid: sid(), lesson: lessonId(lesson), step: 'q', q: plain(question), right: !!right }); if (right) popUp(1); later(); },
    popUp: popUp,
    done: function (lesson) { if (!S.token) { ranOut([{ sid: sid(), lesson: lessonId(lesson), step: 'end', done: true }]); return; } S.q.push({ sid: sid(), lesson: lessonId(lesson), step: 'end', done: true }); later(); },
    lessonId: lessonId, _queue: function () { return S.q; }
  };
  /* her teacher may turn the one switch on or off at any time (M. Heinemann 2026-12-15): each page asks once for her record, so she sees it without signing in again */
  if (S.token) post('me', [S.token]).then(function (m) { if (!m || !S.token) return; var was = !!(S.me && S.me.openAll); S.me = m; keep();
    if (!!m.openAll !== was) { try { dispatchEvent(new CustomEvent('keser-open', { detail: { open: !!m.openAll } })); } catch (e) {} } }, function () {});
})();
