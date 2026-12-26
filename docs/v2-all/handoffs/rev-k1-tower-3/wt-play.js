// node wt-play.js W H tag skill missAt idleAt : Word Tower as a G1 boy who reads at K level; taps; logs speech
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'); const ROOT = '/tmp/claude-0/s/324797888978/scratchpad/mkb';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
(async () => { const [W, H, tag, skill, missCsv = '2,3', idleAt = '5'] = process.argv.slice(2); const touch = +W < 500, MISS = missCsv.split(',').map(Number);
  const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await p.addInitScript({ path: __dirname + '/voice.js' });
  await p.goto('http://localhost:' + srv.address().port + '/games/word-tower/index.html?skill=' + skill + '&from=lesson'); await p.waitForTimeout(2000);
  const tapL = async (l) => (touch ? l.tap() : l.click()).catch((x) => 'fail ' + String(x).slice(0, 60));
  const tapB = async (re) => { const l = p.locator('button:visible', { hasText: re }).first(); if (await l.count()) { await tapL(l); return true; } return false; };
  await tapB(/^\s*Start\s*$/); if (process.env.MUTE) { await p.waitForTimeout(500); await tapL(p.locator('#st-mute').first()); } const t0 = Date.now(), log = []; let n = 0, lastSeq = null, shotN = 0; const sec = () => Math.round((Date.now() - t0) / 1000);
  const snap = async (k) => { if (shotN++ < 12) await p.screenshot({ path: __dirname + '/' + tag + '-' + String(shotN).padStart(2, '0') + '-' + k + '.png' }); };
  while (Date.now() - t0 < 300000) {
    const st = await p.evaluate(() => { const s = window.__tower && window.__tower.state(); return { cur: s && s.cur, lv: s && s.lv, done: s && s.done, btns: [...document.querySelectorAll('button')].filter((x) => x.offsetParent).map((x) => x.innerText.trim()).filter(Boolean), opts: [...document.querySelectorAll('#card .wt-lantern, #card .wt-w, #card .wt-s')].filter((x) => x.offsetParent).map((x) => x.dataset.v) }; }).catch(() => null);
    if (!st) break;
    const dm = await p.evaluate(() => !!document.querySelector('.wt-demo')).catch(() => false);
    if (dm) { if (!global.dmT) { global.dmT = Date.now(); log.push([sec(), 'WATCH ME shown']); await p.waitForTimeout(1500); await snap('demo-a'); await p.waitForTimeout(1600); await snap('demo-b'); } await p.waitForTimeout(300); continue; }
    if (global.dmT && !global.dmEnd) { global.dmEnd = Date.now(); log.push([sec(), 'WATCH ME ended after ' + Math.round((global.dmEnd - global.dmT) / 100) / 10 + ' s', JSON.stringify(await p.evaluate(() => window.__tower.state().demo))]); }
    if (st.btns.some((x) => /Sail it again/.test(x))) { log.push([sec(), 'END']); await snap('end'); break; }
    const gi = st.btns.find((x) => /^(Got it|Go on|Next|OK|Read it again)$/.test(x)); if (gi) { await p.waitForTimeout(2500); await tapB(new RegExp('^' + gi + '$')); await p.waitForTimeout(800); lastSeq = null; global.again = (global.again || 0) + 1; continue; }
    if (st.cur && st.cur.seq !== lastSeq && st.opts.length) {
      const retry = lastSeq === null && st.cur.missed; lastSeq = st.cur.seq; n++; await p.waitForTimeout(3000); if (n <= 1) await snap('ask');
      if (n === +idleAt) { const s0 = await p.evaluate(() => window.__said.length); await p.waitForTimeout(30000); const s1 = await p.evaluate((a) => window.__said.slice(a), s0); log.push([sec(), 'IDLE 30s', JSON.stringify(s1).slice(0, 300)]); await snap('idle'); }
      if (n === +(process.env.SPK || 3)) { const s0 = await p.evaluate(() => window.__said.length); await tapL(p.locator('#card .wt-say').first()); await p.waitForTimeout(6000); log.push([sec(), 'SPEAKER TAP', JSON.stringify(await p.evaluate((a) => window.__said.slice(a), s0))]); }
      const res = await p.evaluate(([lv, i, opts]) => opts.map((o) => window.__tower.B.judge(lv, i, o).ok), [st.lv, st.cur.i, st.opts]);
      const miss = MISS.includes(n) && !retry; let k = res.indexOf(!miss); if (k < 0) k = 0;
      const all = p.locator('#card .wt-lantern:visible, #card .wt-w:visible, #card .wt-s:visible'); log.push([sec(), 'ITEM ' + n + (retry ? ' (retry)' : ''), st.cur.kind, st.opts.slice(0, 6).join('|'), miss ? 'MISS' : 'right']);
      await tapL(all.nth(k)); await p.waitForTimeout(1500); if (miss && n <= 3) await snap('miss' + n); continue; }
    await p.waitForTimeout(300);
  }
  const said = await p.evaluate(() => window.__said).catch(() => []); const s = await p.evaluate(() => window.__tower.state()).catch(() => ({}));
  console.log(JSON.stringify(log)); console.log('SAID', JSON.stringify(said)); console.log('STATE', JSON.stringify({ done: s.done, firsts: s.firsts, secs: s.secs, medal: s.medal, reminders: s.reminders, hits: s.sail && s.sail.hits })); console.log('ERR', errs); await b.close(); srv.close(); })();
