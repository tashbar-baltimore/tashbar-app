/* v2/app/arena/room.js: THE SHARED ROOM INTERFACE every Arena game uses (seat ARENA-RACE, 2026-12-23). PRIVATE PROOF, NOT LINKED.
   A game joins a room through this one door; there is no second engine and no game-specific room. The room (v2/arena/relay.js in the
   proof, the school server later) keeps the clock, the order of questions, the judge and the score.

     const room = ARENAROOM.open(code)                          the room by its private code (no public list, no chat)
     await room.join(seat) / await room.rejoin()                 take a free test seat / come back to my seat (token kept on this device)
     room.on(fn)                                                 fn(snapshot) 5 times a second: state, start time, seats, scores, standings
     room.now()                                                  the room's clock (ms), so every page starts on the same moment
     room.pos({ s, off, y, fin })                                where I am on the course (sent 5 times a second by the game)
     await room.answer({ qn, v, inRing, deliberate })           my answer to question qn: the ROOM judges it and returns { entry, score }
     room.log                                                    my judged answers so far (restored on a reconnect)

   A game adapter needs only: a course position (s, off, y), a question number, and the value he flew/tapped through. */
(function () {
  'use strict';
  const BASE = '/arena-api/';
  const post = (call, o) => fetch(BASE + call, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) })
    .then((r) => r.json().then((j) => (r.ok ? j : Promise.reject(Object.assign(new Error(j.err || r.status), { status: r.status, body: j })))));
  function open(code) {
    code = String(code || '').toUpperCase();
    const KEY = 'arena-seat-' + code, fns = [];
    const R = { code, token: null, seat: null, log: [], me: null, snap: null, skew: 0, online: false,
      on(fn) { fns.push(fn); if (R.snap) fn(R.snap); },
      now() { return Date.now() + R.skew; },
      async join(seat) { const j = await post('join', { code, seat }); return took(j); },
      async rejoin() { let t = null; try { t = localStorage.getItem(KEY); } catch (e) {} if (!t) return null;
        try { const j = took(await post('join', { code, token: t })); await R.flush(); return j; } catch (e) { if (e.status === 404 || e.status === 409) try { localStorage.removeItem(KEY); } catch (x) {} return null; } },
      pos(p) { if (!R.token) return; const now = performance.now(); if (now - (R._posT || 0) < (p.fin ? 500 : 190)) return; R._posT = now;
        post('pos', { code, token: R.token, s: p.s, off: p.off, y: p.y, fin: !!p.fin, paused: !!p.paused }).then((j) => { R.online = true; if (j.fin != null && R.me) R.me.fin = j.fin; }).catch(() => { R.online = false; }); },
      async answer(a) {   /* kept until the room has it: written on this computer first (a page that closes still sends it when it comes back), a dropped line retries; the room answers the same qn once */
        out(a.qn, a);
        for (let i = 0; ; i++) {
          try { const j = await post('answer', { code, token: R.token, ...a }); out(a.qn, null); if (!j.again || !R.log[a.qn]) R.log[a.qn] = j.entry; R.score = j.score; return j; }
          catch (e) { if (e.status === 409 && e.body && e.body.log) { R.log = e.body.log; return { entry: R.log[a.qn] || null, resync: true }; } if (e.status && e.status !== 502 && e.status !== 503) throw e; await new Promise((ok) => setTimeout(ok, Math.min(4000, 300 * (i + 1)))); } } } };
    /* the outbox: answers not yet in the room, by question number, kept on this computer */
    const OK = 'arena-out-' + code, outRead = () => { try { return JSON.parse(localStorage.getItem(OK) || '{}'); } catch (e) { return {}; } };
    function out(qn, a) { const o = outRead(); if (a) o[qn] = a; else delete o[qn]; try { localStorage.setItem(OK, JSON.stringify(o)); } catch (e) {} }
    R.flush = async () => { const o = outRead(), qs = Object.keys(o).map(Number).sort((x, y) => x - y); R.flushed = 0;
      for (const qn of qs) { if (qn < R.log.length) { out(qn, null); continue; } try { const j = await post('answer', { code, token: R.token, ...o[qn] }); R.log[qn] = j.entry; out(qn, null); R.flushed++; } catch (e) { if (e.status === 409) out(qn, null); break; } } };
    R.power = (kind) => post('power', { code, token: R.token, kind });
    R.turbo = () => post('turbo', { code, token: R.token });
    function took(j) { R.token = j.token; R.seat = j.seat; R.log = j.log || []; R.me = j.me; R.skew = j.now - Date.now(); try { localStorage.setItem(KEY, j.token); } catch (e) {} listen(); got(j); return j; }
    function got(s) { R.snap = s; R.skew = R.skew * 0.8 + (s.now - Date.now()) * 0.2; fns.forEach((f) => { try { f(s); } catch (e) { console.error(e); } }); }
    let es = null;
    function listen() { if (es) es.close(); es = new EventSource(BASE + 'events?code=' + code + '&token=' + R.token);
      es.onmessage = (e) => { R.online = true; got(JSON.parse(e.data)); };
      es.onerror = () => { R.online = false; };   /* EventSource reconnects by itself; the next snapshot puts everything back */ }
    R.watch = (key) => { es = new EventSource(BASE + 'events?code=' + code + '&key=' + key); es.onmessage = (e) => got(JSON.parse(e.data)); };   /* the teacher's view */
    return R;
  }
  window.ARENAROOM = { open, post };
})();
