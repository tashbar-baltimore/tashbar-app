/* REV-ADV-HEIST-3 cold driver. node hx.js <w> <h> <keys|touch> <stage 1-4> [shots]
   Real speed (no GKIT_SPEED). keys: he WALKS with held arrows toward the place (Up = toward the houses), Space to choose.
   touch: he taps the place's label in the world (the game walks him there), then taps the gold Act button; reading cards: taps.
   One planned wrong choice per step kind (the first time each kind comes up). The oracle is the case data (it.*.ok). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), http = require('http');
const DIST = path.join(__dirname, 'dist6'), OUT = path.join(__dirname, 'shots');
const [w, h, mode, st, SH] = [+process.argv[2], +process.argv[3], process.argv[4], +process.argv[5], process.argv[6] === 'shots'];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (f.startsWith(DIST) && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); } else { r.writeHead(404); r.end(); } }).listen(0);
  const T = mode === 'touch', br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await br.newContext({ viewport: { width: w, height: h }, hasTouch: T, isMobile: T }), pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160))); pg.on('requestfailed', r => errs.push('miss ' + r.url().slice(-60)));
  await pg.addInitScript(() => { window.__aud = { play: {}, buf: 0, speak: 0, osc: 0 }; if (window.speechSynthesis) window.speechSynthesis.speak = () => { window.__aud.speak++; };
    const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { const k = (this.currentSrc || this.src || '?').split('/').pop(); window.__aud.play[k] = (window.__aud.play[k] || 0) + 1; return pl.apply(this, arguments); };
    if (window.AudioBufferSourceNode) { const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { window.__aud.buf++; return st.apply(this, arguments); }; }
    if (window.OscillatorNode) { const so = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function () { window.__aud.osc++; return so.apply(this, arguments); }; } });
  const reqs = {}; pg.on('requestfinished', r => { const u = new URL(r.url()).pathname; const m = u.match(/\/(pics|sounds|models)\/(.*)/); if (m) { (reqs[m[1]] = reqs[m[1]] || new Set()).add(m[2]); } });
  await pg.goto(`http://127.0.0.1:${srv.address().port}/games/heist/index.html?st=${st}`);
  await pg.waitForFunction(() => window.__heist && window.__heist.state().R, null, { timeout: 90000 });
  const ev = (f, a) => pg.evaluate(f, a), tap = async sel => { const b = await pg.$(sel); if (!b) return false; if (T) await b.tap().catch(() => b.click()); else await b.click(); return true; };
  const log = { st, w, mode, misses: [], picks: 0, walkS: 0, stuck: 0, cards: [] }; const t0 = Date.now(); let wrongDone = {}, held = null, shot = 0, lastA = -1;
  const S = () => ev(() => { const H = window.__heist, s = H.state(), W = H.W(); const it = s.it || {};
    return { a: s.a, step: s.step, busy: s.busy, open: s.open, near: s.near, done: s.R && s.R.done, P: { x: W.P.x, z: W.P.z }, got: s.R && s.R.got,
      spots: (it.spots || []).map((x, i) => ({ ok: !!x.ok, p: W.spotPos(s.a, i) })), doors: (it.doors || []).map((x, i) => ({ ok: !!x.ok, p: W.doorPos(s.a, i) })),
      wit: s.R && s.R.n === 3 ? W.witnessPos(s.a) : null, right: it.right, inf: it.inf && it.inf.o.map(x => !!x.ok),
      miss: !!document.querySelector('.gk-miss .gk-gotit'), end: !!document.querySelector('.hx-end, .hx-finale'), card: ((document.querySelector('#card') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 200) }; });
  const release = async () => { if (held) { for (const k of held) await pg.keyboard.up(k); held = null; } };
  async function walkTo(p, kind, i) {   /* keys: hold the arrows toward p until near says so; touch: tap its label */
    const t1 = Date.now();
    const labelAt = () => ev(([kind, i]) => { const H = window.__heist, A = H.W().areas()[H.state().a]; const o = kind === 'door' ? A.doors[i] : kind === 'spot' ? A.spots[i] : A.witness; const el = o && o.label && o.label.el; if (!el) return null; const r = el.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2, on: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2).closest('.hx-label') === el } : null; }, [kind, i]);
    const cdp = T ? (ctx.__cdp || (ctx.__cdp = await ctx.newCDPSession(pg))) : null;
    const padHold = async (dir, ms) => { const b = await pg.$('#pad button[data-d="' + dir + '"]'); const bb = b && await b.boundingBox(); if (!bb) return false; const pt = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2, id: 3 }; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt] }); await sleep(ms); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [pt] }); log.padMs = (log.padMs || 0) + ms; return true; };
    let lastTap = 0;
    for (let k = 0; k < 400; k++) { const s = await S(); if (s.open || s.miss || s.done) break;
      const n = s.near; if (n && n.type === kind && (i == null || n.i === i)) break;
      if (T && Date.now() - lastTap > 2500 && !s.busy) { lastTap = Date.now(); const L = await labelAt();
        if (L && L.on) { await pg.touchscreen.tap(L.x, L.y); log.labelTaps = (log.labelTaps || 0) + 1; }
        else { log.offscreen = (log.offscreen || 0) + 1; const tz = kind === 'spot' ? p.z - 1.2 : p.z, dx = p.x - s.P.x, dz = tz - s.P.z; await padHold(Math.abs(dx) > Math.abs(dz) ? (dx > 0 ? '1,0' : '-1,0') : (dz > 0 ? '0,1' : '0,-1'), 700); lastTap = 0; } }
      if (!T) { const tz = kind === 'spot' ? p.z - 1.2 : p.z, dx = p.x - s.P.x, dz = tz - s.P.z, want = [];
        if (Math.abs(dx) > 0.25) want.push(dx > 0 ? 'ArrowRight' : 'ArrowLeft'); if (Math.abs(dz) > 0.25) want.push(dz > 0 ? 'ArrowUp' : 'ArrowDown');
        if (!held || held.join() !== want.join()) { await release(); for (const kk of want) await pg.keyboard.down(kk); held = want; } }
      await sleep(60); if (Date.now() - t1 > 25000) { log.stuck++; if (!log.stuckInfo) log.stuckInfo = JSON.stringify({ kind, i, p, P: s.P, near: s.near, step: s.step, held }); break; } }
    await release(); log.walkS += (Date.now() - t1) / 1000; }
  const choose = async () => { log.picks++; if (T) { const ok = await pg.waitForSelector('#act:not([hidden])', { timeout: 6000 }).catch(() => null); if (!ok) { log.noAct = (log.noAct || 0) + 1; if (!log.noActInfo) log.noActInfo = JSON.stringify((await S()).near) + ' ' + JSON.stringify((await S()).P); return; } await ok.tap(); } else await pg.keyboard.press('Space'); await sleep(300); };
  for (let g = 0; g < 600 && Date.now() - t0 < (+process.env.MAXMIN || 14) * 60000; g++) {
    const s = await S();
    if (s.end) break;
    if (s.miss) { const line = await ev(() => (document.querySelector('.gk-missline') || {}).textContent || ''); log.misses.push(s.step + ': ' + line.slice(0, 160)); if (SH && log.misses.length <= 2) await pg.screenshot({ path: path.join(OUT, `hx-${w}-s${st}-miss${log.misses.length}.png`) }); await tap('.gk-gotit'); await sleep(400); continue; }
    if (s.busy) { await sleep(200); continue; }
    if (s.a !== lastA) { lastA = s.a; log.cards.push(s.card.slice(0, 140)); if (SH && shot < 4) { shot++; await sleep(600); await pg.screenshot({ path: path.join(OUT, `hx-${w}-s${st}-case${shot}.png`) }); } }
    const first = k => { if (wrongDone[k]) return false; wrongDone[k] = 1; return true; };
    if (st === 3) {
      if (!s.open) { await walkTo(s.wit, 'witness'); await sleep(300); continue; }
      const isInf = s.step === 'inf'; const n = await pg.$$eval('#read button[data-i]', b => b.length); if (!n) { await sleep(200); continue; }
      let r = isInf ? s.inf.findIndex(Boolean) : s.right; if (first(s.step)) r = (r + 1) % n;
      if (SH && shot < 6 && isInf) { shot++; await pg.screenshot({ path: path.join(OUT, `hx-${w}-s${st}-read${shot}.png`) }); }
      if (T) await (await pg.$('#read button[data-i="' + r + '"]')).tap(); else await pg.click('#read button[data-i="' + r + '"]'); log.picks++; await sleep(500); continue; }
    if (s.step === 'read') { for (let i = 0; i < s.spots.length; i++) await walkTo(s.spots[i].p, 'spot', i); await sleep(300); continue; }
    if (s.step === 'spot' || s.step === 'reason') { let r = s.spots.findIndex((x, i) => x.ok && !(s.got || []).includes(i)); if (first(s.step)) r = s.spots.findIndex(x => !x.ok);
      await walkTo(s.spots[r].p, 'spot', r); await choose(); continue; }
    if (s.step === 'door') { let r = s.doors.findIndex(x => x.ok); if (first('door')) r = s.doors.findIndex(x => !x.ok);
      if (SH && shot < 6) { shot++; await pg.screenshot({ path: path.join(OUT, `hx-${w}-s${st}-doors${shot}.png`) }); }
      await walkTo(s.doors[r].p, 'door', r); await choose(); continue; }
    await sleep(200);
  }
  await sleep(1500); const end = await ev(() => { const e = document.querySelector('.hx-end, .hx-finale'); return e ? e.innerText.replace(/\s+/g, ' ').slice(0, 300) : 'NO END'; });
  const stars = await ev(() => document.querySelectorAll('.hx-end .st-stars .on').length);
  await pg.screenshot({ path: path.join(OUT, `hx-${w}-s${st}-${mode}-end.png`) });
  const aud = await ev(() => window.__aud); const asset = {}; for (const k in reqs) asset[k] = [...reqs[k]];
  console.log(JSON.stringify({ aud, asset, st, w, mode, mins: ((Date.now() - t0) / 60000).toFixed(1), cases: log.cards.length, picks: log.picks, walkS: Math.round(log.walkS), stuck: log.stuck, stuckInfo: log.stuckInfo, offscreen: log.offscreen || 0, noAct: log.noAct || 0, labelTaps: log.labelTaps || 0, padMs: log.padMs || 0, noActInfo: log.noActInfo, stars, misses: log.misses, end, errs: errs.slice(0, 4), cards: log.cards }));
  await br.close(); srv.close();
})();
