/* v2/app/stage/server.js: THE SCHOOL SERVER for 2.0 lessons and games (HoS 2026-12-18, first 2.0 launch set). Money is set only by the server
   (src/V2Money.js, the 2.0 pay table and the 2.0 ledger, HoS 2026-12-20); this file only reports what he did and shows what the server paid.
   - His sign-in: from this tab's saved 2.0 session, else from the page that opened this one (the Royal Road's lesson player answers
     {tl2:'ready'} with {tl2:'hello', token, sid}; docs/world-home/LESSON-PLAYER.md). A game opened over a lesson reads what the lesson saved.
     No sign-in (a preview, the review page, a demo): nothing is sent and the jar stays a PREVIEW, as before.
   - Lessons: TLS.lesson(id, onLive) opens a sitting (v2LessonStart); TLS.answer(a, want) reports one answer the stage paid or missed
     ({n, ok, first, phase, ms}; want = the cents the stage showed for it) and, when the server answers, TLS.onAdjust(delta) corrects the jar
     by what the server paid less (an item already paid, the day cap). Sent in small batches; a refusal for time is sent again later.
   - The check: TLS.passed({ set, right, of }, want) when he passes it; the server pays the pass once per lesson (src/V2Money.js).
   - Games: TLS.gameStart(game) -> round id or null; TLS.gameSave(game, h, round) -> the server's reply (cents paid) or null. round = { level, score,
     answers: [{ ok, ms }] } (v2GameStart / v2GameSave; every 2.0 game pays a little, all games together at most the day cap).
   - When the server cannot be reached (docs/v2-all/OUTAGE.md): a lesson keeps every answer and tries again (also to open the sitting:
     a failed v2LessonStart no longer turns the sitting into a preview). Unsent answers are kept in this tab (sessionStorage 'tl2-wait'),
     so a reload or the next page sends them, each in its own sitting. Only the server's own "no" makes a preview. A game round whose
     gcSave cannot reach the server is kept the same way and sent later (the end card says nothing was paid yet). Test: v2/tests/outage.js.
   - A game on the shared stage: TLS.gameAuto(game) opens one round when the page mounts, and each STAGE.right / STAGE.wrong is sent with
     TLS.gameAnswer (in batches; the jar is corrected to what the server paid, e.g. at the day cap).
   stage.js loads this file on every lesson and game page (HoS 2026-12-20: every lesson and game pays); only a signed-in 2.0 student is paid. */
(function () {
  var API = '__V2_API_URL__', KEY = 'tl2-session';
  var on = API.indexOf('__') !== 0 && typeof fetch === 'function';
  function net(e) { e = e instanceof Error ? e : new Error(String(e)); e.net = true; throw e; }   /* could not reach the server (Wi-Fi, server down) */
  function call(fn, args) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ api: 1, fn: fn, args: args || [] }) })
      .then(function (r) { if (r.status >= 500) net('HTTP ' + r.status); return r.json().catch(net); }, net)
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'Server error'); return j.result; });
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

  /* ---------- waiting answers (kept in this tab until the server takes them) ---------- */
  var WK = 'tl2-wait', PID = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), MAXW = 10;
  function wRead() { try { var a = JSON.parse(sessionStorage.getItem(WK) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function wWrite(a) { try { if (a.length) sessionStorage.setItem(WK, JSON.stringify(a.slice(-MAXW))); else sessionStorage.removeItem(WK); } catch (e) {} }
  function wPut(e) { var a = wRead().filter(function (x) { return x.k !== e.k; }); if (e.a.length) { e.p = PID; e.beat = Date.now(); e.gone = false; a.push(e); } wWrite(a); }
  setInterval(function () { var a = wRead(), now = Date.now(), ch = false; a.forEach(function (x) { if (x.p === PID) { x.beat = now; ch = true; } }); if (ch) wWrite(a); }, 20000);
  window.addEventListener('pagehide', function () { var a = wRead(); a.forEach(function (x) { if (x.p === PID) x.gone = true; }); wWrite(a); });
  function later(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  /* answers a page left behind (a reload, the next page, a closed lesson): this page sends them, one sitting at a time */
  function adopt() {
    if (!on) return;
    var a = wRead(), now = Date.now(), mine = [];
    a.forEach(function (x) { if (x.p !== PID && (x.gone || now - (x.beat || 0) > 60000)) { x.p = PID; x.gone = false; x.beat = now; mine.push(x); } });
    if (!mine.length) return; wWrite(a);
    (function next() { var e = mine.shift(); if (e) send(e, 2000).then(next); })();
  }
  function send(e, wait) {
    if (e.game) return call('v2GameSave', [e.token, e.sid, e.game, e.round]).then(function () { e.a = []; wPut(e); },   /* a game round: sent once it arrives (paid or not) */
      function (er) { if (!er || !er.net) { e.a = []; wPut(e); return; } return later(Math.min(60000, wait)).then(function () { return send(e, wait * 2); }); });
    if (!e.a.length) { wPut(e); return Promise.resolve(); }
    var go = e.rid ? Promise.resolve({ ok: true, id: e.rid }) : call('v2LessonStart', [e.token, e.sid, e.lesson]);
    return go.then(function (r) {
      if (!r || !r.ok || !r.id || /^look/.test(r.id)) { e.a = []; wPut(e); return; }   /* the server's no: nothing to keep */
      if (!e.rid) { e.rid = r.id; wPut(e); }
      var batch = e.a.slice(0, 20), chk = batch.filter(function (x) { return x && x.check; })[0];
      return call('v2LessonSave', [e.token, e.sid, e.lesson, { id: e.rid, answers: batch.filter(function (x) { return x && !x.check; }), check: chk ? chk.check : undefined }]).then(function (r) {
        if (r && r.ok) { e.a = e.a.slice(batch.length); wPut(e); return send(e, 2000); }
        if (r && r.why === 'time') return later(Math.min(60000, wait)).then(function () { return send(e, wait * 2); });
        if (r && r.why === 'round' && !e.again) { e.again = 1; e.rid = null; wPut(e); return send(e, 2000); }   /* the sitting ran out (3 hours): one new sitting */
        e.a = []; wPut(e);
      });
    }).catch(function (er) { return later(Math.min(60000, wait)).then(function () { return send(e, wait * 2); }); });
  }

  /* ---------- lessons ---------- */
  var L = { id: null, rid: null, s: null, live: false, q: [], fly: [], busy: false, wait: 0, dead: false, k: PID + ':L' };
  function keep() { if (L.s && !L.dead) wPut({ k: L.k, lesson: L.id, rid: L.rid, token: L.s.token, sid: L.s.sid, a: L.fly.concat(L.q).map(function (x) { return x.c ? { check: x.c } : x.a; }) }); }
  function flush() {
    if (!L.live || L.busy || L.dead || !L.q.length) return;
    var batch = L.q.splice(0, 20), want = batch.reduce(function (t, x) { return t + x.want; }, 0);
    L.busy = true; L.fly = batch;
    var chk = batch.filter(function (x) { return x.c; })[0];   /* the check, passed: paid as a whole (src/V2Money.js) */
    call('v2LessonSave', [L.s.token, L.s.sid, L.id, { id: L.rid, answers: batch.filter(function (x) { return !x.c; }).map(function (x) { return x.a; }), check: chk ? chk.c : undefined }]).then(function (r) {
      L.busy = false; L.fly = [];
      if (r && r.ok) { L.wait = 0; keep(); if (r.cents !== want && TLS.onAdjust) TLS.onAdjust(r.cents - want); return flush(); }
      if (r && r.why === 'time') { L.q = batch.concat(L.q); L.wait = Math.min(60000, Math.max(4000, (L.wait || 2000) * 2)); setTimeout(flush, L.wait); return; }   /* faster than the server allows yet: send again later */
      L.dead = true; var all = want + L.q.reduce(function (t, x) { return t + x.want; }, 0); L.q = []; wPut({ k: L.k, a: [] }); if (all && TLS.onAdjust) TLS.onAdjust(-all);   /* the sitting is closed: nothing more is paid */
    }).catch(function (e) { L.busy = false; L.fly = []; L.q = batch.concat(L.q);
      if (e && !e.net) { var all = L.q.reduce(function (t, x) { return t + x.want; }, 0); L.dead = true; L.q = []; wPut({ k: L.k, a: [] }); if (all && TLS.onAdjust) TLS.onAdjust(-all); return; }   /* the server said no (signed out, a mistake): closed, not tried again forever */
      L.wait = Math.min(60000, (L.wait || 2000) * 2); setTimeout(flush, L.wait); });
  }
  function open(wait) {   /* open the sitting; if the server cannot be reached, keep his answers and try again */
    call('v2LessonStart', [L.s.token, L.s.sid, L.id]).then(function (r) {
      if (!r || !r.ok || !r.id || /^look/.test(r.id)) { L.q = []; L.dead = true; wPut({ k: L.k, a: [] }); if (L.onWait) L.onWait(false); return; }   /* not a student, or a lesson that does not pay: preview */
      if (r && r.nopay) try { document.body.classList.add('st-nomoney'); } catch (e0) {}   /* no-money setting (default): received and saved, no jar */ 
      L.rid = r.id; L.live = true; keep(); if (L.onLive) L.onLive(); flush();
    }).catch(function (e) { if (!e || !e.net) { L.q = []; L.dead = true; wPut({ k: L.k, a: [] }); if (L.onWait) L.onWait(false); return; } setTimeout(function () { open(Math.min(60000, wait * 2)); }, wait); });
  }
  /* a game's round, in the shape the 2.0 pay table reads (src/V2Money.js v2GameSave): each answer { n, ok, ms }; level; score = right answers */
  function gRound(id, r) {
    r = r || {}; var a = Array.isArray(r.answers) ? r.answers : [];
    return { id: id, level: String(r.level || r.lv || ''), score: Math.max(0, Math.floor(Number(r.score) || 0)),
      answers: a.slice(0, 80).map(function (x, i) { return { n: i, ok: x === 1 || x === true || !!(x && x.ok === true), ms: Math.max(0, Math.round(Number(x && x.ms) || 0)) }; }) };
  }
  /* the shared stage's game round (TLS.gameAuto / gameAnswer) */
  var G = { game: '', id: null, s: null, q: [], n: 0, busy: false, dead: false, wait: 0, t: null };
  function gDie() { G.dead = true; var all = G.q.reduce(function (t, x) { return t + x.want; }, 0); G.q = []; if (all && TLS.onAdjust) TLS.onAdjust(-all); }   /* no round: take back what the jar showed */
  function gFlush() {
    if (!G.id || G.busy || G.dead || !G.q.length) return;
    var cut = 0; while (cut < G.q.length && cut < 20 && !G.q[cut].end) cut++; if (cut < G.q.length && G.q[cut].end) cut++;   /* a batch ends at the end of a run */
    var batch = G.q.splice(0, cut), want = batch.reduce(function (t, x) { return t + x.want; }, 0), end = batch.filter(function (x) { return x.end; })[0]; G.busy = true;
    var round = { id: G.id, answers: batch.filter(function (x) { return x.a; }).map(function (x) { return x.a; }) }; if (end) { round.level = end.end.level; round.score = end.end.score; }
    call('v2GameSave', [G.s.token, G.s.sid, G.game, round]).then(function (r) {
      G.busy = false;
      if (r && r.ok) { G.wait = 0; if (r.cents !== want && TLS.onAdjust) TLS.onAdjust(r.cents - want); return gFlush(); }
      if (r && r.why === 'time') { G.q = batch.concat(G.q); G.wait = Math.min(60000, Math.max(4000, (G.wait || 2000) * 2)); setTimeout(gFlush, G.wait); return; }
      G.dead = true; var all = want + G.q.reduce(function (t, x) { return t + x.want; }, 0); G.q = []; if (all && TLS.onAdjust) TLS.onAdjust(-all);   /* the round is closed: nothing more is paid */
    }).catch(function (e) { G.busy = false; G.q = batch.concat(G.q);
      if (e && !e.net) return gDie();   /* the server said no (signed out, a mistake): closed, not tried again forever */
      G.wait = Math.min(60000, (G.wait || 2000) * 2); setTimeout(gFlush, G.wait); });   /* the server cannot be reached: try again later */
  }
  var TLS = window.TLS = {
    live: function () { return L.live; },
    session: session,
    lesson: function (id, onLive, onWait) {   /* onWait(true): a student is signed in and his answers wait for the server; onWait(false): a preview after all */
      if (L.id) return; L.id = String(id || ''); L.onLive = onLive; L.onWait = onWait;
      session().then(function (s) {
        if (!s) { L.q = []; L.dead = true; return; }
        L.s = s; keep(); if (L.onWait) L.onWait(true); open(2000);
      }).catch(function () { L.q = []; L.dead = true; });
    },
    answer: function (a, want) { if (!L.id || L.dead) return; L.q.push({ a: a, want: want || 0 }); if (L.q.length > 80) L.q.shift(); keep(); flush(); },
    passed: function (c, want) { if (!L.id || L.dead) return; L.q.push({ c: { set: c.set, right: c.right, of: c.of }, want: want || 0 }); keep(); flush(); },   /* he passed the check: c = { set:'A'|'B'|'C', right, of } */
    onAdjust: null,
    /* the loop's teacher side (src/V2Loop.js, no money): kind 'back' (a game sent him back to the teaching) or 'stuck' (the check not passed
       after the teaching again); his teacher sees it under "Needs me now". Sent once, tried once more if the server cannot be reached. */
    comebackDone: function (page, win, right) {   /* F5: he played a skill that came back (src/V2Loop.js v2ComebackDone) */
      session().then(function (s) { if (s) call('v2ComebackDone', [s.token, s.sid, String(page || ''), Number(win) || 0, !!right]).catch(function () {}); }).catch(function () {});
    },
    note: function (kind, o) {
      o = o || {}; var page = location.pathname, ev = { kind: String(kind || ''), skill: String(o.skill || ''), what: String(o.what || '') };
      session().then(function (s) {
        if (!s) return;
        var go = function (again) { call('v2LoopNote', [s.token, s.sid, page, ev]).catch(function (e) { if (e && e.net && !again) setTimeout(function () { go(true); }, 30000); }); };
        go(false);
      }).catch(function () {});
    },

    /* ---------- games ---------- */
    /* a game page on the shared stage (stage.js): every right or wrong answer goes to one server round, sent in small batches. A game that
       opens its own rounds (TLS.gameStart, e.g. The Builders' Yard) is left alone. */
    gameAuto: function (game, onLive) {
      if (G.game) return; G.game = String(game || '');
      session().then(function (s) { if (!s || TLS.manual) { G.dead = true; return; } G.s = s;
        return call('v2GameStart', [s.token, s.sid, G.game]).then(function (r) {
          if (!r || !r.ok || !r.id || /^look/.test(r.id)) { gDie(); return; }
          if (r && r.nopay) try { document.body.classList.add('st-nomoney'); } catch (e0) {}   /* no-money setting (default): received and saved, no jar */ 
          G.id = r.id; if (onLive) onLive(); gFlush();
        }); }).catch(function () { gDie(); });
    },
    gameAnswer: function (ok, ms, want) {
      if (!G.game || G.dead || TLS.manual) return;
      G.q.push({ a: { n: G.n++, ok: !!ok, ms: Math.max(0, Math.round(ms || 0)) }, want: want || 0 }); if (G.q.length > 80) { var o = G.q.shift(); if (o.want && TLS.onAdjust) TLS.onAdjust(-o.want); }
      clearTimeout(G.t); if (G.q.length >= 10) gFlush(); else G.t = setTimeout(gFlush, 4000);
    },
    gameEnd: function (level, score) {   /* the end of a run (STAGE.finish): his score on that level; a new best pays a little */
      if (!G.game || G.dead || TLS.manual) return;
      G.q.push({ end: { level: String(level || '').replace(/[^A-Za-z0-9_.-]/g, '').slice(0, 40), score: Math.max(0, Math.floor(score || 0)) }, want: 0 }); clearTimeout(G.t); gFlush();
    },
    gameStart: function (game) {
      TLS.manual = true;
      return session().then(function (s) {
        if (!s) return null;
        return call('v2GameStart', [s.token, s.sid, game]).then(function (r) { if (r && r.nopay) try { document.body.classList.add('st-nomoney'); } catch (e0) {}   /* no-money setting (default): received and saved, no jar */ return r && r.ok && r.id && !/^look/.test(r.id) ? { id: r.id, s: s } : null; });
      }).catch(function () { return null; });
    },
    gameSave: function (game, h, round) {
      if (!h || !h.id) return Promise.resolve(null);
      round = gRound(h.id, round);
      return call('v2GameSave', [h.s.token, h.s.sid, game, round]).then(function (r) { return r && r.ok ? r : null; }).catch(function (er) {
        if (er && er.net) { var e = { k: PID + ':g:' + h.id, game: game, token: h.s.token, sid: h.s.sid, round: round, a: [1] }; wPut(e); later(4000).then(function () { return send(e, 8000); }); }   /* the server cannot be reached: keep the round, send it later */
        return null;
      });
    }
  };
  setTimeout(adopt, 0);
})();
