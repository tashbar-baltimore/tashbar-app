/* 2.0 TEST: a lesson keeps a signed-in student's work when the school server cannot be reached (docs/v2-all/OUTAGE.md).
   A pretend server answers the calls (as v2/tests/server-pay.js); "down" means the request never arrives (the Wi-Fi or the server is out).
   1. Server down when the lesson opens, back 6 seconds later: the sitting still opens, every answer he gave while it was down is sent,
      and the jar says "saving" while it waits (never "preview" for a signed-in student), then nothing once the server answers. (Before 2026-12-21 one failed v2LessonStart made the whole sitting a preview: nothing saved, nothing paid.)
   2. Server down for the whole lesson, then he reloads the page (or opens the next lesson) in the same tab and the server is back:
      the answers from before the reload are still sent, in their own sitting, and the new page works as usual.
   3. The server says no (not a student, a lesson that does not pay): a preview at once, no retries, nothing kept.
   4. A game round whose v2GameSave cannot reach the server is kept and sent once the server is back.
   Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }; if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2out-')), API = 'https://api.v2.test/x';
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist, V2_API_URL: API }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('2.0 outage: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.json': 'application/json' };
  const BOY = { token: 'tok-made-up', sid: 'TESTOUT01' };
  /* the pretend server: srv.down = true drops every call; srv.no = true answers "no" to v2LessonStart */
  async function page(srv, calls) {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(s => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; if (!sessionStorage.getItem('tl2-session')) sessionStorage.setItem('tl2-session', JSON.stringify(s)); }, BOY);
    let rid = 0;
    await pg.route('**/*', async r => { const u = new URL(r.request().url());
      if (u.host === 'api.v2.test') { const b = JSON.parse(r.request().postData() || '{}');
        if (srv.down) { calls.push({ fn: b.fn, dropped: true }); return r.abort('internetdisconnected'); }
        calls.push(b);
        const res = b.fn === 'v2LessonStart' ? (srv.no ? { ok: false, why: 'k1' } : { ok: true, id: 'lmadeup' + (++rid) })
          : b.fn === 'v2LessonSave' ? { ok: true, cents: b.args[3].answers.filter(x => x.ok && x.first).length * 10, paid: [] } : { ok: false };
        return r.fulfill({ body: JSON.stringify({ ok: true, result: res }), contentType: 'application/json' }); }
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    return { ctx, pg, errs };
  }
  async function open(pg, lesson) { await pg.goto('http://v2.test/' + lesson + '.html'); await pg.waitForFunction(() => window.STAGE && document.querySelector('.st-hud'), null, { timeout: 30000 }); }
  async function work(pg, n) {   /* n first-try right answers and one miss, at a student's pace as the server counts it */
    await pg.evaluate(n => { const b = document.createElement('button'); document.body.appendChild(b);
      for (let i = 0; i < n; i++) { STAGE.item(); STAGE.right(b); } STAGE.item(); STAGE.wrong(b); STAGE.right(b); }, n);
  }
  const sent = (calls, rid) => calls.filter(c => c.fn === 'v2LessonSave' && (!rid || c.args[3].id === rid)).reduce((a, c) => a.concat(c.args[3].answers), []);
  const jar = pg => pg.evaluate(() => ({ prev: STAGE.rates.preview, jar: (document.getElementById('st-jar') || {}).textContent || '' }));

  /* 1: down at the start, back soon */
  { const srv = { down: true }, calls = [], { ctx, pg, errs } = await page(srv, calls);
    try {
      await open(pg, 'g2-math/pv1'); await pg.waitForTimeout(800); await work(pg, 5);
      await pg.waitForTimeout(2500);
      const jd = await jar(pg);
      if (!/saving/i.test(jd.jar) || /preview/i.test(jd.jar)) out.fails.push('2.0 outage (down at the start): while his answers wait, the jar must say saving, not preview (' + jd.jar + ')');
      else out.oks.push('2.0 outage: while the server is down the jar says saving (' + jd.jar + ')');
      await pg.waitForTimeout(2500); srv.down = false;
      await pg.waitForFunction(() => window.TLS && TLS.live(), null, { timeout: 70000 }).catch(() => {});
      await pg.waitForTimeout(3000);
      const got = sent(calls), j = await jar(pg);
      if (!calls.some(c => c.fn === 'v2LessonStart' && !c.dropped)) out.fails.push('2.0 outage (down at the start): the sitting never opened after the server came back (calls: ' + JSON.stringify(calls.map(c => c.fn + (c.dropped ? '(down)' : ''))) + ')');
      else if (got.length !== 6 || got.filter(x => x.ok && x.first).length !== 5) out.fails.push('2.0 outage (down at the start): want the 6 answers from while it was down sent (5 first-try right, 1 miss), got ' + JSON.stringify(got).slice(0, 300));
      else out.oks.push('2.0 outage: server down when the lesson opened, back 5 s later: sitting opened, all 6 answers sent');
      if (j.prev || /preview/i.test(j.jar)) out.fails.push('2.0 outage (down at the start): after the server came back the jar still says preview (' + j.jar + ')');
      if (errs.length) out.fails.push('2.0 outage (down at the start): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 outage (down at the start): ' + String(e).slice(0, 200)); }
    await ctx.close();
  }

  /* 2: down for the whole lesson, then a reload in the same tab with the server back */
  { const srv = { down: true }, calls = [], { ctx, pg, errs } = await page(srv, calls);
    try {
      await open(pg, 'g2-math/pv1'); await pg.waitForTimeout(800); await work(pg, 4); await pg.waitForTimeout(1500);
      srv.down = false; await open(pg, 'g2-math/pv2');
      await pg.waitForFunction(() => window.TLS && TLS.live(), null, { timeout: 30000 }).catch(() => {});
      await pg.waitForTimeout(2000); await work(pg, 2);
      const t0 = Date.now();
      while (Date.now() - t0 < 30000 && !calls.some(c => c.fn === 'v2LessonSave' && c.args[2] === 'g2-math/pv1')) await pg.waitForTimeout(1000);
      const pv1 = calls.filter(c => c.fn === 'v2LessonSave' && c.args[2] === 'g2-math/pv1').reduce((a, c) => a.concat(c.args[3].answers), []);
      await pg.waitForTimeout(2500);
      const pv2 = calls.filter(c => c.fn === 'v2LessonSave' && c.args[2] === 'g2-math/pv2').reduce((a, c) => a.concat(c.args[3].answers), []);
      if (pv1.length !== 5 || pv1.filter(x => x.ok && x.first).length !== 4) out.fails.push('2.0 outage (reload while down): the 5 answers from before the reload (pv1) were lost, sent ' + JSON.stringify(pv1).slice(0, 300));
      else out.oks.push('2.0 outage: down for a whole lesson, then the next page: the 5 answers from before were sent in their own sitting');
      if (pv2.length !== 3) out.fails.push('2.0 outage (reload while down): the new page (pv2) must send its own 3 answers, sent ' + pv2.length);
      const ls = await pg.evaluate(() => Object.keys(sessionStorage).filter(k => /^tl2-wait/.test(k)).map(k => sessionStorage.getItem(k)));
      if (ls.some(v => v && v !== '[]')) out.fails.push('2.0 outage (reload while down): answers stay waiting after the server took them: ' + ls.join(' ').slice(0, 200));
      if (errs.length) out.fails.push('2.0 outage (reload while down): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 outage (reload while down): ' + String(e).slice(0, 200)); }
    await ctx.close();
  }

  /* 3: the server says no: a preview at once, nothing kept, no retries */
  { const srv = { no: true }, calls = [], { ctx, pg, errs } = await page(srv, calls);
    try {
      await open(pg, 'g2-math/pv1'); await pg.waitForTimeout(800); await work(pg, 3); await pg.waitForTimeout(6000);
      const starts = calls.filter(c => c.fn === 'v2LessonStart').length, saves = calls.filter(c => c.fn === 'v2LessonSave').length, j = await jar(pg);
      const ls = await pg.evaluate(() => Object.keys(sessionStorage).filter(k => /^tl2-wait/.test(k)).map(k => sessionStorage.getItem(k)));
      if (starts !== 1 || saves) out.fails.push('2.0 outage (server says no): want one v2LessonStart and no saves, got ' + starts + ' starts, ' + saves + ' saves');
      else if (!j.prev) out.fails.push('2.0 outage (server says no): the jar must stay a preview');
      else if (ls.some(v => v && v !== '[]')) out.fails.push('2.0 outage (server says no): answers kept waiting for a sitting the server refused');
      else out.oks.push('2.0 outage: server says no: a preview at once, no retries, nothing kept');
      if (errs.length) out.fails.push('2.0 outage (server says no): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 outage (server says no): ' + String(e).slice(0, 200)); }
    await ctx.close();
  }

  /* 4: a game round saved while the server is down */
  { const srv = { down: true }, calls = [], { ctx, pg, errs } = await page(srv, calls);
    try {
      await open(pg, 'g2-math/pv1'); await pg.waitForTimeout(500);
      const r = await pg.evaluate(b => TLS.gameSave('yard', { id: 'rmadeup9', s: b }, { mode: 'play', lv: 'B1', answers: [{ lv: 'B1', i: 0, d: [1], g: '1', ok: true, ms: 2000 }] }), BOY);
      srv.down = false; const t0 = Date.now();
      while (Date.now() - t0 < 30000 && !calls.some(c => c.fn === 'v2GameSave' && !c.dropped)) await pg.waitForTimeout(1000);
      const g = calls.find(c => c.fn === 'v2GameSave' && !c.dropped);
      if (r !== null) out.fails.push('2.0 outage (game round): gameSave must answer null while the server is down, got ' + JSON.stringify(r));
      else if (!g || g.args[2] !== 'yard' || g.args[3].id !== 'rmadeup9' || g.args[3].answers.length !== 1) out.fails.push('2.0 outage (game round): the round was not sent after the server came back (' + JSON.stringify(calls.map(c => c.fn)) + ')');
      else out.oks.push('2.0 outage: a game round saved while the server was down was sent once it was back');
      if (errs.length) out.fails.push('2.0 outage (game round): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 outage (game round): ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  console.log(r.fails.length ? 'FAILS\n' + r.fails.join('\n') : r.oks.join('\n')); process.exit(r.fails.length ? 1 : 0); })();
