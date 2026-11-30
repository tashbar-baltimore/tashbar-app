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
  function send(leaving) {
    if (!S.token || !S.q.length) return;
    var steps = S.q.splice(0, 50), body = JSON.stringify({ api: 1, keser: 'saveSteps', args: [S.token, steps] });
    if (leaving && navigator.sendBeacon) { try { navigator.sendBeacon(API, new Blob([body], { type: 'text/plain;charset=utf-8' })); } catch (e) {} return; }
    post('saveSteps', [S.token, steps]).then(function (r) { if (r && r.gems > 0) { try { dispatchEvent(new CustomEvent('keser-gems', { detail: { gems: r.gems } })); } catch (e) {} } }).catch(function (e) { if (!/sign in again/i.test(e.message) && !/a lot of learning/i.test(e.message)) { S.q = steps.concat(S.q).slice(0, 500); later(); } });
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
    step: function (lesson, question, right) { if (!S.token) return; S.q.push({ sid: sid(), lesson: lessonId(lesson), step: 'q', q: plain(question), right: !!right }); later(); },
    done: function (lesson) { if (!S.token) return; S.q.push({ sid: sid(), lesson: lessonId(lesson), step: 'end', done: true }); later(); },
    lessonId: lessonId, _queue: function () { return S.q; }
  };
})();
