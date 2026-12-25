/* K1-NUMBER-OVERHAUL cold-play probe: each K Numbers page a K boy reaches, real speed, speech logged with times.
   Run: node cold.js <dist> [page,...]  -> prints JSON lines; pictures to $OUT (default /tmp/kn-cold). */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const dist = process.argv[2], OUT = process.env.OUT || '/tmp/kn-cold'; fs.mkdirSync(OUT, { recursive: true });
const PAGES = (process.argv[3] || 'peek.html,jump.html,giveme.html,match4.html,beads.html,race6.html,more7.html,shake8.html,grad-mixed.html,race13.html,chart14.html?to=20,shake9.html,story12.html').split(',');
const W = +(process.env.W || 1366), H = +(process.env.H || 768);
const STUB = `(() => { const T0 = Date.now(); window.__said = []; const S = { speaking:false, cancel(){ S.speaking=false; window.__said.push({t:Date.now()-T0, cancel:1}); }, getVoices(){ return [{name:'Google US English',lang:'en-US'}]; },
  speak(u){ const words=(u.text||'').split(/\\s+/).length, ms=300+words*330; window.__said.push({t:Date.now()-T0, s:u.text, ms}); S.speaking=true; setTimeout(()=>{ S.speaking=false; u.onend && u.onend(); }, ms); }, onvoiceschanged:null, pause(){}, resume(){} };
  Object.defineProperty(window,'speechSynthesis',{value:S}); window.SpeechSynthesisUtterance = function(t){ this.text=t; }; window.__T0=T0; })();`;
(async () => {
  const b = await chromium.launch();
  for (const file of PAGES) {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 800 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 120)));
    await pg.addInitScript(STUB);
    await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
    const rec = { file, errs };
    try {
      await pg.goto('http://v2.test/k-numbers/' + file); await pg.waitForSelector('#play', { timeout: 15000 }); await pg.waitForTimeout(2500);
      rec.beforePlay = await pg.evaluate(() => window.__said.length);
      rec.startText = await pg.evaluate(() => document.getElementById('start').innerText.replace(/\s+/g, ' ').trim());
      const name = file.replace(/\W+/g, '_'); await pg.screenshot({ path: `${OUT}/${name}-0start.png` });
      const tPlay = await pg.evaluate(() => Date.now() - window.__T0);
      await pg.click('#play', { force: true });
      await pg.waitForFunction(() => GAME.phase === 'answer' && GAME.right, null, { timeout: 120000, polling: 50 });
      const tAns = await pg.evaluate(() => Date.now() - window.__T0);
      rec.toFirstAnswer = Math.round((tAns - tPlay) / 100) / 10;
      rec.demoLines = await pg.evaluate(tp => window.__said.filter(x => x.t >= tp && x.s).map(x => x.s), tPlay);
      rec.lastAsk = await pg.evaluate(() => NK.last);
      await pg.screenshot({ path: `${OUT}/${name}-1first.png` });
      rec.visibleText = await pg.evaluate(() => [...document.querySelectorAll('#game *')].filter(e => e.offsetParent && e.children.length === 0 && e.innerText && e.innerText.trim()).map(e => e.innerText.trim()).join(' | ').slice(0, 300));
      /* idle 14 s: anything said? */
      const ti = await pg.evaluate(() => Date.now() - window.__T0); await pg.waitForTimeout(14000);
      rec.idle14 = await pg.evaluate(ti => window.__said.filter(x => x.t >= ti && x.s).map(x => x.s), ti);
      /* miss twice in the same round */
      for (let k = 0; k < 2; k++) {
        const wr = await pg.evaluate(() => GAME.wrong ? GAME.wrong() : null); if (!wr) { rec['miss' + k] = 'no wrong move offered'; break; }
        const tm = await pg.evaluate(() => Date.now() - window.__T0);
        for (const a of wr) { if (a.tap) await pg.click(a.tap, { force: true }); if (a.drag) { const s = await pg.locator(a.drag[0]).boundingBox(), t = await pg.locator(a.drag[1]).boundingBox(); await pg.mouse.move(s.x + s.width / 2, s.y + s.height / 2); await pg.mouse.down(); await pg.mouse.move(t.x + t.width / 2, t.y + t.height / 2, { steps: 6 }); await pg.mouse.up(); } await pg.waitForTimeout(250); }
        await pg.waitForFunction(() => (GAME.phase === 'answer' && GAME.right) || GAME.phase === 'done', null, { timeout: 60000, polling: 50 }).catch(() => {});
        rec['miss' + k] = await pg.evaluate(tm => window.__said.filter(x => x.t >= tm && x.s).map(x => x.s), tm);
        if (k === 0) await pg.screenshot({ path: `${OUT}/${name}-2miss.png` });
      }
      rec.dots = await pg.evaluate(() => document.getElementById('dots').innerHTML.match(/class="[^"]*"/g).join(' '));
    } catch (e) { rec.err = String(e).slice(0, 200); }
    console.log(JSON.stringify(rec)); await ctx.close();
  }
  await b.close();
})();
