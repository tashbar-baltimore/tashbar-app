/* REV-G-MARKET-7 driver: a boy who answers right and STEERS CLEAN in real time (GKIT_SPEED 1).
   node mk.js <w> <h> <lv> <mode: steer|none> [shots]
   Errands answered by B.judge (keypad: e.n). Driving: hold ArrowRight (Go), ArrowUp/Down to leave a lane that has a goat,
   pumpkin or ducks ahead, prefer a lane with an apple; corners: the lane Zeidy's list says, then Go.
   Reads obstacle places from D._st, a one-line reviewer hook added to a COPY of the built drive.js (dist5i); the game itself is unchanged. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), http = require('http');
const DIST = path.join(__dirname, 'dist5i'), OUT = path.join(__dirname, 'shots');
const [w, h, lv, mode, SH] = [+process.argv[2], +process.argv[3], process.argv[4], process.argv[5] || 'steer', process.argv[6] === 'shots'];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (f.startsWith(DIST) && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); } else { r.writeHead(404); r.end(); } }).listen(0);
  const port = srv.address().port, br = await chromium.launch(), ctx = await br.newContext({ viewport: { width: w, height: h }, hasTouch: mode === 'touch', isMobile: mode === 'touch' }), pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(() => { window.__snd = []; window.__say = []; const t0 = Date.now(), T = () => ((Date.now() - t0) / 1000).toFixed(1);
    const P = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__snd.push(T() + ' ' + String(this.currentSrc || this.src).replace(/.*\//, '') + ' v' + (+this.volume).toFixed(2)); return P.apply(this, arguments); };
    if (window.speechSynthesis) window.speechSynthesis.speak = (u) => { window.__say.push(T() + ' ' + (u && u.text)); }; });
  const bad = []; pg.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url().replace(/.*\//, '')); });
  await pg.goto(`http://127.0.0.1:${port}/games/market/index.html?lv=${lv}&from=lesson${process.env.CALM ? '&calm=1' : ''}`); await pg.waitForSelector('#go', { timeout: 20000 });
  if (SH) await pg.screenshot({ path: path.join(OUT, `mk-${w}-${lv}-title.png`) });
  await pg.click('#go'); await sleep(800);
  const log = { lv, w, h, mode, errands: 0, legs: [], lines: [], errs }; let lastSeq = null, held = false, t0 = Date.now(), shot = 0;
  const ev = (f, a) => pg.evaluate(f, a);
  const TOUCH = mode === 'touch'; const cdp = TOUCH ? await ctx.newCDPSession(pg) : null; let fastPt = null;
  const LYf = () => ev(() => { const c = document.querySelector('#play canvas'); const r = c.getBoundingClientRect(); const p = r.height > r.width; return { top: r.top, h: r.height, x: r.left + r.width * 0.5, ly: p ? [0.66, 0.765, 0.875] : [0.715, 0.815, 0.925] }; });
  const fastDown = async () => { const b = await pg.$('.mk-fast'); const bb = b && await b.boundingBox(); if (!bb) return false; fastPt = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2, id: 1 }; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [fastPt] }); return true; };
  const fastUp = async () => { if (fastPt) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [fastPt] }); fastPt = null; };
  const tapLane = async l => { const g = await LYf(); const pt = { x: g.x, y: g.top + g.h * g.ly[l], id: 2 }; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: fastPt ? [fastPt, pt] : [pt] }); await sleep(40); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [pt] }); };
  for (let guard = 0; guard < 20000 && Date.now() - t0 < 12 * 60000; guard++) {
    if (await pg.$('.gk-pay, .mk-end')) break;
    const skip = await pg.$('.gk-skip'); if (skip && await skip.isVisible().catch(() => false)) { await skip.click().catch(() => {}); continue; }
    if (await pg.isVisible('.mk-why button').catch(() => false)) { await pg.click('.mk-why button'); await sleep(300); continue; }
    const g = await ev(() => { const D = window.MKDRIVE, s = window.__market.state(); return { run: D.running, c: D.corner, r: D.race, st: D.running && D._st ? D._st() : null, cur: s.cur && { seq: s.cur.seq, e: s.cur.e } }; });
    if (!g.run) {
      if (held) { if (TOUCH) await fastUp(); else await pg.keyboard.up('ArrowRight'); held = false; }
      if (g.cur && g.cur.e && g.cur.seq !== lastSeq && await pg.isVisible('.mk-card .mk-ask').catch(() => false)) {
        lastSeq = g.cur.seq; log.errands++; const e = g.cur.e;
        if (process.env.MUTE_AT && log.errands === +process.env.MUTE_AT) { const m = await pg.$('#st-mute'); log.muteBtn = !!m; if (m) { await m.click(); log.mutedAt = await ev(() => [window.__snd.length, window.__say.length]); } }
        if (SH && shot < 3) { shot++; await pg.screenshot({ path: path.join(OUT, `mk-${w}-${lv}-errand${shot}.png`) }); }
        if (e.kind === 'units') { for (let i = 0; i < e.n; i++) await pg.click('#more'); await pg.click('#done'); }
        else if (e.kind === 'smake') { for (let i = 3; i < e.n; i++) await pg.click('#cmore'); await pg.click('#mkok'); }
        else if (e.kind === 'jugfill') { for (let i = 0; i < e.n; i++) await pg.click('#jmore'); await pg.click('#jok'); }
        else if (e.kind === 'tset') { const B = 1; await pg.click('.mk-hand[data-h="min"]'); const mp = await ev(m => window.__market.B.MP(m), e.m); await pg.click('.mk-num[data-n="' + mp + '"]'); await pg.click('.mk-hand[data-h="hour"]'); await pg.click('.mk-num[data-n="' + e.h + '"]'); await pg.click('#ring'); }
        else if (await pg.$('.mk-key')) { const v = e.kind === 'tread' ? await ev(e => window.__market.B.T(e.h, e.m).replace(':', ''), e) : String(e.n); for (const d of v) await pg.click('.mk-key[data-k="' + d + '"]'); await pg.click('#padok'); }
        else { const vs = await pg.$$eval('[data-v]', b => b.filter(x => x.offsetParent).map(x => x.getAttribute('data-v')));
          const ok = await ev(([e, vs]) => vs.find(v => { const B = window.__market.B; try { return B.judge(e, v).ok || B.judge(e, +v).ok; } catch (x) { return false; } }), [e, vs]);
          if (ok == null) { log.lines.push('no right choice found for kind ' + e.kind); break; } await pg.click('[data-v="' + ok + '"]'); }
        await sleep(600); continue; }
      await sleep(150); continue; }
    if (process.env.STREETSHOTS && Date.now() - (log.lastShot || 0) > 6000 && (log.ns || 0) < 5) { log.lastShot = Date.now(); log.ns = (log.ns || 0) + 1; await pg.screenshot({ path: path.join(OUT, `street-${w}-${log.ns}.png`) }); }
    if (mode === 'none') { await sleep(150); continue; }
    if (!held && mode !== 'nogo') { if (TOUCH) held = await fastDown(); else { await pg.keyboard.down('ArrowRight'); held = true; } }
    const st = g.st; if (!st) { await sleep(60); continue; }
    if (g.c && g.c.shown && !g.c.passed) { const want = g.c.right; let l = Math.round(st.x);
      if (TOUCH) { await tapLane(want); await sleep(200); continue; }
      while (l !== want) { await pg.keyboard.press(l > want ? 'ArrowUp' : 'ArrowDown'); l += l > want ? -1 : 1; await sleep(60); }
      if (mode === 'nogo') await pg.keyboard.press('ArrowRight'); else { await pg.keyboard.up('ArrowRight'); await pg.keyboard.down('ArrowRight'); } await sleep(120); continue; }
    /* danger per lane: nearest blocking thing ahead within 9 m */
    const bad = [99, 99, 99], app = [99, 99, 99];
    st.things.forEach(t => { const dx = t.x - st.me; if (dx < -1 || dx > 10 || t.off || t.hit || t.got) return;
      if (t.k === 'apple') { const l = Math.round(t.l); if (l >= 0 && l < 3) app[l] = Math.min(app[l], dx); return; }
      const ls = t.k === 'ducks' ? [Math.floor(t.l), Math.ceil(t.l)] : [Math.round(t.l)]; ls.forEach(l => { if (l >= 0 && l < 3) bad[l] = Math.min(bad[l], dx); }); });
    const cur = Math.round(st.x); let best = cur, score = l => (bad[l] < 99 ? bad[l] : 50) + (app[l] < 99 ? 8 : 0) - Math.abs(l - cur) * 1.5;
    if (bad[cur] < 7 || app[cur] === 99) for (const l of [0, 1, 2]) if (score(l) > score(best) + 0.5) best = l;
    if (Math.abs(best - cur) === 2 && bad[1] < 3) best = cur;
    if (best !== cur && TOUCH) { await tapLane(best); await sleep(90); }
    else if (best !== cur) { await pg.keyboard.press(best < cur ? 'ArrowUp' : 'ArrowDown'); await sleep(90); }
    await sleep(50);
  }
  if (held) { if (TOUCH) await fastUp(); else await pg.keyboard.up('ArrowRight'); }
  const D = await ev(() => ({ s: window.MKDRIVE.stats, r: window.__market.state() }));
  log.stats = D.s; log.race = D.r.race || null;
  const pay = await pg.$('.gk-pay button, .gk-payoff button'); if (pay) { await pay.click().catch(() => {}); await pg.waitForSelector('.mk-end', { timeout: 10000 }).catch(() => {}); }
  log.end = await ev(() => { const e = document.querySelector('.mk-end'); return e ? e.innerText.replace(/\s+/g, ' ').slice(0, 400) : document.body.innerText.replace(/\s+/g, ' ').slice(0, 300); });
  log.mins = ((Date.now() - t0) / 60000).toFixed(1);
  await pg.screenshot({ path: path.join(OUT, `mk-${w}-${lv}-${mode}-end.png`) });
  const A = await ev(() => ({ snd: window.__snd, say: window.__say, legs: window.MKDRIVE.legs })); console.log('SOUNDS', A.snd.length, JSON.stringify(A.snd.slice(0, 60))); console.log('SPEECH', A.say.length, JSON.stringify(A.say)); console.log('MUTEDAT', JSON.stringify(log.mutedAt || null), 'btn', log.muteBtn, 'bad', JSON.stringify(bad.slice(0, 5))); console.log('LEGS', JSON.stringify(A.legs)); console.log(JSON.stringify({ lv, w, mode, errands: log.errands, bumps: D.s.bumps, apples: D.s.apples, hops: D.s.hops, corners: D.s.corners, waits: D.s.cornerWaits, end: log.end, lines: log.lines, errs, mins: log.mins }));
  await br.close(); srv.close();
})();
