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
  function keep() { try { if (S.token) { sessionStorage.setItem('keser.girl', S.token); sessionStorage.setItem('keser.me', JSON.stringify(S.me)); } else { sessionStorage.removeItem('keser.girl'); sessionStorage.removeItem('keser.me'); } } catch (e) {} }
  function post(fn, args) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ api: 1, keser: fn, args: args }) })
      .then(function (r) { return r.json(); }, function () { throw new Error('No connection. Try again.'); })
      .then(function (j) { if (!j || !j.ok) { var m = (j && j.error) || 'Something went wrong. Try again.'; if (/sign in again/i.test(m)) { S.token = ''; S.me = null; keep(); } throw new Error(m); } return j.result; });
  }
  function signedIn(r) { S.token = r.token; S.me = r.me; keep(); return r.me; }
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
  function chime(big) { try { if (localStorage.getItem('keser.sound') === '0') return; } catch (e) {}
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
    pop.dataset.big = label ? '1' : ''; void pop.offsetWidth; pop.classList.add('on'); chime(!!label);
    clearTimeout(popT); popT = setTimeout(function () { pop.classList.remove('on'); popN = 0; pop.dataset.big = ''; }, label ? 2600 : 1600);
  }
  function bonusLabel(steps, extra) { var fin = steps.some(function (x) { return x.done; }); return fin && extra >= 10 ? (extra > 10 ? 'Lesson finished, and a bonus!' : 'Lesson finished!') : 'Bonus!'; }
  function send(leaving) {
    if (!S.token || !S.q.length) return;
    var steps = S.q.splice(0, 50), body = JSON.stringify({ api: 1, keser: 'saveSteps', args: [S.token, steps] });
    if (leaving && navigator.sendBeacon) { try { navigator.sendBeacon(API, new Blob([body], { type: 'text/plain;charset=utf-8' })); } catch (e) {} return; }
    post('saveSteps', [S.token, steps]).then(function (r) { var rights = steps.filter(function (x) { return x.right && !x.done; }).length, extra = r ? (r.gems || 0) - rights : 0;
      if (extra > 0) popUp(extra, bonusLabel(steps, extra));   /* the right answers already popped up one by one */
      if (r && r.gems > 0) { try { dispatchEvent(new CustomEvent('keser-gems', { detail: { gems: r.gems } })); } catch (e) {} } }).catch(function (e) { if (!/sign in again/i.test(e.message) && !/a lot of learning/i.test(e.message)) { S.q = steps.concat(S.q).slice(0, 500); later(); } });
    if (S.q.length) later();
  }
  function later() { clearTimeout(S.timer); S.timer = setTimeout(function () { send(false); }, 2500); }
  addEventListener('pagehide', function () { send(true); });
  window.KGIRL = {
    get on() { return !!S.token; },
    me: function () { return S.me; },
    /* her gems, her house and the three houses' points (the server counts every gem: keser/GEMS.md) */
    gems: function () { return S.token ? post('myGems', [S.token]) : Promise.reject(new Error('Please sign in.')); },
    signUp: function (p) { return post('signUp', [p]).then(signedIn); },
    nameSignIn: function (first, last, code) { return post('nameSignIn', [first, last, code]).then(signedIn); },
    codeSignIn: function (code) { return post('signIn', [code]).then(signedIn); },
    signOut: function () { var t = S.token; send(false); S.token = ''; S.me = null; keep(); if (t) post('signOut', [t]).catch(function () {}); },
    /* the practice code works only on a look link or this computer's own test page, never on the real site (it saves nothing) */
    practice: function () { return /(^localhost$)|(^127\.)|(--pr-)/.test(location.hostname); },
    step: function (lesson, question, right) { if (!S.token) return; S.q.push({ sid: sid(), lesson: lessonId(lesson), step: 'q', q: plain(question), right: !!right }); if (right) popUp(1); later(); },
    popUp: popUp,
    done: function (lesson) { if (!S.token) return; S.q.push({ sid: sid(), lesson: lessonId(lesson), step: 'end', done: true }); later(); },
    lessonId: lessonId, _queue: function () { return S.q; }
  };
})();
