/* v2/app/stage/server.js: THE SCHOOL SERVER for 2.0 lessons and games (HoS 2026-12-18, first 2.0 launch set). Money is set only by the server
   (src/V2Lessons.js for lessons, src/GameCore.js for games); this file only reports what he did and shows what the server paid.
   - His sign-in: from this tab's saved 2.0 session, else from the page that opened this one (the Royal Road's lesson player answers
     {tl2:'ready'} with {tl2:'hello', token, sid}; docs/world-home/LESSON-PLAYER.md). A game opened over a lesson reads what the lesson saved.
     No sign-in (a preview, the review page, a demo): nothing is sent and the jar stays a PREVIEW, as before.
   - Lessons: TLS.lesson(id, onLive) opens a sitting (v2LessonStart); TLS.answer(a, want) reports one answer the stage paid or missed
     ({n, ok, first, phase, ms}; want = the cents the stage showed for it) and, when the server answers, TLS.onAdjust(delta) corrects the jar
     by what the server paid less (an item already paid, the day cap). Sent in small batches; a refusal for time is sent again later.
   - Games: TLS.gameStart(game) -> round id or null; TLS.gameSave(game, round) -> the server's reply (cents paid) or null.
   Only pages that load this file talk to the server: the lessons on lessons/LESSONS.json and their game halves. */
(function () {
  var API = '__V2_API_URL__', KEY = 'tl2-session';
  var on = API.indexOf('__') !== 0 && typeof fetch === 'function';
  function call(fn, args) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ api: 1, fn: fn, args: args || [] }) })
      .then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'Server error'); return j.result; });
  }
  function stored() {
    var keys = [KEY, 'v2-session'];
    for (var i = 0; i < keys.length; i++) { try { var s = JSON.parse(sessionStorage.getItem(keys[i]) || 'null'); if (s && s.token && s.sid) return { token: s.token, sid: s.sid }; } catch (e) {} }
    return null;
  }
  var sessP = null;
  function session() {
    if (sessP) return sessP;
    sessP = new Promise(function (done) {
      if (!on) return done(null);
      var s = stored(); if (s) return done(s);
      if (window.parent === window) return done(null);
      var t = setTimeout(function () { window.removeEventListener('message', hear); done(stored()); }, 2500);
      function hear(e) {
        if (e.source !== window.parent || e.origin !== location.origin) return;
        var d = e.data || {}; if (d.tl2 !== 'hello') return;
        clearTimeout(t); window.removeEventListener('message', hear);
        if (d.token && d.sid) { var x = { token: String(d.token), sid: String(d.sid) }; try { sessionStorage.setItem(KEY, JSON.stringify(x)); } catch (er) {} done(x); }
        else done(null);
      }
      window.addEventListener('message', hear);
      try { window.parent.postMessage({ tl2: 'ready' }, location.origin); } catch (er) { clearTimeout(t); done(null); }
    });
    return sessP;
  }

  /* ---------- lessons ---------- */
  var L = { id: null, rid: null, s: null, live: false, q: [], busy: false, wait: 0, dead: false };
  function flush() {
    if (!L.live || L.busy || L.dead || !L.q.length) return;
    var batch = L.q.splice(0, 20), want = batch.reduce(function (t, x) { return t + x.want; }, 0);
    L.busy = true;
    call('v2LessonSave', [L.s.token, L.s.sid, L.id, { id: L.rid, answers: batch.map(function (x) { return x.a; }) }]).then(function (r) {
      L.busy = false;
      if (r && r.ok) { L.wait = 0; if (r.cents !== want && TLS.onAdjust) TLS.onAdjust(r.cents - want); return flush(); }
      if (r && r.why === 'time') { L.q = batch.concat(L.q); setTimeout(flush, 4000); return; }   /* faster than the server allows yet: send again soon */
      L.dead = true; var all = want + L.q.reduce(function (t, x) { return t + x.want; }, 0); L.q = []; if (all && TLS.onAdjust) TLS.onAdjust(-all);   /* the sitting is closed: nothing more is paid */
    }).catch(function () { L.busy = false; L.q = batch.concat(L.q); L.wait = Math.min(60000, (L.wait || 2000) * 2); setTimeout(flush, L.wait); });
  }
  var TLS = window.TLS = {
    live: function () { return L.live; },
    session: session,
    lesson: function (id, onLive) {
      if (L.id) return; L.id = String(id || '');
      session().then(function (s) {
        if (!s) { L.q = []; L.dead = true; return; }
        return call('v2LessonStart', [s.token, s.sid, L.id]).then(function (r) {
          if (!r || !r.ok || !r.id || /^look/.test(r.id)) { L.q = []; L.dead = true; return; }   /* not a boy, or a lesson that does not pay: preview */
          L.s = s; L.rid = r.id; L.live = true; if (onLive) onLive(); flush();
        });
      }).catch(function () { L.q = []; L.dead = true; });
    },
    answer: function (a, want) { if (!L.id || L.dead) return; L.q.push({ a: a, want: want || 0 }); if (L.q.length > 80) L.q.shift(); flush(); },
    onAdjust: null,

    /* ---------- games ---------- */
    gameStart: function (game) {
      return session().then(function (s) {
        if (!s) return null;
        return call('gcStart', [s.token, s.sid, game]).then(function (r) { return r && r.ok && r.id && !/^look/.test(r.id) ? { id: r.id, s: s } : null; });
      }).catch(function () { return null; });
    },
    gameSave: function (game, h, round) {
      if (!h || !h.id) return Promise.resolve(null);
      round.id = h.id;
      return call('gcSave', [h.s.token, h.s.sid, game, round]).then(function (r) { return r && r.ok ? r : null; }).catch(function () { return null; });
    }
  };
})();
