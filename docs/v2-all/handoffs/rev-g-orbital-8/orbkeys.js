const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const ROOT = process.env.ORB_ROOT || process.cwd(), SH = (process.env.ORB_SHOTS || require('os').tmpdir()) + '/';
const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png' };
(async () => { const b = await chromium.launch(); const sizes = (process.argv[2] || '1366x768,390x844,911x512,1024x576,260x563').split(',');
 for (const sz of sizes) { const [w, h] = sz.split('x').map(Number), touch = w < 700; const log = [];
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, deviceScaleFactor: 1 }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160))); pg.on('console', m => { if (m.type() === 'error') errs.push('c ' + m.text().slice(0, 120)); });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(ROOT, decodeURIComponent(u.pathname)); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TY[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
  await pg.goto('http://v2.test/v2/app/lab/orbital-expedition/index.html'); await pg.waitForSelector('#launch');
  const geo = async (tag) => { const g = await pg.evaluate(() => { const q = s => document.querySelector(s).getBoundingClientRect(); const a = q('#act'), c = q('#scene'), t = q('#ask'), pad = q('#pad');
    return { wide: document.documentElement.scrollWidth > innerWidth + 1, scrollY: document.documentElement.scrollHeight > innerHeight + 1, act: [Math.round(a.top), Math.round(a.bottom), Math.round(a.height)], canvas: [Math.round(c.top), Math.round(c.bottom), Math.round(c.width)], ask: [Math.round(t.top), Math.round(t.bottom)], pad: [Math.round(pad.top), Math.round(pad.bottom)], H: innerHeight }; });
    const bad = []; if (g.wide) bad.push('wider'); if (g.act[1] > g.H) bad.push('act below fold'); if (g.ask[1] > g.H || g.ask[0] < 0) bad.push('ask off'); if (g.canvas[1] - g.canvas[0] < 150) bad.push('canvas small ' + (g.canvas[1] - g.canvas[0])); if (g.pad[1] > g.H) bad.push('pad below fold');
    log.push(tag + ' ' + JSON.stringify(g) + (bad.length ? ' BAD:' + bad.join(',') : '')); };
  await pg.screenshot({ path: SH + sz + '-brief.png' }); await pg.click('#launch'); await pg.waitForTimeout(300); await geo('before flight');
  const press = async (sel) => { if (process.env.ORB_KEYS && !touch) { await pg.focus(sel); return pg.keyboard.press('Enter'); } if (touch) await pg.tap(sel); else await pg.click(sel); };
  const tapAt = async (p) => { const xy = await pg.evaluate((p) => { const c = document.querySelector('#scene').getBoundingClientRect(); const G=window.__orbital.state().geometry; return [c.left + G.left + p[0]*G.s, c.top + G.top + (10-p[1])*G.s]; }, p); if (touch) await pg.touchscreen.tap(xy[0], xy[1]); else await pg.mouse.click(xy[0], xy[1]); };
  const fly = async (p) => { if (process.env.ORB_KEYS) return keyTo(p); await tapAt(p); await pg.waitForFunction(() => !document.querySelector('#act').disabled, null, { timeout: 30000, polling: 100 }); };
  const keyTo = async (p) => { await pg.focus('#scene'); for (let n = 0; n < 4; n++) { const [x0, y0] = await pg.evaluate(() => { const S=window.__orbital.state(); return [Math.round(S.ship.x), Math.round(S.ship.y)]; });
      const dx = p[0] - x0, dy = p[1] - y0; if (!dx && !dy) break;
      for (let k = 0; k < Math.abs(dx); k++) { await pg.keyboard.press(dx > 0 ? 'ArrowRight' : 'ArrowLeft', { delay: 70 }); await pg.waitForTimeout(160); }
      for (let k = 0; k < Math.abs(dy); k++) { await pg.keyboard.press(dy > 0 ? 'ArrowUp' : 'ArrowDown', { delay: 70 }); await pg.waitForTimeout(160); }
      await pg.waitForTimeout(400); keysUsed += Math.abs(dx) + Math.abs(dy); if (n) log.push('keys needed a second pass to ' + p); }
    const kp = await pg.evaluate(() => { const S=window.__orbital.state(); return [S.ship.x, S.ship.y]; }); if (Math.abs(kp[0]-p[0]) > .02 || Math.abs(kp[1]-p[1]) > .02) log.push('KEYS MISSED ' + p + ' at ' + kp);
    await pg.waitForFunction(() => !document.querySelector('#act').disabled, null, { timeout: 8000, polling: 100 }).catch(() => log.push('act disabled after keys at ' + p)); };
  let keysUsed = 0;
  let misses = 0, jobs = 0; try {
  for (let st = 0; st < 3; st++) {
   for (let j = 0; j < 4; j++) {
    const it = await pg.evaluate(() => { const S=window.__orbital.state(); return { at: S.item.d.at, from: S.item.d.from, stage: S.stage, ask: document.querySelector('#ask').textContent }; });
    if (j === 1) { const wrong = [Math.min(10, it.at[1] === it.at[0] ? it.at[0] + 1 : it.at[1]), it.at[0]]; await fly(wrong); await press('#act'); await pg.waitForTimeout(250); misses++;
      log.push('miss st' + st + ' at ' + it.at + ' tried ' + wrong + ': ' + await pg.textContent('#status')); if (st === 1) await pg.screenshot({ path: SH + sz + '-miss.png' }); }
    if (false) { // keyboard: arrows
      const [x0, y0] = await pg.evaluate(() => { const S=window.__orbital.state(); return [Math.round(S.ship.x), Math.round(S.ship.y)]; }); await pg.focus('#scene');
      for (let k = 0; k < it.at[0] - x0; k++) { await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(260); }
      for (let k = 0; k < it.at[1] - y0; k++) { await pg.keyboard.press('ArrowUp'); await pg.waitForTimeout(260); }
      await pg.waitForTimeout(600); const kp = await pg.evaluate(() => { const S=window.__orbital.state(); return [Math.round(S.ship.x), Math.round(S.ship.y), document.querySelector('#act').disabled]; }); log.push('keys to ' + it.at + ' -> ' + kp);
      if (kp[2]) await fly(it.at); await pg.keyboard.press('Enter').catch(() => {}); await pg.waitForTimeout(200);
      if (!(await pg.evaluate(() => window.__orbital.state().pending))) await press('#act');
    } else { await fly(it.at); if (st === 1 && j === 0) await pg.screenshot({ path: SH + sz + '-repair.png' }); await press('#act'); }
    if (st === 2) { await pg.waitForTimeout(200); const rd = await pg.evaluate(() => window.__orbital.state().returnDock); if (j === 0) await pg.screenshot({ path: SH + sz + '-tow.png' }); await fly(rd); await press('#act'); }
    await pg.waitForFunction(() => window.__orbital.state().pending, null, { timeout: 10000, polling: 100 }); jobs++;
    if (st === 0 && j === 0) await geo('after flight');
    await press('#next'); await pg.waitForTimeout(200);
   }
   await pg.waitForSelector('#advance'); await pg.screenshot({ path: SH + sz + '-done' + st + '.png' }); await press('#advance'); await pg.waitForTimeout(200);
   if (st < 2) { await press('#launch'); await pg.waitForTimeout(200); }
  }
  } catch (e) { log.push('FAILED at job ' + jobs + ': ' + String(e).slice(0, 160) + ' state ' + JSON.stringify(await pg.evaluate(() => { const S = window.__orbital.state(); return { st: S.stage, turn: S.turn, phase: S.phase, ship: S.ship, target: S.target, chosen: S.chosen, pending: S.pending, mode: S.mode, at: S.item && S.item.d.at, rd: S.returnDock }; }))); await pg.screenshot({ path: SH + sz + '-fail.png' }); }
  const end = await pg.evaluate(() => { const S=window.__orbital.state(); return { total: S.total, first: S.first, receipts: S.receipts.length, firstFlags: S.receipts.map(r => r.firstTry ? 1 : 0).join('') }; });
  console.log(sz, 'jobs', jobs, 'misses', misses, JSON.stringify(end), 'errors', errs.slice(0, 3), 'keys', keysUsed); log.forEach(x => console.log('  ' + x.slice(0, 330)));
  await pg.screenshot({ path: SH + sz + '-end.png' }); await ctx.close(); }
 await b.close(); })().catch(e => { console.log('ERR', String(e).slice(0, 400)); process.exit(1); });
