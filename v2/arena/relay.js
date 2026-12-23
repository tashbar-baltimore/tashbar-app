/* v2/arena/relay.js: THE PRIVATE ARENA ROOM SERVER for the proof (seat ARENA-RACE, 2026-12-23). Node, no packages. NOT DEPLOYED.
   It stands in for the school server's room (a Firestore room + the api function, later, with Meir): the ROOM keeps the race clock,
   the question order, the judge and the score; a page only shows them. It also serves v2/app and the shared art (art/) so two
   browsers can race on one computer or one network.

   Run:  node v2/arena/relay.js [port]       (default 8790), then open http://localhost:8790/arena/ (the teacher's room page).

   Privacy: rooms live in memory only and end after 2 hours; seats are fictional test pilots (Blue, Green, Gold, Red Pilot);
   nobody types a name; there is no chat and no public list of rooms (a room is found only by its code); nothing is written to disk.
   Money: none in the proof (amounts are set only by the school server, GameCore.js, when this becomes a real room). */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..', '..'), APP = path.join(ROOT, 'v2', 'app'), ART = path.join(ROOT, 'art');
const RU = require(path.join(APP, 'arena', 'rules.js'));
/* the skill banks, loaded exactly as a page loads them (the judge is the bank's own) */
const W = {}; W.window = W; const CX = vm.createContext(W);
['games/sky-bridges/bank.js', 'stage/focus.js', 'games/focus-cart/bank.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), CX, { filename: f }));
const B = W.CARTBANK;
const PORT = +(process.argv[2] || process.env.PORT || 8790), ROOMS = new Map(), HOUR = 3600e3;
const id = (n) => crypto.randomBytes(n).toString('hex');
const code = () => { const A = 'BCDFGHJKMNPQRSTVWXZ'; let c; do { c = ''; for (let i = 0; i < 5; i++) c += A[crypto.randomInt(A.length)]; } while (ROOMS.has(c)); return c; };

function newRoom(lv, n) {
  const L = B.level(lv); if (!L) return null;
  const r = { code: code(), key: id(12), lv, skill: L.skill, name: L.name, game: 'hover', seed: id(6), made: Date.now(), state: 'lobby', startAt: 0, race: 0, endAt: 0,
    seats: RU.SEATS.slice(0, Math.max(2, Math.min(4, n | 0 || 2))).map((s) => ({ ...s, token: null, s: 0, off: 0, y: 0, lastT: 0, seen: 0, fin: null, log: [] })) };
  ROOMS.set(r.code, r); return r;
}
function pub(r, me) {   /* what a page sees: never another seat's token; the seed only to a seated player or the teacher */
  const now = Date.now();
  return { now, code: r.code, lv: r.lv, skill: r.skill, name: r.name, game: r.game, state: r.state, startAt: r.startAt, endAt: r.endAt, race: r.race, len: RU.LEN[r.game],
    seed: me ? r.seed + ':' + r.race : undefined,
    seats: r.seats.map((p) => ({ id: p.id, name: p.name, craft: p.craft, pic: p.pic, taken: !!p.token, online: now - p.seen < 3000, s: +p.s.toFixed(1), off: +p.off.toFixed(2), y: +p.y.toFixed(2), fin: p.fin, score: RU.score(p.log) })),
    order: RU.standings(r.seats.filter((p) => p.token)).map((p) => p.id) };
}
function tick(r) {   /* the race ends when every seated pilot has finished, or 6 minutes after the start */
  const now = Date.now();
  if (r.state === 'race' && now >= r.startAt && (r.seats.filter((p) => p.token).every((p) => p.fin != null) || now > r.startAt + 6 * 60e3)) { r.state = 'done'; r.endAt = now; }
}
const json = (res, code, o) => { res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
const body = (req) => new Promise((ok) => { let d = ''; req.on('data', (c) => { d += c; if (d.length > 8192) req.destroy(); }); req.on('end', () => { try { ok(JSON.parse(d || '{}')); } catch (e) { ok({}); } }); });
const seatOf = (r, token) => token && r.seats.find((p) => p.token === token);

const api = {
  /* teacher: make a room for one skill (lv) and 2 to 4 seats */
  async room(q) { const r = newRoom(q.lv, q.seats); return r ? [200, { code: r.code, key: r.key, ...pub(r, true) }] : [400, { err: 'no such skill' }]; },
  /* teacher: start the race (everyone at once, 5 s from now); again after a finished race starts a new race, same seats, new order */
  async start(q) { const r = ROOMS.get(q.code); if (!r || r.key !== q.key) return [403, { err: 'not your room' }];
    if (r.seats.filter((p) => p.token).length < 2) return [409, { err: 'two pilots first' }];
    if (r.state === 'race') return [409, { err: 'racing' }];
    r.race++; r.state = 'race'; r.startAt = Date.now() + 5000; r.endAt = 0; r.seats.forEach((p) => { p.s = 0; p.off = 0; p.y = 0; p.fin = null; p.log = []; p.lastT = r.startAt; });
    return [200, pub(r, true)]; },
  /* a pilot takes a free seat, or comes back to his own seat with his token (reconnect) */
  async join(q) { const r = ROOMS.get(String(q.code || '').toUpperCase()); if (!r) return [404, { err: 'no room' }];
    let p = seatOf(r, q.token);
    if (!p) { p = r.seats.find((x) => x.id === q.seat); if (!p) return [404, { err: 'no seat' }]; if (p.token) return [409, { err: 'seat taken' }]; p.token = id(12); }
    p.seen = Date.now(); return [200, { token: p.token, seat: p.id, log: p.log, me: { s: p.s, off: p.off, y: p.y, fin: p.fin }, ...pub(r, true) }]; },
  /* a pilot's place on the course, 5 times a second; the room refuses a jump no craft can make */
  async pos(q) { const r = ROOMS.get(q.code), p = r && seatOf(r, q.token); if (!p) return [403, { err: 'no seat' }];
    const now = Date.now(); p.seen = now; if (r.state !== 'race' || now < r.startAt || p.fin != null) return [200, { s: p.s }];
    /* no craft is faster than MAXV: never more than MAXV times the time since the last report, and never more than MAXV times the race clock in all */
    const dt = Math.max(0, now - Math.max(p.lastT, r.startAt)) / 1000, s = +q.s || 0, max = Math.min(p.s + RU.MAXV * dt + 0.5, RU.MAXV * (now - r.startAt) / 1000 + 10);
    p.s = Math.max(p.s, Math.min(s, max)); p.off = +q.off || 0; p.y = +q.y || 0; p.lastT = now;
    if (q.fin && p.s >= RU.LEN[r.game] * 0.95) p.fin = +((now - r.startAt) / 1000).toFixed(2);
    tick(r); return [200, { s: p.s, fin: p.fin }]; },
  /* a pilot's answer to his question number qn: the room judges it (the bank's judge) and keeps the score; the same qn twice
     (a page that reconnected) gets the same result back, never a second score */
  async answer(q) { const r = ROOMS.get(q.code), p = r && seatOf(r, q.token); if (!p) return [403, { err: 'no seat' }];
    if (r.state !== 'race' || Date.now() < r.startAt) return [409, { err: 'not racing' }];
    if (q.qn < p.log.length) return [200, { entry: p.log[q.qn], again: true, score: RU.score(p.log) }];
    if (q.qn > p.log.length) return [409, { err: 'out of order', log: p.log }];
    const e = RU.judge(B, r.lv, r.seed + ':' + r.race, p.log, { v: q.v, inRing: !!q.inRing, deliberate: !!q.deliberate });
    e.t = +((Date.now() - r.startAt) / 1000).toFixed(2); p.log.push(e); p.seen = Date.now();
    return [200, { entry: e, score: RU.score(p.log) }]; },
  async state(q) { const r = ROOMS.get(String(q.code || '').toUpperCase()); if (!r) return [404, { err: 'no room' }]; tick(r);
    const me = seatOf(r, q.token); if (me) me.seen = Date.now(); return [200, pub(r, !!me || r.key === q.key)]; } };

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
function file(req, res) {
  let u = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (u.endsWith('/')) u += 'index.html';
  const m = /^\/(pics|sounds|models)\/(.+)$/.exec(u), f = path.normalize(m ? path.join(ART, m[1], m[2]) : path.join(APP, u));
  if (!f.startsWith(m ? ART : APP)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, d) => { if (err) { res.writeHead(404); return res.end('not found'); } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
}
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x'), m = /^\/arena-api\/(\w+)$/.exec(u.pathname);
  if (!m) return file(req, res);
  /* the live room: Server-Sent Events, 5 times a second (positions, scores, standings, the clock) */
  if (m[1] === 'events') { const r = ROOMS.get(String(u.searchParams.get('code') || '').toUpperCase()); if (!r) return json(res, 404, { err: 'no room' });
    const tok = u.searchParams.get('token'), key = u.searchParams.get('key'), me = seatOf(r, tok), ok = !!me || r.key === key;
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive' });
    const send = () => { if (me) me.seen = Date.now(); tick(r); res.write('data: ' + JSON.stringify(pub(r, ok)) + '\n\n'); };
    send(); const t = setInterval(send, 200); req.on('close', () => clearInterval(t)); return; }
  if (!api[m[1]] || req.method !== 'POST') return json(res, 404, { err: 'no such call' });
  const [c, o] = await api[m[1]](await body(req)); json(res, c, o);
});
setInterval(() => { const now = Date.now(); for (const [c, r] of ROOMS) if (now - r.made > 2 * HOUR) ROOMS.delete(c); }, 60e3).unref();
server.listen(PORT, () => console.log('Arena room server (private proof): http://localhost:' + PORT + '/arena/'));
module.exports = server;
