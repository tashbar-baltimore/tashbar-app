/* The Switch Yard sample (board row G-E3, gate 2): a made-up boy plays the morning train at 1366x768 and 390x844, and once at 1366
   with the CPU slowed 4 times. Pictures of each moment, frames a second, the word plate's height on screen, answers a minute.
     node tools/game-switch/sample/build.js /tmp/sw && node tools/screens/switch.js /tmp/sw /tmp/shots
   Never store the pictures in the project. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const DIR = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3] || '/tmp/switch-shots'); fs.mkdirSync(OUT, { recursive: true });
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(DIR, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function play(browser, tag, vp, slow) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  if (slow) { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); }
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/index.html');
  await pg.waitForSelector('#startBtn', { timeout: 30000 }); await wait(1500);
  await pg.screenshot({ path: path.join(OUT, tag + '-0-open.png') });
  await pg.click('#startBtn'); const t0 = Date.now(); let n = 0, shots = 0;
  while (Date.now() - t0 < 90000) {
    const s = await pg.evaluate(() => window.SWITCH_PLAY.state());
    if (s.departed) break;
    if (s.ready) {
      if (n === 0 && shots === 0) { await pg.screenshot({ path: path.join(OUT, tag + '-1-ask.png') }); shots++; if (process.env.PEEK) break; }
      const wrong = n === 2; const pick = wrong ? (s.right === 'Noun' ? 'Verb' : 'Noun') : s.right;
      await wait(600); await pg.click('[data-k="' + pick + '"]'); n++;
      if (wrong) { await wait(1300); await pg.screenshot({ path: path.join(OUT, tag + '-2-miss.png') }); }
      if (n === 1) { await wait(450); await pg.screenshot({ path: path.join(OUT, tag + '-3-hop.png') }); }
      if (n === 6) { await wait(700); await pg.screenshot({ path: path.join(OUT, tag + '-4-train.png') }); }
    }
    await wait(120);
  }
  await wait(1200); await pg.screenshot({ path: path.join(OUT, tag + '-5-end.png') });
  const r = await pg.evaluate(() => ({ ts: window.SWITCH_LOG.answers.map((a) => a.t + '/' + a.ms), log: window.SWITCH_LOG, stats: window.SWITCH_STAGE.stats(), voice: TLVoice.log().length }));
  const pl = r.log.plates.filter((x) => x > 0); r.plateMin = Math.min.apply(null, pl); r.plateMed = pl.sort((a, b) => a - b)[pl.length >> 1];
  console.log(tag, r.ts.join(' '), JSON.stringify({ secs: r.log.secs, answers: r.log.answers.length, misses: r.log.misses, perMin: r.log.secs ? +(r.log.answers.length / r.log.secs * 60).toFixed(1) : 0,
    fps: r.stats.fps, calls: r.stats.calls, tris: r.stats.tris, plain: (r.stats.plain || []).length, plateMinPx: r.plateMin, plateMedPx: r.plateMed, voiceLines: r.voice, errors: errs.slice(0, 5) }));
  await ctx.close();
}
srv.listen(0, '127.0.0.1', async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  try { await play(browser, '1366', { width: 1366, height: 768 }); await play(browser, '390', { width: 390, height: 844 }); if (!process.env.FAST) await play(browser, '1366-slow4x', { width: 1366, height: 768 }, true); }
  finally { await browser.close(); srv.close(); }
});
