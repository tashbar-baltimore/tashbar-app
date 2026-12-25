/* my own cold driver for the Downhill Run: node cdrive.js site lv W H misses(comma gate idx) thinkMs jump(0/1) tag [idleGates] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const [site, lv, W, H, missS, thinkS, jumpS, tag, idleS] = process.argv.slice(2);
const MISS = new Set((missS || '').split(',').filter(Boolean).map(Number)), THINK = +thinkS, JUMP = jumpS === '1', IDLE = new Set((idleS || '').split(',').filter(Boolean).map(Number));
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' }; const SH = process.env.SHOTS;
(async () => {
  const srv = http.createServer((q, s) => { let f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); });
  await new Promise(ok => srv.listen(0, ok));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: +W < 600 }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(e.message.slice(0, 150)));
  await pg.addInitScript(() => { window.__lines = []; const ob = () => { ['toast', 'banner', 'mission'].forEach(id => { const el = document.getElementById(id); if (el && !el.__o) { el.__o = 1; new MutationObserver(() => { const t = (el.innerText || '').trim(); if (t && window.__lines[window.__lines.length - 1] !== id + ': ' + t) window.__lines.push(id + ': ' + t); }).observe(el, { childList: true, subtree: true, characterData: true }); } }); }; setInterval(ob, 200); });
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/games/focus-cart/index.html?lv=' + lv + '&skip=1&fresh=1'); await pg.waitForSelector('#go');
  if (SH) await pg.screenshot({ path: SH + '-' + tag + '-start.png' });
  await pg.click('#go'); await pg.waitForFunction(() => window.__run.R && window.__run.G.started, null, { timeout: 30000 });
  await pg.keyboard.down('Space');
  const log = [], answered = {}, gap = []; const t0 = Date.now(); let lastAns = 0, turbos = 0, steers = 0, offRoad = 0; let lastStage = -1, openSince = 0, openKey = '';
  while (Date.now() - t0 < 420000) {
    const st = await pg.evaluate(() => {
      const R = __run.R, P = R.P, c = document.getElementById('card'), open = c && !c.classList.contains('hide'), i = open ? +c.dataset.gate : -1, cur = i >= 0 ? __run.G.cur[i] : null;
      const rock = R.ctx.ROCKS.find(r => !r.hit && r.s > P.s + 6 && r.s < P.s + 6 + P.v * 0.55 && Math.abs(r.off - P.off) < 1.3); const sam = R.ctx.rivals.find(r => r.name === 'Sam');
      return { end: !!window.__runEnd, open, i, items: cur ? cur.q.items.map(x => ({ v: String(x.v), r: !!x.right })) : null, card: open ? c.innerText.replace(/\s+/g, ' ').slice(0, 80) : '', s: P.s, v: P.v, air: P.air, rock: !!rock, turbo: P.turbo, stage: __run.LVS.stage, sam: sam ? sam.s - P.s : null, samPace: sam ? sam.pace : null, up: R.ctx.held.up, off: +P.off.toFixed(1), bank: P.bank || 0, cr: R.ctx.o && R.ctx.o.cruiseNow ? +R.ctx.o.cruiseNow().toFixed(1) : null, ice: +(P.ice||0).toFixed(2), skid: +(P.skid||0).toFixed(2), acted: __run.G.acted, nextG: (R.G.list.find(x => x.q && !x.done) || {}).s, cover: !!document.querySelector('.dr-cover button'), paused: R.paused, lanes: [...document.querySelectorAll('#lanes span')].map(x => x.innerText.trim()) };
    });
    if (st.end) break;
    if (st.stage !== lastStage) { lastStage = st.stage; log.push({ stageAt: st.s | 0, stage: st.stage }); if (SH) { await pg.waitForTimeout(400); await pg.screenshot({ path: SH + '-' + tag + '-stage' + st.stage + '.png' }); } }
    gap.push([st.stage, Math.round(st.s), Math.round(st.sam), +st.v.toFixed(1), st.off, st.up, st.cr, st.ice, st.skid, st.acted ? 1 : 0, st.nextG == null ? null : Math.round(st.nextG - st.s), st.open ? 1 : 0]);
    if (st.cover && st.paused) { log.push({ cover: (await pg.evaluate(() => document.querySelector('.dr-cover').innerText.replace(/\s+/g, ' ').slice(0, 160))) }); if (SH) await pg.screenshot({ path: SH + '-' + tag + '-cover.png' }); await pg.click('.dr-cover button'); await pg.waitForTimeout(300); await pg.keyboard.up('Space'); await pg.keyboard.down('Space'); }
    if (JUMP && st.rock && !st.air) await pg.keyboard.press('KeyJ');
    if (st.bank > 0 && !(st.turbo > 0) && (st.nextG == null || st.nextG > 80)) { await pg.keyboard.press('KeyT'); turbos++; }
    const EDGE = process.env.EDGE ? +process.env.EDGE : null;
    if (EDGE != null && Math.abs(st.off - EDGE) > 0.5) { const kk = st.off < EDGE ? 'ArrowRight' : 'ArrowLeft'; await pg.keyboard.down(kk); await pg.waitForTimeout(120); await pg.keyboard.up(kk); steers++; }
    else if (EDGE == null && Math.abs(st.off) > 5.2 && !(st.open && answered[st.i]) && Date.now() - lastAns > 2500) { const kk = st.off > 0 ? 'ArrowLeft' : 'ArrowRight'; await pg.keyboard.down(kk); await pg.waitForTimeout(160); await pg.keyboard.up(kk); steers++; }
    const key = st.open ? st.i + ':' + st.card : '';
    if (key !== openKey) { openKey = key; openSince = Date.now(); }
    if (Math.abs(st.off) > 6.2) offRoad++;
    if (st.open && st.items && /\?/.test(st.card)) {
      const n = answered[st.i] || 0;
      if (IDLE.has(st.i) && n === 0) { if (!log.find(x => x.idled === st.i)) log.push({ idled: st.i, card: st.card }); }
      else if (n < 2 && Date.now() - openSince >= THINK && !(log.length && log[log.length - 1].gate === st.i && log[log.length - 1].key === key)) {
        const wrong = MISS.has(st.i) && n === 0; const want = st.items.find(x => wrong ? !x.r : x.r);
        const k = st.lanes.findIndex(t => t === want.v || t.indexOf(want.v) >= 0);
        if (k >= 0) {
          const el = (await pg.$$('#lanes span'))[k]; try { if (+W < 600) await el.tap(); else await el.click(); } catch (e) { await el.click({ force: true }); }
          answered[st.i] = n + 1; lastAns = Date.now(); log.push({ gate: st.i, key, wrong, card: st.card, picked: want.v, k, lanes: st.lanes, after: await pg.evaluate(() => [...document.querySelectorAll('#lanes span')].map(x => x.innerText.trim())) });
          if (SH && wrong) { await pg.waitForTimeout(700); await pg.screenshot({ path: SH + '-' + tag + '-miss' + st.i + '.png' }); }
        } else log.push({ gate: st.i, nomatch: want.v, lanes: st.lanes });
      }
    }
    if (IDLE.has(st.i) === false && st.open === false) { /* nothing */ }
    if (!st.open) for (const g of IDLE) if (log.find(x => x.idled === g)) IDLE.delete(g);
    await pg.waitForTimeout(120);
  }
  await pg.keyboard.up('Space'); await pg.waitForTimeout(1500);
  const end = await pg.evaluate(() => ({ e: window.__runEnd, txt: (document.querySelector('.dr-cover') || document.body).innerText.replace(/\s+/g, ' ').slice(0, 700), lines: window.__lines, G: { right: __run.G.right, first: __run.G.first, misses: __run.G.misses, fixed: __run.G.fixed } }));
  if (SH) await pg.screenshot({ path: SH + '-' + tag + '-end.png' });
  console.log(JSON.stringify({ tag, secs: Math.round((Date.now() - t0) / 1000), errs, log, end, turbos, steers, offRoad, gap: gap.filter((x, j) => j % 6 === 0) }));
  await b.close(); srv.close();
})();
