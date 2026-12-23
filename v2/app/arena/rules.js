/* v2/app/arena/rules.js: THE ARENA ROOM'S RULES, one copy for the room server and every game page (seat ARENA-RACE, 2026-12-23).
   PRIVATE PROOF, NOT LINKED. Meir (via COORD, 2026-12-23): a skill-first Arena; a teacher makes a room, 2 to 4 test players race the
   SAME skill at the SAME difficulty; the room keeps the score, never the page. Quiz Showdown (games/quiz-show) is not touched.

   One question order per room: the room's seed shuffles the skill's facts once, so every player gets the same new facts in the same
   order and the same three answers for them. A fact he misses comes back 3 questions later (his own list, as in the Hover Run).
   The judge of the skill's bank (CARTBANK.judge for the times levels) is the only rule for right or wrong, here and on the server.

   An answer counts only when it was DELIBERATE (no passive credit, no guessing by drifting):
     - he flew THROUGH a ring (inside its drawn circle, side and height), and
     - he steered, climbed or dove while that question was open.
   Anything else is "no answer": no credit, not a wrong answer, the fact comes back.

   Works in a page (window.ARENARULES) and in Node (module.exports). Needs the bank only through the B argument. */
(function (root) {
  'use strict';
  function hash(s) { var h = 2166136261 >>> 0; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
  function rng(seed) { var a = hash(seed); return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function order(seed, count) { var r = rng(seed + ':order'), o = []; for (var i = 0; i < count; i++) o.push(i);
    for (var j = o.length - 1; j > 0; j--) { var k = (r() * (j + 1)) | 0, t = o[j]; o[j] = o[k]; o[k] = t; } return o; }
  /* which fact is his question number qn, from the room seed and his own answers so far (log: [{ fi, res }], res 'right'|'wrong'|'none') */
  function factAt(seed, count, log) {
    var queue = order(seed, count), back = [], fi = null, re = false;
    for (var qn = 0; qn <= log.length; qn++) {
      var due = -1; for (var d = 0; d < back.length; d++) if (back[d].at <= qn) { due = d; break; }
      if (due >= 0) { fi = back.splice(due, 1)[0].fi; re = true; } else { fi = queue.length ? queue.shift() : order(seed + ':more', count)[qn % count]; re = false; }
      if (qn < log.length && log[qn].res !== 'right') back.push({ fi: fi, at: qn + 3 });   /* a miss or no answer: back 3 questions later */
    }
    return { fi: fi, re: re };
  }
  /* question qn for this player: the fact, its card and the same three answers for every player who meets it at the same number */
  function question(B, lv, seed, log) {
    var L = B.level(lv), f = factAt(seed, L.count, log), it = B.item(lv, f.fi);
    var row = B.row(lv, f.fi, 2, 1, rng(seed + ':row:' + f.fi + ':' + (f.re ? 'again' + log.length : 'new'))).slice(0, 3);
    return { qn: log.length, fi: f.fi, re: f.re, a: it.a, b: it.b, card: it.a + ' \u00d7 ' + it.b,
      items: row.map(function (x) { return { v: x.v, why: x.why || '' }; }) };
  }
  /* judge one answer (the room does this; the page only shows it): v the value of the ring he flew through, or null */
  function judge(B, lv, seed, log, ans) {
    var q = question(B, lv, seed, log), res = 'none', right = null;
    var j = B.judge(lv, q.fi, q.items[0].v); q.items.forEach(function (x) { if (B.judge(lv, q.fi, x.v).ok) right = x.v; });
    if (ans && ans.deliberate && ans.inRing && ans.v != null && q.items.some(function (x) { return String(x.v) === String(ans.v); })) res = B.judge(lv, q.fi, ans.v).ok ? 'right' : 'wrong';
    return { qn: q.qn, fi: q.fi, re: q.re, v: ans && ans.v != null ? String(ans.v) : null, res: res, right: right != null ? right : (j && j.right) };
  }
  /* the score the room shows: right answers, first-try right, wrong, no answer, and accuracy of the answers he gave */
  function score(log) {
    var s = { right: 0, first: 0, wrong: 0, none: 0, asked: log.length };
    log.forEach(function (e) { s[e.res]++; if (e.res === 'right' && !e.re) s.first++; });
    var given = s.right + s.wrong; s.acc = given ? Math.round(100 * s.right / given) : 0; return s;
  }
  /* THE PLACE (COORD's ARENA-PROTOCOL, 2026-12-23): progress is right answers the room checked, never distance. More right answers first;
     the same number: the one who got his last right answer sooner; then the finish time. An idle pilot who flies to the end stays last. */
  function lastRight(log) { var t = Infinity; log.forEach(function (e) { if (e.res === 'right') t = e.t; }); return t; }
  function standings(players) {
    return players.slice().sort(function (a, b) {
      var ra = score(a.log).right, rb = score(b.log).right; if (ra !== rb) return rb - ra;
      var ta = lastRight(a.log), tb = lastRight(b.log); if (ta !== tb) return ta - tb;
      if (a.fin != null && b.fin != null) return a.fin - b.fin; if (a.fin != null) return -1; if (b.fin != null) return 1; return 0; });
  }
  /* ABILITIES (HoS 2:38 PM ET via COORD; numbers from ARENA-PROTOCOL.md): earned only by 3 unaided right answers in a row (a first-try
     right; a fact that came back does not count), never bought or random; he holds one at a time; 20 s between uses; a pilot is hit at
     most once in 15 s; a shield blocks one; an effect is a short slow-down (1.5 s) that lands only the moment his answer is in, so it
     never meets a question he is thinking about. Nothing here touches a score, an answer or mastery. Same for every pilot. */
  /* TURBO (COORD's notes): banked, fired by him. Each right answer the room checked charges one (at most 2 held); he fires it with Space
     or the Turbo button: 1.6 s of speed. Never an answer, never a point. */
  var TURBO = { cap: 2, sec: 1.6 };
  var ABIL = { earn: 3, hold: 1, cool: 20, guard: 15, slow: 1.5, shield: 30,   /* a shield waits up to 30 s for one gust */
    kinds: { wind: { name: 'Wind', target: 'ahead', how: 'A gust slows the pilot just ahead of you.' }, shield: { name: 'Shield', target: 'self', how: 'Blocks the next gust.' } } };
  /* how many abilities the answers so far have earned (the room subtracts what he used) */
  function earned(log) { var n = 0, run = 0; log.forEach(function (e) { if (e.res === 'right' && !e.re) { run++; if (run === ABIL.earn) { n++; run = 0; } } else run = 0; }); return n; }
  /* the fictional test players (never a real name; a room has 2 to 4 seats) and their crafts: looks only, the same speed for all */
  var SEATS = [   /* each pilot flies one craft and every screen shows him in it (his own view, the others' view, the board) */
    { id: 'rescue', name: 'Rescue Pilot', craft: 'rescue', pic: '/pics/game-hover-rescue-back-r3.webp' },
    { id: 'falcon', name: 'Falcon Pilot', craft: 'falcon', pic: '/pics/game-hover-falcon-back-r3.webp' },
    { id: 'skybolt', name: 'Skybolt Pilot', craft: 'skybolt', pic: '/pics/game-hover-skybolt-back-r2.webp' },
    { id: 'red', name: 'Red Pilot', craft: 'red', pic: '/pics/game-hover-red-back.webp' } ];
  var API = { hash: hash, rng: rng, order: order, factAt: factAt, question: question, judge: judge, score: score, standings: standings, lastRight: lastRight, earned: earned, ABIL: ABIL, TURBO: TURBO, SEATS: SEATS,
    LEN: { hover: 2480 },   /* the course length of each game (the room accepts a finish only near the end) */
    RING: 2.2,          /* in a ring: his craft's middle within 2.2 of the ring's middle (the drawn ring is 1.74 from middle to rim; his craft is 1.9 wide, so most of it is inside) */
    MAXV: 80 };         /* the fastest a craft can go (cruise + climb trade + boost + turbo is about 65): the room refuses jumps */
  if (typeof module === 'object' && module.exports) module.exports = API; else root.ARENARULES = API;
})(typeof window !== 'undefined' ? window : this);
